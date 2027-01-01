/* Idioma automático. Va en el <head> de cada página, después de los <link hreflang>.
   - Quien entra a una página en español con el navegador en otro idioma pasa a la versión en inglés.
   - Si eligió un idioma con el botón EN / ES del menú, esa elección se recuerda y manda.
   - Los links a /en/ se respetan siempre: no se redirigen al español.
   - Los buscadores no se redirigen, para que puedan indexar las dos versiones.
   Las páginas que no tienen <link hreflang="en"> (sin traducir) se quedan en español. */
(function () {
  'use strict';
  var CLAVE = 'idioma';
  function leer() { try { return localStorage.getItem(CLAVE); } catch (e) { return null; } }
  function guardar(v) { try { localStorage.setItem(CLAVE, v); } catch (e) { /* sin almacenamiento: se usa el referrer */ } }

  /* Botón EN / ES: guarda la elección y mantiene la sección (#...) y los parámetros (?v=...) */
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[data-idioma]');
    if (!a) return;
    guardar(a.getAttribute('data-idioma'));
    a.href = a.href.split(/[?#]/)[0] + location.search + location.hash;
  });

  if (document.documentElement.lang.slice(0, 2) === 'en') return;
  if (/bot|crawl|spider|slurp|google|bing|facebookexternalhit|whatsapp|linkedin|lighthouse|archiver/i.test(navigator.userAgent)) return;

  var elegido = leer(), ingles;
  if (elegido === 'es' || elegido === 'en') ingles = elegido === 'en';
  else {
    /* Navegando dentro del sitio no se cambia de idioma: solo al llegar desde afuera */
    if (document.referrer && document.referrer.indexOf(location.origin + '/') === 0) return;
    var lista = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'es'];
    var primero = Array.prototype.map.call(lista, function (l) { return String(l).slice(0, 2).toLowerCase(); })
      .filter(function (l) { return l === 'es' || l === 'en'; })[0];
    ingles = primero !== 'es';
  }
  var link = document.querySelector('link[hreflang="en"]');
  if (!ingles || !link || !/^http/.test(location.protocol)) return;
  window.CAMBIANDO_IDIOMA = true;
  location.replace(location.origin + new URL(link.href).pathname + location.search + location.hash);
})();
