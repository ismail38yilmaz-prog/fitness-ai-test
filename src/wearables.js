/* FormCoach — akıllı saat / platform bağlantıları (Strava, Polar)
   Kurallar (Strava API Agreement & Policy, 2026):
   - Strava verisi yapay zekâ modellerine (prompt, embedding, RAG dahil) VERİLMEZ.
   - Strava verisi yalnızca verinin sahibi olan kullanıcıya gösterilir; antrenöre/başka kullanıcıya gösterilmez.
   - Strava verisi sunucuda saklanmaz: her istekte Strava’dan anlık çekilir (önbellek yok). Yalnızca erişim token’ları saklanır.
   - Gösterilen her Strava aktivitesinde "View on Strava" bağlantısı bulunur.
   Token’lar veritabanında AES-GCM ile şifrelenmiş olarak tutulur.
*/
const enc = new TextEncoder(), dec = new TextDecoder();

let schemaReady = false;
export async function ensureSchema(env) {
  if (schemaReady) return;
  await env.DB.batch([
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS connections (user_id TEXT NOT NULL, provider TEXT NOT NULL, token TEXT NOT NULL, ext_user_id TEXT, created_at INTEGER NOT NULL, PRIMARY KEY (user_id, provider))`),
    env.DB.prepare(`CREATE TABLE IF NOT EXISTS oauth_states (state TEXT PRIMARY KEY, user_id TEXT NOT NULL, provider TEXT NOT NULL, expires_at INTEGER NOT NULL)`)
  ]);
  schemaReady = true;
}

const PROVIDERS = {
  strava: {
    configured: env => !!(env.STRAVA_CLIENT_ID && env.STRAVA_CLIENT_SECRET),
    authUrl: (env, redirect, state) => `https://www.strava.com/oauth/authorize?` + new URLSearchParams({client_id: env.STRAVA_CLIENT_ID, redirect_uri: redirect, response_type: 'code', approval_prompt: 'auto', scope: 'read,activity:read_all', state})
  },
  polar: {
    configured: env => !!(env.POLAR_CLIENT_ID && env.POLAR_CLIENT_SECRET),
    authUrl: (env, redirect, state) => `https://flow.polar.com/oauth2/authorization?` + new URLSearchParams({response_type: 'code', client_id: env.POLAR_CLIENT_ID, redirect_uri: redirect, scope: 'accesslink.read_all', state})
  }
};

export function providerStatus(env) {
  return Object.fromEntries(Object.keys(PROVIDERS).map(p => [p, PROVIDERS[p].configured(env)]));
}

/* ---------- Şifreleme ---------- */
async function key(env) {
  const material = env.TOKEN_KEY || ('fc:' + (env.STRAVA_CLIENT_SECRET || '') + (env.POLAR_CLIENT_SECRET || ''));
  const raw = await crypto.subtle.digest('SHA-256', enc.encode(material));
  return crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']);
}
async function seal(env, obj) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = new Uint8Array(await crypto.subtle.encrypt({name: 'AES-GCM', iv}, await key(env), enc.encode(JSON.stringify(obj))));
  const out = new Uint8Array(iv.length + ct.length); out.set(iv); out.set(ct, iv.length);
  return btoa(String.fromCharCode(...out));
}
async function open(env, s) {
  const b = Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const pt = await crypto.subtle.decrypt({name: 'AES-GCM', iv: b.slice(0, 12)}, await key(env), b.slice(12));
  return JSON.parse(dec.decode(pt));
}

/* ---------- OAuth ---------- */
export async function connectStart(env, user, provider, origin) {
  const P = PROVIDERS[provider];
  if (!P) return {error: 'Bilinmeyen sağlayıcı', status: 404};
  if (!P.configured(env)) return {error: `${provider} bağlantısı henüz yapılandırılmadı (uygulama anahtarları eksik).`, status: 503};
  await ensureSchema(env);
  const state = b64url(crypto.getRandomValues(new Uint8Array(24)));
  await env.DB.batch([
    env.DB.prepare('DELETE FROM oauth_states WHERE expires_at < ?').bind(Date.now()),
    env.DB.prepare('INSERT INTO oauth_states (state, user_id, provider, expires_at) VALUES (?, ?, ?, ?)').bind(state, user.id, provider, Date.now() + 10 * 60_000)
  ]);
  return {redirect: P.authUrl(env, `${origin}/api/callback/${provider}`, state)};
}

