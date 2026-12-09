/**
 * Arkan Virtual Office - tiny persistence server.
 * Plain node:http + Postgres (DATABASE_URL). One JSONB row holds the whole office state.
 * Static files served from ./public
 */
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { Pool } = require('pg');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const TABLE = 'office_state_v1';
const ROW_ID = 'arkan';

const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.DATABASE_URL.includes('localhost') ? false : { rejectUnauthorized: false },
      max: 4,
    })
  : null;

let memory = null; // fallback when no DATABASE_URL is configured

async function initDb() {
  if (!pool) {
    console.warn('No DATABASE_URL: using in-memory state (not durable).');
    return;
  }
  await pool.query(
    `CREATE TABLE IF NOT EXISTS ${TABLE} (
       id text PRIMARY KEY,
       data jsonb NOT NULL,
       version integer NOT NULL DEFAULT 1,
       updated_at timestamptz NOT NULL DEFAULT now()
     )`
  );
}

async function readState() {
  if (!pool) return memory;
  const r = await pool.query(`SELECT data, version, updated_at FROM ${TABLE} WHERE id=$1`, [ROW_ID]);
  if (!r.rows.length) return null;
  return { data: r.rows[0].data, version: r.rows[0].version, updatedAt: r.rows[0].updated_at };
}

async function writeState(data, baseVersion) {
  if (!pool) {
    memory = { data, version: (memory?.version || 0) + 1, updatedAt: new Date().toISOString() };
    return memory;
  }
  const existing = await pool.query(`SELECT version FROM ${TABLE} WHERE id=$1`, [ROW_ID]);
  if (!existing.rows.length) {
    const ins = await pool.query(
      `INSERT INTO ${TABLE} (id, data, version, updated_at) VALUES ($1,$2,1,now())
       ON CONFLICT (id) DO UPDATE SET data=$2, version=${TABLE}.version+1, updated_at=now()
       RETURNING version, updated_at`,
      [ROW_ID, data]
    );
    return { data, version: ins.rows[0].version, updatedAt: ins.rows[0].updated_at };
  }
  // last write wins, but report the version so clients can tell they were overtaken
  const upd = await pool.query(
    `UPDATE ${TABLE} SET data=$2, version=version+1, updated_at=now() WHERE id=$1 RETURNING version, updated_at`,
    [ROW_ID, data]
  );
  return {
    data,
    version: upd.rows[0].version,
    updatedAt: upd.rows[0].updated_at,
    clientBaseVersion: baseVersion ?? null,
    serverVersionBefore: existing.rows[0].version,
  };
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
};

function sendJson(res, code, body) {
  const s = JSON.stringify(body);
  res.writeHead(code, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  res.end(s);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > 4 * 1024 * 1024) {
        reject(new Error('body too large'));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  try {
    if (url.pathname === '/api/health') {
      let db = 'none';
      if (pool) {
        try {
          await pool.query('SELECT 1');
          db = 'ok';
        } catch (e) {
          db = 'error: ' + e.message;
        }
      }
      return sendJson(res, 200, { ok: true, db, time: new Date().toISOString() });
    }

    if (url.pathname === '/api/state' && req.method === 'GET') {
      const st = await readState();
      if (!st) return sendJson(res, 200, { data: null, version: 0 });
      return sendJson(res, 200, { data: st.data, version: st.version, updatedAt: st.updatedAt });
    }

    if (url.pathname === '/api/state' && (req.method === 'PUT' || req.method === 'POST')) {
      const raw = await readBody(req);
      let body;
      try {
        body = JSON.parse(raw);
      } catch {
        return sendJson(res, 400, { error: 'invalid json' });
      }
      if (!body || typeof body.data !== 'object' || body.data === null) {
        return sendJson(res, 400, { error: 'missing data' });
      }
      const out = await writeState(body.data, body.version);
      return sendJson(res, 200, { version: out.version, updatedAt: out.updatedAt });
    }

    if (url.pathname === '/api/reset' && req.method === 'POST') {
      const raw = await readBody(req);
      let body = {};
      try {
        body = raw ? JSON.parse(raw) : {};
      } catch {}
      if (!body || typeof body.data !== 'object' || body.data === null) {
        return sendJson(res, 400, { error: 'missing data' });
      }
      const out = await writeState(body.data, null);
      return sendJson(res, 200, { version: out.version, updatedAt: out.updatedAt });
    }

    // static
    let filePath = path.join(ROOT, decodeURIComponent(url.pathname));
    if (!filePath.startsWith(ROOT)) return sendJson(res, 403, { error: 'forbidden' });
    if (url.pathname === '/' || url.pathname === '') filePath = path.join(ROOT, 'index.html');
    fs.stat(filePath, (err, st) => {
      if (err || !st.isFile()) {
        res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
        return res.end('not found');
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, {
        'content-type': MIME[ext] || 'application/octet-stream',
        'cache-control': ext === '.html' ? 'no-cache' : 'public, max-age=300',
      });
      fs.createReadStream(filePath).pipe(res);
    });
  } catch (e) {
    console.error(e);
    if (!res.headersSent) sendJson(res, 500, { error: e.message });
  }
});

initDb()
  .then(() => {
    server.listen(PORT, () => console.log('office listening on ' + PORT));
  })
  .catch((e) => {
    console.error('db init failed', e);
    server.listen(PORT, () => console.log('office listening on ' + PORT + ' (db init failed)'));
  });
