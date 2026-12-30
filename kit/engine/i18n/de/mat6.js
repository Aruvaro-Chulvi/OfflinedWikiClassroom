/* WikiAula — Texte von gen/mat6.js (Mathematik, Klasse 6), auf Deutsch.
   Aufgaben mit «du» und Imperativ, Lösungen mit «wir». Zahlen mit Substantiv über DE.qty (1 Heft, 5 Hefte; mit 5 Heften).
   Listen, die der Code mit Komma verbindet, bekommen hier ein Semikolon (semi); Punkte: (2 | 3).
   Dreisatz über die Einheit, ohne «über Kreuz» (Glossar Q5). Mehrwertsteuer 19 % und 7 % (S.AU.iva).
   Formeln: g · h, e · f : 2, U · a : 2, U = 2 · π · r. Noten des Originals → Punkte in Tests (höchstens 10). */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m6 = G.m6 || {};
const DE = window.WA.I18N.de.gram;
const { qty, noun, v: vb, times, cap } = DE;
const semi = s => String(s).replace(/, /g, "; ");
const low = s => s[0].toLowerCase() + s.slice(1);              // «Immer 5 addieren» → «immer 5 addieren»
const ja = y => `<b>${y ? "ja" : "nein"}</b>`;
// Verb nach einem Bruch: Zähler 1 → Einzahl (1/3 der Kinder isst, 2/3 der Kinder essen)
const fv = (f, sg, pl) => /<span>1<\/span><span class="wa-frs">/.test(f) ? sg : pl;
// Zahl (wie sie kommt, auch «2,5») + Einheit: Zeichen (€, km, L) bleiben, Substantive bekommen die Mehrzahl
const SIGN = new Set(["€", "km", "L", "m²", "cm"]);
const am = (n, u) => !u ? String(n) : SIGN.has(u) ? `${n} ${u}` : `${n} ${noun(u, String(n) === "1" ? 1 : 2)}`;
// Volumen: die Einheit kommt mit in den fetten Teil (… = <b>24 cm³</b>)
const boldEnd = (m, u) => m.replace(/ = ([^=]*)$/, ` = <b>$1 ${u}</b>`);

// m6.series
S.SE = {
  mas: d => `Immer ${d} addieren`,
  menos: d => `Immer ${d} subtrahieren`,
  por: r => `Immer mit ${r} multiplizieren`,
  sig_q: s => `Welche Zahl kommt in der Zahlenfolge <b>${semi(s)}; …</b> als Nächstes?`,
  sig_s: (r, a, b) => `Wir schauen, wie man von einer Zahl zur nächsten kommt. Die Regel heißt <b>${low(r)}</b>, und sie passt bei allen Schritten. Nach ${a} kommt <b>${b}</b>.`,
  dos_q: s => `Schreibe die nächsten zwei Zahlen der Zahlenfolge <b>${semi(s)}; …</b> auf.`,
  f: ["Nächste Zahl", "Übernächste Zahl"],
  dos_s: (r, a, b) => `Die Regel heißt <b>${low(r)}</b> (prüfe sie bei allen Schritten). Es folgen <b>${a}</b> und <b>${b}</b>.`,
  regla_q: s => `Welche Regel hat die Zahlenfolge <b>${semi(s)}</b>?`,
  regla_s: (t, r, op) => `Wir prüfen alle Schritte: ${t.slice(0, 4).map((x, i) => `${x} ${op} = ${t[i + 1]}`).join("; ")}. Die Regel heißt <b>${low(r)}</b>. Der erste Schritt allein genügt nicht: Er kann täuschen.`,
  lejos_q: (s, n) => `Welche Zahl steht in der Zahlenfolge <b>${semi(s)}; …</b> auf Platz ${n}?`,
  lejos_s: (a, d, n, r) => `Jede Zahl ist um ${d} größer als die vorige. Von Platz 1 bis Platz ${n} sind es ${n - 1} Schritte von je ${d}: ${a} + ${n - 1} · ${d} = <b>${r}</b>. Man muss nicht alle Zahlen aufschreiben.`,
};

// m6.palillos
S.PA = {
  que: ["Dreieck", "Quadrat", "Häuschen|n|Häuschen"],
  fig: n => `Figur ${n}`,
  intro: (q, ps) => `Aus Streichhölzern wird eine Reihe aus ${noun(q, 2, "d")} gelegt, die aneinanderstoßen: Für 1, 2 und 3 ${noun(q, 2)} braucht man ${ps.replace(/, (\d+)$/, " und $1")} Streichhölzer.`,
  cuantos_q: (n, q) => `Wie viele Streichhölzer braucht man für eine Reihe aus ${qty(n, q, "d")}?`,
  cuantos_s: (f, p, n, r, q) => `Für die erste Figur braucht man ${f} Streichhölzer. Jede neue Figur hat mit der vorigen ein Streichholz gemeinsam, darum kommen nur ${p} dazu. Regel: 1 Starthölzchen und ${p} Streichhölzer für jede Figur, also 1 + ${p} · ${n} = <b>${r} Streichhölzer</b>. (Oder so: ${f} + ${p} · ${n - 1} = ${r}.)`,
  cuantas_q: (P, q) => `Wie viele ${noun(q, 2)} kann man in dieser Reihe mit ${P} Streichhölzern legen?`,
  cuantas_s: (p, n, P, q) => `Regel: Streichhölzer = 1 + ${p} · n. Wir rechnen rückwärts: ${P} − 1 = ${P - 1} und ${P - 1} : ${p} = <b>${qty(n, q)}</b>. Probe: 1 + ${p} · ${n} = ${P} ✔`,
  regla: (a, b) => a ? `${a} + ${b} · n` : `${b} · n`,
  regla_q: q => `Es sei n die Anzahl der ${noun(q, 2)}. Mit welcher Regel berechnet man die Anzahl der Streichhölzer?`,
  regla_s: (f, p, q) => `Für jede neue Figur kommen ${p} Streichhölzer dazu, und am Anfang liegt 1 Starthölzchen: <b>1 + ${p} · n</b>. Probe mit n = 1: 1 + ${p} = ${f} ✔ (Bei ${f} · n würde man die gemeinsamen Streichhölzer doppelt zählen.)`,
  tabla_q: (q, ps, n) => `Ergänze die Tabelle zur Reihe aus ${noun(q, 2, "d")}: Für 1 | 2 | 3 ${noun(q, 2)} braucht man ${ps} Streichhölzer. Wie viele Streichhölzer braucht man für ${qty(n, q)}?`,
};

// m6.desconocido
S.DE = {
  halla_q: (v, e) => `Welche Zahl gehört für ${v} in die Gleichung? <b>${e}</b>`,
  suma_s: (v, a, b, x) => `Die Subtraktion macht die Addition rückgängig: ${v} = ${b} − ${a} = <b>${x}</b>. Probe: ${x} + ${a} = ${b} ✔`,
  resta_s: (v, a, b, x) => `Die Addition macht die Subtraktion rückgängig: ${v} = ${b} + ${a} = <b>${x}</b>. Probe: ${x} − ${a} = ${b} ✔`,
  mult_s: (v, a, b, x) => `Die Division macht die Multiplikation rückgängig: ${v} = ${b} : ${a} = <b>${x}</b>. Probe: ${a} · ${x} = ${b} ✔`,
  div_s: (v, a, b, x) => `Die Multiplikation macht die Division rückgängig: ${v} = ${b} · ${a} = <b>${x}</b>. Probe: ${x} : ${a} = ${b} ✔`,
  dos_s: (v, a, b, c, x, plus) => `Wir gehen in umgekehrter Reihenfolge zurück. Zuerst ${plus ? `subtrahieren wir ${b} (die Subtraktion macht die Addition rückgängig)` : `addieren wir ${b} (die Addition macht die Subtraktion rückgängig)`}: ${c} ${plus ? "−" : "+"} ${b} = ${plus ? c - b : c + b}. Dann teilen wir durch ${a}: ${a * x} : ${a} = <b>${x}</b>. Probe: ${a} · ${x} ${plus ? "+" : "−"} ${b} = ${c} ✔`,
  pienso1_q: (a, c) => `Ich denke mir eine Zahl und multipliziere sie mit ${a}. Ich erhalte ${c}. Welche Zahl habe ich mir gedacht?`,
  pienso1_s: (a, c, x) => `${a} · n = ${c}, also ist n = ${c} : ${a} = <b>${x}</b>. Probe: ${a} · ${x} = ${c} ✔`,
  pienso_q: (a, b, plus, c) => `Ich denke mir eine Zahl, multipliziere sie mit ${a} und ${plus ? "addiere" : "subtrahiere"} dann ${b}. Ich erhalte ${c}. Welche Zahl habe ich mir gedacht?`,
  pienso_s: (a, b, plus, c, x) => `Als Gleichung: ${a} · n ${plus ? "+" : "−"} ${b} = ${c}. Wir gehen in umgekehrter Reihenfolge zurück: ${c} ${plus ? "−" : "+"} ${b} = ${a * x} und ${a * x} : ${a} = <b>${x}</b>. Probe: ${a} · ${x} ${plus ? "+" : "−"} ${b} = ${c} ✔`,
  balanza_q: (a, b) => `Die Waage ist im Gleichgewicht: Die geheimnisvolle Kiste und ein Gewichtsstück von ${a} kg wiegen zusammen so viel wie ${b} kg. Wie viel Kilogramm wiegt die Kiste?`,
  balanza_s: (a, b, x) => `Das ist wie die Gleichung □ + ${a} = ${b}. Wir nehmen von beiden Waagschalen ${a} kg weg: □ = ${b} − ${a} = ${x}, also wiegt die Kiste <b>${x} kg</b>. Probe: ${x} + ${a} = ${b} ✔`,
};

// m6.signo
S.SG = {
  q: (a, b) => `Welches Zeichen gehört in die Lücke? <b>${a} ☐ ${b}</b>`,
  s: (a, va, b, vb2, k) => `${a} = ${va} und ${b} = ${vb2}. ${[`Weil ${va} &gt; ${vb2} ist, gehört das Zeichen <b>&gt;</b> in die Lücke.`, `Weil ${va} &lt; ${vb2} ist, gehört das Zeichen <b>&lt;</b> in die Lücke.`, "Beide Seiten sind gleich viel wert: Es ist eine Gleichung, und in die Lücke gehört <b>=</b>."][k]}`,
};

// m6.raizent
S.RZ = {
  q: n => `Berechne die ganzzahlige Wurzel aus <b>${n}</b> und den Rest.`,
  f: ["Ganzzahlige Wurzel", "Rest"],
  bald_q: n => `Du hast ${n} quadratische Fliesen und willst damit ein möglichst großes Quadrat legen. Wie viele Fliesen liegen an jeder Seite? Wie viele bleiben übrig?`,
  fb: ["Fliesen an jeder Seite", "Übrige Fliesen"],
  tanteo: (n, d, dd, d1, dd1) => `${n} steht nicht mehr in der Tabelle der Quadratzahlen. Wir probieren mit Zehnerzahlen: ${d} · ${d} = ${dd} und ${d1} · ${d1} = ${dd1}, also liegt die Wurzel zwischen ${d} und ${d1}. `,
  s: (n, r, q, r1, q1, rest, ctx, big) => `${big ? "Wir probieren weiter" : "Wir suchen in der Tabelle zwei Quadratzahlen, die aufeinander folgen"}: ${r} · ${r} = ${q} passt noch in ${n}, aber ${r1} · ${r1} = ${q1} ist schon zu groß. Ganzzahlige Wurzel: <b>${r}</b>. Rest: ${n} − ${q} = <b>${ctx ? qty(rest, "Fliese") : rest}</b>. Probe: ${q} + ${rest} = ${n} ✔`,
};

// m6.pot10
S.P10 = {
  calc_q: e => `Berechne <b>${e}</b>.`,
  nat_s: (a, p, k, r) => `${p} ist eine 1 mit ${k} Nullen. Mit ${p} multiplizieren heißt: an die ${a} rechts ${k} Nullen anhängen. Ergebnis: <b>${r}</b>.`,
  dec_s: (k, dd, z, r) => `Das Komma rückt um ${qty(k, "Stelle")} nach rechts: ${dd.length === 1 ? `Eine Stelle geht über die ${dd[0]}` : `${cap(DE.some(dd.length, "Stelle"))} gehen über die ${dd.join(" und die ")}`}${z ? `, ${z === 1 ? "für die andere schreiben wir eine Null" : `für die anderen ${z} schreiben wir Nullen`}` : ""} → <b>${r}</b>.`,
  abr_q: N => `Wie schreibt man die Zahl <b>${N}</b> kurz, als Zahl zwischen 1 und 10 mal Zehnerpotenz?`,
  abr_s: (sig, m, N, k, good) => sig === 1
    ? `Vorne steht eine Zahl zwischen 1 und 10: die ${m}. Damit wieder ${N} herauskommt, müssen wir ${k} Nullen anhängen, also mit 10<sup>${k}</sup> multiplizieren: <b>${good}</b>.`
    : `Vorne steht eine Zahl zwischen 1 und 10: Wir setzen das Komma hinter die erste Ziffer → ${m}. Damit wieder ${N} herauskommt, muss das Komma um ${k} Stellen nach rechts rücken. Das heißt: mit 10<sup>${k}</sup> multiplizieren: <b>${good}</b>.`,
};

// m6.descomp
S.DC = {
  num_q: t => `Welche Zahl ist <b>${t}</b>?`,
  num_s: (terms, vals, n) => `Wir berechnen jeden Summanden: ${terms}. Dann addieren wir: ${vals} = <b>${n}</b>.`,
  exp_q: (n, shown) => `Ergänze die Zerlegung in Zehnerpotenzen: <b>${n} = ${shown}</b>. Welcher Exponent gehört in die Lücke?`,
  pos: { 2: "Hunderterstelle", 3: "Tausenderstelle", 4: "Zehntausenderstelle", 5: "Hunderttausenderstelle", 6: "Millionenstelle" },
  exp_s: (d, pos, v, p10, pw, e) => `Die ${d} steht an der ${pos}. Sie hat den Wert ${v} = ${d} · ${p10}, und ${p10} = ${pw}. In die Lücke gehört die <b>${e}</b>.`,
};

