/* WikiAula — texts for gen/mat11u11.js (Grade 11 · Unit 11: Applications of the Derivative), in English (US). */
"use strict";
(function () {
const G = window.WA.I18N.en.gen;
const S = G.m11 = G.m11 || {};
// Profit with the sign in front of the dollar sign: $250, −$40
const usd = v => String(v).startsWith("−") ? "−$" + String(v).slice(1) : "$" + v;
Object.assign(S, {
  ap_ex_q: f => `Find the relative extrema of <b>f(x) = ${f}</b>: enter the x-coordinate of the relative maximum and of the relative minimum.`,
  ap_ex_f: ["Maximum at x =", "Minimum at x ="],
  ap_ex_s: (d, fac, p, q, tv, mx, fmx, mn, fmn) => `f′(x) = ${d} = ${fac}, which is 0 at x = ${p} and x = ${q}. Test a value in each interval: ${tv}. At x = ${mx}, f′ changes from + to −: <b>relative maximum at x = ${mx}</b>, with value f(${mx}) = ${fmx}; at x = ${mn}, it changes from − to +: <b>relative minimum at x = ${mn}</b>, with value f(${mn}) = ${fmn}.`,
  ap_pa_q: (f, P, p, y) => `Find a and b so that <b>f(x) = ${f}</b> has a relative extremum at x = ${p} and its graph passes through the point ${P}.`,
  ap_pa_w: [", that is, ", "; substituting for b: ", ", and "],
  ap_pa_s: (p, y, d, e1, P, e2, d2, v2, max) => `Extremum at x = ${p}: f′(${p}) = 0. Since f′(x) = ${d}, you get ${e1}. The graph passes through ${P}: f(${p}) = ${y}, that is, ${e2}. Check with the second derivative: f″(x) = ${d2}, so f″(${p}) = ${v2} ${max ? "&lt;" : "&gt;"} 0: it is a <b>${max ? "maximum" : "minimum"}</b>.`,
  ap_cr_q: f => `On which intervals is <b>f(x) = ${f}</b> increasing and decreasing?`,
  ap_cr_sm: ", ",
  ap_cr_o: (c, d) => `Increasing on ${c} and decreasing on ${d}`,
  ap_cr_s: (d, p, q, tv, inc, dec) => `f′(x) = ${d} is 0 at x = ${p} and x = ${q}, which split the number line into three intervals. Test a value in each one: ${tv}. <b>Increasing on ${inc} and decreasing on ${dec}</b>.`,
  ap_in_q: f => `Find the inflection point of <b>f(x) = ${f}</b>.`,
  ap_in_s: (d2, k, y) => `f″(x) = ${d2}, which is 0 and changes sign at x = ${k}. Inflection point: <b>(${k}, ${y})</b>.`,
  ap_cv_q: f => `What is the concavity of <b>f(x) = ${f}</b>? (∪: concave up; ∩: concave down.)`,
  ap_cv_o: k => [`∩ on (−∞, ${k}) and ∪ on (${k}, +∞)`, `∪ on (−∞, ${k}) and ∩ on (${k}, +∞)`, "∪ on all of ℝ", "∩ on all of ℝ"],
  ap_cv_s: (d2, k, up) => `f″(x) = ${d2} is 0 at x = ${k}. ` + (up
    ? `To the left, f″ &lt; 0 (∩), and to the right, f″ &gt; 0 (∪): <b>∩ on (−∞, ${k}) and ∪ on (${k}, +∞)</b>.`
    : `To the left, f″ &gt; 0 (∪), and to the right, f″ &lt; 0 (∩): <b>∪ on (−∞, ${k}) and ∩ on (${k}, +∞)</b>.`),
  ap_cv4_s: (d2, up) => `f″(x) = ${d2}: since x² ≥ 0, f″ always has the same sign (it is 0 at x = 0 but doesn't change sign, so there is no inflection point). ` +
    (up ? "<b>∪ on all of ℝ</b>." : "<b>∩ on all of ℝ</b>."),
  ap_le_q: (c, x) => `For a differentiable function f, you know that ${c}. What does f have at x = ${x}?`,
  ap_le_c: [
    c => `f′(${c}) = 0 and f″(${c}) &lt; 0`,
    c => `f′(${c}) = 0 and f″(${c}) &gt; 0`,
    c => `f′(x) &gt; 0 for x &lt; ${c} and f′(x) &lt; 0 for x &gt; ${c}`,
    c => `f′(x) &lt; 0 for x &lt; ${c} and f′(x) &gt; 0 for x &gt; ${c}`,
    c => `f″(x) &lt; 0 for x &lt; ${c} and f″(x) &gt; 0 for x &gt; ${c}`,
    c => `f″(x) &gt; 0 for x &lt; ${c} and f″(x) &lt; 0 for x &gt; ${c}`,
  ],
  ap_le_o: ["A relative maximum", "A relative minimum", "An inflection point"],
  ap_le_s: [
    "Horizontal tangent line and concave down, ∩ (f″ &lt; 0): <b>relative maximum</b>.",
    "Horizontal tangent line and concave up, ∪ (f″ &gt; 0): <b>relative minimum</b>.",
    "The function changes from increasing to decreasing: <b>relative maximum</b>.",
    "The function changes from decreasing to increasing: <b>relative minimum</b>.",
    "The concavity changes from ∩ to ∪: <b>inflection point</b>.",
    "The concavity changes from ∪ to ∩: <b>inflection point</b>.",
  ],
  ap_op_q: [
    s => `Two positive numbers add up to ${s}. What should each number be so that their product is as large as possible?`,
    p => `You want to fence in a rectangular plot of land with ${p} m of fencing. What is the largest area (in m²) you can enclose?`,
    l => `You want to fence in a rectangular plot of land along a river with ${l} m of fencing (the side along the river doesn't need a fence). How long should the sides perpendicular to the river be (in m) so that the area is as large as possible?`,
    a => `You cut four equal squares out of the corners of a square sheet of metal ${a} cm on a side and fold up the edges to make an open-top box. What should the side length of the cut-out squares be (in cm) so that the volume is as large as possible?`,
    p => `The product of two positive numbers is ${p}. What is the smallest possible value of their sum?`,
    b => `A company's profit from making x units is P(x) = ${b} dollars. How many units should it make to maximize its profit?`,
  ],
  ap_op_s: [
    (s, x) => `If the numbers are x and ${s} − x, the product is P(x) = x(${s} − x) = ${s}x − x². P′(x) = ${s} − 2x = 0 → x = ${x}. Since P″ = −2 &lt; 0, this is a maximum: both numbers are <b>${x}</b>.`,
    (p, l, a) => `If the sides are x and ${p / 2} − x, the area is A(x) = x(${p / 2} − x). A′(x) = ${p / 2} − 2x = 0 → x = ${l}. It is a square with side length ${l} m and area <b>${a} m²</b>.`,
    (l, x, y, a) => `If each side perpendicular to the river is x, the side parallel to it is ${l} − 2x: A(x) = x(${l} − 2x) = ${l}x − 2x². A′(x) = ${l} − 4x = 0 → x = <b>${x} m</b> (the other side is ${y} m and the area is ${a} m²).`,
    (a, x, v) => `If you cut out squares with side length x, the box measures (${a} − 2x) × (${a} − 2x) × x: V(x) = x(${a} − 2x)². V′(x) = (${a} − 2x)(${a} − 6x) = 0 → x = ${x} (the other solution gives a volume of 0). Side length of the squares: <b>${x} cm</b> (volume ${v} cm³).`,
    (p, r, s) => `If the numbers are x and ${p}/x, the sum is S(x) = x + ${p}/x. S′(x) = 1 − ${p}/x² = 0 → x = ${r}. Both numbers are ${r}, and the smallest sum is <b>${s}</b>.`,
    (d, x, b) => `P′(x) = ${d} = 0 → x = ${x}. Since P″ &lt; 0, this is a maximum: <b>${x} units</b> (a profit of ${usd(b)}).`,
  ],
});
})();
