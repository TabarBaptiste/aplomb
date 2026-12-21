// Programme : doses par phase [phase 1, phase 2, phase 3], repris de « Programme dos et jambes.html ».
// r = répétitions par série, h = tenue (s), up/down = durée du mouvement (s).
// side : 'alt' = un côté puis l'autre à chaque répétition ; 'bloc' = toute la série d'un côté, puis l'autre.
const pyr = [5, 3, 1];

export const EX = {
  marche: {
    nom: 'Marche', walk: true, up: 1, down: 1, tip: 'Allure où tu peux parler',
    how: ['Marche à une allure où tu peux parler sans être essoufflé.', 'Pose le talon, déroule le pied, garde les épaules relâchées.', "Dehors si possible. Sinon, fais des allers-retours dans l'appartement."],
    err: 'Trottiner ou courir sur sol dur. Les chocs répétés chargent les disques.',
    why: "Un essai publié dans The Lancet en 2024 (701 adultes remis d'une lombalgie) a testé un programme de marche progressif : 208 jours sans récidive en médiane, contre 112 pour le groupe témoin.",
  },
  chat: {
    nom: 'Chat-vache', up: 3, down: 3, verbs: ['Arrondis le dos', 'Creuse le dos'], unit: 'allers-retours', tip: 'Lent, sans forcer',
    dose: [{ r: [6] }, { r: [8] }, { r: [10] }],
    how: ['À quatre pattes, mains sous les épaules, genoux sous les hanches.', 'Creuse le dos doucement, puis arrondis-le. Compte 3 secondes dans chaque sens.', "Reste dans l'amplitude confortable. Ne force pas en fin de course."],
    err: "Le faire dans l'heure qui suit le réveil, quand les disques supportent mal la flexion.",
    why: "Échauffement du dos par un mouvement doux, repris dans plusieurs fiches de kinésithérapie. Aucune étude trouvée ne montre d'effet sur l'hydratation des disques.",
  },
  pont: {
    nom: 'Pont fessier', up: 2, down: 2, verbs: ['Monte le bassin', 'Redescends'], tip: 'Serre les fessiers, ne cambre pas',
    dose: [{ r: [8], h: 3 }, { r: [10, 10], h: 5 }, { r: [10, 10], h: 8, extra: { r: [6, 6], ex: 'pont1', label: 'Sur une jambe' } }],
    how: ['Sur le dos, genoux pliés, pieds à plat écartés de la largeur du bassin, bras le long du corps.', "Serre les fessiers et monte le bassin jusqu'à l'alignement épaules, hanches, genoux.", 'Tiens en respirant, puis redescends lentement, bassin d\'un bloc.'],
    err: "Cambrer en haut. L'effort se sent dans les fessiers, pas dans le bas du dos.",
    why: 'Renforce fessiers et ischio-jambiers avec le dos posé au sol. La faiblesse des muscles de la hanche est fréquente en cas de lombalgie.',
  },
  deadbug: {
    nom: 'Dead bug', side: 'alt', up: 2, down: 2, verbs: ['Étends', 'Reviens'], tip: 'Le bas du dos ne bouge pas',
    dose: [{ r: [4], h: 2 }, { r: [6, 6], h: 3 }, { r: [8, 8], h: 5 }],
    how: ['Sur le dos, bras tendus vers le plafond, hanches et genoux à 90°, tibias parallèles au sol.', 'Contracte légèrement les abdominaux. Garde la courbe naturelle du bas du dos : une main doit pouvoir passer dessous.', 'Étends lentement un bras derrière la tête et la jambe opposée, sans les poser.', 'Reviens au départ, puis change de côté.'],
    err: "Laisser le bas du dos se cambrer ou se décoller quand le bras et la jambe s'éloignent. Réduis l'amplitude.",
    why: 'Travail des abdominaux sans charge sur les disques. Une étude de mesure musculaire sur 12 personnes sans douleur montre que cet exercice sollicite surtout les abdominaux.',
  },
  birddog: {
    nom: 'Bird-dog', side: 'alt', up: 2, down: 2, verbs: ['Étends', 'Reviens'], tip: 'Hanches de niveau, dos plat',
    dose: [{ r: [3], h: 5 }, { r: [5, 5], h: 8 }, { r: pyr, h: 10 }],
    how: ['À quatre pattes, mains sous les épaules, genoux sous les hanches, dos neutre.', "Contracte légèrement le ventre. Étends un bras devant et la jambe opposée derrière, jusqu'à l'horizontale.", 'Tiens, hanches de niveau, sans cambrer ni pivoter.', 'Reviens, puis change de côté.'],
    err: "Lever la jambe au-dessus de l'horizontale. Le bas du dos se cambre.",
    why: "Un des trois exercices de McGill. Harvard Health propose une tenue de 10 secondes et une pyramide de 5, puis 3, puis 1 répétition. L'ACE indique 8 à 10 secondes par côté.",
  },
  lateral: {
    nom: 'Planche latérale', side: 'bloc', up: 2, down: 2, verbs: ['Monte les hanches', 'Redescends'], tip: 'Sur les genoux, corps en ligne droite',
    dose: [{ r: [3], h: 5 }, { r: [4, 4], h: 8 }, { r: pyr, h: 10 }],
    how: ["Allongé sur le côté, avant-bras au sol, coude sous l'épaule, genoux pliés à 90°. Main libre sur la hanche.", 'Monte les hanches pour former une ligne droite de la tête aux genoux.', 'Tiens, puis redescends lentement.'],
    err: "Laisser les hanches partir vers l'avant ou vers l'arrière. Passe aux jambes tendues seulement quand la phase 3 se fait sans douleur.",
    why: 'Un des trois exercices de McGill, décrit par Harvard Health.',
  },
  assis: {
    nom: 'Assis-debout', up: 2, down: 2, verbs: ['Lève-toi', 'Assieds-toi'], tip: 'Pousse dans les talons',
    dose: [{ r: [8] }, { r: [10, 10] }, { r: [12, 12], down: 4 }],
    how: ["Assieds-toi au bord d'une chaise stable, cuisses à l'horizontale ou plus haut. Ajoute un coussin si besoin. Pieds écartés de la largeur du bassin.", 'Penche légèrement le buste depuis les hanches, dos droit.', 'Pousse dans les talons pour te lever. Serre les fessiers en haut, sans cambrer.', "Redescends lentement jusqu'à toucher la chaise."],
    err: "Laisser les genoux rentrer vers l'intérieur ou te laisser tomber sur la chaise.",
    why: "Force des cuisses et des fessiers dans un geste de la vie courante : se lever d'un siège.",
  },
  mollets: {
    nom: 'Montées sur les pointes', up: 2, down: 3, h: 1, verbs: ['Monte', 'Redescends'], tip: 'Une main sur le mur',
    dose: [{ r: [10] }, { r: [12, 12] }, { r: [15, 15], h: 2 }],
    how: ['Debout face à un mur, une main appuyée, pieds écartés de la largeur du bassin.', 'Monte sur la pointe des pieds en 2 secondes. Tiens 1 à 2 secondes.', 'Redescends en 3 secondes.'],
    err: 'Rebondir ou te pencher en avant.',
    why: 'Entretient la force des mollets, qui peut baisser en cas de sciatique.',
  },
  abd: {
    nom: 'Jambe levée de côté', side: 'bloc', up: 2, down: 2, verbs: ['Lève la jambe', 'Redescends'], tip: 'Le bassin ne bascule pas',
    dose: [{ r: [8] }, { r: [10, 10] }, { r: [12, 12], h: 2 }],
    how: ['Allongé sur le côté, tête sur le bras, hanche sur hanche, jambes tendues. Plie la jambe du dessous si tu manques de stabilité.', "Pointe du pied vers l'avant.", 'Lève la jambe du dessus de 30 à 40° sans faire tourner le bassin, puis redescends lentement.', 'Termine la série, puis change de côté.'],
    err: "Laisser le bassin basculer vers l'arrière. Dans ce cas, lève moins haut.",
    why: 'Cible les fessiers latéraux. Leur faiblesse est un constat fréquent chez les personnes qui ont une lombalgie.',
  },
  slider: {
    nom: 'Glissement du nerf', side: 'bloc', perSide: 'jambe', up: 2, down: 2, verbs: ['Tends, lève la tête', 'Plie, baisse la tête'], tip: 'Tension légère, jamais forte',
    dose: [{ r: [8] }, { r: [10, 10] }, { r: [15, 15] }],
    how: ["Assis au bord d'une chaise, dos droit. Commence par la jambe la moins douloureuse.", 'Départ : pied au sol, menton vers la poitrine.', "Tends le genou, pointe le pied vers l'avant et lève la tête en même temps.", "Reviens genou plié, tête baissée. Puis fais l'autre jambe."],
    err: 'Chercher la tension forte. Si des fourmillements ou un engourdissement apparaissent, ou si la douleur descend plus bas dans la jambe, arrête.',
    why: 'Une méta-analyse de 20 essais (877 patients, 2023) trouve moins de douleur et de handicap en cas de radiculopathie lombaire. La qualité des essais est faible : 65 % présentent un risque de biais élevé.',
  },
  barre: {
    nom: 'Suspension à la barre', opt: true, up: 2, down: 2, tip: 'Épaules relâchées, sans balancer',
    dose: [{ t: [15, 15] }, { t: [20, 20, 20] }, { t: [30, 30, 30] }],
    how: ["Prise à la largeur des épaules. Monte avec un tabouret, pieds en l'air. Plie les genoux si tes pieds touchent le sol.", 'Respire calmement, sans te balancer.', 'Redescends avec le tabouret, sans sauter.'],
    err: "Insister si l'épaule, la main ou les jambes réagissent. Arrête dans ce cas.",
    why: "Facultatif. L'effet de la suspension simple sur le disque n'est pas démontré : les revues portent sur la décompression motorisée et concluent à des preuves limitées. Garde-la si elle te soulage.",
  },
};

