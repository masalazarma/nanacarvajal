/* Páginas de servicios: se llega desde Inicio y dejan elegido el servicio al cotizar */
const { test, expect } = require("../ayudas/navegador");

test("de la tarjeta de Inicio a su página, y de ahí al formulario", async ({ page }) => {
  await page.goto("index.html");
  await page.locator(".servicio h3 a", { hasText: "Ilustración" }).click();
  await expect(page).toHaveURL(/servicios\/ilustracion\.html$/);
  await page.locator(".oferta .boton--lleno").click();
  await expect(page.locator("#f-tipo")).toHaveValue("Ilustración");
});

test("«Ver ejemplos» lleva a la página del servicio, o a la pieza que lo muestra", async ({ page }) => {
  await page.goto("index.html");
  await page.locator(".servicio__ejemplos", { hasText: "Ver ejemplos" }).first().click();
  await expect(page).toHaveURL(/servicios\/[a-z-]+\.html$/);
  for (const [texto, pieza] of [["Ver botones", "#foto-botones"], ["Ver objetos", "#foto-productos"]]) {
    await page.goto("index.html");
    await page.locator(".servicio__ejemplos", { hasText: texto }).click();
    await expect(page.locator(pieza)).toBeInViewport();
  }
});

test("el menú marca «Servicios» solo dentro de sus páginas", async ({ page }) => {
  const marcado = page.locator("#menu > a[aria-current]");
  await page.goto("servicios/ilustracion.html");
  await expect(marcado).toHaveText("Servicios");
  await page.goto("en/servicios/ilustracion.html");
  await expect(marcado).toHaveText("Services");
  await page.goto("proyectos.html");
  await expect(marcado).toHaveText("Proyectos");
});

test("cada página de servicio elige su propio tema en el formulario", async ({ page }) => {
  const temas = { "identidad-corporativa": "Identidad corporativa", "diseno-editorial": "Impresos y editorial", "redes-sociales": "Redes sociales", fotografia: "Fotografía" };
  for (const [id, tema] of Object.entries(temas)) {
    await page.goto(`servicios/${id}.html`);
    await page.locator(".oferta .boton--lleno").click();
    await expect(page.locator("#f-tipo")).toHaveValue(tema);
  }
});