// m6.combinadas und m6.parentesis
S.CB = {
  q: e => `Berechne: <b>${e}</b>`,
  s: (first, lines, v) => `Wir rechnen Zeile für Zeile: zuerst das, was in den runden und eckigen Klammern steht (von innen nach außen), dann die Potenzen, danach · und : und zum Schluss + und −, immer von links nach rechts.<br>${first}${lines.map(l => "<br>= " + l).join("")}<br>= <b>${v}</b>`,
};
S.PA2 = {
  q: (e, t) => `Wo müssen in <b>${e}</b> Klammern stehen, damit ${t} herauskommt?`,
  ninguno: "Nirgends",
  s: (list, good, t, e, v0) => `Wir berechnen jede Möglichkeit (zuerst das, was in der Klammer steht): ${list}. Nur bei <b>${good}</b> kommt ${t} heraus. (Ohne Klammern ist ${e} = ${v0}.)`,
  cosas: [["Heft", "Bleistift"], ["Kugelschreiber", "Radiergummi"], ["Sticker+Tüte", "Kaugummi"], ["Wasser+Flasche", "Brötchen"]],
  compra_q: (n1, o1, p1, n2, o2, p2, B) => `Du kaufst ${qty(n1, o1, "a")} zu je ${p1} € und ${qty(n2, o2, "a")} zu je ${p2} € und bezahlst mit einem ${B}-Euro-Schein. Mit welchem Rechenausdruck berechnest du das Rückgeld?`,
  compra_s: (n1, p1, n2, p2, tot, B, v, wrong, wv, o2) => `Zuerst berechnen wir, was alles zusammen kostet: ${n1} · ${p1} + ${n2} · ${p2} = ${tot} €. Das Rückgeld ist ${B} − ${tot} = ${v} €. Wir müssen alles zusammen abziehen, also mit Klammern: <b>${B} − (${n1} · ${p1} + ${n2} · ${p2})</b>. Ohne Klammern wäre ${wrong} = ${wv}: Der Preis für die ${noun(o2, 2)} würde addiert statt abgezogen.`,
  reparto: [["Sticker", "Freund"], ["Murmel", "Freund"], ["Bonbon", "Cousin|m|Cousins|Cousins"]],
  rep_q: (a, b, c, o) => `Du hast ${qty(a, o[0], "a")}, bekommst noch ${b} geschenkt und verteilst alle gleichmäßig an ${qty(c, o[1], "a")}. Mit welchem Rechenausdruck berechnest du, wie viele jeder bekommt?`,
  rep_s: (a, b, c, s, q, o) => `Zuerst kommen alle zusammen: ${a} + ${b} = ${s}. Dann wird verteilt: ${s} : ${c} = ${q}, also ${qty(q, o[0], "n")} für jeden. Die Addition kommt zuerst, darum steht sie in Klammern: <b>(${a} + ${b}) : ${c}</b>. (Ohne Klammern würden nur die ${b} geschenkten ${noun(o[0], 2)} verteilt.)`,
};

// m6.enteros
const UG = { n: x => `${x} Grad`, v: x => `${x} °C` };
const UP = { n: x => qty(+x, "Stockwerk"), v: x => String(x) === "0" ? "Stockwerk 0 (Erdgeschoss)" : `Stockwerk ${x}` };
S.EN = {
  grados: UG, plantas: UP,
  temp_q: (s, up, c) => `Am frühen Morgen zeigt das Thermometer ${s} °C. Dann ${up ? "steigt" : "sinkt"} die Temperatur um ${c} Grad. Wie hoch ist die Temperatur jetzt (in °C)?`,
  asc_q: (s, up, c) => `Du bist in einem Hochhaus in Stockwerk ${s} und fährst mit dem Aufzug ${qty(c, "Stockwerk", "a")} nach ${up ? "oben" : "unten"}. In welchem Stockwerk bist du jetzt? (Das Erdgeschoss ist die 0, die Untergeschosse sind negative Zahlen.)`,
  cruza_up: (s, ds, c, r, U) => `Von ${s} bis 0 ${vb(ds, "ist", "sind")} es ${U.n(ds)} nach oben. Dann geht es noch ${c} − ${ds} = ${r} weiter nach oben: <b>${U.v(r)}</b>.`,
  noCruza_up: (s, c, r, U) => r === "0" ? `Von ${s} geht es ${U.n(c)} nach oben, genau bis zur 0: <b>${U.v(r)}</b>.` : `Von ${s} geht es ${U.n(c)} nach oben. Die 0 erreichen wir noch nicht, es ${vb(r.slice(1), "fehlt", "fehlen")} ${U.n(r.slice(1))}: <b>${U.v(r)}</b>.`,
  cruza_down: (s, c, rest, r, U) => `Von ${s} bis 0 ${vb(s, "ist", "sind")} es ${U.n(s)} nach unten. Dann geht es noch ${c} − ${s} = ${rest} weiter nach unten: <b>${U.v(r)}</b>.`,
  noCruza_down: (s, c, r, U) => r === 0 ? `Von ${s} geht es ${U.n(c)} nach unten, genau bis zur 0: <b>${U.v(r)}</b>.` : `${s} − ${c} = ${r}. Wir kommen nicht unter die 0: <b>${U.v(r)}</b>.`,
  bajo_cero: (s, c, as, ar, r, U) => `Wir sind schon unter der 0, bei ${s}. Geht es noch ${U.n(c)} weiter nach unten, sind wir ${as} + ${c} = ${ar} unter der 0: <b>${U.v(r)}</b>.`,
  sitios: ["in einem Bergdorf", "in einer Stadt im Norden", "auf dem Schulhof", "an einer Berghütte"],
  dif_q: (sitio, M, m) => `Gestern war die höchste Temperatur ${sitio} ${M} °C und die niedrigste ${m} °C. Wie viel Grad beträgt der Unterschied?`,
  dif_s: (m, am2, M, r) => `Von ${m} bis 0 ${vb(am2, "ist", "sind")} es ${am2} Grad und von 0 bis ${M} noch einmal ${M} Grad: ${am2} + ${M} = ${r}, also <b>${r} Grad</b>.`,
  dif2_s: (m, M, am2, aM, r) => `Beide Temperaturen liegen unter null. Von ${m} bis ${M} sind es ${am2} − ${aM} = ${r}, also <b>${r} Grad</b>.`,
  gasto_q: (a, g) => `Du hast ${a} € und kaufst etwas, das ${g} € kostet (den Rest leiht dir deine Schwester). Welche ganze Zahl gibt jetzt an, wie viel Geld du hast? (Schulden sind negativ.)`,
  gasto_s: (a, g, d, r) => `Mit deinen ${a} € kommst du bis zur 0. Es fehlen ${g} − ${a} = ${d} €, und die schuldest du deiner Schwester: ${a} − ${g} = <b>${r}</b> (${d} € Schulden).`,
  deuda_q: (d, g) => `Du schuldest einem Freund ${d} € und bekommst ${g} € Taschengeld. Du gibst ihm so viel zurück, wie du kannst. Welche ganze Zahl gibt danach an, wie viel Geld du hast? (Wenn du noch Schulden hast, ist sie negativ.)`,
  deuda_s: (d, g, r) => `Mit ${d} € bezahlst du die Schulden und kommst bis zur 0. Es bleiben ${g} − ${d} = ${r}, also <b>${r} €</b>.`,
  deuda2_s: (d, g, rest, r) => `Mit den ${g} € bezahlst du einen Teil der Schulden, aber du schuldest noch ${d} − ${g} = ${rest} €: <b>${r}</b>.`,
  sub_q: (d, u) => `Ein U-Boot ist in ${d} m Tiefe und steigt um ${u} m nach oben. Bei welcher Zahl ist es jetzt, wenn der Meeresspiegel die 0 ist? (Schreibe die ganze Zahl.)`,
  sub_s: (d, u, rest, r) => `Es ist immer noch unter Wasser: ${d} − ${u} = ${rest}, also in ${rest} m Tiefe. Das ist die Zahl <b>${r}</b>.`,
  buzo_q: (d, b) => `Eine Taucherin ist in ${d} m Tiefe und taucht noch ${b} m tiefer. Bei welcher Zahl ist sie jetzt, wenn der Meeresspiegel die 0 ist?`,
  buzo_s: (d, b, t, r) => `Sie war schon unter dem Meeresspiegel und taucht noch tiefer: ${d} + ${b} = ${t}, also in ${t} m Tiefe. Das ist die Zahl <b>${r}</b>.`,
};

// m6.opuesto und m6.entcomp
S.OP = {
  abs_q: n => `Berechne den Betrag: <b>|${n}|</b>`,
  abs_s: (n, a) => `Der Betrag ist der Abstand zur 0, ohne Vorzeichen: Von ${n} bis 0 ${vb(a, "ist", "sind")} es ${qty(a, "Schritt")}, also ist |${n}| = <b>${a}</b>.`,
  op_q: n => `Wie heißt die Gegenzahl von <b>${n}</b>?`,
  op_s: (n, o, a) => `Die Gegenzahl hat denselben Betrag (${a}) und das andere Vorzeichen: Die Gegenzahl von ${n} ist <b>${o}</b>. Zusammen ergeben sie 0: Fährst du ${qty(a, "Stockwerk", "a")} nach oben und danach ${a} nach unten, bist du wieder dort, wo du losgefahren bist.`,
  mas_q: (a, b) => `Welche dieser beiden Zahlen hat den größeren Betrag?`,
  mas_s: (a, aa, b, ab, w) => `|${a}| = ${aa} und |${b}| = ${ab}. Weiter von der 0 entfernt ist <b>${w}</b>.`,
};
S.EC = {
  q: (a, b) => `Welches Zeichen gehört in die Lücke? <b>${a} ☐ ${b}</b>`,
  s: (big, res, both) => `Auf der Zahlengeraden liegt ${big} weiter rechts und ist deshalb größer: <b>${res}</b>.${both ? " Von zwei negativen Zahlen ist die größer, die näher bei der 0 liegt." : ""}`,
  ext_q: (menor, list) => `Welche dieser Zahlen ist die ${menor ? "kleinste" : "größte"}? <b>${semi(list)}</b>`,
  ext_s: (ord, menor, v) => `Auf der Zahlengeraden von links nach rechts: ${ord}. ${menor ? "Am kleinsten ist die Zahl ganz links" : "Am größten ist die Zahl ganz rechts"}: <b>${v}</b>.`,
};

// m6.barras (Streifenbild)
const zusammen = (p1, p2, tot, o) => `${p1} und ${p2} haben zusammen ${am(tot, o)}`;
const fragt = (who, o) => o === "€" ? `Wie viel Euro hat ${who}?` : `Wie viele ${noun(o, 2)} hat ${who}?`;
S.BA = {
  nombres: ["Leo", "Marta", "Isabel", "Hugo", "Sarah", "Paul", "Nora", "Bruno", "Lucia", "Matteo"],
  cosas: [["Sticker"], ["Murmel"], ["€"], ["Aufkleber"], ["Buch"]],
  veces: { 2: "doppelt so viel", 3: "dreimal so viel", 4: "viermal so viel", 5: "fünfmal so viel" },
  veces_q: (p1, p2, tot, [o], vez, who) => `${zusammen(p1, p2, tot, o)}. ${p2} hat ${vez}${o === "€" ? "" : "e"} wie ${p1}. ${fragt(who, o)}`,
  veces_s: (p1, p2, k, tot, x, kx, [o]) => `Wir zeichnen ein Streifenbild: ${p1} bekommt 1 Streifen, ${p2} bekommt ${k} gleich lange Streifen. Zusammen sind es ${k + 1} Streifen = ${tot} → 1 Streifen = ${tot} : ${k + 1} = ${x}. ${p1} hat also <b>${am(x, o)}</b> und ${p2} hat ${k} · ${x} = <b>${am(kx, o)}</b>.`,
  mas_q: (p1, p2, tot, [o], d, who) => `${zusammen(p1, p2, tot, o)}. ${p1} hat ${am(d, o)} mehr als ${p2}. ${fragt(who, o)}`,
  mas_s: (p1, p2, tot, d, x, xd, [o]) => `Wir zeichnen zwei gleich lange Streifen und hängen an den von ${p1} noch ein Stück für ${d} an. Ohne dieses Stück bleiben ${tot} − ${d} = ${tot - d} für zwei gleiche Streifen: ${tot - d} : 2 = ${x}. ${p2} hat also <b>${am(x, o)}</b> und ${p1} hat ${x} + ${d} = <b>${am(xd, o)}</b>.`,
  dif_q: (p1, p2, [o], vez, dif) => `${p2} hat ${vez}${o === "€" ? " Geld" : `e ${noun(o, 2)}`} wie ${p1}. Das sind ${am(dif, o)} mehr. ${fragt(p1, o)}`,
  dif_s: (p1, p2, k, dif, x, kx, [o]) => k === 2 ? `Der Streifen von ${p2} besteht aus 2 Streifen wie dem von ${p1}. Der Unterschied ist genau 1 Streifen, also steht der Streifen von ${p1} für ${dif}. ${p1} hat <b>${am(x, o)}</b> (und ${p2} hat 2 · ${x} = ${kx}).` : `Der Streifen von ${p2} besteht aus ${k} Streifen wie dem von ${p1}. Der Unterschied beträgt ${k} − 1 = ${k - 1} Streifen, und das sind ${dif} → 1 Streifen = ${dif} : ${k - 1} = <b>${am(x, o)}</b>. (${p2} hat ${k} · ${x} = ${kx}.)`,
};

