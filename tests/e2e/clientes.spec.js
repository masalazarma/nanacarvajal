/* La tira de logos «He trabajado con» del inicio */
const { test, expect, mostrar } = require("../ayudas/navegador");

const INICIO = "index.html";
const estilo = (locator, propiedad) => locator.evaluate((e, p) => getComputedStyle(e)[p], propiedad);
const posicion = (pista) => pista.evaluate((e) => new DOMMatrix(getComputedStyle(e).transform).m41);

/* Lleva la tira a la pantalla y espera a que carguen sus logos */
async function verTira(page) {
  const tira = page.locator(".tira");
  await tira.scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0); // con el mouse encima se detiene
  return { tira, pista: tira.locator(".tira__pista"), listas: tira.locator("ul"), pausa: page.locator(".tira__pausa") };
}

test("los logos son negros y con fondo transparente", async ({ page }) => {
  await page.goto(INICIO);
  const logos = await page.locator(".tira ul:first-child img").evaluateAll((imagenes) => Promise.all(imagenes.map(async (img) => {
    const copia = new Image();
    copia.src = img.src;
    await copia.decode();
    const lienzo = Object.assign(document.createElement("canvas"), { width: copia.width, height: copia.height });
    const ctx = lienzo.getContext("2d");
    ctx.drawImage(copia, 0, 0);
    const { data } = ctx.getImageData(0, 0, lienzo.width, lienzo.height);
    let transparentes = 0, conColor = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] === 0) transparentes++;
      else if (data[i] || data[i + 1] || data[i + 2]) conColor++;
    }
    return { nombre: img.alt, conColor, transparente: transparentes / (data.length / 4) };
  })));
  expect(logos).toHaveLength(7);
  for (const l of logos) {
    expect(l.conColor, `${l.nombre} tiene píxeles de color`).toBe(0);
    expect(l.transparente, `${l.nombre} tiene fondo`).toBeGreaterThan(0.3);
  }
});

test("la tira toma el fondo de la página, y en modo oscuro los logos pasan a blanco", async ({ page }) => {
  await page.goto(INICIO);
  const { tira, listas } = await verTira(page);
  const logo = listas.first().locator("img").first();
  const ficha = listas.first().locator("li").first();
  const transparente = "rgba(0, 0, 0, 0)";
  expect(await estilo(logo, "filter")).toBe("none");
  for (const parte of [tira, ficha]) expect(await estilo(parte, "backgroundColor")).toBe(transparente);
  const claro = await estilo(page.locator("body"), "backgroundColor");

  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await (await mostrar(page, page.locator(".tema"))).click();
  await expect(page.locator("html")).toHaveAttribute("data-tema", "oscuro");
  expect(await estilo(logo, "filter")).toBe("invert(1)"); // negro invertido es blanco
  for (const parte of [tira, ficha]) expect(await estilo(parte, "backgroundColor")).toBe(transparente);
  expect(await estilo(page.locator("body"), "backgroundColor")).not.toBe(claro);
});

test("se desplaza en una sola fila y el bucle no tiene cortes", async ({ page }) => {
  await page.goto(INICIO);
  const { tira, pista, listas } = await verTira(page);
  const antes = await posicion(pista);
  await expect.poll(() => posicion(pista)).toBeLessThan(antes);

  // La copia mide lo mismo que la original y cada una llena la tira
  await expect(listas).toHaveCount(2);
  const [ancho, copia] = await listas.evaluateAll((l) => l.map((u) => u.getBoundingClientRect().width));
  expect(copia).toBeCloseTo(ancho, 1);
  expect(ancho).toBeGreaterThanOrEqual(await tira.evaluate((e) => e.clientWidth));
  const centros = await listas.locator("li").evaluateAll((l) => l.map((e) => { const c = e.getBoundingClientRect(); return Math.round(c.top + c.height / 2); }));
  expect(new Set(centros).size).toBe(1);
  // Y no ensancha la página
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});

test("los lectores de pantalla escuchan cada logo una sola vez", async ({ page }) => {
  await page.goto(INICIO);
  await verTira(page);
  await expect(page.locator(".tira").getByRole("img")).toHaveCount(7);
});

test("su botón la pausa, junto con las demás animaciones, y se recuerda", async ({ page }) => {
  await page.goto(INICIO);
  let { pista, pausa } = await verTira(page);
  await expect(pausa).toHaveAccessibleName("Pausar animaciones");
  await pausa.click();
  for (const boton of [pausa, page.locator(".pausa")]) await expect(boton).toHaveAttribute("aria-pressed", "true");
  expect(await estilo(pista, "animationPlayState")).toBe("paused");

  await page.reload();
  ({ pista, pausa } = await verTira(page));
  await expect(pausa).toHaveAttribute("aria-pressed", "true");
  expect(await estilo(pista, "animationPlayState")).toBe("paused");
  await pausa.click();
  await page.mouse.move(0, 0);
  await expect.poll(() => estilo(pista, "animationPlayState")).toBe("running");
  await expect(page.locator(".pausa")).toHaveAttribute("aria-pressed", "false");
});

test("se detiene al pasar el mouse", async ({ page, isMobile }) => {
  test.skip(isMobile, "En celular no hay mouse");
  await page.goto(INICIO);
  const { tira, pista } = await verTira(page);
  await tira.hover();
  await expect.poll(() => estilo(pista, "animationPlayState")).toBe("paused");
});

test("con menos movimiento se ven los siete logos quietos", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(INICIO);
  const { tira, pista, listas, pausa } = await verTira(page);
  expect(await estilo(pista, "animationName")).toBe("none");
  await expect(listas.nth(1)).toBeHidden();
  await expect(pausa).toBeHidden(); // no hay nada que pausar
  const caja = await tira.boundingBox();
  const logos = listas.first().locator("img");
  await expect(logos).toHaveCount(7);
  for (const logo of await logos.all()) {
    const c = await logo.boundingBox();
    expect(c.x).toBeGreaterThanOrEqual(caja.x);
    expect(c.x + c.width).toBeLessThanOrEqual(caja.x + caja.width);
  }
});

test("en inglés también está, con su botón traducido", async ({ page }) => {
  await page.goto("en/index.html");
  const { pausa } = await verTira(page);
  await expect(page.locator(".clientes .antetitulo")).toHaveText("I've worked with");
  await expect(pausa).toHaveAccessibleName("Pause animations");
});
