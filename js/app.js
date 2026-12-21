import { EX, DAYS, PHASES, doseOf, doseText, buildSteps, minutesOf } from './data.js';
import { Figure } from './figure.js';
import { S, save, iso, addDays, dayIdx, rec, ensure, status, finishedDates, halfToday, phaseProgress, worst } from './store.js';
import { Engine, unlockAudio, beep, hush } from './session.js';
import { INFOS } from './infos.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const app = $('#app'), nav = $('#nav'), sheet = $('#sheet');
const ico = (d, c = '') => `<svg class="ico ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const I = {
  today: ico('M4 10v4M7 7v10M17 7v10M20 10v4M7 12h10'), suivi: ico('M5 19v-6M12 19V5M19 19v-9'), plus: ico('M4 7h16M4 12h16M4 17h10'),
  check: ico('M5 12.5l4.5 4.5L19 7.5'), close: ico('M6 6l12 12M18 6L6 18'), pause: ico('M8 5v14M16 5v14', 'fat'), play: ico('M8 5l11 7-11 7z', 'fill'),
  next: ico('M6 5l9 7-9 7zM18 5v14', 'fill'), prev: ico('M18 5l-9 7 9 7zM6 5v14', 'fill'),
  sound: ico('M4 9.5v5h3.5l4.500 4v-13l-4.500 4zM15.500 9a4.500 4.500 0 010 6M18 6.500a8 8 0 010 11'), mute: ico('M4 9.500v5h3.500l4.500 4v-13l-4.500 4zM16 9.500l5 5M21 9.500l-5 5'),
};
let day = dayIdx(), figs = [], engine = null, halfOff = false, month = 0, saveEnd = null, toggleMute = null;

const stopFigs = () => { figs.forEach(f => f.stop()); figs = []; };
const liveHere = () => liveOk() && S.live.d === day;
const isHalf = () => (liveHere() ? S.live.half : halfToday() && !halfOff);
const plan = (d, phase = S.phase, half = isHalf()) => DAYS[d].items.map(it => ({ ...it, dose: doseOf(it, phase, DAYS[d].light, half) }));
const nameOf = it => it.nom || EX[it.ex].nom;
const PAIN = { v: ['Vert', '0 à 3'], o: ['Orange', '4 à 5'], r: ['Rouge', '6 ou plus'] };
const liveOk = () => S.live && S.live.date === iso();

/* ---------- Navigation ---------- */
const ROUTES = { '': home, suivi, plus, seance };
const route = () => location.hash.replace(/^#\/?/, '');
const go = r => { route() === r ? render() : (location.hash = '#/' + r); };
function render() {
  if (engine) { engine.destroy(); engine = null; }
  stopFigs(); if (sheet.open) sheet.close();
  const r = ROUTES[route()] ? route() : '';
  if (!S.welcomed) return welcome();
  document.body.dataset.screen = r || 'home';
  nav.innerHTML = [['', 'today', "Aujourd'hui"], ['suivi', 'suivi', 'Suivi'], ['plus', 'plus', 'Plus']]
    .map(([h, i, t]) => `<a href="#/${h}" ${r === h ? 'aria-current="page"' : ''}>${I[i]}<span>${t}</span></a>`).join('');
  ROUTES[r](); scrollTo(0, 0);
}
addEventListener('hashchange', render);

/* ---------- Premier lancement ---------- */
function welcome() {
  document.body.dataset.screen = 'welcome'; nav.innerHTML = '';
  app.innerHTML = `<main class="welcome"><div class="field"><div class="stage"></div></div>
    <h1>Avant de commencer</h1>
    <p><b>Appelle le 15 ou le 112</b> si tu as un engourdissement entre les cuisses, aux organes génitaux ou autour de l'anus, du mal à uriner ou à te retenir, ou une faiblesse des jambes qui s'aggrave.</p>
    <p>Si tu as une sciatique des deux côtés, vois un médecin avant la première séance.</p>
    <button class="btn main" data-act="welcomed">C'est compris</button></main>`;
  figs.push(new Figure($('.stage'), 'marche').loop(EX.marche));
}

