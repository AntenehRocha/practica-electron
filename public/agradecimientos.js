document.addEventListener("DOMContentLoaded", () => {
  const nombre = sessionStorage.getItem("nombre");
  const contenedorDatos = document.getElementById("datos-contenedor");

  contenedorDatos.innerHTML = `<p>Hola ${nombre}, muchas gracias por confiar en nosotros.</p>`;
});
