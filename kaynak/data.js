/* FormCoach — egzersiz kütüphanesi ve branş tanımları
   Kurallar:
   - s: hareketin yüklediği bölgeler (şu an ağrı olan bölgeyle eşleşirse hareket alternatifiyle değişir)
   - alt: ağrı/kısıt durumunda yerine geçecek hareket
   - hi: yüksek etkili pliometri (başlangıç seviyesinde ve 3D iniş testinde risk görülünce kilitlenir)
   - n: ekipmana göre isim (gym = salon, home = dambıl/lastik, none = ekipmansız)
*/
const EX = {
  squat:   {n:{gym:'Back squat',home:'Goblet squat (dambıl)',none:'Tempolu squat (3 sn iniş)'},s:['knee'],alt:'spanish',c:'Dizler ayak uçlarıyla aynı yönde; topuklar yerde.'},
  trapdl:  {n:{gym:'Trap bar deadlift',home:'Dambıl sumo deadlift',none:'Tek bacak RDL (vücut ağırlığı)'},s:['lowback'],alt:'hipthrust',c:'Sırt nötr, itiş yerden.'},
  rdl:     {n:{gym:'Romanian deadlift (barbell)',home:'Dambıl RDL',none:'Tek bacak RDL (vücut ağırlığı)'},s:['hamstring','lowback'],alt:'bridgeIso',c:'Kalçadan menteşe; diz hafif bükülü, bel düz.'},
  split:   {n:{gym:'Bulgarian split squat (dambıl)',home:'Bulgarian split squat (dambıl)',none:'Bulgarian split squat'},s:['knee'],alt:'spanish',c:'Ön diz ayak ucu hizasında, pelvis düz.'},
  stepup:  {n:{gym:'Ağırlıklı step-up',home:'Dambıl step-up',none:'Yüksek basamağa step-up'},s:['knee'],alt:'spanish',c:'İtişi öndeki bacak yapar, arka ayakla sıçrama yok.'},
  calf:    {n:{gym:'Tek bacak calf raise (ağırlıklı)',home:'Tek bacak calf raise (dambıl)',none:'Tek bacak calf raise (basamakta)'},s:['achilles'],alt:'calfIso',c:'3 sn iniş, tam hareket açıklığı.'},
  calfIso: {n:{all:'İzometrik calf raise tutuşu (ağrısız seviyede)'},s:[],c:'Ağrı 10 üzerinden 3’ü geçmemeli.'},
  spanish: {n:{all:'İzometrik duvar oturuşu / Spanish squat'},s:[],c:'Diz önü ağrısında ağrıyı yatıştırmaya yardımcı izometrik çalışma.'},
  bridgeIso:{n:{all:'İzometrik glute bridge tutuşu'},s:[],c:'Kalçayı sık, beli kavislendirme.'},
  hipthrust:{n:{gym:'Barbell hip thrust',home:'Dambıl hip thrust',none:'Tek bacak glute bridge'},s:[],c:'Üstte 1 sn sık.'},
  nordic:  {n:{all:'Nordic hamstring curl (ayaklar sabit)'},s:['hamstring'],alt:'bridgeIso',c:'İnişi olabildiğince yavaş kontrol et; ellerle yakala.'},
  copen:   {n:{all:'Copenhagen adduktor plank (kısa kol)'},s:['groin'],alt:'adductIso',c:'Diz destekli versiyonla başla.'},
  adductIso:{n:{all:'İzometrik adduktor sıkıştırma (top/yastık)'},s:[],c:'5 sn sık, 5 sn bırak.'},
  latwalk: {n:{gym:'Lastikle yan yürüyüş',home:'Lastikle yan yürüyüş',none:'Yan yatarak bacak açma'},s:[],c:'Dizler içe kaçmasın; kalça orta kası (gluteus medius).'},
  slrdl:   {n:{all:'Tek bacak RDL + denge'},s:['hamstring'],alt:'bridgeIso',c:'Pelvis düz kalsın, dönmesin.'},
  pullup:  {n:{gym:'Barfiks / lat pulldown',home:'Dambıl tek kol row',none:'Inverted row (masa/bar)'},s:['shoulder'],alt:'row',c:'Kürek kemiklerini aşağı-geri çek.'},
  row:     {n:{gym:'Kablo row',home:'Dambıl row',none:'Havlu ile inverted row'},s:[],c:'Göğüs açık, dirsek gövdeye yakın.'},
  push:    {n:{gym:'Bench press',home:'Dambıl göğüs press',none:'Şınav'},s:['shoulder'],alt:'pushIso',c:'Kürek kemikleri sabit, dirsek ~45°.'},
  pushIso: {n:{all:'Duvar şınavı (ağrısız açıda)'},s:[],c:'Ağrısız hareket açıklığında kal.'},
  ohp:     {n:{gym:'Overhead press',home:'Dambıl omuz press',none:'Pike şınav'},s:['shoulder'],alt:'landmine',c:'Kaburgaları aşağıda tut.'},
  landmine:{n:{gym:'Landmine press',home:'Yarım diz tek kol dambıl press (eğik)',none:'Eğik şınav'},s:[],c:'Omuza dost press açısı.'},
  er:      {n:{gym:'Kablo ile omuz dış rotasyonu',home:'Lastik ile omuz dış rotasyonu',none:'Yan yatarak dış rotasyon (su şişesi)'},s:[],c:'Dirsek gövdeye sabit; yavaş dönüş.'},
  ytw:     {n:{all:'Y-T-W (yüzüstü, hafif)'},s:[],c:'Kürek kemiği kontrolü.'},
  pallof:  {n:{gym:'Pallof press (kablo)',home:'Pallof press (lastik)',none:'Side plank'},s:[],c:'Gövde dönmeye direnç gösterir.'},
  deadbug: {n:{all:'Dead bug'},s:[],c:'Bel yere yapışık.'},
  sideplank:{n:{all:'Side plank (kalça kaldırmalı)'},s:[],c:'Omuz-kalça-ayak tek çizgi.'},
  birddog: {n:{all:'Bird dog'},s:[],c:'Pelvis sabit, yavaş.'},
  wristecc:{n:{gym:'Dambıl bilek ekstansiyonu (eksantrik)',home:'Dambıl bilek ekstansiyonu (eksantrik)',none:'Lastik/su şişesi ile bilek ekstansiyonu (eksantrik)'},s:[],c:'Tenisçi dirseğine karşı; 3–4 sn iniş.'},
  halfsq:  {n:{gym:'Half squat (barbell, diz ~90°)',home:'Ağır goblet squat (dambıl)',none:'Tek bacak box squat'},s:['knee'],alt:'spanish',c:'Diz ~90°’ye kadar in, yukarı patlayıcı it.'},
  mbchest: {n:{gym:'Sağlık topu göğüs pası (duvara)',home:'Sağlık topu göğüs pası (duvara)',none:'Patlayıcı şınav (dizler yerde)'},s:['shoulder'],alt:'pushIso',c:'Kolları hızla it, dönen topu yakala.'},
  copen:   {n:{all:'Copenhagen adduktor plank (kısa kol, diz destekli)'},s:['groin'],alt:'clam',c:'Üstteki dizin sehpada, alttaki bacak havada; kalçayı kaldır, gövde düz. Kasık ağrısında yapma.'},
  tibraise:{n:{all:'Tibialis raise (sırt duvara, ayak ucu kaldırma)'},s:[],c:'Sırtını duvara yasla, topuklar duvardan 30 cm önde; ayak uçlarını yukarı kaldır, yavaş indir. Kaval kemiği önündeki kası çalıştırır.'},
  soleus:  {n:{all:'Bükük diz calf raise (soleus)'},s:['achilles'],alt:'calfIso',c:'Dizler hafif bükük kalsın; topukları yükselt, 3 saniyede indir. Baldırın derin kası (soleus) koşuda en çok yük taşıyan kastır.'},
  shortfoot:{n:{all:'Kısa ayak egzersizi (short foot)'},s:[],c:'Parmakları kıvırmadan başparmak kökünü topuğa doğru çek, ayak kemerini yükselt; 5 sn tut.'},
  clam:    {n:{gym:'Clamshell (lastikli)',home:'Clamshell (lastikli)',none:'Clamshell'},s:[],c:'Yan yat, topuklar bitişik, üst dizi aç; pelvis geriye dönmesin.'},
  kbsnatch:{n:{all:'Kettlebell snatch (tek kol)'},s:['shoulder','lowback'],alt:'kbswing',c:'Güç kalçadan: menteşe → kalça itişi → kettlebell başın üstünde kilit; bilek düz, bel yuvarlanmaz.'},
  kbpress: {n:{all:'Kettlebell push press (tek kol)'},s:['shoulder'],alt:'landmine',c:'Dizleri hafif bük, bacakla it, kolla kilitle; kaburgalar aşağıda.'},
  kbfront: {n:{all:'Kettlebell front squat (rack pozisyonu)'},s:['knee'],alt:'spanish',c:'Kettlebell göğüste, dirsekler içeride; dik gövdeyle derin in.'},
  kbrow:   {n:{all:'Tek kol kettlebell row'},s:[],c:'Sırt düz, kettlebell kalçaya doğru; gövde dönmesin.'},
  farmer:  {n:{all:'Farmer walk (kettlebell taşıma)'},s:[],c:'Dik dur, omuzlar geride, kısa ve hızlı adımlar; kavrama kuvveti ve gövde.'},
  kbswing: {n:{all:'Kettlebell swing (iki el)'},s:['lowback'],alt:'hipthrust',c:'Squat değil menteşe: kalçayı geri it, sonra patlayıcı şekilde öne it; kollar sadece taşır.'},
  slbal:   {n:{all:'Tek bacak denge (yastık/BOSU üstünde ya da gözler kapalı)'},s:['ankle'],alt:'ankle',c:'Diz hafif bükülü, pelvis düz; ayak bileği küçük düzeltmelerle dengeyi tutar.'},
  // Koşu drilleri
  askip:   {n:{all:'A-skip'},s:[],c:'Dizi kalça hizasına çek, ayağı kalçanın altına aktif bas; kollar koşar gibi.'},
  bskip:   {n:{all:'B-skip'},s:['hamstring'],alt:'askip',c:'A-skip gibi başla, bacağı öne açıp pençe gibi geriye çekerek bas.'},
  highknee:{n:{all:'Diz çekme (high knees)'},s:[],c:'Hızlı ve kısa temaslar, gövde dik, dizler kalça hizasına.'},
  buttkick:{n:{all:'Topuk kalçaya (butt kicks)'},s:[],c:'Topuğu kalçaya doğru hızlı çek, dizler aşağı baksın.'},
  carioca: {n:{all:'Karyoka (yan çapraz adım)'},s:[],c:'Yana ilerle; arka ayak bir önden bir arkadan çaprazlasın, kalça dönsün.'},
  // Pliometri
  broad:   {n:{all:'Durarak uzun atlama (broad jump)'},s:['knee'],alt:'snap',c:'Kolları savur, iki ayakla yumuşak iniş; her tekrar arası dur.'},
  snap:    {n:{all:'Snap-down (yumuşak iniş drili)'},s:[],c:'Sessiz iniş, dizler dışa, kalça geride.'},
  stick:   {n:{all:'Uzun atlama + iniş tutma (stick)'},s:['knee'],alt:'snap',c:'İnişte 2 sn donup kal.'},
  pogo:    {n:{all:'Pogo sıçrama (ayak bileği)'},s:['achilles'],alt:'calfIso',c:'Kısa yer teması, dizler az bükülü.'},
  cmj:     {n:{all:'Squat jump / CMJ'},s:['knee'],alt:'snap',c:'Maksimum niyet, yumuşak iniş.'},
  box:     {n:{gym:'Box jump',home:'Box jump (sağlam basamak)',none:'Yüksek basamağa sıçrama'},s:['knee'],alt:'snap',hi:1,c:'Kutuya iniş, aşağı yürüyerek in.'},
  depth:   {n:{all:'Depth drop → sıçrama (30–40 cm)'},s:['knee','achilles'],alt:'snap',hi:1,lvl:1,c:'Yer teması kısa; dizler içe kaçarsa dur.'},
  hurdle:  {n:{all:'Ardışık engel sıçraması (alçak)'},s:['knee','achilles'],alt:'snap',hi:1,c:'Kısa temas, dik gövde.'},
  skater:  {n:{all:'Yan skater sıçraması (iniş tutmalı)'},s:['knee','ankle'],alt:'latwalk',c:'Tek bacağa iniş, diz kontrolü.'},
  ssjump:  {n:{all:'Split squat jump'},s:['knee'],alt:'split',hi:1,c:'Ön diz içe kaçmasın.'},
  plyopush:{n:{all:'Patlayıcı şınav'},s:['shoulder'],alt:'pushIso',c:'Sadece ileri seviye.'},
  mbrot:   {n:{gym:'Sağlık topu rotasyonel duvar atışı',home:'Sağlık topu rotasyonel duvar atışı',none:'Lastikle rotasyonel itiş'},s:['lowback'],alt:'pallof',c:'Güç kalçadan başlar: kalça → gövde → kol.'},
  mbslam:  {n:{gym:'Sağlık topu overhead slam',home:'Sağlık topu overhead slam',none:'Patlayıcı squat → kol savurma'},s:['shoulder','lowback'],alt:'cmj',c:'Tüm vücutla.'},
  // Mobilite
  tspine:  {n:{all:'Torasik open book'},s:[],c:'Nefes ver, üst sırtı döndür.'},
  couch:   {n:{all:'Kalça fleksör esnetme (couch stretch)'},s:[],c:'Pelvis hafif geriye, kalçayı sık.'},
  ankle:   {n:{all:'Ayak bileği dorsifleksiyon (diz duvara)'},s:[],c:'Topuk yerde kalsın.'},
  hip9090: {n:{all:'90/90 kalça mobilitesi'},s:[],c:'Dik otur, yavaş geçiş.'},
  chintuck:{n:{all:'Chin tuck (çene geri)'},s:[],c:'Başı aşağı eğmeden geriye kaydır; 5 sn tut.'},
  wallang: {n:{all:'Duvar meleği (wall angel)'},s:['shoulder'],alt:'ytw',c:'Bel duvara yakın.'},
  catcow:  {n:{all:'Kedi-deve (omurga mobilitesi)'},s:[],c:'Nefesle eşle.'}
};

