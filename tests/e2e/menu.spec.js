/* El menú: barra en computador, y panel que se abre con un botón en celular */
const { AxeBuilder } = require("@axe-core/playwright");
const { test, expect, rutaProyecto, ruta404 } = require("../ayudas/navegador");

const PROYECTO = rutaProyecto("byoga");
const menu = (page) => page.locator("#menu");
const boton = (page) => page.locator(".hamburguesa");
const enlace = (page, nombre) => menu(page).getByRole("link", { name: nombre, exact: true });
const alto = (page) => page.locator("#encabezado").evaluate((e) => e.getBoundingClientRect().height);
const enfocado = (page) => page.evaluate(() => document.activeElement.textContent.trim() || document.activeElement.className);

async function abrir(page) {
  await boton(page).click();
  await expect(boton(page)).toHaveAttribute("aria-expanded", "true");
  await expect(enlace(page, "Proyectos")).toBeVisible();
}
async function esperarCerrado(page) {
  await expect(boton(page)).toHaveAttribute("aria-expanded", "false");
  await expect(menu(page)).toBeHidden();
}

test.describe("en todas las páginas", () => {
  for (const [ruta, actual] of [["index.html", "Inicio"], ["proyectos.html", "Proyectos"], ["sobre-mi.html", "Sobre mí"], [PROYECTO, "Proyectos"], [ruta404, null]]) {
    test(`${ruta} tiene el mismo menú y marca dónde está la persona`, async ({ page }) => {
      await page.goto(ruta);
      await expect(menu(page).locator(":scope > a")).toHaveText(["Inicio", "Proyectos", "Servicios", "Sobre mí"]);
      await expect(menu(page).locator(":scope > a[aria-current]")).toHaveText(actual ? [actual] : []);
      await expect(menu(page).locator('.idioma [aria-current="true"]')).toHaveText("ES");
      await expect(page.locator(".boton--nav")).toBeVisible();
      await expect(page.locator(".logo")).toBeVisible();
    });
  }

  test("en inglés dice lo mismo y sus enlaces siguen en inglés", async ({ page }) => {
    await page.goto(`en/${PROYECTO}`);
    await expect(menu(page).locator(":scope > a")).toHaveText(["Home", "Projects", "Services", "About me"]);
    await expect(page.locator(".boton--nav")).toHaveText("Contact me");
    const destinos = await page.locator("#menu > a, .logo").evaluateAll((v) => v.map((a) => new URL(a.href).pathname));
    for (const d of destinos) expect(d).toMatch(/^\/en\/[a-z-]+\.html$/);
  });

  test("la barra es delgada, no cambia de alto y sigue a la vista al bajar", async ({ page }) => {
    await page.goto("index.html");
    expect(await alto(page)).toBeLessThanOrEqual(60);
    const antes = await alto(page);
    await page.evaluate(() => scrollTo({ top: 1500, behavior: "instant" }));
    await expect(page.locator("#encabezado")).toHaveClass(/bajo/);
    expect(await alto(page)).toBe(antes);
    expect(await page.locator("#encabezado").evaluate((e) => Math.round(e.getBoundingClientRect().top))).toBe(0);
  });

  test("«Contáctame» lleva al formulario sin que la barra tape el título", async ({ page }) => {
    await page.goto("sobre-mi.html");
    await page.locator(".boton--nav").click();
    await expect(page).toHaveURL(/#contacto$/);
    await expect(page.locator("#contacto")).toBeInViewport();
    await expect.poll(() => page.evaluate(() =>
      document.querySelector("#contacto").getBoundingClientRect().top - document.querySelector("#encabezado").getBoundingClientRect().bottom)).toBeGreaterThanOrEqual(0);
  });

  test("con teclado se puede saltar el menú", async ({ page }) => {
    await page.goto("index.html");
    await page.keyboard.press("Tab");
    await expect(page.locator(".saltar")).toBeFocused();
    await expect(page.locator(".saltar")).toBeInViewport();
    await page.keyboard.press("Enter");
    await expect(page.locator("#contenido")).toBeFocused();
    await page.keyboard.press("Tab"); // lo siguiente ya es del contenido, no del menú
    expect(await page.evaluate(() => Boolean(document.activeElement.closest("main")))).toBe(true);
  });
});

test.describe("en computador", () => {
  test.skip(({ isMobile }) => isMobile, "Solo en pantallas anchas");

  test("las opciones están a la vista, sin botón de menú", async ({ page }) => {
    await page.goto("index.html");
    for (const nombre of ["Proyectos", "Servicios", "Sobre mí"]) await expect(enlace(page, nombre)).toBeVisible();
    await expect(page.locator(".tema")).toBeVisible();
    await expect(boton(page)).toBeHidden();
    await expect(menu(page).locator(".solo-celular")).toBeHidden(); // el logo ya lleva a Inicio
  });

  test("cada opción lleva a su lugar", async ({ page }) => {
    await page.goto(PROYECTO);
    await enlace(page, "Servicios").click();
    await expect(page).toHaveURL(/index\.html#servicios$/);
    await expect(page.locator("#servicios")).toBeInViewport();
    await enlace(page, "Sobre mí").click();
    await expect(page).toHaveURL(/sobre-mi\.html$/);
    await enlace(page, "Proyectos").click();
    await expect(page).toHaveURL(/proyectos\.html$/);
    await page.locator(".logo").click();
    await expect(page).toHaveURL(/index\.html$/);
  });
});

test.describe("en celular", () => {
  test.skip(({ isMobile }) => !isMobile, "Solo en pantallas angostas");
  test.beforeEach(async ({ page }) => { await page.goto("index.html"); });

  test("empieza cerrado y el teclado no entra en él", async ({ page }) => {
    await esperarCerrado(page);
    await page.locator(".logo").focus();
    await page.keyboard.press("Tab");
    await expect(page.locator(".boton--nav")).toBeFocused();
  });

  test("se abre debajo de la barra, sin tapar toda la pantalla, y se cierra con el botón", async ({ page }) => {
    await abrir(page);
    await expect.poll(() => page.evaluate(() => { // espera a que termine de bajar
      const barra = document.querySelector("#encabezado").getBoundingClientRect();
      return Math.abs(document.querySelector("#menu").getBoundingClientRect().top - barra.bottom);
    })).toBeLessThanOrEqual(2);
    const panel = await menu(page).boundingBox();
    expect(panel.height).toBeLessThan(page.viewportSize().height * 0.6);
    await expect(page.locator(".boton--nav")).toBeVisible();
    await boton(page).click();
    await esperarCerrado(page);
  });

  test("sus opciones son fáciles de tocar", async ({ page }) => {
    await abrir(page);
    const altos = await page.locator("#menu > a, #menu .idioma a, #menu .tema, .hamburguesa").evaluateAll((v) => v.map((e) => [e.textContent.trim(), e.offsetHeight]));
    expect(altos).toHaveLength(8);
    for (const [nombre, a] of altos) expect(a, nombre).toBeGreaterThanOrEqual(40);
  });

  test("abierto también es accesible", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await abrir(page);
    await page.waitForTimeout(400); // fin de la transición: a medias, el contraste se mide mal
    const { violations } = await new AxeBuilder({ page }).options({ preload: false }).include("#encabezado").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`)).toEqual([]);
  });

  test("con teclado, el foco entra, da la vuelta y vuelve al botón con Escape", async ({ page }) => {
    await boton(page).focus();
    await page.keyboard.press("Enter");
    await expect(enlace(page, "Inicio")).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(boton(page)).toBeFocused();
    const recorrido = [];
    for (let i = 0; i < 9; i++) {
      await page.keyboard.press("Tab");
      recorrido.push(await enfocado(page));
    }
    expect(recorrido).toEqual(["Inicio", "Proyectos", "Servicios", "Sobre mí", "ES", "EN", "Modo oscuro", "Contáctame", "hamburguesa"]);
    await page.keyboard.press("Tab");
    await expect(enlace(page, "Inicio")).toBeFocused();
    await page.keyboard.press("Escape");
    await esperarCerrado(page);
    await expect(boton(page)).toBeFocused();
  });

  test("se cierra al tocar afuera", async ({ page }) => {
    await abrir(page);
    const { width, height } = page.viewportSize();
    await page.mouse.click(width - 4, height - 20);
    await esperarCerrado(page);
    await expect(page).toHaveURL(/index\.html$/);
  });

  test("se cierra al ir a una sección de la misma página", async ({ page }) => {
    await abrir(page);
    await enlace(page, "Servicios").click();
    await esperarCerrado(page);
    await expect(page.locator("#servicios")).toBeInViewport();
    await abrir(page);
    await page.locator(".boton--nav").click();
    await esperarCerrado(page);
    await expect(page.locator("#contacto")).toBeInViewport();
  });

  test("cambiar el modo oscuro no lo cierra", async ({ page }) => {
    await abrir(page);
    await page.locator(".tema").click();
    await expect(page.locator("html")).toHaveAttribute("data-tema", "oscuro");
    await expect(page.locator(".tema")).toHaveAttribute("aria-pressed", "true");
    await expect(menu(page)).toBeVisible();
  });

  test("al girar a una pantalla ancha vuelve la barra completa", async ({ page }) => {
    await abrir(page);
    await page.setViewportSize({ width: 1100, height: 700 });
    await expect(boton(page)).toHaveAttribute("aria-expanded", "false");
    await expect(boton(page)).toBeHidden();
    await expect(enlace(page, "Proyectos")).toBeVisible();
  });
});
