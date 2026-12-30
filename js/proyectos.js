/* ==========================================================================
   PROYECTOS DE DIANA
   --------------------------------------------------------------------------
   Esta lista alimenta la grilla de Proyectos y la página propia de cada uno
   (proyectos/ID.html y en/proyectos/ID.html). Para agregar un proyecto se
   copia un bloque, se cambian sus datos y se ejecuta:
       node herramientas/generar.mjs

   Campos
     id         nombre de su página, sin espacios ni tildes
     categoria  branding | editorial | ilustracion | fotografia | montajes
     titulo     texto, o { es, en } si cambia según el idioma
     resumen    una frase para la grilla y para compartir el enlace
     texto      párrafos para la página del proyecto
     hice       disciplinas (las pastillas de la barra lateral)
     enlaces    opcional: [texto o { es, en }, dirección]
     behance    opcional: { url, texto } de su galería, para ver las piezas en
                detalle. Sin él, el botón lleva al portafolio en Behance
     filas      galería: cada [ ] interno es una fila de imágenes. Un { es, en }
                entre dos filas es un texto; con titulo: true, un título de sección.
                El orden es el de Behance: primero la galería propia del
                proyecto y luego las láminas de "Portafolio gráfico"

   foto(ruta, ancho, alto, descripción, descripción en inglés): la ruta parte de
   images/ y las medidas reales evitan que la página salte mientras carga.
   La primera foto de la galería es también la portada en la grilla.
   ========================================================================== */

const foto = (ruta, ancho, alto, es, en) => ({ ruta, src: `images/${ruta}.jpg`, ancho, alto, alt: es, altEn: en });
const video = (ruta, ancho, alto, es, en, poster) => ({ ruta, src: `videos/${ruta}.mp4`, ancho, alto, alt: es, altEn: en, poster: `images/${poster}.jpg`, esVideo: true });

/* Las páginas usan versiones livianas (WebP) de cada foto, en images/web/:
   una por cada ancho, y el navegador baja solo la que necesita.
   Las crea herramientas/imagenes.mjs a partir de los JPG de images/ */
const anchosWeb = (ancho) => [...[480, 900].filter((w) => w < ancho), Math.min(ancho, 1280)];

/* Etiqueta <img> de una foto. "raiz" es el camino hasta la carpeta principal y
   "sizes" le dice al navegador cuánto espacio va a ocupar */
function etiquetaFoto(f, { raiz = "", idioma = "es", sizes = "100vw", extra = "" } = {}) {
  const archivo = (w) => `${raiz}images/web/${f.ruta}-${w}.webp`;
  const anchos = anchosWeb(f.ancho);
  return `<img src="${archivo(anchos.at(-1))}" srcset="${anchos.map((w) => `${archivo(w)} ${w}w`).join(", ")}" sizes="${sizes}" width="${f.ancho}" height="${f.alto}" alt="${(idioma === "en" ? f.altEn : f.alt).replace(/"/g, "&quot;")}" ${extra}>`;
}

/* Tarjeta de un proyecto: en la grilla de Proyectos y en las páginas de servicios.
   "esperar" deja su foto para cuando la persona baje */
function tarjetaProyecto(p, esperar = true) {
  const portada = p.filas.find(Array.isArray)[0]; // la primera fila de fotos, sin contar los textos
  const categoria = CATEGORIAS.find((x) => x.id === p.categoria);
  return `
      <a class="obra" href="${BASE}proyectos/${p.id}.html">
        <div class="obra__imagen">${etiquetaFoto(portada, { raiz: RAIZ, idioma: Idioma.actual, sizes: "(max-width: 640px) 100vw, (max-width: 980px) 50vw, 36vw", extra: esperar ? 'loading="lazy"' : "" })}</div>
        <small>${Idioma.t(categoria)}</small>
        <h3>${Idioma.t(p.titulo)}</h3>
        <p>${Idioma.t(p.resumen)}</p>
      </a>`;
}

