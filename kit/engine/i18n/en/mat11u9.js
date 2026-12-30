/* WikiAula — texts for gen/mat11u9.js (Grade 11 · Unit 9: Limits and Continuity), in English (US). */
"use strict";
(function () {
const G = window.WA.I18N.en.gen;
const S = G.m11 = G.m11 || {};
Object.assign(S, {
  li_si: "if",
  li_lat_q: (f, c) => `Let ${f}. Find the one-sided limits at x = ${c}.`,
  li_lat_f: ["From the left", "From the right"],
  li_lat_s: (c, l, r, eq) => `From the left (x &lt; ${c}), use the first piece: ${l}. From the right, use the second one: ${r}. ` +
    (eq ? `Since they are equal, <b>the limit exists and equals ${l}</b>.` : `Since they are different, <b>the limit does not exist</b> at x = ${c}.`),
  li_lat_q2: (f, c) => `What are the one-sided limits of <b>f(x) = ${f}</b> at x = ${c}?`,
  li_lat_inf: ["−∞ from the left and +∞ from the right", "+∞ from the left and −∞ from the right", "+∞ from both sides", "0 from both sides"],
  li_lat_s2: (c, d, pos) => `Substituting gives k/0. Look at the sign of the denominator: if x &lt; ${c}, ${d} is a tiny negative number (0⁻); if x &gt; ${c}, a tiny positive number (0⁺). With a ${pos ? "positive" : "negative"} numerator: <b>${pos ? "−∞ from the left and +∞ from the right" : "+∞ from the left and −∞ from the right"}</b>. The limit does not exist (there is a vertical asymptote).`,
  li_dir_q: l => `Find <b>${l}</b>.`,
  li_dir_s: (a, v) => `The function is continuous at x = ${a}, so just substitute. The limit is <b>${v}</b>.`,
  li_dir_p: (a, sub, vals, v) => `Polynomials are continuous, so just substitute x = ${a}. ${sub} = ${vals} = <b>${v}</b>.`,
  li_dir_f: (a, den, e, v) => `The denominator equals ${den} ≠ 0 at x = ${a}: the function is continuous there, so just substitute. ${e} = <b>${v}</b>.`,
  li_inf_m: d => d % 2 ? "" : ` (As x → −∞, watch the sign: ${d === 1 ? "x" : `x<sup>${d}</sup>`} is ${d % 2 ? "negative" : "positive"}.)`,
  li_inf_q: l => `Find <b>${l}</b>.`,
  li_inf_s: (k, p, q, r) => {
    // con x → −∞ y diferencia de grados impar el signo cambia (se ve en r, el cociente de los coeficientes)
    const same = !String(r).replace(/<[^>]*>/g, "").trim().startsWith("−"), turn = k >= 2 && same !== (k === 2);
    return `Indeterminate form ∞/∞: compare the degrees (degree ${p} in the numerator, degree ${q} in the denominator). ` + [
      `Same degree: the limit is the ratio of the leading coefficients, <b>${r}</b>.`,
      "The denominator has the higher degree: the limit is <b>0</b>.",
      `The numerator has the higher degree and the leading coefficients have ${same ? "the same sign" : "opposite signs"}${turn ? "; but as x → −∞, x is negative and the difference of the degrees is odd, so the sign changes" : ""}: <b>${k === 2 ? "+∞" : "−∞"}</b>.`,
    ][Math.min(k, 2)];
  },
  li_cero_q: l => `Find <b>${l}</b>.`,
  li_cero_s: (a, n, d, r, v) => `Substituting gives 0/0. Factor: ${n} / ${d}. Divide out the common factor to get ${r}; now substitute x = ${a}: <b>${v}</b>.`,
  li_rz0_s: (a, a2, v) => `Substituting gives 0/0. Multiply the numerator and the denominator by the conjugate √(x + ${a2}) + ${a}: the numerator becomes (x + ${a2}) − ${a2} = x. Simplifying, 1/(√(x + ${a2}) + ${a}) → 1/(${a} + ${a}) = <b>${v}</b>.`,
  li_inf2_q: l => `Find <b>${l}</b>.`,
  li_rzi_s: (p, r, b, v) => `Indeterminate form ∞ − ∞. Multiply and divide by the conjugate: (${p} − x²)/(√(${p}) + x) = ${r}/(√(${p}) + x). Divide the numerator and the denominator by x; to divide the square root, bring x inside as x² (this works because x &gt; 0): √(${p})/x = √((${p})/x²), which approaches √1 = 1. So the limit is ${b}/(1 + 1) = <b>${v}</b>.`,
  li_e_q: l => `Find <b>${l}</b>.`,
  li_e_hint: "Write the result as a power of e, for example e^6 or e^(−2).",
  li_e_s: (a, b, k, r) => `The base approaches 1 and the exponent approaches ∞: indeterminate form 1<sup>∞</sup>. Use e<sup>L</sup>, with L = lim<sub>x→+∞</sub> g(x) · (f(x) − 1): f(x) − 1 = ${a}/x. L = lim<sub>x→+∞</sub> ${b === 1 ? "" : b}x · ${a.startsWith("−") ? `(${a}/x)` : `${a}/x`} = ${b === 1 ? a : `${b} · ${a.startsWith("−") ? `(${a})` : a} = ${k}`} (the x's cancel). The limit is <b>${r}</b>. This is the shortcut from the lesson: (1 + a/x)<sup>bx</sup> → e<sup>a·b</sup>, here with a = ${a} and b = ${b}.`,
  li_e2_s: (base, den, d, b, k, r) => `The base approaches 1 (same degree in the numerator and the denominator) and the exponent approaches ∞: indeterminate form 1<sup>∞</sup>. Use e<sup>L</sup>, with L = lim<sub>x→+∞</sub> g(x) · (f(x) − 1): f(x) − 1 = ${base} − 1 = ${d}/${den}. L = lim<sub>x→+∞</sub> ${b === 1 ? "" : b}x · ${d.startsWith("−") ? `(${d})` : d}/${den} = ${b === 1 ? "" : `${b} · ${d.startsWith("−") ? `(${d})` : d} = `}${k < 0 ? "−" + -k : k} (same degree: ratio of the coefficients). The limit is <b>${r}</b>.`,
  li_as_q: f => `Find the asymptotes of <b>f(x) = ${f}</b>: enter the value of the vertical asymptote (x = …) and of the horizontal asymptote (y = …).`,
  li_as_f: ["Vertical: x =", "Horizontal: y ="],
  li_as_s: (c, a) => `The denominator is 0 at x = ${c} and the numerator is not: vertical asymptote <b>x = ${c}</b>. The numerator and the denominator both have degree 1: the limit as x → ±∞ is the ratio of the leading coefficients, so the horizontal asymptote is <b>y = ${a}</b>.`,
  li_ob_q: f => `The function <b>f(x) = ${f}</b> has a slant asymptote y = mx + b. Find m and b.`,
  li_ob_f: ["m", "b"],
  li_ob_s: (p, d, r, resto, pw, dw) => `The numerator has degree one more than the denominator. Dividing ${pw} by ${dw} gives the quotient ${r} and the remainder ${resto < 0 ? "−" + -resto : resto}, so f(x) = ${r} ${resto < 0 ? "−" : "+"} ${Math.abs(resto)}/${dw}. The slant asymptote is <b>y = ${r}</b>.`,
  li_ct_q: f => `Let ${f}. What value of k makes f continuous on all of ℝ?`,
  li_ct_s: (c, izq, der, k, cuenta) => `Each piece is continuous on its interval; you only need to check x = ${c}. From the left, the limit is ${izq}. From the right and at the point, use the second piece: f(${c}) = ${cuenta} = ${der}. For f to be continuous, the three values must be equal: ${izq === "k" ? "" : `${izq} = ${der}, so `}<b>k = ${k}</b>.`,
  li_ct2_q: f => `Let ${f}. What values of a and b make f continuous on all of ℝ?`,
  li_ct2_s: (c, c2, mc, b) => `Each piece is a polynomial, continuous on its interval: check x = 0 and x = ${c}. At x = 0: from the left, a; from the right and at the point, 0² + b = b. So a = b. At x = ${c}: from the left, ${c2} + b; from the right and at the point, ${mc}. So ${c2} + b = ${mc}, b = ${b}, and a = ${b}. Solution: <b>a = ${b}, b = ${b}</b>.`,
  li_dc_q: (f, a) => `What type of discontinuity does ${f} have at x = ${a}?`,
  li_dc_o: ["Removable", "Jump (finite)", "Infinite (asymptotic)"],
  li_dc_s2: (l, v) => `After simplifying the fraction, the limit exists and equals ${l}, but f equals ${v} at that point: they are not equal. <b>Removable</b> discontinuity (redefining f at that point would be enough).`,
  lg_t: {
    qt: (a, l, r) => `A calculator gives these values of f near x = ${a}. From the left: ${l}. From the right: ${r}. What can you say about lim<sub>x→${a}</sub> f(x)?`,
    ex: v => `It exists and equals ${v}`,
    noex: "It does not exist: the one-sided limits are different",
    st: (l, r, eq) => `From the left, the values approach ${l}; from the right, ${r}. ${eq ? `Both one-sided limits equal ${l}: <b>the limit exists and equals ${l}</b>.` : "The one-sided limits are different: <b>the limit does not exist</b>."}`,
    qg: (pic, ask) => `${pic}<br>${ask}`,
    alt: "Graph of a function near a point",
    ask: [a => `In the graph, what is <b>lim<sub>x→${a}⁻</sub> f(x)</b>?`, a => `In the graph, what is <b>lim<sub>x→${a}⁺</sub> f(x)</b>?`, a => `In the graph, what is <b>f(${a})</b>?`, a => `In the graph, does <b>lim<sub>x→${a}</sub> f(x)</b> exist?`],
    yn: ["Yes", "No"],
    nodef: L => ["It is not defined: f has no value there (there is only an open dot)", L, "0"],
    sg: (a, l, r, v, eq) => `As you approach x = ${a} from the left, the curve approaches the height ${l}; from the right, ${r}. ${v === null ? "At x = " + a + " there is only an open dot: f(" + a + ") is not defined." : `The filled dot shows that f(${a}) = ${v}.`} ${eq ? `The one-sided limits are equal: the limit exists and equals ${l} (the limit depends on the values near the point, not at it).` : "The one-sided limits are different: the limit does not exist."}`,
  },
  lm_t: {
    s0: (com, fac, simp, c, v) => `Substituting gives ∞ − ∞. Combine the fractions over a common denominator: ${com} = ${fac} = ${simp} (dividing out the factor that gave 0). Now substitute x = ${c}: <b>${v}</b>.`,
    opts: ["It does not exist: −∞ from the left and +∞ from the right", "It does not exist: +∞ from the left and −∞ from the right", "It equals 0", "It equals 1"],
    s1: (n, d, simp, a, k, pos) => `Substituting gives 0/0. Factor: ${n} / ${d} = ${simp}. Substituting now gives ${k}/0, so look at the one-sided limits. From the left the denominator is 0⁻ and from the right it is 0⁺; with a ${pos ? "positive" : "negative"} numerator, <b>${pos ? "−∞ from the left and +∞ from the right" : "+∞ from the left and −∞ from the right"}</b>: the limit does not exist.`,
    s2: (q, den, p, v) => `Indeterminate form ∞/∞. Divide the numerator and the denominator by x. Careful: when x → −∞, x is negative and √(x²) = |x| = −x, so √(x² + ${q})/x = −√(1 + ${q}/x²) → −1. In the denominator, (${den})/x → ${p}. The numerator approaches −1 and the denominator approaches ${p}: the limit is <b>${v}</b>.`,
  },
  la_t: {
    q: f => `What asymptotes does <b>f(x) = ${f}</b> have?`,
    o0: b => `Vertical: x = −${b} and x = ${b}; horizontal: y = 0`,
    o1: b => `Vertical: x = ${b}; horizontal: y = 0`,
    o2: b => `Vertical: x = −${b} and x = ${b}; no horizontal asymptote`,
    o3: b2 => `Vertical: x = ${b2}; horizontal: y = 1`,
    s0: (b2, b) => `The denominator x² − ${b2} is 0 at x = ${b} and at x = −${b} (and the numerator is not): <b>two vertical asymptotes</b>. The denominator has a higher degree than the numerator: the limit as x → ±∞ is 0, so the <b>horizontal asymptote is y = 0</b>.`,
    qv: f => `What vertical asymptotes does <b>f(x) = ${f}</b> have?`,
    v1: x => `Only x = ${x}`,
    v2: (a, b) => `x = ${a} and x = ${b}`,
    v0: "None",
    s1: (n, m, a, b) => `The denominator is 0 at x = ${a} and at x = ${b}, but you have to look at the limit. Factoring, (${n})/[(${n})(${m})] = 1/(${m}). At x = ${a} the limit exists: there is a hole, not an asymptote. At x = ${b} you get k/0: <b>only x = ${b}</b>.`,
    qp: (f, a, inf) => `The function <b>f(x) = ${f}</b> has the horizontal asymptote y = ${a}. As x → ${inf}, is the curve above or below the asymptote?`,
    pos: ["Above", "Below"],
    sp: (a, f, d, plus, rp, above) => `Look at the sign of f(x) − ${a} = ${d}. As x → ${plus ? "+∞" : "−∞"}, the denominator is ${plus ? "positive" : "negative"} and the numerator is ${rp ? "positive" : "negative"}: the difference is ${above ? "positive" : "negative"}. The curve is <b>${above ? "above" : "below"}</b> the asymptote.`,
  },
  li_dc_s: [
    "The function is not defined at that point, but the limit exists (simplify the fraction): <b>removable</b> discontinuity.",
    "The one-sided limits exist but are different: <b>jump</b> discontinuity.",
    "As x approaches the point, the function goes to ±∞: <b>infinite</b> discontinuity (there is a vertical asymptote).",
  ],
});
})();
