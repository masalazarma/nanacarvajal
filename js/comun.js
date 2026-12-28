/* ==========================================================================
   COMPORTAMIENTO COMÚN A TODAS LAS PÁGINAS
   --------------------------------------------------------------------------
     1. Idioma ES / EN
     1b. Modo claro / oscuro
     2. Encabezado que se achica y botón "volver arriba"
     3. Menú a pantalla completa
     4. Aparición de elementos al bajar
     5. Cintas en movimiento
     6. Formulario -> correo
     7. Pie: nombre gigante y stickers que esquivan el cursor
     8. Punto rojo del cursor
     9. Línea de tiempo (solo en Sobre mí)
   Va al final del <body>, cuando el HTML ya existe.
   ========================================================================== */

// Atajos para buscar elementos
const $ = (selector, raiz = document) => raiz.querySelector(selector);
const $$ = (selector, raiz = document) => [...raiz.querySelectorAll(selector)];

// ¿La persona pidió reducir el movimiento en su sistema?
const pocoMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;


/* 1. IDIOMA ---------------------------------------------------------------- */
const Idioma = {
  actual: "es",

  /* Lee o guarda la preferencia. try/catch: algunos navegadores lo bloquean */
  leer() { try { return localStorage.getItem("idioma"); } catch { return null; } },
  guardar(v) { try { localStorage.setItem("idioma", v); } catch { /* sin guardar */ } },

  /* Elige el texto de un objeto { es, en } */
  t(texto) { return typeof texto === "string" ? texto : texto[this.actual]; },

  /* Traduce todo lo que tenga data-en dentro de "raiz" */
  aplicar(raiz = document) {
    $$("[data-en]", raiz).forEach((el) => {
      el.dataset.es ??= el.innerHTML; // la primera vez guarda el español original
      el.innerHTML = el.dataset[this.actual];
    });
    $$("[data-en-placeholder]", raiz).forEach((el) => {
      el.dataset.esPlaceholder ??= el.placeholder;
      el.placeholder = this.actual === "en" ? el.dataset.enPlaceholder : el.dataset.esPlaceholder;
    });
  },

  cambiar(nuevo) {
    this.actual = nuevo === "en" ? "en" : "es";
    this.guardar(this.actual);
    document.documentElement.lang = this.actual;
    $$("[data-idioma]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.idioma === this.actual));
    this.aplicar();
    // Avisa a las páginas que dibujan contenido propio (Proyectos y Proyecto)
    document.dispatchEvent(new Event("idioma"));
  },
};
document.addEventListener("click", (e) => {
  const boton = e.target.closest("[data-idioma]");
  if (boton) Idioma.cambiar(boton.dataset.idioma);
});


/* 1b. MODO CLARO / OSCURO --------------------------------------------------
   El modo inicial lo pone partes.js; aquí solo se cambia y se recuerda.
   Los colores de cada modo están al inicio de css/estilos.css */
function cambiarTema(tema) {
  document.documentElement.dataset.tema = tema;
  $$(".tema").forEach((b) => b.setAttribute("aria-pressed", tema === "oscuro"));
}
cambiarTema(document.documentElement.dataset.tema); // deja el botón al día
document.addEventListener("click", (e) => {
  if (!e.target.closest(".tema")) return;
  const nuevo = document.documentElement.dataset.tema === "oscuro" ? "claro" : "oscuro";
  cambiarTema(nuevo);
  try { localStorage.setItem("tema", nuevo); } catch { /* sin guardar */ }
});


/* 2. ENCABEZADO Y VOLVER ARRIBA -------------------------------------------- */
function alBajar() {
  $("#encabezado")?.classList.toggle("bajo", scrollY > 40);
  $("#arriba")?.classList.toggle("visible", scrollY > 600);
}
addEventListener("scroll", alBajar, { passive: true });
$("#arriba")?.addEventListener("click", () => scrollTo({ top: 0 }));

// Marca en el encabezado la página en la que estamos
const pagina = location.pathname.split("/").pop() || "index.html";
$$(".encabezado__enlaces > a").forEach((a) => {
  if (a.getAttribute("href") === pagina) a.setAttribute("aria-current", "page");
});


/* 3. MENÚ ------------------------------------------------------------------ */
const menu = $("#menu");
function alternarMenu(abrir) {
  menu.classList.toggle("abierto", abrir);
  document.body.style.overflow = abrir ? "hidden" : ""; // congela el fondo
  $$(".hamburguesa").forEach((b) => b.setAttribute("aria-expanded", abrir));
  (abrir ? $(".menu__cerrar") : $(".hamburguesa"))?.focus({ preventScroll: true });
}
if (menu) {
  $$("a", menu).forEach((a, i) => a.style.setProperty("--i", i)); // orden de entrada
  document.addEventListener("click", (e) => {
    if (e.target.closest(".hamburguesa")) alternarMenu(true);
    else if (e.target.closest(".menu__cerrar, .menu a")) alternarMenu(false);
  });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("abierto")) alternarMenu(false);
  });
}