const w = (min, nom, allure) => ({ ex: 'marche', nom, min: Array.isArray(min) ? min : [min, min, min], allure });
const e = ex => ({ ex });
const FORCE = [w(3, 'Échauffement', 'allure lente'), e('chat'), e('pont'), e('deadbug'), e('birddog'), e('lateral'), e('assis'), e('mollets'), e('abd'), e('slider'), w(1, 'Retour au calme', 'très lente')];
const NERF = [w([10, 15, 15], 'Marche', 'allure confortable'), e('chat'), e('slider'), e('deadbug'), e('birddog'), e('lateral')];

export const DAYS = [
  { j: 'Lundi', t: 'Force dos et jambes', items: FORCE },
  { j: 'Mardi', t: 'Marche et nerf sciatique', items: NERF, pool: true },
  { j: 'Mercredi', t: 'Force dos et jambes', items: FORCE },
  { j: 'Jeudi', t: 'Force dos et jambes', items: FORCE },
  { j: 'Vendredi', t: 'Marche et nerf sciatique', items: NERF, pool: true },
  { j: 'Samedi', t: 'Longue marche', items: [w([15, 25, 30], 'Longue marche', 'terrain plat si possible'), e('chat'), e('slider')] },
  { j: 'Dimanche', t: 'Séance douce', light: true, items: [w(5, 'Échauffement', 'allure lente'), e('chat'), e('pont'), e('deadbug'), e('birddog'), e('lateral'), e('slider'), e('barre'), w(9, 'Retour au calme', 'allure lente')] },
];

