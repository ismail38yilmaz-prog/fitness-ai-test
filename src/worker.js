/* FormCoach API — Cloudflare Worker
   Rotalar (hepsi /api altında, JSON):
     POST   /api/register      {email, password}         hesap aç + oturum
     POST   /api/login         {email, password}         oturum aç
     POST   /api/logout                                  oturumu kapat
     GET    /api/me                                      kullanıcı + plan + kota
     GET    /api/data                                    tüm veriler {key: {value, updated_at}}
     PUT    /api/data/:key     {value, updated_at}       tek anahtarı kaydet (profile|checkins|analyses|flags|sessions)
     GET    /api/export                                  tüm verileri JSON olarak indir (KVKK)
     DELETE /api/me            {password}                hesabı ve tüm verileri sil
     GET    /api/connect/:p    Strava/Polar bağlantısını başlat (yönlendirme)
     GET    /api/callback/:p   sağlayıcıdan dönüş
     DELETE /api/connect/:p    bağlantıyı kaldır (sağlayıcıda da iptal eder)
     GET    /api/wearables     yapılandırılmış sağlayıcılar + bağlantılar
     GET    /api/wearables/summary  son aktiviteler, uyku, HRV (anlık, saklanmaz)
     GET/POST /api/strava/webhook   Strava erişim iptali bildirimi
     POST   /api/coach         AI koç (Claude, araç kullanımlı, günlük sınır)
     GET    /api/admin/ai-usage  AI kullanım/maliyet raporu (ADMIN_EMAIL)
   Güvenlik: PBKDF2-SHA256 şifre özeti, HttpOnly+Secure çerez, token’ın yalnızca özeti saklanır,
   değiştiren isteklerde X-FC başlığı (CSRF), 10 hatalı girişte 15 dk kilit, gövde boyut sınırı.
*/
import {coach, aiUsage} from './coach.js';
import {connectStart, connectCallback, listConnections, disconnect, deleteAllConnections, summary, stravaWebhook, providerStatus} from './wearables.js';
const KEYS = ['profile','checkins','analyses','flags','sessions'];
const SESSION_DAYS = 30;
const MAX_BODY = 600_000;
const PBKDF2_ITER = 100_000;
const enc = new TextEncoder();

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (!url.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    if (!env.DB) return json({error: 'Hesap sistemi henüz etkin değil (veritabanı bağlı değil)'}, 503);
    try {
      return await route(req, env, url);
    } catch (e) {
      if (e instanceof HttpError) return json({error: e.message}, e.status);
      console.error(e);
      return json({error: 'Sunucu hatası'}, 500);
    }
  }
};

class HttpError extends Error { constructor(status, msg){ super(msg); this.status = status; } }
const fail = (s, m) => { throw new HttpError(s, m); };

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {status, headers: {'content-type':'application/json; charset=utf-8', 'cache-control':'no-store', ...headers}});
}

async function body(req) {
  const len = +req.headers.get('content-length') || 0;
  if (len > MAX_BODY) fail(413, 'İstek çok büyük');
  const text = await req.text();
  if (text.length > MAX_BODY) fail(413, 'İstek çok büyük');
  try { return text ? JSON.parse(text) : {}; } catch { fail(400, 'Geçersiz JSON'); }
}

