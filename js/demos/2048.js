DEMO.g = (el) => {
  const r = mk(
    '<div class="gh"><span>Score <b>0</b></span><button class="gn" type="button">New game</button></div><div class="gb" tabindex="0" role="application" aria-label="2048 board. Use arrow keys."></div><p class="hint">Swipe or use arrow keys</p>',
    'g48',
  );
  el.append(r);
  const B = r.querySelector('.gb'),
    S = r.querySelector('b');
  let T,
    sc,
    id = 0,
    lock;
  for (let i = 0; i < 16; i++) B.append(mk('', 'gc'));
  const C = {
    2: '#efe6db',
    4: '#eddcbf',
    8: '#f3b07a',
    16: '#f3935f',
    32: '#f0765a',
    64: '#ea5a37',
    128: '#ecce6e',
    256: '#ebca5b',
    512: '#eac546',
    1024: '#e9c132',
    2048: '#e8bd20',
  };
  const pos = (t) => {
      t.e.style.transform = `translate(${t.c * 100}%,${t.r * 100}%)`;
    },
    face = (t) => {
      const f = t.e.firstChild;
      f.textContent = t.v;
      f.style.background = C[t.v] || '#3a3a3a';
      f.style.color = t.v > 4 ? '#fff' : '#5b5148';
      f.style.fontSize = t.v > 999 ? '22px' : t.v > 99 ? '26px' : '30px';
    };
  const add = (R, c, v) => {
    const t = { r: R, c, v, e: mk('<i></i>', 'gt') };
    pos(t);
    face(t);
    B.append(t.e);
    T.push(t);
  };
  const spawn = () => {
    const f = [];
    for (let i = 0; i < 16; i++) if (!T.some((t) => t.r * 4 + t.c === i)) f.push(i);
    if (f.length) {
      const k = f[(Math.random() * f.length) | 0];
      add((k / 4) | 0, k % 4, Math.random() < 0.9 ? 2 : 4);
    }
  };
  const fresh = (d) => {
    (T || []).forEach((t) => t.e.remove());
    T = [];
    sc = 0;
    S.textContent = 0;
    lock = false;
    if (d)
      [
        [3, 0, 32],
        [3, 1, 16],
        [3, 2, 8],
        [3, 3, 2],
        [2, 1, 4],
        [2, 3, 2],
      ].forEach((a) => add(...a));
    else {
      spawn();
      spawn();
    }
  };
  const slide = (dx, dy) => {
    if (lock) return;
    let mv = 0;
    const at = (y, x) => T.find((t) => !t.g && t.r === y && t.c === x),
      o = [0, 1, 2, 3],
      Y = dy > 0 ? [3, 2, 1, 0] : o,
      X = dx > 0 ? [3, 2, 1, 0] : o;
    T.forEach((t) => {
      t.m = 0;
    });
    Y.forEach((y) =>
      X.forEach((x) => {
        const t = at(y, x);
        if (!t) return;
        let a = y,
          b = x;
        for (;;) {
          const p = a + dy,
            q = b + dx;
          if (p < 0 || q < 0 || p > 3 || q > 3) break;
          const u = at(p, q);
          if (!u) {
            a = p;
            b = q;
            continue;
          }
          if (u.v === t.v && !u.m) {
            t.g = 1;
            u.m = 1;
            a = p;
            b = q;
          }
          break;
        }
        if (a !== y || b !== x) {
          t.r = a;
          t.c = b;
          pos(t);
          mv = 1;
        }
      }),
    );
    if (!mv) return;
    lock = true;
    setTimeout(() => {
      T = T.filter((t) => {
        if (t.g) t.e.remove();
        return !t.g;
      });
      T.forEach((t) => {
        if (t.m) {
          t.v *= 2;
          sc += t.v;
          face(t);
          t.e.firstChild.animate([{ transform: 'scale(1.14)' }, { transform: 'scale(1)' }], 160);
        }
      });
      S.textContent = sc;
      spawn();
      lock = false;
    }, 120);
  };
  B.addEventListener('keydown', (e) => {
    const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (m) {
      e.preventDefault();
      slide(...m);
    }
  });
  let d;
  B.addEventListener('pointerdown', (e) => {
    d = [e.clientX, e.clientY];
    B.setPointerCapture(e.pointerId);
  });
  B.addEventListener('pointerup', (e) => {
    if (!d) return;
    const x = e.clientX - d[0],
      y = e.clientY - d[1];
    d = 0;
    if (Math.max(Math.abs(x), Math.abs(y)) < 16) return;
    Math.abs(x) > Math.abs(y) ? slide(Math.sign(x), 0) : slide(0, Math.sign(y));
  });
  r.querySelector('.gn').onclick = () => fresh();
  fresh(1);
};
