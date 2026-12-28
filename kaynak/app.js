/* FormCoach — arayüz */
{
const $ = id => document.getElementById(id);
const esc = s => String(s??'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const r1 = x => x==null||isNaN(x) ? '—' : (Math.round(x*10)/10).toLocaleString('tr-TR');

let profile = {...DEFAULT_PROFILE, ...Store.get('profile',{})};
/* İkon seti (Gemini Bölüm 4): 24×24 çizgi ikonlar, iç içerik */
const ICONS = {"cooldown": "<path d=\"M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9\"/> <path d=\"M9.5 5.2L12 7.5l2.5-2.3M9.5 18.8L12 16.5l2.5 2.3\"/> <path d=\"M5 10.6l2.6-.7-.6-2.6M19 13.4l-2.6.7.6 2.6\"/> <path d=\"M19 10.6l-2.6-.7.6-2.6M5 13.4l2.6.7-.6 2.6\"/>", "evidence": "<path d=\"M12 2.8l7.5 3.1v5.6c0 4.9-3.2 8.9-7.5 10.2-4.3-1.3-7.5-5.3-7.5-10.2V5.9L12 2.8z\"/> <path d=\"M8.8 12.2l2.1 2.2 4.5-4.6\"/>", "guide": "<path d=\"M12 6.5a3 3 0 0 0-3-3H4a1.5 1.5 0 0 0-1.5 1.5v12.5A1.5 1.5 0 0 0 4 19h5.5a2.5 2.5 0 0 1 2.5 2\"/> <path d=\"M12 6.5a3 3 0 0 1 3-3h5a1.5 1.5 0 0 1 1.5 1.5v12.5a1.5 1.5 0 0 1-1.5 1.5h-5.5a2.5 2.5 0 0 0-2.5 2\"/> <path d=\"M12 6.5V21\"/>", "heart": "<path d=\"M19.5 12.6c1.5-1.5 2-3.4 2-4.8A4.8 4.8 0 0 0 16.7 3c-1.8 0-3.4.9-4.7 2.4C10.7 3.9 9.1 3 7.3 3A4.8 4.8 0 0 0 2.5 7.8c0 1.4.5 3.3 2 4.8l7.5 7.6 7.5-7.6z\"/> <path d=\"M6.5 11.8H9l1.6-2.8 2.4 5.2 1.6-2.4h2.9\"/>", "history": "<path d=\"M3.5 12a8.5 8.5 0 1 0 2.5-6L3.5 8.5\"/> <path d=\"M3.5 4v4.5H8\"/> <path d=\"M12 7.5V12l3 2\"/>", "jump": "<path d=\"M12 15.5V4\"/> <path d=\"M8 8l4-4 4 4\"/> <path d=\"M5 19.5c2.2-1.8 4.5-2.5 7-2.5s4.8.7 7 2.5\"/>", "live-coach": "<rect x=\"3\" y=\"6\" width=\"12\" height=\"12\" rx=\"3\"/> <circle cx=\"9\" cy=\"12\" r=\"2.2\"/> <path d=\"M18.5 9.5v5\"/> <path d=\"M21 7.5v9\"/>", "nutrition": "<path d=\"M12 6.5c1.6-2.3 4.2-2.6 5.8-1.4 2.2 1.7 2.6 5.6 1.2 9.4-1.2 3.3-3.1 6-5.1 6-.8 0-1.3-.4-1.9-.4s-1.1.4-1.9.4c-2 0-3.9-2.7-5.1-6-1.4-3.8-1-7.7 1.2-9.4C7.8 3.9 10.4 4.2 12 6.5z\"/> <path d=\"M12 6.5c0-1.8.8-3.3 2.5-3.8\"/> <path d=\"M12 4.5c-1.3-1.4-3-1.5-4.3-1\"/>", "plan": "<rect x=\"3.5\" y=\"5\" width=\"17\" height=\"15.5\" rx=\"2.5\"/> <path d=\"M8 3v4M16 3v4M3.5 9.5h17\"/> <path d=\"M8.8 14.8l2.1 2.1 4.4-4.4\"/>", "pro": "<path d=\"M3.5 17.5h17L19 8.5l-4.3 3.6L12 6l-2.7 6.1L5 8.5l-1.5 9z\"/> <path d=\"M5 20.5h14\"/>", "run-analysis": "<path d=\"M3 7V4.5A1.5 1.5 0 0 1 4.5 3H7M17 3h2.5A1.5 1.5 0 0 1 21 4.5V7M21 17v2.5a1.5 1.5 0 0 1-1.5 1.5H17M7 21H4.5A1.5 1.5 0 0 1 3 19.5V17\"/> <circle cx=\"13.5\" cy=\"7\" r=\"1.5\"/> <path d=\"M9.5 17.5l2-4.2 2.8 1.5.7 3.2M12.2 10.1l-2.3 2.9-2.4 1M11.6 10.5l2.8-.6 2.1 1.8\"/>", "strength": "<path d=\"M6.5 12h11\"/> <rect x=\"4\" y=\"8\" width=\"2.5\" height=\"8\" rx=\"1\"/> <rect x=\"17.5\" y=\"8\" width=\"2.5\" height=\"8\" rx=\"1\"/> <path d=\"M2.2 10v4M21.8 10v4\"/>", "voice": "<rect x=\"9\" y=\"3\" width=\"6\" height=\"10.5\" rx=\"3\"/> <path d=\"M5.5 11.5a6.5 6.5 0 0 0 13 0\"/> <path d=\"M12 18v3.5M8.5 21.5h7\"/>", "warmup": "<path d=\"M12 2.8c.5 3.2 2.8 4.9 4.4 6.9a6.4 6.4 0 0 1-4.4 11 6.4 6.4 0 0 1-6.4-6.4c0-2.5 1.3-4.6 2.8-6.1.3 1.4 1 2.4 2 2.9-.1-3 .5-5.7 1.6-8.3z\"/> <path d=\"M12 17.5a2.3 2.3 0 0 0 2.3-2.3c0-1.3-.8-2.2-1.8-3.2-.8 1-1.6 1.9-1.6 3.2A2.3 2.3 0 0 0 12 17.5z\"/>", "watch": "<rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"3.5\"/> <path d=\"M9 6l.6-2.7a1 1 0 0 1 1-.8h2.8a1 1 0 0 1 1 .8L15 6\"/> <path d=\"M9 18l.6 2.7a1 1 0 0 0 1 .8h2.8a1 1 0 0 0 1-.8L15 18\"/> <path d=\"M18 10.5v3\"/> <path d=\"M12 9.5V12l2 1.5\"/>"};
/* ---------- KADEMELİ BRANŞ AÇILIŞI ----------
   Şu an yalnızca LIVE_BR içindekiler açık. Diğerleri "Yakında" görünür, kodları duruyor.
   Bir branşı açmak için id'yi LIVE_BR'ye eklemek yeterli. Zaten o branşı seçmiş kullanıcı etkilenmez. */
const LIVE_BR = ['running'];
const brOpen = id => LIVE_BR.includes(id) || (profile && profile.branch===id);
const soonAttr = id => brOpen(id) ? '' : ' data-soon="1"';
const SHOW_SOON = false;  // true: açılmamış branşlar "Yakında" diye görünür; false: arayüzde yalnızca açık branşlar
const brSorted = () => [...BRANCHES].filter(b=>SHOW_SOON||brOpen(b.id)).sort((a,b)=>(brOpen(b.id)?1:0)-(brOpen(a.id)?1:0));
document.addEventListener('click', e=>{
  const el = e.target.closest('[data-soon]'); if(!el) return;
  e.preventDefault(); e.stopImmediatePropagation();
  const id = el.dataset.pickbr||el.dataset.branch||el.dataset.obbranch||el.dataset.pick, b = BRANCHES.find(x=>x.id===id); if(!b) return;
  const list = Store.get('notifyBr',[]), on = list.includes(id);
  dialog(`<h3 style="font-size:20px;font-weight:850;margin-bottom:6px">${esc(b.name)} yakında</h3><p class="small">Şu an koşu programını ve analizlerini tamamlıyoruz. ${esc(b.name)} için form analizi ve antrenman planı hazır olunca uygulamada açılacak.</p>${on?'<p class="small mute">Açıldığında haber vereceğiz.</p>':''}`,
    on ? null : ()=>{ Store.set('notifyBr',[...list,id]); toast(`${b.name} açılınca haber vereceğiz.`); },
    on ? 'Tamam' : 'Açılınca haber ver', on ? '' : 'Vazgeç');
}, true);
profile.ans = profile.ans||{};
let hist = Store.get('checkins',[]);

let analyses = Store.get('analyses',[]);
let flags = Store.get('flags',{});
let editingCheckin = false;
let tab = 'today';

const TODAY = localISO();
// Tek seferlik geçiş: başlangıç günü olmayan profil — geçmiş yoksa program bugün başlar
if(profile.onboarded && !profile.startDate){
  const used = Store.get('sessions',[]).length || ((Store.get('week',{})||{}).done||[]).length;  // check-in antrenman sayılmaz
  profile.startDate = used ? '2000-01-01' : TODAY; Store.set('profile', profile);
  if(!used) Store.set('week', null);
}
const todayEntry = () => hist.find(h=>h.date===TODAY);
const rhrBase = () => { const b = baselines(hist, TODAY); return b.rhrN>=5 ? Math.round(b.rhrMean) : null; };
const branch = () => BRANCHES.find(b=>b.id===profile.branch)||BRANCHES[0];
const weekKey = () => addDays(TODAY, -dowIdx());
function weekState(){ let w=Store.get('week',null); if(!w || w.key!==weekKey()) w={key:weekKey(), busy:[], match:[], free:[], missed:[], done:[], snap:null}; return w; }
function saveWeek(w){ Store.set('week', w); }

/* Günlük ücretsiz analiz hakkı (video raporu + canlı koç). Pro: sınırsız */
const FREE_PER_DAY = 0;   // 0 = sınırsız (test dönemi). Yayında 3 yap.
function anaLeft(){ const u=Store.get('anaUse',{}); return (!FREE_PER_DAY || (isPro() && Cloud.enabled)) ? Infinity : FREE_PER_DAY - (u.date===TODAY ? u.n : 0); }
function anaUse(){ const u=Store.get('anaUse',{}); Store.set('anaUse',{date:TODAY, n:(u.date===TODAY?u.n:0)+1}); }
function anaGate(fn){
  if(anaLeft()>0) return fn();
  dialog(`<h3 style="font-size:19px;font-weight:700;margin-bottom:6px">Bugünkü ücretsiz analiz hakların doldu</h3><p class="small">Ücretsiz planda günde ${FREE_PER_DAY} analiz yapabilirsin; yarın yenilenir. Pro ile sınırsız analiz ve bulduğumuz hatalara göre düzeltici program.</p>`, ()=>openPro(), 'Pro\'yu incele', 'Tamam');
}
const isPro = () => !Cloud.enabled || (Cloud.user && Cloud.user.plan!=='free');   // önizlemede açık (demo)
function correctiveBlocks(){
  const cutoff = addDays(TODAY,-42), latest = {};
  analyses.filter(a=>a.date>=cutoff).forEach(a=>{ const k=a.test+'/'+a.view; if(!latest[k]) latest[k]=a; });  // en yeni test (liste yeniden eskiye)
  const out=[];
  Object.values(latest).forEach(a=>a.items.forEach(i=>{
    if(!i.k || !(i.s==='warn'||i.s==='risk')) return;
    const b = CORRECTIVE.find(c=>c.keys.test(i.k));
    if(b && !out.some(x=>x.id===b.id)) out.push({...b, date:a.date, sev:i.s});
  }));
  return out.sort((x,y)=>(y.sev==='risk')-(x.sev==='risk'));
}
function markOptStr(P){
  P.week.forEach((s,d)=>{ if(!s || s.rest || s.pre || s.ext || s.cat!=='run' || s.kind!=='easy' || (s.ex&&s.ex.length)) return; const nx=P.week[d+1]; const nxHard = nx && !nx.rest && (nx.kind==='hard' || ['strength','power'].includes(nx.cat)); if(!nxHard) s.optStr=true; });
}
const plan = () => {
  const painB = (profile.painAreas||[]).filter(x=>x && (Date.now()-new Date(x.date+'T12:00'))/864e5<=28).map(x=>{ const A=PAIN_AREAS.find(a=>a.k===x.k); return A?{...A.blk, pain:true, date:x.date, sev:'risk'}:null; }).filter(Boolean);
  flags.corrective = [...painB, ...(isPro() ? correctiveBlocks() : [])];
  const w = weekState(), t = dowIdx(), locked = {};
  const sd = profile.startDate, start = sd && sd>=weekKey() ? dowIdx(new Date(sd+'T12:00')) : null, pull = w.pull===t ? t : null;
  if(!w.snap){ // hafta ortasında ilk açılış: geçmiş günler normal planla yapılmış sayılır
    const base = buildPlan(profile, flags, rhrBase(), {busy:w.busy, match:w.match, free:w.free, start});
    w.snap = base.week.map(s=>s.sid||null); w.snapDay = t; Store.set('week', w, true);
  }
  if(w.snapDay==null){ w.snapDay = t; w.legacyFrom = t; Store.set('week', w, true); }  // eski kayıt: planı ilk gördüğü gün bilinmiyor, geriye dönük 'kaçırdın' deme
  const act = w.actual||{};
  for(let d=0; d<=t; d++) locked[d] = act[d] || w.snap[d];
  // Geçmiş günde planlanıp yapıldığı işaretlenmeyen seans "yapılmadı" sayılır; haftanın kalanına taşınır (yer varsa).
  const logged = new Set(Store.get('sessions',[]).map(x=>x.date)), wk0 = weekKey();
  // planı görmeden önceki ve programın başlamasından önceki günler kaçırılmış sayılmaz
  const autoMiss = []; for(let d=Math.max(w.snapDay||0, start||0); d<t; d++){ const sid=w.snap[d]; if(!sid || sid==='MATCH' || sid==='EXT_MATCH') continue; if((w.done||[]).includes(d) || act[d] || logged.has(addDays(wk0,d))) continue; autoMiss.push(d); }
  const missedAll = [...new Set([...(w.missed||[]), ...autoMiss])].filter(d=>!act[d]);
  const tEff = act[t] ? t+1 : t;   // bugün başka bir antrenman kaydedildiyse bugün geçmiş sayılır
  // Eski sürümden gelen hafta: planı bugünden önce takip etmiyordu; önceki günler 'program başlamadan önce' sayılır
  const startEff = w.legacyFrom!=null ? Math.max(start||0, w.legacyFrom) : start;
  if(w.legacyFrom!=null) for(let d=0; d<w.legacyFrom; d++) if(!act[d] && !(w.done||[]).includes(d)) delete locked[d];
  const P = buildPlan(profile, flags, rhrBase(), {busy:w.busy, match:w.match, free:w.free, missed:missedAll, today:tEff, locked, start:startEff, pull, prefer:w.prefer, ext:act, surf:w.surf, equip:w.equip});
  markOptStr(P);
  const snap = P.week.map(s=>s.sid||null);
  if(w.snap) for(let d=0; d<t || (d===t && missedAll.includes(t)); d++) snap[d] = w.snap[d];
  if(JSON.stringify(snap)!==JSON.stringify(w.snap)){ w.snap = snap; Store.set('week', w, true); }
  return P;
};
window.__fcPlan = () => plan();  // test ve hata ayıklama için
const DSTATE = {free:['Müsait',''], busy:['Meşgul','busy'], match:['Maç / etkinlik','match']};
function dayState(w, d){ return w.match.includes(d)?'match': w.busy.includes(d)?'busy':'free'; }
function cycleDay(w, d, rec){
  const st = dayState(w,d), next = st==='free'?'busy': st==='busy'?'match':'free';
  w.busy = w.busy.filter(x=>x!==d); w.match = w.match.filter(x=>x!==d); w.free = (w.free||[]).filter(x=>x!==d);
  if(next==='busy') w.busy.push(d); else if(next==='match') w.match.push(d); else if(rec && ((rec.busy||[]).includes(d)||(rec.match||[]).includes(d))) w.free.push(d);
  return w;
}
function effWeek(){ // bu haftanın görünen durumu = sabit program + bu haftaya özel değişiklikler
  const w=weekState(), rec=profile.recurring||{}, free=new Set(w.free||[]);
  const busy=[...new Set([...(rec.busy||[]),...w.busy])].filter(d=>!free.has(d)), match=[...new Set([...(rec.match||[]),...w.match])].filter(d=>!free.has(d));
  return {...w, busy, match:match, free:[...free]};
}
function correctiveCardHTML(){
  const blocks = correctiveBlocks();
  const last = analyses[0];
  if(!blocks.length){
    return `<div class="card corrcard"><div class="row" style="justify-content:space-between"><div><h4 style="font-size:20px;font-weight:900">Düzeltici program <span class="pill" style="color:var(--gold)">Pro</span></h4>
      <div class="small mute">${analyses.length?'Son testlerinde düzeltilmesi gereken bir bulgu yok. 3–4 haftada bir tekrar test et.':'3D form testi yap; bulduğumuz hatalara göre programına hedefli düzeltici çalışmalar ekleyelim.'}</div></div>
      <button class="btn sm gold" data-go="analyze">3D analiz yap</button></div></div>`;
  }
  const retest = addDays(blocks[0].date, 21), due = retest<=TODAY;
  if(!isPro()) return `<div class="card corrcard"><h4 style="font-size:20px;font-weight:900">Düzeltici program <span class="pill" style="color:var(--gold)">Pro</span></h4>
    <p class="small" style="margin:6px 0 10px">3D testinde şunları bulduk: <b>${blocks.map(b=>esc(b.why)).join(', ')}</b>. Pro ile bunları düzelten hedefli çalışmalar haftalık planına otomatik eklenir ve 3 hafta sonra ilerlemen ölçülür.</p>
    <div class="row" style="gap:6px">${blocks.map(b=>`<span class="pill">${esc(b.name)}</span>`).join('')}</div><button class="btn sm gold" style="margin-top:12px" data-act="pro">Pro'yu incele</button></div>`;
  return `<div class="card corrcard"><div class="row" style="justify-content:space-between"><div><h4 style="font-size:20px;font-weight:900">Düzeltici program aktif</h4>
      <div class="small mute">3D testi (${esc(blocks[0].date)}): ${blocks.map(b=>esc(b.why)).join(', ')}. Haftada 3 gün, ısınmada 10–12 dakika.</div></div>
      ${due?`<button class="btn sm gold" data-go="analyze">Yeniden test zamanı</button>`:`<span class="pill">Yeniden test: ${esc(retest)}</span>`}</div>
    <div style="margin-top:10px">${blocks.map(b=>`<details class="cblk"><summary><b>${esc(b.name)}</b> <span class="tiny mute">· ${esc(b.why)}</span></summary><p class="small" style="margin:6px 0">${esc(b.ev||'')}</p><ul class="small" style="margin:0;padding-left:18px">${b.ex.map(([id,s,r])=>`<li>${esc((EX[id].n[profile.equip]||EX[id].n.all||EX[id].n.gym))}: ${s} × ${esc(r)}</li>`).join('')}</ul></details>`).join('')}
      <p class="tiny mute" style="margin:8px 0 0">Haftada 3 gün, ısınmada 10–12 dk. Araştırmalarda etki en az 6–8 hafta düzenli uygulamada görülüyor; 3 haftada bir testi tekrarla.</p></div>
    ${progressHTML()}</div>`;
}
function progressHTML(){ // aynı testin önceki sonucuyla karşılaştırma
  const byTest={}; analyses.forEach(a=>{ const k=a.test+'/'+a.view; (byTest[k]=byTest[k]||[]).push(a); });
  const rows=[];
  Object.values(byTest).forEach(list=>{ if(list.length<2) return; const [now,prev]=list;
    now.items.forEach(i=>{ const p=prev.items.find(x=>x.k===i.k); if(!p || i.v==null || p.v==null || !/^(valgus|lv|slsv|pelvic|lean|trunk|shift|stiff|cva)/.test(i.k||'')) return;
      const better = /stiff|cva/.test(i.k) ? i.v>p.v : i.v<p.v;
      rows.push(`<div class="row small" style="justify-content:space-between;border-bottom:1px solid var(--line);padding:6px 0"><span>${esc(i.t)}</span><span>${r1(p.v)} → <b class="${better?'ok':'warn'}">${r1(i.v)}</b> ${esc((i.u||'').split(' ')[0])}</span></div>`); }); });
  return rows.length?`<h5 style="margin:14px 0 4px;font-size:14px">İlerleme (önceki teste göre)</h5>${rows.join('')}`:'';
}
function weekEditorHTML(P){
  const w=effWeek(), t=dowIdx();
  return `<div class="card wkcard">
    <div class="row" style="justify-content:space-between"><div><h4 style="font-size:20px;font-weight:900">Bu haftan</h4><div class="small mute">Meşgul olduğun ya da maçın olan günlere dokun; plan kendini yeniden düzenler.</div></div>
      <div class="row" style="gap:6px"><button class="btn sm" data-act="wkRecurring">Her hafta böyle</button><button class="btn sm" data-act="wkReset">Sıfırla</button></div></div>
    <div class="wkdays">${[0,1,2,3,4,5,6].map(d=>{ const st=dayState(w,d); return `<button class="wkd ${DSTATE[st][1]} ${d<t?'past':''} ${d===t?'now':''}" data-wkday="${d}" ${d<t?'disabled':''}><span>${DAYS_S[d]}</span><b>${DSTATE[st][0]}</b></button>`; }).join('')}</div>
    ${P.c.coach?`<div class="banner gold" style="margin-top:12px"><b>Koç:</b> ${esc(P.c.coach)}</div>`:''}
  </div>`;
}
const zoneTxt = {green:['Yüksek hazırlık','ok'],amber:['Orta hazırlık','warn'],red:['Düşük hazırlık','risk'],ill:['Hastalık belirtisi','risk']};

/* ---------- Gezinme ---------- */
/* Geri: uygulama içi geçmiş + tarayıcı/iOS geri hareketi */
const NAV = {stack:[]};
function goBack(){ if(NAV.stack.length){ const t=NAV.stack.pop(); go(t,{back:true}); } else if(tab!=='today') go('today',{back:true}); }
const ROOT_TABS=['today','plan','coach','menu','gps'];
function updBack(){ const b=$('backBtn'); if(b) b.classList.toggle('hidden', ROOT_TABS.includes(tab)); }
window.addEventListener('popstate', ()=>{ if(!$('drawer')||!$('drawer').classList.contains('open')) goBack(); else drawer(false); });
function go(t, o={}){
  if(tab && tab!==t && !o.back){ NAV.stack.push(tab); if(NAV.stack.length>20) NAV.stack.shift(); try{ history.pushState({fc:1},'',location.pathname+location.search); }catch(e){} }
  tab=t; setTimeout(updBack,0);
  document.querySelectorAll('[data-tab]').forEach(s=>s.classList.toggle('hidden', s.id!=='tab-'+t));
  document.querySelectorAll('[data-nav]').forEach(b=>b.setAttribute('aria-current', b.dataset.nav===t?'page':'false'));
  if(t!=='analyze'){ A.stopLive(); if(LC.on) LC.stop(); }
  if($('footApp')) $('footApp').classList.toggle('hidden', t==='coach');
  if(t==='coach') renderCoach();
  if(t==='menu') renderMenu();
  if(t==='acts') renderActs();
  try{ sessionStorage.setItem('fc.tab',t); }catch(e){}
  window.scrollTo({top:0});
}
function enter(t){ $('splash').classList.add('hidden'); $('shell').classList.remove('hidden'); go(t || (profile.saved?'today':'profile')); setTimeout(maybeAskWear, 700); }
/* Girişte saat bağlantısı: kullanıcı menülerde aramak zorunda kalmasın */
function wearConnected(){ return HR.status==='connected' || (Wear.info && Wear.info.connections.length>0); }
function maybeAskWear(){
  if(!profile.onboarded || wearConnected() || Session.active() || !$('dlg').classList.contains('hidden')) return;
  const pref = Store.get('wearPref', {});
  if(pref.mode==='manual') return;
  if(pref.asked===TODAY) return;
  wearSheet();
}
function wearSheet(){
  Store.set('wearPref', {...Store.get('wearPref',{}), asked:TODAY}, true);
  const sup=HR.supported(), last=(()=>{ try{ return localStorage.getItem('fc.bleName'); }catch(e){ return null; } })();
  const cloudRow = !Cloud.enabled ? '' : !Cloud.user
    ? `<div class="ws"><div><b>Strava · Polar</b><div class="tiny mute">Uyku, HRV ve antrenman geçmişi için ücretsiz hesap gerekir.</div></div><button class="btn sm" data-ws="account">Hesap aç</button></div>`
    : ['strava','polar'].map(p=>{ const n=p==='strava'?'Strava':'Polar', on=Wear.connected(p), cfg=Wear.configured(p);
        return `<div class="ws"><div><b>${n}</b><div class="tiny mute">${p==='strava'?'Antrenman geçmişi (Garmin’i Strava’ya bağlayarak da gelir)':'Uyku, HRV, gece nabzı'}</div></div>${on?'<span class="pill ok">Bağlı</span>':cfg?`<button class="btn sm ${p==='strava'?'strava':''}" data-act="wConn" data-p="${p}">Bağlan</button>`:'<span class="pill mute">Yakında</span>'}</div>`; }).join('');
  $('dlgBox').innerHTML = `
    <h3 class="disp" style="font-size:38px;margin-bottom:6px">Saatini bağla</h3>
    <p class="small mute" style="margin:0 0 14px">Bağlı saatle nabız, bölgeler ve antrenman yükü kendiliğinden gelir; hazırlık skoru daha doğru olur.</p>
    <div class="grid" style="gap:8px">
      <div class="ws"><div><b>Bluetooth ile canlı nabız</b><div class="tiny mute">${sup?'Garmin’de “Nabzı yayınla” (Broadcast Heart Rate) aç, sonra bağla.':'Bu tarayıcı desteklemiyor. iPhone’da uygulamayı Bluefy tarayıcısında aç; Android/bilgisayarda Chrome kullan.'}</div></div>
        ${sup?`<button class="btn sm gold" data-ws="ble">${last?esc(last)+' bağla':'Bağla'}</button>`:''}</div>
      ${cloudRow}
    </div>
    <div class="row" style="justify-content:space-between;margin-top:16px">
      <button class="btn sm" data-ws="manual">Saatim yok, elle gireceğim</button>
      <button class="btn sm" data-ws="later">Şimdi değil</button>
    </div>`;
  $('dlg').classList.remove('hidden');
}

/* ---------- İLK GİRİŞ: tanıtım + adım adım sorular ---------- */
const OB = {i:0, slide:0, d:null};
const ICO = (p) => `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC = {
  gym: ICO('<path d="M2 12h20"/><rect x="4" y="7" width="3" height="10" rx="1"/><rect x="17" y="7" width="3" height="10" rx="1"/><path d="M1.5 9.5v5M22.5 9.5v5"/>'),
  home: ICO('<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M9 15h6"/><path d="M8 13v4M16 13v4"/>'),
  none: ICO('<circle cx="12" cy="4.5" r="2"/><path d="M12 7v7M12 9l-5 3M12 9l5 3M12 14l-3.5 6M12 14l3.5 6"/>'),
  perf: ICO('<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>'),
  fit: ICO('<path d="M6.5 6.5 17.5 17.5"/><path d="M4 9 9 4M15 20l5-5"/><path d="M2.5 7.5l2-2M17 21l2-2M5.5 4.5 3 7M19.5 16.5 17 19"/>'),
  post: ICO('<circle cx="12" cy="4" r="2"/><path d="M12 6.5v8"/><path d="M8.5 21 12 14.5 15.5 21"/><path d="M7 10h10"/>'),
  health: ICO('<path d="M3 12h4l2-5 4 10 2-5h6"/>')
};
/* Sade sürüm: 4 hedef. Her hedef bir program şablonuna bağlanır (eski branşlar kodda duruyor, menüden kalktı). */
const OB_GOALS = [
  ['str','Kuvvet ve kas','Salon, ev ya da ekipmansız',IC.fit,'strength',{}],
  ['run','Koşu','5K’dan maratona, ilk koşudan yarışa',IC.perf,'running',{}],
  ['fit','Genel fitness','Kondisyon, yağ kaybı, düzenli bir rutin',IC.health,'strength',{goal:'gen'}],
  ['post','Duruş ve ağrısız günlük yaşam','Masa başı çalışanlar için',IC.post,'posture',{}]
];
const goalOf = p => p.branch==='running' ? 'run' : p.branch==='posture' ? 'post' : p.branch==='strength' ? ((p.ans||{}).goal==='gen' ? 'fit' : 'str') : null;
function applyGoal(d, g){ const G=OB_GOALS.find(x=>x[0]===g); if(!G) return; d.obGoal=g; d.branch=G[4]; d.ans={...(d.ans||{}), ...G[5]};
  if(g==='str' && (!d.ans.goal || d.ans.goal==='gen')) d.ans.goal='hyp'; }
const FREQ_REC={beg:[3,3,4],int:[4,3,5],adv:[5,4,6]};
function freqHint(days, lvl){ const r=FREQ_REC[lvl]||FREQ_REC.beg; if(days>r[2]) return `<span class="warn">Seviyen için haftada ${r[1]}–${r[2]} gün önerilir. ${days} gün, dinlenme fırsatını azaltır ve sakatlık riskini artırır.</span>`; if(days<r[1]) return `Seviyen için haftada ${r[1]}–${r[2]} gün önerilir. ${days} günle de ilerlersin, daha yavaş.`; return `Seviyen için uygun: önerilen haftada ${r[1]}–${r[2]} gün.`; }
const OB_STEPS = (SHOW_SOON || LIVE_BR.length>1) ? ['intro','branch','intake','level','days','equip','body','watch','done'] : ['intro','intake','level','days','equip','body','watch','done'];  // tek branş açıkken branş adımı yok
function obStart(skipIntro, br){
  OB.i=skipIntro?1:0; OB.slide=0; OB.fromApp=!!skipIntro;
  OB.d = JSON.parse(JSON.stringify({...DEFAULT_PROFILE, ...profile, ans:{...(profile.ans||{})}, injuries:[...(profile.injuries||[])], redflags:[...(profile.redflags||[])]}));
  if(!OB_STEPS.includes('branch')){ OB.d.branch=LIVE_BR[0]; OB.d.branch_set=1; OB.d._br=OB.d._br||LIVE_BR[0]; }
  $('splash').classList.add('hidden'); $('shell').classList.add('hidden'); $('onb').classList.remove('hidden');
  obRender();
  if(br){ OB.d.branch=br; OB.d.branch_set=1; OB.i=OB_STEPS.indexOf('intake'); if(BRANCHES.find(x=>x.id===br) && OB.d.ans && OB.d._br!==br){ OB.d.ans={}; } OB.d._br=br; obRender(); }
}
function obRender(){
  const step=OB_STEPS[OB.i], d=OB.d, b=BRANCHES.find(x=>x.id===d.branch)||BRANCHES[0];
  const total=OB_STEPS.length-2, idx=Math.max(0,OB.i-1);
  $('obBar').style.width = (step==='intro'?0:Math.round(100*idx/total))+'%';
  $('obStep').textContent = step==='intro'||step==='done' ? '' : `${idx+1} / ${total}`;
  $('obBack').style.visibility = OB.i===0 && OB.slide===0 ? 'hidden':'visible';
  $('obSkip').style.visibility = ['intro','target','watch','pain','flags','lifts','schedule'].includes(step) ? 'visible':'hidden';
  if(step==='lifts' && d.equip==='none'){ OB.i += (OB._dir||1); return obRender(); }
  $('obSkip').textContent = step==='intro' ? 'Geç' : 'Atla';
  const opt=(attr,val,cur,title,sub,ic)=>`<button class="opt" data-${attr}="${esc(val)}" aria-pressed="${String(cur)===String(val)}">${ic?`<span class="ic">${ic}</span>`:''}<div><b>${esc(title)}</b>${sub?`<span>${esc(sub)}</span>`:''}</div></button>`;
  let h='', next='Devam';
  if(step==='intro'){
    const S=[
      ['hero','Formunu ölç.','Telefon kamerasıyla squat, sıçrama ve duruşunu analiz et. Hatalı an kırmızıyla işaretlenir; video cihazından çıkmaz.'],
      ['running','Planın her sabah uyarlanır.','Uyku, kas ağrısı, HRV ve nabzına göre zorlu seans gerekirse kendiliğinden hafifler.'],
      ['running','Koşuna özel program.','Seviye testine, nabız ve tempo bölgelerine göre kurulan haftalık koşu planı; koşu bandında adım adım sesli yönlendirme. Şimdi seni tanıyalım: 1 dakika.']
    ][OB.slide];
    h=`<div class="slide"><div class="photo" data-photo="${S[0]}"></div><div><div class="small" style="color:var(--gold);font-weight:800">FormCoach</div><h2 class="disp">${S[1]}</h2><p style="color:#d6d8de;margin:0;font-size:17px">${S[2]}</p></div></div>
      <div class="dots">${[0,1,2].map(k=>`<i class="${k===OB.slide?'on':''}"></i>`).join('')}</div>`;
    next = OB.slide<2 ? 'Devam' : 'Başlayalım';
  }
  if(step==='goal') h=`<h2 class="disp">Hedefin ne?</h2><p class="q">Programını buna göre şekillendireceğiz.</p><div class="opts">${OB_GOALS.map(g=>opt('obgoal',g[0],d.obGoal,g[1],g[2],g[3])).join('')}</div>`;
  if(step==='branch'){
    const list = brSorted().map(x=>x.id);
    h=`<h2 class="disp">Hangi branş?</h2><p class="q">Sonradan Profil’den değiştirebilirsin.</p><div class="obgrid">${list.map(id=>{const x=BRANCHES.find(y=>y.id===id);return `<button class="obb" data-obbranch="${id}"${soonAttr(id)} aria-pressed="${d.branch===id}" style="--bc:${BCOL[id]}"><div class="photo" data-photo="${id}"></div>${figureSVG(id,{small:true})}<b>${esc(x.name)}</b><span>${esc(x.sub)}</span></button>`;}).join('')}</div>`;
  }
  if(step==='intake'){
    h=`<h2 class="disp">${esc(b.name)} için birkaç soru</h2><p class="q">${esc(b.needs)}</p><div class="grid" style="gap:16px">${b.intake.filter(q=>!(d.obGoal==='fit' && q.k==='goal')).map(q=>{
      if(d.obGoal==='str' && q.k==='goal') q={...q,o:q.o.filter(o=>o[0]!=='gen')};
      const v=d.ans[q.k] ?? q.d ?? (q.o?q.o[0][0]:'');
      if(q.o) return `<div><div style="font-weight:800;margin-bottom:8px">${esc(lab(q.l,d.ans))}</div><div class="opts">${q.o.map(o=>`<button class="opt" style="min-height:52px;padding:12px 16px" data-obans="${q.k}" data-v="${esc(o[0])}" aria-pressed="${String(v)===String(o[0])}"><div><b style="font-size:16px">${esc(o[1])}</b></div></button>`).join('')}</div></div>`;
      return `<label><span style="font-weight:800;display:block;margin-bottom:8px">${esc(lab(q.l,d.ans))}</span><input data-obin="${q.k}" ${q.t==='num'?`type="number" inputmode="decimal" min="${q.min}" max="${q.max}"`:'type="text"'} placeholder="${esc(lab(q.ph,d.ans))}" value="${esc(v)}"></label>
        ${q.k==='tc'?`<p class="tiny mute" style="margin:-8px 0 0">Kişisel temponu (kolay, eşik, interval) bu süreden hesaplarız. Hedef değil, bugünkü formun.</p>`:''}`;
    }).join('')}</div>`;
  }
  if(step==='level') h=`<h2 class="disp">Seviyen?</h2><p class="q">Yük ve hareket seçimi buna göre ayarlanır.</p><div class="opts">${[['beg','Başlangıç','Düzenli antrenman 1 yıldan az'],['int','Orta','1–3 yıl, düzenli'],['adv','İleri','3+ yıl, yapılandırılmış program']].map(o=>opt('oblevel',o[0],d.level,o[1],o[2])).join('')}</div>`;
  if(step==='days') h=`<h2 class="disp">Haftada kaç gün?</h2><p class="q">Gerçekçi ol; düzenlilik, çok günden daha önemli.</p><div class="num"><button data-ob="dminus" aria-label="Azalt">−</button><output>${d.days}</output><button data-ob="dplus" aria-label="Artır">+</button></div><p class="small mute" style="text-align:center">${d.days} antrenman günü, ${7-d.days} dinlenme günü</p><p class="small" style="text-align:center;max-width:46ch;margin:8px auto 0">${freqHint(d.days, d.level||'beg')}</p><p class="tiny mute" style="text-align:center;max-width:46ch;margin:6px auto 0">Yeni başlayanlar için haftada 3 gün, aralarda dinlenmeyle en güvenli başlangıçtır; ağır kuvvet ya da zorlu koşudan sonra kasların toparlanması 48–72 saat sürer.</p>`;
  if(step==='schedule'){
    const r=d.recurring||{busy:[],match:[]}, st=k=>(r.match||[]).includes(k)?'match':(r.busy||[]).includes(k)?'busy':'free';
    h=`<h2 class="disp">Haftan nasıl geçiyor?</h2><p class="q">Her hafta düzenli olarak meşgul olduğun günler ya da maçın (halı saha, lig maçı) varsa işaretle. Dokundukça değişir: Müsait → Meşgul → Maç.</p>
      <div class="opts">${[0,1,2,3,4,5,6].map(k=>{const s=st(k);return `<button class="opt" style="min-height:56px;padding:12px 16px;justify-content:space-between;${s==='busy'?'border-color:rgba(225,10,35,.6);background:rgba(225,10,35,.1)':s==='match'?'border-color:rgba(255,138,61,.7);background:rgba(255,138,61,.12)':''}" data-obsched="${k}"><b style="font-size:16px">${DAYS[k]}</b><span style="font-weight:800;color:${s==='busy'?'#2440c8':s==='match'?'#b4530a':'var(--mute)'}">${DSTATE[s][0]}</span></button>`;}).join('')}</div>
      <p class="small mute" style="margin-top:12px">Maç günlerinden önceki ve sonraki gün zorlu antrenman koymayız. Değişen haftaları Plan sekmesinden ayrıca düzenleyebilirsin.</p>`;
  }
  if(step==='equip'){ const EQ=[['gym','Spor salonu','Barbell, makineler, kablolar','#E10A23','<path d="M2 12h20M5 8v8M8 6v12M16 6v12M19 8v8"/>'],['home','Evde','Dambıl, kettlebell ve direnç lastiği','#12A150','<circle cx="12" cy="15" r="5"/><path d="M9 10.5V8a3 3 0 0 1 6 0v2.5"/>'],['none','Ekipmansız','Sadece vücut ağırlığı','#E07A1F','<circle cx="12" cy="4.5" r="2"/><path d="M5 9h14M12 9v6l-3 6M12 15l3 6"/>']];
    h=`<h2 class="disp">Nerede çalışacaksın?</h2><p class="q">Hareketler ekipmanına göre seçilir.</p><div class="grid" style="gap:10px">${EQ.map(o=>`<button class="opt" data-obequip="${o[0]}" aria-pressed="${d.equip===o[0]}" style="gap:14px;align-items:center"><span class="eqimg"><img src="img/equip-${o[0]}.jpg" alt="" loading="lazy" decoding="async"></span><span style="text-align:left"><b style="display:block;font-size:17px">${o[1]}</b><span class="small mute">${o[2]}</span></span></button>`).join('')}</div>`; }
  if(step==='lifts') h=`<h2 class="disp">Hangi ağırlıklarla çalışıyorsun?</h2><p class="q">Son antrenmanında ne yaptığını yaz: kaç kilo, kaç set, her sette kaç tekrar. Örnek: 100 kg, 3 set, 5 tekrar. Bilmiyorsan atla; ilk seansta ayarlarız.</p>
    <div class="grid" style="gap:14px">${LIFTS.map(([k,l])=>{ const v=(d.lifts||{})[k]||{}; return `<div><div style="font-weight:800;margin-bottom:8px">${l}${d.equip==='home'&&k!=='squat'?' <span class="tiny mute">(dambılla da olur)</span>':''}</div><div class="lifts3"><label><input id="obl_${k}_w" type="number" inputmode="decimal" min="0" max="400" value="${esc(v.w||'')}"><span>kg</span></label><label><input id="obl_${k}_s" type="number" inputmode="numeric" min="1" max="10" value="${esc(v.s||'')}"><span>set</span></label><label><input id="obl_${k}_r" type="number" inputmode="numeric" min="1" max="20" value="${esc(v.r||'')}"><span>tekrar</span></label></div></div>`; }).join('')}</div>`;
  if(step==='body') h=`<h2 class="disp">Biraz seni tanıyalım</h2><p class="q">Nabız bölgeleri ve yük hesabı için.</p><div class="grid" style="gap:14px">
      <div><div style="font-weight:800;margin-bottom:8px">Cinsiyet</div><div class="obgrid">${[['e','Erkek'],['k','Kadın']].map(o=>`<button class="opt" data-obsex="${o[0]}" aria-pressed="${d.sex===o[0]}" style="justify-content:center"><b>${o[1]}</b></button>`).join('')}</div></div>
      <label><span style="font-weight:800;display:block;margin-bottom:8px">Yaş</span><input id="ob_age" type="number" inputmode="numeric" min="13" max="90" value="${esc(d.age)}"></label>
      <label><span style="font-weight:800;display:block;margin-bottom:8px">Kilo (kg)</span><input id="ob_w" type="number" inputmode="decimal" min="30" max="200" value="${esc(d.weight)}"></label>
      <label><span style="font-weight:800;display:block;margin-bottom:8px">Boy (cm)</span><input id="ob_h" type="number" inputmode="numeric" min="120" max="230" value="${esc(d.height||'')}" placeholder="İsteğe bağlı; beslenme hesabı için"></label></div>`;
  if(step==='pain') h=`<h2 class="disp">Ağrı ya da hassasiyet var mı?</h2><p class="q">İşaretlediğin bölgeyi zorlayan hareketler güvenli alternatiflerle değiştirilir. Yoksa geç.</p><div class="opts">${INJURIES.map(([k,l])=>`<button class="opt" style="min-height:52px;padding:12px 16px" data-obinj="${k}" aria-pressed="${d.injuries.includes(k)}"><div><b style="font-size:16px">${esc(l)}</b></div></button>`).join('')}</div>`;
  if(step==='flags') h=`<h2 class="disp">Kısa sağlık kontrolü</h2><p class="q">Bunlardan biri sende var mı? Varsa egzersize başlamadan önce doktora görünmeni öneririz.</p><div class="opts">${RED_FLAGS.map((t,k)=>`<button class="opt" style="min-height:52px;padding:12px 16px" data-obrf="${k}" aria-pressed="${d.redflags.includes(k)}"><div><b style="font-size:15px">${esc(t)}</b></div></button>`).join('')}</div><p class="small mute" style="margin-top:12px">Hiçbiri yoksa “Devam”a bas.</p>`;
  if(step==='target') h=`<h2 class="disp">Hedefini yaz</h2><p class="q">İstersen bir tarih de ver; yarış ya da sezon yaklaşınca program yükü kendiliğinden azaltır.</p><div class="grid" style="gap:14px">
      <label><span style="font-weight:800;display:block;margin-bottom:8px">Hedefim</span><input id="ob_goal" type="text" placeholder="${b.id==='running'?'örn. 10K’yı 48 dk altında koşmak':b.id==='basketball'||b.id==='volleyball'?'örn. dikey sıçramamı 5 cm artırmak':'örn. 3 ayda squat’ımı 20 kg artırmak'}" value="${esc(d.goalText)}"></label>
      <label><span style="font-weight:800;display:block;margin-bottom:8px">Hedef tarihi (opsiyonel)</span><input id="ob_date" type="date" value="${esc(d.goalDate)}"></label></div>`;
  if(step==='watch'){
    const sup=HR.supported();
    h=`<h2 class="disp">Saatin var mı?</h2><p class="q">Bağlarsan nabız, bölgeler ve antrenman yükü kendiliğinden gelir. Yoksa sorun değil; sabah 1 dakikalık check-in yeterli.</p><div class="opts">
      ${sup?`<button class="opt" data-ob="ble"><span class="ic">⌚</span><div><b>${HR.status==='connected'?'Bağlandı: '+esc(HR.name):'Bluetooth ile bağla'}</b><span>Garmin’de “Nabzı yayınla” özelliğini aç, sonra dokun</span></div></button>`
        :`<div class="opt"><span class="ic">⌚</span><div><b>Bluetooth bu tarayıcıda yok</b><span>iPhone’da uygulamayı Bluefy tarayıcısında açarak bağlayabilirsin. Strava/Polar bağlantısı için Profil’den hesap aç.</span></div></div>`}
      ${Cloud.enabled?`<div class="opt"><span class="ic">S</span><div><b>Strava · Polar</b><span>Hesap açtıktan sonra Bugün sekmesinden bağlanabilirsin.</span></div></div>`:''}
      <button class="opt" data-ob="nowatch"><span class="ic">✎</span><div><b>Saatim yok, elle gireceğim</b><span>Uyku, kas ağrısı ve enerjini her sabah 1 dakikada gir</span></div></button></div>`;
  }
  if(step==='done'){
    d.startDate = d.startDate===addDays(TODAY,1) ? d.startDate : TODAY;
    const sdw=dowIdx(new Date(d.startDate+'T12:00')), P=buildPlan(d, flags, rhrBase(), {today:dowIdx(), start: d.startDate>=weekKey()?sdw:null}), hard=P.week.filter(s=>s.kind==='hard').length;
    const first=P.week.find(s=>!s.rest&&s.d>=dowIdx());
    h=`<div class="slide" style="min-height:auto;padding:28px"><div class="photo" data-photo="${b.id}"></div><div><div class="small" style="color:var(--gold);font-weight:800">Hazır</div><h2 class="disp">İlk haftan hazır.</h2>
      <p style="color:#d6d8de;margin:0 0 14px;font-size:17px">${esc(b.name)} · ${d.days} gün · ${({beg:'Başlangıç',int:'Orta',adv:'İleri'})[d.level]} · ${hard} zorlu seans</p>
      <p style="color:#b9e6c9;margin:-6px 0 14px;font-size:14px">✓ Hakemli bilimsel çalışmalarda test edilmiş antrenman yöntemlerinden derlendi.</p>
      <p style="color:#fde68a;margin:-6px 0 14px;font-size:14px;line-height:1.45"><b>İlk hafta tanıma haftası.</b> Setlerini, koşu sürelerini ve nasıl hissettiğini gir. Sonraki haftaların planı bu verilere göre ayarlanır.</p>
      ${d.equip!=='none'?`<p style="color:#d6d8de;margin:-6px 0 14px;font-size:14px">Ağırlıkları sormadık: ilk antrenmanda planlanan setleri yap, her setten sonra kaç kilo ve kaç tekrar yaptığını gir. Sonraki antrenmanları senin verine göre planlarım.</p>`:''}
      ${first?`<div class="banner gold">İlk antrenmanın ${first.d===dowIdx()?'bugün':first.d===dowIdx()+1?'yarın':DAYS[first.d]}: <b>${esc(first.name)}</b></div>`:''}</div></div>
      <p class="q" style="margin:18px 0 8px;font-weight:650;color:var(--ink)">İlk antrenmanın ne zaman olsun?</p>
      <div class="opts two">${[[TODAY,'Bugün başlayayım'],[addDays(TODAY,1),'Yarın başlayayım']].map(([v,l])=>`<button class="opt" data-obstart="${v}" aria-pressed="${d.startDate===v}"><div><b>${l}</b></div></button>`).join('')}</div>
      ${d.redflags.length?`<div class="banner risk" style="margin-top:12px">İşaretlediğin sağlık belirtileri nedeniyle başlamadan önce bir doktora görünmeni öneririz.</div>`:''}
      <p class="small mute" style="margin-top:14px">İstersen şimdi bir form testi yap: hareketini analiz edip programını buna göre güncelleriz.</p>`;
    next='Planımı gör';
  }
  const _ob=$('obBody'), _same=OB._lastStep===step+':'+OB.slide, _y=_ob.scrollTop;
  _ob.innerHTML=h; $('obNext').textContent=next;
  _ob.scrollTop = _same ? _y : 0; OB._lastStep=step+':'+OB.slide;
  loadPhotos($('onb'));
}
function obCollect(){
  const d=OB.d, g=id=>$(id)?$(id).value:undefined;
  document.querySelectorAll('#onb [data-obin]').forEach(el=>d.ans[el.dataset.obin]=el.value);
  if(g('ob_age')!==undefined){ d.age=g('ob_age'); d.weight=g('ob_w'); if(g('ob_h')) d.height=g('ob_h'); }
  if(g('ob_goal')!==undefined){ d.goalText=g('ob_goal'); d.goalDate=g('ob_date'); }
  if($('obl_squat_w')){ d.lifts=d.lifts||{}; LIFTS.forEach(([k])=>d.lifts[k]={w:g('obl_'+k+'_w'), s:g('obl_'+k+'_s'), r:g('obl_'+k+'_r')}); }
}
function obValid(){
  const s=OB_STEPS[OB.i], d=OB.d;
  if(s==='branch' && !d.branch_set) return 'Bir branş seç.';
  if(s==='body' && (!(+d.age>=13) || !(+d.weight>=30))) return 'Yaş ve kilonu gir.';
  return null;
}
function obFinish(goto){
  const d=OB.d; delete d.obGoal; delete d.branch_set;
  profile = {...d, saved:true, onboarded:true, startDate:d.startDate||TODAY}; Store.set('profile', profile);
  Store.set('week', null);   // yeni kurulum: hafta planı baştan
  Store.set('wearPref', {...Store.get('wearPref',{}), asked:TODAY}, true);
  $('onb').classList.add('hidden'); $('shell').classList.remove('hidden');
  renderAllTabs(); go(goto||'today');
}
function obClick(t){
  const d=OB.d, ds=t.dataset;
  if(ds.obstart){ d.startDate=ds.obstart; return obRender(); }
  if(ds.ob) OB._dir = ds.ob==='back' ? -1 : 1;
  if(ds.ob==='next'){
    obCollect(); const err=obValid(); if(err) return toast(err);
    const s=OB_STEPS[OB.i];
    if(s==='intro' && OB.slide<2){ OB.slide++; return obRender(); }
    if(s==='done') return obFinish('today');
    if(s==='goal'){ applyGoal(d, d.obGoal || goalOf(d) || 'str'); }
    OB.i++; return obRender();
  }
  if(ds.ob==='back'){ obCollect(); if(OB.fromApp && (OB.i<=1 || (OB.d.branch_set && OB.i<=OB_STEPS.indexOf('intake') && OB.d._br))){ $('onb').classList.add('hidden'); $('shell').classList.remove('hidden'); return go(tab||'today'); } if(OB_STEPS[OB.i]==='intro'&&OB.slide>0){OB.slide--;return obRender();} if(OB.i>0){ OB.i--; if(OB_STEPS[OB.i]==='intro') OB.slide=2; } return obRender(); }
  if(ds.ob==='skip'){ obCollect(); if(OB_STEPS[OB.i]==='intro'){ OB.i=1; return obRender(); } OB.i++; return obRender(); }
  if(ds.ob==='dminus'){ d.days=Math.max(2,d.days-1); return obRender(); }
  if(ds.ob==='dplus'){ d.days=Math.min(6,d.days+1); return obRender(); }
  if(ds.ob==='ble'){ HR.connect().then(()=>{ obRender(); toast('Bağlandı: '+HR.name); }).catch(err=>{ if(err.name!=='NotFoundError') toast(err.message); }); return; }
  if(ds.ob==='nowatch'){ Store.set('wearPref',{mode:'manual',asked:TODAY},true); OB.i++; return obRender(); }
  const pick=(k,v)=>{ obCollect(); d[k]=v; obRender(); };
  if(ds.obgoal){ obCollect(); applyGoal(d, ds.obgoal); return obRender(); }
  if(ds.obbranch){ d.branch_set=1; return pick('branch', ds.obbranch); }
  if(ds.oblevel) return pick('level', ds.oblevel);
  if(ds.obsched!=null){ const k=+ds.obsched, r=d.recurring=d.recurring||{busy:[],match:[]}; r.busy=r.busy||[]; r.match=r.match||[];
    if(r.match.includes(k)) r.match=r.match.filter(x=>x!==k); else if(r.busy.includes(k)){ r.busy=r.busy.filter(x=>x!==k); r.match.push(k); } else r.busy.push(k);
    return obRender(); }
  if(ds.obequip) return pick('equip', ds.obequip);
  if(ds.obsex) return pick('sex', ds.obsex);
  if(ds.obans){ obCollect(); d.ans[ds.obans]=ds.v; return obRender(); }
  if(ds.obinj){ obCollect(); d.injuries = d.injuries.includes(ds.obinj) ? d.injuries.filter(x=>x!==ds.obinj) : [...d.injuries, ds.obinj]; return obRender(); }
  if(ds.obrf!=null){ obCollect(); const k=+ds.obrf; d.redflags = d.redflags.includes(k) ? d.redflags.filter(x=>x!==k) : [...d.redflags, k]; return obRender(); }
}

/* ---------- Diyalog ---------- */
function dialog(html, onOk, okText='Tamam', cancelText='Vazgeç'){
  $('dlgBox').innerHTML = html + `<div class="row" style="justify-content:flex-end;margin-top:16px">${cancelText?`<button class="btn" id="dlgNo">${cancelText}</button>`:''}<button class="btn gold" id="dlgOk">${okText}</button></div>`;
  $('dlg').classList.remove('hidden');
  const close=()=>$('dlg').classList.add('hidden');
  $('dlgOk').onclick=()=>{ close(); onOk&&onOk(); };
  if($('dlgNo')) $('dlgNo').onclick=close;
  $('dlgOk').focus();
}

/* ---------- Ortak: banner, footer ---------- */
function hero({id, kick, title, text, stats=[], tag='h2', extra=''}){
  return `<header class="phead" style="--bc:${BCOL[id]||'#E10A23'}"><div class="pk">${kick}</div><${tag} class="pt">${String(title).replace(/<br\s*\/?>/g,' ')}</${tag}>${text?`<p class="pp">${text}</p>`:''}
    ${stats.length?`<div class="pst">${stats.map(s=>`<span><b>${s[0]}</b> ${s[1]}</span>`).join('')}</div>`:''}${extra}</header>`;
}
function branchFooter(b){
  return `<div class="foot" style="--bc:${BCOL[b.id]}"><div class="photo" data-photo="${b.id}"></div>
    <div class="fgrid"><div>
      <div class="small" style="color:var(--bc);font-weight:800">${esc(b.name)} programı</div>
      <h3 class="disp">Bu program sana ne kazandırır?</h3>
      <p style="color:#d6d8de;max-width:680px">${esc(b.needs)}</p>
    </div><div class="fart">${figureSVG(b.id)}</div></div>
    <div class="gains">${gains(b).map(g=>`<div><span class="gd"></span>${esc(g)}</div>`).join('')}</div>
  </div>`;
}
function bigFooter(){
  return `<footer class="bigfoot"><div class="fw">
    <div class="big">FORMCOACH</div>
    <div class="cols">
      <div><div class="brand" style="margin-bottom:10px"><div class="logo">FC</div>FORMCOACH</div>
        <p class="small mute" style="margin:0;max-width:360px">Biyomekanik form analizi ve hazırlık durumuna göre uyarlanan antrenman. Analiz cihazında yapılır, video hiçbir yere gönderilmez.</p></div>
      <div><h5>Uygulama</h5><ul><li><button data-go="today">Bugün</button></li><li><button data-go="plan">Haftalık plan</button></li><li><button data-go="analyze">3D analiz</button></li><li><button data-go="profile">Sporcu profili</button></li></ul></div>
      <div><h5>Branşlar</h5><ul>${brSorted().slice(0,5).map(b=>`<li><button data-pick="${b.id}"${soonAttr(b.id)}>${esc(b.name)}</button></li>`).join('')}</ul></div>
      <div><h5>&nbsp;</h5><ul>${BRANCHES.slice(5).map(b=>`<li><button data-pick="${b.id}">${esc(b.name)}</button></li>`).join('')}</ul></div>
    </div>
    <div class="legal"><span>FormCoach tıbbi teşhis koymaz ve sağlık profesyonelinin yerini tutmaz. Ağrı, baş dönmesi, göğüs ağrısı veya nefes darlığında egzersizi bırak ve doktora başvur.</span><span><a href="gizlilik.html" target="_blank" rel="noopener">Gizlilik politikası</a></span></div>
  </div></footer>`;
}
function renderLanding(){
  $('heroArt').insertAdjacentHTML('afterbegin', `<div class="photo" data-photo="hero"></div><div class="hart" style="position:absolute;inset:40px 30px 30px">${figureSVG('basketball',{label:'Sıçrama yayı ve yükseklik ölçümü'})}</div>`);
  $('branchStrip').innerHTML = BRANCHES.map(b=>`<button class="bcard" data-pick="${b.id}" style="--bc:${BCOL[b.id]}"><div class="a"><div class="photo" data-photo="${b.id}"></div>${figureSVG(b.id)}</div><div class="t"><b>${esc(b.name)}</b><span>${esc(b.sub)}</span></div></button>`).join('');
  $('footSplash').innerHTML = bigFooter(); $('footApp').innerHTML = '';
}
function renderSide(){
  const e=todayEntry(), r=e?readiness(e,hist):null, b=branch();
  $('sideMini').innerHTML = `<div class="tiny mute">Branş</div><div style="font-weight:800;margin-bottom:10px;color:${BCOL[b.id]}">${esc(b.name)}</div>
    <div class="tiny mute">Bugünkü hazırlık</div><div class="disp" style="font-size:34px;${r&&r.zone!=='ill'?`color:var(--${zoneTxt[r.zone][1]})`:''}">${r?(r.zone==='ill'?'Hasta':r.score):'—'}</div>
    ${r?'':`<button class="btn sm gold" style="margin-top:8px;width:100%" data-go="today">Check-in yap</button>`}`;
}

/* ---------- Ortak: seans kartı ---------- */
const kindTxt = {hard:['Zorlu','risk'],mod:['Orta','warn'],easy:['Kolay','ok'],rest:['Dinlenme','info']};
function dayActions(){
  const w=weekState(), t=dowIdx(), done=(w.done||[]).includes(t), skip=(w.missed||[]).includes(t);
  if(done) return `<span class="pill ok">Tamamlandı</span><button class="btn sm" data-act="dayUndo">Geri al</button>`;
  if(skip) return `<span class="pill warn">${w.prefer?'Ertelendi':'Bugün yapılmayacak'}</span><button class="btn sm" data-act="dayUndo">Geri al</button>`;
  return `<button class="btn sm gold" data-act="dayDone">Tamamladım</button><button class="btn sm" data-act="daySkip">Bugün yapamayacağım</button>`;
}

/* ---------- ISINMA VE SOĞUMA (her hareketin nasıl yapıldığıyla) ---------- */
function warmupFor(s){
  if(!s || s.rest || s.cat==='match') return null;
  const tm = s.surfDay ? s.surfDay==='tm' : (profile.ans&&profile.ans.surf)==='tm';
  if(s.cat==='run'){
    const hard = s.kind==='hard' && !/^Uzun koşu/.test(s.name||'');
    const mob = [
      ['Hareketlilik · bacak sallama · 10 / bacak, öne-arkaya ve yana','Bir yere tutun, bacağını sarkaç gibi öne-arkaya, sonra vücudunun önünden yana salla. Sıçratmadan, kontrollü; her bacağa toplam yaklaşık 1 dk.'],
      ['Hareketlilik · ayak bileği ve kalça çevirme · 10 / yön','Ayak ucunu yere koyup bileği daire çizerek çevir. Sonra elleri bele koy, kalçayla büyük daireler çiz.'],
      ['Hareketlilik · yürüyerek lunge · 6 / bacak','Uzun bir adım at, iki diz de 90° olacak kadar in, öndeki ayakla iterek diğer adıma geç. Gövde dik.']];
    const act = [
      ['Aktivasyon · calf raise · 12 tekrar','Dik dur, iki ayak ucunda yüksel, yavaşça in. Baldır ve aşili koşuya hazırlar.'],
      ['Aktivasyon · glute bridge · 10 tekrar','Sırt üstü yat, dizler bükülü. Topuklardan iterek kalçayı kaldır, 1 sn sık, in.']];
    const dz = tm ? '2 × 10 m (bandın yanında boş bir alanda)' : '2 × 20 m', drills = [
      [`Koşu drili · A-skip · ${dz}`,'Dizini kalça hizasına çek, ayağı kalçanın altına aktif bas; kollar koşar gibi. Adım frekansı ve ayak basışı için.'],
      [`Koşu drili · B-skip · ${dz}`,'A-skip gibi başla, bacağı öne açıp pençe gibi geriye çekerek yere bas. Arka bacak kaslarını koşuya hazırlar.'],
      [`Koşu drili · diz çekme (high knees) · ${dz}`,'Kısa ve hızlı temaslarla dizleri kalça hizasına kaldır, gövde dik.'],
      [`Koşu drili · topuk kalçaya (butt kicks) · ${dz}`,'Topuğu hızla kalçaya doğru çek, dizler yere baksın.'],
      [`Koşu drili · karyoka · ${tm?'2 × 10 m (her yöne bir kez)':'2 × 20 m (her yöne bir kez)'}`,'Yana ilerle; arka ayak bir önden bir arkadan çaprazlasın, kalça rahatça dönsün. Koordinasyon ve kalça hareketliliği.']];
    if(!hard) return {t:'Isınma + koşu drilleri · 12 dk', why:'Kolay koşuda kısa ısınma yeter. Drilleri koşudan önce yap: koşu tekniğini ve ayak basışını düzeltir, sakatlık riskini azaltır. İlk 5 dakikayı en yavaş temponda koş.', items:[
      [tm?'Yükselt · 3 dk tempolu yürüyüş (bantta 5–6 km/s)':'Yükselt · 3 dk tempolu yürüyüş','Vücut ısınsın, nabız yavaşça yükselsin.'], ...mob, ...act, ...drills,
      ['Koşuya geçiş','Planlanan koşuya çok yavaş başla; ilk 5 dakika en yavaş temponda kal.']]};
    return {t:'Isınma · yaklaşık 20 dk (kaliteli seans)', why:'Zorlu seanstan önce uzun ısınma gerekir: vücut ısısı ve oksijen kullanımı ilk tekrardan önce hazır olmalı.', items:[
      [tm?'Yükselt · 10–12 dk kolay koşu (rahat temponda, bantta)':'Yükselt · 10–12 dk kolay koşu','Konuşabileceğin rahatlıkta; son 2–3 dakikada hafifçe canlan.'], ...mob, ...act,
      ['Aktivasyon · yana squat · 6 / taraf','Ayakları geniş aç, bir dizini bükerek kalçayı o tarafa ve geriye otur, diğer bacak düz. Topuktan iterek ortaya dön.'],
      drills[0], drills[1],
      ['Hazırla · pogo zıplama · 2 × 10','Dizleri neredeyse düz tut, sadece ayak bileklerinden küçük ve hızlı zıpla; yere temas kısa olsun.'],
      [tm?'Hazırla · açılma · 4 × 20 sn (bantta hızı kademeli artır, aralarda yavaşlat)':'Hazırla · açılma · 4–6 × 20 sn','Kademeli hızlan, en hızlı noktada yarış temposunun biraz üstüne çık; aralarda 40–60 sn yürü. Sonra 2–3 dk içinde ana bölüme başla.']]};
  }
  if(s.cat==='strength'||s.cat==='power'||(s.ex&&s.ex.length)){
    return {t:'Isınma · 8–10 dk', items:[
      ['5 dk hafif kardiyo','Bisiklet, kürek ya da tempolu yürüyüş; hafif terleyecek kadar.'],
      ['Glute bridge · 10 tekrar','Sırt üstü yat, dizler bükülü. Topuklardan iterek kalçayı kaldır, omuz-kalça-diz düz çizgi olsun, 1 sn sık, in.'],
      ['World’s greatest stretch · 4 / taraf','Öne uzun lunge al, aynı taraftaki dirseği ayağın iç yanına indir, sonra o kolu tavana açıp gövdeyi döndür. Diğer tarafa geç.'],
      ['Band pull-apart · 15 tekrar','Lastiği kollar düz, göğüs hizasında tut. Kürek kemiklerini sıkarak lastiği göğsüne doğru yanlara aç, yavaşça geri getir.'],
      ['Isınma setleri','İlk ana harekette çalışma ağırlığının yaklaşık %40, %60 ve %80’i ile 5, 3 ve 2 tekrar yap; sonra iş setlerine geç.']]};
  }
  return null;
}
function coolFor(s){
  if(!s || s.rest || s.cat==='match') return null;
  if(s.cat==='run') return {t:'Soğuma · 5–10 dk', items:[
    ['5 dk yürüyüş','Koşuyu birden kesme; nabız ve nefes yavaşça insin.'],
    ['Baldır esnetme · 30 sn / bacak','Ellerini duvara koy, bir bacak geride düz, topuğu yerde. Öndeki dizi bükerek baldırda gerginlik hisset.'],
    ['Arka bacak (hamstring) · 30 sn / bacak','Topuğunu alçak bir basamağa koy, bacak düz. Sırtı düz tutarak kalçadan öne eğil.'],
    ['Ön bacak (quadriceps) · 30 sn / bacak','Ayakta dur, bir yere tutun. Ayak bileğini tutup topuğu kalçana çek, dizler yan yana.'],
    ['Kalça ön kası · 30 sn / taraf','Bir dizini yere koy, diğer ayak önde. Kalçayı hafifçe öne it, gövde dik.'],
    ['Kalça dış yan · 30 sn / taraf','Otur, bir bacağın bileğini diğer dizin üstüne koy, gövdeyi düz sırtla hafif öne eğ.']]};
  if(s.cat==='strength'||s.cat==='power'||(s.ex&&s.ex.length)) return {t:'Soğuma · 5 dk', items:[
    ['2–3 dk yavaş yürüyüş','Nabız insin.'],
    ['Kalça ve arka bacak · 30 sn / taraf','Otur, bir bacak düz öne uzansın, diğerinin tabanı iç bacağa değsin; düz sırtla düz bacağa doğru eğil.'],
    ['Göğüs ve omuz · 30 sn / taraf','Kolunu 90° bükülü şekilde kapı kenarına koy, gövdeni yavaşça öne ve karşıya çevir.'],
    ['Nefes','Esnemelerde yavaş ve derin nefes al; ağrıya kadar zorlama, hafif gerginlik yeterli.']]};
  return null;
}
const WC_NOTE = 'Isınma hareketlidir (dinamik): kasları ısıtır, eklemleri açar. Antrenmandan önce bir kasta 60 saniye ve üzeri bekleyerek esneme güç ve koşu ekonomisini düşürebilir; bekleyerek esneme (20–30 sn) soğumada yapılır. Sıra: yükselt → hareketlilik → aktivasyon → hazırla (RAMP modeli).';
/* Hareket görselleri (v5, aynı sporcu): hareket kimliği + ekipman → görsel */
function exImg(id, eq){ const V='img/v5/', g=eq==='gym'||eq==='home';
  const M={askip:'dril-askip',bskip:'dril-bskip',highknee:'dril-diz-cekme',buttkick:'dril-topuk',carioca:'dril-karyoka',
    squat:eq==='gym'?'kg-backsquat':'kv-squat', split:g?'kg-split-dambil':'kv-split-ag', slrdl:'kv-tekrdl', rdl:g?'kg-rdl':'kv-tekrdl',
    calf:g?'kg-calf':'kv-calf-basamak', pogo:'kv-pogo', skater:'kv-skater', snap:'kv-snap', sideplank:'kv-sideplank',
    push:g?'kg-bench':'kv-sinav', row:eq==='gym'?'kg-row':''};
  return M[id] ? V+M[id]+'.webp' : ''; }
function drillImg(t){ const m=[['A-skip','askip'],['B-skip','bskip'],['diz çekme','highknee'],['topuk kalçaya','buttkick'],['karyoka','carioca']].find(([k])=>String(t).includes('Koşu drili · '+k)); return m?exImg(m[1]):''; }
function exThumb(src, title){ return src?`<img class="exi" src="${src}" alt="${esc(title||'')} görseli" width="60" height="60" loading="lazy" role="button" tabindex="0" data-act="imgZoom" data-src="${src}" data-t="${esc(title||'')}">`:''; }
const wcList = w => `${w.why?`<p class="tiny" style="margin:6px 0 0;color:#334155">${esc(w.why)}</p>`:''}<ul class="small wcl">${w.items.map(([a,b])=>{ const im=drillImg(a); return `<li class="${im?'hasimg':''}">${exThumb(im,a)}<div><b>${esc(a)}</b><span>${esc(b)}</span></div></li>`; }).join('')}</ul><p class="tiny mute" style="margin:4px 0 0">${WC_NOTE}</p>`;
function coolHTML(s,open){ const w=coolFor(s); return w?`<details class="warm"${open?' open':''}><summary><svg class="wic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS.cooldown}</svg><span style="flex:1">${w.t}</span><span class="wcn">${(w.items||[]).length?(w.items.length+' hareket · göster'):'göster'}</span></summary>${wcList(w)}</details>`:''; }
function warmHTML(s,open){ const w=warmupFor(s); return w?`<details class="warm"${open?' open':''}><summary><svg class="wic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS.warmup}</svg><span style="flex:1">${w.t}</span><span class="wcn">${(w.items||[]).length?(w.items.length+' hareket · göster'):'göster'}</span></summary>${wcList(w)}</details>`:''; }

/* ---------- ÖNERİLEN HAREKETLER: nasıl yapılır, ne zaman ---------- */
const HOW = {
  latwalk:['Lastiği dizlerin hemen üstüne ya da ayak bileklerine tak.','Hafif çömel, ayaklar kalça genişliğinde, gövde dik.','Yana küçük adımlarla yürü; lastik hep gergin kalsın, dizler içe kaçmasın.'],
  snap:['Ayak uçlarında yüksel, kollar yukarıda.','Kolları hızla aşağı savurarak kendini yarım çömelmeye bırak.','Sessiz, yumuşak in: dizler ayak uçları yönünde, kalça geride; 1 sn tut.'],
  stick:['İki ayakla öne doğru orta mesafe sıçra.','İnişte dizleri bükerek yumuşak in.','İndiğin pozisyonda 2 sn kıpırdamadan kal; diz içe kaçmasın.'],
  split:['Arka ayağını diz yüksekliğinde bir sehpaya koy.','Gövde hafif öne, ön dizini ayak ucu hizasında bükerek in.','Ön topuktan iterek kalk; pelvis düz kalsın.'],
  squat:['Ayaklar omuz genişliğinde, ayak uçları hafif dışa.','Kalçayı geriye ve aşağı gönder, dizler ayak uçlarıyla aynı yönde.','Topuklar yerde kalarak kalk.'],
  ankle:['Duvara karşı lunge pozisyonu al, ön ayak duvardan birkaç parmak uzakta.','Topuk yerde kalarak dizini duvara değdir.','Değiyorsa ayağı biraz geri al; 10 tekrar, iki taraf.'],
  calf:['Bir basamağın kenarına tek ayakla çık, topuk boşlukta.','Ayak ucunda en yükseğe çık.','3 saniyede yavaşça topuğu basamağın altına indir.'],
  hip9090:['Yere otur: ön bacak önde 90°, arka bacak yanda 90°.','Gövde dik, nefes vererek ön bacağın üstüne hafif eğil.','Dizleri yavaşça diğer tarafa çevirerek pozisyonu değiştir.'],
  sideplank:['Yan yat, dirsek omzun altında, bacaklar düz.','Kalçayı kaldır: omuz, kalça ve ayak tek çizgide.','Belirtilen süre tut; kalça düşmesin.'],
  slrdl:['Tek ayak üstünde dur, diz hafif bükülü.','Kalçadan menteşe yaparak gövdeyi öne, serbest bacağı geriye uzat.','Pelvis dönmeden, düz sırtla geri kalk.'],
  chintuck:['Dik otur ya da dur, omuzlar gevşek.','Başı aşağı eğmeden çeneyi düz geriye kaydır (çift çene yap).','5 sn tut, bırak; 10 tekrar.'],
  tspine:['Yan yat, dizler 90° bükülü, kollar önde birleşik.','Üstteki kolu kitap açar gibi arkaya doğru aç, gözünle eli takip et.','Nefes vererek açıl, yavaşça geri gel; dizler ayrılmasın.'],
  row:['Göğüs dik, omuzlar aşağıda.','Kolu ya da tutacağı dirsek gövdeye yakın geriye çek.','Kürek kemiklerini sık, yavaşça bırak.'],
  shortfoot:['Yalın ayak otur ya da dur, ayak tam yerde.','Parmakları kıvırmadan başparmak kökünü topuğa doğru çek; kemer yükselsin.','5 sn tut, bırak; zorlaştırmak için ayakta ve tek ayakta yap.'],
  slbal:['Tek ayak üstünde dur, diz hafif bükülü.','Pelvis düz, gövde dik; 30 sn dengede kal.','Kolaysa gözleri kapat ya da yastık üstünde yap.'],
  copen:['Yan yat, üstteki bacağın dizini bir sehpaya koy.','Dirsek omzun altında, kalçayı kaldır; gövde düz.','Alttaki bacak havada kalsın; kasıkta ağrı olursa bırak.']
};
const WHEN_ACT = new Set(['latwalk','snap','ankle','hip9090','chintuck','tspine','shortfoot','slbal']);
function recHTML(res){
  const ids=[...new Set(res.findings.filter(f=>f.status==='warn'||f.status==='risk').flatMap(f=>f.rec||[]))].filter(id=>EX[id]);
  if(!ids.length) return '';
  const nm = id => EX[id].n[profile.equip]||EX[id].n.all||EX[id].n.gym;
  return `<div class="card rech"><h3 style="margin:0 0 4px">Önerilen çalışmalar</h3>
    <p class="small mute" style="margin:0 0 10px">Bulunan hatalara göre seçildi ve planına düzeltici blok olarak eklendi. Haftada 2–3 kez yap, 3 hafta sonra testi tekrarla.</p>
    ${ids.map(id=>`<details class="rex"><summary><b>${esc(nm(id))}</b><span class="tiny">${WHEN_ACT.has(id)?'Antrenmandan önce, ısınmada · 2 × 10–12 (ya da 2 × 30 sn)':'Kuvvet gününde ya da koşudan sonra · 2–3 × 8–10'}</span></summary>
      ${HOW[id]?`<ol class="small">${HOW[id].map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:''}
      ${EX[id].c?`<p class="tiny" style="margin:6px 0 0"><b>Dikkat:</b> ${esc(EX[id].c)}</p>`:''}
      <a class="btn sm" style="margin-top:8px" href="https://www.youtube.com/results?search_query=${encodeURIComponent(nm(id)+' nasıl yapılır')}" target="_blank" rel="noopener">Videosunu izle</a>
    </details>`).join('')}</div>`;
}

function optStrHTML(s){
  // Kolay koşu günü, ertesi gün zorlu değilse: isteğe bağlı kuvvet. Zemin belirler: dışarıda vücut ağırlığı + pliometri, bantta (salonda) ağırlık.
  const sf = s.surfDay || (profile.ans||{}).surf || 'out', out = sf!=='tm';
  const eq = out ? 'none' : (s.eqChosen ? s.eqDay : (profile.equip==='none' ? 'gym' : (profile.equip||'gym'))), inj=new Set(profile.injuries||[]), beg=profile.level==='beg';
  const nm=id=>{ let e=EX[id]; if(!e) return null; if((e.s||[]).some(x=>inj.has(x)) && e.alt && EX[e.alt]) e=EX[e.alt]; return e.n[eq]||e.n.all||e.n.none||Object.values(e.n)[0]; };
  const rows = out
    ? [['squat','2 × 12'],['split','2 × 10/bacak'],['slrdl','2 × 8/bacak'],['calf','3 × 15/bacak'],['pogo','3 × 15 · pliometri'],[beg?'snap':'skater',beg?'3 × 5 · pliometri':'3 × 5/taraf · pliometri'],['sideplank','2 × 30 sn/yön']]
    : [['squat','3 × 6–8'],['rdl','3 × 8'],['split','2 × 8/bacak'],['calf','3 × 10/bacak (ağır)'],['sideplank','2 × 30 sn/yön']];
  const list=rows.map(([id,d])=>{ const n=nm(id), im=exImg(id,eq); return n?`<li class="${im?'hasimg':''}">${exThumb(im,n)}<div><b>${esc(n)}</b> · ${d}</div></li>`:''; }).join('');
  return `<details class="optstr"><summary><span style="flex:1">Koşuda kuvvet · yapabilirsen ${out?'(vücut ağırlığı, 15–20 dk)':'(salonda ağırlıkla, 20 dk)'}</span><span class="wcn">göster</span></summary>
    <p class="small" style="margin:8px 0 6px">${out?'Dışarıda koşuyorsun: koşudan sonra ekipmansız, parkta ya da çimde yap. Sıçramalarda yumuşak in.':'Bantta koşuyorsun, yani salondasın: koşudan sonra ağırlıktan yararlan. Son 2 tekrar zorlasın ama form bozulmasın.'} Yarın zorlu antrenman olmadığı için bu gün uygun. Kuvvet sakatlık riskini azaltır ve koşu ekonomisini iyileştirir.</p>
    <ul class="small optl" style="margin:0;padding-left:0;list-style:none">${list}</ul>
    <p class="tiny mute" style="margin:6px 0 0">Setin sonunda 2–3 tekrar daha yapabilecek zorlukta kal. Bacakların yorgunsa atla; haftanın zorunlu kuvvet dozu planında ayrıca var.</p></details>`;
}
/* Beslenme ve sıvı: antrenman türü ve süresine göre (ACSM/AND/DC 2016, Jeukendrup 2014, ISSN 2017) */
function fuelHTML(s){
  if(!s || s.rest || s.cat!=='run') return '';
  const sid=s.sid||'', kg=+profile.weight||70, g=f=>Math.round(kg*f/5)*5;
  let min=null; try{ const st=trSteps(s, plan()); if(st) min=Math.round(st.reduce((a,x)=>a+x.sec,0)/60); }catch(e){}
  if(!min){ const m=String((s.lines||[]).join(' ')).match(/(\d+)[–-](\d+)\s*dk/); if(m) min=+m[2]; }
  const hard=/^R_(THR|INT|FART)|^X_(HARD|TEST)/.test(sid), long=/^R_LONG/.test(sid), L=[];
  if(hard){
    L.push(`<b>Önce:</b> Yüksek tempo kas glikojenini hızlı kullanır. 2–3 saat önce karbonhidrat ağırlıklı bir öğün (yaklaşık ${g(1)}–${g(2)} g karbonhidrat; örn. yulaf, muz, bal, ekmek). Ya da 30 dakika önce yağsız, basit karbonhidrat: 30–40 g (muz, ballı ekmek, hurma). Yağlı ve lifli yiyecekten kaçın.`);
    L.push(min&&min>60 ? `<b>Sırasında:</b> Antrenman ısınmayla birlikte yaklaşık ${min} dk. Zorlu setlerin ortasında, 40. dakika civarında bir enerji jeli (≈20–25 g) kan şekeri düşüşünü ve "bacakların dönmemesi" hissini önleyebilir.` : `<b>Sırasında:</b> 60 dakikanın altında genelde gerek yok. İlk setlerden sonra halsizlik ya da bacakların dönmemesi hissedersen bir jel al.`);
  } else if(long){
    L.push(`<b>Önce:</b> 2–3 saat önce karbonhidrat ağırlıklı öğün (yaklaşık ${g(1)}–${g(2)} g karbonhidrat). Uzun koşu glikojen deposunu en çok boşaltan antrenmandır.`);
    L.push(min&&min>60 ? `<b>Sırasında:</b> Yaklaşık ${min} dk sürdüğü için saatte 30–60 g karbonhidrat al: ilk jel ya da birkaç hurma 40–45. dakikada, sonra her 30–40 dakikada bir.${min>150?' 2,5 saati geçen koşularda saatte 90 g’a kadar çıkılabilir (glikoz + fruktoz karışımı jeller).':''}` : `<b>Sırasında:</b> 60 dakikanın altında kalıyorsa ek karbonhidrat gerekmez.`);
  } else {
    L.push(min&&min>=75 ? `<b>Karbonhidrat:</b> Normal öğünlerin yeter. Koşu 75 dakikayı geçtiği için yanına bir jel ya da birkaç hurma almak isteğe bağlı.` : `<b>Karbonhidrat:</b> Bu koşu için ek karbonhidrat gerekmez. Rahat tempoda vücut enerjinin büyük kısmını yağdan karşılar; kas glikojeni bu süreye fazlasıyla yeter.`);
  }
  L.push(hard||long||(min&&min>60) ? `<b>Sıvı:</b> 15–20 dakikada bir birkaç yudum (saatte yaklaşık 400–800 ml); sıcakta ve çok terliyorsan daha fazla.` : `<b>Sıvı:</b> Susadıkça iç; kısa ve kolay koşuda ayrıca plan gerekmez.`);
  L.push(hard||long ? `<b>Kafein:</b> önermiyoruz; nabzı birkaç atım yükseltip nabız bölgelerini şaşırtabilir.` : `<b>Kafein:</b> önerilmez; nabzı yükseltir, kolay koşuda Zone 2’yi tutmayı zorlaştırır.`);
  if(hard||long) L.push(`<b>Sonra:</b> 1 saat içinde karbonhidrat ve protein birlikte (örn. yoğurt + meyve, ayran + simit); toparlanmayı hızlandırır.`);
  return `<div class="fuel"><b class="fh">Beslenme ve sıvı</b><ul>${L.map(x=>`<li>${x}</li>`).join('')}</ul><span class="fs">Kaynak: ACSM, Beslenme ve Diyetetik Akademisi ve Kanada Diyetisyenler Derneği ortak bildirisi (2016); Jeukendrup (2014); ISSN (2017). Genel öneridir; sağlık durumun varsa uzmana danış.</span></div>`;
}
function sessionHTML(s, big, inCard, noFuel){
  if(!s || s.rest) return `<div class="restc"><b>Dinlenme günü</b><span>İstersen 20–30 dakika yürüyüş ve hafif mobilite yapabilirsin.</span></div>`;
  const k = /^Uzun koşu/.test(s.name||'') ? ['Uzun · rahat','warn'] : (kindTxt[s.kind]||kindTxt.mod);
  return `
    ${inCard?'':`<div class="row" style="justify-content:space-between;margin-bottom:6px"><h4 style="font-size:${big?22:17}px;font-weight:900">${esc(s.name)}</h4><span class="pill ${k[1]}">${k[0]}${s.rpe?` · zorluk ${esc(s.rpe)}/10`:''}</span></div>`}
    ${s.orig?`<div class="tiny warn" style="margin-bottom:6px">Planlanan: ${esc(s.orig)}</div>`:''}
    ${s.corrective?`<div class="corrtag">Düzeltici blok · ${esc(s.corrective.name)} <span>(3D testindeki ${esc(s.corrective.why)} için, ısınmada)</span></div>`:''}
    ${s.surfDay && s.d!=null && s.d>=dowIdx() && !(weekState().done||[]).includes(s.d) ? `<div class="surfq"><span>${s.surfChosen?'Koşu yeri':'Nerede koşacaksın?'}</span><button data-act="surfSet" data-d="${s.d}" data-v="out" aria-pressed="${s.surfDay==='out'}">Dışarıda</button><button data-act="surfSet" data-d="${s.d}" data-v="tm" aria-pressed="${s.surfDay==='tm'}">Koşu bandında</button></div>` : ''}
    ${(s.ex||[]).length && ['strength','power','run','plyo'].includes(s.cat) && s.d!=null && s.d>=dowIdx() && !(weekState().done||[]).includes(s.d) ? `<div class="surfq"><span>${s.eqChosen?'Kuvvet yeri':'Kuvveti nerede yapacaksın?'}</span>${[['gym','Spor salonu'],['home','Evde (dambıl)'],['none','Ekipmansız / dış alan']].map(([k,l])=>`<button data-act="eqSet" data-d="${s.d}" data-v="${k}" aria-pressed="${s.eqDay===k}">${l}</button>`).join('')}</div>` : ''}
    ${warmHTML(s)}
    <ul style="margin:6px 0 0;padding-left:18px" class="small">${(s.lines||[]).map(l=>`<li>${esc(l)}</li>`).join('')}</ul>
    ${(s.ex||[]).some(x=>x.load)?`<p class="tiny mute" style="margin:10px 0 0"><b>Zorluk (RIR):</b> setin sonunda kaç tekrar daha yapabileceğin. RIR 2 = 2 tekrar daha yapabilecek kadar zor. Bu zorluğu tutmuyorsa ağırlığı 2,5–5 kg ayarla.${(s.ex||[]).some(x=>x.loadEst)?' <b>*</b> Tahmini ağırlık: Profil → Ağırlıklarım’a bildiğin değerleri girersen kişiselleşir.':''}</p>`:''}
    ${(s.ex&&s.ex.length)?`<div class="exlist">${s.ex.map(x=>`
      <div class="ex ${x.corr?'corr':''} ${x.pair?'pair':''} ${x.pairHead?'phd':''} ${exImg(x.id,s.eqDay||profile.equip)?'hasimg':''}">${exThumb(exImg(x.id,s.eqDay||profile.equip),x.name)}
        <div>${x.pair?'<span class="pl">↳ Eşli set (kontrast)</span>':''}<b>${esc(x.name)}</b>${x.swapped?`<div class="tiny warn">↻ ${esc(x.swapped)}</div>`:''}${x.cue?`<div class="tiny mute">${esc(x.cue)}</div>`:''}${x.note?`<div class="tiny mute">${esc(x.note)}</div>`:''}</div>
        <div class="dose"><b>${esc(x.sets)} × ${esc(x.reps)}</b>${x.load?`<span class="ld">${esc(x.load)}${x.loadEst?' *':''}</span>`:''}${x.rest?`<span class="tiny mute">${esc(x.rest)}</span>`:''}</div>
      </div>`).join('')}</div>`:''}
    ${s.optStr?optStrHTML(s):''}
    ${coolHTML(s)}
    ${noFuel?'':fuelHTML(s)}`;
}

/* ---------- BUGÜN ---------- */
const SCALES = [
  ['sq','Uyku kalitesi',['Çok kötü','','','','Çok iyi']],
  ['sore','Kas ağrısı',['Yok','','','','Çok fazla']],
  ['stress','Stres',['Çok az','','','','Çok yüksek']],
  ['energy','Enerji / motivasyon',['Çok düşük','','','','Çok yüksek']]
];
function draft(){ return Store.get('draft',null) || {sleep:7.5,sq:3,sore:2,stress:2,energy:3,hrv:'',rhr:'',rpe:'',min:'',ill:false}; }

/* Henüz plan kurulmadıysa: zorla soru sormak yerine davet eden bir banner */
function welcomeHTML(){
  const tile = (b, dup) => `<button class="wlm" data-pickbr="${b.id}"${soonAttr(b.id)}${dup?' aria-hidden="true" tabindex="-1"':''} style="--bc:${BCOL[b.id]}"><div class="photo" data-photo="${b.id}"></div><div><b>${esc(b.name)}</b><span>${brOpen(b.id)?'Hazır':'Yakında'}</span></div></button>`;
  const list = brSorted();
  return `<div class="wl">
    <section class="wlHero">
      <div class="wlKB wlHeroImg" role="img" aria-label="Koşan sporcu"></div><div class="wlShade"></div><div class="wlGlow"></div>
      <div class="wlIn">
        <div class="wlKick">Koşucular için bilimsel antrenman koçu</div>
        <h1>Seviyeni ölç.<br>Koşunu planla.</h1>
        <p>Koşu bandında seviye testi, nabız ve tempo bölgelerine göre kurulan haftalık plan, adım adım sesli yönlendirme ve telefonunda çalışan form analizi.</p>
        <div class="wlBtns"><button class="wlCta" data-pickbr="running">Koşu ile başla</button><button class="wlGhost" data-wlgo="1">Nasıl çalışır?</button></div>
      </div>
      ${list.length>1?`<div class="wlMarq" aria-label="Branşlar"><div class="wlTrack">${list.map(b=>tile(b)).join('')}${list.map(b=>tile(b,1)).join('')}</div></div>`:''}
    </section>
    <section class="wlHow" aria-labelledby="wlHowT">
      <h2 id="wlHowT">Planını yapay zekâ uydurmaz</h2>
      <p class="wlHowLead">Her sayının arkasında bir ölçüm, bir formül ve bir bilimsel kaynak var.</p>
      <ol class="wlSteps">
        <li><b>Ölçer</b><span>Kamera görüntüsünden eklem noktaları telefonunda bulunur; diz açısı, ayağın içe basması, kadans gibi değerler geometriyle hesaplanır. Görüntü cihazından çıkmaz.</span></li>
        <li><b>Hesaplar</b><span>Plan, hakemli bilimsel çalışmalarda test edilmiş antrenman yöntemlerinden kurulur. Tempoların yarış derecenden, kuvvet kiloların kaldırdığın setlerden, hazırlık skorun nabız ve HRV sapmasından formüllerle çıkar.</span></li>
        <li><b>Uyarlar</b><span>İlk hafta seni tanır. Girdiğin setler, koşular ve saat verin sonraki haftaları belirler; ağır kuvvetin ertesi günü zorlu koşu konmaz.</span></li>
      </ol>
      <p class="wlHowNote">"Koça sor" isteğe bağlı bir yardımcıdır: "salı işim var" ya da "yorgunum" dediğinde bunu plana aktarır. Planı yine aynı kurallar kurar.</p>
    </section>
    ${list.length>1?'':`<span id="wlPick"></span>`}
    <section class="wlPick" ${list.length>1?'id="wlPick"':'style="display:none"'}>
      <h2>Branşını seç</h2>
      <p>Koşu hazır; diğer branşlar sırayla açılıyor. Planlar, bilimsel çalışmalarda test edilmiş antrenman yöntemlerinden derlenir.</p>
      <div class="bpg">${list.map(b=>`<button class="bpt" data-pickbr="${b.id}"${soonAttr(b.id)} style="--bc:${BCOL[b.id]}" aria-label="${esc(b.name)}"><div class="photo" data-photo="${b.id}"></div><div><b>${esc(b.name)}</b><span>${esc(b.sub)}</span></div></button>`).join('')}</div>
    </section>
  </div>`;
}
document.addEventListener('click', e=>{ if(e.target.closest('[data-wlgo]')){ const el=document.getElementById('wlPick')&&document.querySelector('#wlPick').offsetParent?document.getElementById('wlPick'):document.getElementById('wlHowT'); el&&el.scrollIntoView({behavior:'smooth',block:'start'}); } });
/* Branşa göre önerilen analizler */
const BR_TESTS = {
  running:   [['t:run','Koşu adımı analizi','Arkadan: ayak içe basma, diz, kalça düşüşü, kadans'],['t:sls','Tek bacak squat','Kalça ve diz kontrolü'],['t:jump','Sıçrama ve iniş','Reaktif güç, iniş kontrolü']],
  triathlon: [['t:run','Koşu adımı analizi','Arkadan: ayak basışı ve kadans'],['t:sls','Tek bacak squat','Kalça ve diz kontrolü'],['t:posture','Duruş analizi','Bisiklet ve yüzme için omuz-baş hizası']],
  football:  [['t:jump','Sıçrama ve iniş','Sıçrama yüksekliği (cm), inişte diz'],['t:sls','Tek bacak squat','Kalça ve diz kontrolü'],['t:run','Koşu adımı analizi','Ayak basışı ve diz']],
  basketball:[['t:jump','Sıçrama ve iniş','Sıçrama yüksekliği (cm), inişte diz ve ayak'],['t:sls','Tek bacak squat','Diz kontrolü']],
  volleyball:[['t:jump','Sıçrama ve iniş','Smaç sıçraması, iniş kontrolü'],['t:sls','Tek bacak squat','Diz kontrolü']],
  tennis:    [['t:sls','Tek bacak squat','Kalça ve diz kontrolü'],['t:jump','Sıçrama ve iniş','İlk adım gücü, iniş']],
  cycling:   [['t:sls','Tek bacak squat','Pedal kuvveti için kalça-diz hizası'],['t:posture','Duruş analizi','Sele pozisyonu için omuz-baş hizası']],
  swimming:  [['t:posture','Duruş analizi','Omuz ve baş hizası'],['t:sls','Tek bacak squat','Kara antrenmanı için kontrol']],
  strength:  [['lc','Canlı sesli koç','Squat, deadlift, bench, row: tekrar ve form puanı'],['t:squat','Squat video testi','Derinlik, diz, gövde açısı']],
  posture:   [['t:posture','Duruş analizi','Omuz, kalça, baş pozisyonu'],['t:squat','Squat testi','Günlük hareket kalitesi']]
};
function branchAnalysisHTML(){
  const b=branch(), L=BR_TESTS[b.id]||BR_TESTS.strength;
  return `<div class="card" style="margin-bottom:14px"><div class="row" style="justify-content:space-between;align-items:baseline"><h3 style="font-size:18px;font-weight:700;margin:0">${esc(b.name)} analizleri</h3><button class="tiny" data-nav="profile" style="color:var(--gold);font-weight:700">Branşı değiştir</button></div>
    <div style="display:grid;gap:8px;margin-top:10px">${L.map(([k,t,sub],i)=>{ const col=['#E10A23','#12A150','#E07A1F'][i%3], ic={lc:ICONS['live-coach'],__lc:'<path d="M4 9v6M8 6v12M12 9v6M16 4v16M20 9v6"/>','t:run':'<circle cx="13" cy="4" r="2"/><path d="M7 21l3-6 3 2v4M10 15l1-5 4 2 3-1M8 9l3-1"/>','t:jump':'<path d="M4 20h16M8 16c2-8 6-8 8 0"/><path d="M12 4v4M10 6l2-2 2 2"/>','t:sls':'<path d="M12 3v7l-3 5v6M12 10l4 3h3"/>','t:posture':'<path d="M12 3v18M8 7h8M9 21h6"/>','t:squat':'<circle cx="12" cy="4" r="2"/><path d="M12 6v6l-4 3 2 6M12 12l4 3-2 6"/>'}[k]||'<circle cx="12" cy="12" r="8"/>';
      return `<button data-dm="${k}" style="display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:var(--el);border:1px solid var(--line);border-radius:14px;padding:12px 14px">${/^t:(run|jump|sls|squat|posture)$/.test(k)?`<span class="bpd bpimg"><img src="img/test-${k.slice(2)}.jpg" alt="" loading="lazy"></span>`:`<span class="bpd" style="background:${col}1f;color:${col}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ic}</svg></span>`}<div style="flex:1"><b>${esc(t)}</b><div class="small mute">${esc(sub)}</div></div><span style="color:var(--gold);font-weight:700">Başla</span></button>`; }).join('')}</div>
    <p class="tiny mute" style="margin:8px 0 0">Analiz bir hata bulursa düzeltici hareketler planına kendiliğinden eklenir.</p></div>`;
}

function renderToday(){ const _y=window.scrollY, _t=tab; renderTodayInner(); if(_t==='today' && tab==='today') requestAnimationFrame(()=>window.scrollTo(0,_y)); }
function renderTodayInner(){
  if(!profile.onboarded){ $('hdrScore').innerHTML=''; $('hdrScore').style.display='none'; $('tab-today').innerHTML = welcomeHTML(); return; }
  if(needsLevel()){ $('hdrScore').innerHTML=''; $('hdrScore').style.display='none'; $('tab-today').innerHTML = levelGateHTML(true); return; }
  autofillFromSessions();
  const e = todayEntry(), r = e ? readiness(e, hist) : null;
  const P = plan(), dow = dowIdx();
  const sess = P.week[dow];
  const ad = todayAdapt(sess, r);
  $('hdrScore').innerHTML = r ? (r.zone==='ill'?`<span class="risk">Hasta</span>`:`Hazırlık <b class="${zoneTxt[r.zone][1]}">${r.score}</b>/100`) : ''; $('hdrScore').style.display = r ? '' : 'none'; $('hdrScore').title='Bugünkü hazırlık skorun: uyku, kas ağrısı, nabız ve HRV’den hesaplanır.';
  const d = draft();
  $('tab-today').innerHTML = `
  <style>
    .two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:14px;align-items:start}
    @media(max-width:860px){.two{grid-template-columns:1fr}}
    .score{display:flex;align-items:center;gap:16px}
    .ring{width:96px;height:96px;flex:none}
    .seg{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
    .seg button{min-height:44px;border-radius:12px;background:var(--el);border:1px solid var(--line);font-weight:800}
    .seg button[aria-pressed=true]{background:var(--gold);color:#fff;border-color:var(--gold)}
    .f3{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
    label .l{display:block;font-size:13px;font-weight:700;color:var(--mute);margin-bottom:5px}
    .exlist{margin-top:12px;display:grid;gap:8px}
    .ex{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;background:var(--el);border:1px solid var(--line);border-radius:14px;padding:10px 12px;font-size:15px}
    .ex .dose{text-align:right;display:flex;flex-direction:column}
    .ex .ld{color:var(--gold);font-weight:800;font-size:14px;white-space:nowrap}
    .ex.corr{border-color:rgba(16,150,130,.45);background:rgba(16,150,130,.06)}
    .corrtag{display:inline-block;margin:4px 0 6px;padding:5px 10px;border-radius:10px;background:rgba(16,150,130,.1);border:1px solid rgba(16,150,130,.4);color:#0d7a6c;font-size:13px;font-weight:800}
    .corrtag span{font-weight:600;color:#245a52}
    .chips{display:flex;gap:8px;flex-wrap:wrap}
    .prov{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;border-radius:14px;background:var(--el);border:1px solid var(--line)}
    .btn.strava{background:#FC5200;border-color:#FC5200;color:#fff}
    .lvgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:10px}
    .zbar{display:flex;height:12px;border-radius:99px;overflow:hidden;background:var(--el);margin-top:12px}
    .zbar div{height:100%}
    .vos{color:#FC5200;font-weight:800;text-decoration:underline;font-size:13px;white-space:nowrap}
    .chip{padding:8px 12px;border-radius:12px;background:var(--el);border:1px solid var(--line);font-size:14px;font-weight:700}
    .bars{display:flex;gap:4px;align-items:end;height:70px}
    .bars div{flex:1;border-radius:5px 5px 2px 2px;min-height:4px}
    .foot{margin-top:34px;border-radius:30px;padding:clamp(24px,4vw,44px);background:radial-gradient(80% 120% at 100% 0%,color-mix(in srgb,var(--bc) 26%,transparent),transparent 60%),linear-gradient(135deg,#14151c,#0a0a0e);border:1px solid color-mix(in srgb,var(--bc) 35%,transparent)}
    .foot h3{font-size:clamp(40px,6vw,68px);margin:6px 0 10px}
    .fgrid{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,.8fr);gap:16px;align-items:center}
    .fart{height:clamp(150px,20vw,230px)}
    @media(max-width:700px){.fgrid{grid-template-columns:1fr}.fart{height:150px}}
    .gains{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin-top:22px}
    .gains div{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px;font-weight:700;font-size:15px;display:flex;gap:10px;align-items:flex-start}
    .gd{width:10px;height:10px;border-radius:50%;background:var(--bc);flex:none;margin-top:6px}
  </style>
  ${(()=>{const h=new Date().getHours(); const gr=h<11?'Günaydın':h<18?'İyi günler':'İyi akşamlar';
    const hard=P.week.filter(s=>s.kind==='hard').length, tr=P.week.filter(s=>!s.rest).length;
    const nm=(profile.name||'').trim().split(' ')[0];
    return hero({id:branch().id, kick:`${DAYS[dow]}, ${new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long'})}`, title:gr+(nm?`, ${esc(nm)}`:'')+'.',
      text: ad.sess&&!ad.sess.rest ? `Bugünün antrenmanı: <b>${esc(ad.sess.name)}</b>${ad.sess.rpe?` (zorluk ${esc(ad.sess.rpe)}/10)`:''}.${r?' Sabah check-in’ine göre ayarlandı.':' Sabah kısa bir check-in yaparsan antrenmanı o güne göre ayarlarım.'}` : 'Bugün dinlenme günü. Toparlanma da antrenmanın parçası.',
      stats: r && r.zone!=='ill' ? [[`${r.score}/100`,'hazırlık skoru']] : []});})()}
  ${profile.redflags&&profile.redflags.length?`<div class="banner risk" style="margin-bottom:12px"><b>Önce bir doktora görün.</b> Profilinde işaretlediğin belirtiler egzersizden önce tıbbi değerlendirme gerektirebilir.</div>`:''}
  ${!profile.saved?`<div class="banner gold row" style="justify-content:space-between;margin-bottom:12px"><span>Program şu an varsayılan ayarlarla. Branşını, seviyeni ve hedefini gir.</span><button class="btn sm gold" data-go="profile">Profili oluştur</button></div>`:''}
  ${ztCard()}
  ${calibHTML()}
  <div class="two">
    <div class="grid">
      ${todayCardHTML(ad, sess, dow)}
      ${tomorrowPrepHTML(dow)}
      ${P.c.coach?`<div class="banner gold"><b>Koçun notu:</b> ${esc(P.c.coach)}</div>`:''}
    </div>
    <div class="grid">
      <div class="card">${r ? readinessHTML(r) : qcCardHTML()}</div>
      ${Session.active()?`<div class="card" id="liveCard">${liveHTML(ad.sess)}</div>`:''}
      ${trendHTML()}
      <details class="more"><summary>Diğer kayıt yolları ve saat bağlantısı</summary><div class="grid" style="margin-top:12px">
        ${Session.active()?'':`<div class="card" id="liveCard">${liveHTML(ad.sess)}</div>`}
        ${wearableHTML()}</div></details>
    </div>
  </div>
  `;
  renderSide();
  const wl = HR.status==='connected' ? (HR.bpm?`${HR.bpm} atım/dk`:'Saat bağlı') : (Wear.info&&Wear.info.connections.length ? 'Saat bağlı' : 'Saat bağla');
  if($('hdrWear')){ $('hdrWear').textContent = wl; $('hdrWear').style.color = wl==='Saat bağla'?'':'var(--ok)'; }
  if($('sideWear')) $('sideWear').textContent = wl;
}


function qcCardHTML(){
  return `<div class="qccard"><div><h3 style="font-size:20px;font-weight:850">Bugün nasılsın?</h3><p class="small mute" style="margin:4px 0 0">5 kısa soru, yaklaşık 20 saniye. Bugünkü seans cevaplarına göre ayarlanır.</p></div>
    <button class="btn gold" data-act="qcStart">Check-in yap</button></div>`;
}
function estMin(s){
  if(!s||!s.ex||!s.ex.length) return null;
  const sec=s.ex.reduce((a,x)=>{ const n=Math.max(1,Math.round(numOf(x.sets)||1)); return a+n*(45+restSec(x.rest,x)); },0);
  return Math.max(10, Math.round(sec/60/5)*5 + 5);
}
function postponeHTML(dow){
  const w=weekState(), P=plan(), free=[];
  for(let d=dow+1; d<7; d++){ const x=P.week[d]; if(!(w.busy||[]).includes(d) && !(x&&(x.busy||x.cat==='match'))) free.push(d); }
  if(!free.length) return `<p class="tiny mute" style="margin:10px 0 0;text-align:center">Bu hafta ertelenecek gün kalmadı. Yapamazsan seans gelecek haftaya taşınmaz; plan kaldığı yerden devam eder.</p>`;
  return `<div class="ppn"><span>Ertele:</span>${free.map(d=>`<button class="chip" data-act="dayMove" data-d="${d}">${d===dow+1?'Yarın':DAYS[d]}</button>`).join('')}</div>`;
}
/* Gelecek haftanın planı (önizleme). Günler d:null döner: yer/ekipman düğmeleri bu haftanın kaydını değiştirmesin. */
function nextWeekPlan(){
  const N=buildPlan(profile, flags, rhrBase(), {busy:[], match:[], free:[]});
  markOptStr(N);
  return N;
}
function previewHTML(s, inCard, noFuel){ return sessionHTML({...s, d:null}, false, inCard, noFuel); }
/* Yarın: antrenmanın ayrıntısı + yarınki antrenmana göre beslenme, sıvı ve kafein uyarısı */
function tomorrowPrepHTML(dow){
  if(branch().id!=='running') return '';
  let t=null; try{ if(dow<6) t=plan().week[dow+1]; else t=nextWeekPlan().week[0]; }catch(e){ return ''; }
  const day = dow<6 ? 'Yarın' : 'Yarın (pazartesi)';
  if(!t || t.rest || t.pre) return `<div class="card prep"><span class="tlab">${day}</span><h3>Dinlenme günü</h3><p class="small mute">Normal beslen, bol su iç, uykuna dikkat et. Toparlanma antrenmanın parçası.</p></div>`;
  if(t.cat!=='run') return `<div class="card prep"><span class="tlab">${day}</span><h3>${esc(t.name)}</h3>${previewHTML(t,true,true)}<p class="small mute" style="margin:12px 0 0">Antrenmandan 1–2 saat önce hafif bir öğün ve su yeter.</p></div>`;
  const sid=t.sid||'', hard=/^R_(THR|INT|FART)/.test(sid), long=/^R_LONG/.test(sid);
  const L = hard||long ? [
      `<b>Karbonhidrat al:</b> antrenmandan 2–3 saat önce karbonhidrat ağırlıklı bir öğün; ya da 30 dakika önce yağsız, basit karbonhidrat (muz, ballı ekmek, hurma). ${hard?'Yüksek tempo glikojeni hızlı kullanır; antrenmanın verimi artar.':'Uzun koşu glikojen deposunu en çok boşaltan antrenmandır.'}`,
      `<b>Yağlı ve lifli yiyecekten kaçın:</b> antrenmandan önceki 2 saatte midede ağırlık ve kramp yapabilir.`,
      `<b>Su:</b> antrenmandan önce 1–2 bardak; ${long?'yanına su ve jel al.':'1 saati geçecekse yanına bir jel al.'}`,
      `<b>Kafein önermiyoruz:</b> nabzı birkaç atım yükseltebilir; nabız bölgelerin ve tempo kontrolün şaşar.`]
    : [
      `<b>Karbonhidrat almana gerek yok:</b> kolay tempoda vücut enerjinin büyük kısmını yağdan karşılar. Normal öğünlerin yeter.`,
      `<b>Su:</b> antrenmandan önce 1–2 bardak su yeterli.`,
      `<b>Kafein önerilmez:</b> nabzı yükseltir. Kolay koşunun amacı nabzı Zone 2’de sabit tutmak; kafein bunu zorlaştırır ve nabız ölçümünü yanıltır.`];
  return `<div class="card prep"><span class="tlab">${day} · antrenman</span><h3>${esc(t.name)}</h3>${previewHTML(t,true,true)}<b class="ph">Hazırlık: beslenme ve su</b><ul>${L.map(x=>`<li>${x}</li>`).join('')}</ul></div>`;
}
function todayCardHTML(ad, sess, dow){
  const s=ad.sess, w=weekState(), done=(w.done||[]).includes(dow), skip=(w.missed||[]).includes(dow);
  if(!s || s.rest){
    if(s && s.pre) return `<div class="card tcard"><div class="tlab">Bugünün antrenmanı</div><h3 class="disp tname">Programın yarın başlıyor</h3><p class="small mute" style="margin:8px 0 0">Bugün dinlen ya da hafif bir yürüyüş yap. Hazır hissediyorsan hemen başlayabilirsin.</p><button class="btn gold lg tgo" data-act="startToday">Bugün başlamak istiyorum</button></div>`;
    return `<div class="card tcard"><div class="tlab">Bugünün antrenmanı</div><h3 class="disp tname">Dinlenme günü</h3><p class="small mute" style="margin:8px 0 0">İstersen 20–30 dakika yürüyüş ve hafif esneme. Toparlanma da antrenmanın parçası.</p>${skip?`<div class="row" style="margin-top:14px">${dayActions()}</div>`:`<div class="row tsec"><button class="btn sm" data-act="pullToday">Bugün antrenman yapmak istiyorum</button></div>`}</div>`;
  }
  const k=/^Uzun koşu/.test(s.name||'') ? ['Uzun · rahat','warn'] : (kindTxt[s.kind]||kindTxt.mod), m=estMin(s), nEx=(s.ex||[]).length;
  const sub=[nEx?`${nEx} hareket`:'', m?`yaklaşık ${m} dk`:'', (s.lines||[])[0]&&!nEx?esc(s.lines[0]):''].filter(Boolean).join(' · ');
  return `<div class="card tcard">
    <img class="tico" src="${V4(sidIcon(s.sid||(sess&&sess.sid)))}" alt="" loading="lazy">
    <div class="row" style="justify-content:space-between"><span class="tlab">Bugünün antrenmanı</span><span class="pill ${k[1]}">${k[0]}</span></div>
    <h3 class="disp tname">${esc(s.name)}</h3>
    ${sub?`<p class="small mute" style="margin:6px 0 0">${sub}</p>`:''}
    ${ad.msg?`<div class="banner info" style="margin-top:12px">${esc(ad.msg)}</div>`:''}
    ${done?`<div class="row" style="margin-top:18px"><span class="pill ok">✓ Tamamlandı</span><button class="btn sm" data-act="dayUndo">Geri al</button></div>`
      : skip?`<div class="row" style="margin-top:18px">${dayActions()}</div>`
      : `<button class="btn gold lg tgo" data-act="gpStart">${s.cat==='run' && (((weekState().surf||{})[dow])||(profile.ans||{}).surf)!=='out' ? 'Antrenörle başlat' : nEx?'Antrenmanı başlat':'Antrenmanı başlat ve kaydet'}</button>
         ${s.cat==='run'&&!nEx?`<p class="tiny mute" style="margin:8px 0 0;text-align:center">${(((weekState().surf||{})[dow])||(profile.ans||{}).surf)==='out'?'Dışarıda: telefon GPS’i mesafe ve tempoyu kaydeder.':'Koşu bandında: antrenör hızı sesli söyler, sen “zor” ya da “kolay” dedikçe ayarlar; bitince kendiliğinden kaydeder.'}</p>`:''}
         <div class="row tsec">${s.cat==='run' && (profile.ans||{}).surf!=='tm' ? '<button class="btn sm" data-act="grOpen">GPS ile kaydet</button>' : ''}<button class="btn sm" data-act="dayDone">Yaptım, kaydet</button><button class="btn sm" data-act="actOpen" data-d="${dow}">Başka antrenman yaptım</button><button class="btn sm" data-act="daySkip">Bu hafta yapamayacağım</button></div>
         ${postponeHTML(dow)}`}
    <div id="exDetail" style="margin-top:16px">${sessionHTML(s, false, true)}</div>
  </div>`;
}
function ringSVG(score, zone){
  const c = {green:'var(--ok)',amber:'var(--warn)',red:'var(--risk)',ill:'var(--risk)'}[zone], L=2*Math.PI*40, v=(score??0)/100;
  return `<svg class="ring" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="#E7EAEE" stroke-width="10"/><circle cx="50" cy="50" r="40" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${L*v} ${L}" transform="rotate(-90 50 50)"/><text x="50" y="57" text-anchor="middle" fill="#1A1D21" font-size="24" font-weight="900" font-family="Inter">${score??'—'}</text></svg>`;
}
function readinessHTML(r){
  const z = zoneTxt[r.zone], p=r.parts;
  const hrvT = p.hrv ? (p.hrv.cal?`HRV: kalibrasyon ${p.hrv.n}/7 gün`:`HRV z-skoru ${p.hrv.z>0?'+':''}${p.hrv.z}`) : 'HRV girilmedi';
  const rhrT = p.rhr ? (p.rhr.cal?`Nabız: kalibrasyon ${p.rhr.n}/5 gün`:`Dinlenik nabız ${p.rhr.delta>0?'+':''}${p.rhr.delta} atım`) : 'Nabız girilmedi';
  const aT = p.acwr ? (p.acwr.ready?`Yük oranı (7/28 gün) ${p.acwr.ratio?p.acwr.ratio.toFixed(2):'—'}`:`Yük oranı: ${p.acwr.days}/21 gün veri`) : 'Yük oranı: veri yok';
  return `
    <div class="score">${ringSVG(r.score, r.zone)}<div><div class="small mute">Sabah check-in</div><h3 class="${z[1]}" style="font-size:22px;font-weight:900">${z[0]}</h3>
      <div class="tiny mute">Öznel durum ${p.well??'—'}/100</div></div></div>
    ${r.reasons.length?`<ul class="small" style="margin:12px 0 0;padding-left:18px">${r.reasons.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:`<p class="small mute" style="margin:12px 0 0">Belirgin bir yorgunluk işareti yok.</p>`}
    ${(p.hrv||p.rhr||(p.acwr&&p.acwr.ready))?`<div class="chips" style="margin-top:12px">${p.hrv?`<span class="chip">${esc(hrvT)}</span>`:''}${p.rhr?`<span class="chip">${esc(rhrT)}</span>`:''}${p.acwr&&p.acwr.ready?`<span class="chip">${esc(aT)}</span>`:''}</div>`:''}
    <button class="btn sm" style="margin-top:14px" data-act="editCheckin">Check-in’i düzenle</button>`;
}
function checkinHTML(d){
  return `
    <h3 style="font-size:20px;font-weight:900;margin-bottom:4px">Sabah check-in</h3>
    <p class="small mute" style="margin:0 0 14px">1 dakika. Saatin yoksa sadece ilk bölümü doldurman yeterli.</p>
    ${d._wsrc?`<div class="banner info" style="margin-bottom:12px">Saatinden otomatik dolduruldu: ${esc(d._wsrc)}. Kontrol et, gerekirse düzelt. Dünkü seansın zorluğunu (RPE) sen gir.</div>`:''}
    <div class="grid" style="gap:14px">
      <label><span class="l">Uyku süresi (saat)</span><input id="ci_sleep" type="number" inputmode="decimal" step="0.25" min="0" max="14" value="${esc(d.sleep)}"></label>
      ${SCALES.map(([k,l,ends])=>`<div><span class="l small mute" style="font-weight:700">${l} <span class="tiny">(1 = ${ends[0].toLowerCase()}, 5 = ${ends[4].toLowerCase()})</span></span>
        <div class="seg" role="group" aria-label="${l}">${[1,2,3,4,5].map(v=>`<button type="button" data-scale="${k}" data-v="${v}" aria-pressed="${+d[k]===v}">${v}</button>`).join('')}</div></div>`).join('')}
      <div class="f3">
        <label><span class="l">HRV (RMSSD, ms)</span><input id="ci_hrv" type="number" inputmode="numeric" min="5" max="250" placeholder="opsiyonel" value="${esc(d.hrv)}"></label>
        <label><span class="l">Dinlenik nabız</span><input id="ci_rhr" type="number" inputmode="numeric" min="30" max="120" placeholder="opsiyonel" value="${esc(d.rhr)}"></label>
        <label><span class="l">Dünkü seans zorluğu (RPE 0–10)</span><input id="ci_rpe" type="number" inputmode="numeric" min="0" max="10" placeholder="0 = antrenman yok" value="${esc(d.rpe)}"></label>
        <label><span class="l">Dünkü seans süresi (dk)</span><input id="ci_min" type="number" inputmode="numeric" min="0" max="400" value="${esc(d.min)}"></label>
      </div>
      <label class="row" style="gap:10px;font-size:15px"><input id="ci_ill" type="checkbox" style="width:22px;height:22px" ${d.ill?'checked':''}> Ateş, boğaz ağrısı ya da hastalık belirtim var</label>
      <p class="tiny mute" style="margin:0">HRV: sabah uyanınca aynı koşulda ölçülen değer ya da saatinin gece ortalaması. Yöntemini değiştirme; skor senin kendi normaline göre hesaplanır (ilk 7 gün kalibrasyon).</p>
      <button class="btn gold" data-act="saveCheckin">Kaydet ve programı uyarla</button>
    </div>`;
}
function wearableHTML(){
  const demo = hist.some(h=>h.demo);
  const demoRow = `<div class="row" style="margin-top:12px">${demo?`<button class="btn sm" data-act="clearDemo">Örnek veriyi sil</button>`:`<button class="btn sm" data-act="loadDemo">Örnek 4 haftalık veri yükle</button>`}<span class="tiny mute">${demo?'Örnek veri yüklü: kişisel baseline’ın nasıl çalıştığını gösterir.':'Kişisel baseline’ı denemek için.'}</span></div>`;
  const head = t => `<div class="row" style="justify-content:space-between"><h4 style="font-size:17px;font-weight:900">Akıllı saat bağlantısı</h4>${t?`<span class="pill">${t}</span>`:''}</div>`;
  if(!Cloud.enabled) return `<div class="card">${head('Önizleme')}<p class="small mute" style="margin:10px 0 0">Strava ve Polar bağlantısı uygulamanın kendi adresinde, hesap açınca çalışır. Bu önizlemede değerleri elle gir.</p>${demoRow}</div>`;
  if(!Cloud.user) return `<div class="card">${head()}<p class="small mute" style="margin:10px 0">Saatini bağlamak için önce ücretsiz hesap aç. Bağlantıdan sonra uyku, HRV, nabız ve antrenman süren check-in’e otomatik gelir.</p><button class="btn sm gold" data-go="profile">Hesap aç</button>${demoRow}</div>`;
  const prov = [
    ['strava','Strava','Antrenmanlar (süre, nabız)'],
    ['polar','Polar','Uyku, HRV, gece nabzı, antrenmanlar']
  ].map(([id,n,what])=>{
    const on=Wear.connected(id), cfg=Wear.configured(id);
    return `<div class="prov"><div><b>${n}</b><div class="tiny mute">${what}</div></div>
      ${on?`<div class="row" style="gap:6px"><span class="pill ok">Bağlı</span><button class="btn sm" data-act="wDisc" data-p="${id}">Kaldır</button></div>`
        : cfg?`<button class="btn sm ${id==='strava'?'strava':'gold'}" data-act="wConn" data-p="${id}">${n} ile bağlan</button>`:`<span class="pill mute">Yakında</span>`}</div>`;
  }).join('') + `
    <div class="prov"><div><b>Garmin</b><div class="tiny mute">Garmin yeni geliştirici başvurularını geçici olarak durdurdu; açıldığında eklenecek. Şimdilik Garmin’i Strava’ya bağlayarak verilerini getirebilirsin.</div></div><span class="pill mute">Beklemede</span></div>
    <div class="prov"><div><b>Apple Health</b><div class="tiny mute">iOS uygulaması gerektirir (yol haritasında).</div></div><span class="pill mute">Planlı</span></div>`;
  const acts = (Wear.data&&Wear.data.activities||[]).slice(0,5);
  const errs = Wear.data ? Object.entries(Wear.data.errors||{}) : [];
  return `<div class="card">${head(Wear.loading?'Yükleniyor…':'')}
    <div class="grid" style="gap:8px;margin-top:10px">${prov}</div>
    ${errs.length?`<p class="tiny risk" style="margin:8px 0 0">${errs.map(([p,m])=>esc(p+': '+m)).join(' · ')}</p>`:''}
    ${acts.length?`<h5 style="margin:16px 0 8px;font-size:14px">Son antrenmanlar</h5><div class="grid" style="gap:6px">${acts.map(x=>`<div class="row small" style="justify-content:space-between;border-bottom:1px solid var(--line);padding:6px 0">
      <span>${esc(String(x.start||'').slice(0,10))} · ${esc(x.name||x.sport)} · ${x.minutes} dk${x.hr?` · ${Math.round(x.hr)} atım/dk`:''}</span>
      ${x.source==='strava'?`<a href="${esc(x.url)}" target="_blank" rel="noopener" class="vos">View on Strava</a>`:`<span class="tiny mute">Polar</span>`}</div>`).join('')}</div>`:''}
    <p class="tiny mute" style="margin:12px 0 0">Saat verileri yalnızca sana gösterilir, yapay zekâ modellerine verilmez. Strava verisi sunucuda saklanmaz, her açılışta anlık çekilir.</p>
    ${demoRow}</div>`;
}
function autofillFromWear(){
  if(!Wear.data || todayEntry()) return;
  const d = draft(), y = addDays(TODAY,-1), src=[];
  const night = (Wear.data.nights||[]).filter(n=>n.date>=y).sort((a,b)=>b.date.localeCompare(a.date))[0];
  const rc = (Wear.data.recharge||[]).filter(n=>n.date>=y).sort((a,b)=>b.date.localeCompare(a.date))[0];
  const yMin = (Wear.data.activities||[]).filter(a=>String(a.start).slice(0,10)===y).reduce((s,a)=>s+a.minutes,0);
  if(night && night.hours>0 && !d._wSleep){ d.sleep=night.hours; d._wSleep=1; src.push('uyku'); }
  if(rc && rc.hrv && !d.hrv){ d.hrv=Math.round(rc.hrv); src.push('HRV'); }
  if(rc && rc.hr && !d.rhr){ d.rhr=Math.round(rc.hr); src.push('gece nabzı'); }
  if(yMin && !d.min){ d.min=yMin; src.push('dünkü süre'); }
  if(src.length){ d._wsrc=src.join(', '); Store.set('draft',d); }
}
function trendHTML(){
  const last = [...hist].sort((a,z)=>a.date<z.date?-1:1).slice(-14);
  if(last.length<3) return '';
  const rs = last.map(e=>({e, r:readiness(e, hist)}));
  const col = {green:'var(--ok)',amber:'var(--warn)',red:'var(--risk)',ill:'var(--risk)'};
  return `<div class="card"><h4 style="font-size:17px;font-weight:900;margin-bottom:10px">Son ${last.length} gün hazırlık</h4>
    <div class="bars">${rs.map(({e,r})=>`<div title="${esc(e.date)}: ${r.score??'hasta'}" style="height:${r.score??15}%;background:${col[r.zone]}"></div>`).join('')}</div>
    <div class="row tiny mute" style="justify-content:space-between;margin-top:6px"><span>${esc(last[0].date.slice(5))}</span><span>${esc(last[last.length-1].date.slice(5))}</span></div></div>`;
}

function saveCheckin(){
  const d = readDraft();
  const n = v => v===''||v==null ? null : +v;
  const e = {date:TODAY, sleep:+d.sleep||0, sq:+d.sq, sore:+d.sore, stress:+d.stress, energy:+d.energy, hrv:n(d.hrv), rhr:n(d.rhr), ill:!!d.ill,
    load: (n(d.rpe)!=null && n(d.min)!=null) ? n(d.rpe)*n(d.min) : null};
  hist = hist.filter(h=>h.date!==TODAY).concat([e]);
  Store.set('checkins',hist); Store.del('draft'); editingCheckin=false;
  renderToday(); renderPlan();
}
function readDraft(){
  const d = draft();
  if($('ci_sleep')){ d.sleep=$('ci_sleep').value; d.hrv=$('ci_hrv').value; d.rhr=$('ci_rhr').value; d.rpe=$('ci_rpe').value; d.min=$('ci_min').value; d.ill=$('ci_ill').checked; }
  return d;
}

/* ---------- CANLI ANTRENMAN ---------- */
window.hrMaxOf = () => hrZones(profile, rhrBase()).max;
const ZCOL=['#555b6e','#7aa7ff','var(--ok)','var(--warn)','#ff8a3d','var(--risk)'];
const fmtT = ms => { const s=Math.floor(ms/1000), h=Math.floor(s/3600), m=Math.floor(s%3600/60), x=s%60, p=n=>String(n).padStart(2,'0'); return (h?h+':':'')+p(m)+':'+p(x); };
let hrvRun=null;
function liveHTML(sess){
  const sup = HR.supported();
  const hrRow = !sup
    ? `<div class="banner info" style="margin-top:10px">Bu tarayıcı Bluetooth desteklemiyor (iPhone’da Safari de desteklemez). iPhone’da canlı nabız için uygulamayı <b>Bluefy</b> tarayıcısında (App Store, ücretsiz) aç; bilgisayarda ya da Android’de Chrome kullan. Nabızsız kayıt yine çalışır.</div>`
    : HR.status==='connected'||HR.status==='reconnecting'
      ? `<div class="row" style="justify-content:space-between;margin-top:10px"><span class="small"><span class="pill ok">${HR.status==='reconnecting'?'Yeniden bağlanıyor…':'Bağlı'}</span> ${esc(HR.name)}</span><button class="btn sm" data-act="hrOff">Bağlantıyı kes</button></div>`
      : `<div class="row" style="margin-top:10px"><button class="btn sm" data-act="hrOn">${HR.status==='connecting'?'Aranıyor…':'Nabız sensörü / saat bağla'}</button><span class="tiny mute">Garmin’de “Nabzı yayınla” (Broadcast Heart Rate) özelliğini aç.</span></div>`;
  const recent = (Store.get('sessions',[])||[]).slice(0,3);
  if(!Session.active()) return `
    <div class="row" style="justify-content:space-between"><h4 style="font-size:17px;font-weight:900">Canlı antrenman</h4>${HR.bpm?`<span class="pill"><b id="lvBpm2">${HR.bpm}</b>&nbsp;atım/dk</span>`:''}</div>
    <p class="small mute" style="margin:6px 0 10px">Antrenmanı buradan başlat; süre, nabız bölgeleri ve yük kaydedilir. Saat şart değil.</p>
    <div class="row"><input id="lvName" type="text" value="${esc(sess&&!sess.rest?sess.name:'Antrenman')}" style="flex:1;min-width:160px" aria-label="Seans adı"><button class="btn gold" data-act="sesStart">Başlat</button></div>
    ${hrRow}
    <div class="row" style="margin-top:10px"><button class="btn sm" data-act="fileImport">Antrenman dosyası yükle (.tcx / .gpx)</button><button class="btn sm" data-act="fileHelp" style="padding-inline:10px" aria-label="Dosya nasıl alınır">?</button></div>
    <input id="wfile" type="file" class="hidden">
    ${HR.status==='connected'?`<div class="row" style="margin-top:10px"><button class="btn sm" data-act="hrvStart" ${hrvRun?'disabled':''}>${hrvRun?'Ölçülüyor…':'Sabah HRV ölç (2 dk)'}</button><span class="tiny mute" id="hrvMsg">Uzanarak, hareketsiz. Göğüs bandı gerekir; çoğu saat atım aralığı göndermez.</span></div>`:''}
    ${recent.length?`<h5 style="margin:16px 0 6px;font-size:14px">Son kayıtlar</h5>${recent.map(x=>`<div class="row small" style="justify-content:space-between;border-bottom:1px solid var(--line);padding:6px 0"><span>${esc(x.date)} · ${esc(x.name)} · ${x.minutes} dk${x.avgHr?` · ort. ${x.avgHr}`:''}</span><span class="mute">RPE ${x.rpe??'—'} · yük ${x.load??'—'}</span></div>`).join('')}`:''}`;
  const s=Session.s, paused=!!s.pausedAt;
  return `
    <div class="row" style="justify-content:space-between"><h4 style="font-size:17px;font-weight:900">${esc(s.name)}</h4><span class="pill ${paused?'warn':'ok'}">${paused?'Duraklatıldı':'Kayıtta'}</span></div>
    <div class="lvgrid">
      <div><div class="tiny mute">Süre</div><div class="disp" style="font-size:52px" id="lvTime">${fmtT(Session.elapsed())}</div></div>
      <div><div class="tiny mute">Nabız</div><div class="disp" style="font-size:52px" id="lvBpm">${HR.bpm??'—'}</div><div class="tiny" id="lvZone"></div></div>
    </div>
    <div class="zbar" id="lvZbar"></div>
    <div class="row tiny mute" style="justify-content:space-between;margin-top:6px"><span id="lvStats"></span></div>
    <div class="row" style="margin-top:14px">${paused?`<button class="btn" data-act="sesResume">Devam</button>`:`<button class="btn" data-act="sesPause">Duraklat</button>`}<button class="btn gold" data-act="sesStop">Bitir</button><button class="btn sm" data-act="sesDiscard" style="color:var(--risk)">Sil</button></div>
    ${hrRow}`;
}
window.onSessionTick = () => {
  if(!$('lvTime')) return;
  $('lvTime').textContent = fmtT(Session.elapsed());
  const s=Session.s; if(!s) return;
  if(HR.bpm){ const z=Session.zoneOf(HR.bpm); $('lvBpm').textContent=HR.bpm; $('lvBpm').style.color=ZCOL[z]; $('lvZone').textContent = z?`Bölge ${z} · %${Math.round(100*HR.bpm/hrMaxOf())} maks`:'Bölge altı'; }
  const tot = s.zoneMs.slice(1).reduce((a,b)=>a+b,0);
  $('lvZbar').innerHTML = tot ? s.zoneMs.slice(1).map((ms,i)=>`<div style="width:${100*ms/tot}%;background:${ZCOL[i+1]}" title="Bölge ${i+1}"></div>`).join('') : '';
  $('lvStats').textContent = s.hrN ? `Ort. ${Math.round(s.hrSum/s.hrN)} · maks ${s.hrMax} atım/dk · TRIMP ${Math.round(s.trimp)}` : 'Nabız verisi yok: süre ve RPE ile kaydedilecek';
};
let lastHrStatus=HR.status, hadBpm=false;
HR.on(()=>{
  const wl = HR.status==='connected' ? (HR.bpm?`${HR.bpm} atım/dk`:'Saat bağlı') : 'Saat bağla'; if($('hdrWear')) $('hdrWear').textContent=wl; if($('sideWear')) $('sideWear').textContent=wl;
  if(Session.active()){ onSessionTick(); if(HR.status!==lastHrStatus){ lastHrStatus=HR.status; $('liveCard') && ($('liveCard').innerHTML=liveHTML(plan().week[dowIdx()])); } return; }
  if(HR.status!==lastHrStatus || (!!HR.bpm)!==hadBpm){ lastHrStatus=HR.status; hadBpm=!!HR.bpm; if($('liveCard') && !$('lvName')?.matches(':focus')) $('liveCard').innerHTML = liveHTML(plan().week[dowIdx()]); }
  else if($('lvBpm2')) $('lvBpm2').textContent=HR.bpm;
});
function autofillFromSessions(){
  if(todayEntry()) return;
  const y=addDays(TODAY,-1), ss=(Store.get('sessions',[])||[]).filter(s=>s.date===y);
  if(!ss.length) return;
  const d=draft(); if(d.min || d.rpe) return;
  const min=ss.reduce((a,s)=>a+s.minutes,0), rpeS=ss.filter(s=>s.rpe!=null);
  d.min=min; if(rpeS.length) d.rpe=Math.round(rpeS.reduce((a,s)=>a+s.rpe*s.minutes,0)/Math.max(1,rpeS.reduce((a,s)=>a+s.minutes,0)));
  d._wsrc=[d._wsrc,'dünkü kayıtlı antrenman'].filter(Boolean).join(', ');
  Store.set('draft',d);
}

/* ---------- PLAN ---------- */
function renderPlan(){ const _y=window.scrollY, _t=tab; renderPlanInner(); if(_t==='plan' && tab==='plan') requestAnimationFrame(()=>window.scrollTo(0,_y)); }
function renderPlanInner(){
  if(!profile.onboarded){ $('tab-plan').innerHTML = welcomeHTML(); return; }
  if(needsLevel()){ $('tab-plan').innerHTML = levelGateHTML(false); return; }
  const P = plan(), b=P.branch, c=P.c, dow=dowIdx();
  const e = todayEntry(), r = e?readiness(e,hist):null;
  let goal = '';
  if(c.paces){
    const pc=c.paces;
    goal = `<div class="kv"><span>Mevcut VDOT</span><b>${r1(pc.vdot)}</b></div>`+
      `<div class="kv"><span>Şu anki formunla tahmini ${esc(pc.distName)}</span><b>${esc(pc.pred)}</b></div>`+
      (pc.target?`<div class="kv"><span>Hedef için gereken VDOT</span><b>${r1(pc.target)}</b></div>`:'')+
      [['Kolay tempo',pc.E],['Eşik tempo',pc.T],['Interval tempo',pc.I]].map(([l,v])=>`<div class="kv"><span>${l}</span><b>${(profile.ans&&profile.ans.surf)==='tm'?`${kmhTxt(v)} <span class="tiny mute" style="font-weight:600">(${v} /km)</span>`:`${v} /km${((profile.ans&&profile.ans.surf)||'both')==='both'?` <span class="tiny mute" style="font-weight:600">· bant ${kmhTxt(v)}</span>`:''}`}</b></div>`).join('')+(((profile.ans&&profile.ans.surf)||'both')!=='out'?`<p class="tiny mute" style="margin:6px 0 0">Koşu bandında eğimi %1 yap; dış koşudaki rüzgâr ve zemin direncine en yakın efor budur.</p>`:'')+
      (pc.target? `<p class="tiny mute" style="margin:8px 0 0">${pc.target-pc.vdot>3?'Hedefin mevcut formunun belirgin üstünde. VDOT genellikle aylar içinde birkaç puan artar; hedef tarihini gerçekçi tut.':pc.target<=pc.vdot?'Mevcut formun hedefe yetiyor: tempo ve dayanıklılığı yarış mesafesine taşımaya odaklan.':'Hedef ulaşılabilir aralıkta.'}</p>`:'');
  } else if(b.id==='running'){
    goal = `<p class="small mute" style="margin:0">Kişisel tempolar için Profil’e hedef mesafendeki şu anki süreni gir.</p>`;
  }
  if(['basketball','volleyball'].includes(b.id)){
    goal += `<div class="kv"><span>Son ölçülen sıçrama</span><b>${flags.jumpCm?r1(flags.jumpCm)+' cm':'—'}</b></div>`+(profile.ans.jt?`<div class="kv"><span>Hedef</span><b>${esc(profile.ans.jt)} cm</b></div>`:'')+
      `<p class="tiny mute" style="margin:8px 0 0">Sıçramayı 3D analiz → Sıçrama ve iniş ile ölç. Hep aynı çekim düzenini kullan.</p>`;
  }
  const z=c.zones;
  const zonesH = `<div class="kv"><span>Maks nabız${z.est?' (tahmini, yaşa göre)':''}</span><b>${z.max}</b></div><div class="kv"><span>Zone 2 (${z.method})</span><b>${z.z2}</b></div><div class="kv"><span>Yüksek şiddet interval</span><b>${z.hiit}</b></div>`+
    (c.pz?`<div class="kv"><span>Güç Zone 2</span><b>${c.pz.z2}</b></div><div class="kv"><span>Sweet spot</span><b>${c.pz.sst}</b></div><div class="kv"><span>Eşik</span><b>${c.pz.thr}</b></div><div class="kv"><span>VO₂max</span><b>${c.pz.vo2}</b></div>`:'')+
    (z.est?`<p class="tiny mute" style="margin:8px 0 0">Yaşa göre maks nabız tahmini kişiden kişiye ±10 atım sapabilir. Bir sahada test yaptıysan Profil’e gir.</p>`:'');
  $('tab-plan').innerHTML = `
  <style>
    .kv{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid var(--line);font-size:15px}.kv span{color:var(--mute)}
    .week{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:start}
    @media(max-width:760px){.week{grid-template-columns:1fr}}
    .day.today{border-color:var(--gold);box-shadow:0 0 0 1px rgba(225,10,35,.35)}
    .day.missed{opacity:.7}
    .wkcard,.corrcard{margin-bottom:16px}
    .corrcard{border-color:rgba(16,150,130,.3)}
    .wkdays{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px;margin-top:12px}
    .wkd{min-height:64px;border-radius:14px;background:var(--el);border:1px solid var(--line);padding:6px 4px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}
    .wkd span{font-size:12px;color:var(--mute);font-weight:800}.wkd b{font-size:12px;line-height:1.15;text-align:center}
    .wkd.busy{background:rgba(225,10,35,.12);border-color:rgba(225,10,35,.5)}.wkd.busy b{color:#2440c8}
    .wkd.match{background:rgba(255,138,61,.14);border-color:rgba(255,138,61,.6)}.wkd.match b{color:#b4530a}
    .wkd.now{box-shadow:0 0 0 2px var(--gold)}.wkd.past{opacity:.45}
    @media(max-width:520px){.wkd b{font-size:11px}}
    .day .dn{font-size:13px;font-weight:800;color:var(--mute);margin-bottom:6px;display:flex;justify-content:space-between}
    .wstrip{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:8px;margin:0 0 18px}
    .wd{display:block;text-decoration:none;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:16px;padding:10px;border-top:4px solid var(--el2)}
    .wd span{font-size:13px;color:var(--mute);font-weight:800}.wd b{display:block;font-size:13px;line-height:1.25;margin-top:4px}
    .wd.hard{border-top-color:var(--risk)}.wd.mod{border-top-color:var(--warn)}.wd.easy{border-top-color:var(--ok)}.wd.rest b{color:var(--mute)}
    .wd.on{border-color:var(--gold);background:rgba(225,10,35,.08)}
    @media(max-width:760px){.wstrip{display:flex;overflow-x:auto}.wd{flex:0 0 120px}}
  </style>
  ${hero({id:b.id, kick:`${esc(b.name)} · ${({beg:'Başlangıç',int:'Orta',adv:'İleri'})[profile.level]} seviye · ${({gym:'Salonda',home:'Evde',none:'Ekipmansız'})[profile.equip]}`, title:`Bu haftaki planın`,
    text:`${esc(c.phase.label)} dönemindesin. Bu program şunları geliştirir: ${esc(String(b.needs).replace(/^./,ch=>ch.toLocaleLowerCase('tr-TR')))}`, stats:[[profile.days,'gün antrenman'],[P.week.filter(s=>s.kind==='hard').length,'zorlu antrenman'],[7-profile.days,'gün dinlenme']],
    extra:`<div class="row" style="margin-top:16px"><button class="btn sm" data-go="profile">Ayarları değiştir</button></div>`})}
  <div class="wchips">${P.week.map(s=>{ const dt=addDays(weekKey(),s.d).slice(8).replace(/^0/,''); const off=s.pre||s.ext; return `<a href="#d${s.d}" class="wc ${s.d===dow?'on':''} ${s.d<dow?'past':''} ${off?'off':''} ${s.rest||off?'rest':'k-'+(s.kind||'easy')}"><span>${DAYS_S[s.d]}</span><b>${dt}</b><i></i></a>`; }).join('')}</div>
  ${firstWeekHTML(P)}
  ${profile.goalText?`<div class="banner gold" style="margin-bottom:12px"><b>Hedef:</b> ${esc(profile.goalText)}${c.phase.weeks!=null&&c.phase.weeks>=0?` · ${c.phase.weeks} hafta kaldı · ${esc(c.phase.label)}`:''}</div>`:''}
  <details class="more" style="margin:0 0 14px"><summary>Bu haftayı düzenle: maç, meşgul ve boş günler</summary><div style="margin-top:12px">${weekEditorHTML(P)}</div></details>
  ${preWeekHTML(P)}
  <div class="week">${P.week.map(s=>{
    const show = s.d===dow ? todayAdapt(s, r).sess : s;
    const skippedToday = s.d===dow && (weekState().missed||[]).includes(dow);
    const act = skippedToday ? dayActions() : s.rest ? '' : s.d<dow ? `<button class="btn sm" data-act="dayMissed" data-d="${s.d}">${s.missed?'Bu antrenmanı yaptım':'Yapmadım'}</button><button class="btn sm" data-act="actOpen" data-d="${s.d}">Başka antrenman yaptım</button>` : s.d===dow ? dayActions() : '';
    if(s.pre || s.ext) return '';
    return `<div class="card day ${s.d===dow?'today':''} ${s.d<dow?'past':''} ${s.missed?'missed':''} ${s.rest||s.busy?'restday':'k-'+((show&&show.kind)||s.kind||'easy')}" id="d${s.d}"><div class="dn"><h3>${DAYS[s.d]}</h3>${s.d===dow?'<span class="pill ok">Bugün</span>':''}${!s.busy&&!s.missed?`<img class="dico" src="${V4(s.rest?'tur-dinlenme':sidIcon(show.sid||s.sid))}" alt="" loading="lazy">`:''}</div>${s.busy?'<div class="restc"><b>Meşgul gün</b><span>Bu güne antrenman konmadı.</span></div>':s.missed?`<div class="small"><s>${esc(s.name)}</s> <span class="pill warn">Yapılmadı</span></div><p class="tiny mute" style="margin:4px 0 0">Yaptıysan aşağıdan işaretle. Yapmadıysan, yer varsa haftanın kalanına taşındı.</p>`:(s.d<dow ? `<details class="pastd"><summary>${esc(show.name||'')} · ayrıntı</summary>${sessionHTML(show)}</details>` : sessionHTML(show))}${act?`<div class="row" style="margin-top:12px">${act}</div>`:''}</div>`;}).join('')}</div>
  ${nextWeekHTML()}
  ${raceTeaserHTML('plan')}
  ${goalHTML()}
  ${evidenceHTML(branch().id)}
  <details class="more" style="margin-top:18px"><summary>Programın ayrıntıları: tempolar, nabız bölgeleri, mantığı</summary><div style="margin-top:12px">
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr));margin-bottom:0">
    ${goal?`<div class="card"><h4 style="font-size:17px;font-weight:900;margin-bottom:6px">Hedef ve tempolar</h4>${goal}</div>`:''}
    <div class="card"><h4 style="font-size:17px;font-weight:900;margin-bottom:6px">Nabız bölgeleri</h4>${zonesH}</div>
    <div class="card"><h4 style="font-size:17px;font-weight:900;margin-bottom:6px">Programın mantığı</h4>
      <ul class="small" style="margin:0;padding-left:18px">${['Zorlu seanslar mümkün olduğunca yan yana konmaz; aralarına kolay gün ya da dinlenme gelir.','Haftada en az bir tam dinlenme günü.',...P.notes].map(n=>`<li style="margin-bottom:4px">${esc(n)}</li>`).join('')}</ul></div>
  </div>
  </div></details>
  ${correctiveCardHTML()}
  `;
}
function gains(b){
  return ({
    running:['Daha yüksek laktat eşiği: aynı tempoda daha az yorgunluk','Koşu ekonomisi: kuvvet ve kısa sprintlerle','Aşil ve baldır tendon dayanıklılığı','Kolay/zor dengesiyle sakatlık riskinde azalma'],
    swimming:['Eşik hızında daha uzun süre','Çıkış ve dönüşte patlayıcı güç','Teknik verim: daha az kulaçla daha çok mesafe','Omuz sağlığı ve kürek kemiği kontrolü'],
    football:['Tekrarlı sprint kapasitesi','Hamstring ve kasık sakatlıklarına karşı koruma','Maça dinç girme: yük maç gününe göre ayarlanır','Hızlanma ve yön değiştirme'],
    basketball:['Dikey sıçrama yüksekliği','İlk adım hızı','Güvenli iniş: diz ve ayak bileği koruması','Maç sonuna kadar patlayıcılık'],
    volleyball:['Smaç yaklaşma sıçraması','Blokta çabukluk','Smaç omzu koruması','Patellar tendon dayanıklılığı'],
    tennis:['Kortta yanal çabukluk','Servis ve forehand’de rotasyonel güç','Uzun maçlarda kesintili dayanıklılık','Omuz, dirsek ve bilek koruması'],
    triathlon:['Üç branşta dengeli aerobik gelişim','Brick ile bisikletten koşuya rahat geçiş','Ağır kuvvetle bisiklet ve koşu ekonomisi','Akıllı hacim dağılımıyla sakatlık riskinde azalma'],
    cycling:['Eşik gücünde (FTP) artış','Uzun sürüşlerde aerobik verim','Kemik sağlığı ve alt gövde kuvveti','VO₂max ile tırmanış ve atak gücü'],
    strength:['İlerleyici yüklenmeyle ölçülebilir kuvvet artışı','Hedefe uygun set/tekrar aralıkları','Dengeli kas gelişimi','Kondisyon ve hareket kalitesi'],
    posture:['Gün içinde daha az tutukluk','Bel ve boyun için kuvvet temeli','Kalp-damar sağlığı: düzenli yürüyüş','Oturma alışkanlıklarına pratik çözümler']
  })[b.id]||[];
}

/* ---------- PROFİL ---------- */
function renderProfile(){
  const b = branch(), p = profile;
  const opt = (v,cur,l)=>`<option value="${esc(v)}" ${String(cur)===String(v)?'selected':''}>${esc(l)}</option>`;
  $('tab-profile').innerHTML = `
  <style>
    .pf{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}
    .bgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
    .bgrid button{text-align:left;padding:12px 14px 14px;border-radius:18px;background:radial-gradient(90% 70% at 50% 20%,color-mix(in srgb,var(--bc) 18%,transparent),transparent 70%),var(--el);border:1px solid var(--line);min-height:76px}
    .bgrid button[aria-pressed=true]{border-color:var(--bc);box-shadow:0 0 0 1px var(--bc)}
    .bf{height:90px;margin-bottom:6px}
    .bgrid b{display:block;font-size:16px}.bgrid span{font-size:13px;color:var(--mute)}
    .seg2{display:grid;grid-template-columns:repeat(auto-fit,minmax(70px,1fr));gap:6px}
    .seg2 button{min-height:44px;border-radius:12px;background:var(--el);border:1px solid var(--line);font-weight:800;font-size:14px;padding:4px}
    .seg2 button[aria-pressed=true]{background:var(--gold);color:#fff;border-color:var(--gold)}
    .ck{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:12px;background:var(--el);border:1px solid var(--line);font-size:15px}
    .ck input{width:20px;height:20px;flex:none;margin-top:2px}
    .pf label .l{display:block;font-size:13px;font-weight:700;color:var(--mute);margin-bottom:5px}
    .blk{margin-top:28px}.blk h3{font-family:var(--disp);font-style:italic;font-size:30px;font-weight:800;margin-bottom:12px}
  </style>
  ${hero({id:b.id, kick:'Program bu bilgilere göre kurulur', title:'Profil', text:'Branşını seç, seviyeni ve haftalık zamanını gir. Her değişiklik otomatik kaydedilir ve planın anında güncellenir.',
    stats:[[esc(b.name),'branş'],[({beg:'Başlangıç',int:'Orta',adv:'İleri'})[p.level],'seviye'],[p.days,'gün / hafta']], extra:`<div style="margin-top:14px"><span id="saved" class="pill ok ${p.saved?'':'hidden'}">✓ Kaydedildi</span></div>`})}

  <div class="blk" style="margin-top:0${brSorted().length>1?'':';display:none'}"><h3>Branş</h3>
    <div class="bgrid">${brSorted().map(x=>`<button data-branch="${x.id}"${soonAttr(x.id)} aria-pressed="${x.id===p.branch}" style="--bc:${BCOL[x.id]}"><div class="photo" data-photo="${x.id}"></div><div class="bt"><b>${esc(x.name)}</b><span>${esc(x.sub)}</span></div>${x.id===p.branch?'<i class="bchk" aria-hidden="true">✓</i>':''}</button>`).join('')}</div></div>

  <div class="blk"><h3>${esc(b.name)} bilgileri</h3><div class="pf">
    ${b.intake.map(q=>{
      const v = p.ans[q.k] ?? q.d ?? (q.o?q.o[0][0]:'');
      if(q.o) return `<label><span class="l">${esc(lab(q.l,p.ans))}</span><select data-ans="${q.k}">${q.o.map(o=>opt(o[0],v,o[1])).join('')}</select></label>`;
      return `<label><span class="l">${esc(lab(q.l,p.ans))}</span><input data-ans="${q.k}" ${q.t==='num'?`type="number" inputmode="decimal" min="${q.min}" max="${q.max}"`:'type="text"'} placeholder="${esc(lab(q.ph,p.ans))}" value="${esc(v)}"></label>`;
    }).join('')}
  </div></div>

  <div class="blk"><h3>Seviye ve zaman</h3><div class="pf">
    <div><span class="l tiny mute" style="font-weight:700;display:block;margin-bottom:5px">Antrenman seviyesi</span><div class="seg2">${[['beg','Başlangıç'],['int','Orta'],['adv','İleri']].map(([v,l])=>`<button data-set="level" data-v="${v}" aria-pressed="${p.level===v}">${l}</button>`).join('')}</div>
      <div class="tiny mute" style="margin-top:6px">Başlangıç: düzenli antrenman &lt; 1 yıl. İleri: 3+ yıl, yapılandırılmış program.</div></div>
    <div><span class="l tiny mute" style="font-weight:700;display:block;margin-bottom:5px">Haftada kaç gün?</span><div class="seg2">${[2,3,4,5,6].map(v=>`<button data-set="days" data-v="${v}" aria-pressed="${+p.days===v}">${v}</button>`).join('')}</div><p class="tiny" style="margin:6px 0 0">${freqHint(+p.days, p.level)}</p></div>
    <div><span class="l tiny mute" style="font-weight:700;display:block;margin-bottom:5px">Ekipman</span><div class="seg2">${[['gym','Salon'],['home','Ev'],['none','Yok']].map(([v,l])=>`<button data-set="equip" data-v="${v}" aria-pressed="${p.equip===v}">${l}</button>`).join('')}</div></div>
  </div></div>

  <div class="blk"><h3>Sabit haftalık programım</h3>
    <p class="small mute" style="margin:-4px 0 10px">Her hafta tekrarlanan meşgul ve maç günlerin. Dokundukça değişir: Müsait → Meşgul → Maç.</p>
    <div class="wkdays" style="max-width:640px">${[0,1,2,3,4,5,6].map(k=>{ const r=p.recurring||{}, s=(r.match||[]).includes(k)?'match':(r.busy||[]).includes(k)?'busy':'free'; return `<button class="wkd ${DSTATE[s][1]}" data-recday="${k}"><span>${DAYS_S[k]}</span><b>${DSTATE[s][0]}</b></button>`; }).join('')}</div></div>

  <div class="blk"><h3>Ağırlıklarım</h3>
    <p class="small mute" style="margin:-4px 0 10px">Son zamanlarda yaptığın bir seti gir (ör. squat 60 kg × 5 tekrar). Programdaki tüm kilolar buna göre hesaplanır. Boş bırakırsan vücut ağırlığın ve seviyene göre tahmin edilir.</p>
    <div class="pf">${LIFTS.map(([k,l])=>{ const v=(p.lifts||{})[k]||{}; return `<div><span class="l tiny mute" style="font-weight:700;display:block;margin-bottom:5px">${l}</span><div class="lifts3"><label><input id="pl_${k}_w" type="number" inputmode="decimal" min="0" max="400" value="${esc(v.w||'')}"><span>kg</span></label><label><input id="pl_${k}_s" type="number" inputmode="numeric" min="1" max="10" value="${esc(v.s||'')}"><span>set</span></label><label><input id="pl_${k}_r" type="number" inputmode="numeric" min="1" max="20" value="${esc(v.r||'')}"><span>tekrar</span></label></div></div>`; }).join('')}</div></div>

  <div class="blk"><h3>Hedef</h3><div class="pf">
    <label><span class="l">Hedefin</span><input id="pf_goal" type="text" placeholder="örn. 10K’yı 48 dk altında koşmak" value="${esc(p.goalText)}"></label>
    <label><span class="l">Hedef tarihi (yarış/sezon başı)</span><input id="pf_gdate" type="date" value="${esc(p.goalDate)}"></label>
  </div></div>

  <div class="blk"><h3>Vücut ve nabız</h3><div class="pf">
    <label><span class="l">Yaş</span><input id="pf_age" type="number" inputmode="numeric" min="13" max="90" value="${esc(p.age)}"></label>
    <label><span class="l">Cinsiyet</span><select id="pf_sex">${opt('e',p.sex,'Erkek')}${opt('k',p.sex,'Kadın')}</select></label>
    <label><span class="l">Kilo (kg)</span><input id="pf_w" type="number" inputmode="decimal" min="30" max="200" value="${esc(p.weight)}"></label>
    <label><span class="l">Ölçülmüş maks nabız (biliyorsan)</span><input id="pf_max" type="number" inputmode="numeric" min="120" max="230" placeholder="yaşa göre tahmin edilir" value="${esc(p.maxHr)}"></label>
    <label><span class="l">Dinlenik nabız (check-in yoksa)</span><input id="pf_rhr" type="number" inputmode="numeric" min="30" max="110" placeholder="opsiyonel" value="${esc(p.rhrManual)}"></label>
  </div></div>

  <details class="more" style="margin-top:22px"><summary>Ağrı ve sağlık (isteğe bağlı)</summary>
  <div class="blk"><h3>Şu an ağrı ya da hassasiyet olan bölgeler</h3>
    <p class="small mute" style="margin:-4px 0 10px">İşaretlediğin bölgeyi yükleyen hareketler daha güvenli alternatiflerle değiştirilir.</p>
    <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:8px">${INJURIES.map(([k,l])=>`<label class="ck"><input type="checkbox" data-inj="${k}" ${p.injuries.includes(k)?'checked':''}>${esc(l)}</label>`).join('')}</div></div>

  <div class="blk"><h3>Sağlık ön kontrolü</h3>
    <p class="small mute" style="margin:-4px 0 10px">Bunlardan biri varsa egzersize başlamadan önce doktora görün.</p>
    <div class="grid" style="gap:8px">${RED_FLAGS.map((t,i)=>`<label class="ck"><input type="checkbox" data-rf="${i}" ${p.redflags.includes(i)?'checked':''}>${esc(t)}</label>`).join('')}</div></div>
  </details>

  <div class="blk"><h3>Hesap ve verilerim</h3>${accountHTML()}
    ${Store.get('aiConsent',false)?`<div class="row" style="margin-top:12px;justify-content:space-between"><span class="small">AI koç izni verildi</span><button class="btn sm" data-act="aiRevoke">İzni geri al</button></div>`:''}
    ${Cloud.user&&Cloud.user.admin?`<div class="row" style="margin-top:12px;justify-content:space-between"><span class="small">Yönetici: AI kullanım ve maliyet raporu</span><button class="btn sm" data-act="aiUsage">Raporu göster</button></div><div id="aiUsageBox"></div>`:''}</div>
  <div class="row" style="margin-top:18px"><button class="btn gold" data-go="plan">Planımı gör</button><button class="btn" data-act="obAgain">Kurulumu baştan yap</button><button class="btn" data-act="wipe">Bu cihazdaki verileri sil</button></div>`;
}
function readProfile(){
  const g=id=>$(id)?$(id).value:undefined;
  profile.goalText=g('pf_goal')??profile.goalText; profile.goalDate=g('pf_gdate')??profile.goalDate;
  profile.age=g('pf_age')??profile.age; profile.sex=g('pf_sex')??profile.sex; profile.weight=g('pf_w')??profile.weight;
  profile.maxHr=g('pf_max')??profile.maxHr; profile.rhrManual=g('pf_rhr')??profile.rhrManual;
  document.querySelectorAll('[data-ans]').forEach(el=>profile.ans[el.dataset.ans]=el.value);
  profile.injuries=[...document.querySelectorAll('[data-inj]:checked')].map(el=>el.dataset.inj);
  profile.lifts = profile.lifts||{}; LIFTS.forEach(([k])=>{ if($('pl_'+k+'_w')) profile.lifts[k]={w:$('pl_'+k+'_w').value, s:$('pl_'+k+'_s').value, r:$('pl_'+k+'_r').value}; });
  profile.redflags=[...document.querySelectorAll('[data-rf]:checked')].map(el=>+el.dataset.rf);
}
function saveProfile(rerender){
  if(tab==='profile') readProfile();
  profile.saved=true; Store.set('profile',profile);
  if(rerender) renderProfile(); else if($('saved')) $('saved').classList.remove('hidden');
  renderToday(); renderPlan();
}

function accountHTML(){
  const planTxt={free:'Ücretsiz',pro:'Pro',coach:'Antrenör'};
  if(!Cloud.enabled) return `<div class="card"><p class="small" style="margin:0">Bu önizlemede veriler yalnızca bu tarayıcıda saklanır. Uygulama kendi alan adında yayınlandığında burada hesap açıp verilerini telefon ve bilgisayar arasında senkronlayabilirsin.</p></div>`;
  if(!Cloud.user) return `<div class="card" style="max-width:520px">
    <p class="small mute" style="margin:0 0 12px">Hesap açarsan profilin, check-in geçmişin ve test sonuçların tüm cihazlarında senkron olur. Videolar hiçbir zaman sunucuya gönderilmez.</p>
    <div class="grid" style="gap:10px">
      <label><span class="l">E-posta</span><input id="ac_email" type="email" autocomplete="username" inputmode="email"></label>
      <label><span class="l">Şifre (en az 8 karakter)</span><input id="ac_pw" type="password" autocomplete="current-password"></label>
      <label class="ck"><input id="ac_consent" type="checkbox"><span><button type="button" class="tiny" style="color:var(--gold);text-decoration:underline;padding:0" data-act="kvkk">Aydınlatma metnini</button> okudum; sağlık ve antrenman verilerimin hesabımda saklanmasına açık rıza veriyorum (yalnızca kayıt için).</span></label>
      <div class="row"><button class="btn gold" data-act="acLogin">Giriş yap</button><button class="btn" data-act="acRegister">Hesap oluştur</button></div>
      <div id="acMsg" class="small risk"></div>
    </div></div>`;
  const q=Cloud.user.quota||{};
  return `<div class="card" style="max-width:620px">
    <div class="row" style="justify-content:space-between"><div><div class="tiny mute">Hesap</div><b>${esc(Cloud.user.email)}</b></div><span class="pill" style="color:var(--gold)">${planTxt[Cloud.user.plan]||esc(Cloud.user.plan)}</span></div>
    ${Cloud.user.plan==='free'?`<button class="btn sm gold" style="margin-top:12px" data-act="pro">Pro'ya geç · ${PRICE.trial} gün ücretsiz</button>`:''}
    ${q.limit?`<p class="small" style="margin:12px 0 0">Bu ay kaydedilen analiz: <b>${q.used}/${q.limit}</b>. Pro ile sınırsız analiz geçmişi.</p>`:''}
    <p class="tiny mute" style="margin:8px 0 0">Veriler otomatik senkronlanıyor${Cloud.lastError?` · <span class="risk">Son hata: ${esc(Cloud.lastError)}</span>`:''}.</p>
    <div class="row" style="margin-top:14px"><a class="btn sm" href="/api/export" download>Verilerimi indir (JSON)</a><button class="btn sm" data-act="acLogout">Çıkış yap</button><button class="btn sm" data-act="acDelete" style="color:var(--risk)">Hesabı sil</button></div></div>`;
}
function toast(msg){
  let t=$('toast'); if(!t){ t=document.createElement('div'); t.id='toast'; t.style.cssText='position:fixed;left:50%;transform:translateX(-50%);bottom:calc(var(--sb) + 90px);z-index:70;max-width:min(560px,92vw);background:#161821;border:1px solid rgba(225,10,35,.4);border-radius:14px;padding:12px 16px;font-size:14px;box-shadow:0 10px 30px rgba(0,0,0,.5)'; document.body.appendChild(t); }
  t.textContent=msg; t.classList.remove('hidden'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.add('hidden'),5000);
}
window.onCloudError = e => { toast(e.status===402 ? e.message+' Bu sonuç yalnızca bu cihazda kaldı.' : 'Senkron hatası: '+e.message); if(tab==='profile') renderProfile(); };
function reloadState(){
  profile = {...DEFAULT_PROFILE, ...Store.get('profile',{})}; profile.ans=profile.ans||{};
  hist = Store.get('checkins',[]); analyses = Store.get('analyses',[]); flags = Store.get('flags',{});
}
async function acAuth(kind){
  const email=$('ac_email').value, pw=$('ac_pw').value, consent=$('ac_consent').checked;
  if(kind==='register' && !consent){ $('acMsg').textContent='Hesap oluşturmak için onay kutusunu işaretle.'; return; }
  $('acMsg').textContent='';
  try{ await Cloud.auth(kind, email, pw, consent); reloadState(); await Wear.load(); autofillFromWear(); renderAllTabs(); go('profile'); toast(kind==='register'?'Hesabın oluşturuldu, verilerin senkronlanıyor.':'Giriş yapıldı.'); }
  catch(e){ $('acMsg').textContent = e.message; }
}

/* ---------- FORM TESTİ ---------- */
/* İlk 7 gün: tanıma (kalibrasyon) haftası */
function calibDay(){ const sd=profile.startDate; if(!sd || sd==='2000-01-01' || sd>TODAY) return sd>TODAY?0:null;
  const n=Math.round((new Date(TODAY+'T12:00')-new Date(sd+'T12:00'))/864e5)+1; return n>=1&&n<=7?n:null; }
const ACT_TYPES=[['X_EASY','Kolay koşu ya da kolay antrenman','Konuşabildiğin tempoda koşu, yürüyüş, bisiklet'],['X_HARD','Zorlu koşu','Interval, eşik, yarış ya da uzun koşu'],['X_STR','Ağır kuvvet','Deadlift, squat gibi ağır setler']];
let ACT=null;
function openActual(d){ ACT={d, sid:null, min:''}; paintActual(); $('dlg').classList.remove('hidden'); }
function paintActual(){
  $('dlgBox').innerHTML=`<h3 style="font-size:20px;font-weight:850;margin:0 0 4px">${DAYS[ACT.d]} ne yaptın?</h3><p class="small mute" style="margin:0 0 12px">Plan, gerçekte yaptığın antrenmana göre yeniden kurulur: ağır bir günün ertesine zorlu antrenman konmaz.</p>
    <div class="grid" style="gap:8px">${ACT_TYPES.map(([k,b,t])=>`<button class="opt" data-actt="${k}" aria-pressed="${ACT.sid===k}" style="${ACT.sid===k?'border-color:var(--gold);background:rgba(225,10,35,.05)':''}"><div><b>${b}</b><span>${t}</span></div></button>`).join('')}</div>
    <label class="tiny mute" style="display:block;margin-top:12px;font-weight:700">Süre (dakika, isteğe bağlı)<input id="act_min" inputmode="numeric" value="${esc(ACT.min)}" style="margin-top:4px"></label>
    <div class="row" style="gap:8px;margin-top:14px"><button class="btn gold" data-act="actSave" ${ACT.sid?'':'disabled'}>Kaydet</button>${(weekState().actual||{})[ACT.d]?'<button class="btn" data-act="actClear">Kaydı sil</button>':''}<button class="btn" data-act="dlgClose">Vazgeç</button></div>`;
}
function saveActual(){
  const w=weekState(), d=ACT.d; w.actual={...(w.actual||{}), [d]:ACT.sid};
  w.missed=(w.missed||[]).filter(x=>x!==d); w.done=[...new Set([...(w.done||[]), d])];
  saveWeek(w);
  const min=parseInt(($('act_min')||{}).value)||null, date=addDays(weekKey(), d), nm=ACT_TYPES.find(x=>x[0]===ACT.sid)[1];
  if(min){ const list=Store.get('sessions',[]); list.unshift({date, start:new Date().toISOString(), name:nm, minutes:min, source:'manual'}); Store.set('sessions', list.slice(0,1000)); }
  $('dlg').classList.add('hidden'); renderPlan(); renderToday(); toast('Kaydedildi. Plan buna göre yeniden kuruldu.');
}
function preWeekHTML(P){
  const pre=P.week.filter(s=>s.pre||s.ext); if(!pre.length) return '';
  const span = pre.length===1 ? DAYS[pre[0].d] : `${DAYS[pre[0].d]} – ${DAYS[pre[pre.length-1].d]}`;
  return `<details class="more prewk" style="margin:0 0 12px"><summary>${span}: program başlamadan önce${pre.some(s=>s.ext)?' · kayıt var':''}</summary>
    <p class="tiny mute" style="margin:8px 0 6px">Bu günlerde ağır bir antrenman yaptıysan işaretle; plan, ertesi güne zorlu antrenman koymaz.</p>
    ${pre.map(s=>`<div class="day pre"><b>${DAYS[s.d]}</b>${s.ext?`<span>${esc(s.name)} <button class="lnk" data-act="actOpen" data-d="${s.d}">düzenle</button></span>`:`<button class="lnk" data-act="actOpen" data-d="${s.d}">Bu gün antrenman yaptım</button>`}</div>`).join('')}</details>`;
}
function firstWeekHTML(P){
  const pre=P.week.filter(s=>s.pre).length; if(!pre) return '';
  const n=P.week.filter(s=>!s.pre&&!s.rest&&!s.busy).length;
  return `<div class="banner info" style="margin-bottom:12px"><b>İlk haftan</b><p class="small" style="margin:4px 0 0">Programa ${DAYS[pre]} başladın. Bu hafta kalan ${7-pre} günde <b>${n} antrenman</b> var; yeni başlayan haftayı sıkıştırmamak için böyle. Tam program, haftada <b>${profile.days} gün</b>, önümüzdeki pazartesi başlıyor. Programdan önceki günlerde ağır bir antrenman yaptıysan o güne dokunup işaretle; plan ertesi güne zorlu antrenman koymaz.</p></div>`;
}
function nextWeekHTML(){
  let N; try{ N=nextWeekPlan(); }catch(e){ return ''; }
  return `<details class="more nextw" style="margin:4px 0 14px" ${P_PRE()||dowIdx()===6?'open':''}><summary>Gelecek hafta (önizleme)</summary>
    <div class="nwl">${N.week.map(s=>s.rest||s.busy?`<div class="r"><b>${DAYS[s.d]}</b><span>${s.busy?'Meşgul gün':'Dinlenme'}</span></div>`:`<details class="nwd"><summary><b>${DAYS[s.d]}</b><span>${esc(s.name)}</span></summary><div class="nwb">${previewHTML(s,true)}</div></details>`).join('')}</div>
    <p class="tiny mute" style="margin:8px 0 0">Ayrıntısını görmek için güne dokun. Kesin plan pazartesi, o haftanın check-in ve antrenman verilerine göre kurulur.</p></details>`;
}
function P_PRE(){ try{ return plan().week.some(s=>s.pre); }catch(e){ return false; } }
function needsLevel(){
  if(branch().id!=='running' || profile.zt) return false;
  const a=profile.ans||{}; return !(parseTime(a.tc) || parseTime(a.t5));
}
function levelGateHTML(home){
  const h=new Date().getHours(), gr=h<11?'Günaydın':h<18?'İyi günler':'İyi akşamlar', nm=(profile.name||'').trim().split(' ')[0];
  const head = home ? hero({id:'running', kick:`${DAYS[dowIdx()]}, ${new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long'})}`, title:gr+(nm?`, ${esc(nm)}`:'')+'.', text:'Planını kurmadan önce seviyeni bilmemiz gerekiyor. Tahminle plan yapmıyoruz: ya kısa bir test yap ya da yakın zamanda koştuğun bir sürenin bilgisini gir.'})
    : hero({id:'running', kick:'Koşu', title:'Planın hazırlanmayı bekliyor', text:'Antrenman tempoların seviyene göre hesaplanır. Önce seviye testini yap ya da son koşu süreni gir; plan hemen oluşur.'});
  const a=profile.ans||{};
  return head + ztCard() + `<div class="card lvl"><h2 style="margin:0 0 4px">Son koşu sürem var</h2>
    <p class="small mute" style="margin:0 0 12px">Son 2 ay içinde bir yarışta ya da antrenmanda tüm gücünle koştuğun bir mesafe ve süre. Bilmiyorsan teste başla; daha doğru sonuç verir.</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
      <label><span class="tiny mute" style="display:block;font-weight:700;margin-bottom:4px">Mesafe</span><select id="rt_dist">${[['5','5 km'],['10','10 km'],['21.1','Yarı maraton'],['42.2','Maraton']].map(([k,l])=>`<option value="${k}" ${k===(a.dist||'5')?'selected':''}>${l}</option>`).join('')}</select></label>
      <label><span class="tiny mute" style="display:block;font-weight:700;margin-bottom:4px">Süre</span><input id="rt_time" data-time inputmode="numeric" placeholder="örn. 28:30"></label>
    </div>
    <button class="btn" style="margin-top:12px" data-act="recentSave">Bu süreyle planımı kur</button>
    <p class="tiny mute" style="margin:8px 0 0">Sonra seviye testini yaptığında tempoların ve nabız bölgelerin teste göre güncellenir.</p></div>`;
}
function calibHTML(){ const n=calibDay(); if(n==null) return '';
  return `<div class="banner info calib" style="margin-bottom:12px"><b>Tanıma haftası${n?` · ${n}. gün`:''}</b><p class="small" style="margin:4px 0 0">İlk hafta seni tanıyoruz. Her antrenmandan sonra ağırlıkları, koşu süreni ve nasıl hissettiğini kaydet; sonraki haftaların planı bu verilere göre ayarlanır.</p></div>`; }
function evidenceHTML(bid){
  const ks=BRANCH_EVIDENCE[bid]||[];
  return `<div class="card" style="margin-top:16px"><div class="row" style="gap:12px;align-items:flex-start"><span class="bpd" style="background:#12A1501f;color:#12A150"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS.evidence}</svg></span>
    <div style="flex:1"><h3 style="font-size:17px;margin:0">Bilimsel dayanak</h3><p class="small" style="margin:4px 0 0">${esc(EVIDENCE_NOTE)}</p></div></div>
    ${ks.length?`<details style="margin-top:10px"><summary style="cursor:pointer;font-weight:700;color:var(--ink)">Kaynak çalışmalar (${ks.length})</summary><ul style="margin:10px 0 0;padding-left:18px">${ks.map(k=>{ const e=EVIDENCE_SRC[k]; return `<li style="margin:8px 0"><span>${esc(e[0])}</span><br><span class="tiny mute">${esc(e[1])}</span></li>`; }).join('')}</ul></details>`:''}</div>`;
}
function renderBody(){
  $('tab-body').innerHTML = hero({id:'strength', kick:'Kamera + mezura · cihazında', title:'Vücut ve beslenme', text:'Yağ oranını tahmin eder, planındaki antrenmana ve adım sayına göre günlük kalori ve makro hedefini hesaplar.'}) + BD.html();
}

/* Soldan açılan menü: ek araçlar */
const DRAWER = [
  ['Analiz', [
    ['lc','Canlı sesli koç','Kamera karşısında tekrar sayar, formu düzeltir','<path d="M4 9v6M8 6v12M12 9v6M16 4v16M20 9v6"/>'],
    ['t:run','Koşu adımı analizi','Arkadan: ayak içe basıyor mu, kadans','<path d="M13 4a2 2 0 1 0 0 .1M7 21l3-6 3 2v4M10 15l1-5 4 2 3-1M8 9l3-1"/>',1],
    ['t:jump','Sıçrama ve iniş','Sıçrama yüksekliği (cm), inişte diz ve ayak','<path d="M4 20h16M8 16c2-8 6-8 8 0"/><path d="M12 4v4M10 6l2-2 2 2"/>'],
    ['t:sls','Tek bacak squat','Kalça ve diz kontrolü','<path d="M12 3v7l-3 5v6M12 10l4 3h3"/>'],
    ['t:posture','Duruş analizi','Fotoğraftan omuz, kalça, baş pozisyonu','<path d="M12 3v18M8 7h8M9 21h6"/>'],
    ['hist','Geçmiş testler','Ölçümlerinin gelişimi','<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2"/>']]],
  ['Antrenman', [
    ['a:grOpen','Koşuyu kaydet (GPS)','Saatin yoksa telefonla mesafe ve tempo','<circle cx="12" cy="10" r="3"/><path d="M12 21s-7-6.5-7-11a7 7 0 0 1 14 0c0 4.5-7 11-7 11z"/>'],
    ['a:ztOpen','VO₂max ve eşik testi','Seviye testi: bantta tahmini VO₂max, tempo ve nabız bölgelerin','<path d="M3 20h18M5 16l4-4 3 3 7-8"/>'],
    ['a:gpStart','Rehberli antrenman','Bugünün seansı adım adım, dinlenme sayacıyla','<path d="M6 4l14 8-14 8z"/>'],
    ['a:qcStart','Hızlı check-in','Uyku, ağrı, enerji: 20 saniye','<path d="M5 12l4 4 10-10"/>'],
    ['week','Bu haftayı düzenle','Maç, meşgul ve boş günler','<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>'],
    ['a:fileImport','Antrenman dosyası yükle','Strava/Garmin GPX veya TCX','<path d="M12 15V3M7 8l5-5 5 5M5 21h14"/>']]],
  ['Bağlantılar', [
    ['a:pro','FormCoach Pro','Sınırsız analiz, düzeltici program, Koça sor','<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',1],
    ['races','Yaklaşan yarışlar','Yarış seç, program ona göre evrelere bölünsün','<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>'],
    ['guide','Koşu rehberi','Hedefin gerçekçi mi, sık hatalar, beslenme','<path d="M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2z"/><path d="M8 7h7M8 11h7"/>',1],
    ['voice','Koç sesi','Kendi sesinle kaydet, cihaz sesini seç','<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',1],
    ['a:wearSheet','Saat bağla','Garmin, Apple Watch, nabız bandı','<rect x="7" y="6" width="10" height="12" rx="3"/><path d="M9 6l1-3h4l1 3M9 18l1 3h4l1-3"/>'],
    ['priv','Gizlilik ve yasal metinler','Gizlilik, KVKK, kullanım şartları, abonelik, hesap silme','<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>']]]
];
const DRAWER_IC={races:'plan',lc:'live-coach','t:run':'run-analysis','t:jump':'jump','t:sls':'strength','t:posture':'evidence',hist:'history',week:'plan','a:pro':'pro',guide:'guide',voice:'voice',priv:'evidence'};
function drawerHTML(){
  return `<div class="dhead"><b>Tüm araçlar</b><button class="dx" data-act="drawerClose" aria-label="Menüyü kapat"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>`+
    DRAWER.map(([g,items])=>`<h6>${g}</h6>`+items.map(([k,t,sub,ic,nw])=>`<button class="di" data-dm="${k}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[DRAWER_IC[k]]||ic}</svg><div><span>${t}</span><small>${sub}</small></div>${nw?'<em class="new">Yeni</em>':''}</button>`).join('')).join('') + `<p class="tiny mute" style="padding:14px 16px 24px;margin:0">Sürüm: ${(document.querySelector('meta[name=build]')||{}).content||'geliştirme'}</p>`;
}
function rowIc(k){ return ({lc:'satir-canli-koc','t:run':'satir-adim-analizi','t:jump':'satir-sicrama','t:sls':'satir-tek-bacak','t:posture':'satir-durus',hist:'satir-gecmis','a:grOpen':'satir-gps','a:gpStart':'satir-rehberli','a:qcStart':'satir-checkin',week:'satir-hafta','a:fileImport':'satir-dosya','a:pro':'satir-pro',races:'satir-yarislar',guide:'satir-rehber',voice:'satir-koc-sesi','a:wearSheet':'satir-saat',priv:'satir-yasal'})[k]||null; }
function renderMenu(){
  const el=$('tab-menu'); if(!el) return;
  const nm=(profile.name||'Sporcu').trim(), ini=nm.split(/\s+/).map(w=>w[0]).slice(0,2).join('').toLocaleUpperCase('tr-TR');
  const lv={beg:'Yeni başlayan',int:'Orta seviye',adv:'İleri seviye'}[profile.level]||'';
  const ic=(k,fb)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[DRAWER_IC[k]]||fb||''}</svg>`;
  const tiles=[['acts','Antrenmanlarım','Koşular ve testler','<path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/>'],
    ['an','3D analiz','Kamerayla form','<circle cx="12" cy="5" r="2"/><path d="M12 7v6l-4 7M12 13l4 7M7 10h10"/>'],
    ['a:ztOpen','VO₂max testi','Tempo ve nabız','<path d="M3 20h18M5 16l4-4 3 3 7-8"/>'],
    ['races','Yarışlar','Hedef yarış seç','<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>']];
  const skip=new Set(['races','a:ztOpen','a:grOpen']);
  el.innerHTML = `<div class="mhead"><button class="mprof" data-dm="prof"><span class="mav">${esc(ini)}</span><span class="mpt"><b>${esc(nm)}</b><small>${esc([branch().name,lv].filter(Boolean).join(', '))}</small></span><span class="mch">Profil</span></button></div>
    <div class="mtiles">${tiles.map(([k,t,s,i])=>`<button class="mtile" data-dm="${k}"><span class="mti">${({acts:'menu-antrenmanlarim',an:'menu-3d-analiz','a:ztOpen':'menu-seviye-testi',races:'menu-yarislar'})[k]?`<img src="${V4(({acts:'menu-antrenmanlarim',an:'menu-3d-analiz','a:ztOpen':'menu-seviye-testi',races:'menu-yarislar'})[k])}" alt="">`:ic(k,i)}</span><b>${t}</b><small>${s}</small></button>`).join('')}</div>`+
    DRAWER.map(([g,items])=>{ const it=items.filter(x=>!skip.has(x[0])); return it.length?`<h2 class="mgh">${g}</h2><div class="mgroup">${it.map(([k,t,sub,i,nw])=>`<button class="mrow" data-dm="${k}"><span class="mri">${rowIc(k)?`<img src="${V4(rowIc(k))}" alt="" loading="lazy">`:ic(k,i)}</span><span class="mrt"><b>${t}</b><small>${sub}</small></span>${nw?'<em class="new">Yeni</em>':''}<svg class="mchev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg></button>`).join('')}</div>`:''; }).join('')+
    `<p class="mver">Sürüm: ${esc((document.querySelector('meta[name=build]')||{}).content||'geliştirme')}</p>`;
}
function drawer(open){
  const d=$('drawer'), bg=$('drawerBg'); if(!d) return;
  if(open && !d.innerHTML) d.innerHTML=drawerHTML();
  d.classList.toggle('open',!!open); bg.classList.toggle('hidden',!open); d.setAttribute('aria-hidden', open?'false':'true');
  document.querySelectorAll('[data-act=drawerOpen]').forEach(b=>b.setAttribute('aria-expanded', open?'true':'false'));
  if(open) setTimeout(()=>{ const f=d.querySelector('.di'); f&&f.focus({preventScroll:true}); },60);
}
function drawerGo(k){
  drawer(false);
  const scrollTo = sel => setTimeout(()=>{ const el=document.querySelector(sel); el&&el.scrollIntoView({behavior:'smooth',block:'start'}); },80);
  if(k.startsWith('a:')){ const b=document.createElement('button'); b.dataset.act=k.slice(2); b.style.display='none'; document.body.appendChild(b); b.click(); b.remove(); return; }
  if(k.startsWith('t:')){ go('analyze'); A.stopLive(); A.mode='pick'; A.test=k.slice(2); A.view=Object.keys(TESTS[A.test].views)[0]; A.render(); return scrollTo('#tab-analyze .tests'); }
  if(k==='body'){ renderBody(); return go('body'); }
  if(k==='voice'){ Voice.init(); renderVoice(); return go('voice'); }
  if(k==='guide'){ renderGuide(); return go('guide'); }
  if(k==='races'){ renderRaces(); return go('races'); }
  if(k==='lc'){ go('analyze'); A.mode='auto'; LC.ex='auto'; A.render(); return scrollTo('.lccard'); }
  if(k==='hist'){ go('analyze'); return setTimeout(()=>window.scrollTo({top:document.body.scrollHeight,behavior:'smooth'}),80); }
  if(k==='week'){ go('plan'); return setTimeout(()=>{ const d=document.querySelector('#tab-plan details.more'); if(d){ d.open=true; d.scrollIntoView({behavior:'smooth',block:'start'}); } },80); }
  if(k==='priv'){ location.href='yasal/index.html'; }
  if(k==='prof'){ renderProfile&&renderProfile(); return go('profile'); }
  if(k==='an'){ return go('analyze'); }
  if(k==='acts'){ ACTS.sel=null; renderActs(); return go('acts'); }
}

/* Ses stüdyosu: koç cümlelerini kendi sesinle kaydet. Klipler cihazda kalır; "Kayıtları indir" ile tek dosya (.zip) alınır,
   uygulamaya eklenince herkes bu sesi duyar. */
const VS = {
  rec:null, cur:null, chunks:[],
  html(){
    const all=VOICE_PHRASES.flatMap(g=>g[1]), have=all.filter(t=>Voice.clips[vhash(t)]).length;
    const vs=(Voice.voices||[]);
    return `<div class="card"><div class="row" style="justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap"><h3 style="font-size:18px;margin:0">Koç sesi</h3><span class="pill">${have}/${all.length} kayıtlı</span></div>
      <p class="small mute" style="margin:6px 0 10px">Cümleleri kendi sesinle kaydet: canlı koç robot sesi yerine gerçek bir antrenör sesiyle konuşur. Kayıtlar telefonunda kalır. Bitince "Kayıtları indir" ile dosyayı al; uygulamaya eklendiğinde tüm kullanıcılar bu sesi duyar.</p>
      <label class="row" style="gap:10px;align-items:center;margin:6px 0"><input type="checkbox" id="vsUse" ${Voice.useClips?'checked':''} style="width:22px;height:22px"> <span>Kayıtlı sesi kullan (yoksa cihaz sesi)</span></label>
      <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px">
        <label style="flex:1;min-width:200px"><span class="tiny mute" style="display:block;margin-bottom:4px">Cihaz sesi (kayıt olmayan cümleler için)</span>
          <select id="vsVoice">${vs.length?vs.map(v=>`<option value="${esc(v.name)}" ${Voice.voice&&Voice.voice.name===v.name?'selected':''}>${esc(v.name)}</option>`).join(''):'<option>Türkçe ses bulunamadı</option>'}</select></label>
        <label style="width:140px"><span class="tiny mute" style="display:block;margin-bottom:4px">Hız</span><select id="vsRate">${[0.9,0.95,1,1.05,1.1].map(r=>`<option value="${r}" ${Voice.rate==r?'selected':''}>${r===1?'Normal':r}</option>`).join('')}</select></label>
      </div>
      <p class="tiny mute" style="margin:8px 0 0">iPhone'da daha doğal cihaz sesi için: Ayarlar › Erişilebilirlik › Seslendirilen İçerik › Sesler › Türkçe › "Yelda (Gelişmiş)" indir.</p>
      <div class="row" style="gap:8px;margin-top:12px"><button class="btn" data-act="vsTest">Örnek dinle</button><button class="btn gold" data-act="vsZip" ${have?'':'disabled'}>Kayıtları indir</button></div>
    </div>
    ${VOICE_PHRASES.map(([g,list])=>`<div class="card" style="margin-top:12px"><h3 style="font-size:16px;margin:0 0 8px">${esc(g)}</h3>${list.map(t=>{ const id=vhash(t), has=!!Voice.clips[id], on=this.cur===id;
      return `<div class="row" style="align-items:center;gap:8px;padding:8px 0;border-top:1px solid var(--line)"><span style="flex:1;font-size:15px${has?';font-weight:600':''}">${has?'<span class="ok">✓ </span>':''}${esc(t)}</span>
        <button class="btn sm" data-vsplay="${id}" aria-label="Dinle">▶</button><button class="btn sm ${on?'':'gold'}" data-vsrec="${id}" style="${on?'background:var(--risk);color:#fff;border-color:var(--risk)':''}">${on?'■ Bitir':(has?'Yeniden':'● Kaydet')}</button>${has?`<button class="btn sm" data-vsdel="${id}" aria-label="Kaydı sil">✕</button>`:''}</div>`; }).join('')}</div>`).join('')}`;
  },
  textOf(id){ for(const [,l] of VOICE_PHRASES) for(const t of l) if(vhash(t)===id) return t; return ''; },
  async toggle(id){
    if(this.rec && this.cur===id){ this.rec.stop(); return; }
    if(this.rec){ try{ this.rec.stop(); }catch(e){} }
    try{
      this.stream = this.stream || await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});
      const mime=['audio/mp4','audio/webm;codecs=opus','audio/webm'].find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(m))||'';
      const mr=new MediaRecorder(this.stream, mime?{mimeType:mime}:undefined); this.chunks=[]; this.cur=id; this.rec=mr;
      mr.ondataavailable=e=>{ if(e.data&&e.data.size) this.chunks.push(e.data); };
      mr.onstop=async()=>{ const blob=new Blob(this.chunks,{type:mr.mimeType||mime||'audio/mp4'}); this.rec=null; this.cur=null;
        if(blob.size>800){ await VoiceDB.put({id, text:this.textOf(id), blob, type:blob.type, at:Date.now()}); Voice.clips[id]=URL.createObjectURL(blob); Voice.say(this.textOf(id),{key:'vs'+Date.now(),prio:5,cool:0}); }
        renderVoice(); };
      mr.start(); renderVoice();
    }catch(e){ toast('Mikrofon açılamadı. Tarayıcıda mikrofon izni ver.'); }
  },
  async zip(){
    const all=await VoiceDB.all(); if(!all.length) return toast('Henüz kayıt yok.');
    const files=[], man={};
    for(const c of all){ const ext=/mp4|aac|m4a/.test(c.type)?'m4a':'webm'; const name=c.id+'.'+ext; man[c.id]=name; files.push([name,new Uint8Array(await c.blob.arrayBuffer())]); }
    const txt=all.map(c=>`${c.id}\t${c.text||''}`).join('\n');
    files.push(['manifest.json', new TextEncoder().encode(JSON.stringify(man,null,1))], ['cumleler.txt', new TextEncoder().encode(txt)]);
    const blob=makeZip(files), a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='formcoach-koc-sesi.zip'; document.body.appendChild(a); a.click(); a.remove();
    toast('Dosya indirildi. Bana gönder, uygulamaya ekleyeyim.');
  }
};
/* Sıkıştırmasız (store) ZIP üretici */
function makeZip(files){
  const T=new Uint32Array(256).map((_,n)=>{ let c=n; for(let k=0;k<8;k++) c=c&1?0xEDB88320^(c>>>1):c>>>1; return c>>>0; });
  const crc=b=>{ let c=0xFFFFFFFF; for(let i=0;i<b.length;i++) c=T[(c^b[i])&255]^(c>>>8); return (c^0xFFFFFFFF)>>>0; };
  const parts=[], cen=[]; let off=0;
  const u16=v=>[v&255,(v>>8)&255], u32=v=>[v&255,(v>>8)&255,(v>>16)&255,(v>>>24)&255];
  files.forEach(([name,data])=>{ const nm=new TextEncoder().encode(name), c=crc(data);
    const lh=new Uint8Array([...u32(0x04034b50),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0),...u32(c),...u32(data.length),...u32(data.length),...u16(nm.length),...u16(0)]);
    parts.push(lh,nm,data);
    cen.push(new Uint8Array([...u32(0x02014b50),...u16(20),...u16(20),...u16(0x0800),...u16(0),...u16(0),...u16(0),...u32(c),...u32(data.length),...u32(data.length),...u16(nm.length),...u16(0),...u16(0),...u16(0),...u16(0),...u32(0),...u32(off)]), nm);
    off+=lh.length+nm.length+data.length; });
  const cs=cen.reduce((a,b)=>a+b.length,0);
  const end=new Uint8Array([...u32(0x06054b50),...u16(0),...u16(0),...u16(files.length),...u16(files.length),...u32(cs),...u32(off),...u16(0)]);
  return new Blob([...parts,...cen,end],{type:'application/zip'});
}
function renderVoice(){
  const el=$('tab-voice'); if(!el) return;
  el.innerHTML = hero({id:'strength', kick:'Ayarlar · canlı sesli koç', title:'Koç sesi', text:'Kendi sesinle kaydet ya da cihazın en doğal Türkçe sesini seç.'}) + VS.html();
  const u=$('vsUse'); u&&u.addEventListener('change',()=>{ Voice.useClips=u.checked; Voice.savePref({useClips:u.checked}); });
  const v=$('vsVoice'); v&&v.addEventListener('change',()=>{ const x=(Voice.voices||[]).find(z=>z.name===v.value); if(x){ Voice.voice=x; Voice.prefName=x.name; Voice.savePref({name:x.name}); } });
  const r=$('vsRate'); r&&r.addEventListener('change',()=>{ Voice.rate=+r.value; Voice.savePref({rate:+r.value}); });
}

/* Vücut analizi ve beslenme kartı */
const BD = {
  shots:{front:null, side:null}, busy:false,
  b(){ return {height:profile.height||'', steps:7000, goal:'keep', ...(profile.body||{})}; },
  html(){
    const b=this.b(), k=profile.sex==='k', r=b.result, sh=this.shots;
    const inp=(id,l,v,ph,ex='')=>`<label><span class="tiny mute" style="display:block;margin-bottom:4px">${l}</span><input id="${id}" type="number" inputmode="decimal" value="${esc(v??'')}" placeholder="${ph}" ${ex}></label>`;
    const st=v=> sh[v]&&!sh[v].err ? `<span class="ok">✓ alındı</span>` : sh[v]&&sh[v].err ? `<span class="risk">${esc(sh[v].err)}</span>` : '<span class="mute">yok</span>';
    return `<div class="card" id="bdCard">
      <div class="row" style="justify-content:space-between;align-items:flex-start"><div><h3 style="font-size:18px;font-weight:700">Ölçüler ve hedef</h3><p class="small mute" style="margin:4px 0 0">Mezura ölçüsü varsa en doğru sonuç onunla çıkar; yoksa aşağıdan kamerayla tara.</p></div></div>
      <div class="bdg" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin-top:14px">
        ${inp('bd_h','Boy (cm)',b.height,'178')}${inp('bd_w','Kilo (kg)',profile.weight,'75')}
        ${inp('bd_waist',k?'Bel, en dar yer (cm)':'Bel, göbek hizası (cm)',b.waist,'isteğe bağlı')}${inp('bd_neck','Boyun, gırtlak altı (cm)',b.neck,'isteğe bağlı')}
        ${k?inp('bd_hip','Kalça, en geniş yer (cm)',b.hip,'isteğe bağlı'):''}${inp('bd_steps','Günlük ortalama adım',b.steps,'7000')}
      </div>
      <div style="margin-top:12px"><span class="tiny mute" style="display:block;margin-bottom:6px">Hedefin</span><div class="row" style="gap:6px">${[['cut','Yağ yakmak'],['keep','Kilomu korumak'],['gain','Kas kazanmak']].map(([v,l])=>`<button class="btn sm" data-act="bdGoal" data-v="${v}" style="${b.goal===v?'background:var(--ink);color:#fff;border-color:var(--ink)':''}">${l}</button>`).join('')}</div></div>
      <details style="margin-top:14px" open><summary style="font-weight:700;cursor:pointer">Kamerayla yağ oranı tahmini (isteğe bağlı)</summary>
        <p class="small" style="margin:10px 0">Dar kıyafet (tayt, dar tişört ya da şort). Telefon dik, bel hizasında, 2–3 m uzakta; sade arka plan, baştan ayağa tüm vücut kadrajda. <b>Önden:</b> kollar yana açık (A duruşu). <b>Yandan:</b> kollar önde çapraz ya da yukarıda. Fotoğraflar cihazdan çıkmaz.</p>
        <button class="btn gold" data-act="bdScan" style="width:100%">Kamerayla otomatik tara</button>
        <p class="tiny mute" style="margin:6px 0 10px">Telefonu karşına koy: önden durduğunda kendiliğinden çeker, sesli komutla yan döndürür, sonucu hesaplar. Ya da fotoğraf yükle:</p>
        <div class="row" style="gap:8px"><button class="btn sm" data-act="bdPhoto" data-v="front">Önden fotoğraf</button><button class="btn sm" data-act="bdPhoto" data-v="side">Yandan fotoğraf</button></div>
        <p class="tiny" style="margin:8px 0 0">Önden: ${st('front')} · Yandan: ${st('side')}</p>
        <input id="bdFile" type="file" accept="image/*" capture="environment" class="hidden">
      </details>
      <div id="bdStatus" class="small mute" style="margin-top:10px"></div>
      <button class="btn gold lg" data-act="bdCalc" style="width:100%;margin-top:12px">${r?'Yeniden hesapla':'Hesapla'}</button>
      <div id="bdOut">${r?this.resultHTML(r):''}</div>
    </div>`;
  },
  resultHTML(r){
    const c=r.comp, n=r.nut, k=profile.sex==='k';
    const m=(t,x)=>`<div style="background:var(--el);border:1px solid var(--line);border-radius:14px;padding:12px"><div class="tiny mute">${t}</div><div style="font-size:22px;font-weight:800">${x.kcal} kcal</div>
      <div class="small" style="margin-top:4px">Protein <b>${x.pro} g</b> · Yağ <b>${x.fat} g</b> · Karbonhidrat <b>${x.carb} g</b></div></div>`;
    const src={mezura:'mezura ölçüsü (Navy formülü)',kamera:'fotoğraf siluetinden çevre tahmini (Navy formülü)','boy-kilo':'boy-kilo (kaba tahmin)'}[c.src]||'';
    return `<div style="margin-top:16px;display:grid;gap:12px">
      ${c.bf!=null?`<div class="row" style="gap:16px;align-items:baseline;flex-wrap:wrap"><div><div class="tiny mute">Tahmini yağ oranı</div><div style="font-size:34px;font-weight:850">%${c.bf.toFixed(1)} <span class="small mute" style="font-weight:500">±${c.err}</span></div></div>
        <div class="small">Aralık: <b>${bfBand(profile.sex,c.bf)}</b><br>Yağsız kütle: <b>${c.lbm?c.lbm.toFixed(1)+' kg':'—'}</b><br><span class="tiny mute">Kaynak: ${src}</span></div></div>`:''}
      ${r.cam?`<div class="tiny mute">Fotoğraftan tahmini çevreler: boyun ${r.cam.neck?r.cam.neck.toFixed(0):'—'} cm · bel ${r.cam.waist?r.cam.waist.toFixed(0):'—'} cm${k?` · kalça ${r.cam.hip?r.cam.hip.toFixed(0):'—'} cm`:''}</div>`:''}
      ${[...c.note, ...(r.camWarn||[])].map(t=>`<div class="banner gold small">${esc(t)}</div>`).join('')}
      ${n?`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px">${m('Antrenman günü ('+n.nTrain+' gün/hafta)',n.train)}${m('Dinlenme günü',n.rest)}</div>
      <div class="small">Günlük harcaman yaklaşık <b>${n.tdee} kcal</b>. ${n.goal==='cut'?`Bu plan haftada yaklaşık <b>${Math.abs(n.kgWeek).toFixed(2)} kg</b> yağ kaybı hedefler.`:n.goal==='gain'?`Bu plan haftada yaklaşık <b>${n.kgWeek.toFixed(2)} kg</b> artış hedefler (kas kazanımı için yavaş artış daha az yağ demektir).`:'Kilonu korumaya göre hesaplandı.'}
        Proteini öğünlere böl: öğün başına ~${n.perMeal} g, günde 3–5 öğün. Su: günde ~${n.water} L, antrenmanda ek.</div>
      ${n.warn.map(t=>`<div class="banner gold small">${esc(t)}</div>`).join('')}
      <p class="tiny mute" style="margin:0">Yöntem: enerji Mifflin-St Jeor ${c.lbm?'(yağ oranı bilindiği için Katch-McArdle)':''}, adım ve planındaki antrenmanlar; protein 1,6–2,2 g/kg, yağ en az 0,8 g/kg, kalan karbonhidrat. 2 haftada bir tartıl ve tekrar ölç: kilo beklenenden farklı gidiyorsa hedefi güncelleriz. Tıbbi bir durum, hamilelik ya da yeme bozukluğu geçmişi varsa diyetisyenle çalış.</p>`:'<div class="small warn">Beslenme hesabı için boy ve kilo gerekli.</div>'}
    </div>`;
  },
  read(){
    const g=id=>$(id)&&$(id).value!==''?+$(id).value:undefined, b={...this.b()};
    ['height','waist','neck','hip','steps'].forEach(k=>{ const v=g('bd_'+(k==='height'?'h':k)); if(v!==undefined) b[k]=v; else if(k!=='height'&&k!=='steps') delete b[k]; });
    const w=g('bd_w'); if(w) profile.weight=w;
    if(b.height) profile.height=b.height;
    return b;
  },
  save(b){ profile.body=b; Store.set('profile',profile); },
  async photo(view, file){
    if(!file || this.busy) return;
    const b=this.read(); if(!(b.height>=120)) return toast('Önce boyunu gir; fotoğraf ölçeği boydan hesaplanır.');
    this.busy=true; const st=t=>{ if($('bdStatus')) $('bdStatus').textContent=t; };
    try{
      st('Analiz modeli hazırlanıyor…'); await Pose3D.init(t=>st(t));
      const url=URL.createObjectURL(file), img=new Image(); img.src=url; await img.decode();
      const W=img.naturalWidth, H=img.naturalHeight, sc=Math.min(1, 1280/Math.max(W,H)), w=Math.round(W*sc), h=Math.round(H*sc);
      const cv=document.createElement('canvas'); cv.width=w; cv.height=h; cv.getContext('2d').drawImage(img,0,0,w,h); URL.revokeObjectURL(url);
      st('Siluet çıkarılıyor…'); const {lm,mask}=await Pose3D.segment(cv,w,h);
      this.shots[view] = !mask ? {err:'Siluet çıkarılamadı; daha aydınlık ve sade arka planla tekrar çek.'} : silhouette(lm,mask,w,h,b.height,view);
      anaUse(); st('');
    }catch(e){ this.shots[view]={err:'Fotoğraf analiz edilemedi: '+(e.message||e)}; st(''); }
    this.busy=false; this.save(b); renderBody(); const c=$('bdCard'); c&&c.scrollIntoView({block:'start'});
  },
  /* Canlı kamera ile otomatik tarama: önden dur → kendiliğinden çeker, yan dön → kendiliğinden çeker, sonuç */
  async scan(){
    const b=this.read(); if(!(b.height>=120)) return toast('Önce boyunu gir; ölçek boydan hesaplanır.');
    this.save(b); Voice.unlock();
    const ov=$('lc'); ov.classList.remove('hidden'); document.body.style.overflow='hidden';
    ov.innerHTML = `<div class="gptop"><button class="gpx" data-act="bdScanClose" aria-label="Kapat">✕</button><b style="flex:1">Vücut taraması</b></div>
      <div class="lcstage"><div class="stage mirror"><video id="lcVid" muted playsinline autoplay></video><canvas id="lcCan"></canvas></div>
        <div class="lchud"><div class="lcrep"><b id="bdStep">1/2</b><span>adım</span></div><div class="lccue" id="lcCue">Kamera açılıyor…</div></div></div>`;
    const cue=(t,key)=>{ if($('lcCue')) $('lcCue').textContent=t; Voice.say(t,{key:key||t,prio:3,cool:key?7000:0}); };
    let stream;
    try{ stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:720},height:{ideal:1280}},audio:false}); }
    catch(e){ cue('Kamera açılamadı. Tarayıcıya kamera izni ver ya da fotoğraf yükleyerek devam et.'); return; }
    if(!(await A.ensureModel())){ stream.getTracks().forEach(t=>t.stop()); cue('Analiz modeli yüklenemedi.'); return; }
    this.scanStream=stream; this.scanOn=true; try{ navigator.wakeLock&&navigator.wakeLock.request('screen').then(l=>this.lock=l).catch(()=>{}); }catch(e){} this.shots={front:null, side:null}; Pose3D.reset();
    const v=$('lcVid'), can=$('lcCan'), ctx=can.getContext('2d'); v.srcObject=stream; await v.play().catch(()=>{});
    cue('Telefonu bel hizasında, iki üç metre uzağa dik koy. Karşıma geç, baştan ayağa görüneyim ve kollarını yana aç.');
    let stage='front', since=0, prev=null;
    const tick = async () => {
      if(!this.scanOn) return;
      if(v.videoWidth && !this.busy){
        can.width=v.videoWidth; can.height=v.videoHeight;
        const r=await Pose3D.send(v), lm=r.poseLandmarks; drawPose(ctx, lm, can.width, can.height);
        const now=performance.now();
        const full = lm && [0,11,12,23,24,27,28].every(i=>(lm[i].visibility??1)>0.6) && lm[0].y>0.03 && Math.max(lm[27].y,lm[28].y)<0.97;
        if(!full){ since=0; cue('Tüm vücudun görünmüyor. Biraz geri çekil.', 'bdfull'); }
        else {
          const torso=Math.abs((lm[23].y+lm[24].y)/2-(lm[11].y+lm[12].y)/2)||1, shw=Math.abs(lm[11].x-lm[12].x)/torso;
          const moving = prev && [0,11,12,23,24,27,28].some(i=>Math.hypot(lm[i].x-prev[i].x, lm[i].y-prev[i].y)>0.012);
          prev = lm.map(p=>({x:p.x,y:p.y}));
          let ok=false;
          if(stage==='front'){ const hx=[lm[23].x,lm[24].x], armsOut = Math.min(lm[15].x,lm[16].x) < Math.min(...hx)-0.04 && Math.max(lm[15].x,lm[16].x) > Math.max(...hx)+0.04;
            ok = shw>0.45 && armsOut; if(shw>0.45 && !armsOut) cue('Kollarını gövdenden biraz ayır, yana aç.', 'bdarm'); }
          else { ok = shw<0.25; if(!ok) cue('Yan dön, kollarını önde birleştir.', 'bdside'); }
          if(ok && !moving){ if(!since){ since=now; cue('Sabit dur.', 'bdhold'+stage); } }
          else if(moving) since=0;
          if(ok && since && now-since>1300){
            this.busy=true; since=0; prev=null;
            const w=v.videoWidth, h=v.videoHeight, c2=document.createElement('canvas'); c2.width=w; c2.height=h; c2.getContext('2d').drawImage(v,0,0,w,h);
            try{ const {lm:L, mask}=await Pose3D.segment(c2,w,h); this.shots[stage] = mask ? silhouette(L,mask,w,h,b.height,stage) : {err:'Siluet çıkarılamadı.'}; }
            catch(e){ this.shots[stage]={err:'Görüntü analiz edilemedi.'}; }
            const sh=this.shots[stage];
            if(sh.err){ cue(sh.err+' Tekrar deniyorum.'); this.shots[stage]=null; }
            else if(stage==='front'){ stage='side'; if($('bdStep')) $('bdStep').textContent='2/2'; cue('Tamam, önden aldım. Şimdi sağına dön, yan dur ve kollarını önde birleştir.'); }
            else { this.busy=false; this.scanOn=false; anaUse(); return this.scanDone(); }
            this.busy=false;
          }
        }
      }
      requestAnimationFrame(tick);
    };
    tick();
  },
  scanStop(){ this.scanOn=false; this.busy=false; if(this.scanStream){ this.scanStream.getTracks().forEach(t=>t.stop()); this.scanStream=null; } try{this.lock&&this.lock.release();}catch(e){} this.lock=null;
    $('lc').classList.add('hidden'); $('lc').innerHTML=''; document.body.style.overflow=''; },
  scanDone(){
    this.scanStop(); this.calc();
    const r=(profile.body||{}).result, c=r&&r.comp;
    if(c && c.bf!=null){ const n=r.nut; Voice.say(`Tarama bitti. Tahmini yağ oranın yüzde ${Math.round(c.bf)}. ${n?`Antrenman günü yaklaşık ${n.train.kcal} kalori ve ${n.train.pro} gram protein hedefle.`:''}`,{key:'bddone'+Date.now(),prio:4,cool:0}); }
  },
  calc(){
    const b=this.read();
    const cam = bodyFromPhotos(this.shots.front, this.shots.side, profile.sex);
    if(cam && cam.waist) b.cam={neck:cam.neck, waist:cam.waist, hip:cam.hip, date:TODAY};
    const comp = bodyComp(profile, b);
    const trainDays = (()=>{ try{ return plan().week.filter(s=>!s.rest && !s.busy && !s.pre).length || +profile.days; }catch(e){ return +profile.days||3; } })();
    const nut = nutrition(profile, b, comp, trainDays);
    b.result = {date:TODAY, comp, nut, cam:b.cam||null, camWarn:cam?cam.warn:[]};
    this.save(b);
    if(comp.bf!=null){ const log=Store.get('bodyLog',[]).filter(x=>x.date!==TODAY); log.unshift({date:TODAY, bf:+comp.bf.toFixed(1), kg:+profile.weight, src:comp.src}); Store.set('bodyLog', log.slice(0,40)); }
    renderBody(); const c=$('bdOut'); c&&c.scrollIntoView({block:'center'});
  }
};

const A = {
  test:'squat', view:'front', frames:null, res:null, W:0, H:0, dt:1/30, sel:-1, busy:false, stream:null, liveOn:false, url:null, isImg:false,
  render(){
    const T=TESTS[this.test];
    $('tab-analyze').innerHTML = `
    <style>
      .tests{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px}
      .tests button{text-align:left;padding:14px;border-radius:16px;background:var(--el);border:1px solid var(--line);min-height:70px}
      .tests button[aria-pressed=true]{border-color:var(--gold);background:rgba(225,10,35,.1)}
      .tf{height:80px;margin-bottom:6px}
      .tests b{display:block}.tests span{font-size:13px;color:var(--mute)}
      .stage{position:relative;width:100%;max-height:70vh;background:#000;border-radius:20px;overflow:hidden;margin:0 auto;border:1px solid var(--line)}
      .stage video,.stage img,.stage canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
      .stage .hud{position:absolute;left:10px;top:10px;right:10px;display:flex;gap:8px;flex-wrap:wrap;pointer-events:none}
      .stage .hud span{background:rgba(0,0,0,.65);border:1px solid rgba(255,255,255,.15);border-radius:10px;padding:4px 9px;font-size:13px;font-weight:700}
      .mirror{transform:scaleX(-1)}
      .prog{height:10px;background:var(--el);border-radius:99px;overflow:hidden}.prog div{height:100%;background:var(--gold);width:0}
      .fd{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:12px;align-items:start;padding:12px;border-radius:16px;background:var(--el);border:1px solid var(--line)}
      .fd.sel{border-color:var(--gold)}
      .dot{width:12px;height:12px;border-radius:50%;margin-top:6px}
      .an-two{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:16px;align-items:start}
      @media(max-width:860px){.an-two{grid-template-columns:1fr}}
      input[type=range]{padding:0;height:44px;background:none;border:0;accent-color:var(--gold)}
    </style>
    ${hero({id:'strength', ghost:'3D analiz', kick:'Cihazında çalışan poz tahmini · tahmini 3D', title:'3D<br>analiz', text:'Eklemlerin kare kare izlenir, hatalı an kırmızıyla işaretlenir. Görüntü cihazından hiç çıkmaz.',
      stats:[[Object.keys(TESTS).length,'test'],[flags.jumpCm?r1(flags.jumpCm)+' cm':'—','son sıçrama'],[analyses.length,'kayıtlı test']]})}
    <div class="amode" role="tablist">
      <button role="tab" data-amode="pick" aria-selected="${this.mode!=='auto'}"><b>Hareketi seç</b><span>Koşu, sıçrama, squat, duruş · detaylı rapor</span></button>
      <button role="tab" data-amode="auto" aria-selected="${this.mode==='auto'}"><b>Hareketimi tanısın</b><span>Canlı kamera · squat, deadlift, bench, row</span></button>
    </div>
    ${this.mode==='auto'?`
    <div class="card lccard">
      <div class="row" style="justify-content:space-between;align-items:flex-start"><div><h3 style="font-size:22px;font-weight:850">Canlı sesli koç</h3>
        <p class="small mute" style="margin:4px 0 0;max-width:560px">Telefonu karşına koy, kulaklığını tak. Tekrarlarını sayar, formun bozulduğu anda sesli olarak söyler, set sonunda ağırlık önerir.</p></div></div>
      <div class="row" style="margin-top:14px;gap:8px">${[['auto','Otomatik'],...Object.entries(COACH_EX).map(([k,x])=>[k,x.name])].map(([k,n])=>`<button class="btn sm" data-lcex="${k}" style="${k===LC.ex?'background:var(--ink);color:#fff;border-color:var(--ink)':''}">${n}</button>`).join('')}
        ${LC.ex==='auto'?'':`<span style="width:1px;height:24px;background:var(--line);margin:0 4px"></span>${Object.entries(COACH_EX[LC.ex].views).map(([k,l])=>`<button class="btn sm" data-lcview="${k}" style="${k===LC.view?'background:var(--ink);color:#fff;border-color:var(--ink)':''}">${l}</button>`).join('')}`}</div>
      <p class="small" style="margin:12px 0">${LC.ex==='auto'?'Hiçbir şey seçmene gerek yok: telefonu 2–3 m uzağa, kalça yüksekliğine koy, hareketine başla. Squat, deadlift, bench press ya da barbell row yaptığını ve çekim açısını kendim anlarım.':esc(COACH_EX[LC.ex].how[LC.view])}</p>
      <button class="btn gold lg" data-act="lcStart" style="width:100%">Sesli koçu başlat</button>
      ${anaLeft()===Infinity?'':`<p class="tiny mute" style="margin:8px 0 0;text-align:center">Bugün ${Math.max(0,anaLeft())} ücretsiz analiz hakkın kaldı (video raporu ve canlı koç dahil). Pro ile sınırsız.</p>`}
      ${Voice.supported()?'':'<p class="tiny warn" style="margin:8px 0 0">Bu tarayıcı sesli okumayı desteklemiyor; komutlar sadece ekranda görünür.</p>'}
    </div>
    `:`
    <p class="small mute" style="margin:0 0 10px">Hareketi seç, kısa bir video çek ya da canlı kamerayı aç. Diz içe/dışa kaçması, ayağın içe/dışa basması, kalça düşüşü ve gövde açısı kare kare ölçülür.</p>
    <div class="tests" role="group" aria-label="Test">${Object.entries(TESTS).map(([k,t])=>`<button data-test="${k}" aria-pressed="${k===this.test}"><div class="tf"><img src="img/test-${k}.jpg" alt="" loading="lazy" decoding="async"></div><b>${esc(t.name)}</b><span>${t.kind==='image'?'Fotoğraf':'Kısa video'} · ${Object.values(t.views).join(' / ')}</span></button>`).join('')}</div>
    <div class="card" style="margin-top:14px">
      <div class="row" style="justify-content:space-between">
        <div class="seg2" style="display:flex;gap:6px">${Object.entries(T.views).map(([k,l])=>`<button class="btn sm" data-view="${k}" style="${k===this.view?'background:var(--gold);color:#fff;border-color:var(--gold)':''}">${l}</button>`).join('')}</div>
        <span class="tiny mute">Video en fazla 12 sn analiz edilir</span>
      </div>
      <p class="small" style="margin:12px 0">${esc(T.how[this.view])}</p>
      <div class="row">
        <button class="btn gold" data-act="pick" data-cap="1">${T.kind==='image'?'Fotoğraf çek':'Video çek'}</button>
        <button class="btn" data-act="pick">Galeriden seç</button>
        ${T.kind==='video'?`<button class="btn" data-act="live">Canlı kamera</button>`:''}
      </div>
      <input id="fileCap" type="file" class="hidden" accept="${T.kind==='image'?'image/*':'video/*'}" capture="environment">
      <input id="fileGal" type="file" class="hidden" accept="${T.kind==='image'?'image/*':'video/*'}">
      <div id="anStatus" class="small mute" style="margin-top:12px"></div>
      <div id="anProg" class="prog hidden" style="margin-top:8px"><div></div></div>
    </div>
    `}
    <div id="anOut" style="margin-top:16px"></div>
    ${this.historyHTML()}`;
  },
  historyHTML(){
    if(!analyses.length) return '';
    return `<div class="card" style="margin-top:16px"><h4 style="font-size:17px;font-weight:900;margin-bottom:8px">Geçmiş testler</h4>
      <div class="grid" style="gap:6px">${analyses.slice(0,12).map(a=>`<div class="row small" style="justify-content:space-between;border-bottom:1px solid var(--line);padding:6px 0">
        <span>${esc(a.date)} · ${esc(TESTS[a.test]?.name||a.test)} (${esc(TESTS[a.test]?.views[a.view]||'')})</span>
        <span>${a.items.filter(i=>i.v!=null).slice(0,3).map(i=>`<span class="${i.s}">${esc(i.t.split(' (')[0])}: ${r1(i.v)}${esc(i.u.split(' ')[0])}</span>`).join(' · ')}</span></div>`).join('')}</div></div>`;
  },
  status(t, prog){ $('anStatus').textContent=t||''; const p=$('anProg'); if(prog==null){p.classList.add('hidden');} else {p.classList.remove('hidden'); p.firstElementChild.style.width=Math.round(prog*100)+'%';} },
  async ensureModel(){
    try{ await Pose3D.init(t=>this.status(t,0.05)); return true; }
    catch(e){ this.status(''); $('anOut').innerHTML = `<div class="banner risk"><b>Analiz modeli yüklenemedi.</b> ${esc(e.message||e)}<br>Sayfayı yenileyip tekrar dene. Sorun sürerse başka bir tarayıcı dene.</div>`; return false; }
  },
  async onFile(file){
    if(!file || this.busy) return;
    this.stopLive(); this.busy=true; this.dt=1/30; this.snaps=false; $('anOut').innerHTML='';
    if(!(await this.ensureModel())){ this.busy=false; return; }
    if(this.url) URL.revokeObjectURL(this.url);
    this.url = URL.createObjectURL(file);
    const T = TESTS[this.test];
    try{
      if(T.kind==='image') await this.runImage();
      else await this.runVideo();
    }catch(e){ this.status(''); $('anOut').innerHTML=`<div class="banner risk">Analiz sırasında hata: ${esc(e.message||e)}</div>`; }
    this.busy=false;
  },
  async runImage(){
    this.isImg=true;
    const img = new Image(); img.src=this.url; await img.decode();
    this.W=img.naturalWidth; this.H=img.naturalHeight;
    this.status('Analiz ediliyor…',0.5);
    Pose3D.reset(); const r = await Pose3D.send(img);
    this.frames=[{t:0, lm:r.poseLandmarks||null, wl:r.poseWorldLandmarks||null}];
    this.finish();
  },
  async runVideo(){
    this.isImg=false;
    const v = document.createElement('video'); v.muted=true; v.playsInline=true; v.preload='auto'; v.src=this.url;
    await new Promise((res,rej)=>{ v.onloadeddata=res; v.onerror=()=>rej(new Error('Video açılamadı. MP4 veya MOV dene.')); });
    this.W=v.videoWidth; this.H=v.videoHeight;
    const dur = isFinite(v.duration) ? Math.min(v.duration, 12) : 12;
    const step=this.dt, frames=[]; Pose3D.reset();
    const seek = t => new Promise(res=>{ const to=setTimeout(res,1500); v.onseeked=()=>{clearTimeout(to);res();}; v.currentTime=t; });
    const t0=performance.now();
    for(let t=0; t<dur-0.001; t+=step){
      await seek(t);
      const r = await Pose3D.send(v);
      frames.push({t, lm:r.poseLandmarks||null, wl:r.poseWorldLandmarks||null});
      const k=frames.length, n=Math.ceil(dur/step), el=(performance.now()-t0)/1000;
      if(k%3===0) this.status(`Kareler analiz ediliyor: ${k}/${n} · kalan ~${Math.max(0,Math.round(el/k*(n-k)))} sn`, k/n);
    }
    this.frames=frames; this.finish();
  },
  finish(){
    this.status('');
    const res = analyzeFrames(this.test, this.view, this.frames, this.W, this.H, this.dt, {jt:profile.ans.jt});
    this.res=res;
    const items = res.findings.filter(f=>f.value!=null).map(f=>({k:f.key,t:f.title,v:f.value,u:f.unit||'',s:f.status}));
    anaUse();
    if(items.length){ analyses.unshift({date:TODAY, test:this.test, view:this.view, validPct:res.validPct, items}); analyses=analyses.slice(0,30); Store.set('analyses',analyses); }
    if(this.test==='jump'){
      if(res.flags.jumpCm){ flags.jumpCm=res.flags.jumpCm; flags.jumpDate=TODAY; }
      if(this.view!=='side' && res.reliable && 'landingRisk' in res.flags){ flags.landingRisk=res.flags.landingRisk; flags.landingDate=TODAY; }
      Store.set('flags',flags); renderPlan(); renderToday();
    }
    const first = res.findings.findIndex(f=>f.status==='risk'||f.status==='warn');
    this.sel = first;
    this.showResult();
  },
  showResult(){
    const res=this.res, ar=this.W/this.H;
    const col={ok:'var(--ok)',warn:'var(--warn)',risk:'var(--risk)',info:'var(--info)'};
    const sTxt={ok:'İyi',warn:'Dikkat',risk:'Öncelikli',info:'Bilgi'};
    $('anOut').innerHTML = `<div class="an-two">
      <div>
        <div class="stage" style="aspect-ratio:${ar}">
          ${this.isImg?`<img id="pImg" src="${this.url}" alt="Analiz edilen fotoğraf">`: this.snaps ? `<canvas id="pBg" width="${this.W}" height="${this.H}" style="position:absolute;inset:0;width:100%;height:100%"></canvas>` : `<video id="pVid" src="${this.url}" muted playsinline preload="auto"></video>`}
          <canvas id="pCan" width="${this.W}" height="${this.H}"></canvas>
          <div class="hud" id="pHud"></div>
        </div>
        ${this.isImg?'':`<div class="row" style="margin-top:8px;flex-wrap:nowrap"><button class="btn sm" id="pPlay" aria-label="Oynat">▶</button><button class="btn sm" id="pSpd" aria-label="Hız" style="flex:none">1×</button><input id="pSeek" type="range" min="0" max="${this.frames.length-1}" value="0" aria-label="Kare"><span id="pT" class="tiny mute" style="flex:none;width:52px;text-align:right"></span></div>`}
        <p class="tiny mute" style="margin:8px 0 0">Geçerli kare: %${res.validPct} · ${this.frames.length} kare · Model: MediaPipe BlazePose (tek kameradan tahmini 3D). Görüntü cihazından çıkmadı.</p>
      </div>
      <div class="grid" style="gap:10px">
        ${res.reliable===false?`<div class="banner risk">Bu çekimde ölçüm güvenilirliği düşük. Sonuçları yeni bir çekimle doğrula.</div>`:''}
        ${res.metrics.reps!=null?`<div class="pill">Algılanan tekrar: ${res.metrics.reps}</div>`:''}
        ${res.findings.map((f,i)=>`<div class="fd ${i===this.sel?'sel':''}">
          <span class="dot" style="background:${col[f.status]}"></span>
          <div><div style="font-weight:800">${esc(f.title)}</div>
            ${f.value!=null?`<div style="font-size:22px;font-weight:900;color:${col[f.status]}">${r1(f.value)} <span class="tiny mute" style="font-weight:600">${esc(f.unit||'')}</span></div>`:''}
            <div class="small" style="color:var(--ink2)">${esc(f.text)}</div>
            ${f.rec&&f.rec.length&&f.status!=='ok'?`<div class="tiny" style="margin-top:6px;color:var(--gold)">Önerilen: ${f.rec.map(id=>esc(EX[id].n[profile.equip]||EX[id].n.all||EX[id].n.gym)).join(' · ')}</div>`:''}
          </div>
          <div style="text-align:right"><span class="tiny" style="color:${col[f.status]};font-weight:800">${sTxt[f.status]}</span>${f.frame>=0&&!this.isImg?`<br><button class="btn sm" style="margin-top:6px" data-frame="${i}">Hatayı göster</button>`:''}</div>
        </div>`).join('')}
        ${recHTML(res)}
        ${this.test==='jump'&&this.view!=='side'&&flags.landingRisk?`<div class="banner gold">Programındaki yüksek etkili sıçramalar iniş drilleriyle değiştirildi. 2–4 hafta sonra tekrar test et.</div>`:''}
      </div></div>`;
    this.player();
  },
  player(){
    const can=$('pCan'), ctx=can.getContext('2d');
    const hl = () => this.sel>=0 ? this.res.findings[this.sel].seg : [];
    const hud = f => {
      const m = f && liveMetrics(f.lm, f.wl, this.W, this.H); if(!m){ $('pHud').innerHTML=''; return; }
      const parts=[];
      if(this.view==='front'||this.test==='sls'){ if(m.vL!=null) parts.push(`Sol diz içe ${r1(Math.max(0,m.vL))}°`); if(m.vR!=null) parts.push(`Sağ diz içe ${r1(Math.max(0,m.vR))}°`); }
      else { if(m.fL!=null) parts.push(`Sol diz fleks. ${Math.round(m.fL)}°`); if(m.fR!=null) parts.push(`Sağ diz fleks. ${Math.round(m.fR)}°`); }
      $('pHud').innerHTML = parts.map(p=>`<span>${p}</span>`).join('');
    };
    if(this.isImg){ const f=this.frames[0]; drawPose(ctx, f.lm, this.W, this.H, hl()); return; }
    const seek=$('pSeek'), N=this.frames.length, last=this.frames[N-1].t;
    const near = t => Math.max(0,Math.min(N-1,Math.round(t/this.dt)));
    const draw = k => { const f=this.frames[k]; drawPose(ctx, f&&f.lm, this.W, this.H, hl()); hud(f); seek.value=k; $('pT').textContent=(f?f.t:0).toFixed(2)+' sn'; };
    const SPD=[1,0.5,0.25]; let spd=0; const sb=$('pSpd'); const setSpd=i=>{ spd=i; sb.textContent=(SPD[i]===1?'1':SPD[i]===0.5?'½':'¼')+'×'; if(v) v.playbackRate=SPD[i]; };
    sb.onclick=()=>setSpd((spd+1)%SPD.length);
    let v=null, bg=null, imgs=null, cur=0, playing=false, stopAt=null, raf=null, tPrev=0, tNow=0;
    if(this.snaps){
      bg=$('pBg').getContext('2d'); imgs=new Array(N);
      const img = k => { if(!imgs[k] && this.frames[k].snap){ const im=new Image(); im.src=this.frames[k].snap; imgs[k]=im; } return imgs[k]; };
      const paint = k => { const im=img(k); if(!im) return; const go=()=>bg.drawImage(im,0,0,this.W,this.H); im.complete?go():im.onload=go; for(let q=k+1;q<Math.min(N,k+6);q++) img(q); };
      const show = k => { cur=k; paint(k); draw(k); };
      const stop = () => { playing=false; stopAt=null; cancelAnimationFrame(raf); $('pPlay').textContent='▶'; };
      const loop = ts => { if(!playing) return; if(tPrev) tNow += (ts-tPrev)/1000*SPD[spd]; tPrev=ts; const k=near(tNow);
        if(k!==cur) show(k);
        if((stopAt!=null && k>=stopAt) || k>=N-1){ const end=stopAt; stop(); if(end!=null) show(end); return; }
        raf=requestAnimationFrame(loop); };
      const play = (from, until) => { cancelAnimationFrame(raf); tNow=this.frames[from].t; tPrev=0; show(from); stopAt=until??null; playing=true; $('pPlay').textContent='❚❚'; raf=requestAnimationFrame(loop); };
      this.goFrame = k => { stop(); show(k); };
      this.showErr = k => { setSpd(2); const pre=Math.max(0,near(this.frames[k].t-1.2)); play(pre, k); };
      $('pPlay').onclick = () => { if(playing) stop(); else play(cur>=N-1?0:cur); };
      seek.oninput = () => this.goFrame(+seek.value);
      const f0=this.sel>=0?this.res.findings[this.sel].frame:-1; this.goFrame(f0>=0?f0:0);
      return;
    }
    v=$('pVid');
    const loop = () => { draw(near(v.currentTime)); if(stopAt!=null && v.currentTime>=stopAt){ v.pause(); const k=near(stopAt); stopAt=null; v.currentTime=this.frames[k].t; draw(k); $('pPlay').textContent='▶'; return; }
      if(!v.paused && !v.ended && v.currentTime<last) raf=requestAnimationFrame(loop); else { v.pause(); $('pPlay').textContent='▶'; } };
    this.goFrame = k => { stopAt=null; v.pause(); v.currentTime=this.frames[k].t; draw(k); };
    this.showErr = k => { setSpd(2); stopAt=this.frames[k].t; v.currentTime=Math.max(0,stopAt-1.2); v.playbackRate=0.25; v.play().catch(()=>{}); $('pPlay').textContent='❚❚'; raf=requestAnimationFrame(loop); };
    $('pPlay').onclick = () => { if(v.paused){ stopAt=null; if(v.currentTime>=last) v.currentTime=0; v.playbackRate=SPD[spd]; v.play().catch(()=>{}); $('pPlay').textContent='❚❚'; raf=requestAnimationFrame(loop);} else { v.pause(); } };
    seek.oninput = () => this.goFrame(+seek.value);
    v.onloadeddata = () => { const f=this.sel>=0?this.res.findings[this.sel].frame:-1; this.goFrame(f>=0?f:0); };
  },
  /* Canlı kamera: telefonu yerleştir → sesli geri sayım → otomatik kayıt → aynı video analizine gönder */
  async live(facing){
    if(this.busy) return;
    this.stopLive();
    const T = TESTS[this.test], DUR = {run:12, jump:8, sls:10, squat:12}[this.test] || 10;
    this.facing = facing || this.facing || 'user';
    $('anOut').innerHTML = `<div class="stage" id="lStage" style="aspect-ratio:3/4;max-width:520px;position:relative"><video id="lVid" class="${this.facing==='user'?'mirror':''}" muted playsinline autoplay></video><canvas id="lCan" class="${this.facing==='user'?'mirror':''}"></canvas>
        <div id="lBig" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:72px;font-weight:900;color:#fff;text-shadow:0 4px 24px rgba(0,0,0,.6);pointer-events:none"></div>
        <div id="lMsg" style="position:absolute;left:10px;right:10px;bottom:10px;background:rgba(10,14,20,.72);color:#fff;border-radius:12px;padding:9px 12px;font-size:15px;font-weight:600;line-height:1.35">Tüm vücudun kadrajda olsun.</div></div>
      <div class="row" style="margin-top:10px;gap:8px">
        <button class="btn gold" id="lGo" data-act="liveGo">Testi başlat (${DUR} sn kayıt)</button>
        <button class="btn" data-act="liveFlip">${this.facing==='user'?'Arka kamera':'Ön kamera'}</button>
        <button class="btn" data-act="stopLive">Kapat</button></div>
      <p class="tiny mute" style="margin-top:6px">Sesli geri sayım 10 sn. Sesi aç, sessiz modu kapat.</p>`;
    $('anOut').scrollIntoView({behavior:'smooth', block:'start'});
    let stream;
    try{ stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:this.facing,width:{ideal:1280},height:{ideal:720}},audio:false}); }
    catch(e){ $('anOut').innerHTML = `<div class="banner info"><b>Kamera açılamadı.</b> Tarayıcı kamera iznini vermedi. Ayarlardan Safari için kamera iznini aç ya da “Video çek” butonunu kullan.</div>`; return; }
    $('lMsg') && ($('lMsg').textContent='Model hazırlanıyor… (ilk sefer 25 MB)');
    $('lGo') && ($('lGo').disabled=true);
    if(!(await this.ensureModel())){ stream.getTracks().forEach(t=>t.stop()); return; }
    this.status(''); $('lGo') && ($('lGo').disabled=false);
    $('lMsg') && ($('lMsg').textContent='Hazır. Tüm vücudun kadrajda olsun.');
    this.stream=stream; this.liveOn=true; Pose3D.reset(); try{ navigator.wakeLock&&navigator.wakeLock.request('screen').then(l=>this.lock=l).catch(()=>{}); }catch(e){}
    const v=$('lVid'), can=$('lCan'); v.srcObject=stream; await v.play().catch(()=>{});
    const ctx=can.getContext('2d');
    try{ Voice.on=true; Voice.say(['Kamera hazır.', 'Telefonu yerleştir ve testi başlat butonuna bas.'],{prio:9,cool:0}); }catch(e){}
    const tick = async () => {
      if(!this.liveOn) return;
      if(v.videoWidth && !this.recBusy){ can.width=v.videoWidth; can.height=v.videoHeight;
        const r = await Pose3D.send(v); drawPose(ctx, r.poseLandmarks, can.width, can.height);
        this.inFrame = !!(r.poseLandmarks && [23,24,25,26,27,28].every(k=>(r.poseLandmarks[k].visibility??1)>0.5));
        if(this.recording){ this.liveW=v.videoWidth; this.liveH=v.videoHeight;
          let snap=null; try{ const sc=this.snapC||(this.snapC=document.createElement('canvas')), w=360, h=Math.round(360*v.videoHeight/v.videoWidth); if(sc.width!==w){ sc.width=w; sc.height=h; } sc.getContext('2d').drawImage(v,0,0,w,h); snap=sc.toDataURL('image/jpeg',0.62); }catch(e){}
          this.liveFrames.push({t:(performance.now()-this.recT0)/1000, lm:r.poseLandmarks||null, wl:r.poseWorldLandmarks||null, snap}); }
      }
      requestAnimationFrame(tick);
    };
    tick();
    this.liveDur = DUR;
  },
  async liveGo(){
    if(!this.stream || this.recBusy) return;
    const v=$('lVid'), msg=t=>{ const m=$('lMsg'); if(m) m.textContent=t; }, big=t=>{ const b=$('lBig'); if(b) b.textContent=t; };
    const say = a => { try{ Voice.on=true; Voice.say(a,{prio:9,cool:0}); }catch(e){} };
    const wait = ms => new Promise(r=>setTimeout(r,ms));
    $('lGo') && ($('lGo').disabled=true);
    const runTxt = this.test==='run' ? 'Bandı çalıştır ve rahat tempoda koşmaya başla.' : this.test==='jump' ? 'Sıçramaya hazırlan.' : 'Pozisyonunu al.';
    say(['On saniye içinde yerini al.', runTxt]); msg('Yerini al');
    for(let n=10;n>0;n--){ if(!this.liveOn) return; big(n); if(n<=3) say([String(n)]); await wait(1000); }
    if(!this.liveOn) return;
    big(''); 
    const mime = ['video/mp4','video/webm;codecs=vp9','video/webm'].find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(m)) || '';
    let rec; const chunks=[];
    try{ rec = new MediaRecorder(this.stream, mime?{mimeType:mime, videoBitsPerSecond:4e6}:undefined); }catch(e){ msg('Bu tarayıcı kamerayı kaydedemiyor. “Video çek” butonunu kullan.'); return; }
    rec.ondataavailable = e => { if(e.data && e.data.size) chunks.push(e.data); };
    const done = new Promise(r=>rec.onstop=r);
    rec.start(250); this.recBusy=false; this.liveFrames=[]; this.recT0=performance.now(); this.recording=true;
    const goTxt = this.test==='run' ? 'Kayıt başladı. Koşmaya devam et.' : this.test==='jump' ? 'Kayıt başladı. Şimdi sıçra.' : 'Kayıt başladı. Hareketi yap.';
    say([goTxt]); msg('● Kayıt');
    const D=this.liveDur||10;
    for(let s=D;s>0;s--){ if(!this.liveOn){ try{rec.stop();}catch(e){} return; } big(s<=3?s:''); msg(`● Kayıt ${D-s+1}/${D}`); if(s===Math.ceil(D/2)) say(['Güzel, devam.']); await wait(1000); }
    this.recording=false;
    try{ rec.stop(); }catch(e){}
    await done; big('');
    const endTxt = this.test==='run' ? 'Test bitti. Bandı yavaşlatıp durabilirsin. Analiz ediliyor.' : 'Test bitti. Durabilirsin. Analiz ediliyor.';
    say([endTxt]); msg('Test bitti · analiz'); big('✓');
    const type = (rec.mimeType||mime||'video/webm').split(';')[0];
    const file = new File([new Blob(chunks,{type})], 'canli.'+(type.includes('mp4')?'mp4':'webm'), {type});
    const lf=this.liveFrames||[], W=this.liveW, H=this.liveH;
    this.stopLive(true);
    if(lf.length>=20){
      // Kayıt sırasında kareler zaten analiz edildi: videoyu yeniden çözmeye gerek yok (iPhone'da daha hızlı ve güvenilir)
      if(this.url) URL.revokeObjectURL(this.url);
      this.url=URL.createObjectURL(file); this.isImg=false; this.W=W; this.H=H; this.frames=lf; this.snaps=lf.some(f=>f.snap);
      // kareleri eşit aralığa çek (analiz ve tekrar oynatma sabit adım bekler)
      const dt=(lf[lf.length-1].t-lf[0].t)/Math.max(1,lf.length-1); lf.forEach((f,k)=>f.t=k*dt); this.dt=dt;
      try{ this.finish(); }catch(e){ $('anOut').innerHTML=`<div class="banner risk">Analiz sırasında hata: ${esc(e.message||e)}</div>`; }
    } else await this.onFile(file);
    say(['Analiz tamamlandı. Sonuçlar ekranda.']);
    $('anOut') && $('anOut').scrollIntoView({behavior:'smooth', block:'start'});
  },
  stopLive(keep){ try{this.lock&&this.lock.release();}catch(e){} this.lock=null; this.liveOn=false; this.recBusy=false; this.recording=false; if(this.stream){ this.stream.getTracks().forEach(t=>t.stop()); this.stream=null; if($('lVid') && !keep) $('anOut').innerHTML=''; } }
};

function withConsent(fn){
  if(Store.get('consent',false)) return fn();
  dialog(`<h3 style="font-size:20px;font-weight:900;margin-bottom:8px">Görüntü analizi onayı</h3>
    <p class="small">Analiz tamamen bu cihazda yapılır. Video veya fotoğraf hiçbir sunucuya gönderilmez ve kaydedilmez; yalnızca sayısal sonuçlar (açılar, sıçrama yüksekliği) bu tarayıcıda saklanır.</p>
    <p class="small">Sonuçlar tahminidir ve tıbbi teşhis yerine geçmez. Hareket sırasında ağrı olursa testi bırak.</p>`,
    ()=>{ Store.set('consent',true); fn(); }, 'Anladım, onaylıyorum');
}


/* ---------- AI KOÇ (yazılı sohbet) ---------- */
const DAY_KEYS = ['pzt','sal','car','per','cum','cmt','paz'];
function todayAdapt(s, r){
  const ov = (weekState().adj||{})[dowIdx()];
  if(!s || s.rest) return {sess:s, msg:null};
  if(ov==='rest') return {sess:{...s, orig:s.name, name:'Bugün dinlen', kind:'rest', ex:[], lines:['Koçunla konuştuğunuz gibi bugün antrenman yok.','İstersen 20–30 dk hafif yürüyüş ve esneme.']}, msg:'Koçunla konuştuğunuz gibi bugün dinlenme. Planın bozulmadı.'};
  if(ov==='easier') return adaptSession(s,{zone:'amber'});
  if(ov==='recovery') return adaptSession({...s, kind: s.kind==='easy'?'mod':s.kind},{zone:'red'});
  return adaptSession(s, r);
}
function dayFromKey(k){ const t=dowIdx(); return k==='bugun'?t : k==='yarin'?Math.min(6,t+1) : k==='dun'?Math.max(0,t-1) : DAY_KEYS.indexOf(k); }
function coachContext(){
  const P=plan(), w=weekState(), en=todayEntry(), r=en?readiness(en,hist):null, t=dowIdx();
  const exs = s => (s.ex||[]).map(x=>`${x.name} ${x.sets}×${x.reps}${x.load?' @'+String(x.load).replace(/\s*\*$/,''):''}`);
  return JSON.stringify({
    tarih: TODAY, bugun: DAY_KEYS[t],
    profil: {brans: branch().name, seviye: profile.level, gun_hafta: profile.days, ekipman: profile.equip, yas: profile.age, cinsiyet: profile.sex, kilo: profile.weight, boy: profile.height,
      branş_cevapları: profile.ans, hedef: profile.target||null, kaldırışlar: profile.lifts, kilo_ayarı: profile.liftAdj||{}, ağrı_bölgeleri: profile.injuries, sabit_hafta: profile.recurring||{}},
    hafta: P.week.map(s=>({gun: DAY_KEYS[s.d], durum: s.pre?'başlamadan önce': s.busy?'meşgul': s.rest?'dinlenme': s.cat==='match'?'maç':(w.done||[]).includes(s.d)?'yapıldı':(w.missed||[]).includes(s.d)?'kaçırıldı':s.d<t?'geçti':'planlı',
      seans: s.rest?null:s.name, tur: s.kind, ...(s.d>=t && s.d<=t+2 && !s.rest ? {detay: exs(s).slice(0,8), notlar:(s.lines||[]).slice(0,3)} : {})})),
    bugun_ayar: (w.adj||{})[t]||null,
    hazirlik: r ? {skor: r.score, bolge: r.zone, mesaj: r.msg||null} : 'bugün check-in yok',
    checkin_son14: hist.slice(-14).map(h=>({t:h.date, uyku:h.sleep, uyku_kalite:h.sq, agri:h.sore, stres:h.stress, enerji:h.energy, hrv:h.hrv||null, nabiz:h.rhr||null, dun_rpe:h.rpe, dun_dk:h.min})),
    antrenmanlar_son10: Store.get('sessions',[]).filter(s=>s.source!=='strava').slice(0,10).map(s=>({t:s.date, ad:s.name, dk:s.minutes, rpe:s.rpe, yuk:s.load, ort_nabiz:s.avgHr||null, setler:(s.setLog||[]).slice(0,30)})),
    sesli_koç_setleri: Store.get('coachSets',[]).slice(0,5),
    form_testi: analyses.slice(0,3).map(a=>({t:a.date, test:a.test, bulgular:a.items.filter(i=>i.s==='warn'||i.s==='risk').map(i=>i.t)})),
    vucut_beslenme: profile.body&&profile.body.result ? {tarih: profile.body.result.date, yag_orani: profile.body.result.comp.bf!=null?+profile.body.result.comp.bf.toFixed(1):null, hedef: profile.body.goal,
      antrenman_gunu: profile.body.result.nut&&profile.body.result.nut.train, dinlenme_gunu: profile.body.result.nut&&profile.body.result.nut.rest, adim: profile.body.steps} : 'hesaplanmadı',
    plan_notlari: (P.c.notes||[]).slice(0,4)
  });
}
const COACH = { busy:false, chat: Store.get('coachChat',[]) };
function coachSave(){ COACH.chat = COACH.chat.slice(-60); Store.set('coachChat', COACH.chat, true); }
function runTool(name, inp){
  const w = weekState(), t = dowIdx(), say = [];
  const uniq = a => [...new Set(a.map(Number))];
  if(name==='set_days'){
    profile.recurring = profile.recurring || {busy:[], match:[]};
    (inp.days||[]).forEach(({day,status})=>{ const d=dayFromKey(day); if(d<0) return;
      ['busy','match','free','missed','done'].forEach(k=>{ w[k]=(w[k]||[]).filter(x=>+x!==d); });
      if(inp.recurring && ['busy','match','free'].includes(status)){ ['busy','match'].forEach(k=>profile.recurring[k]=(profile.recurring[k]||[]).filter(x=>+x!==d)); if(status!=='free') profile.recurring[status]=uniq([...(profile.recurring[status]||[]), d]); }
      else w[status]=uniq([...(w[status]||[]), d]);
      say.push(`${DAYS[d]}: ${({busy:'meşgul',match:'maç günü',free:'müsait',missed:'kaçırıldı',done:'yapıldı'})[status]}${inp.recurring?' (her hafta)':''}`); });
    if(inp.recurring) Store.set('profile', profile);
    saveWeek(w);
  } else if(name==='adjust_today'){
    w.adj = w.adj||{}; if(inp.mode==='normal') delete w.adj[t]; else w.adj[t]=inp.mode; saveWeek(w);
    say.push('Bugün: '+({easier:'seans hafifletildi',recovery:'toparlanmaya çevrildi',rest:'dinlenme',normal:'normal plana dönüldü'})[inp.mode]);
  } else if(name==='move_session_to_today'){
    w.pull=t; saveWeek(w); const s=plan().week[t]; say.push(s&&!s.rest?`Bugüne alındı: ${s.name}`:'Bugün uygun değil (meşgul ya da maç günü)');
  } else if(name==='set_pain'){
    const inj=new Set(profile.injuries||[]); inp.active?inj.add(inp.region):inj.delete(inp.region); profile.injuries=[...inj]; Store.set('profile',profile);
    const nm=(INJURIES.find(i=>i[0]===inp.region)||[,inp.region])[1]; say.push(inp.active?`Ağrı işaretlendi: ${nm} — zorlayan hareketler değiştirildi`:`Ağrı kaldırıldı: ${nm}`);
  } else if(name==='log_set'){
    const log=Store.get('coachLog',[]); log.unshift({date:TODAY, ...inp}); Store.set('coachLog', log.slice(0,300));
    if(inp.lift && inp.rir!=null){ profile.liftAdj=profile.liftAdj||{}; const f = inp.rir>=4?1.025 : inp.rir===0?0.95 : 1; if(f!==1){ profile.liftAdj[inp.lift]=Math.round((+(profile.liftAdj[inp.lift])||1)*f*1000)/1000; Store.set('profile',profile); } }
    say.push(`Set kaydedildi: ${inp.exercise}${inp.weight_kg?' '+inp.weight_kg+' kg':''} × ${inp.reps}${inp.rir!=null?` (RIR ${inp.rir})`:''}`);
  } else if(name==='set_lift'){
    profile.lifts=profile.lifts||{}; profile.lifts[inp.lift]={w:String(inp.weight_kg), s:String(inp.sets||''), r:String(inp.reps)}; if(profile.liftAdj) delete profile.liftAdj[inp.lift]; Store.set('profile',profile);
    say.push(`${(LIFTS.find(l=>l[0]===inp.lift)||[,inp.lift])[1]}: ${inp.weight_kg} kg${inp.sets?' × '+inp.sets+' set':''} × ${inp.reps} tekrar kaydedildi`);
  } else if(name==='record_workout'){
    const date = inp.day==='dun' ? addDays(TODAY,-1) : TODAY, list=Store.get('sessions',[]);
    list.unshift({date, start:new Date(date+'T12:00').toISOString(), name:inp.title, minutes:inp.minutes, rpe:inp.rpe, load:inp.minutes*inp.rpe, source:'koç'}); Store.set('sessions', list.slice(0,1000));
    if(date===TODAY){ w.done=uniq([...(w.done||[]), t]); saveWeek(w); } else if(t>0){ w.done=uniq([...(w.done||[]), t-1]); w.missed=(w.missed||[]).filter(x=>+x!==t-1); saveWeek(w); }
    say.push(`Antrenman kaydedildi: ${inp.title}, ${inp.minutes} dk, RPE ${inp.rpe}`);
  } else if(name==='update_profile'){
    if(inp.days_per_week) profile.days=inp.days_per_week; if(inp.level) profile.level=inp.level; if(inp.equipment) profile.equip=inp.equipment; if(inp.branch && BRANCHES.some(b=>b.id===inp.branch)) profile.branch=inp.branch;
    Store.set('profile',profile); say.push('Program ayarları güncellendi');
  } else return {ok:false, text:'Bilinmeyen araç'};
  const P=plan(), today=P.week[t];
  return {ok:true, actions:say, text: say.join('; ') + ` | Güncel bugün: ${today.rest?'dinlenme':today.name} | Hafta: ` + P.week.map(s=>DAY_KEYS[s.d]+'='+(s.busy?'meşgul':s.rest?'off':s.name)).join(', ')};
}
async function coachSend(text){
  text = String(text||'').trim(); if(!text || COACH.busy) return;
  if(!Cloud.enabled){ toast('AI koç canlı sitede, hesabına giriş yapınca çalışır.'); return; }
  if(!Cloud.user){ toast('AI koç için önce hesabına giriş yap.'); go('profile'); return; }
  COACH.chat.push({role:'user', text, t:Date.now()}); coachSave(); COACH.busy=true; renderCoach();
  const hist2 = COACH.chat.slice(-12).filter(m=>m.text).map(m=>({role:m.role, content:m.text}));
  while(hist2.length && hist2[0].role!=='user') hist2.shift();
  const msgs = hist2; let actions=[], reply='', newTurn=true;
  try{
    for(let i=0;i<6;i++){
      const res = await Cloud.api('/coach', {method:'POST', body:JSON.stringify({messages:msgs, context:coachContext(), consent:true, newTurn, today:`${TODAY} ${DAYS[dowIdx()]}`})});
      newTurn=false;
      if(res.remaining!=null) COACH.remaining=res.remaining;
      const blocks=res.content||[], uses=blocks.filter(b=>b.type==='tool_use');
      reply += blocks.filter(b=>b.type==='text').map(b=>b.text).join('\n');
      if(res.stop_reason!=='tool_use' || !uses.length) break;
      msgs.push({role:'assistant', content:blocks});
      msgs.push({role:'user', content:uses.map(u=>{ let r; try{ r=runTool(u.name,u.input||{}); }catch(e){ r={ok:false,text:'Hata: '+e.message}; } (r.actions||[]).forEach(a=>actions.push(a)); return {type:'tool_result', tool_use_id:u.id, content:r.text}; })});
      reply += reply ? '\n' : '';
    }
    COACH.chat.push({role:'assistant', text:reply.trim()||'Tamam.', actions, t:Date.now()});
  }catch(e){ COACH.chat.push({role:'assistant', text:e.message||'Bağlantı hatası. Tekrar dene.', err:true, t:Date.now()}); }
  COACH.busy=false; coachSave(); renderCoach(); if(actions.length){ renderToday(); renderPlan(); }
}
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/^[-•] (.+)$/gm,'<li>$1</li>').replace(/(<li>.*<\/li>\n?)+/g,m=>`<ul>${m}</ul>`).replace(/\n/g,'<br>').replace(/<\/li><br>/g,'</li>');
const COACH_SUGG = ['Bugün yorgunum, ne yapayım?','Salı günü işim var, gidemeyeceğim','Deadliftte arka bacağımda hafif ağrı var','100 kg squat 5 tekrar yaptım, zordu','Bu haftaki verilerimi yorumla'];
function renderCoach(){
  const el=$('tab-coach'); if(!el) return;
  const consent = Store.get('aiConsent',false);
  const head = `<div class="chead"><div><h2 class="disp" style="font-size:clamp(30px,5vw,44px)">Koça sor</h2><p class="small mute" style="margin:4px 0 0">Ne olduğunu yaz: işin var, yorgunsun, ağrın var, setin nasıl geçti. Planını buna göre değiştiririm.</p></div>${COACH.chat.length?'<button class="btn sm" data-act="coachClear" style="white-space:nowrap">Temizle</button>':''}</div>`;
  if(!Cloud.enabled){ el.innerHTML = head+`<div class="card"><b>AI koç canlı sitede çalışır.</b><p class="small mute">Bu önizlemede sunucu yok. Uygulamanın kendi adresinde hesabına giriş yapınca koçunla yazışabilirsin.</p></div>`; return; }
  if(!Cloud.user){ el.innerHTML = head+`<div class="card"><b>Koçunla yazışmak için giriş yap.</b><p class="small mute">Konuşmaların ve planın hesabına bağlı kalır.</p><button class="btn gold" data-go="profile">Giriş yap / hesap aç</button></div>`; return; }
  if(Cloud.user.ai===false){ el.innerHTML = head+`<div class="card"><b>AI koç henüz etkin değil.</b><p class="small mute">Sunucuya yapay zekâ anahtarı eklendiğinde burası açılacak.</p></div>`; return; }
  if(!consent){ el.innerHTML = head+`<div class="card"><h3 style="font-size:20px;font-weight:850">Başlamadan önce</h3>
    <p class="small">Sana cevap verebilmek için mesajların ve antrenman özetin (profil, haftalık plan, check-in ve antrenman kayıtların, form testi bulguların) yapay zekâ sağlayıcımız Anthropic'e (ABD) gönderilir. Strava verilerin gönderilmez. Koç doktor değildir; teşhis koymaz.</p>
    <p class="small mute">Bu izni Profil &gt; Hesap bölümünden istediğin zaman geri alabilirsin. Ayrıntılar gizlilik politikasında.</p>
    <button class="btn gold" data-act="aiConsent">Kabul ediyorum</button></div>`; return; }
  const msgs = COACH.chat.map(m=>`<div class="msg ${m.role}${m.err?' err':''}"><div class="bub">${md(m.text)}</div>${(m.actions||[]).length?`<div class="acts">${m.actions.map(a=>`<span>✓ ${esc(a)}</span>`).join('')}</div>`:''}</div>`).join('');
  el.innerHTML = head + `<div class="chat" id="chatBox">${msgs || `<div class="cempty"><p class="small mute">Örnek: “Bugün pazartesi, işim var gidemiyorum.” ya da “Deadliftte arka bacağımda ağrı var.” Başka bir uygulamadaki planını da yapıştırabilirsin.</p><div class="sugg">${COACH_SUGG.map(s=>`<button data-sugg="${esc(s)}">${esc(s)}</button>`).join('')}</div></div>`}
    ${COACH.busy?'<div class="msg assistant"><div class="bub typing"><i></i><i></i><i></i></div></div>':''}</div>
    <form class="cin" id="coachForm"><textarea id="coachIn" rows="1" maxlength="8000" placeholder="Koçuna yaz…" ${COACH.busy?'disabled':''}></textarea><button class="btn gold" type="submit" ${COACH.busy?'disabled':''} aria-label="Gönder">Gönder</button></form>
    ${COACH.remaining!=null?`<p class="tiny mute" style="text-align:center;margin:6px 0 0">Bugün ${COACH.remaining} mesaj hakkın kaldı</p>`:''}`;
  if(tab==='coach') requestAnimationFrame(()=>{ const f=$('coachForm'); f&&f.scrollIntoView({block:'end'}); });
  const ta=$('coachIn'); if(ta){ ta.addEventListener('input',()=>{ ta.style.height='auto'; ta.style.height=Math.min(160,ta.scrollHeight)+'px'; });
    ta.addEventListener('keydown',e=>{ if(e.key==='Enter' && !e.shiftKey && !('ontouchstart' in window)){ e.preventDefault(); coachSend(ta.value); } }); }
  $('coachForm').addEventListener('submit',e=>{ e.preventDefault(); coachSend($('coachIn').value); });
}

/* ---------- CANLI SESLİ KOÇ ---------- */
const LC = { ex:'auto', view:'front', on:false, stream:null, coach:null, lastRepT:0, cue:'', sum:null,
  async start(){
    Voice.unlock(); Voice.say('Kamera açılıyor. Telefonu karşına yerleştir.',{key:'intro',prio:3,cool:0});
    const ov=$('lc'); ov.classList.remove('hidden'); document.body.style.overflow='hidden';
    ov.innerHTML = `<div class="gptop"><button class="gpx" data-act="lcClose" aria-label="Kapat">✕</button><b style="flex:1" id="lcTitle">${this.ex==='auto'?'Otomatik tanıma':esc(COACH_EX[this.ex].name)+' · '+esc(COACH_EX[this.ex].views[this.view])}</b><button class="btn sm" data-act="lcMute" id="lcMute">${Voice.on?'🔊 Ses açık':'🔇 Ses kapalı'}</button></div>
      <div class="lcstage"><div class="stage mirror"><video id="lcVid" muted playsinline autoplay></video><canvas id="lcCan"></canvas></div>
        <div class="lchud"><div class="lcrep"><b id="lcRep">0</b><span>tekrar</span></div><div class="lccue" id="lcCue">Model yükleniyor…</div></div></div>
      <div class="lcbar" id="lcBar"><button class="btn gold lg" data-act="lcEnd">Seti bitir</button></div>`;
    let stream;
    try{ stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:720},height:{ideal:960}},audio:false}); }
    catch(e){ $('lcCue').textContent='Kamera açılamadı. Tarayıcı izin vermedi ya da bu ortam kamera erişimine kapalı. Uygulamanın kendi adresinde, kamera izni vererek dene.'; Voice.say('Kamera açılamadı.',{key:'camerr',prio:3,cool:0}); return; }
    if(!(await A.ensureModel())){ stream.getTracks().forEach(t=>t.stop()); $('lcCue').textContent='Analiz modeli yüklenemedi.'; return; }
    this.stream=stream; this.on=true; Pose3D.reset(); this.newSet();
    try{ navigator.wakeLock&&navigator.wakeLock.request('screen').then(l=>this.lock=l).catch(()=>{}); }catch(e){}
    const v=$('lcVid'), can=$('lcCan'); v.srcObject=stream; await v.play().catch(()=>{});
    const ctx=can.getContext('2d');
    const tick = async () => {
      if(!this.on) return;
      if(v.videoWidth){ can.width=v.videoWidth; can.height=v.videoHeight;
        const r = await Pose3D.send(v); drawPose(ctx, r.poseLandmarks, can.width, can.height);
        if(this.rec && !this.sum && this.rec.frames.length<9000) this.rec.frames.push({t:(performance.now()-this.rec.t0)/1000, lm:r.poseLandmarks?r.poseLandmarks.map(p=>({x:+p.x.toFixed(4),y:+p.y.toFixed(4),visibility:+(p.visibility??1).toFixed(2)})):null});
        if(this.coach && !this.sum){ const t=performance.now(); this.coach.update(r.poseLandmarks, r.poseWorldLandmarks, can.width, can.height, t);
          this.coach.events.forEach(ev=>this.handle(ev, t));
          if(this.coach.reps>0 && t-this.lastRepT>12000 && this.coach.state==='up') this.endSet(); }
      }
      requestAnimationFrame(tick);
    };
    tick();
  },
  newSet(){ this.coach=this.ex==='auto'?makeAutoCoach():makeCoach(this.ex,this.view); this.sum=null; this.lastRepT=performance.now(); this.startRec(); if($('lcRep')) $('lcRep').textContent='0';
    if($('lcCue')) $('lcCue').textContent='Tüm vücudun görünsün, sonra başla.';
    if($('lcBar')) $('lcBar').innerHTML='<button class="btn gold lg" data-act="lcEnd">Seti bitir</button>'; },
  /* Set kaydı: video yalnızca bu cihazın belleğinde tutulur, hiçbir yere gönderilmez */
  startRec(){
    if(this.replayUrl){ URL.revokeObjectURL(this.replayUrl); this.replayUrl=null; }
    this.rec={t0:performance.now(), frames:[], events:[], chunks:[], mr:null, mime:''};
    try{
      if(!this.stream || typeof MediaRecorder==='undefined') return;
      const mime=['video/mp4','video/webm;codecs=vp9','video/webm'].find(m=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(m))||'';
      const mr=new MediaRecorder(this.stream, mime?{mimeType:mime, videoBitsPerSecond:2500000}:undefined);
      mr.ondataavailable=e=>{ if(e.data&&e.data.size) this.rec.chunks.push(e.data); };
      mr.start(1000); this.rec.mr=mr; this.rec.mime=mr.mimeType||mime;
    }catch(e){ this.rec.mr=null; }
  },
  stopRec(){
    const R=this.rec; if(!R) return Promise.resolve(null);
    return new Promise(res=>{
      if(!R.mr || R.mr.state==='inactive') return res(R.chunks.length?URL.createObjectURL(new Blob(R.chunks,{type:R.mime})):null);
      R.mr.onstop=()=>res(R.chunks.length?URL.createObjectURL(new Blob(R.chunks,{type:R.mime||'video/mp4'})):null);
      try{ R.mr.stop(); }catch(e){ res(null); }
    });
  },
  handle(ev, t){
    if(this.rec && !this.sum && (ev.type==='cue'||ev.type==='rep') && !['seen','frame','unk','far'].includes(ev.key)) this.rec.events.push({t:(t-this.rec.t0)/1000, type:ev.type, text:ev.text, key:ev.key||'', rep:(this.coach&&this.coach.reps)||0, score:ev.score});
    if(ev.type==='detect'){ this.lastRepT=t; $('lcRep').textContent=ev.ex==='bench'?'0':'1'; $('lcCue').textContent=ev.text; if($('lcTitle')) $('lcTitle').textContent=`${COACH_EX[ev.ex].name} · ${COACH_EX[ev.ex].views[ev.view]} (otomatik)`; Voice.say([`${COACH_EX[ev.ex].name} algıladım.`, ev.ex==='bench'?'Hazır olduğunda başla.':'1'],{key:'det'+t,prio:3,cool:0}); return; }
    if(ev.type==='rep'){ this.lastRepT=t; $('lcRep').textContent=ev.text; if(ev.score!=null && $('lcCue')){ $('lcCue').textContent=`${ev.text}. tekrar · form %${ev.score}`; } const ok=Voice.say(ev.text,{key:'rep'+ev.text,prio:1,cool:0}); }
    else { $('lcCue').textContent=ev.text; Voice.say(ev.text,{key:ev.key,prio:ev.prio||2,cool:ev.cool||6000}); }
  },
  endSet(){
    if(!this.coach || this.sum) return;
    const s=this.sum=this.coach.summary();
    const say = s.bandSay ? ['Set bitti.', String(s.n), 'tekrar.', s.bandSay, s.advice&&s.advice.text] : [s.text, s.advice&&s.advice.text];
    Voice.say(say,{key:'sum'+Date.now(),prio:4,cool:0});
    $('lcCue').innerHTML=`<b>${esc(s.text)}</b>${s.advice?`<br>${esc(s.advice.text)}`:''}`;
    $('lcBar').innerHTML='<button class="btn lg" data-act="lcClose">Bitir</button><button class="btn lg" data-act="lcReplay" id="lcReplayBtn" disabled>Tekrar izle</button><button class="btn gold lg" data-act="lcNew">Yeni set</button>';
    this.stopRec().then(url=>{ this.replayUrl=url; const b=$('lcReplayBtn'); if(!b) return; if(url||this.rec.frames.length) b.disabled=false; else b.remove(); });
    if(s.n){ const list=Store.get('coachSets',[]); list.unshift({date:TODAY, ex:this.ex, view:this.view, n:s.n, issues:s.issues, advice:s.advice&&s.advice.k}); Store.set('coachSets',list.slice(0,300)); }
  },
  /* Seti tekrar izle: video + kaydedilmiş iskelet, uyarı anlarına atlama, yavaş çekim */
  SEG:{upright:[[11,23],[12,24]], swing:[[11,23],[12,24],[23,25],[24,26]], rom:[[11,13],[13,15],[12,14],[14,16]], ecc:[[11,13],[13,15],[12,14],[14,16]], flare:[[11,13],[12,14],[11,23],[12,24]], fore:[[13,15],[14,16]], bounce:[[11,13],[13,15],[12,14],[14,16]], bar:[[11,13],[13,15],[12,14],[14,16],[15,27],[16,28]], back:[[11,23],[12,24]], hips:[[23,25],[24,26],[11,23],[12,24]], lock:[[23,25],[24,26],[11,23],[12,24]],
       grip:[[13,15],[14,16]], valgus:[[23,25],[25,27],[24,26],[26,28]], depth:[[23,25],[24,26]], trunk:[[11,23],[12,24]], heel:[[27,29],[28,30],[29,31],[30,32]], lunge:[[23,25],[24,26]]},
  replay(){
    const R=this.rec; if(!R) return;
    const cues=R.events.filter(e=>e.type==='cue' && e.key!=='good');
    const box=document.createElement('div'); box.id='lcRp';
    box.style.cssText='position:absolute;inset:0;z-index:5;background:#000;display:flex;flex-direction:column';
    const SHORT={upright:'Gövde dik',swing:'Salınım',rom:'Çekiş kısa',ecc:'Hızlı iniş',bar:'Bar uzak',back:'Sırt',hips:'Kalça',lock:'Kilit',grip:'Tutuş',valgus:'Diz içe',depth:'Derinlik',trunk:'Gövde',heel:'Topuk',flare:'Dirsek açık',fore:'Bilek',bounce:'Sektirme',lunge:'Tek bacak'};
    box.innerHTML=`<div class="gptop"><button class="gpx" data-act="lcRpClose" aria-label="Kapat">✕</button><b style="flex:1;white-space:nowrap">Tekrar izle</b><button class="btn sm" data-act="lcRpZoom" id="lcRpZoom">Yakın</button><button class="btn sm" data-act="lcRpSlow" id="lcRpSlow" style="margin-left:6px">Yavaş: kapalı</button></div>
      <div class="lcstage" style="background:#000"><div class="stage mirror" style="overflow:hidden"><div id="lcRpZw" style="position:absolute;inset:0;transform-origin:0 0;transition:transform .35s ease">${this.replayUrl?`<video id="lcRpVid" playsinline muted src="${this.replayUrl}"></video>`:'<div style="position:absolute;inset:0;display:grid;place-items:center;color:#aaa;padding:20px;text-align:center;transform:scaleX(-1)">Bu tarayıcı videoyu kaydedemedi; sadece iskelet hareketi gösteriliyor.</div>'}<canvas id="lcRpCan"></canvas></div></div></div>
      <div style="padding:12px 16px 4px;background:#0b0d10">
        <div id="lcRpCue" style="font-size:16px;font-weight:600;min-height:22px">${cues.length?'Uyarı anına dokun, o tekrara yavaş çekimde gitsin.':'Bu sette form uyarısı yok.'}</div>
        ${cues.length?`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">${cues.map((e,i)=>`<button class="btn sm" data-rpi="${i}" title="${esc(e.text)}" style="background:rgba(255,77,94,.2);color:#fff;border-color:rgba(255,77,94,.55)">${e.rep?e.rep+'. tekrar · ':''}${esc(SHORT[e.key]||e.text)}</button>`).join('')}</div>`:''}
        <input id="lcRpSeek" type="range" min="0" max="1000" value="0" aria-label="Video konumu" style="width:100%;accent-color:var(--gold);margin-top:12px"></div>
      <div class="lcbar" style="background:#0b0d10"><button class="btn lg" data-act="lcRpBack">‹ 2 sn</button><button class="btn gold lg" data-act="lcRpPlay" id="lcRpPlay">Oynat</button></div>`;
    $('lc').appendChild(box);
    const v=$('lcRpVid'), can=$('lcRpCan'), ctx=can.getContext('2d');
    const dur=()=> v&&isFinite(v.duration)&&v.duration>0 ? v.duration : (R.frames.length?R.frames[R.frames.length-1].t:1);
    let clock=0, playing=false, last=0;   // video yoksa iskeleti kendi saatimizle oynat
    const now=()=> v ? v.currentTime : clock;
    const frameAt=t=>{ let lo=0,hi=R.frames.length-1; if(hi<0) return null; while(lo<hi){ const m=(lo+hi+1)>>1; if(R.frames[m].t<=t) lo=m; else hi=m-1; } return R.frames[lo]; };
    const draw=()=>{
      if(!$('lcRp')) return;
      const W=(v&&v.videoWidth)||720, H=(v&&v.videoHeight)||960; if(can.width!==W){ can.width=W; can.height=H; }
      if(!v && playing){ const n=performance.now(); clock=Math.min(dur(), clock+(n-last)/1000*(this.rpSlow?0.5:1)); last=n; if(clock>=dur()) playing=false; }
      const t=now(), f=frameAt(t), hit=cues.find(e=>Math.abs(e.t-t)<0.7);
      drawPose(ctx, f&&f.lm, W, H, hit?(this.SEG[hit.key]||[]):[]);
      $('lcRpCue').textContent = hit ? `${hit.rep?hit.rep+'. tekrar · ':''}${hit.text}` : (cues.length?'Uyarı anına dokun, o tekrara yavaş çekimde gitsin.':'Bu sette form uyarısı yok.');
      const sk=$('lcRpSeek'); if(sk && !this.rpDrag) sk.value=Math.round(1000*t/dur());
      $('lcRpPlay').textContent = (v? !v.paused : playing) ? 'Durdur' : 'Oynat';
      requestAnimationFrame(draw);
    };
    this.rp={ v, seek:t=>{ t=Math.max(0,Math.min(dur(),t)); if(v) v.currentTime=t; else clock=t; },
      toggle:()=>{ if(v){ v.paused?v.play().catch(()=>{}):v.pause(); } else { playing=!playing; last=performance.now(); if(clock>=dur()) clock=0; } },
      jump:i=>{ const e=cues[i]; this.rp.seek(e.t-1.2); if(v){ v.playbackRate=0.5; this.rpSlow=true; $('lcRpSlow').textContent='Yavaş: açık'; v.play().catch(()=>{}); } else { this.rpSlow=true; playing=true; last=performance.now(); } },
      dur };
    if(v){ v.addEventListener('loadedmetadata',()=>{ if(!isFinite(v.duration)){ v.currentTime=1e6; v.addEventListener('timeupdate',function f(){ v.removeEventListener('timeupdate',f); v.currentTime=0; }); } }); }
    $('lcRpSeek').addEventListener('input',e=>{ this.rpDrag=true; this.rp.seek(+e.target.value/1000*dur()); });
    $('lcRpSeek').addEventListener('change',()=>{ this.rpDrag=false; });
    // Sporcuya yakınlaştır: setteki tüm iskelet noktalarının sınır kutusu
    const zoomFit=()=>{
      const zw=$('lcRpZw'), st=zw&&zw.parentElement; if(!zw||!st) return;
      if(!this.rpZoom){ zw.style.transform='none'; $('lcRpZoom').textContent='Yakın'; return; }
      let x0=1,y0=1,x1=0,y1=0; R.frames.forEach(f=>{ if(!f.lm) return; f.lm.forEach((p,i)=>{ if(i<11||(p.visibility??1)<0.5) return; x0=Math.min(x0,p.x); x1=Math.max(x1,p.x); y0=Math.min(y0,p.y); y1=Math.max(y1,p.y); }); });
      if(x1<=x0||y1<=y0) return;
      const Vw=(v&&v.videoWidth)||can.width||720, Vh=(v&&v.videoHeight)||can.height||960, Cw=st.clientWidth, Ch=st.clientHeight;
      const sc=Math.max(Cw/Vw, Ch/Vh), ox=(Vw*sc-Cw)/2, oy=(Vh*sc-Ch)/2, px=0.12;
      const bx0=(x0-px)*Vw*sc-ox, bx1=(x1+px)*Vw*sc-ox, by0=(y0-px)*Vh*sc-oy, by1=(y1+px)*Vh*sc-oy;
      const z=Math.max(1, Math.min(3.2, Cw/(bx1-bx0), Ch/(by1-by0)));
      const cx=(bx0+bx1)/2, cy=(by0+by1)/2;
      let tx=Cw/2-cx*z, ty=Ch/2-cy*z; tx=Math.min(0,Math.max(Cw-Cw*z,tx)); ty=Math.min(0,Math.max(Ch-Ch*z,ty));
      zw.style.transform=`translate(${tx}px,${ty}px) scale(${z})`; $('lcRpZoom').textContent='Tüm kare';
    };
    this.rpZoom = this.rpZoom!==false; this.rp.zoom=()=>{ this.rpZoom=!this.rpZoom; zoomFit(); };
    if(v) v.addEventListener('loadeddata', zoomFit, {once:true}); setTimeout(zoomFit, 300);
    draw();
    if(cues.length) Voice.say(`${cues.length} uyarı anı var. Birine dokun, o tekrara yavaş çekimde gideyim.`,{key:'rp'+Date.now(),prio:3,cool:0});
  },
  closeReplay(silent){ const b=$('lcRp'); if(b){ const v=$('lcRpVid'); if(v) v.pause(); b.remove(); } this.rp=null; },
  stop(){ this.on=false; Voice.stop(); this.closeReplay(true); try{ this.rec&&this.rec.mr&&this.rec.mr.state!=='inactive'&&this.rec.mr.stop(); }catch(e){} if(this.replayUrl){ URL.revokeObjectURL(this.replayUrl); this.replayUrl=null; } if(this.stream){ this.stream.getTracks().forEach(t=>t.stop()); this.stream=null; } try{this.lock&&this.lock.release();}catch(e){} this.lock=null;
    $('lc').classList.add('hidden'); $('lc').innerHTML=''; document.body.style.overflow=''; }
};
/* ---------- REHBERLİ ANTRENMAN ---------- */
const numOf = v => { const m=String(v??'').match(/\d+(?:[.,]\d+)?/); return m?+m[0].replace(',','.'):null; };
function restSec(r, x){ // "2–3 dk" → 150 sn (aralığın ortası); boşsa hareketten tahmin
  const s=String(r||''), ns=(s.match(/\d+(?:[.,]\d+)?/g)||[]).map(v=>+v.replace(',','.'));
  if(ns.length){ const n=ns.length>1?(ns[0]+ns[1])/2:ns[0]; return Math.round(/dk|min/i.test(s)?n*60:n); }
  if(x){ const reps=numOf(x.reps); if(x.load && reps!=null && reps<=6) return 150; if(x.load) return 90; if(/sn|dk/.test(String(x.reps))) return 30; }
  return 60; }
let GP=null, gpTick=null, gpLock=null;
function scaleLoad(str, f){ return String(str).replace(/\d+(?:[.,]\d+)?/, m=>{ const n=+m.replace(',','.')*f, st=n>=20?2.5:1; return String(Math.max(st, Math.round(n/st)*st)).replace('.',','); }); }
function gpStart(sess){
  const ex=(sess.ex||[]).map(x=>({...x, n:Math.max(1,Math.round(numOf(x.sets)||1))}));
  if(!ex.length) return;
  const steps=[]; // kontrast eşleri sırayla: ağır set → sıçrama seti → ağır set … ; devre: istasyonlar tur tur
  if(sess.circuit){ const rounds=Math.max(...ex.map(x=>x.n)); for(let r=1;r<=rounds;r++) ex.forEach((x,i)=>{ if(r<=x.n) steps.push({i,set:r}); }); }
  else for(let i=0;i<ex.length;i++){
    if(ex[i+1] && ex[i+1].pair){ const m=Math.max(ex[i].n, ex[i+1].n); for(let k=0;k<m;k++){ if(k<ex[i].n) steps.push({i,set:k+1}); if(k<ex[i+1].n) steps.push({i:i+1,set:k+1}); } i++; }
    else for(let k=0;k<ex[i].n;k++) steps.push({i,set:k+1});
  }
  GP={name:sess.name, circuit:!!sess.circuit, ex, steps, k:0, i:0, set:1, phase:'work', restEnd:0, restTotal:0, t0:Date.now(), doneSets:0, totalSets:steps.length, skipped:0, log:[], last:null};
  try{ navigator.wakeLock&&navigator.wakeLock.request('screen').then(l=>gpLock=l).catch(()=>{}); }catch(e){}
  $('gp').classList.remove('hidden'); document.body.style.overflow='hidden'; gpRender();
  clearInterval(gpTick); gpTick=setInterval(gpTimer,250);
}
function gpClose(){ clearInterval(gpTick); GP=null; $('gp').classList.add('hidden'); document.body.style.overflow=''; try{gpLock&&gpLock.release();}catch(e){} gpLock=null; }
function gpTimer(){
  if(!GP) return;
  const el=$('gpEl'); if(el) el.textContent=fmtT(Date.now()-GP.t0);
  if(GP.phase!=='rest') return;
  const left=Math.max(0,GP.restEnd-Date.now());
  const c=$('gpCount'); if(c) c.textContent=fmtT(left+999);
  const ring=$('gpRing'); if(ring){ const L=2*Math.PI*90; ring.setAttribute('stroke-dasharray',`${L*left/(GP.restTotal*1000)} ${L}`); }
  if(left<=0){ try{navigator.vibrate&&navigator.vibrate([180,80,180]);}catch(e){} gpNextAfterRest(); }
}
function gpNextAfterRest(){ GP.phase='work'; gpRender(); }
function gpAdvance(){ // setten sonra
  const x=GP.ex[GP.i];
  GP.doneSets++; GP.last={i:GP.i, set:GP.set, ex:x.name, id:x.id, load:x.load?String(x.load).replace(/\s*\*$/,''):null, reps:x.reps, rir:null};
  { const map=(LOADMAP[profile.equip]||{})[x.id]; if(map && x.load && !/sn/.test(String(x.reps))){ GP.last.base=map[0]; GP.last.ratio=map[1]; GP.last.unit=map[2];
      const m=String(x.load).match(/(\d+(?:[.,]\d+)?)\s*kg/g), nums=(m||[]).map(t=>parseFloat(t.replace(',','.'))); GP.last.kgDone = nums.length?nums[nums.length-1]:null;
      GP.last.repsDone = rangeMax(x.reps)||null; } }
  GP.log.push(GP.last);
  if(GP.k<GP.steps.length-1){ GP.k++; const nx=GP.steps[GP.k]; GP.i=nx.i; GP.set=nx.set;
    if(GP.circuit) return gpRest(nx.set!==GP.last.set ? 105 : 25);   // istasyon geçişi 25 sn, tur sonu ~1:45
    return gpRest(Math.max(30,restSec(x.rest,x))); }
  GP.phase='end'; gpRender();
}
function gpRest(sec){ GP.adjMsg=''; GP.phase='rest'; GP.restTotal=sec; GP.restEnd=Date.now()+sec*1000; gpRender(); gpTimer(); }
function gpSkipEx(){ const cur=GP.i, before=GP.steps.length; GP.steps=GP.steps.filter((s,idx)=>idx<GP.k || s.i!==cur); GP.skipped+=before-GP.steps.length; GP.totalSets=GP.steps.length;
  if(GP.k<GP.steps.length){ GP.i=GP.steps[GP.k].i; GP.set=GP.steps[GP.k].set; GP.phase='work'; gpRender(); } else { GP.phase='end'; gpRender(); } }
const plainRIR = x => { const m=String(x.note||'').match(/RIR\s*(\d)/i); return m?`Son tekrarda ${m[1]} tekrar daha yapabilecek kadar zor olsun.`:''; };
function gpRender(){
  if(!GP) return;
  const x=GP.ex[GP.i], pct=Math.round(100*GP.doneSets/Math.max(1,GP.totalSets));
  const top=`<div class="gptop"><button class="gpx" data-act="gpExit" aria-label="Antrenmandan çık">✕</button><div class="gpprog"><div style="width:${pct}%"></div></div><span class="gpel" id="gpEl">${fmtT(Date.now()-GP.t0)}</span></div>`;
  let body='';
  if(GP.phase==='work'){
    body=`<div class="gpk">Hareket ${GP.i+1} / ${GP.ex.length}</div>
      <h2 class="disp gpname">${esc(x.name)}</h2>
      ${x.cue?`<p class="gpcue">${esc(x.cue)}</p>`:''}
      <div class="gpbig">${x.load?`<div><b>${esc(String(x.load).replace(/\s*\*$/,''))}</b><span>${x.loadEst?'deneme ağırlığı · 2–3 tekrar yedekte kalsın':'ağırlık'}</span></div>`:''}<div><b>${esc(x.reps)}</b><span>tekrar / süre</span></div></div>
      <div class="gpsets">${Array.from({length:x.n},(_,k)=>`<i class="${k<GP.set-1?'d':k===GP.set-1?'c':''}"></i>`).join('')}</div>
      <div class="gpk" style="margin-top:6px">Set ${GP.set} / ${x.n}</div>
      ${plainRIR(x)?`<p class="gpcue">${esc(plainRIR(x))}</p>`:x.note?`<p class="gpcue">${esc(x.note)}</p>`:''}
      <div class="gpact"><button class="btn gold lg" data-act="gpSet">Seti tamamladım</button><button class="gplink" data-act="gpSkip">Bu hareketi atla</button></div>`;
  } else if(GP.phase==='rest'){
    const nx=GP.ex[GP.i], same=GP.last&&GP.last.i===GP.i, nextTxt = same ? `Sıradaki: Set ${GP.set} / ${nx.n} · ${esc(nx.reps)}` : `Sıradaki${nx.pair?' (eşli sıçrama)':GP.set>1?` (Set ${GP.set}/${nx.n})`:' hareket'}: ${esc(nx.name)}`;
    body=`<div class="gpk">Dinlen</div>
      <div class="gpring"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="90" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="10"/><circle id="gpRing" cx="100" cy="100" r="90" fill="none" stroke="var(--gold)" stroke-width="10" stroke-linecap="round" transform="rotate(-90 100 100)"/></svg><b id="gpCount"></b></div>
      <p class="gpnext">${nextTxt}${nx.load?` · ${esc(String(nx.load).replace(/\s*\*$/,''))}`:''}</p>
      ${GP.last&&GP.last.base?`<div class="gpfb gpin"><p>Bu sette ne yaptın?</p><div class="row" style="justify-content:center;gap:10px;flex-wrap:nowrap">
        <label style="width:110px"><input id="gpKg" type="number" inputmode="decimal" min="0" max="500" step="0.5" value="${GP.last.kgDone??''}" placeholder="kg" style="text-align:center;font-size:20px;font-weight:700"><span class="tiny" style="display:block;text-align:center;opacity:.8">${GP.last.unit==='db'?'kg (el başı)':'kg'}</span></label>
        <label style="width:90px"><input id="gpRp" type="number" inputmode="numeric" min="0" max="50" value="${GP.last.repsDone??''}" placeholder="tekrar" style="text-align:center;font-size:20px;font-weight:700"><span class="tiny" style="display:block;text-align:center;opacity:.8">tekrar</span></label></div></div>`:''}
      ${GP.last?`<div class="gpfb"><p>Son set nasıldı?</p><div class="row">${[[4,'Çok kolaydı'],[2,'Tam kıvamında'],[0,'Çok zordu'],[-1,'Tamamlayamadım']].map(([v,l])=>`<button data-gpfb="${v}" aria-pressed="${GP.last.rir===v}">${l}</button>`).join('')}</div>${GP.adjMsg?`<div class="gpadj">${esc(GP.adjMsg)}</div>`:''}</div>`:''}
      <div class="gpact row" style="justify-content:center"><button class="btn lg" data-act="gpPlus">+15 sn</button><button class="btn gold lg" data-act="gpGo">Dinlenmeyi geç</button></div>`;
  } else {
    const min=Math.max(1,Math.round((Date.now()-GP.t0)/60000));
    body=`<div class="gpk">Antrenman bitti</div><h2 class="disp gpname">Harika iş.</h2>
      <div class="gpbig"><div><b>${min}</b><span>dakika</span></div><div><b>${GP.doneSets}</b><span>set</span></div></div>
      <p class="gpcue" style="margin-top:18px">Ne kadar zordu?</p>
      <div class="gprpe">${[['3','Kolay'],['5','Orta'],['7','Zor'],['9','Çok zor']].map(([v,l])=>`<button data-gprpe="${v}">${l}</button>`).join('')}</div>`;
  }
  $('gp').innerHTML=top+`<div class="gpbody">${body}</div>`;
  const kI=$('gpKg'), rI=$('gpRp'); if(kI&&GP.last){ kI.addEventListener('input',()=>{ GP.last.kgDone=+kI.value||null;
      const nx=GP.ex[GP.i]; if(nx && nx.id===GP.last.id && GP.last.kgDone){ const kg=GP.last.kgDone; nx.load = GP.last.unit==='db' ? `2 × ${kg} kg dambıl` : GP.last.unit==='db1' ? `${kg} kg dambıl` : `${String(kg).replace('.',',')} kg`; nx.loadEst=false;
        const el=document.querySelector('#gp .gpnext'); if(el) el.textContent = el.textContent.replace(/ · [^·]*kg.*$/,'') + ' · ' + nx.load; } }); rI.addEventListener('input',()=>{ GP.last.repsDone=+rI.value||null; }); }
  if(GP.phase==='rest') gpTimer();
}
function gpFinish(rpe){
  const min=Math.max(1,Math.round((Date.now()-GP.t0)/60000)), name=GP.name;
  const setLog=GP.log.map(s=>({ex:s.ex, kg:s.load, tekrar:s.reps, rir:s.rir}));
  const list=Store.get('sessions',[]); list.unshift({date:TODAY, start:new Date(GP.t0).toISOString(), name, minutes:min, rpe, load:rpe*min, source:'rehber', sets:GP.doneSets, setLog}); Store.set('sessions',list.slice(0,1000));
  // Girilen set verisinden tahmini maksimum (Epley): sonraki antrenmanların yükleri buna göre
  const est={}; GP.log.filter(x=>x.base && x.kgDone>0 && x.repsDone>0 && x.repsDone<=20).forEach(x=>{ const rir = x.rir==null ? 2 : Math.max(0,x.rir);
    const rm = x.kgDone/(x.ratio*(1/(1+(x.repsDone+rir)/30))); if(!est[x.base] || rm>est[x.base]) est[x.base]=rm; });
  const upd=Object.keys(est);
  if(upd.length){ profile.lifts=profile.lifts||{}; profile.liftAdj=profile.liftAdj||{}; upd.forEach(b=>{ profile.lifts[b]={w:String(Math.round(est[b]/(1+1/30))), s:'1', r:'1', from:'log', date:TODAY}; profile.liftAdj[b]=1; }); Store.set('profile',profile); }
  const fb=GP.log.filter(s=>s.rir!=null && s.load && !(s.base && est[s.base])), byBase={};
  fb.forEach(s=>{ const b=((LOADMAP[profile.equip]||{})[s.id]||[])[0]; if(b) (byBase[b]=byBase[b]||[]).push(s.rir); });
  const auto=Object.keys(byBase).length;
  if(auto){ profile.liftAdj=profile.liftAdj||{}; Object.entries(byBase).forEach(([b,r])=>{ const f = r.includes(-1)?0.95 : r.reduce((x,y)=>x+y,0)/r.length>=3.5?1.025 : 1; profile.liftAdj[b]=Math.round((+(profile.liftAdj[b])||1)*f*1000)/1000; }); Store.set('profile',profile); }
  gpClose();
  const w=weekState(); w.done=[...new Set([...(w.done||[]), dowIdx()])]; saveWeek(w);
  renderToday(); renderPlan();
  const NM={squat:'Squat',dl:'Deadlift',bench:'Bench press',row:'Row'};
  if(upd.length) toast('Kaydedildi. Girdiğin setlere göre sonraki kilolar ayarlandı: '+upd.map(b=>`${NM[b]||b} ~${Math.round(est[b])} kg maks.`).join(', '));
  else if(auto) toast('Antrenman kaydedildi. Set geri bildirimlerine göre sonraki kilolar ayarlandı.'); else askLoadFeedback();
}
function askRunFeedback(){
  const s=plan().week[dowIdx()];
  if(!s || s.cat!=='run'){ return askLoadFeedback(); }
  RFB={feel:null, lim:null, hard:s.kind==='hard'};
  paintRunFb(); $('dlg').classList.remove('hidden');
}
let RFB=null;
function paintRunFb(){
  const o=(k,v,b,t)=>`<button class="opt" data-rfb="${k}:${v}" aria-pressed="${RFB[k]===v}" style="${RFB[k]===v?'border-color:var(--gold);background:color-mix(in srgb,var(--gold) 8%,var(--card))':''}"><div><b>${b}</b>${t?`<span>${t}</span>`:''}</div></button>`;
  $('dlgBox').innerHTML = `<h3 style="font-size:20px;font-weight:900;margin-bottom:6px">Koşu nasıldı?</h3>
    <div class="grid" style="gap:8px">${o('feel','easy','Kolay geldi','Daha uzun ya da biraz daha hızlı koşabilirdim')}${o('feel','ok','Tam kıvamında','Planlanan zorlukta')}${o('feel','hard','Zor geldi','Zorlandım, tempoyu tutmakta güçlük çektim')}</div>
    <h3 style="font-size:17px;font-weight:800;margin:16px 0 6px">En çok ne zorlandı?</h3>
    <div class="grid" style="gap:8px;grid-template-columns:1fr 1fr">${o('lim','breath','Nefesim','')}${o('lim','legs','Bacak kaslarım','')}${o('lim','pain','Ayak, diz ya da eklem ağrısı','')}${o('lim','none','Hiçbiri','')}</div>
    ${RFB.lim==='pain'?painPickHTML():''}
    <button class="btn gold" style="width:100%;margin-top:14px" data-act="rfbSave" ${RFB.feel&&RFB.lim&&(RFB.lim!=='pain'||(RFB.areas||[]).length)?'':'disabled'}>Kaydet</button>`;
}
function painPickHTML(){
  const sel=new Set(RFB.areas||[]), on=k=>sel.has(k);
  // Basit ön/arka alt beden çizimi; dokunulabilir bölgeler
  const spot=(k,cx,cy,rx,ry)=>`<ellipse data-act="rpaPick" data-rpa="${k}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" class="pspot ${on(k)?'on':''}"/>`;
  const legs=x=>`<path d="M${x-34} 20 h68 l-4 70 h-60z" class="pbody"/><rect x="${x-32}" y="88" width="26" height="150" rx="12" class="pbody"/><rect x="${x+6}" y="88" width="26" height="150" rx="12" class="pbody"/><ellipse cx="${x-19}" cy="246" rx="15" ry="7" class="pbody"/><ellipse cx="${x+19}" cy="246" rx="15" ry="7" class="pbody"/>`;
  return `<h3 style="font-size:17px;font-weight:800;margin:16px 0 4px">Nerede ağrıyor?</h3><p class="tiny mute" style="margin:0 0 6px">Çizimde ağrıyan bölgeye dokun. Birden fazla seçebilirsin.</p>
  <div class="pfig"><svg viewBox="0 0 300 262" role="group" aria-label="Ağrı bölgesi seçimi">
    <text x="75" y="12" class="plab">Ön</text><text x="225" y="12" class="plab">Arka</text>
    ${legs(75)}${legs(225)}
    ${spot('hip',75,40,30,14)}${spot('kneeout',47,140,9,14)}${spot('kneefront',56,150,10,11)}${spot('kneefront',94,150,10,11)}${spot('kneeout',103,140,9,14)}
    ${spot('shin',58,195,8,28)}${spot('shin',92,195,8,28)}
    ${spot('back',225,32,26,10)}${spot('hip',225,62,30,12)}${spot('ham',206,115,11,24)}${spot('ham',244,115,11,24)}
    ${spot('calf',206,190,11,26)}${spot('calf',244,190,11,26)}${spot('heel',206,246,12,7)}${spot('heel',244,246,12,7)}
  </svg></div>
  <div class="chips" style="margin-top:6px">${PAIN_AREAS.map(a=>`<button class="chip" data-rpa="${a.k}" aria-pressed="${on(a.k)}" style="${on(a.k)?'background:var(--risk);color:#fff;border-color:var(--risk)':''}">${esc(a.name)}</button>`).join('')}</div>`;
}
function saveRunFb(){
  const {feel, lim, hard}=RFB; let adj=+profile.runAdj||1, note='', msg='';
  if(lim==='pain'){ adj*=0.85; note='Son koşuda ağrı bildirdin: koşu hacmi azaltıldı. Ağrı 3 günden uzun sürer, koşarken artar ya da topallatırsa koşuya ara ver ve bir uzmana görün.'; msg='Ağrı bildirdin: hacmi azalttık. Ağrı sürerse ara ver ve bir uzmana görün.'; }
  else if(feel==='hard'){ adj*=0.92; note = lim==='breath' && !hard ? 'Kolay koşuda nefesin zorlandı: tempo fazla hızlı. Kolay koşuları cümle kurabileceğin hızda tut, gerekirse yürüyüş araları ver.' : lim==='legs' ? 'Bacakların zorlandı: kas dayanıklılığı sınırlıyor. Kuvvet bloklarını atlama; koşu hacmi kısa süreliğine azaltıldı.' : 'Son koşu zor geldi: koşu hacmi biraz azaltıldı.'; msg='Zor geldi: sonraki koşular biraz hafifletildi.'; }
  else if(feel==='easy' && lim==='none'){ adj*=1.05; note='Koşular kolay geliyor: hacim kademeli olarak artırılıyor (haftada en fazla %10).'; msg='Kolay geldi: hacmi biraz artırdık.'; }
  else if(feel==='easy' && lim==='breath'){ note='Bacakların rahat, nefesin sınırlıyor: aerobik tabanın gelişmeye açık. Kolay koşularda Zone 2’de kal; hız sonra gelecek.'; msg='Kaydedildi. Bacakların rahat, nefes sınırlıyor: önce aerobik taban.'; }
  else { msg='Kaydedildi. Plan aynı tempoda devam ediyor.'; }
  profile.runAdj=Math.round(Math.min(1.2,Math.max(0.7,adj))*1000)/1000; if(note) profile.runNote=note;
  if(lim==='pain' && (RFB.areas||[]).length){ const keep=(profile.painAreas||[]).filter(x=>!RFB.areas.includes(x.k)); profile.painAreas=[...keep, ...RFB.areas.map(k=>({k, date:TODAY}))];
    const nm=RFB.areas.map(k=>(PAIN_AREAS.find(a=>a.k===k)||{}).name).filter(Boolean).join(', ');
    msg=`${nm}: hacmi azalttık ve destekleyici kas programını planına ekledik. Ağrı sürerse ara ver ve bir uzmana görün.`; }
  profile.runFb=[...(profile.runFb||[]), {date:TODAY, feel, lim, areas:RFB.areas||[]}].slice(-12);
  Store.set('profile',profile); $('dlg').classList.add('hidden'); renderToday(); renderPlan(); toast(msg);
  const s=plan().week[dowIdx()]; if(s && (s.ex||[]).some(x=>x.load)) setTimeout(askLoadFeedback, 700);
}
function askLoadFeedback(){
  const s=plan().week[dowIdx()], bases=[...new Set(((s&&s.ex)||[]).filter(x=>x.load).map(x=>((LOADMAP[profile.equip]||{})[x.id]||[])[0]).filter(Boolean))];
  if(!bases.length){ toast('Harika, kaydedildi.'); return; }
  $('dlgBox').innerHTML = `<h3 style="font-size:20px;font-weight:900;margin-bottom:6px">Ağırlıklar nasıldı?</h3><p class="small mute" style="margin:0 0 12px">Cevabına göre sonraki seansların kilolarını ayarlarız.</p>
    <div class="grid" style="gap:8px"><button class="opt" data-lfb="1.025"><div><b>Kolay geldi</b><span>Daha fazla tekrar yapabilirdim → kilo %2,5 artar</span></div></button>
    <button class="opt" data-lfb="1"><div><b>Tam kıvamında</b><span>Son tekrarlar zordu ama form bozulmadı → aynı kalır</span></div></button>
    <button class="opt" data-lfb="0.95"><div><b>Zor geldi</b><span>Tekrarları zor tamamladım ya da form bozuldu → kilo %5 azalır</span></div></button></div>`;
  $('dlgBox').dataset.bases = bases.join(','); $('dlg').classList.remove('hidden');
}

/* ---------- HIZLI CHECK-IN ---------- */
const QC_SCALES = {
  sq:['Uykun nasıldı?',[['😫','Çok kötü'],['😕','Kötü'],['😐','İdare eder'],['🙂','İyi'],['😴','Çok iyi']]],
  sore:['Kaslarında ağrı var mı?',[['💪','Hiç yok'],['🙂','Biraz'],['😐','Orta'],['😣','Epey'],['🥵','Çok fazla']]],
  stress:['Stres seviyen?',[['😌','Çok az'],['🙂','Az'],['😐','Orta'],['😟','Yüksek'],['😫','Çok yüksek']]],
  energy:['Enerjin ve motivasyonun?',[['🪫','Çok düşük'],['😕','Düşük'],['😐','Normal'],['🙂','İyi'],['⚡','Çok yüksek']]]
};
let QC=null;
function qcStart(){
  const en=todayEntry(), d=en?{...draft(),...en, rpe:'', min:''}:draft();
  const hasWatch = HR.status==='connected' || (Wear.info&&Wear.info.connections&&Wear.info.connections.length) || d.hrv || d.rhr || ((Store.get('wearPref',{})||{}).mode && (Store.get('wearPref',{})||{}).mode!=='manual');
  const steps=['sleep','sq','sore','stress','energy','ill'];
  if(d.rpe===''||d.rpe==null) steps.push('yday');
  if(hasWatch) steps.push('watch');
  QC={d, steps, k:0}; $('qc').classList.remove('hidden'); document.body.style.overflow='hidden'; qcRender();
}
function qcClose(){ QC=null; $('qc').classList.add('hidden'); document.body.style.overflow=''; }
function qcRender(){
  const st=QC.steps[QC.k], d=QC.d, pct=Math.round(100*QC.k/QC.steps.length);
  let b='';
  if(st==='sleep') b=`<h2 class="disp qch">Kaç saat uyudun?</h2><div class="num"><button data-qcs="-0.5" aria-label="Azalt">−</button><output id="qcSleep">${(+d.sleep||7.5).toLocaleString('tr-TR')}</output><button data-qcs="0.5" aria-label="Artır">+</button></div><p class="small mute" style="text-align:center">saat</p>${d._wsrc?`<p class="tiny mute" style="text-align:center">Saatinden geldi, gerekirse düzelt.</p>`:''}<div class="qcnext"><button class="btn gold lg" data-qcnext="1">Devam</button></div>`;
  else if(QC_SCALES[st]){ const [q,opts]=QC_SCALES[st]; b=`<h2 class="disp qch">${q}</h2><div class="qcopts">${opts.map(([em,l],i)=>`<button data-qcv="${i+1}" aria-pressed="${+d[st]===i+1}"><span class="em">${em}</span>${l}</button>`).join('')}</div>`; }
  else if(st==='ill') b=`<h2 class="disp qch">Ateş, boğaz ağrısı ya da hastalık belirtin var mı?</h2><div class="qcopts two"><button data-qcill="0" aria-pressed="${!d.ill}"><span class="em">👍</span>Hayır, iyiyim</button><button data-qcill="1" aria-pressed="${!!d.ill}"><span class="em">🤒</span>Evet, var</button></div>`;
  else if(st==='yday') b=`<h2 class="disp qch">Dün antrenman yaptın mı?</h2><div class="qcopts">${[['0','🛋️','Yapmadım'],['3','🚶','Hafifti'],['5','🏃','Orta'],['7','🔥','Zordu'],['9','🥵','Çok zordu']].map(([v,em,l])=>`<button data-qcy="${v}"><span class="em">${em}</span>${l}</button>`).join('')}</div>
    <label style="display:block;margin-top:16px"><span class="small mute">Yaptıysan yaklaşık kaç dakika?</span><input id="qcMin" type="number" inputmode="numeric" min="0" max="400" value="${esc(d.min||45)}"></label>`;
  else if(st==='watch') b=`<h2 class="disp qch">Saatindeki değerler</h2><p class="q small mute">İsteğe bağlı. Bilmiyorsan boş bırak.</p><div class="f3"><label><span class="l">Gece HRV (ms)</span><input id="qcHrv" type="number" inputmode="numeric" value="${esc(d.hrv)}"></label><label><span class="l">Dinlenik nabız</span><input id="qcRhr" type="number" inputmode="numeric" value="${esc(d.rhr)}"></label></div><div class="qcnext"><button class="btn gold lg" data-qcnext="1">Bitir</button></div>`;
  $('qc').innerHTML=`<div class="gptop"><button class="gpx dark" data-act="qcExit" aria-label="Kapat">✕</button><div class="gpprog light"><div style="width:${pct}%"></div></div><span class="tiny mute">${QC.k+1}/${QC.steps.length}</span></div><div class="qcbody">${QC.k?`<button class="gplink dark" data-qcback="1">‹ Geri</button>`:''}${b}</div>`;
}
function qcNext(){
  const st=QC.steps[QC.k];
  if(st==='watch'){ QC.d.hrv=$('qcHrv').value; QC.d.rhr=$('qcRhr').value; }
  if(QC.k<QC.steps.length-1){ QC.k++; return qcRender(); }
  Store.set('draft',QC.d); qcClose(); saveCheckin(); toast('Check-in kaydedildi. Bugünkü seans buna göre ayarlandı.');
}

/* ---------- Olaylar ---------- */
document.addEventListener('click', e=>{
  const t = e.target.closest('button,[data-act]'); if(!t) return;
  const d = t.dataset;
  if(t.closest('#onb')) return obClick(t);
  if(t.id==='enterBtn') return enter();
  if(d.pick){ profile.branch=d.pick; profile.saved=true; Store.set('profile',profile); renderAllTabs(); return $('splash').classList.contains('hidden') ? go('plan') : enter('plan'); }
  if(t.id==='homeBtn'||t.id==='homeBtn2'){ return go('today'); }
  if(t.id==='backBtn'){ if(history.state&&history.state.fc){ history.back(); } else goBack(); return; }
  if(d.go){ if($('splash').classList.contains('hidden')) go(d.go); else enter(d.go); return; }
  if(d.nav && d.act){ /* nav + eylem (Koş): eylem çalışsın */ }
  else if(d.nav) return go(d.nav);
  if(t.closest('#gp')){ if(!GP) return;
    if(d.act==='gpSet') return gpAdvance();
    if(d.act==='gpSkip') return gpSkipEx();
    if(d.act==='gpGo') return gpNextAfterRest();
    if(d.gpfb!=null && GP.last){ const v=+d.gpfb; GP.last.rir=v; const nx=GP.ex[GP.i];
      if(GP.last.i===GP.i && nx.load && (v>=4 || v===-1)){ const f=v>=4?1.05:0.9, old=String(nx.load).replace(/\s*\*$/,''); nx.load=scaleLoad(old,f); GP.adjMsg = `Sonraki set: ${old} → ${nx.load}`; }
      else GP.adjMsg = v===-1 ? 'Sorun değil; sonraki hareketlerde formu koru.' : v===0 ? 'Not edildi. Bir sonraki sette formunu koru.' : 'Not edildi.';
      return gpRender(); }
    if(d.act==='gpPlus'){ GP.restEnd+=15000; GP.restTotal+=15; return gpTimer(); }
    if(d.gprpe) return gpFinish(+d.gprpe);
    if(d.act==='gpExit'){ if(GP.doneSets===0 || GP.phase==='end'){ gpClose(); return; } return dialog('<h3 style="font-size:20px;font-weight:900;margin-bottom:6px">Antrenmanı bitirmek istiyor musun?</h3><p class="small mute">Yaptığın setler kaydedilecek.</p>', ()=>{ GP.phase='end'; gpRender(); }, 'Bitir ve kaydet', 'Devam et'); }
    return; }
  if(t.closest('#qc')){ if(!QC) return; const st=QC.steps[QC.k];
    if(d.act==='qcExit') return qcClose();
    if(d.qcback){ QC.k=Math.max(0,QC.k-1); return qcRender(); }
    if(d.qcs){ QC.d.sleep=Math.min(14,Math.max(0,(+QC.d.sleep||7.5)+(+d.qcs))); $('qcSleep').textContent=QC.d.sleep.toLocaleString('tr-TR'); return; }
    if(d.qcnext) return qcNext();
    if(d.qcv){ QC.d[st]=+d.qcv; t.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===t)); return setTimeout(qcNext,220); }
    if(d.qcill!=null){ QC.d.ill=d.qcill==='1'; t.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===t)); return setTimeout(qcNext,220); }
    if(d.qcy!=null){ QC.d.rpe=+d.qcy; QC.d.min= +d.qcy===0 ? 0 : (+$('qcMin').value||0); return setTimeout(qcNext,150); }
    return; }
  if(t.closest('#lc')){
    if(d.act==='bdScanClose') return BD.scanStop();
    if(d.act==='lcClose') return LC.stop();
    if(d.act==='lcEnd') return LC.endSet();
    if(d.act==='lcReplay') return LC.replay();
    if(d.act==='lcRpClose') return LC.closeReplay();
    if(d.act==='lcRpPlay') return LC.rp&&LC.rp.toggle();
    if(d.act==='lcRpZoom') return LC.rp&&LC.rp.zoom();
    if(d.act==='lcRpBack') return LC.rp&&LC.rp.seek((LC.rp.v?LC.rp.v.currentTime:0)-2);
    if(d.act==='lcRpSlow'){ LC.rpSlow=!LC.rpSlow; if(LC.rp&&LC.rp.v) LC.rp.v.playbackRate=LC.rpSlow?0.5:1; t.textContent='Yavaş: '+(LC.rpSlow?'açık':'kapalı'); return; }
    if(d.rpi!=null) return LC.rp&&LC.rp.jump(+d.rpi);
    if(d.act==='lcNew'){ LC.newSet(); Voice.say('Yeni set. Hazır olduğunda başla.',{key:'new'+Date.now(),prio:3,cool:0}); return; }
    if(d.act==='lcMute'){ Voice.on=!Voice.on; if(!Voice.on) Voice.stop(); t.textContent=Voice.on?'🔊 Ses açık':'🔇 Ses kapalı'; return; }
    return; }
  if(d.amode){ A.mode=d.amode; if(d.amode==='auto') LC.ex='auto'; A.stopLive&&A.stopLive(); return A.render(); }
  if(d.lcex){ LC.ex=d.lcex; if(LC.ex!=='auto') LC.view=Object.keys(COACH_EX[LC.ex].views)[0]; return A.render(); }
  if(d.lcview){ LC.view=d.lcview; return A.render(); }
  if(d.act==='lcStart') return anaGate(()=>withConsent(()=>{ anaUse(); LC.start(); }));
  if(d.act==='imgZoom'){ e.preventDefault&&e.preventDefault(); let z=document.getElementById('imgZ'); if(!z){ z=document.createElement('div'); z.id='imgZ'; z.addEventListener('click',()=>z.remove()); }
    z.innerHTML=`<div class="izb"><img src="${d.src}" alt=""><b>${esc(d.t||'')}</b><span>Kapatmak için dokun</span></div>`; document.body.appendChild(z); return; }
  if(d.act==='goalDays'){ const v=+d.v; if(v>=2&&v<=6){ profile.days=v; Store.set('profile',profile); renderToday(); renderPlan(); try{ if(tab==='profile') renderProfile(); }catch(e){} toast(`Haftada ${v} gün: planın yeniden kuruldu. Zorlu günler yine yan yana gelmez.`); } return; }
  if(d.act==='libG'){ LIB_G=d.g; LIB_OPEN=null; return renderGR(); }
  if(d.act==='libOpen'){ LIB_OPEN = LIB_OPEN===d.id?null:d.id; return renderGR(); }
  if(d.act==='libGo'){ const x=libRuns().find(z=>z.id===d.id); if(x) trStart({name:x.n, steps:x.steps, lib:true}, 'LIB_'+x.id); return; }
  if(d.act==='libOut'){ const x=libRuns().find(z=>z.id===d.id); if(!x) return; const w=x.steps.filter(z=>z.kind==='work'), tk=(w[0]||x.steps.find(z=>z.kind==='easy')||x.steps[0]).kmh;
    window.GR_LIB={name:x.n, pace:paceOf(tk*1000/60), easy:!w.length}; toast(`${x.n}: ${w.length?'çalışma bölümlerinde hedef tempo':'hedef tempo'} ${paceOf(tk*1000/60)} /km. Kaydı başlatınca seni yönlendiririm.`); window.scrollTo({top:0,behavior:'smooth'}); return renderGR(); }
  if(d.act==='trAdj') return trAdj(+d.v);
  if(d.act==='trFeel') return trFeel(d.v);
  if(d.act==='trPain') return trPainOpen();
  if(d.act==='trPainNo') return trPainClose();
  if(d.act==='trCoolNow'){ trPainClose(true); return trCoolNow(); }
  if(d.act==='trPainEnd'){ trPainClose(true); return trFinish(false); }
  if(d.act==='trStr'){ const s=TR&&TR.ex; trClose(); if(s) gpStart(s); return; }
  if(d.act==='trPause'){ return trPauseToggle(); }
  if(d.act==='trEnd'){ if(TR && trEl()<trTotal()-30 && !confirm('Antrenmanı şimdi bitirip yapılan kısmı kaydedeyim mi?')) return; return trFinish(false); }
  if(d.act==='trRpe'){ if(TR&&TR.saved){ const v=+d.v, list=Store.get('sessions',[])||[], r=list.find(z=>z.start===TR.saved.start); TR.saved.rpe=v; if(r){ r.rpe=v; r.load=v*r.minutes; Store.set('sessions',list); } trSummary(); } return; }
  if(d.act==='trDone'){ trClose(); if(d.to==='acts'){ ACTS.sel=null; renderActs(); return go('acts'); } return; }
  if(d.act==='trToday'){ const w=weekState(); w.surf={...(w.surf||{}), [dowIdx()]:'tm'}; saveWeek(w); renderPlan(); renderToday(); }
  if(d.act==='gpStart'||d.act==='trToday'){ const _dw=dowIdx(), _base=plan().week[_dw], _s=todayAdapt(_base, todayEntry()?readiness(todayEntry(),hist):null).sess;
    if(_s && _s.cat==='run'){ const surf=((weekState().surf||{})[_dw]) || (profile.ans||{}).surf, hasEx=!!(_s.ex&&_s.ex.length); if(surf==='out' && !hasEx){ renderGR(); return go('gps'); } if(surf!=='out' && trStart(_s, _s.sid||(_base&&_base.sid))) return; }
    const s=_s; if(s&&s.ex&&s.ex.length) gpStart(s); else { Session.start((s&&s.name||'Antrenman').slice(0,60)); renderToday(); $('liveCard')&&$('liveCard').scrollIntoView({behavior:'smooth',block:'center'}); } return; }
  if(d.act==='aiConsent'){ Store.set('aiConsent', true); return renderCoach(); }
  if(d.act==='aiRevoke'){ Store.set('aiConsent', false); COACH.chat=[]; coachSave(); renderProfile(); renderCoach(); toast('AI koç izni geri alındı; sohbet geçmişi bu cihazdan silindi.'); return; }
  if(d.act==='aiUsage'){ Cloud.api('/admin/ai-usage?days=30').then(u=>{ $('aiUsageBox').innerHTML=`<div class="card" style="margin-top:10px;overflow:auto"><p class="small"><b>Son 30 gün:</b> ${u.total.msgs} mesaj · ${(u.total.in_tok/1000).toFixed(0)}K giriş + ${(u.total.out_tok/1000).toFixed(0)}K çıkış token · <b>$${u.total.cost_usd.toFixed(3)}</b> (${esc(u.model)})</p>
      <table class="small" style="width:100%;border-collapse:collapse"><tr style="text-align:left"><th>Kullanıcı</th><th>Plan</th><th>Mesaj</th><th>Gün</th><th>Maliyet</th></tr>${u.users.map(x=>`<tr style="border-top:1px solid var(--line)"><td>${esc(x.email||x.user_id)}</td><td>${esc(x.plan||'')}</td><td>${x.msgs}</td><td>${x.active_days}</td><td>$${x.cost_usd.toFixed(4)}</td></tr>`).join('')}</table></div>`; }).catch(e=>toast(e.message)); return; }
  if(d.act==='coachClear'){ COACH.chat=[]; coachSave(); return renderCoach(); }
  if(d.sugg){ const ta=$('coachIn'); if(ta){ ta.value=d.sugg; ta.focus(); } return; }
  if(d.act==='qcStart') return qcStart();
  if(d.act==='startToday'){ profile.startDate=TODAY; Store.set('profile',profile); Store.set('week',null); renderToday(); renderPlan(); toast('Program bugün başladı.'); return; }
  if(d.act==='pullToday'){ const w=weekState(); w.pull=dowIdx(); saveWeek(w); renderToday(); renderPlan();
    const s=plan().week[dowIdx()]; toast(s&&!s.rest ? `Bugüne “${s.name}” koyduk; haftanın geri kalanı buna göre yeniden dağıtıldı.` : 'Bugün meşgul ya da maç günü olarak işaretli; önce Plan sekmesinden günü müsait yap.'); return; }
  if(d.act==='exToggle'){ const el=$('exDetail'); el.classList.toggle('hidden'); t.textContent=el.classList.contains('hidden')?'Hareketleri gör':'Hareketleri gizle'; return; }
  if(d.scale){ const dr=readDraft(); dr[d.scale]=+d.v; Store.set('draft',dr); t.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed', b===t)); return; }
  if(d.act==='saveCheckin') return saveCheckin();
  if(d.act==='editCheckin') return qcStart();
  if(d.act==='loadDemo'){ hist = hist.filter(h=>!h.demo).concat(demoHistory().filter(x=>!hist.some(h=>h.date===x.date))); Store.set('checkins',hist); renderToday(); renderPlan(); return; }
  if(d.act==='clearDemo'){ hist = hist.filter(h=>!h.demo); Store.set('checkins',hist); renderToday(); renderPlan(); return; }
  if(d.branch){ readProfile(); profile.branch=d.branch; return saveProfile(true); }
  if(d.goal4){ readProfile(); const x={branch:profile.branch, ans:{...(profile.ans||{})}}; applyGoal(x, d.goal4); profile.branch=x.branch; profile.ans=x.ans; return saveProfile(true); }
  if(d.set){ readProfile(); profile[d.set] = d.set==='days' ? +d.v : d.v; return saveProfile(true); }
  if(d.ws){
    const close=()=>$('dlg').classList.add('hidden');
    if(d.ws==='later') return close();
    if(d.ws==='manual'){ Store.set('wearPref',{mode:'manual', asked:TODAY}, true); close(); toast('Tamam. Saat bağlamak istersen Bugün sekmesindeki “Saat” butonunu kullan.'); return; }
    if(d.ws==='account'){ close(); go('profile'); setTimeout(()=>$('ac_email')&&$('ac_email').scrollIntoView({behavior:'smooth',block:'center'}),200); return; }
    if(d.ws==='ble'){ HR.connect().then(()=>{ close(); go('today'); renderToday(); toast('Bağlandı: '+HR.name); }).catch(err=>{ if(err.name!=='NotFoundError') toast(err.message); }); return; }
  }
  if(d.act==='wearSheet') return wearSheet();
  if(d.recday!=null){ const k=+d.recday, r=profile.recurring=profile.recurring||{busy:[],match:[]}; r.busy=r.busy||[]; r.match=r.match||[];
    if(r.match.includes(k)) r.match=r.match.filter(x=>x!==k); else if(r.busy.includes(k)){ r.busy=r.busy.filter(x=>x!==k); r.match.push(k); } else r.busy.push(k);
    Store.set('profile',profile); renderProfile(); renderPlan(); renderToday(); return; }
  if(d.wkday!=null){ const w=cycleDay(weekState(), +d.wkday, profile.recurring); saveWeek(w); renderPlan(); renderToday(); return; }
  if(d.act==='wkReset'){ const w=weekState(); w.busy=[]; w.match=[]; w.free=[]; saveWeek(w); renderPlan(); renderToday(); return; }
  if(d.act==='wkRecurring'){ const e2=effWeek(); profile.recurring={busy:e2.busy, match:e2.match}; Store.set('profile',profile); const w=weekState(); w.busy=[]; w.match=[]; w.free=[]; saveWeek(w); renderPlan(); renderToday(); renderProfile(); toast('Sabit haftalık programın kaydedildi; her hafta buna göre planlanacak.'); return; }
  if(d.act==='dayDone'){ const w=weekState(); w.done=[...new Set([...(w.done||[]), dowIdx()])]; saveWeek(w); renderToday(); renderPlan(); return askRunFeedback(); }
  if(d.lfb){ const f=+d.lfb, bases=($('dlgBox').dataset.bases||'').split(',').filter(Boolean); profile.liftAdj=profile.liftAdj||{};
    bases.forEach(k=>profile.liftAdj[k]=Math.round((+(profile.liftAdj[k])||1)*f*1000)/1000); Store.set('profile',profile); $('dlg').classList.add('hidden'); renderToday(); renderPlan();
    toast(f>1?'Sonraki seanslarda kilolar biraz artırıldı.':f<1?'Sonraki seanslarda kilolar hafifletildi. Formun her zaman öncelikli.':'Kilolar aynı kalıyor. Güzel iş.'); return; }
  if(d.rpa){ const a=new Set(RFB.areas||[]); a.has(d.rpa)?a.delete(d.rpa):a.add(d.rpa); RFB.areas=[...a]; return paintRunFb(); }
  if(d.rfb){ const [k,v]=d.rfb.split(':'); RFB[k]=v; return paintRunFb(); }
  if(d.act==='rfbSave'){ return saveRunFb(); }
  if(d.act==='raceClear'){ delete profile.race; profile.goalDate=''; Store.set('profile',profile); raceGoalSync(true); renderRaces(); renderPlan(); renderToday(); return toast('Hedef yarış kaldırıldı.'); }
  if(d.act==='raceCustom'){ const n=($('rc_name').value||'').trim(), dt=$('rc_date').value, ds=$('rc_dist').value; if(!n||!dt) return toast('Yarış adını ve tarihini gir.'); if(dt<=TODAY) return toast('Tarih ileride olmalı.'); return setRace({id:'custom', name:n, date:dt}, ds); }
  if(d.act==='racesOpen'){ renderRaces(); return go('races'); }
  if(d.act==='ztFile'){ const i=$('ztFileIn'); i&&i.click(); return; }
  if(d.act==='grOpen'){ renderGR(); return go('gps'); }
  if(d.act==='grStart') return grStart();
  if(d.act==='grPause') return grPause();
  if(d.act==='grResume') return grResume();
  if(d.act==='grStop') return grStop();
  if(d.act==='grSave') return grSave();
  if(d.act==='grDiscard'){ GR.st='idle'; GR.res=null; renderGR(); return toast('Kayıt silindi.'); }
  if(d.act==='dlgClose'){ $('dlg').classList.add('hidden'); return; }
  if(d.act==='eqSet'){ const w=weekState(); w.equip={...(w.equip||{}), [+d.d]:d.v}; saveWeek(w); renderPlan(); renderToday(); return toast(({gym:'Hareketler spor salonuna göre ayarlandı.',home:'Hareketler dambılla eve göre ayarlandı.',none:'Hareketler ekipmansız yapılacak şekilde ayarlandı.'})[d.v]); }
  if(d.act==='surfSet'){ const w=weekState(); w.surf={...(w.surf||{}), [+d.d]:d.v}; saveWeek(w); renderPlan(); renderToday(); return toast(d.v==='tm'?'Koşu bandına göre ayarlandı: hız km/s, eğim %1.':'Dışarıya göre ayarlandı: tempo dk/km.'); }
  if(d.act==='actOpen'){ return openActual(+d.d); }
  if(d.actt){ ACT.sid=d.actt; ACT.min=(($('act_min')||{}).value)||''; return paintActual(); }
  if(d.act==='actSave'){ return saveActual(); }
  if(d.act==='actClear'){ const w=weekState(); if(w.actual) delete w.actual[ACT.d]; w.done=(w.done||[]).filter(x=>x!==ACT.d); saveWeek(w); $('dlg').classList.add('hidden'); renderPlan(); renderToday(); return toast('Kayıt silindi.'); }
  if(d.act==='recentSave'){ const ds=$('rt_dist').value, km=+ds, tm=parseTime($('rt_time').value); if(!tm) return toast('Süreyi dakika:saniye olarak gir (örn. 28:30).');
    const pace=tm/km; if(pace<2.5||pace>12) return toast('Bu süre bu mesafe için gerçekçi görünmüyor; kontrol et.');
    profile.ans=profile.ans||{}; if(ds===(profile.ans.dist||'5')) profile.ans.tc=$('rt_time').value; else profile.ans.t5=fmtMin(tm*Math.pow(5/km,1.06));
    Store.set('profile',profile); renderToday(); renderPlan(); return toast('Planın son koşu süreye göre kuruldu.'); }
  if(d.act==='ztOpen'){ return ztOpen(); }
  if(d.act==='ztGo'){ return ztGo(); }
  if(d.act==='ztEnd'){ return ztFinish(); }
  if(d.act==='ztCalc'){ return workingShow('Testin analiz ediliyor',['Kademeler okunuyor','Nabızlar kademelerle eşleştiriliyor','Eşiklerin hesaplanıyor','Tempoların ve bölgelerin kaydediliyor'],2600).then(ztCalc); }
  if(d.act==='ztApply'){ return ztApply(); }
  if(d.act==='ztShowLast'){ ZT.fresh=false; return ztShowLast(); }
  if(d.act==='ztShowDate'){ return ztShowDate(d.k); }
  if(d.act==='actsOpen'){ ACTS.sel=null; renderActs(); return go('acts'); }
  if(d.act==='actOpenOne'){ ACTS.sel=d.k; renderActs(); return window.scrollTo(0,0); }
  if(d.act==='actsBack'){ ACTS.sel=null; return renderActs(); }
  if(d.act==='actDel'){ if(!confirm('Bu kayıt kalıcı olarak silinsin mi? Geri alınamaz.')) return; Store.set('sessions',(Store.get('sessions',[])||[]).filter(x=>(x.start||x.date)!==d.k)); ACTS.sel=null; renderActs(); return toast('Kayıt silindi.'); }
  if(d.act==='ztRestart'){ ZT.phase='intro'; ZT.stages=[]; ztClearDraft(); return renderZT(); }
  if(d.act==='dayMove'){ const w=weekState(), t=dowIdx(), to=+d.d, sid=(w.snap||[])[t];
    w.missed=[...new Set([...(w.missed||[]), t])]; w.busy=[...new Set([...w.busy, t])]; w.prefer={sid, day:to}; saveWeek(w);
    const P=plan(), at=P.week.findIndex((x,i)=>i>t && x && x.sid===sid);
    renderToday(); renderPlan();
    toast(at>=0 ? `${P.week[at].name||'Seans'} ${at===t+1?'yarına':DAYS[at]+' gününe'} taşındı.${at!==to?' Seçtiğin gün iki zorlu seansı yan yana getiriyordu, en yakın uygun güne koyduk.':''}` : (P.c.coach || 'Bu hafta yer kalmadı; plan yeniden düzenlendi.'));
    return; }
  if(d.act==='daySkip'){ const w=weekState(), t=dowIdx(); w.missed=[...new Set([...(w.missed||[]), t])]; w.busy=[...new Set([...w.busy, t])]; saveWeek(w); renderToday(); renderPlan(); const P=plan(); toast(P.c.coach || 'Plan yeniden düzenlendi.'); return; }
  if(d.act==='dayUndo'){ const w=weekState(), t=dowIdx(); if(w.prefer) delete w.prefer; w.done=(w.done||[]).filter(x=>x!==t); if((w.missed||[]).includes(t)){ w.missed=w.missed.filter(x=>x!==t); w.busy=w.busy.filter(x=>x!==t); } saveWeek(w); renderToday(); renderPlan(); return; }
  if(d.act==='dayMissed'){ const w=weekState(), dd=+d.d, wasMissed = plan().week[dd] && plan().week[dd].missed;
    if(wasMissed){ w.missed=(w.missed||[]).filter(x=>x!==dd); w.done=[...new Set([...(w.done||[]), dd])]; toast('İşaretlendi: yapıldı.'); }
    else { w.done=(w.done||[]).filter(x=>x!==dd); w.missed=[...new Set([...(w.missed||[]), dd])]; toast('Yapılmadı olarak işaretlendi; yer varsa haftanın kalanına taşınır.'); }
    saveWeek(w); renderPlan(); renderToday(); return; }
  if(d.act==='obAgain') return obStart(true);
  if(d.act==='wimpNo'){ $('dlg').classList.add('hidden'); return; }
  if(d.act==='wimpOk'){ const r=window.__wimp, sel=document.querySelector('#dlgBox [data-rpe][aria-pressed=true]'), rpe=sel?+sel.dataset.rpe:null;
    const rec={date:localISO(r.start), start:r.start.toISOString(), name:'İçe aktarılan antrenman'+(r.distKm?` (${r.distKm} km)`:''), minutes:r.minutes, rpe, load:rpe!=null?rpe*r.minutes:null, avgHr:r.avgHr, maxHr:r.maxHr, trimp:r.trimp, zones:r.zones, source:'dosya'};
    const list=Store.get('sessions',[]); if(list.some(s=>s.start===rec.start)){ $('dlg').classList.add('hidden'); return toast('Bu antrenman zaten kayıtlı.'); }
    list.unshift(rec); list.sort((x,y)=>String(y.start).localeCompare(String(x.start))); Store.set('sessions', list.slice(0,1000));
    $('dlg').classList.add('hidden'); renderToday(); renderPlan(); toast(`Kaydedildi: ${rec.minutes} dk${rec.load!=null?`, yük ${rec.load}`:''}. Hazırlık skorundaki yük hesabına eklendi.`); return; }
  if(d.act==='fileImport'){ $('wfile').click(); return; }
  if(d.act==='fileHelp') return dialog(`<h3 style="font-size:20px;font-weight:900;margin-bottom:8px">Antrenman dosyası nasıl alınır?</h3><div class="small">
    <p><b>Strava (web):</b> aktiviteyi aç → üç nokta menüsü → <b>Export GPX</b> ya da <b>Export Original</b>.</p>
    <p><b>Garmin Connect (web):</b> aktiviteyi aç → ayarlar (dişli) menüsü → <b>Export to TCX</b>.</p>
    <p>İndirdiğin .tcx ya da .gpx dosyasını buraya yükle; süre, mesafe, nabız ve bölgeler hesaplanır. Dosya cihazında okunur.</p>
    <p class="tiny mute">FIT dosyası desteği yakında. Menü adları uygulama sürümüne göre biraz farklı olabilir.</p></div>`, null, 'Tamam', '');
  if(d.act==='hrOn'){ HR.connect().then(()=>{ renderToday(); toast('Nabız sensörü bağlandı: '+HR.name); }).catch(err=>{ renderToday(); if(err.name!=='NotFoundError') toast(err.message); }); renderToday(); return; }
  if(d.act==='hrOff'){ HR.disconnect(); return renderToday(); }
  if(d.act==='sesStart'){ Session.start(($('lvName').value||'Antrenman').slice(0,60)); renderToday(); return; }
  if(d.act==='sesPause'){ Session.pause(); return renderToday(); }
  if(d.act==='sesResume'){ Session.resume(); return renderToday(); }
  if(d.act==='sesDiscard') return dialog('<h3 style="font-size:20px;font-weight:900;margin-bottom:8px">Kayıt silinsin mi?</h3><p class="small">Bu antrenman kaydedilmeden silinir.</p>', ()=>{ Session.discard(); renderToday(); }, 'Sil');
  if(d.act==='sesStop'){ Session.pause(); return dialog(`<h3 style="font-size:20px;font-weight:900;margin-bottom:6px">Antrenman ne kadar zordu?</h3><p class="small mute" style="margin:0 0 10px">0 = dinlenme, 5 = zor, 10 = maksimum efor</p><div class="seg" style="grid-template-columns:repeat(6,minmax(0,1fr))">${[0,1,2,3,4,5,6,7,8,9,10].map(v=>`<button type="button" data-rpe="${v}" aria-pressed="false">${v}</button>`).join('')}</div>`,
    ()=>{ const sel=document.querySelector('[data-rpe][aria-pressed=true]'); const rec=Session.finish(sel?+sel.dataset.rpe:null); renderToday(); renderPlan(); toast(`Kaydedildi: ${rec.minutes} dk${rec.load!=null?`, yük ${rec.load}`:''}.`); }, 'Kaydet', 'Geri'); }
  if(d.rpe!=null){ t.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed', b===t)); return; }
  if(d.act==='hrvStart'){
    HR.rr=[]; hrvRun=Date.now(); renderToday();
    const msg=()=>$('hrvMsg');
    const iv=setInterval(()=>{
      const el=(Date.now()-hrvRun)/1000;
      if(el>15 && HR.rr.length<5){ clearInterval(iv); hrvRun=null; renderToday(); toast('Bu cihaz atım aralığı (RR) göndermiyor; HRV için göğüs bandı gerekir. Saatin HRV değerini elle girebilirsin.'); return; }
      if(msg()) msg().textContent=`Ölçülüyor: ${Math.round(el)}/120 sn · ${HR.rr.length} atım`;
      if(el>=120){ clearInterval(iv); hrvRun=null; const r=rmssd(HR.rr);
        if(!r){ renderToday(); toast('Yeterli temiz atım kaydedilemedi. Hareketsiz kalarak tekrar dene.'); return; }
        const dr=draft(); dr.hrv=Math.round(r.rmssd); dr.rhr=Math.round(r.hr); dr._wsrc=[dr._wsrc,'HRV ölçümü'].filter(Boolean).join(', '); Store.set('draft',dr);
        editingCheckin = !!todayEntry(); renderToday(); toast(`HRV (RMSSD) ${Math.round(r.rmssd)} ms, nabız ${Math.round(r.hr)}. Check-in’e eklendi.`); }
    },1000);
    return;
  }
  if(d.act==='wConn'){ location.href='/api/connect/'+d.p; return; }
  if(d.act==='wDisc') return dialog(`<h3 style="font-size:20px;font-weight:900;margin-bottom:8px">Bağlantı kaldırılsın mı?</h3><p class="small">FormCoach’un ${esc(d.p==='strava'?'Strava':'Polar')} erişimi iptal edilir. İstediğin zaman yeniden bağlayabilirsin.</p>`,
    ()=>Wear.disconnect(d.p).then(()=>{ renderToday(); toast('Bağlantı kaldırıldı.'); }).catch(e=>toast(e.message)), 'Kaldır');
  if(d.act==='acLogin') return acAuth('login');
  if(d.act==='acRegister') return acAuth('register');
  if(d.act==='acLogout'){ Cloud.logout().then(()=>{ renderProfile(); toast('Çıkış yapıldı. Bu cihazdaki veriler duruyor.'); }); return; }
  if(d.act==='pro') return openPro();
  if(d.act==='kvkk') return dialog(`<h3 style="font-size:20px;font-weight:900;margin-bottom:8px">Aydınlatma metni (özet)</h3><div class="small" style="max-height:50vh;overflow:auto">
    <p><b>Hangi veriler:</b> e-posta, şifrenin geri çevrilemez özeti, profil (yaş, kilo, branş, ağrı bölgeleri, sağlık ön kontrol cevapları), günlük check-in (uyku, HRV, nabız, kas ağrısı, stres) ve form testi sayısal sonuçları.</p>
    <p><b>Hangi veriler alınmaz:</b> video ve fotoğraflar. Analiz cihazında yapılır, görüntü sunucuya gönderilmez.</p>
    <p><b>Amaç:</b> kişisel antrenman programı oluşturmak ve verilerini cihazların arasında senkronlamak. Veriler satılmaz, reklam için kullanılmaz.</p>
    <p><b>Hakların:</b> verilerini istediğin zaman indirebilir ve hesabınla birlikte kalıcı olarak silebilirsin (Profil → Hesap).</p>
    <p class="tiny mute">Bu metin bir taslaktır; yayına almadan önce bir KVKK uzmanına kontrol ettirilmelidir.</p></div>`, null, 'Kapat', '');
  if(d.act==='acDelete') return dialog(`<h3 style="font-size:20px;font-weight:900;margin-bottom:8px">Hesap kalıcı olarak silinsin mi?</h3><p class="small">Sunucudaki tüm verilerin silinir, geri alınamaz. Onaylamak için şifreni gir.</p><input id="delPw" type="password" autocomplete="current-password"><div id="delMsg" class="small risk" style="margin-top:6px"></div>`,
    ()=>{ Cloud.remove($('delPw').value).then(()=>{ renderProfile(); toast('Hesabın ve sunucudaki verilerin silindi.'); }).catch(err=>toast(err.message)); }, 'Hesabı sil');
  if(d.act==='wipe') return dialog('<h3 style="font-size:20px;font-weight:900;margin-bottom:8px">Tüm veriler silinsin mi?</h3><p class="small">Profil, check-in geçmişi ve analiz özetleri bu tarayıcıdan kalıcı olarak silinir. Geri alınamaz.</p>',
    ()=>{ ['profile','checkins','analyses','flags','consent','draft'].forEach(k=>Store.del(k)); profile={...DEFAULT_PROFILE, ans:{}}; hist=[]; analyses=[]; flags={}; renderAllTabs(); go('profile'); }, 'Sil');
  if(d.test){ A.stopLive(); A.test=d.test; A.view=Object.keys(TESTS[d.test].views)[0]; return A.render(); }
  if(d.view){ A.stopLive(); A.view=d.view; return A.render(); }
  if(d.act==='obBegin') return obStart(true);
  if(d.vsrec){ Voice.unlock(); return VS.toggle(d.vsrec); }
  if(d.vsplay){ Voice.unlock(); return Voice.say(VS.textOf(d.vsplay),{key:'vp'+Date.now(),prio:5,cool:0}); }
  if(d.vsdel){ VoiceDB.del(d.vsdel).then(()=>{ delete Voice.clips[d.vsdel]; Voice._loaded=false; Voice.clips={}; Voice.init(); setTimeout(renderVoice,300); }); return; }
  if(d.act==='vsTest'){ Voice.unlock(); return Voice.say(['Seni görüyorum. Hazır olduğunda başla.','1','2','3','Dizlerini dışarı it.'],{key:'vt'+Date.now(),prio:5,cool:0}); }
  if(d.act==='vsZip') return VS.zip();
  if(d.pickbr) return obStart(true, d.pickbr);
  if(d.act==='drawerOpen') return drawer(true);
  if(d.act==='drawerClose') return drawer(false);
  if(d.dm) return drawerGo(d.dm);
  if(d.act==='bdGoal'){ const b=BD.read(); b.goal=d.v; BD.save(b); return renderBody(); }
  if(d.act==='bdPhoto'){ BD.read(); BD.view=d.v; return anaGate(()=>withConsent(()=>$('bdFile').click())); }
  if(d.act==='bdCalc') return BD.calc();
  if(d.act==='bdScan') return anaGate(()=>withConsent(()=>BD.scan()));
  if(d.act==='bdScanClose') return BD.scanStop();
  if(d.act==='pick'){ const inp = d.cap?$('fileCap'):$('fileGal'); return anaGate(()=>withConsent(()=>inp.click())); }
  if(d.act==='live') return anaGate(()=>withConsent(()=>{ A.live(); }));
  if(d.act==='liveGo') return anaUse(), A.liveGo();
  if(d.act==='liveFlip') return A.live(A.facing==='user'?'environment':'user');
  if(d.act==='stopLive'){ A.stopLive(); $('anOut').innerHTML=''; return; }
  if(d.frame!=null){ A.sel=+d.frame; const f=A.res.findings[A.sel]; document.querySelectorAll('.fd').forEach((el,i)=>el.classList.toggle('sel',i===A.sel)); (A.showErr||A.goFrame) && (A.showErr||A.goFrame)(Math.max(0,f.frame)); $('pCan').scrollIntoView({behavior:'smooth',block:'center'}); return; }
});
document.addEventListener('change', e=>{
  const el=e.target;
  if(el.id==='wfile'){ const f=el.files[0]; el.value=''; if(!f) return;
    if(/\.fit$/i.test(f.name)) return toast('FIT dosyası henüz desteklenmiyor. Strava’dan GPX ya da Garmin Connect’ten TCX olarak dışa aktar.');
    f.text().then(txt=>{ let r; try{ r=parseWorkoutFile(txt, f.name); }catch(err){ return toast(err.message); }
      window.__wimp = r;
      $('dlgBox').innerHTML = `<h3 style="font-size:20px;font-weight:900;margin-bottom:6px">Antrenman: ${esc(localISO(r.start))}</h3>
        <p class="small" style="margin:0 0 10px">${r.minutes} dk${r.distKm?` · ${r.distKm.toLocaleString('tr-TR')} km`:''}${r.avgHr?` · ort. nabız ${r.avgHr} (maks ${r.maxHr})`:' · nabız verisi yok'}${r.trimp!=null?` · TRIMP ${r.trimp}`:''}</p>
        <p class="small mute" style="margin:0 0 8px">Ne kadar zordu? (0 = dinlenme, 10 = maksimum)</p>
        <div class="seg" style="grid-template-columns:repeat(6,minmax(0,1fr))">${[0,1,2,3,4,5,6,7,8,9,10].map(v=>`<button type="button" data-rpe="${v}" aria-pressed="false">${v}</button>`).join('')}</div>
        <div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn" data-act="wimpNo">Vazgeç</button><button class="btn gold" data-act="wimpOk">Kaydet</button></div>`;
      $('dlg').classList.remove('hidden'); });
    return; }
  if(el.id==='bdFile'){ const f=el.files[0]; el.value=''; BD.photo(BD.view||'front', f); return; }
  if(el.id==='fileCap'||el.id==='fileGal'){ const f=el.files[0]; el.value=''; A.onFile(f); return; }
  if(el.closest && el.closest('#tab-profile') && (/^p[fl]_/.test(el.id) || el.matches('[data-ans],[data-inj],[data-rf]'))) saveProfile(el.dataset.ans==='dist');
});
document.addEventListener('input', e=>{
  if(e.target.closest && e.target.closest('#tab-today') && /^ci_/.test(e.target.id)) Store.set('draft', readDraft());
});

function renderAllTabs(){ renderToday(); renderPlan(); renderProfile(); A.render(); renderBody(); renderCoach(); loadPhotos(); }
new MutationObserver(()=>loadPhotos()).observe(document.body,{childList:true,subtree:true});
renderLanding();
renderAllTabs();
HR.autoReconnect();
Cloud.init().then(async changed=>{
  if(changed) reloadState();
  if(Cloud.enabled) renderAllTabs();
  const q = new URLSearchParams(location.search);
  if(q.get('baglanti')){
    const msg = {ok:'bağlandı. Verilerin geliyor.', iptal:'bağlantısı iptal edildi.', izin:'bağlantısı için aktivite okuma iznini işaretlemen gerekiyor.', 'polar-onay':'hesabında veri paylaşım onaylarını kabul etmen gerekiyor (Polar Flow ayarları).', yapilandirilmadi:'bağlantısı henüz yapılandırılmadı.', hata:'bağlantısı kurulamadı. Tekrar dene.'}[q.get('sonuc')]||'bağlantısı tamamlanamadı.';
    toast((q.get('baglanti')==='strava'?'Strava ':'Polar ')+msg);
    try{ history.replaceState(null,'',location.pathname); }catch(e){}
    if(!$('splash').classList.contains('hidden')) enter('today');
  }
  if(Cloud.user){ await Wear.load(); autofillFromWear(); renderToday(); }
});
let last=null; try{ last=sessionStorage.getItem('fc.tab'); }catch(e){}
try{ Voice.init(); }catch(e){}
  enter(last || 'today');   // tanıtım sayfası yok: ilk açılışta kurulum, sonra doğrudan uygulama (mobil uygulama davranışı)
/* ---------- HEDEF GERÇEKÇİLİĞİ KARTI ---------- */
function goalHTML(){
  if(branch().id!=='running') return '';
  const f=goalForecast(profile); if(!f) return '';
  const T=fmtMin, tierTR={beg:'yeni başlayan ya da ara vermiş',mid:'düzenli koşan',adv:'deneyimli'}[f.tier];
  const col={yakın:'ok',orta:'ok',iddialı:'warn','çok iddialı':'risk'}[f.lvl];
  return `<div class="card goalc">
    <div class="row" style="justify-content:space-between;align-items:flex-start"><h3 style="margin:0">Hedefin gerçekçi mi?</h3><span class="pill ${col}">${f.lvl}</span></div>
    <p class="small" style="margin:6px 0 10px">${esc(f.dn)}: şu an <b>${T(f.cur)}</b> → hedef <b>${T(f.tgt)}</b> (%${Math.round(f.need*100)} gelişim). ${esc(f.verdict)}</p>
    <div class="goalnow"><span>3 ay düzenli antrenmanla yeni hedefin</span><b>${T(f.m3)}</b></div>
    <div class="goalrow"><div><span>6 ay</span><b>${T(f.m6)}</b></div><div><span>1 yıl</span><b>${T(f.yr1)}</b><i>${T(f.yr1o)}–${T(f.yr1c)}</i></div><div><span>2 yıl</span><b>${T(f.base[1])}</b></div><div><span>3 yıl</span><b>${T(f.base[2])}</b></div></div>
    ${f.steps.length>1?`<p class="tiny" style="margin:10px 0 0"><b>Ara hedefler:</b> ${f.steps.map(T).join(' → ')}</p>`:''}
    <p class="tiny mute" style="margin:8px 0 0">Tahmin; ${tierTR} koşucuların tipik gelişim hızına, yaşına ve haftalık km’ne göre hesaplandı. Gelişim ilk 3–6 ayda hızlı, sonra yavaş olur. ${f.need>0.15?`Bu hedef için uzun vadede haftada yaklaşık ${f.kmNeed} km düzenli koşu gerekir. `:''}3 ay sonra yeni süreni girersen tahmin gerçek gelişimine göre güncellenir.</p>
  </div>`;
}

/* ---------- KADEMELİ KOŞU BANDI TESTİ (konuşma testi + zorluk + nabız) ----------
   Foster ve ark. konuşma testi: rahat konuşabildiğin son kademe ≈ 1. eşik (VT1),
   "emin değilim" kademesi ≈ 2. eşik (LT2/RCP). Zorluk 0–10 (Borg CR10). Nabız varsa
   kademe sonu nabzı bölgeleri belirler. Maksimal değil: konuşamaz hale gelince biter. */
const ZT_SENT = 'Bugün hava güzel, koşuma rahatça devam ediyorum.';
const ZT = { phase:'intro', watch:null, lvl:'mid', stages:[], i:-1, t0:0, timer:null, warm:300, stage:180, lastCue:'' };
function ztStart(k){ return {beg:5, mid:6, reg:8}[k]||6; }
function ztSave(){ try{ const o={...ZT, timer:null, lock:null}; sessionStorage.setItem('fc.zt', JSON.stringify(o)); localStorage.setItem('fc.ztDraft', JSON.stringify({...o, savedAt:Date.now()})); }catch(e){} }
function ztRestore(){ /* sayfa yenilense de yarım kalan test kaybolmasın (Garmin Connect'e gidip dönerken) */
  try{ const o=JSON.parse(localStorage.getItem('fc.ztDraft')||'null'); if(!o || Date.now()-o.savedAt>3*864e5 || !o.stages||!o.stages.length) return;
    if(o.phase==='run') o.phase='enter';
    if(o.phase!=='enter' && o.phase!=='res') return;
    Object.assign(ZT, o, {timer:null, lock:null}); if(o.phase==='res' && o.res) ztSaveResult(); return true; }catch(e){} }
function ztClearDraft(){ try{ localStorage.removeItem('fc.ztDraft'); }catch(e){} }
setTimeout(()=>{ try{ // eski sürümde bugün yapılıp kaydedilen test: bugünü "test yapıldı" işaretle, Antrenmanlarım'a ekle
  const h=(profile.ztHist||[]).slice(-1)[0], w=weekState(), dd=dowIdx();
  if(h && h.res && h.date===TODAY && !((w.actual||{})[dd]) && ZT.phase==='intro'){ ZT.res=h.res; ZT.stages=h.stages||[]; ZT.watch=h.watch; ztSaveResult(); ZT.res=null; ZT.stages=[]; } }catch(e){} },150);
setTimeout(()=>{ try{ const z=document.getElementById('tab-ztest'), d=JSON.parse(localStorage.getItem('fc.ztDraft')||'null'), on=z && !z.classList.contains('hidden');
  if(ZT.phase==='intro' && (on || (d&&d.phase==='res')) && ztRestore() && on) renderZT(); }catch(e){} },0);
function ztOpen(){ if(!(ZT.phase==='enter'||ZT.phase==='res') || !ZT.stages.length){ if(!ztRestore()) ZT.phase='intro'; } renderZT(); go('ztest'); }
function ztSay(t){ try{ Voice.on=true; Voice.say(t,{prio:9,cool:0}); }catch(e){} }
function ztFmt(s){ s=Math.max(0,Math.ceil(s)); return Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); }
function ztKmh(v){ if(v==null||v==='') return null; const t=String(v).replace(',','.'); if(t.includes(':')){ const m=parseTime(t); return m?Math.round(600/m)/10:null; } const n=+t; return n>0?n:null; }

function renderZT(){
  const el=$('tab-ztest'); if(!el) return;
  if((ZT.phase==='enter'||ZT.phase==='res') && ZT.stages.length) ztSave();
  const css=`<style>
    .zt h2{font-size:24px;font-weight:850;margin:0 0 6px}.zt .stp{display:grid;gap:8px;margin:12px 0}
    .zt .stp div{display:grid;grid-template-columns:28px 1fr;gap:10px;align-items:start;font-size:15px}.zt .stp b.n{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--el);font-size:13px}
    .zt .opt{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 14px}.zt .opt button{padding:12px;border-radius:14px;border:1.5px solid var(--line);background:var(--card);font-weight:700;text-align:left}
    .zt .opt button[aria-pressed=true]{border-color:var(--gold);color:var(--gold);background:color-mix(in srgb,var(--gold) 7%,var(--card))}
    .ztrun{position:fixed;inset:0;z-index:60;background:#07080b;color:#fff;display:flex;flex-direction:column;padding:max(14px,env(safe-area-inset-top)) 16px max(16px,env(safe-area-inset-bottom))}
    .ztrun .top{display:flex;justify-content:space-between;align-items:center;font-size:15px;color:#9aa3b2}
    .ztrun .spd{font-size:clamp(64px,22vw,120px);font-weight:900;line-height:1;margin:6px 0 0;letter-spacing:-.02em}.ztrun .spd small{font-size:.28em;font-weight:700;color:#9aa3b2;margin-left:6px}
    .ztrun .tm{font-size:34px;font-weight:800;font-variant-numeric:tabular-nums}.ztrun .msg{font-size:18px;font-weight:600;line-height:1.35;margin:10px 0;min-height:50px}
    .ztrun .bar{height:8px;border-radius:9px;background:#1b1f27;overflow:hidden}.ztrun .bar i{display:block;height:100%;background:#E10A23;width:0}
    .ztrun .rpe{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:8px}.ztrun .rpe button,.ztrun .tk button{min-height:50px;border-radius:12px;background:#151923;border:1px solid #2a3040;color:#fff;font-size:20px;font-weight:800}
    .ztrun .tk{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px}.ztrun .tk button{font-size:14px}
    .ztrun button[aria-pressed=true]{background:#E10A23!important;border-color:#E10A23!important}
    .ztrun{z-index:300!important;overflow-y:auto}
    .ztrun>*{flex-shrink:0}
    .ztrun .do{font-size:17px;font-weight:700;color:#fff;margin:14px 0 0}
    .ztrun .spd{display:flex;align-items:baseline;gap:8px;margin:2px 0 0}.ztrun .spd small{font-size:22px!important;color:#C9C9CE!important;margin:0!important;font-weight:700}
    .ztrun .sub{font-size:15px;color:#9aa3b2;margin-top:2px}.ztrun .sub b{color:#fff}
    .ztrun .tmrow{display:flex;justify-content:space-between;align-items:baseline;margin-top:18px}.ztrun .tmrow span{color:#9aa3b2;font-size:14px}
    .ztrun .nxt{margin-top:14px;padding:14px 16px;border-radius:16px;background:#111113;border:1px solid rgba(255,255,255,.08);font-size:16px}
    .ztrun .nxt b{font-size:20px}.ztrun .nxt.now{background:#E10A23;border-color:#E10A23;animation:ztp 1s infinite}
    @keyframes ztp{50%{opacity:.75}} @media(prefers-reduced-motion:reduce){.ztrun .nxt.now{animation:none}}
    .ztrun .lad{margin-top:16px;display:grid;gap:4px}.ztrun .lad div{display:flex;justify-content:space-between;padding:9px 12px;border-radius:10px;font-size:14.5px;color:#8E8E95;background:#0D0D0F}
    .ztrun .lad div.cur{color:#fff;background:#1A1A1D;box-shadow:inset 3px 0 0 #E10A23;font-weight:700}.ztrun .lad div.ok{color:#55555B;text-decoration:line-through}
    .ztrun .lab{font-size:13px;color:#9aa3b2;margin-top:12px}.ztrun .sent{background:#11151d;border-radius:12px;padding:10px 12px;font-size:16px;margin-top:6px}
    .zt table{width:100%;border-collapse:collapse;font-size:14px}.zt td,.zt th{padding:6px 4px;border-bottom:1px solid var(--line);text-align:left}.zt td input,.zt td select{width:100%;min-height:38px;padding:4px 6px}
    .zt .res{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}.zt .res div{background:var(--el);border-radius:14px;padding:12px}.zt .res span{display:block;font-size:12.5px;color:var(--mute)}.zt .res b{font-size:20px}
  </style>`;
  if(ZT.phase==='intro'){
    const z=profile.zt;
    el.innerHTML=css+`<div class="zt"><div class="card">
      <div class="zhero" style="background-image:linear-gradient(180deg,rgba(0,0,0,0) 40%,#111113 100%),url(${V4('seviye-testi-hero')})"></div>
      <p class="tiny mute" style="margin:0 0 2px">Seviye testi · bantta kademeli test</p>
      <h2>VO₂max ve eşik testi</h2>
      <p class="small mute" style="margin:0">Süren ya da temponu bilmen gerekmiyor. 20–30 dakikalık kademeli bir testle kolay temponu, eşik temponu, <b>tahmini VO₂max</b> değerini ve saatin varsa nabız bölgelerini buluyoruz. Plandaki bütün tempolar bu sonuca göre ayarlanır.</p>
      <details class="ztgl"><summary>Bu terimler ne demek?</summary>
        <p><b>VO₂max:</b> Vücudunun bir dakikada kullanabildiği en yüksek oksijen miktarı (ml/kg/dk). Dayanıklılığın “motor hacmi” gibidir; yüksek olan daha hızlı ve daha uzun koşar.</p>
        <p><b>Eşik (laktat eşiği):</b> Yorgunluğun hızla birikmeye başladığı tempo. Bu tempoyu yükselttikçe 10K ve yarı maratonda daha hızlı koşarsın.</p>
        <p><b>Kademeli test:</b> Hızın birkaç dakikada bir artırıldığı test. Laboratuvardaki VO₂max testi de böyle yapılır ama yüz maskesiyle oksijen ölçülür ve tükenene kadar sürer. Bu test maskesiz ve tükenene kadar zorlamadan yapılır; VO₂max değerini koştuğun hızlardan <b>tahmin eder</b>.</p>
        <p><b>Cooper testi:</b> 12 dakikada koşabildiğin en uzun mesafeyi ölçen saha testi; sonuçtan VO₂max tahmin edilir. Bizim testimiz bantta yapılır, sona kadar tam efor istemez ve nabız bölgelerini de verir.</p>
      </details>
      ${z&&(profile.ztHist||[]).slice(-1)[0]?.res?`<button class="btn" style="width:100%;margin-top:12px" data-act="ztShowLast">Son test sonucunu gör (${esc(z.date)})</button>`:''}${z?`<div class="banner info" style="margin-top:12px">Son testin: <b>${esc(z.date)}</b>. Kondisyonun geliştikçe bölgelerin değişir; testi 6–8 haftada bir tekrarla.</div>`:''}
      <h3 style="font-size:16px;margin:16px 0 4px">En doğru sonuç koşu bandında</h3>
      <div class="stp">
        <div><b class="n">0</b><span><b>Testi başlatmadan önce</b> 2–3 dakika hareketlilik yap: bacak sallama (öne-arkaya, yana) ve ayak bileği çevirme. Sayaç başladıktan sonra durmadan yürüyüp koşacaksın; ara vermek nabzı düşürür ve sonucu bozar.</span></div>
        <div><b class="n">1</b><span>Telefonu koşu bandının ekranının üstüne, karşına koy. Sesi aç, sessiz modu kapat.</span></div>
        <div><b class="n">2</b><span>Bandın eğimini <b>%1</b> yap. Testi başlattığın anda bandı da başlat.</span></div>
        <div><b class="n">3</b><span>Ekrandaki hızı bandına gir. Her 3 dakikada bir 1 km/s artacak; sesli olarak da söylenecek.</span></div>
        <div><b class="n">4</b><span>Her kademenin son dakikasında ekrandaki cümleyi yüksek sesle söyle. Koşarken hiçbir şey işaretlemezsin; her kademeyi test bitince puanlarsın.</span></div>
        <div><b class="n">5</b><span>Cümleyi artık rahat söyleyemediğinde <b>Testi bitir</b>’e bas. Sonuna kadar zorlaman gerekmiyor.</span></div>
      </div>
      <p class="tiny mute" style="margin:0">Koşu bandın yoksa: düz bir parkurda aynı şekilde her 3 dakikada biraz hızlan; sonunda saatindeki her turun ortalama temposunu gir.</p>
      <h3 style="font-size:16px;margin:16px 0 4px">Nabız ölçen saatin var mı?</h3>
      <div class="opt"><button data-ztw="1" aria-pressed="${ZT.watch===true}">Var</button><button data-ztw="0" aria-pressed="${ZT.watch===false}">Yok</button></div>
      ${ZT.watch===true&&!navigator.bluetooth?`<div class="banner info" style="margin:-6px 0 12px">Bu tarayıcı saatin nabzını canlı alamıyor. Sorun değil: <b>test bitince her kademenin nabzını soracağız.</b> Saatinde koşu aktivitesini başlat, testi bitirince Garmin Connect’ten kaydı yükle ya da nabızları elle gir.</div>`:''}${ZT.watch===true&&navigator.bluetooth?`<p class="tiny" style="margin:-6px 0 12px">Testten önce saatinde koşu aktivitesini başlat; koşarken hiçbir tuşa basma. Saatin nabzı telefona yayınlıyorsa (nabız yayını/broadcast) uygulama her kademenin nabzını kendisi alır. Yayın yoksa test bitince her kademenin bitiş saati ekranda yazar; saatindeki ya da Garmin Connect’teki nabız grafiğinden o saatteki nabzı girersin.</p>`:''}
      ${ZT.watch===false?`<p class="tiny warn" style="margin:-6px 0 12px">Saat olmadan nabız bölgelerin hesaplanamaz. Tempoların konuşma testi ve zorluk puanına göre belirlenir; bu da güvenilir bir yöntemdir.</p>`:''}
      <h3 style="font-size:16px;margin:4px 0 4px">Şu an koşuyla aran nasıl?</h3>
      <div class="opt" style="grid-template-columns:1fr 1fr 1fr"><button data-ztl="beg" aria-pressed="${ZT.lvl==='beg'}">Hiç / çok az</button><button data-ztl="mid" aria-pressed="${ZT.lvl==='mid'}">Ara sıra (önerilen)</button><button data-ztl="reg" aria-pressed="${ZT.lvl==='reg'}">Düzenli</button></div>
      ${(()=>{ const b0=ztStart(ZT.lvl), sp=[0,1,2,3].map(i=>b0+i).join(', ');
        const who={beg:'Yeni başlayanlar ve uzun süre ara verenler için. Yürüyüşe yakın bir hızdan başlar.',mid:'Ara sıra koşanlar ve aradan dönenler için önerilen başlangıç.',reg:'Haftada en az 3 gün düzenli koşanlar için. Test eşiklerden sonra kendiliğinden bitmez; istersen dayanabildiğin kadar devam edersin, en yüksek nabzın maksimum nabız olarak kaydedilir.'}[ZT.lvl];
        return `<div class="banner info" style="margin:-4px 0 12px"><b>Seçimine göre testin:</b> 5 dk tempolu yürüyüş (5 km/s), sonra ${b0} km/s’den başlayıp her 3 dakikada 1 km/s artar (${sp} …). ${who}</div>`; })()}
      ${profile.redflags&&profile.redflags.length?`<div class="banner risk">Profilinde işaretlediğin belirtiler var. Bu testi yapmadan önce bir doktora danış.</div>`:''}
      <div class="fuel" style="margin:0 0 12px"><b class="fh">Testten önce beslenme</b><ul>
        <li><b>Karbonhidrat al:</b> 2–3 saat önce karbonhidrat ağırlıklı bir öğün ya da 30 dakika önce yağsız, basit karbonhidrat (muz, ballı ekmek, hurma). Test son kademelerde zorlaşır; boş depoyla erken yorulursan eşiklerin olduğundan düşük çıkar.</li>
        <li><b>Kafein alma:</b> nabzı birkaç atım yükseltir; eşik nabızların yanlış çıkar.</li>
        <li><b>Su:</b> öncesinde 1–2 bardak. Ağır kuvvet ya da zorlu koşudan sonraki gün test yapma; dinlenmiş gel.</li></ul></div>
      <div class="banner info" style="margin:0 0 12px"><b>Güvenlik:</b> Göğüs ağrısı, baş dönmesi, nefes darlığı ya da çarpıntı olursa hemen dur. Kalp rahatsızlığın varsa önce doktoruna danış.</div>
      <button class="btn gold lg" style="width:100%" data-act="ztGo" ${ZT.watch==null?'disabled':''}>Testi başlat</button>
      ${ZT.watch==null?'<p class="tiny mute" style="text-align:center;margin:6px 0 0">Başlamak için saat sorusunu cevapla.</p>':''}
    </div></div>`;
    return;
  }
  if(ZT.phase==='run'){
    el.innerHTML=css+`<div class="ztrun" id="ztRun">
      <div class="top"><span id="ztLab">Isınma</span><button class="btn sm" data-act="ztEnd" style="background:#1b1f27;color:#fff;border-color:#2a3040">Testi bitir</button></div>
      <div class="do" id="ztDo">Bandı başlat ve bu hızda yürü</div>
      <div class="spd"><span id="ztSpd">5</span><small>km/s</small></div>
      <div class="sub" id="ztSub">Eğim <b>%1</b></div>
      <div class="tmrow"><span class="tm" id="ztTm">5:00</span><span>bu hızda kalan süre</span></div>
      <div class="bar"><i id="ztBar"></i></div>
      <div class="nxt" id="ztNext"></div>
      <div class="hrt" id="ztHr"></div>
      <div class="msg" id="ztMsg">Tempolu yürü, bandı durdurma. Hareketlilik testten önce yapılır; sayaç başladıktan sonra yalnızca yürü ve koş.</div>
      <div id="ztRate"></div>
      <div class="lad" id="ztLad"></div>
    </div>`;
    ztPaint(true); return;
  }
  if(ZT.phase==='enter'){
    const S=ZT.stages, full=S.every(x=>x.rpe&&x.talk&&(!ZT.watch||x.hr));
    const sl=ZT.slide?' slidein':''; ZT.slide=false;
    el.innerHTML=css+`<div class="zt${sl}"><div class="card"><h2>Her kademe nasıldı?</h2>
      <p class="small mute" style="margin:0 0 10px">Test bitti, şimdi her kademeyi tek tek puanla. ${ZT.watch?'Nabız: kademe bitiş saatindeki nabzın (saatindeki ya da Garmin Connect’teki nabız grafiğinden). Otomatik alınanlar dolu gelir.':''}</p>
      ${S.map((x,i)=>`<div class="zst"><div class="row" style="justify-content:space-between;align-items:baseline"><b>${i+1}. kademe</b><span class="small mute">${String(x.kmh).replace('.',',')} km/s · ${paceOf(x.kmh*1000/60)} /km${x.end?` · bitiş ${x.end}`:''}</span></div>
        <div class="tiny mute" style="margin:8px 0 4px">Cümleyi söylerken</div>
        <div class="zseg">${[['ok','Rahattı'],['mid','Emin değilim'],['no','Söyleyemedim']].map(([k,l])=>`<button data-zsv="${i}:talk:${k}" aria-pressed="${x.talk===k}">${l}</button>`).join('')}</div>
        <div class="tiny mute" style="margin:8px 0 4px">Zorluk (1 çok kolay · 10 en zor)</div>
        <div class="zseg z10">${[1,2,3,4,5,6,7,8,9,10].map(n=>`<button data-zsv="${i}:rpe:${n}" aria-pressed="${x.rpe===n}">${n}</button>`).join('')}</div>
        ${ZT.watch?`<label class="tiny mute" style="display:block;margin-top:8px">Kademe sonu nabzı <input inputmode="numeric" data-zs="${i}" data-f="hr" value="${x.hr||''}" placeholder="örn. 145" style="margin-top:4px"></label>`:''}
        <details style="margin-top:6px"><summary class="tiny mute">Hız farklıysa düzelt</summary><input inputmode="decimal" data-zs="${i}" data-f="kmh" value="${x.kmh}" style="margin-top:4px" placeholder="km/s ya da tempo (6:30)"></details>
      </div>`).join('')}
      ${ZT.watch&&S.length?`<div class="banner info" style="margin-top:12px"><b>Nabızları saat kaydından otomatik doldur:</b> Garmin Connect’te bu koşuyu aç → sağ üstteki ayarlar (⋯) → <b>TCX’i dışa aktar</b> (ya da GPX). Dosyayı buraya yükle; her kademenin son 30 saniyesindeki nabız ortalaması kendiliğinden girilir. Apple Watch ve diğer saatlerde de koşuyu TCX/GPX olarak dışa aktaran uygulamalar kullanılabilir.
        <div style="margin-top:8px"><button class="btn sm" data-act="ztFile">Saat kaydını yükle (.tcx / .gpx)</button><input id="ztFileIn" type="file" class="hidden"></div>
        ${ZT.fileMsg?`<p class="tiny" style="margin:6px 0 0">${esc(ZT.fileMsg)}</p>`:''}</div>`:''}
      ${S.length<2?'<p class="small warn">En az 2 tamamlanmış kademe gerekiyor (her kademe en az 2 dakika). Testi tekrar başlatabilirsin.</p>':''}
      ${S.length>=2&&!full?'<p class="tiny mute" style="margin:6px 0 0">Boş kalan olursa sonuç daha az kesin olur.</p>':''}
      <div class="row" style="margin-top:14px;gap:8px"><button class="btn gold" data-act="ztCalc" ${S.length<2?'disabled':''}>Sonuçları hesapla</button><button class="btn" data-act="ztRestart">Baştan başla</button></div>
    </div></div>`;
    return;
  }
  if(ZT.phase==='res'){
    const r=ZT.res, mpm=k=>k*1000/60;
    const kf=v=>String(v).replace('.',','), talkTR={ok:'Rahat',mid:'Emin değil',no:'Söyleyemedi'};
    const head = `${ZT.fresh?`<div class="zsaved"><b>✓ Testin kaydedildi</b><span>${r.date===TODAY?'Bugünün antrenmanı olarak işlendi; haftanın kalanı buna göre yeniden kuruldu. ':''}Tempoların ve nabız bölgelerin bu sonuca göre güncellendi.</span></div>`:''}
      <div class="zmean"><b>Bu ne demek?</b>
        <p><b>Kolay koşular:</b> ${r.hr1?`asıl hedef nabız <b>${Math.round(r.hr1*0.9)}–${r.hr1}</b> atım/dk. ${kf(r.v1)} km/s (${paceOf(mpm(r.v1))}/km) yalnızca bir referans: nabzın yükselirse hızı değil nabzı takip et, yavaşla. Nabız aralığın aşılırsa koşu kolay olmaktan çıkar.`:`${kf(r.v1)} km/s’nin altında (${paceOf(mpm(r.v1))}/km’den yavaş), konuşabildiğin tempoda.`} Haftanın çoğu koşusu bu şekilde.</p>
        <p><b>Eşik antrenmanları:</b> yaklaşık ${kf(r.v2)} km/s (${paceOf(mpm(r.v2))}/km)${r.hr2?`, nabız ${r.hr2-3}–${r.hr2+3}`:''}. "Rahat-zor": 2–3 kelimelik cümle kurabilirsin.</p></div>`;
    const tbl = (ZT.stages||[]).length ? `<h3 style="font-size:16px;margin:14px 0 6px">Kademelerin</h3><table class="ztbl"><tr><th>Kademe</th><th>Hız</th><th>Konuşma</th><th>Zorluk</th>${ZT.watch?'<th>Nabız</th>':''}</tr>${ZT.stages.map((x,i)=>`<tr><td>${i+1}</td><td>${kf(x.kmh)} km/s</td><td>${talkTR[x.talk]||'–'}</td><td>${x.rpe?x.rpe+'/10':'–'}</td>${ZT.watch?`<td>${x.hr||'–'}</td>`:''}</tr>`).join('')}</table>` : '';
    el.innerHTML=css+`<div class="zt slidein"><div class="card">${head}<h2>Test sonucun</h2>
      <div class="res">
        <div><span>Kolay tempo üst sınırı (1. eşik)</span><b>${r.v1} km/s</b><span>${paceOf(mpm(r.v1))} /km</span></div>
        <div><span>Eşik tempo (2. eşik)</span><b>${r.v2} km/s</b><span>${paceOf(mpm(r.v2))} /km</span></div>
        ${r.hr1?`<div><span>Zone 2 nabız</span><b>${Math.round(r.hr1*0.9)}–${r.hr1}</b><span>atım/dk</span></div>`:''}
        ${r.hr2?`<div><span>Eşik nabız</span><b>${r.hr2-3}–${r.hr2+3}</b><span>atım/dk</span></div>`:''}
      </div>
      ${(()=>{ const VO2=v=>-4.60+0.182258*v+0.000104*v*v, vd=VO2(mpm(r.v2))/0.88; return `<div class="vo2b"><span>Tahmini VO₂max</span><b>${Math.round(vd)}</b><small>ml/kg/dk · eşik hızından hesaplandı (Daniels VDOT yöntemi). Laboratuvar ölçümü değildir.</small></div><p class="small" style="margin:8px 0 4px"><b>Bu sonuçla tahmini derecelerin</b> (o mesafeye antrenmanlı olduğunda):</p><div class="res" style="grid-template-columns:repeat(3,1fr)">${[[5000,'5K'],[10000,'10K'],[21097,'Yarı maraton']].map(([m,l])=>`<div><span>${l}</span><b style="font-size:17px">${fmtMin(racePredict(vd,m))}</b></div>`).join('')}</div>`; })()}
      ${tbl}
      ${r.notes.map(n=>`<p class="small" style="margin:6px 0">${esc(n)}</p>`).join('')}
      <p class="tiny mute" style="margin:8px 0 0">Yöntem: kademeli test + konuşma testi (Foster ve ark.) ve 0–10 zorluk ölçeği (Borg CR10). Rahat konuşabildiğin son kademe 1. eşiğe, "emin değilim" kademesi 2. eşiğe yakındır; koşucularda zorluk 4 civarı 2 mmol/L, 6,5 civarı 4 mmol/L laktata karşılık gelir (Dantas ve ark.). Laboratuvar laktat testi kadar kesin değildir; sonuç bir tahmindir.</p>
      <p class="small" style="margin:10px 0 0"><b>Testi 6–8 haftada bir tekrarla.</b> Kondisyonun geliştikçe aynı nabızda daha hızlı koşarsın; bölgelerini güncellemezsen gereğinden yavaş antrenman yaparsın.</p>
      <div class="row" style="margin-top:14px;gap:8px"><button class="btn gold" data-act="ztApply">Planımı gör</button><button class="btn" data-act="actsOpen">Antrenmanlarım</button><button class="btn" data-act="ztRestart">Testi tekrarla</button></div>
    </div></div>`;
  }
}
function ztElapsed(){ return (performance.now()-ZT.t0)/1000; }
function ztPaint(force){
  if(ZT.phase!=='run' || !$('ztRun')) return;
  const t=ztElapsed(), base=ztStart(ZT.lvl);
  let lab, spd, left, frac, idx;
  if(t<ZT.warm){ lab='Isınma'; spd=5; left=ZT.warm-t; frac=t/ZT.warm; idx=-1; }
  else { idx=Math.floor((t-ZT.warm)/ZT.stage); const into=(t-ZT.warm)%ZT.stage; lab=`${idx+1}. kademe`; spd=base+idx; left=ZT.stage-into; frac=into/ZT.stage; }
  if(idx!==ZT.i){
    if(ZT.i>=0 && ZT.stages[ZT.i]){ const st=ZT.stages[ZT.i]; st.done=true; st.endMs=Date.now(); st.end=new Date().toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit',second:'2-digit'}); try{ if(HR.status==='connected' && HR.bpm) st.hr=HR.bpm; }catch(e){} }
    const prev=ZT.stages[ZT.i];
    if(prev && ZT.lvl!=='reg' && ((prev.talk==='no' && (prev.rpe||0)>=7) || (prev.rpe||0)>=9)) return ztFinish('Test tamam. Bandı yavaşlat ve 5 dakika yürü.');
    if(spd>20) return ztFinish();
    if(prev && ZT.lvl==='reg' && prev.talk==='no') ztSay('Eşikleri geçtin. İstersen dayanabildiğin kadar devam et, en yüksek nabzın maksimum nabız olarak kaydedilir. Bitirmek için Testi bitir.');
    ZT.i=idx;
    if(idx>=0){ ZT.stages[idx]={kmh:spd, rpe:null, talk:null, hr:null}; ztSay(`${idx+1}. kademe. Bandı ${spd} yap.`); }
    force=true; ztSave();
  }
  $('ztLab').textContent=lab; $('ztSpd').textContent=String(spd).replace('.',','); $('ztTm').textContent=ztFmt(left); $('ztBar').style.width=Math.min(100,frac*100)+'%';
  const nx=idx<0?base:spd+1, kf=v=>String(v).replace('.',','), soon=left<=10;
  hrTile('ztHr', null);
  $('ztDo').textContent = idx<0 ? 'Bandı başlat ve bu hızda yürü' : 'Bandın hızını buna ayarla ve koş';
  $('ztSub').innerHTML = `Eğim <b>%1</b> · tempo <b>${paceOf(spd*1000/60)} /km</b>`;
  const nEl=$('ztNext'); nEl.classList.toggle('now',soon);
  nEl.innerHTML = soon ? `<b>${Math.ceil(left)} sn sonra hızı ${kf(nx)} km/s yap</b>` : `Sonraki: <b>${kf(nx)} km/s</b> · ${ztFmt(left)} sonra${idx<0?' (koşmaya başlarsın)':''}`;
  if(force || ZT._ladI!==idx){ ZT._ladI=idx; const rows=[['Isınma (yürüyüş)',5,-1]]; for(let k=0;k<Math.max(6,idx+3);k++) rows.push([`${k+1}. kademe`,base+k,k]);
    $('ztLad').innerHTML = `<p style="color:#8E8E95;font-size:13px;margin:4px 0 6px">Testin akışı · her kademe 3 dk</p>`+rows.filter(r=>r[1]<=20).map(([l,v,k])=>`<div class="${k===idx?'cur':k<idx?'ok':''}"><span>${l}</span><span>${kf(v)} km/s</span></div>`).join('')+`<p style="color:#8E8E95;font-size:13px;margin:8px 0 0">Cümleyi rahat söyleyemediğin kademede testi bitir. Sonuna kadar gitmen gerekmiyor.</p>`; }
  const rateWin = idx>=0 && left<=60;
  ZT.cues=ZT.cues||{}; const ck=k=>{ const key=idx+':'+k; if(ZT.cues[key]) return false; ZT.cues[key]=1; return true; };
  if(idx<0 && left<=10 && left>3 && ck('w')) ztSay(`On saniye sonra ilk kademe. Hızı ${base} yap.`);
  if(idx>=0 && left<=10 && left>3 && ck('n')) ztSay(`On saniye sonra hızı ${spd+1} yap.`);
  [3,2,1].forEach(n=>{ if(left<=n && left>n-1 && ck('c'+n)) ztSay(['','Bir','İki','Üç'][n]); });
  if(rateWin && left>12 && ck('r')){ ztSay('Kademe bitiyor. Ekrandaki cümleyi yüksek sesle söyle. Rahat söyleyemiyorsan testi bitir.'); force=true; }
  if(force){
    const s=ZT.stages[idx];
    $('ztMsg').textContent = idx<0 ? 'Tempolu yürü, bandı durdurma. Hareketlilik testten önce yapılır; sayaç başladıktan sonra yalnızca yürü ve koş.' : rateWin ? 'Bu cümleyi yüksek sesle söyle. Nasıl hissettirdiğini aklında tut; puanı test bitince vereceksin.' : 'Bu hızda koş. Bir şey işaretlemen gerekmiyor.';
    $('ztRate').innerHTML = (rateWin&&s) ? `<div class="sent">“${ZT_SENT}”</div><p style="color:#9aa3b2;font-size:15px;margin:12px 0 0">Cümleyi artık rahat söyleyemiyorsan ya da devam edemiyorsan <b style="color:#fff">Testi bitir</b>’e bas.</p>` : '';
  }
}
function ztGo(){
  ZT.fileMsg=''; ZT.peakFile=null; ZT.startISO=new Date().toISOString();
  if(/ztfast/.test(location.hash+location.search)){ ZT.warm=3; ZT.stage=6; } else if(/ztmid/.test(location.hash+location.search)){ ZT.warm=15; ZT.stage=30; }
  ZT.phase='run'; ZT.stages=[]; ZT.i=-1; ZT.lastCue=''; ZT.cues={}; ZT.t0=performance.now();
  try{ Voice.unlock&&Voice.unlock(); }catch(e){}
  try{ navigator.wakeLock&&navigator.wakeLock.request('screen').then(l=>ZT.lock=l).catch(()=>{}); }catch(e){}
  renderZT(); ztSay('Test başladı. Bandı başlat, eğimi yüzde bir yap ve saatte 5 kilometre hızla yürüyerek ısın.');
  clearInterval(ZT.timer); ZT.timer=setInterval(()=>ztPaint(false), 250);
}
function ztFinish(msg){
  clearInterval(ZT.timer); ZT.timer=null; try{ ZT.lock&&ZT.lock.release(); }catch(e){}
  const t=ztElapsed(), cur=ZT.stages[ZT.i];
  if(cur && !cur.done){ const into=(t-ZT.warm)%ZT.stage; if(into<120) ZT.stages.pop(); else { cur.endMs=Date.now(); cur.end=new Date().toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit',second:'2-digit'}); try{ if(HR.status==='connected' && HR.bpm) cur.hr=HR.bpm; }catch(e){} } }  // 2 dk'dan kısa ve puansız kademe sayılmaz
  ZT.phase='enter'; ztSay(msg||'Test bitti. Bandı yavaşlat ve 5 dakika yürüyerek soğu.'); ztSave();
  const n=ZT.stages.length;
  workingShow('Test bitiriliyor',['Sayaç durduruldu',`${n} kademe kaydediliyor`,'Son kademe kontrol ediliyor (en az 2 dk koşulan kademeler sayılır)','Puanlama ekranı hazırlanıyor'],4000).then(()=>{ ZT.slide=true; renderZT(); window.scrollTo(0,0); });
}

function ztPts(text){
  const xml=new DOMParser().parseFromString(text,'application/xml'); if(xml.querySelector('parsererror')) throw new Error('Dosya okunamadı. TCX veya GPX olduğundan emin ol.');
  const by=(el,n)=>[...el.getElementsByTagNameNS('*',n)], out=[];
  by(xml,'Trackpoint').forEach(tp=>{ const t=by(tp,'Time')[0], h=by(tp,'HeartRateBpm')[0]; if(t&&h) out.push({t:Date.parse(t.textContent), hr:+((by(h,'Value')[0]||h).textContent)}); });
  if(!out.length) by(xml,'trkpt').forEach(tp=>{ const t=by(tp,'time')[0], h=by(tp,'hr')[0]; if(t&&h) out.push({t:Date.parse(t.textContent), hr:+h.textContent}); });
  return out.filter(p=>p.t && p.hr>30 && p.hr<230);
}
async function ztFile(f){
  if(!f) return; let pts;
  try{ pts=ztPts(await f.text()); }catch(e){ ZT.fileMsg=e.message; return renderZT(); }
  if(!pts.length){ ZT.fileMsg='Dosyada nabız verisi bulunamadı. Saatin nabız kaydettiğinden emin ol.'; return renderZT(); }
  let n=0;
  ZT.stages.forEach(st=>{ if(!st.endMs) return; const w=pts.filter(p=>p.t>st.endMs-30000 && p.t<=st.endMs+2000); if(w.length){ st.hr=Math.round(w.reduce((a,p)=>a+p.hr,0)/w.length); n++; } });
  const t0=(ZT.stages[0]||{}).endMs, tEnd=(ZT.stages[ZT.stages.length-1]||{}).endMs;
  if(t0&&tEnd){ const inT=pts.filter(p=>p.t>=t0-ZT.stage*1000 && p.t<=tEnd+60000); if(inT.length) ZT.peakFile=Math.max(...inT.map(p=>p.hr)); }
  ZT.fileMsg = n ? `${n} kademenin nabzı dosyadan dolduruldu. Kontrol edip gerekirse düzelt.` : 'Dosyadaki zamanlar test saatleriyle örtüşmüyor. Testin yapıldığı koşuyu yüklediğinden emin ol.';
  ztSave(); await workingShow('Saat kaydın okunuyor',['Dosya açılıyor',`${pts.length} nabız ölçümü okunuyor`,'Kademelerin bitiş saatleriyle eşleştiriliyor','Her kademenin son 30 saniyesi hesaplanıyor'],3200); ZT.slide=true; renderZT();
}
document.addEventListener('change', e=>{ if(e.target && e.target.id==='ztFileIn') ztFile(e.target.files[0]); });
function ztCalc(){
  const S=ZT.stages.map(s=>({...s, kmh:ztKmh(s.kmh)})).filter(s=>s.kmh);
  const notes=[];
  // Konuşma testi öncelikli; işaretlenmediyse Borg CR10: ~4 = 2 mmol/L, ~6,5 = 4 mmol/L (Dantas ve ark., 95 koşucu)
  const ok = s => s.talk ? s.talk==='ok' : (s.rpe!=null && s.rpe<=4);
  const mid = s => s.talk ? s.talk==='mid' : (s.rpe!=null && s.rpe>=6 && s.rpe<=7);
  const no = s => s.talk ? s.talk==='no' : (s.rpe!=null && s.rpe>=8);
  let i1=-1; S.forEach((s,i)=>{ if(ok(s)) i1=i; });
  let i2=-1; S.forEach((s,i)=>{ if(i>i1 && mid(s)) i2=i; });
  if(i2<0){ const f=S.findIndex((s,i)=>i>i1 && no(s)); if(f>0 && f-1>i1) i2=f-1; }
  let v1 = i1>=0 ? S[i1].kmh : Math.max(4, S[0].kmh-1);
  let v2 = i2>=0 ? S[i2].kmh : null;
  if(i1<0) notes.push('İlk kademede bile rahat konuşamadın: kolay antrenmanlarını yürüyüş-koşu karışık ve bu hızın altında yap.');
  if(!v2){ v2 = Math.round((v1+ (S.some(no)?1:1.5))*10)/10; notes.push('Test 2. eşiğe ulaşmadan bitti; eşik tempon tahminidir. Bir sonraki testte "emin değilim" noktasına kadar devam et.'); }
  if(v2<=v1){ v2=Math.round((v1+0.5)*10)/10; }
  const hr1 = i1>=0 ? +S[i1].hr||null : null, hr2 = i2>=0 ? +S[i2].hr||null : null;
  const hrs=S.map(s=>+s.hr).filter(Boolean), hrPeak=Math.max(hrs.length?Math.max(...hrs):0, ZT.peakFile||0)||null;
  if(ZT.watch && !(hr1&&hr2)) notes.push('Bazı kademelerin nabzı eksik; nabız bölgeleri için o kademelerin nabzını girmen gerekiyor.');
  if(v1<7) notes.push('Kolay tempon şu an hızlı yürüyüş ile hafif koşu arasında. Bu normal: ilk haftalar yürüyüş-koşu ile başlayacaksın.');
  ZT.res={date:TODAY, v1, v2, hr1:hr1&&hr2?hr1:null, hr2:hr1&&hr2?hr2:null, hrPeak, n:S.length, notes};
  ZT.phase='res'; ZT.fresh=true; ztSaveResult(); renderZT(); window.scrollTo(0,0);
}
function ztSaveResult(){ /* sonuç hesaplanınca otomatik kalıcı kayıt: profil + geçmiş */
  const r=ZT.res; if(!r) return;
  profile.zt={date:r.date, v1:r.v1, v2:r.v2, hr1:r.hr1, hr2:r.hr2, hrPeak:r.hrPeak, n:r.n};
  profile.ztHist=[...(profile.ztHist||[]).filter(h=>h.date!==r.date), {date:r.date, v1:r.v1, v2:r.v2, hr1:r.hr1, hr2:r.hr2, hrPeak:r.hrPeak, res:r, watch:ZT.watch, stages:ZT.stages.map(x=>({kmh:x.kmh, rpe:x.rpe, talk:x.talk, hr:x.hr, end:x.end}))}].slice(-12);
  Store.set('profile', profile); ztClearDraft();
  // Bugün yapıldıysa: bugünün antrenmanı "seviye testi" olarak işaretlenir, planlanan seans haftanın kalanına kayar
  try{ if(r.date===TODAY){ const w=weekState(), d=dowIdx(); w.actual={...(w.actual||{}), [d]:'X_TEST'}; w.missed=(w.missed||[]).filter(x=>x!==d); w.done=[...new Set([...(w.done||[]), d])]; saveWeek(w); } }catch(e){}
  try{ const st=ZT.stages||[], hrs=st.map(x=>+x.hr).filter(x=>x>40), start=ZT.startISO||(r.date+'T12:00:00.000Z');
    const minutes=Math.round((ZT.warm||300)/60 + st.length*(ZT.stage||180)/60);
    const dist=Math.round(((ZT.warm||300)*5/3600 + st.reduce((a,x)=>a+(+x.kmh||0)*(ZT.stage||180)/3600,0))*100)/100;
    const rec={date:r.date, start, name:'VO₂max ve eşik testi', minutes, distKm:dist, avgHr:hrs.length?Math.round(hrs.reduce((a,b)=>a+b,0)/hrs.length):null, maxHr:r.hrPeak||null, rpe:8, load:8*minutes, source:'test'};
    const list=(Store.get('sessions',[])||[]).filter(x=>!(x.source==='test' && x.date===r.date)); list.unshift(rec); list.sort((x,y)=>String(y.start).localeCompare(String(x.start))); Store.set('sessions', list.slice(0,1000)); }catch(e){}
  try{ renderPlan(); renderToday(); }catch(e){}
}
/* ---------- BANT KOŞUSU: adım adım sesli yönlendirme, bitince otomatik kayıt ---------- */
let TR=null;
function trSteps(s, P){
  const pc=(P&&P.c&&P.c.paces)||{}, k=t=>{ const a=(String(t||'').match(/\d{1,2}:\d{2}/g)||[]).map(kmhOf).filter(Boolean); return a.length? a.reduce((x,y)=>x+y,0)/a.length : null; };
  const r5=x=>Math.round(x*2)/2, W=5;
  const E=r5(k(pc.E)||7.5), T=r5(k(pc.T)||E+1.5), I=r5(k(pc.I)||T+1);
  const txt=(s.lines||[]).join(' '), kmM=txt.match(/(\d+(?:[.,]\d+)?)\s*km/), km=+s.km||(kmM?parseFloat(kmM[1].replace(',','.')):null);
  const st=[], add=(lab,kmh,sec,kind,inc)=>st.push({lab,kmh:r5(Math.max(W,kmh)),sec:Math.round(sec),kind,inc:inc||1});
  const warm=()=>{ add('Isınma yürüyüşü',W+0.5,180,'warm'); add('Isınma koşusu',E,720,'warm'); };
  const cool=m=>add('Soğuma',E-1,(m||10)*60,'cool');
  const sid=s.sid||''; let m;
  if((m=txt.match(/Koş-yürü, toplam (\d+) dk: (\d+) dk koş \/ (\d+) dk yürü/))){ // koş-yürü günleri: süre dolana kadar koş ve yürü dönüşümü
    const tot=+m[1], a=+m[2], b=+m[3], n=Math.max(1,Math.round(tot/(a+b))), hm=txt.match(/koşu bölümlerinde (\d+(?:,\d+)?) km\/s/), v=hm?parseFloat(hm[1].replace(',','.')):null;
    add('Isınma yürüyüşü',W+0.5,300,'warm');
    for(let i=0;i<n;i++){ add(`Koş ${i+1}/${n}`,v?Math.floor(v*2)/2:E,a*60,'easy'); if(i<n-1) add('Yürü',W+0.5,b*60,'rec'); }
    add('Soğuma yürüyüşü',W,300,'cool'); }
  else if(/^R_INT/.test(sid) && (m=txt.match(/(\d+)\s*×\s*(\d+)\s*sn yokuş, aralar\s*(\d+)\s*(sn|dk)/))){ warm(); const n=+m[1], rs=+m[3]*(m[4]==='dk'?60:1); for(let i=0;i<n;i++){ add(`Yokuş ${i+1}/${n}`,E+1,+m[2],'work',6); if(i<n-1) add('Toparlanma (düz jog)',E-1.5,rs,'rec'); } cool(); }
  else if(/^R_THR/.test(sid) && (m=txt.match(/(\d+)\s*×\s*(\d+)\s*dk[^,.]*,\s*ara(?:lar)?\s*(\d+)\s*dk/))){ warm(); const n=+m[1]; for(let i=0;i<n;i++){ add(`Eşik ${i+1}/${n}`,T,+m[2]*60,'work'); if(i<n-1) add('Toparlanma (jog)',E-1,+m[3]*60,'rec'); } cool(); }
  else if(/^R_INT/.test(sid) && (m=txt.match(/(\d+)\s*×\s*(\d+)\s*(dk|m)\b[^,.]*,\s*aralar?\s*(\d+)/))){ warm(); const n=+m[1], dur=m[3]==='dk'? +m[2]*60 : (+m[2]/1000)/I*3600; for(let i=0;i<n;i++){ add(`Interval ${i+1}/${n}`,I,dur,'work'); if(i<n-1) add('Toparlanma (jog)',E-1.5,+m[4]*60,'rec'); } cool(); }
  else if(/^R_FART/.test(sid)){ warm(); for(let i=0;i<8;i++){ add(`Canlı tempo ${i+1}/8`,T,60,'work'); add('Rahat koşu',E,120,'rec'); } cool(); }
  else if(/^R_EASYH/.test(sid) && km){ add('Kolay koşu',E,km/E*3600,'easy'); for(let i=0;i<6;i++){ add(`Yokuş sprinti ${i+1}/6`,E+3.5,15,'work',7); add('Yürüyüş (eğim %1)',W,120,'rec'); } add('Soğuma yürüyüşü',W,300,'cool'); }
  else if(/^R_(EASY|LONG)/.test(sid) && km){ add(sid==='R_LONG'?'Uzun koşu':'Kolay koşu',E,km/E*3600,'easy'); add('Soğuma yürüyüşü',W,180,'cool'); }
  return st.length? st : null;
}
function hrTile(id, tg){ /* saatten canlı nabız: bağlıyken büyük gösterilir; hedef aralık varsa renkle uyarır */
  const el=$(id); if(!el) return; let bpm=null; try{ if((HR.status==='connected'||HR.status==='reconnecting') && HR.bpm) bpm=HR.bpm; }catch(e){}
  if(!bpm){ el.className='hrt off'; el.innerHTML=`<span class="hh">♥</span><span><b>Nabız</b><small>Saatin bağlandığında nabzın burada canlı görünür; saate bakman gerekmez.</small></span>`; return; }
  const lo=tg&&tg[0], hi=tg&&tg[1], st = hi&&bpm>hi ? 'hi' : lo&&bpm<lo ? 'lo' : 'ok';
  el.className='hrt '+(tg?st:'');
  el.innerHTML=`<span class="hh">♥</span><span class="hb">${bpm}</span><span><b>atım/dk</b><small>${tg? (st==='hi'?'Hedefin üstünde: hızı biraz düşür':st==='lo'?'Hedefin altında: hızlanabilirsin':'Hedef aralıkta') + ` · hedef ${lo&&hi?lo+'–'+hi:hi?'≤ '+hi:'≥ '+lo}` : 'Canlı nabız'}</small></span>`;
}
function trTotal(){ return TR.steps.reduce((a,x)=>a+x.sec,0); }
function trEl(){ const now=TR.pausedAt||Date.now(); return Math.max(0,(now-TR.t0-TR.paused)/1000)*(TR.fast||1); }  // ?trfast: test için 60 kat hızlı
function trPos(t){ let acc=0; for(let i=0;i<TR.steps.length;i++){ const d=TR.steps[i].sec; if(t<acc+d) return {i, into:t-acc, left:acc+d-t}; acc+=d; } return null; }
function trSave(){ try{ localStorage.setItem('fc.tr', JSON.stringify({...TR, timer:null, lock:null})); }catch(e){} }
function trStart(s, sid){
  const P=plan(), st=s.steps || trSteps({...s, sid}, P); if(!st) return false;
  TR={ex:(s.ex||[]).some(x=>!x.corr)?s:null, lib:!!s.lib, fast:/trfast/.test(location.search)?60:1, name:s.name, sid, steps:st.map(z=>({...z, plan:z.kmh})), t0:Date.now(), paused:0, pausedAt:null, i:-1, hr:[], cue:'', date:TODAY, start:new Date().toISOString()};
  try{ Voice.unlock&&Voice.unlock(); }catch(e){}
  trSave(); trOpen(); ztSay(`Antrenman başladı. Bandı başlat, eğimi yüzde bir yap. ${st[0].lab}: hız ${String(st[0].kmh).replace('.',' virgül ')}.`); return true;
}
function trOpen(){
  let el=document.getElementById('trRun'); if(!el){ el=document.createElement('div'); el.id='trRun'; el.className='ztrun trrun'; document.body.appendChild(el); }
  el.classList.remove('hidden'); document.body.style.overflow='hidden';
  try{ navigator.wakeLock&&navigator.wakeLock.request('screen').then(l=>TR.lock=l).catch(()=>{}); }catch(e){}
  el.innerHTML=`<div class="top"><span id="trLab"></span><span><button class="btn sm trb" data-act="trPause" id="trPB">Duraklat</button> <button class="btn sm trb" data-act="trEnd">Bitir</button></span></div>
    <div class="do" id="trDo"></div><div class="spd"><span id="trSpd"></span><small>km/s</small></div><div class="sub" id="trSub"></div>
    <div class="cadj"><button data-act="trAdj" data-v="-0.5" aria-label="Hızı yarım düşür">−</button><span>Bandın hızı farklıysa düzelt</span><button data-act="trAdj" data-v="0.5" aria-label="Hızı yarım artır">+</button></div>
    <div class="cmsg" id="trMsg" role="status"></div>
    <div class="cfb"><button data-act="trFeel" data-v="hard">Zor geldi</button><button data-act="trFeel" data-v="easy">Kolay geldi</button><button class="pn" data-act="trPain">Ağrım var</button></div><div id="trCool"></div>
    <div class="tmrow"><span class="tm" id="trTm"></span><span>bu adımda kalan</span></div><div class="bar"><i id="trBar"></i></div>
    <div class="nxt" id="trNext"></div><div class="hrt" id="trHr"></div><div class="tot" id="trTot"></div><div class="lad" id="trLad"></div>`;
  TR.i=-1; trMsg(TR.msg||'Antrenörün yanında. Koşarken nasıl hissettiğini düğmelerle söyle, hızı ona göre ayarlayayım.'); if(TR.offer) trOfferCool(); clearInterval(TR.timer); TR.timer=setInterval(trPaint,250); trPaint(); if(TR.painOpen) trPainOpen();
}
function trPaint(){
  if(!TR || !document.getElementById('trRun')) return;
  const t=trEl(), tot=trTotal(), pos=trPos(t), kf=v=>String(v).replace('.',',');
  if(!pos) return trFinish(true);
  const x=TR.steps[pos.i], nx=TR.steps[pos.i+1];
  if(pos.i!==TR.i){ TR.i=pos.i; TR.cue=''; trSave(); const _z=(profile.zt||{}).hr1; if(t>2 || x.kind==='easy') trSay(`${trSetNote(pos.i)}${x.lab}. Hızı ${String(x.kmh).replace('.',' virgül ')} yap${x.inc!==1?`, eğimi yüzde ${x.inc}`:''}.${x.kind==='easy'&&_z&&!/ ([2-9]|\d\d)\/\d+$/.test(x.lab)?` Bu hız bir referans. Asıl hedef nabzın ${_z} altında kalması; nabız yükselirse yavaşla.`:''}`);
    trLad(); }
  if(nx && pos.left<=10 && pos.left>3 && !TR.cue){ TR.cue='n'; ztSay(`On saniye sonra ${nx.lab}. Hız ${String(nx.kmh).replace('.',' virgül ')}.`); }
  if(nx && x.sec>=20){ TR.cues=TR.cues||{}; [3,2,1].forEach(n=>{ const key=pos.i+':'+n; if(pos.left<=n && pos.left>n-1 && !TR.cues[key]){ TR.cues[key]=1; ztSay(['','Bir','İki','Üç'][n]); } }); }
  try{ if(HR.status==='connected' && HR.bpm && (!TR.hrT || Date.now()-TR.hrT>5000)){ TR.hr.push(HR.bpm); TR.hrT=Date.now(); } }catch(e){}
  if(!TR.pausedAt) trCoach(x, pos, t);
  $('trLab').textContent=`Adım ${pos.i+1}/${TR.steps.length}`;
  hrTile('trHr', trHrTarget(x));
  const z1=(profile.zt||{}).hr1;
  $('trDo').textContent = TR.pausedAt ? 'Duraklatıldı · devam etmek için Devam’a bas' : x.kind==='work' ? `${x.lab}: hızı buna çıkar` : x.kind==='rec' ? `${x.lab}: hızı buna düşür` : (x.kind==='easy' && z1) ? `${x.lab}: referans hız · asıl hedef nabız ${Math.round(z1*0.9)}–${z1}` : `${x.lab}: bandı bu hıza ayarla`;
  $('trSpd').textContent=kf(x.kmh); $('trSub').innerHTML=`Eğim <b>%${x.inc}</b> · tempo <b>${paceOf(x.kmh*1000/60)} /km</b>${TR.hr.length?` · nabız <b>${TR.hr[TR.hr.length-1]}</b>`:''}`;
  $('trTm').textContent=ztFmt(pos.left); $('trBar').style.width=Math.min(100,pos.into/x.sec*100)+'%';
  const nEl=$('trNext'), soon=nx&&pos.left<=10; nEl.classList.toggle('now',!!soon);
  nEl.innerHTML = !nx ? `Son adım · ${ztFmt(pos.left)} sonra antrenman biter ve kaydedilir` : soon ? `<b>${Math.ceil(pos.left)} sn sonra hızı ${kf(nx.kmh)} km/s yap</b>` : `Sonraki: <b>${esc(nx.lab)} · ${kf(nx.kmh)} km/s</b>`;
  $('trTot').textContent=`Toplam ${ztFmt(t)} / ${ztFmt(tot)}`;
  $('trPB').textContent = TR.pausedAt ? 'Devam' : 'Duraklat';
}
/* ---------- BANTTA ANLIK ANTRENÖR: sabit kurallar, yapay zekâ yok ----------
   Hedef hız adımın kmh alanıdır; adım içinde değişirse z.seg'e yazılır, mesafe gerçek hızlardan hesaplanır. */
const TRV = v=>String(v).replace('.',' virgül ');
function trKm(z, done){ const g=z.seg||[{at:0,kmh:z.kmh}]; let km=0; g.forEach((q,i)=>{ const a=Math.min(done,q.at), b=Math.min(done, g[i+1]?g[i+1].at:done); km+=Math.max(0,b-a)*q.kmh/3600; }); return km; }
function trSet(i, v, into){ const z=TR.steps[i]; v=Math.round(Math.min(z.plan+3, Math.max(4,v))*2)/2; if(v===z.kmh) return false; if(into!=null){ z.seg=z.seg||[{at:0,kmh:z.kmh}]; z.seg.push({at:into,kmh:v}); } z.kmh=v; return true; }
function trLad(){ const el=$('trLad'); if(el) el.innerHTML=TR.steps.map((z,j)=>`<div class="${j===TR.i?'cur':j<TR.i?'ok':''}"><span>${esc(z.lab)}</span><span>${String(z.kmh).replace('.',',')} km/s · ${ztFmt(z.sec)}</span></div>`).join(''); }
function trMsg(t){ TR.msg=t; const el=$('trMsg'); if(el) el.textContent=t; }
function trSay(t){ try{ Voice.busyUntil=0; }catch(e){} ztSay(t); }  // antrenör cevabı bekletilmez, süren cümleyi keser
function trTell(t, spoken){ trMsg(t); trSay(spoken||t.replace(/(\d),(\d)/g,'$1 virgül $2')); }
function trLog(k){ (TR.fb=TR.fb||[]).push({k, i:TR.i, lab:TR.steps[TR.i]&&TR.steps[TR.i].lab, t:Math.round(trEl())}); }
function trGrp(z){ return z.lab.replace(/\s*\d+\/\d+$/,''); }
function trLater(i, dv){ const g=trGrp(TR.steps[i]); let n=0; for(let j=i+1;j<TR.steps.length;j++) if(TR.steps[j].kind===TR.steps[i].kind && trGrp(TR.steps[j])===g){ trSet(j,TR.steps[j].kmh+dv); n++; } return n; }
function trNextWork(i){ for(let j=i+1;j<TR.steps.length;j++) if(TR.steps[j].kind==='work') return j; return -1; }
function trHrTarget(x){ const z=profile.zt||{}; if(!z.hr1||!z.hr2) return null; return x.kind==='work' ? (/^Eşik/.test(x.lab)?[z.hr2-3,z.hr2+3]:/^Interval/.test(x.lab)?[z.hr2,null]:null) : [null,z.hr1]; }
function trAfter(){ trSave(); trLad(); trPaint(); }
function trAdj(dv){ if(!TR||TR.pausedAt) return; const p=trPos(trEl()); if(!p) return; const x=TR.steps[p.i], old=x.kmh; if(!trSet(p.i,old+dv,p.into)) return; TR.steps.forEach((z,j)=>{ if(j>p.i && z.kind===x.kind && trGrp(z)===trGrp(x) && z.kmh===old) trSet(j,x.kmh); });
  trMsg(`Hız ${String(TR.steps[p.i].kmh).replace('.',',')} km/s olarak kaydedildi.`); trAfter(); }
function trFeel(v){
  if(!TR||TR.pausedAt) return; const now=trEl(), p=trPos(now); if(!p) return;
  if(TR.feelT!=null && now-TR.feelT<5) return; TR.feelT=now;   // çift dokunma
  const x=TR.steps[p.i], K=q=>String(q).replace('.',','); trLog(v);
  if(v==='hard'){
    TR.hard=(TR.hard||0)+1;
    if(x.kind==='work'){
      trSet(p.i,x.kmh-0.5,p.into); const n=trLater(p.i,-0.5); let rest='';
      if(TR.hard>=2 && n){ let k=0; for(let j=p.i+1;j<TR.steps.length;j++) if(TR.steps[j].kind==='rec' && TR.steps[j].sec<240){ TR.steps[j].sec+=30; k++; } if(k) rest=' Dinlenmeleri de 30 saniye uzattım.'; }
      if(TR.hard>=3){ TR.offer=true; trOfferCool(); trTell(`Bugün vücudun yorgun. Hızı ${K(x.kmh)} yap. İstersen soğumaya geç; bu da iyi bir antrenman.`); }
      else trTell(`Tamam. Hızı ${K(x.kmh)} yap.${n?' Kalan setleri de yavaşlattım.':''}${rest}`);
    } else if(x.kind==='rec'){
      x.sec+=60; let j=trNextWork(p.i); if(j<0) j=TR.steps.findIndex((z,q)=>q>p.i && z.kind==='easy'); if(j>=0){ trSet(j,TR.steps[j].kmh-0.5); trLater(j,-0.5); }
      if(TR.hard>=3){ TR.offer=true; trOfferCool(); }
      trTell(`Tamam. Dinlenmeni 1 dakika uzattım.${j>=0?` Sonraki set ${K(TR.steps[j].kmh)} olacak.`:''}${TR.hard>=3?' İstersen soğumaya geç.':''}`);
    } else {
      trSet(p.i,x.kmh-0.5,p.into); trLater(p.i,-0.5); if(TR.hard>=3){ TR.offer=true; trOfferCool(); }
      trTell(`Hızı ${K(x.kmh)} yap. Rahat cümle kurabilmelisin; gerekirse yürü.${TR.hard>=3?' İstersen soğumaya geç.':''}`);
    }
  } else {
    const tg=trHrTarget(x), bpm=trBpm(), j=x.kind==='work'?p.i:trNextWork(p.i);
    if(x.kind==='easy'||x.kind==='cool') trTell('Güzel. Bu koşu kolay hissettirmeli; hızı artırma.');
    else if(x.kind==='warm') trTell('Güzel. Isınmada acele yok; hızı koru.');
    else if(bpm && tg && tg[1] && bpm>=tg[1]) trTell('İyi gidiyorsun ama nabzın üst sınırda. Hızı koru.');
    else if(x.kind==='work' ? !TR.steps.some((z,q)=>q>p.i&&z.kind==='work') : j<0) trTell('Harika. Artırma, böyle bitir.');
    else { const q=x.kind==='work'?trNextWork(p.i):j, nz=TR.steps[q];
      if(nz.kmh>=nz.plan+0.5) trTell('Güzel. Bugün için yeterince artırdık; hızı koru.');
      else { trSet(q,nz.kmh+0.5); trLater(q,0.5); trTell(`Güzel. ${x.kind==='work'?'Bu seti aynı hızda bitir. ':''}Sonraki set ${K(nz.kmh)} olacak.`); } }
  }
  trAfter();
}
function trBpm(){ try{ return HR.status==='connected' && HR.bpm && Date.now()-HR.last<10000 ? HR.bpm : null; }catch(e){ return null; } }
/* Tekrar eden kontrol: nabız sınırı, set ortası ve uzun koşu hatırlatmaları */
function trCoach(x, pos, t){
  const hi=(trHrTarget(x)||[])[1], bpm=trBpm();
  if(hi && bpm && bpm>hi+2 && pos.into>90 && pos.left>25){ if(TR.hiT==null) TR.hiT=t;
    if(t-TR.hiT>=20 && (TR.hiN||0)<4 && (TR.hiL==null||t-TR.hiL>120)){ TR.hiL=t; TR.hiT=null; TR.hiN=(TR.hiN||0)+1; const i=pos.i;
      if(trSet(i,x.kmh-0.5,pos.into)){ trLater(i,-0.5); trLog('hr'); trTell(`Nabzın ${bpm}, hedefin üstünde. Hızı ${String(x.kmh).replace('.',',')} yap.`); trSave(); trLad(); } }
  } else TR.hiT=null;
  TR.said=TR.said||{}; const once=(k,f)=>{ if(!TR.said[k]){ TR.said[k]=1; f(); } }, quiet=TR.feelT==null||t-TR.feelT>15;
  if(x.kind==='work' && x.sec>=150 && pos.into>=x.sec/2 && pos.left>20) once('h'+pos.i,()=>{ if(quiet) trTell('Setin yarısı bitti. Omuzların gevşek, adımların kısa ve sık olsun.'); });
  if(x.kind==='easy' && pos.left>60){ const m=Math.floor(pos.into/600); if(m>0) once('e'+pos.i+'_'+m,()=>{ if(quiet) trTell(`${m*10} dakika oldu. Rahat konuşabiliyor musun? Zorlanıyorsan Zor geldi’ye bas.`); }); }
}
function trSetNote(i){ const a=TR.steps[i-1], m=a&&a.kind==='work'&&a.lab.match(/(\d+)\/(\d+)$/); if(!m) return ''; const left=m[2]-m[1], t=left?`${m[1]}. set bitti, ${left} set kaldı. `:'Son set de bitti, harika iş. '; trMsg(t.trim()); return t; }
function trOfferCool(){ const el=$('trCool'); if(el) el.innerHTML='<button class="btn trb" style="width:100%;margin-top:8px" data-act="trCoolNow">Soğumaya geç</button>'; }
function trCoolNow(){ if(!TR) return; const p=trPos(trEl()); if(!p) return;
  if(!TR.planMin) TR.planMin=Math.round(trTotal()/60);
  const cur=TR.steps[p.i]; cur.sec=Math.max(1,p.into); const pain=(TR.fb||[]).some(z=>z.k==='pain');
  TR.steps=[...TR.steps.slice(0,p.i+1), {lab:'Soğuma yürüyüşü',kmh:pain?4:5,plan:pain?4:5,sec:300,kind:'cool',inc:1}];
  TR.offer=false; const el=$('trCool'); if(el) el.innerHTML=''; trMsg('Soğumaya geçtik. Rahatça yürü.'); trAfter(); }
function trPainOpen(){ if(!TR) return; if(!TR.pausedAt) TR.pausedAt=Date.now(); if(!TR.painOpen){ trLog('pain'); TR.painOpen=true; ztSay('Bandı yavaşlat ve dur. Ağrıyla koşmaya devam etme.'); } trSave();
  let el=$('trPain'); if(!el){ el=document.createElement('div'); el.id='trPain'; el.className='cpain'; $('trRun').appendChild(el); }
  el.innerHTML=`<h2>Bandı yavaşlat ve dur</h2><p>Ağrıyla koşmaya devam etme. Yürürken ağrı yoksa 5 dakika yavaş yürüyüp bitirebilirsin.</p><p><b>Göğüs ağrısı, nefes darlığı ya da baş dönmesi varsa</b> yürüme; otur, yardım iste ve 112’yi ara.</p>
    <button class="btn gold lg" data-act="trPainEnd">Bitir ve kaydet</button><button class="btn trb" data-act="trCoolNow">Yürürken ağrım yok, yavaş yürüyüp bitireyim</button><button class="btn trb" data-act="trPainNo">Yanlışlıkla bastım, devam et</button>`; trPaint(); }
function trPainClose(keep){ if(!TR) return; const el=$('trPain'); if(el) el.remove(); TR.painOpen=false; if(!keep) TR.fb=(TR.fb||[]).filter((z,i,a)=>!(z.k==='pain'&&i===a.length-1)); if(TR.pausedAt){ TR.paused+=Date.now()-TR.pausedAt; TR.pausedAt=null; } trSave(); trPaint(); }
function trRecap(x){ const L=x.coachLog||[], n=k=>L.filter(z=>z.k===k).length, o=[]; if(n('hard')) o.push(`${n('hard')} kez zor geldi dedin, yükü azalttık.`); if(n('easy')) o.push(`${n('easy')} kez kolay geldi dedin.`); if(n('hr')) o.push(`Nabzın yükseldiği için ${n('hr')} kez hız düşürdük.`); if(n('pain')) o.push('Ağrı bildirdin. Ağrı sürerse koşma, uzmana görün.'); return o.length?`<div class="fuel"><b class="fh">Antrenör notu</b><p style="margin:0;font-size:14px">${o.join(' ')}</p></div>`:''; }
function trPauseToggle(){ if(!TR) return; if(TR.pausedAt){ TR.paused+=Date.now()-TR.pausedAt; TR.pausedAt=null; ztSay('Devam.'); } else { TR.pausedAt=Date.now(); ztSay('Duraklatıldı.'); } trSave(); trPaint(); }
function trFinish(auto){
  if(!TR) return; clearInterval(TR.timer); try{ TR.lock&&TR.lock.release(); }catch(e){}
  const t=trEl(); let acc=0;
  const steps=TR.steps.map(z=>{ const done=Math.max(0,Math.min(z.sec,t-acc)); acc+=z.sec; const km=trKm(z,done); return {lab:z.lab, kmh:done>0?Math.round(km/done*36000)/10:z.kmh, inc:z.inc, sec:z.sec, done:Math.round(done), km}; }).filter(z=>z.done>0);
  const dist=Math.round(steps.reduce((a,z)=>a+z.km,0)*100)/100, minutes=Math.max(1,Math.round(t/60));
  const hr=TR.hr, rec={date:TR.date, start:TR.start, name:TR.name, minutes, distKm:dist, paceSec:dist>0?Math.round(t/dist):null, avgHr:hr.length?Math.round(hr.reduce((a,b)=>a+b,0)/hr.length):null, maxHr:hr.length?Math.max(...hr):null, steps, source:'bant', planned:TR.planMin||Math.round(trTotal()/60), ...(TR.fb&&TR.fb.length?{coachLog:TR.fb}:{}), ...(TR.lib?{lib:true}:{})};
  ztSay(auto?'Antrenman bitti. Bandı yavaşlat. Kaydediyorum.':'Antrenman kaydediliyor.');
  workingShow('Antrenmanın kaydediliyor',['Süre ve mesafe hesaplanıyor','Antrenman kaydediliyor','Plan güncelleniyor'],1800).then(()=>{
    const list=(Store.get('sessions',[])||[]).filter(z=>z.start!==rec.start); list.unshift(rec); Store.set('sessions', list.slice(0,1000));
    try{ if(rec.date===TODAY && !TR.lib && !TR.ex){ const w=weekState(), d=dowIdx(); w.done=[...new Set([...(w.done||[]), d])]; w.missed=(w.missed||[]).filter(z=>z!==d); saveWeek(w); } }catch(e){}
    try{ localStorage.removeItem('fc.tr'); }catch(e){}
    TR.saved=rec; trSummary(); try{ renderToday(); renderPlan(); }catch(e){}
  });
}
function trSummary(){
  const el=document.getElementById('trRun'), x=TR.saved; if(!el||!x) return;
  el.innerHTML=`<div class="zsaved" style="margin-top:8px"><b>✓ Antrenmanın kaydedildi</b><span>${TR.lib?'Plan dışı koşu olarak kaydedildi; planındaki günü değiştirmez.':TR.ex?'Sırada bugünün kuvvet hareketleri var.':'Bugünün antrenmanı tamamlandı olarak işaretlendi.'} Ayrıntısı Antrenmanlarım’da.</span></div>
    <h2 style="font-size:26px;margin:16px 0 4px">${esc(x.name)}</h2><p style="color:#8E8E95;margin:0 0 12px">${esc(trDate(x.start))}${x.planned&&x.minutes<x.planned-2?` · planın ${x.planned} dakikasının ${x.minutes} dakikası yapıldı`:''}</p>
    <div class="res2">${actStats(x).map(([k,v])=>`<div><span>${k}</span><b>${esc(v)}</b></div>`).join('')}</div>
    ${trRecap(x)}${TR.ex?`<button class="btn gold lg" style="width:100%;margin-top:14px" data-act="trStr">Kuvvet hareketlerine geç</button>`:''}
    <p style="margin:18px 0 6px;font-weight:700">Ne kadar zordu? <span style="color:#8E8E95;font-weight:500">(isteğe bağlı)</span></p>
    <div class="rpe10">${[1,2,3,4,5,6,7,8,9,10].map(n=>`<button data-act="trRpe" data-v="${n}" aria-pressed="${x.rpe===n}">${n}</button>`).join('')}</div>
    <div class="row" style="gap:8px;margin-top:18px"><button class="btn gold" data-act="trDone" data-to="acts">Antrenmanlarım’da gör</button><button class="btn" data-act="trDone">Kapat</button></div>`;
}
function trClose(){ const el=document.getElementById('trRun'); if(el) el.classList.add('hidden'); document.body.style.overflow=''; if(TR) clearInterval(TR.timer); TR=null; }
setTimeout(()=>{ try{ const o=JSON.parse(localStorage.getItem('fc.tr')||'null'); if(o && o.steps && Date.now()-o.t0<5*3600e3){ TR={...o, timer:null}; trOpen(); } }catch(e){} }, 300);
/* ---------- ÇALIŞIYOR EKRANI: analiz / kayıt adımları ---------- */
function workingShow(title, steps, ms){
  ms=ms||2200; return new Promise(res=>{
    let el=document.getElementById('working'); if(!el){ el=document.createElement('div'); el.id='working'; document.body.appendChild(el); }
    const paint=k=>{ el.innerHTML=`<div class="wk" role="status" aria-live="polite"><div class="wkspin" aria-hidden="true"></div><h2>${esc(title)}</h2><ul>${steps.map((t,i)=>`<li class="${i<k?'ok':i===k?'on':''}"><i>${i<k?'✓':''}</i><span>${esc(t)}</span></li>`).join('')}</ul></div>`; };
    el.classList.remove('hidden'); let k=0; paint(0);
    const tm=setInterval(()=>{ k++; paint(k); if(k>=steps.length){ clearInterval(tm); setTimeout(()=>{ el.classList.add('hidden'); res(); },380); } }, ms/steps.length);
  });
}
function ztApply(){ go('plan'); }
function ztShowDate(dt){ const h=(profile.ztHist||[]).find(t=>t.date===dt); if(!h||!h.res) return toast('Bu testin ayrıntısı kayıtlı değil.'); ZT.res=h.res; ZT.stages=h.stages||[]; ZT.watch=h.watch; ZT.fresh=false; ZT.phase='res'; renderZT(); go('ztest'); }
const ACTS={sel:null};
const SRC={gps:['GPS koşusu','G'],bant:['Bant koşusu','B'],test:['VO₂max ve eşik testi','T'],dosya:['Saat kaydı','S'],rehber:['Rehberli','R'],manual:['Elle girildi','E'],'koç':['Koça söylendi','K'],strava:['Strava','S'],live:['Canlı kayıt','C']};
function actList(){ return (Store.get('sessions',[])||[]).slice().sort((x,y)=>String(y.start||y.date).localeCompare(String(x.start||x.date))); }
function trDate(iso){ try{ return new Date(iso.length<=10?iso+'T12:00':iso).toLocaleDateString('tr-TR',{day:'numeric',month:'short',weekday:'short'}); }catch(e){ return iso; } }
function fmtDur(min){ min=Math.round(min||0); return min>=60?`${Math.floor(min/60)} sa ${min%60} dk`:`${min} dk`; }
function actStats(x){ const pace=x.paceSec || (x.distKm>0&&x.minutes?x.minutes*60/x.distKm:null);
  return [['Süre',x.minutes?fmtDur(x.minutes):null],['Mesafe',x.distKm?String(x.distKm).replace('.',',')+' km':null],['Ort. tempo',pace?paceOf(1000/pace*60)+' /km':null],['Ort. nabız',x.avgHr?x.avgHr+' atım/dk':null],['Maks. nabız',x.maxHr?x.maxHr+' atım/dk':null],['Zorluk',x.rpe!=null?x.rpe+'/10':null]].filter(r=>r[1]); }
function renderActs(){
  const el=$('tab-acts'); if(!el) return;
  const L=actList();
  if(ACTS.sel){ const x=L.find(a=>a.start===ACTS.sel); if(x) return el.innerHTML=actDetailHTML(x); ACTS.sel=null; }
  const zt=profile.zt;
  let lastMonth='';
  el.innerHTML=`<div class="phead vhero" style="--bgimg:url(${V4('antrenmanlarim-hero')})"><h1>Antrenmanlarım</h1><p>Yaptığın her koşu, test ve antrenman burada. Bir kayda dokun, ayrıntısını gör.</p>
      <div class="pst"><span><b>${L.length}</b> kayıt</span>${zt?`<span>Seviye: <b>${String(zt.v1).replace('.',',')}–${String(zt.v2).replace('.',',')} km/s</b></span>`:''}</div></div>
    ${L.length?'':`<div class="card"><img src="${V4('bos-durum')}" alt="" class="emptyimg" loading="lazy"><h2>Henüz kayıt yok</h2><p class="small mute">Bugünün antrenmanını uygulamadan başlattığında bitince buraya kendiliğinden kaydedilir. Seviye testi, GPS koşuları ve yüklediğin saat kayıtları da burada görünür.</p><button class="btn gold" data-nav="today">Bugünün antrenmanına git</button></div>`}
    <div class="alist">${L.map(x=>{ const m=new Date((x.start||x.date).length<=10?x.date+'T12:00':x.start).toLocaleDateString('tr-TR',{month:'long',year:'numeric'}); const hd=m!==lastMonth?`<h2 class="mgh">${m}</h2>`:''; lastMonth=m;
      const st=actStats(x).slice(0,3).map(r=>r[1]).join(' · '), sr=SRC[x.source]||['Kayıt','•'];
      return hd+`<button class="arow" data-act="actOpenOne" data-k="${esc(x.start||x.date)}"><span class="aic"><img src="${V4(({bant:'kaynak-bant',gps:'kaynak-gps',test:'kaynak-test',dosya:'kaynak-saat',strava:'kaynak-saat',rehber:'kaynak-kuvvet'})[x.source] || (/kuvvet/i.test(x.name||'')?'kaynak-kuvvet':'tur-kolay'))}" alt="" loading="lazy"></span><span class="art"><b>${esc(x.name||'Antrenman')}</b><small>${esc(trDate(x.start||x.date))} · ${esc(sr[0])}</small><small class="ast">${esc(st)}</small></span><svg class="mchev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg></button>`; }).join('')}</div>`;
}
function actDetailHTML(x){
  const sr=SRC[x.source]||['Kayıt','•'], st=actStats(x);
  let body='';
  if(x.steps && x.steps.length) body+=`<h3 class="ah">Adımlar</h3><table class="ztbl"><tr><th>Adım</th><th>Hız</th><th>Süre</th></tr>${x.steps.map(z=>`<tr><td>${esc(z.lab)}</td><td>${String(z.kmh).replace('.',',')} km/s${z.inc&&z.inc!==1?` · %${z.inc}`:''}</td><td>${ztFmt(z.done!=null?z.done:z.sec)}</td></tr>`).join('')}</table>`;
  if(x.splits && x.splits.length) body+=`<h3 class="ah">Kilometreler</h3><table class="ztbl"><tr><th>Km</th><th>Tempo</th></tr>${x.splits.map((z,i)=>`<tr><td>${i+1}</td><td>${typeof z==='number'?paceOf(1000/z*60):esc(String(z.pace||z))} /km</td></tr>`).join('')}</table>`;
  if(x.zones){ const zz=Array.isArray(x.zones)?x.zones:Object.values(x.zones), tot=zz.reduce((a,b)=>a+(+b||0),0)||1; body+=`<h3 class="ah">Nabız bölgeleri</h3>${zz.map((v,i)=>`<div class="zbar"><span>Bölge ${i+1}</span><i style="width:${Math.round((+v||0)/tot*100)}%"></i><b>${Math.round(+v||0)} dk</b></div>`).join('')}`; }
  if(x.setLog && x.setLog.length) body+=`<h3 class="ah">Setler</h3><table class="ztbl"><tr><th>Hareket</th><th>Ağırlık</th><th>Tekrar</th></tr>${x.setLog.map(z=>`<tr><td>${esc(z.ex||'')}</td><td>${esc(z.kg||'–')}</td><td>${esc(String(z.tekrar||'–'))}</td></tr>`).join('')}</table>`;
  if(x.source==='test'){ const h=(profile.ztHist||[]).find(t=>t.date===x.date); if(h) body+=`<h3 class="ah">Test sonucu</h3><div class="res2"><div><span>Kolay tempo üst sınırı</span><b>${String(h.v1).replace('.',',')} km/s</b></div><div><span>Eşik tempo</span><b>${String(h.v2).replace('.',',')} km/s</b></div>${h.hr1?`<div><span>Zone 2 üst sınırı</span><b>${h.hr1} atım/dk</b></div>`:''}${h.hr2?`<div><span>Eşik nabız</span><b>${h.hr2} atım/dk</b></div>`:''}</div><button class="btn" style="margin-top:10px" data-act="ztShowDate" data-k="${esc(h.date)}">Tam test sonucunu aç</button>`; }
  if(x.source==='gps'){ try{ const rt=(Store.get('gpsRoutes',{},true)||{})[x.start]; if(rt&&rt.length>1) body+=`<h3 class="ah">Rota</h3>${grRouteSVG(rt.map(q=>({lat:q[0],lon:q[1]})))}`; }catch(e){} }
  return `<button class="lnk" data-act="actsBack" style="margin:4px 0 12px;display:inline-block">← Antrenmanlarım</button>
    <div class="phead"><h1>${esc(x.name||'Antrenman')}</h1><p>${esc(trDate(x.start||x.date))} · ${esc(sr[0])}</p></div>
    <div class="card"><div class="res2">${st.map(([k,v])=>`<div><span>${k}</span><b>${esc(v)}</b></div>`).join('')}</div>${body}
    <button class="btn sm" style="margin-top:16px" data-act="actDel" data-k="${esc(x.start||x.date)}">Bu kaydı sil</button></div>`;
}
function ztShowLast(){ const h=(profile.ztHist||[]).slice(-1)[0]; if(!h||!h.res) return; ZT.res=h.res; ZT.stages=h.stages||[]; ZT.watch=h.watch; ZT.phase='res'; renderZT(); }
document.addEventListener('click', e=>{
  const b=e.target.closest('[data-ztw],[data-ztl],[data-ztk],[data-ztr],[data-zsv]'); if(!b) return;
  const d=b.dataset;
  if(d.zsv){ const [i,f,v]=d.zsv.split(':'); const st=ZT.stages[+i]; if(st){ st[f]= f==='rpe'?+v:v; ztSave(); const y=window.scrollY; renderZT(); window.scrollTo(0,y); } return; }
  if(d.ztw!=null){ ZT.watch=d.ztw==='1'; return renderZT(); }
  if(d.ztl){ ZT.lvl=d.ztl; return renderZT(); }
  const s=ZT.stages[ZT.i]; if(!s) return;
  if(d.ztk) s.talk=d.ztk; if(d.ztr) s.rpe=+d.ztr; ztSave(); ztPaint(true);
});
['change','input'].forEach(ev=>document.addEventListener(ev, e=>{
  const t=e.target; if(!t.dataset || t.dataset.zs==null) return;
  const s=ZT.stages[+t.dataset.zs]; if(!s) return; const f=t.dataset.f, v=t.value;
  s[f] = f==='talk' ? (v||null) : f==='kmh' ? v : (v===''?null:+v); ztSave();
}));
function ztCard(){
  if(branch().id!=='running') return '';
  const z=profile.zt, age = z ? (Date.now()-new Date(z.date+'T12:00'))/864e5 : null, old = z && age>56;
  if(z && !old){
    const mpm=k=>k*1000/60, H=hrZones(profile);
    return `<div class="card lvl"><div class="row" style="justify-content:space-between;align-items:baseline"><h2 style="margin:0">Seviyen</h2><span class="tiny mute">Test: ${new Date(z.date+'T12:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long'})}</span></div>
      <div class="lvg"><div><span>Kolay tempo</span><b>${paceOf(mpm(z.v1))}</b><em>/km · ${String(z.v1).replace('.',',')} km/s altı</em></div><div><span>Eşik tempo</span><b>${paceOf(mpm(z.v2))}</b><em>/km · ${String(z.v2).replace('.',',')} km/s</em></div>
      ${z.hr1?`<div><span>Zone 2 nabız</span><b>${Math.round(z.hr1*0.9)}–${z.hr1}</b><em>atım/dk</em></div><div><span>Eşik nabız</span><b>${z.hr2-3}–${z.hr2+3}</b><em>atım/dk</em></div>`:''}</div>
      <p class="small mute" style="margin:10px 0 0">Plandaki tüm tempolar bu sonuca göre. Bir sonraki test: ${new Date(new Date(z.date+'T12:00').getTime()+49*864e5).toLocaleDateString('tr-TR',{day:'numeric',month:'long'})} civarı.</p>
      <div class="row" style="gap:8px;margin-top:12px"><button class="btn sm" data-act="ztOpen">Testi tekrarla</button><button class="btn sm" data-go="profile">Hedefini düzenle</button></div></div>
      ${goalSummaryHTML()}`;
  }
  return `<div class="card lvl lvl0">
    <h2 style="margin:0 0 6px">${z?'Seviye testini yenileme zamanı':'Önce seviyeni ölçelim'}</h2>
    <p style="margin:0 0 12px">${z?'Son testin 8 haftadan eski. Kondisyonun değişti; tempoların ve nabız bölgelerin güncellenmeli.':'Bu uygulama sana “10 km’yi kaç dakikada koşuyorsun?” diye sormaz. Bunu bilmen gerekmiyor. Onun yerine 25 dakikalık bir koşu bandı testiyle seviyeni ölçeriz.'}</p>
    <button class="btn gold lg" style="width:100%" data-act="ztOpen">Teste başla</button>
    <h3 style="margin:18px 0 6px">Neden önce test?</h3>
    <ul class="lvl-ul">
      <li><b>Kolay koşuların çoğu fazla hızlı koşulur.</b> İyi koşucular antrenmanlarının yaklaşık %80’ini düşük yoğunlukta yapar. Kolay temponun sınırını bilmeden bu dengeyi kurmak mümkün değil.</li>
      <li><b>Nabız formülleri kişiye özel değil.</b> “220 eksi yaş” gibi formüller tek tek kişilerde 10 atımdan fazla yanılabilir. Test, senin eşik noktalarını doğrudan bulur.</li>
      <li><b>Gelişimini ölçebilirsin.</b> Test her seferinde aynı şekilde yapılır: %1 eğim, 3 dakikalık kademeler, her kademede 1 km/s artış. Böylece 6–8 haftada bir tekrarladığında sonuçlar karşılaştırılabilir.</li>
    </ul>
    <h3 style="margin:14px 0 6px">Nasıl yapılır?</h3>
    <p class="small" style="margin:0">Telefonu koşu bandının ekranına koyarsın. Hız her 3 dakikada bir artar, uygulama sesli söyler. Her kademenin sonunda ekrandaki cümleyi yüksek sesle söylersin. Rahat konuşamadığın noktada test biter; sonuna kadar zorlaman gerekmez. Puanlamayı test bitince yaparsın.</p>
    <h3 style="margin:14px 0 6px">Sonunda ne öğrenirsin?</h3>
    <p class="small" style="margin:0">Kolay temponu, eşik temponu, saatin varsa nabız bölgelerini ve 5K, 10K ve yarı maraton için tahmini derecelerini.</p>
    <details style="margin-top:12px"><summary class="small" style="font-weight:700;color:var(--ink);cursor:pointer">Bu yöntemin dayandığı çalışmalar</summary>
      <ul class="small" style="margin:8px 0 0;padding-left:18px">
        <li>Konuşma testi ile eşik tespiti: Foster ve ark., 2008, J Strength Cond Res; Reed &amp; Pipe, 2014.</li>
        <li>Zorluk puanı (Borg CR10) ile laktat eşikleri: Dantas ve ark., 2015, J Strength Cond Res (95 koşucu).</li>
        <li>Maksimum nabız formüllerinin sapması: Tanaka, Monahan &amp; Seals, 2001, J Am Coll Cardiol.</li>
        <li>Dayanıklılık sporcularında yoğunluk dağılımı (%80/20): Seiler, 2010, Int J Sports Physiol Perform.</li>
        <li>Koşu bandında %1 eğim: Jones &amp; Doust, 1996, J Sports Sci.</li>
      </ul><p class="tiny mute" style="margin:6px 0 0">Bu bir laboratuvar laktat testi değildir; sonuç güvenilir bir tahmindir.</p></details>
  </div>`;
}
/* Yarış sayacı: kaç FormCoach koşucusu aynı yarışa hazırlanıyor (anonim cihaz kimliği, sunucuda yalnızca toplam sayı) */
function devId(){ let d=Store.get('devId',null); if(!d){ try{ d=crypto.randomUUID(); }catch(e){ d='xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g,()=>(Math.random()*16|0).toString(16)); } Store.set('devId',d); } return d; }
function raceCnt(){ return window.__raceCnt || null; }
function raceCntLoad(){ if(window.__raceCntT && Date.now()-window.__raceCntT<300000) return; window.__raceCntT=Date.now();
  fetch('api/races/counts').then(r=>r.ok?r.json():null).then(j=>{ if(j&&j.counts){ window.__raceCnt=j.counts; try{ if(tab==='today') renderToday(); else if(tab==='plan') renderPlan(); else if(tab==='races') renderRaces(); }catch(e){} } }).catch(()=>{}); }
function raceGoalSync(force){ const r=profile.race, key=r?r.id+'|'+r.date:'-'; if(!force && Store.get('raceSync','')===key) return;
  fetch('api/races/goal',{method:'POST',headers:{'content-type':'application/json','x-fc':'1'},body:JSON.stringify({device:devId(), race:r?r.id:null, date:r?r.date:''})})
    .then(x=>{ if(x.ok){ Store.set('raceSync',key); window.__raceCntT=0; raceCntLoad(); } }).catch(()=>{}); }
function raceCntLine(id, mine){ const c=raceCnt(); if(!c) return ''; const n=+(c[id]||0)+(mine && !(c[id]>0)?1:0);
  if(mine) return n<=1 ? `<div class="rcnt"><b>Bu yarışa FormCoach ile hazırlanan ilk koşucu sensin.</b></div>` : `<div class="rcnt"><b>Seninle birlikte ${n-1} kişi daha bu yarışa hazırlanıyor!</b></div>`;
  return n>0 ? `<small class="rcs">${n} kişi hazırlanıyor</small>` : ''; }
/* Yaklaşan yarışlar: görselli, öne çıkan kart (Giriş ve Plan) */
function raceTeaserHTML(where){
  if(branch().id!=='running') return '';
  let L; try{ loadRaces(); L=RACE_LIST||RACES; }catch(e){ L=(typeof RACES!=='undefined')?RACES:[]; }
  raceCntLoad(); raceGoalSync();
  const wk=d=>Math.max(0,Math.floor((new Date(d+'T12:00')-new Date())/(7*864e5)));
  const dTR=d=>new Date(d+'T12:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long'});
  const r=profile.race;
  if(r && r.date>=TODAY){
    const city=r.city||((L||[]).find(x=>x.id===r.id)||{}).city||'';
    let cur='', ph=null; try{ ph=racePhases(r.date, r.dist||(profile.ans||{}).dist); cur=(ph.list.find(x=>x[1]>0)||ph.list[ph.list.length-1])[0]; }catch(e){}
    return `<div class="card rteaser cur" style="--bgimg:url(${V4(cityImg(city))})"><span class="tlab">Hedef yarışın</span>
      <div class="rtw"><b>${wk(r.date)}</b><span>hafta<br>kaldı</span></div>
      <h3>${esc(r.name)}</h3><p>${esc([city,dTR(r.date)].filter(Boolean).join(' · '))}${cur?` · şu an <b>${esc(cur)}</b> dönemi`:''}</p>
      ${raceCntLine(r.id,true)}
      <button class="btn gold" data-act="racesOpen">Hazırlık dönemlerini gör</button></div>`;
  }
  const up=(L||[]).filter(x=>x.date>=TODAY).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3);
  if(!up.length) return '';
  return `<div class="card rteaser" style="--bgimg:url(${V4('yaris-hero')})"><span class="tlab">Yaklaşan yarışlar</span>
    <h3>Bir yarışa hazırlan</h3><p>Yarışını seç; plan, yarış gününe göre temel, gelişim, zirve ve azaltma dönemlerine bölünsün.</p>
    <div class="rtlist">${up.map(x=>`<button class="rtrow" data-act="racesOpen"><img src="${V4(cityImg(x.city))}" alt="" loading="lazy"><span><b>${esc(x.name)}</b><small>${esc(x.city)} · ${dTR(x.date)}</small>${raceCntLine(x.id,false)}</span><em>${wk(x.date)} hf</em></button>`).join('')}</div>
    <button class="btn gold" data-act="racesOpen">Tüm yarışları gör</button></div>`;
}
function goalAdviceHTML(fc){
  const gd=(profile.race&&profile.race.date)||profile.goalDate, wkRaw=gd?(new Date(gd+'T12:00')-new Date())/(7*864e5):0, wk=wkRaw>0?wkRaw:26;
  const ad=goalDayAdvice(profile, fc.cur, wk); if(!ad) return '';
  const when = gd&&wkRaw>0 ? `${new Date(gd+'T12:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long'})} tarihinde` : '6 ay sonra';
  const r=d=>ad.rows.find(x=>x.d===d), z1=(profile.zt||{}).hr1, a=profile.ans||{};
  const head = ad.rec>ad.cur ? `Haftada ${ad.rec} güne çıkarsan ${when} tahmini süren <b>${fmtMin(r(ad.rec).t)}</b> olur (${ad.cur} günle ${fmtMin(r(ad.cur).t)}). ${ad.reach?`Bu, ${esc(a.tt)} hedefine ulaştırıyor.`:`Hedefe bu tarihte yine yetişmiyor ama seni en çok yaklaştıran bu. Hedef tarihini ileri almayı ya da önce ara hedefe odaklanmayı düşün.`}`
    : ad.rec<ad.cur ? `${ad.rec} gün de yeterli görünüyor: ${when} tahmini süren ${fmtMin(r(ad.rec).t)}. İstersen ${ad.cur} günde kal; ekstra günleri kolay tut.`
    : ad.reach ? `Haftada ${ad.cur} gün bu hedef için yeterli: ${when} tahmini süren <b>${fmtMin(r(ad.cur).t)}</b>. Düzenli kalman yeter.`
    : `Senin için güvenli üst sınır haftada ${ad.maxD} gün${ad.beg?' (yeni başlayan ya da ara vermiş biri için daha fazlası sakatlık riskini artırır)':''}. Bu sınırda ${when} tahmini süren <b>${fmtMin(r(ad.cur).t)}</b>. Hedefe yaklaşmak için aşağıdakilere odaklan.`;
  return `<div class="gadv"><b class="gt">Hedefe yaklaşmak için ne yapmalısın?</b>
    <div class="gdays">${ad.rows.map(x=>`<div class="${x.d===ad.cur?'cur':''} ${x.d===ad.rec?'rec':''} ${x.safe?'':'off'}"><span>${x.d} gün</span><b>${fmtMin(x.t)}</b><small>${x.d===ad.rec&&x.d!==ad.cur?'önerilen':x.d===ad.cur?'şu an':!x.safe?'şimdilik fazla':''}</small></div>`).join('')}</div>
    <p>${head}</p>
    ${ad.rec!==ad.cur?`<button class="btn gold" data-act="goalDays" data-v="${ad.rec}">Haftada ${ad.rec} güne geç</button>`:''}
    <ul class="gtodo">
      <li><b>Kuvvet olmazsa olmaz.</b> Haftada 1–2 kez. Sakatlanmadan antrenmana devam etmeni sağlar ve aynı nabızla daha hızlı koşturur.</li>
      <li><b>Kolay günler gerçekten kolay olsun.</b> ${z1?`Nabız ${z1} altında. `:''}Haftanın yaklaşık %80’i kolay; hız zorlu günlerden gelir.</li>
      <li><b>Hacmi yavaş artır.</b> Haftalık km’yi haftada en fazla %10 yükselt. Bu hedef için ileride haftada yaklaşık ${esc(fc.kmNeed)} km gerekecek.</li>
      <li><b>Gün sayısı artınca zorlu günler artmaz.</b> Eklenen günler kolay koşu olur; plan iki zorlu günü asla yan yana koymaz.</li>
      <li><b>6–8 haftada bir seviye testi.</b> Hızların ve tahminin güncellenir.</li>
      <li><b>Uyku 7–9 saat.</b> Gelişim antrenmanda değil, dinlenirken olur.</li>
    </ul>
    <p class="tiny">Süreler tahminidir: gün sayısının etkisi genel antrenman bilgisinden derlendi; gelişim kişiden kişiye değişir.</p></div>`;
}
function goalSummaryHTML(){
  const a=profile.ans||{}, items=[];
  if(profile.race) items.push(['Hedef yarış', `${esc(profile.race.name)} · ${new Date(profile.race.date+'T12:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long'})}`]);
  else if(a.dist) items.push(['Hedef mesafe', esc(DIST_NAME[a.dist]||a.dist)]);
  if(a.tt) items.push(['Hedef süre', esc(a.tt)]);
  // Testten (ya da son yarıştan) bugünkü tahmini süre; hedef daha hızlıysa gerçekçi yol haritası
  let pred=null, fc=null; try{ const pc=plan().c.paces||{}; pred=pc.pred||null; if(pred && a.tt && parseTime(pred)>parseTime(a.tt)) fc=goalForecast({...profile, ans:{...a, tc:pred}}); }catch(e){}
  if(pred) items.push([profile.zt?'Bugünkü tahmini süren':'Tahmini süren', esc(pred)]);
  items.push(['Haftalık antrenman', `${profile.days} gün`]);
  return `<div class="card lvl"><div class="row" style="justify-content:space-between;align-items:baseline"><h2 style="margin:0">Hedefin</h2><button class="btn sm" data-go="profile">Düzenle</button></div>
    <div class="lvg">${items.map(([k,v])=>`<div><span>${k}</span><b style="font-size:17px">${v}</b></div>`).join('')}</div>
    ${fc?`<div class="gfc"><b>${esc(a.tt)} hedefine şu an ulaşamazsın; bugünkü tahmini süren ${esc(pred)}.</b>
      ${(()=>{ const gd=(profile.race&&profile.race.date)||profile.goalDate; if(!gd) return ''; const wk=(new Date(gd+'T12:00')-new Date())/(7*864e5); if(wk<=0) return '';
        const lerp=(a,b,f)=>a+(b-a)*Math.max(0,Math.min(1,f)); const t = wk<=13 ? lerp(fc.cur,fc.m3,wk/13) : wk<=26 ? lerp(fc.m3,fc.m6,(wk-13)/13) : wk<=52 ? lerp(fc.m6,fc.yr1,(wk-26)/26) : fc.yr1;
        return `<p>Hedef tarihinde (${new Date(gd+'T12:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long'})}, ${Math.round(wk)} hafta sonra) bu planla tahmini süren: <b>${fmtMin(t)}</b>.</p>`; })()}
      <p>Bu planı haftada ${profile.days} gün düzenli uygularsan beklenen gelişim: 3 ayda yaklaşık <b>${fmtMin(fc.m3)}</b>, 6 ayda <b>${fmtMin(fc.m6)}</b>, 1 yılda <b>${fmtMin(fc.yr1)}</b>. ${esc(fc.verdict)}</p>
      <p class="tiny">Ara hedef: önce <b>${fmtMin(fc.steps[0])}</b>. Tahmin ${profile.zt?'seviye testinden':'girdiğin süreden'} hesaplandı; her testte güncellenir. Gelişim kişiden kişiye değişir.</p></div>${goalAdviceHTML(fc)}`
     : (pred && a.tt ? `<div class="gfc ok"><b>Bugünkü tahmini süren (${esc(pred)}) hedefinle uyumlu.</b><p>Yarış temposuna hazırlanarak ${esc(a.tt)} hedefine ulaşabilirsin.</p></div>` : '')}
    </div>${raceTeaserHTML('home')}`;
}


/* ---------- YAKLAŞAN YARIŞLAR ---------- */
const RACE_MIN_W = {'5':6,'10':8,'21.1':10,'42.2':16,'trail':12};
function racePhases(dateStr, dist){
  const W=Math.floor((new Date(dateStr+'T12:00')-new Date())/(7*864e5));
  const taper = dist==='42.2'?3:2, peak=Math.min(3, Math.max(0,W-taper)), build=Math.min(8, Math.max(0,W-taper-peak)), base=Math.max(0,W-taper-peak-build);
  return {W, list:[['Temel',base,'Kolay hacim, kuvvet, teknik. Haftada en fazla %10 artış.','#94a3b8'],['Gelişim',build,'Eşik ve interval seansları devreye girer, uzun koşu uzar.','#E10A23'],['Zirve',peak,'Yarış temposunda en zor haftalar.','#E07A1F'],['Taper',taper,'Hacim %40–60 azalır, şiddet korunur: yarışa dinç gir.','#12A150']].filter(x=>x[1]>0)};
}
function raceDateTR(d){ return new Date(d+'T12:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric',weekday:'short'}); }
let RACE_SEL=null;
let RACE_LIST=null, RACE_UPD=null;
function loadRaces(){ if(RACE_LIST) return; RACE_LIST=RACES; RACE_UPD=RACES_UPDATED;
  fetch('races.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(j=>{ if(j && Array.isArray(j.races) && j.races.length){ RACE_LIST=j.races.filter(r=>r&&r.id&&r.name&&/^\d{4}-\d{2}-\d{2}$/.test(r.date)&&Array.isArray(r.dists)); RACE_UPD=j.updated||RACE_UPD; if(tab==='races') renderRaces(); else { try{ if(tab==='today') renderToday(); if(tab==='plan') renderPlan(); }catch(e){} } } }).catch(()=>{}); }
/* v4 görseller (Gemini seti, img/v4) */
function V4(n){ return `img/v4/${n}.webp`; }  // fonksiyon: enter() öncesi çağrılabilir (const TDZ olurdu)
function sidIcon(sid){ sid=sid||''; return /R_EASYH/.test(sid)?'tur-tepe' : /R_THR|X_HARD/.test(sid)?'tur-esik' : /R_INT|R_FART/.test(sid)?'tur-interval' : /R_LONG/.test(sid)?'tur-uzun' : /X_TEST/.test(sid)?'tur-test' : /STR|X_STR|^S_|^K_/.test(sid)?'tur-kuvvet' : 'tur-kolay'; }
function cityImg(c){ c=String(c||'').toLocaleLowerCase('tr-TR'); return /antalya|alanya|kemer|side|kaş|kas/.test(c)?'sehir-antalya' : /istanbul/.test(c)?'sehir-istanbul' : /izmir|çeşme|cesme/.test(c)?'sehir-izmir' : 'sehir-genel'; }
function phIc(n){ return ({Temel:'donem-temel',Gelişim:'donem-gelisim',Zirve:'donem-zirve',Taper:'donem-azaltma'})[n]||'donem-temel'; }
function renderRaces(){ try{ raceCntLoad(); }catch(e){}
  const el=$('tab-races'); if(!el) return; loadRaces();
  const up=RACE_LIST.filter(r=>r.date>=TODAY).sort((a,b)=>a.date<b.date?-1:1), cur=profile.race;
  const card=r=>{ const w=Math.floor((new Date(r.date+'T12:00')-new Date())/(7*864e5)), on=RACE_SEL===r.id;
    return `<div class="card race ${cur&&cur.id===r.id?'cur':''}">
      <div class="rimg" style="background-image:linear-gradient(180deg,rgba(0,0,0,.05) 0%,rgba(0,0,0,.25) 45%,#111113 100%),url(${V4(cityImg(r.city))})"><span class="pill ${r.st==='teyitli'?'ok':'warn'}">${r.st==='teyitli'?'Tarih kesin':'Tahmini tarih'}</span></div>
      <div><b style="font-size:18px">${esc(r.name)}</b><div class="small mute">${esc(r.city)} · ${raceDateTR(r.date)}</div>${raceCntLine(r.id, !!(cur&&cur.id===r.id))}</div>
      <div class="small" style="margin:8px 0 0">${r.trail?esc(r.trail):r.dists.map(d=>DIST_NAME[d]).join(' · ')} · <b>${w} hafta</b> kaldı</div>
      ${r.prof?`<div class="rprof ${esc(r.prof.t)}"><img src="img/v5/parkur-${esc(r.prof.t)}.webp" alt=""><b>Parkur: ${esc(PROF_NAME[r.prof.t]||'')}</b><span>${esc(r.prof.n||'')}${r.prof.t!=='duz'?' Bu yarışı seçersen planın yokuş çalışmalarıyla kurulur.':''}</span></div>`:''}
      ${r.note?`<p class="tiny mute" style="margin:4px 0 0">${esc(r.note)}</p>`:''}
      ${cur&&cur.id===r.id?`<p class="small ok" style="margin:8px 0 0">✓ Hedef yarışın: ${esc(DIST_NAME[cur.dist]||cur.dist)}</p>`:
        on?`<div class="chips" style="margin-top:10px">${r.dists.map(d=>`<button class="chip" data-race="${r.id}" data-rd="${d}">${d==='trail'?'Patika (yol planıyla)':esc(DIST_NAME[d])}</button>`).join('')}</div>`:
        `<button class="btn sm" style="margin-top:10px" data-racesel="${r.id}">Bu yarışa hazırlan</button>`}
    </div>`; };
  let plan='';
  if(cur){ const ph=racePhases(cur.date, cur.dist), min=RACE_MIN_W[cur.dist]||8;
    plan=`<div class="card" style="margin-bottom:14px"><div class="tlab" style="color:#B80018;font-weight:700">Hedef yarışın</div><h3 style="margin:2px 0 4px;font-size:20px">${esc(cur.name)} · ${esc(DIST_NAME[cur.dist]||'Patika')}</h3>
      <p class="small mute" style="margin:0">${raceDateTR(cur.date)} · ${ph.W} hafta kaldı</p>
      ${ph.W<min?`<div class="banner warn" style="margin-top:10px">${esc(DIST_NAME[cur.dist]||'Bu yarış')} için önerilen en kısa hazırlık ${min} hafta. Kalan sürede hedefini "bitirmek" olarak tut, hacmi zorlama.</div>`:''}
      <div class="phbar">${ph.list.map(([n,w,,c])=>`<div style="flex:${w};background:${c}"><span>${n}</span><b>${w} hf</b></div>`).join('')}</div>
      <div style="display:grid;gap:8px;margin-top:12px">${ph.list.map(([n,w,t,c])=>`<div class="phrow"><img src="${V4(phIc(n))}" alt="" loading="lazy"><div class="small"><b style="color:${c}">${n} (${w} hafta):</b> ${esc(t)}</div></div>`).join('')}</div>
      <p class="tiny mute" style="margin:8px 0 0">Plan her hafta bu evreye göre kurulur; son haftalarda hacim azaltma (taper) performansı ortalama %2–3 artırır.</p>
      <div class="row" style="gap:8px;margin-top:10px"><button class="btn sm gold" data-go="plan">Planımı gör</button><button class="btn sm" data-act="raceClear">Hedef yarışı kaldır</button></div></div>`; }
  el.innerHTML=`<div class="card vhero" style="margin-bottom:14px;--bgimg:url(${V4('yaris-hero')})"><h2 style="font-size:26px;font-weight:850;margin:0 0 4px">Yaklaşan yarışlar</h2>
    <p class="small mute" style="margin:0">Bir yarış seç, programın yarış gününe göre evrelere bölünsün: temel, gelişim, zirve ve son haftalarda hacim azaltma. Liste ${new Date(RACE_UPD+'T12:00').toLocaleDateString('tr-TR',{day:'numeric',month:'long'})} itibarıyla resmi duyurulardan derlendi; "tahmini" tarihleri kayıt öncesi yarışın sitesinden kontrol et.</p></div>
    ${plan}
    <div style="display:grid;gap:10px">${up.map(card).join('')}</div>
    <div class="card" style="margin-top:14px"><b>Listede yok mu?</b><p class="small mute" style="margin:2px 0 10px">Kendi yarışını ekle.</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><label><span class="tiny mute" style="display:block;font-weight:700;margin-bottom:4px">Yarış adı</span><input id="rc_name" placeholder="Örn. Bucak 10K"></label><label><span class="tiny mute" style="display:block;font-weight:700;margin-bottom:4px">Tarih</span><input id="rc_date" type="date"></label></div>
      <label style="display:block;margin-top:8px"><span class="tiny mute" style="display:block;font-weight:700;margin-bottom:4px">Mesafe</span><select id="rc_dist">${Object.entries(DIST_NAME).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label>
      <button class="btn gold" style="margin-top:10px" data-act="raceCustom">Bu yarışa hazırlan</button></div>`;
}
function setRace(r, dist){
  profile.race={id:r.id, name:r.name, date:r.date, dist, city:r.city, ...(r.prof?{prof:r.prof}:{})};
  profile.goalDate=r.date; profile.goalText=`${r.name} · ${DIST_NAME[dist]||'Patika'}`;
  profile.ans=profile.ans||{}; let conv='';
  if(dist!=='trail'){ const A=profile.ans, d1=+(A.dist||0), d2=+dist;
    // mesafe değişince eski mesafenin süreleri yeni mesafeye çevrilir (Riegel, üs 1,06); yoksa "maraton 50:00 hedef" gibi anlamsız kalır
    if(d1 && d2 && d1!==d2){ const cv=t=>{ const x=parseTime(t); return x?fmtMin(x*Math.pow(d2/d1,1.06)):t; }; if(A.tc) A.tc=cv(A.tc); if(A.tt){ A.tt=cv(A.tt); conv=` Hedef süren ${DIST_NAME[dist]} için ${A.tt} olarak çevrildi; Profil’den değiştirebilirsin.`; } }
    A.dist=dist; }
  Store.set('profile',profile); raceGoalSync(true); RACE_SEL=null; renderRaces(); renderPlan(); renderToday(); toast('Programın yarış gününe göre düzenlendi.'+conv); window.scrollTo({top:0,behavior:'smooth'});
}
document.addEventListener('click', e=>{
  const b=e.target.closest('[data-racesel],[data-race]'); if(!b) return;
  if(b.dataset.racesel){ RACE_SEL=b.dataset.racesel; return renderRaces(); }
  const r=(RACE_LIST||RACES).find(x=>x.id===b.dataset.race); if(r) setRace(r, b.dataset.rd);
});

/* ---------- TELEFONLA GPS KOŞU KAYDI ----------
   Konum yalnızca cihazda işlenir. Hatalı noktalar ayıklanır: doğruluk >25 m, ani sıçrama (>7 m/sn) ve 2 m altı titreme. */
const GR = { st:'idle', pts:[], dist:0, t0:0, paused:0, pauseAt:0, watch:null, timer:null, splits:[], nextKm:1, lock:null, last:null, err:'' };
function grHav(a,b){ const R=6371000, r=Math.PI/180, dLa=(b.lat-a.lat)*r, dLo=(b.lon-a.lon)*r; const h=Math.sin(dLa/2)**2+Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dLo/2)**2; return 2*R*Math.asin(Math.sqrt(h)); }
function grEl(){ if(!GR.t0) return 0; const now = GR.st==='paused'?GR.pauseAt:Date.now(); return (now-GR.t0-GR.paused)/1000; }
function grPace(secPerKm){ if(!isFinite(secPerKm)||secPerKm<=0||secPerKm>1800) return '–:–'; const m=Math.floor(secPerKm/60), s=Math.round(secPerKm%60); return `${m}:${String(s===60?59:s).padStart(2,'0')}`; }
function grCur(){ // son 30 sn tempo
  const now=Date.now(), w=GR.pts.filter(p=>p.t>=now-30000 && !p.gap); if(w.length<2) return NaN;
  let d=0; for(let i=1;i<w.length;i++) d+=grHav(w[i-1],w[i]); return d>15 ? ((w[w.length-1].t-w[0].t)/1000)/(d/1000) : NaN;
}
function grTarget(){ if(window.GR_LIB && window.GR_LIB.easy) return window.GR_LIB.pace; try{ const s=plan().week[dowIdx()]; return s&&s.cat==='run'&&plan().c.paces ? (s.kind==='hard'?null:plan().c.paces.E) : null; }catch(e){ return null; } }
function grOnPos(pos){ try{ PF.acc=pos.coords.accuracy; }catch(e){}
  if(GR.st!=='run') return;
  const c=pos.coords, p={lat:c.latitude, lon:c.longitude, t:Date.now(), acc:c.accuracy};
  GR.acc=Math.round(c.accuracy);
  if(c.accuracy>25) return paintGR();
  const L=GR.last;
  if(L){ const d=grHav(L,p), dt=(p.t-L.t)/1000; if(dt<=0) return; if(d<2) return paintGR(); if(d/dt>7) return paintGR();
    GR.dist+=d;
    while(GR.dist>=GR.nextKm*1000){ const el=grEl(), prev=GR.splits.reduce((a,x)=>a+x.sec,0), sec=el-prev; GR.splits.push({km:GR.nextKm, sec}); ztSay(`${GR.nextKm} kilometre. Bu kilometre ${grPace(sec).replace(':',' dakika ')} saniye.`); GR.nextKm++; } }
  GR.last=p; GR.pts.push(p); paintGR();
}
function grWatch(){
  try{ navigator.geolocation.clearWatch(GR.watch); }catch(e){}
  GR.watch=navigator.geolocation.watchPosition(p=>{ GR.err=''; grOnPos(p); }, e=>{
    if(e.code===1){ GR.err='Konum izni verilmedi. Ayarlar → Gizlilik → Konum Servisleri’nden izin ver.'; return paintGR(); }
    GR.err='Konum aranıyor… Açık alanda birkaç saniye bekle.'; paintGR(); setTimeout(()=>{ if(GR.st==='run') grWatch(); }, 3000);
  }, {enableHighAccuracy:true, maximumAge:1000});
}
/* Koşu öncesi kontrol: konum izni, arka planda kayıt, GPS sinyali, nabız kaynağı.
   Mobil uygulamada (Capacitor) yerel katman window.FC_NATIVE = {bgLocation:true|false, locAlways:true|false, hrSource:'garmin'|...} verir; tarayıcıda yoktur. */
const PF={perm:null, acc:null, checking:false};
function grChecks(){
  const N=window.FC_NATIVE||null, out=[];
  out.push(PF.perm==='denied' ? ['bad','Konum izni kapalı','Ayarlar’dan bu uygulamaya konum izni ver, “Her zaman” seç (önerilen); yoksa mesafe ve tempo ölçülemez.'] : PF.perm==='granted' ? ['ok','Konum izni açık',(N&&N.locAlways)?'':'Mümkünse “Her zaman” izin ver (önerilen); takip kesintisiz olur.'] : ['info','Konum izni sorulacak','Kayıt başlayınca izin istenecek. “Her zaman izin ver” seç (önerilen): telefon kilitlense de takip kesintisiz sürer.']);
  if(N && N.bgLocation && N.locAlways) out.push(['ok','Arka planda kayıt açık','Telefon kilitlense de kayıt sürer.']);
  else if(N && N.bgLocation) out.push(['warn','Konum izni “Uygulamayı kullanırken”','Telefon kilitlenince kayıt durabilir. Ayarlar → FormCoach → Konum → “Her zaman” seç (önerilen) ya da ekranı açık tut.']);
  else out.push(['warn','Ekran açık kalmalı','Bu sürümde telefon kilitlenir ya da başka uygulamaya geçersen kayıt durur. Telefonu kolluk ya da kemerle taşı, ekranı kapatma; ya da koşuyu saatinle kaydedip sonra dosyayı yükle.']);
  out.push(PF.acc==null ? ['info','GPS sinyali bekleniyor','Açık alanda birkaç saniye bekle.'] : PF.acc<=20 ? ['ok',`GPS sinyali iyi (±${Math.round(PF.acc)} m)`,''] : ['warn',`GPS sinyali zayıf (±${Math.round(PF.acc)} m)`,'Binalardan ve ağaç altından uzaklaş; tempo birkaç saniye oynak olabilir.']);
  let hr=false; try{ hr=(HR.status==='connected'||HR.status==='reconnecting') && !!HR.bpm; }catch(e){}
  out.push(hr ? ['ok','Nabız bağlı','Nabzın ekranda ve sesli uyarılarda kullanılır.'] : ['warn','Nabız bağlı değil','Kolay koşuda asıl ölçü nabız: bu koşuda nabzını saatinden takip et, ekranda görünmez.']);
  return out;
}
function grChecksHTML(){ const C=grChecks(), ic={ok:'✓',warn:'!',bad:'×',info:'…'};
  return `<div class="pfl"><b class="fh">Koşu öncesi kontrol</b>${C.map(([k,t,d])=>`<div class="pf ${k}"><i>${ic[k]}</i><span><b>${t}</b>${d?`<small>${d}</small>`:''}</span></div>`).join('')}
    <p class="pfnote"><b>“Her zaman” izni seni 7/24 izlemek demek değil.</b> Konum yalnızca sen koşu kaydını başlattığında ve kayıt sürerken alınır; telefon kilitliyken ya da uygulama arka plandayken de kayıt kesilmesin diye bu izin gerekir. Kaydı bitirince konum alınmaz. Rota yalnızca telefonunda saklanır, sunucuya gönderilmez.</p></div>`; }
function grPreflight(){
  if(PF.checking) return; PF.checking=true;
  try{ navigator.permissions && navigator.permissions.query({name:'geolocation'}).then(r=>{ PF.perm=r.state; if(r.state==='granted') grProbe(); if(GR.st==='idle') renderGR(); r.onchange=()=>{ PF.perm=r.state; if(GR.st==='idle') renderGR(); }; }).catch(()=>{}); }catch(e){}
}
function grProbe(){ try{ navigator.geolocation.getCurrentPosition(p=>{ PF.acc=p.coords.accuracy; if(GR.st==='idle') renderGR(); },()=>{}, {enableHighAccuracy:true, timeout:15000, maximumAge:5000}); }catch(e){} }
function grStart(){
  if(!('geolocation' in navigator)) { GR.err='Bu cihazda konum servisi yok.'; return renderGR(); }
  GR.st='run'; GR.lastAlert=0; GR.alertMsg=''; GR.pts=[]; GR.dist=0; GR.t0=Date.now(); GR.paused=0; GR.splits=[]; GR.nextKm=1; GR.last=null; GR.err=''; GR.acc=null;
  try{ Voice.unlock&&Voice.unlock(); }catch(e){}
  try{ navigator.wakeLock&&navigator.wakeLock.request('screen').then(l=>GR.lock=l).catch(()=>{}); }catch(e){}
  grWatch();
  clearInterval(GR.timer); GR.timer=setInterval(paintGR, 1000);
  { const w=grChecks().filter(c=>c[0]==='warn'||c[0]==='bad').map(c=>c[1]); ztSay('Kayıt başladı.'+(w.length?' Dikkat: '+w.join('. ')+'.':'')+' İyi koşular.'); }
  renderGR();
}
function grPause(){ if(GR.st!=='run') return; GR.st='paused'; GR.pauseAt=Date.now(); ztSay('Duraklatıldı.'); renderGR(); }
function grResume(){ if(GR.st!=='paused') return; GR.paused+=Date.now()-GR.pauseAt; GR.st='run'; if(GR.last) GR.last={...GR.last, t:Date.now()}; GR.pts.push({...(GR.last||{}), gap:true, t:Date.now()}); ztSay('Devam.'); renderGR(); }
function grStop(){
  if(GR.st==='paused') grResume();
  try{ navigator.geolocation.clearWatch(GR.watch); }catch(e){} clearInterval(GR.timer); try{ GR.lock&&GR.lock.release(); }catch(e){}
  const sec=grEl(), km=GR.dist/1000;
  GR.res={date:TODAY, start:new Date(GR.t0).toISOString(), sec, km, pace: km>0? sec/km : NaN, splits:GR.splits.slice(), rest: km - GR.splits.length};
  GR.st='done'; ztSay(`Koşu bitti. ${km.toFixed(2).replace('.',' virgül ')} kilometre.`); renderGR();
}
function grSave(){
  const r=GR.res; if(!r) return;
  const minutes=Math.max(1,Math.round(r.sec/60));
  const rec={date:r.date, start:r.start, name:`Koşu (telefon GPS) · ${r.km.toFixed(2).replace('.',',')} km`, minutes, distKm:Math.round(r.km*100)/100, paceSec:Math.round(r.pace)||null, splits:r.splits, source:'gps'};
  const list=Store.get('sessions',[]); if(!list.some(s=>s.start===rec.start)){ list.unshift(rec); Store.set('sessions', list.slice(0,1000)); }
  // Rota yalnızca bu cihazda, son 20 koşu
  try{ const routes=Store.get('gpsRoutes',{},true)||{}; const keep=Object.keys(routes).sort().slice(-19); const nr={}; keep.forEach(k=>nr[k]=routes[k]); nr[rec.start]=GR.pts.filter((p,i)=>!p.gap && i%2===0).map(p=>[+p.lat.toFixed(5),+p.lon.toFixed(5)]); Store.set('gpsRoutes', nr, true); }catch(e){}
  GR.st='idle'; GR.res=null;
  const w=weekState(), t=dowIdx(), s=plan().week[t];
  if(s && s.cat==='run' && !(w.done||[]).includes(t)){ w.done=[...new Set([...(w.done||[]), t])]; saveWeek(w); go('today'); renderToday(); renderPlan(); toast('Koşu kaydedildi ve bugünün antrenmanı tamamlandı.'); return askRunFeedback(); }
  go('today'); renderToday(); renderPlan(); toast('Koşu kaydedildi.');
}
function grRouteSVG(pts){
  const P=pts.filter(p=>!p.gap); if(P.length<2) return '';
  const lat0=P[0].lat*Math.PI/180, xy=P.map(p=>[p.lon*Math.cos(lat0), -p.lat]);
  const xs=xy.map(a=>a[0]), ys=xy.map(a=>a[1]), mnx=Math.min(...xs), mny=Math.min(...ys), w=Math.max(...xs)-mnx||1e-6, h=Math.max(...ys)-mny||1e-6, sc=280/Math.max(w,h);
  const d=xy.map((a,i)=>`${i?'L':'M'}${(10+(a[0]-mnx)*sc).toFixed(1)} ${(10+(a[1]-mny)*sc).toFixed(1)}`).join('');
  return `<svg viewBox="0 0 300 ${Math.round(20+h*sc)}" style="width:100%;max-height:220px;background:#11151d;border-radius:14px"><path d="${d}" fill="none" stroke="#E10A23" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${(10+(xy[0][0]-mnx)*sc).toFixed(1)}" cy="${(10+(xy[0][1]-mny)*sc).toFixed(1)}" r="5" fill="#12A150"/></svg>`;
}
/* ---------- HAZIR KOŞULAR: plan dışı, seviye testine göre kişiselleşen, tek dokunuşla başlayan koşular ---------- */
function libPaces(){ let pc={}; try{ pc=plan().c.paces||{}; }catch(e){}
  const k=t=>{ const a=(String(t||'').match(/\d{1,2}:\d{2}/g)||[]).map(kmhOf).filter(Boolean); return a.length? a.reduce((x,y)=>x+y,0)/a.length : null; }, r5=x=>Math.round(x*2)/2;
  const E=r5(k(pc.E)||7.5), T=r5(k(pc.T)||E+1.5), I=r5(k(pc.I)||T+1);
  // yarış temposu: hedef süre varsa ondan, yoksa bugünkü tahmini süreden (tahmini)
  const a=profile.ans||{}, dk=parseFloat(a.dist)||10, tt=parseTime(a.tt)||parseTime(pc.pred), R=tt? r5(Math.min(I, Math.max(E+0.5, dk/(tt/60)))) : T;
  return {E,T,I,R,W:5, est:!profile.zt};
}
const LIB_GROUPS=[['kolay','Kolay ve toparlanma'],['esik','Tempo ve eşik'],['int','Interval'],['tepe','Tepe'],['yaris','Yarış temposu']];
function libRuns(){
  const P=libPaces(), {E,T,I,R,W}=P, w=()=>[['Isınma yürüyüşü',W+0.5,180,'warm'],['Isınma koşusu',E,600,'warm']], c=(m)=>[['Soğuma',E-1,(m||8)*60,'cool']];
  const rep=(n,lab,kmh,sec,rl,rk,rs,inc)=>{ const o=[]; for(let i=0;i<n;i++){ o.push([`${lab} ${i+1}/${n}`,kmh,sec,'work',inc]); if(i<n-1&&rs) o.push([rl,rk,rs,'rec',inc&&inc>1?1:1]); } return o; };
  const L=[
    {id:'k20',g:'kolay',n:'Kısa kolay koşu',z:2,why:'Zamanın azsa ya da yorgunsan. Nabız düşük kalır.',st:[['Isınma yürüyüşü',W+0.5,120,'warm'],['Kolay koşu',E,1200,'easy'],['Soğuma yürüyüşü',W,180,'cool']]},
    {id:'k30',g:'kolay',n:'30 dk kolay koşu',z:3,why:'Aerobik temeli büyütür. Konuşabilecek kadar rahat.',st:[['Isınma yürüyüşü',W+0.5,120,'warm'],['Kolay koşu',E,1800,'easy'],['Soğuma yürüyüşü',W,180,'cool']]},
    {id:'k45',g:'kolay',n:'45 dk kolay koşu',z:3,why:'Dayanıklılığın ana yapı taşı.',st:[['Isınma yürüyüşü',W+0.5,120,'warm'],['Kolay koşu',E,2700,'easy'],['Soğuma yürüyüşü',W,180,'cool']]},
    {id:'kt',g:'kolay',n:'Toparlanma koşusu',z:1,why:'Zorlu günün ertesi. Bacakları açar, yük bindirmez.',st:[['Isınma yürüyüşü',W+0.5,180,'warm'],['Çok rahat koşu',E-1,1500,'easy'],['Soğuma yürüyüşü',W,180,'cool']]},
    {id:'ks',g:'kolay',n:'Kolay koşu + 6 hızlanma',z:4,why:'Kolay koşunun sonunda kısa, akıcı hızlanmalar. Adımı ve tekniği canlı tutar.',st:[['Isınma yürüyüşü',W+0.5,120,'warm'],['Kolay koşu',E,1500,'easy'],...rep(6,'Hızlanma',I+1,20,'Yürüyüş',W,70),['Soğuma yürüyüşü',W,180,'cool']]},
    {id:'tp',g:'esik',n:'Progresif koşu',z:5,why:'Kolay başlar, son bölüm tempoda biter. Kontrollü yorulmayı öğretir.',st:[['Isınma yürüyüşü',W+0.5,120,'warm'],['Kolay',E,900,'easy'],['Orta',(E+T)/2,600,'work'],['Tempo',T,480,'work'],...c(5)]},
    {id:'t20',g:'esik',n:'20 dk sürekli tempo',z:7,why:'Eşik hızını yükseltir: daha hızlı tempoyu daha uzun sürdürürsün.',st:[...w(),['Tempo koşusu',T,1200,'work'],...c()]},
    {id:'t38',g:'esik',n:'3 × 8 dk eşik',z:7,why:'Tempoyu parçalara böler; toplam eşik süresi daha uzun olur.',st:[...w(),...rep(3,'Eşik',T,480,'Toparlanma (jog)',E-1,120),...c()]},
    {id:'t212',g:'esik',n:'2 × 12 dk eşik',z:7,why:'Uzun eşik blokları. 10K ve yarı maraton için çok değerli.',st:[...w(),...rep(2,'Eşik',T,720,'Toparlanma (jog)',E-1,180),...c()]},
    {id:'i63',g:'int',n:'6 × 3 dk interval',z:8,why:'Maksimal oksijen kapasiteni (VO2max) geliştirir.',st:[...w(),...rep(6,'Interval',I,180,'Toparlanma (jog)',E-1.5,120),...c()]},
    {id:'i1010',g:'int',n:'10 × 1 dk / 1 dk',z:7,why:'Kısa, keskin tekrarlar. Hız ve koşu ekonomisi.',st:[...w(),...rep(10,'Hızlı',I+0.5,60,'Rahat jog',E-1.5,60),...c()]},
    {id:'ipy',g:'int',n:'Piramit 1-2-3-2-1 dk',z:8,why:'Süre artar sonra azalır. Zihinsel olarak bölünmesi kolay.',st:[...w(),...[1,2,3,2,1].flatMap((m,i,a)=>[[`Piramit ${m} dk`,I,m*60,'work'],...(i<a.length-1?[['Toparlanma (jog)',E-1.5,90,'rec']]:[])]),...c()]},
    {id:'i5k',g:'int',n:'5 × 1 km',z:8,why:'Klasik 5K–10K antrenmanı. Her tekrar yarış hissi verir.',st:[...w(),...rep(5,'1 km',I-0.5,Math.round(3600/(I-0.5)),'Toparlanma (jog)',E-1.5,150),...c()]},
    {id:'fk',g:'int',n:'Fartlek 8 × 1 dk',z:6,why:'Oyun gibi hız değişimleri. Interval kadar sert değil.',st:[...w(),...rep(8,'Canlı tempo',T,60,'Rahat koşu',E,120),...c()]},
    {id:'h860',g:'tepe',n:'8 × 60 sn yokuş',z:8,why:'Bacak gücü ve koşu formu. Tepeli yarışlara hazırlık.',st:[...w(),...rep(8,'Yokuş',E+0.5,60,'Düz yürüyüş/jog',W+0.5,90,6),...c()]},
    {id:'h62',g:'tepe',n:'6 × 2 dk uzun yokuş',z:8,why:'Uzun tırmanışlara dayanıklılık. Parkurunda yokuş varsa ideal.',st:[...w(),...rep(6,'Uzun yokuş',E,120,'Düz jog',E-1.5,120,4),...c()]},
    {id:'hr',g:'tepe',n:'Dalgalı parkur 30 dk',z:6,why:'Eğim sürekli değişir; inişli çıkışlı yarışı taklit eder.',st:[...w(),...[2,4,1,5,2,3,0,4,2,1].map((g,i)=>[`Eğim %${g}`,E,180,g>=3?'work':'easy',g]),...c()]},
    {id:'y310',g:'yaris',n:'3 × 10 dk yarış temposu',z:7,why:'Hedef yarış temposunu vücuduna öğretir.',st:[...w(),...rep(3,'Yarış temposu',R,600,'Toparlanma (jog)',E-1,150),...c()]},
    {id:'y2k',g:'yaris',n:'4 × 2 km yarış temposu',z:8,why:'Yarışa 3–6 hafta kala tempoya güven kazandırır.',st:[...w(),...rep(4,'2 km yarış temposu',R,Math.round(7200/R),'Toparlanma (jog)',E-1,180),...c()]},
    {id:'ysim',g:'yaris',n:'Yarış simülasyonu (kısa)',z:7,why:'Kolay başlangıç, yarış temposunda 20 dk, hızlı bitiş.',st:[...w(),['Yarış temposu',R,1200,'work'],['Hızlı bitiş',R+1,120,'work'],...c()]},
  ];
  const r5=x=>Math.round(x*2)/2;
  return L.map(x=>({...x, steps:x.st.map(([lab,kmh,sec,kind,inc])=>({lab, kmh:r5(Math.max(W,kmh)), sec:Math.round(sec), kind, inc:inc||1}))}));
}
let LIB_OPEN=null, LIB_G='kolay';
function libHTML(){
  const L=libRuns(), P=libPaces(), kf=v=>String(v).replace('.',','), mins=x=>Math.round(x.steps.reduce((a,z)=>a+z.sec,0)/60);
  let hardToday=false; try{ const s=plan().week[dowIdx()]; hardToday=!!(s&&(s.kind==='hard')); }catch(e){}
  return `<div class="card lib"><h2 style="margin:0 0 4px">Hazır koşular</h2>
    <p class="small mute" style="margin:0 0 10px">Plan dışı, tek dokunuşla başlar. Hızlar ${P.est?'girdiğin bilgilere göre <b>tahmini</b>; seviye testinden sonra kesinleşir':'seviye testine göre ayarlandı'}. Bantta sesli, adım adım yönlendirir.</p>
    <div class="libg">${LIB_GROUPS.map(([g,n])=>`<button data-act="libG" data-g="${g}" aria-pressed="${LIB_G===g}">${n}</button>`).join('')}</div>
    ${L.filter(x=>x.g===LIB_G).map(x=>{ const on=LIB_OPEN===x.id, hard=x.z>=7;
      return `<div class="libi ${on?'on':''}"><button class="libh" data-act="libOpen" data-id="${x.id}"><span><b>${esc(x.n)}</b><small>${mins(x)} dk · zorluk ${x.z}/10</small></span><i>${on?'−':'+'}</i></button>
      ${on?`<p class="small" style="margin:6px 0 8px">${esc(x.why)}</p>
        ${hard?`<div class="banner warn small">Zorlu bir koşu. ${hardToday?'Bugün planında zaten zorlu bir antrenman var; ikisini aynı gün yapma. ':''}Planındaki zorlu günün yerine yap; yan yana iki zorlu gün sakatlık riskini artırır.</div>`:''}
        <div class="lad libl">${x.steps.map(z=>`<div><span>${esc(z.lab)}</span><span>${kf(z.kmh)} km/s${z.inc!==1?` · %${z.inc}`:''} · ${ztFmt(z.sec)}</span></div>`).join('')}</div>
        <div class="row" style="gap:8px;margin-top:10px"><button class="btn gold" data-act="libGo" data-id="${x.id}">Bantta başlat</button><button class="btn" data-act="libOut" data-id="${x.id}">Dışarıda koş</button></div>`:''}</div>`; }).join('')}
  </div>`;
}
function renderGR(){
  const el=$('tab-gps'); if(!el) return;
  const css=`<style>.grrun{position:fixed;inset:0;z-index:60;background:#07080b;color:#fff;display:flex;flex-direction:column;padding:max(14px,env(safe-area-inset-top)) 18px max(18px,env(safe-area-inset-bottom))}
    .grrun .top{display:flex;justify-content:space-between;align-items:center;color:#9aa3b2;font-size:14px}.grrun .big{font-size:clamp(70px,24vw,128px);font-weight:900;line-height:1;letter-spacing:-.02em;margin-top:10px}.grrun .big small{font-size:.25em;color:#9aa3b2;margin-left:6px;font-weight:700}
    .grrun .g3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:18px}.grrun .g3 div{background:#11151d;border-radius:14px;padding:12px}.grrun .g3 span{display:block;font-size:12px;color:#9aa3b2}.grrun .g3 b{font-size:24px;font-variant-numeric:tabular-nums}
    .grrun .acts{margin-top:auto;display:grid;gap:10px}.grrun .acts button{min-height:64px;border-radius:18px;font-size:19px;font-weight:800;border:0}.grrun .go{background:#E10A23;color:#fff}.grrun .alt{background:#1b1f27;color:#fff}.grrun .stop{background:#e83b46;color:#fff}
    .grrun .msg{color:#9aa3b2;font-size:14px;margin-top:10px;min-height:20px}.grsum table{width:100%;border-collapse:collapse;font-size:15px}.grsum td{padding:6px 4px;border-bottom:1px solid var(--line)}</style>`;
  if(GR.st==='done'){ const r=GR.res;
    el.innerHTML=css+`<div class="card grsum"><h2 style="font-size:24px;font-weight:850;margin:0 0 8px">Koşu özeti</h2>
      <div class="zt"><div class="res" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px"><div style="background:var(--el);border-radius:14px;padding:12px"><span class="tiny mute">Mesafe</span><br><b style="font-size:20px">${r.km.toFixed(2).replace('.',',')} km</b></div><div style="background:var(--el);border-radius:14px;padding:12px"><span class="tiny mute">Süre</span><br><b style="font-size:20px">${ztFmt(r.sec)}</b></div><div style="background:var(--el);border-radius:14px;padding:12px"><span class="tiny mute">Ort. tempo</span><br><b style="font-size:20px">${grPace(r.pace)}</b></div></div></div>
      <div style="margin:12px 0">${grRouteSVG(GR.pts)}</div>
      ${r.splits.length?`<table><tr><td><b>Km</b></td><td><b>Tempo</b></td></tr>${r.splits.map(x=>`<tr><td>${x.km}</td><td>${grPace(x.sec)} /km</td></tr>`).join('')}</table>`:''}
      <p class="tiny mute" style="margin:10px 0 0">Rota yalnızca bu telefonda saklanır; sunucuya gönderilmez.</p>
      <div class="row" style="gap:8px;margin-top:14px"><button class="btn gold" data-act="grSave">Kaydet</button><button class="btn" data-act="grDiscard">Kaydetme</button></div></div>`; return; }
  if(GR.st==='idle'){
    grPreflight();
    const tgt=grTarget();
    let tmS=null; try{ const q=plan().week[dowIdx()]; if(q && !q.rest && !q.pre && q.cat==='run' && !(weekState().done||[]).includes(dowIdx()) && trSteps(q,plan())) tmS=q; }catch(e){}
    el.innerHTML=css+(tmS&&!window.GR_LIB?`<div class="card" style="margin-bottom:14px"><div class="tlab">Koşu bandındaysan</div><h2 style="font-size:22px;font-weight:850;margin:4px 0 6px">${esc(tmS.name)}</h2><p class="small mute" style="margin:0 0 12px">Antrenör bandın hızını km/s olarak gösterir ve sesli söyler.</p><button class="btn gold lg" style="width:100%" data-act="trToday">Bantta antrenörle başlat</button></div>`:'')+`<div class="card"><h2 style="font-size:24px;font-weight:850;margin:0 0 6px">Dışarıdaysan: koşuyu telefonla kaydet</h2>
      <p class="small mute" style="margin:0 0 10px">Saatin yoksa telefonun GPS’i mesafeni, süreni ve temponu ölçer. Her kilometrede temponu sesli söyler.</p>
      ${window.GR_LIB?`<div class="banner info">Seçilen hazır koşu: <b>${esc(window.GR_LIB.name)}</b> · hedef tempo <b>${esc(window.GR_LIB.pace)} /km</b>${window.GR_LIB.easy?'':' (çalışma bölümlerinde)'}</div>`:''}
      ${tgt&&!window.GR_LIB?`<div class="banner info">Bugünün hedef temposu: <b>${esc(tgt)} /km</b></div>`:''}
      <ul class="small" style="margin:8px 0 12px;padding-left:18px"><li>Açık alanda başlat; ilk birkaç saniye konum netleşir.</li><li>Hedef tempondan çok hızlı ya da yavaş gidersen sesli uyarır. Saatin nabzı telefona yayınlıyorsa nabız yükselince de “yavaşla” der.</li><li>Telefonu kolluk ya da bel çantasıyla taşı. Sesi aç.</li><li>Koşu bandında GPS çalışmaz; bantta antrenörle başlat.</li></ul>
      ${grChecksHTML()}
      ${GR.err?`<div class="banner warn">${esc(GR.err)}</div>`:''}
      <button class="btn gold lg" style="width:100%" data-act="grStart" ${PF.perm==='denied'?'disabled':''}>Kaydı başlat</button>
      <p class="tiny mute" style="margin:8px 0 0;text-align:center">Konum yalnızca telefonunda işlenir.</p></div>${libHTML()}`; return; }
  el.innerHTML=css+`<div class="grrun" id="grRun"><div class="top"><span id="grSt">${GR.st==='paused'?'Duraklatıldı':'Kayıtta'}</span><span id="grAcc"></span></div>
    <div class="big"><span id="grDist">0,00</span><small>km</small></div>
    <div class="g3"><div><span>Süre</span><b id="grTime">0:00</b></div><div><span>Anlık tempo</span><b id="grCur">–:–</b></div><div><span>Ortalama</span><b id="grAvg">–:–</b></div></div>
    ${grTarget()?`<p class="msg">Hedef: ${esc(grTarget())} /km</p>`:''}<p class="msg" id="grMsg"></p>
    <div class="acts">${GR.st==='paused'?`<button class="go" data-act="grResume">Devam et</button>`:`<button class="alt" data-act="grPause">Duraklat</button>`}<button class="stop" data-act="grStop">Bitir</button></div></div>`;
  paintGR();
}
function grCoach(el){
  // Garmin benzeri uyarı: 20 sn'de bir tempo ve (canlı nabız varsa) nabız kontrolü
  if(GR.st!=='run' || el<90 || (GR.lastAlert && el-GR.lastAlert<45)) return;
  const tgt=grTarget(); let msg='';
  try{ const zt=plan().c.zones, top=zt&&+((String(zt.z2).match(/(\d+)\D+(\d+)/)||[])[2]);
    if(top && HR.status==='connected' && HR.bpm && HR.bpm>top+2) msg=`Nabzın ${HR.bpm}. Hedefin ${top} altı. Biraz yavaşla.`; }catch(e){}
  if(!msg && tgt){ const m=String(tgt).match(/(\d+):(\d+)\D+(\d+):(\d+)/); const cur=grCur();
    if(m && isFinite(cur)){ const fast=+m[1]*60+ +m[2], slow=+m[3]*60+ +m[4];
      if(cur < fast-10) msg='Hedeften hızlısın. Biraz yavaşla.'; else if(cur > slow+20) msg='Hedefin biraz gerisindesin. Rahatsa hafifçe hızlan.'; } }
  if(msg){ GR.lastAlert=el; GR.alertMsg=msg; ztSay(msg); }
}
function paintGR(){
  if(!$('grRun')) return; const el=grEl(), km=GR.dist/1000; grCoach(el);
  $('grDist').textContent=km.toFixed(2).replace('.',','); $('grTime').textContent=ztFmt(el);
  $('grCur').textContent=GR.st==='run'?grPace(grCur()):'–:–'; $('grAvg').textContent=km>0.05?grPace(el/km):'–:–';
  $('grAcc').textContent=GR.acc?`GPS ±${GR.acc} m`:'GPS aranıyor…'; $('grMsg').textContent=GR.err||(GR.acc>25?'Konum zayıf; açık alana geç.':(GR.alertMsg&&el-GR.lastAlert<15?GR.alertMsg:''));
}
document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='visible' && (GR.st==='run'||GR.st==='paused')){ try{ navigator.wakeLock&&navigator.wakeLock.request('screen').then(l=>GR.lock=l).catch(()=>{}); }catch(e){} } });

/* ---------- KOŞU REHBERİ SAYFASI ---------- */
function renderGuide(){
  const el=$('tab-guide'); if(!el) return;
  const n=runNutrition(profile);
  el.innerHTML = `<div class="phead"><h2>Koşu rehberi</h2><p>Hakemli çalışmalar ve antrenör derlemelerinden özet. Planın bu ilkelerle kuruluyor.</p></div>
    ${goalHTML()}
    ${RUN_GUIDE.map(g=>`<div class="card"><h3>${esc(g.t)}</h3><ul class="small gl">${g.p.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}
    <div class="card"><h3 style="display:flex;align-items:center;gap:8px"><svg class="wic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS.nutrition}</svg>Beslenme · ${esc(n.t)}</h3><ul class="small gl">${n.p.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
      <p class="tiny mute" style="margin:8px 0 0">Amacını Profil’den değiştirebilirsin. Genel çerçevedir, kişisel tıbbi beslenme önerisi değildir; sağlık sorunun varsa bir diyetisyene danış.</p></div>
    <div class="card"><h3>Isınma ve soğuma</h3><p class="small">Her koşu ve kuvvet seansının içinde, hareketlerin nasıl yapıldığıyla birlikte yer alıyor. Kolay koşu öncesi 8 dk; eşik ve interval öncesi yaklaşık 20 dk.</p></div>
    <p class="tiny mute">Kaynakların tam listesi Plan sekmesindeki “Bilimsel dayanak” kartında.</p>`;
}

}

document.addEventListener('keydown', e=>{ const d=document.getElementById('drawer'); if(e.key==='Escape' && d && d.classList.contains('open')) drawer(false); });

/* Süre alanları: kullanıcı ":" yazmak zorunda kalmasın. Rakamlar yazıldıkça biçimlenir: 2333 → 23:33, 23333 → 2:33:33 */
(function(){
  const isTime = el => el && el.tagName==='INPUT' && (el.dataset.time!=null || /örn\.\s*\d{1,2}:\d{2}/.test(el.placeholder||''));
  const fmt = v => { const d=String(v).replace(/\D/g,'').slice(0,6); if(d.length<=2) return d; if(d.length<=4) return d.slice(0,-2)+':'+d.slice(-2); return d.slice(0,-4)+':'+d.slice(-4,-2)+':'+d.slice(-2); };
  document.addEventListener('focusin', e=>{ if(isTime(e.target)){ e.target.setAttribute('inputmode','numeric'); e.target.setAttribute('autocomplete','off'); } });
  document.addEventListener('input', e=>{ const el=e.target; if(!isTime(el)) return; const v=fmt(el.value); if(v!==el.value){ el.value=v; try{ el.setSelectionRange(v.length,v.length); }catch(_){} } });
})();


/* ---------- PRO ---------- */
const PRICE = { month:249, year:1790, trial:7, aiFree:3, aiPro:15 };
const trNum = n => n.toLocaleString('tr-TR');
function proHTML(){
  const perMonth = Math.round(PRICE.year/12), save = Math.round((1-PRICE.year/(PRICE.month*12))*100);
  const F = [
    ['Sınırsız analiz','Video form testi ve canlı sesli koç, günlük sınır yok'],
    ['Düzeltici program','Testte bulunan hatalara göre hedefli çalışmalar planına eklenir, 3 haftada bir yeniden ölçülür'],
    ['Koça sor', `Günde ${PRICE.aiPro} mesaj (ücretsizde ${PRICE.aiFree}). İşin, yorgunluğun, ağrın olduğunda planın anında yeniden düzenlenir`],
    ['Analiz geçmişi','Tüm testlerin saklanır, gelişimini görürsün']];
  return `<div class="proD">
    <h3 style="font-size:24px;font-weight:900;margin:0 0 4px">FormCoach Pro</h3>
    <p class="small mute" style="margin:0 0 14px">İlk ${PRICE.trial} gün ücretsiz. İstediğin zaman iptal edebilirsin.</p>
    <div class="proP">
      <label class="proO on"><input type="radio" name="proPlan" value="year" checked><span class="proB">%${save} tasarruf</span><b>Yıllık</b><span class="proV">${trNum(PRICE.year)} TL</span><span class="tiny mute">ayda ~${perMonth} TL</span></label>
      <label class="proO"><input type="radio" name="proPlan" value="month"><b>Aylık</b><span class="proV">${PRICE.month} TL</span><span class="tiny mute">her ay</span></label>
    </div>
    <ul class="proF">${F.map(([t,d])=>`<li><b>${t}</b><span class="small mute">${d}</span></li>`).join('')}</ul>
    <p class="tiny mute" style="margin:10px 0 0">Ödeme Apple hesabından alınır. Deneme bitmeden iptal edersen ücret alınmaz. Abonelik, iptal edilmedikçe dönem sonunda yenilenir.</p>
  </div>`;
}
function openPro(){
  if(Cloud.user && Cloud.user.plan && Cloud.user.plan!=='free'){ toast('Pro üyeliğin aktif.'); return; }
  dialog(proHTML(), ()=>{ toast('Satın alma, uygulamanın App Store sürümünde açılacak.'); }, `${PRICE.trial} gün ücretsiz dene`, 'Şimdi değil');
  document.querySelectorAll('.proO input').forEach(r=>r.addEventListener('change',()=>document.querySelectorAll('.proO').forEach(l=>l.classList.toggle('on', l.querySelector('input').checked))));
}



