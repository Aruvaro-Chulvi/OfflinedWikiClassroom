/* WikiAula — texts for gen/mat11u8.js (Grade 11 · Unit 8: Functions), in English (US). */
"use strict";
(function () {
const G = window.WA.I18N.en.gen;
const S = G.m11 = G.m11 || {};
Object.assign(S, {
  fu_hint: "Write the expression in terms of x, for example 3x^2 − 2x + 1, (x − 4)/2, ln(x + 1), or e^(x − 2).",
  fu_dom_q: f => `What is the domain of the function <b>f(x) = ${f}</b>?`,
  fu_dom_s: (k, a, ok) => [
    `A fraction is not defined when its denominator is 0: x = ${a} is excluded. Domain: <b>${ok}</b>.`,
    `A square root needs a radicand ≥ 0: x ≥ ${a}. Domain: <b>${ok}</b>.`,
    `A square root needs a radicand ≥ 0: x ≤ ${a}. Domain: <b>${ok}</b>.`,
    `A logarithm is defined only for positive values: x &gt; ${a}. Domain: <b>${ok}</b>.`,
    `The denominator is 0 when x² = ${ok.replace(/.*\{−(\d+).*/, (m, b) => b * b)}, that is, at x = ±${ok.replace(/.*\{−(\d+).*/, "$1")}. Domain: <b>${ok}</b>.`,
    `The denominator x² + … is always positive, so it is never 0. Domain: <b>ℝ</b>.`,
    `A polynomial can be evaluated at any real number. Domain: <b>ℝ</b>.`,
  ][k],
  fd_t: {
    s0: (fr, a, b, lo, hi, ok) => `The square root needs ${fr} ≥ 0. Critical points: ${a} (it makes the numerator 0, so the fraction equals 0 there and it is included) and ${b} (it makes the denominator 0, so it is never included). Sign chart: the quotient is positive outside ${lo} and ${hi} and negative between them. Domain: <b>${ok}</b>.`,
    s1: (b2, b, ok) => `The logarithm needs x² − ${b2} &gt; 0, that is, x² &gt; ${b2}. The parabola x² − ${b2} is positive outside its roots, −${b} and ${b} (which are not included: the logarithm of 0 is not defined). Domain: <b>${ok}</b>.`,
    s2: (e, f, lo, hi, ok) => `The square root needs ${e} ≥ 0. Factor: ${e} = ${f}, with roots ${lo} and ${hi}; the parabola is positive outside them and equals 0 at them (they are included). Domain: <b>${ok}</b>.`,
    s3: (a, b, ok) => `There are two conditions: the radicand, x ≥ ${a}, and the denominator, x ≠ ${b}. The domain is the intersection: <b>${ok}</b>.`,
  },
  fu_rec_d: (eq, s1, s2, s3, a, ok) => `Solve for x: ${eq} → ${s1} → (collecting the x terms) ${s2} → ${s3}. That x exists for every y except y = ${a}, which makes the denominator 0. Range: <b>${ok}</b>.`,
  fu_rec_q: f => `What is the range of the function <b>f(x) = ${f}</b>?`,
  fu_rec_s: (k, v, z, s) => [
    `A square is never negative: ${s}² ≥ 0, so f(x) ≥ ${z}, and it reaches that value at the vertex. Range: <b>[${v}, +∞)</b>.`,
    `−(…)² is never positive, so f(x) ≤ ${v}: the vertex is a maximum. Range: <b>(−∞, ${v}]</b>.`,
    `The square root takes every value ≥ 0; adding ${v} gives f(x) ≥ ${v}. Range: <b>[${v}, +∞)</b>.`,
    `eˣ takes every positive value, but never 0; adding ${v} gives f(x) &gt; ${v}. Range: <b>(${v}, +∞)</b>.`,
    `1/(…) takes every value except 0 (the horizontal asymptote); after adding ${v}, it never equals ${v}. Range: <b>ℝ − {${v}}</b>.`,
  ][k],
  fu_sim_q: f => `What symmetry does the function <b>f(x) = ${f}</b> have?`,
  fu_sim_o: ["It is even (symmetric about the y-axis)", "It is odd (symmetric about the origin)", "It is neither even nor odd"],
  fu_sim_s: (k, m) => `Find f(−x) = ${m}. ` + [
    "It equals f(x): the function is <b>even</b> (it has only even powers of x).",
    "It equals −f(x): the function is <b>odd</b> (it has only odd powers of x).",
    "It is neither f(x) nor −f(x): the function is <b>neither even nor odd</b> (it mixes even and odd powers).",
  ][k],
  fu_sim_s2: (m, k) => `Find f(−x) = ${m}. ` + ["It equals f(x): the function is <b>even</b>.", "It equals −f(x): the function is <b>odd</b>.", "It is neither f(x) nor −f(x): the function is <b>neither even nor odd</b>."][k],
  fc_t: {
    pair: (f, g) => `f(x) = ${f} and g(x) = ${g}`,
    q0: h => `You want to write h(x) = ${h} as g(f(x)). What are f (the inner function, the one applied first) and g?`,
    s0: (inn, n) => `The first thing you do to x is compute ${inn}: that is the inner function, <b>f(x) = ${inn}</b>. Then you raise the result to the power ${n}: <b>g(x) = x<sup>${n}</sup></b>. Check: g(f(x)) = (${inn})<sup>${n}</sup> ✓.`,
    q1: f => `If f(x) = ${f} and g(x) = √x, what is the domain of g ∘ f?`,
    s1: (f, a, ok) => `(g ∘ f)(x) = √(${f}). f is defined for every x, but g needs its input, ${f}, to be ≥ 0: x ≥ ${a}. Domain: <b>${ok}</b>.`,
  },
  fu_cn_q: (op, f, g, t) => `If f(x) = ${f} and g(x) = ${g}, find <b>(${op})(${t})</b>.`,
  fu_cn_s: (p, t, pt, q, r) => `First apply ${p}: ${p}(${t}) = ${pt}. Then apply ${q}: ${q}(${pt}) = <b>${r}</b>.`,
  fu_cx_q: (op, f, g) => `If f(x) = ${f} and g(x) = ${g}, find the expression for <b>(${op})(x)</b>.`,
  fu_cx_s: (paso, r) => `${paso} = <b>${r}</b>.`,
  fu_inv_q: f => `Find the inverse function of <b>f(x) = ${f}</b>.`,
  fu_inv_s: (k, r) => [
    `Write y = f(x), solve for x, and switch the names of the variables: <b>f⁻¹(x) = ${r}</b>.`,
    `Write y = f(x), solve for x (multiply, then subtract), and switch the names: <b>f⁻¹(x) = ${r}</b>.`,
    `y = eˣ + c → eˣ = y − c → x = ln(y − c). Switching the names: <b>f⁻¹(x) = ${r}</b> (the exponential and the logarithm are inverses).`,
    `y = ln x + c → ln x = y − c → x = e^(y − c). Switching the names: <b>f⁻¹(x) = ${r}</b>.`,
    `y = a/(x − b) → x − b = a/y → x = a/y + b. Switching the names: <b>f⁻¹(x) = ${r}</b>.`,
  ][k],
  fu_inv_s2: (st, r) => `Write y = f(x) and solve for x: ${st}. Switch the names (by convention, the input variable is called x): <b>f⁻¹(x) = ${r}</b>.`,
  fu_inv_v_q: (f, y) => `If f(x) = ${f}, find <b>f⁻¹(${y})</b>.`,
  fu_inv_v_s: (f, y, t) => `f⁻¹(${y}) is the number x for which f(x) = ${y}: ${f} = ${y} → x = <b>${t}</b>.`,
  fu_tr_q: (b, g) => `The graph of <b>y = ${g}</b> is a translation of the graph of y = ${b}. How many units is it shifted? (Positive: right or up; negative: left or down.)`,
  fu_tr_f: ["Horizontal", "Vertical"],
  fu_tr_s: (h, v) => `y = f(x − h) + k is the graph of f shifted h units horizontally and k units vertically. Watch the sign inside: "x − 3" shifts right (h = 3) and "x + 3" shifts left (h = −3). Horizontal: <b>${h}</b>; vertical: <b>${v}</b>.`,
  fu_tr2_q: (b, g) => `How do you get the graph of <b>y = ${g}</b> from the graph of y = ${b}?`,
  ft_t: {
    d: (c, h, v) => `${c === -1 ? "Reflection across the x-axis" : c === 1 ? "No stretch" : c < 0 ? `Vertical stretch by a factor of ${-c} and reflection across the x-axis` : `Vertical stretch by a factor of ${c}`}; ${Math.abs(h)} ${Math.abs(h) === 1 ? "unit" : "units"} ${h > 0 ? "right" : "left"} and ${Math.abs(v)} ${Math.abs(v) === 1 ? "unit" : "units"} ${v > 0 ? "up" : "down"}`,
    s: (c, h, v) => `In y = c · f(x − h) + k, the number multiplying on the outside, c = ${c < 0 ? "−" + -c : c}, ${c === -1 ? "only changes the sign of the heights (reflection across the x-axis)" : c < 0 ? `stretches the heights (factor ${-c}), and its sign reflects them across the x-axis` : `stretches the heights (factor ${c})`}. Inside you see x ${h > 0 ? "−" : "+"} ${Math.abs(h)}: h = ${h < 0 ? "−" + -h : h}, so the graph moves ${Math.abs(h)} ${Math.abs(h) === 1 ? "unit" : "units"} to the ${h > 0 ? "right" : "left"}. The ${v > 0 ? "+" : "−"} ${Math.abs(v)} on the outside is k = ${v < 0 ? "−" + -v : v}: it moves the graph ${Math.abs(v)} ${Math.abs(v) === 1 ? "unit" : "units"} ${v > 0 ? "up" : "down"}.`,
  },
  fu_tr2_o: c => ["Reflection across the x-axis", "Reflection across the y-axis", `Vertical stretch by a factor of ${c}`, `Horizontal compression by a factor of ${c}`],
  fu_tr2_s: [
    "−f(x) changes the sign of every height: <b>reflection across the x-axis</b>.",
    "f(−x) changes the sign of every x-coordinate: <b>reflection across the y-axis</b>.",
    "c · f(x) multiplies every height by c: <b>vertical stretch</b>.",
    "f(c · x) takes at each x the value that f has at c · x: the graph shrinks toward the y-axis (<b>horizontal compression</b> by a factor of c).",
  ],
  fu_tipo_q: f => `What type of function is <b>f(x) = ${f}</b>?`,
  fu_tipo_o: ["Linear", "Quadratic", "Exponential", "Logarithmic", "Inverse variation", "Radical"],
  fu_tipo_s: [
    "The variable x appears only to the first power: a <b>linear</b> function, whose graph is a line.",
    "The highest power of x is 2: a <b>quadratic</b> function, whose graph is a parabola.",
    "The variable x is in the exponent: an <b>exponential</b> function.",
    "It is a logarithm of x: a <b>logarithmic</b> function.",
    "It is k/x (or a translation of it): <b>inverse variation</b>, whose graph is a hyperbola.",
    "The variable x is under a radical: a <b>radical</b> function.",
  ],
});
})();
