/* Vuelca el contenido de js/contenido.js en archivos que se leen sin ejecutar JavaScript
   (buscadores, asistentes de IA). Correrlo cada vez que se edita contenido.js o un artículo.

   Genera:
   - el HTML estático de inicio, charlas, videos, blog y sobre-mi (con el mismo app.js del sitio)
   - los datos estructurados (JSON-LD) de charlas, videos y blog
   - las versiones en Markdown de cada página y artículo, y llms.txt
   - la fecha lastmod del sitemap en las páginas que cambiaron

   Uso, desde la raíz del proyecto (la primera línea, una sola vez):
     npm install --prefix tools --no-save --no-package-lock jsdom
     node tools/generar-estatico.cjs */
'use strict';
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const RAIZ = path.resolve(__dirname, '..');
const WEB = 'https://manuleiva.com/';
const PERSONA = { '@type': 'Person', '@id': WEB + '#persona', name: 'Manuel Leiva', url: WEB };

/* ---------- Archivos (se respeta el fin de línea que ya tenían) ---------- */
const abs = (f) => path.join(RAIZ, f);
const leer = (f) => fs.readFileSync(abs(f), 'utf8').replace(/\r\n/g, '\n');
function guardar(f, texto) {
  const previo = fs.existsSync(abs(f)) ? fs.readFileSync(abs(f), 'utf8') : '';
  if (previo.replace(/\r\n/g, '\n') === texto) return false;
  fs.writeFileSync(abs(f), previo.includes('\r\n') ? texto.replace(/\n/g, '\r\n') : texto);
  console.log('  actualizado ' + f);
  return true;
}

/* ---------- Página renderizada con el app.js real ---------- */
const codigo = ['js/contenido.js', 'js/app.js'].map(leer);
async function renderizar(archivo) {
  const dom = new JSDOM(leer(archivo), { url: 'http://localhost/' + archivo, runScripts: 'outside-only' });
  if (dom.window.document.readyState === 'loading') {
    await new Promise((ok) => dom.window.document.addEventListener('DOMContentLoaded', ok));
  }
  codigo.forEach((js) => dom.window.eval(js));
  return dom.window;
}

/* Reemplaza elementos del HTML original por posición, sin tocar el resto del archivo */
function reemplazar(html, cambios) {
  const dom = new JSDOM(html, { includeNodeLocations: true });
  const cortes = cambios.map(({ id, interior, completo }) => {
    const el = dom.window.document.getElementById(id);
    if (!el) throw new Error('No existe #' + id);
    const pos = dom.nodeLocation(el);
    return completo != null
      ? { desde: pos.startOffset, hasta: pos.endOffset, texto: completo }
      : { desde: pos.startTag.endOffset, hasta: pos.endTag.startOffset, texto: interior };
  }).sort((a, b) => b.desde - a.desde);
  cortes.forEach((c) => { html = html.slice(0, c.desde) + c.texto + html.slice(c.hasta); });
  return html;
}

function ponerJsonLd(html, grafo) {
  const bloque = '<script type="application/ld+json" id="ld-generado">\n' +
    JSON.stringify({ '@context': 'https://schema.org', '@graph': grafo }).replace(/</g, '\\u003c') + '\n</script>\n';
  html = html.replace(/<script type="application\/ld\+json" id="ld-generado">[\s\S]*?<\/script>\n/, '');
  return html.replace('</head>', () => bloque + '</head>');
}
function ponerAlternate(html, url, tipo) {
  html = html.replace(/<link rel="alternate" type="text\/(?:markdown|plain)"[^>]*>\n/, '');
  return html.replace(/<link rel="canonical"[^>]*>\n/, (m) => m + `<link rel="alternate" type="${tipo}" href="${url}">\n`);
}

