/* WikiAula — testi di gen/mat4.js (Matematica, 4ª primaria), in italiano.
   Completo: tutti i generatori di gen/mat4.js. valorpos, aprox, equiv, fracnum, leerdec, dinero, area, angulos, coordenadas,
   cuerpos, media e series si usano anche in 5ª: cambiandoli si cambia anche quella. */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const { il, un, qty, noun, v: vb, cap } = IT;
const S = G.m4 = G.m4 || {};
const iF = (n, d) => n === 1 ? `1/${d}` : il(`${n}/${d}`, { pl: true });      // i 3/4, gli 8/9; 1/4 senza articolo
const con = (p, s) => s.replace(/^il /, { di: "del ", a: "al " }[p]).replace(/^la /, { di: "della ", a: "alla " }[p]).replace(/^l’/, { di: "dell’", a: "all’" }[p]);   // la fontana → alla fontana
const passi = (x, y) => `vado avanti di ${x} a destra e salgo di ${y}`;
const NB = "\u00a0", ty = f => (...a) => IT.tidy(f(...a));      // ty: funzioni dentro un elenco (IT.wrap non le tocca)
const time = (h, m, p) => IT.time(h, m, p);
// Divisione con il resto senza «=» (75 : 12 non è uguale a 6): «75 : 12 fa 6 con il resto di 3»; se è esatta, «72 : 12 = 6»
const divr = (n, c, q, r) => r ? `${n} : ${c} fa ${q} con il resto di ${r}` : `${n} : ${c} = ${q}`;
const alle = p => p === "milioni" ? "ai milioni" : `alle ${p}`, delle = p => p === "milioni" ? "dei milioni" : `delle ${p}`;
const sg = k => [">", "&lt;", "="][k];
const hMin = (h, m) => h && m ? `${h} h e ${m} min` : h ? `${h} h` : `${m} min`;                  // senza «e 0 min» né «0 h e»
const parte = (n, d) => cap(d === 2 ? "la metà" : IT.frac(n, d));                                  // La metà, Un quinto, Tre quinti
const bis = b => b ? " (l’anno è bisestile)" : " (l’anno non è bisestile)";
// I giorni che restano del mese dopo oggi: «restano 31 − 20 = 11 giorni di ottobre»
const restano = (m, L, d) => L - d === 1 ? `resta 1 giorno di ${m}` : `restano ${L} − ${d} = ${L - d} giorni di ${m}`;
const stanghette = f => (`<s>||||</s> `.repeat(Math.floor(f / 5)) + "|".repeat(f % 5)).trim();
const dis = (n, half) => `${qty(n, "disegno")}${half ? " e mezzo" : ""}`;
const DA = { casa: "da casa", scuola: "da scuola", biblioteca: "dalla biblioteca", "centro sportivo": "dal centro sportivo", piazza: "dalla piazza" };
const A = { casa: "a casa", scuola: "a scuola", biblioteca: "alla biblioteca", "centro sportivo": "al centro sportivo", piazza: "alla piazza" };
const T = {
  pos: ["unità", "decine", "centinaia", "unità di migliaia", "decine di migliaia", "centinaia di migliaia", "unità di milioni"],
  // m4.valorpos
  desc_q: p => `Quale numero è <b>${p}</b>?`,
  desc_s: n => `Sommo i valori delle cifre: <b>${n}</b>.`,
  desc2_q: (n, pos) => `Nel numero <b>${n}</b>, quale cifra è nel posto delle ${pos}?`,
  desc2_s: (n, pos, d, v) => `Conto i posti partendo da destra: in ${n}, nel posto delle ${pos} c’è ${il(`<b>${d}</b>`)} (vale ${v}).`,
  // m4.aprox
  redp: ["", "", "", "alle migliaia", "alle decine di migliaia", "alle centinaia di migliaia"],
  red_q: (n, p) => `Arrotonda <b>${n}</b> ${p}.`,
  red_s: (pos, look, up, r) => `Guardo la cifra delle ${pos}: è ${un(look)}. ${up ? "È 5 o più, quindi la cifra alla sua sinistra aumenta di uno" : "È meno di 5, quindi la cifra alla sua sinistra non cambia"}. ${cap(il(look))} e le cifre che seguono diventano zeri: <b>${r}</b>.`,
  // m4.equiv
  eq_q: e => `Completa perché le frazioni siano equivalenti: <b>${e}</b>`,
  eq_s: (a, b, k) => `Moltiplico sopra e sotto per ${k}: ${a}/${b} = <b>${a * k}/${b * k}</b>.`,
  eq2_s: (a, b, k) => `Divido sopra e sotto per ${k}: ${a}/${b} = <b>${a / k}/${b / k}</b>.`,
  eq3_q: f => `Quale frazione è equivalente a <b>${f}</b>?`,
  // m4.fracnum
  objs: [["alunni"], ["libri"], ["euro"], ["chilometri"]],
  fn_q: (n, d, N) => `Calcola <b>${iF(n, d)} di ${N}</b>.`,
  fn2_q: (N, obj, n, d) => `Quanti ${obj} sono ${iF(n, d)} di ${N} ${obj}?`,
  fn_s: (N, d, p, n, r) => n === 1 ? `Divido per il denominatore: ${N} : ${d} = <b>${r}</b>.` : `Divido per il denominatore: ${N} : ${d} = ${p}. Moltiplico per il numeratore: ${p} × ${n} = <b>${r}</b>.`,
  // m4.leerdec
  decp: ["decimi", "centesimi"],
  decp_o: ["Unità", "Decimi", "Centesimi"],
  dv_q: (x, d) => `Nel numero <b>${x}</b>, in quale posto si trova la cifra <b>${d}</b>?`,
  dv_s: (d, p) => `Dopo la virgola, la prima cifra indica i decimi e la seconda i centesimi. ${cap(il(d))} è nel posto dei <b>${p}</b>.`,
  dw_s: x => `I centesimi occupano due posti dopo la virgola: <b>${x}</b>.`,
  dw2_q: (e, c) => `Scrivi in cifre: <b>${qty(e, "unità")} e ${qty(c, "centesimo")}</b>.`,
  dc_q: (a, b) => `Scegli il segno giusto: <b>${a} ☐ ${b}</b>`,
  dc_s: (a, b, k) => `Confronto prima la parte intera, poi i decimi e i centesimi (puoi aggiungere degli zeri: 3,5 = 3,50). <b>${a} ${[">", "&lt;", "="][k]} ${b}</b>.`,
  // m4.dinero
  ti_q: (a, b, c) => `In cartoleria compri uno zaino da ${a} €, un astuccio da ${b} € e un quaderno da ${c} €. Quanto paghi?`,
  ti_s: t => `Sommo i tre prezzi, virgola sotto virgola: <b>${t} €</b>.`,
  vu_q: (p, pay) => `Un gioco costa ${p} € e paghi con una banconota da ${pay} €. Quanto ricevi di resto?`,
  vu_s: (pay, p, r) => `Resto: ${pay} − ${p} = <b>${r} €</b>.`,
  ud_q: (n, p) => `Un biglietto costa ${p} €. Quanto costano ${qty(n, "biglietto")}?`,
  ud_s: (n, p, r) => `${n} × ${p} = <b>${r} €</b>.`,
  // m4.area
  ar_q: "Ogni quadretto misura 1 cm². Qual è l’area della figura colorata, in cm²?",
  ar_s: (n, m) => m ? `È un rettangolo: base × altezza = ${m} = <b>${n} cm²</b>. (Puoi anche contare i quadretti.)` : `Conto i quadretti colorati: <b>${n} cm²</b>.`,
  arr_q: (l, w) => `Qual è l’area di un rettangolo con la base di ${l} cm e l’altezza di ${w} cm, in cm²?`,
  arr_s: (l, w, r) => `Area = base × altezza = ${l} × ${w} = <b>${r} cm²</b>.`,
  // m4.angulos
  ang_q: d => `Di che tipo è un angolo di <b>${d}°</b>?`,
  ang_o: ["Acuto", "Retto", "Ottuso", "Piatto"],
  ang_s: [d => `Misura meno di 90°: è <b>acuto</b>.`, d => `Misura esattamente 90°: è <b>retto</b>.`, d => `Misura più di 90° e meno di 180°: è <b>ottuso</b>.`, d => `Misura 180°, mezzo giro: è <b>piatto</b>.`],
  comp_q: a => `Quanti gradi mancano a un angolo di ${a}° per arrivare a un angolo retto?`,
  comp_s: (a, r) => `Un angolo retto misura 90°: 90 − ${a} = <b>${r}°</b>.`,
  supl_q: a => `Quanti gradi mancano a un angolo di ${a}° per arrivare a un angolo piatto?`,
  supl_s: (a, r) => `Un angolo piatto misura 180°: 180 − ${a} = <b>${r}°</b>.`,
  // m4.coordenadas
  CO: {
    pt: (x, y) => `(${x}; ${y})`,
    sitios: ["la fontana", "il chiosco", "il tesoro", "l’albero grande", "la panchina"],
    coord_q: s => `Guarda la mappa del parco. Quali sono le coordinate ${con("di", s)}?`,
    coord_s: (s, x, y) => `Parto da (0; 0). Per arrivare ${con("a", s)} ${passi(x, y)}: è il punto <b>(${x}; ${y})</b>. Prima si dice di quanto si va a destra e poi di quanto si sale.`,
    hay_q: p => `Guarda la mappa del parco. Che cosa si trova nel punto <b>${p}</b>?`,
    hay_s: (x, y, s) => `Parto da (0; 0), ${passi(x, y)}: in (${x}; ${y}) c’è <b>${s}</b>. Attenzione: (${y}; ${x}) è un altro punto!`,
    mueve_q: (x, y, p, q) => `Sei nel punto (${x}; ${y}). Vai avanti di ${qty(p, "passo")} a destra e sali di ${q}. In quale punto sei adesso?`,
    mueve_s: (x, y, p, q, ex, ey) => `I passi a destra si aggiungono al primo numero: ${x} + ${p} = ${ex}. Quelli in alto si aggiungono al secondo: ${y} + ${q} = ${ey}. Sei in <b>(${ex}; ${ey})</b>.`,
  },
  // m4.cuerpos
  cp_nom: ["un cubo", "un prisma triangolare", "un prisma quadrangolare", "una piramide quadrangolare", "una piramide triangolare", "un prisma esagonale", "una piramide esagonale"],
  cp_w: ["facce", "vertici", "spigoli"],
  cp_q: (w, n) => `${w === "facce" ? "Quante" : "Quanti"} <b>${w}</b> ha ${n}?`,
  cp_s2: (name, k, tipo, n, v) => {
    const base = { 3: "un triangolo", 4: "un quadrato", 6: "un esagono" }[n], pre = tipo === "cubo" ? "Il cubo è un prisma con le basi quadrate (4 lati)." : `La base è ${base} (${n} lati).`;
    const w = ["facce", "vertici", "spigoli"][k], r = `<b>${v[k]} ${w}</b>`;
    const P = [`2 basi e ${n} facce laterali: 2 + ${n} = ${r}`, `${n} vertici su ogni base: ${n} + ${n} = ${r}`, `${n} spigoli su ogni base e ${n} che le uniscono: ${n} + ${n} + ${n} = ${r}`];
    const Y = [`1 base e ${n} triangoli: 1 + ${n} = ${r}`, `${n} vertici sulla base e la punta: ${n} + 1 = ${r}`, `${n} spigoli sulla base e ${n} che salgono fino alla punta: ${n} + ${n} = ${r}`];
    return `${pre} ${(tipo === "piramide" ? Y : P)[k]}.`;
  },
  cr_q: "È un poliedro o un solido rotondo?",
  cr_o: ["Poliedro", "Solido rotondo"],
  cr_s: ["Tutte le sue facce sono poligoni (sono piane): è un <b>poliedro</b>.", "Ha almeno una superficie curva: è un <b>solido rotondo</b>."],
  // m4.media
  media_ctx: [["I punti di un alunno in alcune verifiche (su 10) sono", 3, 10, ["punti", "punto"]], ["I gol segnati da una squadra di calcio in alcune partite sono", 0, 6, ["gol", "gol"]],
    ["I libri che alcuni amici hanno letto quest’anno sono", 1, 15, ["libri", "libro"]], ["Le temperature massime (°C) di alcuni giorni di primavera sono", 12, 28, ["°C"]],
    ["I punti di una squadra di pallacanestro in alcune partite sono", 50, 95, ["punti", "punto"]], ["Le età di alcuni cugini sono", 2, 14, ["anni", "anno"]]],
  media_q: (c, d) => `${c}: ${d}. Qual è la media?`,
  media_s: (sum, t, n, m, u) => `Sommo tutti i dati e divido per quanti sono: (${sum}) : ${n} = ${t} : ${n} = <b>${m}</b> ${m === 1 && u[1] || u[0]}.`,
  // m4.series
  SE: {
    sig_q: s => `Quale numero viene dopo nella successione <b>${s}, …</b>?`,
    falta_q: s => `Quale numero manca nella successione <b>${s}</b>?`,
    regla_q: s => `Qual è la regola della successione <b>${s}, …</b>?`,
    ar_s: (s, d, last, r) => `Da ${s[0]} a ${s[1]} il salto è ${salto(d)}; da ${s[1]} a ${s[2]}, ${salto(d)}; da ${s[2]} a ${s[3]}, ${salto(d)}. La regola è ${d > 0 ? "aggiungere" : "sottrarre"} ${Math.abs(d)}: ${last} ${d > 0 ? "+" : "−"} ${Math.abs(d)} = <b>${r}</b>.`,
    mul_s: (s, m, last, r) => `I salti non sono tutti uguali. Provo a moltiplicare: ${s[0]} × ${m} = ${s[1]}, ${s[1]} × ${m} = ${s[2]}, ${s[2]} × ${m} = ${s[3]}. La regola è moltiplicare per ${m}: ${last} × ${m} = <b>${r}</b>.`,
    falta_s: (s, j, d) => { const [a, b] = j === 1 ? [s[2], s[3]] : [s[j - 2], s[j - 1]], n = Math.abs(d), op = d > 0 ? "+" : "−"; return `Da ${a} a ${b} il salto è ${salto(d)}: la regola è ${d > 0 ? "aggiungere" : "sottrarre"} ${n}. ${s[j - 1]} ${op} ${n} = <b>${s[j]}</b>. Controllo: ${s[j]} ${op} ${n} = ${s[j + 1]} ✔.`; },
    rsum: d => `Aggiungere ${d}`,
    rres: d => `Sottrarre ${d}`,
    rmul: m => `Moltiplicare per ${m}`,
    rsum_s: (s, d) => `Da ${s[0]} a ${s[1]} il salto è ${salto(d)}, e anche da ${s[1]} a ${s[2]}: è sempre lo stesso. La regola è <b>${d > 0 ? "aggiungere" : "sottrarre"} ${Math.abs(d)}</b>.`,
    rmul_s: (s, m) => `Da ${s[0]} a ${s[1]} e da ${s[1]} a ${s[2]} i salti sono diversi, quindi non si aggiunge sempre lo stesso numero. Ma ${s[0]} × ${m} = ${s[1]} e ${s[1]} × ${m} = ${s[2]}: la regola è <b>moltiplicare per ${m}</b>.`,
    // [uno, più di uno, che cosa si conta, il primo è femminile?, che cosa si conta è femminile?]
    crece: [[["tavolo", "tavoli", "sedie", false, true], 4, 2], [["triangolo", "triangoli", "stuzzicadenti", false, false], 3, 2], [["quadrato", "quadrati", "stuzzicadenti", false, false], 4, 3], [["vagone", "vagoni", "ruote", false, true], 6, 4]],
    crece_q: ([u, w, c, , fc], f, s, n) => `Con 1 ${u} ci sono ${f} ${c}, con 2 ${w} ce ne sono ${f + s} e con 3 ${w} ce ne sono ${f + 2 * s}. Se si continua così, ${fc ? "quante" : "quanti"} ${c} ci saranno con ${n} ${w}?`,
    crece_s: ([u, , c], f, s, n) => `Ogni ${u} in più aggiunge ${s} ${c}. Il primo ne ha ${f} e gli altri ${n - 1} (${n} − 1) ne aggiungono ${s} ciascuno: ${f} + ${n - 1} × ${s} = ${f} + ${(n - 1) * s} = <b>${f + (n - 1) * s}</b> ${c}.`,
  },
  // nomi di persona di m4.combinados e m4.dospasos
  nombres: ["Lucia", "Enea", "Sara", "Leo", "Nora", "Matteo", "Alba", "Omar", "Irene", "Bruno", "Aisha", "Ettore", "Mei", "Daniele"],
  // m4.millones (e le domande di m4.grandes)
  valor_q: (n, d) => `Nel numero <b>${n}</b>, quanto vale la cifra <b>${d}</b>?`,
  valor_s: (d, pos, v) => `${cap(il(d))} è nel posto delle ${pos}, quindi vale <b>${v}</b>.`,
  letras_q: w => `Scrivi in cifre: <b>${w}</b>.`,
  letras2_q: n => `Come si legge il numero <b>${n}</b>?`,
  letras_s: (w, n) => `<b>${n}</b> si legge <b>${w}</b>.`,
  // m4.romanos — parts: [[valore, romano, si sottrae?], …] per ordini (migliaia, centinaia, decine, unità)
  rom_q: r => `Quale numero si scrive <b>${r}</b> in numeri romani?`,
  rom2_q: n => `Scrivi <b>${n}</b> in numeri romani.`,
  rom_hint: "Usa le lettere I, V, X, L, C, D e M.",
  rom_s: (r, n, parts) => {
    const sub = parts.filter(p => p[2]).map(([v, ro]) => { const u = 10 ** (String(v).length - 1); return `${ro} = ${v / u === 4 ? 5 * u : 10 * u} − ${u} = ${v}`; });
    if (parts.length === 1) return sub.length ? `Una lettera più piccola davanti a una più grande si sottrae: ${sub[0]}. <b>${r} = ${n}</b>.` : `<b>${r} = ${n}</b>.`;
    return `Separo gli ordini: ${parts.map(p => p[1]).join(" + ")} = ${parts.map(p => p[0]).join(" + ")} = <b>${n}</b>.${sub.length ? ` (Se una lettera più piccola sta davanti a una più grande, si sottrae: ${sub.join("; ")}.)` : ""}`;
  },
  rom2_s: (r, n, parts) => {
    const piece = ([v, ro, s]) => { if (!s) return `${v} = ${ro}`; const u = 10 ** (String(v).length - 1); return `${v} = ${v / u === 4 ? 5 * u : 10 * u} − ${u} = ${ro}`; };
    return parts.length === 1 ? `${piece(parts[0]).slice(0, -r.length)}<b>${r}</b>.` : `Separo gli ordini: ${n} = ${parts.map(p => p[0]).join(" + ")}.<br>${parts.map(piece).join("; ")}.<br>Unisco i pezzi: <b>${r}</b>.`;
  },
  op_q: e => `Calcola <b>${e}</b>.`,
  // m4.mult3 — rows: [cifra di sotto, posto (0 unità, 1 decine, 2 centinaia), prodotto già al suo posto]
  mult_s: (top, bot, rows, r, sw, N) => {
    const ord = ["unità", "decine", "centinaia"];
    const ln = rows.map(([c, i, p]) => !c ? `${N(top)} × 0 ${ord[i]} = 0: salto la riga` : i === 0 ? `${N(top)} × ${c} = ${N(p)} (comincio dalle unità)` : `${N(top)} × ${c} = ${N(p / 10 ** i)} (comincio dalle ${ord[i]}: sono ${N(p)})`);
    const sum = rows.filter(x => x[0]).map(x => N(x[2]));
    return `${sw ? `Metto in alto il numero con più cifre: ${N(top)} × ${N(bot)}.<br>` : ""}${ln.join("<br>")}<br>${sum.length > 1 ? `Sommo: ${sum.join(" + ")} = <b>${N(r)}</b>.` : `Risultato: <b>${N(r)}</b>.`}`;
  },
  // m4.jerarquia
  jer_q: e => `Calcola <b>${e}</b>.`,
  jer_s: (pasos, r, par) => `${par ? "Prima la parentesi" : "Prima le moltiplicazioni e le divisioni, poi le addizioni e le sottrazioni"}: ${pasos} = <b>${r}</b>.`,
  JE: {
    lead: { md: "Prima le moltiplicazioni e le divisioni, poi le addizioni e le sottrazioni", par: "Prima la parentesi", lr: "Ci sono solo addizioni e sottrazioni, quindi si calcola da sinistra a destra",
      mdlr: "Prima la moltiplicazione; poi l’addizione e la sottrazione, da sinistra a destra", pmd: "Prima la parentesi, poi la moltiplicazione e alla fine la sottrazione", mdiz: "La divisione e la moltiplicazione sono dello stesso livello, quindi si calcola da sinistra a destra" },
    s: (k, st) => `${T.JE.lead[k]}:<br>${st.slice(0, -1).join("<br>")}${st.length > 1 ? "<br>" : ""}${st[st.length - 1].replace(/= (\d+)$/, "= <b>$1</b>")}.`,
  },
  // m4.combinados e m4.dospasos
  cb_q: [
    (N, n, p, m, q) => `${N} compra ${n} libri da ${p} € l’uno e ${m} quaderni da ${q} € l’uno. Quanto paga in tutto?`,
    (c, per, v) => `Un negozio riceve ${c} casse con ${per} bottiglie ciascuna e vende ${v} bottiglie. Quante bottiglie restano?`,
    (N, d, s) => `${N} legge ${d} minuti al giorno. Quanti minuti legge in ${s} settimane?`,
    (t, p, e) => `Un gruppo ha ${t} € per una gita. Servono ${p} biglietti da ${e} € l’uno. Quanti euro avanzano?`],
  cb_s: [
    (n, p, m, q, a, b, t) => `Libri: ${n} × ${p} = ${a} €. Quaderni: ${m} × ${q} = ${b} €. In tutto: ${a} + ${b} = <b>${t} €</b>.`,
    (c, per, t, v, r) => `Bottiglie in tutto: ${c} × ${per} = ${t}. Ne ${vb(r, "resta", "restano")} ${t} − ${v} = <b>${r}</b> ${noun("bottiglia", r)}.`,
    (d, w, s, r) => `Una settimana: ${d} × 7 = ${w} minuti. In ${s} settimane: ${w} × ${s} = <b>${r} minuti</b>.`,
    (p, e, g, t, r) => `Spendono ${p} × ${e} = ${g} €. Avanzano ${t} − ${g} = <b>${r} €</b>.`],
  // m4.div2 e m4.div2c — steps: i passi di longDiv (gen/mat4.js), con il metodo della lezione (prendo, copro, moltiplico, resto, abbasso)
  div_q: (D, d) => `Fai la divisione <b>${D} : ${d}</b>.`,
  div_f: ["Quoziente", "Resto"],
  div_s: (D, d, q, r, steps, N) => {
    const ln = steps.map((s, j) => {
      const head = s.k === "toma" ? `Prendo ${N(s.cur)}${s.short !== null ? ` (${il(N(s.short))} non basta, è minore di ${d})` : ""}.` : `Abbasso ${il(steps[j - 1].next)}: ${N(s.cur)}.`;
      if (s.cero) return `${head} ${cap(il(d))} sta ${il(N(s.cur), { p: "in" })}? No: scrivo <b>0</b> nel quoziente.`;
      const t = `Tentativo: copro ${il(d % 10)} e ${il(s.cur % 10)}: ${N(s.hi)} : ${s.lo} fa ${s.t0}${s.t0 >= 10 ? ", più di 9: comincio da 9" : ""}`;
      const mul = `${d} × ${s.q} = ${N(s.p)}; ${N(s.cur)} − ${N(s.p)} = ${s.rest}.`;
      if (s.start === s.q) return `${head} ${t}. ${mul}`;
      const over = `, ma ${d} × ${s.start} = ${N(d * s.start)} è troppo.`;
      if (s.start - s.q === 1) return `${head} ${t}${over} Provo con ${s.q}: ${mul}`;
      return `${head} ${t}${over} Scendo fino a ${s.q} (con ${s.q + 1}, ${d} × ${s.q + 1} = ${N(d * (s.q + 1))}: è ancora troppo): ${mul}`;
    });
    return `${ln.join("<br>")}<br>Quoziente <b>${q}</b>, resto <b>${r}</b>. Controllo: ${d} × ${q}${r ? ` + ${r}` : ""} = ${N(D)}.`;
  },
  // m4.propdiv
  pd_q0: (D, d, q, D2, d2) => `Sai che ${D} : ${d} = ${q}. Quanto fa <b>${D2} : ${d2}</b>?`,
  pd_s0: (m, q) => `Il dividendo e il divisore sono moltiplicati per lo stesso numero, ${m}: il quoziente non cambia. È <b>${q}</b>.`,
  pd_s1: (f, r) => `Per dividere per ${f} ${f === 10 ? "si toglie uno zero" : "si tolgono due zeri"} alla fine: <b>${r}</b>.`,
  pd_q2: (d, q, r) => `In una divisione il divisore è ${d}, il quoziente ${q} e il resto ${r}. Qual è il dividendo?`,
  pd_s2: (d, q, r, D) => `Con la prova della divisione: dividendo = divisore × quoziente + resto = ${d} × ${q} + ${r} = ${d * q} + ${r} = <b>${D}</b>.`,
  pd_s3: (z, D2, b, r, d, D) => `${D} e ${d} finiscono con degli zeri: ne cancello ${z === 1 ? "uno" : "due"} in ogni numero (vuol dire dividere tutti e due per ${z === 1 ? 10 : 100}). Diventa ${D2} : ${b} = <b>${r}</b>.`,
  // m4.probdiv
  bus_q: (n, c) => `${n} alunni vanno in gita con dei pullman da ${c} posti. Quanti pullman servono, come minimo?`,
  bus_s: (n, c, q, r, b) => `${divr(n, c, q, r)}. ${r ? `Con ${q} pullman ${r === 1 ? "resterebbe a terra 1 alunno" : `resterebbero a terra ${r} alunni`}: ne serve uno in più, cioè <b>${b}</b> pullman.` : `Ci stanno tutti e non resta nessun posto libero: servono <b>${b}</b> pullman.`}`,
  cajas_q: (n, per) => `Ci sono ${n} uova e ogni cartone ne contiene ${per}. Quanti cartoni si riempiono?`,
  cajas_s: (n, per, q, r) => `${divr(n, per, q, r)}. Si riempiono <b>${q}</b> cartoni${r ? ` e ${vb(r, "avanza", "avanzano")} ${qty(r, "uovo")}` : ""}.`,
  precio_q: (t, p) => `Con ${t} € compri alcune magliette da ${p} € l’una e non ti avanza niente. Quante magliette compri?`,
  precio_s: (t, p, r) => `${t} : ${p} = <b>${r}</b> magliette.`,
  PV: {
    precio_s: (t, p, m) => `Qui si raggruppa: cerco quante volte ${p} € stanno in ${t} €. ${t} : ${p} = <b>${m}</b> magliette (${p} × ${m} = ${t}).`,
    max_q: (t, p) => `Hai ${t} € e compri tutte le magliette da ${p} € che puoi. Quante magliette compri?`,
    max_s: (t, p, m, r) => `${divr(t, p, m, r)}. Con ${r} € non puoi comprare un’altra maglietta: il resto avanza e compri <b>${m}</b> magliette.`,
    cuerda_q: (n, t) => `Abbiamo ${n} m di corda e tagliamo pezzi da ${t} m. Quanti metri di corda avanzano?`,
    cuerda_s: (n, t, q, r) => `${divr(n, t, q, r)}. Otteniamo ${q} pezzi, ma la domanda chiede quello che avanza: il resto, <b>${r} m</b>. Controllo: ${t} × ${q} + ${r} = ${n}.`,
    rep: [["figurine", "amici", true], ["biglie", "bambini", true], ["adesivi", "compagni", false], ["caramelle", "cugini", true]],
    rep_q: (n, c, k, w, fem) => `${n} ${c} si dividono in parti uguali tra ${k} ${w}. ${fem ? "Quante" : "Quanti"} ${c} riceve ciascuno?`,
    rep_s: (n, k, q, r, c) => `Qui si distribuisce: cerco quanto tocca a ciascuno. ${divr(n, k, q, r)}. Ciascuno riceve <b>${q}</b> ${c}${r ? ` (${r === 1 ? "ne avanza 1, che non basta" : `ne avanzano ${r}, che non bastano`} per tutti)` : ""}.`,
  },
  // m4.compfr, m4.sumafr
  cf_q: (a, b, c, d) => `Scegli il segno giusto: <b>${a}/${b} ☐ ${c}/${d}</b>`,
  cf_s1: (a, b, c, k) => `Il denominatore è lo stesso: confronto i numeratori. <b>${a}/${b} ${sg(k)} ${c}/${b}</b>.`,
  cf_s2: (a, b, c, d, m, l, r, k) => `Le scrivo con lo stesso denominatore, ${m}: ${a}/${b} = ${l}/${m} e ${c}/${d} = ${r}/${m}. Poiché ${l} ${sg(k)} ${r}: <b>${a}/${b} ${sg(k)} ${c}/${d}</b>.`,
  frac_hint: "Scrivi la frazione con una barra, per esempio 7/5.",
  sf_s: (a, b, d, n, add) => `Il denominatore è lo stesso: ${add ? "sommo" : "sottraggo"} i numeratori e lascio il denominatore. ${a} ${add ? "+" : "−"} ${b} = ${n}. Risultato: <b>${n}/${d}</b>.`,
  // m4.mixtos (in questa classe il numero misto si dice «1 e 5/8»; attaccato solo nelle formule)
  mx_q: (n, d) => `Scrivi <b>${n}/${d}</b> come numero misto (interi e frazione con denominatore ${d}).`,
  mx_f: ["Interi", "Numeratore"],
  mx_s: (n, d, e, r) => `${divr(n, d, e, r)}: il quoziente sono gli interi e il resto è il numeratore. Quindi ${n}/${d} = <b>${e} e ${r}/${d}</b>.`,
  mx2_q: (e, r, d) => `Scrivi il numero misto <b>${e} e ${r}/${d}</b> come frazione.`,
  mx2_s: (e, d, r, n) => `Un intero è uguale a ${d}/${d}: ${e} × ${d} + ${r} = ${n}. Risultato: <b>${n}/${d}</b>.`,
  // m4.decimas e m4.fracdec
  grid_q: "La griglia ha 100 quadretti. Quale numero decimale rappresenta la parte colorata?",
  grid_s: (n, x) => `${vb(n, "C’è 1 quadretto colorato", `Ci sono ${n} quadretti colorati`)} su 100: ${qty(n, "centesimo")} = <b>${x}</b>.`,
  fd_q: (n, d) => `Scrivi <b>${n}/${d}</b> come numero decimale.`,
  fd_s: (n, d, x) => `${d === 10 ? "Decimi: una cifra" : "Centesimi: due cifre"} dopo la virgola. ${n}/${d} = <b>${x}</b>.`,
  df_q: x => `Scrivi <b>${x}</b> come frazione con denominatore 100.`,
  df_s: (x, n) => `${x} ${vb(n, "è", "sono")} ${qty(n, "centesimo")}: <b>${n}/100</b>.`,
  dw_q: x => `Scrivi il numero <b>${x}</b> (puoi usare la virgola).`,
  FD: {
    grid_s: (n, col, su, x) => col ? `${col === 1 && !su ? "C’è" : "Ci sono"} ${qty(col, "colonna")} da 10 (${qty(col, "decimo")})${su ? ` e ${vb(su, "1 quadretto sciolto", `${su} quadretti sciolti`)} (${qty(su, "centesimo")})` : ""}: ${qty(n, "centesimo")} = <b>${x}</b>.` : `${vb(su, "C’è 1 quadretto sciolto", `Ci sono ${su} quadretti sciolti`)} (${qty(su, "centesimo")}) e nessuna colonna intera (0 decimi): <b>${x}</b>.`,
    dec_s: (n, x) => `${n}/10 ${vb(n, "è", "sono")} ${qty(n, "decimo")}: la cifra ${n} va subito dopo la virgola. <b>${x}</b>.`,
    cent_s: (n, d, c, x) => `${n}/100 ${vb(n, "è", "sono")} ${qty(n, "centesimo")}, cioè ${qty(d, "decimo")} e ${qty(c, "centesimo")}. Dopo la virgola, prima i decimi (${d}) e poi i centesimi (${c}): <b>${x}</b>.`,
    df_s: (x, d, c, n) => `In ${x} ci sono ${qty(d, "decimo")} e ${qty(c, "centesimo")}. Ogni decimo vale 10 centesimi: ${d} × 10 + ${c} = ${qty(n, "centesimo")}. <b>${n}/100</b>.`,
  },
  // m4.sumadec: in colonna, come la lezione. A, B, Rr in centesimi; sottrazione con il prestito, anche quando il posto accanto è 0
  sd_s: (add, r) => `Scrivo i numeri con le virgole una sotto l’altra (unità sotto unità, decimi sotto decimi…), ${add ? "sommo" : "sottraggo"} come al solito e metto la virgola allo stesso posto: <b>${r}</b>.`,
  SD: {
    s: (add, A, B, Rr, pad) => {
      const f = v => `${Math.floor(v / 100)},${String(v % 100).padStart(2, "0")}`, dg = (v, i) => Math.floor(v / 10 ** i) % 10;
      const uno = ["centesimo", "decimo", "unità", "decina", "centinaio"], nom = uno.map(w => noun(w, 2)), L = [`${pad ? "Aggiungo gli zeri e metto" : "Metto"} le virgole una sotto l’altra: ${f(A)} ${add ? "+" : "−"} ${f(B)}`];
      const ncol = Math.max(String(Math.max(A, B)).length, 3);
      if (add) {
        let c = 0;
        for (let i = 0; i < ncol; i++) { const a = dg(A, i), b = dg(B, i), s = a + b + c; L.push(`${cap(nom[i])}: ${a} + ${b}${c ? " + 1" : ""} = ${s}${s >= 10 ? `: scrivo ${s - 10} e riporto 1` : ""}`); c = s >= 10 ? 1 : 0; }
        if (c) L.push(`${cap(nom[ncol])}: scrivo l’1 che ho riportato`);
      } else {
        const D = Array.from({ length: ncol }, (_, i) => dg(A, i)), st = [];   // st: "p" ha prestato 1, "9" è diventato 9
        for (let i = 0; i < ncol; i++) {
          const a = D[i], b = dg(B, i), testa = `${cap(nom[i])}: ${st[i] === "p" ? `${!a ? "non ne restano" : a === 1 ? "ne resta 1" : `ne restano ${a}`}, e ` : st[i] === "9" ? "ora sono 9, e " : ""}`;
          if (i === ncol - 1 && i > 2 && !a && !b) { L.push(`${cap(nom[i])}: non ne ${i === 3 ? "resta nessuna" : "resta nessuno"}`); break; }
          if (a >= b) { L.push(`${testa}${a} − ${b} = ${a - b}`); continue; }
          let j = i + 1; while (!D[j]) j++;
          D[j]--; st[j] = "p";
          const mid = []; for (let k = j - 1; k > i; k--) { D[k] = 9; st[k] = "9"; mid.push(`9 ${nom[k]}`); }
          const vuoti = []; for (let k = i + 1; k < j; k++) vuoti.push(nom[k]);
          L.push(`${testa}${a} − ${b} non si può${vuoti.length ? `, e non ci sono ${IT.and(vuoti, "né")}` : ""}. Prendo in prestito 1 ${uno[j]}${mid.length ? ` e ${j === 1 || j === 4 ? "lo" : "la"} cambio con ${IT.and(mid.concat(`10 ${nom[i]}`))}` : ""}: ${a + 10} − ${b} = ${a + 10 - b}`);
        }
      }
      return `${L.join("<br>")}<br>Abbasso la virgola: <b>${f(Rr)}</b>.`;
    },
  },
  // m4.decleer
  DL: {
    dw_s: (e, c, d, u, x) => `Le unità (${e}) vanno prima della virgola. ${qty(c, "centesimo")} ${vb(c, "è", "sono")} ${qty(d, "decimo")} e ${qty(u, "centesimo")}: dopo la virgola, prima i decimi (${d}) e poi i centesimi (${u}). <b>${x}</b>.`,
    igual_s: (a, b, t) => `${a} e ${b} hanno la stessa parte intera e ${qty(t, "decimo")}; ${qty(t, "decimo")} ${vb(t, "è uguale", "sono uguali")} a ${t}0 centesimi. Uno zero alla fine della parte decimale non cambia il numero: <b>${a} = ${b}</b>.`,
    ent_s: (a, b, ea, eb, s) => `Confronto prima la parte intera: ${ea} ${s} ${eb}. Basta così, non serve guardare altro (anche se uno dei due ha più cifre): <b>${a} ${s} ${b}</b>.`,
    dec_s: (e, da, db, a, b, s) => `La parte intera è uguale (${e}). Confronto i decimi: ${da[0]} e ${db[0]}.${da[0] !== db[0] ? "" : ` Sono uguali: confronto i centesimi, ${da[1]} e ${db[1]}.`} Quindi <b>${a} ${s} ${b}</b>. (Se ti aiuta, scrivi tutti e due i numeri con due cifre dopo la virgola.)`,
  },
  // m4.euros
  EU: {
    ti_s: (a, b, c, ab, t) => `Con le virgole una sotto l’altra: ${a} + ${b} = ${ab}; ${ab} + ${c} = <b>${t} €</b>.`,
    // J: salti [da, a, centesimi, importo]
    vu_s: (J, r, pay, p) => `Conto in avanti dal prezzo fino a ${pay} €:<br>${J.map(([u, v, c, e]) => `Da ${u} a ${v}: ${c < 100 ? qty(c, "centesimo") : `${e} €`}`).join("<br>")}<br>Resto: ${J.length > 1 ? `${J.map(j => j[3]).join(" + ")} = ` : ""}<b>${r} €</b>.`,
    ud_s: (n, p, c, t, e, ct, r) => `Trasformo in centesimi: ${p} € = ${c} centesimi. ${c} × ${n} = ${t} centesimi = ${qty(e, "euro")}${ct ? ` e ${qty(ct, "centesimo")}` : ""} = <b>${r} €</b>.`,
  },
  // m4.longitud, m4.masacap, m4.convlong, m4.convmasa
  cv_q: (v, a, b) => `Trasforma <b>${v}${NB}${a}</b> in <b>${b}</b>.`,
  cv_s: (a, b, f, mul, v, r) => `Da ${a} a ${b} si ${mul ? "moltiplica" : "divide"} per ${f} (ogni gradino vale 10): ${v}${NB}${a} = <b>${r}${NB}${b}</b>.`,
  cv4_s: (a, b, k, down, chain, f, v, r) => `Da ${a} a ${b} ${down ? "scendo" : "salgo"} ${qty(k, "gradino")} (${chain}): ${down ? "moltiplico" : "divido"} per ${k > 1 ? `${Array(k).fill(10).join(" × ")} = ` : ""}${f}. ${v} ${down ? "×" : ":"} ${f} = <b>${r}${NB}${b}</b>.`,
  dos_q: (a, big, b, small) => `Quanti <b>${small}</b> sono <b>${a}${NB}${big} e ${b}${NB}${small}</b>?`,
  dos_s: (a, big, b, small, f, A, r) => `Trasformo l’unità più grande in quella più piccola: ${a}${NB}${big} = ${a} × ${f} = ${A}${NB}${small}. Sommo: ${A} + ${b} = <b>${r}${NB}${small}</b>.`,
  tkg_s: (down, a, A) => down ? `1 t = 1000 kg: moltiplico per 1000. ${a} × 1000 = <b>${A} kg</b>.` : `1 t = 1000 kg: divido per 1000. ${A} : 1000 = <b>${a} t</b>.`,
  par_q: (n, small, big) => `Scrivi <b>${n}${NB}${small}</b> in ${big} e ${small}.`,
  par_s: (n, small, big, f, q, qf, r) => `1${NB}${big} = ${f}${NB}${small}. ${n}${NB}${small} = ${qf}${NB}${small} + ${r}${NB}${small} = <b>${q}${NB}${big} e ${r}${NB}${small}</b>.`,
  recip: [["Una bottiglia"], ["Una caraffa"], ["Una tanica"]],
  vasos_q: (rec, l, v) => `${rec} contiene ${qty(l, "litro")} d’acqua. Quanti bicchieri da ${v} mL si riempiono?`,
  vasos_s: (l, ml, v, n) => `Trasformo i litri in millilitri: ${l} L = ${l} × 1000 = ${ml} mL. ${ml} : ${v} = <b>${n}</b> bicchieri.`,
  // m4.tiempo
  tmin_q: (h, m) => `Quanti minuti sono <b>${hMin(h, m)}</b>?`,
  tmin_s: (h, m, r) => `Un’ora ha 60 minuti: ${h} × 60${m ? ` + ${m}` : ""} = <b>${r} minuti</b>.`,
  tseg_q: (m, s) => `Quanti secondi sono <b>${m} min${s ? ` e ${s} s` : ""}</b>?`,
  tseg_s: (m, s, r) => `Un minuto ha 60 secondi: ${m} × 60${s ? ` + ${s}` : ""} = <b>${r} secondi</b>.`,
  thm_q: t => `Scrivi <b>${t} minuti</b> in ore e minuti.`,
  hm_f: ["Ore", "Minuti"],
  thm_s: (t, h, m) => `Un’ora ha 60 minuti: ${divr(t, 60, h, m)}. Quindi ${t} minuti sono <b>${hMin(h, m)}</b>.`,
  tdur_q: (h1, m1, h2, m2) => `Un treno parte ${time(h1, m1, "a")} e arriva ${time(h2, m2, "a")}. Quanto dura il viaggio?`,
  // a salti, come la lezione: fino all’ora in punto, le ore intere e i minuti che mancano
  tdur_s: (h, m, h1, m1, h2, m2) => {
    const s = m1 ? h1 + 1 : h1, a = m1 ? 60 - m1 : 0, H = h2 - s, L = [], tratto = (x, y, z, w) => cap(`${time(x, y, "da")} ${time(z, w, "a")}`);
    if (a) L.push(`${tratto(h1, m1, s, 0)}: ${a} min`);
    if (H) L.push(`${tratto(s, 0, h2, 0)}: ${H} h`);
    if (m2) L.push(`${tratto(h2, 0, h2, m2)}: ${m2} min`);
    if (a && m2) L.push(a + m2 >= 60 ? `Minuti: ${a} + ${m2} = ${a + m2} min = ${hMin(1, a + m2 - 60)}` : `Minuti: ${a} + ${m2} = ${a + m2} min`);
    const mix = a && m2 && a + m2 >= 60 && H ? `${H} h + ${hMin(1, a + m2 - 60)} = ` : "";
    return `${L.join("<br>")}<br>In tutto: ${mix}<b>${hMin(h, m)}</b>.`;
  },
  // m4.calendario
  CL: {
    dias: ["lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato", "domenica"],
    letras: ["L", "M", "M", "G", "V", "S", "D"],
    inicio: 0,   // il foglio del calendario comincia da lunedì (indice di «dias»)
    meses: ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"],
    dentro_q: (w, n) => `Oggi è ${w}. Che giorno della settimana sarà tra ${n} giorni?`,
    dentro_s: (w, n, q, r, w2) => `${n} = ${q} × 7${r ? ` + ${r}` : ""}. Tra ${q === 1 ? "7 giorni" : `${7 * q} giorni (${q} settimane)`} sarà di nuovo ${r ? `${w}, e con ${r === 1 ? "un altro giorno" : `altri ${r} giorni`} si arriva a <b>${w2}</b>` : `<b>${w2}</b>`}.`,
    entre_q: (d1, m1, d2, m2, y, feb) => `Oggi è ${IT.day(d1, m1)}${feb ? ` ${y}` : ""}. Quanti giorni mancano ${IT.day(d2, m2, "a")}?`,
    entre_s: (m1, L, d1, d2, m2, b) => `${cap(m1)} ha ${L} giorni${m1 === "febbraio" ? bis(b) : ""}: dopo oggi ${restano(m1, L, d1)} (${L - d1 === 1 ? il(L) : `${il(d1 + 1, { p: "da" })} ${il(L, { p: "a" })}`}). Poi ${qty(d2, "giorno")} di ${m2}: ${L - d1} + ${d2} = <b>${L - d1 + d2} giorni</b>.`,
    entre2_s: (m1, L, d1, m2, L2, b2, d2, m3, b1) => `${cap(m1)} ha ${L} giorni${b1 === null ? "" : bis(b1)}: dopo oggi ${restano(m1, L, d1)}.<br>${cap(m2)} intero: ${L2} giorni${b2 === null ? "" : bis(b2)}.<br>Poi ${qty(d2, "giorno")} di ${m3}.<br>${L - d1} + ${L2} + ${d2} = <b>${L - d1 + L2 + d2} giorni</b>.`,
    bis_q: "Quale di questi anni è bisestile?",
    bis_s: y => `Gli anni bisestili arrivano ogni 4 anni: ${[y - 8, y - 4, y, y + 4].join(", ")}… Nell’elenco c’è solo il <b>${y}</b>.`,
    sera_q: y => `Il ${y} è un anno bisestile?`,
    sino: ["Sì", "No"],
    sera_s: (y, b, list) => `Gli anni bisestili vanno di 4 in 4 (…, ${list}, …) e il ${y} ${b ? "è uno di questi: <b>sì</b>, è bisestile e febbraio ha 29 giorni" : "non è uno di questi: <b>no</b>, non è bisestile e febbraio ha 28 giorni"}.`,
    trim_q: n => `Quanti mesi sono ${n} trimestri?`,
    trim_s: n => `Un trimestre dura 3 mesi: ${n} × 3 = <b>${3 * n} mesi</b>.`,
    sem_q: n => `Quanti mesi sono ${n} semestri?`,
    sem_s: n => `Un semestre è metà anno, 6 mesi: ${n} × 6 = <b>${6 * n} mesi</b>.`,
    // l’italiano non ha una parola di uso comune per la «quincena»: si dice «quindici giorni»
    quin_q: n => `Quanti giorni sono ${n} periodi di quindici giorni?`,
    quin_s: n => `Ogni periodo dura 15 giorni: ${n} × 15 = <b>${15 * n} giorni</b>.`,
    medio_q: n => `Quanti mesi sono ${n} anni e mezzo?`,
    medio_s: n => `${n} anni sono ${n} × 12 = ${12 * n} mesi e mezzo anno sono 6 mesi: ${12 * n} + 6 = <b>${12 * n + 6} mesi</b>.`,
    dec_q: n => `Quanti decenni sono ${n} secoli?`,
    dec_s: n => `Un secolo dura 100 anni, cioè 10 decenni: ${n} × 10 = <b>${10 * n} decenni</b>.`,
    sig_q: n => `Quanti anni sono ${n} secoli?`,
    sig_s: n => `Un secolo dura 100 anni: ${n} × 100 = <b>${100 * n} anni</b>.`,
    ordT: ["primo", "secondo", "terzo", "quarto"],
    trimd_q: (t, y) => `Quanti giorni ha il ${t} trimestre del ${y}?`,
    trimd_s: (ms, ds, tot, b, y) => `Il trimestre è formato da ${IT.and(ms)}.${b === null ? "" : ` Il ${y} ${b ? "è bisestile: febbraio ha 29 giorni" : "non è bisestile: febbraio ha 28 giorni"}.`} ${ds.join(" + ")} = <b>${tot} giorni</b>.`,
    hoja_q: (d, w, d2, m) => `Nel foglio del calendario, ${IT.day(d, m)} (cerchiato) è ${w}. Che giorno della settimana è ${il(d2)}?`,
    hoja_s: (d, d2, add, w) => `${d2} − ${d} = ${add}: ${add === 7 ? "esattamente una settimana" : `esattamente ${add / 7} settimane`} dopo. Se aggiungi 7, arrivi allo stesso giorno della settimana (la casella proprio sotto): è <b>${w}</b>.`,
    cuantos_q: (d, w, m, y) => `${cap(IT.day(d, m))} ${y} è ${w}. ${cap(IT.det("quanto", w, 2))} ${noun(w, 2)} ci sono in quel mese?`,
    cuantos_s: (w, list, n, L) => `Il mese ha ${L} giorni. Aggiungendo e togliendo 7 trovo ${IT.np(w, { det: "tutto", pl: true })}: ${list}. Sono <b>${n}</b>.`,
  },
  // m4.angulos (somma nel triangolo), m4.triangulos, m4.cuadri
  tri3_q: (a, b) => `Due angoli di un triangolo misurano ${a}° e ${b}°. Quanti gradi misura il terzo?`,
  tri3_s: (a, b, r) => `La somma dei tre angoli di un triangolo è 180°: 180 − ${a} − ${b} = <b>${r}°</b>.`,
  tri_q: a => `Gli angoli di un triangolo misurano ${IT.and(a.split(", "))}. Che tipo di triangolo è, in base agli angoli?`,
  tri_o: ["Acutangolo", "Rettangolo", "Ottusangolo"],
  tri_s: ["I tre angoli sono acuti: è <b>acutangolo</b>.", "Ha un angolo retto: è <b>rettangolo</b>.", "Ha un angolo ottuso: è <b>ottusangolo</b>."],
  trl_q: l => `I lati di un triangolo misurano ${IT.and(l)}. Che tipo di triangolo è, in base ai lati?`,
  trl_o: ["Equilatero", "Isoscele (solo due lati uguali)", "Scaleno"],
  trl_s: [L => `Confronto i lati: misurano tutti e tre ${L[0]} cm, sono uguali: è <b>equilatero</b>.`,
    L => { const s = L.slice().sort((p, q) => p - q), eq = s[0] === s[1] ? s[0] : s[2], ot = s[0] === s[1] ? s[2] : s[0]; return `Confronto i lati: due sono uguali (${eq} cm) e uno è diverso (${ot} cm): è <b>isoscele</b>.`; },
    L => `Confronto i lati: ${IT.and(L.map(x => x + " cm"))}, tutti e tre diversi: è <b>scaleno</b>.`],
  cu_q: "Qual è il nome <b>più preciso</b> di questo quadrilatero?",
  cu_o: ["Quadrato", "Rettangolo", "Rombo", "Parallelogramma qualunque", "Trapezio (non parallelogramma)", "Quadrilatero qualunque"],
  cu_s: ["4 lati uguali e 4 angoli retti: è un <b>quadrato</b>. (È anche un rettangolo e un rombo, ma «quadrato» dice di più.)", "4 angoli retti, ma i lati non sono tutti uguali: è un <b>rettangolo</b>.", "4 lati uguali, ma gli angoli non sono retti: è un <b>rombo</b>.",
    "I lati opposti sono paralleli e uguali, ma i quattro lati non sono tutti uguali e non ci sono angoli retti: è un <b>parallelogramma qualunque</b>.", "Solo due lati sono paralleli: è un <b>trapezio</b>.", "Nessun lato è parallelo a un altro: è un <b>quadrilatero qualunque</b>."],
  cu2_q: "A quale gruppo appartiene questo quadrilatero?",
  cu2_o: ["Parallelogramma", "Trapezio (non parallelogramma)", "Quadrilatero qualunque"],
  cu2_s: ["I lati opposti sono paralleli a due a due: è un <b>parallelogramma</b>.", "Ha solo una coppia di lati paralleli: è un <b>trapezio</b>.", "Non ha lati paralleli: è un <b>quadrilatero qualunque</b>."],
  cp_s: (n, v) => `${cap(n)} ha <b>${v[0]} facce, ${v[1]} vertici e ${v[2]} spigoli</b>.`,
  // m4.circulares
  CI: {
    nombre_q: "Come si chiama quello che è disegnato in rosso?",
    lineas: ["Raggio", "Diametro", "Corda", "Arco"],
    figuras: ["Semicerchio", "Settore circolare", "Arco"],
    nombre_s: ["È un segmento che va dal centro O alla circonferenza: è un <b>raggio</b>.", "È una corda che passa per il centro O, la più lunga di tutte: è un <b>diametro</b>.",
      "È un segmento che unisce due punti della circonferenza senza passare per il centro: è una <b>corda</b>.", "È un pezzo della circonferenza, una linea curva: è un <b>arco</b>.",
      "È metà cerchio, tra un diametro e metà della circonferenza: è un <b>semicerchio</b>.", "È la parte del cerchio tra due raggi e l’arco che li unisce, come una fetta di torta: è un <b>settore circolare</b>."],
    cosas: ["una pizza", "una torta di compleanno", "una crostata", "una frittata"],
    partes_q: (w, n) => `Si taglia ${w} in ${n} fette uguali, partendo dal centro. Quanti gradi misura l’angolo di ogni fetta?`,
    partes_s: (n, a) => `Il giro intero è di 360°: 360 : ${n} = <b>${a}°</b>.`,
    parte: n => cap(n === 2 ? "la metà" : IT.frac(1, n)),
    cual_q: a => `Che parte del cerchio è un settore di ${a}°?`,
    cual_s: (a, n, p) => `Un angolo di ${a}° sta ${n} volte in 360° (360 : ${a} = ${n}): il settore è <b>${p}</b> del cerchio.`,
    cuerda_q: r => `Una circonferenza ha il raggio di ${r} cm. Quanti centimetri misura la sua corda più lunga?`,
    cuerda_s: r => `La corda più lunga è il diametro, che misura due raggi: ${r} × 2 = <b>${2 * r} cm</b>.`,
    puede_q: (d, x) => `In una circonferenza con il diametro di ${d} cm disegni alcune corde. Una di queste può misurare ${x} cm?`,
    puede_o: ["Sì", "No"],
    puede_s: (d, x) => x < d ? `<b>Sì</b>: la corda più lunga è il diametro, ${d} cm, e ${x} cm sono di meno. Sarà una corda che non passa per il centro.` : `<b>No</b>: la corda più lunga è il diametro, che misura ${d} cm, e ${x} cm sono di più.`,
    cuantas_q: a => `Una torta rotonda si taglia dal centro in fette uguali di ${a}°. Quante fette si ottengono?`,
    cuantas_s: (a, n) => `Il giro intero è di 360°: 360 : ${a} = <b>${n}</b> fette.`,
  },
  // m4.escala
  ES: {
    metros: "metri",
    sitios: ["casa", "scuola", "biblioteca", "centro sportivo", "piazza"],
    camino_q: (a, b) => `Nella mappa, il percorso rosso va ${DA[a]} ${A[b]} lungo le strade. Usa la scala grafica: quanti metri è lungo il percorso nella realtà?`,
    camino_s: (v, h, w, r) => `La scala grafica dice che ogni quadretto corrisponde a ${v} m. Il percorso occupa ${qty(h, "quadretto")} in orizzontale e ${w} in verticale: ${h} + ${w} = ${h + w} quadretti. ${h + w} × ${v} = <b>${r} m</b>.`,
    calle_q: (v, n) => `In una pianta, ogni quadretto corrisponde a ${v} m. Una strada dritta occupa ${n} quadretti. Quanti metri è lunga nella realtà?`,
    calle_s: (n, v, r) => `Distanza reale = numero di quadretti × quanto vale ognuno: ${n} × ${v} = <b>${r} m</b>.`,
    pueblos: ["Borgo Alto", "Borgo Basso", "Fontesole", "Valrosa sul Rio", "Monteverdino"],
    mapa_q: (e, a, b, d) => `In una mappa, 1 cm corrisponde a ${e} km. Con il righello, tra ${a} e ${b} misuri ${d} cm. A quanti chilometri di distanza sono nella realtà?`,
    mapa_s: (d, e) => `Ogni centimetro della mappa corrisponde a ${e} km: ${d} × ${e} = <b>${d * e} km</b>.`,
    // [che cosa, metri al massimo]
    largos: [["un parco", 1500], ["un viale", 3000], ["un ponte", 1000], ["il lungomare", 3000], ["una strada", 1200]],
    plano_q: (e, w, r) => `In una pianta, 1 cm corrisponde a ${e} m. ${cap(w)} misura ${r} m di lunghezza. Quanti centimetri occupa nella pianta?`,
    plano_s: (r, e, cm) => `Ogni ${e} m occupano 1 cm: ${r} : ${e} = <b>${cm} cm</b>.`,
    km_q: (v, n) => `In una pianta, ogni quadretto corrisponde a ${v} m. Un sentiero occupa ${n} quadretti. Quanti chilometri è lungo nella realtà?`,
    km_s: (n, v, m, k) => `${n} × ${v} = ${m} m. Poiché 1 km = 1000 m: ${m} : 1000 = <b>${k} km</b>.`,
  },
  // m4.grandes
  GR: {
    gnom: ["Milioni", "Migliaia", "Unità"],
    valor_s: (g, d, pos, v) => `Separo i gruppi: ${g}. ${cap(il(d))} è nel posto delle ${pos}, quindi vale <b>${v}</b>.`,
    escr_s: (parts, n) => `${parts.map(([nm, w, c]) => `${nm}: ${w ? `«${w}»` : "non si dice niente"} → ${c}`).join("<br>")}<br>Numero: <b>${n}</b>.`,
    leer_s: (g, parts, w) => `Separo in gruppi di tre partendo da destra: ${g}.<br>${parts.map(([nm, ww, c]) => `${nm} (${c}): ${ww ? `«${ww}»` : "non si dice niente"}`).join("<br>")}<br>Si legge <b>${w}</b>.`,
    cmp_q: (a, b) => `Scegli il segno giusto: <b>${a} ☐ ${b}</b>`,
    cmp1_s: (a, la, b, lb, cr) => `${a} ha ${la} cifre e ${b} ne ha ${lb}. Quello con più cifre è maggiore: <b>${a} ${sg(cr)} ${b}</b>.`,
    cmp2_s: (len, eqs, nm, va, vb2, a, b, cr) => `Tutti e due hanno ${len} cifre. Confronto gruppo per gruppo partendo da sinistra: ${eqs.map(([g, x]) => `il gruppo ${delle(g.toLowerCase())} è uguale (${x}); `).join("")}nel gruppo ${delle(nm.toLowerCase())}, ${va} ${sg(cr)} ${vb2}. Quindi <b>${a} ${sg(cr)} ${b}</b>.`,
  },
  // m4.ordenes
  OR: {
    ordp: ["unità", "decine", "centinaia", "unità di migliaia", "decine di migliaia", "centinaia di migliaia", "unità di milioni"],
    ordq: ["unità", "decine", "centinaia", "unità di migliaia", "decine di migliaia", "centinaia di migliaia", "milioni"],
    ab: ["u", "da", "h", "uk", "dak", "hk"], ab1: ["u", "da", "h", "uk", "dak", "hk", "milione"], abv: ["u", "da", "h", "uk", "dak", "hk", "milioni"],
    tapa: ["", "le unità", "le decine e le unità", "le centinaia, le decine e le unità"],
    cuantas_q: (o, n) => `Quante ${o} ci sono in tutto in <b>${n}</b>?`,
    bill_q: (n, b) => `Vuoi pagare ${n} € solo con banconote da ${b} €. Quante banconote ti servono?`,
    cuantas_s: (o, tapa, q, ceros, qs, n, f, bill) => `${bill ? `Cerco quante ${o} ci sono in ${n}. ` : ""}Copro ${tapa}: ${q}|${ceros}. Ci sono <b>${qs}</b> ${o}${bill ? `: servono ${qs} banconote da ${f} €` : ""} (${qs} × ${f} = ${n}).`,
    comp_s: (lista, n) => `Metto ogni cifra nel suo ordine; negli ordini che non compaiono si mette uno 0: ${lista} → <b>${n}</b>.`,
    cifra_s: (g, pos, d, v) => `Separo i gruppi: ${g}. Conto da destra (unità, decine, centinaia…): nel posto delle ${pos} c’è ${il(`<b>${d}</b>`)}${d ? ` (vale ${v})` : " (non vale niente, ma tiene il posto)"}.`,
    conv_q: (o, v, oq) => `Quante ${o} sono ${v} ${oq}?`,
    conv_s: (chain, v, ab, f, r, abb, saltos) => `${chain}${saltos > 1 ? " (ogni salto moltiplica per 10)" : ""}. Quindi ${v} ${ab} = ${v} × ${f} = <b>${r}</b> ${abb}.`,
  },
  // m4.redondeo
  RD: {
    pos: ["unità", "decine", "centinaia", "migliaia", "decine di migliaia", "centinaia di migliaia", "milioni"],
    red_q: (n, p) => `Arrotonda <b>${n}</b> ${alle(p)}.`,
    // pos: nomi degli ordini; carry: [[ordine, cifra], …] da quello che aumenta
    red_s: (pos, p, look, up, c, carry, r) => {
      const head = `Guardo la cifra accanto, quella ${delle(pos[p - 1])}: è ${un(look)}. `, fine = `le cifre a destra diventano zeri: <b>${r}</b>`;
      if (!up) return `${head}È minore di 5, quindi la cifra ${delle(pos[p])} non cambia (resta ${c}) e ${fine}.`;
      if (c < 9) return `${head}È 5 o più, quindi la cifra ${delle(pos[p])} aumenta di uno (passa da ${c} a ${c + 1}) e ${fine}.`;
      const [q, d] = carry[carry.length - 1], mid = carry.slice(1, -1).map(([qq]) => `; anche la cifra ${delle(pos[qq])} è un 9: scrivo 0 e riporto 1 ${alle(pos[qq + 1])}`).join("");
      return `${head}È 5 o più, quindi la cifra ${delle(pos[p])} aumenta di uno, ma è un 9: diventa 10, scrivo 0 e riporto 1 ${alle(pos[p + 1])}${mid}; ${d ? `la cifra ${delle(pos[q])} passa da ${d} a ${d + 1}` : `nel posto ${delle(pos[q])} compare un 1`}. ${cap(fine)}.`;
    },
    est_q: (p, e) => `Fai una stima arrotondando ogni numero ${alle(p)}: <b>${e}</b>.`,
    est_s: (a, A, la, b, B, lb, add, r, ex) => `${a} ≈ ${A} (la cifra accanto è ${un(la)}) e ${b} ≈ ${B} (la cifra accanto è ${un(lb)}). Stima: ${A} ${add ? "+" : "−"} ${B} = <b>${r}</b>. (Il risultato esatto è ${ex}: la stima è ragionevole.)`,
  },
  // m4.mental
  ME: {
    q: e => `Calcola a mente: <b>${e}</b>.`,
    suma_s: (a, up, e, b, r) => `Aggiungo ${up} e tolgo ${e}: ${a} + ${up} = ${b}; ho aggiunto ${e} di troppo: ${b} − ${e} = <b>${r}</b>.`,
    resta_s: (a, up, e, b, r) => `Tolgo ${up} e rimetto ${e}: ${a} − ${up} = ${b}; ho tolto ${e} di troppo: ${b} + ${e} = <b>${r}</b>.`,
    por5_s: (n, t, r) => `Per 5 è come per 10 e poi diviso 2: ${n} × 10 = ${t}; ${t} : 2 = <b>${r}</b>.`,
    por9_s: (n, t, r) => `Per 9 è come per 10, togliendo poi il numero una volta: ${n} × 10 = ${t}; ${t} − ${n} = <b>${r}</b>.`,
    parm_s: (x, y, p, m, r) => `Prima metto insieme la coppia amica: ${x} × ${y} = ${p}. Poi ${p} × ${m} = <b>${r}</b>.`,
    pars_s: (a, c, b, r) => `Cerco la coppia amica: ${a} + ${c} = 100. Aggiungo il numero che resta: 100 + ${b} = <b>${r}</b>.`,
    desc_s: (a, n, t, u, p1, p2, r) => `Scompongo ${n} = ${t} + ${u}: ${a} × ${t} + ${a} × ${u} = ${p1} + ${p2} = <b>${r}</b>.`,
  },
  // m4.hueco
  HU: {
    q: e => `Quale numero va nella casella? <b>${e}</b>`,
    s_suma: (c, a, x, comp) => `La sottrazione annulla l’addizione: ${c} − ${a} = <b>${x}</b>. Controllo: ${comp}.`,
    s_ini: (a, b, c) => `Avevo un numero, ho tolto ${b} e mi restano ${a}: l’addizione annulla la sottrazione. ${a} + ${b} = <b>${c}</b>. Controllo: ${c} − ${b} = ${a}.`,
    s_quita: (c, a, x) => `Attenzione: il numero nascosto è quello che si toglie! Avevo ${c} e mi restano ${a}: quello che ho tolto è la distanza da ${a} a ${c}. ${c} − ${a} = <b>${x}</b>. Controllo: ${c} − ${x} = ${a}.`,
    s_mul: (c, a, x, comp) => `La divisione annulla la moltiplicazione: ${c} : ${a} = <b>${x}</b>. Controllo: ${comp}.`,
    s_div: (a, b, c) => `Ho distribuito un numero tra ${b} e ne toccano ${a} a ciascuno: la moltiplicazione annulla la divisione. ${a} × ${b} = <b>${c}</b>. Controllo: ${c} : ${b} = ${a}.`,
    s_entre: (c, a, x) => `Cerco tra quanti devo distribuire ${c} perché ne tocchino ${a} a ciascuno: ${c} : ${a} = <b>${x}</b>. Controllo: ${c} : ${x} = ${a}.`,
  },
  // m4.dospasos (l’ultimo dato: ciò che si conta è femminile?)
  DP: {
    objs: [["figurine", true], ["biglie", true], ["adesivi", false], ["punti", false]],
    comp_q: (N1, a, o, N2, d, mas, fem) => `${N1} ha ${a} ${o} ${IT.et(N2)} ne ha ${d} in ${mas ? "più" : "meno"} di ${N1}. ${fem ? "Quante" : "Quanti"} ${o} hanno in due?`,
    comp_s: (N1, N2, a, d, b, t, mas, o, fem) => { const suoi = `${il(o, { g: fem ? "f" : "m", pl: true })} di ${N2}`; return `Prima trovo ${suoi}: ${a} ${mas ? "+" : "−"} ${d} = ${b} ${o}.<br>Poi sommo: ${a} + ${b} = <b>${t}</b> ${o}.<br>(Attenzione: ${b} sono solo ${suoi}.)`; },
    rep: [["scatole", "biscotti", "amici", false], ["confezioni", "pennarelli", "tavoli", false], ["bustine", "figurine", "bambini", true]],
    rep_q: (c, caja, p, cosa, n, q, fem) => `Compriamo ${c} ${caja} da ${p} ${cosa} e ${fem ? "le" : "li"} distribuiamo in parti uguali tra ${n} ${q}. ${fem ? "Quante" : "Quanti"} ${cosa} riceve ${q === "tavoli" ? "ogni tavolo" : "ciascuno"}?`,
    rep_s: (c, p, t, n, r, cosa, q) => `${cap(cosa)} in tutto: ${c} × ${p} = ${t}.<br>A ${q === "tavoli" ? "ogni tavolo" : "ciascuno"}: ${t} : ${n} = <b>${r}</b> ${cosa}.<br>In un’unica espressione: ${c} × ${p} : ${n} = ${t} : ${n} = ${r}.`,
  },
  // m4.fraccomp
  FC: {
    q: (l, r) => `Scegli il segno giusto: <b>${l} ☐ ${r}</b>`,
    eq_s: (a, b, c, d, k, s1, L, Rr, s) => `Da ${b} a ${d} si moltiplica per ${k}: ${a}/${b} = ${a * k}/${d}. Ora le parti sono uguali: ${a * k} ${s1} ${c}. Quindi <b>${L} ${s} ${Rr}</b>.`,
    uni_s: (n, d, rel, L, Rr, s) => `In ${n}/${d} ${rel === 1 ? `il numeratore è minore del denominatore: ${vb(d - n, "manca una parte", `mancano ${d - n} parti`)} per completare l’intero` : rel === 2 ? "il numeratore e il denominatore sono uguali: è proprio un intero" : "il numeratore è maggiore del denominatore: servono parti di un altro intero"}. Quindi <b>${L} ${s} ${Rr}</b>.`,
    medio: h => `${qty(h, "parte")} e mezza`, trozos: h => qty(h, "parte"),
    mit1_s: (n, d, h, s1, L, Rr, s) => `La metà di ${d} è ${h}: 1/2 = ${h}/${d}. Poiché ${n} ${s1} ${h}, <b>${L} ${s} ${Rr}</b>.`,
    mit2_s: (x, d1, h1, y, d2, h2, L, Rr, s) => { const e = h => /^1 /.test(h) ? "è" : "sono"; return `Confronto ognuna con la metà. La metà di ${d1} parti ${e(h1)} ${h1}: ${x} non ci ${vb(x, "arriva", "arrivano")}, quindi ${x}/${d1} è meno della metà. La metà di ${d2} parti ${e(h2)} ${h2}: ${y} la superano, quindi ${y}/${d2} è più della metà. Perciò <b>${L} ${s} ${Rr}</b>.`; },
  },
  // m4.equivfr
  EQ: {
    mul_s: (a, b, k) => `Da ${b} a ${b * k} si moltiplica per ${k}. Anche il numeratore: ${a} × ${k} = <b>${a * k}</b>. Quindi ${a}/${b} = ${a * k}/${b * k}.`,
    div_s: (a, b, k) => `Da ${a * k} a ${a} si divide per ${k}. Anche il denominatore: ${b * k} : ${k} = <b>${b}</b>. Quindi ${a * k}/${b * k} = ${a}/${b}.`,
    opt_s: (a, b, k) => `Moltiplico il numeratore e il denominatore per lo stesso numero, ${k}: ${a} × ${k} = ${a * k} e ${b} × ${k} = ${b * k}. È <b>${a * k}/${b * k}</b>. (Aggiungere lo stesso numero sopra e sotto non vale.)`,
    son_q: (f, g) => `Le frazioni <b>${f}</b> e <b>${g}</b> sono equivalenti?`,
    sino: ["Sì", "No"],
    son_s: (a, b, c, k, yes) => `Da ${b} a ${b * k} si moltiplica per ${k}. Faccio lo stesso sopra: ${a} × ${k} = ${a * k}${yes ? ", proprio l’altro numeratore: <b>sì</b>, sono equivalenti." : `, ma l’altro numeratore è ${c}: <b>no</b>, non sono equivalenti.`}`,
  },
  // m4.sumfr
  SF: {
    uno_s: (b, d) => `Scrivo l’intero con lo stesso denominatore: 1 = ${d}/${d}. ${d}/${d} − ${b}/${d} = <b>${d - b}/${d}</b> (${d} − ${b} = ${d - b}).`,
    llenos: [["Una bottiglia è piena d’acqua", "ne beviamo"], ["Una caraffa è piena di succo", "ne bevete"], ["Una torta è intera", "ne mangiamo"], ["Un serbatoio è pieno d’acqua", "ne usiamo"]],
    queda_q: (c, v, b, d) => `${c} e ${v} ${iF(b, d)}. Quale frazione resta?`,
    queda_s: (c, b, d) => `All’inizio c’era tutto: ${d}/${d}. Resta: ${d}/${d} − ${b}/${d} = <b>${d - b}/${d}</b>.`,
    obras: [["una staccionata", "dipingi"], ["un murale", "dipingi"], ["un puzzle", "fai"], ["un libro", "leggi"]],
    falta_q: (o, v, a, b, d) => `Lunedì ${v} ${iF(a, d)} di ${o} e martedì ${iF(b, d)}. Quale frazione ti manca per finire?`,
    falta_s: (o, a, b, d) => `Finora ho fatto ${a}/${d} + ${b}/${d} = ${a + b}/${d}. Finire vuol dire arrivare a ${d}/${d}. Manca: ${d}/${d} − ${a + b}/${d} = <b>${d - a - b}/${d}</b>.`,
  },
  // m4.fracde
  FN: {
    s: (N, n, d, p, r, L, obj) => { const o = obj ? ` ${obj}` : ""; return n === 1 ? `${parte(1, d)} di ${N}: ${N} : ${d} = <b>${p}</b>${o}.` : `${parte(1, d)} di ${N}: ${N} : ${d} = ${p}. ${parte(n, d)}: ${p} × ${n} = <b>${r}</b>${o}.`; },
    med: [["un’ora", 60, "minuti", [2, 3, 4, 5, 6, 10, 12]], ["un chilo", 1000, "grammi", [2, 4, 5, 10]], ["un litro", 1000, "millilitri", [2, 4, 5, 10]]],
    med_q: (u, n, d, w) => `Quanti ${u} sono <b>${iF(n, d)} di ${w}</b>?`,
    med_s: (w, tot, u, n, d, p, r) => { const pre = `${cap(w)} corrisponde a ${tot} ${u}. ${parte(1, d)}: ${tot} : ${d} = `; return n === 1 ? `${pre}<b>${p} ${u}</b>.` : `${pre}${p} ${u}. ${parte(n, d)}: ${p} × ${n} = <b>${r} ${u}</b>.`; },
    queda: [[(N, n, d) => `Un libro ha ${N} pagine e hai già letto ${iF(n, d)} del libro. Quante pagine ti restano da leggere?`, "pagine"],
      [(N, n, d) => `Hai ${N} € di risparmi e ne spendi ${iF(n, d)} per un regalo. Quanti euro ti restano?`, "€"],
      [(N, n, d) => `Una gita è lunga ${N} km e avete già percorso ${iF(n, d)} del cammino. Quanti chilometri vi restano?`, "km"]],
    queda_s: (N, n, d, p, r, u) => `${parte(1, d)}: ${N} : ${d} = ${p} ${u}. Se tolgo ${iF(n, d)}, ${vb(d - n, "resta", "restano")} ${iF(d - n, d)} (quello che manca per arrivare a ${d}/${d}): ${p} × ${d - n} = <b>${r} ${u}</b>.`,
  },
  // m4.medirang
  MA: {
    tr_q: "Quanto misura l’angolo rosso? Il centro del goniometro è sul vertice.",
    tr_s: (th, left) => `Un lato è sullo 0 di ${left ? "sinistra, quello della fila interna (in blu)" : "destra, quello della fila esterna (in nero)"}. Conto da quello 0: l’altro lato segna <b>${th}°</b>. (Nell’altra fila c’è scritto ${180 - th}, ma quella comincia dallo 0 dell’altra parte.)`,
    rel_q: h => `Quale angolo formano le lancette ${h === 1 ? "all’una" : `alle ${h}`} in punto? Considera l’angolo più piccolo. (In gradi.)`,
    rel_s: (h, e, r) => `Il giro intero è di 360° e l’orologio ha 12 numeri: tra un numero e l’altro ci sono 360 : 12 = 30°. ${h <= 6 ? `Dal 12 ${il(h, { p: "a" })}` : `Per l’angolo più piccolo conto ${il(h, { p: "da" })} al 12, e`} ${vb(e, "c’è 1 spazio", `ci sono ${e} spazi`)}: ${e} × 30 = <b>${r}°</b>.`,
  },
  // m4.areacuad
  AQ: {
    fil_s: (w, h, n) => `È un rettangolo: ${h} file da ${w} quadretti. ${w} × ${h} = <b>${n} cm²</b>.`,
    cnt_s: (n, w, h, c) => `Se fosse completo, avrebbe ${w} × ${h} = ${w * h} quadretti, ma in un angolo ne ${vb(c, "manca 1", `mancano ${c}`)}: ${w * h} − ${c} = <b>${n} cm²</b>. (Puoi anche contarli uno a uno.)`,
    arr_s: (l, w, r) => `Ci stanno ${w} file da ${l} quadrati con il lato di 1 cm: ${l} × ${w} = <b>${r} cm²</b>.`,
    med_q: "Qual è l’area della figura, in quadretti? I triangoli gialli sono mezzi quadretti.",
    med_s: (e, m, q, r) => `Conto i quadretti interi (azzurri): ${e}. I mezzi quadretti (gialli) sono ${m} e formano ${m} : 2 = ${q} ${vb(q, "quadretto intero", "quadretti interi")}. Area: ${e} + ${q} = <b>${r}</b> quadretti.`,
    ap_q: "Ogni quadretto ha il lato di 1 cm. Quanto misurano l’area e il perimetro del rettangolo azzurro?",
    ap_f: ["Area (cm²)", "Perimetro (cm)"],
    ap_s: (l, h, A, P) => `Area (la parte dentro): ${h} file da ${l} quadretti, ${l} × ${h} = <b>${A} cm²</b>.<br>Perimetro (il bordo): ${l} + ${h} + ${l} + ${h} = <b>${P} cm</b>.`,
  },
  // m4.simetria
  SM: {
    // [nome, assi, disegno, perché]
    figs: [["un quadrato", 4, "sq", "si piega bene a metà in verticale, a metà in orizzontale e lungo le due diagonali"], ["un rettangolo che non è un quadrato", 2, "rect", "si piega bene a metà in verticale e a metà in orizzontale, ma non lungo le diagonali"],
      ["un triangolo equilatero", 3, "eq", "si piega bene lungo la linea che va da ogni vertice al centro del lato opposto"], ["un triangolo isoscele con un lato diverso dagli altri due", 1, "iso", "si piega bene solo lungo la linea che va dal vertice in alto al centro della base"],
      ["un triangolo scaleno", 0, "esc", "ha i tre lati diversi e, comunque lo pieghi, le due metà non coincidono"], ["un rombo che non è un quadrato", 2, "rombo", "si piega bene lungo le due diagonali"],
      ["un trapezio con i due lati inclinati uguali", 1, "trap", "si piega bene solo lungo la linea che passa per il centro delle due basi"], ["un pentagono regolare", 5, "pent", "è un poligono regolare, quindi ha tanti assi quanti sono i lati"],
      ["un esagono regolare", 6, "hex", "è un poligono regolare, quindi ha tanti assi quanti sono i lati"], ["la lettera H", 2, "H", "si piega bene lungo una linea verticale e lungo una linea orizzontale"],
      ["la lettera A", 1, "A", "si piega bene solo lungo una linea verticale"], ["la lettera E", 1, "E", "si piega bene solo lungo una linea orizzontale"], ["la lettera F", 0, "F", "non si piega bene lungo nessuna linea: le due metà non coincidono mai"],
      ["la lettera X", 2, "X", "si piega bene lungo una linea verticale e lungo una linea orizzontale"], ["la lettera N", 0, "N", "non si piega bene lungo nessuna linea: le due metà non coincidono mai"]],
    ejes_q: n => `Quanti assi di simmetria ha ${n}?`,
    ejes_s: (n, e, why) => `${cap(n)} ${why}: ${e ? `<b>${e}</b> ${noun("asse", e)}` : "<b>0</b> assi (nessuno)"}.`,
    pun_q: (c, e) => `L’asse di simmetria (rosso) è sulla linea verticale ${e} e il punto blu è sulla linea ${c}. Su quale linea verticale si trova il suo simmetrico?`,
    pun_s: (c, e, d, r, izq) => `Il punto è a ${qty(d, "quadretto")} dall’asse (dalla linea ${c} alla ${e}). Il suo simmetrico è alla stessa distanza, dall’altra parte: ${e} ${izq ? "+" : "−"} ${d} = <b>${r}</b>.`,
    tra_q: (x, y, p, der, q, arr) => `Un punto è all’incrocio tra la linea ${x} (contando verso destra) e la linea ${y} (contando verso l’alto). Lo sposti di ${qty(p, "quadretto")} verso ${der ? "destra" : "sinistra"} e di ${q} verso ${arr ? "l’alto" : "il basso"}. Dove si trova ora?`,
    tra_f: ["Linea (verso destra)", "Linea (verso l’alto)"],
    tra_s: (x, y, p, der, q, arr, X, Y) => `Linea contando verso destra: ${x} ${der ? "+" : "−"} ${p} = <b>${X}</b>. Linea contando verso l’alto: ${y} ${arr ? "+" : "−"} ${q} = <b>${Y}</b>. Ora è all’incrocio tra la linea ${X} e la linea ${Y}.`,
  },
  // m4.frecuencias e m4.recuento
  colores: ["rosso", "blu", "verde", "giallo", "arancione"],
  fr_q: (d, c) => `Questi sono i colori preferiti di una classe: ${d}. Qual è la frequenza ${il(`<b>${c}</b>`, { p: "di" })}?`,
  fr_s: (c, f) => `Conto quante volte compare «${c}»: <b>${f}</b> ${noun("volta", f)}.`,
  frt_q: d => `Questi sono i colori preferiti di una classe: ${d}. Quanti alunni hanno risposto?`,
  frt_s: n => `Conto tutti i dati: <b>${n}</b> alunni.`,
  moda_q: d => `Questi sono i colori preferiti di una classe: ${d}. Qual è il colore più scelto?`,
  moda_s: (c, f) => `Quello con la frequenza più alta: <b>${c}</b> (${qty(f, "volta")}).`,
  RC: {
    fr_s: (c, f) => f ? `Faccio una stanghetta per ogni «${c}»: ${stanghette(f)} → ${f > 5 ? `${Math.floor(f / 5) === 1 ? "5" : `${Math.floor(f / 5)} × 5`}${f % 5 ? ` + ${f % 5}` : ""} = ` : ""}<b>${f}</b>.` : `«${c}» non compare nessuna volta: <b>0</b>.`,
    tot_s: (tb0, n) => { const tb = tb0.filter(p => p[1]); return `Faccio la tabella di frequenza: ${tb.map(([c, f]) => `${c} ${f}`).join(", ")}. Sommo tutte le frequenze: ${tb.map(p => p[1]).join(" + ")} = <b>${n}</b> alunni.`; },
    moda_s: (tb, c, f) => `Faccio la tabella di frequenza: ${tb.filter(p => p[1]).map(([cc, ff]) => `${cc} ${ff}`).join(", ")}. Quello che si ripete di più è <b>${c}</b> (${qty(f, "volta")}): è la moda.`,
    frutas: ["Mela", "Banana", "Arancia", "Fragola", "Pera", "Uva"],
    ley: ["Ogni", v => `= ${v} voti`],
    pic_q: f => `Nell’ideogramma, quanti voti ha la riga «${f}»? Guarda bene la legenda.`,
    pic_s: (f, v, w, half, N) => `La legenda dice che ogni disegno vale ${v} voti. ${f}: ${qty(w, "disegno")} (${w} × ${v} = ${w * v})${half ? ` e mezzo disegno (la metà di ${v} = ${v / 2}) → ${w * v} + ${v / 2} = ` : " → "}<b>${N}</b> voti.`,
    dib: dis,
    con_q: (v, f, N) => `In un ideogramma, ogni disegno vale ${v} voti. La riga «${f}» ha ${N} voti. Quanti disegni bisogna mettere?`,
    con_s: (N, v, w, half) => half ? `${divr(N, v, w, v / 2)}, che è mezzo disegno (la metà di ${v}): <b>${dis(w, true)}</b>.` : `${N} : ${v} = ${w}: <b>${dis(w, false)}</b>.`,
  },
  // m4.probjuego e m4.probfrac
  dado: [["un numero pari", 3], ["il 6", 1], ["un numero maggiore di 4", 2], ["un numero minore di 3", 2], ["un multiplo di 3", 2], ["un numero dispari", 3], ["un numero maggiore di 2", 4], ["un numero diverso da 1", 5]],
  pd_q: d => `Lanci un dado. Qual è la probabilità che esca ${d}? (Scrivila come frazione.)`,
  pb_q: (r, a, v) => `In un sacchetto ci sono ${IT.and([vb(r, "1 pallina rossa", `${r} palline rosse`), `${a} blu`].concat(v ? vb(v, "1 verde", `${v} verdi`) : []))}. Ne estrai una senza guardare. Qual è la probabilità che sia rossa?`,
  rul_q: "Fai girare la ruota. Qual è la probabilità che si fermi sul rosso? (Tutte le parti sono uguali.)",
  pdj_s: (f, t) => `Probabilità = casi favorevoli / casi possibili = <b>${f}/${t}</b>.`,
  PF: {
    // [descrizione, facce che vincono]
    dado: [["un numero pari", [2, 4, 6]], ["il 6", [6]], ["un numero maggiore di 4", [5, 6]], ["un numero minore di 3", [1, 2]], ["il 3 o il 6", [3, 6]], ["un numero dispari", [1, 3, 5]], ["un numero maggiore di 2", [3, 4, 5, 6]], ["un numero diverso da 1", [2, 3, 4, 5, 6]]],
    dado_s: c => `Casi favorevoli: ${IT.and(c.map(x => il(x)))}, cioè ${qty(c.length, "caso")}. Casi possibili: le 6 facce del dado. Probabilità = casi favorevoli / casi possibili = <b>${c.length}/6</b>.`,
    bolsa_s: (r, a, v, t) => `Casi favorevoli: ${r === 1 ? "la pallina rossa, 1 caso" : `le ${r} palline rosse`}. Casi possibili: tutte le palline, ${r} + ${a}${v ? ` + ${v}` : ""} = ${t}. Probabilità = <b>${r}/${t}</b>.`,
    rul_s: (c, n) => `Casi favorevoli: ${c === 1 ? "la parte rossa, 1 caso" : `le ${c} parti rosse`}. Casi possibili: le ${n} parti della ruota. Probabilità = <b>${c}/${n}</b>.`,
  },
};
function salto(d) { return `${d > 0 ? "+" : "−"}${Math.abs(d)}`; }
IT.wrap(T);
// IT.wrap non entra nelle funzioni dentro gli elenchi
[T.cb_q, T.cb_s, T.trl_s, T.RC.ley].concat(T.FN.queda).forEach(l => l.forEach((f, i) => { if (typeof f === "function") l[i] = ty(f); }));
Object.assign(S, T);
})();
