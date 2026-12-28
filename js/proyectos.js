/* ==========================================================================
   PROYECTOS DE DIANA
   --------------------------------------------------------------------------
   Esta lista alimenta la grilla de proyectos.html y cada página de detalle
   (proyecto.html?p=ID). Para agregar un proyecto se copia un bloque y se
   cambian sus datos; no hay que tocar nada más.

   Campos
     id         identificador para el enlace, sin espacios ni tildes
     categoria  branding | editorial | ilustracion | fotografia | montajes
     titulo     texto, o { es, en } si cambia según el idioma
     resumen    una frase para la grilla
     texto      párrafos para la página de detalle
     hice       disciplinas (las pastillas de la barra lateral)
     enlaces    opcional: [texto o { es, en }, dirección]
     filas      galería: cada [ ] interno es una fila de imágenes

   foto(ruta, ancho, alto, descripción): la ruta parte de images/ y las medidas
   reales evitan que la página salte mientras cargan las imágenes.
   La primera foto de la primera fila es también la portada en la grilla.
   ========================================================================== */

const foto = (ruta, ancho, alto, alt) => ({ src: `images/${ruta}.jpg`, ancho, alto, alt });
const video = (ruta, ancho, alto, alt, poster) => ({ src: `videos/${ruta}.mp4`, ancho, alto, alt, poster: `images/${poster}.jpg`, esVideo: true });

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
      [foto("mi-proyecto/portada", 1200, 1200, "Descripción de la imagen")],
    ],
  },
  ------------------------------------------------------------------------------------- */

  /* ---------------------------- BRANDING ---------------------------- */
  {
    id: "fundacion-rafael-pombo",
    categoria: "branding",
    titulo: "Fundación Rafael Pombo",
    resumen: { es: "Piezas para redes, eventos y Feria del Libro de la fundación dedicada a la obra de Rafael Pombo.", en: "Social media, event and Book Fair pieces for the foundation devoted to Rafael Pombo's work." },
    texto: {
      es: ["Participé en la creación y edición de contenido diverso: videos, ilustraciones y fotografías. Diagramé la revista mensual «Panteón Literario», desarrollé piezas gráficas y creé contenido para redes sociales.", "También cubrí eventos, asistí en talleres pedagógicos para niños, redacté artículos y modelé en 3D. Creé el material gráfico de la fundación para la Feria del Libro en Corferias.", "Hice completo el video «Taller de formación ONG CEDAL» (2024): dirección, grabación, ilustración, diagramación, edición y publicación."],
      en: ["I took part in creating and editing all kinds of content: videos, illustrations and photographs. I laid out the monthly magazine “Panteón Literario”, designed graphic pieces and created social media content.", "I also covered events, assisted in children's workshops, wrote articles and modelled in 3D. I created the foundation's graphic material for the Bogotá Book Fair.", "I made the whole “Taller de formación ONG CEDAL” video (2024): direction, filming, illustration, layout, editing and publishing."],
    },
    hice: { es: ["Contenido para redes", "Diagramación", "Ilustración", "Modelado 3D", "Video"], en: ["Social content", "Layout", "Illustration", "3D modelling", "Video"] },
    enlaces: [[{ es: "Ver el video en YouTube", en: "Watch the video on YouTube" }, "https://www.youtube.com/watch?v=GIG-vQBO2gA"], ["Instagram @frafaelpombo", "https://www.instagram.com/frafaelpombo/?hl=es-la"]],
    filas: [
      [foto("rafael-pombo/metaverso-filbo", 1120, 1120, "Pombo en el Metaverso, pieza para FILBo 2024")],
      [foto("rafael-pombo/pombo-dinosaurio", 540, 540, "Rafael Pombo con disfraz de dinosaurio"), foto("rafael-pombo/arcoiris-de-emociones", 540, 540, "Taller Arcoíris de emociones")],
      [foto("rafael-pombo/experiencia-ecologica", 840, 840, "Experiencia Ecológica en la Filbo"), foto("rafael-pombo/literatura-en-familia", 840, 840, "Literatura en familia con Pombo en el Metaverso"), foto("rafael-pombo/que-es-el-metaverso", 840, 840, "¿Qué es el Metaverso?")],
      [foto("rafael-pombo/botones", 1552, 1203, "Botones con los personajes")],
      [foto("rafael-pombo/colombia-magica", 990, 1530, "Colombia mágica con Pombo"), foto("rafael-pombo/pombo-jurasico", 555, 857, "Pombo jurásico")],
      [foto("rafael-pombo/viajes-al-universo", 540, 540, "Taller Viajes al universo en un cohete"), foto("rafael-pombo/termometro-emocional", 540, 540, "Taller Termómetro emocional"), foto("rafael-pombo/celebracion-halloween", 540, 540, "Celebración de Halloween")],
      [foto("rafael-pombo/chiribiquete", 540, 540, "Parque Nacional Natural Serranía de Chiribiquete"), foto("rafael-pombo/tren-de-la-sabana", 432, 432, "Visita con Pombo: el Tren de la Sabana"), foto("rafael-pombo/pombo-metaverso", 540, 540, "Pombo en el Metaverso")],
    ],
  },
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
      [foto("alejandra-velez/radioteleton", 900, 900, "Pieza de la XXV Radioteletón Prensa 2024")],
      [foto("alejandra-velez/brochure-exterior", 1541, 780, "Brochure de la fundación, cara exterior")],
      [foto("alejandra-velez/brochure-interior", 873, 437, "Brochure de la fundación, cara interior")],
      [foto("alejandra-velez/ilustracion-flores", 1229, 1229, "Ilustración de una niña entre flores y mariposas"), foto("alejandra-velez/ilustracion-perfil", 992, 1404, "Ilustración de perfil con flores y mariposas")],
      [foto("alejandra-velez/brochures-impresos", 1120, 840, "Brochures impresos y empacados")],
    ],
  },
  {
    id: "logysto",
    categoria: "branding",
    titulo: "Logysto",
    resumen: { es: "Diseño, diagramación y contenido para una startup de logística.", en: "Design, layout and content for a logistics startup." },
    texto: {
      es: ["Trabajo de diseño, diagramación y creación de contenido para una startup de logística: piezas para el feed de Instagram y LinkedIn, GIFs, anuncios para Facebook y eBooks para generar contactos.", "También creé campañas para atraer nuevos aliados repartidores con vehículo propio."],
      en: ["Design, layout and content creation for a logistics startup: Instagram and LinkedIn feed pieces, GIFs, Facebook ads and lead-generation eBooks.", "I also created campaigns to attract new delivery partners with their own vehicles."],
    },
    hice: { es: ["Contenido para redes", "eBooks", "Animación", "Anuncios"], en: ["Social content", "eBooks", "Animation", "Ads"] },
    filas: [
      [foto("logysto/logysto-update", 612, 896, "Portada de Logysto Update"), foto("logysto/envios-nacionales", 710, 900, "Envíos nacionales desde la web de clientes")],
      [video("logysto-1", 720, 720, "Animación: tu vehículo, tu tiempo, tus ganancias", "logysto/video-1"), video("logysto-2", 720, 720, "Animación: alista tu carro este fin de semana", "logysto/video-2"), video("logysto-3", 406, 720, "Animación: ese espacio libre en tu casa", "logysto/video-3")],
      [foto("logysto/banner-update", 1600, 592, "Banner Logysto Update, febrero 2022")],
      [foto("logysto/portada-ebook", 1125, 1200, "Portada del eBook sobre bodegas urbanas"), foto("logysto/ebook-bodegas", 432, 768, "Historia para promocionar el eBook")],
      [foto("logysto/logistica-inteligente", 551, 713, "Logística inteligente"), foto("logysto/gana-mas-clientes", 1350, 1350, "Gana más clientes y expande tu negocio")],
    ],
  },

  {
    id: "itsumo-technologies",
    categoria: "branding",
    titulo: "Itsumo Technologies",
    resumen: { es: "Identidad visual para una empresa que mejora el diagnóstico de enfermedades en gatos.", en: "Visual identity for a company improving how diseases are diagnosed in cats." },
    texto: {
      es: ["Manual de marca completo para Itsumo Technologies, que usa tecnología para apoyar el diagnóstico felino.", "El logo dibuja un gato en descanso con líneas continuas. La línea inferior le da estabilidad y sostiene el nombre."],
      en: ["Complete brand manual for Itsumo Technologies, which uses technology to support feline diagnosis.", "The logo draws a resting cat with continuous lines. The bottom line gives it stability and holds the name."],
    },
    hice: { es: ["Logo", "Manual de marca", "Paleta y tipografía", "Aplicaciones"], en: ["Logo", "Brand manual", "Colour and type", "Applications"] },
    filas: [
      [foto("itsumo/productos", 1600, 900, "Bolsa, camiseta, gorra y pocillo con la marca Itsumo")],
      [foto("itsumo/portada", 1600, 900, "Portada del manual de identidad visual"), foto("itsumo/logotipo", 1600, 900, "Logotipo en negro y en color")],
      [foto("itsumo/construccion", 1600, 900, "Logotipo en blanco sobre negro y su explicación")],
      [foto("itsumo/negativo-positivo", 1600, 900, "Versiones en negativo y positivo"), foto("itsumo/usos", 1600, 900, "Usos correctos e incorrectos del logotipo")],
      [foto("itsumo/paleta", 1600, 900, "Paleta cromática"), foto("itsumo/tipografias", 1600, 900, "Tipografías Typo Round y Poppins")],
      [foto("itsumo/papeleria", 1600, 900, "Piezas de papelería y empaque")],
      [foto("itsumo/nosotros", 1600, 900, "Página Nosotros del manual, con un gato negro ilustrado")],
    ],
  },
  {
    id: "anawa-project",
    categoria: "branding",
    titulo: "ANAWA Project",
    resumen: { es: "Piezas para la fundación que cuida a los animales de La Guajira.", en: "Pieces for the foundation that cares for animals in La Guajira." },
    texto: {
      es: ["ANAWA Project es una fundación que lleva atención veterinaria, esterilizaciones y educación a La Guajira, Colombia.", "Diseñé carruseles para Instagram, el carnet de vacunación y el certificado de voluntariado."],
      en: ["ANAWA Project is a foundation that brings veterinary care, sterilisation and education to La Guajira, Colombia.", "I designed Instagram carousels, the vaccination card and the volunteering certificate."],
    },
    hice: { es: ["Contenido para redes", "Carnet de vacunación", "Certificado"], en: ["Social content", "Vaccination card", "Certificate"] },
    enlaces: [["anawaproject.org", "https://www.anawaproject.org/es"], ["Instagram @anawa.project", "https://www.instagram.com/anawa.project/"]],
    filas: [
      [foto("anawa/criollos", 889, 1109, "Publicación: el perro criollo ya tiene reconocimiento oficial"), foto("anawa/viajar-y-ayudar", 889, 1109, "Publicación: ¿es posible viajar y ayudar?")],
      [foto("anawa/carnet-exterior", 1888, 1334, "Carnet de vacunación, cara exterior")],
      [foto("anawa/moni-amor", 889, 1109, "Publicación de adopción de Moni Amor"), foto("anawa/mayapo", 889, 1109, "Publicación de adopción de Mayapo")],
      [foto("anawa/carnet-interior", 1888, 1334, "Carnet de vacunación, cara interior")],
      [foto("anawa/alta-guajira", 889, 1109, "Publicación del viaje Misión Alta Guajira"), foto("anawa/rescata-animales", 889, 1109, "Publicación: cosas que solo entiende alguien que rescata animales")],
      [foto("anawa/certificado", 1888, 558, "Encabezado del certificado de voluntariado")],
    ],
  },
  {
    id: "proyecto-miauh",
    categoria: "branding",
    titulo: "Fundación Proyecto Miauh",
    resumen: { es: "Fotografía y piezas gráficas para promover la adopción responsable de gatos.", en: "Photography and graphic pieces promoting responsible cat adoption." },
    texto: {
      es: ["Fotografío a los gatos para resaltar su personalidad y crear una conexión que anime a adoptarlos.", "También diseño los carteles de adopción y las piezas de comunicación de la fundación, siguiendo su paleta y su identidad visual."],
      en: ["I photograph the cats to bring out their personality and create a connection that encourages adoption.", "I also design the adoption posters and the foundation's communication pieces, following its palette and visual identity."],
    },
    hice: { es: ["Fotografía", "Carteles de adopción", "Piezas para redes"], en: ["Photography", "Adoption posters", "Social media pieces"] },
    filas: [
      [foto("proyecto-miauh/portada", 1237, 2200, "Collage de Proyecto Miauh con gatos, cámara y fotografías"), foto("proyecto-miauh/adopcion", 1237, 2200, "Convocatoria y cartel de adopción en un celular")],
      [foto("proyecto-miauh/voluntariado", 1237, 2200, "Piezas de voluntariado y consejos"), foto("proyecto-miauh/galeria", 1237, 2200, "Retratos de gatos en adopción")],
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
    filas: [
      [foto("hurakan/portada", 1080, 1350, "Portada del proyecto con el escritor Germán Castro Caycedo"), foto("hurakan/moodboard", 1080, 1350, "Moodboard: el toro y el huracán")],
      [foto("hurakan/significado", 1080, 1350, "Significado visual del logo"), foto("hurakan/paleta", 1080, 1350, "Logo, paleta cromática y tipografías")],
      [foto("hurakan/versiones", 1080, 1350, "Versiones del logo"), foto("hurakan/aplicaciones", 1080, 1350, "Aplicaciones de la marca")],
    ],
  },
  {
    id: "poker",
    categoria: "branding",
    titulo: "Poker",
    resumen: { es: "Ejercicio académico de publicidad con la cerveza Poker.", en: "Student advertising exercise featuring Poker beer." },
    texto: {
      es: ["Proyecto académico: dos piezas gráficas y un video corto sobre la amistad. En una de ellas la lata lleva una de mis ilustraciones."],
      en: ["Student project: two graphic pieces and a short video about friendship. In one of them the can carries one of my illustrations."],
    },
    hice: { es: ["Publicidad", "Ilustración", "Diseño gráfico"], en: ["Advertising", "Illustration", "Graphic design"] },
    enlaces: [[{ es: "Video en Behance", en: "Video on Behance" }, "https://www.behance.net/gallery/163243305/Poker"]],
    filas: [[foto("poker/amiga-date-cuenta", 454, 454, "Lata de Poker con ilustración y el texto Amiga, date cuenta"), foto("poker/en-las-buenas", 454, 454, "Dos latas de Poker y el texto En las buenas y en las malas")]],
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
    filas: [[foto("mediaciones/edicion-25", 700, 1129, "Portada de Mediaciones, edición 25"), foto("mediaciones/edicion-26", 612, 792, "Portada de Mediaciones, edición 26")]],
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
    enlaces: [[{ es: "Presentación completa en Behance", en: "Full presentation on Behance" }, "https://www.behance.net/gallery/247137083/Diagramacion-acreditacion-TCGR"]],
    filas: [
      [foto("tcgr/marca", 1600, 1000, "Lámina con el logo de Tecnología en Comunicación Gráfica")],
      [foto("tcgr/portada", 1600, 1000, "Portada de la autoevaluación 2020"), foto("tcgr/genesis", 1600, 1000, "Infografía La génesis del programa")],
      [foto("tcgr/proposito", 1600, 1000, "Infografía de propósitos de formación con un cerebro de colores")],
      [foto("tcgr/perfil-profesional", 1600, 1000, "Infografía del perfil profesional"), foto("tcgr/perfil-ocupacional", 1600, 1000, "Infografía del perfil ocupacional")],
      [foto("tcgr/areas", 1600, 1000, "Infografía de las áreas del programa"), foto("tcgr/mision", 1600, 1000, "Infografía de la misión")],
      [foto("tcgr/hitos", 1600, 1000, "Línea de tiempo con los hitos del programa")],
      [foto("tcgr/formacion", 1600, 1000, "Infografía de formación integral"), foto("tcgr/estrategias", 1600, 1000, "Infografía de estrategias de proyección social")],
    ],
  },
  {
    id: "afiches",
    categoria: "editorial",
    titulo: { es: "Afiches y piezas gráficas", en: "Posters and graphic pieces" },
    resumen: { es: "Selección de afiches culturales, académicos y personales.", en: "A selection of cultural, academic and personal posters." },
    texto: {
      es: ["En este apartado encontrarás diferentes piezas gráficas de algunos trabajos, tanto personales como profesionales, que he diagramado."],
      en: ["Here you'll find graphic pieces from some of the personal and professional work I've designed."],
    },
    hice: { es: ["Afiche", "Diagramación", "Ilustración"], en: ["Poster", "Layout", "Illustration"] },
    filas: [
      [foto("afiches/cuento-y-poesia", 1016, 1323, "Afiche del XXXIII Concurso Nacional Universitario de Cuento Corto y Poesía"), foto("afiches/educacion-transforma", 713, 1102, "Afiche La Educación Transforma y Desarrolla")],
      [foto("afiches/xavidxs", 1253, 821, "Composición tipográfica en rojo y negro")],
      [foto("afiches/jaime-garzon", 780, 1052, "Portada con retrato de Jaime Garzón"), foto("afiches/we-cam-fest", 792, 1224, "Afiche de We Cam Fest"), foto("afiches/converse", 972, 1296, "Afiche Es mi escape, es mi vida")],
      [foto("afiches/oceana", 726, 1013, "Afiche Océanos, mares despejados"), foto("afiches/comunicacion-corporativa", 747, 1077, "Afiche de socialización de proyectos")],
      [foto("afiches/los-tiempos", 504, 703, "Afiche tipográfico sobre fondo negro"), foto("afiches/huella", 504, 502, "Huella formada con tipografía"), foto("afiches/redimi2", 455, 640, "Afiche de concierto Redimi2")],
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
      [foto("aquelarre/afiche-1", 990, 1530, "Afiche El Aquelarre, versión en rojo")],
      [foto("aquelarre/afiche-2", 990, 1530, "Afiche El Aquelarre, versión en gris"), foto("aquelarre/afiche-3", 990, 1530, "Afiche El Aquelarre, versión en negro")],
    ],
  },

  /* --------------------------- ILUSTRACIÓN -------------------------- */
  {
    id: "byoga",
    categoria: "ilustracion",
    titulo: "Byōga",
    resumen: { es: "Ilustraciones psicodélicas para dar a conocer la vulneración de los animales silvestres.", en: "Psychedelic illustrations raising awareness of the harm done to wild animals." },
    texto: {
      es: ["Byōga significa «vida» u «organismo vivo». El proyecto parte de un problema: no hay suficiente visibilidad gráfica sobre el maltrato animal y la vulneración de animales silvestres.", "Su objetivo es dar a conocer la importancia de los animales silvestres, así como el maltrato y el cuidado hacia los animales domésticos, mediante ilustraciones coloridas y psicodélicas."],
      en: ["Byōga stands for “life” or “living organism”. The project starts from a problem: there isn't enough visual awareness of animal abuse and the harm done to wild animals.", "Its goal is to highlight the importance of wild animals, and the abuse and care of domestic ones, through colourful, psychedelic illustrations."],
    },
    hice: { es: ["Ilustración", "Merchandising", "Concepto"], en: ["Illustration", "Merchandising", "Concept"] },
    filas: [
      [foto("byoga/chimpance", 674, 536, "Ilustración psicodélica de un chimpancé")],
      [foto("byoga/ballena", 1566, 948, "Ilustración psicodélica de una ballena")],
      [foto("byoga/rana", 978, 818, "Ilustración de una rana"), foto("byoga/oso", 742, 990, "Ilustración de un oso de anteojos")],
      [foto("byoga/camiseta", 817, 541, "Camiseta con ilustración de Byōga")],
      [foto("byoga/pocillo", 638, 423, "Pocillo con ilustración de Byōga"), foto("byoga/cojin", 640, 447, "Cojín con la rana de Byōga")],
      [foto("byoga/guacamaya", 720, 990, "Ilustración de una guacamaya en vuelo"), foto("byoga/felino", 429, 555, "Ilustración de un felino"), foto("byoga/buzo", 408, 441, "Buzo con el oso de anteojos")],
      [foto("byoga/morral", 572, 433, "Morral con ilustración de un oso"), foto("byoga/tapabocas", 553, 420, "Tapabocas con textura de Byōga")],
      [foto("byoga/gorila", 1115, 1422, "Ilustración de un gorila en primer plano")],
    ],
  },
  {
    id: "caricatura-de-opinion",
    categoria: "ilustracion",
    titulo: { es: "Caricatura de opinión", en: "Editorial cartoons" },
    resumen: { es: "Humor gráfico sobre la realidad colombiana, publicado en El Espectador.", en: "Graphic humour about Colombian current affairs, published in El Espectador." },
    texto: {
      es: ["Caricaturas de opinión firmadas como Nana Carvajal. Dos de ellas fueron publicadas en la sección Caricaturas del lector de El Espectador, el 25 de diciembre de 2019 y el 18 de julio de 2021."],
      en: ["Editorial cartoons signed as Nana Carvajal. Two of them were published in El Espectador's readers' cartoons section, on 25 December 2019 and 18 July 2021."],
    },
    hice: { es: ["Caricatura", "Humor gráfico", "Ilustración"], en: ["Cartoon", "Graphic humour", "Illustration"] },
    enlaces: [
      ["El Espectador, 2021", "https://www.elespectador.com/opinion/lectores/caricaturas-del-lector/victimas-de-violencia-sexual-por-nana-carvajal/"],
      ["El Espectador, 2019", "https://www.elespectador.com/opinion/lectores/caricaturas-del-lector/diana-carvajal-garcia-cartoon-897081/"],
    ],
    filas: [
      [foto("caricatura/setenta-mil-millones", 1512, 1512, "Caricatura: ¿Dónde están los 70 mil millones?")],
      [foto("caricatura/victimas-de-violencia", 945, 945, "Caricatura sobre víctimas de violencia sexual"), foto("caricatura/pueblo-masacrado", 756, 756, "Caricatura: Colombia con P de pueblo masacrado")],
      [foto("caricatura/colombia-con-p-de-paro", 960, 1320, "Caricatura: Colombia con P de paro"), foto("caricatura/alfredo-molano", 990, 1530, "Caricatura homenaje a Alfredo Molano"), foto("caricatura/muerte-en-combate", 720, 990, "Caricatura: Muerte en combate")],
      [foto("caricatura/no-mas-violencia", 990, 720, "Caricatura: No más violencia, terror ni fanatismo")],
      [foto("caricatura/no-luches-mas", 945, 945, "Ilustración: No luches más por esa persona"), foto("caricatura/vineta", 1134, 1134, "Viñeta en blanco y negro")],
      [foto("caricatura/impreso-el-espectador", 480, 640, "Caricatura impresa en el periódico")],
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
      [foto("aves/duotambo", 990, 1530, "Portada de Duotambo, tu amigo nocturno")],
      [foto("aves/infografia", 1560, 1087, "Infografía del currucutú común")],
      [foto("aves/folleto", 1560, 1087, "Páginas del folleto educativo sobre el búho")],
      [foto("aves/mujer-buho", 990, 1027, "Ilustración de una mujer con máscara de búho"), foto("aves/currucutu", 990, 720, "Ilustración del rostro del currucutú")],
      [foto("aves/libreta", 886, 591, "Libreta con patrón de búhos"), foto("aves/pocillo", 709, 1064, "Pocillo con patrón de búhos"), foto("aves/chaqueta", 740, 1260, "Chaqueta pintada con un búho")],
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
    filas: [
      [foto("doncellas/portada", 1294, 2000, "Portada de Las doncellas perversas"), foto("doncellas/historia", 1294, 2000, "Página con la historia")],
      [foto("doncellas/rosa-perversa", 1600, 2000, "Personaje: la Rosa Perversa"), foto("doncellas/belica-carmesi", 1600, 2000, "Personaje: la Bélica Carmesí"), foto("doncellas/inquisidora", 1600, 2000, "Personaje: la Inquisidora Guadalupana")],
      [foto("doncellas/comic-1", 1294, 2000, "Primera página del cómic"), foto("doncellas/comic-2", 1294, 2000, "Segunda página del cómic")],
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
    enlaces: [[{ es: "Video en Behance", en: "Video on Behance" }, "https://www.behance.net/gallery/132840941/Historia-Barrio-Minuto-de-Dios"]],
    filas: [[foto("barrio-minuto/victor-jaimes", 1163, 1600, "Caricatura de Víctor Jaimes sobre fondo amarillo")]],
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
    filas: [
      [foto("ilustracion/mujer-y-gato", 1134, 1134, "Mujer de pelo negro con un gato entre plantas")],
      [foto("ilustracion/mural-de-personajes", 1152, 648, "Mural de personajes en blanco, negro y rojo")],
      [foto("ilustracion/retrato-amarillo", 765, 990, "Retrato de un joven sobre fondo amarillo"), foto("ilustracion/los-odio-a-todos", 945, 945, "Los odio a todos")],
      [foto("ilustracion/pareja", 1067, 602, "Retrato de pareja")],
      [foto("ilustracion/reina-del-bosque", 756, 756, "Personaje con corona rodeado de plantas"), foto("ilustracion/nube-arcoiris", 567, 567, "Nube con arco de arcoíris"), foto("ilustracion/abrazo", 567, 567, "Abrazo sobre fondo amarillo")],
      [foto("ilustracion/gato-de-cheshire", 792, 612, "Gato de Cheshire en mosaico de colores")],
      [foto("ilustracion/gato-naranja", 567, 567, "Gato naranja y negro"), foto("ilustracion/gatito", 567, 567, "Cuando tu opinión sea un gatito me la das"), foto("ilustracion/wandavision", 567, 567, "Homenaje a WandaVision")],
    ],
  },

  /* --------------------------- FOTOGRAFÍA --------------------------- */
  {
    id: "fotografia-de-retrato",
    categoria: "fotografia",
    titulo: { es: "Fotografía de retrato", en: "Portrait photography" },
    resumen: { es: "Retratos de estudio, luz natural y calle.", en: "Studio, natural-light and street portraits." },
    texto: {
      es: ["Retrato de estudio, experimental y documental: desde personajes cubiertos de flores hasta escenas en la calle."],
      en: ["Studio, experimental and documentary portraiture: from characters covered in flowers to scenes on the street."],
    },
    hice: { es: ["Fotografía", "Retoque", "Dirección de arte"], en: ["Photography", "Retouching", "Art direction"] },
    filas: [
      [foto("retrato/flora-1", 1600, 900, "Retrato de mujer con corona de flores sobre fondo negro")],
      [foto("retrato/flora-2", 978, 1600, "Retrato vertical con flores"), foto("retrato/flora-3", 1040, 1569, "Retrato entre follaje con flores en el rostro")],
      [foto("retrato/pintura-azul", 1037, 1556, "Retrato con pintura corporal azul"), foto("retrato/doble-exposicion", 720, 923, "Retrato en doble exposición"), foto("retrato/fuego", 567, 756, "Retrato con fuego")],
      [foto("retrato/tambor", 1200, 1600, "Hombre tocando un tambor en la calle"), foto("retrato/telefono", 1200, 1600, "Joven hablando por teléfono público")],
      [foto("retrato/humo", 1556, 1037, "Figura con humo en luz violeta")],
      [foto("retrato/estudio", 908, 1210, "Retrato de estudio en blanco y negro"), foto("retrato/corona-de-flores", 908, 1210, "Retrato con flores en el pelo"), foto("retrato/perfil", 908, 1210, "Perfil sonriente en blanco y negro")],
      [foto("retrato/calle", 1037, 1556, "Escena de calle en blanco y negro"), foto("retrato/torre", 908, 1210, "Retrato junto a una torre")],
      [foto("retrato/retratista", 1210, 908, "Retratista callejera pintando")],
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
    filas: [
      [foto("antropogenico/flores-2", 1600, 1236, "Retrato con flores sobre fondo negro")],
      [foto("antropogenico/retrato-1", 1236, 1600, "Retrato de frente con corona de flores"), foto("antropogenico/retrato-3", 1236, 1600, "Retrato con la mirada baja y flores en el pelo")],
      [foto("antropogenico/follaje", 1600, 1236, "Retrato acostada entre follaje")],
      [foto("antropogenico/retrato-2", 1236, 1600, "Retrato con una flor en la boca"), foto("antropogenico/portada", 1236, 1600, "Portada de la serie")],
      [foto("antropogenico/flores-1", 1600, 1236, "Retrato entre flores blancas y rojas")],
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
      [foto("alimentos/calabazas-y-ajos", 1600, 1200, "Calabazas y ajos sobre fondo oscuro")],
      [foto("alimentos/calabazas", 908, 1210, "Calabazas pequeñas sobre bandeja"), foto("alimentos/fria-tentacion", 768, 1056, "Bebida fría con crema")],
      [foto("alimentos/torta-de-frambuesa", 1268, 996, "Torta de chocolate con frambuesas")],
      [foto("alimentos/manzanas", 908, 1210, "Manzanas verdes"), foto("alimentos/zanahorias", 908, 1210, "Zanahorias")],
      [foto("alimentos/frambuesas", 1556, 1037, "Frambuesas con azúcar"), foto("alimentos/calabaza", 1210, 908, "Calabazas en penumbra")],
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
    filas: [
      [foto("arquitectura/escalera-roja", 1210, 1558, "Escalera de caracol roja vista desde arriba")],
      [foto("arquitectura/torres-del-parque", 1600, 1197, "Torres de ladrillo contra el cielo azul")],
      [foto("arquitectura/palacio", 905, 1210, "Edificio de piedra con cielo azul"), foto("arquitectura/cristal", 908, 1210, "Fachada de cristal en blanco y negro")],
      [foto("arquitectura/torre-en-contrapicado", 1210, 908, "Torre en contrapicado"), foto("arquitectura/concreto", 1600, 1200, "Volumen de concreto contra las nubes")],
      [foto("arquitectura/antifaz", 1600, 1197, "Ciudad vista a través de una estructura con forma de antifaz")],
      [foto("arquitectura/catedral", 1037, 1556, "Torres de una catedral"), foto("arquitectura/nubes", 1107, 1600, "Torre entre nubes"), foto("arquitectura/cupula", 905, 1210, "Cúpula de vidrio")],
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
    filas: [
      [foto("pajaros/grullas", 900, 1200, "Grullas de papel colgadas en la instalación"), foto("pajaros/mandalas", 900, 1200, "Mandalas tejidos en el techo")],
      [foto("pajaros/tejidos", 1200, 900, "Mandalas de lana de colores")],
      [foto("pajaros/pasillo", 922, 1383, "Pasillo con grullas de colores"), foto("pajaros/vitral", 504, 896, "Ventanal con papeles de colores")],
      [foto("pajaros/telas", 1200, 900, "Telas translúcidas y bancos de colores"), foto("pajaros/reconciliar", 896, 598, "Fotografía con la palabra Reconciliar")],
    ],
  },
  {
    id: "inter-fas-c-es",
    categoria: "montajes",
    titulo: "INTER FAS(C)ES",
    resumen: { es: "Instalación inmersiva para la Muestra Jaguar 2023 de UNIMINUTO.", en: "Immersive installation for UNIMINUTO's Muestra Jaguar 2023." },
    texto: {
      es: ["Parte de la instalación «INTER FAS-C-ES» para la Muestra Jaguar 2023 de UNIMINUTO. Colaboré en la creación y el montaje de la exposición, en equipo."],
      en: ["Part of the “INTER FAS-C-ES” installation for UNIMINUTO's Muestra Jaguar 2023. I collaborated on creating and setting up the exhibition as part of a team."],
    },
    hice: { es: ["Instalación", "Montaje", "Iluminación"], en: ["Installation", "Set-up", "Lighting"] },
    filas: [
      [foto("inter-fas-c-es/sala", 1200, 900, "Sala con ramas y luces de colores")],
      [foto("inter-fas-c-es/panoramica", 1600, 800, "Panorámica de la instalación en luz violeta")],
      [foto("inter-fas-c-es/cielo", 720, 1280, "Proyección de un cielo sobre la sala"), foto("inter-fas-c-es/entrada", 900, 1600, "Marcos colgantes en luz roja y azul")],
      [foto("inter-fas-c-es/craneo", 1600, 900, "Cráneo animal iluminado en violeta")],
      [foto("inter-fas-c-es/plumas", 1120, 630, "Detalle de plumas")],
    ],
  },
];
