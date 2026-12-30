/* Base de las pruebas E2E. Cada prueba recibe una página vigilada:
     - Nada sale a internet: lo externo se bloquea y Formspree se simula, así que
       nunca le llega un mensaje de prueba a Diana.
     - Si hay un error de JavaScript, un archivo que falta o una violación de la
       política de seguridad (CSP), la prueba falla aunque lo demás esté bien. */
const base = require("@playwright/test");
const { existe } = require("./sitio");

const test = base.test.extend({
  /* Envíos que recibió el Formspree simulado. "codigo" es lo que responde
     y "espera", una promesa opcional que demora la respuesta */
  formspree: async ({}, use) => use({ envios: [], codigo: 200 }), // eslint-disable-line no-empty-pattern

  page: async ({ page, context, baseURL, formspree }, use) => {
    const problemas = [];
    const propio = (url) => url.startsWith(baseURL);

    await context.route((url) => !propio(url.href), async (route) => {
      const pedido = route.request();
      if (new URL(pedido.url()).hostname === "formspree.io") {
        // Antes de un POST a otro sitio el navegador pide permiso con OPTIONS
        const headers = { "access-control-allow-origin": "*", "access-control-allow-headers": "*" };
        if (pedido.method() === "OPTIONS") return route.fulfill({ status: 204, headers });
        formspree.envios.push(pedido);
        await formspree.espera; // una prueba puede demorar la respuesta
        return route.fulfill({ status: formspree.codigo, headers, json: { ok: formspree.codigo === 200 } });
      }
      // Vacío en vez de cortado: las fuentes de Google no deben contar como error
      const css = pedido.resourceType() === "stylesheet";
      return route.fulfill({ status: 200, contentType: css ? "text/css" : "text/plain", body: "" });
    });

    // 404.html pide sus archivos desde /nanacarvajal/, que aquí es la raíz
    const publicada = `${baseURL}nanacarvajal/`;
    await context.route(`${publicada}**`, async (route) => {
      const url = route.request().url().replace(publicada, baseURL);
      return route.fulfill({ response: await route.fetch({ url }) });
    });

    page.on("pageerror", (e) => problemas.push(`Error de JavaScript: ${e.message}`));
    page.on("console", (m) => {
      if (m.type() !== "error") return;
      // Los archivos propios que faltan se reportan abajo, con su dirección
      if (m.text().startsWith("Failed to load resource")) return;
      problemas.push(`Consola: ${m.text()}`);
    });
    page.on("response", (r) => {
      if (propio(r.url()) && r.status() >= 400) problemas.push(`${r.status()} en ${r.url()}`);
    });

    await use(page);
    base.expect(problemas, "La página no debe tener errores").toEqual([]);
  },
});

/* Dirección de un proyecto: página propia si existe, o la plantilla con ?p= */
const rutaProyecto = (id) => (existe(`proyectos/${id}.html`) ? `proyectos/${id}.html` : `proyecto.html?p=${id}`);

/* En celular el idioma y el modo oscuro pueden estar dentro del menú */
async function mostrar(page, control) {
  const visible = control.filter({ visible: true }).first();
  if (!(await visible.isVisible())) await page.locator(".hamburguesa").filter({ visible: true }).first().click();
  await base.expect(visible).toBeVisible();
  return visible;
}

/* GitHub muestra 404.html en cualquier dirección que no exista */
const ruta404 = "404.html";

module.exports = { ruta404, test, expect: base.expect, rutaProyecto, mostrar };
