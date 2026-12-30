/* Formulario de contacto. Formspree está simulado en tests/ayudas/navegador.js:
   ninguna de estas pruebas envía un mensaje real */
const { test, expect } = require("../ayudas/navegador");
const { datos } = require("../ayudas/sitio");

const { CONTACTO, SERVICIOS } = datos();

test.beforeEach(async ({ page }) => {
  await page.goto("index.html");
  // Si el sitio todavía no tiene un ID de Formspree, se usa uno de mentira
  await page.evaluate(() => { CONTACTO.formspree ||= "prueba"; });
});

async function llenar(page) {
  await page.locator("#f-nombre").fill("Ana Prueba");
  await page.locator("#f-correo").fill("ana@example.com");
  await page.locator("#f-tipo").selectOption({ label: SERVICIOS[1].es });
  await page.locator("#f-mensaje").fill("Un cuento <b>ilustrado</b>");
}
const enviar = (page) => page.locator("#formulario button[type=submit]").click();

test("envía los datos una vez, agradece y queda vacío", async ({ page, formspree }) => {
  await llenar(page);
  await enviar(page);
  await expect(page.locator("#f-estado")).toContainText("Gracias");
  await expect(page.locator("#f-nombre")).toHaveValue("");
  expect(formspree.envios).toHaveLength(1);
  const cuerpo = formspree.envios[0].postData();
  for (const dato of ["Ana Prueba", "ana@example.com", SERVICIOS[1].es, "ilustrado"]) expect(cuerpo).toContain(dato);
});

test("si el envío falla, lo dice, da el correo y conserva lo escrito", async ({ page, formspree }) => {
  formspree.codigo = 500;
  await llenar(page);
  await enviar(page);
  await expect(page.locator("#f-estado")).toContainText(CONTACTO.correo);
  await expect(page.locator("#f-nombre")).toHaveValue("Ana Prueba");
});

test("no envía si falta un dato o el correo está mal escrito", async ({ page, formspree }) => {
  await enviar(page);
  await llenar(page);
  await page.locator("#f-correo").fill("ana-sin-arroba");
  await enviar(page);
  expect(await page.locator("#f-correo").evaluate((c) => c.validity.valid)).toBe(false);
  await expect(page.locator("#f-estado")).toBeEmpty();
  expect(formspree.envios).toHaveLength(0);
});

test("«Cotizar» deja elegido el servicio en el formulario", async ({ page }) => {
  await page.locator('[data-cotizar="2"]').click();
  await expect(page.locator("#f-tipo option:checked")).toHaveText(SERVICIOS[2].es);
});
