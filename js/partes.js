/* ==========================================================================
   PARTES COMPARTIDAS
   --------------------------------------------------------------------------
   Encabezado, menú, contacto y pie se escriben UNA sola vez acá.
   herramientas/generar.mjs los copia en el HTML de cada página, para que
   también los lean los buscadores y las IA que no ejecutan JavaScript.
   Si cambia el correo, un enlace o el texto del pie, se cambia solo acá y se
   ejecuta el generador.

   Idiomas: el español va escrito normal y el inglés en el atributo data-en
   (data-en-alt, data-en-aria-label y data-en-placeholder para esos atributos).
   Las páginas en inglés están en la carpeta en/ y usan estos mismos archivos.
   ========================================================================== */

// Marca que hay JavaScript, para que el CSS pueda ocultar y animar elementos
document.documentElement.classList.add("js");

/* --- Dónde está esta página ---
   data-raiz    camino hasta la carpeta principal (css, js, images)
   data-base    camino hasta el inicio de este idioma (la principal o en/)
   data-pagina  nombre de la página, igual en los dos idiomas */
const { raiz: RAIZ = "", base: BASE = "", pagina: PAGINA = "index.html" } = document.documentElement.dataset;

/* --- Idioma: lo define <html lang> de cada página --- */
const Idioma = {
  actual: document.documentElement.lang === "en" ? "en" : "es",

  /* Elige el texto de un objeto { es, en } */
  t(texto) { return typeof texto === "string" ? texto : texto[this.actual]; },
};

/* --- Datos de contacto de Diana. El teléfono NO se publica: se contacta por correo ---
   formspree: ID del formulario de formspree.io (lo que va después de /f/). Con
   el ID, los mensajes llegan directo; vacío, se abre el correo del visitante.
   portafolio: galería a la que llevan los proyectos sin una propia en Behance. */
const CONTACTO = {
  correo: "diacarvajalgarcia@gmail.com",
  formspree: "xnpvwkwv",
  behance: "https://www.behance.net/nanacarvajal",
  portafolio: "https://www.behance.net/gallery/203515431/Portafolio-grafico-",
  linkedin: "https://www.linkedin.com/in/nanacarvajal/",
  // Plazo de respuesta: sale junto al formulario y al enviarlo
  respuesta: { es: "Te respondo en máximo 3 días hábiles.", en: "I'll reply within 3 business days." },
};

/* --- Servicios (fuente: su tarifario). Sin precios: cada tarjeta lleva a cotizar.
   También llenan la lista desplegable del formulario.
   pagina: su página propia, escrita en herramientas/servicios.mjs. Es el destino
   de "Ver ejemplos"
   ejemplos: para un servicio sin página, las piezas que lo muestran. Cada foto
   de un proyecto tiene su enlace: proyectos/ID.html#foto-NOMBRE --- */
