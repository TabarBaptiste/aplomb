// Personnage articulé : chaque exercice est décrit par des poses, le reste est calculé.
// Angles en degrés, 0 = droite, -90 = haut. Le sol est à y = 196.
const LEN = { torso: 62, ua: 30, fa: 28, th: 44, sh: 44, foot: 15 };
const RAD = Math.PI / 180;
const P = (a, r) => ({ a, r });          // membre défini par un angle et une distance
const X = (x, y) => ({ x, y });          // membre posé sur un point fixe
const UP = { na: 1, fa: 1, nl: -1, fl: -1 }; // sens de pliure des coudes et genoux

const quad = { hip: [138, 146], t: -11, h: -12, na: P(88, 56), fa: P(84, 56), nl: P(135.7, 61.5), fl: P(135.7, 61.5), nf: 180, ff: 180 };
const supine = { hip: [160, 184], t: 180, h: 180, na: P(4, 56), fa: P(4, 56) };
const table = { ...supine, na: P(-90, 57), fa: P(-84, 57), nl: P(-45, 62), fl: P(-41, 62) };
const sit = { hip: [128, 146], t: -90, h: -88 };

export const POSES = {
  marche: {
    cycle: [
      { hip: [160, 106], t: -88, h: -86, na: P(114, 55), fa: P(62, 53), nl: X(188, 189), fl: X(130, 184), nf: -8, ff: 45 },
      { hip: [160, 103], t: -88, h: -86, na: P(92, 56), fa: P(88, 55), nl: X(160, 190), fl: X(152, 172), nf: 0, ff: 30 },
      { hip: [160, 106], t: -88, h: -86, na: P(62, 53), fa: P(114, 55), nl: X(130, 184), fl: X(188, 189), nf: 45, ff: -8 },
      { hip: [160, 103], t: -88, h: -86, na: P(88, 55), fa: P(92, 56), nl: X(152, 172), fl: X(160, 190), nf: 30, ff: 0 },
    ], act: [['nl', 'fl']],
  },
  chat: { a: { ...quad, c: 15, h: -42 }, b: { ...quad, c: -24, h: 48 }, act: [['torso']] },
  pont: {
    a: { ...supine, hip: [154, 184], nl: X(198, 189), fl: X(202, 189), nf: 0, ff: 0 },
    b: { ...supine, hip: [150, 162], t: 158.4, h: 178, na: P(3, 56), fa: P(3, 56), nl: X(198, 189), fl: X(202, 189), nf: 0, ff: 0 },
    act: [['nl', 'torso']],
  },
  pont1: {
    a: { ...supine, hip: [154, 184], nl: X(198, 189), fl: P(-22, 90), nf: 0, ff: -100 },
    b: { ...supine, hip: [150, 162], t: 158.4, h: 178, na: P(3, 56), fa: P(3, 56), nl: X(198, 189), fl: P(-22, 90), nf: 0, ff: -100 },
    act: [['nl', 'torso']], flip: true,
  },
  deadbug: {
    a: table,
    b: { ...table, na: P(-160, 57), fl: P(-13, 90) },
    b2: { ...table, fa: P(-160, 57), nl: P(-13, 90) },
    act: [['na', 'fl'], ['fa', 'nl']],
  },
  birddog: {
    a: quad,
    b: { ...quad, na: P(-10, 57), fl: P(183, 90) },
    b2: { ...quad, fa: P(-10, 57), nl: P(183, 90) },
    act: [['na', 'fl'], ['fa', 'nl']],
  },
  lateral: {
    a: { hip: [158, 185], t: 205, h: 200, na: X(128, 190), fa: P(24, 46), nl: X(227, 190), fl: X(227, 188), nf: 0, ff: 0 },
    b: { hip: [161, 175], t: 197, h: 197, na: X(128, 190), fa: P(17, 46), nl: X(227, 190), fl: X(227, 188), nf: 0, ff: 0 },
    len: { sh: 26, foot: 8 }, bend: { na: 1, fa: -1, nl: 1, fl: 1 }, act: [['torso']], flip: true,
  },
  assis: {
    a: { ...sit, na: P(38, 54), fa: P(34, 54), nl: X(172, 190), fl: X(176, 190), nf: 0, ff: 0 },
    m: { ...sit, hip: [130, 143], t: -56, h: -50, na: P(20, 55), fa: P(16, 55), nl: X(172, 190), fl: X(176, 190), nf: 0, ff: 0 },
    b: { hip: [170, 103], t: -90, h: -88, na: P(86, 56), fa: P(82, 56), nl: X(172, 190), fl: X(176, 190), nf: 0, ff: 0 },
    prop: 'chaise', act: [['nl']],
  },
  mollets: {
    a: { hip: [140, 103], t: -90, h: -88, na: X(184, 76), fa: P(92, 56), nl: X(139, 190), fl: X(143, 190), nf: 4, ff: 4 },
    b: { hip: [144, 91], t: -90, h: -88, na: X(184, 70), fa: P(92, 56), nl: X(143, 177), fl: X(147, 177), nf: 52, ff: 52 },
    prop: 'mur', act: [['nls']],
  },
  abd: {
    a: { hip: [150, 180], t: 180, h: 180, na: X(114, 190), fa: P(178, 42), nl: P(-1, 90), fl: P(5, 90) },
    b: { hip: [150, 180], t: 180, h: 180, na: X(114, 190), fa: P(178, 42), nl: P(-35, 90), fl: P(5, 90) },
    len: { foot: 9 }, bend: { na: -1, fa: -1, nl: -1, fl: -1 }, act: [['nl']], flip: true,
  },
  slider: {
    a: { ...sit, h: -42, na: P(66, 50), fa: P(62, 50), nl: P(43.7, 63.6), fl: P(43.7, 63.6), nf: 0, ff: 0 },
    b: { ...sit, h: -112, na: P(66, 50), fa: P(62, 50), nl: P(-4, 90), fl: P(43.7, 63.6), nf: 12, ff: 0 },
    b2: { ...sit, h: -112, na: P(66, 50), fa: P(62, 50), nl: P(43.7, 63.6), fl: P(-4, 90), nf: 0, ff: 12 },
    prop: 'chaise', act: [['nl'], ['fl']],
  },
  barre: {
    a: { hip: [158, 113], t: -90, h: -90, na: X(136, -2), fa: X(184, -2), nl: P(96, 68), fl: P(82, 68), nf: 100, ff: 80 },
    b: { hip: [162, 113], t: -90, h: -90, na: X(136, -2), fa: X(184, -2), nl: P(94, 68), fl: P(80, 68), nf: 100, ff: 80 },
    len: { sh: 26, foot: 8 }, bend: { na: -1, fa: 1, nl: 1, fl: -1 }, prop: 'barre', act: [['na', 'fa']],
  },
};