async function route(req, env, url) {
  const p = url.pathname, m = req.method;
  // Dış servislerden gelen istekler (CSRF başlığı taşımaz)
  if (p === '/api/strava/webhook') return stravaWebhook(env, req, url);
  const cb = p.match(/^\/api\/callback\/(strava|polar)$/);
  if (cb && m === 'GET') {
    const r = await connectCallback(env, cb[1], url);
    return Response.redirect(`${url.origin}/?baglanti=${cb[1]}&sonuc=${r.result}`, 302);
  }
  if (m !== 'GET' && req.headers.get('x-fc') !== '1') fail(403, 'Geçersiz istek');

  /* ---------- Yarış sayacı: hesap gerekmez, yalnızca anonim cihaz kimliği ve yarış kimliği tutulur ---------- */
  if (p === '/api/races/counts' && m === 'GET') return raceCounts(env);
  if (p === '/api/races/goal' && m === 'POST') return raceGoal(env, await body(req));

  if (p === '/api/register' && m === 'POST') return register(req, env);
  if (p === '/api/login' && m === 'POST') return login(req, env);
  if (p === '/api/logout' && m === 'POST') return logout(req, env);

  const user = await currentUser(req, env);
  if (p === '/api/me' && m === 'GET') {
    if (!user) return json({user: null});
    return json({user: await publicUser(env, user)});
  }
  if (!user) fail(401, 'Oturum açman gerekiyor');

  /* ---------- Akıllı saat / platform bağlantıları ---------- */
  const cn = p.match(/^\/api\/connect\/(strava|polar)$/);
  if (cn && m === 'GET') {
    const r = await connectStart(env, user, cn[1], url.origin);
    if (r.error) return Response.redirect(`${url.origin}/?baglanti=${cn[1]}&sonuc=yapilandirilmadi`, 302);
    return Response.redirect(r.redirect, 302);
  }
  if (cn && m === 'DELETE') { await disconnect(env, user, cn[1]); return json({ok: true}); }
  if (p === '/api/coach' && m === 'POST') { const r = await coach(env, user, await body(req)); return json(r.data, r.status); }
  if (p === '/api/admin/ai-usage' && m === 'GET') { const r = await aiUsage(env, user, url); return json(r.data, r.status); }
  if (p === '/api/wearables' && m === 'GET') return json({providers: providerStatus(env), connections: await listConnections(env, user)});
  if (p === '/api/wearables/summary' && m === 'GET') return json(await summary(env, user));

  if (p === '/api/data' && m === 'GET') {
    const rows = await env.DB.prepare('SELECT key, value, updated_at FROM user_data WHERE user_id = ?').bind(user.id).all();
    const out = {};
    for (const r of rows.results) out[r.key] = {value: JSON.parse(r.value), updated_at: r.updated_at};
    return json(out);
  }
  const mk = p.match(/^\/api\/data\/([a-z]+)$/);
  if (mk && m === 'PUT') {
    const key = mk[1];
    if (!KEYS.includes(key)) fail(404, 'Bilinmeyen alan');
    const b = await body(req);
    const value = validate(key, b.value);
    if (key === 'analyses') await checkQuota(env, user, value);
    const ts = Math.min(Date.now(), +b.updated_at || Date.now());
    await env.DB.prepare('INSERT INTO user_data (user_id, key, value, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(user_id, key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at')
      .bind(user.id, key, JSON.stringify(value), ts).run();
    return json({ok: true, updated_at: ts});
  }
  if (p === '/api/export' && m === 'GET') {
    const rows = await env.DB.prepare('SELECT key, value, updated_at FROM user_data WHERE user_id = ?').bind(user.id).all();
    const data = {exported_at: new Date().toISOString(), account: {email: user.email, plan: user.plan, created_at: new Date(user.created_at).toISOString()}};
    for (const r of rows.results) data[r.key] = JSON.parse(r.value);
    return json(data, 200, {'content-disposition': 'attachment; filename="formcoach-verilerim.json"'});
  }
  if (p === '/api/me' && m === 'DELETE') {
    const b = await body(req);
    if (!(await verifyPassword(String(b.password || ''), user.salt, user.pass_hash))) fail(403, 'Şifre hatalı');
    await deleteAllConnections(env, user);
    await env.DB.batch([
      env.DB.prepare('DELETE FROM user_data WHERE user_id = ?').bind(user.id),
      env.DB.prepare('CREATE TABLE IF NOT EXISTS ai_usage (user_id TEXT NOT NULL, day TEXT NOT NULL, msgs INTEGER NOT NULL DEFAULT 0, calls INTEGER NOT NULL DEFAULT 0, in_tok INTEGER NOT NULL DEFAULT 0, out_tok INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (user_id, day))'),
      env.DB.prepare('DELETE FROM ai_usage WHERE user_id = ?').bind(String(user.id)),
      env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(user.id),
      env.DB.prepare('DELETE FROM users WHERE id = ?').bind(user.id)
    ]);
    return json({ok: true}, 200, {'set-cookie': cookie('', 0)});
  }
  fail(404, 'Bulunamadı');
}

/* ---------- Hesap ---------- */
function cleanEmail(e) {
  e = String(e || '').trim().toLowerCase();
  if (e.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) fail(400, 'Geçerli bir e-posta gir');
  return e;
}
function checkPassword(pw) {
  pw = String(pw || '');
  if (pw.length < 8) fail(400, 'Şifre en az 8 karakter olmalı');
  if (pw.length > 200) fail(400, 'Şifre çok uzun');
  return pw;
}

