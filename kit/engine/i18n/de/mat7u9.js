/* WikiAula — Texte von gen/mat7u9.js (Mathematik, Klasse 7, Kapitel 9: Vielecke und Dreiecke), auf Deutsch.
   Trapez: mindestens ein Paar paralleler Seiten (deshalb steht bei der Antwort «aber kein Parallelogramm»).
   Umkreismittelpunkt, Inkreismittelpunkt, Schwerpunkt, Höhenschnittpunkt; Passante, Tangente, Sekante. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m7 = G.m7 || {};
const DE = window.WA.I18N.de.gram;
const { and, cap } = DE;
Object.assign(S, {
  // m7.po.diagonales, m7.po.lados
  po_names: { 3: "Dreieck", 4: "Viereck", 5: "Fünfeck", 6: "Sechseck", 7: "Siebeneck", 8: "Achteck", 9: "Neuneck", 10: "Zehneck", 11: "Elfeck", 12: "Zwölfeck" },
  po_diag_q: (n, name) => `Wie viele Diagonalen hat ein ${name}?`,
  po_diag_s: (n, r) => `Von jedem der ${n} Eckpunkte ${n === 4 ? "geht" : "gehen"} ${n} − 3 = ${n - 3} ${n === 4 ? "Diagonale" : "Diagonalen"} aus. Dabei zählen wir jede Diagonale doppelt, einmal an jedem Ende. Deshalb teilen wir durch 2: ${n} · ${n - 3} : 2 = <b>${r}</b> ${r === 1 ? "Diagonale" : "Diagonalen"}.`,
  po_lados_q: name => `Wie viele Seiten hat ein <b>${name}</b>?`,
  po_lados_s: (name, n) => `Ein ${name} hat <b>${n} Seiten</b> (und auch ${n} Eckpunkte und ${n} Winkel).`,
  // m7.tr.lados, m7.tr.angulos, m7.tr.desigualdad
  tr_lados_q: (a, b, c) => `Die Seiten eines Dreiecks sind ${a} cm, ${b} cm und ${c} cm lang. Welcher Name passt am genauesten?`,
  tr_lados: ["Gleichseitig", "Gleichschenklig", "Unregelmäßig"],
  tr_lados_s: [
    "Alle drei Seiten sind gleich lang: Das Dreieck ist <b>gleichseitig</b>.",
    "Genau zwei Seiten sind gleich lang: Das Dreieck ist <b>gleichschenklig</b>.",
    "Alle drei Seiten sind verschieden lang: Das Dreieck ist <b>unregelmäßig</b>.",
  ],
  tr_ang_q: (a, b, c) => `Die Winkel eines Dreiecks sind ${a}°, ${b}° und ${c}° groß. Was für ein Dreieck ist das?`,
  tr_ang: ["Spitzwinklig", "Rechtwinklig", "Stumpfwinklig"],
  tr_ang_s: [
    "Alle drei Winkel sind spitz: Das Dreieck ist <b>spitzwinklig</b>.",
    "Ein Winkel ist ein rechter Winkel (90°): Das Dreieck ist <b>rechtwinklig</b>.",
    "Ein Winkel ist stumpf (größer als 90°): Das Dreieck ist <b>stumpfwinklig</b>.",
  ],
  tr_des_q: (a, b, c) => `Kann man aus drei Strecken mit den Längen ${a} cm, ${b} cm und ${c} cm ein Dreieck zeichnen?`,
  tr_des_s: (big, sum, ok) => `Jede Seite muss kürzer sein als die beiden anderen zusammen. Die längste Strecke ist ${big} cm lang, die beiden anderen sind zusammen ${sum} cm lang: ${ok ? "<b>Ja</b>, das geht." : "<b>Nein</b>, das geht nicht (das Dreieck würde sich nicht schließen)."}`,
  // m7.tr.notables
  tr_not: [
    ["Wie heißt der Mittelpunkt des Kreises, der durch alle drei Eckpunkte eines Dreiecks geht?", 0],
    ["In welchem Punkt schneiden sich die drei Mittelsenkrechten eines Dreiecks?", 0],
    ["Wie heißt der Mittelpunkt des Kreises, der alle drei Seiten eines Dreiecks von innen berührt?", 1],
    ["In welchem Punkt schneiden sich die drei Winkelhalbierenden eines Dreiecks?", 1],
    ["In welchem Punkt schneiden sich die drei Seitenhalbierenden eines Dreiecks?", 2],
    ["In welchem Punkt muss man ein Dreieck aus Pappe stützen, damit es im Gleichgewicht bleibt?", 2],
    ["In welchem Punkt schneiden sich die drei Höhen eines Dreiecks (oder ihre Verlängerungen)?", 3],
  ],
  tr_not_opts: ["Umkreismittelpunkt", "Inkreismittelpunkt", "Schwerpunkt", "Höhenschnittpunkt"],
  tr_not2: {
    // 0 Umkreismittelpunkt, 1 Inkreismittelpunkt, 2 Schwerpunkt
    sit_q: [
      R => { const [x, y] = R.pick([["Eine Antenne", "Dörfern"], ["Ein Wasserspeicher", "Dörfern"], ["Ein Brunnen", "Häusern"], ["Eine Laterne", "Parkbänken"], ["Eine Sporthalle", "Schulen"], ["Eine Arztpraxis", "Dörfern"]]); return `${x} soll von drei ${y} gleich weit entfernt sein. Die drei liegen nicht auf einer Geraden, sondern bilden ein Dreieck. Welchen Punkt dieses Dreiecks muss man suchen?`; },
      R => `Auf ${R.pick(["einem dreieckigen Platz", "einem dreieckigen Hof", "einer dreieckigen Wiese", "einem dreieckigen Grundstück"])} soll ${R.pick(["ein runder Brunnen", "ein rundes Blumenbeet", "ein rundes Wasserbecken", "eine runde Bühne"])} entstehen, und zwar so groß wie möglich: Der Rand soll alle drei Seiten berühren. In welchem Punkt des Dreiecks liegt der Mittelpunkt?`,
      R => R.pick([
        "Du bastelst einen Kreisel aus einem Dreieck aus Pappe. In welchem Punkt musst du das Stäbchen hineinstecken, damit er im Gleichgewicht ist?",
        "Du möchtest eine dreieckige Platte auf einer Bleistiftspitze balancieren. In welchem Punkt musst du sie stützen, damit sie im Gleichgewicht bleibt?",
        "Ein dreieckiges Schild soll an einem einzigen Faden waagerecht hängen. In welchem Punkt muss man den Faden befestigen?",
      ]),
    ],
    sit_s: [
      "Ein Punkt, der von allen drei Eckpunkten gleich weit entfernt ist, liegt auf allen drei Mittelsenkrechten: Es ist der <b>Umkreismittelpunkt</b>. Es genügt, zwei Mittelsenkrechten zu zeichnen und ihren Schnittpunkt zu suchen.",
      "Der größte Kreis, der in das Dreieck passt, ist der Inkreis. Sein Mittelpunkt hat von allen drei Seiten den gleichen Abstand und liegt deshalb auf den Winkelhalbierenden: Es ist der <b>Inkreismittelpunkt</b>.",
      "Im Gleichgewicht ist das Dreieck in dem Punkt, in dem sich die Seitenhalbierenden schneiden: im <b>Schwerpunkt</b>.",
    ],
    rectas: ["Die Mittelsenkrechten", "Die Winkelhalbierenden", "Die Seitenhalbierenden", "Die Höhen"],
    rectas_q: p => `Welche Linien des Dreiecks muss man zeichnen, um den <b>${cap(p)}</b> zu finden?`,
    tipos: ["spitzwinkligen", "rechtwinkligen", "stumpfwinkligen"],
    donde: ["Im Inneren des Dreiecks", "Genau auf einer Seite oder in einem Eckpunkt", "Außerhalb des Dreiecks"],
    donde_q: (t, p) => `Wo liegt in einem <b>${t}</b> Dreieck der <b>${cap(p)}</b>?`,
    donde_s: (t, p) => p === 1 || p === 2
      ? `Der ${p === 1 ? "Inkreismittelpunkt" : "Schwerpunkt"} liegt in jedem Dreieck <b>innen</b>, egal, welche Form es hat.`
      : t === 0 ? "In einem spitzwinkligen Dreieck liegen alle vier besonderen Punkte <b>innen</b>."
      : t === 1 ? (p === 0 ? "In einem rechtwinkligen Dreieck liegt der Umkreismittelpunkt <b>genau auf einer Seite</b>: im Mittelpunkt der Hypotenuse." : "In einem rechtwinkligen Dreieck sind die beiden Katheten zugleich Höhen. Sie schneiden sich im Eckpunkt des rechten Winkels: Der Höhenschnittpunkt liegt <b>in einem Eckpunkt</b>.")
      : (p === 0 ? "In einem stumpfwinkligen Dreieck liegt der Umkreismittelpunkt <b>außerhalb</b>, auf der anderen Seite der längsten Seite." : "In einem stumpfwinkligen Dreieck treffen zwei Höhen auf die Verlängerungen der Seiten. Der Höhenschnittpunkt liegt deshalb <b>außerhalb</b>."),
    hip_q: h => `In einem rechtwinkligen Dreieck ist die Hypotenuse ${h} cm lang. Wie lang ist der Radius des Umkreises (in cm)?`,
    hip_s: (h, r) => `In einem rechtwinkligen Dreieck liegt der Umkreismittelpunkt im Mittelpunkt der Hypotenuse, und der Umkreis geht durch ihre beiden Endpunkte. Der Radius ist also halb so lang wie die Hypotenuse: ${h} cm : 2 = <b>${r} cm</b>.`,
    bar_q: m => `Eine Seitenhalbierende eines Dreiecks ist ${m} cm lang. Wie weit ist der Schwerpunkt von dem Eckpunkt entfernt, in dem sie beginnt (in cm)?`,
    bar_s: (m, p, r) => `Der Schwerpunkt teilt die Seitenhalbierende in zwei Stücke, und das Stück bis zum Eckpunkt ist doppelt so lang wie das andere. Wir denken uns also 3 gleiche Teile: ${m} cm : 3 = ${p} cm. Vom Eckpunkt bis zum Schwerpunkt sind es 2 davon: 2 · ${p} cm = <b>${r} cm</b>.`,
  },
  tr_not_s: [
    "Die Mittelsenkrechten schneiden sich im <b>Umkreismittelpunkt</b>. Er ist von allen drei Eckpunkten gleich weit entfernt.",
    "Die Winkelhalbierenden schneiden sich im <b>Inkreismittelpunkt</b>. Er hat von allen drei Seiten den gleichen Abstand.",
    "Die Seitenhalbierenden schneiden sich im <b>Schwerpunkt</b>. In ihm ist das Dreieck im Gleichgewicht.",
    "Die Höhen schneiden sich im <b>Höhenschnittpunkt</b>. In einem stumpfwinkligen Dreieck liegt er außerhalb.",
  ],
  // m7.cu.tipo: [Eigenschaften, passende Namen (Nummern in cu_opts), Begründung]
  cu_props: [
    ["Alle vier Seiten sind gleich lang, und alle vier Winkel sind rechte Winkel.", [0, 1, 2], "Zwei Paare paralleler Seiten → Parallelogramm. Vier rechte Winkel → Rechteck. Vier gleich lange Seiten → Raute. Beides zugleich → Quadrat."],
    ["Gegenüberliegende Seiten sind parallel und gleich lang, und alle vier Winkel sind rechte Winkel, aber nicht alle Seiten sind gleich lang.", [1], "Zwei Paare paralleler Seiten → Parallelogramm. Vier rechte Winkel → Rechteck. Weil nicht alle vier Seiten gleich lang sind, ist es kein Quadrat und keine Raute."],
    ["Alle vier Seiten sind gleich lang, aber es gibt keine rechten Winkel.", [2], "Vier gleich lange Seiten → Raute. Ohne rechte Winkel ist es kein Quadrat und kein Rechteck."],
    ["Gegenüberliegende Seiten sind parallel und gleich lang, aber es gibt keine rechten Winkel, und nicht alle vier Seiten sind gleich lang.", [3], "Zwei Paare paralleler Seiten → Parallelogramm. Ohne rechte Winkel und ohne vier gleich lange Seiten → allgemeines Parallelogramm."],
    ["Es gibt nur ein einziges Paar paralleler Seiten.", [4], "Genau ein Paar paralleler Seiten → Trapez, aber kein Parallelogramm."],
    ["Es gibt keine parallelen Seiten.", [5], "Kein einziges Paar paralleler Seiten → allgemeines Viereck."],
  ],
  cu_q: p => `<i>${p}</i><br>Welche Namen passen zu diesem Viereck? Markiere alle, die stimmen.`,
  cu_opts: ["Quadrat", "Rechteck", "Raute", "Allgemeines Parallelogramm", "Trapez, aber kein Parallelogramm", "Allgemeines Viereck"],
  // die Namen kommen kleingeschrieben an
  cu_s: (why, names) => {
    const N = { quadrat: "ein <b>Quadrat</b>", rechteck: "ein <b>Rechteck</b>", raute: "eine <b>Raute</b>", "allgemeines parallelogramm": "ein <b>allgemeines Parallelogramm</b>", "trapez, aber kein parallelogramm": "ein <b>Trapez</b>", "allgemeines viereck": "ein <b>allgemeines Viereck</b>" };
    return `${why} Es ist also ${names.length > 1 ? `${and(names.map(x => N[x]))} (der genaueste Name ist „Quadrat“)` : N[names[0]]}.`;
  },
  // m7.cu.angulos
  cu_ang_q: a => `Ein Winkel eines Parallelogramms ist <b>${a}°</b> groß. Wie groß ist der benachbarte Winkel (in Grad)?`,
  cu_ang_s: (a, r) => `In einem Parallelogramm sind zwei benachbarte Winkel zusammen 180° groß: 180° − ${a}° = <b>${r}°</b>. (Gegenüberliegende Winkel sind gleich groß.)`,
  // m7.ci.radio, m7.ci.posicion
  ci_rd_q: (r, toD) => toD ? `Ein Kreis hat einen Radius von ${r} cm. Wie lang ist sein Durchmesser (in cm)?` : `Ein Kreis hat einen Durchmesser von ${r} cm. Wie lang ist sein Radius (in cm)?`,
  ci_rd_s: (v, r, toD) => toD ? `Der Durchmesser ist doppelt so lang wie der Radius: 2 · ${v} cm = <b>${r} cm</b>.` : `Der Radius ist halb so lang wie der Durchmesser: ${v} cm : 2 = <b>${r} cm</b>.`,
  ci_pos_q: (r, d) => `Ein Kreis hat einen Radius von ${r} cm. Ein Punkt ${d ? `ist ${d} cm vom Mittelpunkt entfernt` : "liegt genau im Mittelpunkt (Entfernung 0 cm)"}. Wo liegt dieser Punkt?`,
  ci_pos: ["Im Kreis", "Auf der Kreislinie", "Außerhalb des Kreises"],
  ci_pos_s: (r, d, k) => `Wir vergleichen die Entfernung vom Mittelpunkt (${d} cm) mit dem Radius (${r} cm): ${["Sie ist kleiner, also liegt der Punkt <b>im Kreis</b>", "Beide sind gleich, also liegt der Punkt <b>auf der Kreislinie</b>", "Sie ist größer, also liegt der Punkt <b>außerhalb</b>"][k]}.`,
  ci_rec_q: (r, d) => `Ein Kreis hat einen Radius von ${r} cm. Eine Gerade ${d ? `ist ${d} cm von seinem Mittelpunkt entfernt` : "geht durch seinen Mittelpunkt (Abstand 0 cm)"}. Was für eine Gerade ist das?`,
  ci_rec: ["Eine Sekante (sie schneidet den Kreis in zwei Punkten)", "Eine Tangente (sie berührt den Kreis in einem Punkt)", "Eine Passante (sie trifft den Kreis nicht)"],
  ci_rec_s: (r, d, k) => `Wir vergleichen den Abstand vom Mittelpunkt (${d} cm) mit dem Radius (${r} cm): ${["Er ist kleiner, also ist die Gerade eine <b>Sekante</b>", "Beide sind gleich, also ist die Gerade eine <b>Tangente</b>", "Er ist größer, also ist die Gerade eine <b>Passante</b>"][k]}.`,
});
DE.wrap(S);
})();
