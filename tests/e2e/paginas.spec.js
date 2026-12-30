/* Todas las páginas abren bien, en computador y en celular */
const { AxeBuilder } = require("@axe-core/playwright");
const { test, expect, rutaProyecto } = require("../ayudas/navegador");
const { datos, leer, paginas } = require("../ayudas/sitio");

const { PROYECTOS } = datos();

// La plantilla y las páginas que solo redirigen se prueban aparte
const normales = paginas().filter((p) => p !== "proyecto.html" && !/http-equiv="refresh"/i.test(leer(p)));
const rutas = [...new Set([...normales, ...PROYECTOS.map((p) => rutaProyecto(p.id))])];

for (const ruta of rutas) {
  test(`${ruta} abre completa y sin desbordarse`, async ({ page }) => {
    await page.goto(ruta);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("h1")).not.toBeEmpty();

    // Pide también las imágenes que esperan a que la persona baje
    const rotas = await page.evaluate(async () => {
      const imagenes = [...document.images];
      imagenes.forEach((i) => { i.loading = "eager"; });
      await Promise.all(imagenes.map((i) => i.decode().catch(() => {})));
      return imagenes.filter((i) => i.getAttribute("src") && !i.naturalWidth).map((i) => i.src);
    });
    expect(rotas, "Imágenes que no cargan").toEqual([]);

    const sobra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(sobra, "Píxeles que se salen del ancho de la pantalla").toBeLessThanOrEqual(0);
  });
}

/* Fallas que el sitio ya tenía cuando se crearon las pruebas: contraste del logo y
   de las migas de Proyectos, y nombre accesible del logo. Se corrigen con el menú
   nuevo; al mezclarlo hay que vaciar esta lista para que no vuelvan */
const POR_CORREGIR = ["color-contrast", "label-content-name-mismatch"];

for (const ruta of ["index.html", "proyectos.html", "sobre-mi.html", rutaProyecto("diagramacion")]) {
  test(`${ruta} es accesible`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(ruta);
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).disableRules(POR_CORREGIR).analyze();
    const graves = violations.filter((v) => ["serious", "critical"].includes(v.impact));
    expect(graves.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`)).toEqual([]);
  });
}
