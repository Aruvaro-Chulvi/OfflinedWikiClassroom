/* WikiAula — testi di gen/mat7u5.js (Matematica, 2ª media · Unità 5: i numeri decimali), in italiano.
   Le chiavi nuove vanno prima di IT.wrap(S). Il periodo (285714) non è un numero: niente punto delle migliaia (digits). */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const { il, qty, digits } = IT;
const S = G.m7 = G.m7 || {};
const posti = n => qty(n, "posto");
const gradini = n => qty(n, "gradino");
const cifre = k => k === 1 ? "1 cifra decimale" : `${k} cifre decimali`;
const divide = (a, b, q, r) => r ? `${a} : ${b} fa ${q} con il resto di ${r}` : `${a} : ${b} = ${q}, resto 0`;   // «=» solo se la divisione è esatta
Object.assign(S, {
  dc_q: e => `Calcola: <b>${e}</b>`,
  // m7.dec.tipo
  dc_tipo_q: f => `Senza fare la divisione, che tipo di numero decimale è <b>${f}</b>?`,
  dc_tipos: ["Decimale limitato", "Periodico semplice", "Periodico misto"],
  dc_tipo_s: (f, fac, t) => `La frazione ${f} è ridotta ai minimi termini e il suo denominatore è ${fac}. ${t}`,
  dc_tipo_s2: (f, k, f1, fac, t) => `Attenzione: ${f} non è ridotta ai minimi termini. Prima la semplifico, dividendo per ${k}: ${f} = ${f1}. Adesso il denominatore è ${fac}. ${t}`,
  dc_tipo_t: [
    "Ha solo i fattori 2 e 5 (o uno dei due): è un <b>decimale limitato</b>.",
    "Non ha né il 2 né il 5: è un <b>periodico semplice</b>.",
    "Ha il 2 o il 5 e anche altri fattori: è un <b>periodico misto</b>.",
  ],
  // m7.dec.periodo
  dc_per_q: f => `Trasforma <b>${f}</b> in numero decimale. Qual è il periodo? (Scrivi solo le cifre che si ripetono.)`,
  dc_per_s: digits((f, dec, p, n, d, rests, r, ante) => `Calcolo la divisione ${n} : ${d}. I resti, uno dopo l’altro: ${rests.join(", ")}, e poi di nuovo ${r}. Quando un resto si ripete, si ripetono anche le cifre: ` +
    `${f} = ${dec}…${ante ? (ante.length > 1 ? ` Le cifre ${ante} vengono prima del periodo (antiperiodo).` : ` La cifra ${ante} viene prima del periodo (antiperiodo).`) : ""} ${p.length === 1 ? "La cifra che si ripete è" : "Le cifre che si ripetono sono"} <b>${p}</b>.` +
    (p[0] === "0" ? " Lo 0 fa parte del periodo: non è antiperiodo." : "")),
  // m7.dec.unidades
  met_fam: [
    { u: ["km", "hm", "dam", "m", "dm", "cm", "mm"], lo: 0, hi: 6 },
    { u: ["kg", "hg", "dag", "g", "dg", "cg", "mg"], lo: 0, hi: 6 },
    { u: ["kL", "hL", "daL", "L", "dL", "cL", "mL"], lo: 1, hi: 6 },
  ],
  met_q: (v, a, b) => `Trasforma <b>${v} ${a}</b> in <b>${b}</b>. Se serve, scrivi il numero con la virgola.`,
  met_s: (v, a, b, path, steps, r) => { const n = Math.abs(steps), giu = steps > 0;
    return `Da ${a} a ${b} si ${giu ? "scende" : "sale"} di ${gradini(n)} (${(giu ? path : path.slice().reverse()).join(" → ")}): ` +
      `si ${giu ? "moltiplica" : "divide"} per ${10 ** n} e la virgola si sposta di ${posti(n)} a ${giu ? "destra" : "sinistra"} (se mancano delle cifre, si aggiungono zeri). ${v} ${a} = <b>${r} ${b}</b>.`; },
  met_suma_q: (a, ua, b, ub, u) => `Somma ${a} ${ua} + ${b} ${ub}. Scrivi il risultato in <b>${u}</b>.`,
  met_suma_s: (a, ua, b, ub, n, toSmall, aSmall, bBig, r) => `Prima porto le due misure alla stessa unità, ${toSmall ? ub : ua}. ` +
    (toSmall ? `${a} ${ua} = ${aSmall} ${ub} (si scende di ${gradini(n)}: la virgola si sposta a destra). Totale: ${aSmall} + ${b} = <b>${r} ${ub}</b>.`
      : `${b} ${ub} = ${bBig} ${ua} (si sale di ${gradini(n)}: la virgola si sposta a sinistra). Totale: ${a} + ${bBig} = <b>${r} ${ua}</b>.`),
  dc_hint_digits: "Scrivi solo le cifre. Esempio: 36",
  // m7.dec.suma, mult, div, pot10
  dc_sum_s: (e, r) => `Metto virgola sotto virgola (aggiungendo gli zeri che mancano) e calcolo: ${e} = <b>${r}</b>.`,
  dc_mul_s: (a, b, ia, ib, p, k, r) => `Moltiplico senza virgole: ${ia} · ${ib} = ${p}. I due fattori hanno in tutto ${cifre(k)}, quindi anche il risultato ne ha ${k}: <b>${r}</b>.`,
  dc_div_s: (a, b, m, a2, b2) => `Il divisore ha la virgola: per toglierla moltiplico i due termini per ${m}: ${a} · ${m} = ${a2} e ${b} · ${m} = ${b2}. Adesso divido ${a2} : ${b2}:`,
  dc_div_s1: "Il dividendo ha la virgola e il divisore no: divido come con i numeri naturali e metto la virgola nel quoziente quando abbasso la prima cifra decimale.",
  dc_div_s2: "Nessuno dei due ha la virgola, ma la divisione tra numeri naturali ha un resto: quando finiscono le cifre, metto la virgola nel quoziente e aggiungo uno zero al resto.",
  dc_ld_ent: (I, d, q, r) => `${divide(I, d, q, r)}.`,
  dc_ld_cero: (I, d) => `${I} è minore di ${d}: nel quoziente scrivo 0 (resto ${I}).`,
  dc_ld_paso: (primero, bajo, next, num, d, c, r) => `${primero ? "Metto la virgola nel quoziente e " + (bajo ? `abbasso ${il(next)} (la prima cifra decimale)` : "aggiungo uno zero al resto") : bajo ? `Abbasso ${il(next)}` : "Aggiungo uno zero al resto"}: ${divide(num, d, c, r)}.`,
  dc_ld_fin: q => `Il resto è 0: il quoziente è <b>${q}</b>.`,
  dc_p10_dir: ["destra", "sinistra"],
  dc_p10_s: (op, k, dir, r) => `${op === "mul" ? "Moltiplicare" : "Dividere"} per un 1 seguito da ${qty(k, "zero")} vuol dire spostare la virgola di ${posti(k)} a ${dir}: <b>${r}</b>.`,
  // m7.dec.redondeo, truncar, comparar
  dc_red_q: (x, pos) => `Arrotonda <b>${x}</b> ${pos}.`,
  dc_trunc_q: (x, pos) => `Tronca <b>${x}</b> ${pos} (taglia senza arrotondare).`,
  dc_pos: ["alle unità", "ai decimi", "ai centesimi", "ai millesimi"],
  dc_red_s: (look, up, r) => `La cifra seguente è ${look}: ${up ? "è 5 o più, quindi aggiungo 1 alla cifra precedente" : "è minore di 5, quindi lascio com’è la cifra precedente"}. Risultato: <b>${r}</b>.`,
  dc_trunc_s: r => `Troncare vuol dire tagliare le cifre che non servono, senza guardarle: <b>${r}</b>.`,
  dc_may_q: big => `Quale di questi numeri è il ${big ? "maggiore" : "minore"}?`,
  dc_may_s: (list, r) => `Scrivo tutti i numeri con le stesse cifre decimali e li confronto cifra per cifra: ${list.replace(/, /g, "; ")}. È <b>${r}</b>.`,
  // m7.dec.fracadec, decafrac, generatriz
  dc_f2d_q: f => `Scrivi <b>${f}</b> come numero decimale.`,
  dc_f2d_s: (n, d, r) => `Divido il numeratore per il denominatore: ${n} : ${d} = <b>${r}</b>.`,
  dc_d2f_q: x => `Scrivi <b>${x}</b> come frazione ridotta ai minimi termini.`,
  dc_d2f_s: (x, f0, r) => `Al denominatore metto un 1 seguito da tanti zeri quante sono le cifre decimali: ${x} = ${f0 === r ? `<b>${r}</b> (è già ridotta ai minimi termini)` : `${f0} = <b>${r}</b>`}.`,
  dc_gen_q: x => `Calcola la frazione generatrice di <b>${x}</b> e riducila ai minimi termini.`,
  dc_gen_den: (n9, n0, den) => n0 ? `tanti 9 quante sono le cifre del periodo (${n9}), seguiti da tanti 0 quante sono le cifre dell’antiperiodo (${n0}): ${den}` : `tanti 9 quante sono le cifre del periodo: ${den}`,
  dc_gen_s: (num, den, f0, r) => `Numeratore: il numero senza virgola meno la parte che non si ripete, ${num}. Denominatore: ${den}. Frazione: ${f0 === r ? `<b>${r}</b>` : `${f0} = <b>${r}</b>`}.`,
  // m7.dec.problema
  dc_prob: [
    { q: (n, p, u) => `Compri ${n} ${u} da ${p} € ${/^(?:penne|cartoline)$/.test(u) ? "l’una" : "l’uno"}. Quanti euro paghi?`, k: "mul",
      s: (n, p, r) => `Moltiplico: ${n} · ${p} = <b>${r}</b> €.` },
    { q: (a, b) => `Paghi una spesa di ${a} € con una banconota da ${b} €. Quanti euro ricevi di resto?`, k: "sub",
      s: (a, b, r) => `Sottraggo: ${b} − ${a} = <b>${r}</b> €.` },
    { q: (t, n) => `Un nastro di ${t} m viene tagliato in ${n} pezzi uguali. Quanti metri misura ogni pezzo?`, k: "div",
      s: (t, n, r) => `Divido: ${t} : ${n} = <b>${r}</b> m.` },
  ],
  dc_units: ["quaderni", "penne", "cartoline", "gelati"],
});
IT.wrap(S);
})();