const LV = {beg:0,int:1,adv:2};
/* Yaklaşan yarışlar: elle derlenir ve kaynakla doğrulanır. st: 'teyitli' (resmi duyuru) | 'tahmini' (geçmiş yıllara göre, tarih açıklanmadı) */
const RACES = [
  {id:'runtalya27', name:'Runtalya Antalya Maratonu', city:'Antalya', date:'2027-04-04', dists:['42.2','21.1','10','5'], st:'tahmini', prof:{t:'duz',n:'Sahil boyunca büyük ölçüde düz; nisan sıcaklığına dikkat.'}, note:'Genelde nisanın ilk pazarı; 2027 tarihi henüz kesinleşmedi.'},
  {id:'izmir27', name:'Maraton İzmir', city:'İzmir', date:'2027-04-11', dists:['42.2'], st:'teyitli', prof:{t:'duz',n:'Körfez kıyısında düz parkur; rüzgâr etkili olabilir.'}, note:'Valilik onayıyla iki yıl aradan sonra yeniden koşuluyor.'},
  {id:'istyari27', name:'İstanbul Yarı Maratonu', city:'İstanbul', date:'2027-04-18', dists:['21.1','10'], st:'teyitli', prof:{t:'duz',n:'Deniz seviyesinde, rakım farkı yok denecek kadar az: hızlı parkur.'}, note:'Tarihi Yarımada, Yenikapı start/finiş. Kayıtlar açık.'},
  {id:'cappa27', name:'Salomon Cappadocia Magic Trails', city:'Ürgüp, Nevşehir', date:'2027-10-14', dists:['trail'], st:'teyitli', prof:{t:'tepeli',n:'Patika: uzun tırmanışlar ve teknik inişler.'}, trail:'14K, 38K, 63K, 119K patika', note:'14–17 Ekim. Patika koşusu: plan yol mesafesine göre hazırlanır, yokuş çalışması eklemen gerekir.'},
  {id:'istmar27', name:'İstanbul Maratonu', city:'İstanbul', date:'2027-11-07', dists:['42.2','10'], st:'tahmini', prof:{t:'dalgali',n:'Köprü geçişi ve Sultanahmet’e çıkan bitiş yokuşu; toplam tırmanış yaklaşık 250 m.'}, note:'Genelde kasımın ilk pazarı; kıtalararası parkur.'},
  {id:'mersin27', name:'Mersin Maratonu', city:'Mersin', date:'2027-12-12', dists:['42.2','10'], st:'tahmini', prof:{t:'duz',n:'Sahil yolunda düz parkur.'}, note:'2026’da 13 Aralık’ta koşuldu; 2027 tarihi açıklanmadı.'}
];
const RACES_UPDATED = '2026-12-24';
const DIST_NAME = {'5':'5K','10':'10K','21.1':'Yarı maraton','42.2':'Maraton'};
const lab = (v, ans) => typeof v==='function' ? v(ans||{}) : (v||'');
const by = (c,arr) => arr[LV[c.p.level]] ?? arr[1];
const R = (id,sets,reps,rest,note) => ({id,sets,reps,rest,note});

/* Ortak seans üreticileri */
const COMMON = {
  strLower(c,extra=[]) {
    return [
      R('squat', by(c,[2,3,4]), by(c,['8','6','5']), '2 dk', 'RIR 2–3 (2–3 tekrar yedekte bırak)'),
      R('rdl', by(c,[2,3,3]), by(c,['8','6–8','6']), '2 dk', 'RIR 2–3'),
      R('split', by(c,[2,3,3]), '8/bacak', '90 sn'),
      R('calf', 3, '12/bacak', '60 sn'),
      ...extra,
      R('pallof', 3, '10/yön', '45 sn')
    ];
  },
  prehabShoulder(c) {
    return [R('er',3,'12–15','45 sn'),R('ytw',2,'8 her harf','45 sn'),R('row',3,'10','60 sn')];
  },
  landing(c) {
    return [R('snap',3,'5','60 sn'),R('stick',3,'4','60 sn')];
  }
};

/* Kontrast (kompleks) eşleşme: ağır set → 3–4 dk → patlayıcı set.
   Meta-analiz: ağır squat sonrası 0–1 dk dinlenme sıçramayı düşürür, ~3–7 dk en iyi sonucu verir (PAPE). */
const PAIR = (a, b, gap='3–4 dk') => [
  {...a, pairHead:true, note:[a.note, `Kontrast: her ağır setten ${gap} sonra eşli sıçrama setini yap`].filter(Boolean).join(' · ')},
  {...b, pair:true, sets:a.sets, note:[b.note, `Ağır setten ${gap} sonra (hemen sıçramak performansı düşürür)`].filter(Boolean).join(' · ')}
];
const weeksIn = c => { const s=c.p.startDate; if(!s || s<'2001') return 99; return Math.max(0, Math.floor((Date.now()-new Date(s+'T12:00'))/(7*864e5))); };
const raceNear = c => !!(c.phase && c.phase.weeks!=null && c.phase.weeks>=0 && c.phase.weeks<=2);
COMMON.contrast = (c, jump='cmj', lift='squat') => c.p.level==='beg'
  ? [R(lift,3,'6','2 dk','RIR 3 · Temel kuvvet fazı: kontrast antrenmana 6–8 hafta sonra geçilir'), R('snap',3,'5','60 sn','Önce iniş tekniği')]
  : PAIR(R(lift, by(c,[3,3,4]), by(c,['5','4–5','3–5']), '3–4 dk', 'RIR 2 (yaklaşık %80–85 1RM)'), R(jump,3,'3','2 dk','Maksimum niyet; iniş yumuşak'));
// Dayanıklılık sporcusu: ilk 6 hafta orta yük (8–10), sonra ağır (4–6, ≥%80–85 1RM); yarışa ≤2 hafta kala bakım dozu
COMMON.heavyMain = (c, id) => {
  const maint = raceNear(c), heavy = c.p.level!=='beg' && weeksIn(c)>=6;
  if(maint) return R(id, 2, '4–5', '3 dk', 'Bakım dozu: yarışa az kaldı, yük aynı, set az');
  return heavy ? R(id, 4, '4–6', '3 dk', 'RIR 2 (≥%80–85 1RM) · kontrollü in, patlayıcı kalk')
               : R(id, 3, '8–10', '2 dk', 'RIR 3 · Uyum fazı: ilk 6 hafta orta yük ve teknik');
};

/* Seans yapısı: {name, kind:'hard'|'mod'|'easy', cat, build(c,inst) -> {rpe,dur,lines[],ex[]}} */

/* Koşu bandı: tempo (dk/km) → bant hızı (km/s). Bant %1 eğimde dış koşuya yakın efor verir. */
const kmhOf = pace => { const m=String(pace).match(/(\d{1,2}):(\d{2})/); if(!m) return null; return 60/(+m[1]+ +m[2]/60); };
const kmhTxt = pace => { const v=String(pace).match(/\d{1,2}:\d{2}/g)||[]; const k=v.map(kmhOf).filter(Boolean).sort((a,b)=>a-b).map(x=>x.toFixed(1).replace('.',',')); return k.length? [...new Set(k)].join('–')+' km/s' : ''; };
const surfOf = c => c.daySurf || (c.p && c.p.ans && c.p.ans.surf) || 'both'; // soruyu cevaplamamış eski kullanıcılar: tempo + bant hızı birlikte
/* Kolay koşu hedefi: hız + nabız + "nabız yükselirse yavaşla" kuralı */
function kmMin(c, km){ // km'nin kolay tempoda yaklaşık süresi
  if(!c.paces) return ''; const m=String(c.paces.E).match(/(\d+):(\d+)\D+(\d+):(\d+)/); if(!m) return '';
  const a=Math.round(km*(+m[1]+m[2]/60)), b=Math.round(km*(+m[3]+m[4]/60)); return ` (bu hızda yaklaşık ${Math.min(a,b)}–${Math.max(a,b)} dk)`;
}
function easyTargets(c, tail=''){
  // Kolay günde asıl hedef nabız; hız yalnızca başlangıç referansı
  const out=[];
  if(c.zones){ const top=(String(c.zones.z2).match(/(\d+)\D+(\d+)/)||[])[2];
    out.push(`Asıl hedef nabız: ${c.zones.z2.replace(' atım/dk','')} atım/dk (Zone 2${c.p.zt&&c.p.zt.hr1?'':', yaşına göre tahmini; testten sonra kesinleşir'}). Bu aralıkta kalmak hızdan önemlidir.`);
    if(c.paces) out.push(paceLine(c,'Referans hız',c.paces.E,tail)+'. Başlangıç noktasıdır, hedef değil.');
    if(top) out.push(`Nabzın ${top} üstüne çıkarsa hızı referans alma, nabza odaklan: hızı düşür${surfOf(c)!=='out'?' (bantta 0,5 km/s azalt)':''}, gerekirse 1 dk yürü. Yorgun, uykusuz ya da sıcak bir günde aynı hızda nabız daha yüksek çıkar; o gün daha yavaş koşman normaldir. Nabız yükselince koşu kolay olmaktan çıkar, tempo koşusuna döner.`);
  } else {
    if(c.paces) out.push(paceLine(c,'Referans hız',c.paces.E,tail)+(c.p.zt?'':'. Girdiğin son yarış süresinden hesaplandı; seviye testinden sonra kesinleşir.')); else out.push('Hız: cümle kurabildiğin, nefesin kesilmeyen tempo.');
    out.push('Nabız aralığın seviye testinden sonra burada yazar. O zamana kadar ölçü konuşabilmek: cümle kurabiliyorsan doğru tempodasın.');
  }
  return out;
}
function paceLine(c, label, pace, tail=''){
  const s=surfOf(c), k=kmhTxt(pace);
  if(s==='tm') return `${label}: koşu bandında ${k}, eğim %1 (≈ ${pace} /km)${tail}`;
  if(s==='both') return `${label}: ${pace} /km · koşu bandında ${k}, eğim %1${tail}`;
  return `${label}: ${pace} /km${tail}`;
}


/* Koş-yürü: yeni başlayan ya da ara vermiş koşucu. Tempo yerine nabız esas alınır, koşu bölümleri haftalar içinde uzar. */
const PROF_NAME = {duz:'Düz',dalgali:'İnişli çıkışlı',tepeli:'Tepeli'};
function raceProf(p){ const r=p&&p.race; if(!r) return null; if(r.prof) return r.prof; const x=(typeof RACES!=='undefined'?RACES:[]).find(z=>z.id===r.id); return x&&x.prof || null; }
const hillyRace = c => { const pr=raceProf(c.p); return !!(pr && pr.t!=='duz') || (c.p.race && c.p.race.dist==='trail'); };
const runWalk = c => c.b && c.b.id==='running' && (c.p.level==='beg' || (c.p.ans && c.p.ans.recent==='no') || +((c.p.ans||{}).km||99) < 10);
const rwWeek = c => { const sd=c.p.startDate; if(!sd||sd==='2000-01-01') return 0; return Math.max(0, Math.floor((Date.now()-new Date(sd+'T00:00').getTime())/(7*864e5))); };
const RW_STEPS = ['2 dk koş / 1 dk yürü','3 dk koş / 1 dk yürü','4 dk koş / 1 dk yürü','6 dk koş / 1 dk yürü','8 dk koş / 1 dk yürü','10 dk koş / 1 dk yürü'];
function rwLines(c, i, long){
  const w=rwWeek(c), step=RW_STEPS[Math.min(w,RW_STEPS.length-1)];
  const min=Math.max(20, Math.min(long?70:45, Math.round(i.km*8.5/5)*5));
  const z=c.zones&&c.zones.z2, hi=z?String(z).match(/(\d+)\D+(\d+)/):null;
  const out=[`Koş-yürü, toplam ${min} dk: ${step}. Mesafe önemli değil, süreyi tamamla.`,
    hi?`Nabız kuralı: ${hi[2]} atımı geçince yürümeye geç, ${hi[1]} civarına inince yeniden koş.`:'Konuşamayacak kadar nefes nefese kalınca yürü, toparlanınca yeniden koş.'];
  if(c.paces){ const zt=c.p.zt, k=zt&&zt.v1?String(zt.v1).replace('.',','):kmhTxt(c.paces.E).split('–')[0]; const sf=surfOf(c);
    out.push(sf==='out' ? 'Tempoya bakma, nabza ve nefese göre koş.' : `Koşu bandında: koşu bölümlerinde ${k||'7'} km/s ya da daha yavaş, yürüyüşte 5–6 km/s, eğim %1. Tempoya değil nabza göre ayarla.`); }
  out.push(w<RW_STEPS.length-1 ? 'Koşu bölümleri her hafta biraz uzar. Nabız rahatça bölgede kalınca kesintisiz koşuya geçersin.' : 'Nabız bölgede kalıyorsa yürüyüş molalarını kaldırıp kesintisiz koşmayı dene.');
  return out;
}