// m6.grandes
S.GR = {
  words: (L, n) => L.words(n),
  sinMill: () => null,
  cl: ["Milliarden", "Millionen", "Tausender", "Einer"],
  frag: (L, x, i) => L.words(x * [1e9, 1e6, 1e3, 1][i]),
  escr_q: w => `Schreibe mit Ziffern: <b>${w}</b>.`,
  escr_s: (parts, n) => parts.map(([c, w, d]) => w ? `${c}: „${w}“ → ${d}` : `${c}: werden nicht genannt → ${d}`).join("<br>") + `<br>Zahl: <b>${n}</b>. (Jede Dreiergruppe außer der ersten hat genau drei Ziffern.)`,
  val_q: (n, d) => `Welchen Wert hat die Ziffer ${d} in der Zahl <b>${n}</b>?`,
  val_s: (cl, d, pos, v) => `Wir teilen von rechts in Dreiergruppen ein: ${cl}. Die ${d} steht an der ${pos}: Sie hat den Wert <b>${v}</b>.`,
  pos: ["Einerstelle", "Zehnerstelle", "Hunderterstelle", "Tausenderstelle", "Zehntausenderstelle", "Hunderttausenderstelle", "Millionenstelle", "Zehnmillionenstelle", "Hundertmillionenstelle", "Milliardenstelle"],
  lugar: { 6: "Millionen", 7: "Zehnmillionen", 8: "Hundertmillionen", 9: "Milliarden" },
  red_q: (n, l) => `Runde <b>${n}</b> auf ${l}.`,
  red_s: (l, pn, nd, up, pos, td, r) => `Zum Runden auf ${l} schauen wir auf die Ziffer direkt rechts daneben, an der ${pn}: Es ist die ${nd}, ${up ? "also 5 oder größer" : "also kleiner als 5"}. Die Ziffer an der ${pos} ${up ? `wird um eins größer (aus ${td} wird ${td + 1})` : `bleibt gleich (${td})`}, und alle Ziffern rechts davon werden zu Nullen: <b>${r}</b>.`,
  leer_q: n => `Wie liest man die Zahl <b>${n}</b>?`,
  leer_s: (cl, w) => `Wir teilen von rechts in Dreiergruppen ein: ${cl}. Dann lesen wir jede Gruppe und hängen ihren Namen an: „Milliarden“, „Millionen“ oder „tausend“, nach den Einern nichts. Eine Gruppe 000 lesen wir gar nicht. Man liest: <b>${w}</b>.`,
};

// m6.distancia
S.DS = {
  dist_q: (a, b) => `Wie viele Einheiten liegen auf der Zahlengeraden zwischen <b>${a}</b> und <b>${b}</b>?`,
  dist_s: (a, da, b, d) => `${a} und ${b} liegen auf verschiedenen Seiten der 0, darum addieren wir ihre Abstände zur 0: Von ${a} bis 0 ${vb(da, "ist", "sind")} es ${da} und von 0 bis ${b} noch ${b}. ${da} + ${b} = ${d}, also <b>${qty(d, "Einheit")}</b>.`,
  distN_s: (a, b, da, db, d) => `${a} und ${b} liegen beide links von der 0, mit den Abständen ${da} und ${db}. Wir subtrahieren: ${da} − ${db} = ${d}, also <b>${qty(d, "Einheit")}</b>.`,
  distP_s: (a, b, d) => `${a} und ${b} liegen beide rechts von der 0. Wir subtrahieren: ${b} − ${a} = ${d}, also <b>${qty(d, "Einheit")}</b>.`,
  rana_q: (s, c, right) => `Ein Frosch sitzt auf der ${s} und macht ${qty(c, "Sprung", "a")} nach ${right ? "rechts" : "links"}. Jeder Sprung ist eine Einheit lang. Auf welcher Zahl landet er?`,
  der: "rechts", izq: "links", sale: "Start",
  cruza: (s, z, c, r, dir) => `Von ${s} bis 0 ${vb(z, "ist", "sind")} es ${qty(z, "Sprung")} nach ${dir}. ${vb(c - z, "Es bleibt", "Es bleiben")} noch ${c} − ${z} = ${c - z}: Er landet auf der <b>${r}</b>.`,
  acerca: (s, c, dir, ds, dr, r) => dr === 0 ? `Von ${s} aus kommt er mit ${qty(c, "Sprung", "d")} nach ${dir} genau auf die <b>0</b>.` : `Mit ${qty(c, "Sprung", "d")} nach ${dir} kommt er von ${s} aus näher an die 0 heran, erreicht sie aber nicht. Sein Abstand zur 0 ist dann ${ds} − ${c} = ${dr}: Er landet auf der <b>${r}</b>.`,
  sigue: (s, c, dir, ds, d, r) => `Mit ${qty(c, "Sprung", "d")} nach ${dir} entfernt er sich von ${s} aus weiter von der 0. Sein Abstand zur 0 ist dann ${ds} + ${c} = ${d}: Er landet auf der <b>${r}</b>.`,
};

// m6.criterio
const end = n => String(n).slice(-1);
S.CR = {
  multi_q: n => `Durch welche dieser Zahlen ist <b>${n}</b> teilbar? (Kreuze alle an, die passen.)`,
  q: (n, d) => `Ist <b>${n}</b> durch ${d} teilbar?`,
  sino: ["Ja", "Nein"],
  s: {
    2: (n, ok) => `Durch 2: Die letzte Ziffer ist ${end(n)}, ${ok ? "also gerade" : "also ungerade"} → ${ja(ok)}.`,
    3: (n, ok, st, s) => `Durch 3: Die Quersumme ist ${st} = ${s}, ${ok ? "ein" : "kein"} Vielfaches von 3 → ${ja(ok)}.`,
    5: (n, ok) => `Durch 5: Die letzte Ziffer ist ${end(n)} → ${ja(ok)} (sie muss 0 oder 5 sein).`,
    9: (n, ok, st, s) => `Durch 9: Die Quersumme ist ${st} = ${s}, ${ok ? "ein" : "kein"} Vielfaches von 9 → ${ja(ok)}.`,
    10: (n, ok) => `Durch 10: Die letzte Ziffer ist ${end(n)} → ${ja(ok)} (sie muss 0 sein).`,
  },
  hueco_q: (x, d) => `Welche Ziffern passen in die Lücke, damit <b>${x.replace("_", "□")}</b> durch ${d} teilbar ist? (Schreibe alle auf und trenne sie mit Semikolon.)`,
  hueco39_s: (st, s0, d, ans) => `Wir addieren die Ziffern, die schon da sind: ${st} = ${s0}. Mit der Ziffer in der Lücke muss die Quersumme ein Vielfaches von ${d} sein. Es ${/,/.test(ans) ? "passen" : "passt nur"} <b>${semi(ans)}</b>.`,
  hueco_s: { 2: "Eine Zahl ist durch 2 teilbar, wenn ihre letzte Ziffer gerade ist: <b>0; 2; 4; 6; 8</b>.", 5: "Eine Zahl ist durch 5 teilbar, wenn ihre letzte Ziffer 0 oder 5 ist: <b>0; 5</b>.", 10: "Eine Zahl ist durch 10 teilbar, wenn ihre letzte Ziffer 0 ist: <b>0</b>." },
};

// m6.primo
S.PR = {
  q: n => `Ist <b>${n}</b> eine Primzahl oder eine zusammengesetzte Zahl?`,
  opts: ["Primzahl", "Zusammengesetzte Zahl"],
  paso: (p, n, ok, last, s, q, r) => p === 2 ? `Durch 2? Die letzte Ziffer von ${n} ist ${last}, ${ok ? "also gerade → ja" : "also ungerade → nein"}.`
    : p === 3 ? `Durch 3? Die Quersumme ist ${s}, ${ok ? "ein" : "kein"} Vielfaches von 3 → ${ok ? "ja" : "nein"}.`
    : p === 5 ? `Durch 5? Die letzte Ziffer ist ${ok ? `${last} → ja` : "weder 0 noch 5 → nein"}.`
    : `Durch ${p}? ${n} : ${p} = ${q}${ok ? ", die Division geht auf → ja" : ` Rest ${r} → nein`}.`,
  primo: (p, pp, n) => `Die nächste Primzahl ist ${p}, und ${p} · ${p} = ${pp} ist schon größer als ${n}: Wir müssen nicht weiter probieren. ${n} ist eine <b>Primzahl</b>.`,
  comp: (n, p, q) => `${n} = ${p} · ${q}: Die Zahl hat mehr als zwei Teiler, sie ist also <b>zusammengesetzt</b>.`,
};

// m6.factoriza und m6.defact
S.FA = {
  q: n => `Zerlege <b>${n}</b> in Primfaktoren. (Schreibe zwischen die Faktoren · oder * und die Potenzen mit ^, zum Beispiel 2^3 · 5.)`,
  ch_q: n => `Welche Zerlegung von <b>${n}</b> in Primfaktoren ist richtig?`,
  hint: "Schreibe die Primfaktoren mit Potenzen. Beispiel: 2^3 · 5",
  col: st => `Wir zerlegen mit dem Strich und teilen immer durch die kleinste Primzahl, die möglich ist:<br>${st}`,
  paso: (m, p, isP, last, s, q) => `${isP ? `${m} ist eine Primzahl` : p === 2 ? `${m} ist gerade` : p === 3 ? `Die Quersumme von ${m} ist ${s}, ein Vielfaches von 3` : p === 5 ? `Die letzte Ziffer von ${m} ist ${last}` : p === 7 ? `${m} ist nicht durch 2, 3 oder 5 teilbar, wir probieren 7` : p === 11 ? `${m} ist nicht durch 2, 3, 5 oder 7 teilbar, wir probieren 11` : `${m} ist nicht durch 2, 3, 5, 7 oder 11 teilbar, wir probieren 13`} → ${m} : ${p} = ${q}`,
  fin: (n, list, good, grouped) => grouped ? `${n} = ${list} = <b>${good}</b>` : `${n} = <b>${list}</b>`,
  ch_no: (alt, x) => `(${alt} ist nicht richtig, denn ${x} ist keine Primzahl.)`,
  def_q: f => `Welche Zahl ist <b>${f}</b>?`,
  def_s: (pw, vals, n) => `${pw ? `Zuerst die Potenzen: ${pw}. Dann multiplizieren wir` : "Wir multiplizieren"}: ${vals} = <b>${n}</b>.`,
};

// m6.mcd, m6.mcdprob, m6.mcm, m6.mcmprob, m6.mcxtipo
S.MD = {
  q: (a, b) => `Berechne den größten gemeinsamen Teiler: <b>ggT(${a}; ${b})</b>.`,
  lista_s: (a, da, b, db, c, g) => `Teiler von ${a}: ${semi(da)}. Teiler von ${b}: ${semi(db)}. Gemeinsame Teiler: ${semi(c)}. Der größte: ggT(${a}; ${b}) = <b>${g}</b>.`,
  fac_s: (a, fa, b, fb, ch, g) => g === 1 ? `${a} = ${fa} und ${b} = ${fb}. Es gibt keinen gemeinsamen Primfaktor: ggT(${a}; ${b}) = <b>1</b> (die Zahlen sind teilerfremd).` : `${a} = ${fa} und ${b} = ${fb}. Wir nehmen die gemeinsamen Primfaktoren mit dem kleinsten Exponenten: ggT(${a}; ${b}) = ${ch ? ch + " = " : ""}<b>${g}</b>.`,
  mq: (a, b) => `Berechne das kleinste gemeinsame Vielfache: <b>kgV(${a}; ${b})</b>.`,
  mlista_s: (b, list, m, a, k) => `Vielfache von ${b}: ${semi(list)}. Das erste, das auch ein Vielfaches von ${a} ist, ist ${m} (${m} : ${a} = ${k}): kgV(${a}; ${b}) = <b>${m}</b>.`,
  mfac_s: (a, fa, b, fb, al, m) => `${a} = ${fa} und ${b} = ${fb}. Wir nehmen alle Primfaktoren, die gemeinsamen und die anderen, mit dem größten Exponenten: kgV(${a}; ${b}) = ${al === m ? "" : al + " = "}<b>${m}</b>.`,
  por: {
    grupos: (cosa, a, b) => `Die Anzahl der ${cosa} muss ein Teiler von ${a} und von ${b} sein (damit nichts übrig bleibt), und zwar der größte: Wir suchen den ggT.`,
    trozos: (cosa, a, b) => `Die ${cosa} muss ein Teiler von ${a} und von ${b} sein (damit nichts übrig bleibt), und zwar der größte: Wir suchen den ggT.`,
  },
  prob: [
    { tipo: "trozos", cosa: "Länge der Stücke", q: (a, b) => `Wir haben zwei Bänder, eins ist ${a} cm und eins ${b} cm lang. Wir wollen beide in gleich lange Stücke schneiden. Die Stücke sollen möglichst lang sein, und es soll nichts übrig bleiben. Wie lang wird jedes Stück (in cm)?`, s: g => `Jedes Stück wird <b>${g} cm</b> lang.` },
    { tipo: "trozos", cosa: "Seitenlänge der Fliesen", q: (a, b) => `Ein rechteckiger Fußboden ist ${b} dm lang und ${a} dm breit. Er soll mit gleichen quadratischen Fliesen ausgelegt werden. Die Fliesen sollen möglichst groß sein, und keine soll zerschnitten werden. Wie lang ist die Seite einer Fliese (in dm)?`, s: g => `Die Seite einer Fliese ist <b>${g} dm</b> lang.` },
    { tipo: "grupos", cosa: "Tüten", q: (a, b) => `Aus ${a} Erdbeerbonbons und ${b} Zitronenbonbons sollen lauter gleiche Tüten gepackt werden. Es sollen möglichst viele Tüten sein, und kein Bonbon soll übrig bleiben. Wie viele Tüten kann man packen?`, s: g => `Man kann <b>${qty(g, "Tüte")}</b> packen.`, per: true, per_q: "Wie viele Erdbeerbonbons kommen in jede Tüte?", per_s: (g, a, x) => `Es sind ${qty(g, "Tüte")}. In jede kommen ${a} : ${g} = ${x}, also <b>${qty(x, "Erdbeer+Bonbon")}</b>.` },
    { tipo: "grupos", cosa: "Päckchen", q: (a, b) => `In einem Schreibwarenladen gibt es noch ${qty(a, "Bleistift")} und ${qty(b, "Radiergummi")}. Daraus sollen lauter gleiche Päckchen gepackt werden. Es sollen möglichst viele Päckchen sein, und nichts soll übrig bleiben. Wie viele Päckchen kann man packen?`, s: g => `Man kann <b>${qty(g, "Päckchen")}</b> packen.`, per: true, per_q: "Wie viele Bleistifte kommen in jedes Päckchen?", per_s: (g, a, x) => `Es sind ${qty(g, "Päckchen")}. In jedes kommen ${a} : ${g} = ${x}, also <b>${qty(x, "Bleistift")}</b>.` },
    { tipo: "grupos", cosa: "Teams", q: (a, b) => `Ins Ferienlager fahren ${qty(a, "Mädchen")} und ${qty(b, "Junge")}. Daraus sollen lauter gleiche Teams gebildet werden (in jedem gleich viele Mädchen und gleich viele Jungen). Es sollen möglichst viele Teams sein. Wie viele Teams kann man bilden?`, s: g => `Man kann <b>${qty(g, "Team")}</b> bilden.`, per: true, per_q: "Wie viele Mädchen sind in jedem Team?", per_s: (g, a, x) => `Es sind ${qty(g, "Team")}. In jedem sind ${a} : ${g} = ${x}, also <b>${qty(x, "Mädchen")}</b>.` },
  ],
  coinc: "Hier wiederholt sich etwas, und wir suchen, wann es wieder zusammentrifft. Das ist beim ersten gemeinsamen Vielfachen, also beim kgV.",
  mprob: [
    { q: (a, b) => `An einem Busbahnhof fahren zwei Linien ab: Linie A alle ${a} Minuten und Linie B alle ${b} Minuten. Gerade sind beide Busse gleichzeitig abgefahren. Nach wie vielen Minuten fahren sie zum nächsten Mal gleichzeitig ab?`, s: m => `Sie fahren nach <b>${m} Minuten</b> wieder gleichzeitig ab.` },
    { q: (a, b) => `Ein Leuchtturm blinkt alle ${a} Sekunden, ein anderer alle ${b} Sekunden. Gerade haben beide gleichzeitig geblinkt. Nach wie vielen Sekunden blinken sie zum nächsten Mal gleichzeitig?`, s: m => `Sie blinken nach <b>${m} Sekunden</b> wieder gleichzeitig.` },
    { q: (a, b) => `Anna geht alle ${a} Tage ins Schwimmbad und Malte alle ${b} Tage. Heute haben sie sich dort getroffen. In wie vielen Tagen treffen sie sich dort wieder?`, s: m => `Sie treffen sich in <b>${m} Tagen</b> wieder.` },
    { q: (a, b) => `Im Schulgarten werden die Tomaten alle ${a} Tage und der Salat alle ${b} Tage gegossen. Heute wurde beides gegossen. In wie vielen Tagen wird zum nächsten Mal beides am selben Tag gegossen?`, s: m => `In <b>${m} Tagen</b> wird wieder beides am selben Tag gegossen.` },
  ],
  // Aufgabentext ohne die letzte Frage (m6.mcdprob stellt dann eine andere)
  sinPreg: q => q.replace(/[^.!?]*\?$/, " "),
  x_q: q => `Was musst du berechnen, um diese Aufgabe zu lösen?<br><i>${q}</i>`,
  x_opts: ["Den größten gemeinsamen Teiler (ggT)", "Das kleinste gemeinsame Vielfache (kgV)"],
  x_s: {
    grupos: "Man teilt in <b>möglichst viele gleiche Gruppen</b> auf, und nichts bleibt übrig: Das ist eine Aufgabe zum <b>ggT</b>.",
    trozos: "Man teilt in <b>gleiche, möglichst große Stücke</b> auf, und nichts bleibt übrig: Das ist eine Aufgabe zum <b>ggT</b>.",
    coinc: "Man will wissen, <b>wann</b> Dinge, die sich wiederholen, <b>wieder zusammentreffen</b>: Das ist eine Aufgabe zum <b>kgV</b>.",
  },
};

