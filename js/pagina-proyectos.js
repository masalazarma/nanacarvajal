/* ==========================================================================
   PÁGINA PROYECTOS (proyectos.html)
   Dibuja las carpetas por categoría y la grilla filtrable.
   Usa CATEGORIAS e Idioma (partes.js), PROYECTOS y tarjetaProyecto (proyectos.js) y $ (comun.js).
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

/* Vista 2: opciones del filtro y tarjetas de la categoría elegida. En celular el
   filtro es una fila de pestañas de carpeta que se desliza con el dedo */
function dibujarGrilla(c) {
  $("#filtro").innerHTML = CATEGORIAS.map((x) =>
    `<button type="button" data-c="${x.id}" class="${x.id === c ? "activa" : ""}" style="--fondo:${x.fondo}" aria-pressed="${x.id === c}">${Idioma.t(x)}</button>`).join("");
  const filtro = $("#filtro"), activa = $(".activa", filtro);
  filtro.style.setProperty("--activo", CATEGORIAS.find((x) => x.id === c).fondo);
  filtro.scrollLeft = activa.offsetLeft - (filtro.clientWidth - activa.offsetWidth) / 2; // la elegida, a la vista

  $("#grilla").innerHTML = PROYECTOS
    .filter((p) => c === "todos" || p.categoria === c)
    .map((p, i) => tarjetaProyecto(p, i > 1)).join("");
}

/* Muestra la vista que corresponde a la dirección actual */
function mostrar() {
  const c = categoriaActual();
  $("#obras").classList.toggle("en-carpetas", !c);
  $("#archivador").hidden = Boolean(c);
  $("#vista-grilla").hidden = !c;
  for (const [miga, elegida] of [["#miga-todos", c === "todos"], ["#miga-categorias", !c]]) {
    $(miga).classList.toggle("activa", elegida);
    $(miga).setAttribute("aria-pressed", elegida);
  }
  // La tercera miga muestra la categoría, salvo en "todos"
  $("#miga-actual").textContent = c && c !== "todos" ? Idioma.t(CATEGORIAS.find((x) => x.id === c)) : "";
  $("#obras").classList.remove("cargando"); // ya no hace falta reservar el espacio
  if (c) dibujarGrilla(c); else dibujarCarpetas();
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