const BRANCHES = [
{
  id:'running', name:'Koşu', sub:'5K–maraton, patika',
  needs:'Aerobik kapasite, laktat eşiği, koşu ekonomisi, alt bacak kuvveti ve tendon dayanıklılığı.',
  intake:[
    {k:'dist',l:'Ana hedef mesafe',o:[['5','5K'],['10','10K'],['21.1','Yarı maraton'],['42.2','Maraton']]},
    {k:'km',l:'Şu anki haftalık koşu (km)',t:'num',min:5,max:150,d:25},
    {k:'yrs',l:'Ne kadar süredir koşuyorsun?',o:[['0','1 yıldan az'],['1','1–3 yıl'],['3','3 yıldan fazla']]},
    {k:'rgoal',l:'Koşmaktaki asıl amacın?',o:[['perf','Daha hızlı koşmak'],['weight','Kilo vermek'],['health','Sağlık ve keyif']]},
    {k:'recent',l:'Son 2 ayda düzenli koştun mu?',o:[['yes','Evet, haftada 2 ve üzeri'],['no','Hayır, ara verdim ya da yeni başlıyorum']]},
    {k:'surf',l:'Koşularını nerede yapacaksın?',o:[['out','Dışarıda'],['tm','Koşu bandında'],['both','İkisi de']]},
    {k:'tc',l:a=>`${DIST_NAME[a.dist||'5']} için şu anki süren (bilmiyorsan boş bırak)`,t:'text',ph:a=>({'5':'örn. 27:30','10':'örn. 55:00','21.1':'örn. 2:05:00','42.2':'örn. 4:30:00'})[a.dist||'5'],d:''},
    {k:'tt',l:a=>`${DIST_NAME[a.dist||'5']} hedef süren`,t:'text',ph:a=>({'5':'örn. 25:00','10':'örn. 48:00','21.1':'örn. 1:55:00','42.2':'örn. 3:59:00'})[a.dist||'5'],d:''}
  ],
  endurance:true,
  priority:{
    beg:['R_EASY','R_LONG','R_EASY','R_FART','STR_RUN','R_EASY'],
    int:['R_LONG','R_THR','R_EASY','R_INT','R_EASY','STR_RUN'],
    adv:['R_LONG','R_THR','R_INT','R_EASY','R_EASYH','R_EASY']
  },
  adjust(c,list){ const pr=raceProf(c.p), n=Math.min(6,Math.max(2,+c.p.days||3));
    // 5 ve daha az günde haftada en fazla 3 zorlu (ya da zorluya yakın) seans: yoksa iki zorlu gün yan yana gelir
    const HL=['R_LONG','R_THR','R_INT','R_FART','R_EASYH']; let hc=list.slice(0,n).filter(x=>HL.includes(x)).length;
    if(n<=5) list=list.map((x,i)=>{ if(i<n && x==='R_EASYH' && hc>3){ hc--; return 'R_EASY'; } return x; });
    if(hillyRace(c)) c.notes.push(`Hedef yarışının parkuru ${PROF_NAME[(pr||{}).t]?PROF_NAME[pr.t].toLocaleLowerCase('tr-TR'):'tepeli'}${pr&&pr.n?` (${pr.n.replace(/\.$/,'')})`:''}: interval günleri yokuş tekrarı olarak kuruldu, uzun koşu inişli çıkışlı parkurda.`);
    return list; },
  prepare(c,insts,week){
    // km dağılımı: uzun koşu ~%28, kalite seansı ~%15, kalan kolay koşulara
    const km = Math.max(5, +c.p.ans.km || 25);
    const runs = insts.filter(i=>i.sid.startsWith('R_'));
    let fixed = 0;
    const longPct = ({'5':0.25,'10':0.27,'21.1':0.30,'42.2':0.33})[c.p.ans.dist||'5'] || 0.28;
    // Ayrı kuvvet günü yoksa kuvvet, ilk kolay koşunun sonuna kısa blok olarak eklenir
    // Koşucuya haftada en az 1, 5+ günde 2 kuvvet dozu (ağır kuvvet koşu ekonomisini iyileştirir).
    // Ayrı kuvvet günü yoksa kuvvet bloğu kolay koşuya, kolay koşu yoksa kalite gününe eklenir ("zor gün zor, kolay gün kolay").
    // Kuvvet yalnız kolay koşu gününe eklenir; ertesi gün interval/eşik/uzun koşu olmamalı.
    const dayOf = i => week ? week.indexOf(i) : -1;
    const nextHard = i => { const d=dayOf(i); if(d<0||d>=6) return false; const n=week[d+1]; return !!(n && n.sid && ['R_THR','R_INT','R_LONG','R_FART'].includes(n.sid)); };
    const easyFor = () => insts.filter(i=>i.sid==='R_EASY' && !i.withStr).sort((a,b)=>nextHard(a)-nextHard(b))[0];
    if(!insts.some(i=>i.sid==='STR_RUN')){
      let e = easyFor();
      if(!e || nextHard(e)){ // kolay koşu yoksa: interval/fartlek gününü "kolay koşu + kuvvet"e çevir (eşik ve uzun koşu kalır)
        const q = insts.filter(i=>['R_INT','R_FART'].includes(i.sid)).sort((a,b)=>nextHard(a)-nextHard(b))[0];
        if(q && (!e || !nextHard(q))){ q.sid='R_EASY'; e=q; c.notes.push('Haftada 3 gün: interval yerine kolay koşu + kuvvet konuldu; kuvvet günü ertesinde zorlu koşu yok.'); }
      }
      if(!e){ // kolay gün yoksa (haftada 2 gün): kuvvet, ertesi günü boş olan kalite koşusunun sonuna eklenir. Kuvvet olmazsa olmaz.
        const q = insts.filter(i=>['R_THR','R_INT','R_FART','R_LONG'].includes(i.sid) && !nextHard(i)).sort((a,b)=>(a.sid==='R_LONG')-(b.sid==='R_LONG'))[0];
        if(q){ e=q; c.notes.push('Haftada 2 gün: kuvvet bloğu kalite koşusunun sonuna eklendi; kuvvet olmazsa olmaz.'); } }
      if(e) e.withStr=true;
    } else if(insts.length>=5){ const e=easyFor(); if(e && !nextHard(e)) e.withStr=true; }
    runs.forEach(i=>{ if(i.sid==='R_LONG'){i.km=km*longPct;fixed+=i.km} else if(['R_THR','R_INT','R_FART'].includes(i.sid)){i.km=km*0.15;fixed+=i.km} });
    const easies = runs.filter(i=>i.km==null);
    const rest = Math.max(0, km-fixed);
    const lr = runs.find(i=>i.sid==='R_LONG');
    // Düşük hacimde koşular eşit dağılır (uzun koşu en az ortalama koşu kadar)
    if(lr){ const avg = km/Math.max(1,runs.length); if(lr.km < avg){ fixed += avg-lr.km; lr.km = avg; } }
    const longKm = (lr||{}).km || km*0.28;
    const each = Math.min(Math.max(0,km-fixed)/Math.max(1,easies.length), longKm*(km<30?1:0.75));
    easies.forEach(i=>i.km = each);
    if(!easies.length && runs.length){ c.notes.push(`Mevcut gün sayısıyla haftalık ≈ ${Math.round(fixed*c.volMul)} km koşabilirsin; ${km} km için bir koşu günü daha ekle.`); }
    else if(rest - each*easies.length > 3) c.notes.push(`Kolay koşular uzun koşudan uzun olmasın diye sınırlandı: haftalık ≈ ${Math.round((fixed+each*easies.length)*c.volMul)} km. ${km} km için bir koşu günü daha ekle.`);
    runs.forEach(i=>{ i.km = Math.round(i.km*c.volMul*2)/2; });
    const longR = runs.find(i=>i.sid==='R_LONG');
    if(longR && c.paces){ const maxKm = 150/ c.paces.eMid; if(longR.km>maxKm){ longR.km=Math.round(maxKm); c.notes.push('Uzun koşu 2,5 saati geçmeyecek şekilde sınırlandı.'); } }
  },
  sessions:{
    R_EASY:{name:'Kolay koşu',kind:'easy',cat:'run',build:(c,i)=>({rpe:'3–4',dur:'',lines:[
      ...(runWalk(c) ? rwLines(c,i,false) : [`${i.km} km rahat tempo${kmMin(c,i.km)}, konuşabilecek kadar rahat.`,
      ...easyTargets(c), surfOf(c)==='both'?'Kolay koşuları mümkünse dışarıda yap: değişen zemin ayak bileğini ve baldırı gerçek koşuya hazırlar. Interval ve test bantta daha kontrollüdür.':'']),
      i.withStr ? (surfOf(c)==='out' ? 'Koşudan sonra 20 dk vücut ağırlığıyla kuvvet ve pliometri: ekipman gerekmez, parkta ya da çimde yap. Sıçramalarda yumuşak in.' : 'Koşudan sonra 20–25 dk salonda ağırlıkla kuvvet bloğu (bant günü salondasın: ağırlıktan yararlan). Son 2 tekrar zorlasın ama form bozulmasın.') : 'Sonrası 5 dk ayak bileği ve kalça mobilitesi.'],
      ex: i.withStr && surfOf(c)==='out' ? [R('squat',2,'12','45 sn','Tempolu: 3 sn iniş'),R('split',2,'10/bacak','45 sn'),R('slrdl',2,'8/bacak','45 sn'),R('calf',3,'15/bacak','30 sn'),
            R('pogo',3,'15','45 sn','Pliometri · kısa yer teması'), c.p.level==='beg' ? R('snap',3,'5','45 sn','Pliometri · yumuşak iniş') : R('skater',3,'5/taraf','45 sn','Pliometri · tek bacağa iniş, diz kontrolü'),
            R('sideplank',2,'30 sn/yön','30 sn'),R('push',2,'8–12','45 sn','Üst vücut (sağlık ve duruş)')]
        : i.withStr ? [R('split',2,'8/bacak','60 sn'),R('rdl',2,'8','60 sn'),R('calf',3,'12/bacak','45 sn'),R('sideplank',2,'30 sn/yön','30 sn'),R('row',2,'10','45 sn','Üst vücut (sağlık ve duruş) · 2–3 tekrar daha yapabilecek kadar ağırlık'),R('push',2,'10','45 sn','Üst vücut (sağlık) · 2–3 tekrar daha yapabilecek kadar ağırlık')] : []})},
    R_EASYH:{name:'Kolay koşu + tepe sprintleri',kind:'mod',cat:'run',stress:['achilles','hamstring'],alt:'R_EASY',build:(c,i)=>({rpe:'3–4',lines:[
      `1. adım · Kolay koşu: ${i.km} km${kmMin(c,i.km)}.`, ...easyTargets(c),
      (()=>{ const ek=c.p.zt&&c.p.zt.v1 ? c.p.zt.v1 : (c.paces ? Math.max(...String(kmhTxt(c.paces.E)).replace(/,/g,'.').split('–').map(Number).filter(x=>x>0)) : null);
        const sp = ek ? `${String(Math.round((ek+3.5)*2)/2).replace('.',',')} km/s` : 'kolay hızının 3–4 km/s üstüne';
        return surfOf(c)==='tm' ? `2. adım · Sprintler (kolay koşu biter bitmez, yaklaşık 15–18 dk): 6–8 kez 15 sn yokuş sprinti, eğim %6–8, hız ${sp}, zorluk 9/10. Her sprintten sonra eğimi %1'e, hızı 5 km/s'e indirip 2 dk yürü.` : `2. adım · Sprintler (kolay koşu biter bitmez, yaklaşık 15–18 dk): 6–8 kez 8–10 sn dik yokuşta sprint (zorluk 9/10); her sprintten sonra 2 dk yürüyerek tam dinlen.${surfOf(c)==='both'?` Bantta yaparsan: eğim %6–8, hız ${sp}, 15 sn.`:''}`; })(),
      surfOf(c)!=='out' ? 'Bantta güvenlik: hızı ve eğimi ayarlarken bandın iki yanına bas; bant hıza ulaşınca bin, sprint bitince yine iki yana in.' : '',
      'Sprint sırasında nabız yükselir; bu normal. Sprintler arasında nabız kolay bölgeye inmeden yenisine başlama.',
      '3. adım · Soğuma: aşağıdaki soğuma bloğu (5–10 dk).', 'Kısa sprintler yorgunluk biriktirmeden kuvvet ve koşu ekonomisi kazandırır.']})},
    R_LONG:{name:'Uzun koşu',kind:'hard',cat:'run',build:(c,i)=>({rpe:'4–5',lines:[
      ...(runWalk(c) ? rwLines(c,i,true) : [`${i.km} km sürekli, rahat tempo${kmMin(c,i.km)}.`,
      ...easyTargets(c,' (son 2–3 km biraz canlanabilir)'), surfOf(c)==='both'?'Uzun koşuyu mümkünse dışarıda yap; bantta %1 eğim dışarıdaki hava direncine yakın etki yaratır.':'']),
      hillyRace(c) ? (surfOf(c)==='tm' ? 'Yarış parkurun inişli çıkışlı: bantta her 10 dakikada 2–3 dakika eğimi %3–4’e çıkar, hızı biraz düşür, nabzı kolay bölgede tut.' : 'Yarış parkurun inişli çıkışlı: uzun koşuyu mümkünse tepeli bir güzergâhta yap. Yokuşta hızı değil eforu sabit tut; inişlerde frene basmadan kısa adımla in.') : '' ]})},
    R_THR:{name:'Eşik (tempo) koşusu',kind:'hard',cat:'run',build:(c,i)=>{
      if(runWalk(c) && rwWeek(c)<4) return {rpe:'3–4',lines:[...rwLines(c,i,false),'Ara verdiğin ya da yeni başladığın için ilk 4 hafta zorlu tempo yok; vücut önce koşuya alışmalı. Sonuna 4 × 20 sn hafif açılma ekleyebilirsin.']};
      const set = by(c,['3 × 5 dk eşik tempo, aralar 1 dk jog','3 × 8 dk eşik tempo, aralar 2 dk jog','2 × 15 dk eşik tempo, ara 3 dk jog']);
      return {rpe:'7',lines:['Önce ısınma bloğunu yap (yaklaşık 20 dk, açılmalar dahil).',set,
        c.paces?paceLine(c,'Eşik tempo',c.paces.T):'Eşik tempo: "rahat-zor"; 2–3 kelimelik cümleler.',
        'Soğuma: 10 dk kolay.',`Toplam ≈ ${i.km} km. Eşik hacmi haftalık km’nin %10’unu geçmemeli.`]};}},
    R_INT:{name:'VO₂max interval',kind:'hard',cat:'run',stress:['achilles','hamstring'],alt:'R_THR',build:(c,i)=>{
      if(runWalk(c) && rwWeek(c)<4) return {rpe:'3–4',lines:[...rwLines(c,i,false),'Ara verdiğin ya da yeni başladığın için ilk 4 hafta zorlu tempo yok; vücut önce koşuya alışmalı. Sonuna 4 × 20 sn hafif açılma ekleyebilirsin.']};
      if(hillyRace(c)){ const hs=by(c,['6 × 45 sn yokuş, aralar 90 sn','8 × 60 sn yokuş, aralar 90 sn','8 × 90 sn yokuş, aralar 2 dk']), tm=surfOf(c)==='tm';
        return {name:'Yokuş intervali', rpe:'8',lines:['Önce ısınma bloğunu yap (yaklaşık 20 dk, açılmalar dahil).', hs+' (aralarda düzde jog ya da yürüyüş).',
          tm?'Bantta: yokuşta eğim %5–6, hız kolay hızının yaklaşık 1 km/s üstü; aralarda eğim %1, rahat jog.':'Dışarıda: %4–7 eğimli, 150–300 m bir yokuş bul; çıkışı yüksek eforla koş, inişi yürüyerek ya da çok yavaş jogla in.',
          'Efor: zorluk 8/10, 5K yarışı hissi. Adımlar kısa ve sık, gövde dik, kollar aktif.',
          'Neden yokuş: hedef yarışın parkuru inişli çıkışlı. Yokuş tekrarları hem interval etkisi verir hem de yarıştaki tırmanışlara bacağını hazırlar.',
          'Soğuma: 10 dk kolay.']}; }
      const set = by(c,['6 × 2 dk, aralar 2 dk jog','5 × 1000 m, aralar 2–3 dk jog','6 × 1000 m, aralar 2–3 dk jog']);
      return {rpe:'8–9',lines:['Önce ısınma bloğunu yap (yaklaşık 20 dk, açılmalar dahil).',set,
        c.paces?paceLine(c,'Interval temposu',c.paces.I):'Tempo: 3K–5K yarış temposu.',
        'Soğuma: 10 dk kolay.','Interval hacmi haftalık km’nin %8’ini aşmamalı.']};}},
    R_FART:{name:'Fartlek (hız oyunu)',kind:'hard',cat:'run',build:(c,i)=>({rpe:'6–7',lines:[
      'Önce ısınma bloğunu yap (yaklaşık 20 dk).', surfOf(c)==='tm' && c.paces ? `8 × 1 dk canlı tempo (bantta ${kmhTxt(c.paces.T)}) / 2 dk rahat koşu (bantta ${kmhTxt(c.paces.E)}).` : '8 × 1 dk canlı tempo / 2 dk rahat koşu.','Soğuma 10 dk.',
      hillyRace(c) ? (surfOf(c)==='tm' ? 'Yarış parkurun inişli çıkışlı: canlı bölümlerin yarısında eğimi %3–4 yap, hızı 1 km/s düşür.' : 'Yarış parkurun inişli çıkışlı: fartleki tepeli bir güzergâhta yap, canlı bölümleri yokuşlara denk getir.') : '',
      'Başlangıç seviyesinde haftada tek kaliteli seans yeterli.']})},
    STR_RUN:{name:'Koşucu kuvvet seansı (ağır + pliometri)',kind:'mod',cat:'strength',build:(c)=>({rpe:'7',lines:[
      'Araştırmalar: ağır kuvvet (≥%80 1RM) koşu ekonomisini ve yarış derecesini pliometriden biraz daha fazla iyileştirir; en iyi sonuç ikisi birlikte ve en az 10 hafta düzenli yapılınca.','Koşu tek bacakla yapılan bir hareket: ana kaldırış Bulgarian split squat, yanında tek bacak RDL, step-up, kalça ve ayak bileği stabilitesi.',
      'Kaliteli koşuyla aynı güne düşerse koşudan sonra yap; ertesi gün kolay koşu.','Sondaki iki üst vücut hareketi performans için değil, genel sağlık için: Dünya Sağlık Örgütü yetişkinlere haftada en az 2 gün tüm büyük kas gruplarını çalıştırmayı önerir. Koşuyu yormasın diye düşük hacimde tutuldu.','Ağırlık nasıl seçilir: ilk antrenmanda uygulamanın verdiği deneme ağırlığıyla başla. Her seti, 2–3 tekrar daha yapabilecek gibi hissederek bitir (RIR 2–3). Form bozuluyorsa ağırlığı azalt, çok rahat geçiyorsa bir sonraki antrenmanda biraz artır. Yaptığın kilo ve tekrarı gir; sonraki antrenmanların ağırlıkları bu kayıtlardan hesaplanır.', raceNear(c)?'Yarışa az kaldı: bakım dozu.':''],
      ex:[...(c.p.level!=='beg' && weeksIn(c)>=6 && !raceNear(c)
          ? PAIR(COMMON.heavyMain(c,'split'), R('pogo',3,'10 temas','2 dk','Maksimum niyet, en kısa yer teması'))
          : [COMMON.heavyMain(c,'split')]),
        R('slrdl',3,'6–8/bacak','90 sn','RIR 2 · kalça arka zinciri, tek bacak'), R('stepup',2,'8/bacak','90 sn','Koşu adımına benzer itiş'),
        R('calf',3,'8/bacak (ağır)','90 sn','Baldır ve aşil koşunun yaylanma kasıdır'), R('slbal',2,'30 sn/bacak','30 sn','Ayak bileği stabilitesi'),
        ...(c.p.level!=='beg' && weeksIn(c)>=6 && !raceNear(c) ? [] : [R('pogo',by(c,[2,3,3]),'15 temas','60 sn', c.p.level==='beg'?'Kısa yer teması · Ağır set + sıçrama eşleşmesine (kontrast) 6 hafta kuvvet temelinden sonra geçilir':'Kısa yer teması · 6. haftadan sonra ağır setle eşleşir (kontrast)')]), R('latwalk',2,'12/yön','30 sn','Kalça orta kası: dizin içe kaçmasını önler'),
        R('row',2,'8–10','60 sn','Üst vücut (sağlık ve duruş) · RIR 2–3: seti bitirdiğinde 2–3 tekrar daha yapabilecek kadar ağırlık'), R('push',2,'8–10','60 sn','Üst vücut (sağlık) · RIR 2–3: seti bitirdiğinde 2–3 tekrar daha yapabilecek kadar ağırlık')]})}
  }
},
{
  id:'swimming', name:'Yüzme', sub:'Havuz + kara antrenmanı',
  needs:'Aerobik ve laktat eşiği kapasitesi, teknik (kulaç verimliliği), çıkış/dönüş gücü, omuz sağlığı.',
  intake:[
    {k:'stroke',l:'Ana stil',o:[['free','Serbest'],['fly','Kelebek'],['back','Sırtüstü'],['breast','Kurbağalama']]},
    {k:'focus',l:'Mesafe',o:[['sprint','50–100 m sprint'],['mid','200–400 m'],['dist','800 m+']]}
  ],
  endurance:true,
  priority:{
    beg:['S_TECH','S_AERO','DRY_STR','S_THR','S_AERO','S_SPEED'],
    int:['S_AERO','S_THR','DRY_STR','S_SPEED','S_TECH','DRY_POW'],
    adv:['S_THR','S_AERO','S_SPEED','DRY_STR','S_AERO','DRY_POW']
  },
  adjust(c,list){
    const f=c.p.ans.focus;
    if(f==='sprint'){ const i=list.lastIndexOf('S_AERO'); if(i>2) list[i]='S_SPEED'; }
    if(f==='dist'){ const i=list.indexOf('S_SPEED'); if(i>=0) list[i]='S_AERO'; }
    return list;
  },
  sessions:{
    S_TECH:{name:'Teknik + ayak vuruşu',kind:'easy',cat:'swim',build:(c)=>({rpe:'4',lines:[
      'Isınma 300 m karışık.','8 × 50 m teknik drili (tek kol, catch-up, yan vuruş), 20 sn ara.',
      '6 × 50 m ayak vuruşu (tahta ile), 20 sn ara.','Çıkış ve dönüş tekrarı: 6–8 kez.','Soğuma 200 m.',
      c.p.ans.stroke==='breast'?'Kurbağalama: diz içi yükünü izle; ağrı olursa ayak vuruşu hacmini azalt.':'']})},
    S_AERO:{name:'Aerobik dayanıklılık',kind:'mod',cat:'swim',build:(c)=>({rpe:'5',lines:[
      'Isınma 400 m.', by(c,['6 × 100 m rahat-orta tempo, 20 sn ara','8 × 200 m aerobik tempo, 20 sn ara','5 × 400 m aerobik tempo, 30 sn ara']),
      '4 × 50 m pull (şamandıra), 15 sn ara.','Soğuma 200 m.',
      `Toplam ≈ ${by(c,['1,5','3','4–4,5'])} km.`]})},
    S_THR:{name:'Eşik seti (CSS)',kind:'hard',cat:'swim',stress:['shoulder'],alt:'S_TECH',build:(c)=>({rpe:'7',lines:[
      'Isınma 400 m + 4 × 50 m artan tempo.', by(c,['6 × 100 m eşik tempo, 20 sn ara','10 × 100 m eşik tempo, 15 sn ara','15 × 100 m eşik tempo, 10–15 sn ara']),
      'Eşik tempo: tutarlı, zor ama sürdürülebilir (yaklaşık 400 m dereceni 100 m’ye bölüp + 3–5 sn).','Soğuma 200 m.']})},
    S_SPEED:{name:'Sprint + çıkış/dönüş',kind:'hard',cat:'swim',stress:['shoulder'],alt:'S_TECH',build:(c)=>({rpe:'9 (kısa)',lines:[
      'Isınma 400 m + 4 × 25 m artan.', by(c,['6 × 25 m hızlı, 60 sn ara','8 × 25 m maksimal (duvardan/bloktan), 90 sn ara','10 × 25 m maksimal + 4 × 50 m yarış temposu, tam dinlenme']),
      'Tam dinlenme şart: amaç hız, yorgunluk değil.','Soğuma 300 m rahat.']})},
    DRY_STR:{name:'Kara antrenmanı: kuvvet + omuz koruma',kind:'mod',cat:'strength',build:(c)=>({rpe:'6–7',lines:['Havuzdan önceki gün ya da havuzdan sonra.'],
      ex:[R('pullup',3,by(c,['6–8','8','6–8']),'90 sn','RIR 2'),R('rdl',3,'8','90 sn'),R('split',3,'8/bacak','90 sn'),...COMMON.prehabShoulder(c),R('pallof',3,'10/yön','45 sn'),
        ...(c.p.ans.stroke==='breast'?[R('copen',2,'20 sn/yön','45 sn','Kurbağalama dizine karşı adduktor kuvveti')]:[])]})},
    DRY_POW:{name:'Kara antrenmanı: patlayıcı güç',kind:'mod',cat:'power',build:(c)=>({rpe:'7',lines:['Çıkış ve dönüş gücü için. Sıçrama squat yükü vücut ağırlığı ya da çok hafif olmalı; ağır yükle sıçranmaz.'],
      ex:[R('cmj',4,'4','90 sn','Vücut ağırlığı: çıkış ve dönüş itişi'),R('broad',3,'3','2 dk','Bloktan çıkışa en yakın hareket'),R('mbchest',3,'6','90 sn'),R('mbslam',3,'6','90 sn'),...(c.p.level==='adv'?[R('plyopush',3,'5','2 dk')]:[]),R('er',2,'15','30 sn')]})}
  }
},
{
  id:'football', name:'Futbol', sub:'Maç günü odaklı mikro döngü',
  needs:'Tekrarlı sprint, hızlanma ve yön değiştirme, aerobik kapasite, hamstring ve adduktor dayanıklılığı.',
  intake:[
    {k:'pos',l:'Mevki',o:[['def','Defans'],['mid','Orta saha'],['att','Kanat / forvet'],['gk','Kaleci']]},
    {k:'md',l:'Maç günü',o:[['6','Cumartesi'],['7','Pazar'],['0','Düzenli maç yok']]}
  ],
  matchBased:true,
  priority:{all:['F_STR','F_SPEED','F_HIIT','F_REC','F_ACT','F_STR2']},
  adjust(c,list){ if(c.p.ans.pos==='gk') return list.map(s=>s==='F_HIIT'?'GK_POW':s); return list; },
  sessions:{
    MATCH:{name:'Maç',kind:'hard',cat:'match',build:()=>({rpe:'8–9',lines:['20 dk dinamik ısınma (FIFA 11+ tarzı).','Maç sonrası: sıvı + karbonhidrat ve protein içeren öğün.']})},
    F_STR:{name:'Kuvvet + sıçrama (kontrast) + hamstring koruma',kind:'hard',cat:'strength',md:-4,build:(c)=>({rpe:'7',lines:[c.p.ans.md==='0'?'Haftanın en ağır seansı; ertesi gün yüksek şiddetli çalışma yapma.':'Maçtan en az 3 gün önce yapılır.','Ağır squat → 3–4 dk → sıçrama: hızlanma ve ilk adım için.'],
      ex:[...COMMON.contrast(c,'cmj'),R('nordic',2,by(c,['3–4','4–5','5–6']),'2 dk','Az hacim yeterli: haftada 1–2 kez 1–2 set × 3–5 tekrar, yüksek hacimle benzer kuvvet kazanımı sağlar'),
        R('copen',by(c,[2,3,3]),'20–30 sn/yön','60 sn'),R('split',3,'6/bacak','90 sn'),R('pallof',3,'10/yön','45 sn')]})},
    F_STR2:{name:'Kuvvet (üst gövde + tek bacak)',kind:'mod',cat:'strength',build:(c)=>({rpe:'6',lines:['Maça 2 günden fazla varsa.'],
      ex:[R('push',3,'8','90 sn'),R('row',3,'10','90 sn'),R('slrdl',3,'8/bacak','60 sn'),R('sideplank',3,'30 sn/yön','30 sn')]})},
    F_HIIT:{name:'Aerobik güç interval',kind:'hard',cat:'interval',md:-3,stress:['hamstring'],alt:'F_HIITbike',build:(c)=>({rpe:'8–9',lines:['Isınma 15 dk.',
      by(c,['4 × 3 dk zorlayıcı / 3 dk jog','4 × 4 dk %85–95 maks nabız / 3 dk jog','4 × 4 dk %90–95 maks nabız veya dar alan oyunu']),
      c.zones?`Hedef nabız: ${c.zones.hiit}`:'']})},
    F_HIITbike:{name:'Aerobik interval (bisiklet)',kind:'hard',cat:'interval',build:(c)=>({rpe:'8',lines:['Hamstring hassasiyeti nedeniyle koşu yerine bisiklet.','4 × 4 dk zorlayıcı / 3 dk rahat pedal.']})},
    GK_POW:{name:'Kaleci: reaktif güç ve yan çıkış',kind:'hard',cat:'power',md:-3,build:(c)=>({rpe:'8',lines:['Kısa, maksimal efor; tam dinlenme.','6 × 5 m yan çıkış + dalış hazırlık pozisyonu (her yöne).','Reaksiyon: sesli/ışıklı uyarana 6 × 2 set.'],
      ex:[R('skater',3,'5/yön','90 sn'),R('cmj',4,'4','90 sn'),R('box',3,'4','2 dk')]})},
    F_SPEED:{name:'Hız ve yön değiştirme',kind:'mod',cat:'speed',md:-2,stress:['hamstring'],alt:'F_COD',build:(c)=>({rpe:'7 (kısa ve keskin)',lines:['Isınma + koordinasyon drilleri.','6–8 × 10–20 m hızlanma (tam dinlenme).','4 × 5-10-5 yön değiştirme.','Hacim düşük, kalite yüksek.']})},
    F_COD:{name:'Yön değiştirme (düşük hız)',kind:'easy',cat:'speed',build:()=>({rpe:'5',lines:['Hamstring hassasiyeti: maksimal sprint yok.','Yön değiştirme tekniği, %70 hızda 6–8 tekrar.']})},
    F_ACT:{name:'Maç öncesi aktivasyon',kind:'easy',cat:'activation',md:-1,build:()=>({rpe:'4',lines:['30–40 dk: dinamik ısınma, 3–4 kısa çıkış, top ile hafif teknik.','Yorgunluk bırakmayacak kadar az.']})},
    F_REC:{name:'Rejenerasyon',kind:'easy',cat:'recovery',md:1,build:()=>({rpe:'2–3',lines:['20 dk hafif bisiklet ya da yürüyüş.','Kalça, hamstring ve baldır mobilitesi.','Uyku ve beslenme bugün en önemli antrenman.']})}
  }
},
{
  id:'basketball', name:'Basketbol', sub:'Dikey sıçrama, ilk adım',
  needs:'Dikey sıçrama, ilk adım hızı, yanal çeviklik, iniş kontrolü, patellar tendon ve ayak bileği sağlığı.',
  intake:[
    {k:'pos',l:'Pozisyon',o:[['g','Guard'],['f','Forvet'],['c','Pivot']]},
    {k:'team',l:'Haftalık takım antrenmanı',o:[['0','Yok'],['2','1–2'],['4','3 ve üzeri']]},
    {k:'jt',l:'Sıçrama hedefi (cm)',t:'num',min:10,max:100,d:''}
  ],
  priority:{all:['B_CONTRAST','B_PLYO','B_COD','B_PREHAB','B_COND','B_UPPER']},
  sessions:{
    B_CONTRAST:{name:'Kuvvet + sıçrama (kontrast)',kind:'hard',cat:'power',build:(c)=>({rpe:'7–8',lines:[c.p.level==='beg'?'Başlangıç: önce kuvvet temeli ve iniş mekaniği. Kontrast (ağır hareket → sıçrama) orta seviyeden sonra.':'Ağır setten 3–4 dk sonra patlayıcı hareket (A1 → A2); çiftler arası 2–3 dk dinlenme.'],
      ex:[...COMMON.contrast(c,'box','trapdl'),R('split',3,'6/bacak','90 sn'),R('calf',3,'10/bacak','60 sn')]})},
    B_PLYO:{name:'Reaktif pliometri + iniş',kind:'hard',cat:'plyo',build:(c)=>({rpe:'7',lines:['İnişlerde dizler ayak ucu yönünde; içe kaçıyorsa seti bitir.'],
      ex:[...COMMON.landing(c),R('pogo',3,'15 temas','60 sn'),R('depth',by(c,[0,3,4]),'4','2 dk'),R('skater',3,'5/yön','90 sn')].filter(r=>r.sets>0)})},
    B_COD:{name:'İlk adım ve savunma kayması',kind:'mod',cat:'speed',build:()=>({rpe:'7',lines:['6 × 5 m patlayıcı ilk adım (iki yöne).','6 × 15 sn savunma kayma drili, 45 sn ara.','4 × kapanış (closeout) + geri pedal.']})},
    B_PREHAB:{name:'Tendon ve ayak bileği bakımı',kind:'easy',cat:'prehab',build:()=>({rpe:'4',lines:['Patellar tendon için izometrik çalışma ağrıyı yatıştırabilir; soğuk/esneme tek başına yeterli değil.'],
      ex:[R('spanish',5,'45 sn','60 sn','Ağrı 10 üzerinden 3’ü geçmesin'),R('calfIso',4,'30 sn','45 sn'),R('ankle',2,'10/taraf','—'),R('latwalk',2,'12/yön','30 sn')]})},
    B_COND:{name:'Saha kondisyonu (kesintili)',kind:'hard',cat:'interval',build:()=>({rpe:'8',lines:['Oyuna benzer: 10 × (15 sn yüksek tempo / 15 sn yürüyüş) × 3 set, setler arası 2 dk.','Setler arasında serbest atış: yorgunken teknik.']})},
    B_UPPER:{name:'Üst gövde + gövde kuvveti',kind:'mod',cat:'strength',build:()=>({rpe:'6',lines:['Temas ve ribaunt için.'],ex:[R('push',3,'8','90 sn'),R('pullup',3,'8','90 sn'),R('pallof',3,'10/yön','45 sn'),R('sideplank',3,'30 sn','30 sn')]})}
  }
},
{
  id:'volleyball', name:'Voleybol', sub:'Smaç sıçraması, blok',
  needs:'Yaklaşma sıçraması, blok çabukluğu, omuz (smaç) sağlığı, patellar tendon dayanıklılığı.',
  intake:[
    {k:'pos',l:'Pozisyon',o:[['oh','Smaçör / pasör çaprazı'],['mb','Orta oyuncu'],['s','Pasör'],['l','Libero']]},
    {k:'team',l:'Haftalık takım antrenmanı',o:[['0','Yok'],['2','1–2'],['4','3 ve üzeri']]},
    {k:'jt',l:'Sıçrama hedefi (cm)',t:'num',min:10,max:100,d:''}
  ],
  priority:{all:['V_STR','V_SHOULDER','V_PLYO','V_AGIL','V_COND','V_UPPER']},
  adjust(c,list){ if(c.p.ans.pos==='l') return ['V_STR','V_SHOULDER','V_DEF','V_COND','V_UPPER','V_DEF2']; return list; },
  sessions:{
    V_STR:{name:'Kuvvet + yaklaşma sıçraması',kind:'hard',cat:'power',build:(c)=>({rpe:'7–8',lines:[c.p.ans.pos==='l'?'Libero: alt gövde kuvveti ve alçak savunma pozisyonu için.':'Ağır hareket → sıçrama eşleşmesi.'],
      ex:[...COMMON.contrast(c, c.p.ans.pos==='l'?'skater':'box'),R('rdl',3,'6','2 dk'),R('calf',3,'10/bacak','60 sn')]})},
    V_PLYO:{name:'Reaktif sıçrama + iniş',kind:'hard',cat:'plyo',build:(c)=>({rpe:'7',lines:['Takım antrenmanında zaten çok sıçradığın için ek pliometri hacmi buna göre ayarlandı.'],
      ex:[...COMMON.landing(c),R('hurdle',by(c,[0,3,4]),'5','2 dk'),R('skater',3,'5/yön','90 sn')].filter(r=>r.sets>0)})},
    V_DEF:{name:'Libero: yanal çeviklik ve reaksiyon',kind:'mod',cat:'speed',build:()=>({rpe:'7',lines:['Libero smaç sıçraması yapmaz; savunma pozisyonu ve reaksiyon öncelikli.','6 × 10 sn yanal kayma + manşet pozisyonu.','Reaksiyon drili: 6 × 3 tekrar, uyarana dönüş.'],ex:[R('skater',3,'5/yön','90 sn'),R('latwalk',2,'12/yön','30 sn')]})},
    V_SHOULDER:{name:'Omuz ve diz koruma',kind:'easy',cat:'prehab',build:(c)=>({rpe:'4–5',lines:[c.p.ans.pos==='l'?'Manşet ve plonjonlarda omuz kontrolü için.':'Smaçta frenleme kasları (dış rotatorlar) eksantrik yüklenir.'],ex:[...COMMON.prehabShoulder(c),R('tspine',2,'8/yön','—'),R('spanish',4,'45 sn','60 sn','Patellar tendon bakımı')]})},
    V_DEF2:{name:'Libero: ilk adım ve düşme-kalkma',kind:'mod',cat:'speed',build:()=>({rpe:'6',lines:['6 × 5 m ileri/yan çıkış + alçak pozisyonda durma.','Plonjon tekniği (kontrollü) 6–8 tekrar, iki yöne.']})},
    V_AGIL:{name:'Blok adımları ve file önü çabukluk',kind:'mod',cat:'speed',build:()=>({rpe:'7',lines:['6 × blok adımı (sürgü ve çapraz adım) + blok sıçraması, 45 sn ara.','Reaksiyon: pasör yönüne göre başlama, 6 × 3.']})},
    V_COND:{name:'Ralli kondisyonu',kind:'hard',cat:'interval',build:()=>({rpe:'8',lines:['Oyuna benzer: 8 × (8 sn yüksek tempo / 15 sn dinlen) × 3 set.','Yorgunken teknik: smaç/manşet tekrarları.']})},
    V_UPPER:{name:'Üst gövde ve gövde kuvveti',kind:'mod',cat:'strength',build:()=>({rpe:'6',lines:[],ex:[R('pullup',3,'8','90 sn'),R('landmine',3,'8/kol','60 sn'),R('pallof',3,'10/yön','45 sn')]})}
  }
},
{
  id:'tennis', name:'Tenis', sub:'Kesintili efor, rotasyonel güç',
  needs:'Kesintili sprint kapasitesi, yanal hareket, rotasyonel güç (servis/forehand), omuz ve dirsek sağlığı.',
  intake:[
    {k:'surf',l:'Ana zemin',o:[['hard','Sert kort'],['clay','Toprak'],['grass','Çim']]},
    {k:'style',l:'Oyun stili',o:[['base','Baseline'],['sv','Servis-vole'],['all','All-court']]}
  ],
  priority:{all:['T_STR','T_SPEED','T_INTER','T_POWER','T_PREHAB','T_AERO']},
  sessions:{
    T_STR:{name:'Alt gövde + gövde kuvveti',kind:'hard',cat:'strength',build:(c)=>({rpe:'7',lines:[],ex:[R('split',by(c,[2,3,4]),'6–8/bacak','90 sn','RIR 2'),R('rdl',3,'6–8','2 dk'),R('latwalk',2,'12/yön','30 sn'),R('pallof',3,'10/yön','45 sn'),R('calf',3,'12/bacak','60 sn')]})},
    T_SPEED:{name:'Kort çevikliği',kind:'mod',cat:'speed',build:(c)=>({rpe:'7',lines:['Split-step ile başlayan 10 × 5–10 m çıkış (ileri, yan, geri).','Örümcek drili (spider run) 4 tekrar, tam dinlenme.',
      c.p.ans.surf==='clay'?'Toprak: kayarak duruş tekniği.':c.p.ans.surf==='grass'?'Çim: alçak gövde pozisyonu ve kısa adımlar.':'Sert kort: eklem yükü yüksek; ayakkabı ve hacmi izle.',
      c.p.ans.style==='sv'?'Servis-vole: servis sonrası fileye 3 adım geçiş + split-step + vole pozisyonu, 8 tekrar.':'']})},
    T_POWER:{name:'Rotasyonel güç + omuz/dirsek koruma',kind:'mod',cat:'power',build:()=>({rpe:'7',lines:['Kinetik zincir: kalça → gövde → omuz → kol.'],ex:[R('mbrot',4,'6/yön','90 sn'),R('mbslam',3,'6','90 sn'),R('cmj',3,'4','90 sn'),R('er',2,'15','30 sn'),R('wristecc',2,'15','30 sn')]})},
    T_INTER:{name:'Kesintili kondisyon',kind:'hard',cat:'interval',build:(c)=>({rpe:'8',lines:[
      c.p.ans.surf==='clay'?'Uzun ralliler: 3 × 8 × (20 sn yüklenme / 20 sn dinlenme), setler arası 2 dk.':'3 × 10 × (15 sn yüklenme / 20 sn dinlenme), setler arası 2 dk.',
      'Tenis kesintili bir spordur; 4 dakikalık sürekli koşu yerine sayı süresine benzer aralıklar.']})},
    T_PREHAB:{name:'Omuz, dirsek ve bilek koruma',kind:'easy',cat:'prehab',build:(c)=>({rpe:'4',lines:[],ex:[...COMMON.prehabShoulder(c),R('wristecc',3,'15','45 sn'),R('tspine',2,'8/yön','—')]})},
    T_AERO:{name:'Aerobik taban',kind:'easy',cat:'run',build:(c)=>({rpe:'3–4',lines:['30–40 dk kolay koşu, bisiklet ya da yüzme.',c.zones?`Nabız: Zone 2 (${c.zones.z2})`:'']})}
  }
},
{
  id:'cycling', name:'Bisiklet', sub:'Yol, dağ, trainer',
  needs:'Aerobik taban, eşik gücü (FTP), VO₂max, alt gövde kuvveti ve kemik sağlığı (bisiklet yük taşımayan bir spor).',
  intake:[
    {k:'ftp',l:'FTP (watt, biliyorsan)',t:'num',min:50,max:500,d:''},
    {k:'hrs',l:'Haftalık sürüş (saat)',t:'num',min:1,max:25,d:5}
  ],
  endurance:true,
  priority:{beg:['C_END','C_EASY','C_STR','C_SST','C_EASY','C_END'],int:['C_END','C_SST','C_EASY','C_VO2','C_STR','C_EASY'],adv:['C_END','C_THR','C_VO2','C_EASY','C_STR','C_EASY']},
  sessions:{
    C_END:{name:'Uzun dayanıklılık sürüşü',kind:'hard',cat:'ride',build:(c)=>({rpe:'4–5',lines:[`${Math.max(1,Math.round((+c.p.ans.hrs||5)*0.35*c.volMul*2)/2)} saat Zone 2.`,c.pz?`Güç: ${c.pz.z2}`:c.zones?`Nabız: ${c.zones.z2}`:'Rahat, konuşabilir tempo.','Saatte 40–60 g karbonhidrat.']})},
    C_EASY:{name:'Kolay sürüş',kind:'easy',cat:'ride',build:(c)=>({rpe:'2–3',lines:['45–60 dk çok rahat pedal, yüksek kadans (85–95).',c.pz?`Güç: ${c.pz.z1}`:'']})},
    C_SST:{name:'Sweet spot',kind:'hard',cat:'ride',build:(c)=>({rpe:'7',lines:['Isınma 15 dk.',by(c,['3 × 8 dk','3 × 12 dk','2 × 20 dk']),c.pz?`Güç: ${c.pz.sst}`:'Tempo: zor ama 20 dk sürdürülebilir.','Aralar 5 dk rahat.']})},
    C_THR:{name:'Eşik intervali',kind:'hard',cat:'ride',build:(c)=>({rpe:'8',lines:['Isınma 15 dk.','2 × 20 dk ya da 3 × 15 dk eşik.',c.pz?`Güç: ${c.pz.thr}`:'','Aralar 5 dk.']})},
    C_VO2:{name:'VO₂max intervali',kind:'hard',cat:'ride',build:(c)=>({rpe:'9',lines:['Isınma 15 dk.',by(c,['4 × 3 dk','5 × 4 dk','6 × 4 dk']),c.pz?`Güç: ${c.pz.vo2}`:'Tempo: neredeyse maksimal, 4 dk zor sürdürülebilir.','Aralar interval süresi kadar rahat pedal.']})},
    C_STR:{name:'Bisikletçi kuvvet seansı (ağır)',kind:'mod',cat:'strength',build:(c)=>({rpe:'7',lines:[
      'Araştırmalar: yarım squatla ağır kuvvet (ör. 4 × 4–6, ≥%80 1RM) pedal ekonomisini, sprint gücünü ve uzun sürüş sonundaki gücü artırdı; maksimal oksijen tüketimini düşürmedi.',
      'Hazırlık döneminde haftada 2, yarış döneminde haftada 1 seans kazanımı korur.','Zor interval ile aynı güne düşerse önce interval, kuvvet en az 6 saat sonra.',
      'Bisiklet kemiğe yük bindirmez; ağır kuvvet ve az sayıda sıçrama kemik sağlığını da destekler.'],
      ex:[COMMON.heavyMain(c,'halfsq'), R('stepup',3,'6/bacak','2 dk','RIR 2'), R('slrdl',3,'8/bacak','60 sn'), R('calf',3,'10/bacak','60 sn'), R('cmj',2,'4','90 sn','Kemik sağlığı için az ama patlayıcı'), R('pallof',3,'10/yön','45 sn')]})}
  }
},
{
  id:'triathlon', name:'Triatlon', sub:'Yüzme + bisiklet + koşu',
  needs:'Üç branşta aerobik taban ve eşik, bisikletten koşuya geçiş (brick) dayanıklılığı, ağır kuvvetle hareket ekonomisi ve aşırı kullanım sakatlıklarından korunma.',
  intake:[
    {k:'dist',l:'Hedef mesafe',o:[['sprint','Sprint (750 m · 20 km · 5 km)'],['oly','Olimpik (1,5 · 40 · 10 km)'],['half','70.3 (1,9 · 90 · 21,1 km)'],['full','Ironman (3,8 · 180 · 42,2 km)']]},
    {k:'hrs',l:'Haftalık antrenman (saat)',t:'num',min:3,max:25,d:7},
    {k:'weak',l:'En zayıf branşın',o:[['swim','Yüzme'],['bike','Bisiklet'],['run','Koşu']]},
    {k:'ftp',l:'FTP (watt, biliyorsan)',t:'num',min:50,max:500,d:''}
  ],
  endurance:true,
  priority:{
    beg:['TR_BIKE_END','TR_SWIM_TECH','TR_RUN_EASY','TR_STR','TR_BRICK','TR_SWIM_END'],
    int:['TR_BIKE_END','TR_SWIM_THR','TR_RUN_THR','TR_BRICK','TR_STR','TR_RUN_LONG'],
    adv:['TR_BIKE_END','TR_SWIM_THR','TR_RUN_LONG','TR_BRICK','TR_STR','TR_BIKE_SST']
  },
  adjust(c,list){ // zayıf branşa bir kaliteli seans daha
    const w=c.p.ans.weak, add={swim:'TR_SWIM_THR',bike:'TR_BIKE_SST',run:'TR_RUN_THR'}[w];
    if(add && !list.includes(add)){ const i=list.findIndex(s=>/EASY|TECH|SWIM_END/.test(s)); if(i>=0) list[i]=add; }
    return list;
  },
  sessions:{
    TR_SWIM_TECH:{name:'Yüzme: teknik + açık su becerisi',kind:'easy',cat:'swim',build:(c)=>({rpe:'4',lines:['Isınma 300 m.','8 × 50 m teknik drili (catch-up, tek kol), 20 sn ara.','6 × 50 m her 6 kulaçta ileri bakış (sighting), 20 sn ara.','4 × 100 m rahat, iki tarafa nefes.','Soğuma 200 m. Toplam ≈ 1,6 km.']})},
    TR_SWIM_END:{name:'Yüzme: aerobik dayanıklılık',kind:'mod',cat:'swim',build:(c)=>({rpe:'5',lines:['Isınma 400 m.',by(c,['6 × 150 m rahat-orta, 20 sn ara','5 × 300 m aerobik, 30 sn ara','4 × 500 m aerobik, 30 sn ara']),'Soğuma 200 m.']})},
    TR_SWIM_THR:{name:'Yüzme: eşik (CSS) seti',kind:'hard',cat:'swim',stress:['shoulder'],alt:'TR_SWIM_TECH',build:(c)=>({rpe:'7',lines:['Isınma 400 m + 4 × 50 m artan.',by(c,['8 × 100 m eşik, 20 sn ara','12 × 100 m eşik, 15 sn ara','4 × 400 m eşik, 30 sn ara']),'Eşik tempo: 400 m dereceni 4’e bölüp 100 m başına +3–5 sn.','Soğuma 200 m.']})},
    TR_BIKE_END:{name:'Bisiklet: uzun dayanıklılık',kind:'hard',cat:'ride',build:(c)=>{ const h=Math.max(1,Math.round((+c.p.ans.hrs||7)*({sprint:.22,oly:.26,half:.32,full:.36})[c.p.ans.dist||'oly']*c.volMul*2)/2);
      return {rpe:'4–5',lines:[`${String(h).replace('.',',')} saat Zone 2.`, c.zones?`Nabız: ${c.zones.z2}`:'Konuşabileceğin tempo.','Saatte 60–90 g karbonhidrat dene: yarış beslenmesinin provası.', ['half','full'].includes(c.p.ans.dist)?'Son 30 dk yarış temposunda (Zone 3).':'']}; }},
    TR_BIKE_SST:{name:'Bisiklet: sweet spot',kind:'hard',cat:'ride',build:(c)=>({rpe:'7',lines:['Isınma 15 dk.',by(c,['3 × 8 dk','3 × 12 dk','2 × 20 dk']),'Zor ama 20 dk sürdürülebilir tempo (FTP’nin ~%88–94’ü).','Aralar 5 dk rahat.']})},
    TR_RUN_EASY:{name:'Koşu: kolay',kind:'easy',cat:'run',build:(c)=>({rpe:'3–4',lines:[by(c,['30 dk','40 dk','50 dk'])+' Zone 2.', c.zones?`Nabız: ${c.zones.z2}`:'Burnundan nefes alabileceğin tempo.','Son 4 × 20 sn rahat hızlanma (strides).']})},
    TR_RUN_THR:{name:'Koşu: eşik intervali',kind:'hard',cat:'run',stress:['achilles','knee'],build:(c)=>({rpe:'7',lines:['Isınma 15 dk kolay.',by(c,['3 × 6 dk eşik, 2 dk jog','3 × 10 dk eşik, 2 dk jog','4 × 10 dk eşik, 2 dk jog']),'Eşik: zor ama 40–60 dk sürdürülebilir tempo.','Soğuma 10 dk.']})},
    TR_RUN_LONG:{name:'Koşu: uzun koşu',kind:'hard',cat:'run',stress:['achilles','knee'],build:(c)=>({rpe:'4–5',lines:[({sprint:'50–60 dk',oly:'60–75 dk',half:'75–100 dk',full:'1,5–2,5 saat'})[c.p.ans.dist||'oly']+' Zone 2, düz ya da hafif engebeli.','Uzun bisiklet gününün ertesine koyma; bacaklar dinç olsun.']})},
    TR_BRICK:{name:'Brick: bisiklet → koşu',kind:'hard',cat:'ride',build:(c)=>({rpe:'6–7',lines:[
      by(c,['45 dk bisiklet (son 10 dk yarış temposu)','60–75 dk bisiklet (son 20 dk yarış temposu)','90 dk bisiklet (son 30 dk yarış temposu)']),
      'Hemen ardından '+by(c,['10 dk','15–20 dk','20–30 dk'])+' koşu: ilk 5 dk kontrollü, sonra yarış temposu.','Amaç geçişte bacağın "beton" hissine alışmak; geçiş süresini de çalış.']})},
    TR_STR:{name:'Triatlet kuvvet seansı',kind:'mod',cat:'strength',build:(c)=>({rpe:'7',lines:[
      'Araştırma: 26 hafta boyunca önce orta yük (8–12 tekrar), sonra ağır yük (1–6 tekrar, ≥%85 1RM) ile yapılan kuvvet antrenmanı triatletlerde bisiklet ve koşu ekonomisini iyileştirdi.',
      'Kuvvet, ağır antrenman hacmine karşı aşırı kullanım sakatlıklarından korunmaya da yardımcı olur.','Zor seansla aynı güne düşerse o seanstan sonra yap.', raceNear(c)?'Yarışa az kaldı: bakım dozu.':''],
      ex:[COMMON.heavyMain(c,'split'), R('slrdl',3,'6–8/bacak','90 sn','RIR 2'), R('stepup',2,'8/bacak','90 sn','Pedal ve koşu itişine benzer'), R('pullup',3,by(c,['6–8','6','5']),'2 dk','Yüzme çekişi için'),
        R('calf',3,'8/bacak (ağır)','90 sn'), R('slbal',2,'30 sn/bacak','30 sn','Ayak bileği stabilitesi'), R('latwalk',2,'12/yön','30 sn','Kalça stabilitesi')]})}
  }
},
{
  id:'strength', name:'Kuvvet ve fitness', sub:'Salon, ev, ekipmansız',
  needs:'Hedefe göre maksimal kuvvet, kas kütlesi ya da genel kondisyon; ilerleyici yüklenme.',
  intake:[
    {k:'goal',l:'Ana hedef',o:[['str','Kuvvet'],['hyp','Kas kütlesi'],['gen','Genel fitness / yağ kaybı']]},
    {k:'kb',l:'Kettlebell kullanıyor musun?',o:[['no','Hayır'],['yes','Evet']]}
  ],
  priority:{all:['G_FULL_A','G_FULL_B','G_COND','G_FULL_C','G_COND2','G_MOB']},
  fixedOrder:true,
  adjust(c,list){
    const d=c.p.days, kb=c.p.ans.kb==='yes';
    let out = d>=4 ? ['G_LOWER','G_UPPER','G_LOWER2','G_UPPER2','G_COND','G_MOB'] : list.slice();
    if(!kb) return out;
    // Kettlebell kullanan: genel fitness hedefinde devre öne alınır, kuvvet/kas hedefinde kondisyon günü devreye döner
    if(c.p.ans.goal==='gen') return d<=2 ? ['G_FULL_A','KB_CIRCUIT'] : d===3 ? ['G_FULL_A','KB_CIRCUIT','G_FULL_B'] : ['G_FULL_A','KB_CIRCUIT','G_FULL_B','KB_CIRCUIT2','G_FULL_C','G_MOB'];
    out = out.map(s=>s==='G_COND'?'KB_CIRCUIT':s);
    if(d===3) out = ['G_FULL_A','G_FULL_B','KB_CIRCUIT'];
    return out;
  },
  sessions:(()=>{
    const pres = c => ({str:['4–5','3–5','RIR 2, 2–3 dk dinlenme'],hyp:['3–4','6–12','RIR 1–3, 90 sn–2 dk'],gen:['3','8–12','RIR 2–3, 60–90 sn']})[c.p.ans.goal||'gen'];
    // Ana hareket = hedefe göre; yardımcı hareket ve gövde = kendi aralığı
    const MAIN=['squat','trapdl','rdl','push','ohp','pullup','row','hipthrust'];
    const ACC={split:['3','8–10/bacak'],stepup:['3','10/bacak'],calf:['3','12–15/bacak'],er:['2–3','12–15'],ytw:['2','8 her harf'],pallof:['3','10/yön'],deadbug:['3','8/yön'],sideplank:['3','30 sn/yön']};
    const mk = (ids,name)=>({name,kind:'hard',cat:'strength',build:(c)=>{const p=pres(c);let k=0;return {rpe:'7–8',lines:[`Ana hareketler: ${p[0]} set × ${p[1]} tekrar — ${p[2]}.`,'Yardımcı hareketler ve gövde: belirtilen aralıkta, RIR 2.','Her hafta ya tekrar ya da yük ekle; tekniği bozulan set sayılmaz.'],
      ex:ids.map(id=>{ const rst={str:'2–3 dk',hyp:'90 sn',gen:'75 sn'}[c.p.ans.goal||'gen']; if(MAIN.includes(id) && k++<3) return R(id,p[0],p[1],rst,''); const a=ACC[id]||['3','8–12']; return R(id,a[0],a[1],'60 sn',''); })}}});
    return {
      G_FULL_A:mk(['squat','push','row','rdl','pallof'],'Tüm vücut A'),
      G_FULL_B:mk(['trapdl','ohp','pullup','split','deadbug'],'Tüm vücut B'),
      G_FULL_C:mk(['split','push','row','hipthrust','sideplank'],'Tüm vücut C'),
      G_LOWER:mk(['squat','rdl','split','calf','deadbug'],'Alt gövde A'),
      G_UPPER:mk(['push','row','ohp','pullup','er'],'Üst gövde A'),
      G_LOWER2:mk(['trapdl','split','hipthrust','calf','pallof'],'Alt gövde B'),
      G_UPPER2:mk(['ohp','pullup','push','row','ytw'],'Üst gövde B'),
      G_COND:{name:'Kondisyon',kind:'mod',cat:'interval',build:(c)=>({rpe:'6–8',lines:[by(c,['20 dk tempolu yürüyüş/bisiklet + 6 × 30 sn canlı','8 × 1 dk zor / 1 dk rahat (bisiklet, kürek, koşu)','10 × 1 dk zor / 1 dk rahat + 10 dk Zone 2'])]})},
      G_COND2:{name:'Zone 2 kardiyo',kind:'easy',cat:'interval',build:(c)=>({rpe:'3–4',lines:['30–45 dk rahat tempo kardiyo.',c.zones?`Nabız: ${c.zones.z2}`:'']})},
      KB_CIRCUIT:{name:'Kettlebell kuvvet-kondisyon devresi',kind:'hard',cat:'interval',build:(c)=>{
        const kg = c.p.sex==='k' ? by(c,['8','12','16']) : by(c,['12–16','16–20','24']);
        return {rpe:'7–8',circuit:true,lines:[
          `İstasyon devresi: hareketleri sırayla, aralarında 20–30 sn geçişle yap; bir tur bitince 90 sn–2 dk dinlen. ${by(c,['3','4','5'])} tur.`,
          `Önerilen kettlebell: ${kg} kg. Snatch'te teknik bozuluyorsa hafif kettlebell ya da swing ile başla.`,
          'Araştırmalar: 4 haftalık kettlebell snatch programı aerobik kapasiteyi (VO₂max) klasik devre antrenmanından fazla artırdı; sürekli swing nabzı maksimumun yaklaşık %87’sine çıkarıyor. Yani hem kuvvet hem kondisyon çalışır.',
          c.zones?`Hedef nabız devre boyunca yaklaşık Zone 3–4 (${c.zones.z2.split('–')[1]||''}+ atım/dk); son turlarda yükselmesi normal.`:'Nabız devre boyunca orta-yüksek seviyede kalır; konuşmak zorlaşır ama nefesin kontrolde olmalı.'],
          ex:[R('kbsnatch',by(c,[3,4,5]),'5/kol','geçiş','Ardından aynı kolla push press'),R('kbpress',by(c,[3,4,5]),'5/kol','geçiş'),R('kbfront',by(c,[3,4,5]),'8','geçiş'),
              R('kbrow',by(c,[3,4,5]),'8/kol','geçiş'),R('farmer',by(c,[3,4,5]),'30–40 m','geçiş','İki elde kettlebell'),R('kbswing',by(c,[3,4,5]),'15','tur sonu 90 sn–2 dk','Patlayıcı kalça itişi')]};}},
      KB_CIRCUIT2:{name:'Kettlebell intervali (snatch 15:15)',kind:'mod',cat:'interval',build:(c)=>({rpe:'7',lines:[
          'Isınma 5 dk: halo, goblet squat, hafif swing.', by(c,['10 dk: 15 sn swing / 15 sn dinlen','15 dk: 15 sn snatch (kol değiştirerek) / 15 sn dinlen','20 dk: 15 sn snatch / 15 sn dinlen']),
          'Bu protokol (15:15) araştırmada aerobik kapasiteyi artırmak için kullanıldı. Her 15 sn’de 5–7 tekrar hedefle; form bozulursa dur.']})},
      G_MOB:{name:'Mobilite + hafif kardiyo',kind:'easy',cat:'mobility',build:()=>({rpe:'2–3',lines:['20 dk yürüyüş.'],ex:[R('tspine',2,'8/yön'),R('couch',2,'45 sn/taraf'),R('hip9090',2,'6/yön'),R('ankle',2,'10/taraf')]})}
    };
  })()
},
{
  id:'posture', name:'Duruş ve günlük yaşam', sub:'Masa başı, sedanter',
  needs:'Hareket çeşitliliği, genel kuvvet, kardiyovasküler sağlık. Postür ile ağrı arasındaki ilişki zayıftır; en etkili yol düzenli hareket ve kuvvettir.',
  intake:[
    {k:'sit',l:'Günlük oturma süresi',o:[['6','4–6 saat'],['8','6–8 saat'],['10','8+ saat']]},
    {k:'comp',l:'Ana şikâyet',o:[['neck','Boyun / üst sırt'],['back','Bel'],['none','Şikâyet yok, form için']]}
  ],
  sedentary:true,
  priority:{all:['P_STR','P_WALK','P_MOB','P_STR2','P_WALK','P_MOB']},
  sessions:{
    P_STR:{name:'Temel kuvvet A',kind:'mod',cat:'strength',build:(c)=>({rpe:'6',lines:['Kuvvet antrenmanı bel ve boyun ağrısında en iyi kanıta sahip yaklaşımlardan biridir.'],ex:[R('squat',by(c,[2,3,3]),'10','90 sn','RIR 3'),R('row',3,'10','60 sn'),R('hipthrust',3,'12','60 sn'),R('birddog',2,'8/yön','30 sn'),R('chintuck',2,'8 × 5 sn','—')]})},
    P_STR2:{name:'Temel kuvvet B',kind:'mod',cat:'strength',build:(c)=>({rpe:'6',lines:[],ex:[R('stepup',3,'10/bacak','60 sn'),R('push',3,'8–10','60 sn'),R('rdl',3,'10','60 sn'),R('sideplank',2,'20–30 sn/yön','30 sn'),R('ytw',2,'8','30 sn')]})},
    P_WALK:{name:'Tempolu yürüyüş',kind:'easy',cat:'walk',build:(c)=>({rpe:'3–4',lines:['30–40 dk tempolu yürüyüş (hafif nefes nefese).',c.zones?`Nabız: ${c.zones.z2}`:'']})},
    P_MOB:{name:'Mobilite + nefes',kind:'easy',cat:'mobility',build:(c)=>({rpe:'2',lines:['15–20 dk.',c.p.ans.comp==='neck'?'Ekran yüksekliğini göz hizasına getir; her 30–45 dk’da 2 dk hareket molası.':'Her 30–45 dk’da kalk, 2 dk yürü.'],ex:[R('catcow',2,'8'),R('tspine',2,'8/yön'),R('couch',2,'45 sn/taraf'),R('wallang',2,'8'),R('chintuck',2,'8 × 5 sn')]})}
  }
}
];