const PROYECTOS = [

  /* ---------- PLANTILLA: copiar, quitar las marcas de comentario y completar ----------
  {
    id: "mi-proyecto",
    categoria: "branding",
    titulo: "Mi proyecto",
    resumen: { es: "Una frase.", en: "One sentence." },
    texto: { es: ["Primer párrafo."], en: ["First paragraph."] },
    hice: { es: ["Logo"], en: ["Logo"] },
    filas: [
      [foto("mi-proyecto/portada", 1200, 1200, "Descripción de la imagen", "Image description")],
    ],
  },
  ------------------------------------------------------------------------------------- */

  /* --------------------------- DESTACADOS ---------------------------
     Van primero en la grilla, en el mismo orden de las carpetas de Inicio */
  {
    id: "fundacion-rafael-pombo",
    categoria: "branding",
    servicio: "redes-sociales",
    titulo: "Fundación Rafael Pombo",
    resumen: { es: "Piezas para redes, eventos y Feria del Libro de la fundación dedicada a la obra de Rafael Pombo.", en: "Social media, event and Book Fair pieces for the foundation devoted to Rafael Pombo's work." },
    texto: {
      es: ["La Fundación Rafael Pombo busca motivar la lectura y el aprendizaje en los niños.", "Participé en la creación y edición de contenido diverso: videos, ilustraciones y fotografías. Diagramé la revista mensual «Panteón Literario», desarrollé piezas gráficas y creé contenido para redes sociales.", "También cubrí eventos, asistí en talleres pedagógicos para niños, redacté artículos y modelé en 3D. Creé el material gráfico de la fundación para la Feria del Libro en Corferias.", "Hice completo el video «Taller de formación ONG CEDAL» (2024): dirección, grabación, ilustración, diagramación, edición y publicación."],
      en: ["The Rafael Pombo Foundation encourages children to read and learn.", "I took part in creating and editing all kinds of content: videos, illustrations and photographs. I laid out the monthly magazine “Panteón Literario”, designed graphic pieces and created social media content.", "I also covered events, assisted in children's workshops, wrote articles and modelled in 3D. I created the foundation's graphic material for the Bogotá Book Fair.", "I made the whole “Taller de formación ONG CEDAL” video (2024): direction, filming, illustration, layout, editing and publishing."],
    },
    hice: { es: ["Contenido para redes", "Diagramación", "Ilustración", "Modelado 3D", "Video"], en: ["Social content", "Layout", "Illustration", "3D modelling", "Video"] },
    enlaces: [[{ es: "Ver el video en YouTube", en: "Watch the video on YouTube" }, "https://www.youtube.com/watch?v=GIG-vQBO2gA"], ["Instagram @frafaelpombo", "https://www.instagram.com/frafaelpombo/?hl=es-la"]],
    filas: [
      [foto("rafael-pombo/experiencia-ecologica", 840, 840, "Experiencia Ecológica en la Filbo", "Ecological Experience at the Bogotá Book Fair"), foto("rafael-pombo/celebracion-halloween", 540, 540, "Celebración de Halloween", "Halloween celebration")],
      [foto("rafael-pombo/chiribiquete", 540, 540, "Parque Nacional Natural Serranía de Chiribiquete", "Serranía de Chiribiquete National Natural Park"), foto("rafael-pombo/pombo-dinosaurio", 540, 540, "Rafael Pombo con disfraz de dinosaurio", "Rafael Pombo in a dinosaur costume")],
      [foto("rafael-pombo/pombo-metaverso", 540, 540, "Pombo en el Metaverso", "Pombo in the Metaverse"), foto("rafael-pombo/colombia-magica", 990, 1530, "Colombia mágica con Pombo", "Magical Colombia with Pombo"), foto("rafael-pombo/pombo-jurasico", 555, 857, "Pombo jurásico", "Jurassic Pombo")],
      [foto("rafael-pombo/metaverso-filbo", 1120, 1120, "Pombo en el Metaverso, pieza para FILBo 2024", "Pombo in the Metaverse, piece for the 2024 Bogotá Book Fair"), foto("rafael-pombo/tren-de-la-sabana", 432, 432, "Visita con Pombo: el Tren de la Sabana", "A visit with Pombo: the Tren de la Sabana")],
      [foto("rafael-pombo/viajes-al-universo", 540, 540, "Taller Viajes al universo en un cohete", "Workshop: rocket trips to the universe"), foto("rafael-pombo/arcoiris-de-emociones", 540, 540, "Taller Arcoíris de emociones", "Workshop: rainbow of emotions")],
      [foto("rafael-pombo/termometro-emocional", 540, 540, "Taller Termómetro emocional", "Workshop: emotional thermometer"), foto("rafael-pombo/botones", 1552, 1203, "Botones con los personajes", "Badges with the characters")],
      [foto("rafael-pombo/que-es-el-metaverso", 840, 840, "¿Qué es el Metaverso?", "What is the Metaverse?"), foto("rafael-pombo/literatura-en-familia", 840, 840, "Literatura en familia con Pombo en el Metaverso", "Family literature with Pombo in the Metaverse")],
    ],
  },
  {
    id: "caricatura-de-opinion",
    categoria: "ilustracion",
    titulo: { es: "Caricatura de opinión", en: "Editorial cartoons" },
    resumen: { es: "Humor gráfico sobre la realidad colombiana, publicado en Caricaturas del lector de El Espectador.", en: "Graphic humour about Colombian current affairs, published in El Espectador's readers' cartoons section." },
    texto: {
      es: ["Estas caricaturas usan el arte para hacer crítica sobre temas que a muchas personas les cuesta comprender.", "Van firmadas como Nana Carvajal. Dos de ellas fueron publicadas en la sección Caricaturas del lector de El Espectador, el 25 de diciembre de 2019 y el 18 de julio de 2021."],
      en: ["These cartoons use art to comment critically on issues that many people find hard to grasp.", "They are signed as Nana Carvajal. Two of them were published in El Espectador's readers' cartoons section, on 25 December 2019 and 18 July 2021."],
    },
    hice: { es: ["Caricatura", "Humor gráfico", "Ilustración"], en: ["Cartoon", "Graphic humour", "Illustration"] },
    enlaces: [
      ["El Espectador, 2021", "https://www.elespectador.com/opinion/lectores/caricaturas-del-lector/victimas-de-violencia-sexual-por-nana-carvajal/"],
      ["El Espectador, 2019", "https://www.elespectador.com/opinion/lectores/caricaturas-del-lector/diana-carvajal-garcia-cartoon-897081/"],
    ],
    behance: { url: "https://www.behance.net/gallery/111885281/Cartoon" },
    filas: [
      [foto("caricatura/colombia-con-p-de-paro", 960, 1320, "Caricatura: Colombia con P de paro", "Cartoon: Colombia with S for strike"), foto("caricatura/no-mas-violencia", 990, 720, "Caricatura: No más violencia, terror ni fanatismo", "Cartoon: No more violence, terror or fanaticism")],
      [foto("caricatura/alfredo-molano", 990, 1530, "Caricatura homenaje a Alfredo Molano", "Cartoon in tribute to Alfredo Molano"), foto("caricatura/muerte-en-combate", 720, 990, "Caricatura: Muerte en combate", "Cartoon: Death in combat")],
      [foto("caricatura/no-luches-mas", 945, 945, "Ilustración: No luches más por esa persona", "Illustration: Stop fighting for that person"), foto("caricatura/vineta", 1134, 1134, "Viñeta en blanco y negro", "Black and white panel")],
      [foto("caricatura/pueblo-masacrado", 756, 756, "Caricatura: Colombia con P de pueblo masacrado", "Cartoon about the massacre of the Colombian people"), foto("caricatura/victimas-de-violencia", 945, 945, "Caricatura sobre víctimas de violencia sexual", "Cartoon about victims of sexual violence")],
      [foto("caricatura/impreso-el-espectador", 480, 640, "Caricatura impresa en el periódico", "Cartoon printed in the newspaper"), foto("caricatura/setenta-mil-millones", 1512, 1512, "Caricatura: ¿Dónde están los 70 mil millones?", "Cartoon: Where are the 70 billion pesos?")],
    ],
  },
  {
    id: "diagramacion",
    categoria: "editorial",
    titulo: { es: "Diagramación", en: "Layout design" },
    resumen: { es: "Afiches, campañas, portadas y piezas gráficas, personales y profesionales.", en: "Posters, campaigns, covers and graphic pieces, both personal and professional." },
    texto: {
      es: ["Cada marca y cada trabajo piden una diagramación distinta. Esta selección muestra las opciones que puedo ofrecer como diseñadora.", "Reúne piezas personales, académicas y profesionales: afiches, campañas, portadas e invitaciones."],
      en: ["Every brand and every job calls for a different layout. This selection shows the options I can offer as a designer.", "It brings together personal, student and professional pieces: posters, campaigns, covers and invitations."],
    },
    hice: { es: ["Diagramación", "Afiche", "Campañas", "Portadas"], en: ["Layout", "Poster", "Campaigns", "Covers"] },
    behance: { url: "https://www.behance.net/gallery/108153945/Diagramacion" },
    filas: [
      [foto("diagramacion/bodoni-letras", 1600, 1048, "Composición con letras Bodoni en rojo y negro", "Composition with Bodoni letters in red and black"), foto("diagramacion/bodoni-historia", 1600, 1048, "Página sobre la historia de la tipografía Bodoni", "Page about the history of the Bodoni typeface")],
      { es: "Diagramación inspirada en la historia y la evolución de la tipografía Bodoni. Clase de Tipografía.", en: "Layout inspired by the history and evolution of the Bodoni typeface. Typography class." },
      [foto("diagramacion/oceana", 1036, 1446, "Afiche Océanos, mares despejados, para Oceana", "Oceans, clear seas poster, for Oceana")],
      { es: "Afiche para la clase de Fotografía, con el ejemplo de la fundación Oceana, dedicada a proteger y restaurar los océanos.", en: "Poster for a photography class, based on Oceana, the foundation that protects and restores the oceans." },
      [foto("diagramacion/redimi2-horizontal", 1280, 909, "Pieza horizontal del concierto de Redimi2", "Horizontal piece for the Redimi2 concert"), foto("diagramacion/redimi2-afiche", 910, 1280, "Afiche del concierto de Redimi2", "Redimi2 concert poster")],
      { es: "Piezas para un concierto de Redimi2. Clase de Diagramación.", en: "Pieces for a Redimi2 concert. Layout class." },
      [foto("diagramacion/educacion-transforma", 792, 1224, "Afiche La Educación Transforma y Desarrolla", "Education Transforms and Develops poster")],
      { es: "Composición para el concurso internacional Caracol de Plata.", en: "Composition for the international Caracol de Plata contest." },
      [foto("diagramacion/converse", 1200, 1600, "Afiche Es mi escape, es mi vida, para Converse", "It's my escape, it's my life poster, for Converse")],
      { es: "Campaña publicitaria para Converse. Clase de Proyecto creativo.", en: "Advertising campaign for Converse. Creative project class." },
      [foto("diagramacion/cuento-y-poesia", 1229, 1600, "Afiche del XXXIII Concurso Nacional Universitario de Cuento Corto y Poesía", "Poster for the 33rd National University Short Story and Poetry Contest")],
      { es: "Composición para el Concurso Nacional Universitario de Cuento y Poesía 2020.", en: "Composition for the 2020 National University Short Story and Poetry Contest." },
      [foto("diagramacion/zoom-in", 612, 792, "Pieza informativa Zoom In de Comunicación Visual", "Zoom In information piece for Visual Communication")],
      { es: "Composición para el programa de Comunicación Visual de UNIMINUTO.", en: "Composition for UNIMINUTO's Visual Communication programme." },
      [foto("diagramacion/oma", 612, 792, "Pieza publicitaria Irresistible tentación, para Oma", "Irresistible temptation advertisement, for Oma"), foto("diagramacion/juan-valdez", 612, 792, "Pieza publicitaria Fría tentación, para Juan Valdez", "Cold temptation advertisement, for Juan Valdez")],
      { es: "Fotografía y diagramación para Oma y Juan Valdez. Clase de Fotografía publicitaria.", en: "Photography and layout for Oma and Juan Valdez. Advertising photography class." },
      [foto("diagramacion/huella", 720, 717, "Huella de zapato formada con tipografía", "Shoe print made of type")],
      { es: "Campaña de sensibilización para UNIMINUTO. Clase de Textos estratégicos.", en: "Awareness campaign for UNIMINUTO. Strategic writing class." },
      [foto("diagramacion/jaime-garzon", 1186, 1600, "Portada de Little White Lies con retrato de Jaime Garzón", "Little White Lies cover with a portrait of Jaime Garzón")],
      { es: "Diagramación para la revista Little White Lies. Clase de Diagramación.", en: "Layout for Little White Lies magazine. Layout class." },
      [foto("diagramacion/cumpleanos", 1173, 1600, "Tarjeta de cumpleaños Póngale cuidado y verá", "Birthday card")],
      { es: "Diagramación para la celebración de un cumpleaños.", en: "Layout for a birthday celebration." },
      [foto("diagramacion/vuelo-del-colibri", 700, 700, "Celebración de los cinco años del semillero El vuelo del colibrí", "Fifth anniversary of the El vuelo del colibrí research group")],
      { es: "Pieza para el semillero El vuelo del colibrí.", en: "Piece for the El vuelo del colibrí student research group." },
      [foto("diagramacion/caligrama", 720, 1004, "Caligrama y poema sobre fondo negro", "Calligram and poem on a black background")],
      { es: "Caligrama y poema. Clase de Gramática.", en: "Calligram and poem. Grammar class." },
      [foto("diagramacion/fondo-esmedios", 1600, 900, "Fondo para videollamadas de EsMedios", "Video call background for EsMedios"), foto("diagramacion/fondo-en-uso", 1290, 675, "Fondo de EsMedios en una videollamada", "EsMedios background in a video call")],
      { es: "Fondo para videollamadas de Teams y Meet.", en: "Background for Teams and Meet video calls." },
      [foto("diagramacion/asamblea-general", 1600, 900, "Invitación a la asamblea general con estudiantes", "Invitation to the general assembly with students")],
      { es: "Diagramación para la Tecnología en Comunicación Gráfica de UNIMINUTO.", en: "Layout for UNIMINUTO's Graphic Communication Technology programme." },
      [foto("diagramacion/encuesta-tcgr", 700, 1111, "Pieza de la encuesta de percepción del programa TCGR", "Piece for the TCGR programme perception survey")],
      [foto("diagramacion/banner-tcgr", 1600, 205, "Banner En TCGR Bogotá somos únicos, hacemos grandes cosas", "Banner: At TCGR Bogotá we are unique, we do great things")],
      { es: "Campaña para la Tecnología en Comunicación Gráfica.", en: "Campaign for the Graphic Communication Technology programme." },
      [foto("diagramacion/socializacion-ojo", 463, 602, "Afiche de socialización de proyectos con un bombillo y un ojo", "Project presentation poster with a light bulb and an eye"), foto("diagramacion/socializacion-bombillo", 1108, 1600, "Afiche de socialización de proyectos con un bombillo de colores", "Project presentation poster with a colourful light bulb")],
      { es: "Invitaciones a la socialización de proyectos de comunicación corporativa.", en: "Invitations to a presentation of corporate communication projects." },
      [foto("diagramacion/mediaciones-26", 612, 792, "Convocatoria de Mediaciones, edición 26", "Call for papers for Mediaciones, issue 26"), foto("diagramacion/mediaciones-25", 612, 792, "Convocatoria de Mediaciones, edición 25", "Call for papers for Mediaciones, issue 25")],
      { es: "Diagramación para la revista Mediaciones.", en: "Layout for Mediaciones magazine." },
      [foto("diagramacion/we-cam-fest", 1035, 1600, "Afiche de We Cam Fest", "We Cam Fest poster")],
      { es: "Afiche para We Cam Fest, el festival de la fundación Cine Social.", en: "Poster for We Cam Fest, the festival of the Cine Social foundation." },
    ],
  },

  /* ---------------------------- BRANDING ---------------------------- */
  {
    id: "fundacion-alejandra-velez",
    categoria: "branding",
    titulo: "Fundación Alejandra Vélez Mejía",
    resumen: { es: "Brochure, ilustración y piezas para la XXV Radioteletón Prensa 2024.", en: "Brochure, illustration and pieces for the XXV Radioteletón Prensa 2024 fundraiser." },
    texto: {
      es: ["Con este proyecto visual se quiere visibilizar la valiente lucha de niños y niñas contra el cáncer.", "A través de la fundación se busca crear conciencia y brindar apoyo digno a estos pequeños guerreros y sus familias, asegurando que reciban el tratamiento y la ayuda necesaria."],
      en: ["This visual project aims to give visibility to children's brave fight against cancer.", "The foundation raises awareness and offers dignified support to these little warriors and their families, making sure they receive the treatment and help they need."],
    },
    hice: { es: ["Identidad visual", "Ilustración", "Brochure", "Piezas para donaciones"], en: ["Visual identity", "Illustration", "Brochure", "Fundraising pieces"] },
    filas: [
      [foto("alejandra-velez/ilustracion-flores", 1229, 1229, "Ilustración de una niña entre flores y mariposas", "Illustration of a girl among flowers and butterflies"), foto("alejandra-velez/ilustracion-perfil", 992, 1404, "Ilustración de perfil con flores y mariposas", "Profile illustration with flowers and butterflies")],
      [foto("alejandra-velez/brochure-interior", 873, 437, "Brochure de la fundación, cara interior", "Foundation brochure, inside")],
      [foto("alejandra-velez/brochure-exterior", 1541, 780, "Brochure de la fundación, cara exterior", "Foundation brochure, outside")],
      [foto("alejandra-velez/brochures-impresos", 1120, 840, "Brochures impresos y empacados", "Printed and packed brochures"), foto("alejandra-velez/radioteleton", 900, 900, "Pieza de la XXV Radioteletón Prensa 2024", "Piece for the XXV Radioteletón Prensa 2024")],
    ],
  },
  {
    id: "logysto",
    categoria: "branding",
    servicio: "redes-sociales",
    titulo: "Logysto",
    resumen: { es: "Diseño, diagramación y contenido para una startup de logística.", en: "Design, layout and content for a logistics startup." },
    texto: {
      es: ["Trabajo de diseño, diagramación y creación de contenido para una startup de logística: piezas para el feed de Instagram y LinkedIn, GIFs, anuncios para Facebook y eBooks para generar contactos.", "También creé campañas para atraer nuevos aliados repartidores con vehículo propio."],
      en: ["Design, layout and content creation for a logistics startup: Instagram and LinkedIn feed pieces, GIFs, Facebook ads and lead-generation eBooks.", "I also created campaigns to attract new delivery partners with their own vehicles."],
    },
    hice: { es: ["Contenido para redes", "eBooks", "Animación", "Anuncios"], en: ["Social content", "eBooks", "Animation", "Ads"] },
    filas: [
      [foto("logysto/ebook-bodegas", 432, 768, "Historia para promocionar el eBook", "Story promoting the eBook"), foto("logysto/logysto-update", 612, 896, "Portada de Logysto Update", "Logysto Update cover"), foto("logysto/portada-ebook", 1125, 1200, "Portada del eBook sobre bodegas urbanas", "Cover of the eBook about urban warehouses")],
      [foto("logysto/logistica-inteligente", 551, 713, "Logística inteligente", "Smart logistics"), foto("logysto/envios-nacionales", 710, 900, "Envíos nacionales desde la web de clientes", "Nationwide shipping from the customer website")],
      [video("logysto-1", 720, 720, "Animación: tu vehículo, tu tiempo, tus ganancias", "Animation: your vehicle, your time, your earnings", "logysto/video-1"), foto("logysto/gana-mas-clientes", 1350, 1350, "Gana más clientes y expande tu negocio", "Win more customers and grow your business")],
      [video("logysto-2", 720, 720, "Animación: alista tu carro este fin de semana", "Animation: get your car ready this weekend", "logysto/video-2"), video("logysto-3", 406, 720, "Animación: ese espacio libre en tu casa", "Animation: that spare space at home", "logysto/video-3")],
      [foto("logysto/banner-update", 1600, 592, "Banner Logysto Update, febrero 2022", "Logysto Update banner, February 2022")],
    ],
  },

  {
    id: "itsumo-technologies",
    categoria: "branding",
    titulo: "Itsumo Technologies",
    resumen: { es: "Identidad visual para una empresa que busca diagnosticar pronto a los pacientes con IA, empezando por los gatos.", en: "Visual identity for a company working on early diagnosis with AI, starting with cats." },
    texto: {
      es: ["Itsumo busca integrar inteligencia artificial con el análisis de imágenes diagnósticas y otros exámenes médicos. Su meta es ofrecer una herramienta sólida para diagnosticar pronto a los pacientes, empezando por los gatos.", "Creé su manual de marca completo.", "El logo dibuja un gato en descanso con líneas continuas. La línea inferior le da estabilidad y sostiene el nombre."],
      en: ["Itsumo aims to combine artificial intelligence with the analysis of diagnostic images and other medical tests. Its goal is a solid tool for diagnosing patients early, starting with cats.", "I created its complete brand manual.", "The logo draws a resting cat with continuous lines. The bottom line gives it stability and holds the name."],
    },
    hice: { es: ["Logo", "Manual de marca", "Paleta y tipografía", "Aplicaciones"], en: ["Logo", "Brand manual", "Colour and type", "Applications"] },
    behance: { url: "https://www.behance.net/gallery/247123603/Identidad-visual-Itsumo-Technologies" },
    filas: [
      [foto("itsumo/portada", 1600, 900, "Portada del manual de identidad visual", "Cover of the visual identity manual")],
      [foto("itsumo/nosotros", 1600, 900, "Página Nosotros del manual, con un gato negro ilustrado", "About us page of the manual, with an illustrated black cat")],
      [foto("itsumo/mision-vision-valores", 1600, 900, "Misión, visión y valores de Itsumo", "Itsumo's mission, vision and values")],
      [foto("itsumo/vision-y-mision", 1600, 900, "Página de visión y misión del manual", "Vision and mission page of the manual")],
      [foto("itsumo/logotipo", 1600, 900, "Logotipo en negro y en color", "Logo in black and in colour")],
      [foto("itsumo/construccion", 1600, 900, "Logotipo en blanco sobre negro y su explicación", "White logo on black with its explanation")],
      [foto("itsumo/negativo-positivo", 1600, 900, "Versiones en negativo y positivo", "Negative and positive versions")],
      [foto("itsumo/usos", 1600, 900, "Usos correctos e incorrectos del logotipo", "Correct and incorrect uses of the logo")],
      [foto("itsumo/paleta", 1600, 900, "Paleta cromática", "Colour palette")],
      [foto("itsumo/tipografias", 1600, 900, "Tipografías Typo Round y Poppins", "Typo Round and Poppins typefaces")],
      [foto("itsumo/papeleria", 1600, 900, "Piezas de papelería y empaque", "Stationery and packaging pieces")],
      [foto("itsumo/productos", 1600, 900, "Bolsa, camiseta, gorra y pocillo con la marca Itsumo", "Bag, T-shirt, cap and mug with the Itsumo brand")],
    ],
  },
  {
    id: "anawa-project",
    categoria: "branding",
    servicio: "redes-sociales",
    titulo: "ANAWA Project",
    resumen: { es: "Piezas para la fundación que cuida a los animales de La Guajira.", en: "Pieces for the foundation that cares for animals in La Guajira." },
    texto: {
      es: ["ANAWA Project es una fundación que lleva atención veterinaria, esterilizaciones y educación a La Guajira, Colombia.", "Diseñé carruseles para Instagram, el carnet de vacunación y el certificado de voluntariado."],
      en: ["ANAWA Project is a foundation that brings veterinary care, sterilisation and education to La Guajira, Colombia.", "I designed Instagram carousels, the vaccination card and the volunteering certificate."],
    },
    hice: { es: ["Contenido para redes", "Carnet de vacunación", "Certificado"], en: ["Social content", "Vaccination card", "Certificate"] },
    enlaces: [["anawaproject.org", "https://www.anawaproject.org/es"], ["Instagram @anawa.project", "https://www.instagram.com/anawa.project/"]],
    filas: [
      [foto("anawa/criollos", 889, 1109, "Publicación: el perro criollo ya tiene reconocimiento oficial", "Post: mixed-breed dogs now have official recognition"), foto("anawa/viajar-y-ayudar", 889, 1109, "Publicación: ¿es posible viajar y ayudar?", "Post: is it possible to travel and help?")],
      [foto("anawa/carnet-exterior", 1888, 1334, "Carnet de vacunación, cara exterior", "Vaccination card, outside")],
      [foto("anawa/moni-amor", 889, 1109, "Publicación de adopción de Moni Amor", "Adoption post for Moni Amor"), foto("anawa/mayapo", 889, 1109, "Publicación de adopción de Mayapo", "Adoption post for Mayapo")],
      [foto("anawa/carnet-interior", 1888, 1334, "Carnet de vacunación, cara interior", "Vaccination card, inside")],
      [foto("anawa/alta-guajira", 889, 1109, "Publicación del viaje Misión Alta Guajira", "Post about the Misión Alta Guajira trip"), foto("anawa/rescata-animales", 889, 1109, "Publicación: cosas que solo entiende alguien que rescata animales", "Post: things only an animal rescuer understands")],
      [foto("anawa/certificado", 1888, 558, "Encabezado del certificado de voluntariado", "Header of the volunteering certificate")],
    ],
  },
  {
    id: "proyecto-miauh",
    categoria: "branding",
    servicio: "redes-sociales",
    titulo: "Fundación Proyecto Miauh",
    resumen: { es: "Fotografía y piezas gráficas para promover la adopción responsable de gatos.", en: "Photography and graphic pieces promoting responsible cat adoption." },
    texto: {
      es: ["Fotografío a los gatos para resaltar su personalidad y crear una conexión que anime a adoptarlos.", "También diseño los carteles de adopción y las piezas de comunicación de la fundación, siguiendo su paleta y su identidad visual."],
      en: ["I photograph the cats to bring out their personality and create a connection that encourages adoption.", "I also design the adoption posters and the foundation's communication pieces, following its palette and visual identity."],
    },
    hice: { es: ["Fotografía", "Carteles de adopción", "Piezas para redes"], en: ["Photography", "Adoption posters", "Social media pieces"] },
    behance: { url: "https://www.behance.net/gallery/245286213/Fundacionproyecto-miauh" },
    filas: [
      [foto("proyecto-miauh/portada", 1237, 2200, "Collage de Proyecto Miauh con gatos, cámara y fotografías", "Proyecto Miauh collage with cats, a camera and photographs"), foto("proyecto-miauh/voluntariado", 1237, 2200, "Piezas de voluntariado y consejos", "Volunteering and advice pieces"), foto("proyecto-miauh/adopcion", 1237, 2200, "Convocatoria y cartel de adopción en un celular", "Adoption call and poster on a phone")],
      [foto("proyecto-miauh/galeria", 1237, 2200, "Retratos de gatos en adopción", "Portraits of cats up for adoption"), foto("proyecto-miauh/sobre-el-proyecto", 900, 1600, "Texto sobre la colaboración con Proyecto Miauh", "Text about the collaboration with Proyecto Miauh")],
    ],
  },
  {
    id: "hurakan",
    categoria: "branding",
    titulo: "Hurakán",
    resumen: { es: "Marca para la agencia de propiedad intelectual del escritor Germán Castro Caycedo.", en: "Brand for the intellectual property agency of writer Germán Castro Caycedo." },
    texto: {
      es: ["El logo celebra la obra del escritor colombiano: une el huracán de su libro «El Hurakán» con el toro, símbolo espiritual indígena.", "Las espirales vienen de la cultura muisca y evocan el tiempo. El círculo que las reúne representa energía y unión."],
      en: ["The logo celebrates the Colombian writer's work: it joins the hurricane from his book “El Hurakán” with the bull, an Indigenous spiritual symbol.", "The spirals come from Muisca culture and evoke time. The circle that holds them stands for energy and unity."],
    },
    hice: { es: ["Logo", "Moodboard", "Paleta y tipografía", "Aplicaciones"], en: ["Logo", "Moodboard", "Colour and type", "Applications"] },
    behance: { url: "https://www.behance.net/gallery/231678191/Hurakan" },
    filas: [
      [foto("hurakan/portada", 1080, 1350, "Portada del proyecto con el escritor Germán Castro Caycedo", "Project cover with writer Germán Castro Caycedo"), foto("hurakan/moodboard", 1080, 1350, "Moodboard: el toro y el huracán", "Moodboard: the bull and the hurricane")],
      [foto("hurakan/significado", 1080, 1350, "Significado visual del logo", "Visual meaning of the logo"), foto("hurakan/paleta", 1080, 1350, "Logo, paleta cromática y tipografías", "Logo, colour palette and typefaces")],
      [foto("hurakan/versiones", 1080, 1350, "Versiones del logo", "Logo versions"), foto("hurakan/aplicaciones", 1080, 1350, "Aplicaciones de la marca", "Brand applications"), foto("hurakan/cierre", 1080, 1350, "Cierre del proyecto y agradecimientos", "Project closing and acknowledgements")],
    ],
  },
  {
    id: "poker",
    categoria: "branding",
    servicio: "ilustracion",
    titulo: "Poker",
    resumen: { es: "Ejercicio académico de publicidad con la cerveza Poker.", en: "Student advertising exercise featuring Poker beer." },
    texto: {
      es: ["Proyecto académico: dos piezas gráficas y un video corto sobre la amistad. En una de ellas la lata lleva una de mis ilustraciones."],
      en: ["Student project: two graphic pieces and a short video about friendship. In one of them the can carries one of my illustrations."],
    },
    hice: { es: ["Publicidad", "Ilustración", "Diseño gráfico"], en: ["Advertising", "Illustration", "Graphic design"] },
    behance: { url: "https://www.behance.net/gallery/163243305/Poker", texto: { es: "Ver el video en Behance", en: "Watch the video on Behance" } },
    filas: [
      [foto("poker/en-las-buenas", 454, 454, "Dos latas de Poker y el texto En las buenas y en las malas", "Two Poker cans and the text In good times and bad"), foto("poker/amiga-date-cuenta", 454, 454, "Lata de Poker con ilustración y el texto Amiga, date cuenta", "Poker can with an illustration and the text Girl, wake up")],
    ],
  },

  /* ---------------------------- EDITORIAL --------------------------- */
  {
    id: "mediaciones",
    categoria: "editorial",
    titulo: { es: "Revista Mediaciones", en: "Mediaciones magazine" },
    resumen: { es: "Portadas para la revista académica Mediaciones, ediciones 25 y 26.", en: "Covers for the academic journal Mediaciones, issues 25 and 26." },
    texto: {
      es: ["Portadas realizadas para la revista Mediaciones, publicación académica de la Facultad de Ciencias de la Comunicación de UNIMINUTO."],
      en: ["Covers made for Mediaciones, the academic journal of UNIMINUTO's School of Communication Sciences."],
    },
    hice: { es: ["Portada", "Diagramación"], en: ["Cover design", "Layout"] },
    filas: [
      [foto("mediaciones/edicion-26", 612, 792, "Portada de Mediaciones, edición 26", "Cover of Mediaciones, issue 26"), foto("mediaciones/edicion-25", 700, 1129, "Portada de Mediaciones, edición 25", "Cover of Mediaciones, issue 25")],
    ],
  },
  {
    id: "acreditacion-tcgr",
    categoria: "editorial",
    titulo: { es: "Acreditación TCGR", en: "TCGR accreditation" },
    resumen: { es: "Diagramación de la presentación de acreditación de un programa de UNIMINUTO.", en: "Layout of the accreditation presentation for a UNIMINUTO programme." },
    texto: {
      es: ["Diagramación de la autoevaluación 2020 para la acreditación de alta calidad de la Tecnología en Comunicación Gráfica.", "Más de 200 láminas con infografías, líneas de tiempo y gráficas. Aquí hay una selección."],
      en: ["Layout of the 2020 self-assessment for the high-quality accreditation of the Graphic Communication Technology programme.", "More than 200 slides with infographics, timelines and charts. This is a selection."],
    },
    hice: { es: ["Diagramación", "Infografía", "Diseño de presentación"], en: ["Layout", "Infographics", "Presentation design"] },
    behance: { url: "https://www.behance.net/gallery/247137083/Diagramacion-acreditacion-TCGR", texto: { es: "Ver la presentación completa en Behance", en: "See the full presentation on Behance" } },
    filas: [
      [foto("tcgr/portada", 1600, 1000, "Portada de la autoevaluación 2020", "Cover of the 2020 self-assessment")],
      [foto("tcgr/marca", 1600, 1000, "Lámina con el logo de Tecnología en Comunicación Gráfica", "Slide with the Graphic Communication Technology logo")],
      [foto("tcgr/genesis", 1600, 1000, "Infografía La génesis del programa", "Infographic: the origins of the programme")],
      [foto("tcgr/hitos", 1600, 1000, "Línea de tiempo con los hitos del programa", "Timeline with the programme's milestones")],
      [foto("tcgr/mision", 1600, 1000, "Infografía de la misión", "Mission infographic")],
      [foto("tcgr/areas", 1600, 1000, "Infografía de las áreas del programa", "Infographic of the programme's areas")],
      [foto("tcgr/proposito", 1600, 1000, "Infografía de propósitos de formación con un cerebro de colores", "Infographic of training goals with a colourful brain")],
      [foto("tcgr/perfil-profesional", 1600, 1000, "Infografía del perfil profesional", "Professional profile infographic")],
      [foto("tcgr/perfil-ocupacional", 1600, 1000, "Infografía del perfil ocupacional", "Occupational profile infographic")],
      [foto("tcgr/formacion", 1600, 1000, "Infografía de formación integral", "Comprehensive education infographic")],
      [foto("tcgr/estrategias", 1600, 1000, "Infografía de estrategias de proyección social", "Infographic of social outreach strategies")],
    ],
  },
  {
    id: "el-aquelarre",
    categoria: "editorial",
    titulo: "El Aquelarre",
    resumen: { es: "Serie de tres afiches: «Ella siempre te encontrará».", en: "A series of three posters: “She will always find you”." },
    texto: {
      es: ["Serie de tres afiches para El Aquelarre, construidos a partir de retratos, textura y tipografía gótica."],
      en: ["A series of three posters for El Aquelarre, built from portraits, texture and blackletter type."],
    },
    hice: { es: ["Afiche", "Retoque fotográfico"], en: ["Poster", "Photo retouching"] },
    filas: [
      [foto("aquelarre/afiche-1", 990, 1530, "Afiche El Aquelarre, versión en rojo", "El Aquelarre poster, red version")],
      [foto("aquelarre/afiche-2", 990, 1530, "Afiche El Aquelarre, versión en gris", "El Aquelarre poster, grey version"), foto("aquelarre/afiche-3", 990, 1530, "Afiche El Aquelarre, versión en negro", "El Aquelarre poster, black version")],
    ],
  },

  /* --------------------------- ILUSTRACIÓN -------------------------- */
  {
    id: "byoga",
    categoria: "ilustracion",
    titulo: "Byōga",
    resumen: { es: "Ilustraciones psicodélicas para dar a conocer la vulneración de los animales silvestres.", en: "Psychedelic illustrations raising awareness of the harm done to wild animals." },
    texto: {
      es: ["El nombre combina «byōga», dibujo en japonés, con el sonido «bio», de biológico. El proyecto parte de un problema: no hay suficiente visibilidad gráfica sobre el maltrato animal y la vulneración de animales silvestres.", "Su objetivo es dar a conocer la importancia de los animales silvestres, así como el maltrato y el cuidado hacia los animales domésticos, mediante ilustraciones coloridas y psicodélicas."],
      en: ["The name combines “byōga”, Japanese for drawing, with the sound “bio”, as in biological. The project starts from a problem: there isn't enough visual awareness of animal abuse and the harm done to wild animals.", "Its goal is to highlight the importance of wild animals, and the abuse and care of domestic ones, through colourful, psychedelic illustrations."],
    },
    hice: { es: ["Ilustración", "Merchandising", "Concepto"], en: ["Illustration", "Merchandising", "Concept"] },
    behance: { url: "https://www.behance.net/gallery/108155993/Ilustracion" },
    filas: [
      [foto("byoga/oso", 742, 990, "Ilustración de un oso de anteojos", "Illustration of a spectacled bear"), foto("byoga/chimpance", 674, 536, "Ilustración psicodélica de un chimpancé", "Psychedelic illustration of a chimpanzee")],
      [foto("byoga/gorila", 1115, 1422, "Ilustración de un gorila en primer plano", "Close-up illustration of a gorilla"), foto("byoga/rana", 978, 818, "Ilustración de una rana", "Illustration of a frog")],
      [foto("byoga/ballena", 1566, 948, "Ilustración psicodélica de una ballena", "Psychedelic illustration of a whale")],
      [foto("byoga/guacamaya", 720, 990, "Ilustración de una guacamaya en vuelo", "Illustration of a macaw in flight"), foto("byoga/morral", 572, 433, "Morral con ilustración de un oso", "Backpack with a bear illustration")],
      [foto("byoga/pocillo", 638, 423, "Pocillo con ilustración de Byōga", "Mug with a Byōga illustration")],
      [foto("byoga/cojin", 640, 447, "Cojín con la rana de Byōga", "Cushion with the Byōga frog")],
      [foto("byoga/tapabocas", 553, 420, "Tapabocas con textura de Byōga", "Face mask with a Byōga texture")],
      [foto("byoga/camiseta", 817, 541, "Camiseta con ilustración de Byōga", "T-shirt with a Byōga illustration")],
      [foto("byoga/felino", 429, 555, "Ilustración de un felino", "Illustration of a wild cat"), foto("byoga/buzo", 408, 441, "Buzo con el oso de anteojos", "Sweatshirt with the spectacled bear")],
    ],
  },
  {
    id: "aves-del-territorio",
    categoria: "ilustracion",
    titulo: { es: "Aves del territorio: Currucutú", en: "Birds of the territory: Currucutú" },
    resumen: { es: "«Duotambo, tu amigo nocturno»: cartilla y folleto infantil sobre el búho currucutú.", en: "“Duotambo, your night-time friend”: a children's booklet about the currucutú owl." },
    texto: {
      es: ["Parte del proyecto realizado para el Diplomado en Ilustración, temática Aves del territorio. El ave elegida es el búho Megascops choliba o currucutú común, residente en el Jardín Botánico de Bogotá.", "Las ilustraciones están dirigidas a niños y niñas de 6 a 11 años que asistan al Jardín Botánico y tengan interés en la protección medioambiental, la avifauna y los búhos."],
      en: ["Part of the project for my Illustration diploma, on the theme Birds of the territory. The chosen bird is the tropical screech owl, Megascops choliba, a resident of Bogotá's Botanical Garden.", "The illustrations are aimed at children aged 6 to 11 who visit the garden and are curious about the environment, birdlife and owls."],
    },
    hice: { es: ["Ilustración infantil", "Folleto", "Infografía", "Merchandising"], en: ["Children's illustration", "Booklet", "Infographic", "Merchandising"] },
    filas: [
      [foto("aves/duotambo", 990, 1530, "Portada de Duotambo, tu amigo nocturno", "Cover of Duotambo, your night-time friend"), foto("aves/folleto", 1560, 1087, "Páginas del folleto educativo sobre el búho", "Pages of the educational booklet about the owl")],
      [foto("aves/infografia", 1560, 1087, "Infografía del currucutú común", "Infographic about the tropical screech owl")],
      [foto("aves/libreta", 886, 591, "Libreta con patrón de búhos", "Notebook with an owl pattern")],
      [foto("aves/currucutu", 990, 720, "Ilustración del rostro del currucutú", "Illustration of the screech owl's face"), foto("aves/pocillo", 709, 1064, "Pocillo con patrón de búhos", "Mug with an owl pattern")],
      [foto("aves/mujer-buho", 990, 1027, "Ilustración de una mujer con máscara de búho", "Illustration of a woman in an owl mask"), foto("aves/chaqueta", 740, 1260, "Chaqueta pintada con un búho", "Jacket painted with an owl")],
    ],
  },
  {
    id: "las-doncellas-perversas",
    categoria: "ilustracion",
    titulo: { es: "Las doncellas perversas", en: "The wicked maidens" },
    resumen: { es: "Cómic y diseño de personajes sobre tres villanas que quieren dominar los pueblos.", en: "Comic and character design about three villains who want to rule the villages." },
    texto: {
      es: ["Una historia ilustrada en la que tres vírgenes latinoamericanas se convierten en villanas y compiten por dominar los pueblos originarios.", "Creé los personajes, las viñetas y la diagramación: la Rosa Perversa, la Bélica Carmesí y la Inquisidora Guadalupana."],
      en: ["An illustrated story in which three Latin American virgins become villains and compete to rule the native peoples.", "I created the characters, the panels and the layout: the Wicked Rose, the Crimson Warrior and the Guadalupan Inquisitor."],
    },
    hice: { es: ["Cómic", "Diseño de personajes", "Diagramación"], en: ["Comic", "Character design", "Layout"] },
    behance: { url: "https://www.behance.net/gallery/132839423/Las-doncellas-perversas" },
    filas: [
      [foto("doncellas/portada", 1294, 2000, "Portada de Las doncellas perversas", "Cover of The wicked maidens"), foto("doncellas/historia", 1294, 2000, "Página con la historia", "Page with the story"), foto("doncellas/comic-1", 1294, 2000, "Primera página del cómic", "First page of the comic")],
      [foto("doncellas/comic-2", 1294, 2000, "Segunda página del cómic", "Second page of the comic"), foto("doncellas/rosa-perversa", 1600, 2000, "Personaje: la Rosa Perversa", "Character: the Wicked Rose")],
      [foto("doncellas/belica-carmesi", 1600, 2000, "Personaje: la Bélica Carmesí", "Character: the Crimson Warrior"), foto("doncellas/inquisidora", 1600, 2000, "Personaje: la Inquisidora Guadalupana", "Character: the Guadalupan Inquisitor")],
    ],
  },
  {
    id: "historia-barrio-minuto-de-dios",
    categoria: "ilustracion",
    titulo: { es: "Historia Barrio Minuto de Dios", en: "Minuto de Dios neighbourhood history" },
    resumen: { es: "Caricatura y video para un proyecto de investigación sobre el barrio.", en: "Caricature and video for a research project about the neighbourhood." },
    texto: {
      es: ["Caricatura de Víctor Jaimes para el proyecto de investigación sobre el barrio Minuto de Dios, de la clase Comunicación y Territorios de UNIMINUTO.", "El proyecto incluye un video de diez minutos."],
      en: ["Caricature of Víctor Jaimes for a research project about the Minuto de Dios neighbourhood, for UNIMINUTO's Communication and Territories class.", "The project includes a ten-minute video."],
    },
    hice: { es: ["Caricatura", "Investigación"], en: ["Caricature", "Research"] },
    behance: { url: "https://www.behance.net/gallery/132840941/Historia-Barrio-Minuto-de-Dios", texto: { es: "Ver el video en Behance", en: "Watch the video on Behance" } },
    filas: [[foto("barrio-minuto/victor-jaimes", 1163, 1600, "Caricatura de Víctor Jaimes sobre fondo amarillo", "Caricature of Víctor Jaimes on a yellow background")]],
  },
  {
    id: "retratos-y-personajes",
    categoria: "ilustracion",
    titulo: { es: "Retratos y personajes", en: "Portraits and characters" },
    resumen: { es: "Ilustración digital personal: retratos, gatos y personajes queridos.", en: "Personal digital illustration: portraits, cats and beloved characters." },
    texto: {
      es: ["Una selección de ilustraciones personales: retratos, animales y homenajes a personajes de la cultura popular."],
      en: ["A selection of personal illustrations: portraits, animals and tributes to pop-culture characters."],
    },
    hice: { es: ["Ilustración digital", "Retrato"], en: ["Digital illustration", "Portrait"] },
    behance: { url: "https://www.behance.net/gallery/108155993/Ilustracion" },
    filas: [
      [foto("ilustracion/pareja", 1067, 602, "Retrato de pareja", "Portrait of a couple"), foto("ilustracion/mujer-y-gato", 1134, 1134, "Mujer de pelo negro con un gato entre plantas", "Black-haired woman with a cat among plants")],
      [foto("ilustracion/reina-del-bosque", 756, 756, "Personaje con corona rodeado de plantas", "Character with a crown surrounded by plants"), foto("ilustracion/nube-arcoiris", 567, 567, "Nube con arco de arcoíris", "Cloud with a rainbow")],
      [foto("ilustracion/gatito", 567, 567, "Cuando tu opinión sea un gatito me la das", "When your opinion is a kitten, then you can give it to me"), foto("ilustracion/abrazo", 567, 567, "Abrazo sobre fondo amarillo", "Hug on a yellow background")],
      [foto("ilustracion/wandavision", 567, 567, "Homenaje a WandaVision", "Tribute to WandaVision"), foto("ilustracion/retrato-amarillo", 765, 990, "Retrato de un joven sobre fondo amarillo", "Portrait of a young man on a yellow background")],
      [foto("ilustracion/los-odio-a-todos", 945, 945, "Los odio a todos", "I hate you all"), foto("ilustracion/gato-naranja", 567, 567, "Gato naranja y negro", "Orange and black cat")],
      [foto("ilustracion/mural-de-personajes", 1152, 648, "Mural de personajes en blanco, negro y rojo", "Mural of characters in white, black and red")],
      [foto("ilustracion/gato-de-cheshire", 792, 612, "Gato de Cheshire en mosaico de colores", "Cheshire Cat in a colourful mosaic")],
    ],
  },

  /* --------------------------- FOTOGRAFÍA --------------------------- */
  {
    id: "fotografia-de-retrato", // el id no cambia para no romper los enlaces ya compartidos
    categoria: "fotografia",
    titulo: { es: "Fotografía", en: "Photography" },
    resumen: { es: "Retratos, territorio, elementos de la naturaleza, remakes y escenas cotidianas.", en: "Portraits, territory, elements of nature, remakes and everyday scenes." },
    texto: {
      es: ["Selección de fotografía en cinco series: retratos, territorio, elementos de la naturaleza, remake y cotidiano."],
      en: ["A selection of photography in five series: portraits, territory, elements of nature, remakes and everyday life."],
    },
    hice: { es: ["Fotografía", "Retoque", "Dirección de arte"], en: ["Photography", "Retouching", "Art direction"] },
    behance: { url: "https://www.behance.net/gallery/115745557/Fotografia" },
    filas: [
      { es: "Retratos", en: "Portraits", titulo: true },
      [foto("fotografia/gorro-de-lana", 1200, 1600, "Retrato sonriente con gorro de lana, en blanco y negro", "Smiling portrait with a woolly hat, in black and white"), foto("fotografia/gorro-perfil", 1080, 1440, "Perfil con gorro de lana bajo la lluvia", "Profile with a woolly hat in the rain")],
      [foto("fotografia/mirada-de-frente", 1285, 1600, "Retrato de frente con la mano en la mejilla", "Front portrait with a hand on the cheek"), foto("fotografia/risa-azul", 1080, 1440, "Retrato riendo con efecto azul y naranja", "Laughing portrait with a blue and orange effect")],
      [foto("fotografia/humo-rojo", 1080, 1440, "Retrato con luz roja y humo", "Portrait with red light and smoke"), foto("fotografia/rostro-pintado-1", 1200, 1600, "Retrato con pintura roja y labios azules, mirada lateral", "Portrait with red paint and blue lips, looking sideways"), foto("fotografia/rostro-pintado-2", 1200, 1600, "Retrato con pintura roja y labios azules, mirada hacia arriba", "Portrait with red paint and blue lips, looking up")],
      [foto("fotografia/estudio", 1200, 1600, "Retrato de estudio en blanco y negro", "Studio portrait in black and white"), foto("fotografia/espalda-con-espalda", 1200, 1600, "Dos mujeres espalda con espalda", "Two women back to back"), foto("fotografia/flor-blanca", 1200, 1600, "Retrato con una flor blanca", "Portrait with a white flower")],
      [foto("fotografia/luces", 1067, 1600, "Retrato con luces enredadas en la mano", "Portrait with lights tangled around the hand"), foto("fotografia/sol-de-perfil", 1200, 1600, "Perfil sonriente con luz de sol", "Smiling profile in sunlight"), foto("fotografia/perfil", 1200, 1600, "Perfil sonriente en blanco y negro", "Smiling profile in black and white")],
      [foto("fotografia/pelo-al-aire", 1200, 1600, "Retrato invertido en tonos cálidos", "Upside-down portrait in warm tones"), foto("fotografia/manos-en-el-rostro", 1600, 1200, "Primer plano con las manos en el rostro", "Close-up with hands on the face")],
      [foto("fotografia/capucha", 1200, 1600, "Retrato sonriente con capucha de piel", "Smiling portrait with a furry hood"), foto("fotografia/invertido", 1200, 1600, "Retrato invertido en blanco y negro", "Upside-down portrait in black and white")],
      [foto("fotografia/sombras-en-el-pasto", 1600, 1067, "Retrato con sombras de hojas sobre el pasto", "Portrait with leaf shadows on the grass"), foto("fotografia/abuela-y-nieta", 1200, 1600, "Una mujer mayor y una niña se miran", "An older woman and a girl look at each other")],
      [foto("fotografia/gafas-y-luz-calida", 1200, 1600, "Retrato con gafas en luz cálida", "Portrait with glasses in warm light"), foto("fotografia/risa-en-el-piso", 1600, 1200, "Mujer sentada en el piso riendo", "Woman sitting on the floor laughing")],
      [foto("fotografia/torre", 1200, 1600, "Retrato junto a una torre", "Portrait next to a tower"), foto("fotografia/gafas", 1067, 1600, "Retrato con gafas, en blanco y negro", "Portrait with glasses, in black and white"), foto("fotografia/trenzas", 1067, 1600, "Perfil con trenzas y pañoleta", "Profile with braids and a headscarf")],
      [foto("fotografia/sentada", 1200, 1600, "Mujer sentada en el piso, en blanco y negro", "Woman sitting on the floor, in black and white"), foto("fotografia/mirada-baja", 1067, 1600, "Retrato con la mirada baja", "Portrait looking down"), foto("fotografia/mano-y-pelo", 1200, 1600, "Primer plano de perfil con el pelo sobre el rostro", "Close-up profile with hair over the face")],
      { es: "Territorio", en: "Territory", titulo: true },
      [foto("fotografia/ruanas", 1238, 1600, "Dos hombres con ruana y sombrero en una plaza", "Two men in ruanas and hats in a square"), foto("fotografia/retratista", 1600, 1200, "Retratista callejera pintando", "Street portrait artist painting")],
      [foto("fotografia/calle", 1067, 1600, "Escena de calle en blanco y negro", "Street scene in black and white"), foto("fotografia/hombre-con-ruana", 1200, 1600, "Hombre con ruana y gorra sentado en la calle", "Man in a ruana and cap sitting in the street")],
      { es: "Elementos de la naturaleza", en: "Elements of nature", titulo: true },
      [foto("fotografia/fuego", 810, 1080, "Retrato con fuego", "Portrait with fire"), foto("fotografia/estrellas", 1080, 1440, "Retrato en doble exposición con estrellas", "Double exposure portrait with stars"), foto("fotografia/raices", 1164, 1600, "Retrato en doble exposición con raíces", "Double exposure portrait with roots")],
      [foto("fotografia/corteza", 1249, 1600, "Retrato en doble exposición con corteza", "Double exposure portrait with bark"), foto("fotografia/avion", 1280, 960, "Ala de un avión sobre las nubes", "Aeroplane wing above the clouds")],
      [foto("fotografia/galaxia", 1080, 1440, "Retrato con una galaxia sobre el rostro", "Portrait with a galaxy over the face"), foto("fotografia/pintura-azul", 1067, 1600, "Retrato con pintura corporal azul", "Portrait with blue body paint")],
      { es: "Remake", en: "Remake", titulo: true },
      [foto("fotografia/remake-lunares", 1512, 1600, "Fotografía junto a la pintura que recrea: mujer con vestido de lunares", "Photograph next to the painting it recreates: woman in a polka dot dress"), foto("fotografia/remake-oracion", 1511, 1600, "Fotografía junto a la pintura que recrea: niña en oración", "Photograph next to the painting it recreates: girl in prayer"), foto("fotografia/remake-corona-de-flores", 1512, 1600, "Fotografía junto a la pintura que recrea: mujer con velo y corona de flores", "Photograph next to the painting it recreates: woman with a veil and flower crown")],
      { es: "Cotidiano", en: "Everyday life", titulo: true },
      [foto("fotografia/humo", 1600, 1067, "Figura con humo en luz violeta", "Figure with smoke in violet light")],
      [foto("fotografia/frambuesas", 1600, 1067, "Torta con frambuesas y azúcar", "Cake with raspberries and sugar")],
      [foto("fotografia/laguna", 1600, 1197, "Bote a la orilla de una laguna", "Boat on the shore of a lagoon"), foto("fotografia/ventana", 1200, 1600, "Ventana con cortina en blanco y negro", "Window with a curtain in black and white")],
      [foto("fotografia/gato", 1600, 1197, "Gato en blanco y negro", "Cat in black and white"), foto("fotografia/mano-y-tierra", 1131, 1600, "Mano que parece sostener la punta de una roca", "Hand that seems to hold the tip of a rock")],
      [foto("fotografia/camara", 1067, 1600, "Mujer tomando una foto", "Woman taking a photo"), foto("fotografia/vicioso", 1200, 1600, "Rueda de bicicleta entre arcos de metal, con la palabra Vicioso", "Bicycle wheel between metal arches, with the word Vicioso"), foto("fotografia/martillo", 1200, 1600, "Martillo y tornillos sobre madera, con la palabra Estricto", "Hammer and screws on wood, with the word Estricto")],
      [foto("fotografia/estricto", 1200, 1600, "Corbata y zapato, con la palabra Estricto", "Tie and shoe, with the word Estricto"), foto("fotografia/pelotas", 1200, 1600, "Esferas claras y oscuras, con la palabra Empalagoso", "Light and dark spheres, with the word Empalagoso")],
      [foto("fotografia/espejo", 1600, 1479, "Reflejos de un joven con gafas, con la palabra Vicioso", "Reflections of a young man with glasses, with the word Vicioso"), foto("fotografia/naranjas", 1200, 1600, "Naranjas en blanco y negro, con la palabra Empalagoso", "Oranges in black and white, with the word Empalagoso")],
      [foto("fotografia/cocos", 1200, 1600, "Cocos en blanco y negro", "Coconuts in black and white"), foto("fotografia/bebida", 1200, 1600, "Bebida con crema y una flor roja", "Drink with cream and a red flower")],
      [foto("fotografia/dalia", 1600, 1035, "Dalia amarilla en primer plano", "Yellow dahlia in close-up")],
      [foto("fotografia/semaforo", 1200, 1600, "Semáforo contra el cielo", "Traffic light against the sky"), foto("fotografia/hoja-y-ladrillo", 1200, 1600, "Hoja seca sobre una pared de ladrillo", "Dry leaf on a brick wall")],
    ],
  },
  {
    id: "los-efectos-de-lo-antropogenico",
    categoria: "fotografia",
    titulo: { es: "Los efectos de lo antropogénico", en: "The effects of the anthropogenic" },
    resumen: { es: "Performance corporal en fotografía: un cuerpo cubierto de musgo y flores.", en: "A body performance in photographs: a body covered in moss and flowers." },
    texto: {
      es: ["Serie de retratos de una performance corporal en la que la naturaleza crece sobre la piel."],
      en: ["Portrait series of a body performance in which nature grows over the skin."],
    },
    hice: { es: ["Fotografía", "Retrato", "Edición"], en: ["Photography", "Portrait", "Editing"] },
    behance: { url: "https://www.behance.net/gallery/163241869/Los-efectos-de-lo-antropognico" },
    filas: [
      [foto("antropogenico/portada", 1236, 1600, "Portada de la serie", "Series cover"), foto("antropogenico/retrato-1", 1236, 1600, "Retrato de frente con corona de flores", "Front portrait with a flower crown"), foto("antropogenico/retrato-2", 1236, 1600, "Retrato con una flor en la boca", "Portrait with a flower in the mouth")],
      [foto("antropogenico/retrato-3", 1236, 1600, "Retrato con la mirada baja y flores en el pelo", "Portrait looking down with flowers in the hair"), foto("antropogenico/follaje", 1600, 1236, "Retrato acostada entre follaje", "Portrait lying among foliage")],
      [foto("antropogenico/flores-1", 1600, 1236, "Retrato entre flores blancas y rojas", "Portrait among white and red flowers"), foto("antropogenico/flores-2", 1600, 1236, "Retrato con flores sobre fondo negro", "Portrait with flowers on a black background")],
    ],
  },
  {
    id: "fotografia-de-alimentos",
    categoria: "fotografia",
    titulo: { es: "Fotografía de alimentos", en: "Food photography" },
    resumen: { es: "Fotografía gastronómica y de producto.", en: "Food and product photography." },
    texto: {
      es: ["En esta sección encontrarás algunos de los proyectos que he realizado a través del tiempo con la temática de fotografía gastronómica."],
      en: ["Here you'll find some of the food photography projects I've made over time."],
    },
    hice: { es: ["Fotografía", "Retoque", "Producto"], en: ["Photography", "Retouching", "Product"] },
    filas: [
      [foto("alimentos/calabazas", 908, 1210, "Calabazas pequeñas sobre bandeja", "Small pumpkins on a tray"), foto("alimentos/manzanas", 908, 1210, "Manzanas verdes", "Green apples"), foto("alimentos/fria-tentacion", 768, 1056, "Bebida fría con crema", "Cold drink with cream")],
      [foto("alimentos/zanahorias", 908, 1210, "Zanahorias", "Carrots"), foto("alimentos/torta-de-frambuesa", 1268, 996, "Torta de chocolate con frambuesas", "Chocolate cake with raspberries")],
      [foto("alimentos/calabazas-y-ajos", 1600, 1200, "Calabazas y ajos sobre fondo oscuro", "Pumpkins and garlic on a dark background")],
      [foto("alimentos/frambuesas", 1556, 1037, "Frambuesas con azúcar", "Raspberries with sugar")],
      [foto("alimentos/calabaza", 1210, 908, "Calabazas en penumbra", "Pumpkins in half-light")],
    ],
  },
  {
    id: "fotografia-arquitectonica",
    categoria: "fotografia",
    titulo: { es: "Fotografía arquitectónica", en: "Architectural photography" },
    resumen: { es: "Líneas, escaleras y torres: la ciudad como composición.", en: "Lines, staircases and towers: the city as composition." },
    texto: {
      es: ["Fotografía de arquitectura en color y en blanco y negro, atenta a la geometría, la luz y el contraste."],
      en: ["Architectural photography in colour and black and white, attentive to geometry, light and contrast."],
    },
    hice: { es: ["Fotografía", "Retoque"], en: ["Photography", "Retouching"] },
    behance: { url: "https://www.behance.net/gallery/115745557/Fotografia" },
    filas: [
      [foto("arquitectura/torre-en-contrapicado", 1210, 908, "Torre en contrapicado", "Tower seen from below"), foto("arquitectura/escalera-roja", 1210, 1558, "Escalera de caracol roja vista desde arriba", "Red spiral staircase seen from above")],
      [foto("arquitectura/palacio", 905, 1210, "Edificio de piedra con cielo azul", "Stone building with a blue sky"), foto("arquitectura/cristal", 908, 1210, "Fachada de cristal en blanco y negro", "Glass façade in black and white")],
      [foto("arquitectura/concreto", 1600, 1200, "Volumen de concreto contra las nubes", "Concrete volume against the clouds"), foto("arquitectura/nubes", 1107, 1600, "Torre entre nubes", "Tower among clouds")],
      [foto("arquitectura/cupula", 905, 1210, "Cúpula de vidrio", "Glass dome"), foto("arquitectura/torres-del-parque", 1600, 1197, "Torres de ladrillo contra el cielo azul", "Brick towers against the blue sky")],
      [foto("arquitectura/antifaz", 1600, 1197, "Ciudad vista a través de una estructura con forma de antifaz", "City seen through a mask-shaped structure"), foto("arquitectura/catedral", 1037, 1556, "Torres de una catedral", "Cathedral towers")],
      [foto("arquitectura/ventanas-de-madera", 1600, 1200, "Ventanas de madera en una fachada de ladrillo", "Wooden windows on a brick façade"), foto("arquitectura/puente", 1600, 1200, "Puente en arco en blanco y negro", "Arched bridge in black and white")],
      [foto("arquitectura/ciudad-azul", 1197, 1600, "Edificios bajo un cielo azul", "Buildings under a blue sky"), foto("arquitectura/torre-de-ladrillo", 1197, 1600, "Torre de ladrillo contra el cielo azul", "Brick tower against the blue sky"), foto("arquitectura/buganvilia", 1200, 1600, "Casa de ladrillo con una buganvilia morada", "Brick house with a purple bougainvillea")],
      [foto("arquitectura/muro-y-nubes", 1600, 1200, "Muro y nubes en blanco y negro", "Wall and clouds in black and white"), foto("arquitectura/poste", 1600, 1200, "Poste de luz entre tejados", "Utility pole among rooftops")],
    ],
  },

  /* ---------------------------- MONTAJES ---------------------------- */
  {
    id: "cuando-los-pajaros-cantaban",
    categoria: "montajes",
    titulo: { es: "Cuando los pájaros cantaban", en: "When the birds sang" },
    resumen: { es: "Instalación artística para la Semana Internacional de la Comunicación.", en: "Art installation for the International Communication Week." },
    texto: {
      es: ["Instalación artística propuesta para la Semana Internacional de la Comunicación «Polifonías de la verdad».", "Proyecto de co-creación académica entre profesores y estudiantes del programa de Comunicación Visual de la Facultad de Ciencias de la Comunicación de UNIMINUTO, Bogotá, Colombia."],
      en: ["An art installation for the International Communication Week “Polyphonies of truth”.", "An academic co-creation project between teachers and students of the Visual Communication programme at UNIMINUTO, Bogotá, Colombia."],
    },
    hice: { es: ["Instalación", "Montaje", "Co-creación"], en: ["Installation", "Set-up", "Co-creation"] },
    behance: { url: "https://www.behance.net/gallery/154148039/CUANDO-LOS-PAJAROS-CANTABAN" },
    filas: [
      [foto("pajaros/portada", 1600, 914, "Portada del proyecto Cuando los pájaros cantaban", "Cover of the project When the birds sang")],
      [foto("pajaros/modulos-blancos", 1600, 914, "Módulos tejidos en lana blanca", "Modules woven in white wool")],
      [foto("pajaros/modulos-de-colores", 1600, 915, "Módulos tejidos en lana de colores", "Modules woven in coloured wool")],
      [foto("pajaros/tejidos", 1200, 900, "Mandalas de lana de colores", "Coloured wool mandalas")],
      [foto("pajaros/montaje-1", 1600, 914, "Montaje de la instalación: grullas y tejidos", "Setting up the installation: cranes and weavings")],
      [foto("pajaros/montaje-2", 1600, 914, "Montaje de la instalación: pasillo con grullas", "Setting up the installation: corridor with cranes")],
      [foto("pajaros/montaje-3", 1600, 915, "Montaje de la instalación: grullas azules y amarillas", "Setting up the installation: blue and yellow cranes")],
      [foto("pajaros/montaje-4", 1600, 914, "Montaje de la instalación: grullas en el piso", "Setting up the installation: cranes on the floor")],
      [foto("pajaros/instalacion", 1600, 914, "Vista de la instalación terminada", "View of the finished installation")],
      [foto("pajaros/equipo", 1600, 1067, "Equipo de la instalación", "The installation team"), foto("pajaros/vitral", 504, 896, "Ventanal con papeles de colores", "Window with coloured papers")],
      [foto("pajaros/grullas", 900, 1200, "Grullas de papel colgadas en la instalación", "Paper cranes hanging in the installation"), foto("pajaros/mandalas", 900, 1200, "Mandalas tejidos en el techo", "Woven mandalas on the ceiling")],
      [foto("pajaros/reconciliar", 896, 598, "Fotografía con la palabra Reconciliar", "Photograph with the word Reconciliar")],
      [foto("pajaros/telas", 1200, 900, "Telas translúcidas y bancos de colores", "Translucent fabrics and colourful benches"), foto("pajaros/pasillo", 922, 1383, "Pasillo con grullas de colores", "Corridor with colourful cranes")],
    ],
  },
  {
    id: "inter-fas-c-es",
    categoria: "montajes",
    titulo: "INTER FAS(C)ES",
    resumen: { es: "Instalación inmersiva para la Muestra Jaguar 2023 de UNIMINUTO.", en: "Immersive installation for UNIMINUTO's Muestra Jaguar 2023." },
    texto: {
      es: ["Parte de la instalación «INTER FAS(C)ES» para la Muestra Jaguar 2023 de UNIMINUTO. Colaboré en la creación y el montaje de la exposición, en equipo."],
      en: ["Part of the “INTER FAS(C)ES” installation for UNIMINUTO's Muestra Jaguar 2023. I collaborated on creating and setting up the exhibition as part of a team."],
    },
    hice: { es: ["Instalación", "Montaje", "Iluminación"], en: ["Installation", "Set-up", "Lighting"] },
    filas: [
      [foto("inter-fas-c-es/craneo", 1600, 900, "Cráneo animal iluminado en violeta", "Animal skull lit in violet")],
      [foto("inter-fas-c-es/panoramica", 1600, 800, "Panorámica de la instalación en luz violeta", "Panorama of the installation in violet light")],
      [foto("inter-fas-c-es/sala", 1200, 900, "Sala con ramas y luces de colores", "Room with branches and coloured lights")],
      [foto("inter-fas-c-es/plumas", 1120, 630, "Detalle de plumas", "Detail of feathers")],
      [foto("inter-fas-c-es/cielo", 720, 1280, "Proyección de un cielo sobre la sala", "Sky projected over the room"), foto("inter-fas-c-es/entrada", 900, 1600, "Marcos colgantes en luz roja y azul", "Hanging frames in red and blue light")],
    ],
  },
];
