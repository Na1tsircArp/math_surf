class MathCard extends HTMLElement {
  constructor() {
    super();

    // Numeritos aleatorios 1–10
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    const solution = a + b;

    const shadow = this.attachShadow({ mode: "open" });
    shadow.innerHTML = `
      <style>
        :host { display: block; }
        .card {
          
          max-width: 220px;
          min-width: 180px;
          max-height: 120px
          min-height: 100px;
          border: 2px solid #310eceff;
          border-radius: 10px;
          padding: 0.5rem;
          text-align: center;
          font-family: system-ui, sans-serif;
          transition: border-color .15s ease;
          background: #f9f9f9;
        }
        .card.correct { border-color: #2ecc71; }  /* verde */
        .card.wrong   { border-color: #e74c3c; }  /* rojo  */

        .op {
        font-size: 1.2rem; 
        height: 80px;
        width: 150px;
        border: 1px solid #24107cff;
        text-align: left;
        margin-left: 5px;
        }
        
        input[type="number"] {
          width: 50px;
          text-align: center;
          font-size: 1rem;
          padding: .25rem .5rem;
          margin-left: .25rem;
         border: 1px solid #ccc;
          
        }
         input[type=number]::-webkit-inner-spin-button,
input[type=number]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  appearance: none;
  margin: 0;
}
        
        .feedback {
          display: inline-flex;
          align-items: center;
          gap: .35rem;
          margin-left: .5rem;
          font-weight: 600;
        }
        .ok { display: none; color: #2ecc71; }
        .bad { display: none; color: #e74c3c; }
        .show { display: inline; }
        
      </style>

      <div class="card" role="group" aria-label="Ejercicio de suma">
        <span class="op" aria-hidden="true">${a} + ${b} =</span>
        <label class="visually-hidden" for="ans">Resultado</label>
        <input id="ans" type="number"   />
        <span class="feedback" aria-live="polite">
          <span class="ok">✅ Correcto</span>
          <span class="bad">❌ Intenta de nuevo</span>
        </span>
        
      </div>
    `;

    // Accesibilidad: etiqueta visualmente oculta
    const styleA11y = document.createElement('style');
    styleA11y.textContent = `.visually-hidden{position:absolute!important;height:1px;width:1px;overflow:hidden;clip:rect(1px,1px,1px,1px);white-space:nowrap}`;
    shadow.appendChild(styleA11y);

    const card = shadow.querySelector(".card");
    const input = shadow.getElementById("ans");
    const ok = shadow.querySelector(".ok");
    const bad = shadow.querySelector(".bad");
   

    // Comprobar cada vez que cambia el input
    const check = () => {
      const val = Number(input.value);
      // Estado base
      card.classList.remove("correct", "wrong");
      ok.classList.remove("show");
      bad.classList.remove("show");

      if (Number.isNaN(val) || input.value.trim() === "") {
        return; // vacío: no mostramos nada
      }
      if (val === solution) {
        card.classList.add("correct");
        ok.classList.add("show");
        // Bloquea cuando acierta (opcional)
        input.setAttribute("readonly", "true");
        input.blur();
        // Dispara un evento por si el padre quiere contar aciertos
        this.dispatchEvent(new CustomEvent("correct", { detail: { a, b, solution } }));
      } else {
        card.classList.add("wrong");
        bad.classList.add("show");
      }
    };
    


    
    input.addEventListener("blur", () => {
      check();
    });

    this.forceCheck = () => {
        check();
        const val = input.value.trim();
        if (val === "") return "empty";
        if (Number(val) === solution) return "correct";
        return "wrong";
        };
  }
  
}

customElements.define("math-card", MathCard);
