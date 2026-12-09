/**
 * Arkan Virtual Office - tiny persistence server with server-side auth.
 * Plain node:http + Postgres (DATABASE_URL). One JSONB row holds the office state.
 * The office state is private: every read and every write needs a signed-in session.
 * The passcode is stored as a scrypt hash on the server and never leaves it.
 */
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { Pool } = require('pg');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const TABLE = 'office_state_v1';
const AUTH_TABLE = 'office_auth_v1';
const SESSION_TABLE = 'office_sessions_v1';
const ROW_ID = 'arkan';
const SESSION_DAYS = 14;
const COOKIE = 'office_session';
const MAX_FAILS = 8;
const FAIL_WINDOW_MS = 10 * 60 * 1000;

const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.DATABASE_URL.includes('localhost') ? false : { rejectUnauthorized: false },
      max: 4,
    })
  : null;

let memory = null; // fallback when no DATABASE_URL is configured
let memAuth = null; // { salt, hash }
const memSessions = new Map(); // token -> expiresAt (ms)
const fails = new Map(); // ip -> { n, until }

// ---------- crypto ----------
function hashPass(pass, salt) {
  return crypto.scryptSync(String(pass), salt, 64).toString('hex');
}
function checkPass(pass, salt, hash) {
  const a = Buffer.from(hashPass(pass, salt), 'hex');
  const b = Buffer.from(String(hash), 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

// ---------- db ----------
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
  await pool.query(
    `CREATE TABLE IF NOT EXISTS ${AUTH_TABLE} (
       id text PRIMARY KEY,
       salt text NOT NULL,
       hash text NOT NULL,
       updated_at timestamptz NOT NULL DEFAULT now()
     )`
  );
  await pool.query(
    `CREATE TABLE IF NOT EXISTS ${SESSION_TABLE} (
       token text PRIMARY KEY,
       created_at timestamptz NOT NULL DEFAULT now(),
       expires_at timestamptz NOT NULL
     )`
  );
}

function clean(data) {
  // never hand the owner passcode back to a browser, even if an old copy sits in state
  if (data && data.settings && typeof data.settings === 'object') {
    delete data.settings.ownerPin;
    delete data.settings.pin;
  }
  return data;
}

async function readState() {
  if (!pool) return memory ? { ...memory, data: clean(memory.data) } : null;
  const r = await pool.query(`SELECT data, version, updated_at FROM ${TABLE} WHERE id=$1`, [ROW_ID]);
  if (!r.rows.length) return null;
  return { data: clean(r.rows[0].data), version: r.rows[0].version, updatedAt: r.rows[0].updated_at };
}

async function writeState(data, baseVersion) {
  clean(data);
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

async function getAuth() {
  if (!pool) return memAuth;
  const r = await pool.query(`SELECT salt, hash FROM ${AUTH_TABLE} WHERE id=$1`, [ROW_ID]);
  return r.rows.length ? { salt: r.rows[0].salt, hash: r.rows[0].hash } : null;
}

async function setAuth(pass) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = hashPass(pass, salt);
  if (!pool) {
    memAuth = { salt, hash };
    return;
  }
  await pool.query(
    `INSERT INTO ${AUTH_TABLE} (id, salt, hash, updated_at) VALUES ($1,$2,$3,now())
     ON CONFLICT (id) DO UPDATE SET salt=$2, hash=$3, updated_at=now()`,
    [ROW_ID, salt, hash]
  );
}

async function ensureAuth() {
  if (await getAuth()) return;
  let initial = process.env.OWNER_PASSCODE || '';
  let st = null;
  if (!initial) {
    st = await readState();
    initial = (st && st.data && st.data.settings && st.data.settings.ownerPin) || '1234';
  }
  await setAuth(initial);
  // scrub any passcode that an older build stored inside the shared state
  if (!st) st = await readState();
  if (st && st.data && st.data.settings && 'ownerPin' in st.data.settings) {
    delete st.data.settings.ownerPin;
    await writeState(st.data, st.version);
  }
  console.log('owner passcode initialised');
}

// ---------- sessions ----------
async function createSession() {
  const token = crypto.randomBytes(32).toString('base64url');
  const expires = new Date(Date.now() + SESSION_DAYS * 864e5);
  if (!pool) memSessions.set(token, expires.getTime());
  else await pool.query(`INSERT INTO ${SESSION_TABLE} (token, expires_at) VALUES ($1,$2)`, [token, expires]);
  return { token, expires };
}

async function sessionValid(token) {
  if (!token) return false;
  if (!pool) {
    const exp = memSessions.get(token);
    return !!exp && exp > Date.now();
  }
  const r = await pool.query(`SELECT 1 FROM ${SESSION_TABLE} WHERE token=$1 AND expires_at > now()`, [token]);
  return r.rows.length > 0;
}

async function dropSession(token) {
  if (!token) return;
  if (!pool) memSessions.delete(token);
  else await pool.query(`DELETE FROM ${SESSION_TABLE} WHERE token=$1`, [token]);
}

async function dropAllSessions() {
  if (!pool) memSessions.clear();
  else await pool.query(`DELETE FROM ${SESSION_TABLE}`);
}

// ---------- http helpers ----------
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
  res.writeHead(code, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  });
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

