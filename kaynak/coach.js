/* ===== FormCoach canlı sesli koç =====
   Kamera + poz tahmini → tekrar sayma, anlık form komutları (sesli), set sonu ağırlık önerisi.
   Not: tek kamerayla bel/sırt yuvarlanması kesin ölçülemez; dolaylı işaretler kullanılır. */

const NUM_TR = ['sıfır','Bir','İki','Üç','Dört','Beş','Altı','Yedi','Sekiz','Dokuz','On','On bir','On iki','On üç','On dört','On beş','On altı','On yedi','On sekiz','On dokuz','Yirmi'];
const vhash = t => { t=String(t).trim(); let h=5381; for(let i=0;i<t.length;i++) h=((h<<5)+h+t.charCodeAt(i))>>>0; return 'v'+h.toString(36); };
/* Koç sesi: kayıtlı ses klibi varsa onu çalar (uygulamayla gelen ya da kullanıcının kaydettiği), yoksa cihazın konuşma sesini kullanır.
   say() bir metin ya da parça dizisi alır; parçalar sırayla çalınır. Sayılar ("5") "Beş" klibiyle eşlenir. */
const Voice = {
  on: true, voice: null, busyUntil: 0, last: {}, curPrio: 0, clips: {}, useClips: true, audio: null, q: [], qId: 0, rate: 1.0,
  init(){
    try{ const st=JSON.parse(localStorage.getItem('fc.voicePref')||'{}'); if(st.useClips===false) this.useClips=false; if(st.rate) this.rate=+st.rate; this.prefName=st.name||''; }catch(e){}
    if('speechSynthesis' in window){
      const pick = () => { const vs = speechSynthesis.getVoices().filter(v=>/^tr/i.test(v.lang)); this.voices=vs;
        const score = v => (this.prefName && v.name===this.prefName ? 100 : 0) + (/enhanced|premium|gelişmiş|yüksek|neural|natural/i.test(v.name)?20:0) + (/yelda/i.test(v.name)?8:0) + (/google/i.test(v.name)?6:0) + (v.localService?1:0);
        this.voice = vs.slice().sort((a,b)=>score(b)-score(a))[0] || null; };
      pick(); speechSynthesis.onvoiceschanged = pick;
    }
    if(!this.audio && typeof Audio!=='undefined'){ this.audio=new Audio(); this.audio.preload='auto'; }
    if(!this._loaded){ this._loaded=true; this.loadClips(); }
  },
  async loadClips(){
    try{ const r=await fetch('voice/manifest.json',{cache:'no-cache'}); if(r.ok){ const m=await r.json(); Object.entries(m).forEach(([id,f])=>{ if(!this.clips[id]) this.clips[id]='voice/'+f; }); } }catch(e){}
    try{ const all=await VoiceDB.all(); all.forEach(c=>{ this.clips[c.id]=URL.createObjectURL(c.blob); }); }catch(e){}
  },
  clipFor(part){ const t=String(part).trim(); const n=/^\d+$/.test(t)?+t:null; const txt = n!=null && n<=20 ? NUM_TR[n] : t; return this.useClips ? (this.clips[vhash(txt)]||null) : null; },
  supported(){ return 'speechSynthesis' in window || !!this.audio; },
  unlock(){ this.init(); try{ if('speechSynthesis' in window){ const u=new SpeechSynthesisUtterance(' '); u.volume=0; speechSynthesis.speak(u); } }catch(e){}
    try{ if(this.audio){ this.audio.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='; const p=this.audio.play(); p&&p.catch(()=>{}); } }catch(e){} },
  say(text, {key, prio=1, cool=6000}={}){
    const parts=(Array.isArray(text)?text:[text]).filter(x=>x!=null&&String(x).trim()); if(!this.on || !parts.length) return false;
    key = key || parts.join(' ');
    const now=Date.now();
    if(this.last[key] && now-this.last[key] < cool) return false;
    const speaking = now < this.busyUntil;
    if(speaking && prio <= this.curPrio) return false;
    this.stop();
    this.last[key]=now; this.curPrio=prio;
    const id=++this.qId, total=parts.join(' ').length;
    this.busyUntil = now + 450 + total*70;
    const next = i => { if(id!==this.qId || i>=parts.length){ if(id===this.qId) this.busyUntil=Date.now()+150; return; }
      const p=parts[i], url=this.clipFor(p);
      if(url && this.audio){ this.audio.onended=()=>next(i+1); this.audio.onerror=()=>{ this.tts(p,()=>next(i+1)); }; this.audio.src=url; const pr=this.audio.play(); pr&&pr.catch(()=>this.tts(p,()=>next(i+1))); }
      else this.tts(p,()=>next(i+1));
    };
    next(0); return true;
  },
  tts(text, done){
    if(!('speechSynthesis' in window)){ done&&done(); return; }
    const t=String(text).trim(), n=/^\d+$/.test(t)?+t:null;
    const u=new SpeechSynthesisUtterance(n!=null&&n<=20?NUM_TR[n]:t); u.lang='tr-TR'; if(this.voice) u.voice=this.voice; u.rate=this.rate; u.pitch=1;
    let fired=false; const fin=()=>{ if(!fired){ fired=true; done&&done(); } }; u.onend=fin; u.onerror=fin; setTimeout(fin, 900+t.length*110);
    speechSynthesis.speak(u);
  },
  stop(){ this.qId++; try{ speechSynthesis.cancel(); }catch(e){} try{ if(this.audio){ this.audio.onended=null; this.audio.pause(); } }catch(e){} this.busyUntil=0; },
  savePref(o){ try{ const st=JSON.parse(localStorage.getItem('fc.voicePref')||'{}'); localStorage.setItem('fc.voicePref', JSON.stringify({...st,...o})); }catch(e){} }
};
/* Kullanıcının kendi kaydettiği klipler (cihazda, IndexedDB) */
const VoiceDB = {
  db(){ return this._db || (this._db = new Promise((res,rej)=>{ const r=indexedDB.open('fcvoice',1); r.onupgradeneeded=()=>r.result.createObjectStore('clips',{keyPath:'id'}); r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error); })); },
  async tx(mode, fn){ const db=await this.db(); return new Promise((res,rej)=>{ const t=db.transaction('clips',mode), st=t.objectStore('clips'); const r=fn(st); t.oncomplete=()=>res(r&&r.result); t.onerror=()=>rej(t.error); }); },
  put(c){ return this.tx('readwrite', st=>st.put(c)); },
  del(id){ return this.tx('readwrite', st=>st.delete(id)); },
  all(){ return this.tx('readonly', st=>st.getAll()); }
};
/* Kaydedilecek sabit koç cümleleri (sayılar + uyarılar + set özeti parçaları) */
const VOICE_PHRASES = [
  ['Sayılar', NUM_TR.slice(1)],
  ['Başlangıç', ['Kamera açılıyor. Telefonu karşına yerleştir.','Seni görüyorum. Hazır olduğunda başla.','Tüm vücudun kadrajda olsun.','Tüm vücudun kadrajda olsun. Biraz geri çekil.','Seni uzaktan görüyorum, ince ayrıntıları ölçemem. Mümkünse telefonu biraz yaklaştır.','Yeni set. Hazır olduğunda başla.','Squat algıladım.','Deadlift algıladım.','Bench press algıladım.','Barbell row algıladım.','Hazır olduğunda başla.']],
  ['Squat', ['Biraz daha derine in. Kalçan diz hizasına gelsin.','Dizlerini dışarı it.','Göğsünü kaldır, sırtını dik tut.','Topuklarını yere bas.']],
  ['Deadlift', ['Barı bacaklarına yakın tut.','Sırtını düz tut, göğsünü öne çıkar.','Kalçan önden kalkıyor. Göğsünü ve kalçanı birlikte kaldır.','Üstte kalçanı tam kilitle, kalçanı sık.','Tutuşu biraz aç, omuz genişliğinde tut.','Tutuşu biraz daralt.']],
  ['Bench press', ['Barı göğsüne kadar indir.','Dirseklerini biraz içeri al, gövdeyle kırk beş altmış derece olsun.','Bileklerini dirseklerinin tam üstünde tut.','Kalçanı sehpada tut.','Kontrollü indir, göğüste sektirme.','Üstte kollarını tam kilitle.']],
  ['Barbell row', ['Gövdeni sallama, sadece kollarınla çek.','Gövdeni biraz daha öne eğ.','Gövdeni yere paralel tut.','Barı karnına kadar çek, kürek kemiklerini sık.','Barı kontrollü indir.','Pendlay row: her tekrarda barı yere bırakıp patlayıcı çek.']],
  ['Övgü ve set sonu', ['Güzel, temiz tekrar.','Güzel, böyle devam.','Set bitti.','tekrar.','Formun çok iyi.','Formun iyi.','Formun kabul edilebilir.','Formunu biraz geliştirmeliyiz.',
    'Formun son tekrarlarda belirgin düştü. Bu ağırlık bugün için ağır; sonraki sette yüzde beş ile on azalt.','Form puanın yüksek ve tempon sabit. Sonraki sette ağırlığı biraz artırabilirsin.','Son tekrarlar yavaşladı; sete yakın bitirdin. Ağırlığı aynı tut.','Ağırlık uygun. Küçük ayrıntıları oturtunca artırırız.','Önce formu oturtalım: aynı ağırlıkla ya da biraz hafifleterek devam et.']]
];

const COACH_EX = {
  squat:   {name:'Squat', views:{front:'Önden', side:'Yandan'}, how:{front:'Telefonu 2–3 m önüne, kalça yüksekliğine koy. Baştan ayağa görün.', side:'Telefonu 2–3 m yanına, kalça yüksekliğine koy. Baştan ayağa görün.'}},
  bench:   {name:'Bench press', views:{side:'Yandan'}, how:{side:'Telefonu sehpanın yanına, 1,5–2 m uzağa, sehpa yüksekliğine koy. Baştan kalçaya kadar gövden, kolların ve bar görünsün.'}},
  row:     {name:'Barbell row', views:{side:'Yandan'}, how:{side:'Telefonu 2–3 m yanına, kalça yüksekliğine koy (dikey). Baştan ayağa, kolların ve bar görünsün. Gövde 45° civarı eğik: barbell row; yere paralel ve bar her tekrarda yerden: Pendlay row (otomatik anlarım).'}},
  deadlift:{name:'Deadlift', views:{side:'Yandan', front:'Önden'}, how:{side:'Telefonu 2–3 m uzağa, tam yan yerine öne doğru hafif çapraz (yaklaşık 30–45°) ve diz-kalça arası yüksekliğe koy: plakalar kol ve dizini kapatmasın. Tüm vücudun ve bar görünsün.', front:'Telefonu 2–3 m önüne koy. Tutuş genişliği ve dizler önden kontrol edilir.'}}
};

/* Saf hesap motoru: tarayıcıya bağlı değil, test edilebilir. */
function makeCoach(ex, view){
  const E = {ex, view, state:'wait', reps:0, log:[], visT:0, seen:false, cur:null, ema:{}, base:null, topMax:0, lastMoveT:0, events:[]};
  const sm = (k, v, a=0.45) => { if(v==null || !isFinite(v)) return E.ema[k] ?? null; E.ema[k] = E.ema[k]==null ? v : E.ema[k]*(1-a)+v*a; return E.ema[k]; };
  const vis = (lm,i) => (lm[i] && (lm[i].visibility ?? 1)) > 0.5;
  const FINE = ['swing','upright','rom','ecc','fore','depth','flare','bar','trunk','valgus','heel','back','hips','bounce','lock','grip'];
  const ramp = (v, ok, bad) => v==null||!isFinite(v) ? 0 : Math.max(0, Math.min(1, (v-ok)/(bad-ok)));
  // Tekrar puanı: her bileşen 0 (iyi) … 1 (belirgin hata); takip güveni düşükse cezalar yarıya iner (ölçüm belirsiz)
  const scoreRep = (rep, parts) => { const k = (E.conf??1) < 0.65 ? 0.5 : 1; rep.pen={}; let lost=0;
    parts.forEach(([key,pen,w])=>{ rep.pen[key]=+(pen*k).toFixed(2); lost+=w*pen*k; }); rep.score=Math.round(Math.max(0,100-100*lost)); return rep; };
  const emit = (type, text, o={}) => { if(type==='cue' && FINE.includes(o.key) && (E.conf??1) < 0.55) return; if(type==='cue' && E.cur && o.key){ E.cur.said=E.cur.said||{}; if(E.cur.said[o.key]) return; E.cur.said[o.key]=1; } E.events.push({type, text, ...o}); };
  const side = lm => ex==='bench' ? (((lm[11].visibility??1)+(lm[13].visibility??1)+(lm[15].visibility??1)) >= ((lm[12].visibility??1)+(lm[14].visibility??1)+(lm[16].visibility??1)) ? 'L' : 'R') : ((lm[23].visibility??1)+(lm[25].visibility??1)+(lm[27].visibility??1)) >= ((lm[24].visibility??1)+(lm[26].visibility??1)+(lm[28].visibility??1)) ? 'L' : 'R';
  const I = {L:{sh:11,el:13,wr:15,hip:23,knee:25,ank:27,heel:29,toe:31,ear:7}, R:{sh:12,el:14,wr:16,hip:24,knee:26,ank:28,heel:30,toe:32,ear:8}};
  const dist = (a,b) => Math.hypot(a.x-b.x, a.y-b.y);
  const angle = (a,b,c) => { const u={x:a.x-b.x,y:a.y-b.y,z:(a.z||0)-(b.z||0)}, v={x:c.x-b.x,y:c.y-b.y,z:(c.z||0)-(b.z||0)}; const d=u.x*v.x+u.y*v.y+u.z*v.z, n=Math.hypot(u.x,u.y,u.z)*Math.hypot(v.x,v.y,v.z); return n? Math.acos(Math.max(-1,Math.min(1,d/n)))*180/Math.PI : null; };
  const valgus2D = (hip,knee,ank,mid) => { // pozitif = diz orta hatta doğru kaçıyor
    const dev = 180 - angle(hip,knee,ank); const cr=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
    const s1=Math.sign(cr(hip,ank,knee)), s2=Math.sign(cr(hip,ank,mid)); return (s1!==0 && s1===s2) ? dev : -dev; };

  E.update = (lm, wl, W, H, t) => {
    E.events = [];
    if(!lm){ E.visT = E.visT||t; if(t-E.visT>1500) emit('cue','Tüm vücudun kadrajda olsun.',{key:'frame',prio:2,cool:9000}); return E; }
    const need = ex==='bench' ? (vis(lm,11)&&vis(lm,13)&&vis(lm,15) || vis(lm,12)&&vis(lm,14)&&vis(lm,16)) && (vis(lm,23)||vis(lm,24))
                              : [23,24,25,26,27,28].filter(i=>vis(lm,i)).length >= 4 && (vis(lm,11)||vis(lm,12)) && (ex!=='row' || vis(lm,13)||vis(lm,14));
    if(!need){ if(!E.visT) E.visT=t; if(t-E.visT>1500) emit('cue','Tüm vücudun kadrajda olsun. Biraz geri çekil.',{key:'frame',prio:2,cool:9000}); return E; }
    E.visT = 0;
    if(!E.seen){ E.seen=true; emit('cue','Seni görüyorum. Hazır olduğunda başla.',{key:'seen',prio:3,cool:60000}); }
    const P = i => ({x:lm[i].x*W, y:lm[i].y*H}), Wp = i => wl&&wl[i] ? {x:wl[i].x,y:wl[i].y,z:wl[i].z} : P(i);
    const s = I[side(lm)], o = I[side(lm)==='L'?'R':'L'];
    const leg = Math.max(1, dist(P(s.hip),P(s.ank)));
    const mid = {x:(P(23).x+P(24).x)/2, y:(P(23).y+P(24).y)/2};
    // Takip güveni: vücudun karedeki büyüklüğü ve ilgili eklemlerin görünürlüğü
    { const tor = dist(P(s.sh), P(s.hip))/H, js = ex==='bench' ? [s.sh,s.el,s.wr,s.hip] : [s.sh,s.hip,s.knee,s.ank];
      const v = js.reduce((a,i)=>a+(lm[i].visibility??1),0)/js.length, size = Math.max(0, Math.min(1, (tor-0.07)/0.11));
      const cf = Math.min(size, Math.max(0,(v-0.5)/0.45), 1); E.conf = E.conf==null ? cf : E.conf*0.95 + cf*0.05;
      if(E.reps<2 && E.conf<0.55 && !E.farSaid && (E.farN=(E.farN||0)+1)>20){ E.farSaid=true; emit('cue','Seni uzaktan görüyorum, ince ayrıntıları ölçemem. Mümkünse telefonu biraz yaklaştır.',{key:'far',prio:2,cool:90000}); } }
    const shM = {x:(P(11).x+P(12).x)/2, y:(P(11).y+P(12).y)/2};
    const flex = sm('flex', ['L','R'].map(k=>{ const q=I[k]; return vis(lm,q.knee)&&vis(lm,q.ank) ? 180-angle(Wp(q.hip),Wp(q.knee),Wp(q.ank)) : null; }).filter(v=>v!=null).reduce((a,v,_,arr)=>a+v/arr.length,0) || null);
    const hipAng = sm('hip', angle(Wp(s.sh),Wp(s.hip),Wp(s.knee)));
    const trunk = sm('trunk', Math.abs(Math.atan2(shM.x-mid.x, mid.y-shM.y))*180/Math.PI);
    const depth = sm('depth', (P(s.hip).y - P(s.knee).y) / Math.max(1, dist(P(s.hip),P(s.knee))*1.0));
    const valg = view==='front' ? sm('valg', Math.max(...['L','R'].map(k=>{ const q=I[k]; return vis(lm,q.knee)? valgus2D(P(q.hip),P(q.knee),P(q.ank),mid) : -99; }))) : null;
    const heelUp = view==='side' && vis(lm,s.heel) ? sm('heel', (P(s.toe).y - P(s.heel).y)/leg) : null;  // topuk yükselince heel.y küçülür
    if(!E.base && (ex==='squat' ? flex!=null && flex<25 : hipAng!=null && hipAng>160)){ E.base = {heel:heelUp, t}; }

    if(ex==='bench'){ bench(t, {P, Wp, s, lm}); return E; }
    if(ex==='row'){ row(t, {P, Wp, s, lm, leg}); return E; }
    if(ex==='squat') squat(t, {flex, trunk, depth, valg, heelUp});
    else deadlift(t, {hipAng, flex, trunk, P, s, leg, lm, wl});
    return E;
  };

  function squat(t, m){
    const {flex} = m; if(flex==null) return;
    if(E.state==='wait' || E.state==='up'){
      if(E.state==='wait') E.state='up';
      if(flex>45){ E.state='down'; E.cur={t0:t, maxFlex:flex, maxDepth:m.depth??-9, valg:-99, trunk:0, heel:0, tBottom:null}; }
      return;
    }
    const c = E.cur;
    if(flex>c.maxFlex){ c.maxFlex=flex; c.tBottom=t; }
    if(m.depth!=null) c.maxDepth=Math.max(c.maxDepth, m.depth);
    if(m.valg!=null) c.valg=Math.max(c.valg, m.valg);
    if(m.trunk!=null && view==='side') c.trunk=Math.max(c.trunk, m.trunk);
    const heelLift = m.heelUp!=null && E.base && E.base.heel!=null ? (m.heelUp - E.base.heel) : 0;
    c.heel=Math.max(c.heel, heelLift);
    // anlık komutlar
    if(view==='front' && m.valg>12) emit('cue','Dizlerini dışarı it.',{key:'valgus',prio:2,cool:5000});
    if(view==='side' && m.trunk>50 && flex>60) emit('cue','Göğsünü kaldır, sırtını dik tut.',{key:'trunk',prio:2,cool:5000});
    if(heelLift>0.045 && flex>50) emit('cue','Topuklarını yere bas.',{key:'heel',prio:2,cool:6000});
    if(flex<30){
      if(c.maxFlex<60){ E.state='up'; E.cur=null; return; } // yarım hareket, sayma
      const deepOk = c.maxDepth > -0.12 || c.maxFlex >= 105;
      const rep = scoreRep({n:++E.reps, conc:(t-(c.tBottom||c.t0))/1000, deepOk, valgus:c.valg>12, trunk:c.trunk>50, heel:c.heel>0.045},
        [['depth', c.maxDepth>-0.12 ? 0 : ramp(105-c.maxFlex,0,25), .3], ['valgus', view==='front'?ramp(c.valg,8,18):0, .25], ['trunk', view==='side'?ramp(c.trunk,45,62):0, .25], ['heel', ramp(c.heel,0.03,0.07), .2]]);
      E.log.push(rep); E.state='up'; E.cur=null; E.lastMoveT=t;
      emit('rep', String(rep.n), {prio:1, score:rep.score});
      if(!deepOk) emit('cue','Biraz daha derine in. Kalçan diz hizasına gelsin.',{key:'depth',prio:2,cool:4000});
      else if(!rep.valgus && !rep.trunk && !rep.heel && rep.n%3===0) emit('cue','Güzel, böyle devam.',{key:'good',prio:1,cool:9000});
    }
  }

  /* Bench press (yandan): dirsek açısıyla tekrar; derinlik, dirsek açılması (3D gövde–üst kol açısı),
     önkol dikliği (bilek dirseğin üstünde mi), kalça kalkması, göğüste sektirme, üstte kilit. */
  function bench(t, m){
    const {P, Wp, s} = m;
    const elb = sm('elb', angle(Wp(s.sh),Wp(s.el),Wp(s.wr))); if(elb==null) return;
    const sh=P(s.sh), hip=P(s.hip), el=P(s.el), wr=P(s.wr), tor=Math.max(1, dist(sh,hip));
    if(E.state==='wait' || E.state==='up'){
      if(E.state==='wait') E.state='up';
      E.topMax = Math.max(E.topMax||0, elb);
      E.hipB = E.hipB==null ? hip.y : E.hipB*0.9 + hip.y*0.1;     // sehpadaki kalça yüksekliği
      if(elb > E.topMax-6) E.descT = t;                             // inişin başladığı an
      if(elb<125){
        if(E.reps>0 && E.topMax<155) emit('cue','Üstte kollarını tam kilitle.',{key:'lock',prio:2,cool:8000});
        E.state='down'; E.cur={t0:E.descT||t, minElb:elb, tBottom:t, flare:0, fore:0, hips:false};
      }
      return;
    }
    const c=E.cur;
    if(elb<c.minElb){ c.minElb=elb; c.tBottom=t; }
    if(elb<c.minElb+8 && elb<105){   // dip noktası civarı
      const fl = angle(Wp(s.hip), Wp(s.sh), Wp(s.el));
      if(fl!=null) c.flare=Math.max(c.flare, fl);
      const fo = Math.atan2(Math.abs(wr.x-el.x), Math.max(1,Math.abs(wr.y-el.y)))*180/Math.PI;
      c.fore=Math.max(c.fore, fo);
      if(fl>88) emit('cue','Dirseklerini biraz içeri al, gövdeyle kırk beş altmış derece olsun.',{key:'flare',prio:2,cool:7000});
      if(fo>36) emit('cue','Bileklerini dirseklerinin tam üstünde tut.',{key:'fore',prio:2,cool:7000});
    }
    if(E.hipB!=null && (E.hipB-hip.y)/tor > 0.08 && !c.hips){ c.hips=true; emit('cue','Kalçanı sehpada tut.',{key:'hips',prio:2,cool:7000}); }
    if(elb>150){
      if(c.minElb>118){ E.state='up'; E.cur=null; return; }   // yarım hareket/titreme
      const desc=c.tBottom-c.t0;
      const rep=scoreRep({n:++E.reps, conc:(t-c.tBottom)/1000, deepOk:c.minElb<=110, flare:c.flare>88, fore:c.fore>36, hips:c.hips, bounce:desc<400},
        [['depth', ramp(c.minElb,100,125), .3], ['flare', ramp(c.flare,80,100), .2], ['fore', ramp(c.fore,25,45), .2], ['hips', c.hips?1:0, .15], ['bounce', ramp(450-desc,0,250), .15]]);
      E.log.push(rep); E.state='up'; E.cur=null; E.topMax=elb; E.lastMoveT=t;
      emit('rep', String(rep.n), {prio:1, score:rep.score});
      if(!rep.deepOk) emit('cue','Barı göğsüne kadar indir.',{key:'depth',prio:2,cool:6000});
      else if(rep.bounce) emit('cue','Kontrollü indir, göğüste sektirme.',{key:'bounce',prio:2,cool:8000});
      else if(!rep.flare && !rep.fore && !rep.hips && rep.n%3===0) emit('cue','Güzel, temiz tekrar.',{key:'good',prio:1,cool:9000});
    }
  }

  /* Barbell / Pendlay row (yandan). Tekrar: dirsek açısı. Gövde açısı yataydan (3D), tekrar içi gövde salınımı,
     barın karna gelmesi (bilek–gövde çizgisi mesafesi), kontrolsüz iniş. Gövde ~yere paralel ve bar yere iniyorsa Pendlay. */
  function row(t, m){
    const {P, Wp, s, leg} = m;
    const elb = sm('elb', angle(Wp(s.sh),Wp(s.el),Wp(s.wr))); if(elb==null) return;
    const a=Wp(s.hip), b=Wp(s.sh), dy=Math.abs((b.y-a.y)), dh=Math.hypot(b.x-a.x,(b.z||0)-(a.z||0));
    const tor = sm('tor', Math.atan2(dy, Math.max(1e-6,dh))*180/Math.PI);       // gövde, yataydan derece
    const sh=P(s.sh), hip=P(s.hip), wr=P(s.wr), ank=P(s.ank);
    const torLen=Math.max(1, dist(sh,hip));
    const dLine = (()=>{ const vx=hip.x-sh.x, vy=hip.y-sh.y, L=Math.hypot(vx,vy)||1; return Math.abs((wr.x-sh.x)*vy-(wr.y-sh.y)*vx)/L/torLen; })(); // bilek–gövde çizgisi
    const floor = (ank.y - wr.y)/leg < 0.25;                                     // bar yere yakın
    if(E.state==='wait' || E.state==='up'){
      if(E.state==='wait') E.state='up';
      E.rowTop = E.rowTop==null ? elb : Math.max(E.rowTop*0.98, elb);
      if(elb>150) E.torUp = tor;   // kollar uzanmışken başlangıç gövde açısı
      if(E.pendlay==null && E.reps===0) E.pendlay=null;
      if(elb<140){ E.state='down'; E.cur={t0:t, minElb:elb, tTop:t, torMin:tor, torMax:tor, torStart:E.torUp??tor, dMin:dLine, floorStart:floor}; }
      return;
    }
    const c=E.cur;
    c.torMin=Math.min(c.torMin,tor); c.torMax=Math.max(c.torMax,tor);
    if(elb<c.minElb){ c.minElb=elb; c.tTop=t; c.dMin=Math.min(c.dMin,dLine); c.torAtTop=tor; }
    else if(elb<c.minElb+10) c.dMin=Math.min(c.dMin,dLine);
    const pend = E.pendlay===true;
    const upLim = pend ? 30 : 60;
    if(c.torMax-c.torStart>13) emit('cue','Gövdeni sallama, sadece kollarınla çek.',{key:'swing',prio:2,cool:7000});
    else if(c.torStart>upLim+5) emit('cue', pend?'Gövdeni yere paralel tut.':'Gövdeni biraz daha öne eğ.',{key:'upright',prio:2,cool:8000});
    if(elb>150){
      if(c.minElb>115){ E.state='up'; E.cur=null; return; }
      // ilk iki tekrardan Pendlay mi anla: gövde yataya yakın ve bar her tekrar yere dönüyor
      if(E.reps<2){ E.pendN=(E.pendN||0)+((c.torStart<28 && (c.floorStart||floor))?1:0); if(E.reps===1) E.pendlay = E.pendN>=2; }
      const ecc=(t-c.tTop)/1000, swing=Math.max(0,c.torMax-c.torStart);
      const rep=scoreRep({n:++E.reps, conc:Math.max(0.2,(c.tTop-c.t0)/1000), upright:c.torStart>upLim, swing:swing>13, rom:c.dMin>0.42, ecc:ecc<0.35},
        [['upright', ramp(c.torStart, upLim-5, upLim+12), .3], ['swing', ramp(swing,8,20), .3], ['rom', ramp(c.dMin,0.3,0.5), .25], ['ecc', ramp(0.5-ecc,0,0.3), .15]]);
      E.log.push(rep); E.state='up'; E.cur=null; E.lastMoveT=t;
      emit('rep', String(rep.n), {prio:1, score:rep.score});
      if(E.reps===2 && E.pendlay) emit('cue','Pendlay row: her tekrarda barı yere bırakıp patlayıcı çek.',{key:'pend',prio:1,cool:60000});
      if(rep.rom) emit('cue','Barı karnına kadar çek, kürek kemiklerini sık.',{key:'rom',prio:2,cool:6000});
      else if(rep.ecc && !pend) emit('cue','Barı kontrollü indir.',{key:'ecc',prio:2,cool:8000});
      else if(rep.score>=90 && rep.n%3===0) emit('cue','Güzel, temiz tekrar.',{key:'good',prio:1,cool:9000});
    }
  }

  function deadlift(t, m){
    const {hipAng, P, s, leg, lm, wl} = m; if(hipAng==null) return;
    if(E.state==='wait' || E.state==='up'){
      if(E.state==='wait') E.state='up';
      E.topMax = Math.max(E.topMax||0, hipAng);
      if(hipAng<140){
        if(E.reps>0 && E.topMax<165) emit('cue','Üstte kalçanı tam kilitle, kalçanı sık.',{key:'lock',prio:2,cool:8000});
        E.state='down'; E.cur={t0:t, minHip:hipAng, tBottom:t, bar:0, hips:false, back:false, hipYb:null, shYb:null, grip:null};
      }
      return;
    }
    const c=E.cur, wr=P(s.wr), ank=P(s.ank), hip=P(s.hip), sh=P(s.sh), ear=P(s.ear);
    if(hipAng<c.minHip){ c.minHip=hipAng; c.tBottom=t; c.hipYb=hip.y; c.shYb=sh.y; }
    if(view==='side'){
      // Bar–orta ayak mesafesi. 3D dünya koordinatı varsa onu kullan: kamera açısından (çapraz çekim) etkilenmez.
      let bar;
      if(wl && wl[15] && wl[27]){
        const av=(a,b)=>({x:(wl[a].x+wl[b].x)/2, y:(wl[a].y+wl[b].y)/2, z:(wl[a].z+wl[b].z)/2});
        const w3=av(15,16), f3=av(31,32), a3=av(27,28), mf3={x:a3.x*0.6+f3.x*0.4, z:a3.z*0.6+f3.z*0.4};
        const leg3=Math.hypot(wl[s.hip].x-wl[s.ank].x, wl[s.hip].y-wl[s.ank].y, wl[s.hip].z-wl[s.ank].z)||0.85;
        bar = Math.hypot(w3.x-mf3.x, w3.z-mf3.z)/leg3;
      } else {
        const ok=i=>lm[i] && (lm[i].visibility??1)>0.6;
        const mf = ok(s.toe)&&ok(s.heel) ? (P(s.toe).x+P(s.heel).x)/2 : ok(s.toe) ? ank.x*0.6+P(s.toe).x*0.4 : ank.x;
        bar = Math.abs(wr.x-mf)/leg;
      }
      // tek karelik sapmalar uyarı vermesin: ~0,25 sn boyunca eşik aşılmalı, sadece çekişin alt yarısında
      if(hipAng<145 && bar>0.27){ c.barT=c.barT||t; if(t-c.barT>250){ c.bar=Math.max(c.bar,bar); emit('cue','Barı bacaklarına yakın tut.',{key:'bar',prio:2,cool:8000}); } }
      else c.barT=0;
      if(c.hipYb!=null && hipAng>c.minHip+8){ // kalkış
        const dyHip=(c.hipYb-hip.y)/leg, dySh=(c.shYb-sh.y)/leg;
        if(dyHip>0.15 && dySh<dyHip*0.35 && !c.hips){ c.hips=true; emit('cue','Kalçan önden kalkıyor. Göğsünü ve kalçanı birlikte kaldır.',{key:'hips',prio:2,cool:6000}); }
      }
      if(m.trunk>60 && (ear.y-sh.y)/leg>0.12 && !c.back){ c.back=true; emit('cue','Sırtını düz tut, göğsünü öne çıkar.',{key:'back',prio:2,cool:6000}); }
    } else {
      const lw=P(15), rw=P(16), ls=P(11), rs=P(12);
      if(lw.y>hip.y){ const g=dist(lw,rw)/Math.max(1,dist(ls,rs)); c.grip=g;
        if(g<0.85) emit('cue','Tutuşu biraz aç, omuz genişliğinde tut.',{key:'grip',prio:2,cool:10000});
        else if(g>1.7) emit('cue','Tutuşu biraz daralt.',{key:'grip',prio:2,cool:10000}); }
    }
    if(hipAng>160){
      if(c.minHip>125){ E.state='up'; E.cur=null; return; }
      const rep=scoreRep({n:++E.reps, conc:(t-c.tBottom)/1000, bar:c.bar>0.27, hips:c.hips, back:c.back},
        [['bar', ramp(c.bar,0.22,0.36), .35], ['hips', c.hips?1:0, .3], ['back', c.back?1:0, .35]]);
      E.log.push(rep); E.state='up'; E.cur=null; E.topMax=hipAng; E.lastMoveT=t;
      emit('rep', String(rep.n), {prio:1, score:rep.score});
      if(!rep.bar && !rep.hips && !rep.back && rep.n%3===0) emit('cue','Güzel, temiz tekrar.',{key:'good',prio:1,cool:9000});
    }
  }

  const NAMES = {depth: ex==='bench'?'bar göğse tam inmedi':'derinlik az kaldı', valgus:'dizler içe kaçtı', trunk:'gövde öne düştü', heel:'topuklar kalktı',
    flare:'dirsekler açıldı', fore:'bilek-dirsek hizası kaydı', hips: ex==='bench'?'kalça kalktı':'kalça önden kalktı', bounce:'bar göğüste sekti', bar:'bar vücuttan uzaklaştı', back:'sırt düzlüğü bozuldu', upright:'gövde fazla dikleşti', swing:'gövde sallandı', rom:'bar karna gelmedi', ecc:'bar hızlı indi'};
  function scoreSummary(L){
    const n=L.length, sc=L.map(r=>r.score??100), avg=Math.round(sc.reduce((a,b)=>a+b,0)/n);
    const band = avg>=90?'çok iyi':avg>=80?'iyi':avg>=70?'kabul edilebilir':'geliştirilmeli';
    const keys = Object.keys(NAMES), issues=[], mild=[];
    keys.forEach(k=>{ const big=L.filter(r=>r.pen&&r.pen[k]>=0.5).length, small=L.filter(r=>r.pen&&r.pen[k]>=0.2&&r.pen[k]<0.5).length;
      if(big) issues.push({txt:NAMES[k], c:big}); else if(small>=Math.ceil(n/2)) mild.push(NAMES[k]); });
    const third=Math.max(1,Math.floor(n/3)), early=sc.slice(0,third).reduce((a,b)=>a+b,0)/third, late=sc.slice(-third).reduce((a,b)=>a+b,0)/third;
    const c0=L.slice(0,Math.min(2,n)).reduce((a,r)=>a+r.conc,0)/Math.min(2,n), slowed = n>=4 && L[n-1].conc > c0*1.6;
    let advice;
    if(n>=3 && early-late>=15) advice={k:'down', text:'Formun son tekrarlarda belirgin düştü. Bu ağırlık bugün için ağır; sonraki sette yüzde beş ile on azalt.'};
    else if(avg>=85 && !slowed) advice={k:'up', text:'Form puanın yüksek ve tempon sabit. Sonraki sette ağırlığı biraz artırabilirsin.'};
    else if(slowed) advice={k:'same', text:'Son tekrarlar yavaşladı; sete yakın bitirdin. Ağırlığı aynı tut.'};
    else advice={k:'same', text: avg>=70 ? 'Ağırlık uygun. Küçük ayrıntıları oturtunca artırırız.' : 'Önce formu oturtalım: aynı ağırlıkla ya da biraz hafifleterek devam et.'};
    const lowConf = (E.conf??1) < 0.65;
    const text = `Set bitti. ${n} tekrar, form puanın yüzde ${avg}, ${band}.` +
      (issues.length ? ' ' + issues.map(x=>`${x.c} tekrarda ${x.txt}`).join(', ') + '.' : '') +
      (mild.length ? ` Hafif: ${mild.join(', ')}.` : '') +
      (lowConf ? ' Kamera uzak olduğu için ölçümler yaklaşık.' : '');
    const bandSay = avg>=90?'Formun çok iyi.':avg>=80?'Formun iyi.':avg>=70?'Formun kabul edilebilir.':'Formunu biraz geliştirmeliyiz.';
    return {n, text, advice, issues, slowed, score:avg, scores:sc, bandSay};
  }
  E.summary = () => {
    const L=E.log, n=L.length; if(!n) return {n:0, text:'Tekrar algılanmadı. Tüm vücudunun göründüğünden emin ol.', advice:null, issues:[]};
    if(L.some(r=>r.score!=null)) return scoreSummary(L);
    const keys = ex==='squat' ? [['deepOk',false,'derinlik yetersizdi'],['valgus',true,'dizler içe kaçtı'],['trunk',true,'gövde öne düştü'],['heel',true,'topuklar kalktı']]
               : ex==='bench' ? [['deepOk',false,'bar göğse inmedi'],['flare',true,'dirsekler fazla açıldı'],['fore',true,'bilek dirseğin üstünden kaydı'],['hips',true,'kalça kalktı'],['bounce',true,'bar göğüste sekti']]
                              : [['bar',true,'bar vücuttan uzaklaştı'],['hips',true,'kalça önden kalktı'],['back',true,'sırt düzlüğü bozuldu']];
    const bad = r => keys.some(([k,v])=>r[k]===v);
    const issues = keys.map(([k,v,txt])=>({txt, c:L.filter(r=>r[k]===v).length})).filter(x=>x.c);
    const third = Math.max(1, Math.floor(n/3));
    const early = L.slice(0,third).filter(bad).length, late = L.slice(-third).filter(bad).length;
    const c0 = L.slice(0,Math.min(2,n)).reduce((a,r)=>a+r.conc,0)/Math.min(2,n), cN = L[n-1].conc;
    const slowed = n>=4 && cN > c0*1.6;
    let advice;
    if(n>=3 && (late>early && late>=Math.ceil(third/2) || slowed && late>0)) advice = {k:'down', text:'Formun son tekrarlarda bozuldu. Bu ağırlık bugün için ağır; sonraki sette yüzde beş ile on azalt.'};
    else if(slowed) advice = {k:'same', text:'Son tekrarlar belirgin yavaşladı; sete yakın bitirdin. Ağırlığı aynı tut.'};
    else if(!issues.length) advice = {k:'up', text:'Form çok temiz ve tempon sabit. Sonraki sette ağırlığı biraz artırabilirsin.'};
    else advice = {k:'same', text:'Ağırlık uygun; önce formu oturtalım, sonra artırırız.'};
    const text = `Set bitti. ${n} tekrar.` + (issues.length? ' ' + issues.map(x=>`${x.c} tekrarda ${x.txt}`).join(', ') + '.' : ' Hepsi temiz.');
    return {n, text, advice, issues, slowed};
  };
  return E;
}

/* Otomatik hareket tanıma: kullanıcı hiçbir şey seçmeden kamerayı açar, hareketi yapar.
   İlk tekrardaki diz bükülmesi, kalça açısı ve iki bacak farkından hareket; omuz genişliğinden çekim açısı (önden/yandan) bulunur. */
function makeAutoCoach(){
  const A = {ex:'auto', view:null, state:'wait', reps:0, log:[], events:[], inner:null, cur:null, standN:0, sw:[], seen:false, visT:0};
  const ang = (a,b,c) => { const u={x:a.x-b.x,y:a.y-b.y,z:(a.z||0)-(b.z||0)}, v={x:c.x-b.x,y:c.y-b.y,z:(c.z||0)-(b.z||0)}; const d=u.x*v.x+u.y*v.y+u.z*v.z, n=Math.hypot(u.x,u.y,u.z)*Math.hypot(v.x,v.y,v.z); return n?Math.acos(Math.max(-1,Math.min(1,d/n)))*180/Math.PI:null; };
  const say = (text, o={}) => A.events.push({type:'cue', text, prio:3, cool:8000, ...o});
  A.update = (lm, wl, W, H, t) => {
    if(A.inner){ A.inner.update(lm, wl, W, H, t); A.events=A.inner.events; A.reps=A.inner.reps; A.state=A.inner.state; return A; }
    A.events=[];
    // Sırt üstü yatıyorsa (gövde yatay) bench press
    if(lm && [11,23].concat([12,24]).some(i=>(lm[i].visibility??1)>0.5)){
      const P0=i=>({x:lm[i].x*W,y:lm[i].y*H}), sx=(P0(11).x+P0(12).x)/2-(P0(23).x+P0(24).x)/2, sy=(P0(11).y+P0(12).y)/2-(P0(23).y+P0(24).y)/2;
      if(Math.abs(sy) < Math.abs(sx)*0.5){ A.lyN=(A.lyN||0)+1; } else A.lyN=0;
      if(A.lyN>=15){
        A.inner=makeCoach('bench','side'); A.inner.seen=true; A.ex='bench'; A.view='side'; A.state='wait'; A.cur=null;
        A.events.push({type:'detect', text:'Bench press algıladım. Hazır olduğunda başla.', ex:'bench', view:'side', prio:3});
        return A;
      }
    }
    const ok = lm && [11,12,23,24,25,26,27,28].every(i=>(lm[i].visibility??1)>0.5);
    if(!ok){ if(!A.visT) A.visT=t; if(t-A.visT>1500) say('Tüm vücudun kadrajda olsun. Biraz geri çekil.',{key:'frame',cool:9000}); return A; }
    A.visT=0;
    if(!A.seen){ A.seen=true; say('Seni görüyorum. Hareketine başla; ne yaptığını ben anlayacağım.',{key:'seen',cool:60000}); }
    const P=i=>({x:lm[i].x*W,y:lm[i].y*H}), Q=i=>wl&&wl[i]?wl[i]:P(i);
    const fL=180-ang(Q(23),Q(25),Q(27)), fR=180-ang(Q(24),Q(26),Q(28)), flex=(fL+fR)/2;
    const hip=Math.min(ang(Q(11),Q(23),Q(25)), ang(Q(12),Q(24),Q(26)));
    if(A.state==='wait' && flex<25 && hip>160){ // ayakta: çekim açısını öğren
      const sh=Math.hypot(P(11).x-P(12).x,P(11).y-P(12).y), tor=Math.hypot((P(11).x+P(12).x)/2-(P(23).x+P(24).x)/2,(P(11).y+P(12).y)/2-(P(23).y+P(24).y)/2);
      A.sw.push(sh/Math.max(1,tor)); if(A.sw.length>30) A.sw.shift();
    }
    // Row: kalça bükülü (öne eğik) kalırken dirsekler çalışıyor; durumdan bağımsız izlenir
    { const elbA = [[11,13,15],[12,14,16]].filter(([a,b,d])=>(lm[a].visibility??1)>0.5&&(lm[b].visibility??1)>0.5&&(lm[d].visibility??1)>0.5).map(([a,b,d])=>ang(Q(a),Q(b),Q(d)));
      if(elbA.length && hip<155 && flex<55){ const e=Math.min(...elbA); A.rMin=Math.min(A.rMin??180,e);
        if(A.rMin<110 && e>150){ A.rowN=(A.rowN||0)+1; A.rMin=180; }
        if(A.rowN>=1){
          A.inner=makeCoach('row','side'); A.inner.seen=true; A.ex='row'; A.view='side'; A.state='wait'; A.cur=null;
          A.inner.reps=1; A.inner.log.push({n:1,conc:1,score:100,pen:{}}); A.inner.state='up'; A.reps=1;
          A.events.push({type:'detect', text:'Barbell row algıladım, yandan çekim. Bir.', ex:'row', view:'side', prio:3});
          return A;
        } } else if(hip>165) { A.rMin=180; }
    }
    if(A.state==='wait' && (flex>40 || hip<140)){ A.state='move'; A.cur={maxFlex:flex, minHip:hip, maxDiff:Math.abs(fL-fR)}; }
    if(A.state==='move'){
      const c=A.cur;
      c.maxFlex=Math.max(c.maxFlex,flex); c.minHip=Math.min(c.minHip,hip); c.maxDiff=Math.max(c.maxDiff,Math.abs(fL-fR));
      if(flex<25 && hip>160){
        const r=A.sw.length?A.sw.slice().sort((a,b)=>a-b)[A.sw.length>>1]:0.6, view = r>0.45?'front':'side';
        let ex=null;
        if(c.maxDiff>40) { say('Lunge ya da tek bacak hareketi algıladım. Sesli koç şimdilik squat, deadlift, bench press ve barbell row için çalışıyor.',{key:'lunge',cool:20000}); }
        else if(c.maxFlex>=65) ex='squat';
        else if(c.minHip<125 && c.maxFlex<60) ex='deadlift';
        else say('Hareketi tam tanıyamadım. Squat, deadlift, bench press ya da barbell row yap; tüm vücudun görünsün.',{key:'unk',cool:12000});
        A.state='wait'; A.cur=null;
        if(ex){
          A.inner=makeCoach(ex, view); A.inner.seen=true; A.ex=ex; A.view=view;
          A.inner.reps=1; A.inner.log.push(ex==='squat'?{n:1,conc:1,deepOk:c.maxFlex>=100,valgus:false,trunk:false,heel:false}:{n:1,conc:1,bar:false,hips:false,back:false});
          A.inner.state='up'; A.reps=1;
          A.events.push({type:'detect', text:`${ex==='squat'?'Squat':'Deadlift'} algıladım, ${view==='front'?'önden':'yandan'} çekim. Bir.`, ex, view, prio:3});
        }
      }
    }
    return A;
  };
  A.summary = () => A.inner ? A.inner.summary() : {n:0, text:'Hareket tanınamadı. Tüm vücudun göründüğünden emin ol; squat, deadlift ya da bench press yap.', advice:null, issues:[]};
  return A;
}
