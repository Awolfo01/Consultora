// Capturar el formulario de agenda
const form = document.getElementById("agendaForm");
const mensaje = document.getElementById("mensaje");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  mensaje.textContent = "✅ Tu reunión ha sido agendada. Nos pondremos en contacto contigo.";
  mensaje.style.color = "green";

  form.reset();
});