export async function connectCallback(env, provider, url) {
  await ensureSchema(env);
  const state = url.searchParams.get('state'), code = url.searchParams.get('code');
  if (url.searchParams.get('error')) return {result: 'iptal'};
  const row = state && await env.DB.prepare('SELECT * FROM oauth_states WHERE state = ? AND provider = ?').bind(state, provider).first();
  if (!row || row.expires_at < Date.now() || !code) return {result: 'hata'};
  await env.DB.prepare('DELETE FROM oauth_states WHERE state = ?').bind(state).run();
  const redirect = `${url.origin}/api/callback/${provider}`;
  let token, ext;
  if (provider === 'strava') {
    const scope = url.searchParams.get('scope') || '';
    if (!scope.includes('activity:read')) return {result: 'izin'};
    const r = await fetch('https://www.strava.com/oauth/token', {method: 'POST', headers: {'content-type': 'application/x-www-form-urlencoded'},
      body: new URLSearchParams({client_id: env.STRAVA_CLIENT_ID, client_secret: env.STRAVA_CLIENT_SECRET, code, grant_type: 'authorization_code'})});
    if (!r.ok) return {result: 'hata'};
    const t = await r.json();
    token = {access: t.access_token, refresh: t.refresh_token, expires_at: t.expires_at * 1000};
    ext = String(t.athlete && t.athlete.id || '');
  } else if (provider === 'polar') {
    const r = await fetch('https://polarremote.com/v2/oauth2/token', {method: 'POST',
      headers: {'content-type': 'application/x-www-form-urlencoded', accept: 'application/json', authorization: 'Basic ' + btoa(`${env.POLAR_CLIENT_ID}:${env.POLAR_CLIENT_SECRET}`)},
      body: new URLSearchParams({grant_type: 'authorization_code', code, redirect_uri: redirect})});
    if (!r.ok) return {result: 'hata'};
    const t = await r.json();
    token = {access: t.access_token};
    ext = String(t.x_user_id || '');
    // Kullanıcıyı AccessLink’e kaydet (409 = zaten kayıtlı)
    const reg = await fetch('https://www.polaraccesslink.com/v3/users', {method: 'POST',
      headers: {'content-type': 'application/json', accept: 'application/json', authorization: `Bearer ${token.access}`},
      body: JSON.stringify({'member-id': row.user_id})});
    if (!reg.ok && reg.status !== 409) return {result: reg.status === 403 ? 'polar-onay' : 'hata'};
  } else return {result: 'hata'};
  await env.DB.prepare('INSERT INTO connections (user_id, provider, token, ext_user_id, created_at) VALUES (?, ?, ?, ?, ?) ON CONFLICT(user_id, provider) DO UPDATE SET token = excluded.token, ext_user_id = excluded.ext_user_id, created_at = excluded.created_at')
    .bind(row.user_id, provider, await seal(env, token), ext, Date.now()).run();
  return {result: 'ok'};
}

export async function listConnections(env, user) {
  await ensureSchema(env);
  const rows = await env.DB.prepare('SELECT provider, created_at FROM connections WHERE user_id = ?').bind(user.id).all();
  return rows.results;
}

export async function disconnect(env, user, provider) {
  await ensureSchema(env);
  const row = await env.DB.prepare('SELECT * FROM connections WHERE user_id = ? AND provider = ?').bind(user.id, provider).first();
  if (row) {
    try {
      const tok = await freshToken(env, row);
      if (provider === 'strava') await fetch('https://www.strava.com/oauth/deauthorize', {method: 'POST', headers: {authorization: `Bearer ${tok.access}`}});
      if (provider === 'polar' && row.ext_user_id) await fetch(`https://www.polaraccesslink.com/v3/users/${encodeURIComponent(row.ext_user_id)}`, {method: 'DELETE', headers: {authorization: `Bearer ${tok.access}`}});
    } catch (e) { /* sağlayıcıya ulaşılamasa da yerel bağlantı silinir */ }
    await env.DB.prepare('DELETE FROM connections WHERE user_id = ? AND provider = ?').bind(user.id, provider).run();
  }
}

export async function deleteAllConnections(env, user) {
  await ensureSchema(env);
  const rows = await env.DB.prepare('SELECT provider FROM connections WHERE user_id = ?').bind(user.id).all();
  for (const r of rows.results) await disconnect(env, user, r.provider);
}

