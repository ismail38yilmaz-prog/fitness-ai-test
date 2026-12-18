/* FormCoach — canlı antrenman: Bluetooth nabız (standart Heart Rate Service) + seans kaydı
   Saatler (Garmin "Nabzı yayınla", Polar, Coros...) ve göğüs bantları standart BLE nabız servisini yayınlar.
   Web Bluetooth: Android ve bilgisayarda Chrome/Edge. iPhone Safari desteklemez. */
const HR = {
  device:null, char:null, bpm:null, rr:[], last:0, listeners:new Set(), status:'idle', name:'',
  supported(){ return !!(navigator.bluetooth && navigator.bluetooth.requestDevice); },
  on(fn){ this.listeners.add(fn); return ()=>this.listeners.delete(fn); },
  emit(){ this.listeners.forEach(f=>{ try{ f(this); }catch(e){} }); },
  async connect(){
    if(!this.supported()) throw new Error('Bu tarayıcı Bluetooth desteklemiyor. Android ya da bilgisayarda Chrome kullan.');
    this.status='connecting'; this.emit();
    try{
      this.device = await navigator.bluetooth.requestDevice({filters:[{services:['heart_rate']}, ...['Forerunner','Garmin','fenix','Fenix','epix','Venu','vivoactive','Instinct','Enduro','Polar','Wahoo','TICKR','COROS','Suunto','HRM'].map(n=>({namePrefix:n}))], optionalServices:['heart_rate']});
      this.name = this.device.name || 'Nabız sensörü';
      try{ localStorage.setItem('fc.bleName', this.name); }catch(e){}
      this.device.addEventListener('gattserverdisconnected', ()=>this.onDisconnect());
      await this.attach();
    }catch(e){ this.status='idle'; this.emit(); throw e; }
  },
  async attach(){
    const server = await this.device.gatt.connect();
    const svc = await server.getPrimaryService('heart_rate');
    this.char = await svc.getCharacteristic('heart_rate_measurement');
    this.char.addEventListener('characteristicvaluechanged', e=>this.parse(e.target.value));
    await this.char.startNotifications();
    this.status='connected'; this.emit();
  },
  /* Heart Rate Measurement (0x2A37): bayrak bit0 = 16-bit nabız, bit3 = enerji alanı, bit4 = RR aralıkları (1/1024 sn) */
  parse(dv){
    const f = dv.getUint8(0); let i = 1;
    const bpm = (f & 1) ? dv.getUint16(i, true) : dv.getUint8(i); i += (f & 1) ? 2 : 1;
    if(f & 8) i += 2;
    const rr = [];
    if(f & 16) for(; i + 1 < dv.byteLength; i += 2) rr.push(dv.getUint16(i, true) * 1000 / 1024);
    this.bpm = bpm || null; this.last = Date.now();
    if(rr.length){ this.rr.push(...rr); if(this.rr.length > 2000) this.rr.splice(0, this.rr.length - 2000); }
    Session.sample(this.bpm, rr);
    this.emit();
  },
  async onDisconnect(){
    this.status='reconnecting'; this.emit();
    for(let k=0;k<3;k++){
      await new Promise(r=>setTimeout(r, 1500*(k+1)));
      try{ await this.attach(); return; }catch(e){}
    }
    this.status='idle'; this.bpm=null; this.emit();
  },
  /* Daha önce izin verilmiş cihaza dokunmadan yeniden bağlanmayı dener (Chrome destekliyorsa) */
  async autoReconnect(){
    if(!this.supported() || !navigator.bluetooth.getDevices || this.status!=='idle') return false;
    let name=null; try{ name=localStorage.getItem('fc.bleName'); }catch(e){}
    if(!name) return false;
    try{
      const devs = await navigator.bluetooth.getDevices();
      const dev = devs.find(d=>d.name===name) || devs[0]; if(!dev) return false;
      this.device=dev; this.name=dev.name||name; this.status='connecting'; this.emit();
      dev.addEventListener('gattserverdisconnected', ()=>this.onDisconnect());
      if(dev.watchAdvertisements){ try{ await dev.watchAdvertisements(); await new Promise(r=>setTimeout(r,1500)); }catch(e){} }
      await this.attach(); return true;
    }catch(e){ this.status='idle'; this.device=null; this.emit(); return false; }
  },
  disconnect(){ try{ this.device && this.device.gatt.disconnect(); }catch(e){} this.device=null; this.status='idle'; this.bpm=null; this.emit(); }
};