const SERVICIOS = [
  { fondo: "var(--lila)", pagina: "identidad-corporativa", es: "Identidad corporativa", en: "Brand identity",
    texto: { es: "Marcas con intención, coherentes y fáciles de recordar.", en: "Purposeful, consistent brands that are easy to remember." },
    incluye: { es: ["Logo y manual de marca", "Paleta de colores y tipografías", "Tarjetas y membretes", "Presentaciones corporativas"], en: ["Logo and brand guidelines", "Colour palette and typefaces", "Business cards and letterheads", "Corporate presentations"] } },
  { fondo: "var(--mostaza)", pagina: "ilustracion", es: "Ilustración", en: "Illustration",
    texto: { es: "Dibujos a la medida que cuentan tu idea.", en: "Custom drawings that tell your idea." },
    incluye: { es: ["Personajes y avatares", "Ilustración vectorial y fondos", "Infografías ilustradas", "Caricaturas personalizadas"], en: ["Characters and avatars", "Vector illustration and backgrounds", "Illustrated infographics", "Custom caricatures"] } },
  { fondo: "var(--agua)", pagina: "diseno-editorial", es: "Impresos y editorial", en: "Print and editorial",
    texto: { es: "Del diseño de la página a los archivos para imprenta.", en: "From page design to print-ready files." },
    incluye: { es: ["Libros, revistas y periódicos", "Afiches, flyers e invitaciones", "Folletos y brochures", "Empaques con mockup"], en: ["Books, magazines and newspapers", "Posters, flyers and invitations", "Leaflets and brochures", "Packaging with mockup"] } },
  { fondo: "var(--agua)", pagina: "redes-sociales", es: "Redes sociales", en: "Social media",
    texto: { es: "Contenido visual coherente con tu marca.", en: "Visual content that matches your brand." },
    incluye: { es: ["Plan y parrilla de contenidos", "Diseño de grid", "Posts y carruseles", "Plantillas para podcast y transmisiones"], en: ["Content plan and calendar", "Grid design", "Posts and carousels", "Podcast and streaming templates"] } },
  { fondo: "var(--lila)", es: "Merch y publicidad exterior", en: "Merch and outdoor ads",
    ejemplos: [{ enlace: "proyectos/fundacion-rafael-pombo.html#foto-botones", es: "Ver botones", en: "See badges" }, { enlace: "proyectos/itsumo-technologies.html#foto-productos", es: "Ver objetos", en: "See products" }],
    texto: { es: "Tu marca en objetos, eventos y calles.", en: "Your brand on objects, at events and in the street." },
    incluye: { es: ["Souvenirs, botones y agendas", "Diseño textil", "Stands y backings", "Pendones, vallas y señalética"], en: ["Souvenirs, badges and planners", "Textile design", "Stands and backdrops", "Banners, billboards and signage"] } },
  { fondo: "var(--mostaza)", es: "Copywriting", en: "Copywriting",
    texto: { es: "Textos con la voz de tu marca.", en: "Words in your brand's voice." },
    incluye: { es: ["Copy para redes y anuncios", "Email marketing y landing pages", "Storytelling de marca", "Guía de tono de voz"], en: ["Social and ad copy", "Email marketing and landing pages", "Brand storytelling", "Tone of voice guide"] } },
];

/* Servicios con página propia, para el pie. La fotografía no está en el tarifario */
const PAGINAS_SERVICIO = [
  ...SERVICIOS.filter((s) => s.pagina),
  { pagina: "fotografia", es: "Fotografía", en: "Photography" },
];

/* Posición de un servicio en la lista del formulario: primero van SERVICIOS,
   después Fotografía y al final Otro */
function opcionFormulario(servicio) {
  const i = SERVICIOS.findIndex((s) => s.pagina && s.pagina === servicio);
  if (i !== -1) return i;
  return servicio === "fotografia" ? SERVICIOS.length : SERVICIOS.length + 1;
}

/* --- Clientes: la tira de logos del inicio. Para mostrar uno, guardarlo en
   images/logos/ en negro y sin fondo (en modo oscuro pasa solo a blanco) y escribir:
     logo          la ruta. Si queda vacío, se muestra el nombre
     ancho, alto   las medidas del archivo, en píxeles
     visible       la altura en pantalla. No es igual en todos: los logos anchos
                   van más bajos y los altos más grandes, para que pesen lo mismo --- */
const CLIENTES = [
  { nombre: "El Tiempo", logo: "images/logos/el-tiempo.png", ancho: 321, alto: 60, visible: 36 },
  { nombre: "Fundación Rafael Pombo", logo: "images/logos/rafael-pombo.png", ancho: 900, alto: 575, visible: 82 },
  { nombre: "Itsumo Technologies", logo: "images/logos/itsumo.png", ancho: 900, alto: 490, visible: 66 },
  { nombre: "Logysto", logo: "images/logos/logysto.png", ancho: 151, alto: 32, visible: 32 },
  { nombre: "Fundación Alejandra Vélez Mejía", logo: "images/logos/alejandra-velez-mejia.png", ancho: 321, alto: 99, visible: 56 },
  { nombre: "ANAWA Project", logo: "images/logos/anawa.png", ancho: 720, alto: 336, visible: 58 },
  { nombre: "UNIMINUTO", logo: "images/logos/uniminuto.png", ancho: 263, alto: 62, visible: 42 },
];

