/* WikiAula — textes de gen/mat11u9.js (Mathématiques, 1re · unité 9 : limites et continuité), en français de France.
   Créé par le G de 1re (2026-12-10). Consignes à l’infinitif (lycée), solutions avec « on ». Limite à gauche / à droite,
   forme indéterminée, coefficient dominant, expression conjuguée, asymptote oblique y = mx + p, continuité sur ℝ.
   Typographie : même enveloppement que i18n/fr/mat10.js. */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m11 = G.m11 || {};
const T = {
  li_si: "si",
  li_lat_q: (f, c) => `Soit ${f}. Calculer les limites à gauche et à droite en x = ${c}.`,
  li_lat_f: ["Limite à gauche", "Limite à droite"],
  li_lat_s: (c, l, r, eq) => `À gauche (x &lt; ${c}), on utilise la première expression: ${l}. À droite, la seconde: ${r}. ` +
    (eq ? `Comme elles sont égales, <b>la limite existe et vaut ${l}</b>.` : `Comme elles sont différentes, <b>la limite n’existe pas</b> en x = ${c}.`),
  li_lat_q2: (f, c) => `Quelles sont les limites à gauche et à droite de <b>f(x) = ${f}</b> en x = ${c}?`,
  li_lat_inf: ["−∞ à gauche et +∞ à droite", "+∞ à gauche et −∞ à droite", "+∞ des deux côtés", "0 des deux côtés"],
  li_lat_s2: (c, d, pos) => `En remplaçant, on obtient k/0. On étudie le signe du dénominateur: si x &lt; ${c}, ${d} est un nombre négatif très proche de 0 (0⁻); si x &gt; ${c}, un nombre positif très proche de 0 (0⁺). Avec un numérateur ${pos ? "positif" : "négatif"}: <b>${pos ? "−∞ à gauche et +∞ à droite" : "+∞ à gauche et −∞ à droite"}</b>. La limite n’existe pas (il y a une asymptote verticale).`,
  li_dir_q: l => `Calculer <b>${l}</b>.`,
  li_dir_s: (a, v) => `La fonction est continue en x = ${a}: il suffit de remplacer. La limite vaut <b>${v}</b>.`,
  li_dir_p: (a, sub, vals, v) => `Les fonctions polynômes sont continues: il suffit de remplacer x par ${a}. ${sub} = ${vals} = <b>${v}</b>.`,
  li_dir_f: (a, den, e, v) => `Le dénominateur vaut ${den} ≠ 0 en x = ${a}: la fonction y est continue et il suffit de remplacer. ${e} = <b>${v}</b>.`,
  li_inf_m: d => d % 2 ? "" : ` (Quand x → −∞, attention au signe: x à la puissance ${d === 1 ? "1" : d} ${d % 2 ? "est négatif" : "est positif"}.)`,
  li_inf_q: l => `Calculer <b>${l}</b>.`,
  li_inf_s: (k, p, q, r) => {
    // con x → −∞ y diferencia de grados impar el signo cambia (se ve en r, el cociente de los coeficientes)
    const same = !String(r).replace(/<[^>]*>/g, "").trim().startsWith("−"), turn = k >= 2 && same !== (k === 2);
    return `Forme indéterminée ∞/∞: on compare les degrés (${p} au numérateur, ${q} au dénominateur). ` + [
      `Même degré: la limite est le quotient des coefficients dominants, <b>${r}</b>.`,
      "Le dénominateur est de plus grand degré: la limite est <b>0</b>.",
      `Le numérateur est de plus grand degré et les coefficients dominants ${same ? "ont le même signe" : "sont de signes contraires"}${turn ? "; mais, quand x → −∞, x est négatif et la différence des degrés est impaire, donc le signe change" : ""}: <b>${k === 2 ? "+∞" : "−∞"}</b>.`,
    ][Math.min(k, 2)];
  },
  li_cero_q: l => `Calculer <b>${l}</b>.`,
  li_cero_s: (a, n, d, r, v) => `En remplaçant, on obtient la forme indéterminée 0/0. On factorise: ${n} / ${d}. On simplifie par le facteur commun et il reste ${r}; on remplace alors x par ${a}: <b>${v}</b>.`,
  li_rz0_s: (a, a2, v) => `On obtient 0/0. On multiplie le numérateur et le dénominateur par l’expression conjuguée √(x + ${a2}) + ${a}: le numérateur devient (x + ${a2}) − ${a2} = x. Après simplification, 1/(√(x + ${a2}) + ${a}) → 1/(${a} + ${a}) = <b>${v}</b>.`,
  li_inf2_q: l => `Calculer <b>${l}</b>.`,
  li_rzi_s: (p, r, b, v) => `Forme indéterminée ∞ − ∞. On multiplie et on divise par l’expression conjuguée: (${p} − x²)/(√(${p}) + x) = ${r}/(√(${p}) + x). On divise le numérateur et le dénominateur par x; pour diviser la racine, on fait entrer x sous le radical sous la forme x² (c’est possible car x &gt; 0): √(${p})/x = √((${p})/x²), qui tend vers √1 = 1. Donc la limite vaut ${b}/(1 + 1) = <b>${v}</b>.`,
  li_e_q: l => `Calculer <b>${l}</b>.`,
  li_e_hint: "Écrire le résultat comme une puissance de e, par exemple e^6 ou e^(−2).",
  li_e_s: (a, b, k, r) => `La base tend vers 1 et l’exposant vers ∞: forme indéterminée 1<sup>∞</sup>. On utilise e<sup>L</sup>, avec L = lim<sub>x→+∞</sub> g(x) · (f(x) − 1): f(x) − 1 = ${a}/x. L = lim<sub>x→+∞</sub> ${b === 1 ? "" : b}x · ${a.startsWith("−") ? `(${a}/x)` : `${a}/x`} = ${b === 1 ? a : `${b} · ${a.startsWith("−") ? `(${a})` : a} = ${k}`} (les x se simplifient). La limite vaut <b>${r}</b>. C’est le raccourci de la leçon: (1 + a/x)<sup>bx</sup> → e<sup>ab</sup>, ici avec a = ${a} et b = ${b}.`,
  li_e2_s: (base, den, d, b, k, r) => `La base tend vers 1 (même degré au numérateur et au dénominateur) et l’exposant vers ∞: forme indéterminée 1<sup>∞</sup>. On utilise e<sup>L</sup>, avec L = lim<sub>x→+∞</sub> g(x) · (f(x) − 1): f(x) − 1 = ${base} − 1 = ${d}/${den}. L = lim<sub>x→+∞</sub> ${b === 1 ? "" : b}x · ${d.startsWith("−") ? `(${d})` : d}/${den} = ${b === 1 ? "" : `${b} · ${d.startsWith("−") ? `(${d})` : d} = `}${k < 0 ? "−" + -k : k} (même degré: quotient des coefficients dominants). La limite vaut <b>${r}</b>.`,
  li_as_q: f => `Déterminer les asymptotes de <b>f(x) = ${f}</b>: donner la valeur de l’asymptote verticale (x = …) et celle de l’asymptote horizontale (y = …).`,
  li_as_f: ["Verticale: x =", "Horizontale: y ="],
  li_as_s: (c, a) => `Le dénominateur s’annule en x = ${c}, mais pas le numérateur: asymptote verticale <b>x = ${c}</b>. Le numérateur et le dénominateur sont de degré 1: la limite en ±∞ est le quotient des coefficients, asymptote horizontale <b>y = ${a}</b>.`,
  li_ob_q: f => `La fonction <b>f(x) = ${f}</b> admet une asymptote oblique d’équation y = mx + p. Calculer m et p.`,
  li_ob_f: ["m", "p"],
  li_ob_s: (p, d, r, resto, pw, dw) => `Le numérateur a un degré de plus que le dénominateur. En divisant ${pw} par ${dw}, on obtient le quotient ${r} et le reste ${resto < 0 ? "−" + -resto : resto}, donc f(x) = ${r} ${resto < 0 ? "−" : "+"} ${Math.abs(resto)}/${dw}. L’asymptote oblique a pour équation <b>y = ${r}</b>.`,
  li_ct_q: f => `Soit ${f}. Quelle valeur faut-il donner à k pour que f soit continue sur ℝ?`,
  li_ct_s: (c, izq, der, k, cuenta) => `Chaque expression est continue sur son intervalle; il faut seulement vérifier en x = ${c}. À gauche, la limite vaut ${izq}. À droite et au point, avec la seconde expression: f(${c}) = ${cuenta} = ${der}. Pour que f soit continue, ces trois valeurs doivent être égales: ${izq === "k" ? "" : `${izq} = ${der}, donc `}<b>k = ${k}</b>.`,
  li_ct2_q: f => `Soit ${f}. Quelles valeurs faut-il donner à a et b pour que f soit continue sur ℝ?`,
  li_ct2_s: (c, c2, mc, b) => `Chaque expression est un polynôme, continu sur son intervalle: il faut vérifier en x = 0 et en x = ${c}. En x = 0: à gauche, a; à droite et au point, 0² + b = b. Donc a = b. En x = ${c}: à gauche, ${c2} + b; à droite et au point, ${mc}. Donc ${c2} + b = ${mc}, b = ${b} et a = ${b}. Solution: <b>a = ${b} et b = ${b}</b>.`,
  li_dc_q: (f, a) => `Quel type de discontinuité la fonction ${f} présente-t-elle en x = ${a}?`,
  li_dc_o: ["Évitable (f est prolongeable par continuité)", "Saut fini", "Saut infini (asymptote verticale)"],
  li_dc_s2: (l, v) => `En simplifiant la fraction, on voit que la limite existe et vaut ${l}, mais f vaut ${v} en ce point: les deux valeurs sont différentes. Discontinuité <b>évitable</b> (il suffirait de redéfinir f en ce point).`,
  lg_t: {
    qt: (a, l, r) => `On a calculé f à la calculatrice près de x = ${a}. À gauche: ${l}. À droite: ${r}. Que peut-on dire de lim<sub>x→${a}</sub> f(x)?`,
    ex: v => `Elle existe et vaut ${v}`,
    noex: "Elle n’existe pas: les limites à gauche et à droite sont différentes",
    st: (l, r, eq) => `À gauche, les valeurs se rapprochent de ${l}; à droite, de ${r}. ${eq ? `Les deux limites valent ${l}: <b>la limite existe et vaut ${l}</b>.` : "Les limites à gauche et à droite sont différentes: <b>la limite n’existe pas</b>."}`,
    qg: (pic, ask) => `${pic}<br>${ask}`,
    alt: "Courbe d’une fonction au voisinage d’un point",
    ask: [a => `D’après le graphique, que vaut <b>lim<sub>x→${a}⁻</sub> f(x)</b>?`, a => `D’après le graphique, que vaut <b>lim<sub>x→${a}⁺</sub> f(x)</b>?`, a => `D’après le graphique, que vaut <b>f(${a})</b>?`, a => `D’après le graphique, la limite <b>lim<sub>x→${a}</sub> f(x)</b> existe-t-elle?`],
    yn: ["Oui", "Non"],
    nodef: L => ["Cette valeur n’existe pas: f n’est pas définie en ce point (il n’y a qu’un point vide)", L, "0"],
    sg: (a, l, r, v, eq) => `En s’approchant de x = ${a} par la gauche, la courbe arrive à la hauteur ${l}; par la droite, à la hauteur ${r}. ${v === null ? "En x = " + a + ", il n’y a qu’un point vide: f(" + a + ") n’existe pas." : `Le point plein indique que f(${a}) = ${v}.`} ${eq ? `Les limites à gauche et à droite sont égales: la limite existe et vaut ${l} (la limite regarde près du point, pas au point lui-même).` : "Les limites à gauche et à droite sont différentes: la limite n’existe pas."}`,
  },
  lm_t: {
    s0: (com, fac, simp, c, v) => `On obtient ∞ − ∞. On réduit au même dénominateur: ${com} = ${fac} = ${simp} (en simplifiant par le facteur qui s’annulait). On remplace alors x par ${c}: <b>${v}</b>.`,
    opts: ["Elle n’existe pas: −∞ à gauche et +∞ à droite", "Elle n’existe pas: +∞ à gauche et −∞ à droite", "Elle vaut 0", "Elle vaut 1"],
    s1: (n, d, simp, a, k, pos) => `On obtient 0/0. On factorise: ${n} / ${d} = ${simp}. En remplaçant maintenant, on obtient ${k}/0: on étudie les limites à gauche et à droite. À gauche, le dénominateur tend vers 0⁻ et à droite vers 0⁺; avec un numérateur ${pos ? "positif" : "négatif"}, <b>${pos ? "−∞ à gauche et +∞ à droite" : "+∞ à gauche et −∞ à droite"}</b>: la limite n’existe pas.`,
    s2: (q, den, p, v) => `Forme indéterminée ∞/∞. On divise le numérateur et le dénominateur par x. Attention: quand x → −∞, x est négatif et √(x²) = |x| = −x, donc √(x² + ${q})/x = −√(1 + ${q}/x²) → −1. Au dénominateur, (${den})/x → ${p}. On a −1 au numérateur et ${p} au dénominateur: la limite vaut <b>${v}</b>.`,
  },
  la_t: {
    q: f => `Quelles sont les asymptotes de <b>f(x) = ${f}</b>?`,
    o0: b => `Verticales x = −${b} et x = ${b}; horizontale y = 0`,
    o1: b => `Verticale x = ${b}; horizontale y = 0`,
    o2: b => `Verticales x = −${b} et x = ${b}; aucune horizontale`,
    o3: b2 => `Verticale x = ${b2}; horizontale y = 1`,
    s0: (b2, b) => `Le dénominateur x² − ${b2} s’annule en x = ${b} et en x = −${b} (mais pas le numérateur): <b>deux asymptotes verticales</b>. Le dénominateur est de plus grand degré que le numérateur: la limite en ±∞ est 0, <b>asymptote horizontale y = 0</b>.`,
    qv: f => `Quelles sont les asymptotes verticales de <b>f(x) = ${f}</b>?`,
    v1: x => `Seulement x = ${x}`,
    v2: (a, b) => `x = ${a} et x = ${b}`,
    v0: "Aucune",
    s1: (n, m, a, b) => `Le dénominateur s’annule en x = ${a} et en x = ${b}, mais il faut étudier la limite. En factorisant, (${n})/[(${n})(${m})] = 1/(${m}). En x = ${a}, la limite existe: la courbe a un « trou », pas une asymptote. En x = ${b}, on obtient k/0: <b>seulement x = ${b}</b>.`,
    qp: (f, a, inf) => `La fonction <b>f(x) = ${f}</b> admet l’asymptote horizontale y = ${a}. Quand x → ${inf}, la courbe est-elle au-dessus ou au-dessous de l’asymptote?`,
    pos: ["Au-dessus", "Au-dessous"],
    sp: (a, f, d, plus, rp, above) => `On étudie le signe de f(x) − ${a} = ${d}. Quand x → ${plus ? "+∞" : "−∞"}, le dénominateur est ${plus ? "positif" : "négatif"} et le numérateur ${rp ? "positif" : "négatif"}: la différence est ${above ? "positive" : "négative"}. La courbe est <b>${above ? "au-dessus" : "au-dessous"}</b> de l’asymptote.`,
  },
  li_dc_s: [
    "La fonction n’est pas définie en ce point, mais la limite existe (en simplifiant la fraction): discontinuité <b>évitable</b>.",
    "Les limites à gauche et à droite existent mais sont différentes: discontinuité <b>de saut fini</b>.",
    "Quand on s’approche du point, la fonction tend vers ±∞: discontinuité <b>de saut infini</b> (il y a une asymptote verticale).",
  ],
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