/* RMSSD: art arda RR farklarının karelerinin ortalamasının kökü. Hatalı atımlar ayıklanır. */
function rmssd(rr){
  const c = rr.filter(x=>x>300 && x<2000);
  const ok = c.filter((x,i)=> i===0 || Math.abs(x-c[i-1]) < 0.2*c[i-1]);
  if(ok.length < 30) return null;
  let s=0,n=0; for(let i=1;i<ok.length;i++){ const d=ok[i]-ok[i-1]; s+=d*d; n++; }
  return {rmssd: Math.sqrt(s/n), hr: 60000/(ok.reduce((a,b)=>a+b,0)/ok.length), beats: ok.length, rejected: c.length-ok.length};
}

/* Seans kaydı: sayfa yenilense de kaldığı yerden devam eder */
const Session = {
  s: Store.get('activeSession', null), tick:null, wake:null,
  active(){ return !!this.s; },
  elapsed(){ if(!this.s) return 0; const now = this.s.pausedAt || Date.now(); return Math.max(0, now - this.s.start - this.s.paused); },
  start(name){
    this.s = {name, start:Date.now(), paused:0, pausedAt:null, hrSum:0, hrN:0, hrMax:0, zoneMs:[0,0,0,0,0,0], trimp:0, lastT:Date.now()};
    this.save(); this.keepAwake(); this.loop();
  },
  pause(){ if(!this.s || this.s.pausedAt) return; this.s.pausedAt=Date.now(); this.save(); },
  resume(){ if(!this.s || !this.s.pausedAt) return; this.s.paused += Date.now()-this.s.pausedAt; this.s.pausedAt=null; this.s.lastT=Date.now(); this.save(); this.keepAwake(); },
  zoneOf(bpm){ const max = (typeof hrMaxOf==='function') ? hrMaxOf() : 190; const p = bpm/max; return p<0.5?0: p<0.6?1: p<0.7?2: p<0.8?3: p<0.9?4:5; },
  sample(bpm){
    if(!this.s || this.s.pausedAt || !bpm) return;
    const now=Date.now(), dt=Math.min(5000, now-this.s.lastT); this.s.lastT=now;
    this.s.hrSum += bpm; this.s.hrN++; this.s.hrMax=Math.max(this.s.hrMax,bpm);
    const z=this.zoneOf(bpm); this.s.zoneMs[z]+=dt;
    this.s.trimp += (dt/60000) * z;   // Edwards TRIMP: bölgedeki dakika × bölge katsayısı (1–5)
    if(this.s.hrN % 10 === 0) this.save();
  },
  finish(rpe){
    if(!this.s) return null;
    const min = Math.round(this.elapsed()/60000);
    const rec = {date: localISO(new Date(this.s.start)), start: new Date(this.s.start).toISOString(), name: this.s.name, minutes: min,
      rpe, load: rpe!=null ? rpe*min : null, avgHr: this.s.hrN ? Math.round(this.s.hrSum/this.s.hrN) : null, maxHr: this.s.hrMax || null,
      trimp: this.s.hrN ? Math.round(this.s.trimp) : null, zones: this.s.zoneMs.slice(1).map(ms=>Math.round(ms/60000))};
    const list = Store.get('sessions', []); list.unshift(rec); Store.set('sessions', list.slice(0, 1000));
    this.discard();
    return rec;
  },
  discard(){ this.s=null; Store.del('activeSession'); clearInterval(this.tick); this.tick=null; try{ this.wake && this.wake.release(); }catch(e){} this.wake=null; },
  save(){ Store.set('activeSession', this.s, true); },
  loop(){ clearInterval(this.tick); this.tick=setInterval(()=>{ if(typeof onSessionTick==='function') onSessionTick(); }, 1000); },
  async keepAwake(){ try{ if('wakeLock' in navigator) this.wake = await navigator.wakeLock.request('screen'); }catch(e){} }
};
if(Session.s) Session.loop();
document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='visible' && Session.s && !Session.s.pausedAt) Session.keepAwake(); });

