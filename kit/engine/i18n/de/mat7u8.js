/* WikiAula — Texte von gen/mat7u8.js (Mathematik, Klasse 7, Kapitel 8: Geraden und Winkel), auf Deutsch. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m7 = G.m7 || {};
const DE = window.WA.I18N.de.gram;
const { qty, noun } = DE;
const uhr = (h, m) => `${h}${/^0+$/.test(String(m)) ? "" : ":" + m} Uhr`;
Object.assign(S, {
  // m7.an.complementario
  an_comp_q: (a, c) => `Wie groß ist der ${c ? "Komplementwinkel" : "Supplementwinkel"} zu einem Winkel von <b>${a}°</b> (in Grad)?`,
  an_comp_s: (a, c, r) => `${c ? "Zwei Komplementwinkel sind zusammen 90° groß" : "Zwei Supplementwinkel sind zusammen 180° groß"}: ${c ? 90 : 180}° − ${a}° = <b>${r}°</b>.`,
  // m7.an.triangulo und m7.an.cuadrilatero
  an_tri_q: (a, b) => `Zwei Winkel eines Dreiecks sind <b>${a}°</b> und <b>${b}°</b> groß. Wie groß ist der dritte Winkel (in Grad)?`,
  an_tri_s: (a, b, r) => `Die drei Winkel eines Dreiecks sind zusammen 180° groß: 180° − ${a}° − ${b}° = <b>${r}°</b>.`,
  an_cua_q: (a, b, c) => `Drei Winkel eines Vierecks sind ${a}°, ${b}° und ${c}° groß. Wie groß ist der vierte Winkel (in Grad)?`,
  an_cua_s: (a, b, c, r) => `Die vier Winkel eines Vierecks sind zusammen 360° groß: 360° − ${a}° − ${b}° − ${c}° = <b>${r}°</b>.`,
  // m7.an.tipo
  an_tipo_q: a => `Wie nennt man einen Winkel von <b>${a}</b>?`,
  an_tipos: ["Spitzer Winkel", "Rechter Winkel", "Stumpfer Winkel", "Gestreckter Winkel"],
  an_tipo_s: [
    "Er ist kleiner als 90°: Es ist ein <b>spitzer</b> Winkel.",
    "Er ist genau 90° groß: Es ist ein <b>rechter</b> Winkel.",
    "Er ist größer als 90° und kleiner als 180°: Es ist ein <b>stumpfer</b> Winkel.",
    "Er ist genau 180° groß: Es ist ein <b>gestreckter</b> Winkel.",
  ],
  // m7.an.paralelas (die Geraden heißen im Bild g und h: an_par_l)
  an_par_l: ["g", "h"],
  an_par_q: "Die Geraden g und h sind parallel. Wie groß ist der Winkel, der mit dem Fragezeichen markiert ist (in Grad)?",
  an_par_s_eq: a => `Die beiden Winkel sind Scheitelwinkel, Stufenwinkel oder Wechselwinkel an parallelen Geraden. Deshalb sind sie gleich groß: <b>${a}°</b>.`,
  an_par_s_sup: (a, r) => `Der eine Winkel ist so groß wie der Nebenwinkel des anderen, und zwei Nebenwinkel sind zusammen 180° groß: 180° − ${a}° = <b>${r}°</b>.`,
  an_par_s: (rel, a, r) => ({
    opuestos: `Die Winkel liegen sich an demselben Schnittpunkt gegenüber: Es sind <b>Scheitelwinkel</b>, und die sind gleich groß, <b>${r}°</b>.`,
    adyacentes: `Die Winkel liegen an demselben Schnittpunkt nebeneinander: Es sind <b>Nebenwinkel</b>. Zusammen bilden sie einen gestreckten Winkel, also 180°: 180° − ${a}° = <b>${r}°</b>.`,
    correspondientes: `Die Winkel liegen an beiden Schnittpunkten an derselben Stelle: Es sind <b>Stufenwinkel</b>, und die sind an parallelen Geraden gleich groß, <b>${r}°</b>.`,
    alt_int: `Die Winkel liegen zwischen den Parallelen, aber auf verschiedenen Seiten der schrägen Geraden (sie bilden ein „Z“): Es sind <b>Wechselwinkel</b>, und die sind an parallelen Geraden gleich groß, <b>${r}°</b>.`,
    alt_ext: `Die Winkel liegen außerhalb der Parallelen und auf verschiedenen Seiten der schrägen Geraden: Es sind <b>äußere Wechselwinkel</b>, und die sind an parallelen Geraden gleich groß, <b>${r}°</b>.`,
    distintos: `An jedem Schnittpunkt kommen nur zwei Winkelgrößen vor, eine spitze und eine stumpfe, zusammen 180°. Der Winkel von ${a}° ist ${a < 90 ? "spitz" : "stumpf"}, der gesuchte ist ${a < 90 ? "stumpf" : "spitz"}: 180° − ${a}° = <b>${r}°</b>.`,
  })[rel],
  // m7.an.sxsuma, sxresta, sxmult, sxconv: Grad, Minuten, Sekunden
  an_sx_q: e => `Berechne: <b>${e}</b>`,
  an_sx_f: ["Grad (°)", "Minuten (′)", "Sekunden (″)"],
  an_sx_carry: (exc, conv, q, sum) => `${exc} = ${conv}: Wir übertragen ${q} und rechnen ${sum}.`,
  an_sx_sum_s: (raw, steps, r) => `Wir addieren jede Einheit für sich: ${raw}.` + (steps.length ? "<br>" + steps.join("<br>") : " Wir müssen nichts übertragen, denn keine Einheit erreicht 60.") + `<br>Ergebnis: <b>${r}</b>.`,
  an_sx_borrow: (u, b, a, pide, res) => { const [x, y] = pide.split(" = "); return `Von ${a} können wir ${b} nicht subtrahieren. Wir wandeln ${x} in ${y} um: ${res}.`; },
  an_sx_borrow0: (b, a, res) => `Von ${a} können wir ${b} nicht subtrahieren, und Minuten zum Umwandeln gibt es nicht (0′). Wir wandeln zuerst 1° in 60′ um und davon 1′ in 60″: ${res}.`,
  // Fehlen auch die Minuten (0′), wird zuerst 1° umgewandelt; der Code rechnet dort mit −1′
  an_sx_res_s: (prep, op, r) => (prep.length === 2 && /[-−]1′/.test(prep[0])
    ? `${/^Von \d+″ können wir \d+″ nicht subtrahieren/.exec(prep[0])[0]}, und Minuten zum Umwandeln gibt es keine (0′). Deshalb wandeln wir zuerst 1° in 60′ um und davon 1′ in 60″: ${op.split(/\s−\s/)[0]}.<br>`
    : prep.length ? prep.join("<br>") + "<br>" : "Wir müssen nichts umwandeln.<br>") + `Wir subtrahieren jede Einheit für sich: ${op} = <b>${r}</b>.`,
  an_sx_div_g: (D, n, d, r) => r ? `Grad: ${D} : ${n} = ${d} Rest ${r}. Übrig ${r === 1 ? "bleibt" : "bleiben"} ${r}° = ${60 * r}′.` : `Grad: ${D}° : ${n} = ${d}°. Es bleibt nichts übrig.`,
  an_sx_div_m: (r1, M, mt, n, m, r2) => `Minuten: ${r1 ? `${60 * r1}′ + ${M}′ = ${mt}′ und ` : ""}`
    + (r2 > 0 ? `${mt} : ${n} = ${m} Rest ${r2}. Übrig ${r2 === 1 ? "bleibt" : "bleiben"} ${r2}′ = ${60 * r2}″.` : `${mt}′ : ${n} = ${m}′.${r2 < 0 ? "" : " Es bleibt nichts übrig."}`),
  an_sx_div_s: (r2, sg, st, n, s) => `Sekunden: ${r2 ? `${60 * r2}″ + ${sg}″ = ${st}″ und ` : ""}${st}″ : ${n} = ${s}″.`,
  an_sx_res: "Ergebnis",
  an_sx_mul_s: (raw, steps, r) => `Wir multiplizieren jede Einheit für sich: ${raw}.` + (steps.length ? "<br>" + steps.join("<br>") : " Wir müssen nichts übertragen, denn keine Einheit erreicht 60.") + `<br>Ergebnis: <b>${r}</b>.`,
  an_sx_conv_q: a => `Schreibe <b>${a}°</b> in Grad, Minuten und Sekunden.`,
  an_sx_conv_s: (d, fr, mins, m, rest, s, r) => `Grad: Vor dem Komma steht ${d}, also ${d}°.<br>Minuten: ${fr} · 60′ = ${mins}′.`
    + (rest ? `<br>Das sind ${m}′, und ${rest}′ bleiben übrig. Sekunden: ${rest} · 60″ = ${s}″.` : "") + `<br>Ergebnis: <b>${r}</b>.`,
  an_sx_seg_q: a => `Wie viele Sekunden sind <b>${a}</b>?`,
  an_sx_seg_s: (d, ds, m, ms, s, r) => `Ein Grad hat 3600″ und eine Minute 60″. ${d}° = ${d} · 3600″ = ${ds}″ und ${m}′ = ${m} · 60″ = ${ms}″. Zusammen: ${ds}″ + ${ms}″ + ${s}″ = ${r}″, also <b>${r}</b> Sekunden.`,
  // m7.an.poligono
  an_pols: { 3: "Dreieck", 4: "Viereck", 5: "Fünfeck", 6: "Sechseck", 7: "Siebeneck", 8: "Achteck", 9: "Neuneck", 10: "Zehneck", 12: "Zwölfeck" },
  an_pol_q: (n, name) => `Wie groß ist die Winkelsumme in einem ${name} (in Grad)?`,
  an_pol_s: (n, r) => `Von einem Eckpunkt aus lässt sich ein Vieleck mit n Ecken in n − 2 Dreiecke zerlegen, hier in ${n} − 2 = ${n - 2}. Jedes Dreieck hat die Winkelsumme 180°: ${n - 2} · 180° = <b>${r}°</b>.`,
  an_reg_q: (n, name) => `Wie groß ist jeder Innenwinkel in einem regelmäßigen ${name} (in Grad)?`,
  an_reg_s: (n, sum, r) => `Winkelsumme: (${n} − 2) · 180° = ${sum}°. Alle ${n} Winkel sind gleich groß: ${sum}° : ${n} = <b>${r}°</b>.`,
  // m7.an.notables: Mittelsenkrechte und Winkelhalbierende
  an_med_q: d => `Ein Punkt P liegt auf der Mittelsenkrechten der Strecke AB und ist ${d} cm von A entfernt. Wie weit ist er von B entfernt (in cm)?`,
  an_med_s: d => `Jeder Punkt der Mittelsenkrechten ist von beiden Endpunkten der Strecke gleich weit entfernt: PB = PA = <b>${d} cm</b>.`,
  an_med2_q: l => `Eine Strecke AB ist ${l} cm lang. Die Mittelsenkrechte schneidet sie im Punkt M. Wie lang ist die Strecke AM (in cm)?`,
  an_med2_s: (l, r) => `Die Mittelsenkrechte geht durch den Mittelpunkt der Strecke: AM = ${l} cm : 2 = <b>${r} cm</b>.`,
  an_bis_q: a => `Die Winkelhalbierende teilt einen Winkel von ${a}° in zwei gleich große Winkel. Wie groß ist jeder von ihnen (in Grad)?`,
  an_bis_s: (a, r, sx) => `Die Winkelhalbierende teilt den Winkel in zwei Hälften: ${a}° : 2 = <b>${r}°</b>${sx ? ` (in Grad und Minuten: ${sx}, denn 0,5° = 30′)` : ""}.`,
  // m7.an.medbis
  mb_bis_q: a => `Die Winkelhalbierende teilt einen Winkel von <b>${a}</b> in zwei gleich große Winkel. Wie groß ist jeder von ihnen (in Grad und Minuten)?`,
  mb_bis_s: (a, D, d, r, M, mt, m, res) => `Die Winkelhalbierende teilt den Winkel in zwei Hälften. Wir teilen also ${a} durch 2.<br>`
    + (r ? `Grad: ${D} : 2 = ${d} Rest 1. Übrig bleibt 1° = 60′.<br>Minuten: ${M ? `60′ + ${M}′ = ${mt}′ und ` : ""}${mt}′ : 2 = ${m}′.` : `Grad: ${D}° : 2 = ${d}°. Es bleibt nichts übrig.<br>Minuten: ${M}′ : 2 = ${m}′.`)
    + `<br>Jeder Winkel ist <b>${res}</b> groß.`,
  mb_inv_q: h => `Die Winkelhalbierende bildet mit einem Schenkel eines Winkels einen Winkel von <b>${h}</b>. Wie groß ist der ganze Winkel (in Grad und Minuten)?`,
  mb_inv_s: (h, raw, carry, res) => `Die Winkelhalbierende teilt den Winkel in zwei gleiche Hälften. Der ganze Winkel ist also doppelt so groß: 2 · (${h}) = ${raw}.`
    + (carry ? "<br>" + carry : "") + `<br>Der ganze Winkel ist <b>${res}</b> groß.`,
  mb_ec_q: (c, b, v) => `Der Punkt P liegt auf der Mittelsenkrechten der Strecke AB. Die Strecke PA ist (${c}x + ${b}) cm lang und die Strecke PB ${v} cm. Welchen Wert hat x?`,
  mb_ec_s: (c, b, v, d, x) => `Jeder Punkt der Mittelsenkrechten ist von A und B gleich weit entfernt: PA = PB, also ${c}x + ${b} = ${v}.<br>Wir subtrahieren auf beiden Seiten ${b}: ${c}x = ${v} − ${b} = ${d}.<br>Wir dividieren beide Seiten durch ${c}: x = ${d} : ${c} = <b>${x}</b>.<br>Probe: ${c} · ${x} + ${b} = ${v} ✓`,
  mb_ec2_q: (b, AB) => `Die Strecke AB ist ${AB} cm lang, und ihre Mittelsenkrechte schneidet sie in M. Die Strecke AM ist (x + ${b}) cm lang. Welchen Wert hat x?`,
  mb_ec2_s: (b, AB, v, x) => `Die Mittelsenkrechte geht durch den Mittelpunkt der Strecke: AM = ${AB} cm : 2 = ${v} cm, also x + ${b} = ${v}.<br>Wir subtrahieren auf beiden Seiten ${b}: x = ${v} − ${b} = <b>${x}</b>.`,
  // m7.geo.rectas (die Geraden heißen im Deutschen immer g, h und k)
  gr_seg_q: (n, recta) => recta
    ? `In einer Ebene liegen ${n} Punkte, und nie liegen drei davon auf einer Geraden. Durch je zwei Punkte zeichnen wir eine Gerade. Wie viele verschiedene Geraden sind das?`
    : `<b>${n} Punkte</b> liegen auf einer Geraden. Wie viele verschiedene Strecken legen sie fest?`,
  gr_seg_s: (n, recta, sum, r) => { const w = noun(recta ? "Gerade" : "Strecke", 2); return `Vom ersten Punkt aus gibt es ${n - 1} ${w}, eine zu jedem anderen Punkt. Vom zweiten aus kommen ${n - 2} neue dazu (die zum ersten Punkt haben wir schon gezählt), und so weiter bis zum vorletzten Punkt, von dem aus nur noch eine dazukommt.<br>Zusammen: ${sum} = <b>${r} ${w}</b>.`; },
  gr_fig_q: t => `${t}?`,
  gr_figs: ["Gerade", "Halbgerade", "Strecke"],
  gr_fig: [
    ["Was hat einen Anfangspunkt, aber kein Ende", 1, "Sie fängt in einem Punkt an und hört nie auf"],
    ["Was hat zwei Endpunkte", 2, "Sie wird von zwei Punkten begrenzt, ihren Endpunkten"],
    ["Was hat keinen Anfang und kein Ende", 0, "Sie geht auf beiden Seiten ohne Ende weiter"],
    ["Was hat eine Länge, die man mit dem Lineal messen kann", 2, "Messen kann man nur, was zwei Endpunkte hat; die beiden anderen hören nie auf"],
    ["Woran erinnert das Licht, das aus einer Taschenlampe kommt, am ehesten", 1, "Das Licht beginnt an der Taschenlampe (im Anfangspunkt) und geht ohne Ende weiter"],
    ["Woran erinnert eine Tischkante am ehesten", 2, "Die Kante fängt an und hört auf, sie hat also zwei Endpunkte"],
    ["Wir markieren einen Punkt auf einer Geraden. Was entsteht auf jeder Seite des Punkts", 1, "Der Punkt teilt die Gerade in zwei Teile, die in ihm anfangen und nie aufhören"],
    ["Wir markieren zwei Punkte auf einer Geraden. Was liegt zwischen den beiden Punkten", 2, "Das Stück zwischen den beiden Punkten hat genau diese Punkte als Endpunkte"],
    ["Was zeichnet man mit einem Pfeil an jedem Ende, damit man sieht, dass es weitergeht", 0, "Die Pfeile an beiden Enden zeigen, dass sie keinen Anfang und kein Ende hat"],
  ],
  gr_fig_s: (why, r) => `${why}: Es ist eine <b>${r}</b>.`,
  gr_poss: ["Sie sind parallel.", "Sie sind senkrecht zueinander.", "Sie schneiden sich, sind aber nicht senkrecht zueinander."],
  gr_pos_q: (r, s, t, p1, p2) => `In einer Ebene liegen drei verschiedene Geraden g, h und k. Es gilt g ${p1 ? "∥" : "⊥"} h und h ${p2 ? "∥" : "⊥"} k (∥ bedeutet „parallel zu“, ⊥ bedeutet „senkrecht zu“). Wie liegen g und k zueinander?`,
  gr_pos_s: (r, s, t, p1, p2, par) => p1 && p2
    ? "Beide Geraden, g und k, sind parallel zu h. Sie haben also dieselbe Richtung und schneiden sich nie: Sie sind <b>parallel</b>."
    : !p1 && !p2
    ? "Beide Geraden, g und k, sind senkrecht zu h, wie die Sprossen einer Leiter zu einem der langen Holme: Sie sind <b>parallel</b>."
    : `Die Gerade ${p1 ? "g" : "k"} hat dieselbe Richtung wie h, und ${p1 ? "k" : "g"} schneidet h im rechten Winkel. Deshalb schneidet ${p1 ? "k" : "g"} auch ${p1 ? "g" : "k"} im rechten Winkel: Sie sind <b>senkrecht zueinander</b>.`,
  // m7.an.reloj (gemessen wird immer von der 12 aus)
  an_reloj_q: (h, m) => `Es ist <b>${uhr(h, m)}</b>. Wie groß ist der Winkel zwischen den beiden Zeigern (der kleinere von beiden, in Grad)?`,
  an_reloj_s: (h, m, ah, am, big, small, diff, over, r, sx) => `Wir messen von der 12 aus. Großer Zeiger: ${m} · 6° = ${am}°. `
    + `Kleiner Zeiger: ${h % 12 ? `${h} · 30°` : "0°"}${m ? ` + ${m} · 0,5° = ${ah}°` : h % 12 ? ` = ${ah}°` : ""}${m ? " (in jeder Minute rückt er 0,5° weiter)" : ""}. `
    + `Unterschied: ${big}° − ${small}° = ${diff}°. `
    + (over ? `Das ist mehr als 180°. Der kleinere Winkel ist also 360° − ${diff}° = <b>${r}°</b>` : `Das ist schon der gesuchte Winkel: <b>${r}°</b>`)
    + (sx ? ` (das sind ${sx}).` : "."),
});
DE.wrap(S);
})();
