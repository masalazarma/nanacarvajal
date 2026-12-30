/* Pone las partes compartidas de js/partes.js en el lugar de su etiqueta.
   Ejemplo:  <script src="js/poner.js" data-partes="cierre pie"></script>
   Así el HTML no lleva código y una política de seguridad puede prohibirlo */
document.currentScript.dataset.partes.split(" ").forEach((nombre) => Partes[nombre]());
