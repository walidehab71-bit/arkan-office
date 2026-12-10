/**
 * Arkan Virtual Office - persistence server with server-side auth and roles.
 *
 * One JSONB row holds the office state. Every read and every write needs a
 * signed-in session, and what a session can read depends on its role:
 *   owner  - everything, and the only role that can write the office state
 *   team   - only their own work (their tasks and handoffs they received)
 *   client - only their project and its outputs
 * Passcodes are scrypt hashes on the server and never leave it.
 */
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const TABLE = 'office_state_v1';
const AUTH_TABLE = 'office_auth_v1';
const SESSION_TABLE = 'office_sessions_v1';
const USER_TABLE = 'office_users_v1';
const ROW_ID = 'arkan';
const SESSION_DAYS = 14;
const COOKIE = 'office_session';
const MAX_FAILS = 8;
const FAIL_WINDOW_MS = 10 * 60 * 1000;
const ROLES = ['team', 'client'];
const STATUSES = ['new', 'doing', 'review', 'done'];

const pool = process.env.DATABASE_URL
  ? new (require('pg').Pool)({
      connectionString: process.env.DATABASE_URL,
      ssl: process.env.DATABASE_URL.includes('localhost') ? false : { rejectUnauthorized: false },
      max: 4,
    })
  : null;

// in-memory fallback when no DATABASE_URL is configured (local dev only)
const mem = {
  state: null,
  version: 0,
  auth: null,
  sessions: new Map(), // token -> { expiresAt, userKey }
  users: new Map(), // id -> user row
};
const fails = new Map(); // key -> { n, until }

