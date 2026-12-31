const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
  ss = (a, b, x) => {
    x = cl((x - a) / (b - a));
    return x * x * (3 - 2 * x);
  },
  lp = (a, b, f) => a + (b - a) * f;
const mk = (h, c) => {
  const e = document.createElement('div');
  e.className = c || '';
  e.innerHTML = h;
  return e;
};

// Playable demos register themselves here.
const DEMO = {};
