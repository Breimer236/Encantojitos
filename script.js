// ====== CONFIGURACIÓN: cambia este número por el WhatsApp real del negocio ======
// Formato: código de país + número, sin espacios ni signos. Ejemplo Colombia: 573001234567
const WHATSAPP_NUMBER = "573000000000";
// ===============================================================================

const waLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

// Menú móvil
const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
}

toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

// Enlaces de WhatsApp
document.querySelectorAll("[data-whatsapp]").forEach((el) => {
  el.href = waLink("Hola, quiero cotizar un proyecto de impresión 3D en Rift D Maker.");
  el.target = "_blank";
  el.rel = "noopener";
});

// Botón flotante de WhatsApp (visible solo en celular)
const float = document.createElement("a");
float.className = "wa-float";
float.textContent = "WhatsApp";
float.href = waLink("Hola, quiero cotizar un proyecto de impresión 3D en Rift D Maker.");
float.target = "_blank";
float.rel = "noopener";
document.body.appendChild(float);

// Al pulsar "Quiero mi prototipo", preselecciona el tipo en el formulario
document.querySelectorAll("[data-tipo]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById("tipo").value = btn.dataset.tipo;
  });
});

// Formulario: valida y abre WhatsApp con el mensaje armado
const form = document.getElementById("quoteForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = form.nombre.value.trim();
  const tipo = form.tipo.value;
  const mensaje = form.mensaje.value.trim();

  if (!nombre || !tipo || !mensaje) {
    status.textContent = "Completa tu nombre, el tipo de proyecto y cuéntanos tu idea.";
    status.classList.add("error");
    return;
  }

  const texto = `Hola, soy ${nombre}. Quiero cotizar: ${tipo}.\n\n${mensaje}`;
  window.open(waLink(texto), "_blank", "noopener");
  status.textContent = "Listo, se abrió WhatsApp con tu mensaje. Solo falta enviarlo.";
  status.classList.remove("error");
  form.reset();
});

// Año del pie de página
document.getElementById("year").textContent = new Date().getFullYear();
