/* WikiAula — testi di gen/mat7u4.js (Matematica, 2ª media · Unità 4: le frazioni), in italiano.
   Le chiavi nuove vanno prima di IT.wrap(S). Con numeratore 1 la frazione non vuole l’articolo: «1/4 di», «i 3/4 di», «gli 8/9 di». */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const { il, v: vb, cap } = IT;
const S = G.m7 = G.m7 || {};
const nudo = s => String(s).replace(/<[^>]*>/g, "");
const uno = f => /^1(?!\d)/.test(nudo(f));                                       // numeratore 1
const iF = (f, p) => uno(f) ? (p ? `${p} ${f}` : f) : il(f, { pl: true, p });      // i 3/4, gli 8/9; 1/4 senza articolo
const esito = (r0, r, nota = "") => r0 === r ? `<b>${r}</b>` : `${r0} = <b>${r}</b>${nota}`;
const SEMPL = " (semplificando)";
Object.assign(S, {
  fr_q: e => `Calcola: <b>${e}</b>`,
  fr_hint_simp: "Riduci il risultato ai minimi termini. Esempio: 3/4",
  // m7.fr.completa, simplificar, esequiv, grafica, cantidad
  fr_comp_q: e => `Completa in modo che le frazioni siano equivalenti: <b>${e}</b>`,
  fr_comp_s: (k, mult, r) => `Per passare dalla prima frazione alla seconda, numeratore e denominatore si ${mult ? "moltiplicano" : "dividono"} per ${k}: nella casella vuota va ${il(`<b>${r}</b>`)}.`,
  fr_simp_q: f => `Riduci ai minimi termini: <b>${f}</b>`,
  fr_simp_s: (g, f, r) => `Divido numeratore e denominatore per il loro MCD, ${g}: ${f} = <b>${r}</b>.`,
  fr_eq_q: (a, b) => `<b>${a}</b> e <b>${b}</b> sono equivalenti?`,
  fr_eq_s: (p1, p2, ok) => `Prodotti in croce (il numeratore di ognuna per il denominatore dell’altra): ${p1} e ${p2}. ${ok ? "Sono uguali, quindi <b>sì</b>, sono equivalenti." : "Sono diversi, quindi <b>no</b>, non sono equivalenti."}`,
  fr_graf_q: "Quale frazione della figura è colorata?",
  fr_graf_s: (n, d, r) => `Le parti uguali sono ${d} e ${n === 1 ? "quella colorata è 1" : `quelle colorate sono ${n}`}: <b>${r}</b>.`,
  fr_cant_u: ["€", "km", "persone", "litri", "", "grammi"],
  fr_cant_q: (f, c, u) => `Quanto ${uno(f) ? "è" : "fanno"} ${iF(f)} di ${c}${u ? " " + u : ""}?`,
  fr_de: (a, b) => `${iF(a)} di ${b}`,
  fr_cant_s: (c, d, n, r, u) => `Divido per il denominatore e moltiplico per il numeratore: ${c} : ${d} = ${c / d}; ${c / d} · ${n} = <b>${r}</b>${u ? " " + u : ""}.`,
  // m7.fr.comparar, mayor
  fr_cmp_q: (a, b) => `Quale segno va nello spazio vuoto? <b>${a}</b> <span class="wa-hole">□</span> <b>${b}</b>`,
  fr_cmp_s: (a2, b2, sign) => `Riduco allo stesso denominatore: ${a2} e ${b2}. Confronto i numeratori: <b>${sign}</b>.`,
  fr_cmp_s1: (a, b, sign) => `Hanno lo stesso denominatore: confronto i numeratori, ${a} ${a > b ? "&gt;" : "&lt;"} ${b}. Quindi <b>${sign}</b>.`,
  fr_may_q: big => `Quale di queste frazioni è la ${big ? "maggiore" : "minore"}?`,
  fr_may_s: (list, r) => `Con lo stesso denominatore: ${list.replace(/, /g, "; ")}. Quella cercata è <b>${r}</b>.`,
  // m7.fr.suma, resta, entero, signos
  fr_sum_s: (m, e2, r0, r) => `Riduco allo stesso denominatore (mcm = ${m}): ${e2} = ${esito(r0, r, SEMPL)}.`,
  fr_sum_s1: (e, r0, r) => `Stesso denominatore: si sommano o si sottraggono i numeratori. ${e} = ${esito(r0, r, SEMPL)}.`,
  // m7.fr.mult, div, inversa, dedefraccion
  fr_mul_s: (e, r0, r) => `Numeratore per numeratore e denominatore per denominatore: ${e} = ${esito(r0, r)}.`,
  fr_cruz_par: (up, down, g) => `${up} (sopra) e ${down} (sotto) per ${g}`,
  fr_mul_cruz: (e, pairs, mid, r) => `Prima di moltiplicare semplifico un numero di sopra con uno di sotto: divido ${pairs.join("; divido ")}. Poi, numeratore per numeratore e denominatore per denominatore: ${e} = ${mid} = <b>${r}</b>.`,
  fr_div_s: (e, e2, r0, r) => `Dividere è moltiplicare per il reciproco: ${e} = ${e2} = ${esito(r0, r)}.`,
  fr_inv_q: f => `Qual è il reciproco di <b>${f}</b>?`,
  fr_inv_s: (f, r) => `Per trovare il reciproco si capovolge la frazione: ${f} → <b>${r}</b>. Il loro prodotto è 1.`,
  // m7.fr.comb
  fr_comb_s: "Prima le parentesi, poi le moltiplicazioni e le divisioni (se non ci sono parentesi, comincio da queste) e alla fine le addizioni e le sottrazioni. Lo stesso denominatore serve solo per addizionare e sottrarre. Prima di moltiplicare, se si può, semplifico un numero di sopra con uno di sotto:",
  fr_comb_par: (p1, p2) => `Prima parentesi: ${p1}. Seconda parentesi: ${p2}.`,
  // m7.fr.problema
  fr_prob: [
    { q: (f1, f2) => `Lucia spende ${iF(f1)} della sua paghetta in libri e ${iF(f2)} al cinema. Quale frazione della paghetta le resta?`,
      s: (a, b, sum, rest, note) => `Spende ${a} + ${b} = ${sum} della paghetta${note}.<br>Le resta 1 − ${rest}.` },
    { q: (f1, f2) => `In un gruppo di alunni, ${iF(f1)} ${uno(f1) ? "va" : "vanno"} a scuola a piedi e ${iF(f2)} in autobus. Gli altri ci vanno in bici. Quale frazione del gruppo va in bici?`,
      s: (a, b, sum, rest, note) => `A piedi o in autobus: ${a} + ${b} = ${sum}${note}.<br>In bici: 1 − ${rest}.` },
  ],
  fr_prob_mcm: (d1, d2, m) => ` (mcm(${d1}; ${d2}) = ${m})`,
  fr_prob2_q: (tot, f1, f2) => `Un serbatoio da ${tot} litri è pieno. Prima si ${uno(f1) ? "consuma" : "consumano"} ${iF(f1)} dell’acqua, poi si ${uno(f2) ? "consuma" : "consumano"} ${iF(f2)} di quella rimasta. Quanti litri restano?`,
  fr_prob2_s: (f1, tot, d1, n1, g1, q1, f2, d2, n2, g2, r) => `Prima si ${uno(f1) ? "consuma" : "consumano"} ${iF(f1)} di ${tot}: ${tot} : ${d1} · ${n1} = ${g1} L; restano ${tot} − ${g1} = ${q1} L.<br>` +
    `Poi si ${uno(f2) ? "consuma" : "consumano"} ${iF(f2)} <b>dell’acqua rimasta</b> (non del totale): ${q1} : ${d2} · ${n2} = ${g2} L; ${vb(r, "resta", "restano")} ${q1} − ${g2} = <b>${r}</b> ${vb(r, "litro", "litri")}.`,
  fr_prob3: [
    { q: (f, p) => `${cap(iF(f))} degli alunni di una scuola ${uno(f) ? "va" : "vanno"} in autobus, cioè ${p} alunni. Quanti alunni ci sono nella scuola?`, u: "alunni" },
    { q: (f, p) => `Marco ha letto ${iF(f)} di un libro, cioè ${p} pagine. Quante pagine ha il libro?`, u: "pagine" },
    { q: (f, p) => `In un’escursione abbiamo già fatto ${iF(f)} del percorso, cioè ${p} km. Quanti chilometri è lungo tutto il percorso?`, u: "km" },
    { q: (f, p) => `Anna ha risparmiato ${iF(f)} del prezzo di una bicicletta, cioè ${p} €. Quanti euro costa la bicicletta?`, u: "€" },
  ],
  fr_prob3_s: (f, p, n, d, k, tot, u) => `Conosco una parte e cerco il totale. ${cap(iF(f))} ${n === 1 ? "corrisponde" : "corrispondono"} a ${p}${n === 1 ? "" : `, quindi 1/${d} corrisponde a ${p} : ${n} = ${k}`}.<br>Il totale è ${d}/${d}: ${d} · ${k} = <b>${tot}</b> ${u}.<br>Controllo: ${iF(f)} di ${tot} ${n === 1 ? "è" : "sono"} ${tot} : ${d} · ${n} = ${p} ✓`,
});
IT.wrap(S);
})();
