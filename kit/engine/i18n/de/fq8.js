/* WikiAula — Texte und Banken von gen/fq8.js (Physik und Chemie, Klasse 8), auf Deutsch.
   Formelzeichen wie in den Lektionen: ρ = m/V; β = m_Stoff/V_Lsg (g/L); w = m_Stoff/m_Lsg · 100 %; Weg s, Verschiebung Δx;
   F = D · s (s Dehnung); F_G = m · g; F_N, F_R, F_res; Hebel F₁ · ℓ₁ = F₂ · ℓ₂ (F₁ deine Kraft, F₂ Last); Rampe F = F_G · h/ℓ;
   ϑ in °C, T in K; Spannung U; Strompreis 0,40 €/kWh. Leerzeichen vor Einheiten und Ziffernlücken: S.post am Dateiende. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.fq8 = G.fq8 || {};
const DE = window.WA.I18N.de.gram;
const { qty, plural, times, cap } = DE;
const neg = x => String(x).replace("-", "−");
const par = x => (x < 0 ? "(" + neg(x) + ")" : String(x));   // negative Zahl in einer Differenz: in Klammern
const atome = (n, el) => qty(n, el + "+Atom");               // 2 Wasserstoffatome, 1 Sauerstoffatom
const er = x => /^eine /i.test(x) ? "sie" : "er";            // «Ein Backofen» → er, «Eine Mikrowelle» → sie (kein Neutrum in der Liste)
const sein = x => /^eine /i.test(x) ? "ihr" : "sein";
const fach = m => m === 2 ? "doppelt" : times(m);            // doppelt, dreimal, viermal (so viele)
const lad = q => +q === 0 ? "" : Math.abs(q) === 1 ? " Elementarladung" : " Elementarladungen";   // hinter +3, −1 (nicht hinter 0)
const C300 = "300\u202f000";                                 // Lichtgeschwindigkeit in km/s
const FG = "F<sub>G</sub>", FN = "F<sub>N</sub>", FRES = "F<sub>res</sub>";
Object.assign(S, {
  // ── Texte der Rechenaufgaben ──
  un_q: (v, u1, u2) => `Rechne ${v} ${u1} in ${u2} um.`,
  un_s: (v, u1, f, r, u2) => `${v} ${u1} · ${f} = <b>${r} ${u2}</b>`,
  // Dichte: Werte der Tabelle in der Lektion (Name, g/cm³, fest?)
  DE: {
    cap,
    mats: [["Kork", 0.24, true], ["Kiefernholz", 0.5, true], ["Olivenöl", 0.92, false], ["Wasser", 1, false], ["Meerwasser", 1.03, false],
      ["Aluminium", 2.7, true], ["Eisen", 7.9, true], ["Blei", 11.3, true], ["Gold", 19.3, true]],
    liqs: [["Wasser", 1], ["Olivenöl", 0.92]],
    q0: (m, V) => `Eine Stoffprobe hat eine Masse von ${m} g und ein Volumen von ${V} cm³. Wie groß ist die Dichte des Stoffs (in g/cm³)?`,
    s0: (m, V, d, n) => `ρ = m / V = ${m} / ${V} = <b>${d} g/cm³</b>. Laut der Tabelle in der Lektion ist es ${n}.`,
    q1: (n, d, V) => `${n} hat eine Dichte von ${d} g/cm³. Welche Masse (in Gramm) haben ${V} cm³ davon?`,
    s1: (d, V, m) => `Wir stellen nach der Masse um: m = ρ · V = ${d} · ${V} = <b>${m} g</b>`,
    q1L: (n, d, L) => `${n} hat eine Dichte von ${d} g/cm³. Welche Masse (in Gramm) ${plural(L, "hat", "haben")} ${L} L davon?`,
    s1L: (L, V, d, m) => `Wir rechnen das Volumen in cm³ um: ${L} L = ${V} cm³. Wir stellen nach der Masse um: m = ρ · V = ${d} · ${V} = <b>${m} g</b>`,
    q2: (m, n, d) => `Welches Volumen (in cm³) haben ${m} g ${n}? (Dichte: ${d} g/cm³)`,
    s2: (m, d, V) => `Wir stellen nach dem Volumen um: V = m / ρ = ${m} / ${d} = <b>${V} cm³</b>`,
    q3: (m, V0, V1) => `Du legst ein Metallstück mit einer Masse von ${m} g in einen Messzylinder mit ${V0} mL Wasser. Das Wasser steigt auf ${V1} mL. Wie groß ist die Dichte des Metalls (in g/cm³)?`,
    s3: (V1, V0, dV, m, d, n) => `Volumen des Metallstücks: V = ${V1} − ${V0} = ${dV} mL = ${dV} cm³. ρ = m / V = ${m} / ${dV} = <b>${d} g/cm³</b>. Laut Tabelle ist es ${n}.`,
    q4: (m, V, liq) => `Ein Gegenstand hat eine Masse von ${m} g und ein Volumen von ${V} cm³. Schwimmt er in ${liq}, oder sinkt er?`,
    o4: ["Er schwimmt", "Er sinkt"],
    s4: (m, V, d, liq, dl, fl) => `ρ = m / V = ${m} / ${V} = ${d} g/cm³. Diese Dichte ist ${fl ? "kleiner" : "größer"} als die von ${liq} (${dl} g/cm³): Der Gegenstand <b>${fl ? "schwimmt" : "sinkt"}</b>.`,
    q5: (m, V) => `Ein massiver Gegenstand hat eine Masse von ${m} g und ein Volumen von ${V} cm³. Aus welchem Material kann er laut der Dichtetabelle in der Lektion sein?`,
    s5: (m, V, d, n) => `ρ = m / V = ${m} / ${V} = ${d} g/cm³. In der Tabelle ist das die Dichte von <b>${n}</b>.`,
  },
  // Stoffe von fq8.estadoT, in dieser Reihenfolge: Wasser, Ethanol, Quecksilber, Eisen, Sauerstoff, Blei, Aceton
  et_n: ["Wasser", "Ethanol", "Quecksilber", "Eisen", "Sauerstoff", "Blei", "Aceton"],
  et_q: (name, f, e, t) => `${name} schmilzt bei ${neg(f)} °C und siedet bei ${neg(e)} °C (bei normalem Luftdruck). In welchem Aggregatzustand ist der Stoff bei ${neg(t)} °C?`,
  et_o: ["Fest", "Flüssig", "Gasförmig"],
  et_s: (t, f, e, k) => { t = neg(t); f = neg(f); e = neg(e); return [`${t} °C liegt unter der Schmelztemperatur (${f} °C): <b>fest</b>.`, `${t} °C liegt zwischen der Schmelztemperatur (${f} °C) und der Siedetemperatur (${e} °C): <b>flüssig</b>.`, `${t} °C liegt über der Siedetemperatur (${e} °C): <b>gasförmig</b>.`][k]; },
  co_q: [(m, V) => `Du löst ${m} g Salz in Wasser, bis du ${V} mL Lösung hast. Wie groß ist die Massenkonzentration (in g/L)?`,
    (ms, md) => `Du löst ${ms} g Zucker in ${md} g Wasser. Wie groß ist der Massenanteil des Zuckers (in %)?`,
    (c, V) => `Eine Lösung hat eine Massenkonzentration von ${c} g/L. Wie viel Gramm gelöster Stoff sind in ${V} mL dieser Lösung?`,
    (what, V, p, sol) => `${cap(what)} enthält ${V} mL Flüssigkeit mit einem Volumenanteil von ${p} % ${sol}. Wie viele Milliliter ${sol} sind das?`,
    (s, w) => `In 100 g Wasser von 20 °C lösen sich höchstens 36 g Kochsalz. Du gibst ${s} g Kochsalz in ${w} g Wasser von 20 °C und rührst um. Wie viel Gramm Kochsalz bleiben ungelöst?`],
  co_s: [(m, V, L, r) => `Wir rechnen das Volumen in Liter um: ${V} mL = ${L} L. β = m<sub>Stoff</sub> / V<sub>Lsg</sub> = ${m} / ${L} = <b>${r} g/L</b>`,
    (ms, md, tot, r) => `Masse der Lösung = gelöster Stoff + Lösungsmittel = ${ms} + ${md} = ${tot} g. w = m<sub>Stoff</sub> / m<sub>Lsg</sub> · 100 % = ${ms} / ${tot} · 100 % = <b>${r} %</b>`,
    (c, V, L, r) => `Wir rechnen das Volumen in Liter um: ${V} mL = ${L} L. Wir stellen nach der Masse um: m<sub>Stoff</sub> = β · V<sub>Lsg</sub> = ${c} · ${L} = <b>${r} g</b>`,
    (p, sol, V, r) => `Ein Volumenanteil von ${p} % bedeutet: In 100 mL sind ${p} mL ${sol}. V = ${V} · ${p} / 100 = <b>${r} mL</b>`,
    (w, mx, s, r) => w == 100 ? `In 100 g Wasser lösen sich höchstens 36 g Kochsalz. Ungelöst bleiben ${s} − 36 = <b>${r} g</b>: Die Lösung ist gesättigt.`
      : `In ${w} g Wasser lösen sich höchstens 36 · ${w} / 100 = ${mx} g Kochsalz. Ungelöst bleiben ${s} − ${mx} = <b>${r} g</b>: Die Lösung ist gesättigt.`],
  co_vol: [["eine Flasche Ethanol aus der Apotheke", [96], "Alkohol"], ["eine Flasche Limonade", [5, 8, 10, 12], "Fruchtsaft"], ["eine Flasche Kölnisch Wasser", [70, 75, 80], "Alkohol"]],
  // Elementpaare von fq8.lavoisier (Massenverhältnisse im Code: 7:4, 3:8, 3:2, 2:1, 1:8, 46:71)
  la_n: [["Eisen", "Schwefel"], ["Kohlenstoff", "Sauerstoff"], ["Magnesium", "Sauerstoff"], ["Kupfer", "Schwefel"], ["Wasserstoff", "Sauerstoff"], ["Natrium", "Chlor"]],
  la_q: [(a, b, A, B) => `${a} g ${A} ${plural(a, "reagiert", "reagieren")} vollständig mit ${b} g ${B}. Welche Masse hat das Produkt (in Gramm)?`,
    (a, p, A, B) => `${a} g ${A} ${plural(a, "reagiert", "reagieren")} mit ${B}, und es entstehen ${p} g Produkt. Wie viel Gramm ${B} haben reagiert?`,
    (eq, el) => `Sieh dir die Reaktionsgleichung an: ${eq}. Wie viele ${el}atome sind es auf jeder Seite des Pfeils?`],
  la_s: [(a, b, r) => `Gesetz von der Erhaltung der Masse: Die Produkte haben zusammen die gleiche Masse wie die Edukte: ${a} + ${b} = <b>${r} g</b>.`,
    (p, a, r, A, B) => `Gesetz von der Erhaltung der Masse: Masse von ${A} + Masse von ${B} = ${p} g. Masse von ${B} = ${p} − ${a} = <b>${r} g</b>.`,
    (izq, der, n) => `Atome = Koeffizient · Index. Edukte: ${izq}. Produkte: ${der}. Auf jeder Seite sind es <b>${qty(n, "Atom")}</b>: Die Atome bleiben erhalten.`],
  // [Gleichung, [[Element, Atome auf jeder Seite, Rechnung bei den Edukten, Rechnung bei den Produkten], …]]
  LA_EQ: [
    ["CH₄ + 2 O₂ → CO₂ + 2 H₂O", [["Wasserstoff", 4, "4 im CH₄", "2 · 2 = 4 in den beiden H₂O-Molekülen"], ["Sauerstoff", 4, "2 · 2 = 4 in den beiden O₂-Molekülen", "2 im CO₂ und 2 · 1 = 2 im Wasser, 2 + 2 = 4"]]],
    ["2 H₂ + O₂ → 2 H₂O", [["Wasserstoff", 4, "2 · 2 = 4", "2 · 2 = 4"], ["Sauerstoff", 2, "2 im O₂", "2 · 1 = 2"]]],
    ["2 Mg + O₂ → 2 MgO", [["Magnesium", 2, "2 · 1 = 2", "2 · 1 = 2"], ["Sauerstoff", 2, "2 im O₂", "2 · 1 = 2"]]],
    ["N₂ + 3 H₂ → 2 NH₃", [["Wasserstoff", 6, "3 · 2 = 6", "2 · 3 = 6"], ["Stickstoff", 2, "2 im N₂", "2 · 1 = 2"]]],
    ["C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O", [["Kohlenstoff", 3, "3 im C₃H₈", "3 · 1 = 3"], ["Wasserstoff", 8, "8 im C₃H₈", "4 · 2 = 8"], ["Sauerstoff", 10, "5 · 2 = 10", "3 · 2 + 4 · 1 = 6 + 4 = 10"]]],
    ["2 H₂O → 2 H₂ + O₂", [["Wasserstoff", 4, "2 · 2 = 4", "2 · 2 = 4"], ["Sauerstoff", 2, "2 · 1 = 2", "2 im O₂"]]],
    ["2 Na + Cl₂ → 2 NaCl", [["Natrium", 2, "2 · 1 = 2", "2 · 1 = 2"], ["Chlor", 2, "2 im Cl₂", "2 · 1 = 2"]]],
    ["CaCO₃ → CaO + CO₂", [["Sauerstoff", 3, "3 im CaCO₃", "1 im CaO und 2 im CO₂, 1 + 2 = 3"]]],
    ["2 CO + O₂ → 2 CO₂", [["Kohlenstoff", 2, "2 · 1 = 2", "2 · 1 = 2"], ["Sauerstoff", 4, "2 · 1 = 2 im CO und 2 im O₂, 2 + 2 = 4", "2 · 2 = 4"]]],
    ["C₂H₆O + 3 O₂ → 2 CO₂ + 3 H₂O", [["Kohlenstoff", 2, "2 im C₂H₆O", "2 · 1 = 2"], ["Wasserstoff", 6, "6 im C₂H₆O", "3 · 2 = 6"], ["Sauerstoff", 7, "1 im C₂H₆O und 3 · 2 = 6 im O₂, 1 + 6 = 7", "2 · 2 + 3 · 1 = 4 + 3 = 7"]]],
  ],
  // [Frage, Antworten (die richtige zuerst), Erklärung]
  LA_ABIERTO: [
    ["Du verbrennst 10 g Papier auf einem Teller, und es bleibt 1 g Asche übrig. Wo sind die anderen 9 g?", ["In den Gasen, die in die Luft entwichen sind (Kohlenstoffdioxid und Wasserdampf)", "Sie sind verschwunden: Beim Verbrennen geht Masse verloren", "Sie sind zu Licht und Wärme geworden"], "Die Masse bleibt erhalten: Die Gase, die beim Verbrennen entstehen, entweichen in die Luft. In einem geschlossenen Gefäß würde die Waage dasselbe anzeigen wie vorher."],
    ["Ein Eisennagel rostet an der Luft. Danach hat er mehr Masse als vorher. Warum?", ["Das Eisen hat sich mit Sauerstoff aus der Luft verbunden", "Der Rost ist aus dem Nichts entstanden", "Die Feuchtigkeit hat ihn dichter gemacht"], "Im Rost ist das Eisen mit Sauerstoff aus der Luft verbunden: Die zusätzliche Masse ist die des Sauerstoffs, der reagiert hat."],
    ["Du mischst Essig und Natron in einem offenen Glas auf einer Waage. Was zeigt sie am Ende an?", ["Weniger als am Anfang, weil das Kohlenstoffdioxid entweicht", "Dasselbe, weil die Masse erhalten bleibt", "Mehr, weil ein neuer Stoff entsteht"], "Die Gesamtmasse bleibt erhalten, aber das Gas entweicht in die Luft und wird nicht mehr mitgewogen. In einem geschlossenen Gefäß würde die Waage dasselbe anzeigen wie vorher."],
    ["Du wiederholst den Versuch mit Essig und Natron in einer gut verschlossenen Flasche auf der Waage. Was zeigt sie am Ende an?", ["Dasselbe wie am Anfang", "Weniger, weil ein Gas entsteht", "Mehr, weil ein Gas entsteht"], "Das Gas kann nicht entweichen: Die Produkte haben zusammen die gleiche Masse wie die Edukte."],
    ["Du verbrennst ein Magnesiumband, und die Asche hat mehr Masse als das Band. Gilt das Gesetz von der Erhaltung der Masse hier nicht?", ["Doch: In der Asche steckt auch Sauerstoff aus der Luft, den man nicht mitgewogen hat", "Nein: Es ist neue Masse entstanden", "Nein: Das Feuer hat eine Masse"], "Magnesium + Sauerstoff → Magnesiumoxid. Wiegt man auch den Sauerstoff mit, der reagiert, dann bleibt die Masse erhalten."],
  ],
  dz_q: (x0, x1, x2) => `Ein Radfahrer startet bei x = ${x0} m, fährt bis x = ${x1} m und kehrt dann um bis x = ${neg(x2)} m. Berechne den zurückgelegten Weg und die Verschiebung (in m).`,
  dz_f: ["Weg", "Verschiebung"],
  dz_s: (x0, x1, x2, d, D) => `Hinfahrt: ${x1} − ${x0} = ${x1 - x0} m. Rückfahrt: ${x1} − ${par(x2)} = ${x1 - x2} m. Zurückgelegter Weg: s = ${x1 - x0} + ${x1 - x2} = <b>${d} m</b>. Verschiebung: Δx = x<sub>Ende</sub> − x<sub>Anfang</sub> = ${neg(x2)} − ${x0} = <b>${neg(D)} m</b>.`,
  ve_q: [(d, t) => `Ein Radfahrer fährt auf gerader Strecke ${d} m in ${t} s. Wie groß ist seine Durchschnittsgeschwindigkeit (in m/s)?`,
    (v, t) => `Ein Auto fährt ${t} h lang mit ${v} km/h. Wie weit kommt es (in km)?`,
    (d, v) => `Ein Zug fährt mit ${v} km/h. Wie viele Stunden braucht er für ${d} km?`,
    v => `Rechne ${v} km/h in m/s um.`,
    (x0, v, t) => `Ein Auto fährt auf einer geraden Straße mit konstant ${v} m/s am Ort x = ${x0} m vorbei. An welchem Ort x (in Metern) ist es ${t} s später?`,
    (who, v, min) => `${who} ${min} Minuten lang mit ${v} m/s geradeaus. Wie viele Meter sind das?`],
  ve_s: [(d, t, r) => `Gegeben: Δx = ${d} m, t = ${t} s. v = Δx / t = ${d} / ${t} = <b>${r} m/s</b>`,
    (v, t, r) => `Δx = v · t = ${v} · ${t} = <b>${r} km</b> (km/h mal h ergibt km)`,
    (d, v, r) => `Wir stellen nach der Zeit um: t = Δx / v = ${d} / ${v} = <b>${r} h</b>`,
    (v, r) => `Von km/h in m/s teilen wir durch 3,6: ${v} : 3,6 = <b>${r} m/s</b>`,
    (x0, v, t, vt, x) => `Gleichförmige Bewegung: x = x₀ + v · t = ${x0} + ${v} · ${t} = ${x0} + ${vt} = <b>${x} m</b>`,
    (min, s, v, d) => `Zuerst die Zeit in Sekunden: t = ${min} · 60 = ${s} s. Δx = v · t = ${v} · ${s} = <b>${d} m</b>`],
  ve_quien: [["Eine Person geht", [1.2, 1.3, 1.4, 1.5]], ["Ein Radfahrer fährt", [4, 5, 6]], ["Eine Joggerin läuft", [2.5, 3, 3.5]]],
  ac_q: [(v0, v, t) => `Ein Fahrzeug ändert seine Geschwindigkeit in ${t} s von ${v0} m/s auf ${v} m/s. Wie groß ist seine Beschleunigung (in m/s²)?`,
    (v0, a, t) => `Ein Körper ${v0 == 0 ? "startet aus der Ruhe und beschleunigt" : `ist ${v0} m/s schnell und beschleunigt`} ${t} s lang mit ${a} m/s². Wie schnell ist er dann (in m/s)?`,
    t => `Du lässt einen Stein von einer Klippe fallen. Wie schnell ist er ohne Luftwiderstand ${t} s nach dem Loslassen (in m/s)? (g = 9,8 m/s²)`,
    (kmh, t) => `Ein Auto beschleunigt in ${t} s von 0 auf ${kmh} km/h. Wie groß ist seine Beschleunigung (in m/s²)?`,
    (v0, a) => `Ein Auto fährt mit ${v0} m/s und bremst mit einer Beschleunigung von −${a} m/s². Wie viele Sekunden dauert es, bis es steht?`],
  ac_s: [(v, v0, t, r) => `a = (v − v₀) / t = (${v} − ${v0}) / ${t} = <b>${r} m/s²</b>`, (v0, a, t, r) => `v = v₀ + a · t = ${v0} + ${a} · ${t} = <b>${r} m/s</b>`,
    (t, v) => `Der Stein startet aus der Ruhe (v₀ = 0) und wird in jeder Sekunde um 9,8 m/s schneller: v = v₀ + g · t = 0 + 9,8 · ${t} = <b>${v} m/s</b>`,
    (kmh, ms, t, a) => `Zuerst die Geschwindigkeit in m/s: ${kmh} : 3,6 = ${ms} m/s. a = (v − v₀) / t = (${ms} − 0) / ${t} = <b>${a} m/s²</b>`,
    (v0, a, t) => `Das Auto wird in jeder Sekunde um ${a} m/s langsamer und steht, wenn seine Geschwindigkeit 0 ist: t = ${v0} / ${a} = <b>${t} s</b>`],
  ho_q: [(k, cm) => `Eine Feder mit der Federkonstante ${k} N/m wird um ${cm} cm gedehnt. Welche Kraft wirkt auf sie (in Newton)?`,
    (k, F) => `An einer Feder mit der Federkonstante ${k} N/m zieht eine Kraft von ${F} N. Um wie viele Zentimeter wird die Feder länger?`,
    (F, cm) => `Eine Feder wird um ${cm} cm länger, wenn man sie mit ${F} N belastet. Wie groß ist ihre Federkonstante (in N/m)?`,
    (a, F1, F2) => `Eine Feder wird um ${a} cm länger, wenn man sie mit ${F1} N belastet. Um wie viele Zentimeter wird sie bei ${F2} N länger?`],
  ho_s: [(k, cm, m, r) => `Wir rechnen in Meter um: s = ${cm} cm = ${m} m. F = D · s = ${k} · ${m} = <b>${r} N</b>`,
    (F, k, m, r) => `Wir stellen nach der Dehnung um: s = F / D = ${F} / ${k} = ${m} m. In Zentimetern: ${m} m = <b>${r} cm</b>`,
    (F, cm, m, r) => `Wir rechnen in Meter um: s = ${cm} cm = ${m} m. D = F / s = ${F} / ${m} = <b>${r} N/m</b>`,
    (a, F1, r, F2, b) => `Die Dehnung ist proportional zur Kraft: ${a} cm / ${F1} N = ${r} cm pro Newton. Bei ${F2} N: ${F2} · ${r} = <b>${b} cm</b>`],
  pe_lugares: [["auf der Erde", 9.8], ["auf dem Mond", 1.6], ["auf dem Mars", 3.7], ["auf dem Jupiter", 24.8]],
  pe_objs: [["ein Buch", [0.5, 1, 1.5, 2]], ["ein Blumentopf", [2, 3, 4, 5]], ["ein Werkzeugkasten", [5, 8, 10, 12]], ["ein Sack Kartoffeln", [10, 15, 20, 25]]],
  pe_q: [(m, w, g) => `Ein Körper hat eine Masse von ${m} kg. Wie groß ist seine Gewichtskraft ${w} (in Newton)? (g = ${g} N/kg)`,
    P => `Ein Gegenstand hat auf der Erde eine Gewichtskraft von ${P} N (g = 9,8 N/kg). Welche Masse hat er (in Kilogramm)?`,
    (obj, m) => `${cap(obj)} mit einer Masse von ${m} kg ${/Buch|Sack/.test(obj) ? "liegt" : "steht"} still auf einem Tisch. Wie groß ist die Normalkraft, mit der der Tisch ihn trägt (in Newton)? (g = 9,8 N/kg)`.replace("ihn", obj === "ein Buch" ? "es" : "ihn"),
    (F, f) => `Du schiebst eine Kiste mit ${F} N über den Boden, und die Reibungskraft beträgt ${f} N. Wie groß ist die resultierende Kraft (in Newton)?`,
    (a, b, f) => `Zwei Freunde schieben eine Kiste in dieselbe Richtung, einer mit ${a} N und einer mit ${b} N. Die Reibungskraft beträgt ${f} N. Wie groß ist die resultierende Kraft (in Newton)?`,
    F => `Du schiebst mit ${F} N gegen eine Kiste, und sie bewegt sich nicht. Wie groß ist die Reibungskraft (in Newton)?`],
  pe_s: [(m, g, r) => `${FG} = m · g = ${m} · ${g} = <b>${r} N</b>`,
    (P, r) => `Wir stellen ${FG} = m · g nach der Masse um: m = ${FG} / g = ${P} / 9,8 = <b>${r} kg</b>`,
    (m, N) => `Der Gegenstand ist in Ruhe: Die Normalkraft gleicht die Gewichtskraft aus. ${FN} = ${FG} = m · g = ${m} · 9,8 = <b>${N} N</b>, nach oben.`,
    (F, f, r) => `Die beiden Kräfte sind waagerecht und entgegengesetzt gerichtet: Wir subtrahieren. ${FRES} = ${F} − ${f} = <b>${r} N</b> in die Richtung, in die du schiebst.`,
    (a, b, f, r) => `Die beiden Freunde schieben in dieselbe Richtung: Ihre Kräfte werden addiert. Die Reibungskraft ist entgegengesetzt gerichtet und wird subtrahiert: ${FRES} = ${a} + ${b} − ${f} = <b>${r} N</b>.`,
    F => `Die Kiste bewegt sich nicht, also ist die resultierende Kraft null: Die Reibungskraft ist genauso groß wie deine Kraft, <b>${F} N</b>, und ihr entgegengesetzt gerichtet.`],
  // Ziele mit «zu» (bis zur Erde, bis zum Merkur); der Mond kommt nur in al_q[0] vor
  al_destinos: [["zur Erde", 150000000], ["zum Merkur", 58000000], ["zur Venus", 108000000], ["zum Mars", 228000000], ["zum Jupiter", 778000000], ["zum Saturn", 1430000000], ["zum Neptun", 4500000000], ["zum Mond", 384000]],
  al_planetas: [["Der Merkur", 0.4], ["Die Venus", 0.7], ["Der Mars", 1.5], ["Der Jupiter", 5.2], ["Der Saturn", 9.5], ["Der Uranus", 19.2], ["Der Neptun", 30]],
  al_q: [(name, d) => `Das Licht breitet sich mit ${C300} km/s aus. Der Mond ist ${d} km von uns entfernt. Wie viele Sekunden braucht das Licht, das er zurückwirft, bis zu uns?`,
    (name, dm) => `Das Licht der Sonne breitet sich mit ${C300} km/s aus. Wie viele Minuten braucht es bis ${name}? (Entfernung von der Sonne: ${dm} Millionen km. Runde auf eine Nachkommastelle.)`,
    s => `Welche Strecke (in km) legt das Licht in ${s} s zurück? (Das Licht breitet sich mit ${C300} km/s aus.)`,
    (p, ua) => `${p} ist ${ua} AE von der Sonne entfernt. Wie viele Millionen Kilometer sind das? (1 AE = 150 Millionen km)`,
    (p, mk) => `${p} ist ungefähr ${mk} Millionen Kilometer von der Sonne entfernt. Wie viele Astronomische Einheiten (AE) sind das? (1 AE = 150 Millionen km)`],
  al_s: [(d, r) => `t = Δx / v = ${d} / ${C300} = <b>${r} s</b>: Wir sehen den Mond so, wie er vor etwas mehr als einer Sekunde war.`,
    (d, s, mi) => `t = Δx / v = ${d} / ${C300} = ${s} s. In Minuten: ${s} : 60 = <b>${mi} min</b>`,
    (s, r) => `Δx = v · t = ${C300} · ${s} = <b>${r} km</b>`,
    (ua, r) => `${ua} · 150 = <b>${r} Millionen km</b>`,
    (mk, r) => `${mk} : 150 = <b>${r} AE</b>`],
  ju_q: [k => `Rechne ${k} kWh in Joule um.`,
    (food, k) => `${cap(food)} liefert ${k} kcal. Wie viel Joule sind das? (1 cal = 4,18 J)`,
    (ap, W, h) => `${cap(ap)} mit ${W} W läuft ${h} h lang. Wie viele kWh verbraucht ${er(ap)}?`,
    (ap, W, h) => `${cap(ap)} mit ${W} W läuft 30 Tage lang jeden Tag ${h} h. Rechne mit 0,40 € pro kWh. Wie viel Euro kostet das? (Gib das Ergebnis mit zwei Nachkommastellen an.)`,
    (maq, Ein, Eu) => `${maq} nimmt ${Ein} J Energie auf und gibt ${Eu} J nutzbare Energie ab. Wie groß ist ${sein(maq)} Wirkungsgrad (in %)?`],
  ju_s: [(k, r) => `1 kWh = 3\u202f600\u202f000 J, also ${k} kWh = ${k} · 3\u202f600\u202f000 = <b>${r} J</b>`,
    (k, cal, r) => `${k} kcal = ${k} · 1000 = ${cal} cal. ${cal} · 4,18 = <b>${r} J</b>`,
    (W, kW, h, E) => `Wir rechnen die Leistung in Kilowatt um: ${W} W = ${kW} kW. E = P · t = ${kW} · ${h} = <b>${E} kWh</b>`,
    (W, kW, h, hh, E, c4, c, ex, cm) => `${W} W = ${kW} kW. Zeit: ${h} · 30 = ${hh} h. E = P · t = ${kW} · ${hh} = ${E} kWh. Kosten: ${E} · 0,40 = ${ex ? "" : c4 + " ≈ "}<b>${cm}</b>`,
    (Eu, Ein, r, rest) => `Wirkungsgrad = E<sub>nutz</sub> / E<sub>zu</sub> · 100 % = ${Eu} / ${Ein} · 100 % = <b>${r} %</b>. Die übrigen ${rest} J werden vor allem zu Wärme.`],
  ju_kwh: 0.4,   // Strompreis in ju_q[3]/ju_s[3] (der Text nennt ihn von Hand: «0,40 €»)
  ju_comida: [["ein Joghurt", [80, 100, 120]], ["ein Apfel", [50, 60, 70, 80]], ["eine Banane", [90, 100, 110]], ["ein Glas Milch", [120, 130, 150]], ["ein Müsliriegel", [90, 120, 150]], ["ein belegtes Brötchen", [250, 300, 350, 400]]],
  // [Gerät, Leistungen in W, sinnvolle Laufzeiten in Stunden]: nur «ein» (er) und «eine» (sie)
  ju_aparatos: [["ein Haartrockner", [1500, 2000], [0.25, 0.5]], ["ein Backofen", [2000, 2500], [0.5, 1, 1.5, 2]], ["eine Mikrowelle", [800, 1000], [0.25, 0.5]], ["ein Computer", [200, 300], [2, 3, 4, 5]],
    ["ein Fernseher", [100, 150], [2, 3, 4]], ["ein Heizlüfter", [1000, 2000], [2, 3, 4]], ["eine LED-Lampe", [8, 10, 12], [3, 4, 5, 6]]],
  ju_maquinas: [["Ein Elektromotor", [75, 80, 85, 90]], ["Eine LED-Lampe", [35, 40, 45]], ["Eine Glühlampe", [5]], ["Ein Benzinmotor", [20, 25, 30]], ["Ein Solarmodul", [15, 20]]],
  kv_q: [c => `Rechne ${c} °C in Kelvin um.`, k => `Rechne ${k} K in Grad Celsius um.`,
    (n, c) => `${cap(n)} hat eine Temperatur von ${c} °C. Wie viel Kelvin sind das?`, (n, k) => `${cap(n)} ${/Nullpunkt/.test(n) ? "liegt bei" : "hat eine Temperatur von"} ${k} K. Wie viel Grad Celsius sind das?`],
  kv_s: [(c, r) => `T = ϑ + 273 = ${c} + 273 = <b>${r} K</b>`, (k, r) => `ϑ = T − 273 = ${k} − 273 = <b>${r} °C</b>`],
  kv_celsius: [["ein heißer Backofen", 220], ["der menschliche Körper", 37], ["die Luft in der Antarktis im Winter", -60], ["siedendes Wasser", 100], ["schmelzendes Eis", 0],
    ["die Luft an einem extrem heißen Sommertag am Rhein", 40], ["ein Gefrierschrank", -18], ["die Lava eines Vulkans", 1100], ["Trockeneis", -78], ["eine Tasse frisch gebrühter Kaffee", 80], ["flüssiger Stickstoff", -196]],
  kv_kelvin: [["die Oberfläche der Venus", 737], ["der absolute Nullpunkt", 0], ["die Luft in einem angenehm warmen Zimmer", 293], ["flüssiger Wasserstoff", 20], ["die Oberfläche der Sonne", 5800],
    ["die Oberfläche des Pluto", 40], ["die Luft im Kühlschrank", 278], ["flüssiger Stickstoff", 77]],
  oh_q: [(V, R) => `Ein Widerstand mit ${R} Ω wird an ${V} V angeschlossen. Wie groß ist die Stromstärke (in Ampere)?`, (I, R) => `Durch einen Widerstand mit ${R} Ω soll ein Strom von ${I} A fließen. Welche Spannung ist dafür nötig (in Volt)?`,
    (V, I) => `Ein Gerät ist an ${V} V angeschlossen, und die Stromstärke beträgt ${I} A. Wie groß ist sein Widerstand (in Ohm)?`, (R1, R2, V) => `Zwei Widerstände mit ${R1} Ω und ${R2} Ω werden in Reihe geschaltet und an ${V} V angeschlossen. Wie groß ist die Stromstärke (in Ampere)?`,
    (mA, R) => `Durch einen Widerstand mit ${R} Ω soll ein Strom von ${mA} mA fließen. Welche Spannung ist dafür nötig (in Volt)?`,
    (R, V) => `Zwei gleiche Lampen mit je ${R} Ω werden parallel an eine ${V}-V-Batterie angeschlossen (wir nehmen an, dass sie sich wie feste Widerstände verhalten). Wie groß ist die Stromstärke in jeder Lampe? Und wie viel Strom kommt insgesamt aus der Batterie? (Beides in Ampere.)`],
  oh_f: ["In jeder Lampe", "Aus der Batterie"],
  oh_red: 230,   // Netzspannung in V (ein Gerät an der Steckdose in fq8.ohm)
  oh_s: [(V, R, r) => `Ohm’sches Gesetz: I = U / R = ${V} / ${R} = <b>${r} A</b>`, (I, R, r) => `Ohm’sches Gesetz: U = I · R = ${I} · ${R} = <b>${r} V</b>`, (V, I, r) => `Ohm’sches Gesetz: R = U / I = ${V} / ${I} = <b>${r} Ω</b>`,
    (R1, R2, Rt, V, I) => `In einer Reihenschaltung werden die Widerstände addiert: Gesamtwiderstand = ${R1} + ${R2} = ${Rt} Ω. I = U / R = ${V} / ${Rt} = <b>${I} A</b>`,
    (mA, I, R, V) => `Zuerst die Stromstärke in Ampere: ${mA} mA = ${I} A. U = I · R = ${I} · ${R} = <b>${V} V</b>`,
    (V, R, i, t) => `In einer Parallelschaltung liegt an jeder Lampe die ganze Spannung: I = U / R = ${V} / ${R} = <b>${i} A</b> in jeder Lampe. Aus der Batterie kommt die Summe: ${i} + ${i} = <b>${t} A</b>`],
  // das Atom: Z, Elektronen, welches Element es ist und Atome in einer Formel
  AT: {
    els: [[1, "Wasserstoff", "H"], [2, "Helium", "He"], [3, "Lithium", "Li"], [4, "Beryllium", "Be"], [5, "Bor", "B"], [6, "Kohlenstoff", "C"], [7, "Stickstoff", "N"], [8, "Sauerstoff", "O"],
      [9, "Fluor", "F"], [10, "Neon", "Ne"], [11, "Natrium", "Na"], [12, "Magnesium", "Mg"], [13, "Aluminium", "Al"], [14, "Silicium", "Si"], [15, "Phosphor", "P"], [16, "Schwefel", "S"],
      [17, "Chlor", "Cl"], [18, "Argon", "Ar"], [19, "Kalium", "K"], [20, "Calcium", "Ca"], [26, "Eisen", "Fe"], [29, "Kupfer", "Cu"], [30, "Zink", "Zn"]],
    nom: e => `${e[1]} (${e[2]})`,
    q0: (n, s, Z) => `${n} (${s}) hat die Ordnungszahl Z = ${Z}. Wie viele Elektronen hat ein neutrales ${n}atom?`,
    s0: Z => `Z ist die Anzahl der Protonen: ${Z}. Ein neutrales Atom hat so viele Elektronen wie Protonen: <b>${qty(Z, "Elektron")}</b>.`,
    q1: (e, nn) => `Ein neutrales Atom hat ${qty(e, "Elektron")} und ${qty(nn, "Neutron")}. Welche Ordnungszahl Z hat es?`,
    s1: Z => `Ein neutrales Atom hat so viele Protonen wie Elektronen: ${Z}. Z ist die Anzahl der Protonen: <b>Z = ${Z}</b>. Die Neutronen zählen nicht mit.`,
    q2: Z => `Ein Atom hat ${qty(Z, "Proton")}. Welches Element ist es? (Such seine Ordnungszahl im Periodensystem der Lektion.)`,
    s2: (Z, n, s) => `Die Ordnungszahl ist Z = ${Z}. Im Periodensystem ist das Element Nummer ${Z} <b>${n} (${s})</b>.`,
    // [«von …», Formel, [[Element, Atome], …]]
    forms: [["von Wasser", "H₂O", [["Wasserstoff", 2], ["Sauerstoff", 1]]], ["von Kohlenstoffdioxid", "CO₂", [["Kohlenstoff", 1], ["Sauerstoff", 2]]], ["von Ammoniak", "NH₃", [["Stickstoff", 1], ["Wasserstoff", 3]]],
      ["von Methan", "CH₄", [["Kohlenstoff", 1], ["Wasserstoff", 4]]], ["von Schwefelsäure", "H₂SO₄", [["Wasserstoff", 2], ["Schwefel", 1], ["Sauerstoff", 4]]],
      ["von Calciumcarbonat (Kalk)", "CaCO₃", [["Calcium", 1], ["Kohlenstoff", 1], ["Sauerstoff", 3]]], ["von Ethanol (Alkohol)", "C₂H₆O", [["Kohlenstoff", 2], ["Wasserstoff", 6], ["Sauerstoff", 1]]],
      ["von Traubenzucker (Glucose)", "C₆H₁₂O₆", [["Kohlenstoff", 6], ["Wasserstoff", 12], ["Sauerstoff", 6]]], ["von Ozon", "O₃", [["Sauerstoff", 3]]], ["von Salpetersäure", "HNO₃", [["Wasserstoff", 1], ["Stickstoff", 1], ["Sauerstoff", 3]]],
      ["von Propan", "C₃H₈", [["Kohlenstoff", 3], ["Wasserstoff", 8]]], ["von Natriumhydrogencarbonat (Natron)", "NaHCO₃", [["Natrium", 1], ["Wasserstoff", 1], ["Kohlenstoff", 1], ["Sauerstoff", 3]]],
      ["von Wasserstoffperoxid", "H₂O₂", [["Wasserstoff", 2], ["Sauerstoff", 2]]], ["von Kochsalz", "NaCl", [["Natrium", 1], ["Chlor", 1]]]],
    q3: (nom, f) => `Wie viele Atome gibt die Formel ${nom}, ${f}, insgesamt an?`,
    s3: (parts, tot) => parts.length === 1 ? `Der Index gibt ${atome(tot, parts[0][0])} an: <b>${qty(tot, "Atom")}</b>.`
      : `Wir addieren die Indizes (steht hinter einem Symbol keiner, ist er 1): ${parts.map(p => atome(p[1], p[0])).join(", ")}. Zusammen: ${parts.map(p => p[1]).join(" + ")} = <b>${tot}</b> Atome.`,
    q3el: (el, f, nom) => `Wie viele ${el}atome gibt die Formel ${nom}, ${f}, an?`,
    s3el: (el, c) => `Das sagt dir der Index hinter dem Symbol von ${el} (steht keiner da, ist er 1): <b>${qty(c, "Atom")}</b>.`,
  },
  am_g: [100, 110, 120, 130, 150, 180],   // g CO₂ pro km
  am_km: [50, 100, 200, 250, 500, 1000, 15000],   // 15 000 km: Fahrleistung eines Autos in einem Jahr
  am_q: (g, km) => `Ein Auto stößt pro Kilometer ${g} g CO₂ aus. Wie viel Kilogramm CO₂ stößt es auf ${km} km aus?`,
  am_s: (g, km, t, kg) => `Masse in Gramm: ${g} · ${km} = ${t} g. Wir rechnen in Kilogramm um: ${t} : 1000 = <b>${kg} kg</b>`,
  ca_q: [(p, e) => `Ein Körper hat ${qty(p, "Proton")} und ${qty(e, "Elektron")}. Wie groß ist seine Ladung? Gib sie in Elementarladungen und mit Vorzeichen an. (Ist er neutral, dann schreibe 0.)`,
    (gana, n) => `Ein neutraler Körper ${gana ? "nimmt" : "gibt"} ${qty(n, "Elektron")} ${gana ? "auf" : "ab"}. Wie groß ist seine Ladung? Gib sie in Elementarladungen und mit Vorzeichen an.`],
  ca_s: [(p, e, sq, q) => `Jedes Proton zählt +1 und jedes Elektron −1: ${p} − ${e} = <b>${sq}</b>${lad(q)}. ` + (q < 0 ? `Der Körper hat ${qty(-q, "Elektron")} zu viel: Er ist negativ geladen.` : q > 0 ? `Dem Körper ${plural(q, "fehlt", "fehlen")} ${qty(q, "Elektron")}: Er ist positiv geladen.` : "Der Körper hat so viele Protonen wie Elektronen: Er ist neutral."),
    (gana, n, sq) => gana ? `Der Körper hat Elektronen aufgenommen, also überwiegt die negative Ladung: <b>${sq}</b>${lad(n)}.` : `Der Körper hat Elektronen abgegeben, also überwiegt die positive Ladung: <b>${sq}</b>${lad(n)}. (Die Protonen bewegen sich nicht.)`],
  ca_frotar: [
    ["Du reibst einen Luftballon an den Haaren, und er ist danach negativ geladen. Was ist mit dem Ballon passiert?", ["Er hat Elektronen aufgenommen", "Er hat Elektronen abgegeben", "Er hat Protonen aufgenommen"], "Negativ geladen heißt: Er hat Elektronen zu viel. Er hat sie (von den Haaren) aufgenommen. Die Protonen bewegen sich nicht."],
    ["Du reibst einen Glasstab mit Seide, und das Glas ist danach positiv geladen. Was ist mit dem Glas passiert?", ["Es hat Elektronen abgegeben", "Es hat Elektronen aufgenommen", "Es hat Protonen aufgenommen"], "Positiv geladen heißt: Dem Glas fehlen Elektronen. Es hat sie an die Seide abgegeben. Die Protonen bewegen sich nicht."],
    ["Du reibst einen Glasstab mit Seide, und das Glas ist danach positiv geladen. Wie ist die Seide geladen?", ["Negativ, und zwar genauso stark", "Positiv", "Gar nicht: Sie bleibt neutral"], "Die Elektronen, die das Glas abgibt, gehen auf die Seide über: Sie ist danach genauso stark negativ geladen. Die Ladung bleibt erhalten."],
    ["Du reibst einen Kugelschreiber aus Kunststoff an einem Pullover, und er ist danach negativ geladen. Wie ist der Pullover geladen?", ["Positiv, und zwar genauso stark", "Negativ", "Gar nicht: Er bleibt neutral"], "Der Kugelschreiber hat die Elektronen aufgenommen, die der Pullover abgegeben hat: Der Pullover ist positiv geladen. Die gesamte Ladung ist immer noch null."],
    ["Du reibst einen Luftballon mit einem Wolltuch, und er nimmt tausend Elektronen auf. Wie viele Elektronen hat das Tuch abgegeben?", ["Tausend", "Keine", "Fünfhundert"], "Ladung wird weder erzeugt noch vernichtet: Die Elektronen, die der Ballon aufnimmt, gibt das Tuch ab."],
  ],
  polos: ["Nordpol", "Südpol"],
  im_o: ["Sie ziehen sich an", "Sie stoßen sich ab"],
  im_o2: ["Ein Nordpol", "Ein Südpol", "Keiner: Dieses Stück hat nur einen Pol"],
  im_q: [(a, b) => `Du näherst den ${a} eines Magneten dem ${b} eines anderen Magneten. Ziehen sie sich an, oder stoßen sie sich ab?`,
    (nIzq, tIzq) => `Ein Stabmagnet hat seinen Nordpol ${nIzq ? "links" : "rechts"} und seinen Südpol ${nIzq ? "rechts" : "links"}. Du brichst ihn in der Mitte durch. Welcher Pol entsteht beim ${tIzq ? "linken" : "rechten"} Stück an der Bruchstelle?`,
    (v, c, v2) => `Ein Elektromagnet mit ${v} Windungen hebt ${c} Büroklammern. Batterie und Nagel bleiben gleich. Wie viele Büroklammern hebt er ungefähr mit ${v2} Windungen?`],
  im_s: [same => same ? "Gleichnamige Pole <b>stoßen sich ab</b>." : "Ungleichnamige Pole <b>ziehen sich an</b>.",
    (nIzq, tIzq, corteN) => `Jedes Stück ist ein vollständiger Magnet mit zwei Polen. Das ${tIzq ? "linke" : "rechte"} Stück behält außen seinen ${tIzq === nIzq ? "Nordpol" : "Südpol"}, also entsteht an der Bruchstelle ein <b>${corteN ? "Nordpol" : "Südpol"}</b>.`,
    (m, c, r) => `Die Anzahl der Büroklammern ist ungefähr proportional zur Anzahl der Windungen: Mit ${fach(m)} so vielen Windungen hebt er ungefähr ${fach(m)} so viele: ${c} · ${m} = <b>${r} Büroklammern</b>.`],
  im_ideas: [
    ["Wohin zeigt der Nordpol einer Kompassnadel?", ["Zum geografischen Nordpol", "Zum geografischen Südpol", "Nach Osten"], "In der Nähe des geografischen Nordpols liegt ein magnetischer Südpol. Er zieht den Nordpol der Nadel an."],
    ["An einem Elektromagneten hängen Büroklammern. Du klemmst die Batterie ab. Was passiert?", ["Die Büroklammern fallen herunter", "Sie bleiben für immer hängen", "Sie werden stärker angezogen"], "Ohne Strom ist der Nagel kein Magnet mehr: Einen Elektromagneten kann man ein- und ausschalten."],
    ["Welchen dieser Gegenstände zieht ein Magnet NICHT an?", ["Eine Getränkedose aus Aluminium", "Einen Nagel aus Eisen", "Eine Konservendose aus Stahl"], "Magnete ziehen Eisen (und Stahl), Nickel und Cobalt an, aber nicht Aluminium, Kupfer oder Gold."],
    ["Du hältst einen Kompass an ein Kabel und schließt den Stromkreis, sodass Strom fließt. Was passiert?", ["Die Kompassnadel bewegt sich", "Es passiert nichts", "Das Kabel wird für immer zum Magneten"], "Das ist der Versuch von Ørsted (1820): Ein elektrischer Strom erzeugt ein Magnetfeld."],
  ],

  // ── Banken zum Zuordnen ──
  metodo: {
    q: x => `„${cap(x)}.“ Welcher Schritt des naturwissenschaftlichen Erkenntniswegs ist das?`,
    cats: ["Beobachtung", "Hypothese", "Experiment", "Auswertung der Ergebnisse", "Schlussfolgerung"],
    why: ["Etwas fällt auf, und es entsteht eine Frage.", "Das ist eine mögliche Antwort, die man überprüfen kann.", "Man plant einen Versuch und ändert dabei jedes Mal nur eine Sache.", "Man ordnet die Messwerte in Tabellen und Diagrammen.", "Man bestätigt oder verwirft die Hypothese und teilt die Ergebnisse anderen mit."],
    items: [["mir fällt auf, dass das Eis auf dem Gehweg mit Salz früher schmilzt", 0], ["ich bemerke, dass Brot im Sommer schneller schimmelt", 0],
      ["ich vermute, dass Eis durch Salz schon bei einer tieferen Temperatur schmilzt", 1], ["ich nehme an, dass Wärme das Wachstum von Schimmel fördert", 1],
      ["ich lege zwei gleiche Eiswürfel hin, einen mit Salz und einen ohne", 2], ["ich bewahre gleiche Brotscheiben bei 5 °C und bei 25 °C auf", 2],
      ["ich zeichne ein Diagramm mit den Schmelzzeiten", 3], ["ich berechne den Mittelwert aus drei Messungen", 3],
      ["das Salz lässt das Eis schneller schmelzen, also ist die Hypothese bestätigt", 4], ["ich veröffentliche die Ergebnisse in der Schülerzeitung", 4]],
    find: null,
  },
  // Variablen mehrerer Experimente: [Frage, unabhängige, abhängige, [konstant gehaltene]]
  VAR: {
    cap,
    cats: ["Unabhängige Variable", "Abhängige Variable", "Konstant gehaltene Größe"],
    q: (exp, x) => `Experiment: „${exp}“ Was für eine Variable ist hier ${x}?`,
    find: (exp, k) => `Experiment: „${exp}“ Was ist hier ${["die unabhängige Variable", "die abhängige Variable", "eine konstant gehaltene Größe"][k]}?`,
    sol: (x, k) => `${cap(x)}: <b>${["Unabhängige Variable", "Abhängige Variable", "Konstant gehaltene Größe"][k]}</b>. ${["Das ist die Größe, die wir absichtlich ändern.", "Das ist die Größe, die wir als Ergebnis messen.", "Das lassen wir gleich, damit der Vergleich fair ist."][k]}`,
    exps: [
      ["Beeinflusst die Fallhöhe eines Balls, wie hoch er wieder springt?", "die Fallhöhe", "die Sprunghöhe", ["die Art des Balls", "der Boden", "die Art, ihn loszulassen"]],
      ["Löst sich Zucker in warmem Wasser schneller als in kaltem?", "die Wassertemperatur", "die Zeit, bis sich der Zucker gelöst hat", ["die Zuckermenge", "die Wassermenge", "die Art des Umrührens"]],
      ["Wachsen Pflanzen im Licht besser als im Dunkeln?", "die Lichtmenge", "das Wachstum der Pflanze in zwei Wochen", ["die Samensorte", "die Menge des Gießwassers", "der Topf mit der Erde"]],
      ["Rollt ein Spielzeugauto weiter, wenn die Rampe steiler ist?", "die Neigung der Rampe", "die Strecke, die das Auto nach der Rampe rollt", ["das Auto", "der Boden", "die Stelle, an der es losgelassen wird"]],
      ["Hängt die Dauer einer Pendelschwingung von der Fadenlänge ab?", "die Fadenlänge", "die Dauer einer Schwingung", ["die Schraubenmutter am Faden", "die Auslenkung beim Loslassen"]],
      ["Wird ein Gummiband umso länger, je mehr Münzen daran hängen?", "die Anzahl der Münzen", "die Dehnung des Gummibands", ["das Gummiband", "die Münzsorte"]],
      ["Schmilzt ein Eiswürfel mit Salz schneller als ohne Salz?", "die Zugabe von Salz (mit oder ohne)", "die Zeit, bis der Eiswürfel geschmolzen ist", ["die Größe der Eiswürfel", "die Zimmertemperatur", "der Teller"]],
    ],
  },
  material: {
    q: x => `Wozu dient ${x}?`,
    cats: ["Zum genauen Messen von Volumen", "Zum Aufbewahren, Mischen oder Lösen", "Zum Erhitzen (als Wärmequelle)", "Zum Filtrieren", "Zum Messen von Massen"],
    why: ["Dieses Gerät hat eine genaue Skala.", "Das ist ein Gefäß. Falls es Striche hat, geben sie das Volumen nur ungefähr an.", "Das ist eine Wärmequelle.", "Das Filterpapier hält den Feststoff zurück.", "Mit ihr bestimmt man, wie groß eine Masse ist."],
    items: [["der Messzylinder", 0], ["die Pipette", 0], ["die Bürette", 0], ["das Becherglas", 1, "Das ist ein Gefäß zum Lösen und Mischen (man kann es auch auf eine Wärmequelle stellen). Seine Striche geben das Volumen nur ungefähr an."],
      ["der Erlenmeyerkolben", 1, "Das ist ein kegelförmiges Gefäß: Man kann es schwenken, ohne dass es spritzt."], ["das Reagenzglas", 1, "Das ist ein Gefäß für Versuche mit kleinen Mengen."],
      ["der Bunsenbrenner", 2, "Das ist eine Wärmequelle mit einer Gasflamme."], ["die Heizplatte", 2, "Das ist eine elektrische Wärmequelle ohne Flamme. Bei entzündbaren Stoffen ist sie sicherer."],
      ["der Trichter mit Filterpapier", 3], ["die Waage", 4]],
    find: null,
  },
  pictograma: {
    q: x => `Auf einem Etikett siehst du dieses Piktogramm: ${x}. Was bedeutet es?`,
    cats: ["Entzündbar", "Ätzend", "Giftig (akute Toxizität)", "Reizend oder gesundheitsschädlich", "Umweltgefährlich", "Explosiv", "Oxidierend (brandfördernd)", "Gas unter Druck", "Schwere Gesundheitsgefahr"],
    why: ["Der Stoff fängt leicht Feuer.", "Der Stoff zerstört die Haut und greift Metalle an.", "Der Stoff kann schon in kleinen Mengen tödlich sein.", "Der Stoff reizt die Haut oder die Augen oder schadet beim Verschlucken.", "Der Stoff schadet den Lebewesen im Wasser.", "Der Stoff kann explodieren.",
      "Der Stoff brennt nicht selbst, facht aber das Feuer anderer Stoffe an (wie Sauerstoff).", "Das Gefäß enthält Gas unter Druck: Es kann beim Erhitzen explodieren.", "Der Stoff kann auf Dauer Organe schädigen (Lunge, Nervensystem …)."],
    items: [["eine Flamme", 0], ["eine Flüssigkeit, die eine Hand und ein Metall verätzt", 1], ["ein Totenkopf", 2], ["ein Ausrufezeichen", 3], ["ein toter Baum und ein toter Fisch", 4], ["eine explodierende Bombe", 5],
      ["eine Flamme über einem Kreis", 6], ["eine Gasflasche", 7], ["ein Oberkörper mit einem Stern auf der Brust", 8]],
    find: ["Welches Piktogramm warnt davor, dass ein Stoff leicht Feuer fängt?", "Welches Piktogramm warnt davor, dass ein Stoff die Haut zerstört und Metalle angreift?", "Welches Piktogramm warnt davor, dass ein Stoff schon in kleinen Mengen tödlich sein kann?",
      "Welches Piktogramm warnt vor einer weniger schweren Gefahr: Der Stoff reizt die Haut oder schadet beim Verschlucken?", "Welches Piktogramm warnt davor, dass ein Stoff Fischen und Pflanzen schadet?", "Welches Piktogramm warnt davor, dass ein Stoff explodieren kann?",
      "Welches Piktogramm warnt davor, dass ein Stoff ein Feuer anfacht, auch wenn er selbst nicht brennt?", "Welches Piktogramm warnt davor, dass ein Gefäß Gas unter Druck enthält?", "Welches Piktogramm warnt davor, dass ein Stoff auf Dauer Organe schädigen kann?"],
  },
  propiedad: {
    q: x => `Ist ${x} eine allgemeine Eigenschaft oder eine Stoffeigenschaft?`,
    cats: ["Allgemeine Eigenschaft", "Stoffeigenschaft"],
    why: ["Diese Eigenschaft hat jede Materie. Man kann Stoffe daran nicht unterscheiden.", "Daran kann man einen Stoff erkennen."],
    items: [["die Masse", 0], ["das Volumen", 0], ["die Temperatur", 0], ["die Länge", 0], ["die Dichte", 1], ["die Schmelztemperatur", 1], ["die Siedetemperatur", 1], ["die Löslichkeit", 1], ["die elektrische Leitfähigkeit", 1]],
    find: ["Was ist eine allgemeine Eigenschaft?", "Was ist eine Stoffeigenschaft?"],
  },
  estado: {
    q: x => `„${cap(x)}.“ Welcher Aggregatzustand ist gemeint?`,
    cats: ["Fest", "Flüssig", "Gasförmig"],
    why: ["Die Teilchen schwingen auf festen Plätzen; der Stoff hat eine eigene Form und ein eigenes Volumen.", "Die Teilchen liegen dicht beieinander und gleiten aneinander vorbei; der Stoff hat ein eigenes Volumen und die Form des Gefäßes.", "Die Teilchen sind weit voneinander entfernt und bewegen sich frei; der Stoff füllt das ganze Gefäß aus."],
    items: [["der Stoff hat eine eigene Form und ein eigenes Volumen", 0], ["seine Teilchen schwingen nur", 0], ["der Stoff behält seine Form, auch wenn du ihn aus dem Gefäß nimmst", 0], ["seine Teilchen sind geordnet und liegen sehr dicht beieinander", 0],
      ["der Stoff hat ein eigenes Volumen, nimmt aber die Form des Gefäßes an", 1], ["seine Teilchen gleiten aneinander vorbei", 1], ["vom Glas in eine Tasse umgefüllt, hat der Stoff noch dasselbe Volumen, aber eine andere Form", 1], ["man kann den Stoff eingießen, und im Glas bildet er eine ebene Oberfläche", 1],
      ["der Stoff lässt sich stark zusammendrücken", 2], ["seine Teilchen sind weit voneinander entfernt und bewegen sich frei", 2], ["der Stoff füllt das ganze Gefäß aus", 2], ["öffnest du das Gefäß, dann entweicht der Stoff und verteilt sich im ganzen Zimmer", 2], ["die Anziehung zwischen seinen Teilchen ist fast null", 2]],
    find: ["Welcher Satz beschreibt einen Feststoff?", "Welcher Satz beschreibt eine Flüssigkeit?", "Welcher Satz beschreibt ein Gas?"],
  },
  tcm: {
    q: x => `„${cap(x)}.“ Ist das nach dem Teilchenmodell richtig oder falsch?`,
    cats: ["Richtig", "Falsch"],
    why: ["Das ist einer der Grundgedanken des Teilchenmodells oder folgt daraus.", "Das widerspricht dem Teilchenmodell."],
    items: [["die Teilchen sind ständig in Bewegung", 0], ["zwischen den Teilchen ist leerer Raum", 0], ["steigt die Temperatur, dann bewegen sich die Teilchen schneller", 0], ["der Druck eines Gases entsteht durch die Stöße seiner Teilchen gegen die Wände", 0],
      ["in einem Feststoff schwingen die Teilchen auf ihren Plätzen", 0], ["in einem Gas sind die Teilchen weit voneinander entfernt", 0], ["kühlt ein Gas ab, dann bewegen sich seine Teilchen langsamer", 0],
      ["die Teilchen einer Flüssigkeit können aneinander vorbeigleiten", 0], ["ein Gas lässt sich zusammendrücken, weil zwischen seinen Teilchen viel leerer Raum ist", 0],
      ["die Teilchen dehnen sich beim Erwärmen aus", 1, "Die Teilchen werden nicht größer: Sie bewegen sich stärker und rücken etwas auseinander. Deshalb nimmt der Körper mehr Raum ein."],
      ["in Feststoffen stehen die Teilchen völlig still", 1, "In Feststoffen schwingen die Teilchen auf ihren Plätzen."],
      ["zwischen den Teilchen eines Gases ist Luft", 1, "Zwischen den Teilchen ist leerer Raum: Auch die Luft besteht aus Teilchen."],
      ["gefriert Wasser, dann werden seine Teilchen hart", 1, "Die Teilchen sind in allen drei Aggregatzuständen gleich. Es ändert sich nur, wie sie angeordnet sind und wie sie sich bewegen."],
      ["drückt man die Luft in einer Spritze zusammen, dann werden ihre Teilchen kleiner", 1, "Die Teilchen werden nicht kleiner: Sie rücken näher zusammen, weil der leere Raum zwischen ihnen kleiner wird."],
      ["erwärmt man ein Gas, dann werden es mehr Teilchen", 1, "Die Anzahl der Teilchen ändert sich nicht: Sie bewegen sich nur schneller."],
      ["die Teilchen eines Gases bleiben stehen, wenn das Gefäß stillsteht", 1, "Die Teilchen bewegen sich immer, auch wenn das Gefäß stillsteht."]],
    find: ["Welcher dieser Sätze ist nach dem Teilchenmodell richtig?", "Welcher dieser Sätze ist nach dem Teilchenmodell falsch?"],
  },
  elemento: {
    q: x => `Was für ein Element ist ${x}?`,
    cats: ["Metall", "Nichtmetall", "Edelgas"],
    why: ["Metalle stehen links und in der Mitte des Periodensystems. Sie glänzen und leiten Wärme und elektrischen Strom gut.", "Nichtmetalle stehen im Periodensystem rechts oben. Sie glänzen meistens nicht und leiten Wärme und elektrischen Strom meistens schlecht.", "Edelgase stehen in der letzten Spalte des Periodensystems. Sie verbinden sich fast nie mit anderen Elementen."],
    items: [["Natrium (Na)", 0], ["Eisen (Fe)", 0], ["Calcium (Ca)", 0], ["Aluminium (Al)", 0], ["Kupfer (Cu)", 0], ["Sauerstoff (O)", 1], ["Chlor (Cl)", 1], ["Schwefel (S)", 1], ["Kohlenstoff (C)", 1], ["Stickstoff (N)", 1],
      ["Helium (He)", 2], ["Neon (Ne)", 2], ["Argon (Ar)", 2]],
    find: null,
  },
  cambioestado: {
    q: x => `${cap(x)}. Welche Änderung des Aggregatzustands ist das?`,
    cats: ["Schmelzen", "Erstarren", "Verdampfen", "Kondensieren", "Sublimieren", "Resublimieren"],
    why: ["Fest → flüssig.", "Flüssig → fest.", "Flüssig → gasförmig.", "Gasförmig → flüssig.", "Fest → gasförmig.", "Gasförmig → fest."],
    items: [["eine Kugel Eis tropft in der Sonne aus der Waffel", 0], ["das Wachs einer brennenden Kerze tropft", 0], ["Wasser wird im Gefrierfach zu Eis", 1], ["Lava kühlt ab und wird zu Gestein", 1], ["eine Pfütze trocknet", 2], ["Wasser siedet", 2],
      ["der Spiegel im Bad beschlägt", 3], ["auf dem Gras bildet sich Tau", 3], ["Mottenkugeln aus Naphthalin werden immer kleiner und verschwinden", 4], ["ein Stück Trockeneis verschwindet, ohne eine Pfütze zu hinterlassen", 4], ["in einer eiskalten Nacht bildet sich Reif", 5]],
    find: null,
  },
  mezcla: {
    q: x => `${cap(x)}: Was ist das?`,
    cats: ["Element (elementarer Stoff)", "Verbindung", "Homogenes Gemisch", "Heterogenes Gemisch"],
    why: ["Dieser Reinstoff besteht aus Atomen eines einzigen Elements: Man kann ihn nicht in einfachere Stoffe zerlegen.", "Dieser Reinstoff besteht aus mehreren Elementen, die chemisch verbunden sind.", "Dieses Gemisch sieht überall gleich aus (es ist eine Lösung).", "In diesem Gemisch kann man die Bestandteile erkennen."],
    items: [["Gold", 0], ["Sauerstoff", 0], ["Kupfer", 0], ["destilliertes Wasser", 1], ["Kochsalz", 1], ["Kohlenstoffdioxid", 1], ["Zucker", 1],
      ["Luft", 2], ["Meerwasser", 2], ["Bronze", 2], ["Essig", 2], ["Granit", 3], ["Wasser mit Öl", 3], ["ein Salat", 3], ["Sand vom Strand", 3]],
    find: ["Was davon ist ein Element (ein elementarer Stoff)?", "Was davon ist eine Verbindung?", "Was davon ist ein homogenes Gemisch?", "Was davon ist ein heterogenes Gemisch?"],
  },
  separar: {
    q: x => `Mit welchem Verfahren trennst du ${x}?`,
    cats: ["Sieben", "Magnettrennung", "Filtrieren", "Trennen im Scheidetrichter (zwei Flüssigkeiten, die sich nicht mischen)", "Eindampfen oder Auskristallisieren", "Destillation (Flüssigkeiten mit verschiedenen Siedetemperaturen)", "Chromatografie"],
    why: ["So trennt man Feststoffe mit verschiedener Korngröße.", "Der Magnet zieht heraus, was aus Eisen ist.", "So trennt man einen nicht gelösten Feststoff von einer Flüssigkeit.", "So trennt man Flüssigkeiten, die sich nicht mischen. Man nutzt ihre verschiedene Dichte.", "Das Wasser verdampft oder verdunstet, und der gelöste Feststoff bleibt zurück.", "So trennt man Flüssigkeiten, die bei verschiedenen Temperaturen sieden.", "So trennt man die Farbstoffe eines Gemischs."],
    items: [["Sand und Kies", 0], ["Eisenfeilspäne und Schwefelpulver", 1], ["Wasser und Sand", 2, "Das Filterpapier hält den Sand zurück, einen nicht gelösten Feststoff, und lässt das Wasser durch. (Es hilft, das Gemisch vorher stehen zu lassen, aber allein damit trennt man nicht den ganzen Sand ab.)"],
      ["Wasser und Öl", 3], ["Wasser und Benzin", 3], ["das Salz vom Wasser in einer Probe Meerwasser, wenn du nur das Salz behalten willst", 4], ["das Kupfersulfat vom Wasser einer Kupfersulfatlösung, wenn du Kristalle erhalten willst", 4],
      ["Wasser und Alkohol", 5], ["die Farbstoffe einer Tinte", 6], ["die Farbstoffe eines grünen Blatts", 6]],
    find: null,
  },
  cambio: {
    q: x => `${cap(x)}. Ist das ein physikalischer oder ein chemischer Vorgang?`,
    cats: ["Physikalischer Vorgang", "Chemischer Vorgang"],
    why: ["Es entstehen keine neuen Stoffe.", "Es entstehen neue Stoffe."],
    items: [["Eis schmilzt", 0], ["Salz löst sich in Wasser", 0], ["ein Glas zerbricht", 0], ["eine Schiene dehnt sich in der Hitze aus", 0], ["Alkohol verdunstet", 0],
      ["Erdgas verbrennt", 1], ["ein Nagel rostet", 1], ["Brotteig gärt", 1], ["Natron sprudelt in Essig", 1], ["ein Ei wird hart gekocht", 1], ["eine Pflanze betreibt Fotosynthese", 1]],
    find: ["Was ist ein physikalischer Vorgang?", "Was ist ein chemischer Vorgang?"],
  },
  ambiente: {
    q: x => `${cap(x)}: Zu welchem Umweltproblem passt das?`,
    cats: ["Verstärkter Treibhauseffekt", "Saurer Regen", "Zerstörung der Ozonschicht", "Plastikmüll"],
    why: ["CO₂ und andere Gase halten die Wärme der Erde zurück.", "Schwefeloxide und Stickstoffoxide bilden mit dem Regenwasser Säuren.", "Die FCKW zerstören das Ozon der Stratosphäre.", "Es dauert Jahrhunderte, bis Plastik abgebaut ist."],
    items: [["mehr CO₂ in der Luft, weil Brennstoffe verbrannt werden", 0], ["Kohlenstoffdioxid", 0], ["schmelzende Gletscher", 0, "Das ist eine Folge der Erderwärmung, und die kommt vom verstärkten Treibhauseffekt."],
      ["der Anstieg des Meeresspiegels", 0, "Er entsteht, weil Eis an Land schmilzt und sich das wärmere Wasser ausdehnt. Beides kommt vom verstärkten Treibhauseffekt."],
      ["Schwefeloxide aus Schornsteinen", 1], ["zerfressene Marmorstatuen", 1], ["Seen ohne Fische, weil ihr Wasser sauer geworden ist", 1],
      ["FCKW aus alten Spraydosen", 2], ["das Montreal-Protokoll", 2], ["das Loch, das sich jedes Jahr über der Antarktis öffnet", 2],
      ["Einwegflaschen aus Kunststoff", 3], ["Mikroplastik im Meer", 3], ["Meeresschildkröten, die Tüten verschlucken", 3]],
    find: null,
  },
  astro: {
    q: x => `${cap(x)}: Was ist das?`,
    cats: ["Stern", "Planet", "Natürlicher Satellit", "Galaxie", "Lichtjahr"],
    why: ["Ein Stern leuchtet selbst.", "Ein Planet kreist um einen Stern.", "Ein natürlicher Satellit kreist um einen Planeten. Man nennt ihn auch Mond.", "Eine Galaxie besteht aus Milliarden von Sternen.", "Das Lichtjahr ist eine Einheit für Entfernungen."],
    items: [["die Sonne", 0], ["Proxima Centauri", 0], ["der Mars", 1], ["die Erde", 1], ["der Mond", 2], ["Europa, ein Himmelskörper, der um den Jupiter kreist", 2], ["die Milchstraße", 3], ["Andromeda", 3], ["die Strecke, die das Licht in einem Jahr zurücklegt", 4]],
    find: null,
  },
  formaenergia: {
    q: x => `${cap(x)}: Welche Energieform ist hier am wichtigsten?`,
    cats: ["Bewegungsenergie", "Lageenergie oder Spannenergie", "Thermische Energie", "Chemische Energie", "Elektrische Energie", "Strahlungsenergie", "Kernenergie"],
    why: ["Sie steckt in Körpern, die sich bewegen.", "Sie hängt von der Höhe oder von der Verformung ab.", "Sie kommt von der Bewegung der Teilchen.", "Sie ist in den Stoffen gespeichert und wird bei chemischen Reaktionen frei.", "Sie wird von bewegten Ladungen übertragen.", "Licht und andere Strahlung transportieren sie.", "Sie ist im Kern der Atome gespeichert."],
    items: [["ein fahrendes Auto", 0], ["der Wind", 0], ["ein geworfener Stein", 0], ["das Wasser eines Flusses, das ein Mühlrad dreht", 0], ["das Wasser in einem Stausee", 1], ["ein gespannter Bogen", 1], ["ein Ball oben auf einem Regal", 1], ["eine zusammengedrückte Feder", 1],
      ["das heiße Wasser in einer Thermoskanne", 2], ["eine heiße Suppe", 2], ["ein Laib Brot", 3], ["Benzin", 3], ["das Gas in einer Campingkartusche", 3], ["der Strom aus einer Steckdose", 4], ["das Licht der Sonne", 5], ["das Licht einer Lampe", 5], ["das Uran in einem Kernkraftwerk", 6]],
    find: null,
  },
  fuente: {
    q: x => `${x === "die Gezeiten" ? "Sind" : "Ist"} ${x} eine erneuerbare oder eine nicht erneuerbare Energiequelle?`,
    cats: ["Erneuerbar", "Nicht erneuerbar"],
    why: ["Diese Energiequelle geht nach menschlichen Maßstäben nicht zur Neige.", "Von dieser Energiequelle gibt es nur eine begrenzte Menge."],
    items: [["die Sonne", 0], ["der Wind", 0], ["das Wasser der Flüsse", 0], ["Biomasse", 0], ["die Wärme aus dem Inneren der Erde", 0], ["die Gezeiten", 0], ["Kohle", 1], ["Erdöl", 1], ["Erdgas", 1], ["Uran", 1]],
    find: ["Welche Energiequelle ist erneuerbar?", "Welche Energiequelle ist nicht erneuerbar?"],
  },
  transmision: {
    q: x => `${cap(x)}. Wie wird die Wärme hier übertragen?`,
    cats: ["Wärmeleitung", "Wärmeströmung (Konvektion)", "Wärmestrahlung"],
    why: ["Die Wärme wird durch Berührung von Teilchen zu Teilchen weitergegeben.", "Der heiße Teil der Flüssigkeit oder des Gases steigt auf, der kalte sinkt ab.", "Die Wärme breitet sich in Form von Wellen aus, sogar im Vakuum."],
    items: [["der Griff eines Löffels in der heißen Suppe wird heiß", 0], ["du verbrennst dich, weil du das Bügeleisen berührst", 0], ["der Metallgriff einer Pfanne wird heiß", 0], ["du wärmst dir die Hände an einer heißen Tasse", 0], ["eine Fliese fühlt sich unter deinen nackten Füßen kalt an", 0],
      ["ein Heizkörper erwärmt die Luft im ganzen Zimmer", 1], ["das Wasser in einem Topf bewegt sich, wenn es erwärmt wird", 1], ["am Meer weht tagsüber ein Wind vom Wasser zum Land", 1], ["heißer Rauch steigt durch den Schornstein auf", 1], ["im Umluftbackofen bräunt die heiße Luft den Kuchen", 1, "Die heiße Luft strömt durch den Ofen und nimmt die Wärme mit. Hier hilft ein Ventilator nach."],
      ["du spürst die Wärme der Sonne im Gesicht", 2], ["du wärmst dich vor einem Lagerfeuer", 2], ["die Wärme der Sonne kommt durch das Vakuum bis zur Erde", 2], ["eine Infrarotlampe wärmt, ohne dich zu berühren", 2]],
    find: ["In welchem dieser Fälle wird die Wärme durch Wärmeleitung übertragen?", "In welchem dieser Fälle wird die Wärme durch Wärmeströmung (Konvektion) übertragen?", "In welchem dieser Fälle wird die Wärme durch Wärmestrahlung übertragen?"],
  },
  electrizacion: {
    // die Frage nennt den Körper, der aufgeladen wird (nicht den, der schon geladen war): So gibt es nur eine Antwort
    q: x => `Wie wurde dieser Körper aufgeladen: ${x}?`,
    cats: ["Durch Reibung", "Durch Berührung", "Durch Influenz"],
    why: ["Beim Reiben gehen Elektronen von einem Körper auf den anderen über.", "Ein geladener Körper gibt bei der Berührung einen Teil seiner Ladung ab.", "Ein geladener Körper verschiebt die Ladungen eines anderen, ohne ihn zu berühren."],
    items: [["ein Luftballon, den man an den Haaren gerieben hat", 0], ["ein Kugelschreiber aus Kunststoff, den man an einem Pullover gerieben hat", 0],
      ["ein Elektroskop, dessen Kugel man mit einem geladenen Stab berührt hat (seine Blättchen spreizen sich)", 1], ["eine ungeladene Metallkugel, die eine geladene Kugel berührt hat", 1],
      ["ein Papierschnipsel, der zu einem geladenen Kamm springt, obwohl der Kamm ihn nicht berührt hat", 2, "Der geladene Kamm verschiebt die Ladungen im Schnipsel, ohne ihn zu berühren: Die Seite direkt am Kamm ist dann entgegengesetzt geladen und wird angezogen. (Der Kamm selbst wurde vorher durch Reibung aufgeladen.)"],
      ["ein Elektroskop, an dessen Kugel man einen geladenen Stab hält, ohne sie zu berühren (seine Blättchen spreizen sich)", 2]],
    find: null,
  },
  cargas: {
    q: x => `${cap(x)}: Ziehen sie sich an, oder stoßen sie sich ab?`,
    cats: ["Sie ziehen sich an", "Sie stoßen sich ab"],
    why: ["Ungleichnamige Ladungen ziehen sich an.", "Gleichnamige Ladungen stoßen sich ab."],
    items: [["ein Proton und ein Elektron", 0], ["ein positiv und ein negativ geladener Körper", 0], ["ein geriebener Luftballon (negativ) und die Haare, an denen er gerieben wurde (positiv)", 0], ["der Kern eines Atoms und eines seiner Elektronen", 0, "Im Kern sind Protonen (positiv), und das Elektron ist negativ geladen: Sie ziehen sich an."],
      ["ein positiv geladener Glasstab und ein Elektron", 0], ["zwei Elektronen", 1], ["zwei Protonen", 1], ["zwei Luftballons, die mit Wolle gerieben wurden", 1, "Beide nehmen Elektronen auf: Sie sind beide negativ geladen, also gleichnamig."],
      ["zwei Glasstäbe, die mit Seide gerieben wurden (beide positiv)", 1], ["ein negativ geladener Kunststoffstab und ein Elektron", 1], ["die Kerne von zwei Atomen", 1, "In den Kernen sind Protonen: Beide sind positiv geladen."]],
    find: ["Welche beiden ziehen sich an?", "Welche beiden stoßen sich ab?"],
  },
  electroimanes: {
    q: x => `${cap(x)}: Was steckt dahinter?`,
    cats: ["Elektromagnet", "Elektromotor", "Generator", "Kompass"],
    why: ["Strom in einer Spule erzeugt einen Magneten, den man ein- und ausschalten kann.", "Er wandelt elektrische Energie in Bewegung um.", "Er wandelt Bewegung in elektrische Energie um.", "Das ist ein kleiner Magnet, der sich am Magnetfeld der Erde ausrichtet."],
    items: [["ein Kran, der Schrott anhebt", 0], ["eine elektrische Klingel", 0], ["der elektrische Türöffner an der Haustür", 0], ["ein Ventilator", 1], ["ein Elektroauto beim Beschleunigen", 1], ["ein Mixer", 1], ["eine Bohrmaschine", 1], ["eine Waschmaschine beim Schleudern", 1],
      ["der Dynamo am Fahrrad", 2], ["eine Windkraftanlage", 2], ["die Stromerzeugung in einem Kraftwerk", 2], ["eine Taschenlampe, die man mit einer Kurbel auflädt", 2], ["eine Nadel, die nach Norden zeigt", 3]],
    find: null,
  },
});
// ── Einfache Maschinen ──
S.palancas = {
  q: x => `Was für ein Hebel ist ${x}?`,
  cats: ["Zweiseitiger Hebel", "Einseitiger Hebel, Last in der Mitte", "Einseitiger Hebel, Kraft in der Mitte"],
  why: ["Der <b>Drehpunkt</b> liegt in der Mitte, zwischen deiner Kraft und der Last.", "Die <b>Last</b> liegt in der Mitte, zwischen dem Drehpunkt und deiner Kraft: Dieser Hebel spart immer Kraft.", "<b>Deine Kraft</b> liegt in der Mitte, zwischen dem Drehpunkt und der Last: Dieser Hebel spart keine Kraft, ist aber genau."],
  items: [["eine Schere", 0, "Die Schraube der Schere (der Drehpunkt) liegt zwischen der Hand (deiner Kraft) und dem, was du schneidest (der Last)."], ["eine Kombizange", 0], ["eine Wippe", 0, "Der Drehpunkt liegt in der Mitte, zwischen den beiden Kindern."],
    ["eine Stange, mit der du einen Stein anhebst und die zwischen Stein und Hand aufliegt", 0], ["eine Schubkarre", 1, "Das Rad ist der Drehpunkt, die Last liegt in der Mitte, und die Griffe sind am anderen Ende."],
    ["ein Nussknacker", 1, "Das Gelenk ist der Drehpunkt, die Nuss liegt in der Mitte, und die Hand drückt am Ende."], ["ein Flaschenöffner", 1], ["eine Küchenzange", 2],
    ["eine Angel", 2, "Die untere Hand ist der Drehpunkt, die andere Hand (deine Kraft) zieht in der Mitte, und der Fisch hängt an der Spitze."],
    ["dein Unterarm", 2, "Der Ellenbogen ist der Drehpunkt, der Bizeps zieht zwischen Ellenbogen und Hand, und die Hand hält die Last."]],
  find: ["Was davon ist ein zweiseitiger Hebel (Drehpunkt in der Mitte)?", "Was davon ist ein einseitiger Hebel mit der Last in der Mitte?", "Was davon ist ein einseitiger Hebel mit der Kraft in der Mitte?"],
};
S.MQ = {
  bal_q: (P1, b1, P2) => `Auf einer Wippe sitzt ein Mädchen mit einer Gewichtskraft von ${P1} N, und zwar ${b1} m vom Drehpunkt entfernt. Auf die andere Seite setzt sich ein Erwachsener mit einer Gewichtskraft von ${P2} N. Wie weit vom Drehpunkt entfernt (in Metern) muss er sitzen, damit die Wippe im Gleichgewicht ist?`,
  bal_s: (P1, b1, P2, m, r, ex) => `Hebelgesetz: ${P1} · ${b1} = ${P2} · ℓ₂, also ${m} = ${P2} · ℓ₂. Wir teilen beide Seiten durch ${P2}: ℓ₂ = ${m} / ${P2} ${ex ? "=" : "≈"} <b>${r} m</b>. Wer die größere Gewichtskraft hat, sitzt näher am Drehpunkt.`,
  carr_q: (Rr, bR, bP) => `In einer Schubkarre liegt eine Last mit einer Gewichtskraft von ${Rr} N, und zwar ${bR} m vom Rad entfernt. Du hältst die Griffe ${bP} m vom Rad entfernt. Welche Kraft brauchst du, um die Karre anzuheben (in Newton)?`,
  carr_s: (Rr, bR, bP, m, r, ex) => `Es ist ein einseitiger Hebel mit der Last in der Mitte. Der Drehpunkt ist das Rad: ℓ₂ = ${bR} m und ℓ₁ = ${bP} m. Hebelgesetz: F₁ · ${bP} = ${Rr} · ${bR} = ${m}. ${bP == 1 ? `Weil F₁ · 1 = F₁ ist, gilt: F₁ = <b>${r} N</b>.` : `Wir teilen beide Seiten durch ${bP}: F₁ = ${m} / ${bP} ${ex ? "=" : "≈"} <b>${r} N</b>.`}`,
  barra_q: (L, Rr, d) => `Du willst einen Stein mit einer Gewichtskraft von ${Rr} N mit einer ${L} m langen Stange als zweiseitigem Hebel anheben. Der Drehpunkt ist ${d} m vom Stein entfernt. Welche Kraft brauchst du am anderen Ende (in Newton)?`,
  barra_s: (L, d, bP, Rr, r, m, ex) => `Die Hebelarme misst man vom Drehpunkt aus: ℓ₂ = ${d} m und ℓ₁ = ${L} − ${d} = ${bP} m. Hebelgesetz: F₁ · ${bP} = ${Rr} · ${d} = ${m}. Wir teilen beide Seiten durch ${bP}: F₁ = ${m} / ${bP} ${ex ? "=" : "≈"} <b>${r} N</b>.`,
  polea_q: (Rr, movil) => `Ein Eimer mit einer Gewichtskraft von ${Rr} N wird mit einer ${movil ? "losen" : "festen"} Rolle hochgezogen. Welche Kraft brauchst du (in Newton)? (Die Gewichtskraft der Rolle kannst du vernachlässigen.)`,
  polea_s: (Rr, movil) => movil ? `Die lose Rolle bewegt sich mit der Last nach oben. Die Last hängt an zwei Seilstücken, und jedes trägt die Hälfte: F₁ = ${Rr} / 2 = <b>${Rr / 2} N</b>.` : `Die feste Rolle spart keine Kraft: F₁ = F₂ = <b>${Rr} N</b>. Sie ändert nur die Richtung (es ist bequemer, nach unten zu ziehen).`,
  cuerda_q: (Rr, movil, h) => `Du ziehst einen Eimer mit einer Gewichtskraft von ${Rr} N mit einer ${movil ? "losen" : "festen"} Rolle ${h} m hoch. Wie viele Meter Seil musst du einholen?`,
  cuerda_s: (movil, h) => movil ? `Mit der losen Rolle brauchst du nur die halbe Kraft, musst aber doppelt so viel Seil einholen: 2 · ${h} = <b>${2 * h} m</b>. Was man an Kraft spart, muss man an Weg zusetzen.` : `Bei der festen Rolle holst du so viel Seil ein, wie der Eimer nach oben kommt: <b>${h} m</b>.`,
  // Akkusativ: «Du willst … bringen»
  cargas: ["ein Fass", "eine Kiste Werkzeug", "einen Schrank", "eine Kiste Fliesen"],
  plano_q: (w, Rr, h, L) => `Du willst ${w} mit einer Gewichtskraft von ${Rr} N über eine ${L} m lange Rampe auf eine Höhe von ${h} m bringen. Welche Kraft brauchst du ohne Reibung (in Newton)?`,
  plano_s: (Rr, h, L, r, ex) => `F = ${FG} · h / ℓ = ${Rr} · ${h} / ${L} ${ex ? "=" : "≈"} <b>${r} N</b>. Du brauchst weniger Kraft, aber der Weg ist länger.`,
  rampa_q: (Rr, h, F) => `Du willst eine Last mit einer Gewichtskraft von ${Rr} N über eine Rampe auf eine Höhe von ${h} m bringen, kannst aber nur mit ${F} N schieben. Wie lang (in Metern) muss die Rampe ohne Reibung sein?`,
  rampa_s: (Rr, h, F, L, m) => `Wir setzen in F = ${FG} · h / ℓ ein: ${F} = ${Rr} · ${h} / ℓ, also ${F} = ${m} / ℓ. Durch welche Zahl muss man ${m} teilen, damit ${F} herauskommt? ℓ = ${m} / ${F} = <b>${L} m</b>. Je länger die Rampe ist, desto weniger Kraft brauchst du.`,
  // [Frage, Antworten (die richtige zuerst), Erklärung]
  conceptos: [
    ["Wozu dient eine feste Rolle?", ["Sie ändert die Richtung der Kraft", "Man braucht nur die halbe Kraft", "Sie erzeugt Energie"], "Mit einer festen Rolle brauchst du die <b>gleiche Kraft</b>, aber in eine bequemere Richtung: Du ziehst zum Beispiel nach unten."],
    ["Mit einem Hebel hebst du eine Last mit weniger Kraft an. Was gilt dann?", ["Du musst die Hand über einen längeren Weg bewegen", "Du sparst Arbeit und Energie", "Die Gewichtskraft der Last wird kleiner"], "Was man an Kraft spart, muss man an <b>Weg</b> zusetzen: Maschinen erzeugen keine Energie."],
    ["Warum führen Bergstraßen in Serpentinen nach oben?", ["Weil man auf einer längeren und flacheren Rampe weniger Kraft braucht", "Weil der Weg so kürzer ist", "Weil es so keine Reibung gibt"], `Eine Bergstraße ist eine schiefe Ebene: Je länger sie ist, desto <b>weniger Kraft</b> braucht man (F = ${FG} · h / ℓ), auch wenn der Weg länger wird.`],
    ["Von wo aus misst man bei einem Hebel die Hebelarme?", ["Vom Drehpunkt aus", "Vom Ende der Stange aus", "Von der Mitte der Stange aus"], "Jeder Hebelarm ist der Abstand der Kraft vom <b>Drehpunkt</b>."],
    ["Welche einfache Maschine ist eine Schraube in Wirklichkeit?", ["Eine aufgewickelte schiefe Ebene", "Ein Hebel", "Eine Rolle"], "Das Gewinde einer Schraube ist eine <b>aufgewickelte Rampe</b>: eine Variante der schiefen Ebene, so wie der Keil."],
    ["Was passiert, wenn du bei einem Hebel den Kraftarm verlängerst?", ["Man braucht weniger Kraft", "Man braucht mehr Kraft", "Es ändert sich nichts"], "Aus F₁ · ℓ₁ = F₂ · ℓ₂ folgt: Je größer ℓ₁ ist, desto <b>weniger Kraft</b> brauchst du. Deshalb lässt sich eine Tür leichter öffnen, wenn du weit weg von den Scharnieren drückst."],
  ],
};
// ── Letzter Schliff der ganzen Aufgabe (gen/fq8.js ruft S.fq8.post nach dem Runden auf) ──
// Kein DE.wrap(S): fin sucht die Zahlen in der Lösung, und dort dürfen vorher weder U+00A0 noch Ziffernlücken stehen.
// DE.tidy: 12 500 und U+00A0 vor cm, kg, N, J, V, Ω, °C, %…; UNIT: was dort fehlt (cal, kcal, AE, Millionen).
const UNIT = /(\d(?:<\/b>)?) (?=(?:k?cal|AE|Millionen)(?![\p{L}\d]))/gu;
const fx = s => DE.tidy(s).replace(UNIT, "$1\u00a0");
// «50 mL» statt 50 cm³, «Mio. km», «Astronomische Einheiten», «20 g Kochsalz», «6 Kohlenstoffatome», «12 Bueroklammern»
const alias = it => {
  if (it.opts || it.fields) return [];
  const u = [], b = (/<b>[^<]*?\d ?([^<\d]*)<\/b>/.exec(it.sol) || [])[1] || "";
  if (b === "cm³") u.push("mL", "ml", "Milliliter");
  if (b === "mL") u.push("cm³", "ccm", "Kubikzentimeter");
  if (b === "Millionen km") u.push("Mio km", "Mio Kilometer");
  if (b === "AE") u.push("Astronomische Einheiten", "astronomische Einheiten", "Astronomische Einheit");
  if (b === "Büroklammern") u.push("Bueroklammern", "Klammern");
  const st = /Wie viele? (Gramm|Milliliter) (gelöster Stoff|[A-ZÄÖÜ]\p{L}+)/u.exec(it.q);
  if (st) for (const x of st[1] === "Gramm" ? ["g", "Gramm"] : ["mL", "ml", "Milliliter"]) u.push(x + " " + st[2]);
  const at = /Wie viele (\p{L}+atom)e /u.exec(it.q);
  if (at) u.push(at[1], at[1] + "e");
  return u;
};
S.post = it => {
  // Gezeigte Antwort wie in der Lösung: Kosten mit Endnull (7,20 €, nicht 7,2) und Ladung mit Vorzeichen (+3, nicht 3)
  if (it.kind === "num" && !it.ansHtml && /zwei Nachkommastellen/.test(it.q)) { const m = /<b>([^<]*€)<\/b>/.exec(it.sol); if (m) it.ansHtml = m[1]; }
  if (!it.ansHtml && !it.opts && /mit Vorzeichen an/.test(it.q)) { const m = /<b>([+−]\d+)<\/b>/.exec(it.sol); if (m) it.ansHtml = m[1]; }
  // Einheiten, die man nach dieser Frage auch schreiben würde (nur zusätzlich zu denen, die die Engine schon erkennt)
  const more = alias(it);
  if (more.length) it.unit = [].concat(it.unit || [], more);
  for (const k of ["q", "sol", "hint", "ansHtml"]) if (typeof it[k] === "string") it[k] = fx(it[k]);
  if (Array.isArray(it.opts)) it.opts = it.opts.map(fx);
  (it.fields || []).forEach(f => { for (const k of ["label", "ansHtml"]) if (typeof f[k] === "string") f[k] = fx(f[k]); });
  return it;
};
})();
