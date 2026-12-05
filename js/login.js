const CLAVE_CORREO = "lvf_correo_recordado";

function guardarCorreo(correo) {
    localStorage.setItem(CLAVE_CORREO, correo);
}

function obtenerCorreo() {
    return localStorage.getItem(CLAVE_CORREO);
}   
function limpiarMensajes(formulario) {
    formulario.querySelector(".error").textContent = "";
    formulario.querySelector(".estado").textContent = "";
}
/* =========================================
   auth.js: login y registro
   ========================================= */

function mostrarError(formulario, texto) {
  formulario.querySelector(".error").textContent = texto;
}

function mostrarEstado(formulario, texto) {
  formulario.querySelector(".estado").textContent = texto;
}

/* ---------- Mostrar / ocultar contraseña ---------- */
document.addEventListener("click", function (evento) {
  const boton = evento.target.closest(".ver-contrasena");
  if (!boton) return;

  const campo = boton.parentElement.querySelector("input");
  const estabaVisible = campo.type === "text";

  campo.type = estabaVisible ? "password" : "text";
  boton.setAttribute("aria-label",
    estabaVisible ? "Mostrar contraseña" : "Ocultar contraseña");
});

/* ---------- Recordar el correo (nunca la contraseña) ---------- */
function cargarCorreoRecordado() {
  const campoCorreo = document.getElementById("login-correo");
  const casilla = document.querySelector("#form-login input[name='recordar']");
  if (!campoCorreo || !casilla) return;      // no estamos en la página de login

  try {
    const guardado = localStorage.getItem(CLAVE_CORREO);
    if (guardado) {
      campoCorreo.value = guardado;
      casilla.checked = true;
    }
  } catch (error) {
    // Si el navegador bloquea el almacenamiento, simplemente no se recuerda
  }
}

function guardarCorreoRecordado(formulario) {
  const correo = formulario.elements["correo"].value.trim();
  const recordar = formulario.elements["recordar"].checked;

  try {
    if (recordar) {
      localStorage.setItem(CLAVE_CORREO, correo);
    } else {
      localStorage.removeItem(CLAVE_CORREO);
    }
  } catch (error) {
    // Ignorar: es solo una comodidad
  }
}

/* ---------- Validación del registro ---------- */
function validarRegistro(formulario) {
  const usuario = formulario.elements["usuario"].value.trim();
  const clave = formulario.elements["clave"].value;
  const clave2 = formulario.elements["clave2"].value;

  if (!/^[A-Za-z0-9_.-]{3,20}$/.test(usuario)) {
    return "El usuario debe tener de 3 a 20 caracteres: letras, números, punto, guion o guion bajo.";
  }
  if (clave.length < 8) {
    return "La contraseña debe tener al menos 8 caracteres.";
  }
  if (clave !== clave2) {
    return "Las contraseñas no coinciden.";
  }
  return "";   // vacío = todo correcto
}

/* ---------- Servidor simulado ---------- */
// Más adelante, esta función se sustituirá por una llamada real (fetch) a tu servidor.
function simularServidor(accion) {
  return new Promise(function (resolver) {
    setTimeout(function () {
      resolver({
        ok: true,
        mensaje: accion === "login"
          ? "Datos válidos. (Simulado: todavía no se comprueba la cuenta.)"
          : "Datos válidos. (Simulado: todavía no se crea ninguna cuenta.)"
      });
    }, 600);
  });
}

/* ---------- Envío de los formularios ---------- */
document.addEventListener("submit", async function (evento) {
  const formulario = evento.target;
  const esLogin = formulario.id === "form-login";
  const esRegistro = formulario.id === "form-registro";

  if (!esLogin && !esRegistro) return;   // ignora otros formularios

  evento.preventDefault();               // siempre antes de cualquier "await"
  limpiarMensajes(formulario);

  if (esRegistro) {
    const problema = validarRegistro(formulario);
    if (problema) {
      mostrarError(formulario, problema);
      return;
    }
  }

  if (esLogin) {
    guardarCorreoRecordado(formulario);
  }

  // Bloquear el botón mientras "envía"
  const boton = formulario.querySelector("button[type='submit']");
  const textoOriginal = boton.textContent;
  boton.disabled = true;
  boton.textContent = "Enviando...";

  const respuesta = await simularServidor(esLogin ? "login" : "registro");

  boton.disabled = false;
  boton.textContent = textoOriginal;

  if (respuesta.ok) {
    mostrarEstado(formulario, respuesta.mensaje);
    if (esRegistro) formulario.reset();
  } else {
    mostrarError(formulario, respuesta.mensaje);
  }
});

/* ---------- Al cargar la página ---------- */
cargarCorreoRecordado();