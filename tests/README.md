# Pruebas y linter

El sitio publicado no necesita nada de esto. Sirve para revisar los cambios antes de mezclarlos.

GitHub ejecuta tres verificaciones en cada pull request (`.github/workflows/pruebas.yml`):

| Verificación | Qué revisa |
|---|---|
| **Linter** | Errores y malas prácticas en el JavaScript, el CSS y el HTML |
| **Pruebas unitarias** | Que los proyectos tengan sus textos en los dos idiomas, que las fotos existan y no se repitan entre proyectos, que los enlaces sirvan y que no se publiquen teléfonos ni precios. También las páginas generadas: una por proyecto e idioma, datos para Google y redes, mapa del sitio y copias livianas de las fotos. Que los servicios, los proyectos y el contacto se lean sin JavaScript. Que «Quiero algo así» deje elegido un servicio que existe y que las preguntas no publiquen cuentas ni llaves. Y que todas lleven la política de seguridad, sin código dentro del HTML |
| **Pruebas E2E** | El sitio en un navegador real, en computador y celular: todas las páginas, idioma, modo oscuro, categorías, galerías y formulario (campos obligatorios, nombres a la vista y plazo de respuesta). En celular, el filtro de Proyectos arriba y una pieza por fila. El menú con mouse, dedo y teclado. Las animaciones y videos se pueden pausar, las tiras se mueven a mano, y nada salta al cargar. Accesibilidad de las páginas principales. Bloqueo de código inyectado |

El formulario se prueba con un Formspree simulado: nunca se envía un mensaje real.

## Ejecutarlas en el computador

Necesitas [Node.js](https://nodejs.org) 22 o más nuevo. La primera vez:

```
npm ci
npx playwright install chromium
```

Después:

```
npm run lint        linter
npm run test:unit   pruebas unitarias
npm run test:e2e    pruebas E2E
npm test            todas las pruebas
```

## Si una verificación falla en GitHub

Abre **Details** junto a la verificación en rojo: el mensaje dice qué archivo o texto falta. Si falló una prueba E2E, al final de la página de la ejecución se descarga `reporte-e2e`, con el detalle de cada paso.
