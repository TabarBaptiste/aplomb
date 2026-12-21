const ul = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const a = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
export const INFOS = [
  ['Urgence médicale', `<p>Appelle le <a href="tel:15">15</a> ou le <a href="tel:112">112</a>, ou va aux urgences sans attendre, si tu as :</p>${ul(["un engourdissement ou des fourmillements entre les cuisses, aux organes génitaux ou autour de l'anus", 'une difficulté nouvelle à uriner ou à retenir urines ou selles', "une faiblesse des jambes qui s'aggrave"])}<p>Une sciatique des deux côtés doit être examinée par un médecin. Si ce n'est pas déjà fait, consulte avant de commencer.</p>`, 'alert'],
  ['Doser la douleur', ul(['<b>Vert, 0 à 3 sur 10.</b> Continue.', '<b>Orange, 4 à 5.</b> Garde la même dose.', "<b>Rouge, 6 ou plus.</b> Arrête l'exercice.", "Une douleur qui n'est pas revenue à la normale après 24 heures compte comme rouge."])],
  ['Passer à la phase suivante', "<p>Passe à la suite après deux semaines où chaque séance est restée au vert et où la douleur du lendemain matin n'a pas dépassé ton niveau habituel.</p><p>Si une séance finit au rouge, reste dans la phase actuelle. L'app réduit la séance suivante de moitié.</p>"],
  ['Gestes à éviter', ul(['Crunchs et sit-ups.', 'Toucher les orteils ou se pencher en avant, surtout le matin.', 'Rotations du tronc avec charge, double levée de jambes allongé.', 'Sauts et course sur sol dur.', "Étirements brusques ou forcés de l'arrière de la cuisse.", 'Brasse en piscine. Nage le crawl ou le dos crawlé.'])],
  ['Au quotidien', ul(['Fais une pause toutes les 30 minutes au bureau.', 'Dors avec un oreiller entre les genoux.', "Entraîne-toi le soir, pas au réveil."])],
  ['Changements par rapport à ton ancien programme', ul(["<b>Tout se fait le soir.</b> Un essai de 1998 (85 personnes) a étudié la réduction de la lombalgie chronique en limitant la flexion du dos le matin.", "<b>Genoux-poitrine retiré.</b> La flexion peut aggraver un dos qui supporte mal l'inclinaison vers l'avant. Si ça te soulage, un kinésithérapeute peut le confirmer.", "<b>Suspension à la barre facultative.</b> Seuls des avis d'experts soutiennent la suspension simple.", '<b>Montée de genoux suspendue retirée.</b> Aucune source trouvée ne la recommande pour ton cas.', '<b>Piscine.</b> Elle peut remplacer la séance du mardi et du vendredi.'])],
  ['Limites', ul(["Aucun exercice n'est démontré meilleur qu'un autre. La revue Cochrane de 2021 trouve un bénéfice modeste sur la douleur.", "Les doses viennent des protocoles de Harvard Health et de l'ACE et des essais cités. Aucun essai n'a testé ce programme tel quel.", 'Le programme ne tient compte ni de ton imagerie ni de tes symptômes précis.', 'Une séance chez un kinésithérapeute, idéalement formé à la méthode McKenzie, vaut le coup : il teste le mouvement qui soulage ta jambe.'])],
  ['Sources', ul([
    a('https://www.health.harvard.edu/pain/three-moves-for-better-spine-health', 'Harvard Health : trois exercices pour la colonne (McGill)'),
    a('https://www.acefitness.org/resources/pros/expert-articles/7077/low-back-exercises-stuart-mcgill-s-big-three/?topicScope=search', 'ACE : les trois exercices de McGill'),
    a('https://www.nice.org.uk/guidance/ng59/chapter/Recommendations', 'NICE NG59 : lombalgie et sciatique'),
    a('https://pubmed.ncbi.nlm.nih.gov/34580864/', 'Cochrane 2021 : exercice et lombalgie chronique'),
    a('https://pubmed.ncbi.nlm.nih.gov/38908392/', 'The Lancet 2024 : essai WalkBack sur la marche'),
    a('https://mdpi.com/2075-1729/13/12/2255', 'Méta-analyse 2023 : mobilisation neurale'),
    a('https://www.southtees.nhs.uk/?p=31664', 'NHS South Tees : glissement du nerf sciatique'),
    a('https://pubmed.ncbi.nlm.nih.gov/15564907/', 'Long 2004 : direction préférentielle'),
    a('https://pubmed.ncbi.nlm.nih.gov/9854759/', 'Snook 1998 : flexion lombaire le matin'),
    a('https://www.stgeorges.nhs.uk/wp-content/uploads/2025/01/PHY_EGMI_LP.pdf', "NHS St George's : règle des feux"),
    a('https://bjgp.org/content/75/757/381', 'BJGP 2025 : syndrome de la queue de cheval'),
    a('https://pubmed.ncbi.nlm.nih.gov/11689975/', 'Étude musculaire du dead bug et du quadrupède'),
    a('https://pmc.ncbi.nlm.nih.gov/articles/PMC10529521/', 'Fessiers latéraux et lombalgie')])],
];
