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
  // Pliometri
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

/* Seans yapısı: {name, kind:'hard'|'mod'|'easy', cat, build(c,inst) -> {rpe,dur,lines[],ex[]}} */
const BRANCHES = [
{
  id:'running', name:'Koşu', sub:'5K–maraton, patika',
  needs:'Aerobik kapasite, laktat eşiği, koşu ekonomisi, alt bacak kuvveti ve tendon dayanıklılığı.',
  intake:[
    {k:'dist',l:'Ana hedef mesafe',o:[['5','5K'],['10','10K'],['21.1','Yarı maraton'],['42.2','Maraton']]},
    {k:'km',l:'Şu anki haftalık koşu (km)',t:'num',min:5,max:150,d:25},
    {k:'tc',l:a=>`${DIST_NAME[a.dist||'5']} için şu anki süren (bilmiyorsan boş bırak)`,t:'text',ph:a=>({'5':'örn. 27:30','10':'örn. 55:00','21.1':'örn. 2:05:00','42.2':'örn. 4:30:00'})[a.dist||'5'],d:''},
    {k:'tt',l:a=>`${DIST_NAME[a.dist||'5']} hedef süren`,t:'text',ph:a=>({'5':'örn. 25:00','10':'örn. 48:00','21.1':'örn. 1:55:00','42.2':'örn. 3:59:00'})[a.dist||'5'],d:''}
  ],
  endurance:true,
  priority:{
    beg:['R_EASY','R_LONG','R_EASY','R_FART','STR_RUN','R_EASY'],
    int:['R_LONG','R_THR','R_EASY','R_INT','R_EASY','STR_RUN'],
    adv:['R_LONG','R_THR','R_INT','R_EASY','R_EASYH','R_EASY']
  },
  prepare(c,insts){
    // km dağılımı: uzun koşu ~%28, kalite seansı ~%15, kalan kolay koşulara
    const km = Math.max(5, +c.p.ans.km || 25);
    const runs = insts.filter(i=>i.sid.startsWith('R_'));
    let fixed = 0;
    const longPct = ({'5':0.25,'10':0.27,'21.1':0.30,'42.2':0.33})[c.p.ans.dist||'5'] || 0.28;
    // Ayrı kuvvet günü yoksa kuvvet, ilk kolay koşunun sonuna kısa blok olarak eklenir
    if(!insts.some(i=>i.sid==='STR_RUN')){ const e=insts.find(i=>i.sid==='R_EASY'); if(e) e.withStr=true; }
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
      `${i.km} km rahat tempo — konuşabilecek kadar rahat.`,
      c.paces?`Tempo: ${c.paces.E} /km`:'Tempo: nefesin kesilmeden cümle kurabildiğin hız.',
      c.zones?`Nabız: Zone 2 (${c.zones.z2})`:'',
      i.withStr?'Koşudan sonra 20–25 dk kısa kuvvet bloğu (haftada ayrı kuvvet günü olmadığı için).':'Sonrası 5 dk ayak bileği ve kalça mobilitesi.'],
      ex: i.withStr ? [R('split',2,'8/bacak','60 sn'),R('rdl',2,'8','60 sn'),R('calf',3,'12/bacak','45 sn'),R('sideplank',2,'30 sn/yön','30 sn')] : []})},
    R_EASYH:{name:'Kolay koşu + tepe sprintleri',kind:'mod',cat:'run',stress:['achilles','hamstring'],alt:'R_EASY',build:(c,i)=>({rpe:'3–4 (sprintler 9)',lines:[
      `${i.km} km kolay koşu.`,
      'Sonunda 6–8 × 8–10 sn dik yokuşta sprint; aralarda 2 dk yürüyerek tam dinlen.',
      'Kısa sprintler yorgunluk biriktirmeden kuvvet ve ekonomi kazandırır.']})},
    R_LONG:{name:'Uzun koşu',kind:'hard',cat:'run',build:(c,i)=>({rpe:'4–5',lines:[
      `${i.km} km sürekli, rahat tempo.`,
      c.paces?`Tempo: ${c.paces.E} /km (son 2–3 km biraz canlanabilir)`:'Tempo: rahat, konuşabilir seviyede.',
      c.zones?`Nabız: Zone 2 (${c.zones.z2})`:'',
      'Her 45 dakikada su; 75 dakikayı geçiyorsa karbonhidrat al.']})},
    R_THR:{name:'Eşik (tempo) koşusu',kind:'hard',cat:'run',build:(c,i)=>{
      const set = by(c,['3 × 5 dk eşik tempo, aralar 1 dk jog','3 × 8 dk eşik tempo, aralar 2 dk jog','2 × 15 dk eşik tempo, ara 3 dk jog']);
      return {rpe:'7',lines:['Isınma: 15 dk kolay + 4 × 20 sn açılma.',set,
        c.paces?`Eşik tempo: ${c.paces.T} /km`:'Eşik tempo: "rahat-zor"; 2–3 kelimelik cümleler.',
        'Soğuma: 10 dk kolay.',`Toplam ≈ ${i.km} km. Eşik hacmi haftalık km’nin %10’unu geçmemeli.`]};}},
    R_INT:{name:'VO₂max interval',kind:'hard',cat:'run',stress:['achilles','hamstring'],alt:'R_THR',build:(c,i)=>{
      const set = by(c,['6 × 2 dk, aralar 2 dk jog','5 × 1000 m, aralar 2–3 dk jog','6 × 1000 m, aralar 2–3 dk jog']);
      return {rpe:'8–9',lines:['Isınma: 15 dk kolay + dinamik ısınma + 4 açılma.',set,
        c.paces?`Interval temposu: ${c.paces.I} /km`:'Tempo: 3K–5K yarış temposu.',
        'Soğuma: 10 dk kolay.','Interval hacmi haftalık km’nin %8’ini aşmamalı.']};}},
    R_FART:{name:'Fartlek (hız oyunu)',kind:'hard',cat:'run',build:(c,i)=>({rpe:'6–7',lines:[
      'Isınma 10 dk kolay.','8 × 1 dk canlı tempo / 2 dk rahat koşu.','Soğuma 10 dk.',
      'Başlangıç seviyesinde haftada tek kaliteli seans yeterli.']})},
    STR_RUN:{name:'Koşucu kuvvet seansı',kind:'mod',cat:'strength',build:(c)=>({rpe:'6–7',lines:[
      'Kolay koşu gününden sonra ya da kaliteli seansla aynı gün (sonrasında) yap.',
      'Kuvvet koşu ekonomisini ve tendon dayanıklılığını artırır.'],
      ex:[...COMMON.strLower(c,[R('pogo',by(c,[2,3,3]),'15 temas','60 sn','Toplam temas başlangıç 30, ileri 60')]), R('latwalk',2,'12/yön','30 sn')]})}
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
      ex:[R('cmj',4,'4','90 sn','Vücut ağırlığı'),R('box',3,'4','2 dk'),R('mbslam',3,'6','90 sn'),...(c.p.level==='adv'?[R('plyopush',3,'5','2 dk')]:[]),R('er',2,'15','30 sn')]})}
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
    F_STR:{name:'Kuvvet + hamstring/adduktor koruma',kind:'hard',cat:'strength',md:-4,build:(c)=>({rpe:'7',lines:[c.p.ans.md==='0'?'Haftanın en ağır seansı; ertesi gün yüksek şiddetli çalışma yapma.':'Maçtan en az 3 gün önce yapılır.'],
      ex:[R('squat',by(c,[2,3,4]),by(c,['8','5','4–5']),'2 dk','RIR 2'),R('nordic',by(c,[2,3,3]),by(c,['4','5','6–8']),'2 dk','Yeni başlıyorsan ilk 2 hafta 2 × 4; ertesi gün kas ağrısı normaldir'),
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
    B_CONTRAST:{name:'Kuvvet + sıçrama (kontrast)',kind:'hard',cat:'power',build:(c)=>({rpe:'7–8',lines:[c.p.level==='beg'?'Başlangıç: önce kuvvet temeli ve iniş mekaniği. Kontrast (ağır hareket → sıçrama) orta seviyeden sonra.':'Ağır hareketin ardından 30–60 sn içinde patlayıcı hareket (A1 → A2); çiftler arası 2–3 dk dinlenme.'],
      ex:[R('trapdl',by(c,[2,3,4]),by(c,['6','4–5','3–4']),'—','RIR 2'),R('box',by(c,[3,3,4]),'3','2–3 dk'),R('split',3,'6/bacak','90 sn'),R('calf',3,'10/bacak','60 sn')]})},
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
      ex:[R('squat',by(c,[2,3,4]),by(c,['6','5','4']),'—','RIR 2'),c.p.ans.pos==='l'?R('skater',3,'5/yön','90 sn'):R('box',3,'3','2–3 dk','Yaklaşma adımıyla'),R('rdl',3,'6','2 dk'),R('calf',3,'10/bacak','60 sn')]})},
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
    C_STR:{name:'Kuvvet + kemik sağlığı',kind:'mod',cat:'strength',build:(c)=>({rpe:'7',lines:['Bisiklet kemiğe yük bindirmez; ağır kuvvet ve hafif sıçrama kemik yoğunluğunu destekler.'],ex:[...COMMON.strLower(c),R('cmj',3,'5','90 sn')]})}
  }
},
{
  id:'strength', name:'Fitness & kuvvet', sub:'Salon, ev, ekipmansız',
  needs:'Hedefe göre maksimal kuvvet, kas kütlesi ya da genel kondisyon; ilerleyici yüklenme.',
  intake:[
    {k:'goal',l:'Ana hedef',o:[['str','Kuvvet'],['hyp','Kas kütlesi'],['gen','Genel fitness / yağ kaybı']]}
  ],
  priority:{all:['G_FULL_A','G_FULL_B','G_COND','G_FULL_C','G_COND2','G_MOB']},
  fixedOrder:true,
  adjust(c,list){
    const d=c.p.days;
    if(d>=4) return ['G_LOWER','G_UPPER','G_LOWER2','G_UPPER2','G_COND','G_MOB'];
    return list;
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
      G_MOB:{name:'Mobilite + hafif kardiyo',kind:'easy',cat:'mobility',build:()=>({rpe:'2–3',lines:['20 dk yürüyüş.'],ex:[R('tspine',2,'8/yön'),R('couch',2,'45 sn/taraf'),R('hip9090',2,'6/yön'),R('ankle',2,'10/taraf')]})}
    };
  })()
},
{
  id:'posture', name:'Postür & günlük yaşam', sub:'Masa başı, sedanter',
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

/* Düzeltici bloklar: 3D test bulgusu → hedefli hareketler (ısınmada 10–12 dk) */
const CORRECTIVE = [
  {keys:/^(valgus|lv|slsv)/, id:'knee', name:'Diz kontrolü', why:'diz içe kaçışı',
    ex:[['latwalk',3,'12/yön'],['split',2,'8/bacak (3 sn iniş)'],['snap',3,'5']]},
  {keys:/^(stiff|ic)$/, id:'land', name:'Yumuşak iniş', why:'sert iniş',
    ex:[['snap',3,'5'],['stick',3,'4'],['spanish',3,'30 sn']]},
  {keys:/^(trunk|heel|depth)$/, id:'ankle', name:'Ayak bileği ve squat mekaniği', why:'squatta gövde eğimi / topuk kalkması / derinlik',
    ex:[['ankle',2,'10/taraf'],['hip9090',2,'6/yön'],['squat',2,'8 (topuk altı yükseltili, hafif)']]},
  {keys:/^(pelvic|lean)$/, id:'hip', name:'Kalça stabilitesi', why:'pelvis düşüşü / gövdenin yana eğilmesi',
    ex:[['sideplank',3,'30 sn/yön'],['latwalk',2,'12/yön'],['slrdl',2,'8/bacak']]},
  {keys:/^shift$/, id:'sym', name:'Tek bacak dengesi', why:'yana ağırlık kaydırma',
    ex:[['split',2,'8/bacak'],['slrdl',2,'8/bacak']]},
  {keys:/^cva$/, id:'neck', name:'Boyun ve üst sırt', why:'öne kaymış baş pozisyonu',
    ex:[['chintuck',2,'8 × 5 sn'],['tspine',2,'8/yön'],['row',2,'12']]},
  {keys:/^(sht|pvt)$/, id:'trunk', name:'Gövde simetrisi', why:'omuz / kalça seviye farkı',
    ex:[['sideplank',2,'30 sn/yön'],['row',2,'10/kol (tek kol)']]}
];
