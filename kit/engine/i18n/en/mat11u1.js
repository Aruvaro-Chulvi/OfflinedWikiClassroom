/* WikiAula — texts for gen/mat11u1.js (Grade 11 · Unit 1: Real Numbers), in English (US). */
"use strict";
(function () {
const G = window.WA.I18N.en.gen;
const S = G.m11 = G.m11 || {};
Object.assign(S, {
  int_q: d => `Which interval corresponds to <b>${d}</b>?`,
  int_s: (r, why) => `${why} The interval is <b>${r}</b>.`,
  iv_t: {
    ext: (v, inc) => `The endpoint ${v} ${inc ? "is included: square bracket." : "is not included: parenthesis."}`,
    inf: "On the other side it never ends: infinity always gets a parenthesis.",
    q1: (a, b, op) => `If A = ${a} and B = ${b}, what is <b>A ${op} B</b>?`,
    s1: (lo, loI, hi, hiI, ok) => `The overlap starts at the greater of the left endpoints, ${lo}, ${loI ? "which is in both (bracket)" : "which is missing from one of them (parenthesis)"}, and ends at the lesser of the right endpoints, ${hi}, ${hiI ? "which is in both (bracket)" : "which is missing from one of them (parenthesis)"}. Draw one above the other to check: <b>${ok}</b>.`,
    s1v: (X, e, s) => `${X} ends at ${e}, and the other one starts at ${s}: they have no numbers in common. The intersection is the <b>empty set, ∅</b>.`,
    s2: (L, LI, U, UI, ok) => `They overlap, so the union is a single interval with no gaps. It starts at the lesser of the left endpoints, ${L}, ${LI ? "which is included (bracket)" : "which is not included (parenthesis)"}, and ends at the greater of the right endpoints, ${U}, ${UI ? "which is included (bracket)" : "which is not included (parenthesis)"}: <b>${ok}</b>.`,
    E: "N",
    q3: e => `Write the neighborhood <b>${e}</b> as an interval (or a union of intervals).`,
    s3: (c, r, lo, hi, ok) => `These are the numbers less than ${r} away from ${c}, without the endpoints: from ${c} − ${r} = ${lo} to ${c} + ${r} = ${hi}. Answer: <b>${ok}</b>.`,
    s3r: (c, r, lo, hi, ok) => `It is the neighborhood N(${c}, ${r}) = (${lo}, ${hi}) without its center: remove ${c}, which splits the interval into two pieces. Answer: <b>${ok}</b>.`,
  },
  abs_q: e => `Solve: <b>${e}</b>`,
  abs_hint: "Enter both solutions separated by a comma, from least to greatest.",
  abs_sols: (a, b) => ` Solutions: <b>${a}, ${b}</b>.`,
  abs_eq_s: (sa, a, r, x1, x2) => `|${sa}| = ${r} means that x is at a distance of ${r} from ${a}: x = ${x1} or x = ${x2}.`,
  abs_in_s: (sa, a, r, lo, hi, res, lt, eq) => lt
    ? `|${sa}| ${eq ? "≤" : "&lt;"} ${r}: the points that are ${eq ? `at most ${r}` : `less than ${r}`} ${r === "1" || r === 1 ? "unit" : "units"} away from ${a}, that is, ${lo} ${eq ? "≤" : "&lt;"} x ${eq ? "≤" : "&lt;"} ${hi}${eq ? " (endpoints included: brackets)" : ""}: <b>${res}</b>.`
    : `|${sa}| ${eq ? "≥" : "&gt;"} ${r}: the points that are ${eq ? `at least ${r}` : `more than ${r}`} ${r === "1" || r === 1 ? "unit" : "units"} away from ${a}, that is, x ${eq ? "≤" : "&lt;"} ${lo} or x ${eq ? "≥" : "&gt;"} ${hi}${eq ? " (endpoints included: brackets)" : ""}: <b>${res}</b>.`,
  ia_t: {
    q: e => `Solve: <b>${e}</b>`,
    none: r => `An absolute value is never negative, so it can't be less than ${r}: there is no solution. Answer: <b>∅</b>.`,
    all: r => `An absolute value is never negative, so it is always greater than ${r}: every number works. Answer: <b>(−∞, +∞)</b>.`,
    minus: b => `Subtract ${b} from`, plus: b => `Add ${b} to`, es: "that is,",
    slt: (A, op, r, mid, sub, m, negm, after, ok) => `|${A}| ${op} ${r} is equivalent to −${r} ${op} ${A} ${op} ${r}. ${sub} all three parts: ${mid}. Divide by ${m}${negm ? ", which is negative, so the inequality signs reverse" : ""}: ${after}. Answer: <b>${ok}</b>.`,
    sgt: (A, op, oL, r, p1, p2, negm, ok) => `|${A}| ${op} ${r} splits into two inequalities: ${A} ${oL} −${r} or ${A} ${op} ${r}. First: ${p1}. Second: ${p2}${negm ? " (dividing by a negative number reverses the inequality sign)" : ""}. Answer: <b>${ok}</b>.`,
  },
  rad_q: (e, cube) => `Simplify the radical by taking factors out and write it in the form ${cube ? "a∛b" : "a√b"}, with b as small as possible: <b>${e}</b>`,
  rad_f: ["a (outside)", "b (inside)"],
  rad_s: (r, n, fs, grp, cube, out, a, ins, b) => `Factor ${n} = ${fs}${grp ? " = " + grp : ""}. For each group of ${cube ? "three" : "two"} equal factors, one comes out of the radical: outside you have ${out}${out === String(a) ? "" : " = " + a}, and inside, ${ins}${ins === String(b) ? "" : " = " + b}. So ${r}${n} = <b>${a}${r}${b}</b>.`,
  radsum_q: e => `Simplify and write the result as a multiple of a single radical: <b>${e}</b>`,
  radsum_f: (r) => [`Coefficient of √${r}`],
  radsum_s: (ext, sub, sum, k, res) => `Simplify each radical: ${ext}. Substitute: ${sub}. They are like radicals, so add the coefficients: ${sum} = ${k}. Answer: <b>${res}</b>.`,
  racio_q: e => `Rationalize the denominator: <b>${e}</b>`,
  racio_s: [
    (b, st, g, r) => `Multiply the numerator and the denominator by √${b}: ${st}${g ? ` = <b>${r}</b> (dividing out ${g})` : ""}.${g ? "" : ` Answer: <b>${r}</b>.`}`,
    (conj, st, d, r) => `The denominator is a binomial: multiply the numerator and the denominator by its conjugate, ${conj}. Then ${st}${d === 1 ? ` = <b>${r}</b>.` : d === -1 ? `. Dividing by −1 just changes the sign: <b>${r}</b>.` : d < 0 ? `. Since the denominator is negative, move the sign to the numerator: <b>${r}</b>.` : `. Answer: <b>${r}</b>.`}`,
  ],
  log_q: e => `Evaluate: <b>${e}</b>`,
  log_s: (b, x, r) => `A logarithm is an exponent: ${b}<sup>${r}</sup> = ${x}, so the answer is <b>${r}</b>.`,
  logp_d: "log 2 ≈ 0.301 and log 3 ≈ 0.477",
  logp_q: (e, vals) => `Given that ${vals}, find <b>${e}</b> (round to the nearest thousandth).`,
  logp_s: (dec, sub, r) => `Break it apart with the properties of logarithms and substitute: ${dec} ≈ ${sub}${/=/.test(sub) ? " ≈ " : " = "}<b>${r}</b>.`,
  logeq_q: e => `Solve the equation: <b>${e}</b>`,
  logeq_s: s => `${s}`,
  logeq_def: (p, x) => `By the definition of a logarithm, x = ${p} = <b>${x}</b>.`,
  logeq_exp: (e, r) => `${e}. Set the exponents equal: ${r}.`,
  logeq_or: (a, b) => `${a} or ${b}`,
  logeq_disc: (st, o, x) => `${st}. With x = −${o} you would get log(−${o}), which is not a real number (only positive numbers have logarithms), so reject it. Solution: <b>x = ${x}</b>.`,
  lf_t: {
    s0: (b, p, m, a, n, r) => `${b} = ${p}${m === 1 ? "" : "<sup>" + m + "</sup>"} and ${a} = ${p}${n}. Look for the exponent y with (${p}<sup>${m}</sup>)<sup>y</sup> = ${p}${n}: ${m}y = ${n.replace("⁻", "−").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c))}, so y = <b>${r}</b>.`,
    s1: (p, a, n, nn, r) => `1/${p} = ${p}⁻¹ and ${a} = ${p}${n}. Look for y with (${p}⁻¹)<sup>y</sup> = ${p}<sup>−y</sup> = ${p}${n}: −y = ${nn < 0 ? "−" + -nn : nn}, so y = <b>${r}</b>.`,
    s2: (rad, x, n, p, e, inv, r, nm) => `Rewrite the radical as a power: ${rad} = ${x === String(p) ? "" : `${x}<sup>1/${n}</sup> = `}${p}<sup>${e}</sup>${inv ? `, and since it is in the denominator, 1/${rad} = ${p}<sup>−${e}</sup>` : ""}. A logarithm is an exponent: ${nm} = <b>${r}</b>.`,
    s3: (a, pw, r) => `The natural logarithm, ln, has base e. ${a === pw ? `${a} is already a power of e.` : `Write ${a} as a power of e: ${a} = ${pw}.`} A logarithm is an exponent: <b>${r}</b>.`,
  },
  xl_t: {
    q0: e => `Solve the equation <b>${e}</b> (round to the nearest hundredth).`,
    s0: (a, b, lhs, xe, lb, la, v, end) => `Since ${b} is not an exact power of ${a}, take the logarithm of both sides and bring the exponent down. ${lhs} · log ${a} = log ${b}, so ${xe} = log ${b} / log ${a} ≈ ${lb} / ${la} ≈ ${v}.${end ? " Solve for x: " + end + "." : ""} Solution: <b>x ≈ ${end ? end.split(" = ").pop() : v}</b>.`,
    s1: (n, nm, N, st, o, x) => `One term is a standalone number: write it as a logarithm, ${n} = ${nm} ${N}. Combine the logarithms with the product property: ${st}. With x = −${o} you would get ${nm}(−${o}), which is not a real number, so reject it. Solution: <b>x = ${x}</b>.`,
    s2: (a, b, ab, x, p1, p2) => `Write 1 = log 10 and combine with the quotient property: log[(x + ${a})/(x − ${b})] = log 10 → (x + ${a})/(x − ${b}) = 10 → x + ${a} = 10x − ${10 * b} → 9x = ${ab} → x = ${x}. Check: x + ${a} = ${p1} and x − ${b} = ${p2} are positive, so it works. Solution: <b>x = ${x}</b>.`,
    q3: (e1, e2) => `Solve the system: <b>${e1}</b> ; <b>${e2}</b>`,
    s3: (n, N, d, y, x) => `The first equation is log(xy) = ${n} = log ${N}, so xy = ${N}. From the second, x = y + ${d}. Substitute: (y + ${d}) · y = ${N} → y² + ${d}y − ${N} = 0 → y = ${y} or y = −${x}. A negative y has no logarithm, so y = ${y} and x = ${y} + ${d} = ${x}. Solution: <b>x = ${x}, y = ${y}</b>.`,
    s3b: (s, y, x) => `The first equation is log(x/y) = 1 = log 10, so x/y = 10 and x = 10y. Substitute into the second: 10y + y = ${s} → 11y = ${s} → y = ${y}, and x = 10 · ${y} = ${x}. Both are positive, so it works. Solution: <b>x = ${x}, y = ${y}</b>.`,
  },
  ix_t: {
    q0: e => `Write as a single radical: <b>${e}</b>`,
    s0: (n1, n2, L, r1, r2, res) => `The indices are different: rewrite both radicals with a common index, the LCM of ${n1} and ${n2}, which is ${L}. Multiply the index and the exponent by the same number: ${[r1, r2].filter(r => { const [u, v] = r.split(" = "); return u !== v; }).join(" and ")}. With the same index, multiply the radicands: ${res}.`,
    q1: e => `Simplify the index of the radical <b>${e}</b>.`,
    s1: (rad, x, pw, e, e2, r) => `Write it as a power: ${x} = ${pw}, so ${rad} = ${pw.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+$/, "")}<sup>${e}</sup>. Simplify the fraction in the exponent: ${e} = ${e2}. Back to a radical: <b>${r}</b>.`,
    q2: (p, e) => `Write as a power of ${p} and give the exponent: <b>${e}</b>`,
    s2: (each, sum, com, raw, r, p) => `Rewrite each radical as a power: ${each}. When you multiply, add the exponents; when you divide, subtract them: ${sum} = ${com}${raw ? " = " + raw : ""} = ${r}. Answer: <b>${p}<sup>${r}</sup></b>, so the exponent is <b>${r}</b>.`,
  },
});
})();
