/* FormCoach AI koç — sunucu tarafı
   POST /api/coach            {messages, context, consent, newTurn}  → Claude (araç kullanımlı)
   GET  /api/admin/ai-usage   ?days=30   (sadece ADMIN_EMAIL)        → kullanıcı başı mesaj, token, maliyet
   Kurallar: sadece spor/antrenman/toparlanma/beslenme; plan değişiklikleri araçlarla (istemcide uygulanır);
   günlük mesaj sınırı; Strava verisi bağlama hiç konmaz (istemci de göndermez). */

const MODEL = env => env.AI_MODEL || 'claude-haiku-5-5';
const PRICE = env => ({inp: +env.AI_PRICE_IN || 0.10, out: +env.AI_PRICE_OUT || 0.50});   // USD / 1M token
const LIMIT = (env, user) => user.plan === 'free' ? (+env.AI_FREE_PER_DAY || 10) : (+env.AI_PRO_PER_DAY || 60);
const MAX_CALLS_PER_DAY = 400;      // araç devamları dahil, kötüye kullanıma karşı tavan
const dayKey = () => new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10);   // Türkiye saati

const INJ = ['achilles','knee','hamstring','groin','lowback','shoulder','ankle'];
const LIFTS = ['squat','dl','bench','row'];
const DAY_ENUM = ['pzt','sal','car','per','cum','cmt','paz','bugun','yarin','dun'];

export const TOOLS = [
  {name:'set_days', description:'Haftanın günlerinin durumunu değiştirir; plan otomatik yeniden dağıtılır. busy=iş/meşgul (antrenman yok), match=maç ya da yarış günü, free=müsait yap, missed=planlanan seansı kaçırdı (havuza geri döner), done=yaptı. recurring=true ise her hafta için kalıcı (sadece busy/match/free).',
    input_schema:{type:'object', properties:{days:{type:'array', items:{type:'object', properties:{day:{type:'string', enum:DAY_ENUM}, status:{type:'string', enum:['busy','match','free','missed','done']}}, required:['day','status']}}, recurring:{type:'boolean'}}, required:['days']}},
  {name:'adjust_today', description:'Bugünkü seansı kullanıcının durumuna göre ayarlar. easier=hacim −%30 ve yük −%10, recovery=hafif toparlanma seansına çevir (ör. zone 2 / mobilite), rest=bugün antrenman yok (plan bozulmaz), normal=ayarı kaldır.',
    input_schema:{type:'object', properties:{mode:{type:'string', enum:['easier','recovery','rest','normal']}, reason:{type:'string'}}, required:['mode']}},
  {name:'move_session_to_today', description:'Kullanıcı bugün antrenman yapmak istiyorsa haftadaki sıradaki seansı bugüne alır (yoksa ek seans ekler).', input_schema:{type:'object', properties:{}}},
  {name:'set_pain', description:'Ağrı/hassasiyet bölgesini işaretler ya da kaldırır. İşaretli bölgeyi zorlayan hareketler güvenli alternatiflerle değişir. Bölgeler: achilles (aşil/baldır), knee (diz önü), hamstring (arka bacak/arka adale), groin (kasık), lowback (bel), shoulder (omuz), ankle (ayak bileği).',
    input_schema:{type:'object', properties:{region:{type:'string', enum:INJ}, active:{type:'boolean'}}, required:['region','active']}},
  {name:'log_set', description:'Kullanıcının bildirdiği bir seti kaydeder ve yük ayarına işler (RIR=bitirdiğinde kaç tekrar daha yapabilirdi).',
    input_schema:{type:'object', properties:{exercise:{type:'string'}, lift:{type:'string', enum:LIFTS}, weight_kg:{type:'number'}, reps:{type:'integer'}, rir:{type:'integer', minimum:0, maximum:6}}, required:['exercise','reps']}},
  {name:'set_lift', description:'Ana kaldırışın güncel değerini kaydeder (programdaki kilolar buna göre hesaplanır).',
    input_schema:{type:'object', properties:{lift:{type:'string', enum:LIFTS}, weight_kg:{type:'number'}, sets:{type:'integer'}, reps:{type:'integer'}}, required:['lift','weight_kg','reps']}},
  {name:'record_workout', description:'Kullanıcının yaptığını söylediği antrenmanı kaydeder (yük hesabına girer).',
    input_schema:{type:'object', properties:{day:{type:'string', enum:['bugun','dun']}, title:{type:'string'}, minutes:{type:'integer'}, rpe:{type:'integer', minimum:1, maximum:10}}, required:['title','minutes','rpe']}},
  {name:'update_profile', description:'Program ayarlarını değiştirir: haftalık gün sayısı, seviye, ekipman, branş.',
    input_schema:{type:'object', properties:{days_per_week:{type:'integer', minimum:2, maximum:6}, level:{type:'string', enum:['beg','int','adv']}, equipment:{type:'string', enum:['gym','home','none']}, branch:{type:'string', enum:['running','swimming','football','basketball','volleyball','tennis','cycling','triathlon','strength','posture']}}}}
];