/* --- Categorías: se usan en el inicio, en Proyectos y en los filtros ---
   "fondo" es el color de la carpeta y "fotos" las que asoman al pasar el mouse.
   "servicio" es el que queda elegido al escribir desde un proyecto; si un proyecto
   muestra otro servicio, lleva el suyo en js/proyectos.js. Sin él queda "Otro" */
const CATEGORIAS = [
  { id: "branding", servicio: "identidad-corporativa", es: "Branding", en: "Branding", fondo: "var(--lila)", fotos: ["rafael-pombo/metaverso-filbo", "alejandra-velez/radioteleton", "logysto/logysto-update"] },
  { id: "editorial", servicio: "diseno-editorial", es: "Editorial", en: "Editorial", fondo: "var(--mostaza)", fotos: ["diagramacion/cuento-y-poesia", "mediaciones/edicion-25", "aquelarre/afiche-1"] },
  { id: "ilustracion", servicio: "ilustracion", es: "Ilustración", en: "Illustration", fondo: "var(--agua)", fotos: ["ilustracion/mujer-y-gato", "aves/duotambo"] },
  { id: "fotografia", servicio: "fotografia", es: "Fotografía", en: "Photography", fondo: "var(--coral)", fotos: ["fotografia/rostro-pintado-2", "arquitectura/escalera-roja", "alimentos/calabazas"] },
  { id: "montajes", es: "Montajes", en: "Installations", fondo: "var(--verde)", fotos: ["pajaros/grullas", "pajaros/mandalas", "inter-fas-c-es/sala"] },
  { id: "todos", es: "Todos los trabajos", en: "All work", fondo: "var(--morado)", fotos: ["rafael-pombo/pombo-dinosaurio", "caricatura/setenta-mil-millones", "diagramacion/jaime-garzon"] },
];

/* Enlace que abre el correo del visitante con asunto y mensaje ya escritos */
function enlaceCorreo(asunto, mensaje = "") {
  return `mailto:${CONTACTO.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(mensaje)}`;
}

/* --- Modo claro / oscuro ---
   Con qué modo abre el sitio la primera vez: "claro", "oscuro" o "sistema"
   (el que tenga el computador o celular del visitante). Después se recuerda
   lo que la persona elija con el botón */
const TEMA_INICIAL = "claro";

/* Se aplica aquí, antes de dibujar la página, para que no parpadee en blanco */
(() => {
  let tema = null;
  try { tema = localStorage.getItem("tema"); } catch { /* navegador sin memoria */ }
  tema ??= TEMA_INICIAL;
  if (tema === "sistema") tema = matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro";
  document.documentElement.dataset.tema = tema;
})();

/* Quien pausó las animaciones las encuentra pausadas en todas las páginas */
try { if (localStorage.getItem("movimiento") === "pausado") document.documentElement.classList.add("en-pausa"); } catch { /* navegador sin memoria */ }

