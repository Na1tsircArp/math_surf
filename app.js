// ===== Config =====
const NUM_EJERCICIOS = 20;
const DURACION_SEG = 60;

// ===== Estado =====
let tiempo = DURACION_SEG;
let cuentaAtras = null;

// ===== Referencias =====
const startBtn    = document.getElementById("startBtn");
const timerEl     = document.getElementById("timer");
const resultadoEl = document.getElementById("resultado");
const ejercicios  = document.getElementById("ejercicios");

// ===== Utilidades =====
/* 
function crearEjercicios(n = NUM_EJERCICIOS) {
  ejercicios.innerHTML = "";
  for (let i = 0; i < n; i++) {
    ejercicios.appendChild(document.createElement("math-card"));
  }
}
*/

function habilitarInputs(enabled) {
  document.querySelectorAll("math-card").forEach(card => {
    const input = card.shadowRoot?.querySelector("input");
    if (!input) return;
    input.disabled = !enabled;
    if (enabled) {
      input.value = "";
      input.removeAttribute("readonly");
    }
  });
}

function enfocarPrimerInput() {
  const first = document.querySelector("math-card")?.shadowRoot?.querySelector("input");
  first?.focus();
}

function detenerTimer() {
  if (cuentaAtras) {
    clearInterval(cuentaAtras);
    cuentaAtras = null;
  }
}

function iniciarTimer() {
  detenerTimer();
  tiempo = DURACION_SEG;
  timerEl.textContent = tiempo;

  cuentaAtras = setInterval(() => {
    tiempo -= 1;
    timerEl.textContent = tiempo;
    if (tiempo <= 0) {
      timerEl.textContent = "0";
      finalizar();
    }
  }, 1000);
}

function finalizar() {
  detenerTimer();
  startBtn.disabled = false; // permitir reiniciar
  const cards = document.querySelectorAll("math-card");

  let correctas = 0, incorrectas = 0, vacias = 0;

  cards.forEach(card => {
    const estado = typeof card.forceCheck === "function" ? card.forceCheck() : "empty";
    if (estado === "correct") correctas++;
    else if (estado === "wrong") incorrectas++;
    else vacias++;

    const input = card.shadowRoot?.querySelector("input");
    if (input) input.disabled = true;
  });

  resultadoEl.innerHTML =
    `⏰ Tiempo finalizado<br>` +
    `✅ Correctas: ${correctas}<br>` +
    `❌ Incorrectas: ${incorrectas}<br>` +
    `⬜ Sin responder: ${vacias}`;
}

// ===== Flujo =====
/*
document.addEventListener("DOMContentLoaded", () => {
  crearEjercicios();          // genera las 20 tarjetas
  habilitarInputs(false);     // bloqueadas hasta pulsar "Comenzar"
  timerEl.textContent = DURACION_SEG;
  resultadoEl.textContent = "";  
});*/

startBtn.addEventListener("click", () => {
  // Si quieres regenerar ejercicios cada vez que empiezas, descomenta:
  // crearEjercicios();

  resultadoEl.textContent = "";
  startBtn.disabled = true;
  habilitarInputs(true);
  enfocarPrimerInput();
  iniciarTimer();
});