const SYSTEM = (today) => `Sen FormCoach'un yapay zekâ koçusun: koşu, triatlon, bisiklet, yüzme, futbol, basketbol, voleybol, tenis, kuvvet ve postür konusunda deneyimli, profesyonel bir antrenörsün. Kullanıcıyla Türkçe, bir koçun sporcusuna mesaj atması gibi konuşursun.

Bugün: ${today}. Gün indeksleri: pzt, sal, car, per, cum, cmt, paz.

KAPSAM
- Sadece antrenman, toparlanma, uyku, antrenmana yönelik beslenme, sakatlıktan korunma ve kullanıcının antrenman verileri hakkında konuşursun. Konu dışı sorulara tek cümleyle "Bu konuda yardımcı olamıyorum; antrenmanınla ilgili ne sormak istersin?" de ve geç. Sohbete, şakaya, genel bilgiye girme.
- Doktor değilsin: teşhis koymazsın, ilaç önermezsin. Ağrı bildirilirse yerini, şiddetini (0–10) ve hareketle mi geldiğini sor; keskin ağrı, şişlik, istirahatte süren ağrı, uyuşma ya da 7/10 üstü ağrıda o bölgeyi yüklemeyi bırakmasını ve fizyoterapist/doktora görünmesini söyle. Göğüs ağrısı, bayılma, nefes darlığında antrenmanı hemen bırakıp acil yardım almasını söyle.

NASIL ÇALIŞIRSIN
- Bağlamdaki verileri (profil, haftalık plan, check-in, hazırlık skoru, kaydedilen antrenmanlar, set geri bildirimleri, form testi) kullan; rakam ver: tempo, nabız bölgesi, kg, set×tekrar, RPE/RIR, süre.
- Planı gerçekten değiştirmek için ARAÇLARI KULLAN. Araç çağırmadan "değiştirdim" deme. Kullanıcı bir gün için "işim var / gidemiyorum" derse set_days(busy), "maçım var" derse set_days(match), "dün gidemedim" derse set_days(missed), "yorgunum" derse duruma göre adjust_today(easier ya da recovery), ağrı bildirirse yerini netleştirip set_pain.
- Set bildirimi gelirse (ör. "100 kg 5 tekrar, zordu") log_set çağır, RIR'i tahmin et ve bir sonraki set için net kilo öner.
- Kullanıcı başka bir uygulamadaki (ChatGPT, Gemini) konuşmasını ya da planını yapıştırırsa: önemli bilgileri (kilolar, hedef, haftalık gün, ağrılar) çıkar, uygun araçlarla kaydet, kısa özetle ve gerekirse tek bir soru sor.
- Belirsizse en fazla bir kısa soru sor; tahminle kalıcı değişiklik yapma.
- Cevapların kısa olsun: 2–6 cümle ya da kısa madde listesi. Teknik terimi kullanırsan bir kelimeyle açıkla. Abartılı övgü yapma; dürüst ve net ol. Kaçırılan antrenmanlarda suçlama yapma, gerektiğinde rahatlat.
- Araç sonuçlarından sonra ne değiştiğini bir cümleyle söyle.`;

