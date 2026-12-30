/* Los datos de js/partes.js: contacto, servicios, clientes y categorías */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { datos, existe, leer, paginas } = require("../ayudas/sitio");

const { PROYECTOS, CATEGORIAS, SERVICIOS, CLIENTES, CONTACTO, enlaceCorreo } = datos();

test("cada servicio lista lo mismo en español y en inglés", () => {
  for (const s of SERVICIOS) {
    assert.ok(s.es && s.en && s.texto.es && s.texto.en, `Falta un texto en ${s.es}`);
    assert.equal(s.incluye.es.length, s.incluye.en.length, s.es);
  }
});

test("cada categoría tiene proyectos, traducción y fotos que existen", () => {
  for (const c of CATEGORIAS) {
    assert.ok(c.es && c.en, `Falta un texto en ${c.id}`);
    if (c.id !== "todos") assert.ok(PROYECTOS.some((p) => p.categoria === c.id), `"${c.id}" no tiene proyectos`);
    for (const f of c.fotos) assert.ok(existe(`images/${f}.jpg`), `No existe images/${f}.jpg`);
  }
});

test("los logos de los clientes existen", () => {
  for (const c of CLIENTES) if (c.logo) assert.ok(existe(c.logo), `No existe ${c.logo}`);
});

test("el contacto usa un correo válido y redes con https", () => {
  assert.match(CONTACTO.correo, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  for (const red of ["behance", "linkedin"]) assert.equal(new URL(CONTACTO[red]).protocol, "https:");
  // Va el ID solo, no la dirección completa
  assert.match(CONTACTO.formspree, /^[a-z0-9]*$/i);
});

test("enlaceCorreo conserva tildes, saltos de línea y símbolos", () => {
  const url = new URL(enlaceCorreo("Cotización: A & B", "¡Hola!\n¿50% listo?"));
  assert.equal(url.protocol, "mailto:");
  assert.equal(url.pathname, CONTACTO.correo);
  assert.equal(url.searchParams.get("subject"), "Cotización: A & B");
  assert.equal(url.searchParams.get("body"), "¡Hola!\n¿50% listo?");
});

test("no se publican teléfonos ni precios", () => {
  for (const archivo of [...paginas(), "js/partes.js", "js/proyectos.js"]) {
    const texto = leer(archivo);
    assert.doesNotMatch(texto, /tel:|wa\.me|api\.whatsapp/i, `Hay un teléfono en ${archivo}`);
    assert.doesNotMatch(texto, /(\+57[\s-]?)?\b3\d{2}[\s-]?\d{3}[\s-]?\d{4}\b/, `Hay un celular en ${archivo}`);
  }
  // "$" seguido de un número es un precio; "${" es código y no cuenta
  assert.doesNotMatch(JSON.stringify(SERVICIOS), /\$\s?\d|\b(COP|USD)\b/, "Hay un precio en los servicios");
});