function cookies(req) {
  const out = {};
  (req.headers.cookie || '').split(';').forEach((part) => {
    const i = part.indexOf('=');
    if (i < 0) return;
    out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  });
  return out;
}

function https(req) {
  return String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim() === 'https';
}

function setCookie(req, res, token) {
  const parts = [
    COOKIE + '=' + token,
    'HttpOnly',
    'SameSite=Strict',
    'Path=/',
    'Max-Age=' + SESSION_DAYS * 86400,
  ];
  if (https(req)) parts.push('Secure');
  res.setHeader('set-cookie', parts.join('; '));
}

function clearCookie(req, res) {
  const parts = [COOKIE + '=', 'HttpOnly', 'SameSite=Strict', 'Path=/', 'Max-Age=0'];
  if (https(req)) parts.push('Secure');
  res.setHeader('set-cookie', parts.join('; '));
}

function clientIp(req) {
  return String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim();
}

function blocked(ip) {
  const f = fails.get(ip);
  return !!f && f.n >= MAX_FAILS && f.until > Date.now();
}

function noteFail(ip) {
  const f = fails.get(ip) || { n: 0, until: 0 };
  if (f.until < Date.now()) f.n = 0;
  f.n += 1;
  f.until = Date.now() + FAIL_WINDOW_MS;
  fails.set(ip, f);
}

async function authed(req) {
  const token = cookies(req)[COOKIE];
  return sessionValid(token);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const ip = clientIp(req);
  try {
    // ---------- public ----------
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

    if (url.pathname === '/api/auth' && req.method === 'GET') {
      return sendJson(res, 200, { authed: await authed(req) });
    }

    if (url.pathname === '/api/login' && req.method === 'POST') {
      if (blocked(ip)) return sendJson(res, 429, { error: 'too many tries, wait a bit' });
      let body;
      try {
        body = JSON.parse((await readBody(req)) || '{}');
      } catch {
        return sendJson(res, 400, { error: 'invalid json' });
      }
      const pass = String(body.passcode || '');
      const auth = await getAuth();
      if (!pass || !auth || !checkPass(pass, auth.salt, auth.hash)) {
        noteFail(ip);
        return sendJson(res, 401, { error: 'wrong passcode' });
      }
      fails.delete(ip);
      const { token } = await createSession();
      setCookie(req, res, token);
      return sendJson(res, 200, { ok: true });
    }

    if (url.pathname === '/api/logout' && req.method === 'POST') {
      await dropSession(cookies(req)[COOKIE]);
      clearCookie(req, res);
      return sendJson(res, 200, { ok: true });
    }

    // ---------- everything below needs a session ----------
    const signedIn = await authed(req);
    if (!signedIn) {
      if (url.pathname.startsWith('/api/')) return sendJson(res, 401, { error: 'auth required' });
    }

    if (url.pathname === '/api/passcode' && req.method === 'POST') {
      let body;
      try {
        body = JSON.parse((await readBody(req)) || '{}');
      } catch {
        return sendJson(res, 400, { error: 'invalid json' });
      }
      const current = String(body.current || '');
      const next = String(body.next || '');
      if (next.length < 6) return sendJson(res, 400, { error: 'passcode too short (6+)' });
      const auth = await getAuth();
      if (!auth || !checkPass(current, auth.salt, auth.hash)) {
        noteFail(ip);
        return sendJson(res, 401, { error: 'current passcode is wrong' });
      }
      await setAuth(next);
      await dropAllSessions();
      const { token } = await createSession();
      setCookie(req, res, token);
      return sendJson(res, 200, { ok: true });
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

    if (url.pathname.startsWith('/api/')) return sendJson(res, 404, { error: 'not found' });

    // static files (no office data lives in them)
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
        'x-content-type-options': 'nosniff',
      });
      fs.createReadStream(filePath).pipe(res);
    });
  } catch (e) {
    console.error(e);
    if (!res.headersSent) sendJson(res, 500, { error: 'server error' });
  }
});

initDb()
  .then(() => ensureAuth())
  .then(() => {
    server.listen(PORT, () => console.log('office listening on ' + PORT));
  })
  .catch((e) => {
    console.error('db init failed', e);
    server.listen(PORT, () => console.log('office listening on ' + PORT + ' (db init failed)'));
  });
