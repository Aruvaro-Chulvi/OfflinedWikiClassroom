/* WikiAula — Texte von gen/mat1.js (Mathematik, Klasse 1; einige Generatoren auch in Klasse 3), auf Deutsch.
   Neue Schlüssel vor DE.wrap(S) ergänzen. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m1 = G.m1 || {};
const DE = window.WA.I18N.de.gram;
Object.assign(S, {
  // m1.cuerpo
  cuerpo_q: "Welcher Körper ist das?",
  cuerpos: ["Würfel", "Kugel", "Zylinder", "Kegel"],
  cuerpo_s: ["Er hat 6 quadratische Flächen, wie ein Spielwürfel: Es ist ein <b>Würfel</b>.", "Sie ist überall rund, wie ein Ball: Es ist eine <b>Kugel</b>.", "Er hat zwei Kreise und kann rollen, wie eine Dose: Es ist ein <b>Zylinder</b>.", "Er hat einen Kreis und eine Spitze, wie eine Eistüte: Es ist ein <b>Kegel</b>."],
});
// ═════ Klasse 1: alle Generatoren der Lektionen. Ganz kurze Sätze, «ich» in den Schritten, Uhrzeit mit Ziffern (halb 6) ═════
const { v, qty, noun, np, cap, pron, prep } = DE;
const weiter = (a, c) => Array.from({ length: c - a }, (_, i) => a + 1 + i).join(", ");   // Zählen von a bis c: «4, 5, 6»
const ZE = (d, u) => `${d} Zehner und ${u} Einer`;
const sind = (n, w) => `Es ${v(n, "ist", "sind")} <b>${qty(n, w)}</b>`;
Object.assign(S, {
  // «Kreis» oder mit Farbe «Kreis|rot»; clas_s und cuantos beugen selbst
  cosas: { circle: ["Kreis", 0], square: ["Quadrat", 0], triangle: ["Dreieck", 0], star: ["Stern", 1], heart: ["Herz", 0], rect: ["Rechteck", 0] },
  cuantos: ([w]) => `Wie viele ${noun(w, "pl")} siehst du?`,
  contar_q: "Wie viele Bilder siehst du? Zähle sie.",
  contar_s: n => `Ich tippe auf jedes Bild und sage eine Zahl: ${weiter(0, n)}. Die letzte Zahl ist die ${n}. ${sind(n, "Bild")}.`,
  // m1.letras…; letras_mal: falsche Antworten, der Zahlendreher (34 und 43) und «sechszehn», «siebenzehn»
  letras_q: w => `Schreibe mit Ziffern: <b>${w}</b>.`,
  letras2_q: n => `Wie schreibt man die Zahl <b>${n}</b> als Wort?`,
  letras_s: (w, n) => `„${cap(w)}“ schreibe ich so: <b>${n}</b>.${n > 20 && n % 10 ? ` Zuerst höre ich die ${n % 10}. Sie steht aber hinten.` : ""}`,
  letras2_s: (w, n) => `<b>${n}</b> heißt <b>${w}</b>.${n > 20 && n % 10 ? ` Zuerst spreche ich die ${n % 10}, dann die ${n - n % 10}.` : ""}`,
  letras_mal: n => { const t = n % 10 * 10 + Math.floor(n / 10); return [...(n > 10 && t > 20 && t !== n ? [t] : []), ...({ 16: ["sechszehn"], 17: ["siebenzehn"], 60: ["sechszig"], 70: ["siebenzig"] }[n] || [])]; },
  // m1.comp…
  comp_q: (a, b) => `Welches Zeichen gehört in die Lücke? <b>${a} ☐ ${b}</b>`,
  comp_s: (a, b, k) => [`${a} ist größer als ${b}: <b>${a} &gt; ${b}</b>. Die offene Seite zeigt zur größeren Zahl.`, `${a} ist kleiner als ${b}: <b>${a} &lt; ${b}</b>. Die offene Seite zeigt zur größeren Zahl.`, `Beide Zahlen sind gleich: <b>${a} = ${b}</b>.`][k],
  // m1.vecinos…
  desp_q: n => `Welche Zahl kommt direkt <b>nach</b> der ${n}?`,
  desp_s: (n, r) => r >= 20 && r % 10 === 0 ? `${n} hat 9 Einer. Mit 1 mehr sind es 10 Einer. Das ist ein neuer Zehner! Nach der ${n} kommt die <b>${r}</b>: ${ZE(r / 10, 0)}.` : `Ich zähle 1 weiter: Nach der ${n} kommt die <b>${r}</b>.`,
  antes_q: n => `Welche Zahl kommt direkt <b>vor</b> der ${n}?`,
  antes_s: (n, r) => n >= 20 && n % 10 === 0 ? `Ich zähle rückwärts: ${n}, ${r}. Vor der ${n} kommt die <b>${r}</b>: ${ZE(Math.floor(r / 10), 9)}.` : `Ich zähle 1 zurück: Vor der ${n} kommt die <b>${r}</b>.`,
  entre_q: (a, b) => `Welche Zahl steht zwischen der ${a} und der ${b}?`,
  entre_s: (a, n, b) => `Ich zähle: ${a}, <b>${n}</b>, ${b}.`,
  // m1.suma…, m1.resta…, m1.hueco10
  suma_q: (a, b) => `Wie viel ist <b>${a} + ${b}</b>?`,
  suma_s: (a, b, s) => { const g = Math.max(a, b), p = Math.min(a, b); return `Ich beginne ${a === b ? `bei der ${g}` : `bei der größeren Zahl, der ${g},`} und zähle ${p} weiter: ${weiter(g, s)}. Also: ${a} + ${b} = <b>${s}</b>.`; },
  suma20_s: (a, b, s) => {
    const p = Math.max(a, b), q = Math.min(a, b), c = 10 - p, d = q - c;
    return `Ich beginne ${a === b ? "bei der" : "bei der größeren Zahl, der"} ${p}. Bis zur 10 ${v(c, "fehlt 1", `fehlen ${c}`)}. Ich zerlege die ${q} in ${c} und ${d}. Zuerst: ${p} + ${c} = 10. Dann: 10 + ${d} = <b>${s}</b>.`;
  },
  resta_q: (a, b) => `Wie viel ist <b>${a} − ${b}</b>?`,
  resta_s: (a, b, r) => `Von ${a} ${v(b, "ist 1", `sind ${b}`)} durchgestrichen. ${r === 0 ? "Es bleibt nichts übrig" : `Es ${v(r, "bleibt 1", `bleiben ${r}`)} übrig`}: ${a} − ${b} = <b>${r}</b>.`,
  resta20_s: (a, b, c, d, r) => `Ich zerlege die ${b} in ${c} und ${d}. Zuerst zurück zur 10: ${a} − ${c} = 10. Dann: 10 − ${d} = <b>${r}</b>.`,
  hueco_q: e => `Welche Zahl fehlt? <b>${e}</b>`,
  hueco_s: (a, c, r) => `Ich zähle von der ${a} bis zur ${c} weiter. Für jede Zahl strecke ich einen Finger aus: ${weiter(a, c)}. Das ${v(r, "ist 1 Finger", `sind ${r} Finger`)}: ${a} + <b>${r}</b> = ${c}.`,
  hueco2_s: (c, a, r) => `Ich zähle von der ${a} bis zur ${c} weiter. Für jede Zahl strecke ich einen Finger aus: ${weiter(a, c)}. Das ${v(r, "ist 1 Finger", `sind ${r} Finger`)}: ${c} − <b>${r}</b> = ${a}.`,
  // m1.prob…: Die Lösungen bekommen als letzte Argumente auch Sache und Namen (obj, N, M)
  nombres: ["Lucia", "Hugo", "Sarah", "Leo", "Nora", "Matteo", "Alma", "Omar", "Ida", "Bruno", "Anna", "Paul", "Aylin", "Emre", "Linh", "Danilo"],
  objs: [["Luftballon", 0, 15], ["Murmel", 1, 99], ["Sticker", 0, 99], ["Bonbon", 0, 60], ["Bleistift", 0, 30], ["Perle", 1, 99], ["Buch", 0, 30], ["Apfel", 1, 40], ["Spielzeugauto", 0, 25], ["Blume", 1, 40], ["Baustein", 1, 99], ["Karte", 1, 60]],
  prob_q: [
    (N, M, a, b, o) => `${N} hat ${qty(a, o, "a")}. ${cap(pron(N))} bekommt noch ${b} dazu. Wie viele ${noun(o, "pl")} hat ${pron(N)} jetzt?`,
    (N, M, a, b, o) => `In einer Kiste ${v(a, "ist", "sind")} ${qty(a, o)}. In einer anderen Kiste ${v(b, "ist", "sind")} ${b}. Wie viele ${noun(o, "pl")} sind es zusammen?`,
    (N, M, a, b, o) => `${N} hat ${qty(a, o, "a")}. ${M} hat ${b}. Wie viele ${noun(o, "pl")} haben beide zusammen?`,
    (N, M, a, b, o) => `${N} hat ${qty(a, o, "a")}. ${cap(pron(N))} verschenkt ${b} davon. Wie viele ${noun(o, "pl")} hat ${pron(N)} dann noch?`,
    (N, M, a, b, o) => `Auf dem Tisch liegen ${qty(a, o)}. ${N} nimmt ${b} weg. Wie viele ${noun(o, "pl")} bleiben auf dem Tisch?`,
    (N, M, a, b, o) => `${N} hat ${qty(a, o, "a")}. ${M} hat ${b}. Wie viele ${noun(o, "pl")} hat ${N} mehr als ${M}?`],
  prob_s: [
    (a, b, r, p, o, N) => `Am Ende sind es mehr. Ich rechne plus: ${a} + ${b} = ${r}. ${p}${p && " "}${N} hat jetzt <b>${qty(r, o, "a")}</b>.`,
    (a, b, r, p, o) => `Ich lege alles zusammen. Ich rechne plus: ${a} + ${b} = ${r}. ${p}${p && " "}${sind(r, o)}.`,
    (a, b, r, p, o) => `Ich lege alles zusammen. Ich rechne plus: ${a} + ${b} = ${r}. ${p}${p && " "}Zusammen haben sie <b>${qty(r, o, "a")}</b>.`,
    (a, b, r, p, o, N) => `Am Ende sind es weniger. Ich rechne minus: ${a} − ${b} = ${r}. ${p}${p && " "}${N} hat noch <b>${qty(r, o, "a")}</b>.`,
    (a, b, r, p, o) => `Am Ende sind es weniger. Ich rechne minus: ${a} − ${b} = ${r}. ${p}${p && " "}Auf dem Tisch ${v(r, "bleibt", "bleiben")} <b>${qty(r, o)}</b>.`,
    (a, b, r, p, o, N) => `Ich vergleiche beide Zahlen. Ich rechne minus: ${a} − ${b} = ${r}. ${p}${p && " "}${N} hat <b>${qty(r, o, "a")}</b> mehr.`],
  diez_s: (g, c, d, r) => `Zuerst bis zur 10: ${g} + ${c} = 10. Dann: 10 + ${d} = ${r}.`,
  bajar_s: (a, c, d, r) => `Zuerst zurück zur 10: ${a} − ${c} = 10. Dann: 10 − ${d} = ${r}.`,
  uni20_s: (u, b, r, plus) => plus && u + b === 10 ? `Einer: ${u} + ${b} = 10. Das ist noch ein Zehner. Zusammen sind es 2 Zehner.` : `Einer: ${u} ${plus ? "+" : "−"} ${b} = ${plus ? u + b : u - b}. Der Zehner bleibt.`,
  cols_s: (a, b, plus) => {
    const op = plus ? "+" : "−", ua = a % 10, ub = b % 10, da = Math.floor(a / 10), db = Math.floor(b / 10);
    const u = plus ? ua + ub : ua - ub, d = plus ? da + db : da - db;
    return b < 10 ? `Einer: ${ua} ${op} ${ub} = ${u}. ${v(da, "Der Zehner bleibt", `Die ${da} Zehner bleiben`)}.` : `Einer: ${ua} ${op} ${ub} = ${u}. Zehner: ${da} ${op} ${db} = ${d}.`;
  },
  // m1.decena…, m1.decunid
  bloques_q: "Welche Zahl ist das? Jeder Stab ist ein Zehner. Jeder einzelne Würfel ist ein Einer.",
  du_q: n => `Wie viele Zehner und wie viele Einer hat die Zahl <b>${n}</b>?`,
  du_f: ["Zehner", "Einer"],
  du_s: (n, d, u) => `Es sind <b>${ZE(d, u)}</b>: ${d * 10} + ${u} = <b>${n}</b>.`,
  // m1.falta…, m1.saltos…, m1.mayor
  falta_q: s => `Welche Zahl fehlt? <b>${s}</b>`,
  falta1_q: s => `Welche Zahl fehlt? <b>${s}</b>`,
  falta_s: (st, down, r, full) => `Die Regel heißt: immer ${down ? "minus" : "plus"} ${st}.${st === 10 ? " Die Einer bleiben gleich." : ""} So geht die Folge: ${full}. Es fehlt die <b>${r}</b>.`,
  mayor_q: s => `Welche Zahl ist am <b>größten</b>? ${s}`,
  menor_q: s => `Welche Zahl ist am <b>kleinsten</b>? ${s}`,
  orden_s: (s, r) => `Der Größe nach: ${s}. Die Antwort ist <b>${r}</b>.`,
  // m1.dobles, m1.parimpar
  doble_q: n => `Wie viel ist das <b>Doppelte</b> von ${n}?`,
  doble_s: (n, r) => `Ich nehme die ${n} zweimal: ${n} + ${n} = <b>${r}</b>.`,
  mitad_q: n => `Wie viel ist die <b>Hälfte</b> von ${n}?`,
  mitad_s: (n, r) => `Ich teile ${n} in zwei gleiche Teile: ${r} + ${r} = ${n}. Die Hälfte ist <b>${r}</b>.`,
  par_q: n => `Ist die Zahl <b>${n}</b> gerade oder ungerade?`,
  par_o: ["Gerade", "Ungerade"],
  par_s: (n, u, k) => n <= 12 ? `Ich bilde Paare: ${n < 2 ? "Es wird kein Paar" : `Es ${v(Math.floor(n / 2), "wird", "werden")} ${qty(Math.floor(n / 2), "Paar")}`}, und ${k ? "1 bleibt übrig" : "nichts bleibt übrig"}. Die Zahl ${n} ist <b>${k ? "ungerade" : "gerade"}</b>.` : `Die Zahl ${n} endet auf ${u}: Sie ist <b>${k ? "ungerade" : "gerade"}</b>.`,
  // m1.suma99, m1.resta99
  col_s: (a, b, d, u, r, plus) => `Zuerst die Einer, dann die Zehner. ${S.cols_s(a, b, plus)} Also: ${a} ${plus ? "+" : "−"} ${b} = <b>${r}</b>.`,
  colq_q: (a, b, plus) => `Rechne <b>${a} ${plus ? "+" : "−"} ${b}</b> untereinander. Beginne bei den Einern.`,
  col_h: ["Z", "E"],
  // m1.figura, m1.lados
  figura_q: "Welcher Name passt <b>am besten</b>?",
  girada_s: "Die Figur ist gedreht. Ihr Name bleibt gleich.",
  figuras: ["Kreis", "Quadrat", "Dreieck", "Rechteck"],
  // «am besten», weil jedes Quadrat auch ein Rechteck ist: So ist nur eine Antwort richtig
  figura_s: ["Die Figur ist rund. Sie hat keine Ecken: ein <b>Kreis</b>.", "Die Figur hat 4 Ecken. Alle 4 Seiten sind gleich lang. Am besten passt: <b>Quadrat</b>.", "Die Figur hat 3 Seiten und 3 Ecken: ein <b>Dreieck</b>.", "Diese Figur hat 4 Ecken. 2 Seiten sind lang und 2 sind kurz: ein <b>Rechteck</b>."],
  lados_q: "Wie viele <b>Seiten</b> hat diese Figur?",
  vertices_q: "Wie viele <b>Ecken</b> hat diese Figur?",
  lados_s: (n, ecke) => `Ich zähle: ${weiter(0, n)}. Es sind <b>${n} ${ecke ? "Ecken" : "Seiten"}</b>.${ecke ? "" : " (Ecken sind es genauso viele.)"}`,
  // m1.posicion, m1.lado
  pos_q: ["Wo ist der Ball?", "Wo ist der Ball?", "Auf welcher Seite vom Baum ist der Ball?"],
  pos_o: [["Auf dem Tisch", "Unter dem Tisch"], ["Drinnen, in der Kiste", "Draußen, neben der Kiste"], ["Links", "Rechts"]],
  pos_s: ["Der Ball liegt oben: <b>auf</b> dem Tisch.", "Der Ball liegt am Boden: <b>unter</b> dem Tisch.", "Der Ball ist in der Kiste: Er ist <b>drinnen</b>.", "Der Ball ist nicht in der Kiste: Er ist <b>draußen</b>.",
    "Der Ball ist auf der Seite von deiner linken Hand: <b>links</b> vom Baum.", "Der Ball ist auf der Seite von deiner rechten Hand: <b>rechts</b> vom Baum."],
  // m1.serie (danach zeichnet der Generator die Figur), m1.largo
  serie_q: "Welche Figur gehört in die Lücke?",
  serie_s: n => `Das Muster hat ${n} Figuren. Dann beginnt es wieder von vorne. In die Lücke gehört:`,
  medir_q: "Wie viele Kästchen lang ist der Streifen?",
  medir_s: n => `Ich zähle die Kästchen: ${weiter(0, n)}. Der Streifen ist <b>${qty(n, "Kästchen")}</b> lang.`,
  largo_q: "Welches Band ist <b>länger</b>?",
  corto_q: "Welches Band ist <b>kürzer</b>?",
  cintas: ["Das blaue Band", "Das rote Band"],
  largo_s: (c, l) => `Beide Bänder beginnen an der gleichen Stelle. Ich schaue, wo sie enden: <b>${c}</b> ist ${l ? "länger" : "kürzer"}.`,
  cuadros_q: "(Zähle die Kästchen. Die Bänder beginnen nicht an der gleichen Stelle!)",
  largo2_s: (a, b, c, l) => `Ich zähle die Kästchen. Das blaue Band hat ${a}, das rote Band hat ${b}: <b>${c}</b> ist ${l ? "länger" : "kürzer"}.`,
  larga3_q: "Welches Band ist <b>am längsten</b>?",
  corta3_q: "Welches Band ist <b>am kürzesten</b>?",
  cintas3: ["Das blaue Band", "Das rote Band", "Das grüne Band"],
  largo3_s: (c, l) => `Alle Bänder beginnen an der gleichen Stelle. Ich schaue, wo sie enden: <b>${c}</b> ist am ${l ? "längsten" : "kürzesten"}.`,
  // m1.reloj. ymedia(5) = halb 6; reloj_alts: vor allem der typische Fehler «halb 5»
  reloj_q: "Wie viel Uhr ist es? (Schreibe nur die Zahl.)",
  reloj_s: h => `Der lange Zeiger steht auf der 12. Der kurze Zeiger steht auf der ${h}. Es ist genau <b>${h} Uhr</b>.`,
  reloj2_q: "Wie spät ist es?",
  ymedia: h => `Halb ${h % 12 + 1}`,
  enpunto: h => `Genau ${h} Uhr`,
  reloj_alts: (h, n, p) => [S.ymedia(p), S.enpunto(h), S.enpunto(n)],
  reloj2_s: (h, n) => `Der lange Zeiger steht auf der 6: Es ist halb. Der kurze Zeiger steht zwischen der ${h} und der ${n}. Er geht zur ${n}: Es ist <b>halb ${n}</b>.`,
  // m1.dias
  dias: ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"],
  meses: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
  despues_q: (x, m) => `Welcher ${m ? "Monat" : "Tag"} kommt direkt <b>nach</b> dem ${x}?`,
  antesde_q: (x, m) => `Welcher ${m ? "Monat" : "Tag"} kommt direkt <b>vor</b> dem ${x}?`,
  dias_s: (x, r, after) => `${after ? "Nach" : "Vor"} dem ${x} kommt der <b>${r}</b>.`,
  // m1.dinero (die Cent-Texte braucht nur eine Währung ohne Münze zu 1)
  dinero_q: "Wie viel Euro sind es zusammen?",
  dinero_s: (e, parts) => `${geld(parts)} Zusammen sind es <b>${e} €</b>.`,
  llega_q: p => `Ein Spielzeug kostet <b>${p} €</b>. Reicht dieses Geld?`,
  llega_o: ["Ja", "Nein"],
  llega_s: (rechnung, e, p, geldwort = "€") => `${rechnung.replace(/<\/?b>/g, "")} ${e === p ? `Das ist genau genug: <b>Ja</b>, es reicht.` : e > p ? `Das ist mehr als ${p} ${geldwort}: <b>Ja</b>, es reicht.` : `Das ist weniger als ${p} ${geldwort}: <b>Nein</b>, es reicht nicht.`}`,
  dineroc_q: "Wie viel Cent sind es zusammen?",
  dineroc_s: (e, parts) => `${geld(parts)} Zusammen sind es <b>${e} Cent</b>.`,
  llegac_q: p => `Ein Sticker kostet <b>${p} Cent</b>. Reicht dieses Geld?`,
  llegac_s: (rechnung, e, p) => S.llega_s(rechnung, e, p, "Cent"),
  // m1.clasificar: Farben in der Grundform
  colores: ["blau", "rot", "gelb"],
  coloresM: ["blau", "rot", "gelb"],
  dos_q: w => `Wie viele <b>${bunt(w)}</b> siehst du?`,
  dos_w: (cosa, color) => `${cosa}|${color}`,
  color_q: c => `Wie viele <b>${c}e</b> Figuren siehst du?`,
  figuras_de: c => `Figur|${c}`,
  clas_s: (n, [w]) => n === 0 ? `Ich suche ${bunt(w)}. Es gibt keine: <b>0</b>.` : `Ich zähle nur die ${bunt(w, "der")}: ${weiter(0, n)}. Es ${v(n, "ist", "sind")} <b>${bunt(w, null, n)}</b>.`,
  palotes_q: "Welche Zahl zeigen diese Striche?",
  palotes_s: n => {
    const g = Math.floor(n / 5), r = n % 5;
    if (!g) return `Ich zähle die Striche: ${weiter(0, n)}. Es sind <b>${qty(n, "Strich")}</b>.`;
    return `${g === 1 ? "Eine Fünfergruppe sind 5." : `Jede Fünfergruppe sind 5: ${Array.from({ length: g }, (_, i) => 5 * (i + 1)).join(", ")}.`}${r ? ` Dann zähle ich die einzelnen Striche weiter: ${weiter(5 * g, n)}.` : ""} Es sind <b>${qty(n, "Strich")}</b>.`;
  },
  // m1.picto
  frutas: ["Äpfel", "Birnen", "Bananen", "Orangen"],
  frutas_o: ["Äpfel", "Birnen", "Bananen", "Orangen"],
  picto_q: f => `Schau auf das Bilddiagramm. Wie viele <b>${f}</b> sind es?`,
  picto_s: (f, n) => `Ich zähle in der Reihe „${f}“: ${weiter(0, n)}. ${sind(n, OBST[f])}.`,
  pmas_q: "Schau auf das Bilddiagramm. Wovon gibt es <b>am meisten</b>?",
  pmenos_q: "Schau auf das Bilddiagramm. Wovon gibt es <b>am wenigsten</b>?",
  pmas_s: (f, n, big) => `Die Reihe „<b>${f}</b>“ ist am ${big ? "längsten" : "kürzesten"}. Es ${v(n, "ist", "sind")} ${qty(n, OBST[f])}.`,
  pdif_q: (a, b) => `Schau auf das Bilddiagramm. Es gibt mehr ${a} als ${b}. Wie viele mehr?`,
  pdif_s: (a, b, r, la, lb) => `${la}: ${a}, ${lb}: ${b}. Ich rechne ${a} − ${b} = ${r}. Es ${v(r, "ist", "sind")} <b>${qty(r, OBST[la])}</b> mehr.`,
  ptot_q: "Schau auf das Bilddiagramm. Wie viele Früchte sind es <b>insgesamt</b>?",
  ptot_s: (rows, t) => `Ich zähle jede Reihe: ${rows.map(([f, n]) => `${f} ${n}`).join(", ")}. Dann rechne ich ${rows.map(r => r[1]).join(" + ")} = ${t}. Es sind <b>${t} Früchte</b>.`,
});
const OBST = { Äpfel: "Apfel", Birnen: "Birne", Bananen: "Banane", Orangen: "Orange" };
// «Kreis|rot» → «rote Kreise»; bunt(w, "der") → «roten Kreise»; bunt(w, null, 3) → «3 rote Kreise»; ohne Farbe «Kreise»
function bunt(x, d, n) {
  const [w, f] = x.split("|");
  if (d) return `${f ? DE.adj(f, w, 2, "n", d) + " " : ""}${noun(w, 2)}`;
  return np(w, n == null ? { pl: true, adj: f } : n === 1 ? { n, adj: f } : { n, adj: f });
}
function geld(parts) {
  let s = parts[0];
  if (parts.length === 1) return `Es ist nur ein Stück: ${s}.`;
  return `Ich beginne mit dem größten Wert, der ${s}. Dann rechne ich weiter: ${parts.slice(1).map(x => { const t = `${s} + ${x} = ${s + x}`; s += x; return t; }).join(", ")}.`;
}
// ── m1.mental ──
S.mental_q = (a, b, plus) => `Rechne im Kopf: <b>${a} ${plus ? "+" : "−"} ${b}</b>.`;
S.MT = {
  dec_s: (a, b, r, plus) => `Ich rechne mit den Zehnern: ${a} ${plus ? "+" : "−"} ${b} = ${r}. Also: ${a * 10} ${plus ? "+" : "−"} ${b * 10} = <b>${r * 10}</b>.`,
  uno_s: (n, r, plus) => plus ? `Plus 1 ist die nächste Zahl: ${n} + 1 = <b>${r}</b>.` : `Minus 1 ist die Zahl davor: ${n} − 1 = <b>${r}</b>.`,
  diez_s: (n, r, plus) => `${plus ? "Plus 10 ist ein Zehner mehr" : "Minus 10 ist ein Zehner weniger"}. Die Einer bleiben gleich: ${n} ${plus ? "+" : "−"} 10 = <b>${r}</b>.`,
  du_s: (d, u) => `${ZE(d / 10, u)} sind zusammen <b>${d + u}</b>.`,
  quitau_s: (n, u, r) => `Ich nehme ${v(u, "den Einer", `die ${u} Einer`)} weg. Es ${v(r / 10, "bleibt", "bleiben")} nur ${r / 10} Zehner: ${n} − ${u} = <b>${r}</b>.`,
  quitad_s: (n, d, r) => `Ich nehme ${v(d / 10, "den Zehner", `die ${d / 10} Zehner`)} weg. Es ${v(r, "bleibt", "bleiben")} nur ${r} Einer: ${n} − ${d} = <b>${r}</b>.`,
};
// ── m1.posicion1 ──
S.P1 = {
  q: Array(5).fill("Wo ist der Ball?"),
  o: [["Auf dem Tisch", "Unter dem Tisch"], ["Drinnen, in der Kiste", "Draußen, neben der Kiste"], ["Vor dem Auto", "Hinter dem Auto"], ["Nah am Haus", "Weit weg vom Haus"], ["Oben im Regal", "Unten im Regal"]],
  s: [["Der Ball liegt oben: <b>auf</b> dem Tisch.", "Der Ball liegt am Boden: <b>unter</b> dem Tisch."], ["Der Ball ist in der Kiste: Er ist <b>drinnen</b>.", "Der Ball ist nicht in der Kiste: Er ist <b>draußen</b>."],
    ["Das Auto schaut zum Ball. Dort sind auch die Lichter: Der Ball ist <b>vor</b> dem Auto.", "Das Auto schaut vom Ball weg: Der Ball ist <b>hinter</b> dem Auto."],
    ["Der Ball ist fast am Haus: Er ist <b>nah</b>.", "Zwischen Ball und Haus ist viel Platz: Der Ball ist <b>weit weg</b>."], ["Der Ball liegt auf dem oberen Regalbrett: <b>oben</b>.", "Der Ball liegt auf dem unteren Regalbrett: <b>unten</b>."]],
};
// ── m1.lado ──
const dem = x => DE.the(x.split(" ").pop(), "d");   // «der Apfel» → «dem Apfel»
S.LD = {
  fr: ["der Apfel", "die Birne", "die Banane", "die Orange"],
  fila_q: (f, right) => `Welches Obst liegt direkt <b>${right ? "rechts" : "links"}</b> neben ${dem(f)}?`,
  fila_s: (f, r, right) => `Beim Lesen beginne ich links und gehe nach rechts. ${right ? "Rechts" : "Links"} neben ${dem(f)} liegt <b>${r}</b>.`,
  nombres: ["Anna", "Leo", "Sarah", "Omar", "Linh", "Hugo", "Nora", "Emre"],
  frente_q: (n, right) => `${n} steht vor dir und schaut dich an. ${cap(pron(n))} hebt die <b>${right ? "rechte" : "linke"}</b> Hand. Wo siehst du diese Hand?`,
  frente_o: ["Auf meiner linken Seite", "Auf meiner rechten Seite"],
  frente_s: (n, right) => `${n} schaut dich an. Dann sind die Seiten vertauscht: ${cap(DE.det(DE.his(n), "Hand"))} ${right ? "rechte" : "linke"} Hand ist auf deiner <b>${right ? "linken" : "rechten"}</b> Seite.`,
};
// ── m1.ordinal: Autos und Kinder sind sächlich, Tage männlich; die Form mit «der, das» ist gleich ──
const ORD = Array.from({ length: 10 }, (_, i) => DE.ord(i + 1, "m"));
const wochentage = l => l.replace(/, (\d+\.)/g, " ($1)").replace(/; /g, ", ");
const WOCHE = "Die Woche: Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag.";
S.OC = {
  ord: ORD,
  col: ["rot", "blau", "grün", "gelb", "lila", "orange"],
  meta: "ZIEL",
  otra_esc: n => String(n),   // falsche Antwort: ohne Punkt
  paso: (c, o) => `das ${o} Auto ist ${c}`,
  carrera_s: (steps, c, o) => `Ich zähle vom Ziel aus: ${cap(steps.replace(/; /g, ", "))}. Das ${DE.adj(c, "Auto", 1, "n", "der")} Auto ist das <b>${o}</b>.`,
  lugar_q: c => `Autorennen! Das Ziel ist die karierte Fahne. Das wievielte Auto ist das <b>${DE.adj(c, "Auto", 1, "n", "der")}</b>?`,
  color_q: o => `Autorennen! Das Ziel ist die karierte Fahne. Welche Farbe hat das <b>${o}</b> Auto?`,
  lee_q: n => `Wie liest man „<b>${n}.</b>“?`,
  lee_s: (n, o, w) => `Nach der ${n} steht ein Punkt. Darum heißt es <b>${o}</b> und nicht „${w}“.`,
  esc_q: o => `Wie schreibt man „<b>${o}</b>“ mit Ziffern?`,
  esc_s: (o, n) => `Ich schreibe die Zahl und danach einen Punkt: <b>${n}.</b>`,
  desp_q: o => `Was kommt direkt <b>nach</b> „${o}“?`,
  ant_q: o => `Was kommt direkt <b>vor</b> „${o}“?`,
  sig_s: (seq, o, r, after) => `Ich zähle: ${seq}. Direkt ${after ? "nach" : "vor"} „${o}“ kommt „<b>${r}</b>“.`,
  ult_q: n => `In einer Reihe stehen ${n} Kinder. Das wievielte Kind ist das letzte?`,
  ult_s: (n, o) => `Es sind ${n} Kinder. Das letzte Kind ist das <b>${o}</b>.`,
  dias: S.dias,
  dia_q: o => `${WOCHE} Welcher Tag ist der <b>${o}</b>?`,
  dial_q: d => `${WOCHE} Der wievielte Tag ist der <b>${d}</b>?`,
  dia_s: (list, d, o) => `Ich zähle ab Montag: ${wochentage(list)}. Der ${o} Tag ist der <b>${d}</b>.`,
};
// ── m1.lineas ──
S.LN = {
  ac_q: "Ist diese Linie offen oder geschlossen?",
  ac_o: ["Offen", "Geschlossen"],
  abie_s: "Die Linie hat zwei Enden: Sie ist <b>offen</b>.",
  hueco_s: "Achtung, da ist eine kleine Lücke! Die Enden treffen sich nicht: Die Linie ist <b>offen</b>.",
  cerr_s: "Die Linie hat keine Enden. Sie geht einmal herum: Sie ist <b>geschlossen</b>.",
  rc_q: "Ist diese Linie gerade oder krumm?",
  rc_o: ["Gerade", "Krumm"],
  rc_s: ["Die Linie macht keine Kurve, wie der Rand von einem Lineal: Sie ist <b>gerade</b>.", "Die Linie macht Kurven, wie die Spur von einer Schnecke: Sie ist <b>krumm</b>."],
  corral_q: ["Der Zaun ist eine geschlossene Linie. Wie viele Schafe sind <b>drinnen</b>?", "Der Zaun ist eine geschlossene Linie. Wie viele Schafe sind <b>draußen</b>?", "Wie viele Schafe sind es <b>insgesamt</b>, drinnen und draußen?"],
  corral_s: [(a, o, r) => `Ich zähle die Schafe im Zaun: ${weiter(0, r)}. ${sind(r, "Schaf")}.`, (a, o, r) => `Ich zähle die Schafe außen: ${weiter(0, r)}. ${sind(r, "Schaf")}.`, (a, o, r) => `Drinnen ${v(a, "ist", "sind")} ${a}, draußen ${v(o, "ist", "sind")} ${o}: ${a} + ${o} = ${r}. ${sind(r, "Schaf")}.`],
  let_q: "Was schreibt man mit einer <b>geschlossenen</b> Linie?",
  let_s: g => `${g === "O" ? "Der Buchstabe O" : "Die Ziffer 0"} geht einmal herum: Die Linie ist <b>geschlossen</b>. Die anderen haben Enden. Sie sind offen.`,
  bank_q: w => `Was für eine Linie ist das: <b>${w}</b>?`,
  bank_o: [["Eine gerade Linie", "Eine krumme Linie"], ["Eine offene Linie", "Eine geschlossene Linie"]],
  bank_s: [[w => `${cap(w)}: Da ist keine Kurve. Das ist eine <b>gerade</b> Linie.`, w => `${cap(w)}: Da sind Kurven. Das ist eine <b>krumme</b> Linie.`],
    [w => `${cap(w)}: Da sind zwei Enden. Das ist eine <b>offene</b> Linie.`, w => `${cap(w)}: Da sind keine Enden. Das ist eine <b>geschlossene</b> Linie.`]],
  bank: [["der Rand von einem Lineal", 0, 0], ["der Rand von einem Blatt Papier, nur eine Seite", 0, 0], ["ein straffer Faden zwischen zwei Nägeln", 0, 0], ["die Spur von einer Schnecke, die im Kreis kriecht", 0, 1], ["ein Regenbogen", 0, 1],
    ["der Weg von einem Ball, der hüpft", 0, 1], ["der gemalte Weg von zu Hause zur Schule", 1, 0], ["ein loses Schuhband", 1, 0], ["der Buchstabe C", 1, 0], ["die Ziffer 2", 1, 0],
    ["der Rand von einer Münze", 1, 1], ["ein Reifen", 1, 1], ["ein Zaun um die Wiese, ohne Lücke", 1, 1], ["eine Linie um deine Hand herum, bis zurück zum Anfang", 1, 1, "Du malst um die Hand herum und kommst wieder am Anfang an. Es gibt keine Enden: Das ist eine <b>geschlossene</b> Linie."], ["der Buchstabe O", 1, 1]],
};
// ── m1.ayerhoy ──
const TEIL = ["Morgen", "Nachmittag", "Abend"];
S.AH = {
  dias: S.dias,
  q: [x => `Heute ist <b>${x}</b>. Welcher Tag ist morgen?`, x => `Heute ist <b>${x}</b>. Welcher Tag war gestern?`, x => `Gestern war <b>${x}</b>. Welcher Tag ist heute?`, x => `Morgen ist <b>${x}</b>. Welcher Tag ist heute?`],
  s: [(x, r) => `Morgen ist der nächste Tag. Nach dem ${x} kommt der <b>${r}</b>.`, (x, r) => `Gestern ist der Tag davor. Vor dem ${x} kommt der <b>${r}</b>.`, (x, r) => `Heute ist der Tag nach gestern. Nach dem ${x} kommt der <b>${r}</b>.`, (x, r) => `Heute ist der Tag vor morgen. Vor dem ${x} kommt der <b>${r}</b>.`],
  partes: TEIL,
  partes_o: TEIL.map(x => "Der " + x),
  parte_q: (p, after) => `Was kommt <b>${after ? "nach" : "vor"}</b> dem ${p}?`,
  parte_s: (p, r, after) => `So geht der Tag: Morgen, Nachmittag, Abend. ${after ? "Nach" : "Vor"} dem ${p} kommt der <b>${r}</b>.`,
  act: [["frühstücken wir", 0], ["machen wir uns für die Schule fertig", 0], ["essen wir nach der Schule eine Kleinigkeit", 1], ["essen wir zum letzten Mal am Tag", 2], ["sehen wir den Mond und die Sterne", 2], ["ziehen wir den Schlafanzug an", 2]],   // nach «Wann …»
  act_q: w => `Wann ${w}?`,
  act_o: TEIL.map(x => "Am " + x),
  act_s: (w, r) => `<b>Am ${cap(r.slice(3))}</b> ${w}. So geht der Tag: Morgen, Nachmittag, Abend.`,   // r kommt klein an: «am morgen»
  orden: [["die Socken anziehen", "die Schuhe anziehen"], ["den Samen pflanzen", "die Blume sehen"], ["aufwachen", "aufstehen"], ["sich in der Dusche nass machen", "sich abtrocknen"], ["Zahnpasta auf die Zahnbürste geben", "die Zähne putzen"],
    ["frühstücken", "zu Abend essen"], ["das Geschenk auspacken", "mit dem neuen Spielzeug spielen"], ["den Schlafanzug anziehen", "einschlafen"], ["das Glas füllen", "das Wasser trinken"], ["das Ei aufschlagen", "den Pfannkuchen backen"]],
  orden_q: (first, x, y) => `Was kommt <b>${first ? "zuerst" : "danach"}</b>: ${x} oder ${y}?`,
  orden_s: (a, b) => `<b>Zuerst</b>: ${a}. <b>Danach</b>: ${b}. Andersherum geht es nicht!`,
};
// ── m1.capacidad. Gefäße als «der|Krug», «der|rot|Krug», «ein|Tasse»; in(x) → «in den roten Krug» ──
const gef = (x, c) => { const p = x.split("|"); return np(p[p.length - 1], { det: p[0], adj: p.slice(1, -1), c }); };
const inn = x => "in " + gef(x, "a");
S.CP = {
  vaso_q: "Wie voll ist dieses Glas?",
  vaso_o: ["Voll", "Halb voll", "Leer"],
  vaso_s: ["Das Wasser geht bis oben: Das Glas ist <b>voll</b>.", "Das Wasser geht bis zur Mitte: Das Glas ist <b>halb voll</b>.", "Es ist kein Wasser im Glas: Das Glas ist <b>leer</b>."],
  recs: ["der|Krug", "der|Flasche", "der|Eimer", "der|Gießkanne", "der|Topf", "der|Schüssel"],
  jarras: ["der|rot|Krug", "der|blau|Krug", "der|grün|Krug"],
  quedan_r: [["der|Flasche", 3, 6], ["der|Krug", 3, 8], ["der|Schüssel", 5, 10], ["der|Topf", 6, 10], ["der|Gießkanne", 6, 10], ["der|Eimer", 8, 10]],
  en: r => cap(inn(r)),
  medir_q: r => `${cap(gef(r))} ist voll Wasser. Wir füllen damit gleich große Gläser. Wie viele Gläser Wasser passen ${inn(r)}?`,
  medir_s: n => `Ich zähle die vollen Gläser: ${weiter(0, n)}. Es passen <b>${qty(n, "Glas")}</b> hinein.`,
  comp_q: (rs, ns, more) => `${cap(inn(rs[0]))} passen ${qty(ns[0], "Glas")} Wasser, ${rs.slice(1).map((r, i) => `${inn(r)} ${ns[i + 1]}`).join(" und ")}. Wo passt <b>${rs.length > 2 ? more ? "am meisten" : "am wenigsten" : more ? "mehr" : "weniger"}</b> Wasser hinein?`,
  comp_s: (rs, ns, j, more) => `Die ${ns[j]} ist die ${rs.length > 2 ? more ? "größte" : "kleinste" : more ? "größere" : "kleinere"} Zahl. Die Antwort ist: <b>${inn(rs[j])}</b>.`,
  dif_q: (r1, a, r2, b) => `${cap(inn(r1))} passen ${qty(a, "Glas")} Wasser, ${inn(r2)} ${b}. Wie viele Gläser mehr passen ${inn(r1)}?`,
  dif_s: (r1, a, r2, b) => `Ich rechne ${a} − ${b} = ${a - b}. Es ${v(a - b, "passt", "passen")} <b>${qty(a - b, "Glas")}</b> mehr hinein.`,
  quedan_q: (r, n, u) => `${cap(gef(r))} ist voll. Damit kannst du ${qty(n, "Glas", "a")} füllen. ${v(u, "1 Glas ist", `${u} Gläser sind`)} schon voll. Wie viele Gläser kannst du noch füllen?`,
  quedan_s: (n, u) => `Ich rechne ${n} − ${u} = ${n - u}. Du kannst noch <b>${qty(n - u, "Glas", "a")}</b> füllen.`,
  pares: [["ein|Badewanne", "ein|Tasse"], ["ein|Eimer", "ein|Glas"], ["ein|Schwimmbecken", "ein|Badewanne"], ["ein|tief|Teller", "ein|Löffel"], ["ein|Krug", "ein|Glas"], ["ein|Topf", "ein|Tasse"], ["ein|Gießkanne", "ein|Glas"], ["ein|groß|Flasche", "ein|Löffel"]],
  pares_q: (a, b, more) => `Wo passt <b>${more ? "mehr" : "weniger"}</b> Wasser hinein: ${inn(a)} oder ${inn(b)}?`,
  pares_s: (big, small) => `${cap(inn(big))} passt viel mehr Wasser als ${inn(small)}.`,
};
// ── m1.pesar ──
const DING = { sandia: "Wassermelone", melon: "Melone", botella: "Wasser+Flasche", piedra: "Stein", libro: "Buch", manzana: "Apfel", naranja: "Orange", fresa: "Erdbeere", lapiz: "Bleistift", pluma: "Feder", hoja: "Blatt", globo: "Luftballon", pelota: "Wasser+Ball" };
const dingMap = f => Object.fromEntries(Object.entries(DING).map(([k, w]) => [k, f(w)]));
const dingDat = Object.fromEntries(Object.values(DING).map(w => [DE.the(w), DE.the(w, "d")]));   // «der Apfel» → «dem Apfel»
const trotz = l => ` Und ${l} ist sogar größer! Groß heißt nicht immer schwer.`;
S.PS = {
  nom: dingMap(w => noun(w)),
  art: dingMap(w => DE.the(w)),
  mas_q: "Schau auf die Waage. Was ist <b>schwerer</b>?",
  menos_q: "Schau auf die Waage. Was ist <b>leichter</b>?",
  bal_s: (h, l, big) => `Die Schale mit ${dingDat[h]} ist unten: ${cap(h)} ist <b>schwerer</b>, ${l} ist <b>leichter</b>.${big ? trotz(l) : ""}`,
  toys: [["der Roboter", "Roboter", "ein Roboter"], ["das Spielzeugauto", "Auto", "ein Spielzeugauto"], ["der Teddy", "Teddy", "ein Teddy"], ["der Ball", "Ball", "ein Ball"], ["der Lastwagen", "Lastwagen", "ein Lastwagen"], ["die Puppe", "Puppe", "eine Puppe"]],
  cubos_q: t => `Die Waage ist im Gleichgewicht. Wie viele Würfel wiegt ${t}?`,
  cubos_s: (t, n) => `Beide Seiten sind gleich schwer. ${cap(t)} wiegt so viel wie <b>${qty(n, "Würfel")}</b>.`,
  cmp_q: (a, x, b, y, more) => `${cap(a)} wiegt so viel wie ${qty(x, "Würfel")}. ${cap(b)} wiegt so viel wie ${qty(y, "Würfel")}. Was ist <b>${more ? "schwerer" : "leichter"}</b>?`,
  cmp_s: (t, mx, mn, more) => `${mx} Würfel sind mehr als ${mn} Würfel. <b>${cap(t)}</b> ist ${more ? "schwerer" : "leichter"}.`,
  dif_q: (a, x, b, y, h, l) => `${cap(a)} wiegt so viel wie ${qty(x, "Würfel")}. ${cap(b)} wiegt so viel wie ${qty(y, "Würfel")}. Wie viele Würfel mehr wiegt ${h}?`,
  dif_s: (mx, mn, h) => `Ich rechne ${mx} − ${mn} = ${mx - mn}. ${cap(h)} wiegt <b>${qty(mx - mn, "Würfel")}</b> mehr.`,
  sin_q: (a, b, more) => `Was ist <b>${more ? "schwerer" : "leichter"}</b>: ${a} oder ${b}?`,
  sin_s: (h, l, big) => `${cap(h)} ist schwerer als ${l}. Auf der Waage geht die Schale mit ${dingDat[h]} nach unten.${big ? trotz(l) : ""}`,
};
// ── m1.giros: Mika, der Marienkäfer (er) ──
const NACH = { R: "nach rechts", L: "nach links", U: "nach oben", D: "nach unten" };
S.GR = {
  gira: ["Dreh dich nach rechts", "Dreh dich nach links", "Mach eine halbe Drehung", "Mach eine ganze Drehung"],
  otra: "mach noch eine halbe Drehung",
  y: (a, b) => `${a}. Dann ${b}`,
  paso: (t, d) => `„${cap(t)}“: Jetzt schaut Mika ${d}.`,
  dirs: ["Nach oben", "Nach rechts", "Nach unten", "Nach links"],
  giro_q: i => `Mika schaut nach oben. Du sagst: „${i}!“ Wohin schaut er jetzt?`,
  giro_s: (steps, d) => `${steps} Am Ende schaut Mika <b>${d}</b>.`,
  hacia: NACH,
  cuenta: seq => {
    const g = [];
    seq.forEach(m => { if (g.length && g[g.length - 1][0] === m) g[g.length - 1][1]++; else g.push([m, 1]); });
    return DE.and(g.map(([m, n], i) => `${i ? n : qty(n, "Kästchen")} ${NACH[m]}`));
  },
  flechas_q: "Mika steht auf dem rosa Kästchen. Welche Pfeile führen zur Blume? (Ein Pfeil ist ein Kästchen.)",
  flechas_s: c => `Das rosa Kästchen zähle ich nicht mit. Mika geht ${c}.`,
  llega_q: a => `Mika startet auf dem rosa Kästchen und geht so: <b>${a}</b>. Wohin kommt er?`,
  premios: ["Blume", "Blatt", "Pilz"],
  premios_o: ["Zur Blume", "Zum Blatt", "Zum Pilz"],
  llega_s: (c, p) => `Mika geht ${c}. Er kommt <b>${prep("zu", p, "d")}</b>.`,
  cuantos_q: (a, h) => `Ein Roboter geht so: <b>${a}</b>. Wie viele Kästchen geht er ${h}?`,
  cuantos_s: (f, n, h) => `Ich zähle nur die Pfeile ${f}. Der Roboter geht <b>${qty(n, "Kästchen")}</b> ${h}.`,
  total_q: a => `Ein Roboter geht so: <b>${a}</b>. Wie viele Kästchen geht er insgesamt?`,
  total_s: n => `Ein Pfeil ist ein Kästchen. Ich zähle alle Pfeile: <b>${qty(n, "Kästchen")}</b>.`,
};
// ── m1.estimar ──
S.ES = {
  objs: [["Knopf", 0], ["Murmel", 1], ["Wäscheklammer", 1], ["Bohne", 0], ["Nudel", 0]],
  nombres: ["Linh", "Hugo", "Leo", "Anna", "Sarah", "Omar", "Emre", "Lucia"],
  canicas: "Murmel",
  unos: t => `Ungefähr ${t}`,
  mont_q: o => `Im Kästchen sind 10 ${noun(o, 10)}. Wie viele ${noun(o, "pl")} sind ungefähr im großen Haufen?`,
  mont_s: (g, seq, t, n) => `Der Haufen ist so groß wie ${g} Zehnergruppen: ${seq}. Es sind <b>ungefähr ${t}</b>. (Genau sind es ${n}.)`,
  pun_q: (o, f, p) => `In deine Hand passen ungefähr 10 ${noun(o, 10)}. Du nimmst ${DE.times(p)} eine Hand voll. Wie viele ${noun(o, "pl")} sind das ungefähr?`,
  pun_s: (seq, t, o) => `Ich zähle in Zehnerschritten: ${seq}. Es sind ungefähr <b>${qty(t, o)}</b>.`,
  grup_q: (o, f, g, s) => `Du hast viele ${noun(o, "pl")} und legst Zehnergruppen. Es werden ${qty(g, "Gruppe")}, und ${v(s, "1 bleibt", `${s} bleiben`)} übrig. Wie viele ${noun(o, "pl")} sind es genau?`,
  grup_s: (g, s, t) => `${g} Zehner sind ${g * 10}. Dazu ${v(s, "kommt", "kommen")} ${s}: ${g * 10} + ${s} = <b>${t}</b>.`,
  quien_q: (o, f, a, e1, b, e2, n) => `In einem Glas sind ${noun(o, "pl")}. ${a} schätzt: „Ungefähr ${e1}.“ ${b} schätzt: „Ungefähr ${e2}.“ Dann zählen sie: Es sind ${n}. Wer hat besser geschätzt?`,
  quien_s: (n, g, b, who) => `${n} ist näher an ${g} als an ${b}. Besser geschätzt hat <b>${who}</b>.`,
  bien_q: (o, f, a, e, n) => `In einer Kiste sind ${noun(o, "pl")}. ${a} schätzt: „Ungefähr ${e === 1000 ? "tausend" : e}.“ Dann zählt ${pron(a)}: Es sind ${n}. Ist das gut geschätzt?`,
  bien_o: ["Ja, es ist nah dran.", "Nein, es ist weit weg."],
  bien_s: (e, n, ok) => ok ? `${n} ist nah an ${e}: <b>Ja</b>, das ist gut geschätzt.` : `${e === 1000 ? "Tausend" : e} ist weit weg von ${n}: <b>Nein</b>, das ist nicht gut geschätzt.`,
};
DE.wrap(S);
})();
