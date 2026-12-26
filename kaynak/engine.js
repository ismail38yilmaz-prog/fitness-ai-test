/* FormCoach — profil, kayıt, tempo/nabız hesapları, program motoru, hazırlık skoru */

/* ---------- Kayıt (yalnızca bu tarayıcıda) ---------- */
const Store = {
  get(k, d){ try{ const v = localStorage.getItem('fc.'+k); return v ? JSON.parse(v) : d; }catch(e){ return d; } },
  set(k, v, fromCloud){
    try{ localStorage.setItem('fc.'+k, JSON.stringify(v)); if(!fromCloud) localStorage.setItem('fc.ts.'+k, String(Date.now())); }catch(e){ return false; }
    if(!fromCloud && typeof Cloud!=='undefined') Cloud.queue(k);
    return true;
  },
  ts(k){ try{ return +localStorage.getItem('fc.ts.'+k) || 0; }catch(e){ return 0; } },
  setTs(k, t){ try{ localStorage.setItem('fc.ts.'+k, String(t)); }catch(e){} },
  del(k){ try{ localStorage.removeItem('fc.'+k); }catch(e){} }
};

const DEFAULT_PROFILE = {
  name:'', age:30, sex:'e', weight:70, level:'int', days:4, equip:'gym', branch:'running',
  ans:{}, injuries:[], redflags:[], goalText:'', goalDate:'', maxHr:'', rhrManual:'', lifts:{}
};

function localISO(d=new Date()){
  const p = n => String(n).padStart(2,'0');
  return `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`;
}
function addDays(iso, n){ const [y,m,d]=iso.split('-').map(Number); const x=new Date(y,m-1,d+n); return localISO(x); }
function dowIdx(d=new Date()){ return (d.getDay()+6)%7; } // Pzt=0
const DAYS = ['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar'];
const DAYS_S = ['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'];

/* ---------- Koşu tempoları (Daniels–Gilbert VDOT yaklaşımı) ---------- */
function parseTime(s){
  if(!s) return null; const parts = String(s).trim().split(':').map(Number);
  if(parts.some(isNaN)) return null;
  if(parts.length===2) return parts[0]+parts[1]/60;
  if(parts.length===3) return parts[0]*60+parts[1]+parts[2]/60;
  return null;
}
function vdot(distM, tMin){
  const v = distM/tMin;
  const vo2 = -4.60 + 0.182258*v + 0.000104*v*v;
  const pct = 0.8 + 0.1894393*Math.exp(-0.012778*tMin) + 0.2989558*Math.exp(-0.1932605*tMin);
  return vo2/pct;
}
function velFromVO2(vo2){ const a=0.000104,b=0.182258,c=-(vo2+4.60); return (-b+Math.sqrt(b*b-4*a*c))/(2*a); }
function paceOf(v){ const s = 60000/v; const m=Math.floor(s/60), ss=Math.round(s%60); return ss===60?`${m+1}:00`:`${m}:${String(ss).padStart(2,'0')}`; }
function racePredict(vd, distM){ // VDOT'tan derece tahmini (ikili arama)
  let lo=5, hi=600; for(let i=0;i<60;i++){ const mid=(lo+hi)/2; if(vdot(distM,mid)>vd) lo=mid; else hi=mid; } return (lo+hi)/2;
}
function fmtMin(t){ const S=Math.round(t*60), h=Math.floor(S/3600), m=Math.floor(S%3600/60), s=S%60; const p=n=>String(n).padStart(2,'0'); return h?`${h}:${p(m)}:${p(s)}`:`${m}:${p(s)}`; }
function runPaces(p){
  const a = p.ans||{}, dist = (+a.dist||5)*1000;
  const zt = p.zt;   // kademeli koşu bandı testi: konuşma testi + zorluk (+ nabız)
  if(zt && zt.v1 && zt.v2){
    const mpm = k => k*1000/60, VO2 = v => -4.60 + 0.182258*v + 0.000104*v*v;
    const vd = VO2(mpm(zt.v2))/0.88, lo = Math.max(4.5, zt.v1-1.2);
    const out = {vdot:vd, test:true, E:`${paceOf(mpm(zt.v1))}–${paceOf(mpm(lo))}`, eMid:(60000/mpm((zt.v1+lo)/2))/60, T:paceOf(mpm(zt.v2)), I:paceOf(mpm(zt.v2*1.08))};
    const tt = parseTime(a.tt);
    out.pred = fmtMin(racePredict(vd,dist)); out.distName = DIST_NAME[a.dist||'5'];
    if(tt && tt/(dist/1000) >= 2.5 && tt/(dist/1000) <= 12) out.target = vdot(dist,tt);
    return out;
  }
  // Seçilen mesafedeki mevcut derece (yoksa eski 5K alanı); makul tempo aralığı: 2:30–10:00 /km
  let vd = null;
  const tc = parseTime(a.tc), t5 = parseTime(a.t5);
  if(tc && tc/(dist/1000) >= 2.5 && tc/(dist/1000) <= 10) vd = vdot(dist, tc);
  else if(t5 && t5>=12 && t5<=60) vd = vdot(5000, t5);
  if(!vd) return null;
  const v = f => velFromVO2(vd*f);
  const out = {vdot:vd, E:`${paceOf(v(0.74))}–${paceOf(v(0.65))}`, eMid:(60000/v(0.70))/60, T:paceOf(v(0.88)), I:paceOf(v(0.975))};
  const tt = parseTime(a.tt);
  out.pred = fmtMin(racePredict(vd,dist)); out.distName = DIST_NAME[a.dist||'5'];
  if(tt && tt/(dist/1000) >= 2.5 && tt/(dist/1000) <= 12) out.target = vdot(dist,tt);
  return out;
}

