/* Lo que crean herramientas/generar.mjs e imagenes.mjs: páginas de proyectos,
   inglés, datos para buscadores y copias livianas de las fotos */
const { test, describe } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { datos, existe, leer, paginas } = require("../ayudas/sitio");

const { PROYECTOS, CATEGORIAS, SERVICIOS, CONTACTO } = datos();
const SITIO = leer("herramientas/generar.mjs").match(/const SITIO = "([^"]+)"/)[1];

const todas = paginas();
const sinIndexar = ["404.html", "proyecto.html"];
const indexadas = todas.filter((p) => !sinIndexar.includes(p));
const enEspanol = (p) => p.replace(/^en\//, "");
const url = (p) => SITIO + p.replace(/(^|\/)index\.html$/, "$1");
const uno = (html, patron) => html.match(patron)?.[1];
const sinEntidades = (t) => t.replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&amp;/g, "&");

test("hay una página por proyecto y por idioma, y ninguna de más", () => {
  const esperadas = PROYECTOS.flatMap((p) => [`proyectos/${p.id}.html`, `en/proyectos/${p.id}.html`]);
  assert.deepEqual(todas.filter((p) => /(^|\/)proyectos\//.test(p)).sort(), esperadas.sort());
  for (const p of ["index.html", "proyectos.html", "sobre-mi.html"]) assert.ok(todas.includes(`en/${p}`), `Falta en/${p}`);
});

test("ninguna página lleva JavaScript escrito dentro del HTML", () => {
  for (const p of todas) {
    const html = leer(p).replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "");
    assert.doesNotMatch(html, /<script(?![^>]*\ssrc=)[^>]*>/, p);
    assert.doesNotMatch(html, /<[^>]+\son[a-z]+=/i, p);
  }
});

test("las páginas en inglés no conservan textos en español", () => {
  for (const p of indexadas.filter((x) => x.startsWith("en/"))) {
    const html = leer(p);
    assert.match(html, /<html lang="en"/, p);
    assert.doesNotMatch(html, /\sdata-en/, `${p} tiene una traducción sin aplicar`);
  }
  for (const p of PROYECTOS) {
    const en = sinEntidades(leer(`en/proyectos/${p.id}.html`));
    const es = sinEntidades(leer(`proyectos/${p.id}.html`));
    for (const parrafo of p.texto.en) assert.ok(en.includes(parrafo), `en/proyectos/${p.id}: falta «${parrafo}»`);
    for (const parrafo of p.texto.es) assert.ok(es.includes(parrafo), `proyectos/${p.id}: falta «${parrafo}»`);
  }
});

test("cada foto y video tiene descripción en inglés", () => {
  for (const p of PROYECTOS) for (const m of p.filas.filter(Array.isArray).flat()) assert.ok(m.altEn?.trim(), m.src);
});

test("cada proyecto enlaza su galería de Behance, o el portafolio general", () => {
  for (const p of PROYECTOS) {
    const destino = p.behance?.url ?? CONTACTO.portafolio;
    assert.match(destino, /^https:\/\/www\.behance\.net\/gallery\/\d+\//, p.id);
    for (const carpeta of ["proyectos", "en/proyectos"]) {
      assert.equal(uno(leer(`${carpeta}/${p.id}.html`), /<a class="detalle__behance" href="([^"]+)"/), destino, `${carpeta}/${p.id}`);
    }
  }
});

test("cada proyecto invita a escribir, con un servicio que existe", () => {
  const servicios = [...SERVICIOS.map((s) => s.pagina), "fotografia"];
  for (const p of PROYECTOS) {
    const servicio = p.servicio ?? CATEGORIAS.find((c) => c.id === p.categoria).servicio;
    if (servicio) assert.ok(servicios.includes(servicio), `${p.id}: no existe el servicio "${servicio}"`);
    const opcion = servicio === "fotografia" ? SERVICIOS.length : SERVICIOS.findIndex((s) => s.pagina === servicio);
    for (const carpeta of ["proyectos", "en/proyectos"]) {
      const elegida = uno(leer(`${carpeta}/${p.id}.html`), /<a class="boton" href="#contacto" data-cotizar="(\d+)"/);
      assert.equal(Number(elegida), servicio ? opcion : SERVICIOS.length + 1, `${carpeta}/${p.id}`); // sin servicio, "Otro"
    }
  }
});

test("al final de la galería está el mismo «Siguiente» de la barra", () => {
  for (const p of PROYECTOS) {
    const html = leer(`proyectos/${p.id}.html`);
    assert.equal(uno(html, /class="siguiente" href="([^"]+)"/), uno(html, /class="detalle__siguiente" href="([^"]+)"/), p.id);
  }
});

test("«Siguiente» recorre todos los proyectos y vuelve al primero", () => {
  const visitados = [];
  let id = PROYECTOS[0].id;
  do {
    visitados.push(id);
    id = uno(leer(`proyectos/${id}.html`), /class="detalle__siguiente" href="([^"]+)\.html"/);
  } while (id !== PROYECTOS[0].id && visitados.length <= PROYECTOS.length);
  assert.deepEqual(visitados, PROYECTOS.map((p) => p.id));
});

describe("buscadores y redes", () => {
  test("cada página declara su dirección y su versión en el otro idioma", () => {
    for (const p of indexadas) {
      const html = leer(p);
      const es = enEspanol(p);
      const alterna = (idioma) => uno(html, new RegExp(`hreflang="${idioma}" href="([^"]+)"`));
      assert.equal(uno(html, /<link rel="canonical" href="([^"]+)"/), url(p), p);
      assert.equal(alterna("es"), url(es), p);
      assert.equal(alterna("en"), url(`en/${es}`), p);
      assert.equal(alterna("x-default"), url(es), p);
    }
  });

  test("no hay dos páginas con el mismo título en un idioma", () => {
    for (const lista of [indexadas.filter((p) => p.startsWith("en/")), indexadas.filter((p) => !p.startsWith("en/"))]) {
      const titulos = lista.map((p) => uno(leer(p), /<title>([^<]+)</));
      assert.equal(new Set(titulos).size, titulos.length);
    }
  });

  test("la imagen para compartir existe y cada proyecto usa la suya", () => {
    for (const p of indexadas) {
      const imagen = uno(leer(p), /property="og:image" content="([^"]+)"/);
      assert.ok(imagen?.startsWith(SITIO) && existe(imagen.slice(SITIO.length)), `${p}: ${imagen}`);
    }
    for (const p of PROYECTOS) {
      const portada = p.filas.filter(Array.isArray).flat().find((m) => !m.esVideo).src;
      assert.ok(leer(`proyectos/${p.id}.html`).includes(`property="og:image" content="${SITIO}${portada}"`), p.id);
    }
  });

  test("los datos estructurados se pueden leer", () => {
    for (const p of ["index.html", "en/index.html", ...indexadas.filter((x) => x.includes("proyectos/"))]) {
      const json = JSON.parse(uno(leer(p), /<script type="application\/ld\+json">([\s\S]*?)<\/script>/));
      assert.equal(json["@type"], p.endsWith("index.html") ? "Person" : "CreativeWork", p);
    }
  });

  test("el mapa del sitio tiene todas las páginas, y robots.txt lo señala", () => {
    const mapa = [...leer("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    assert.deepEqual(mapa.sort(), indexadas.map(url).sort());
    assert.ok(leer("robots.txt").includes(`Sitemap: ${SITIO}sitemap.xml`));
    for (const p of sinIndexar) assert.match(leer(p), /<meta name="robots" content="noindex">/, p);
  });
});

test("cada foto tiene sus copias livianas", () => {
  // Las que piden las páginas, en todos sus tamaños
  for (const p of todas) {
    for (const [, lista] of leer(p).matchAll(/\ssrcset="([^"]+)"/g)) {
      for (const parte of lista.split(", ")) {
        const archivo = path.posix.join(path.posix.dirname(p), parte.split(" ")[0]);
        assert.ok(existe(archivo), `${p} pide ${archivo}. Ejecuta: node herramientas/imagenes.mjs`);
      }
    }
  }
  // Las que asoman en las carpetas de Proyectos
  for (const c of CATEGORIAS) for (const f of c.fotos) assert.ok(existe(`images/web/${f}-480.webp`), f);
});
