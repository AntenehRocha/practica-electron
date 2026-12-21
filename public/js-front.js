document.addEventListener("DOMContentLoaded", function () {
  const formulario = document.querySelector(".formulario");
  const botonEnviar = document.querySelector(".boton-interactivo");

  botonEnviar.addEventListener("click", async function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const opinion = document.getElementById("opinion").value;

    fetch("/mandarDatos", {
      method: "POST",
      body: JSON.stringify({ nombre, opinion }),
      headers: { "Content-Type": "application/json" },
    }).then((respuesta) => {
      if (respuesta.ok) {
        sessionStorage.setItem("nombre", nombre);
        window.location.href = "./agradecimientos.html";
      }
    });
  });
});
