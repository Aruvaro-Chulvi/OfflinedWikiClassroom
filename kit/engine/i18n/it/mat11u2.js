/* WikiAula — testi di gen/mat11u2.js in italiano (3ª superiore, unità 2: I numeri complessi). Forma algebrica a + bi, forma polare
   con l’argomento in pedice, come nelle lezioni. */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const S = G.m11 = G.m11 || {};
const giri = (raw, a) => raw === a ? "" : `, che equivale a ${raw}° − ${(raw - a) / 360 === 1 ? "" : `${(raw - a) / 360} · `}360° = ${a}°`;   // 1200° → 120°
const T = {
  cx_q: e => `Calcola e scrivi il risultato in forma algebrica a + bi: <b>${e}</b>`,
  cx_f: ["Parte reale (a)", "Parte immaginaria (b)"],
  // m11.cx.potencia
  cx_pot_q: n => `Quanto vale <b>i<sup>${n}</sup></b>?`,
  cx_pot_s: (n, r, v) => `Le potenze di i si ripetono ogni 4 (i, −1, −i, 1). Dividiamo ${n} per 4: il resto è ${r}, quindi i<sup>${n}</sup> = i<sup>${r}</sup> = <b>${v}</b>.`,
  // m11.cx.ecuacion
  cx_ec_q: e => `Risolvi l’equazione <b>${e}</b>. Scrivi la soluzione con la parte immaginaria positiva.`,
  cx_ec_s: (D, sq, fr, pm, sol, conj) => `Usiamo la formula risolutiva: il discriminante è ${D} &lt; 0 e √(${D}) = ${sq}. Quindi x = ${fr} = ${pm}. Le due soluzioni sono complesse coniugate; quella con la parte immaginaria positiva è <b>x = ${sol}</b> (l’altra è ${conj}).`,
  cx_ec3_s: (r, fac, c2, ci) => `Cerchiamo una radice tra i divisori del termine noto (regola di Ruffini): x = ${r} è una radice e l’equazione diventa (${fac})(x² + ${c2}) = 0. Il secondo fattore dà x² = −${c2}, cioè x = ±√(−${c2}) = ±${ci}. Soluzioni: ${r}, ${ci} e −${ci}; quella con la parte immaginaria positiva è <b>${ci}</b>.`,
  // m11.cx.param
  cxp_t: {
    q: (e, real) => `Per quale valore reale di k il numero complesso <b>${e}</b> è ${real ? "<b>reale</b>" : "<b>immaginario puro</b>"}?`,
    sp: (re, im, real, cond, k) => `Moltiplichiamo come con i binomi (con i² = −1) fino a scriverlo come a + bi: la parte reale è ${re} e la parte immaginaria è ${im}. È ${real ? "reale se la sua parte immaginaria vale 0" : "immaginario puro se la sua parte reale vale 0 (e quella immaginaria no)"}: ${cond} = 0 → <b>k = ${k}</b>.`,
    sd: (conj, den, re, im, real, cond, k) => `Moltiplichiamo numeratore e denominatore per il coniugato del denominatore, ${conj}: al denominatore otteniamo ${den} (un numero reale); al numeratore la parte reale è ${re} e la parte immaginaria è ${im}. È ${real ? "reale se la sua parte immaginaria vale 0" : "immaginario puro se la sua parte reale vale 0 (e quella immaginaria no)"}: ${cond} = 0 → <b>k = ${k}</b>.`,
  },
  // m11.cx.suma, .mult, .div
  cx_sum_s: (e, r) => `Si sommano (o si sottraggono) separatamente le parti reali e le parti immaginarie: ${e} = <b>${r}</b>.`,
  cx_mul_s: (e, e2, r) => `Moltiplichiamo come con i binomi: ${e}. Poiché i² = −1, l’ultimo termine cambia segno: ${e2} = <b>${r}</b>.`,
  cx_div_s: (conj, num, den, sp, r) => `Moltiplichiamo numeratore e denominatore per il coniugato del denominatore, ${conj}. Numeratore: ${num} (con i² = −1). Denominatore: ${den}. Dividiamo ogni parte per ${den.split(" = ").pop()}: ${sp} = <b>${r}</b>.`,
  // m11.cx.modulo, .argumento
  cx_mod_q: z => `Calcola il modulo di <b>z = ${z}</b>.`,
  cx_mod_s: (a, b, r) => `|z| = √(a² + b²) = √(${a}² + ${b}²) = <b>${r}</b>.`,
  cx_arg_q: z => `Calcola l’argomento (in gradi, tra 0° e 360°) di <b>z = ${z}</b>.`,
  cx_arg_s: (q, r, ref) => `Rappresentiamo z nel piano di Gauss: il suo punto si trova ${q}.${ref ? " Poiché le due parti hanno lo stesso valore assoluto, il vettore forma 45° con l’asse reale." : ""} Il suo argomento è <b>${r}°</b>.`,
  cx_arg_dec: " Arrotonda ai decimi.",
  cx_arg_calc: (b, a, calc, q, add, r) => `tan α = ${b}/${a}; la calcolatrice dà arctan(${b}/${a}) ≈ ${calc}°. Il punto si trova ${q}: ${add ? `α ≈ ${calc}° + ${add}° = ` : "non c’è niente da correggere, α ≈ "}<b>${r}°</b>.`,
  cx_arg_s3: (t, ref, q, f, r) => `|tan α| = |b/a| = ${t}, quindi l’angolo con l’asse reale è di ${ref}°. Il punto si trova ${q}: α = ${f}<b>${r}°</b>.`,
  cx_quad: ["nel primo quadrante", "nel secondo quadrante", "nel terzo quadrante", "nel quarto quadrante", "sul semiasse reale positivo", "sul semiasse immaginario positivo", "sul semiasse reale negativo", "sul semiasse immaginario negativo"],
  // m11.cx.polarbin
  cx_pb_q: z => `Scrivi in forma algebrica il numero complesso <b>${z}</b> (arrotonda ai centesimi).`,
  cx_pb_s: (r, t, a, b, ea, eb) => `a = r · cos α = ${r} · cos ${t}° ${ea ? "=" : "≈"} ${a}; b = r · sin α = ${r} · sin ${t}° ${eb ? "=" : "≈"} ${b}.`,
  // m11.cx.polarop
  cx_pp_q: e => `Calcola e scrivi il risultato in forma polare: <b>${e}</b>`,
  cx_pp_f: ["Modulo", "Argomento (°)"],
  cx_pp_prod_s: (r1, r2, a1, a2, r, a, raw) => `In forma polare si moltiplicano i moduli (${r1} · ${r2} = ${r}) e si sommano gli argomenti (${a1}° + ${a2}° = ${raw}°${giri(raw, a)}): <b>${r}<sub>${a}°</sub></b>.`,
  cx_pp_coc_s: (r1, r2, a1, a2, r, a, raw) => `Si dividono i moduli (${r1} : ${r2} = ${r}) e si sottraggono gli argomenti (${a1}° − ${a2}° = ${raw < 0 ? "−" + -raw : raw}°${raw !== a ? `, che equivale a −${-raw}° + 360° = ${a}°` : ""}): <b>${r}<sub>${a}°</sub></b>.`,
  cx_pp_pot_s: (r1, a1, n, r, a, raw) => `Formula di de Moivre: si eleva il modulo (${r1}<sup>${n}</sup> = ${r}) e si moltiplica l’argomento (${n} · ${a1}° = ${raw}°${giri(raw, a)}): <b>${r}<sub>${a}°</sub></b>.`,
  // m11.cx.raices
  cx_raiz_q: (n, z) => `Calcola le radici ${n === 2 ? "quadrate" : n === 3 ? "cubiche" : "quarte"} di <b>${z}</b>. Scrivi il modulo delle radici, l’argomento della prima (quella con l’argomento minore) e quello dell’ultima.`,
  cx_raiz_f: ["Modulo", "Argomento della prima (°)", "Argomento dell’ultima (°)"],
  cx_raiz_pol: (z, r, a) => `Prima lo scriviamo in forma polare: ${z} = ${r}<sub>${a}°</sub>. `,
  cx_raiz_s: (n, r, a, mod, a1, step, last) => `Ci sono ${n} radici, di modulo ${n === 2 ? "√" : n === 3 ? "∛" : "⁴√"}${r} = ${mod} e argomenti (${a}° + 360° · k)/${n}, con k = 0${n > 2 ? ", 1" : ""}${n > 3 ? ", 2" : ""} e ${n - 1}. La prima (k = 0) ha argomento <b>${a1}°</b>; ogni volta che k aumenta di 1 si aggiungono 360°/${n} = ${step}°, e l’ultima (k = ${n - 1}) ha argomento (${a}° + 360° · ${n - 1})/${n} = <b>${last}°</b>.`,
};
IT.wrap(T);
Object.assign(S, T);
})();
