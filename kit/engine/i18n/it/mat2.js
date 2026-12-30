/* WikiAula — testi di gen/mat2.js (Matematica, 2ª primaria), in italiano.
   Completo: tutti i generatori di gen/mat2.js. azar si usa anche in 1ª, 3ª e 4ª, simetria in 3ª e 4ª, mental e tablas in 3ª: cambiandoli si cambiano anche quelle.
   Le parole sono quelle delle lezioni (it/coordinacion_mat2.md). La sottrazione è con il prestito. */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const S = G.m2 = G.m2 || {};
const PL = { rossa: "rosse", blu: "blu", verde: "verdi", gialla: "gialle" };      // pallina → palline
// ── Aiuti ──
const { il, qty, v: vb, cap } = IT;
const sistema = a => a.map(f => (...x) => IT.tidy(f(...x)));                                      // IT.wrap non entra nelle funzioni dentro un elenco
const quanti = w => `${cap(IT.det("quanto", w, 2))} ${IT.noun(w, 2)}`;                            // Quante figurine
const hdu = (c, d, u) => [qty(c, "centinaio"), qty(d, "decina"), qty(u, "unità")];
const finoA = n => Array.from({ length: n }, (_, i) => i + 1).join(", ");                         // 1, 2, 3
const FIGURA = "figura|f|figure";
const ora = h => h === 1 ? "L’una" : `Le ${h}`;                                                   // il generatore la mette anche in minuscolo
const alle = w => `al${w}`;                                                                       // l’una → all’una, le 3 → alle 3
const sonoLe = r => { const w = r.toLowerCase(); return `${/^l’una/.test(w) ? "è" : "sono"} <b>${w}</b>`; };   // è l’una meno un quarto, sono le 3 in punto
const SOL_F = /^(?:piramide|sfera)$/;                                                             // i solidi femminili
const UN = w => `${SOL_F.test(w) ? "una" : "un"} <b>${w}</b>`;
const femm = w => /^(?:la |una |un’|l’aula)/.test(w);
const lungo = w => femm(w) ? "lunga" : "lungo";                                                   // la cucina è lunga
const posto = w => w.replace(/^la sua /, "la ");
const nel = w => /^il /.test(w) ? `nel ${w.slice(3)}` : `in ${w}`;                                // nel secchio, in una pentola
const ilB = (w, o) => il(`<b>${w}</b>`, o);                                                       // il <b>terzo</b>, l’<b>ottavo</b>
const ilOrd = (w, f, piano, p) => il(piano ? w : `<b>${w}</b>`, { g: f ? "f" : "m", p });         // il 1º, l’8ª
const sport = (c, p, b) => il(b ? `<b>${c}</b>` : c, { g: c === "danza" ? "f" : "m", p: p || undefined });   // il calcio, della danza
const NOMI_FILA = [["Pietro", 0], ["Anna", 1], ["Lucia", 1], ["Enea", 0], ["Sara", 1], ["Leo", 0], ["Nora", 1], ["Ettore", 0]];
const GRAFICO = "Il grafico mostra lo sport preferito dei bambini di una classe.", VOTI = "I bambini di una classe hanno votato il loro colore preferito.";
const T = {
  // m2.simetria
  sim_q: "Se pieghi il foglio lungo la linea rossa, le due metà coincidono? (Il disegno è simmetrico?)",
  sim_o: ["Sì", "No"],
  sim_s: ["Se pieghiamo il foglio lungo la linea rossa, le due metà coincidono: <b>sì</b>, è simmetrico.", "Se pieghiamo il foglio lungo la linea rossa, almeno un quadretto non trova il suo compagno: <b>no</b>, non è simmetrico."],
  // m2.azar (bolas: il colore della pallina, al femminile)
  bolas: ["rossa", "blu", "verde", "gialla"],
  azar_q: c => `Estraiamo una pallina dal sacchetto senza guardare. Estrarre una pallina <b>${c}</b> è…`,
  azar_o: ["Certo", "Possibile", "Impossibile"],
  azar_s: [() => "Tutte le palline sono di quel colore: è <b>certo</b>.", c => `Ci sono palline ${PL[c]} e palline di altri colori: può uscire oppure no. È <b>possibile</b>.`, c => `Nel sacchetto non c’è nessuna pallina ${c}: è <b>impossibile</b>.`],
  azar_mucho: (m, o, many) => many ? `Ci sono molte palline ${PL[m]}, ma ce n’è anche una ${o} che potrebbe uscire: è <b>possibile</b>, non certo.` : `C’è solo una pallina ${o}, ma è nel sacchetto e potrebbe uscire: è <b>possibile</b>, anche se è più facile estrarne una ${m}.`,
  // m2.mental (nella 3ª)
  suma_q: (a, b) => `Quanto fa <b>${a} + ${b}</b>?`,
  resta_q: (a, b) => `Quanto fa <b>${a} − ${b}</b>?`,
  ment_s: [
    (a, t, r) => `Aggiungere decine intere è facile: le unità non cambiano. Salto di 10 in 10 a partire ${IT.il(a, { p: "da" })}: ${Array.from({ length: t / 10 }, (_, i) => a + 10 * (i + 1)).join(", ")}. ${a} + ${t} = <b>${r}</b>.`,
    (a, b, c, r) => `Aggiungere ${b} è quasi come aggiungere ${c}: aggiungo ${c} e tolgo 1, perché ne ho aggiunto uno di troppo. ${a} + ${c} = ${a + c} e ${a + c} − 1 = <b>${r}</b>.`,
    (a, b, r) => {
      const t = Math.round(b / 10) * 10;
      return t > b ? `Togliere ${b} è quasi come togliere ${t}: tolgo ${t} e rimetto 1, perché ne ho tolto uno di troppo. ${a} − ${t} = ${a - t} e ${a - t} + 1 = <b>${r}</b>.`
        : `Togliere ${b} è come togliere ${t} e poi ancora 1. ${a} − ${t} = ${a - t} e ${a - t} − 1 = <b>${r}</b>.`;
    },
    (x, y) => `Guardo le decine: ${x / 10} + ${y / 10} = 10. Quindi ${x} e ${y} sono «amici del 100»: insieme fanno <b>100</b>.`],
  ment_partir: (dx, dy, ux, uy, r) => `Scompongo i numeri. Decine: ${dx} + ${dy} = ${dx + dy}. Unità: ${ux} + ${uy} = ${ux + uy}. Insieme: ${dx + dy} + ${ux + uy} = <b>${r}</b>.`,
  // m2.tablas (nella 3ª)
  mult_q: e => `Quanto fa <b>${e}</b>?`,
  mult_s: (a, b, r, t) => {   // con il trucco della tabellina t, nell’ordine della domanda
    const head = `${a} × ${b} = <b>${r}</b>. `;
    if (a === 0 || b === 0) return head + "(Qualsiasi numero moltiplicato per 0 dà 0.)";
    if (a === 1 || b === 1) return head + "(Se moltiplichi per 1, il numero non cambia.)";
    if (t === undefined || (a !== t && b !== t)) t = b;
    let m = b === t ? a : b, second = b === t;
    if (t >= 6 && t !== 10 && (m === 2 || m === 10)) { [t, m] = [m, t]; second = !second; }   // 6 × 2, 10 × 7…: meglio con la tabellina facile
    const P = k => second ? `${m} × ${k}` : `${k} × ${m}`, dopp = v => `${v} + ${v} = ${r}`;
    if (t === 2) return `${head}È il doppio di ${m}: ${dopp(m)}.`;
    if (t === 10) return head + (second ? `${m} decine fanno ${r}.` : `L’ordine non importa: è come ${m} × 10, cioè ${m} decine.`);
    if (t === 3 || t === 5) return head + (second ? `Conto di ${t} in ${t}, ${m} volte: ${Array.from({ length: m }, (_, i) => t * (i + 1)).join(", ")}.` : `${t} volte ${IT.il(m)}: ${Array(t).fill(m).join(" + ")} = ${r}.`);
    if (t === 4) return `${head}${P(2)} = ${2 * m}. Il doppio: ${dopp(2 * m)}.`;
    if (t === 8) return `${head}${P(4)} = ${4 * m}. Il doppio: ${dopp(4 * m)}.`;
    if (t === 6) return `${head}${P(5)} = ${5 * m}. Aggiungo ancora una volta ${IT.il(m)}: ${5 * m} + ${m} = ${r}.`;
    if (t === 9) return `${head}${P(10)} = ${10 * m}. Tolgo una volta ${IT.il(m)}: ${10 * m} − ${m} = ${r}.`;
    return `${head}${P(5)} = ${5 * m} e ${P(2)} = ${2 * m}. Sommo: ${5 * m} + ${2 * m} = ${r}.`;
  },
  hueco_q: e => `Quale numero va nella casella? <b>${e}</b>`,
  multh_s: (t, m, r) => m === 0 ? `${t} × <b>0</b> = 0: qualsiasi numero moltiplicato per 0 dà 0.` : `Ripeto la tabellina ${IT.il(t, { p: "di" })} fino ad arrivare a ${r}: ${Array.from({ length: m }, (_, i) => t * (i + 1)).join(", ")}. ${IT.v(m, "È 1 salto", `Sono ${m} salti`)}: ${t} × <b>${m}</b> = ${r}.`,
  // [cosa, contenitore]
  paquetes: [["figurina", "bustina|f|bustine"], ["matita", "scatola"], ["biscotto", "pacchetto"], ["biglia", "sacchetto"], ["fragola", "cestino"], ["uovo", "cartone|m|cartoni"]],
  pm_q: (m, [obj, cont], t) => `${IT.v(m, "C’è", "Ci sono")} ${IT.qty(m, cont)} con ${IT.qty(t, obj)}${m === 1 ? "" : IT.gender(cont) === "f" ? " ciascuna" : " ciascuno"}. ${IT.cap(IT.det("quanto", obj, 2))} ${IT.noun(obj, 2)} ci sono in tutto?`,
  // ── Unità 1 ──
  // m2.centenas, m2.valor
  bloques_q: "Quale numero formano questi blocchi? (Piastra = 100, barretta = 10, cubetto = 1.)",
  cdu_q: n => `Quante centinaia, decine e unità ha il numero <b>${n}</b>?`,
  cdu_f: ["Centinaia", "Decine", "Unità"],
  cdu_s: (n, c, d, u) => `${n} = ${hdu(c, d, u).join(" + ")} = ${c * 100} + ${d * 10} + ${u}.`,
  descomp_q: (c, d, u) => `Quale numero ha <b>${IT.and(hdu(c, d, u))}</b>?`,
  posn: ["centinaia", "decine", "unità"],
  valor_q: (n, d) => `Nel numero <b>${n}</b>, quanto vale la cifra <b>${d}</b>?`,
  valor_s: (d, pos, v) => `La cifra ${d} è nelle ${pos}, quindi vale <b>${v}</b>.`,
  vecino_q: (n, after) => after ? `Quale numero viene subito <b>dopo</b> ${il(n)}?` : `Quale numero viene subito <b>prima</b> ${il(n, { p: "di" })}?`,
  vecino_s: ([c, d, u], [c2, d2, u2], after) => {
    const bl = (c, d, u) => IT.and([qty(c, "piastra|f|piastre"), qty(d, "barretta"), qty(u, "cubetto")]);
    const inizio = `${cap(il(c * 100 + d * 10 + u))} è fatto di ${bl(c, d, u)}.`, r = c2 * 100 + d2 * 10 + u2;
    if (after) return `${inizio} Aggiungo 1 cubetto: ora ho 10 cubetti, che formano un’altra barretta.${d === 9 ? " Così ho 10 barrette, che formano un’altra piastra." : ""} Ottengo ${bl(c2, d2, u2)}: <b>${r}</b>.`;
    return `${inizio} Per togliere 1 cubetto ${d === 0 ? "cambio 1 piastra con 10 barrette e poi 1 barretta con 10 cubetti" : "cambio 1 barretta con 10 cubetti"}. Ne tolgo 1. Restano ${bl(c2, d2, u2)}: <b>${r}</b>.`;
  },
  // m2.letras
  letras_q: w => `Scrivi in cifre: <b>${w}</b>.`,
  letras2_q: n => `Come si scrive in lettere il numero <b>${n}</b>?`,
  letras_s: (n, c, rest, wc, wr, w) => `Primo pezzo, le centinaia: ${qty(c, "centinaio")} → <i>${wc}</i>. `
    + (rest === 0 ? "Non c’è un altro pezzo: 0 decine e 0 unità. " : `Secondo pezzo: ${rest} → <i>${wr}</i>${rest < 10 ? " (0 decine: lo 0 non si legge)" : ""}. `)
    + (rest === 8 || (rest >= 80 && rest < 90) ? `Davanti a ${rest === 8 ? "otto" : "ottanta"}, «cento» perde la -o. ` : "") + (/tré$/.test(w) ? "Il numero finisce con «tre»: ci vuole l’accento. " : "")
    + `<b>${n}</b> si scrive ${rest ? "in una parola sola: " : ""}<b>${w}</b>.`,
  letras_mal: (w, c) => c === 1 ? `uno${w}` : null,   // l’errore della lezione: «unocentoventi». Con le altre centinaia bastano le cifre scambiate di posto
  // m2.comparar
  comp_q: (a, b) => `Quale segno va nella casella? <b>${a} ☐ ${b}</b>`,
  comp_s: (a, b, k, da, db) => {
    const p = da.findIndex((x, i) => x !== db[i]);
    const passi = ["Centinaia", "Decine", "Unità"].slice(0, p < 0 ? 3 : p + 1).map((c, i) => `${c}: ${da[i]} e ${db[i]}, ${i !== p ? "sono uguali." : `${da[i]} è ${da[i] > db[i] ? "maggiore" : "minore"} di ${db[i]}${p < 2 ? ": ho già finito!" : "."}`}`).join(" ");
    return `${passi} ${k === 2 ? `I due numeri sono uguali: <b>${a} = ${b}</b>.` : `Quindi <b>${a} ${k ? "&lt;" : "&gt;"} ${b}</b>.`}`;
  },
  mayor_q: s => `Qual è il numero <b>maggiore</b>? ${s}`,
  menor_q: s => `Qual è il numero <b>minore</b>? ${s}`,
  orden_s: (s, r) => `In ordine dal più piccolo al più grande: ${s}. La risposta è <b>${r}</b>.`,
  // m2.parimpar
  par_o: ["Pari", "Dispari"],
  par_q: n => `Il numero <b>${n}</b> è pari o dispari?`,
  par_s: (n, u, odd, first, trap) => `Guardo solo l’ultima cifra: ${n} finisce con ${u}, che è ${odd ? "dispari" : "pari"}.${trap ? ` (Non importa che cominci con ${first}: conta solo l’ultima cifra.)` : ""} ${cap(il(n))} è <b>${odd ? "dispari" : "pari"}</b>.`,
  parcual_q: even => `Quale di questi numeri è <b>${even ? "pari" : "dispari"}</b>?`,
  parcual_s: (ns, g, even) => `Guardo l’ultima cifra di ogni numero: ${ns.map(x => `${x} finisce con ${x % 10}`).join(", ")}. Solo ${il(g)} finisce con una cifra ${even ? "pari" : "dispari"}: <b>${g}</b>.`,
  // m2.redondeo
  red_q: n => `Arrotonda <b>${n}</b> alla decina più vicina.`,
  red_s: (n, u, r, up) => `Guardo la cifra delle unità: ${u}. ${cap(il(u))} ${up ? "sale: vado alla decina successiva" : "scende: torno alla decina di prima"}, <b>${r}</b>.`,
  // ── Unità 2 ──
  // m2.sumar: in colonna, come in «Addizioni con il riporto»
  sc_col: (p, x, y, c, s, other) => {
    const col = ["Unità", "Decine", "Centinaia"][p], fine = s >= 10 ? `. Scrivo ${s % 10} e riporto 1.` : ".";
    if (x === null || y === null) { const z = x === null ? y : x; return `${col}: ${il(other)} non ne ha. ${c ? `${z}, più 1 di riporto fa ${s}` : `Scrivo ${z}`}${fine}`; }
    return `${col}: ${x} + ${y} = ${x + y}${c ? `, più 1 di riporto fa ${s}` : ""}${fine}`;
  },
  sc_new: p => `${["Unità", "Decine", "Centinaia"][p]}: non ce ne sono da sommare. L’1 del riporto si scrive da solo nelle centinaia.`,
  suma_s: (a, b, r, cols, mix) => `${mix ? "Allineo i numeri a destra: unità sotto unità e decine sotto decine.<br>" : ""}${cols.join("<br>")}<br>${a} + ${b} = <b>${r}</b>.`,
  // m2.propiedades, m2.propsuma
  prop_q: e => `Quale numero va nella casella? <b>${e}</b>`,
  prop_s: [a => `Proprietà commutativa: l’ordine degli addendi non cambia il risultato. Nella casella va <b>${a}</b>.`, c => `Proprietà associativa: puoi sommare prima i due addendi che vuoi. Gli addendi sono gli stessi, quindi nella casella va <b>${c}</b>.`, "Se aggiungi 0, il numero resta uguale. Nella casella va <b>0</b>."],
  ps_orden: (a, b, r) => `L’ordine non cambia il risultato: ${a} + ${b} = ${b} + ${a}. Nelle due addizioni ci sono gli stessi numeri, quindi nella casella va <b>${r}</b>.`,
  ps_amigos_q: s => `Calcola a mente: <b>${s}</b>. (Cerca gli amici del 10.)`,
  ps_amigos_s: (p, q, r, t) => `Sommo prima gli amici del 10: ${p} + ${q} = 10. Poi 10 + ${r} = <b>${t}</b>.`,
  ps_cero: (a, h) => h === 0 ? `Il numero resta uguale, quindi non si aggiunge niente: nella casella va <b>0</b>. ${a} + 0 = ${a}.` : `Aggiungere 0 è non aggiungere niente: il numero resta uguale, <b>${a}</b>.`,
  // m2.saltos
  ser_q: s => `Quale numero manca nella successione? <b>${s}</b>`,
  ser_s: (st, down, full, ans, cross) => `Ogni numero è ${st} in ${down ? "meno" : "più"} del precedente: la regola è ${down ? "togliere" : "aggiungere"} ${st}. La successione è ${full}. Manca ${ilB(ans)}.${cross ? " Attenzione: quando si passa a un altro centinaio, cambia anche la cifra delle centinaia." : ""}`,
  torre_q: s => `Guarda le torri: hanno ${IT.and(s.split(", "))} cubetti. Quanti cubetti avrà la prossima torre?`,
  torre_s: (hs, g, r) => `Ogni torre ha ${qty(g, "cubetto")} in più della precedente: ${hs.join(", ")}… La prossima avrà ${hs[2]} + ${g} = <b>${qty(r, "cubetto")}</b>.`,
  // ── Unità 3 ──
  // m2.restar: con il prestito. carry: da questa colonna si è già preso 1; se in alto c’era 0, adesso c’è 9 (un centinaio cambiato con 10 decine)
  rs_col: (p, top, b0, carry, borrow, r, zeroLast, a) => {
    const col = ["Unità", "Decine", "Centinaia"][p], nove = carry && top === 0, t = nove ? 9 : top - carry, vuoto = p === 2 && !b0;   // vuoto: sotto non c’è niente
    const pre = `${col}: ${carry ? `${il(top)} è diventato ${t}. ` : ""}`, sotto = carry ? "Sotto" : "sotto";
    if (zeroLast) return `${pre}${vuoto ? `${sotto} non c’è niente` : `${t} − ${b0} = 0`}. Lo 0 davanti al risultato non si scrive.`;
    if (vuoto) return `${pre}${sotto} non c’è niente: scrivo ${t}.`;
    if (borrow && !nove) {
      const zero = p === 0 && Math.floor(a / 10) % 10 === 0;
      return `${pre}${t} − ${b0} non si può. ${zero ? "Non ci sono decine: prendo in prestito 1 centinaio e lo cambio con 10 decine. 9 restano nelle decine e 1 va nelle unità" : `Prendo in prestito 1 ${p ? "centinaio" : "decina"}`}: ${t + 10} − ${b0} = ${r}.`;
    }
    return `${pre}${t} − ${b0} = ${r}.`;
  },
  resta_s: (a, b, r, steps) => `In colonna, cominciando dalle unità. Se la cifra in alto è più piccola di quella in basso, prendo in prestito 1 dalla colonna a sinistra.<br>${steps.join("<br>")}<br>${a} − ${b} = <b>${r}</b>.`,
  // m2.prueba
  pr_q0: (a, b, d) => `Se ${a} − ${b} = ${d}, quanto fa <b>${d} + ${b}</b>?`,
  pr_s0: (d, b, a) => `È la prova della sottrazione: il risultato più quello che abbiamo tolto dà il numero in alto (differenza + sottraendo = minuendo). ${d} + ${b} = <b>${a}</b>.`,
  pr_s1: (d, b, a) => `Manca il numero in alto. Torno indietro con l’addizione: sommo quello che resta e quello che ho tolto. ${d} + ${b} = <b>${a}</b>. Prova: ${a} − ${b} = ${d}.`,
  pr_s2: (a, d, b) => `Quanto ho tolto per passare da ${a} a ${d}? Sottraggo: ${a} − ${d} = <b>${b}</b>. Prova: ${d} + ${b} = ${a}.`,
  // m2.prob. objs: [cosa, femminile, massimo credibile]
  PB: {
    nombres: [["Lucia", 1], ["Enea", 0], ["Sara", 1], ["Leo", 0], ["Nora", 1], ["Matteo", 0], ["Alba", 1], ["Omar", 0], ["Irene", 1], ["Bruno", 0], ["Aisha", 1], ["Ettore", 0]],
    objs: [["figurina", 1, 600], ["adesivo", 0, 400], ["biglia", 1, 300], ["punto", 0, 950]],
    q: sistema([
      (N, fN, M, fM, a, b, o) => `${N} ha ${qty(a, o)} ${IT.et(M)} ne ha ${b}. ${quanti(o)} hanno in tutto?`,
      (N, fN, M, fM, a, b, o) => `${N} aveva ${qty(a, o)} e ne regala ${b} ${IT.to(M)}. ${quanti(o)} restano ${IT.to(N)}?`,
      (N, fN, M, fM, a, b, o) => `${N} ha ${qty(a, o)} ${IT.et(M)} ne ha ${b}. ${quanti(o)} ha ${N} in più di ${M}?`,
      (N, fN, M, fM, a, b, o) => `In un album ci stanno ${qty(a, o)}. ${N} ne ha già ${IT.pp("attaccato", o, 2)} ${b}. ${cap(IT.det("quanto", o, 2))} ne mancano per riempirlo?`,
      (N, fN, M, fM, a, b, o) => `${N} ha ${qty(a, o)} ${IT.et(M)} ne ha ${b} in più di ${fN ? "lei" : "lui"}. ${quanti(o)} ha ${M}?`]),
    s: sistema([
      (a, b, r, o) => `Penso: metto insieme, quindi faccio un’addizione. Calcolo: ${a} + ${b} = ${r}. In tutto hanno <b>${qty(r, o)}</b>.`,
      (a, b, r, o) => `Penso: ne regala, quindi faccio una sottrazione. Calcolo: ${a} − ${b} = ${r}. Controllo: ${r} + ${b} = ${a}. ${vb(r, "Resta", "Restano")} <b>${qty(r, o)}</b>.`,
      (a, b, r, o) => `Penso: confronto, quindi tolgo il numero piccolo da quello grande. Calcolo: ${a} − ${b} = ${r}. Controllo: ${r} + ${b} = ${a}. Ha <b>${qty(r, o)}</b> in più.`,
      (a, b, r, o) => `Penso: ${IT.det("quanto", o, 2)} ne mancano? Faccio una sottrazione. Calcolo: ${a} − ${b} = ${r}. Controllo: ${b} + ${r} = ${a}. ${vb(r, "Manca", "Mancano")} <b>${qty(r, o)}</b>.`,
      (a, b, r, o, M) => `Penso: ${M} ne ha di più, quindi faccio un’addizione (cerco il numero più grande). Calcolo: ${a} + ${b} = ${r}. ${M} ha <b>${qty(r, o)}</b>.`]),
  },
  // m2.dospasos
  dp_nombres: ["Lucia", "Enea", "Sara", "Leo", "Nora", "Matteo", "Alba", "Omar", "Irene", "Bruno", "Aisha", "Ettore", "Mei", "Nico"],
  dp_q: sistema([
    (N, a, b, c) => `${N} aveva ${a} € nel salvadanaio. Ha speso ${b} € per un libro e poi ${IT.pron(N, "d")} hanno regalato ${c} €. Quanti euro ha adesso?`,
    (N, a, b, c) => `Su un autobus ci sono ${qty(a, "persona")}. A una fermata ne ${vb(b, "sale", "salgono")} ${b} e ne ${vb(c, "scende", "scendono")} ${c}. Quante persone ci sono adesso sull’autobus?`,
    (N, a, b, c) => `In una fattoria c’erano ${qty(a, "uovo")}. Ne hanno vendute ${b} la mattina e ${c} il pomeriggio. Quante uova restano?`,
    (N, a, b, c) => `${N} legge ${qty(a, "pagina")} lunedì, ${b} martedì e ${c} mercoledì. Quante pagine legge in tutto?`]),
  dp_s: sistema([
    (a, b, c, p, r) => `Prima spende: ${a} − ${b} = ${p}. Poi riceve: ${p} + ${c} = <b>${r} €</b>.`,
    (a, b, c, p, r) => `Prima salgono: ${a} + ${b} = ${p}. Poi scendono: ${p} − ${c} = <b>${qty(r, "persona")}</b>.`,
    (a, b, c, p, r) => `Prima, la mattina: ${a} − ${b} = ${p}. Poi, il pomeriggio: ${p} − ${c} = <b>${qty(r, "uovo")}</b>. Puoi anche sommare prima le uova vendute: ${b} + ${c} = ${b + c}, e ${a} − ${b + c} = ${r}. Il risultato è lo stesso!`,
    (a, b, c, p, r) => `Prima, lunedì e martedì: ${a} + ${b} = ${p}. Poi aggiungo mercoledì: ${p} + ${c} = <b>${qty(r, "pagina")}</b>.`]),
  compras: [["un libro di fiabe", 6, 12], ["una palla", 8, 15], ["un puzzle", 5, 12], ["una maglietta", 8, 16], ["un astuccio", 4, 9], ["un libro di avventure", 7, 14], ["un aquilone", 9, 18], ["una scatola di pennarelli", 3, 8]],
  dp_compra_q: (N, c1, a, c2, b, p) => `${N} compra ${c1} da ${a} € e ${c2} da ${b} €. Paga con una banconota da ${p} €. Quanti euro riceve di resto?`,
  dp_compra_s: (a, b, p) => `Prima, quanto costa tutto: ${a} + ${b} = ${a + b} €. Poi, il resto: ${p} − ${a + b} = <b>${p - a - b} €</b>.`,
  // ── Unità 4 ──
  // m2.repetida. 4 × 3 è «4 volte 3»
  grupos_q: k => `${vb(k, "C’è", "Ci sono")} ${qty(k, "gruppo")} ${vb(k, "uguale", "uguali")}. Quante figure ci sono in tutto?`,
  grupos_s: (k, n, sum, r) => `${vb(k, "C’è", "Ci sono")} ${qty(k, "gruppo")} da ${n}: ${sum} = ${k} × ${n} = <b>${qty(r, FIGURA)}</b>.`,
  rep_q: (sum, n) => `Scrivi come moltiplicazione: <b>${sum}</b> = ☐ × ${n}`,
  rep_s: (sum, k, n, r) => `${cap(il(n))} si somma <b>${qty(k, "volta")}</b>: ${sum} = ${k} × ${n} = ${r}.`,
  dobtri_q: (t, m) => `Qual è il <b>${t === 2 ? "doppio" : "triplo"}</b> di ${m}?`,
  dobtri_s: (t, m) => `Il ${t === 2 ? "doppio" : "triplo"} vuol dire ${t} volte: ${t} × ${m} = ${Array(t).fill(m).join(" + ")} = <b>${t * m}</b>.`,
  filas_q: "Quante figure ci sono? (Guarda quante righe ci sono e quante figure ha ogni riga.)",
  filas_s: (k, n, sum, r) => `${vb(k, "C’è", "Ci sono")} ${qty(k, "riga")} da ${n}: ${k} × ${n} = ${sum} = <b>${qty(r, FIGURA)}</b>.`,
  quesuma_q: (k, n) => `Quale addizione è uguale a <b>${k} × ${n}</b>?`,
  quesuma_s: (k, n, s, r) => `${k} × ${n} vuol dire «${k} volte ${n}»: ${il(n)} si somma ${qty(k, "volta")}. <b>${s}</b> = ${r}.`,
  // ── Unità 5 ──
  // m2.reparto: [cosa, femminile]
  objs: [["caramella", 1], ["biglia", 1], ["figurina", 1], ["biscotto", 0], ["adesivo", 0], ["matita", 1]],
  rep2_q: (n, obj, k) => `Distribuiamo ${qty(n, obj)} tra ${k} amici, in parti uguali. ${cap(IT.det("quanto", obj, 2))} ne toccano a ciascuno?`,
  rep2_s: (n, k, r, obj) => `Penso: ${qty(k, "volta")} quale numero fa ${n}? Ripeto la tabellina ${il(k, { p: "di" })}: ${Array.from({ length: r }, (_, i) => `${k} × ${i + 1} = ${k * (i + 1)}`).join(", ")}. A ciascuno ${vb(r, "tocca", "toccano")} <b>${qty(r, obj)}</b>. (Puoi anche darne ${IT.gender(obj) === "f" ? "una" : "uno"} a ciascuno a ogni giro: ${vb(r, "serve", "servono")} ${qty(r, "giro|m|giri")}.)`,
  rep3_q: (n, obj, k) => `Distribuiamo ${qty(n, obj)} tra ${k} amici, in parti uguali. ${cap(IT.det("quanto", obj, 2))} ne toccano a ciascuno? ${cap(IT.det("quanto", obj, 2))} ne avanzano?`,
  rep3_f: ["A ciascuno", "Avanzano"],
  rep3_s: (n, k, e, r) => `Ripeto la tabellina ${il(k, { p: "di" })} senza superare ${il(n)}: …, ${k} × ${e} = ${k * e}, e ${k} × ${e + 1} = ${k * (e + 1)} è già più di ${n}. A ciascuno ne ${vb(e, "tocca", "toccano")} <b>${e}</b>. Poi ${n} − ${k * e} = ${r}: ne ${vb(r, "avanza", "avanzano")} <b>${r}</b>.`,
  grp_q: (n, obj, g) => `Abbiamo ${qty(n, obj)} e ${IT.gender(obj, 2) === "f" ? "le" : "li"} mettiamo in sacchetti da ${g}. Quanti sacchetti riempiamo?`,
  grp_s: (n, g, k) => `Conto di ${g} in ${g} fino ad arrivare a ${n}: ${Array.from({ length: k }, (_, i) => g * (i + 1)).join(", ")}. ${vb(k, "È", "Sono")} <b>${qty(k, "sacchetto")}</b>, perché ${k} × ${g} = ${n}.`,
  // m2.fraccion
  fr_pl: ["due metà", "terzi", "quarti"],
  fr_igual: "Sono uguali",
  friq_q: w => `Questa barra è divisa in <b>${w}</b>?`,
  friq_s: (ok, d, w) => ok ? `Ha ${d} parti e sono tutte uguali: <b>sì</b>, sono ${w}.` : `Ha ${d} parti, ma non sono uguali (una è più grande): <b>no</b>, non sono ${w}.`,
  frcmp_q: (a, b) => `Ci sono due pizze uguali. Una è divisa in ${a} pezzi uguali e l’altra in ${b}. Quale pezzo è più grande?`,
  frcmp_s: (big, small) => `Con meno parti, ogni parte è più grande: <b>${big.toLowerCase()}</b> è più grande di ${small.toLowerCase()}.`,
  fr_q: "Quale parte della figura è colorata?",
  fr_o: ["Un mezzo", "Un terzo", "Un quarto"],
  fr_s: (d, w) => `La figura è divisa in ${d} parti uguali e 1 è colorata: è <b>${w.toLowerCase()}</b>${d === 2 ? ", cioè la metà" : ""}.`,
  frc_w: ["la metà", "un terzo", "un quarto"],
  frc_q: (w, n) => `Quanto fa <b>${w}</b> di ${n}?`,
  frc_s: (n, d, r) => `Distribuisco ${n} in ${d} parti uguali: ogni parte è ${r}, perché ${d} × ${r} = ${n}. ${cap(T.frc_w[d - 2])} di ${n} è <b>${r}</b>.`,
  // ── Unità 6 ──
  // m2.metro
  regla_q: st => `Quanti centimetri è lunga la striscia?${st ? " (Attenzione: non comincia sullo 0!)" : ""}`,
  regla_s: (a, b, r) => `Comincia ${il(a, { p: "su" })} e finisce ${il(b, { p: "su" })}: ${a ? `${b} − ${a} =` : "è lunga"} <b>${r} cm</b>.`,
  mcm_q: m => m === 1 ? "Quanti centimetri ha <b>1 m</b>?" : `Quanti centimetri sono <b>${m} m</b>?`,
  mcm_s: (m, r) => m === 1 ? `Un metro ha 100 centimetri: 1 m = <b>${r} cm</b>.` : `Un metro ha 100 centimetri, quindi ${m} m = <b>${r} cm</b>.`,
  mcm2_q: (m, c) => `Quanti centimetri sono <b>${m} m e ${c} cm</b>?`,
  mcm2_s: (m, c, r) => `Un metro ha 100 centimetri: ${m} m = ${m * 100} cm. Poi ${m * 100} + ${c} = <b>${r} cm</b>.`,
  cmm_q: n => `Quanti metri e quanti centimetri sono <b>${n} cm</b>?`,
  cmm_s: (n, m, c) => `Con 100 cm si forma 1 metro. ${n} = ${m * 100} + ${c}: con ${m * 100} cm si ${vb(m, "forma 1 metro", `formano ${m} metri`)} e ${vb(c, "avanza", "avanzano")} ${c} cm. Sono <b>${m} m e ${c} cm</b>.`,
  // m2.unidad
  medir_cosas: [["l’altezza di una porta", 0], ["la lunghezza di una piscina", 0], ["l’altezza di un albero", 0], ["il peso di un’anguria", 1], ["il peso di un cane", 1], ["il peso di un sacco di patate", 1], ["l’acqua di una vasca da bagno", 2], ["il latte di una bottiglia", 2], ["il succo di una caraffa", 2]],
  unid_q: w => `Quale unità useresti per misurare ${w}?`,
  unid_o: ["Metri", "Chili", "Litri"],
  unid_s: (w, u, k) => ["È una lunghezza (quanto è lunga o alta una cosa): si misura in <b>metri</b>.", "È un peso (quanto pesa una cosa): si misura in <b>chili</b>.", "È una capacità (quanto liquido ci sta): si misura in <b>litri</b>."][k],
  // m2.kilolitro
  pesos: [["patate"], ["arance"], ["mele"], ["riso"]],
  kg_q: (a, b, o) => `Un sacchetto di ${o} pesa ${a} kg e un altro sacchetto pesa ${b} kg. Quanti chili pesano insieme?`,
  kg_s: (a, b, r) => `${a} kg + ${b} kg = <b>${r} kg</b>.`,
  medios_q: n => `Quante bottiglie da mezzo litro servono per riempire una tanica da ${qty(n, "litro")}?`,
  medios_s: (n, r) => `Con 2 bottiglie da mezzo litro abbiamo 1 litro. Per ${qty(n, "litro")}: ${n} × 2 = <b>${qty(r, "bottiglia")}</b>.`,
  litros_q: (a, b) => `In una tanica ${vb(a, "c’era", "c’erano")} ${qty(a, "litro")} d’acqua e ne usiamo ${b} per annaffiare. Quanti litri restano?`,
  litros_s: (a, b, r) => `${a} − ${b} = <b>${qty(r, "litro")}</b>.`,
  // m2.reloj, m2.relojdig
  hr_punto: h => `${ora(h)} in punto`,
  hr_media: h => `${ora(h)} e mezza`,
  hr_cuarto: h => `${ora(h)} e un quarto`,
  hr_menos: h => `${ora(h)} meno un quarto`,
  reloj_q: "Guarda l’orologio. Che ore sono?",
  reloj_s: [
    (r, h) => `La lancetta lunga è sul 12: in punto. Quella corta è proprio ${il(h, { p: "su" })}: ${sonoLe(r)}.`,
    (r, h, nh) => `La lancetta lunga è sul 6 (mezzo giro, 30 minuti): e mezza. Quella corta è tra ${il(h)} e ${il(nh)}: ha già superato ${il(h)}. ${cap(sonoLe(r))}.`,
    (r, h) => `La lancetta lunga è sul 3 (un quarto di giro, 15 minuti): e un quarto. Quella corta è un po’ dopo ${il(h)}: ${sonoLe(r)}.`,
    (r, h, nh) => `La lancetta lunga è sul 9 (45 minuti): meno un quarto. Quella corta è quasi ${il(nh, { p: "su" })}: manca un quarto d’ora ${alle(ora(nh).toLowerCase())}. ${cap(sonoLe(r))}.`],
  min_q: n => `La lancetta lunga è ${il(`<b>${n}</b>`, { p: "su" })}. Quanti minuti sono passati dall’ora in punto?`,
  min_h: "Scrivi solo il numero dei minuti",
  min_s: n => `Da un numero all’altro passano 5 minuti. Conto di 5 in 5 partendo dal 12, fino ${il(n, { p: "a" })}: ${Array.from({ length: n }, (_, i) => 5 * (i + 1)).join(", ")}. Sono passati <b>${5 * n} minuti</b>: ${n} × 5 = ${5 * n}.`,
  adig_q: "Che cosa segnerebbe un orologio digitale a quest’ora?",
  adig_s: (t, h, m, n) => `La lancetta lunga è sul ${n}: ${m === 0 ? "in punto, 0 minuti (in digitale si scrivono due zeri, 00)" : `${n} × 5 = ${m} minuti`}. Quella corta ${m === 0 ? `è proprio ${il(h, { p: "su" })}: l’ora è ${h}` : m === 45 ? `è quasi ${il(h % 12 + 1, { p: "su" })}, ma non è ancora arrivata: l’ora è ancora ${h}` : `ha già superato ${il(h)}: l’ora è ${h}`}. Prima va l’ora e poi, dopo i due punti, i minuti: <b>${t}</b>.`,
  digw_q: w => `Come si scrive «<b>${w}</b>» su un orologio digitale?`,
  digw_s: (t, h, m) => (m === 45 ? `«Meno un quarto» vuol dire che ${h % 12 + 1 === 1 ? "non è ancora l’una" : `non sono ancora le ${h % 12 + 1}`}: l’ora è ancora ${h} e sono passati 45 minuti. ` : "")
    + `Prima va l’ora, ${h}. Dopo i due punti vanno i minuti: ${["«in punto» vuol dire 0 minuti, e si scrivono due zeri, 00", "«e un quarto» vuol dire 15", "«e mezza» vuol dire 30", "45"][m / 15]}. Si scrive <b>${t}</b>.`,
  dig_q: t => `Un orologio digitale segna <b>${t}</b>. Che ore sono?`,
  dig_s: (t, h, m, r) => `L’orologio digitale scrive prima l’ora e poi, dopo i due punti, i minuti che sono passati. In ${t} l’ora è ${h} e i minuti sono ${m === 0 ? "00" : m}. ${["Con 0 minuti è un’ora in punto", "Un quarto d’ora dura 15 minuti: e un quarto", "Mezz’ora dura 30 minuti: e mezza", `Con 45 minuti, manca un quarto d’ora ${alle(ora(h % 12 + 1).toLowerCase())}: meno un quarto`][m / 15]}. ${cap(sonoLe(r))}.`,
  desp_q: (t, d) => `Un orologio digitale segna <b>${t}</b>. Che cosa segnerà tra ${d === 15 ? "un quarto d’ora" : "mezz’ora"}?`,
  desp_s: (m0, d, e, t) => `${d === 15 ? "Un quarto d’ora dura 15 minuti" : "Mezz’ora dura 30 minuti"}. Sommo i minuti: ${m0} + ${d} = ${e}. L’ora non cambia: <b>${t}</b>.`,
  dur_q: (w, d) => `Un cartone animato comincia ${alle(w)} e dura ${d === 15 ? "un quarto d’ora" : "mezz’ora"}. Che ore sono quando finisce?`,
  dur_s: (w, d, m, e, end) => `${d === 15 ? "Un quarto d’ora dura 15 minuti: la lancetta lunga fa un quarto di giro" : "Mezz’ora dura 30 minuti: la lancetta lunga fa mezzo giro"}, dal ${[12, 3, 6, 9][m / 15]} al ${[12, 3, 6, 9][e / 15]}. Quando finisce, ${sonoLe(end)}.`,
  // m2.calendario
  cal_tit: (M, y) => `${M} ${y}`,
  cal_l: ["L", "M", "M", "G", "V", "S", "D"],
  cal_pl: ["lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabati", "domeniche"],
  calw_q: (d, M) => `Guarda il foglio di ${M}. Che giorno della settimana è <b>${IT.day(d, M)}</b>?`,
  calw_s: (d, l, w) => `Cerco il numero ${d} sul foglio e salgo lungo la sua colonna fino alla lettera: è ${w === "martedì" ? "la prima M" : w === "mercoledì" ? "la seconda M" : `la ${l}`}. ${cap(d === 1 ? "il 1º" : il(d))} è <b>${w}</b>.`,
  cal7_q: (w, d, M) => `Oggi è ${w} ${d === 1 ? "1º" : d} ${M}. Quale numero avrà ${w === "domenica" ? "la domenica" : `il ${w}`} della settimana prossima?`,
  cal7_s: (d, w) => `Una settimana dopo è di nuovo ${w}: 7 giorni in più. ${d} + 7 = <b>${d + 7}</b>. Sul foglio è subito sotto ${il(d)}, nella stessa colonna.`,
  caln_q: w => `Guarda il foglio del mese. ${w === "domeniche" ? "Quante" : "Quanti"} <b>${w}</b> ha questo mese?`,
  caln_s: (w, ds) => `Cerco la colonna ${w === "domeniche" ? "delle" : "dei"} ${w} e conto i suoi numeri: ${ds.join(", ")}. Sono <b>${ds.length} ${w}</b>.`,
  calf_q: (d1, M, d2) => `Oggi è ${IT.day(d1, M)}. Quanti giorni mancano ${il(d2, { p: "a" })}?`,
  calf_s: (d1, d2) => `Conto sul calendario ${il(d1 + 1, { p: "da" })} ${il(d2, { p: "a" })}: ${Array.from({ length: d2 - d1 }, (_, i) => d1 + 1 + i).join(", ")}. ${vb(d2 - d1, "Manca", "Mancano")} <b>${qty(d2 - d1, "giorno")}</b>. (Anche così: ${d2} − ${d1} = ${d2 - d1}.)`,
  // m2.euros. tienda: [cosa, prezzo minimo e massimo in centesimi]
  din_q: "Quanti soldi ci sono? Scrivi gli euro e i centesimi.",
  eur_f: "€",
  cent: "centesimi",
  din_s: (e, c) => `Conto prima gli euro, cioè le banconote e le monete da 1 € e da 2 €: ${e} €. Poi conto i centesimi: ${c}. In tutto: <b>${e} € e ${qty(c, "centesimo")}</b>.`,
  tienda: [["Una gomma da masticare", 10, 30], ["Una caramella", 10, 25], ["Un lecca-lecca", 30, 60], ["Una matita", 40, 90], ["Una gomma da cancellare", 30, 80],
    ["Una bustina di figurine", 50, 100], ["Un succo piccolo", 60, 120], ["Un gelato", 120, 190], ["Un quaderno piccolo", 110, 190], ["Un filoncino di pane", 60, 120]],
  precio: p => p < 100 ? qty(p, "centesimo") : p % 100 ? `1 € e ${qty(p % 100, "centesimo")}` : "1 €",
  cambio_q: (t, p, e) => `${t} costa ${T.precio(p)} e paghi con una moneta da ${e} €. Quanti centesimi ti danno di resto?`,
  cambio2_q: (t, p, e) => `${t} costa ${T.precio(p)} e paghi con una moneta da ${e} €. Quanto ti danno di resto? Scrivi gli euro e i centesimi.`,
  cambio_s: (pay, p, r) => `${pay / 100} € = ${pay} centesimi${p >= 100 ? `. ${T.precio(p)} = ${p} centesimi` : ""}. ${pay} − ${p} = ${r}. `
    + (r >= 100 ? `Ti danno di resto ${r} centesimi, cioè <b>${r === 100 ? "1 € e 0 centesimi" : T.precio(r)}</b> (1 € = 100 centesimi).` : `Ti danno di resto <b>${qty(r, "centesimo")}</b>.`),
  // ── Unità 7 ──
  // m2.lineas
  lin_q: "Che tipo di linea è?",
  lin_o: ["Retta", "Curva", "Spezzata", "Mista"],
  lin_s: ["Non piega mai: è una linea <b>retta</b>.", "Piega a poco a poco, senza angoli: è una linea <b>curva</b>.", "È fatta di più pezzi dritti uniti: è una linea <b>spezzata</b>.", "Ha un pezzo dritto e un pezzo curvo: è una linea <b>mista</b>."],
  abce_q: "Questa linea è aperta o chiusa?",
  abce_o: ["Aperta", "Chiusa"],
  abce_s: ["Resta un buco: non finisce dove comincia. È <b>aperta</b>.", "Se la segui con il dito, torni al punto di partenza: è <b>chiusa</b>."],
  // m2.poligono
  lados_q: "Quanti lati ha questo poligono?",
  lados_s: n => `Conto i lati uno per uno, senza ripeterne nessuno: ${finoA(n)}. Ha <b>${qty(n, "lato")}</b>.`,
  pol_q: "Come si chiama questo poligono?",
  pol_o: ["Triangolo", "Quadrilatero", "Pentagono", "Esagono", "Ettagono", "Ottagono"],
  pol_s: (n, w) => `Conto i lati: ${finoA(n)}. Ha ${qty(n, "lato")}: è un <b>${w.toLowerCase()}</b>.`,
  // m2.cuerpo (nell’ordine di SOLIDS in gen/mat2.js)
  cue_o: ["Cubo", "Prisma", "Piramide", "Cilindro", "Cono", "Sfera"],
  cue_why: ["ha 6 facce quadrate, tutte uguali", "è come una scatola, con due basi uguali e i lati a forma di rettangolo", "ha una base e delle facce a forma di triangolo che finiscono a punta",
    "ha due basi rotonde e una parte curva", "ha una base rotonda e finisce a punta", "è rotonda da tutte le parti"],
  cue_q: "Quale solido geometrico è?",
  cue_s: (w, why) => `È ${UN(w)}: ${why}.`,
  cue_cosas: [["un dado", 0], ["un cubetto di ghiaccio", 0], ["un mattone", 1], ["un cartone di latte", 1], ["una scatola di cereali", 1], ["una piramide d’Egitto", 2], ["un barattolo di pomodoro", 3], ["una colla stick", 3], ["la cialda di un gelato", 4], ["un imbuto capovolto", 4], ["una palla", 5], ["una biglia", 5], ["un’arancia", 5]],
  cuecosa_q: w => `Che forma ha ${w}?`,
  cuecosa_s: (w, c, why) => `${w} ha la forma di ${UN(c)}. ${SOL_F.test(c) ? "La" : "Il"} ${c} ${why}.`,
  rueda_q: "Questo solido può rotolare?",
  rueda_s: (w, rolls, k) => { const W = `${SOL_F.test(w) ? "La" : "Il"} ${w}`; return rolls ? `${W} ha una parte curva: <b>sì</b>, può rotolare${k === 5 ? "" : " (se lo metti sdraiato)"}.` : `${W} ha solo facce piane: <b>no</b>, non rotola. Scivola o resta ${SOL_F.test(w) ? "ferma" : "fermo"}.`; },
  // m2.simpareja
  izq: "a sinistra", der: "a destra",
  sp_q: "Il quadretto blu ha un compagno simmetrico dall’altra parte della linea rossa (l’asse). Dove va il suo compagno?",
  sp_o: (n, side) => `${qty(n, "quadretto")} ${side} dell’asse`,
  sp_s: (d, from, to) => `Conto i quadretti partendo dall’asse: il quadretto blu è a ${qty(d, "quadretto")}, ${from}. Il suo compagno va allo stesso numero di quadretti, ma dall’altra parte: <b>${qty(d, "quadretto")} ${to} dell’asse</b>.`,
  // m2.camino
  cam_h: (n, right) => `${qty(n, "casella")} a ${right ? "destra" : "sinistra"}`,
  cam_v: (n, up) => `${n} verso ${up ? "l’alto" : "il basso"}`,
  cam_o: (h, v) => `${h} e ${v}`,
  cam_q: "Il robot verde (R) vuole arrivare alla stella. Quale percorso deve seguire?",
  cam_s: (h, v) => `Conto le caselle partendo dal robot, senza contare la sua. Fino alla colonna della stella: ${h}. Poi, fino alla sua riga: ${v}. Il percorso è <b>${h} e ${v}</b>.`,
  camn_q: "Il robot verde (R) va fino alla stella: prima a destra o a sinistra e poi verso l’alto o verso il basso. Quante caselle fa in tutto?",
  camn_s: (h, v, a, b) => `Senza contare la casella di partenza: ${h} e ${v}. In tutto, ${a} + ${b} = <b>${qty(a + b, "casella")}</b>.`,
  camlet_q: (h, v) => `Il robot verde (R) fa ${h} e poi ${v}. Su quale lettera arriva?`,
  camlet_s: (h, v, l) => `Parto dal robot, senza contare la sua casella: ${h} e poi ${v}. Arriva sulla lettera <b>${l}</b>.`,
  // ── Unità 8 ──
  // m2.barras (nomi corti: le etichette stanno a 56 px)
  cats: ["calcio", "danza", "nuoto", "tennis", "ciclismo"],
  bar_q: c => `${GRAFICO} Quanti bambini hanno scelto <b>${sport(c)}</b>?`,
  bar_s: (c, n) => `La barra ${sport(c, "di")} arriva ${il(n, { p: "a" })}: vuol dire <b>${qty(n, "bambino")}</b>.`,
  barmas_q: `${GRAFICO} Qual è lo sport scelto da <b>più</b> bambini?`,
  barmenos_q: `${GRAFICO} Qual è lo sport scelto da <b>meno</b> bambini?`,
  barmas_s: (c, big) => `La barra più ${big ? "alta" : "bassa"} è quella ${sport(c, "di", 1)}.`,
  bartot_q: `${GRAFICO} Quanti bambini ci sono in tutto?`,
  bartot_s: (sum, r) => `Sommo tutte le barre: ${sum} = <b>${qty(r, "bambino")}</b>.`,
  bardif_q: (a, b) => `${GRAFICO} Quanti bambini in più hanno scelto ${sport(a, "", 1)} rispetto ${sport(b, "a", 1)}?`,
  bardif_s: (a, va, b, vb2) => `La barra ${sport(a, "di")} arriva ${il(va, { p: "a" })} e quella ${sport(b, "di")} ${il(vb2, { p: "a" })}. Per confrontare, sottraggo: ${va} − ${vb2} = <b>${qty(va - vb2, "bambino")}</b> in più.`,
  // m2.palotes (i colori come nomi: il rosso, l’arancione)
  colores: ["rosso", "blu", "verde", "giallo", "arancione", "viola"],
  pal_q: "Quanti voti segnano queste stanghette?",
  pal_s: n => {
    const g = Math.floor(n / 5), r = n % 5;
    if (!g) return `Non c’è nessun gruppo completo. Conto le stanghette: ${finoA(n)}. ${vb(n, "È", "Sono")} <b>${qty(n, "voto")}</b>.`;
    return `${g === 1 ? "C’è un gruppo completo, che vale 5" : `Ogni gruppo completo vale 5: ${Array.from({ length: g }, (_, i) => 5 * (i + 1)).join(", ")}`}. `
      + (r ? `Poi ${r === 1 ? "c’è un’altra stanghetta" : `ci sono altre ${r} stanghette`}: ${5 * g} + ${r} = <b>${qty(n, "voto")}</b>.` : `Non ci sono altre stanghette: sono <b>${qty(n, "voto")}</b>.`);
  },
  paltot_q: `${VOTI} Quanti bambini hanno votato in tutto?`,
  paltot_s: (rows, sum, r) => `Prima trasformo le stanghette in numeri (di 5 in 5, e poi le altre): ${rows}. Poi sommo: ${sum} = <b>${qty(r, "bambino")}</b>.`,
  paluno_q: c => `${VOTI} Quanti voti ha ${ilB(c)}?`,
  paldif_q: (a, b) => `${VOTI} Quanti voti in più ha ${ilB(a)} rispetto ${ilB(b, { p: "a" })}?`,
  paldif_s: (a, na, b, nb) => `Conto le stanghette di 5 in 5: ${il(a)} ha ${qty(na, "voto")} e ${il(b)} ne ha ${nb}. Per confrontare, sottraggo: ${na} − ${nb} = <b>${qty(na - nb, "voto")}</b> in più.`,
  // ── m2.ordinal ──
  OD: {
    ordM: ["primo", "secondo", "terzo", "quarto", "quinto", "sesto", "settimo", "ottavo", "nono", "decimo"],
    ordF: ["prima", "seconda", "terza", "quarta", "quinta", "sesta", "settima", "ottava", "nona", "decima"],
    fig: [["il cerchio", 0], ["il quadrato", 0], ["il triangolo", 0], ["la stella", 1], ["il cuore", 0], ["il rettangolo", 0]],
    col: [["rosso", "rossa"], ["blu", "blu"], ["verde", "verde"], ["giallo", "gialla"], ["viola", "viola"]],
    nom: (fig, col) => `${fig} ${col}`,
    delante: "scivolo",
    cola_q: (x, back) => `Le figure fanno la fila per lo scivolo. A che posto è <b>${x}</b>, partendo <b>${back ? "dal fondo" : "da davanti"}</b>?`,
    cola_s: (x, before, pos, w, back, f) => `${back ? `Dietro ${x}` : `Davanti ${x.replace(/^il /, "al ").replace(/^la /, "alla ")}`} ${before === 0 ? "non c’è nessuna figura" : before === 1 ? "c’è 1 figura" : `ci sono ${before} figure`}. Quindi, partendo ${back ? "dal fondo" : "da davanti"}, è al posto numero ${pos}: è ${ilOrd(w, f)}.`,
    lee_q: a => `Come si legge <b>${a}</b>?`,
    lee_s: (a, n, f, w) => `${a} è il posto numero ${n}, e la letterina «${f ? "a" : "o"}» ci dice che la parola è ${f ? "femminile" : "maschile"}: <b>${w}</b>.`,
    esc_q: w => `Come si scrive in cifre l’ordinale «<b>${w}</b>»?`,
    esc_s: (w, n, f, a) => `«${cap(w)}» è il posto numero ${n}. Si scrive con il numero e una letterina «${f ? "a" : "o"}» in alto, perché la parola è ${f ? "femminile" : "maschile"}: <b>${a}</b>.`,
    nombres: NOMI_FILA,
    delante_q: (x, f, a) => `Nella fila della mensa, ${x} è ${ilOrd(a, f, 1)}. Quanti bambini ha davanti?`,
    delante_s: (p, f) => p === 2 ? `Davanti a ${f ? "lei" : "lui"} c’è solo il 1º: <b>1 bambino</b>.` : `Davanti a ${f ? "lei" : "lui"} ci sono quelli dal 1º ${ilOrd(`${p - 1}º`, 0, 1, "a")}: <b>${qty(p - 1, "bambino")}</b>.`,
    detras_q: (x, f, N, a) => `In una fila ci sono ${qty(N, "bambino")} ${IT.et(x)} è ${ilOrd(a, f, 1)} partendo da davanti. Quanti bambini ha dietro?`,
    detras_s: (N, p, f) => `Nella fila ci sono ${qty(N, "bambino")}. ${f ? "Lei" : "Lui"} e ${p === 2 ? "chi ha davanti" : `${il(p - 1, { pl: true })} che ha davanti`} sono ${p}. Dietro ne ${vb(N - p, "resta", "restano")} ${N} − ${p} = <b>${N - p}</b>.`,
    desde_q: (x, f, N, a) => `In una fila ci sono ${qty(N, "bambino")} ${IT.et(x)} è ${ilOrd(a, f, 1)} partendo da davanti. A che posto è partendo dal fondo?`,
    desde_s: (x, N, p, back, w) => `Dietro ${IT.to(x)} ${vb(N - p, "c’è", "ci sono")} ${N} − ${p} = ${qty(N - p, "bambino")}. Partendo dal fondo, ${x} viene subito dopo${N - p === 1 ? "" : " di loro"}: è ${ilOrd(w, NOMI_FILA.some(([n, f]) => n === x && f))}.`,
    dias: ["lunedì", "martedì", "mercoledì", "giovedì", "venerdì", "sabato", "domenica"],
    dia_q: w => `Se cominci da lunedì, qual è ${ilB(w)} giorno della settimana?`,
    dia_s: (list, d, w) => `Conto partendo da lunedì: ${list}. ${cap(il(w))} giorno è <b>${d}</b>.`,
    meses: ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"],
    mes_q: w => `Qual è ${ilB(w)} mese dell’anno?`,
    mesl_q: m => `Che posto occupa <b>${m}</b> tra i mesi dell’anno?`,
    mes_s: (list, m, w) => `Conto partendo da gennaio: ${list}. ${cap(m)} è ${ilB(w)} mese dell’anno.`,
    ult_q: N => `In una gara arrivano ${N} corridori. A che posto arriva l’ultimo?`,
    ult_s: (N, w) => `Se i corridori sono ${N}, l’ultimo arriva al posto numero ${N}: è ${ilB(w)}.`,
    desp_q: w => `Quale ordinale viene subito <b>dopo</b> «${w}»?`,
    ant_q: w => `Quale ordinale viene subito <b>prima</b> di «${w}»?`,
    sig_s: (w, a, r, ar, after) => `«${cap(w)}» è ${a}; subito ${after ? "dopo" : "prima"} viene ${ar}: <b>${r}</b>.`,
  },
  // ── m2.medirojo ──
  MO: {
    nombres: [["Sara", 1], ["Leo", 0], ["Anna", 1], ["Enea", 0], ["Nora", 1], ["Omar", 0]],
    // [posto, metri (min., max.)]
    sitios: [["la sua camera", 3, 5], ["il corridoio", 4, 9], ["la cucina", 3, 5], ["il soggiorno", 4, 7], ["l’aula", 6, 9]],
    pasos_q: (x, w, n) => `${x} attraversa ${w} in ${qty(n, "passo")}. Se 2 passi sono più o meno 1 metro, quanti metri è ${lungo(w)} ${posto(w)}, più o meno?`,
    pasos_s: (n, m, w) => `${cap(il(`${n} passi`, { pl: true }))} sono ${qty(m, "coppia|f|coppie")} di passi, e ogni coppia è più o meno 1 metro: ${posto(w)} è ${lungo(w)} circa <b>${qty(m, "metro")}</b>.`,
    // [cosa, spanne (min., max.)]
    palmos: [["un quaderno", 2, 2], ["un cuscino", 2, 3], ["un tavolo", 4, 6], ["uno scaffale", 4, 6], ["un tappeto piccolo", 5, 6], ["una mensola", 4, 6]],
    palmo_q: (w, n) => `La tua spanna è lunga circa 15 cm. ${cap(w)} è ${lungo(w)} ${qty(n, "spanna")}. Quanti centimetri è ${lungo(w)}, più o meno?`,
    palmo_s: (n, w) => `Sommo 15 cm per ogni spanna: ${Array(n).fill(15).join(" + ")} = ${15 * n}. ${cap(w)} è ${lungo(w)} circa <b>${15 * n} cm</b>.`,
    vasos_q: l => `Un bicchiere d’acqua è più o meno un quarto di litro. Quanti bicchieri riempi con ${l === 1 ? "una bottiglia" : `${l} bottiglie`} da 1 litro, più o meno?`,
    vasos_s: l => `Un litro ha quattro quarti: con ogni bottiglia riempi circa 4 bicchieri.${l > 1 ? ` ${Array(l).fill(4).join(" + ")} = ${4 * l}.` : ""} Quindi riempi circa <b>${qty(4 * l, "bicchiere")}</b>.`,
    litros_q: v => `Un bicchiere d’acqua è più o meno un quarto di litro. Con una caraffa riempi ${qty(v, "bicchiere")}. Quanti litri ci stanno nella caraffa, più o meno?`,
    litros_s: v => `Ogni 4 bicchieri sono più o meno 1 litro. Con ${qty(v, "bicchiere")} ${vb(v / 4, "ho 1 gruppo", `ho ${v / 4} gruppi`)} da 4: nella caraffa ${vb(v / 4, "ci sta", "ci stanno")} circa <b>${qty(v / 4, "litro")}</b>.`,
    bank_q: sistema([w => `Quanto è ${femm(w) ? "alta" : "alto"}, più o meno, ${w}?`, w => `Quanto è ${lungo(w)}, più o meno, ${w}?`, w => `Quanto pesa, più o meno, ${w}?`, w => `Quanta acqua ci sta, più o meno, ${nel(w)}?`]),
    // [che cosa, 0 altezza · 1 lunghezza · 2 peso · 3 capacità, risposte (prima quella giusta), spiegazione]
    bank: [
      ["la porta della tua classe", 0, ["Circa 2 metri", "Circa 20 centimetri", "Circa 20 metri"], "Un adulto passa dalla porta senza abbassarsi: la porta è un po’ più alta di lui, <b>circa 2 metri</b>."],
      ["il tuo letto", 1, ["Circa 2 metri", "Circa 20 centimetri", "Circa 20 metri"], "Nel tuo letto ci sta un adulto sdraiato: è lungo <b>circa 2 metri</b>, più o meno 4 passi."],
      ["una matita nuova", 1, ["Circa 15 centimetri", "Circa 15 metri", "Circa 2 centimetri"], "Una matita nuova è lunga più o meno come la tua spanna: <b>circa 15 centimetri</b>."],
      ["un autobus", 1, ["Circa 12 metri", "Circa 12 centimetri", "Circa 120 metri"], "Per andare da una punta all’altra di un autobus fai circa 24 passi, cioè 12 coppie: <b>circa 12 metri</b>."],
      ["il tuo banco", 1, ["Circa 60 centimetri", "Circa 6 centimetri", "Circa 6 metri"], "È lungo circa 4 spanne: 15 + 15 + 15 + 15 = 60, <b>circa 60 centimetri</b>."],
      ["un libro di scuola", 1, ["Circa 30 centimetri", "Circa 3 centimetri", "Circa 3 metri"], "È lungo circa 2 spanne: 15 + 15 = 30, <b>circa 30 centimetri</b>."],
      ["la lavagna della tua classe", 1, ["Circa 3 metri", "Circa 30 centimetri", "Circa 30 metri"], "Per andare da una parte all’altra fai circa 6 passi, cioè 3 coppie: <b>circa 3 metri</b>."],
      ["un gatto", 2, ["Circa 4 kg", "Circa 40 kg", "Circa 400 kg"], "Un gatto pesa come pochi pacchi di riso da 1 kg: <b>circa 4 kg</b>. 40 kg è il peso di un bambino grande."],
      ["un’anguria grande", 2, ["Circa 5 kg", "Circa 50 kg", "Circa 500 kg"], "Pesa come 5 pacchi di riso: <b>circa 5 kg</b>. 50 kg può essere il peso di un adulto!"],
      ["il tuo zaino di scuola", 2, ["Circa 3 kg", "Circa 30 kg", "Circa 300 kg"], "Pesa come 3 pacchi di riso da 1 kg: <b>circa 3 kg</b>. Uno zaino da 30 kg non riusciresti nemmeno a sollevarlo!"],
      ["un bambino di 2ª primaria", 2, ["Circa 25 kg", "Circa 2 kg", "Circa 250 kg"], "Un bambino di 7 o 8 anni pesa come 25 pacchi di riso: <b>circa 25 kg</b>. 2 kg è meno del peso di un neonato."],
      ["un adulto", 2, ["Circa 70 kg", "Circa 7 kg", "Circa 700 kg"], "Un adulto pesa <b>circa 70 kg</b>. 7 kg è il peso di un gatto grande e 700 kg è quello di un cavallo!"],
      ["il secchio per lavare i pavimenti", 3, ["Circa 6 litri", "Circa 60 litri", "Circa 600 litri"], "Immagina di versare nel secchio delle bottiglie da 1 litro: ce ne stanno circa 6, quindi <b>circa 6 litri</b>."],
      ["un secchiello da spiaggia", 3, ["Circa 2 litri", "Circa 20 litri", "Circa 200 litri"], "Ci sta l’acqua di 2 bottiglie grandi: <b>circa 2 litri</b>. 200 litri non ci stanno nemmeno in una vasca da bagno piccola!"],
      ["una tanica", 3, ["Circa 5 litri", "Circa 50 litri", "Circa 500 litri"], "In una tanica ci sta l’acqua di 5 bottiglie grandi: <b>circa 5 litri</b>."],
      ["una vasca da bagno", 3, ["Circa 200 litri", "Circa 2 litri", "Circa 20 litri"], "In una vasca da bagno ci sta l’acqua di tantissime bottiglie: <b>circa 200 litri</b>. 2 litri sono solo 2 bottiglie."],
    ],
    pesados: ["lo zaino", "la borsa della spesa", "la scatola dei giocattoli", "il cesto della frutta"],
    kg_q: (x, a, y, b) => `${cap(x)} pesa come ${qty(a, "pacco")} di riso da 1 kg e ${y} come ${qty(b, "pacco")}. Quanti chili pesano insieme, più o meno?`,
    kg_s: (a, b) => `Ogni pacco di riso pesa 1 kg: ${a} + ${b} = ${a + b}. Insieme pesano circa <b>${a + b} kg</b>.`,
    cubos: ["il secchio per lavare i pavimenti", "una pentola grande", "un annaffiatoio grande"],
    bot_q: (w, n, u) => `${cap(nel(w))} ${vb(n, "ci sta", "ci stanno")} circa ${qty(n, "bottiglia")} da 1 litro. Hai già versato ${qty(u, "bottiglia")}. Quanti altri litri ci stanno, più o meno?`,
    bot_s: (n, u) => `Ogni bottiglia è 1 litro: ci ${vb(n, "sta", "stanno")} circa ${qty(n, "litro")} e ne hai già ${u === 1 ? "versato 1" : `versati ${u}`}. ${n} − ${u} = <b>${qty(n - u, "litro")}</b>.`,
    quien_q: (a, e1, b, e2, w, m, cm) => `${a} dice che ${posto(w)} è ${lungo(w)} circa ${qty(e1, "metro")}. ${b} dice circa ${qty(e2, "metro")}. Poi misurano con il metro a nastro: ${m} m e ${cm} cm. Chi ha fatto la stima migliore?`,
    quien_s: (m, cm, g, b, who) => `La misura vera, ${m} m e ${cm} cm, è vicina a ${g} m e molto lontana da ${b} m: la stima migliore è quella di <b>${who}</b>. Una buona stima è vicina alla misura vera.`,
  },
};
IT.wrap(T);
Object.assign(S, T);
})();