/* ---------- Aujourd'hui ---------- */
function home() {
  const today = dayIdx(), D = DAYS[day], items = plan(day), r = rec(iso(), day), done = r?.done || [];
  const mins = minutesOf(buildSteps(items, S.rest)), live = liveHere();
  const monday = addDays(new Date(), -today), ys = status(iso(addDays(new Date(), -1)));
  const asks = !!ys && !ys.morning && day === today;
  app.innerHTML = `<main class="home">
    <div class="week" role="group" aria-label="Jours de la semaine">${DAYS.map((x, i) => {
      const dt = addDays(monday, i), st = status(iso(dt));
      return `<button data-act="day" data-i="${i}" aria-pressed="${i === day}" class="${i === today ? 'now' : ''}" aria-label="${x.j}${st ? ', séance faite' : ''}"><span>${x.j[0]}</span><b class="${st ? 'did ' + (st.pain || '') : ''}">${st ? I.check : dt.getDate()}</b></button>`;
    }).join('')}</div>
    ${asks ? `<section class="ask"><h2>Ce matin, ton dos ?</h2><div class="two"><button class="btn" data-act="morning" data-v="ok">Normal</button><button class="btn" data-act="morning" data-v="pire">Plus douloureux</button></div></section>` : ''}
    <h1>${D.t}</h1>
    <p class="sub">${day === today ? "Aujourd'hui" : D.j}, environ ${mins} min</p>
    ${halfToday() && !live && !r?.finished ? `<div class="note"><p>${halfOff ? 'Dose complète rétablie.' : 'Séance réduite de moitié, car la dernière a fait mal.'}</p><button class="link" data-act="half">${halfOff ? 'Réduire' : 'Dose complète'}</button></div>` : ''}
    <section class="field hero ${asks + halfToday() ? 'tight' : ''}"><div class="stage"></div><p class="now-ex"></p>
      <button class="btn main" data-act="start">${r?.finished ? 'Refaire la séance' : live ? 'Reprendre' : 'Commencer'}</button></section>
    ${r?.finished ? `<p class="donebar">${I.check} ${r.pool ? 'Piscine faite' : 'Séance faite'}</p>` : D.pool ? `<button class="btn quiet" data-act="pool">J'ai fait 30 min de piscine à la place</button>` : ''}
    <ul class="list">${items.map((it, i) => `<li class="${done.includes(i) ? 'done' : ''}">
      <button class="row" data-act="ex" data-i="${i}"><span class="thumb" data-ex="${it.ex}"></span><span class="tx"><b>${nameOf(it)}</b><span>${EX[it.ex].opt ? 'Facultatif, ' : ''}${doseText(it, it.dose)}</span></span></button>
      <button class="tick" data-act="tick" data-i="${i}" aria-pressed="${done.includes(i)}" aria-label="${nameOf(it)} fait">${I.check}</button></li>`).join('')}</ul></main>`;
  $$('.thumb').forEach(t => new Figure(t, t.dataset.ex).set(t.dataset.ex === 'marche' ? 0 : 1));
  // La vignette principale fait défiler les exercices du jour.
  const fig = new Figure($('.hero .stage')); figs.push(fig);
  const uniq = items.filter((x, i) => items.findIndex(y => y.ex === x.ex) === i);
  let k = 0;
  const show = () => {
    const x = EX[uniq[k % uniq.length].ex]; fig.use(uniq[k % uniq.length].ex); $('.now-ex').textContent = x.nom;
    fig.loop(x, n => { if (n >= (x.walk ? 4 : 2)) { k++; show(); return true; } });
  };
  show();
}

/* ---------- Fiche d'exercice ---------- */
function openSheet(html) { sheet.innerHTML = html; if (!sheet.open) sheet.showModal(); sheet.scrollTop = 0; }
function exSheet(it) {
  const x = EX[it.ex];
  openSheet(`<div class="field"><button class="round x" data-act="close" aria-label="Fermer">${I.close}</button><div class="stage"></div></div>
    <div class="pad"><h2>${nameOf(it)}</h2><p class="dose">${doseText(it, it.dose)}</p>
    <ol>${x.how.map(h => `<li>${h}</li>`).join('')}</ol>
    <p class="err"><b>À éviter</b>${x.err}</p>
    <details><summary>Pourquoi cet exercice</summary><p>${x.why}</p></details></div>`);
  figs.push(new Figure($('.stage', sheet), it.ex).loop(x));
}
sheet.addEventListener('click', e => { if (e.target === sheet) sheet.close(); });
sheet.addEventListener('close', () => { if (!sheet.open) sheet.innerHTML = ''; });

/* ---------- Séance ---------- */
function startSession() {
  unlockAudio();
  if (!liveHere()) S.live = { date: iso(), d: day, at: 0, ms: 0, phase: S.phase, half: isHalf(), rest: S.rest, pain: null };
  save(); go('seance');
}
function seance() {
  const L = S.live; if (!liveOk()) return location.replace('#/');
  const items = plan(L.d, L.phase, L.half), steps = buildSteps(items, L.rest);
  app.innerHTML = `<main class="play"><header><button class="round" data-act="quit" aria-label="Quitter la séance">${I.close}</button>
      <div class="segs" role="img">${items.map(() => '<i><b></b></i>').join('')}</div>
      <button class="round" data-act="mute" aria-label="Son et voix"></button></header>
    <div class="who"><h1></h1><p class="det"></p></div>
    <div class="stage"></div>
    <div class="count" aria-hidden="true"><p class="big"></p><p class="verb"></p></div>
    <div class="bar"><i></i></div>
    <div class="ctl"></div></main>`;
  const fig = new Figure($('.stage')), M = $('.play'), big = $('.big'), verb = $('.verb'), bar = $('.bar i');
  figs.push(fig); let shown = '';
  const muteIcon = () => { const on = S.sound || S.voice, b = $('[data-act=mute]'); b.innerHTML = on ? I.sound : I.mute; b.setAttribute('aria-pressed', on); };
  muteIcon();
  toggleMute = () => { S.sound = S.voice = !(S.sound || S.voice); if (!S.voice) hush(); save(); muteIcon(); };
  const use = id => { if (shown !== id) { fig.stop(); fig.use(id); shown = id; } };

  engine = new Engine({
    items, steps, at: L.at, ms: L.ms,
    onStep(s) {
      const e = this, it = items[s.i], x = EX[it.ex];
      L.at = e.at; L.ms = e.ms; save();
      M.dataset.k = s.k; M.classList.toggle('paused', !e.running && s.k !== 'intro');
      const done = rec(L.date, L.d)?.done || [];
      $$('.segs i').forEach((el, i) => {
        el.className = i < s.i ? (done.includes(i) ? 'ok' : 'skip') : '';
        const first = steps.findIndex(q => q.i === i), n = steps.filter(q => q.i === i).length;
        el.firstChild.style.width = i === s.i ? 100 * (e.at - first) / n + '%' : '';
      });
      $('.segs').setAttribute('aria-label', `Exercice ${s.i + 1} sur ${items.length}`);
      $('.who h1').textContent = s.k === 'rest' ? 'Repos' : s.k === 'switch' ? 'Change de côté' : nameOf(it);
      const nx = steps[e.at + 1];
      $('.det').textContent = s.k === 'intro' ? doseText(it, it.dose)
        : s.k === 'rest' ? `Ensuite, série ${nx.set} sur ${nx.sets}`
        : s.k === 'switch' ? nameOf(it)
        : [s.sets > 1 ? `Série ${s.set} sur ${s.sets}` : '', s.label || ''].filter(Boolean).join(', ') || (s.k === 'reps' ? x.tip : '');
      use(s.ex || (s.k === 'rest' && nx.ex) || it.ex);
      if (s.k === 'intro') { fig.loop(x); big.textContent = big.dataset.v = ''; verb.textContent = x.tip; }
      else fig.stop();
      if (s.k === 'rest' || s.k === 'switch') fig.set(0, nx.side || 0);
      $('.ctl').innerHTML = s.k === 'intro'
        ? `<button class="btn main" data-act="e-next">C'est parti</button><div class="mini"><button class="link" data-act="how">Comment faire</button><button class="link" data-act="e-skip">Passer</button></div>`
        : `<div class="trio"><button class="round lg" data-act="e-prev" aria-label="Recommencer">${I.prev}</button>
           <button class="round xl" data-act="e-toggle" aria-label="${e.running ? 'Pause' : 'Reprendre'}">${e.running ? I.pause : I.play}</button>
           <button class="round lg" data-act="e-next" aria-label="Terminer et continuer">${I.next}</button></div>
           <div class="mini">${s.k === 'rest' ? '<button class="link" data-act="e-add" data-s="15">+ 15 s</button>' : x.walk ? '<button class="link" data-act="e-add" data-s="60">+ 1 min</button>' : '<button class="link" data-act="how">Comment faire</button>'}
           <button class="link" data-act="hurt">J'ai mal</button></div>`;
    },
    onTick(v) {
      const s = this.step, x = EX[items[s.i].ex];
      bar.style.transform = `scaleX(${v.frac || 0})`;
      if (s.k === 'intro') return;
      let b, t;
      if (v.lead) { b = v.lead; t = 'En place'; fig.set(0, v.side); }
      else if (s.k === 'reps') {
        fig.set(v.pos, v.side);
        const n = s.alt ? s.n / 2 : s.n, k = Math.min(n, (s.alt ? Math.floor(v.rep / 2) : v.rep) + 1);
        b = `${k}<small>/${n}</small>`;
        t = v.part === 'hold' ? (s.h > 1 ? `Tiens ${v.hold}` : 'Tiens') : v.part === 'up' ? x.verbs[0] : v.part === 'down' ? x.verbs[1]
          : v.rep + 1 >= s.n ? 'Bien' : s.alt ? 'Autre côté' : 'Encore';
      } else {
        const m = Math.floor(v.left / 60);
        b = m ? `${m}:${String(v.left % 60).padStart(2, '0')}` : v.left;
        t = s.k === 'time' ? x.tip : s.k === 'switch' ? 'Installe-toi' : 'Respire';
        if (s.k === 'time') fig.set(x.walk ? v.u / 1.15 : .5 - .5 * Math.cos(v.u * 1.3));
      }
      if (big.dataset.v !== String(b)) { big.innerHTML = b; big.dataset.v = b; }
      if (verb.textContent !== t) verb.textContent = t;
    },
    onDone(i) { const r = ensure(L.date, L.d); if (!r.done.includes(i)) r.done.push(i); save(); },
    onEnd() { L.ms = this.ms; finish(L.d, { ms: L.ms, pain: L.pain, date: L.date }); },
  });
  engine.start();
}
function hurtSheet() {
  if (engine.running) engine.pause();
  openSheet(`<div class="pad"><h2>Quelle douleur ?</h2><p>Si elle descend plus bas dans la jambe ou si des fourmillements s'étendent, arrête l'exercice, quel que soit le chiffre.</p>
    <div class="pains"><button class="pain v" data-act="pain" data-v="v"><b>0 à 3</b><span>Je continue</span></button>
    <button class="pain o" data-act="pain" data-v="o"><b>4 à 5</b><span>Je continue, sans augmenter la dose</span></button>
    <button class="pain r" data-act="pain" data-v="r"><b>6 ou plus</b><span>J'arrête cet exercice</span></button></div>
    <button class="btn quiet" data-act="stopall">Arrêter la séance</button>
    <p class="fine">Engourdissement entre les cuisses, difficulté à uriner ou faiblesse des jambes qui s'aggrave : <a href="tel:15">appelle le 15</a>.</p></div>`);
}

