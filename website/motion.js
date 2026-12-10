/* Original workcell choreography. Animation timing is illustrative, not benchmark data. */
(() => {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const scenes = [];
  const printMedia = matchMedia('print');
  const pauseIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 6h3v12H7zm7 0h3v12h-3z"/></svg>';
  const playIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 10 6-10 6Z"/></svg>';
  const smooth = value => value * value * (3 - 2 * value);
  const frames = [
    [0, 430, 270], [.12, 430, 270], [.24, 430, 350], [.30, 430, 350],
    [.42, 430, 230], [.60, 605, 240], [.73, 605, 331], [.79, 605, 331],
    [.90, 605, 240], [1, 430, 270]
  ];
  function pose(progress) {
    const end = frames.findIndex(frame => frame[0] >= progress);
    const a = frames[Math.max(0, end - 1)], b = frames[Math.max(1, end)];
    const t = smooth(Math.max(0, Math.min(1, (progress - a[0]) / (b[0] - a[0]))));
    return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  }
  document.querySelectorAll('[data-motion-scene]').forEach(element => {
    const svg = element.querySelector('.motion-workcell');
    if (!svg) return;
    const button = element.querySelector('.scene-play');
    const nodes = Object.fromEntries(['upper-arm','forearm','tool','jaw-left','jaw-right','source-part','placed-part','carried-part'].map(key => [key, svg.querySelector('[data-' + key + ']')]));
    let elapsed = 0, lastTime = 0, request = 0, inView = false, paused = false, phase = '';
    function draw(progress) {
      const [x, y] = pose(progress), dx = x - 250, dy = y - 350;
      const radius = Math.hypot(dx, dy), upper = 190, lower = 205;
      const angle = Math.atan2(dy, dx) - Math.acos(Math.max(-1, Math.min(1, (upper * upper + radius * radius - lower * lower) / (2 * upper * radius))));
      const ex = 250 + upper * Math.cos(angle), ey = 350 + upper * Math.sin(angle);
      nodes['upper-arm'].setAttribute('transform', `translate(250 350) rotate(${angle * 180 / Math.PI})`);
      nodes.forearm.setAttribute('transform', `translate(${ex} ${ey}) rotate(${Math.atan2(y - ey, x - ex) * 180 / Math.PI})`);
      nodes.tool.setAttribute('transform', `translate(${x} ${y})`);
      const holding = progress >= .27 && progress < .77;
      nodes['jaw-left'].setAttribute('transform', holding ? 'translate(6 0)' : 'translate(0 0)');
      nodes['jaw-right'].setAttribute('transform', holding ? 'translate(-6 0)' : 'translate(0 0)');
      nodes['carried-part'].setAttribute('transform', `translate(${x} ${y + 60})`);
      nodes['carried-part'].setAttribute('opacity', holding ? '1' : '0');
      nodes['source-part'].setAttribute('opacity', progress < .27 ? '1' : progress > .94 ? String((progress - .94) / .06) : '0');
      nodes['placed-part'].setAttribute('opacity', progress >= .77 ? String(Math.min(1, (1 - progress) / .06)) : '0');
      const nextPhase = progress < .16 ? 'locate' : progress < .45 ? 'pick' : progress < .80 ? 'place' : 'return';
      if (nextPhase !== phase) { phase = nextPhase; element.dataset.phase = phase; }
      element.style.setProperty('--cycle-progress', (progress * 100).toFixed(2) + '%');
    }
    function tick(time) {
      if (lastTime) elapsed += Math.min(time - lastTime, 64);
      lastTime = time;
      draw((elapsed % 9000) / 9000);
      request = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(request); lastTime = 0;
      const running = inView && !document.hidden && !paused && !preference.matches && !printMedia.matches;
      element.classList.toggle('motion-running', running);
      element.closest('.hero')?.classList.toggle('motion-paused', !running);
      if (button) {
        button.disabled = preference.matches;
        button.setAttribute('aria-pressed', String(!paused && !preference.matches));
        button.setAttribute('aria-label', preference.matches ? 'Animation disabled by reduced motion preference' : paused ? 'Play workcell animation' : 'Pause workcell animation');
        button.innerHTML = paused || preference.matches ? playIcon : pauseIcon;
      }
      if (preference.matches || printMedia.matches) draw(0);
      if (running) request = requestAnimationFrame(tick);
    }
    button?.addEventListener('click', () => { paused = !paused; sync(); });
    draw(0);
    const observer = new IntersectionObserver(entries => { inView = entries[0].isIntersecting; sync(); }, {threshold:.05});
    observer.observe(element);
    scenes.push(sync);
  });
  document.addEventListener('visibilitychange', () => scenes.forEach(sync => sync()));
  preference.addEventListener('change', () => scenes.forEach(sync => sync()));
  printMedia.addEventListener('change', () => scenes.forEach(sync => sync()));

  // Reveal sections once; content stays visible without JavaScript or with reduced motion.
  const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('motion-enter'); reveal.unobserve(entry.target);
  }), {threshold:.12});
  document.querySelectorAll('.section-heading,.workflow,.factory-boundary,.application-stage,.principles-grid,.pilot').forEach(element => reveal.observe(element));
  const performance = document.querySelector('.performance');
  if (performance) {
    const observer = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      performance.classList.add('benchmark-enter'); observer.disconnect();
    }, {threshold:.3});
    observer.observe(performance);
  }
  // Use native enter transitions when supported, without delaying text or focus.
  const appImage = document.querySelector('#application-illustration');
  appImage?.addEventListener('load', () => {
    if (!preference.matches) appImage.animate([{opacity:.35,transform:'scale(.985)'},{opacity:1,transform:'scale(1)'}],{duration:420,easing:'cubic-bezier(.22,1,.36,1)'});
  });
})();