// m6.esequiv und m6.frfr
S.EQ = {
  q: (f1, f2) => `Sind ${f1} und ${f2} gleichwertig?`,
  sino: ["Ja", "Nein"],
  s: (a, e, b, c, ae, bc, yes) => `Wir multiplizieren über Kreuz: den Zähler des ersten Bruchs mit dem Nenner des zweiten, ${a} · ${e} = ${ae}, und den Nenner des ersten mit dem Zähler des zweiten, ${b} · ${c} = ${bc}. ${yes ? "Die Produkte sind gleich: <b>Ja</b>, die Brüche sind gleichwertig." : "Die Produkte sind verschieden: <b>Nein</b>, die Brüche sind nicht gleichwertig."}`,
};
S.FF = {
  entero: true,   // auch der erste Teil ist eine ganze Zahl (keine halben Kinder)
  q: (f1, f2) => `Berechne ${f1} von ${f2}. (Kürze das Ergebnis vollständig.)`,
  prod: (f1, f2, fp, raw) => `„Von“ bedeutet „mal“: ${f1} von ${f2} = ${f1} · ${f2} = ${fp} = ${raw}`,
  simp: (g, f) => `. Wir kürzen mit ${g}: <b>${f}</b>.`,
  irr: ". Dieser Bruch ist schon vollständig gekürzt.",
  cant: (fr, tot, r1, each, r0, x, u) => `Und ${fr} von ${tot} = ${tot} : ${r1} · ${r0} = ${each} · ${r0} = <b>${am(x, u)}</b>.`,
  ctx: [
    { q: (cd, ab) => `In einer Klasse ${fv(cd, "isst", "essen")} ${cd} der Kinder in der Mensa. Davon ${fv(ab, "nimmt", "nehmen")} ${ab} Obst zum Nachtisch.`, f: "Welcher Bruchteil der ganzen Klasse nimmt Obst?",
      n: (t, cd, ab) => `${t > 32 ? "An einer Schule" : "In einer Klasse"} mit ${qty(t, "Kind", "d")} ${fv(cd, "isst", "essen")} ${cd} in der Mensa. Davon ${fv(ab, "nimmt", "nehmen")} ${ab} Obst zum Nachtisch. Wie viele Kinder nehmen Obst?`, u: "Kind" },
    { q: (cd, ab) => `Nach einem Fest ${fv(cd, "ist", "sind")} noch ${cd} einer Torte übrig. Am nächsten Tag isst du ${ab} von diesem Rest.`, f: "Welchen Bruchteil der ganzen Torte hast du gegessen?",
      n: (t, cd, ab) => t > 24 ? `Für ein Schulfest wurde Kuchen in ${t} gleich große Stücke geschnitten. Nach dem Fest ${fv(cd, "ist", "sind")} noch ${cd} davon übrig, und am nächsten Tag ${fv(ab, "wird", "werden")} ${ab} von diesem Rest gegessen. Wie viele Stücke sind das?` : `Eine Torte ist in ${t} gleich große Stücke geschnitten. Nach einem Fest ${fv(cd, "ist", "sind")} noch ${cd} der Torte übrig, und am nächsten Tag isst du ${ab} von diesem Rest. Wie viele Stücke hast du gegessen?`, u: "Stück" },
    { q: (cd, ab) => `In einem Garten wachsen auf ${cd} der Fläche Tomaten, und auf ${ab} der Tomatenfläche wachsen Kirschtomaten.`, f: "Auf welchem Bruchteil des Gartens wachsen Kirschtomaten?",
      n: (t, cd, ab) => `Ein Garten ist ${t} m² groß. Auf ${cd} der Fläche wachsen Tomaten, und auf ${ab} der Tomatenfläche wachsen Kirschtomaten. Auf wie viel m² wachsen Kirschtomaten?`, u: "m²" },
  ],
};

// m6.frcomp
S.FC = {
  q: (a, b) => `Welches Zeichen gehört in die Lücke? <b>${a} ☐ ${b}</b>`,
  den: res => `Beide Brüche haben denselben Nenner (gleich große Stücke): Größer ist der Bruch mit dem größeren Zähler. <b>${res}</b>`,
  num: res => `Beide Brüche haben denselben Zähler: Größer ist der Bruch mit dem kleineren Nenner, denn seine Stücke sind größer. <b>${res}</b>`,
  mitad: (f, h, n, menos) => `Bei ${f} ist die Hälfte des Nenners ${h}, und der Zähler ${n} ist ${menos ? "kleiner" : "größer"}. Also ist ${f} ${menos ? "kleiner" : "größer"} als 1/2.`,
  mitad_fin: res => `Mit dem Trick mit der Hälfte sehen wir es, ohne zu rechnen: <b>${res}</b>`,
  mcm: (b, d, m, f1, e1, k1, f2, e2, k2, n1, n2, res) => `Wir suchen einen gemeinsamen Nenner: kgV(${b}; ${d}) = ${m}. ${k1 === 1 ? `${f1} hat schon den Nenner ${m}` : `${f1} = ${e1} (mit ${k1} erweitert)`}, und ${k2 === 1 ? `${f2} hat ihn schon` : `${f2} = ${e2} (mit ${k2} erweitert)`}. Dann vergleichen wir die Zähler ${n1} und ${n2}: <b>${res}</b>`,
};

// m6.frprob
const teil = (t, b, a) => `${t} : ${b}${a > 1 ? ` · ${a}` : ""}`;
S.FP = {
  nom: (a, b) => DE.frac(a, b),
  c1: [
    { q: (t, f1, f2) => `Eine Tafel Schokolade hat ${t} Stücke. Anna isst ${f1} der Tafel und Leo ${f2} der Tafel.`, u: "Stück", nq: "Wie viele Stücke bleiben übrig?", fq: "Welcher Bruchteil der Tafel bleibt übrig?" },
    { q: (t, f1, f2) => `Du bekommst ${t} € Taschengeld. Davon gibst du ${f1} für ein Buch und ${f2} fürs Kino aus.`, u: "€", nq: "Wie viel Euro bleiben übrig?", fq: "Welcher Bruchteil des Taschengelds bleibt übrig?" },
    { q: (t, f1, f2) => `Ein Wanderweg ist ${t} km lang. Am ersten Tag gehst du ${f1} des Weges und am zweiten Tag ${f2} des Weges.`, u: "km", nq: "Wie viele Kilometer fehlen dir noch?", fq: "Welcher Bruchteil des Weges fehlt dir noch?" },
    { q: (t, f1, f2) => `In ein Album passen ${qty(t, "Sticker")}. Davon klebst du ${f1} im Januar und ${f2} im Februar ein.`, u: "Sticker", nq: "Wie viele Sticker fehlen dir noch, bis es voll ist?", fq: "Welcher Bruchteil des Albums fehlt dir noch?" },
  ],
  t1_s: (f1, t, b, a, x, f2, d, c, y, q, u) => `Beide Brüche beziehen sich auf dasselbe Ganze. ${f1} von ${t} = ${teil(t, b, a)} = ${am(x, u)}. ${f2} von ${t} = ${teil(t, d, c)} = ${am(y, u)}. Es ${String(q) === "1" ? "bleibt" : "bleiben"} ${t} − ${x} − ${y} = <b>${am(q, u)}</b>.`,
  t1_f: (q, t, f, fs, irr) => `Als Bruchteil sind das ${q} von ${t}: ${irr ? `<b>${f}</b>` : `${f} = <b>${fs}</b> (gekürzt)`}.`,
  c2: [
    { q: (t, f1, f2) => `Du hast ${t} €. Für einen Comic gibst du ${f1} davon aus und für einen Ball ${f2} vom Rest. Wie viel Euro bleiben dir?`, u: "€", max: 120 },
    { q: (t, f1, f2) => `In einem Tank sind ${t} Liter Wasser. Zuerst verbraucht man ${f1} des Wassers und danach ${f2} vom Rest. Wie viel Liter bleiben übrig?`, u: "L", max: 900 },
    { q: (t, f1, f2) => `Ein Buch hat ${qty(t, "Seite")}. Am Montag liest du ${f1} des Buches und am Dienstag ${f2} vom Rest. Wie viele Seiten hast du noch vor dir?`, u: "Seite", max: 360 },
  ],
  t2_s: (f1, t, b, a, x, r, f2, d, c, y, q, u) => `Zuerst ${f1} des Ganzen: ${teil(t, b, a)} = ${am(x, u)}. Es ${String(r) === "1" ? "bleibt" : "bleiben"} ${t} − ${x} = ${am(r, u)}. Dann ${f2} <b>vom Rest</b> (nicht vom Ganzen): ${teil(r, d, c)} = ${am(y, u)}. Es ${String(q) === "1" ? "bleibt" : "bleiben"} ${r} − ${y} = <b>${am(q, u)}</b>.`,
  c3: [
    { q: (f, p) => `Bei einer Radtour bist du schon ${f} der Strecke gefahren, das sind ${p} km. Wie viele Kilometer lang ist die ganze Strecke?`, u: "km", max: 12 },
    { q: (f, p) => `Du hast schon ${qty(p, "Sticker")} eingeklebt, das ${fv(f, "ist", "sind")} ${f} des Albums. Wie viele Sticker passen in das ganze Album?`, u: "Sticker", max: 15 },
    { q: (f, p) => `Du hast ${f} deines Taschengelds ausgegeben, und ${p} € sind noch übrig. Wie viel Euro Taschengeld hattest du am Anfang?`, u: "€", max: 8, queda: true },
    { q: (f, p) => `Du hast schon ${f} eines Buches gelesen, und ${qty(p, "Seite")} fehlen dir noch. Wie viele Seiten hat das Buch?`, u: "Seite", max: 30, queda: true },
  ],
  t3_queda: (f, fq) => `Bekannt ist der Teil, der übrig ist: 1 − ${f} = ${fq} des Ganzen. `,
  t3_s: (k, b, p, u, t, un, f, nk, n1, nb) => `${cap(nk)} = ${am(p, un)} → ${n1} = ${p} : ${k} = ${am(u, un)} (wir teilen durch den Zähler) → ${nb} = ${b} · ${u} = <b>${am(t, un)}</b> (wir multiplizieren mit dem Nenner). Probe: ${f} von ${t} = ${t} : ${b} · ${k} = ${p} ✔`,
};

// m6.decdiv
S.DD = {
  q: (D, n) => `Berechne <b>${D} : ${n}</b>.`,
  vasos_q: (d, D) => `Wie viele Becher mit je ${d} Litern kann man mit ${D} ${D === "1" ? "Liter" : "Litern"} Saft füllen?`,
  caso: ["Die Division geht nicht auf: Wir setzen im Ergebnis ein Komma und hängen an den Rest immer wieder eine 0 an.", "Der Dividend hat ein Komma: Wir setzen im Ergebnis das Komma, sobald wir die erste Nachkommastelle herunterholen.", "Der Divisor hat ein Komma: Wir multiplizieren beide Zahlen mit 10 oder 100, bis der Divisor kein Komma mehr hat."],
  mult: (kd, p, D, Dp, d, n) => `Der Divisor hat ${qty(kd, "Nachkommastelle", "a")}. Wir multiplizieren beide Zahlen mit ${p}: ${D} · ${p} = ${Dp} und ${d} · ${p} = ${n}. Jetzt berechnen wir ${Dp} : ${n}:`,
  ds_ent: (ip, n, q, r) => `${ip} : ${n} = ${q} Rest ${r}.`,
  ds_cero: (ip, n) => `${n} passt nicht in ${ip}: Wir schreiben 0 ins Ergebnis.`,
  ds_paso: (first, isDec, dig, cur, n, qi, r) => `${isDec ? `Wir holen die ${dig} herunter${first ? " (die erste Nachkommastelle) und setzen im Ergebnis das Komma" : ""}` : `${first ? "Wir setzen im Ergebnis das Komma und hängen an den Rest eine 0 an" : "Wir hängen an den Rest eine 0 an"}`}: ${cur} : ${n} = ${qi} Rest ${r}.`,
  fin: (D, n, q, becher) => `${D} : ${n} = <b>${q}${becher ? " Becher" : ""}</b>.`,
};