/* ---------- Fin de séance ---------- */
function finish(d, opt = {}) {
  if (engine) { engine.destroy(); engine = null; }
  stopFigs(); if (sheet.open) sheet.close();
  const date = opt.date || iso(), done = rec(date, d)?.done || [];
  saveEnd = pain => {
    const r = ensure(date, d);
    r.finished = true; r.pain = pain; r.ms = (r.ms || 0) + (opt.ms || 0);
    if (opt.pool) r.pool = true;
    S.phaseSince ??= date; S.live = null; save(); go('');
  };
  const min = Math.round((opt.ms || 0) / 6e4), n = done.length;
  document.body.dataset.screen = 'end';
  app.innerHTML = `<main class="end"><div class="field"><div class="stage"></div></div>
    <h1>${opt.pool ? 'Piscine' : 'Séance terminée'}</h1>
    <p class="sub">${opt.pool ? '30 min' : `${n} exercice${n > 1 ? 's' : ''} sur ${DAYS[d].items.length}${min ? `, ${min} min` : ''}`}</p>
    <h2>Ta plus forte douleur pendant la séance ?</h2>
    <div class="pains">${Object.entries(PAIN).map(([k, [a, b]]) => `<button class="pain ${k} ${opt.pain === k ? 'pre' : ''}" data-act="rate" data-v="${k}"><b>${b}</b><span>${a}${opt.pain === k ? ', noté pendant la séance' : ''}</span></button>`).join('')}</div>
    <button class="btn quiet" data-act="cancel-end">Revenir sans terminer</button></main>`;
  figs.push(new Figure($('.stage'), 'assis').loop(EX.assis)); scrollTo(0, 0);
}