const INJURIES = [
  ['achilles','Aşil / baldır'],['knee','Diz önü / patellar tendon'],['hamstring','Arka adale (hamstring)'],
  ['groin','Kasık / adduktor'],['lowback','Bel'],['shoulder','Omuz'],['ankle','Ayak bileği']
];
const RED_FLAGS = [
  'Kola ya da bacağa yayılan ağrı, uyuşma veya güç kaybı',
  'Gece uyandıran ya da dinlenmekle geçmeyen ağrı',
  'Yakın zamanda düşme, darbe veya kaza',
  'Açıklanamayan kilo kaybı, ateş',
  'Göğüs ağrısı, egzersizde nefes darlığı veya bayılma'
];

/* Ağrı bölgesi → olası zayıf halka ve hedefli program. Teşhis değildir; amaç yükü azaltıp destekleyici kasları güçlendirmek. */
const PAIN_AREAS = [
  {k:'shin', name:'Kaval kemiği (ön/iç)', inj:'ankle', blk:{id:'p_shin', name:'Kaval kemiği yükü', why:'kaval kemiği ağrısı',
    ev:'Kaval kemiği iç kenarı ağrısı (shin splints) yaşayan koşucuların tek bacak topuk kaldırmada daha az tekrar yaptığı görüldü. Baldır ve soleus kuvveti ile hacmin kademeli artırılması temel yaklaşımdır.',
    ex:[['calf',3,'15/bacak (3 sn iniş)'],['soleus',3,'15/bacak'],['tibraise',2,'15'],['shortfoot',2,'8 × 5 sn']]}},
  {k:'calf', name:'Baldır / aşil', inj:'achilles', blk:{id:'p_ach', name:'Aşil ve baldır kuvveti', why:'baldır/aşil ağrısı',
    ev:'Aşil tendinopatisinde yavaş ve ağır direnç (heavy slow resistance) ile eksantrik baldır egzersizleri benzer ve kalıcı iyileşme sağladı; yük ağrıyı 3–4/10 üstüne çıkarmamalı.',
    ex:[['calf',3,'12/bacak (3 sn çıkış, 3 sn iniş)'],['soleus',3,'12/bacak'],['slbal',2,'30 sn/bacak']]}},
  {k:'kneefront', name:'Diz önü', inj:'knee', blk:{id:'p_pfp', name:'Diz önü yükü', why:'diz önü ağrısı',
    ev:'Diz önü (patellofemoral) ağrısında uluslararası uzlaşı: kalça ve diz kuvvetlendirmesinin birlikte yapılması en etkili yaklaşım; izometrik çalışma ağrıyı kısa vadede yatıştırabilir.',
    ex:[['spanish',3,'30–45 sn'],['latwalk',3,'12/yön'],['clam',2,'15/taraf'],['split',2,'8/bacak (ağrısız aralıkta)']]}},
  {k:'kneeout', name:'Diz dışı / uyluk dışı', inj:'knee', blk:{id:'p_itb', name:'Kalça abdüktör kuvveti', why:'diz dışı ağrısı',
    ev:'Diz dışı (iliotibial bant) ağrısı yaşayan koşucularda kalça abdüktör kasları zayıf bulundu; 6 haftalık kalça kuvvetlendirmesiyle koşucuların çoğu ağrısız koşuya döndü.',
    ex:[['sideplank',3,'30 sn/yön'],['latwalk',3,'12/yön'],['clam',3,'15/taraf'],['slrdl',2,'8/bacak']]}},
  {k:'heel', name:'Topuk / ayak tabanı', inj:'ankle', blk:{id:'p_heel', name:'Ayak tabanı ve baldır', why:'topuk/ayak tabanı ağrısı',
    ev:'Topuk ağrısında (plantar fasiit) yüksek yüklü baldır kaldırma (parmak altına havlu koyarak) germeye göre 3 ayda daha iyi sonuç verdi.',
    ex:[['calf',3,'12/bacak (parmak altı havlu, yavaş)'],['shortfoot',3,'8 × 5 sn'],['soleus',2,'12/bacak']]}},
  {k:'ham', name:'Arka uyluk', inj:'hamstring', blk:{id:'p_ham', name:'Arka uyluk kuvveti', why:'arka uyluk ağrısı',
    ev:'Nordic hamstring egzersizi arka uyluk yaralanma riskini yaklaşık yarıya indirdi; ağrı varken önce izometrik köprü ile başlanır.',
    ex:[['bridgeIso',3,'30 sn'],['slrdl',2,'8/bacak (hafif)']]}},
  {k:'hip', name:'Kalça / kalça yanı', inj:null, blk:{id:'p_hip', name:'Kalça stabilitesi', why:'kalça ağrısı',
    ev:'Kalça yanı ağrısında kalça orta kasının (gluteus medius) yüklenmesi ve bacakları çaprazlamaktan kaçınmak önerilir; yan plank ve lastikli yan yürüyüş bu kası hedefler.',
    ex:[['sideplank',3,'30 sn/yön'],['latwalk',3,'12/yön'],['clam',2,'15/taraf']]}},
  {k:'back', name:'Bel', inj:'lowback', blk:{id:'p_back', name:'Gövde dayanıklılığı', why:'bel ağrısı',
    ev:'Bel ağrısında egzersiz tedavisi ağrı ve işlevi iyileştirir; gövde dayanıklılık egzersizleri (bird dog, yan plank) belin nötr pozisyonda yük taşımasını destekler.',
    ex:[['birddog',3,'8/taraf'],['sideplank',2,'30 sn/yön'],['deadbug',2,'8/yön']]}}
];