// m6.fdp
S.FD = {
  fd_q: f => `Schreibe ${f} als Dezimalzahl.`,
  fd_s: "Ein Bruch ist eine Division: Wir teilen den Zähler durch den Nenner.",
  df_q: x => `Schreibe <b>${x}</b> als vollständig gekürzten Bruch.`,
  uds: { 1: "Zehntel", 2: "Hundertstel", 3: "Tausendstel" },
  df_s: (x, w, u, f, g, fs) => `Wir lesen die Dezimalzahl mit ihrem Stellenwert: ${x} ${w === "eins" ? "ist" : "sind"} „${w === "eins" ? "ein" : w} ${u}“ = ${f}. ${g > 1 ? `Wir kürzen mit ${g}: <b>${fs}</b>.` : `Diesen Bruch kann man nicht kürzen: <b>${fs}</b>.`}`,
  vf: (f, a, b, x) => `${f} = ${a} : ${b} = ${x}`,
  pct: p => `${p} %`,
  vp: (p, x) => `${p} % = ${x}`,
  cmp_q: (mayor, list) => `Was ist am ${mayor ? "größten" : "kleinsten"}: <b>${semi(list)}</b>?`,
  cmp_s: (conv, ord, mayor, w) => `Wir schreiben alles als Dezimalzahl: ${conv}. Reihenfolge: ${ord}. Am ${mayor ? "größten" : "kleinsten"} ist <b>${w}</b>.`,
};

// m6.redondeo
S.RD = {
  lugar: ["Einer", "Zehntel", "Hundertstel"],
  q: (x, l) => `Runde <b>${x}</b> auf ${l}.`,
  ctx: [(x, l) => `Die Stoppuhr zeigt ${x} Sekunden. Runde auf ${l}.`, (x, l) => `In einem Behälter sind ${x} Liter Wasser. Runde auf ${l}.`, (x, l) => `Ein Paket wiegt ${x} kg. Runde auf ${l}.`],
  s: (l, td, nd, res, unid) => `An der ${l}stelle steht die ${td}, rechts daneben die ${nd}. ${nd >= 5 ? `Die Ziffer rechts daneben ist 5 oder größer: ${td === 9 ? "Aus der 9 wird eine 10, und es gibt einen Übertrag zur nächsten Stelle links, wie beim Addieren" : `Aus der ${td} wird eine ${td + 1}`}` : `Die Ziffer rechts daneben ist kleiner als 5: Die ${td} an der ${l}stelle bleibt gleich`}. Die Ziffern rechts davon fallen weg${unid ? " (und das Komma auch)" : ""}: <b>${res}</b>.`,
};

// m6.razon, m6.cuarto, m6.esprop
const RA = (ort, a, b, inv, sa, sb, o) => Object.assign({
  q: (x, y) => `${ort(x, y)} Wie lautet das Verhältnis von ${noun(a, 2, "d")}${sa || ""} zu ${noun(b, 2, "d")}${sb || ""}? (Schreibe es als vollständig gekürzten Bruch.)`,
  inv_q: inv, u1: noun(a, 2) + (sa || ""), u2: noun(b, 2) + (sb || ""), a, b, sa: sa || "", sb: sb || "",
}, o);
S.RA = {
  ctx: [
    RA((a, b) => `In einem Korb liegen ${qty(a, "Apfel")} und ${qty(b, "Birne")}.`, "Apfel", "Birne", (r, n) => `In einem Obstladen ist das Verhältnis von Äpfeln zu Birnen ${r}. Es gibt dort ${qty(n, "Birne", "a")}. Wie viele Äpfel gibt es?`),
    RA((a, b) => `In einer Klasse sind ${qty(a, "Mädchen")} und ${qty(b, "Junge")}.`, "Mädchen", "Junge", (r, n) => `In einem Ferienlager ist das Verhältnis von Mädchen zu Jungen ${r}. Es sind ${qty(n, "Junge")} da. Wie viele Mädchen sind da?`),
    RA((a, b) => `In einem Tierheim leben ${qty(a, "Katze")} und ${qty(b, "Hund")}.`, "Katze", "Hund", (r, n) => `In einem Tierheim ist das Verhältnis von Katzen zu Hunden ${r}. Dort leben ${qty(n, "Hund")}. Wie viele Katzen leben dort?`),
    RA((a, b) => `In einem Mäppchen sind ${qty(a, "Bleistift")} und ${qty(b, "Filzstift")}.`, "Bleistift", "Filzstift", (r, n) => `Im Kunstraum ist das Verhältnis von Bleistiften zu Filzstiften ${r}. Es gibt dort ${qty(n, "Filzstift", "a")}. Wie viele Bleistifte gibt es?`),
    RA((a, b) => `Für eine Saftschorle mischt man ${qty(a, "Glas", "a")} Saft und ${qty(b, "Glas", "a")} Wasser.`, "Glas", "Glas", (r, n) => `Bei einer Saftschorle ist das Verhältnis von Saft zu Wasser ${r}. Du nimmst ${qty(n, "Glas", "a")} Wasser. Wie viele Gläser Saft brauchst du?`, " Saft", " Wasser",
      { max: 12, q: (a, b) => `Für eine Saftschorle mischt man ${qty(a, "Glas", "a")} Saft und ${qty(b, "Glas", "a")} Wasser. Wie lautet das Verhältnis von Saft zu Wasser? (Schreibe es als vollständig gekürzten Bruch.)` }),
  ],
  s: (a, b, fab, g, fr, ra, rb, C) => (g > 1 ? `Verhältnis: ${a} : ${b} = ${fab}. Wir kürzen mit ${g}: <b>${fr}</b>.` : `Verhältnis: ${a} : ${b} = <b>${fab}</b> (schon vollständig gekürzt).`) + ` Auf ${qty(ra, C.a, "a")}${C.sa} ${vb(rb, "kommt", "kommen")} ${qty(rb, C.b)}${C.sb}.`,
  inv_s: (n, rb, k, ra, x, u1, u2) => `Auf ${rb} ${u2} kommen ${ra} ${u1}. ${n} ist das ${k}-Fache von ${rb} (${n} : ${rb} = ${k}), also sind es ${k} · ${ra} = <b>${x} ${u1}</b>.`,
};
S.CU = {
  q: (f1, f2) => `Berechne x in der Proportion ${f1} = ${f2}.`,
  s: (part, o0, o1, prod, ans, other, k, first) => `Die Produkte über Kreuz sind gleich: x · ${part} = ${o0} · ${o1} = ${prod}, also ist x = ${prod} : ${part} = <b>${ans}</b>. (Oder so: Der zweite Bruch ist der erste, mit ${k} erweitert, also ist x = ${first ? `${other} : ${k}` : `${other} · ${k}`} = ${ans}.)`,
  p_q: (f1, f2) => `Bilden die Verhältnisse ${f1} und ${f2} eine Proportion?`,
  p_s: (a, d, b, c, ad, bc, yes) => `Wir multiplizieren über Kreuz: ${a} · ${d} = ${ad} und ${b} · ${c} = ${bc}. ${yes ? "Die Produkte sind gleich: <b>Ja</b>, sie bilden eine Proportion." : "Die Produkte sind verschieden: <b>Nein</b>, sie bilden keine Proportion."}`,
  sino: ["Ja", "Nein"],
};

// m6.directa, m6.inversa, m6.prtipo, m6.prtabla (Dreisatz über die Einheit)
S.DI = {
  ctx: [
    { q: (a, A, b) => `Für ${a} gleiche Hefte bezahlt man ${A} €. Wie viel bezahlt man für ${qty(b, "Heft")}?`, eur: true, u: [50, 300], u1: "Heft", uu: " €", mas: "mehr Hefte → mehr Geld" },
    { q: (a, A, b) => `Für ${a} kg Orangen bezahlt man ${A} €. Wie viel bezahlt man für ${b} kg?`, eur: true, u: [120, 350], u1: "Kilo", uu: " €", mas: "mehr Kilo → mehr Geld" },
    { q: (a, A, b) => `Für ${qty(a, "Kino+Karte")} bezahlt man ${A} €. Wie viel bezahlt man für ${qty(b, "Kino+Karte")}?`, eur: true, u: [400, 900], u1: "Karte", uu: " €", mas: "mehr Karten → mehr Geld" },
    { q: (a, A, b) => `Ein Drucker druckt in ${qty(a, "Minute", "d")} ${A} Seiten. Wie viele Seiten druckt er in ${qty(b, "Minute", "d")}?`, u: [8, 30], u1: "Minute", uu: " Seiten", mas: "mehr Minuten → mehr Seiten" },
    { q: (a, A, b) => `Für ${qty(a, "Person")} braucht man ${A} g Mehl. Wie viel Gramm braucht man für ${qty(b, "Person")}?`, u: [40, 120], u1: "Person", uu: " g", mas: "mehr Personen → mehr Mehl" },
  ],
  s: (mas, b, fA, bA, a, fr, u1, fu, uu) => `Proportional: ${mas}. Wir rechnen über die Einheit, links und rechts gleich.<br>${qty(a, u1)} → ${fA}${uu}<br>Auf beiden Seiten : ${a}: ${qty(1, u1)} → ${fA} : ${a} = ${fu}${uu}<br>Auf beiden Seiten · ${b}: ${qty(b, u1)} → ${b} · ${fu} = <b>${fr}${uu}</b>`,
};
// Einheiten links und rechts zu jeder Aufgabe (nach dem Feld prod)
const IN_U = { "Arbeitstage": ["Maler|m|Maler", "Tag"], "Stunden mit 1 Wasserhahn": ["Wasserhahn", "Stunde"], "km Fahrt": ["km/h", "Stunde"], "€ Gewinn": ["Freund", "€"], "Tagesportionen": ["Person", "Tag"] };
const eins = r => r.replace(/^1 Tage$/, "1 Tag").replace(/^1 Stunden$/, "1 Stunde");
S.IN = {
  ctx: [
    { q: (a, A, b) => `${qty(a, "Maler|m|Maler")} brauchen ${qty(A, "Tag", "a")}, um eine Schule zu streichen. Wie viele Tage würden ${b} Maler brauchen?`, a: [2, 8], A: [2, 12], mas: m => m ? "mehr Maler → weniger Tage" : "weniger Maler → mehr Tage", prod: "Arbeitstage", u: "Tage" },
    { q: (a, A, b) => `Mit ${a === 1 ? "1 Wasserhahn" : `${a} gleichen Wasserhähnen`} wird ein Tank in ${qty(A, "Stunde", "d")} voll. Wie viele Stunden würde es mit ${qty(b, "Wasserhahn", "d")} dauern?`, a: [1, 6], A: [2, 12], half: true, horas: true, mas: m => m ? "mehr Wasserhähne → weniger Zeit" : "weniger Wasserhähne → mehr Zeit", prod: "Stunden mit 1 Wasserhahn", u: "Stunden" },
    { q: (a, A, b) => `Eine Fahrt mit ${a} km/h dauert ${qty(A, "Stunde", "a")}. Wie viele Stunden würde sie mit ${b} km/h dauern?`, v: [40, 50, 60, 70, 80, 90, 100, 120], A: [1, 6], half: true, horas: true, mas: m => m ? "höhere Geschwindigkeit → weniger Zeit" : "niedrigere Geschwindigkeit → mehr Zeit", prod: "km Fahrt", u: "Stunden" },
    { q: (a, A, b) => `Ein Gewinn wird gleichmäßig an ${qty(a, "Freund", "a")} verteilt, und jeder bekommt ${A} €. Wie viel würde jeder bekommen, wenn es ${b} Freunde wären?`, a: [2, 8], A: [6, 60], half: true, money: true, mas: m => m ? "mehr Freunde → weniger Geld für jeden" : "weniger Freunde → mehr Geld für jeden", prod: "€ Gewinn", u: "€" },
    { q: (a, A, b) => `In einer Berghütte reicht das Essen für ${qty(a, "Person", "a")} genau ${qty(A, "Tag", "a")}. Für wie viele Tage würde es bei ${qty(b, "Person", "d")} reichen?`, a: [2, 10], A: [3, 20], mas: m => m ? "mehr Personen → weniger Tage" : "weniger Personen → mehr Tage", prod: "Tagesportionen", u: "Tage" },
  ],
  hmed: (u, h) => ` Stunden (${h} h 30 min)`,
  // Dreisatz über die Einheit wie in der Lektion: links : a, rechts · a; dann links · b, rechts : b
  s: (mas, a, A, P, prod, b, r) => {
    const [l, u] = IN_U[prod], li = n => l === "km/h" ? `${n} km/h` : qty(n, l), re = n => u === "€" ? `${n} €` : qty(n, u);
    if (l === "km/h") return `Antiproportional: ${mas}. Die Strecke bleibt gleich: ${a} · ${A} = ${P}, also ${P} km.<br>${li(b)} → ${P} : ${b} = <b>${eins(r)}</b>`;
    return `Antiproportional: ${mas}. Wir rechnen über die Einheit, rechts umgekehrt wie links.<br>${li(a)} → ${re(A)}`
      + (a === 1 ? "" : `<br>Links : ${a}, rechts · ${a}: ${li(1)} → ${a} · ${A} = ${P} ${u === "€" ? "€" : noun(u, 2)}`)
      + (b === 1 ? "" : `<br>Links · ${b}, rechts : ${b}: ${li(b)} → ${P} : ${b} = <b>${eins(r)}</b>`)
      + `<br>Das Produkt bleibt gleich: ${a} · ${A} = ${P}${/^(€|km) /.test(prod) ? ` ${prod}` : ` (${prod})`}.${b === 1 ? ` Antwort: <b>${eins(r)}</b>.` : ""}`;
  },
};
S.PT = {
  q: s => `Wie hängen diese Größen zusammen?<br><i>${s}</i>`,
  tipos: ["Proportional", "Antiproportional", "Weder proportional noch antiproportional"],
  items: [
    ["Die Anzahl der gekauften Eintrittskarten und der Gesamtpreis", 0], ["Die Kilogramm Brot und ihr Preis", 0], ["Die Zeit und der Weg bei einem Zug, der immer gleich schnell fährt", 0],
    ["Die Seitenlänge eines Quadrats und sein Umfang", 0], ["Die Liter Farbe und die Quadratmeter, die man damit streichen kann", 0], ["Die Anzahl der Gäste und die Anzahl der belegten Brote, wenn alle gleich viele essen", 0],
    ["Die Anzahl der Maler und die Tage, die sie brauchen, um eine Schule zu streichen", 1], ["Die Geschwindigkeit eines Autos und die Zeit, die es für eine bestimmte Strecke braucht", 1],
    ["Die Anzahl der Personen, die sich einen Gewinn teilen, und der Betrag, den jede bekommt", 1], ["Die Liter, die pro Minute aus dem Wasserhahn kommen, und die Zeit, bis die Badewanne voll ist", 1],
    ["Das Alter eines Menschen und seine Körpergröße", 2], ["Die Seitenlänge eines Quadrats und sein Flächeninhalt", 2], ["Die Schuhgröße und das Alter", 2], ["Die Temperatur und die Uhrzeit", 2],
  ],
  s: [
    "Verdoppelt sich die eine Größe, dann verdoppelt sich auch die andere: Sie sind <b>proportional</b>.",
    "Verdoppelt sich die eine Größe, dann halbiert sich die andere: Sie sind <b>antiproportional</b>.",
    "Verdoppelt sich die eine Größe, dann wird die andere weder verdoppelt noch halbiert: Sie sind <b>weder proportional noch antiproportional</b>.",
  ],
};
S.TB = {
  dir: [["Eintrittskarten", "Preis (€)"], ["Stunden", "Kilometer"], ["Packungen", "Kekse"], ["Schachteln", "Bleistifte"]],
  inv: [["Maler", "Tage"], ["Wasserhähne", "Stunden"], ["Freunde", "€ für jeden"]],
  dir_q: "Die beiden Größen sind <b>proportional</b>. Welche Zahl gehört in die Lücke?",
  inv_q: "Die beiden Größen sind <b>antiproportional</b>. Welche Zahl gehört in die Lücke?",
  dir_s: (yj, xj, k, xh, yh) => `Proportional: Der Quotient ist immer gleich, ${yj} : ${xj} = ${k}. In die Lücke gehört ${xh} · ${k} = <b>${yh}</b>.`,
  inv_s: (xj, yj, P, xh, yh) => `Antiproportional: Das Produkt ist immer gleich, ${xj} · ${yj} = ${P}. In die Lücke gehört ${P} : ${xh} = <b>${yh}</b>.`,
};