export const PHASES = [
  { n: 'Phase 1', s: 'Semaines 1 et 2', d: 'Une série par exercice. Le but : habituer le dos et les jambes sans réaction le lendemain.' },
  { n: 'Phase 2', s: 'Semaines 3 à 6', d: 'Deux séries par exercice.' },
  { n: 'Phase 3', s: 'Semaine 7 et après', d: 'Tenues plus longues et variantes.' },
];

// Dose réelle d'un exercice : phase, séance douce (toujours phase 1), séance réduite de moitié.
export function doseOf(item, phase, light, half) {
  const x = EX[item.ex], p = light ? 0 : phase, cut = n => (half ? Math.ceil(n / 2) : n);
  if (x.walk) return { t: [Math.round(item.min[p] * 60 / (half ? 2 : 1))] };
  const d = x.dose[p], base = { h: d.h ?? x.h ?? 0, up: x.up, down: d.down ?? x.down, slow: !!d.down };
  if (d.t) return { ...base, t: d.t.map(cut) };
  return { ...base, r: d.r.map(cut), extra: d.extra && { ...d.extra, r: d.extra.r.map(cut) } };
}

const mmss = s => (s % 60 ? (s > 60 ? Math.floor(s / 60) + ' min ' + (s % 60) + ' s' : s + ' s') : s / 60 + ' min');
export function doseText(item, d) {
  const x = EX[item.ex];
  if (x.walk) return `${mmss(d.t[0])}, ${item.allure}`;
  if (d.t) return `${d.t.length} × ${d.t[0]} s`;
  const same = d.r.every(n => n === d.r[0]);
  let s = same ? (d.r.length > 1 ? `${d.r.length} × ${d.r[0]}` : `${d.r[0]}${x.unit ? ' ' + x.unit : ' fois'}`) : d.r.join(', puis ');
  if (x.side) s += ` par ${x.perSide || 'côté'}`;
  if (d.h > 1) s += `, tenue ${d.h} s`;
  if (d.slow) s += `, descente en ${d.down} s`;
  if (d.extra) s += `, puis ${d.extra.r.length} × ${d.extra.r[0]} sur une jambe`;
  return s;
}

