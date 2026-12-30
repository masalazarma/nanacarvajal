/* ==========================================================================
   PÁGINA PROYECTOS (proyectos.html)
   Dibuja las carpetas por categoría y la grilla filtrable.
   Usa CATEGORIAS e Idioma (partes.js), PROYECTOS y etiquetaFoto (proyectos.js) y $ (comun.js).
   ========================================================================== */

/* Categoría que pide la dirección (?c=...). null = mostrar las carpetas */
function categoriaActual() {
  const c = new URLSearchParams(location.search).get("c");
  return CATEGORIAS.some((x) => x.id === c) ? c : null;
}

/* Vista 1: una carpeta por categoría, con fotos que asoman al pasar el mouse */
function dibujarCarpetas() {
  const giros = [-8, 3, 9]; // inclinación de cada foto
  $("#archivador").innerHTML = CATEGORIAS.map((c, i) => `
    <a class="ficha" href="?c=${c.id}" data-c="${c.id}" style="--fondo:${c.fondo}">
      <span class="ficha__fotos">${c.fotos.map((f, k) =>
        `<img src="${RAIZ}images/web/${f}-480.webp" alt="" loading="lazy" style="--r:${giros[k]}deg;--d:${k * 0.04}s">`).join("")}</span>
      <span class="ficha__forma"></span>
      <span class="ficha__texto"><small>0${i + 1}</small><b>${Idioma.t(c)}</b></span>
    </a>`).join("");
}

/* Vista 2: opciones del filtro y tarjetas de la categoría elegida */
function dibujarGrilla(c) {
  $("#filtro").innerHTML = CATEGORIAS.map((x) =>
    `<button type="button" data-c="${x.id}" class="${x.id === c ? "activa" : ""}" aria-pressed="${x.id === c}">${Idioma.t(x)}</button>`).join("");

  $("#grilla").innerHTML = PROYECTOS
    .filter((p) => c === "todos" || p.categoria === c)
    .map((p, i) => {
      const portada = p.filas.find(Array.isArray)[0]; // la primera fila de fotos, sin contar los textos
      const categoria = CATEGORIAS.find((x) => x.id === p.categoria);
      return `
      <a class="obra" href="${BASE}proyectos/${p.id}.html">
        <div class="obra__imagen">${etiquetaFoto(portada, { raiz: RAIZ, idioma: Idioma.actual, sizes: "(max-width: 640px) 100vw, (max-width: 980px) 50vw, 36vw", extra: i > 1 ? 'loading="lazy"' : "" })}</div>
        <small>${Idioma.t(categoria)}</small>
        <h3>${Idioma.t(p.titulo)}</h3>
        <p>${Idioma.t(p.resumen)}</p>
      </a>`;
    }).join("");
}

/* Muestra la vista que corresponde a la dirección actual */
function mostrar() {
  const c = categoriaActual();
  $("#obras").classList.toggle("en-carpetas", !c);
  $("#archivador").hidden = Boolean(c);
  $("#vista-grilla").hidden = !c;
  $("#miga-todos").classList.toggle("activa", c === "todos");
  // La tercera miga muestra la categoría, salvo en "todos"
  $("#miga-actual").textContent = c && c !== "todos" ? Idioma.t(CATEGORIAS.find((x) => x.id === c)) : "";
  if (c) dibujarGrilla(c); else dibujarCarpetas();
  $("#obras").classList.remove("cargando"); // ya no hace falta reservar el espacio
}

/* Cambia de categoría sin recargar y deja el botón "atrás" funcionando */
function ir(c) {
  history.pushState(null, "", c ? `?c=${c}` : location.pathname);
  mostrar();
  scrollTo({ top: 0, behavior: "instant" });
}

// Clics en carpetas y filtro
$("#obras").addEventListener("click", (e) => {
  const opcion = e.target.closest("[data-c]");
  // Con Cmd/Ctrl/Shift se respeta "abrir en otra pestaña"
  if (!opcion || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  ir(opcion.dataset.c);
});
$("#miga-todos").addEventListener("click", () => ir("todos"));
$("#miga-categorias").addEventListener("click", () => ir(null));
addEventListener("popstate", mostrar);          // botones atrás / adelante
mostrar();
