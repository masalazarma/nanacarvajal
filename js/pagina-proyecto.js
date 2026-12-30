/* ==========================================================================
   PÁGINA DE UN PROYECTO (proyecto.html?p=ID)
   Llena la barra lateral y la galería con los datos de js/proyectos.js
   ========================================================================== */

const idPedido = new URLSearchParams(location.search).get("p");
const indice = PROYECTOS.findIndex((p) => p.id === idPedido);

if (indice < 0) {
  // Dirección sin proyecto válido: vuelve a la lista
  location.replace("proyectos.html");
} else {
  const proyecto = PROYECTOS[indice];
  const siguiente = PROYECTOS[(indice + 1) % PROYECTOS.length]; // después del último vuelve al primero
  const categoria = CATEGORIAS.find((c) => c.id === proyecto.categoria);

  /* Barra lateral. Se vuelve a dibujar al cambiar de idioma */
  const dibujarInfo = () => {
    const t = (x) => Idioma.t(x);
    const enlaces = (proyecto.enlaces || [])
      .map(([texto, url]) => `<p><a href="${url}" target="_blank" rel="noopener">${t(texto)}</a></p>`).join("");
    document.title = `${t(proyecto.titulo)} — Nana Carvajal`;
    $("#detalle-info").innerHTML = `
      <a class="detalle__volver" href="proyectos.html?c=${categoria.id}">← ${t({ es: "Volver", en: "Back" })}</a>
      <h1>${t(proyecto.titulo)}</h1>
      <div class="detalle__dato"><b>${t({ es: "Categoría", en: "Category" })}</b>${t(categoria)}</div>
      <div class="detalle__dato"><b>${t({ es: "Qué hice", en: "What I did" })}</b><div class="chips">${t(proyecto.hice).map((h) => `<span>${h}</span>`).join("")}</div></div>
      <div class="detalle__dato"><b>${t({ es: "Sobre el proyecto", en: "About the project" })}</b>${t(proyecto.texto).map((p) => `<p>${p}</p>`).join("")}</div>
      ${enlaces ? `<div class="detalle__dato"><b>${t({ es: "Enlaces", en: "Links" })}</b>${enlaces}</div>` : ""}
      <div class="detalle__llamado">
        <a class="boton boton--lleno" href="#contacto">${t({ es: "Trabajemos juntos", en: "Let's work together" })}</a>
        <a class="detalle__siguiente" href="proyecto.html?p=${siguiente.id}">${t({ es: "Siguiente", en: "Next" })}: ${t(siguiente.titulo)} →</a>
      </div>`;
  };

  /* Galería: cada fila reparte el ancho según la proporción de sus imágenes.
     Los textos { es, en } llevan data-en, y comun.js los traduce */
  $("#galeria").innerHTML = proyecto.filas.map((fila, n) => {
    if (!Array.isArray(fila)) {
      const etiqueta = fila.titulo ? "h2" : "p";
      return `<${etiqueta} class="fila-texto" data-en="${fila.en.replace(/"/g, "&quot;")}">${fila.es}</${etiqueta}>`;
    }
    const solaVertical = fila.length === 1 && fila[0].ancho <= fila[0].alto;
    const piezas = fila.map((m) => {
      const medidas = `width="${m.ancho}" height="${m.alto}" style="--p:${(m.ancho / m.alto).toFixed(4)}"`;
      return m.esVideo
        ? `<video src="${m.src}" poster="${m.poster}" ${medidas} aria-label="${m.alt}" autoplay muted loop playsinline></video>`
        : `<img src="${m.src}" ${medidas} alt="${m.alt}" ${n > 1 ? 'loading="lazy"' : ""}>`;
    }).join("");
    return `<div class="fila ${solaVertical ? "fila--sola-vertical" : ""}">${piezas}</div>`;
  }).join("");
  Idioma.aplicar($("#galeria")); // si el visitante ya había elegido inglés

  document.addEventListener("idioma", dibujarInfo);
  dibujarInfo();
}