// m6.aumento und m6.original
S.AU = {
  objs: [["Ein Rucksack", 20, 60], ["Ein Paar Turnschuhe", 30, 90], ["Ein Ball", 10, 40], ["Ein T-Shirt", 10, 30], ["Ein Videospiel", 30, 70], ["Ein Kopfhörer", 20, 80], ["Ein Fahrrad", 100, 300], ["Ein Tretroller", 80, 250]],
  desc_q: (obj, P, p) => `${obj} kostet ${P} €, und es gibt ${p} % Rabatt. Wie viel bezahlst du?`,
  desc_s: (p, q, pc, P, r, dsc) => `Bei ${p} % Rabatt bezahlst du 100 − ${p} = ${q}, also ${q} % des Preises: ${pc} · ${P} = <b>${r} €</b>. (Oder so: ${p} % von ${P} sind ${dsc} €, und ${P} − ${dsc} = ${r} €.)`,
  subidas: [["eine Monatskarte fürs Schwimmbad", 20, 60], ["eine Kinokarte", 6, 12], ["ein Monat im Fußballverein", 20, 50], ["ein Leihfahrrad pro Tag", 8, 20], ["der Ausflug am Schuljahresende", 20, 40]],
  aum_q: (obj, P, p) => `Bisher hat ${obj} ${P} € gekostet. Jetzt wird es um ${p} % teurer. Wie hoch ist der neue Preis?`,
  aum_s: (p, q, pc, P, r, i) => `Wird etwas um ${p} % teurer, bezahlt man 100 + ${p} = ${q}, also ${q} % des alten Preises: ${pc} · ${P} = <b>${r} €</b>. (Oder so: ${p} % von ${P} sind ${i} €, und ${P} + ${i} = ${r} €.)`,
  iva: [["Ein Fahrrad", 19, 120, 400], ["Ein Tretroller", 19, 80, 300], ["Ein Kopfhörer", 19, 20, 90], ["Eine Spielkonsole", 19, 150, 400], ["Ein Rucksack", 19, 20, 60], ["Ein Buch", 7, 10, 30], ["Ein Essen im Restaurant", 7, 20, 80]],
  iva_no: (P, p) => (P === 150 || P === 200) && p === 19,   // die Preise der Lektion
  iva_q: (obj, P, p) => `${obj} kostet ohne Mehrwertsteuer (MwSt.) ${P} €. Wie viel bezahlt man mit ${p} % MwSt.?`,
  iva_s: (p, pc, P, i, r, pct) => `Die Mehrwertsteuer ist ein Aufschlag: ${p} % von ${P} = ${pc} · ${P} = ${i} €. Zusammen: ${P} + ${i} = <b>${r} €</b>. (Oder so: ${pct} · ${P} = ${r} €.)`,
};
S.OR = {
  objs: ["ein Buch", "ein Brettspiel", "ein T-Shirt", "ein Paar Turnschuhe", "einen Rucksack", "einen Ball"],
  q: (pay, obj, p) => `Für ${obj} mit ${p} % Rabatt habe ich ${pay} € bezahlt. Wie hoch war der Preis vorher?`,
  s10: (p, q, pay, k, d10, O, dsc) => `Bezahlt wurden 100 − ${p} = ${q}, also ${q} % des Preises: ${q} % sind ${pay} €. Dann sind 10 % gleich ${pay} : ${k} = ${d10} €, und 100 % sind 10 · ${d10} = <b>${O} €</b>. Probe: ${p} % von ${O} sind ${dsc} €, und ${O} − ${dsc} = ${pay} € ✔`,
  s25: (pay, q4, O, dsc) => `Bezahlt wurden 100 − 25 = 75, also 75 %. Das sind drei Viertel des Preises. Ein Viertel (25 %) ist ${pay} : 3 = ${q4} €, und der ganze Preis ist 4 · ${q4} = <b>${O} €</b>. Probe: ${O} − ${dsc} = ${pay} € ✔`,
  s75: (pay, O, dsc) => `Bezahlt wurden 100 − 75 = 25, also 25 %. Das ist ein Viertel des Preises. Der ganze Preis ist 4 · ${pay} = <b>${O} €</b>. Probe: 75 % von ${O} sind ${dsc} €, und ${O} − ${dsc} = ${pay} € ✔`,
};

// m6.dinero
S.DN = {
  pc: (p, P, v, k, d) => k ? `${p} % von ${P} sind ${k === 2 ? "die Hälfte" : k === 4 ? "ein Viertel" : k === 5 ? "ein Fünftel" : "ein Zehntel"}: ${P} : ${k} = ${v} €` : `${p} % von ${P} = ${d} · ${P} = ${v} €`,
  para: ["Geschenke", "Sticker", "das Kino", "Süßigkeiten"],
  aho_q: (P, a) => `Du bekommst ${P} € Taschengeld im Monat und willst davon immer sofort ${a} % sparen. Wie viel Euro sparst du im Monat?`,
  pre_q: (P, a, o, c) => `Du bekommst ${P} € Taschengeld im Monat. Zuerst sparst du ${a} % davon, und dann gibst du ${o} % des Taschengelds für die Freizeit aus. Wie viel Euro bleiben dir für ${c}?`,
  pre_s: (sa, so, P, va, vo, vr, rest, a, o) => `Sparen: ${sa}. Freizeit: ${so}. Es bleiben ${P} − ${va} − ${vo} = <b>${vr} €</b> (100 − ${a} − ${o} = ${rest}, also ${rest} % des Taschengelds).`,
  objs: [["einen Ball", 15, 35], ["ein Paar Inlineskates", 30, 70], ["ein Brettspiel", 18, 45], ["einen Kopfhörer", 20, 60], ["ein Buch", 12, 25]],
  plan_q: (o, C, h, s) => `Du willst ${o} für ${C} € kaufen. ${h ? `In deiner Spardose sind schon ${h} €, und du sparst` : "Du sparst"} jede Woche ${s} €. Wie viele Wochen dauert es, bis das Geld reicht?`,
  falta: (C, h, F) => `Es fehlen noch ${C} − ${h} = ${F} €. `,
  plan_s: (F, s, q, r, qs, q1) => `${F} : ${s} = ${q} Rest ${r}. In ${q} Wochen sparst du ${q} · ${s} = ${qs} €, und das reicht nicht. Du brauchst eine Woche mehr: <b>${q1} Wochen</b>.`,
  plan_ok: (F, s, q) => `${F} : ${s} = ${q}, also <b>${q} Wochen</b> (${q} · ${s} = ${F} €, das passt genau).`,
  envases: [["Kaffee", [250, 500], 8, 16], ["Reis", [500, 1000], 1, 3], ["Kekse", [200, 400, 500], 4, 9], ["Müsli", [375, 500, 750], 3, 7], ["Käse", [250, 400, 500], 9, 16]],
  ab: ["A", "B"],
  uni_q: (o, ga, pa, gb, pb) => `${o}: Packung A mit ${ga} g kostet ${pa} €, Packung B mit ${gb} g kostet ${pb} €. Welche Packung ist pro Kilo günstiger?`,
  uni_s: (L, g, k, p, m, pm, km, u) => g === 1000 ? `${L}: 1000 g = 1 kg → <b>${u} € pro Kilo</b>.` : `${L}: ${g} g = ${k} kg → ${p} : ${k}. Wir multiplizieren beide Zahlen mit ${m}: ${pm} : ${km} = <b>${u} € pro Kilo</b>.`,
  uni_fin: (w, d) => `Günstiger ist Packung <b>${w}</b>: Du sparst ${d} € pro Kilo.`,
  int_q: (C, r, n) => `Du legst ${C} € auf ein Sparkonto mit ${r} % Zinsen im Jahr. Wie viel Euro Zinsen bekommst du in ${n === 1 ? "einem Jahr" : `${qty(n, "Jahr", "d")}, wenn es jedes Jahr gleich viel ist`}?`,
  int_s: (r, C, d, i, n, t, tot) => `Zinsen in einem Jahr: ${r} % von ${C} = ${d} · ${C} = ${n > 1 ? `${i} €. In ${qty(n, "Jahr", "d")}: ${n} · ${i} = <b>${t} €</b>.` : `<b>${i} €</b>.`} Danach hast du ${tot} €.`,
};

// m6.horario
const h24 = g => { const [h, m] = g.split(":"); return `${+h - 12}:${m}`; };
S.HO = {
  f: ["Stunden", "Minuten"],
  dur: (h, m) => h ? `${h} h ${m} min` : `${m} min`,
  ctx: [(s, d) => `Ein Zug fährt um ${s} ab, und die Fahrt dauert ${d}. Um wie viel Uhr kommt er an?`, (s, d) => `Ein Film beginnt um ${s} und dauert ${d}. Um wie viel Uhr ist er zu Ende?`,
    (s, d) => `Du gehst um ${s} los und brauchst ${d} bis zu deinen Großeltern. Um wie viel Uhr kommst du an?`, (s, d) => `Ein Spiel beginnt um ${s} und dauert mit der Pause ${d}. Um wie viel Uhr ist es zu Ende?`],
  mas_h: (s, h, r) => `${s} + ${h} h = ${r}.`,
  mas_m: (s, m, r) => `${s} + ${m} min = <b>${r}</b>.`,
  mas_m_c: (s, m, h, mm, mr, r) => `${s} + ${m} min = ${h} h ${mm} min, und ${mm} min = 1 h${mr ? ` ${mr} min` : ""}: <b>${r}</b>.`,
  dec_q: x => `Wie viele Minuten sind <b>${x} h</b>?`,
  dec_s: (x, w, wm, f, fm, r) => `${w ? `${w} h = ${w} · 60 = ${wm} min. ` : ""}${f === 0.5 ? "0,5 h sind eine halbe Stunde" : f === 0.25 ? "0,25 h sind eine Viertelstunde" : "0,75 h sind eine Dreiviertelstunde"}: ${w ? `${fm} min. Zusammen sind es ${wm} + ${fm} = <b>${r} min</b>.` : `<b>${r} min</b>.`}${f === 0.5 ? ` (Es sind nicht ${w ? w + " h " : ""}50 min!)` : ""}`,
  r24_q: s => `Wie schreibt man „${s}“ in der 24-Stunden-Zählung?`,
  dice: Object.fromEntries(Object.entries({ m: h => h, t: h => h + 12, n: h => h + 12, md: () => 12, mn: () => 0 }).map(([k, f]) => [k, (h, m) => `${DE.clock(h, +m)} ${DE.daytime(f(+h))}`])),
  r24_s: {
    m: g => `Vor 12 Uhr mittags bleibt die Stunde gleich: <b>${g}</b>.`,
    t: g => `Nach 12 Uhr mittags kommen 12 Stunden dazu: Aus ${h24(g)} wird <b>${g}</b>.`,
    n: g => `Nach 12 Uhr mittags kommen 12 Stunden dazu: Aus ${h24(g)} wird <b>${g}</b>.`,
    md: g => `Von 12 bis 13 Uhr bleibt die 12 auch in der 24-Stunden-Zählung: <b>${g}</b>. (Erst ab ein Uhr mittags kommen 12 Stunden dazu.)`,
    mn: g => `Um Mitternacht beginnt die Uhr wieder bei 0: <b>${g}</b>. (Die Uhrzeit 24:15 gibt es nicht.)`,
  },
};

