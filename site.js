// ===== Ajustes que el dueño puede cambiar =====
// Número de WhatsApp con código de país, sin + ni espacios (Perú = 51).
const WHATSAPP = "51925965782";

// Formulario de MailerLite (se sacan del código de "Embedded form" en MailerLite).
// Mientras estén vacíos, el formulario avisa y no envía nada.
// Formulario "Guía 6 fugas - web" → grupo "Guía 6 fugas", con double opt-in.
const ML_ACCOUNT = "2869440";
const ML_FORM = "206885060143482862";

// ===== Calculadora: valor real de la hora =====
const $ = (id) => document.getElementById(id);
const soles = (n) => "S/" + n.toLocaleString("es-PE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const entero = (n) => Math.round(n).toLocaleString("es-PE");

function calcular() {
  const sueldo = Math.max(0, +$("c-sueldo").value || 0);
  const horas = Math.min(24, Math.max(0, +$("c-horas").value || 0));
  const traslado = Math.min(12, Math.max(0, +$("c-traslado").value || 0));
  const dias = Math.min(7, Math.max(1, +$("c-dias").value || 1));

  const semanasMes = 52 / 12;
  const horasMes = (horas + traslado) * dias * semanasMes;
  const valorHora = horasMes > 0 ? sueldo / horasMes : 0;
  const horasAnio = (horas + traslado) * dias * 52;
  const libres = Math.max(0, 16 - horas - traslado); // 16 h despierto, 8 h de sueño

  $("r-hora").textContent = soles(valorHora);
  $("r-anual").textContent = entero(horasAnio) + " h";
  $("r-anual-sub").textContent = "son " + entero(horasAnio / 24) + " días completos de tu vida";
  $("r-libre").textContent = libres.toLocaleString("es-PE", { maximumFractionDigits: 1 }) + " h";

  let msg = "";
  if (sueldo > 0 && horas + traslado > 0) {
    if (valorHora < 10) {
      msg = "Tu hora vale menos de S/10. Cada hora que recuperas e inviertes en una habilidad mejor pagada puede valer varias veces eso.";
    } else if (libres <= 4) {
      msg = "Te quedan " + libres.toLocaleString("es-PE", { maximumFractionDigits: 1 }) + " horas despierto al día. Así es imposible construir algo propio: por eso TECEDE empieza recuperando tiempo.";
    } else {
      msg = "La pregunta no es cuánto ganas, sino qué haces con las horas que te quedan. Ahí empieza el cambio.";
    }
  }
  $("r-msg").textContent = msg;
}

["c-sueldo", "c-horas", "c-traslado", "c-dias"].forEach((id) => $(id).addEventListener("input", calcular));
calcular();

// ===== Captura de correos (guía gratuita) =====
// Avisa a MailerLite de cada visita para que la "Conversión" del formulario sea real.
if (ML_ACCOUNT && ML_FORM) {
  fetch("https://assets.mailerlite.com/jsonp/" + ML_ACCOUNT + "/forms/" + ML_FORM + "/takel", { mode: "no-cors" }).catch(() => {});
}

$("capture").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.currentTarget;
  const msg = $("l-msg");
  const nombre = $("l-nombre").value.trim();
  const email = $("l-email").value.trim();
  if (!nombre) { msg.textContent = "Escribe tu nombre."; $("l-nombre").focus(); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { msg.textContent = "Revisa tu correo: parece que le falta algo."; $("l-email").focus(); return; }
  if (!$("l-ok").checked) { msg.textContent = "Marca la casilla para poder enviarte la guía."; return; }
  if (!ML_ACCOUNT || !ML_FORM) { msg.textContent = "El formulario aún no está conectado. Vuelve pronto."; return; }

  const btn = form.querySelector("button");
  btn.disabled = true;
  btn.textContent = "Enviando…";
  const body = new URLSearchParams({ "fields[name]": nombre, "fields[email]": email, "ml-submit": "1", anticsrf: "true" });
  try {
    await fetch("https://assets.mailerlite.com/jsonp/" + ML_ACCOUNT + "/forms/" + ML_FORM + "/subscribe", {
      method: "POST", mode: "no-cors", body,
    });
    form.innerHTML =
      '<div class="capture-ok"><p><strong>Listo, ' + nombre.replace(/[<>&"]/g, "") + '.</strong> ' +
      'Revisa tu correo: te llegó un mensaje para confirmar. Si no lo ves, mira en Promociones o Spam.</p>' +
      '<a class="btn btn-block" href="guia.html">Abrir la guía ahora</a></div>';
  } catch (err) {
    btn.disabled = false;
    btn.textContent = "Quiero la guía gratis";
    msg.textContent = "No se pudo enviar. Revisa tu conexión e inténtalo de nuevo.";
  }
});

// ===== Postular por WhatsApp =====
$("apply").addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = $("a-nombre").value.trim();
  const trabajo = $("a-trabajo").value.trim();
  const roba = $("a-roba").value;
  const texto =
    "Hola, quiero una de las 100 plazas del Sistema TECEDE.\n" +
    "Me llamo " + nombre + ".\n" +
    "Hoy me dedico a: " + trabajo + ".\n" +
    "Lo que más me roba: " + roba + ".";
  window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto), "_blank", "noopener");
});
