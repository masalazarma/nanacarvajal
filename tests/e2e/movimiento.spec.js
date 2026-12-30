/* Animaciones, videos y estabilidad: que se puedan pausar y que nada salte */
const { test, expect, rutaProyecto } = require("../ayudas/navegador");

const animacion = (page, selector) => page.locator(selector).first().evaluate((e) => getComputedStyle(e).animationPlayState);
const enPausa = (video) => video.evaluate((v) => v.paused);

test("el botón de la cinta pausa las animaciones y se recuerda", async ({ page }) => {
  await page.goto("index.html");
  const pausa = page.locator(".pausa");
  expect(await animacion(page, ".cinta__pista")).toBe("running");
  await pausa.click();
  await expect(pausa).toHaveAttribute("aria-pressed", "true");
  for (const parte of [".cinta__pista", ".adorno", ".mini-cinta div"]) expect(await animacion(page, parte), parte).toBe("paused");

  await page.reload();
  await expect(pausa).toHaveAttribute("aria-pressed", "true");
  expect(await animacion(page, ".cinta__pista")).toBe("paused");
  await pausa.click();
  await page.mouse.move(0, 0); // la cinta también se detiene con el mouse encima
  await expect.poll(() => animacion(page, ".cinta__pista")).toBe("running");
});

test.describe("videos", () => {
  const abrir = async (page) => {
    await page.goto(rutaProyecto("logysto"));
    const caja = page.locator(".video").first();
    return { caja, video: caja.locator("video"), boton: caja.locator("button") };
  };

  test("se reproducen al verse, se pausan con su botón y no arrancan de nuevo", async ({ page }) => {
    const { caja, video, boton } = await abrir(page);
    expect(await enPausa(video)).toBe(true); // todavía no se ve
    await caja.scrollIntoViewIfNeeded();
    await expect.poll(() => enPausa(video)).toBe(false);
    await expect(boton).toHaveAccessibleName("Pausar");
    await boton.click();
    await expect.poll(() => enPausa(video)).toBe(true);
    await expect(boton).toHaveAccessibleName("Reproducir");

    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await expect(caja).not.toBeInViewport();
    await caja.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400); // tiempo para un arranque que no debería ocurrir
    expect(await enPausa(video)).toBe(true);
  });

  test("se detienen al dejar de verse", async ({ page }) => {
    const { caja, video } = await abrir(page);
    await caja.scrollIntoViewIfNeeded();
    await expect.poll(() => enPausa(video)).toBe(false);
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await expect.poll(() => enPausa(video)).toBe(true);
  });

  test("no arrancan solos si la persona prefiere menos movimiento", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const { caja, video, boton } = await abrir(page);
    await caja.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    expect(await enPausa(video)).toBe(true);
    await boton.click(); // pero sí se pueden ver
    await expect.poll(() => enPausa(video)).toBe(false);
  });
});

for (const ruta of ["index.html", "proyectos.html", "proyectos.html?c=todos", rutaProyecto("diagramacion")]) {
  test(`${ruta} no salta mientras carga`, async ({ page }) => {
    await page.addInitScript(() => {
      window.saltos = 0;
      new PerformanceObserver((lista) => {
        for (const e of lista.getEntries()) if (!e.hadRecentInput) window.saltos += e.value;
      }).observe({ type: "layout-shift", buffered: true });
    });
    await page.goto(ruta);
    await page.waitForTimeout(500);
    // Google considera bueno hasta 0,1. Proyectos llegó a tener 0,57
    expect(await page.evaluate(() => window.saltos)).toBeLessThan(0.05);
  });
}
