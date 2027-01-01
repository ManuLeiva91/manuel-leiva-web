/* =====================================================================
   TRADUCCIÓN AL INGLÉS del contenido de js/contenido.js
   Solo la cargan las páginas de /en/. Cada línea es  "texto en español": "texto en inglés".

   - El texto en español tiene que ser idéntico al de contenido.js (si lo cambiás allá, cambialo acá).
   - Lo que no esté en la lista se muestra en español: no se rompe nada.
   - Las fechas ("25 de julio de 2026") se traducen solas.
   - tools/generar-estatico.cjs avisa qué textos quedaron sin traducir.
   ===================================================================== */

/* Página en español → página en inglés (dentro de /en/). Al sumar un artículo traducido, agregarlo acá. */
window.RUTAS_EN = {
  "": "en/",
  "charlas/": "en/talks/",
  "videos/": "en/videos/",
  "blog/": "en/blog/",
  "herramientas/": "en/tools/",
  "sobre-mi/": "en/about/",
  "blog/la-potencia-de-la-tecnologia-y-el-impacto-en-la-comunidad.html": "en/blog/the-power-of-technology-and-its-impact-on-the-community.html",
  "blog/potencialidades-y-desafios-del-cooperativismo-tecnologico.html": "en/blog/potential-and-challenges-of-tech-cooperatives.html"
};

