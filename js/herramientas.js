/* Herramientas libres (/herramientas/). Todo se procesa en el navegador: ningún archivo se sube a un servidor.
   Librerías abiertas que se cargan solo cuando hacen falta: pdf.js, pdf-lib, JSZip, qrcode-generator y heic2any. */
{
/* ================= Shared ================= */
/* Versión en inglés (/en/tools/): T(español, inglés) elige el texto. */
const EN=document.documentElement.lang.slice(0,2)==='en';
const T=(es,en)=>EN?en:es;
const LOC=EN?'en':'es';
const pl=(n,s)=>n+' '+s+(n===1?'':'s');
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtB=n=>n<1024?n+' B':n<1048576?(n/1024).toFixed(0)+' KB':(n/1048576).toFixed(1).replace('.',T(',','.'))+' MB';
/* Las librerías se sirven desde la propia web (js/vendor/), no desde un CDN externo. Licencias en js/vendor/licencias/. */
const VENDOR=new URL((document.documentElement.dataset.base||'../')+'js/vendor/',document.baseURI).href;
const LIBS={
  pdfjs:[VENDOR+'pdf.min.js',VENDOR+'pdf.worker.min.js'],
  jszip:[VENDOR+'jszip.min.js'],
  pdflib:[VENDOR+'pdf-lib.min.js'],
  qr:[VENDOR+'qrcode.js'],
  heic:[VENDOR+'heic2any.min.js']
};
const loaded={};
function loadScript(u){return loaded[u]||(loaded[u]=new Promise((res,rej)=>{const s=document.createElement('script');s.src=u;s.onload=res;s.onerror=()=>{delete loaded[u];rej(new Error(T('No se pudo cargar ','Could not load ')+u))};document.body.appendChild(s)}))}
async function need(...names){for(const n of names)for(const u of LIBS[n])await loadScript(u)}

async function save(blob,name){
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  return T('Listo, revisá tus descargas.',"Done, check your downloads.");
}
const safeName=s=>(s||T('archivo','file')).replace(/[\\/:*?"<>|]+/g,'').replace(/\s+/g,' ').trim().slice(0,120)||T('archivo','file');
function dropzone(el,input,accept,onFiles){
  input.addEventListener('change',()=>{const fs=[...input.files];input.value='';if(fs.length)onFiles(fs)});
  ['dragenter','dragover'].forEach(t=>el.addEventListener(t,e=>{e.preventDefault();el.classList.add('over')}));
  ['dragleave','drop'].forEach(t=>el.addEventListener(t,e=>{e.preventDefault();el.classList.remove('over')}));
  el.addEventListener('drop',e=>{e.stopPropagation();const fs=[...e.dataTransfer.files].filter(accept);if(fs.length)onFiles(fs)});
}
const LANGS=T([['es','Español'],['en','Inglés'],['pt','Portugués'],['fr','Francés'],['it','Italiano'],['de','Alemán']],[['en','English'],['es','Spanish'],['pt','Portuguese'],['fr','French'],['it','Italian'],['de','German']]);
['pe-lang','we-lang'].forEach(id=>$(id).innerHTML=LANGS.map(([v,t])=>`<option value="${v}">${t}</option>`).join(''));
const ICON={
  left:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>',
  right:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>',
  rot:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>',
  del:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>',
  up:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m18 15-6-6-6 6"/></svg>',
  down:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>',
  dl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>'
};

/* ================= Router + home ================= */
const TOOLS=[
  {id:'pdf-a-epub',t:T('PDF a EPUB','PDF to EPUB'),d:T('Libros y documentos PDF a EPUB, con capítulos, índice y tapa.','Books and PDF documents to EPUB, with chapters, table of contents and cover.'),a:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 5h7v14H4zM13 5h7v14h-7z"/><path d="M6 9h3M6 12h3M15 9h3M15 12h3"/></svg>'},
  {id:'web-a-epub',t:T('Web a EPUB','Web to EPUB'),d:T('Juntá artículos y textos pegados en un EPUB para leer después.','Gather articles and pasted texts into an EPUB to read later.'),a:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>'},
  {id:'pdf',t:T('Herramientas PDF','PDF tools'),d:T('Unir, dividir, rotar, reordenar y borrar páginas de tus PDF.','Merge, split, rotate, reorder and delete pages in your PDFs.'),a:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="6" width="9" height="13" rx="1.5"/><rect x="12" y="4" width="9" height="13" rx="1.5"/></svg>'},
  {id:'imagenes',t:T('Comprimir imágenes','Compress images'),d:T('Redimensionar y comprimir fotos, y pasar HEIC del iPhone a JPG.','Resize and compress photos, and convert iPhone HEIC to JPG.'),a:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></svg>'},
  {id:'qr',t:T('Generador de QR','QR code generator'),d:T('Códigos QR para links, WiFi y contacto, en PNG o SVG.','QR codes for links, WiFi and contacts, as PNG or SVG.'),a:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 20h2M20 14v2"/></svg>'}
];
$('cards').innerHTML=TOOLS.map(x=>`<a class="hcard" href="#${x.id}"><div class="art">${x.a}</div><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p><span class="go">${T('Abrir','Open')} <i>→</i></span></a>`).join('');
const views=[...document.querySelectorAll('[data-view]')];
const onView={};
const TITULO=document.title;
function show(v){
  views.forEach(x=>x.classList.toggle('hidden',x.dataset.view!==v));
  const t=TOOLS.find(x=>x.id===v);document.title=t?t.t+T(' | Herramientas libres',' | Free and open tools'):TITULO;
  if(onView[v])onView[v]();
}
/* #pdf, #qr… abren una herramienta. Otros anclajes (#contacto, #debate) se respetan: se muestra la vista que los contiene y se baja hasta ahí. */
function route(){
  const h=decodeURIComponent(location.hash.slice(1));
  if(views.some(x=>x.dataset.view===h)){show(h);window.scrollTo(0,0);return}
  const el=h&&document.getElementById(h);
  if(el){const box=el.closest('[data-view]');show(box?box.dataset.view:(views.find(x=>!x.classList.contains('hidden'))||views[0]).dataset.view);el.scrollIntoView();return}
  show('inicio');
}
addEventListener('hashchange',route);

/* ================= EPUB writer (shared) ================= */
const xe=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F￾￿]/g,'');
const pad=i=>'c'+String(i+1).padStart(3,'0');
async function makeCover(title,author){
  try{await document.fonts.load('80px Anton');await document.fonts.load('600 30px Montserrat')}catch(e){}
  const W=1200,H=1800,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');
  g.fillStyle='#1e0716';g.fillRect(0,0,W,H);
  g.strokeStyle='#88155d';g.lineWidth=110;g.beginPath();g.arc(W-80,180,330,0,7);g.stroke();
  g.fillStyle='#e8452c';g.beginPath();g.arc(W-40,120,120,0,7);g.fill();
  g.fillStyle='#3a0f2e';g.beginPath();g.arc(-60,H+40,420,0,7);g.fill();
  const words=String(title||T('Sin título','Untitled')).toUpperCase().split(/\s+/);
  let size=160,lines=[];
  const wrap=s=>{g.font=`${s}px Anton, Impact, sans-serif`;const out=[];let cur='';for(const w of words){const t=cur?cur+' '+w:w;if(g.measureText(t).width>W-200&&cur){out.push(cur);cur=w}else cur=t}if(cur)out.push(cur);return out};
  for(;size>=60;size-=10){lines=wrap(size);if(lines.length*size*1.05<H*.45&&lines.every(l=>g.measureText(l).width<=W-200))break}
  let y=H*.45;
  lines.forEach((l,i)=>{g.fillStyle=i===0?'#e8452c':'#f6eee8';g.fillText(l,100,y);y+=size*1.05});
  if(author){g.font='600 46px Montserrat, sans-serif';g.fillStyle='#f6eee8';g.fillText(author,100,y+50)}
  g.fillStyle='#e8452c';g.fillRect(100,H-170,80,8);
  return new Promise(r=>c.toBlob(r,'image/jpeg',.88));
}
async function buildEpub({title,author,lang,cover,chapters}){
  await need('jszip');
  const uid='urn:uuid:'+(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36));
  const now=new Date().toISOString().replace(/\.\d+Z$/,'Z');
  const zip=new JSZip(),opt={createFolders:false};
  zip.file('mimetype','application/epub+zip',{compression:'STORE',createFolders:false});
  zip.file('META-INF/container.xml','<?xml version="1.0" encoding="UTF-8"?>\n<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>',opt);
  zip.file('OEBPS/style.css',`body{margin:0 4%;line-height:1.5;font-family:serif}
h2.ch{font-size:1.5em;margin:1.5em 0 1em;text-align:center}
h3,h4,h5{margin:1.3em 0 .5em;line-height:1.25}h3{font-size:1.2em}h4{font-size:1.08em}h5{font-size:1em}
p{margin:0;text-indent:1.4em;text-align:justify}
h2+p,h3+p,h4+p,h5+p,blockquote+p,ul+p,ol+p,pre+p{text-indent:0}
blockquote{margin:1em 1.5em;font-style:italic}blockquote p{text-indent:0}
pre{white-space:pre-wrap;font-size:.9em}
.cover{margin:0;padding:0;text-align:center}.cover img{max-width:100%;max-height:100%}`,opt);
  const head=t=>`<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="${lang}" lang="${lang}">\n<head><title>${xe(t)}</title><link rel="stylesheet" type="text/css" href="style.css"/></head>\n`;
  const items=[],spine=[];
  if(cover){
    zip.file('OEBPS/cover.jpg',cover,opt);
    zip.file('OEBPS/cover.xhtml',head(T('Tapa','Cover'))+`<body class="cover"><section epub:type="cover"><img src="cover.jpg" alt="${xe(title)}"/></section></body></html>`,opt);
    items.push('<item id="cover-img" href="cover.jpg" media-type="image/jpeg" properties="cover-image"/>','<item id="cover" href="cover.xhtml" media-type="application/xhtml+xml"/>');
    spine.push('<itemref idref="cover"/>');
  }
  chapters.forEach((c,i)=>{
    zip.file(`OEBPS/${pad(i)}.xhtml`,head(c.title)+`<body><section epub:type="chapter"><h2 class="ch">${xe(c.title)}</h2>\n${c.body}\n</section></body></html>`,opt);
    items.push(`<item id="${pad(i)}" href="${pad(i)}.xhtml" media-type="application/xhtml+xml"/>`);
    spine.push(`<itemref idref="${pad(i)}"/>`);
  });
  zip.file('OEBPS/nav.xhtml',head(T('Índice','Contents'))+`<body><nav epub:type="toc" id="toc"><h1>${T('Índice','Contents')}</h1><ol>\n${chapters.map((c,i)=>`<li><a href="${pad(i)}.xhtml">${xe(c.title)}</a></li>`).join('\n')}\n</ol></nav></body></html>`,opt);
  zip.file('OEBPS/toc.ncx',`<?xml version="1.0" encoding="UTF-8"?>\n<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1"><head><meta name="dtb:uid" content="${uid}"/></head>\n<docTitle><text>${xe(title)}</text></docTitle><navMap>\n${chapters.map((c,i)=>`<navPoint id="n${i+1}" playOrder="${i+1}"><navLabel><text>${xe(c.title)}</text></navLabel><content src="${pad(i)}.xhtml"/></navPoint>`).join('\n')}\n</navMap></ncx>`,opt);
  zip.file('OEBPS/content.opf',`<?xml version="1.0" encoding="utf-8"?>
<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="bookid" xml:lang="${lang}">
<metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
<dc:identifier id="bookid">${uid}</dc:identifier>
<dc:title>${xe(title)}</dc:title>
${author?`<dc:creator>${xe(author)}</dc:creator>`:''}
<dc:language>${lang}</dc:language>
<meta property="dcterms:modified">${now}</meta>
${cover?'<meta name="cover" content="cover-img"/>':''}
</metadata>
<manifest>
<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>
<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>
<item id="css" href="style.css" media-type="text/css"/>
${items.join('\n')}
</manifest>
<spine toc="ncx">
${spine.join('\n')}
</spine>
</package>`,opt);
  return zip.generateAsync({type:'blob',mimeType:'application/epub+zip',compression:'DEFLATE'});
}
window.__t={buildEpub,makeCover};

/* ================= PDF -> EPUB ================= */
{
let doc=null,pages=[],outline=[],chapters=[],coverBlob=null;
const setBar=p=>$('pe-bar').style.width=Math.round(p*100)+'%';
const say=(m,err)=>{$('pe-status').textContent=m;$('pe-status').classList.toggle('err',!!err)};
dropzone($('pe-drop'),$('pe-file'),f=>/pdf$/i.test(f.type)||/\.pdf$/i.test(f.name),fs=>readPdf(fs[0]));
async function readPdf(f){
  $('pe-name').textContent=f.name;
  $('pe-drop').classList.add('hidden');$('pe-work').classList.remove('hidden');$('pe-opts').classList.add('hidden');
  $('pe-msg').textContent='';setBar(0);say(T('Cargando el lector de PDF…',"Loading the PDF reader…"));
  try{await need('pdfjs')}catch(e){say(T('No se pudo cargar el lector de PDF. Revisá la conexión y recargá la página.',"Could not load the PDF reader. Check your connection and reload the page."),true);return}
  say(T('Leyendo el PDF…',"Reading the PDF…"));
  try{doc=await pdfjsLib.getDocument({data:await f.arrayBuffer()}).promise}
  catch(e){say(e&&e.name==='PasswordException'?T('El PDF tiene contraseña. Quitala y probá de nuevo.',"The PDF is password-protected. Remove the password and try again."):T('No se pudo abrir el archivo como PDF.',"Could not open the file as a PDF."),true);return}
  const info=(await doc.getMetadata().catch(()=>({})))?.info||{};
  pages=[];
  for(let i=1;i<=doc.numPages;i++){
    const pg=await doc.getPage(i);
    pages.push(toLines((await pg.getTextContent()).items,pg.view));
    setBar(i/doc.numPages*.9);say(T(`Leyendo página ${i} de ${doc.numPages}…`,`Reading page ${i} of ${doc.numPages}…`));
  }
  outline=await readOutline();
  coverBlob=await renderCover().catch(()=>null);
  $('pe-title').value=(info.Title||'').trim()||f.name.replace(/\.pdf$/i,'').replace(/[_-]+/g,' ');
  $('pe-author').value=(info.Author||'').trim();
  const words=pages.flat().reduce((n,l)=>n+l.text.split(/\s+/).filter(Boolean).length,0);
  setBar(1);
  if(words<200&&words<20*doc.numPages)say(T(`Casi no se encontró texto (${words} palabras en ${doc.numPages} páginas). Parece un PDF escaneado: el EPUB saldría vacío.`,`Almost no text was found (${pl(words,'word')} in ${pl(doc.numPages,'page')}). It looks like a scanned PDF: the EPUB would come out empty.`),true);
  else say(T(`${doc.numPages} páginas, unas ${words.toLocaleString('es')} palabras.`,`${pl(doc.numPages,'page')}, about ${words.toLocaleString('en')} words.`));
  $('pe-split').value='auto';build();$('pe-opts').classList.remove('hidden');
}
function toLines(items,view){
  const H=view[3]-view[1],rows=[];
  for(const it of items){
    if(!it.str)continue;
    const x=it.transform[4],y=it.transform[5],size=Math.hypot(it.transform[2],it.transform[3])||it.height||10;
    let r=rows.find(r=>Math.abs(r.y-y)<size*.45);
    if(!r){r={y,size:0,parts:[]};rows.push(r)}
    r.parts.push({x,w:it.width,s:it.str,size});r.size=Math.max(r.size,size);
  }
  rows.sort((a,b)=>b.y-a.y);
  return rows.map(r=>{
    r.parts.sort((a,b)=>a.x-b.x);let t='',end=null;
    for(const p of r.parts){if(end!==null&&p.x-end>p.size*.15&&!/\s$/.test(t)&&!/^\s/.test(p.s))t+=' ';t+=p.s;end=p.x+p.w}
    return {text:t.replace(/\s+/g,' ').trim(),y:r.y,top:1-(r.y-view[1])/H,size:r.size,x:r.parts[0].x};
  }).filter(l=>l.text);
}
async function readOutline(){
  const ol=await doc.getOutline().catch(()=>null);if(!ol||!ol.length)return [];
  const out=[];
  for(const item of ol){try{let d=item.dest;if(typeof d==='string')d=await doc.getDestination(d);if(!d)continue;out.push({title:item.title.trim(),page:typeof d[0]==='object'?await doc.getPageIndex(d[0]):d[0]})}catch(e){}}
  return out.sort((a,b)=>a.page-b.page);
}
async function renderCover(){
  const pg=await doc.getPage(1),v=pg.getViewport({scale:1}),vp=pg.getViewport({scale:Math.min(2.5,1400/v.height)});
  const c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);
  await pg.render({canvasContext:ctx,viewport:vp}).promise;
  const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.85));$('pe-coverimg').src=URL.createObjectURL(b);return b;
}
const median=a=>{const s=[...a].sort((x,y)=>x-y);return s[Math.floor(s.length/2)]||10};
function repeatedLines(){
  const n=pages.length,count={},key=t=>t.toLowerCase().replace(/\d+/g,'#').trim();
  pages.forEach(ls=>{const seen=new Set();ls.forEach(l=>{if(l.top<.1||l.top>.9){const k=key(l.text);if(!seen.has(k)){seen.add(k);count[k]=(count[k]||0)+1}}})});
  const rep=new Set(Object.keys(count).filter(k=>n>=4&&count[k]>=Math.max(3,n*.3)));
  return l=>(l.top<.1||l.top>.9)&&(rep.has(key(l.text))||/^[\divxlc\s.\-–—|]{1,12}$/i.test(l.text)||/^(p[aá]g(ina)?\.?|page)\s*\d+/i.test(l.text));
}
const joinTxt=(a,b)=>/\p{L}-$/u.test(a)&&/^\p{Ll}/u.test(b)?a.slice(0,-1)+b:a+' '+b;
function paragraphs(){
  const isJunk=$('pe-strip').checked?repeatedLines():()=>false;
  const body=median(pages.flat().map(l=>Math.round(l.size*2)/2));
  const out=[];
  pages.forEach((ls,pi)=>{
    const lines=ls.filter(l=>!isJunk(l));
    const gaps=[];for(let i=1;i<lines.length;i++)gaps.push(lines[i-1].y-lines[i].y);
    const lh=median(gaps.filter(g=>g>0))||body*1.3;
    const left=median(lines.filter(l=>l.size<body*1.15).map(l=>Math.round(l.x)));
    let cur=null;
    lines.forEach((l,i)=>{
      const head=l.size>=body*1.25&&l.text.length<120,prev=i?lines[i-1]:null,gap=prev?prev.y-l.y:0;
      const indent=l.x-left>body*.8&&l.size<body*1.15;
      const shortPrev=prev&&prev.text.length<45&&/[.!?:»”"]$/.test(prev.text);
      if(!cur||head!==cur.head||gap>lh*1.45||indent||shortPrev||(head&&Math.abs(l.size-cur.size)>.5)){cur={page:pi,text:l.text,head,size:l.size};out.push(cur)}
      else cur.text=joinTxt(cur.text,l.text);
    });
  });
  for(let i=out.length-1;i>0;i--){const a=out[i-1],b=out[i];if(b.page!==a.page&&!a.head&&!b.head&&!/[.!?:»”"]$/.test(a.text)&&/^\p{Ll}/u.test(b.text)){a.text=joinTxt(a.text,b.text);out.splice(i,1)}}
  return out;
}
const INICIO=T('Inicio','Beginning');
const norm=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');
function build(){
  const paras=paragraphs();let mode=$('pe-split').value;
  if(mode==='auto')mode=outline.length>=2?'outline':(paras.filter(p=>p.head).length>=2?'headings':(pages.length>15?'pages':'none'));
  chapters=[];const add=(title,ps)=>chapters.push({title:title||T('Capítulo ','Chapter ')+(chapters.length+1),paras:ps});
  if(mode==='outline'&&outline.length){
    const first=paras.filter(p=>p.page<outline[0].page);if(first.some(p=>p.text.length>40))add(INICIO,first);
    outline.forEach((m,i)=>{const end=i+1<outline.length?outline[i+1].page:Infinity;const ps=paras.filter(p=>p.page>=m.page&&p.page<end);if(ps[0]&&ps[0].head&&norm(ps[0].text)===norm(m.title))ps.shift();add(m.title,ps)});
    if(chapters.some(c=>c.paras.length))chapters=chapters.filter(c=>c.paras.length);
  }else if(mode==='headings'){
    const heads=paras.filter(p=>p.head),sizes=[...new Set(heads.map(h=>Math.round(h.size)))].sort((a,b)=>b-a);
    const lvl=sizes.find(s=>heads.filter(h=>Math.round(h.size)>=s).length>=2)??sizes[0];
    let cur={title:INICIO,paras:[]};
    for(const p of paras){
      if(p.head&&Math.round(p.size)>=lvl){
        if(!cur.paras.length&&cur.title!==INICIO){cur.title+=' · '+p.text;continue}
        if(cur.paras.length)chapters.push(cur);cur={title:p.text,paras:[]};
      }else cur.paras.push(p);
    }
    chapters.push(cur);
  }else if(mode==='pages'){
    for(let s=0;s<pages.length;s+=10){const e=Math.min(pages.length,s+10);add(T(`Páginas ${s+1} a ${e}`,`Pages ${s+1} to ${e}`),paras.filter(p=>p.page>=s&&p.page<e))}
  }else add($('pe-title').value||T('Texto','Text'),paras);
  if(!chapters.length)add(T('Texto','Text'),paras);
  render();
}
function render(){
  $('pe-chcount').textContent=T(`${chapters.length} capítulo${chapters.length===1?'':'s'} · podés renombrarlos`,`${pl(chapters.length,'chapter')} · you can rename them`);
  $('pe-chlist').innerHTML=chapters.map((c,i)=>{
    const w=c.paras.reduce((n,p)=>n+p.text.split(' ').length,0);
    const first=(c.paras.find(p=>!p.head)||c.paras[0]||{text:T('(vacío)',"(empty)")}).text.slice(0,140);
    return `<li><input type="text" id="pe-ch${i}" data-i="${i}" value="${esc(c.title)}" aria-label="${T('Título del capítulo','Chapter title')} ${i+1}"><span class="meta">${w.toLocaleString(LOC)} ${T('pal.','words')}</span><small>${esc(first)}</small></li>`;
  }).join('');
  $('pe-coverbox').classList.toggle('hidden',!(coverBlob&&$('pe-usecover').checked));
}
$('pe-reset').addEventListener('click',()=>{doc=null;pages=[];chapters=[];$('pe-work').classList.add('hidden');$('pe-drop').classList.remove('hidden')});
$('pe-split').addEventListener('change',build);
$('pe-strip').addEventListener('change',build);
$('pe-usecover').addEventListener('change',render);
$('pe-chlist').addEventListener('input',e=>{const i=e.target.dataset.i;if(i!=null)chapters[i].title=e.target.value});
function peMake(){
  return buildEpub({title:$('pe-title').value.trim()||T('Sin título','Untitled'),author:$('pe-author').value.trim(),lang:$('pe-lang').value,
    cover:$('pe-usecover').checked?coverBlob:null,
    chapters:chapters.map(c=>({title:c.title,body:c.paras.map(p=>p.head?`<h3>${xe(p.text)}</h3>`:`<p>${xe(p.text)}</p>`).join('\n')}))});
}
$('pe-go').addEventListener('click',async()=>{
  const b=$('pe-go');b.disabled=true;$('pe-msg').textContent=T('Armando el EPUB…','Building the EPUB…');
  try{$('pe-msg').textContent=await save(await peMake(),safeName($('pe-title').value||T('libro','book'))+'.epub')}
  catch(e){console.error(e);$('pe-msg').textContent=T('No se pudo generar el EPUB.','Could not generate the EPUB.')}
  b.disabled=false;
});
Object.assign(window.__t,{peMake,peChapters:()=>chapters});
}

/* ================= Web/text -> EPUB ================= */
{
const BLOCK={P:'p',DIV:'p',SECTION:'p',ARTICLE:'p',MAIN:'p',H1:'h3',H2:'h3',H3:'h4',H4:'h5',H5:'h5',H6:'h5',BLOCKQUOTE:'blockquote',UL:'ul',OL:'ol',LI:'p',PRE:'pre',FIGCAPTION:'p',FIGURE:'p',DD:'p',DT:'p',TR:'p',TABLE:'p',TBODY:'p',THEAD:'p',DL:'p'};
const INLINE={EM:'em',I:'em',STRONG:'strong',B:'strong',CODE:'code',SUB:'sub',SUP:'sup',A:'a',CITE:'em'};
const SKIP=new Set(['SCRIPT','STYLE','NOSCRIPT','IFRAME','OBJECT','EMBED','SVG','CANVAS','IMG','PICTURE','VIDEO','AUDIO','FORM','BUTTON','INPUT','SELECT','TEXTAREA','NAV','ASIDE','FOOTER','HEADER','META','LINK','TEMPLATE','TITLE','HEAD']);
const hasBlock=n=>[...n.children].some(x=>BLOCK[x.tagName]&&!SKIP.has(x.tagName));
function inl(n){
  if(n.nodeType===3)return xe(n.nodeValue.replace(/\s+/g,' '));
  if(n.nodeType!==1||SKIP.has(n.tagName))return '';
  if(n.tagName==='BR')return '<br/>';
  if(n.tagName==='TD'||n.tagName==='TH')return ' '+[...n.childNodes].map(inl).join('')+' ';
  const inner=[...n.childNodes].map(inl).join('');
  if(!inner.trim())return inner;
  const t=INLINE[n.tagName];
  if(t==='a'){const h=n.getAttribute('href')||'';return /^https?:\/\//i.test(h)?`<a href="${xe(h)}">${inner}</a>`:inner}
  return t?`<${t}>${inner}</${t}>`:inner;
}
const tidy=s=>s.replace(/^(\s|<br\/>)+|(\s|<br\/>)+$/g,'');
// Walk a DOM tree into a clean, well-formed XHTML fragment
function clean(root){
  const out=[];let open='';
  const flush=()=>{const s=tidy(open);if(s)out.push(`<p>${s}</p>`);open=''};
  for(const c of root.childNodes){
    if(c.nodeType===1&&SKIP.has(c.tagName))continue;
    if(c.nodeType===1&&c.tagName==='HR'){flush();continue}
    const b=c.nodeType===1&&BLOCK[c.tagName];
    if(!b){open+=inl(c);continue}
    flush();
    if(b==='ul'||b==='ol'){const items=[...c.children].filter(x=>x.tagName==='LI').map(li=>tidy([...li.childNodes].map(n=>n.nodeType===1&&BLOCK[n.tagName]&&n.tagName!=='UL'&&n.tagName!=='OL'?' '+[...n.childNodes].map(inl).join('')+' ':inl(n)).join(''))).filter(Boolean);if(items.length)out.push(`<${b}>${items.map(x=>`<li>${x}</li>`).join('')}</${b}>`);continue}
    if(b==='pre'){const s=xe(c.textContent);if(s.trim())out.push(`<pre>${s}</pre>`);continue}
    if(b==='blockquote'){const sub=clean(c);if(sub)out.push(`<blockquote>${sub}</blockquote>`);continue}
    if(hasBlock(c)){const sub=clean(c);if(sub)out.push(sub);continue}
    const s=tidy([...c.childNodes].map(inl).join(''));
    if(s)out.push(`<${b}>${s}</${b}>`);
  }
  flush();
  return out.join('\n');
}
function mdToHtml(md){
  const inline=s=>xe(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/(^|[\s(])[*_]([^*_]+?)[*_](?=[\s).,;:!?]|$)/g,'$1<em>$2</em>').replace(/`(.+?)`/g,'<code>$1</code>').replace(/\[(.+?)\]\((https?:[^)\s]+)\)/g,'<a href="$2">$1</a>');
  const out=[];let list=null,para=[];
  const fp=()=>{if(para.length){out.push(`<p>${inline(para.join(' '))}</p>`);para=[]}};
  const fl=()=>{if(list){out.push(`<${list.t}>${list.items.map(i=>`<li>${inline(i)}</li>`).join('')}</${list.t}>`);list=null}};
  for(const raw of md.split(/\r?\n/)){
    const l=raw.trim();let m;
    if(!l){fp();fl();continue}
    if((m=l.match(/^(#{1,6})\s+(.*)$/))){fp();fl();const h=Math.min(5,m[1].length+2);out.push(`<h${h}>${inline(m[2])}</h${h}>`);continue}
    if((m=l.match(/^([-*+]|\d+[.)])\s+(.*)$/))){fp();const t=/\d/.test(m[1])?'ol':'ul';if(!list||list.t!==t){fl();list={t,items:[]}}list.items.push(m[2]);continue}
    if((m=l.match(/^>\s?(.*)$/))){fp();fl();out.push(`<blockquote><p>${inline(m[1])}</p></blockquote>`);continue}
    fl();para.push(l);
  }
  fp();fl();return out.join('\n');
}
const txtToHtml=t=>t.split(/\r?\n\s*\r?\n/).map(p=>p.replace(/\s+/g,' ').trim()).filter(Boolean).map(p=>`<p>${xe(p)}</p>`).join('\n');
const parse=h=>new DOMParser().parseFromString(h,'text/html');
let chs=[];
const ed=$('we-editor');
ed.addEventListener('paste',e=>{
  const h=e.clipboardData.getData('text/html'),t=e.clipboardData.getData('text/plain');
  e.preventDefault();
  const html=h?clean(parse(h).body):txtToHtml(t);
  if(!$('we-chtitle').value.trim()&&h){const t1=parse(h).querySelector('h1,h2');if(t1&&t1.textContent.trim())$('we-chtitle').value=t1.textContent.trim().slice(0,150)}
  if(!document.execCommand('insertHTML',false,html))ed.insertAdjacentHTML('beforeend',html);
});
const wsay=m=>$('we-status').textContent=m;
function addChapter(title,body){
  if(!body.trim())return false;
  const tx=parse('<div>'+body+'</div>').body.textContent;
  chs.push({title:title||T('Capítulo ','Chapter ')+(chs.length+1),body,words:tx.split(/\s+/).filter(Boolean).length,preview:tx.trim().slice(0,140)});
  renderList();return true;
}
function addFromEditor(){const body=clean(ed);if(!body)return false;addChapter($('we-chtitle').value.trim(),body);ed.innerHTML='';$('we-chtitle').value='';return true}
$('we-add').addEventListener('click',()=>{if(addFromEditor()){wsay(T('Capítulo agregado.',"Chapter added."));ed.focus()}else wsay(T('Pegá o escribí algo primero.',"Paste or type something first."))});
$('we-files').addEventListener('change',async e=>{
  const fs=[...e.target.files];e.target.value='';let n=0;
  for(const f of fs){
    const txt=await f.text();let body,title=f.name.replace(/\.[^.]+$/,'');
    if(/\.html?$/i.test(f.name)||/html/.test(f.type)){const d=parse(txt);const art=d.querySelector('article')||d.querySelector('main')||d.body;const h=d.querySelector('h1')||d.querySelector('title');if(h&&h.textContent.trim())title=h.textContent.trim();body=clean(art)}
    else if(/\.(md|markdown)$/i.test(f.name)){const m=txt.match(/^#\s+(.+)$/m);if(m)title=m[1].trim();body=mdToHtml(txt)}
    else body=txtToHtml(txt);
    if(addChapter(title.slice(0,150),body))n++;
  }
  wsay(n?T(`${n} archivo${n>1?'s':''} importado${n>1?'s':''}.`,`${pl(n,'file')} imported.`):T('No se encontró texto en esos archivos.','No text was found in those files.'));
});
function renderList(){
  $('we-count').textContent=chs.length?T(`${chs.length} capítulo${chs.length>1?'s':''} · `,pl(chs.length,'chapter')+' · ')+chs.reduce((a,c)=>a+c.words,0).toLocaleString(LOC)+T(' palabras',' words'):T('Capítulos','Chapters');
  $('we-list').innerHTML=chs.length?chs.map((c,i)=>`<li><input type="text" data-i="${i}" id="we-ch${i}" value="${esc(c.title)}" aria-label="${T('Título del capítulo','Chapter title')} ${i+1}"><span class="row" style="gap:0"><span class="meta">${c.words.toLocaleString(LOC)} ${T('pal.','words')}</span><button class="icon" data-a="up" data-i="${i}" aria-label="${T('Subir','Move up')}">${ICON.up}</button><button class="icon" data-a="down" data-i="${i}" aria-label="${T('Bajar','Move down')}">${ICON.down}</button><button class="icon" data-a="del" data-i="${i}" aria-label="${T('Quitar','Remove')}">${ICON.del}</button></span><small>${esc(c.preview)}</small></li>`).join(''):'<li><small>'+T('Todavía no hay capítulos. Pegá un texto arriba y tocá Agregar capítulo.','No chapters yet. Paste a text above and tap Add chapter.')+'</small></li>';
}
$('we-list').addEventListener('input',e=>{const i=e.target.dataset.i;if(i!=null)chs[i].title=e.target.value});
$('we-list').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i;
  if(b.dataset.a==='del')chs.splice(i,1);
  if(b.dataset.a==='up'&&i>0)[chs[i-1],chs[i]]=[chs[i],chs[i-1]];
  if(b.dataset.a==='down'&&i<chs.length-1)[chs[i+1],chs[i]]=[chs[i],chs[i+1]];
  renderList();
});
async function weMake(){
  const title=$('we-title').value.trim()||T('Lecturas','Readings'),author=$('we-author').value.trim();
  return buildEpub({title,author,lang:$('we-lang').value,cover:$('we-cover').checked?await makeCover(title,author):null,chapters:chs.map(c=>({title:c.title,body:c.body}))});
}
$('we-go').addEventListener('click',async()=>{
  if(!chs.length)addFromEditor();
  if(!chs.length){$('we-msg').textContent=T('Agregá al menos un capítulo.',"Add at least one chapter.");return}
  const b=$('we-go');b.disabled=true;$('we-msg').textContent=T('Armando el EPUB…','Building the EPUB…');
  try{$('we-msg').textContent=await save(await weMake(),safeName($('we-title').value||T('lecturas','readings'))+'.epub')}
  catch(e){console.error(e);$('we-msg').textContent=T('No se pudo generar el EPUB.','Could not generate the EPUB.')}
  b.disabled=false;
});
renderList();
Object.assign(window.__t,{weMake,addChapter,clean:h=>clean(parse(h).body),mdToHtml,weChs:()=>chs});
}

/* ================= PDF tools ================= */
{
const COLORS=['#e8452c','#88155d','#4a2270','#1d7a3a','#c98a00','#2a6fb0'];
let srcs=[],pages=[],hist=[],dragFrom=null;
const say=(m,err)=>{$('pt-status').textContent=m;$('pt-status').classList.toggle('err',!!err)};
const msg=m=>$('pt-msg').textContent=m;
const snap=()=>{hist.push(pages.map(p=>({...p})));if(hist.length>40)hist.shift();$('pt-undo').disabled=false};
dropzone($('pt-drop'),$('pt-file'),f=>/pdf$/i.test(f.type)||/\.pdf$/i.test(f.name),addFiles);
async function addFiles(files){
  $('pt-work').classList.remove('hidden');$('pt-drop').querySelector('strong').textContent=T('Sumá más PDF',"Add more PDFs");
  try{await need('pdfjs')}catch(e){say(T('No se pudo cargar el lector de PDF.',"Could not load the PDF reader."),true);return}
  if(pages.length)snap();
  for(const f of files){
    const buf=await f.arrayBuffer();let d;
    try{d=await pdfjsLib.getDocument({data:buf.slice(0)}).promise}catch(e){say(`${f.name}: ${e&&e.name==='PasswordException'?T('tiene contraseña','is password-protected'):T('no se pudo abrir','could not be opened')}.`,true);continue}
    const s=srcs.length;srcs.push({name:f.name,buf,color:COLORS[s%COLORS.length],n:d.numPages});
    renderSrcs();
    for(let i=0;i<d.numPages;i++){
      const pg=await d.getPage(i+1),v=pg.getViewport({scale:1}),sc=Math.min(260/v.width,300/v.height);
      const vp=pg.getViewport({scale:sc});const c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;
      const ctx=c.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);
      await pg.render({canvasContext:ctx,viewport:vp}).promise;
      pages.push({s,i,rot:0,sel:false,th:c.toDataURL('image/jpeg',.7)});
      say(T(`Cargando ${f.name}: página ${i+1} de ${d.numPages}…`,`Loading ${f.name}: page ${i+1} of ${d.numPages}…`));
      if(i%6===5||i===d.numPages-1)renderPages();
    }
    d.destroy();
  }
  renderPages();say(T(`${pages.length} página${pages.length===1?'':'s'} de ${srcs.length} archivo${srcs.length===1?'':'s'}.`,`${pl(pages.length,'page')} from ${pl(srcs.length,'file')}.`));
}
function renderSrcs(){$('pt-srcs').innerHTML=srcs.map(s=>`<span class="srcx"><i class="dot" style="background:${s.color}"></i>${esc(s.name)} · ${s.n} ${T('pág.','pp.')}</span>`).join('')}
function renderPages(){
  $('pt-pages').innerHTML=pages.map((p,k)=>`<div class="pg${p.sel?' sel':''}" draggable="true" data-k="${k}" tabindex="0" role="button" aria-pressed="${p.sel}" aria-label="${T('Página','Page')} ${k+1}: ${esc(srcs[p.s].name)}, ${T('página','page')} ${p.i+1}">
    <span class="num">${k+1}</span>
    <div class="th"><img src="${p.th}" alt="" style="transform:rotate(${p.rot}deg)${p.rot%180?';max-height:120px':''}" draggable="false"></div>
    <div class="lab"><i class="dot" style="background:${srcs[p.s].color}"></i> ${T('pág.','p.')} ${p.i+1}${p.rot?` · ${p.rot}°`:''}</div>
    <div class="tools"><button class="icon" data-a="left" aria-label="${T('Mover a la izquierda','Move left')}">${ICON.left}</button><button class="icon" data-a="rot" aria-label="${T('Rotar','Rotate')}">${ICON.rot}</button><button class="icon" data-a="del" aria-label="${T('Borrar','Delete')}">${ICON.del}</button><button class="icon" data-a="right" aria-label="${T('Mover a la derecha','Move right')}">${ICON.right}</button></div>
  </div>`).join('');
  const n=pages.filter(p=>p.sel).length;
  ['pt-extract','pt-rotsel','pt-delsel'].forEach(id=>$(id).disabled=!n);
  ['pt-save','pt-split'].forEach(id=>$(id).disabled=!pages.length);
  $('pt-extract').textContent=n?T(`Solo las ${n} seleccionada${n>1?'s':''}`,`Only the ${n} selected`):T('Solo las seleccionadas','Selected only');
}
const grid=$('pt-pages');
grid.addEventListener('click',e=>{
  const card=e.target.closest('.pg');if(!card)return;const k=+card.dataset.k;const b=e.target.closest('button');
  if(!b){pages[k].sel=!pages[k].sel;renderPages();return}
  snap();const a=b.dataset.a;let f=k;
  if(a==='rot')pages[k].rot=(pages[k].rot+90)%360;
  if(a==='del')pages.splice(k,1);
  if(a==='left'&&k>0){[pages[k-1],pages[k]]=[pages[k],pages[k-1]];f=k-1}
  if(a==='right'&&k<pages.length-1){[pages[k+1],pages[k]]=[pages[k],pages[k+1]];f=k+1}
  renderPages();
  const again=grid.querySelector(`.pg[data-k="${f}"] [data-a="${a}"]`);if(again)again.focus();
});
grid.addEventListener('keydown',e=>{const card=e.target.closest('.pg');if(card&&e.target===card&&(e.key===' '||e.key==='Enter')){e.preventDefault();const k=+card.dataset.k;pages[k].sel=!pages[k].sel;renderPages();grid.querySelector(`.pg[data-k="${k}"]`).focus()}});
grid.addEventListener('dragstart',e=>{const c=e.target.closest('.pg');if(!c)return;dragFrom=+c.dataset.k;c.classList.add('dragging');e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',String(dragFrom))});
grid.addEventListener('dragover',e=>{if(dragFrom===null)return;e.preventDefault();grid.querySelectorAll('.target').forEach(x=>x.classList.remove('target'));const c=e.target.closest('.pg');if(c)c.classList.add('target')});
grid.addEventListener('dragend',()=>{dragFrom=null;grid.querySelectorAll('.dragging,.target').forEach(x=>x.classList.remove('dragging','target'))});
grid.addEventListener('drop',e=>{
  if(dragFrom===null)return;e.preventDefault();e.stopPropagation();const c=e.target.closest('.pg');
  if(c){const to=+c.dataset.k;if(to!==dragFrom){snap();const [p]=pages.splice(dragFrom,1);pages.splice(to,0,p)}}
  dragFrom=null;renderPages();
});
$('pt-work').addEventListener('dragover',e=>{if(dragFrom===null&&e.dataTransfer.types.includes('Files'))e.preventDefault()});
$('pt-work').addEventListener('drop',e=>{if(dragFrom!==null||!e.dataTransfer.files.length)return;e.preventDefault();const fs=[...e.dataTransfer.files].filter(f=>/\.pdf$/i.test(f.name));if(fs.length)addFiles(fs)});
$('pt-all').addEventListener('click',()=>{pages.forEach(p=>p.sel=true);renderPages()});
$('pt-none').addEventListener('click',()=>{pages.forEach(p=>p.sel=false);renderPages()});
$('pt-rotsel').addEventListener('click',()=>{snap();pages.forEach(p=>{if(p.sel)p.rot=(p.rot+90)%360});renderPages()});
$('pt-delsel').addEventListener('click',()=>{snap();pages=pages.filter(p=>!p.sel);renderPages();say(T(`${pages.length} página${pages.length===1?'':'s'}.`,pl(pages.length,'page')+'.'))});
$('pt-undo').addEventListener('click',()=>{const h=hist.pop();if(h)pages=h;$('pt-undo').disabled=!hist.length;renderPages()});
$('pt-clear').addEventListener('click',()=>{srcs=[];pages=[];hist=[];$('pt-undo').disabled=true;renderSrcs();renderPages();$('pt-work').classList.add('hidden');$('pt-drop').querySelector('strong').textContent=T('Soltá uno o varios PDF',"Drop one or more PDFs");say('');msg('')});
async function makePdf(list){
  await need('pdflib');const {PDFDocument,degrees}=PDFLib;
  const out=await PDFDocument.create();const cache={};
  for(const p of list){
    if(!cache[p.s])cache[p.s]=await PDFDocument.load(srcs[p.s].buf,{ignoreEncryption:true});
    const [cp]=await out.copyPages(cache[p.s],[p.i]);
    if(p.rot)cp.setRotation(degrees((cp.getRotation().angle+p.rot)%360));
    out.addPage(cp);
  }
  return new Blob([await out.save()],{type:'application/pdf'});
}
const baseName=()=>safeName((srcs[0]?.name||T('documento','document')).replace(/\.pdf$/i,''));
async function run(btn,fn){btn.disabled=true;msg(T('Armando el archivo…',"Building the file…"));try{msg(await fn())}catch(e){console.error(e);msg(e.user?e.message:T('No se pudo generar el archivo.',"Could not generate the file."))}btn.disabled=false}
$('pt-save').addEventListener('click',e=>run(e.currentTarget,async()=>save(await makePdf(pages),(srcs.length>1?T('unido','merged'):baseName()+T('-editado','-edited'))+'.pdf')));
$('pt-extract').addEventListener('click',e=>run(e.currentTarget,async()=>save(await makePdf(pages.filter(p=>p.sel)),baseName()+T('-seleccion.pdf','-selection.pdf'))));
function parseRanges(s,n){
  const err=m=>Object.assign(new Error(m),{user:true});
  if(!s.trim())return Array.from({length:n},(_,i)=>[i,i]);
  const out=[];
  for(const part of s.split(/[,;]+/)){if(!part.trim())continue;const m=part.trim().match(/^(\d+)\s*(?:[-–]\s*(\d+))?$/);if(!m)throw err(T(`No entiendo "${part.trim()}". Usá algo como 1-3, 5.`,`I don't understand "${part.trim()}". Use something like 1-3, 5.`));let a=+m[1],b=m[2]?+m[2]:a;if(a>b)[a,b]=[b,a];if(a<1||b>n)throw err(T(`El rango ${a}-${b} se sale de las ${n} páginas.`,`The range ${a}-${b} goes beyond the ${pl(n,'page')}.`));out.push([a-1,b-1])}
  return out;
}
async function splitZip(){
  const r=parseRanges($('pt-ranges').value,pages.length);await need('jszip');const zip=new JSZip();
  for(let k=0;k<r.length;k++){const [a,b]=r[k];msg(T(`Armando archivo ${k+1} de ${r.length}…`,`Building file ${k+1} of ${r.length}…`));zip.file(`${baseName()}-${a===b?'p'+(a+1):'p'+(a+1)+'-'+(b+1)}.pdf`,await makePdf(pages.slice(a,b+1)))}
  return zip.generateAsync({type:'blob'});
}
$('pt-split').addEventListener('click',e=>run(e.currentTarget,async()=>save(await splitZip(),baseName()+T('-dividido.zip','-split.zip'))));
renderPages();
Object.assign(window.__t,{ptMake:()=>makePdf(pages),ptPages:()=>pages,splitZip});
}

/* ================= Images ================= */
{
let items=[],tick=0;
const isHeic=f=>/hei[cf]/i.test(f.type)||/\.hei[cf]$/i.test(f.name);
dropzone($('im-drop'),$('im-file'),f=>/^image\//.test(f.type)||isHeic(f),fs=>{fs.forEach(f=>items.push({f}));$('im-work').classList.remove('hidden');processAll()});
$('im-q').addEventListener('input',()=>{$('im-qv').textContent=$('im-q').value});
['im-max','im-fmt','im-q'].forEach(id=>$(id).addEventListener('change',()=>{if(items.length)processAll()}));
$('im-fmt').addEventListener('change',()=>$('im-q').disabled=$('im-fmt').value==='image/png');
async function decode(it){
  if(it.bmp)return it.bmp;
  let src=it.f;
  if(isHeic(src)){
    try{it.bmp=await createImageBitmap(src,{imageOrientation:'from-image'});return it.bmp}catch(e){}
    $('im-status').textContent=T('Cargando el conversor de HEIC…',"Loading the HEIC converter…");await need('heic');
    const r=await heic2any({blob:src,toType:'image/png'});src=Array.isArray(r)?r[0]:r;
  }
  it.bmp=await createImageBitmap(src,{imageOrientation:'from-image'});return it.bmp;
}
async function processAll(){
  const my=++tick;const max=+$('im-max').value,type=$('im-fmt').value,q=+$('im-q').value/100;
  items.forEach(it=>{if(it.out){URL.revokeObjectURL(it.url);it.out=null}});
  render();
  for(const it of items){
    if(my!==tick)return;
    try{
      const b=await decode(it);let w=b.width,h=b.height;const k=max&&Math.max(w,h)>max?max/Math.max(w,h):1;w=Math.round(w*k);h=Math.round(h*k);
      const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
      if(type==='image/jpeg'){g.fillStyle='#fff';g.fillRect(0,0,w,h)}
      g.imageSmoothingQuality='high';g.drawImage(b,0,0,w,h);
      const out=await new Promise(r=>c.toBlob(r,type,q));
      if(my!==tick)return;
      it.out=out;it.url=URL.createObjectURL(out);it.dim=`${w}×${h}`;it.err=null;
      it.name=it.f.name.replace(/\.[^.]+$/,'')+({'image/jpeg':'.jpg','image/webp':'.webp','image/png':'.png'}[type]);
    }catch(e){console.error(e);it.err=T('No se pudo leer esta imagen',"This image could not be read")}
    render();
  }
}
function render(){
  const done=items.filter(i=>i.out),a=done.reduce((s,i)=>s+i.f.size,0),b=done.reduce((s,i)=>s+i.out.size,0);
  $('im-total').textContent=done.length?(b<=a?'−'+Math.round((1-b/a)*100)+'%':'+'+Math.round((b/a-1)*100)+'%'):'…';
  $('im-status').textContent=done.length?T(`${done.length} de ${items.length} lista${items.length>1?'s':''} · de ${fmtB(a)} a ${fmtB(b)}`,`${done.length} of ${items.length} done · from ${fmtB(a)} to ${fmtB(b)}`):T('Procesando…','Processing…');
  $('im-rows').innerHTML=items.map((it,k)=>{
    const d=it.out?it.out.size/it.f.size-1:0;
    return `<tr><td>${it.out?`<img src="${it.url}" alt="">`:''}</td><td style="overflow-wrap:anywhere">${esc(it.f.name)}${it.err?`<br><span class="worse">${it.err}</span>`:''}</td><td class="n hm">${it.dim||''}</td><td class="n">${fmtB(it.f.size)}</td><td class="n">${it.out?`${fmtB(it.out.size)} <span class="${d<=0?'save':'worse'}">${d<=0?'−':'+'}${Math.abs(Math.round(d*100))}%</span>`:it.err?'':'…'}</td><td>${it.out?`<button class="icon" data-k="${k}" aria-label="${T('Descargar','Download')} ${esc(it.name)}">${ICON.dl}</button>`:''}</td></tr>`;
  }).join('');
  $('im-zip').disabled=!done.length;
}
$('im-rows').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const it=items[+b.dataset.k];$('im-status').textContent=await save(it.out,it.name)});
async function zipAll(){
  await need('jszip');const zip=new JSZip(),used={};
  items.filter(i=>i.out).forEach(i=>{let n=i.name;if(used[n])n=n.replace(/(\.\w+)$/,`-${used[n]}$1`);used[i.name]=(used[i.name]||0)+1;zip.file(n,i.out)});
  return zip.generateAsync({type:'blob'});
}
$('im-zip').addEventListener('click',async()=>{$('im-status').textContent=await save(await zipAll(),T('imagenes-comprimidas.zip','compressed-images.zip'))});
$('im-clear').addEventListener('click',()=>{tick++;items.forEach(i=>i.url&&URL.revokeObjectURL(i.url));items=[];render();$('im-work').classList.add('hidden')});
Object.assign(window.__t,{imItems:()=>items,zipAll});
}

/* ================= QR ================= */
{
let type='url',ready=false,last=null;
const v=id=>$(id).value.trim();
const wesc=s=>s.replace(/([\\;,:"])/g,'\\$1');
const vesc=s=>s.replace(/([\\;,])/g,'\\$1').replace(/\n/g,'\\n');
function payload(){
  if(type==='url'){let u=v('qr-url');if(u&&!/^[a-z][\w+.-]*:/i.test(u))u='https://'+u;return u}
  if(type==='text')return $('qr-text').value;
  if(type==='wifi'){const sec=$('qr-wsec').value;if(!v('qr-ssid'))return '';return `WIFI:T:${sec};S:${wesc(v('qr-ssid'))};${sec!=='nopass'?`P:${wesc($('qr-wpass').value)};`:''}${$('qr-whid').checked?'H:true;':''};`}
  if(type==='vcard'){const L=['BEGIN:VCARD','VERSION:3.0',`N:${vesc(v('qr-vl'))};${vesc(v('qr-vn'))};;;`,`FN:${vesc((v('qr-vn')+' '+v('qr-vl')).trim())}`];if(v('qr-vo'))L.push('ORG:'+vesc(v('qr-vo')));if(v('qr-vt'))L.push('TEL;TYPE=CELL:'+v('qr-vt'));if(v('qr-ve'))L.push('EMAIL:'+v('qr-ve'));if(v('qr-vw'))L.push('URL:'+v('qr-vw'));L.push('END:VCARD');return L.join('\n')}
  if(type==='mail'){if(!v('qr-mt'))return '';const q=[];if(v('qr-ms'))q.push('subject='+encodeURIComponent(v('qr-ms')));if($('qr-mb').value.trim())q.push('body='+encodeURIComponent($('qr-mb').value.trim()));return `mailto:${v('qr-mt')}${q.length?'?'+q.join('&'):''}`}
  return '';
}
const hex=s=>/^#[0-9a-f]{6}$/i.test(s)?s:'#000000';
function makeSvg(data){
  const qr=qrcode(0,$('qr-ec').value);qr.addData(data,'Byte');qr.make();
  const n=qr.getModuleCount(),m=+$('qr-m').value,S=n+m*2,fg=hex($('qr-fg').value),bg=hex($('qr-bg').value);
  let d='';for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(qr.isDark(r,c))d+=`M${c+m} ${r+m}h1v1h-1z`;
  return {svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" shape-rendering="crispEdges"><rect width="${S}" height="${S}" fill="${bg}"/><path d="${d}" fill="${fg}"/></svg>`,n};
}
function lum(h){const c=[1,3,5].map(i=>{const x=parseInt(h.substr(i,2),16)/255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4});return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function draw(){
  if(!ready)return;
  const data=payload();
  if(!data){$('qr-out').innerHTML='';$('qr-info').textContent=T('Completá los datos para ver el código.',"Fill in the details to see the code.");last=null}
  else try{
    const r=makeSvg(data);last={...r,data};$('qr-out').innerHTML=r.svg;
    const L1=lum(hex($('qr-fg').value)),L2=lum(hex($('qr-bg').value)),ratio=(Math.max(L1,L2)+.05)/(Math.min(L1,L2)+.05);
    $('qr-info').textContent=`${r.n}×${r.n} ${T('módulos','modules')} · ${new TextEncoder().encode(data).length} bytes`+(ratio<3?T(' · Ojo: poco contraste, puede no leerse'," · Careful: low contrast, it may not scan"):L1>L2?T(' · Colores invertidos: algunos lectores fallan'," · Inverted colors: some readers fail"):'');
  }catch(e){$('qr-out').innerHTML='';$('qr-info').textContent=T('Es demasiado texto para un QR. Acortalo o bajá la corrección de errores.',"Too much text for a QR code. Shorten it or lower the error correction.");last=null}
  ['qr-png','qr-svg','qr-copy'].forEach(id=>$(id).disabled=!last);
}
document.querySelectorAll('[data-qt]').forEach(b=>b.addEventListener('click',()=>{type=b.dataset.qt;document.querySelectorAll('[data-qt]').forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelectorAll('[data-qf]').forEach(x=>x.classList.toggle('hidden',x.dataset.qf!==type));draw()}));
document.querySelectorAll('[data-pal]').forEach(b=>b.addEventListener('click',()=>{const [f,g]=b.dataset.pal.split(',');$('qr-fg').value=f;$('qr-bg').value=g;draw()}));
$('qr-m').addEventListener('input',()=>$('qr-mv').textContent=$('qr-m').value);
const qp=document.querySelector('[data-view=qr] .panel');qp.addEventListener('input',draw);qp.addEventListener('change',draw);
const qname=()=>'qr-'+(type==='url'?(v('qr-url').replace(/^https?:\/\//,'').replace(/[^\w.-]+/g,'-').replace(/^-|-$/g,'').slice(0,40)||'link'):type);
async function png(){
  const sz=+$('qr-sz').value;const img=new Image();
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(last.svg);await img.decode();
  const c=document.createElement('canvas');c.width=c.height=sz;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(img,0,0,sz,sz);
  return new Promise(r=>c.toBlob(r,'image/png'));
}
$('qr-svg').addEventListener('click',async()=>{if(last)$('qr-msg').textContent=await save(new Blob([last.svg],{type:'image/svg+xml'}),qname()+'.svg')});
$('qr-png').addEventListener('click',async()=>{if(last)$('qr-msg').textContent=await save(await png(),qname()+'.png')});
$('qr-copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(last.data);$('qr-msg').textContent=T('Texto del QR copiado.',"QR code text copied.")}catch(e){$('qr-msg').textContent=T('No se pudo copiar.',"Could not copy.")}});
onView.qr=async()=>{if(ready)return;$('qr-info').textContent=T('Cargando…',"Loading…");try{await need('qr');qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];ready=true;draw()}catch(e){$('qr-info').textContent=T('No se pudo cargar el generador. Revisá la conexión.',"Could not load the generator. Check your connection.")}};
Object.assign(window.__t,{qrLast:()=>last,png});
}

route();
}