/* ---------- Suivi ---------- */
function suivi() {
  const now = new Date(), m = new Date(now.getFullYear(), now.getMonth() + month, 1), len = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
  const cells = Array(dayIdx(m)).fill('<span></span>');
  for (let i = 1; i <= len; i++) {
    const d = iso(new Date(m.getFullYear(), m.getMonth(), i)), st = status(d);
    cells.push(`<span class="${st ? 'did ' + (st.pain || '') : ''} ${d === iso() ? 'now' : ''}"${st ? ` role="img" aria-label="${i}, séance faite, douleur ${PAIN[st.pain]?.[0].toLowerCase()}"` : ''}>${i}</span>`);
  }
  const inMonth = finishedDates().filter(d => d.startsWith(iso(m).slice(0, 7)));
  const min = Math.round(inMonth.flatMap(d => Object.values(S.log[d].s)).reduce((x, r) => x + (r.finished ? (r.ms || 0) + (r.pool ? 18e5 : 0) : 0), 0) / 6e4);
  const pp = phaseProgress(), P = PHASES[S.phase], label = m.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
  app.innerHTML = `<main><h1>Suivi</h1>
    <section class="card phase"><h2>${P.n}</h2><p>${P.d}</p>
      ${S.phase < 2 ? `<div class="meter" role="img" aria-label="${pp.days} jours au vert sur 14"><i style="width:${pp.days / 14 * 100}%"></i></div>
      <p class="mt"><b>${pp.days} sur 14</b> jours au vert${pp.days >= 14 && !pp.ready ? `. Encore ${8 - pp.n} séance${8 - pp.n > 1 ? 's' : ''} avant la suite.` : ''}</p>
      ${pp.ready ? `<button class="btn main" data-act="phase" data-i="${S.phase + 1}">Passer en phase ${S.phase + 2}</button>` : ''}` : ''}
      <button class="link" data-act="phases">Changer de phase</button></section>
    <section class="card"><div class="mhead"><button class="round" data-act="month" data-n="-1" aria-label="Mois précédent">${ico('M15 5l-7 7 7 7')}</button><h2>${label[0].toUpperCase() + label.slice(1)}</h2><button class="round" data-act="month" data-n="1" ${month >= 0 ? 'disabled' : ''} aria-label="Mois suivant">${ico('M9 5l7 7-7 7')}</button></div>
      <div class="cal">${['L', 'M', 'M', 'J', 'V', 'S', 'D'].map(x => `<em>${x}</em>`).join('')}${cells.join('')}</div>
      <div class="key"><span class="v">Vert, 0 à 3</span><span class="o">Orange, 4 à 5</span><span class="r">Rouge, 6 ou plus</span></div>
      <p class="tot">${inMonth.length ? `<b>${inMonth.length}</b> jour${inMonth.length > 1 ? 's' : ''} d'entraînement${min ? `, <b>${min >= 60 ? Math.floor(min / 60) + ' h ' + String(min % 60).padStart(2, '0') : min + ' min'}</b> au total` : ''}` : month ? 'Aucune séance ce mois-là.' : 'Ta première séance terminée apparaîtra ici.'}</p></section></main>`;
}

