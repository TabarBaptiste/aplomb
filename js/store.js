// Tout reste sur le téléphone (localStorage).
const KEY = 'dos-jambes-v1';
const DEF = { welcomed: false, phase: 0, phaseSince: null, rest: 20, sound: true, voice: true, vibrate: true, log: {}, live: null };
export let S = load();
function load() { try { return { ...DEF, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return { ...DEF }; } }
export function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* navigation privée */ } }

export const iso = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const addDays = (d, n) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); return x; };
export const dayIdx = (d = new Date()) => (d.getDay() + 6) % 7;
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };

// log[date] = { morning, s: { [jour 0-6]: { done:[], finished, pain:'v'|'o'|'r', ms, pool } } }
export const rec = (date, d) => S.log[date]?.s?.[d];
export function ensure(date, d) {
  const L = (S.log[date] ??= { s: {} }); L.s ??= {};
  return (L.s[d] ??= { done: [], finished: false });
}
const RANK = { v: 0, o: 1, r: 2 };
export const worst = (a, b) => ((RANK[b] ?? -1) > (RANK[a] ?? -1) ? b : a);
export function status(date) { // null si aucune séance terminée ce jour-là
  const f = Object.values(S.log[date]?.s || {}).filter(x => x.finished);
  if (!f.length) return null;
  return { pain: f.reduce((a, x) => worst(a, x.pain), undefined), morning: S.log[date].morning, n: f.length };
}
export const finishedDates = () => Object.keys(S.log).filter(d => status(d)).sort();
const bad = s => s.pain === 'r' || s.morning === 'pire';
const green = s => s.pain === 'v' && s.morning !== 'pire';

// La séance qui suit une séance rouge est réduite de moitié.
export function halfToday() {
  const prev = finishedDates().filter(d => d < iso()).pop();
  return !!prev && bad(status(prev));
}
// Deux semaines au vert dans la phase en cours : on peut passer à la suivante.
export function phaseProgress() {
  let start = null, n = 0;
  for (const d of finishedDates()) {
    if (S.phaseSince && d < S.phaseSince) continue;
    if (green(status(d))) { start ??= d; n++; } else { start = null; n = 0; }
  }
  const days = start ? Math.round((parse(iso()) - parse(start)) / 864e5) + 1 : 0;
  return { days: Math.min(days, 14), n, ready: days >= 14 && n >= 8 && S.phase < 2 };
}
