/* Original blue/green pixel-ribbon hero animation and rotating highlight. */
(() => {
  const hero = document.querySelector('.hero-composio');
  const canvas = document.querySelector('#hero-signal');
  const rotator = document.querySelector('[data-hero-rotator]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  if (rotator) {
    const words = [...rotator.children];
    let index = 0;
    let timer = 0;
    const show = next => {
      words[index].classList.remove('active');
      index = next;
      words[index].classList.add('active');
    };
    const start = () => {
      clearInterval(timer);
      if (reduced.matches) return;
      timer = setInterval(() => show((index + 1) % words.length), 2600);
    };
    start();
    reduced.addEventListener('change', () => {
      clearInterval(timer);
      if (reduced.matches) show(0);
      else start();
    });
  }

  if (!hero || !canvas) return;
  const context = canvas.getContext('2d');
  if (!context) return;
  let width = 0, height = 0, dpr = 1, frame = 0, visible = true, last = 0;
  const palette = ['#1a26ff', '#0047ff', '#00a8ff', '#00d4ff', '#33d17a', '#112b8a'];

  function draw(time) {
    context.clearRect(0, 0, width, height);
    const cell = Math.max(6, Math.round(width / 150));
    const columns = Math.ceil(width * .34 / cell);
    const rows = Math.ceil(height * .72 / cell);
    for (const side of [-1, 1]) {
      for (let i = 0; i < columns; i++) {
        const x = side < 0 ? i * cell : width - (i + 1) * cell;
        const edge = 1 - i / columns;
        const wave = Math.sin(time * .00065 + i * .19 + (side < 0 ? 0 : 1.9)) * height * .14;
        for (let j = 0; j < rows; j++) {
          const y = height * .12 + j * cell + wave + Math.sin(time * .0009 + j * .52 + i * .11) * cell * 1.6;
          const alpha = Math.max(0, .62 * edge * (.45 + .55 * Math.sin(i * .8 + j * .4 + time * .0011)));
          if (alpha < .045) continue;
          context.globalAlpha = alpha;
          context.fillStyle = palette[(i + j + Math.floor(time * .0012)) % palette.length];
          context.fillRect(x, y, cell * .72, cell * .72);
        }
      }
    }
    context.globalAlpha = 1;
  }

  function tick(time) {
    frame = 0;
    if (!visible || document.hidden || reduced.matches) return;
    if (time - last < 33) {
      frame = requestAnimationFrame(tick);
      return;
    }
    last = time;
    draw(time);
    frame = requestAnimationFrame(tick);
  }

  function start() {
    if (!frame && visible && !document.hidden && !reduced.matches) {
      last = 0;
      frame = requestAnimationFrame(tick);
    }
  }

  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  }

  function resize() {
    const rect = hero.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(0);
  }

  const observer = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible) start();
    else stop();
  }, { threshold: .01 });
  observer.observe(hero);
  const sizing = new ResizeObserver(resize);
  sizing.observe(hero);
  document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
  reduced.addEventListener('change', () => {
    if (reduced.matches) { stop(); draw(0); }
    else start();
  });
  resize();
  if (reduced.matches) draw(0);
  else start();
})();
