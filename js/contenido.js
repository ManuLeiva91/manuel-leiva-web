/* =====================================================================
   CONTENIDO DE LA WEB — este es el único archivo que hay que tocar
   para cargar eventos, notas, videos y publicaciones de redes.

   Reglas rápidas:
   - Fechas en formato "AAAA-MM-DD" (ej: "2026-10-28"). Si no la sabés, poné null.
   - Fotos: guardalas en /img/eventos/ y poné la ruta, ej: "img/eventos/mi-foto.jpg".
   - Lo que está entre [CORCHETES] es un dato pendiente de completar.
   - Respetá las comas entre elementos y las comillas.
   ===================================================================== */

window.CONTENIDO = {

  /* ---------- Redes ---------- */
  redes: {
    instagram: "manuleiva91",
    tiktok: "manuleiva91",
    linkedin: "manuleiva",
    email: "hola@manuleiva.com",
    facttic: "https://www.facttic.org.ar"
  },

  /* Publicaciones de Instagram a mostrar (copiá el link de cada post o reel).
     Ej: "https://www.instagram.com/p/ABC123xyz/"  o  "https://www.instagram.com/reel/ABC123xyz/"
     Si la lista está vacía, se muestran las placas de diseño de abajo (placasInstagram). */
  instagramPosts: [
    // "https://www.instagram.com/p/CODIGO/",
  ],

  /* Instagram automático (Behold, JSON feed): pegá acá la URL del feed, ej:
     "https://feeds.behold.so/XXXXXXXX". Si está cargada, tiene prioridad sobre instagramPosts.
     Si queda vacía o el servicio falla, se muestran instagramPosts o las placas de diseño. */
  instagramFeedUrl: "https://feeds.behold.so/NdjWYisAG20rPHu0nB39",

  /* ---------- Videos de YouTube (sección "Videos") ----------
     id: lo que va después de "v=" o de "youtu.be/" en el link. inicio: segundo desde el que arranca (opcional).
     El primero de la lista es el que se ve grande al entrar. Para sumar uno: copiá un bloque { ... }. */
  videos: [
    { id: "LvAcQPlVugo", titulo: "“Los MEJORES programadores son ARGENTINOS”: Leiva y las cooperativas tecnológicas", medio: "La Capital Más · In Situ",
      descripcion: "Las cooperativas pueden ayudar a que la Argentina sea una potencia tecnológica si se prioriza la soberanía tecnológica y el desarrollo local. Pueden competir con empresas extranjeras en eficiencia y rapidez; el principal obstáculo, plantea Manuel, es la falta de planificación nacional y de decisión política." },
    { id: "WUxBii42zKA", titulo: "«Se puede hacer tecnología de vanguardia desde Rosario»", medio: "CORTA Rosario",
      descripcion: "Qué lugar ocupa Rosario en el mercado tecnológico, cómo cambió el trabajo de los programadores con la inteligencia artificial y por qué el 80% de las pymes argentinas todavía no usa IA. 16 de diciembre de 2026." },
    { id: "MYQBeq79xXs", titulo: "Premiación y cierre del Coopathon Universitario", medio: "Fundación Grupo Sancor Seguros",
      descripcion: "Streaming de cierre del Coopathon Universitario, la convocatoria nacional que conecta a estudiantes universitarios con desafíos reales de cooperativas y mutuales argentinas. 12 de noviembre de 2026." },
    { id: "OAIZ7xSTdqw", titulo: "Premiación y cierre del Coopathon Educativo", medio: "Fundación Grupo Sancor Seguros",
      descripcion: "Streaming de premiación y cierre del Coopathon Educativo, el concurso de innovación abierta para cooperativas y mutuales escolares de primaria y secundaria de todo el país, impulsado por la Fundación Grupo Sancor Seguros, INAES y CALCME. 23 de septiembre de 2026." },
    { id: "smOKQfChGpA", titulo: "Manuel Leiva, presidente de FACTTIC", medio: "COLSECOR",
      descripcion: "Manuel Leiva, presentado como presidente de FACTTIC, la federación argentina de cooperativas de trabajo de tecnología, innovación y conocimiento." },
    { id: "XU4L8z04wy8", titulo: "Argentina puede ser potencia en tecnología", medio: "RosarioPlus 98.9 · Con Códigos",
      descripcion: "Entrevista en el programa «Con Códigos» de RosarioPlus 98.9, con el eje puesto en que la Argentina puede ser potencia en tecnología." },
    { id: "3PVtghud0dQ", inicio: 783, titulo: "Cruje el mercado laboral: una oportunidad para las cooperativas", medio: "El Ciudadano · Economía",
      descripcion: "Fragmento del programa de Economía de El Ciudadano sobre el mercado laboral y el lugar de las cooperativas. El video arranca en el minuto 13:03." },
    { id: "lniJPU5Lj7s", titulo: "Minga: Manuel Leiva", medio: "Radio Kermés",
      descripcion: "Charla con Manuel Leiva en «Minga», el programa de Radio Kermés." },
    { id: "a-VB6cgU-bY", inicio: 17, titulo: "Nos visita Manu Leiva", medio: "Mística TV · PLR",
      descripcion: "Visita de Manuel Leiva a PLR, el programa de Mística TV." },
    { id: "OS-mEOZLl-4", inicio: 5921, titulo: "Comisión de Asuntos Cooperativos, Mutuales y ONG (22/07/2025)", medio: "Honorable Cámara de Diputados de la Nación",
      descripcion: "Reunión completa de la Comisión de Asuntos Cooperativos, Mutuales y de ONG de la Cámara de Diputados, del 22 de julio de 2025. El video se abre en el minuto 1:38:41." },
    { id: "e5WDrouQVm4", titulo: "Taller de Formación Dirigencial: segundo panel", medio: "Cooperar",
      descripcion: "Segundo panel del Taller de Formación Dirigencial organizado por Cooperar." },
    { id: "pY3f_lAR2DM", titulo: "Las mentiras del Vocero sobre las cooperativas de trabajo", medio: "Canal de Claudio Andrés De Luca",
      descripcion: "Manuel Leiva responde a lo que dijo el vocero sobre las cooperativas de trabajo." }
  ],

  /* Videos de TikTok a mostrar (hasta 8). Cada uno puede ser solo el link, o un bloque con foto y texto:
     { url: "https://www.tiktok.com/@manuleiva91/video/ID", foto: "img/tiktok/ID.jpg", titulo: "Texto corto" }
     Si la lista está vacía se muestra una tarjeta que lleva al perfil (o el embed oficial si mostrarPerfilTiktok es true). */
  tiktokVideos: [
    /* La foto solo se usa en celulares (tarjetas); en computadora se ve el reproductor de TikTok */
    { url: "https://www.tiktok.com/@manuleiva91/video/7689537806137429256", foto: "img/tiktok/7689537806137429256.jpg" },
    { url: "https://www.tiktok.com/@manuleiva91/video/7689537489941351698", foto: "img/tiktok/7689537489941351698.jpg" },
    { url: "https://www.tiktok.com/@manuleiva91/video/7689536131280440628", foto: "img/tiktok/7689536131280440628.jpg" },
    { url: "https://www.tiktok.com/@manuleiva91/video/7631280980610911509", foto: "img/tiktok/7631280980610911509.jpg" },
    "https://www.tiktok.com/@manuleiva91/video/7462116471871737093"
  ],
  mostrarPerfilTiktok: false, /* true = embed oficial del perfil (fondo blanco, no se puede estilizar) */
  tiktokModo: "tarjetas", /* "tarjetas" = portadas con el estilo de la web en todas las pantallas. Los videos salen solos de js/tiktok-auto.js */

  /* Newsletter (EnvíaloSimple): los datos salen del código de instalación del formulario:
     .../AdministratorID/205164/FormID/1/... El formulario usa el diseño de esta web
     y envía los datos a la lista de EnvíaloSimple. Si queda vacío, el botón abre un mail. */
  newsletterEnvialo: { administratorId: "205164", formId: "1" },

  /* ---------- Destacado del inicio ---------- */
  destacado: {
    etiqueta: "Conferencia",
    titulo: "Congreso Internacional de Cooperativas y Mutuales",
    detalle: "Estación Fluvial, Rosario · 25 de julio de 2026",
    foto: "img/eventos/cicm-escenario.jpg",
    alt: "Manuel Leiva hablando en el escenario del CICM en Rosario",
    url: "charlas/"
  },

  /* ---------- Blog ----------
     Cada entrada aparece en la portada (las 3 últimas) y en /blog/.
     categoria: "estudio" | "nota" | "opinion" | "exposicion" (arma los botones del selector en /blog/)
     tipo: "articulo" → texto completo en su propia página (url: "blog/mi-nota.html")
           "externa"  → nota publicada en otro medio (url: link a la nota; medio: nombre del diario)
     fecha: "AAAA-MM-DD" o "AAAA-MM" (para ordenar y para buscadores). fechaTexto: cómo se muestra. */
  blog: [
    {
      tipo: "externa", categoria: "nota", etiqueta: "Entrevista",
      titulo: "Manuel Leiva: «Se puede hacer tecnología de vanguardia desde Rosario»",
      resumen: "Entrevista en CORTA Rosario: el 60% de las empresas de la Región Centro ya explora la inteligencia artificial, pero solo el 9% la incorporó. La oportunidad de aplicar IA y automatización a la industria argentina para generar trabajo.",
      medio: "CORTA Rosario", fecha: "2026-12-17", fechaTexto: "17 de diciembre de 2026",
      foto: "img/eventos/corta-rosario-nota.jpg", alt: "Manuel Leiva sentado a una mesa en un jardín, durante la entrevista con CORTA Rosario", posicion: "35% 30%",
      url: "https://rosario.corta.com/rosario/manuel-leiva-se-puede-hacer-tecnologia-vanguardia-rosario-n28310"
    },
    {
      tipo: "externa", categoria: "nota", etiqueta: "Nota",
      titulo: "Expertos destacan los avances del cooperativismo en El Salvador",
      resumen: "Diario El Salvador recoge las voces de España, Argentina y República Dominicana en el Congreso Internacional Cooperativas del Futuro. Manuel habla del relevo generacional y de jóvenes que son dueños desde el inicio.",
      medio: "Diario El Salvador", fecha: "2026-12-11", fechaTexto: "11 de diciembre de 2026",
      foto: "img/eventos/diario-el-salvador-nota.jpg", alt: "Manuel Leiva junto a Ramón Díaz, de República Dominicana, y Ander Etxeberria, del Grupo Mondragón, con el volcán de San Salvador de fondo", posicion: "50% 35%",
      url: "https://diarioelsalvador.com/dedinero/expertos-destacan-los-avances-del-cooperativismo-en-el-salvador/886197"
    },
    {
      tipo: "externa", categoria: "nota", etiqueta: "Entrevista",
      titulo: "«Cooperar es mejor que competir», la premisa de Manuel Leiva para construir soberanía desde el cooperativismo",
      resumen: "Entrevista en Revista Vértices: soberanía tecnológica, una inteligencia artificial argentina, el valor que queda en el territorio y el balance de tres años al frente de FACTTIC.",
      medio: "Revista Vértices", fecha: "2026-11-21", fechaTexto: "21 de noviembre de 2026",
      foto: "img/eventos/taburete.jpg", alt: "Manuel Leiva habla con micrófono sentado en un taburete sobre un escenario", posicion: "50% 4%",
      url: "https://www.vertices.com.ar/d/contenidos/cooperar-es-mejor-que-competir-la-premisa-de-manuel-leiva-para-construir-soberania-de-1532/"
    },
    {
      tipo: "externa", categoria: "opinion", etiqueta: "Opinión",
      titulo: "El cooperativismo, un aliado que la acción climática no puede ignorar",
      resumen: "La ONU reconoció al modelo cooperativo como socio clave de la Agenda 2030. Cómo aporta el cooperativismo a la acción climática, con los ejemplos de TAU y Programa Espuma, en Rosario.",
      medio: "La Capital · FNGA", fecha: "2026-09-02", fechaTexto: "2 de septiembre de 2026",
      foto: "img/retrato.jpg", alt: "Retrato de Manuel Leiva", posicion: "50% 18%",
      url: "https://www.lacapital.com.ar/fnga/el-cooperativismo-un-aliado-que-la-accion-climatica-no-puede-ignorar-n10278797.html"
    },
    {
      tipo: "externa", categoria: "nota", etiqueta: "Entrevista",
      titulo: "El cooperativismo puede reconstruir la economía argentina",
      resumen: "Entrevista en COLSECOR Noticias: el cooperativismo como herramienta de respuesta rápida, el reclamo de condiciones iguales para las cooperativas de trabajo y la necesidad de una inteligencia artificial propia.",
      medio: "COLSECOR Noticias", fecha: "2025-09-17", fechaTexto: "17 de septiembre de 2025",
      foto: "img/colsecor-entrevista.jpg", alt: "Manuel Leiva sonriendo con la publicación de Redjar en las manos", posicion: "50% 30%",
      url: "https://www.colsecornoticias.com.ar/entrevistas/wwwcolsecorcomarcooperativismo-tecnologico-manuel-leiva-economia-argentina-n13814"
    },
    {
      tipo: "externa", categoria: "nota", etiqueta: "Entrevista",
      titulo: "Donde hay una necesidad, nace una cooperativa",
      resumen: "Entrevista antes del Día Internacional de las Cooperativas: por qué es clave dar visibilidad al aporte del sector y que los gobiernos diseñen políticas específicas para un actor productivo en crecimiento.",
      medio: "Redacción Rosario", fecha: "2025-07-07", fechaTexto: "7 de julio de 2025",
      foto: "img/escenario.jpg", alt: "Manuel Leiva con el micrófono en un escenario", posicion: "50% 30%",
      url: "https://redaccionrosario.com/2025/07/07/donde-hay-una-necesidad-nace-una-cooperativa/"
    },
    {
      tipo: "articulo", categoria: "exposicion", etiqueta: "Exposición",
      titulo: "La potencia de la tecnología y el impacto en la comunidad",
      resumen: "Cómo la tecnología cooperativa puede ayudar a las cooperativas y mutuales a tener más impacto en sus comunidades: proyectos solidarios, datos de FACTTIC y la idea de cooperar entre cooperativas.",
      fecha: "2025-06-26", fechaTexto: "26 de junio de 2025", lectura: "7 min de lectura",
      foto: "img/eventos/mundo-mejor.jpg", alt: "Panel de cooperativas en Santa Fe", posicion: "50% 40%",
      url: "blog/la-potencia-de-la-tecnologia-y-el-impacto-en-la-comunidad.html"
    },
    {
      tipo: "articulo", categoria: "estudio", etiqueta: "Estudio",
      titulo: "Potencialidades y desafíos del cooperativismo tecnológico",
      resumen: "Rotación de 3,7 % en las cooperativas de FACTTIC contra 21 % en el sector IT (2023), cooperativas tecnológicas que pasaron de 59 a 150 desde 2021 y tarifas entre 9 % y 17 % más bajas. Con datos de FACTTIC, CESSI e INAES.",
      fecha: "2024-06", fechaTexto: "Junio de 2024", lectura: "15 min de lectura",
      foto: "img/eventos/ica-panel.jpg", alt: "Manuel Leiva en el panel Digital and New Technologies de la Alianza Cooperativa Internacional", posicion: "30% 55%",
      url: "blog/potencialidades-y-desafios-del-cooperativismo-tecnologico.html"
    }
  ],

  /* ---------- Sección Redjar ----------
     Fuente: redjar.com.ar (misión, visión, servicios, valores, alianzas, dirección, +10 años, +150 proyectos)
     y datos propios (+50 asociados, desde 2015). Si se borra este bloque, la sección no se muestra. */
  redjar: {
    kicker: "La cooperativa donde pertenezco",
    titulo: "Asociado a Redjar",
    sitio: "https://www.redjar.com.ar", sitioTexto: "Conocé Redjar",
    intro: "Somos la Cooperativa de Trabajo Redjar Ltda. Creamos soluciones tecnológicas para acompañar a empresas y organizaciones en su modernización y su transformación digital, desde la consultoría hasta la implementación.",
    parrafos: [
      "Somos una cooperativa de más de 50 profesionales que valora el trabajo colaborativo y la tecnología como motor de cambio.",
      "Trabajamos como socios tecnológicos: optimizamos procesos con herramientas digitales, diseñamos soluciones a medida y acompañamos a cada cliente con equipos multidisciplinarios, experiencia comprobada y compromiso a largo plazo."
    ],
    foto: "img/equipo-redjar.jpg", alt: "El equipo de Redjar reunido frente a una casona en Rosario", posicion: "50% 40%",
    foto2: "img/encuentro-escalera.jpg", alt2: "Integrantes del equipo en un encuentro, en una escalera de mármol", posicion2: "50% 30%",
    cifras: [
      { n: 50, prefijo: "+", texto: "asociados y asociadas" },
      { n: 10, prefijo: "+", texto: "años de trayectoria" },
      { n: 150, prefijo: "+", texto: "proyectos desarrollados" }
    ],
    historia: [
      { anio: "2015", texto: "Redjar empieza su camino en Rosario como cooperativa de trabajo de tecnología." },
      { anio: "Mayo 2025", texto: "Es presentada como caso de éxito en el 1º Foro Internacional ASETT, en Mondragón." },
      { anio: "Julio 2026", texto: "Integra la comisión organizadora del Congreso Internacional de Cooperativas y Mutuales, en Rosario." },
      { anio: "Hoy", texto: "Más de 50 asociados y asociadas. Segunda cooperativa tecnológica del país." }
    ],
    servicios: [
      { t: "Consultoría tecnológica", d: "Asesoría para decidir estratégicamente, definir arquitecturas y evaluar herramientas." },
      { t: "Desarrollo de software", d: "Aplicaciones multiplataforma de alta calidad, más mantenimiento evolutivo y correctivo." },
      { t: "Soluciones con IA", d: "Automatización de tareas, análisis de datos e integración de IA en sistemas existentes." },
      { t: "Migración y actualización", d: "Modernización de datos y sistemas, con integración por APIs y automatización de procesos." },
      { t: "Infraestructura y soporte", d: "Redes, infraestructura y plataformas cloud (AWS, Azure y GCP) con foco en seguridad." },
      { t: "Diseño y prototipado", d: "Del análisis de necesidades al diseño de interfaces, prototipos y validación de usabilidad." }
    ],
    modalidades: ["Staff Augmentation", "Service Management", "Llave en mano"],
    /* Organizaciones con las que trabajamos en red. logo: ruta al SVG/PNG (se muestra translúcido); url: link opcional. */
    alianzas: [
      { nombre: "Polo Tecnológico Rosario", logo: "img/logos/aliados/polo-rosario.svg" },
      { nombre: "Polo IT", logo: "img/logos/aliados/polo-bsas.svg" },
      { nombre: "PATIO.COOP", logo: "img/logos/aliados/patio.svg" },
      { nombre: "FACTTIC", logo: "img/logos/aliados/facttic.svg", url: "https://www.facttic.org.ar" },
      { nombre: "Cooperar", logo: "img/logos/aliados/cooperar.svg", url: "https://www.cooperar.coop" }
    ],
    direccion: "Pellegrini 2446, Rosario, Santa Fe"
  },

  /* Foto que acompaña el adelanto de "Dónde hablo" en la portada (si se borra, la sección queda sin foto) */
  fotoCharlas: {
    foto: "img/eventos/rio-negro-selfie.jpg", alt: "Selfie de Manuel Leiva con micrófono, con más de cien estudiantes y docentes detrás, en Villa Regina, Río Negro",
    pie: "Villa Regina · Río Negro, 2026", posicion: "50% 70%"
  },

  /* ---------- Eventos ----------
     quien: "manuel"  → aparece en Agenda (si es futuro) o en "Dónde estuve" (si pasó y tiene foto)
            "facttic" → aparece solo en la fila "Presencia de FACTTIC"
            "ambos"   → aparece en los dos lugares
     proximo: true/false fuerza que vaya a la Agenda o no (útil si todavía no hay fecha).
     presencia: texto corto para la pastilla de "Presencia de FACTTIC" (opcional). */
  eventos: [
    {
      titulo: "Congreso Internacional de Cooperativas y Mutuales", lugar: "Rosario", tipo: "Congreso",
      fecha: "2026-07-25", fechaTexto: "25 de julio de 2026",
      tema: "Comisión Organizadora · moderador del panel «Incubando la cooperación»",
      foto: "img/eventos/cicm-escenario.jpg", alt: "Manuel Leiva hablando en el escenario del CICM en Rosario", posicion: "50% 35%",
      quien: "manuel"
    },
    {
      titulo: "Rosario Tech Week", lugar: "Rosario", tipo: "Exposición",
      fecha: "2026-10-22", fechaTexto: "22 de octubre de 2026",
      ciudad: "Rosario", region: "Santa Fe", pais: "AR", /* para el dato estructurado de Google (Event) */
      tema: "Open Office cooperativo y exposición sobre tecnología cooperativa",
      foto: "img/eventos/rosario-tech-week.jpg", alt: "Manuel Leiva exponiendo en el Open Office de Redjar durante la Rosario Tech Week, frente al público reunido en la oficina", posicion: "50% 40%",
      quien: "manuel", proximo: false
    },
    {
      titulo: "Foro Futuros · V Juegos Provinciales Tecnológicos", lugar: "Formosa", tipo: "Charla",
      fecha: "2026-11-21", fechaTexto: "21 de noviembre de 2026",
      ciudad: "Formosa", region: "Formosa", pais: "AR",
      tema: "«El futuro también se construye con IA» · Polo Científico, Tecnológico y de Innovación",
      foto: "img/eventos/formosa-foro-futuros.jpg", alt: "Manuel Leiva con micrófono, de pie entre el público, señala hacia el auditorio lleno de estudiantes en el Polo Científico de Formosa", posicion: "50% 45%",
      url: "https://www.eldestapeweb.com/informacion-general/robotica-inteligencia-artificial-drones-formosa-prepara-nueva-edicion-juegos-tecnologicos-provinciales-202611199301",
      quien: "manuel"
    },
    {
      titulo: "Cómo la IA puede potenciar la Cooperativa y Mutual Escolar", lugar: "Sunchales, Santa Fe", tipo: "Charla",
      fecha: "2026-11-24", fechaTexto: "24 de noviembre de 2026",
      ciudad: "Sunchales", region: "Santa Fe", pais: "AR",
      tema: "Casa Cooperativa de Sunchales · Para directivos y docentes · Fundación Grupo Sancor Seguros",
      foto: "img/eventos/sunchales-docentes.jpg", alt: "Selfie de Manuel Leiva con directivos y docentes al cierre de la charla en la Casa Cooperativa de Sunchales", posicion: "50% 35%",
      url: "https://www.instagram.com/fundacion.grupo.sancor.seguros/p/Df9oci6Jis-/",
      quien: "manuel"
    },
    {
      titulo: "Cierre del Coopathon Universitario", lugar: "Sunchales, Santa Fe", tipo: "Hackatón",
      fecha: "2026-11-12", fechaTexto: "12 de noviembre de 2026",
      ciudad: "Sunchales", region: "Santa Fe", pais: "AR",
      tema: "Streaming de premiación y cierre · Estudiantes universitarios con desafíos reales de cooperativas y mutuales · Fundación Grupo Sancor Seguros",
      foto: "img/eventos/coopathon-universitario.jpg", alt: "Manuel Leiva con auriculares y el pulgar arriba junto a la conductora y los organizadores en el streaming de cierre del Coopathon Universitario", posicion: "50% 40%",
      url: "https://www.youtube.com/watch?v=MYQBeq79xXs",
      quien: "manuel"
    },
    {
      titulo: "Cierre del Coopathon Educativo", lugar: "Streaming nacional", tipo: "Hackatón",
      fecha: "2026-09-23", fechaTexto: "23 de septiembre de 2026",
      tema: "Premiación de cooperativas y mutuales escolares de todo el país · 50 proyectos de primaria y secundaria en 5 regiones · Fundación Grupo Sancor Seguros, INAES y CALCME",
      foto: "img/eventos/coopathon-educativo.jpg", alt: "Manuel Leiva habla al micrófono en el streaming de cierre del Coopathon Educativo, rodeado de organizadores y docentes", posicion: "50% 35%",
      url: "https://www.youtube.com/watch?v=OAIZ7xSTdqw",
      quien: "manuel"
    },
    {
      titulo: "Semana Global del Emprendimiento", lugar: "Mendoza", tipo: "Panel",
      fecha: "2026-11-26", fechaTexto: "26 de noviembre de 2026",
      ciudad: "Mendoza", region: "Mendoza", pais: "AR",
      tema: "Panel «Herramientas para escalar» · Ministerio de Producción · Con referentes de emprendimiento de la Nación, Mendoza y Chile",
      foto: "img/eventos/mendoza-semana-emprendimiento.jpg", alt: "Manuel Leiva habla con micrófono en el panel «Herramientas para escalar» de la Semana Global del Emprendimiento en Mendoza", posicion: "50% 30%",
      quien: "manuel"
    },
    {
      titulo: "Foro de la Comunidad Informática", lugar: "Capital Federal", tipo: "Foro",
      fecha: "2026-11-28", fechaTexto: "28 de noviembre de 2026",
      ciudad: "Buenos Aires", region: "Ciudad Autónoma de Buenos Aires", pais: "AR",
      tema: "FOCO, el primer foro de la comunidad informática · Asociación Gremial de Computación y Trabajadores Informáticos · Reconocimiento a FACTTIC por su aporte",
      foto: "img/eventos/foco-comunidad-informatica.jpg", alt: "Manuel Leiva con integrantes de la comunidad informática y el diploma de reconocimiento a FACTTIC en el FOCO, en Buenos Aires", posicion: "50% 25%",
      quien: "manuel"
    },
    {
      titulo: "Congreso Internacional Cooperativas del Futuro", lugar: "San Salvador, El Salvador", tipo: "Conferencia",
      fecha: "2026-12-07", fechaFin: "2026-12-08", fechaTexto: "7 y 8 de diciembre de 2026",
      ciudad: "San Salvador", region: "San Salvador", pais: "SV",
      tema: "Taller «Comprar o construir: cómo contrata tecnología una cooperativa sin quedar cautiva del proveedor» (7/12) · Cápsula cooperativa «Cooperativas de jóvenes, no para jóvenes» en la plenaria (8/12)",
      foto: "img/eventos/el-salvador-cooperativas-futuro.jpg", alt: "A la izquierda, Manuel Leiva da la charla «Cooperativas de jóvenes, no para jóvenes»; a la derecha, foto grupal con participantes del Congreso Internacional Cooperativas del Futuro, en San Salvador",
      url: "https://diarioelsalvador.com/dedinero/expertos-destacan-los-avances-del-cooperativismo-en-el-salvador/886197",
      quien: "manuel"
    },
    {
      titulo: "4ª Jornada de Cooperativismo y Mutualismo Escolar", lugar: "Villa Regina, Río Negro", tipo: "Jornada",
      fecha: "2026-10-28", fechaFin: "2026-10-29", fechaTexto: "28 y 29 de octubre de 2026",
      tema: "Cooperativismo, tecnología e IA con más de 100 estudiantes · visitas a la UNRN y la UNCo",
      foto: "img/eventos/rio-negro-selfie.jpg", alt: "Selfie de Manuel Leiva con micrófono, con más de cien estudiantes y docentes detrás, en Villa Regina, Río Negro", posicion: "50% 30%",
      url: "https://www.instagram.com/p/DfLRztvm1fo/",
      quien: "manuel", proximo: false
    },
    {
      titulo: "Cuyo Tech Week", lugar: "Mendoza", tipo: "Conferencia",
      fecha: "2026-10-07", fechaTexto: "7 de octubre de 2026",
      tema: "Cooperar es mejor que competir",
      foto: "img/eventos/cuyo-tech-week.jpg", alt: "Manuel Leiva exponiendo en Cuyo Tech Week, Mendoza", posicion: "50% 25%",
      quien: "manuel"
    },
    {
      titulo: "Asamblea ACI", lugar: "Panamá", tipo: "Asamblea",
      fecha: "2026-09-12", fechaFin: "2026-09-19", fechaTexto: "septiembre 2026",
      foto: "img/eventos/aci-escenario.jpg", alt: "Manuel Leiva frente al escenario de la Alianza Cooperativa Internacional", posicion: "50% 35%",
      quien: "ambos", presencia: "ACI · Asamblea 2026, Panamá"
    },
    {
      titulo: "Vincular Inteligente 2026", lugar: "Rosario", tipo: "Conferencia",
      fecha: "2026-05-22", fechaTexto: "22 de mayo de 2026", tema: "IA y producción · Redjar",
      foto: "img/eventos/vincular.jpg", alt: "Manuel Leiva en Vincular Inteligente 2026", posicion: "50% 25%",
      quien: "manuel", proximo: false
    },
    {
      titulo: "Expoagro 2026", lugar: "San Nicolás", tipo: "Feria",
      fecha: "2026-03-10", fechaTexto: "10 de marzo de 2026",
      foto: "img/eventos/expoagro-2026.jpg", alt: "Manuel Leiva hablando con micrófono sobre un escenario bajo una carpa blanca, en Expoagro", posicion: "50% 55%",
      quien: "manuel", proximo: false
    },
    {
      titulo: "4º Encuentro de Juventudes Cooperativistas", lugar: "Venado Tuerto, Santa Fe", tipo: "Encuentro",
      fecha: "2026-09-04", fechaTexto: "4 de septiembre de 2026", tema: "Con 700 estudiantes secundarios",
      foto: "img/eventos/jovenes-venado-2026.jpg", alt: "Manuel Leiva con docentes y referentes frente a cientos de estudiantes en el 4º Encuentro de Juventudes Cooperativistas", posicion: "50% 40%",
      quien: "manuel", proximo: false
    },
    {
      titulo: "Encuentro de Jóvenes Cooperativistas 2025", lugar: "Venado Tuerto, Santa Fe", tipo: "Encuentro",
      fecha: "2025-11-20", fechaTexto: "20 de noviembre de 2025",
      foto: "img/eventos/jovenes-venado-2025.jpg", alt: "Manuel Leiva con estudiantes de remera roja en el Encuentro de Jóvenes Cooperativistas, en Venado Tuerto", posicion: "50% 40%",
      quien: "manuel", proximo: false
    },
    {
      titulo: "Seminario Nacional de Juventudes 2025", lugar: "Merlo, San Luis", tipo: "Seminario", tema: "ACA Jóvenes",
      fecha: "2025-10-09", fechaFin: "2025-10-11", fechaTexto: "9, 10 y 11 de octubre de 2025",
      foto: "img/eventos/aca-seminario-panel.jpg", alt: "Manuel Leiva en un panel con tres personas en el Seminario Nacional de Juventudes de ACA Jóvenes", posicion: "40% 50%",
      quien: "manuel", proximo: false
    },
    {
      titulo: "Congreso Internacional de Cooperativas y Mutuales", lugar: "Córdoba", tipo: "Congreso",
      fecha: "2025-08-11", fechaFin: "2025-08-12", fechaTexto: "11 y 12 de agosto de 2025",
      foto: "img/eventos/cicm-cordoba-2025.jpg", alt: "Manuel Leiva en una pantalla gigante durante el Congreso Internacional de Cooperativas y Mutuales, en Córdoba", posicion: "30% 50%",
      quien: "manuel", proximo: false
    },
    {
      titulo: "Las cooperativas construyen un mundo mejor", lugar: "Santa Fe", tipo: "Panel",
      fecha: "2025-06-26", fechaTexto: "26 de junio de 2025",
      foto: "img/eventos/mundo-mejor.jpg", alt: "Panel del congreso Las Cooperativas Construyen un Mundo Mejor",
      quien: "manuel", proximo: false
    },
    {
      titulo: "JOC 2026 · ASCOOP", lugar: "Cartagena, Colombia", tipo: "Conferencia",
      fecha: "2026-04-16", fechaFin: "2026-04-17", fechaTexto: "16 y 17 de abril de 2026", tema: "Cooperar, construir y fortalecer las redes cooperativas",
      foto: "img/eventos/joc-patio.jpg", alt: "Manuel Leiva presentando FACTTIC y PATIO en el escenario",
      quien: "manuel", proximo: false
    },
    {
      titulo: "1º Foro Internacional ASETT", lugar: "Mondragón", tipo: "Caso de éxito",
      fecha: "2025-05-27", fechaFin: "2025-05-30", fechaTexto: "27 al 30 de mayo de 2025", tema: "Redjar, caso de éxito mundial",
      foto: "img/eventos/asett-libro.jpg", alt: "Manuel Leiva con la publicación de Redjar en el foro ASETT",
      quien: "manuel", proximo: false
    },
    {
      titulo: "ICA Global Cooperative Conference", lugar: "Nueva Delhi, India", tipo: "Panel",
      fecha: "2024-11-25", fechaFin: "2024-11-30", fechaTexto: "noviembre 2024",
      tema: "Digital and New Technologies",
      foto: "img/eventos/ica-panel.jpg", alt: "Manuel Leiva en el panel Digital and New Technologies de la ICA", posicion: "50% 43%",
      quien: "ambos", presencia: "ACI · Conferencia mundial 2024, Nueva Delhi"
    },
    { titulo: "AgroTIC", quien: "facttic", fecha: null, presencia: "AgroTIC" },
    { titulo: "Congreso de Cooperativas Agropecuarias de Buenos Aires", quien: "facttic", fecha: null, presencia: "Cooperativas Agropecuarias de Buenos Aires" },
    { titulo: "ACA Jóvenes", quien: "facttic", fecha: null, presencia: "ACA Jóvenes" }
  ],

  /* ---------- Lo último: notas, videos y placas ----------
     tipo: "nota" | "video" | "placa". Las placas no llevan foto: llevan colores y titular. */
  contenidos: [
    {
      tipo: "nota", etiqueta: "Entrevista · Tecnología e IA",
      foto: "img/eventos/corta-rosario-nota.jpg", alt: "Manuel Leiva sentado a una mesa en un jardín, durante la entrevista con CORTA Rosario", posicion: "35% 30%",
      titulo: "«Se puede hacer tecnología de vanguardia desde Rosario»", detalle: "CORTA Rosario · 17 de diciembre de 2026", url: "https://rosario.corta.com/rosario/manuel-leiva-se-puede-hacer-tecnologia-vanguardia-rosario-n28310"
    },
    {
      tipo: "nota", etiqueta: "Nota · Cooperativismo",
      foto: "img/eventos/diario-el-salvador-nota.jpg", alt: "Manuel Leiva junto a Ramón Díaz, de República Dominicana, y Ander Etxeberria, del Grupo Mondragón, con el volcán de San Salvador de fondo", posicion: "50% 35%",
      titulo: "Expertos destacan los avances del cooperativismo en El Salvador", detalle: "Diario El Salvador · 11 de diciembre de 2026", url: "https://diarioelsalvador.com/dedinero/expertos-destacan-los-avances-del-cooperativismo-en-el-salvador/886197"
    },
    {
      tipo: "nota", etiqueta: "Entrevista · Soberanía tecnológica",
      foto: "img/eventos/taburete.jpg", alt: "Manuel Leiva habla con micrófono sentado en un taburete sobre un escenario", posicion: "50% 4%",
      titulo: "«Cooperar es mejor que competir»", detalle: "Revista Vértices · 21 de noviembre de 2026", url: "https://www.vertices.com.ar/d/contenidos/cooperar-es-mejor-que-competir-la-premisa-de-manuel-leiva-para-construir-soberania-de-1532/"
    },
    {
      tipo: "nota", etiqueta: "Nota · IA y trabajo",
      foto: "img/eventos/congreso-panel.jpg", alt: "Panel del Congreso Internacional de Cooperativas y Mutuales",
      titulo: "Podemos desarrollar una IA argentina", detalle: "Revista Acción · 24 de septiembre de 2026", url: "https://accion.coop/2026/09/24/pais/voces/podemos-desarrollar-una-ia-argentina/"
    },
    {
      tipo: "placa", etiqueta: "Placa · Instagram",
      fondo: "#88155D", titular: "Un <span style='color:#8FD3F4'>argentino</span> vuelve a presidir el cooperativismo mundial",
      titulo: "No es un logro individual: es el reconocimiento a un modelo",
      detalle: "Carrusel · septiembre 2026", url: "https://instagram.com/manuleiva91"
    },
    {
      tipo: "nota", etiqueta: "Nota · IA y trabajo",
      foto: "img/eventos/cicm-afiche.jpg", alt: "Manuel Leiva con el afiche del CICM",
      titulo: "La salida es asociativa", detalle: "El Eslabón · 25 de julio de 2026", url: "https://elesla.com/2026/07/25/la-salida-es-asociativa/"
    },
    {
      tipo: "nota", etiqueta: "Nota · Cooperativismo tecnológico",
      foto: "img/retrato.jpg", alt: "Retrato de Manuel Leiva", posicion: "50% 20%",
      titulo: "Cooperativismo tecnológico: el potencial argentino para ser potencia mundial", detalle: "La Capital · 4 de agosto de 2026", url: "https://www.lacapital.com.ar/la-capital/cooperativismo-tecnologico-el-potencial-argentino-ser-potencia-mundial-n10273022.html"
    },
    {
      tipo: "video", etiqueta: "Video",
      foto: "img/plenario-facttic.jpg", alt: "Plenario de FACTTIC en Rosario",
      titulo: "Plenario FACTTIC en Rosario", detalle: "Diciembre de 2023", url: "https://www.instagram.com/p/C1AVvBFOdQw/"
    },
    {
      tipo: "nota", etiqueta: "Nota · Economía social",
      foto: "img/eventos/congreso-pantallas.jpg", alt: "Manuel Leiva en las pantallas del Congreso Internacional de Cooperativas y Mutuales",
      titulo: "La potencia del sector asociativo en la vidriera: se celebra congreso internacional de cooperativas y mutuales", detalle: "El Ciudadano · 24 de julio de 2026", url: "https://elciudadanoweb.com/la-potencia-del-sector-asociativo-en-la-vidriera-se-celebra-congreso-internacional-de-cooperativas-y-mutuales/"
    },
    {
      tipo: "placa", etiqueta: "Placa · Dato",
      fondo: "#15111A", cifra: "312 a 1", bajada: "CEO frente al salario medio, S&P 500, 2025",
      titulo: "Del que más cobra al que menos", detalle: "Carrusel · Fuente: AFL-CIO", url: "https://instagram.com/manuleiva91"
    },
    {
      tipo: "video", etiqueta: "Video · Entrevista",
      foto: "img/escenario.jpg", alt: "Manuel Leiva con el micrófono en un escenario", posicion: "50% 30%",
      titulo: "“Los MEJORES programadores son ARGENTINOS”: LEIVA y las cooperativas tecnológicas", detalle: "La Capital Más · In Situ", url: "https://www.youtube.com/watch?v=LvAcQPlVugo"
    }
  ],

  /* Placas de diseño que se muestran en "En redes" mientras no cargues posts reales de Instagram */
  placasInstagram: [
    { fondo: "#1E0716", color: "#F6EEE8", aro: "rgba(232,69,44,.35)", html: "Un <span style='color:#8FD3F4'>argentino</span> vuelve a presidir el cooperativismo mundial" },
    { fondo: "#88155D", color: "#F6EEE8", aro: "rgba(246,238,232,.15)", cifra: "42", bajada: "cooperativas en FACTTIC" },
    { fondo: "#F6EEE8", color: "#15111A", aro: "rgba(176,40,120,.18)", cifra: "1%", colorCifra: "#88155D", bajada: "de rotación laboral, contra 21%" },
    { fondo: "#35124F", color: "#F6EEE8", aro: "rgba(232,69,44,.3)", html: "El futuro es <span style='color:#E8452C'>cooperativo</span>" },
    { fondo: "#15111A", color: "#F6EEE8", aro: "rgba(176,40,120,.3)", html: "Tecnología desde las personas para las personas" },
    { fondo: "#E8452C", color: "#15111A", aro: "rgba(136,21,93,.35)", html: "Cooperar es mejor que competir" }
  ]
};
