// Dead Zone – JavaScript compartido por las tres páginas
document.addEventListener("DOMContentLoaded", () => {
  // Año actual en el pie de página
  const anio = document.getElementById("anio");
  if (anio) anio.textContent = new Date().getFullYear();

  iniciarVisor();
  iniciarFormulario();
});

/* ---------- Galería: visor ampliado ---------- */
function iniciarVisor() {
  const visor = document.getElementById("visor");
  if (!visor) return; // esta página no tiene galería
  const img = document.getElementById("visor-img");
  const texto = document.getElementById("visor-texto");

  document.querySelectorAll("[data-ampliar]").forEach((boton) => {
    boton.addEventListener("click", () => {
      const miniatura = boton.querySelector("img");
      const pie = boton.closest("figure").querySelector("figcaption");
      img.src = miniatura.src;
      img.alt = miniatura.alt;
      texto.textContent = pie.textContent;
      visor.showModal();
    });
  });
  document.getElementById("visor-cerrar").addEventListener("click", () => visor.close());
  // Cerrar al hacer clic fuera de la imagen
  visor.addEventListener("click", (e) => { if (e.target === visor) visor.close(); });
}

/* ---------- Contacto: validación ---------- */
function iniciarFormulario() {
  const form = document.getElementById("form-contacto");
  if (!form) return; // esta página no tiene formulario

  const reglas = {
    nombre: (v) => (v.length < 3 ? "Escribe tu nombre (mínimo 3 caracteres)." : ""),
    correo: (v) => {
      if (!v) return "Escribe tu correo electrónico.";
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Escribe un correo válido, por ejemplo nombre@correo.com.";
    },
    asunto: (v) => (v.length < 4 ? "Escribe un asunto (mínimo 4 caracteres)." : ""),
    mensaje: (v) => (v.length < 10 ? "Escribe un mensaje de al menos 10 caracteres." : ""),
  };

  function validarCampo(nombre) {
    const campo = form.elements[nombre];
    const mensaje = reglas[nombre](campo.value.trim());
    document.getElementById("err-" + nombre).textContent = mensaje;
    campo.closest(".campo").classList.toggle("invalido", mensaje !== "");
    campo.setAttribute("aria-invalid", mensaje !== "");
    return mensaje === "";
  }

  // Validar al salir de cada campo y corregir en vivo
  Object.keys(reglas).forEach((nombre) => {
    form.elements[nombre].addEventListener("blur", () => validarCampo(nombre));
    form.elements[nombre].addEventListener("input", () => {
      if (form.elements[nombre].closest(".campo").classList.contains("invalido")) validarCampo(nombre);
    });
  });

  // Contador de caracteres del mensaje
  const cuenta = document.getElementById("cuenta");
  form.elements.mensaje.addEventListener("input", (e) => (cuenta.textContent = e.target.value.length));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const resultados = Object.keys(reglas).map(validarCampo);
    if (resultados.includes(false)) {
      form.querySelector(".invalido input, .invalido textarea").focus();
      return;
    }
    const exito = document.getElementById("exito");
    document.getElementById("exito-nombre").textContent = form.elements.nombre.value.trim();
    exito.hidden = false;
    exito.focus();
    form.reset();
    cuenta.textContent = "0";
  });
}
