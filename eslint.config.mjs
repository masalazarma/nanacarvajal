/* ESLint: busca errores en el JavaScript. Se ejecuta con "npm run lint:js" */
import js from "@eslint/js";
import globals from "globals";

export default [
  { ignores: ["node_modules/", "playwright-report/", "test-results/"] },
  js.configs.recommended,
  {
    rules: {
      eqeqeq: "error",
      "no-var": "error",
      "prefer-const": "error",
      // Formas de ejecutar texto como si fuera código: abren la puerta a inyecciones
      "no-eval": "error",
      "no-implied-eval": "error",
      "no-new-func": "error",
      "no-script-url": "error",
    },
  },
  {
    /* El sitio no usa módulos: los archivos se cargan con <script> y comparten
       sus variables. Aquí se declaran las que un archivo toma de otro */
    files: ["js/**/*.js"],
    languageOptions: {
      sourceType: "script",
      globals: {
        ...globals.browser,
        CONTACTO: "readonly", SERVICIOS: "readonly", CATEGORIAS: "readonly", // partes.js
        enlaceCorreo: "readonly", // partes.js
        Partes: "readonly", Idioma: "readonly", RAIZ: "readonly", BASE: "readonly", PAGINA: "readonly", // partes.js
        PROYECTOS: "readonly", etiquetaFoto: "readonly", tarjetaProyecto: "readonly", // proyectos.js
        $: "readonly", $$: "readonly", // comun.js
      },
    },
    rules: {
      // "local": una variable general puede usarse en otro archivo o en el HTML
      "no-unused-vars": ["error", { vars: "local" }],
      // Cada archivo declara las variables que los demás leen
      "no-redeclare": ["error", { builtinGlobals: false }],
    },
  },
  {
    // Pruebas y configuración: corren en Node; page.evaluate() corre en el navegador
    files: ["tests/**/*.js", "*.config.js"],
    languageOptions: {
      sourceType: "commonjs",
      globals: { ...globals.node, ...globals.browser, CONTACTO: "readonly", PROYECTOS: "readonly" },
    },
  },
  {
    // Programas que corren en Node, fuera del sitio
    files: ["herramientas/**/*.mjs"],
    languageOptions: { globals: { ...globals.node, ...globals.browser } }, // imagenes.mjs también corre código en el navegador
  },
];
