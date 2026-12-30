/* WikiAula — testi di gen/mat7.js (Matematica, 2ª media · Unità 1 e 2: numeri naturali e divisibilità), in italiano.
   Queste chiavi stanno direttamente in WA.I18N.it.gen (non in .m7). Forma: «tu» nelle domande, prima persona nelle soluzioni.
   Gli elenchi che il codice unisce con la virgola passano al punto e virgola (semi); MCD(30; 45), mcm(4; 6).
   Divisione con resto: «130 : 60 fa 2 con il resto di 10». */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const { il, qty, v: vb, and, cap, PLACE } = IT;
const semi = s => String(s).replace(/, /g, "; ");
const ultima = n => String(n).slice(-1);
const VOLTE = ["", "una volta", "due volte", "tre volte", "quattro volte", "cinque volte", "sei volte", "sette volte", "otto volte", "nove volte"];
const zeri = k => qty(k, "zero");
const POSTI = PLACE.slice(0, 9).map(x => x === "milioni" ? "unità di milioni" : x);   // «nel posto delle unità di milioni», «alle decine»
const T = {
  posNames: POSTI,
  posName1: POSTI,
  // Sistema decimale
  posicional_q: (n, d) => `Nel numero <b>${n}</b>, quanto vale la cifra <b>${d}</b>?`,
  posicional_s: (d, pos, v) => `La cifra ${d} è nel posto delle ${pos}, quindi vale <b>${v}</b>.`,
  orden_q: (n, pos) => `Quale cifra occupa il posto delle ${pos} nel numero <b>${n}</b>?`,
  orden_s: (n, pos, d, walk) => `Conto da destra: ${walk.map(([name, x], i) => `${name} ${i === walk.length - 1 ? `<b>${x}</b>` : x}`).join(", ")}. La cifra delle ${pos} di ${n} è ${il(`<b>${d}</b>`)}.`,
  redondeo_q: (n, pos) => `Arrotonda <b>${n}</b> alle ${pos}.`,
  redondeo_s: (look, up, r) => `Guardo solo la cifra subito a destra: è ${look}. ${up ? "È 5 o più, quindi aggiungo 1 alla cifra da arrotondare" : "È minore di 5, quindi lascio com’è la cifra da arrotondare"}. Quelle alla sua destra diventano zeri: <b>${r}</b>.`,
  descomp_q: e => `Quale numero è <b>${e}</b>?`,
  descomp_s: (vals, sum, r, zeros, mixed) => `Calcolo ogni prodotto: ${vals.join("; ")}.<br>${mixed ? "Sommo, dal numero più grande al più piccolo: " : "Sommo: "}${sum} = <b>${r}</b>.` +
    (zeros.length ? `<br>Non ci sono ${zeros.length < 2 ? zeros[0] : `${zeros.slice(0, -1).join(", ")} né ${zeros[zeros.length - 1]}`}: in ${zeros.length > 1 ? "quei posti" : "quel posto"} va uno 0.` : ""),
  letras_q: w => `Scrivi in cifre: <i>${w}</i>.`,
  letras_s: (groups, r) => `Separo le classi: ${groups.map(x => x.w ? `«${x.w}» → ${x.g}` : `${["i milioni", "le migliaia", "le unità"][x.cls]} non si nominano → ${x.g}`).join(" | ")}. Ogni classe, tranne la prima, ha tre cifre: si scrive <b>${r}</b>.`,
  // Operazioni
  division_q: (a, b) => `Calcola la divisione <b>${a} : ${b}</b>.`,
  division_f: ["Quoziente", "Resto"],
  division_s: (a, b, q, r) => `${a} = ${b} · ${q} + ${r}. Il quoziente è <b>${q}</b> e il resto è <b>${r}</b> (il resto è sempre minore del divisore).`,
  dividendo_q: (d, q, r) => `In una divisione il divisore è <b>${d}</b>, il quoziente è <b>${q}</b> e il resto è <b>${r}</b>. Qual è il dividendo?`,
  dividendo_s: (d, q, r, D) => `Dividendo = divisore · quoziente + resto = ${d} · ${q} + ${r} = <b>${D}</b>.`,
  distrib_q: e => `Calcola nel modo più rapido: <b>${e}</b>`,
  distrib_s: (a, b, c, s, r) => `Raccolgo ${il(a)} a fattore comune: ${a} · (${b} + ${c}) = ${a} · ${s} = <b>${r}</b>.`,
  distrib_s2: (a, b, c, s, r) => `Raccolgo ${il(a)} a fattore comune: ${a} · (${b} − ${c}) = ${a} · ${s} = <b>${r}</b>.`,
  problemas: [
    { q: (a, b, c) => `Un teatro ha ${a} file da ${b} poltrone. Se restano vuote ${c} poltrone, quanti spettatori ci sono in teatro?`,
      s: (a, b, c, r) => `Poltrone: ${a} · ${b} = ${a * b}. Spettatori: ${a * b} − ${c} = <b>${r}</b>.`, f: (a, b, c) => a * b - c },
    { q: (a, b, c) => `Una panetteria prepara ${a} panini al giorno e li mette in sacchetti da ${b}. Quanti sacchetti riempie in ${c} giorni?`,
      s: (a, b, c, r) => `In un giorno riempie ${a} : ${b} = ${a / b} sacchetti. In ${c} giorni: ${a / b} · ${c} = <b>${r}</b>.`, f: (a, b, c) => a / b * c, div: true },
    { q: (a, b, c) => `Lucia ha ${a} €. Compra ${b} quaderni da ${c} € l’uno. Quanti euro le restano?`,
      s: (a, b, c, r) => `Spende ${b} · ${c} = ${b * c} €. Le ${r === 1 || r === "1" ? "resta" : "restano"} ${a} − ${b * c} = <b>${r}</b> €.`, f: (a, b, c) => a - b * c, money: true },
    { q: (a, b, c) => `Un camion trasporta ${a} casse da ${b} bottiglie. Durante il viaggio si rompono ${c} bottiglie. Quante bottiglie arrivano intere?`,
      s: (a, b, c, r) => `Bottiglie: ${a} · ${b} = ${a * b}. Intere: ${a * b} − ${c} = <b>${r}</b>.`, f: (a, b, c) => a * b - c },
  ],
  // Ordine delle operazioni
  jer_q: e => `Calcola: <b>${e}</b>`,
  jer_s_intro: "Prima le parentesi tonde e quadre (partendo da quelle interne), poi le potenze, dopo le moltiplicazioni e le divisioni e alla fine le addizioni e le sottrazioni; sullo stesso gradino, da sinistra a destra:",
  paren_q: (e, v) => `Dove bisogna mettere le parentesi perché <b>${e}</b> dia <b>${v}</b>?`,
  paren_none: "In nessun posto: dà già quel risultato",
  paren_s: (e, v) => `${e} = <b>${v}</b>.`,
  paren_s_none: (steps, change, other) => `Anche senza parentesi la moltiplicazione si fa per prima: ${steps.map((s, i) => i === steps.length - 1 ? `<b>${s}</b>` : s).join(" = ")}. Non serve nessuna parentesi: con ${change} verrebbe ${other}.`,
  // Potenze
  potvalor_q: p => `Calcola <b>${p}</b>.`,
  potvalor_s: (prod, r) => `${prod} = <b>${r}</b>.`,
  potpartes_q: (p, what) => `Nella potenza <b>${p}</b>, qual è ${what === "b" ? "la base" : "l’esponente"}?`,
  potpartes_s: (b, e) => `La base è il numero che si ripete come fattore (${b}) e l’esponente indica quante volte si ripete (${e}).`,
  potprod_q: e => `Scrivi come una sola potenza: <b>${e}</b>`,
  potprod_s: (b, m, n, r) => `Con la stessa base si sommano gli esponenti: ${b}<sup>${m}+${n}</sup> = <b>${r}</b>.`,
  potcoc_s: (b, m, n, r) => `Con la stessa base si sottraggono gli esponenti: ${b}<sup>${m}−${n}</sup> = <b>${r}</b>.`,
  potpot_s: (b, m, n, r) => `Nella potenza di una potenza si moltiplicano gli esponenti: ${b}<sup>${m}·${n}</sup> = <b>${r}</b>.`,
  potdiez_q: e => `Quale numero è <b>${e}</b>?`,
  potdiez_s: (k, r) => `10<sup>${k}</sup> è un 1 seguito da ${zeri(k)}, quindi il risultato è <b>${r}</b>.`,
  potarea_q: l => `Un cortile quadrato ha il lato di ${l} m. Qual è la sua area in m²?`,
  potarea_s: (l, r) => `Area del quadrato = lato<sup>2</sup> = ${l}<sup>2</sup> = <b>${r}</b> m².`,
  potcubo_q: l => `Una scatola a forma di cubo ha lo spigolo di ${l} cm. Qual è il suo volume in cm³?`,
  potcubo_s: (l, r) => `Volume del cubo = spigolo<sup>3</sup> = ${l}<sup>3</sup> = <b>${r}</b> cm³.`,
  // Radici
  raiz_q: r => `Calcola <b>${r}</b>.`,
  raiz_s: (n, r) => `${r}<sup>2</sup> = ${n}, quindi la radice è <b>${r}</b>.`,
  raizent_q: r => `Calcola la radice intera di <b>${r}</b> e il suo resto.`,
  raizent_f: ["Radice intera", "Resto"],
  raizent_s: (n, r, s) => `${r}<sup>2</sup> = ${r * r} ≤ ${n} &lt; ${(r + 1) * (r + 1)} = ${r + 1}<sup>2</sup>. La radice intera è <b>${r}</b> e il resto è ${n} − ${r * r} = <b>${s}</b>.`,
  raizentre_q: r => `<b>${r}</b> è tra due numeri naturali consecutivi. Quali?`,
  raizentre_f: ["Tra", "e"],
  raizentre_s: (n, a) => `${a}<sup>2</sup> = ${a * a} e ${a + 1}<sup>2</sup> = ${(a + 1) * (a + 1)}; poiché ${a * a} &lt; ${n} &lt; ${(a + 1) * (a + 1)}, la radice è tra <b>${a}</b> e <b>${a + 1}</b>.`,
  raizlado_q: a => `Un orto quadrato ha un’area di ${a} m². Quanti metri misura il suo lato?`,
  raizlado_s: (a, l) => `Il lato è la radice quadrata dell’area: √${a} = <b>${l}</b> m, perché ${l}<sup>2</sup> = ${a}.`,
  raizlado_t: (a, tant, l) => `Il lato è la radice quadrata dell’area, √${a}.<br>${tant}<br>Il lato misura <b>${l}</b> m.`,
  raiz_tant_dec: (r, n) => `Non è nella tabella dei quadrati, ma è una decina intera: ${r}<sup>2</sup> = ${r} · ${r} = ${n}, quindi la radice è <b>${r}</b>.`,
  raiz_tant: (k, k2, K, K2, last, ends, cands, r, n) => {
    const tries = [];
    for (const c of cands) { tries.push(c === r ? `${c}<sup>2</sup> = ${n} ✓` : `${c}<sup>2</sup> = ${c * c}, no`); if (c === r) break; }
    return `Non è nella tabella: procedo per tentativi, cominciando dalle decine. ${k}<sup>2</sup> = ${k2} e ${K}<sup>2</sup> = ${K2}, quindi la radice è tra ${k} e ${K}. ` +
      `${n} finisce per ${last}, e hanno un quadrato che finisce per ${last} solo i numeri che finiscono per ${ends.join(" o per ")}` +
      `${cands.length > 1 ? `: i candidati sono ${cands.join(" e ")}` : `: il candidato è ${cands[0]}`}. Provo: ${tries.join("; ")}. La radice è <b>${r}</b>.`; },
  raizent_tant: (n, k, K, r, s) => `Procedo per tentativi, cominciando dalle decine: ${k}<sup>2</sup> = ${k * k} ≤ ${n} &lt; ${K * K} = ${K}<sup>2</sup>, quindi la radice intera è ${r === k ? `${k} o un numero tra ${k} e ${K}` : `tra ${k} e ${K}`}. ` +
    `Mi avvicino: ${r}<sup>2</sup> = ${r * r} ci sta e ${r + 1}<sup>2</sup> = ${(r + 1) * (r + 1)} è troppo. La radice intera è <b>${r}</b> e il resto è ${n} − ${r * r} = <b>${s}</b>.`,
  // Strategie per risolvere i problemi (m7.heur)
  heur_pares: [
    // chico: quello con meno zampe o ruote (na); grande: quello con più (nb); fa/fb: femminile; un: singolare di «pie»
    { lugar: "In una fattoria", todo: "animali", pie: "zampe", un: "zampa", chico: "galline", grande: "conigli", uno: "una gallina", otro: "un coniglio", fa: true, fb: false, na: 2, nb: 4 },
    { lugar: "In un recinto", todo: "animali", pie: "zampe", un: "zampa", chico: "anatre", grande: "pecore", uno: "un’anatra", otro: "una pecora", fa: true, fb: true, na: 2, nb: 4 },
    { lugar: "In un parcheggio", todo: "veicoli", pie: "ruote", un: "ruota", chico: "moto", grande: "auto", uno: "una moto", otro: "un’auto", fa: true, fb: true, na: 2, nb: 4 },
    { lugar: "In un negozio di biciclette", todo: "veicoli", pie: "ruote", un: "ruota", chico: "biciclette", grande: "tricicli", uno: "una bicicletta", otro: "un triciclo", fa: true, fb: false, na: 2, nb: 3 },
    { lugar: "In una mensa", todo: "posti a sedere", pie: "gambe", un: "gamba", chico: "sgabelli a 3 gambe", grande: "sedie a 4 gambe", uno: "uno sgabello", otro: "una sedia", fa: false, fb: true, na: 3, nb: 4 },
  ],
  heur_patas_q: (P, n, total, askBig) => `${P.lugar} ci sono ${n} ${P.todo} tra ${P.chico} e ${P.grande}, con ${total} ${P.pie} in tutto. ${(askBig ? P.fb : P.fa) ? "Quante" : "Quanti"} ${(askBig ? P.grande : P.chico).split(" ")[0]} ci sono?`,
  heur_patas_s: (P, n, total, big, small) => {
    const d = P.nb - P.na, base = n * P.na, w = s => s.split(" ")[0];
    return `Procedo per tentativi, con ordine. Se fossero ${P.fa ? "tutte" : "tutti"} ${w(P.chico)}: ${n} · ${P.na} = ${base} ${P.pie}. Ne ${vb(total - base, "manca", "mancano")} ${total} − ${base} = ${total - base}.<br>` +
      `Ogni volta che sostituisco ${P.uno} con ${P.otro} ${d === 1 ? `c’è 1 ${P.un}` : `ci sono ${d} ${P.pie}`} in più: ${d === 1 ? `servono ${big} sostituzioni` : `${total - base} : ${d} = ${big} sostituzioni`}.<br>` +
      `Ci sono <b>${big} ${w(P.grande)}</b> e <b>${small} ${w(P.chico)}</b>. Controllo: ${small} · ${P.na} + ${big} · ${P.nb} = ${small * P.na} + ${big * P.nb} = ${total} ✓`; },
  heur_num_q: (a, b, plus, c) => `Penso un numero, lo moltiplico per ${a}, ${plus ? "aggiungo" : "tolgo"} ${b} e ottengo ${c}. Quale numero ho pensato?`,
  heur_num_s: (a, b, plus, c, x) => `Parto dalla fine e annullo ogni passaggio con l’operazione inversa:<br>` +
    `${plus ? `prima di aggiungere ${b} avevo ${c} − ${b} = ${c - b}` : `prima di togliere ${b} avevo ${c} + ${b} = ${c + b}`};<br>` +
    `prima di moltiplicare per ${a} avevo ${x * a} : ${a} = <b>${x}</b>.<br>Controllo: ${x} · ${a} ${plus ? "+" : "−"} ${b} = ${x * a} ${plus ? "+" : "−"} ${b} = ${c} ✓`,
  heur_apret_q: (n, ctx) => ctx ? `In un campionato di ${n} squadre, ogni squadra gioca una sola volta contro ciascuna delle altre. Quante partite si giocano in tutto?`
    : `A una festa ci sono ${n} persone e ognuna stringe la mano una sola volta a ciascuna delle altre. Quante strette di mano ci sono?`,
  heur_apret_s: (n, ctx, terms, r) => ctx ? `Comincio dai casi più piccoli e cerco una regola. La prima squadra gioca contro le altre ${n - 1}; la seconda contro ${n - 2} nuove (con la prima ha già giocato); la terza, ${n === 4 ? "che è la penultima, solo contro l’ultima" : `contro ${n - 3} nuove… e la penultima contro 1`}.<br>Totale: ${terms} = <b>${r}</b> partite.`
    : `Comincio dai casi più piccoli e cerco una regola. La prima persona saluta le altre ${n - 1}; la seconda ne saluta ${n - 2} nuove (la prima l’ha già salutata); la terza${n === 4 ? ", che è la penultima, saluta solo l’ultima" : ` ne saluta ${n - 3} nuove… e la penultima ne saluta 1`}.<br>Totale: ${terms} = <b>${r}</b> strette di mano.`,
  heur_animal: ["Una lumaca", "Una rana", "Una lucertola"],
  heur_pozo_q: (who, h, up, down) => `${who} è in fondo a un pozzo di ${h} m. Ogni giorno sale di ${up} m e ogni notte scivola giù di ${down} m. In quale giorno esce dal pozzo? (Scrivi il numero del giorno.)`,
  heur_pozo_s: (h, up, down, g, day, sPrev, s) => `Faccio una tabella. In un giorno e una notte guadagna ${up} − ${down} = ${g} m, quindi ogni mattina comincia ${g} m più in alto: il giorno 1 a 0 m, il giorno 2 a ${g} m, il giorno 3 a ${2 * g} m…<br>` +
    `Il giorno ${day - 1} comincia a ${sPrev} m e sale fino a ${sPrev + up} m: non arriva a ${h} m e scivola.<br>` +
    `Il giorno ${day} comincia a ${s} m e ${s + up === h ? `sale fino a ${h} m: arriva al bordo` : `potrebbe salire fino a ${s + up} m: supera il bordo`} ed esce senza scivolare di nuovo. Esce il <b>giorno ${day}</b>.`,
  // Divisibilità
  multiplo_q: (a, b) => `<b>${a}</b> è un multiplo di <b>${b}</b>?`,
  multiplo_s: (a, b, ok, q, r) => ok ? `Sì: ${a} : ${b} = ${q}, divisione esatta (${a} = ${b} · ${q}).` : `No: ${a} : ${b} fa ${q} con il resto di ${r}, la divisione non è esatta.`,
  divisores_q: n => `Scrivi tutti i divisori di <b>${n}</b>.`,
  divisores_s: (n, pairs, list) => `Cerco le coppie di numeri che moltiplicati danno ${n}: ${semi(pairs)}. Divisori: <b>${semi(list)}</b>.`,
  multrango_q: (n, a, b) => `Scrivi tutti i multipli di <b>${n}</b> compresi tra <b>${a}</b> e <b>${b}</b>.`,
  multrango_s: (n, list) => `Moltiplico ${n} per 1, 2, 3… e tengo i risultati che stanno nell’intervallo: <b>${semi(list)}</b>.`,
  divde_q: n => `Quale di questi numeri è un divisore di <b>${n}</b>?`,
  divde_s: (n, d) => `${n} : ${d} = ${n / d} è esatta, quindi ${d} è un divisore di ${n}.`,
  crit_q: (n, d) => `<b>${n}</b> è divisibile per <b>${d}</b>?`,
  crit_rule: {
    2: (n, ok) => `Un numero è divisibile per 2 se finisce con una cifra pari. ${n} finisce per ${ultima(n)}: ${ok ? "lo è" : "non lo è"}.`,
    3: (n, ok, s) => `Un numero è divisibile per 3 se la somma delle sue cifre è un multiplo di 3. Qui la somma è ${s}: ${ok ? "lo è" : "non lo è"}.`,
    4: (n, ok, s, a, b, raw) => { const dos = raw % 100;
      return `Un numero è divisibile per 4 se le sue ultime due cifre formano un multiplo di 4. ${n} finisce per ${String(dos).padStart(2, "0")}${dos < 10 ? ` (cioè ${dos})` : ""}: ${ok ? `${dos} = 4 · ${dos / 4}, lo è` : `${dos} non è un multiplo di 4, non lo è`}.`; },
    6: (n, ok, s, a, b, raw) => { const par = raw % 2 === 0, tres = s % 3 === 0;
      return `Un numero è divisibile per 6 se lo è sia per 2 sia per 3. ${n} finisce per ${raw % 10} (${par ? "cifra pari: divisibile per 2" : "cifra dispari: non divisibile per 2"}) e la somma delle sue cifre è ${s} (${tres ? "multiplo di 3: divisibile per 3" : "non è un multiplo di 3: non divisibile per 3"}): ${ok ? "lo è" : "non lo è"}.`; },
    5: (n, ok) => `Un numero è divisibile per 5 se finisce per 0 o per 5. ${n} finisce per ${ultima(n)}: ${ok ? "lo è" : "non lo è"}.`,
    9: (n, ok, s) => `Un numero è divisibile per 9 se la somma delle sue cifre è un multiplo di 9. Qui la somma è ${s}: ${ok ? "lo è" : "non lo è"}.`,
    10: (n, ok) => `Un numero è divisibile per 10 se finisce per 0. ${n} finisce per ${ultima(n)}: ${ok ? "lo è" : "non lo è"}.`,
    11: (n, ok, s, a, b) => `Un numero è divisibile per 11 se la differenza tra la somma delle cifre di posto dispari, partendo da destra (qui ${a}), e quella delle cifre di posto pari (qui ${b}) è 0 o un multiplo di 11. La differenza è ${Math.abs(a - b)}: ${ok ? "lo è" : "non lo è"}.`,
  },
  critmulti_q: n => `Per quali di questi numeri è divisibile <b>${n}</b>?`,
  critmulti_s: (n, list) => list ? `${n} è divisibile per <b>${semi(list)}</b>.` : `${n} non è divisibile per nessuno di questi numeri.`,
  critcifra_q: (shown, d) => `Quali cifre si possono mettere nella casella vuota di <b>${shown}</b> perché il numero sia divisibile per <b>${d}</b>? Scrivile tutte.`,
  critcifra_s: (d, sumTxt, s, sums, ok) => `Somma delle cifre note: ${sumTxt} = ${s}. Perché la somma sia un multiplo di ${d} (${and(sums.map(String), "o")}) bisogna aggiungere ${and(ok.map(String), "o")}. ${ok.length === 1 ? "Va bene solo" : "Vanno bene"} <b>${ok.join("; ")}</b>.`,
  critcifra_s11: (odd, even, holeOdd, so, se, x, A, B) => `Da destra, cifre di posto dispari: ${odd.concat(holeOdd ? ["□"] : []).join(" + ")}; di posto pari: ${even.concat(holeOdd ? [] : ["□"]).join(" + ")}. ` +
    `Senza la casella vuota le somme sono ${so} e ${se}. La differenza deve essere 0 o un multiplo di 11: con □ = ${x} le somme sono ${A} e ${B} e la differenza è ${Math.abs(A - B)}. Va bene solo <b>${x}</b>.`,
  critcifra_none: "nessuna",
  primo_q: n => `Il numero <b>${n}</b> è primo o composto?`,
  primo_opts: ["Primo", "Composto"],
  primo_s_p: (n, tried, q) => `Provo a dividere ${n} per ${tried.length > 1 ? "i numeri primi " : ""}${and(tried.map(String))}: nessuna divisione è esatta. Il numero primo seguente è ${q}, e ${q} · ${q} = ${q * q} supera già ${n}: posso fermarmi. ${n} è <b>primo</b>.`,
  primo_s_c: (n, d, before) => `${before.length ? `${n} non è divisibile ${before.length > 1 ? `né per ${before.join(" né per ")}` : `per ${before[0]}`}. ` : ""}Provo con ${il(d)}: ${n} : ${d} = ${n / d}, esatta. Poiché ${n} = ${d} · ${n / d}, ha altri divisori oltre all’1 e a sé stesso: è <b>composto</b>.`,
  factoriza_q: n => `Scomponi <b>${n}</b> in fattori primi. (Scrivi i fattori separati da · o da x, e le potenze con ^; per esempio, 2^3 · 5.)`,
  factoriza_s: (steps, veces, f) => `Divisioni successive, sempre per il più piccolo numero primo possibile:<br>${steps}<br>${cap(and(veces))}: <b>${f}</b>.`,
  factoriza_veces: (p, k) => `${il(p)} compare ${VOLTE[k] || k + " volte"}`,
  defact_q: f => `Quale numero ha questa scomposizione in fattori primi: <b>${f}</b>?`,
  defact_s: (f, r, pows, steps) => pows.length + steps.length === 1 ? `${f} = <b>${r}</b>.` : `${pows.length ? `Prima le potenze: ${pows.join("; ")}. ` : ""}${steps.length ? `${pows.length ? "Poi moltiplico" : "Moltiplico"} un passo alla volta: ${steps.join("; ")}. ` : ""}${f} = <b>${r}</b>.`,
  mcd_q: (a, b) => `Calcola il massimo comune divisore: <b>MCD(${a}; ${b})</b>.`,
  mcd_s: (fa, fb, res) => `Scompongo in fattori primi: ${fa} e ${fb}. ${/^Non/.test(res) ? `${res}.` : `Prendo i fattori comuni, con l’esponente minore: ${res}.`}`,
  mcm_q: (a, b) => `Calcola il minimo comune multiplo: <b>mcm(${a}; ${b})</b>.`,
  mcm_s: (fa, fb, res) => `Scompongo in fattori primi: ${fa} e ${fb}. Prendo tutti i fattori, comuni e non comuni, con l’esponente maggiore: ${res}.`,
  nocommon: "Non hanno nessun fattore primo in comune, quindi il MCD è <b>1</b>",
  mcdprob: [
    { pista: "tagliare i due nastri in pezzi uguali, i più lunghi possibile", q: (a, b) => `Abbiamo due nastri, uno da ${a} cm e uno da ${b} cm. Vogliamo tagliarli in pezzi uguali, i più lunghi possibile e senza che avanzi niente. Quanti centimetri misurerà ogni pezzo?`,
      s: (a, b, r) => `Cerco il numero più grande che divide sia ${a} sia ${b}: MCD(${a}; ${b}) = <b>${r}</b> cm.` },
    { pista: "distribuire le caramelle nel maggior numero possibile di sacchetti uguali", q: (a, b) => `Con ${a} caramelle alla fragola e ${b} al limone vogliamo preparare il maggior numero possibile di sacchetti uguali, senza che avanzi nessuna caramella. Quanti sacchetti si possono preparare?`,
      s: (a, b, r) => `Il numero di sacchetti deve dividere sia ${a} sia ${b} ed essere il più grande possibile: MCD(${a}; ${b}) = <b>${r}</b> sacchetti.` },
    { pista: "dividere il pavimento in quadrati uguali, i più grandi possibile", q: (a, b) => `Un pavimento rettangolare misura ${a} dm per ${b} dm. Vogliamo coprirlo con piastrelle quadrate uguali, le più grandi possibile e senza tagliarne nessuna. Quanti decimetri misurerà il lato di ogni piastrella?`,
      s: (a, b, r) => `Il lato deve dividere sia ${a} sia ${b} ed essere il più grande possibile: MCD(${a}; ${b}) = <b>${r}</b> dm.` },
  ],
  mcmprob: [
    { pista: "sapere quando ripartono insieme due autobus che passano a intervalli regolari", q: (a, b) => `Da una stazione partono due autobus: uno ogni ${a} minuti e l’altro ogni ${b} minuti. Se sono appena partiti insieme, tra quanti minuti ripartiranno insieme?`,
      s: (a, b, r) => `Cerco il primo multiplo comune di ${a} e ${b}: mcm(${a}; ${b}) = <b>${r}</b> minuti.` },
    { pista: "sapere quando si accendono di nuovo insieme due fari che lampeggiano a intervalli regolari", q: (a, b) => `Un faro si accende ogni ${a} secondi e un altro ogni ${b} secondi. Se si sono appena accesi insieme, tra quanti secondi si accenderanno di nuovo insieme?`,
      s: (a, b, r) => `Mi serve il più piccolo multiplo comune di ${a} e ${b}: mcm(${a}; ${b}) = <b>${r}</b> secondi.` },
    { pista: "sapere quando si ritrovano insieme due persone che vanno in piscina a intervalli regolari", q: (a, b) => `Anna va in piscina ogni ${a} giorni e Marco ogni ${b} giorni. Oggi si sono incontrati lì. Tra quanti giorni si incontreranno di nuovo in piscina?`,
      s: (a, b, r) => `È il più piccolo multiplo comune di ${a} e ${b}: mcm(${a}; ${b}) = <b>${r}</b> giorni.` },
  ],
  mcx_q: q => `Che cosa bisogna calcolare per risolvere questo problema?<br><i>${q}</i>`,
  mcx_opts: ["Il massimo comune divisore (MCD)", "Il minimo comune multiplo (mcm)"],
  mcx_s_mcd: p => `Bisogna ${p}, senza che avanzi niente: cerco il numero più grande che divide le due quantità. È un problema con il <b>MCD</b> (il risultato è minore o uguale ai dati).`,
  mcx_s_mcm: p => `Bisogna ${p}: cerco il primo multiplo comune dei due numeri. È un problema con il <b>mcm</b> (il risultato è maggiore o uguale ai dati).`,
  // Pensiero computazionale (m7.algo)
  algo_euc_q: (a, b) => `Calcola <b>MCD(${a}; ${b})</b> con l’algoritmo di Euclide. Quanti giri fa il ciclo?`,
  algo_euc_f: ["MCD", "Giri"],
  algo_euc_s: rows => rows.map(([a, b, q, r], i) => `Giro ${i + 1}: a = ${a}, b = ${b}. ${a} = ${q} · ${b} + ${r}: ${r ? `il resto è ${r}, non è 0. Adesso a = ${b}, b = ${r}.` : `il resto è 0. L’algoritmo scrive b = <b>${b}</b>.`}`).join("<br>") +
    `<br>Il MCD è <b>${rows[rows.length - 1][1]}</b> e il ciclo fa <b>${rows.length} giri</b> (uno per ogni divisione).`,
  algo_bucle_q: (n0, mul, k, lim, until) => `Segui questo algoritmo: «Comincia con n = ${n0}. Ripeti: scrivi n; n diventa n ${mul ? "·" : "+"} ${k}; ${until ? `fermati quando n è maggiore di ${lim}` : `continua finché n è minore di ${lim}`}.» Qual è l’ultimo numero che scrive?`,
  algo_bucle_s: (out, n, lim, until) => `Traccia: scrive ${and(out.map((x, i) => i === out.length - 1 ? `<b>${x}</b>` : String(x)))}. Poi n vale ${n}, che ${until ? `è maggiore di ${lim}` : `non è più minore di ${lim}`}, e il ciclo finisce. L’ultimo numero scritto è <b>${out[out.length - 1]}</b>.`,
  algo_cifras_q: n => `Un algoritmo somma le cifre di un numero e ripete con il risultato finché non resta una sola cifra. Quale cifra resta per <b>${n}</b>?`,
  algo_cifras_s: (steps, m) => `${steps.join("; ripeto: ")}. Resta una sola cifra: <b>${m}</b>.`,
};
IT.wrap(T);
Object.assign(G, T);
})();