/* Dışa aktarılan antrenman dosyası (.tcx / .gpx): kullanıcının kendi dosyası, cihazda okunur */
function parseWorkoutFile(text, fname){
  const xml = new DOMParser().parseFromString(text, 'application/xml');
  if(xml.querySelector('parsererror')) throw new Error('Dosya okunamadı. TCX veya GPX olduğundan emin ol.');
  const pts = []; let dist = null;
  const byTag = (el, name) => [...el.getElementsByTagNameNS('*', name)];
  const isTcx = /\.tcx$/i.test(fname) || byTag(xml,'TrainingCenterDatabase').length;
  if(isTcx){
    byTag(xml,'Trackpoint').forEach(tp=>{
      const t = byTag(tp,'Time')[0], hr = byTag(tp,'HeartRateBpm')[0], d = byTag(tp,'DistanceMeters')[0];
      pts.push({t: t ? Date.parse(t.textContent) : null, hr: hr ? +((byTag(hr,'Value')[0]||hr).textContent) : null});
      if(d) dist = +d.textContent;
    });
    if(dist==null){ const laps = byTag(xml,'Lap').map(l=>+((l.getElementsByTagNameNS('*','DistanceMeters')[0]||{}).textContent||0)); if(laps.length) dist = laps.reduce((a,b)=>a+b,0); }
  } else {
    let prev=null; dist=0;
    byTag(xml,'trkpt').forEach(tp=>{
      const t = byTag(tp,'time')[0], hr = byTag(tp,'hr')[0];
      const lat=+tp.getAttribute('lat'), lon=+tp.getAttribute('lon');
      if(prev && isFinite(lat) && isFinite(lon)){ const R=6371000, toR=Math.PI/180, dLa=(lat-prev[0])*toR, dLo=(lon-prev[1])*toR;
        const h=Math.sin(dLa/2)**2+Math.cos(prev[0]*toR)*Math.cos(lat*toR)*Math.sin(dLo/2)**2; dist += 2*R*Math.asin(Math.sqrt(h)); }
      if(isFinite(lat) && isFinite(lon)) prev=[lat,lon];
      pts.push({t: t ? Date.parse(t.textContent) : null, hr: hr ? +hr.textContent : null});
    });
  }
  const timed = pts.filter(p=>p.t);
  if(timed.length < 2) throw new Error('Dosyada zaman bilgisi bulunamadı.');
  const start = timed[0].t, end = timed[timed.length-1].t;
  const hrs = timed.filter(p=>p.hr>30 && p.hr<230);
  const max = (typeof hrMaxOf==='function') ? hrMaxOf() : 190;
  const zoneMs=[0,0,0,0,0,0]; let trimp=0;
  for(let i=1;i<timed.length;i++){ const p=timed[i]; if(!(p.hr>30)) continue; const dt=Math.min(30000, p.t-timed[i-1].t); const pct=p.hr/max; const z=pct<0.5?0:pct<0.6?1:pct<0.7?2:pct<0.8?3:pct<0.9?4:5; zoneMs[z]+=dt; trimp+=(dt/60000)*z; }
  return { start:new Date(start), minutes: Math.round((end-start)/60000), distKm: dist ? Math.round(dist/100)/10 : null,
    avgHr: hrs.length ? Math.round(hrs.reduce((a,p)=>a+p.hr,0)/hrs.length) : null, maxHr: hrs.length ? Math.max(...hrs.map(p=>p.hr)) : null,
    trimp: hrs.length ? Math.round(trimp) : null, zones: zoneMs.slice(1).map(ms=>Math.round(ms/60000)) };
}
