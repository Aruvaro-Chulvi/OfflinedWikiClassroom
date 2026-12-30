/* WikiAula — testi di gen/mat7u8.js (Matematica, 2ª media · Unità 8: rette e angoli), in italiano.
   m7.an.complementario, m7.an.triangulo e m7.an.cuadrilatero servono anche alla 1ª media.
   Le chiavi nuove vanno prima di IT.wrap(S). */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const S = G.m7 = G.m7 || {};
const resto = (n, u, conv) => `${n === 1 ? "avanza" : "avanzano"} ${n}${u} = ${conv}`;
Object.assign(S, {
  // m7.an.tipo
  an_tipo_q: a => `Come si chiama un angolo di <b>${a}</b>?`,
  an_tipos: ["Acuto", "Retto", "Ottuso", "Piatto"],
  an_tipo_s: [
    "Misura meno di 90°: è <b>acuto</b>.",
    "Misura esattamente 90°: è <b>retto</b>.",
    "Misura più di 90° e meno di 180°: è <b>ottuso</b>.",
    "Misura esattamente 180°: è <b>piatto</b>.",
  ],
  // m7.an.complementario
  an_comp_q: (a, c) => `Quanto misura l’angolo ${c ? "complementare" : "supplementare"} di un angolo di <b>${a}°</b>? (in gradi)`,
  an_comp_s: (a, c, r) => `La somma di due angoli ${c ? "complementari è 90°" : "supplementari è 180°"}: ${c ? 90 : 180}° − ${a}° = <b>${r}°</b>.`,
  // m7.an.paralelas. rel = opuestos, adyacentes, correspondientes, alt_int, alt_ext, distintos
  an_par_q: "Le rette orizzontali sono parallele. Quanto misura l’angolo indicato con ?, in gradi?",
  an_par_s_eq: a => `I due angoli sono corrispondenti, alterni oppure opposti al vertice: sono uguali, <b>${a}°</b>.`,
  an_par_s_sup: (a, r) => `I due angoli sono supplementari: uno è uguale all’angolo adiacente dell’altro, e la somma di due angoli adiacenti è 180°. 180° − ${a}° = <b>${r}°</b>.`,
  an_par_s: (rel, a, r) => ({
    opuestos: `Sono nello stesso incrocio, uno di fronte all’altro: sono <b>opposti al vertice</b> e misurano lo stesso, <b>${r}°</b>.`,
    adyacentes: `Sono nello stesso incrocio, uno accanto all’altro (<b>adiacenti</b>): insieme formano un angolo piatto e la loro somma è 180°. 180° − ${a}° = <b>${r}°</b>.`,
    correspondientes: `Sono nella stessa posizione in ogni incrocio: sono <b>corrispondenti</b> e misurano lo stesso, <b>${r}°</b>.`,
    alt_int: `Sono tra le parallele e da parti opposte della trasversale (disegnano una «Z»): sono <b>alterni interni</b> e misurano lo stesso, <b>${r}°</b>.`,
    alt_ext: `Sono fuori dalle parallele e da parti opposte della trasversale: sono <b>alterni esterni</b> e misurano lo stesso, <b>${r}°</b>.`,
    distintos: `In ogni incrocio ci sono solo due misure, una di un angolo acuto e una di un angolo ottuso, e la loro somma è 180°. L’angolo di ${a}° è ${a < 90 ? "acuto" : "ottuso"} e quello indicato è ${a < 90 ? "ottuso" : "acuto"}: 180° − ${a}° = <b>${r}°</b>.`,
  })[rel],
  // m7.an.sxsuma, sxresta, sxmult, sxconv
  an_sx_q: e => `Calcola: <b>${e}</b>`,
  an_sx_f: ["Gradi (°)", "Minuti (′)", "Secondi (″)"],
  an_sx_carry: (exc, conv, q, sum) => `${exc} = ${conv} → riporto ${q}: ${sum}.`,
  an_sx_sum_s: (raw, steps, r) => `Sommo ogni unità per conto suo: ${raw}.` + (steps.length ? "<br>" + steps.join("<br>") : " Nessuna colonna arriva a 60.") + `<br>Risultato: <b>${r}</b>.`,
  an_sx_borrow: (u, b, a, pide, res) => `Non posso togliere ${b} da ${a}: prendo in prestito ${pide} dalla colonna di sinistra → ${res}.`,
  an_sx_borrow0: (b, a, res) => `Non posso togliere ${b} da ${a}, e non ci sono minuti (0′) da prendere in prestito. Prendo 1° = 60′ dai gradi e, da questi minuti, 1′ = 60″ → ${res}.`,
  an_sx_res_s: (prep, op, r) => (prep.length ? prep.join("<br>") + "<br>" : "Posso sottrarre in ogni colonna senza prestiti.<br>") + `Sottraggo ogni unità per conto suo: ${op} = <b>${r}</b>.`,
  an_sx_div_g: (D, n, d, r) => `Gradi: ${r ? `${D} : ${n} fa ${d}° e ${resto(r, "°", 60 * r + "′")}.` : `${D} : ${n} = ${d}° e non avanza niente.`}`,
  an_sx_div_m: (r1, M, mt, n, m, r2) => `Minuti: ${r1 ? `${60 * r1}′ + ${M}′ = ${mt}′, e ` : ""}`
    + (r2 > 0 ? `${mt}′ : ${n} fa ${m}′ e ${resto(r2, "′", 60 * r2 + "″")}.` : `${mt}′ : ${n} = ${m}′${r2 < 0 ? "." : " e non avanza niente."}`),
  an_sx_div_s: (r2, sg, st, n, s) => `Secondi: ${r2 ? `${60 * r2}″ + ${sg}″ = ${st}″, e ` : ""}${st}″ : ${n} = ${s}″.`,
  an_sx_res: "Risultato",
  an_sx_mul_s: (raw, steps, r) => `Moltiplico ogni unità per conto suo: ${raw}.` + (steps.length ? "<br>" + steps.join("<br>") : " Nessuna colonna arriva a 60.") + `<br>Risultato: <b>${r}</b>.`,
  an_sx_conv_q: a => `Scrivi <b>${a}°</b> in gradi, minuti e secondi.`,
  an_sx_conv_s: (d, fr, mins, m, rest, s, r) => `Gradi: la parte intera, ${d}°.<br>Minuti: ${fr} · 60 = ${mins}′.`
    + (rest ? `<br>Tengo ${m}′ e avanza ${rest}′. Secondi: ${rest} · 60 = ${s}″.` : "") + `<br>Risultato: <b>${r}</b>.`,
  an_sx_seg_q: a => `A quanti secondi corrisponde <b>${a}</b>?`,
  an_sx_seg_s: (d, ds, m, ms, s, r) => `Gradi: ${d} · 3600 = ${ds}″. Minuti: ${m} · 60 = ${ms}″. Totale: ${ds} + ${ms} + ${s} = <b>${r}″</b>.`,
  // m7.an.triangulo e m7.an.cuadrilatero
  an_tri_q: (a, b) => `Due angoli di un triangolo misurano <b>${a}°</b> e <b>${b}°</b>. Quanto misura il terzo, in gradi?`,
  an_tri_s: (a, b, r) => `La somma degli angoli di un triangolo è 180°: 180° − ${a}° − ${b}° = <b>${r}°</b>.`,
  an_cua_q: (a, b, c) => `Tre angoli di un quadrilatero misurano ${a}°, ${b}° e ${c}°. Quanto misura il quarto, in gradi?`,
  an_cua_s: (a, b, c, r) => `La somma degli angoli di un quadrilatero è 360°: 360° − ${a}° − ${b}° − ${c}° = <b>${r}°</b>.`,
  // m7.an.poligono
  an_pol_q: (n, name) => `Qual è la somma degli angoli interni di un ${name} (${n} lati), in gradi?`,
  an_pol_s: (n, r) => `Da un vertice, un poligono di n lati si divide in n − 2 triangoli: (${n} − 2) · 180° = <b>${r}°</b>.`,
  an_reg_q: (n, name) => `Quanto misura ogni angolo interno di un ${name} regolare (${n} lati), in gradi?`,
  an_reg_s: (n, sum, r) => `Somma degli angoli: (${n} − 2) · 180° = ${sum}°. Poiché sono tutti uguali: ${sum}° : ${n} = <b>${r}°</b>.`,
  an_pols: { 5: "pentagono", 6: "esagono", 7: "ettagono", 8: "ottagono", 9: "ennagono", 10: "decagono", 12: "dodecagono", 4: "quadrilatero", 3: "triangolo" },
  // m7.an.notables
  an_med_q: (d, l) => `Un punto P si trova sull’asse del segmento AB e la sua distanza da A è ${d} cm. Qual è la sua distanza da B, in cm?`,
  an_med_s: d => `Tutti i punti dell’asse sono alla stessa distanza dagli estremi del segmento: PB = PA = <b>${d}</b> cm.`,
  an_med2_q: l => `Un segmento AB misura ${l} cm. Il suo asse lo taglia nel punto M. Quanto misura AM, in cm?`,
  an_med2_s: (l, r) => `L’asse passa per il punto medio: AM = ${l} : 2 = <b>${r}</b> cm.`,
  // m7.an.medbis
  mb_bis_q: a => `La bisettrice di un angolo di <b>${a}</b> lo divide in due angoli uguali. Quanto misura ognuno, in gradi e minuti?`,
  mb_bis_s: (a, D, d, r, M, mt, m, res) => `La bisettrice lo divide a metà: ${a} : 2.<br>`
    + (r ? `Gradi: ${D} : 2 fa ${d}° e avanza 1° = 60′.<br>Minuti: ${M ? `60′ + ${M}′ = ${mt}′, e ` : ""}${mt}′ : 2 = ${m}′.` : `Gradi: ${D} : 2 = ${d}° e non avanza niente.<br>Minuti: ${M}′ : 2 = ${m}′.`)
    + `<br>Ogni angolo misura <b>${res}</b>.`,
  mb_inv_q: h => `La bisettrice di un angolo forma con uno dei suoi lati un angolo di <b>${h}</b>. Quanto misura l’angolo intero, in gradi e minuti?`,
  mb_inv_s: (h, raw, carry, res) => `La bisettrice divide l’angolo in due metà uguali, quindi l’angolo intero è il doppio: ${h} · 2 = ${raw}.`
    + (carry ? "<br>" + carry : "") + `<br>L’angolo misura <b>${res}</b>.`,
  mb_ec_q: (c, b, v) => `Il punto P si trova sull’asse del segmento AB. La distanza PA misura (${c}x + ${b}) cm e la distanza PB ${v} cm. Quanto vale x?`,
  mb_ec_s: (c, b, v, d, x) => `I punti dell’asse sono alla stessa distanza da A e da B: PA = PB.<br>${c}x + ${b} = ${v} → ${c}x = ${v} − ${b} = ${d} → x = ${d} : ${c} = <b>${x}</b>.<br>Controllo: ${c} · ${x} + ${b} = ${v} ✓`,
  mb_ec2_q: (b, AB) => `Il segmento AB misura ${AB} cm e il suo asse lo taglia in M. Se AM misura (x + ${b}) cm, quanto vale x?`,
  mb_ec2_s: (b, AB, v, x) => `L’asse passa per il punto medio: AM = ${AB} : 2 = ${v} cm.<br>x + ${b} = ${v} → x = ${v} − ${b} = <b>${x}</b>.`,
  // m7.geo.rectas
  gr_seg_q: (n, recta) => recta
    ? `In un piano ci sono ${n} punti, e non ce ne sono tre sulla stessa retta. Quante rette diverse si possono tracciare unendo i punti a due a due?`
    : `Quanti segmenti diversi formano <b>${n} punti allineati</b>?`,
  gr_seg_s: (n, recta, sum, r) => `Dal primo punto partono ${n - 1} ${recta ? "rette, una" : "segmenti, uno"} verso ognuno degli altri. Dal secondo ne partono ${n - 2} ${recta ? "nuove (quella" : "nuovi (quello"} che lo unisce al primo è già ${recta ? "contata" : "contato"}), e così via fino al penultimo, che ne aggiunge solo ${recta ? "una" : "uno"}.<br>Totale: ${sum} = <b>${r}</b>.`,
  gr_fig_q: t => `Quale figura ${t}?`,
  gr_figs: ["Retta", "Semiretta", "Segmento"],
  // [descrizione, indice della risposta, perché]
  gr_fig: [
    ["ha un’origine e non ha fine", 1, "Ha un inizio (l’origine) ma non una fine"],
    ["ha due estremi", 2, "È limitata da due punti, i suoi estremi"],
    ["non ha né inizio né fine", 0, "Continua senza fine dalle due parti"],
    ["ha una lunghezza che si può misurare con il righello", 2, "Si può misurare solo la figura che ha due estremi: le altre due non finiscono"],
    ["assomiglia di più al raggio di luce che esce da una torcia", 1, "La luce comincia dalla torcia (l’origine) e continua senza fine"],
    ["assomiglia di più al bordo di un tavolo", 2, "Il bordo comincia e finisce: ha due estremi"],
    ["si forma da ogni parte quando si segna un punto su una retta", 1, "Un punto divide la retta in due parti che cominciano da lì e non finiscono"],
    ["si trova tra due punti segnati su una retta", 2, "La parte compresa tra due punti ha quei due punti come estremi"],
    ["si disegna con una freccia da ogni parte per indicare che continua", 0, "Le frecce dalle due parti dicono che non ha né inizio né fine"],
  ],
  gr_fig_s: (why, r) => `${why}. È ${r === "Segmento" ? "un" : "una"} <b>${r.toLowerCase()}</b>.`,
  gr_poss: ["Parallele", "Perpendicolari", "Incidenti, ma non perpendicolari"],
  gr_pos_q: (r, s, t, p1, p2) => `In un piano, ${r} ${p1 ? "∥" : "⊥"} ${s} e ${s} ${p2 ? "∥" : "⊥"} ${t} (∥: parallele; ⊥: perpendicolari). Come sono le rette ${r} e ${t}?`,
  gr_pos_s: (r, s, t, p1, p2, par) => p1 && p2
    ? `Le rette ${r} e ${t} sono tutte e due parallele a ${s}: hanno la stessa direzione di ${s}, quindi non si incontrano mai. Sono <b>parallele</b>.`
    : !p1 && !p2
    ? `Le rette ${r} e ${t} sono tutte e due perpendicolari a ${s}, come i pioli di una scala rispetto a uno dei montanti (le aste lunghe): sono <b>parallele</b>.`
    : `La retta ${p1 ? r : t} ha la stessa direzione di ${s}, e la retta ${p1 ? t : r} incontra ${s} formando angoli retti; per questo incontra allo stesso modo anche ${p1 ? r : t}. Sono <b>perpendicolari</b>.`,
  an_bis_q: a => `La bisettrice di un angolo di ${a}° lo divide in due angoli uguali. Quanto misura ognuno, in gradi?`,
  an_bis_s: (a, r, sx) => `La bisettrice lo divide a metà: ${a}° : 2 = <b>${r}°</b>${sx ? ` (in gradi e minuti ${sx}, perché 0,5° = 30′)` : ""}.`,
  // m7.an.reloj. Posizione di ogni lancetta misurata dal 12; se la differenza supera 180°, l’angolo minore è 360° meno la differenza
  an_reloj_q: (h, m) => `Quale angolo formano le lancette dell’orologio ${h === 1 ? "all’" : "alle "}<b>${h}:${m}</b>? (il minore dei due, in gradi)`,
  an_reloj_s: (h, m, ah, am, big, small, diff, over, r, sx) => `Lancetta lunga: ${m} · 6° = ${am}°. `
    + `Lancetta corta: ${h % 12 ? h + " · 30°" : "0° (il 12)"} + ${m} · 0,5° = ${ah}° (avanza di 0,5° ogni minuto). `
    + `Differenza: ${big}° − ${small}° = ${diff}°. `
    + (over ? `Supera 180°, quindi l’angolo minore è 360° − ${diff}° = <b>${r}°</b>` : `È l’angolo minore: <b>${r}°</b>`)
    + (sx ? ` (cioè ${sx}).` : "."),
});
IT.wrap(S);
})();
