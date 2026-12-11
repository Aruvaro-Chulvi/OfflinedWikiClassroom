/* WikiAula — texts for gen/mat11u2.js (Grade 11 · Unit 2: Complex Numbers), in English (US). */
"use strict";
(function () {
const G = window.WA.I18N.en.gen;
const S = G.m11 = G.m11 || {};
Object.assign(S, {
  cx_q: e => `Simplify and write the result in standard form a + bi: <b>${e}</b>`,
  cx_f: ["Real part (a)", "Imaginary part (b)"],
  cx_pot_q: n => `What is <b>i<sup>${n}</sup></b>?`,
  cx_pot_s: (n, r, v) => `The powers of i repeat every 4 (i, −1, −i, 1). Divide ${n} by 4: the remainder is ${r}, so i<sup>${n}</sup> = i<sup>${r}</sup> = <b>${v}</b>.`,
  cx_ec_q: e => `Solve the equation <b>${e}</b>. Enter the solution with the positive imaginary part.`,
  cx_ec_s: (D, sq, fr, pm, sol, conj) => `Use the quadratic formula: the discriminant is ${D} &lt; 0 and √(${D}) = ${sq}. So x = ${fr} = ${pm}. They are complex conjugates; the one with the positive imaginary part is <b>x = ${sol}</b> (the other is ${conj}).`,
  cx_ec3_s: (r, fac, c2, ci) => `Look for a root among the factors of the constant term and check it with synthetic division: x = ${r} is a root, and the equation becomes (${fac})(x² + ${c2}) = 0. The second factor gives x² = −${c2}, that is, x = ±√(−${c2}) = ±${ci}. Solutions: ${r}, ${ci}, and −${ci}; the one with the positive imaginary part is <b>${ci}</b>.`,
  cxp_t: {
    q: (e, real) => `For what value of k is the complex number <b>${e}</b> ${real ? "a <b>real</b> number" : "a <b>pure imaginary</b> number"}?`,
    sp: (re, im, real, cond, k) => `Multiply as binomials (with i² = −1) until it is in the form a + bi: real part ${re}, imaginary part ${im}. It is ${real ? "real if its imaginary part is 0" : "pure imaginary if its real part is 0"}: ${cond} = 0 → <b>k = ${k}</b>.`,
    sd: (conj, den, re, im, real, cond, k) => `Multiply the top and the bottom by the conjugate of the denominator, ${conj}: the bottom becomes ${den} (a real number), and the top has real part ${re} and imaginary part ${im}. It is ${real ? "real if its imaginary part is 0" : "pure imaginary if its real part is 0"}: ${cond} = 0 → <b>k = ${k}</b>.`,
  },
  cx_sum_s: (e, r) => `Add (or subtract) the real parts and the imaginary parts separately: ${e} = <b>${r}</b>.`,
  cx_mul_s: (e, e2, r) => `Multiply as binomials: ${e}. Since i² = −1, the last term changes sign: ${e2} = <b>${r}</b>.`,
  cx_div_s: (conj, num, den, sp, r) => `Multiply the numerator and the denominator by the conjugate of the denominator, ${conj}. Numerator: ${num} (with i² = −1). Denominator: ${den}. Divide each part by ${den.split(" = ").pop()}: ${sp} = <b>${r}</b>.`,
  cx_mod_q: z => `Find the modulus of <b>z = ${z}</b>.`,
  cx_mod_s: (a, b, r) => `|z| = √(a² + b²) = √(${a}² + ${b}²) = <b>${r}</b>.`,
  cx_arg_q: z => `Find the argument (in degrees, between 0° and 360°) of <b>z = ${z}</b>.`,
  cx_arg_s: (q, r, ref) => `Plot z: it lies ${/quadrant/i.test(q) ? "in" : "on"} ${q}.${ref ? " Since the real and imaginary parts have the same absolute value, it makes a 45° angle with the real axis." : ""} Its argument is <b>${r}°</b>.`,
  cx_arg_dec: " Round to the nearest tenth.",
  cx_arg_calc: (b, a, calc, q, add, r) => `tan α = ${b}/${a}; the calculator gives arctan(${b}/${a}) ≈ ${calc}°. The point that represents z lies in ${q}: ${add ? `${calc}° + ${add}° ≈ ` : "no correction is needed, "}<b>${r}°</b>.`,
  cx_arg_s3: (t, ref, q, f, r) => `|tan α| = |b/a| = ${t}, so the angle with the real axis is ${ref}°. The point that represents z lies in ${q}: α = ${f}<b>${r}°</b>.`,
  cx_quad: ["Quadrant I", "Quadrant II", "Quadrant III", "Quadrant IV", "the positive real axis", "the positive imaginary axis", "the negative real axis", "the negative imaginary axis"],
  cx_pb_q: z => `Write the complex number <b>${z}</b> in standard form (round to the nearest hundredth).`,
  cx_pb_s: (r, t, a, b, ea, eb) => `a = r · cos α = ${r} · cos ${t}° ${ea ? "=" : "≈"} ${a}; b = r · sin α = ${r} · sin ${t}° ${eb ? "=" : "≈"} ${b}.`,
  cx_pp_q: e => `Simplify and give the result in polar form: <b>${e}</b>`,
  cx_pp_f: ["Modulus", "Argument (°)"],
  cx_pp_prod_s: (r1, r2, a1, a2, r, a, raw) => `In polar form, multiply the moduli (${r1} · ${r2} = ${r}) and add the arguments (${a1}° + ${a2}° = ${raw}°${raw !== a ? `, which is equivalent to ${raw}° − 360° = ${a}°` : ""}): <b>${r}<sub>${a}°</sub></b>.`,
  cx_pp_coc_s: (r1, r2, a1, a2, r, a, raw) => `Divide the moduli (${r1} ÷ ${r2} = ${r}) and subtract the arguments (${a1}° − ${a2}° = ${raw < 0 ? "−" + -raw : raw}°${raw !== a ? `, which is equivalent to −${-raw}° + 360° = ${a}°` : ""}): <b>${r}<sub>${a}°</sub></b>.`,
  cx_pp_pot_s: (r1, a1, n, r, a, raw) => `De Moivre's theorem: raise the modulus to the power (${r1}<sup>${n}</sup> = ${r}) and multiply the argument (${n} · ${a1}° = ${raw}°${raw !== a ? `, which is equivalent to ${a}°` : ""}): <b>${r}<sub>${a}°</sub></b>.`,
  cx_raiz_q: (n, z) => `Find the ${n === 2 ? "square" : n === 3 ? "cube" : "fourth"} roots of <b>${z}</b>. Enter the modulus of the roots and the arguments of the first one (the one with the smallest argument) and of the last one.`,
  cx_raiz_f: ["Modulus", "Argument of the first (°)", "Argument of the last (°)"],
  cx_raiz_pol: (z, r, a) => `First write it in polar form: ${z} = ${r}<sub>${a}°</sub>. `,
  cx_raiz_s: (n, r, a, mod, a1, step, last) => `There are ${n} roots with modulus ${n === 2 ? "√" : n === 3 ? "∛" : "⁴√"}${r} = ${mod} and arguments (${a}° + 360° · k)/${n}, with k = 0${n > 2 ? ", 1" : ""}${n > 3 ? ", 2" : ""}${n > 2 ? "," : ""} and ${n - 1}. The first one (k = 0) has <b>${a1}°</b>; each step in k adds 360°/${n} = ${step}°, and the last one (k = ${n - 1}) has (${a}° + 360° · ${n - 1})/${n} = <b>${last}°</b>.`,
});
})();
