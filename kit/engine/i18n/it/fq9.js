/* WikiAula — testi e banche di gen/fq9.js (Fisica e Chimica, 1ª superiore), in italiano.
   Simboli come nelle lezioni: p minuscola (p₁V₁ = p₂V₂); strati (2; 8; 1); F_tot = risultante; F_p, F_N, F_a; k₀; R_eq;
   E_c, E_p; η; t_f; kWh a 0,30 €. Passaggi delle soluzioni in «noi».
   Niente IT.wrap(S): fin (gen/fq9.js) cerca i numeri nella soluzione prima di arrotondare; spazi unificatori,
   punto delle migliaia e % li mette S.post, in fondo al file. */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const { il, qty, v, cap } = IT;
const S = G.fq9 = G.fq9 || {};
const sg = n => (n < 0 ? "−" + -n : String(n));          // −3 con il segno meno tipografico
const par = n => (n < 0 ? `(${sg(n)})` : sg(n));          // fra parentesi se è negativo
const sub = f => f.replace(/(\d+)/g, "<sub>$1</sub>");
const gen = n => /^acqua/.test(n) ? "f" : "m";            // sostanze ed elementi: femminile solo l’acqua
const lo = n => il(n, { g: gen(n) }), dello = n => il(n, { g: gen(n), p: "di" }), nello = n => il(n, { g: gen(n), p: "in" });
const perc = (p, prep) => il(p + "%", { p: prep });       // il 5%, l’8%, dell’80%
const strati = d => String(d).replace(/, /g, "; ");       // 2, 8, 1 → 2; 8; 1
const fermo = x => /^Un(?:a |’)/.test(x) ? "a" : "o";     // appeso/a, fermo/a
const HALF = n => v(n, "tempo di dimezzamento", "tempi di dimezzamento");
const FT = "F<sub>tot</sub>", REQ = "R<sub>eq</sub>", TF = "t<sub>f</sub>", FA = "F<sub>a</sub>", FP = "F<sub>p</sub>", FN = "F<sub>N</sub>";
const EQ = ex => (ex ? "=" : "≈");
Object.assign(S, {
  mant: "Mantissa",
  expo: "Esponente",

  // ── Unità 1 ──
  un: {
    cosas: [["questa lunghezza", "m"], ["questa massa", "g"], ["questo tempo", "s"], ["questa distanza", "km"], ["questo volume", "L"], ["questa massa", "kg"]],
    q0: (what, val, u) => `Scrivi in notazione scientifica ${what}: ${val} ${u}.`,
    s0: (val, m, e, se, u) => `Spostiamo la virgola di ${qty(Math.abs(e), "posto|m|posti")} a ${e < 0 ? "destra" : "sinistra"}, fino a lasciare una sola cifra intera (${m}): l’esponente è ${e < 0 ? "negativo" : "positivo"}. ${val} ${u} = <b>${m} · 10${se} ${u}</b>.`,
    q1m: (a, sp, b, sq) => `Calcola in notazione scientifica: (${a} · 10${sp}) · (${b} · 10${sq}).`,
    s1m: (a, b, prod, p, q, ss, m, se, reaj) => `Numeri: ${a} · ${b} = ${prod}. Potenze: sommiamo gli esponenti, ${sg(p)} + ${par(q)} = ${sg(p + q)}. ${reaj ? `Otteniamo ${prod} · 10${ss}; ${prod} non va bene come mantissa, quindi scriviamo ${prod} = ${m} · 10 e aggiungiamo 1 all’esponente: <b>${m} · 10${se}</b>` : `Risultato: <b>${m} · 10${se}</b>`}.`,
    q1d: (a, sp, b, sq) => `Calcola in notazione scientifica: (${a} · 10${sp}) : (${b} · 10${sq}).`,
    s1d: (a, b, quo, p, q, ss, m, se, reaj) => `Numeri: ${a} : ${b} = ${quo}. Potenze: sottraiamo gli esponenti, ${sg(p)} − ${par(q)} = ${sg(p - q)}. ${reaj ? `Otteniamo ${quo} · 10${ss}; ${quo} è minore di 1, quindi spostiamo la virgola di un posto a destra e togliamo 1 all’esponente: <b>${m} · 10${se}</b>` : `Risultato: <b>${m} · 10${se}</b>`}.`,
    // [prefisso, esponente, unità, nome dell’unità, unità nella soluzione]
    pref: [["µ", -6, "m", "metri", "m"], ["n", -9, "m", "metri", "m"], ["k", 3, "m", "metri", "m"], ["M", 6, "W", "watt", "W"], ["G", 9, "B", "byte", "byte"], ["m", -3, "g", "grammi", "g"],
      ["µ", -6, "s", "secondi", "s"], ["G", 9, "W", "watt", "W"], ["n", -9, "s", "secondi", "s"], ["µ", -6, "g", "grammi", "g"]],
    q2: (tgt, val, pu, un) => `Esprimi ${val} ${pu} in ${un}, in notazione scientifica.`,
    s2: (pu, spe, val, u, un, vm, sve, hasVe, m, se) => { const w = u === "B" ? "byte" : u; return `1 ${pu} = 10${spe} ${w}, quindi ${val} ${pu} = ${hasVe ? `${val} · 10${spe} ${w} = ${vm} · 10${sve} · 10${spe} ${w} = <b>${m} · 10${se} ${w}</b> (gli esponenti si sommano)` : `<b>${m} · 10${se} ${w}</b>`}.`; },
    q3: [x => `Un’auto viaggia a ${x} km/h. Qual è la sua velocità in metri al secondo?`, x => `Un animale corre a ${x} m/s. Qual è la sua velocità in km/h?`,
      (mat, d) => `La densità ${dello(mat)} è ${d} g/cm³. Quanto vale in kg/m³?`, (mat, d) => `La densità ${dello(mat)} è ${d} kg/m³. Quanto vale in g/cm³?`],
    s3: [(x, m, r) => `${x} km/h · (1000 m / 1 km) · (1 h / 3600 s) = ${m} / 3600 = <b>${r} m/s</b> (oppure, con la scorciatoia, ${x} : 3,6).`,
      (x, s, r) => `${x} m/s · (1 km / 1000 m) · (3600 s / 1 h) = ${s} / 1000 = <b>${r} km/h</b> (oppure ${x} · 3,6).`,
      (d, r) => `${d} g/cm³ · (1 kg / 1000 g) · (10⁶ cm³ / 1 m³) = ${d} · 1000 = <b>${r} kg/m³</b>.`,
      (D, r) => `${D} kg/m³ · (1000 g / 1 kg) · (1 m³ / 10⁶ cm³) = ${D} / 1000 = <b>${r} g/cm³</b>.`],
    dens: [["olio", 0.92], ["alluminio", 2.7], ["ferro", 7.9], ["acqua di mare", 1.03], ["alcol", 0.79], ["oro", 19.3], ["piombo", 11.3], ["rame", 8.96], ["ghiaccio", 0.917]],
  },
  er_q: (xs) => `Cinque misure di un tempo: ${xs.join(" s; ")} s. Calcola il valore medio (s), arrotondato ai centesimi come i dati, e l’errore relativo (%) della prima misura, con una cifra decimale.`,
  er_f: ["Media (s)", "Errore relativo (%)"],
  er_s: (xs, sum, m, m2, rounded, ea, er, erExacto) => `Media: (${xs.join(" + ")}) / 5 = ${sum} / 5 = ${rounded ? `${m} ≈ <b>${m2} s</b> (arrotondata ai centesimi, come i dati)` : `<b>${m2} s</b>`}. E<sub>a</sub> = |${xs[0]} − ${m2}| = ${ea} s. E<sub>r</sub> = ${ea} / ${m2} · 100% ${EQ(erExacto)} <b>${er}%</b>`,
  ci_q: x => `Quante cifre significative ha ${x}?`,
  ci_s: (marked, sig, n, lead, mid, trail) => {
    const notes = [];
    if (lead) notes.push(lead === 1 ? "lo zero a sinistra non conta" : `i ${lead} zeri a sinistra non contano`);
    if (mid) notes.push(mid === 1 ? "lo zero in mezzo conta" : "gli zeri in mezzo contano");
    if (trail) notes.push(trail === 1 ? "lo zero finale, dopo la virgola, conta" : "gli zeri finali, dopo la virgola, contano");
    return `${marked} → ${v(n, "conta", "contano")} ${sig.join(", ")}: <b>${n}</b> ${v(n, "cifra significativa", "cifre significative")}${notes.length ? ` (${notes.join("; ")})` : ""}.`;
  },
  prop: {
    ctx: [{ q: (y1, x1, y2, x2, x3) => `Una molla si allunga di ${y1} cm con ${x1} g e di ${y2} cm con ${x2} g (i punti stanno su una retta che passa per l’origine). Calcola la pendenza (cm/g) e l’allungamento con ${x3} g.`,
      f: ["Pendenza (cm/g)", "Allungamento (cm)"], ux: "g", uy: "cm", what: "Δl", s: [0.02, 0.04, 0.05, 0.1], x1: [20, 40, 50, 60] },
    { q: (y1, x1, y2, x2, x3) => `Un rubinetto riempie una vasca: il volume di acqua è di ${y1} L dopo ${x1} min e di ${y2} L dopo ${x2} min (i punti stanno su una retta che passa per l’origine). Calcola la pendenza (L/min) e il volume dopo ${x3} min.`,
      f: ["Pendenza (L/min)", "Volume (L)"], ux: "min", uy: "L", what: "V", s: [0.5, 2, 4, 5], x1: [2, 4, 5, 6] }],
    sp: (y2, y1, x2, x1, dy, dx, s, x3, y3, ux, uy, what) => `Pendenza = (${y2} − ${y1}) / (${x2} − ${x1}) = ${dy} / ${dx} = <b>${s} ${uy}/${ux}</b>. Per ${x3} ${ux}: ${what} = ${s} · ${x3} = <b>${y3} ${uy}</b> (è un’interpolazione: il punto sta tra i dati).`,
    qi: (a, b, x) => `Hai misurato l’allungamento di una molla appendendo masse da ${a} g a ${b} g. Calcolare con la retta l’allungamento per ${x} g è interpolare o estrapolare?`,
    oi: ["Interpolare", "Estrapolare"],
    si: (x, a, b, inside) => inside ? `Il valore ${x} g è dentro l’intervallo misurato (da ${a} a ${b} g): è <b>interpolare</b>, abbastanza sicuro.` : `Il valore ${x} g è fuori dall’intervallo misurato (da ${a} a ${b} g): è <b>estrapolare</b>, e bisogna fare attenzione (la molla potrebbe deformarsi).`,
    opts: ["Direttamente proporzionali", "Lineare, non proporzionale (retta che non passa per l’origine)", "Inversamente proporzionali"],
    q: tbl => `Che relazione c’è tra x e y?<br>${tbl}`,
    s: [(xv, ys, c) => `y / x è costante: ${xv.map((x, i) => `${ys[i]} / ${x}`).join(" = ")} = ${c}: x e y sono <b>direttamente proporzionali</b>.`,
      (xv, ys, c, cs) => `y aumenta sempre della stessa quantità (${cs} ogni volta), ma y / x non è costante (${ys[0]} / ${xv[0]} e ${ys[1]} / ${xv[1]} non danno lo stesso risultato): la relazione è <b>lineare, ma non proporzionale</b> (retta che non passa per l’origine).`,
      (xv, ys, c, cs, k) => `x · y è costante: ${xv.map((x, i) => `${x} · ${ys[i]}`).join(" = ")} = ${k}: x e y sono <b>inversamente proporzionali</b>.`],
  },

  // ── Unità 2 ──
  ga_q: [(P1, V1, P2, u) => `Un gas occupa ${V1} L a ${P1} ${u}. Quale volume (L) occuperà a ${P2} ${u}, se la temperatura non cambia?`,
    (V1, t1, t2) => `Un gas occupa ${V1} L a ${t1} °C. Quale volume (L) occuperà a ${t2} °C, a pressione costante?`,
    (P1, t1, t2) => `Un recipiente rigido contiene un gas a ${P1} atm e ${t1} °C. Quale pressione (atm) avrà a ${t2} °C?`,
    (P1, V1, T1, P2, T2) => `Un gas occupa ${V1} L a ${P1} atm e ${T1} K. Quale volume (L) occuperà a ${P2} atm e ${T2} K?`],
  ga_s: [(P1, V1, P2, r, u) => `${u !== "atm" ? `Le due pressioni sono in ${u}: non serve convertirle in atm. ` : ""}Legge di Boyle: V₂ = p₁V₁ / p₂ = ${P1} · ${V1} / ${P2} = <b>${r} L</b>`, (V1, T1, T2, r) => `Legge di Charles (temperature in kelvin): V₂ = V₁ · T₂ / T₁ = ${V1} · ${T2} / ${T1} = <b>${r} L</b>`,
    (P1, T1, T2, r) => `Legge di Gay-Lussac (temperature in kelvin): p₂ = p₁ · T₂ / T₁ = ${P1} · ${T2} / ${T1} = <b>${r} atm</b>`, (P1, V1, T1, P2, T2, r) => `Sostituiamo i dati in p₁V₁ / T₁ = p₂V₂ / T₂: ${P1} · ${V1} / ${T1} = ${P2} · V₂ / ${T2}. Ricaviamo V₂ (moltiplichiamo i due membri per ${T2}${P2 === 1 ? "" : ` e li dividiamo per ${P2}`}): V₂ = ${P1} · ${V1} · ${T2} / (${T1} · ${P2}) = <b>${r} L</b>`],
  di_q: [(c, V) => `Quale massa di soluto (g) serve per preparare ${V} mL di una soluzione da ${c} g/L?`,
    (c1, V1, V2) => `Diluisci ${V1} mL di una soluzione da ${c1} g/L fino a ${V2} mL. Qual è la nuova concentrazione (g/L)?`,
    (c1, c2, V2) => `Quale volume (mL) di una soluzione da ${c1} g/L serve per preparare ${V2} mL di una soluzione da ${c2} g/L?`,
    (g, L) => `Un’acqua contiene ${g} g di nitrati in ${L} L. Qual è la concentrazione di nitrati, in ppm (mg/L)?`,
    (ms, md, so) => `Sciogli ${ms} g di ${so} in ${md} g di acqua. Qual è la percentuale in massa di ${so}?`],
  di_s: [(c, V, L, r) => `Convertiamo il volume in litri: ${V} mL = ${L} L. m = c · V = ${c} · ${L} = <b>${r} g</b>`, (c1, V1, V2, r) => `c₂ = c₁V₁ / V₂ = ${c1} · ${V1} / ${V2} = <b>${r} g/L</b> (i due volumi sono in mL: le unità si semplificano)`, (c2, V2, c1, r) => `V₁ = c₂V₂ / c₁ = ${c2} · ${V2} / ${c1} = <b>${r} mL</b>`,
    (g, mg, L, r) => `Convertiamo in milligrammi: ${g} g = ${mg} mg. ${mg} mg / ${L} L = <b>${r} ppm</b>`,
    (ms, md, tot, r) => `Massa della soluzione = soluto + solvente = ${ms} + ${md} = ${tot} g. % = ${ms} / ${tot} · 100% = <b>${r}%</b>`],
  solutos: ["glucosio", "zucchero", "acido citrico"],

  // ── Unità 3 ──
  za_q: (iso) => `Indica quanti protoni, neutroni ed elettroni ha ${iso}.`,
  za_f: ["Protoni", "Neutroni", "Elettroni"],
  za_s: (Z, A, N, e, ch) => `Protoni = Z = <b>${Z}</b>; neutroni: N = A − Z = ${A} − ${Z} = <b>${N}</b>; elettroni: ${ch === 0 ? `l’atomo è neutro, quindi tanti quanti i protoni, <b>${e}</b>` : ch > 0 ? `ha perso ${qty(ch, "elettrone")}, ${Z} − ${ch} = <b>${e}</b>` : `ha acquistato ${qty(-ch, "elettrone")}, ${Z} + ${-ch} = <b>${e}</b>`}.`,
  sv_q: [(m0, T, t) => `Un isotopo ha un tempo di dimezzamento di ${qty(T, "giorno")}. All’inizio ce ne sono ${m0} mg: quanti mg restano dopo ${qty(t, "giorno")}?`, (T, k) => `Un isotopo ha un tempo di dimezzamento di ${qty(T, "anno")}. Dopo quanti anni resta 1/${2 ** k} del campione?`],
  sv_s: [(t, T, n, chain, m0, r) => `${t} : ${T} = ${n} ${HALF(n)}. Dopo ogni tempo di dimezzamento resta la metà: ${chain.join(" → ")} mg. ${v(r, "Resta", "Restano")} <b>${r} mg</b>${n > 1 ? ` (oppure, con un solo calcolo, ${m0} / 2<sup>${n}</sup> = ${r})` : ""}.`,
    (k, T, r) => `Dopo ogni tempo di dimezzamento resta la metà: ${["1", "1/2", "1/4", "1/8", "1/16"].slice(0, k + 1).join(" → ")}. Per arrivare a 1/${2 ** k} ${v(k, "serve", "servono")} ${k} ${HALF(k)}: ${k} · ${T} = <b>${r} anni</b>`],

  // ── Unità 4 ──
  // nomi degli elementi da Z = 1 a 20, in ordine (fq9.capas)
  els_n: ["idrogeno", "elio", "litio", "berillio", "boro", "carbonio", "azoto", "ossigeno", "fluoro", "neon", "sodio", "magnesio", "alluminio", "silicio", "fosforo", "zolfo", "cloro", "argon", "potassio", "calcio"],
  ca_q: (n, Z) => `Quanti elettroni ha ${lo(n)} (Z = ${Z}) nel suo ultimo strato?`,
  ca_s: (dist, r) => `Distribuzione: (${strati(dist)}). Nell’ultimo strato ${v(r, "c’è", "ci sono")} <b>${r}</b> ${v(r, "elettrone", "elettroni")}.`,
  ca_gp_q: (n, Z) => `${cap(lo(n))} ha Z = ${Z}. In quale gruppo e in quale periodo della tavola periodica si trova?`,
  ca_gp_f: ["Gruppo", "Periodo"],
  ca_gp_s: (dist, nc, val, g, he) => `Distribuzione: (${strati(dist)}). ${qty(nc, "strato")} → <b>periodo ${nc}</b>. ${he ? "Il suo unico strato è completo con 2 elettroni: è un gas nobile, del <b>gruppo 18</b>." : `${qty(val, "elettrone")} nell’ultimo strato → <b>gruppo ${g}</b>${g >= 13 ? ` (tra i gruppi da 13 a 18, quello che finisce per ${val})` : ""}.`}`,
  ca_io_q: (n, Z) => `Quale ione tende a formare ${lo(n)} (Z = ${Z})?`,
  ca_io_s: (dist, val, c, io) => c > 0 ? `(${strati(dist)}): ha ${qty(val, "elettrone")} nell’ultimo strato e ${v(val, "perderlo", "perderli")} gli costa meno che acquistarne altri → ne perde ${c} → <b>${io}</b>.`
    : `(${strati(dist)}): ha ${qty(val, "elettrone")} nell’ultimo strato; per arrivare a 8 ${v(-c, "ne manca", "ne mancano")} ${-c} → ne acquista ${-c} → <b>${io}</b>.`,
  mm_q: (f, ionic) => `Calcola la ${ionic ? "massa formula del composto ionico" : "massa molecolare di"} ${f} (H = 1, C = 12, N = 14, O = 16, Na = 23, Mg = 24, Al = 27, S = 32, Cl = 35,5, K = 39, Ca = 40, Fe = 56, Cu = 63,5).`,
  mm_s: (sum, r) => `${sum} = <b>${r} u</b>`,
  ce_q: (f, el) => `Qual è la percentuale in massa di ${el} in ${f}? (H = 1, C = 12, N = 14, O = 16, Na = 23, S = 32, Cl = 35,5, Ca = 40, Fe = 56)`,
  ce_names: { H: "idrogeno", C: "carbonio", N: "azoto", O: "ossigeno", Na: "sodio", S: "zolfo", Cl: "cloro", Ca: "calcio", Fe: "ferro" },
  // ionic: composto ionico, senza molecole → massa formula
  ce_s: (msum, M, el, pe, part, r, multi, ionic) => `${ionic ? "Massa formula" : "Massa molecolare"}: M = ${msum} = ${M} u. ${cap(lo(el))} contribuisce con ${multi ? `${pe} = ` : ""}${part} u: % = ${part} / ${M} · 100% = <b>${r}%</b>`,
  fo_q: [n => `Qual è la formula di questo composto: ${n}?`, f => `Come si chiama ${f}?`],
  fo_s: (f, n, how) => `${f} = <b>${n}</b>. ${how}`,
  // [formula, nome, ragionamento, formule sbagliate, nomi sbagliati] (stessi elementi; nessun nome sbagliato è un nome ammesso:
  // non ci sono «triossido di diferro», «dicloruro di rame», «diossido di piombo», «idruro di calcio»…)
  NOMS: [
    ["CaO", "ossido di calcio", "Ca (+2) e O (−2): si incrociano, Ca₂O₂, e si semplifica: CaO. Il calcio ha un solo numero di ossidazione: niente numero romano.", ["Ca2O2", "CaO2", "OCa"], ["diossido di calcio", "ossido di calcio(II)", "calciuro di ossigeno"]],
    ["CO2", "diossido di carbonio", "Un C e due O, due non metalli: con i prefissi, diossido di carbonio.", ["CO", "C2O", "O2C"], ["monossido di carbonio", "dicarburo di ossigeno", "ossido di dicarbonio"]],
    ["CO", "monossido di carbonio", "Un C e un O: si usa mono- per distinguerlo da CO₂.", ["CO2", "C2O", "OC"], ["diossido di carbonio", "carburo di ossigeno", "ossido di dicarbonio"]],
    ["Fe2O3", "ossido di ferro(III)", "Fe (+3) e O (−2): si incrociano, Fe₂O₃. Controllo: 2 · (+3) + 3 · (−2) = 0. Il ferro ha due numeri di ossidazione: si scrive il numero romano.", ["FeO", "Fe3O2", "FeO3"], ["ossido di ferro(II)", "triossido di ferro", "ossido di triferro"]],
    ["FeO", "ossido di ferro(II)", "Fe (+2) e O (−2): si incrociano, Fe₂O₂, e si semplifica: FeO. Il ferro ha due numeri di ossidazione: si scrive il numero romano.", ["Fe2O3", "Fe2O2", "OFe"], ["ossido di ferro(III)", "diossido di ferro", "ossido di diferro"]],
    ["SO3", "triossido di zolfo", "Un S e tre O, due non metalli: con i prefissi, triossido di zolfo.", ["SO2", "S3O", "O3S"], ["diossido di zolfo", "solfuro di triossigeno", "ossido di trizolfo"]],
    ["Al2O3", "ossido di alluminio", "Al (+3) e O (−2): si incrociano, Al₂O₃. Controllo: 2 · (+3) + 3 · (−2) = 0. L’alluminio ha un solo numero di ossidazione: niente numero romano.", ["AlO", "Al3O2", "AlO3"], ["ossido di alluminio(III)", "triossido di alluminio", "ossido di trialluminio"]],
    ["Na2O", "ossido di sodio", "Na (+1) e O (−2): si incrociano, Na₂O. Controllo: 2 · (+1) + (−2) = 0.", ["NaO", "NaO2", "ONa2"], ["diossido di sodio", "ossido di sodio(II)", "sodiuro di ossigeno"]],
    ["N2O5", "pentaossido di diazoto", "Due N e cinque O, due non metalli: con i prefissi, pentaossido di diazoto.", ["N5O2", "NO5", "N2O3"], ["dinitruro di pentaossigeno", "pentaossido di azoto", "triossido di diazoto"]],
    ["NaH", "idruro di sodio", "Con un metallo, l’idrogeno ha numero di ossidazione −1 e va a destra: Na (+1) e H (−1), NaH.", ["HNa", "NaH2", "Na2H"], ["sodiuro di idrogeno", "diidruro di sodio", "idruro di disodio"]],
    ["CaH2", "diidruro di calcio", "Ca (+2) e H (−1): si incrociano, CaH₂. Con i prefissi, diidruro di calcio (si dice anche idruro di calcio).", ["CaH", "H2Ca", "Ca2H"], ["idruro di dicalcio", "calciuro di diidrogeno", "triidruro di calcio"]],
    ["NH3", "ammoniaca", "È un nome comune ammesso dalla IUPAC: un N e tre H.", ["NH4", "N3H", "NH2"], ["metano", "acqua", "nitruro di diidrogeno"]],
    ["CH4", "metano", "È un nome ammesso dalla IUPAC: un C e quattro H.", ["CH2", "C4H", "CH3"], ["ammoniaca", "acqua", "carburo di diidrogeno"]],
    ["HCl", "cloruro di idrogeno", "Con gli alogeni, l’idrogeno ha numero di ossidazione +1 e va a sinistra: H (+1) e Cl (−1), HCl.", ["ClH", "HCl2", "H2Cl"], ["idruro di cloro", "dicloruro di idrogeno", "cloruro di diidrogeno"]],
    ["NaCl", "cloruro di sodio", "Na (+1) e Cl (−1): uno ione di ciascun tipo, NaCl. Il sodio ha un solo numero di ossidazione: niente numero romano.", ["NaCl2", "Na2Cl", "ClNa"], ["cloruro di sodio(I)", "sodiuro di cloro", "dicloruro di sodio"]],
    ["KBr", "bromuro di potassio", "K (+1) e Br (−1): uno ione di ciascun tipo, KBr. Il non metallo va a destra e il suo nome finisce in -uro.", ["KBr2", "K2Br", "BrK"], ["potassiuro di bromo", "bromuro di potassio(I)", "dibromuro di potassio"]],
    ["CaF2", "fluoruro di calcio", "Ca (+2) e F (−1): si incrociano, CaF₂. Controllo: (+2) + 2 · (−1) = 0.", ["CaF", "Ca2F", "F2Ca"], ["fluoruro di calcio(II)", "calciuro di fluoro", "fluoruro di dicalcio"]],
    ["FeS", "solfuro di ferro(II)", "Fe (+2) e S (−2): si incrociano, Fe₂S₂, e si semplifica: FeS.", ["Fe2S2", "Fe2S3", "SFe"], ["solfuro di ferro(III)", "disolfuro di ferro", "solfuro di diferro"]],
    ["CuCl2", "cloruro di rame(II)", "Due Cl con −1 danno −2: il rame ha +2. Il rame ha due numeri di ossidazione: cloruro di rame(II).", ["CuCl", "Cu2Cl", "Cl2Cu"], ["cloruro di rame(I)", "cloruro di rame", "cloruro di dirame"]],
    ["MgCl2", "cloruro di magnesio", "Mg (+2) e Cl (−1): si incrociano, MgCl₂. Controllo: (+2) + 2 · (−1) = 0.", ["MgCl", "Mg2Cl", "Cl2Mg"], ["cloruro di magnesio(II)", "magnesiuro di cloro", "cloruro di dimagnesio"]],
    ["Al2S3", "solfuro di alluminio", "Al (+3) e S (−2): si incrociano, Al₂S₃. Controllo: 2 · (+3) + 3 · (−2) = 0.", ["AlS", "Al3S2", "S3Al2"], ["solfuro di alluminio(III)", "trisolfuro di alluminio", "alluminiuro di zolfo"]],
    ["K2S", "solfuro di potassio", "K (+1) e S (−2): si incrociano, K₂S. Controllo: 2 · (+1) + (−2) = 0.", ["KS", "KS2", "SK2"], ["solfuro di potassio(I)", "disolfuro di potassio", "potassiuro di zolfo"]],
    ["PCl3", "tricloruro di fosforo", "Un P e tre Cl, due non metalli: con i prefissi. Il cloro, che ha il carattere non metallico più marcato, va a destra: tricloruro di fosforo.", ["PCl", "P3Cl", "Cl3P"], ["fosfuro di tricloro", "cloruro di fosforo", "trifosfuro di cloro"]],
    ["CCl4", "tetracloruro di carbonio", "Un C e quattro Cl, due non metalli: con i prefissi, tetracloruro di carbonio.", ["CCl", "C4Cl", "Cl4C"], ["carburo di tetracloro", "cloruro di carbonio", "tetracarburo di cloro"]],
    ["PbO2", "ossido di piombo(IV)", "Due O con −2 danno −4: il piombo ha +4. Il piombo ha due numeri di ossidazione: ossido di piombo(IV).", ["PbO", "Pb2O", "O2Pb"], ["ossido di piombo(II)", "ossido di piombo", "piomburo di ossigeno"]],
  ],

  // ── Unità 5 ──
  aj_q: (eq, name) => `Bilancia l’equazione con i coefficienti interi più piccoli possibili (scrivi 1 dove non serve nessun coefficiente): ${eq}${name ? ` (${name})` : ""}`,
  aj_s: (steps, eq, check) => `${steps} Equazione bilanciata: <b>${eq}</b>. Controllo: ${check}.`,
  // [reagenti, prodotti, coefficienti, come si bilancia (ordine della lezione), nome]
  EQS: [
    [["H2", "O2"], ["H2O"], [2, 1, 2], "O: 2 a sinistra e 1 a destra → 2 H₂O. H: ora a destra sono 4 → 2 H₂.", ""],
    [["N2", "H2"], ["NH3"], [1, 3, 2], "N: 2 a sinistra → 2 NH₃. H: 6 a destra → 3 H₂.", "sintesi dell’ammoniaca"],
    [["CH4", "O2"], ["CO2", "H2O"], [1, 2, 1, 2], "C: 1 = 1. H: 4 a sinistra → 2 H₂O. O: a destra, 2 + 2 = 4 → 2 O₂.", "combustione del metano"],
    [["Fe", "O2"], ["Fe2O3"], [4, 3, 2], "O: 2 a sinistra e 3 a destra; minimo comune multiplo, 6 → 3 O₂ e 2 Fe₂O₃. Fe: 4 a destra → 4 Fe.", "ossidazione del ferro"],
    [["Mg", "O2"], ["MgO"], [2, 1, 2], "O: 2 a sinistra → 2 MgO. Mg: 2 a destra → 2 Mg.", ""],
    [["C3H8", "O2"], ["CO2", "H2O"], [1, 5, 3, 4], "C: 3 → 3 CO₂. H: 8 → 4 H₂O. O: a destra, 3 · 2 + 4 = 10 → 5 O₂.", "combustione del propano"],
    [["Zn", "HCl"], ["ZnCl2", "H2"], [1, 2, 1, 1], "Cl: 2 a destra → 2 HCl. H: 2 = 2. Zn: 1 = 1.", ""],
    [["Na", "Cl2"], ["NaCl"], [2, 1, 2], "Cl: 2 a sinistra → 2 NaCl. Na: 2 a destra → 2 Na.", ""],
    [["Al", "O2"], ["Al2O3"], [4, 3, 2], "O: 2 e 3; minimo comune multiplo, 6 → 3 O₂ e 2 Al₂O₃. Al: 4 a destra → 4 Al.", ""],
    [["H2O2"], ["H2O", "O2"], [2, 2, 1], "O: 2 a sinistra e 3 a destra. Con 2 H₂O₂ ci sono 4 O e 4 H: 2 H₂O (2 O e 4 H) e 1 O₂ (2 O).", "decomposizione dell’acqua ossigenata"],
    [["C", "O2"], ["CO"], [2, 1, 2], "O: 2 a sinistra → 2 CO. C: 2 a destra → 2 C.", ""],
    [["CaCO3"], ["CaO", "CO2"], [1, 1, 1], "Ca: 1 = 1; C: 1 = 1; O: 3 = 1 + 2. È già bilanciata: tutti i coefficienti sono 1.", "decomposizione del calcare"],
    [["C2H6O", "O2"], ["CO2", "H2O"], [1, 3, 2, 3], "C: 2 → 2 CO₂. H: 6 → 3 H₂O. O: a destra, 2 · 2 + 3 = 7; l’etanolo ne ha già 1, ne mancano 6 → 3 O₂.", "combustione dell’etanolo"],
    [["C4H10", "O2"], ["CO2", "H2O"], [2, 13, 8, 10], "C: 4 → 4 CO₂. H: 10 → 5 H₂O. O: a destra, 4 · 2 + 5 = 13 → 13/2 O₂. Per eliminare la frazione moltiplichiamo tutto per 2: 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O.", "combustione del butano"],
    [["Mg", "HCl"], ["MgCl2", "H2"], [1, 2, 1, 1], "Cl: 2 a destra → 2 HCl. H: 2 = 2. Mg: 1 = 1.", ""],
    [["Na", "H2O"], ["NaOH", "H2"], [2, 2, 2, 1], "H: 2 a sinistra e 1 + 2 = 3 a destra. Con 2 H₂O ci sono 4 H: 2 NaOH (2 H) e 1 H₂ (2 H). Na: 2 → 2 Na. O: 2 = 2.", ""],
    [["KClO3"], ["KCl", "O2"], [2, 2, 3], "O: 3 a sinistra e 2 a destra; minimo comune multiplo, 6 → 2 KClO₃ e 3 O₂. K e Cl: 2 → 2 KCl.", ""],
    [["CuO", "H2"], ["Cu", "H2O"], [1, 1, 1, 1], "Cu: 1 = 1; O: 1 = 1; H: 2 = 2. È già bilanciata.", ""],
    [["Ca", "O2"], ["CaO"], [2, 1, 2], "O: 2 a sinistra → 2 CaO. Ca: 2 a destra → 2 Ca.", ""],
    [["SO2", "O2"], ["SO3"], [2, 1, 2], "S: 1 = 1. O: 4 a sinistra e 3 a destra. Con 2 SO₂ e 2 SO₃: S, 2 = 2; O, 4 + 2 = 6 → 1 O₂.", "piogge acide"],
  ],
  // [elemento A, elemento B, composto] delle 6 coppie di fq9.proust (1:8, 7:4, 3:2, 3:8, 23:35,5, 2:1; le proporzioni sono nel codice)
  pr_n: [["idrogeno", "ossigeno", "acqua"], ["ferro", "zolfo", "solfuro di ferro"], ["magnesio", "ossigeno", "ossido di magnesio"], ["carbonio", "ossigeno", "diossido di carbonio"], ["sodio", "cloro", "cloruro di sodio"], ["rame", "zolfo", "solfuro di rame(II)"]],
  pr_q: [(a, b, A, B, m, C) => `${rap(a, b, A, B, C)} Quanti grammi di ${B} reagiscono con ${m} g di ${A}?`,
    (a, b, A, B, m, C) => `${rap(a, b, A, B, C)} Quanti grammi di ${C} si formano con ${m} g di ${A}?`,
    (mA, A, mB, B, C, a, b) => `Mescoli ${mA} g di ${A} con ${mB} g di ${B}. ${rap(a, b, A, B, C)} Avanza qualcosa?`],
  pr_s: [(m, a, b, r, A, B) => `Proporzione: ${a} g di ${A} → ${b} g di ${B}; ${m} g di ${A} → x. x = ${m} · ${b} / ${a} = <b>${r} g</b> di ${B}.`,
    (m, a, b, x, r, A, B) => `Proporzione: ${a} g di ${A} → ${b} g di ${B}; ${m} g di ${A} → x. x = ${m} · ${b} / ${a} = ${x} g di ${B}. Composto (conservazione della massa): ${m} + ${x} = <b>${r} g</b>`,
    (a, b, A, B, mA, mB, need, useA, sA, sB, Asobra) => `Proporzione: ${a} g di ${A} → ${b} g di ${B}; ${mA} g di ${A} → x. x = ${mA} · ${b} / ${a} = ${need} g di ${B}. ` + (Asobra
      ? `Ce ne sono solo ${mB} g: si consuma tutto ${lo(B)}, che reagisce con ${mB} · ${a} / ${b} = ${useA} g di ${A}. ${v(sA, "Avanza", "Avanzano")} ${mA} − ${useA} = <b>${sA} g di ${A}</b>.`
      : `Ce ne sono ${mB} g: ${v(sB, "avanza", "avanzano")} ${mB} − ${need} = <b>${sB} g di ${B}</b>, e ${lo(A)} si consuma del tutto.`)],
  pr_sobra: (x, el) => `${v(x, "Avanza", "Avanzano")} ${x} g di ${el}`,
  pr_nada: "Non avanza niente",
  ph_q: (acid, pa, pb) => `Quante volte più ${acid ? "acida" : "basica"} è una soluzione a pH ${pa} rispetto a una a pH ${pb}?`,
  ph_s: (acid, pa, pb, d, f) => `Differenza: ${acid ? `${pb} − ${pa}` : `${pa} − ${pb}`} = ${d} unità di pH. Ogni unità è un fattore 10${d > 1 ? `: ${Array(d).fill(10).join(" · ")} = ` : ": "}<b>${f}</b> volte.`,
  // [acido, anione, nome dell’anione] e [base, metallo, carica, nome del metallo]
  ACIDOS: [["HCl", "Cl", "cloruro"], ["HBr", "Br", "bromuro"], ["HNO3", "NO3", "nitrato"]],
  BASES: [["NaOH", "Na", 1, "sodio"], ["KOH", "K", 1, "potassio"], ["LiOH", "Li", 1, "litio"], ["Mg(OH)2", "Mg", 2, "magnesio"], ["Ca(OH)2", "Ca", 2, "calcio"]],
  neu_q: (ha, mo, c) => `Completa la neutralizzazione: ${c === 1 ? "" : "2 "}${ha} + ${mo} → … + ${c === 1 ? "" : "2 "}H<sub>2</sub>O. Quale sale si forma?`,
  neu_s: (ha, mo, M, c, X, good, mn, xn) => `Lo ione H⁺ dell’acido e lo ione OH⁻ della base formano acqua. Restano gli ioni ${M}${c === 1 ? "⁺" : "²⁺"} e ${sub(X)}⁻, che formano il sale: <b>${good}</b> (${xn} di ${mn})${c === 2 ? `; lo ione ${M}²⁺ ha due cariche, quindi servono due ioni ${sub(X)}⁻` : ""}.`,
  em: {
    comb: ["benzina", "gasolio"],
    gases: ["metano", "butano"],
    q0: (L100, comb, km, f, truck) => `${truck ? "Un camion" : "Un’auto"} consuma ${L100} L di ${comb} ogni 100 km e ogni litro produce ${f} kg di CO₂. Quanti kg di CO₂ emette in ${km} km?`,
    s0: (km, L100, L, f, r) => `Litri: ${km} · ${L100} / 100 = ${L} L. CO₂: ${L} · ${f} = <b>${r} kg</b>`,
    q1: kg => `Bruciando 12 g di carbonio si formano 44 g di CO₂. Quanti kg di CO₂ si formano bruciando ${kg} kg di carbone (supponi che sia carbonio puro)?`,
    s1: (kg, r) => `La proporzione è la stessa in grammi e in chilogrammi (la fissa l’equazione bilanciata). Proporzione: 12 kg di C → 44 kg di CO₂; ${kg} kg → x. x = ${kg} · 44 / 12 = <b>${r} kg</b> di CO₂.`,
    q2: (gas, kg, a, b) => `Secondo l’equazione bilanciata, quando bruciano ${a} g di ${gas} si formano ${b} g di CO₂. Quanti kg di CO₂ si formano bruciando ${kg} kg di ${gas}?`,
    s2: (a, b, kg, r) => `In chilogrammi la proporzione è la stessa: ${a} kg → ${b} kg; ${kg} kg → x. x = ${kg} · ${b} / ${a} = <b>${r} kg</b> di CO₂.`,
    q3: (y1, p1, y2, p2) => `Secondo la curva di Keeling, nel ${y1} nell’aria c’erano ${p1} ppm di CO₂ e nel ${y2} ce n’erano ${p2}. Di quale percentuale è aumentata la CO₂?`,
    s3: (p2, p1, d, r) => `Aumento: ${p2} − ${p1} = ${d} ppm. Percentuale: ${d} / ${p1} · 100% = <b>${r}%</b>`,
  },

  // ── Unità 6 ──
  mr_q: [(v0, a, t) => `${v0 === 0 ? "Un corpo parte da fermo e si muove" : `Un corpo va a ${v0} m/s e poi si muove`} con un’accelerazione di ${a} m/s² per ${t} s. Quale distanza (m) percorre in questo tempo?`,
    (v0, a) => `Un’auto va a ${v0} m/s e frena con un’accelerazione di −${a} m/s². Quale distanza (m) percorre prima di fermarsi?`,
    t => `Lasciamo cadere una pietra, che arriva al suolo dopo ${t} s. Da quale altezza (m) cade? (g = 9,8 m/s²)`,
    (v0, vf, t) => `Un treno passa da ${v0} m/s a ${vf} m/s in ${t} s. Qual è la sua accelerazione (m/s²)?`,
    (v0, a) => `Un’auto va a ${v0} m/s e frena con un’accelerazione di −${a} m/s². Quanto tempo (s) impiega a fermarsi?`,
    h => `Lasciamo cadere una pietra da ${h} m. Quanto tempo (s) impiega ad arrivare al suolo? (g = 9,8 m/s²)`,
    h => `Lasciamo cadere una pietra da ${h} m. Con quale velocità (m/s) arriva al suolo? (g = 9,8 m/s²)`,
    v0 => `Lanci una palla verso l’alto a ${v0} m/s. Quale altezza massima (m) raggiunge? (g = 9,8 m/s²)`],
  mr_s: [(v0, t, a, r) => `x = v₀t + ½at² = ${v0} · ${t} + ½ · ${a} · ${t}² = <b>${r} m</b>`, (v0, a, r, exact) => `Quando si ferma, v = 0: 0 = ${v0}² − 2 · ${a} · Δx, cioè ${2 * a} · Δx = ${v0 * v0}, e Δx = ${v0 * v0} / ${2 * a} ${EQ(exact)} <b>${r} m</b>`, (t, r) => `Parte da ferma; scegliamo come verso positivo quello verso il basso: h = ½ g t² = ½ · 9,8 · ${t}² = <b>${r} m</b>`, (vf, v0, t, r) => `a = (${vf} − ${v0}) / ${t} = <b>${r} m/s²</b>`,
    (v0, a, r, exact) => `Quando si ferma, v = 0: 0 = ${v0} − ${a} · t, quindi ${a} · t = ${v0} e t = ${v0} / ${a} ${EQ(exact)} <b>${r} s</b>`,
    (h, t2, r) => `Parte da ferma; scegliamo come verso positivo quello verso il basso: h = ½ · 9,8 · t², cioè ${h} = 4,9 · t². Dividiamo per 4,9: t² = ${h} / 4,9 ≈ ${t2}. Per togliere il quadrato facciamo la radice: t = √${t2} ≈ <b>${r} s</b>`,
    (h, n, vf) => `Parte da ferma; scegliamo come verso positivo quello verso il basso. Prima il tempo, con h = ½ g t²: ${h} = 4,9 · t², quindi t² = ${h} / 4,9 = ${n * n} e t = √${n * n} = ${n} s. Velocità: v = g · t = 9,8 · ${n} = <b>${vf} m/s</b>`,
    (v0, v02, r, exact) => `Scegliamo come verso positivo quello verso l’alto: a = −9,8 m/s². Nel punto più alto v = 0: 0 = ${v0}² − 2 · 9,8 · h, cioè 19,6 · h = ${v02}, e h = ${v02} / 19,6 ${EQ(exact)} <b>${r} m</b>`],
  fm_q: [(m, a) => `Quale forza risultante (N) serve per dare a un corpo di ${m} kg un’accelerazione di ${a} m/s²?`, (F, m) => `Su un corpo di ${m} kg agisce una forza risultante di ${F} N. Quale accelerazione (m/s²) acquista?`,
    (F, R, m) => `Spingi un carrello di ${m} kg con ${F} N e l’attrito è di ${R} N. Quale accelerazione (m/s²) ha?`],
  fm_s: [(m, a, r) => `F = m · a = ${m} · ${a} = <b>${r} N</b>`, (F, m, r) => `a = F / m = ${F} / ${m} = <b>${r} m/s²</b>`, (F, R, m, r) => `Risultante: ${FT} = F − ${FA} = ${F} − ${R} = ${F - R} N. a = ${FT} / m = ${F - R} / ${m} = <b>${r} m/s²</b>`],
  rs: {
    ctx0: [["Due persone spingono un’auto in panne nello stesso verso", true], ["Due cavalli tirano un carro nella stessa direzione e nello stesso verso", true], ["Un rimorchiatore e un motoscafo tirano una nave nella stessa direzione e nello stesso verso", true],
      ["In un tiro alla fune, una squadra tira verso destra e l’altra verso sinistra", false], ["Una barca avanza spinta dal motore, e il vento la spinge nel verso opposto", false], ["Spingi una cassa sul pavimento e l’attrito si oppone", false]],
    q0: (ctx, F1, F2) => `${ctx}, con ${F1} N e ${F2} N. Quanto vale la risultante ${FT} (N)?`,
    s0: (same, F1, F2, r) => same ? `Stessa direzione e stesso verso: le forze si sommano, ${FT} = ${F1} + ${F2} = <b>${r} N</b>.` : `Versi opposti: le forze si sottraggono, ${FT} = ${Math.max(F1, F2)} − ${Math.min(F1, F2)} = <b>${r} N</b>, nel verso della maggiore.`,
    ctx1: ["Due motoscafi tirano una nave, uno verso est e l’altro verso nord", "Due funi tirano un anello in direzioni perpendicolari", "Due cavi tirano un palo e formano un angolo retto"],
    q1: (ctx, F1, F2) => `${ctx}, con forze di ${F1} N e ${F2} N. Quanto vale la risultante ${FT} (N)?`,
    s1: (F1, F2, sum, c) => `Sono perpendicolari: teorema di Pitagora. ${FT} = √(${F1}² + ${F2}²) = √${sum} = <b>${c} N</b>`,
    ctx2: ["Un lampadario", "Un vaso di fiori", "Un sacco da boxe", "Un’altalena vuota"],
    q2: (obj, m) => `${obj} di ${m} kg è appes${fermo(obj)} al soffitto con un cavo ed è ferm${fermo(obj)}. Quale forza (N) esercita il cavo? (g = 9,8 N/kg)`,
    s2: (m, P) => `È in equilibrio: la tensione compensa il peso. T = ${FP} = m · g = ${m} · 9,8 = <b>${P} N</b>, verso l’alto.`,
    ctx3: ["Un libro", "Uno zaino", "Una scatola", "Un computer portatile"],
    q3: (obj, m) => `${obj} di ${m} kg è ferm${fermo(obj)} su un tavolo. Quanto vale la forza normale ${FN} (in newton)? (g = 9,8 N/kg)`,
    s3: (m, P) => `È in equilibrio: la risultante è zero, quindi la forza normale compensa il peso. ${FN} = ${FP} = m · g = ${m} · 9,8 = <b>${P} N</b>.`,
  },
  // [veicolo, velocità in km/h con m/s esatti, frenate in m/s²]
  de_veh: [["Un’auto", [36, 54, 72, 90, 108], [4, 5, 6, 7, 8]], ["Un’auto", [45, 72, 90, 108], [5, 6, 7]], ["Una moto", [36, 45, 54, 72], [5, 6, 7]], ["Una bicicletta", [18, 27], [3, 4]], ["Un monopattino elettrico", [18], [3]]],
  de_q: (veh, kmh, tr, a) => `${veh} va a ${kmh} km/h. Chi guida impiega ${tr} s a reagire e frena con una decelerazione di ${a} m/s². Qual è lo spazio di arresto (m)?`,
  de_s: (kmh, ms, tr, a, dr, df, r) => `Convertiamo in m/s: ${kmh} : 3,6 = ${ms} m/s. Spazio di reazione: ${ms} · ${tr} = ${dr} m. Spazio di frenata: ${ms}² / (2 · ${a}) = ${df} m. Spazio di arresto: ${dr} + ${df} = <b>${r} m</b>`,

  // ── Unità 7 ──
  gr_q: [(F, k) => `Due corpi si attraggono con una forza di ${F} N. Quale forza (N) ci sarà se la distanza viene moltiplicata per ${k}?`, (F, a, b) => `Due corpi si attraggono con una forza di ${F} N. Quale forza (N) ci sarà se una massa viene moltiplicata per ${a} e l’altra ${b === 1 ? "non cambia" : `per ${b}`}?`,
    (m, g) => `Quanto pesa (N) un astronauta di ${m} kg in un luogo dove g = ${g} m/s²?`],
  gr_s: [(F, k, r) => `F / ${k}² = ${F} / ${k * k} = <b>${r} N</b>`, (F, a, b, r) => `${F} · ${a}${b === 1 ? "" : ` · ${b}`} = <b>${r} N</b>`, (m, g, r) => `${FP} = m · g = ${m} · ${g} = <b>${r} N</b>`],
  co: {
    q: (q1, q2, d) => `Calcola il valore della forza (N) tra due cariche di ${q1} µC e ${q2} µC poste a ${d} di distanza. (k₀ = 9 · 10⁹ N·m²/C²)`,
    qc: (q1, q2, d) => `Due cariche di ${q1} µC e ${q2} µC sono a ${d} di distanza. Quale forza agisce tra di loro? (k₀ = 9 · 10⁹ N·m²/C²)`,
    rep: "si respingono", atr: "si attraggono",
    s: (q1, q2, a1, a2, cm, dm, r, p, pn, d2, exact, same) => `${cm !== null ? `Convertiamo la distanza in metri: ${cm} cm = ${dm} m. ` : ""}Calcoliamo il valore con le cariche senza segno, in coulomb: ${a1} µC = ${a1} · 10⁻⁶ C e ${a2} µC = ${a2} · 10⁻⁶ C. F = 9 · 10⁹ · ${a1} · 10⁻⁶ · ${a2} · 10⁻⁶ / ${dm}². Raggruppiamo numeri e potenze: 9 · ${a1} · ${a2} = ${p} e 10⁹ · 10⁻⁶ · 10⁻⁶ = 10⁻³, quindi il numeratore è ${p} · 10⁻³ = ${pn}. Dividiamo per ${dm}² = ${d2}: F = ${pn} / ${d2} ${EQ(exact)} <b>${r} N</b>. Segni ${same ? "uguali: si <b>respingono</b>" : "opposti: si <b>attraggono</b>"}.`,
    qe: (neg, q, u, spe) => `Un corpo ha una carica di ${neg ? "−" : "+"}${q} ${u} (1 ${u} = 10${spe} C). Quanti elettroni ha ${neg ? "acquistato" : "perso"}? Scrivi il risultato in notazione scientifica (e = 1,6 · 10⁻¹⁹ C).`,
    se: (neg, q, u, spe, quo, sn, m, se, reaj) => `${q} ${u} = ${q} · 10${spe} C. n = ${q} · 10${spe} / (1,6 · 10⁻¹⁹): numeri, ${q} : 1,6 = ${quo}; potenze, sottraiamo gli esponenti, 10${spe} : 10⁻¹⁹ = 10${sn}. n = ${reaj ? `${quo} · 10${sn} = ` : ""}<b>${m} · 10${se}</b> elettroni. Li ha ${neg ? "acquistati, perché la carica è negativa" : "persi, perché la carica è positiva"}.`,
    // [che cosa cambia, fattore, perché]
    prop: [["la distanza si dimezza", 4, "Metà distanza: la forza si moltiplica per 2² = 4."], ["la distanza raddoppia", 0.25, "Doppia distanza: la forza si divide per 2² = 4."],
      ["una delle cariche raddoppia", 2, "Doppia carica: doppia forza."], ["una delle cariche triplica", 3, "Tripla carica: tripla forza."], ["tutte e due le cariche raddoppiano", 4, "Raddoppiano tutte e due: la forza si moltiplica per 2 · 2 = 4."],
      ["una carica raddoppia e la distanza anche", 0.5, "Doppia carica: la forza si moltiplica per 2; doppia distanza: si divide per 4. In tutto, 2 / 4: la metà."]],
    qp: (F, rep, txt) => `Due cariche si ${rep ? "respingono" : "attraggono"} con una forza di ${F} N. Quale forza (N) ci sarà se ${txt}?`,
    sp: (why, F, f, r) => `${why} ${F} · ${f} = <b>${r} N</b>.`,
  },
  ci2: {
    q0: (R1, R2, V) => `Due resistenze da ${R1} Ω e ${R2} Ω sono collegate in serie a una pila da ${V} V. Calcola l’intensità di corrente e la tensione su ogni resistenza.`,
    f0: ["I (A)", "V₁ (V)", "V₂ (V)"],
    s0: (R1, R2, Rt, V, I, V1, V2) => `Dati: R₁ = ${R1} Ω, R₂ = ${R2} Ω, V = ${V} V. Resistenza equivalente: ${REQ} = ${R1} + ${R2} = ${Rt} Ω. Intensità, la stessa in tutte e due: I = ${V} / ${Rt} = <b>${I} A</b>. Tensioni: V₁ = ${I} · ${R1} = <b>${V1} V</b>; V₂ = ${I} · ${R2} = <b>${V2} V</b>. Controllo: ${V1} + ${V2} = ${V} V.`,
    q1: (R1, R2) => `Due resistenze da ${R1} Ω e ${R2} Ω sono collegate in parallelo. Quanto vale la resistenza equivalente (Ω)?`,
    s1: (R1, R2, L, n1, n2, ns, Req, exact) => `1/${REQ} = 1/${R1} + 1/${R2} = ${n1}/${L} + ${n2}/${L} = ${ns}/${L} (stesso denominatore, per sommare). Questo è 1/${REQ}: capovolgiamo la frazione, ${REQ} = ${L}/${ns} ${EQ(exact)} <b>${Req} Ω</b>, minore della più piccola delle due.`,
    q2: (R1, R2, V) => `Due resistenze da ${R1} Ω e ${R2} Ω sono collegate in parallelo a una pila da ${V} V. Quale intensità di corrente attraversa ogni resistenza e quale esce dalla pila?`,
    f2: ["I₁ (A)", "I₂ (A)", "I totale (A)"],
    s2: (V, R1, R2, I1, I2, I) => `In parallelo, tutte e due hanno una tensione di ${V} V. I₁ = ${V} / ${R1} = <b>${I1} A</b>; I₂ = ${V} / ${R2} = <b>${I2} A</b>. Totale: I = ${I1} + ${I2} = <b>${I} A</b>.`,
    q3: (I, min) => `Una lampadina è attraversata da una corrente di ${I} A per ${qty(min, "minuto")}. Quanta carica (C) la attraversa?`,
    s3: (min, s, I, r) => `Convertiamo in secondi: ${min} min = ${s} s. q = I · t = ${I} · ${s} = <b>${r} C</b>`,
  },
  po_q: [(V, I) => `Un apparecchio collegato a ${V} V è attraversato da una corrente di ${I} A. Qual è la sua potenza (W)?`,
    (ap, W, t, mins, d) => `${cap(ap)} da ${W} W funziona ${qty(t, mins ? "minuto" : "ora")} al giorno per ${qty(d, "giorno")}. Quanti kWh consuma?`,
    (kwh, pr) => `Hai consumato ${kwh} kWh. Quanto paghi (€) a ${pr} €/kWh?`, R0 => `Una stufa elettrica con una resistenza di ${R0} Ω è collegata a 230 V. Qual è la sua potenza (W)?`,
    (R0, I) => `Una resistenza da ${R0} Ω è attraversata da una corrente di ${I} A. Quale potenza (W) si trasforma in calore?`],
  po_s: [(V, I, r) => `P = V · I = ${V} · ${I} = <b>${r} W</b>`,
    (W, kW, t, h, mins, d, r) => `Convertiamo in kW: ${W} W = ${kW} kW.${mins ? ` Convertiamo in ore: ${t} min = ${h} h.` : ""} E = P · t = ${kW} · ${h} · ${d} = <b>${r} kWh</b>`,
    (k, p, r) => `${k} · ${p} = <b>${r} €</b>`, (R0, I, r) => `Legge di Ohm: I = V / R = 230 / ${R0} = ${I} A. Potenza: P = V · I = 230 · ${I} = <b>${r} W</b> (oppure, con l’effetto Joule, P = I² · R = ${I}² · ${R0}, che dà lo stesso risultato).`,
    (I, R0, r) => `Effetto Joule: P = I² · R = ${I}² · ${R0} = <b>${r} W</b>`],
  po_red: 230,   // tensione della rete di casa (V)
  po_R0: [23, 46, 92, 115, 230],   // stufe collegate alla rete (Ω): l’intensità è esatta
  po_pr: [0.25, 0.28, 0.3, 0.32],   // prezzi del kWh in Italia, intorno ai 0,30 € delle lezioni (senza questa chiave, quelli spagnoli)
  aparatos: [["un televisore", 100], ["un asciugacapelli", 1800], ["una lampadina LED", 10], ["un computer", 200], ["un forno", 2000], ["una console per videogiochi", 150], ["una stufa elettrica", 1500], ["un ferro da stiro", 2300], ["un caricabatterie per cellulare", 5]],

  // ── Unità 8 ──
  me_q: [(m, vel) => `Quale energia cinetica (J) ha un corpo di ${m} kg che si muove a ${vel} m/s?`, (m, h) => `Quale energia potenziale (J) ha un corpo di ${m} kg a ${h} m di altezza? (g = 9,8 m/s²)`,
    h => `Un oggetto cade da ${h} m, partendo da fermo. Con quale velocità (m/s) arriva al suolo, senza attrito? (g = 9,8 m/s²)`,
    (h1, h2) => `Un vagone delle montagne russe parte da fermo a ${h1} m di altezza. Senza attrito, con quale velocità (m/s) passa per un punto a ${h2} m di altezza? (g = 9,8 m/s²)`,
    vel => `Un pattinatore va a ${vel} m/s e sale su una rampa senza attrito. Quale altezza (m) raggiunge? (g = 9,8 m/s²)`],
  me_s: [(m, vel, r) => `E<sub>c</sub> = ½ · ${m} · ${vel}² = <b>${r} J</b>`, (m, h, r) => `E<sub>p</sub> = ${m} · 9,8 · ${h} = <b>${r} J</b>`, (h, r, v2, exact) => `L’energia si conserva: in alto è tutta potenziale e in basso è tutta cinetica, m · g · h = ½ · m · v². La massa compare in tutti e due i membri e si semplifica: ½ · v² = 9,8 · ${h}, cioè v² = 2 · 9,8 · ${h} = ${v2}. Per togliere il quadrato facciamo la radice: v = √${v2} ${EQ(exact)} <b>${r} m/s</b>`,
    (h1, h2, dh, half, v2, r, exact) => `L’energia meccanica si conserva: m · g · ${h1} = ½ · m · v² + m · g · ${h2}. La massa compare in tutti i termini e si semplifica: ½ · v² = 9,8 · ${h1} − 9,8 · ${h2} = 9,8 · ${dh} = ${half}. Quindi v² = 2 · ${half} = ${v2}. Per togliere il quadrato facciamo la radice: v = √${v2} ${EQ(exact)} <b>${r} m/s</b>`,
    (vel, hv, r, exact) => `In basso tutta l’energia è cinetica e in alto è potenziale: ½ · m · ${vel}² = m · 9,8 · h. La massa si semplifica: ${hv} = 9,8 · h, e h = ${hv} / 9,8 ${EQ(exact)} <b>${r} m</b>`],
  cl_sus: ["acqua", "olio", "alluminio", "ferro", "rame"],   // calori specifici 4180, 2000, 900, 450, 385 (nel codice; per prima l’acqua)
  cl_q: [(m, sus, c, t1, t2) => `Quale energia (J) serve per scaldare ${m} kg di ${sus} (c = ${c} J/(kg·°C)) da ${t1} °C a ${t2} °C?`, (m1, t1, m2, t2) => `Si ${v(m1, "mescola", "mescolano")} ${m1} kg di acqua a ${t1} °C con ${m2} kg di acqua a ${t2} °C. Qual è la temperatura finale (°C)?`],
  cl_s: [(m, c, d, r) => `Q = m · c · ΔT = ${m} · ${c} · ${d} = <b>${r} J</b>`, (m1, t1, m2, t2, r, exact) => `Chiamiamo ${TF} la temperatura finale. Calore ceduto = calore assorbito: ${m2} · 4180 · (${t2} − ${TF}) = ${m1} · 4180 · (${TF} − ${t1}). Semplifichiamo 4180 e togliamo le parentesi: ${m2 * t2} − ${m2 === 1 ? "" : m2 + " "}${TF} = ${m1 === 1 ? "" : m1 + " "}${TF} − ${m1 * t1}. Portiamo i termini con ${TF} da una parte e i numeri dall’altra: ${m2 * t2} + ${m1 * t1} = ${m1 + m2} ${TF}, cioè ${m1 * t1 + m2 * t2} = ${m1 + m2} ${TF}. Quindi ${TF} = ${m1 * t1 + m2 * t2} / ${m1 + m2} ${EQ(exact)} <b>${r} °C</b>`],
  re_q: (u, c) => `Una macchina consuma ${c} J e produce ${u} J di energia utile. Qual è il suo rendimento (%)?`,
  re_s: (u, c, r) => `η = ${u} / ${c} · 100% = <b>${r}%</b>`,
  re_q1: (u, p) => `Una centrale produce ${u} MJ di elettricità con un rendimento ${perc(p, "di")}. Quanta energia (MJ) ha consumato?`,
  re_s1: (u, pd, c) => `η = E<sub>utile</sub> / E<sub>consumata</sub>, quindi E<sub>consumata</sub> = E<sub>utile</sub> / η = ${u} / ${pd} = <b>${c} MJ</b>`,
  re_q2: (p1, p2) => `Una centrale ha un rendimento ${perc(p1, "di")} e nel trasporto si perde ${perc(p2)} dell’elettricità prodotta. Quale percentuale dell’energia del combustibile arriva alle prese?`,
  re_s2: (p1, keep, kd, r) => `Per ogni 100 J di combustibile, la centrale produce ${p1} J di elettricità. Ne arriva ${perc(keep)}: ${p1} · ${kd} = ${r} J. Rendimento globale: <b>${r}%</b>`,
  re_q3: (V, h, p) => `${V === 1 ? "Un metro cubo" : `${V} metri cubi`} di acqua (${V * 1000} kg) ${v(V, "cade", "cadono")} da ${h} m in una centrale idroelettrica con un rendimento ${perc(p, "di")}. Quanta elettricità si produce, in kWh? (g = 9,8 m/s²; 1 kWh = 3.600.000 J)`,
  re_s3: (m, h, Ep, pd, El, r) => `Energia potenziale: E<sub>p</sub> = m · g · h = ${m} · 9,8 · ${h} = ${Ep} J. Elettricità: ${Ep} · ${pd} = ${El} J. In kWh: ${El} / 3.600.000 = <b>${r} kWh</b>`,
  cadenas: [["termoelettrica", "chimica → termica → cinetica → elettrica"], ["nucleare", "nucleare → termica → cinetica → elettrica"], ["idroelettrica", "potenziale (acqua del lago artificiale) → cinetica → elettrica"], ["eolica", "cinetica (del vento) → elettrica"], ["fotovoltaica", "radiante (la luce) → elettrica"]],
  cad_q: c => `Quale catena di trasformazioni dell’energia avviene in una centrale ${c}?`,
  cad_s: (c, g) => `Centrale ${c}: <b>${g}</b>. A ogni passaggio si perde un po’ di energia sotto forma di calore.`,

  // ── banche ──
  cientifico: {
    q: x => `Chi ${x}?`,
    cats: ["Marie-Anne Paulze", "Marie Curie", "Lise Meitner", "Rosalind Franklin", "Dorothy Hodgkin", "Margarita Salas"],
    why: ["Tradusse testi scientifici, disegnò gli apparecchi e annotò gli esperimenti di Lavoisier.", "Scoprì il polonio e il radio, e vinse il Nobel per la Fisica (1903) e quello per la Chimica (1911).", "Spiegò con Otto Frisch la fissione nucleare (1938–1939); il Nobel del 1944 andò solo a Otto Hahn.", "Ottenne con i raggi X, insieme a Raymond Gosling, la «foto 51» del DNA.", "Scoprì con i raggi X la struttura della penicillina, della vitamina B12 e dell’insulina.", "Biochimica spagnola: scoprì la DNA polimerasi del virus phi29, che si usa per copiare il DNA."],
    items: [["disegnò gli apparecchi e annotò gli esperimenti di Lavoisier", 0], ["tradusse in francese i lavori di altri chimici per Lavoisier", 0],
      ["scoprì il polonio e il radio", 1], ["vinse il premio Nobel in due scienze diverse", 1],
      ["spiegò la fissione nucleare con il nipote Otto Frisch", 2], ["restò senza il Nobel del 1944, assegnato solo al suo collega Otto Hahn", 2],
      ["ottenne la «foto 51», decisiva per scoprire la doppia elica del DNA", 3], ["fotografò il DNA con i raggi X insieme al suo dottorando Raymond Gosling", 3],
      ["scoprì con i raggi X la struttura della penicillina", 4], ["scoprì la struttura della vitamina B12 e, anni dopo, quella dell’insulina", 4],
      ["scoprì la DNA polimerasi del virus phi29", 5], ["fu una biochimica spagnola la cui scoperta si usa oggi per copiare il DNA", 5]],
    find: null,
  },
  modelo: {
    q: x => `«${cap(x)}». A quale modello atomico corrisponde?`,
    cats: ["Dalton", "Thomson", "Rutherford", "Bohr"],
    why: ["Atomi indivisibili e uguali per ogni elemento.", "Sfera positiva con gli elettroni incastonati.", "Nucleo piccolo, denso e positivo; il resto è quasi vuoto.", "Elettroni su orbite di energia fissa."],
    items: [["L’atomo è indivisibile", 0], ["Gli atomi di uno stesso elemento sono uguali", 0], ["L’atomo è una sfera piena, come una palla da biliardo", 0], ["In una reazione gli atomi si riorganizzano soltanto", 0],
      ["Modello “a panettone”", 1], ["Primo modello con elettroni", 1], ["Una sfera positiva con gli elettroni incastonati", 1], ["Nasce dallo studio dei raggi catodici", 1],
      ["Scopre il nucleo con una lamina d’oro", 2], ["Primo modello con un atomo quasi vuoto", 2], ["Alcune particelle alfa rimbalzavano sulla lamina d’oro", 2], ["Quasi tutta la massa sta in un nucleo minuscolo", 2],
      ["Gli elettroni stanno su livelli di energia", 3], ["Spiega i colori della luce emessa dagli elementi", 3], ["Sulla sua orbita l’elettrone non perde energia", 3], ["Quando cambia livello, l’elettrone emette luce di un colore preciso", 3]],
    find: ["Quale frase corrisponde al modello di Dalton?", "Quale frase corrisponde al modello di Thomson?", "Quale frase corrisponde al modello di Rutherford?", "Quale frase corrisponde al modello di Bohr?"],
  },
  radiacion: {
    q: x => `«${cap(x)}». Di quale radiazione si tratta?`,
    cats: ["Alfa", "Beta", "Gamma"],
    why: ["È formata da 2 protoni e 2 neutroni: la ferma un foglio di carta.", "È formata da elettroni veloci: li ferma una lamina di alluminio.", "È un’onda elettromagnetica molto penetrante: per attenuarla servono piombo o calcestruzzo."],
    items: [["La ferma un foglio di carta", 0], ["Ha carica +2", 0], ["È formata da nuclei di elio", 0], ["È la meno penetrante", 0], ["Quando la emette, il nucleo perde 2 protoni e 2 neutroni", 0], ["Tra due lastre cariche è deviata verso quella negativa", 0],
      ["Attraversa la carta, ma la ferma una lamina di alluminio", 1], ["È formata da elettroni", 1], ["Ha carica −1", 1], ["Quando viene emessa, Z aumenta di 1 e A non cambia", 1], ["Esce quando un neutrone del nucleo si trasforma in protone", 1], ["Tra due lastre cariche è deviata verso quella positiva", 1],
      ["Per attenuarla serve uno strato spesso di piombo", 2], ["Non ha né carica né massa", 2], ["È la più penetrante", 2], ["È della stessa famiglia della luce e dei raggi X", 2], ["Tra due lastre cariche non è deviata", 2]],
    find: ["Quale frase descrive la radiazione alfa?", "Quale frase descrive la radiazione beta?", "Quale frase descrive la radiazione gamma?"],
  },
  elemento: {
    q: x => `${cap(x)}: che tipo di elemento è?`,
    cats: ["Metallo", "Non metallo (che non sia un gas nobile)", "Gas nobile"],
    why: ["Lucente, buon conduttore, tende a perdere elettroni.", "Cattivo conduttore, tende ad acquistare elettroni.", "Gruppo 18: ultimo strato completo, non reagisce quasi mai."],
    items: [["il sodio", 0], ["il ferro", 0], ["il calcio", 0], ["l’alluminio", 0], ["il rame", 0], ["il potassio", 0], ["il magnesio", 0], ["l’argento", 0], ["l’oro", 0], ["il piombo", 0], ["lo zinco", 0], ["il litio", 0],
      ["il mercurio", 0, "È un metallo, l’unico liquido a temperatura ambiente."],
      ["l’ossigeno", 1], ["il cloro", 1], ["lo zolfo", 1], ["il carbonio", 1], ["l’azoto", 1], ["il fosforo", 1], ["il fluoro", 1], ["lo iodio", 1], ["il bromo", 1],
      ["l’idrogeno", 1, "Sta nel gruppo 1, ma è un non metallo: un gas che forma molecole H₂."],
      ["l’elio", 2], ["il neon", 2], ["l’argon", 2], ["il kripton", 2], ["lo xenon", 2]],
    find: ["Quale di questi elementi è un metallo?", "Quale di questi elementi è un non metallo, ma non un gas nobile?", "Quale di questi elementi è un gas nobile?"],
  },
  enlace: {
    q: x => `${cap(x)}: che tipo di legame ha?`,
    cats: ["Ionico", "Covalente", "Metallico"],
    why: ["Metallo e non metallo: il metallo cede elettroni.", "Non metalli che condividono elettroni.", "Cationi di un metallo in un mare di elettroni."],
    items: [["il cloruro di sodio (NaCl)", 0], ["l’ossido di calcio (CaO)", 0], ["il fluoruro di potassio (KF)", 0], ["il cloruro di magnesio (MgCl₂)", 0], ["il bromuro di potassio (KBr)", 0], ["una sostanza che conduce solo se è sciolta in acqua o fusa", 0],
      ["un solido duro e fragile che fonde a 800 °C e conduce quando è sciolto in acqua", 0],
      ["l’acqua (H₂O)", 1], ["il diossido di carbonio (CO₂)", 1], ["il metano (CH₄)", 1], ["l’ossigeno (O₂)", 1], ["il diamante (C)", 1], ["l’ammoniaca (NH₃)", 1], ["il cloro (Cl₂)", 1], ["l’azoto (N₂)", 1],
      ["il rame", 2], ["il ferro", 2], ["l’oro", 2], ["l’alluminio", 2], ["l’argento", 2], ["una sostanza solida che conduce ed è duttile", 2]],
    find: ["Quale di queste sostanze ha un legame ionico?", "Quale di queste sostanze ha un legame covalente?", "Quale di queste sostanze ha un legame metallico?"],
  },
  factor: {
    q: x => `${cap(x)}. Quale fattore della velocità di reazione entra in gioco?`,
    cats: ["Temperatura", "Concentrazione", "Superficie di contatto", "Catalizzatore"],
    why: ["Se la temperatura è più alta, ci sono più urti efficaci.", "Più particelle nello stesso volume, più urti.", "Più il solido è suddiviso, più superficie è esposta.", "Abbassa l’energia necessaria senza consumarsi."],
    items: [["Conservare il latte in frigorifero", 0], ["Cucinare con la pentola a pressione", 0, "Nella pentola a pressione l’acqua bolle a circa 120 °C: la temperatura è più alta e il cibo cuoce prima."], ["Congelare il pane perché duri settimane", 0],
      ["Una compressa effervescente si scioglie prima nell’acqua calda che in quella fredda", 0], ["La frutta matura prima d’estate che d’inverno", 0],
      ["Soffiare sulla brace per ravvivare il fuoco", 1], ["Un bastoncino di legno brucia meglio nell’ossigeno puro", 1], ["L’aceto concentrato attacca il calcare più in fretta di quello diluito", 1],
      ["Un fuoco si spegne se lo copri con una coperta", 1, "Sotto la coperta arriva meno ossigeno: la concentrazione è minore, ci sono meno urti e la combustione si ferma."],
      ["Una compressa effervescente in polvere reagisce prima di una intera", 2], ["La segatura brucia più in fretta di un tronco", 2], ["Le patate tagliate molto sottili si friggono prima", 2],
      ["Per accendere il camino si usano legnetti, non tronchi interi", 2], ["Il ferro in polvere si ossida prima di un chiodo", 2],
      ["Gli enzimi della saliva", 3], ["La marmitta catalitica di un’auto", 3], ["Il lievito fa fare le bollicine all’acqua ossigenata", 3], ["Gli enzimi di alcuni detersivi tolgono le macchie in acqua fredda", 3]],
    find: ["Quale di queste situazioni è un esempio dell’effetto della temperatura?", "Quale di queste situazioni è un esempio dell’effetto della concentrazione?", "Quale di queste situazioni è un esempio dell’effetto della superficie di contatto?", "Quale di queste situazioni è un esempio di catalizzatore?"],
  },
  ph: {
    q: x => `${cap(x)}: il pH è acido, neutro o basico?`,
    cats: ["Acido", "Neutro", "Basico"],
    why: ["pH minore di 7.", "pH uguale a 7.", "pH maggiore di 7."],
    items: [["il succo di limone", 0], ["l’aceto", 0], ["il succo gastrico", 0], ["una bibita alla cola", 0], ["una soluzione a pH 3", 0], ["il caffè", 0], ["lo yogurt", 0], ["il succo d’arancia", 0],
      ["l’acqua pura", 1], ["una soluzione a pH 7", 1], ["l’acqua distillata", 1], ["l’acqua con sale da cucina sciolto", 1, "Il sale da cucina deriva da un acido e una base che si neutralizzano: la sua soluzione è neutra, pH 7."],
      ["la candeggina", 2], ["l’ammoniaca sciolta in acqua", 2], ["il bicarbonato sciolto in acqua", 2], ["il sapone", 2], ["una soluzione a pH 11", 2], ["il disgorgante per tubi", 2], ["la soda caustica sciolta in acqua", 2]],
    find: ["Quale di queste sostanze è acida?", "Quale di queste sostanze è neutra?", "Quale di queste sostanze è basica?"],
  },
  leynewton: {
    q: x => `${cap(x)}. Quale legge di Newton lo spiega meglio?`,
    cats: ["Prima legge (inerzia)", "Seconda legge (F = m · a)", "Terza legge (azione e reazione)"],
    why: ["Senza una forza risultante, lo stato di moto non cambia.", "L’accelerazione è direttamente proporzionale alla forza e inversamente proporzionale alla massa.", "Le forze compaiono sempre a coppie, uguali e opposte."],
    items: [["Quando l’autobus frena, i passeggeri continuano a muoversi in avanti", 0], ["Un disco da hockey scivola sul ghiaccio quasi senza rallentare", 0], ["Si può sfilare una tovaglia con uno strappo senza far cadere i piatti", 0],
      ["Quando scuoti un tappeto, la polvere si stacca", 0], ["Quando l’auto parte, la testa resta indietro, contro il poggiatesta", 0], ["Una sonda spaziale, lontana da tutto, continua a muoversi senza motore", 0],
      ["Un camion carico accelera meno di uno vuoto", 1], ["Se spingi più forte, il carrello accelera di più", 1], ["Un monopattino elettrico accelera meno con uno zaino pesante che senza", 1],
      ["Con lo stesso calcio, un pallone normale parte più veloce di una palla medica", 1], ["Un’auto leggera e molto potente accelera tantissimo", 1],
      ["Un razzo sale espellendo gas verso il basso", 2], ["Quando remi, l’acqua spinge la barca in avanti", 2], ["Quando si spara, il fucile rincula", 2],
      ["Quando salti da una barca alla riva, la barca si allontana", 2], ["Quando nuoti, spingi l’acqua all’indietro e avanzi", 2], ["Quando cammini, spingi il suolo all’indietro e il suolo ti spinge in avanti", 2]],
    find: ["Quale di queste situazioni si spiega con la prima legge (inerzia)?", "Quale di queste situazioni si spiega con la seconda legge (F = m · a)?", "Quale di queste situazioni si spiega con la terza legge (azione e reazione)?"],
  },
  induccion: {
    q: x => `${cap(x)}. Nella bobina si genera una corrente?`,
    cats: ["Sì, si genera una corrente", "No, non si genera nessuna corrente"],
    why: ["Il campo magnetico che attraversa la bobina cambia: c’è induzione.", "Il campo magnetico che attraversa la bobina non cambia: non c’è induzione."],
    items: [["Avvicini un magnete a una bobina", 0], ["Estrai un magnete da una bobina", 0, "Il campo cambia: c’è induzione. La corrente ha il verso opposto rispetto a quando lo inserisci."], ["Muovi la bobina verso un magnete fermo", 0],
      ["Fai ruotare una spira tra i poli di un magnete", 0], ["Fai girare la ruota che muove la dinamo di una bicicletta", 0], ["Colleghi una pila a un’altra bobina che sta accanto", 0, "Quando colleghi la pila, il campo dell’altra bobina passa da zero al suo valore finale: mentre cambia, c’è induzione."],
      ["Un magnete è fermo dentro una bobina", 1], ["La bobina e il magnete si muovono insieme, alla stessa velocità", 1, "Non c’è movimento dell’uno rispetto all’altra: il campo che attraversa la bobina non cambia."],
      ["Nella bobina accanto passa una corrente continua costante", 1], ["Un magnete molto potente è fermo accanto alla bobina", 1], ["La bobina è ferma, lontana da qualsiasi magnete", 1]],
    find: ["In quale di queste situazioni si genera una corrente nella bobina?", "In quale di queste situazioni non si genera nessuna corrente nella bobina?"],
  },
  motorgen: {
    q: x => `${cap(x)}: funziona come motore o come generatore?`,
    cats: ["Motore (energia elettrica → movimento)", "Generatore (movimento → energia elettrica)"],
    why: ["Trasforma energia elettrica in movimento (Oersted: la corrente crea forze magnetiche).", "Trasforma movimento in energia elettrica, per induzione (Faraday)."],
    items: [["il ventilatore", 0], ["il frullatore", 0], ["il trapano", 0], ["la lavatrice durante la centrifuga", 0], ["un’auto elettrica quando accelera", 0], ["lo spazzolino elettrico", 0], ["un monopattino elettrico in marcia", 0],
      ["la dinamo della bicicletta", 1], ["l’alternatore di una centrale", 1], ["una turbina eolica", 1], ["un’auto elettrica quando frena e ricarica la batteria", 1], ["una torcia a manovella", 1], ["l’alternatore di un’auto a benzina", 1]],
    find: ["Quale di questi apparecchi funziona come motore?", "Quale di questi apparecchi funziona come generatore?"],
  },
  central: {
    q: x => `«${cap(x)}». Di quale centrale elettrica si tratta?`,
    cats: ["Termoelettrica a carbone o a gas", "Nucleare", "Idroelettrica", "Eolica", "Fotovoltaica"],
    why: ["Brucia un combustibile per produrre vapore.", "Usa la fissione dell’uranio per produrre vapore.", "Usa l’acqua di un lago artificiale.", "Usa il vento.", "Trasforma la luce direttamente in elettricità."],
    items: [["Brucia gas naturale", 0], ["Ha un grande camino e brucia carbone", 0], ["Scalda l’acqua bruciando un combustibile fossile", 0],
      ["Usa l’uranio", 1], ["Ha torri di raffreddamento e un reattore", 1], ["Rompe nuclei di atomi per scaldare l’acqua", 1], ["Produce scorie radioattive", 1],
      ["Ha una diga", 2], ["Sfrutta un salto d’acqua", 2], ["Può pompare l’acqua nel suo lago artificiale per immagazzinare energia", 2],
      ["Le sue pale girano con il vento", 3], ["Si installa sui crinali e in mare, dove c’è molto vento", 3],
      ["Non ha turbine, solo pannelli al sole", 4], ["Trasforma la luce in elettricità senza parti che girano", 4], ["Di notte smette di produrre", 4]],
    find: ["Quale di queste caratteristiche è propria di una centrale termoelettrica a carbone o a gas?", "Quale di queste caratteristiche è propria di una centrale nucleare?", "Quale di queste caratteristiche è propria di una centrale idroelettrica?", "Quale di queste caratteristiche è propria di una centrale eolica?", "Quale di queste caratteristiche è propria di una centrale fotovoltaica?"],
  },
  renovable: {
    q: x => `${cap(x)}: fonte di energia rinnovabile o non rinnovabile?`,
    cats: ["Rinnovabile", "Non rinnovabile"],
    why: ["Non si esaurisce: si rigenera in modo naturale.", "Si esaurisce: sulla Terra ce n’è una quantità limitata."],
    items: [["il vento", 0], ["il Sole", 0], ["l’acqua di un fiume", 0], ["le biomasse (legna, residui dei raccolti)", 0], ["il calore dell’interno della Terra (geotermia)", 0], ["le onde del mare", 0],
      ["il carbone", 1], ["il petrolio", 1], ["il gas naturale", 1], ["l’uranio", 1]],
    find: ["Quale di queste fonti di energia è rinnovabile?", "Quale di queste fonti di energia non è rinnovabile?"],
  },
});
// Rapporto fra le masse di due elementi: «Nell’acqua, 1 g di idrogeno si combina con 8 g di ossigeno.»
function rap(a, b, A, B, C) { return `${cap(nello(C))}, ${a} g di ${A} si ${v(a, "combina", "combinano")} con ${b} g di ${B}.`; }
// ── Ultimo ritocco dell’esercizio intero (gen/fq9.js chiama S.fq9.post dopo gli arrotondamenti) ──
// Niente IT.wrap(S): fin cerca i numeri nella soluzione, e lì prima non ci devono essere né U+00A0 né punti delle migliaia.
// IT.tidy: 12.500 e U+00A0 davanti a cm, kg, N, J, V, Ω, °C…; UNIT: quello che lì manca (u, atm, mmHg, ppm, µC, MW…);
// ESP: unità dopo una potenza scritta con gli esponenti piccoli (10⁻⁶ C).
const UNIT = /(\d(?:<\/b>)?) (?=(?:u|atm|mmHg|ppm|[MG]W|GB|byte|[nµμ]?C|[µμn][msg])(?![\p{L}\d]))/gu;
const ESP = /([⁰¹²³⁴⁵⁶⁷⁸⁹](?:<\/b>)?) (?=(?:[ck]?m[²³]?|k?g|s|L|W|C|byte|N·m²)(?![\p{L}\d²³]))/gu;
const fx = s => IT.tidy(s).replace(UNIT, "$1\u00a0").replace(ESP, "$1\u00a0");
S.post = it => {
  if (/^Quante cifre significative/.test(it.q)) it.unit = ["cifre significative", "cifra significativa", "cifre", "cifra"];
  // altri modi di scrivere la stessa unità, oltre a quelli che il motore riconosce da solo
  else if (/^Calcola la massa (?:molecolare|formula)/.test(it.q)) it.unit = ["u", "uma"];
  else if (/^Quale volume \(mL\)/.test(it.q)) it.unit = ["mL", "ml", "cm³", "cc"];
  else if (/Quale volume \(L\)/.test(it.q)) it.unit = ["L", "l", "dm³"];
  else if (/Quanti kWh consuma|in kWh\?/.test(it.q)) it.unit = ["kWh", "kwh", "Kwh", "KWh"];
  for (const k of ["q", "sol", "hint", "ansHtml"]) if (typeof it[k] === "string") it[k] = fx(it[k]);
  if (Array.isArray(it.opts)) it.opts = it.opts.map(fx);
  (it.fields || []).forEach(f => { for (const k of ["label", "ansHtml"]) if (typeof f[k] === "string") f[k] = fx(f[k]); });
  return it;
};
})();