/* ---------- Plus ---------- */
function plus() {
  const sw = (k, t) => `<label class="set"><span>${t}</span><input type="checkbox" role="switch" data-set="${k}" ${S[k] ? 'checked' : ''}></label>`;
  app.innerHTML = `<main><h1>Plus</h1>
    <section class="card sets"><h2>Réglages</h2>${sw('sound', 'Bips')}${sw('voice', 'Voix')}${navigator.vibrate ? sw('vibrate', 'Vibrations') : ''}
      <div class="set"><span>Repos entre séries</span><div class="seg" role="group" aria-label="Durée du repos">${[20, 30, 45].map(n => `<button data-act="rest" data-v="${n}" aria-pressed="${S.rest === n}">${n} s</button>`).join('')}</div></div></section>
    <section class="infos">${INFOS.map(([t, h, c]) => `<details class="${c || ''}"><summary>${t}</summary><div>${h}</div></details>`).join('')}</section></main>`;
}

/* ---------- Actions ---------- */
const redraw = y => { stopFigs(); home(); scrollTo(0, y); };
const ACT = {
  welcomed() { S.welcomed = true; save(); navigator.storage?.persist?.(); render(); },
  day(b) { day = +b.dataset.i; redraw(scrollY); },
  half() { halfOff = !halfOff; S.live = null; save(); redraw(scrollY); },
  morning(b) { S.log[iso(addDays(new Date(), -1))].morning = b.dataset.v; save(); redraw(0); },
  start: startSession,
  pool() { finish(day, { pool: true }); },
  ex(b) { exSheet(plan(day)[+b.dataset.i]); },
  tick(b) {
    const i = +b.dataset.i, r = ensure(iso(), day), k = r.done.indexOf(i);
    k < 0 ? r.done.push(i) : r.done.splice(k, 1); save();
    b.setAttribute('aria-pressed', k < 0); b.closest('li').classList.toggle('done', k < 0);
    if (k < 0 && !r.finished && DAYS[day].items.every((it, j) => EX[it.ex].opt || r.done.includes(j))) finish(day);
  },
  close() { sheet.close(); },
  quit() { S.live.ms = engine.ms; if (engine.at === 0) S.live = null; save(); go(''); },
  mute() { toggleMute(); },
  how() { if (engine.running) engine.pause(); exSheet(engine.items[engine.step.i]); },
  hurt: hurtSheet,
  pain(b) {
    S.live.pain = worst(S.live.pain, b.dataset.v); save(); sheet.close();
    b.dataset.v === 'r' ? engine.skipExercise() : engine.play();
  },
  stopall() { finish(S.live.d, { ms: engine.ms, pain: S.live.pain, date: S.live.date }); },
  'e-next'() { unlockAudio(); engine.next(); }, 'e-prev'() { engine.prev(); }, 'e-toggle'() { unlockAudio(); engine.toggle(); },
  'e-skip'() { engine.skipExercise(); }, 'e-add'(b) { engine.add(+b.dataset.s); },
  rate(b) { saveEnd(b.dataset.v); },
  'cancel-end'() { go(''); },
  month(b) { month = Math.min(0, month + +b.dataset.n); suivi(); },
  phases() {
    openSheet(`<div class="pad"><h2>Changer de phase</h2><div class="pains">${PHASES.map((p, i) => `<button class="opt" data-act="phase" data-i="${i}" aria-pressed="${i === S.phase}"><b>${p.n}</b><span>${p.s}. ${p.d}</span></button>`).join('')}</div>
      <p class="fine">Passe à la suivante après deux semaines au vert, sans réaction le lendemain matin.</p></div>`);
  },
  phase(b) { const i = +b.dataset.i; if (i !== S.phase) { S.phase = i; S.phaseSince = iso(); S.live = null; save(); } if (sheet.open) sheet.close(); suivi(); },
  rest(b) { S.rest = +b.dataset.v; save(); $$('[data-act=rest]').forEach(x => x.setAttribute('aria-pressed', x === b)); },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b) ACT[b.dataset.act]?.(b); });
document.addEventListener('change', e => { const k = e.target.dataset.set; if (k) { S[k] = e.target.checked; save(); if (k === 'sound' && S.sound) { unlockAudio(); beep(); } } });
// Nouveau jour pendant que l'app dormait : on revient sur aujourd'hui.
let seen = iso();
document.addEventListener('visibilitychange', () => { if (!document.hidden && iso() !== seen && !engine) { seen = iso(); day = dayIdx(); halfOff = false; render(); } });

if (liveOk()) day = S.live.d;
render();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
