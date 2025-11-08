(function(){
  const fillEl = document.getElementById('fill');
  const progressEl = document.getElementById('progress');
  const labelEl = document.getElementById('label');
  const statusEl = document.getElementById('status');
  const startBtn = document.getElementById('startBtn');
  const resetBtn = document.getElementById('resetBtn');

  let percent = 0;
  let timer = null;
  let running = false;

  // Configurações fáceis de ajustar:
  const tickMs = 200;           // intervalo entre passos (ms)
  const stepMin = 1;           // incremento mínimo por tick (%)
  const stepMax = 6;           // incremento máximo por tick (%)
  const slowAfter = 65;        // a partir de X% fica mais lento
  const slowFactor = 0.4;      // reduz incrementos (0..1)

  function updateUI(p){
    fillEl.style.width = p + '%';
    fillEl.textContent = p + '%';
    progressEl.setAttribute('aria-valuenow', String(p));
    if (p < 100) {
      labelEl.textContent = p + '% baixado';
      statusEl.textContent = 'A transferir...';
      statusEl.classList.remove('success');
    } else {
      labelEl.textContent = '100%';
      statusEl.textContent = 'Download completo';
      statusEl.classList.add('success');
    }
  }

  function randomInt(min, max){ return Math.floor(Math.random() * (max - min + 1)) + min; }

  function stepOnce(){
    if (percent >= 100) {
      clearInterval(timer);
      timer = null;
      running = false;
      updateUI(100);
      return;
    }

    // Incremento aleatório para parecer mais natural
    let step = randomInt(stepMin, stepMax);

    // Acelera no início e desacelera próximo do fim
    if (percent > slowAfter) {
      step = Math.max(1, Math.round(step * slowFactor));
    }

    percent = Math.min(100, percent + step);

    // Pequena variação no intervalo para não ser muito mecânico
    updateUI(percent);

    // Quando atingir 100, finaliza
    if (percent >= 100) {
      clearInterval(timer);
      timer = null;
      running = false;
      updateUI(100);
    }
  }

  function start(){
    if (running) return;
    running = true;
    statusEl.textContent = 'A transferir...';
    // Usa setInterval com variação leve no tick para sensação mais natural
    timer = setInterval(stepOnce, tickMs);
    // dispara um passo imediato para resposta visual rápida
    setTimeout(stepOnce, 60);
  }

  function reset(){
    if (timer) { clearInterval(timer); timer = null; }
    percent = 0;
    running = false;
    updateUI(0);
    labelEl.textContent = 'A iniciar…';
    statusEl.textContent = 'Aguardando início...';
    statusEl.classList.remove('success');
  }

  // Liga os botões
  startBtn.addEventListener('click', start);
  resetBtn.addEventListener('click', reset);

  // Auto-iniciar (comenta a linha abaixo se preferires iniciar manualmente)
  // start();

  // Inicial UI
  updateUI(0);
})();