// m6.compleja
S.CX = {
  u: { m: "Metern", kg: "Kilogramm", L: "Litern" },
  q: (m, u) => `Schreibe <b>${m}</b> in ${u}.`,
  p: (a, op, v, u) => `${a} = ${op} = ${v} ${u}`,
  s: (parts, vals, r, u) => `Wir rechnen jeden Teil in ${u} um: ${parts.join("; ")}. Dann addieren wir: ${vals.join(" + ")} = <b>${r} ${u}</b>.`,
};

// m6.volumen und m6.capvol
S.VO = {
  cajas: ["Ein Schuhkarton", "Ein Kästchen für Stifte", "Eine Keksschachtel", "Eine Schublade", "Eine Müslipackung"],
  caja_q: (o, a, b, c) => `${o} ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Wie groß ist das Volumen (in cm³)?`,
  orto_s: (m, u) => `Volumen eines Quaders = Länge · Breite · Höhe = ${boldEnd(" = " + m, u).replace(/^ = /, "")}.`,
  cubo_q: a => `Ein Würfel hat eine Kantenlänge von ${a} cm. Wie groß ist sein Volumen (in cm³)?`,
  cubo_s: (a, aa, v) => `Volumen des Würfels = Kante · Kante · Kante = ${a} · ${a} · ${a} = ${aa} · ${a} = <b>${v} cm³</b>.`,
  sitios: [["Ein Zimmer", [2.5, 3, 2.4]], ["Ein Abstellraum", [2, 2.5]], ["Ein kleines Klassenzimmer", [3, 2.5]], ["Ein Schwimmbecken", [1.5, 2]], ["Ein Planschbecken", [0.5, 1]]],
  hab_q: (s, a, b, c) => `${s} ist ${a} m lang, ${b} m breit und ${c} m ${/becken/.test(s) ? "tief" : "hoch"}. Wie groß ist das Volumen (in m³)?`,
  cv_q: (x, a, b) => `Rechne <b>${x} ${a}</b> in ${b} um.`,
  cv_s: (a, b, up, x, r) => `Beim Volumen bedeutet jede Stufe der Einheitentreppe 1000 (1 dm³ = 1000 cm³, 1 m³ = 1000 dm³). Von ${a} zu ${b} geht es eine Stufe ${up ? "hinauf: Wir teilen durch 1000" : "hinunter: Wir multiplizieren mit 1000"}. ${x} ${up ? ":" : "·"} 1000 = <b>${r} ${b}</b>.`,
};
S.CV = {
  recip: ["Ein Aquarium", "Ein Terrarium", "Eine Plastikkiste", "Eine rechteckige Wanne"],
  acu_q: (o, a, b, c) => `${o} ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Wie viel Liter Wasser passen hinein?`,
  acu_s: (a, b, c, da, db, dc, m, v) => `Weil 1 dm³ = 1 L ist, rechnen wir die Längen in dm um: ${a} cm = ${da} dm, ${b} cm = ${db} dm, ${c} cm = ${dc} dm. Volumen = ${m} dm³ = <b>${v} L</b>.`,
  peq: ["eine Spritze", "einen kleinen Messbecher", "ein Parfümfläschchen", "ein Reagenzglas"],
  ml_q: (o, x) => `In ${o} passen ${x} cm³ Flüssigkeit. Wie viel Milliliter sind das?`,
  ml_s: x => `1 cm³ = 1 mL (tausend kleine Würfel von 1 cm³ füllen 1 dm³, und das ist 1 L = 1000 mL): ${x} cm³ = <b>${x} mL</b>.`,
  cml_q: x => `Wie viel Liter sind <b>${x} cm³</b>?`,
  cml_s: (x, r) => `1000 cm³ = 1 dm³ = 1 L, darum teilen wir durch 1000: ${x} : 1000 = <b>${r} L</b>.`,
  gran: ["ein Schwimmbecken", "einen Wassertank", "eine Zisterne", "einen Teich"],
  m3_q: (o, x) => `In ${o} ${String(x) === "1" ? "passt" : "passen"} ${x} m³ Wasser. Wie viel Liter sind das?`,
  m3_s: (x, r) => `1 m³ = 1000 dm³ = 1000 L, darum multiplizieren wir mit 1000: ${x} · 1000 = <b>${r} L</b>.`,
  dep_q: (a, b, c) => `Ein Tank ist ${a} m lang, ${b} m breit und ${c} m hoch. Wie viel Liter passen hinein?`,
  dep_s: (m, v, l) => `Volumen = ${m} m³. Weil 1 m³ = 1000 L ist: ${v} · 1000 = <b>${l} L</b>.`,
};

// m6.poligono
const ecke = { 3: "Dreieck", 4: "Viereck", 5: "Fünfeck", 6: "Sechseck", 7: "Siebeneck", 8: "Achteck", 9: "Neuneck", 10: "Zehneck", 11: "Elfeck", 12: "Zwölfeck" };
S.PO = {
  nom: Object.fromEntries([4, 5, 6, 7, 8, 9, 10, 11, 12].map(n => [n, `einem ${ecke[n]} (${n} Seiten)`])),
  nomReg: Object.assign({ 3: "einem gleichseitigen Dreieck", 4: "einem Quadrat" }, Object.fromEntries([5, 6, 8, 9, 12].map(n => [n, `einem regelmäßigen ${ecke[n]} (${n} Seiten)`]))),
  suma_q: nm => `Wie viel Grad haben alle Winkel in ${nm} zusammen?`,
  suma_s: (n, t, s, bold) => `Von einer Ecke aus zerlegen wir das Vieleck in ${n} − 2 = ${qty(t, "Dreieck", "a")}, und jedes Dreieck bringt 180° mit: ${t} · 180° = ${bold ? `<b>${s}°</b>` : `${s}°`}.`,
  reg_q: nm => `Wie viel Grad hat jeder Winkel in ${nm}? (Alle Winkel sind gleich groß.)`,
  reg_s: (n, s, a) => `Die ${n} Winkel sind gleich groß: ${s}° : ${n} = <b>${a}°</b>.`,
  inv_q: s => `Die Winkel eines Vielecks sind zusammen ${s}° groß. Wie viele Seiten hat das Vieleck?`,
  inv_s: (s, t, n) => `Jedes Dreieck bringt 180° mit: ${s} : 180 = ${t}, also sind es ${t} Dreiecke. Das Vieleck hat zwei Seiten mehr, als es Dreiecke sind: ${t} + 2 = <b>${n}</b> Seiten.`,
};

// m6.romboide, m6.compuesta, m6.regular
S.AR = {
  q: f => `Berechne den Flächeninhalt ${f} (in cm²).`,
  fig: ["dieses Parallelogramms", "dieser Raute", "dieser Figur"],
  romb_s: (b, h, r, side) => `Flächeninhalt des Parallelogramms: A = g · h (Grundseite mal Höhe) = ${b} · ${h} = <b>${r} cm²</b>. (Wir nehmen die Höhe, nicht die schräge Seite von ${side} cm!)`,
  rombo_s: (D, d, Dd, r) => `Flächeninhalt der Raute: A = e · f : 2 (längere Diagonale mal kürzere Diagonale, geteilt durch 2) = ${D} · ${d} : 2 = ${Dd} : 2 = <b>${r} cm²</b>.`,
  comp_s: (W, w1, H1, a1, w, h2, a2, r) => `Wir zerlegen die Figur in zwei Rechtecke. Das linke: ${w1} · ${H1} = ${a1} cm². Das rechte ist ${W} − ${w1} = ${w} cm breit und ${h2} cm hoch: ${w} · ${h2} = ${a2} cm². Zusammen: ${a1} + ${a2} = <b>${r} cm²</b>.`,
  nreg: { 5: "Fünfecks", 6: "Sechsecks", 8: "Achtecks" },
  reg_q: nm => `Berechne den Flächeninhalt dieses regelmäßigen ${nm} (in cm²).`,
  reg_s: (n, l, p, a, pa, r) => `Umfang: U = ${n} · ${l} = ${p} cm. Flächeninhalt: A = U · a : 2 (Umfang mal Apothema, geteilt durch 2) = ${p} · ${a} : 2 = ${pa} : 2 = <b>${r} cm²</b>.`,
};

// m6.ciarea und m6.radio
S.CI = {
  objs: [["Ein Teller", 9, 14], ["Eine Pizza", 12, 20], ["Ein runder Tisch", 40, 70], ["Eine runde Wanduhr", 10, 20], ["Ein runder Teppich", 50, 100], ["Ein runder Untersetzer", 4, 6]],
  area_q: (obj, v, isD) => `${obj} hat einen ${isD ? "Durchmesser" : "Radius"} von ${v} cm. Wie groß ist der Flächeninhalt (in cm²)? (Rechne mit π = 3,14.)`,
  rad: (D, r) => `Der Radius ist halb so lang wie der Durchmesser: ${D} : 2 = ${r} cm. `,
  area_s: (r, rr, A) => `Flächeninhalt: A = π · r² = 3,14 · ${r} · ${r} = 3,14 · ${rr} = <b>${A} cm²</b>.`,
  rad_q: (obj, L) => `${obj} hat einen Umfang von ${L} cm. Wie lang ist der Radius (in cm)? (Rechne mit π = 3,14.)`,
  rad_s: (L, L100, r) => `Für den Umfang gilt U = 2 · π · r = 2 · 3,14 · r = 6,28 · r. Wir machen die Multiplikation rückgängig: r = ${L} : 6,28. Wir multiplizieren beide Zahlen mit 100, damit der Divisor kein Komma mehr hat: ${L100} : 628 = <b>${r} cm</b>.`,
  diam_q: (obj, L) => `${obj} hat einen Umfang von ${L} cm. Wie lang ist der Durchmesser (in cm)? (Rechne mit π = 3,14.)`,
  diam_s: (L, L100, d) => `Für den Umfang gilt U = π · d = 3,14 · d. Wir machen die Multiplikation rückgängig: d = ${L} : 3,14. Wir multiplizieren beide Zahlen mit 100: ${L100} : 314 = <b>${d} cm</b>.`,
};

// m6.coordenadas
S.CO = {
  q: "Welche Koordinaten hat der Punkt P? Schreibe zuerst x und dann y.",
  hor: x => x > 0 ? `${x} nach rechts` : x < 0 ? `${-x} nach links` : "waagerecht gar nicht",
  ver: y => y > 0 ? `${y} nach oben` : y < 0 ? `${-y} nach unten` : "senkrecht gar nicht",
  s: (x, y, hx, vy) => `Wir starten im Ursprung (0 | 0): zuerst x (wie weit nach rechts oder links) und dann y (wie weit nach oben oder unten). Wir gehen ${hx} und ${vy}, also ist P = <b>(${x} | ${y})</b>.`,
};

// m6.redondos
S.RE = {
  cuerpos: ["Ein Zylinder", "Ein Kegel", "Eine Kugel"], prisma: "Ein Prisma",
  figs: ["sich ein Rechteck um eine seiner Seiten dreht", "sich ein rechtwinkliges Dreieck um eine der Seiten dreht, die den rechten Winkel bilden", "sich ein Halbkreis um seinen Durchmesser dreht"],
  figsC: ["Ein Rechteck", "Ein rechtwinkliges Dreieck", "Ein Halbkreis"], circ: "Ein Quadrat",
  gen_q: f => `Welcher Körper entsteht, wenn ${f}?`,
  fig_q: c => `Welche ebene Figur muss sich um eine Achse drehen, damit ${low(c)} entsteht?`,
  gen_s: ["Dreht sich ein Rechteck um eine Seite, entsteht ein <b>Zylinder</b>: Die Seite auf der Achse ist die Höhe und die andere Seite der Radius der Grundflächen.",
    "Dreht sich ein rechtwinkliges Dreieck um eine Kathete (eine Seite am rechten Winkel), entsteht ein <b>Kegel</b>: Diese Kathete ist die Höhe, die andere ist der Radius der Grundfläche, und die schräge Seite ist die Mantellinie.",
    "Dreht sich ein Halbkreis um seinen Durchmesser, entsteht eine <b>Kugel</b> mit demselben Radius wie der Halbkreis."],
  f: ["Radius der Grundfläche (cm)", "Höhe (cm)"],
  med_q: (tri, a, b) => tri ? `Bei einem rechtwinkligen Dreieck sind die Katheten (die Seiten am rechten Winkel) ${a} cm und ${b} cm lang. Es dreht sich um die Kathete von ${b} cm, und es entsteht ein Kegel. Wie lang ist der Radius der Grundfläche, und wie hoch ist der Kegel?` : `Ein Rechteck von ${a} cm mal ${b} cm dreht sich um die Seite von ${b} cm, und es entsteht ein Zylinder. Wie lang ist der Radius der Grundflächen, und wie hoch ist der Zylinder?`,
  med_s: (tri, a, b) => `Die Seite, um die sich die Figur dreht (${b} cm), liegt auf der Achse: Sie ist die <b>Höhe</b> des ${tri ? "Kegels" : "Zylinders"}. Die andere ${tri ? "Kathete" : "Seite"} (${a} cm) läuft einmal herum und zeichnet den Rand der Grundfläche: Sie ist der <b>Radius</b>. Radius ${a} cm, Höhe ${b} cm.`,
  botes: ["einer Tomatendose", "einer Getränkedose", "einer Chipsdose", "eines Stiftebechers", "einer runden Kerze"],
  eti_q: (o, x, diam) => `Das Etikett ${o} reicht genau einmal ganz herum. Der ${diam ? "Durchmesser" : "Radius"} der Grundfläche ist ${x} cm lang. Wie lang ist das Etikett (in cm)? (Rechne mit π = 3,14.)`,
  eti_s: (r, L) => `Das Etikett ist so lang wie der Umfang der Grundfläche: U = 2 · π · r = 2 · 3,14 · ${r} = 6,28 · ${r} = <b>${L} cm</b>.`,
  eti_d: (d, L) => `Das Etikett ist so lang wie der Umfang der Grundfläche. Mit dem Durchmesser: U = π · d = 3,14 · ${d} = <b>${L} cm</b>.`,
  nom: ["Die Mantellinie", "Die Höhe", "Der Radius", "Die Spitze"],
  elem: [["Wie heißt beim Kegel die Strecke von der Spitze zum Mittelpunkt der Grundfläche?", 1], ["Wie heißt beim Zylinder der Abstand vom Mittelpunkt einer Grundfläche zu ihrem Rand?", 2],
    ["Wie heißt beim Kegel der Punkt ganz oben, an dem die gekrümmte Fläche endet?", 3], ["Wie heißt bei der Kugel der Abstand vom Mittelpunkt zu einem Punkt der Oberfläche?", 2],
    ["Wie heißt beim Zylinder der Abstand zwischen den beiden Grundflächen?", 1]],
  elem_s: ["Es ist die <b>Mantellinie</b>: Sie verläuft auf der Mantelfläche, von der Spitze zum Rand der Grundfläche.", "Es ist die <b>Höhe</b>: Sie steht senkrecht auf der Grundfläche (und verläuft nicht auf der Mantelfläche wie die Mantellinie).", "Es ist der <b>Radius</b>.", "Es ist die <b>Spitze</b> des Kegels."],
};

