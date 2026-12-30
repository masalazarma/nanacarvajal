/* Lee el sitio desde el disco para las pruebas unitarias, sin navegador */
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const RAIZ = path.resolve(__dirname, "../..");
const NO_ES_SITIO = new Set(["node_modules", "tests", "playwright-report", "test-results"]);

const leer = (ruta) => fs.readFileSync(path.join(RAIZ, ruta), "utf8");

/* Existe con el mismo nombre exacto. Mac no distingue mayúsculas, pero GitHub
   Pages sí: "Foto.jpg" y "foto.jpg" son archivos distintos una vez publicados */
function existe(ruta) {
  let carpeta = RAIZ;
  for (const parte of path.normalize(ruta).split(path.sep).filter(Boolean)) {
    if (!fs.existsSync(carpeta) || !fs.statSync(carpeta).isDirectory()) return false;
    if (!fs.readdirSync(carpeta).includes(parte)) return false;
    carpeta = path.join(carpeta, parte);
  }
  return true;
}

/* Todas las páginas .html del sitio, también las que estén en carpetas */
function paginas(carpeta = "") {
  return fs.readdirSync(path.join(RAIZ, carpeta), { withFileTypes: true }).flatMap((e) => {
    if (e.name.startsWith(".") || NO_ES_SITIO.has(e.name)) return [];
    const ruta = path.posix.join(carpeta, e.name);
    if (e.isDirectory()) return paginas(ruta);
    return e.name.endsWith(".html") ? [ruta] : [];
  });
}

/* Ejecuta partes.js y proyectos.js con un navegador de mentira muy pequeño y
   devuelve sus datos. JSON los convierte en objetos comunes, comparables */
function datos() {
  const contexto = vm.createContext({
    document: { documentElement: { classList: { add() {} }, dataset: {}, lang: "es" } },
    localStorage: { getItem: () => null },
    location: { pathname: "/index.html", search: "", href: "http://localhost/" },
    matchMedia: () => ({ matches: false }),
    URL, URLSearchParams,
  });
  for (const archivo of ["js/partes.js", "js/proyectos.js"]) vm.runInContext(leer(archivo), contexto, { filename: archivo });
  const sacar = (nombre) => JSON.parse(vm.runInContext(`JSON.stringify(${nombre})`, contexto));
  return {
    PROYECTOS: sacar("PROYECTOS"),
    CATEGORIAS: sacar("CATEGORIAS"),
    SERVICIOS: sacar("SERVICIOS"),
    CLIENTES: sacar("CLIENTES"),
    CONTACTO: sacar("CONTACTO"),
    enlaceCorreo: vm.runInContext("enlaceCorreo", contexto),
  };
}

module.exports = { RAIZ, leer, existe, paginas, datos };
