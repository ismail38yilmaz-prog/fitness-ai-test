/* Vücut analizi ve beslenme
   - Yağ oranı: ABD Donanması (Navy) çevre formülü. Çevreler mezurayla girilir ya da önden + yandan fotoğrafın
     siluetinden (MediaPipe segmentasyon maskesi) elips yaklaşımıyla tahmin edilir. BMI tabanlı Deurenberg
     formülü yalnızca makullük kontrolü için kullanılır.
   - Enerji: Mifflin-St Jeor (yağ oranı varsa Katch-McArdle) + adım + plandaki antrenmanlar.
   - Makrolar: protein 1,6–2,2 g/kg (ISSN), yağ ≥0,8 g/kg ve ≥%20 enerji, kalan karbonhidrat; dayanıklılık
     branşlarında antrenman günü karbonhidrat alt sınırı. */

const BODY_MET = { // branş → [MET, dk] tipik seans (net hesapta 1 MET dinlenme düşülür)
  strength:[5,60], running:[9,50], cycling:[7.5,75], swimming:[7,50], triathlon:[8,60],
  football:[7.5,75], basketball:[7,70], volleyball:[5,70], tennis:[7,70], posture:[3,30]
};
const ENDURANCE = ['running','cycling','swimming','triathlon'];

function navyBF(sex, hCm, waist, neck, hip){
  const L = Math.log10;
  if(!(hCm>0 && waist>0 && neck>0)) return null;
  if(sex==='k'){ if(!(hip>0) || waist+hip-neck<=0) return null;
    return 495/(1.29579 - 0.35004*L(waist+hip-neck) + 0.22100*L(hCm)) - 450; }
  if(waist-neck<=0) return null;
  return 495/(1.0324 - 0.19077*L(waist-neck) + 0.15456*L(hCm)) - 450;
}
function deurenbergBF(sex, hCm, kg, age){
  if(!(hCm>0 && kg>0)) return null;
  const bmi = kg/((hCm/100)**2);
  return 1.20*bmi + 0.23*(+age||30) - 10.8*(sex==='k'?0:1) - 5.4;
}
function ellipseC(w, d){ const a=w/2, b=d/2; return Math.PI*(3*(a+b) - Math.sqrt((3*a+b)*(a+3*b))); }

/* Maskeden bir satırda gövde genişliği: merkez sütunu içeren kesintisiz parça (piksel) */
function maskRun(mask, W, H, y, cx){
  y = Math.max(0, Math.min(H-1, Math.round(y))); cx = Math.max(0, Math.min(W-1, Math.round(cx)));
  const on = x => mask[y*W+x] > 127;
  if(!on(cx)){ // merkez boşsa yakında gövde ara
    let f=-1; for(let k=1;k<W*0.05;k++){ if(cx-k>=0&&on(cx-k)){f=cx-k;break;} if(cx+k<W&&on(cx+k)){f=cx+k;break;} }
    if(f<0) return null; cx=f; }
  let l=cx, r=cx; while(l>0 && on(l-1)) l--; while(r<W-1 && on(r+1)) r++;
  return {l, r, w:r-l+1};
}
function bandRun(mask, W, H, y0, y1, cx, pick){ // bant içinde en geniş/en dar satır
  let best=null; const n=Math.max(3, Math.round(Math.abs(y1-y0)));
  for(let k=0;k<=n;k++){ const y=y0+(y1-y0)*k/n, r=maskRun(mask,W,H,y,cx); if(!r) continue;
    if(!best || (pick==='max'? r.w>best.w : r.w<best.w)) best={...r, y}; }
  return best;
}

