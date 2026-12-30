/* WikiAula — Texte und Banken von gen/fq10.js (Physik und Chemie, Klasse 10), auf Deutsch.
   Formelzeichen wie in den Lektionen: Δr, φ, ω, T, a_Z, F_Z; F_res, F_G, F_N, F_S, F_R, F_H; F = D · s; p = F / A, p_Luft, p_ges;
   F_A = ρ_Fl · g · V_ein; W, P, η; E_kin, E_pot, E_Spann = ½ D s², W_R; Q = m · q (q_S, q_V), Q_h; c = λ · f; n, M, N_A, c (mol/L), pV = nRT;
   E_A, c(A), pH = −lg c(H⁺). Salze …at / …it, Ethansäuremethylester. Leerzeichen vor Einheiten und Ziffernlücken: S.post am Dateiende. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.fq10 = G.fq10 || {};
const DE = window.WA.I18N.de.gram;
const { qty, plural, times, cap } = DE;
const par = s => String(s).startsWith("−") ? `(${s})` : s;   // (−3)² und nicht −3²
const eqS = s => s === "0,5" ? "=" : "≈";                     // sin 30° = 0,5, aber sin 37° ≈ 0,6
const fach = k => k === 2 ? "doppelt" : times(k);             // doppelt, dreimal, viermal (so groß)
const ige = s => /ige Säure$/.test(s);                        // Schweflige Säure → -it, Schwefelsäure → -at
const gl = s => String(s).includes("\u2063") ? "≈" : "=";       // U+2063: Marke von gen/fq10.js für gerundete Werte (15 · 1,33 ≈ 20)
const dat = s => s.replace(/ige Säure$/, "iger Säure");          // aus Schwefliger Säure, aus Schwefelsäure
const ziff = s => s.replace(/\D/g, "").replace(/^0+/, "");         // 24,088 → 2,41 ist gerundet, 30,11 → 3,011 nicht
const [FG, FN, FS, FR, FH, FZ, FA, FRES] = ["G", "N", "S", "R", "H", "Z", "A", "res"].map(x => `F<sub>${x}</sub>`);
const [EKIN, EPOT, ESP] = ["kin", "pot", "Spann"].map(x => `E<sub>${x}</sub>`);
const NA = "N<sub>A</sub>", EA = "E<sub>A</sub>", QS = "q<sub>S</sub>", QV = "q<sub>V</sub>";
const C = n => qty(n, "Kohlenstoffatom|n|Kohlenstoffatome"), EL = n => qty(n, "Elektron");
Object.assign(S, {
  // ── Vektoren und Kräfte ──
  ve_q: (x, y) => `Ein Vektor hat die Komponenten (${x}; ${y}). Berechne seinen Betrag.`,
  ve_s: (x, y, r) => `|v| = √(${par(x)}² + ${par(y)}²) = <b>${r}</b>`,
  ve_q2: (v, a, c, s) => `Ein Vektor mit dem Betrag ${v} bildet mit der x-Achse einen Winkel von ${a}°. Berechne seine Komponenten (cos ${a}° ${eqS(c)} ${c}; sin ${a}° ${eqS(s)} ${s}).`,
  ve_f: ["x-Komponente", "y-Komponente"],
  ve_s2: (v, a, c, s, x, y) => `v<sub>x</sub> = ${v} · cos ${a}° = ${v} · ${c} = <b>${x}</b>; v<sub>y</sub> = ${v} · sin ${a}° = ${v} · ${s} = <b>${y}</b>`,
  ve_q3: (a, b) => `Addiere die Vektoren a = (${a.join("; ")}) und b = (${b.join("; ")}).`,
  ve_s3: (a, b, x, y) => `Man addiert Komponente für Komponente: a + b = (${a[0]} + ${par(b[0])}; ${a[1]} + ${par(b[1])}) = (<b>${x}</b>; <b>${y}</b>).`,
  ve_f3: ["x-Komponente", "y-Komponente"],
  ve_ctx: [["Ein Schiff fährt", "km"], ["Eine Wanderin geht", "km"], ["Eine Drohne fliegt", "m"], ["Eine Ameise krabbelt", "cm"]],
  ve_q4: (c, u, p, sx, q, sy, xf) => { const h = `${p} ${u} nach ${sx > 0 ? "Osten" : "Westen"}`, v = `${q} ${u} nach ${sy > 0 ? "Norden" : "Süden"}`;
    return `${c} ${xf ? h : v} und dann ${xf ? v : h}. Osten ist die positive x-Richtung, Norden die positive y-Richtung. Schreibe die Verschiebung als Vektor (x; y) und berechne ihren Betrag (in ${u}).`; },
  ve_f4: ["x-Komponente", "y-Komponente", "Betrag"],
  ve_s4: (x, y, r, u, sx, sy) => `Nach ${sx > 0 ? "Osten" : "Westen"}: x = ${x}; nach ${sy > 0 ? "Norden" : "Süden"}: y = ${y} (${sx < 0 && sy < 0 ? "Westen und Süden bekommen ein Minuszeichen" : sx < 0 ? "Westen bekommt ein Minuszeichen" : sy < 0 ? "Süden bekommt ein Minuszeichen" : "beide Richtungen sind positiv"}). Δr = (<b>${x}</b>; <b>${y}</b>)\u00a0${u}; |Δr| = √(${par(x)}² + ${par(y)}²) = √${r * r} = <b>${r} ${u}</b>`,
  ve_q5: (x, y) => `Welchen Winkel (in Grad) bildet der Vektor (${x}; ${y}) mit der x-Achse? (Nutze auf dem Taschenrechner SHIFT tan, also tan⁻¹, im Modus DEG.)`,
  ve_s5: (x, y, t, a, ex) => `tan α = v<sub>y</sub> / v<sub>x</sub> = ${y} / ${x} ${ex ? "=" : "≈"} ${t}; auf dem Taschenrechner ergibt SHIFT tan ${t} den Winkel: α = <b>${a}°</b>`,
  re_q: [(a, b) => `Zwei Kräfte von ${a} N und ${b} N wirken in die gleiche Richtung. Wie groß ist die resultierende Kraft (in N)?`,
    (a, b) => `Zwei Kräfte von ${a} N und ${b} N wirken in entgegengesetzte Richtungen. Wie groß ist die resultierende Kraft (in N)?`,
    (a, b) => `Zwei Kräfte von ${a} N und ${b} N wirken senkrecht zueinander. Wie groß ist die resultierende Kraft (in N)?`,
    (a, b) => `Auf einen Körper wirken zwei Kräfte: ${a} N waagerecht und ${b} N in einem Winkel von 60° zur ersten Kraft. Wie groß ist die resultierende Kraft (in N)? (cos 60° = 0,5; sin 60° ≈ 0,866)`,
    (k, cm) => `Eine Feder mit der Federkonstante D = ${k} N/m wird um ${cm} cm gedehnt. Welche Kraft übt sie aus (in N)?`,
    (k, F) => `An einer Feder mit der Federkonstante D = ${k} N/m hängt ein Körper mit einer Gewichtskraft von ${F} N. Um wie viel Zentimeter wird die Feder gedehnt?`,
    (F, cm) => `Eine Feder wird um ${cm} cm länger, wenn man einen Körper mit einer Gewichtskraft von ${F} N daran hängt. Wie groß ist ihre Federkonstante (in N/m)?`,
    (P, al, s) => `Ein Bild mit einer Gewichtskraft von ${P} N hängt symmetrisch an zwei Schnüren, die mit der Waagerechten einen Winkel von ${al}° bilden (sin ${al}° ${eqS(s)} ${s}). Wie groß ist die Kraft in jeder Schnur (in N)?`],
  re_s: [(a, b, r) => `${FRES} = ${a} + ${b} = <b>${r} N</b>`, (a, b, r) => `${FRES} = |${a} − ${b}| = <b>${r} N</b>${r ? ", in Richtung der größeren Kraft" : ": Die Kräfte heben sich auf"}.`, (a, b, r) => `Nach dem Satz des Pythagoras: ${FRES} = √(${a}² + ${b}²) = <b>${r} N</b>`,
    (a, b, rx, ry, r) => `Mit Komponenten: F<sub>res,x</sub> = ${a} + ${b} · cos 60° = ${a} + ${b} · 0,5 = ${rx} N; F<sub>res,y</sub> = 0 + ${b} · sin 60° = ${b} · 0,866 = ${ry} N; ${FRES} = √(${rx}² + ${ry}²) = <b>${r} N</b>`,
    (k, cm, m, F) => `Die Dehnung in Metern: s = ${cm} cm = ${m} m. F = D · s = ${k} · ${m} = <b>${F} N</b>`,
    (k, F, m, cm) => `F = D · s: ${F} = ${k} · s, also s = ${F} / ${k} = ${m} m = <b>${cm} cm</b>`,
    (F, cm, m, k) => `s = ${cm} cm = ${m} m. D = F / s = ${F} / ${m} = <b>${k} N/m</b>`,
    (P, al, s, s2, t) => `Die waagerechten Komponenten, ${FS} · cos ${al}°, sind gleich groß und entgegengesetzt: Sie heben sich auf. Die senkrechten, ${FS} · sin ${al}° (der Winkel ist von der Waagerechten aus gemessen), tragen zusammen das Bild: 2 · ${FS} · sin ${al}° = ${P}, das heißt ${s2 === "1" ? `2 · ${FS} · 0,5 = ${P}, also ${FS} = <b>${t} N</b>` : `${s2} · ${FS} = ${P}, also ${FS} = ${P} / ${s2} = <b>${t} N</b>`}${+al < 30 ? " (fast waagerechte Schnüre: Die Kraft in ihnen ist viel größer als die Gewichtskraft)" : ""}`],

  // ── Bewegungen ──
  en_q: [(d, v1, v2) => `Zwei Autos fahren gleichzeitig in zwei Städten los, die ${d} km voneinander entfernt sind, und zwar aufeinander zu: das erste mit ${v1} km/h, das zweite mit ${v2} km/h. Nach wie vielen Stunden begegnen sie sich, und wie viele Kilometer sind sie dann von der Stadt des ersten Autos entfernt?`,
    (h, v1, v2) => `Eine Radfahrerin fährt mit ${v1} km/h los. ${h} h später startet am selben Punkt ein Motorrad und folgt ihr auf derselben Straße mit ${v2} km/h. Wie viele Stunden braucht das Motorrad von seinem Start an, um sie einzuholen, und wie viele Kilometer vom Startpunkt entfernt holt es sie ein?`],
  en_f: ["Zeit (in h)", "Ort (in km)"],
  en_s: [(d, v1, v2, s, r, x) => `Ursprung in der ersten Stadt: x₁ = ${v1} · t; x₂ = ${d} − ${v2} · t. Gleichsetzen: ${v1} · t = ${d} − ${v2} · t. Wir addieren auf beiden Seiten ${v2} · t: ${s} · t = ${d}, also t = ${d} / ${s} = <b>${r} h</b>. Ort: x = ${v1} · ${r} = <b>${x} km</b> von der ersten Stadt entfernt.`,
    (h, v1, v2, p, dv, tc, r, x) => `Die Uhr läuft ab dem Start der Radfahrerin: x<sub>R</sub> = ${v1} · t. Das Motorrad ist erst t − ${h} Stunden unterwegs: x<sub>M</sub> = ${v2} · (t − ${h}). Gleichsetzen: ${v1} · t = ${v2} · t − ${p}. Wir subtrahieren auf beiden Seiten ${v2} · t: ${dv} · t = −${p}, also t = ${tc} h. Das Motorrad ist dann ${tc} − ${h} = <b>${r} h</b> unterwegs. Ort: x = ${v1} · ${tc} ${gl(tc)} <b>${x} km</b>.`],
  dz_q: [(a, d1, b, d2, t) => `Du gehst ${a} m nach ${d1} und dann ${b} m nach ${d2}; insgesamt brauchst du ${t} s. Wie groß ist dein Durchschnittstempo, und wie groß ist der Betrag deiner Durchschnittsgeschwindigkeit (in m/s)?`,
    (D, t) => `Du gehst zum Bäcker, der ${D} m von zu Hause entfernt ist, und auf demselben Weg wieder zurück; insgesamt brauchst du ${t} s. Wie groß ist dein Durchschnittstempo, und wie groß ist der Betrag deiner Durchschnittsgeschwindigkeit (in m/s)?`,
    (x0, v, t) => `Ein Körper bewegt sich gleichförmig mit der Geschwindigkeit ${v} m/s. Am Anfang ist er am Ort x₀ = ${x0} m. An welchem Ort (in m) ist er ${t} s später?`,
    (x1, x2, t1, t2) => `In einem Zeit-Ort-Diagramm bewegt sich ein Körper gleichförmig: Bei t = ${t1} s ist er am Ort x = ${x1} m, bei t = ${t2} s am Ort x = ${x2} m. Wie groß ist seine Geschwindigkeit (in m/s, mit Vorzeichen)?`],
  dz_f: ["Durchschnittstempo (in m/s)", "Durchschnittsgeschwindigkeit, Betrag (in m/s)"],
  dz_s: [(a, b, s, t, rs, c, rv) => `Zurückgelegter Weg: s = ${a} + ${b} = ${s} m; Durchschnittstempo: ${s} / ${t} = <b>${rs} m/s</b>. Die beiden Teilstrecken sind senkrecht zueinander. Der Betrag der Verschiebung ist also nach dem Satz des Pythagoras |Δr| = √(${a}² + ${b}²) = ${c} m. Betrag der Durchschnittsgeschwindigkeit: ${c} / ${t} = <b>${rv} m/s</b>.`,
    (D, s, t, rs) => `Zurückgelegter Weg: s = 2 · ${D} = ${s} m; Durchschnittstempo: ${s} / ${t} = <b>${rs} m/s</b>. Du bist am Ende wieder dort, wo du losgegangen bist: Die Verschiebung ist null und damit auch die Durchschnittsgeschwindigkeit, <b>0 m/s</b>.`,
    (x0, v, t, vt, x) => `x = x₀ + v · t = ${x0} + ${par(v)} · ${t} = ${x0} + ${par(vt)} = <b>${x} m</b>`,
    (x1, x2, t1, t2, dx, dt, v) => `Die Steigung der Geraden ist die Geschwindigkeit: v = (${x2} − ${x1}) / (${t2} − ${t1}) = ${dx} / ${dt} = <b>${v} m/s</b>${v.startsWith("−") ? " (die Gerade fällt: Der Körper bewegt sich in die negative Richtung)" : ""}.`],
  vt_q: [v => `Ein Ball wird mit ${v} m/s senkrecht nach oben geworfen. Wie hoch steigt er (in m)? (g = 9,8 m/s²)`,
    v => `Ein Ball wird mit ${v} m/s senkrecht nach oben geworfen. Wie lange braucht er bis zum höchsten Punkt (in s)? (g = 9,8 m/s²)`,
    h => `Man lässt einen Stein aus ${h} m Höhe fallen. Wie lange braucht er bis zum Boden (in s)? (g = 9,8 m/s²)`,
    h => `Mit welcher Geschwindigkeit (in m/s) muss man einen Gegenstand nach oben werfen, damit er ${h} m hoch steigt? (g = 9,8 m/s²)`],
  vt_s: [(v, t, r, ex) => `Achse nach oben. Am höchsten Punkt ist v = 0: 0 = ${v} − 9,8 · t, also t = ${v} / 9,8 ${ex ? "=" : "≈"} ${t} s. Höhe: y = v₀ · t − 4,9 · t² = ${v} · ${t} − 4,9 · ${t}² ${ex ? "=" : "≈"} <b>${r} m</b>`,
    (v, r) => `Achse nach oben. Am höchsten Punkt ist v = 0: 0 = ${v} − 9,8 · t. Wir addieren auf beiden Seiten 9,8 · t: 9,8 · t = ${v}, also t = ${v} / 9,8 = <b>${r} s</b>`,
    (h, t2, r) => `Achse nach oben, Ursprung am Boden: y₀ = ${h} m, v₀ = 0. Der Stein kommt am Boden an, wenn y = 0 ist: 0 = ${h} − 4,9 · t², also 4,9 · t² = ${h}, t² = ${h} / 4,9 = ${t2} und t = √${t2} = <b>${r} s</b>`,
    (h, v2, r) => `Ganz oben ist v = 0; mit a = −9,8 m/s² und Δy = ${h} m gilt v² − v₀² = 2 · a · Δy: 0 − v₀² = 2 · (−9,8) · ${h}, das heißt v₀² = 19,6 · ${h} = ${v2}, also v₀ = √${v2} = <b>${r} m/s</b>`],
  mc_q: [T => `Ein Karussell braucht für eine Umdrehung ${T} s. Wie groß ist seine Winkelgeschwindigkeit (in rad/s)?`,
    (w, R) => `Ein Rad mit ${R} m Radius dreht sich mit ${w} rad/s. Wie groß ist die Bahngeschwindigkeit (in m/s) eines Punktes am Rand?`,
    rpm => `Eine Scheibe dreht sich mit ${rpm} U/min. Wie groß ist ihre Winkelgeschwindigkeit (in rad/s)?`,
    (v, R) => `Ein Auto fährt mit ${v} m/s durch eine Kurve mit ${R} m Radius. Wie groß ist seine Zentripetalbeschleunigung (in m/s²)?`,
    f => `Ein Ventilator dreht sich mit einer Frequenz von ${f} Hz. Wie groß ist seine Periodendauer (in s)?`],
  mc_s: [(T, r) => `ω = 2π / T = 2π / ${T} = <b>${r} rad/s</b>`, (w, R, r) => `v = ω · r = ${w} · ${R} = <b>${r} m/s</b>`,
    (rpm, f, r) => `Zuerst die Frequenz in Hertz: f = ${rpm} / 60 = ${f} Hz. Dann ω = 2π · f = 2π · ${f} = <b>${r} rad/s</b>`, (v, R, r) => `a<sub>Z</sub> = v² / r = ${v}² / ${R} = <b>${r} m/s²</b>`, (f, r) => `T = 1 / f = 1 / ${f} = <b>${r} s</b>`],

  // ── Dynamik ──
  nw_q: [(m, f1, f2) => `An einem ${m} kg schweren Schlitten auf dem Eis (ohne Reibung) ziehen zwei Seile: ${f1} N nach Osten und ${f2} N nach Norden. Wie groß sind die resultierende Kraft und die Beschleunigung?`,
    (v, t, m) => `Ein Auto prallt mit ${v} km/h gegen ein Hindernis und steht nach ${t} s. Welche mittlere Kraft (in N) muss der Gurt auf eine ${m} kg schwere Person ausüben, um sie zusammen mit dem Auto abzubremsen?`,
    (nm, m, E) => `${nm} mit einer Masse von ${m} kg startet senkrecht mit einer Schubkraft von ${E} N. Wie groß ist die Beschleunigung (in m/s²)? (g = 9,8 m/s²)`,
    (ma, mb, F) => `Eine ${ma} kg schwere Schlittschuhläuferin schiebt ihren ${mb} kg schweren Partner mit ${F} N an. Welche Beschleunigung erhalten die beiden?`,
    (P, as, g) => `Auf einen Erkundungsroboter wirkt auf der Erde (g = 9,8 m/s²) eine Gewichtskraft von ${P} N. Wie groß ist seine Gewichtskraft (in N) auf ${as} (g = ${g} m/s²)?`],
  nw_f: ["Resultierende Kraft (in N)", "Beschleunigung (in m/s²)", "Sie (in m/s²)", "Er (in m/s²)"],
  nw_s: [(f1, f2, F, m, a) => `Die Kräfte sind senkrecht zueinander: Man addiert sie als Vektoren, mit dem Satz des Pythagoras: ${FRES} = √(${f1}² + ${f2}²) = <b>${F} N</b>. Zweites Newton’sches Gesetz, ΣF = m · a: a = ${F} / ${m} = <b>${a} m/s²</b>, in Richtung der resultierenden Kraft (nicht in Richtung eines der beiden Seile).`,
    (v, vs, t, a, m, F, n) => `${v} km/h = ${v} / 3,6 = ${vs} m/s. Beschleunigung (Betrag): a = ${vs} / ${t} = ${a} m/s². Kraft: F = m · a = ${m} · ${a} ${gl(a)} <b>${F} N</b>, etwa das ${n}-Fache der Gewichtskraft: Ohne Gurt kann sich niemand mit den Armen festhalten.`,
    (m, E, P, s, a) => `Kräfte: die Schubkraft, ${E} N nach oben, und die Gewichtskraft, ${FG} = m · g = ${m} · 9,8 = ${P} N nach unten. Resultierende Kraft: ${FRES} = ${E} − ${P} = ${s} N nach oben. a = ${FRES} / m = ${s} / ${m} = <b>${a} m/s²</b>`,
    (ma, mb, F, aa, ab) => `Nach dem dritten Newton’schen Gesetz wirken auf beide ${F} N (in entgegengesetzte Richtungen). Sie: a = ${F} / ${ma} = <b>${aa} m/s²</b>; er: a = ${F} / ${mb} = <b>${ab} m/s²</b>. Die Kräfte sind gleich groß, die Beschleunigungen nicht: Wer die kleinere Masse hat, wird stärker beschleunigt.`,
    (P, m, as, g, r) => `Die Masse ändert sich nicht: m = ${FG} / g = ${P} / 9,8 = ${m} kg. Auf ${as}: ${FG} = m · g = ${m} · ${g} = <b>${r} N</b>.`],
  di_q: [(m, F, mu) => `Du ziehst eine ${m} kg schwere Kiste mit einer waagerechten Kraft von ${F} N über den Boden; μ = ${mu}. Wie groß ist ihre Beschleunigung (in m/s²)? (g = 9,8 m/s²)`,
    a => `Ein Körper gleitet ohne Reibung eine schiefe Ebene mit ${a}° Neigung hinunter. Wie groß ist seine Beschleunigung (in m/s²)? (g = 9,8 m/s²)`,
    (m1, m2) => `Zwei Klötze mit ${m1} kg und ${m2} kg hängen an einer Rolle (Atwood’sche Fallmaschine). Wie groß ist ihre Beschleunigung (in m/s²)? (g = 9,8 m/s²)`,
    (m, a) => `Eine ${m} kg schwere Person steht in einem Aufzug, der mit ${a} m/s² nach oben anfährt. Wie groß ist die Normalkraft (in N)? (g = 9,8 m/s²)`,
    (m, mu) => `Eine ${m} kg schwere Kiste wird über den waagerechten Boden gezogen; μ = ${mu}. Wie groß ist die Reibungskraft (in N)? (g = 9,8 m/s²)`,
    (m, al, mu, s, co) => `Ein ${m} kg schwerer Klotz gleitet eine schiefe Ebene mit ${al}° Neigung hinunter; μ = ${mu} (sin ${al}° ${eqS(s)} ${s}; cos ${al}° ≈ ${co}). Wie groß ist seine Beschleunigung (in m/s²)? (g = 9,8 m/s²)`,
    (m, R, v) => `Ein ${m} kg schweres Auto fährt mit ${v} m/s durch eine Kurve ohne Querneigung mit ${R} m Radius. Wie groß muss die Reibungszahl μ mindestens sein, damit es nicht von der Straße abkommt? (g = 9,8 m/s²)`],
  di_s: [(m, F, mu, fr, r) => `Senkrechte Achse: ${FN} = ${FG} = ${m} · 9,8. Reibungskraft: ${FR} = μ · ${FN} = ${mu} · ${m} · 9,8 = ${fr} N. Waagerechte Achse: ${F} − ${fr} = ${m} · a, also a = (${F} − ${fr}) / ${m} = <b>${r} m/s²</b>`,
    (a, r) => `Ohne Reibung wirkt entlang der Ebene nur die Hangabtriebskraft ${FH} = m · g · sin ${a}°: m · a = m · g · sin ${a}°. Die Masse kürzt sich weg: a = 9,8 · sin ${a}° = <b>${r} m/s²</b>`,
    (m1, m2, p1, p2, dp, ms, r) => `Eine Gleichung für jeden Körper. ${m1}-kg-Klotz (sinkt): ${p1} − ${FS} = ${m1} · a. ${m2}-kg-Klotz (steigt): ${FS} − ${p2} = ${m2} · a. Addiert man beide Gleichungen, fällt ${FS} weg: ${dp} = ${ms} · a, also a = ${dp} / ${ms} = <b>${r} m/s²</b>`,
    (m, a, mg, ma, r) => `Achse nach oben: ${FN} − m · g = m · a, das heißt ${FN} − ${mg} = ${m} · ${a} = ${ma}, also ${FN} = ${mg} + ${ma} = <b>${r} N</b> (eine Waage würde mehr anzeigen als in Ruhe).`,
    (m, mu, r) => `Auf waagerechtem Boden ist ${FN} = m · g. ${FR} = μ · ${FN} = ${mu} · ${m} · 9,8 = <b>${r} N</b>`,
    (m, P, al, s, Pp, co, N, mu, Fr, net, r) => `${FG} = ${m} · 9,8 = ${P} N. Entlang der Ebene: ${FH} = ${FG} · sin ${al}° = ${P} · ${s} = ${Pp} N. Normalkraft: ${FN} = ${FG} · cos ${al}° = ${P} · ${co} = ${N} N; Reibungskraft (die Ebene hinauf): ${FR} = ${mu} · ${N} = ${Fr} N. Beschleunigung: a = (${Pp} − ${Fr}) / ${m} = ${net} / ${m} = <b>${r} m/s²</b>`,
    (m, v, R, Fc, mg, r, x) => `Nötige Zentripetalkraft: ${FZ} = m · v² / r = ${m} · ${v}² / ${R} = ${Fc} N. Die Reibung liefert sie, aber höchstens μ · m · g = μ · ${mg}. Kleinster Wert: μ = ${Fc} / ${mg} = <b>${r}</b>${x > 0.8 ? " (mehr als auf trockenem Asphalt, 0,8: Das Auto käme von der Straße ab)" : x > 0.5 ? " (trockener Asphalt, 0,8, reicht; bei Regen, 0,5, käme das Auto von der Straße ab)" : " (sogar nasser Asphalt, 0,5, reicht)"}.`],
  gv_q: [k => `Wie groß ist die Fallbeschleunigung g (in m/s²) in einer Höhe von ${k} ${plural(k, "Erdradius", "Erdradien")} über der Erdoberfläche? (g₀ = 9,8 m/s²)`,
    (a, b) => `Ein Planet hat die ${a}-fache Masse und den ${b}-fachen Radius der Erde. Wie groß ist die Fallbeschleunigung g auf seiner Oberfläche (in m/s²)? (g₀ = 9,8 m/s²)`,
    (m1, m2, d) => `Berechne die Gravitationskraft zwischen zwei Massen von ${m1} kg und ${m2} kg im Abstand von ${d} m. Sie ist so klein, dass man sie in Nanonewton angibt: Schreibe das Ergebnis in nN (1 nN = 10⁻⁹ N). (G = 6,67 · 10⁻¹¹ N·m²/kg²)`,
    (nm, r) => `${nm} ist im Mittel ${r} AE von der Sonne entfernt. Wie viele Jahre dauert ein Umlauf? (Drittes Kepler’sches Gesetz: T² = r³ mit T in Jahren und r in AE)`,
    t => `Ein Asteroid braucht ${t} Jahre für einen Umlauf um die Sonne. Wie viele Astronomische Einheiten (AE) ist er im Mittel von ihr entfernt? (T² = r³ mit T in Jahren und r in AE)`],
  gv_s: [(k, r) => `Der Abstand zum Erdmittelpunkt ist R<sub>E</sub> + ${k === 1 ? "" : k + " · "}R<sub>E</sub> = ${k + 1} · R<sub>E</sub>, also ${fach(k + 1)} so groß wie am Boden. Deshalb wird g durch ${k + 1}² = ${(k + 1) ** 2} geteilt: g = 9,8 / ${(k + 1) ** 2} = <b>${r} m/s²</b>`,
    (a, b, b2, r) => `g = G · M / R²: Bei ${a}-facher Masse wird g mit ${a} multipliziert, bei ${b}-fachem Radius durch ${b}² = ${b2} geteilt. g = 9,8 · ${a} / ${b2} = <b>${r} m/s²</b>`,
    (m1, m2, d, p, f, r) => `F = G · m₁ · m₂ / r² = 6,67 · 10⁻¹¹ · ${m1} · ${m2} / ${d}². Zuerst die Zahlen: ${m1} · ${m2} / ${d}² = ${p} und 6,67 · ${p} = ${f}; also F = ${f} · 10⁻¹¹ N. Für nN teilen wir durch 10⁻⁹: 10⁻¹¹ / 10⁻⁹ = 10⁻², also F = ${f} · 10⁻² = <b>${r} nN</b>`,
    (r, r3, t, d) => `T² = r³ = ${r}³ = ${r3}, also T = √${r3} = <b>${t} Jahre</b> (ungefähr ${d} Tage).`,
    (t, t2, r) => `r³ = T² = ${t}² = ${t2}; r ist die Zahl, deren dritte Potenz ${t2} ist: r = <b>${r} AE</b> (Probe: ${r}³ = ${t2}).`],

  // ── Druck und Auftrieb ──
  pr_q: [(F, A) => `Ein Körper drückt mit ${F} N auf eine Fläche von ${A} m². Wie groß ist der Druck (in Pa)?`,
    (F, P) => `Wie groß muss die Fläche (in m²) sein, damit eine Kraft von ${F} N einen Druck von ${P} Pa erzeugt?`,
    (F, cm) => `Eine Person mit einer Gewichtskraft von ${F} N steht einen Augenblick lang auf einem einzigen Schuhabsatz mit ${cm} cm² Fläche. Wie groß ist der Druck (in Pa)?`,
    atm => `Rechne ${atm} atm in Pascal um.`],
  pr_s: [(F, A, r) => `p = F / A = ${F} / ${A} = <b>${r} Pa</b>`, (F, P, r) => `A = F / p = ${F} / ${P} = <b>${r} m²</b>`,
    (F, m2, r) => `A = ${m2} m²; p = F / A = ${F} / ${m2} = <b>${r} Pa</b>`, (atm, r) => `Wir rechnen mit 1 atm ≈ 101300 Pa: ${atm} · 101300 = <b>${r} Pa</b>`],
  hi_q: [(liq, rho, h) => `Wie groß ist der Schweredruck (in Pa, ohne den Luftdruck) in ${h} m Tiefe in ${liq} (ρ = ${rho} kg/m³)? (g = 9,8 m/s²)`,
    (s1, s2, F) => `Eine hydraulische Presse hat Kolben mit ${s1} cm² und ${s2} cm². Wir drücken mit ${F} N auf den kleinen Kolben. Welche Kraft (in N) wirkt am großen?`,
    (s1, s2, F) => `Ein hydraulischer Wagenheber hat Kolben mit ${s1} cm² und ${s2} cm². Welche Kraft (in N) braucht man am kleinen Kolben, um am großen eine Last mit ${F} N anzuheben?`,
    h => `Welcher Gesamtdruck (in Pa) wirkt auf eine Taucherin in ${h} m Tiefe im Meer? (ρ = 1030 kg/m³; p<sub>Luft</sub> = 101300 Pa; g = 9,8 m/s²)`,
    (s1, s2, d) => `Eine hydraulische Presse hat Kolben mit ${s1} cm² und ${s2} cm². Der kleine Kolben wird ${d} cm nach unten gedrückt. Um wie viel Zentimeter steigt der große?`],
  hi_s: [(rho, h, r) => `p = ρ · g · h = ${rho} · 9,8 · ${h} = <b>${r} Pa</b>`,
    (s1, s2, n, F, r) => `Verhältnis der Flächen: ${s2} / ${s1} = ${n}. Der Druck ist an beiden Kolben gleich, also ist die Kraft am großen Kolben ${n}-mal so groß: F₂ = ${F} · ${n} = <b>${r} N</b>`,
    (s1, s2, n, F, r) => `Verhältnis der Flächen: ${s2} / ${s1} = ${n}. Der Druck ist an beiden Kolben gleich, also teilt man die Last durch ${n}: F₁ = ${F} / ${n} = <b>${r} N</b>`,
    (h, pa, r) => `Druck des Wassers: p = ρ · g · h = 1030 · 9,8 · ${h} = ${pa} Pa. Zusammen mit dem Luftdruck: p<sub>ges</sub> = 101300 + ${pa} = <b>${r} Pa</b>`,
    (s1, d, V, s2, r) => `Die Flüssigkeit lässt sich nicht zusammendrücken: Das Volumen, das der kleine Kolben verdrängt, ${s1} · ${d} = ${V} cm³, hebt den großen an. Er steigt um ${V} / ${s2} = <b>${r} cm</b> (man gewinnt Kraft, aber keinen Weg).`],
  em_q: [(v, u, liq, rho) => `Ein Körper mit einem Volumen von ${v} ${u} ist vollständig in ${liq} eingetaucht (ρ = ${rho} kg/m³). Wie groß ist die Auftriebskraft (in N)? (g = 9,8 m/s²)`,
    (P, v, u) => `Ein Block mit einer Gewichtskraft von ${P} N und einem Volumen von ${v} ${u} wird vollständig in Wasser eingetaucht (ρ = 1000 kg/m³). Wie groß ist seine scheinbare Gewichtskraft, also die Anzeige des Kraftmessers (in N)? (g = 9,8 m/s²)`,
    (rc, rl) => `Ein Körper mit einer Dichte von ${rc} kg/m³ schwimmt in einer Flüssigkeit mit ${rl} kg/m³. Wie viel Prozent seines Volumens sind eingetaucht?`,
    (rc, liq) => `Ein Gegenstand mit einer Dichte von ${rc} kg/m³ wird in ${liq} gelegt. Was passiert?`,
    (P1, P2) => `Ein Gegenstand hängt an einem Kraftmesser. In der Luft zeigt der Kraftmesser ${P1} N an, vollständig in Wasser eingetaucht nur ${P2} N. Welche Dichte (in kg/m³) hat der Gegenstand?`],
  em_v: (v, u, V) => u === "m³" ? `V = ${V} m³` : `V = ${v} ${u} = ${V} m³ (1 ${u} = ${u === "L" ? "10⁻³" : "10⁻⁶"} m³)`,
  em_s: [(rho, vs, V, r) => `${vs}. ${FA} = ρ · g · V = ${rho} · 9,8 · ${V} = <b>${r} N</b>`,
    (P, vs, V, E, r) => `${vs}. Auftriebskraft: ${FA} = 1000 · 9,8 · ${V} = ${E} N. Scheinbare Gewichtskraft: ${FG} − ${FA} = ${P} − ${E} = <b>${r} N</b>`,
    (rc, rl, r) => `Der Körper schwimmt, also ist die Auftriebskraft so groß wie die Gewichtskraft, und V<sub>ein</sub> / V = ${rc} / ${rl}. In Prozent: ${rc} / ${rl} · 100 % = <b>${r} %</b>`, (rc, rl, ans) => `Seine Dichte (${rc} kg/m³) ist ${rc > rl ? "größer" : "kleiner"} als die der Flüssigkeit (${rl} kg/m³): <b>${ans}</b>.`,
    (P1, P2, E, q, r, nm) => `Auftriebskraft: ${FA} = ${P1} − ${P2} = ${E} N. Das ist die Gewichtskraft von Wasser mit demselben Volumen wie der Gegenstand. Also ist ρ / ρ<sub>Wasser</sub> = ${FG} / ${FA} = ${P1} / ${E} = ${q} und ρ = ${q} · 1000 = <b>${r} kg/m³</b>. Der Gegenstand ist aus ${nm}.`],
  em_o: ["Er sinkt", "Er schwimmt"],
  at_q: [mm => `Ein Barometer zeigt ${mm} mmHg an. Wie viel Pascal sind das? (760 mmHg ≈ 101300 Pa)`,
    pa => `Der Luftdruck beträgt ${pa} Pa. Wie viel mmHg sind das? (760 mmHg ≈ 101300 Pa)`,
    (rho, liq) => `Wie hoch (in m) wäre die Säule in Torricellis Barometer, wenn man statt Quecksilber ${liq} nehmen würde (ρ = ${rho} kg/m³)? (gerundeter Luftdruck p = 101300 Pa; g = 9,8 m/s²)`,
    (obj, a, b) => `Welche Kraft (in N) übt die Atmosphäre bei einem Luftdruck von 101300 Pa auf ${obj} aus (Maße: ${a} m × ${b} m)?`],
  at_s: [(mm, r, m, r2) => `Mit dem Verhältnis: ${mm} · 101300 / 760 = <b>${r} Pa</b>. Es geht auch mit der Quecksilbersäule wie in der Lektion: p = ρ · g · h = 13600 · 9,8 · ${m} = ${r2} Pa; ${r2 === r ? "das ergibt dasselbe" : "der kleine Unterschied kommt vom Runden"}.`,
    (pa, r) => `${pa} · 760 / 101300 = <b>${r} mmHg</b>`, (rho, r) => `p = ρ · g · h: 101300 = ${rho} · 9,8 · h, also h = 101300 / (${rho} · 9,8) = <b>${r} m</b>`,
    (a, b, A, r, kg) => `A = ${a} · ${b} = ${A} m²; F = p · A = 101300 · ${A} = <b>${r} N</b>, so viel wie die Gewichtskraft von etwa ${kg} kg. Trotzdem zerbricht nichts, weil die Luft auf der anderen Seite genauso stark drückt.`],

  // ── Energie, Wärme, Wellen ──
  tr_q: [(F, d, a, c) => `Eine Kraft von ${F} N wirkt auf einen Körper, der sich um ${d} m verschiebt. Der Winkel zwischen Kraft und Verschiebung ist ${a}° (cos ${a}° ${a === 30 || a === 37 ? "≈" : "="} ${c}). Welche Arbeit verrichtet die Kraft (in J, mit Vorzeichen)?`,
    (m, h) => `Welche Arbeit (in J) verrichtet ein Kran, der ${m} kg mit konstanter Geschwindigkeit ${h} m hoch hebt? (g = 9,8 m/s²)`,
    (W, t) => `Ein Motor verrichtet in ${t} s eine Arbeit von ${W} J. Wie groß ist seine Leistung (in W)?`,
    (P, m, h, t) => `Ein Motor mit ${P} W hebt ${m} kg in ${t} s um ${h} m. Wie groß ist sein Wirkungsgrad (in %)? (g = 9,8 m/s²)`,
    (m, d, fr, w) => `Eine ${m} kg schwere Kiste gleitet ${d} m weit über den waagerechten Boden; die Reibungskraft beträgt ${fr} N. Welche Arbeit verrichtet die ${w ? "Normalkraft" : "Reibungskraft"} (in J, mit Vorzeichen)?`,
    (nm, P, h) => `${nm} mit ${P} W läuft jeden Tag ${h} h. Wie viel elektrische Energie (in kWh) braucht das Gerät in einem Monat (30 Tage)?`],
  tr_s: [(F, d, a, c, r) => `W = F · Δx · cos α = ${F} · ${d} · ${par(c)} = <b>${r} J</b>` + (a === 90 ? " (die Kraft ist senkrecht zur Verschiebung: Sie verrichtet keine Arbeit)" : a === 180 ? " (die Kraft wirkt der Verschiebung entgegen: Sie entzieht dem Körper Energie)" : ""),
    (m, h, r) => `W = m · g · h = ${m} · 9,8 · ${h} = <b>${r} J</b>`, (W, t, r) => `P = W / t = ${W} / ${t} = <b>${r} W</b>`,
    (m, h, u, P, t, c, r) => `Nutzbare Arbeit (die Last heben): W<sub>nutz</sub> = m · g · h = ${m} · 9,8 · ${h} = ${u} J. Zugeführte Energie: E<sub>zu</sub> = P · t = ${P} · ${t} = ${c} J. Wirkungsgrad: η = W<sub>nutz</sub> / E<sub>zu</sub> · 100 % = ${u} / ${c} · 100 % = <b>${r} %</b>`,
    (m, d, fr, w, r) => w ? `Die Normalkraft ist senkrecht zur Verschiebung (α = 90°, cos 90° = 0): W = <b>0 J</b>. Dasselbe gilt für die Gewichtskraft.` : `Die Reibungskraft wirkt der Verschiebung entgegen (α = 180°, cos 180° = −1): W = ${fr} · ${d} · (−1) = <b>${r} J</b>. Sie entzieht der Kiste Energie, die in Wärme umgewandelt wird.`,
    (P, h, e, eur, money) => `E = P · t mit P in kW und t in Stunden: ${P} kW · ${h} h · 30 = <b>${e} kWh</b> (bei 0,40 € pro kWh kostet das etwa ${money}).`],
  tr_kwh: 0.4,
  co_q: [h => `Eine Kugel fällt ohne Reibung aus der Ruhe aus ${h} m Höhe. Mit welcher Geschwindigkeit kommt sie unten an (in m/s)? (g = 9,8 m/s²)`,
    (m, h, v) => `Ein ${m} kg schweres Kind rutscht eine ${h} m hohe Rutsche hinunter und kommt unten mit ${v} m/s an. Wie viel mechanische Energie (in J) wurde durch Reibung in Wärme umgewandelt? (g = 9,8 m/s²)`,
    (m, v) => `Ein ${m} kg schweres Auto bremst von ${v} m/s bis zum Stillstand. Welche Arbeit verrichten die Bremsen (in J, mit Vorzeichen)?`,
    (k, x, m) => `Eine Feder mit D = ${k} N/m ist um ${x} m zusammengedrückt und schießt eine ${m} kg schwere Kugel waagerecht ab. Mit welcher Geschwindigkeit fliegt die Kugel los (in m/s)?`,
    (v) => `Ein Skateboard rollt mit ${v} m/s auf eine Rampe zu und ohne Reibung hinauf. Welche Höhe (in m) erreicht es? (g = 9,8 m/s²)`],
  co_s: [(h, v2, r) => `Oben ist alles potenzielle Energie, unten alles kinetische: m · g · h = ½ · m · v². Die Masse kürzt sich weg: v² = 2 · 9,8 · ${h} = ${v2}, also v = √${v2} = <b>${r} m/s</b>`,
    (ep, ec, r, m, h, v) => `Energie oben: ${EPOT} = m · g · h = ${m} · 9,8 · ${h} = ${ep} J. Energie unten: ${EKIN} = ½ · m · v² = ½ · ${m} · ${v}² = ${ec} J. Reibungsarbeit: W<sub>R</sub> = ${ec} − ${ep} = −${r} J. In Wärme umgewandelt wurden also <b>${r} J</b>.`,
    (m, v, r) => `W = Δ${EKIN} = 0 − ½ · ${m} · ${v}² = <b>${r} J</b>`,
    (k, x, e, m, hm, v2, r) => `Energie der Feder: ${ESP} = ½ · D · s² = ½ · ${k} · ${x}² = ${e} J. Sie wird ganz in kinetische Energie umgewandelt: ${e} = ½ · ${m} · v², das heißt ${e} = ${hm} · v²; v² = ${e} / ${hm} = ${v2} und v = √${v2} = <b>${r} m/s</b>`,
    (v, r) => `Unten ist alles kinetische Energie, oben alles potenzielle: ½ · m · v² = m · g · h. Die Masse kürzt sich weg: ½ · ${v}² = 9,8 · h, also h = ${v}² / (2 · 9,8) = <b>${r} m</b>`],
  la_q: [m => `Wie viel Energie (in J) braucht man, um ${m} kg Eis von 0 °C zu schmelzen? (${QS} = 334000 J/kg)`,
    m => `Wie viel Energie (in J) braucht man, um ${m} kg Wasser von 100 °C zu verdampfen? (${QV} = 2260000 J/kg)`,
    (m, t) => `${m} kg Eis von 0 °C werden geschmolzen, und das Wasser wird auf ${t} °C erwärmt. Wie viel Energie (in J) braucht man dafür? (${QS} = 334000 J/kg; c = 4180 J/(kg·°C))`,
    (Q, W) => `Eine Wärmekraftmaschine nimmt ${Q} J Wärme auf und verrichtet ${W} J Arbeit. Wie groß ist ihr Wirkungsgrad (in %)?`,
    (m, t1, t2) => `Wie viel Energie (in J) braucht man, um aus ${m} kg Eis von −${t1} °C Wasser von ${t2} °C zu machen? (c<sub>Eis</sub> = 2100 J/(kg·°C); ${QS} = 334000 J/kg; c<sub>Wasser</sub> = 4180 J/(kg·°C))`,
    (m, t) => `Wie viel Wärme (in J) muss man ${m} kg Wasser von ${t} °C entziehen, damit daraus Eis von 0 °C wird? (c = 4180 J/(kg·°C); ${QS} = 334000 J/kg)`],
  la_s: [(m, r) => `Q = m · ${QS} = ${m} · 334000 = <b>${r} J</b>`, (m, r) => `Q = m · ${QV} = ${m} · 2260000 = <b>${r} J</b>`,
    (q1, q2, r, m, t) => `Schmelzen: Q₁ = m · ${QS} = ${m} · 334000 = ${q1} J. Das Wasser erwärmen: Q₂ = m · c · ΔT = ${m} · 4180 · ${t} = ${q2} J. Insgesamt: Q₁ + Q₂ = <b>${r} J</b>`, (Q, W, r) => `η = W / Q<sub>h</sub> · 100 % = ${W} / ${Q} · 100 % = <b>${r} %</b>`,
    (m, t1, t2, q1, q2, q3, r) => `Drei Abschnitte. Das Eis auf 0 °C erwärmen: Q₁ = m · c<sub>Eis</sub> · ΔT = ${m} · 2100 · ${t1} = ${q1} J. Es schmelzen: Q₂ = m · ${QS} = ${m} · 334000 = ${q2} J. Das Wasser erwärmen: Q₃ = m · c<sub>Wasser</sub> · ΔT = ${m} · 4180 · ${t2} = ${q3} J. Insgesamt: Q₁ + Q₂ + Q₃ = <b>${r} J</b>`,
    (m, t, q1, q2, r) => `Das Wasser auf 0 °C abkühlen: Q₁ = m · c · ΔT = ${m} · 4180 · ${t} = ${q1} J. Es gefrieren lassen, ohne dass die Temperatur sinkt: Q₂ = m · ${QS} = ${m} · 334000 = ${q2} J. Entziehen muss man Q₁ + Q₂ = <b>${r} J</b> (das macht der Gefrierschrank).`],
  on_q: [(f, v) => `Ein Ton mit ${f} Hz breitet sich ${v === 1500 ? "unter Wasser" : "in der Luft"} mit ${v} m/s aus. Wie groß ist seine Wellenlänge (in m)?`,
    f => `Ein Sender strahlt Radiowellen mit ${f} MHz aus. Wie groß ist ihre Wellenlänge (in m)? (c = 3 · 10⁸ m/s)`,
    t => `Du siehst einen Blitz und hörst ${t} s später den Donner. Wie viele Meter ist das Gewitter entfernt? (Schallgeschwindigkeit: c = 340 m/s)`,
    T => `Eine Welle hat eine Periodendauer von ${T} s. Wie groß ist ihre Frequenz (in Hz)?`,
    (l, f) => `Eine Welle hat eine Wellenlänge von ${l} m und eine Frequenz von ${f} Hz. Mit welcher Geschwindigkeit breitet sie sich aus (in m/s)?`,
    (w, t) => w ? `Ein Schiff sendet einen Ultraschallimpuls zum Meeresgrund und empfängt das Echo ${t} s später. Im Wasser breitet sich Schall mit 1500 m/s aus. Wie tief ist das Meer dort (in m)?` : `Du rufst in Richtung einer Felswand und hörst das Echo ${t} s später. Wie weit ist die Wand entfernt (in m)? (Schallgeschwindigkeit: c = 340 m/s)`,
    x => `${x}: Welche Art von Welle ist das?`],
  on_o: ["Transversalwelle (Schwingung senkrecht zur Ausbreitungsrichtung)", "Longitudinalwelle (Schwingung in Ausbreitungsrichtung)"],
  on_tl: [["Schall in der Luft", 1], ["Eine Welle auf einer Gitarrensaite", 0], ["Licht", 0], ["Eine Schraubenfeder, deren Ende man vor- und zurückstößt", 1], ["Eine Schraubenfeder, deren Ende man seitlich hin- und herbewegt", 0],
    ["„La Ola“ des Publikums im Stadion", 0], ["Radiowellen", 0], ["Ultraschall bei einer Untersuchung im Krankenhaus", 1], ["Der Gesang eines Wals unter Wasser", 1], ["Ein Springseil, dessen Ende man auf und ab bewegt", 0]],
  on_s: [(v, f, r) => `λ = c / f = ${v} / ${f} = <b>${r} m</b>`, (f, r) => `λ = c / f = 3 · 10⁸ / (${f} · 10⁶) = <b>${r} m</b>`, (t, r) => `Das Licht kommt fast sofort an. Weg des Schalls: s = c · t = 340 · ${t} = <b>${r} m</b>`,
    (T, r) => `f = 1 / T = 1 / ${T} = <b>${r} Hz</b>`, (l, f, r) => `c = λ · f = ${l} · ${f} = <b>${r} m/s</b>`,
    (v, t, vt, r) => `Der Schall läuft hin und zurück: In ${t} s legt er ${v} · ${t} = ${vt} m zurück, doppelt so viel wie der Abstand. s = ${vt} / 2 = <b>${r} m</b>`,
    (x, c) => `${x}: <b>${c ? "Longitudinalwelle" : "Transversalwelle"}</b>. ${c ? "Das Medium schwingt in der Richtung, in der sich die Welle ausbreitet (Verdichtungen und Verdünnungen)" : "Die Schwingung ist senkrecht zu der Richtung, in der sich die Welle ausbreitet"}.`],

  // ── Mol, Lösungen, Gase ──
  mo_q: [(m, f, M) => `Welche Stoffmenge (in mol) steckt in ${m} g ${f} (M = ${M} g/mol)?`,
    (n, f, M) => `Welche Masse (in g) ${n === "1" ? "hat" : "haben"} ${n} mol ${f} (M = ${M} g/mol)?`,
    (n, f) => `Wie viele Moleküle sind in ${n} mol ${f} enthalten? (${NA} = 6,022 · 10²³ mol⁻¹) Schreibe das Ergebnis in wissenschaftlicher Schreibweise, a · 10<sup>b</sup> mit a zwischen 1 und 10.`,
    (m, f, M) => `Wie viele Moleküle sind in ${m} g ${f} (M = ${M} g/mol) enthalten? (${NA} = 6,022 · 10²³ mol⁻¹) Schreibe das Ergebnis in wissenschaftlicher Schreibweise, a · 10<sup>b</sup> mit a zwischen 1 und 10.`],
  mo_f: ["a (die Zahl vor der Zehnerpotenz)", "b (der Exponent)"],
  mo_s: [(m, M, r) => `n = m / M = ${m} / ${M} = <b>${r} mol</b>`, (n, M, r) => `m = n · M = ${n} · ${M} = <b>${r} g</b>`],
  mo_sci: (n, p, a, e) => `N = n · ${NA} = ${n} · 6,022 · 10²³. Zuerst die Zahlen: ${n} · 6,022 = ${p}; dazu die Zehnerpotenz 10²³. ` +
    (e === 23 ? `Zusammen: N ${ziff(p) === ziff(a) ? "=" : "≈"} <b>${a} · 10²³</b> Moleküle.` : `Zusammen ${p} · 10²³. Vor dem Komma soll genau eine Ziffer stehen, die nicht null ist: N ${ziff(p) === ziff(a) ? "=" : "≈"} <b>${a} · 10<sup>${e}</sup></b> Moleküle.`),
  ml_q: [(m, f, M, V) => `Man löst ${m} g ${f} (M = ${M} g/mol) in Wasser und füllt auf ${V} mL auf. Wie groß ist die Stoffmengenkonzentration (in mol/L)?`,
    (c, V, f, M) => `Welche Masse (in g) an ${f} (M = ${M} g/mol) braucht man für ${V} mL Lösung mit ${c} mol/L?`,
    (c, V) => `Welche Stoffmenge (in mol) des gelösten Stoffs ist in ${V} mL einer Lösung mit ${c} mol/L enthalten?`],
  ml_s: [(m, M, n, V, r, mL) => `n = m / M = ${m} / ${M} = ${n} mol; das Volumen in Litern: ${mL} mL = ${V} L; c = n / V = ${n} / ${V} = <b>${r} mol/L</b>`,
    (c, V, M, n, r, mL) => `Das Volumen in Litern: ${mL} mL = ${V} L; n = c · V = ${c} · ${V} = ${n} mol; m = n · M = ${n} · ${M} = <b>${r} g</b>`,
    (c, V, r, mL) => `Das Volumen in Litern: ${mL} mL = ${V} L; n = c · V = ${c} · ${V} = <b>${r} mol</b>`],
  gi_q: [(n, T, V) => `Ein Behälter mit ${V} L Volumen enthält ${n} mol Gas bei ${T} K. Wie groß ist der Druck (in atm)? (R = 0,082 atm·L/(mol·K))`,
    (n, T, P) => `Welches Volumen (in L) nimmt eine Gasportion von ${n} mol bei ${T} K und ${P} atm ein? (R = 0,082 atm·L/(mol·K))`,
    n => `Welches Volumen (in L) nimmt eine Gasportion von ${n} mol bei Normbedingungen ein (0 °C und 1 atm)?`,
    (P, V, T) => `Welche Stoffmenge (in mol) hat ein Gas, das bei ${P} atm und ${T} K ein Volumen von ${V} L einnimmt? (R = 0,082 atm·L/(mol·K))`],
  gi_s: [(n, T, V, nrt, r) => `Wir setzen in pV = nRT ein: p · ${V} = ${n} · 0,082 · ${T} = ${nrt}. Wir teilen beide Seiten durch ${V}: p = ${nrt} / ${V} = <b>${r} atm</b>`,
    (n, T, P, nrt, r) => `Wir setzen in pV = nRT ein: ${P} · V = ${n} · 0,082 · ${T} = ${nrt}. ` + (P === 1 ? `Also ist V = <b>${r} L</b>` : `Wir teilen beide Seiten durch ${P}: V = ${nrt} / ${P} = <b>${r} L</b>`),
    (n, r) => `Bei Normbedingungen nimmt 1 mol Gas 22,4 L ein: V = ${n} · 22,4 = <b>${r} L</b>`,
    (P, V, T, pv, rt, r) => `Wir setzen in pV = nRT ein: ${P} · ${V} = n · 0,082 · ${T}, das heißt ${pv} = ${rt} · n. Wir teilen beide Seiten durch ${rt}: n = ${pv} / ${rt} = <b>${r} mol</b>`],

  // ── Stöchiometrie ──
  es_q: (eq, mA, A, B, prod) => `${eq}<br>Wie viel Gramm ${B} ${prod ? "entstehen aus" : "reagieren mit"} ${mA} g ${A}?`,
  es_f: (n, ca, cb, A, B) => `${n} mol ${A} · (${cb} mol ${B} / ${ca} mol ${A})`,
  es_s(mA, MA, nA, ca, cb, nB, MB, r, A, B) { return `Stoffmenge von ${A}: n = ${mA} / ${MA} = ${nA} mol. Verhältnis der Koeffizienten als Umrechnungsfaktor: ${this.es_f(nA, ca, cb, A, B)} = ${nB} mol ${B} („mol ${A}“ kürzt sich weg). Masse: m = ${nB} · ${MB} = <b>${r} g</b>`; },
  es_qv: (eq, mA, A, B, prod) => `${eq}<br>Welches Volumen ${B} (in L, bei Normbedingungen) ${prod ? "entsteht aus" : "reagiert mit"} ${mA} g ${A}?`,
  es_sv(mA, MA, nA, ca, cb, nB, r, A, B) { return `Stoffmenge von ${A}: n = ${mA} / ${MA} = ${nA} mol. Verhältnis der Koeffizienten: ${this.es_f(nA, ca, cb, A, B)} = ${nB} mol ${B}. Bei Normbedingungen nimmt jedes Mol Gas 22,4 L ein: V = ${nB} · 22,4 = <b>${r} L</b>`; },
  es_ql: (eq, mA, A, mB, B) => `${eq}<br>Man mischt ${mA} g ${A} und ${mB} g ${B}. Welcher Stoff ist der limitierende?`,
  es_o3: "Keiner: Das Verhältnis passt genau",
  es_qp: (eq, mA, A, mB, B, P) => `${eq}<br>Man mischt ${mA} g ${A} und ${mB} g ${B}. Wie viel Gramm ${P} entstehen höchstens?`,
  es_sl: (mA, MA, nA, mB, MB, nB, ca, cb, qA, qB, A, B, L) => `Stoffmengen: ${A}, ${mA} / ${MA} = ${nA} mol; ${B}, ${mB} / ${MB} = ${nB} mol. Quotienten Stoffmenge / Koeffizient: ${A}, ${nA} / ${ca} = ${qA}; ${B}, ${nB} / ${cb} = ${qB}. Der Quotient von ${L} ist kleiner: <b>${L}</b> ist der limitierende Stoff (er ist zuerst verbraucht; vom anderen bleibt etwas übrig).`,
  es_sp(nL, cL, cp, nP, MP, r, L, P) { return `Mit dem limitierenden Stoff rechnen wir weiter: ${this.es_f(nL, cL, cp, L, P)} = ${nP} mol ${P}; m = ${nP} · ${MP} = <b>${r} g</b>`; },
  es_qd: (eq, m, A, c) => `${eq}<br>Wie viel Milliliter Salzsäure (HCl) mit ${c} mol/L braucht man, damit ${m} g ${A} vollständig reagieren?`,
  es_sd: (m, M, n, ch, nH, c, V, mL, A) => `Stoffmenge von ${A}: n = ${m} / ${M} = ${n} mol. Verhältnis der Koeffizienten: ${n} mol ${A} · (${ch} mol HCl / 1 mol ${A}) = ${nH} mol HCl. Wir setzen in n = c · V ein: ${nH} = ${c} · V, also V = ${nH} / ${c} = ${V} L = <b>${mL} mL</b>`,
  es_qr: (eq, mA, A, obt, P) => `${eq}<br>Aus ${mA} g ${A} erhält man in Wirklichkeit ${obt} g ${P}. Wie groß ist die Ausbeute (in %)?`,
  es_sr(mA, MA, nA, ca, cp, nP, MP, teo, obt, y, A, P) { return `Theoretische Masse: ${mA} / ${MA} = ${nA} mol ${A}; ${this.es_f(nA, ca, cp, A, P)} = ${nP} mol ${P}, das sind ${nP} · ${MP} = ${teo} g. Ausbeute = erhaltene Masse / theoretische Masse · 100 % = ${obt} / ${teo} · 100 % = <b>${y} %</b>`; },

  // ── Energie und Geschwindigkeit von Reaktionen, Säuren und Basen ──
  er_q: [(dh) => `Für eine Reaktion gilt ΔH = ${dh} kJ. Ist sie exotherm oder endotherm?`,
    (r0, mx, p, w) => `In einem Energiediagramm liegen die Edukte bei ${r0} kJ, der höchste Punkt der Kurve bei ${mx} kJ und die Produkte bei ${p} kJ. Wie groß ist ${["die Aktivierungsenergie der Reaktion (in kJ)", "die Aktivierungsenergie der umgekehrten Reaktion (in kJ)", "ΔH (in kJ, mit Vorzeichen)"][w]}?`,
    (nm, f, m, M, dh) => `Für die Verbrennung von ${nm} (${f}, M = ${M} g/mol) gilt ΔH = −${dh} kJ pro Mol. Wie viel Kilojoule werden beim Verbrennen von ${m} g frei?`,
    (c1, c2, dt) => `Bei der Reaktion A → B sinkt die Konzentration von A in ${dt} s von ${c1} mol/L auf ${c2} mol/L. Wie groß ist die mittlere Reaktionsgeschwindigkeit (in mol/(L·s))?`],
  er_o: ["Exotherm (gibt Wärme ab)", "Endotherm (nimmt Wärme auf)"],
  er_s: [(dh, k) => `ΔH = ${dh} kJ ${k === 0 ? "< 0" : "> 0"}: <b>${k === 0 ? "exotherm" : "endotherm"}</b>.`,
    (r0, mx, p, w, r) => [`Die Reaktion führt von den Edukten zum höchsten Punkt: ${EA} = ${mx} − ${par(r0)} = <b>${r} kJ</b>.`,
      `Die umgekehrte Reaktion beginnt bei den Produkten und führt zum selben höchsten Punkt: ${EA} = ${mx} − ${par(p)} = <b>${r} kJ</b>.`,
      `ΔH = Energie der Produkte − Energie der Edukte = ${p} − ${par(r0)} = <b>${r} kJ</b> (${r.startsWith("−") ? "negativ: exotherm" : "positiv: endotherm"}).`][w],
    (m, M, n, dh, r) => `Stoffmenge: n = ${m} / ${M} = ${n} mol. Jedes Mol gibt ${dh} kJ ab (das Minuszeichen von ΔH zeigt, dass die Stoffe diese Energie verlieren): Q = ${n} · ${dh} = <b>${r} kJ</b> werden frei.`,
    (c1, c2, dt, dc, r) => `v = −Δc(A) / Δt = −(${c2} − ${c1}) / ${dt} = −(${dc}) / ${dt} = <b>${r} mol/(L·s)</b> (das Minuszeichen in der Formel macht das Ergebnis positiv, denn c(A) nimmt ab).`],
  ph_q: [e => `Welchen pH-Wert hat eine Lösung mit c(H⁺) = 10<sup>−${e}</sup> mol/L?`, (a, b) => `Wievielmal so groß ist die Konzentration der H⁺-Ionen in einer Lösung mit pH ${a} wie in einer Lösung mit pH ${b}?`,
    p => `Eine Lösung hat den pH-Wert ${p}. Ist sie sauer, neutral oder basisch?`,
    (ac, c) => `Welchen pH-Wert hat eine ${ac}-Lösung mit ${c} mol/L? (${ac} ist eine starke Säure.)`,
    (cb, Va, ac, ca) => `Wie viel Milliliter Natronlauge (NaOH) mit ${cb} mol/L braucht man, um ${Va} mL einer ${ac}-Lösung mit ${ca} mol/L zu neutralisieren?`,
    (Va, ac, Vb, cb) => `Um ${Va} mL einer ${ac}-Lösung mit unbekannter Konzentration zu neutralisieren, braucht man ${Vb} mL Natronlauge (NaOH) mit ${cb} mol/L. Wie groß ist die Konzentration der Säure (in mol/L)?`],
  ph_s: [(e) => `pH = −lg c(H⁺) = −lg 10<sup>−${e}</sup> = <b>${e}</b>`, (a, b, r) => `Jede pH-Stufe bedeutet den Faktor 10, und von ${a} bis ${b} ${plural(b - a, "ist es", "sind es")} ${qty(b - a, "Stufe|f|Stufen")}: 10<sup>${b - a}</sup> = <b>${r}</b>. Die Konzentration ist ${r}-mal so groß.`, (p, k) => `pH ${p}: <b>${["sauer", "neutral", "basisch"][k]}</b> (7 ist neutral, darunter ist es sauer, darüber basisch).`,
    (ac, c, e) => `${ac} ist eine starke Säure und zerfällt vollständig in Ionen: c(H⁺) = ${c} mol/L = 10<sup>−${e}</sup> mol/L, also pH = <b>${e}</b>.`,
    (ca, Va, na, ac, k, nb, cb, VbL, Vb) => `Stoffmenge der Säure: n = c · V = ${ca} · ${Va} = ${na} mol. ` + (k === 1 ? `Verhältnis 1 : 1 (HCl + NaOH → NaCl + H₂O): ${nb} mol NaOH. ` : `Verhältnis 1 : 2 (H₂SO₄ + 2 NaOH → Na₂SO₄ + 2 H₂O): ${na} · 2 = ${nb} mol NaOH. `) + `Volumen: V = n / c = ${nb} / ${cb} = ${VbL} L = <b>${Vb} mL</b>`,
    (cb, VbL, nb, ac, k, na, Va, ca) => `Stoffmenge von NaOH: n = c · V = ${cb} · ${VbL} = ${nb} mol. ` + (k === 1 ? `Verhältnis 1 : 1: Es sind auch ${na} mol HCl. ` : `Verhältnis 1 : 2: Es ist halb so viel H₂SO₄, ${nb} / 2 = ${na} mol. `) + `Konzentration: c = n / V = ${na} / ${Va} = <b>${ca} mol/L</b>`],
  ph_o: ["Sauer", "Neutral", "Basisch"],

  // ── Dimensionen ──
  di_dim: { q: (x, df) => `Welche Dimension hat ${x} (${df})?`, sol: (x, df, p, d) => `${cap(x)} ist ${df}. Dimension: ${p} = <b>${d}</b>` },
  di_hom: { q: f => `Ist die Formel ${f} dimensionsrichtig? (Prüfe, ob beide Seiten die gleiche Dimension haben.)`, o: ["Ja, sie ist dimensionsrichtig", "Nein, sie ist nicht dimensionsrichtig"],
    sol: (f, ok, l, r) => `${f}: linke Seite, ${l}; rechte Seite, ${r}. ${ok ? "Beide Seiten stimmen überein: Die Formel <b>ist dimensionsrichtig</b>." : "Die Seiten stimmen nicht überein: Die Formel <b>ist nicht dimensionsrichtig</b>, also ist sie falsch."}` },

  // ── Aufbau der Materie ──
  co_cfg: (n, Z) => `Welche Elektronenkonfiguration hat ${n} (Z = ${Z})?`,
  co_cfg_s: (c) => `Reihenfolge der Besetzung nach dem Diagonalschema: <b>${c}</b>`,
  co_val: (n, Z) => `Wie viele Valenzelektronen hat ${n} (Z = ${Z})?`,
  co_val_s: (c, r) => `${c}: <b>${r}</b> ${plural(r, "Elektron", "Elektronen")} auf dem höchsten Niveau.`,
  co_pg: (n, Z) => `In welcher Periode und in welcher Gruppe (1 bis 18) steht ${n} (Z = ${Z})?`,
  co_pg_f: ["Periode", "Gruppe"],
  co_pg_s: (c, p, v, g) => `${c}. Höchstes Niveau: ${p}, also Periode <b>${p}</b>. ${EL(v)} auf diesem Niveau (${plural(v, "Valenzelektron", "Valenzelektronen")}): ${v <= 2 ? `Gruppe <b>${g}</b>` : `Gruppe 10 + ${v} = <b>${g}</b> (3 bis 8 Valenzelektronen: Gruppen 13 bis 18)`}.`,
  te_q: (prop, a, b) => `Welches Element hat ${prop}: ${a} oder ${b}?`,
  te_s: (prop, w, why) => `<b>${w}</b> hat ${prop}. ${why}`,
  te_prop: ["den größeren Atomradius", "die größere Elektronegativität", "den stärkeren Metallcharakter", "die größere Ionisierungsenergie"],   // Akkusativ mit Komparativ
  te_why: ["Der Atomradius nimmt in einer Gruppe nach unten und in einer Periode nach links zu.", "Die Elektronegativität nimmt nach oben und nach rechts zu (am größten ist sie bei Fluor).",
    "Der Metallcharakter nimmt nach unten und nach links zu.", "Die Ionisierungsenergie nimmt nach oben und nach rechts zu."],
  le_q: m => `Wie viele gemeinsame Elektronenpaare (Bindungen) und wie viele freie Elektronenpaare enthält die Lewis-Formel von ${m} insgesamt?`,
  le_f: ["Gemeinsame Elektronenpaare", "Freie Elektronenpaare"],
  le_s: (m, b, l, sum, tot, st, wh) => `${m}: ${sum} = ${tot} Valenzelektronen, also ${qty(tot / 2, "Paar")}. Aufbau: ${st}. Gemeinsame Paare (eine Einfachbindung ist 1 Paar, eine Doppelbindung 2, eine Dreifachbindung 3): <b>${b}</b>. Freie Paare: <b>${l}</b>${l ? " (" + wh + ")" : ""}. Probe: ${b} + ${l} = ${qty(tot / 2, "Paar")}.`,
  le_est: { "H₂O": ["H–O–H", "2 am O"], "NH₃": ["N in der Mitte, mit 3 H verbunden", "1 am N"], "CH₄": ["C in der Mitte, mit 4 H verbunden", ""], "CO₂": ["O=C=O", "2 an jedem O"],
    "N₂": ["N≡N", "1 an jedem N"], "O₂": ["O=O", "2 an jedem O"], "HCl": ["H–Cl", "3 am Cl"], "Cl₂": ["Cl–Cl", "3 an jedem Cl"], "HCN": ["H–C≡N", "1 am N"], "H₂": ["H–H", ""],
    "F₂": ["F–F", "3 an jedem F"], "CH₂O": ["C in der Mitte, mit den 2 H und durch eine Doppelbindung mit O verbunden (C=O)", "2 am O", "CH₂O (Methanal)"], "PH₃": ["P in der Mitte, mit 3 H verbunden", "1 am P"],
    "H₂S": ["H–S–H", "2 am S"], "CCl₄": ["C in der Mitte, durch Einfachbindungen mit 4 Cl verbunden", "3 an jedem Cl: 4 · 3 = 12"], "C₂H₂": ["H–C≡C–H", "", "C₂H₂ (Ethin)"], "C₂H₄": ["H₂C=CH₂ (jedes C mit 2 H verbunden)", "", "C₂H₄ (Ethen)"] },

  // ── Ternäre Verbindungen (Namen ohne Artikel) ──
  te_q2: n => `Welche Formel hat ${n}?`, te_q3: f => `Wie heißt ${f}?`,
  te_w: n => `Schreibe die Formel für ${n} auf. (Schreibe die tiefgestellten Zahlen normal, zum Beispiel H2O.)`,
  te_el: { S: "Schwefel", N: "Stickstoff", C: "Kohlenstoff", Cl: "Chlor", P: "Phosphor", Br: "Brom",
    Li: "Lithium", Na: "Natrium", K: "Kalium", Be: "Beryllium", Mg: "Magnesium", Ca: "Calcium", B: "Bor", Al: "Aluminium", Si: "Silicium", O: "Sauerstoff", F: "Fluor" },
  te_end: a => ige(a) ? "…ige Säure → …it" : "…säure → …at",
  te_salt_s(ci, ai, acid, poly, raw, g, f, nc, qc, na, qa) {
    const head = poly ? `Ionen: ${ci} und ${ai}${acid ? ` (aus ${dat(acid)}: ${this.te_end(acid)})` : " (Hydroxid)"}. Die Ladungszahlen werden über Kreuz als Indizes geschrieben` : `Oxidationszahlen: ${ci} und ${ai}. Man schreibt sie ohne Vorzeichen über Kreuz als Indizes`;
    return `${head}${g > 1 ? `: ${raw}, und kürzt durch ${g}` : ""}: <b>${f}</b>. Probe: ${nc} · (+${qc}) + ${na} · (−${qa}) = 0.`;
  },
  te_acid_s(n, xn, v, a, sub) {
    if (a.three) return `${n}: Phosphor hat die Oxidationszahl +5. Oxid: P₂O₅. Das ist die Ausnahme: Es verbindet sich mit drei Wassermolekülen, P₂O₅ + 3 H₂O → H₆P₂O₈; durch 2 gekürzt: <b>H₃PO₄</b>.`;
    return `${n}: ${xn} hat die Oxidationszahl +${v} (Tabelle der Sauerstoffsäuren). Oxid: ${sub(a.ox)}. Wir addieren ein Wassermolekül und zählen die Atome: ` + (a.raw ? `${sub(a.raw)}; durch 2 gekürzt: <b>${sub(a.f)}</b>.` : `<b>${sub(a.f)}</b>.`);
  },
  te_ox_q: (xn, f) => `Welche Oxidationszahl hat ${xn} in ${f}? (Gib sie mit Vorzeichen an, zum Beispiel +2.)`,
  te_ox_s: (xn, nc, qc, cs, o, v, name) => `Die Oxidationszahl von ${xn} nennen wir x. Die Summe ist null: ${nc > 1 ? nc + " · " : ""}(+${qc}) + x + ${o > 1 ? o + " · " : ""}(−2) = 0, das heißt ${nc * qc} + x − ${2 * o} = 0. Also ist x = ${2 * o} − ${nc * qc} = <b>+${v}</b> (${name}).`,
  te_name_s(f, ci, ai, acid, n, nc, qc, na, qa) { return `${f}: Ionen ${ci} und ${ai}` + (acid ? `; das Anion stammt aus ${dat(acid)} (${this.te_end(acid)})` : " (Hydroxid)") + `. Neutralität: ${nc} · (+${qc}) + ${na} · (−${qa}) = 0. Der Name ist <b>${n}</b>.`; },

  // ── Organische Chemie ──
  hc_q: [n => `Welche Summenformel hat ${n}?`, f => `Wie heißt ${f}?`, n => `Wie viele Wasserstoffatome hat das Alkan mit ${n} ${plural(n, "Kohlenstoffatom", "Kohlenstoffatomen")}?`,
    f => `Ein offenkettiger Kohlenwasserstoff mit höchstens einer Mehrfachbindung hat die Formel ${f}. Zu welcher Art gehört er?`],
  hc_o: ["Alkane (nur Einfachbindungen)", "Alkene (eine Doppelbindung)", "Alkine (eine Dreifachbindung)"],
  hc_s: [(nm, n, t, f, h) => `${nm}: ${["Alkan", "Alken", "Alkin"][t]} mit ${n} ${plural(n, "Kohlenstoffatom", "Kohlenstoffatomen")}, ${["C<sub>n</sub>H<sub>2n+2</sub>", "C<sub>n</sub>H<sub>2n</sub>", "C<sub>n</sub>H<sub>2n−2</sub>"][t]}: ${["2 · " + n + " + 2", "2 · " + n, "2 · " + n + " − 2"][t]} = ${h} Wasserstoffatome, <b>${f}</b>.`,
    (f, why, nm) => `${f}: ${why} → <b>${nm}</b>.`, (n, r) => `C<sub>n</sub>H<sub>2n+2</sub>: 2 · ${n} + 2 = <b>${r}</b>`,
    (n, a, h, t) => `Ein Alkan mit ${n} Kohlenstoffatomen hätte 2 · ${n} + 2 = ${a} Wasserstoffatome. Hier sind es ${h}: ` + [`Es fehlt keines, also ist es ein <b>Alkan</b>.`, `Es fehlen 2, das bedeutet eine Doppelbindung: Es ist ein <b>Alken</b>.`, `Es fehlen 4, das bedeutet eine Dreifachbindung: Es ist ein <b>Alkin</b>.`][t]],
  // unverzweigte Ketten: [Halbstrukturformel, Name, falsche Namen, Begründung]
  hc_lin: [["CH₃–CH₂–CH₂–CH₃", "Butan", ["But-1-en", "Propan", "Pentan"], "4 Kohlenstoffatome (But-), nur Einfachbindungen"],
    ["CH₂=CH–CH₃", "Propen", ["Propan", "Propin", "Prop-2-en"], "3 Kohlenstoffatome (Prop-) und eine Doppelbindung; sie kann nur am C-Atom 1 beginnen, also braucht man keinen Lokanten"],
    ["CH≡C–CH₃", "Propin", ["Propen", "Propan", "Prop-2-in"], "3 Kohlenstoffatome (Prop-) und eine Dreifachbindung am C-Atom 1"],
    ["CH₂=CH–CH₂–CH₃", "But-1-en", ["But-2-en", "But-3-en", "Butan"], "4 Kohlenstoffatome und eine Doppelbindung; von links nummeriert, beginnt sie am C-Atom 1"],
    ["CH₃–CH₂–CH=CH₂", "But-1-en", ["But-3-en", "But-2-en", "Butan"], "4 Kohlenstoffatome und eine Doppelbindung; von rechts nummeriert, vom näheren Ende aus, beginnt sie am C-Atom 1 (den Namen But-3-en gibt es nicht)"],
    ["CH₃–CH=CH–CH₃", "But-2-en", ["But-1-en", "But-3-en", "But-2-in"], "4 Kohlenstoffatome und eine Doppelbindung, die am C-Atom 2 beginnt"],
    ["CH₃–CH=CH–CH₂–CH₃", "Pent-2-en", ["Pent-3-en", "Pent-1-en", "Pent-2-in"], "5 Kohlenstoffatome und eine Doppelbindung; von links nummeriert, vom näheren Ende aus, beginnt sie am C-Atom 2"],
    ["CH≡C–CH₂–CH₃", "But-1-in", ["But-2-in", "But-1-en", "Butan"], "4 Kohlenstoffatome und eine Dreifachbindung am C-Atom 1"],
    ["CH₃–C≡C–CH₃", "But-2-in", ["But-1-in", "But-2-en", "Butan"], "4 Kohlenstoffatome und eine Dreifachbindung, die am C-Atom 2 beginnt"],
    ["CH₃–CH₂–CH₂–C≡CH", "Pent-1-in", ["Pent-4-in", "Pent-1-en", "Pentan"], "5 Kohlenstoffatome und eine Dreifachbindung; von rechts nummeriert, vom näheren Ende aus, beginnt sie am C-Atom 1"],
    ["CH₃–CH₂–CH₂–CH₂–CH₃", "Pentan", ["Pent-1-en", "Butan", "Hexan"], "5 Kohlenstoffatome (Pent-), nur Einfachbindungen"],
    ["CH₂=CH–CH₂–CH₂–CH₂–CH₃", "Hex-1-en", ["Hex-2-en", "Hex-5-en", "Hexan"], "6 Kohlenstoffatome (Hex-) und eine Doppelbindung am C-Atom 1"],
    ["CH₃–CH₂–CH=CH–CH₂–CH₃", "Hex-3-en", ["Hex-2-en", "Hex-4-en", "Hexan"], "6 Kohlenstoffatome und eine Doppelbindung, die am C-Atom 3 beginnt (von beiden Enden aus gleich)"]],
  // verzweigte Ketten: [Formel, Name, falsche Namen, Begründung]
  hc_ram: [["CH₃–CH(CH₃)–CH₃", "2-Methylpropan", ["Butan", "1-Methylpropan", "2-Methylbutan"], "Die längste Kette hat 3 Kohlenstoffatome (Propan), mit einem Methylrest am C-Atom 2; insgesamt sind es 4 C wie beim Butan: Die beiden sind Isomere"],
    ["CH₃–CH(CH₃)–CH₂–CH₃", "2-Methylbutan", ["3-Methylbutan", "Pentan", "2-Methylpropan"], "Die längste Kette hat 4 Kohlenstoffatome (Butan); nummeriert man von dem Ende aus, das der Verzweigung näher ist, sitzt der Methylrest am C-Atom 2"],
    ["CH₃–CH₂–CH(CH₃)–CH₃", "2-Methylbutan", ["3-Methylbutan", "Pentan", "2-Ethylpropan"], "Die längste Kette hat 4 Kohlenstoffatome; von rechts nummeriert, von dem Ende aus, das der Verzweigung näher ist, sitzt der Methylrest am C-Atom 2 (nicht 3)"],
    ["CH₃–CH(CH₃)–CH₂–CH₂–CH₃", "2-Methylpentan", ["4-Methylpentan", "Hexan", "2-Methylbutan"], "Die längste Kette hat 5 Kohlenstoffatome (Pentan), mit dem Methylrest am C-Atom 2"],
    ["CH₃–CH₂–CH(CH₃)–CH₂–CH₃", "3-Methylpentan", ["2-Methylpentan", "Hexan", "3-Ethylbutan"], "Die längste Kette hat 5 Kohlenstoffatome (Pentan); der Methylrest sitzt von beiden Enden aus am C-Atom 3"],
    ["CH₃–CH(CH₂–CH₃)–CH₃", "2-Methylbutan", ["2-Ethylpropan", "Pentan", "3-Methylbutan"], "Vorsicht, die längste Kette ist nicht die waagerechte: Über die Verzweigung sind es 4 Kohlenstoffatome (Butan), mit einem Methylrest am C-Atom 2"],
    ["CH₃–CH(CH₂–CH₃)–CH₂–CH₂–CH₃", "3-Methylhexan", ["2-Ethylpentan", "Heptan", "4-Methylhexan"], "Vorsicht, die längste Kette geht über die Verzweigung: 6 Kohlenstoffatome (Hexan), mit einem Methylrest am C-Atom 3"]],

  // ── Reaktionen ──
  rx_q: (eq, w) => `${eq}<br>Welches Teilchen oder welcher Stoff wird hier ${w ? "reduziert (nimmt Elektronen auf)" : "oxidiert (gibt Elektronen ab)"}?`,
  rx_s: (sx, sr) => `${sx}: Dabei werden Elektronen abgegeben, das ist die <b>Oxidation</b>. ${sr}: Dabei werden Elektronen aufgenommen, das ist die <b>Reduktion</b>. Beides passiert gleichzeitig.`,
  // [Gleichung, wird oxidiert, wird reduziert, Erklärung der Oxidation, der Reduktion, Antworten]
  redox: [["Zn + Cu²⁺ → Zn²⁺ + Cu", "Zn", "Cu²⁺", "Aus dem neutralen Atom Zn wird Zn²⁺", "Aus Cu²⁺ wird Cu", ["Zn", "Cu²⁺", "Zn²⁺"]],
    ["Fe + Cu²⁺ → Fe²⁺ + Cu", "Fe", "Cu²⁺", "Aus dem neutralen Atom Fe wird Fe²⁺", "Aus Cu²⁺ wird Cu", ["Fe", "Cu²⁺", "Cu"]],
    ["Mg + 2 H⁺ → Mg²⁺ + H₂", "Mg", "H⁺", "Aus Mg wird Mg²⁺", "Aus je zwei H⁺ wird H₂, ohne Ladung", ["Mg", "H⁺", "Mg²⁺"]],
    ["2 Mg + O₂ → 2 MgO", "Mg", "O₂", "Aus Mg wird Mg²⁺ (im MgO)", "Aus O₂ wird O²⁻", ["Mg", "O₂", "MgO"]],
    ["Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag", "Cu", "Ag⁺", "Aus dem neutralen Atom Cu wird Cu²⁺", "Aus jedem Ag⁺ wird Ag", ["Cu", "Ag⁺", "Ag"]],
    ["Zn + 2 H⁺ → Zn²⁺ + H₂", "Zn", "H⁺", "Aus Zn wird Zn²⁺", "Aus je zwei H⁺ wird H₂", ["Zn", "H⁺", "Zn²⁺"]],
    ["2 Na + Cl₂ → 2 NaCl", "Na", "Cl₂", "Aus Na wird Na⁺ (im NaCl)", "Aus Cl₂ wird Cl⁻", ["Na", "Cl₂", "NaCl"]],
    ["4 Fe + 3 O₂ → 2 Fe₂O₃", "Fe", "O₂", "Aus Fe wird Fe³⁺ (im Oxid)", "Aus O₂ wird O²⁻", ["Fe", "O₂", "Fe₂O₃"]]],
  cb_mol: (m, M, n, f) => `Stoffmenge von ${f}: n = ${m} / ${M} = ${n} mol. `,
  cb_q: [(eq, nm, m) => `${eq}<br>Wie viel Gramm CO₂ entstehen beim Verbrennen von ${m} g ${nm}? (M(CO₂) = 44 g/mol)`,
    (nm, f, m, dh) => `Für die Verbrennung von ${nm} (${f}) gilt ΔH = −${dh} kJ pro Mol. Wie viel Kilojoule werden beim Verbrennen von ${m} g frei?`,
    (eq, nm, m) => `${eq}<br>Wie viel Gramm Wasser entstehen beim Verbrennen von ${m} g ${nm}? (M(H₂O) = 18 g/mol)`],
  cb_s: [(n, cc, nC, r, f, two) => `Aus jedem Mol ${f} ${cc === 1 ? "wird" : "werden"} ${cc} mol CO₂${two ? ` (in der Gleichung steht vor ${f} eine 2: ${2 * cc} geteilt durch 2)` : ""}: ${n} · ${cc} = ${nC} mol CO₂. Masse: ${nC} · 44 = <b>${r} g</b> (mehr als die Masse des Brennstoffs, denn der Sauerstoff aus der Luft kommt dazu).`,
    (n, dh, r) => `Jedes Mol gibt ${dh} kJ ab: Q = ${n} · ${dh} = <b>${r} kJ</b> werden frei.`,
    (n, ch, nW, r, f, two) => `Aus jedem Mol ${f} werden ${ch} mol H₂O${two ? ` (in der Gleichung steht vor ${f} eine 2: ${2 * ch} geteilt durch 2)` : ""}: ${n} · ${ch} = ${nW} mol Wasser. Masse: ${nW} · 18 = <b>${r} g</b>.`],
  cu_q: [L => `Eine Spektrallinie hat die Wellenlänge λ = ${L} nm. Welche Energie hat jedes Photon (in Joule)? (h = 6,63 · 10⁻³⁴ J·s; c = 3 · 10⁸ m/s) Schreibe das Ergebnis in wissenschaftlicher Schreibweise, a · 10<sup>b</sup> mit a zwischen 1 und 10.`,
    s => `Wie viele Elektronen passen höchstens in die Unterschale ${s}?`,
    n => `Wie viele Elektronen passen höchstens in das Niveau n = ${n}?`,
    (a, b) => `Welches Photon hat mehr Energie: eines mit ${a} nm oder eines mit ${b} nm?`],
  cu_o: L => `Das mit ${L} nm`, cu_o3: "Beide haben gleich viel Energie",
  cu_s: [(L, lm, q, fm, p, a) => `Wir rechnen nm in Meter um: λ = ${L} · 10⁻⁹ m = ${lm} · 10⁻⁷ m. Frequenz, f = c / λ, Zahlen und Zehnerpotenzen getrennt: 3 / ${lm} = ${q} und 10⁸ / 10⁻⁷ = 10¹⁵; f = ${q} · 10¹⁵ = ${fm} · 10¹⁴ Hz. Energie, E = h · f: 6,63 · ${fm} = ${p} und 10⁻³⁴ · 10¹⁴ = 10⁻²⁰, also E = ${p} · 10⁻²⁰ = <b>${a} · 10⁻¹⁹ J</b>`,
    (s, l, o, r) => `Eine ${l}-Unterschale hat ${o} ${plural(o, "Orbital", "Orbitale")} mit jeweils höchstens 2 Elektronen: ${o} · 2 = <b>${r}</b>`,
    (n, subs, os, no, r) => `Das Niveau ${n} hat ${n === 1 ? "eine Unterschale" : n + " Unterschalen"}: ${subs}. Orbitale: ${os}${n > 1 ? " = " + no : ""}. Elektronen: ${no} · 2 = <b>${r}</b> (das ist 2n² = 2 · ${n}² = ${r})`,
    (w, o) => `<b>Das mit ${w} nm</b>: Eine kleinere Wellenlänge bedeutet eine größere Frequenz (f = c / λ) und wegen E = h · f mehr Energie als bei ${o} nm.`],

  // ── Banken ──
  cuantico: {
    q: x => `„${cap(x)}.“ Wozu passt diese Aussage am besten?`,
    cats: ["Bohr’sches Atommodell", "Quantenmechanisches Atommodell", "Spektren der Atome"],
    why: ["Bohr: Kreisbahnen mit gequantelter Energie.", "Orbitale: Bereiche großer Wahrscheinlichkeit, mit Unterschalen s, p, d und f.", "Jedes Element sendet Licht ganz bestimmter Farben aus oder absorbiert es."],
    items: [["die Elektronen kreisen auf festen Kreisbahnen", 0], ["dieses Modell erklärte als erstes das Spektrum des Wasserstoffs (1913)", 0], ["springt das Elektron von einer Bahn auf eine andere, sendet es ein Photon aus oder absorbiert eines", 0],
      ["ein Orbital ist der Bereich, in dem man das Elektron mit großer Wahrscheinlichkeit findet", 1], ["es gibt die Unterschalen s, p, d und f", 1], ["in ein Orbital passen höchstens zwei Elektronen", 1], ["Ort und Geschwindigkeit des Elektrons kann man nicht gleichzeitig genau kennen", 1],
      ["jedes Element hat eine Art Strichcode aus farbigen Linien", 2], ["das Licht eines Sterns verrät, woraus er besteht", 2], ["so wurde das Helium in der Sonne entdeckt", 2]],
    find: null,
  },
  enlace: {
    q: x => `${cap(x)}: Was für ein Stoff ist das?`,
    cats: ["Ionenverbindung", "Molekülstoff", "Stoff mit Atomgitter", "Metall"],
    why: ["Ionengitter: hart, spröde, hohe Schmelztemperatur; leitet gelöst oder geschmolzen.", "Einzelne Moleküle: niedrige Schmelztemperatur, leitet nicht.", "Riesiges Gitter aus Atomen, die durch Atombindungen verbunden sind: sehr hohe Schmelztemperatur und fast immer extrem hart.", "Gitter aus Kationen mit frei beweglichen Elektronen: leitet und lässt sich verformen."],
    items: [["Natriumchlorid (NaCl)", 0], ["Magnesiumoxid (MgO)", 0], ["Calciumfluorid (CaF₂)", 0], ["ein spröder Feststoff, der geschmolzen leitet, aber nicht im festen Zustand", 0],
      ["Wasser (H₂O)", 1], ["Methan (CH₄)", 1], ["Iod (I₂)", 1], ["Zucker (Saccharose)", 1], ["ein Gas, das bei −162 °C siedet und auch flüssig nicht leitet", 1],
      ["Diamant", 2], ["Quarz (SiO₂)", 2], ["Graphit", 2, "Atomgitter in Schichten: Jedes Kohlenstoffatom ist mit drei anderen verbunden, und die Schichten gleiten aneinander vorbei (deshalb ist Graphit weich, und der Bleistift schreibt); er leitet den elektrischen Strom und schmilzt erst bei über 3500 °C."], ["ein extrem harter Feststoff, der erst bei über 1500 °C schmilzt und auch dann nicht leitet", 2],
      ["Kupfer", 3], ["Aluminium", 3], ["Gold", 3], ["ein glänzender Feststoff, den man zu Drähten ziehen kann", 3]],
    find: null,
  },
  intermol: {
    q: x => `${cap(x)}: Welche zwischenmolekularen Kräfte sind hier kennzeichnend?`,
    cats: ["Nur London-Kräfte", "Dipol-Dipol-Kräfte", "Wasserstoffbrücken"],
    why: ["Unpolare Moleküle: Es gibt nur kurzzeitige Dipole.", "Polare Moleküle, in denen kein H an F, O oder N gebunden ist.", "Ein H-Atom ist an F, O oder N gebunden und wird vom F-, O- oder N-Atom eines anderen Moleküls (oder eines anderen Strangs) angezogen."],
    items: [["Methan (CH₄)", 0], ["Stickstoff (N₂)", 0], ["Iod (I₂)", 0], ["Kohlenstoffdioxid (CO₂)", 0], ["Octan (C₈H₁₈), ein Bestandteil von Benzin", 0],
      ["Chlorwasserstoff (HCl)", 1], ["Schwefelwasserstoff (H₂S)", 1], ["Aceton (CH₃–CO–CH₃, mit einem O, an das kein H gebunden ist)", 1],
      ["Wasser (H₂O)", 2], ["Ammoniak (NH₃)", 2], ["Ethanol (CH₃–CH₂OH)", 2], ["Fluorwasserstoff (HF)", 2], ["die Anziehung zwischen den beiden Strängen der DNA", 2]],
    find: null,
  },
  fu_q: f => `Wie heißt ${f}?`,
  fu_pre: ["", "Meth", "Eth", "Prop", "But", "Pent"],
  fu_s(f, n, fam, loc, nm) {
    const d = [`Gruppe –OH${loc ? ` am C-Atom ${loc}` : ""}: Alkohol, Endung -ol`, "Gruppe –CHO am Ende der Kette (ihr C-Atom zählt mit): Aldehyd, Endung -al",
      `C=O innerhalb der Kette${loc ? `, am C-Atom ${loc}` : ""}: Keton, Endung -on`, "Gruppe –COOH (ihr C-Atom zählt mit): Carbonsäure, Endung -säure", "", "Gruppe –NH₂: Amin, Endung -amin"][fam];
    return `${f}: ${C(n)} (${this.fu_pre[n]}-); ${d}. Name: <b>${nm}</b>.`;
  },
  fu_eq: (a, on) => `Welcher Ester entsteht aus ${a}ansäure und ${on}?`,
  fu_es: (a, on, o, ok) => `Säure + Alkohol → Ester + Wasser. Zuerst kommt der Name der Säure (<b>${a}ansäure</b>), dann der Alkylrest des Alkohols (${on}: <b>${o.toLowerCase()}yl</b>) und am Schluss „ester“: <b>${ok}</b>.`,
  funcional: {
    q: x => `${x}: Zu welcher Stoffklasse gehört das?`,
    cats: ["Alkohole", "Aldehyde", "Ketone", "Carbonsäuren", "Ester", "Amine"],
    why: ["Gruppe –OH.", "Gruppe –CHO am Ende der Kette.", "Gruppe C=O innerhalb der Kette.", "Gruppe –COOH.", "Gruppe –COO– (aus einer Säure und einem Alkohol).", "Gruppe –NH₂."],
    items: [["CH₃–CH₂OH", 0], ["CH₃OH", 0], ["CH₃–CHOH–CH₃", 0], ["CH₃–CH₂–CH₂OH", 0], ["HCHO", 1], ["CH₃–CHO", 1], ["CH₃–CH₂–CHO", 1],
      ["CH₃–CO–CH₃", 2], ["CH₃–CO–CH₂–CH₃", 2], ["CH₃–CH₂–CO–CH₂–CH₃", 2], ["HCOOH", 3], ["CH₃–COOH", 3], ["CH₃–CH₂–COOH", 3],
      ["CH₃–COO–CH₂–CH₃", 4], ["HCOO–CH₃", 4], ["CH₃–COO–CH₃", 4], ["Der Hauptbestandteil von Fetten und Ölen", 4], ["CH₃–NH₂", 5], ["CH₃–CH₂–NH₂", 5]],
    find: null,
  },
  tiporeac: {
    q: x => `${cap(x)}: Um welche Art von Reaktion geht es?`,
    cats: ["Verbrennung", "Neutralisation", "Redoxreaktion in einer Batterie, bei einer Elektrolyse oder bei Korrosion"],
    why: ["Ein Brennstoff reagiert mit Sauerstoff und gibt Energie ab (auch das ist eine Redoxreaktion, aber man nennt sie Verbrennung).", "Eine Säure und eine Base reagieren zu Salz und Wasser.", "Elektronen werden übertragen."],
    // Neutralisation nur mit Hydroxiden: Natriumhydrogencarbonat ist im Kurs ein Salz, keine Base
    items: [["das Erdgas (Methan) in der Flamme eines Gasherds", 0], ["CH₄ + 2 O₂ → CO₂ + 2 H₂O", 0], ["das Benzin in einem Motor", 0], ["eine brennende Kerze", 0],
      ["HCl + NaOH → NaCl + H₂O", 1], ["ein Mittel gegen Sodbrennen mit Magnesiumhydroxid", 1], ["gelöschter Kalk, Ca(OH)₂, auf einem zu sauren Boden", 1], ["Natronlauge im sauren Abwasser einer Fabrik", 1],
      ["eine Batterie, die Strom liefert", 2], ["Eisen, das rostet", 2], ["die Gewinnung von Aluminium mit elektrischem Strom", 2], ["Zn + Cu²⁺ → Zn²⁺ + Cu", 2],
      ["Kupfer, das sich aus einer blauen Kupfer(II)-sulfat-Lösung auf einem Eisennagel absetzt", 2], ["das Verchromen eines Wasserhahns mit elektrischem Strom", 2], ["der Akku eines Handys beim Entladen", 2]],
    find: null,
  },

  // ── Daten, die der Code braucht ──
  // funktionelle Gruppen (gen FUNC, gleiche Reihenfolge): [Name, falsche Namen]
  fu_nm: [["Propansäure", ["Propanal", "Propanon", "Propan-1-ol"]],
    ["Butansäure", ["Butanal", "Butanon", "Propansäure"]],
    ["Propanal", ["Propanon", "Propansäure", "Propan-1-ol"]],
    ["Butanal", ["Butanon", "Butansäure", "Propanal"]],
    ["Propanon", ["Propanal", "Propan-2-ol", "Propansäure"]],
    ["Butanon", ["Butanal", "Butan-2-ol", "Butansäure"]],
    ["Pentan-2-on", ["Pentan-3-on", "Pentanal", "Pentan-2-ol"]],
    ["Pentan-3-on", ["Pentan-2-on", "Pentanal", "Pentan-3-ol"]],
    ["Propan-1-ol", ["Propan-2-ol", "Propanal", "Propanon"]],
    ["Propan-2-ol", ["Propan-1-ol", "Propanon", "Propanal"]],
    ["Butan-1-ol", ["Butan-2-ol", "Butanal", "Butansäure"]],
    ["Butan-2-ol", ["Butan-1-ol", "Butanon", "Butanal"]],
    ["Methansäure", ["Methanal", "Ethansäure", "Methanol"]],
    ["Ethansäure", ["Ethanal", "Methansäure", "Ethanol"]],
    ["Ethanol", ["Ethanal", "Methanol", "Ethansäure"]],
    ["Methanal", ["Methanol", "Methansäure", "Ethanal"]],
    ["Methylamin", ["Ethylamin", "Methanol", "Methanal"]],
    ["Ethylamin", ["Methylamin", "Ethanol", "Ethanal"]]],
  fu_alc: { 1: "Methanol", 2: "Ethanol", 3: "Propan-1-ol", 5: "Pentan-1-ol" },
  fu_ester: (a, o) => `${S.fu_pre[a]}ansäure${S.fu_pre[o].toLowerCase()}ylester`,   // Ethansäuremethylester
  cb_nm: ["Methan", "Propan", "Butan", "Ethanol", "Octan", "Wasserstoff"],
  // [Größe mit Artikel, Dimension, Definition (steht in der Frage), Rechenweg]
  di_dims: [["die Geschwindigkeit", "L·T⁻¹", "Weg / Zeit", "L / T"],
    ["die Beschleunigung", "L·T⁻²", "Geschwindigkeit / Zeit", "L·T⁻¹ / T"],
    ["die Kraft", "M·L·T⁻²", "Masse · Beschleunigung", "M · L·T⁻²"],
    ["die Energie", "M·L²·T⁻²", "Kraft · Weg", "M·L·T⁻² · L"],
    ["die Leistung", "M·L²·T⁻³", "Energie / Zeit", "M·L²·T⁻² / T"],
    ["der Druck", "M·L⁻¹·T⁻²", "Kraft / Fläche", "M·L·T⁻² / L²"],
    ["die Dichte", "M·L⁻³", "Masse / Volumen", "M / L³"],
    ["das Volumen", "L³", "Länge · Länge · Länge", "L · L · L"],
    ["die Frequenz", "T⁻¹", "1 / Periodendauer; die Periodendauer ist eine Zeit", "1 / T"],
    ["die Fläche", "L²", "Länge · Länge", "L · L"]],
  // Dimensionsrichtig? [Formel, ja/nein, Dimension der linken Seite, der rechten]
  di_homog: [["x = v · t", 1, "L", "L·T⁻¹ · T = L"],
    ["x = v · t²", 0, "L", "L·T⁻¹ · T² = L·T"],
    ["v = a · t", 1, "L·T⁻¹", "L·T⁻² · T = L·T⁻¹"],
    ["v = a / t", 0, "L·T⁻¹", "L·T⁻² / T = L·T⁻³"],
    ["x = ½ · a · t²", 1, "L", "L·T⁻² · T² = L (½ hat keine Dimension)"],
    ["x = a · t", 0, "L", "L·T⁻² · T = L·T⁻¹ (eine Geschwindigkeit)"],
    ["v² = 2 · a · x", 1, "L²·T⁻²", "L·T⁻² · L = L²·T⁻²"],
    ["v = 2 · a · x", 0, "L·T⁻¹", "L·T⁻² · L = L²·T⁻²"],
    ["F = m · a", 1, "M·L·T⁻²", "M · L·T⁻² = M·L·T⁻²"],
    ["F = m · v", 0, "M·L·T⁻²", "M · L·T⁻¹ = M·L·T⁻¹"],
    ["E = m · g · h", 1, "M·L²·T⁻²", "M · L·T⁻² · L = M·L²·T⁻²"],
    ["E = m · g", 0, "M·L²·T⁻²", "M · L·T⁻² = M·L·T⁻² (eine Kraft)"],
    ["t = s / v (s: Weg)", 1, "T", "L / (L·T⁻¹) = T"],
    ["t = v / s (s: Weg)", 0, "T", "L·T⁻¹ / L = T⁻¹"],
    ["v = √(2 · g · h)", 1, "L·T⁻¹", "√(L·T⁻² · L) = √(L²·T⁻²) = L·T⁻¹"],
    ["E = ½ · m · v", 0, "M·L²·T⁻²", "M · L·T⁻¹ = M·L·T⁻¹"],
    ["a = v / t", 1, "L·T⁻²", "L·T⁻¹ / T = L·T⁻²"],
    ["x = x₀ + v · t", 1, "L", "L + L·T⁻¹ · T = L + L (jeder Summand: L)"],
    ["x = x₀ + v", 0, "L", "L + L·T⁻¹: Das kann man nicht addieren"],
    ["E = ½ · m · v²", 1, "M·L²·T⁻²", "M · (L·T⁻¹)² = M·L²·T⁻²"],
    ["p = F · A", 0, "M·L⁻¹·T⁻² (Druck)", "M·L·T⁻² · L² = M·L³·T⁻²"]],
  co_el: { 1: "Wasserstoff", 3: "Lithium", 4: "Beryllium", 5: "Bor", 6: "Kohlenstoff", 7: "Stickstoff", 8: "Sauerstoff", 9: "Fluor", 10: "Neon", 11: "Natrium", 12: "Magnesium", 13: "Aluminium", 14: "Silicium", 15: "Phosphor", 16: "Schwefel", 17: "Chlor", 18: "Argon", 19: "Kalium", 20: "Calcium", 21: "Scandium", 22: "Titan", 26: "Eisen", 28: "Nickel", 30: "Zink", 31: "Gallium", 33: "Arsen", 34: "Selen", 35: "Brom", 36: "Krypton" },
  // Verbindungen von SALT (gen, gleiche Reihenfolge): [Name, Säure, aus der das Anion stammt (oder ""), falsche Namen (oder null)]
  te_sn: [["Natriumhydroxid", "", null],
    ["Kaliumhydroxid", "", null],
    ["Calciumhydroxid", "", null],
    ["Magnesiumhydroxid", "", null],
    ["Aluminiumhydroxid", "", null],
    ["Eisen(III)-hydroxid", "", ["Eisen(II)-hydroxid", "Eisen(III)-oxid", "Eisen(III)-hydrid"]],
    ["Eisen(II)-hydroxid", "", ["Eisen(III)-hydroxid", "Eisen(II)-oxid", "Eisen(II)-hydrid"]],
    ["Kupfer(II)-hydroxid", "", ["Kupfer(I)-hydroxid", "Kupfer(II)-oxid", "Kupfer(II)-hydrid"]],
    ["Natriumsulfat", "Schwefelsäure", ["Natriumsulfit", "Natriumsulfid", "Natriumthiosulfat"]],
    ["Natriumsulfit", "Schweflige Säure", ["Natriumsulfat", "Natriumsulfid", "Natriumthiosulfat"]],
    ["Kupfer(II)-sulfat", "Schwefelsäure", ["Kupfer(I)-sulfat", "Kupfer(II)-sulfit", "Kupfer(II)-sulfid"]],
    ["Aluminiumsulfat", "Schwefelsäure", ["Aluminiumsulfit", "Aluminiumsulfid", "Aluminiumthiosulfat"]],
    ["Eisen(III)-sulfat", "Schwefelsäure", ["Eisen(II)-sulfat", "Eisen(III)-sulfit", "Eisen(III)-sulfid"]],
    ["Eisen(II)-sulfat", "Schwefelsäure", ["Eisen(III)-sulfat", "Eisen(II)-sulfit", "Eisen(II)-sulfid"]],
    ["Kaliumnitrat", "Salpetersäure", ["Kaliumnitrit", "Kaliumnitrid", "Kaliumpernitrat"]],
    ["Kaliumnitrit", "Salpetrige Säure", ["Kaliumnitrat", "Kaliumnitrid", "Kaliumhyponitrit"]],
    ["Calciumnitrat", "Salpetersäure", ["Calciumnitrit", "Calciumnitrid", "Calciumpernitrat"]],
    ["Silbernitrat", "Salpetersäure", ["Silbernitrit", "Silbernitrid", "Silberhyponitrit"]],
    ["Calciumcarbonat", "Kohlensäure", ["Calciumcarbonit", "Calciumcarbid", "Calciumpercarbonat"]],
    ["Natriumcarbonat", "Kohlensäure", ["Natriumcarbonit", "Natriumcarbid", "Natriumpercarbonat"]],
    ["Calciumphosphat", "Phosphorsäure", ["Calciumphosphit", "Calciumphosphid", "Calciumhypophosphit"]],
    ["Natriumhypochlorit", "Hypochlorige Säure", ["Natriumchlorit", "Natriumchlorat", "Natriumchlorid"]],
    ["Kaliumperchlorat", "Perchlorsäure", ["Kaliumchlorat", "Kaliumchlorit", "Kaliumchlorid"]],
    ["Magnesiumchlorat", "Chlorsäure", ["Magnesiumchlorit", "Magnesiumperchlorat", "Magnesiumchlorid"]],
    ["Aluminiumoxid", "", null],
    ["Eisen(III)-oxid", "", null],
    ["Magnesiumoxid", "", null],
    ["Blei(IV)-oxid", "", null],
    ["Calciumchlorid", "", null],
    ["Eisen(III)-chlorid", "", null],
    ["Natriumsulfid", "", null]],
  // Sauerstoffsäuren von ACID (gen, gleiche Reihenfolge): [Name, falsche Namen]
  te_an: [["Schwefelsäure", ["Schweflige Säure", "Thioschwefelsäure", "Schwefelwasserstoffsäure"]],
    ["Schweflige Säure", ["Schwefelsäure", "Thioschwefelsäure", "Schwefelwasserstoffsäure"]],
    ["Salpetersäure", ["Salpetrige Säure", "Hyposalpetrige Säure", "Persalpetersäure"]],
    ["Salpetrige Säure", ["Salpetersäure", "Hyposalpetrige Säure", "Persalpetersäure"]],
    ["Kohlensäure", ["Kohlige Säure", "Perkohlensäure", "Hypokohlige Säure"]],
    ["Phosphorsäure", ["Phosphorige Säure", "Hypophosphorige Säure", "Perphosphorsäure"]],
    ["Perchlorsäure", ["Chlorsäure", "Chlorige Säure", "Hypochlorige Säure"]],
    ["Chlorsäure", ["Perchlorsäure", "Chlorige Säure", "Hypochlorige Säure"]],
    ["Chlorige Säure", ["Chlorsäure", "Hypochlorige Säure", "Perchlorsäure"]],
    ["Hypochlorige Säure", ["Chlorige Säure", "Salzsäure", "Perchlorsäure"]],
    ["Bromsäure", ["Perbromsäure", "Bromige Säure", "Hypobromige Säure"]]],
  hc_pre: ["Meth", "Eth", "Prop", "But", "Pent", "Hex", "Hept", "Oct"],
  hc_nm: (n, t) => S.hc_pre[n - 1] + ["an", "en", "in"][t],   // Alkan, Alken oder Alkin mit n C-Atomen (ohne Lokant)
  dz_dir: [["Osten", "Norden"], ["Norden", "Westen"], ["Westen", "Süden"], ["Süden", "Osten"]],
  nw_coh: ["Eine Wasserrakete", "Eine Modellrakete", "Eine kleine Rakete", "Eine Rakete"],
  nw_astro: ["dem Mond", "dem Mars", "dem Jupiter", "der Venus"],   // Dativ: «auf dem Mond»
  gv_nm: ["Der Merkur", "Die Venus", "Der Mars", "Der Zwergplanet Ceres", "Der Jupiter", "Der Saturn", "Ein Asteroid"],
  liq: ["Wasser", "Meerwasser", "Öl", "Ethanol", "Süßwasser", "Quecksilber"],
  em_mat: ["Aluminium", "Eisen", "Kupfer", "Blei", "Gold", "Glas", "Silber"],
  // [Gegenstand im Akkusativ, Länge (m), Breite (m)]
  at_obj: [["ein Fenster", 1, 1.2], ["ein Fenster", 0.8, 1], ["eine Tischplatte", 1, 0.8], ["eine Tür", 0.8, 2], ["ein DIN-A4-Blatt", 0.21, 0.297], ["das Display eines Handys", 0.07, 0.15], ["einen Küchentisch", 1.2, 0.8], ["ein aufgeschlagenes Buch", 0.3, 0.2]],
  // Geräte im Haushalt: [Name, Leistung (W), Stunden am Tag]
  tr_apar: [["Ein Backofen", 2000, 0.75],
    ["Eine LED-Lampe", 10, 5],
    ["Eine Glühlampe", 60, 5],
    ["Ein kleiner Server", 150, 24],
    ["Ein Heizlüfter", 1500, 3],
    ["Ein Fernseher", 100, 4],
    ["Ein Computer", 200, 3],
    ["Eine Waschmaschine", 2000, 1],
    ["Ein Föhn", 1800, 0.25],
    ["Eine Klimaanlage", 1200, 6]],
});
// ── Letzter Schliff der ganzen Aufgabe (gen/fq10.js ruft S.fq10.post nach dem Runden auf) ──
// Kein DE.wrap(S): fin sucht die Zahlen in der Lösung, und dort dürfen vorher weder U+00A0 noch Ziffernlücken stehen.
// DE.tidy: 12 500 und U+00A0 vor cm, kg, N, J, mol, Pa, °C, %…; UNIT: was dort fehlt; HOCH: Einheiten nach Hochzahlen (10⁻¹⁹ J, 10<sup>−3</sup> mol/L).
const UNIT = /(\d(?:<\/b>)?) (?=(?:atm|mmHg|MHz|n[mN]|rad|U\/min|AE|PS|Jahre)(?![\p{L}\d]))/gu;
const HOCH = /((?:[⁰¹²³⁴⁵⁶⁷⁸⁹]|<\/sup>)(?:<\/b>)?) (?=(?:m[²³]?|kg|s|J|N|Pa|Hz|nN|mol)(?![\p{L}\d²³]))/gu;
const fx = s => DE.tidy(s).replace(UNIT, "$1\u00a0").replace(HOCH, "$1\u00a0");
// gleichwertige Schreibweisen der Einheit, die in der Lösung steht
const SAME = { AE: ["Astronomische Einheiten", "astronomische Einheiten", "Astronomische Einheit"], "rad/s": ["s⁻¹"], Hz: ["s⁻¹"], nN: ["Nanonewton"],
  "mol/L": ["M", "mol·L⁻¹"], Pa: ["N/m²", "N/m2"], J: ["Nm", "N·m"], W: ["J/s"] };
// Einheiten, die man nach dieser Frage auch schreiben würde: «88 g CO2», «50 mL Natronlauge», «4 Astronomische Einheiten», «3,14 s⁻¹»
const alias = it => {
  if (it.opts || it.fields || it.kind === "text") return [];
  const u = [], b = (/<b>[^<]*?\d ?([^<\d]*)<\/b>/.exec(it.sol) || [])[1] || "";
  u.push(...(SAME[b] || []));
  if (b === "m/s²" && /Fallbeschleunigung/.test(it.q)) u.push("N/kg");
  if (/^Wievielmal/.test(it.q)) u.push("mal");
  if (/Milliliter Natronlauge/.test(it.q)) u.push("mL NaOH", "ml NaOH");
  const st = /Wie viel (Gramm|Milliliter) ((?:[A-Z][a-z]?(?:<sub>\d+<\/sub>|[₀-₉])?)+(?![a-zäöüß])|[A-ZÄÖÜ][a-zäöüß]+)/.exec(it.q);
  if (st) {
    const x = st[2].replace(/<[^>]*>/g, "").replace(/[₀-₉]/g, c => "₀₁₂₃₄₅₆₇₈₉".indexOf(c)), y = x.replace(/\d/g, c => "₀₁₂₃₄₅₆₇₈₉"[c]);
    for (const e of st[1] === "Gramm" ? ["g", "Gramm"] : ["mL", "ml", "Milliliter"]) for (const z of new Set([x, y])) u.push(e + " " + z);
  }
  return u;
};
S.post = it => {
  // Oxidationszahl mit Vorzeichen zeigen wie in der Lösung (+6, nicht 6); «6» gilt weiterhin
  if (!it.ansHtml && !it.opts && /mit Vorzeichen an/.test(it.q)) { const m = /<b>([+−]\d+)<\/b>/.exec(it.sol); if (m) it.ansHtml = m[1]; }
  const more = alias(it);
  if (more.length) it.unit = [].concat(it.unit || [], more);
  for (const k of ["q", "sol", "hint", "ansHtml"]) if (typeof it[k] === "string") it[k] = fx(it[k]);
  if (Array.isArray(it.opts)) it.opts = it.opts.map(fx);
  (it.fields || []).forEach(f => { for (const k of ["label", "ansHtml"]) if (typeof f[k] === "string") f[k] = fx(f[k]); });
  return it;
};
})();
