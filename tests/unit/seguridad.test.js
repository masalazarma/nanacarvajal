/* La política de seguridad (CSP) de cada página, y que el HTML no lleve código */
const { test, describe } = require("node:test");
const assert = require("node:assert/strict");
const { leer, paginas } = require("../ayudas/sitio");

const politica = (html) => html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)">/);
const esperada = politica(leer("index.html"))?.[1];

test("la política solo permite JavaScript del propio sitio", () => {
  const reglas = new Map(esperada.split("; ").map((r) => [r.split(" ")[0], r.split(" ").slice(1).join(" ")]));
  assert.equal(reglas.get("default-src"), "'none'");
  assert.equal(reglas.get("script-src"), "'self'");
  assert.equal(reglas.get("base-uri"), "'none'");
});

for (const pagina of paginas()) {
  describe(pagina, () => {
    const html = leer(pagina).replace(/<!--[\s\S]*?-->/g, "");

    test("lleva la misma política que las demás, antes de cargar archivos", () => {
      const encontrada = politica(html);
      assert.equal(encontrada?.[1], esperada);
      assert.ok(encontrada.index < html.search(/<(script|link|style)\b/));
    });

    test("no tiene código dentro del HTML ni scripts de otros sitios", () => {
      for (const [, atributos] of html.matchAll(/<script\b([^>]*)>/g)) {
        if (atributos.includes('type="application/ld+json"')) continue; // datos para Google, no se ejecutan
        assert.match(atributos, /\ssrc="(?!https?:|\/\/)[^"]+"/, `<script${atributos}>`);
      }
      assert.doesNotMatch(html, /<[^>]+\son[a-z]+\s*=/i);
    });
  });
}
