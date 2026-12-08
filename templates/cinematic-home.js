(() => {
  const stage = document.querySelector('#cinStage');
  if (!stage) return;
  const replay = document.querySelector('#cinReplay');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const metrics = [...stage.querySelectorAll('[data-count]')];
  let timers = [], frames = [];
  let playing = false;

  function clearMotionState() {
    timers.forEach(clearTimeout);
    frames.forEach(cancelAnimationFrame);
    timers = [];
    frames = [];
  }

  function stop(finish = true) {
    clearMotionState();
    stage.classList.remove('cin-playing');
    playing = false;
    metrics.forEach(el => {
      el.textContent = String(el.dataset.count).padStart(+el.dataset.pad, '0');
    });
    if (finish) {
      replay.textContent = 'REPLAY INTRO ↻';
      replay.setAttribute('aria-label','Replay introduction animation');
    }
  }

  function count(el) {
    const start = performance.now();
    const n = Number(el.dataset.count);
    const tick = now => {
      if (!playing) return;
      const progress = Math.min(1, (now - start)/760);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(n * eased)).padStart(+el.dataset.pad, '0');
      if (progress < 1) frames.push(requestAnimationFrame(tick));
    };
    frames.push(requestAnimationFrame(tick));
  }

  function play() {
    stop(false);
    if (reduced.matches) { stop(true); return; }
    void stage.offsetWidth;
    playing = true;
    stage.classList.add('cin-playing');
    replay.textContent = 'SKIP INTRO ↗';
    replay.setAttribute('aria-label','Skip introduction animation');
    metrics.forEach((el,i) => {
      el.textContent = '00';
      timers.push(setTimeout(() => count(el), 4750 + i * 250));
    });
    timers.push(setTimeout(() => stop(true), 6500));
  }

  replay.addEventListener('click', () => playing ? stop(true) : play());
  reduced.addEventListener?.('change', () => { if (reduced.matches) stop(true); });

  document.querySelectorAll('.nav-menu a').forEach(a =>
    a.addEventListener('click', () => document.querySelector('.nav-menu')?.classList.remove('mobile-open'))
  );

  const audio = document.querySelector('#cinAudio');
  const voice = document.querySelector('#cinVoice');
  function voiceState(active) {
    voice.setAttribute('aria-pressed', String(active));
    voice.textContent = active ? 'Ⅱ  Pause voice intro' : '▷  Play voice intro';
  }
  voice.addEventListener('click', async() => {
    if (audio.paused) {
      try { await audio.play(); }
      catch { voice.textContent = 'Voice intro unavailable'; }
    } else {
      audio.pause();
    }
  });
  audio.addEventListener('play', () => voiceState(true));
  audio.addEventListener('pause', () => voiceState(false));
  audio.addEventListener('ended', () => voiceState(false));

  // Replay automatically on every page load, including refresh.
  // Animation initial keyframes are active before the first visible hero paint.
  try {
    play();
  } finally {
    clearTimeout(window.introGateTimeout);
    document.documentElement.classList.remove('intro-pending');
  }
})();
