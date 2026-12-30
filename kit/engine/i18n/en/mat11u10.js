/* WikiAula — texts for gen/mat11u10.js (Grade 11 · Unit 10: Derivatives), in English (US). */
"use strict";
(function () {
const G = window.WA.I18N.en.gen;
const S = G.m11 = G.m11 || {};
Object.assign(S, {
  de_hint: "Write the derivative in terms of x: 6x^2 − 4, 3/(2*sqrt(x)), e^(2x), 5cos(5x), ln(x)…",
  de_vm_q: (p, t1, t2) => `An object travels s(t) = ${p}t² meters in t seconds. What is its average velocity (in m/s) between t = ${t1} and t = ${t2}?`,
  de_vm_s: (p, t1, t2, s1, s2, v) => `Average velocity = (s(${t2}) − s(${t1}))/(${t2} − ${t1}) = (${s2} − ${s1})/${t2 - t1} = <b>${v} m/s</b>.`,
  de_tvm_q: (f, a, b) => `Find the average rate of change of f(x) = ${f} on the interval [${a}, ${b}].`,
  de_tvm_s: (a, b, fa, fb, d, v) => `Average rate of change = (f(${b}) − f(${a}))/(${b} − ${a[0] === "−" ? "(" + a + ")" : a}) = (${fb} − ${fa === "0" || fa[0] !== "−" ? fa : "(" + fa + ")"})/${d} = <b>${v}</b>.`,
  de_def_q: (f, a) => `Use the definition to find the derivative of f(x) = ${f} at x = ${a}.`,
  de_def_s: (a, e, v) => `f′(${a}) = lim<sub>h→0</sub> [f(${a} + h) − f(${a})]/h. Expanding and simplifying, the quotient becomes ${e}, which approaches <b>${v}</b> as h → 0.`,
  de_def_s2: (a, sub, exp, fa, dif, quo, v) => `f′(${a}) = lim<sub>h→0</sub> [f(${a} + h) − f(${a})]/h. Expand: f(${a} + h) = ${sub}${exp === sub ? "" : ` = ${exp}`}; and f(${a}) = ${fa}. Subtracting and dividing by h: (${dif})/h = ${quo}, which approaches <b>${v}</b> as h → 0.`,
  de_set_hint: "Write the x-coordinates separated by commas. Example: −2, 2",
  de_ch_s2: (o, od, u, du, d) => `Chain rule. Outer function: ${o}, whose derivative is ${od}; inner function: u = ${u}, with u′ = ${du}. Differentiate the outer function, leaving u unchanged, and multiply by u′: f′(x) = <b>${d}</b>.`,
  dl_t: {
    si: "if",
    q: (f, c) => `Let ${f}. It is continuous at x = ${c}. Find its one-sided derivatives at x = ${c}.`,
    f: ["f′ from the left", "f′ from the right"],
    s: (c, L, d1, cuenta, dl, m, ok) => `Both pieces equal ${L} at x = ${c}: f is continuous. From the left, differentiate the first piece: f′(x) = ${d1}, which at x = ${c} equals ${cuenta} = ${dl}. From the right, the second piece is a line with slope ${m}. ${ok ? "They are equal: f is <b>differentiable</b> at x = " + c + "." : "They are different: there is a corner, and f is <b>not differentiable</b> at x = " + c + "."}`,
  },
  tc_t: {
    q0: (f, r) => `At what point is the tangent line to the graph of f(x) = ${f} parallel to the line ${r}?`,
    s0: (fp, m, fp2, x0, y0) => `Parallel lines have the same slope, ${m}. Since f′(x) = ${fp}, set them equal: ${fp2} = ${m} → x = ${x0}. The point is (${x0}, f(${x0})) = <b>(${x0}, ${y0})</b>.`,
    q1: f => `At which x-values does f(x) = ${f} have a horizontal tangent line?`,
    s1: (fp, a2, a) => `A horizontal tangent line means slope 0: f′(x) = ${fp} = 0 → x² = ${a2} → <b>x = −${a} and x = ${a}</b>.`,
    q2: (f, a) => `Find the equation of the normal line to the graph of f(x) = ${f} at the point where x = ${a}.`,
    s2: (a, fa, fp, m, mn, r) => `Point: (${a}, ${fa}). Slope of the tangent line: f′(x) = ${fp}, f′(${a}) = ${m}. The normal line is perpendicular to the tangent line, so its slope is −1/${m.startsWith("−") ? `(${m})` : m}${mn === null ? "" : ` = ${mn}`}. Line: <b>${r}</b>.`,
    q3: P => `Which lines tangent to the parabola y = x² pass through the point P${P}, which is not on the parabola?`,
    s3: (p, q, eq, t1, t2, ok) => `P is not on the curve, so you don't know the slope. The tangent line at a point (t, t²) is y − t² = 2t(x − t), that is, y = 2tx − t². Make it pass through P(${p}, ${q}): ${q} = 2t · ${p.startsWith("−") ? `(${p})` : p} − t², that is, ${eq} → t = ${t1} or t = ${t2}. Tangent lines: <b>${ok}</b>.`,
    s4: (c, k, r) => `Point: f(0) = e⁰ = 1. Slope: f′(x) = ${k}e<sup>${c}x</sup> (chain rule), so f′(0) = ${k}. Line: <b>${r}</b>.`,
    s5: "Point: f(1) = ln 1 = 0. Slope: f′(x) = 1/x, so f′(1) = 1. Line: y − 0 = 1 · (x − 1), that is, <b>y = x − 1</b>.",
  },
  de_q: f => `Differentiate the function <b>${f}</b>.`,
  de_poli_s: d => `Differentiate term by term: (a·xⁿ)′ = a·n·xⁿ⁻¹, and the derivative of a constant is 0. f′(x) = <b>${d}</b>.`,
  de_rg_s: (k, d, pre, st) => [
    "Power rule: (a·xⁿ)′ = a·n·xⁿ⁻¹.",
    "(√x)′ = 1/(2√x), multiplied by the coefficient.",
    "Rewrite it as a power with a negative exponent, a/xⁿ = a·x⁻ⁿ, and use the power rule.",
    "(eˣ)′ = eˣ and (ln x)′ = 1/x.",
    "(sin x)′ = cos x and (cos x)′ = −sin x.",
    "Product rule: (u·v)′ = u′·v + u·v′.",
    "Quotient rule: (u/v)′ = (u′·v − u·v′)/v².",
    "With the change-of-base formula, log<sub>b</sub> x = ln x / ln b, a constant times ln x: (log<sub>b</sub> x)′ = 1/(x ln b).",
  ][k] + (st ? ` Here ${st}.` : "") + (pre ? ` f′(x) = ${pre} = <b>${d}</b> (simplifying).` : ` f′(x) = <b>${d}</b>.`),
  de_ch_s: (u, du, d) => `Chain rule: the inner function is u = ${u}, with u′ = ${du}. Differentiate the outer function, leaving u unchanged, and multiply by u′: f′(x) = <b>${d}</b>.`,
  de_tg_q: (f, a) => `Find the equation of the tangent line to the graph of f(x) = ${f} at the point where x = ${a}.`,
  de_tg_hint: "Write the line in the form y = mx + b, for example y = 3x − 2.",
  de_tg_s: (a, fa, d, m, ps, r) => `Point: f(${a}) = ${fa}. Slope: f′(x) = ${d}, so m = f′(${a}) = ${m}. Line: ${ps} → <b>y = ${r}</b>.`,
});
})();
