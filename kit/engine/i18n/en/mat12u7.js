/* WikiAula — texts for gen/mat12u7.js (Grade 12 · Calculus and Probability), in English (US). */
"use strict";
(function () {
const G = window.WA.I18N.en.gen;
const un = v => String(v) === "1" ? "unit" : "units";   // 1 unit², 2 units²
const S = G.m12 = G.m12 || {};
const H = () => window.WA.H;
const neg = n => n < 0 ? "−" + Math.abs(n) : String(n);
const pn = n => n < 0 ? `(${neg(n)})` : String(n);
// Integers that reach the texts as JavaScript numbers (volumes, costs): thousands comma
const n4 = v => H().n(v);
// Function names written by the generator ("sen" → "sin")
const fn = s => s.replace(/sen/g, "sin");
// Serial comma: "A and B", "A, B, and C"
const and = l => l.length < 3 ? l.join(" and ") : `${l.slice(0, -1).join(", ")}, and ${l[l.length - 1]}`;
const mi = x => /^[A-Za-z]{2,}$/.test(x) ? `\\mathit{${x}}` : x;
// Plural of "success"
const succ = k => `success${String(k) === "1" ? "" : "es"}`;
const T = {
  ord_l: "b",
  lc_bz_q: f => `Let ${f}. On which of these intervals does Bolzano's Theorem (the zero version of the Intermediate Value Theorem) guarantee that f has a zero?`,
  lc_bz_qe: (eq, f) => `To find where the equation ${eq} has a solution, move everything to one side: ${f} = 0. On which of these intervals does Bolzano's Theorem guarantee a solution?`,
  lc_bz_why: ["The function f is a sum of functions that are continuous on ℝ, so it is continuous on any closed interval", "The function f is a sum of functions that are continuous for x &gt; 0 (ln x is only defined there), so it is continuous on any interval [a, b] with a &gt; 0", "The function f is a difference of functions that are continuous on ℝ, so it is continuous on any closed interval", "The function f is a polynomial, so it is continuous on any closed interval"],
  lc_bz_s: (why, a, b, vals) => `${why}. Values at the endpoints of the options: ${vals}. Only on [${a}, ${b}] do f(${a}) and f(${b}) have opposite signs: by Bolzano's Theorem, f has at least one zero in <b>(${a}, ${b})</b>. On the other intervals, f doesn't change sign (and Bolzano's Theorem guarantees nothing).`,
  lc_bz2_q: (eq, a, b) => `To use Bolzano's Theorem (the zero version of the Intermediate Value Theorem) to show that the equation ${eq} has a solution in (${a}, ${b}), write it as f(x) = 0. What are f(${a}) and f(${b})? (Two decimal places.)`,
  lc_bz2_s: (eq, f, why, a, fa, b, fb) => `1. Move everything to one side: ${eq} becomes ${f} = 0. 2. ${why}. 3. f(${a}) = <b>${fa}</b> and f(${b}) ≈ <b>${fb}</b>: they have opposite signs. 4. By Bolzano's Theorem, there is a c ∈ (${a}, ${b}) with f(c) = 0, that is, a solution of the equation.`,
  lc_lim_q: e => `Find ${e}.`,
  lc_rf0: " (with zeros for the missing terms)",
  lc_rf: (a, cs, s1, s2, s3) => `Use synthetic division by ${a} on the coefficients ${cs}: bring down the 1; ${s1}; ${s2}; ${s3} (remainder 0)`,
  lc_ru_s: (a, rf, cq, den, lim, v) => `Substituting x = ${a} gives 0/0, so the numerator and the denominator are both divisible by (x − ${a.replace("−", "(−") + (a.startsWith("−") ? ")" : "")}). ${rf}: the quotient is ${cq}. The denominator: ${den}. Divide out the common factor: ${lim} = <b>${v}</b>.`,
  lc_lat_q: (f, a) => `Let ${f}. What are the one-sided limits at x = ${a}, first from the left and then from the right?`,
  lc_lat_o: ["+∞ and +∞", "+∞ and −∞", "−∞ and +∞", "−∞ and −∞"],
  lc_lat_s: (xa, a, k, sq) => `Substituting gives ${k}/0: the limit is infinite, and its sign depends on the sign of each factor. The numerator approaches ${k}. ` + (sq ? `The denominator is a square: it approaches 0 through positive values from both sides. ` : `The denominator, ${xa}, approaches 0 through negative values from the left (x &lt; ${a}) and through positive values from the right (x &gt; ${a}). `) + `From the left and from the right: `,
  lc_rt_s: (minus, k2, b, c, den, v) => (minus ? `If x &lt; 0, x = −√(x²), so when you divide the numerator and the denominator by x, you divide by x² inside the square root and the sign changes: ` : `If x &gt; 0, x = √(x²): divide the numerator and the denominator by x, which means dividing by x² inside the square root: `) + `the quotient is ${minus ? "−" : ""}√(${k2} + ${b}/x²)/(${den}), which approaches ${minus ? "−" : ""}√${k2}/${c.startsWith("−") ? `(${c})` : c} = <b>${v}</b>.`,
  lc_cj_s: (bx, b, v, bt, bf) => `Indeterminate form ∞ − ∞ with a square root: multiply and divide by the conjugate. (√(x² ${bx}) − x)(√(x² ${bx}) + x) = x² ${bx} − x² = ${bt}, so you get ${bt}/(√(x² ${bx}) + x). Divide by x: ${b}/(√(1 ${bf}) + 1) → ${b}/2 = <b>${v}</b>.`,
  lc_e_q: e => `The limit ${e} is an indeterminate form of type 1<sup>∞</sup>, and it equals e<sup>L</sup>. What is L?`,
  lc_e_s: (g, L) => `Use the formula for e: the limit is e<sup>L</sup> with L = lim g·(f − 1), where f is the base and g is the exponent. g·(f − 1) = ${g}. So <b>L = ${L}</b>.`,
  lc_as_eq: f => `What horizontal asymptotes does ${f} have? Enter the value of y as x → +∞ and as x → −∞.`,
  lc_as_es: (a, b, c, bc) => `As x → +∞, eˣ grows without bound: divide the numerator and the denominator by eˣ, and ${b === "0" ? a : `(${a} + ${b.startsWith("−") ? `(${b})` : b}·e<sup>−x</sup>)`}/(1 + ${c === 1 ? "" : c + "·"}e<sup>−x</sup>) → ${a}: asymptote <b>y = ${a}</b>. As x → −∞, eˣ → 0: (0 + ${b.startsWith("−") ? `(${b})` : b})/(0 + ${c}) = ${bc}: asymptote <b>y = ${bc}</b>. Study each side separately.`,
  lc_as_oq: f => `The function ${f} has a slant asymptote y = mx + b. Find m and b.`,
  lc_as_os: (m, n, y, div, den) => `${m} and ${n}. The asymptote is <b>${y}</b>. (Shortcut: by division, ${div}, and the remainder divided by ${den} approaches 0.)`,
  lc_as_rq: (f, s) => `The function ${f} has a slant asymptote y = mx + b as x → ${s}. Find m and b.`,
  lc_as_rs: (minus, bx, b, m, n) => (minus ? `As x → −∞, x is negative: √(x²) = −x. m = lim f(x)/x = lim −√(1 ${bx.replace("x", "")}/x) = <b>−1</b>. b = lim (f(x) − mx) = lim (√(x² ${bx}) + x), which is ∞ − ∞: using the conjugate, ${b}x/(√(x² ${bx}) − x), and since √(x² ${bx}) − x ≈ −2x, b = ${b}x/(−2x) = <b>${n}</b>.` : `As x → +∞: m = lim f(x)/x = lim √(1 ${bx.replace("x", "")}/x) = <b>1</b>. b = lim (√(x² ${bx}) − x): using the conjugate, ${b}x/(√(x² ${bx}) + x) → ${b}/2 = <b>${n}</b>.`) + ` Asymptote: y = ${m === 1 ? "" : "−"}x ${n.startsWith("−") ? "− " + n.slice(1) : "+ " + n}.`,
  lc_ct1_q: f => `Find a so that ${f} is continuous on all of ℝ.`,
  lc_ct1_s: (p, mult, k, a, arg) => `Each piece is continuous on its interval (the logarithm is, because ${arg} &gt; 0 when x &gt; ${p}). That leaves the point where the formula changes, x = ${p}: from the left and at the point, ${mult ? `a·e<sup>0</sup> = a` : `e<sup>0</sup> + a = 1 + a`}; from the right, ${k === "0" ? "ln 1 = 0" : `ln 1 ${k.startsWith("−") ? "− " + k.slice(1) : "+ " + k} = ${k}`}. Setting them equal, ${mult ? `<b>a = ${a}</b>` : `1 + a = ${k} → <b>a = ${a}</b>`}.`,
  lc_ct_q: f => `Find a and b so that ${f} is continuous on all of ℝ.`,
  lc_ct_s: (q, pq, q2b, one, K, b, p, pp, pb, p2, bp2, a) => `Each piece is continuous; you still need to check the points where the formula changes, where both one-sided limits and the value of f must agree. At x = ${q}: from the left (piece b·x²), b·${pq}² = ${q2b}; from the right and at the point, ${K}. Setting them equal, ${one ? `<b>b = ${b}</b>` : `${q2b} = ${K} → <b>b = ${b}</b>`}. At x = ${p}: from the left (piece x + a), ${p} + a; from the right and at the point, b·${pp}² = ${pb}·${p2} = ${bp2}. Setting them equal, ${p} + a = ${bp2} → <b>a = ${a}</b>.`,
  dv_der_q: f => `Find a and b so that ${f} is differentiable on all of ℝ.`,
  dv_der_s: (c, pc, c2, k, b, bck, v, a) => `First, continuity at x = ${c} (differentiable implies continuous): from the left, ${pc}² + a = ${c2} + a; from the right, b·${pc}${k}. Then differentiability: f′(x) = 2x on the left and b on the right, so 2·${pc} = b → <b>b = ${b}</b>. Plug b into the continuity equation: ${c2} + a = ${bck} = ${v} → <b>a = ${a}</b>.`,
  dv_derexp_s: (c0, ek, k, ka, eqb, b) => `First, continuity at x = 0: from the left, a·e<sup>0</sup> = a; from the right, 0 + 0 + ${c0.startsWith("−") ? "(" + c0 + ")" : c0} = ${c0}. So <b>a = ${c0}</b>. Then differentiability: f′(x) = ${k}a·e<sup>${ek}</sup> on the left (chain rule) and 2x + b on the right; at x = 0, ${ka} = 0 + b, so ${eqb} → <b>b = ${b}</b>.`,
  dv_dep_f: ["Side length of the base (m)", "Height (m)"],
  dv_abs_q: (f, x0) => `Is ${f} differentiable at x = ${x0}?`,
  dv_abs_s: [
    (k, k2, k2x) => `Remove the absolute value by looking at the sign of the expression inside near x = ${k}: x² − ${k2} is negative on the left and positive on the right. From the left, f(x) = ${k2} − x² and f′(${k}⁻) = −2·${k} = −${k2x}; from the right, f(x) = x² − ${k2} and f′(${k}⁺) = ${k2x}. The one-sided derivatives are different (there is a corner): <b>no</b>, f is not differentiable.`,
    (k, k2, k2x) => `To the left of ${k}, |x − ${k}| = −(x − ${k}) and f(x) = −(x − ${k})², with f′(x) = −2(x − ${k}) → 0; to the right, f(x) = (x − ${k})², with f′(x) = 2(x − ${k}) → 0. Both one-sided derivatives equal 0: <b>yes</b>, f is differentiable (it is continuous and has no corner).`,
    (k, k2, k2x) => `Near x = 0, x² − ${k2} is negative (it equals −${k2} at 0), so f(x) = ${k2} − x² on a whole neighborhood of 0, and that is a polynomial: <b>yes</b>, f is differentiable, with f′(0) = 0. (The only questionable points are x = ±${k}, where the expression inside equals 0.)`],
  dv_rp_q: (f, p, L) => `Find a, b, and c so that ${f} satisfies the hypotheses of Rolle's Theorem on [0, ${L}].`,
  dv_rp_s: (p, L, p2, p2x, a, b, c, x0) => `You need three conditions. Continuity at x = ${p}: ${p2} + ${p === 1 ? "" : p}a = ${p === 1 ? "" : p}b + c. Differentiability at x = ${p}: f′ is 2x + a on the left and b on the right, so ${p2x} + a = b. And f(0) = f(${L}): 0 = ${L}b + c. Plug b and c = −${L}b into the first equation and solve: <b>a = ${a}</b>, <b>b = ${b}</b>, and <b>c = ${c}</b>. Then, for x &lt; ${p}, f′(x) = 2x + a equals 0 at ${x0}, which is inside (0, ${L}): that is the point Rolle's Theorem guarantees.`,
  dv_hip_q: (f, a, b) => `Which hypothesis of Rolle's Theorem fails for ${f} on [${a}, ${b}]?`,
  dv_hip_o: ["It is not continuous on the interval", "It is not differentiable on the interval", "f(a) ≠ f(b)", "None: all of them hold"],
  dv_hip_s: [
    (k, a, b) => `f(${a}) = f(${b}) and f is continuous (the absolute value function is), but at x = ${k} it has a corner: the one-sided derivatives are −1 and 1. <b>Differentiability</b> fails.`,
    (k, a, b) => `At x = ${k}, which is inside [${a}, ${b}], the denominator equals 0: f is not defined there, and it approaches +∞. <b>Continuity</b> fails (and Rolle's Theorem guarantees nothing, even though f(${a}) = f(${b})).`,
    (k, a, b, fa, fb) => `It is a polynomial, so it is continuous and differentiable; but f(${a}) = ${fa} and f(${b}) = ${fb} are different: <b>f(a) = f(b)</b> fails.`,
    (k, a, b, fa, fb, v, fd) => `It is a polynomial (continuous and differentiable), and f(${a}) = f(${b}) = ${v}: <b>all</b> of them hold. By Rolle's Theorem, there is a c with f′(c) = 0: ${fd} equals 0 at the vertex of the parabola, which is inside the interval.`],
  dv_nsol_q: e => `How many real solutions does the equation ${e} have?`,
  dv_nsol_s: (m3, m, mm, fa, mp, fb, three, q) => `Let f(x) = x³ − ${m3}x ${q}: f′(x) = 3x² − ${m3} equals 0 only at x = ${mm} and x = ${mp}. By Rolle's Theorem, between two zeros of f there would be a zero of f′, so f has <b>at most 3</b> zeros, one in each interval (−∞, ${mm}), (${mm}, ${mp}), and (${mp}, +∞). f(${mm}) = ${fa} and f(${mp}) = ${fb}. ` + (three ? `f(${mm}) &gt; 0 &gt; f(${mp}), and f goes from −∞ to +∞: by Bolzano's Theorem, there is a zero in each interval. <b>3 solutions</b>.` : `Both have the same sign, so f changes sign on only one of the intervals (Bolzano's Theorem) and is never 0 on the others (it is monotonic on each one): <b>1 solution</b>.`),
  dv_tvm_q: (f, a, b) => `For ${f} on [${a}, ${b}], find the point c guaranteed by the Mean Value Theorem.`,
  dv_tvm_s: (a, b, chord, m, fd, eq, c, extra, e = "=") => `Hypotheses: f is a polynomial, so it is continuous on [${a}, ${b}] and differentiable on (${a}, ${b}). Slope of the secant line: (f(${b}) − f(${a}))/(${b} − ${a.startsWith("−") ? `(${a})` : a}) = ${chord} = ${m}. Since ${fd}, look for c with f′(c) = ${m}: ${eq} → <b>c ${e} ${c}</b>, which is in (${a}, ${b}).${extra ? " " + extra : ""}`,
  dv_tvm_par: "(For a parabola, c is always the midpoint of the interval.)",
  dv_tvm_cub: (b, c) => `(The negative root, c ≈ −${c}, is outside the interval.)`,
  dv_dec: " (Round to two decimal places if the answer isn't exact.)",
  dv_tvm_raiz: (a, b, chord, m, sc, c) => `Hypotheses: √x is continuous on [${a}, ${b}] and differentiable on (${a}, ${b}) (it only fails at x = 0, which is not inside). Slope of the secant line: (√${b} − √${a})/(${b} − ${a}) = ${chord} = ${m}. Since f′(x) = 1/(2√x), look for c with 1/(2√c) = ${m}: 2√c = ${m.replace("1/", "")}, √c = ${sc} → <b>c = ${c}</b>, which is in (${a}, ${b}).`,
  dv_rolle_q: (f, a, b) => `The function ${f} satisfies f(${a}) = f(${b}). Find the point c in (${a}, ${b}) guaranteed by Rolle's Theorem.`,
  dv_rolle_s: (a, b, fd, eq, c) => `Hypotheses: f is a polynomial (continuous on [${a}, ${b}] and differentiable on (${a}, ${b})), and f(${a}) = f(${b}). By Rolle's Theorem, there is a c with f′(c) = 0: ${fd}, and ${eq} → <b>c = ${c}</b>, which is in (${a}, ${b}).`,
  dv_lh_q: e => `Find ${e}.`,
  dv_lhe_q: e => `The limit ${e} is an indeterminate form of type 1<sup>∞</sup>, and it equals e<sup>L</sup>. Find L by taking the natural log.`,
  dv_lh2_s: [
    k => k === 1 ? `This is 0·∞. Move x to the denominator and keep the logarithm in the numerator (it is easy to differentiate): x·ln x = ln x / (1/x), which is ∞/∞. By L'Hôpital's Rule: (1/x)/(−1/x²) = −x → <b>0</b>.` : `This is 0·∞. Move the power to the denominator and keep the logarithm in the numerator (it is easy to differentiate): x<sup>${k}</sup>·ln x = ln x / x<sup>−${k}</sup>, which is ∞/∞. By L'Hôpital's Rule: (1/x)/(−${k}x<sup>−${k + 1}</sup>) = −x<sup>${k}</sup>/${k} → <b>0</b>.`,
    () => `This is ∞ − ∞: use a common denominator, (eˣ − 1 − x)/(x(eˣ − 1)), which is 0/0. By L'Hôpital's Rule: (eˣ − 1)/(eˣ − 1 + x·eˣ), which is 0/0 again. Apply it once more: eˣ/(2eˣ + x·eˣ) → <b>1/2</b>.`,
    (a, ax, a2, L) => `If the limit is e<sup>L</sup>, L is the limit of the natural log: ln((cos ${ax})<sup>1/x²</sup>) = ln(cos ${ax})/x², which is 0/0. By L'Hôpital's Rule: (−${a === 1 ? "" : a}sin ${ax}/cos ${ax})/(2x) = −${a === 1 ? "" : a}tan ${ax}/(2x), which is 0/0 again. Apply it once more: −${a2}/(cos² ${ax}·2) → −${a2}/2. <b>L = ${L}</b>.`],
  dv_lhp_qa: e => `For what value of a is ${e} finite?`,
  dv_lhp_qv: e => `Given that a is the value that makes ${e} finite, find the limit.`,
  dv_lhp_s: (ex, k, kc, v) => `Substituting x = 0, the numerator is ${ex ? "1 + 0 − 1" : "ln 1 + 0"} = 0 for any a: it is 0/0. By L'Hôpital's Rule: (${ex ? `${kc === "1" ? "" : kc}e<sup>${kc === "1" ? "" : kc}x</sup>` : `${kc}/(1 + ${kc === "1" ? "" : kc}x)`} + a)/(2x). The denominator approaches 0 and the numerator approaches ${kc} + a: if that is not 0, the limit is infinite. For the limit to be finite, you need 0/0 again: <b>a = −${k}</b>. With a = −${k}, apply L'Hôpital's Rule again: ${ex ? `${k * k === 1 ? "" : k * k}e<sup>${kc === "1" ? "" : kc}x</sup>/2 → ${k * k}/2` : `(−${k * k}/(1 + ${kc === "1" ? "" : kc}x)²)/2 → −${k * k}/2`}: the limit is <b>${v}</b>.`,
  dv_lh_s: [
    (num, b, end) => `Indeterminate form 0/0. By L'Hôpital's Rule, differentiate the numerator and the denominator: ${b === "1" ? num : `(${num})/${b}`} → ${end}.`,
    (num, b, end) => `Indeterminate form 0/0. By L'Hôpital's Rule, differentiate the numerator and the denominator: ${b === "1" ? num : `(${num})/${b}`} → ${end}.`,
    (num, b, end) => `Indeterminate form 0/0 (ln 1 = 0). By L'Hôpital's Rule: the derivative of the numerator is ${num}, and the derivative of the denominator is ${b}: ${b === "1" ? num : `(${num})/${b}`} → ${end}.`,
    (s1, c2, end) => `Indeterminate form 0/0. By L'Hôpital's Rule: ${s1}/(2x), which is still 0/0; apply it again: ${c2}/2 → ${end}.`,
    (end) => `Indeterminate form 0/0. Apply L'Hôpital's Rule three times: (1 − cos x)/(3x²) → sin x/(6x) → cos x/6 → ${end}.`,
    (chain, n, end) => `Indeterminate form ∞/∞. Apply L'Hôpital's Rule ${["", "once", "twice", "three times", "four times"][n] || `${n} times`}: ${chain}. The numerator becomes a constant and the denominator eˣ grows without bound: → ${end}.`,
    (b, a, end) => `Indeterminate form 0/0 (ln 1 = 0). By L'Hôpital's Rule: 2x / (1/(x − ${b})) = 2x·(x − ${b}) → 2·${a}·1 = ${end}.`],
  dv_caja_min: v8 => ` Check: S″(x) = 2 + ${n4(v8)}/x³ &gt; 0 for x &gt; 0, so it is a <b>minimum</b>.`,
  dv_cajat_q: V => `You want to make a box <b>with a lid</b> that has a square base and a volume of ${n4(V)} cm³, using as little material as possible. What dimensions should it have?`,
  dv_cajat_s: (V, V4, x, V8) => `With side length x and height h: x²h = ${n4(V)}, so h = ${n4(V)}/x². Surface area with the lid: S(x) = 2x² + 4xh = 2x² + ${n4(V4)}/x. S′(x) = 4x − ${n4(V4)}/x² = 0 → x³ = ${n4(V)} → <b>x = ${x} cm</b> and <b>h = ${n4(V)}/${x * x} = ${x} cm</b>: it is a cube. Check: S″(x) = 4 + ${n4(V8)}/x³ &gt; 0, so it is a minimum.`,
  dv_dep_q: (V, pb, pp) => `An open-top tank with a square base must hold ${n4(V)} m³. The material for the base costs $${pb} per m², and the material for the sides costs $${pp} per m². What dimensions minimize the cost?`,
  dv_dep_s: (V, pb, pp, c4, pb2, x3, x, h, c8) => `With side length x and height h: x²h = ${n4(V)}, so h = ${n4(V)}/x². Cost: C(x) = ${pb}·x² + ${pp === 1 ? "" : `${pp}·`}4xh = ${pb}x² + ${n4(c4)}/x. C′(x) = ${pb2}x − ${n4(c4)}/x² = 0 → x³ = ${n4(c4)}/${pb2} = ${x3} → <b>x = ${x} m</b> and <b>h = ${n4(V)}/${x * x} = ${h} m</b>. Check: C″(x) = ${pb2} + ${n4(c8)}/x³ &gt; 0, so it is a minimum.`,
  dv_min: "minimum", dv_max: "maximum",
  dv_es1_q: f => `For ${f}, find the x-coordinate of its relative extremum and the x-coordinate of its inflection point.`,
  dv_es1_f: ["Extremum (x)", "Inflection point (x)"],
  dv_es1_s: (kx, pk, t1, t2, kc, e1, e2, tipo) => `Product rule and chain rule: f′(x) = e<sup>${kx}</sup> + x·${pk}e<sup>${kx}</sup> = (${t1})·e<sup>${kx}</sup>. Since the exponential is never 0, f′ = 0 only if ${t1} = 0: extremum at <b>x = ${e1}</b>. Differentiate again: f″(x) = ${pk}e<sup>${kx}</sup> + (${t1})·${pk}e<sup>${kx}</sup> = ${kc}(${t2})·e<sup>${kx}</sup>, which changes sign where ${t2} = 0: inflection point at <b>x = ${e2}</b>. (At the extremum, f″ has the sign of ${kc ? (kc === "−" ? "−1" : kc) : "1"}, so it is a ${tipo}.)`,
  dv_es2_q: f => `Find the x-coordinates of the relative maximum and the relative minimum of ${f}.`,
  dv_es2_f: ["Maximum (x)", "Minimum (x)"],
  dv_es2_s: (d, fd, xmax, xmin, as) => `Domain: ℝ except x = ${d} (vertical asymptote). Quotient rule: ${fd}. f′ = 0 where the numerator equals 0: x = ${xmax} and x = ${xmin}. Sign of f′ (the denominator is positive): + to the left of ${xmax}, − between ${xmax} and ${xmin} (excluding x = ${d}), and + to the right of ${xmin}. Maximum at <b>x = ${xmax}</b> and minimum at <b>x = ${xmin}</b>. (It also has the slant asymptote ${as}.)`,
  dv_es3_q: (p, P) => `Find a, b, and c so that f(x) = x³ + ax² + bx + c has an inflection point at x = ${p} and a relative extremum at ${P}.`,
  dv_es3_s: (p, pp, a, q, pq, e2, b, e3, c, f2, min) => `f′(x) = 3x² + 2ax + b and f″(x) = 6x + 2a. Inflection point at x = ${p}: f″(${p}) = 6·${pp} + 2a = 0 → <b>a = ${a}</b>. Extremum at x = ${q}: f′(${q}) = 0, that is, ${e2} → <b>b = ${b}</b>. The point is on the graph: f(${q}) = ${e3} → <b>c = ${c}</b>. Check: f″(${q}) = ${f2} ${min ? "&gt; 0, so it is a minimum" : "&lt; 0, so it is a maximum"}.`,
  dv_tg_q: (f, x0) => `Find the tangent line to the graph of ${f} at x = ${x0}. Write it in the form y = mx + b.`,
  dv_tg_s: (x0, y0, fd, m, pt, y) => `Point: f(${x0}) = ${y0}. Slope: ${fd}, so m = f′(${x0}) = ${m}. Line: ${pt}, that is, <b>${y}</b>.`,
  dv_op1_q: k => `Which point on the parabola y = x² is closest to the point A(0, ${k})? Enter the positive x-coordinate.`,
  dv_op1_s: (k, s2, s, ds, d0) => `Any point on the parabola has the form P(x, x²). Its distance to A is √(x² + (x² − ${k})²); minimize its square instead, which has its minimum at the same points and avoids the square root: D(x) = x² + (x² − ${k})². D′(x) = 2x + 4x(x² − ${k}) = 2x(2x² − 2·${k} + 1) = 0 → x = 0 or x² = ${s2}, x = ±${s}. D(±${s}) = ${s2} + 0.25 = ${ds} and D(0) = ${d0}. Since D(x) → +∞ as x → ±∞, the smaller of these values is the absolute minimum: <b>x = ${s}</b> (and its mirror image, −${s}).`,
  dv_op2_q: f => `A rectangle has two vertices on the x-axis and the other two on the parabola ${f}. What is its maximum area?`,
  dv_op2_s: (c, s2, s, h, A) => `By symmetry, the vertices are (±x, 0) and (±x, ${c} − x²), with 0 &lt; x &lt; √${c}. Area: A(x) = 2x·(${c} − x²) = ${2 * c}x − 2x³. A′(x) = ${2 * c} − 6x² = 0 → x² = ${s2}, x = ${s}. A″(x) = −12x &lt; 0, so it is a maximum. Base 2·${s} = ${2 * s}, height ${c} − ${s2} = ${h}: <b>A = ${A}</b> units².`,
  dv_op3_q: (h, L, p1, p2) => `House A is ${h} km from a straight shoreline; tank B is on the shore, ${L} km from the point P on the shore closest to A. The pipe runs underwater from A to a point Q on the shore (${p1} thousand dollars per km) and over land from Q to B (${p2} thousand dollars per km). How far from P should Q be to minimize the cost, and what is that cost (in thousands of dollars)?`,
  dv_op3_f: ["Distance PQ (km)", "Cost (thousands of dollars)"],
  dv_op3_s: (p1, p2, h, L, eq, x, C0, Cm, CL) => `Let x = PQ, with 0 ≤ x ≤ ${L}: the underwater section is √(x² + ${h * h}) (Pythagorean Theorem) and the land section is ${L} − x. C(x) = ${p1}√(x² + ${h * h}) + ${p2}(${L} − x). C′(x) = ${p1}x/√(x² + ${h * h}) − ${p2} = 0 → ${p1}x = ${p2}√(x² + ${h * h}) → squaring both sides, ${eq} → x = ${x}. Compare with the endpoints of the interval: C(0) = ${C0}, C(${x}) = ${Cm}, C(${L}) ≈ ${CL}. Minimum: <b>x = ${x} km</b>, with a cost of <b>${Cm}</b> thousand dollars.`,
  dv_caja_q: V => `You want to make an open-top box with a square base and a volume of ${n4(V)} cm³, using as little material as possible. What dimensions should it have?`,
  dv_caja_f: ["Side length of the base (cm)", "Height (cm)"],
  dv_caja_s: (V, V4, x, h) => `With side length x and height h: x²h = ${n4(V)}, so h = ${n4(V)}/x². Surface area: S(x) = x² + 4xh = x² + ${n4(V4)}/x. S′(x) = 2x − ${n4(V4)}/x² = 0 → x³ = ${n4(V4 / 2)} → <b>x = ${x} cm</b> and <b>h = ${H().dec(h)} cm</b>.`,
  in_q: e => `Find ${e}.`,
  in_hint: "Enter an antiderivative (you can add + C): x^3/3, ln|x − 2|, e^(2x)/2, −cos(3x)/3, arctan(x)…",
  in_inm_pot: (a, n, n1, r) => `Basic integral of a power (power rule), ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C, with the constant ${a} pulled out front: ${a === "1" ? "" : a === "−1" ? "−" : a + "·"}x<sup>${n1}</sup>/${n1} = ${r}.`,
  in_inm_poli: "Basic integral of a polynomial: integrate term by term with ∫xⁿ dx = xⁿ⁺¹/(n + 1) (increase the exponent by 1 and divide by the new exponent).",
  in_inm_log: a => `∫(1/x) dx = ln|x| + C, with the constant ${a} pulled out front.`,
  in_inm_exp: (a, k, c) => `∫e<sup>kx</sup> dx = e<sup>kx</sup>/k + C: differentiating e<sup>kx</sup> gives an extra factor of k, so you make up for it by dividing. With the constant: ${a}/${k.startsWith("−") ? `(${k})` : k} = ${c}.`,
  in_inm_lin: (k, f, g) => f === "exp" ? `Linear argument: ∫e<sup>ax + b</sup> dx = e<sup>ax + b</sup>/a + C (differentiating gives an extra factor of ${k}, so you make up for it by dividing by ${k}).` : `Linear argument: ∫${fn(f)}(ax + b) dx = ${fn(g)}(ax + b)/a + C. Differentiating ${fn(g).replace("−", "")}(${k}x + b) gives an extra factor of ${k} (chain rule), so divide by ${k}.`,
  in_inm_raiz: (a, c) => `√x = x<sup>1/2</sup>: ∫x<sup>1/2</sup> dx = x<sup>3/2</sup>/(3/2) = (2/3)·x<sup>3/2</sup>. With the constant: ${a}·(2/3) = ${c}.`,
  in_inm_atg: a => `Basic integral (arctangent): ∫1/(1 + x²) dx = arctan x + C${a === 1 ? "" : `, with the constant ${a} pulled out front`}.`,
  in_inm_ax: b => `Basic integral of aˣ: ∫aˣ dx = aˣ/ln a + C, because (aˣ)′ = aˣ·ln a. Here a = ${b}.`,
  in_cv_s: (u, du, sub, I, pos) => `u-substitution: ${u}, so ${du} and ${sub}. In terms of u, the integral becomes ${I} + C${pos || ""}. Go back to x:`,
  in_cv_pos: " (here the expression inside is always positive, so you don't need the absolute value)",
  in_pp_s: (u, du, dv, v, rest) => `Integration by parts, ∫u dv = uv − ∫v du. In two columns: ${u} → differentiate → ${du}; ${dv} → integrate → ${v} (one antiderivative, without + C). You get ${rest}, and that integral is a basic one.`,
  in_pp_dos: "Integration by parts <b>twice</b>. First, with u = x² (du = 2x dx) and dv = eˣ dx (v = eˣ): ∫x²eˣ dx = x²eˣ − ∫2x·eˣ dx. Second, with u = 2x (du = 2 dx) and dv = eˣ dx: ∫2x·eˣ dx = 2x·eˣ − ∫2eˣ dx = 2x·eˣ − 2eˣ. Putting it together, x²eˣ − 2x·eˣ + 2eˣ:",
  in_pp_cic: "<b>Cyclic</b> integration by parts. Call the integral I. With u = sin x (du = cos x dx) and dv = eˣ dx (v = eˣ): I = eˣ sin x − ∫eˣ cos x dx. Again, with u = cos x (du = −sin x dx) and dv = eˣ dx: ∫eˣ cos x dx = eˣ cos x − ∫eˣ(−sin x) dx = eˣ cos x + I. So I = eˣ sin x − eˣ cos x − I, and solving for I, 2I = eˣ(sin x − cos x):",
  in_ra_log: (a, d) => `Basic logarithmic integral: ∫a/(x − b) dx = a·ln|x − b| + C, with a = ${a} and the denominator ${d}.`,
  in_ra_fac: (a, b, f) => `The denominator equals 0 at x = ${a} and x = ${b} (by solving the quadratic equation), so ${f}. `,
  in_ra_ab: (dec, eq, a, A, b, B) => `Partial fractions: ${dec}. Clearing the denominators, ${eq}. Letting x = ${a}: <b>A = ${A}</b>; letting x = ${b}: <b>B = ${B}</b>. Each fraction gives a logarithm:`,
  in_ra_div: d => `The degree of the numerator is not less than the degree of the denominator: divide first, ${d}, and integrate each term.`,
  in_ra_dob: (dec, eq, k, I) => `Repeated root: ${dec}. Clearing the denominators, ${eq}; comparing coefficients, A = 1 and B = ${k}. The first term gives a logarithm and the second is a power: ${I}.`,
  in_ra_atg: (k, k2) => k === 1 ? "The denominator has no real roots: it is the arctangent basic integral, ∫1/(x² + 1) dx = arctan x + C." : `The denominator has no real roots: factor out ${k2} to get “something squared plus 1,” x² + ${k2} = ${k2}[(x/${k})² + 1]. With u = x/${k} (dx = ${k} du): (1/${k2})·∫${k} du/(u² + 1) = (1/${k})·arctan u + C.`,
  in_met_q: e => `Which method would you use to find ${e}?`,
  in_met_o: ["Basic integral (or almost: splitting it up or adjusting a constant)", "u-substitution", "Integration by parts", "Rational function: partial fractions (or division)"],
  in_met_s: [
    "It is a function from the table of basic integrals, or a sum of them, with at most a linear argument: it is a <b>basic integral</b>.",
    "It contains a function and its derivative (up to a constant factor): let u be the “inside” function and use <b>u-substitution</b>.",
    "It is a product of two different types of functions (a polynomial times an exponential, a sine, or a logarithm; an exponential times a sine) or a logarithm or an arctangent on its own: use <b>integration by parts</b>.",
    "It is a quotient of polynomials: if the degree of the numerator is greater than or equal to the degree of the denominator, divide; otherwise, factor the denominator and use <b>partial fractions</b>."],
  id_br_q: e => `Find ${e}.`,
  id_dec: " (Two decimal places.)",
  id_br_s: (F, b, a, Fb, Fa, d, v, ng) => `Fundamental Theorem of Calculus, Part 2: an antiderivative is ${F}. F(${b}) = ${Fb} and F(${a}) = ${Fa}${ng ? ` (watch the signs when you substitute a negative number!)` : ""}. The integral equals F(${b}) − F(${a}) = ${d} = <b>${v}</b>.`,
  id_abs_s: (c, I, v1, v2, v) => `Remove the absolute value by splitting the integral at x = ${c}, where the expression inside equals 0: to the left it is negative (so change its sign), and to the right it is positive. ${I}. The first integral equals ${v1} and the second equals ${v2} (they are areas of triangles). Total: <b>${v}</b>.`,
  id_trs: [
    (a, m, r) => `An antiderivative of ${a}/x is ${a === "1" ? "" : a === "−1" ? "−" : a + "·"}ln x (on [1, ${m === 1 ? "e" : `e<sup>${m}</sup>`}], x is positive). F(${m === 1 ? "e" : `e<sup>${m}</sup>`}) − F(1) = ${a.startsWith("−") ? `(${a})` : a}·${m} − ${a.startsWith("−") ? `(${a})` : a}·0 = <b>${r}</b>, because ln ${m === 1 ? "e" : `e<sup>${m}</sup>`} = ${m} and ln 1 = 0.`,
    (a, k, r) => `An antiderivative is ${a === 1 ? "" : a}e<sup>${k === 1 ? "" : k}x</sup>${k === 1 ? "" : `/${k}`}. F(1) − F(0) = ${a === 1 ? "" : a}${k === 1 ? "(e − 1)" : `(e<sup>${k}</sup> − 1)/${k}`} ≈ <b>${r}</b>.`,
    (a, half) => `An antiderivative is −${a === 1 ? "" : a}cos x. ${half ? `F(π/2) − F(0) = −${a === 1 ? "" : a}·0 − (−${a === 1 ? "" : a}·1) = <b>${a}</b>` : `F(π) − F(0) = −${a === 1 ? "" : a}·(−1) − (−${a === 1 ? "" : a}·1) = ${a} + ${a} = <b>${2 * a}</b>`}.`,
    () => `Integration by parts (u = x, dv = eˣ dx): an antiderivative is x·eˣ − eˣ = eˣ(x − 1). F(1) − F(0) = e·0 − (1·(−1)) = <b>1</b>.`,
    (b, b2, r) => `u-substitution with u = x² + 1 (du = 2x dx): an antiderivative is ln(x² + 1). F(${b}) − F(0) = ln ${b2} − ln 1 = ln ${b2} ≈ <b>${r}</b>.`],
  id_fu_q: f => `Find the x-coordinates of the relative maximum and the relative minimum of ${f}.`,
  id_fu_s: (Fp, h, a, b) => `By the Fundamental Theorem of Calculus, ${Fp} (replace t with x; you don't need to evaluate the integral). It equals 0 at x = ${a} and x = ${b}${h ? `, because ${h} is always positive` : ""}. Sign of F′: + before ${a}, − between ${a} and ${b}, and + after ${b}. F changes from increasing to decreasing at x = ${a}: <b>maximum at x = ${a}</b>; and from decreasing to increasing at x = ${b}: <b>minimum at x = ${b}</b>.`,
  id_fc_q: (G, x0) => `Let ${G}. Find G′(${x0}).`,
  id_fc_s: (A, Ap, Gp, x0, cnt, v) => `G is a composite function: G(x) = A(x²), with ${A}. By the Fundamental Theorem of Calculus, ${Ap}. By the chain rule, ${Gp}. At x = ${x0}: ${cnt} = <b>${v}</b>.`,
  id_ar_q: f => `Find the area of the region bounded by the curve ${f} and the x-axis.`,
  id_ar_s: (a, b, I, above, v) => `The curve crosses the x-axis at x = ${a} and x = ${b}, and between them it is ${above ? "above" : "below"} the axis. Evaluate the integral: ${I}. The area is its absolute value: <b>${v}</b> ${un(v)}².`,
  id_ar2_q: (f, g) => `Find the area of the region bounded by ${f} and ${g}.`,
  id_ar2_s: (a, b, I, v) => `They intersect where x² equals the line: x = ${a} and x = ${b}. Between them the line is on top, so integrate “line minus parabola”: ${I} = <b>${v}</b> ${un(v)}².`,
  id_cub_s: (k, k2, P, h, v, mh) => `x³ − ${k2 === 1 ? "" : k2}x = x(x − ${k})(x + ${k}) crosses the axis at x = −${k}, 0, and ${k}: there are <b>two regions</b>, one above the axis and one below it. An antiderivative is ${P}. From −${k} to 0 the integral equals ${h}, and from 0 to ${k} it equals ${mh}: if you integrated from −${k} to ${k} all at once, you would get 0. Add the absolute values: <b>${v}</b> ${un(v)}².`,
  id_sen_q: (f, b) => `Find the area of the region bounded by ${f} and the x-axis between x = 0 and x = ${b}.`,
  id_sen_s: b => `sin x changes sign at every multiple of π: ${b === 1 ? "between 0 and π there is one region, above the axis" : `there are ${b} regions, alternately above and below the axis`}. On each one, |∫sin x dx| = |−cos x| evaluated between its endpoints = 2. Total area: ${b}·2 = <b>${2 * b}</b> ${un(2 * b)}².${b > 1 ? ` (The integral from 0 to ${b}π, without splitting it, would give ${b % 2 ? 2 : 0}.)` : ""}`,
  id_ln_q: (f, x) => `Find the area of the region bounded by ${f}, the x-axis, and the line ${x}.`,
  id_ln_s: (k, m, r) => `${k === 1 ? "ln x" : `${k} ln x`} equals 0 at x = 1 and is positive to the right: the region goes from 1 to e${m === 1 ? "" : `<sup>${m}</sup>`}. An antiderivative of ln x, using integration by parts, is x ln x − x. Area = ${k === 1 ? "" : `${k}·`}[x ln x − x] evaluated from 1 to e${m === 1 ? "" : `<sup>${m}</sup>`} = ${k === 1 ? "" : `${k}·`}(${m === 1 ? "(e − e)" : "(2e² − e²)"} − (0 − 1)) ${m === 1 ? "=" : "≈"} <b>${r}</b> ${un(r)}².`,
  id_tg_q: p => `Find the area of the region bounded by the parabola y = x², its tangent line at x = ${p}, and the x-axis.`,
  id_tg_s: (p, tg, half, a1, a2, v) => `Tangent line at x = ${p}: f(${p}) = ${p * p} and f′(${p}) = ${2 * p}, so ${tg}, which crosses the x-axis at x = ${half}. The region goes from 0 to ${p}: it is the area under the parabola, ∫₀<sup>${p}</sup> x² dx = ${a1}, minus the triangle under the tangent line between ${half} and ${p}, whose area is ${a2}. Area: ${a1} − ${a2} = <b>${v}</b> ${un(v)}².`,
  id_par_q: A => `For what value of a &gt; 0 is the area of the region bounded by y = x² and y = ax equal to ${A}?`,
  id_par_s: (A, a3, a) => `x² = ax at x = 0 and x = a, and between them the line is on top: area = ∫₀<sup>a</sup> (ax − x²) dx = a³/2 − a³/3 = a³/6. Setting a³/6 = ${A}, you get a³ = ${a3} and <b>a = ${a}</b>.`,
  id_vol_q: (f, a, b) => `Find the volume of the solid generated by rotating ${f} about the x-axis between x = ${a} and x = ${b}. Write the result as k·π: what is k?`,
  id_vol_s: (I, v) => `Disk method, V = π∫f(x)² dx: ${I} = <b>${v}</b>.`,
  id_pr_q: (data, e) => `Given that ${data}, find ${e}.`,
  id_pr_s: [(p, q, r) => `Additivity over intervals: ${neg(p)} + ${pn(q)} = <b>${neg(r)}</b>.`, (p, q, r, e) => `Swapping the limits of integration changes the sign of the integral, and by additivity: ${e} = −(${neg(p)} + ${pn(q)}) = <b>${neg(r)}</b>.`, () => "If both limits of integration are equal, the integral is <b>0</b>.", (p, q, r) => `Constants can be pulled out of the integral: 3·${pn(p)} = <b>${neg(r)}</b>.`],
  pr_maq: ["machine A", "machine B", "machine C"],
  pr_desc: (m, p, d) => `${m} makes ${p}% of the parts, and ${d}% of them are defective`,
  pr_tot_q: d => `In a factory, ${d}. You choose a part at random. What is the probability that it is defective? (Round to the nearest thousandth if necessary.)`,
  pr_tot_s: (steps, pre, t, v, exact) => `Tree diagram: paths that lead to a defective part (D): ${steps}. Law of Total Probability (add the paths): ${pre} = ${exact ? `<b>${t}</b>` : `${t} ≈ <b>${v}</b>`}.`,
  pr_bay_q: (d, m) => `In a factory, ${d}. You choose a part at random, and it is defective. What is the probability that it was made by ${m}? (Round to the nearest ten-thousandth if necessary.)`,
  pr_bay_s: (steps, sum, L, pm, pd, path, t, v, exact) => `Tree diagram: paths that lead to a defective part (D): ${steps}. ${sum}. Bayes' Theorem (the path through ${L} divided by the sum of all the paths): P(${L} | D) = P(${L})·P(D | ${L})/P(D) = ${pm}·${pd}/${t} = ${path}/${t} ${exact ? "=" : "≈"} <b>${v}</b>.`,
  pr_ms_q: (n, p) => `A random variable X has a binomial distribution B(${n}, ${p}). What are the mean and the standard deviation of the normal distribution that approximates it?`,
  pr_ms_s: (n, p, mu, sd, q, npq) => `μ = n·p = ${n}·${p} = <b>${mu}</b> and σ = √(n·p·q) = √(${n}·${p}·${q}) = √${H().dec(npq)} = <b>${sd}</b>.`,
  ap_min: 10,   // normal approximation: np ≥ 10 and n(1 − p) ≥ 10, as in AP Statistics (gen/mat12u7.js reads S.m12.ap_min; es: 5)
  pr_ok_q: (n, p) => `Can you approximate the binomial distribution B(${n}, ${p}) with a normal distribution?`,
  pr_ok_s: (n, p, np, nq, ok) => `The conditions are n·p ≥ 10 and n(1 − p) ≥ 10. n·p = ${n}·${p} = ${np} and n(1 − p) = ${nq}: ` + (ok ? "both conditions hold, so <b>yes</b>." : "at least one of them is less than 10, so <b>no</b> (the binomial distribution is too close to one end to look like a bell curve)."),
  pr_ap_q: (n, p, ask, datos) => `X has a binomial distribution B(${n}, ${p}). Using the normal approximation (with the continuity correction), find P(${ask}). (From the standard normal table: ${datos}.)`,
  pr_ap_tip2: (z1, z2) => `z₁ = ${z1} and z₂ = ${z2}`,
  pr_ap_s: (n, p, np, nq, mu, sd, ask, corr, tip, last, r) => `n·p = ${H().dec(np)} ≥ 10 and n(1 − p) = ${H().dec(nq)} ≥ 10: you can approximate with X′ ~ N(${mu}, ${sd}), where μ = n·p and σ = √(n·p·q). Continuity correction: P(${ask}) ≈ P(${corr}). Standardize: ${tip}. ${last.endsWith(`= ${r}`) ? last.slice(0, -r.length) + `<b>${r}</b>` : last}.`,
};
// ═════ Conditional probability and independence ═════
const CD = {
  sino: ["Yes", "No"],
  def_q: (pi, pb) => `If P(A ∩ B) = ${pi} and P(B) = ${pb}, what is P(A | B)?`,
  def_s: (pi, pb, r) => `P(A | B) = P(A ∩ B) / P(B) = ${pi} / ${pb} = <b>${r}</b>. You divide by the probability of what you <b>know</b>, B.`,
  prod_q: (pb, pab) => `If P(B) = ${pb} and P(A | B) = ${pab}, what is P(A ∩ B)? (Four decimal places if necessary.)`,
  prod_s: (pb, pab, r) => `Multiplication rule: P(A ∩ B) = P(B) · P(A | B) = ${pb} · ${pab} = <b>${r}</b>.`,
  // [what you know, condition] and [what you are asked about, condition]
  dadoB: [["a number greater than 2", x => x > 2], ["a number greater than 3", x => x > 3], ["an even number", x => x % 2 === 0], ["an odd number", x => x % 2 === 1], ["a number less than 5", x => x < 5], ["a prime number", x => [2, 3, 5].includes(x)]],
  dadoA: [["even", x => x % 2 === 0], ["a multiple of 3", x => x % 3 === 0], ["a 6", x => x === 6], ["prime", x => [2, 3, 5].includes(x)], ["greater than 4", x => x > 4], ["odd", x => x % 2 === 1]],
  dado_q: (b, a) => `You roll a number cube and get ${b}. What is the probability that it is ${a}? (Fraction a/b.)`,
  dado_s: (B, AB, n, m, r) => `Given what you rolled, the sample space shrinks to {${B}}: ${m} equally likely outcomes. Of these, the ones that match the question are {${AB}}: ${n}. P = ${`${n}/${m}` === r ? `<b>${r}</b>` : `${n}/${m} = <b>${r}</b>`}.`,
  ind_q: (pa, pb, pu) => `P(A) = ${pa}, P(B) = ${pb}, and P(A ∪ B) = ${pu}. Are A and B independent?`,
  ind_s: (pa, pb, pu, pi, pp, ind) => `P(A ∩ B) = P(A) + P(B) − P(A ∪ B) = ${pa} + ${pb} − ${pu} = ${pi}, and P(A) · P(B) = ${pa} · ${pb} = ${pp}. ${ind ? "They are equal: A and B <b>are</b> independent." : "They are not equal: A and B are <b>not</b> independent."}`,
  // [row event, column event, row names, column names]
  tablas: [["S", "G", ["Plays sports (S)", "Doesn't play sports"], ["Wears glasses (G)", "Doesn't wear glasses"]], ["M", "Ph", ["Passes math (M)", "Doesn't pass math"], ["Passes physics (Ph)", "Doesn't pass physics"]],
    ["H", "T", ["Eats breakfast at home (H)", "Doesn't eat breakfast at home"], ["Arrives on time (T)", "Doesn't arrive on time"]], ["B", "F", ["Bikes to school (B)", "Doesn't bike to school"], ["Lives far away (F)", "Lives nearby"]]],
  total: "Total",
  // Two-letter events (Ph) in italics as one name: $P(M \mid \mathit{Ph})$
  p: (x, y) => `$P(${mi(x)} \\mid ${mi(y)})$`,
  p1: x => `$P(${mi(x)})$`,
  leyenda: (n1, f, n2, c) => `${n1} = “${f.replace(/ \(.*\)$/, "").toLowerCase()}” and ${n2} = “${c.replace(/ \(.*\)$/, "").toLowerCase()}”`,
  tabla_q: (tot, ley, txt) => `The table classifies ${tot} students (${ley}). You choose one at random. Find <b>${txt}</b> (fraction a/b).`,
  tabla_s: (k, txt, n, d, r) => `${k === 3 ? "Use the total of its row out of the grand total" : "Look only at the row or the column of what you <b>know</b> (the condition)"}: ${txt} = ${`${n}/${d}` === r ? `<b>${r}</b>` : `${n}/${d} = <b>${r}</b>`}.`,
  aparatos: [["alarms", 1], ["smoke detectors", 0], ["water pumps", 1], ["emergency generators", 0]],
  alarma_q: (w, f, ps) => `A building has ${ps.length} independent ${w}, which fail with probabilities ${and(ps)}. What is the probability that at least one of them works? (Round to four decimal places if necessary.)`,
  alarma_s: (f, prod, all, r, e) => `The complement of “at least one works” is “all of them fail.” By independence: P(all fail) = ${prod} = ${all}. P = 1 − ${all} ${e} <b>${r}</b>.`,
  // [what you draw, favorable, total, feminine (Spanish only)]
  extrac: [["two aces from a standard 52-card deck (4 aces)", 4, 52, 0], ["two hearts from a standard 52-card deck (13 hearts)", 13, 52, 0], ["two red marbles from a bag with 5 red marbles and 7 black marbles", 5, 12, 1], ["two strawberry candies from a bag with 6 strawberry candies and 4 lemon candies", 6, 10, 0], ["two face cards (jacks, queens, and kings) from a standard 52-card deck (12 face cards)", 12, 52, 1]],
  extr_q: (w, repl, f) => `What is the probability of drawing ${w}, one after the other, ${repl ? "with replacement (you put the first one back before drawing the second)" : "without replacement (you don't put the first one back)"}? (Fraction a/b.)`,
  extr_s: (g, t, repl, r, f) => repl ? `With replacement, the second draw doesn't depend on the first: (${g}/${t}) · (${g}/${t}) = <b>${r}</b>.` : `Multiplication rule: P(1st) = ${g}/${t}; given that the first one was favorable, ${g - 1} favorable ones are left out of ${t - 1}: P(2nd | 1st) = ${g - 1}/${t - 1}. P = (${g}/${t}) · (${g - 1}/${t - 1}) = <b>${r}</b>.`,
  dados_q: (s, six) => `You roll two number cubes. Given that the sum is ${s}, what is the probability that ${six ? "at least one 6 was rolled" : "both numbers are the same"}? (Fraction a/b.)`,
  dados_s: (s, list, n, m, r) => `The outcomes with a sum of ${s} are ${list.replace(/\((\d),(\d)\)/g, "($1, $2)")}: ${m} equally likely outcomes. Of these, ${n} ${n === 1 ? "satisfies" : "satisfy"} the condition. P = ${n}/${m}${`${n}/${m}` === r ? "" : ` = ${r}`}.`.replace(/P = ([^.]*)\.$/, "P = <b>$1</b>."),
  dm_u: "P(A ∪ B)", dm_n: "P(neither A nor B)", dm_c: "P(not A | not B)",
  dm_q: (pa, pb, pab, what) => `P(A) = ${pa}, P(B) = ${pb}, and P(A | B) = ${pab}. Find ${what}. (Four decimal places if necessary.)`,
  dm_s: (w, pa, pb, pab, pi, pu, nn, nb, c, e) => `First, P(A ∩ B) = P(B)·P(A | B) = ${pb}·${pab} = ${pi}. Then P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = ${pa} + ${pb} − ${pi} = ${w === 0 ? `<b>${pu}</b>` : pu}.` + (w >= 1 ? ` “Neither A nor B” is the complement of “A or B” (De Morgan's laws): P(not A and not B) = 1 − P(A ∪ B) = 1 − ${pu} = ${w === 1 ? `<b>${nn}</b>` : nn}.` : "") + (w === 2 ? ` And P(not A | not B) = P(not A and not B)/P(not B) = ${nn}/${nb} ${e} <b>${c}</b>.` : ""),
  incomp_q: (pa, pb) => `A and B are mutually exclusive events, with P(A) = ${pa} and P(B) = ${pb}. Are they independent?`,
  incomp_s: (pa, pb, pp) => `Since they are mutually exclusive, P(A ∩ B) = 0, but P(A) · P(B) = ${pa} · ${pb} = ${pp} ≠ 0: they are <b>not</b> independent. If one of them happens, you know for sure that the other one didn't.`,
};
// ═════ Grade 12 probability (pr.binomial, pr.normal, and pr.densidad) ═════
const BI = {
  // [context (subject + success), p]
  ctx: [["A basketball player makes 70% of free throws", 0.7], ["At a factory, 5% of the parts are defective", 0.05], ["A medication cures 80% of patients", 0.8],
    ["On an airline, 10% of ticketed passengers don't show up for boarding", 0.1], ["A seed germinates with probability 0.6", 0.6], ["At a high school, 20% of the students bike to school", 0.2],
    ["An archer hits the bull's-eye 40% of the time", 0.4], ["In an inbox, 15% of the incoming emails are ads", 0.15]],
  n_q: (txt, c) => `${txt} (call that event a “success”). What is the minimum number of trials needed for the probability of at least one success to be ${c} or more?`,
  n_s: (p, q, c, r, l, n, a, b) => `With n trials, P(at least one) = 1 − P(none) = 1 − ${q}ⁿ. You need 1 − ${q}ⁿ ≥ ${c}, that is, ${q}ⁿ ≤ ${r}. Take logarithms (and since ln ${q} is negative, the inequality sign flips): n ≥ ln ${r} / ln ${q} ≈ ${l}. The smallest integer is <b>n = ${n}</b>. (Check: ${q}<sup>${n - 1}</sup> ≈ ${a} is still greater than ${r}, and ${q}<sup>${n}</sup> ≈ ${b} is not.)`,
  ms_q: (txt, n) => `${txt}. You observe ${n} randomly chosen cases, and X counts the successes. What are the mean and the standard deviation of X? (Two decimal places.)`,
  ms_s: (n, p, q, mu, npq, sd, ex) => `X ~ B(${n}, ${p}): n independent trials with the same probability of success. μ = n·p = ${n}·${p} = <b>${mu}</b> and σ = √(n·p·q) = √(${n}·${p}·${q}) = √${npq} ${ex ? "=" : "≈"} <b>${sd}</b>.`,
  eq_q: (txt, n, k) => `${txt}. If you observe ${n} randomly chosen cases, what is the probability of exactly ${k} ${succ(k)}? (Four decimal places.)`,
  eq_s: (n, p, k, c, q, nk, v) => `X ~ B(${n}, ${p}). P(X = ${k}) = C(${n}, ${k})·${p}<sup>${k}</sup>·${q}<sup>${nk}</sup> = ${c}·${p}<sup>${k}</sup>·${q}<sup>${nk}</sup> ≈ <b>${v}</b>. (C(${n}, ${k}) counts the ways to place the ${k} ${succ(k)} among the ${n} trials.)`,
  w: ["at least", "more than", "at most", "fewer than"],
  rel: [k => `X ≥ ${k}`, k => `X &gt; ${k}, that is, X ≥ ${k + 1}`, k => `X ≤ ${k}`, k => `X &lt; ${k}, that is, X ≤ ${k - 1}`],
  tr_q: (txt, n, w, k) => `${txt}. If you observe ${n} randomly chosen cases, what is the probability of ${w} ${k} ${succ(k)}? (Four decimal places.)`,
  tr_s: (n, p, w, k, rel, xs, terms, v, one) => `X ~ B(${n}, ${p}). Translate the words: “${w} ${k}” means ${rel} (in a binomial distribution, &gt; and ≥ are not the same). ${one ? `The only value that counts is ${xs}: P(${xs}) = <b>${v}</b>.` : `The values that count are ${xs}: ${terms}. Add them up: <b>${v}</b>.`}`,
};
const NO = {
  // [context, μ, σ, unit]
  ctx: [["The height of the students at a high school", 170, 8, "cm"], ["The weight of the bags of rice from a packaging machine", 1000, 12, "g"], ["The score on a college entrance exam", 6.2, 1.5, "points"],
    ["The battery life of a cell phone model", 30, 4, "h"], ["The time a bus takes to complete its route", 45, 5, "min"], ["The high temperature in July in a city", 32, 3, "°C"]],
  d_q: (txt, mu, sd, rel, datos) => `${txt} follows a normal distribution N(${mu}, ${sd}). Find P(${rel}). (From the standard normal table: ${datos}.)`,
  d_s: (mu, sd, w, x1, z1, x2, z2, P1, P2, v) => `Standardize, Z = (X − μ)/σ: z = (${x1} − ${mu})/${sd} = ${z1}${w === 2 ? ` and z = (${x2} − ${mu})/${sd} = ${z2}` : ""}. ` + [
    `P(X ≤ ${x1}) = P(Z ≤ ${z1}) = ${String(P1) === String(v) ? "" : `${P1} = `}<b>${v}</b>${z1.startsWith("−") ? " (by symmetry, 1 minus the table value)" : ""}.`,
    `P(X ≥ ${x1}) = 1 − P(Z ≤ ${z1}) = 1 − ${P1} = <b>${v}</b>.`,
    `P = P(Z ≤ ${z2}) − P(Z ≤ ${z1}) = ${P2} − ${P1} = <b>${v}</b>.`][w] + (z1.startsWith("−") && w !== 0 ? ` (With a negative z, P(Z ≤ ${z1}) = 1 − P(Z ≤ ${z1.slice(1)}), by the symmetry of the bell curve.)` : ""),
  i_q: (txt, mu, sd, pct, dato) => `${txt} follows a normal distribution N(${mu}, ${sd}). What value is exceeded by only ${pct}% of the values? (From the standard normal table: ${dato}.)`,
  i_s: (pct, c, z, mu, sd, x, u) => `This is an inverse problem: you know the probability and you are looking for the value. For x to be exceeded by only ${pct}% of the values, P(X ≤ x) = ${c}. Look for ${c} <b>in the body</b> of the table and read its z: z ≈ ${z}. Undo the standardization: x = μ + z·σ = ${mu} + ${z}·${sd} ≈ <b>${x}</b> ${u}.`,
  c_q: (txt, mu, sd, pc, dato) => `${txt} follows a normal distribution N(${mu}, ${sd}). Find the interval centered at the mean that contains ${pc}% of the values. (From the standard normal table: ${dato}.)`,
  c_f: ["Left endpoint", "Right endpoint"],
  c_s: (pc, cola, tail, z, mu, sd, zs, a, b) => `If ${pc}% is in the middle, each tail has ${cola}%: the right endpoint has ${tail} below it, so z = ${z}. The interval is μ ± z·σ = ${mu} ± ${z}·${sd} = ${mu} ± ${zs}: <b>(${a}, ${b})</b>.`,
  p_q: (txt, p1, x1, p2, x2, datos) => `${txt} follows a normal distribution: ${p1}% of the values are below ${x1}, and ${p2}% are above ${x2}. Find μ and σ (to one decimal place). (From the standard normal table: ${datos}.)`,
  p_s: (x1, z1, x2, z2, d, zs, s, m) => `Standardize each value using the z from the table: ${x1} is ${z1} standard deviations below the mean, and ${x2} is ${z2} standard deviations above it. So μ − ${z1}σ = ${x1} and μ + ${z2}σ = ${x2}. Subtracting: ${zs}σ = ${d}, σ ≈ <b>${s}</b>, and μ = ${x1} + ${z1}·σ ≈ <b>${m}</b>.`,
};
const DE = {
  k_q: (f, I) => `The random variable X has the probability density function ${f} on ${I} (and 0 elsewhere). What is k?`,
  k_s: (n, a, n1, an, k) => `The total area under a density curve is 1: ∫₀<sup>${a}</sup> k·x${n === 1 ? "" : "²"} dx = k·[x<sup>${n1}</sup>/${n1}]₀<sup>${a}</sup> = k·${an}/${n1} = 1, so <b>k = ${k}</b>.`,
  p_q: (f, I, b) => `The random variable X has the probability density function ${f} on ${I} (and 0 elsewhere). Find P(X ≤ ${b}).`,
  p_s: (I, v) => `The probability is the area under the density curve: ${I} = <b>${v}</b>.`,
  m_q: (f, I) => `The random variable X has the probability density function ${f} on ${I} (and 0 elsewhere). Find its mean μ.`,
  m_s: (I, m) => `μ = ∫ x·f(x) dx: ${I} = <b>${m}</b>.`,
};
// Integers of 4+ digits that still reach the texts unformatted (μ = 1000 g, 1012.5 g…) get a thousands comma, outside
// the $…$ formulas. Fractions, decimal digits, and exponents are left alone (as in en/mat11u12.js).
const FORMULA = /(\$(?!\d[\d.,{}]*[,;:.]?\s+[A-Za-zÀ-ÿ]{2,})[^$\n]+?\$)/;
const g4p = s => s.replace(/(?<![\d\/]|\d[.,]|overline">)\d{4,}(?!\d|,\d|\/|<\/sup>)/g, n => window.WA.H.n(+n));
const g4 = s => typeof s === "string" ? s.split(FORMULA).map((p, i) => i % 2 ? p : g4p(p)).join("") : s;
const wrap = o => { for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === "function") o[k] = (...a) => g4(v(...a)); else if (v && typeof v === "object") wrap(v); } };
[T, CD, BI, NO, DE].forEach(wrap);
Object.assign(S, T);
S.CD = CD;
S.BI = BI;
S.NO = NO;
S.DE = DE;
})();