const FLOOR = new Set(['chat', 'pont', 'pont1', 'deadbug', 'birddog', 'lateral', 'abd']);
const mix = (a, b, t) => {
  if (typeof a === 'number') return a + ((b ?? a) - a) * t;
  if (Array.isArray(a)) return a.map((v, i) => mix(v, b[i], t));
  const o = {};
  for (const k in a) o[k] = mix(a[k], b[k] ?? a[k], t);
  return o;
};

function joint(s, spec, l1, l2, bend) {
  const dx = 'a' in spec ? Math.cos(spec.a * RAD) * spec.r : spec.x - s[0];
  const dy = 'a' in spec ? Math.sin(spec.a * RAD) * spec.r : spec.y - s[1];
  const d = Math.min(Math.max(Math.hypot(dx, dy), Math.abs(l1 - l2) + .1), l1 + l2 - .01);
  const base = Math.atan2(dy, dx);
  const off = bend * Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d));
  return [[s[0] + Math.cos(base + off) * l1, s[1] + Math.sin(base + off) * l1], [s[0] + Math.cos(base) * d, s[1] + Math.sin(base) * d]];
}

const PROPS = {
  chaise: '<path class="prop" d="M96 92V156H150M100 156V194M146 156V194"/>',
  mur: '<path class="prop" d="M193 -8V194"/>',
  barre: '<path class="prop" d="M88 -3H232"/>',
};
const f = n => n.toFixed(1);
const line = (...p) => 'M' + p.map(q => f(q[0]) + ' ' + f(q[1])).join('L');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

