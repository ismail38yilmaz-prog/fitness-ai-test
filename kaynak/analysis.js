/* FormCoach — video ile tahmini 3D hareket analizi
   Model: MediaPipe Pose (BlazePose, cihazda çalışır). Görüntü hiçbir sunucuya gönderilmez.
   Not: Tek kameradan derinlik TAHMİNİDİR. Ön düzlem açıları (diz içe kaçışı) 2D, diz fleksiyonu 3D (world landmarks) ile hesaplanır.
*/
const LMK = {
  L:{sh:11,hip:23,knee:25,ank:27,heel:29,toe:31,ear:7},
  R:{sh:12,hip:24,knee:26,ank:28,heel:30,toe:32,ear:8}, nose:0
};
const CONN = [[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24],[23,25],[25,27],[24,26],[26,28],[27,29],[29,31],[27,31],[28,30],[30,32],[28,32],[0,7],[0,8]];

const Pose3D = {
  pose:null, last:null, loading:null,
  init(onStatus){
    if(this.loading) return this.loading;
    const load = src => new Promise((ok,no)=>{ const s=document.createElement('script'); s.src=src; s.onload=ok; s.onerror=()=>no(new Error(src+' yüklenemedi.')); document.head.appendChild(s); });
    this.loading = new Promise(async (res,rej)=>{
      try{
        const gl = document.createElement('canvas'); if(!(gl.getContext('webgl2')||gl.getContext('webgl'))) return rej(new Error('Tarayıcında WebGL kapalı ya da desteklenmiyor; analiz modeli grafik işlemciyi kullanır. Tarayıcı ayarlarından donanım hızlandırmayı aç ya da güncel Chrome/Safari kullan.'));
        window.alert = m => console.warn('MediaPipe:', m);
        onStatus && onStatus('Analiz modeli yükleniyor (yaklaşık 25 MB, yalnızca ilk seferde)…');
        await Promise.all([load('vendor/bin_model.js'), load('vendor/bin_assets.js')]);
        installBinShim();
      }catch(e){ return rej(e); }
      const s=document.createElement('script'); s.src='vendor/pose.js';
      s.onerror=()=>rej(new Error('Model dosyası yüklenemedi.'));
      s.onload=async()=>{
        try{
          this.pose = new Pose({locateFile:f=>'vendor/'+f});
          this.pose.setOptions({modelComplexity:1, smoothLandmarks:true, enableSegmentation:false, minDetectionConfidence:0.5, minTrackingConfidence:0.5});
          this.pose.onResults(r=>{ this.last=r; });
          await this.pose.initialize();
          res();
        }catch(e){ rej(e); }
      };
      document.head.appendChild(s);
    });
    this.loading.catch(()=>{ this.loading=null; });
    return this.loading;
  },
  async send(img){ this.last=null; await this.pose.send({image:img}); return this.last||{}; },
  /* Fotoğraf: landmark + vücut siluet maskesi (W*H, 0–255) */
  async segment(img, W, H){
    this.pose.setOptions({enableSegmentation:true, smoothLandmarks:false, smoothSegmentation:false});
    try{
      this.reset(); const r = await this.send(img);
      if(!r.segmentationMask) return {lm:r.poseLandmarks||null, mask:null};
      const c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d',{willReadFrequently:true});
      x.drawImage(r.segmentationMask,0,0,W,H); const d=x.getImageData(0,0,W,H).data, m=new Uint8Array(W*H);
      let alphaVar=false; for(let i=3;i<d.length;i+=4*97){ if(d[i]<250){ alphaVar=true; break; } }
      for(let i=0,j=0;j<m.length;i+=4,j++) m[j] = alphaVar ? d[i+3] : Math.max(d[i],d[i+1],d[i+2]);
      return {lm:r.poseLandmarks||null, mask:m};
    } finally {
      this.pose.setOptions({enableSegmentation:false, smoothLandmarks:true}); this.reset();
    }
  },
  reset(){ try{ this.pose && this.pose.reset(); }catch(e){} }
};

/* Modelin ikili dosyaları sayfaya gömülüdür; ağ isteği yerine bellekten verilir */
function installBinShim(){
  if(window.__fcShim) return; window.__fcShim=true;
  const cache={};
  const bytes = name => { if(!cache[name]){ const b=atob(window.__FC_BIN[name]); const u=new Uint8Array(b.length); for(let i=0;i<b.length;i++) u[i]=b.charCodeAt(i); cache[name]=u.buffer; delete window.__FC_BIN[name]; } return cache[name]; };
  const match = url => { url=String(url); return Object.keys(window.__FC_BIN).concat(Object.keys(cache)).find(n=>url.split('?')[0].endsWith(n)); };
  const ofetch = window.fetch.bind(window);
  window.fetch = (input, init) => { const n=match(typeof input==='string'?input:input.url); return n ? Promise.resolve(new Response(bytes(n).slice(0),{status:200})) : ofetch(input, init); };
  const op=XMLHttpRequest.prototype.open, os=XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function(m,u){ this.__fc = match(u); return op.apply(this, arguments); };
  XMLHttpRequest.prototype.send = function(){
    if(!this.__fc) return os.apply(this, arguments);
    const buf = bytes(this.__fc).slice(0), x=this;
    for(const [k,v] of Object.entries({status:200,readyState:4,response:buf,statusText:'OK'})) Object.defineProperty(x,k,{value:v,configurable:true});
    setTimeout(()=>{ x.onprogress&&x.onprogress({loaded:buf.byteLength,total:buf.byteLength,lengthComputable:true}); x.onload&&x.onload({}); x.onloadend&&x.onloadend({}); },0);
  };
}

