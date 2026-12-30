/* WikiAula — testi di gen/mat11u11.js in italiano (3ª superiore, unità 11: Applicazioni della derivata). Il punto e gli intervalli
   vengono da S.m11.nota (it/mat11u1.js). */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const S = G.m11 = G.m11 || {};
const SU = k => `∩ in ]−∞; ${k}[ e ∪ in ]${k}; +∞[`, GIU = k => `∪ in ]−∞; ${k}[ e ∩ in ]${k}; +∞[`;
const T = {
  // m11.ap.extremos
  ap_ex_q: f => `Trova gli estremi relativi di <b>f(x) = ${f}</b>: scrivi l’ascissa del massimo e quella del minimo.`,
  ap_ex_f: ["Massimo in x =", "Minimo in x ="],
  ap_ex_s: (d, fac, p, q, tv, mx, fmx, mn, fmn) => `f′(x) = ${d} = ${fac}, che si annulla in x = ${p} e in x = ${q}. Proviamo un valore in ogni intervallo: ${tv}. In x = ${mx}, f′ passa da + a −: <b>massimo in x = ${mx}</b>, con f(${mx}) = ${fmx}; in x = ${mn} passa da − a +: <b>minimo in x = ${mn}</b>, con f(${mn}) = ${fmn}.`,
  // m11.ap.param
  ap_pa_q: (f, P, p, y) => `Trova a e b in modo che <b>f(x) = ${f}</b> abbia un estremo relativo in x = ${p} e il suo grafico passi per il punto ${P}.`,
  ap_pa_w: [", cioè ", "; sostituendo b: ", " e "],
  ap_pa_s: (p, y, d, e1, P, e2, d2, v2, max) => `Estremo in x = ${p}: f′(${p}) = 0. Poiché f′(x) = ${d}, otteniamo ${e1}. Passa per ${P}: f(${p}) = ${y}, cioè ${e2}. Verifica con la derivata seconda: f″(x) = ${d2}, quindi f″(${p}) ${d2 === v2 ? "" : `= ${v2} `}${max ? "&lt;" : "&gt;"} 0: è un <b>${max ? "massimo" : "minimo"}</b>.`,
  // m11.ap.crec
  ap_cr_q: f => `Quali sono gli intervalli di crescenza e di decrescenza di <b>f(x) = ${f}</b>?`,
  ap_cr_sm: "; ",
  ap_cr_o: (c, d) => `Cresce in ${c} e decresce in ${d}`,
  ap_cr_s: (d, p, q, tv, inc, dec) => `f′(x) = ${d} si annulla in x = ${p} e in x = ${q}, che dividono la retta in tre intervalli. Proviamo un valore in ognuno: ${tv}. <b>Cresce in ${inc} e decresce in ${dec}</b>.`,
  // m11.ap.inflexion
  ap_in_q: f => `Trova il punto di flesso di <b>f(x) = ${f}</b>.`,
  ap_in_s: (d2, k, y) => `f″(x) = ${d2}, che si annulla e cambia segno in x = ${k}. Punto di flesso: <b>(${k}; ${y})</b>.`,
  ap_cv_q: f => `Com’è la concavità di <b>f(x) = ${f}</b>? (∪: concavità verso l’alto; ∩: concavità verso il basso.)`,
  ap_cv_o: k => [SU(k), GIU(k), "∪ in tutto ℝ", "∩ in tutto ℝ"],
  ap_cv_s: (d2, k, up) => `f″(x) = ${d2} si annulla in x = ${k}. ${up ? `A sinistra f″ &lt; 0 (∩) e a destra f″ &gt; 0 (∪): <b>${SU(k)}</b>.` : `A sinistra f″ &gt; 0 (∪) e a destra f″ &lt; 0 (∩): <b>${GIU(k)}</b>.`}`,
  ap_cv4_s: (d2, up) => `f″(x) = ${d2}: poiché x² ≥ 0, f″ ha sempre lo stesso segno (si annulla in 0 ma non cambia segno, quindi non c’è un punto di flesso). <b>${up ? "∪" : "∩"} in tutto ℝ</b>.`,
  // m11.ap.lectura
  ap_le_q: (c, x) => `Di una funzione derivabile f sappiamo che ${c}. Che cosa ha f in x = ${x}?`,
  ap_le_c: [
    c => `f′(${c}) = 0 e f″(${c}) &lt; 0`,
    c => `f′(${c}) = 0 e f″(${c}) &gt; 0`,
    c => `f′(x) &gt; 0 se x &lt; ${c} e f′(x) &lt; 0 se x &gt; ${c}`,
    c => `f′(x) &lt; 0 se x &lt; ${c} e f′(x) &gt; 0 se x &gt; ${c}`,
    c => `f″(x) &lt; 0 se x &lt; ${c} e f″(x) &gt; 0 se x &gt; ${c}`,
    c => `f″(x) &gt; 0 se x &lt; ${c} e f″(x) &lt; 0 se x &gt; ${c}`,
  ],
  ap_le_o: ["Un massimo relativo", "Un minimo relativo", "Un punto di flesso"],
  ap_le_s: [
    "Tangente orizzontale e concavità ∩ (f″ &lt; 0): <b>massimo relativo</b>.",
    "Tangente orizzontale e concavità ∪ (f″ &gt; 0): <b>minimo relativo</b>.",
    "Prima la funzione cresce e poi decresce: <b>massimo relativo</b>.",
    "Prima la funzione decresce e poi cresce: <b>minimo relativo</b>.",
    "La concavità passa da ∩ a ∪: <b>punto di flesso</b>.",
    "La concavità passa da ∪ a ∩: <b>punto di flesso</b>.",
  ],
  // m11.ap.optim
  ap_op_q: [
    s => `Due numeri positivi hanno somma ${s}. Quanto deve valere ognuno perché il loro prodotto sia il più grande possibile?`,
    p => `Con ${p} m di rete vogliamo recintare un terreno rettangolare. Qual è l’area massima (in m²) che possiamo recintare?`,
    l => `Vogliamo recintare un terreno rettangolare vicino a un fiume con ${l} m di rete (sul lato del fiume la rete non serve). Quanto devono misurare i lati perpendicolari al fiume perché l’area sia massima (in m)?`,
    a => `Da una lamiera quadrata di ${a} cm di lato si tagliano quattro quadrati uguali agli angoli e si piegano i bordi per fare una scatola senza coperchio. Quanto deve misurare il lato dei quadrati tagliati (in cm) perché il volume sia massimo?`,
    p => `Il prodotto di due numeri positivi è ${p}. Qual è il più piccolo valore possibile della loro somma?`,
    b => `Il profitto di un’azienda che produce x unità è B(x) = ${b} euro. Quante unità deve produrre perché il profitto sia massimo?`,
  ],
  ap_op_s: [
    (s, x) => `Se i numeri sono x e ${s} − x, il prodotto è P(x) = x(${s} − x) = ${s}x − x². P′(x) = ${s} − 2x = 0 → x = ${x}. Poiché P″ = −2 &lt; 0, è un massimo: i due numeri valgono <b>${x}</b>.`,
    (p, l, a) => `Lati x e ${p / 2} − x: A(x) = x(${p / 2} − x). A′(x) = ${p / 2} − 2x = 0 → x = ${l}, e A″ = −2 &lt; 0: è un massimo. È un quadrato di lato ${l} m e area <b>${a} m²</b>.`,
    (l, x, y, a) => `Lati perpendicolari x, lato parallelo ${l} − 2x: A(x) = x(${l} − 2x) = ${l}x − 2x². A′(x) = ${l} − 4x = 0 → x = <b>${x} m</b> (l’altro lato misura ${y} m e l’area è ${a} m²).`,
    (a, x, v) => `Se tagliamo quadrati di lato x, la scatola misura (${a} − 2x) × (${a} − 2x) × x: V(x) = x(${a} − 2x)². V′(x) = (${a} − 2x)(${a} − 6x) = 0 → x = ${x} (l’altra soluzione dà volume 0). Lato dei quadrati: <b>${x} cm</b> (volume ${v} cm³).`,
    (p, r, s) => `Se i numeri sono x e ${p}/x, la somma è S(x) = x + ${p}/x. S′(x) = 1 − ${p}/x² = 0 → x = ${r}. I due numeri valgono ${r} e la somma minima è <b>${s}</b>.`,
    (d, x, b) => `B′(x) = ${d} = 0 → x = ${x}. Poiché B″ &lt; 0, è un massimo: <b>${IT.qty(x, "unità|f|unità")}</b> (profitto di ${b} euro).`,
  ],
};
IT.wrap(T);
Object.assign(S, T);
})();
