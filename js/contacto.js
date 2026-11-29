 
console.log("contacto.js cargado (versión con delegación)");

document.addEventListener("submit", function (evento) {
  evento.preventDefault();
  console.log("Submit interceptado");

  const formulario = evento.target;

  // Busca el aviso; si no existe, lo crea
  let estado = formulario.querySelector(".estado");
  if (!estado) {
    estado = document.createElement("p");
    estado.className = "estado";
    formulario.appendChild(estado);
  }

  estado.textContent = "¡Mensaje enviado! Te responderemos pronto.";
  formulario.reset();
});