/* ---------- Nabız ve güç bölgeleri ---------- */
function hrZones(p, rhrBase){
  if(p.zt && p.zt.hr1 && p.zt.hr2){ const z=p.zt, ageMax=Math.round(208-0.7*(+p.age||30)), max=+p.maxHr||Math.max(z.hrPeak||0, ageMax);  // test maksimal değilse en yüksek test nabzı maksimum sayılmaz
    return {max, est:!p.maxHr&&!(z.hrPeak>=ageMax), method:'Test', z2:`${Math.round(z.hr1*0.9)}–${z.hr1} atım/dk`, thr:`${z.hr2-3}–${z.hr2+3} atım/dk`, hiit:`${z.hr2+4}–${Math.max(z.hr2+10, z.hrPeak||0)} atım/dk`}; }
  const age = +p.age || 30;
  const max = +p.maxHr || Math.round(208 - 0.7*age); // Tanaka formülü (tahmini)
  const rhr = rhrBase || +p.rhrManual || null;
  const est = !p.maxHr;
  if(rhr){
    const hrr = max - rhr, k = f => Math.round(rhr + f*hrr);
    return {max, est, method:'Karvonen', z2:`${k(0.6)}–${k(0.7)} atım/dk`, hiit:`${Math.round(max*0.85)}–${Math.round(max*0.95)} atım/dk`};
  }
  return {max, est, method:'%maks', z2:`${Math.round(max*0.65)}–${Math.round(max*0.75)} atım/dk`, hiit:`${Math.round(max*0.85)}–${Math.round(max*0.95)} atım/dk`};
}
function powerZones(ftp){
  if(!ftp) return null; const w=f=>Math.round(ftp*f);
  return {z1:`< ${w(0.55)} W`, z2:`${w(0.56)}–${w(0.75)} W`, sst:`${w(0.88)}–${w(0.94)} W`, thr:`${w(0.95)}–${w(1.05)} W`, vo2:`${w(1.06)}–${w(1.20)} W`};
}

/* ---------- Program motoru ---------- */
const PATTERNS = {2:[1,5],3:[0,2,5],4:[0,1,3,5],5:[0,1,3,4,6],6:[0,1,2,4,5,6]};
const INJ_NAME = Object.fromEntries(INJURIES);

function goalPhase(p){
  if(!p.goalDate) return {label:'Genel gelişim', volMul:1, weeks:null};
  const [y,m,d] = p.goalDate.split('-').map(Number);
  const weeks = Math.round((new Date(y,m-1,d) - new Date())/(7*864e5));
  if(weeks < 0) return {label:'Hedef tarihi geçti', volMul:1, weeks};
  if(weeks <= 1) return {label:'Yarış haftası (hacim azaltma)', volMul:0.6, weeks};
  if(weeks <= 2) return {label:'Zirveye hazırlık (taper)', volMul:0.75, weeks};
  if(weeks <= 3 && p.ans && p.ans.dist==='42.2') return {label:'Zirveye hazırlık (taper, maraton)', volMul:0.85, weeks};
  if(weeks <= 5) return {label:'Zirve dönemi', volMul:1, weeks};
  if(weeks <= 12) return {label:'Spesifik gelişim', volMul:1, weeks};
  return {label:'Temel hazırlık', volMul:1, weeks};
}

