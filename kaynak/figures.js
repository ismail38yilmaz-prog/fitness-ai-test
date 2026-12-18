/* FormCoach — branş grafikleri: saha çizgileri + veri görselleştirmesi (SVG) */
const BCOL = {running:'#ff8a3d',swimming:'#3db7ff',football:'#3ecf8e',basketball:'#ff6b3d',volleyball:'#ffd23d',tennis:'#c6f23d',cycling:'#b07cff',triathlon:'#22c3c3',strength:'#ff4d6d',posture:'#5eead4'};

const ART = {
  running:`
    <g class="ln">${[0,1,2,3,4].map(i=>`<path d="M-20 ${150+i*14} C 60 ${150+i*14}, 120 ${60+i*14}, 230 ${40+i*14}"/>`).join('')}</g>
    <path d="M10 120 L40 108 L62 114 L88 90 L112 96 L136 70 L160 76 L190 48" class="data"/>
    ${[[40,108],[88,90],[136,70],[190,48]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" class="pt"/>`).join('')}
    <g class="lbl"><text x="132" y="36">5:12 /km</text><text x="14" y="140">km 1</text><text x="150" y="102">km 4</text></g>`,
  swimming:`
    <g class="ln">${[30,70,110,150,190].map(y=>`<line x1="-10" y1="${y}" x2="210" y2="${y}"/>`).join('')}</g>
    <g class="dash">${[50,90,130,170].map(y=>`<line x1="-10" y1="${y}" x2="210" y2="${y}"/>`).join('')}</g>
    <path d="M-10 92 q12 -8 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" class="data"/>
    <path d="M150 70 L150 110" class="acc"/>
    <g class="lbl"><text x="14" y="62">kulvar 4</text><text x="108" y="130">1:38 /100 m</text></g>`,
  football:`
    <g class="ln"><rect x="10" y="20" width="180" height="160" rx="2"/><line x1="100" y1="20" x2="100" y2="180"/><circle cx="100" cy="100" r="28"/>
      <rect x="10" y="62" width="34" height="76"/><rect x="156" y="62" width="34" height="76"/><rect x="10" y="82" width="12" height="36"/><rect x="178" y="82" width="12" height="36"/></g>
    <path d="M40 150 C 80 140, 110 80, 172 98" class="data"/>
    ${[[40,150],[96,112],[140,92]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" class="pt"/>`).join('')}
    <circle cx="172" cy="98" r="7" class="ballc"/>
    <g class="lbl"><text x="44" y="170">sprint 28,4 km/s</text></g>`,
  basketball:`
    <g class="ln"><path d="M20 190 L20 120 A80 80 0 0 1 180 120 L180 190"/><rect x="70" y="120" width="60" height="70"/><circle cx="100" cy="120" r="30"/><line x1="0" y1="190" x2="200" y2="190"/></g>
    <path d="M40 186 Q 100 -10 160 186" class="data"/>
    <line x1="100" y1="88" x2="100" y2="186" class="acc"/>
    <circle cx="100" cy="88" r="5" class="pt"/>
    <g class="lbl"><text x="108" y="80">42,6 cm</text><text x="20" y="176">kalkış</text><text x="150" y="176">iniş</text></g>`,
  volleyball:`
    <g class="ln"><line x1="0" y1="170" x2="200" y2="170"/><line x1="100" y1="80" x2="100" y2="170"/></g>
    <g class="mesh">${[86,96,106,116].map(y=>`<line x1="70" y1="${y}" x2="130" y2="${y}"/>`).join('')}${[70,80,90,100,110,120,130].map(x=>`<line x1="${x}" y1="86" x2="${x}" y2="116"/>`).join('')}</g>
    <path d="M40 30 Q 90 20 170 160" class="data"/>
    <circle cx="40" cy="30" r="7" class="ballc"/>
    <g class="lbl"><text x="118" y="54">smaç açısı 34°</text><text x="10" y="160">3 adım yaklaşma</text></g>`,
  tennis:`
    <g class="ln"><path d="M60 40 L140 40 L190 190 L10 190 Z"/><path d="M75 40 L35 190 M125 40 L165 190"/><line x1="40" y1="110" x2="160" y2="110"/><line x1="100" y1="110" x2="100" y2="190"/><path d="M48 80 L152 80"/></g>
    <path d="M30 150 Q 90 30 150 66" class="data"/>
    <circle cx="150" cy="66" r="6" class="ballc"/>
    <g class="lbl"><text x="112" y="28">servis 186 km/s</text></g>`,
  cycling:`
    <g class="ln">${[60,100,140,180].map(y=>`<line x1="0" y1="${y}" x2="200" y2="${y}"/>`).join('')}</g>
    <path d="M0 180 L0 150 L20 140 L40 146 L60 120 L80 96 L100 108 L120 70 L140 58 L160 80 L180 90 L200 76 L200 180 Z" class="area"/>
    <path d="M0 150 L20 140 L40 146 L60 120 L80 96 L100 108 L120 70 L140 58 L160 80 L180 90 L200 76" class="data"/>
    <line x1="0" y1="88" x2="200" y2="88" class="acc" stroke-dasharray="6 6"/>
    <g class="lbl"><text x="8" y="82">FTP 248 W</text><text x="128" y="50">tırmanış</text></g>`,
  strength:`
    <g class="ln">${[40,80,120,160].map(y=>`<line x1="0" y1="${y}" x2="200" y2="${y}"/>`).join('')}</g>
    ${[[18,150],[46,130],[74,118],[102,98],[130,84],[158,62]].map(([x,y],i)=>`<rect x="${x}" y="${y}" width="22" height="${180-y}" rx="5" class="${i===5?'barhi':'barc'}"/>`).join('')}
    <path d="M29 150 L57 130 L85 118 L113 98 L141 84 L169 62" class="data"/>
    <g class="lbl"><text x="12" y="196">hafta 1</text><text x="146" y="196">hafta 6</text><text x="112" y="48">+%18 kuvvet</text></g>`,
  posture:`
    <g class="ln"><line x1="100" y1="10" x2="100" y2="190"/>${[40,80,120,160].map(y=>`<line x1="60" y1="${y}" x2="140" y2="${y}"/>`).join('')}</g>
    <path d="M110 20 C 92 50, 92 70, 106 96 C 118 120, 116 146, 100 180" class="data"/>
    ${[20,46,72,96,122,150,180].map((y,i)=>`<circle cx="${[110,98,96,106,114,110,100][i]}" cy="${y}" r="5" class="pt"/>`).join('')}
    <path d="M110 20 L140 20" class="acc"/><g class="lbl"><text x="122" y="14">CVA 52°</text><text x="124" y="100">lomber</text></g>`
};

function figureSVG(id, opts={}){
  const c = BCOL[id] || '#e5c158';
  const name = (typeof BRANCHES!=='undefined' && (BRANCHES.find(b=>b.id===id)||{}).name) || '';
  return `<svg viewBox="0 0 200 200" class="fig ${opts.small?'sm':''}" role="img" aria-label="${esc0(opts.label||name+' grafiği')}" style="--c:${c}">
    ${ART[id]||(id==='triathlon'?ART.swimming:ART.running)}
  </svg>`;
}
function esc0(s){ return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

/* Branş fotoğrafları: önce sayfaya eklenmiş yerel dosya (img/<branş>.jpg), sonra Gemini sürümündeki Unsplash görseli.
   Önizleme ortamı dış görselleri engeller; o durumda grafik görünür. Kendi alan adında Unsplash görselleri de yüklenir. */
const PHOTOS = {
  hero:'photo-1517836357463-d25dfeac3438', running:'photo-1552674605-db6ffd4facb5', swimming:'photo-1530549387789-4c1017266635',
  football:'photo-1579952363873-27f3bade9f55', basketball:'photo-1546519638-68e109498ffc', volleyball:'photo-1612872087720-bb876e2e67d1',
  tennis:'photo-1595435934249-5df7ed86e1c0', posture:'photo-1544367567-0f2fcb009e0b'
};
const _photoCache = {};
function photoFor(id){
  if(_photoCache[id]) return _photoCache[id];
  const srcs = [`img/${id}.jpg`]; if(PHOTOS[id]) srcs.push(`https://images.unsplash.com/${PHOTOS[id]}?auto=format&fit=crop&w=1400&q=75`);
  _photoCache[id] = new Promise(res=>{
    const tryNext = i => { if(i>=srcs.length) return res(null); const im=new Image(); im.onload=()=>res(srcs[i]); im.onerror=()=>tryNext(i+1); im.src=srcs[i]; };
    tryNext(0);
  });
  return _photoCache[id];
}
function loadPhotos(root=document){
  root.querySelectorAll('[data-photo]:not([data-done])').forEach(el=>{
    el.dataset.done='1';
    photoFor(el.dataset.photo).then(src=>{ if(!src) return; el.style.backgroundImage=`url("${src}")`; el.classList.add('on'); el.parentElement.classList.add('hasphoto'); });
  });
}
