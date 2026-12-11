/* WikiAula — textes de gen/mat11u2.js (Mathématiques, 1re · unité 2 : nombres complexes), en français de France.
   Créé par le G de 1re (2026-12-10). Consignes à l’infinitif (lycée), solutions avec « on ». Forme algébrique a + ib
   (cases « Partie réelle (a) », « Partie imaginaire (b) »), point image (pas « affixe ») ; la forme polaire r_α est
   celle de la leçon (glossaire, section 1). Typographie : même enveloppement que i18n/fr/mat10.js. */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m11 = G.m11 || {};
const T = {
  cx_q: e => `Calculer et écrire le résultat sous forme algébrique a + ib: <b>${e}</b>`,
  cx_f: ["Partie réelle (a)", "Partie imaginaire (b)"],
  cx_pot_q: n => `Que vaut <b>i<sup>${n}</sup></b>?`,
  cx_pot_s: (n, r, v) => `Les puissances de i se répètent de 4 en 4 (i; −1; −i; 1). On divise ${n} par 4: le reste est ${r}, donc i<sup>${n}</sup> = i<sup>${r}</sup> = <b>${v}</b>.`,
  cx_ec_q: e => `Résoudre dans ℂ l’équation <b>${e}</b>. Donner la solution dont la partie imaginaire est positive.`,
  cx_ec_s: (D, sq, fr, pm, sol, conj) => `Avec les formules du second degré: le discriminant est Δ = ${D} &lt; 0, et ${D} = (${sq})². Donc x = ${fr} = ${pm}. Les deux solutions sont conjuguées; celle dont la partie imaginaire est positive est <b>x = ${sol}</b> (l’autre est ${conj}).`,
  cx_ec3_s: (r, fac, c2, ci) => `On cherche une racine parmi les diviseurs du terme constant (méthode de Horner): x = ${r} est racine, et l’équation s’écrit (${fac})(x² + ${c2}) = 0. Le second facteur donne x² = −${c2}, c’est-à-dire x = ${ci} ou x = −${ci}, car (${ci})² = −${c2}. Solutions: x = ${r}, x = ${ci} et x = −${ci}; celle dont la partie imaginaire est positive est <b>${ci}</b>.`,
  cxp_t: {
    q: (e, real) => `Pour quelle valeur de k le nombre complexe <b>${e}</b> est-il ${real ? "un <b>réel</b>" : "un <b>imaginaire pur</b>"}?`,
    sp: (re, im, real, cond, k) => `On développe (avec i² = −1) jusqu’à obtenir la forme a + ib: partie réelle ${re}, partie imaginaire ${im}. C’est ${real ? "un réel si sa partie imaginaire est nulle" : "un imaginaire pur si sa partie réelle est nulle"}: ${cond} = 0 → <b>k = ${k}</b>.`,
    sd: (conj, den, re, im, real, cond, k) => `On multiplie le numérateur et le dénominateur par le conjugué du dénominateur, ${conj}: le dénominateur devient ${den} (un réel) et le numérateur a pour partie réelle ${re} et pour partie imaginaire ${im}. C’est ${real ? "un réel si sa partie imaginaire est nulle" : "un imaginaire pur si sa partie réelle est nulle"}: ${cond} = 0 → <b>k = ${k}</b>.`,
  },
  cx_sum_s: (e, r) => `On additionne (ou on soustrait) les parties réelles entre elles et les parties imaginaires entre elles: ${e} = <b>${r}</b>.`,
  cx_mul_s: (e, e2, r) => `On développe: ${e}. Comme i² = −1, le dernier terme change de signe: ${e2} = <b>${r}</b>.`,
  cx_div_s: (conj, num, den, sp, r) => `On multiplie le numérateur et le dénominateur par le conjugué du dénominateur, ${conj}. Numérateur: ${num} (avec i² = −1). Dénominateur: ${den}. On divise chaque partie par ${den.split(" = ").pop()}: ${sp} = <b>${r}</b>.`,
  cx_mod_q: z => `Calculer le module de <b>z = ${z}</b>.`,
  cx_mod_s: (a, b, r) => `|z| = √(a² + b²) = √(${a}² + ${b}²) = <b>${r}</b>.`,
  cx_arg_q: z => `Calculer l’argument de <b>z = ${z}</b>, en degrés, compris entre 0° et 360°.`,
  cx_arg_s: (q, r, ref) => `On place le point image de z: il est ${q}.${ref ? " Comme les deux parties ont la même valeur absolue, il forme un angle de 45° avec l’axe des réels." : ""} Son argument est <b>${r}°</b>.`,
  cx_arg_dec: " Arrondir au dixième.",
  cx_arg_calc: (b, a, calc, q, add, r) => `tan α = ${b}/${a}; la calculatrice donne arctan(${b}/${a}) ≈ ${calc}°. Le point image est ${q}: ${add ? `${calc}° + ${add}° ≈ ` : "il n’y a rien à corriger, "}<b>${r}°</b>.`,
  cx_arg_s3: (t, ref, q, f, r) => `|tan α| = |b/a| = ${t}, donc l’angle avec l’axe des réels mesure ${ref}°. Le point image est ${q}: α = ${f}<b>${r}°</b>.`,
  cx_quad: ["dans le premier quadrant", "dans le deuxième quadrant", "dans le troisième quadrant", "dans le quatrième quadrant", "sur le demi-axe des réels positifs", "sur le demi-axe des imaginaires positifs", "sur le demi-axe des réels négatifs", "sur le demi-axe des imaginaires négatifs"],
  cx_pb_q: z => `Écrire sous forme algébrique le nombre complexe <b>${z}</b> (arrondir au centième).`,
  cx_pb_s: (r, t, a, b, ea, eb) => `a = r · cos α = ${r} · cos ${t}° ${ea ? "=" : "≈"} ${a}; b = r · sin α = ${r} · sin ${t}° ${eb ? "=" : "≈"} ${b}.`,
  cx_pp_q: e => `Calculer et donner le résultat sous forme polaire: <b>${e.replace(/ : /g, " ÷ ")}</b>`,   // quotient : ÷ (comme la leçon), pas le « : » du moteur
  cx_pp_f: ["Module", "Argument (°)"],
  cx_pp_prod_s: (r1, r2, a1, a2, r, a, raw) => `Sous forme polaire, on multiplie les modules (${r1} · ${r2} = ${r}) et on additionne les arguments (${a1}° + ${a2}° = ${raw}°${raw !== a ? `, ce qui revient à ${raw}° − 360° = ${a}°` : ""}): <b>${r}<sub>${a}°</sub></b>.`,
  cx_pp_coc_s: (r1, r2, a1, a2, r, a, raw) => `On divise les modules (${r1}/${r2} = ${r}) et on soustrait les arguments (${a1}° − ${a2}° = ${raw < 0 ? "−" + -raw : raw}°${raw !== a ? `, ce qui revient à −${-raw}° + 360° = ${a}°` : ""}): <b>${r}<sub>${a}°</sub></b>.`,
  cx_pp_pot_s: (r1, a1, n, r, a, raw) => `Formule de Moivre: on élève le module à la puissance ${n} (${r1}<sup>${n}</sup> = ${r}) et on multiplie l’argument par ${n} (${n} · ${a1}° = ${raw}°${raw !== a ? `, ce qui revient à ${a}°` : ""}): <b>${r}<sub>${a}°</sub></b>.`,
  cx_raiz_q: (n, z) => `Calculer les racines ${n === 2 ? "carrées" : n === 3 ? "cubiques" : "quatrièmes"} de <b>${z}</b>. Donner le module des racines, puis l’argument de la première (celle qui a le plus petit argument) et celui de la dernière.`,
  cx_raiz_f: ["Module", "Argument de la première (°)", "Argument de la dernière (°)"],
  cx_raiz_pol: (z, r, a) => `On l’écrit d’abord sous forme polaire: ${z} = ${r}<sub>${a}°</sub>. `,
  cx_raiz_s: (n, r, a, mod, a1, step, last) => `Il y a ${n} racines, de module ${n === 2 ? "√" : n === 3 ? "∛" : "⁴√"}${r} = ${mod} et d’arguments (${a}° + 360° · k)/${n}, avec k ∈ {0${n > 2 ? "; 1" : ""}${n > 3 ? "; 2" : ""}; ${n - 1}}. La première (k = 0) a pour argument <b>${a1}°</b>; chaque fois que k augmente de 1, on ajoute 360°/${n} = ${step}°, et la dernière (k = ${n - 1}) a pour argument (${a}° + 360° · ${n - 1})/${n} = <b>${last}°</b>.`,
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
