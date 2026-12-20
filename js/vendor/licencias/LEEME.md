# Librerías de terceros de /herramientas/

Se sirven desde la propia web (no desde un CDN) para que ningún servicio externo
se entere de que alguien usó una herramienta. Bajadas del registro oficial de npm.

| Archivo                | Paquete npm             | Licencia                     | Proyecto |
|------------------------|-------------------------|------------------------------|----------|
| pdf.min.js, pdf.worker.min.js | pdfjs-dist 3.11.174 | Apache-2.0 (pdfjs-LICENSE.txt) | https://github.com/mozilla/pdf.js |
| pdf-lib.min.js         | pdf-lib 1.17.1          | MIT (pdf-lib-LICENSE.md)      | https://github.com/Hopding/pdf-lib |
| jszip.min.js           | jszip 3.10.1            | MIT o GPL-3.0 (jszip-LICENSE.md) | https://github.com/Stuk/jszip |
| qrcode.js              | qrcode-generator 1.4.4  | MIT (aviso en la cabecera del archivo) | https://github.com/kazuhikoarase/qrcode-generator |
| heic2any.min.js        | heic2any 0.0.4          | MIT (heic2any-LICENSE.md)     | https://github.com/alexcorvi/heic2any |

Para actualizar una librería: bajar la versión nueva con `npm pack <paquete>@<versión>`,
reemplazar el archivo acá y probar la herramienta en localhost.