/* Düzeltici bloklar: 3D test bulgusu → kanıta dayalı hedefli program (haftada 3 gün, ısınmada 10–12 dk, en az 6–8 hafta) */
const CORRECTIVE = [
  {keys:/^(valgus|lv|slsv)/, id:'knee', name:'Diz kontrolü', why:'diz içe kaçışı',
    ev:'Kalça ve ayak bileği odaklı 2–10 haftalık egzersiz programları diz içe kaçışını azalttı. Kalça kuvvetinin etkisi en çok tek bacak sıçrama inişinde görülüyor; yumuşak iniş tekniği tek başına bile risk etkenlerini azaltıyor, sıçrama + kuvvetle birleşince etkisi artıyor.',
    ex:[['latwalk',3,'12/yön'],['clam',2,'15/taraf'],['split',2,'8/bacak (3 sn iniş, diz ayak hizasında)'],['snap',3,'5 (sessiz iniş)'],['shortfoot',3,'8 × 5 sn']]},
  {keys:/^varus/, id:'varus', name:'Diz hizası (dışa açılma)', why:'inişte/koşuda dizin dışa açılması',
    ev:'Dinamik diz dışa açılması daha az çalışılmış bir konu; mevcut öneriler adduktor kuvveti (Copenhagen egzersizi adduktor kuvvetini ve kasık yaralanma riskini azaltmada etkili bulundu), dizin ikinci parmak hizasında tutulduğu tek bacak çalışmaları ve ayak tabanının üç noktadan basma kontrolüne dayanır. Ağrı veya geçmiş bağ yaralanması varsa fizyoterapist değerlendirmesi önerilir.',
    ex:[['copen',3,'15–20 sn/taraf'],['split',3,'8/bacak (diz 2. parmak hizasında)'],['slbal',3,'30 sn/bacak'],['shortfoot',2,'8 × 5 sn']]},
  {keys:/^(pron|cross)/, id:'foot', name:'Ayak kontrolü (içe basma)', why:'koşuda/inişte ayağın içe basması',
    ev:'Kısa ayak (short foot) egzersizi düzenli yapıldığında ayak kemerinin çökmesini (naviküler düşme) azalttı. Ayak içi kasları, baldır kuvveti ve kalça abdüktör çalışması birlikte basış kontrolünü destekler; etki için en az 4–8 hafta, haftada 3 gün.',
    ex:[['shortfoot',3,'8 × 5 sn'],['calf',3,'12/bacak (3 sn iniş)'],['slbal',3,'30 sn/bacak'],['latwalk',2,'12/yön']]},
  {keys:/^(stiff|ic)$/, id:'land', name:'Yumuşak iniş', why:'sert iniş',
    ev:'İniş tekniği eğitimi (yumuşak iniş, dizleri bükerek karşılama) diz bükülme açısını artırıp eklem yükünü azaltıyor; sıçrama-kuvvet çalışmasıyla birleşince etkisi büyüyor.',
    ex:[['snap',3,'5'],['stick',3,'4 (2 sn tut)'],['spanish',2,'30 sn']]},
  {keys:/^(trunk|heel|depth)$/, id:'ankle', name:'Ayak bileği ve squat mekaniği', why:'squatta gövde eğimi / topuk kalkması / derinlik',
    ev:'Topuk kalkması ve gövdenin öne düşmesi çoğunlukla ayak bileği hareket kısıtlılığı ve teknikle ilgili. Ayak bileği mobilitesi ve yavaş inişli (tempolu) squat ile derinlik ve dik gövde çalışılır.',
    ex:[['ankle',2,'10/taraf'],['hip9090',2,'6/yön'],['squat',3,'6 (3 sn iniş, topuk altı 1–2 cm yükseltili, hafif)']]},
  {keys:/^(pelvic|lean)$/, id:'hip', name:'Kalça stabilitesi', why:'pelvis düşüşü / gövdenin yana eğilmesi',
    ev:'Tek bacakta pelvisin düşmesi kalça orta kasının (gluteus medius) kontrolüyle ilişkili; yan plank, lastikli yan yürüyüş ve tek bacak çalışmalarıyla hedeflenir.',
    ex:[['sideplank',3,'30 sn/yön'],['latwalk',2,'12/yön'],['slrdl',2,'8/bacak']]},
  {keys:/^shift$/, id:'sym', name:'Tek bacak dengesi', why:'yana ağırlık kaydırma',
    ev:'Squatta bir tarafa kayma çoğunlukla iki bacak arasındaki kuvvet farkını gösterir; tek bacak hareketleri zayıf tarafı ayrıca çalıştırır.',
    ex:[['split',2,'8/bacak (zayıf taraftan başla)'],['slrdl',2,'8/bacak']]},
  {keys:/^cva$/, id:'neck', name:'Boyun ve üst sırt', why:'öne kaymış baş pozisyonu',
    ev:'Meta-analizlere göre derin boyun fleksörü (çene geri) ve kürek kemiği stabilizasyon egzersizleri baş-boyun açısını iyileştirdi; en az 8 haftalık programlarda etki daha büyük.',
    ex:[['chintuck',3,'10 × 10 sn'],['row',3,'12 (kürek kemiklerini sık)'],['ytw',2,'8 her harf'],['tspine',2,'8/yön']]},
  {keys:/^(sht|pvt)$/, id:'trunk', name:'Gövde simetrisi', why:'omuz / kalça seviye farkı',
    ev:'Fotoğraftaki seviye farkı duruş alışkanlığından da kaynaklanabilir; tek taraflı gövde ve sırt çalışması dengeyi destekler. Belirgin farkta fizyoterapist değerlendirmesi önerilir.',
    ex:[['sideplank',2,'30 sn/yön'],['row',2,'10/kol (tek kol)'],['birddog',2,'8/taraf']]}
];


