/* ==========================================================================
   VERSIONES LIVIANAS DE LAS FOTOS
   --------------------------------------------------------------------------
   Crea en images/web/ las copias WebP que usan las páginas. Se ejecuta después
   de agregar o cambiar fotos en images/ (la primera vez, antes: npm install y
   npx playwright install chromium):
       node herramientas/imagenes.mjs

   Solo convierte las fotos nuevas o cambiadas, y borra las copias que ya no
   tienen original. Usa el codificador de Chromium, que ya viene con las pruebas.
   Los anchos deben ser los mismos de anchosWeb() en js/proyectos.js.
   ========================================================================== */
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const ANCHOS = [480, 900];
const MAXIMO = 1280;
const CALIDAD = 0.74;

const IMAGENES = fileURLToPath(new URL("../images", import.meta.url));
const WEB = join(IMAGENES, "web");

const archivos = (carpeta) => (existsSync(carpeta) ? readdirSync(carpeta, { recursive: true }).map((f) => join(carpeta, f)) : []);
const sinExtension = (archivo) => archivo.slice(0, -extname(archivo).length);

// "caricatura/vineta" -> sus copias "caricatura/vineta-480.webp", "-900.webp"...
const copias = new Map();
for (const archivo of archivos(WEB).filter((f) => f.endsWith(".webp"))) {
  const foto = relative(WEB, archivo).replace(/-\d+\.webp$/, "");
  copias.set(foto, [...(copias.get(foto) ?? []), archivo]);
}

const originales = archivos(IMAGENES).filter((f) => /\.(jpg|png)$/.test(f) && !/^(web|logos)[\\/]/.test(relative(IMAGENES, f)));
const vigentes = new Set(originales.map((f) => sinExtension(relative(IMAGENES, f))));
let borradas = 0;
for (const [foto, lista] of copias) {
  if (vigentes.has(foto)) continue;
  lista.forEach((f) => rmSync(f));
  borradas += lista.length;
}

/* Falta convertirla, o cambió después. El minuto de margen es porque al descargar
   el repositorio todos los archivos quedan con casi la misma hora */
const pendientes = originales.filter((f) => {
  const lista = copias.get(sinExtension(relative(IMAGENES, f)));
  return !lista || Math.min(...lista.map((c) => statSync(c).mtimeMs)) < statSync(f).mtimeMs - 60_000;
});

if (pendientes.length) {
  const navegador = await chromium.launch();
  const pagina = await navegador.newPage();
  for (const original of pendientes) {
    const foto = sinExtension(relative(IMAGENES, original));
    copias.get(foto)?.forEach((f) => rmSync(f));
    const tipo = original.endsWith(".png") ? "png" : "jpeg";
    const datos = `data:image/${tipo};base64,${readFileSync(original, "base64")}`;
    const versiones = await pagina.evaluate(async ([origen, anchos, maximo, calidad]) => {
      const imagen = new Image();
      imagen.src = origen;
      await imagen.decode();
      const { naturalWidth: ancho, naturalHeight: alto } = imagen;
      return [...anchos.filter((w) => w < ancho), Math.min(ancho, maximo)].map((w) => {
        const lienzo = document.createElement("canvas");
        lienzo.width = w;
        lienzo.height = Math.round((alto * w) / ancho);
        const c = lienzo.getContext("2d");
        c.imageSmoothingQuality = "high";
        c.drawImage(imagen, 0, 0, lienzo.width, lienzo.height);
        return [w, lienzo.toDataURL("image/webp", calidad).split(",")[1]];
      });
    }, [datos, ANCHOS, MAXIMO, CALIDAD]);
    mkdirSync(dirname(join(WEB, foto)), { recursive: true });
    for (const [ancho, webp] of versiones) writeFileSync(join(WEB, `${foto}-${ancho}.webp`), webp, "base64");
  }
  await navegador.close();
}

console.log(`${pendientes.length} fotos convertidas, ${borradas} copias sobrantes borradas.`);