// Déroulé d'une séance, étape par étape.
export function buildSteps(items, rest) {
  const steps = [];
  items.forEach((it, i) => {
    const x = EX[it.ex], d = it.dose;
    steps.push({ k: 'intro', i });
    if (d.t) {
      d.t.forEach((sec, s) => { if (s) steps.push({ k: 'rest', i, sec: rest }); steps.push({ k: 'time', i, sec, lead: x.walk ? 0 : 5, set: s + 1, sets: d.t.length }); });
      return;
    }
    const all = [...d.r.map(r => ({ r, h: d.h })), ...(d.extra ? d.extra.r.map((r, k) => ({ r, h: 0, ex: d.extra.ex, label: d.extra.label, side: k % 2 })) : [])];
    all.forEach((st, s) => {
      // Côté par côté, un côté récupère pendant que l'autre travaille : pas de repos en plus.
      if (s) steps.push(x.side === 'bloc' ? { k: 'switch', i, sec: 8 } : { k: 'rest', i, sec: rest });
      const b = { k: 'reps', i, h: st.h, up: d.up, down: d.down, gap: .6, lead: 4, set: s + 1, sets: all.length, ex: st.ex || it.ex, label: st.label };
      if (x.side === 'alt') steps.push({ ...b, n: st.r * 2, alt: true });
      else if (x.side === 'bloc') { steps.push({ ...b, n: st.r, side: 0 }, { k: 'switch', i, sec: 8 }, { ...b, n: st.r, side: 1 }); }
      else steps.push({ ...b, n: st.r, side: st.side || 0, one: !!st.ex });
    });
  });
  return steps;
}
export const cycleOf = s => s.up + s.h + s.down + s.gap;
export const stepSec = s => s.k === 'intro' ? 12 : s.k === 'reps' ? s.lead + s.n * cycleOf(s) : s.sec + (s.lead || 0);
export const minutesOf = steps => Math.max(1, Math.round(steps.reduce((a, s) => a + stepSec(s), 0) / 60));