/* Tek fotoğraftan ölçüler: lm normalize landmarklar, mask Uint8 (W*H, 0–255) */
function silhouette(lm, mask, W, H, hCm, view){
  if(!lm) return {err:'Kişi bulunamadı. Tüm vücut kadrajda, iyi ışıkta tekrar çek.'};
  const P = i => ({x:lm[i].x*W, y:lm[i].y*H, v:lm[i].visibility??1});
  const need=[0,11,12,23,24,27,28];
  if(need.some(i=>P(i).v<0.4)) return {err:'Baştan ayağa tüm vücut net görünmeli.'};
  const sh = (P(11).y+P(12).y)/2, hp=(P(23).y+P(24).y)/2, t=hp-sh;
  const cx = view==='front' ? (P(23).x+P(24).x)/2 : (P(23).x+P(24).x)/2;
  // boy: maskenin baş üstünden topuk/ayak altına
  const headX = P(0).x; let top=-1;
  for(let y=0;y<H && top<0;y++){ for(let x=Math.max(0,Math.round(headX-W*0.06)); x<Math.min(W,Math.round(headX+W*0.06)); x++){ if(mask[y*W+x]>127){ top=y; break; } } }
  const footIdx=[27,28,29,30,31,32].filter(i=>lm[i]).map(i=>P(i).y), bottom=Math.max(...footIdx)+0.012*H;
  if(top<0 || bottom-top < H*0.4) return {err:'Vücut kadrajın en az yarısını kaplamalı; telefonu biraz yaklaştır.'};
  const cmPx = hCm/(bottom-top);
  const mouthY = lm[9]&&lm[10] ? (P(9).y+P(10).y)/2 : sh-0.25*t;
  const neckY = sh - 0.42*(sh-mouthY);
  const neck = maskRun(mask,W,H,neckY, view==='front'?(P(11).x+P(12).x)/2:P(0).x*0.3+cx*0.7);
  const waistM = bandRun(mask,W,H, hp-0.26*t, hp-0.16*t, cx, 'max');  // göbek hizası (erkek Navy)
  const waistN = bandRun(mask,W,H, hp-0.48*t, hp-0.18*t, cx, 'min');  // en dar bel (kadın Navy)
  const hipB  = bandRun(mask,W,H, hp, hp+0.28*t, cx, 'max');
  const warn=[];
  if(view==='front'){ // kollar gövdeye değiyorsa genişlik şişer
    const wr=[15,16].map(i=>P(i)), bw=waistM? waistM.w : 0;
    if(waistM && wr.some(p=>p.x>waistM.l-0.02*W && p.x<waistM.r+0.02*W && p.y>sh && p.y<hp+0.3*t)) warn.push('Kollar gövdeye yakın; bel genişliği fazla ölçülmüş olabilir. Kolları yana aç (A duruşu).');
  }
  const cm = r => r ? r.w*cmPx : null;
  return {cmPx, neck:cm(neck), waistM:cm(waistM), waistN:cm(waistN), hip:cm(hipB), warn,
    rows:{neck:neck&&{...neck,y:neckY}, waist:waistM, hip:hipB}};
}

function bodyFromPhotos(front, side, sex){
  if(!front || !side || front.err || side.err) return null;
  const sel = sex==='k' ? 'waistN' : 'waistM';
  const c = (a,b) => a&&b ? ellipseC(a,b) : null;
  // boyun kesiti yuvarlağa yakın; kalça/bel elips
  return { neck: c(front.neck, side.neck), waist: c(front[sel], side[sel]), hip: c(front.hip, side.hip),
    warn:[...front.warn, ...side.warn] };
}

/* Tüm girdileri birleştir → yağ oranı kararı */
function bodyComp(p, b){
  const h=+b.height, kg=+p.weight, sex=p.sex;
  const tape = navyBF(sex, h, +b.waist, +b.neck, +b.hip);
  const cam = b.cam ? navyBF(sex, h, b.cam.waist, b.cam.neck, b.cam.hip) : null;
  const deur = deurenbergBF(sex, h, kg, p.age);
  let bf=null, src='', err=null, note=[];
  if(tape!=null){ bf=tape; src='mezura'; err=3.5;
    if(cam!=null && Math.abs(cam-tape)>5) note.push(`Kamera tahmini (%${cam.toFixed(1)}) mezura ölçünden ${Math.abs(cam-tape).toFixed(0)} puan farklı; mezura ölçüsü esas alındı.`); }
  else if(cam!=null){ bf=cam; src='kamera'; err=5;
    if(deur!=null && Math.abs(cam-deur)>10) { note.push('Kamera tahmini boy-kilo tahmininden çok farklı: kıyafet bol olabilir ya da kollar gövdeye değiyor. Dar kıyafetle tekrar çek ya da mezurayla bel ve boyun ölç.'); err=7; } }
  else if(deur!=null){ bf=deur; src='boy-kilo'; err=6;
    note.push('Sadece boy-kiloya dayalı kaba tahmin; kaslı sporcularda yağ oranını olduğundan yüksek gösterir. Mezura ya da fotoğraf ekle.'); }
  if(bf!=null) bf=Math.max(3, Math.min(60, bf));
  const bmi = h>0&&kg>0 ? kg/((h/100)**2) : null;
  return {bf, src, err, cam, tape, deur, bmi, note, lbm: bf!=null&&kg>0 ? kg*(1-bf/100) : null};
}
function bfBand(sex, bf){
  const t = sex==='k' ? [[14,'çok düşük'],[21,'sporcu'],[25,'fit'],[32,'ortalama'],[99,'yüksek']] : [[6,'çok düşük'],[14,'sporcu'],[18,'fit'],[25,'ortalama'],[99,'yüksek']];
  return t.find(([m])=>bf<m)[1];
}