/* Programların bilimsel dayanağı: hakemli çalışmalarda test edilmiş yöntemler.
   Not: bu çalışmalar yöntemi test etti; FormCoach programının kendisi ayrı bir klinik çalışmada test edilmedi. */
const EVIDENCE_SRC = {
  storen:   ['Maksimal kuvvet antrenmanı (yarım squat 4×4) uzun mesafe koşucularında koşu ekonomisini iyileştirdi.','Støren ve ark., 2008 · Medicine & Science in Sports & Exercise'],
  ronnestad:['Ağır kuvvet antrenmanı antrenmanlı bisikletçilerde performans belirleyicilerini ve performansı iyileştirdi.','Rønnestad ve ark., 2010 · European Journal of Applied Physiology'],
  rmreview: ['Dayanıklılık sporcularında kuvvet antrenmanının nasıl planlanacağına dair derleme (yükler, sıklık, periyotlama).','Rønnestad ve Mujika, 2014 · Scandinavian Journal of Medicine & Science in Sports'],
  li2019:   ['Antrenmanlı uzun mesafe koşucularında kompleks (ağır set + sıçrama) antrenman, yalnız ağır kuvvete göre koşu ekonomisi ve 5 km derecesinde benzer ya da biraz daha iyi gelişme sağladı.','Li ve ark., 2019 · PeerJ'],
  seitz:    ['Ağır kuvvet sonrası sıçrama ve sprint performansının artışı (kontrast antrenman); dinlenme süresinin etkisi.','Seitz ve Haff, 2016 · Sports Medicine (meta-analiz)'],
  petersen: ['Nordic hamstring egzersizi futbolcularda hamstring yaralanmalarını azalttı.','Petersen ve ark., 2011 · American Journal of Sports Medicine'],
  fifa11:   ['Yapılandırılmış ısınma programı (FIFA 11+) genç futbolcularda yaralanmaları azalttı.','Soligard ve ark., 2008 · BMJ'],
  hewett:   ['Nöromüsküler antrenman (iniş tekniği, sıçrama) kadın sporcularda diz bağı yaralanmalarını azalttı.','Hewett ve ark., 1999 · American Journal of Sports Medicine'],
  haroy:    ['Copenhagen adduktor egzersizi futbolcularda kasık sorunlarını azalttı.','Harøy ve ark., 2019 · British Journal of Sports Medicine'],
  ferber:   ['Kalça ve core kuvvetlendirme koşucularda diz önü ağrısını azalttı, kalça kuvvetini artırdı.','Ferber ve ark., 2015 · Journal of Athletic Training'],
  mulligan: ['Kısa ayak egzersizi ayak kemeri çökmesini (naviküler düşme) azalttı.','Mulligan ve Cook, 2013 · Manual Therapy'],
  falatic:  ['Kettlebell snatch protokolü 4 haftada maksimal oksijen tüketimini (VO2max) artırdı.','Falatic ve ark., 2015 · Journal of Strength and Conditioning Research'],
  who2020:  ['Yetişkinlere haftada en az 2 gün, tüm büyük kas gruplarını çalıştıran kuvvet antrenmanı önerilir (koşucu programındaki üst vücut bölümünün dayanağı).','Bull ve ark., 2020 · British Journal of Sports Medicine (WHO kılavuzu)'],
  arellano: ['Kol salınımı kısıtlandığında koşunun enerji maliyeti %3–13 arttı; kolların görevi gövde dönmesini dengelemek.','Arellano ve Kram, 2014 · Journal of Experimental Biology'],
  mcgowan:  ['Isınma vücut ve kas sıcaklığını, oksijen kullanım hızını ve kas-sinir hazırlığını artırır; aktif ısınma sonraki eforu kolaylaştırır.','McGowan ve ark., 2015 · Sports Medicine (derleme)'],
  mtss:     ['Kaval kemiği ağrısı olan koşucular tek bacak topuk kaldırmada belirgin şekilde daha az tekrar yaptı.','Madeley ve ark., 2007 J Sci Med Sport'],
  pfpcons:  ['Diz önü ağrısında kalça ve diz kuvvetlendirmesinin birlikte yapılması önerilir.','Crossley ve ark., 2016 Br J Sports Med (uluslararası uzlaşı)'],
  itbs:     ['Diz dışı ağrısı olan koşucularda kalça abdüktör zayıflığı; 6 haftalık kalça kuvvetlendirmesiyle çoğu ağrısız koşuya döndü.','Fredericson ve ark., 2000 Clin J Sport Med'],
  plantar:  ['Topuk ağrısında yüksek yüklü baldır kaldırma, germeye göre 3 ayda daha iyi sonuç verdi.','Rathleff ve ark., 2015 Scand J Med Sci Sports'],
  hsr:      ['Aşil tendinopatisinde ağır-yavaş direnç ve eksantrik egzersiz benzer kalıcı iyileşme sağladı.','Beyer ve ark., 2015 Am J Sports Med'],
  treadmill1: ['Koşu bandında %1 eğim, dışarıda koşmanın enerji maliyetine (hava direnci) en yakın sonucu verir.','Jones & Doust, 1996 J Sports Sci'],
  taper:    ['Yarış öncesi 2–3 haftalık hacim azaltma (yaklaşık %40–60), şiddet korunarak, performansı ortalama %2–3 artırır.','Bosquet ve ark., 2007 Med Sci Sports Exerc (meta-analiz)'],
  talktest: ['Konuşma testi: rahat konuşabildiğin son kademe 1. eşiğe (VT1), "emin değilim" kademesi 2. eşiğe yakındır; laboratuvarsız tempo belirlemede geçerli bir yöntem.','Foster ve ark., 2008 J Strength Cond Res · Reed & Pipe, 2014 · De Lucca ve ark., 2021 Kinesiology'],
  rpecr10:  ['Koşucularda Borg CR10 zorluk puanı yaklaşık 4 = 2 mmol/L, 6,5 = 4 mmol/L laktat sınırına karşılık gelir.','Dantas ve ark., 2015 J Strength Cond Res (n=95 koşucu)'],
  tanaka:   ['Maksimum nabız tahmini: 208 − 0,7 × yaş. Bireysel sapma ±10 atım olabilir; test ya da yarışta görülen en yüksek nabız daha doğrudur.','Tanaka, Monahan & Seals, 2001 J Am Coll Cardiol'],
  ramp:     ['Isınma modeli: yükselt (raise), aktive et ve hareketlilik (activate, mobilise), hazırla (potentiate).','Jeffreys, 2007/2019 · RAMP modeli, UKSCA'],
  kay2012:  ['Bir kasta 60 sn ve üzeri statik esneme, hemen sonraki kuvvet ve güç performansını düşürme eğiliminde; kısa süreli etkisi küçük.','Kay ve Blazevich, 2012 · Medicine & Science in Sports & Exercise (sistematik derleme)'],
  panasci:  ['Isınmada orta süreli dinamik esneme, rekreasyonel koşucularda koşu ekonomisini ve tükenme süresini iyileştirdi; 60 sn statik esneme iyileştirmedi.','Panascì ve ark., 2024 · rekreasyonel koşucular'],
  plyowu:   ['Pliometrik ısınma (sıçrama drilleri) rekreasyonel dayanıklılık sporcularında koşu ekonomisini iyileştirdi.','Frontiers in Physiology, 2020 · randomize çapraz desen'],
  priming:  ['Zorlu bir efordan önce yapılan kısa yoğun ısınma (priming) oksijen alım hızını artırır ve dayanıklılık performansını destekleyebilir.','Goulding, Burnley ve Wüst, 2023 · Sports Medicine (derleme)'],
  tid:      ['Elit dayanıklılık sporcuları antrenmanın yaklaşık %80’ini düşük yoğunlukta yapıyor; piramit ve polarize dağılım eşik ağırlıklı antrenmandan etkili.','Stöggl ve Sperlich, 2015 · Frontiers in Physiology; Kenneally ve ark., 2018 (derleme)'],
  nielsen14:['Yeni başlayanlarda iki haftada %30’dan fazla mesafe artışı, mesafeye bağlı sakatlık riskini artırdı.','Nielsen ve ark., 2014 · Journal of Orthopaedic & Sports Physical Therapy'],
  nielsen25:['Tek bir koşunun son 30 günün en uzun koşusunu %10’dan fazla geçmesi aşırı kullanım sakatlığı riskini artırdı (5.205 koşucu, 18 ay).','Nielsen ve ark., 2025 · British Journal of Sports Medicine'],
  heider:   ['Adım sıklığını %5–10 artırmak diz ve kalçanın emdiği yükü azalttı.','Heiderscheit ve ark., 2011 · Medicine & Science in Sports & Exercise'],
  cooldown: ['Aktif soğuma nabız ve solunumun normale dönüşünü hızlandırıyor; kas ağrısını ve sakatlığı belirgin azaltmıyor.','Van Hooren ve Peake, 2018 · Sports Medicine (derleme)'],
  yr1:      ['Yeni başlayanlarda dayanıklılık ilk 6 ayda hızla gelişti, sonra yavaşladı (1 yıllık antrenman çalışması).','Scharhag-Rosenberger ve ark., 2009 · Medicine & Science in Sports & Exercise'],
  issn:     ['Sporcu beslenmesi: karbonhidrat, protein ve zamanlama önerileri; yavaş kilo kaybı performansı daha iyi korur.','ISSN pozisyon bildirileri, 2017 ve 2019'],
  schoenfeld:['Kas kütlesi için haftalık set sayısı ile hipertrofi arasındaki doz-yanıt ilişkisi.','Schoenfeld ve ark., 2017 · Journal of Sports Sciences (meta-analiz)']
};
const BRANCH_EVIDENCE = {
  running:['storen','rmreview','ferber','mulligan','who2020','arellano','mcgowan','ramp','kay2012','panasci','plyowu','priming','tid','nielsen14','nielsen25','heider','cooldown','yr1','issn','talktest','rpecr10','tanaka','mtss','pfpcons','itbs','plantar','hsr','treadmill1','taper','seitz','li2019'], triathlon:['storen','ronnestad','rmreview','ferber','who2020'], cycling:['ronnestad','rmreview'],
  football:['seitz','petersen','fifa11','haroy'], basketball:['seitz','hewett'], volleyball:['seitz','hewett'], tennis:['seitz','hewett'],
  swimming:['rmreview'], strength:['schoenfeld','falatic'], posture:['ferber']
};
const EVIDENCE_NOTE = 'Bu program, hakemli bilimsel çalışmalarda test edilmiş antrenman yöntemlerinden derlenmiştir; seviyene, ekipmanına, saat verine ve analiz sonuçlarına göre FormCoach tarafından uyarlanır. Program tıbbi bir tedavi değildir.';