window.TEXTOS_EN = {

  /* ---------- Etiquetas y tipos ---------- */
  "Conferencia": "Conference",
  "Congreso": "Congress",
  "Exposición": "Presentation",
  "Charla": "Talk",
  "Hackatón": "Hackathon",
  "Panel": "Panel",
  "Foro": "Forum",
  "Jornada": "Workshop day",
  "Asamblea": "Assembly",
  "Feria": "Trade fair",
  "Encuentro": "Gathering",
  "Seminario": "Seminar",
  "Caso de éxito": "Success story",
  "Entrevista": "Interview",
  "Opinión": "Opinion",
  "Nota": "Article",
  "Estudio": "Study",
  "Video": "Video",
  "7 min de lectura": "7 min read",
  "15 min de lectura": "15 min read",
  "Entrevista · Tecnología e IA": "Interview · Technology and AI",
  "Entrevista · Soberanía tecnológica": "Interview · Technological sovereignty",
  "Nota · Cooperativismo": "Article · Cooperatives",
  "Nota · IA y trabajo": "Article · AI and work",
  "Nota · Cooperativismo tecnológico": "Article · Tech cooperatives",
  "Nota · Economía social": "Article · Social economy",
  "Placa · Instagram": "Post · Instagram",
  "Placa · Dato": "Post · Data",
  "Video · Entrevista": "Video · Interview",

  /* ---------- Se escriben igual en los dos idiomas (están para que el generador no avise) ---------- */
  "Staff Augmentation": "Staff Augmentation",
  "Service Management": "Service Management",
  "Villa Regina · Río Negro, 2026": "Villa Regina · Río Negro, 2026",
  "Rosario Tech Week": "Rosario Tech Week",
  "Cuyo Tech Week": "Cuyo Tech Week",
  "Vincular Inteligente 2026": "Vincular Inteligente 2026",
  "Expoagro 2026": "Expoagro 2026",
  "ICA Global Cooperative Conference": "ICA Global Cooperative Conference",
  "Digital and New Technologies": "Digital and New Technologies",
  "AgroTIC": "AgroTIC",
  "La Capital Más · In Situ": "La Capital Más · In Situ",

  /* ---------- Lugares ---------- */
  "Capital Federal": "Buenos Aires City",
  "Panamá": "Panama",
  "Nueva Delhi, India": "New Delhi, India",
  "Streaming nacional": "Nationwide livestream",
  "Ciudad Autónoma de Buenos Aires": "Autonomous City of Buenos Aires",

  /* ---------- Videos ---------- */
  "“Los MEJORES programadores son ARGENTINOS”: Leiva y las cooperativas tecnológicas": "“The BEST programmers are ARGENTINIAN”: Leiva and tech cooperatives",
  "Las cooperativas pueden ayudar a que la Argentina sea una potencia tecnológica si se prioriza la soberanía tecnológica y el desarrollo local. Pueden competir con empresas extranjeras en eficiencia y rapidez; el principal obstáculo, plantea Manuel, es la falta de planificación nacional y de decisión política.": "Cooperatives can help make Argentina a technology powerhouse if technological sovereignty and local development are prioritized. They can compete with foreign companies in efficiency and speed; the main obstacle, Manuel argues, is the lack of national planning and political will.",
  "«Se puede hacer tecnología de vanguardia desde Rosario»": "“Cutting-edge technology can be made in Rosario”",
  "Qué lugar ocupa Rosario en el mercado tecnológico, cómo cambió el trabajo de los programadores con la inteligencia artificial y por qué el 80% de las pymes argentinas todavía no usa IA. 16 de diciembre de 2026.": "Rosario's place in the technology market, how artificial intelligence changed programmers' work and why 80% of Argentina's small and medium-sized businesses still don't use AI. December 16, 2026.",
  "Premiación y cierre del Coopathon Universitario": "University Coopathon: awards and closing",
  "Streaming de cierre del Coopathon Universitario, la convocatoria nacional que conecta a estudiantes universitarios con desafíos reales de cooperativas y mutuales argentinas. 12 de noviembre de 2026.": "Closing livestream of the University Coopathon, the national program that connects university students with real challenges from Argentine cooperatives and mutuals. November 12, 2026.",
  "Premiación y cierre del Coopathon Educativo": "School Coopathon: awards and closing",
  "Streaming de premiación y cierre del Coopathon Educativo, el concurso de innovación abierta para cooperativas y mutuales escolares de primaria y secundaria de todo el país, impulsado por la Fundación Grupo Sancor Seguros, INAES y CALCME. 23 de septiembre de 2026.": "Awards and closing livestream of the School Coopathon, the open innovation contest for primary and secondary school cooperatives and mutuals across Argentina, promoted by Fundación Grupo Sancor Seguros, INAES and CALCME. September 23, 2026.",
  "Manuel Leiva, presidente de FACTTIC": "Manuel Leiva, president of FACTTIC",
  "Manuel Leiva, presentado como presidente de FACTTIC, la federación argentina de cooperativas de trabajo de tecnología, innovación y conocimiento.": "Manuel Leiva, introduced as president of FACTTIC, the Argentine federation of technology, innovation and knowledge worker cooperatives.",
  "Argentina puede ser potencia en tecnología": "Argentina can be a technology powerhouse",
  "Entrevista en el programa «Con Códigos» de RosarioPlus 98.9, con el eje puesto en que la Argentina puede ser potencia en tecnología.": "Interview on “Con Códigos”, a RosarioPlus 98.9 radio show, on how Argentina can be a technology powerhouse.",
  "Cruje el mercado laboral: una oportunidad para las cooperativas": "The labor market is creaking: an opportunity for cooperatives",
  "Fragmento del programa de Economía de El Ciudadano sobre el mercado laboral y el lugar de las cooperativas. El video arranca en el minuto 13:03.": "Excerpt from El Ciudadano's economics show on the labor market and the role of cooperatives. The video starts at 13:03.",
  "Minga: Manuel Leiva": "Minga: Manuel Leiva",
  "Charla con Manuel Leiva en «Minga», el programa de Radio Kermés.": "Conversation with Manuel Leiva on “Minga”, a Radio Kermés show.",
  "Nos visita Manu Leiva": "Manu Leiva pays us a visit",
  "Visita de Manuel Leiva a PLR, el programa de Mística TV.": "Manuel Leiva visits PLR, a Mística TV show.",
  "Comisión de Asuntos Cooperativos, Mutuales y ONG (22/07/2025)": "Committee on Cooperatives, Mutuals and NGOs (July 22, 2025)",
  "Honorable Cámara de Diputados de la Nación": "Argentine Chamber of Deputies",
  "Reunión completa de la Comisión de Asuntos Cooperativos, Mutuales y de ONG de la Cámara de Diputados, del 22 de julio de 2025. El video se abre en el minuto 1:38:41.": "Full meeting of the Chamber of Deputies' Committee on Cooperatives, Mutuals and NGOs, July 22, 2025. The video opens at 1:38:41.",
  "Taller de Formación Dirigencial: segundo panel": "Leadership Training Workshop: second panel",
  "Segundo panel del Taller de Formación Dirigencial organizado por Cooperar.": "Second panel of the Leadership Training Workshop organized by Cooperar.",
  "Las mentiras del Vocero sobre las cooperativas de trabajo": "The Spokesman's lies about worker cooperatives",
  "Canal de Claudio Andrés De Luca": "Claudio Andrés De Luca's channel",
  "Manuel Leiva responde a lo que dijo el vocero sobre las cooperativas de trabajo.": "Manuel Leiva responds to what the spokesman said about worker cooperatives.",

  /* ---------- Destacado ---------- */
  "Congreso Internacional de Cooperativas y Mutuales": "International Congress of Cooperatives and Mutuals",
  "Manuel Leiva hablando en el escenario del CICM en Rosario": "Manuel Leiva speaking on stage at the CICM congress in Rosario",

  /* ---------- Blog ---------- */
  "Manuel Leiva: «Se puede hacer tecnología de vanguardia desde Rosario»": "Manuel Leiva: “Cutting-edge technology can be made in Rosario”",
  "Entrevista en CORTA Rosario: el 60% de las empresas de la Región Centro ya explora la inteligencia artificial, pero solo el 9% la incorporó. La oportunidad de aplicar IA y automatización a la industria argentina para generar trabajo.": "Interview in CORTA Rosario: 60% of companies in Argentina's Central Region are already exploring artificial intelligence, but only 9% have adopted it. The opportunity to apply AI and automation to Argentine industry to create jobs.",
  "Manuel Leiva sentado a una mesa en un jardín, durante la entrevista con CORTA Rosario": "Manuel Leiva sitting at a table in a garden during the interview with CORTA Rosario",
  "Expertos destacan los avances del cooperativismo en El Salvador": "Experts highlight the progress of cooperatives in El Salvador",
  "Diario El Salvador recoge las voces de España, Argentina y República Dominicana en el Congreso Internacional Cooperativas del Futuro. Manuel habla del relevo generacional y de jóvenes que son dueños desde el inicio.": "Diario El Salvador gathers voices from Spain, Argentina and the Dominican Republic at the Cooperatives of the Future International Congress. Manuel talks about generational renewal and young people who are owners from the start.",
  "Manuel Leiva junto a Ramón Díaz, de República Dominicana, y Ander Etxeberria, del Grupo Mondragón, con el volcán de San Salvador de fondo": "Manuel Leiva with Ramón Díaz, from the Dominican Republic, and Ander Etxeberria, from the Mondragon Group, with the San Salvador volcano in the background",
  "«Cooperar es mejor que competir», la premisa de Manuel Leiva para construir soberanía desde el cooperativismo": "“Cooperation beats competition”: Manuel Leiva's premise for building sovereignty through cooperatives",
  "Entrevista en Revista Vértices: soberanía tecnológica, una inteligencia artificial argentina, el valor que queda en el territorio y el balance de tres años al frente de FACTTIC.": "Interview in Revista Vértices: technological sovereignty, an Argentine artificial intelligence, value that stays in local communities and a look back at three years leading FACTTIC.",
  "Manuel Leiva habla con micrófono sentado en un taburete sobre un escenario": "Manuel Leiva speaks into a microphone, sitting on a stool on stage",
  "El cooperativismo, un aliado que la acción climática no puede ignorar": "Cooperatives, an ally climate action cannot ignore",
  "La ONU reconoció al modelo cooperativo como socio clave de la Agenda 2030. Cómo aporta el cooperativismo a la acción climática, con los ejemplos de TAU y Programa Espuma, en Rosario.": "The UN recognized the cooperative model as a key partner of the 2030 Agenda. How cooperatives contribute to climate action, with the examples of TAU and Programa Espuma, in Rosario.",
  "Retrato de Manuel Leiva": "Portrait of Manuel Leiva",
  "El cooperativismo puede reconstruir la economía argentina": "Cooperatives can rebuild the Argentine economy",
  "Entrevista en COLSECOR Noticias: el cooperativismo como herramienta de respuesta rápida, el reclamo de condiciones iguales para las cooperativas de trabajo y la necesidad de una inteligencia artificial propia.": "Interview in COLSECOR Noticias: cooperatives as a rapid-response tool, the demand for equal conditions for worker cooperatives and the need for an artificial intelligence of our own.",
  "Manuel Leiva sonriendo con la publicación de Redjar en las manos": "Manuel Leiva smiling, holding the Redjar publication",
  "Donde hay una necesidad, nace una cooperativa": "Where there is a need, a cooperative is born",
  "Entrevista antes del Día Internacional de las Cooperativas: por qué es clave dar visibilidad al aporte del sector y que los gobiernos diseñen políticas específicas para un actor productivo en crecimiento.": "Interview ahead of the International Day of Cooperatives: why it is key to give visibility to the sector's contribution and for governments to design specific policies for a growing productive force.",
  "Manuel Leiva con el micrófono en un escenario": "Manuel Leiva with a microphone on stage",
  "La potencia de la tecnología y el impacto en la comunidad": "The power of technology and its impact on the community",
  "Cómo la tecnología cooperativa puede ayudar a las cooperativas y mutuales a tener más impacto en sus comunidades: proyectos solidarios, datos de FACTTIC y la idea de cooperar entre cooperativas.": "How cooperative technology can help cooperatives and mutuals have more impact on their communities: solidarity projects, FACTTIC data and the idea of cooperation among cooperatives.",
  "Panel de cooperativas en Santa Fe": "Panel of cooperatives in Santa Fe",
  "Potencialidades y desafíos del cooperativismo tecnológico": "Potential and challenges of tech cooperatives",
  "Rotación de 3,7 % en las cooperativas de FACTTIC contra 21 % en el sector IT (2023), cooperativas tecnológicas que pasaron de 59 a 150 desde 2021 y tarifas entre 9 % y 17 % más bajas. Con datos de FACTTIC, CESSI e INAES.": "3.7% turnover in FACTTIC cooperatives versus 21% in the IT sector (2023), tech cooperatives growing from 59 to 150 since 2021, and rates between 9% and 17% lower. With data from FACTTIC, CESSI and INAES.",
  "Manuel Leiva en el panel Digital and New Technologies de la Alianza Cooperativa Internacional": "Manuel Leiva on the Digital and New Technologies panel of the International Cooperative Alliance",

  /* ---------- Redjar ---------- */
  "La cooperativa donde pertenezco": "The cooperative I belong to",
  "Asociado a Redjar": "A member of Redjar",
  "Conocé Redjar": "Discover Redjar",
  "Somos la Cooperativa de Trabajo Redjar Ltda. Creamos soluciones tecnológicas para acompañar a empresas y organizaciones en su modernización y su transformación digital, desde la consultoría hasta la implementación.": "We are Cooperativa de Trabajo Redjar Ltda., a worker cooperative. We create technology solutions to support companies and organizations in their modernization and digital transformation, from consulting to implementation.",
  "Somos una cooperativa de más de 50 profesionales que valora el trabajo colaborativo y la tecnología como motor de cambio.": "We are a cooperative of more than 50 professionals who value collaborative work and technology as a driver of change.",
  "Trabajamos como socios tecnológicos: optimizamos procesos con herramientas digitales, diseñamos soluciones a medida y acompañamos a cada cliente con equipos multidisciplinarios, experiencia comprobada y compromiso a largo plazo.": "We work as technology partners: we optimize processes with digital tools, design custom solutions and support each client with multidisciplinary teams, proven experience and long-term commitment.",
  "El equipo de Redjar reunido frente a una casona en Rosario": "The Redjar team gathered in front of an old house in Rosario",
  "Integrantes del equipo en un encuentro, en una escalera de mármol": "Team members at a gathering, on a marble staircase",
  "asociados y asociadas": "members",
  "años de trayectoria": "years of experience",
  "proyectos desarrollados": "projects delivered",
  "Mayo 2025": "May 2025",
  "Julio 2026": "July 2026",
  "Hoy": "Today",
  "Redjar empieza su camino en Rosario como cooperativa de trabajo de tecnología.": "Redjar starts out in Rosario as a technology worker cooperative.",
  "Es presentada como caso de éxito en el 1º Foro Internacional ASETT, en Mondragón.": "It is presented as a success story at the 1st ASETT International Forum, in Mondragón, Spain.",
  "Integra la comisión organizadora del Congreso Internacional de Cooperativas y Mutuales, en Rosario.": "It joins the organizing committee of the International Congress of Cooperatives and Mutuals, in Rosario.",
  "Más de 50 asociados y asociadas. Segunda cooperativa tecnológica del país.": "More than 50 members. Argentina's second largest tech cooperative.",
  "Consultoría tecnológica": "Technology consulting",
  "Asesoría para decidir estratégicamente, definir arquitecturas y evaluar herramientas.": "Advice for making strategic decisions, defining architectures and evaluating tools.",
  "Desarrollo de software": "Software development",
  "Aplicaciones multiplataforma de alta calidad, más mantenimiento evolutivo y correctivo.": "High-quality cross-platform applications, plus ongoing improvements and corrective maintenance.",
  "Soluciones con IA": "AI solutions",
  "Automatización de tareas, análisis de datos e integración de IA en sistemas existentes.": "Task automation, data analysis and AI integration into existing systems.",
  "Migración y actualización": "Migration and upgrades",
  "Modernización de datos y sistemas, con integración por APIs y automatización de procesos.": "Data and systems modernization, with API integration and process automation.",
  "Infraestructura y soporte": "Infrastructure and support",
  "Redes, infraestructura y plataformas cloud (AWS, Azure y GCP) con foco en seguridad.": "Networks, infrastructure and cloud platforms (AWS, Azure and GCP) with a focus on security.",
  "Diseño y prototipado": "Design and prototyping",
  "Del análisis de necesidades al diseño de interfaces, prototipos y validación de usabilidad.": "From needs analysis to interface design, prototypes and usability testing.",
  "Llave en mano": "Turnkey projects",
  "Pellegrini 2446, Rosario, Santa Fe": "Pellegrini 2446, Rosario, Santa Fe, Argentina",

  /* ---------- Eventos ---------- */
  "Selfie de Manuel Leiva con micrófono, con más de cien estudiantes y docentes detrás, en Villa Regina, Río Negro": "Selfie of Manuel Leiva holding a microphone, with more than a hundred students and teachers behind him, in Villa Regina, Río Negro",
  "Comisión Organizadora · moderador del panel «Incubando la cooperación»": "Organizing Committee · moderator of the panel “Incubating cooperation”",
  "Open Office cooperativo y exposición sobre tecnología cooperativa": "Cooperative Open Office and presentation on cooperative technology",
  "Manuel Leiva exponiendo en el Open Office de Redjar durante la Rosario Tech Week, frente al público reunido en la oficina": "Manuel Leiva presenting at Redjar's Open Office during Rosario Tech Week, in front of the audience gathered at the office",
  "Foro Futuros · V Juegos Provinciales Tecnológicos": "Foro Futuros · 5th Provincial Technology Games",
  "«El futuro también se construye con IA» · Polo Científico, Tecnológico y de Innovación": "“The future is also built with AI” · Science, Technology and Innovation Hub",
  "Manuel Leiva con micrófono, de pie entre el público, señala hacia el auditorio lleno de estudiantes en el Polo Científico de Formosa": "Manuel Leiva with a microphone, standing among the audience, points towards the auditorium full of students at Formosa's Science Hub",
  "Cómo la IA puede potenciar la Cooperativa y Mutual Escolar": "How AI can empower school cooperatives and mutuals",
  "Casa Cooperativa de Sunchales · Para directivos y docentes · Fundación Grupo Sancor Seguros": "Casa Cooperativa de Sunchales · For school principals and teachers · Fundación Grupo Sancor Seguros",
  "Selfie de Manuel Leiva con directivos y docentes al cierre de la charla en la Casa Cooperativa de Sunchales": "Selfie of Manuel Leiva with school principals and teachers after the talk at Casa Cooperativa de Sunchales",
  "Cierre del Coopathon Universitario": "University Coopathon closing event",
  "Streaming de premiación y cierre · Estudiantes universitarios con desafíos reales de cooperativas y mutuales · Fundación Grupo Sancor Seguros": "Awards and closing livestream · University students taking on real challenges from cooperatives and mutuals · Fundación Grupo Sancor Seguros",
  "Manuel Leiva con auriculares y el pulgar arriba junto a la conductora y los organizadores en el streaming de cierre del Coopathon Universitario": "Manuel Leiva wearing headphones and giving a thumbs up, next to the host and the organizers, at the University Coopathon closing livestream",
  "Cierre del Coopathon Educativo": "School Coopathon closing event",
  "Premiación de cooperativas y mutuales escolares de todo el país · 50 proyectos de primaria y secundaria en 5 regiones · Fundación Grupo Sancor Seguros, INAES y CALCME": "Awards for school cooperatives and mutuals from all over Argentina · 50 primary and secondary school projects in 5 regions · Fundación Grupo Sancor Seguros, INAES and CALCME",
  "Manuel Leiva habla al micrófono en el streaming de cierre del Coopathon Educativo, rodeado de organizadores y docentes": "Manuel Leiva speaks into the microphone at the School Coopathon closing livestream, surrounded by organizers and teachers",
  "Semana Global del Emprendimiento": "Global Entrepreneurship Week",
  "Panel «Herramientas para escalar» · Ministerio de Producción · Con referentes de emprendimiento de la Nación, Mendoza y Chile": "Panel “Tools for scaling up” · Ministry of Production · With entrepreneurship leaders from Argentina's national government, Mendoza and Chile",
  "Manuel Leiva habla con micrófono en el panel «Herramientas para escalar» de la Semana Global del Emprendimiento en Mendoza": "Manuel Leiva speaks into a microphone on the “Tools for scaling up” panel at Global Entrepreneurship Week in Mendoza",
  "Foro de la Comunidad Informática": "IT Community Forum (FOCO)",
  "FOCO, el primer foro de la comunidad informática · Asociación Gremial de Computación y Trabajadores Informáticos · Reconocimiento a FACTTIC por su aporte": "FOCO, the first IT community forum · Asociación Gremial de Computación and IT workers · Recognition to FACTTIC for its contribution",
  "Manuel Leiva con integrantes de la comunidad informática y el diploma de reconocimiento a FACTTIC en el FOCO, en Buenos Aires": "Manuel Leiva with members of the IT community and the certificate recognizing FACTTIC at FOCO, in Buenos Aires",
  "Congreso Internacional Cooperativas del Futuro": "Cooperatives of the Future International Congress",
  "Taller «Comprar o construir: cómo contrata tecnología una cooperativa sin quedar cautiva del proveedor» (7/12) · Cápsula cooperativa «Cooperativas de jóvenes, no para jóvenes» en la plenaria (8/12)": "Workshop “Buy or build: how a cooperative can hire technology without being locked in to the vendor” (Dec 7) · Short talk “Cooperatives of young people, not for young people” at the plenary (Dec 8)",
  "A la izquierda, Manuel Leiva da la charla «Cooperativas de jóvenes, no para jóvenes»; a la derecha, foto grupal con participantes del Congreso Internacional Cooperativas del Futuro, en San Salvador": "On the left, Manuel Leiva gives the talk “Cooperatives of young people, not for young people”; on the right, group photo with participants of the Cooperatives of the Future International Congress, in San Salvador",
  "4ª Jornada de Cooperativismo y Mutualismo Escolar": "4th School Cooperatives and Mutuals Day",
  "Cooperativismo, tecnología e IA con más de 100 estudiantes · visitas a la UNRN y la UNCo": "Cooperatives, technology and AI with more than 100 students · visits to the UNRN and UNCo universities",
  "Cooperar es mejor que competir": "Cooperation beats competition",
  "Manuel Leiva exponiendo en Cuyo Tech Week, Mendoza": "Manuel Leiva presenting at Cuyo Tech Week, Mendoza",
  "Asamblea ACI": "ICA Assembly",
  "Manuel Leiva frente al escenario de la Alianza Cooperativa Internacional": "Manuel Leiva in front of the International Cooperative Alliance stage",
  "ACI · Asamblea 2026, Panamá": "ICA · 2026 Assembly, Panama",
  "IA y producción · Redjar": "AI and production · Redjar",
  "Manuel Leiva en Vincular Inteligente 2026": "Manuel Leiva at Vincular Inteligente 2026",
  "Manuel Leiva hablando con micrófono sobre un escenario bajo una carpa blanca, en Expoagro": "Manuel Leiva speaking into a microphone on a stage under a white tent, at Expoagro",
  "4º Encuentro de Juventudes Cooperativistas": "4th Cooperative Youth Gathering",
  "Con 700 estudiantes secundarios": "With 700 high school students",
  "Manuel Leiva con docentes y referentes frente a cientos de estudiantes en el 4º Encuentro de Juventudes Cooperativistas": "Manuel Leiva with teachers and leaders in front of hundreds of students at the 4th Cooperative Youth Gathering",
  "Encuentro de Jóvenes Cooperativistas 2025": "2025 Young Cooperators Gathering",
  "Manuel Leiva con estudiantes de remera roja en el Encuentro de Jóvenes Cooperativistas, en Venado Tuerto": "Manuel Leiva with students in red T-shirts at the Young Cooperators Gathering, in Venado Tuerto",
  "Seminario Nacional de Juventudes 2025": "2025 National Youth Seminar",
  "ACA Jóvenes": "ACA Jóvenes",
  "Manuel Leiva en un panel con tres personas en el Seminario Nacional de Juventudes de ACA Jóvenes": "Manuel Leiva on a panel with three people at the ACA Jóvenes National Youth Seminar",
  "Manuel Leiva en una pantalla gigante durante el Congreso Internacional de Cooperativas y Mutuales, en Córdoba": "Manuel Leiva on a giant screen during the International Congress of Cooperatives and Mutuals, in Córdoba",
  "Las cooperativas construyen un mundo mejor": "Cooperatives build a better world",
  "Panel del congreso Las Cooperativas Construyen un Mundo Mejor": "Panel at the Cooperatives Build a Better World congress",
  "Cooperar, construir y fortalecer las redes cooperativas": "Cooperating, building and strengthening cooperative networks",
  "Manuel Leiva presentando FACTTIC y PATIO en el escenario": "Manuel Leiva presenting FACTTIC and PATIO on stage",
  "1º Foro Internacional ASETT": "1st ASETT International Forum",
  "Mondragón": "Mondragón, Spain",
  "Redjar, caso de éxito mundial": "Redjar, a global success story",
  "Manuel Leiva con la publicación de Redjar en el foro ASETT": "Manuel Leiva with the Redjar publication at the ASETT forum",
  "Manuel Leiva en el panel Digital and New Technologies de la ICA": "Manuel Leiva on the ICA's Digital and New Technologies panel",
  "ACI · Conferencia mundial 2024, Nueva Delhi": "ICA · 2024 Global Conference, New Delhi",
  "Congreso de Cooperativas Agropecuarias de Buenos Aires": "Buenos Aires Agricultural Cooperatives Congress",
  "Cooperativas Agropecuarias de Buenos Aires": "Buenos Aires Agricultural Cooperatives",

  /* ---------- Lo último ---------- */
  "«Cooperar es mejor que competir»": "“Cooperation beats competition”",
  "Panel del Congreso Internacional de Cooperativas y Mutuales": "Panel at the International Congress of Cooperatives and Mutuals",
  "Podemos desarrollar una IA argentina": "We can develop an Argentine AI",
  "Un <span style='color:#8FD3F4'>argentino</span> vuelve a presidir el cooperativismo mundial": "An <span style='color:#8FD3F4'>Argentinian</span> once again leads the world's cooperative movement",
  "No es un logro individual: es el reconocimiento a un modelo": "It's not an individual achievement: it's recognition of a model",
  "Carrusel · septiembre 2026": "Carousel · September 2026",
  "Manuel Leiva con el afiche del CICM": "Manuel Leiva with the CICM congress poster",
  "La salida es asociativa": "The way out is together",
  "Cooperativismo tecnológico: el potencial argentino para ser potencia mundial": "Tech cooperatives: Argentina's potential to be a world power",
  "Plenario de FACTTIC en Rosario": "FACTTIC plenary in Rosario",
  "Plenario FACTTIC en Rosario": "FACTTIC plenary in Rosario",
  "Manuel Leiva en las pantallas del Congreso Internacional de Cooperativas y Mutuales": "Manuel Leiva on the screens of the International Congress of Cooperatives and Mutuals",
  "La potencia del sector asociativo en la vidriera: se celebra congreso internacional de cooperativas y mutuales": "The strength of the cooperative sector on display: international congress of cooperatives and mutuals takes place",
  "312 a 1": "312 to 1",
  "CEO frente al salario medio, S&P 500, 2025": "CEO pay vs. average worker pay, S&P 500, 2025",
  "Del que más cobra al que menos": "From the highest paid to the lowest",
  "Carrusel · Fuente: AFL-CIO": "Carousel · Source: AFL-CIO",
  "“Los MEJORES programadores son ARGENTINOS”: LEIVA y las cooperativas tecnológicas": "“The BEST programmers are ARGENTINIAN”: LEIVA and tech cooperatives",

  /* ---------- Placas de respaldo de Instagram ---------- */
  "cooperativas en FACTTIC": "cooperatives in FACTTIC",
  "de rotación laboral, contra 21%": "employee turnover, versus 21%",
  "El futuro es <span style='color:#E8452C'>cooperativo</span>": "The future is <span style='color:#E8452C'>cooperative</span>",
  "Tecnología desde las personas para las personas": "Technology by people, for people"
};

