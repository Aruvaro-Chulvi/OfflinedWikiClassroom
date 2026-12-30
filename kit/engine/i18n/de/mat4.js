/* WikiAula — Texte von gen/mat4.js (Mathematik, Klasse 4; einige Generatoren auch in Klasse 5), auf Deutsch.
   Vollständig: zuerst die Generatoren, die auch Mathematik 5 benutzt, dann die übrigen von Klasse 4.
   Neue Schlüssel vor DE.wrap(S) ergänzen. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m4 = G.m4 || {};
const DE = window.WA.I18N.de.gram;
const { qty, v: vb, times, cap } = DE;
const semi = s => String(s).replace(/, /g, "; ");
Object.assign(S, {
  pos: ["Einer", "Zehner", "Hunderter", "Tausender", "Zehntausender", "Hunderttausender", "Millionen"],
  // m4.valorpos
  desc_q: p => `Welche Zahl ist <b>${p}</b>?`,
  desc_s: n => `Wir addieren die Werte der Ziffern: <b>${n}</b>.`,
  desc2_q: (n, pos) => `Welche Ziffer steht in der Zahl <b>${n}</b> an der Stelle der ${pos}?`,
  desc2_s: (n, pos, d, v) => `Wir zählen die Stellen von rechts: In ${n} steht an der Stelle der ${pos} die <b>${d}</b>${d ? ` (sie hat den Wert ${v})` : ""}.`,
  // m4.aprox
  redp: ["", "", "", "Tausender", "Zehntausender", "Hunderttausender"],
  red_q: (n, p) => `Runde <b>${n}</b> auf ${p}.`,
  red_s: (pos, look, up, r) => `Wir schauen auf die Ziffer an der Stelle der ${pos}: Es ist die ${look}. ${up ? "Sie ist 5 oder größer, also runden wir auf" : "Sie ist kleiner als 5, also runden wir ab"}. Ab dieser Stelle schreiben wir nur noch Nullen: <b>${r}</b>.`,
  // m4.equiv
  eq_q: e => `Ergänze so, dass die Brüche gleichwertig sind: <b>${e}</b>`,
  eq_s: (a, b, k) => `Wir erweitern mit ${k}, das heißt, wir multiplizieren Zähler und Nenner mit ${k}: ${a}/${b} = <b>${a * k}/${b * k}</b>.`,
  eq2_s: (a, b, k) => `Wir kürzen mit ${k}, das heißt, wir dividieren Zähler und Nenner durch ${k}: ${a}/${b} = <b>${a / k}/${b / k}</b>.`,
  eq3_q: f => `Welcher Bruch ist gleichwertig zu <b>${f}</b>?`,
  // m4.fracnum
  objs: [["Kinder"], ["Bücher"], ["Euro"], ["Kilometer"]],
  fn_q: (n, d, N) => `Berechne <b>${n}/${d} von ${N}</b>.`,
  fn2_q: (N, obj, n, d) => `Wie ${obj === "Euro" ? "viel" : "viele"} ${obj} sind ${n}/${d} von ${N} ${{ Kinder: "Kindern", Bücher: "Büchern", Kilometer: "Kilometern" }[obj] || obj}?`,
  fn_s: (N, d, p, n, r) => n === 1 ? `Wir dividieren durch den Nenner: ${N} : ${d} = <b>${r}</b>.` : `Wir dividieren durch den Nenner: ${N} : ${d} = ${p}. Dann multiplizieren wir mit dem Zähler: ${p} · ${n} = <b>${r}</b>.`,
  // m4.leerdec
  decp: ["Zehntel", "Hundertstel"],
  decp_o: ["Einer", "Zehntel", "Hundertstel"],
  dv_q: (x, d) => `An welcher Stelle steht die Ziffer <b>${d}</b> in der Zahl <b>${x}</b>?`,
  dv_s: (d, p) => `Die erste Stelle nach dem Komma sind die Zehntel, die zweite die Hundertstel. Die ${d} steht an der Stelle der <b>${p}</b>.`,
  dw_s: x => `Hundertstel brauchen zwei Stellen nach dem Komma: <b>${x}</b>.`,
  dw2_q: (e, c) => `Schreibe mit Ziffern: <b>${e} ${vb(e, "Ganzes", "Ganze")} und ${c} Hundertstel</b>.`,
  dc_q: (a, b) => `Wähle das richtige Zeichen: <b>${a} ☐ ${b}</b>`,
  dc_s: (a, b, k) => `Wir vergleichen zuerst die Zahlen vor dem Komma, dann die Zehntel und dann die Hundertstel (du darfst Nullen anhängen: 3,5 = 3,50). <b>${a} ${[">", "&lt;", "="][k]} ${b}</b>.`,
  // m4.dinero
  ti_q: (a, b, c) => `Im Schreibwarenladen kaufen wir einen Rucksack für ${a} €, ein Mäppchen für ${b} € und ein Heft für ${c} €. Wie viel Euro bezahlen wir?`,
  ti_s: t => `Wir addieren und schreiben dabei Komma unter Komma: <b>${t} €</b>.`,
  vu_q: (p, pay) => `Ein Spiel kostet ${p} €. Wir bezahlen mit einem ${pay}-Euro-Schein. Wie viel Euro bekommen wir zurück?`,
  vu_s: (pay, p, r) => `${pay} − ${p} = ${r}, also <b>${r} €</b>.`,
  ud_q: (n, p) => `Eine Eintrittskarte kostet ${p} €. Wie viel Euro kosten ${n} Eintrittskarten?`,
  ud_s: (n, p, r) => `${n} · ${p} = ${r}, also <b>${r} €</b>.`,
  // m4.angulos
  ang_q: d => `Was für ein Winkel ist ein Winkel von <b>${d}°</b>?`,
  ang_o: ["Spitzer Winkel", "Rechter Winkel", "Stumpfer Winkel", "Gestreckter Winkel"],
  ang_s: [() => `Er ist kleiner als 90°: ein <b>spitzer Winkel</b>.`, () => `Er ist genau 90° groß: ein <b>rechter Winkel</b>.`, () => `Er ist größer als 90° und kleiner als 180°: ein <b>stumpfer Winkel</b>.`, () => `Er ist 180° groß, also eine halbe Drehung: ein <b>gestreckter Winkel</b>.`],
  comp_q: a => `Wie viel Grad fehlen einem Winkel von ${a}° bis zum rechten Winkel?`,
  comp_s: (a, r) => `Ein rechter Winkel hat 90°: 90° − ${a}° = <b>${r}°</b>.`,
  supl_q: a => `Wie viel Grad fehlen einem Winkel von ${a}° bis zum gestreckten Winkel?`,
  supl_s: (a, r) => `Ein gestreckter Winkel hat 180°: 180° − ${a}° = <b>${r}°</b>.`,
  // m4.area
  ar_q: "Jedes Kästchen ist 1 cm² groß. Wie groß ist der Flächeninhalt der blauen Figur in cm²?",
  ar_s: (n, m) => m ? `Es ist ein Rechteck: ${m} = ${n}, also <b>${n} cm²</b>. (Du kannst die Kästchen auch zählen.)` : `Wir zählen die blauen Kästchen: Es sind ${n}, also <b>${n} cm²</b>.`,
  arr_q: (l, w) => `Ein Rechteck ist ${l} cm lang und ${w} cm breit. Wie groß ist sein Flächeninhalt in cm²?`,
  arr_s: (l, w, r) => `Flächeninhalt = Länge · Breite = ${l} · ${w} = ${r}, also <b>${r} cm²</b>.`,
  // m4.cuerpos (cp_nom: Reihenfolge wie BODIES in gen/mat4.js)
  cp_w: ["Flächen", "Ecken", "Kanten"],
  cp_nom: ["ein Würfel", "ein dreiseitiges Prisma", "ein quadratisches Prisma", "eine quadratische Pyramide", "eine dreiseitige Pyramide", "ein sechsseitiges Prisma", "eine sechsseitige Pyramide"],
  cp_q: (w, n) => `Wie viele <b>${w}</b> hat ${n}?`,
  cp_s2: (name, k, tipo, n, v) => {
    const base = { 3: "ein Dreieck", 4: "ein Quadrat", 6: "ein Sechseck" }[n], pre = tipo === "cubo" ? "Der Würfel ist ein Prisma mit quadratischer Grundfläche (4 Seiten)." : `Die Grundfläche ist ${base} (${n} Seiten).`;
    const r = `<b>${v[k]} ${["Flächen", "Ecken", "Kanten"][k]}</b>`;
    const P = [`Grund- und Deckfläche und ${n} Seitenflächen: 2 + ${n} = ${v[k]}, also ${r}`, `Oben und unten je ${n} Ecken: ${n} + ${n} = ${v[k]}, also ${r}`, `Oben und unten je ${n} Kanten und ${n} Kanten dazwischen: ${n} + ${n} + ${n} = ${v[k]}, also ${r}`];
    const Y = [`1 Grundfläche und ${n} Dreiecke: 1 + ${n} = ${v[k]}, also ${r}`, `${n} Ecken an der Grundfläche und die Spitze: ${n} + 1 = ${v[k]}, also ${r}`, `${n} Kanten an der Grundfläche und ${n} Kanten, die zur Spitze führen: ${n} + ${n} = ${v[k]}, also ${r}`];
    return `${pre} ${(tipo === "piramide" ? Y : P)[k]}.`;
  },
  cr_q: "Ist das ein eckiger Körper (Polyeder), der nur ebene Flächen hat, oder ein runder Körper mit einer gekrümmten Fläche?",
  cr_o: ["Eckiger Körper (Polyeder)", "Runder Körper"],
  cr_s: ["Alle Flächen sind eben: Es ist ein <b>eckiger Körper (Polyeder)</b>.", "Mindestens eine Fläche ist gekrümmt: Es ist ein <b>runder Körper</b>."],
  // m4.media: [Kontext, kleinster Wert, größter Wert]
  media_ctx: [["Punkte eines Kindes in mehreren Tests (höchstens 10)", 3, 10, ["Punkte", "Punkt"]], ["Tore einer Fußballmannschaft in mehreren Spielen", 0, 6, ["Tore", "Tor"]],
    ["Bücher, die einige Kinder in diesem Schuljahr gelesen haben", 1, 15, ["Bücher", "Buch"]], ["Höchsttemperaturen an mehreren Frühlingstagen in °C", 12, 28, ["°C"]],
    ["Punkte einer Basketballmannschaft in mehreren Spielen", 50, 95, ["Punkte"]], ["Alter einiger Cousins und Cousinen in Jahren", 2, 14, ["Jahre", "Jahr"]]],
  media_q: (c, d) => `${c}: ${semi(d)}. Wie groß ist der Durchschnitt (Mittelwert)?`,
  media_s: (sum, t, n, m, u) => `Wir addieren alle Werte und dividieren durch ihre Anzahl: (${sum}) : ${n} = ${t} : ${n} = <b>${m} ${m === 1 && u[1] || u[0]}</b>.`,
});
// m4.coordenadas
const ORT = { Brunnen: "m", Kiosk: "m", Schatz: "m", Baum: "m", Bank: "f" };
const kn = n => qty(n, "Kästchen");
S.CO = {
  pt: (x, y) => `(${x} | ${y})`,
  sitios: Object.keys(ORT),
  coord_q: s => `Sieh dir den Plan des Parks an. Welche Koordinaten hat ${ORT[s] === "f" ? "die" : "der"} <b>${s}</b>?`,
  coord_s: (s, x, y) => `Von (0 | 0) ${ORT[s] === "f" ? "zur" : "zum"} ${s} gehen wir ${kn(x)} nach rechts und ${kn(y)} nach oben: <b>(${x} | ${y})</b>. Zuerst kommt die Zahl für rechts, dann die Zahl für oben.`,
  hay_q: p => `Sieh dir den Plan des Parks an. Was befindet sich am Punkt <b>${p}</b>?`,
  hay_s: (x, y, s) => `Von (0 | 0) aus gehen wir ${kn(x)} nach rechts und ${kn(y)} nach oben. Bei (${x} | ${y}) ist ${ORT[s] === "f" ? "die" : "der"} <b>${s}</b>. Achtung: (${y} | ${x}) ist ein anderer Punkt!`,
  mueve_q: (x, y, p, q) => `Du stehst auf dem Punkt (${x} | ${y}). Du gehst ${kn(p)} nach rechts und ${kn(q)} nach oben. Auf welchem Punkt stehst du jetzt?`,
  mueve_s: (x, y, p, q, ex, ey) => `Schritte nach rechts addieren wir zur ersten Zahl: ${x} + ${p} = ${ex}. Schritte nach oben addieren wir zur zweiten Zahl: ${y} + ${q} = ${ey}. Du stehst auf <b>(${ex} | ${ey})</b>.`,
};
// m4.decleer
S.DL = {
  dw_s: (e, c, d, u, x) => `Vor dem Komma ${vb(e, "steht 1 Ganzes", `stehen ${e} Ganze`)}. ${c} Hundertstel sind ${d} Zehntel und ${u} Hundertstel: Nach dem Komma kommen zuerst die Zehntel (${d}) und dann die Hundertstel (${u}). <b>${x}</b>.`,
  igual_s: (a, b, t) => `${a} und ${b} haben dieselbe Zahl vor dem Komma. ${t} Zehntel sind ${t}0 Hundertstel. Eine Null am Ende der Nachkommastellen ändert die Zahl nicht: <b>${a} = ${b}</b>.`,
  ent_s: (a, b, ea, eb, s) => `Wir vergleichen zuerst die Zahlen vor dem Komma: ${ea} ${s} ${eb}. Damit sind wir schon fertig, auch wenn eine Zahl mehr Ziffern hat: <b>${a} ${s} ${b}</b>.`,
  dec_s: (e, da, db, a, b, s) => `Vor dem Komma steht bei beiden ${e}. Wir vergleichen die Zehntel: ${da[0]} und ${db[0]}.${da[0] !== db[0] ? "" : ` Sie sind gleich, also vergleichen wir die Hundertstel: ${da[1]} und ${db[1]}.`} Also ist <b>${a} ${s} ${b}</b>. (Tipp: Schreibe beide Zahlen mit zwei Nachkommastellen.)`,
};
// m4.series
const abs = Math.abs;
const op = d => d > 0 ? "+" : "−";
const rul = d => `${d > 0 ? "addiere" : "subtrahiere"} ${abs(d)}`;
S.SE = {
  sig_q: s => `Welche Zahl kommt in der Zahlenfolge <b>${semi(s)}; …</b> als Nächstes?`,
  falta_q: s => `Welche Zahl fehlt in der Zahlenfolge <b>${semi(s)}</b>?`,
  regla_q: s => `Welche Regel hat die Zahlenfolge <b>${semi(s)}; …</b>?`,
  ar_s: (s, d, last, r) => `Von ${s[0]} zu ${s[1]}, von ${s[1]} zu ${s[2]} und von ${s[2]} zu ${s[3]} ist der Schritt immer ${op(d)}${abs(d)}. Die Regel heißt: ${rul(d)}. ${last} ${op(d)} ${abs(d)} = <b>${r}</b>.`,
  mul_s: (s, m, last, r) => `Es wird nicht immer dieselbe Zahl addiert. Wir probieren es mit Multiplizieren: ${s[0]} · ${m} = ${s[1]}, ${s[1]} · ${m} = ${s[2]}, ${s[2]} · ${m} = ${s[3]}. Die Regel heißt: multipliziere mit ${m}. ${last} · ${m} = <b>${r}</b>.`,
  falta_s: (s, j, d) => { const [x, y] = j === 1 ? [s[2], s[3]] : [s[j - 2], s[j - 1]]; return `Von ${x} zu ${y} ist der Schritt ${op(d)}${abs(d)}. Die Regel heißt: ${rul(d)}. ${s[j - 1]} ${op(d)} ${abs(d)} = <b>${s[j]}</b>. Probe: ${s[j]} ${op(d)} ${abs(d)} = ${s[j + 1]} ✔`; },
  rsum: d => `Addiere ${d}`, rres: d => `Subtrahiere ${d}`, rmul: m => `Multipliziere mit ${m}`,
  rsum_s: (s, d) => `Von ${s[0]} zu ${s[1]} ist der Schritt ${op(d)}${abs(d)} und von ${s[1]} zu ${s[2]} auch: Die Zahlen werden immer um gleich viel ${d > 0 ? "größer" : "kleiner"}. Die Regel heißt: <b>${rul(d)}</b>.`,
  rmul_s: (s, m) => `Der Schritt von ${s[0]} zu ${s[1]} ist nicht so groß wie der von ${s[1]} zu ${s[2]}: Es wird nicht immer dieselbe Zahl addiert. Aber ${s[0]} · ${m} = ${s[1]} und ${s[1]} · ${m} = ${s[2]}. Die Regel heißt: <b>multipliziere mit ${m}</b>.`,
  // [Ding, das Gezählte], Anzahl beim ersten, so viele kommen jedes Mal dazu
  crece: [[["Tisch", "Stuhl"], 4, 2], [["Dreieck", "Streichholz|n|Streichhölzer"], 3, 2], [["Quadrat", "Streichholz|n|Streichhölzer"], 4, 3], [["Waggon", "Rad"], 6, 4]],
  crece_q: ([u, c], f, s, n) => `Bei ${qty(1, u, "d")} sind es ${qty(f, c)}, bei ${qty(2, u, "d")} ${f + s} und bei ${qty(3, u, "d")} ${f + 2 * s}. Es geht immer so weiter. Wie viele ${DE.noun(c, "pl")} sind es bei ${qty(n, u, "d")}?`,
  crece_s: ([u, c], f, s, n) => `Mit ${DE.np(u, { det: "jeder", adj: "neu", c: "d" })} kommen ${qty(s, c)} dazu. ${cap(DE.np(u, { det: "der", adj: "erst" }))} hat ${f}, danach kommen noch ${n} − 1 = ${n - 1} ${DE.noun(u, "pl")}: ${f} + ${n - 1} · ${s} = ${f} + ${(n - 1) * s} = ${f + (n - 1) * s}, also <b>${qty(f + (n - 1) * s, c)}</b>.`,
};
// ═════ Klasse 4: die übrigen Generatoren ═════
const { np, noun, and } = DE;
const NB = "\u00a0";
const hm = (h, m) => `${h}:${String(m).padStart(2, "0")}`;
const uhr = (h, m) => `${hm(h, m)}${NB}Uhr`;
// «75 : 12 = 6 Rest 3», ohne Rest «72 : 12 = 6»
const divr = (n, c, q, r) => `${n} : ${c} = ${q}${r ? ` Rest ${r}` : ""}`;
const mix = (e, r, d) => `${e}${NB}${r}/${d}`;
const KG = k => [">", "&lt;", "="][k];
const stufen = k => ["", "eine Stufe", "zwei Stufen", "drei Stufen"][k];
Object.assign(S, {
  nombres: ["Lucia", "Hugo", "Sarah", "Leo", "Nora", "Matteo", "Alma", "Omar", "Ida", "Bruno", "Aylin", "Emre", "Linh", "Danilo"],
  // m4.millones
  valor_q: (n, d) => `Welchen Wert hat die Ziffer <b>${d}</b> in der Zahl <b>${n}</b>?`,
  valor_s: (d, pos, v) => `Die ${d} steht an der Stelle der ${pos}, also hat sie den Wert <b>${v}</b>.`,
  letras_q: w => `Schreibe mit Ziffern: <b>${w}</b>.`,
  letras2_q: n => `Wie liest man die Zahl <b>${n}</b>?`,
  letras_s: (w, n) => `Die Zahl <b>${n}</b> liest man <b>${w}</b>.`,
  // m4.romanos: parts [[Wert, römisch, subtrahiert?], …] nach Stellen
  rom_q: r => `Welche Zahl ist <b>${r}</b>?`,
  rom2_q: n => `Schreibe <b>${n}</b> als römische Zahl.`,
  rom_hint: "Benutze die Buchstaben I, V, X, L, C, D und M.",
  rom_s: (r, n, parts) => {
    const sub = parts.filter(p => p[2]).map(([v, ro]) => { const u = 10 ** (String(v).length - 1); return `${ro} = ${v / u === 4 ? 5 * u : 10 * u} − ${u} = ${v}`; });
    if (parts.length === 1) return sub.length ? `Steht ein kleineres Zeichen vor einem größeren, subtrahieren wir es: ${sub[0]}. Also ist <b>${r} = ${n}</b>.` : `Wir addieren die Werte der Buchstaben: <b>${r} = ${n}</b>.`;
    return `Wir zerlegen die Zahl nach Stellen: ${parts.map(p => p[1]).join(" + ")} = ${parts.map(p => p[0]).join(" + ")} = <b>${n}</b>.${sub.length ? ` (Steht ein kleineres Zeichen vor einem größeren, subtrahieren wir es: ${sub.join("; ")}.)` : ""}`;
  },
  rom2_s: (r, n, parts) => {
    const piece = ([v, ro, s]) => { if (!s) return `${v} = ${ro}`; const u = 10 ** (String(v).length - 1); return `${v} = ${v / u === 4 ? 5 * u : 10 * u} − ${u} = ${ro}`; };
    return parts.length === 1 ? `${piece(parts[0]).slice(0, -r.length)}<b>${r}</b>.` : `Wir zerlegen die Zahl nach Stellen: ${n} = ${parts.map(p => p[0]).join(" + ")}.<br>${parts.map(piece).join("; ")}.<br>Wir setzen die Teile zusammen: <b>${r}</b>.`;
  },
  op_q: e => `Berechne <b>${e}</b>.`,
  // m4.mult3: in einer Zeile, zuerst die Ziffer mit dem höchsten Stellenwert (rows kommt von den Einern an)
  mult_s: (top, bot, rows, r, sw, N) => {
    const ST = ["Einer", "Zehner", "Hunderter"], ln = rows.slice().reverse().map(([c, i, p]) => !c ? `${top} · 0 ${ST[i]} = 0: Diese Zeile lassen wir weg.` : i ? `${top} · ${c} ${ST[i]} = ${p / 10 ** i} ${ST[i]} = ${N(p)}` : `${top} · ${c} ${ST[i]} = ${N(p)}`);
    const sum = rows.filter(x => x[0]).reverse().map(x => N(x[2]));
    return `${sw ? `Tauschaufgabe: Wir rechnen ${top} · ${bot}, dann brauchen wir weniger Zeilen.<br>` : ""}${ln.join("<br>")}<br>${sum.length > 1 ? `Wir addieren die Teilprodukte: ${sum.join(" + ")} = <b>${N(r)}</b>.` : `Ergebnis: <b>${N(r)}</b>.`}`;
  },
  // m4.jerarquia
  jer_q: e => `Berechne <b>${e}</b>.`,
  jer_s: (pasos, r, par) => `${par ? "Klammer zuerst" : "Punkt vor Strich"}: ${pasos} = <b>${r}</b>.`,
  JE: {
    lead: { md: "Punkt vor Strich", par: "Klammer zuerst", lr: "Hier wird nur addiert und subtrahiert, also rechnen wir von links nach rechts",
      mdlr: "Punkt vor Strich, dann von links nach rechts", pmd: "Klammer zuerst, dann Punkt vor Strich", mdiz: "Hier wird nur multipliziert und dividiert, also rechnen wir von links nach rechts" },
    s: (k, st) => `${S.JE.lead[k]}:<br>${st.slice(0, -1).join("<br>")}${st.length > 1 ? "<br>" : ""}${st[st.length - 1].replace(/= (\d+)$/, "= <b>$1</b>")}.`,
  },
  // m4.combinados, m4.dospasos
  cb_q: [
    (N, n, p, m, q) => `${N} kauft ${n} Bücher für je ${p} € und ${m} Hefte für je ${q} €. Wie viel Euro kostet alles zusammen?`,
    (c, per, v) => `Ein Laden bekommt ${c} Kisten mit je ${per} Flaschen und verkauft ${v} Flaschen. Wie viele Flaschen sind noch da?`,
    (N, d, s) => `${N} liest jeden Tag ${d} Minuten. Wie viele Minuten sind das in ${s} Wochen?`,
    (t, p, e) => `Eine Gruppe hat ${t} € für einen Ausflug. Sie kauft ${p} Eintrittskarten für je ${e} €. Wie viel Euro bleiben übrig?`],
  cb_s: [
    (n, p, m, q, a, b, t) => `Bücher: ${n} · ${p} € = ${a} €. Hefte: ${m} · ${q} € = ${b} €. Zusammen: ${a} € + ${b} € = <b>${t} €</b>.`,
    (c, per, t, v, r) => `Alle Flaschen: ${c} · ${per} = ${t}. Nach dem Verkauf: ${t} − ${v} = ${r}, also <b>${qty(r, "Flasche")}</b>.`,
    (d, w, s, r) => `In einer Woche: ${d} · 7 = ${w} Minuten. In ${s} Wochen: ${w} · ${s} = <b>${r} Minuten</b>.`,
    (p, e, g, t, r) => `Eintrittskarten: ${p} · ${e} € = ${g} €. Übrig: ${t} € − ${g} € = <b>${r} €</b>.`],
  // m4.div2, m4.div2c: in einer Zeile, mit Überschlag (Einer abdecken), Produkt und Subtraktion
  div_q: (D, d) => `Rechne schriftlich: <b>${D} : ${d}</b>.`,
  div_f: ["Quotient", "Rest"],
  div_s: (D, d, q, r, steps, N) => {
    const ln = steps.map((s, j) => {
      const head = s.k === "toma" ? `${s.short !== null ? `${s.short} ist kleiner als ${d}, also beginnen wir mit ${N(s.cur)}.` : `Wir beginnen mit ${N(s.cur)}.`}` : `Wir holen die ${steps[j - 1].next} herunter: ${N(s.cur)}.`;
      if (s.cero) return `${head} ${d} passt nullmal in ${N(s.cur)}: Wir schreiben <b>0</b> ins Ergebnis.`;
      const t = `Überschlag mit abgedeckten Einern: ${s.lo} passt ${times(s.t0)} in ${N(s.hi)}.${s.t0 >= 10 ? " Mehr als 9 geht nicht, also probieren wir 9." : ""}`;
      const ok = `${d} passt ${times(s.q)} in ${N(s.cur)}: ${s.q} · ${d} = ${N(s.p)}. ${N(s.cur)} − ${N(s.p)} = ${s.rest}.`;
      if (s.start === s.q) return `${head} ${t} ${ok}`;
      const bad = `${s.start} · ${d} = ${N(d * s.start)} ist zu viel${s.start - s.q > 1 ? `, und auch ${s.q + 1} · ${d} = ${N(d * (s.q + 1))} ist noch zu viel` : ""}.`;
      return `${head} ${t} ${bad} ${ok}`;
    });
    return `${ln.join("<br>")}<br>${N(D)} : ${d} = <b>${q}${r ? ` Rest ${r}` : ""}</b>${r ? "" : " (der Rest ist 0)"}. Probe: ${q} · ${d}${r ? ` + ${r}` : ""} = ${N(D)} ✔`;
  },
  // m4.propdiv
  pd_q0: (D, d, q, D2, d2) => `Du weißt: ${D} : ${d} = ${q}. Wie viel ist dann <b>${D2} : ${d2}</b>?`,
  pd_s0: (m, q) => `Dividend und Divisor wurden beide mit ${m} multipliziert. Der Quotient bleibt dabei gleich: <b>${q}</b>.`,
  pd_s1: (f, r) => `Beim Dividieren durch ${f} streichen wir am Ende ${f === 10 ? "eine Null" : "zwei Nullen"}: <b>${r}</b>.`,
  pd_q2: (d, q, r) => `Bei einer Division ist der Divisor ${d}, der Quotient ${q} und der Rest ${r}. Wie heißt der Dividend?`,
  pd_s2: (d, q, r, D) => `Die Probe hilft: Dividend = Divisor · Quotient + Rest = ${d} · ${q} + ${r} = ${d * q} + ${r} = <b>${D}</b>.`,
  pd_s3: (z, D2, b, r, d, D) => `Am Ende von ${D} und von ${d} stehen Nullen. Wir streichen bei beiden Zahlen ${z === 1 ? "eine Null" : "zwei Nullen"}, das heißt, wir dividieren beide durch ${z === 1 ? 10 : 100}. Es bleibt ${D2} : ${b} = <b>${r}</b>.`,
  // m4.probdiv
  bus_q: (n, c) => `${n} Kinder machen einen Ausflug mit Bussen. In jedem Bus sind ${c} Plätze. Wie viele Busse brauchen sie mindestens?`,
  bus_s: (n, c, q, r, b) => `${divr(n, c, q, r)}. ${r ? `Mit ${qty(q, "Bus", "d")} ${vb(r, "bleibt 1 Kind", `bleiben ${r} Kinder`)} ohne Platz. Sie brauchen einen Bus mehr, also <b>${qty(b, "Bus")}</b>.` : `Alle Plätze sind besetzt: Sie brauchen <b>${qty(b, "Bus")}</b>.`}`,
  cajas_q: (n, per) => `Wir legen ${n} Eier in Eierkartons. In jeden Karton passen ${per} Eier. Wie viele Kartons werden ganz voll?`,
  cajas_s: (n, per, q, r) => `${divr(n, per, q, r)}. Es ${vb(q, "wird", "werden")} <b>${qty(q, "Karton")}</b> ganz voll${r ? `, und ${vb(r, "1 Ei bleibt", `${r} Eier bleiben`)} übrig` : ""}.`,
  precio_q: (t, p) => `Wir kaufen für ${t} € mehrere T-Shirts. Jedes kostet ${p} €, und es bleibt kein Geld übrig. Wie viele T-Shirts sind es?`,
  precio_s: (t, p, r) => `${t} : ${p} = ${r}, also <b>${qty(r, "T-Shirt")}</b>.`,
  PV: {
    precio_s: (t, p, m) => `Wir teilen auf: Wie oft passen ${p} € in ${t} €? ${t} : ${p} = ${m}, also <b>${qty(m, "T-Shirt")}</b>. Probe: ${m} · ${p} = ${t} ✔`,
    max_q: (t, p) => `Du hast ${t} € und kaufst möglichst viele T-Shirts für je ${p} €. Wie viele T-Shirts kaufst du?`,
    max_s: (t, p, m, r) => `${divr(t, p, m, r)}. Die übrigen ${r} € reichen nicht für ein weiteres T-Shirt: Du kaufst <b>${qty(m, "T-Shirt")}</b>.`,
    cuerda_q: (n, t) => `Ein Seil ist ${n} m lang. Wir schneiden davon möglichst viele Stücke ab, die je ${t} m lang sind. Wie viele Meter Seil bleiben übrig?`,
    cuerda_s: (n, t, q, r) => `${divr(n, t, q, r)}. Wir bekommen ${q} Stücke. Gefragt ist aber, was übrig bleibt, also der Rest: <b>${r} m</b>. Probe: ${q} · ${t} + ${r} = ${n} ✔`,
    rep: [["Sticker", "Freund"], ["Murmel", "Kind"], ["Perle", "Kind"], ["Bonbon", "Cousin|m|Cousins|Cousins"]],
    rep_q: (n, c, k, w) => `${qty(n, c)} werden gerecht an ${qty(k, w, "a")} verteilt. Wie viele ${noun(c, "pl")} bekommt ${np(w, { det: "jeder" })}?`,
    rep_s: (n, k, q, r, c) => `Wir verteilen und suchen, wie viel jeder bekommt: ${divr(n, k, q, r)}. Jeder bekommt <b>${qty(q, c)}</b>.${r ? ` (${qty(r, c)} ${vb(r, "bleibt", "bleiben")} übrig. Das reicht nicht mehr für alle.)` : ""}`,
  },
  // m4.compfr, m4.sumafr
  cf_q: (a, b, c, d) => `Wähle das richtige Zeichen: <b>${a}/${b} ☐ ${c}/${d}</b>`,
  cf_s1: (a, b, c, k) => `Die Nenner sind gleich, also vergleichen wir die Zähler: <b>${a}/${b} ${KG(k)} ${c}/${b}</b>.`,
  cf_s2: (a, b, c, d, m, l, r, k) => `Wir bringen beide Brüche auf den gemeinsamen Nenner ${m}: ${a}/${b} = ${l}/${m} und ${c}/${d} = ${r}/${m}. Es gilt ${l} ${KG(k)} ${r}, also ist <b>${a}/${b} ${KG(k)} ${c}/${d}</b>.`,
  frac_hint: "Schreibe den Bruch mit einem Schrägstrich, zum Beispiel 7/5.",
  sf_s: (a, b, d, n, add) => `Die Nenner sind gleich: Wir ${add ? "addieren" : "subtrahieren"} die Zähler, und der Nenner bleibt. ${a} ${add ? "+" : "−"} ${b} = ${n}, also ist das Ergebnis <b>${n}/${d}</b>.`,
  // m4.mixtos
  mx_q: (n, d) => `Schreibe <b>${n}/${d}</b> als gemischte Zahl. Wie viele Ganze sind es, und welcher Zähler steht über dem Nenner ${d}?`,
  mx_f: ["Ganze", "Zähler"],
  mx_s: (n, d, e, r) => `${divr(n, d, e, r)}: Der Quotient gibt die Ganzen an, der Rest ist der neue Zähler. Also ist ${n}/${d} = <b>${mix(e, r, d)}</b>.`,
  mx2_q: (e, r, d) => `Schreibe die gemischte Zahl <b>${mix(e, r, d)}</b> als Bruch.`,
  mx2_s: (e, d, r, n) => `Ein Ganzes sind ${d}/${d}. Wir rechnen ${e} · ${d} + ${r} = ${n}, also ist das Ergebnis <b>${n}/${d}</b>.`,
  // m4.decimas, m4.fracdec
  grid_q: "Das große Quadrat besteht aus 100 Kästchen. Welche Dezimalzahl gehört zum blauen Teil?",
  grid_s: (n, x) => `Von 100 Kästchen ${vb(n, "ist 1", `sind ${n}`)} blau: ${n} Hundertstel = <b>${x}</b>.`,
  fd_q: (n, d) => `Schreibe als Dezimalzahl: <b>${n}/${d}</b>.`,
  fd_s: (n, d, x) => `${d === 10 ? "Zehntel: eine Stelle" : "Hundertstel: zwei Stellen"} nach dem Komma. ${n}/${d} = <b>${x}</b>.`,
  df_q: x => `Schreibe <b>${x}</b> als Bruch mit dem Nenner 100.`,
  df_s: (x, n) => `Die Zahl ${x} hat ${n} Hundertstel: <b>${n}/100</b>.`,
  dw_q: x => `Schreibe die Zahl <b>${x}</b> (mit Komma).`,
  // m4.sumadec
  sd_s: (add, r) => `Wir schreiben die Zahlen untereinander, Komma unter Komma, und ${add ? "addieren" : "subtrahieren"} wie gewohnt. Das Komma kommt im Ergebnis an dieselbe Stelle: <b>${r}</b>.`,
  // spaltenweise wie in der Lektion, in Hundertsteln: Addition mit Übertrag, Subtraktion mit Entbündeln
  SD: {
    s: (add, A, B, Rr, pad) => {
      const f = v => `${Math.floor(v / 100)},${String(v % 100).padStart(2, "0")}`, dg = (v, i) => Math.floor(v / 10 ** i) % 10;
      const nom = ["Hundertstel", "Zehntel", "Einer", "Zehner", "Hunderter"], ncol = Math.max(String(Math.max(A, B)).length, 3);
      const L = [`${pad ? "Wir ergänzen Nullen und schreiben" : "Wir schreiben"} Komma unter Komma: ${f(A)} ${add ? "+" : "−"} ${f(B)}`];
      if (add) {
        let c = 0;
        for (let i = 0; i < ncol; i++) { const a = dg(A, i), b = dg(B, i), s = a + b + c; L.push(`${nom[i]}: ${a} + ${b}${c ? " + 1" : ""} = ${s}${s >= 10 ? `. Wir schreiben ${s - 10} und übertragen 1` : ""}`); c = s >= 10 ? 1 : 0; }
        if (c) L.push(`${nom[ncol]}: Hier steht nur der Übertrag 1`);
      } else {
        const T = Array.from({ length: ncol }, (_, i) => dg(A, i));
        for (let i = 0; i < ncol; i++) {
          const b = dg(B, i);
          if (i > 2 && !T[i] && !b) continue;
          if (T[i] >= b) { L.push(`${nom[i]}: ${T[i]} − ${b} = ${T[i] - b}`); continue; }
          let j = i + 1; while (!T[j]) j++;
          const way = []; for (let k = j; k > i; k--) way.push(`1 ${nom[k]} in 10 ${nom[k - 1]}`);
          const old = T[i];
          T[j]--; for (let k = j - 1; k > i; k--) T[k] = 9; T[i] += 10;
          L.push(`${nom[i]}: ${old} − ${b} geht nicht. Wir entbündeln ${way.length > 1 ? "der Reihe nach " : ""}${and(way)}: ${T[i]} − ${b} = ${T[i] - b}`);
        }
      }
      return `${L.join("<br>")}<br>Das Komma steht im Ergebnis unter den anderen Kommas: <b>${f(Rr)}</b>.`;
    },
  },
  // m4.longitud, m4.masacap (jede Stufe: 10)
  cv_q: (v, a, b) => `Rechne <b>${v} ${a}</b> in <b>${b}</b> um.`,
  cv_s: (a, b, f, mul, v, r) => `Von ${a} zu ${b} ${mul ? "multiplizieren wir mit" : "dividieren wir durch"} ${f} (jede Stufe der Einheitentreppe bedeutet 10): ${v} ${a} = <b>${r} ${b}</b>.`,
  // m4.convlong, m4.convmasa
  cv4_s: (a, b, k, down, chain, f, v, r) => `Von ${a} zu ${b} geht es auf der Einheitentreppe ${stufen(k)} nach ${down ? "unten" : "oben"} (${chain}): Wir ${down ? "multiplizieren mit" : "dividieren durch"} ${k > 1 ? `${Array(k).fill(10).join(" · ")} = ` : ""}${f}. ${v} ${down ? "·" : ":"} ${f} = ${r}, also <b>${r} ${b}</b>.`,
  dos_q: (a, big, b, small) => `Rechne <b>${a} ${big} ${b} ${small}</b> in <b>${small}</b> um.`,
  dos_s: (a, big, b, small, f, A, r) => `Zuerst rechnen wir die größere Einheit um: ${a} ${big} = ${a} · ${f} ${small} = ${A} ${small}. Dann addieren wir: ${A} ${small} + ${b} ${small} = <b>${r} ${small}</b>.`,
  tkg_s: (down, a, A) => down ? `1 t = 1000 kg, also multiplizieren wir mit 1000: ${a} · 1000 = ${A}, also <b>${A} kg</b>.` : `1 t = 1000 kg, also dividieren wir durch 1000: ${A} : 1000 = ${a}, also <b>${a} t</b>.`,
  par_q: (n, small, big) => `Schreibe <b>${n} ${small}</b> in ${big} und ${small}.`,
  par_s: (n, small, big, f, q, qf, r) => `1 ${big} = ${f} ${small}. Wir zerlegen: ${n} ${small} = ${qf} ${small} + ${r} ${small} = <b>${q} ${big} ${r} ${small}</b>.`,
  recip: [["In einer Flasche"], ["In einem Krug"], ["In einem Kanister"]],
  vasos_q: (rec, l, v) => `${rec} ${vb(l, "ist 1 Liter", `sind ${l} Liter`)} Wasser. Wie viele Gläser mit je ${v} mL kannst du damit füllen?`,
  vasos_s: (l, ml, v, n) => `Wir rechnen in Milliliter um: ${l} L = ${l} · 1000 mL = ${ml} mL. ${ml} : ${v} = ${n}, also <b>${qty(n, "Glas")}</b>.`,
  // m4.tiempo
  tmin_q: (h, m) => `Wie viele Minuten sind <b>${h} h${m ? ` ${m} min` : ""}</b>?`,
  tmin_s: (h, m, r) => `1 Stunde hat 60 Minuten: ${h} · 60${m ? ` + ${m} = ${h * 60} + ${m}` : ""} = ${r}, also <b>${r} Minuten</b>.`,
  tseg_q: (m, s) => `Wie viele Sekunden sind <b>${m} min${s ? ` ${s} s` : ""}</b>?`,
  tseg_s: (m, s, r) => `1 Minute hat 60 Sekunden: ${m} · 60${s ? ` + ${s} = ${m * 60} + ${s}` : ""} = ${r}, also <b>${r} Sekunden</b>.`,
  thm_q: t => `Rechne <b>${t} Minuten</b> in Stunden und Minuten um.`,
  hm_f: ["Stunden", "Minuten"],
  thm_s: (t, h, m) => `Eine Stunde hat 60 Minuten: ${divr(t, 60, h, m)}. Das sind <b>${h} h${m ? ` ${m} min` : ""}</b>.`,
  tdur_q: (h1, m1, h2, m2) => `Ein Zug fährt um ${uhr(h1, m1)} ab und kommt um ${uhr(h2, m2)} an. Wie lange dauert die Fahrt?`,
  tdur_s: (h, m, h1, m1, h2, m2) => {
    const s = m1 ? h1 + 1 : h1, a = m1 ? 60 - m1 : 0, H = h2 - s, L = [];
    if (a) L.push(`Von ${uhr(h1, m1)} bis ${uhr(s, 0)}: ${a} min`);
    if (H) L.push(`Von ${uhr(s, 0)} bis ${uhr(h2, 0)}: ${H} h`);
    if (m2) L.push(`Von ${uhr(h2, 0)} bis ${uhr(h2, m2)}: ${m2} min`);
    const T = (x, y) => x && y ? `${x} h ${y} min` : x ? `${x} h` : `${y} min`;
    if (a && m2) L.push(a + m2 >= 60 ? `Minuten: ${a} + ${m2} = ${a + m2}, und ${a + m2} min = ${T(1, a + m2 - 60)}` : `Minuten: ${a} + ${m2} = ${a + m2}`);
    const mx = a && m2 && a + m2 >= 60 && H ? `${H} h + ${T(1, a + m2 - 60)} = ` : "";
    return `${L.join("<br>")}<br>Zusammen: ${mx}<b>${T(h, m)}</b>.`;
  },
  // m4.triangulos
  tri3_q: (a, b) => `Zwei Winkel eines Dreiecks sind ${a}° und ${b}° groß. Wie groß ist der dritte Winkel?`,
  tri3_s: (a, b, r) => `Die drei Winkel eines Dreiecks sind zusammen 180° groß: 180° − ${a}° − ${b}° = <b>${r}°</b>.`,
  tri_q: a => `Ein Dreieck hat die Winkel ${and(a.split(", "))}. Was für ein Dreieck ist das? Achte auf die Winkel.`,
  tri_o: ["Spitzwinkliges Dreieck", "Rechtwinkliges Dreieck", "Stumpfwinkliges Dreieck"],
  tri_s: ["Alle drei Winkel sind spitz: ein <b>spitzwinkliges Dreieck</b>.", "Ein Winkel ist ein rechter Winkel (90°): ein <b>rechtwinkliges Dreieck</b>.", "Ein Winkel ist stumpf (größer als 90°): ein <b>stumpfwinkliges Dreieck</b>."],
  trl_q: l => `Die Seiten eines Dreiecks sind ${and(l)} lang. Welche Bezeichnung passt am genauesten?`,
  trl_o: ["Gleichseitiges Dreieck", "Gleichschenkliges Dreieck", "Unregelmäßiges Dreieck"],
  trl_s: [L => `Wir vergleichen die Seiten: Alle drei sind ${L[0]} cm lang. Es ist ein <b>gleichseitiges Dreieck</b>.`,
    L => { const s = L.slice().sort((p, q) => p - q), eq = s[0] === s[1] ? s[0] : s[2], ot = s[0] === s[1] ? s[2] : s[0]; return `Wir vergleichen die Seiten: Zwei sind gleich lang (${eq} cm), die dritte nicht (${ot} cm). Es ist ein <b>gleichschenkliges Dreieck</b>.`; },
    L => `Wir vergleichen die Seiten: ${and(L.map(v => v + " cm"))}. Alle drei sind verschieden lang. Es ist ein <b>unregelmäßiges Dreieck</b>.`],
  // m4.cuadri
  cu_q: "Welche Bezeichnung passt <b>am genauesten</b> zu diesem Viereck?",
  cu_o: ["Quadrat", "Rechteck", "Raute", "Parallelogramm", "Trapez", "Allgemeines Viereck"],
  cu_s: ["Es hat 4 gleich lange Seiten und 4 rechte Winkel: ein <b>Quadrat</b>. (Es ist auch ein Rechteck und eine Raute, aber „Quadrat“ ist genauer.)", "Es hat 4 rechte Winkel, aber nicht alle Seiten sind gleich lang: ein <b>Rechteck</b>.", "Es hat 4 gleich lange Seiten, aber keine rechten Winkel: eine <b>Raute</b>.", "Gegenüberliegende Seiten sind parallel und gleich lang. Es hat keine rechten Winkel, und nicht alle Seiten sind gleich lang: ein <b>Parallelogramm</b>.", "Nur zwei Seiten sind parallel zueinander: ein <b>Trapez</b>.", "Keine Seite ist parallel zu einer anderen: ein <b>allgemeines Viereck</b>."],
  cu2_q: "Zu welcher Gruppe gehört dieses Viereck?",
  cu2_o: ["Zwei Paare paralleler Seiten (Parallelogramm)", "Genau ein Paar paralleler Seiten (Trapez, aber kein Parallelogramm)", "Keine parallelen Seiten (allgemeines Viereck)"],
  cu2_s: ["Gegenüberliegende Seiten sind immer parallel, es gibt also zwei Paare: Es ist ein <b>Parallelogramm</b>.", "Es hat genau ein Paar paralleler Seiten: Es ist ein <b>Trapez</b>, aber kein Parallelogramm.", "Keine Seite ist parallel zu einer anderen: Es ist ein <b>allgemeines Viereck</b>."],
  cp_s: (n, v) => `${cap(n)} hat <b>${v[0]} Flächen, ${v[1]} Ecken und ${v[2]} Kanten</b>.`,
  // m4.frecuencias, m4.recuento
  colores: ["Rot", "Blau", "Grün", "Gelb", "Orange"],
  fr_q: (d, c) => `Das sind die Lieblingsfarben in einer Klasse: ${d}. Wie oft kommt <b>${c}</b> vor? (Gesucht ist die Häufigkeit.)`,
  fr_s: (c, f) => `Wir zählen, wie oft ${c} vorkommt: <b>${f}</b>.`,
  frt_q: d => `Das sind die Lieblingsfarben in einer Klasse: ${d}. Wie viele Kinder haben geantwortet?`,
  frt_s: n => `Wir zählen alle Antworten: <b>${n} Kinder</b>.`,
  moda_q: d => `Das sind die Lieblingsfarben in einer Klasse: ${d}. Welche Farbe wurde am häufigsten gewählt?`,
  moda_s: (c, f) => `Die größte Häufigkeit hat <b>${c}</b> (${times(f)}).`,
  // m4.probjuego, m4.probfrac
  dado: [["eine gerade Zahl", 3], ["eine 6", 1], ["eine Zahl, die größer als 4 ist", 2], ["eine Zahl, die kleiner als 3 ist", 2], ["ein Vielfaches von 3", 2], ["eine ungerade Zahl", 3], ["eine Zahl, die größer als 2 ist", 4], ["eine andere Zahl als die 1", 5]],
  pd_q: d => `Du wirfst einen Würfel. Wie groß ist die Wahrscheinlichkeit für ${d}? (Schreibe sie als Bruch.)`,
  pb_q: (r, a, v) => `In einem Beutel liegen ${and([[r, "rot"], [a, "blau"], [v, "grün"]].filter(x => x[0]).map(([n, c]) => np("Kugel", { n, adj: c })))}. Du ziehst eine Kugel, ohne hinzusehen. Wie groß ist die Wahrscheinlichkeit, dass sie rot ist? (Schreibe sie als Bruch.)`,
  rul_q: "Alle Felder dieses Glücksrads sind gleich groß. Wie groß ist die Wahrscheinlichkeit, dass es auf Rot stehen bleibt? (Schreibe sie als Bruch.)",
  pdj_s: (f, t) => `Wahrscheinlichkeit = günstige Ergebnisse / mögliche Ergebnisse = <b>${f}/${t}</b>.`,
});
// m4.fracdec
S.FD = {
  grid_s: (n, col, su, x) => col ? `Blau ${vb(col, "ist 1 Spalte", `sind ${col} Spalten`)} mit ${col === 1 ? "" : "je "}10 Kästchen (${col} Zehntel)${su ? ` und ${su} einzelne${su === 1 ? "s" : ""} Kästchen (${su} Hundertstel)` : ""}. Das sind ${n} Hundertstel = <b>${x}</b>.` : `Blau ${vb(su, "ist nur 1 einzelnes Kästchen, das ist", `sind nur ${su} einzelne Kästchen, das sind`)} ${su} Hundertstel. Keine Spalte ist ganz blau (0 Zehntel): <b>${x}</b>.`,
  dec_s: (n, x) => `Der Bruch ${n}/10 bedeutet ${n} Zehntel: Die ${n} steht direkt nach dem Komma. <b>${x}</b>.`,
  cent_s: (n, d, c, x) => `Der Bruch ${n}/100 bedeutet ${n} Hundertstel, also ${d} Zehntel und ${c} Hundertstel. Nach dem Komma kommen zuerst die Zehntel (${d}) und dann die Hundertstel (${c}): <b>${x}</b>.`,
  df_s: (x, d, c, n) => `Die Zahl ${x} hat ${d} Zehntel und ${c} Hundertstel. 1 Zehntel sind 10 Hundertstel: ${d} · 10 + ${c} = ${n}. Das sind ${n} Hundertstel, also <b>${n}/100</b>.`,
};
// m4.euros
S.EU = {
  ti_s: (a, b, c, ab, t) => `Wir schreiben Komma unter Komma und addieren: ${a} + ${b} = ${ab} und ${ab} + ${c} = ${t}, also <b>${t} €</b>.`,
  // J: Schritte [von, bis, Cent, Betrag]
  vu_s: (J, r, pay) => `Wir ergänzen vom Preis bis ${pay} €:<br>${J.map(([u, v, c, e]) => `Von ${u} € bis ${v} €: ${c < 100 ? `${c} ct` : `${e} €`}`).join("<br>")}<br>${J.length > 1 ? `Rückgeld: ${J.map(j => j[3]).join(" + ")} = ${r}, also <b>${r} €</b>.` : `Rückgeld: <b>${r} €</b>.`}`,
  ud_s: (n, p, c, t, e, ct, r) => `Wir rechnen in Cent: ${p} € = ${c} ct. ${n} · ${c} ct = ${t} ct. ${ct ? `Das sind ${e} € und ${ct} ct, also <b>${r} €</b>` : `Das sind <b>${r} €</b>`}.`,
};
// m4.probfrac: [Beschreibung, günstige Zahlen]
S.PF = {
  dado: [["eine gerade Zahl", [2, 4, 6]], ["eine 6", [6]], ["eine Zahl, die größer als 4 ist", [5, 6]], ["eine Zahl, die kleiner als 3 ist", [1, 2]], ["eine 3 oder eine 6", [3, 6]], ["eine ungerade Zahl", [1, 3, 5]], ["eine Zahl, die größer als 2 ist", [3, 4, 5, 6]], ["eine andere Zahl als die 1", [2, 3, 4, 5, 6]]],
  dado_s: c => `Günstige Ergebnisse: ${c.length === 1 ? `nur die ${c[0]}, also 1` : `${and(c.map(x => "die " + x))}, also ${c.length}`}. Mögliche Ergebnisse: die Zahlen von 1 bis 6, also 6. Wahrscheinlichkeit = günstige Ergebnisse / mögliche Ergebnisse = <b>${c.length}/6</b>.`,
  bolsa_s: (r, a, v, t) => `Günstige Ergebnisse: ${np("Kugel", { n: r, adj: "rot" })}. Mögliche Ergebnisse: alle Kugeln, ${v ? `${r} + ${a} + ${v}` : `${r} + ${a}`} = ${t}. Wahrscheinlichkeit = <b>${r}/${t}</b>.`,
  rul_s: (c, n) => `Günstige Ergebnisse: ${np("Feld", { n: c, adj: "rot" })}. Mögliche Ergebnisse: alle ${n} Felder. Wahrscheinlichkeit = <b>${c}/${n}</b>.`,
};
// m4.calendario
const MIT = (n, sg, pl) => n === 1 ? sg : pl;
const jahr = b => b ? "Schaltjahr" : "kein Schaltjahr";
S.CL = {
  dias: ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"],
  letras: ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"],
  inicio: 0,
  quinD: 7,   // m4.calendario fragt hier nach Wochen (es: quincenas zu 15 Tagen)
  meses: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
  dentro_q: (w, n) => `Heute ist ${w}. Welcher Wochentag ist in ${n} Tagen?`,
  dentro_s: (w, n, q, r, w2) => `${n} = ${q} · 7${r ? ` + ${r}` : ""}. In ${q === 1 ? "7 Tagen" : `${7 * q} Tagen (${q} Wochen)`} ist wieder ${w}${r ? `. ${MIT(r, "Einen Tag", `${r} Tage`)} später ist <b>${w2}</b>` : `, also ist es ein <b>${w2}</b>`}.`,
  entre_q: (d1, m1, d2, m2, y, feb) => `Heute ist der ${d1}. ${m1}${feb ? ` ${y}` : ""}. Wie viele Tage sind es noch bis zum ${d2}. ${m2}?`,
  entre_s: (m1, L, d1, d2, m2, bis) => `Der ${m1} hat ${L} Tage${m1 === "Februar" ? ` (${jahr(bis)})` : ""}. Nach heute ${L - d1 === 1 ? `bleibt im ${m1} noch 1 Tag (der ${L}.)` : `bleiben im ${m1} noch ${L} − ${d1} = ${L - d1} Tage (vom ${d1 + 1}. bis zum ${L}.)`}. Dazu ${MIT(d2, "kommt 1 Tag", `kommen ${d2} Tage`)} im ${m2}: ${L - d1} + ${d2} = ${L - d1 + d2}, also <b>${qty(L - d1 + d2, "Tag")}</b>.`,
  entre2_s: (m1, L, d1, m2, L2, bis2, d2, m3, bis1) => `Der ${m1} hat ${L} Tage${bis1 === null ? "" : ` (${jahr(bis1)})`}. Nach heute ${L - d1 === 1 ? "bleibt noch 1 Tag" : `bleiben noch ${L} − ${d1} = ${L - d1} Tage`}.<br>Der ganze ${m2} hat ${L2} Tage${bis2 === null ? "" : ` (${jahr(bis2)})`}.<br>Dazu ${MIT(d2, "kommt 1 Tag", `kommen ${d2} Tage`)} im ${m3}.<br>${L - d1} + ${L2} + ${d2} = ${L - d1 + L2 + d2}, also <b>${qty(L - d1 + L2 + d2, "Tag")}</b>.`,
  bis_q: "Welches dieser Jahre ist ein Schaltjahr?",
  bis_s: y => `Alle 4 Jahre gibt es ein Schaltjahr: ${[y - 8, y - 4, y, y + 4].join(", ")} … Von diesen Jahren ist nur <b>${y}</b> dabei.`,
  sera_q: y => `Ist ${y} ein Schaltjahr?`,
  sino: ["Ja", "Nein"],
  sera_s: (y, b, list) => `Alle 4 Jahre gibt es ein Schaltjahr (…, ${list}, …). Das Jahr ${y} ${b ? "gehört dazu: <b>Ja</b>, es ist ein Schaltjahr. Der Februar hat dann 29 Tage" : "gehört nicht dazu: <b>Nein</b>, es ist kein Schaltjahr. Der Februar hat in diesem Jahr 28 Tage"}.`,
  trim_q: n => `Wie viele Monate sind ${n} Quartale?`,
  trim_s: n => `Ein Quartal ist ein Vierteljahr und hat 3 Monate: ${n} · 3 = ${3 * n}, also <b>${3 * n} Monate</b>.`,
  sem_q: n => `Wie viele Monate sind ${n} Halbjahre?`,
  sem_s: n => `Ein Halbjahr hat 6 Monate: ${n} · 6 = ${6 * n}, also <b>${6 * n} Monate</b>.`,
  quin_q: n => `Wie viele Tage sind ${n} Wochen?`,
  quin_s: n => `Eine Woche hat 7 Tage: ${n} · 7 = ${7 * n}, also <b>${7 * n} Tage</b>.`,
  medio_q: n => `Wie viele Monate sind ${["", "eineinhalb", "zweieinhalb", "dreieinhalb", "viereinhalb", "fünfeinhalb", "sechseinhalb"][n]} Jahre?`,
  medio_s: n => `${n} Jahre haben ${n} · 12 = ${12 * n} Monate, und ein halbes Jahr hat 6 Monate: ${12 * n} + 6 = ${12 * n + 6}, also <b>${12 * n + 6} Monate</b>.`,
  dec_q: n => `Wie viele Jahrzehnte sind ${n} Jahrhunderte?`,
  dec_s: n => `Ein Jahrhundert hat 100 Jahre, das sind 10 Jahrzehnte: ${n} · 10 = ${10 * n}, also <b>${10 * n} Jahrzehnte</b>.`,
  sig_q: n => `Wie viele Jahre sind ${n} Jahrhunderte?`,
  sig_s: n => `Ein Jahrhundert hat 100 Jahre: ${n} · 100 = ${100 * n}, also <b>${100 * n} Jahre</b>.`,
  ordT: ["erste", "zweite", "dritte", "vierte"],
  trimd_q: (t, y) => `Wie viele Tage hat das ${t} Quartal des Jahres ${y}?`,
  trimd_s: (ms, ds, tot, bis, y) => `Zu diesem Quartal gehören ${ms[0]}, ${ms[1]} und ${ms[2]}.${bis === null ? "" : ` Das Jahr ${y} ist ${bis ? "ein Schaltjahr: Der Februar hat 29 Tage" : "kein Schaltjahr: Der Februar hat 28 Tage"}.`} ${ds.join(" + ")} = ${tot}, also <b>${tot} Tage</b>.`,
  hoja_q: (d, w, d2, m) => `Auf dem Kalenderblatt ist der ${d}. ${m} (eingekreist) ein ${w}. Welcher Wochentag ist der ${d2}. ${m}?`,
  hoja_s: (d, d2, add, w) => `${d2} − ${d} = ${add}: Das ist genau ${add === 7 ? "eine Woche" : add === 14 ? "zwei Wochen" : "drei Wochen"} später. Nach 7 Tagen kommt immer derselbe Wochentag (er steht in derselben Spalte): <b>${w}</b>.`,
  cuantos_q: (d, w, m, y) => `Der ${d}. ${m} ${y} ist ein ${w}. Wie viele ${w}e hat dieser Monat?`,
  cuantos_s: (w, list, n, L) => `Der Monat hat ${L} Tage. Wir gehen immer 7 Tage vor und zurück und finden so alle ${w}e: ${and(list.split(", ").map(x => x + "."))} Es sind <b>${n} ${w}e</b>.`,
};
// m4.circulares
S.CI = {
  nombre_q: "Wie heißt das, was rot gezeichnet ist?",
  lineas: ["Radius", "Durchmesser", "Sehne", "Kreisbogen"],
  figuras: ["Halbkreis", "Kreisausschnitt", "Kreisbogen"],
  nombre_s: ["Die Strecke geht vom Mittelpunkt O bis zur Kreislinie: Es ist ein <b>Radius</b>.", "Die Strecke verbindet zwei Punkte der Kreislinie und geht durch den Mittelpunkt O: Es ist ein <b>Durchmesser</b>.",
    "Die Strecke verbindet zwei Punkte der Kreislinie, geht aber nicht durch den Mittelpunkt: Es ist eine <b>Sehne</b>.", "Es ist ein Stück der Kreislinie, also eine gekrümmte Linie: ein <b>Kreisbogen</b>.",
    "Es ist die Hälfte der Kreisfläche, begrenzt von einem Durchmesser und der halben Kreislinie: ein <b>Halbkreis</b>.", "Die Fläche liegt zwischen zwei Radien und dem Kreisbogen dazwischen, wie ein Tortenstück: Es ist ein <b>Kreisausschnitt</b>."],
  cosas: ["Eine Pizza", "Eine Geburtstagstorte", "Ein runder Käse", "Ein Pfannkuchen"],
  partes_q: (w, n) => `${w} wird vom Mittelpunkt aus in ${n} gleich große Stücke geschnitten. Wie viel Grad hat der Winkel an der Spitze jedes Stücks?`,
  partes_s: (n, a) => `Eine ganze Drehung hat 360°: 360° : ${n} = <b>${a}°</b>.`,
  parte: n => n === 2 ? "Die Hälfte" : cap(DE.frac(1, n)),
  cual_q: a => `Welcher Teil des Kreises ist ein Kreisausschnitt von ${a}°?`,
  cual_s: (a, n) => `360° : ${a}° = ${n}, also passt der Kreisausschnitt ${times(n)} in den ganzen Kreis. Er ist <b>${n === 2 ? "die Hälfte" : DE.frac(1, n)}</b> des Kreises.`,
  cuerda_q: r => `Ein Kreis hat einen Radius von ${r} cm. Wie lang ist seine längste Sehne (in cm)?`,
  cuerda_s: r => `Die längste Sehne ist der Durchmesser. Er ist doppelt so lang wie der Radius: 2 · ${r} cm = <b>${2 * r} cm</b>.`,
  puede_q: (d, x) => `Ein Kreis hat einen Durchmesser von ${d} cm. Kann eine Sehne dieses Kreises ${x} cm lang sein?`,
  puede_o: ["Ja", "Nein"],
  puede_s: (d, x) => x < d ? `<b>Ja</b>. Die längste Sehne ist der Durchmesser mit ${d} cm, und ${x} cm ist kürzer. Diese Sehne geht nicht durch den Mittelpunkt.` : `<b>Nein</b>. Die längste Sehne ist der Durchmesser mit ${d} cm, und ${x} cm ist länger.`,
  cuantas_q: a => `Eine runde Torte wird vom Mittelpunkt aus in gleich große Stücke geschnitten. Jedes Stück hat an der Spitze einen Winkel von ${a}°. Wie viele Stücke sind es?`,
  cuantas_s: (a, n) => `Eine ganze Drehung hat 360°: 360° : ${a}° = ${n}, also <b>${n} Stücke</b>.`,
};
// m4.escala
const ZIEL = { Haus: "Haus", Schule: "Schule", Park: "Park", Markt: "Markt|m|Märkte", Kino: "Kino|n|Kinos|Kinos" };
S.ES = {
  metros: "Meter",
  sitios: Object.keys(ZIEL),   // stehen auch im Plan: kurze Namen
  camino_q: (a, b) => `Auf dem Plan führt der rote Weg ${DE.prep("von", ZIEL[a], "d")} ${DE.prep("zu", ZIEL[b], "d")}. Benutze die Maßstabsleiste: Wie lang ist der Weg in Wirklichkeit (in m)?`,
  camino_s: (v, h, w, r) => `Die Maßstabsleiste zeigt: Ein Kästchen steht für ${v} m. Der Weg ist ${kn(h)} waagerecht und ${kn(w)} senkrecht lang: ${h} + ${w} = ${h + w}. ${h + w} · ${v} m = <b>${r} m</b>.`,
  calle_q: (v, n) => `Auf einem Plan steht jedes Kästchen für ${v} m. Eine gerade Straße ist ${kn(n)} lang. Wie viele Meter sind das in Wirklichkeit?`,
  calle_s: (n, v, r) => `Wir multiplizieren die Kästchen mit der Länge, für die ein Kästchen steht: ${n} · ${v} m = <b>${r} m</b>.`,
  pueblos: ["Oberdorf", "Unterdorf", "Sonnental", "Burgstein", "Lindenau"],
  mapa_q: (e, a, b, d) => `Auf einer Karte steht 1 cm für ${e} km. Du misst mit dem Lineal: Zwischen ${a} und ${b} sind es ${d} cm. Wie viele Kilometer sind das in Wirklichkeit?`,
  mapa_s: (d, e) => `Jeder Zentimeter auf der Karte steht für ${e} km: ${d} · ${e} km = <b>${d * e} km</b>.`,
  largos: [["Ein Park", 1500], ["Eine Allee", 3000], ["Eine Brücke", 1000], ["Eine Strandpromenade", 3000], ["Eine Straße", 1200]],
  plano_q: (e, w, r) => `Auf einem Plan steht 1 cm für ${e} m. ${w} ist in Wirklichkeit ${r} m lang. Wie viele Zentimeter sind das auf dem Plan?`,
  plano_s: (r, e, cm) => `Je ${e} m sind auf dem Plan 1 cm: ${r} : ${e} = ${cm}, also <b>${cm} cm</b>.`,
  km_q: (v, n) => `Auf einem Plan steht jedes Kästchen für ${v} m. Ein Weg ist ${kn(n)} lang. Wie viele Kilometer sind das in Wirklichkeit?`,
  km_s: (n, v, m, k) => `${n} · ${v} m = ${m} m. 1 km = 1000 m, also ${m} : 1000 = ${k}. Der Weg ist <b>${k} km</b> lang.`,
};
// m4.grandes
S.GR = {
  gnom: ["Millionen", "Tausender", "Einer"],
  valor_s: (g, d, pos, v) => `Wir zerlegen die Zahl in Dreiergruppen: ${g}. Die ${d} steht an der Stelle der ${pos}, also hat sie den Wert <b>${v}</b>.`,
  escr_s: (parts, n) => `${parts.map(([nm, w, c]) => `${nm}: ${w ? `„${w}“` : "nichts zu hören"} → ${c}`).join("<br>")}<br>Zahl: <b>${n}</b>.`,
  leer_s: (g, parts, w) => `Wir bilden von rechts Dreiergruppen: ${g}.<br>${parts.map(([nm, ww, c]) => `${nm} (${c}): ${ww ? `„${ww}“` : "wird nicht gelesen"}`).join("<br>")}<br>Man liest <b>${w}</b>.`,
  cmp_q: (a, b) => `Wähle das richtige Zeichen: <b>${a} ☐ ${b}</b>`,
  cmp1_s: (a, la, b, lb, cr) => `Die Zahl ${a} hat ${la} Ziffern und die Zahl ${b} hat ${lb}. Die Zahl mit mehr Ziffern ist größer: <b>${a} ${KG(cr)} ${b}</b>.`,
  cmp2_s: (len, eqs, nm, va, vb2, a, b, cr) => `Beide Zahlen haben ${len} Ziffern. Wir vergleichen die Dreiergruppen von links nach rechts: ${eqs.map(([g, v]) => `Die Gruppe der ${g} ist gleich (${v}). `).join("")}In der Gruppe der ${nm} ist ${va} ${KG(cr)} ${vb2}. Also ist <b>${a} ${KG(cr)} ${b}</b>.`,
};
// m4.ordenes
const STN = { E: "Einer", Z: "Zehner", H: "Hunderter", T: "Tausender", ZT: "Zehntausender", HT: "Hunderttausender" };
S.OR = {
  ordp: S.pos.slice(), ordq: S.pos.slice(),
  ab: Object.keys(STN), ab1: [...Object.keys(STN), "Million"], abv: [...Object.keys(STN), "Millionen"],
  tapa: ["", "die Einer", "die Zehner und Einer", "die Hunderter, Zehner und Einer"],
  cuantas_q: (o, n) => `Wie viele ${o} stecken insgesamt in <b>${n}</b>?`,
  bill_q: (n, b) => `Du möchtest ${n} € nur mit ${b}-Euro-Scheinen bezahlen. Wie viele Scheine brauchst du?`,
  cuantas_s: (o, tapa, q, ceros, qs, n, f, bill) => `${bill ? `Wir überlegen, wie viele ${o} in ${n} stecken. ` : ""}Wir decken ${tapa} ab: ${q}|${ceros}. Es sind ${bill ? `${qs} ${o}, also brauchst du <b>${qs} Scheine</b>` : `<b>${qs} ${o}</b>`}. Probe: ${qs} · ${f} = ${n} ✔`,
  comp_s: (lista, n) => `Wir schreiben jede Ziffer an ihre Stelle. An Stellen, die nicht vorkommen, steht eine 0: ${lista} → <b>${n}</b>.`,
  cifra_s: (g, pos, d, v) => `Wir zerlegen die Zahl in Dreiergruppen: ${g}. Wir zählen die Stellen von rechts (Einer, Zehner, Hunderter …): An der Stelle der ${pos} steht die <b>${d}</b>${d ? ` (sie hat den Wert ${v})` : ". Sie zeigt, dass diese Stelle leer ist"}.`,
  conv_q: (o, v, oq) => `Wie viele ${o} sind ${v} ${oq}?`,
  conv_s: (chain, v, ab, f, r, abb, saltos) => `${chain}${saltos > 1 ? " (mit jedem Schritt wird die Anzahl zehnmal so groß)" : ""}. Wir rechnen ${v} · ${f} = ${r}: ${v} ${ab} sind <b>${r} ${STN[abb]}</b>.`,
};
// m4.redondeo
S.RD = {
  pos: S.pos.slice(),
  red_q: (n, p) => `Runde <b>${n}</b> auf ${p}.`,
  red_s: (pos, p, look, up, c, carry, r) => {
    const head = `Die Nachbarziffer rechts, an der Stelle der ${pos[p - 1]}, ist ${look}. `, nul = "Rechts davon schreiben wir nur noch Nullen";
    if (!up) return `${head}Sie ist kleiner als 5, also runden wir ab: An der Stelle der ${pos[p]} bleibt die ${c}. ${nul}: <b>${r}</b>.`;
    if (c < 9) return `${head}Sie ist 5 oder größer, also runden wir auf: An der Stelle der ${pos[p]} wird aus ${c} eine ${c + 1}. ${nul}: <b>${r}</b>.`;
    const [q, d] = carry[carry.length - 1], mid = carry.slice(1, -1).map(([qq]) => ` Auch an der Stelle der ${pos[qq]} steht eine 9: Wir schreiben wieder 0 und übertragen 1.`).join("");
    return `${head}Sie ist 5 oder größer, also runden wir auf. An der Stelle der ${pos[p]} wird aus 9 aber 10: Wir schreiben 0 und übertragen 1.${mid} An der Stelle der ${pos[q]} ${d ? `wird aus ${d} eine ${d + 1}` : "steht jetzt eine 1"}. ${nul}: <b>${r}</b>.`;
  },
  est_q: (p, e) => `Überschlage <b>${e}</b>. Runde dazu beide Zahlen auf ${p}.`,
  est_s: (a, A, la, b, B, lb, add, r, ex) => `${a} ≈ ${A} (die Nachbarziffer ist ${la}) und ${b} ≈ ${B} (die Nachbarziffer ist ${lb}). Überschlag: ${A} ${add ? "+" : "−"} ${B} = <b>${r}</b>. (Das genaue Ergebnis ist ${ex}.)`,
};
// m4.mental
S.ME = {
  q: e => `Rechne im Kopf: <b>${e}</b>.`,
  suma_s: (a, up, e, b, r) => `Wir runden und gleichen aus. Zuerst addieren wir ${up}: ${a} + ${up} = ${b}. Das ist um ${e} zu viel: ${b} − ${e} = <b>${r}</b>.`,
  resta_s: (a, up, e, b, r) => `Wir runden und gleichen aus. Zuerst subtrahieren wir ${up}: ${a} − ${up} = ${b}. Wir haben ${e} zu viel abgezogen: ${b} + ${e} = <b>${r}</b>.`,
  por5_s: (n, t, r) => `Statt mit 5 multiplizieren wir mit 10 und halbieren dann: ${n} · 10 = ${t} und ${t} : 2 = <b>${r}</b>.`,
  por9_s: (n, t, r) => `Statt mit 9 multiplizieren wir mit 10 und ziehen die Zahl einmal ab: ${n} · 10 = ${t} und ${t} − ${n} = <b>${r}</b>.`,
  parm_s: (x, y, p, m, r) => `Zuerst multiplizieren wir die Partnerzahlen: ${x} · ${y} = ${p}. Dann rechnen wir ${p} · ${m} = <b>${r}</b>.`,
  pars_s: (a, c, b, r) => `Zuerst addieren wir die Partnerzahlen: ${a} + ${c} = 100. Dann kommt die andere Zahl dazu: 100 + ${b} = <b>${r}</b>.`,
  desc_s: (a, n, t, u, p1, p2, r) => `Wir zerlegen ${n} = ${t} + ${u}: ${a} · ${t} + ${a} · ${u} = ${p1} + ${p2} = <b>${r}</b>.`,
};
// m4.hueco
S.HU = {
  q: e => `Welche Zahl gehört in die Lücke? <b>${e}</b>`,
  s_suma: (c, a, x, comp) => `Die Umkehraufgabe zur Addition ist eine Subtraktion: ${c} − ${a} = <b>${x}</b>. Probe: ${comp} ✔`,
  s_ini: (a, b, c) => `Von der gesuchten Zahl wurden ${b} abgezogen, und ${a} sind übrig. Die Umkehraufgabe ist eine Addition: ${a} + ${b} = <b>${c}</b>. Probe: ${c} − ${b} = ${a} ✔`,
  s_quita: (c, a, x) => `In der Lücke fehlt die Zahl, die abgezogen wird. Sie ist der Unterschied zwischen ${c} und ${a}: ${c} − ${a} = <b>${x}</b>. Probe: ${c} − ${x} = ${a} ✔`,
  s_mul: (c, a, x, comp) => `Die Umkehraufgabe zur Multiplikation ist eine Division: ${c} : ${a} = <b>${x}</b>. Probe: ${comp} ✔`,
  s_div: (a, b, c) => `Die gesuchte Zahl wurde durch ${b} dividiert, und das Ergebnis ist ${a}. Die Umkehraufgabe ist eine Multiplikation: ${a} · ${b} = <b>${c}</b>. Probe: ${c} : ${b} = ${a} ✔`,
  s_entre: (c, a, x) => `Wir suchen die Zahl, durch die wir ${c} dividieren müssen, damit ${a} herauskommt: ${c} : ${a} = <b>${x}</b>. Probe: ${c} : ${x} = ${a} ✔`,
};
// m4.dospasos
S.DP = {
  objs: [["Sticker"], ["Murmel"], ["Perle"], ["Punkt"]],
  comp_q: (N1, a, o, N2, d, mas) => `${N1} hat ${qty(a, o)}. ${N2} hat ${d} ${mas ? "mehr" : "weniger"} als ${N1}. Wie viele ${noun(o, "pl")} haben beide zusammen?`,
  comp_s: (N1, N2, a, d, b, t, mas, o) => `Zuerst rechnen wir aus, wie viele ${noun(o, "pl")} ${N2} hat: ${a} ${mas ? "+" : "−"} ${d} = ${b}.<br>Dann addieren wir beide Zahlen: ${a} + ${b} = ${t}, also <b>${qty(t, o)}</b>.<br>(Vorsicht: ${b} ist noch nicht das Ergebnis, so viele hat nur ${N2}.)`,
  // [Verpackung, Inhalt, an wen (an) oder worauf (auf)]
  rep: [["Schachtel", "Keks", "Freund"], ["Packung", "Filzstift", "Tisch"], ["Tüte", "Sticker", "Kind"]],
  rep_q: (c, caja, p, cosa, n, q) => `Wir kaufen ${qty(c, caja)} mit je ${qty(p, cosa, "d")} und verteilen sie gleichmäßig ${q === "Tisch" ? "auf" : "an"} ${qty(n, q, "a")}. Wie viele ${noun(cosa, "pl")} ${q === "Tisch" ? "kommen auf jeden Tisch" : `bekommt ${np(q, { det: "jeder" })}`}?`,
  rep_s: (c, p, t, n, r, cosa, q) => `Alle ${noun(cosa, "pl")}: ${c} · ${p} = ${t}.<br>Für ${np(q, { det: "jeder", c: "a" })}: ${t} : ${n} = ${r}, also <b>${qty(r, cosa)}</b>.<br>In einer Rechnung: ${c} · ${p} : ${n} = ${t} : ${n} = ${r}.`,
};
// m4.fraccomp
S.FC = {
  q: (l, r) => `Wähle das richtige Zeichen: <b>${l} ☐ ${r}</b>`,
  eq_s: (a, b, c, d, k, s1, L, Rr, s) => `Aus dem Nenner ${b} wird ${d}, wenn wir mit ${k} erweitern: ${a}/${b} = ${a * k}/${d}. Jetzt sind die Stücke gleich groß, und ${a * k} ${s1} ${c}. Also ist <b>${L} ${s} ${Rr}</b>.`,
  uni_s: (n, d, rel, L, Rr, s) => `${rel === 1 ? `Bei ${n}/${d} ist der Zähler kleiner als der Nenner: Bis zum Ganzen ${vb(d - n, "fehlt noch 1 Stück", `fehlen noch ${d - n} Stücke`)}.` : rel === 2 ? `Bei ${n}/${d} sind Zähler und Nenner gleich: Das ist genau ein Ganzes.` : `Bei ${n}/${d} ist der Zähler größer als der Nenner: Das ist mehr als ein Ganzes.`} Also ist <b>${L} ${s} ${Rr}</b>.`,
  medio: h => `${["", "ein", "zwei", "drei", "vier", "fünf"][h]}einhalb Stücke`, trozos: h => `${h} Stücke`,
  mit1_s: (n, d, h, s1, L, Rr, s) => `Die Hälfte von ${d} ist ${h}, also ist 1/2 = ${h}/${d}. Es gilt ${n} ${s1} ${h}, also ist <b>${L} ${s} ${Rr}</b>.`,
  mit2_s: (x, d1, h1, y, d2, h2, L, Rr, s) => `Wir vergleichen beide Brüche mit einem Halb. Bei ${d1} Stücken sind ${h1} die Hälfte. ${vb(x, "1 Stück ist", `${x} Stücke sind`)} weniger, also ist ${x}/${d1} kleiner als 1/2. Bei ${d2} Stücken sind ${h2} die Hälfte. ${y} Stücke sind mehr, also ist ${y}/${d2} größer als 1/2. Deshalb ist <b>${L} ${s} ${Rr}</b>.`,
};
// m4.equivfr
S.EQ = {
  mul_s: (a, b, k) => `Aus dem Nenner ${b} wird ${b * k}, wenn wir mit ${k} erweitern. Den Zähler multiplizieren wir auch mit ${k}: ${a} · ${k} = <b>${a * k}</b>. Also ist ${a}/${b} = ${a * k}/${b * k}.`,
  div_s: (a, b, k) => `Aus dem Zähler ${a * k} wird ${a}, wenn wir mit ${k} kürzen. Den Nenner dividieren wir auch durch ${k}: ${b * k} : ${k} = <b>${b}</b>. Also ist ${a * k}/${b * k} = ${a}/${b}.`,
  opt_s: (a, b, k) => `Wir erweitern mit ${k}, das heißt, wir multiplizieren Zähler und Nenner mit ${k}: ${a} · ${k} = ${a * k} und ${b} · ${k} = ${b * k}. Es ist <b>${a * k}/${b * k}</b>. (Vorsicht: Addieren wir oben und unten dieselbe Zahl, ändert sich der Wert. Das ist kein Erweitern.)`,
  son_q: (f, g) => `Sind <b>${f}</b> und <b>${g}</b> gleichwertig?`,
  sino: ["Ja", "Nein"],
  son_s: (a, b, c, k, yes) => `Aus dem Nenner ${b} wird ${b * k}, wenn wir mit ${k} erweitern. Oben rechnen wir genauso: ${a} · ${k} = ${a * k}. ${yes ? "Das ist genau der andere Zähler: <b>Ja</b>, die Brüche sind gleichwertig." : `Der andere Zähler ist aber ${c}: <b>Nein</b>, die Brüche sind nicht gleichwertig.`}`,
};
// m4.sumfr
S.SF = {
  uno_s: (b, d) => `Wir schreiben das Ganze mit demselben Nenner: 1 = ${d}/${d}. Dann ist ${d}/${d} − ${b}/${d} = <b>${d - b}/${d}</b>, denn ${d} − ${b} = ${d - b}.`,
  llenos: [["Eine Flasche ist voll Wasser", "trinken"], ["Ein Krug ist voll Saft", "trinken"], ["Eine Torte ist noch ganz", "essen"], ["Ein Tank ist voll Wasser", "verbrauchen"]],
  queda_q: (c, v, b, d) => `${c}. Wir ${v} ${b}/${d} davon. Welcher Bruchteil bleibt übrig?`,
  queda_s: (c, b, d) => `Am Anfang sind es ${d}/${d}. Übrig bleiben ${d}/${d} − ${b}/${d} = <b>${d - b}/${d}</b>.`,
  obras: [["einen Zaun", "streichst"], ["ein Wandbild", "malst"], ["ein Puzzle", "legst"], ["ein Buch", "liest"]],
  falta_q: (o, v, a, b, d) => `Du ${v} ${o}. Am Montag schaffst du ${a}/${d} davon und am Dienstag ${b}/${d}. Welcher Bruchteil fehlt noch?`,
  falta_s: (o, a, b, d) => `Geschafft hast du schon ${a}/${d} + ${b}/${d} = ${a + b}/${d}. Fertig bist du bei ${d}/${d}. Es fehlen noch ${d}/${d} − ${a + b}/${d} = <b>${d - a - b}/${d}</b>.`,
};
// m4.fracde
const teil = (n, d) => n === 1 && d === 2 ? "die Hälfte" : DE.frac(n, d);
const MED = { Stunde: "Eine Stunde hat", Kilogramm: "Ein Kilogramm hat", Liter: "Ein Liter hat" };
const weg = (n, d) => d - n === 1 ? `bleibt noch ${d - n}/${d}` : `bleiben noch ${d - n}/${d}`;
S.FN = {
  s: (N, n, d, p, r, L, obj) => n === 1 ? `Wir berechnen ${teil(1, d)} von ${N}: ${N} : ${d} = ${obj ? `${r}, also <b>${r} ${obj}</b>` : `<b>${r}</b>`}.` : `Zuerst berechnen wir ${teil(1, d)} von ${N}: ${N} : ${d} = ${p}. Dann nehmen wir ${teil(n, d)}: ${n} · ${p} = ${obj ? `${r}, also <b>${r} ${obj}</b>` : `<b>${r}</b>`}.`,
  med: [["Stunde", 60, "Minuten", [2, 3, 4, 5, 6, 10, 12]], ["Kilogramm", 1000, "Gramm", [2, 4, 5, 10]], ["Liter", 1000, "Milliliter", [2, 4, 5, 10]]],
  med_q: (u, n, d, w) => `Wie viele ${u} sind <b>${n}/${d} ${w}</b>?`,
  med_s: (w, tot, u, n, d, p, r) => n === 1 ? `${MED[w]} ${tot} ${u}. Wir berechnen ${teil(1, d)} davon: ${tot} : ${d} = ${p}, also <b>${p} ${u}</b>.` : `${MED[w]} ${tot} ${u}. Zuerst berechnen wir ${teil(1, d)} davon: ${tot} : ${d} = ${p}. Dann nehmen wir ${teil(n, d)}: ${n} · ${p} = ${r}, also <b>${r} ${u}</b>.`,
  queda: [[(N, n, d) => `Ein Buch hat ${N} Seiten. Du hast schon ${n}/${d} davon gelesen. Wie viele Seiten musst du noch lesen?`, "Seiten"],
    [(N, n, d) => `Du hast ${N} € gespart und gibst ${n}/${d} davon für ein Geschenk aus. Wie viel Euro bleiben dir?`, "€"],
    [(N, n, d) => `Eine Radtour ist ${N} km lang. Ihr habt schon ${n}/${d} davon geschafft. Wie viele Kilometer habt ihr noch vor euch?`, "km"]],
  queda_s: (N, n, d, p, r, u) => `Von ${d}/${d} ${vb(n, "ist", "sind")} schon ${n}/${d} weg, also ${weg(n, d)}. Zuerst berechnen wir ${teil(1, d)} von ${N} ${u}: ${N} : ${d} = ${p}. ${d - n === 1 ? `Übrig ${u === "Seiten" ? "sind" : "bleiben"} also <b>${r} ${u}</b>.` : `Dann rechnen wir ${d - n} · ${p} = ${r}, also <b>${r} ${u}</b>.`}`,
};
// m4.medirang
S.MA = {
  tr_q: "Wie groß ist der rote Winkel? Der Mittelpunkt des Winkelmessers liegt auf dem Scheitelpunkt.",
  tr_s: (th, left) => `Ein Schenkel liegt ${left ? "links auf der 0 der inneren Skala (blau)" : "rechts auf der 0 der äußeren Skala (schwarz)"}. Wir zählen von dieser 0 aus: Der andere Schenkel zeigt auf <b>${th}°</b>. (Auf der anderen Skala steht dort ${180 - th}, aber sie beginnt auf der anderen Seite mit 0.)`,
  rel_q: h => `Es ist genau ${h} Uhr. Wie groß ist der kleinere Winkel zwischen den beiden Zeigern (in Grad)?`,
  rel_s: (h, e, r) => `Eine ganze Drehung hat 360°, und auf der Uhr stehen 12 Zahlen. Von einer Zahl zur nächsten sind es 360° : 12 = 30°. Zwischen der ${h <= 6 ? "12" : h} und der ${h <= 6 ? h : "12"} ${vb(e, "ist", "sind")} es auf der kürzeren Seite ${qty(e, "Schritt")}: ${e} · 30° = <b>${r}°</b>.`,
};
// m4.areacuad
S.AQ = {
  fil_s: (w, h, n) => `Es ist ein Rechteck mit ${h} Reihen zu je ${kn(w)}: ${h} · ${w} = ${n}, also <b>${n} cm²</b>.`,
  cnt_s: (n, w, h, c) => `Das ganze Rechteck hätte ${h} · ${w} = ${w * h} Kästchen. In einer Ecke ${vb(c, "fehlt 1 Kästchen", `fehlen ${c} Kästchen`)}: ${w * h} − ${c} = ${n}, also <b>${n} cm²</b>. (Du kannst die Kästchen auch einzeln zählen.)`,
  arr_s: (l, w, r) => `In das Rechteck passen ${w} Reihen zu je ${l} Quadraten mit 1 cm Seitenlänge. Länge · Breite = ${l} · ${w} = ${r}, also <b>${r} cm²</b>.`,
  med_q: "Wie groß ist die Fläche der Figur (in Kästchen)? Jedes gelbe Dreieck ist ein halbes Kästchen.",
  med_s: (e, m, q, r) => `Wir zählen die ganzen Kästchen (blau): ${e}. Dazu kommen ${m} halbe Kästchen (gelb): ${m} : 2 = ${q}, das ${vb(q, "ist 1 ganzes Kästchen", `sind ${q} ganze Kästchen`)}. Flächeninhalt: ${e} + ${q} = ${r}, also <b>${kn(r)}</b>.`,
  ap_q: "Jedes Kästchen ist 1 cm lang und 1 cm breit. Wie groß sind der Flächeninhalt und der Umfang des blauen Rechtecks?",
  ap_f: ["Flächeninhalt (cm²)", "Umfang (cm)"],
  ap_s: (l, h, A, P) => `Flächeninhalt (alles, was innen liegt): ${h} Reihen zu je ${kn(l)}, ${h} · ${l} = ${A}, also <b>${A} cm²</b>.<br>Umfang (einmal außen herum): ${l} + ${h} + ${l} + ${h} = ${P}, also <b>${P} cm</b>.`,
};
// m4.simetria: [Name, Achsen, Bild, warum]
S.SM = {
  figs: [["ein Quadrat", 4, "sq", "Die Hälften passen beim Falten an der senkrechten und an der waagerechten Mittellinie und an beiden Diagonalen aufeinander"], ["dieses Rechteck", 2, "rect", "Die Hälften passen beim Falten an der senkrechten und an der waagerechten Mittellinie aufeinander, an den Diagonalen aber nicht"],
    ["ein gleichseitiges Dreieck", 3, "eq", "Die Hälften passen aufeinander, wenn wir von einer Ecke zur Mitte der gegenüberliegenden Seite falten, und das geht an allen drei Ecken"], ["dieses gleichschenklige Dreieck", 1, "iso", "Die Hälften passen nur aufeinander, wenn wir von der Spitze zur Mitte der Grundseite falten"],
    ["dieses unregelmäßige Dreieck", 0, "esc", "Alle drei Seiten sind verschieden lang, und beim Falten passen nie zwei Hälften aufeinander"], ["diese Raute", 2, "rombo", "Die Hälften passen beim Falten an beiden Diagonalen aufeinander"],
    ["dieses Trapez", 1, "trap", "Die Hälften passen nur beim Falten an der senkrechten Mittellinie aufeinander"], ["ein regelmäßiges Fünfeck", 5, "pent", "Ein regelmäßiges Vieleck hat so viele Symmetrieachsen wie Seiten"],
    ["ein regelmäßiges Sechseck", 6, "hex", "Ein regelmäßiges Vieleck hat so viele Symmetrieachsen wie Seiten"], ["der Buchstabe H", 2, "H", "Die Hälften passen beim Falten an einer senkrechten und an einer waagerechten Linie aufeinander"],
    ["der Buchstabe A", 1, "A", "Die Hälften passen nur beim Falten an einer senkrechten Linie aufeinander"], ["der Buchstabe E", 1, "E", "Die Hälften passen nur beim Falten an einer waagerechten Linie aufeinander"], ["der Buchstabe F", 0, "F", "Beim Falten passen nie zwei Hälften aufeinander"],
    ["der Buchstabe X", 2, "X", "Die Hälften passen beim Falten an einer senkrechten und an einer waagerechten Linie aufeinander"], ["der Buchstabe N", 0, "N", "Beim Falten passen nie zwei Hälften aufeinander"]],
  ejes_q: n => `Wie viele Symmetrieachsen hat ${n}?`,
  ejes_s: (n, e, why) => `${why}. ${cap(n)} hat ${e ? `<b>${qty(e, "Symmetrieachse")}</b>` : "<b>0 Symmetrieachsen</b>, also keine"}.`,
  pun_q: (c, e) => `Die Symmetrieachse (rot) liegt auf der senkrechten Linie ${e}, der blaue Punkt auf Linie ${c}. Auf welcher senkrechten Linie liegt sein Spiegelpunkt?`,
  pun_s: (c, e, d, r, izq) => `Von Linie ${c} bis zur Achse auf Linie ${e} ${vb(d, "ist es 1 Kästchen", `sind es ${kn(d)}`)}. Der Spiegelpunkt ist auf der anderen Seite genauso weit weg: ${e} ${izq ? "+" : "−"} ${d} = <b>${r}</b>.`,
  tra_q: (x, y, p, der, q, arr) => `Ein Punkt liegt dort, wo sich Linie ${x} (nach rechts gezählt) und Linie ${y} (nach oben gezählt) kreuzen. Du verschiebst ihn um ${kn(p)} nach ${der ? "rechts" : "links"} und um ${kn(q)} nach ${arr ? "oben" : "unten"}. Wo liegt er dann?`,
  tra_f: ["Linie (nach rechts gezählt)", "Linie (nach oben gezählt)"],
  tra_s: (x, y, p, der, q, arr, X, Y) => `Nach ${der ? "rechts" : "links"}: ${x} ${der ? "+" : "−"} ${p} = <b>${X}</b>. Nach ${arr ? "oben" : "unten"}: ${y} ${arr ? "+" : "−"} ${q} = <b>${Y}</b>. Der Punkt liegt jetzt dort, wo sich Linie ${X} und Linie ${Y} kreuzen.`,
};
// m4.recuento
const strichl = f => (`<s>||||</s> `.repeat(Math.floor(f / 5)) + "|".repeat(f % 5)).trim();
const bilder = (n, half) => half ? `${n} ganze${n === 1 ? "s" : ""} und ein halbes Bild` : qty(n, "Bild");
S.RC = {
  fr_s: (c, f) => f ? `Wir machen für jedes „${c}“ einen Strich: ${strichl(f)} → ${f > 5 ? `${f < 10 ? "5" : `${Math.floor(f / 5)} · 5`}${f % 5 ? ` + ${f % 5}` : ""} = ` : ""}<b>${f}</b>.` : `„${c}“ kommt gar nicht vor: <b>0</b>.`,
  tot_s: (tb0, n) => { const tb = tb0.filter(p => p[1]); return `Wir machen eine Häufigkeitstabelle: ${tb.map(([c, f]) => `${c} ${f}`).join(", ")}. Dann addieren wir alle Häufigkeiten: ${tb.map(p => p[1]).join(" + ")} = ${n}, also <b>${n} Kinder</b>.`; },
  moda_s: (tb, c, f) => `Wir machen eine Häufigkeitstabelle: ${tb.filter(p => p[1]).map(([cc, ff]) => `${cc} ${ff}`).join(", ")}. Am häufigsten ist <b>${c}</b> (${times(f)}): Das ist der Modalwert.`,
  frutas: ["Apfel", "Banane", "Orange", "Erdbeere", "Birne", "Traube"],
  ley: ["Je", v => `= ${v} Stimmen`],
  pic_q: f => `Wie viele Stimmen hat die Zeile „${f}“ im Bilddiagramm? Achte auf die Legende.`,
  pic_s: (f, v, w, half, N) => `Die Legende zeigt: Jedes Bild steht für ${v} Stimmen. ${f}: ${bilder(w, half)}. ${half ? `${w} · ${v} = ${w * v}, und das halbe Bild steht für ${vb(v / 2, "1 Stimme", `${v / 2} Stimmen`)}: ${w * v} + ${v / 2} = ${N}` : `${w} · ${v} = ${N}`}, also <b>${qty(N, "Stimme")}</b>.`,
  dib: (n, half) => bilder(n, half),
  con_q: (v, f, N) => `In einem Bilddiagramm steht jedes Bild für ${v} Stimmen. Die Zeile „${f}“ hat ${N} Stimmen. Wie viele Bilder müssen dort stehen?`,
  con_s: (N, v, w, half) => half ? `${divr(N, v, w, v / 2)}. Für den Rest zeichnen wir ein halbes Bild, denn ${v / 2} ist die Hälfte von ${v}: <b>${bilder(w, true)}</b>.` : `${N} : ${v} = ${w}, also <b>${bilder(w, false)}</b>.`,
};
DE.wrap(S);
})();
