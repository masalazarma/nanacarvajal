/* ==========================================================================
   PÁGINAS DE SERVICIOS
   --------------------------------------------------------------------------
   Cada bloque es una página: servicios/ID.html y en/servicios/ID.html.
     id           el mismo de "pagina" en la lista SERVICIOS de js/partes.js
     titulo       título principal de la página y el que muestra Google
     descripcion  la frase que muestra Google debajo del título
     texto        párrafos. Solo datos que Diana pueda respaldar
     incluye      lista. Sin ella, se usa la de SERVICIOS (su tarifario)
     proyectos    id de los proyectos de js/proyectos.js que lo demuestran
   Después de cambiar algo:  node herramientas/generar.mjs
   ========================================================================== */
export const PAGINAS_SERVICIO = [
  {
    id: "identidad-corporativa",
    titulo: { es: "Diseño de logo e identidad corporativa en Manizales", en: "Logo and brand identity design in Manizales" },
    descripcion: {
      es: "Diseño de logo, manual de marca, paleta y tipografías en Manizales, Colombia, y a distancia. Mira las marcas de Itsumo Technologies y Hurakán.",
      en: "Logo, brand guidelines, palette and typeface design in Manizales, Colombia, and remotely. See the Itsumo Technologies and Hurakán brands.",
    },
    texto: {
      es: [
        "Soy Diana Carvajal, diseñadora visual en Manizales. Diseño el logo, la paleta, las tipografías y el manual que una marca necesita para verse igual en todas partes.",
        "Creé el manual de marca completo de Itsumo Technologies, desde el logotipo hasta el tono de voz. También diseñé la marca Hurakán, de la agencia de propiedad intelectual del escritor Germán Castro Caycedo.",
      ],
      en: [
        "I'm Diana Carvajal, a visual designer in Manizales, Colombia. I design the logo, palette, typefaces and guidelines a brand needs to look the same everywhere.",
        "I created the full brand guidelines for Itsumo Technologies, from the logo to the tone of voice. I also designed the Hurakán brand, for the intellectual property agency of writer Germán Castro Caycedo.",
      ],
    },
    proyectos: ["itsumo-technologies", "hurakan", "fundacion-alejandra-velez"],
  },
  {
    id: "ilustracion",
    titulo: { es: "Ilustración y caricatura en Manizales", en: "Illustration and cartoons in Manizales" },
    descripcion: {
      es: "Ilustradora en Manizales, Colombia: personajes, ilustración infantil, infografías ilustradas y caricaturas personalizadas. También trabaja a distancia.",
      en: "Illustrator in Manizales, Colombia: characters, children's illustration, illustrated infographics and custom caricatures. Remote work available.",
    },
    texto: {
      es: [
        "Soy Diana Carvajal, ilustradora en Manizales. Dibujo personajes, retratos, cómics, infografías y caricaturas a la medida de cada idea.",
        "Dos de mis caricaturas salieron en Caricaturas del lector de El Espectador, en 2019 y 2021. Tengo diplomados en Humor Gráfico y en Ilustración.",
      ],
      en: [
        "I'm Diana Carvajal, an illustrator in Manizales, Colombia. I draw characters, portraits, comics, infographics and caricatures to fit each idea.",
        "Two of my cartoons appeared in El Espectador's readers' cartoons section, in 2019 and 2021. I hold diplomas in Graphic Humour and Illustration.",
      ],
    },
    proyectos: ["caricatura-de-opinion", "aves-del-territorio", "las-doncellas-perversas", "byoga", "retratos-y-personajes"],
  },
  {
    id: "diseno-editorial",
    titulo: { es: "Diseño editorial y diagramación en Manizales", en: "Editorial and layout design in Manizales" },
    descripcion: {
      es: "Diagramación de libros, revistas, periódicos, afiches y folletos en Manizales, Colombia, y a distancia, con archivos listos para imprenta.",
      en: "Layout of books, magazines, newspapers, posters and leaflets in Manizales, Colombia, and remotely, with print-ready files.",
    },
    texto: {
      es: [
        "Soy Diana Carvajal, diseñadora editorial en Manizales. Diagramo libros, revistas, periódicos, afiches y folletos, y entrego los archivos listos para imprenta.",
        "En El Tiempo diagramé cerca de 4 páginas por edición en dos secciones del periódico. También diagramé la revista «Panteón Literario» de la Fundación Rafael Pombo y el libro «Memorias de Periodismo en UNIMINUTO».",
      ],
      en: [
        "I'm Diana Carvajal, an editorial designer in Manizales, Colombia. I lay out books, magazines, newspapers, posters and leaflets, and deliver print-ready files.",
        "At El Tiempo I laid out around 4 pages per issue across two sections of the newspaper. I also laid out the Rafael Pombo Foundation's magazine “Panteón Literario” and the book “Memorias de Periodismo en UNIMINUTO”.",
      ],
    },
    proyectos: ["diagramacion", "mediaciones", "acreditacion-tcgr", "el-aquelarre"],
  },
  {
    id: "redes-sociales",
    titulo: { es: "Diseño para redes sociales en Manizales", en: "Social media design in Manizales" },
    descripcion: {
      es: "Posts, carruseles, plantillas y parrilla de contenidos para tu marca, desde Manizales, Colombia, y a distancia. Mira piezas para Logysto y otras marcas.",
      en: "Posts, carousels, templates and content calendars for your brand, from Manizales, Colombia, and remotely. See pieces for Logysto and other brands.",
    },
    texto: {
      es: [
        "Soy Diana Carvajal, diseñadora visual en Manizales. Planeo y diseño el contenido de redes para que cada publicación se reconozca como parte de tu marca.",
        "Para Logysto diseñé piezas, GIFs y anuncios de Facebook, Instagram y LinkedIn. También he creado contenido para la Fundación Rafael Pombo, ANAWA Project y Proyecto Miauh.",
      ],
      en: [
        "I'm Diana Carvajal, a visual designer in Manizales, Colombia. I plan and design social media content so that every post is recognisable as part of your brand.",
        "For Logysto I designed pieces, GIFs and ads for Facebook, Instagram and LinkedIn. I've also created content for the Rafael Pombo Foundation, ANAWA Project and Proyecto Miauh.",
      ],
    },
    proyectos: ["logysto", "fundacion-rafael-pombo", "anawa-project", "proyecto-miauh"],
  },
  {
    id: "fotografia",
    titulo: { es: "Fotografía de retrato y producto en Manizales", en: "Portrait and product photography in Manizales" },
    descripcion: {
      es: "Fotografía de retrato, alimentos, producto y arquitectura en Manizales, Colombia, con retoque. Mira las series de Diana Carvajal.",
      en: "Portrait, food, product and architectural photography in Manizales, Colombia, with retouching. See Diana Carvajal's series.",
    },
    texto: {
      es: [
        "Soy Diana Carvajal, diseñadora visual y fotógrafa en Manizales. Hago retratos y fotografía de alimentos, producto y arquitectura, y retoco las imágenes.",
        "Como también diseño, puedo llevar las fotos a la pieza final. Para Proyecto Miauh fotografío a los gatos y diseño sus carteles de adopción.",
      ],
      en: [
        "I'm Diana Carvajal, a visual designer and photographer in Manizales, Colombia. I take portraits and food, product and architectural photographs, and retouch the images.",
        "As I'm also a designer, I can take the photos through to the finished piece. For Proyecto Miauh I photograph the cats and design their adoption posters.",
      ],
    },
    incluye: {
      es: ["Retratos", "Alimentos y producto", "Arquitectura", "Dirección de arte y retoque"],
      en: ["Portraits", "Food and product", "Architecture", "Art direction and retouching"],
    },
    proyectos: ["fotografia-de-retrato", "fotografia-de-alimentos", "fotografia-arquitectonica", "proyecto-miauh"],
  },
];