function buildPlan(p, flags={}, rhrBase=null, wk=null){
  const b = BRANCHES.find(x=>x.id===p.branch) || BRANCHES[0];
  const painRecent = (p.painAreas||[]).filter(x=>x && x.date && (Date.now()-new Date(x.date+'T12:00'))/864e5 <= 28);
  const inj = new Set([...(p.injuries||[]), ...painRecent.map(x=>(PAIN_AREAS.find(a=>a.k===x.k)||{}).inj).filter(Boolean)]);
  const phase = goalPhase(p);
  const runAdj = b.id==='running' ? Math.min(1.2, Math.max(0.7, +p.runAdj||1)) : 1;
  const c = { p, b, notes:[], flags, volMul:phase.volMul*runAdj, phase,
    paces: b.id==='running' ? runPaces(p) : null,
    zones: hrZones(p, rhrBase), pz: ['cycling','triathlon'].includes(b.id) ? powerZones(+p.ans.ftp) : null };
  const team = +(p.ans.team||0);
  const baseC = [40,70,100][LV[p.level]];
  c.contacts = Math.round(baseC * (team>=4?0.5:team>=2?0.75:1) * c.volMul);
  if(runAdj!==1) c.notes.push(`Koşu sonrası geri bildirimlerine göre koşu hacmi %${Math.abs(Math.round((runAdj-1)*100))} ${runAdj>1?'artırıldı':'azaltıldı'}.`);
  if(p.runNote) c.notes.push(p.runNote);
  if(phase.volMul<1) c.notes.push(`${phase.label}: hacim %${Math.round((1-phase.volMul)*100)} azaltıldı, şiddet korunuyor.`);

  let list = [...(b.priority[p.level] || b.priority.all)];
  if(b.adjust) list = b.adjust(c, list);
  const n = Math.min(6, Math.max(2, +p.days||3));
  const week = Array(7).fill(null);

  // Seans düzeyinde ağrı kontrolü
  const resolve = sid => {
    const s = b.sessions[sid];
    const hit = (s.stress||[]).filter(r=>inj.has(r));
    if(hit.length && s.alt){
      c.notes.push(`${INJ_NAME[hit[0]]} hassasiyeti: “${s.name}” yerine “${b.sessions[s.alt].name}”.`);
      return s.alt;
    }
    return sid;
  };

  /* ---------- Haftalık takvim: meşgul / maç günleri, geçmiş günler sabit, kaçırılanlar ---------- */
  wk = wk || {};
  const rec = p.recurring || {};
  const busy = new Set([...(rec.busy||[]), ...(wk.busy||[])].map(Number));
  const match = new Set([...(rec.match||[]), ...(wk.match||[])].map(Number));
  (wk.free||[]).forEach(d=>{ busy.delete(+d); match.delete(+d); });
  let mainMatch = null;
  if(b.matchBased){ const md={'6':5,'7':6}[p.ans.md]; if(md!=null && !(wk.free||[]).map(Number).includes(md)){ match.add(md); mainMatch=md; } }
  match.forEach(d=>busy.delete(d));
  const today = wk.today ?? -1;                 // bu günden önceki günler sabit (geçmiş)
  const locked = wk.locked || {};               // {gün: sid|null} geçmiş günlerin planı
  const missed = new Set((wk.missed||[]).map(Number));
  const start = wk.start ?? null;               // kurulum bu hafta yapıldıysa: ilk antrenman günü
  const pull = wk.pull ?? null;                 // "bugün çalışmak istiyorum"
  if(start!=null) for(let d=0; d<start; d++) week[d]={pre:true};
  Object.entries(wk.ext||{}).forEach(([d,sid])=>{ d=+d; if(start!=null && d<start && GENERIC[sid]) week[d]={sid, locked:true, ext:true}; });  // başlamadan önce yapılan antrenman: yük hesabına girer, hedefe sayılmaz
  const S = sid => b.sessions[sid] || GENERIC[sid];
  const hardLike = sid => { const s=S(sid); return s.kind==='hard' || sid==='R_EASYH' || sid==='X_TEST' || (s.kind==='mod' && ['strength','power','plyo','interval','speed'].includes(s.cat)); };  // tepe sprintli kolay koşu zorlu günün yanına gelmez
  const isHardDay = d => { d=(d+7)%7; return match.has(d) || (week[d] && week[d].sid && !week[d].missed && hardLike(week[d].sid)); };
  match.forEach(d=>{ week[d] = {sid: b.sessions.MATCH ? 'MATCH' : 'EXT_MATCH'}; });

  // Havuz: öncelik listesi; maç sporun parçası değilse her maç bir zorlu seansın yerini alır
  let pool = list.map(resolve);
  if(!b.matchBased && match.size){
    for(let k=0;k<match.size;k++){ let i = pool.map(s=>S(s).kind==='hard' && !/LONG|END/.test(s)).lastIndexOf(true); if(i<1) i = pool.map(hardLike).lastIndexOf(true); if(i>0){ c.notes.push(`Maç/etkinlik günün zorlu bir seans yerine sayıldı: “${S(pool[i]).name}” bu hafta çıkarıldı.`); pool.splice(i,1); } }
  }
  if(b.matchBased && !match.size) pool = pool.map(s=>s==='F_ACT'?'F_STR2':s);
  // Geçmiş günler: yapılanlar sabit, kaçırılanlar havuza geri döner
  let doneCount = 0; const missedNames=[];
  Object.entries(locked).forEach(([d,sid])=>{
    d=+d; if(d>=today || match.has(d) || (start!=null && d<start)) return;
    if(!sid || !S(sid) || sid==='MATCH' || sid==='EXT_MATCH') return;
    const i = pool.indexOf(sid); if(i>=0) pool.splice(i,1);
    if(missed.has(d)){ pool.splice(Math.min(i<0?0:i, pool.length),0,sid); missedNames.push(S(sid).name); week[d]={sid, missed:true}; }
    else { week[d]={sid, locked:true}; doneCount++; }
  });
  if(today>=0 && missed.has(today) && locked[today] && S(locked[today]) && !['MATCH','EXT_MATCH'].includes(locked[today])) missedNames.push(S(locked[today]).name);
  const daysAvail = [0,1,2,3,4,5,6].filter(d=>d>=Math.max(0,today) && !busy.has(d) && !match.has(d) && !week[d]);
  const nWeek = start ? Math.max(1, Math.round(n*(7-start)/7)) : n;   // ilk (yarım) hafta: kalan güne oranla
  const target = Math.max(0, Math.min(nWeek - doneCount - match.size, daysAvail.length));
  if(start) c.notes.push(`İlk haftan: kalan ${7-start} günde ${Math.min(nWeek,daysAvail.length)} seans planladık. Tam program (${n} gün) önümüzdeki pazartesi başlıyor.`);  // maç günü de antrenman günü sayılır
  if(n - doneCount - match.size > daysAvail.length && today<0) c.notes.push(`Bu hafta ${daysAvail.length} uygun günün var; ${n} gün yerine ${daysAvail.length} gün planlandı. Sıkıştırmadık: eksik günler gerileme değildir.`);

  // Kuvvet–dayanıklılık koordinasyonu (tüm branşlar): ağır kuvvet gününün ertesi gün interval/eşik/uzun seans yok,
  // aynı gün de yok (gün başına tek seans + kuvvet bloğu yalnız kolay seansa eklenir).
  const isStr = sid => { const s=S(sid); return !!s && ['strength','power'].includes(s.cat); };
  const isIntense = sid => { const s=S(sid); return !!s && s.kind==='hard' && !['strength','power','plyo','match'].includes(s.cat); };
  const at = d => { d=(d+7)%7; return week[d] && week[d].sid; };
  let useCoord = true;
  const coordPen = (d, sid) => !useCoord ? 0 : (isIntense(sid) && d>0 && at(d-1) && isStr(at(d-1)) ? 40 : 0) + (isStr(sid) && d<6 && at(d+1) && isIntense(at(d+1)) ? 40 : 0);
  // Art arda antrenman sınırı: yeni başlayan en fazla 2, diğerleri 3 gün üst üste (haftada 6+ gün seçen hariç)
  const maxRun = n>=6 ? 3 : (p.level==='beg' || n<=4 ? 2 : 3);  // haftada 4 ve altı: en fazla 2 gün art arda (2–3 günde bir dinlenme)
  const trained = x => x>=0 && x<7 && week[x] && week[x].sid && !week[x].missed && !week[x].pre;
  const runLen = d => { let k=1, x=d-1; while(trained(x)){ k++; x--; } x=d+1; while(trained(x)){ k++; x++; } return k; };
  const streakPen = d => { if(n>=6) return 0; const r=runLen(d); return r===maxRun ? 3 : r>maxRun ? 20*(r-maxRun) : 0; };
  // Şiddete göre toparlanma: zorlu koşudan (interval, eşik, uzun, test) sonraki gün haftada ≤3 antrenmanda boş kalır, mümkünse 2 gün; 4 günde hafif ceza
  const hardAt = x => x>=0 && x<7 && week[x] && week[x].sid && !week[x].missed && !week[x].pre && (isIntense(week[x].sid) || /LONG|EASYH/.test(week[x].sid));
  const recPen = (d, sid) => { if(n>=5 || b.id==='strength') return 0; const big = n<=3 ? 30 : 6; let r=0;
    if(hardAt(d-1)) r+=big; if(n<=3 && hardAt(d-2)) r+=4;
    if(n<=3 && hardAt(d+1)) r+=big/2;   // zorlu günün arifesi de dinlenik olsun
    if(isIntense(sid) || /LONG|EASYH/.test(sid)){ if(trained(d+1)) r+=big; if(n<=3 && trained(d+2)) r+=4; }
    return r; };
  const score = (d, sid) => {
    if(week[d] || busy.has(d) || match.has(d) || d < Math.max(0,today)) return Infinity;
    const rl=runLen(d); if(rl>maxRun && n<6 && (n<=4 || today>=0) && b.id!=='strength') return Infinity;
    const s=S(sid), h=hardLike(sid); let sc = d*0.01 + streakPen(d);
    sc += coordPen(d, sid);
    sc += recPen(d, sid);
    if(d===pull) sc -= 10;                            // kullanıcının istediği gün önce dolar
    if(wk.prefer && wk.prefer.sid===sid && wk.prefer.day===d) sc -= 20;   // "şu güne ertele"
    if(d===start) sc -= (s.kind==='hard' ? 2 : 10);  // ilk gün: zorlu değil, orta/kolay seansla başla
    if(h){
      if(match.has((d+1)%7)) return Infinity;            // maçtan önceki gün zorlu seans yok
      if(match.has((d+6)%7)) return Infinity;            // maçtan sonraki gün toparlanma
      sc += 4*((isHardDay(d-1)?1:0)+(isHardDay(d+1)?1:0));
      if(s.cat==='strength' && match.has((d+2)%7)) sc += 3; // ağır kuvvet maça 2 gün kala ideal değil
    } else {
      if(s.cat==='recovery' && match.has((d+6)%7)) sc -= 5;
      if(s.cat==='activation' && match.has((d+1)%7)) sc -= 5;
    }
    if(s.md!=null && match.size) (mainMatch!=null?[mainMatch]:[...match]).forEach(m=>{ if(((m+s.md)%7+7)%7===d) sc -= 6; });
    if(/LONG|END/.test(sid) && d>=5) sc -= 3;
    return sc;
  };
  let order = [...pool.keys()].sort((a,z)=> (hardLike(pool[z])?1:0)-(hardLike(pool[a])?1:0) || a-z);
  if(start && b.id!=='strength'){ // ilk (yarım) hafta: yumuşak giriş — kolay seanslar önce, en fazla 1 zorlu seans
    let hc=0; order = [...pool.keys()].sort((a,z)=> (S(pool[a]).kind==='hard')-(S(pool[z]).kind==='hard') || a-z).filter(k=> S(pool[k]).kind!=='hard' || hc++<1);
  }
  const week0 = week.slice(), notes0 = c.notes.length;
  let placed = 0; let dropped=[];
  for(let pass=0; pass<2; pass++){
  if(pass){ for(let q=0;q<7;q++) week[q]=week0[q]; c.notes.length=notes0; placed=0; dropped=[]; useCoord=false; }
  for(const k of order){
    if(placed>=target) break;
    const sid = pool[k];
    const best = [0,1,2,3,4,5,6].map(d=>[d,score(d,sid)]).filter(x=>x[1]<Infinity).sort((a,z)=>a[1]-z[1])[0];
    if(!best){ if(hardLike(sid)) dropped.push(S(sid).name); continue; }
    // Kısıtlı haftada zorlu seanslar yan yana sıkıştırılmaz: yer yoksa bu hafta atlanır
    const constrained = busy.size || match.size || missed.size;
    const cp = coordPen(best[0], sid);
    if(constrained && hardLike(sid) && best[1]-cp-streakPen(best[0])>=4 && placed>0 && b.id!=='strength'){ dropped.push(S(sid).name); continue; }
    if(cp) c.notes.push(`${DAYS[best[0]]}: haftan dolu olduğu için zorlu seans kuvvet gününe bitişik geldi; bu seansı RPE 6–7'de tut.`);
    week[best[0]] = {sid}; placed++;
    if(hardLike(sid) && (isHardDay(best[0]-1)||isHardDay(best[0]+1)) && b.id!=='strength') c.notes.push(`${DAYS[best[0]]}: zorlu bir gün başka bir zorlu günün yanına geldi; bu seansta efor RPE 7’yi geçmesin.`);
  }
  if(placed>=target || !useCoord) break;
  }
  if(pull!=null && !week[pull] && !busy.has(pull) && !match.has(pull)){   // istenen gün boş kaldıysa ek seans
    const cand = list.map(resolve).filter(sid=>S(sid));
    const soft = cand.find(sid=>!hardLike(sid)), sid = (isHardDay(pull-1)||isHardDay(pull+1)) && soft ? soft : cand[0];
    if(sid){ week[pull]={sid, extra:true}; c.notes.push('Bugün için ek seans eklendi; kendini iyi hissetmiyorsan hafif tut.'); }
  }
  busy.forEach(d=>{ if(!week[d]) week[d]={busy:true}; });
  if(match.size) c.notes.push('Maç gününe göre düzenlendi: maçtan önceki gün ve sonraki gün zorlu seans yok; ağır kuvvet maçtan en az 2–3 gün önce.');
  if(b.fixedOrder && n>=4) c.notes.push('Alt ve üst gövde günleri dönüşümlü: art arda iki gün çalışsan da aynı kas grubu dinlenir.');
  c.coach = coachMessage(missedNames, dropped, busy.size, today);
  if(b.prepare) b.prepare(c, week.filter(w=>w && w.sid && S(w.sid) && !w.busy), week);

  // Seansları oluştur + hareket düzeyinde kontroller
  const out = week.map((inst,d)=>{
    if(!inst) return {d, rest:true};
    if(inst.pre) return {d, rest:true, pre:true};
    if(inst.busy) return {d, rest:true, busy:true};
    const s = b.sessions[inst.sid] || GENERIC[inst.sid];
    const eqDay=(wk.equip||{})[d], pOrig=p; if(eqDay && eqDay!==p.equip){ p={...p, equip:eqDay}; c.p=p; }
    // Gün bazında zemin: kullanıcı o gün için seçtiyse o; "ikisi de" diyene öneri: kolay/uzun dışarıda, hız seansları bantta
    const chosen = (wk.surf||{})[d], base = (p.ans&&p.ans.surf)||'both';
    c.daySurf = s.cat==='run' ? (chosen || (base==='both' ? (/INT|THR|FART/.test(inst.sid) ? 'tm' : 'out') : null)) : null;
    // Kolay koşu + kuvvet: zemin ekipmanı belirler. Dışarıda koşana vücut ağırlığı ve pliometri, bantta (salonda) koşana ağırlık.
    if(b.id==='running' && inst.withStr && inst.sid==='R_EASY' && !eqDay){ const sf=c.daySurf || (p.ans&&p.ans.surf) || 'both';
      const want = sf==='out' ? 'none' : sf==='tm' && p.equip==='none' ? 'gym' : p.equip; if(want!==p.equip){ p={...p, equip:want}; c.p=p; } }
    const r = s.build(c, inst);
    r.surfDay = c.daySurf; r.surfChosen = !!chosen; c.daySurf = null;
    const seen = new Set();
    r.ex = (r.ex||[]).map(row=>checkExercise(row, p, inj, flags)).filter(Boolean).filter(x=>{ if(seen.has(x.id)) return false; seen.add(x.id); return true; });
    if(s.cat==='plyo') fitContacts(r, c.contacts);
    const rms = oneRMs(p);
    r.ex.forEach(x=>{ const l=loadFor(x,p,rms); if(l){ x.load=l.txt; x.loadEst=l.est; } else if(p.equip==='none' || !(LOADMAP[p.equip]||{})[x.id]) x.load = null; });
    r.lines = (r.lines||[]).filter(Boolean);
    let nm = r.name || s.name; delete r.name;
    if(b.id==='running' && (s.cat==='strength' || inst.withStr)){ r.must=true; r.lines.unshift('Olmazsa olmaz: kuvveti atlama. Koşucuda sakatlık riskini azaltır, aynı nabızla daha hızlı koşmanı sağlar (koşu ekonomisi). Hedefine yaklaştıran en ucuz kazanç budur.'); }
    if(inst.withStr){ nm = s.name + ' + kuvvet';
      if(inst.sid!=='R_EASY'){ r.lines.push('Koşudan sonra 25–30 dk kuvvet bloğu: haftanın kuvvet dozu bu güne eklendi.');
        // Koşucu kuvvet çekirdeği (STR_RUN ile aynı mantık, kısaltılmış): ağır ana hareket + tek bacak + ağır baldır.
        // Ağır direnç antrenmanı koşu ekonomisini pliometriden fazla iyileştirdi (Sports Med Open 2022); yeni başlayanda orta yük.
        const heavy = p.level!=='beg' && p.equip==='gym';
        const add=[heavy?{id:'squat',sets:3,reps:'4–6 (RIR 2)',rest:'2–3 dk'}:{id:'split',sets:3,reps:'6–8/bacak',rest:'90 sn'},{id:'slrdl',sets:3,reps:'6–8/bacak',rest:'90 sn'},{id:'calf',sets:3,reps:heavy?'8–10/bacak (ağır)':'10–12/bacak',rest:'60 sn'},{id:'sideplank',sets:2,reps:'30 sn/yön',rest:'30 sn'},{id:'row',sets:2,reps:'8–10',rest:'60 sn'},{id:'push',sets:2,reps:'8–10',rest:'60 sn'}]
          .map(row=>checkExercise(row,p,inj,flags)).filter(Boolean).filter(x=>!r.ex.some(y=>y.id===x.id));
        add.forEach(x=>{ const l=loadFor(x,p,rms); if(l){ x.load=l.txt; x.loadEst=l.est; } else x.load=null; });
        r.ex = r.ex.concat(add); } }
    const eqUsed=p.equip; p=pOrig; c.p=pOrig;
    return {d, sid:inst.sid, name:nm, kind:s.kind, cat:s.cat, missed:!!inst.missed, locked:!!inst.locked, ...r, eqDay:eqUsed, eqChosen:!!eqDay};
  });
  // Pro düzeltici program: 3D test bulgularına göre ısınma blokları (en fazla 3 gün, gün başına 3 hareket)
  const corr = flags.corrective || [];
  if(corr.length){
    const days = out.filter(s=>!s.rest && !s.missed && s.cat!=='match' && s.d>=Math.max(0,today)).sort((a,z)=>(a.kind==='hard')-(z.kind==='hard') || a.d-z.d);
    const pick = []; days.forEach(s=>{ if(pick.length<3 && !pick.some(x=>Math.abs(x.d-s.d)<2)) pick.push(s); }); days.forEach(s=>{ if(pick.length<3 && !pick.includes(s)) pick.push(s); });
    pick.sort((x,y)=>x.d-y.d).forEach((s,k)=>{
      const blk = corr[k % corr.length];
      const rows = [];
      blk.ex.forEach(([id,sets,reps])=>{ const x=checkExercise(R(id,sets,reps,'30 sn','Düzeltici'), p, inj, {}); if(!x || rows.some(r=>r.id===x.id) || rows.length>=4) return;
        if(x.id!==id && /spanish|wallsit|iso/i.test(x.id+' '+(EX[x.id].gym||''))) x.reps='30–45 sn';   // ağrı nedeniyle izometriğe çevrildi
        rows.push(x); });
      rows.forEach(x=>{ x.corr=true; x.load=null; });
      s.corrective = {name:blk.name, why:blk.why, date:blk.date};
      s.ex = [...rows, ...(s.ex||[]).filter(x=>!rows.some(r=>r.id===x.id))];
    });
    const cT=corr.filter(b=>!b.pain), cP=corr.filter(b=>b.pain);
    if(cP.length) c.notes.push(`Bildirdiğin ${[...new Set(cP.map(b=>b.why))].join(', ')} için destekleyici kas programı eklendi ve koşu hacmi azaltıldı. Bu bir teşhis değildir; ağrı 2 haftadan uzun sürer, koşarken artar ya da topallatırsa bir fizyoterapiste görün.`);
    if(cT.length) c.notes.push(`Düzeltici program: 3D testindeki ${[...new Set(cT.map(b=>b.why))].join(', ')} için haftada ${pick.length} gün 10–12 dakikalık ısınma bloğu eklendi. 3 hafta sonra testi tekrarla.`);
  }
  if(flags.landingRisk) c.notes.push('3D iniş testinde dizin içe kaçtığı görüldü: yüksek etkili sıçramalar iniş drilleriyle değiştirildi. Tekrar test ettiğinde kilit açılır.');
  if(out.some(s=>(s.ex||[]).some(x=>x.swapped && x.swapped.startsWith('seviye')))) c.notes.push('Başlangıç seviyesi: yüksek etkili sıçramalar yerine iniş mekaniği drilleri.');
  if(inj.size) c.notes.push('Ağrı bildirdiğin bölgeler için yüksek yüklü hareketler değiştirildi. Ağrı 2 haftadan uzun sürüyorsa ya da artıyorsa fizyoterapiste görün.');
  return {branch:b, c, week:out, notes:[...new Set(c.notes)]};
}

