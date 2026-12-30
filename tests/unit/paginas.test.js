/* Las páginas .html: datos para buscadores, traducciones y archivos que usan */
const { test, describe } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { leer, existe, paginas } = require("../ayudas/sitio");

/* Atributos src y href, sin contar lo que está dentro de comentarios */
const rutas = (html) => [...html.replace(/<!--[\s\S]*?-->/g, "").matchAll(/\s(?:src|href)="([^"]*)"/g)].map((m) => m[1]);

for (const pagina of paginas()) {
  describe(pagina, () => {
    const html = leer(pagina);

    test("tiene idioma, título y descripción", () => {
      assert.match(html, /<html[^>]*\slang="(es|en)"/);
      assert.match(html, /<title>[^<]+<\/title>/);
      // Las páginas que solo redirigen no necesitan descripción
      if (!/http-equiv="refresh"/i.test(html)) assert.match(html, /<meta name="description" content="[^"]+">/);
    });

    test("todos los archivos y páginas que enlaza existen", () => {
      for (const ruta of rutas(html)) {
        if (/^([a-z]+:|\/\/|#)/i.test(ruta)) continue; // externo, correo o ancla
        const limpia = decodeURIComponent(ruta.split(/[?#]/)[0]);
        if (!limpia) continue;
        // El sitio vive en /nanacarvajal/: esa parte equivale a la raíz del repositorio
        let destino = limpia.startsWith("/")
          ? limpia.replace(/^\/(nanacarvajal\/)?/, "")
          : path.posix.join(path.posix.dirname(pagina), limpia);
        if (destino === "" || destino.endsWith("/") || destino === ".") destino = path.posix.join(destino, "index.html");
        assert.ok(existe(destino), `${pagina} enlaza ${ruta}, que no existe`);
      }
    });

    test("ninguna traducción está vacía", () => {
      assert.doesNotMatch(html, /\sdata-en(-placeholder)?="\s*"/);
    });

    test("los enlaces externos son https", () => {
      for (const ruta of rutas(html)) assert.doesNotMatch(ruta, /^(http:|javascript:)/i, ruta);
    });
  });
}

test("version.txt conserva la línea que GitHub completa al publicar", () => {
  assert.match(leer("version.txt"), /^---\n[\s\S]*\n---\n\{\{ site\.time \| date: "%Y-%m-%d %H:%M:%S" \}\}\s*$/);
});