/* ---------- Aplica la traducción sobre window.CONTENIDO (no hace falta tocar nada de acá para abajo) ---------- */
(function () {
  'use strict';
  var T = window.TEXTOS_EN, MES = {};
  'enero January febrero February marzo March abril April mayo May junio June julio July agosto August septiembre September octubre October noviembre November diciembre December'
    .split(' ').forEach(function (m, i, a) { if (i % 2 === 0) MES[m] = a[i + 1]; });
  var M = '(' + Object.keys(MES).join('|') + ')';
  /* "7 y 8 de diciembre de 2026" → "December 7–8, 2026"; "septiembre 2026" → "September 2026" */
  var conDia = new RegExp('(\\d{1,2})(?:(?:, \\d{1,2})* (?:y|al) (\\d{1,2}))? de ' + M + ' de (\\d{4})', 'gi');
  var sinDia = new RegExp('\\b' + M + '(?: de)? (\\d{4})', 'gi');
  function fechas(s) {
    return s.replace(conDia, function (t, d1, d2, m, a) { return MES[m.toLowerCase()] + ' ' + d1 + (d2 ? '–' + d2 : '') + ', ' + a; })
      .replace(sinDia, function (t, m, a) { return MES[m.toLowerCase()] + ' ' + a; });
  }
  /* Campos que no son texto para leer, y campos que suelen ser nombres propios (no se avisan si faltan) */
  var NO = /^(id|url|foto2?|logo|posicion2?|fecha|fechaFin|quien|categoria|tipo|pais|sitio|email|instagram|tiktok|linkedin|facttic|instagramFeedUrl|tiktokModo|administratorId|formId|fondo|color|colorCifra|aro|entradas|moneda|prefijo|entradaUrl)$/;
  var NOMBRES = /^(medio|lugar|nombre|ciudad|region|anio|cifra|fechaTexto)$/;
  var faltan = window.SIN_TRADUCIR = [];
  function recorrer(o, enEventos) {
    Object.keys(o).forEach(function (k) {
      var v = o[k];
      if (k === 'tiktokVideos' || k === 'instagramPosts') return;
      if (v && typeof v === 'object') { recorrer(v, enEventos || k === 'eventos'); return; }
      if (typeof v !== 'string' || !v) return;
      /* "tipo" es un texto visible solo en los eventos; en el resto es una marca interna ("nota", "video"...) */
      if (NO.test(k) && !(k === 'tipo' && enEventos)) return;
      if (Object.prototype.hasOwnProperty.call(T, v)) { o[k] = T[v]; return; }
      o[k] = fechas(v);
      if (o[k] === v && !NOMBRES.test(k) && /[a-záéíóúñ]{3}/.test(v)) faltan.push(k + ': ' + v);
    });
  }
  if (window.CONTENIDO) recorrer(window.CONTENIDO, false);
})();