/* Branştan bağımsız oturumlar */
const GENERIC = {
  X_EASY:{name:'Kolay antrenman (kendi kaydın)',kind:'easy',cat:'run',build:()=>({rpe:'3–4',lines:['Programın dışında yaptığın kolay antrenman.']})},
  X_HARD:{name:'Zorlu koşu (kendi kaydın)',kind:'hard',cat:'run',build:()=>({rpe:'7–8',lines:['Programın dışında yaptığın zorlu koşu (interval, eşik, yarış ya da uzun koşu).']})},
  X_TEST:{name:'VO₂max ve eşik testi',kind:'hard',cat:'run',build:()=>({rpe:'7–8',lines:['Kademeli koşu bandı testi yapıldı. Sonuçlar tempolarına ve nabız bölgelerine işlendi.']})},
  X_STR:{name:'Ağır kuvvet (kendi kaydın)',kind:'mod',cat:'strength',build:()=>({rpe:'7–8',lines:['Programın dışında yaptığın ağır kuvvet antrenmanı (örn. deadlift, squat).']})},
  EXT_MATCH:{name:'Maç / etkinlik',kind:'hard',cat:'match',build:()=>({rpe:'8',lines:['Bugün yüksek yoğunluklu bir maç ya da etkinliğin var; bu da antrenman sayılır.','Öncesinde 15–20 dk dinamik ısınma, sonrasında sıvı ve karbonhidrat + protein.']})}
};

