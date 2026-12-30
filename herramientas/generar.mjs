/* ==========================================================================
   GENERADOR DE PÁGINAS
   --------------------------------------------------------------------------
   Se ejecuta desde la carpeta del sitio, después de cambiar proyectos o textos:
       node herramientas/generar.mjs

   Escribe:
     - el bloque <head> de index.html, proyectos.html y sobre-mi.html
       (lo que está entre <!-- CABEZA --> y <!-- /CABEZA -->)
     - el menú, los servicios, la lista de proyectos, el contacto y el pie de esas
       páginas (entre <!-- PARTES --> y <!-- /PARTES -->)
     - proyectos/ID.html, una página por proyecto de js/proyectos.js
     - servicios/ID.html, una página por servicio de herramientas/servicios.mjs
     - en/, la versión en inglés de todo lo anterior
     - 404.html, sitemap.xml y robots.txt
   Esos archivos no se editan a mano: se vuelven a crear cada vez.
   ========================================================================== */
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import vm from "node:vm";
import { PAGINAS_SERVICIO } from "./servicios.mjs";

/* Dirección del sitio, con / al final. Con dominio propio se cambia solo aquí */
const SITIO = "https://masalazarma.github.io/nanacarvajal/";

/* Códigos que dan Google Search Console y Bing Webmaster Tools para comprobar
   que el sitio es de Diana. Va solo el código, no la etiqueta completa */
const VERIFICACION = { google: "8t7A0Z9kJcRq-lCej6BMbpx07gEyyp24C6bloqbNnVU", bing: "" };

/* --- Datos: se leen de los mismos archivos que usa el navegador --- */
process.chdir(new URL("..", import.meta.url).pathname);
const leer = (archivo) => readFileSync(archivo, "utf8");
const codigo = `${leer("js/partes.js")}\n${leer("js/proyectos.js")}
  this.datos = { CONTACTO, CATEGORIAS, SERVICIOS, PROYECTOS, etiquetaFoto, tarjetaProyecto, opcionFormulario, Partes };`;
/* Los ejecuta como si estuvieran en una página: "ficha" son sus data-raiz, data-base y data-pagina */
function ejecutar(idioma = "es", ficha = {}) {
  const entorno = {
    document: { documentElement: { dataset: { ...ficha }, classList: { add() {} }, lang: idioma } },
    localStorage: { getItem: () => null },
  };
  vm.runInNewContext(codigo, entorno);
  return entorno.datos;
}
const { CONTACTO, CATEGORIAS, SERVICIOS, PROYECTOS, etiquetaFoto, opcionFormulario } = ejecutar();

/* --- Páginas escritas a mano: título y descripción en cada idioma --- */
const PAGINAS = [
  { archivo: "index.html", imagen: "ilustracion/mujer-y-gato",
    titulo: { es: "Nana Carvajal — Diseñadora gráfica e ilustradora en Manizales", en: "Nana Carvajal — Graphic designer and illustrator in Manizales" },
    descripcion: { es: "Diana Carvajal, diseñadora gráfica en Manizales, Colombia: logos y marca, diseño editorial, ilustración, caricatura, redes sociales y fotografía.", en: "Diana Carvajal, graphic designer in Manizales, Colombia: logos and branding, editorial design, illustration, cartoons, social media and photography." } },
  { archivo: "proyectos.html", imagen: "ilustracion/mujer-y-gato",
    titulo: { es: "Portafolio de diseño, ilustración y fotografía — Nana Carvajal", en: "Design, illustration and photography portfolio — Nana Carvajal" },
    descripcion: { es: "Branding, editorial, ilustración, fotografía y montajes de Diana Carvajal.", en: "Branding, editorial, illustration, photography and installations by Diana Carvajal." } },
  { archivo: "sobre-mi.html", imagen: "marca/diana-periodico",
    titulo: { es: "Diana Carvajal, diseñadora visual en Manizales — Nana Carvajal", en: "Diana Carvajal, visual designer in Manizales — Nana Carvajal" },
    descripcion: { es: "Experiencia y formación de Diana Carvajal, diseñadora visual: El Tiempo, Fundación Rafael Pombo e Itsumo Technologies.", en: "Experience and education of Diana Carvajal, visual designer: El Tiempo, Rafael Pombo Foundation and Itsumo Technologies." } },
];

