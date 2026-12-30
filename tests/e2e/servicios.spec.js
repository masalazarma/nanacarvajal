/* Páginas de servicios: se llega desde Inicio y dejan elegido el servicio al cotizar */
const { test, expect } = require("../ayudas/navegador");

test("de la tarjeta de Inicio a su página, y de ahí al formulario", async ({ page }) => {
  await page.goto("index.html");
  await page.locator(".servicio h3 a", { hasText: "Ilustración" }).click();
  await expect(page).toHaveURL(/servicios\/ilustracion\.html$/);
  await page.locator(".oferta .boton--lleno").click();
  await expect(page.locator("#f-tipo")).toHaveValue("Ilustración");
});

test("cada página de servicio elige su propio tema en el formulario", async ({ page }) => {
  const temas = { "identidad-corporativa": "Identidad corporativa", "diseno-editorial": "Impresos y editorial", "redes-sociales": "Redes sociales", fotografia: "Fotografía" };
  for (const [id, tema] of Object.entries(temas)) {
    await page.goto(`servicios/${id}.html`);
    await page.locator(".oferta .boton--lleno").click();
    await expect(page.locator("#f-tipo")).toHaveValue(tema);
  }
});