/* Koç mesajı: kaçırılan ya da sığmayan seanslar için sıkıştırmadan, sakin bir açıklama */
function coachMessage(missed, dropped, busyCount, today){
  const parts=[];
  if(missed.length) parts.push(`${missed.length===1?'Bir seansı':missed.length+' seansı'} kaçırdın; sorun değil. Birkaç günlük ara formunu kaybettirmez; kuvvet ve kondisyonda kayda değer düşüş genellikle 2 haftayı aşan aralarda başlar.`);
  if(dropped.length) parts.push(`${dropped.join(', ')} bu hafta sığmadı. Kalan günlere sıkıştırmadık: zorlu seansları art arda koymak sakatlık riskini artırır, kazancı artırmaz. Haftaya planına kaldığın yerden devam.`);
  else if(missed.length) parts.push('Kaçırılan seansı uygun bir boş güne taşıdık; uygun gün yoksa haftaya kaldığın yerden devam.');
  if(!parts.length && busyCount>=3) parts.push('Yoğun bir hafta. Az ama düzenli antrenman, sıkıştırılmış antrenmandan daha iyidir.');
  return parts.join(' ');
}

/* Sıçrama seansının toplam yer temasını bütçeye sığdırır (set sayısını azaltarak) */
function contactsOf(x){ const n=parseInt(x.reps)||0; return (typeof x.sets==='number'?x.sets:parseInt(x.sets)||0) * n * (/yön|bacak/.test(String(x.reps))?2:1); }
function fitContacts(r, budget){
  const plyo = r.ex.filter(x=>x.id in EX && (EX[x.id].hi || ['snap','stick','pogo','cmj','skater','hurdle','box','depth','ssjump'].includes(x.id)));
  let total = plyo.reduce((s,x)=>s+contactsOf(x),0);
  for(let guard=0; total>budget && guard<20; guard++){
    const big = plyo.filter(x=>x.sets>1).sort((a,b)=>contactsOf(b)-contactsOf(a))[0]; if(!big) break;
    big.sets--; total = plyo.reduce((s,x)=>s+contactsOf(x),0);
  }
  // Hâlâ fazlaysa en sondaki (en az öncelikli) sıçrama hareketleri çıkarılır; iniş drilleri kalır
  while(total>budget && plyo.length>2){ const x=plyo.pop(); r.ex.splice(r.ex.indexOf(x),1); total = plyo.reduce((s,y)=>s+contactsOf(y),0); }
  r.lines.unshift(`Toplam yer teması ≈ ${total} (hedef ≤ ${budget}; seviyene ve takım antrenmanına göre).`);
}