/* --- Utilidades --- */
const attr = (texto) => texto.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const t = (texto, idioma) => (typeof texto === "string" ? texto : texto[idioma]);
// Dirección pública: la de index.html es la de su carpeta
const url = (archivo, idioma) => SITIO + (idioma === "en" ? "en/" : "") + (archivo === "index.html" ? "" : archivo);
const AVISO = "<!-- Página creada por herramientas/generar.mjs: no se edita a mano -->";

function guardar(archivo, contenido) {
  if (archivo.includes("/")) mkdirSync(archivo.slice(0, archivo.lastIndexOf("/")), { recursive: true });
  writeFileSync(archivo, contenido);
}

/* Datos estructurados: le cuentan a los buscadores de quién es el sitio. Solo
   datos que ya se ven en las páginas: nada de dirección, teléfono ni reseñas */
const MANIZALES = { "@type": "City", name: "Manizales" };
const COLOMBIA = { "@type": "Country", name: "Colombia" };
const DIANA = { "@type": "Person", "@id": `${SITIO}#diana`, name: "Diana Carvajal", alternateName: "Nana Carvajal", url: SITIO };
const dianaCompleta = (idioma) => ({
  ...DIANA,
  image: `${SITIO}images/web/marca/diana-retrato-661.webp`,
  jobTitle: t({ es: "Diseñadora visual", en: "Visual designer" }, idioma),
  sameAs: [CONTACTO.behance, CONTACTO.linkedin],
  address: { "@type": "PostalAddress", addressLocality: "Manizales", addressCountry: "CO" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "UNIMINUTO" },
  knowsAbout: [...SERVICIOS.map((s) => s[idioma]), t({ es: "Fotografía", en: "Photography" }, idioma)],
});
const jsonLd = (datos) => `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", ...datos }).replace(/</g, "\\u003c")}</script>`;

/* Política de seguridad (CSP): le dice al navegador qué puede usar la página.
   Solo ejecuta los archivos .js del propio sitio, así que un código inyectado
   en el HTML no corre ni puede enviar datos a otra parte. Para usar un servicio
   nuevo hay que agregarlo aquí y en proyecto.html (ver README, sección F).
   Los estilos llevan 'unsafe-inline' por los atributos style="--x:..." */
const SEGURIDAD = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src https://fonts.gstatic.com",
  "img-src 'self' data:",
  "media-src 'self'",
  "connect-src 'self' https://formspree.io",
  "form-action 'self' https://formspree.io",
  "base-uri 'none'",
].join("; ");

/* Todo lo que va dentro de <head>. La política va antes que cualquier archivo */
function cabeza({ archivo, titulo, descripcion, imagen, idioma, raiz, datos, indexar = true }) {
  const buscadores = indexar ? `
  <link rel="canonical" href="${url(archivo, idioma)}">
  <link rel="alternate" hreflang="es" href="${url(archivo, "es")}">
  <link rel="alternate" hreflang="en" href="${url(archivo, "en")}">
  <link rel="alternate" hreflang="x-default" href="${url(archivo, "es")}">` : `
  <meta name="robots" content="noindex">`;
  const compartir = indexar ? `
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Nana Carvajal">
  <meta property="og:locale" content="${idioma === "en" ? "en_US" : "es_CO"}">
  <meta property="og:url" content="${url(archivo, idioma)}">
  <meta property="og:title" content="${attr(titulo)}">
  <meta property="og:description" content="${attr(descripcion)}">
  <meta property="og:image" content="${SITIO}images/${imagen}.jpg">
  <meta name="twitter:card" content="summary_large_image">` : "";
  const verificar = archivo !== "index.html" ? "" : [["google-site-verification", VERIFICACION.google], ["msvalidate.01", VERIFICACION.bing]]
    .map(([nombre, valor]) => (valor ? `\n  <meta name="${nombre}" content="${attr(valor)}">` : "")).join("");
  return `
  <meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="${SEGURIDAD}">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${attr(titulo)}</title>
  <meta name="description" content="${attr(descripcion)}">${verificar}${buscadores}
${compartir}
  <link rel="icon" href="${raiz}favicon.ico" sizes="32x32">
  <link rel="icon" href="${raiz}images/marca/flor-azul.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="${raiz}apple-touch-icon.png">

  <!-- Tipografías: Pinyon Script (cursiva), Poppins (logo) e Inter Tight (respaldo donde no hay Helvetica) -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,400;0,600;0,700;1,700&amp;family=Pinyon+Script&amp;family=Poppins:wght@800&amp;display=swap">

  <!-- Si se publicó una versión nueva, actualiza lo guardado en el navegador y recarga -->
  <script src="${raiz}js/version.js"></script>
  <link rel="stylesheet" href="${raiz}css/estilos.css">
  <!-- Encabezado, contacto y pie compartidos, y el modo claro u oscuro. Va en el <head> para que la página no parpadee -->
  <script src="${raiz}js/partes.js"></script>${datos ? `\n  ${jsonLd(datos)}` : ""}
  `;
}

