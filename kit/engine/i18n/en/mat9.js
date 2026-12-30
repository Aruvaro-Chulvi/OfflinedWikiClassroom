/* WikiAula — texts for gen/mat9.js (Mathematics, Grade 9), in English (US). */
"use strict";
(function () {
const G = window.WA.I18N.en.gen;
const S = G.m9 = G.m9 || {};
const zf = (x, k) => { const [e, d = ""] = String(x).split("."); return `${e}.${d.padEnd(k, "0")}`; };   // 1.3 → 1.30 (k decimales)
const neg = n => n < 0 ? "−" + Math.abs(n) : String(n);
const P_ = s => String(s).startsWith("−") ? `(${s})` : String(s);   // negatives in parentheses
const BY = b => b === "1" ? "y" : b === "−1" ? "−y" : b + "y";   // 3y, −y, y
const TY = b => b.startsWith("−") ? " − " + BY(b.slice(1)) : " + " + BY(b);   // + 3y, − y
const WA_LIN = (p, q) => window.WA.MATH.lin(p, q, "n");   // 3n + 1, −2n, n − 4
// final fraction: "a/b = simplified", or just "a/b" if it is already in simplest form
const fin = (raw, v) => String(v).replace(/<[^>]+>/g, "") === raw ? `<b>${raw}</b>` : `${raw} = <b>${v}</b>`;
const d = x => window.WA.H.jsn(String(x));   // JS number → decimal point (no grouping)
const nn = x => window.WA.H.n(x);   // 1,000 · 10,500
const money = (x, always) => window.WA.H.money(+String(x).replace(/,/g, ""), always);   // $2.50 · $12 (number or "1,200")
const p1_PL = ["the nearest tenth", "the nearest hundredth"];
const p1_g = s => String(s).replace(/(^|[^\d.,])(\d{4,})(?!\d)/g, (m, a, b) => a + nn(+b));   // groups whole numbers of 4+ digits inside a text: "−1215" → "−1,215" (decimals untouched)
const p1_x = s => s == null ? s : String(s).replace(/ · 10<sup>/g, " × 10<sup>");   // safety net: scientific notation always with × in English (gen/mat9.js SCI already uses H.sx)
const p3_and = l => l.length < 3 ? l.join(" and ") : `${l.slice(0, -1).join(", ")}, and ${l[l.length - 1]}`;   // serial comma: A, B, and C · A and B
const p3_tm = h => h % 24 === 12 ? "12:00 noon" : h % 24 === 0 ? "12:00 midnight" : window.WA.H.time(h, 0);   // 15 → 3:00 p.m. · 12 → 12:00 noon
const p3_ord = n => window.WA.H.ord(n);   // 3 → 3rd
const p3_he = what => /^his /.test(what) ? "he" : "she";   // pronoun from "his/her free throws"
Object.assign(S, {
  and: " and ",
  next: "Next term",
  O: "W",
  set_hint: "Write the solutions separated by commas, for example: 2, −3",
  pol_hint: "Write the polynomials using x and ^, for example: 2x^2 − 3x + 1",

  er_q: (x, k) => `Round <b>${x}</b> to ${p1_PL[k - 1]} and find the absolute error.`,
  er_f: ["Approximation", "Absolute error"],
  er_s: (x, a, e) => `Rounded, ${x} ≈ <b>${a}</b>. Absolute error = |actual value − approximation| = |${x} − ${a}| = <b>${e}</b>.`,
  err_q: (r, m) => `A part actually measures ${r} mm, but a measurement gives ${m} mm. What is the relative error, as a percent? (Round to two decimal places.)`,
  err_s: (r, m, e, p, q, ex) => `Absolute error: |${r} − ${m}| = ${e} mm. Relative error: ${e}/${r} ${ex ? "=" : "≈"} ${q}; as a percent, ${q} · 100 = <b>${p}%</b>.`,
  ct_q: (x, k, u) => `A measurement has been rounded to ${p1_PL[k - 1]}: <b>${zf(x, k)} ${u}</b>. What is the absolute error bound? And what is the relative error bound, as a percent? (Round to one decimal place.)`,
  ct_u: ["m", "kg", "L", "s", "cm"],
  ct_f: ["Absolute error bound", "Relative error bound (%)"],
  ct_s: (k, c, x, q, p, u, e1, e2) => `When you round to ${p1_PL[k - 1]}, the error is at most half a ${["tenth", "hundredth"][k - 1]}: <b>${c} ${u}</b>. Relative error bound: ${c}/${zf(x, k)} ${e1} ${q}; as a percent, ${q} · 100 ${e2} <b>${p}%</b>.`,
  tr0_q: (x, k) => `Approximate <b>${x}</b> to ${p1_PL[k - 1]} by truncating and by rounding.`,
  tr0_f: ["Truncated", "Rounded"],
  tr0_s: (x, k, t, dig, up, r) => `Truncating: just cut off the extra digits: <b>${t}</b> (an approximation from below, because it is less than ${x}). Rounding: the first digit you drop is ${dig}, ${dig >= 5 ? `which is 5 or greater, so the last digit you keep goes up by one: <b>${r}</b>, which is greater than ${x}: an approximation from above` : `which is less than 5, so the last digit stays the same: <b>${r}</b>, an approximation from below, like the truncated value`}.`,
  cs_q: s => `How many significant figures does <b>${s}</b> have?`,
  cs_s: (s, z, list, n, mid) => `${z ? `In ${s}, ${z === 1 ? "the leading 0 doesn't count: it is only there" : `the ${z} leading zeros don't count: they are only there`} to place the decimal point. ` : ""}${z ? "All the other digits count" : "All its digits count"}${mid ? ", including the zeros between them or at the end of the decimal part" : ""}: ${list}. That makes <b>${n}</b> significant figures.`,

  dt_q: f => `Without doing the division, what kind of decimal is the fraction <b>${f}</b> equal to?`,
  dt_o: ["Terminating decimal", "Pure repeating decimal", "Mixed repeating decimal"],
  dt_s: (f, fi, k, fac, c) => `${fi ? `First simplify: ${f} = ${fi} (dividing by ${k}). ` : `${f} is already in simplest form. `}Its denominator is ${fac}: ${["it has no prime factors other than 2 and 5, so it gives a <b>terminating decimal</b>", "it has no 2 and no 5, so it gives a <b>pure repeating decimal</b>", "it has a 2 or a 5 and other primes as well, so it gives a <b>mixed repeating decimal</b>"][c]}.${fi ? " If you look at the denominator before simplifying, you'll get it wrong." : ""}`,
  dg_q: x => `Write the repeating decimal <b>${x}</b> as a fraction in simplest form.`,
  dg_s: (x, m1, bigS, m0, smallS, den, num, big, small, k, a, f0, r) => {
    const gf = s => String(s).replace(/\d{4,}/g, d => nn(+d));   // coma de miles en la fracción escrita a mano: 2,496/990
    const resta = m0 === 1
      ? `The repeating block has ${k === 1 ? "one digit" : "two digits"}: multiply by ${nn(m1)}, ${nn(m1)}x = ${p1_g(bigS)}, and subtract x: ${nn(m1)}x − x = ${p1_g(bigS)} − ${x} = ${nn(num)}, that is, ${nn(den)}x = ${nn(num)}.`
      : `Multiply by ${nn(m1)} (to move the decimal point past the first repeating block) and by ${nn(m0)} (to move it to just before the repeating block): ${nn(m1)}x = ${p1_g(bigS)} and ${nn(m0)}x = ${p1_g(smallS)}, with the same tail. Subtract: ${nn(m1)}x − ${nn(m0)}x = ${p1_g(bigS)} − ${p1_g(smallS)} = ${nn(num)}, that is, ${nn(den)}x = ${nn(num)}.`;
    const regla = `${k === 1 ? "one 9" : "two 9s"}${a ? (a === 1 ? " followed by one 0" : " followed by two 0s") : ""}`;
    return `Subtraction method: let x = ${x} ${resta} Shortcut rule: numerator ${nn(big)} − ${nn(small)} = ${nn(num)}; denominator, ${regla}: ${nn(den)}. Either way, x = ${f0 === r ? `<b>${gf(r)}</b>, which is already in simplest form` : `${gf(f0)} = <b>${gf(r)}</b>`}.`;
  },
  ir_q: x => `Is the number <b>${x}</b> rational or irrational?`,
  ir_o: ["Rational", "Irrational"],
  ir_r: {
    cuad: (n, r) => `√${n} = ${r}, an integer: it is <b>rational</b>.`,
    nocuad: n => `${n} is not a perfect square, so √${n} is not exact: it has infinitely many digits with no repeating block. It is <b>irrational</b>.`,
    pi: "π = 3.14159… has infinitely many decimal digits with no repeating block: it is <b>irrational</b>.",
    frac: "It is a fraction made of two integers: it is <b>rational</b>.",
    per: "It is a repeating decimal (0.333… = 1/3): it is <b>rational</b>.",
    sinper: "It has infinitely many digits, and no block repeats over and over (each time there is one more zero): it is <b>irrational</b>.",
    cfrac: (n, d, a, b, a1, b1) => `√(${n}/${d}) = ${a}/${b}${a1 === a ? "" : ` = ${a1}/${b1}`}, a fraction: it is <b>rational</b>.`,
    suma: (k, t) => `√${t} is irrational, and a rational number plus an irrational number is never rational: ${k} + √${t} is <b>irrational</b>.`,
    exacto: "It is a terminating decimal: it is <b>rational</b>.",
    e: "e = 2.718281… has infinitely many decimal digits with no repeating block: it is <b>irrational</b>.",
    kpi: k => `π is irrational, and multiplying it by a nonzero rational number keeps it irrational: ${k}π is <b>irrational</b>.`,
    cubo: (n, r) => `∛${n} = ${r}, because ${r}³ = ${n}: it is <b>rational</b>.`,
    nocubo: n => `${n} is not a perfect cube, so ∛${n} is not exact: it is <b>irrational</b>.`,
    prod: (a, b, p, r) => `Careful! √${a} · √${b} = √${p} = ${r}: the product of two irrational numbers can be rational. It is <b>rational</b>.`,
  },

  pf_q: e => `Evaluate <b>${e}</b>.`,
  pf_s: (a, m, n, b, r) => `a<sup>m/n</sup> = (<sup>n</sup>√a)<sup>m</sup>: the ${n === 2 ? "square" : "cube"} root of ${a} is ${m === 1 ? `<b>${b}</b>` : `${b}, and ${b}<sup>${m}</sup> = <b>${r}</b>`}.`,
  pf2_q: r => `Which power is equivalent to the radical <b>${r}</b>?`,
  pf2_s: ok => `The index of the root becomes the denominator of the exponent: <sup>n</sup>√a<sup>m</sup> = a<sup>m/n</sup>. Simplifying: <b>${ok}</b>.`,
  po_q: e => `Write as a single radical: <b>${e}</b>`,
  po_s: (pw, base, s, s2, raw, f, ok) => `As powers: ${pw} = ${base}<sup>${s}</sup>. Common denominator: ${s2} = ${raw ? `${raw} = ` : ""}${f}. Back to a radical: ${base}<sup>${f}</sup> = <b>${ok}</b>.`,
  pn_s: (a, m, n, b, r) => `First the root: the ${n === 2 ? "square" : "cube"} root of ${a} is ${b}${m > 1 ? `; then the power, ${b}<sup>${m}</sup> = ${r}` : ""}. The negative exponent gives the reciprocal: <b>1/${r}</b>.`,
  ps_q: e => `Evaluate <b>${e}</b> (the result is an integer).`,
  ps_s: (div, p, r, q, k, base, v) => `Same base: ${div ? "subtract" : "add"} the exponents. ${p}/${q} ${div ? "−" : "+"} ${r}/${q} = ${div ? p - r : p + r}/${q} = ${k}, so you get ${base}<sup>${k}</sup> = <b>${v}</b>.`,
  re0_q: (n, a) => `How many real solutions does the equation <b>x<sup>${n}</sup> = ${a}</b> have?`,
  re0_o: ["None", "One", "Two"],
  re0_s: [
    (n, a) => `Even exponent and a negative number: no power with an even exponent is negative, so there are <b>no real solutions</b>.`,
    (n, a, b) => `Odd exponent: there is <b>one</b> solution, with the same sign as the number: x = ${a.startsWith("−") ? "−" + b : b}, because ${a.startsWith("−") ? "(−" + b + ")" : b}<sup>${n}</sup> = ${a}.`,
    (n, a, b) => `Even exponent and a positive number: <b>two</b> opposite solutions, x = ${b} and x = −${b}, because ${b}<sup>${n}</sup> = ${a} and (−${b})<sup>${n}</sup> = ${a}.`,
  ],
  re1_q: r => `Simplify the radical <b>${r}</b> and write it with the smallest possible index. What are the index and the exponent inside?`,
  re1_f: ["Index", "Exponent"],
  re1_s: (r, k, r2, n, m) => `Divide the index and the exponent by the same number, ${k}: ${r} = <b>${r2}</b>. Index <b>${n}</b> and exponent <b>${m}</b>.`,
  re2_q: (a, b) => `Which number is greater, <b>${a}</b> or <b>${b}</b>?`,
  re2_o: (a, b) => [`${a} is greater`, `${b} is greater`, "They are equal"],
  re2_s: (L, p, q, r1, r2, s1, s2, t1, t2, A, B, c) => `Rewrite both with the same index, ${L} (the LCM of ${p} and ${q}): ${[...new Set([r1, s1, t1])].join(" = ")}${p === L ? " (it already has that index)" : ""} and ${[...new Set([r2, s2, t2])].join(" = ")}${q === L ? " (it already has that index)" : ""}. ${c === 2 ? `Since ${A} = ${B}, <b>they are equal</b>.` : `Since ${Math.max(A, B)} &gt; ${Math.min(A, B)}, <b>${c === 0 ? r1 : r2}</b> is greater.`}`,
  sc_q: e => `Calculate and write the result in scientific notation (a × 10<sup>n</sup>, with 1 ≤ a &lt; 10): <b>${p1_x(e)}</b>`,
  sc_f: ["Coefficient a", "Exponent n"],
  sc_sum: (t2, t2b, m1, resta, m2b, p, s, fix) => `To add or subtract, the powers of 10 must be the same: write the second number with ${p}: ${p1_x(t2)} = ${p1_x(t2b)}. ${resta ? "Subtract" : "Add"} the coefficients: (${m1} ${resta ? "−" : "+"} ${m2b}) × ${p} = ${fix ? `${s} × ${p}. Adjust the coefficient: <b>${p1_x(fix)}</b>` : `<b>${s} × ${p}</b>`}.`,
  sc_pow: (m, k, mk, e, ek, fix, raw) => `Raise the coefficient to the power and multiply the exponent: ${m}<sup>${k}</sup> = ${mk} and 10<sup>${e} · ${k}</sup> = 10<sup>${ek}</sup>. ${fix ? `That gives ${p1_x(raw)}; adjust the coefficient: <b>${p1_x(fix)}</b>` : `Result: <b>${p1_x(raw)}</b>`}.`,
  sc_root: (odd, x, r2, e2, e0, r, f) => `${odd ? `The exponent ${neg(e0)} is odd, so first rewrite the number: ${p1_x(x)} = ${r2} × 10<sup>${e2}</sup>. ` : ""}Take the root of the coefficient, √${r2} = ${r}, and the root of the power, √10<sup>${e2}</sup> = 10<sup>${f}</sup> (divide the exponent by 2). Result: <b>${r} × 10<sup>${f}</sup></b>.`,
  ra_q: r => `Evaluate <b>${r}</b>.`,
  ra_s: (b, n, x) => `Because ${b.startsWith("−") ? "(" + b + ")" : b}<sup>${n}</sup> = ${x}, the root is <b>${b}</b>.`,
  rm_q: e => `Evaluate <b>${e}</b> (the result is an integer).`,
  rm_s: (a, b, p, m, n, r) => {
    const f = [`${p}²`, ...[m, n].filter(k => k > 1).map(k => `${k}²`)];
    const ds = [...new Set([[a, m], [b, n]].filter(([, k]) => k > 1).map(([x, k]) => `${x} = ${p} · ${k}²`))].join(" and ");
    return `√a · √b = √(a · b). You don't need to multiply it out: ${ds}, so √(${a} · ${b}) = √(${f.join(" · ")}) = ${f.map(x => x.slice(0, -1)).join(" · ")} = <b>${r}</b>.`;
  },
  rd_s: (a, b, p, r) => `√a ÷ √b = √(a ÷ b): √(${a} ÷ ${b}) = √${p} = <b>${r}</b>.`,
  ri_q: e => `Bring the factor inside the radical: <b>${e}</b> = √x. What is x?`,
  rx_q: (e, cube) => `Simplify the radical by taking factors out, and write it as a${cube ? "<sup>3</sup>" : ""}√b, with b as small as possible: <b>${e}</b>`,
  rx_f: ["a (outside)", "b (inside)"],
  rx_s: (r, n, fs, grp, cube, out, a, ins, b) => `Write the prime factorization: ${n} = ${fs}${grp ? " = " + grp : ""}. For each group of ${cube ? "three" : "two"} equal factors, one factor comes out of the root: outside you get ${out}${out === String(a) ? "" : " = " + a}, and inside, ${ins}${ins === String(b) ? "" : " = " + b}. So ${r}${n} = <b>${a}${r}${b}</b>.`,
  rs_q: e => `Simplify each radical, then combine like radicals: <b>${e}</b>`,
  rs_f: b => `Coefficient of √${b}`,
  rs_s: (ext, sub, sum, k, res) => `Take factors out: ${ext}. Substitute: ${sub}. They are like radicals, so add the coefficients: ${sum} = ${k}. Result: <b>${res}</b>.`,
  ri_s: (a, b, r) => `To bring a factor inside the root, square it: ${a}√${b} = √(${a}² · ${b}) = √<b>${r}</b>.`,

  st_q: (f, n) => `The general term of a sequence is a<sub>n</sub> = ${f}. Find a<sub>${n}</sub>.`,
  st_s: (e, r) => `Substitute the value of n: ${e} = <b>${r}</b>.`,
  tg_q: s => `What is the general term of the sequence ${s}, …?`,
  tg_s: (d, a, c, ok) => `Each term is ${Math.abs(d)} ${d > 0 ? "more" : "less"} than the one before, so the formula starts with ${WA_LIN(d, 0)}. For n = 1, ${WA_LIN(d, 0)} gives ${neg(d)}, ${c === 0 ? "and" : "but"} the first term is ${neg(a)}:${c === 0 ? "there is nothing to add" : c > 0 ? `you need to add ${c}` : `you need to subtract ${-c}`}. So a<sub>n</sub> = <b>${ok}</b>.`,
  lu_q: (v, f) => `In what position is the number <b>${v}</b> in the sequence a<sub>n</sub> = ${f}? (If it is not a term of the sequence, enter 0.)`,
  lu_s: (p, q, v, inS, n0) => `Set the general term equal to ${v}: ${WA_LIN(p, q)} = ${v}${q ? ` → ${p}n = ${v - q}` : ""} → n = ${v - q}/${p}${inS ? ` = ${n0}: it is the term a<sub>${n0}</sub>. Its position is <b>${n0}</b>.` : `, which is not a counting number: ${v} is <b>not a term</b> of the sequence (answer: 0).`}`,
  sn_q: s => `What is the next term of the sequence ${s}, …?`,
  sn_s: (d, r) => `Each term is found by ${d < 0 ? "subtracting " + Math.abs(d) + " from" : "adding " + d + " to"} the one before: the next term is <b>${r}</b>.`,
  pa_q: (a1, d, n) => `In an arithmetic sequence, a<sub>1</sub> = ${a1} and the common difference is d = ${d}. Find a<sub>${n}</sub>.`,
  pa_s: (n, a1, n1, d, r) => `a<sub>n</sub> = a<sub>1</sub> + (n − 1) · d → a<sub>${n}</sub> = ${a1} + ${n1} · ${d.startsWith("−") ? "(" + d + ")" : d} = <b>${r}</b>.`,
  pa2_q: (i, ai, j, aj) => `In an arithmetic sequence, a<sub>${i}</sub> = ${ai} and a<sub>${j}</sub> = ${aj}. Find the common difference d and the first term a<sub>1</sub>.`,
  pa2_s: (aj, ai, k, d, a1, i, id) => `There are ${k} steps between the two terms: d = (${aj} − ${ai.startsWith("−") ? "(" + ai + ")" : ai}) / ${k} = <b>${d}</b>. Going back to the first term: from a<sub>${i}</sub> to a<sub>1</sub> there ${i === 2 ? "is 1 step" : `are ${i - 1} steps`}, so a<sub>1</sub> = ${ai} − ${i - 1} · ${d.startsWith("−") ? "(" + d + ")" : d} = ${ai} ${id < 0 ? "+" : "−"} ${Math.abs(id)} = <b>${a1}</b>.`,
  pg_q: (a1, r, n) => `In a geometric sequence, a<sub>1</sub> = ${a1} and the common ratio is r = ${r}. Find a<sub>${n}</sub>.`,
  pg_s: (n, a1, r, e, v) => `a<sub>n</sub> = a<sub>1</sub> · r<sup>n−1</sup> → a<sub>${n}</sub> = ${a1} · ${/^\d+$/.test(r) ? r : "(" + r + ")"}<sup>${e}</sup> = <b>${p1_g(v)}</b>.`,
  pg2_q: s => `The sequence ${s}, … is a geometric sequence. Find the common ratio and the next term.`,
  pg2_s: (b, a, r, n) => `r = ${b} ÷ ${a.startsWith("−") ? "(" + a + ")" : a} = <b>${r}</b>. The next term is <b>${n}</b>.`,
  sa_q: (a1, d, n) => `Find the sum of the first ${n} terms of the arithmetic sequence with a<sub>1</sub> = ${a1} and d = ${d}.`,
  sa_s: (n, an, a1, s, n1, d) => { const P = x => x.startsWith("−") ? "(" + x + ")" : x; return `First, find the last term: a<sub>${n}</sub> = a<sub>1</sub> + (${n} − 1) · d = ${a1} + ${n1} · ${P(d)} = ${an}. Then S<sub>${n}</sub> = (a<sub>1</sub> + a<sub>${n}</sub>) · ${n} / 2 = (${a1} + ${P(an)}) · ${n} / 2 = <b>${p1_g(s)}</b>.`; },
  pg3_q: (i, ai, j, aj) => `In a geometric sequence, a<sub>${i}</sub> = ${p1_g(ai)} and a<sub>${j}</sub> = ${p1_g(aj)}. Find the common ratio r.`,
  pg3_s: (aj, ai, r3, r) => `From one term to the other there are 3 steps, so it has been multiplied by r three times: r³ = ${p1_g(aj)} ÷ ${ai.startsWith("−") ? "(" + p1_g(ai) + ")" : p1_g(ai)} = ${r3}, and r = ∛${r3.startsWith("−") ? "(" + r3 + ")" : r3} = <b>${r}</b>.`,
  pp_q: [
    (V, p, n) => `You invest ${money(V)} at ${p}% annual interest, compounded yearly. How much money will you have after ${n} years? (Use a calculator and round to the nearest cent.)`,
    (V, p, n) => `A cell phone bought for ${money(V)} loses ${p}% of its value every year. How much will it be worth after ${n} years? (Use a calculator and round to the nearest cent.)`,
  ],
  pp_s: (up, p, f, V, n, fn, res, e1, e2) => `${up ? "Going up" : "Losing"} ${p}% every year means multiplying by ${f}: it is a geometric sequence with common ratio ${f}. After ${n} years: ${money(V)} · ${f}<sup>${n}</sup> ${e1} ${money(V)} · ${fn} ${e2} <b>${money(res, true)}</b>.`,
  sp3_q: [
    (a, d, n) => `Maya saves ${money(a)} the first week and, every week after that, ${money(d)} more than the week before. How much will she have saved in all after ${n} weeks?`,
    (a, d, n) => `A theater has ${a} seats in the first row, and each row has ${d} more than the row in front of it. If there are ${n} rows, how many seats are there in all?`,
  ],
  sp3_i: [
    (a, d) => `This is an arithmetic sequence with a<sub>1</sub> = ${a} and d = ${d}: you need to add up its terms.`,
    (a, d) => `This is an arithmetic sequence with a<sub>1</sub> = ${a} and d = ${d}: you need to add up its terms.`,
  ],
  si2_q: t => `Find the infinite sum <b>${t} + …</b> (its terms form a geometric sequence).`,
  si2_s: (t1, t0, m, a1, omr, s) => `The common ratio is r = ${t1} ÷ ${t0} = 1/${m}; since |r| &lt; 1, the infinite sum exists: S = a<sub>1</sub> / (1 − r) = ${a1} / (1 − 1/${m}) = ${a1} ÷ (${omr}) = <b>${s}</b>.`,
  sg_q: (a1, r, n) => `Find the sum of the first ${n} terms of the geometric sequence with a<sub>1</sub> = ${a1} and r = ${r}.`,
  sg_s: (a1, r, n, s) => `S<sub>n</sub> = a<sub>1</sub> · (r<sup>n</sup> − 1) / (r − 1) = ${a1} · (${r}<sup>${n}</sup> − 1) / ${r - 1} = <b>${nn(s)}</b>.`,

  dv_q: (p, d) => `Divide <b>${p}</b> by <b>${d}</b>. Write the quotient and the remainder.`,
  dv_f: ["Quotient", "Remainder"],
  dv_s: (p, d, q, r, steps) => `${steps} Quotient: <b>${q}</b>; remainder: <b>${r}</b>. Check: (${d}) · (${q})${r === "0" ? "" : / /.test(r) ? ` + (${r})` : r.startsWith("−") ? ` − ${r.slice(1)}` : ` + ${r}`} = ${p}.`,
  dv_step: (lead, dl, m, d, prod, next) => `${lead} ÷ ${dl} = ${m}. Multiply: ${m} · (${d}) = ${prod}. Subtract: you get ${next}.`,
  ru_q: (p, d) => `Use synthetic division to divide <b>${p}</b> by <b>${d}</b>.`,
  ru_s: (a, cs, q, r, first, cols) => `Coefficients: ${cs}; ${a} goes on the left. Bring down the ${first}. ${cols}. The bottom row gives the quotient, <b>${q}</b>, and the last number is the remainder, <b>${r}</b>.`,
  re_q: (p, d) => `Without doing the division, find the remainder when <b>${p}</b> is divided by <b>${d}</b>.`,
  re_s: (a, p, r, s, v) => `By the Remainder Theorem, the remainder is P(${a}). Substitute x = ${a} (in parentheses): P(${a}) = ${s} = ${v} = <b>${r}</b>.`,
  rk_q: (p, d) => `What value of k makes <b>${p}</b> divisible by <b>${d}</b>?`,
  rk_s: (a, k, s, v, mk) => `It is divisible if the remainder, P(${a}), is 0. P(${a}) = ${s} + k = ${v} + k = ${mk} + k. For this to be 0: k = <b>${k}</b>.`,
  f2_q: p => `Factor the polynomial <b>${p}</b>.`,
  f2_s: (p, cs, q, ok, steps) => `First factor out the leading coefficient: ${p} = ${cs}(${q}). Now factor ${q}. ${steps} Result, with the leading coefficient in front: <b>${ok}</b>.`,
  f3_q: p => `How many real roots does the polynomial <b>${p}</b> have?`,
  f3_s: (a, p, row, q, f1, k) => `Try the factors of the constant term: x = ${a} gives 0, so it is a root! Synthetic division with a = ${a}: ${row}. That leaves ${p} = (${f1})(${q}). The factor ${q} has no real roots (x² = −${k} is impossible): it is <b>irreducible</b> and can't be factored any further. There is only <b>one</b> real root, x = ${a}.`,
  fa_q: (p, comun) => `Find the integer roots of the polynomial <b>${p}</b> (${comun ? "first factor out the common factor" : "try the factors of the constant term"}).`,
  fa_s: (p, f, steps, rs) => `${steps} Result: ${p} = <b>${f}</b>. The roots are the values that make each factor zero: <b>${rs}</b>.`,
  fa_doble: " (double)",
  fa_comun: (z, q) => `The constant term is 0: factor out ${z === 1 ? "x" : "x²"}, which leaves ${z === 1 ? "x" : "x²"}(${q}).`,
  fa_ruf: (c, dv, r, row, f1, q) => `Factors of ${c}: ${dv}. Try x = ${r}: it gives 0, so it is a root! Synthetic division with a = ${r}: ${row}. That leaves (${f1})(${q}).`,
  fa_quad: (q, s, p, u, v) => `For ${q}: two numbers that add up to ${neg(s)} and multiply to ${neg(p)}: ${u} and ${v}.`,

  bq_q: e => `Solve: <b>${e} = 0</b>`,
  bq_fac: (q, b, c, u, v, sols) => `Factor out x: x(${q}) = 0. A product is 0 when one of its factors is 0: x = 0, or ${q} = 0, which gives x = ${u} and x = ${v}. Solutions: <b>${sols}</b>.`,
  bq_zc: (eq, s) => `${eq} = 0 → z(z − ${s}) = 0: z = 0 or z = ${s}`,
  bq_zf: (eq, s, D, r, z1, z2) => `${eq} = 0 → z = (${s} ± √${D}) / 2 = (${s} ± ${r}) / 2: z = ${z1} or z = ${z2}`,
  bq_s: (eq, how, z1, z2, a, sols) => {
    const back = z => z < 0 ? `z = ${neg(z)} gives no solutions (x² can't be negative)` : z === 0 ? "z = 0 gives x = 0" : `z = ${z} gives x = ±${Math.sqrt(z)}`;
    return `Let z = x² (so x⁴ = z²): ${how}. Undo the substitution: ${back(z1)}; ${back(z2)}. Solutions: <b>${sols}</b>.`;
  },
  di_q: p => `Without solving it, how many solutions does the equation <b>${p} = 0</b> have?`,
  di_o: ["Two solutions", "One solution (a double root)", "No real solutions"],
  di_s: (b, a, c, D, n) => `D = b² − 4ac = ${b.startsWith("−") ? "(" + b + ")" : b}² − 4 · ${a < 0 ? "(" + neg(a) + ")" : a} · ${c.startsWith("−") ? "(" + c + ")" : c} = ${neg(D)}. ${["Since D &gt; 0, there are <b>two solutions</b>.", "Since D = 0, there is <b>one solution</b> (a double root).", "Since D &lt; 0, there are <b>no real solutions</b>."][n]}`,
  sg2_q: e => `Solve the equation <b>${e}</b>.`,
  sg2_o: std => `Remove the parentheses and move everything to one side: <b>${std} = 0</b>.`,
  sg2_p: (sq, rhs, std) => `Expand the square: ${sq} = ${rhs}. Move everything to one side and combine like terms: <b>${std} = 0</b>.`,
  sg2_d: (m6, ex, big, std) => `Multiply both sides by 6 (the LCM of 2 and 3): ${m6}, that is, ${ex}. Move everything to one side: ${big} = 0, and divide by 3: <b>${std} = 0</b>.`,
  sg2_k: (k, std) => k === "−1" ? `The coefficient of x² is negative: multiply everything by −1 (all the signs change), which gives <b>${std} = 0</b>.` : `All the coefficients are multiples of ${k}: divide by ${k}, which gives <b>${std} = 0</b>, with smaller numbers.`,
  sg2_f: (s, s2, m4p, D, r, sols) => `Quadratic formula with a = 1: x = (${s} ± √(${s2} ${m4p < 0 ? "−" : "+"} ${Math.abs(m4p)})) / 2 = (${s} ± √${D}) / 2 = (${s} ± ${r}) / 2: x = <b>${sols[0]}</b> or x = <b>${sols[1]}</b>.`,
  er2_q: e => `Solve the equation <b>${e}</b>.`,
  er2_s: (k, sx, std) => `Excluded value: x = 0 (it makes the denominator zero). Multiply everything by x: x² ${k.startsWith("−") ? "− " + k.slice(1) : "+ " + k} = ${sx}, that is, ${std} = 0.`,
  er2_ok: "Neither solution is 0, the excluded value: both are valid.",
  er3_q: e => `Solve the equation <b>${e}</b>.`,
  er3_no: "No solution",
  er3_s: (a, d, b, c, b1, ab1) => `Excluded value: x = ${a} (it makes the denominator zero). Multiply everything by (${d}): x + ${b === 1 ? "" : b}(${d}) = ${a}, that is, ${b1}x ${c < 0 ? "−" : "+"} ${Math.abs(c)} = ${a}, and ${b1}x = ${ab1}: x = ${a}. But x = ${a} is the excluded value! It is an extraneous solution: the equation has <b>no solution</b>.`,
  er4_q: e => `Solve the equation <b>${e}</b>.`,
  er4_s: (a, b, m, d2, n, d1, l, r, mn, rhs, x) => `Excluded values: x = ${a} and x = ${b}. Multiply both sides by (${d1})(${d2}): ${m === "1" ? "" : m === "−1" ? "−" : m}(${d2}) = ${n === "1" ? "" : n === "−1" ? "−" : n}(${d1}), that is, ${l} = ${r}. Collect like terms: ${mn === "x" ? "" : `${mn} = ${rhs}, so `}x = <b>${x}</b>, which is not an excluded value: it is valid.`,
  ep3_q: (c, d) => `In a right triangle with a hypotenuse of ${c} cm, one leg is ${d} cm longer than the other. How long is the shorter leg?`,
  ep3_s: (c, d, k2, K, D, r, a, b, e2, e1) => `If the shorter leg is x, the other leg is x + ${d}. Pythagorean Theorem: x² + (x + ${d})² = ${c}², that is, ${e2} = 0; dividing by 2, ${e1} = 0. Quadratic formula: x = (−${d} ± √${nn(D)}) / 2 = (−${d} ± ${r}) / 2: x = <b>${a}</b> (the other solution is negative and doesn't work for a length). The legs measure ${a} cm and ${b} cm.`,
  ep4_q: (v, H) => `A ball is thrown straight up, and its height is h = ${v}t − 5t² (h in meters, t in seconds). At what times is it ${H} m high?`,
  ep4_s: (v, H, s, p, t1, t2) => `${v}t − 5t² = ${H} → 5t² − ${v}t + ${H} = 0 → dividing by 5: t² − ${s}t + ${p} = 0. Quadratic formula: t = (${s} ± √(${s * s} − ${4 * p})) / 2 = (${s} ± ${t2 - t1}) / 2: t = <b>${t1}</b> s (on the way up) and t = <b>${t2}</b> s (on the way down). Both are valid.`,
  ep_q: [
    p => `The product of two consecutive positive integers is ${p}. What is the smaller number?`,
    (P, A) => `A rectangle has a perimeter of ${P} m and an area of ${A} m². How long are its sides?`,
    (d, A) => `If you add ${d} cm to the side length of a square, the area of the new square is ${A} cm². What was the side length of the original square?`,
  ],
  ep_s: [
    (p, x, y) => `If the smaller number is x, the next one is x + 1: x(x + 1) = ${p}; that is, x² + x − ${p} = 0. Quadratic formula: x = (−1 ± √(1 + ${nn(4 * p)})) / 2 = (−1 ± √${nn(1 + 4 * p)}) / 2 = (−1 ± ${2 * x + 1}) / 2 (use a calculator for the square root). x = <b>${x}</b>; the other solution, −${y}, is not positive. Check: ${x} · ${y} = ${p} ✓.`,
    (s, p, a, b) => `The length and the width add up to half the perimeter, ${s} m. If one side is x, the other is ${s} − x. Area: x(${s} − x) = ${p}; that is, x² − ${s}x + ${p} = 0. Quadratic formula: x = (${s} ± √(${nn(s * s)} − ${nn(4 * p)})) / 2 = (${s} ± √${(b - a) ** 2}) / 2 = (${s} ± ${b - a}) / 2, so x = ${b} or x = ${a}. The sides are <b>${a}</b> m and <b>${b}</b> m.`,
    (d, A, l, x) => `The new side is x + ${d}: (x + ${d})² = ${A} → x + ${d} = √${A} = ${l} (the negative solution, −${l}, doesn't work for a length) → x = <b>${x}</b> cm.`,
  ],

  ti_q: (e1, e2) => `What type of system is <b>${e1}</b>; <b>${e2}</b>?`,
  ti_o: ["Consistent and independent (one solution)", "Consistent and dependent (infinitely many solutions)", "Inconsistent (no solution)"],
  ti_s: [
    (m, ra, rb) => `Compare the coefficients: to get from the x-coefficient in the first equation to the one in the second, you multiply by ${ra}, and for y, by ${rb}. It isn't the same number: the coefficients aren't proportional, so the lines intersect at one point. The system is <b>consistent and independent</b>.`,
    (m, ra, rb, a, b, c, a2, b2, c2) => `The second equation is the first one multiplied by ${neg(m)}: ${a} · ${P_(neg(m))} = ${a2}, ${b} · ${P_(neg(m))} = ${b2}, and ${c} · ${P_(neg(m))} = ${c2}. They are the same line. The system is <b>consistent and dependent</b>.`,
    (m, ra, rb, a, b, c, a2, b2, c2, mc) => `The coefficients of x and y are multiplied by ${neg(m)} (${a} · ${P_(neg(m))} = ${a2} and ${b} · ${P_(neg(m))} = ${b2}), but the constant term isn't: ${c} · ${P_(neg(m))} = ${mc}, which is not ${c2}. The lines are parallel. The system is <b>inconsistent</b>.`,
  ],
  sm_q: (e1, e2) => `Solve the system: <b>${e1}</b>; <b>${e2}</b>.`,
  sm_s: (m1, m2, e1, e2, A, E, x, a, b, e, ax, rest, y) => `Use elimination to get rid of y: ${m1 === "1" && m2 === "1" ? "the y-terms already have opposite coefficients" : `${m1 === "1" ? "leave the first equation as it is" : `multiply the first equation by ${m1}`} and ${m2 === "1" ? "leave the second as it is" : `multiply the second by ${m2}`}: ${e1} and ${e2}`}. Add the equations: ${A}x = ${E}, so x = <b>${x}</b>. Substitute into the first equation: ${a} · ${P_(x)}${TY(b)} = ${e}; that is, ${ax}${TY(b)} = ${e}, so ${b === "1" ? "" : `${BY(b)} = ${rest} and `}y = <b>${y}</b>. Solution: (${x}, ${y}).`,
  sm2_s: (k6, m, ms, r, rr, A, E, x, mx, y) => `First, rearrange the equations. Multiply the first by 6 (the LCM of 2 and 3): 3x + 2y = ${k6}. In the second, remove the parentheses: ${m}x ${ms.startsWith("−") ? "− " + ms.slice(1) : "+ " + ms} − y = ${r}; that is, ${m}x − y = ${rr}. Elimination: add twice the second equation to the first: ${A}x = ${E}, so x = <b>${x}</b>. In the second equation: ${mx} − y = ${rr}, so y = <b>${y}</b>.`,
  sp_q: [
    (t, j, f) => `A mother is ${["", "", "twice", "three times", "four times", "five times"][t]} as old as her son, and in ${j} ${j === 1 ? "year" : "years"} she will be ${["", "", "twice", "three times", "four times"][f]} as old as he is. How old is each of them?`,
    (n, T) => `A piggy bank holds ${n} bills, some $5 bills and some $10 bills, worth ${money(T)} in all. How many bills of each kind are there?`,
    (p, q, A, u, v, B) => `At a café, ${p} coffees and ${q} muffin${q > 1 ? "s" : ""} cost $${A}; ${u} coffee${u > 1 ? "s" : ""} and ${v} muffins cost $${B}. How much does one coffee cost, and how much does one muffin cost?`,
  ],
  sp_f: [["Mother", "Son"], ["$5 bills", "$10 bills"], ["Price of a coffee", "Price of a muffin"]],
  sp_s: [
    (x, y, t, j, f) => `Let x = the mother's age and y = the son's age. Today, x = ${t}y. In ${j} ${j === 1 ? "year" : "years"}: x + ${j} = ${f}(y + ${j}). Substitute the first equation into the second: ${t}y + ${j} = ${f}y + ${f * j}, so ${t - f === 1 ? "" : `${t - f}y = ${f * j - j} and `}y = ${y}. Then x = ${t} · ${y} = ${x}. The mother is <b>${x}</b> years old, and the son is <b>${y}</b>. Check: in ${j} ${j === 1 ? "year" : "years"}, ${x + j} = ${f} · ${y + j} ✓.`,
    (a, b, n, T) => `Let x = the number of $5 bills and y = the number of $10 bills: x + y = ${n}; 5x + 10y = ${T}. Subtract 5 times the first equation from the second: 5y = ${T} − ${5 * n} = ${T - 5 * n}, so y = ${b}; x = ${n} − ${b} = ${a}. There are <b>${a}</b> five-dollar bills and <b>${b}</b> ten-dollar bills.`,
    (c, t, p, q, A, u, v, B, uA, pB, uq, pv, dv, dE, qt, pc, may, k, kE) => `Let x = the price of a coffee and y = the price of a muffin: ${p}x + ${q === 1 ? "" : q}y = ${A}; ${u === 1 ? "" : u}x + ${v}y = ${B}. Elimination: ${u === p ? `x already has the same coefficient in both, so subtract ${may ? "the first equation from the second" : "the second equation from the first"}: ${k === 1 ? "" : `${k}y = ${kE}, so `}y = ${t}` : `${u === 1 ? "leave the first equation as it is" : `multiply the first equation by ${u}`} and multiply the second by ${p}, so that x has the same coefficient in both: ${u * p}x + ${BY(String(uq))} = ${uA}; ${u * p}x + ${BY(String(pv))} = ${pB}. Subtract: ${BY(neg(dv))} = ${String(dE).replace("-", "−")}, so y = ${t}`}. In the first equation: ${p}x = ${A} − ${qt} = ${pc}, so x = ${c}. A coffee costs <b>$${c}</b>, and a muffin costs <b>$${t}</b>.`,
  ],

  pb_q: [
    p => `Find the vertex of the parabola <b>y = ${p}</b>.`,
    p => `At what point does the parabola <b>y = ${p}</b> cross the y-axis? Write the y-coordinate.`,
    p => `At what points does the parabola <b>y = ${p}</b> cross the x-axis? Write the x-coordinates.`,
    p => `Which way does the parabola <b>y = ${p}</b> open?`,
  ],
  pb_f: ["x-coordinate of the vertex", "y-coordinate of the vertex"],
  pb_o: ["Upward (it has a minimum)", "Downward (it has a maximum)"],
  pb_s: [
    (nb, a2, h, k, s, v) => `${nb === 0 ? "Since b = 0, x<sub>v</sub> = −b/(2a) = <b>0</b>" : `x<sub>v</sub> = −b/(2a) = ${neg(nb)}/${a2 < 0 ? "(" + neg(a2) + ")" : a2} = <b>${h}</b>`}; substitute x = ${h} (in parentheses if it is negative): y<sub>v</sub> = ${s} = ${v} = <b>${k}</b>.`,
    c => `When x = 0, y = c = <b>${c}</b>.`,
    (p, r, mb, D, sq, a2, dbl) => `Solve ${p} = 0 with the quadratic formula: x = (${mb} ± √${D}) / ${a2.startsWith("−") ? "(" + a2 + ")" : a2} = (${mb} ± ${sq}) / ${a2.startsWith("−") ? "(" + a2 + ")" : a2}, so x = <b>${r.split(" and ").join(" and x = ")}</b>${dbl ? " (a double root: the parabola touches the axis at its vertex)" : ""}.`,
    a => `The coefficient of x² is ${neg(a)}, ${a > 0 ? "which is positive: the parabola opens <b>upward</b>" : "which is negative: the parabola opens <b>downward</b>"}.`,
  ],
  pm_q: [
    P => `You want to use ${P} m of fencing to enclose a rectangular plot of land with the greatest possible area. What is that maximum area, in m²?`,
    P => `You want to use ${P} m of fencing to enclose a rectangular plot of land next to a wall (the wall forms the fourth side). What is the maximum area, in m²?`,
    p => `At how many points does the parabola <b>y = ${p}</b> cross the x-axis?`,
    p => `What is the vertex of the parabola <b>y = ${p}</b>?`,
  ],
  pm_o: ["At two points", "At one point (the vertex)", "At no points"],
  pm_s: [
    (P, h, L, A) => `If one side is x, the other is ${h} − x (half of the fencing). Area: A = x(${h} − x) = −x² + ${h}x, a parabola that opens downward, so its vertex is the maximum. x<sub>v</sub> = −b/(2a) = −${h}/(2 · (−1)) = ${L}. The sides are ${L} and ${h} − ${L} = ${L} (a square!), and the area is ${L} · ${L} = <b>${A}</b> m².`,
    (P, L, h, A) => `If the two sides that meet the wall are x each, the other side is ${P} − 2x. Area: A = x(${P} − 2x) = −2x² + ${P}x, which opens downward. x<sub>v</sub> = −${P}/(2 · (−2)) = ${L}. Sides: ${L} and ${P} − 2 · ${L} = ${h}; area: ${L} · ${h} = <b>${A}</b> m².`,
    (b, a, c, D, n) => `D = b² − 4ac = ${b.startsWith("−") ? "(" + b + ")" : b}² − 4 · ${a} · ${c} = ${D}. ${["Since D &gt; 0, it crosses the x-axis at <b>two points</b>.", "Since D = 0, it touches the x-axis at <b>one point</b>, the vertex.", "Since D &lt; 0, it <b>doesn't cross</b> the x-axis."][n]}`,
    (f, h, q, a) => `In vertex form, y = a(x − h)² + k, the vertex is (h, k). Here the expression in parentheses is ${f}, which equals 0 when x = ${h}: the vertex is (<b>${h}</b>, <b>${q}</b>). ${a > 0 ? "Since a &gt; 0, it is a minimum." : "Since a &lt; 0, it is a maximum."}`,
  ],
  rc_q: [
    (m, P) => `Write the equation of the line with slope ${m} that passes through the point P${P}, in the form y = mx + b.`,
    (e, P) => `Write the equation of the line parallel to y = ${e} that passes through the point P${P}, in the form y = mx + b.`,
    (r, q, T) => `A plumber charges a flat fee for a house call plus ${money(r)} for each hour of work. For ${q} hours, the bill came to ${money(T)}. How much is the house-call fee?`,
    (r, q, T) => `A bike shop charges a flat fee for a tune-up plus ${money(r)} for each part it replaces. For ${q} parts, the bill came to ${money(T)}. How much is the tune-up fee?`,
  ],
  rc_hint: "Write only what goes after “y =”, for example: −3x + 11",
  rc_par: m => `Parallel: same slope, m = ${m}. `,
  rc_s: (y0, m, xx, mx, res, m2, x0, n, y02) => `Point-slope form: y − ${P_(y0)} = ${m === "1" ? "" : m === "−1" ? "−" : m}(${xx}); that is, y = ${mx} ${y0.startsWith("−") ? "− " + y0.slice(1) : "+ " + y0}, so y = <b>${res}</b>. Check: for x = ${x0}, ${!n && (m2 === "1" || m2 === "−1") ? `you get y = ${y02}` : `y = ${m2 === "1" ? "" : m2 === "−1" ? "−" : m2 + " · "}${P_(x0)}${n ? (n < 0 ? " − " : " + ") + Math.abs(n) : ""} = ${y02}`}, which is the y-coordinate of the point ✓.`,
  rc_s2: (r, q, T, rq, F) => `This is a linear function: its slope is ${r} (dollars per unit), and it passes through the point (${q}, ${T}). Point-slope form: y − ${T} = ${r}(x − ${q}); that is, y = ${r}x − ${rq} + ${T} = ${r}x + ${F}. The fixed part (x = 0) is <b>${money(F)}</b>.`,
  fe_q: [
    "Look at the graph of the function. What is its domain?",
    "Look at the graph of the function. What is its range?",
    up => `Look at the graph of the function. On what interval is it ${up ? "decreasing" : "increasing"}?`,
    up => `Look at the graph of the function. What is its absolute ${up ? "minimum" : "maximum"} (the y-value)?`,
  ],
  fe_s: [
    (a, b, ok) => `The domain is the set of x-values that the graph covers: from ${a} to ${b}, with the endpoints included (the dots are filled in): <b>${ok}</b>. Careful: the domain is read on the x-axis, not on the y-axis.`,
    (a, b, ok) => `The range is the set of y-values the function takes: from the lowest, ${a}, to the highest, ${b}: <b>${ok}</b>. It is read on the y-axis.`,
    (up, a, b, ok) => `Reading from left to right, the graph goes ${up ? "down" : "up"} between x = ${a} and x = ${b}: it is ${up ? "decreasing" : "increasing"} on <b>${ok}</b>. Intervals are given with x-values, not y-values.`,
    (up, v, at, rel, xr, dif) => `The absolute ${up ? "minimum" : "maximum"} is the ${up ? "lowest" : "highest"} y-value on the whole graph: y = <b>${v}</b> (at x = ${at}).${dif ? ` Careful: the relative ${up ? "minimum" : "maximum"}, at x = ${xr}, is ${rel}, but it isn't the ${up ? "lowest" : "highest"} value: the absolute one is at an endpoint of the graph.` : ""}`,
  ],
  ip_q: [
    (a, b, c) => `It takes ${a} identical faucets ${b} hours to fill a tank. How many hours would it take ${c} faucets?`,
    (a, b, c) => `A train traveling at ${a} km/h takes ${b} hours to make a trip. How many hours would it take at ${c} km/h?`,
    (a, b, c) => `A pack of stickers is shared equally: if ${a} friends share it, each one gets ${b} stickers. How many stickers does each one get if there are ${c} friends?`,
  ],
  ip_s: [
    (a, b, k, c, r) => `Faucets and hours are inversely proportional (twice as many faucets, half the time): the product is constant, k = ${a} · ${b} = ${k}. With ${c} faucets: t = ${k} ÷ ${c} = <b>${r}</b> ${r === 1 ? "hour" : "hours"}.`,
    (a, b, k, c, r) => `Speed and time are inversely proportional: k = ${a} · ${b} = ${k} km (the distance). At ${c} km/h: t = ${k} ÷ ${c} = <b>${r}</b> ${r === 1 ? "hour" : "hours"}.`,
    (a, b, k, c, r) => `The number of friends and the number of stickers per person are inversely proportional: k = ${a} · ${b} = ${k} stickers in all. Shared among ${c}: ${k} ÷ ${c} = <b>${r}</b> stickers each.`,
  ],
  iq_q: k => `In which quadrants are the branches of the function <b>y = ${k}/x</b>, and is it increasing or decreasing on each branch?`,
  iq_o: ["Quadrants I and III, decreasing on each branch", "Quadrants II and IV, increasing on each branch", "Quadrants I and III, increasing on each branch", "Quadrants II and IV, decreasing on each branch"],
  iq_s: [
    k => `k = ${k} &gt; 0: x and y have the same sign, so the branches are in <b>Quadrants I and III</b>, and on each branch, as x increases, y decreases: <b>decreasing</b>.`,
    k => `k = ${k} &lt; 0: x and y have opposite signs, so the branches are in <b>Quadrants II and IV</b>, and on each branch the function is <b>increasing</b>.`,
  ],
  iv_q: P => `The graph of an inverse variation function y = k/x passes through the point ${P}. What is the value of k?`,
  iv_s: (x, y, k) => `k = x · y = ${x} · ${y.startsWith("−") ? "(" + y + ")" : y} = <b>${k}</b>.`,
  iv2_q: (k, x) => `For the function y = ${k}/x, find the value of y when x = ${x}.`,
  iv2_s: (k, x, v) => `y = ${fin(`${k}/${x.startsWith("−") ? "(" + x + ")" : x}`, v)}.`,

  // [question, index of the answer in lg_n, explanation]
  lg_n: () => ["The perpendicular bisector of a segment", "The bisector of an angle","A circle", "Two parallel lines", "The line halfway between them, parallel to both"],
  lg: (r, d) => [
    ["What figure is formed by the points in the plane that are the same distance from two points A and B?", 0, "Every point on the <b>perpendicular bisector</b> of AB (the line perpendicular to AB through its midpoint) is the same distance from A as from B, and no other point is."],
    ["What figure is formed by the points inside an angle that are the same distance from both of its sides?", 1, "The points that are equidistant from the two sides form the <b>angle bisector</b>, the ray that divides the angle into two equal angles."],
    [`What figure is formed by the points in the plane that are ${r} cm from a point O?`, 2, `All the points ${r} cm from O form the <b>circle</b> with center O and radius ${r} cm (just the curve, not the region inside it).`],
    [`What figure is formed by the points in the plane that are ${d} cm from a line?`, 3, `There are points ${d} cm from the line on both sides of it: they form <b>two parallel lines</b>, one on each side.`],
    ["What figure is formed by the points in the plane that are the same distance from two parallel lines?", 4, "The points that are equidistant from two parallel lines form another parallel line right in the middle: the <b>line halfway between them</b>."],
    ["Where are the centers of all the circles that pass through two points A and B?", 0, "The center is the same distance (the radius) from A and from B, so it lies on the <b>perpendicular bisector</b> of AB."],
  ],
  lga: (r, d) => [
    ["A lifeguard wants to stand the same distance from two buoys, A and B. On what line should the lifeguard be?", 0, "The lifeguard has to be the same distance from A and from B: on the <b>perpendicular bisector</b> of segment AB."],
    ["A boat wants to sail through an angle-shaped bay, always staying the same distance from both shores. What line does it follow?", 1, "Being equidistant from the two sides of an angle means being on its <b>angle bisector</b>."],
    [`A goat is tied to a post with a ${r} m rope. What line marks the edge of the area it can reach?`, 2, `The farthest points it can reach are ${r} m from the post: a <b>circle</b> with a radius of ${r} m.`],
    ["A line is painted down the center of a straight road, the same distance from both edges. What is that line?", 4, "The edges are two parallel lines, and the line that is equidistant from both of them is the <b>line halfway between them</b>."],
    [`Trees are going to be planted ${d} m from a straight railroad track. Where can they go?`, 3, `They can go ${d} m from the track, on either side: on <b>two lines parallel</b> to the track.`],
  ],
  lgp_n: ["The circumcenter", "The incenter", "The centroid", "The orthocenter"],
  lgp: [
    ["Which point of a triangle is the same distance from all three vertices?", 0, "It lies on all three perpendicular bisectors, so it is equidistant from the three vertices: it is the <b>circumcenter</b>."],
    ["Which point of a triangle is the same distance from all three sides?", 1, "It lies on all three angle bisectors, so it is equidistant from the three sides: it is the <b>incenter</b>."],
    ["At what point do the medians of a triangle meet (each one goes from a vertex to the midpoint of the opposite side)?", 2, "The medians meet at the <b>centroid</b>, the triangle's center of gravity."],
    ["At what point do the altitudes of a triangle meet?", 3, "The altitudes meet at the <b>orthocenter</b>."],
    ["What is the center of the circle that passes through the three vertices of a triangle?", 0, "That center is the same distance from all three vertices: it is the <b>circumcenter</b>, where the perpendicular bisectors meet."],
    ["What is the center of the circle inscribed in a triangle (the one that touches all three sides)?", 1, "That center is the same distance from all three sides: it is the <b>incenter</b>, where the angle bisectors meet."],
  ],
  in_q: [
    c => `A central angle of a circle measures ${c}°. What is the measure of an inscribed angle that intercepts the same arc?`,
    i => `An inscribed angle in a circle measures ${i}°. What is the measure of the central angle that intercepts the same arc?`,
    a => `AB is a diameter of a circle, and C is another point on the circle. If angle CAB measures ${a}°, what is the measure of angle CBA?`,
    a => `A quadrilateral is inscribed in a circle. One of its angles measures ${a}°. What is the measure of the opposite angle?`,
  ],
  in_s: [
    (c, r) => `An inscribed angle measures half of the central angle: ${c}° ÷ 2 = <b>${r}°</b>.`,
    (i, r) => `The central angle measures twice the inscribed angle: 2 · ${i}° = <b>${r}°</b>.`,
    (a, r) => `The angle at C is inscribed in a semicircle, so it measures 90°. The three angles of the triangle add up to 180°: CBA = 180° − 90° − ${a}° = <b>${r}°</b>.`,
    (a, r) => `Opposite angles of a quadrilateral inscribed in a circle add up to 180°: 180° − ${a}° = <b>${r}°</b>.`,
  ],

  af_q: [
    L => `A regular hexagon has ${L} cm sides. Find its apothem and its area (round to the nearest tenth).`,
    (b, h) => `A window is shaped like a rectangle ${b} dm wide and ${h} dm tall, with a semicircle on top (its diameter is the top side). What is its area, in dm²? (Round to the nearest tenth.)`,
  ],
  af_f: ["Apothem (cm)", "Area (cm²)"],
  af_s: [
    (L, m, L2, m2, a2, a, P, A) => `In a regular hexagon, the radius is the same length as the side, ${L} cm. The apothem is a leg of the right triangle whose hypotenuse is the radius (${L}) and whose other leg is half the side (${m}): a = √(${L}² − ${m}²) = √(${L2} − ${m2}) = √${a2} ≈ <b>${a}</b> cm. Perimeter: 6 · ${L} = ${P} cm. Area: P · a / 2 ≈ ${P} · ${a} / 2 ≈ <b>${A}</b> cm².`,
    (b, h, bh, r, s, A) => `Rectangle: ${b} · ${h} = ${bh} dm². Semicircle: its diameter is the width, ${b}, so the radius is ${r}: π · ${r}² / 2 ≈ ${s} dm². Total: ${bh} + ${s} ≈ <b>${A}</b> dm².`,
  ],
  tp_q: [
    (c, b, x) => `A straight ramp ${c} m long rises ${b} m. How far does it run horizontally? How high is a point on the ramp that is ${x} m from the foot of the ramp, measured horizontally?`,
    (c, b, x) => `A taut cable ${c} m long runs from the top of a ${b} m pole to the ground. How far from the foot of the pole is the anchor point? At ${x} m from the anchor point, toward the pole, how high is the cable?`,
  ],
  tp_f: ["Horizontal distance (m)", "Height (m)"],
  tp_s: (c, b, d, a, x, h) => `Pythagorean Theorem: the horizontal distance is √(${c}² − ${b}²) = √${d} = <b>${a}</b> m. Triangle Proportionality Theorem: the small triangle (horizontal ${x}, height h) is nested inside the large one (horizontal ${a}, height ${b}), so h/${x} = ${b}/${a} and h = ${b} · ${x} / ${a} = <b>${h}</b> m.`,
  ve_q: (A, B) => `Find the components and the magnitude of the vector from A${A} to B${B}.`,
  ve_f: "Magnitude",
  ve_s: (bx, ax, by, ay, v, v1, v2, s, m) => `Components: terminal point minus initial point, AB =(${bx} − ${ax}, ${by} − ${ay}) = <b>${v}</b>. Magnitude (Pythagorean Theorem): √(${v1}² + ${v2}²) = √${s} = <b>${m}</b>.`,
  ve2_q: (u, v) => `A translation by the vector u = ${u} is followed by a translation by the vector v = ${v}. What is the vector of the single translation that is equivalent to both?`,
  ve2_s: (u1, v1, u2, v2, r) => `Translating by u and then by v is the same as translating by the sum u + v = (${u1} + ${v1}, ${u2} + ${v2}) = <b>${r}</b>.`,
  s2_q: [
    P => `Find the reflection of the point P${P} across the line y = x.`,
    (P, O) => `Find the reflection of the point P${P} through the point O${O}.`,
  ],
  s2_s: [
    r => `A reflection across the line y = x swaps the coordinates: P′ = <b>${r}</b>.`,
    (O, a, x, b, y, r, a2, b2) => `O${O} is the midpoint of PP′, so P′ = (2 · ${a} − ${x}, 2 · ${b} − ${y}) = (${a2} − ${x}, ${b2} − ${y}) = <b>${r}</b>.`,
  ],
  or_fig: [["an equilateral triangle", 3], ["a square", 4], ["a regular pentagon", 5], ["a regular hexagon", 6], ["a regular octagon", 8], ["a regular decagon", 10], ["a regular dodecagon", 12], ["a rectangle (that isn't a square)", 2], ["a rhombus (that isn't a square)", 2], ["a regular five-pointed star", 5], ["a regular six-pointed star", 6], ["a regular nonagon (9 sides)", 9]],
  or_q: f => `What is the order of rotational symmetry of ${f}? And what is the smallest angle of rotation that maps it onto itself?`,
  or_f: ["Order", "Angle (°)"],
  or_s: (f, n, a) => `In one full turn about its center, ${f} matches up with itself ${n} times: its order of rotational symmetry is <b>${n}</b>, and the smallest angle is 360° ÷ ${n} = <b>${a}°</b>.`,
  oc_q: (a, b, same) => `A rotation of ${a}° counterclockwise is followed by a rotation of ${b}° ${same ? "counterclockwise" : "clockwise"} about the same center. What single rotation is equivalent to both? Give its angle in degrees.`,
  oc_s: (a, b, same, t) => same ? `Two rotations about the same center are equivalent to one rotation by the sum of the angles: ${a + b > 360 ? `${a}° + ${b}° = ${a + b}°, which is one full turn plus ${a + b - 360}°: <b>${a + b - 360}°</b>` : `${a}° + ${b}° = <b>${a + b}°</b>`}.` : `The second rotation goes in the opposite direction, so subtract: ${a}° − ${b}° = ${neg(t)}°. It is equivalent to a rotation of <b>${Math.abs(t)}°</b> ${t > 0 ? "counterclockwise" : "clockwise"}.`,
  mo_n: ["", "", "", "equilateral triangle", "square", "regular pentagon", "regular hexagon", "regular heptagon", "regular octagon", "regular nonagon", "regular decagon", "regular hendecagon", "regular dodecagon"],
  mo_o: ["Yes", "No"],
  mo_q: [
    (n, f) => `Can you cover the plane, with no gaps or overlaps, using only identical ${f}s (${n} sides)?`,
    f => `In the regular tessellation made of ${f}s, how many ${f}s meet at each vertex?`,
    g => `At one vertex of a tessellation, these regular polygons meet: ${g}. How many sides does the regular polygon that completes the vertex have?`,
  ],
  mo_s: [
    (n, a, ok, k, e1, e2) => `Interior angle: (${n} − 2) · 180° / ${n} ${e1} ${a}°. To cover the plane, several of them have to add up to 360° at each vertex: 360° ÷ ${a}° ${e2} ${k}${ok ? `, a whole number: <b>yes</b> (${k} of them meet at each vertex).` : `, which is not a whole number: <b>no</b>.`}`,
    (n, a, k) => `Each interior angle measures ${a}°, and at a vertex the angles have to add up to 360°: 360° ÷ ${a}° = <b>${k}</b>.`,
    (s, sum, f, name, m) => `Angles: ${s} = ${d(sum)}°. What's missing is 360° − ${d(sum)}° = ${d(f)}°, which is the interior angle of the ${name}: <b>${m}</b> sides.`,
  ],
  ge_q: [
    (a, b) => `Two cities are at longitudes ${a} and ${b}. What is the difference in solar time between them, in hours?`,
    (a, b) => `Two places are on the same meridian, at latitudes ${a} and ${b}. About how far apart are they, in km? (Use 1° ≈ 111 km.)`,
    c => `A place has the coordinates ${c}. Which hemispheres is it in?`,
    (h0, L) => `When it is ${p3_tm(h0)} solar time in Greenwich, what is the solar time at a place at longitude ${L}? (Write the time with a.m. or p.m., for example: 3 p.m.)`,
  ],
  ge_h: [
    (d, nm) => `One of the two is ${nm ? "on the equator" : "on the prime meridian (Greenwich)"}: the difference is ${d}°. `,
    (a, b, nm) => `They are on opposite sides of ${nm ? "the equator" : "the prime meridian (Greenwich)"}, so add: ${a}° + ${b}° = ${a + b}°. `,
    (a, b, nm) => `They are on the same side of ${nm ? "the equator" : "the prime meridian (Greenwich)"}, so subtract: ${a}° − ${b}° = ${a - b}°. `,
  ],
  ge_o: ["Northern and Western", "Northern and Eastern", "Southern and Western", "Southern and Eastern"],
  // casilla de texto: la hora de 12 h (normText quita los puntos: «3 p.m.», «3 PM», «3pm», «3:00 pm»)
  ge_ans: h => {
    const h12 = h % 12 || 12, ap = h < 12 ? "a.m." : "p.m.", ans = [`${h12} ${ap}`, `${h12}${ap}`, `${h12}:00 ${ap}`, `${h12}:00${ap}`];
    if (h === 12) ans.push("noon", "12 noon", "12:00 noon");
    if (h === 0) ans.push("midnight", "12 midnight", "12:00 midnight");
    return { kind: "text", ans };
  },
  ge_s: [
    (d, h) => `The Earth rotates 360° in 24 hours: 15° per hour. ${d}° ÷ 15 = <b>${h} h</b>.`,
    (d, k) => `Difference in latitude: ${d}°. Distance ≈ ${d} · 111 = <b>${nn(k)} km</b>.`,
    ok => `Latitude tells you north or south of the equator; longitude, east or west of the prime meridian (Greenwich): <b>the ${ok} Hemispheres</b>.`,
    (L, n, e, h0, h) => `${L}° ÷ 15° = ${n} ${n === 1 ? "time zone" : "time zones"} ${e ? "east" : "west"} of Greenwich. To the east, the sun rises earlier, so the time is ahead; to the west, it is behind. ${n} ${n === 1 ? "hour" : "hours"} ${e ? "later" : "earlier"} than ${p3_tm(h0)} is <b>${p3_tm(h)}</b>${h0 + (e ? n : -n) > 23 ? " the next day." : h0 + (e ? n : -n) < 0 ? " the day before." : p3_tm(h).endsWith(".") ? "" : "."}`,
  ],
  ph_sol: [
    [[[4, 3]], 3, "a tetrahedron"], [[[6, 4]], 3, "a cube"], [[[8, 3]], 4, "an octahedron"], [[[12, 5]], 3, "a dodecahedron"], [[[20, 3]], 5, "an icosahedron"],
    [[[12, 5], [20, 6]], 3, "the truncated icosahedron, the shape of a soccer ball"], [[[8, 3], [6, 4]], 4, "a cuboctahedron"], [[[2, 6], [6, 4]], 3, "a hexagonal prism"],
    [[[2, 5], [5, 4]], 3, "a pentagonal prism"], [[[8, 6], [6, 4]], 3, "a truncated octahedron"],
  ],
  ph_c: (c, n) => `${c} ${["", "", "", "triangular", "square", "pentagonal", "hexagonal"][n]} faces`,
  ph_and: l => p3_and(l),
  pe_n: ["a tetrahedron", "an octahedron", "a dodecahedron", "an icosahedron"],
  ph_q: (f, k) => `A polyhedron has ${f}, and ${k} faces meet at each vertex. How many edges and how many vertices does it have?`,
  ph_f: ["Edges", "Vertices"],
  ph_s: (l, L, A, k, V, C, name) => `Count the sides of all the faces: ${l} = ${L}. Each edge is a side of 2 faces: E = ${L} ÷ 2 = <b>${A}</b>. Each vertex belongs to ${k} faces: V = ${L} ÷ ${k} = <b>${V}</b>. Check with Euler's formula: F + V = ${C} + ${V} = ${C + V} = E + 2 ✓. (It is ${name}.)`,
  ph_pr: n => `a prism with a ${n}-sided base`,
  ph_py: n => `a pyramid with a ${n}-sided base`,
  pe_q: [
    (C, V, A) => `A polyhedron has ${V} vertices and ${A} edges. How many faces does it have?`,
    (C, V, A) => `A polyhedron has ${C} faces and ${A} edges. How many vertices does it have?`,
    (C, V, A) => `A polyhedron has ${C} faces and ${V} vertices. How many edges does it have?`,
  ],
  pe_s: [
    (C, V, A, n) => `Euler's formula: F + V = E + 2 → F + ${V} = ${A} + 2 → F = ${A + 2} − ${V} = <b>${C}</b> faces. (It could be ${n}.)`,
    (C, V, A, n) => `Euler's formula: F + V = E + 2 → ${C} + V = ${A} + 2 → V = ${A + 2} − ${C} = <b>${V}</b> vertices. (It could be ${n}.)`,
    (C, V, A, n) => `Euler's formula: F + V = E + 2 → ${C} + ${V} = E + 2 → E = ${C + V} − 2 = <b>${A}</b> edges. (It could be ${n}.)`,
  ],
  pa_n: ["tetrahedron", "octahedron", "icosahedron"],
  pa_q3: (n, L) => `What is the surface area of a regular ${n} with ${L} cm edges? (Round to the nearest tenth.)`,
  pa_s3: (L, m, h, a1, n, A) => `Each face is an equilateral triangle with a side length of ${L} cm. Its height, by the Pythagorean Theorem: √(${L}² − ${m}²) ≈ ${h} cm. Area of one face: ${L} · ${h} ÷ 2 ≈ ${a1} cm². There are ${n} faces: ${n} · ${a1} ≈ <b>${A}</b> cm².`,
  cp_q: [
    (L, h) => `A square pyramid has a base side of ${L} cm and a height of ${h} cm. Find the slant height of the pyramid (the height of each lateral face) and its surface area.`,
    (L, h) => `A square pyramid has a base side of ${L} cm and a height of ${h} cm. It is cut halfway up its height by a plane parallel to the base. What is the volume of the frustum of the pyramid that is left at the bottom, in cm³?`,
    (r, h) => `A cone has a radius of ${r} cm and a height of ${h} cm. Find its slant height and its lateral area (round to the nearest tenth).`,
    (r, g) => `What is the central angle of the sector in the net of a cone with a radius of ${r} cm and a slant height of ${g} cm, in degrees?`,
  ],
  cp_f: ["Slant height (cm)", "Surface area (cm²)", "Slant height (cm)", "Lateral area (cm²)"],
  cp_s: [
    (h, k, s, a, P, AL, AB, AT) => `The slant height is the hypotenuse of a right triangle whose legs are the height (${h}) and half the side (${k}): a′ = √(${h}² + ${k}²) = √${nn(s)} = <b>${a}</b> cm. Lateral area: perimeter · a′ ÷ 2 = ${P} · ${a} ÷ 2 = ${nn(AL)} cm². Base: ${nn(AB)} cm². Surface area: ${nn(AL)} + ${nn(AB)} = <b>${nn(AT)}</b> cm².`,
    (L, h, Vg, l, hh, Vp, Vt) => `The frustum is the large pyramid minus the small one. By the Triangle Proportionality Theorem, the small pyramid has half the height and half the side length. Large: ${L}² · ${h} ÷ 3 = ${nn(Vg)} cm³. Small: ${l}² · ${hh} ÷ 3 = ${nn(Vp)} cm³. Frustum: ${nn(Vg)} − ${nn(Vp)} = <b>${nn(Vt)}</b> cm³.`,
    (h, r, s, g, rg, AL) => `Slant height (Pythagorean Theorem, with the height and the radius): ℓ = √(${h}² + ${r}²) = √${nn(s)} = <b>${g}</b> cm. Lateral area: π · r · ℓ = π · ${r} · ${g} = ${rg}π ≈ <b>${AL}</b> cm².`,
    (r, g, r2, g2, f, a) => `The arc of the sector is as long as the circumference of the base: 2π · ${r} = ${r2}π. The full circle of radius ${g} has a circumference of ${g2}π. The sector is ${r2}π ÷ ${g2}π = ${f} of a full turn: 360° · ${f} = <b>${a}°</b>.`,
  ],

  ds_q: d => `Find the mean, the variance, and the standard deviation of the data: ${d}. (Round the variance and the standard deviation to two decimal places.)`,
  ds_f: ["Mean", "Variance", "Standard deviation"],
  ds_s: (m, sq, n, v, s, sum, tot, sqs, ssq, exact) => `Mean = (${sum}) ÷ ${n} = ${tot} ÷ ${n} = ${m}. Squared deviations: ${sq}; their sum is ${ssq}. Variance = ${ssq} ÷ ${n} ${exact ? "=" : "≈"} <b>${v}</b>. Standard deviation = √(${ssq} ÷ ${n}) ${window.WA.H.eq(Math.sqrt(ssq / n), 2)} <b>${s}</b>.`,
  cv_q: (d, s) => `The data set ${d} has a standard deviation of ${s}. Find the coefficient of variation, as a percent. (Round to the nearest tenth.)`,
  cv_s: (s, m, cv) => `CV = (standard deviation ÷ mean) × 100 = (${s} ÷ ${m}) × 100 ≈ <b>${cv}%</b>.`,
  dt2_q: t => `Find the mean, the variance, and the standard deviation of the data in this table, using the shortcut formula (round to two decimal places):${t}`,
  dt2_s: (xf, sx, N, m, x2f, sx2, a, b, v, s) => `N = ${N}. Mean: (${xf}) ÷ ${N} = ${nn(sx)} ÷ ${N} = <b>${m}</b>. Shortcut formula: variance = Σx<sub>i</sub>²f<sub>i</sub> / N − x̄². Σx<sub>i</sub>²f<sub>i</sub> = ${x2f} = ${nn(sx2)}; ${nn(sx2)} ÷ ${N} ${window.WA.H.eq(sx2 / N, 4)} ${a} and x̄² = ${b}, so variance ${window.WA.H.eq(sx2 / N - (sx / N) ** 2, 2)} <b>${v}</b>. Standard deviation ${window.WA.H.eq(Math.sqrt(sx2 / N - (sx / N) ** 2), 2)} <b>${s}</b>.`,
  ft_table: (vals, fs) => {
    const B = 'style="border:1px solid #a2a9b1;padding:4px 10px;text-align:center"';
    return `<table style="border-collapse:collapse;margin:8px 0"><tr><th ${B}>x<sub>i</sub></th>${vals.map(v => `<td ${B}>${v}</td>`).join("")}</tr><tr><th ${B}>f<sub>i</sub></th>${fs.map(f => `<td ${B}>${f}</td>`).join("")}</tr></table>`;
  },
  ag_table: (cls, fs) => {
    const B = 'style="border:1px solid #a2a9b1;padding:4px 10px;text-align:center"';
    return `<table style="border-collapse:collapse;margin:8px 0"><tr><th ${B}>Class</th>${cls.map(c => `<td ${B}>${c}</td>`).join("")}</tr><tr><th ${B}>f<sub>i</sub></th>${fs.map(f => `<td ${B}>${f}</td>`).join("")}</tr></table>`;
  },
  ag_q: [
    t => `Find the mean of the grouped data in this table (round to two decimal places):${t}`,
    t => `What is the modal class of the grouped data in this table?${t}`,
    t => `What is the median class of the grouped data in this table?${t}`,
    t => `What is the median of the data in this table?${t}`,
  ],
  ag_s: [
    (mk, xf, sx, N, m, e) => `Each class is represented by its class midpoint: ${mk}. Σx<sub>i</sub>f<sub>i</sub> = ${xf} = ${sx}, and N = ${N}. Mean ≈ ${sx} ÷ ${N} ${e} <b>${m}</b>.`,
    (c, f) => `The modal class is the one with the highest frequency: <b>${c}</b>, with ${f} data values.`,
    (N, h, acc, c) => `Half of ${N} is ${h}. Cumulative frequencies: ${acc}. The first one to reach ${h} is the one for <b>${c}</b>: that is the median class.`,
    (N, h, acc, ent, pos, me) => `N = ${N}; half of that is ${h}. Cumulative frequencies: ${acc}. ${ent ? `Since ${h} is a whole number, the median is the mean of the ${p3_ord(pos)} and ${p3_ord(pos + 1)} values` : `The value in the middle is the ${p3_ord(Math.ceil(pos))} one`}: median = <b>${me}</b>.`,
  ],
  mu_ctx: [
    ["A school has", ["Middle school", "High school", "Vocational"], "students"],
    ["A sports club has", ["Youth", "Teen", "Adult"], "members"],
    ["A company has", ["Production", "Office", "Sales"], "employees"],
  ],
  mu_q: (g, N, names, n, u) => `${g} ${N[0]} ${names[0].toLowerCase()} ${u}, ${N[1]} ${names[1].toLowerCase()} ${u}, and ${N[2]} ${names[2].toLowerCase()} ${u}. You want a proportional stratified sample of ${n}. How many should you choose from each group?`,
  mu_s: (sum, T, names, N, ps, m, n) => `Total: ${sum} = ${nn(T)}. Each group makes up the same share of the sample as it does of the population: ${names.map((nm, i) => `${nm}: ${nn(N[i])}/${nn(T)} = ${ps[i]} → ${ps[i]} · ${n} = <b>${m[i]}</b>`).join("; ")}. Check: ${m.join(" + ")} = ${n}.`,
  sesgo_q: q => `${q} Is the sample biased?`,
  sesgo_o: ["Yes, it is biased", "No, it is a good sample"],
  sesgo: [
    ["To find out how much students like the food in the school cafeteria, you survey only the students who go back for seconds.", 1, "<b>Yes</b>: the students who go back for seconds are exactly the ones who like it most; the sample doesn't represent everyone."],
    ["To estimate the mean height of the students at a school with grades 7–12, you measure only the 7th graders.", 1, "<b>Yes</b>: the 7th graders are the youngest and shortest; they don't represent the whole school."],
    ["To find out whether people use public transportation, you survey the people leaving a parking garage.", 1, "<b>Yes</b>: people leaving a parking garage came by car; public transportation users hardly show up at all."],
    ["An influencer asks in her stories, “Do you like my new perfume?” and 92% answer yes.", 1, "<b>Yes</b>: only her followers answer, and only the ones who bother to vote."],
    ["To find out how much sleep the students at a school get, you draw 60 students at random from the school's full list of students.", 0, "<b>No</b>: it is simple random sampling; every student has the same chance of being chosen."],
    ["To find out which sport the residents of a neighborhood prefer, you survey people as they leave the soccer stadium after a game.", 1, "<b>Yes</b>: almost everyone leaving a game is a soccer fan."],
    ["To learn what people think of a park, you choose every 20th home on the neighborhood's list of residents, starting at a random point on the list.", 0, "<b>No</b>: it is systematic sampling from a list of all the residents; it doesn't favor any group."],
    ["To estimate how many hours of homework the students at a school do, you choose half of one 9th-grade class.", 1, "<b>Yes</b>: a single class from a single grade doesn't represent all the grades in the school."],
    ["At a school where 60% of the students are in grades 7–10 and 40% are in grades 11–12, you choose 30 students from grades 7–10 and 20 from grades 11–12 at random.", 0, "<b>No</b>: it is proportional stratified sampling; each group is represented according to its size."],
  ],
  cu_me: "Median",
  cu_q: d => `Find the quartiles and the median of the data: ${d}.`,
  cq_pos: (name, frac, n, pos, ip, ent, v) => `${name}: position ${n} · ${frac} = ${pos}, ${ent ? `a whole number: the mean of the ${p3_ord(ip)} and ${p3_ord(ip + 1)} values, <b>${v}</b>` : `not a whole number: the ${p3_ord(ip)} value, <b>${v}</b>`}.`,
  at_q: d => `Does the data set ${d} have an outlier? If it does, write it; if not, write 0.`,
  at_s: (d, n, steps, q1, q3, ric, k, lo, hi, out) => `In order (N = ${n}): ${d}. ${steps} IQR = Q<sub>3</sub> − Q<sub>1</sub> = ${q3} − ${q1} = ${ric}; 1.5 · IQR = ${k}. Fences: ${q1} − ${k} = ${lo} and ${q3} + ${k} = ${hi}. ${out !== undefined ? `The value ${out} is outside those fences: <b>it is an outlier</b>.` : "No data value is outside those fences: <b>there are no outliers</b> (answer: 0)."}`,
  cu_s: (d, n, steps) => `In order (N = ${n}): ${d}. ${steps}`,
  ri_q2: d => `Find the interquartile range (Q<sub>3</sub> − Q<sub>1</sub>) of the data: ${d}.`,
  ri_s2: (d, n, steps, q1, q3, r) => `In order (N = ${n}): ${d}. ${steps} IQR = Q<sub>3</sub> − Q<sub>1</sub> = ${q3} − ${q1} = <b>${r}</b>. It is the width of the box in the box plot.`,

  pc_q: [
    s => `You roll two number cubes and add the numbers. What is the probability that the sum is ${s}?`,
    (dado, n) => dado ? `You roll a number cube ${n} times. What is the probability of rolling at least one 6?` : `You toss ${n} coins. What is the probability of getting at least one head?`,
    j => `You toss three coins. What is the probability of getting exactly ${j === 1 ? "one head" : `${j} heads`}?`,
    (ev, cara) => `You roll a number cube and toss a coin. What is the probability of rolling ${ev} and getting ${cara ? "heads" : "tails"}?`,
  ],
  pc_ev: [["a 4", 1], ["a 6", 1], ["an even number", 3], ["a multiple of 3", 2], ["a number greater than 4", 2], ["a number less than 5", 4], ["an odd number", 3], ["a 1 or a 2", 2]],
  pc_s: [
    (s, f, v, cs) => `There are 6 · 6 = 36 equally likely outcomes, and ${f === 1 ? `only 1 of them has a sum of ${s}: ${cs[0]}` : `${f} of them have a sum of ${s}: ${p3_and(cs)}`}. P = ${fin(`${f}/36`, v)}.`,
    (dado, n, num, den, v) => dado ? `It is easier to work with the complement: rolling no 6 at all. On each roll, the probability of not rolling a 6 is 5/6, and the rolls are independent: (5/6)<sup>${n}</sup> = ${num}/${den}. So P(at least one 6) = 1 − ${num}/${den} = ${fin(`${den - num}/${den}`, v)}.` : `It is easier to work with the complement: no heads (all tails), (1/2)<sup>${n}</sup> = 1/${den}. So P(at least one head) = 1 − 1/${den} = ${fin(`${den - 1}/${den}`, v)}.`,
    (j, c, v) => `There are 2 · 2 · 2 = 8 outcomes, and ${c} of them ${c === 1 ? "has" : "have"} exactly ${j === 1 ? "one head" : `${j} heads`}: P = ${fin(`${c}/8`, v)}.`,
    (ev, cara, c, v) => `The two experiments are independent, so multiply: P(${ev}) = ${c}/6 and P(${cara ? "heads" : "tails"}) = 1/2, so P = ${c}/6 · 1/2 = ${fin(`${c}/12`, v)}.`,
  ],
  ar_q: (r, b, rep, k) => `A bag has ${r} red balls and ${b} blue balls. You draw two balls ${rep ? "with replacement (you put the first one back before drawing the second)" : "without replacement"}. What is the probability ${["that both are red", "of getting one of each color", "of getting at least one red ball"][k]}?`,
  ar_s0r: (r, t, v, raw) => `With replacement, the bag doesn't change: P = ${r}/${t} · ${r}/${t} = ${fin(raw, v)}.`,
  ar_s0: (r, t, v, raw) => `Without replacement, there is one fewer red ball for the second draw: P = ${r}/${t} · ${r - 1}/${t - 1} = ${fin(raw, v)}.`,
  ar_s1r: (r, b, t, v, one, raw) => `Two paths in the tree diagram: red-blue and blue-red. Multiply along each path and add the paths: P = ${r}/${t} · ${b}/${t} + ${b}/${t} · ${r}/${t} = ${one} + ${one} = ${fin(raw, v)}.`,
  ar_s1: (r, b, t, v, one, raw) => `Two paths in the tree diagram: red-blue and blue-red. Multiply along each path and add the paths: P = ${r}/${t} · ${b}/${t - 1} + ${b}/${t} · ${r}/${t - 1} = ${one} + ${one} = ${fin(raw, v)}.`,
  ar_s2: (b, t, rep, aa, raw, v) => `It is easier to work with the complement: both are blue. P(BB) = ${b}/${t} · ${rep ? b : b - 1}/${rep ? t : t - 1} = ${aa}. So P(at least one red) = 1 − ${aa} = ${fin(raw, v)}.`,
  ad_ctx: [["A basketball player makes", "her free throws"], ["A soccer player scores on", "his penalty kicks"], ["A tennis player gets", "her first serves in"]],
  ad_q: (who, what, p, k) => `${who} ${p}% of ${what}. If ${p3_he(what)} ${/serve/.test(what) ? "hits" : "takes"} two, what is the probability that ${["exactly one goes in", "at least one goes in", "neither goes in", "both go in"][k]}? (Answer as a decimal.)`,
  ad_s: [
    (p, q, pp, pq, qq, a) => `A tree diagram with two levels: in (${p}) or miss (${q}). Exactly one: in-miss or miss-in. P = ${p} · ${q} + ${q} · ${p} = ${pq} + ${pq} = <b>${a}</b>.`,
    (p, q, pp, pq, qq, a) => `It is easier to work with the complement: missing both, ${q} · ${q} = ${qq}. P(at least one) = 1 − ${qq} = <b>${a}</b>.`,
    (p, q, pp, pq, qq, a) => `Missing both: multiply along the miss-miss path, ${q} · ${q} = <b>${a}</b>.`,
    (p, q, pp, pq, qq, a) => `Both going in: multiply along the in-in path, ${p} · ${p} = <b>${a}</b>.`,
  ],
  pt_ctx: [
    [(a, y, z) => `It rains on ${a}% of days. If it rains, the bus is late ${y}% of the time; if it doesn't rain, ${z}% of the time. What is the probability that the bus is late on any given day?`, ["it rains", "it doesn't", "late"]],
    [(a, y, z) => `At a school, ${a}% of the students bike to school. Of those who bike, ${y}% arrive before 8:15 a.m.; of the others, ${z}%. What is the probability that a student chosen at random arrives before 8:15 a.m.?`, ["the student bikes", "doesn't", "before 8:15 a.m."]],
    [(a, y, z) => `In a factory, machine A makes ${a}% of the parts and machine B makes the rest. Of the parts from A, ${y}% are defective; of those from B, ${z}%. What is the probability that a part chosen at random is defective?`, ["it comes from A", "from B", "defective"], 10],
  ],
  pt_q: (f, a, y, z) => f(a, y, z),
  pt_s: (ev, a, y, pa, a2, z, pb, t) => `Tree diagram: first, whether ${ev[0]} (${a}) or ${ev[1]} (${a2}); then, “${ev[2]}” or not. Two paths end in “${ev[2]}”: ${a} · ${y} = ${pa} and ${a2} · ${z} = ${pb}. Add them: P = ${pa} + ${pb} = <b>${t}</b>.`,
  un_q: (N, a, b) => `A number from 1 to ${N} is chosen at random. Let A = “multiple of ${a}” and B = “multiple of ${b}.” Find P(A ∪ B), the probability that it is a multiple of ${a} or of ${b}.`,
  un_s: (N, a, b, nA, nB, both, l, raw, v) => `P(A) = ${nA}/${N} and P(B) = ${nB}/${N}. The numbers that are multiples of both (multiples of ${l}) would be counted twice: A ∩ B = {${both.join(", ")}}, P(A ∩ B) = ${both.length}/${N}. P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = (${nA} + ${nB} − ${both.length})/${N} = ${fin(raw, v)}.`,
  un_deck: 52,   // baraja estándar de EE. UU.
  un_bar: [["a heart", 13, "a face card", 12, 3], ["a diamond", 13, "an ace", 4, 1], ["a spade", 13, "a 7", 4, 1], ["a face card", 12, "an ace", 4, 0], ["a club", 13, "a king", 4, 1], ["an ace", 4, "a 7", 4, 0], ["a heart", 13, "a jack", 4, 1]],
  ub_q: (x, y) => `You draw a card from a standard deck of 52 cards: 4 suits (hearts, diamonds, clubs, and spades), each with an ace, the numbers 2–10, a jack, a queen, and a king (the jack, queen, and king are the face cards). What is the probability that it is ${x} or ${y}?`,
  ub_s: (x, nx, y, ny, nxy, raw, v) => `P(${x}) = ${nx}/52 and P(${y}) = ${ny}/52. ${nxy ? `There ${nxy === 1 ? "is 1 card that is" : `are ${nxy} cards that are`} both at once, and ${nxy === 1 ? "it can't" : "they can't"} be counted twice: P = ${nx}/52 + ${ny}/52 − ${nxy}/52 = ${fin(raw, v)}.` : `The events are mutually exclusive (no card is both): P = ${nx}/52 + ${ny}/52 = ${fin(raw, v)}.`}`,
  co_table: (a, b, c, d) => {
    const B = 'style="border:1px solid #a2a9b1;padding:4px 10px;text-align:center"';
    const row = (h, xs) => `<tr><th ${B}>${h}</th>${xs.map(x => `<td ${B}>${x}</td>`).join("")}</tr>`;
    return `<table style="border-collapse:collapse;margin:8px 0">${row("", ["Plays sports", "Doesn't play sports", "Total"]).replace(/<td /g, "<th ").replace(/<\/td>/g, "</th>")}${row("Boys", [a, b, a + b])}${row("Girls", [c, d, c + d])}${row("Total", [a + c, b + d, a + b + c + d])}</table>`;
  },
  co_q: [
    t => `At a school, students were asked whether they play sports:${t}A student who plays sports is chosen at random. What is the probability that the student is a boy?`,
    t => `At a school, students were asked whether they play sports:${t}A boy is chosen at random. What is the probability that he plays sports?`,
    t => `At a school, students were asked whether they play sports:${t}A student who doesn't play sports is chosen at random. What is the probability that the student is a girl?`,
  ],
  co_s: [
    (a, n, v) => `Only the students who play sports count (${n}), and ${a} of them are boys: P(boy | sports) = ${fin(`${a}/${n}`, v)}.`,
    (a, n, v) => `Only the boys count (${n}), and ${a} of them play sports: P(sports | boy) = ${fin(`${a}/${n}`, v)}.`,
    (a, n, v) => `Only the students who don't play sports count (${n}), and ${a} of them are girls: P(girl | no sports) = ${fin(`${a}/${n}`, v)}.`,
  ],
  // m9.mov.traslacion
  tr_q: (P, v) => `Translate the point P${P} by the vector v = ${v}. What are the coordinates of the image P′?`,
  tr_s: (P, v, r, x, y, u, w) => `Add the coordinates of the vector to the coordinates of the point: P′ = (${x} + ${P_(u)}, ${y} + ${P_(w)}) = <b>${r}</b>.`,
  tr2_q: (P, Q) => `A translation maps the point P${P} to the point P′${Q}. What is the translation vector?`,
  tr2_s: (v, x, y, x2, y2) => `v = P′ − P = (${x2} − ${P_(x)}, ${y2} − ${P_(y)}) = <b>${v}</b>.`,
  // m9.mov.giro
  gi_q: (P, g) => `Rotate the point P${P} by ${neg(g)}° about the origin (${g > 0 ? "counterclockwise" : "clockwise"}). Where does it end up?`,
  gi_s: (g, r, x, y) => {
    const m = v => v.startsWith("−") ? `−(${v})` : `−${v}`;   // opposite, written with the substitution: −(−4)
    const sub = g === 90 ? `(${m(y)}, ${x})` : g === 180 ? `(${m(x)}, ${m(y)})` : `(${y}, ${m(x)})`;
    return `${g === 90 ? "A 90° rotation: (x, y) → (−y, x)" : g === 180 ? "A 180° rotation: (x, y) → (−x, −y)" : "A −90° (or 270°) rotation: (x, y) → (y, −x)"}. With x = ${x} and y = ${y}: P′ = ${sub === r ? "" : sub + " = "}<b>${r}</b>.`;
  },
  // m9.mov.simetria
  si_q: (P, t) => `Find the reflection of the point P${P} ${t}.`,
  si_t: ["across the x-axis", "across the y-axis", "through the origin"],
  si_s: [
    r => `In a reflection across the x-axis, the y-coordinate changes sign: P′ = <b>${r}</b>.`,
    r => `In a reflection across the y-axis, the x-coordinate changes sign: P′ = <b>${r}</b>.`,
    r => `In a reflection through the origin, both coordinates change sign: P′ = <b>${r}</b>.`,
  ],
});
})();