/* 4. APARICIÓN AL BAJAR ---------------------------------------------------- */
const vigia = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("visible");
    vigia.unobserve(e.target); // aparece una sola vez
  });
}, { threshold: 0.08 });
$$(".aparece").forEach((el) => vigia.observe(el));


/* 5. CINTAS ---------------------------------------------------------------- */
/* Duplica el contenido para que el bucle de -50% no tenga cortes */
function armarCintas() {
  $$("[data-cinta]").forEach((pista) => {
    pista.dataset.original ??= pista.innerHTML;
    pista.innerHTML = pista.dataset.original;
    Idioma.aplicar(pista);
    pista.innerHTML += pista.innerHTML;
  });
}
document.addEventListener("idioma", armarCintas);


/* 6. FORMULARIO ------------------------------------------------------------ */
/* Con un ID de Formspree en CONTACTO (partes.js) el mensaje llega directo a
   Diana. Sin ID, abre el correo de la persona con el mensaje ya escrito. */
$("#formulario")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const en = Idioma.actual === "en";
  const estado = $("#f-estado");
  const nombre = $("#f-nombre").value.trim();
  const correo = $("#f-correo").value.trim();
  const tipo = $("#f-tipo").selectedOptions[0].textContent.trim();
  const idea = $("#f-mensaje").value.trim();
  const asunto = `${en ? "Quote" : "Cotización"}: ${tipo}`;

  if (!CONTACTO.formspree) {
    location.href = enlaceCorreo(asunto, `${en ? "Hi Diana!" : "¡Hola Diana!"}\n\n${idea}\n\n${nombre}\n${correo}`);
    estado.textContent = en
      ? `Your email app should open. If not, write to ${CONTACTO.correo}`
      : `Se abrirá tu correo. Si no pasa nada, escribe a ${CONTACTO.correo}`;
    return;
  }
  try {
    const r = await fetch(`https://formspree.io/f/${CONTACTO.formspree}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ _subject: asunto, nombre, email: correo, servicio: tipo, mensaje: idea }),
    });
    if (!r.ok) throw new Error(r.status);
    e.target.reset();
    estado.textContent = en ? "Thank you! I'll reply soon." : "¡Gracias! Te respondo pronto.";
  } catch {
    estado.textContent = en ? `It couldn't be sent. Write to ${CONTACTO.correo}` : `No se pudo enviar. Escribe a ${CONTACTO.correo}`;
  }
});

/* Los botones "Cotizar" dejan elegido su servicio (la opción 0 es la pregunta) */
$$("[data-cotizar]").forEach((b) => b.addEventListener("click", () => {
  $("#f-tipo").selectedIndex = Number(b.dataset.cotizar) + 1;
}));


