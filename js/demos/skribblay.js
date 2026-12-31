DEMO.d = (el) => {
  const W = ['a rocket', 'an auto rickshaw', 'a cup of chai', 'a sleepy cat', 'a kite', 'the metro'],
    K = ['#16181d', '#e5484d', '#f5a524', '#30a46c', '#3b7bf6'];
  let w = 0,
    col = K[0],
    p;
  const r = mk(
    '<div class="dh"><span>Draw <b></b></span><button type="button">New word</button></div><canvas width="960" height="600" aria-label="Drawing board"></canvas><div class="dc">' +
      K.map(
        (c, i) => `<button type="button" aria-label="Colour ${i + 1}" style="background:${c}"></button>`,
      ).join('') +
      '<button type="button" class="cx">Clear</button></div>',
    'drw',
  );
  el.append(r);
  const c = r.querySelector('canvas'),
    g = c.getContext('2d'),
    clr = () => g.clearRect(0, 0, 960, 600),
    word = () => {
      r.querySelector('b').textContent = W[w % W.length];
    },
    at = (e) => {
      const b = c.getBoundingClientRect();
      return [((e.clientX - b.left) * 960) / b.width, ((e.clientY - b.top) * 600) / b.height];
    },
    ln = (a, b) => {
      g.strokeStyle = col;
      g.lineWidth = 9;
      g.lineCap = g.lineJoin = 'round';
      g.beginPath();
      g.moveTo(...a);
      g.lineTo(b[0], b[1] + 0.01);
      g.stroke();
    };
  c.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    c.setPointerCapture(e.pointerId);
    p = at(e);
    ln(p, p);
  });
  c.addEventListener('pointermove', (e) => {
    if (!p) return;
    const q = at(e);
    ln(p, q);
    p = q;
  });
  ['pointerup', 'pointercancel'].forEach((k) =>
    c.addEventListener(k, () => {
      p = 0;
    }),
  );
  const B = [...r.querySelectorAll('.dc button:not(.cx)')],
    pick = (i) => {
      col = K[i];
      B.forEach((b, k) => b.classList.toggle('on', k === i));
    };
  B.forEach((b, i) => {
    b.onclick = () => pick(i);
  });
  r.querySelector('.cx').onclick = clr;
  r.querySelector('.dh button').onclick = () => {
    w++;
    word();
    clr();
  };
  word();
  pick(0);
  g.strokeStyle = '#16181d';
  g.lineWidth = 9;
  g.lineCap = g.lineJoin = 'round';
  g.beginPath();
  g.moveTo(420, 430);
  g.lineTo(420, 250);
  g.quadraticCurveTo(425, 150, 480, 95);
  g.quadraticCurveTo(535, 150, 540, 250);
  g.lineTo(540, 430);
  g.closePath();
  g.stroke();
  g.beginPath();
  g.arc(480, 245, 30, 0, 7);
  g.stroke();
  g.beginPath();
  g.moveTo(420, 340);
  g.lineTo(355, 420);
  g.lineTo(420, 430);
  g.moveTo(540, 340);
  g.lineTo(605, 420);
  g.lineTo(540, 430);
  g.stroke();
  g.strokeStyle = '#f5a524';
  g.beginPath();
  g.moveTo(445, 455);
  g.lineTo(480, 535);
  g.lineTo(515, 455);
  g.stroke();
};