async function register(req, env) {
  const b = await body(req);
  const email = cleanEmail(b.email), pw = checkPassword(b.password);
  if (!b.consent) fail(400, 'Devam etmek için aydınlatma metnini onaylaman gerekiyor');
  const exists = await env.DB.prepare('SELECT 1 FROM users WHERE email = ?').bind(email).first();
  if (exists) fail(409, 'Bu e-posta ile kayıtlı bir hesap var');
  const salt = b64(crypto.getRandomValues(new Uint8Array(16)));
  const hash = await hashPassword(pw, salt);
  const id = crypto.randomUUID();
  await env.DB.prepare('INSERT INTO users (id, email, pass_hash, salt, created_at) VALUES (?, ?, ?, ?, ?)').bind(id, email, hash, salt, Date.now()).run();
  const user = await env.DB.prepare('SELECT * FROM users WHERE id = ?').bind(id).first();
  return startSession(env, user, 201);
}

async function login(req, env) {
  const b = await body(req);
  const email = cleanEmail(b.email), pw = String(b.password || '');
  const user = await env.DB.prepare('SELECT * FROM users WHERE email = ?').bind(email).first();
  const now = Date.now();
  if (!user) { await hashPassword(pw || 'x', 'AAAAAAAAAAAAAAAAAAAAAA=='); fail(401, 'E-posta veya şifre hatalı'); }
  if (user.locked_until > now) fail(429, 'Çok fazla hatalı deneme. 15 dakika sonra tekrar dene.');
  if (!(await verifyPassword(pw, user.salt, user.pass_hash))) {
    const f = user.failed_logins + 1;
    await env.DB.prepare('UPDATE users SET failed_logins = ?, locked_until = ? WHERE id = ?').bind(f >= 10 ? 0 : f, f >= 10 ? now + 15*60_000 : 0, user.id).run();
    fail(401, 'E-posta veya şifre hatalı');
  }
  await env.DB.prepare('UPDATE users SET failed_logins = 0, locked_until = 0 WHERE id = ?').bind(user.id).run();
  return startSession(env, user, 200);
}

async function logout(req, env) {
  const tok = readCookie(req);
  if (tok) await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(await sha256(tok)).run();
  return json({ok: true}, 200, {'set-cookie': cookie('', 0)});
}

async function startSession(env, user, status) {
  const tok = b64url(crypto.getRandomValues(new Uint8Array(32)));
  const exp = Date.now() + SESSION_DAYS * 864e5;
  await env.DB.batch([
    env.DB.prepare('DELETE FROM sessions WHERE user_id = ? AND expires_at < ?').bind(user.id, Date.now()),
    env.DB.prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)').bind(await sha256(tok), user.id, exp)
  ]);
  return json({user: await publicUser(env, user)}, status, {'set-cookie': cookie(tok, SESSION_DAYS * 86400)});
}

async function currentUser(req, env) {
  const tok = readCookie(req); if (!tok) return null;
  const row = await env.DB.prepare('SELECT u.* , s.expires_at FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ?').bind(await sha256(tok)).first();
  if (!row || row.expires_at < Date.now()) return null;
  return row;
}

async function publicUser(env, user) {
  return {email: user.email, plan: user.plan, created_at: user.created_at, quota: await quota(env, user), admin: !!env.ADMIN_EMAIL && user.email === String(env.ADMIN_EMAIL).toLowerCase(), ai: !!env.ANTHROPIC_API_KEY};
}

/* ---------- Plan / kota ---------- */
const monthKey = ts => { const d = new Date(ts); return d.getUTCFullYear() + '-' + String(d.getUTCMonth()+1).padStart(2,'0'); };
async function quota(env, user) {
  const limit = env.FREE_ANALYSES_PER_DAY == null ? 3 : +env.FREE_ANALYSES_PER_DAY;
  if (user.plan !== 'free' || !limit) return {limit: null, used: null};
  const row = await env.DB.prepare("SELECT value FROM user_data WHERE user_id = ? AND key = 'analyses'").bind(user.id).first();
  const list = row ? JSON.parse(row.value) : [];
  const d = new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10);
  return {limit, used: list.filter(a => String(a.date||'') === d).length, period: 'day'};
}
async function checkQuota(env, user, list) {
  const limit = env.FREE_ANALYSES_PER_DAY == null ? 3 : +env.FREE_ANALYSES_PER_DAY;
  if (user.plan !== 'free' || !limit) return;  // 0 = sınırsız
  const d = new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10);
  if (list.filter(a => String(a.date||'') === d).length > limit)
    fail(402, `Ücretsiz planda günde ${limit} analiz yapılabilir. Pro ile sınırsız.`);
}

