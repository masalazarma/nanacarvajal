/* Idioma, modo oscuro, menú y recorrido por los proyectos */
const { test, expect, rutaProyecto, mostrar } = require("../ayudas/navegador");
const { datos } = require("../ayudas/sitio");

const { PROYECTOS, CATEGORIAS } = datos();
const titulo = (p, idioma = "es") => (typeof p.titulo === "string" ? p.titulo : p.titulo[idioma]);

test("el inglés se mantiene al pasar a otra página", async ({ page }) => {
  await page.goto("index.html");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  // Botón o enlace: solo importa que diga EN
  const ingles = page.locator("header, nav").locator("button, a").filter({ hasText: /^\s*EN\s*$/ });
  await (await mostrar(page, ingles)).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("#formulario button[type=submit]")).toHaveText("Send");

  await page.locator("main a.boton--lleno", { hasText: "See projects" }).click();
  await expect(page).toHaveURL(/proyectos/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("h1")).toHaveText("Projects");
});

test("el modo oscuro se recuerda al volver", async ({ page }) => {
  await page.goto("index.html");
  await expect(page.locator("html")).toHaveAttribute("data-tema", "claro");
  await (await mostrar(page, page.locator(".tema"))).click();
  await expect(page.locator("html")).toHaveAttribute("data-tema", "oscuro");
  await page.goto("sobre-mi.html");
  await expect(page.locator("html")).toHaveAttribute("data-tema", "oscuro");
});

test("el menú abre, cierra con Escape y lleva a otra página", async ({ page, isMobile }) => {
  test.skip(!isMobile, "En computador los enlaces están a la vista");
  await page.goto("index.html");
  const boton = page.locator(".hamburguesa").first();
  const enlace = page.locator("#menu").getByRole("link", { name: "Proyectos", exact: true });
  await expect(enlace).not.toBeInViewport();
  await boton.click();
  await expect(boton).toHaveAttribute("aria-expanded", "true");
  await expect(enlace).toBeInViewport();
  await page.keyboard.press("Escape");
  await expect(boton).toHaveAttribute("aria-expanded", "false");
  await expect(enlace).not.toBeInViewport();
  await boton.click();
  await enlace.click();
  await expect(page).toHaveURL(/proyectos/);
});

test("cada categoría muestra solo sus proyectos", async ({ page }) => {
  for (const c of CATEGORIAS) {
    await page.goto(`proyectos.html?c=${c.id}`);
    const esperados = PROYECTOS.filter((p) => c.id === "todos" || p.categoria === c.id).map((p) => titulo(p));
    await expect(page.locator("#grilla h3")).toHaveText(esperados);
  }
});

test("se llega a un proyecto desde las carpetas y «atrás» regresa", async ({ page }) => {
  await page.goto("proyectos.html");
  await page.locator('#archivador [data-c="ilustracion"]').click();
  await expect(page).toHaveURL(/c=ilustracion/);
  const primero = PROYECTOS.find((p) => p.categoria === "ilustracion");
  await page.locator("#grilla a").first().click();
  await expect(page.locator("h1")).toHaveText(titulo(primero));
  await page.goBack();
  await expect(page.locator("#grilla")).toBeVisible();
  await page.goBack();
  await expect(page.locator("#archivador")).toBeVisible();
});

test("la galería respeta el orden de js/proyectos.js, que es el de Behance", async ({ page }) => {
  for (const id of ["diagramacion", "fotografia-de-retrato"]) {
    await page.goto(rutaProyecto(id));
    const proyecto = PROYECTOS.find((p) => p.id === id);
    // Solo el nombre del archivo: la página usa copias livianas, como portada-900.webp
    const nombre = (src) => src.split("/").pop().replace(/-\d+\.webp$|\.\w+$/, "");
    const esperado = proyecto.filas.filter(Array.isArray).flat().map((m) => nombre(m.src));
    const enPagina = await page.locator("#galeria :is(img, video)").evaluateAll((v) => v.map((x) => x.getAttribute("src")));
    expect(enPagina.map(nombre)).toEqual(esperado);
  }
});

test("los enlaces antiguos de proyectos siguen funcionando", async ({ page }) => {
  await page.goto("proyecto.html?p=byoga");
  await expect(page.locator("h1")).toHaveText(titulo(PROYECTOS.find((p) => p.id === "byoga")));
});

test("un proyecto que no existe lleva a la lista", async ({ page }) => {
  await page.goto("proyecto.html?p=no-existe");
  await expect(page).toHaveURL(/proyectos\.html$/);
});

test("un texto malicioso en la dirección no se ejecuta ni se muestra", async ({ page }) => {
  const ataque = encodeURIComponent('"><img src=x onerror="window.atacado=1">');
  for (const ruta of [`proyectos.html?c=${ataque}`, `proyecto.html?p=${ataque}`]) {
    await page.goto(ruta);
    await expect(page.locator("#archivador")).toBeVisible();
    await expect(page.locator('img[src="x"]')).toHaveCount(0);
    expect(await page.evaluate(() => window.atacado)).toBeUndefined();
  }
});

test("una versión nueva del sitio no deja la página recargando sin parar", async ({ page }) => {
  let cargas = 0;
  page.on("load", () => { cargas += 1; });
  await page.route("**/version.txt", (route) => route.fulfill({ contentType: "text/plain", body: "2027-01-01 10:00:00\n" }));
  await page.goto("index.html");
  await expect.poll(() => page.evaluate(() => localStorage.getItem("versiones"))).toContain("2027-01-01 10:00:00");
  await page.reload();
  await page.waitForTimeout(500); // da tiempo a una recarga que no debería ocurrir
  expect(cargas).toBeLessThanOrEqual(3); // abrir, recargar, y una sola actualización
});
