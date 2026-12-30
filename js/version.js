/* ==========================================================================
   CONTROL DE VERSIÓN: evita que el navegador muestre contenido viejo
   --------------------------------------------------------------------------
   GitHub Pages le pide al navegador guardar cada archivo durante 10 minutos.
   Por eso, después de publicar, había que recargar a la fuerza (hard refresh).

   Cómo funciona, sin que nadie tenga que hacer nada:
     1. Al publicar, GitHub escribe la fecha y hora en version.txt.
     2. Al abrir una página se lee esa versión, siempre desde internet.
     3. Si esta página no se había abierto con esa versión, se comparan los
        archivos guardados (HTML, CSS, JS e imágenes) con los publicados.
     4. Si alguno cambió, se guarda el nuevo y la página se recarga sola, una
        única vez por publicación.

   Cada página debe incluir este archivo de primero entre los suyos.
   Con doble clic en el computador (file://) no hace nada: ahí no hay caché.
   ========================================================================== */
(() => {
  if (!location.protocol.startsWith("http")) return;

  // La dirección sin el #ancla: es lo que identifica a cada página en el caché
  const estaPagina = location.href.split("#")[0];
  // version.txt está en la carpeta principal, un nivel arriba de este archivo
  const archivoVersion = new URL("../version.txt", document.currentScript.src);
  const CLAVE = "versiones"; // nombre con el que se recuerda en el navegador

  /* Versión publicada. "no-store" impide que esta respuesta salga del caché */
  async function versionPublicada() {
    const r = await fetch(archivoVersion, { cache: "no-store" });
    const texto = (await r.text()).trim();
    // Solo vale una fecha: descarta errores y el archivo sin procesar por GitHub
    return r.ok && /^\d{4}-\d\d-\d\d \d\d:\d\d:\d\d$/.test(texto) ? texto : null;
  }

  /* Archivos propios que usa la página y que pudieron salir del caché */
  function archivosPorRevisar() {
    const descargas = performance.getEntriesByType("resource");
    // transferSize > 0: llegó por internet en esta visita, ya está al día
    const alDia = new Set(descargas.filter((d) => d.transferSize > 0).map((d) => d.name));
    const usados = [
      estaPagina,
      ...descargas.map((d) => d.name),
      ...[...document.images].map((img) => img.src), // incluye las que cargan al bajar
    ];
    return [...new Set(usados)].filter((url) =>
      url.startsWith(location.origin + "/") && !url.endsWith("/version.txt") && !alDia.has(url));
  }

  /* Pone al día un archivo en el caché. Responde true si el guardado era viejo.
     El "etag" es la huella que GitHub le pone a cada archivo publicado */
  async function actualizar(url) {
    try {
      const guardado = await fetch(url, { cache: "only-if-cached", mode: "same-origin" });
      if (!guardado.ok) return false; // no estaba guardado: se descargará nuevo
      const publicado = await fetch(url, { cache: "no-cache" }); // pregunta a GitHub y actualiza el caché
      return publicado.ok && guardado.headers.get("etag") !== publicado.headers.get("etag");
    } catch {
      return false; // sin conexión, o no estaba guardado
    }
  }

  async function revisar() {
    const version = await versionPublicada();
    if (!version) return;

    // Con qué versión se abrió cada página por última vez: { dirección: versión }
    const vistas = JSON.parse(localStorage.getItem(CLAVE)) || {};
    if (vistas[estaPagina] === version) return;

    const cambios = await Promise.all(archivosPorRevisar().map(actualizar));

    // Se anota ANTES de recargar: así nunca puede quedar recargando sin parar.
    // Se vuelve a leer por si otra pestaña anotó algo mientras tanto
    const alGuardar = JSON.parse(localStorage.getItem(CLAVE)) || {};
    localStorage.setItem(CLAVE, JSON.stringify({ ...alGuardar, [estaPagina]: version }));

    if (cambios.includes(true)) location.reload();
  }

  // Espera a que la página termine de cargar para conocer todos sus archivos.
  // Si algo falla (sin conexión, memoria bloqueada) el sitio sigue funcionando igual
  addEventListener("load", () => revisar().catch(() => {}));
})();
