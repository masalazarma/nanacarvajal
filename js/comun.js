/* ==========================================================================
   COMPORTAMIENTO COMÚN A TODAS LAS PÁGINAS
   --------------------------------------------------------------------------
     1. Cambio entre español e inglés
     1b. Modo claro / oscuro
     2. Sombra del encabezado y botón "volver arriba"
     3. Menú en celular
     4. Aparición de elementos al bajar
     5. Cintas, botón de pausa y videos
     6. Formulario de contacto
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


/* 1. IDIOMA ----------------------------------------------------------------
   Los textos los traduce partes.js. Aquí, al pasar al otro idioma, se conserva
   el filtro (?c=...) y la sección (#...) en la que está la persona */
$$(".idioma a").forEach((a) => a.addEventListener("click", () => {
  a.href = a.href.split(/[?#]/)[0] + location.search + location.hash;
}));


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


/* 3. MENÚ EN CELULAR ------------------------------------------------------- */
const encabezado = $("#encabezado");
const hamburguesa = $(".hamburguesa");
const menuAbierto = () => hamburguesa?.getAttribute("aria-expanded") === "true";
function alternarMenu(abrir, devolverFoco = true) {
  encabezado.classList.toggle("abierto", abrir);
  hamburguesa.setAttribute("aria-expanded", abrir);
  if (abrir) $("#menu a").focus({ preventScroll: true });
  else if (devolverFoco) hamburguesa.focus({ preventScroll: true });
}
if (hamburguesa) {
  hamburguesa.addEventListener("click", () => alternarMenu(!menuAbierto()));
  document.addEventListener("click", (e) => {
    // Se cierra al elegir un enlace o al tocar afuera
    if (menuAbierto() && (!encabezado.contains(e.target) || e.target.closest("a"))) alternarMenu(false, false);
  });
  addEventListener("keydown", (e) => {
    if (!menuAbierto()) return;
    if (e.key === "Escape") alternarMenu(false);
    if (e.key !== "Tab") return;
    // Con el menú abierto, el teclado da la vuelta entre sus opciones
    const primero = $("#menu a");
    if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); hamburguesa.focus(); }
    else if (!e.shiftKey && document.activeElement === hamburguesa) { e.preventDefault(); primero.focus(); }
  });
  // Al girar el celular o agrandar la ventana vuelve la barra completa
  matchMedia("(min-width: 981px)").addEventListener("change", (e) => { if (e.matches && menuAbierto()) alternarMenu(false, false); });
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


/* 5. MOVIMIENTO ------------------------------------------------------------ */
/* Duplica el contenido de las cintas para que el bucle de -50% no tenga cortes.
   La copia es solo visual: los lectores de pantalla no la repiten */
$$("[data-cinta]").forEach((pista) => {
  pista.append(...[...pista.children].map((parte) => {
    const copia = parte.cloneNode(true);
    copia.setAttribute("aria-hidden", "true");
    return copia;
  }));
});

/* Botones de pausa (cinta y tira de logos): cualquiera detiene o reanuda todas
   las animaciones, y se recuerda */
const pausas = $$(".pausa, .tira__pausa");
const marcarPausas = () => pausas.forEach((b) => b.setAttribute("aria-pressed", document.documentElement.classList.contains("en-pausa")));
marcarPausas();
pausas.forEach((boton) => boton.addEventListener("click", () => {
  const pausado = document.documentElement.classList.toggle("en-pausa");
  marcarPausas();
  try { localStorage.setItem("movimiento", pausado ? "pausado" : "activo"); } catch { /* sin guardar */ }
}));

/* La cinta y la tira de logos también se mueven a mano: con scroll horizontal,
   arrastrando con el mouse o con el dedo. En vez de otro desplazamiento, se
   adelanta o atrasa la misma animación: así sigue desde donde quedó */
$$(".cinta, .tira").forEach((caja) => {
  const pista = $("[data-cinta]", caja);
  let dedo = null, x = 0, hora = 0, velocidad = 0, impulso = 0;

  /* Mueve la pista esos píxeles. Responde false si no hay animación (menos movimiento) */
  const mover = (pixeles) => {
    const [animacion] = pista.getAnimations();
    if (!animacion) return false;
    const { duration } = animacion.effect.getComputedTiming();
    const tiempo = animacion.currentTime - (pixeles / (pista.offsetWidth / 2)) * duration;
    animacion.currentTime = ((tiempo % duration) + duration) % duration; // da la vuelta en los dos sentidos
    return true;
  };

  caja.addEventListener("wheel", (e) => {
    // Con Shift, algunos navegadores entregan la rueda vertical como horizontal y otros no
    const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
    const vertical = Math.abs(e.deltaY) > Math.abs(e.deltaX) && !e.shiftKey;
    if (!dx || vertical) return; // el scroll de la página pasa de largo
    cancelAnimationFrame(impulso);
    const escala = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : 1;
    if (mover(-dx * escala)) e.preventDefault(); // y el navegador no vuelve a la página anterior
  }, { passive: false });

  caja.addEventListener("pointerdown", (e) => {
    if (dedo !== null || e.button !== 0 || e.target.closest("button")) return;
    cancelAnimationFrame(impulso);
    [dedo, x, hora, velocidad] = [e.pointerId, e.clientX, e.timeStamp, 0];
    caja.setPointerCapture(dedo);
    caja.classList.add("arrastrando");
  });
  caja.addEventListener("pointermove", (e) => {
    if (e.pointerId !== dedo) return;
    const dx = e.clientX - x;
    mover(dx);
    velocidad = dx / Math.max(e.timeStamp - hora, 1);
    [x, hora] = [e.clientX, e.timeStamp];
  });
  const soltar = (e) => {
    if (e.pointerId !== dedo) return;
    dedo = null;
    caja.classList.remove("arrastrando");
    if (e.type !== "pointerup" || e.timeStamp - hora > 80) return; // se soltó quieta
    // Impulso: sigue un poco y se frena, como cualquier scroll con el dedo
    let antes = performance.now();
    const seguir = (ahora) => {
      const ms = ahora - antes;
      antes = ahora;
      mover(velocidad * ms);
      velocidad *= Math.exp(-ms / 250);
      if (Math.abs(velocidad) > 0.02) impulso = requestAnimationFrame(seguir);
    };
    impulso = requestAnimationFrame(seguir);
  };
  caja.addEventListener("pointerup", soltar);
  caja.addEventListener("pointercancel", soltar); // el dedo iba hacia arriba o abajo: es scroll de la página
  caja.addEventListener("dragstart", (e) => e.preventDefault()); // que el mouse no se lleve la imagen
});

/* Videos: se reproducen solo mientras se ven, y cada uno tiene su botón.
   Si la persona lo pausa, o prefiere menos movimiento, no arranca solo */
const vigiaVideos = new IntersectionObserver((entradas) => {
  entradas.forEach(({ target: v, isIntersecting }) => {
    if (!isIntersecting) v.pause();
    else if (!v.dataset.pausado) v.play().catch(() => {}); // el navegador puede impedirlo
  });
}, { threshold: 0.4 });
$$(".video").forEach((caja) => {
  const v = $("video", caja), boton = $("button", caja);
  if (pocoMovimiento || document.documentElement.classList.contains("en-pausa")) v.dataset.pausado = "si";
  const marcar = () => {
    caja.classList.toggle("andando", !v.paused);
    boton.setAttribute("aria-label", v.paused ? boton.dataset.reproducir : boton.dataset.pausar);
  };
  v.addEventListener("play", marcar);
  v.addEventListener("pause", marcar);
  caja.addEventListener("click", () => {
    if (v.paused) { delete v.dataset.pausado; v.play(); }
    else { v.dataset.pausado = "si"; v.pause(); }
  });
  marcar();
  vigiaVideos.observe(v);
});


/* 6. FORMULARIO ------------------------------------------------------------ */
/* Con un ID de Formspree en CONTACTO (partes.js) el mensaje llega directo a
   Diana. Sin ID, abre el correo de la persona con el mensaje ya escrito. */
$("#formulario")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const en = Idioma.actual === "en";
  const estado = $("#f-estado");
  const enviar = $("button[type=submit]", e.target);
  if (enviar.disabled) return; // ya hay un mensaje en camino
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
  // El botón queda bloqueado y cargando hasta que Formspree responda: así un doble
  // clic no manda el mensaje dos veces. Sin respuesta en 30 segundos, se da por fallido
  const textoBoton = enviar.textContent;
  const limite = new AbortController();
  const reloj = setTimeout(() => limite.abort(), 30_000);
  enviar.disabled = true;
  enviar.textContent = estado.textContent = en ? "Sending…" : "Enviando…";
  e.target.classList.add("enviando");
  try {
    const r = await fetch(`https://formspree.io/f/${CONTACTO.formspree}`, {
      method: "POST",
      signal: limite.signal,
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ _subject: asunto, nombre, email: correo, servicio: tipo, mensaje: idea, _gotcha: e.target.elements._gotcha.value }),
    });
    if (!r.ok) throw new Error(r.status);
    e.target.reset();
    estado.textContent = en ? "Thank you! I'll reply soon." : "¡Gracias! Te respondo pronto.";
  } catch {
    estado.textContent = en ? `It couldn't be sent. Write to ${CONTACTO.correo}` : `No se pudo enviar. Escribe a ${CONTACTO.correo}`;
  } finally {
    clearTimeout(reloj);
    e.target.classList.remove("enviando");
    enviar.textContent = textoBoton;
    enviar.disabled = false;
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


/* ARRANQUE ----------------------------------------------------------------- */
alBajar();
