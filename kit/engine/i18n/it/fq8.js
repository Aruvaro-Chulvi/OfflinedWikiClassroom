/* WikiAula — testi e banche di gen/fq8.js (Fisica e Chimica, 3ª media), in italiano.
   Simboli come nelle lezioni: ρ = m / V; c in g/L; F = k · Δl; F_p = m · g; F_N; F_tot; leva P · b_P = R · b_R;
   rampa F = R · h / L; T = t + 273; tensione V; kWh a 0,30 €. Passaggi delle soluzioni in «io».
   Niente IT.wrap(S): fin (gen/fq8.js) cerca i numeri nella soluzione prima di arrotondare; spazi unificatori,
   punto delle migliaia e % li mette S.post, in fondo al file. */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const { il, qty, v, mult, cap } = IT;
const S = G.fq8 = G.fq8 || {};
const neg = x => String(x).replace("-", "−");
const par = x => (x < 0 ? "(" + neg(x) + ")" : String(x));   // negativo fra parentesi dentro una sottrazione
const gen = n => /^acqua/.test(n) ? "f" : "m";               // sostanze di DE.mats ed et_n: femminile solo l’acqua
const lo = n => il(n, { g: gen(n) }), dello = n => il(n, { g: gen(n), p: "di" }), nello = n => il(n, { g: gen(n), p: "in" });
const FP = "F<sub>p</sub>", FN = "F<sub>N</sub>", FTOT = "F<sub>tot</sub>", BP = "b<sub>P</sub>", BR = "b<sub>R</sub>";
Object.assign(S, {
  // ── testi dei problemi numerici ──
  un_q: (v0, u1, u2) => `Esprimi ${v0} ${u1} in ${u2}.`,
  un_s: (v0, u1, f, r, u2) => `${v0} ${u1} · ${f} = <b>${r} ${u2}</b>`,
  // densità: valori della tabella della lezione (nome, g/cm³, solido?)
  DE: {
    cap,
    mats: [["sughero", 0.24, true], ["legno di pino", 0.5, true], ["olio d’oliva", 0.92, false], ["acqua", 1, false], ["acqua di mare", 1.03, false],
      ["alluminio", 2.7, true], ["ferro", 7.9, true], ["piombo", 11.3, true], ["oro", 19.3, true]],
    liqs: [["acqua", 1], ["olio d’oliva", 0.92]],
    q0: (m, V) => `Una sostanza ha una massa di ${m} g e occupa ${V} cm³. Qual è la sua densità, in g/cm³?`,
    s0: (m, V, d, n) => `ρ = m / V = ${m} / ${V} = <b>${d} g/cm³</b>. Secondo la tabella della lezione, è ${n}.`,
    q1: (n, d, V) => `${cap(lo(n))} ha una densità di ${d} g/cm³. Qual è la massa di ${V} cm³, in grammi?`,
    s1: (d, V, m) => `Ricavo la massa: m = ρ · V = ${d} · ${V} = <b>${m} g</b>`,
    q1L: (n, d, L) => `${cap(lo(n))} ha una densità di ${d} g/cm³. Qual è la massa di ${L} L, in grammi?`,
    s1L: (L, V, d, m) => `Converto il volume in cm³: ${L} L = ${V} cm³. Ricavo la massa: m = ρ · V = ${d} · ${V} = <b>${m} g</b>`,
    q2: (m, n, d) => `Quale volume, in cm³, occupano ${m} g di ${n}? (Densità: ${d} g/cm³.)`,
    s2: (m, d, V) => `Ricavo il volume: V = m / ρ = ${m} / ${d} = <b>${V} cm³</b>`,
    q3: (m, V0, V1) => `Immergi un pezzo di metallo di ${m} g in un cilindro graduato con ${V0} mL di acqua, e il livello sale fino a ${V1} mL. Qual è la densità del metallo, in g/cm³?`,
    s3: (V1, V0, dV, m, d, n) => `Volume del pezzo: V = ${V1} − ${V0} = ${dV} mL = ${dV} cm³. ρ = m / V = ${m} / ${dV} = <b>${d} g/cm³</b>: secondo la tabella, è ${n}.`,
    q4: (m, V, liq) => `Un oggetto di ${m} g occupa ${V} cm³. Galleggia o affonda ${nello(liq)}?`,
    o4: ["Galleggia", "Affonda"],
    s4: (m, V, d, liq, dl, fl) => `ρ = m / V = ${m} / ${V} = ${d} g/cm³. È ${fl ? "minore" : "maggiore"} della densità ${dello(liq)} (${dl} g/cm³): <b>${fl ? "galleggia" : "affonda"}</b>.`,
    q5: (m, V) => `Un oggetto pieno, senza cavità, ha una massa di ${m} g e occupa ${V} cm³. Secondo la tabella delle densità della lezione, di quale materiale può essere?`,
    s5: (m, V, d, n) => `ρ = m / V = ${m} / ${V} = ${d} g/cm³. Nella tabella, questa è la densità <b>${dello(n)}</b>.`,
  },
  // sostanze di fq8.estadoT, in quest’ordine: acqua, etanolo, mercurio, ferro, ossigeno, piombo, acetone
  et_n: ["acqua", "etanolo", "mercurio", "ferro", "ossigeno", "piombo", "acetone"],
  et_q: (name, f, e, t) => `${cap(lo(name))} fonde a ${neg(f)} °C e bolle a ${neg(e)} °C (alla pressione atmosferica normale). In quale stato si trova a ${neg(t)} °C?`,
  et_o: ["Solido", "Liquido", "Gas"],
  et_s: (t, f, e, k) => { t = neg(t); f = neg(f); e = neg(e); return [`${t} °C è sotto la temperatura di fusione (${f} °C): <b>solido</b>.`, `${t} °C è tra la temperatura di fusione (${f} °C) e quella di ebollizione (${e} °C): <b>liquido</b>.`, `${t} °C è sopra la temperatura di ebollizione (${e} °C): <b>gas</b>.`][k]; },
  co_q: [(m, V) => `Sciogli ${m} g di sale in acqua fino ad avere ${V} mL di soluzione. Qual è la concentrazione, in g/L?`,
    (ms, md) => `Sciogli ${ms} g di zucchero in ${md} g di acqua. Qual è la percentuale in massa di zucchero?`,
    (c, V) => `Quanti grammi di soluto ci sono in ${V} mL di una soluzione da ${c} g/L?`,
    (what, V, p, sol) => `${cap(what)} da ${V} mL contiene ${il(p + "%")} in volume di ${sol}. Quanti millilitri di ${sol} ci sono?`,
    (s, w) => `A 20 °C, in 100 g di acqua si sciolgono al massimo 36 g di sale. Versi ${s} g di sale in ${w} g di acqua a 20 °C e mescoli. Quanti grammi di sale restano sul fondo senza sciogliersi?`],
  co_s: [(m, V, L, r) => `Converto il volume in litri: ${V} mL = ${L} L. c = m / V = ${m} / ${L} = <b>${r} g/L</b>`,
    (ms, md, tot, r) => `Massa della soluzione = soluto + solvente = ${ms} + ${md} = ${tot} g. % = ${ms} / ${tot} · 100% = <b>${r}%</b>`,
    (c, V, L, r) => `Converto il volume in litri: ${V} mL = ${L} L. Ricavo la massa: m = c · V = ${c} · ${L} = <b>${r} g</b>`,
    (p, sol, V, r) => `${p}% in volume significa ${p} mL di ${sol} in ogni 100 mL. V = ${V} · ${p} / 100 = <b>${r} mL</b>`,
    (w, mx, s, r) => w == 100 ? `In 100 g di acqua si sciolgono al massimo 36 g di sale. Sul fondo ${v(r, "resta", "restano")} ${s} − 36 = <b>${r} g</b>: la soluzione è satura.`
      : `In ${w} g di acqua si sciolgono al massimo 36 · ${w} / 100 = ${mx} g di sale. Sul fondo ${v(r, "resta", "restano")} ${s} − ${mx} = <b>${r} g</b>: la soluzione è satura.`],
  co_vol: [["una bottiglia di alcol etilico", [96], "alcol puro"], ["una bibita", [5, 8, 10, 12], "succo di frutta"], ["un flacone di acqua di colonia", [70, 75, 80], "alcol"]],
  // coppie di elementi di fq8.lavoisier (proporzioni in massa nel codice: 7:4, 3:8, 3:2, 2:1, 1:8, 46:71)
  la_n: [["ferro", "zolfo"], ["carbonio", "ossigeno"], ["magnesio", "ossigeno"], ["rame", "zolfo"], ["idrogeno", "ossigeno"], ["sodio", "cloro"]],
  la_q: [(a, b, A, B) => `${a} g di ${A} ${v(a, "reagisce", "reagiscono")} esattamente con ${b} g di ${B}. Quale massa di prodotto si ottiene, in grammi?`,
    (a, p, A, B) => `${a} g di ${A} ${v(a, "reagisce", "reagiscono")} con ${il(B)} e si ottengono ${p} g di prodotto. Quanti grammi di ${B} hanno reagito?`,
    (eq, el) => `Nella reazione ${eq}, quanti atomi di ${el} ci sono da ciascuna parte della freccia?`],
  la_s: [(a, b, r) => `Legge di Lavoisier: la massa dei prodotti è uguale a quella dei reagenti: ${a} + ${b} = <b>${r} g</b>.`,
    (p, a, r, A, B) => `Legge di Lavoisier: massa ${dello(A)} + massa ${dello(B)} = ${p} g. Massa ${dello(B)} = ${p} − ${a} = <b>${r} g</b>.`,
    (izq, der, n) => `Atomi = coefficiente · pedice. Reagenti: ${izq}. Prodotti: ${der}. ${v(n, "C’è", "Ci sono")} <b>${qty(n, "atomo")}</b> da ciascuna parte: gli atomi si conservano.`],
  // [equazione, [[elemento, atomi da ogni parte, conto nei reagenti, conto nei prodotti], …]]
  LA_EQ: [
    ["CH₄ + 2 O₂ → CO₂ + 2 H₂O", [["idrogeno", 4, "4 nel CH₄", "2 · 2 = 4 nelle due molecole di H₂O"], ["ossigeno", 4, "2 · 2 = 4 nelle due molecole di O₂", "2 nella CO₂ e 2 · 1 = 2 nell’acqua, 2 + 2 = 4"]]],
    ["2 H₂ + O₂ → 2 H₂O", [["idrogeno", 4, "2 · 2 = 4", "2 · 2 = 4"], ["ossigeno", 2, "2 nell’O₂", "2 · 1 = 2"]]],
    ["2 Mg + O₂ → 2 MgO", [["magnesio", 2, "2 · 1 = 2", "2 · 1 = 2"], ["ossigeno", 2, "2 nell’O₂", "2 · 1 = 2"]]],
    ["N₂ + 3 H₂ → 2 NH₃", [["idrogeno", 6, "3 · 2 = 6", "2 · 3 = 6"], ["azoto", 2, "2 nell’N₂", "2 · 1 = 2"]]],
    ["C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O", [["carbonio", 3, "3 nel C₃H₈", "3 · 1 = 3"], ["idrogeno", 8, "8 nel C₃H₈", "4 · 2 = 8"], ["ossigeno", 10, "5 · 2 = 10", "3 · 2 + 4 · 1 = 6 + 4 = 10"]]],
    ["2 H₂O → 2 H₂ + O₂", [["idrogeno", 4, "2 · 2 = 4", "2 · 2 = 4"], ["ossigeno", 2, "2 · 1 = 2", "2 nell’O₂"]]],
    ["2 Na + Cl₂ → 2 NaCl", [["sodio", 2, "2 · 1 = 2", "2 · 1 = 2"], ["cloro", 2, "2 nel Cl₂", "2 · 1 = 2"]]],
    ["CaCO₃ → CaO + CO₂", [["ossigeno", 3, "3 nel CaCO₃", "1 nel CaO e 2 nella CO₂, 1 + 2 = 3"]]],
    ["2 CO + O₂ → 2 CO₂", [["carbonio", 2, "2 · 1 = 2", "2 · 1 = 2"], ["ossigeno", 4, "2 · 1 = 2 nel CO e 2 nell’O₂, 2 + 2 = 4", "2 · 2 = 4"]]],
    ["C₂H₆O + 3 O₂ → 2 CO₂ + 3 H₂O", [["carbonio", 2, "2 nel C₂H₆O", "2 · 1 = 2"], ["idrogeno", 6, "6 nel C₂H₆O", "3 · 2 = 6"], ["ossigeno", 7, "1 nel C₂H₆O e 3 · 2 = 6 nell’O₂, 1 + 6 = 7", "2 · 2 + 3 · 1 = 4 + 3 = 7"]]],
  ],
  // [domanda, opzioni (quella giusta per prima), spiegazione]
  LA_ABIERTO: [
    ["Bruci 10 g di carta in un piatto e resta 1 g di cenere. Dove sono gli altri 9 g?", ["Nei gas che sono andati nell’aria (diossido di carbonio e vapore acqueo)", "Sono scomparsi: quando si brucia, la massa si perde", "Si sono trasformati in luce e calore"], "La massa si conserva: i gas della combustione si disperdono nell’aria. In un recipiente chiuso la bilancia segnerebbe lo stesso valore di prima."],
    ["Un chiodo di ferro arrugginisce all’aria e, quando lo pesi, ha una massa maggiore di prima. Perché?", ["Si è unito all’ossigeno dell’aria", "La ruggine si crea dal nulla", "L’umidità lo ha reso più denso"], "La ruggine è ferro unito all’ossigeno dell’aria: la massa in più è quella dell’ossigeno che ha reagito."],
    ["Mescoli aceto e bicarbonato in un bicchiere aperto appoggiato su una bilancia. Che cosa segna la bilancia alla fine?", ["Meno che all’inizio, perché il diossido di carbonio esce", "Lo stesso valore, perché la massa si conserva", "Di più, perché si forma una sostanza nuova"], "La massa totale si conserva, ma il gas va nell’aria e la bilancia non lo pesa più. In un recipiente chiuso segnerebbe lo stesso valore."],
    ["Ripeti la reazione tra aceto e bicarbonato in una bottiglia ben chiusa appoggiata sulla bilancia. Che cosa segna la bilancia alla fine?", ["Lo stesso valore dell’inizio", "Meno, perché si forma un gas", "Di più, perché si forma un gas"], "Il gas non può uscire: la massa dei prodotti è uguale a quella dei reagenti."],
    ["Bruci un nastro di magnesio e la cenere pesa più del nastro. La legge di Lavoisier non vale più?", ["Vale: la cenere contiene anche ossigeno dell’aria, che non era stato pesato", "Non vale: si è creata massa", "Non vale: il fuoco ha una massa"], "Magnesio + ossigeno → ossido di magnesio. Se si pesa anche l’ossigeno che reagisce, la massa si conserva."],
  ],
  dz_q: (x0, x1, x2) => `Un ciclista parte da x = ${x0} m, arriva a x = ${x1} m e torna indietro fino a x = ${neg(x2)} m. Calcola la distanza percorsa e lo spostamento (in m).`,
  dz_f: ["Distanza percorsa", "Spostamento"],
  dz_s: (x0, x1, x2, d, D) => `Andata: ${x1} − ${x0} = ${x1 - x0} m. Ritorno: ${x1} − ${par(x2)} = ${x1 - x2} m. Distanza percorsa: ${x1 - x0} + ${x1 - x2} = <b>${d} m</b>. Spostamento: Δx = x<sub>finale</sub> − x<sub>iniziale</sub> = ${neg(x2)} − ${x0} = <b>${neg(D)} m</b>.`,
  ve_q: [(d, t) => `Un ciclista percorre ${d} m in linea retta in ${t} s. Qual è la sua velocità media, in m/s?`,
    (v0, t) => `Un’auto va a ${v0} km/h per ${t} h. Quale distanza percorre, in km?`,
    (d, v0) => `Quante ore impiega un treno a percorrere ${d} km a ${v0} km/h?`,
    v0 => `Esprimi ${v0} km/h in m/s.`,
    (x0, v0, t) => `Un’auto passa per la posizione x = ${x0} m di una strada dritta e avanza a ${v0} m/s costanti. In quale posizione, in metri, si troverà ${t} s dopo?`,
    (who, v0, min) => `${who} a ${v0} m/s per ${qty(min, "minuto")} in linea retta. Quale distanza percorre, in metri?`],
  ve_s: [(d, t, r) => `Dati: Δx = ${d} m, t = ${t} s. v = Δx / t = ${d} / ${t} = <b>${r} m/s</b>`,
    (v0, t, r) => `Δx = v · t = ${v0} · ${t} = <b>${r} km</b> (km/h per ore dà km)`,
    (d, v0, r) => `Ricavo il tempo: t = Δx / v = ${d} / ${v0} = <b>${r} h</b>`,
    (v0, r) => `Da km/h a m/s si divide per 3,6: ${v0} : 3,6 = <b>${r} m/s</b>`,
    (x0, v0, t, vt, x) => `MRU: x = x₀ + v · t = ${x0} + ${v0} · ${t} = ${x0} + ${vt} = <b>${x} m</b>`,
    (min, s, v0, d) => `Prima converto il tempo in secondi: t = ${min} · 60 = ${s} s. Δx = v · t = ${v0} · ${s} = <b>${d} m</b>`],
  ve_quien: [["Una persona cammina", [1.2, 1.3, 1.4, 1.5]], ["Un ciclista pedala", [4, 5, 6]], ["Una ragazza corre", [2.5, 3, 3.5]]],
  ac_q: [(v0, v1, t) => `Un veicolo passa da ${v0} m/s a ${v1} m/s in ${t} s. Qual è la sua accelerazione, in m/s²?`,
    (v0, a, t) => `Un corpo ${v0 == 0 ? "parte da fermo" : `va a ${v0} m/s`} e accelera a ${a} m/s² per ${t} s. Quale velocità raggiunge, in m/s?`,
    t => `Si lascia cadere una pietra dall’alto di una scogliera. Senza l’attrito dell’aria, che velocità ha dopo ${t} s, in m/s? (g = 9,8 m/s²)`,
    (kmh, t) => `Un’auto passa da 0 a ${kmh} km/h in ${t} s. Qual è la sua accelerazione, in m/s²?`,
    (v0, a) => `Un’auto va a ${v0} m/s e frena con un’accelerazione di −${a} m/s². Quanti secondi impiega a fermarsi?`],
  ac_s: [(v1, v0, t, r) => `a = (v − v₀) / t = (${v1} − ${v0}) / ${t} = <b>${r} m/s²</b>`,
    (v0, a, t, r) => `v = v₀ + a · t = ${v0} + ${a} · ${t} = <b>${r} m/s</b>`,
    (t, v1) => `Parte da ferma (v₀ = 0) e guadagna 9,8 m/s ogni secondo: v = v₀ + g · t = 0 + 9,8 · ${t} = <b>${v1} m/s</b>`,
    (kmh, ms, t, a) => `Prima converto la velocità in m/s: ${kmh} : 3,6 = ${ms} m/s. a = (v − v₀) / t = (${ms} − 0) / ${t} = <b>${a} m/s²</b>`,
    (v0, a, t) => `Perde ${a} m/s ogni secondo e si ferma quando la sua velocità è 0: t = ${v0} / ${a} = <b>${t} s</b>`],
  ho_q: [(k, cm) => `Una molla di costante ${k} N/m si allunga di ${cm} cm. Quale forza, in newton, agisce sulla molla?`,
    (k, F) => `Di quanti centimetri si allunga una molla di costante ${k} N/m se le si applica una forza di ${F} N?`,
    (F, cm) => `Una molla si allunga di ${cm} cm quando le si appende un peso di ${F} N. Qual è la sua costante elastica, in N/m?`,
    (a, F1, F2) => `Una molla si allunga di ${a} cm quando le si appende un peso di ${F1} N. Di quanti centimetri si allungherà con ${F2} N?`],
  ho_s: [(k, cm, m, r) => `Converto in metri: Δl = ${cm} cm = ${m} m. F = k · Δl = ${k} · ${m} = <b>${r} N</b>`,
    (F, k, m, r) => `Ricavo l’allungamento: Δl = F / k = ${F} / ${k} = ${m} m. In centimetri: ${m} m = <b>${r} cm</b>`,
    (F, cm, m, r) => `Converto in metri: Δl = ${cm} cm = ${m} m. k = F / Δl = ${F} / ${m} = <b>${r} N/m</b>`,
    (a, F1, r, F2, b) => `L’allungamento è proporzionale alla forza: ${a} cm / ${F1} N = ${r} cm per ogni newton. Con ${F2} N: ${F2} · ${r} = <b>${b} cm</b>`],
  pe_lugares: [["sulla Terra", 9.8], ["sulla Luna", 1.6], ["su Marte", 3.7], ["su Giove", 24.8]],
  pe_objs: [["un libro", [0.5, 1, 1.5, 2]], ["un vaso di fiori", [2, 3, 4, 5]], ["una cassetta degli attrezzi", [5, 8, 10, 12]], ["un sacco di patate", [10, 15, 20, 25]]],
  pe_q: [(m, w, g) => `Quanto pesa ${w}, in newton, un corpo di ${m} kg? (g = ${g} N/kg)`,
    P => `Un oggetto pesa ${P} N sulla Terra (g = 9,8 N/kg). Qual è la sua massa, in chilogrammi?`,
    (obj, m) => `${cap(obj)} di ${m} kg è ${/^una /.test(obj) ? "ferma" : "fermo"} su un tavolo. Quanto vale la forza normale esercitata dal tavolo, in newton? (g = 9,8 N/kg)`,
    (F, f) => `Spingi una scatola sul pavimento con ${F} N, e l’attrito è di ${f} N. Quanto vale la forza risultante, in newton?`,
    (a, b, f) => `Due amici spingono una scatola nello stesso verso, con ${a} N e ${b} N, e l’attrito è di ${f} N. Quanto vale la forza risultante, in newton?`,
    F => `Spingi una scatola con ${F} N e non si muove. Quanto vale la forza d’attrito, in newton?`],
  pe_s: [(m, g, r) => `${FP} = m · g = ${m} · ${g} = <b>${r} N</b>`,
    (P, r) => `Ricavo la massa da ${FP} = m · g: m = ${FP} / g = ${P} / 9,8 = <b>${r} kg</b>`,
    (m, N) => `L’oggetto è fermo: la normale equilibra il peso. ${FN} = ${FP} = m · g = ${m} · 9,8 = <b>${N} N</b>, verso l’alto.`,
    (F, f, r) => `Le due forze sono orizzontali e hanno versi opposti: si sottraggono. ${FTOT} = ${F} − ${f} = <b>${r} N</b>, nel verso della spinta.`,
    (a, b, f, r) => `Le due spinte hanno lo stesso verso e si sommano; l’attrito ha il verso opposto e si sottrae: ${FTOT} = ${a} + ${b} − ${f} = <b>${r} N</b>.`,
    F => `Se la scatola non si muove, la risultante è zero: l’attrito è uguale alla tua spinta, <b>${F} N</b>, con verso opposto.`],
  // il primo gruppo è dove arriva la luce del Sole; la Luna (sotto il milione di km) entra solo in al_q[0], «riflessa dalla Luna»
  al_destinos: [["sulla Terra", 150000000], ["su Mercurio", 58000000], ["su Venere", 108000000], ["su Marte", 228000000], ["su Giove", 778000000], ["su Saturno", 1430000000], ["su Nettuno", 4500000000], ["dalla Luna", 384000]],
  al_planetas: [["Mercurio", 0.4], ["Venere", 0.7], ["Marte", 1.5], ["Giove", 5.2], ["Saturno", 9.5], ["Urano", 19.2], ["Nettuno", 30]],
  al_q: [(name, d) => `La luce viaggia a 300.000 km/s. Quanti secondi impiega ad arrivare fino a noi la luce riflessa ${name}, che è a ${d} km?`,
    (name, dm) => `La luce del Sole viaggia a 300.000 km/s. Quanti minuti impiega ad arrivare ${name}, a ${dm} milioni di km di distanza? (Arrotonda ai decimi.)`,
    s => `Quale distanza, in km, percorre la luce in ${s} s? (La luce viaggia a 300.000 km/s.)`,
    (p, ua) => `${p} è a ${ua} UA dal Sole. A quanti milioni di chilometri si trova? (1 UA = 150 milioni di km.)`,
    (p, mk) => `${p} è a circa ${mk} milioni di chilometri dal Sole. Quante unità astronomiche (UA) sono? (1 UA = 150 milioni di km.)`],
  al_s: [(d, r) => `t = Δx / v = ${d} / 300.000 = <b>${r} s</b>: vedo la Luna com’era poco più di un secondo fa.`,
    (d, s, mi) => `t = Δx / v = ${d} / 300.000 = ${s} s. In minuti: ${s} : 60 = <b>${mi} min</b>`,
    (s, r) => `Δx = v · t = 300.000 · ${s} = <b>${r} km</b>`,
    (ua, r) => `${ua} · 150 = <b>${r} milioni di km</b>`,
    (mk, r) => `${mk} : 150 = <b>${r} UA</b>`],
  ju_q: [k => `A quanti joule ${v(k, "corrisponde", "corrispondono")} ${k} kWh?`,
    (food, k) => `${cap(food)} fornisce ${k} kcal. A quanti joule corrispondono? (1 cal = 4,18 J)`,
    (ap, W, h) => `${cap(ap)} da ${W} W funziona per ${h} h. Quanti kWh consuma?`,
    (ap, W, h) => `${cap(ap)} da ${W} W funziona per ${h} h al giorno per 30 giorni. Se il kWh costa 0,30 €, quanto costa l’energia consumata, in euro? (Scrivi il risultato con due cifre decimali.)`,
    (maq, Ein, Eu) => `${maq} riceve ${Ein} J di energia e fornisce ${Eu} J di energia utile. Qual è il suo rendimento, in %?`],
  ju_s: [(k, r) => `1 kWh = 3.600.000 J, quindi ${k} kWh = ${k} · 3.600.000 = <b>${r} J</b>`,
    (k, cal, r) => `${k} kcal = ${k} · 1000 = ${cal} cal. ${cal} · 4,18 = <b>${r} J</b>`,
    (W, kW, h, E) => `Converto la potenza in kilowatt: ${W} W = ${kW} kW. E = P · t = ${kW} · ${h} = <b>${E} kWh</b>`,
    (W, kW, h, hh, E, c4, c, ex, cm) => `${W} W = ${kW} kW. Tempo: ${h} · 30 = ${hh} h. E = P · t = ${kW} · ${hh} = ${E} kWh. Costo: ${E} · 0,30 = ${ex ? "" : c4 + " ≈ "}<b>${cm}</b>`,
    (Eu, Ein, r, rest) => `Rendimento = E utile / E consumata · 100% = ${Eu} / ${Ein} · 100% = <b>${r}%</b>. Il resto, ${rest} J, si trasforma soprattutto in calore.`],
  ju_kwh: 0.3,   // prezzo del kWh in ju_q[3]/ju_s[3] (il testo lo scrive a mano: «0,30 €»)
  ju_comida: [["uno yogurt", [80, 100, 120]], ["una mela", [50, 60, 70, 80]], ["una banana", [90, 100, 110]], ["un bicchiere di latte", [120, 130, 150]], ["una barretta di cereali", [90, 120, 150]], ["un panino", [250, 300, 350, 400]]],
  // [apparecchio, potenze in W, ore d’uso ragionevoli]
  ju_aparatos: [["un asciugacapelli", [1500, 2000], [0.25, 0.5]], ["un forno", [2000, 2500], [0.5, 1, 1.5, 2]], ["un microonde", [800, 1000], [0.25, 0.5]], ["un computer", [200, 300], [2, 3, 4, 5]],
    ["un televisore", [100, 150], [2, 3, 4]], ["una stufa elettrica", [1000, 2000], [2, 3, 4]], ["una lampadina LED", [8, 10, 12], [3, 4, 5, 6]]],
  ju_maquinas: [["Un motore elettrico", [75, 80, 85, 90]], ["Una lampadina LED", [35, 40, 45]], ["Una lampadina a incandescenza", [5]], ["Un motore a benzina", [20, 25, 30]], ["Un pannello fotovoltaico", [15, 20]]],
  kv_q: [c => `Esprimi ${c} °C in kelvin.`, k => `Esprimi ${k} K in gradi Celsius.`,
    (n, c) => `La temperatura ${n} è di ${c} °C. A quanti kelvin corrisponde?`, (n, k) => `La temperatura ${n} è di ${k} K. A quanti gradi Celsius corrisponde?`],
  kv_s: [(c, r) => `T = t + 273 = ${c} + 273 = <b>${r} K</b>`, (k, r) => `t = T − 273 = ${k} − 273 = <b>${r} °C</b>`],
  // «La temperatura … è di»
  kv_celsius: [["di un forno da cucina", 220], ["del corpo umano", 37], ["dell’Antartide in inverno", -60], ["dell’acqua che bolle", 100], ["del ghiaccio che fonde", 0],
    ["dell’aria in un pomeriggio d’estate in Sicilia", 40], ["di un congelatore", -18], ["della lava di un vulcano", 1100], ["del ghiaccio secco", -78], ["di una tazza di tè appena fatto", 80], ["dell’azoto liquido", -196]],
  kv_kelvin: [["della superficie di Venere", 737], ["dello zero assoluto", 0], ["di una stanza confortevole", 293], ["dell’idrogeno liquido", 20], ["della superficie del Sole", 5800],
    ["della superficie di Plutone", 40], ["all’interno di un frigorifero", 278], ["dell’azoto liquido", 77]],
  oh_q: [(V, R) => `Una resistenza di ${R} Ω è collegata a una tensione di ${V} V. Quale intensità di corrente passa nella resistenza, in ampere?`,
    (I, R) => `Quale tensione, in volt, serve per far passare una corrente di ${I} A in una resistenza di ${R} Ω?`,
    (V, I) => `Un apparecchio collegato a una tensione di ${V} V è attraversato da una corrente di ${I} A. Qual è la sua resistenza, in ohm?`,
    (R1, R2, V) => `Due resistenze di ${R1} Ω e ${R2} Ω sono collegate in serie a una tensione di ${V} V. Quale intensità di corrente le attraversa, in ampere?`,
    (mA, R) => `Quale tensione, in volt, serve per far passare una corrente di ${mA} mA in una resistenza di ${R} Ω?`,
    (R, V) => `Due lampadine uguali di ${R} Ω sono collegate in parallelo a una pila da ${V} V (supponiamo che si comportino come resistenze fisse). Quale intensità di corrente attraversa ogni lampadina? E quale esce dalla pila? (In ampere.)`],
  oh_f: ["In ogni lampadina", "Dalla pila"],
  oh_red: 230,   // tensione delle prese italiane, in V
  oh_s: [(V, R, r) => `Legge di Ohm: I = V / R = ${V} / ${R} = <b>${r} A</b>`, (I, R, r) => `Legge di Ohm: V = I · R = ${I} · ${R} = <b>${r} V</b>`, (V, I, r) => `Legge di Ohm: R = V / I = ${V} / ${I} = <b>${r} Ω</b>`,
    (R1, R2, Rt, V, I) => `In serie le resistenze si sommano: resistenza totale = ${R1} + ${R2} = ${Rt} Ω. I = V / R = ${V} / ${Rt} = <b>${I} A</b>`,
    (mA, I, R, V) => `Prima converto l’intensità in ampere: ${mA} mA = ${I} A. V = I · R = ${I} · ${R} = <b>${V} V</b>`,
    (V, R, i, t) => `In parallelo ogni lampadina riceve tutta la tensione: I = V / R = ${V} / ${R} = ${i} A in ciascuna. Dalla pila esce la somma: ${i} + ${i} = <b>${t} A</b>`],
  AT: {
    els: [[1, "idrogeno", "H"], [2, "elio", "He"], [3, "litio", "Li"], [4, "berillio", "Be"], [5, "boro", "B"], [6, "carbonio", "C"], [7, "azoto", "N"], [8, "ossigeno", "O"],
      [9, "fluoro", "F"], [10, "neon", "Ne"], [11, "sodio", "Na"], [12, "magnesio", "Mg"], [13, "alluminio", "Al"], [14, "silicio", "Si"], [15, "fosforo", "P"], [16, "zolfo", "S"],
      [17, "cloro", "Cl"], [18, "argon", "Ar"], [19, "potassio", "K"], [20, "calcio", "Ca"], [26, "ferro", "Fe"], [29, "rame", "Cu"], [30, "zinco", "Zn"]],
    nom: e => `${cap(e[1])} (${e[2]})`,
    q0: (n, s, Z) => `Un atomo neutro di ${n} (${s}) ha numero atomico Z = ${Z}. Quanti elettroni ha?`,
    s0: Z => `Z è il numero di protoni: ${Z}. Un atomo neutro ha tanti elettroni quanti protoni: <b>${qty(Z, "elettrone")}</b>.`,
    q1: (e, nn) => `Un atomo neutro ha ${qty(e, "elettrone")} e ${qty(nn, "neutrone")}. Qual è il suo numero atomico, Z?`,
    s1: Z => `Un atomo neutro ha tanti protoni quanti elettroni: ${Z}. Z è il numero di protoni: <b>Z = ${Z}</b>. I neutroni non contano.`,
    q2: Z => `Un atomo ha ${qty(Z, "protone")}. Di quale elemento è? (Cerca il suo numero atomico nella tavola periodica della lezione.)`,
    s2: (Z, n, s) => `Il suo numero atomico è Z = ${Z}. Nella tavola periodica, l’elemento numero ${Z} è <b>${il(n)} (${s})</b>.`,
    // [«dell’…», formula, [[elemento, atomi], …]]
    forms: [["dell’acqua", "H₂O", [["idrogeno", 2], ["ossigeno", 1]]], ["del diossido di carbonio", "CO₂", [["carbonio", 1], ["ossigeno", 2]]], ["dell’ammoniaca", "NH₃", [["azoto", 1], ["idrogeno", 3]]],
      ["del metano", "CH₄", [["carbonio", 1], ["idrogeno", 4]]], ["dell’acido solforico", "H₂SO₄", [["idrogeno", 2], ["zolfo", 1], ["ossigeno", 4]]],
      ["del carbonato di calcio (il calcare)", "CaCO₃", [["calcio", 1], ["carbonio", 1], ["ossigeno", 3]]], ["dell’etanolo (l’alcol)", "C₂H₆O", [["carbonio", 2], ["idrogeno", 6], ["ossigeno", 1]]],
      ["del glucosio", "C₆H₁₂O₆", [["carbonio", 6], ["idrogeno", 12], ["ossigeno", 6]]], ["dell’ozono", "O₃", [["ossigeno", 3]]], ["dell’acido nitrico", "HNO₃", [["idrogeno", 1], ["azoto", 1], ["ossigeno", 3]]],
      ["del propano", "C₃H₈", [["carbonio", 3], ["idrogeno", 8]]], ["del bicarbonato di sodio", "NaHCO₃", [["sodio", 1], ["idrogeno", 1], ["carbonio", 1], ["ossigeno", 3]]],
      ["dell’acqua ossigenata", "H₂O₂", [["idrogeno", 2], ["ossigeno", 2]]], ["del sale da cucina", "NaCl", [["sodio", 1], ["cloro", 1]]]],
    q3: (nom, f) => `Quanti atomi ci sono in tutto nella formula ${nom}, ${f}?`,
    s3: (parts, tot) => parts.length === 1 ? `Il pedice indica ${tot} atomi di ${parts[0][0]}: <b>${tot}</b>.`
      : `Sommo i pedici (se un simbolo non ce l’ha, vale 1): ${parts.map(p => `${p[1]} di ${p[0]}`).join(", ")}. Totale: ${parts.map(p => p[1]).join(" + ")} = <b>${tot} atomi</b>.`,
    q3el: (el, f, nom) => `Quanti atomi di ${el} ci sono nella formula ${nom}, ${f}?`,
    s3el: (el, c) => `Lo indica il pedice scritto dopo il simbolo ${il(el, { p: "di" })} (se non c’è, vale 1): <b>${c}</b>.`,
  },
  am_g: [100, 110, 120, 130, 150, 180],   // g di CO₂ per km (automobili)
  am_km: [50, 100, 200, 250, 500, 1000, 15000],   // 15.000 km: quello che percorre un’automobile in un anno
  am_q: (g, km) => `Un’automobile emette ${g} g di CO₂ per chilometro. Quanti chilogrammi di CO₂ emette in ${km} km?`,
  am_s: (g, km, t, kg) => `Massa in grammi: ${g} · ${km} = ${t} g. Converto in chilogrammi: ${t} : 1000 = <b>${kg} kg</b>`,
  ca_q: [(p, e) => `Un corpo ha ${qty(p, "protone")} e ${qty(e, "elettrone")}. Qual è la sua carica, in cariche elementari e con il segno? (Se è neutro, scrivi 0.)`,
    (gana, n) => `Un corpo neutro ${gana ? "acquista" : "perde"} ${qty(n, "elettrone")}. Qual è la sua carica, in cariche elementari e con il segno?`],
  ca_s: [(p, e, sq, q) => `Ogni protone vale +1 e ogni elettrone −1: ${p} − ${e} = <b>${neg(sq)}</b>. ` + (q < 0 ? `Ha ${qty(-q, "elettrone")} in più: è negativo.` : q > 0 ? `Ha ${qty(q, "elettrone")} in meno: è positivo.` : "Ha tanti protoni quanti elettroni: è neutro."),
    (gana, n, sq) => gana ? `Quando acquista elettroni, ha carica negativa in più: <b>${neg(sq)}</b>.` : `Quando perde elettroni, gli manca carica negativa e resta con una carica positiva: <b>${neg(sq)}</b>. (I protoni non si spostano.)`],
  ca_frotar: [
    ["Strofini un palloncino sui capelli e il palloncino resta con una carica negativa. Che cosa è successo al palloncino?", ["Ha acquistato elettroni", "Ha perso elettroni", "Ha acquistato protoni"], "Carica negativa vuol dire elettroni in più: li ha acquistati (dai capelli). I protoni non si spostano."],
    ["Strofini una bacchetta di vetro con la seta e il vetro resta con una carica positiva. Che cosa è successo al vetro?", ["Ha perso elettroni", "Ha acquistato elettroni", "Ha acquistato protoni"], "Carica positiva vuol dire che mancano elettroni: il vetro li ha persi (sono passati alla seta). I protoni non si spostano."],
    ["Strofini una bacchetta di vetro con la seta e il vetro resta con una carica positiva. Che carica ha la seta?", ["Negativa, ugualmente grande", "Positiva", "Nessuna: resta neutra"], "Gli elettroni che il vetro perde passano alla seta: la seta diventa negativa, con una carica ugualmente grande. La carica si conserva."],
    ["Strofini una penna di plastica su un maglione e la penna resta con una carica negativa. Che carica ha il maglione?", ["Positiva, ugualmente grande", "Negativa", "Nessuna: resta neutro"], "La penna ha acquistato gli elettroni che il maglione ha perso: il maglione diventa positivo. La carica totale è ancora zero."],
    ["Strofini un palloncino con un panno di lana e il palloncino acquista mille elettroni. Quanti elettroni ha perso il panno?", ["Mille", "Nessuno", "Cinquecento"], "La carica non si crea e non si distrugge: gli elettroni che il palloncino acquista li perde il panno."],
  ],
  polos: ["nord", "sud"],
  im_o: ["Si attraggono", "Si respingono"],
  im_o2: ["Un polo nord", "Un polo sud", "Nessuno: quel pezzo ha un solo polo"],
  im_q: [(a, b) => `Avvicini il polo ${a} di un magnete al polo ${b} di un altro magnete. I due poli si attraggono o si respingono?`,
    (nIzq, tIzq) => `Una barra magnetica ha il polo nord a ${nIzq ? "sinistra" : "destra"} e il polo sud a ${nIzq ? "destra" : "sinistra"}. La spezzi a metà. Quale polo compare sul taglio del pezzo di ${tIzq ? "sinistra" : "destra"}?`,
    (s1, c, s2) => `Un elettromagnete con ${s1} spire di cavo solleva ${c} ${c == 1 ? "graffetta" : "graffette"}. Se non cambi né la pila né il chiodo, quante graffette solleverà, all’incirca, con ${s2} spire?`],
  im_s: [same => same ? "Poli uguali: <b>si respingono</b>." : "Poli diversi: <b>si attraggono</b>.",
    (nIzq, tIzq, corteN) => `Ogni pezzo è un magnete completo, con i suoi due poli. Il pezzo di ${tIzq ? "sinistra" : "destra"} conserva all’estremità esterna il polo ${tIzq === nIzq ? "nord" : "sud"}, quindi sul taglio compare un polo <b>${corteN ? "nord" : "sud"}</b>.`,
    (m, c, r) => `Il numero di graffette è circa proporzionale a quello delle spire: con ${m <= 4 ? mult(+m) + " delle" : m + " volte le"} spire ne solleva circa ${m <= 4 ? mult(+m) : m + " volte tante"}, ${c} · ${m} = <b>${r} graffette</b>.`],
  im_ideas: [
    ["Verso dove punta il polo nord dell’ago di una bussola?", ["Verso il nord geografico", "Verso il sud geografico", "Verso est"], "Vicino al polo nord geografico c’è un polo sud magnetico, che attira il polo nord dell’ago."],
    ["Scolleghi la pila di un elettromagnete che tiene sollevate delle graffette. Che cosa succede?", ["Le graffette cadono", "Restano attaccate per sempre", "Si attaccano con più forza"], "Senza corrente il chiodo smette di essere un magnete: un elettromagnete si accende e si spegne."],
    ["Quale di questi oggetti NON è attirato da un magnete?", ["Una lattina di alluminio", "Un chiodo di ferro", "Un barattolo di acciaio per conserve"], "I magneti attirano il ferro (e l’acciaio), il nichel e il cobalto, ma non l’alluminio, il rame o l’oro."],
    ["Avvicini una bussola a un cavo e chiudi il circuito per far passare la corrente. Che cosa succede?", ["L’ago della bussola si muove", "Non succede niente", "Il cavo diventa un magnete per sempre"], "È l’esperimento di Oersted (1820): una corrente elettrica crea un campo magnetico."],
  ],

  // ── banche di classificazione ──
  metodo: {
    q: x => `«${cap(x)}». A quale fase del metodo scientifico corrisponde?`,
    cats: ["Osservazione", "Ipotesi", "Esperimento", "Analisi dei risultati", "Conclusione"],
    why: ["Si osserva un fatto e nasce una domanda.", "È una possibile spiegazione che si può verificare.", "Si progetta e si esegue una prova controllando le variabili.", "Si ordinano i dati in tabelle e grafici.", "Si accetta o si rifiuta l’ipotesi e si comunica il risultato."],
    items: [["Noto che il ghiaccio fonde prima sul marciapiede con il sale", 0], ["Mi accorgo che d’estate il pane ammuffisce prima", 0],
      ["Penso che il sale faccia fondere il ghiaccio a una temperatura più bassa", 1], ["Suppongo che il caldo favorisca la muffa", 1],
      ["Metto due cubetti uguali, uno con il sale e uno senza", 2], ["Conservo due pani uguali, uno a 5 °C e uno a 25 °C", 2],
      ["Faccio un grafico del tempo di fusione", 3], ["Calcolo la media di tre misure", 3],
      ["Il sale accelera la fusione: l’ipotesi è confermata", 4], ["Pubblico i risultati sul giornalino della scuola", 4]],
    find: null,
  },
  // variabili di vari esperimenti: [domanda, indipendente, dipendente, [controllate]]
  VAR: {
    cap,
    cats: ["Indipendente", "Dipendente", "Controllata"],
    q: (exp, x) => `Esperimento: «${cap(exp)}». ${cap(x)}: che tipo di variabile è?`,
    find: (exp, k) => `Esperimento: «${cap(exp)}». Qual è ${["la variabile indipendente", "la variabile dipendente", "una variabile controllata"][k]}?`,
    sol: (x, k) => `${cap(x)}: <b>${["Indipendente", "Dipendente", "Controllata"][k]}</b>. ${["È quella che cambio apposta.", "È quella che misuro come risultato.", "Resta uguale perché il confronto sia equo."][k]}`,
    exps: [
      ["l’altezza da cui si lascia cadere una palla influisce sull’altezza del rimbalzo?", "l’altezza da cui si lascia cadere", "l’altezza del rimbalzo", ["il tipo di palla", "il pavimento", "il modo di lasciarla cadere"]],
      ["lo zucchero si scioglie prima nell’acqua calda che in quella fredda?", "la temperatura dell’acqua", "il tempo che impiega a sciogliersi", ["la quantità di zucchero", "la quantità di acqua", "il modo di mescolare"]],
      ["le piante crescono di più con la luce che al buio?", "la quantità di luce", "la crescita della pianta in due settimane", ["il tipo di seme", "l’acqua data alla pianta", "il vaso e il terriccio"]],
      ["una macchinina arriva più lontano se la rampa è più inclinata?", "l’inclinazione della rampa", "la distanza che percorre dopo la rampa", ["la macchinina", "il pavimento", "il punto da cui si lascia andare"]],
      ["il tempo di un’oscillazione di un pendolo dipende dalla lunghezza del filo?", "la lunghezza del filo", "il tempo di un’oscillazione", ["il dado di metallo appeso", "lo spostamento iniziale del pendolo"]],
      ["un elastico si allunga di più se gli si appendono più monete?", "il numero di monete", "l’allungamento dell’elastico", ["l’elastico", "il tipo di monete"]],
      ["un cubetto di ghiaccio fonde prima con il sale che senza?", "la presenza del sale", "il tempo che impiega a fondere", ["la dimensione dei cubetti", "la temperatura della stanza", "il piatto"]],
    ],
  },
  material: {
    q: x => `A che cosa serve ${x}?`,
    cats: ["A misurare volumi con precisione", "A contenere, mescolare o sciogliere", "A riscaldare (è una sorgente di calore)", "A filtrare", "A misurare masse"],
    why: ["Ha una scala graduata precisa.", "È un recipiente: se ha delle tacche, sono solo approssimative.", "Produce calore.", "Trattiene i solidi con la carta da filtro.", "Indica la massa di ciò che si mette sul piatto."],
    items: [["il cilindro graduato", 0], ["la pipetta", 0], ["la buretta", 0], ["il becher", 1, "È un recipiente per sciogliere e mescolare (e si può scaldare su una sorgente di calore); le sue tacche sono solo approssimative."],
      ["la beuta", 1, "È un recipiente a forma di cono: si può agitare senza che il liquido schizzi fuori."], ["la provetta", 1, "È un recipiente per le prove con piccole quantità."],
      ["il becco Bunsen", 2, "Dà una fiamma di gas."], ["la piastra riscaldante", 2, "È elettrica, senza fiamma: è più sicura con i prodotti infiammabili."],
      ["l’imbuto con la carta da filtro", 3], ["la bilancia", 4]],
    find: null,
  },
  pictograma: {
    q: x => `Su un’etichetta c’è il pittogramma con ${x}. Che cosa indica?`,
    cats: ["Infiammabile", "Corrosivo", "Tossicità acuta", "Nocivo o irritante", "Pericoloso per l’ambiente", "Esplosivo", "Comburente", "Gas sotto pressione", "Gravi pericoli per la salute"],
    why: ["Brucia con facilità.", "Distrugge la pelle e i metalli.", "Può causare la morte anche in piccole dosi.", "Irrita la pelle o gli occhi, oppure fa male se si ingerisce.", "Danneggia gli esseri viventi acquatici.", "Può esplodere.",
      "Non brucia da solo, ma alimenta il fuoco di altre sostanze (come l’ossigeno).", "Contiene gas sotto pressione: può esplodere se si riscalda.", "Può danneggiare gli organi a lungo termine (polmoni, sistema nervoso…)."],
    items: [["una fiamma", 0], ["una mano e un metallo corrosi da un liquido", 1], ["un teschio", 2], ["un punto esclamativo", 3], ["un albero e un pesce morti", 4], ["una bomba che esplode", 5],
      ["una fiamma su un cerchio", 6], ["una bombola", 7], ["una sagoma umana che ha una stella sul petto", 8]],
    find: ["Quale pittogramma avverte che un prodotto brucia con facilità?", "Quale pittogramma avverte che un prodotto distrugge la pelle e i metalli?", "Quale pittogramma avverte che un prodotto può uccidere anche in piccole dosi?",
      "Quale pittogramma avverte di un pericolo minore, cioè che un prodotto irrita la pelle o è nocivo se si ingerisce?", "Quale pittogramma avverte che un prodotto danneggia i pesci e le piante?", "Quale pittogramma avverte che un prodotto può esplodere?",
      "Quale pittogramma avverte che un prodotto alimenta il fuoco, anche se non brucia da solo?", "Quale pittogramma avverte che un recipiente contiene gas sotto pressione?", "Quale pittogramma avverte che un prodotto può danneggiare gli organi a lungo termine?"],
  },
  propiedad: {
    q: x => `${cap(x)} è una proprietà generale o caratteristica?`,
    cats: ["Generale", "Caratteristica"],
    why: ["Appartiene a qualsiasi materia e non serve a distinguere le sostanze.", "Permette di identificare la sostanza."],
    items: [["la massa", 0], ["il volume", 0], ["la temperatura", 0], ["la lunghezza", 0], ["la densità", 1], ["il punto di fusione", 1], ["il punto di ebollizione", 1], ["la solubilità", 1], ["la conducibilità elettrica", 1]],
    find: ["Quale di queste è una proprietà generale?", "Quale di queste è una proprietà caratteristica?"],
  },
  estado: {
    q: x => `«${cap(x)}». Di quale stato si tratta?`,
    cats: ["Solido", "Liquido", "Gas"],
    why: ["Particelle in posizioni fisse che vibrano; forma e volume propri.", "Particelle vicine che scorrono le une sulle altre; volume fisso, forma del recipiente.", "Particelle libere e lontane; occupa tutto il recipiente."],
    items: [["Ha forma e volume propri", 0], ["Le sue particelle vibrano soltanto", 0], ["Mantiene la sua forma anche se lo togli dal recipiente", 0], ["Le sue particelle sono ordinate e molto vicine", 0],
      ["Ha un volume fisso ma prende la forma del recipiente", 1], ["Le sue particelle scorrono le une sulle altre", 1], ["Se lo versi da un bicchiere in una tazza, occupa lo stesso volume ma cambia forma", 1], ["Si può versare e nel bicchiere forma una superficie piana", 1],
      ["Si può comprimere molto", 2], ["Le sue particelle sono molto lontane e si muovono liberamente", 2], ["Occupa tutto il volume del recipiente", 2], ["Se apri il recipiente, esce e riempie tutta la stanza", 2], ["L’attrazione tra le sue particelle è quasi nulla", 2]],
    find: ["Quale frase descrive un solido?", "Quale frase descrive un liquido?", "Quale frase descrive un gas?"],
  },
  tcm: {
    q: x => `«${cap(x)}». Secondo la teoria cinetico-molecolare, è vero o falso?`,
    cats: ["Vero", "Falso"],
    why: ["È una delle idee della teoria cinetico-molecolare.", "Contraddice la teoria cinetico-molecolare."],
    items: [["Le particelle sono in continuo movimento", 0], ["Tra le particelle c’è il vuoto", 0], ["Quando la temperatura aumenta, le particelle si muovono più velocemente", 0], ["La pressione di un gas è dovuta agli urti delle sue particelle contro le pareti", 0],
      ["In un solido, le particelle vibrano senza spostarsi dal loro posto", 0], ["In un gas, le particelle sono molto lontane tra loro", 0], ["Quando un gas si raffredda, le sue particelle si muovono più lentamente", 0],
      ["Le particelle di un liquido possono scorrere le une sulle altre", 0], ["Un gas si può comprimere perché tra le sue particelle c’è molto spazio vuoto", 0],
      ["Le particelle si dilatano quando si scaldano", 1, "Le particelle non cambiano dimensione: si muovono di più e si allontanano un po’, e per questo il corpo occupa più spazio."],
      ["Nei solidi, le particelle sono completamente ferme", 1, "Nei solidi, le particelle vibrano senza spostarsi dal loro posto."],
      ["Tra le particelle di un gas c’è aria", 1, "Tra le particelle c’è il vuoto: anche l’aria è fatta di particelle."],
      ["Quando l’acqua congela, le sue particelle diventano dure", 1, "Le particelle sono uguali nei tre stati; cambia il modo in cui sono ordinate e si muovono."],
      ["Quando comprimi l’aria di una siringa, le sue particelle diventano più piccole", 1, "Le particelle non cambiano dimensione: si avvicinano, perché lo spazio vuoto tra loro diminuisce."],
      ["Quando un gas si scalda, il numero delle sue particelle aumenta", 1, "Il numero di particelle non cambia: si muovono soltanto più velocemente."],
      ["Le particelle di un gas si fermano se il recipiente è fermo", 1, "Le particelle si muovono sempre, anche se il recipiente è fermo."]],
    find: ["Quale di queste frasi è vera secondo la teoria cinetico-molecolare?", "Quale di queste frasi è falsa secondo la teoria cinetico-molecolare?"],
  },
  elemento: {
    q: x => `${cap(x)}: che tipo di elemento è?`,
    cats: ["Metallo", "Non metallo", "Gas nobile"],
    why: ["Sta a sinistra o al centro della tavola periodica: è lucente e conduce bene il calore e l’elettricità.", "Sta in alto a destra nella tavola periodica: quasi mai è lucente e quasi sempre conduce male il calore e l’elettricità.", "Sta nell’ultima colonna della tavola periodica: non si combina quasi mai con altri elementi."],
    items: [["il sodio (Na)", 0], ["il ferro (Fe)", 0], ["il calcio (Ca)", 0], ["l’alluminio (Al)", 0], ["il rame (Cu)", 0], ["l’ossigeno (O)", 1], ["il cloro (Cl)", 1], ["lo zolfo (S)", 1], ["il carbonio (C)", 1], ["l’azoto (N)", 1],
      ["l’elio (He)", 2], ["il neon (Ne)", 2], ["l’argon (Ar)", 2]],
    find: null,
  },
  cambioestado: {
    q: x => `${cap(x)}. Di quale cambiamento di stato si tratta?`,
    cats: ["Fusione", "Solidificazione", "Vaporizzazione", "Condensazione", "Sublimazione", "Brinamento"],
    why: ["Solido → liquido.", "Liquido → solido.", "Liquido → gas.", "Gas → liquido.", "Solido → gas.", "Gas → solido."],
    items: [["Un gelato si scioglie al sole", 0], ["La cera di una candela gocciola", 0], ["L’acqua diventa ghiaccio nel congelatore", 1], ["La lava si raffredda e forma roccia", 1], ["Una pozzanghera si asciuga", 2], ["L’acqua bolle", 2],
      ["Lo specchio del bagno si appanna", 3], ["Si forma la rugiada", 3], ["Le palline di naftalina spariscono a poco a poco", 4], ["Un pezzo di ghiaccio secco sparisce senza lasciare una pozza", 4], ["Si forma la brina in una notte gelida", 5]],
    find: null,
  },
  mezcla: {
    q: x => `${cap(x)}: che cos’è?`,
    cats: ["Sostanza semplice (elemento)", "Composto", "Miscuglio omogeneo", "Miscuglio eterogeneo"],
    why: ["Sostanza pura formata da atomi di un solo elemento: non si può decomporre in sostanze più semplici.", "Sostanza pura formata da vari elementi uniti chimicamente.", "Miscuglio dall’aspetto uniforme (soluzione).", "Miscuglio in cui si distinguono i componenti."],
    items: [["l’oro", 0], ["l’ossigeno", 0], ["il rame", 0], ["l’acqua distillata", 1], ["il sale da cucina", 1], ["il diossido di carbonio", 1], ["lo zucchero", 1],
      ["l’aria", 2], ["l’acqua di mare", 2], ["il bronzo", 2], ["l’aceto", 2], ["il granito", 3], ["l’acqua con l’olio", 3], ["un’insalata", 3], ["la sabbia della spiaggia", 3]],
    find: ["Quale di questi è una sostanza semplice (un elemento)?", "Quale di questi è un composto?", "Quale di questi è un miscuglio omogeneo?", "Quale di questi è un miscuglio eterogeneo?"],
  },
  separar: {
    q: x => `Quale tecnica useresti per separare ${x}?`,
    cats: ["Setacciatura", "Separazione magnetica", "Filtrazione", "Decantazione (due liquidi che non si mescolano)", "Cristallizzazione o evaporazione", "Distillazione (liquidi che bollono a temperature diverse)", "Cromatografia"],
    why: ["Separa solidi di dimensioni diverse.", "Separa ciò che è di ferro.", "Separa un solido non disciolto da un liquido.", "Separa liquidi che non si mescolano, grazie alla loro diversa densità, con un imbuto separatore.", "Recupera un solido disciolto lasciando evaporare l’acqua.", "Separa liquidi con temperature di ebollizione diverse.", "Separa i coloranti di un miscuglio."],
    items: [["la sabbia dalla ghiaia", 0], ["la limatura di ferro dallo zolfo", 1], ["la sabbia dall’acqua", 2, "La carta da filtro trattiene la sabbia, un solido non disciolto, e lascia passare l’acqua. (Lasciarla depositare aiuta, ma così non si separa tutta la sabbia.)"],
      ["l’acqua dall’olio", 3], ["l’acqua dalla benzina", 3], ["il sale dall’acqua di mare, se vuoi recuperare solo il sale", 4], ["il solfato di rame disciolto nell’acqua, se vuoi ottenere i suoi cristalli", 4],
      ["l’acqua dall’alcol", 5], ["i colori di un inchiostro", 6], ["i colori di una foglia verde", 6]],
    find: null,
  },
  cambio: {
    q: x => `${cap(x)}. È una trasformazione fisica o chimica?`,
    cats: ["Fisica", "Chimica"],
    why: ["Non si formano sostanze nuove.", "Si formano sostanze nuove."],
    items: [["Il ghiaccio fonde", 0], ["Il sale si scioglie nell’acqua", 0], ["Un bicchiere si rompe", 0], ["Una rotaia si dilata con il calore", 0], ["L’alcol evapora", 0],
      ["Il butano brucia", 1], ["Un chiodo arrugginisce", 1], ["L’impasto del pane fermenta", 1], ["Il bicarbonato reagisce con l’aceto", 1], ["Un uovo cuoce", 1], ["Una pianta fa la fotosintesi", 1]],
    find: ["Quale di queste è una trasformazione fisica?", "Quale di queste è una trasformazione chimica?"],
  },
  ambiente: {
    q: x => `${cap(x)}: qual è il problema ambientale collegato?`,
    cats: ["Aumento dell’effetto serra", "Piogge acide", "Distruzione dello strato di ozono", "Rifiuti di plastica"],
    why: ["La CO₂ e altri gas trattengono il calore della Terra.", "Gli ossidi di zolfo e di azoto formano acidi con l’acqua delle nuvole.", "I CFC distruggono l’ozono della stratosfera.", "La plastica impiega secoli a degradarsi."],
    items: [["l’aumento della CO₂ nell’aria quando si bruciano i combustibili", 0], ["il diossido di carbonio", 0], ["lo scioglimento dei ghiacciai", 0, "È una conseguenza del riscaldamento della Terra, causato dall’aumento dell’effetto serra."],
      ["l’innalzamento del livello del mare", 0, "È dovuto allo scioglimento dei ghiacci e al riscaldamento dell’acqua, causati dall’aumento dell’effetto serra."],
      ["gli ossidi di zolfo dei camini", 1], ["le statue di marmo corrose", 1], ["i laghi senza pesci perché la loro acqua è diventata acida", 1],
      ["i CFC delle vecchie bombolette spray", 2], ["il Protocollo di Montréal", 2], ["il buco che si apre ogni primavera sopra l’Antartide", 2],
      ["le bottiglie monouso", 3], ["le microplastiche in mare", 3], ["le tartarughe marine che ingoiano sacchetti", 3]],
    find: null,
  },
  astro: {
    q: x => `«${cap(x)}». Di che cosa si tratta?`,
    cats: ["Stella", "Pianeta", "Satellite", "Galassia", "Anno luce"],
    why: ["Brilla di luce propria.", "Gira intorno a una stella.", "Gira intorno a un pianeta.", "È un insieme di miliardi di stelle.", "È un’unità di distanza."],
    items: [["Il Sole", 0], ["Proxima Centauri", 0], ["Marte", 1], ["La Terra", 1], ["La Luna", 2], ["Europa, che gira intorno a Giove", 2], ["La Via Lattea", 3], ["Andromeda", 3], ["Distanza che la luce percorre in un anno", 4]],
    find: null,
  },
  formaenergia: {
    q: x => `${cap(x)}: quale forma di energia prevale?`,
    cats: ["Cinetica", "Potenziale", "Termica", "Chimica", "Elettrica", "Radiante", "Nucleare"],
    why: ["È dovuta al movimento.", "È dovuta all’altezza o alla deformazione.", "È dovuta all’agitazione delle particelle.", "È immagazzinata nelle sostanze e si libera nelle reazioni chimiche.", "È dovuta al movimento delle cariche.", "La trasportano la luce e altre radiazioni.", "È immagazzinata nel nucleo degli atomi."],
    items: [["Un’auto in movimento", 0], ["Il vento", 0], ["Una pietra lanciata", 0], ["L’acqua di un fiume che fa girare la ruota di un mulino", 0], ["L’acqua ferma in un lago artificiale", 1], ["Un arco teso", 1], ["Una palla in cima a uno scaffale", 1], ["Una molla compressa", 1],
      ["L’acqua calda di un thermos", 2], ["Una minestra calda", 2], ["Una pagnotta", 3], ["La benzina", 3], ["Il butano di una bombola", 3], ["La corrente di una presa", 4], ["La luce del Sole", 5], ["La luce di una lampadina", 5], ["L’uranio di una centrale", 6]],
    find: null,
  },
  fuente: {
    q: x => `${cap(x)}: fonte di energia rinnovabile o non rinnovabile?`,
    cats: ["Rinnovabile", "Non rinnovabile"],
    why: ["Non si esaurisce su scala umana.", "Esiste in quantità limitata."],
    items: [["il Sole", 0], ["il vento", 0], ["l’acqua dei fiumi", 0], ["le biomasse", 0], ["il calore dell’interno della Terra", 0], ["le maree", 0], ["il carbone", 1], ["il petrolio", 1], ["il gas naturale", 1], ["l’uranio", 1]],
    find: ["Quale di queste fonti è rinnovabile?", "Quale di queste fonti non è rinnovabile?"],
  },
  transmision: {
    q: x => `${cap(x)}. Come si trasmette il calore?`,
    cats: ["Conduzione", "Convezione", "Irraggiamento"],
    why: ["Per contatto, da particella a particella.", "Il fluido caldo sale e quello freddo scende.", "Sotto forma di onde, anche nel vuoto."],
    items: [["Il manico di un cucchiaio immerso nella minestra si scalda", 0], ["Ti scotti toccando il ferro da stiro", 0], ["Il manico di metallo di una padella si scalda", 0], ["Ti scaldi le mani tenendo una tazza calda", 0], ["Senti fredda una piastrella quando ci cammini sopra a piedi nudi", 0],
      ["L’aria di una stanza si scalda con un termosifone", 1], ["L’acqua di una pentola si muove mentre si scalda", 1], ["Vicino al mare soffiano le brezze", 1], ["Il fumo caldo sale per il camino", 1], ["L’aria calda di un forno ventilato dora una torta", 1],
      ["Senti il calore del Sole sul viso", 2], ["Ti scaldi davanti a un falò", 2], ["Il calore del Sole arriva alla Terra attraverso il vuoto", 2], ["Una lampada a infrarossi scalda senza toccare", 2]],
    find: ["In quale di questi casi il calore si trasmette per conduzione?", "In quale di questi casi il calore si trasmette per convezione?", "In quale di questi casi il calore si trasmette per irraggiamento?"],
  },
  electrizacion: {
    // la domanda nomina il corpo che si elettrizza (non quello già carico), perché non ci siano due risposte
    q: x => `In che modo si elettrizza ${x}?`,
    cats: ["Per strofinio", "Per contatto", "Per induzione"],
    why: ["Con lo strofinio, degli elettroni passano da un corpo all’altro.", "Un corpo carico ne tocca un altro e gli cede una parte della sua carica.", "Un corpo carico fa ridistribuire le cariche di un altro senza toccarlo."],
    items: [["un palloncino strofinato sui capelli", 0], ["una penna di plastica strofinata su un maglione", 0],
      ["un elettroscopio quando una bacchetta carica ne tocca la sfera (le sue foglioline si allontanano)", 1], ["una sfera metallica scarica quando ne tocca una carica", 1],
      ["un pezzetto di carta che salta verso un pettine carico, avvicinato senza toccarlo", 2, "Il pettine carico fa ridistribuire le cariche del pezzetto di carta senza toccarlo: la parte più vicina resta con una carica di segno opposto ed è attratta. (Il pettine, invece, si era caricato prima per strofinio.)"],
      ["un elettroscopio quando si avvicina alla sua sfera una bacchetta carica senza toccarla (le sue foglioline si allontanano)", 2]],
    find: null,
  },
  cargas: {
    q: x => `${cap(x)}: si attraggono o si respingono?`,
    cats: ["Si attraggono", "Si respingono"],
    why: ["Le cariche di segno opposto si attraggono.", "Le cariche dello stesso segno si respingono."],
    items: [["un protone e un elettrone", 0], ["un corpo positivo e uno negativo", 0], ["un palloncino strofinato (negativo) e i capelli su cui è stato strofinato (positivi)", 0], ["il nucleo di un atomo e uno dei suoi elettroni", 0, "Il nucleo contiene protoni (positivi) e l’elettrone è negativo: si attraggono."],
      ["una bacchetta di vetro positiva e un elettrone", 0], ["due elettroni", 1], ["due protoni", 1], ["due palloncini strofinati con la lana", 1, "Tutti e due acquistano elettroni: hanno una carica negativa, dello stesso segno."],
      ["due bacchette di vetro strofinate con la seta (tutte e due positive)", 1], ["una bacchetta di plastica negativa e un elettrone", 1], ["i nuclei di due atomi", 1, "I nuclei contengono protoni: sono tutti e due positivi."]],
    find: ["Quale coppia si attrae?", "Quale coppia si respinge?"],
  },
  electroimanes: {
    q: x => `${cap(x)}: di quale dispositivo si tratta?`,
    cats: ["Elettromagnete", "Motore elettrico", "Generatore", "Bussola"],
    why: ["Una corrente in una bobina crea un magnete che si accende e si spegne.", "Trasforma energia elettrica in movimento.", "Trasforma movimento in energia elettrica.", "Un piccolo magnete che si orienta con il campo magnetico terrestre."],
    items: [["La gru che solleva rottami di ferro", 0], ["Il campanello", 0], ["La serratura elettrica di un portone", 0], ["Il ventilatore", 1], ["L’auto elettrica quando accelera", 1], ["Il frullatore", 1], ["Il trapano", 1], ["La lavatrice durante la centrifuga", 1],
      ["La dinamo di una bici", 2], ["La turbina eolica", 2], ["L’alternatore di una centrale", 2], ["La torcia che si carica girando una manovella", 2], ["L’ago che indica il nord", 3]],
    find: null,
  },
});
// ── Le macchine semplici ──
const EQ = ex => ex ? "=" : "≈";
S.palancas = {
  q: x => `Di che genere è questa leva: ${x}?`,
  cats: ["Di primo genere", "Di secondo genere", "Di terzo genere"],
  why: ["Il <b>fulcro</b> è in mezzo, tra la potenza e la resistenza.", "La <b>resistenza</b> è in mezzo, tra il fulcro e la potenza: fa sempre risparmiare forza.", "La <b>potenza</b> è in mezzo, tra il fulcro e la resistenza: non fa risparmiare forza, ma dà precisione."],
  items: [["le forbici", 0, "Il perno delle forbici (il fulcro) è tra la mano (potenza) e ciò che si taglia (resistenza): <b>primo genere</b>."], ["le pinze da elettricista", 0], ["l’altalena a bilico", 0, "Il fulcro è al centro, tra i due bambini: <b>primo genere</b>."],
    ["un’asta per sollevare una pietra, appoggiata tra la pietra e la mano", 0], ["la carriola", 1, "La ruota è il fulcro, il carico è in mezzo e i manici sono all’altra estremità: <b>secondo genere</b>."],
    ["lo schiaccianoci", 1, "Il perno è il fulcro, la noce è in mezzo e la mano stringe all’estremità: <b>secondo genere</b>."], ["l’apribottiglie", 1], ["la pinza da cucina", 2],
    ["la canna da pesca", 2, "La mano in basso è il fulcro, l’altra mano (potenza) tira in mezzo e il pesce è sulla punta: <b>terzo genere</b>."],
    ["il tuo avambraccio", 2, "Il gomito è il fulcro, il bicipite tira tra il gomito e la mano, e la mano sostiene il carico: <b>terzo genere</b>."]],
  find: ["Quale di queste è una leva di primo genere (il fulcro in mezzo)?", "Quale di queste è una leva di secondo genere (la resistenza in mezzo)?", "Quale di queste è una leva di terzo genere (la potenza in mezzo)?"],
};
S.MQ = {
  bal_q: (P1, b1, P2) => `Su un’altalena a bilico, una bambina che pesa ${P1} N si siede a ${b1} m dal fulcro. A quale distanza dal fulcro, in metri, deve sedersi dall’altra parte un adulto che pesa ${P2} N per equilibrarla?`,
  bal_s: (P1, b1, P2, m, r, ex) => `Legge della leva: ${P1} · ${b1} = ${P2} · b, cioè ${m} = ${P2} · b. Divido tutti e due i membri per ${P2}: b = ${m} / ${P2} ${EQ(ex)} <b>${r} m</b>. Chi pesa di più si siede più vicino al fulcro.`,
  carr_q: (Rr, bR, bP) => `Con una carriola trasporti un carico di ${Rr} N a ${bR} m dalla ruota. Se tieni i manici a ${bP} m dalla ruota, quale forza eserciti, in newton?`,
  carr_s: (Rr, bR, bP, m, r, ex) => `È di secondo genere: il fulcro è la ruota, ${BR} = ${bR} m e ${BP} = ${bP} m. Legge della leva: P · ${bP} = ${Rr} · ${bR} = ${m}. ${bP == 1 ? `Poiché P · 1 = P: P = <b>${r} N</b>.` : `Divido tutti e due i membri per ${bP}: P = ${m} / ${bP} ${EQ(ex)} <b>${r} N</b>.`}`,
  barra_q: (L, Rr, d) => `Con un’asta di ${L} m usata come leva di primo genere vuoi sollevare una pietra di ${Rr} N. Se il fulcro è a ${d} m dalla pietra, quale forza, in newton, devi esercitare all’altra estremità?`,
  barra_s: (L, d, bP, Rr, r, m, ex) => `I bracci si misurano a partire dal fulcro: ${BR} = ${d} m e ${BP} = ${L} − ${d} = ${bP} m. Legge della leva: P · ${bP} = ${Rr} · ${d} = ${m}. Divido tutti e due i membri per ${bP}: P = ${m} / ${bP} ${EQ(ex)} <b>${r} N</b>.`,
  polea_q: (Rr, movil) => `Quale forza, in newton, serve per sollevare un secchio di ${Rr} N con una carrucola ${movil ? "mobile" : "fissa"}? (Trascura il peso della carrucola.)`,
  polea_s: (Rr, movil) => movil ? `La carrucola mobile sale con il carico, che è appeso a due tratti di fune; ognuno ne sostiene metà: P = ${Rr} / 2 = <b>${Rr / 2} N</b>.` : `La carrucola fissa non fa risparmiare forza: P = R = <b>${Rr} N</b>. Cambia solo il verso (è più comodo tirare verso il basso).`,
  cuerda_q: (Rr, movil, h) => `Sollevi un secchio di ${Rr} N a ${h} m di altezza con una carrucola ${movil ? "mobile" : "fissa"}. Quanti metri di fune devi tirare?`,
  cuerda_s: (movil, h) => movil ? `Con la carrucola mobile basta metà della forza, ma bisogna tirare il doppio della fune: 2 · ${h} = <b>${2 * h} m</b>. Quello che si guadagna in forza si perde in spostamento.` : `Con la carrucola fissa, la fune che tiri è lunga quanto la salita del secchio: <b>${h} m</b>.`,
  cargas: ["un barile", "una cassetta degli attrezzi", "un armadio", "un sacco di cemento"],
  plano_q: (w, Rr, h, L) => `Bisogna portare ${w} che pesa ${Rr} N a un’altezza di ${h} m con una rampa di ${L} m. Senza attrito, quale forza serve, in newton?`,
  plano_s: (Rr, h, L, r, ex) => `F = R · h / L = ${Rr} · ${h} / ${L} ${EQ(ex)} <b>${r} N</b>. Si spinge con meno forza, ma lungo un percorso maggiore.`,
  rampa_q: (Rr, h, F) => `Per portare un carico di ${Rr} N a ${h} m di altezza puoi spingere solo con ${F} N. Senza attrito, quanto deve essere lunga la rampa, in metri?`,
  rampa_s: (Rr, h, F, L, m) => `Metto i dati in F = R · h / L: ${F} = ${Rr} · ${h} / L, cioè ${F} = ${m} / L. Per quale numero bisogna dividere ${m} per ottenere ${F}? L = ${m} / ${F} = <b>${L} m</b>. Più la rampa è lunga, meno forza serve.`,
  // [domanda, opzioni (quella giusta per prima), spiegazione]
  conceptos: [
    ["A che cosa serve una carrucola fissa?", ["A cambiare il verso della forza", "A dimezzare la forza necessaria", "A creare energia"], "Con una carrucola fissa si esercita la <b>stessa forza</b>, ma in un verso più comodo, per esempio tirando verso il basso."],
    ["Se una leva ti permette di sollevare un carico con meno forza…", ["Devi spostare la mano di più", "Risparmi lavoro ed energia", "Il carico pesa meno"], "Quello che si guadagna in forza si perde in <b>spostamento</b>: le macchine non creano energia."],
    ["Perché le strade di montagna salgono a zigzag?", ["Perché una rampa più lunga e meno ripida richiede meno forza", "Perché così la strada è più corta", "Perché così non c’è attrito"], "È un piano inclinato: con una lunghezza maggiore serve <b>meno forza</b> (F = R · h / L), anche se la strada è più lunga."],
    ["In una leva, da dove si misurano i bracci?", ["Dal fulcro", "Dall’estremità dell’asta", "Dal centro dell’asta"], "Ogni braccio è la distanza della sua forza dal <b>fulcro</b>."],
    ["Che cos’è in realtà una vite?", ["Un piano inclinato arrotolato", "Una leva", "Una carrucola"], "Il filetto di una vite è una <b>rampa arrotolata</b>: una variante del piano inclinato, come il cuneo."],
    ["In una leva, che cosa succede se allunghi il braccio della potenza?", ["Serve meno forza", "Serve più forza", "Non cambia niente"], `Da P · ${BP} = R · ${BR}: con ${BP} più lungo serve <b>meno forza</b>. Per questo una porta si apre meglio spingendo lontano dai cardini.`],
  ],
};
// ── Ultimo ritocco dell’esercizio intero (gen/fq8.js chiama S.fq8.post dopo gli arrotondamenti) ──
// Niente IT.wrap(S): fin cerca i numeri nella soluzione, e lì prima non ci devono essere né U+00A0 né punti delle migliaia.
// IT.tidy: 12.500 e U+00A0 davanti a cm, kg, N, J, V, Ω, °C…; UNIT: quello che lì manca (cal, kcal, UA, milioni).
const UNIT = /(\d(?:<\/b>)?) (?=(?:k?cal|UA|milion[ei])(?![\p{L}\d]))/gu;
const fx = s => IT.tidy(s).replace(UNIT, "$1\u00a0");
// Unità che si scriverebbero anche dopo questa domanda, oltre a quelle che il motore riconosce già:
// «50 mL» per 50 cm³, «mln di km», «unità astronomiche», «20 g di sale», «12 clip»
const alias = it => {
  if (it.opts || it.fields) return [];
  const u = [], b = (/<b>[^<]*?\d ?([^<\d]*)<\/b>/.exec(it.sol) || [])[1] || "";
  if (b === "cm³") u.push("mL", "ml", "millilitri");
  if (b === "mL") u.push("cm³", "cc", "centimetri cubi");
  if (b === "milioni di km") u.push("milioni km", "mln km", "mln di km", "milioni di chilometri", "milioni di kilometri");
  if (b === "L") u.push("dm³", "decimetri cubi");
  if (b === "UA") u.push("ua", "unità astronomiche", "unità astronomica");
  if (b === "graffette") u.push("clip", "fermagli");
  const st = /Quanti (grammi|millilitri) di (\p{L}+(?: puro| di frutta)?)/u.exec(it.q);
  if (st) for (const x of st[1] === "grammi" ? ["g", "grammi"] : ["mL", "ml", "millilitri"]) u.push(x + " di " + st[2], x + " di " + st[2].split(" ")[0]);
  return u;
};
S.post = it => {
  // Risposta mostrata come nella soluzione: costo con due decimali (7,20 €, non 7,2) e carica con il segno (+3, non 3)
  if (it.kind === "num" && !it.ansHtml && /due cifre decimali/.test(it.q)) { const m = /<b>([^<]*€)<\/b>/.exec(it.sol); if (m) it.ansHtml = m[1]; }
  if (!it.ansHtml && !it.opts && /con il segno/.test(it.q)) { const m = /<b>([+−]\d+)<\/b>/.exec(it.sol); if (m) it.ansHtml = m[1]; }
  const more = alias(it);
  if (more.length) it.unit = [].concat(it.unit || [], more);
  for (const k of ["q", "sol", "hint", "ansHtml"]) if (typeof it[k] === "string") it[k] = fx(it[k]);
  if (Array.isArray(it.opts)) it.opts = it.opts.map(fx);
  (it.fields || []).forEach(f => { for (const k of ["label", "ansHtml"]) if (typeof f[k] === "string") f[k] = fx(f[k]); });
  return it;
};
})();