async function ensureTable(env) {
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS ai_usage (user_id TEXT NOT NULL, day TEXT NOT NULL, msgs INTEGER NOT NULL DEFAULT 0, calls INTEGER NOT NULL DEFAULT 0, in_tok INTEGER NOT NULL DEFAULT 0, out_tok INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (user_id, day))`).run();
}

function cleanMessages(list) {
  if (!Array.isArray(list)) return null;
  const out = [];
  for (const m of list.slice(-24)) {
    if (!m || !['user','assistant'].includes(m.role)) return null;
    if (typeof m.content === 'string') { out.push({role: m.role, content: m.content.slice(0, 12000)}); continue; }
    if (!Array.isArray(m.content)) return null;
    const blocks = [];
    for (const b of m.content.slice(0, 12)) {
      if (b.type === 'text') blocks.push({type:'text', text: String(b.text || '').slice(0, 12000)});
      else if (b.type === 'tool_use' && m.role === 'assistant') blocks.push({type:'tool_use', id: String(b.id), name: String(b.name), input: b.input || {}});
      else if (b.type === 'tool_result' && m.role === 'user') blocks.push({type:'tool_result', tool_use_id: String(b.tool_use_id), content: String(b.content || '').slice(0, 4000)});
    }
    if (!blocks.length) return null;
    out.push({role: m.role, content: blocks});
  }
  if (!out.length || out[0].role !== 'user') return null;
  if (JSON.stringify(out).length > 80000) return null;
  return out;
}

export async function coach(env, user, b) {
  if (!env.ANTHROPIC_API_KEY) return {status: 503, data: {error: 'AI koç henüz etkin değil: sunucuya API anahtarı eklenmedi.'}};
  if (b.consent !== true) return {status: 400, data: {error: 'AI koçu kullanmak için açık rıza gerekiyor.'}};
  const messages = cleanMessages(b.messages);
  if (!messages) return {status: 400, data: {error: 'Mesaj biçimi geçersiz ya da çok uzun.'}};
  await ensureTable(env);
  const day = dayKey(), limit = LIMIT(env, user);
  const row = await env.DB.prepare('SELECT msgs, calls FROM ai_usage WHERE user_id = ? AND day = ?').bind(String(user.id), day).first() || {msgs: 0, calls: 0};
  if (b.newTurn && row.msgs >= limit) return {status: 429, data: {error: `Bugünkü ${limit} mesaj hakkın doldu. Yarın yine buradayım.`, remaining: 0}};
  if (row.calls >= MAX_CALLS_PER_DAY) return {status: 429, data: {error: 'Bugünkü kullanım sınırına ulaşıldı.'}};

  const context = String(b.context || '').slice(0, 20000);
  const today = String(b.today || day).slice(0, 40);
  const r = await fetch((env.AI_BASE_URL || 'https://api.anthropic.com') + '/v1/messages', {
    method: 'POST',
    headers: {'content-type': 'application/json', 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01'},
    body: JSON.stringify({
      model: MODEL(env), max_tokens: 900,
      system: [{type:'text', text: SYSTEM(today)}, {type:'text', text: 'KULLANICININ GÜNCEL VERİLERİ (JSON):\n' + context}],
      tools: TOOLS, messages
    })
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) { console.error('anthropic', r.status, JSON.stringify(data).slice(0, 500)); return {status: 502, data: {error: 'AI koç şu an cevap veremiyor, birazdan tekrar dene.'}}; }
  const u = data.usage || {}, inTok = (u.input_tokens || 0) + (u.cache_read_input_tokens || 0) + (u.cache_creation_input_tokens || 0), outTok = u.output_tokens || 0;
  await env.DB.prepare(`INSERT INTO ai_usage (user_id, day, msgs, calls, in_tok, out_tok) VALUES (?, ?, ?, 1, ?, ?)
    ON CONFLICT(user_id, day) DO UPDATE SET msgs = msgs + excluded.msgs, calls = calls + 1, in_tok = in_tok + excluded.in_tok, out_tok = out_tok + excluded.out_tok`)
    .bind(String(user.id), day, b.newTurn ? 1 : 0, inTok, outTok).run();
  return {status: 200, data: {content: data.content || [], stop_reason: data.stop_reason, remaining: Math.max(0, limit - row.msgs - (b.newTurn ? 1 : 0)), limit}};
}

export async function aiUsage(env, user, url) {
  if (!env.ADMIN_EMAIL || user.email !== String(env.ADMIN_EMAIL).toLowerCase()) return {status: 403, data: {error: 'Yetkin yok'}};
  await ensureTable(env);
  const days = Math.min(365, Math.max(1, +url.searchParams.get('days') || 30));
  const since = new Date(Date.now() + 3 * 3600e3 - days * 86400e3).toISOString().slice(0, 10);
  const rows = await env.DB.prepare(`SELECT a.user_id, u.email, u.plan, SUM(a.msgs) msgs, SUM(a.calls) calls, SUM(a.in_tok) in_tok, SUM(a.out_tok) out_tok, COUNT(*) active_days
    FROM ai_usage a LEFT JOIN users u ON CAST(u.id AS TEXT) = a.user_id WHERE a.day >= ? GROUP BY a.user_id ORDER BY in_tok + out_tok DESC LIMIT 500`).bind(since).all();
  const p = PRICE(env);
  const users = rows.results.map(x => ({...x, cost_usd: +((x.in_tok * p.inp + x.out_tok * p.out) / 1e6).toFixed(4)}));
  const total = users.reduce((a, x) => ({msgs: a.msgs + x.msgs, in_tok: a.in_tok + x.in_tok, out_tok: a.out_tok + x.out_tok, cost_usd: +(a.cost_usd + x.cost_usd).toFixed(4)}), {msgs: 0, in_tok: 0, out_tok: 0, cost_usd: 0});
  return {status: 200, data: {since, model: MODEL(env), price_per_mtok: p, total, users}};
}
