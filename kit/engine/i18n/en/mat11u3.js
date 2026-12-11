/* WikiAula — texts for gen/mat11u3.js (Grade 11 · Unit 3: Algebra), in English (US). */
"use strict";
(function () {
const G = window.WA.I18N.en.gen;
const S = G.m11 = G.m11 || {};
Object.assign(S, {
  ec_q: e => `Solve: <b>${e}</b>`,
  ec_hint_set: "Enter all the solutions separated by commas. Example: −2, 3",
  bic_s: (eq, t1, t2, neg, a, sols) => `Let t = x²: ${eq} → t = ${t1 < 0 ? "−" + -t1 : t1} or t = ${t2}. Go back to x, using x = ±√t: ${neg < 0 ? `t = −${-neg} gives no solutions (x² can't be negative); t = ${a * a} gives x = ±${a}` : `t = ${t2} gives x = ±${Math.sqrt(t2)}; t = ${t1} gives ${t1 ? `x = ±${Math.sqrt(t1)}` : "x = 0"}`}. Solutions: <b>${sols}</b>.`,
  rac_s: (steps, x) => `Multiply both sides by the denominator (which can't be 0): ${steps} → <b>x = ${x}</b>, which doesn't make the denominator 0.`,
  irr_s: (steps, checks, ok) => `The radical is already isolated, so square both sides: ${steps}. Check by substituting into the original equation (squaring can introduce extraneous solutions): ${checks}. Solution: ${ok}.`,
  irr_chk: (x, lhs, rhs, ok) => `x = ${x}: ${lhs === null ? "you get the square root of a negative number ✗" : `${lhs}, and the other side equals ${rhs} ${ok ? "✓" : "✗"}`}`,
  ef_t: {
    s0: (den, a, st, xs, bad, good) => `Multiply both sides by ${den} (which can't be 0, so x ≠ ${a}): ${st} → x = ${xs}. But x = ${bad} makes the denominator 0 (you would be dividing by 0), so it is extraneous. Solution: <b>x = ${good}</b>.`,
    q1: " What is its solution?",
    none: "It has no solution",
    s1: (den, st, a) => `Multiply by ${den} (with x ≠ ${a}): ${st}. But x = ${a} makes the denominator 0, so it is extraneous. The equation <b>has no solution</b>.`,
    s2: (iso, st, chk, ok) => `First isolate the radical: ${iso}. Square both sides: ${st}. Check by substituting: ${chk}. Solution: <b>x = ${ok}</b>.`,
    s3: (iso, sq1, iso2, sq2, chk, ok) => `There are two radicals: isolate one, ${iso}, and square both sides (the right side is the square of a sum): ${sq1}. Isolate the remaining radical: ${iso2}. Square again: ${sq2}. Check by substituting into the original equation: ${chk}. Solution: <b>x = ${ok}</b>.`,
  },
  exp_s: (k, eq, t1, t2, te, sols) => `Since ${k}<sup>2x</sup> = (${k}<sup>x</sup>)², let t = ${k}<sup>x</sup>: ${eq} → t = ${t1 < 0 ? "−" + -t1 : t1} or t = ${t2}. Then ${te.map(([t, e]) => e === null ? `${k}<sup>x</sup> = −${-t} has no solution (a power with a positive base is never negative)` : `${k}<sup>x</sup> = ${t} (x = ${e})`).join(" or ")}: <b>${sols}</b>.`,
  sis_q: e => `Solve the system. It has two solutions, (x₁, y₁) and (x₂, y₂): enter the one with the smaller x first. ${e}`,
  sis_f: ["x₁", "y₁", "x₂", "y₂"],
  sis_and: " and ",
  sis_s: (y, sub, quad, xs, ys, pairs) => `From the first equation, y = ${y}. Substitute into the second: ${sub} → ${quad} → x = ${xs}. Each x has its own y: ${ys}. The solutions are <b>${pairs}</b>.`,
  sis_cr: (y, r2, q2, q1, ys, pairs) => `Solve the equation of the line for y: y = ${y}. Substitute into the equation of the circle: x² + (${y})² = ${r2} → ${q2} → (dividing by 2) ${q1}. Each x has its own y: ${ys}. These are the two points where the line intersects the circle: <b>${pairs}</b>.`,
  in_q: e => `Solve the inequality: <b>${e}</b>`,
  in1_s: (steps, r) => `${steps}: <b>${r}</b>.`,
  in1_flip: " (dividing by a negative number reverses the inequality sign)",
  in2_t: {
    s: (poly, fac, r1, r2, a, inside, rel, strict, ok) => `Factor: ${poly} = ${fac}, with roots ${r1} and ${r2}. Since a = ${a < 0 ? "−" + -a : a} ${a > 0 ? "&gt; 0, the parabola opens upward: it is negative between the roots and positive outside them" : "&lt; 0, the parabola opens downward: it is positive between the roots and negative outside them"}. You need ${rel} 0: ${inside ? "between the roots" : "outside the roots"}${strict ? "" : ", with the roots included (brackets)"}. Solution: <b>${ok}</b>.`,
    sa: (c, less, ok) => `x² is never negative, so x² + ${c} ≥ ${c} &gt; 0 for every x (the parabola doesn't touch the x-axis and lies above it). ${less ? "It is never true" : "It is always true"}: <b>${ok}</b>.`,
    sb: (poly, sq, r, rel, ok) => `${poly} = ${sq}, a square: it is never negative and is 0 only at x = ${r} (double root). You need ${rel} 0: <b>${ok}</b>.`,
  },
  inr_s: (a, b, r, closedA, lo, hi, pos, rel) => `The numerator and the denominator are 0 at ${a} and ${b}. Sign chart: on (−∞, ${lo}) both factors are negative (quotient +); between ${lo} and ${hi}, one is positive and the other negative (quotient −); on (${hi}, +∞), both are positive (quotient +). You need ${rel} 0: ${pos ? "outside those values" : "between those values"}. The value ${b} is never included (it makes the denominator 0)${closedA ? `, but ${a} is, because it makes the fraction equal to 0` : ""}. Solution: <b>${r}</b>.`,
  ip_t: {
    fz: (e, f1, f2) => `Factor out x and factor the trinomial: ${e} = ${f1} = ${f2}. `,
    s0: (how, pts, tram, rel, ok) => `${how}The factors are 0 at ${pts}. Sign chart (testing one number in each interval): ${tram}. You need ${rel} 0: <b>${ok}</b>.`,
    s1: (m, den, red, z, b, tram, rel, ok) => `You can't multiply by ${den}, because you don't know its sign. ${String(m).startsWith("−") ? `Add ${String(m).slice(1)} to` : `Subtract ${m} from`} both sides and combine into a single fraction: ${red} ${rel} 0. Critical points: ${z} (makes the numerator 0) and ${b} (makes the denominator 0, never included). Sign chart: ${tram}. Solution: <b>${ok}</b>.`,
    q2: e => `A company's profit is P(x) = ${e} thousand dollars when it produces x thousand parts. For which values of x does it make a profit (P(x) &gt; 0)?`,
    s2: (e, r1, r2, ok, n1, n2) => `Roots of ${e} = 0: x = ${r1} and x = ${r2}. Since a = −1 &lt; 0, the parabola opens downward: it is positive <b>between</b> the roots. The company makes a profit if it produces between ${n1} and ${n2} parts: <b>${ok}</b>.`,
    q3: (e1, e2) => `Solve the system of inequalities: <b>${e1}</b> ; <b>${e2}</b>`,
    s3: (e1, s1, e2, s2, frac, ok) => `Solve each one separately. ${e1}: the parabola is negative between its roots, ${s1}. ${e2}: ${frac ? "a fraction with a positive numerator is positive when its denominator is, so " : ""}${s2}. The solution of the system is the intersection (the values of x that satisfy both): <b>${ok}</b>.`,
  },
  ga_q: e => `Solve the system by Gaussian elimination:${e}`,
  ga_f: ["x", "y", "z"],
  ga_s: (ops, tri, back, x, y, z) => `Make zeros below the diagonal. ${ops}. It is now in row echelon form:${tri} Now use back-substitution, from the bottom up. From the 3rd equation: ${back[0]}. Substitute z into the 2nd: ${back[1]}. Substitute y and z into the 1st: ${back[2]}. Solution: <b>x = ${x}, y = ${y}, z = ${z}</b>.`,
  ga_tipo_q2: e => `Put the system in row echelon form and classify it (look at the third equation):${e}`,
  ga_tipo_s2: (last, k) => `Look at the coefficients of x, y, and z: in them, the third equation is the sum of the other two. Computing E₃ − E₁ − E₂ leaves ${last}: ${k === 1 ? "an equation that is always true, so there are two equations for three unknowns: <b>consistent and dependent</b> (infinitely many solutions)" : "impossible: <b>inconsistent</b> (no solution)"}.`,
  ga_tipo_q: e => `After Gaussian elimination, a system looks like this. How would you classify it?${e}`,
  ga_tipos: ["Consistent and independent (one solution)", "Consistent and dependent (infinitely many solutions)", "Inconsistent (no solution)"],
  ga_tipo_s: [
    "The last equation gives a specific value of z, and you can solve the others for the remaining unknowns: <b>exactly one solution</b>.",
    "The last equation is 0 = 0: one unknown is free, so there are <b>infinitely many solutions</b>.",
    "The last equation is 0 = k with k ≠ 0, which is impossible: the system <b>has no solution</b>.",
  ],
});
})();