/* 7. PIE: NOMBRE GIGANTE Y STICKERS ---------------------------------------- */
const gigante = $("#gigante");
if (gigante) {
  /* Dibuja el borde ondulado de los stickers: un círculo cuyo radio sube y
     baja 14 veces en una vuelta */
  let trazo = "";
  for (let i = 0; i < 168; i++) {
    const a = (i / 168) * Math.PI * 2;
    const r = 46 + 4 * Math.cos(14 * a);
    trazo += `${i ? "L" : "M"}${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
  }
  $$(".ondas", gigante).forEach((p) => p.setAttribute("d", trazo + "Z"));

  /* Ajusta el nombre para que ocupe justo el ancho disponible */
  const nombre = $(".gigante__nombre", gigante);
  const ajustarNombre = () => {
    nombre.style.fontSize = "100px";
    nombre.style.fontSize = `${(100 * gigante.clientWidth) / nombre.offsetWidth}px`;
  };
  ajustarNombre();
  addEventListener("resize", ajustarNombre);
  document.fonts?.ready.then(ajustarNombre); // repite cuando cargan las fuentes

  /* Los stickers se corren cuando el cursor se acerca y luego vuelven */
  const piezas = $$(".sticker", gigante);
  const colocar = (p, x = 0, y = 0) => { p.style.transform = `translate(${x}px, ${y}px) rotate(${p.dataset.giro}deg)`; };
  piezas.forEach((p) => { colocar(p); p.style.transition = "transform .5s cubic-bezier(.34,1.56,.64,1)"; });
  if (!pocoMovimiento) {
    gigante.addEventListener("pointermove", (e) => {
      const caja = gigante.getBoundingClientRect();
      piezas.forEach((p) => {
        // Centro original de la pieza, sin contar el desplazamiento
        const cx = caja.left + (parseFloat(p.style.getPropertyValue("--x")) / 100) * caja.width;
        const cy = caja.top + (parseFloat(p.style.getPropertyValue("--y")) / 100) * caja.height;
        const dx = cx - e.clientX, dy = cy - e.clientY;
        const distancia = Math.hypot(dx, dy) || 1;
        const fuerza = Math.max(0, 1 - distancia / 170) * 80; // alcance 170px, empuje máx. 80px
        colocar(p, (dx / distancia) * fuerza, (dy / distancia) * fuerza);
      });
    });
    gigante.addEventListener("pointerleave", () => piezas.forEach((p) => colocar(p)));
  }
}


/* 8. PUNTO DEL CURSOR ------------------------------------------------------ */
const punto = $("#punto");
if (punto && matchMedia("(hover: hover)").matches && !pocoMovimiento) {
  addEventListener("pointermove", (e) => {
    punto.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  }, { passive: true });
} else {
  punto?.remove();
}


/* 9. LÍNEA DE TIEMPO ------------------------------------------------------- */
const linea = $("#linea");
if (linea) {
  const hitos = $$(".hito", linea);
  const fotos = $$("#pila img");
  const avance = $(".linea__avance", linea);
  const actualizar = () => {
    const mitad = innerHeight * 0.55; // altura de pantalla que marca el "ahora"
    const caja = linea.getBoundingClientRect();
    avance.style.height = `${Math.min(100, Math.max(0, ((mitad - caja.top) / caja.height) * 100))}%`;
    // Último hito que ya pasó la marca
    let n = 0;
    hitos.forEach((h, i) => { if (h.getBoundingClientRect().top < mitad) n = i; });
    fotos.forEach((f, i) => {
      f.classList.toggle("actual", i === n);
      f.classList.toggle("previa", i === n - 1);
      f.classList.toggle("previa-2", i === n - 2);
    });
  };
  addEventListener("scroll", actualizar, { passive: true });
  addEventListener("resize", actualizar);
  actualizar();
}


/* ARRANQUE: aplica idioma guardado y estado inicial ------------------------ */
Idioma.cambiar(Idioma.leer());
alBajar();
