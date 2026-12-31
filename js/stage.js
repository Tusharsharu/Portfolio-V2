class Stage extends Page {
  setup(R) {
    this.fc = this.$$('.fc');
    this.dv = this.$('.dv');
    this.ds = this.$('.ds');
    this.ph = this.$$('.ph');
    this.pt = this.$$('.pt');
    this.sc = this.$$('.sc');
    this.lt = this.$('.lt');
    this.hr = this.$('.hr');
    this.dk = this.$('.dk');
    this.db = this.$$('.dk button');
    this.hd = this.$('.hd');
    this.F = 0;
    this.FT = 0;
    this.last = 0;
    this.fanb = this.$('.fan');
    const IMG = {
      1: ['images/careahead-ask.jpg', 'images/careahead-band.jpg'],
      2: ['images/chupa-rustam-setup.jpg', null],
      5: ['images/tripsplit-trips.jpg', 'images/tripsplit-new.jpg'],
    };
    this.IMG = IMG;
    let d = null;
    this.on(this.fanb, 'pointerdown', (e) => {
      d = { x: e.clientX, f: this.FT, m: 0 };
    });
    this.on(R, 'pointermove', (e) => {
      if (!d) return;
      const q = e.clientX - d.x;
      if (Math.abs(q) > 6) d.m = 1;
      if (d.m) {
        this.FT = d.f - q / 170;
        this.hold = this.t;
      }
      this.wake();
    });
    this.on(window, 'pointerup', () => {
      if (d && d.m) {
        this.FT = Math.round(this.FT);
        this.sup = performance.now();
      }
      d = null;
    });
    this.on(window, 'pointercancel', () => {
      d = null;
    });
    this.fc.forEach((c, i) =>
      this.on(c, 'click', () => {
        if (performance.now() - (this.sup || 0) < 80) return;
        this.go('p' + i);
      }),
    );
    this.$$('.cd').forEach((c) => {
      const o = () => {
        if (!c.classList.contains('on')) this.$$('.cd').forEach((q) => q.classList.toggle('on', q === c));
      };
      this.on(c, 'click', o);
      this.on(c, 'keydown', (e) => {
        if (e.target === c && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          o();
        }
      });
    });
    this.$$('[data-demo]').forEach((e) => {
      if (!e.firstElementChild) DEMO[e.dataset.demo](e);
    });
    const pv = this.$('.pv'),
      im = pv.firstElementChild;
    this.pvx = this.pvy = 0;
    this.pv = pv;
    this.$$('.rw').forEach((r) => {
      this.on(r, 'pointerenter', () => {
        const u = r.dataset.im;
        this.pvo = !!u;
        pv.style.opacity = u ? 1 : 0;
        if (u) im.src = u;
        this.wake();
      });
      this.on(r, 'pointerleave', () => {
        this.pvo = false;
        pv.style.opacity = 0;
      });
    });
  }
  stop(i) {
    return this.pins.s.top + (0.3 + i + 0.4) * this.H;
  }
  size() {
    const m = this.m;
    const L = this.W > 1699;
    this.cw = m ? Math.min(this.W * 0.74, 520) : Math.min(L ? 860 : 660, this.W * 0.46);
    this.chh = this.cw * 0.625;
    this.hy = this.hr.offsetTop + this.hr.offsetHeight;
    this.fc.forEach((c) => {
      c.style.width = this.cw + 'px';
      c.style.height = this.chh + 'px';
      c.style.marginLeft = -this.cw / 2 + 'px';
    });
    const W = this.W,
      H = this.H,
      tw = m ? Math.min(W - 40, H * 0.5) : Math.min(L ? 880 : 700, W * 0.5, H * 0.95),
      th = tw * 0.64,
      pw = m ? Math.min(230, H * 0.2) : Math.min(L ? 350 : 290, H * 0.33),
      hh = pw * 2.1,
      dx = m ? 0 : Math.min(W * 0.21, L ? 390 : 300),
      dy = m ? -H * 0.2 : 0;
    this.po = [0, 1, 2, 3, 4, 5, 6].map((i) => {
      const f = [1, 2, 5].includes(i) ? 1 : 0,
        s = i % 2 ? 1 : -1;
      return {
        x: s * (f ? dx * 0.92 : dx),
        y: dy,
        w: f ? pw : tw,
        h: f ? hh : th,
        r: f ? 44 : 30,
        b: f ? 9 : 13,
        f,
        z: m ? 0 : s * (f ? 0 : -1),
      };
    });
  }
  draw(dt) {
    const W = this.W,
      H = this.H,
      m = this.m,
      rw = this.pins.s.t,
      R = this.root.current,
      on = this.pins.s.on;
    let busy = false;
    // Scroll only picks the stop. The move between stops always plays to the end on its own.
    const z = rw - 0.3,
      n0 = this.n === undefined ? -1 : this.n;
    let n = z < 0 ? -1 : Math.min(6, Math.floor(z));
    if (n !== n0 && this.n !== undefined && Math.abs(z - Math.max(n, n0)) < 0.03) n = n0;
    this.n = n;
    const T = n < 0 ? 0 : 1.6 + 1.18 * n;
    if (this.tv === undefined || this.calm) {
      this.tv = T;
      this.vv = 0;
    }
    const w0 = 7.5;
    for (let q = 0; q < 2; q++) {
      this.vv += ((w0 * w0 * (T - this.tv) - 2 * w0 * this.vv) * dt) / 2;
      this.vv = Math.max(-4.2, Math.min(4.2, this.vv));
      this.tv += (this.vv * dt) / 2;
    }
    if (Math.abs(T - this.tv) < 0.002 && Math.abs(this.vv) < 0.02) {
      this.tv = T;
      this.vv = 0;
    } else busy = true;
    const t = Math.max(0, this.tv),
      nT = n < 0 ? cl(rw / 0.3) * 0.5 : n === 6 ? cl(z - 6) - 0.4 : cl(z - n) - 0.5;
    this.nd = this.nd === undefined ? nT : this.nd + (nT - this.nd) * (1 - Math.exp(-dt * 7));
    if (Math.abs(nT - this.nd) > 0.003) busy = true;
    const nud = this.calm ? 0 : -this.nd * H * 0.055;
    const dir = this.v;
    if (Math.abs(dir) > 40) this.hd.classList.toggle('up', dir > 0 && this.y > 90);
    const probe = this.y + 36;
    let dark = t < 0.8;
    if (rw > this.pins.s.h / H - 0.04) {
      const e = this.$$('.pg').find((q) => {
        const r = q.getBoundingClientRect(),
          b = R.getBoundingClientRect();
        return r.top - b.top <= 36 && r.bottom - b.top > 36;
      });
      if (e) dark = e.classList.contains('drk');
    }
    this.hd.classList.toggle('dkx', !dark);
    this.hd.classList.toggle('bg', this.y > 90);
    if (on) {
      const u = ss(0.1, 0.95, t);
      this.hr.style.transform = `translateY(${-t * H * 0.95 + nud}px)`;
      this.hr.style.opacity = 1 - ss(0.3, 0.75, t);
      this.hr.style.visibility = t > 0.9 ? 'hidden' : 'visible';
      this.lt.style.opacity = ss(0.45, 1.05, t);
      if (t < 1.1) {
        if (t < 0.04) {
          if (!this.calm && this.t - (this.hold || 0) > 2.8) {
            this.FT = Math.round(this.FT) + 1;
            this.hold = this.t;
          }
          busy = !this.calm;
        } else {
          this.FT = Math.round(this.FT / 7) * 7;
        }
        this.F += (this.FT - this.F) * (this.calm ? 1 : 1 - Math.exp(-dt * (t < 0.04 ? 4.2 : 9)));
        if (Math.abs(this.FT - this.F) > 0.001) busy = true;
      }
      const cy =
          lp(Math.max(this.hy + (m ? 34 : 44) + this.chh / 2, m ? H * 0.72 : H * 0.84), H * 0.5, u) +
          nud * (1 - u),
        D = ss(0.06, 0.24, t) * (Math.abs(this.F - Math.round(this.F / 7) * 7) < 0.25 ? 1 : 0),
        sz = m ? 46 : 96;
      this.fanb.style.visibility = t > 1.05 ? 'hidden' : 'visible';
      this.fanb.style.pointerEvents = t > 0.5 ? 'none' : 'auto';
      if (t < 1.1)
        this.fc.forEach((c, i) => {
          let s = ((((i - this.F) % 7) + 10.5) % 7) - 3.5;
          const a = Math.abs(s),
            g = Math.sign(s),
            k = Math.min(a, 1),
            q = 1 - u;
          const X =
              g * (k * (this.cw * (m ? 0.42 : 0.5) + sz * 0.35) + Math.max(0, a - 1) * sz) * lp(0.55, 1, q),
            Z = -k * 190 - Math.max(0, a - 1) * 130 - u * 260 * k;
          c.style.transform = `translate3d(${X}px,${cy - this.chh / 2}px,${Z}px) rotateY(${-g * k * 52}deg)`;
          c.style.zIndex = 20 - Math.round(a * 2);
          c.lastElementChild.style.opacity = 1 - Math.pow(0.56, a);
          c.style.opacity = (a > 3.1 ? cl((3.5 - a) / 0.4) : 1) * (a < 0.3 ? 1 - D : 1 - ss(0.55, 0.95, t));
        });
      const at = (t - 1.6) / 1.18,
        i = Math.max(0, Math.min(6, Math.floor(at + 1e-4))),
        fr = cl(at - i),
        f = i < 6 ? ss(0.03, 0.97, fr) : 0,
        P = this.po,
        a = P[i],
        b = P[Math.min(6, i + 1)],
        e = ss(0.95, 1.5, t);
      let p = {};
      for (const k in a) p[k] = lp(a[k], b[k], f);
      const c0 = { x: 0, y: cy - H / 2, w: this.cw, h: this.chh, r: 16, b: 0 },
        g = ss(0.2, 1, t),
        c1 = {
          x: 0,
          y: m ? -H * 0.1 : 0,
          w: P[0].w * (m ? 1 : 1.12),
          h: P[0].h * (m ? 1 : 1.12),
          r: 34,
          b: 14,
        };
      for (const k in c0) {
        const s0 = lp(c0[k], k === 'y' ? lp(c0.y, c1.y, g) : c1[k], g);
        p[k] = lp(s0, p[k], e);
      }
      const mid = Math.sin(Math.PI * f),
        arc = m ? 0 : mid * 26,
        ry = m ? 0 : this.mx * 5 * e + mid * (b.x > a.x ? 16 : -16),
        rx = m ? 0 : -this.my * 4 * e,
        exit = -nud * e;
      const s = this.dv.style;
      s.opacity = t > 1.1 ? 1 : D;
      s.width = p.w + 'px';
      s.height = p.h + 'px';
      s.borderRadius = p.r + 'px';
      s.transform = `translate(-50%,-50%) translate3d(${p.x}px,${p.y + arc - exit}px,0) perspective(1600px) rotateY(${ry}deg) rotateX(${rx}deg)`;
      const q = this.ds.style;
      q.inset = p.b + 'px';
      q.borderRadius = Math.max(4, p.r - p.b) + 'px';
      s.boxShadow = t < 0.3 ? 'none' : '';
      const act = f > 0.5 ? i + 1 : i;
      this.sc.forEach((l, k) => {
        const v = k === i || (k === i + 1 && f > 0);
        l.style.visibility = v ? 'visible' : 'hidden';
        if (v) l.style.clipPath = k === i + 1 ? `inset(${(1 - f) * 100}% 0 0 0)` : 'none';
        if (v) l.style.transform = k === i ? `translateY(${-f * 18}%)` : '';
      });
      if (t > 1.2 && this.t - this.last > 3.2) {
        this.last = this.t;
        const im = [...this.sc[act].children];
        if (im.length > 1) {
          const z = (im.findIndex((n) => n.style.opacity === '1') + im.length) % im.length || 0;
          im.forEach((n, k) => {
            n.style.opacity = k === (z + 1) % im.length ? 1 : 0;
          });
        }
      }
      if (t > 1.1 && this.sc[act].children.length > 1 && !this.calm) busy = true;
      const ac = this.IMG[act],
        o = ac ? (act === i ? 1 - ss(0, 0.2, f) : ss(0.8, 1, f)) * (act === 0 ? e : 1) : 0;
      if (ac && this.pa !== act) {
        this.pa = act;
        this.ph.forEach((n, k) => {
          if (ac[k]) n.firstElementChild.src = ac[k];
        });
      }
      this.ph.forEach((n, k) => {
        const g = k ? 1 : -1,
          w = P[act].w * 0.88,
          sp = (m ? 0.62 : 0.66) * P[act].w * o;
        n.style.opacity = ac && ac[k] ? o : 0;
        n.style.width = w + 'px';
        n.style.height = w * 2.1 + 'px';
        n.style.transform = `translate(-50%,-50%) translate(${p.x + g * sp}px,${p.y + 14 + nud * e}px) rotate(${g * 7 * o}deg)`;
      });
      this.pt.forEach((n, k) => {
        const d = at - k,
          inn = k === 0 ? ss(1.1, 1.55, t) : ss(-0.45, 0, d),
          out = k === 6 ? 0 : ss(0, 0.4, d),
          v = inn > 0 && out < 1;
        n.style.visibility = v ? 'visible' : 'hidden';
        if (v) {
          n.style.opacity = inn * (1 - out);
          const y = (1 - inn) * 60 - out * 60 + nud * 0.6;
          n.style.transform = m ? `translateY(${y}px)` : `translateY(calc(-50% + ${y}px))`;
        }
      });
      const sh = t > 1.35 && rw < this.pins.s.h / H - 0.98;
      this.dk.style.transform = `translate(-50%,${sh ? 0 : 90}px)`;
      this.dk.style.transition = 'transform .6s cubic-bezier(.16,1,.3,1)';
      if (this.act !== act) {
        this.act = act;
        this.db.forEach((n, k) => n.classList.toggle('on', k === act));
      }
    }
    if (this.pvo) {
      const l = this.pv.parentNode.getBoundingClientRect(),
        b = R.getBoundingClientRect(),
        k = b.width / R.offsetWidth || 1,
        X = this.px - (l.left - b.left) / k + 30,
        Y = this.py - (l.top - b.top) / k - 110;
      const z = 1 - Math.exp(-dt * 10);
      this.pvx += (X - this.pvx) * z;
      this.pvy += (Y - this.pvy) * z;
      this.pv.style.transform = `translate(${Math.min(this.pvx, l.width / k - 340)}px,${this.pvy}px) rotate(${cl((X - this.pvx) * 0.04, -6, 6)}deg)`;
      busy = true;
    }
    return busy;
  }
}
