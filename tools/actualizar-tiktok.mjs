/* Actualiza la lista de videos de TikTok que muestra la web.
   Lee el embed público del perfil (el mismo que usa TikTok para insertar perfiles en otras webs),
   baja la portada de cada video a img/tiktok/ID.jpg y escribe js/tiktok-auto.js.
   Lo corre todos los días .github/workflows/tiktok.yml. A mano: node tools/actualizar-tiktok.mjs
   (necesita el paquete "sharp": npm i --no-save sharp).
   Si TikTok no responde o cambia el formato, no toca nada y la web sigue con la última lista. */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const USUARIO = 'manuleiva91';
const MAX = 8;
/* Videos que siempre tienen que estar aunque TikTok no los muestre desde los servidores de GitHub
   (EE.UU.: algunos videos están restringidos allá, por ejemplo por la música). Se ordenan por fecha
   con el resto y salen solos cuando quedan más viejos que los 8 últimos. Su portada tiene que estar en img/tiktok/. */
const FIJOS = [
  { id: "7717316141919653138", desc: "Gracias El Salvador por hacernos parte de la construcción del cooperativismo" }
];
const RAIZ = process.env.WEB_RAIZ || path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const DIR_FOTOS = path.join(RAIZ, 'img', 'tiktok');
const SALIDA = path.join(RAIZ, 'js', 'tiktok-auto.js');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

function salir(msg) { console.log('Sin cambios: ' + msg); process.exit(0); }

/* Texto corto para la tarjeta: primera oración, sin emojis ni el bloque final de hashtags.
   Un #hashtag o @mención dentro de la frase queda como palabra ("Asamblea en @redjar" → "Asamblea en redjar"). */
function tituloCorto(desc) {
  let t = String(desc || '')
    .replace(/(\s*#[^\s#]+)+\s*$/u, '')
    .replace(/[#@]([^\s#@]+)/gu, '$1')
    .replace(/[\p{Extended_Pictographic}\p{Regional_Indicator}\u{FE0F}\u{200D}\u{1F3FB}-\u{1F3FF}]+/gu, '¶') /* un emoji suele cerrar una frase */
    .replace(/\s+/g, ' ').trim();
  const corte = t.search(/[.!?…¶](?![\p{L}\p{N}])/u);
  if (corte > 15) t = t.slice(0, corte + 1);
  t = t.replace(/\s*¶\s*/g, ' ').trim();
  if (t.length > 70) t = t.slice(0, 67).replace(/\s+\S*$/, '') + '…';
  return t.replace(/[.\s]+$/, '').trim();
}

const url = `https://www.tiktok.com/embed/@${USUARIO}?lang=es&referrer=${encodeURIComponent('https://manuleiva.com/')}`;
let html;
try {
  const r = await fetch(url, { headers: { 'User-Agent': UA, 'Referer': 'https://manuleiva.com/', 'Accept-Language': 'es' } });
  if (!r.ok) salir('TikTok respondió ' + r.status);
  html = await r.text();
} catch (e) { salir('no se pudo leer TikTok (' + e.message + ')'); }

const m = html.match(/<script id="__FRONTITY_CONNECT_STATE__" type="application\/json">([\s\S]*?)<\/script>/);
if (!m) salir('la página de TikTok no trajo datos (¿bloqueo anti-bots?)');
let lista;
try {
  const estado = JSON.parse(m[1]);
  const datos = Object.values((estado.source && estado.source.data) || {}).find(d => d && Array.isArray(d.videoList));
  lista = datos && datos.videoList;
} catch (e) { salir('formato inesperado (' + e.message + ')'); }
if (!lista || !lista.length) salir('no se encontraron videos');

const publicos = lista.filter(v => v && /^\d{15,25}$/.test(String(v.id)) && !v.privateItem);
for (const f of FIJOS) if (!publicos.some(v => String(v.id) === f.id)) publicos.push(f);
/* El ID de TikTok crece con la fecha: el más grande es el más nuevo */
publicos.sort((a, b) => (BigInt(b.id) > BigInt(a.id) ? 1 : BigInt(b.id) < BigInt(a.id) ? -1 : 0));
const videos = publicos.slice(0, MAX);
fs.mkdirSync(DIR_FOTOS, { recursive: true });

const salida = [];
for (const v of videos) {
  const foto = path.join(DIR_FOTOS, v.id + '.jpg');
  if (!fs.existsSync(foto)) {
    const tapa = v.coverUrl || v.originCoverUrl || v.dynamicCoverUrl;
    try {
      const r = await fetch(tapa, { headers: { 'User-Agent': UA } });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const buf = Buffer.from(await r.arrayBuffer());
      await sharp(buf).resize({ width: 540, height: 960, fit: 'cover' }).jpeg({ quality: 80, mozjpeg: true }).toFile(foto);
      console.log('Portada nueva: ' + v.id);
    } catch (e) { console.log('Sin portada para ' + v.id + ' (' + e.message + ')'); }
  }
  const item = { url: `https://www.tiktok.com/@${USUARIO}/video/${v.id}`, titulo: tituloCorto(v.desc) };
  if (fs.existsSync(foto)) item.foto = 'img/tiktok/' + v.id + '.jpg';
  salida.push(item);
}

const js = '/* Generado por tools/actualizar-tiktok.mjs: no editar a mano. Últimos videos del perfil de TikTok. */\n' +
  'window.TIKTOK_AUTO = ' + JSON.stringify(salida, null, 2) + ';\n';
const antes = fs.existsSync(SALIDA) ? fs.readFileSync(SALIDA, 'utf8') : '';
if (antes === js) console.log('La lista no cambió.');
else { fs.writeFileSync(SALIDA, js); console.log('Lista actualizada: ' + salida.length + ' videos.'); }
