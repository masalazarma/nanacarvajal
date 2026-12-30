/* Enlaces antiguos: proyecto.html?p=ID lleva a la página propia del proyecto.
   Solo se aceptan los ID de la lista; cualquier otro va a Proyectos */
(() => {
  const id = new URLSearchParams(location.search).get("p");
  const existe = PROYECTOS.some((p) => p.id === id);
  location.replace(existe ? `proyectos/${id}.html` : "proyectos.html");
})();
