/* Idioma, modo oscuro y recorrido por los proyectos */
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

test("ES/EN lleva a la misma página, con su filtro y su sección", async ({ page }) => {
  const idioma = (codigo) => page.locator(`.idioma a[hreflang="${codigo}"]`);
  await page.goto("proyectos.html?c=ilustracion");
  await (await mostrar(page, idioma("en"))).click();
  await expect(page).toHaveURL(/\/en\/proyectos\.html\?c=ilustracion$/);
  await expect(page.locator("#filtro .activa")).toHaveText("Illustration");

  await page.goto("index.html#servicios");
  await (await mostrar(page, idioma("en"))).click();
  await expect(page).toHaveURL(/\/en\/index\.html#servicios$/);

  await page.goto(`en/${rutaProyecto("byoga")}`);
  await (await mostrar(page, idioma("es"))).click();
  await expect(page).toHaveURL((url) => url.pathname === `/${rutaProyecto("byoga")}`);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
});

test("el enlace de arriba regresa a la categoría del proyecto y «Siguiente» abre otro", async ({ page }) => {
  await page.goto(rutaProyecto("byoga"));
  await page.locator(".detalle__siguiente").click();
  await expect(page.locator("h1")).toHaveText(titulo(PROYECTOS[PROYECTOS.findIndex((p) => p.id === "byoga") + 1]));
  await page.goto(rutaProyecto("byoga"));
  await expect(page.locator(".detalle__volver")).toHaveText("← Ilustración");
  await page.locator(".detalle__volver").click();
  await expect(page).toHaveURL(/proyectos\.html\?c=ilustracion$/);
});

test("al terminar las fotos, la carpeta abre el proyecto siguiente", async ({ page }) => {
  await page.goto(rutaProyecto("byoga"));
  await page.locator("a.siguiente").click();
  await expect(page.locator("h1")).toHaveText(titulo(PROYECTOS[PROYECTOS.findIndex((p) => p.id === "byoga") + 1]));
});

test("«Quiero algo así» baja al formulario con el servicio elegido", async ({ page }) => {
  for (const [id, tema] of [["byoga", "Ilustración"], ["fundacion-rafael-pombo", "Redes sociales"], ["diagramacion", "Impresos y editorial"], ["fotografia-de-retrato", "Fotografía"]]) {
    await page.goto(rutaProyecto(id));
    await page.locator(".detalle__barra .boton").click();
    await expect(page.locator("#f-tipo")).toHaveValue(tema);
    await expect(page.locator("#contacto")).toBeInViewport();
  }
});

test("las pestañas de Proyectos se leen en los dos modos y no se pisan", async ({ page }) => {
  for (const ruta of ["proyectos.html", "proyectos.html?c=fotografia", "proyectos.html?c=todos"]) {
    for (const tema of ["claro", "oscuro"]) {
      await page.goto(ruta);
      await page.evaluate((t) => { document.documentElement.dataset.tema = t; }, tema);
      // El fondo claro de la pestaña está en ::before, donde axe no mira el contraste
      for (const id of ["#miga-todos", "#miga-categorias"]) await expect(page.locator(id)).toHaveCSS("color", "rgb(29, 21, 18)");
    }
    const cajas = await page.locator(".obras__migas > *").evaluateAll((v) => v.filter((x) => x.offsetWidth && x.textContent).map((x) => x.getBoundingClientRect().toJSON()));
    for (let i = 1; i < cajas.length; i++) expect(cajas[i].left >= cajas[i - 1].right || cajas[i].top >= cajas[i - 1].bottom).toBe(true);
  }
});

test("en celular el filtro va arriba, se desliza y muestra la categoría elegida", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Solo cambia en celular");
  await page.goto("proyectos.html?c=montajes");
  const filtro = page.locator("#filtro");
  const caja = await filtro.boundingBox();
  expect(caja.y).toBeLessThan(page.viewportSize().height / 2);
  expect(caja.y).toBeLessThan((await page.locator("#grilla").boundingBox()).y);
  expect(await filtro.evaluate((f) => f.scrollWidth > f.clientWidth)).toBe(true);
  await expect(filtro.locator(".activa")).toBeInViewport({ ratio: 0.9 });
  await filtro.locator('[data-c="fotografia"]').click();
  await expect(page).toHaveURL(/c=fotografia/);
});

test("en celular cada pieza ocupa todo el ancho", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Solo cambia en celular");
  await page.goto(rutaProyecto("fundacion-rafael-pombo"));
  const anchos = await page.locator(".fila > *").evaluateAll((v) => v.map((x) => x.getBoundingClientRect().width));
  for (const a of anchos) expect(a).toBeCloseTo(page.viewportSize().width, 0);
});

test("la página de error ofrece salidas", async ({ page }) => {
  await page.goto("404.html");
  const salidas = await page.locator("main .acciones a, .perdida__ingles a").evaluateAll((v) => v.map((a) => a.getAttribute("href")));
  expect(salidas).toHaveLength(3);
  for (const s of salidas) {
    await page.goto(s);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator(".perdida")).toHaveCount(0);
  }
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
