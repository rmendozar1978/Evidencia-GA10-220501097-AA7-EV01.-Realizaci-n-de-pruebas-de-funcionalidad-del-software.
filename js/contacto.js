/* Validación en cliente del formulario de contacto (modo estático sin envío real de correo) */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("form-contacto");
    if (!form) return;

    const statusBox = document.getElementById("contacto-estado");

    function setError(fieldId, errorId, message) {
      const field = document.getElementById(fieldId);
      const errEl = document.getElementById(errorId);
      if (field) {
        field.setAttribute("aria-invalid", message ? "true" : "false");
      }
      if (errEl) {
        errEl.textContent = message;
        errEl.hidden = !message;
      }
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const nombre = document.getElementById("nombre").value.trim();
      const correo = document.getElementById("correo").value.trim();
      const asunto = document.getElementById("asunto").value.trim();
      const mensaje = document.getElementById("mensaje").value.trim();
      const acepta = document.getElementById("acepta-politica").checked;

      let valid = true;

      if (nombre.length < 3) {
        setError("nombre", "error-nombre", "Ingrese su nombre completo (mínimo 3 caracteres).");
        valid = false;
      } else {
        setError("nombre", "error-nombre", "");
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(correo)) {
        setError("correo", "error-correo", "Ingrese un correo electrónico con formato válido.");
        valid = false;
      } else {
        setError("correo", "error-correo", "");
      }

      if (asunto.length < 4) {
        setError("asunto", "error-asunto", "Indique un asunto breve (mínimo 4 caracteres).");
        valid = false;
      } else {
        setError("asunto", "error-asunto", "");
      }

      if (mensaje.length < 10) {
        setError("mensaje", "error-mensaje", "Escriba un mensaje de al menos 10 caracteres.");
        valid = false;
      } else {
        setError("mensaje", "error-mensaje", "");
      }

      if (!acepta) {
        setError(
          "acepta-politica",
          "error-politica",
          "Debe aceptar la política de tratamiento de datos para continuar."
        );
        valid = false;
      } else {
        setError("acepta-politica", "error-politica", "");
      }

      if (!valid) {
        if (statusBox) {
          statusBox.className = "alert alert-error";
          statusBox.textContent = "Revise los campos marcados antes de enviar el formulario.";
          statusBox.hidden = false;
        }
        return;
      }

      if (statusBox) {
        statusBox.className = "alert alert-success";
        statusBox.textContent =
          "Formulario validado correctamente en el navegador. Recuerde que este sitio estático no envía correos electrónicos reales; para atención directa utilice el enlace de WhatsApp o despliegue php/contacto.php en un hosting con soporte PHP.";
        statusBox.hidden = false;
      }

      form.reset();
    });
  });
})();
