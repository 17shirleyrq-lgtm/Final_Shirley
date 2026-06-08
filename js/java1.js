const formulario = document.getElementById("miFormulario");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", function(e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const apellido = document.getElementById("apellido").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const contrasena = document.getElementById("contrasena").value.trim();
  const fecha = document.getElementById("fecha").value;

  if (nombre === "" || apellido === "") {
    mostrarMensaje("Por favor ingresa tu nombre y apellido.", "error");
    return;
  }

  if (correo === "" || !correo.includes("@")) {
    mostrarMensaje("Ingresa un correo electrónico válido.", "error");
    return;
  }

  if (contrasena.length < 6) {
    mostrarMensaje("La contraseña debe tener al menos 6 caracteres.", "error");
    return;
  }

  if (fecha === "") {
    mostrarMensaje("Selecciona tu fecha de nacimiento.", "error");
    return;
  }

  mostrarMensaje("¡Registro exitoso! Bienvenido " + nombre + " ", "exito");
  formulario.reset();
});

function mostrarMensaje(texto, tipo) {
  mensaje.textContent = texto;
  mensaje.className = "mensaje " + tipo;
}
