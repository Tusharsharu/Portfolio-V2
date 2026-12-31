DEMO.s = (el) => {
  const rs = (n) => '₹' + Math.round(n).toLocaleString('en-IN'),
    D = [
      ['Hotel', 4200, 12000],
      ['Travel', 2800, 9000],
      ['Food', 1600, 6000],
    ];
  let n = 4;
  const r = mk(
    '<div class="sh"><span>Each person pays<b></b></span><span class="st">Trip total<em></em></span></div><div class="sb"><i></i><i></i><i></i></div>' +
      D.map(
        (d, i) =>
          `<label class="sl"><span>${d[0]}<em></em></span><input type="range" min="0" max="${d[2]}" step="100" value="${d[1]}" aria-label="${d[0]} cost"></label>`,
      ).join('') +
      '<div class="sp"><span>Friends</span><button type="button" aria-label="One less">−</button><b></b><button type="button" aria-label="One more">+</button></div>',
    'spl',
  );
  el.append(r);
  const I = [...r.querySelectorAll('input')],
    u = () => {
      const v = I.map((i) => +i.value),
        t = v.reduce((a, b) => a + b, 0);
      r.querySelector('.sh b').textContent = rs(t / n);
      r.querySelector('.st em').textContent = rs(t);
      r.querySelectorAll('.sl em').forEach((e, i) => {
        e.textContent = rs(v[i]);
      });
      r.querySelectorAll('.sb i').forEach((e, i) => {
        e.style.flexGrow = v[i] || 0.001;
      });
      I.forEach((i, k) => i.style.setProperty('--f', (v[k] / D[k][2]) * 100 + '%'));
      r.querySelector('.sp b').textContent = n;
    };
  I.forEach((i) => i.addEventListener('input', u));
  const b = r.querySelectorAll('.sp button');
  b[0].onclick = () => {
    n = Math.max(1, n - 1);
    u();
  };
  b[1].onclick = () => {
    n = Math.min(12, n + 1);
    u();
  };
  u();
};