/* Deja el HTML en inglés: usa los textos de data-en y sus variantes */
function traducir(html) {
  let salida = html;
  for (const nombre of ["alt", "aria-label", "placeholder"]) {
    salida = salida.replace(/<[a-z][^>]*>/g, (etiqueta) => {
      const ingles = etiqueta.match(new RegExp(` data-en-${nombre}="([^"]*)"`));
      return ingles ? etiqueta.replace(ingles[0], "").replace(new RegExp(` ${nombre}="[^"]*"`), () => ` ${nombre}="${ingles[1]}"`) : etiqueta;
    });
  }
  const conIngles = /<([a-z][a-z0-9]*)((?:\s[^\s=>]+(?:="[^"]*")?)*?)\sdata-en="([^"]*)"((?:\s[^\s=>]+(?:="[^"]*")?)*)>/;
  for (let m = conIngles.exec(salida); m; m = conIngles.exec(salida)) {
    // Busca el cierre de esta etiqueta, contando las del mismo nombre que tenga adentro
    const marcas = new RegExp(`<(/?)${m[1]}(?=[\\s>])`, "g");
    marcas.lastIndex = m.index + m[0].length;
    let nivel = 1, cierre;
    while (nivel) {
      cierre = marcas.exec(salida);
      if (!cierre) throw new Error(`Falta cerrar <${m[1]}>: ${m[0]}`);
      nivel += cierre[1] ? -1 : 1;
    }
    salida = `${salida.slice(0, m.index)}<${m[1]}${m[2]}${m[4]}>${m[3].replace(/&quot;/g, '"')}${salida.slice(cierre.index)}`;
  }
  return salida;
}

/* HTML de las partes compartidas (encabezado, servicios, cierre, pie...) para una página */
function partes(nombres, { idioma, raiz, base, pagina }) {
  const { Partes, tarjetaProyecto, PROYECTOS: proyectos } = ejecutar(idioma, { raiz, base, pagina });
  const html = nombres.split(" ").map((n) => (n === "grilla" ? proyectos.map((p) => tarjetaProyecto(p)).join("") : Partes[n]())).join("\n")
    .replace(/ class=""/g, "").replace(/(<[a-z][^<>]*?)\s+>/g, "$1>").replace(/[ \t]+$/gm, ""); // espacios que dejan las plantillas
  return (idioma === "en" ? traducir(html) : html.replace(/\sdata-en(-[a-z-]+)?="[^"]*"/g, "")).trim();
}

/* --- 1. Inicio, Proyectos y Sobre mí, y sus versiones en inglés --- */
rmSync("en", { recursive: true, force: true });
rmSync("proyectos", { recursive: true, force: true });
rmSync("servicios", { recursive: true, force: true });

for (const p of PAGINAS) {
  const datos = { "index.html": dianaCompleta, "sobre-mi.html": (idioma) => ({ "@type": "ProfilePage", url: url(p.archivo, idioma), inLanguage: idioma, mainEntity: dianaCompleta(idioma) }) }[p.archivo];
  const datosPagina = (idioma) => ({ ...p, idioma, titulo: p.titulo[idioma], descripcion: p.descripcion[idioma], datos: datos?.(idioma) });
  const conCabeza = (html, idioma, raiz) => {
    const trozos = html.split(/(?<=<!-- CABEZA[^>]*-->)[\s\S]*?(?=<!-- \/CABEZA -->)/);
    if (trozos.length !== 2) throw new Error(`${p.archivo}: faltan las marcas CABEZA`);
    return trozos.join(cabeza({ ...datosPagina(idioma), raiz }));
  };
  // Sin función "llenar", deja las marcas vacías
  const conPartes = (html, llenar = () => "") => html.replace(/(<!-- PARTES ([a-z ]+):[^>]*-->)[\s\S]*?(<!-- \/PARTES -->)/g, (_, abre, nombres, cierra) => `${abre}${llenar(nombres)}${cierra}`);
  const poner = (idioma, raiz) => (nombres) => `\n  ${partes(nombres, { idioma, raiz, base: "", pagina: p.archivo })}\n  `;

  const original = conPartes(leer(p.archivo));
  guardar(p.archivo, conPartes(conCabeza(original, "es", ""), poner("es", "")));

  const ingles = traducir(original)
    .replace(/<html [^>]*>/, `<html lang="en" data-raiz="../" data-pagina="${p.archivo}">`)
    .replace(/(["\s])((?:images|js|css|videos)\/)/g, "$1../$2"); // archivos: un nivel arriba
  guardar(`en/${p.archivo}`, conPartes(conCabeza(ingles, "en", "../"), poner("en", "../")).replace("<!DOCTYPE html>", `<!DOCTYPE html>\n${AVISO}`));
}

/* --- 2. Una página por proyecto y por idioma --- */
function paginaProyecto(proyecto, siguiente, idioma) {
  const raiz = idioma === "en" ? "../../" : "../";
  const x = (texto) => t(texto, idioma);
  const archivo = `proyectos/${proyecto.id}.html`;
  const categoria = CATEGORIAS.find((c) => c.id === proyecto.categoria);
  const fotos = proyecto.filas.filter(Array.isArray).flat();
  const portada = fotos.find((f) => !f.esVideo);
  const titulo = x(proyecto.titulo);
  const behance = proyecto.behance
    ? { url: proyecto.behance.url, texto: x(proyecto.behance.texto ?? { es: "Ver en detalle en Behance", en: "See it in detail on Behance" }) }
    : { url: CONTACTO.portafolio, texto: x({ es: "Ver el portafolio en Behance", en: "See the portfolio on Behance" }) };
  const enlaces = (proyecto.enlaces ?? []).map(([texto, u]) => `<p><a href="${attr(u)}" target="_blank" rel="noopener">${x(texto)}</a></p>`).join("");
  const dato = (nombre, contenido) => `
      <div class="detalle__dato"><b>${nombre}</b>${contenido}</div>`;

  /* Cada fila reparte el ancho según la proporción de sus imágenes (--p) */
  const galeria = proyecto.filas.map((fila, n) => {
    if (!Array.isArray(fila)) {
      const etiqueta = fila.titulo ? "h2" : "p";
      return `<${etiqueta} class="fila-texto">${x(fila)}</${etiqueta}>`;
    }
    const total = fila.reduce((suma, f) => suma + f.ancho / f.alto, 0);
    const solaVertical = fila.length === 1 && fila[0].ancho <= fila[0].alto;
    const piezas = fila.map((f) => {
      // El id permite enlazar una pieza: proyectos/ID.html#foto-NOMBRE
      const forma = `id="foto-${f.ruta.split("/").pop()}" style="--p:${(f.ancho / f.alto).toFixed(4)}"`;
      if (f.esVideo) {
        return `<div class="video" ${forma} role="group" aria-label="${attr(idioma === "en" ? f.altEn : f.alt)}"><video src="${raiz}${f.src}" poster="${raiz}${f.poster}" width="${f.ancho}" height="${f.alto}" preload="none" muted loop playsinline></video><button type="button" aria-label="${x({ es: "Reproducir", en: "Play" })}" data-reproducir="${x({ es: "Reproducir", en: "Play" })}" data-pausar="${x({ es: "Pausar", en: "Pause" })}"></button></div>`;
      }
      // Parte del ancho de la pantalla que ocupa: así el navegador elige el archivo justo
      const parte = solaVertical ? 0.74 : f.ancho / f.alto / total;
      // En celular va una pieza por fila
      const sizes = `(max-width: 640px) 100vw, (max-width: 980px) ${Math.ceil(parte * 100)}vw, calc((100vw - 420px) * ${parte.toFixed(2)})`;
      return etiquetaFoto(f, { raiz, idioma, sizes, extra: `${forma} ${n === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}` });
    }).join("\n        ");
    return `<div class="fila${solaVertical ? " fila--sola-vertical" : ""}">
        ${piezas}
      </div>`;
  }).join("\n      ");

  const resumen = x(proyecto.resumen);
  const datos = {
    "@type": "CreativeWork", name: titulo, description: resumen, url: url(archivo, idioma), inLanguage: idioma,
    image: SITIO + portada.src, genre: x(categoria), creator: DIANA,
  };
  const compartida = (nombres) => partes(nombres, { idioma, raiz, base: "../", pagina: archivo });
  return `<!DOCTYPE html>
${AVISO}
<html lang="${idioma}" data-raiz="${raiz}" data-base="../" data-pagina="${archivo}">
<head>${cabeza({ archivo, titulo: `${titulo} — Nana Carvajal`, descripcion: resumen, imagen: portada.ruta, idioma, raiz, datos })}</head>
<body>
  ${compartida("encabezado")}

  <main class="detalle" id="contenido" tabindex="-1">
    <div class="detalle__barra">
      <a class="detalle__volver" href="../proyectos.html?c=${categoria.id}">← ${x(categoria)}</a>
      <h1>${titulo}</h1>${dato(x({ es: "Categoría", en: "Category" }), x(categoria))}${dato(x({ es: "Qué hice", en: "What I did" }), `<div class="chips">${x(proyecto.hice).map((h) => `<span>${h}</span>`).join("")}</div>`)}${dato(x({ es: "Sobre el proyecto", en: "About the project" }), x(proyecto.texto).map((p) => `<p>${p}</p>`).join(""))}${enlaces ? dato(x({ es: "Enlaces", en: "Links" }), enlaces) : ""}
      <div class="detalle__llamado">
        <a class="boton" href="#contacto" data-cotizar="${opcionFormulario(proyecto.servicio ?? categoria.servicio)}">${x({ es: "Quiero algo así", en: "I want something like this" })}</a>
        <a class="detalle__behance" href="${attr(behance.url)}" target="_blank" rel="noopener">${behance.texto} ↗</a>
        <a class="detalle__siguiente" href="${siguiente.id}.html">${x({ es: "Siguiente", en: "Next" })}: ${x(siguiente.titulo)} →</a>
      </div>
    </div>
    <div class="detalle__galeria" id="galeria">
      ${galeria}
      <a class="siguiente" href="${siguiente.id}.html" style="--fondo:${CATEGORIAS.find((c) => c.id === siguiente.categoria).fondo}">
        <small>${x({ es: "Siguiente proyecto", en: "Next project" })}</small>
        <b>${x(siguiente.titulo)}&nbsp;→</b>
      </a>
    </div>
  </main>

  ${compartida("cierre pie")}
  <script src="${raiz}js/comun.js"></script>
</body>
</html>
`;
}
PROYECTOS.forEach((proyecto, i) => {
  const siguiente = PROYECTOS[(i + 1) % PROYECTOS.length]; // después del último vuelve al primero
  guardar(`proyectos/${proyecto.id}.html`, paginaProyecto(proyecto, siguiente, "es"));
  guardar(`en/proyectos/${proyecto.id}.html`, paginaProyecto(proyecto, siguiente, "en"));
});

/* --- 3. Una página por servicio y por idioma --- */
function paginaServicio(servicio, idioma) {
  const raiz = idioma === "en" ? "../../" : "../";
  const x = (texto) => t(texto, idioma);
  const archivo = `servicios/${servicio.id}.html`;
  const ficha = { raiz, base: "../", pagina: archivo };
  const { tarjetaProyecto, PROYECTOS: proyectos } = ejecutar(idioma, ficha);
  const compartida = (nombres) => partes(nombres, { idioma, ...ficha });
  const enLista = SERVICIOS.findIndex((s) => s.pagina === servicio.id);
  const incluye = x(servicio.incluye ?? SERVICIOS[enLista].incluye);
  const ejemplos = servicio.proyectos.map((id) => {
    const p = proyectos.find((y) => y.id === id);
    if (!p) throw new Error(`${archivo}: no existe el proyecto "${id}"`);
    return p;
  });
  const titulo = x(servicio.titulo);
  const datos = {
    "@type": "Service", name: titulo, description: x(servicio.descripcion), url: url(archivo, idioma),
    provider: DIANA, areaServed: [MANIZALES, COLOMBIA, { "@type": "Place", name: x({ es: "Todo el mundo", en: "Worldwide" }) }],
  };
  const imagen = ejemplos[0].filas.filter(Array.isArray).flat().find((f) => !f.esVideo).ruta;
  return `<!DOCTYPE html>
${AVISO}
<html lang="${idioma}" data-raiz="${raiz}" data-base="../" data-pagina="${archivo}">
<head>${cabeza({ archivo, titulo: `${titulo} — Nana Carvajal`, descripcion: x(servicio.descripcion), imagen, idioma, raiz, datos })}</head>
<body>
  ${compartida("encabezado")}

  <main id="contenido" tabindex="-1">
    <section class="oferta">
      <div class="contenedor oferta__columnas">
        <div>
          <a class="oferta__volver" href="../index.html#servicios">← ${x({ es: "Todos los servicios", en: "All services" })}</a>
          <h1>${titulo}</h1>
          ${x(servicio.texto).map((p) => `<p class="bajada">${p}</p>`).join("\n          ")}
          <p class="bajada">${x({ es: "Trabajo de forma freelance en Manizales y a distancia con clientes de cualquier parte del mundo.", en: "I work freelance in Manizales and remotely with clients anywhere in the world." })}</p>
          <div class="acciones">
            <a class="boton boton--lleno" href="#contacto" data-cotizar="${opcionFormulario(servicio.id)}">${x({ es: "Cotizar", en: "Get a quote" })}</a>
          </div>
        </div>
        <div class="oferta__incluye">
          <h2>${x({ es: "Qué puedo hacer", en: "What I can do" })}</h2>
          <ul>${incluye.map((i) => `<li>${i}</li>`).join("")}</ul>
        </div>
      </div>
    </section>
    <section class="contenedor oferta__proyectos">
      <h2>${x({ es: "Proyectos", en: "Projects" })}</h2>
      <div class="oferta__grilla">${ejemplos.map((p) => tarjetaProyecto(p)).join("")}
      </div>
    </section>

    ${compartida("cierre")}
  </main>

  ${compartida("pie")}
  <script src="${raiz}js/comun.js"></script>
</body>
</html>
`;
}
for (const servicio of PAGINAS_SERVICIO) {
  guardar(`servicios/${servicio.id}.html`, paginaServicio(servicio, "es"));
  guardar(`en/servicios/${servicio.id}.html`, paginaServicio(servicio, "en"));
}

/* --- 4. Página de error. GitHub la muestra en cualquier dirección que no
   exista, así que sus archivos se piden con la ruta completa --- */
const base = new URL(SITIO).pathname;
const en404 = (nombres) => partes(nombres, { idioma: "es", raiz: base, base, pagina: "" });
guardar("404.html", `<!DOCTYPE html>
${AVISO}
<html lang="es" data-raiz="${base}" data-base="${base}" data-pagina="">
<head>${cabeza({ titulo: "Página no encontrada — Nana Carvajal", descripcion: "Esta página no existe.", idioma: "es", raiz: base, indexar: false })}</head>
<body>
  ${en404("encabezado")}

  <main id="contenido" tabindex="-1">
    <section class="perdida">
      <div class="contenedor perdida__columnas">
        <div>
          <p class="antetitulo">Error 404</p>
          <h1>Esta página se quedó en <em>borrador</em></h1>
          <p class="bajada">El enlace cambió o nunca existió. Los proyectos sí están terminados.</p>
          <div class="acciones">
            <a class="boton boton--lleno" href="${base}proyectos.html">Ver proyectos</a>
            <a class="boton" href="${base}index.html">Ir al inicio</a>
          </div>
          <p class="perdida__ingles" lang="en">This page doesn't exist. <a href="${base}en/proyectos.html">See the projects in English</a></p>
        </div>
        <div class="perdida__dibujo">
          <img src="${base}images/web/marca/diana-ilustrada-541.webp" width="541" height="700" alt="Diana Carvajal ilustrada, abrazando un gato">
        </div>
      </div>
    </section>
    ${en404("cierre")}
  </main>

  ${en404("pie")}
  <script src="${base}js/comun.js"></script>
</body>
</html>
`);

/* --- 5. Mapa del sitio y robots.txt, para los buscadores --- */
const archivos = [...PAGINAS.map((p) => p.archivo), ...PAGINAS_SERVICIO.map((s) => `servicios/${s.id}.html`), ...PROYECTOS.map((p) => `proyectos/${p.id}.html`)];
guardar("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${archivos.flatMap((a) => ["es", "en"].map((idioma) => `  <url>
    <loc>${url(a, idioma)}</loc>
    <xhtml:link rel="alternate" hreflang="es" href="${url(a, "es")}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${url(a, "en")}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${url(a, "es")}"/>
  </url>`)).join("\n")}
</urlset>
`);
guardar("robots.txt", `# Solo funciona con dominio propio (ver README, sección E)
User-agent: *
Allow: /

Sitemap: ${SITIO}sitemap.xml
`);

console.log(`Listo: ${PROYECTOS.length} proyectos, ${PAGINAS_SERVICIO.length} servicios y ${PAGINAS.length} páginas, en español e inglés.`);
