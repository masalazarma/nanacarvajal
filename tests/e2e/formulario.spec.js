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
  await expect(page.locator("#f-estado")).toContainText("3 días hábiles");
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

test("no envía sin mensaje, ni con uno de solo espacios", async ({ page, formspree }) => {
  await llenar(page);
  for (const vacio of ["", "   \n "]) {
    await page.locator("#f-mensaje").fill(vacio);
    await enviar(page);
    expect(await page.locator("#f-mensaje").evaluate((c) => c.validity.valueMissing)).toBe(true);
    await expect(page.locator("#f-estado")).toBeEmpty();
  }
  expect(formspree.envios).toHaveLength(0);
});

test("cada campo tiene su nombre a la vista y se dice cuándo responde", async ({ page }) => {
  for (const [pagina, plazo] of [["index.html", "3 días hábiles"], ["en/index.html", "3 business days"]]) {
    await page.goto(pagina);
    for (const id of ["f-nombre", "f-correo", "f-tipo", "f-mensaje"]) {
      const nombre = await page.locator(`label[for="${id}"]`).boundingBox();
      const campo = await page.locator(`#${id}`).boundingBox();
      expect(nombre.height).toBeGreaterThan(10);
      expect(nombre.y + nombre.height).toBeLessThanOrEqual(campo.y);
    }
    await expect(page.locator(".formulario__plazo")).toContainText(plazo);
  }
});

test("«Contáctame» deja la tarjeta completa debajo del menú", async ({ page }) => {
  await page.locator(".boton--nav").click();
  await expect(page.locator("#contacto")).toBeInViewport();
  const espacio = () => page.evaluate(() => document.querySelector("#contacto").getBoundingClientRect().top - document.querySelector("#encabezado").getBoundingClientRect().bottom);
  await page.waitForTimeout(1800); // bajada suave y aparición de la tarjeta
  expect(await espacio()).toBeGreaterThanOrEqual(0);
  expect(await espacio()).toBeLessThan(80);
});

test("«Cotizar» deja elegido el servicio en el formulario", async ({ page }) => {
  await page.locator('[data-cotizar="2"]').click();
  await expect(page.locator("#f-tipo option:checked")).toHaveText(SERVICIOS[2].es);
});

/* Deja el envío esperando, como en una conexión lenta. Devuelve cómo responderlo */
function demorar(formspree) {
  let responder;
  formspree.espera = new Promise((r) => { responder = r; });
  return responder;
}
const boton = (page) => page.locator("#formulario button[type=submit]");
const animacion = (page) => boton(page).evaluate((b) => getComputedStyle(b, "::before").animationName);

for (const [nombre, codigo, respuesta] of [["llega", 200, "Gracias"], ["falla", 500, "No se pudo"]]) {
  test(`el botón se bloquea y muestra que está cargando hasta que el mensaje ${nombre}`, async ({ page, formspree }) => {
    formspree.codigo = codigo;
    const responder = demorar(formspree);
    await llenar(page);
    const normal = await boton(page).evaluate((b) => getComputedStyle(b).backgroundColor);
    expect(await animacion(page)).toBe("none");

    await boton(page).dblclick();
    await expect(boton(page)).toBeDisabled();
    await expect(boton(page)).toHaveText("Enviando…");
    await expect(page.locator("#f-estado")).toHaveText("Enviando…"); // para lectores de pantalla
    expect(await animacion(page)).toBe("girar");
    await page.mouse.move(0, 0);
    await expect.poll(() => boton(page).evaluate((b) => getComputedStyle(b).backgroundColor)).not.toBe(normal);

    // Otros intentos de enviarlo mientras tanto
    await boton(page).click({ force: true });
    await page.locator("#f-nombre").press("Enter");
    await page.locator("#formulario").evaluate((f) => f.requestSubmit());
    await page.waitForTimeout(300); // tiempo para un segundo envío que no debería ocurrir
    expect(formspree.envios).toHaveLength(1);
    await expect(boton(page)).toBeDisabled();

    responder();
    await expect(page.locator("#f-estado")).toContainText(respuesta);
    await expect(boton(page)).toBeEnabled();
    await expect(boton(page)).toHaveText("Enviar");
    expect(await animacion(page)).toBe("none");
    expect(formspree.envios).toHaveLength(1);
  });
}

test("si no hay respuesta en 30 segundos, avisa y desbloquea el botón", async ({ page, formspree }) => {
  await page.clock.install();
  const responder = demorar(formspree);
  await llenar(page);
  await enviar(page);
  await expect.poll(() => formspree.envios.length).toBe(1);
  await page.clock.fastForward(29_000);
  await expect(boton(page)).toBeDisabled();
  await page.clock.fastForward(2_000);
  await expect(page.locator("#f-estado")).toContainText(CONTACTO.correo);
  await expect(boton(page)).toBeEnabled();
  await expect(page.locator("#f-nombre")).toHaveValue("Ana Prueba");
  responder();
});

test("envía al formulario de Diana, con la trampa para robots vacía y escondida", async ({ page, formspree }) => {
  const destino = `https://formspree.io/f/${CONTACTO.formspree}`;
  await expect(page.locator("#formulario")).toHaveAttribute("action", destino); // también sirve sin JavaScript
  await expect(page.locator("#formulario")).toHaveAttribute("method", "post");
  await expect(page.locator('[name="_gotcha"]')).toHaveAttribute("tabindex", "-1");
  await llenar(page);
  await enviar(page);
  await expect(page.locator("#f-estado")).toContainText("Gracias");
  expect(formspree.envios[0].url()).toBe(destino);
  expect(formspree.envios[0].postDataJSON()._gotcha).toBe("");
});

test("en inglés responde en inglés", async ({ page, formspree }) => {
  await page.goto("en/index.html");
  await page.locator("#f-nombre").fill("Ana");
  await page.locator("#f-correo").fill("ana@example.com");
  await page.locator("#f-tipo").selectOption({ label: SERVICIOS[1].en });
  await page.locator("#f-mensaje").fill("A book");
  const responder = demorar(formspree);
  await enviar(page);
  await expect(boton(page)).toHaveText("Sending…");
  responder();
  await expect(page.locator("#f-estado")).toContainText("Thank");
  await expect(page.locator("#f-estado")).toContainText("3 business days");
  await expect(boton(page)).toHaveText("Send");
});