/* ---------- HEDEF GERÇEKÇİLİĞİ ----------
   Kaynaklar: 1 yıllık antrenman çalışmasında başlangıç seviyesindekilerin dayanıklılığı ilk 6 ayda hızla gelişip sonra yavaşladı (Scharhag-Rosenberger 2009);
   başlangıç seviyesindeki koşucular ilk yılda temposunu %10–15, deneyimliler %3–5 geliştirebiliyor (antrenör derlemeleri). Kazanç yıllar içinde azalır. */
const DAY_K = {2:0.6, 3:0.8, 4:1, 5:1.12, 6:1.2};
const IMPROVE = { beg:[0.12,0.07,0.045,0.03,0.022,0.018,0.015,0.012], mid:[0.065,0.045,0.03,0.022,0.018,0.015,0.012,0.01], adv:[0.03,0.022,0.017,0.013,0.011,0.01,0.008,0.007] };
function goalForecast(p){
  const a=p.ans||{}, cur=parseTime(a.tc), tgt=parseTime(a.tt);
  if(!cur || !tgt || tgt>=cur) return null;
  const yrs=+(a.yrs??1), km=+(a.km||0);
  const tier = (yrs<1 || a.recent==='no' || km<15) ? 'beg' : (yrs>=3 && km>=40) ? 'adv' : 'mid';
  const age=+p.age||30, ageK = age>=60?0.6: age>=50?0.75: age>=40?0.88:1;
  // haftalık gün sayısı: daha çok gün = daha çok kolay hacim = daha hızlı gelişim; azalan getiri (tahmini katsayı)
  const dayK = DAY_K[Math.min(6,Math.max(2,+p.days||3))];
  const sim = k => { let t=cur; const pts=[]; for(let y=0;y<8;y++){ t*= (1-IMPROVE[tier][y]*k*ageK*dayK); pts.push(t); } return pts; };
  const base=sim(1), opt=sim(1.35), cons=sim(0.7);
  const when = pts => { const i=pts.findIndex(t=>t<=tgt); return i<0?null:i+1; };
  const need=(cur-tgt)/cur;
  const yb=when(base), yo=when(opt);
  const dist=a.dist||'10', dn=DIST_NAME[dist];
  const lvl = need<=0.06?'yakın': need<=0.15?'orta': need<=0.25?'iddialı':'çok iddialı';
  const verdict = yo===1 ? 'Bir yıl içinde ulaşılabilir görünüyor.' :
    yb && yb<=2 ? `Düzenli antrenmanla yaklaşık ${yb} yılda ulaşılabilir.` :
    yo && yo<=4 ? `Uzun vadeli bir hedef: iyimser senaryoda ${yo}, olağan gidişte ${yb?yb+' yıl':'4 yılı aşkın'}.` :
    (yo ? `Çok uzun vadeli bir hedef: iyimser senaryoda yaklaşık ${yo} yıl, olağan gidişte daha uzun sürer. Ara hedeflerle ilerle.` : 'Çok uzun vadeli bir hedef: önümüzdeki 8 yılın tahmininde bile zor görünüyor. Ara hedeflerle ilerle; gelişimine göre tahmin güncellenir.');
  // ara hedefler: her biri yaklaşık bir sezonluk (%5–8) adım
  const steps=[]; let t=cur; while(steps.length<5){ t=t*(tier==='beg'?0.92:tier==='mid'?0.95:0.97); if(t<=tgt){ steps.push(tgt); break; } steps.push(t); }
  const kmNeed = tgt<= (dist==='10'?42:dist==='5'?20:dist==='21.1'?95:200) ? (dist==='42.2'?'70–100':'50–70') : (dist==='42.2'?'50–70':'30–50');
  // ilk aylar en hızlı gelişim dönemi: ilk yılın kazancının yaklaşık %45'i ilk 3 ayda, %75'i ilk 6 ayda
  const g1=cur-base[0], m3=Math.max(tgt, cur-g1*0.45), m6=Math.max(tgt, cur-g1*0.75);
  return {cur,tgt,dn,tier,need,lvl,base,opt,cons,yb,yo,verdict,steps,kmNeed,yr1:base[0],yr1o:opt[0],yr1c:cons[0],m3,m6};
}
/* Belirli bir tarihteki tahmini süre (hafta cinsinden) */
function fcAt(fc, wk){ const lerp=(a,b,f)=>a+(b-a)*Math.max(0,Math.min(1,f));
  return wk<=13 ? lerp(fc.cur,fc.m3,wk/13) : wk<=26 ? lerp(fc.m3,fc.m6,(wk-13)/13) : wk<=52 ? lerp(fc.m6,fc.yr1,(wk-26)/26) : fc.yr1; }
