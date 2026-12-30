/* WikiAula — testi di gen/mat11u9.js in italiano (3ª superiore, unità 9: Limiti e continuità). li_si è la parola «se» delle funzioni
   definite a tratti. */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const S = G.m11 = G.m11 || {};
const INF = ["−∞ da sinistra e +∞ da destra", "+∞ da sinistra e −∞ da destra"];
const segno = p => p ? "positivo" : "negativo";
const gradi = (same, turn, r) => `Il numeratore ha grado maggiore e i coefficienti dei termini di grado massimo hanno ${same ? "lo stesso segno" : "segni opposti"}${turn ? "; ma per x → −∞ la x è negativa e la differenza dei gradi è dispari, quindi il segno cambia" : ""}: il limite è <b>${r}</b>.`;
const T = {
  li_si: "se",
  // m11.li.lateral
  li_lat_q: (f, c) => `Sia ${f}. Calcola il limite sinistro e il limite destro in x = ${c}.`,
  li_lat_f: ["Limite sinistro", "Limite destro"],
  li_lat_s: (c, l, r, eq) => `Da sinistra (x &lt; ${c}) si usa il primo tratto: ${l}. Da destra, il secondo: ${r}. ${eq ? `Poiché coincidono, <b>il limite esiste e vale ${l}</b>.` : `Poiché sono diversi, in x = ${c} <b>il limite non esiste</b>.`}`,
  li_lat_q2: (f, c) => `Quanto valgono i limiti sinistro e destro di <b>f(x) = ${f}</b> in x = ${c}?`,
  li_lat_inf: [INF[0], INF[1], "+∞ da tutte e due le parti", "0 da tutte e due le parti"],
  li_lat_s2: (c, d, pos) => `Sostituendo otteniamo k/0. Guardiamo il segno del denominatore: se x si avvicina a ${c} da sinistra, ${d} tende a 0 restando negativo (0⁻); se si avvicina da destra, tende a 0 restando positivo (0⁺). Con il numeratore ${segno(pos)}: <b>${INF[pos ? 0 : 1]}</b>. Il limite non esiste (c’è un asintoto verticale).`,
  // m11.li.directo
  li_dir_q: l => `Calcola <b>${l}</b>.`,
  li_dir_s: (a, v) => `La funzione è continua in x = ${a}: basta sostituire. Il limite vale <b>${v}</b>.`,
  li_dir_p: (a, sub, vals, v) => `I polinomi sono funzioni continue: basta sostituire x = ${a}. ${sub} = ${vals === v ? "" : `${vals} = `}<b>${v}</b>.`,
  li_dir_f: (a, den, e, v) => `In x = ${a} il denominatore vale ${den} ≠ 0: lì la funzione è continua e basta sostituire. ${e.replace(/\(\((−\d+)\)\)/g, "($1)")} = <b>${v}</b>.`,
  // m11.li.infinito
  li_inf_q: l => `Calcola <b>${l}</b>.`,
  li_inf_m: d => d % 2 ? "" : ` (Per x → −∞ attenzione al segno: la differenza dei gradi è pari, e x elevato a ${d} è positivo.)`,
  li_inf_s: (k, p, q, r, same = !String(r).replace(/<[^>]*>/g, "").trim().startsWith("−"), turn = k >= 2 && same !== (k === 2)) => `Forma indeterminata ∞/∞: confrontiamo i gradi (${p} al numeratore, ${q} al denominatore). ${[
    `I gradi sono uguali: il limite è il quoziente dei coefficienti dei termini di grado massimo, <b>${r}</b>.`,
    "Il denominatore ha grado maggiore: il limite è <b>0</b>.",
    gradi(same, turn, "+∞"),
    gradi(same, turn, "−∞"),
  ][k]}`,
  // m11.li.cero, .raiz
  li_cero_q: l => `Calcola <b>${l}</b>.`,
  li_cero_s: (a, n, d, r, v) => `Sostituendo otteniamo la forma indeterminata 0/0. Scomponiamo in fattori: ${n} / ${d}. Semplifichiamo il fattore comune e resta ${r}; adesso sostituiamo x = ${a}: <b>${v}</b>.`,
  li_rz0_s: (a, a2, v) => `Otteniamo 0/0. Moltiplichiamo numeratore e denominatore per il coniugato √(x + ${a2}) + ${a}: il numeratore diventa (x + ${a2}) − ${a2} = x. Semplificando, 1/(√(x + ${a2}) + ${a}) → 1/(${a} + ${a}) = <b>${v}</b>.`,
  li_inf2_q: l => `Calcola <b>${l}</b>.`,
  li_rzi_s: (p, r, b, v) => `Forma indeterminata ∞ − ∞. Moltiplichiamo e dividiamo per il coniugato: (${p} − x²)/(√(${p}) + x) = ${r}/(√(${p}) + x). Dividiamo numeratore e denominatore per x; per dividere la radice portiamo x sotto il segno di radice come x² (si può, perché x &gt; 0): √(${p})/x = √((${p})/x²), che tende a √1 = 1. Quindi il limite è ${b}/(1 + 1) = <b>${v}</b>.`,
  // m11.li.e
  li_e_q: l => `Calcola <b>${l}</b>.`,
  li_e_hint: "Scrivi il risultato come potenza di e, per esempio e^6 oppure e^(−2).",
  li_e_s: (a, b, k, r) => `La base tende a 1 e l’esponente a ∞: forma indeterminata 1<sup>∞</sup>. Usiamo e<sup>L</sup>, con L = lim<sub>x→+∞</sub> g(x) · (f(x) − 1): f(x) − 1 = ${a}/x. L = lim<sub>x→+∞</sub> ${b === 1 ? "" : b}x · ${a.startsWith("−") ? `(${a}/x)` : `${a}/x`} = ${b === 1 ? a : `${b} · ${a.startsWith("−") ? `(${a})` : a} = ${k}`} (le x si semplificano). Il limite è <b>${r}</b>. È la scorciatoia della lezione, (1 + a/x)<sup>bx</sup> → e<sup>a·b</sup>, qui con a = ${a} e b = ${b}.`,
  li_e2_s: (base, den, d, b, k, r) => `La base tende a 1 (numeratore e denominatore hanno lo stesso grado) e l’esponente a ∞: forma indeterminata 1<sup>∞</sup>. Usiamo e<sup>L</sup>, con L = lim<sub>x→+∞</sub> g(x) · (f(x) − 1): f(x) − 1 = ${base} − 1 = ${d}/${den}. L = lim<sub>x→+∞</sub> ${b === 1 ? "" : b}x · ${d.startsWith("−") ? `(${d})` : d}/${den} = ${b === 1 ? "" : `${b} · ${d.startsWith("−") ? `(${d})` : d} = `}${k < 0 ? "−" + -k : k} (stesso grado: quoziente dei coefficienti). Il limite è <b>${r}</b>.`,
  // m11.li.asint
  li_as_q: f => `Calcola gli asintoti di <b>f(x) = ${f}</b>: scrivi il valore dell’asintoto verticale (x = …) e di quello orizzontale (y = …).`,
  li_as_f: ["Verticale: x =", "Orizzontale: y ="],
  li_as_s: (c, a) => `Il denominatore si annulla per x = ${c} e il numeratore no: asintoto verticale <b>x = ${c}</b>. Numeratore e denominatore hanno grado 1: il limite per x → ±∞ è il quoziente dei coefficienti di x, quindi l’asintoto orizzontale è <b>y = ${a}</b>.`,
  li_ob_q: f => `La funzione <b>f(x) = ${f}</b> ha un asintoto obliquo y = mx + q. Calcola m e q.`,
  li_ob_f: ["m", "q"],
  li_ob_s: (p, d, r, resto, pw, dw) => `Il grado del numeratore supera di uno quello del denominatore. Dividendo ${pw} : ${dw} otteniamo quoziente ${r} e resto ${resto < 0 ? "−" + -resto : resto}, quindi f(x) = ${r} ${resto < 0 ? "−" : "+"} ${Math.abs(resto)}/${dw}. L’asintoto obliquo è <b>y = ${r}</b>.`,
  // m11.li.continua
  li_ct_q: f => `Sia ${f}. Quale valore deve avere k perché f sia continua in tutto ℝ?`,
  li_ct_s: (c, izq, der, k, cuenta) => `Ogni tratto è continuo nel suo intervallo; bisogna controllare solo x = ${c}. Il limite sinistro è ${izq}. Il limite destro e il valore nel punto si calcolano con il secondo tratto: f(${c}) = ${cuenta} = ${der}. Perché f sia continua, i tre valori devono coincidere: ${izq === "k" ? "" : `${izq} = ${der}, quindi `}<b>k = ${k}</b>.`,
  li_ct2_q: f => `Sia ${f}. Quali valori devono avere a e b perché f sia continua in tutto ℝ?`,
  li_ct2_s: (c, c2, mc, b) => `Ogni tratto è un polinomio, continuo nel suo intervallo: bisogna controllare x = 0 e x = ${c}. In x = 0 il limite sinistro è a; il limite destro e il valore nel punto valgono 0² + b = b. Quindi a = b. In x = ${c} il limite sinistro è ${c2} + b; il limite destro e il valore nel punto valgono ${mc}. Quindi ${c2} + b = ${mc}, b = ${b} e a = ${b}. Soluzione: <b>a = ${b}, b = ${b}</b>.`,
  // m11.li.discont
  li_dc_q: (f, a) => `Che tipo di discontinuità ha ${f} in x = ${a}?`,
  li_dc_o: ["Eliminabile (terza specie)", "Di salto (prima specie)", "Di seconda specie (con un asintoto verticale)"],
  li_dc_s: [
    "La funzione non è definita in quel punto, ma il limite esiste (semplificando la frazione): discontinuità <b>eliminabile</b>, o di terza specie.",
    "Il limite sinistro e il limite destro esistono e sono finiti, ma sono diversi: discontinuità <b>di salto</b>, o di prima specie.",
    "Avvicinandosi al punto, la funzione tende a ±∞: discontinuità <b>di seconda specie</b> (c’è un asintoto verticale).",
  ],
  li_dc_s2: (l, v) => `Semplificando la frazione, il limite esiste e vale ${l}, ma in quel punto f vale ${v}: non coincidono. Discontinuità <b>eliminabile</b>, o di terza specie (basterebbe ridefinire f in quel punto).`,
  // m11.li.grafica
  lg_t: {
    qt: (a, l, r) => `Con la calcolatrice abbiamo calcolato f vicino a x = ${a}. A sinistra: ${l}. A destra: ${r}. Che cosa si può dire di lim<sub>x→${a}</sub> f(x)?`,
    ex: v => `Esiste e vale ${v}`,
    noex: "Non esiste: il limite sinistro e il limite destro sono diversi",
    st: (l, r, eq) => `Da sinistra i valori si avvicinano a ${l}; da destra, a ${r}. ${eq ? `Il limite sinistro e il limite destro valgono ${l}: <b>il limite esiste e vale ${l}</b>.` : "Il limite sinistro e il limite destro sono diversi: <b>il limite non esiste</b>."}`,
    qg: (pic, ask) => `${pic}<br>${ask}`,
    alt: "Grafico di una funzione vicino a un punto",
    ask: [a => `Nel grafico, quanto vale <b>lim<sub>x→${a}⁻</sub> f(x)</b>?`, a => `Nel grafico, quanto vale <b>lim<sub>x→${a}⁺</sub> f(x)</b>?`, a => `Nel grafico, quanto vale <b>f(${a})</b>?`, a => `Nel grafico, esiste <b>lim<sub>x→${a}</sub> f(x)</b>?`],
    yn: ["Sì", "No"],
    nodef: L => ["Non esiste: lì f non è definita (c’è solo un pallino vuoto)", L, "0"],
    sg: (a, l, r, v, eq) => `Avvicinandoci a x = ${a} da sinistra, la curva arriva all’ordinata ${l}; da destra, a ${r}. ${v === null ? `In x = ${a} c’è solo un pallino vuoto: f(${a}) non esiste.` : `Il pallino pieno indica f(${a}) = ${v}.`} ${eq ? `Il limite sinistro e il limite destro coincidono: il limite esiste e vale ${l} (il limite guarda vicino al punto, non nel punto).` : "Il limite sinistro e il limite destro sono diversi: il limite non esiste."}`,
  },
  // m11.li.mas
  lm_t: {
    s0: (com, fac, simp, c, v) => `Otteniamo la forma indeterminata ∞ − ∞. Riduciamo allo stesso denominatore: ${com} = ${fac} = ${simp} (semplificando il fattore che dava 0). Adesso sostituiamo x = ${c}: <b>${v}</b>.`,
    opts: [`Non esiste: ${INF[0]}`, `Non esiste: ${INF[1]}`, "Vale 0", "Vale 1"],
    s1: (n, d, simp, a, k, pos) => `Otteniamo 0/0. Scomponiamo in fattori: ${n} / ${d} = ${simp}. Sostituendo adesso otteniamo ${k}/0: guardiamo il limite sinistro e il limite destro. Da sinistra il denominatore tende a 0⁻ e da destra a 0⁺; con il numeratore ${segno(pos)}, <b>${INF[pos ? 0 : 1]}</b>: il limite non esiste.`,
    s2: (q, den, p, v) => `Forma indeterminata ∞/∞. Dividiamo numeratore e denominatore per x. Attenzione: per x → −∞, x è negativo e √(x²) = |x| = −x, quindi √(x² + ${q})/x = −√(1 + ${q}/x²) → −1. Al denominatore, (${den})/x → ${p}. Il numeratore tende a −1 e il denominatore a ${p}: il limite è <b>${v}</b>.`,
  },
  // m11.li.asint2
  la_t: {
    q: f => `Quali asintoti ha <b>f(x) = ${f}</b>?`,
    o0: b => `Verticali x = −${b} e x = ${b}; orizzontale y = 0`,
    o1: b => `Verticale x = ${b}; orizzontale y = 0`,
    o2: b => `Verticali x = −${b} e x = ${b}; nessun asintoto orizzontale`,
    o3: b2 => `Verticale x = ${b2}; orizzontale y = 1`,
    s0: (b2, b) => `Il denominatore x² − ${b2} si annulla per x = ${b} e per x = −${b} (e il numeratore no): <b>due asintoti verticali</b>. Il denominatore ha grado maggiore del numeratore: il limite per x → ±∞ è 0, <b>asintoto orizzontale y = 0</b>.`,
    qv: f => `Quali asintoti verticali ha <b>f(x) = ${f}</b>?`,
    v1: x => `Solo x = ${x}`,
    v2: (a, b) => `x = ${a} e x = ${b}`,
    v0: "Nessuno",
    s1: (n, m, a, b) => `Il denominatore si annulla per x = ${a} e per x = ${b}, ma bisogna guardare il limite. Scomponendo in fattori, (${n})/[(${n})(${m})] = 1/(${m}). In x = ${a} il limite esiste: c’è un buco, non un asintoto. In x = ${b} otteniamo k/0: <b>solo x = ${b}</b>.`,
    qp: (f, a, inf) => `La funzione <b>f(x) = ${f}</b> ha l’asintoto orizzontale y = ${a}. Per x → ${inf}, la curva sta sopra o sotto l’asintoto?`,
    pos: ["Sopra", "Sotto"],
    sp: (a, f, d, plus, rp, above) => `Studiamo il segno di f(x) − ${a} = ${d}. Per x → ${plus ? "+∞" : "−∞"} il denominatore è ${segno(plus)} e il numeratore è ${segno(rp)}: la differenza è ${above ? "positiva" : "negativa"}. La curva sta <b>${above ? "sopra" : "sotto"}</b> l’asintoto.`,
  },
};
IT.wrap(T);
Object.assign(S, T);
})();