async function freshToken(env, row) {
  const tok = await open(env, row.token);
  if (row.provider === 'strava' && tok.expires_at < Date.now() + 120_000) {
    const r = await fetch('https://www.strava.com/oauth/token', {method: 'POST', headers: {'content-type': 'application/x-www-form-urlencoded'},
      body: new URLSearchParams({client_id: env.STRAVA_CLIENT_ID, client_secret: env.STRAVA_CLIENT_SECRET, grant_type: 'refresh_token', refresh_token: tok.refresh})});
    if (!r.ok) throw new Error('Strava oturumu yenilenemedi');
    const t = await r.json();
    const nt = {access: t.access_token, refresh: t.refresh_token, expires_at: t.expires_at * 1000};
    await env.DB.prepare('UPDATE connections SET token = ? WHERE user_id = ? AND provider = ?').bind(await seal(env, nt), row.user_id, 'strava').run();
    return nt;
  }
  return tok;
}

/* ---------- Veri özeti (anlık çekilir, saklanmaz) ---------- */
const isoDur = s => { const m = String(s || '').match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:([\d.]+)S)?/); return m ? (+(m[1] || 0)) * 60 + (+(m[2] || 0)) + (+(m[3] || 0)) / 60 : 0; };

export async function summary(env, user) {
  await ensureSchema(env);
  const rows = await env.DB.prepare('SELECT * FROM connections WHERE user_id = ?').bind(user.id).all();
  const out = {activities: [], nights: [], recharge: [], errors: {}};
  for (const row of rows.results) {
    try {
      const tok = await freshToken(env, row);
      const auth = {authorization: `Bearer ${tok.access}`, accept: 'application/json'};
      if (row.provider === 'strava') {
        const after = Math.floor(Date.now() / 1000) - 8 * 86400;
        const r = await fetch(`https://www.strava.com/api/v3/athlete/activities?after=${after}&per_page=50`, {headers: auth});
        if (!r.ok) throw new Error('Strava ' + r.status);
        for (const a of await r.json()) out.activities.push({source: 'strava', id: String(a.id), name: a.name, sport: a.sport_type || a.type,
          start: a.start_date_local, minutes: Math.round((a.moving_time || 0) / 60), hr: a.average_heartrate || null, url: `https://www.strava.com/activities/${a.id}`});
      }
      if (row.provider === 'polar') {
        const [ex, sl, nr] = await Promise.all(['/v3/exercises', '/v3/users/sleep', '/v3/users/nightly-recharge'].map(p => fetch('https://www.polaraccesslink.com' + p, {headers: auth})));
        if (ex.ok) for (const e of await ex.json()) out.activities.push({source: 'polar', id: String(e.id), name: e.sport, sport: e.sport, start: e.start_time, minutes: Math.round(isoDur(e.duration)), hr: e.heart_rate && e.heart_rate.average || null});
        if (sl.ok) for (const n of ((await sl.json()).nights || [])) out.nights.push({source: 'polar', date: n.date, hours: Math.round(((n.light_sleep || 0) + (n.deep_sleep || 0) + (n.rem_sleep || 0)) / 360) / 10, score: n.sleep_score ?? null});
        if (nr.ok) for (const n of ((await nr.json()).recharges || [])) out.recharge.push({source: 'polar', date: n.date, hrv: n.heart_rate_variability_avg ?? null, hr: n.heart_rate_avg ?? null});
        if (!ex.ok && !sl.ok && !nr.ok) throw new Error('Polar ' + ex.status);
      }
    } catch (e) { out.errors[row.provider] = e.message; }
  }
  out.activities.sort((a, b) => String(b.start).localeCompare(String(a.start)));
  return out;
}

/* ---------- Strava webhook: kullanıcı Strava’dan erişimi kaldırınca bağlantıyı sil ---------- */
export async function stravaWebhook(env, req, url) {
  if (req.method === 'GET') {
    if (env.STRAVA_VERIFY_TOKEN && url.searchParams.get('hub.verify_token') === env.STRAVA_VERIFY_TOKEN)
      return new Response(JSON.stringify({'hub.challenge': url.searchParams.get('hub.challenge')}), {headers: {'content-type': 'application/json'}});
    return new Response('forbidden', {status: 403});
  }
  const ev = await req.json().catch(() => ({}));
  if (ev.object_type === 'athlete' && ev.updates && String(ev.updates.authorized) === 'false') {
    await ensureSchema(env);
    await env.DB.prepare("DELETE FROM connections WHERE provider = 'strava' AND ext_user_id = ?").bind(String(ev.owner_id)).run();
  }
  return new Response('ok');
}

function b64url(u8) { let s = ''; u8.forEach(b => s += String.fromCharCode(b)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