function checkExercise(row, p, inj, flags){
  let id=row.id, why=null;
  for(let k=0;k<3;k++){
    const e = EX[id]; if(!e) return null;
    const hit = (e.s||[]).find(r=>inj.has(r));
    const lvlLock = e.lvl && LV[p.level] < e.lvl;
    const hiLock = e.hi && (p.level==='beg' || flags.landingRisk);
    if(!(hit||lvlLock||hiLock)) break;
    why = why || (hit?`${INJ_NAME[hit]} hassasiyeti`: hiLock && flags.landingRisk ? '3D iniş testi sonucu' : 'seviye');
    id = e.alt || 'snap';
  }
  const e = EX[id];
  return {...row, id, name: e.n[p.equip] || e.n.all || e.n.gym, cue:e.c, swapped: id!==row.id ? `${why}: ${EX[row.id].n[p.equip]||EX[row.id].n.all||EX[row.id].n.gym} yerine` : null};
}

/* ---------- Ağırlık reçetesi ----------
   1RM: kullanıcının girdiği "ağırlık × tekrar" (Epley: w·(1+r/30)) ya da vücut ağırlığı ve seviyeden tahmin.
   Seansta yük: %1RM = 1/(1+(tekrar+RIR)/30). Aralıklarda güvenli taraf seçilir (en çok tekrar, en yüksek RIR). */
