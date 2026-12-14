// The eye in the hero follows the pointer (mouse or touch).
(() => {
  const eye = document.querySelector('.eye');
  const iris = document.getElementById('iris');
  if (!eye || !iris) return;

  // Max distance the iris can travel, in SVG units (viewBox is 200 wide).
  const MAX_OFFSET = 40;

  function reset() {
    iris.style.transform = 'translate(0px, 0px)';
  }

  function look(x, y) {
    const rect = eye.getBoundingClientRect();
    const dx = x - (rect.left + rect.width / 2);
    const dy = y - (rect.top + rect.height / 2);
    const dist = Math.hypot(dx, dy);
    if (dist === 0) return reset();

    // Farther pointer = stronger pull, capped at MAX_OFFSET.
    const pull = Math.min(dist / (rect.width * 0.9), 1) * MAX_OFFSET;
    iris.style.transform =
      'translate(' + (dx / dist) * pull + 'px, ' + (dy / dist) * pull + 'px)';
  }

  window.addEventListener('pointermove', (e) => look(e.clientX, e.clientY), { passive: true });
  document.documentElement.addEventListener('pointerleave', reset);
})();
