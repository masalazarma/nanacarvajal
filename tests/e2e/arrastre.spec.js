/* La cinta amarilla y la tira de logos se pueden mover a mano: con el trackpad,
   con el mouse y con el dedo, sin estorbar el scroll de la página */
const { test, expect } = require("../ayudas/navegador");

const TIRAS = [
  { nombre: "cinta amarilla", caja: ".cinta", pista: ".cinta__pista" },
  { nombre: "tira de logos", caja: ".tira", pista: ".tira__pista" },
];
const estado = (pista) => pista.evaluate((e) => getComputedStyle(e).animationPlayState);
const scrollPagina = (page) => page.evaluate(() => scrollY);

/* Abre el inicio con las animaciones en pausa, para medir solo lo que se mueve a mano */
async function abrir(page, t, { pausada = true } = {}) {
  if (pausada) await page.addInitScript(() => localStorage.setItem("movimiento", "pausado"));
  await page.goto("index.html");
  const caja = page.locator(t.caja), pista = page.locator(t.pista);
  await caja.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
  const { x, y, width, height } = await caja.boundingBox();
  return { pista, x: x + width / 2, y: y + height / 2 };
}

/* Cuánto se movió, en píxeles, por el camino más corto: la tira da la vuelta */
async function medir(pista, accion) {
  const leer = () => pista.evaluate((e) => ({ x: new DOMMatrix(getComputedStyle(e).transform).m41, vuelta: e.offsetWidth / 2 }));
  const antes = await leer();
  await accion();
  const { x, vuelta } = await leer();
  return ((x - antes.x + vuelta * 1.5) % vuelta) - vuelta / 2;
}

/* Un dedo de verdad: el navegador decide si es scroll de la página o de la tira */
async function deslizar(page, desde, hasta) {
  const cdp = await page.context().newCDPSession(page);
  const enviar = (type, puntos) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: puntos });
  await enviar("touchStart", [desde]);
  for (let i = 1; i <= 10; i++) {
    await enviar("touchMove", [{ x: desde.x + ((hasta.x - desde.x) * i) / 10, y: desde.y + ((hasta.y - desde.y) * i) / 10 }]);
  }
  await page.waitForTimeout(150); // el dedo se queda quieto: sin impulso al soltar
  await enviar("touchEnd", []);
}

for (const t of TIRAS) {
  test.describe(t.nombre, () => {
    test("se mueve con el scroll horizontal, en los dos sentidos", async ({ page, isMobile }) => {
      test.skip(isMobile, "En celular se mueve con el dedo");
      const { pista, x, y } = await abrir(page, t);
      await page.mouse.move(x, y);
      const pagina = await scrollPagina(page);
      const rueda = (dx) => async () => { await page.mouse.wheel(dx, 0); await page.waitForTimeout(100); };
      expect(await medir(pista, rueda(120))).toBeCloseTo(-120, 0);
      expect(await medir(pista, rueda(-300))).toBeCloseTo(300, 0); // pasa del comienzo y da la vuelta
      expect(await scrollPagina(page)).toBe(pagina);
    });

    test("deja pasar el scroll vertical de la página", async ({ page }) => {
      const { pista, x, y } = await abrir(page, t);
      await page.mouse.move(x, y);
      const pagina = await scrollPagina(page);
      expect(await medir(pista, () => page.mouse.wheel(4, 200))).toBeCloseTo(0, 0);
      await expect.poll(() => scrollPagina(page)).toBeGreaterThan(pagina);
    });

    test("se arrastra con el mouse y sigue en pausa si estaba en pausa", async ({ page, isMobile }) => {
      test.skip(isMobile, "En celular no hay mouse");
      const { pista, x, y } = await abrir(page, t);
      await page.mouse.move(x, y);
      expect(await medir(pista, async () => {
        await page.mouse.down();
        await page.mouse.move(x - 150, y, { steps: 5 });
        await page.waitForTimeout(150);
        await page.mouse.up();
      })).toBeCloseTo(-150, 0);
      expect(await estado(pista)).toBe("paused");
      expect(await medir(pista, () => page.mouse.move(x + 100, y))).toBeCloseTo(0, 0); // ya se soltó
    });

    test("al soltarla sigue andando desde donde quedó", async ({ page, isMobile }) => {
      test.skip(isMobile, "En celular no hay mouse");
      const { pista, x, y } = await abrir(page, t, { pausada: false });
      await page.mouse.move(x, y);
      await expect.poll(() => estado(pista)).toBe("paused");
      const movido = await medir(pista, async () => {
        await page.mouse.down();
        await page.mouse.move(x - 200, y, { steps: 5 });
        await page.waitForTimeout(150);
        await page.mouse.up();
        await page.mouse.move(0, 0);
        await expect.poll(() => estado(pista)).toBe("running");
      });
      expect(movido).toBeLessThan(-190);
      expect(movido).toBeGreaterThan(-300); // no volvió al comienzo ni saltó
    });

    test("se desliza con el dedo", async ({ page, isMobile }) => {
      test.skip(!isMobile, "Solo pantallas táctiles");
      const { pista, x, y } = await abrir(page, t);
      const pagina = await scrollPagina(page);
      const movido = await medir(pista, () => deslizar(page, { x: x + 60, y }, { x: x - 60, y }));
      expect(movido).toBeLessThan(-90);
      expect(movido).toBeGreaterThan(-125);
      expect(await scrollPagina(page)).toBe(pagina);
    });

    test("con el dedo hacia arriba baja la página, no la tira", async ({ page, isMobile }) => {
      test.skip(!isMobile, "Solo pantallas táctiles");
      const { pista, x, y } = await abrir(page, t);
      const pagina = await scrollPagina(page);
      expect(await medir(pista, () => deslizar(page, { x, y }, { x, y: y - 200 }))).toBeCloseTo(0, 0);
      await expect.poll(() => scrollPagina(page)).toBeGreaterThan(pagina);
    });
  });
}

test("el impulso del dedo la hace seguir un poco y se frena", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Solo pantallas táctiles");
  const { pista, x, y } = await abrir(page, TIRAS[1]);
  const cdp = await page.context().newCDPSession(page);
  const movido = await medir(pista, async () => {
    await cdp.send("Input.synthesizeScrollGesture", { x: x + 60, y, xDistance: -120, speed: 1200, preventFling: false, gestureSourceType: "touch" });
    await page.waitForTimeout(1500);
  });
  expect(movido).toBeLessThan(-130);
  expect(await medir(pista, () => page.waitForTimeout(300))).toBeCloseTo(0, 0);
});

test("el botón de pausa de la cinta sigue funcionando", async ({ page }) => {
  await page.goto("index.html");
  await page.locator(".pausa").click();
  await expect(page.locator(".pausa")).toHaveAttribute("aria-pressed", "true");
});