// m6.movimientos
S.MV = {
  tras_q: (x, y, dx, der, dy, arr) => `Verschiebe den Punkt P (${x} | ${y}) um ${dx} Kästchen nach ${der ? "rechts" : "links"} und um ${dy} nach ${arr ? "oben" : "unten"}. Welche Koordinaten hat er danach?`,
  tras_s: (x, dx, nx, y, dy, ny) => `Waagerecht ändert sich x: ${x} ${dx > 0 ? "+" : "−"} ${Math.abs(dx)} = ${nx}. Senkrecht ändert sich y: ${y} ${dy > 0 ? "+" : "−"} ${Math.abs(dy)} = ${ny}. Neuer Punkt: <b>(${nx} | ${ny})</b>.`,
  sim_q: (x, y, vert, e) => `Spiegele den Punkt P (${x} | ${y}) an der blauen Achse. Sie ist ${vert ? `senkrecht und geht durch die ${e} auf der x-Achse` : `waagerecht und geht durch die ${e} auf der y-Achse`}. Welche Koordinaten hat der Spiegelpunkt?`,
  sim_s: (vert, e, p, d, antes, r, res) => `Der Punkt liegt ${antes ? `${e} − ${p}` : `${p} − ${e}`} = ${d} Kästchen ${vert ? (antes ? "links von" : "rechts von") : (antes ? "unter" : "über")} der Achse. Der Spiegelpunkt liegt im gleichen Abstand auf der anderen Seite: ${antes ? `${e} + ${d}` : `${e} − ${d}`} = ${r}. ${vert ? "y ändert sich nicht" : "x ändert sich nicht"}: <b>${res.replace(", ", " | ")}</b>.`,
  giro_q: m => `Um wie viel Grad dreht sich der Minutenzeiger einer Uhr in ${qty(m, "Minute", "d")}?`,
  giro_s: (m, g) => `In 60 Minuten dreht er sich einmal ganz herum, also um 360°. In jeder Minute sind es 360 : 60 = 6, also 6°. In ${qty(m, "Minute", "d")}: ${m} · 6 = <b>${g}°</b>.`,
};

// m6.media, m6.rango, m6.tipovar
S.ME = {
  ctx: [["Tore der Mannschaft in jedem Spiel", 0, 6, "Tor"], ["Punkte von Lucia in den Tests (höchstens 10)", 4, 10, "Punkt"], ["Punkte einer Basketballspielerin in jedem Spiel", 2, 24, "Punkt"], ["Minuten, die Hugo jeden Tag bis zur Schule braucht", 8, 25, "Minute"], ["Bücher, die jedes Kind der Gruppe in diesem Halbjahr gelesen hat", 0, 9, "Buch"]],
  q: (c, d) => `${c}: <b>${semi(d)}</b>. Wie groß ist der Mittelwert (Durchschnitt)?`,
  s: (sum, s, n, m, u) => `Wir addieren alle Werte: ${sum} = ${s}. Dann teilen wir durch die Anzahl der Werte (${n}): ${s} : ${n} = <b>${am(m, u)}</b>.`,
};
S.RG = {
  ctx: [["Tore in jedem Pausenspiel", 0, 8, "Tor"], ["Punkte einer Klasse in einem Test (höchstens 10)", 1, 10, "Punkt"], ["Körpergrößen von Freunden in cm", 128, 165, "cm"], ["Punkte einer Mannschaft in jedem Spiel", 10, 60, "Punkt"]],
  q: (c, d) => `${c}: <b>${semi(d)}</b>. Wie groß ist die Spannweite?`,
  s: (mx, mn, r, u) => `Der größte Wert ist ${mx} und der kleinste ${mn}. Spannweite: ${mx} − ${mn} = <b>${am(r, u)}</b>.`,
  temp_q: d => `Tiefsttemperaturen einer Woche in einem Bergdorf, in °C: <b>${semi(d)}</b>. Wie groß ist die Spannweite?`,
  temp_s: (mx, mn, amn, r) => `Der größte Wert ist ${mx} °C und der kleinste ${mn} °C. Von ${mn} bis 0 ${vb(amn, "ist", "sind")} es ${amn} Grad und von 0 bis ${mx} noch einmal ${mx} Grad. Spannweite: ${amn} + ${mx} = <b>${r} Grad</b>.`,
};
S.TV = {
  q: v => `Ein Merkmal in einer Umfrage ist <b>${v}</b>. Ist dieses Merkmal qualitativ oder quantitativ?`,
  tipos: ["Qualitativ (Wörter)", "Quantitativ (Zahlen)"],
  items: [["die Haarfarbe", 0], ["die Lieblingssportart", 0], ["der Geburtsmonat", 0], ["das Geburtsland", 0], ["das Lieblingsobst", 0], ["das Verkehrsmittel auf dem Schulweg", 0],
    ["die Anzahl der Geschwister", 1], ["die Anzahl der Bücher, die jemand in einem Jahr gelesen hat", 1], ["die Körpergröße", 1], ["das Körpergewicht", 1], ["die Anzahl der Tore in einem Spiel", 1], ["die Dauer des Schulwegs", 1], ["die Punktzahl in einem Test", 1]],
  s: ["Die Werte sind Wörter, keine Zahlen: Das Merkmal ist <b>qualitativ</b>.", "Die Werte sind Zahlen (man zählt oder misst sie): Das Merkmal ist <b>quantitativ</b>."],
};

// m6.frecuencia und m6.esperado
S.FR = {
  ctx: [["dem Lieblingsobst", ["Apfel", "Banane", "Orange", "Erdbeere"]], ["der Lieblingssportart", ["Fußball", "Basketball", "Schwimmen", "Tennis"]],
    ["der Anzahl der Geschwister", ["keine", "eins", "zwei", "drei"]], ["dem Haustier", ["Hund", "Katze", "Fisch", "keins"]], ["der Lieblingsfarbe", ["Blau", "Rot", "Grün", "Gelb"]]],
  lista: (c, l) => `In einer Umfrage wurde nach ${c} gefragt. Das sind die Antworten: ${l}.`,
  tabla: (c, n, t) => `In einer Umfrage wurden ${n} Personen nach ${c} gefragt. Ergebnis: ${t}.`,
  abs_q: v => `Wie groß ist die absolute Häufigkeit von „${v}“?`,
  abs_s: (v, f) => `Die absolute Häufigkeit sagt, wie oft ein Wert vorkommt. Wir zählen, wie oft „${v}“ vorkommt: <b>${f}</b>-mal.`,
  rel_q: v => `Wie groß ist die relative Häufigkeit von „${v}“? Schreibe sie als Dezimalzahl.`,
  rel_s: (v, f, n, r) => `Bei ${n} Antworten kommt „${v}“ ${times(f)} vor. Relative Häufigkeit = absolute Häufigkeit : Anzahl aller Daten = ${f} : ${n} = <b>${r}</b>.`,
  pc_q: v => `Wie viel Prozent der Antworten sind „${v}“? (Schreibe nur die Zahl.)`,
  pc_s: (r, p) => `In Prozent: ${r} · 100 = ${p}, also <b>${p} %</b>.`,
};
S.ES = {
  exps: [[N => `Du wirfst ${N}-mal eine Münze`, 1, 2, "Kopf"], [N => `Du wirfst ${N}-mal einen Würfel`, 1, 6, "eine 6"], [N => `Du wirfst ${N}-mal einen Würfel`, 1, 2, "eine gerade Zahl"],
    [N => `Du drehst ${N}-mal ein Glücksrad mit 4 gleich großen Feldern in Rot, Blau, Grün und Gelb`, 1, 4, "Rot"], [N => `Du ziehst ${N}-mal eine Kugel aus einem Beutel mit 2 roten und 3 blauen Kugeln und legst sie jedes Mal zurück`, 2, 5, "eine rote Kugel"],
    [N => `Du wirfst ${N}-mal einen Würfel`, 1, 3, "eine 1 oder eine 2"]].map(([a, n, d, w]) => [{ a, w }, n, d]),
  q: (e, N) => `${e.a(N)}. Wie oft erwartest du ungefähr ${e.w}?`,
  s: (p, n, d, N, r) => `Nach der Laplace-Regel ist die Wahrscheinlichkeit ${p}, also erwarten wir das Ergebnis bei ${d} Versuchen ${times(n)}. Bei ${N} Versuchen: ${teil(N, d, n)} = <b>${r}</b>, also ungefähr ${r}-mal. (Es kann auch etwas öfter oder seltener vorkommen. Je mehr Versuche du machst, desto näher kommt die relative Häufigkeit an ${p} heran.)`,
  fr_q: (e, M, o) => `${e.a(M)}. Dabei bekommst du ${times(o)} ${e.w}. Wie groß ist die relative Häufigkeit dieses Ergebnisses? Schreibe sie als Dezimalzahl.`,
  fr_s: (o, M, r, p, pd, e) => `Relative Häufigkeit = ${o} : ${M} = <b>${r}</b>. Sie liegt in der Nähe der Wahrscheinlichkeit nach Laplace, ${p} ${e} ${pd}. Bei mehr Versuchen käme sie meistens noch näher heran.`,
};

// m6.casos und m6.suceso
S.CA = {
  q: e => `Wie viele mögliche Ergebnisse hat dieses Zufallsexperiment? <i>${e}</i>`,
  items: [["Du wirfst eine Münze.", 2, "Kopf und Zahl"], ["Du wirfst einen Würfel.", 6, "1, 2, 3, 4, 5 und 6"], ["Du wirfst zwei verschiedene Münzen.", 4, "Kopf-Kopf, Kopf-Zahl, Zahl-Kopf und Zahl-Zahl"],
    ["Du wirfst eine Münze und einen Würfel.", 12, "T2 Zeilen (Kopf, Zahl) und 6 Spalten (von 1 bis 6)|2 · 6"], ["Du wirfst zwei verschiedene Würfel.", 36, "T6 Zeilen (Würfel 1) und 6 Spalten (Würfel 2)|6 · 6"],
    ["Du wählst zufällig einen Wochentag.", 7, "die 7 Tage"], ["Du wählst zufällig einen Monat.", 12, "die 12 Monate"], ["Du drehst ein Glücksrad mit 8 gleich großen Feldern, die von 1 bis 8 nummeriert sind.", 8, "die Zahlen von 1 bis 8"],
    ["Du ziehst zufällig einen Buchstaben aus einem Beutel mit den Vokalen a, e, i, o und u.", 5, "a, e, i, o und u"]],
  s: (n, how) => { if (how[0] !== "T") return `Die möglichen Ergebnisse sind ${how}: <b>${n}</b>.`; const [t, m] = how.slice(1).split("|"); return `Wir machen eine Tabelle mit ${t}: ${m} = <b>${n}</b> Felder. Jedes Feld ist ein mögliches Ergebnis.`; },
  bolas: [n => `Du ziehst eine Kugel aus einem Beutel mit ${qty(n, "Kugel", "d")}, die von 1 bis ${n} nummeriert sind.`, n => `Du wählst zufällig ein Kind aus einer Klasse mit ${qty(n, "Kind", "d")}.`, n => `Du ziehst eine Karte aus einem Stapel mit ${n} verschiedenen Karten.`],
  bolas_s: n => `Alle ${n} können herauskommen: Es gibt <b>${n}</b> mögliche Ergebnisse.`,
};
const kugeln = (n, c) => DE.np("Kugel", { n, adj: c, c: "d", word: true });
S.SU = {
  q: s => `Ist dieses Ereignis sicher, möglich oder unmöglich? <i>${s}</i>`,
  tipos: ["Sicher", "Möglich", "Unmöglich"],
  col: ["rot", "blau", "grün", "gelb"],
  bolsa: (a, c0, b, c1) => `einem Beutel mit ${kugeln(a, c0)} und ${kugeln(b, c1)}`,
  una: c => `eine ${c}e Kugel`,
  oo: (c0, c1) => `eine ${c0}e oder eine ${c1}e Kugel`,
  saca: (bolsa, w) => `Du ziehst aus ${bolsa} ${w}.`,
  bs: [
    (c0, c1) => `Im Beutel ist mindestens eine ${c0}e Kugel, aber es gibt auch ${c1}e. Es kann eintreten oder auch nicht: Das Ereignis ist <b>möglich</b>.`,
    (c0, c1, c2) => `Im Beutel ist keine ${c2}e Kugel. Das kann nie eintreten: Das Ereignis ist <b>unmöglich</b>.`,
    (c0, c1) => `Alle Kugeln sind ${c0} oder ${c1}. Das tritt immer ein: Das Ereignis ist <b>sicher</b>.`,
  ],
  items: [
    ["Du wirfst einen Würfel und bekommst eine Zahl, die kleiner als 7 ist.", 0], ["Morgen geht die Sonne im Osten auf.", 0], ["Du wirfst eine Münze und bekommst Kopf oder Zahl.", 0],
    ["Du wirfst einen Würfel und bekommst eine 6.", 1], ["Am nächsten Montag regnet es.", 1], ["Du wirfst einen Würfel und bekommst eine gerade Zahl.", 1],
    ["Du wirfst einen normalen Würfel und bekommst eine 7.", 2], ["Du wirfst eine einzige Münze einmal und bekommst Kopf und Zahl zugleich.", 2], ["Ein Tag hat 25 Stunden.", 2],
  ],
  s: ["Das tritt immer ein: Das Ereignis ist <b>sicher</b> (Wahrscheinlichkeit 1).", "Das kann eintreten oder auch nicht: Das Ereignis ist <b>möglich</b> (Wahrscheinlichkeit zwischen 0 und 1).", "Das kann nie eintreten: Das Ereignis ist <b>unmöglich</b> (Wahrscheinlichkeit 0)."],
};

DE.wrap(S);
})();