/* Enerji ve makrolar: training günleri plandaki antrenmanlardan */
function nutrition(p, b, comp, trainDays){
  const kg=+p.weight, h=+b.height, age=+p.age||30, sex=p.sex;
  if(!(kg>0 && h>0)) return null;
  const bmr = comp && comp.lbm ? 370 + 21.6*comp.lbm : 10*kg + 6.25*h - 5*age + (sex==='k'?-161:5);
  const steps = Math.max(0, +b.steps||6000);
  const base = bmr*1.15 + steps*0.0005*kg;              // günlük yaşam + besinlerin termik etkisi + adım
  const [met, dk] = BODY_MET[p.branch] || [6,60];
  const ex = Math.max(0, (met-1)*kg*dk/60);              // net antrenman harcaması
  const nTrain = Math.max(0, Math.min(7, trainDays));
  const lowBF = comp && comp.bf!=null && (sex==='k' ? comp.bf<16 : comp.bf<9);
  let goal = b.goal || 'keep', warn=[];
  if(goal==='cut' && lowBF){ goal='keep'; warn.push('Yağ oranın zaten düşük; kalori açığı performansı ve sağlığı bozabilir. Hedef "koru" olarak hesaplandı.'); }
  const adj = goal==='cut' ? -Math.min(500, 0.2*(base+ex*nTrain/7)) : goal==='gain' ? 0.08*(base+ex*nTrain/7) : 0;
  const floor = sex==='k' ? 1400 : 1700;
  const day = train => {
    let kcal = Math.round((base + (train?ex:0) + adj)/10)*10;
    if(kcal<floor){ kcal=floor; }
    const pK = goal==='cut' ? 2.0 : goal==='gain' ? 1.8 : 1.7;
    const highBF = comp && comp.bf!=null && (sex==='k' ? comp.bf>32 : comp.bf>25);
    const pro = Math.round(highBF && comp.lbm ? comp.lbm*2.3 : kg*pK);
    let fat = Math.round(Math.max(0.8*kg, 0.2*kcal/9));
    let carb = Math.round((kcal - pro*4 - fat*9)/4);
    if(carb < 2*kg){ fat = Math.round(Math.max(0.6*kg, (kcal - pro*4 - 2*kg*4)/9)); carb = Math.round((kcal - pro*4 - fat*9)/4); }
    return {kcal, pro, fat, carb};
  };
  const T=day(true), R=day(false);
  const cMin = ENDURANCE.includes(p.branch) ? 4 : ['football','basketball','volleyball','tennis'].includes(p.branch) ? 3.5 : 2.5;
  if(T.carb < cMin*kg*0.9) warn.push(`Antrenman günü karbonhidratın ${(T.carb/kg).toFixed(1)} g/kg; branşın için önerilen en az ~${cMin} g/kg. Kalori açığını antrenman günlerinde azaltmayı düşün.`);
  if(T.kcal===floor || R.kcal===floor) warn.push('Hesap güvenli alt sınıra takıldı; daha düşük kaloriye inme.');
  const week = (T.kcal*nTrain + R.kcal*(7-nTrain))/7;
  const tdee = (base*7 + ex*nTrain)/7;
  const kgWeek = (week - tdee)*7/7700;
  return {bmr:Math.round(bmr), tdee:Math.round(tdee), train:T, rest:R, nTrain, goal, kgWeek, warn,
    perMeal: Math.round(0.4*kg), water: Math.round(kg*35/100)/10, steps};
}