/* ---------- Doğrulama: yalnızca beklenen yapıdaki veriler saklanır ---------- */
function validate(key, v) {
  if (key === 'profile' || key === 'flags') {
    if (!v || typeof v !== 'object' || Array.isArray(v)) fail(400, 'Geçersiz veri');
    return v;
  }
  if (!Array.isArray(v)) fail(400, 'Geçersiz veri');
  if (key === 'checkins') return v.filter(x => x && /^\d{4}-\d{2}-\d{2}$/.test(x.date) && !x.demo).slice(-730);
  if (key === 'analyses') return v.filter(x => x && /^\d{4}-\d{2}-\d{2}$/.test(x.date)).slice(0, 500);
  if (key === 'sessions') return v.filter(x => x && /^\d{4}-\d{2}-\d{2}$/.test(x.date)).slice(0, 1000);
  return v;
}

/* ---------- Kripto yardımcıları ---------- */
async function hashPassword(pw, saltB64) {
  const keyMat = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({name: 'PBKDF2', hash: 'SHA-256', salt: unb64(saltB64), iterations: PBKDF2_ITER}, keyMat, 256);
  return b64(new Uint8Array(bits));
}
async function verifyPassword(pw, salt, expected) {
  const got = await hashPassword(pw, salt);
  if (got.length !== expected.length) return false;
  let d = 0; for (let i = 0; i < got.length; i++) d |= got.charCodeAt(i) ^ expected.charCodeAt(i);
  return d === 0;
}
async function sha256(s) { return b64(new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(s)))); }
function b64(u8) { let s = ''; u8.forEach(b => s += String.fromCharCode(b)); return btoa(s); }
function b64url(u8) { return b64(u8).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); }
function unb64(s) { const b = atob(s); const u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
function cookie(val, maxAge) { return `fc_session=${val}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`; }
function readCookie(req) { const m = (req.headers.get('cookie') || '').match(/(?:^|;\s*)fc_session=([A-Za-z0-9_-]+)/); return m ? m[1] : null; }


/* ---------- Yarış sayacı ----------
   Kişisel veri yok: rastgele cihaz kimliği (UUID), yarış kimliği ve yarış tarihi. Sayılar yalnızca toplam olarak döner. */
const RACE_TABLE = 'CREATE TABLE IF NOT EXISTS race_goals (device TEXT PRIMARY KEY, race TEXT NOT NULL, race_date TEXT, updated INTEGER NOT NULL)';
async function raceGoal(env, b) {
  const dev = String(b.device || ''), race = b.race == null ? null : String(b.race), date = String(b.date || '');
  if (!/^[0-9a-f-]{36}$/i.test(dev)) fail(400, 'Geçersiz cihaz');
  await env.DB.prepare(RACE_TABLE).run();
  if (race === null) { await env.DB.prepare('DELETE FROM race_goals WHERE device = ?').bind(dev).run(); return json({ok: true}); }
  if (!/^[a-z0-9_-]{2,48}$/i.test(race) || (date && !/^\d{4}-\d{2}-\d{2}$/.test(date))) fail(400, 'Geçersiz yarış');
  await env.DB.prepare('INSERT INTO race_goals (device, race, race_date, updated) VALUES (?, ?, ?, ?) ON CONFLICT(device) DO UPDATE SET race = excluded.race, race_date = excluded.race_date, updated = excluded.updated').bind(dev, race, date || null, Date.now()).run();
  return json({ok: true});
}
async function raceCounts(env) {
  await env.DB.prepare(RACE_TABLE).run();
  const today = new Date().toISOString().slice(0, 10), since = Date.now() - 180 * 864e5;
  const rows = await env.DB.prepare('SELECT race, COUNT(*) AS n FROM race_goals WHERE (race_date IS NULL OR race_date >= ?) AND updated > ? GROUP BY race').bind(today, since).all();
  const counts = {}; for (const r of (rows.results || [])) counts[r.race] = r.n;
  return json({counts}, 200, {'cache-control': 'public, max-age=300'});
}
