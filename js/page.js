class Page {
  constructor() {
    this.root = { current: document.getElementById('app') };
    this.y = 0;
    this.mx = this.my = this.tx = this.ty = 0;
    this.t = 0;
    this.loop = this.loop.bind(this);
    this.off = [];
  }
  on(e, k, f, o) {
    e.addEventListener(k, f, o);
    this.off.push(() => e.removeEventListener(k, f, o));
  }
  $(q) {
    return this.root.current.querySelector(q);
  }
  $$(q) {
    return [...this.root.current.querySelectorAll(q)];
  }
  componentDidMount() {
    const R = this.root.current;
    R.classList.add('js');
    this.calm = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    this.pins = {};
    this.$$('[data-pin]').forEach((e) => {
      this.pins[e.dataset.pin] = { e, p: 0, t: 0 };
    });
    this.io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            this.io.unobserve(e.target);
          }
        }),
      { root: R, rootMargin: '0px 0px -8% 0px' },
    );
    this.$$('[data-r]').forEach((e) => this.io.observe(e));
    this.vis = true;
    this.vo = new IntersectionObserver((e) => {
      this.vis = e[e.length - 1].isIntersecting;
      if (this.vis) this.wake();
    });
    this.vo.observe(R);
    this.on(R, 'scroll', () => this.wake(), { passive: true });
    this.on(
      R,
      'pointermove',
      (e) => {
        const b = R.getBoundingClientRect(),
          k = b.width / R.offsetWidth || 1;
        this.px = (e.clientX - b.left) / k;
        this.py = (e.clientY - b.top) / k;
        this.tx = (this.px / this.W) * 2 - 1;
        this.ty = (this.py / this.H) * 2 - 1;
        this.moved = true;
        this.wake();
      },
      { passive: true },
    );
    this.on(R, 'click', (e) => {
      const a = e.target.closest('[data-go]');
      if (a) {
        e.preventDefault();
        this.go(a.dataset.go);
      }
      const c = e.target.closest('[data-copy]');
      if (c) {
        try {
          navigator.clipboard.writeText('sharutushar01@gmail.com').catch(() => {});
        } catch (x) {}
        const o = c.textContent;
        if (o !== 'Copied') {
          c.textContent = 'Copied';
          setTimeout(() => {
            c.textContent = o;
          }, 1600);
        }
      }
    });
    this.setup(R);
    this.ro = new ResizeObserver(() => {
      this.measure();
      this.wake();
    });
    this.ro.observe(R);
    this.measure();
    this.y = R.scrollTop;
    this.wake();
    if (document.fonts)
      document.fonts.ready.then(() => {
        if (!this.dead) {
          this.measure();
          this.wake();
        }
      });
  }
  componentWillUnmount() {
    this.dead = true;
    cancelAnimationFrame(this.raf);
    this.off.forEach((f) => f());
    [this.io, this.vo, this.ro].forEach((o) => o && o.disconnect());
  }
  measure() {
    const R = this.root.current;
    this.W = R.clientWidth;
    this.H = R.clientHeight;
    this.m = this.W < 821;
    const b = R.getBoundingClientRect(),
      k = b.width / R.offsetWidth || 1;
    Object.values(this.pins).forEach((p) => {
      const r = p.e.getBoundingClientRect();
      p.top = (r.top - b.top) / k + R.scrollTop;
      p.h = r.height / k;
    });
    if (this.size) this.size();
  }
  go(id) {
    const R = this.root.current;
    let y;
    if (/^p\d+$/.test(id) && this.stop) y = this.stop(+id.slice(1));
    else {
      const e = this.$('#' + id);
      if (!e) return;
      const b = R.getBoundingClientRect(),
        k = b.width / R.offsetWidth || 1;
      y = (e.getBoundingClientRect().top - b.top) / k + R.scrollTop;
    }
    R.scrollTo({ top: y, behavior: this.calm ? 'auto' : 'smooth' });
  }
  wake() {
    if (!this.raf && !this.dead) {
      this.n0 = performance.now();
      this.raf = requestAnimationFrame(this.loop);
    }
  }
  loop(n) {
    this.raf = 0;
    if (this.dead || !this.vis) return;
    const dt = Math.min(0.05, Math.max(0.001, (n - this.n0) / 1000));
    this.n0 = n;
    this.t += dt;
    const g = this.root.current.scrollTop,
      k = this.calm ? 1 : 1 - Math.exp(-dt * 11),
      y0 = this.y;
    this.y += (g - this.y) * k;
    if (Math.abs(g - this.y) < 0.3) this.y = g;
    this.v = (this.y - y0) / dt;
    const m = this.calm ? 1 : 1 - Math.exp(-dt * 6);
    this.mx += (this.tx - this.mx) * m;
    this.my += (this.ty - this.my) * m;
    Object.values(this.pins).forEach((p) => {
      p.t = (this.y - p.top) / this.H;
      p.p = cl((this.y - p.top) / Math.max(1, p.h - this.H));
      p.on = this.y + this.H > p.top && this.y < p.top + p.h;
    });
    const busy = this.draw(dt);
    if (busy || this.y !== g || Math.abs(this.tx - this.mx) + Math.abs(this.ty - this.my) > 0.002)
      this.raf = requestAnimationFrame(this.loop);
  }
  setup() {}
  draw() {
    return false;
  }
}