const LIFTS = [['squat','Squat'],['dl','Deadlift'],['bench','Bench press'],['row','Barbell/kablo row']];
const BW_RATIO = { // vücut ağırlığına oranla tahmini 1RM [başlangıç, orta, ileri]
  e:{squat:[0.75,1.25,1.75], dl:[1.0,1.5,2.0], bench:[0.6,0.9,1.25], row:[0.5,0.75,1.0]},
  k:{squat:[0.5,0.9,1.3],   dl:[0.65,1.1,1.5], bench:[0.35,0.55,0.8], row:[0.3,0.5,0.7]}
};
function oneRMs(p){
  const out={}, bw=+p.weight||70, L=LV[p.level]??1, sx=p.sex==='k'?'k':'e';
  for(const [k] of LIFTS){
    const l=(p.lifts||{})[k], w=+(l&&l.w), r=+(l&&l.r);
    const st=+((p.lifts||{})[k]||{}).s||1;  // birden fazla set yapılabildiyse ilk setler maksimal değildir: ~1 tekrar yedek say
    if(w>0 && r>0 && r<=20) out[k]={rm:w*(1+(r+(st>=3?1:0))/30), est:false};
    else out[k]={rm:bw*BW_RATIO[sx][k][L], est:true};
    const adj = +((p.liftAdj||{})[k]) || 1; out[k].rm *= Math.min(1.5, Math.max(0.6, adj));
  }
  return out;
}
/* hareket → [baz kaldırış, oran, birim]; birim: 'bar' (toplam), 'db' (el başı dambıl), 'db1' (tek dambıl) */
const LOADMAP = {
  gym:{squat:['squat',1,'bar'],halfsq:['squat',1.15,'bar'],trapdl:['dl',1,'bar'],rdl:['dl',0.7,'bar'],split:['squat',0.2,'db'],stepup:['squat',0.15,'db'],hipthrust:['dl',0.9,'bar'],
       push:['bench',1,'bar'],ohp:['bench',0.62,'bar'],row:['row',1,'bar'],pullup:['row',0.9,'mach'],calf:['squat',0.2,'db1']},
  home:{squat:['squat',0.45,'db1'],halfsq:['squat',0.5,'db1'],trapdl:['dl',0.4,'db1'],rdl:['dl',0.3,'db'],split:['squat',0.2,'db'],stepup:['squat',0.15,'db'],hipthrust:['squat',0.4,'db1'],
       push:['bench',0.37,'db'],ohp:['bench',0.25,'db'],row:['row',0.45,'db1'],pullup:['row',0.45,'db1'],calf:['squat',0.2,'db1']}
};
const rangeMax = s => { const m=String(s).match(/(\d+)(?:\s*[–-]\s*(\d+))?/); return m ? +(m[2]||m[1]) : null; };
function rirOf(row){ const m=String(row.note||'').match(/RIR\s*(\d)(?:\s*[–-]\s*(\d))?/); return m ? +(m[2]||m[1]) : 2; }
function loadFor(row, p, rms){
  const map = (LOADMAP[p.equip]||{})[row.id];
  if(!map) return null;
  const reps = rangeMax(row.reps); if(!reps || /sn/.test(String(row.reps))) return null;
  const [base, ratio, unit] = map, rm = rms[base];
  const pct = 1/(1+(reps+rirOf(row))/30);
  let kg = rm.rm * ratio * pct;
  const est = rm.est;
  if(unit==='bar'){ kg = Math.max(20, Math.round(kg/2.5)*2.5); return {txt:`${kg.toLocaleString('tr-TR')} kg`, est}; }
  if(unit==='mach'){ kg = Math.max(5, Math.round(kg/2.5)*2.5); return {txt:`${kg.toLocaleString('tr-TR')} kg (makine)`, est}; }
  kg = Math.max(2, Math.round(kg/2)*2);
  return {txt: unit==='db' ? `2 × ${kg} kg dambıl` : `${kg} kg dambıl`, est};
}

/* ---------- Hazırlık (readiness) ---------- */
const mean = a => a.reduce((s,x)=>s+x,0)/a.length;
const sd = a => { const m=mean(a); return Math.sqrt(a.reduce((s,x)=>s+(x-m)**2,0)/Math.max(1,a.length-1)); };
const clamp = (x,a,b)=>Math.max(a,Math.min(b,x));

function baselines(hist, beforeISO){
  const prior = hist.filter(h=>h.date<beforeISO).sort((a,z)=>a.date<z.date?-1:1);
  const last = (k,n)=>prior.filter(h=>h[k]>0).slice(-n).map(h=>+h[k]);
  const hrv = last('hrv',30).map(Math.log);
  const rhr = last('rhr',14);
  return {hrvN:hrv.length, hrvMean:hrv.length?mean(hrv):null, hrvSd:hrv.length>2?sd(hrv):null, rhrN:rhr.length, rhrMean:rhr.length?mean(rhr):null, prior};
}

function acwr(hist, todayISO){
  const loads = {}; hist.forEach(h=>{ if(h.load>0) loads[addDays(h.date,-1)] = +h.load; });
  // Uygulama içi kaydedilen seanslar varsa o günün yükü onlardan hesaplanır (çift sayım yok)
  const ses = {}; (Store.get('sessions',[])||[]).forEach(s=>{ if(s.load>0) ses[s.date]=(ses[s.date]||0)+s.load; });
  Object.assign(loads, ses);
  const days = Object.keys(loads).sort(); if(!days.length) return null;
  const start = days[0], span=[];
  for(let d=start; d<todayISO; d=addDays(d,1)) span.push(loads[d]||0);
  if(span.length<21) return {ready:false, days:span.length};
  let a=span[0], ch=span[0]; const la=2/8, lc=2/29;
  span.forEach(x=>{ a=x*la+a*(1-la); ch=x*lc+ch*(1-lc); });
  return {ready:true, ratio: ch>0 ? a/ch : null, acute:a, chronic:ch};
}