/* Hedefe yaklaşma önerisi: haftada kaç gün çalışırsa hedef tarihte tahmini süre ne olur */
function goalDayAdvice(p, curT, wk){
  const a=p.ans||{}, tgt=parseTime(a.tt); if(!curT||!tgt||tgt>=curT) return null;
  const beg = p.level==='beg' || (a.recent==='no') || +(a.km||0)<15;
  const maxD = beg ? 4 : (+(a.yrs??1)>=3 ? 6 : 5);   // yeni başlayan için 4 günden fazlası sakatlık riskini artırır
  const rows=[]; for(let d=2; d<=6; d++){ const fc=goalForecast({...p, days:d, ans:{...a, tc:fmtMin(curT)}}); if(!fc) continue; rows.push({d, t:fcAt(fc,wk), safe:d<=maxD}); }
  const cur=+p.days||3, reach=rows.find(r=>r.safe && r.t<=tgt), best=rows.filter(r=>r.safe).slice(-1)[0];
  const rec = reach ? reach.d : (best ? best.d : cur);
  return {rows, rec, cur, maxD, beg, reach:!!reach, tgt};
}

/* ---------- KOŞU REHBERİ (araştırma özeti) ---------- */
const RUN_GUIDE = [
  {t:'Antrenmanın büyük kısmı kolay olmalı', p:[
    'Elit dayanıklılık sporcuları antrenmanlarının yaklaşık %80’ini düşük, %20’sini yüksek yoğunlukta yapıyor; haftada iki zorlu seans gelişim için yeterli görünüyor.',
    'Koşucularda piramit (en çok kolay, biraz eşik, az interval) ve polarize (kolay + interval) dağılım, sürekli orta tempoda koşmaktan daha etkili bulundu.',
    'Uygulamada: kolay koşularda konuşabileceğin tempoda kal. "Kolay" günleri hızlı koşmak, zorlu günlerin kalitesini düşüren en yaygın hatadır.']},
  {t:'Yükü nasıl artırmalı', p:[
    'Yeni başlayanlarda iki haftada %30’dan fazla mesafe artışı sakatlık riskini yükseltti; %10’dan az artış daha güvenliydi.',
    '5.205 koşucuyu 18 ay izleyen çalışmada risk, tek bir koşunun son 30 gündeki en uzun koşuyu %10’dan fazla geçmesiyle belirgin arttı. Haftalık oran hesapları bu kadar net ilişki göstermedi.',
    'Uygulamada: uzun koşunu bir seferde son ayın en uzun koşusundan en fazla %10 uzat. Mesafeyi ve hızı aynı hafta birlikte artırma.']},
  {t:'Sık yapılan hatalar', p:[
    'Kolay koşuyu fazla hızlı koşmak; her antrenmanı yarış gibi koşmak.',
    'Tek seferde mesafeyi zıplatmak (ör. 8 km’den 14 km’ye).',
    'Kuvvet antrenmanını atlamak: ağır kuvvet çalışması koşu ekonomisini ve derecesini iyileştiriyor.',
    'Aşırı uzun adım: adım sıklığını %5–10 artırmak diz ve kalçadaki yükü belirgin azaltıyor; özellikle ağrısı olanlar için faydalı.',
    'Ağrıyla koşmaya devam etmek; uykuyu ve dinlenme gününü ihmal etmek.',
    'Isınmayı sadece bekleyerek esneme ile geçmek (bkz. ısınma bölümü).']},
  {t:'Soğuma: ne işe yarar, ne yapmaz', p:[
    'Hafif tempoda soğuma nabzı ve solunumu daha hızlı normale döndürüyor, kandaki laktatı daha hızlı temizliyor.',
    'Ancak araştırmaların çoğu, aktif soğumanın ertesi günkü kas ağrısını belirgin azaltmadığını ve sakatlığı önlemediğini gösteriyor.',
    'Uygulamada: 5 dk yürüyüş ve hafif esneme rahatlatıcıdır, yapmak iyidir; ama asıl toparlanma uyku, beslenme ve kolay günlerle olur.']}
];

/* Hedefe göre beslenme: genel çerçeve, kişisel tıbbi öneri değildir. */
function runNutrition(p){
  const w=+p.weight||70, g=(p.ans||{}).rgoal||'health', r=x=>Math.round(x/5)*5;
  if(g==='weight') return {t:'Kilo vermek için', p:[
    `Günde yaklaşık 300–500 kcal açık yeterli. Yavaş kilo kaybı (haftada vücut ağırlığının yaklaşık %0,5–0,7’si) performansı hızlı kayıptan daha iyi korudu.`,
    `Protein: kas kaybını önlemek için günde ${r(w*1.6)}–${r(w*2)} g (kilogram başına 1,6–2 g), öğünlere yay.`,
    'Karbonhidratı antrenmana göre ayarla: kolay ve kısa koşuların olduğu günlerde daha az; eşik, interval ve uzun koşu günlerinde koşudan önce ve sonra yeterli al. Aç karna zorlu seans yapma.',
    'Koşu iştahı artırır: “koştum, hak ettim” diye fazla yemek açığı kapatır. Sebze, protein ve lifli besinlerle tok kal.',
    'Çok düşük kalori almak sakatlık ve hastalık riskini artırır; hızlı sonuç yerine sürdürülebilir açık hedefle.']};
  if(g==='perf') return {t:'Performans için', p:[
    `Karbonhidrat: orta yoğunlukta antrenman dönemlerinde günde yaklaşık ${r(w*5)}–${r(w*7)} g (kilogram başına 5–7 g); hafif haftalarda daha az, yoğun haftalarda daha fazla.`,
    `Protein: günde ${r(w*1.4)}–${r(w*1.7)} g; antrenman sonrası 20–40 g protein toparlanmayı destekler.`,
    'Zorlu seanstan 2–3 saat önce karbonhidrat ağırlıklı, hafif bir öğün; 75 dakikayı aşan koşularda saatte 30–60 g karbonhidrat (jel, muz, hurma).',
    'Antrenman sonrası karbonhidrat + protein birlikte alınırsa glikojen ve kas toparlanması hızlanır.',
    'Sıvı: vücut ağırlığının %2–3’ünden fazla su kaybı performansı düşürür; sıcakta düzenli iç.']};
  return {t:'Sağlık ve keyif için', p:[
    'Ekstra bir diyete gerek yok: dengeli öğünler, yeterli protein (günde kilogram başına yaklaşık 1,2–1,6 g), sebze, meyve ve tam tahıl.',
    'Bir saatten kısa kolay koşularda koşu sırasında yiyecek almana gerek yok; su yeterli.',
    'Koşudan önce ağır yemek yeme; 1–2 saat önce hafif bir atıştırmalık yeterli.']};
}
