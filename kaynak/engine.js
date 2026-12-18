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
  if(weeks <= 12) return {label:'Spesifik gelişim', volMul:1, weeks};
  return {label:'Temel hazırlık', volMul:1, weeks};
}

function buildPlan(p, flags={}, rhrBase=null){
  const b = BRANCHES.find(x=>x.id===p.branch) || BRANCHES[0];
  const inj = new Set(p.injuries||[]);
  const phase = goalPhase(p);
  const c = { p, b, notes:[], flags, volMul:phase.volMul, phase,
    paces: b.id==='running' ? runPaces(p) : null,
    zones: hrZones(p, rhrBase), pz: b.id==='cycling' ? powerZones(+p.ans.ftp) : null };
  const team = +(p.ans.team||0);
  const baseC = [40,70,100][LV[p.level]];
  c.contacts = Math.round(baseC * (team>=4?0.5:team>=2?0.75:1) * c.volMul);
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

  const md = b.matchBased ? ({'6':5,'7':6}[p.ans.md] ?? null) : null;
  if(md!=null){
    week[md] = {sid:'MATCH'};
    let placed = 1;
    for(const sid of list){
      if(placed>=n) break;
      const off = b.sessions[sid].md ?? -5;
      const d = ((md+off)%7+7)%7;
      if(!week[d]){ week[d] = {sid:resolve(sid)}; placed++; }
    }
    c.notes.push('Hafta maç gününe göre kuruldu: ağır kuvvet maçtan 4 gün önce, hız 2 gün önce, aktivasyon 1 gün önce.');
  } else if(b.fixedOrder){
    PATTERNS[n].forEach((day,k)=>{ if(list[k]) week[day]={sid:resolve(list[k])}; });
    if(n>=4) c.notes.push('Alt ve üst gövde günleri dönüşümlü: art arda iki gün çalışsan da aynı kas grubu dinlenir.');
  } else {
    const insts = list.slice(0,n).map(sid=>({sid:resolve(sid)}));
    const days = PATTERNS[n];
    const isHard = i => b.sessions[i.sid].kind==='hard';
    const hards = insts.filter(isHard), easies = insts.filter(i=>!isHard(i));
    const free = new Set(days);
    const longI = hards.find(i=>/LONG|END/.test(i.sid));
    if(longI){ const wk=[...free].filter(d=>d>=5); const d = wk.length?wk[0]:days[days.length-1]; week[d]=longI; free.delete(d); hards.splice(hards.indexOf(longI),1); }
    const hardAt = d => week[d] && b.sessions[week[d].sid].kind==='hard';
    for(const h of hards){
      const opts=[...free].sort((a,z)=>{
        const adj = d => (hardAt((d+6)%7)?1:0)+(hardAt((d+1)%7)?1:0);
        return adj(a)-adj(z) || a-z;
      });
      const d = opts[0]; week[d]=h; free.delete(d);
      if(hardAt((d+6)%7)||hardAt((d+1)%7)) c.notes.push(`${DAYS[d]}: iki zorlu gün yan yana geldi. Mümkünse bir gün daha ekle ya da bu seansı hafiflet.`);
    }
    [...free].sort((a,z)=>a-z).forEach((d,i)=>{ if(easies[i]) week[d]=easies[i]; });
    if(b.prepare) b.prepare(c, week.filter(Boolean));
  }

  // Seansları oluştur + hareket düzeyinde kontroller
  const out = week.map((inst,d)=>{
    if(!inst) return {d, rest:true};
    const s = b.sessions[inst.sid];
    const r = s.build(c, inst);
    const seen = new Set();
    r.ex = (r.ex||[]).map(row=>checkExercise(row, p, inj, flags)).filter(Boolean).filter(x=>{ if(seen.has(x.id)) return false; seen.add(x.id); return true; });
    if(s.cat==='plyo') fitContacts(r, c.contacts);
    const rms = oneRMs(p);
    r.ex.forEach(x=>{ const l=loadFor(x,p,rms); if(l){ x.load=l.txt; x.loadEst=l.est; } else if(p.equip==='none' || !(LOADMAP[p.equip]||{})[x.id]) x.load = null; });
    r.lines = (r.lines||[]).filter(Boolean);
    return {d, sid:inst.sid, name:s.name, kind:s.kind, cat:s.cat, ...r};
  });
  if(flags.landingRisk) c.notes.push('3D iniş testinde dizin içe kaçtığı görüldü: yüksek etkili sıçramalar iniş drilleriyle değiştirildi. Tekrar test ettiğinde kilit açılır.');
  if(out.some(s=>(s.ex||[]).some(x=>x.swapped && x.swapped.startsWith('seviye')))) c.notes.push('Başlangıç seviyesi: yüksek etkili sıçramalar yerine iniş mekaniği drilleri.');
  if(inj.size) c.notes.push('Ağrı bildirdiğin bölgeler için yüksek yüklü hareketler değiştirildi. Ağrı 2 haftadan uzun sürüyorsa ya da artıyorsa fizyoterapiste görün.');
  return {branch:b, c, week:out, notes:[...new Set(c.notes)]};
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
    if(w>0 && r>0 && r<=15) out[k]={rm:w*(1+r/30), est:false};
    else out[k]={rm:bw*BW_RATIO[sx][k][L], est:true};
  }
  return out;
}
/* hareket → [baz kaldırış, oran, birim]; birim: 'bar' (toplam), 'db' (el başı dambıl), 'db1' (tek dambıl) */
const LOADMAP = {
  gym:{squat:['squat',1,'bar'],trapdl:['dl',1,'bar'],rdl:['dl',0.7,'bar'],split:['squat',0.2,'db'],stepup:['squat',0.15,'db'],hipthrust:['dl',0.9,'bar'],
       push:['bench',1,'bar'],ohp:['bench',0.62,'bar'],row:['row',1,'bar'],pullup:['row',0.9,'mach'],calf:['squat',0.2,'db1']},
  home:{squat:['squat',0.45,'db1'],trapdl:['dl',0.4,'db1'],rdl:['dl',0.3,'db'],split:['squat',0.2,'db'],stepup:['squat',0.15,'db'],hipthrust:['squat',0.4,'db1'],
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
  if(r.zone==='ill') return {sess:{...sess, name:'Antrenman yok — dinlen', kind:'rest', lines:['Hastalık belirtisi varken antrenman yapma.','Belirtiler geçtikten sonra 1–2 gün hafif aktiviteyle başla.','Ateş, göğüs ağrısı veya nefes darlığı varsa doktora başvur.'], ex:[]}, msg:'Plan iptal edildi'};
  if(r.zone==='green') return {sess, msg:null};
  if(r.zone==='amber'){
    if(sess.kind==='easy') return {sess, msg:null};
    return {sess:{...sess, lines:['Bugün hacmi yaklaşık %30 azalt; efor RPE 7’yi geçmesin. Ağırlıkları yaklaşık %10 hafiflet, intervallerde tekrar sayısını azalt, sıçrama temaslarını %40 düşür.', ...sess.lines],
      ex:(sess.ex||[]).map(x=>({...x, sets: typeof x.sets==='number'? Math.max(1,x.sets-1) : x.sets}))}, msg:'Hafifletildi'};
  }
  if(sess.kind==='easy') return {sess:{...sess, lines:['Süreyi yaklaşık %30 kısalt, çok rahat tempoda kal.', ...sess.lines]}, msg:'Kısaltıldı'};
  return {sess:{...sess, orig:sess.name, name:'Toparlanma günü', kind:'easy', rpe:'2–3',
    lines:[`Planlanan “${sess.name}” seansını, hazırlık skoru yükseldiğinde bu haftanın boş bir gününe kaydır (zorlu günleri yan yana koyma).`,'20–30 dk çok hafif yürüyüş ya da bisiklet (Zone 1–2).','10 dk mobilite.'],
    ex:[{id:'tspine',name:EX.tspine.n.all,sets:2,reps:'8/yön'},{id:'couch',name:EX.couch.n.all,sets:2,reps:'45 sn/taraf'},{id:'catcow',name:EX.catcow.n.all,sets:2,reps:'8'}]}, msg:'Toparlanmaya çevrildi'};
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