/* ---------- Geometri ---------- */
const deg = r => r*180/Math.PI;
function ang(a,b,c){
  const u={x:a.x-b.x,y:a.y-b.y,z:(a.z||0)-(b.z||0)}, v={x:c.x-b.x,y:c.y-b.y,z:(c.z||0)-(b.z||0)};
  const d=u.x*v.x+u.y*v.y+u.z*v.z, n=Math.hypot(u.x,u.y,u.z)*Math.hypot(v.x,v.y,v.z);
  return n? deg(Math.acos(clamp(d/n,-1,1))) : null;
}
const dist = (a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const cross = (o,a,b)=>(a.x-o.x)*(b.y-o.y)-(a.y-o.y)*(b.x-o.x);
const fromVertical = (top,bot)=>deg(Math.atan2(Math.abs(top.x-bot.x), bot.y-top.y)); // 0 = dik
function pct(arr,p){ const a=arr.filter(x=>x!=null).sort((x,y)=>x-y); if(!a.length) return null; return a[Math.min(a.length-1,Math.max(0,Math.round(p*(a.length-1))))]; }
function medFilt(a){ return a.map((x,i)=>{ if(x==null) return null; const w=[a[i-1],x,a[i+1]].filter(v=>v!=null).sort((p,q)=>p-q); return w[Math.floor(w.length/2)]; }); }
function argmax(a, idxs){ let bi=-1,bv=-Infinity; (idxs||a.map((_,i)=>i)).forEach(i=>{ if(a[i]!=null && a[i]>bv){bv=a[i];bi=i;} }); return bi; }

/* ön düzlem diz içe kaçış açısı: + = içe (valgus), − = dışa */
function valgusAt(hip,knee,ank,mid){
  const dev = 180 - ang(hip,knee,ank);
  const s1 = Math.sign(cross(hip,ank,knee)), s2 = Math.sign(cross(hip,ank,mid));
  return (s1!==0 && s1===s2) ? dev : -dev;
}

function makeCtx(frames,W,H){
  const P = (f,i)=>({x:f.lm[i].x*W, y:f.lm[i].y*H, v:f.lm[i].visibility??1});
  const Wl = (f,i)=>f.wl? {x:f.wl[i].x,y:f.wl[i].y,z:f.wl[i].z} : null;
  const ok = (f,ids)=>f.lm && ids.every(i=>(f.lm[i].visibility??1)>0.5);
  return {P,Wl,ok};
}

/* ---------- Testler ---------- */
const TESTS = {
  squat:{name:'Squat', views:{front:'Önden', side:'Yandan'}, kind:'video',
    how:{front:'Telefonu kalça yüksekliğine, 2–3 m uzağa koy. Tüm vücut kadrajda olsun. 3–5 tekrar, normal tempoda.',
         side:'Telefonu yan tarafa, kalça yüksekliğine koy. Tüm vücut kadrajda. 3–5 tekrar.'}},
  jump:{name:'Sıçrama ve iniş (CMJ)', views:{front:'Önden', side:'Yandan', back:'Arkadan'}, kind:'video',
    how:{front:'Telefon sabit (tripod ya da duvara dayalı), tüm vücut ve yer görünsün. Eller belde, 1 maksimal sıçrama, iki ayakla iniş.',
         side:'Telefon yanda, sabit. Eller belde, 1 maksimal sıçrama, iki ayakla iniş. 60 fps çekebiliyorsan seç.',
         back:'Telefon arkanda, diz yüksekliğinde, sabit. Topuklar net görünsün. Eller belde, 1 maksimal sıçrama, iki ayakla iniş: inişte ayakların içe basıp basmadığına bakılır.'}},
  run:{name:'Koşu adımı (arkadan)', views:{back:'Arkadan'}, kind:'video',
    how:{back:'Koşu bandında normal tempoda yaklaşık 10 sn koş. Telefonu arkana, 2–3 m uzağa, diz yüksekliğine sabitle. Kalçadan ayağa tüm bacak ve topuklar net görünsün (şort ve koyu/açık kontrast çorap en iyisi). 60 fps çekebiliyorsan seç.'}},
  sls:{name:'Tek bacak squat', views:{front:'Önden'}, kind:'video',
    how:{front:'Telefon önde, kalça yüksekliğinde. Tek bacak üzerinde 3–5 yavaş yarım squat. Diğer ayak önde, yerden kesik.'}},
  posture:{name:'Duruş (fotoğraf)', views:{front:'Önden', side:'Yandan'}, kind:'image',
    how:{front:'Rahat dik dur, kollar yanda. Telefon göğüs yüksekliğinde ve tamamen dik (eğik telefon açıları bozar).',
         side:'Yan dön, rahat dur, önüne bak. Telefon dik, omuz yüksekliğinde.'}}
};

const REC = {
  valgus:['latwalk','snap','split'], stiff:['snap','stick','squat'], trunk:['ankle','squat'], heel:['ankle','calf'],
  depth:['hip9090','ankle','squat'], pelvic:['sideplank','latwalk','slrdl'], shift:['split','latwalk'],
  head:['chintuck','tspine','row'], tilt:['row','sideplank','tspine'],
  pron:['shortfoot','calf','slbal'], varus:['copen','split','slbal','shortfoot'], cross:['latwalk','slbal']
};

function finding(o){ return {status:'ok', rec:[], seg:[], frame:-1, ...o}; }
function statusBy(v, warn, risk){ return v>risk?'risk': v>warn?'warn':'ok'; }

function analyzeFrames(test, view, frames, W, H, dt, opts={}){
  const {P,Wl,ok} = makeCtx(frames,W,H);
  const lower = [23,24,25,26,27,28];
  const need = test==='posture' ? (view==='front'?[11,12,23,24,7,8]:[]) : (test==='run' || view==='back') ? [...lower,29,30] : lower;
  const valid = frames.map((f,i)=>ok(f,need)?i:-1).filter(i=>i>=0);
  const res = {test, view, frames:frames.length, validN:valid.length, validPct: frames.length? Math.round(100*valid.length/frames.length):0, findings:[], metrics:{}, flags:{}};
  if(test==='posture' && view==='side'){ /* tarafa göre ayrı kontrol */ }
  else if(valid.length < Math.max(1, frames.length*0.6)){
    res.reliable=false;
    res.findings.push(finding({key:'conf', title:'Ölçüm güvenilir değil', status:'info',
      text:`Karelerin yalnızca %${res.validPct}’inde gerekli eklem noktaları net görüldü. Tüm vücudun kadrajda, ışığın yeterli ve kameranın sabit olduğu yeni bir çekim yap.`}));
    if(valid.length < 3) return res;
  } else res.reliable=true;

  const legLen = pct(valid.map(i=>{const f=frames[i]; return (dist(P(f,23),P(f,27))+dist(P(f,24),P(f,28)))/2;}),0.5) || H*0.45;
  const sideTR = s=>s==='L'?'sol':'sağ';
  const midHipY = frames.map(f=>f.lm? (f.lm[23].y+f.lm[24].y)/2*H : null);

  if(test==='squat' && view==='front') squatFront();
  if(test==='squat' && view==='side') squatSide();
  if(test==='jump') jump();
  if(test==='run') run();
  if(test==='sls') sls();
  if(test==='posture') posture();
  return res;

  function deepFrames(y){
    const ys = valid.map(i=>y[i]); const top=pct(ys,0.05), bot=pct(ys,0.95), range=bot-top;
    return {range, top, bot, idx: valid.filter(i=>y[i]>=top+0.75*range)};
  }
  function reps(series, hiT, loT){ let n=0, down=false; series.forEach(v=>{ if(v==null) return; if(!down && v>hiT){down=true;} else if(down && v<loT){down=false;n++;} }); return n; }
  /* Diz dışa açılması (varus): valgus serisinin negatif tarafı. Sadece belirginse bulgu olarak eklenir. */
  function varusCheck(side, idx, phase){
    const v=valgusSeries(side), s=LMK[side]; let i=-1, mn=0;
    idx.forEach(j=>{ if(v[j]!=null && v[j]<mn){ mn=v[j]; i=j; } });
    const pk=-mn; if(i<0 || pk<10) return null;
    res.findings.push(finding({key:'varus'+side, title:`Diz dışa açılması (${sideTR(side)}, ${phase})`, value:pk, unit:'°', status:statusBy(pk,10,15), frame:i, seg:[[s.hip,s.knee],[s.knee,s.ank]], rec:REC.varus,
      text: pk>15 ? 'Diz ayak ucunun belirgin dışına kaçıyor (dinamik varus). Yük dizin dış tarafına ve ayak bileğinin dış bağlarına biner; IT band ve ayak bileği burkulmasıyla ilişkili. Dizi ikinci parmak hizasında tutmayı ve ayağı üç noktadan (topuk, başparmak kökü, serçe parmak kökü) basmayı çalış.'
                  : 'Diz hafifçe dışa açılıyor. Dizi ikinci parmak hizasında tutmaya odaklan; ayağın dış kenarına yüklenme.'}));
    res.flags.varus = true; return pk;
  }
  function valgusSeries(side){ const s=LMK[side]; return medFilt(frames.map((f,i)=>valid.includes(i)? valgusAt(P(f,s.hip),P(f,s.knee),P(f,s.ank),{x:(P(f,23).x+P(f,24).x)/2,y:(P(f,23).y+P(f,24).y)/2}) : null)); }
  function flexSeries(side){ const s=LMK[side]; return medFilt(frames.map((f,i)=>{ if(!valid.includes(i)) return null; const a = f.wl? ang(Wl(f,s.hip),Wl(f,s.knee),Wl(f,s.ank)) : ang(P(f,s.hip),P(f,s.knee),P(f,s.ank)); return a==null?null:180-a; })); }
  /* Arka ayak (topuk) açısı, arkadan çekim: baldır çizgisi (diz→ayak bileği) ile topuk çizgisi (ayak bileği→topuk) arasındaki açı.
     + = topuk dışa kaçıyor (ayak içe basıyor, pronasyon/eversiyon), − = dışa basma. 2D yaklaşık gösterge. */
  function rearfootAt(f, side){
    const s=LMK[side], k=P(f,s.knee), a=P(f,s.ank), h=P(f,s.heel);
    const mid=(P(f,23).x+P(f,24).x)/2, lat=Math.sign(a.x-mid)||1;
    const sh=Math.atan2(a.x-k.x, a.y-k.y), hl=Math.atan2(h.x-a.x, Math.max(1,h.y-a.y));
    return deg(hl-sh)*lat;
  }
  function rearfootSeries(side){ return medFilt(frames.map((f,i)=>valid.includes(i)? rearfootAt(f,side) : null)); }
  function med(a){ const b=a.filter(v=>v!=null).sort((x,y)=>x-y); return b.length? b[Math.floor(b.length/2)] : null; }
  function pronFinding(side, idx, phase){
    const s=LMK[side], ser=rearfootSeries(side), vals=idx.map(i=>ser[i]).filter(v=>v!=null);
    if(vals.length<2) return null;
    const pk=pct(vals,0.8), at=idx.reduce((b,i)=>ser[i]!=null && (b<0 || Math.abs(ser[i]-pk)<Math.abs(ser[b]-pk))?i:b,-1);
    res.metrics['pron'+side]=pk;
    const f=finding({key:'pron'+side, title:`Ayak basışı (${sideTR(side)} ayak, ${phase})`, value:Math.abs(pk)<1?0:Math.abs(pk), unit:pk<-1?'° dışa':pk>1?'° içe':'°', status:pk<-6?statusBy(-pk,10,16):statusBy(pk,12,18), frame:at, seg:[[s.knee,s.ank],[s.ank,s.heel]], rec:REC.pron,
      text: pk>18?'Topuk belirgin şekilde dışa kaçıyor, yani ayak içe çöküyor (aşırı pronasyon eğilimi). Ayak kemeri ve baldır kuvveti, tek bacak dengesi üzerinde çalış; ağrı varsa ayakkabı ve ayak değerlendirmesi için uzmana danış.':
            pk>12?'Ayak içe basma eğiliminde (hafif-orta pronasyon). Kısa ayak egzersizi ve tek bacak dengesiyle ayak kontrolünü geliştir.':
            pk<-10?'Ayak dışa basıyor (supinasyon eğilimi). Darbe emilimi azalabilir; baldır ve ayak bileği mobilitesine dikkat.':pk<-6?'Hafif dışa basma eğilimi; normal sınırda. Ağrı yoksa bir şey yapmana gerek yok.':'Topuk ve baldır hizası normal aralıkta.'});
    res.findings.push(f); return pk;
  }

  function run(){
    const T = frames.length>1 ? frames[frames.length-1].t-frames[0].t : 0;
    const ankY = side=>frames.map((f,i)=>valid.includes(i)? P(f,LMK[side].ank).y : null);
    const yL=ankY('L'), yR=ankY('R');
    const stance = side=>{ const y=side==='L'?yL:yR, o=side==='L'?yR:yL, ys=valid.map(i=>y[i]); const top=pct(ys,0.05), bot=pct(ys,0.95), r=bot-top;
      return {r, idx: valid.filter(i=>y[i]>=top+0.9*r && (o[i]==null || y[i]>o[i]))}; };
    const sL=stance('L'), sR=stance('R');
    if(Math.max(sL.r,sR.r) < 0.06*legLen || sL.idx.length<2 || sR.idx.length<2){
      res.findings.push(finding({key:'move',title:'Koşu adımı algılanamadı',status:'info',text:'Ayakların yerden kalkıp bastığı net görülmedi. Telefon sabit olsun, topuklar kadrajda kalsın, en az 10 sn koş.'})); return;
    }
    // kadans: her ayağın yere basış sayısı
    const steps = side=>{ const y=side==='L'?yL:yR, ys=valid.map(i=>y[i]), top=pct(ys,0.05), bot=pct(ys,0.95); return reps(y.map(v=>v==null?null:(v-top)/(bot-top||1)),0.8,0.4); };
    const nSteps = steps('L')+steps('R');
    if(T>=4 && nSteps>=6){ const cad=Math.round(nSteps*60/T); res.metrics.cadence=cad;
      res.findings.push(finding({key:'cad', title:'Adım sıklığı (kadans)', value:cad, unit:'adım/dk', status: cad<155?'warn':'info',
        text: cad<155?'Kadans düşük. Hızını değiştirmeden adım sayısını %5–10 artırmak, adım başına darbeyi ve diz yükünü azaltıyor.':'Kadans normal aralıkta. Hıza göre değişir; kolay koşuda 160–175, tempoda daha yüksek olabilir.'})); }
    const worst = ['L','R'].map(side=>pronFinding(side, side==='L'?sL.idx:sR.idx, 'basış')).filter(v=>v!=null);
    // basış sırasında diz içe kaçışı
    ['L','R'].forEach(side=>{ const st=side==='L'?sL:sR, v=valgusSeries(side), i=argmax(v,st.idx), pk=v[i], s=LMK[side];
      if(pk==null) return;
      res.findings.push(finding({key:'valgus'+side, title:`Basışta diz içe kaçışı (${sideTR(side)})`, value:Math.max(0,pk), unit:'°', status:statusBy(pk,8,12), frame:i, seg:[[s.hip,s.knee],[s.knee,s.ank]], rec:REC.valgus,
        text: pk>8?'Ayak yerdeyken diz içe kaçıyor. Koşucularda diz önü ağrısı ve IT band sorunlarıyla ilişkili; kalça kuvveti ve tek bacak kontrolü çalış.':'Basışta diz hizası iyi.'})); });
    ['L','R'].forEach(side=>varusCheck(side, side==='L'?sL.idx:sR.idx, 'basış'));
    // pelvis düşüşü: destek bacağının karşı kalçası
    let pd=-99, pj=-1;
    ['L','R'].forEach(side=>{ const st=side==='L'?sL:sR, s=LMK[side], o=LMK[side==='L'?'R':'L'];
      st.idx.forEach(i=>{ const f=frames[i], a=P(f,s.hip), b=P(f,o.hip), d=deg(Math.atan2(b.y-a.y, Math.abs(b.x-a.x))); if(d>pd){pd=d;pj=i;} }); });
    if(pj>=0) res.findings.push(finding({key:'pelvic', title:'Basışta pelvis düşüşü', value:Math.max(0,pd), unit:'°', status:statusBy(pd,6,9), frame:pj, seg:[[23,24]], rec:REC.pelvic,
      text: pd>6?'Ayak yere bastığında karşı kalça aşağı düşüyor: kalça orta kası (gluteus medius) zayıflığı belirtisi. Diz ve kalça sorunlarıyla ilişkili bir koşu örüntüsü.':'Pelvis basışta dengeli.'}));
    // çapraz basış: ayak orta çizgiye ya da karşı tarafa basıyor mu
    const cr = ['L','R'].map(side=>{ const st=side==='L'?sL:sR; return med(st.idx.map(i=>{ const f=frames[i], mid=(P(f,23).x+P(f,24).x)/2, hw=Math.abs(P(f,23).x-P(f,24).x)||1, a=P(f,LMK[side].ank); const lat=side==='L'? Math.sign(P(f,23).x-mid):Math.sign(P(f,24).x-mid); return 100*(a.x-mid)*lat/hw; })); });
    const crMin = Math.min(...cr.filter(v=>v!=null));
    if(isFinite(crMin)) res.findings.push(finding({key:'cross', title:'Adım genişliği (çapraz basış)', value:Math.round(crMin), unit:'% kalça genişliği', status: crMin<5?'warn':'ok', rec:REC.cross,
      text: crMin<5?'Ayak orta çizgiye ya da karşı tarafa basıyor (çapraz basış). Kaval kemiği ve IT band yükünü artırabilir; adımı biraz açıp kalça kontrolünü çalış.':'Ayaklar kendi hattına basıyor.'}));
    res.findings.push(finding({key:'note', title:'Ölçüm hakkında', status:'info', text:'Ayak açısı 2D görüntüden yaklaşık hesaplanır; laboratuvar ölçümünün yerini tutmaz, eğilimi gösterir. Aynı kamera konumuyla tekrar ederek gelişimi izle. Ön kamera aynaladıysa sol/sağ ters olabilir.'}));
    res.flags.pronation = worst.some(v=>v>12);
  }

  function bestSide(){ const sc=side=>valid.reduce((t,i)=>{const s=LMK[side],f=frames[i]; return t+[s.sh,s.hip,s.knee,s.ank].reduce((u,k)=>u+(f.lm[k].visibility??0),0);},0); return sc('L')>=sc('R')?'L':'R'; }

  function squatFront(){
    const dpf = deepFrames(midHipY);
    if(dpf.range < 0.12*legLen){ res.findings.push(finding({key:'move',title:'Squat algılanamadı',status:'info',text:'Kalça yeterince aşağı inmedi ya da kişi kadrajda değil. 3–5 tam tekrar çek.'})); return; }
    res.metrics.reps = reps(midHipY.map(y=>y==null?null:(y-dpf.top)/dpf.range),0.7,0.3);
    ['L','R'].forEach(side=>{
      const v = valgusSeries(side); const i = argmax(v, dpf.idx); const pk = v[i];
      res.metrics['valgus'+side]=pk;
      const s=LMK[side];
      if(pk>0) res.findings.push(finding({key:'valgus'+side, title:`Diz içe kaçışı (${sideTR(side)} diz)`, value:pk, unit:'°', status:statusBy(pk,8,15), frame:i, seg:[[s.hip,s.knee],[s.knee,s.ank]], rec:REC.valgus,
        text: pk>15?'Squatın dip noktasında diz belirgin şekilde içe kaçıyor. Kalça orta kası (gluteus medius) ve iniş kontrolü üzerinde çalış; ağır yük ve yüksek sıçramadan önce düzelt.':
              pk>8?'Dip noktada hafif içe kaçış var. Dizi ayak ucu yönünde tutmaya odaklan.':'Diz hizası iyi.'}));
      else res.findings.push(finding({key:'valgus'+side, title:`Diz hizası (${sideTR(side)} diz)`, value:Math.abs(pk), unit:'° dışa', status:Math.abs(pk)>12?'warn':'ok', frame:i, seg:[[s.hip,s.knee],[s.knee,s.ank]], text:Math.abs(pk)>12?'Diz belirgin şekilde dışa açılıyor; ayak açısını kontrol et.':'Diz içe kaçmıyor.'}));
    });
    const bi = argmax(midHipY, dpf.idx), f=frames[bi];
    const hipMidX=(P(f,23).x+P(f,24).x)/2, ankMidX=(P(f,27).x+P(f,28).x)/2, hw=Math.abs(P(f,23).x-P(f,24).x)||1;
    const sh = 100*(hipMidX-ankMidX)/hw;
    res.metrics.shift=sh;
    res.findings.push(finding({key:'shift', title:'Yana ağırlık kaydırma', value:Math.abs(sh), unit:'%', status:statusBy(Math.abs(sh),12,25), frame:bi, seg:[[23,24]], rec:REC.shift,
      text:Math.abs(sh)>12?'Dip noktada kalça bir tarafa kayıyor: iki bacak eşit yük almıyor olabilir. Tek bacak kuvvetini karşılaştır.':'Yük iki bacağa dengeli dağılıyor.'}));
  }

  function squatSide(){
    const side=bestSide(), s=LMK[side];
    const flex = flexSeries(side); const bi = argmax(flex, valid); const pk=flex[bi];
    if(pk==null || pk<40){ res.findings.push(finding({key:'move',title:'Squat algılanamadı',status:'info',text:'Diz yeterince bükülmedi ya da kişi kadrajda değil.'})); return; }
    res.metrics.reps = reps(flex,pk*0.7,pk*0.3); res.metrics.kneeFlex=pk;
    const f=frames[bi], hip=P(f,s.hip), knee=P(f,s.knee), ank=P(f,s.ank), shp=P(f,s.sh);
    const depth=(hip.y-knee.y)/dist(hip,knee);
    res.findings.push(finding({key:'depth', title:'Squat derinliği', value:pk, unit:'° diz fleksiyonu (tahmini 3D)', frame:bi, seg:[[s.hip,s.knee]], rec: depth< -0.25?REC.depth:[],
      status: depth>=-0.05?'ok': depth>=-0.25?'ok':'warn',
      text: depth>=-0.05?'Kalça diz hizasına ya da altına iniyor (paralel veya altı).': depth>=-0.25?'Paralele yakın derinlik.':'Yüzeysel squat. Ayak bileği ve kalça mobilitesi derinliği sınırlıyor olabilir.'}));
    const trunk=fromVertical(shp,hip), tib=fromVertical(knee,ank), diff=trunk-tib;
    res.metrics.trunkMinusTibia=diff;
    res.findings.push(finding({key:'trunk', title:'Gövde eğimi / kaval kemiği açısı', value:diff, unit:'° fark', status:statusBy(diff,15,25), frame:bi, seg:[[s.sh,s.hip],[s.knee,s.ank]], rec:REC.trunk,
      text: diff>15?'Gövde, kaval kemiğinden belirgin şekilde daha öne eğik: yük bele kayıyor. Ayak bileği mobilitesi ve topuk altı destekli (goblet) squat dene.':'Gövde ve kaval kemiği açıları uyumlu.'}));
    const st = valid.slice(0,5), hs = i=>P(frames[i],s.heel).y-P(frames[i],s.toe).y;
    const lift = pct(st.map(hs),0.5) - hs(bi);
    if(lift!=null){ res.findings.push(finding({key:'heel', title:'Topuk kalkması', value:100*lift/legLen, unit:'% bacak boyu', status: lift>0.04*legLen?'warn':'ok', frame:bi, seg:[[s.heel,s.toe]], rec:REC.heel,
      text: lift>0.04*legLen?'Dip noktada topuk yerden kalkıyor: ayak bileği dorsifleksiyonu kısıtlı olabilir.':'Topuk yerde kalıyor.'})); }
  }

  function jump(){
    const foot = frames.map(f=>f.lm? Math.max(f.lm[27].y,f.lm[28].y)*H : null);
    const ground = pct(valid.map(i=>foot[i]),0.6), thr = 0.05*legLen;
    const air = frames.map((f,i)=>valid.includes(i) && foot[i] < ground-thr);
    let best=null, cur=null;
    air.forEach((a,i)=>{ if(a){ if(!cur) cur={s:i,e:i}; else cur.e=i; } else if(cur){ if(!best||cur.e-cur.s>best.e-best.s) best=cur; cur=null; } });
    if(cur && (!best||cur.e-cur.s>best.e-best.s)) best=cur;
    if(!best || best.e-best.s<2 || best.s===0 || best.e>=frames.length-1){
      res.findings.push(finding({key:'nojump',title:'Sıçrama algılanamadı',status:'info',text:'Kalkış ve iniş net görülemedi. Kamera sabit olsun, ayaklar ve yer kadrajda kalsın; çekim sıçramadan 1 sn önce başlayıp inişten 1 sn sonra bitsin.'})); return;
    }
    const tk=(frames[best.s-1].t+frames[best.s].t)/2, ld=(frames[best.e].t+frames[best.e+1].t)/2, fl=ld-tk;
    const hcm = 100*9.81*fl*fl/8, err = 100*9.81*fl*dt/4;
    res.metrics.flight=fl; res.metrics.jumpCm=hcm;
    const plaus = fl>=0.15 && fl<=0.9;
    res.findings.push(finding({key:'height', title:'Sıçrama yüksekliği (uçuş süresinden)', value:hcm, unit:'cm', status: plaus?'info':'warn', frame:best.s+Math.floor((best.e-best.s)/2),
      text: plaus?`Uçuş süresi ${Math.round(fl*1000)} ms. Kare hızına bağlı belirsizlik yaklaşık ±${Math.max(1,Math.round(err))} cm. Kıyaslama için hep aynı kamera ve çekim ayarını kullan.${opts.jt?` Hedefin: ${opts.jt} cm.`:''}`:'Uçuş süresi gerçekçi aralığın dışında; ölçüm hatalı olabilir. Yeniden çek.'}));
    if(plaus) res.flags.jumpCm = Math.round(hcm*10)/10;
    const ic = best.e+1, win = valid.filter(i=>i>=ic && frames[i].t<=frames[ic].t+0.4);
    if(!win.length) return;
    if(view==='back'){
      let worst=0;
      ['L','R'].forEach(side=>{ const v=valgusSeries(side), i=argmax(v,win), pk=v[i], s=LMK[side]; worst=Math.max(worst,pk||0);
        res.findings.push(finding({key:'lv'+side, title:`İnişte diz içe kaçışı (${sideTR(side)})`, value:Math.max(0,pk), unit:'°', status:statusBy(pk,8,12), frame:i, seg:[[s.hip,s.knee],[s.knee,s.ank]], rec:REC.valgus,
          text: pk>12?'İnişte diz belirgin içe kaçıyor; ön çapraz bağ ve diz önü sorunlarıyla ilişkili bir örüntü.': pk>8?'İnişte hafif içe kaçış.':'İnişte diz hizası iyi.'})); });
      ['L','R'].forEach(side=>varusCheck(side, win, 'iniş'));
      const pr=['L','R'].map(side=>pronFinding(side, win, 'iniş')).filter(v=>v!=null);
      res.flags.landingRisk = worst>12; res.flags.pronation = pr.some(v=>v>12);
    } else if(view==='front'){
      let worst=0;
      ['L','R'].forEach(side=>{
        const v=valgusSeries(side), i=argmax(v,win), pk=v[i]; const s=LMK[side]; worst=Math.max(worst,pk||0);
        res.findings.push(finding({key:'lv'+side, title:`İnişte diz içe kaçışı (${sideTR(side)})`, value:Math.max(0,pk), unit:'°', status:statusBy(pk,8,12), frame:i, seg:[[s.hip,s.knee],[s.knee,s.ank]], rec:REC.valgus,
          text: pk>12?'İnişte diz belirgin şekilde içe kaçıyor. Bu, ön çapraz bağ ve diz önü sorunlarıyla ilişkili bir hareket örüntüsüdür. Yüksek etkili sıçramalar düzelene kadar programdan çıkarıldı.': pk>8?'İnişte hafif içe kaçış. İniş drillerine devam.':'İniş hizası iyi.'}));
      });
      ['L','R'].forEach(side=>varusCheck(side, win, 'iniş'));
      res.flags.landingRisk = worst>12;
    } else {
      const side=bestSide(), flex=flexSeries(side), s=LMK[side];
      const icF = flex[ic] ?? flex[win[0]], i=argmax(flex,win), pk=flex[i], disp=pk-icF;
      res.metrics.icFlex=icF; res.metrics.landDisp=disp;
      res.findings.push(finding({key:'stiff', title:'İniş yumuşaklığı (diz bükülme miktarı)', value:disp, unit:'°', status: disp<45?'warn':'ok', frame:i, seg:[[s.hip,s.knee],[s.knee,s.ank]], rec:REC.stiff,
        text: disp<45?'İnişte diz yeterince bükülmüyor (sert iniş). Darbe eklemlere biniyor; sessiz, yumuşak iniş çalış.':'İnişte darbe yeterli diz bükülmesiyle emiliyor.'}));
      if(icF!=null) res.findings.push(finding({key:'ic', title:'Yere temas anında diz açısı', value:icF, unit:'° fleksiyon', status: icF<20?'warn':'ok', frame:ic, seg:[[s.hip,s.knee],[s.knee,s.ank]], rec: icF<20?REC.stiff:[],
        text: icF<20?'Yere neredeyse düz dizle temas ediliyor.':'Temas anında diz bükülü.'}));
    }
  }

  function sls(){
    const mAnk = side=>mean(valid.map(i=>P(frames[i],LMK[side].ank).y));
    const st = mAnk('L')>=mAnk('R')?'L':'R', ot=st==='L'?'R':'L', s=LMK[st], o=LMK[ot];
    const y = frames.map(f=>f.lm? f.lm[s.hip].y*H : null);
    const dpf = deepFrames(y);
    if(dpf.range < 0.06*legLen){ res.findings.push(finding({key:'move',title:'Hareket algılanamadı',status:'info',text:'Tek bacak squat derinliği çok az ya da kişi kadrajda değil.'})); return; }
    res.metrics.stance=st;
    varusCheck(st, dpf.idx, 'tek bacak');
    const v=valgusSeries(st), i=argmax(v,dpf.idx), pk=v[i];
    res.findings.push(finding({key:'slsv', title:`Diz içe kaçışı (${sideTR(st)} bacak, tek bacak)`, value:Math.max(0,pk), unit:'°', status:statusBy(pk,10,16), frame:i, seg:[[s.hip,s.knee],[s.knee,s.ank]], rec:REC.valgus,
      text: pk>16?'Tek bacakta diz belirgin içe kaçıyor: koşucularda diz önü ağrısı ve IT band sorunlarıyla ilişkili bir örüntü.': pk>10?'Hafif içe kaçış.':'Diz kontrolü iyi.'}));
    const drop = idx=>{ const f=frames[idx], a=P(f,s.hip), b=P(f,o.hip); return deg(Math.atan2(b.y-a.y, Math.abs(b.x-a.x))); };
    const dser = frames.map((f,k)=>dpf.idx.includes(k)?drop(k):null), j=argmax(dser,dpf.idx), pd=dser[j];
    res.findings.push(finding({key:'pelvic', title:'Pelvis düşüşü (karşı kalça)', value:Math.max(0,pd), unit:'°', status:statusBy(pd,6,10), frame:j, seg:[[23,24]], rec:REC.pelvic,
      text: pd>6?'Destek bacağının karşı tarafındaki kalça aşağı düşüyor: kalça orta kası (gluteus medius) zayıflığı belirtisi olabilir.':'Pelvis seviyesi korunuyor.'}));
    const f=frames[i], ms={x:(P(f,11).x+P(f,12).x)/2,y:(P(f,11).y+P(f,12).y)/2}, mh={x:(P(f,23).x+P(f,24).x)/2,y:(P(f,23).y+P(f,24).y)/2};
    const lean=fromVertical(ms,mh);
    res.findings.push(finding({key:'lean', title:'Gövdenin yana eğilmesi', value:lean, unit:'°', status:statusBy(lean,10,15), frame:i, seg:[[11,23],[12,24]], rec:REC.pelvic,
      text: lean>10?'Dengeyi gövdeyi yana eğerek sağlıyorsun; kalça kontrolü yetersiz olabilir.':'Gövde dik.'}));
    res.findings.push(finding({key:'note', title:'Taraf bilgisi', status:'info', text:'Ön kamerada görüntü aynalanmış olabilir; sol/sağ etiketleri ters görünebilir. Her iki bacağı ayrı ayrı test edip karşılaştır.'}));
  }

  function posture(){
    const f=frames[0]; if(!f || !f.lm){ res.findings.push(finding({key:'none',title:'Kişi bulunamadı',status:'info',text:'Fotoğrafta tüm vücut net görünmeli.'})); return; }
    res.reliable=true;
    if(view==='front'){
      if(!ok(f,[11,12,23,24])){ res.reliable=false; res.findings.push(finding({key:'conf',title:'Omuz ve kalça net değil',status:'info',text:'Tüm vücudun göründüğü, iyi ışıklı yeni bir fotoğraf çek.'})); return; }
      const tilt=(a,b)=>{ const A=P(f,a),B=P(f,b); return deg(Math.atan2(B.y-A.y, Math.abs(B.x-A.x))); };
      const sh=tilt(11,12), pv=tilt(23,24);
      res.metrics.shoulderTilt=sh; res.metrics.pelvisTilt=pv;
      const same = Math.sign(sh)===Math.sign(pv) && Math.abs(Math.abs(sh)-Math.abs(pv))<1.5 && Math.abs(sh)>1.5;
      res.findings.push(finding({key:'sht', title:'Omuz seviyesi farkı', value:Math.abs(sh), unit:'°', status:statusBy(Math.abs(sh),2.5,5), frame:0, seg:[[11,12]], rec:REC.tilt,
        text: Math.abs(sh)>2.5?'Bir omuz diğerinden alçakta görünüyor. Çanta taşıma, tek taraflı alışkanlıklar ya da baskın kol etkili olabilir.':'Omuzlar yaklaşık aynı seviyede.'}));
      res.findings.push(finding({key:'pvt', title:'Kalça (pelvis) seviyesi farkı', value:Math.abs(pv), unit:'°', status:statusBy(Math.abs(pv),2.5,5), frame:0, seg:[[23,24]], rec:REC.pelvic,
        text: Math.abs(pv)>2.5?'Kalçalar arasında seviye farkı görünüyor. Fiziksel bacak uzunluğu farkı şüphesi varsa uzmana ölçtür.':'Kalça seviyesi dengeli.'}));
      if(same) res.findings.push(finding({key:'cam',title:'Telefon eğik olabilir',status:'info',text:'Omuz ve kalça aynı yöne, aynı miktarda eğik: bu çoğunlukla telefonun eğik tutulmasından kaynaklanır. Telefonu dik tutup tekrar dene.'}));
    } else {
      const side = ['L','R'].map(sd=>({sd, v:(f.lm[LMK[sd].ear].visibility??0)+(f.lm[LMK[sd].sh].visibility??0)})).sort((a,b)=>b.v-a.v)[0].sd;
      const s=LMK[side], ear=P(f,s.ear), shp=P(f,s.sh), nose=P(f,0);
      if(ear.v<0.4||shp.v<0.4){ res.reliable=false; res.findings.push(finding({key:'conf',title:'Kulak ve omuz net değil',status:'info',text:'Yandan, saçın kulağı kapatmadığı yeni bir fotoğraf çek.'})); return; }
      const fwd = Math.sign(nose.x-ear.x)||1, dx=(ear.x-shp.x)*fwd;
      const cva = dx<=0 ? 90 : deg(Math.atan2(shp.y-ear.y, dx));
      res.metrics.cva=cva;
      res.findings.push(finding({key:'cva', title:'Baş pozisyonu (yaklaşık kraniovertebral açı)', value:cva, unit:'°', status: cva<40?'risk': cva<50?'warn':'ok', frame:0, seg:[[s.ear,s.sh]], rec:REC.head,
        text: cva<50?'Baş, omuz hizasının önünde (öne kaymış baş eğilimi). Omuz noktası boyun omuru yerine kullanıldığı için değer yaklaşıktır. Ekran yüksekliği ve sık hareket molası en pratik çözümdür.':'Baş omuz hizasına yakın.'}));
    }
    res.findings.push(finding({key:'pinfo',title:'Bilgi',status:'info',text:'Duruş ile ağrı arasındaki ilişki zayıftır; bu sonuçlar teşhis değil, eğilimdir. Ağrın varsa fizyoterapiste görün.'}));
  }
}

/* ---------- Çizim ---------- */
/* Analiz üstü iskelet: ince çizgi yerine hacimli, sol/sağ renkli, eklem halkalı çizim.
   Sol taraf mavi, sağ taraf turuncu, gövde beyaz; hatalı segment kırmızı ve parlayan. */
const SKEL = {
  torso:[11,12,24,23],
  seg:[[11,13,'L'],[13,15,'L'],[12,14,'R'],[14,16,'R'],[23,25,'L'],[25,27,'L'],[24,26,'R'],[26,28,'R'],
       [27,29,'L'],[29,31,'L'],[27,31,'L'],[28,30,'R'],[30,32,'R'],[28,32,'R'],[11,12,'C'],[23,24,'C'],[11,23,'L'],[12,24,'R']],
  joints:[[11,'L'],[12,'R'],[13,'L'],[14,'R'],[15,'L'],[16,'R'],[23,'L'],[24,'R'],[25,'L'],[26,'R'],[27,'L'],[28,'R']],
  col:{L:'#5B9BFF',R:'#FFA24C',C:'#FFFFFF'}
};
function drawPose(ctx, lm, W, H, hl=[]){
  ctx.clearRect(0,0,W,H);
  if(!lm) return;
  const ok = i => lm[i] && (lm[i].visibility??1) >= 0.3, P = i => [lm[i].x*W, lm[i].y*H];
  const hs = new Set(hl.map(p=>p.join('-'))), bad = (a,b) => hs.has(a+'-'+b)||hs.has(b+'-'+a);
  // ölçek: omuz genişliği (yoksa kare boyu)
  let sw = ok(11)&&ok(12) ? Math.hypot(P(11)[0]-P(12)[0], P(11)[1]-P(12)[1]) : 0;
  if(sw < W*0.04) sw = Math.min(W,H)*0.18;
  const lw = Math.max(3, Math.min(sw*0.09, W/60));
  ctx.save(); ctx.lineCap='round'; ctx.lineJoin='round';
  // gövde
  if(SKEL.torso.every(ok)){
    ctx.beginPath(); SKEL.torso.forEach((k,n)=>{ const [x,y]=P(k); n?ctx.lineTo(x,y):ctx.moveTo(x,y); }); ctx.closePath();
    ctx.fillStyle='rgba(255,255,255,.14)'; ctx.fill();
  }
  // baş
  if(ok(0)){
    const [x,y]=P(0), r=sw*0.3;
    ctx.beginPath(); ctx.arc(x,y,r,0,7); ctx.fillStyle='rgba(255,255,255,.12)'; ctx.fill();
    ctx.lineWidth=lw*0.7; ctx.strokeStyle='rgba(0,0,0,.35)'; ctx.stroke(); ctx.lineWidth=lw*0.45; ctx.strokeStyle='#fff'; ctx.stroke();
  }
  const line = (a,b,w,c) => { const A=P(a),B=P(b); ctx.lineWidth=w; ctx.strokeStyle=c; ctx.beginPath(); ctx.moveTo(A[0],A[1]); ctx.lineTo(B[0],B[1]); ctx.stroke(); };
  const segs = SKEL.seg.filter(([a,b])=>ok(a)&&ok(b));
  // 1) koyu gölge (her zeminde okunur)  2) renkli dolgu  3) ince parlak çekirdek
  segs.forEach(([a,b])=>line(a,b,lw*1.9,'rgba(10,14,20,.45)'));
  segs.forEach(([a,b,sd])=>{ if(bad(a,b)) return; line(a,b,lw,SKEL.col[sd]); });
  segs.forEach(([a,b])=>{ if(bad(a,b)) return; line(a,b,lw*0.28,'rgba(255,255,255,.55)'); });
  // hatalı segmentler: kırmızı, parlayan, en üstte
  ctx.shadowColor='rgba(255,59,78,.9)'; ctx.shadowBlur=lw*3;
  segs.forEach(([a,b])=>{ if(bad(a,b)) line(a,b,lw*1.5,'#FF3B4E'); });
  ctx.shadowBlur=0;
  // eklemler: beyaz merkez + renkli halka
  SKEL.joints.forEach(([k,sd])=>{ if(!ok(k)) return; const [x,y]=P(k), r=lw*0.85;
    const red=[...hs].some(h=>h.split('-').includes(String(k)));
    ctx.beginPath(); ctx.arc(x,y,r*1.55,0,7); ctx.fillStyle='rgba(10,14,20,.5)'; ctx.fill();
    ctx.beginPath(); ctx.arc(x,y,r*1.2,0,7); ctx.fillStyle=red?'#FF3B4E':SKEL.col[sd]; ctx.fill();
    ctx.beginPath(); ctx.arc(x,y,r*0.6,0,7); ctx.fillStyle='#fff'; ctx.fill();
  });
  ctx.restore();
}

function liveMetrics(lm, wl, W, H){
  if(!lm) return null;
  const P=i=>({x:lm[i].x*W,y:lm[i].y*H}), Wp=i=>wl?{x:wl[i].x,y:wl[i].y,z:wl[i].z}:P(i);
  const mid={x:(P(23).x+P(24).x)/2,y:(P(23).y+P(24).y)/2};
  const out={};
  ['L','R'].forEach(sd=>{ const s=LMK[sd]; if((lm[s.knee].visibility??0)<0.5||(lm[s.ank].visibility??0)<0.5) return;
    out['v'+sd]=valgusAt(P(s.hip),P(s.knee),P(s.ank),mid); out['f'+sd]=180-ang(Wp(s.hip),Wp(s.knee),Wp(s.ank)); });
  return out;
}
