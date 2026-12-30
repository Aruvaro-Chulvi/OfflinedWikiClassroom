/* WikiAula — Texte von gen/mat7u10.js (Mathematik, Klasse 7, Kapitel 10: Umfang und Flächeninhalt), auf Deutsch.
   Rechteck A = a · b, U = 2a + 2b; Dreieck g · h : 2; Parallelogramm g · h; Raute e · f : 2; Trapez (a + c) · h : 2;
   regelmäßiges Vieleck U · a : 2 (Seite s, Apothema a); Kreis U = 2 · π · r = π · d, A = π · r². */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m7 = G.m7 || {};
const DE = window.WA.I18N.de.gram;
Object.assign(S, {
  // m7.ar.rectangulo, triangulo, paralelogramo, regular, compuesta
  ar_per_q: f => `Wie groß ist der Umfang ${f} (in cm)?`,
  ar_area_q: f => `Wie groß ist der Flächeninhalt ${f} (in cm²)?`,
  ar_fig: { rect: "dieses Rechtecks", cuad: "dieses Quadrats", tri: "dieses Dreiecks", para: "dieses Parallelogramms", rombo: "dieser Raute", trap: "dieses Trapezes", hex: "dieses regelmäßigen Sechsecks", pent: "dieses regelmäßigen Fünfecks", comp: "dieser Figur" },
  ar_per_s: (sum, r) => `Für den Umfang addieren wir alle Seitenlängen: U = ${sum} = <b>${r} cm</b>.`,
  ar_rect_s: (b, h, r) => `Flächeninhalt eines Rechtecks: Länge mal Breite. A = a · b = ${b} · ${h} = <b>${r} cm²</b>.`,
  ar_cuad_s: (l, r) => `Flächeninhalt eines Quadrats: Seite mal Seite. A = a² = ${l}² = <b>${r} cm²</b>.`,
  ar_tri_s: (b, h, r) => `Flächeninhalt eines Dreiecks: Grundseite mal Höhe durch 2. A = g · h : 2 = ${b} · ${h} : 2 = <b>${r} cm²</b>.`,
  ar_para_s: (b, h, r) => `Flächeninhalt eines Parallelogramms: Grundseite mal Höhe. A = g · h = ${b} · ${h} = <b>${r} cm²</b>. (Achtung: Wir nehmen die Höhe und nicht die schräge Seite!)`,
  ar_rombo_s: (D, d, r) => `Flächeninhalt einer Raute: längere Diagonale mal kürzere Diagonale durch 2. A = e · f : 2 = ${D} · ${d} : 2 = <b>${r} cm²</b>.`,
  ar_trap_s: (B, b, h, r) => `Flächeninhalt eines Trapezes: Summe der beiden Grundseiten mal Höhe durch 2. A = (a + c) · h : 2 = (${B} + ${b}) · ${h} : 2 = <b>${r} cm²</b>.`,
  ar_reg_s: (n, l, a, p, r) => `Umfang: U = ${n} · ${l} = ${p} cm. Flächeninhalt eines regelmäßigen Vielecks: Umfang mal Apothema durch 2. A = U · a : 2 = ${p} · ${a} : 2 = <b>${r} cm²</b>.`,
  ar_comp_s: (W, Hh, top, right, w, h, A1, A2, r) => `Wir zerlegen die Figur mit einer senkrechten Linie in zwei Rechtecke.<br>`
    + `Links: ${top} cm breit und ${Hh} cm hoch, also ${top} · ${Hh} = ${A1} cm².<br>`
    + `Rechts: ${right} cm hoch. Die Breite steht nicht in der Zeichnung, wir berechnen sie: ${W} − ${top} = ${w} cm. Flächeninhalt: ${w} · ${right} = ${A2} cm².<br>`
    + `Zusammen: ${A1} + ${A2} = <b>${r} cm²</b>. (Probe: ${W} · ${Hh} − ${w} · ${h} = ${W * Hh} − ${w * h} = ${r} ✓)`,
  // m7.ar.inverso
  ar_lado_q: A => `Ein Quadrat hat einen Flächeninhalt von ${A} cm². Wie lang ist eine Seite (in cm)?`,
  ar_lado_s: (A, l) => `Die Seitenlänge ist die Quadratwurzel aus dem Flächeninhalt: √${A} = <b>${l} cm</b>, denn ${l} · ${l} = ${A}.`,
  ar_lado_t: (A, l, d) => `Die Seitenlänge ist die Quadratwurzel aus dem Flächeninhalt: √${A}. Wir probieren zuerst mit Zehnerzahlen: `
    + (l === d ? `${d}² = ${A} ✓.` : `${d}² = ${d * d} ist zu klein und ${d + 10}² = ${(d + 10) * (d + 10)} zu groß. Die Seitenlänge liegt also zwischen ${d} cm und ${d + 10} cm. Durch Probieren finden wir ${l} · ${l} = ${A} ✓.`)
    + ` Eine Seite ist <b>${l} cm</b> lang.`,
  ar_alt_q: (A, b) => `Ein Dreieck hat einen Flächeninhalt von ${A} cm², und seine Grundseite ist ${b} cm lang. Wie lang ist die Höhe zu dieser Seite (in cm)?`,
  ar_alt_s: (A, b, r) => `Es gilt A = g · h : 2. Das Doppelte des Flächeninhalts ist also g · h, und wir teilen es durch die Grundseite: h = 2 · A : g = 2 · ${A} : ${b} = <b>${r} cm</b>.`,
  // m7.ci.longitud, area, radiodesde, figuras
  ci_hint: "Rechne mit π ≈ 3,14 oder mit der Taste π. Mit der Taste π rundest du auf Hundertstel.",
  ci_long_q: (v, isD) => `Ein Kreis hat einen ${isD ? "Durchmesser" : "Radius"} von ${v} cm. Wie groß ist sein Umfang (in cm)?`,
  ci_ans: (a314, api) => a314 === api ? a314 : `${a314} (mit π ≈ 3,14) oder ${api} (mit der Taste π)`,
  ci_long_s: (v, isD, res, r314) => (isD ? `Mit dem Durchmesser gilt U = π · d. Mit π ≈ 3,14: U = 3,14 · ${v} = <b>${r314} cm</b>.` : `Mit dem Radius gilt U = 2 · π · r. Mit π ≈ 3,14: U = 2 · 3,14 · ${v} = <b>${r314} cm</b>.`)
    + ` (Mit der Taste π auf dem Taschenrechner sind es ${res} cm. Beide Antworten sind richtig.)`,
  ci_area_q: (v, isD) => `Ein Kreis hat einen ${isD ? "Durchmesser" : "Radius"} von ${v} cm. Wie groß ist sein Flächeninhalt (in cm²)?`,
  // r: der Radius. Beim Durchmesser steht er nicht in der Aufgabe, deshalb nennt ihn die Lösung immer
  ci_area_s: (r, res, r314) => `Es gilt A = π · r², und der Radius ist ${r} cm lang. Mit π ≈ 3,14: A = 3,14 · ${/,/.test(r) ? `${r} · ${r}` : `${r}²`} = <b>${r314} cm²</b>. (Mit der Taste π auf dem Taschenrechner sind es ${res} cm². Beide Antworten sind richtig.)`,
  ci_rdesde_q: L => `Ein Kreis hat einen Umfang von ${L} cm. Wie lang ist sein Radius (in cm)?`,
  ci_rdesde_s: (L, r) => `Es gilt U = 2 · π · r. Für den Radius teilen wir den Umfang also durch 2 · π. Mit π ≈ 3,14: 2 · 3,14 = 6,28 und r = ${L} : 6,28 = <b>${r} cm</b>. Probe: 6,28 · ${r} = ${L} ✓`,
  ci_corona_q: (R, r) => `Ein Kreisring hat außen einen Radius von ${R} cm und innen einen Radius von ${r} cm. Wie groß ist sein Flächeninhalt (in cm²)?`,
  ci_corona_s: (R, r, g, p, c, res) => `Der Kreisring ist der große Kreis ohne den kleinen. Wir rechnen mit π ≈ 3,14.<br>Großer Kreis: 3,14 · ${R}² = 3,14 · ${R * R} = ${g} cm².<br>Kleiner Kreis: 3,14 · ${r}² = 3,14 · ${r * r} = ${p} cm².<br>Kreisring: ${g} − ${p} = <b>${c} cm²</b>. (Mit der Taste π sind es ${res} cm². Beide Antworten sind richtig.)`,
  ci_sector_q: (r, a) => `Ein Kreisausschnitt hat einen Radius von ${r} cm und einen Winkel von ${a}°. Wie groß ist sein Flächeninhalt (in cm²)?`,
  ci_sector_s: (r, a, C0, p, q, s, aprox, res) => { const H = window.WA.H; return `Ganzer Kreis mit π ≈ 3,14: 3,14 · ${r}² = 3,14 · ${r * r} = ${C0} cm².<br>`
    + `Der Kreisausschnitt ist der Bruchteil ${H.frac(a, 360)} = ${H.frac(p, q)} davon: `
    + (p === 1 ? `${C0} : ${q}` : `${C0} · ${p} : ${q}`) + ` ${aprox ? "≈" : "="} <b>${s} cm²</b>. (Mit der Taste π sind es ${res} cm². Beide Antworten sind richtig.)`; },
  // m7.ar.unidades: ha und a; Einheitentreppe (jede Stufe mal 100 oder durch 100)
  un_agr_s: (a, b, k, mult, v, r) => ({ "ha|m²": "1 ha = 1 hm² = 10 000 m²", "a|m²": "1 a = 1 dam² = 100 m²", "ha|a": "1 ha = 100 a", "m²|ha": "1 ha = 1 hm² = 10 000 m²" })[a + "|" + b]
    + ". " + (mult ? `Die neue Einheit ist kleiner, also multiplizieren wir mit ${k}: ${v} · ${k}` : `Die neue Einheit ist größer, also teilen wir durch ${k}: ${v} : ${k}`) + ` = <b>${r} ${b}</b>.`,
  un_q: (v, a, b) => `Wie viele ${b} sind <b>${v} ${a}</b>?`,
  un_s: (a, b, p, baja, k, v, r) => `Von ${a} zu ${b} gehen wir auf der Einheitentreppe ${p === 1 ? "eine Stufe" : `${p} Stufen`} nach ${baja ? "unten" : "oben"}. `
    + `Wir ${baja ? "multiplizieren mit" : "teilen durch"} ${p === 1 ? "100" : "100 · 100 = " + k}, und das Komma rückt um ${2 * p} Stellen nach ${baja ? "rechts" : "links"}: `
    + `${v} ${a} = <b>${r} ${b}</b>.`,
});
DE.wrap(S);
})();
