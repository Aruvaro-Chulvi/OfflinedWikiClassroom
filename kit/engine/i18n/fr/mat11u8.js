/* WikiAula — textes de gen/mat11u8.js (Mathématiques, 1re · unité 8 : fonctions), en français de France.
   Créé par le G de 2de (2026-11-25) avec les seules clés de m11.fu.dominio, que citent les leçons de 2de.
   Complété par le G de 1re (2026-12-10) : toutes les clés de es/mat11u8.js (consignes à l’infinitif, comme au lycée).
   Typographie : même enveloppement que i18n/fr/mat10.js (espaces fines, insécables, 1 000, « × »). */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m11 = G.m11 || {};
const T = {
  // ── Ajouté par le G de 1re (2026-12-10) : ensemble de définition, ensemble des images f(D_f), parité, composée g ∘ f,
  // fonction réciproque f⁻¹, translations, étirements et compressions ; intervalles ]a ; b[ et ℝ \ {a} par S.m11.nota.
  fu_hint: "Écrire l’expression en x, par exemple 3x^2 − 2x + 1, (x − 4)/2, ln(x + 1) ou e^(x − 2).",
  fd_t: {
    s0: (fr, a, b, lo, hi, ok) => `La racine carrée exige ${fr} ≥ 0. Valeurs remarquables: ${a} (annule le numérateur: la fraction y vaut 0, la valeur est incluse) et ${b} (annule le dénominateur: valeur interdite, jamais incluse). Tableau de signes: le quotient est positif à l’extérieur de ${lo} et ${hi}, et négatif entre les deux. Ensemble de définition: <b>${ok}</b>.`,
    s1: (b2, b, ok) => `Le logarithme exige x² − ${b2} &gt; 0, c’est-à-dire x² &gt; ${b2}. Le trinôme x² − ${b2} est positif à l’extérieur de ses racines, −${b} et ${b} (exclues: le logarithme de 0 n’existe pas). Ensemble de définition: <b>${ok}</b>.`,
    s2: (e, f, lo, hi, ok) => `La racine carrée exige ${e} ≥ 0. On factorise: ${e} = ${f}, de racines ${lo} et ${hi}; le trinôme est positif à l’extérieur des racines et nul en elles (elles sont incluses). Ensemble de définition: <b>${ok}</b>.`,
    s3: (a, b, ok) => `Il y a deux conditions: le nombre sous le radical, x ≥ ${a}, et le dénominateur, x ≠ ${b}. L’ensemble de définition est l’intersection: <b>${ok}</b>.`,
  },
  fu_rec_d: (eq, s1, s2, s3, a, ok) => `On exprime x en fonction de y: ${eq} → ${s1} → (en regroupant les termes en x) ${s2} → ${s3}. Ce x existe pour tout y sauf y = ${a}, qui annule le dénominateur. Ensemble des images: <b>${ok}</b>.`,
  fu_rec_q: f => `Quel est l’ensemble des images de la fonction <b>f(x) = ${f}</b>?`,
  fu_rec_s: (k, v, z, s) => [
    `Un carré n’est jamais négatif: ${s}² ≥ 0, donc f(x) ≥ ${z}, et cette valeur est atteinte au sommet. Ensemble des images: <b>[${v}; +∞[</b>.`,
    `−(…)² n’est jamais positif, donc f(x) ≤ ${v}: le sommet est un maximum. Ensemble des images: <b>]−∞; ${v}]</b>.`,
    `La racine carrée prend toutes les valeurs positives ou nulles; en ajoutant ${v}, f(x) ≥ ${v}. Ensemble des images: <b>[${v}; +∞[</b>.`,
    `eˣ prend toutes les valeurs strictement positives, mais jamais 0; en ajoutant ${v}, f(x) &gt; ${v}. Ensemble des images: <b>]${v}; +∞[</b>.`,
    `1/(…) prend toutes les valeurs sauf 0 (asymptote horizontale); en ajoutant ${v}, f(x) ne vaut jamais ${v}. Ensemble des images: <b>ℝ \\ {${v}}</b>.`,
  ][k],
  fu_sim_q: f => `Quelle symétrie présente la courbe de la fonction <b>f(x) = ${f}</b>?`,
  fu_sim_o: ["Fonction paire (courbe symétrique par rapport à l’axe des ordonnées)", "Fonction impaire (courbe symétrique par rapport à l’origine)", "Ni paire ni impaire"],
  fu_sim_s: (k, m) => `On calcule f(−x) = ${m}. ` + [
    "C’est égal à f(x): la fonction est <b>paire</b> (elle ne contient que des puissances paires de x).",
    "C’est égal à −f(x): la fonction est <b>impaire</b> (elle ne contient que des puissances impaires de x).",
    "Ce n’est ni f(x) ni −f(x): la fonction n’est <b>ni paire ni impaire</b> (elle mélange des puissances paires et impaires).",
  ][k],
  fu_sim_s2: (m, k) => `On calcule f(−x) = ${m}. ` + ["C’est égal à f(x): la fonction est <b>paire</b>.", "C’est égal à −f(x): la fonction est <b>impaire</b>.", "Ce n’est ni f(x) ni −f(x): la fonction n’est <b>ni paire ni impaire</b>."][k],
  fc_t: {
    pair: (f, g) => `f(x) = ${f} et g(x) = ${g}`,
    q0: h => `On veut écrire h(x) = ${h} sous la forme g(f(x)). Quelles sont les fonctions f (la fonction intérieure, appliquée en premier) et g?`,
    s0: (inn, n) => `La première opération effectuée sur x est le calcul de ${inn}: c’est la fonction intérieure, <b>f(x) = ${inn}</b>. Ensuite, on élève à la puissance ${n}: <b>g(x) = x<sup>${n}</sup></b>. Vérification: g(f(x)) = (${inn})<sup>${n}</sup> ✓.`,
    q1: f => `On donne f(x) = ${f} et g(x) = √x. Quel est l’ensemble de définition de g ∘ f?`,
    s1: (f, a, ok) => `(g ∘ f)(x) = √(${f}). f est définie sur ℝ, mais g exige que le nombre qu’elle reçoit, ${f}, soit positif ou nul: x ≥ ${a}. Ensemble de définition: <b>${ok}</b>.`,
  },
  fu_cn_q: (op, f, g, t) => `On donne f(x) = ${f} et g(x) = ${g}. Calculer <b>(${op})(${t})</b>.`,
  fu_cn_s: (p, t, pt, q, r) => `On applique d’abord ${p}: ${p}(${t}) = ${pt}. Puis ${q}: ${q}(${pt}) = <b>${r}</b>.`,
  fu_cx_q: (op, f, g) => `On donne f(x) = ${f} et g(x) = ${g}. Déterminer l’expression de <b>(${op})(x)</b>.`,
  fu_cx_s: (paso, r) => `${paso} = <b>${r}</b>.`,
  fu_inv_q: f => `Déterminer la fonction réciproque de <b>f(x) = ${f}</b>.`,
  fu_inv_s: (k, r) => [
    `On écrit y = f(x), on exprime x en fonction de y, puis on échange les noms des variables: <b>f⁻¹(x) = ${r}</b>.`,
    `On écrit y = f(x), on exprime x en fonction de y (en multipliant, puis en soustrayant) et on échange les noms des variables: <b>f⁻¹(x) = ${r}</b>.`,
    `y = eˣ + c → eˣ = y − c → x = ln(y − c). En échangeant les noms: <b>f⁻¹(x) = ${r}</b> (l’exponentielle et le logarithme sont réciproques l’une de l’autre).`,
    `y = ln x + c → ln x = y − c → x = e^(y − c). En échangeant les noms: <b>f⁻¹(x) = ${r}</b>.`,
    `y = a/(x − b) → x − b = a/y → x = a/y + b. En échangeant les noms: <b>f⁻¹(x) = ${r}</b>.`,
  ][k],
  fu_inv_s2: (st, r) => `On écrit y = f(x) et on exprime x en fonction de y: ${st}. On échange les noms (par convention, la variable s’appelle x): <b>f⁻¹(x) = ${r}</b>.`,
  fu_inv_v_q: (f, y) => `On donne f(x) = ${f}. Calculer <b>f⁻¹(${y})</b>.`,
  fu_inv_v_s: (f, y, t) => `f⁻¹(${y}) est le nombre x tel que f(x) = ${y}: ${f} = ${y} → x = <b>${t}</b>.`,
  fu_tr_q: (b, g) => `La courbe de <b>y = ${g}</b> s’obtient par une translation de celle de y = ${b}. De combien d’unités est-elle déplacée? (Positif: vers la droite ou vers le haut; négatif: vers la gauche ou vers le bas.)`,
  fu_tr_f: ["Horizontalement", "Verticalement"],
  fu_tr_s: (h, v) => `y = f(x − h) + v est la courbe de f translatée de h unités horizontalement et de v unités verticalement. Attention au signe à l’intérieur: « x − 3 » déplace vers la droite (h = 3) et « x + 3 » vers la gauche (h = −3). Horizontalement: <b>${h}</b>; verticalement: <b>${v}</b>.`,
  fu_tr2_q: (b, g) => `Comment obtient-on la courbe de <b>y = ${g}</b> à partir de celle de y = ${b}?`,
  ft_t: {
    d: (c, h, v) => `${c === -1 ? "Symétrie par rapport à l’axe des abscisses" : c === 1 ? "Sans étirement" : c < 0 ? `Étirement vertical de facteur ${-c} et symétrie par rapport à l’axe des abscisses` : `Étirement vertical de facteur ${c}`}; ${Math.abs(h)} ${h > 0 ? "vers la droite" : "vers la gauche"} et ${Math.abs(v)} ${v > 0 ? "vers le haut" : "vers le bas"}`,
    s: (c, h, v) => `Dans y = c · f(x − h) + v, le nombre qui multiplie à l’extérieur, c = ${c < 0 ? "−" + -c : c}, ${c === -1 ? "change seulement le signe des ordonnées (symétrie par rapport à l’axe des abscisses)" : c < 0 ? `étire les ordonnées (facteur ${-c}) et son signe les réfléchit par rapport à l’axe des abscisses` : `étire les ordonnées (facteur ${c})`}. À l’intérieur, on trouve x ${h > 0 ? "−" : "+"} ${Math.abs(h)}: h = ${h < 0 ? "−" + -h : h}, soit ${Math.abs(h)} ${Math.abs(h) < 2 ? "unité" : "unités"} vers la ${h > 0 ? "droite" : "gauche"}. Le ${v > 0 ? "+" : "−"} ${Math.abs(v)} à l’extérieur déplace la courbe de ${Math.abs(v)} vers le ${v > 0 ? "haut" : "bas"}.`,
  },
  fu_tr2_o: c => ["Symétrie par rapport à l’axe des abscisses", "Symétrie par rapport à l’axe des ordonnées", `Étirement vertical de facteur ${c}`, `Compression horizontale de facteur ${c}`],
  fu_tr2_s: [
    "−f(x) change le signe de chaque ordonnée: <b>symétrie par rapport à l’axe des abscisses</b>.",
    "f(−x) change le signe de chaque abscisse: <b>symétrie par rapport à l’axe des ordonnées</b>.",
    "c · f(x) multiplie chaque ordonnée par c: <b>étirement vertical</b>.",
    "f(c · x) prend en chaque x la valeur que f prenait en c · x: la courbe se resserre vers l’axe des ordonnées (<b>compression horizontale</b> de facteur c).",
  ],
  fu_tipo_q: f => `De quel type est la fonction <b>f(x) = ${f}</b>?`,
  fu_tipo_o: ["Affine", "Polynôme du second degré", "Exponentielle", "Logarithme", "Fonction inverse (k/x)", "Racine carrée"],
  fu_tipo_s: [
    "x apparaît à la puissance 1: fonction <b>affine</b>, sa courbe est une droite.",
    "Le plus grand exposant de x est 2: fonction <b>polynôme du second degré</b>, sa courbe est une parabole.",
    "x est dans l’exposant: fonction <b>exponentielle</b>.",
    "C’est un logarithme de x: fonction <b>logarithme</b>.",
    "C’est k/x (ou une translatée): fonction de type <b>inverse</b>, sa courbe est une hyperbole.",
    "x est sous une racine carrée: fonction <b>racine carrée</b>.",
  ],
  fu_dom_q: f => `Quel est l’ensemble de définition de la fonction <b>f(x) = ${f}</b>?`,
  fu_dom_s: (k, a, ok) => [
    `Une fraction n’est pas définie quand son dénominateur vaut 0: la valeur x = ${a} est interdite. Ensemble de définition: <b>${ok}</b>.`,
    `La racine carrée n’est définie que si le nombre sous le radical est positif ou nul: x ≥ ${a}. Ensemble de définition: <b>${ok}</b>.`,
    `La racine carrée n’est définie que si le nombre sous le radical est positif ou nul: x ≤ ${a}. Ensemble de définition: <b>${ok}</b>.`,
    `Le logarithme n’est défini que pour les nombres strictement positifs: x &gt; ${a}. Ensemble de définition: <b>${ok}</b>.`,
    `Le dénominateur s’annule quand x² = ${ok.replace(/.*\{−(\d+).*/, (m, b) => b * b)}, c’est-à-dire en x = ±${ok.replace(/.*\{−(\d+).*/, "$1")}. Ensemble de définition: <b>${ok}</b>.`,
    `Le dénominateur x² + … est toujours strictement positif, il ne vaut jamais 0. Ensemble de définition: <b>ℝ</b>.`,
    `Un polynôme se calcule pour n’importe quel nombre réel. Ensemble de définition: <b>ℝ</b>.`,
  ][k],
};
// ── Mise en forme (comme i18n/fr/mat10.js) ──
const FORMULA = /(\$(?!\d[\d.,{}]*[,;:.]?\s+[A-Za-zÀ-ÿ]{2,})[^$\n]+?\$)/;
const g4 = s => s.replace(/(?<![\d√∛∜]|\d[.,]|overline">)\d{4,}(?!\d|<\/sup>)/g, n => window.WA.H.n(+n));   // aussi dans les fractions (1 200/x), jamais sous un radical (∛1296)
const UNIT = /([\dπ](?:<\/?b>)?) (?=(?:k|h|da|d|c|m)?[mgL][²³]?(?![\wÀ-ÿ’'])|t(?![\wÀ-ÿ’'])|ha(?![\wÀ-ÿ])|min(?![\wÀ-ÿ])|h(?![\wÀ-ÿ’'])|€|°C)/g;
const typo = s => g4(s).replace(UNIT, "$1 ").replace(/·/g, "×")
  .replace(/(?<=[^\s  ])(?<!&[a-zA-Z]+|&#\d+);(?=[\s<]|$)/g, " ;")
  .replace(/(?<=[^\s  ])([:?])(?=[\s<)]|$)/g, " $1")
  .replace(/(?<=[^\s  \d)])!(?=[\s<)]|$)/g, " !")
  .replace(/(\d)[  ]?%/g, "$1 %")
  .replace(/«[   ]?/g, "« ").replace(/[   ]?»/g, " »");
const fx = s => typeof s === "string" ? s.split(FORMULA).map((t, j) => j % 2 ? t
    : t.replace(/(<\/(?:sup|sub|span)>)([;:?])(?=[\s<]|$)/g, "$1 $2")
      .split(/(<(?!\/?b>)[\s\S]*?>)/).map((p, i) => i % 2 ? p : typo(p)).join("")).join("")
  : Array.isArray(s) ? s.map(fx) : s;
const wrap = o => { for (const k of Object.keys(o)) { const v = o[k];
  if (typeof v === "function") o[k] = (...a) => fx(v(...a));
  else if (typeof v === "string") o[k] = fx(v);
  else if (v && typeof v === "object") wrap(v); } };
wrap(T);
Object.assign(S, T);
})();
