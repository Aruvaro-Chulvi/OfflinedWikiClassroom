/* WikiAula — Texte von gen/mat7u6.js (Mathematik, Klasse 7, Kapitel 6: Proportionalität und Prozente), auf Deutsch.
   proportional / antiproportional; gerechnet wird immer über die Einheit. Prozentwert, Prozentsatz, Grundwert, Wachstumsfaktor.
   Mehrwertsteuer 19 % und 7 %. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m7 = G.m7 || {};
const DE = window.WA.I18N.de.gram;
Object.assign(S, {
  // m7.pr.razon, m7.pr.cuarto, m7.pr.esprop (beide Anzahlen sind immer ≥ 2)
  pr_razon_q: (a, A, b, B, L) => `${L} ${a} ${A} und ${b} ${B}. Wie lautet das Verhältnis ${A}/${B}? (Schreibe es als vollständig gekürzten Bruch.)`,
  pr_razon_s: (a, b, r, irred) => irred ? `Das Verhältnis ist ${a} zu ${b}, als Bruch <b>${r}</b> (schon vollständig gekürzt).` : `Das Verhältnis ist ${a} zu ${b}. Wir schreiben es als Bruch und kürzen: ${window.WA.H.frac(a, b)} = <b>${r}</b>.`,
  pr_pares: [["Mädchen", "Jungen", "In einer Klasse sind"], ["Katzen", "Hunde", "In einem Tierheim leben"], ["Bücher", "Zeitschriften", "In einem Regal stehen"], ["Äpfel", "Birnen", "In einer Obstschale liegen"], ["rote T-Shirts", "blaue T-Shirts", "In einer Schublade liegen"]],
  pr_cuarto_q: e => `Berechne x in der Proportion: <b>${e}</b>`,
  // cross: «x · 12 = 4 · 9 → x = 36 : 12»
  pr_cuarto_s: (cross, r) => { const [p, x] = cross.split(" → ");
    return `In einer Proportion sind die Produkte über Kreuz gleich: ${p}. Also ist ${x} = <b>${r}</b>.`; },
  pr_esprop_q: (a, b) => `Bilden <b>${a}</b> und <b>${b}</b> eine Proportion?`,
  pr_esprop_s: (p1, p2, ok) => `Wir berechnen die Produkte über Kreuz: ${p1} und ${p2}. ${ok ? "Sie sind gleich: <b>Ja</b>, die Verhältnisse bilden eine Proportion." : "Sie sind verschieden: <b>Nein</b>, die Verhältnisse bilden keine Proportion."}`,
  // m7.pr.directa: a und b, Werte der ersten Größe; unit, was zu einer Einheit gehört; d, Anfang des letzten Satzes ({n}: b)
  pr_dir: [
    { q: (a, A, b) => `${a} kg Orangen kosten ${A} €. Wie viel Euro kosten ${b} kg?`, u: "€", a: [2, 6], b: [2, 10], unit: [0.9, 1.2, 1.5, 1.8, 2, 2.5], eur: true, per: "€ pro Kilo", d: "{n} kg kosten" },
    { q: (a, A, b) => `Ein Auto fährt mit ${a} Litern Benzin ${A} km weit. Wie viele Kilometer fährt es mit ${b} Litern?`, u: "km", a: [5, 40], b: [5, 50], unit: [12, 14, 15, 16, 18, 20], per: "km pro Liter", d: "Mit {n} Litern sind es" },
    { q: (a, A, b) => `Für ${a} Personen braucht man ${A} g Reis. Wie viel Gramm Reis braucht man für ${b} Personen?`, u: "g", a: [2, 8], b: [2, 12], unit: [60, 70, 75, 80, 90, 100], per: "g pro Person", d: "Für {n} Personen sind es" },
    { q: (a, A, b) => `Ein Drucker druckt in ${a} Minuten ${A} Seiten. Wie viele Seiten druckt er in ${b} Minuten?`, u: "Seiten", a: [2, 8], b: [2, 15], unit: [10, 12, 15, 20, 24, 30], per: "Seiten pro Minute", d: "In {n} Minuten sind es" },
    { q: (a, A, b) => `${a} gleiche Hefte kosten ${A} €. Wie viel Euro kosten ${b} Hefte?`, u: "€", a: [2, 6], b: [3, 12], unit: [1.2, 1.5, 1.8, 2, 2.5, 3], eur: true, per: "€ pro Heft", d: "{n} Hefte kosten" },
    { q: (a, A, b) => `Aus einem Wasserhahn fließen in ${a} Minuten ${A} Liter Wasser. Wie viele Liter fließen in ${b} Minuten heraus?`, u: "L", a: [2, 6], b: [3, 20], unit: [6, 8, 10, 12, 15], per: "L pro Minute", d: "In {n} Minuten sind es" },
    { q: (a, A, b) => `Marta verdient in ${a} Arbeitsstunden ${A} €. Wie viel Euro verdient sie in ${b} Stunden?`, u: "€", a: [2, 8], b: [3, 40], unit: [15, 16, 18, 20], eur: true, per: "€ pro Stunde", d: "In {n} Stunden sind es" },
  ],
  pr_dir_s: (a, A, b, r) => `Die Größen sind proportional: Verdoppelt sich die eine, verdoppelt sich auch die andere. Wir rechnen über die Einheit und teilen zuerst: ${A} : ${a} = ${r.unit} ${r.per}. Dann multiplizieren wir. ${r.d.replace("{n}", b)} ${r.unit} · ${b} = <b>${r.v}</b>.`,
  // m7.pr.inversa: eins, der Wert für eine Einheit; res, der letzte Satz (nur Deutsch bekommt P in der Lösung)
  pr_inv: [
    { q: (a, A, b) => `${a} Maler streichen ein Haus in ${A} Tagen. Wie viele Tage würden ${b} Maler brauchen?`,
      eins: (x, p) => `Ein Maler allein würde ${x} = ${p} Tage brauchen.`, res: b => `${b} Maler brauchen`, u: "Tage" },
    { q: (a, A, b) => `Mit ${a} gleichen Wasserhähnen ist ein Becken in ${A} Stunden voll. Wie viele Stunden dauert es mit ${b} Hähnen?`,
      eins: (x, p) => `Mit einem einzigen Hahn würde es ${x} = ${p} Stunden dauern.`, res: b => `Mit ${b} Hähnen dauert es`, u: "Stunden" },
    { q: (a, A, b) => `Bei ${a} km/h dauert eine Fahrt ${A} Stunden. Wie viele Stunden dauert sie bei ${b} km/h?`,
      eins: (x, p) => `Die Strecke ist ${x} = ${p} km lang.`, res: b => `Bei ${b} km/h dauert die Fahrt`, u: "Stunden" },
    { q: (a, A, b) => `In einer Berghütte reicht das Essen für ${a} Personen ${A} Tage. Wie viele Tage reicht es für ${b} Personen?`,
      eins: (x, p) => `Für eine einzige Person würde es ${x} = ${p} Tage reichen.`, res: b => `Für ${b} Personen reicht es`, u: "Tage" },
  ],
  pr_inv_s: (a, A, b, p, r, P) => `Die Größen sind antiproportional: Verdoppelt sich die eine, halbiert sich die andere. Das Produkt bleibt also immer gleich. ${P.eins(`${a} · ${A}`, p)} ${P.res(b)} ${p} : ${b} = <b>${r} ${P.u}</b>.`,
  // m7.pr.tabla, m7.pr.tipo
  pr_tabla_q: (inv, t) => `Die Größen A und B sind ${inv ? "antiproportional" : "proportional"}. Welche Zahl gehört in die Lücke?${t}`,
  pr_tabla_s: (inv, x0, y0, p, k, xh, yh) => inv ? `Das Produkt A · B ist immer gleich, hier ${x0} · ${y0} = ${p}. In die Lücke gehört ${p} : ${xh} = <b>${yh}</b>.` : `Der Quotient B : A ist immer gleich, hier ${y0} : ${x0} = ${k}. In die Lücke gehört ${xh} · ${k} = <b>${yh}</b>.`,
  pr_tipo_q: s => `Wie hängen diese beiden Größen zusammen?<br><i>${s}</i>`,
  pr_tipos: ["Proportional", "Antiproportional", "Keins von beiden"],
  pr_tipo_items: [
    ["Die Anzahl der Eintrittskarten und der Gesamtpreis", 0], ["Die Menge Brot in Kilogramm und der Preis dafür", 0], ["Die Fahrzeit und die zurückgelegte Strecke bei gleichbleibender Geschwindigkeit", 0],
    ["Die Seitenlänge eines Quadrats und sein Umfang", 0], ["Die Menge Farbe in Litern und die gestrichene Fläche", 0],
    ["Die Anzahl der Maler und die Zeit, die sie zum Streichen eines Hauses brauchen", 1], ["Die Geschwindigkeit eines Autos und die Fahrzeit für dieselbe Strecke", 1],
    ["Die Anzahl der Personen, die sich ein Preisgeld teilen, und der Betrag für jede Person", 1], ["Die Wassermenge, die pro Minute aus dem Hahn fließt, und die Zeit, bis die Badewanne voll ist", 1],
    ["Das Alter einer Person und ihre Körpergröße", 2], ["Die Seitenlänge eines Quadrats und sein Flächeninhalt", 2], ["Die Schuhgröße und das Alter", 2], ["Die Uhrzeit und die Temperatur", 2],
  ],
  pr_tipo_s: [
    "Verdoppelt sich die eine Größe, dann verdoppelt sich auch die andere: Die Größen sind <b>proportional</b>.",
    "Verdoppelt sich die eine Größe, dann halbiert sich die andere: Die Größen sind <b>antiproportional</b>.",
    "Weder der Quotient noch das Produkt bleibt immer gleich: <b>Keins von beiden</b> trifft zu.",
  ],
  // Prozente
  pc_q: e => `Berechne: <b>${e}</b>`,
  pc_de_e: (p, c) => `${p} % von ${c}`,
  pc_de_s: (p, c, r) => `Wir multiplizieren den Grundwert mit dem Prozentsatz und teilen durch 100: ${c} · ${p} : 100 = <b>${r}</b>.`,
  pc_que_q: (a, b) => `Wie viel Prozent ${`${a}` === "1" ? "ist" : "sind"} ${a} von ${b}?`,
  pc_que_s: (a, b, r) => `Wir teilen den Teil durch das Ganze und multiplizieren mit 100: ${a} : ${b} · 100 = ${r}. Das sind <b>${r} %</b>.`,
  pc_tot_q: (p, a) => `${p} % einer Zahl sind ${a}. Wie heißt die Zahl?`,
  pc_tot_s: (p, a, r) => `Wir rechnen zuerst auf 1 % und dann auf 100 %. Für 1 % teilen wir ${a} durch ${p}, und für 100 % multiplizieren wir das mit 100: ${a} : ${p} · 100 = <b>${r}</b>.`,
  pc_hint_pct: "Schreibe nur die Zahl, ohne das Zeichen %",
  pc_aum_q: (x, p, up) => up ? `Ein Preis von ${x} € steigt um ${p} %. Wie hoch ist der neue Preis (in Euro)?` : `Eine Ware für ${x} € wird um ${p} % reduziert. Wie viel kostet sie jetzt (in Euro)?`,
  pc_aum_s: (x, i, r, up) => `Wir multiplizieren mit dem Wachstumsfaktor ${i}. Er ist ${up ? "größer als 1, weil der Preis höher wird" : "kleiner als 1, weil der Preis niedriger wird"}: ${x} · ${i} = <b>${r} €</b>.`,
  pc_orig_q: (y, p) => `Eine Jacke ist um ${p} % reduziert und kostet jetzt ${y} €. Wie viel hat sie vorher gekostet (in Euro)?`,
  pc_orig_s: (y, i, r) => `Es gilt: neuer Preis = alter Preis · ${i}. Auf dem Weg zurück teilen wir durch ${i}: ${y} : ${i} = <b>${r} €</b>.`,
  pc_conv_q1: p => `Schreibe <b>${p} %</b> als vollständig gekürzten Bruch.`,
  pc_conv_s1: (p, r) => `Prozent bedeutet „von hundert“: ${p} % = ${window.WA.H.frac(p, 100)} = <b>${r}</b>.`,
  pc_conv_q2: x => `Schreibe <b>${x}</b> in Prozent.`,
  pc_conv_s2: (x, r) => `Wir multiplizieren mit 100: ${x} · 100 = ${r}. Das sind <b>${r} %</b>.`,
  pc_conv_q3: f => `Schreibe <b>${f}</b> in Prozent.`,
  pc_conv_s3: (n, d, x, r) => `Wir wandeln den Bruch in eine Dezimalzahl um und multiplizieren mit 100: ${n} : ${d} = ${x} und ${x} · 100 = ${r}. Das sind <b>${r} %</b>.`,
  // Steuersätze in m7.pc.iva
  pc_iva_p: [19, 7],
  // Beträge aus den Lektionen, die m7.pc.iva nicht benutzt
  pc_iva_no: [300, 100],
  pc_iva_q: (x, p) => `Eine Rechnung beträgt ohne MwSt. ${x} €. Wie hoch ist sie mit ${p} % MwSt. (in Euro)?`,
});
DE.wrap(S);
})();
