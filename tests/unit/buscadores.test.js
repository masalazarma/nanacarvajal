/* Lo que leen los buscadores y las IA. Muchos de sus robots no ejecutan
   JavaScript, así que aquí se revisa el HTML tal como sale del servidor */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { datos, leer, paginas } = require("../ayudas/sitio");

const { PROYECTOS, SERVICIOS, CONTACTO } = datos();
const visibles = paginas().filter((p) => p !== "proyecto.html");
const deServicio = paginas().filter((p) => /(^|\/)servicios\//.test(p));
const texto = (p) => leer(p)
  .replace(/<!--[\s\S]*?-->|<head>[\s\S]*?<\/head>|<script[\s\S]*?<\/script>/g, "")
  .replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ");
const datosDe = (p) => JSON.parse(leer(p).match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);

test("menú, contacto y pie están en el HTML de todas las páginas", () => {
  for (const p of visibles) {
    const html = leer(p);
    for (const parte of ['id="menu"', 'id="formulario"', 'class="pie"']) assert.equal(html.split(parte).length, 2, `${p}: ${parte}`);
    assert.ok(texto(p).includes(CONTACTO.correo), `${p}: falta el correo`);
    assert.ok(texto(p).includes("Manizales, Colombia"), `${p}: falta la ciudad`);
  }
});

test("los servicios de Inicio están en el HTML, en los dos idiomas", () => {
  for (const [p, idioma] of [["index.html", "es"], ["en/index.html", "en"]]) {
    for (const s of SERVICIOS) for (const t of [s[idioma], s.texto[idioma], ...s.incluye[idioma]]) assert.ok(texto(p).includes(t), `${p}: falta «${t}»`);
  }
});

test("Proyectos enlaza todos los proyectos desde el HTML", () => {
  for (const carpeta of ["", "en/"]) {
    for (const { id } of PROYECTOS) assert.ok(leer(`${carpeta}proyectos.html`).includes(`proyectos/${id}.html"`), `${carpeta}proyectos.html: ${id}`);
  }
});

test("cada página de servicio dice qué es y dónde, y muestra proyectos", () => {
  assert.equal(deServicio.length, 10);
  for (const p of deServicio) {
    const html = leer(p);
    assert.match(html.match(/<title>([^<]+)</)[1], /Manizales/, p);
    assert.match(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1], /Manizales/, p);
    assert.ok(html.split('class="obra"').length > 3, `${p}: muestra menos de tres proyectos`);
    const json = datosDe(p);
    assert.equal(json["@type"], "Service", p);
    assert.equal(json.provider.name, "Diana Carvajal", p);
    assert.deepEqual(json.areaServed.map((a) => a.name), ["Manizales", "Colombia", p.startsWith("en/") ? "Worldwide" : "Todo el mundo"], p);
    assert.match(texto(p), p.startsWith("en/") ? /remotely with clients anywhere in the world/ : /a distancia con clientes de cualquier parte del mundo/, p);
  }
});

test("el pie de cada página lleva a todos los servicios", () => {
  for (const p of visibles) {
    const pie = leer(p).split('class="pie"')[1];
    assert.equal(new Set(pie.match(/servicios\/[a-z-]+\.html/g)).size, 5, p);
  }
});

test("cada página tiene su propia descripción", () => {
  for (const ingles of [true, false]) {
    const lista = visibles.filter((p) => p.startsWith("en/") === ingles).map((p) => leer(p).match(/name="description" content="([^"]+)"/)[1]);
    assert.equal(new Set(lista).size, lista.length);
  }
});

test("los datos estructurados no inventan dirección, teléfono ni reseñas", () => {
  for (const p of visibles) {
    const json = leer(p).match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "";
    assert.doesNotMatch(json, /streetAddress|postalCode|telephone|priceRange|aggregateRating|"review"/, p);
  }
});

test("Inicio lleva el código que verifica el sitio en Google", () => {
  // Google lo revisa cada cierto tiempo: si se quita, se pierde el acceso a Search Console
  for (const p of ["index.html", "en/index.html"]) assert.match(leer(p), /<meta name="google-site-verification" content="[\w-]{43}">/, p);
});
