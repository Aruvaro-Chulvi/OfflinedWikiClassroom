/* WikiAula — testi di gen/mat11u4.js in italiano (3ª superiore, unità di goniometria e trigonometria). m11.tr.radianes e m11.tr.area
   sono usati anche dal corso di 2ª superiore (mat10). Vertici A, B, C; angoli α, β, γ; lati a, b, c.
   Le chiavi nuove vanno in T, prima di IT.wrap(T). */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const S = G.m11 = G.m11 || {};
// (3ª)
// Il codice scrive gli angoli del triangolo con la lettera del vertice, «sen B = b · sen A / a»: qui diventano α, β, γ
const gre = s => String(s).replace(/(^|[^A-Za-zÀ-ÿ])([ABC])(?![A-Za-zÀ-ÿ])/g, (m, p, l) => p + { A: "α", B: "β", C: "γ" }[l]);
const FN = { sin: "il seno", cos: "il coseno", tan: "la tangente" };
const seg = (fn, neg) => (neg ? "negativ" : "positiv") + (fn === "tan" ? "a" : "o");
const gradi = s => IT.and(String(s).split(", ").map(v => `x = ${v}`), "oppure");   // «30°, 150°» → «x = 30° oppure x = 150°»
const solG = s => `${/, /.test(s) ? "Soluzioni" : "Soluzione"}: <b>${gradi(s)}</b>.`;
const mn = n => n < 0 ? "−" + -n : String(n);
// (/3ª)
const T = {
  // m11.tr.radianes
  tr_rad_q: d => `Esprimi <b>${d}°</b> in radianti (in funzione di π).`,
  tr_rad_s: (d, r) => `180° = π rad, quindi ${d}° = ${d} · π/180 = <b>${r}</b> rad.`,
  tr_deg_q: r => `Esprimi <b>${r} rad</b> in gradi.`,
  tr_deg_s: (r, d) => `π rad = 180°: ${r} · 180°/π = <b>${d}°</b>.`,
  tr_hint_pi: "Scrivi la risposta con pi. Per esempio: 2pi/3",
  tr_round: " Arrotonda ai centesimi.",
  tr_deg_s2: (r, d) => `π rad = 180°, quindi 1 rad = 180°/π ≈ 57,3°. Allora ${r === "1" ? "" : `${r} rad = `}${r} · 180°/π ≈ <b>${d}°</b>.`,
  tr_rad_q2: g => `Esprimi <b>${g}°</b> in radianti, in forma decimale (arrotonda ai centesimi).`,
  tr_rad_s2: (g, r) => `180° = π rad, quindi ${g}° = ${g} · π/180 ≈ <b>${r}</b> rad.`,
  // m11.tr.area
  tr_tri_q: (data, ask) => `In un triangolo ABC, ${data}. Calcola ${ask} (arrotonda ai centesimi).`,
  tr_area_d: (a, b, C) => `a = ${a}, b = ${b} e l’angolo compreso tra i due lati è γ = ${C}°`,
  tr_area_w: "la sua area",
  tr_area_s: (eq, r, e) => `Area = ½ · a · b · sin γ = ${eq} ${e} <b>${r}</b>.`,
  tr_area_obt: (C, E) => `L’angolo è ottuso: usiamo il seno dell’angolo esterno, che ha lo stesso valore, sin ${C}° = sin (180° − ${C}°) = sin ${E}°. `,
  // ── Resto del corso di 3ª superiore ──
  tr_fn: { sin: "sin", cos: "cos", tan: "tan" },
  // m11.tr.exacto (tr_ax e tr_cuad hanno già la preposizione)
  tr_ex_q: (f, a) => `Qual è il valore esatto di <b>${f} ${a}°</b>?`,
  tr_ex_s: (f, a, ref, q, r) => `${a}° si trova ${q}; il suo angolo di riferimento è ${ref}°. Con il segno che corrisponde a quel quadrante: ${f} ${a}° = <b>${r}</b>.`,
  tr_ex_eje: (fn, a, eje, pt, f, r) => `${a}° si trova ${eje}: il punto della circonferenza è ${pt}, quindi ${f === "sin" ? `${fn} ${a}° è la sua ordinata` : f === "cos" ? `${fn} ${a}° è la sua ascissa` : `${fn} ${a}° = sin ${a}° / cos ${a}°${r === "0" ? "" : `, ma cos ${a}° = 0`}`}: <b>${r === "0" || /\d/.test(r) ? r : "non esiste"}</b>.`,
  tr_ax: ["sul semiasse positivo delle ordinate", "sul semiasse negativo delle ascisse", "sul semiasse negativo delle ordinate"],
  tr_y: " e ", tr_yel: " e nel ",
  tr_cuad: ["nel primo quadrante", "nel secondo quadrante", "nel terzo quadrante", "nel quarto quadrante", "su un asse"],
  tr_noex: "Non esiste",
  // m11.tr.signo
  tr_sig_q: (f, a) => `Che segno ha <b>${f} ${a}°</b>?`,
  tr_sig_opts: ["Positivo", "Negativo"],
  tr_sig_s: (q, f, pos) => `L’angolo si trova ${q}, dove ${FN[f]} è <b>${seg(f, !pos)}</b>. (Ricorda: il seno è positivo in alto, nel primo e nel secondo quadrante; il coseno a destra, nel primo e nel quarto; la tangente quando seno e coseno hanno lo stesso segno, nel primo e nel terzo.)`,
  // m11.tr.pitagorica
  tr_pit_q: (f, v, q, g) => `Se <b>${f} α = ${v}</b> e α si trova ${q}, calcola <b>${g} α</b>.`,
  tr_pit_s: (rel, q, fn, pos, r) => `Usiamo sin²α + cos²α = 1: ${rel}. ${IT.cap(q)} il ${fn} è ${pos ? "positivo" : "negativo"}: <b>${r}</b>.`,
  tr_pit_fn: { sen: "seno", cos: "coseno" },
  // m11.tr.doble
  tr_dob_q: (v, g, quad) => `Se <b>sin α = ${v}</b> e α si trova ${quad}, calcola <b>${g}</b>.`,
  tr_dob_cos: (s, q, h, quad, neg) => `cos α = ±√(1 − (${s})²) = ±${q}/${h}; ${quad} il coseno è ${neg ? "negativo" : "positivo"}: cos α = ${neg ? "−" : ""}${q}/${h}`,
  tr_dob_s: (c, f, r) => `${c}. ${f} = <b>${r}</b>.`,
  // m11.tr.suma
  su_t: {
    s0: (fn, th, al, sg, formula, subs, terms, ok) => `${th}° = ${al}° ${sg} 45°, due angoli di cui conosciamo il seno e il coseno. ${fn} ${th}° = ${fn}(${al}° ${sg} 45°) = ${formula} = ${subs} = ${terms} = <b>${ok}</b>.`,
    q1: (sa, qa, cb, qb, g) => `Se sin α = ${sa} (α ${qa}) e cos β = ${cb} (β ${qb}), calcola <b>${g}</b>.`,
    s1: (ca, qa, sb, qb, chain, r) => `Prima calcoliamo i valori che mancano, con sin²α + cos²α = 1 e il segno di ogni quadrante: ${ca} (${qa}) e ${sb} (${qb}). Quindi ${chain} = <b>${r}</b>.`,
    q2: (ca, qa, g) => `Se cos α = ${ca} e α si trova ${qa}, calcola <b>${g}</b>.`,
    s2: (qa, half, fn, inside, root, r) => `α si trova ${qa}, quindi α/2 si trova nel ${half ? "secondo" : "primo"} quadrante, dove ${fn === "sen" ? "il seno è positivo" : half ? "il coseno è negativo" : "il coseno è positivo"}. Formula di bisezione: ${fn}(α/2) = ±√(${inside}) = ±${root}. Con il segno giusto: <b>${r}</b>.`,
  },
  // m11.tr.ecuacion
  tr_ec_q: e => `Risolvi in [0°; 360°[: <b>${e}</b>`,
  tr_ec_hint: "Scrivi gli angoli in gradi, separati dal punto e virgola. Per esempio: 30; 150",
  tr_ec_hint2: "Scrivi gli angoli in gradi, separati dal punto e virgola. Per esempio: 17,46; 162,54",
  tr_ec_s: (e, sols) => `${e} ${solG(sols)}`,
  tr_ec_axis: (fn, v, sols) => fn === "tan" && v !== "0" ? `tan 45° = 1, e la tangente è ${v === "1" ? "positiva nel primo e nel terzo quadrante" : "negativa nel secondo e nel quarto quadrante"}: ${fn} x = ${v} in ${sols}.` : `${fn} x = ${v} in ${sols}: ${/ e /.test(sols) ? "sono punti della circonferenza goniometrica che stanno sugli assi" : "è un punto della circonferenza goniometrica che sta su un asse"}.`,
  tr_ec_ref: (fn, pos, al, neg, q, list) => `Angolo di riferimento (con il valore positivo): ${fn} ${al}° = ${pos}. ${IT.cap(FN[fn])} è ${seg(fn, neg)} nel ${q} quadrante: x = ${list}.`,
  tr_ec_n: ["Nessuna soluzione", "Una soluzione", "Due soluzioni"],
  tr_ec_nq: e => `Quante soluzioni ha <b>${e}</b> in [0°; 360°[?`,
  tr_ord: ["primo", "secondo", "terzo", "quarto"],
  tr_ec_none: (fn, m) => `${IT.cap(FN[fn])} è sempre compreso tra −1 e 1, quindi non vale mai ${m}: l’equazione <b>non ha soluzioni</b>.`,
  tr_ec_dec: ". Arrotonda ai centesimi.",
  tr_ec_calc: (fn, mm, key, al, neg, q, list, sols) => `Angolo di riferimento con la calcolatrice (con il valore positivo): arc${fn}(${mm}) ≈ ${al}°. ${IT.cap(FN[fn])} è ${seg(fn, neg)} nel ${q} quadrante: x ≈ ${list}. ${solG(sols).replace(/x = /g, "x ≈ ")}`,
  // m11.tr.ecuacion2
  e2_t: {
    out: (fn, v) => `${fn} x = ${v} non ha soluzioni (${FN[fn]} è compreso tra −1 e 1).`,
    fc: t => `Raccogliamo a fattore comune ${t} (senza dividere per ${t}, perché si perderebbero soluzioni)`,
    t2: t => `È un’equazione di secondo grado in ${t}; con la formula risolutiva`,
    s: (how, roots, txt, sols) => `${how}: ${roots}. ${txt} ${solG(sols)}`,
    d: (e1, e2, a, b, txt, sols) => `Con sin 2x = 2 sin x cos x: ${e1}. Portiamo tutto in un membro e raccogliamo a fattore comune (senza dividere, perché si perderebbero soluzioni!): ${e2}. Quindi ${a} oppure ${b}. ${txt} ${solG(sols)}`,
    or: (a, b) => `${a} oppure ${b}`,
    hc: "cos 2x = 2 cos²x − 1", hs: "cos 2x = 1 − 2 sin²x", hp: "sin²x = 1 − cos²x",
    c2: (how, eq, roots, txt, sols) => `Scriviamo tutto con una sola funzione goniometrica (${how}): ${eq}. È di secondo grado: ${roots}. ${txt} ${solG(sols)}`,
  },
  tr_ec2_s: (t, sols) => `È un’equazione di secondo grado in ${t}. ${sols}.`,
  // m11.tr.seno
  amb_t: {
    q: data => `In un triangolo ABC, ${gre(data)}. Quanti triangoli diversi hanno questi dati?`,
    opts: ["Nessuno", "Uno", "Due"],
    none: eq => `Teorema dei seni: ${gre(eq)}. Un seno non supera mai 1: il lato a è troppo corto per arrivare alla base. <b>Non c’è nessun triangolo</b>.`,
    sol: (eq, B1, B2, A, s1, s2, two) => `Teorema dei seni: ${gre(eq)}. Ci sono due angoli con quel seno: β ≈ ${B1}° e β ≈ ${B2}° (180° − ${B1}°). Con il primo, α + β ≈ ${s1}° &lt; 180°: va bene. Con il secondo, α + β ≈ ${s2}°${two ? " &lt; 180°: va bene anche questo. Ci sono <b>due triangoli</b> (il caso ambiguo)." : ", che non lascia posto per l’angolo γ. C’è <b>un solo triangolo</b>."}`,
    ang: (eq, B1, B2, A, s2) => `Teorema dei seni: ${gre(eq)} → β ≈ ${B1}°. L’altro angolo con lo stesso seno, ${B2}°, non va bene: ${A}° + ${B2}° = ${s2}°, che non lascia posto per γ. Quindi <b>β ≈ ${B1}°</b>.`,
  },
  tr_d3: (p, q, r) => gre(`${p}, ${q} e ${r}`),
  tr_ask: { b: "il lato b", c: "il lato c", B: "l’angolo β, in gradi", C: "l’angolo γ, in gradi" },
  tr_seno_s: (eq, r, e) => `Teorema dei seni: a/sin α = b/sin β = c/sin γ. ${gre(eq)} ${e} <b>${r}</b>.`,
  // m11.tr.coseno
  tr_cos_c: (v, e) => `. Quindi c ${e} √${v}`,
  tr_cos_s: (eq, r, e) => `Teorema del coseno: ${gre(eq)} ${e} <b>${r}</b>.`,
  // m11.tr.funcion
  fn_t: {
    q0: e => `Qual è il periodo di <b>${e}</b>?`,
    s0: (fn, base, kx, ok, k1) => k1 ? `${fn} x si ripete ogni ${base}: il suo periodo è <b>${ok}</b>.` : `${IT.cap(FN[fn])} si ripete ogni ${base}. Quando x aumenta di ${ok}, ${kx} aumenta di ${base} (proprio un periodo ${fn === "tan" ? "della tangente" : fn === "sin" ? "del seno" : "del coseno"}): il periodo è <b>${ok}</b>.`,
    q1: e => `Qual è l’insieme immagine di <b>${e}</b>?`,
    s1: (fn, a, b, lo, hi, ok) => `${fn} x assume tutti i valori compresi tra −1 e 1.${a === 1 ? "" : ` Moltiplicando per ${mn(a)}, va da −${Math.abs(a)} a ${Math.abs(a)}${a < 0 ? " (il segno meno capovolge soltanto il grafico)" : ""}`}${b ? `${a === 1 ? " Sommando" : "; sommando"} ${mn(b)} si sposta: va da ${mn(lo)} a ${mn(hi)}` : ""}${a === 1 && !b ? "" : "."} Insieme immagine: <b>${ok}</b>.`,
  },
  // m11.tr.problema
  tr_prob: [
    { q: (d, a) => `Da un punto a ${d} m dalla base di una torre si vede la cima con un angolo di elevazione di ${a}°. Quanto è alta la torre, in metri? (arrotonda ai centesimi)`,
      s: (d, a, r, e) => `tan ${a}° = altezza / ${d} → altezza = ${d} · tan ${a}° ${e} <b>${r}</b> m.` },
    { q: (d, a) => `Una scala di ${d} m appoggiata a una parete forma con il suolo un angolo di ${a}°. A che altezza arriva, in metri? (arrotonda ai centesimi)`,
      s: (d, a, r, e) => `sin ${a}° = altezza / ${d} → altezza = ${d} · sin ${a}° ${e} <b>${r}</b> m.` },
    { q: (d, a) => `Un aquilone è legato a un filo di ${d} m, ben teso, che forma un angolo di ${a}° con il suolo. A che altezza si trova l’aquilone, in metri? (arrotonda ai centesimi)`,
      s: (d, a, r, e) => `sin ${a}° = altezza / ${d} → altezza = ${d} · sin ${a}° ${e} <b>${r}</b> m.` },
    { q: (d, al, be) => `Da un punto si vede la cima di una torre con un angolo di elevazione di ${al}°. Ci avviciniamo di ${d} m alla torre e adesso la vediamo con un angolo di ${be}°. Quanto è alta la torre, in metri? (arrotonda ai centesimi)`,
      s: (d, al, be, ta, tb, x, h) => `Sia x la distanza del secondo punto dalla base. Da vicino, h = x · tan ${be}°; da lontano, h = (x + ${d}) · tan ${al}°. Uguagliamo: x · tan ${be}° = (x + ${d}) · tan ${al}°, quindi x (tan ${be}° − tan ${al}°) = ${d} · tan ${al}° e x ≈ ${d} · ${ta} / (${tb} − ${ta}) ≈ ${x} m. Allora h = x · tan ${be}° ≈ <b>${h}</b> m.` },
    { q: (d, al, be) => `Due osservatori sulla costa, A e B, a ${d} m di distanza l’uno dall’altro, vedono una barca C. Nel triangolo ABC, l’angolo in A è α = ${al}° e l’angolo in B è β = ${be}°. A che distanza dall’osservatore A si trova la barca, in metri? (arrotonda ai centesimi)`,
      s: (d, al, be, C, r, e) => `L’angolo in C, dove si trova la barca, è γ = 180° − ${al}° − ${be}° = ${C}°. Teorema dei seni: AC / sin β = AB / sin γ, quindi AC = ${d} · sin ${be}° / sin ${C}° ${e} <b>${r}</b> m.` },
  ],
};
IT.wrap(T);
Object.assign(S, T);
})();
