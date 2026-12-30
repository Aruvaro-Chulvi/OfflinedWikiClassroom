/* WikiAula — texts for gen/mat11u12.js (Grade 11 · Unit 12: Statistics and Probability), in English (US). */
"use strict";
(function () {
const G = window.WA.I18N.en.gen;
const S = G.m11 = G.m11 || {};
const H = () => window.WA.H;
// Money: c and g arrive as JavaScript numbers, m already formatted ("−1.5", "0.33"): $3, $7.50, −$1.50
const usd = v => { const x = +String(v).replace(/,/g, "").replace("−", "-"); return x < 0 ? "−" + H().money(-x, !Number.isInteger(x)) : H().money(x, !Number.isInteger(x)); };
// Serial comma: "A and B", "A, B, and C"
const and = l => l.length < 3 ? l.join(" and ") : `${l.slice(0, -1).join(", ")}, and ${l[l.length - 1]}`;
const T = {
  es_rg_q: (xb, yb, sx2, sxy) => `For a bivariate data set, x̄ = ${xb} and ȳ = ${yb}, the variance of x is s<sub>x</sub>² = ${sx2}, and the covariance is s<sub>xy</sub> = ${sxy}. Find the regression line of y on x, y = mx + b.`,
  es_rg_f: ["m", "b"],
  es_rg_s: (sxy, sx2, m, sub, n) => `Slope: m = s<sub>xy</sub>/s<sub>x</sub>² = ${sxy}/${sx2} = <b>${m}</b>. The line passes through (x̄, ȳ): b = ȳ − m·x̄ = ${sub} = <b>${n}</b>.`,
  es_est_q: (xb, yb, sx2, sxy, x0) => `For a bivariate data set, x̄ = ${xb}, ȳ = ${yb}, s<sub>x</sub>² = ${sx2}, and s<sub>xy</sub> = ${sxy}. Use the regression line of y on x to estimate the value of y when x = ${x0}.`,
  es_est_s: (m, yb, xb, x0, y0, sub) => `m = s<sub>xy</sub>/s<sub>x</sub>² = ${m}. The line is y − ${yb} = ${m}(x − ${xb}); for x = ${x0}: y = ${sub} = <b>${y0}</b>.`,
  es_cov_q: (xs, ys) => `Find the covariance of the data x: ${xs}; y: ${ys} (each x is paired with the y in the same position). Round to the nearest hundredth.`,
  es_cov_s: (mx, my, mxy, c, sg, sub, ex, exc) => `x̄ ${ex ? "=" : "≈"} ${mx}, ȳ ${ex ? "=" : "≈"} ${my}, and the mean of the products x·y ${ex ? "is" : "is about"} ${mxy}. s<sub>xy</sub> = (mean of x·y) − x̄·ȳ ${ex ? "=" : "≈"} ${sub} ${exc ? "=" : "≈"} <b>${c}</b>. ${sg > 0 ? "It is positive: as x increases, y tends to increase." : sg < 0 ? "It is negative: as x increases, y tends to decrease." : "It is 0: there is no linear trend."}`,
  es_co_q: r => `The linear correlation coefficient of two variables is r = ${r}. How would you describe the relationship between them?`,
  es_co_o: ["Strong and positive", "Weak and positive", "Practically no linear relationship", "Weak and negative", "Strong and negative"],
  es_co_s: [
    r => `r = ${r} is between 0.7 and 1: the points lie almost on an increasing line. <b>Strong positive</b> correlation.`,
    r => `r = ${r} is between 0.3 and 0.7: an increasing trend with quite a lot of scatter. <b>Weak positive</b> correlation.`,
    r => `r = ${r} is between −0.3 and 0.3: <b>practically no linear relationship</b> (although there could be another kind of relationship).`,
    r => `r = ${r} is between −0.7 and −0.3: a decreasing trend with quite a lot of scatter. <b>Weak negative</b> correlation.`,
    r => `r = ${r} is between −1 and −0.7: the points lie almost on a decreasing line. <b>Strong negative</b> correlation.`,
  ],
  es_di_q: (xs, ps) => `A random variable X takes the values x<sub>i</sub> = ${xs} with probabilities p<sub>i</sub> = ${ps}. Find p and the mean μ of X.`,
  es_di_s: (p, terms, mu) => `The probabilities add up to 1, so <b>p = ${p}</b>. The mean is μ = Σ x<sub>i</sub>·p<sub>i</sub> = ${terms} = <b>${mu}</b>.`,
  es_bi_q: (n, p, k) => `X has a binomial distribution B(${n}, ${p}). Find P(X = ${k}) (round to four decimal places).`,
  es_bi_s: (n, k, c, p, q, nk, r, e) => `P(X = k) = C(n, k)·p<sup>k</sup>·q<sup>n−k</sup>, with q = 1 − p = ${q}: P(X = ${k}) = ${c} · ${p}<sup>${k}</sup> · ${q}<sup>${nk}</sup> ${e} <b>${r}</b>.`,
  es_bi1_q: (n, p) => `You repeat an experiment ${n} times, independently; each time, the probability of success is ${p}. What is the probability of getting at least one success? (Round to four decimal places.)`,
  es_bi1_s: (q, n, r, e) => `It is easier to use the complement (“no successes”): P(X ≥ 1) = 1 − P(X = 0) = 1 − ${q}<sup>${n}</sup> ${e} <b>${r}</b>.`,
  es_bi2_q: (n, p, ge) => `X has a binomial distribution B(${n}, ${p}). Find ${ge ? "P(X ≥ 2), the probability of getting at least two successes" : "P(X ≤ 1), the probability of getting at most one success"} (round to four decimal places).`,
  es_bi2_s: (n, p, q, n1, p0, p1, le, ge, r, e) => `“At most one” means 0 or 1 success: P(X ≤ 1) = P(X = 0) + P(X = 1) = ${q}<sup>${n}</sup> + ${n} · ${p} · ${q}<sup>${n1}</sup> ${e} ${p0} + ${p1} ${e} ${ge ? le : `<b>${le}</b>`}` + (ge ? `. “At least two” is its complement: P(X ≥ 2) = 1 − P(X ≤ 1) ${e} 1 − ${le} = <b>${r}</b>.` : "."),
  VA: {
    q: (xs, ps) => `A random variable X takes the values x<sub>i</sub> = ${xs} with probabilities p<sub>i</sub> = ${ps}. Find its mean μ, its variance σ², and its standard deviation σ (round σ² and σ to the nearest hundredth).`,
    s: (t1, mu, t2, m2, v, sd, v2, e) => `μ = Σ x<sub>i</sub>·p<sub>i</sub> = ${t1} = <b>${mu}</b>. For the variance, first find Σ x<sub>i</sub>²·p<sub>i</sub> = ${t2} = ${m2}, and then subtract μ² (the step people forget most often): σ² = ${m2} − ${mu}² = ${v2 ? `${v} ≈ <b>${v2}</b>` : `<b>${v}</b>`}. Finally, σ = √σ² ${e} <b>${sd}</b>.`,
    ev: [["a 6", 1], ["a 5 or a 6", 2], ["an even number", 3], ["a prime number", 3], ["a 1 or a 2", 2], ["a multiple of 3", 2], ["a 1", 1]],
    jq: (c, g, ev) => `A game costs ${usd(c)} per round: you roll a number cube, and if you roll ${ev}, you win ${usd(g)}. What is the player's expected gain per round, in dollars? (If it is a loss, enter it as a negative number; round to the nearest cent.)`,
    js: (g, P, c, gp, m, sg, ex) => `Expected gain = prize · P(win) − cost = ${H().dec(g)} · ${P} − ${c} ${ex ? "=" : "≈"} ${gp} − ${c} ${ex ? "=" : "≈"} <b>${usd(m)}</b>. ` + (sg > 0 ? "It is positive: the game favors the player." : sg < 0 ? "It is negative: in the long run the player loses, so the game isn't fair." : "It is 0: the game is <b>fair</b>."),
    jq2: (c, ev) => `A game costs ${usd(c)} per round: you roll a number cube, and if you roll ${ev}, you win a prize. How many dollars should the prize be for the game to be fair?`,
    js2: (P, c, g) => `Fair means an expected gain of 0: prize · ${P} − ${c} = 0, so prize = ${c} ÷ (${P}) = <b>${usd(g)}</b>.`,
  },
  CR2: {
    f: ["strong", "weak", "practically zero"],
    r2: "r²",   // AP Statistics: r² for a regression line (the es label stays R²)
    q0: (sxy, sx, sy) => `For a bivariate data set, the covariance is s<sub>xy</sub> = ${sxy}, and the standard deviations are s<sub>x</sub> = ${sx} and s<sub>y</sub> = ${sy}. Find the correlation coefficient r and the coefficient of determination r² (round to the nearest hundredth).`,
    s0: (sxy, sx, sy, pr, r, f, pos, r2, pc, exr, exr2) => `r = s<sub>xy</sub>/(s<sub>x</sub>·s<sub>y</sub>) = ${sxy}/(${sx} · ${sy}) = ${sxy}/${pr} ${exr ? "=" : "≈"} <b>${r}</b>: ${f === "practically zero" ? "practically zero correlation" : `${f}, ${pos ? "positive" : "negative"} correlation`}. r² ${exr2 ? "=" : "≈"} <b>${r2}</b>: the line explains about ${pc}% of the variation in y.`,
    q1: (xs, ys) => `Find the correlation coefficient r of the data x: ${xs}; y: ${ys} (each x is paired with the y in the same position). Round to the nearest hundredth.`,
    s1: (mx, my, mx2, vx, my2, vy, mxy, c, pmx, pmy, r, f, pos, e) => `Means: x̄ = ${mx}, ȳ = ${my}. Variances: s<sub>x</sub>² = (mean of x²) − x̄² = ${mx2} − ${pmx}² = ${vx}; s<sub>y</sub>² = ${my2} − ${pmy}² = ${vy}. Covariance: s<sub>xy</sub> = (mean of x·y) − x̄·ȳ = ${mxy} − ${pmx} · ${pmy} = ${c}. r = s<sub>xy</sub>/(s<sub>x</sub>·s<sub>y</sub>) = ${c}/√(${vx} · ${vy}) ${e} <b>${r}</b>: ${f === "practically zero" ? "practically zero correlation" : `${f}, ${pos ? "positive" : "negative"} correlation`}.`,
  },
  MU: {
    estratos: [["A high school has", ["students in Grade 10", "in Grade 11", "in Grade 12"]], ["A factory has", ["workers on the morning shift", "on the afternoon shift", "on the night shift"]], ["A club has", ["junior members", "youth members", "adult members"]]],
    q0: (ctx, parts, n) => `${ctx} ${and(parts)}. You choose a proportional stratified sample of ${n}. How many should you take from each group?`,
    s0: (n, N, f, list) => `There are ${N} in all, and the sample of ${n} is ${n}/${N} = 1/${f} of the total. Each group contributes its share, 1/${f} of its members: <b>${list}</b>.`,
    props: ["bike to work", "are left-handed", "have a pet", "have read a book in the past month", "exercise every week"],
    pers: "people",
    q1: (n, N, what, x) => `In a city of ${N} residents, a survey of ${n} people chosen at random finds that ${x} of them ${what}. Estimate the percentage of residents who ${what} and how many people that is in the whole city.`,
    s1: (x, n, fr, pc, N, t) => `The sample proportion is a point estimate of the population proportion: ${H().n(x)}/${H().n(n)} = ${fr}, that is, <b>${pc}%</b>. In the city: ${fr} · ${N} ≈ <b>${t}</b> people (another sample would give a slightly different result).`,
    medias: [["how many minutes its students take to get to school", 5, 40, "min"], ["how many hours its students sleep", 6, 10, "h"], ["how many books its students read last year", 0, 12, "books"], ["its students' height, in centimeters", 150, 185, "cm"]],
    q2: (what, vals, u) => `A high school wants to know the mean of a variable: ${what}. It asks five students chosen at random, and they answer ${vals}. What value would you estimate for the mean of the whole school?`,
    s2: (sum, s, m, u) => `The sample mean is the point estimate of the population mean: x̄ = (${sum})/5 = ${s}/5 = <b>${m} ${u === "books" && m === "1" ? "book" : u}</b>.`,
  },
  es_bims_q: (n, p) => `Find the mean μ and the standard deviation σ of a binomial distribution B(${n}, ${p}) (round σ to the nearest hundredth).`,
  es_bims_s: (n, p, q, mu, v, sd, e) => `For a binomial distribution, μ = n·p = ${n} · ${p} = <b>${mu}</b> and σ = √(n·p·q) = √${v} ${e} <b>${sd}</b>.`,
  es_no_z_q: (mu, sd, a) => `X has a normal distribution N(${mu}, ${sd}). Standardize the value x = ${a}: what is z?`,
  es_no_z_s: (a, mu, sd, z) => `z = (x − μ)/σ = (${a} − ${mu})/${sd} = <b>${z}</b>: the value is ${z} standard deviation${z === "1" ? "" : "s"} above the mean.`,
  es_no_q: [
    (mu, sd, a, b, z, ph) => `X has a normal distribution N(${mu}, ${sd}). Find P(X ≤ ${a}). (Given: P(Z ≤ ${z}) = ${ph}.)`,
    (mu, sd, a, b, z, ph) => `X has a normal distribution N(${mu}, ${sd}). Find P(X ≥ ${a}). (Given: P(Z ≤ ${z}) = ${ph}.)`,
    (mu, sd, a, b, z, ph) => `X has a normal distribution N(${mu}, ${sd}). Find P(X ≤ ${b}). (Given: P(Z ≤ ${z}) = ${ph}.)`,
    (mu, sd, a, b, z, ph) => `X has a normal distribution N(${mu}, ${sd}). Find P(${b} ≤ X ≤ ${a}). (Given: P(Z ≤ ${z}) = ${ph}.)`,
  ],
  es_no_s: [
    (a, b, mu, sd, z, ph, r) => `Standardize: z = (${a} − ${mu})/${sd} = ${z}. P(X ≤ ${a}) = P(Z ≤ ${z}) = <b>${r}</b>.`,
    (a, b, mu, sd, z, ph, r) => `Standardize: z = (${a} − ${mu})/${sd} = ${z}. P(X ≥ ${a}) = 1 − P(Z ≤ ${z}) = 1 − ${ph} = <b>${r}</b>.`,
    (a, b, mu, sd, z, ph, r) => `Standardize: z = (${b} − ${mu})/${sd} = −${z}. By the symmetry of the bell curve, P(Z ≤ −${z}) = P(Z ≥ ${z}) = 1 − ${ph} = <b>${r}</b>.`,
    (a, b, mu, sd, z, ph, r) => `After standardizing, the interval is −${z} ≤ Z ≤ ${z}. By symmetry, P = P(Z ≤ ${z}) − (1 − P(Z ≤ ${z})) = 2 · ${ph} − 1 = <b>${r}</b>.`,
  ],
  // m11.es.recuento
  RC: {
    sit: [
      m => `In a final, ${m} athletes are running. You need to count the ways the gold, silver, and bronze medals can be awarded.`,
      (m, n) => `A PIN has ${n} digits, which can repeat. You need to count how many different PINs there are.`,
      m => `You need to count the ways to arrange ${m} different books on a shelf.`,
      (m, n) => `In a class of ${m} students, the class chooses ${n} representatives, all with the same role. You need to count how many different groups the class can choose.`,
      m => `A group of ${m} friends greet each other with a handshake, once for each pair. You need to count how many handshakes there are.`,
      (m, n) => `You need to count how many “words” of ${n} different letters (meaningful or not) you can form from ${m} letters.`,
      m => `You need to count how many flags with three horizontal stripes of different colors you can make from ${m} colors.`,
      (m, n) => `In a soccer pool with ${n} games, you pick a home win, a tie, or an away win for each game. You need to count how many different entries there are.`,
      m => `In a class of ${m} students, the class chooses a representative and a deputy representative. You need to count the ways to do this.`,
      m => `An ice cream shop has ${m} flavors, and you order a cup with 2 scoops of different flavors. You need to count how many different cups you can order.`,
    ],
    tipo_q: s => `${s} What do you use to count it?`,
    tipos: ["Ordered selections", "Ordered selections with repetition", "Permutations", "Combinations"],
    cuantos: "How many are there?",
    tipo_s: ["You don't use all the objects, <b>order matters</b>, and nothing repeats: <b>ordered selections</b> (permutations, P(n, r)).", "Order matters and the objects <b>can repeat</b>: <b>ordered selections with repetition</b> (a power).",
      "You use <b>all</b> the objects, and only their order changes: <b>permutations</b>.", "You don't use all the objects and <b>order doesn't matter</b> (it's a group): <b>combinations</b>."],
    cuenta: (k, m, n, r) => [`P(${m}, ${n}) = ${Array.from({ length: n }, (_, i) => m - i).join(" · ")} = <b>${r}</b>.`, `${m}<sup>${n}</sup> = <b>${r}</b>.`,
      `${m}! = <b>${r}</b>.`, `C(${m}, ${n}) = (${Array.from({ length: n }, (_, i) => m - i).join(" · ")}) / ${n}! = <b>${r}</b>.`][k],
    comb_q: (m, n) => `What is the value of the binomial coefficient C(${m}, ${n})?`,
    comb_s: (m, n, n2, r, sym) => `${sym ? `By symmetry, C(${m}, ${n}) = C(${m}, ${m - n}). ` : ""}C(${m}, ${n2}) = (${Array.from({ length: n2 }, (_, i) => m - i).join(" · ")}) / ${n2}! = <b>${r}</b>.`,
    bin1_q: (n, k) => `What is the coefficient of x<sup>${k}</sup> in the expansion of (1 + x)<sup>${n}</sup>?`,
    bin1_s: (n, k, row, r) => `By the binomial theorem, the x<sup>${k}</sup> term is C(${n}, ${k})·x<sup>${k}</sup>. Row ${n} of Pascal's triangle: ${row}. The coefficient is <b>${r}</b>.`,
    binab_q: (n, p, k) => `What is the coefficient of the a${p === 1 ? "" : `<sup>${p}</sup>`}b${k === 1 ? "" : `<sup>${k}</sup>`} term in the expansion of (a + b)<sup>${n}</sup>?`,
    binab_s: (n, k, r) => `In (a + b)<sup>${n}</sup>, the term with b${k === 1 ? "" : `<sup>${k}</sup>`} is C(${n}, ${k})·a${n - k === 1 ? "" : `<sup>${n - k}</sup>`}b${k === 1 ? "" : `<sup>${k}</sup>`}: the coefficient is C(${n}, ${k}) = <b>${r}</b>.`,
    // [situation, stages, what is counted]
    etapas: [["A lunch special is made up of an appetizer, a main course, and a dessert", ["appetizers", "main courses", "desserts"], "How many different lunch specials are there?"], ["To get dressed, you choose a T-shirt, a pair of pants, and a pair of sneakers", ["T-shirts", "pairs of pants", "pairs of sneakers"], "In how many different ways can you get dressed?"],
      ["You order a pizza by choosing a crust, a sauce, and a main topping", ["crusts", "sauces", "toppings"], "How many different pizzas can you order?"], ["A trip consists of traveling by train or by bus, staying at a hotel, and taking an excursion", ["ways to travel", "hotels", "excursions"], "How many different trips are there?"]],
    mult_q: (w, list, que) => `${w}. There are ${and(list)}. ${que}`,
    mult_s: (p, r) => `Multiplication principle: each choice at one stage combines with every choice at the following stages (it's a tree diagram). ${p} = <b>${r}</b>.`,
  },
  // m11.es.laplace
  PL: {
    ev: { mayor: k => `a number greater than ${k}`, menor: k => `a number less than ${k}`, par: "an even number", impar: "an odd number", mult3: "a multiple of 3", primo: "a prime number", div6: "a factor of 6" },
    dado_q: t => `You roll a number cube. What is the probability of rolling ${t}? (Write it as a fraction a/b.)`,
    dado_s: (fav, n, r, raw) => `The 6 outcomes are equally likely, so P = favorable outcomes ÷ possible outcomes (theoretical probability). Favorable outcomes: ${fav} (${n}). P = ${raw === r ? "" : raw + " = "}<b>${r}</b>.`,
    union_q: (a, b, i) => `If P(A) = ${a}, P(B) = ${b}, and P(A ∩ B) = ${i}, what is P(A ∪ B)?`,
    union_s: (a, b, i, u) => `P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = ${a} + ${b} − ${i} = <b>${u}</b>. You subtract the intersection because adding P(A) and P(B) counts it twice.`,
    inter_q: (a, b, u) => `If P(A) = ${a}, P(B) = ${b}, and P(A ∪ B) = ${u}, what is P(A ∩ B)?`,
    inter_s: (a, b, u, i) => `From P(A ∪ B) = P(A) + P(B) − P(A ∩ B): P(A ∩ B) = ${a} + ${b} − ${u} = <b>${i}</b>.`,
    almenos_q: n => `You roll a number cube ${n} times. What is the probability of rolling at least one 6? (Four decimal places.)`,
    almenos_s: (n, q, r) => `It is easier to use the complement, “no 6s”: (5/6)<sup>${n}</sup> ≈ ${q}. So P(at least one 6) = 1 − ${q} ≈ <b>${r}</b>.`,
    suma_q: s => `You roll two number cubes. What is the probability that the sum is ${s}? (Fraction a/b.)`,
    suma_s: (s, cases, f, r, raw) => `There are 6 · 6 = 36 equally likely outcomes. A sum of ${s} comes up in ${f} of them: ${cases}. P = ${raw === r ? "" : raw + " = "}<b>${r}</b>.`,
    bolsa_q: (r, b) => `A bag contains ${r} red marbles and ${b} blue marbles. You draw two marbles at the same time. What is the probability that both are red? (Fraction a/b.)`,
    bolsa_s: (r, b, f, p, x) => `Possible outcomes: C(${r + b}, 2) = ${p} pairs; favorable outcomes: C(${r}, 2) = ${f}. P = ${`${f}/${p}` === x ? "" : `${f}/${p} = `}<b>${x}</b>.`,
    comite_q: (a, b) => `From a group of ${a} girls and ${b} boys, you choose 3 people at random. What is the probability that all three are girls? (Fraction a/b.)`,
    comite_s: (a, b, f, p, x) => `Possible outcomes: C(${a + b}, 3) = ${p}; favorable outcomes: C(${a}, 3) = ${f}. P = ${`${f}/${p}` === x ? "" : `${f}/${p} = `}<b>${x}</b>.`,
    op_q: (a, b) => `You roll a number cube. A = “rolling ${a}” and B = “rolling ${b}.” What is P(A ∪ B)? (Fraction a/b.)`,
    op_s: (A, B, U, n, r, I) => `A = {${A}}, B = {${B}}. A ∪ B = {${U}} (A ∩ B = {${I}}). P(A ∪ B) = ${`${n}/6` === r ? "" : `${n}/6 = `}<b>${r}</b>.`.replace("{∅}", "∅"),
    incomp_q: (a, b) => `You roll a number cube. A = “rolling ${a}” and B = “rolling ${b}.” Are A and B mutually exclusive?`,
    sino: ["Yes", "No"],
    incomp_s: (A, B, I) => I ? `A = {${A}} and B = {${B}} have outcomes in common: A ∩ B = {${I}}. They can happen at the same time, so they are <b>not</b> mutually exclusive.` : `A = {${A}} and B = {${B}} have no outcomes in common: A ∩ B = ∅. They <b>are</b> mutually exclusive.`,
    objs: [["a thumbtack", "lands point up"], ["a bottle cap", "lands upside down"], ["a plastic cup", "lands on its side"]],
    frec_q: (o, N, ev, f) => `You toss ${o} ${N} times, and it ${ev} ${f} times. Estimate the probability of that event (three decimal places).`,
    frec_s: (f, N, h) => `The object isn't symmetric, so you can't assume that the outcomes are equally likely (you can't find a theoretical probability). Instead, estimate with the relative frequency, which levels off as you repeat the experiment many times. P ≈ ${H().n(f)}/${H().n(N)} = <b>${h}</b>.`,
  },
};
// Integers of 4+ digits that reach the texts unformatted (a sample of 1000, 2000 tosses, 1296 lunch specials…) get a
// thousands comma. Fractions (1200/2000), decimal digits and exponents are left alone (as in en/mat10.js).
const g4 = s => typeof s === "string" ? s.replace(/(?<![\d\/]|\d[.,]|overline">)\d{4,}(?!\d|,\d|\/|<\/sup>)/g, n => window.WA.H.n(+n)) : s;
const wrap = o => { for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === "function") o[k] = (...a) => g4(v(...a)); else if (v && typeof v === "object") wrap(v); } };
wrap(T);
Object.assign(S, T);
})();