// ---------- crypto ----------
function hashPass(pass, salt) {
  return crypto.scryptSync(String(pass), salt, 64).toString('hex');
}
function checkPass(pass, salt, hash) {
  try {
    const a = Buffer.from(hashPass(pass, salt), 'hex');
    const b = Buffer.from(String(hash), 'hex');
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}
function makeCreds(pass) {
  const salt = crypto.randomBytes(16).toString('hex');
  return { salt, hash: hashPass(pass, salt) };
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
  // older sessions predate roles: they belong to the owner
  await pool.query(`ALTER TABLE ${SESSION_TABLE} ADD COLUMN IF NOT EXISTS user_key text`);
  await pool.query(
    `CREATE TABLE IF NOT EXISTS ${USER_TABLE} (
       id text PRIMARY KEY,
       username text NOT NULL UNIQUE,
       role text NOT NULL,
       member_id text,
       project_id text,
       salt text NOT NULL,
       hash text NOT NULL,
       active boolean NOT NULL DEFAULT true,
       created_at timestamptz NOT NULL DEFAULT now(),
       updated_at timestamptz NOT NULL DEFAULT now()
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
  if (!pool) return mem.state ? { data: clean(mem.state), version: mem.version } : null;
  const r = await pool.query(`SELECT data, version, updated_at FROM ${TABLE} WHERE id=$1`, [ROW_ID]);
  if (!r.rows.length) return null;
  return { data: clean(r.rows[0].data), version: r.rows[0].version, updatedAt: r.rows[0].updated_at };
}

async function writeState(data, baseVersion) {
  clean(data);
  if (!pool) {
    mem.state = data;
    mem.version = (mem.version || 0) + 1;
    return { data, version: mem.version };
  }
  const ins = await pool.query(
    `INSERT INTO ${TABLE} (id, data, version, updated_at) VALUES ($1,$2,1,now())
     ON CONFLICT (id) DO UPDATE SET data=$2, version=${TABLE}.version+1, updated_at=now()
     RETURNING version, updated_at`,
    [ROW_ID, data]
  );
  return { data, version: ins.rows[0].version, updatedAt: ins.rows[0].updated_at, clientBaseVersion: baseVersion ?? null };
}

async function getAuth() {
  if (!pool) return mem.auth;
  const r = await pool.query(`SELECT salt, hash FROM ${AUTH_TABLE} WHERE id=$1`, [ROW_ID]);
  return r.rows.length ? { salt: r.rows[0].salt, hash: r.rows[0].hash } : null;
}

async function setAuth(pass) {
  const { salt, hash } = makeCreds(pass);
  if (!pool) {
    mem.auth = { salt, hash };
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
  if (!st) st = await readState();
  if (st && st.data && st.data.settings && 'ownerPin' in st.data.settings) {
    delete st.data.settings.ownerPin;
    await writeState(st.data, st.version);
  }
  console.log('owner passcode initialised');
}

// ---------- users ----------
function publicUser(u) {
  return { id: u.id, username: u.username, role: u.role, memberId: u.member_id || null, projectId: u.project_id || null, active: u.active !== false, createdAt: u.created_at || u.createdAt || null };
}

async function listUsers() {
  if (!pool) return Array.from(mem.users.values()).map(publicUser);
  const r = await pool.query(`SELECT * FROM ${USER_TABLE} ORDER BY created_at ASC`);
  return r.rows.map(publicUser);
}

async function findUserByUsername(username) {
  const u = String(username || '').trim().toLowerCase();
  if (!u) return null;
  if (!pool) return Array.from(mem.users.values()).find((x) => x.username === u) || null;
  const r = await pool.query(`SELECT * FROM ${USER_TABLE} WHERE username=$1`, [u]);
  return r.rows.length ? r.rows[0] : null;
}

async function upsertUser({ id, username, role, memberId, projectId, passcode }) {
  const u = String(username || '').trim().toLowerCase();
  const creds = passcode ? makeCreds(passcode) : null;
  if (!pool) {
    if (id) {
      const cur = mem.users.get(id);
      if (!cur) throw new Error('not found');
      if (mem.users && Array.from(mem.users.values()).some((x) => x.username === u && x.id !== id)) throw new Error('username taken');
      Object.assign(cur, { username: u, role, member_id: memberId || null, project_id: projectId || null });
      if (creds) Object.assign(cur, creds);
      return publicUser(cur);
    }
    const dup = Array.from(mem.users.values()).some((x) => x.username === u);
    if (dup) throw new Error('username taken');
    const row = {
      id: 'u-' + crypto.randomBytes(6).toString('hex'),
      username: u,
      role,
      member_id: memberId || null,
      project_id: projectId || null,
      salt: creds.salt,
      hash: creds.hash,
      active: true,
      createdAt: new Date().toISOString(),
    };
    mem.users.set(row.id, row);
    return publicUser(row);
  }
  if (id) {
    const cur = await pool.query(`SELECT * FROM ${USER_TABLE} WHERE id=$1`, [id]);
    if (!cur.rows.length) throw new Error('not found');
    const r = creds
      ? await pool.query(
          `UPDATE ${USER_TABLE} SET username=$2, role=$3, member_id=$4, project_id=$5, salt=$6, hash=$7, updated_at=now() WHERE id=$1 RETURNING *`,
          [id, u, role, memberId || null, projectId || null, creds.salt, creds.hash]
        )
      : await pool.query(
          `UPDATE ${USER_TABLE} SET username=$2, role=$3, member_id=$4, project_id=$5, updated_at=now() WHERE id=$1 RETURNING *`,
          [id, u, role, memberId || null, projectId || null]
        );
    return publicUser(r.rows[0]);
  }
  const r = await pool.query(
    `INSERT INTO ${USER_TABLE} (username, role, member_id, project_id, salt, hash) VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
    [u, role, memberId || null, projectId || null, creds.salt, creds.hash]
  );
  return publicUser(r.rows[0]);
}

async function setUserActive(id, active) {
  if (!pool) {
    const cur = mem.users.get(id);
    if (!cur) throw new Error('not found');
    cur.active = !!active;
    return publicUser(cur);
  }
  const r = await pool.query(`UPDATE ${USER_TABLE} SET active=$2, updated_at=now() WHERE id=$1 RETURNING *`, [id, !!active]);
  if (!r.rows.length) throw new Error('not found');
  return publicUser(r.rows[0]);
}

async function deleteUser(id) {
  if (!pool) {
    mem.users.delete(id);
    for (const [t, s] of mem.sessions) if (s.userKey === id) mem.sessions.delete(t);
    return true;
  }
  await pool.query(`DELETE FROM ${USER_TABLE} WHERE id=$1`, [id]);
  await pool.query(`DELETE FROM ${SESSION_TABLE} WHERE user_key=$1`, [id]);
  return true;
}

// ---------- sessions ----------
async function createSession(userKey) {
  const token = crypto.randomBytes(32).toString('base64url');
  const expires = new Date(Date.now() + SESSION_DAYS * 864e5);
  if (!pool) mem.sessions.set(token, { expiresAt: expires.getTime(), userKey: userKey || null });
  else await pool.query(`INSERT INTO ${SESSION_TABLE} (token, expires_at, user_key) VALUES ($1,$2,$3)`, [token, expires, userKey || null]);
  return { token, expires };
}

async function sessionInfo(token) {
  if (!token) return null;
  if (!pool) {
    const s = mem.sessions.get(token);
    if (!s || s.expiresAt <= Date.now()) return null;
    return { userKey: s.userKey || null };
  }
  const r = await pool.query(`SELECT user_key FROM ${SESSION_TABLE} WHERE token=$1 AND expires_at > now()`, [token]);
  if (!r.rows.length) return null;
  return { userKey: r.rows[0].user_key || null };
}

async function dropSession(token) {
  if (!token) return;
  if (!pool) mem.sessions.delete(token);
  else await pool.query(`DELETE FROM ${SESSION_TABLE} WHERE token=$1`, [token]);
}

async function dropAllSessions() {
  if (!pool) mem.sessions.clear();
  else await pool.query(`DELETE FROM ${SESSION_TABLE}`);
}

/** Resolve a request to { role, userKey, memberId, projectId }. */
async function whoIs(req) {
  const token = cookies(req)[COOKIE];
  const s = await sessionInfo(token);
  if (!s) return null;
  if (!s.userKey) return { role: 'owner', userKey: null };
  const list = await listUsers();
  const u = list.find((x) => x.id === s.userKey);
  if (!u || !u.active) return null;
  return { role: u.role, userKey: u.id, memberId: u.memberId, projectId: u.projectId, username: u.username };
}

// ---------- scoping: what each role may read ----------
function minimalMember(m) {
  return { id: m.id, name: m.name, title: m.title || '', dept: m.dept, color: m.color, availability: m.availability, kind: m.kind };
}

function scopeState(state, who) {
  const base = {
    company: { name: (state.company && state.company.name) || 'أركان', tagline: (state.company && state.company.tagline) || '', showLeads: false, goals: [] },
    // look only: no secrets, so a team member sees the office the owner picked
    settings: { theme: (state.settings && state.settings.theme) || 'navy', layout: (state.settings && state.settings.layout) || 'wide', accent: (state.settings && state.settings.accent) || '' },
    role: who.role,
    departments: [],
    members: [],
    projects: [],
    tasks: [],
    leads: [],
    log: [],
  };

  if (who.role === 'owner') return Object.assign(clean(state), { role: 'owner' });

  const members = state.members || [];
  const tasks = state.tasks || [];
  const depts = state.departments || [];
  const projects = state.projects || [];

  if (who.role === 'team') {
    const me = members.find((m) => m.id === who.memberId);
    if (!me) return { ...base, empty: 'member-missing' };
    const mine = tasks.filter((t) => t.owner === me.id || (t.handoffs || []).some((h) => h.to === me.id));
    const deptIds = new Set(mine.map((t) => t.dept).concat([me.dept]));
    base.departments = depts.filter((d) => deptIds.has(d.id));
    base.members = members.filter((m) => m.dept === me.dept || m.id === me.id).map(minimalMember);
    base.projects = projects.filter((p) => mine.some((t) => t.project === p.id));
    base.tasks = mine.map((t) => ({
      id: t.id,
      title: t.title,
      project: t.project,
      dept: t.dept,
      owner: t.owner,
      due: t.due,
      status: t.status,
      output: t.output,
      needsOwner: false,
      demo: !!t.demo,
      handoffs: (t.handoffs || []).map((h) => ({ at: h.at, from: h.from, to: h.to, what: h.what })),
      notes: '',
    }));
    base.me = minimalMember(me);
    return base;
  }

  if (who.role === 'client') {
    const proj = projects.find((p) => p.id === who.projectId);
    if (!proj) return { ...base, empty: 'project-missing' };
    const mine = tasks.filter((t) => t.project === proj.id);
    base.project = { id: proj.id, name: proj.name };
    base.tasks = mine.map((t) => {
      const owner = members.find((m) => m.id === t.owner);
      const dept = depts.find((d) => d.id === t.dept);
      return {
        id: t.id,
        title: t.title,
        status: t.status,
        due: t.due,
        // a client sees what was actually delivered, not internal drafting notes
        output: t.status === 'done' || t.status === 'review' ? t.output || '' : '',
        ownerName: owner ? owner.name : '',
        deptName: dept ? dept.name : '',
      };
    });
    return base;
  }

  return base;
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
  res.writeHead(code, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
  });
  res.end(JSON.stringify(body));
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

async function jsonBody(req) {
  const raw = await readBody(req);
  if (!raw) return {};
  return JSON.parse(raw);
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
  const parts = [COOKIE + '=' + token, 'HttpOnly', 'SameSite=Strict', 'Path=/', 'Max-Age=' + SESSION_DAYS * 86400];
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
      const who = await whoIs(req);
      return sendJson(res, 200, { authed: !!who, role: who ? who.role : null, username: who ? who.username || null : null });
    }

    if (url.pathname === '/api/login' && req.method === 'POST') {
      if (blocked(ip)) return sendJson(res, 429, { error: 'too many tries, wait a bit' });
      let body;
      try {
        body = await jsonBody(req);
      } catch {
        return sendJson(res, 400, { error: 'invalid json' });
      }
      const pass = String(body.passcode || '');
      const username = String(body.username || '').trim().toLowerCase();
      if (!pass) return sendJson(res, 401, { error: 'wrong passcode' });

      if (!username) {
        // owner: the single office passcode
        const auth = await getAuth();
        if (!auth || !checkPass(pass, auth.salt, auth.hash)) {
          noteFail(ip);
          return sendJson(res, 401, { error: 'wrong passcode' });
        }
        fails.delete(ip);
        const { token } = await createSession(null);
        setCookie(req, res, token);
        return sendJson(res, 200, { ok: true, role: 'owner' });
      }

      const u = await findUserByUsername(username);
      if (!u || u.active === false || !checkPass(pass, u.salt, u.hash)) {
        noteFail(ip);
        return sendJson(res, 401, { error: 'wrong username or passcode' });
      }
      fails.delete(ip);
      const { token } = await createSession(u.id);
      setCookie(req, res, token);
      return sendJson(res, 200, { ok: true, role: u.role });
    }

    if (url.pathname === '/api/logout' && req.method === 'POST') {
      await dropSession(cookies(req)[COOKIE]);
      clearCookie(req, res);
      return sendJson(res, 200, { ok: true });
    }

    // ---------- everything below needs a session ----------
    const who = await whoIs(req);
    if (!who) {
      if (url.pathname.startsWith('/api/')) return sendJson(res, 401, { error: 'auth required' });
      // static files are public; they carry no office data
    }

    if (url.pathname === '/api/passcode' && req.method === 'POST') {
      if (!who) return sendJson(res, 401, { error: 'auth required' });
      if (who.role !== 'owner') return sendJson(res, 403, { error: 'owner only' });
      let body;
      try {
        body = await jsonBody(req);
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
      const { token } = await createSession(null);
      setCookie(req, res, token);
      return sendJson(res, 200, { ok: true });
    }

    // ----- owner: office state -----
    if (url.pathname === '/api/state' && req.method === 'GET') {
      if (!who) return sendJson(res, 401, { error: 'auth required' });
      const st = await readState();
      if (!st) return sendJson(res, 200, { data: null, version: 0, role: who.role });
      return sendJson(res, 200, { data: scopeState(st.data, who), version: st.version, updatedAt: st.updatedAt, role: who.role });
    }

    if (url.pathname === '/api/state' && (req.method === 'PUT' || req.method === 'POST')) {
      if (!who) return sendJson(res, 401, { error: 'auth required' });
      if (who.role !== 'owner') return sendJson(res, 403, { error: 'owner only' });
      let body;
      try {
        body = await jsonBody(req);
      } catch {
        return sendJson(res, 400, { error: 'invalid json' });
      }
      if (!body || typeof body.data !== 'object' || body.data === null) return sendJson(res, 400, { error: 'missing data' });
      const out = await writeState(body.data, body.version);
      return sendJson(res, 200, { version: out.version, updatedAt: out.updatedAt });
    }

    if (url.pathname === '/api/reset' && req.method === 'POST') {
      if (!who) return sendJson(res, 401, { error: 'auth required' });
      if (who.role !== 'owner') return sendJson(res, 403, { error: 'owner only' });
      let body = {};
      try {
        body = await jsonBody(req);
      } catch {}
      if (!body || typeof body.data !== 'object' || body.data === null) return sendJson(res, 400, { error: 'missing data' });
      const out = await writeState(body.data, null);
      return sendJson(res, 200, { version: out.version, updatedAt: out.updatedAt });
    }

    // ----- team: move their own task along -----
    if (url.pathname === '/api/task-status' && req.method === 'POST') {
      if (!who) return sendJson(res, 401, { error: 'auth required' });
      if (who.role !== 'team') return sendJson(res, 403, { error: 'team only' });
      let body;
      try {
        body = await jsonBody(req);
      } catch {
        return sendJson(res, 400, { error: 'invalid json' });
      }
      const status = String(body.status || '');
      if (!STATUSES.includes(status)) return sendJson(res, 400, { error: 'bad status' });
      const st = await readState();
      if (!st) return sendJson(res, 404, { error: 'no state' });
      const task = (st.data.tasks || []).find((t) => t.id === body.taskId);
      // a team account may only move a task it owns
      if (!task || task.owner !== who.memberId) return sendJson(res, 403, { error: 'not your task' });
      task.status = status;
      task.updatedAt = new Date().toISOString();
      if (status === 'done') task.completedAt = new Date().toISOString().slice(0, 10);
      st.data.log = (st.data.log || []).slice(0, 199);
      st.data.log.unshift({ at: new Date().toISOString(), type: 'task.status', task: task.id, value: status, by: 'team:' + (who.username || '') });
      const out = await writeState(st.data, st.version);
      return sendJson(res, 200, { ok: true, version: out.version });
    }

    // ----- owner: access accounts -----
    if (url.pathname === '/api/users' && req.method === 'GET') {
      if (!who) return sendJson(res, 401, { error: 'auth required' });
      if (who.role !== 'owner') return sendJson(res, 403, { error: 'owner only' });
      return sendJson(res, 200, { users: await listUsers() });
    }

    if (url.pathname === '/api/users' && req.method === 'POST') {
      if (!who) return sendJson(res, 401, { error: 'auth required' });
      if (who.role !== 'owner') return sendJson(res, 403, { error: 'owner only' });
      let body;
      try {
        body = await jsonBody(req);
      } catch {
        return sendJson(res, 400, { error: 'invalid json' });
      }
      const role = String(body.role || '');
      const username = String(body.username || '').trim().toLowerCase();
      const passcode = String(body.passcode || '');
      if (!ROLES.includes(role)) return sendJson(res, 400, { error: 'role must be team or client' });
      if (!/^[a-z0-9._-]{3,24}$/.test(username)) return sendJson(res, 400, { error: 'username 3-24 letters/numbers' });
      if (passcode.length < 6) return sendJson(res, 400, { error: 'passcode too short (6+)' });
      if (role === 'team' && !body.memberId) return sendJson(res, 400, { error: 'member required' });
      if (role === 'client' && !body.projectId) return sendJson(res, 400, { error: 'project required' });
      try {
        const u = await upsertUser({ id: body.id || null, username, role, memberId: body.memberId, projectId: body.projectId, passcode });
        return sendJson(res, 200, { ok: true, user: u });
      } catch (e) {
        const msg = /taken/.test(e.message) ? 'username already used' : 'could not save account';
        return sendJson(res, 400, { error: msg });
      }
    }

    if (url.pathname === '/api/users/toggle' && req.method === 'POST') {
      if (!who) return sendJson(res, 401, { error: 'auth required' });
      if (who.role !== 'owner') return sendJson(res, 403, { error: 'owner only' });
      const body = await jsonBody(req);
      try {
        return sendJson(res, 200, { ok: true, user: await setUserActive(body.id, !!body.active) });
      } catch {
        return sendJson(res, 404, { error: 'not found' });
      }
    }

    if (url.pathname === '/api/users/delete' && req.method === 'POST') {
      if (!who) return sendJson(res, 401, { error: 'auth required' });
      if (who.role !== 'owner') return sendJson(res, 403, { error: 'owner only' });
      const body = await jsonBody(req);
      await deleteUser(body.id);
      return sendJson(res, 200, { ok: true });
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
