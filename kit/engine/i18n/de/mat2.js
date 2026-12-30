/* WikiAula — Texte von gen/mat2.js (Mathematik, Klasse 2; einige Generatoren auch in Klasse 4), auf Deutsch.
   Zuerst die Schlüssel, die auch Mathematik 3 und 4 brauchen (azar, simetria, mental, tablas), dann der Rest. Neue Schlüssel vor DE.wrap(S) ergänzen. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m2 = G.m2 || {};
const DE = window.WA.I18N.de.gram;
Object.assign(S, {
  ampm: false,   // Digitaluhr ohne «Uhr»: 4:15
  // m2.simetria
  sim_q: "Falte das Blatt in Gedanken an der roten Linie. Passen die beiden Hälften genau aufeinander? (Ist das Bild symmetrisch?)",
  sim_o: ["Ja", "Nein"],
  sim_s: ["Beim Falten an der roten Linie passen beide Seiten genau aufeinander: <b>Ja</b>, das Bild ist symmetrisch.", "Beim Falten an der roten Linie hat mindestens ein Kästchen keinen passenden Partner: <b>Nein</b>, das Bild ist nicht symmetrisch."],
  // m2.azar (bolas: Grundform; die Endung kommt im Text dazu)
  bolas: ["rot", "blau", "grün", "gelb"],
  azar_q: c => `Wir ziehen eine Kugel aus dem Beutel, ohne hinzusehen. Die Kugel ist <b>${c}</b>. Das ist …`,
  azar_o: ["Sicher", "Möglich", "Unmöglich"],
  azar_s: [() => `Alle Kugeln haben diese Farbe: Es ist <b>sicher</b>.`, c => `Es gibt ${c}e Kugeln und auch Kugeln in anderen Farben. Es kann klappen, muss aber nicht: Es ist <b>möglich</b>.`, c => `Im Beutel ist keine ${c}e Kugel: Es ist <b>unmöglich</b>.`],
  azar_mucho: (m, o, many) => many ? `Es gibt viele ${m}e Kugeln, aber auch eine ${o}e, und die könnten wir ziehen. Es ist <b>möglich</b>, aber nicht sicher.` : `Es gibt nur eine ${o}e Kugel. Aber sie liegt im Beutel. Wir könnten sie ziehen. Es ist <b>möglich</b>, auch wenn eine ${m}e Kugel wahrscheinlicher ist.`,
});
// m2.mental, m2.tablas (auch in Klasse 3)
const { qty, noun, v, cap } = DE;
const REIHE = ["", "Einer", "Zweier", "Dreier", "Vierer", "Fünfer", "Sechser", "Siebener", "Achter", "Neuner", "Zehner"];
const vielf = (t, m) => Array.from({ length: m }, (_, i) => t * (i + 1)).join(", ");
Object.assign(S, {
  suma_q: (a, b) => `Wie viel ist <b>${a} + ${b}</b>?`,
  resta_q: (a, b) => `Wie viel ist <b>${a} − ${b}</b>?`,
  ment_s: [
    (a, t, r) => t === 10 ? `Es kommt nur 1 Zehner dazu: ${a} + 10 = <b>${r}</b>.` : `Es kommen nur Zehner dazu. Ich springe von ${a} aus in Zehnerschritten: ${Array.from({ length: t / 10 }, (_, i) => a + 10 * (i + 1)).join(", ")}. ${a} + ${t} = <b>${r}</b>.`,
    (a, b, c, r) => `Statt ${b} addiere ich ${c} und ziehe 1 wieder ab: ${a} + ${c} = ${a + c}, und ${a + c} − 1 = <b>${r}</b>.`,
    (a, b, r) => { const t = Math.round(b / 10) * 10, d = t - b; return d > 0
      ? `Statt ${b} ziehe ich ${t} ab und gebe ${d} zurück: ${a} − ${t} = ${a - t}, und ${a - t} + ${d} = <b>${r}</b>.`
      : `Ich ziehe zuerst ${t} und dann noch ${-d} ab: ${a} − ${t} = ${a - t}, und ${a - t} − ${-d} = <b>${r}</b>.`; },
    (x, y) => `Ich schaue auf die Zehner: ${x / 10} + ${y / 10} = 10. 10 Zehner sind 100, also ${x} + ${y} = <b>100</b>.`],
  ment_partir: (dx, dy, ux, uy, r) => `Ich zerlege beide Zahlen. Zehner: ${dx} + ${dy} = ${dx + dy}. Einer: ${ux} + ${uy} = ${ux + uy}. Zusammen: ${dx + dy} + ${ux + uy} = <b>${r}</b>.`,
  mult_q: e => `Wie viel ist <b>${e}</b>?`,
  hueco_q: e => `Welche Zahl gehört in die Lücke? <b>${e}</b>`,
  // a · b mit dem Trick der Reihe t, die die Lektion übt, in der Reihenfolge der Frage
  mult_s: (a, b, r, t) => {
    const head = `${a} · ${b} = <b>${r}</b>. `;
    if (a === 0 || b === 0) return head + "(Mal 0 ergibt immer 0.)";
    if (a === 1 || b === 1) return head + "(Mal 1 bleibt jede Zahl gleich.)";
    if (t === undefined || (a !== t && b !== t)) t = b;
    let m = b === t ? a : b, second = b === t;
    if (t >= 6 && t !== 10 && (m === 2 || m === 10)) { [t, m] = [m, t]; second = !second; }
    const P = k => second ? `${m} · ${k}` : `${k} · ${m}`;
    const sum = (n, x) => Array(n).fill(x).join(" + ");
    let w;
    if (t === 2) w = `Das ist das Doppelte von ${m}: ${m} + ${m} = ${r}.`;
    else if (t === 10) w = second ? `${m} Zehner sind ${r}.` : `Die Reihenfolge ist egal: 10 · ${m} ist so viel wie ${m} · 10, und ${m} Zehner sind ${r}.`;
    else if (t === 3 || t === 5) w = second ? `Ich zähle ${DE.times(m)} in ${REIHE[t]}schritten: ${vielf(t, m)}.` : `${cap(DE.times(t))} die ${m}: ${sum(t, m)} = ${r}.`;
    else if (t === 4) w = `${P(2)} = ${2 * m}, und dann verdoppeln: ${2 * m} + ${2 * m} = ${r}.`;
    else if (t === 8) w = `${P(4)} = ${4 * m}, und dann verdoppeln: ${4 * m} + ${4 * m} = ${r}.`;
    else if (t === 6) w = `${P(5)} = ${5 * m}, und noch einmal ${m} dazu: ${5 * m} + ${m} = ${r}.`;
    else if (t === 9) w = `${P(10)} = ${10 * m}, und einmal ${m} weniger: ${10 * m} − ${m} = ${r}.`;
    else if (t === 7) w = `${P(5)} = ${5 * m} und ${P(2)} = ${2 * m}. Zusammen: ${5 * m} + ${2 * m} = ${r}.`;
    else w = `Das ist ${DE.times(a)} die ${b}: ${sum(a, b)}.`;
    return head + w;
  },
  multh_s: (t, m, r) => m === 0 ? `${t} · <b>0</b> = 0, denn mal 0 ergibt immer 0.` : `Ich sage die ${REIHE[t]}reihe auf, bis ${r} kommt: ${vielf(t, m)}. Das ${v(m, "ist 1 Schritt", `sind ${m} Schritte`)}: ${m === t ? "" : `${m} · ${t} = ${r}, also ist auch `}${t} · <b>${m}</b> = ${r}.`,
  paquetes: [["Sticker", "Tüte", 0], ["Bleistift", "Schachtel", 1], ["Keks", "Packung", 0], ["Murmel", "Beutel", 1], ["Erdbeere", "Korb", 1], ["Ei", "Eierkarton", 1]],
  pm_s: (m, t, r, [obj]) => `${S.mult_s(m, t, r, t)} Es sind <b>${qty(r, obj)}</b>.`,
  pm_q: (m, [obj, cont], t) => `Es gibt ${qty(m, cont, "a")} mit ${m === 1 ? "" : "je "}${qty(t, obj, "d")}. Wie viele ${noun(obj, "pl")} sind es insgesamt?`,
});
// ═════ Klasse 2: alle Generatoren der Lektionen (kurze Sätze, «ich» in den Schritten, Uhrzeit mit Ziffern: halb 6) ═════
const { np, some, pron, prep } = DE;
const ST = ["Einer", "Zehner", "Hunderter"];                    // Spalte p von rechts
const HZE = (h, z, e) => `${h} Hunderter, ${z} Zehner und ${e} Einer`;
const zaehl = n => Array.from({ length: n }, (_, i) => i + 1).join(", ");
Object.assign(S, {
  // m2.centenas, m2.valor, m2.letras
  bloques_q: "Welche Zahl zeigen die Blöcke? (Platte = 100, Stab = 10, Würfel = 1)",
  cdu_q: n => `Wie viele Hunderter, Zehner und Einer hat die Zahl <b>${n}</b>?`,
  cdu_f: ["Hunderter", "Zehner", "Einer"],
  cdu_s: (n, c, d, u) => `${HZE(c, d, u)}: ${c * 100} + ${d * 10} + ${u} = <b>${n}</b>.`,
  descomp_q: (c, d, u) => `Welche Zahl hat <b>${HZE(c, d, u)}</b>?`,
  posn: ["Hundertern", "Zehnern", "Einern"],
  valor_q: (n, d) => `Wie viel ist die Ziffer <b>${d}</b> in der Zahl <b>${n}</b> wert?`,
  valor_s: (d, pos, w) => `Die ${d} steht bei den ${pos}. Sie ist <b>${w}</b> wert.`,
  letras_q: w => `Schreibe mit Ziffern: <b>${w}</b>.`,
  letras2_q: n => `Wie schreibt man die Zahl <b>${n}</b> als Wort?`,
  letras_s: (n, c, rest, wc, wr, w) => `Zuerst die Hunderter: ${c} Hunderter → <i>${wc}</i>.${c === 6 ? " Das s bleibt!" : c === 7 ? " Das -en bleibt!" : ""} `
    + (rest === 0 ? "Danach kommt nichts mehr: 0 Zehner und 0 Einer. " : `Dann der Rest: ${rest} → <i>${wr}</i>.${rest > 20 && rest % 10 ? " Die Einer spricht man vor den Zehnern." : rest < 10 ? " Die 0 bei den Zehnern spricht man nicht." : ""} Alles ist ein einziges Wort. `)
    + `<b>${n}</b> heißt <b>${w}</b>.`,
  // typische Schreibfehler: «sechhundert», «siebhundert», getrennt geschrieben (der Zahlendreher 342/324 ist schon dabei)
  letras_mal: (w, c, rest) => c === 6 ? w.replace("sechshundert", "sechhundert") : c === 7 ? w.replace("siebenhundert", "siebhundert") : rest ? w.replace("hundert", "hundert ") : null,
  // m2.parimpar
  par_o: ["Gerade", "Ungerade"],
  par_q: n => `Ist die Zahl <b>${n}</b> gerade oder ungerade?`,
  par_s: (n, u, odd, first, trap) => `Wichtig ist nur die letzte Ziffer: ${n} endet auf ${u}, und ${u} ist ${odd ? "ungerade" : "gerade"}.${trap ? ` (Die ${first} ganz vorn ist egal.)` : ""} ${n} ist <b>${odd ? "ungerade" : "gerade"}</b>.`,
  parcual_q: even => `Welche Zahl ist <b>${even ? "gerade" : "ungerade"}</b>?`,
  parcual_s: (ns, g, even) => `Ich schaue auf die letzte Ziffer: ${ns.map(x => `${x} endet auf ${x % 10}`).join(", ")}. Nur bei der ${g} ist sie ${even ? "gerade" : "ungerade"}: <b>${g}</b>.`,
  // Zahl davor und danach, mit den Blöcken
  vecino_q: (n, after) => `Welche Zahl kommt direkt <b>${after ? "nach" : "vor"}</b> der ${n}?`,
  vecino_s: ([c, d, u], [c2, d2, u2], after) => {
    const bl = (c, d, u) => DE.and([[c, "Platte"], [d, "Stab"], [u, "Würfel"]].filter(x => x[0]).map(([k, w]) => qty(k, w)));
    const n = c * 100 + d * 10 + u, r = c2 * 100 + d2 * 10 + u2;
    if (after) return `${n}: ${bl(c, d, u)}. Ich lege 1 Würfel dazu. Aus 10 Würfeln wird ein Stab.${d === 9 ? " Jetzt sind es 10 Stäbe. Daraus wird eine Platte." : ""} Das sind ${bl(c2, d2, u2)}: <b>${r}</b>.`;
    return `${n}: ${bl(c, d, u)}. Ich will 1 Würfel wegnehmen. Dazu tausche ich ${d === 0 ? "eine Platte in 10 Stäbe und einen Stab in 10 Würfel" : "einen Stab in 10 Würfel"}. Ich nehme 1 Würfel weg. Es bleiben ${bl(c2, d2, u2)}: <b>${r}</b>.`;
  },
  // m2.comparar
  comp_q: (a, b) => `Welches Zeichen gehört in die Lücke? <b>${a} ☐ ${b}</b>`,
  comp_s: (a, b, k, da, db) => {
    const p = da.findIndex((x, i) => x !== db[i]);
    const steps = ["Hunderter", "Zehner", "Einer"].map((c, i) => i < p || p < 0 ? `${c}: ${da[i]} und ${db[i]}, sie sind gleich.` : i === p ? `${c}: ${da[i]} und ${db[i]}, ${da[i]} ist ${da[i] > db[i] ? "mehr" : "weniger"}.` : "").filter(Boolean);
    return k === 2 ? `${steps.join(" ")} Alles ist gleich: <b>${a} = ${b}</b>.` : `${steps.join(" ")} Also: <b>${a} ${k ? "&lt;" : "&gt;"} ${b}</b>.`;
  },
  mayor_q: s => `Welche Zahl ist am <b>größten</b>? ${s}`,
  menor_q: s => `Welche Zahl ist am <b>kleinsten</b>? ${s}`,
  orden_s: (s, r) => `Der Größe nach: ${s}. Die Antwort ist <b>${r}</b>.`,
  // m2.redondeo
  red_q: n => `Runde <b>${n}</b> auf Zehner.`,
  red_s: (n, u, r, up) => `Bei den Einern steht eine ${u}. Ich runde ${up ? "auf, zum Zehner danach" : "ab, zum Zehner davor"}: <b>${r}</b>.`,
  // m2.sumar: Spalte für Spalte
  sc_col: (p, x, y, c, s, other) => {
    const fin = s >= 10 ? ` Ich schreibe ${s % 10} und übertrage 1.` : "";
    if (x === null || y === null) { const z = x === null ? y : x; return `${ST[p]}: Die ${other} hat keine ${ST[p]}. ${c ? `${z} und 1 vom Übertrag, das sind ${s}.` : `Ich schreibe ${z}.`}${fin}`; }
    return `${ST[p]}: ${x} + ${y} = ${x + y}${c ? `, und 1 vom Übertrag, das sind ${s}` : ""}.${fin}`;
  },
  sc_new: p => `${ST[p]}: Dort steht nur die 1 vom Übertrag.`,
  suma_s: (a, b, r, cols, mix) => (mix ? "Ich schreibe die Zahlen rechts genau untereinander: Einer unter Einer, Zehner unter Zehner.<br>" : "") + `${cols.join("<br>")}<br>${a} + ${b} = <b>${r}</b>.`,
  // m2.propiedades, m2.propsuma
  prop_q: e => `Welche Zahl gehört in die Lücke? <b>${e}</b>`,
  prop_s: [a => `Vertauschungsgesetz: Beim Addieren ist die Reihenfolge egal. In die Lücke gehört die <b>${a}</b>.`, c => `Verbindungsgesetz: Es ist egal, welche zwei Zahlen ich zuerst addiere. In die Lücke gehört die <b>${c}</b>.`, "Bei plus 0 kommt nichts dazu. In die Lücke gehört die <b>0</b>."],
  ps_orden: (a, b, r) => `Die Reihenfolge ist egal: ${a} + ${b} = ${b} + ${a}. Auf beiden Seiten stehen die gleichen Zahlen. Es fehlt die <b>${r}</b>.`,
  ps_amigos_q: s => `Rechne im Kopf: <b>${s}</b>. (Suche die Partnerzahlen der 10.)`,
  ps_amigos_s: (p, q, r, t) => `Zuerst die Partnerzahlen der 10: ${p} + ${q} = 10. Dann: 10 + ${r} = <b>${t}</b>.`,
  ps_cero: (a, h) => h === 0 ? `Die Zahl bleibt gleich. Es kommt also nichts dazu: ${a} + <b>0</b> = ${a}.` : `Bei plus 0 kommt nichts dazu. Die Zahl bleibt gleich: <b>${a}</b>.`,
  // m2.saltos
  ser_q: s => `Welche Zahl fehlt? <b>${s}</b>`,
  ser_s: (st, down, full, ans, cross) => `Jede Zahl ist um ${st} ${down ? "kleiner" : "größer"} als die davor. Die Regel heißt: immer ${down ? "minus" : "plus"} ${st}. Die Folge ist: ${full}. Es fehlt die <b>${ans}</b>.` + (cross ? " Achtung: Hier ändert sich auch der Hunderter." : ""),
  torre_q: s => `Schau dir die Türme an: Sie haben ${s} Würfel. Wie viele Würfel hat der nächste Turm?`,
  torre_s: (hs, g, r) => `Jeder Turm hat ${qty(g, "Würfel")} mehr als der davor: ${hs.join(", ")} … Der nächste Turm: ${hs[2]} + ${g} = <b>${r} Würfel</b>.`,
  // m2.restar: Entbündeln. carry: Von dieser Stelle wurde schon einer entbündelt; war oben eine 0, sind es danach 9
  rs_col: (p, top, b0, carry, borrow, r, zeroLast, a) => {
    const neun = carry && top === 0, t = neun ? 9 : top - carry, leer = p === 2 && !b0;   // leer: unten steht nichts (b hat zwei Ziffern)
    const oben = neun ? "Nach dem Entbündeln sind es oben 9" : carry ? `Oben ${t === 0 ? "ist es jetzt 0" : t === 1 ? "ist es nur noch 1" : `sind es nur noch ${t}`}` : "";
    if (zeroLast) return leer || (t === 0 && !b0) ? `${ST[p]}: Es bleibt kein ${ST[p]}.` : `${ST[p]}: ${oben ? `${oben}, und ` : ""}${t} − ${b0} = 0. Nullen ganz vorn schreibe ich nicht.`;
    if (leer) return `${ST[p]}: ${oben ? `${oben}. ` : ""}Unten steht nichts. Ich schreibe ${t}.`;
    if (borrow && !neun) {
      const nul = p === 0 && Math.floor(a / 10) % 10 === 0;
      return `${ST[p]}: ${oben ? `${oben}, und ` : ""}${t} − ${b0} geht nicht. ${nul ? "Kein Zehner ist da: Ich entbündele einen Hunderter in 10 Zehner und einen davon in 10 Einer" : `Ich entbündele einen ${ST[p + 1]}`}: ${t + 10} − ${b0} = ${r}.`;
    }
    return `${ST[p]}: ${oben ? `${oben}, und ` : ""}${t} − ${b0} = ${r}.`;
  },
  resta_s: (a, b, r, steps) => `Ich schreibe die Zahlen untereinander und beginne bei den Einern.<br>${steps.join("<br>")}<br>${a} − ${b} = <b>${r}</b>.`,
  // m2.prueba
  pr_q0: (a, b, d) => `Du weißt: ${a} − ${b} = ${d}. Wie viel ist <b>${d} + ${b}</b>?`,
  pr_s0: (d, b, a) => `Das ist die Probe. Ergebnis plus die Zahl, die ich abgezogen habe: Das gibt die obere Zahl. ${d} + ${b} = <b>${a}</b>.`,
  pr_s1: (d, b, a) => `Es fehlt die obere Zahl. Ich gehe zurück und addiere: ${d} + ${b} = <b>${a}</b>. Probe: ${a} − ${b} = ${d}.`,
  pr_s2: (a, d, b) => `Wie viel habe ich abgezogen? Ich rechne: ${a} − ${d} = <b>${b}</b>. Probe: ${d} + ${b} = ${a}.`,
  // m2.dospasos
  dp_q: [
    (N, a, b, c) => `${N} hat ${a} € in der Spardose. Zuerst kauft ${pron(N)} ein Buch für ${b} €. Dann bekommt ${pron(N)} ${c} € geschenkt. Wie viel Euro hat ${pron(N)} jetzt?`,
    (N, a, b, c) => `In einem Bus sitzen ${a} Personen. An der Haltestelle steigen ${b} ein und ${c} aus. Wie viele Personen sind jetzt im Bus?`,
    (N, a, b, c) => `Auf einem Bauernhof gibt es ${a} Eier. Am Vormittag werden ${b} verkauft und am Nachmittag ${c}. Wie viele Eier bleiben übrig?`,
    (N, a, b, c) => `${N} liest am Montag ${a} Seiten, am Dienstag ${b} und am Mittwoch ${c}. Wie viele Seiten sind das zusammen?`],
  dp_s: [
    (a, b, c, p, r) => `Zuerst das Buch: ${a} − ${b} = ${p}. Dann das Geschenk: ${p} + ${c} = <b>${r} €</b>.`,
    (a, b, c, p, r) => `Zuerst steigen Personen ein: ${a} + ${b} = ${p}. Dann steigen Personen aus: ${p} − ${c} = ${r}. Jetzt ${v(r, "ist", "sind")} <b>${qty(r, "Person")}</b> im Bus.`,
    (a, b, c, p, r) => `Am Vormittag: ${a} − ${b} = ${p}. Am Nachmittag: ${p} − ${c} = ${r}. Es ${v(r, "bleibt", "bleiben")} <b>${qty(r, "Ei")}</b> übrig. Es geht auch anders: Zuerst ${b} + ${c} = ${b + c}, dann ${a} − ${b + c} = ${r}.`,
    (a, b, c, p, r) => `Zuerst: ${a} + ${b} = ${p}. Dann: ${p} + ${c} = ${r}. Das sind <b>${r} Seiten</b>.`],
  // m2.repetida
  grupos_q: k => `Hier sind ${k} gleich große Gruppen. Wie viele Figuren sind es insgesamt?`,
  grupos_s: (k, n, sum, r) => `${k} Gruppen mit je ${n}: ${sum} = ${k} · ${n} = ${r}. Es sind <b>${r} Figuren</b>.`,
  rep_q: (sum, n) => `Schreibe als Malaufgabe: <b>${sum}</b> = ☐ · ${n}`,
  rep_s: (sum, k, n, r) => `Die ${n} kommt <b>${k}</b>-mal vor: ${sum} = ${k} · ${n} = ${r}.`,
  dobtri_q: (t, m) => `Wie viel ist das <b>${t === 2 ? "Doppelte" : "Dreifache"}</b> von ${m}?`,
  dobtri_s: (t, m) => `Das ${t === 2 ? "Doppelte" : "Dreifache"} ist ${t}-mal so viel: ${t} · ${m} = ${Array(t).fill(m).join(" + ")} = <b>${t * m}</b>.`,
  filas_q: "Wie viele Figuren sind es? (Wie viele Reihen siehst du? Wie viele Figuren hat jede Reihe?)",
  filas_s: (k, n, sum, r) => `${k} Reihen mit je ${n}: ${k} · ${n} = ${sum} = ${r}. Es sind <b>${r} Figuren</b>.`,
  quesuma_q: (k, n) => `Welche Plusaufgabe passt zu <b>${k} · ${n}</b>?`,
  quesuma_s: (k, n, s, r) => `${k} · ${n} bedeutet „${k}-mal die ${n}“: <b>${s}</b> = ${r}.`,
  // m2.reparto. obj kommt als letztes Argument dazu: Die Antwort steht mit dem Wort im Ergebnis («4 Kekse»)
  objs: [["Bonbon", 0], ["Murmel", 1], ["Sticker", 0], ["Keks", 1], ["Perle", 1], ["Bleistift", 0]],
  rep2_q: (n, obj, k) => `Wir verteilen ${qty(n, obj)} gerecht an ${qty(k, "Freund", "a")}. Wie viele bekommt jeder?`,
  rep2_s: (n, k, r, obj) => `${k} mal welche Zahl ist ${n}? Ich probiere: ${Array.from({ length: r }, (_, i) => `${k} · ${i + 1} = ${k * (i + 1)}`).join(", ")}. Jeder bekommt <b>${qty(r, obj, "a")}</b>.`,
  rep3_q: (n, obj, k) => `Wir verteilen ${qty(n, obj)} gerecht an ${qty(k, "Freund", "a")}. Wie viele bekommt jeder? Wie viele bleiben übrig?`,
  rep3_f: ["Jeder bekommt", "Übrig bleiben"],
  rep3_s: (n, k, e, r, obj) => `${k} · ${e} = ${k * e} passt. ${k} · ${e + 1} = ${k * (e + 1)} ist schon mehr als ${n}. Jeder bekommt <b>${qty(e, obj, "a")}</b>. Dann rechne ich ${n} − ${k * e} = ${r}: Es ${v(r, "bleibt", "bleiben")} <b>${qty(r, obj)}</b> übrig.`,
  grp_q: (n, obj, g) => `Wir haben ${qty(n, obj, "a")}. In jeden Beutel kommen ${g}. Wie viele Beutel werden voll?`,
  grp_s: (n, g, k) => `Ich zähle in ${REIHE[g]}schritten bis ${n}: ${vielf(g, k)}. Das sind ${qty(k, "Schritt")}: ${k} · ${g} = ${n}. Es werden <b>${qty(k, "Beutel")}</b> voll.`,
  // m2.fraccion
  fr_pl: ["Hälften", "Drittel", "Viertel"],
  fr_igual: "Beide sind gleich groß.",
  friq_q: w => `Ist dieser Streifen in <b>${w}</b> geteilt?`,
  friq_s: (ok, d, w) => ok ? `Es sind ${d} Teile, und alle sind gleich groß. <b>Ja</b>, das sind ${w}.` : `Es sind ${d} Teile, aber sie sind nicht gleich groß. <b>Nein</b>, das sind keine ${w}.`,
  frcmp_q: (a, b) => `Zwei Pizzen sind gleich groß. Eine teilen wir in ${a} gleich große Stücke, die andere in ${b}. Welches Stück ist größer?`,
  frcmp_s: (big, small) => `Bei weniger Teilen ist jeder Teil größer: <b>${big}</b> ist größer als ${small.replace("Ein", "ein")}.`,
  fr_q: "Welcher Teil der Figur ist gefärbt?",
  fr_o: ["Ein Halb", "Ein Drittel", "Ein Viertel"],
  fr_s: (d, w) => `Die Figur hat ${d} gleich große Teile. 1 Teil ist gefärbt: <b>${w}</b>.`,
  frc_w: ["die Hälfte", "ein Drittel", "ein Viertel"],
  frc_q: (w, n) => `Wie viel ist <b>${w}</b> von ${n}?`,
  frc_s: (n, d, r) => `Ich teile ${n} in ${d} gleich große Teile. In jedem Teil sind <b>${r}</b>, denn ${d} · ${r} = ${n}. ${cap(S.frc_w[d - 2])} von ${n} ist ${r}.`,
  // m2.metro, m2.unidad, m2.kilolitro
  regla_q: st => st ? "Wie viele Zentimeter ist der Streifen lang? (Achtung: Er beginnt nicht bei der 0!)" : "Wie viele Zentimeter ist der Streifen lang?",
  regla_s: (a, b, r) => a ? `Der Streifen beginnt bei der ${a} und endet bei der ${b}: ${b} − ${a} = <b>${r} cm</b>.` : `Der Streifen beginnt bei der 0 und endet bei der ${b}: Er ist <b>${r} cm</b> lang.`,
  mcm_q: m => `Wie viele Zentimeter sind <b>${m} m</b>?`,
  mcm_s: (m, r) => m === 1 ? `1 Meter hat 100 Zentimeter: 1 m = <b>100 cm</b>.` : `1 Meter hat 100 Zentimeter. ${m} m = <b>${r} cm</b>.`,
  mcm2_q: (m, c) => `Wie viele Zentimeter sind <b>${m} m und ${c} cm</b>?`,
  mcm2_s: (m, c, r) => `${m} m = ${m * 100} cm. ${m * 100} + ${c} = <b>${r} cm</b>.`,
  cmm_q: n => `Wie viele Meter und Zentimeter sind <b>${n} cm</b>?`,
  cmm_s: (n, m, c) => `100 cm sind 1 Meter. ${n} = ${m * 100} + ${c}: ${m * 100} cm sind ${m} m, und ${c} cm bleiben übrig. Das sind <b>${m} m und ${c} cm</b>.`,
  medir_cosas: [["die Höhe einer Tür", 0], ["die Länge eines Schwimmbeckens", 0], ["die Höhe eines Baums", 0], ["das Gewicht einer Wassermelone", 1], ["das Gewicht eines Hundes", 1], ["das Gewicht eines Kartoffelsacks", 1], ["das Wasser in der Badewanne", 2], ["die Milch in einer Flasche", 2], ["den Saft in einem Krug", 2]],
  unid_q: w => `Wir messen <b>${w}</b>. Welche Einheit passt?`,
  unid_o: ["Meter", "Kilo", "Liter"],
  unid_s: (w, u, k) => ["Wie lang oder wie hoch ist etwas? Das messen wir in <b>Metern</b>.", "Wie schwer ist etwas? Das messen wir in <b>Kilo</b>.", "Wie viel Flüssigkeit passt hinein? Das messen wir in <b>Litern</b>."][k],
  pesos: [["Kartoffeln"], ["Orangen"], ["Äpfeln"], ["Reis"]],   // nach «mit»
  kg_q: (a, b, o) => `Ein Beutel mit ${o} wiegt ${a} kg. Ein anderer Beutel wiegt ${b} kg. Wie viel Kilo wiegen beide zusammen?`,
  kg_s: (a, b, r) => `${a} kg + ${b} kg = <b>${r} kg</b>.`,
  medios_q: n => `Du füllst einen Kanister mit ${n} Litern Wasser. Du nimmst Flaschen mit einem halben Liter. Wie viele Flaschen brauchst du?`,
  medios_s: (n, r) => `2 Flaschen mit einem halben Liter sind 1 Liter. Für ${n} Liter: ${n} · 2 = <b>${r} Flaschen</b>.`,
  litros_q: (a, b) => `In einem Eimer sind ${a} Liter Wasser. Zum Gießen nimmst du ${b} Liter. Wie viele Liter bleiben im Eimer?`,
  litros_s: (a, b, r) => `${a} − ${b} = <b>${r} Liter</b>.`,
});
// ── Uhr: m2.reloj, m2.relojdig. «Halb 6» = 5:30. Der Generator gibt die Uhrzeit oft klein weiter («genau 5 uhr», «viertel nach 5») ──
const nach = h => h % 12 + 1;
const zeit = s => s.toLowerCase().replace("viertel", "Viertel").replace("uhr", "Uhr");
const um = s => { const z = zeit(s); return z.startsWith("genau") ? z.replace("genau", "genau um") : `um ${z}`; };
const dauer = d => d === 15 ? "Eine Viertelstunde sind 15 Minuten" : "Eine halbe Stunde sind 30 Minuten";
Object.assign(S, {
  hr_punto: h => `Genau ${h} Uhr`,
  hr_media: h => `Halb ${nach(h)}`,
  hr_cuarto: h => `Viertel nach ${h}`,
  hr_menos: h => `Viertel vor ${h}`,
  // Falsche Antworten: vor allem «halb 5» statt «halb 6» für 5:30
  hora_alts: (h, nh, ph, phrase) => [S.hr_media(ph), S.hr_menos(h), S.hr_punto(nh), S.hr_cuarto(nh), ...phrase],
  reloj_q: "Wie spät ist es?",
  reloj_s: [
    (r, h) => `Der lange Zeiger steht auf der 12: Es ist genau eine volle Stunde. Der kurze Zeiger steht auf der ${h}. Es ist <b>${zeit(r)}</b>.`,
    (r, h, nh) => `Der lange Zeiger steht auf der 6. Der kurze Zeiger steht zwischen der ${h} und der ${nh}. Bis ${nh} Uhr fehlt noch eine halbe Stunde. Es ist <b>${zeit(r)}</b>.`,
    (r, h) => `Der lange Zeiger steht auf der 3: Eine Viertelstunde ist vorbei. Der kurze Zeiger steht kurz nach der ${h}. Es ist <b>${zeit(r)}</b>.`,
    (r, h, nh) => `Der lange Zeiger steht auf der 9. Der kurze Zeiger steht fast auf der ${nh}. Bis ${nh} Uhr fehlt noch eine Viertelstunde. Es ist <b>${zeit(r)}</b>.`],
  min_q: n => `Der lange Zeiger steht auf der <b>${n}</b>. Wie viele Minuten sind seit der vollen Stunde vorbei?`,
  min_h: "Schreibe nur die Zahl der Minuten.",
  min_s: n => n === 1 ? "Von Zahl zu Zahl sind es 5 Minuten. Von der 12 bis zur 1 sind es <b>5 Minuten</b>." : `Von Zahl zu Zahl sind es 5 Minuten. Ich zähle von der 12 bis zur ${n} in Fünferschritten: ${vielf(5, n)}. ${n} · 5 = <b>${5 * n} Minuten</b>.`,
  adig_q: "Was zeigt eine Digitaluhr zu dieser Zeit?",
  adig_s: (t, h, m, n) => `Der kurze Zeiger ${m === 0 ? `steht genau auf der ${h}: Die Stunde ist ${h}` : m === 45 ? `steht fast auf der ${nach(h)}, ist aber noch nicht dort: Die Stunde ist noch ${h}` : `ist schon an der ${h} vorbei: Die Stunde ist ${h}`}. Der lange Zeiger steht auf der ${n}: ${m === 0 ? "Das sind 0 Minuten, und ich schreibe 00" : `${n} · 5 = ${m} Minuten`}. Zuerst kommt die Stunde, nach dem Doppelpunkt kommen die Minuten: <b>${t}</b>.`,
  digw_q: w => `Wie zeigt eine Digitaluhr „<b>${zeit(w)}</b>“?`,
  digw_s: (t, h, m, r) => [`Die Stunde ist ${h}. Es sind 0 Minuten, und ich schreibe 00.`, `Die Stunde ist ${h}. Danach ist eine Viertelstunde vorbei: 15 Minuten.`,
    `„${cap(zeit(r))}“ ist eine halbe Stunde vor ${nach(h)} Uhr. Die Stunde ist also noch ${h}, und 30 Minuten sind vorbei.`, `„${zeit(r)}“ ist eine Viertelstunde vor ${nach(h)} Uhr. Die Stunde ist also noch ${h}, und 45 Minuten sind vorbei.`][m / 15] + ` Die Digitaluhr zeigt <b>${t}</b>.`,
  desp_q: (t, d) => `Eine Digitaluhr zeigt <b>${t}</b>. Was zeigt sie ${d === 15 ? "eine Viertelstunde" : "eine halbe Stunde"} später?`,
  desp_s: (m0, d, e, t) => `${dauer(d)}. Ich addiere die Minuten: ${m0} + ${d} = ${e}. Die Stunde bleibt gleich: <b>${t}</b>.`,
  dig_q: t => `Eine Digitaluhr zeigt <b>${t}</b>. Wie spät ist es?`,
  dig_s: (t, h, m, r) => `Vor dem Doppelpunkt steht die Stunde: ${h}. Danach stehen die Minuten: ${m || "00"}. ` + ["0 Minuten: Es ist genau eine volle Stunde.", "15 Minuten sind eine Viertelstunde.", `Bis ${nach(h)} Uhr fehlt noch eine halbe Stunde.`, `Bis ${nach(h)} Uhr fehlt noch eine Viertelstunde.`][m / 15] + ` Es ist <b>${zeit(r)}</b>.`,
  dur_q: (w, d) => `Ein Zeichentrickfilm beginnt ${um(w)}. Er dauert ${d === 15 ? "eine Viertelstunde" : "eine halbe Stunde"}. Wann ist er zu Ende?`,
  dur_s: (w, d, m, e, end) => `${dauer(d)}. Der lange Zeiger geht ${d === 15 ? "eine Viertelrunde" : "eine halbe Runde"} weiter, von der ${[12, 3, 6, 9][m / 15]} bis zur ${[12, 3, 6, 9][e / 15]}. Der Film ist <b>${um(end)}</b> zu Ende.`,
  // ── m2.calendario ──
  cal_tit: (M, y) => `${M} ${y}`,
  cal_l: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
  cal_pl: ["Montage", "Dienstage", "Mittwoche", "Donnerstage", "Freitage", "Samstage", "Sonntage"],
  calw_q: (d, M) => `Schau auf das Kalenderblatt vom ${M}. Welcher Wochentag ist der <b>${d}. ${M}</b>?`,
  calw_s: (d, l, w) => `Ich suche die ${d} und gehe in der Spalte nach oben. Dort steht ${l}: Es ist ein <b>${w}</b>.`,
  cal7_q: (w, d, M) => `Heute ist ${w}, der ${d}. ${M}. Der Wievielte ist am nächsten ${w}?`,
  cal7_s: (d, w) => `Eine Woche hat 7 Tage. In 7 Tagen ist wieder ${w}: ${d} + 7 = ${d + 7}. Es ist der <b>${d + 7}.</b> Er steht auf dem Kalenderblatt genau unter der ${d}.`,
  caln_q: w => `Schau auf das Kalenderblatt. Wie viele <b>${w}</b> hat dieser Monat?`,
  caln_s: (w, ds) => `Ich suche die Spalte für die ${w} und zähle die Zahlen darin: ${ds.join(", ")}. Es sind <b>${ds.length} ${w}</b>.`,
  calf_q: (d1, M, d2) => `Heute ist der ${d1}. ${M}. Wie viele Tage sind es noch bis zum ${d2}. ${M}?`,
  calf_s: (d1, d2) => `Ich zähle auf dem Kalenderblatt von ${d1 + 1} bis ${d2}: ${Array.from({ length: d2 - d1 }, (_, i) => d1 + 1 + i).join(", ")}. Es sind noch <b>${d2 - d1} Tage</b>. Oder ich rechne: ${d2} − ${d1} = ${d2 - d1}.`,
  // ── m2.euros (Cent ausgeschrieben, ohne Komma) ──
  din_q: "Wie viel Geld ist das? Schreibe die Euro und die Cent auf.",
  eur_f: "€",
  cent: "Cent",
  din_s: (e, c) => `Zuerst die Euro: ${e} €. Dann die Cent: ${c} Cent. Zusammen sind es <b>${e} € und ${c} Cent</b>.`,
  tienda: [["Ein Kaugummi", 10, 30], ["Ein Bonbon", 10, 25], ["Ein Lolli", 30, 60], ["Ein Bleistift", 40, 90], ["Ein Radiergummi", 30, 80],
    ["Eine Tüte Sticker", 50, 100], ["Ein kleiner Saft", 60, 120], ["Ein Eis", 120, 190], ["Ein kleines Heft", 110, 190], ["Ein Brötchen", 60, 120]],
  precio: p => p < 100 ? `${p} Cent` : p % 100 ? `1 € und ${p % 100} Cent` : "1 €",
  cambio_q: (t, p, e) => `${t} kostet ${S.precio(p)}. Du bezahlst mit einer ${e}-Euro-Münze. Wie viel Cent bekommst du zurück?`,
  cambio2_q: (t, p, e) => `${t} kostet ${S.precio(p)}. Du bezahlst mit einer ${e}-Euro-Münze. Wie viel bekommst du zurück? Schreibe die Euro und die Cent auf.`,
  cambio_s: (pay, p, r) => `${pay / 100} € sind ${pay} Cent.${p >= 100 ? ` ${S.precio(p)} sind ${p} Cent.` : ""} ${pay} − ${p} = ${r > 99 ? r : `<b>${r} Cent</b>`}.` + (r > 99 ? ` ${r} Cent sind <b>${S.precio(r)}</b>${r === 100 ? " und 0 Cent" : ""}.` : ""),
  // ── m2.lineas, m2.poligono ──
  lin_q: "Was für eine Linie ist das?",
  lin_o: ["Eine gerade Linie", "Eine krumme Linie", "Eine eckige Linie", "Eine gemischte Linie"],
  lin_s: ["Sie macht keine Kurve und hat keine Ecke: eine <b>gerade Linie</b>.", "Sie macht Kurven und hat keine Ecken: eine <b>krumme Linie</b>.", "Sie besteht aus geraden Stücken und hat Ecken: eine <b>eckige Linie</b>.", "Ein Stück ist gerade, ein Stück ist krumm: eine <b>gemischte Linie</b>."],
  lados_q: "Wie viele Seiten hat dieses Vieleck?",
  lados_s: n => `Ich zähle jede Seite einmal: ${zaehl(n)}. Das sind <b>${n} Seiten</b>.`,
  abce_q: "Ist die Linie offen oder geschlossen?",
  abce_o: ["Offen", "Geschlossen"],
  abce_s: ["Die Linie hat eine Lücke. Anfang und Ende treffen sich nicht: Sie ist <b>offen</b>.", "Fahre mit dem Finger die Linie entlang. Du kommst wieder am Anfang an: Sie ist <b>geschlossen</b>."],
  pol_q: "Wie heißt dieses Vieleck?",
  pol_o: ["Dreieck", "Viereck", "Fünfeck", "Sechseck", "Siebeneck", "Achteck"],
  pol_s: (n, w) => `Ich zähle die Seiten: ${zaehl(n)}. Es sind ${n} Seiten: ein <b>${w}</b>.`,
  // ── m2.barras (kurze Namen: 56 px je Säule), m2.palotes ──
  cats: ["Fußball", "Tanzen", "Turnen", "Tennis", "Radfahren"],
  bar_q: c => `Das Säulendiagramm zeigt den Lieblingssport einer Klasse. Wie viele Kinder haben <b>${c}</b> gewählt?`,
  bar_s: (c, n) => `Die Säule für ${c} geht bis zur ${n}: <b>${qty(n, "Kind")}</b>.`,
  barmas_q: "Das Säulendiagramm zeigt den Lieblingssport einer Klasse. Welchen Sport haben die <b>meisten</b> Kinder gewählt?",
  barmenos_q: "Das Säulendiagramm zeigt den Lieblingssport einer Klasse. Welchen Sport haben die <b>wenigsten</b> Kinder gewählt?",
  barmas_s: (c, big) => `Die ${big ? "höchste" : "niedrigste"} Säule gehört zu <b>${c}</b>.`,
  bartot_q: "Das Säulendiagramm zeigt den Lieblingssport einer Klasse. Jedes Kind hat einmal gewählt. Wie viele Kinder sind es insgesamt?",
  bartot_s: (sum, r) => `Ich addiere alle Säulen: ${sum} = <b>${r} Kinder</b>.`,
  bardif_q: (a, b) => `Das Säulendiagramm zeigt den Lieblingssport einer Klasse. Wie viele Kinder mehr haben <b>${a}</b> gewählt als <b>${b}</b>?`,
  bardif_s: (a, va, b, vb) => `Die Säule für ${a} geht bis zur ${va}, die Säule für ${b} bis zur ${vb}. ${va} − ${vb} = ${va - vb}. Das ${v(va - vb, "ist", "sind")} <b>${qty(va - vb, "Kind")}</b> mehr.`,
  colores: ["Rot", "Blau", "Grün", "Gelb", "Orange", "Lila"],
  pal_q: "Wie viele Stimmen zeigt diese Strichliste?",
  pal_s: n => {
    const g = Math.floor(n / 5), e = n % 5, fin = `<b>${n} Stimmen</b>`;
    if (!g) return `Ich zähle die Striche einzeln: ${fin}.`;
    const f = g === 1 ? "Eine Fünfergruppe sind 5." : `Ich zähle die Fünfergruppen: ${vielf(5, g)}.`;
    return e ? `${f} Dazu ${v(e, "kommt 1 einzelner Strich", `kommen ${e} einzelne Striche`)}: ${5 * g} + ${e} = ${fin}.` : `${f} Einzelne Striche gibt es nicht: ${fin}.`;
  },
  paltot_q: "Eine Klasse hat ihre Lieblingsfarbe gewählt. Jedes Kind hat eine Stimme. Wie viele Kinder haben gewählt?",
  paltot_s: (rows, sum, r) => `Zuerst zähle ich die Striche: ${rows.replace(/, (?=\d)/g, " ").replace(/; /g, ", ")}. Dann addiere ich: ${sum} = <b>${r} Kinder</b>.`,
  paluno_q: c => `Eine Klasse hat ihre Lieblingsfarbe gewählt. Wie viele Stimmen hat <b>${c}</b>?`,
  paldif_q: (a, b) => `Eine Klasse hat ihre Lieblingsfarbe gewählt. Wie viele Stimmen hat <b>${a}</b> mehr als <b>${b}</b>?`,
  paldif_s: (a, na, b, nb) => `Ich zähle die Striche: ${a} hat ${na} und ${b} hat ${nb}. ${na} − ${nb} = ${na - nb}. Das ${v(na - nb, "ist", "sind")} <b>${qty(na - nb, "Stimme")}</b> mehr.`,
});
// ── m2.dospasos (Einkauf), m2.prob ──
S.dp_nombres = ["Lucia", "Hugo", "Sarah", "Leo", "Nora", "Matteo", "Alma", "Omar", "Ida", "Bruno", "Aylin", "Emre", "Linh", "Danilo"];
S.compras = [["ein Märchenbuch", 6, 12], ["einen Ball", 8, 15], ["ein Puzzle", 5, 12], ["ein T-Shirt", 8, 16], ["ein Mäppchen", 4, 9], ["ein Buch", 7, 14], ["einen Drachen", 9, 18], ["Filzstifte", 3, 8]];   // Akkusativ
S.dp_compra_q = (N, c1, a, c2, b, p) => `${N} kauft ${c1} für ${a} € und ${c2} für ${b} €. ${cap(pron(N))} bezahlt mit einem ${p}-Euro-Schein. Wie viel Euro bekommt ${pron(N)} zurück?`;
S.dp_compra_s = (a, b, p) => `Zuerst beide Preise: ${a} + ${b} = ${a + b} €. Dann das Rückgeld: ${p} − ${a + b} = <b>${p - a - b} €</b>.`;
S.PB = {
  nombres: [["Lucia", 1], ["Hugo", 0], ["Sarah", 1], ["Leo", 0], ["Nora", 1], ["Matteo", 0], ["Alma", 1], ["Omar", 0], ["Ida", 1], ["Bruno", 0], ["Aylin", 1], ["Emre", 0]],
  objs: [["Sticker", 0, 600], ["Sammelkarte", 1, 400], ["Murmel", 1, 300], ["Punkt", 0, 950]],
  q: [
    (N, fN, M, fM, a, b, o) => `${N} hat ${qty(a, o, "a")}, und ${M} hat ${b}. Wie viele ${noun(o, "pl")} haben sie zusammen?`,
    (N, fN, M, fM, a, b, o) => `${N} hat ${qty(a, o, "a")} und schenkt ${M} ${b} davon. Wie viele ${noun(o, "pl")} hat ${N} dann noch?`,
    (N, fN, M, fM, a, b, o) => `${N} hat ${qty(a, o, "a")}, und ${M} hat ${b}. Wie viele ${noun(o, "pl")} hat ${N} mehr?`,
    (N, fN, M, fM, a, b, o) => `In ein Album passen ${qty(a, o)}. ${N} hat schon ${b} eingeklebt. Wie viele ${noun(o, "pl")} fehlen noch?`,
    (N, fN, M, fM, a, b, o) => `${N} hat ${qty(a, o, "a")}. ${M} hat ${b} mehr als ${N}. Wie viele ${noun(o, "pl")} hat ${M}?`],
  s: [
    (a, b, r, o) => `Planen: Wir legen zusammen, also plus. Rechnen: ${a} + ${b} = ${r}. Zusammen sind es <b>${qty(r, o)}</b>.`,
    (a, b, r, o) => `Planen: Etwas geht weg, also minus. Rechnen: ${a} − ${b} = ${r}. Prüfen: ${r} + ${b} = ${a}. Es ${v(r, "bleibt", "bleiben")} <b>${qty(r, o)}</b>.`,
    (a, b, r, o) => `Planen: Ich vergleiche, also minus. Rechnen: ${a} − ${b} = ${r}. Prüfen: ${r} + ${b} = ${a}. Das sind <b>${qty(r, o)}</b> mehr.`,
    (a, b, r, o) => `Planen: Wie viele fehlen noch? Also minus. Rechnen: ${a} − ${b} = ${r}. Prüfen: ${b} + ${r} = ${a}. Es ${v(r, "fehlt", "fehlen")} noch <b>${qty(r, o)}</b>.`,
    (a, b, r, o, M) => `Planen: ${M} hat mehr, also plus. Rechnen: ${a} + ${b} = ${r}. ${M} hat <b>${qty(r, o, "a")}</b>.`],
};
// ── m2.cuerpo (Reihenfolge von SOLIDS). Der Generator gibt den Namen klein weiter: cap() ──
S.cue_o = ["Würfel", "Prisma", "Pyramide", "Zylinder", "Kegel", "Kugel"];
S.cue_why = ["6 quadratische Flächen, alle gleich groß", "zwei gleiche Grundflächen, und die Seitenflächen sind Rechtecke, wie bei einer Schachtel", "eine Grundfläche, und die Seitenflächen sind Dreiecke mit einer gemeinsamen Spitze",
  "zwei runde Grundflächen und eine gekrümmte Fläche", "eine runde Grundfläche und eine Spitze", "überall rund, ohne Ecken und Kanten"];
S.cue_q = "Wie heißt dieser Körper?";
S.cue_s = (w, why) => `Das ist ${DE.a(cap(w)).replace(/(\S+)$/, "<b>$1</b>")}: ${why}.`;
S.cue_cosas = [["ein Bauklotz mit 6 gleichen Quadraten", 0], ["eine Schachtel mit 6 gleichen Quadraten", 0], ["ein Ziegelstein", 1], ["ein Milchkarton", 1], ["eine Müslischachtel", 1], ["ein altes Königsgrab in Ägypten, unten eckig und oben spitz", 2], ["eine Dose Tomaten", 3], ["ein Klebestift", 3], ["eine Eistüte", 4], ["ein Trichter, der auf dem Kopf steht", 4], ["ein Ball", 5], ["eine Murmel", 5], ["eine Orange", 5]];
S.cuecosa_q = w => `Welcher Körper passt? Es ist <b>${w}</b>.`;
S.cuecosa_s = (w, c, why) => `Dazu passt der Körper <b>${cap(c)}</b>: ${why}.`;
S.rueda_q = "Kann dieser Körper rollen?";
S.rueda_s = (w, rolls, k) => rolls ? `${cap(DE.the(cap(w)))} hat eine gekrümmte Fläche: <b>Ja</b>, ${pron(DE.gender(cap(w)))} kann rollen${k === 5 ? "" : ", wenn er liegt"}.` : `${cap(DE.the(cap(w)))} hat nur ebene Flächen: <b>Nein</b>, ${pron(DE.gender(cap(w)))} rutscht oder bleibt stehen.`;
// ── m2.simpareja, m2.camino ──
S.izq = "links"; S.der = "rechts";
S.sp_q = "Das blaue Kästchen hat einen Partner auf der anderen Seite der roten Linie. Das ist die Symmetrieachse. Wo liegt der Partner?";
S.sp_o = (n, side) => `${n} Kästchen ${side} von der Achse`;
S.sp_s = (d, from, to) => `Ich zähle von der Achse aus: Das blaue Kästchen ist das ${DE.ord(d, "Kästchen")} ${from} von der Achse. Der Partner ist genauso weit weg, aber auf der anderen Seite: <b>${d} Kästchen ${to} von der Achse</b>.`;
S.cam_h = (n, right) => `${n} Kästchen nach ${right ? "rechts" : "links"}`;
S.cam_v = (n, up) => `${n} nach ${up ? "oben" : "unten"}`;
S.cam_o = (h, w) => `${h} und ${w}`;
S.cam_q = "Der grüne Roboter (R) will zum Stern. Welcher Weg ist richtig?";
S.cam_s = (h, w) => `Das Startkästchen zähle ich nicht mit. Zuerst bis zur Spalte mit dem Stern: ${h}. Dann bis zum Stern: ${w}. Der Weg ist <b>${h} und ${w}</b>.`;
S.camn_q = "Der grüne Roboter (R) geht zum Stern: zuerst zur Seite, dann nach oben oder nach unten. Wie viele Kästchen geht er insgesamt?";
S.camn_s = (h, w, a, b) => `Das Startkästchen zähle ich nicht mit: ${h} und ${w}. Zusammen: ${a} + ${b} = <b>${a + b} Kästchen</b>.`;
S.camlet_q = (h, w) => `Der grüne Roboter (R) geht ${h} und dann ${w}. Zu welchem Buchstaben kommt er?`;
S.camlet_s = (h, w, l) => `Das Startkästchen zähle ich nicht mit: ${h}, dann ${w}. Der Roboter kommt zum <b>${l}</b>.`;
// ── m2.ordinal. Ein und dieselbe Form für «der, die, das»: «8. (achte)»; nom gibt «Kreis|rot» weiter, den Fall wählt der Text ──
const ORD = Array.from({ length: 10 }, (_, i) => DE.ord(i + 1, "m"));
const figur = (x, c) => { const [w, f] = x.split("|"); return np(w, { det: "der", adj: f, c }); };
const figPron = x => pron(DE.gender(x.split("|")[0]));
const vorn = back => back ? "hinten" : "vorne";
S.OD = {
  ordM: ORD, ordF: ORD,
  fmt: n => `${n}. Platz (der ${ORD[n - 1]})`,
  // zusätzliche falsche Antwort statt der zweiten Form: lesen → die Ordnungszahl davor; schreiben → ohne Punkt
  otra_lee: n => ORD[n === 1 ? 2 : n === 10 ? 7 : n - 2],
  otra_esc: n => String(n),
  fig: [["Kreis", 0], ["Quadrat", 0], ["Dreieck", 0], ["Stern", 0], ["Herz", 0], ["Rechteck", 0]],
  col: [["rot", "rot"], ["blau", "blau"], ["grün", "grün"], ["gelb", "gelb"], ["lila", "lila"]],
  nom: (fig, col) => `${fig}|${col}`,
  delante: "Rutsche",
  cola_q: (x, back) => `Die Figuren stehen in einer Schlange vor der Rutsche. Auf welchem Platz steht <b>${figur(x)}</b>, wenn du von <b>${vorn(back)}</b> zählst?`,
  cola_s: (x, before, pos, w, back) => `Ich zähle von ${vorn(back)}. ${back ? "Hinter" : "Vor"} ${figur(x, "d")} ${before === 0 ? "steht keine Figur" : before === 1 ? "steht 1 Figur" : `stehen ${before} Figuren`}. Also steht ${figPron(x)} auf dem <b>${pos}. Platz</b>.`,
  lee_q: a => `Wie liest man „<b>${a}</b>“?`,
  lee_s: (a, n, f, w) => `Nach der ${n} steht ein Punkt. Der Punkt macht aus „${DE.count(n, "f").replace(/^eine$/, "eins")}“ eine Ordnungszahl: <b>${w}</b>.`,
  esc_q: w => `Wie schreibt man „<b>${w}</b>“ mit Ziffern?`,
  esc_s: (w, n, f, a) => `„${cap(w)}“ gehört zu Platz ${n}. Ich schreibe die Zahl und danach einen Punkt: <b>${a}</b>`,
  nombres: [["Paul", 0], ["Anna", 1], ["Lucia", 1], ["Hugo", 0], ["Sarah", 1], ["Leo", 0], ["Nora", 1], ["Emre", 0]],
  delante_q: (x, f, a) => `In der Schlange vor der Mensa steht ${x} auf dem ${a} Platz. Wie viele Kinder stehen vor ${pron(f ? "f" : "m", "d")}?`,
  delante_s: (p, f) => p === 2 ? `Vor ${pron(f ? "f" : "m", "d")} steht nur das Kind auf Platz 1: <b>1 Kind</b>.` : `Vor ${pron(f ? "f" : "m", "d")} stehen die Kinder auf den Plätzen 1 bis ${p - 1}: <b>${p - 1} Kinder</b>.`,
  detras_q: (x, f, N, a) => `In einer Schlange stehen ${N} Kinder. ${x} steht von vorne auf dem ${a} Platz. Wie viele Kinder stehen hinter ${pron(f ? "f" : "m", "d")}?`,
  detras_s: (N, p, f) => `Bis Platz ${p} sind es ${p} Kinder. Dahinter stehen die anderen: ${N} − ${p} = <b>${qty(N - p, "Kind")}</b>.`,
  desde_q: (x, f, N, a) => `In einer Schlange stehen ${N} Kinder. ${x} steht von vorne auf dem ${a} Platz. Auf welchem Platz steht ${pron(f ? "f" : "m")} von hinten?`,
  desde_s: (x, N, p, back) => `Hinter ${x} ${v(N - p, "steht", "stehen")} ${N} − ${p} = ${qty(N - p, "Kind")}. Danach kommt ${x}: Von hinten ist es der <b>${back}. Platz</b>.`,
  dias: ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"],
  dia_q: w => `Die Woche beginnt am Montag. Welcher Wochentag ist der <b>${w}</b>?`,
  dia_s: (list, d, w) => `Ich zähle ab Montag: ${list}. Der ${w} Tag ist der <b>${d}</b>.`,
  meses: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
  mes_q: w => `Welcher Monat ist der <b>${w}</b> im Jahr?`,
  mesl_q: m => `Der wievielte Monat im Jahr ist der <b>${m}</b>?`,
  mes_s: (list, m, w) => `Ich zähle ab Januar: ${list}. Der ${m} ist der <b>${w}</b> Monat im Jahr.`,
  ult_q: N => `Bei einem Rennen kommen ${N} Kinder ins Ziel. Der wievielte Platz ist der letzte?`,
  ult_s: (N, w) => `Bei ${N} Kindern kommt das letzte auf Platz ${N} ins Ziel. Das ist der <b>${w}</b> Platz.`,
  desp_q: w => `Welche Ordnungszahl kommt direkt <b>nach</b> „${w}“?`,
  ant_q: w => `Welche Ordnungszahl kommt direkt <b>vor</b> „${w}“?`,
  sig_s: (w, a, r, ar, after) => `„${cap(w)}“ gehört zu Platz ${parseInt(a, 10)}. Direkt ${after ? "danach" : "davor"} kommt Platz ${parseInt(ar, 10)}: <b>${r}</b>.`,
};
// ── m2.medirojo ──
const ungef = (n, w, c) => `ungefähr <b>${qty(n, w, c)}</b>`;
S.MO = {
  nombres: [["Sarah", 1], ["Leo", 0], ["Anna", 1], ["Hugo", 0], ["Nora", 1], ["Omar", 0]],
  sitios: [["Kinderzimmer", 3, 5], ["Flur", 4, 9], ["Küche", 3, 5], ["Wohnzimmer", 4, 7], ["Klassenzimmer", 6, 9]],
  pasos_q: (x, w, n) => `${x} geht in ${n} Schritten durch ${DE.the(w, "a")}. 2 Schritte sind ungefähr 1 Meter. Wie viele Meter lang ist ${DE.the(w)} ungefähr?`,
  pasos_s: (n, m, w) => `Immer 2 Schritte sind ungefähr 1 Meter. ${n} Schritte sind ${m}-mal 2 Schritte. ${cap(DE.the(w))} ist ${ungef(m, "Meter")} lang.`,
  palmos: [["ein Heft", 2, 2], ["ein Kissen", 2, 3], ["ein Tisch", 4, 6], ["ein Regal", 4, 6], ["ein kleiner Teppich", 5, 6], ["ein Fenster", 4, 6]],
  palmo_q: (w, n) => `Deine Handspanne ist ungefähr 15 cm lang. ${cap(w)} ist ${n} Handspannen lang. Wie viele Zentimeter sind das ungefähr?`,
  palmo_s: (n, w) => `Für jede Handspanne nehme ich 15 cm: ${Array(n).fill(15).join(" + ")} = ${15 * n}. Das sind ungefähr <b>${15 * n} cm</b>.`,
  vasos_q: l => `In ein Glas passt ungefähr ein Viertelliter Wasser. Wie viele Gläser füllst du mit ${l === 1 ? "einer Flasche" : `${l} Flaschen`} Wasser? In ${l === 1 ? "der Flasche" : "jeder Flasche"} ist 1 Liter.`,
  vasos_s: l => `1 Liter hat 4 Viertelliter. Eine Flasche füllt also ungefähr 4 Gläser.${l > 1 ? ` ${Array(l).fill(4).join(" + ")} = ${4 * l}.` : ""} Es sind ${ungef(4 * l, "Glas")}.`,
  litros_q: w => `In ein Glas passt ungefähr ein Viertelliter Wasser. Mit einem Krug füllst du ${w} Gläser. Wie viele Liter passen ungefähr in den Krug?`,
  litros_s: w => `4 Gläser sind ungefähr 1 Liter. ${w === 4 ? "" : `${w} Gläser sind ${w / 4}-mal 4 Gläser. `}In den Krug passen ${ungef(w / 4, "Liter")}.`.replace("passen ungefähr <b>1", "passt ungefähr <b>1"),
  bank_q: [w => `Wie hoch ist ${w} ungefähr?`, w => `Wie lang ist ${w} ungefähr?`, w => `Wie viel wiegt ${w} ungefähr?`, w => `Wie viel Wasser passt ungefähr in ${w}?`],
  bank: [   // bei 3 (Wasser) steht der Akkusativ
    ["die Tür eures Klassenzimmers", 0, ["Ungefähr 2 Meter", "Ungefähr 20 Zentimeter", "Ungefähr 20 Meter"], "Ein Erwachsener geht durch die Tür, ohne sich zu bücken. Die Tür ist etwas höher als er: <b>ungefähr 2 Meter</b>."],
    ["dein Bett", 1, ["Ungefähr 2 Meter", "Ungefähr 20 Zentimeter", "Ungefähr 20 Meter"], "In deinem Bett kann ein Erwachsener liegen. Es ist <b>ungefähr 2 Meter</b> lang, also 4 Schritte."],
    ["ein neuer Bleistift", 1, ["Ungefähr 15 Zentimeter", "Ungefähr 15 Meter", "Ungefähr 2 Zentimeter"], "Ein neuer Bleistift ist ungefähr so lang wie deine Handspanne: <b>ungefähr 15 Zentimeter</b>."],
    ["ein Bus", 1, ["Ungefähr 12 Meter", "Ungefähr 12 Zentimeter", "Ungefähr 120 Meter"], "Von vorne bis hinten gehst du ungefähr 24 Schritte. Das sind 12-mal 2 Schritte: <b>ungefähr 12 Meter</b>."],
    ["dein Tisch in der Schule", 1, ["Ungefähr 60 Zentimeter", "Ungefähr 6 Zentimeter", "Ungefähr 6 Meter"], "Er ist ungefähr 4 Handspannen lang: 15 + 15 + 15 + 15 = 60, <b>ungefähr 60 Zentimeter</b>."],
    ["ein Schulbuch", 1, ["Ungefähr 30 Zentimeter", "Ungefähr 3 Zentimeter", "Ungefähr 3 Meter"], "Es ist ungefähr 2 Handspannen lang: 15 + 15 = 30, <b>ungefähr 30 Zentimeter</b>."],
    ["die Tafel in eurer Klasse", 1, ["Ungefähr 3 Meter", "Ungefähr 30 Zentimeter", "Ungefähr 30 Meter"], "Du gehst ungefähr 6 Schritte an ihr entlang. Das sind 3-mal 2 Schritte: <b>ungefähr 3 Meter</b>."],
    ["eine Katze", 2, ["Ungefähr 4 kg", "Ungefähr 40 kg", "Ungefähr 400 kg"], "Eine Katze wiegt so viel wie 4 Packungen Reis mit je 1 kg: <b>ungefähr 4 kg</b>. 40 kg wiegt ein großes Kind."],
    ["eine große Wassermelone", 2, ["Ungefähr 5 kg", "Ungefähr 50 kg", "Ungefähr 500 kg"], "Sie wiegt so viel wie 5 Packungen Reis: <b>ungefähr 5 kg</b>. 50 kg kann ein Erwachsener wiegen!"],
    ["deine Schultasche", 2, ["Ungefähr 3 kg", "Ungefähr 30 kg", "Ungefähr 300 kg"], "Sie wiegt so viel wie 3 Packungen Reis: <b>ungefähr 3 kg</b>. Eine Tasche mit 30 kg kannst du nicht tragen!"],
    ["ein Kind in der 2. Klasse", 2, ["Ungefähr 25 kg", "Ungefähr 2 kg", "Ungefähr 250 kg"], "Ein Kind mit 7 oder 8 Jahren wiegt so viel wie 25 Packungen Reis: <b>ungefähr 25 kg</b>. 2 kg sind weniger, als ein Baby bei der Geburt wiegt."],
    ["ein Erwachsener", 2, ["Ungefähr 70 kg", "Ungefähr 7 kg", "Ungefähr 700 kg"], "Ein Erwachsener wiegt <b>ungefähr 70 kg</b>. 7 kg wiegt eine große Katze, und 700 kg wiegt ein großes Pferd!"],
    ["einen Putzeimer", 3, ["Ungefähr 6 Liter", "Ungefähr 60 Liter", "Ungefähr 600 Liter"], "Stell dir Flaschen mit 1 Liter vor. In den Eimer passen ungefähr 6 davon: <b>ungefähr 6 Liter</b>."],
    ["einen Sandeimer", 3, ["Ungefähr 2 Liter", "Ungefähr 20 Liter", "Ungefähr 200 Liter"], "Hinein passen ungefähr 2 Flaschen Wasser mit je 1 Liter: <b>ungefähr 2 Liter</b>. 200 Liter sind eine ganze Badewanne voll!"],
    ["einen Wasserkanister", 3, ["Ungefähr 5 Liter", "Ungefähr 50 Liter", "Ungefähr 500 Liter"], "Hinein passen ungefähr 5 Flaschen Wasser mit je 1 Liter: <b>ungefähr 5 Liter</b>."],
    ["eine Badewanne", 3, ["Ungefähr 200 Liter", "Ungefähr 2 Liter", "Ungefähr 20 Liter"], "In eine Badewanne passen sehr viele Flaschen Wasser: <b>ungefähr 200 Liter</b>. 2 Liter sind nur 2 Flaschen."],
  ],
  pesados: ["der Rucksack", "die Einkaufstasche", "die Spielzeugkiste", "der Obstkorb"],
  kg_q: (x, a, y, b) => `Eine Packung Reis wiegt 1 kg. ${cap(x)} wiegt ungefähr so viel wie ${qty(a, "Packung")} Reis, ${y} so viel wie ${qty(b, "Packung")}. Wie viel Kilo wiegen beide zusammen ungefähr?`,
  kg_s: (a, b) => `Jede Packung wiegt 1 kg: ${a} + ${b} = ${a + b}. Zusammen sind es ungefähr <b>${a + b} kg</b>.`,
  cubos: ["einen Putzeimer", "einen großen Topf", "eine große Gießkanne"],
  bot_q: (w, n, u) => `In ${w} passen ungefähr ${n} Flaschen Wasser mit je 1 Liter. Du hast schon ${some(u, "Flasche", "a")} hineingegossen. Wie viele Liter passen ungefähr noch hinein?`,
  bot_s: (n, u) => `Jede Flasche ist 1 Liter: ${n} Liter passen hinein, und ${u} Liter ${v(u, "ist", "sind")} schon drin. ${n} − ${u} = <b>${n - u} Liter</b>.`,
  quien_q: (a, e1, b, e2, w, m, cm) => `${a} schätzt: „${cap(DE.the(w))} ist ungefähr ${e1} Meter lang.“ ${b} schätzt: „Ungefähr ${e2} Meter!“ Dann messen sie mit dem Maßband: Es sind ${m} m und ${cm} cm. Wer hat besser geschätzt?`,
  quien_s: (m, cm, g, b, who) => `Es sind ${m} m und ${cm} cm. Das ist nah an ${g} m und weit weg von ${b} m. Besser geschätzt hat <b>${who}</b>.`,
};
DE.wrap(S);
})();