/* Cada función devuelve el HTML de una parte, en español y con su inglés en data-en */
const Partes = {
  /* Logo: etiquetas inclinadas "NANA" + "CARVAJAL". Lleva a Inicio */
  logo: `<a class="logo" href="${BASE}index.html" aria-label="Nana Carvajal, inicio" data-en-aria-label="Nana Carvajal, home"><span>Nana</span> <span>Carvajal</span></a>`,

  /* Selector de idioma: cada opción es la misma página en el otro idioma */
  idioma: `
    <div class="idioma" role="group" aria-label="Idioma / Language">
      <a href="${RAIZ}${PAGINA}" hreflang="es" lang="es" aria-label="ES, español" ${Idioma.actual === "es" ? 'aria-current="true"' : ""}>ES</a>
      <a href="${RAIZ}en/${PAGINA}" hreflang="en" lang="en" aria-label="EN, English" ${Idioma.actual === "en" ? 'aria-current="true"' : ""}>EN</a>
    </div>`,

  /* Botón claro / oscuro: luna para oscurecer, sol para aclarar (ver comun.js) */
  tema: `
    <button class="tema" type="button" aria-pressed="false">
      <svg class="tema__luna" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>
      <svg class="tema__sol" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5"/></svg>
      <span class="tema__texto" data-en="Dark mode">Modo oscuro</span>
    </button>`,

  /* Enlaces del menú. "seccion" es la parte del sitio que se marca como actual */
  enlace(archivo, es, en, clase = "") {
    const seccion = { "proyectos.html": "proyectos/", "index.html#servicios": "servicios/" }[archivo];
    const aqui = PAGINA === archivo ? 'aria-current="page"' : seccion && PAGINA.startsWith(seccion) ? 'aria-current="true"' : "";
    return `<a class="${clase}" href="${BASE}${archivo}" data-en="${en}" ${aqui}>${es}</a>`;
  },
  enlaces() {
    return this.enlace("proyectos.html", "Proyectos", "Projects")
      + this.enlace("index.html#servicios", "Servicios", "Services")
      + this.enlace("sobre-mi.html", "Sobre mí", "About me");
  },

  /* Banner azul. Solo en Inicio y Proyectos */
  banner() {
    return `<div class="banner"><i></i><span data-en="✦ Taking on projects for 2027 ✦">✦ Aceptando proyectos para 2027 ✦</span></div>`;
  },

  /* Barra fija, igual en todas las páginas. En celular, #menu es un panel que se
     abre debajo de la barra con el botón .hamburguesa (ver comun.js) */
  encabezado() {
    return `
      <a class="saltar" href="#contenido" data-en="Skip to content">Saltar al contenido</a>
      <header class="encabezado" id="encabezado">
        <div class="encabezado__interior">
          ${this.logo}
          <nav class="menu" id="menu" aria-label="Principal" data-en-aria-label="Main">
            ${this.enlace("index.html", "Inicio", "Home", "solo-celular")}
            ${this.enlaces()}
            <div class="menu__ajustes">${this.idioma}${this.tema}</div>
          </nav>
          <a class="boton boton--nav" href="#contacto" data-en="Contact me">Contáctame</a>
          <button class="hamburguesa" type="button" aria-label="Menú" data-en-aria-label="Menu" aria-expanded="false" aria-controls="menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>`;
  },

  /* Servicios (sin precios) y clientes. Solo en Inicio */
  servicios() {
    const ejemplos = (s) => (s.pagina ? [{ enlace: `servicios/${s.pagina}.html`, es: "Ver ejemplos", en: "See examples" }] : s.ejemplos ?? [])
      .map((e) => `<a class="servicio__ejemplos" href="${BASE}${e.enlace}" aria-label="${e.es}: ${s.es}" data-en-aria-label="${e.en}: ${s.en}" data-en="${e.en} →">${e.es} →</a>`).join("");
    const tarjetas = SERVICIOS.map((s, i) => `
      <article class="servicio aparece" style="--n:${i % 3};--fondo:${s.fondo}">
        <span class="servicio__numero" aria-hidden="true">0${i + 1}</span>
        <h3>${s.pagina ? `<a href="${BASE}servicios/${s.pagina}.html" data-en="${s.en}">${s.es}</a>` : `<span data-en="${s.en}">${s.es}</span>`}</h3>
        <p data-en="${s.texto.en}">${s.texto.es}</p>
        <ul>${s.incluye.es.map((x, k) => `<li data-en="${s.incluye.en[k]}">${x}</li>`).join("")}</ul>
        <!-- data-cotizar: deja elegido este servicio en el formulario (ver comun.js) -->
        <div class="servicio__acciones"><a class="boton" href="#contacto" data-cotizar="${i}" data-en="Get a quote">Cotizar</a>${ejemplos(s)}</div>
      </article>`).join("");
    const clientes = CLIENTES.map((c) =>
      `<li>${c.logo ? `<img src="${RAIZ}${c.logo}" alt="${c.nombre}" width="${c.ancho}" height="${c.alto}" style="--alto:${c.visible}px" loading="lazy">` : c.nombre}</li>`).join("");
    return `
      <section class="servicios" id="servicios">
        <div class="contenedor">
          <div class="servicios__intro">
            <span class="antetitulo" data-en="Services">Servicios</span>
            <h2 data-en="Let your brand <em>take off</em>">Hagamos despegar <em>tu marca</em></h2>
          </div>
          <div class="servicios__grilla">${tarjetas}</div>
          <p class="servicios__mas"><a href="${BASE}servicios/fotografia.html" data-en="I also photograph portraits, food and architecture">También hago fotografía de retratos, alimentos y arquitectura</a></p>
          <div class="clientes">
            <span class="antetitulo" data-en="I've worked with">He trabajado con</span>
            <div class="tira"><div class="tira__pista" data-cinta><ul>${clientes}</ul></div></div>
            <button class="tira__pausa" type="button" aria-pressed="false" aria-label="Pausar animaciones" data-en-aria-label="Pause animations"></button>
          </div>
        </div>
      </section>`;
  },

  /* Categorías gigantes + tarjeta con formulario. En Proyectos van sin las
     categorías: ya están arriba, en las carpetas y en el filtro */
  cierre() {
    const lista = CATEGORIAS.map((c, i) =>
      `<a href="${BASE}proyectos.html?c=${c.id}"><sup>0${i + 1}</sup><span data-en="${c.en}">${c.es}</span></a>`).join("");
    return `
      <section class="cierre">
        ${PAGINA === "proyectos.html" ? "" : `<nav class="categorias" id="categorias" aria-label="Categorías" data-en-aria-label="Categories">${lista}</nav>`}
        <div class="contacto aparece" id="contacto">
          <div>
            <span class="antetitulo" data-en="let's work together">trabajemos juntos</span>
            <h2 data-en="Tell me about your <em>project</em>">Cuéntame tu <em>proyecto</em></h2>
            <p data-en="Branding, editorial, illustration or photography: tell me what you have in mind and we'll build it together.">Branding, editorial, ilustración o fotografía: cuéntame qué tienes en mente y lo armamos juntos.</p>
            <a class="contacto__correo" href="mailto:${CONTACTO.correo}">${CONTACTO.correo}</a>
          </div>
          <!-- Al enviar: Formspree si hay ID en CONTACTO; si no, abre el correo (ver comun.js) -->
          <form class="formulario" id="formulario" ${CONTACTO.formspree ? `action="https://formspree.io/f/${CONTACTO.formspree}" method="post"` : ""}>
            <label for="f-nombre" data-en="Your name">Tu nombre</label>
            <input id="f-nombre" type="text" name="nombre" autocomplete="name" required>
            <label for="f-correo" data-en="Your email">Tu correo</label>
            <input id="f-correo" name="email" type="email" spellcheck="false" autocomplete="email" required>
            <label for="f-tipo" data-en="Project type">Tipo de proyecto</label>
            <select id="f-tipo" name="servicio" required>
              <option value="" disabled selected data-en="Choose one">Elige una opción</option>
              ${SERVICIOS.map((s) => `<option data-en="${s.en}">${s.es}</option>`).join("")}
              <option data-en="Photography">Fotografía</option>
              <option data-en="Other">Otro</option>
            </select>
            <label for="f-mensaje" data-en="What do you need, what is it for and when do you need it?">¿Qué necesitas, para qué es y para cuándo?</label>
            <textarea id="f-mensaje" name="mensaje" rows="3" required></textarea>
            <!-- Trampa para robots: las personas no la ven y Formspree descarta lo que la llene -->
            <input class="oculto" type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">
            <button class="boton boton--lleno" type="submit" data-en="Send">Enviar</button>
            <p class="formulario__plazo" data-en="${CONTACTO.respuesta.en}">${CONTACTO.respuesta.es}</p>
            <p class="formulario__estado" id="f-estado" role="status"></p>
          </form>
        </div>
      </section>`;
  },

  /* Pie: columnas y nombre gigante con stickers */
  pie() {
    // [texto es, texto en, x%, y%, tamaño, giro, fondo, color de letra]
    const stickers = [
      ["Diseño editorial", "Editorial design", 17, 42, 11, -10, "--morado", "--blanco"],
      ["Fotografía", "Photo", 36, 14, 9, 8, "--coral", "--marron"],
      ["Disponible para 2027", "Available for 2027", 52, 58, 11.5, -6, "--mostaza", "--marron"],
      ["Branding", "Branding", 66, 14, 9, -8, "--blanco", "--marron"],
      ["Ilustración y caricatura", "Illustration &amp; cartoons", 83, 42, 11, 12, "--petroleo-oscuro", "--blanco"],
    ].map(([es, en, x, y, w, r, f, l]) => `
      <div class="sticker" data-giro="${r}" style="--x:${x}%;--y:${y}%;--w:${w};--fondo:var(${f});--letra:var(${l})">
        <svg viewBox="-50 -50 100 100" aria-hidden="true"><path class="ondas"/></svg><span data-en="${en}">${es}</span>
      </div>`).join("");

    // Estrellitas: [x%, y%, tamaño, color]
    const estrellas = [[7, 18, 2.4, "--lila"], [93, 18, 2.4, "--petroleo-oscuro"], [26, 3, 1.8, "--mostaza"], [76, 3, 1.8, "--coral"], [30, 92, 1.9, "--lila"], [70, 92, 1.9, "--mostaza"]]
      .map(([x, y, w, f]) => `
      <div class="sticker sticker--estrella" aria-hidden="true" data-giro="0" style="--x:${x}%;--y:${y}%;--w:${w};--fondo:var(${f})">
        <svg viewBox="0 0 24 24"><path d="M12 0c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12z"/></svg>
      </div>`).join("");

    return `
      <footer class="pie">
        <div class="contenedor">
          <div class="pie__columnas">
            <div><h3 data-en="Navigation">Navegación</h3>${this.enlace("index.html", "Inicio", "Home")}${this.enlaces()}</div>
            <div>
              <h3 data-en="Services">Servicios</h3>
              ${PAGINAS_SERVICIO.map((s) => this.enlace(`servicios/${s.pagina}.html`, s.es, s.en)).join("")}
            </div>
            <div>
              <h3 data-en="Let's connect">Conectemos</h3>
              <a href="${CONTACTO.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
              <a href="${CONTACTO.behance}" target="_blank" rel="noopener">Behance</a>
              <a href="mailto:${CONTACTO.correo}" data-en="Email">Correo</a>
            </div>
            <div>
              <h3 data-en="Availability">Disponibilidad</h3>
              <p data-en="Visual designer. Available for new work in 2027.">Diseñadora visual. Disponible para trabajos nuevos en 2027.</p>
              <p>Manizales, Colombia</p>
            </div>
          </div>
          <div class="gigante" id="gigante">
            <div class="gigante__nombre" aria-hidden="true">NANA CARVAJAL</div>
            ${stickers}${estrellas}
          </div>
          <div class="pie__legal">
            <span>© Nana Carvajal. <span data-en="All rights reserved.">Todos los derechos reservados.</span></span>
            <span data-en="Made in Colombia">Hecho en Colombia</span>
          </div>
        </div>
      </footer>
      <button class="arriba" id="arriba" type="button" aria-label="Volver arriba" data-en-aria-label="Back to top">↑</button>`;
  },
};
