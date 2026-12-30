# Portafolio de Nana Carvajal

Sitio en HTML, CSS y JavaScript puro, en español e inglés. Para verlo no hay que instalar nada: abre `index.html` con doble clic.
Para editar sirve cualquier editor de texto, por ejemplo [Visual Studio Code](https://code.visualstudio.com/). Guarda y recarga la página.

```
Se editan a mano
  index.html, proyectos.html, sobre-mi.html   páginas, con sus dos idiomas juntos
  css/estilos.css      colores y diseño
  js/proyectos.js      los proyectos
  js/partes.js         contacto, servicios, clientes, menú y pie
  js/comun.js          menú, formulario y animaciones
  js/version.js        recarga sola la página cuando hay una versión nueva
  images/  videos/     fotos y videos, una carpeta por proyecto

Los crea el generador (no se editan: se pierde el cambio)
  proyectos/           una página por proyecto
  servicios/           una página por servicio
  en/                  todo el sitio en inglés
  404.html             página de error
  sitemap.xml, robots.txt   para los buscadores
  images/web/          copias livianas de las fotos

herramientas/          los programas que crean lo anterior
proyecto.html          lleva los enlaces antiguos a la página nueva de cada proyecto
version.txt            fecha de publicación; la escribe GitHub, no se edita
```

### Después de editar
Con [Node](https://nodejs.org) instalado, abre una terminal en esta carpeta y ejecuta:

```bash
node herramientas/generar.mjs
```

Hazlo siempre que cambies un proyecto, un texto de las páginas, el correo o las redes. Sin este paso, las páginas de proyectos y las de inglés quedan con el contenido anterior.

El generador también copia el menú, los servicios, el contacto y el pie dentro de cada página, entre `<!-- PARTES -->` y `<!-- /PARTES -->`. Así los leen los buscadores y las IA que no ejecutan JavaScript. No escribas entre esas marcas: se edita en `js/partes.js`.

## A) Cómo editar

### Agregar un proyecto (`js/proyectos.js`)
1. Crea una carpeta en `images/`, por ejemplo `images/mi-proyecto/`, y guarda ahí las fotos en **JPG**. Usa nombres sin espacios ni tildes. Con unos 1600 px de ancho es suficiente.
2. Al inicio de la lista `PROYECTOS` hay una **plantilla**. Cópiala, quita las marcas de comentario y complétala.
3. En `foto("mi-proyecto/portada", 1200, 1200, "Descripción", "Description")` van la ruta sin `images/` ni `.jpg`, el ancho, el alto y la descripción en español y en inglés.
4. `categoria` decide en qué carpeta aparece: `branding`, `editorial`, `ilustracion`, `fotografia` o `montajes`.
5. Cada línea entre corchetes dentro de `filas` es una fila de fotos. La primera foto es la portada, también al compartir el enlace. Para poner un texto entre filas, escribe `{ es: "Texto", en: "Text" },` en su propia línea.
6. Los proyectos de Behance llevan sus fotos en el mismo orden de Behance. Los tres primeros de la lista son los destacados; las carpetas de Inicio se editan en `index.html`.
7. Si el proyecto tiene galería en Behance, escribe su dirección en `behance: { url: "..." }`. Sin ese dato, el botón lleva al portafolio general.
8. Crea las copias livianas de las fotos y las páginas del proyecto:

```bash
npm install && npx playwright install chromium
```

```bash
node herramientas/imagenes.mjs && node herramientas/generar.mjs
```

El primer comando solo hace falta la primera vez. Repite el segundo cuando agregues o cambies fotos.

Si los proyectos dejan de verse, casi siempre falta una coma o una comilla.

### Textos
Cada texto lleva sus dos idiomas juntos: español entre las etiquetas e inglés en `data-en`. Las páginas de la carpeta `en/` salen de ahí.

```html
<h2 data-en="Services">Servicios</h2>
```

El título y la descripción que muestra Google están en `PAGINAS`, dentro de `herramientas/generar.mjs`.

### Contacto, servicios y clientes (`js/partes.js`)
- `CONTACTO`: correo, redes y `respuesta`, el plazo que se promete junto al formulario (también está en las preguntas de `index.html`). El teléfono no se publica.
- `SERVICIOS`: las tarjetas de Inicio y las opciones del formulario. Van sin precios. «Ver ejemplos» lleva a la página del servicio o, si no tiene, a lo que diga `ejemplos`.
- `CATEGORIAS`: `servicio` es lo que queda elegido en el formulario al pulsar «Quiero algo así». Un proyecto puede llevar el suyo en `js/proyectos.js`.
- `CLIENTES`: la tira de logos de Inicio. Guarda el logo en `images/logos/`, en negro y con fondo transparente (en modo oscuro pasa solo a blanco), y escribe la ruta en `logo`, las medidas del archivo en `ancho` y `alto`, y la altura en pantalla en `visible`. Sin logo, se ve el nombre. Confirma con cada cliente que se puede usar su logo.

### Páginas de servicios (`herramientas/servicios.mjs`)
Cada bloque es una página, con su título, sus textos en los dos idiomas y los proyectos que la acompañan. Escribe solo lo que se pueda respaldar con un trabajo. Las preguntas frecuentes están en `index.html`.

### Colores (`css/estilos.css`)
Están en las primeras líneas, en `:root`. Por ejemplo, `--morado: #7c366a;`. Cambiar un valor lo cambia en todo el sitio.

### Modo oscuro
El visitante lo cambia con el botón de luna o sol, y el navegador recuerda su elección.
- Sus colores están en `css/estilos.css`, en el bloque `[data-tema="oscuro"]`.
- El modo con el que abre el sitio está en `js/partes.js`: `TEMA_INICIAL` puede ser `"claro"`, `"oscuro"` o `"sistema"` (el del dispositivo del visitante).

### Formulario
Los mensajes llegan por [Formspree](https://formspree.io) al correo de esa cuenta. El ID del formulario (lo que va después de `/f/`) está en `CONTACTO.formspree`, en `js/partes.js`. Si se deja vacío, el formulario abre el correo del visitante con el mensaje listo.

Después de cambiar el ID, publica y envía un mensaje de prueba.

## B) Subir a GitHub
1. Crea una cuenta en [github.com](https://github.com).
2. Arriba a la derecha: **+ → New repository**. Nombre: `nanacarvajal`. Marca **Public** y pulsa **Create repository**.
3. Pulsa **uploading an existing file** y arrastra **el contenido** de esta carpeta, no la carpeta misma. `index.html` debe quedar en la raíz.
4. GitHub acepta hasta 100 archivos por carga: sube primero todo menos `images/` y luego `images/` en dos tandas, arrastrando la carpeta `images` con la mitad de las subcarpetas cada vez.
5. Pulsa **Commit changes** en cada tanda.

Con [GitHub Desktop](https://desktop.github.com) se sube todo de una vez.

## C) Activar GitHub Pages
1. En el repositorio: **Settings → Pages**.
2. En **Source** elige **Deploy from a branch**, rama **main**, carpeta **/ (root)**, y pulsa **Save**.
3. En unos minutos el sitio queda en `https://masalazarma.github.io/nanacarvajal/`.

### Ver los cambios sin recargar a la fuerza
Es automático: no hay que cambiar ningún número. Al mezclar código en `main`, GitHub escribe la fecha de publicación en `version.txt`. Al abrir una página, `js/version.js` la compara con la última que vio ese navegador y, si algún archivo guardado cambió, lo actualiza y recarga la página una vez.

- La publicación tarda uno o dos minutos después de mezclar.
- Para saber qué versión está en línea, abre `https://masalazarma.github.io/nanacarvajal/version.txt` (hora UTC, 5 horas más que en Colombia).
- Una página que ya estaba abierta se actualiza al volver a cargarla o al pasar a otra.
- Depende de **Deploy from a branch** (sección C). Si algún día se agrega un archivo `.nojekyll`, `version.txt` deja de actualizarse.

## D) Aparecer en Google y en las IA
`sitemap.xml` es el mapa del sitio: la lista de todas las páginas en los dos idiomas. Google no lo encuentra solo mientras el sitio esté en `github.io`, así que hay que entregárselo:

1. Entra a [Google Search Console](https://search.google.com/search-console) y agrega una propiedad de tipo **Prefijo de la URL** con `https://masalazarma.github.io/nanacarvajal/`.
2. Para verificarla, elige **Etiqueta HTML**. Copia solo el código que va en `content="..."` y pégalo en `VERIFICACION.google`, al inicio de `herramientas/generar.mjs`. Ejecuta el generador, publica y pulsa **Verificar**.
3. En **Sitemaps** escribe `sitemap.xml` y envíalo.

4. En **Inspección de URLs**, pega la dirección de Inicio y la de cada servicio, y pulsa **Solicitar indexación**.
5. Repite el registro en [Bing Webmaster Tools](https://www.bing.com/webmasters), que permite importar el sitio desde Search Console. Si pide un código, va en `VERIFICACION.bing`.

Google puede tardar días o semanas en mostrar las páginas, y nadie puede garantizar un puesto ni que una IA recomiende a alguien. Fuera del sitio, lo que más ayuda es:

- **Enlaces hacia el sitio** desde Behance, LinkedIn y las páginas de clientes, con el mismo nombre y la misma ciudad en todas partes.
- **Perfil de Empresa en Google**, si Diana atiende clientes en persona. Quien trabaja desde su casa y visita a sus clientes debe ocultar la dirección. Un negocio solo en línea [no cumple los requisitos](https://support.google.com/business/answer/3038177).
- **Reseñas reales** de clientes en ese perfil.
- **Dominio propio** (sección E).

## E) Dominio propio
Mientras el sitio esté en `github.io`, los buscadores no leen su `robots.txt`, porque solo miran el de la raíz del dominio. Con dominio propio sí lo leen, y ahí encuentran el mapa del sitio.

1. Compra el dominio, por ejemplo `nanacarvajal.com`.
2. En el proveedor del dominio crea un registro **CNAME** de `www` hacia `masalazarma.github.io` y los registros **A** que indica la [guía de GitHub](https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site).
3. En **Settings → Pages → Custom domain**, escríbelo y guarda. GitHub crea un archivo `CNAME` en el repositorio: no lo borres. Si `main` está protegida y no lo puede crear, agrégalo en un pull request, con el dominio como único contenido.
4. Cuando GitHub lo verifique, marca **Enforce HTTPS**.
5. En `herramientas/generar.mjs` cambia la dirección de `SITIO`, terminada en `/`:

   ```js
   const SITIO = "https://nanacarvajal.com/";
   ```

6. Ejecuta `node herramientas/generar.mjs` y publica. Así se actualizan el mapa, `robots.txt`, la página de error y las direcciones que leen Google y las redes.
7. Abre `https://nanacarvajal.com/robots.txt` y `https://nanacarvajal.com/sitemap.xml` para confirmar que muestran el dominio nuevo.
8. En Search Console agrega el dominio nuevo como otra propiedad y envía `sitemap.xml` de nuevo (sección D).

GitHub redirige solo las direcciones antiguas al dominio nuevo.

## F) Seguridad
- **Rama `main`:** solo entra código por pull request, con las tres pruebas aprobadas. Mateo (`masalazarma`) mezcla directamente; un cambio que mezcle otra persona necesita antes su aprobación. El responsable está en `.github/CODEOWNERS` y las reglas en **Settings → Rules**.
- **Código inyectado:** cada página lleva una política de seguridad (`Content-Security-Policy`) que solo deja ejecutar los archivos de `js/`. No escribas `<script>` con código dentro del HTML ni atributos como `onclick`: el navegador los bloquea.
- **Servicios nuevos** (un video de YouTube, estadísticas, otras fuentes): agrega su dirección en `SEGURIDAD`, dentro de `herramientas/generar.mjs`, ejecuta el generador y copia la misma línea en `proyecto.html`. Las pruebas avisan si quedan distintas.
- **Textos:** lo que venga de la dirección, del formulario o del navegador se muestra con `textContent`, nunca con `innerHTML`.