export class Figure {
  constructor(host, id) {
    this.host = host;
    host.innerHTML = `<svg class="fig" viewBox="20 -18 280 222" aria-hidden="true"><g class="all">
      <path class="floor" d="M24 199H296"/><g class="props"></g>
      <g data-p="fa" class="far"><path class="ua"/><path class="fo"/></g>
      <g data-p="fl" class="far"><path class="th"/><path class="sh"/><path class="ft"/></g>
      <g data-p="torso"><path class="to"/></g><circle class="hd" r="13.5"/>
      <g data-p="nl"><path class="th"/><path class="sh"/><path class="ft"/></g>
      <g data-p="na"><path class="halo"/><path class="ua"/><path class="fo"/></g></g></svg>`;
    this.g = {};
    host.querySelectorAll('[data-p]').forEach(e => (this.g[e.dataset.p] = e));
    this.all = host.querySelector('.all'); this.head = host.querySelector('.hd');
    this.floor = host.querySelector('.floor');
    if (id) this.use(id);
  }
  use(id) {
    this.id = id; this.def = POSES[id]; this.side = -1;
    this.host.querySelector('.props').innerHTML = PROPS[this.def.prop] || '';
    // Au sol, on resserre le cadre pour que le corps occupe la place.
    this.host.firstChild.setAttribute('viewBox', FLOOR.has(id) ? '32 70 256 146' : '20 -18 280 222');
    this.floor.classList.toggle('moving', !!this.def.cycle);
    this.floor.style.strokeDashoffset = 0;
    this.set(0, 0);
  }
  // t : 0 = départ, 1 = fin du mouvement. side : 0 ou 1.
  set(t, side = 0) {
    const d = this.def;
    if (side !== this.side) {
      this.side = side;
      const act = d.act[side % d.act.length];
      for (const k in this.g) this.g[k].classList.toggle('act', act.includes(k));
      this.g.nl.classList.toggle('act-shin', act.includes('nls'));
      this.all.setAttribute('transform', d.flip && side ? 'translate(320 0) scale(-1 1)' : '');
    }
    let p;
    if (d.cycle) {
      const n = d.cycle.length, u = ((t % 1) + 1) % 1 * n, i = Math.floor(u) % n;
      p = mix(d.cycle[i], d.cycle[(i + 1) % n], u - Math.floor(u));
      this.floor.style.strokeDashoffset = t * 116;
    } else {
      const b = side && d.b2 ? d.b2 : d.b;
      p = d.m ? (t < .35 ? mix(d.a, d.m, t / .35) : mix(d.m, b, (t - .35) / .65)) : mix(d.a, b, t);
    }
    this.draw(p, { ...LEN, ...d.len }, d.bend || UP);
  }
  draw(p, L, B) {
    const hip = p.hip, tr = p.t * RAD, c = p.c || 0;
    const sho = [hip[0] + Math.cos(tr) * L.torso, hip[1] + Math.sin(tr) * L.torso];
    const mid = [(hip[0] + sho[0]) / 2 - Math.sin(tr) * c * 1.6, (hip[1] + sho[1]) / 2 + Math.cos(tr) * c * 1.6];
    this.g.torso.firstChild.setAttribute('d', `M${f(hip[0])} ${f(hip[1])}Q${f(mid[0])} ${f(mid[1])} ${f(sho[0])} ${f(sho[1])}`);
    this.head.setAttribute('cx', f(sho[0] + Math.cos(p.h * RAD) * 28));
    this.head.setAttribute('cy', f(sho[1] + Math.sin(p.h * RAD) * 28));
    for (const k of ['na', 'fa']) {
      const [e, h] = joint(sho, p[k], L.ua, L.fa, B[k]), q = s => this.g[k].querySelector(s);
      q('.ua').setAttribute('d', line(sho, e)); q('.fo').setAttribute('d', line(e, h));
      q('.halo')?.setAttribute('d', line(sho, e, h));
    }
    for (const [k, fk] of [['nl', 'nf'], ['fl', 'ff']]) {
      const [kn, an] = joint(hip, p[k], L.th, L.sh, B[k]), q = s => this.g[k].querySelector(s);
      const fa = p[fk] !== undefined ? p[fk] * RAD : Math.atan2(an[1] - kn[1], an[0] - kn[0]) - Math.PI / 2;
      q('.th').setAttribute('d', line(hip, kn)); q('.sh').setAttribute('d', line(kn, an));
      q('.ft').setAttribute('d', line(an, [an[0] + Math.cos(fa) * L.foot, an[1] + Math.sin(fa) * L.foot]));
    }
  }
  // Démonstration en boucle, au tempo de l'exercice.
  loop(tempo, onRep) {
    this.stop();
    const { up, down } = tempo, hold = .9, gap = .6, cyc = this.def.cycle ? 1.15 : up + hold + down + gap;
    if (reduced.matches) { this.set(this.def.cycle ? 0 : 1, 0); return this; }
    let t0 = performance.now(), n = 0;
    const tick = now => {
      if (!this.host.isConnected) return;
      const s = (now - t0) / 1000, k = Math.floor(s / cyc);
      if (k !== n) { n = k; if (onRep?.(k)) return; }
      this.def.cycle ? this.set(s / cyc, 0) : this.set(curve(s % cyc, up, hold, down), k % 2 && (this.def.b2 || this.def.flip) ? 1 : 0);
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
    return this;
  }
  stop() { cancelAnimationFrame(this.raf); return this; }
}

const ease = x => x < .5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2;
export function curve(s, up, hold, down) {
  if (s < up) return ease(s / up);
  if (s < up + hold) return 1;
  if (s < up + hold + down) return 1 - ease((s - up - hold) / down);
  return 0;
}
