/* Los datos de js/proyectos.js: que estén completos y que sus fotos existan */
const { test, describe } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { imageSizeFromFile } = require("image-size/fromFile");
const { RAIZ, datos, existe } = require("../ayudas/sitio");

const { PROYECTOS, CATEGORIAS } = datos();

/* Fotos y videos de un proyecto, sin los textos que van entre filas */
const piezas = (p) => p.filas.filter(Array.isArray).flat();

/* Un texto puede ser igual en los dos idiomas ("Logysto") o llevar { es, en } */
function revisarTexto(texto, donde) {
  const versiones = typeof texto === "string" ? [texto] : [texto?.es, texto?.en];
  for (const v of versiones) assert.ok(typeof v === "string" && v.trim(), `Falta un texto o su traducción en ${donde}`);
}

test("cada proyecto tiene un id único que sirve para un enlace", () => {
  const ids = PROYECTOS.map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length, "Hay ids repetidos");
  for (const id of ids) assert.match(id, /^[a-z0-9]+(-[a-z0-9]+)*$/);
});

test("los destacados van primero: Rafael Pombo, caricatura y diagramación", () => {
  assert.deepEqual(PROYECTOS.slice(0, 3).map((p) => p.id),
    ["fundacion-rafael-pombo", "caricatura-de-opinion", "diagramacion"]);
});

test("ninguna foto aparece en dos proyectos", () => {
  // Ya pasó: Fotografía de retrato mostraba fotos de otro proyecto
  const dueno = new Map();
  for (const p of PROYECTOS) {
    for (const { src } of piezas(p)) {
      assert.ok(!dueno.has(src) || dueno.get(src) === p.id, `${src} está en "${dueno.get(src)}" y en "${p.id}"`);
      dueno.set(src, p.id);
    }
  }
});

for (const p of PROYECTOS) {
  describe(`proyecto ${p.id}`, () => {
    test("tiene categoría válida y textos en español e inglés", () => {
      assert.ok(CATEGORIAS.some((c) => c.id === p.categoria && c.id !== "todos"), `Categoría desconocida: ${p.categoria}`);
      revisarTexto(p.titulo, "titulo");
      revisarTexto(p.resumen, "resumen");
      for (const campo of ["texto", "hice"]) {
        assert.ok(p[campo].es.length > 0, `"${campo}" está vacío`);
        assert.equal(p[campo].es.length, p[campo].en.length, `"${campo}" no tiene lo mismo en los dos idiomas`);
        [...p[campo].es, ...p[campo].en].forEach((t) => revisarTexto(t, campo));
      }
      p.filas.filter((f) => !Array.isArray(f)).forEach((f) => revisarTexto(f, "filas"));
    });

    test("sus enlaces son direcciones seguras (https)", () => {
      for (const [texto, url] of p.enlaces || []) {
        revisarTexto(texto, "enlaces");
        assert.equal(new URL(url).protocol, "https:", url);
      }
    });

    test("sus fotos y videos existen, con descripción y medidas correctas", async () => {
      assert.ok(piezas(p).length > 0, "La galería está vacía");
      for (const m of piezas(p)) {
        assert.ok(existe(m.src), `No existe ${m.src}`);
        assert.ok(m.alt?.trim(), `Falta la descripción de ${m.src}`);
        if (m.esVideo) {
          assert.ok(existe(m.poster), `No existe ${m.poster}`);
          continue;
        }
        // Se compara la proporción: con otra, la foto se vería deformada
        const real = await imageSizeFromFile(path.join(RAIZ, m.src));
        const diferencia = Math.abs(m.ancho / m.alto - real.width / real.height) / (real.width / real.height);
        assert.ok(diferencia < 0.01, `${m.src} mide ${real.width}x${real.height}, no ${m.ancho}x${m.alto}`);
      }
    });
  });
}