/* ---------- Textos ---------- */
const escapar = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const unir = (partes, sep = ' · ') => partes.filter(Boolean).join(sep);
const absoluta = (u) => new URL(u, WEB).href;
const enlace = (t, u) => `[${t.replace(/([[\]])/g, '\\$1')}](${u})`;
const urlVideo = (v) => 'https://www.youtube.com/watch?v=' + v.id + (v.inicio ? '&t=' + v.inicio + 's' : '');

/* Conversor HTML → Markdown para los artículos del blog */
function aMarkdown(nodo, base) {
  const linea = (n) => Array.from(n.childNodes).map((h) => {
    if (h.nodeType === 3) return h.textContent.replace(/\s+/g, ' ');
    if (h.nodeType !== 1) return '';
    const t = linea(h);
    switch (h.tagName) {
      case 'STRONG': case 'B': return t.trim() ? `**${t.trim()}**` : '';
      case 'EM': case 'I': return t.trim() ? `*${t.trim()}*` : '';
      case 'A': {
        const destino = h.getAttribute('href') || '';
        return destino && !destino.startsWith('#') ? enlace(t.trim(), new URL(destino, base).href) : t;
      }
      case 'SUP': return `[${t.trim().replace(/^\[|\]$/g, '')}]`;
      case 'BR': return ' ';
      case 'IMG': case 'SVG': return '';
      default: return t;
    }
  }).join('');
  const lista = (n, sangria) => Array.from(n.children).map((li, i) => {
    const copia = li.cloneNode(true);
    copia.querySelectorAll('ul,ol').forEach((x) => x.remove());
    const marca = n.tagName === 'OL' ? (i + 1) + '. ' : '- ';
    const sub = Array.from(li.children).filter((x) => /^(UL|OL)$/.test(x.tagName));
    return [sangria + marca + linea(copia).trim(), ...sub.map((x) => lista(x, sangria + '   '))].join('\n');
  }).join('\n');
  const bloques = (n) => Array.from(n.children).flatMap((h) => {
    const t = () => linea(h).trim();
    switch (h.tagName) {
      case 'H1': case 'H2': case 'H3': case 'H4': return ['#'.repeat(+h.tagName[1]) + ' ' + t()];
      case 'P': case 'FIGCAPTION': return t() ? [t()] : [];
      case 'UL': case 'OL': return [lista(h, '')];
      case 'BLOCKQUOTE': return [(h.children.length ? bloques(h) : [t()]).join('\n\n').replace(/^/gm, '> ')];
      case 'TABLE': {
        const filas = Array.from(h.rows).map((f) => '| ' + Array.from(f.cells).map((c) => linea(c).trim().replace(/\|/g, '\\|')).join(' | ') + ' |');
        filas.splice(1, 0, '|' + ' --- |'.repeat(h.rows[0].cells.length));
        const titulo = h.caption ? ['**' + h.caption.textContent.trim() + '**'] : [];
        return [...titulo, filas.join('\n')];
      }
      case 'NAV': case 'IMG': case 'SCRIPT': return [];
      default: return h.children.length && !/^(SPAN|A|B|STRONG|TIME)$/.test(h.tagName) ? bloques(h) : (t() ? [t()] : []);
    }
  });
  return bloques(nodo).join('\n\n');
}
const documento = (titulo, url, cuerpo) =>
  `# ${titulo}\n\n> Versión en texto de ${url}\n\n${cuerpo.filter(Boolean).join('\n\n')}\n`;

