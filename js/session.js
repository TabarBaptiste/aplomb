// Moteur de séance : une horloge, des étapes, et le personnage calé sur la même horloge.
import { S } from './store.js';
import { EX, cycleOf, doseText } from './data.js';
import { curve } from './figure.js';

let ctx, lock;
export function unlockAudio() {
  try { ctx ??= new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); } catch { /* pas de son */ }
}
export function beep(freq = 660, ms = 120, vib = 0) {
  if (vib && S.vibrate && navigator.userActivation?.hasBeenActive !== false) navigator.vibrate?.(vib);
  if (!S.sound || !ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
  o.frequency.value = freq; o.type = 'sine';
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.22, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + ms / 1000);
  o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + ms / 1000 + .02);
}
export function say(text) {
  if (!S.voice || !window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.lang = 'fr-FR'; u.rate = .98;
  const v = speechSynthesis.getVoices().find(v => v.lang.startsWith('fr')); if (v) u.voice = v;
  speechSynthesis.speak(u);
}
export const hush = () => window.speechSynthesis?.cancel();
async function wake(on) {
  try {
    if (on && !lock) { lock = await navigator.wakeLock?.request('screen'); lock?.addEventListener('release', () => (lock = null)); }
    if (!on) { await lock?.release(); lock = null; }
  } catch { lock = null; }
}

export class Engine {
  constructor({ items, steps, at = 0, ms = 0, onStep, onTick, onDone, onEnd }) {
    Object.assign(this, { items, steps, ms, onStep, onTick, onDone, onEnd });
    this.at = Math.min(at, steps.length - 1);
    this.vis = () => {
      if (document.hidden) { if (this.step.k === 'reps') this.pause(); }
      else if (this.running) wake(true);
    };
    document.addEventListener('visibilitychange', this.vis);
  }
  get step() { return this.steps[this.at]; }
  start() { this.enter(this.at, this.at > 0); }
  destroy() { cancelAnimationFrame(this.raf); this.running = false; this.dead = true; document.removeEventListener('visibilitychange', this.vis); wake(false); hush(); }

  enter(i, quiet) {
    if (i >= this.steps.length) { this.running = false; cancelAnimationFrame(this.raf); wake(false); this.onEnd(); return; }
    this.at = i; this.t = 0; this.mark = '';
    const s = this.step, it = this.items[s.i];
    this.running = s.k !== 'intro' && !quiet;
    this.onStep(s);
    if (!quiet) {
      if (s.k === 'intro') say(`${it.nom || EX[it.ex].nom}. ${doseText(it, it.dose).replace('×', 'fois')}`);
      if (s.k === 'rest') { beep(440, 220, 80); say('Repos'); }
      if (s.k === 'switch') { beep(440, 220, 80); say('Change de côté'); }
    }
    this.run();
  }
  play() { this.running = true; this.onStep(this.step); this.run(); }
  pause() { this.running = false; hush(); this.onStep(this.step); }
  toggle() { this.running ? this.pause() : this.play(); }
  run() {
    cancelAnimationFrame(this.raf);
    if (this.running) wake(true);
    let last = Date.now();
    const tick = () => {
      if (this.dead || !this.running) return;
      const now = Date.now(), dt = now - last; last = now;
      this.t += dt / 1000; this.ms += dt;
      if (this.update()) this.raf = requestAnimationFrame(tick);
    };
    this.onTick(this.view());
    if (this.running) this.raf = requestAnimationFrame(tick);
  }
  once(key, fn) { if (this.mark !== key) { this.mark = key; fn(); } }
  update() {
    const s = this.step, v = this.view();
    if (v.over) { this.complete(); return false; }
    if (v.lead) this.once('l' + v.lead, () => v.lead <= 3 && beep(520, 90));
    else if (s.k === 'reps') this.once(v.rep + v.part, () => {
      if (v.part === 'up') beep(760, 130, 30);
      if (v.part === 'down' && s.h > 1) beep(560, 130, 30);
    });
    else if (v.left <= 3) this.once('e' + v.left, () => beep(520, 90));
    this.onTick(v);
    return true;
  }
  // État affichable, calculé à partir du temps écoulé dans l'étape.
  view() {
    const s = this.step, t = this.t;
    if (s.k === 'intro') return {};
    if (s.lead && t < s.lead) return { lead: Math.ceil(s.lead - t), pos: 0, side: s.side || 0 };
    const u = t - (s.lead || 0);
    if (s.k !== 'reps') return { left: Math.max(0, Math.ceil(s.sec - u)), frac: Math.min(1, u / s.sec), over: u >= s.sec, u };
    const c = cycleOf(s), rep = Math.floor(u / c), q = u - rep * c;
    const part = q < s.up ? 'up' : q < s.up + s.h ? 'hold' : q < s.up + s.h + s.down ? 'down' : 'gap';
    return {
      rep, part, over: rep >= s.n, pos: curve(q, s.up, s.h, s.down), side: s.alt ? rep % 2 : s.side,
      hold: part === 'hold' ? Math.ceil(s.up + s.h - q) : 0, frac: Math.min(1, u / (s.n * c)),
    };
  }
  // Étape menée à son terme (chrono fini ou « série finie »).
  complete() {
    const s = this.step;
    if (s.k === 'time' || s.k === 'reps') {
      beep(880, 260, [60, 60, 120]);
      if (!this.steps[this.at + 1] || this.steps[this.at + 1].i !== s.i) this.onDone(s.i);
    }
    this.enter(this.at + 1);
  }
  next() { this.complete(); }
  prev() { // relance l'étape, ou revient à la précédente si elle vient de commencer
    if (this.t > 3 || this.at === 0) return this.enter(this.at);
    let i = this.at - 1;
    while (i > 0 && (this.steps[i].k === 'rest' || this.steps[i].k === 'switch')) i--;
    this.enter(i);
  }
  skipExercise() { const i = this.step.i; let k = this.at; while (this.steps[k] && this.steps[k].i === i) k++; this.enter(k); }
  add(sec) { this.steps[this.at] = { ...this.step, sec: this.step.sec + sec }; this.onStep(this.step); this.onTick(this.view()); }
}
