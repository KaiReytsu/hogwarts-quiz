export function ease(t, from, to) {
  const x = Math.max(0, Math.min(1, (t - from) / (to - from)));
  return x * x * (3 - 2 * x);
}

export function animateFrames(svg, duration, draw) {
  const began = performance.now();
  function frame(now) {
    if (!svg.isConnected) return;
    const t = Math.max(0, Math.min(1, (now - began) / duration));
    draw(t);
    if (t < 1) requestAnimationFrame(frame);
  }
  frame(began);
}
