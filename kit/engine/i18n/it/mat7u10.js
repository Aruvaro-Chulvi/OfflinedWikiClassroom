/* WikiAula — testi di gen/mat7u10.js (Matematica, 2ª media · Unità 10: perimetri e aree), in italiano.
   Lunghezza della circonferenza: C (come nella lezione). Le chiavi nuove vanno prima di IT.wrap(S). */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const { qty } = IT;
const S = G.m7 = G.m7 || {};
// Risultato con il tasto π: solo se è diverso da quello con 3,14
const tasto = (res, r314, u) => res === r314 ? "" : ` (Con il tasto π della calcolatrice viene ${res} ${u}: vanno bene tutte e due le risposte.)`;
Object.assign(S, {
  // m7.ar.*
  ar_per_q: f => `Calcola il perimetro di ${f} (in cm).`,
  ar_area_q: f => `Calcola l’area di ${f} (in cm²).`,
  ar_fig: { rect: "questo rettangolo", cuad: "questo quadrato", tri: "questo triangolo", para: "questo parallelogramma", rombo: "questo rombo", trap: "questo trapezio", hex: "questo esagono regolare", pent: "questo pentagono regolare", comp: "questa figura" },
  ar_per_s: (sum, r) => `Il perimetro è la somma di tutti i lati: ${sum} = <b>${r}</b> cm.`,
  ar_rect_s: (b, h, r) => `Area del rettangolo = base · altezza = ${b} · ${h} = <b>${r}</b> cm².`,
  ar_cuad_s: (l, r) => `Area del quadrato = lato² = ${l}² = <b>${r}</b> cm².`,
  ar_tri_s: (b, h, r) => `Area del triangolo = base · altezza : 2 = ${b} · ${h} : 2 = <b>${r}</b> cm².`,
  ar_para_s: (b, h, r) => `Area del parallelogramma = base · altezza = ${b} · ${h} = <b>${r}</b> cm². (Attenzione: l’altezza, non il lato obliquo!)`,
  ar_rombo_s: (D, d, r) => `Area del rombo = diagonale maggiore · diagonale minore : 2 = ${D} · ${d} : 2 = <b>${r}</b> cm².`,
  ar_trap_s: (B, b, h, r) => `Area del trapezio = (base maggiore + base minore) · altezza : 2 = (${B} + ${b}) · ${h} : 2 = <b>${r}</b> cm².`,
  ar_reg_s: (n, l, a, p, r) => `Perimetro = ${n} · ${l} = ${p} cm. Area del poligono regolare = perimetro · apotema : 2 = ${p} · ${a} : 2 = <b>${r}</b> cm².`,
  // Figura a L: rettangolo di sinistra (larghezza di sopra e altezza totale) e di destra (la larghezza si trova per differenza)
  ar_comp_s: (W, Hh, top, right, w, h, A1, A2, r) => `Con una linea verticale scompongo la figura in due rettangoli.<br>`
    + `A sinistra: largo ${top} cm e alto ${Hh} cm: ${top} · ${Hh} = ${A1} cm².<br>`
    + `A destra: alto ${right} cm; la larghezza non è scritta nel disegno e la trovo con una sottrazione: ${W} − ${top} = ${w} cm. Area: ${w} · ${right} = ${A2} cm².<br>`
    + `Totale: ${A1} + ${A2} = <b>${r}</b> cm². (Controllo: ${W} · ${Hh} − ${w} · ${h} = ${W * Hh} − ${w * h} = ${r} ✓)`,
  ar_lado_q: A => `L’area di un quadrato è ${A} cm². Quanto misura il lato, in cm?`,
  ar_lado_s: (A, l) => `Il lato è la radice quadrata dell’area: √${A} = <b>${l}</b> cm, perché ${l} · ${l} = ${A}.`,
  ar_lado_t: (A, l, d) => `Il lato è la radice quadrata dell’area, √${A}. Provo con le decine: `
    + (l === d ? `${d}² = ${A} ✓.` : `${d}² = ${d * d} è troppo poco e ${d + 10}² = ${(d + 10) * (d + 10)} è troppo, quindi il lato è compreso tra ${d} e ${d + 10}. Per tentativi: ${l} · ${l} = ${A} ✓.`)
    + ` Il lato misura <b>${l}</b> cm.`,
  ar_alt_q: (A, b) => `L’area di un triangolo è ${A} cm² e la base misura ${b} cm. Quanto misura l’altezza, in cm?`,
  ar_alt_s: (A, b, r) => `Area = b · h : 2 → h = 2 · area : base = 2 · ${A} : ${b} = <b>${r}</b> cm.`,
  // m7.ci.*
  ci_hint: "Usa π ≈ 3,14 oppure il tasto π. Con il tasto π, arrotonda ai centesimi.",
  ci_long_q: (v, isD) => `Calcola la lunghezza di una circonferenza con il ${isD ? "diametro" : "raggio"} di ${v} cm (in cm).`,
  ci_ans: (a314, api) => a314 === api ? a314 : `${a314} (con π ≈ 3,14) · ${api} (con il tasto π)`,
  ci_long_s: (v, isD, res, r314) => (isD ? `Con il diametro: C = π · d. Con π ≈ 3,14: C = 3,14 · ${v} = <b>${r314}</b> cm.` : `Con il raggio: C = 2 · π · r. Con π ≈ 3,14: C = 2 · 3,14 · ${v} = <b>${r314}</b> cm.`)
    + tasto(res, r314, "cm"),
  ci_area_q: (v, isD) => `Calcola l’area di un cerchio con il ${isD ? "diametro" : "raggio"} di ${v} cm (in cm²).`,
  ci_area_s: (r, res, r314) => `A = π · r². Con π ≈ 3,14: A = 3,14 · ${r}² = <b>${r314}</b> cm².${tasto(res, r314, "cm²")}`,
  ci_rdesde_q: L => `Una circonferenza è lunga ${L} cm. Quanto misura il raggio (in cm)?`,
  ci_rdesde_s: (L, r) => `C = 2 · π · r, quindi il raggio è la lunghezza divisa per 2 · π. Con π ≈ 3,14: 2 · 3,14 = 6,28 e r = ${L} : 6,28 = <b>${r}</b> cm. Controllo: 6,28 · ${r} = ${L} ✓`,
  ci_corona_q: (R, r) => `Calcola l’area di una corona circolare con i raggi di ${R} cm e ${r} cm (in cm²).`,
  ci_corona_s: (R, r, g, p, c, res) => `La corona è il cerchio grande meno quello piccolo. Con π ≈ 3,14: cerchio grande, 3,14 · ${R}² = 3,14 · ${R * R} = ${g} cm²; cerchio piccolo, 3,14 · ${r}² = 3,14 · ${r * r} = ${p} cm². Corona: ${g} − ${p} = <b>${c}</b> cm².${tasto(res, c, "cm²")}`,
  ci_sector_q: (r, a) => `Calcola l’area di un settore circolare con il raggio di ${r} cm e un angolo di ${a}° (in cm²).`,
  ci_sector_s: (r, a, C0, p, q, s, aprox, res) => `Cerchio intero, con π ≈ 3,14: 3,14 · ${r}² = 3,14 · ${r * r} = ${C0} cm². `
    + `Il settore è ${a}/360 del cerchio, cioè, semplificando, ${p}/${q}: `
    + (p === 1 ? `${C0} : ${q}` : `${C0} · ${p} : ${q}`) + ` ${aprox ? "≈" : "="} <b>${s}</b> cm².${tasto(res, s, "cm²")}`,
  // m7.ar.unidades: 1 ha = 1 hm² = 10.000 m²; 1 a = 1 dam² = 100 m²; 1 ha = 100 a
  un_agr_s: (a, b, k, mult, v, r) => ({ "ha|m²": "1 ha = 1 hm² = 10.000 m²", "a|m²": "1 a = 1 dam² = 100 m²", "ha|a": "1 ha = 100 a", "m²|ha": "1 ha = 1 hm² = 10.000 m²" })[a + "|" + b]
    + `. ` + (mult ? `Moltiplico: ${v} · ${k}` : `Divido: ${v} : ${k}`) + ` = <b>${r} ${b}</b>.`,
  un_q: (v, a, b) => `Trasforma <b>${v} ${a}</b> in ${b}.`,
  un_s: (a, b, p, baja, k, v, r) => `Da ${a} a ${b} si ${baja ? "scende" : "sale"} di ${qty(p, "gradino")}: `
    + `si ${baja ? "moltiplica" : "divide"} per ${p === 1 ? "100" : `${Array(p).fill(100).join(" · ")} = ${k}`}, e la virgola si sposta di ${2 * p} posti a ${baja ? "destra" : "sinistra"}`
    + `: ${v} ${a} = <b>${r} ${b}</b>.`,
});
IT.wrap(S);
})();