function readiness(entry, hist){
  if(!entry) return null;
  if(entry.ill) return {zone:'ill', score:null, reasons:['Ateş, boğaz ağrısı ya da genel hastalık belirtisi bildirdin.'], parts:{}};
  const reasons=[];
  const sleepD = clamp((entry.sleep-5)/3,0,1), q=(entry.sq-1)/4, sore=(5-entry.sore)/4, stress=(5-entry.stress)/4, en=(entry.energy-1)/4;
  const well = 100*(0.25*sleepD+0.15*q+0.25*sore+0.15*stress+0.20*en);
  const bl = baselines(hist, entry.date);
  const parts = {well:Math.round(well)};
  const obj = [];
  // HRV: 7 günlük ln(RMSSD) ortalaması, kişinin 30 günlük normaline göre
  if(entry.hrv>0){
    if(bl.hrvN>=7 && bl.hrvSd){
      const recent = [...bl.prior.filter(h=>h.hrv>0).slice(-6).map(h=>Math.log(h.hrv)), Math.log(entry.hrv)];
      const z = (mean(recent)-bl.hrvMean)/bl.hrvSd;
      const s = z>=-0.5?1: z<=-1.5?0 : 1-(-0.5-z)*0.7;
      obj.push(s); parts.hrv={z:+z.toFixed(2), s, cal:false};
      if(z<-0.5) reasons.push(`HRV 7 günlük ortalaman kişisel normalinin altında (z = ${z.toFixed(1)}).`);
    } else parts.hrv={cal:true, n:bl.hrvN};
  }
  if(entry.rhr>0){
    if(bl.rhrN>=5){
      const dlt = entry.rhr - bl.rhrMean;
      const s = dlt<=2?1: dlt>=7?0 : 1-(dlt-2)/5*0.8;
      obj.push(s); parts.rhr={delta:+dlt.toFixed(1), s, cal:false};
      if(dlt>4) reasons.push(`Dinlenik nabzın normalinden ${Math.round(dlt)} atım yüksek.`);
    } else parts.rhr={cal:true, n:bl.rhrN};
  }
  let score = obj.length ? 0.6*well + 0.4*100*mean(obj) : well;
  const aw = acwr(hist.concat([entry]), entry.date);
  parts.acwr = aw;
  if(aw && aw.ready && aw.ratio>1.5){ score-=10; reasons.push(`Son 7 günün yükü, 4 haftalık ortalamanın ${aw.ratio.toFixed(1)} katı. Ani yük artışı.`); }
  if(entry.sleep<5) reasons.push('5 saatten az uyku.');
  if(entry.sore>=4) reasons.push('Belirgin kas ağrısı.');
  if(entry.stress>=4) reasons.push('Yüksek stres.');
  score = Math.round(clamp(score,0,100));
  let zone = score>=75?'green':score>=55?'amber':'red';
  if(zone==='green' && (entry.sleep<5 || entry.sore>=5)) zone='amber';
  return {zone, score, reasons, parts};
}

function adaptSession(sess, r){
  if(!sess || sess.rest || !r) return {sess, msg:null};
  if(r.zone==='ill') return {sess:{...sess, name:'Antrenman yok — dinlen', kind:'rest', lines:['Hastalık belirtisi varken antrenman yapma.','Belirtiler geçtikten sonra 1–2 gün hafif aktiviteyle başla.','Ateş, göğüs ağrısı veya nefes darlığı varsa doktora başvur.'], ex:[]}, msg:'Hastalık belirtisi var: bugün antrenman yok. İyileşince plan kaldığı yerden devam eder.'};
  if(r.zone==='green') return {sess, msg:null};
  if(r.zone==='amber'){
    if(sess.kind==='easy') return {sess, msg:null};
    return {sess:{...sess, lines:['Bugün hacmi yaklaşık %30 azalt; efor RPE 7’yi geçmesin. Ağırlıkları yaklaşık %10 hafiflet, intervallerde tekrar sayısını azalt, sıçrama temaslarını %40 düşür.', ...sess.lines],
      ex:(sess.ex||[]).map(x=>{ const m=String(x.sets).match(/\d+/); return {...x, sets: m? Math.max(1,+m[0]-1) : x.sets}; })}, msg:'Hazırlığın orta seviyede: her hareketten 1 set çıkardık ve ağırlıkları biraz hafiflettik. Kendini iyi hissedersen yine de zorlama.'};
  }
  if(sess.kind==='easy') return {sess:{...sess, lines:['Süreyi yaklaşık %30 kısalt, çok rahat tempoda kal.', ...sess.lines]}, msg:'Hazırlığın orta seviyede: süreyi yaklaşık %30 kısalttık, rahat tempoda kal.'};
  return {sess:{...sess, orig:sess.name, name:'Toparlanma günü', kind:'easy', rpe:'2–3',
    lines:[`Planlanan “${sess.name}” seansını, hazırlık skoru yükseldiğinde bu haftanın boş bir gününe kaydır (zorlu günleri yan yana koyma).`,'20–30 dk çok hafif yürüyüş ya da bisiklet (Zone 1–2).','10 dk mobilite.'],
    ex:[{id:'tspine',name:EX.tspine.n.all,sets:2,reps:'8/yön'},{id:'couch',name:EX.couch.n.all,sets:2,reps:'45 sn/taraf'},{id:'catcow',name:EX.catcow.n.all,sets:2,reps:'8'}]}, msg:'Vücudun bugün yorgun görünüyor: zorlu seansı hafif bir toparlanma seansına çevirdik. Planın bozulmadı.'};
}

/* Örnek (demo) geçmiş: kişisel baseline’ın nasıl çalıştığını görmek için */
function demoHistory(){
  const out=[], today=localISO();
  for(let i=28;i>=1;i--){
    const d=addDays(today,-i); const wave=Math.sin(i/3);
    out.push({date:d, demo:true, sleep:+(7+wave*0.6).toFixed(1), sq:4, sore:2, stress:2, energy:4,
      hrv:Math.round(62+wave*6+(i<4?-12:0)), rhr:Math.round(54-wave*2+(i<4?4:0)), load: (i%7===2||i%7===5)?0: Math.round(300+150*Math.abs(wave)) });
  }
  return out;
}