(async () => {
  const cambiadas = [];
  const publicar = (archivo, url, html) => { if (guardar(archivo, html)) cambiadas.push(url); };
  const interior = (doc, ids) => ids.map((id) => ({ id, interior: doc.getElementById(id).innerHTML }));
  const completo = (doc, ids) => ids.map((id) => ({ id, completo: doc.getElementById(id).outerHTML }));

  /* ---------- Inicio ---------- */
  let win = await renderizar('index.html');
  const C = win.CONTENIDO;
  let doc = win.document;
  const persona = JSON.parse(doc.querySelector('script[type="application/ld+json"]').textContent)['@graph'].find((n) => n['@type'] === 'Person');
  publicar('index.html', WEB, ponerAlternate(reemplazar(leer('index.html'), [
    ...interior(doc, ['destacado', 'feed', 'agenda-home', 'ultimas-home']),
    ...completo(doc, ['adelanto-videos', 'adel-foto'])
  ]), WEB + 'llms.txt', 'text/plain'));

  /* ---------- Charlas ---------- */
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  const dia = (s) => { const [a, m, d] = s.split('-'); return new Date(+a, m - 1, +d); };
  const esProximo = (e) => typeof e.proximo === 'boolean' ? e.proximo : !!e.fecha && dia(e.fechaFin || e.fecha) >= hoy;
  const eventos = C.eventos.filter((e) => e.quien !== 'facttic').sort((a, b) => String(b.fecha).localeCompare(String(a.fecha)));
  const esVirtual = (e) => /streaming/i.test(e.lugar || '');

  doc = (await renderizar('charlas/index.html')).document;
  publicar('charlas/index.html', WEB + 'charlas/', ponerAlternate(ponerJsonLd(
    reemplazar(leer('charlas/index.html'), interior(doc, ['agenda', 'agenda-pasados', 'estuve', 'presencia'])),
    eventos.filter((e) => e.fecha).map((e) => ({
      '@type': 'Event',
      name: e.titulo,
      description: unir([e.tipo, e.tema]),
      startDate: e.fecha,
      endDate: e.fechaFin || e.fecha,
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/' + (esVirtual(e) ? 'Online' : 'Offline') + 'EventAttendanceMode',
      location: esVirtual(e)
        ? { '@type': 'VirtualLocation', url: e.url }
        : { '@type': 'Place', name: e.lugar, address: e.ciudad
          ? { '@type': 'PostalAddress', addressLocality: e.ciudad, addressRegion: e.region, addressCountry: e.pais }
          : e.lugar },
      image: e.foto ? WEB + e.foto : undefined,
      url: WEB + 'charlas/',
      [e.tipo === 'Asamblea' ? 'attendee' : 'performer']: PERSONA
    }))
  ), WEB + 'charlas/index.md', 'text/markdown'));
  const itemEvento = (e) => `- **${e.titulo}** (${unir([e.tipo, e.lugar, e.fechaTexto])})` +
    (e.tema ? `. ${e.tema}` : '') + (e.url ? `. ${enlace('Más información', absoluta(e.url))}` : '');
  const proximos = eventos.filter(esProximo).reverse();
  guardar('charlas/index.md', documento('Charlas y conferencias de Manuel Leiva', WEB + 'charlas/', [
    'Congresos, paneles, charlas y encuentros donde participó Manuel Leiva. Para invitarlo a un evento: hola@manuleiva.com.',
    proximos.length ? '## Próximas\n\n' + proximos.map(itemEvento).join('\n') : '',
    '## Ya pasaron\n\n' + eventos.filter((e) => !esProximo(e)).map(itemEvento).join('\n')
  ]));

  /* ---------- Videos: la lista estática lleva links a YouTube (app.js la cambia por botones) ---------- */
  const videos = C.videos.filter((v) => v.id);
  const listaVideos = '\n' + videos.map((v) =>
    `<a class="vitem" role="listitem" href="${escapar(urlVideo(v))}" target="_blank" rel="noopener"><span class="vt"><img loading="lazy" src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt=""></span><span><b>${escapar(v.titulo)}</b><small>${escapar(v.medio)}</small></span></a>`
  ).join('\n') + '\n';
  let html = reemplazar(leer('videos/index.html'), [{ id: 'video-lista', interior: listaVideos }]);
  html = html.replace(/(<script type="application\/ld\+json">\n)([\s\S]*?)(\n<\/script>)/, (m, a, json, z) => {
    const ld = JSON.parse(json);
    ld['@graph'].find((n) => n['@type'] === 'CollectionPage').mainEntity = {
      '@type': 'ItemList',
      itemListElement: videos.map((v, i) => ({ '@type': 'ListItem', position: i + 1, url: 'https://www.youtube.com/watch?v=' + v.id, name: v.titulo, description: v.descripcion }))
    };
    return a + JSON.stringify(ld).replace(/</g, '\\u003c') + z;
  });
  publicar('videos/index.html', WEB + 'videos/', ponerAlternate(html, WEB + 'videos/index.md', 'text/markdown'));
  guardar('videos/index.md', documento('Videos y entrevistas de Manuel Leiva', WEB + 'videos/', [
    videos.map((v) => `- ${enlace(v.titulo, urlVideo(v))} (${v.medio})${v.descripcion ? '. ' + v.descripcion : ''}`).join('\n')
  ]));

  /* ---------- Blog ---------- */
  const entradas = C.blog.slice().sort((a, b) => b.fecha.localeCompare(a.fecha));
  const propias = entradas.filter((b) => b.tipo === 'articulo');
  const externas = entradas.filter((b) => b.tipo === 'externa');
  const yaListadas = new Set(externas.map((b) => b.url));
  const otras = C.contenidos.filter((c) => c.tipo === 'nota' && !yaListadas.has(c.url));
  const urlMd = (b) => WEB + b.url.replace(/\.html$/, '.md');

  doc = (await renderizar('blog/index.html')).document;
  publicar('blog/index.html', WEB + 'blog/', ponerAlternate(ponerJsonLd(
    reemplazar(leer('blog/index.html'), interior(doc, ['blog-lista'])),
    [{
      '@type': 'Blog', '@id': WEB + 'blog/#blog', url: WEB + 'blog/', name: 'Blog de Manuel Leiva', inLanguage: 'es-AR', author: PERSONA,
      blogPost: propias.map((b) => ({ '@type': 'BlogPosting', '@id': WEB + b.url + '#articulo', headline: b.titulo, url: WEB + b.url, datePublished: b.fecha, author: PERSONA, description: b.resumen, image: b.foto ? WEB + b.foto : undefined }))
    }, {
      '@type': 'ItemList', name: 'Manuel Leiva en medios',
      itemListElement: externas.map((b, i) => ({ '@type': 'ListItem', position: i + 1, url: b.url, name: b.titulo, description: unir([b.medio, b.fechaTexto, b.resumen]) }))
    }]
  ), WEB + 'blog/index.md', 'text/markdown'));
  const itemPropio = (b) => `- ${enlace(b.titulo, urlMd(b))} (${unir([b.etiqueta, b.fechaTexto])}). ${b.resumen}`;
  const itemExterno = (b) => `- ${enlace(b.titulo, b.url)} (${unir([b.etiqueta, b.medio, b.fechaTexto])}). ${b.resumen}`;
  const itemOtra = (c) => `- ${enlace(c.titulo, c.url)} (${c.detalle})`;
  guardar('blog/index.md', documento('Blog de Manuel Leiva', WEB + 'blog/', [
    '## Artículos propios\n\n' + propias.map(itemPropio).join('\n'),
    '## Notas y entrevistas en medios\n\n' + [...externas.map(itemExterno), ...otras.map(itemOtra)].join('\n')
  ]));
  propias.forEach((b) => {
    const original = leer(b.url);
    guardar(b.url, ponerAlternate(original, urlMd(b), 'text/markdown'));
    const articulo = new JSDOM(original).window.document.querySelector('main article');
    articulo.querySelectorAll('.art-autor, a[href="./"], a[href="#contacto"]').forEach((x) => x.remove());
    articulo.querySelectorAll('a').forEach((x) => { if (x.textContent.trim() === '↩') x.remove(); });
    const [titulo, ...resto] = aMarkdown(articulo, WEB + b.url).split(/^(?=# )/m).pop().split('\n\n');
    guardar(b.url.replace(/\.html$/, '.md'), documento(titulo.replace(/^# /, ''), WEB + b.url, resto));
  });

  /* ---------- Sobre mí ---------- */
  doc = (await renderizar('sobre-mi/index.html')).document;
  publicar('sobre-mi/index.html', WEB + 'sobre-mi/', ponerAlternate(
    reemplazar(leer('sobre-mi/index.html'), completo(doc, ['redjar'])), WEB + 'sobre-mi/index.md', 'text/markdown'));
  const roles = Array.from(doc.querySelectorAll('#quien .role')).map((r) =>
    `- **${r.querySelector('img').alt.split(',')[0]}**: ${r.querySelector('b').textContent}. ${r.querySelector('p').textContent}`).join('\n');
  const bio = Array.from(doc.querySelectorAll('#quien p')).find((p) => !p.className && !p.closest('.role')).textContent.trim();
  const R = C.redjar;
  guardar('sobre-mi/index.md', documento('Sobre Manuel Leiva', WEB + 'sobre-mi/', [
    bio, '## Roles\n\n' + roles,
    '## Redjar\n\n' + R.intro, ...R.parrafos,
    R.cifras.map((x) => `- ${x.prefijo || ''}${x.n} ${x.texto}`).join('\n'),
    '### Historia\n\n' + R.historia.map((x) => `- **${x.anio}**: ${x.texto}`).join('\n'),
    '### Servicios\n\n' + R.servicios.map((x) => `- **${x.t}**: ${x.d}`).join('\n'),
    `Modalidades: ${R.modalidades.join(', ')}.`,
    `Trabaja en red con: ${R.alianzas.map((x) => x.nombre).join(', ')}.`,
    `Dirección: ${R.direccion}. Sitio: ${R.sitio}`
  ]));

  /* ---------- llms.txt ---------- */
  const herramientas = new JSDOM(leer('herramientas/index.html')).window.document.querySelector('meta[name="description"]').content;
  guardar('llms.txt', [
    '# Manuel Leiva',
    '> ' + persona.description,
    `En sus palabras: «${bio}»`,
    'Temas: ' + persona.knowsAbout.join(', ') + '.',
    `Contacto: ${C.redes.email}. Perfiles: ${persona.sameAs.join(', ')}`,
    '## Roles\n\n' + roles,
    '## Páginas\n\n' + [
      `- ${enlace('Sobre Manuel Leiva y Redjar', WEB + 'sobre-mi/index.md')}: recorrido, roles y la cooperativa donde trabaja`,
      `- ${enlace('Charlas y conferencias', WEB + 'charlas/index.md')}: agenda y ${eventos.length} participaciones con fecha y lugar`,
      `- ${enlace('Videos y entrevistas', WEB + 'videos/index.md')}: ${videos.length} apariciones en medios, con descripción`,
      `- ${enlace('Blog y notas en medios', WEB + 'blog/index.md')}: artículos propios y notas publicadas en otros medios`,
      `- ${enlace('Herramientas libres', WEB + 'herramientas/')}: ${herramientas}`
    ].join('\n'),
    '## Artículos propios\n\n' + propias.map(itemPropio).join('\n'),
    '## Notas y entrevistas en medios\n\n' + externas.map(itemExterno).join('\n')
  ].join('\n\n') + '\n');

  /* ---------- Sitemap ---------- */
  const fecha = [hoy.getFullYear(), hoy.getMonth() + 1, hoy.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
  guardar('sitemap.xml', leer('sitemap.xml').replace(/(<loc>)([^<]+)(<\/loc>\s*<lastmod>)[^<]+/g,
    (m, a, url, b) => cambiadas.includes(url) ? a + url + b + fecha : m));
  console.log('Listo.');
})().catch((e) => { console.error(e); process.exit(1); });
