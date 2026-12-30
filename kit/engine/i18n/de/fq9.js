/* WikiAula — Texte und Banken von gen/fq9.js (Physik und Chemie, Klasse 9), auf Deutsch.
   Formelzeichen wie in den Lektionen: e_abs, e_rel (Messabweichung); p, V, T (K), ϑ (°C); β (g/L), w (Massenanteil); s Dehnung;
   v = v₀ + at; F_res, F_G, F_N, F_S; s_R + s_B = s_A; F_el, q, k; U = I · R, R_ges; P = U · I; E_kin, E_pot; Q = m · c · ΔT, ϑ_M;
   η = E_nutz/E_zu. Gasgesetze: p konstant → Gay-Lussac, V konstant → Amontons. Leerzeichen vor Einheiten und Ziffernlücken: S.post am Dateiende. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.fq9 = G.fq9 || {};
const DE = window.WA.I18N.de.gram;
const { qty, plural, times, cap } = DE;
const sg = n => (n < 0 ? "−" + -n : String(n));          // −3 mit typografischem Minus
const par = n => (n < 0 ? `(${sg(n)})` : sg(n));          // in Klammern, wenn negativ
const sub = f => f.replace(/(\d+)/g, "<sub>$1</sub>");
const fach = k => k === 2 ? "doppelt" : times(k);         // doppelt, dreimal, viermal (so groß)
// Große Zahlen aus dem Code ohne Rauschen der Gleitkommazahlen (930000,000000000116 → 930 000)
const ganz = s => { const v = +String(s).replace(/[\s\u00a0\u202f]/g, "").replace(",", "."); return isFinite(v) && v >= 1 ? window.WA.H.n(Math.round(v)) : s; };
const [FG, FN, FS, FEL, FRES] = ["G", "N", "S", "el", "res"].map(x => `F<sub>${x}</sub>`);
const RGES = "R<sub>ges</sub>", EKIN = "E<sub>kin</sub>", EPOT = "E<sub>pot</sub>", TM = "ϑ<sub>M</sub>";
Object.assign(S, {
  mant: "Mantisse",
  expo: "Exponent",

  // ── Messen und Auswerten ──
  un: {
    // Akkusativ: «Schreibe eine Länge von … in …»
    cosas: [["eine Länge", "m"], ["eine Masse", "g"], ["eine Zeit", "s"], ["eine Entfernung", "km"], ["ein Volumen", "L"], ["eine Masse", "kg"]],
    q0: (what, val, u) => `Schreibe ${what} von ${ganz(val)} ${u} in wissenschaftlicher Schreibweise.`,
    s0: (val, m, e, se, u) => `Das Komma rückt um ${Math.abs(e)} ${plural(Math.abs(e), "Stelle", "Stellen")} nach ${e < 0 ? "rechts" : "links"}, bis davor genau eine Ziffer steht, die nicht null ist (${m}). Deshalb ist der Exponent ${e < 0 ? "negativ" : "positiv"}: ${ganz(val)} ${u} = <b>${m} · 10${se} ${u}</b>.`,
    q1m: (a, sp, b, sq) => `Berechne in wissenschaftlicher Schreibweise: (${a} · 10${sp}) · (${b} · 10${sq}).`,
    s1m: (a, b, prod, p, q, ss, m, se, reaj) => `Mantissen: ${a} · ${b} = ${prod}. Zehnerpotenzen: Wir addieren die Exponenten, ${sg(p)} + ${par(q)} = ${sg(p + q)}. ${reaj ? `Das ergibt ${prod} · 10${ss}. Als Mantisse ist ${prod} zu groß, aber ${prod} = ${m} · 10: Wir addieren 1 zum Exponenten und erhalten <b>${m} · 10${se}</b>` : `Ergebnis: <b>${m} · 10${se}</b>`}.`,
    q1d: (a, sp, b, sq) => `Berechne in wissenschaftlicher Schreibweise: (${a} · 10${sp}) : (${b} · 10${sq}).`,
    s1d: (a, b, quo, p, q, ss, m, se, reaj) => `Mantissen: ${a} : ${b} = ${quo}. Zehnerpotenzen: Wir subtrahieren die Exponenten, ${sg(p)} − ${par(q)} = ${sg(p - q)}. ${reaj ? `Das ergibt ${quo} · 10${ss}. Weil ${quo} kleiner als 1 ist, verschieben wir das Komma um eine Stelle nach rechts und subtrahieren 1 vom Exponenten: <b>${m} · 10${se}</b>` : `Ergebnis: <b>${m} · 10${se}</b>`}.`,
    // [Vorsatz, Exponent, Einheit, Name der Einheit, Einheit in der Lösung]
    pref: [["µ", -6, "m", "Meter", "m"], ["n", -9, "m", "Meter", "m"], ["k", 3, "m", "Meter", "m"], ["M", 6, "W", "Watt", "W"], ["G", 9, "B", "Byte", "Byte"], ["m", -3, "g", "Gramm", "g"],
      ["µ", -6, "s", "Sekunden", "s"], ["G", 9, "W", "Watt", "W"], ["n", -9, "s", "Sekunden", "s"], ["µ", -6, "g", "Gramm", "g"]],
    q2: (tgt, v, pu, un) => `Rechne ${v} ${pu} in ${un} um und schreibe das Ergebnis in wissenschaftlicher Schreibweise.`,
    s2: (pu, spe, v, u, un, vm, sve, hasVe, m, se) => { const w = u === "B" ? "Byte" : u; return `1 ${pu} = 10${spe} ${w}, also ${v} ${pu} = ${hasVe ? `${v} · 10${spe} ${w} = ${vm} · 10${sve} · 10${spe} ${w} = <b>${m} · 10${se} ${w}</b> (die Exponenten werden addiert)` : `<b>${m} · 10${se} ${w}</b>`}.`; },
    q3: [v => `Ein Auto fährt mit ${v} km/h. Wie viele Meter pro Sekunde sind das?`, v => `Ein Tier läuft mit ${v} m/s. Wie viele Kilometer pro Stunde sind das?`,
      (mat, d) => `Die Dichte von ${mat} beträgt ${d} g/cm³. Wie viel ist das in kg/m³?`, (mat, d) => `Die Dichte von ${mat} beträgt ${d} kg/m³. Wie viel ist das in g/cm³?`],
    s3: [(v, m, r) => `${v} km/h · (1000 m / 1 km) · (1 h / 3600 s) = ${m} / 3600 = <b>${r} m/s</b> (oder auf dem kurzen Weg: ${v} : 3,6).`,
      (v, s, r) => `${v} m/s · (1 km / 1000 m) · (3600 s / 1 h) = ${s} / 1000 = <b>${r} km/h</b> (oder auf dem kurzen Weg: ${v} · 3,6).`,
      (d, r) => `${d} g/cm³ · (1 kg / 1000 g) · (10⁶ cm³ / 1 m³) = ${d} · 1000 = <b>${r} kg/m³</b>.`,
      (D, r) => `${D} kg/m³ · (1000 g / 1 kg) · (1 m³ / 10⁶ cm³) = ${D} / 1000 = <b>${r} g/cm³</b>.`],
    dens: [["Öl", 0.92], ["Aluminium", 2.7], ["Eisen", 7.9], ["Meerwasser", 1.03], ["Alkohol", 0.79], ["Gold", 19.3], ["Blei", 11.3], ["Kupfer", 8.96], ["Eis", 0.917]],
  },
  er_q: (xs) => `Eine Zeit wurde fünfmal gemessen: ${xs.join(" s; ")} s. Berechne den Mittelwert (in s), auf Hundertstel gerundet wie die Messwerte, und die relative Messabweichung des ersten Messwerts (in %) mit einer Nachkommastelle.`,
  er_f: ["Mittelwert (in s)", "Relative Messabweichung (in %)"],
  er_s: (xs, sum, m, m2, rounded, ea, er, erExacto) => `Mittelwert: (${xs.join(" + ")}) / 5 = ${sum} / 5 = ${rounded ? `${m} ≈ <b>${m2} s</b> (auf Hundertstel gerundet, wie die Messwerte)` : `<b>${m2} s</b>`}. Absolute Messabweichung: e<sub>abs</sub> = |${xs[0]} − ${m2}| = ${ea} s. Relative Messabweichung: e<sub>rel</sub> = ${ea} / ${m2} · 100 % ${erExacto ? "=" : "≈"} <b>${er} %</b>`,
  ci_q: x => `Wie viele signifikante Ziffern hat ${x}?`,
  ci_s: (marked, sig, n, lead, mid, trail) => {
    const notes = [];
    if (lead) notes.push(lead === 1 ? "die Null am Anfang zählt nicht" : `die ${lead} Nullen am Anfang zählen nicht`);
    if (mid) notes.push(mid === 1 ? "die Null zwischen den anderen Ziffern zählt" : "die Nullen zwischen den anderen Ziffern zählen");
    if (trail) notes.push(trail === 1 ? "die Null am Ende, hinter dem Komma, zählt" : "die Nullen am Ende, hinter dem Komma, zählen");
    return `${marked} → ${n === 1 ? "Es zählt nur" : "Es zählen"} ${sig.join(", ")}: <b>${n}</b> ${plural(n, "signifikante Ziffer", "signifikante Ziffern")}${notes.length ? ` (${notes.join("; ")})` : ""}.`;
  },
  prop: {
    ctx: [{ q: (y1, x1, y2, x2, x3) => `Eine Feder wird mit ${x1} g um ${y1} cm gedehnt und mit ${x2} g um ${y2} cm (die Punkte liegen auf einer Geraden durch den Ursprung). Berechne die Steigung (in cm/g) und die Dehnung bei ${x3} g (in cm).`,
      f: ["Steigung (in cm/g)", "Dehnung (in cm)"], ux: "g", uy: "cm", what: "s", s: [0.02, 0.04, 0.05, 0.1], x1: [20, 40, 50, 60] },
    { q: (y1, x1, y2, x2, x3) => `Ein Behälter wird aus einem Wasserhahn gefüllt: Nach ${x1} min enthält er ${y1} L Wasser und nach ${x2} min ${y2} L (die Punkte liegen auf einer Geraden durch den Ursprung). Berechne die Steigung (in L/min) und das Volumen nach ${x3} min (in L).`,
      f: ["Steigung (in L/min)", "Volumen (in L)"], ux: "min", uy: "L", what: "V", s: [0.5, 2, 4, 5], x1: [2, 4, 5, 6] }],
    sp: (y2, y1, x2, x1, dy, dx, s, x3, y3, ux, uy, what) => `Steigung = (${y2} − ${y1}) / (${x2} − ${x1}) = ${dy} / ${dx} = <b>${s} ${uy}/${ux}</b>. Für ${x3} ${ux} gilt: ${what} = ${s} · ${x3} = <b>${y3} ${uy}</b> (das ist Interpolieren: Der Wert liegt zwischen den Messwerten).`,
    qi: (a, b, x) => `Du hast an eine Feder Massen von ${a} g bis ${b} g gehängt und jedes Mal die Dehnung gemessen. Jetzt bestimmst du mit der Geraden die Dehnung für ${x} g. Ist das Interpolieren oder Extrapolieren?`,
    oi: ["Interpolieren", "Extrapolieren"],
    si: (x, a, b, inside) => inside ? `${x} g liegen im gemessenen Bereich (von ${a} g bis ${b} g): Das ist <b>Interpolieren</b> und ziemlich sicher.` : `${x} g liegen außerhalb des gemessenen Bereichs (von ${a} g bis ${b} g): Das ist <b>Extrapolieren</b>, und man muss vorsichtig sein (die Feder könnte sich dauerhaft verformen).`,
    opts: ["Proportional", "Linear, aber nicht proportional (eine Gerade, die nicht durch den Ursprung geht)", "Antiproportional"],
    q: tbl => `Welcher Zusammenhang besteht zwischen x und y?<br>${tbl}`,
    s: [(xv, ys, c) => `y / x ist konstant: ${xv.map((x, i) => `${ys[i]} / ${x}`).join(" = ")} = ${c}. Der Zusammenhang ist <b>proportional</b>.`,
      (xv, ys, c, cs) => `y nimmt jedes Mal um denselben Wert zu (um ${cs}), aber y / x ist nicht konstant (${ys[0]} / ${xv[0]} und ${ys[1]} / ${xv[1]} ergeben nicht dasselbe). Der Zusammenhang ist <b>linear, aber nicht proportional</b> (die Gerade geht nicht durch den Ursprung).`,
      (xv, ys, c, cs, k) => `x · y ist konstant: ${xv.map((x, i) => `${x} · ${ys[i]}`).join(" = ")} = ${k}. Der Zusammenhang ist <b>antiproportional</b>.`],
  },

  // ── Gase und Lösungen ──
  ga_q: [(P1, V1, P2, u) => `Ein Gas hat bei ${P1} ${u} ein Volumen von ${V1} L. Welches Volumen (in Litern) hat es bei ${P2} ${u}, wenn sich die Temperatur nicht ändert?`,
    (V1, t1, t2) => `Ein Gas hat bei ${t1} °C ein Volumen von ${V1} L. Welches Volumen (in Litern) hat es bei ${t2} °C, wenn sich der Druck nicht ändert?`,
    (P1, t1, t2) => `In einem starren Gefäß hat ein Gas bei ${t1} °C einen Druck von ${P1} atm. Welchen Druck (in atm) hat es bei ${t2} °C?`,
    (P1, V1, T1, P2, T2) => `Ein Gas hat bei ${P1} atm und ${T1} K ein Volumen von ${V1} L. Welches Volumen (in Litern) hat es bei ${P2} atm und ${T2} K?`],
  ga_s: [(P1, V1, P2, r, u) => `${u !== "atm" ? `Beide Drücke sind in ${u} angegeben: Wir müssen sie nicht in atm umrechnen. ` : ""}Gesetz von Boyle und Mariotte: V₂ = p₁V₁ / p₂ = ${P1} · ${V1} / ${P2} = <b>${r} L</b>`,
    (V1, T1, T2, r) => `Gesetz von Gay-Lussac (Temperaturen in Kelvin): V₂ = V₁ · T₂ / T₁ = ${V1} · ${T2} / ${T1} = <b>${r} L</b>`,
    (P1, T1, T2, r) => `Gesetz von Amontons (Temperaturen in Kelvin): p₂ = p₁ · T₂ / T₁ = ${P1} · ${T2} / ${T1} = <b>${r} atm</b>`,
    (P1, V1, T1, P2, T2, r) => `Allgemeine Gasgleichung: Wir setzen in p₁V₁ / T₁ = p₂V₂ / T₂ ein: ${P1} · ${V1} / ${T1} = ${P2} · V₂ / ${T2}. Wir stellen nach V₂ um (beide Seiten mit ${T2} multiplizieren${P2 === 1 ? "" : ` und durch ${P2} dividieren`}): V₂ = ${P1} · ${V1} · ${T2} / (${T1} · ${P2}) = <b>${r} L</b>`],
  di_q: [(c, V) => `Welche Masse des Stoffs (in Gramm) muss man abwiegen, um ${V} mL einer Lösung mit ${c} g/L herzustellen?`,
    (c1, V1, V2) => `${V1} mL einer Lösung mit ${c1} g/L werden mit Wasser auf ${V2} mL verdünnt. Wie groß ist die neue Massenkonzentration (in g/L)?`,
    (c1, c2, V2) => `Wie viele Milliliter einer Lösung mit ${c1} g/L brauchst du, um ${V2} mL einer Lösung mit ${c2} g/L herzustellen?`,
    (g, L) => `In ${L} L Wasser sind ${g} g Nitrat gelöst. Wie viele ppm (mg/L) sind das?`,
    (ms, md, so) => `Du löst ${ms} g ${so} in ${md} g Wasser. Wie groß ist der Massenanteil des gelösten Stoffs (in %)?`],
  di_s: [(c, V, L, r) => `Wir rechnen das Volumen in Liter um: ${V} mL = ${L} L. m = β · V = ${c} · ${L} = <b>${r} g</b>`,
    (c1, V1, V2, r) => `β₂ = β₁V₁ / V₂ = ${c1} · ${V1} / ${V2} = <b>${r} g/L</b> (beide Volumen stehen in mL: Die Einheiten kürzen sich)`,
    (c2, V2, c1, r) => `V₁ = β₂V₂ / β₁ = ${c2} · ${V2} / ${c1} = <b>${r} mL</b>`,
    (g, mg, L, r) => `Wir rechnen in Milligramm um: ${g} g = ${mg} mg. ${mg} mg / ${L} L = <b>${r} ppm</b>`,
    (ms, md, tot, r) => `Masse der Lösung = gelöster Stoff + Lösungsmittel = ${ms} + ${md} = ${tot} g. w = m<sub>Stoff</sub> / m<sub>Lsg</sub> · 100 % = ${ms} / ${tot} · 100 % = <b>${r} %</b>`],
  // Bis zu 40 g in 60 g Wasser: Kochsalz und Natron (so im Original) würden sich nicht vollständig lösen
  solutos: ["Zucker", "Traubenzucker", "Zitronensäure"],

  // ── Das Atom ──
  za_q: (iso) => `Wie viele Protonen, Neutronen und Elektronen hat ${iso}?`,
  za_f: ["Protonen", "Neutronen", "Elektronen"],
  za_s: (Z, A, N, e, ch) => `Protonen = Z = <b>${Z}</b>. Neutronen = A − Z = ${A} − ${Z} = <b>${N}</b>. Elektronen: ${ch === 0 ? `Das Atom ist neutral, also sind es so viele wie Protonen, <b>${e}</b>` : ch > 0 ? `Das Atom hat ${ch} abgegeben, ${Z} − ${ch} = <b>${e}</b>` : `Das Atom hat ${-ch} aufgenommen, ${Z} + ${-ch} = <b>${e}</b>`}.`,
  sv_q: [(m0, T, t) => `Ein Isotop hat eine Halbwertszeit von ${T} Tagen. Am Anfang sind es ${m0} mg. Wie viel Milligramm sind nach ${t} Tagen noch da?`,
    (T, k) => `Ein Isotop hat eine Halbwertszeit von ${T} Jahren. Nach wie vielen Jahren ist noch 1/${2 ** k} der Probe da?`],
  sv_s: [(t, T, n, chain, m0, r) => `${t} : ${T} = ${n}, also ${n === 1 ? "eine Halbwertszeit" : `${n} Halbwertszeiten`}. In jeder Halbwertszeit halbiert sich die Menge: ${chain.join(" → ")} mg. Es sind noch <b>${r} mg</b> da${n > 1 ? ` (oder in einer Rechnung: ${m0} / 2<sup>${n}</sup> = ${r})` : ""}.`,
    (k, T, r) => `In jeder Halbwertszeit halbiert sich die Menge: ${["1", "1/2", "1/4", "1/8", "1/16"].slice(0, k + 1).join(" → ")}. Bis noch 1/${2 ** k} da ist, ${k === 1 ? "vergeht eine Halbwertszeit" : `vergehen ${k} Halbwertszeiten`}: ${k} · ${T} = <b>${r} Jahre</b>`],

  // ── Elemente und Verbindungen ──
  // Namen der Elemente von Z = 1 bis 20, in dieser Reihenfolge (fq9.capas)
  els_n: ["Wasserstoff", "Helium", "Lithium", "Beryllium", "Bor", "Kohlenstoff", "Stickstoff", "Sauerstoff", "Fluor", "Neon", "Natrium", "Magnesium", "Aluminium", "Silicium", "Phosphor", "Schwefel", "Chlor", "Argon", "Kalium", "Calcium"],
  ca_q: (n, Z) => `Wie viele Elektronen hat ${n} (Z = ${Z}) in der äußersten Schale?`,
  ca_s: (dist, r) => `Verteilung auf die Schalen: (${dist}). In der äußersten Schale ${plural(r, "ist", "sind")} <b>${r}</b> ${plural(r, "Elektron", "Elektronen")}.`,
  ca_gp_q: (n, Z) => `${n} hat die Ordnungszahl Z = ${Z}. In welcher Gruppe und in welcher Periode des Periodensystems steht dieses Element?`,
  ca_gp_f: ["Gruppe", "Periode"],
  ca_gp_s: (dist, nc, v, g, he) => `Verteilung auf die Schalen: (${dist}). ${nc} ${plural(nc, "Schale", "Schalen")} → <b>Periode ${nc}</b>. ${he ? "Die einzige Schale ist mit 2 Elektronen voll besetzt: Es ist ein Edelgas und steht in der <b>Gruppe 18</b>." : `${qty(v, "Elektron")} in der äußersten Schale → <b>Gruppe ${g}</b>${g >= 13 ? ` (von den Gruppen 13 bis 18 die mit der letzten Ziffer ${v})` : ""}.`}`,
  ca_io_q: (n, Z) => `Welches Ion bildet ${n} (Z = ${Z}) gewöhnlich?`,
  ca_io_s: (dist, v, c, io) => c > 0 ? `(${dist}): Das Atom hat ${qty(v, "Elektron")} in der äußersten Schale und gibt ${v === 1 ? "es" : "sie"} leicht ab → Es gibt ${c} ab → <b>${io}</b>.`
    : `(${dist}): Das Atom hat ${qty(v, "Elektron")} in der äußersten Schale; bis 8 ${plural(-c, "fehlt", "fehlen")} noch ${-c} → Es nimmt ${-c} auf → <b>${io}</b>.`,
  mm_q: (f, ionic) => `Berechne die ${ionic ? "Formelmasse der Ionenverbindung" : "Molekülmasse von"} ${f} in u (H = 1, C = 12, N = 14, O = 16, Na = 23, Mg = 24, Al = 27, S = 32, Cl = 35,5, K = 39, Ca = 40, Fe = 56, Cu = 63,5).`,
  mm_s: (sum, r) => `m = ${sum} = <b>${r} u</b>`,
  ce_q: (f, el) => `Wie groß ist der Massenanteil von ${el} in ${f} (in %)? (H = 1, C = 12, N = 14, O = 16, Na = 23, S = 32, Cl = 35,5, Ca = 40, Fe = 56)`,
  ce_names: { H: "Wasserstoff", C: "Kohlenstoff", N: "Stickstoff", O: "Sauerstoff", Na: "Natrium", S: "Schwefel", Cl: "Chlor", Ca: "Calcium", Fe: "Eisen" },
  ce_s: (msum, M, el, pe, part, r, multi, ionic) => `${ionic ? "Formelmasse" : "Molekülmasse"}: m = ${msum} = ${M} u. ${el} trägt ${multi ? `${pe} = ` : ""}${part} u bei: w = ${part} / ${M} · 100 % = <b>${r} %</b>`,
  fo_q: [n => `Welche Formel hat ${n}?`, f => `Wie heißt ${f}?`],
  fo_s: (f, n, how) => `${f} = <b>${n}</b>. ${how}`,
  // [Formel, Name, Begründung, falsche Formeln, falsche Namen]. Keine falschen Namen, die man gelten lassen könnte
  // (Dieisentrioxid, Kupferdichlorid, Bleidioxid, Calciumdihydrid, Hydrogenchlorid, Calcium(II)-oxid…)
  NOMS: [
    ["CaO", "Calciumoxid", "Ca (+2) und O (−2): über Kreuz Ca₂O₂, gekürzt CaO. Calcium hat nur eine Oxidationszahl: Man schreibt keine römische Zahl.", ["Ca2O2", "CaO2", "OCa"], ["Calciumdioxid", "Dicalciumoxid", "Calciumhydroxid"]],
    ["CO2", "Kohlenstoffdioxid", "Ein C und zwei O, zwei Nichtmetalle: mit Zahlwörtern, Kohlenstoffdioxid.", ["CO", "C2O", "O2C"], ["Kohlenstoffmonoxid", "Dikohlenstoffoxid", "Sauerstoffcarbid"]],
    ["CO", "Kohlenstoffmonoxid", "Ein C und ein O: Das Zahlwort mono- benutzt man, um es von CO₂ zu unterscheiden.", ["CO2", "C2O", "OC"], ["Kohlenstoffdioxid", "Dikohlenstoffoxid", "Sauerstoffcarbid"]],
    ["Fe2O3", "Eisen(III)-oxid", "Fe (+3) und O (−2): über Kreuz Fe₂O₃. Probe: 2 · (+3) + 3 · (−2) = 0. Eisen kann zwei Oxidationszahlen haben: Man schreibt die römische Zahl.", ["FeO", "Fe3O2", "FeO3"], ["Eisen(II)-oxid", "Eisentrioxid", "Trieisenoxid"]],
    ["FeO", "Eisen(II)-oxid", "Fe (+2) und O (−2): über Kreuz Fe₂O₂, gekürzt FeO. Eisen kann zwei Oxidationszahlen haben: Man schreibt die römische Zahl.", ["Fe2O3", "Fe2O2", "OFe"], ["Eisen(III)-oxid", "Eisendioxid", "Dieisenoxid"]],
    ["SO3", "Schwefeltrioxid", "Ein S und drei O, zwei Nichtmetalle: mit Zahlwörtern, Schwefeltrioxid.", ["SO2", "S3O", "O3S"], ["Schwefeldioxid", "Trisauerstoffsulfid", "Trischwefeloxid"]],
    ["Al2O3", "Aluminiumoxid", "Al (+3) und O (−2): über Kreuz Al₂O₃. Probe: 2 · (+3) + 3 · (−2) = 0. Aluminium hat nur eine Oxidationszahl: keine römische Zahl.", ["AlO", "Al3O2", "AlO3"], ["Aluminium(II)-oxid", "Aluminiumtrioxid", "Trialuminiumdioxid"]],
    ["Na2O", "Natriumoxid", "Na (+1) und O (−2): über Kreuz Na₂O. Probe: 2 · (+1) + (−2) = 0.", ["NaO", "NaO2", "ONa2"], ["Natriumdioxid", "Natrium(II)-oxid", "Natriumhydroxid"]],
    ["N2O5", "Distickstoffpentaoxid", "Zwei N und fünf O, zwei Nichtmetalle: mit Zahlwörtern, Distickstoffpentaoxid.", ["N5O2", "NO5", "N2O3"], ["Pentastickstoffdioxid", "Stickstoffpentaoxid", "Distickstofftrioxid"]],
    ["NaH", "Natriumhydrid", "Mit einem Metall hat Wasserstoff −1 und steht rechts: Na (+1) und H (−1), NaH.", ["HNa", "NaH2", "Na2H"], ["Natriumhydroxid", "Natriumdihydrid", "Dinatriumhydrid"]],
    ["CaH2", "Calciumhydrid", "Ca (+2) und H (−1): über Kreuz CaH₂. Mit Zahlwörtern heißt es auch Calciumdihydrid.", ["CaH", "H2Ca", "Ca2H"], ["Dicalciumhydrid", "Calciumhydroxid", "Calciumtrihydrid"]],
    ["NH3", "Ammoniak", "Diesen Namen lässt die IUPAC zu: ein N und drei H.", ["NH4", "N3H", "NH2"], ["Methan", "Wasser", "Stickstoffdihydrid"]],
    ["CH4", "Methan", "Diesen Namen lässt die IUPAC zu: ein C und vier H.", ["CH2", "C4H", "CH3"], ["Ammoniak", "Wasser", "Kohlenstoffdihydrid"]],
    ["HCl", "Chlorwasserstoff", "Mit den Halogenen hat Wasserstoff +1 und steht in der Formel links: H (+1) und Cl (−1), HCl. Systematisch heißt es Hydrogenchlorid.", ["ClH", "HCl2", "H2Cl"], ["Wasserstoffdichlorid", "Chlordihydrid", "Chlorsäure"]],
    ["NaCl", "Natriumchlorid", "Na (+1) und Cl (−1): von jedem ein Ion, NaCl. Natrium hat nur eine Oxidationszahl: keine römische Zahl.", ["NaCl2", "Na2Cl", "ClNa"], ["Natriumdichlorid", "Dinatriumchlorid", "Natriumchlorat"]],
    ["KBr", "Kaliumbromid", "K (+1) und Br (−1): von jedem ein Ion, KBr. Das Nichtmetall steht rechts und endet auf -id.", ["KBr2", "K2Br", "BrK"], ["Kaliumdibromid", "Dikaliumbromid", "Kaliumbromat"]],
    ["CaF2", "Calciumfluorid", "Ca (+2) und F (−1): über Kreuz CaF₂. Probe: (+2) + 2 · (−1) = 0.", ["CaF", "Ca2F", "F2Ca"], ["Calcium(I)-fluorid", "Dicalciumfluorid", "Calciumtrifluorid"]],
    ["FeS", "Eisen(II)-sulfid", "Fe (+2) und S (−2): über Kreuz Fe₂S₂, gekürzt FeS.", ["Fe2S2", "Fe2S3", "SFe"], ["Eisen(III)-sulfid", "Eisendisulfid", "Dieisensulfid"]],
    ["CuCl2", "Kupfer(II)-chlorid", "Zwei Cl mit je −1 ergeben −2: Kupfer hat +2. Cu kann zwei Oxidationszahlen haben: Kupfer(II)-chlorid.", ["CuCl", "Cu2Cl", "Cl2Cu"], ["Kupfer(I)-chlorid", "Kupfertrichlorid", "Dikupferchlorid"]],
    ["MgCl2", "Magnesiumchlorid", "Mg (+2) und Cl (−1): über Kreuz MgCl₂. Probe: (+2) + 2 · (−1) = 0.", ["MgCl", "Mg2Cl", "Cl2Mg"], ["Magnesium(I)-chlorid", "Dimagnesiumchlorid", "Magnesiumtrichlorid"]],
    ["Al2S3", "Aluminiumsulfid", "Al (+3) und S (−2): über Kreuz Al₂S₃. Probe: 2 · (+3) + 3 · (−2) = 0.", ["AlS", "Al3S2", "S3Al2"], ["Aluminium(II)-sulfid", "Aluminiumtrisulfid", "Trialuminiumdisulfid"]],
    ["K2S", "Kaliumsulfid", "K (+1) und S (−2): über Kreuz K₂S. Probe: 2 · (+1) + (−2) = 0.", ["KS", "KS2", "SK2"], ["Kalium(II)-sulfid", "Kaliumdisulfid", "Kaliumsulfat"]],
    ["PCl3", "Phosphortrichlorid", "Ein P und drei Cl, zwei Nichtmetalle: mit Zahlwörtern. Chlor, das stärker nichtmetallische Element, steht rechts: Phosphortrichlorid.", ["PCl", "P3Cl", "Cl3P"], ["Trichlorphosphid", "Triphosphorchlorid", "Phosphorpentachlorid"]],
    ["CCl4", "Kohlenstofftetrachlorid", "Ein C und vier Cl, zwei Nichtmetalle: mit Zahlwörtern, Kohlenstofftetrachlorid.", ["CCl", "C4Cl", "Cl4C"], ["Tetrachlorcarbid", "Kohlenstoffdichlorid", "Tetrakohlenstoffchlorid"]],
    ["PbO2", "Blei(IV)-oxid", "Zwei O mit je −2 ergeben −4: Blei hat +4. Pb kann zwei Oxidationszahlen haben: Blei(IV)-oxid.", ["PbO", "Pb2O", "O2Pb"], ["Blei(II)-oxid", "Bleitetraoxid", "Dibleioxid"]],
  ],

  // ── Chemische Reaktionen ──
  aj_q: (eq, name) => `Gleiche die Reaktionsgleichung mit den kleinstmöglichen ganzen Zahlen aus (schreibe 1, wenn kein Koeffizient nötig ist): ${eq}${name ? ` (${name})` : ""}`,
  aj_s: (steps, eq, check) => `${steps} Ausgeglichene Reaktionsgleichung: <b>${eq}</b>. Probe: ${check}.`,
  // [Edukte, Produkte, Koeffizienten, Weg (Reihenfolge wie in der Lektion), Name]
  EQS: [
    [["H2", "O2"], ["H2O"], [2, 1, 2], "O: links 2 und rechts 1 → 2 H₂O. H: Jetzt stehen rechts 4 → 2 H₂.", ""],
    [["N2", "H2"], ["NH3"], [1, 3, 2], "N: links 2 → 2 NH₃. H: rechts 6 → 3 H₂.", "Synthese von Ammoniak"],
    [["CH4", "O2"], ["CO2", "H2O"], [1, 2, 1, 2], "C: 1 = 1. H: links 4 → 2 H₂O. O: rechts 2 + 2 = 4 → 2 O₂.", "Verbrennung von Methan"],
    [["Fe", "O2"], ["Fe2O3"], [4, 3, 2], "O: links 2 und rechts 3; kleinstes gemeinsames Vielfaches 6 → 3 O₂ und 2 Fe₂O₃. Fe: rechts 4 → 4 Fe.", "Oxidation von Eisen"],
    [["Mg", "O2"], ["MgO"], [2, 1, 2], "O: links 2 → 2 MgO. Mg: rechts 2 → 2 Mg.", ""],
    [["C3H8", "O2"], ["CO2", "H2O"], [1, 5, 3, 4], "C: 3 → 3 CO₂. H: 8 → 4 H₂O. O: rechts 3 · 2 + 4 = 10 → 5 O₂.", "Verbrennung von Propan"],
    [["Zn", "HCl"], ["ZnCl2", "H2"], [1, 2, 1, 1], "Cl: rechts 2 → 2 HCl. H: 2 = 2. Zn: 1 = 1.", ""],
    [["Na", "Cl2"], ["NaCl"], [2, 1, 2], "Cl: links 2 → 2 NaCl. Na: rechts 2 → 2 Na.", ""],
    [["Al", "O2"], ["Al2O3"], [4, 3, 2], "O: links 2 und rechts 3; kleinstes gemeinsames Vielfaches 6 → 3 O₂ und 2 Al₂O₃. Al: rechts 4 → 4 Al.", ""],
    [["H2O2"], ["H2O", "O2"], [2, 2, 1], "O: links 2 und rechts 3. Mit 2 H₂O₂ sind es links 4 O und 4 H: 2 H₂O (2 O und 4 H) und 1 O₂ (2 O).", "Zersetzung von Wasserstoffperoxid"],
    [["C", "O2"], ["CO"], [2, 1, 2], "O: links 2 → 2 CO. C: rechts 2 → 2 C.", ""],
    [["CaCO3"], ["CaO", "CO2"], [1, 1, 1], "Ca: 1 = 1; C: 1 = 1; O: 3 = 1 + 2. Die Gleichung ist schon ausgeglichen: Alle Koeffizienten sind 1.", "Zersetzung von Kalkstein"],
    [["C2H6O", "O2"], ["CO2", "H2O"], [1, 3, 2, 3], "C: 2 → 2 CO₂. H: 6 → 3 H₂O. O: rechts 2 · 2 + 3 = 7; im Ethanol ist schon 1, es fehlen 6 → 3 O₂.", "Verbrennung von Ethanol"],
    [["C4H10", "O2"], ["CO2", "H2O"], [2, 13, 8, 10], "C: 4 → 4 CO₂. H: 10 → 5 H₂O. O: rechts 4 · 2 + 5 = 13 → 13/2 O₂. Damit der Bruch verschwindet, multiplizieren wir alles mit 2: 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O.", "Verbrennung von Butan"],
    [["Mg", "HCl"], ["MgCl2", "H2"], [1, 2, 1, 1], "Cl: rechts 2 → 2 HCl. H: 2 = 2. Mg: 1 = 1.", ""],
    [["Na", "H2O"], ["NaOH", "H2"], [2, 2, 2, 1], "H: links 2 und rechts 1 + 2 = 3. Mit 2 H₂O sind es links 4 H: 2 NaOH (2 H) und 1 H₂ (2 H). Na: 2 → 2 Na. O: 2 = 2.", ""],
    [["KClO3"], ["KCl", "O2"], [2, 2, 3], "O: links 3 und rechts 2; kleinstes gemeinsames Vielfaches 6 → 2 KClO₃ und 3 O₂. K und Cl: 2 → 2 KCl.", ""],
    [["CuO", "H2"], ["Cu", "H2O"], [1, 1, 1, 1], "Cu: 1 = 1; O: 1 = 1; H: 2 = 2. Die Gleichung ist schon ausgeglichen.", ""],
    [["Ca", "O2"], ["CaO"], [2, 1, 2], "O: links 2 → 2 CaO. Ca: rechts 2 → 2 Ca.", ""],
    [["SO2", "O2"], ["SO3"], [2, 1, 2], "S: 1 = 1. O: links 4 und rechts 3. Mit 2 SO₂ und 2 SO₃: S, 2 = 2; O, 4 + 2 = 6 → 1 O₂.", "Entstehung von saurem Regen"],
  ],
  // [Element A, Element B, Verbindung] der 6 Paare von fq9.proust (1:8, 7:4, 3:2, 3:8, 23:35,5, 2:1; die Verhältnisse stehen im Code)
  pr_n: [["Wasserstoff", "Sauerstoff", "Wasser"], ["Eisen", "Schwefel", "Eisensulfid"], ["Magnesium", "Sauerstoff", "Magnesiumoxid"], ["Kohlenstoff", "Sauerstoff", "Kohlenstoffdioxid"], ["Natrium", "Chlor", "Natriumchlorid"], ["Kupfer", "Schwefel", "Kupfer(II)-sulfid"]],
  pr_q: [(a, b, A, B, m, C) => `${verh(a, b, A, B, C)} Wie viel Gramm ${B} reagieren mit ${m} g ${A}?`,
    (a, b, A, B, m, C) => `${verh(a, b, A, B, C)} Wie viel Gramm ${C} entstehen aus ${m} g ${A}?`,
    (mA, A, mB, B, C, a, b) => `${verh(a, b, A, B, C)} Du lässt ${mA} g ${A} mit ${mB} g ${B} reagieren. Bleibt etwas übrig?`],
  pr_s: [(m, a, b, r, A, B) => `Dreisatz: ${a} g ${A} → ${b} g ${B}; ${m} g ${A} → x. x = ${m} · ${b} / ${a} = <b>${r} g</b> ${B}.`,
    (m, a, b, x, r, A, B) => `Dreisatz: ${a} g ${A} → ${b} g ${B}; ${m} g ${A} → x. x = ${m} · ${b} / ${a} = ${x} g ${B}. Masse der Verbindung (Erhaltung der Masse): ${m} + ${x} = <b>${r} g</b>`,
    (a, b, A, B, mA, mB, need, useA, sA, sB, Asobra) => `Dreisatz: ${a} g ${A} → ${b} g ${B}; ${mA} g ${A} → x. x = ${mA} · ${b} / ${a} = ${need} g ${B}. ` + (Asobra
      ? `Wir haben aber nur ${mB} g ${B}: ${B} wird vollständig verbraucht und reagiert mit ${mB} · ${a} / ${b} = ${useA} g ${A}. Übrig bleiben ${mA} − ${useA} = <b>${sA} g ${A}</b>.`
      : `Wir haben ${mB} g ${B}: ${A} wird vollständig verbraucht, und übrig bleiben ${mB} − ${need} = <b>${sB} g ${B}</b>.`)],
  pr_sobra: (x, el) => `Es ${x === "1" ? "bleibt" : "bleiben"} ${x} g ${el} übrig`,
  pr_nada: "Es bleibt nichts übrig",
  ph_q: (acid, pa, pb) => `Wievielmal so ${acid ? "sauer" : "basisch"} wie eine Lösung mit dem pH-Wert ${pb} ist eine Lösung mit dem pH-Wert ${pa}?`,
  ph_s: (acid, pa, pb, d, f) => `Unterschied der pH-Werte: ${acid ? `${pb} − ${pa}` : `${pa} − ${pb}`} = ${d}. Jede Einheit entspricht dem Faktor 10${d > 1 ? `: ${Array(d).fill(10).join(" · ")} = ${f}` : ""}. Die Lösung ist <b>${f}</b>-mal so ${acid ? "sauer" : "basisch"}.`,
  // [Säure, Anion, Endung des Salznamens] und [Base, Metall, Ladung, Name des Metalls]
  ACIDOS: [["HCl", "Cl", "chlorid"], ["HBr", "Br", "bromid"], ["HNO3", "NO3", "nitrat"]],
  BASES: [["NaOH", "Na", 1, "Natrium"], ["KOH", "K", 1, "Kalium"], ["LiOH", "Li", 1, "Lithium"], ["Mg(OH)2", "Mg", 2, "Magnesium"], ["Ca(OH)2", "Ca", 2, "Calcium"]],
  neu_q: (ha, mo, c) => `Ergänze die Neutralisation: ${c === 1 ? "" : "2 "}${ha} + ${mo} → … + ${c === 1 ? "" : "2 "}H<sub>2</sub>O. Welches Salz entsteht?`,
  neu_s: (ha, mo, M, c, X, good, mn, xn) => `Die H⁺-Ionen der Säure und die OH⁻-Ionen der Base bilden Wasser. Übrig bleiben die Ionen ${M}${c === 1 ? "⁺" : "²⁺"} und ${sub(X)}⁻. Sie bilden das Salz: <b>${good}</b> (${mn}${xn})${c === 2 ? `. Das Ion ${M}²⁺ ist zweifach geladen, also braucht man zwei ${sub(X)}⁻` : ""}.`,
  em: {
    comb: ["Benzin", "Diesel"],
    gases: ["Methan", "Butan"],
    q0: (L100, comb, km, f, truck) => `${truck ? "Ein Lkw" : "Ein Auto"} verbraucht ${L100} L ${comb} auf 100 km, und pro Liter entstehen ${f} kg CO₂. Wie viel Kilogramm CO₂ stößt ${truck ? "er" : "es"} auf ${km} km aus?`,
    s0: (km, L100, L, f, r) => `Liter: ${km} · ${L100} / 100 = ${L} L. CO₂: ${L} · ${f} = <b>${r} kg</b>`,
    q1: kg => `Beim Verbrennen von 12 g Kohlenstoff entstehen 44 g CO₂. Wie viel Kilogramm CO₂ entstehen beim Verbrennen von ${kg} kg Kohle (nimm an, dass sie aus reinem Kohlenstoff besteht)?`,
    s1: (kg, r) => `Das Verhältnis ist in Gramm und in Kilogramm gleich (die ausgeglichene Reaktionsgleichung legt es fest). Dreisatz: 12 kg C → 44 kg CO₂; ${kg} kg → x. x = ${kg} · 44 / 12 = <b>${r} kg</b> CO₂.`,
    q2: (gas, kg, a, b) => `Nach der ausgeglichenen Reaktionsgleichung entstehen beim Verbrennen von ${a} g ${gas} ${b} g CO₂. Wie viel Kilogramm CO₂ entstehen beim Verbrennen von ${kg} kg ${gas}?`,
    s2: (a, b, kg, r) => `In Kilogramm ist das Verhältnis gleich. Dreisatz: ${a} kg → ${b} kg; ${kg} kg → x. x = ${kg} · ${b} / ${a} = <b>${r} kg</b> CO₂.`,
    q3: (y1, p1, y2, p2) => `Laut der Keeling-Kurve ist die CO₂-Konzentration der Luft von ${p1} ppm (im Jahr ${y1}) auf ${p2} ppm (im Jahr ${y2}) gestiegen. Um wie viel Prozent ist sie gestiegen?`,
    s3: (p2, p1, d, r) => `Anstieg: ${p2} − ${p1} = ${d} ppm. Prozentsatz: ${d} / ${p1} · 100 % = <b>${r} %</b>`,
  },

  // ── Bewegung und Kräfte ──
  mr_q: [(v0, a, t) => `${v0 === 0 ? `Ein Körper startet aus der Ruhe und beschleunigt ${t} s lang mit ${a} m/s².` : `Ein Körper bewegt sich mit ${v0} m/s und beschleunigt dann ${t} s lang mit ${a} m/s².`} Welchen Weg (in Metern) legt er dabei zurück?`,
    (v0, a) => `Ein Auto fährt mit ${v0} m/s und bremst mit einer Beschleunigung von −${a} m/s². Welchen Weg (in Metern) legt es zurück, bis es steht?`,
    t => `Du lässt einen Stein fallen, und er kommt nach ${t} s am Boden an. Aus welcher Höhe (in Metern) fällt er? (g = 9,8 m/s²)`,
    (v0, v, t) => `Ein Zug beschleunigt in ${t} s von ${v0} m/s auf ${v} m/s. Wie groß ist seine Beschleunigung (in m/s²)?`,
    (v0, a) => `Ein Auto fährt mit ${v0} m/s und bremst mit einer Beschleunigung von −${a} m/s². Wie lange (in Sekunden) dauert es, bis es steht?`,
    h => `Du lässt einen Stein aus ${h} m Höhe fallen. Wie lange (in Sekunden) dauert es, bis er am Boden ankommt? (g = 9,8 m/s²)`,
    h => `Du lässt einen Stein aus ${h} m Höhe fallen. Mit welcher Geschwindigkeit (in m/s) kommt er am Boden an? (g = 9,8 m/s²)`,
    v0 => `Du wirfst einen Ball mit ${v0} m/s nach oben. Welche Höhe (in Metern) erreicht er? (g = 9,8 m/s²)`],
  mr_s: [(v0, t, a, r) => `Δx = v₀t + ½at² = ${v0} · ${t} + ½ · ${a} · ${t}² = <b>${r} m</b>`,
    (v0, a, r, exact) => `Steht das Auto, ist v = 0: 0 = ${v0}² − 2 · ${a} · Δx, das heißt ${2 * a} · Δx = ${v0 * v0} und Δx = ${v0 * v0} / ${2 * a} ${exact ? "=" : "≈"} <b>${r} m</b>`,
    (t, r) => `Der Stein startet aus der Ruhe; die Richtung nach unten zählen wir positiv: h = ½ · g · t² = ½ · 9,8 · ${t}² = <b>${r} m</b>`,
    (v, v0, t, r) => `a = (v − v₀) / t = (${v} − ${v0}) / ${t} = <b>${r} m/s²</b>`,
    (v0, a, r, exact) => `Steht das Auto, ist v = 0: 0 = ${v0} − ${a} · t, also ${a} · t = ${v0} und t = ${v0} / ${a} ${exact ? "=" : "≈"} <b>${r} s</b>`,
    (h, t2, r) => `Der Stein startet aus der Ruhe; die Richtung nach unten zählen wir positiv: h = ½ · 9,8 · t², das heißt ${h} = 4,9 · t². Wir teilen durch 4,9: t² = ${h} / 4,9 ≈ ${t2}. Damit das Quadrat verschwindet, ziehen wir die Wurzel: t = √${t2} ≈ <b>${r} s</b>`,
    (h, n, v) => `Der Stein startet aus der Ruhe; die Richtung nach unten zählen wir positiv. Zuerst berechnen wir die Zeit mit h = ½ · g · t²: ${h} = 4,9 · t², also t² = ${h} / 4,9 = ${n * n} und t = √${n * n} = ${n} s. Geschwindigkeit: v = g · t = 9,8 · ${n} = <b>${v} m/s</b>`,
    (v0, v02, r, exact) => `Die Richtung nach oben zählen wir positiv: a = −9,8 m/s². Ganz oben ist v = 0: 0 = ${v0}² − 2 · 9,8 · h, das heißt 19,6 · h = ${v02} und h = ${v02} / 19,6 ${exact ? "=" : "≈"} <b>${r} m</b>`],
  fm_q: [(m, a) => `Welche resultierende Kraft (in Newton) ist nötig, damit ein Körper mit einer Masse von ${m} kg eine Beschleunigung von ${a} m/s² bekommt?`,
    (F, m) => `Auf einen Körper mit einer Masse von ${m} kg wirkt eine resultierende Kraft von ${F} N. Wie groß ist seine Beschleunigung (in m/s²)?`,
    (F, R, m) => `Du schiebst einen ${m} kg schweren Wagen mit ${F} N an. Die Reibungskraft beträgt ${R} N. Wie groß ist die Beschleunigung des Wagens (in m/s²)?`],
  fm_s: [(m, a, r) => `F = m · a = ${m} · ${a} = <b>${r} N</b>`, (F, m, r) => `a = F / m = ${F} / ${m} = <b>${r} m/s²</b>`,
    (F, R, m, r) => `Resultierende Kraft: ${FRES} = ${F} − ${R} = ${F - R} N. Beschleunigung: a = ${FRES} / m = ${F - R} / ${m} = <b>${r} m/s²</b>`],
  rs: {
    // [Situation, gleiche Richtung?]
    ctx0: [["Zwei Personen schieben ein liegen gebliebenes Auto in die gleiche Richtung an", true], ["Zwei Pferde ziehen einen Wagen in die gleiche Richtung", true], ["Ein Schlepper und ein Motorboot ziehen ein Schiff in die gleiche Richtung", true],
      ["Beim Tauziehen zieht eine Mannschaft nach rechts und die andere nach links", false], ["Der Motor treibt ein Boot nach vorn, und der Wind drückt es nach hinten", false], ["Du schiebst eine Kiste über den Boden, und die Reibung wirkt in die entgegengesetzte Richtung", false]],
    q0: (ctx, F1, F2) => `${ctx}. Die Kräfte betragen ${F1} N und ${F2} N. Wie groß ist die resultierende Kraft (in Newton)?`,
    s0: (same, F1, F2, r) => same ? `Gleiche Richtung: Wir addieren die Beträge, ${FRES} = ${F1} + ${F2} = <b>${r} N</b>.` : `Entgegengesetzte Richtungen: Wir subtrahieren die Beträge, ${FRES} = ${Math.max(F1, F2)} − ${Math.min(F1, F2)} = <b>${r} N</b>, in Richtung der größeren Kraft.`,
    ctx1: ["Zwei Seile ziehen an einem Pfahl, eines nach Osten und das andere nach Norden", "Auf eine Kiste wirken zwei Kräfte, die senkrecht zueinander stehen", "An einem Ring ziehen zwei Seile, die einen rechten Winkel bilden"],
    q1: (ctx, F1, F2) => `${ctx}. Die Kräfte betragen ${F1} N und ${F2} N. Wie groß ist die resultierende Kraft (in Newton)?`,
    s1: (F1, F2, sum, c) => `Die Kräfte stehen senkrecht zueinander, also gilt der Satz des Pythagoras: ${FRES} = √(${F1}² + ${F2}²) = √${sum} = <b>${c} N</b>`,
    ctx2: ["Eine Lampe", "Ein Blumentopf", "Ein Boxsack", "Eine leere Schaukel"],
    q2: (obj, m) => `${obj} mit einer Masse von ${m} kg hängt ruhig an einem Seil. Mit welcher Kraft (in Newton) zieht das Seil? (g = 9,8 N/kg)`,
    s2: (m, P) => `Im Kräftegleichgewicht gleicht die Seilkraft die Gewichtskraft aus: ${FS} = ${FG} = m · g = ${m} · 9,8 = <b>${P} N</b>, nach oben.`,
    ctx3: ["Ein Buch", "Ein Rucksack", "Eine Kiste", "Ein Laptop"],
    q3: (obj, m) => `${obj} mit einer Masse von ${m} kg liegt ruhig auf einem Tisch. Wie groß ist die Normalkraft (in Newton)? (g = 9,8 N/kg)`,
    s3: (m, P) => `In Ruhe ist die resultierende Kraft null, also gleicht die Normalkraft die Gewichtskraft aus: ${FN} = ${FG} = m · g = ${m} · 9,8 = <b>${P} N</b>.`,
  },
  // [Fahrzeug, Geschwindigkeiten in km/h mit genauen m/s, Bremsbeschleunigungen in m/s²]
  de_veh: [["Ein Auto", [36, 54, 72, 90, 108], [4, 5, 6, 7, 8]], ["Ein Auto", [45, 72, 90, 108], [5, 6, 7]], ["Ein Motorrad", [36, 45, 54, 72], [5, 6, 7]], ["Ein Fahrrad", [18, 27], [3, 4]], ["Ein E-Scooter", [18], [3]]],
  de_q: (veh, v, tr, a) => `${veh} fährt mit ${v} km/h. Die Reaktionszeit beträgt ${tr} s, und gebremst wird mit ${a} m/s². Wie lang ist der Anhalteweg (in Metern)?`,
  de_s: (v, ms, tr, a, dr, df, r) => `Wir rechnen in m/s um: ${v} : 3,6 = ${ms} m/s. Reaktionsweg: s<sub>R</sub> = ${ms} · ${tr} = ${dr} m. Bremsweg: s<sub>B</sub> = ${ms}² / (2 · ${a}) = ${df} m. Anhalteweg: s<sub>A</sub> = ${dr} + ${df} = <b>${r} m</b>`,

  // ── Naturkräfte und Elektrizität ──
  gr_q: [(F, k) => `Zwei Körper ziehen sich mit ${F} N an. Wie groß ist die Kraft (in Newton), wenn der Abstand ${fach(k)} so groß ist?`,
    (F, a, b) => `Zwei Körper ziehen sich mit ${F} N an. Wie groß ist die Kraft (in Newton), wenn die eine Masse ${fach(a)} so groß ist und die andere ${b === 1 ? "gleich bleibt" : a === b ? "auch" : `${fach(b)} so groß`}?`,
    (m, g) => `Eine Astronautin hat eine Masse von ${m} kg. Wie groß ist ihre Gewichtskraft (in Newton) an einem Ort mit g = ${g} m/s²?`],
  gr_s: [(F, k, r) => `Bei ${k}-fachem Abstand wird die Kraft durch ${k}² geteilt: ${F} / ${k}² = ${F} / ${k * k} = <b>${r} N</b>`,
    (F, a, b, r) => `Die Kraft ist proportional zum Produkt der Massen: ${F} · ${a}${b === 1 ? "" : ` · ${b}`} = <b>${r} N</b>`, (m, g, r) => `${FG} = m · g = ${m} · ${g} = <b>${r} N</b>`],
  co: {
    q: (q1, q2, d) => `Zwei Ladungen von ${q1} µC und ${q2} µC sind ${d} voneinander entfernt. Wie groß ist die Kraft zwischen ihnen (in Newton)? (k = 9 · 10⁹ N·m²/C²)`,
    qc: (q1, q2, d) => `Zwei Ladungen von ${q1} µC und ${q2} µC sind ${d} voneinander entfernt. Welche Kraft wirkt zwischen ihnen? (k = 9 · 10⁹ N·m²/C²)`,
    rep: "abstoßend", atr: "anziehend",
    s: (q1, q2, a1, a2, cm, dm, r, p, pn, d2, exact, same) => `${cm !== null ? `Wir rechnen den Abstand in Meter um: ${cm} cm = ${dm} m. ` : ""}Den Betrag berechnen wir mit den Ladungen ohne Vorzeichen, in Coulomb: ${a1} µC = ${a1} · 10⁻⁶ C${a1 === a2 ? "" : ` und ${a2} µC = ${a2} · 10⁻⁶ C`}. ${FEL} = 9 · 10⁹ · ${a1} · 10⁻⁶ · ${a2} · 10⁻⁶ / ${dm}². Wir fassen Zahlen und Zehnerpotenzen zusammen: 9 · ${a1} · ${a2} = ${p} und 10⁹ · 10⁻⁶ · 10⁻⁶ = 10⁻³, also ist der Zähler ${p} · 10⁻³ = ${pn}. Wir dividieren durch ${dm}² = ${d2}: ${FEL} = ${pn} / ${d2} ${exact ? "=" : "≈"} <b>${r} N</b>. Die Ladungen sind ${same ? "gleichnamig: Sie <b>stoßen sich ab</b>" : "ungleichnamig: Sie <b>ziehen sich an</b>"}.`,
    qe: (neg, q, u, spe) => `Ein Körper hat eine Ladung von ${neg ? "−" : "+"}${q} ${u} (1 ${u} = 10${spe} C). Wie viele Elektronen hat er ${neg ? "aufgenommen" : "abgegeben"}? Schreibe das Ergebnis in wissenschaftlicher Schreibweise (e = 1,6 · 10⁻¹⁹ C).`,
    se: (neg, q, u, spe, quo, sn, m, se, reaj) => `${q} ${u} = ${q} · 10${spe} C. Anzahl der Elektronen: ${q} · 10${spe} / (1,6 · 10⁻¹⁹). Mantissen: ${q} : 1,6 = ${quo}. Zehnerpotenzen: Wir subtrahieren die Exponenten, 10${spe} : 10⁻¹⁹ = 10${sn}. Das sind ${reaj ? `${quo} · 10${sn} = ` : ""}<b>${m} · 10${se}</b> Elektronen. Der Körper hat sie ${neg ? "aufgenommen, weil seine Ladung negativ ist" : "abgegeben, weil seine Ladung positiv ist"}.`,
    // [was sich ändert (nach «wenn»), Faktor, Begründung]
    prop: [["der Abstand nur noch halb so groß ist", 4, "Halber Abstand: Die Kraft wird mit 2² = 4 multipliziert."], ["der Abstand doppelt so groß ist", 0.25, "Doppelter Abstand: Die Kraft wird durch 2² = 4 geteilt."],
      ["eine der Ladungen doppelt so groß ist", 2, "Doppelte Ladung: doppelte Kraft."], ["eine der Ladungen dreimal so groß ist", 3, "Dreifache Ladung: dreifache Kraft."], ["beide Ladungen doppelt so groß sind", 4, "Beide Ladungen sind doppelt so groß: 2 · 2 = 4, vierfache Kraft."],
      ["eine der Ladungen und auch der Abstand doppelt so groß sind", 0.5, "Doppelte Ladung: mal 2; doppelter Abstand: geteilt durch 4. Zusammen 2 / 4, also die Hälfte."]],
    qp: (F, rep, txt) => `Zwei Ladungen ${rep ? "stoßen sich mit" : "ziehen sich mit"} ${F} N ${rep ? "ab" : "an"}. Wie groß ist die Kraft (in Newton), wenn ${txt}?`,
    sp: (why, F, f, r) => `${why} ${F} · ${f} = <b>${r} N</b>.`,
  },
  ci2: {
    q0: (R1, R2, V) => `Zwei Widerstände von ${R1} Ω und ${R2} Ω sind in Reihe an eine Batterie mit ${V} V angeschlossen. Berechne die Stromstärke und die Spannung an jedem Widerstand.`,
    f0: ["I (in A)", "U₁ (in V)", "U₂ (in V)"],
    s0: (R1, R2, Rt, V, I, V1, V2) => `Gegeben: R₁ = ${R1} Ω, R₂ = ${R2} Ω, U = ${V} V. Gesamtwiderstand: ${RGES} = ${R1} + ${R2} = ${Rt} Ω. Stromstärke, in beiden Widerständen gleich: I = ${V} / ${Rt} = <b>${I} A</b>. Spannungen: U₁ = ${I} · ${R1} = <b>${V1} V</b>; U₂ = ${I} · ${R2} = <b>${V2} V</b>. Probe: ${V1} + ${V2} = ${V} V.`,
    q1: (R1, R2) => `Zwei Widerstände von ${R1} Ω und ${R2} Ω sind parallel geschaltet. Wie groß ist der Gesamtwiderstand (in Ohm)?`,
    s1: (R1, R2, L, n1, n2, ns, Req, exact) => `1/${RGES} = 1/${R1} + 1/${R2} = ${R1 === L && R2 === L ? "" : `${n1}/${L} + ${n2}/${L} = `}${ns}/${L}${R1 === R2 ? "" : " (zum Addieren brauchen wir den gleichen Nenner)"}. Das ist 1/${RGES}, also bilden wir den Kehrwert: ${RGES} = ${L}/${ns} ${exact ? "=" : "≈"} <b>${Req} Ω</b>. Das ist kleiner als jeder der beiden Widerstände.`,
    q2: (R1, R2, V) => `Zwei Widerstände von ${R1} Ω und ${R2} Ω sind parallel an eine Spannungsquelle mit ${V} V angeschlossen. Wie groß sind die Stromstärke in jedem Widerstand und die Gesamtstromstärke?`,
    f2: ["I₁ (in A)", "I₂ (in A)", "I<sub>ges</sub> (in A)"],
    s2: (V, R1, R2, I1, I2, I) => `Bei der Parallelschaltung liegen an beiden Widerständen ${V} V an. I₁ = ${V} / ${R1} = <b>${I1} A</b>; I₂ = ${V} / ${R2} = <b>${I2} A</b>. Gesamtstromstärke: I<sub>ges</sub> = ${I1} + ${I2} = <b>${I} A</b>.`,
    q3: (I, min) => `Durch eine Lampe fließt ${min} ${plural(min, "Minute", "Minuten")} lang ein Strom von ${I} A. Wie groß ist die Ladung (in Coulomb), die durch sie fließt?`,
    s3: (min, s, I, r) => `Wir rechnen in Sekunden um: ${min} min = ${s} s. q = I · t = ${I} · ${s} = <b>${r} C</b>`,
  },
  po_q: [(V, I) => `Ein Gerät ist an ${V} V angeschlossen, und die Stromstärke beträgt ${I} A. Wie groß ist seine Leistung (in Watt)?`,
    (ap, W, t, mins, d) => `${cap(ap)} mit ${W} W ist ${d} Tage lang jeden Tag ${t} ${mins ? "Minuten" : plural(t, "Stunde", "Stunden")} in Betrieb. Wie viel Energie (in kWh) verbraucht das Gerät insgesamt?`,
    (kwh, pr) => `Du hast ${kwh} kWh verbraucht. Wie viel Euro bezahlst du bei ${pr} €/kWh?`, R0 => `Ein Heizlüfter mit ${R0} Ω wird an 230 V angeschlossen. Wie groß ist seine Leistung (in Watt)?`,
    (R0, I) => `Durch einen Widerstand von ${R0} Ω fließt ein Strom von ${I} A. Welche Leistung (in Watt) wird in Wärme umgewandelt?`],
  po_s: [(V, I, r) => `P = U · I = ${V} · ${I} = <b>${r} W</b>`,
    (W, kW, t, h, mins, d, r) => `Wir rechnen in kW um: ${W} W = ${kW} kW.${mins ? ` Wir rechnen in Stunden um: ${t} min = ${h} h.` : ""} E = P · t = ${kW} · ${h} · ${d} = <b>${r} kWh</b>`,
    (k, p, r) => `${k} · ${p} = <b>${r} €</b>`, (R0, I, r) => `Ohm’sches Gesetz: I = U / R = 230 / ${R0} = ${I} A. Leistung: P = U · I = 230 · ${I} = <b>${r} W</b> (oder mit der Formel für die Wärmewirkung des Stroms: P = I² · R = ${I}² · ${R0}; das Ergebnis ist dasselbe).`,
    (I, R0, r) => `Wärmewirkung des Stroms: P = I² · R = ${I}² · ${R0} = <b>${r} W</b>`],
  po_red: 230,   // Netzspannung zu Hause (V): fq9.potencia
  po_R0: [23, 46, 92, 115, 230],   // Heizlüfter am Netz (Ω): Die Stromstärke geht genau auf
  po_pr: [0.3, 0.35, 0.38, 0.4],   // Strompreis in €/kWh (Lektionen: 0,40)
  aparatos: [["ein Fernseher", 100], ["ein Föhn", 1800], ["eine LED-Lampe", 10], ["ein Computer", 200], ["ein Backofen", 2000], ["eine Spielkonsole", 150], ["ein Heizlüfter", 1500], ["ein Bügeleisen", 2300], ["ein Handy-Ladegerät", 5]],

  // ── Energie ──
  me_q: [(m, v) => `Wie groß ist die kinetische Energie (in Joule) eines Körpers mit einer Masse von ${m} kg bei ${v} m/s?`,
    (m, h) => `Wie groß ist die potenzielle Energie (in Joule) eines Körpers mit einer Masse von ${m} kg in ${h} m Höhe? (g = 9,8 m/s²)`,
    h => `Ein Gegenstand fällt aus der Ruhe aus ${h} m Höhe. Mit welcher Geschwindigkeit (in m/s) kommt er ohne Luftwiderstand am Boden an? (g = 9,8 m/s²)`,
    (h1, h2) => `Ein Wagen der Achterbahn startet in ${h1} m Höhe aus der Ruhe. Wie schnell (in m/s) ist er ohne Reibung an einem Punkt in ${h2} m Höhe? (g = 9,8 m/s²)`,
    v => `Jemand fährt auf Inlineskates mit ${v} m/s und rollt ohne Reibung eine Rampe hinauf. Welche Höhe (in Metern) erreicht die Person? (g = 9,8 m/s²)`],
  me_s: [(m, v, r) => `${EKIN} = ½ · m · v² = ½ · ${m} · ${v}² = <b>${r} J</b>`, (m, h, r) => `${EPOT} = m · g · h = ${m} · 9,8 · ${h} = <b>${r} J</b>`,
    (h, r, v2, exact) => `Die mechanische Energie bleibt erhalten: Oben ist alles potenzielle Energie, unten ist alles kinetische, m · g · h = ½ · m · v². Die Masse steht auf beiden Seiten, also kürzen wir sie: ½ · v² = 9,8 · ${h}, das heißt v² = 2 · 9,8 · ${h} = ${v2}. Damit das Quadrat verschwindet, ziehen wir die Wurzel: v = √${v2} ${exact ? "=" : "≈"} <b>${r} m/s</b>`,
    (h1, h2, dh, half, v2, r, exact) => `Die mechanische Energie bleibt erhalten: m · g · ${h1} = ½ · m · v² + m · g · ${h2}. Die Masse steht in jedem Summanden, also kürzen wir sie: ½ · v² = 9,8 · ${h1} − 9,8 · ${h2} = 9,8 · ${dh} = ${half}. Also ist v² = 2 · ${half} = ${v2}. Damit das Quadrat verschwindet, ziehen wir die Wurzel: v = √${v2} ${exact ? "=" : "≈"} <b>${r} m/s</b>`,
    (v, hv, r, exact) => `Unten ist alles kinetische Energie, oben ist alles potenzielle: ½ · m · ${v}² = m · 9,8 · h. Wir kürzen die Masse: ${hv} = 9,8 · h und h = ${hv} / 9,8 ${exact ? "=" : "≈"} <b>${r} m</b>`],
  cl_sus: ["Wasser", "Öl", "Aluminium", "Eisen", "Kupfer"],   // spezifische Wärmekapazitäten 4180, 2000, 900, 450, 385 (im Code; zuerst Wasser)
  cl_q: [(m, sus, c, t1, t2) => `Wie viel Wärme (in Joule) braucht man, um ${m} kg ${sus} (c = ${c} J/(kg·°C)) von ${t1} °C auf ${t2} °C zu erwärmen?`,
    (m1, t1, m2, t2) => `Man mischt ${m1} kg Wasser von ${t1} °C mit ${m2} kg Wasser von ${t2} °C. Wie groß ist die Mischungstemperatur (in °C)?`],
  cl_s: [(m, c, d, r) => `Q = m · c · ΔT = ${m} · ${c} · ${d} = <b>${r} J</b>`,
    (m1, t1, m2, t2, r, exact) => `Die Mischungstemperatur nennen wir ${TM}. Abgegebene Wärme = aufgenommene Wärme: ${m2} · 4180 · (${t2} − ${TM}) = ${m1} · 4180 · (${TM} − ${t1}). Wir kürzen 4180 und lösen die Klammern auf: ${m2 * t2} − ${m2 === 1 ? "" : m2 + " "}${TM} = ${m1 === 1 ? "" : m1 + " "}${TM} − ${m1 * t1}. Wir bringen ${TM} auf die eine Seite und die Zahlen auf die andere: ${m2 * t2} + ${m1 * t1} = ${m1 + m2} ${TM}, das heißt ${m1 * t1 + m2 * t2} = ${m1 + m2} ${TM}. Also ist ${TM} = ${m1 * t1 + m2 * t2} / ${m1 + m2} ${exact ? "=" : "≈"} <b>${r} °C</b>`],
  re_q: (u, c) => `Einer Maschine werden ${c} J Energie zugeführt, und davon sind ${u} J nutzbar. Wie groß ist ihr Wirkungsgrad (in %)?`,
  re_s: (u, c, r) => `η = E<sub>nutz</sub> / E<sub>zu</sub> · 100 % = ${u} / ${c} · 100 % = <b>${r} %</b>`,
  re_q1: (u, p) => `Ein Kraftwerk erzeugt ${u} MJ Strom mit einem Wirkungsgrad von ${p} %. Wie viel Energie (in MJ) wurde ihm zugeführt?`,
  re_s1: (u, pd, c) => `η = E<sub>elektrisch</sub> / E<sub>zu</sub>, also E<sub>zu</sub> = E<sub>elektrisch</sub> / η = ${u} / ${pd} = <b>${c} MJ</b>`,
  re_q2: (p1, p2) => `Ein Kraftwerk hat einen Wirkungsgrad von ${p1} %, und beim Transport gehen ${p2} % des erzeugten Stroms verloren. Wie viel Prozent der Energie des Brennstoffs kommen an den Steckdosen an?`,
  re_s2: (p1, keep, kd, r) => `Aus je 100 J des Brennstoffs erzeugt das Kraftwerk ${p1} J Strom. Davon kommen ${keep} % an: ${p1} · ${kd} = ${r} J. Gesamtwirkungsgrad: <b>${r} %</b>`,
  re_q3: (V, h, p) => `In einem Wasserkraftwerk mit einem Wirkungsgrad von ${p} % ${V === 1 ? "fällt ein Kubikmeter" : `fallen ${V} Kubikmeter`} Wasser (${V * 1000} kg) ${h} m tief. Wie viel Strom (in kWh) wird dabei erzeugt? (g = 9,8 m/s²; 1 kWh = 3600000 J)`,
  re_s3: (m, h, Ep, pd, El, r) => `Potenzielle Energie: ${EPOT} = m · g · h = ${m} · 9,8 · ${h} = ${Ep} J. Strom: ${Ep} · ${pd} = ${El} J. In kWh: ${El} / 3600000 = <b>${r} kWh</b>`,
  // [Kraftwerk im Dativ, Kette]
  cadenas: [["einem Wärmekraftwerk mit Kohle oder Gas", "chemische → thermische → kinetische → elektrische Energie"], ["einem Kernkraftwerk", "Kernenergie → thermische → kinetische → elektrische Energie"], ["einem Wasserkraftwerk", "potenzielle (Wasser im Stausee) → kinetische → elektrische Energie"], ["einer Windkraftanlage", "kinetische (des Windes) → elektrische Energie"], ["einem Photovoltaikkraftwerk", "Strahlungsenergie (Licht) → elektrische Energie"]],
  cad_q: c => `Welche Kette von Energieumwandlungen läuft in ${c} ab?`,
  cad_s: (c, g) => `In ${c}: <b>${g}</b>. Bei jedem Schritt wird etwas Energie als Wärme abgegeben.`,

  // ── Banken ──
  cientifico: {
    q: x => `Wer ${x}?`,
    cats: ["Marie-Anne Paulze", "Marie Curie", "Lise Meitner", "Rosalind Franklin", "Dorothy Hodgkin", "Margarita Salas"],
    why: ["Sie übersetzte, zeichnete die Geräte und führte Protokoll über die Experimente von Lavoisier.", "Sie entdeckte das Polonium und das Radium und bekam die Nobelpreise für Physik (1903) und für Chemie (1911).", "Sie erklärte mit Otto Frisch die Kernspaltung (1938/39); den Nobelpreis des Jahres 1944 bekam nur Otto Hahn.", "Sie machte mit Raymond Gosling das „Foto 51“, ein Bild der DNA mit Röntgenstrahlung.", "Sie klärte mit Röntgenstrahlung den Aufbau von Penicillin, Vitamin B12 und Insulin auf.", "Die spanische Biochemikerin entdeckte die DNA-Polymerase des Virus phi29, mit der man DNA kopiert."],
    items: [["zeichnete die Geräte und führte Protokoll über die Experimente von Lavoisier", 0], ["übersetzte für Lavoisier die Arbeiten anderer Chemiker ins Französische", 0],
      ["entdeckte das Polonium und das Radium", 1], ["bekam Nobelpreise in zwei verschiedenen Naturwissenschaften", 1],
      ["erklärte mit dem eigenen Neffen Otto Frisch die Kernspaltung", 2], ["ging beim Nobelpreis des Jahres 1944 leer aus, den nur Otto Hahn bekam", 2],
      ["machte das „Foto 51“, das für die Entdeckung der Doppelhelix der DNA entscheidend war", 3], ["fotografierte mit dem Doktoranden Raymond Gosling die DNA mit Röntgenstrahlung", 3],
      ["klärte mit Röntgenstrahlung den Aufbau von Penicillin auf", 4], ["klärte den Aufbau von Vitamin B12 und Jahre später den von Insulin auf", 4],
      ["entdeckte die DNA-Polymerase des Virus phi29", 5], ["war die spanische Biochemikerin, deren Entdeckung man heute zum Kopieren von DNA benutzt", 5]],
    find: null,
  },
  modelo: {
    q: x => `„${cap(x)}.“ Zu welchem Atommodell passt das am besten?`,
    cats: ["Dalton", "Thomson", "Rutherford", "Bohr"],
    why: ["Die Atome sind unteilbar, und die eines Elements sind untereinander gleich.", "In einer positiv geladenen Kugel stecken Elektronen.", "Das Atom hat einen kleinen, dichten, positiven Kern; der Rest ist fast leer.", "Die Elektronen kreisen auf Bahnen mit fester Energie."],
    items: [["Das Atom ist unteilbar", 0], ["Alle Atome eines Elements sind untereinander gleich", 0], ["Das Atom ist eine massive Kugel, wie eine Billardkugel", 0], ["Atome sind unteilbare Kugeln, die sich bei einer Reaktion nur umordnen", 0],
      ["Das Atom ist wie ein Rosinenkuchen", 1], ["Es ist das erste Modell mit Elektronen", 1], ["In einer positiven Kugel stecken Elektronen", 1], ["Es entstand aus der Untersuchung der Kathodenstrahlen", 1],
      ["Mit einer Goldfolie wurde der Atomkern entdeckt", 2], ["Zum ersten Mal hieß es, dass das Atom fast leer ist", 2], ["Einige Alphateilchen prallten an der Goldfolie zurück", 2], ["Zum ersten Mal sitzt fast die gesamte Masse in einem winzigen Kern", 2],
      ["Die Elektronen befinden sich auf Energieniveaus", 3], ["Es erklärt, warum jedes Element Licht bestimmter Farben aussendet", 3], ["Auf seiner Bahn verliert das Elektron keine Energie", 3], ["Springt ein Elektron auf ein anderes Niveau, kann es Licht einer bestimmten Farbe aussenden", 3]],
    find: ["Welcher Satz passt am besten zum Modell von Dalton?", "Welcher Satz passt am besten zum Modell von Thomson?", "Welcher Satz passt am besten zum Modell von Rutherford?", "Welcher Satz passt am besten zum Modell von Bohr?"],
  },
  radiacion: {
    q: x => `„${cap(x)}.“ Um welche Strahlung geht es?`,
    cats: ["Alphastrahlung", "Betastrahlung", "Gammastrahlung"],
    why: ["Ihre Teilchen bestehen aus 2 Protonen und 2 Neutronen: Ein Blatt Papier hält sie auf.", "Sie besteht aus schnellen Elektronen: Einige Millimeter Aluminium halten sie auf.", "Sie ist eine elektromagnetische Welle und dringt sehr weit durch Materie: Nur viel Blei oder Beton schwächt sie ab."],
    items: [["Ein Blatt Papier hält sie auf", 0], ["Ihre Teilchen haben die Ladung +2", 0], ["Sie besteht aus Heliumkernen", 0], ["Sie dringt am wenigsten weit durch Materie", 0], ["Sendet ein Kern sie aus, verliert er 2 Protonen und 2 Neutronen", 0], ["Zwischen zwei geladenen Platten wird sie zur negativen Platte abgelenkt", 0],
      ["Sie dringt durch Papier, aber einige Millimeter Aluminium halten sie auf", 1], ["Sie besteht aus Elektronen", 1], ["Ihre Teilchen haben die Ladung −1", 1], ["Sendet ein Kern sie aus, wird Z um 1 größer, und A ändert sich nicht", 1], ["Sie entsteht, wenn sich ein Neutron des Kerns in ein Proton umwandelt", 1], ["Zwischen zwei geladenen Platten wird sie zur positiven Platte abgelenkt", 1],
      ["Nur dickes Blei oder dicker Beton schwächt sie stark ab", 2], ["Sie hat keine Ladung und keine Masse", 2], ["Sie dringt am weitesten durch Materie", 2], ["Sie gehört zur selben Familie wie Licht und Röntgenstrahlung", 2], ["Zwischen zwei geladenen Platten wird sie nicht abgelenkt", 2]],
    find: ["Welcher Satz beschreibt die Alphastrahlung?", "Welcher Satz beschreibt die Betastrahlung?", "Welcher Satz beschreibt die Gammastrahlung?"],
  },
  elemento: {
    q: x => `Was für ein Element ist ${x}?`,
    // Edelgase sind auch Nichtmetalle: ohne «kein Edelgas» gäbe es zwei richtige Antworten
    cats: ["Metall", "Nichtmetall (kein Edelgas)", "Edelgas"],
    why: ["Metalle glänzen, leiten den Strom gut und geben leicht Elektronen ab.", "Nichtmetalle leiten meistens schlecht und nehmen leicht Elektronen auf.", "Edelgase stehen in der Gruppe 18: Ihre äußerste Schale ist voll besetzt, und sie reagieren fast nie."],
    items: [["Natrium", 0], ["Eisen", 0], ["Calcium", 0], ["Aluminium", 0], ["Kupfer", 0], ["Kalium", 0], ["Magnesium", 0], ["Silber", 0], ["Gold", 0], ["Blei", 0], ["Zink", 0], ["Lithium", 0],
      ["Quecksilber", 0, "Es ist ein Metall, das einzige, das bei Raumtemperatur flüssig ist."],
      ["Sauerstoff", 1], ["Chlor", 1], ["Schwefel", 1], ["Kohlenstoff", 1], ["Stickstoff", 1], ["Phosphor", 1], ["Fluor", 1], ["Iod", 1], ["Brom", 1],
      ["Wasserstoff", 1, "Er steht in der Gruppe 1, ist aber ein Nichtmetall: ein Gas aus H₂-Molekülen."],
      ["Helium", 2], ["Neon", 2], ["Argon", 2], ["Krypton", 2], ["Xenon", 2]],
    find: ["Welches dieser Elemente ist ein Metall?", "Welches dieser Elemente ist ein Nichtmetall, aber kein Edelgas?", "Welches dieser Elemente ist ein Edelgas?"],
  },
  enlace: {
    q: x => `${cap(x)}: Welche Art von Bindung liegt vor?`,
    cats: ["Ionenbindung", "Atombindung", "Metallbindung"],
    why: ["Metall und Nichtmetall: Das Metall gibt Elektronen ab, das Nichtmetall nimmt sie auf.", "Nichtmetalle teilen sich Elektronen.", "Zwischen den Kationen des Metalls bewegen sich Elektronen frei (Elektronengas)."],
    items: [["Natriumchlorid (NaCl)", 0], ["Calciumoxid (CaO)", 0], ["Kaliumfluorid (KF)", 0], ["Magnesiumchlorid (MgCl₂)", 0], ["Kaliumbromid (KBr)", 0], ["ein Salz, das den Strom nur geschmolzen oder in Wasser gelöst leitet", 0],
      ["ein harter, spröder Feststoff, der bei 800 °C schmilzt und in Wasser gelöst den Strom leitet", 0],
      ["Wasser (H₂O)", 1], ["Kohlenstoffdioxid (CO₂)", 1], ["Methan (CH₄)", 1], ["Sauerstoff (O₂)", 1], ["Diamant (C)", 1], ["Ammoniak (NH₃)", 1], ["Chlor (Cl₂)", 1], ["Stickstoff (N₂)", 1],
      ["Kupfer", 2], ["Eisen", 2], ["Gold", 2], ["Aluminium", 2], ["Silber", 2], ["ein Feststoff, der den Strom leitet und sich zu Drähten ziehen lässt", 2]],
    find: ["Bei welchem dieser Stoffe liegt eine Ionenbindung vor?", "Bei welchem dieser Stoffe liegt eine Atombindung vor?", "Bei welchem dieser Stoffe liegt eine Metallbindung vor?"],
  },
  factor: {
    q: x => `${cap(x)}. Was beeinflusst hier die Reaktionsgeschwindigkeit?`,
    cats: ["Temperatur", "Konzentration", "Oberfläche", "Katalysator"],
    why: ["Je höher die Temperatur ist, desto mehr wirksame Zusammenstöße gibt es.", "Mehr Teilchen im selben Volumen stoßen öfter zusammen.", "Je stärker ein Stoff zerkleinert ist, desto größer ist seine Oberfläche.", "Er senkt die Aktivierungsenergie, ohne verbraucht zu werden."],
    items: [["Man bewahrt Milch im Kühlschrank auf", 0], ["Man kocht mit dem Schnellkochtopf", 0, "Im Schnellkochtopf siedet das Wasser bei etwa 120 °C: Die Temperatur ist höher, und das Essen ist schneller gar."], ["Man friert Brot ein, damit es wochenlang hält", 0],
      ["Eine Brausetablette löst sich in warmem Wasser schneller auf als in kaltem", 0], ["Obst reift im Sommer schneller als im Winter", 0],
      ["Man bläst in die Glut, um das Feuer anzufachen", 1], ["Ein Holzspan brennt in reinem Sauerstoff besser als in Luft", 1], ["Konzentrierter Essig greift Kalk schneller an als verdünnter", 1],
      ["Ein Feuer geht aus, wenn man es mit einer Decke abdeckt", 1, "Unter der Decke kommt weniger Sauerstoff an: Bei kleinerer Konzentration gibt es weniger Zusammenstöße, und die Verbrennung hört auf."],
      ["Eine zerstoßene Brausetablette reagiert schneller als eine ganze", 2], ["Sägemehl brennt schneller als ein Baumstamm", 2], ["Sehr dünn geschnittene Kartoffeln sind schneller frittiert", 2],
      ["Man zündet einen Kamin mit dünnen Spänen an, nicht mit ganzen Scheiten", 2], ["Eisenpulver rostet schneller als ein Nagel", 2],
      ["Enzyme im Speichel zerlegen die Stärke im Brot", 3], ["Im Auspuff eines Autos werden giftige Gase an Platin umgewandelt", 3], ["Hefe lässt Wasserstoffperoxid-Lösung sprudeln", 3], ["Enzyme im Waschmittel zersetzen Flecken aus Eiweiß", 3]],
    find: ["Welches Beispiel zeigt den Einfluss der Temperatur?", "Welches Beispiel zeigt den Einfluss der Konzentration?", "Welches Beispiel zeigt den Einfluss der Oberfläche?", "Welches Beispiel zeigt die Wirkung eines Katalysators?"],
  },
  ph: {
    q: x => `Ist ${x} sauer, neutral oder basisch?`,
    cats: ["Sauer", "Neutral", "Basisch"],
    why: ["Der pH-Wert ist kleiner als 7.", "Der pH-Wert ist 7.", "Der pH-Wert ist größer als 7."],
    items: [["Zitronensaft", 0], ["Essig", 0], ["Magensaft", 0], ["Cola", 0], ["eine Lösung mit dem pH-Wert 3", 0], ["Kaffee", 0], ["Joghurt", 0], ["Orangensaft", 0],
      ["reines Wasser", 1], ["eine Lösung mit dem pH-Wert 7", 1], ["destilliertes Wasser", 1], ["Wasser mit gelöstem Kochsalz", 1, "Kochsalz entsteht aus einer Säure und einer Base, die sich neutralisieren: Seine Lösung ist neutral und hat den pH-Wert 7."],
      ["Chlorreiniger", 2], ["Salmiakgeist (Ammoniak in Wasser)", 2], ["gelöstes Natron", 2], ["Seifenwasser", 2], ["eine Lösung mit dem pH-Wert 11", 2], ["Abflussreiniger", 2], ["Natronlauge", 2]],
    find: ["Was davon ist sauer?", "Was davon ist neutral?", "Was davon ist basisch?"],
  },
  leynewton: {
    q: x => `${cap(x)}. Welches Newton’sche Gesetz erklärt das am besten?`,
    cats: ["Erstes Gesetz (Trägheitsgesetz)", "Zweites Gesetz (F = m · a)", "Drittes Gesetz (Kraft und Gegenkraft)"],
    why: ["Ohne resultierende Kraft ändert sich die Geschwindigkeit nicht.", "Die Beschleunigung ist proportional zur Kraft und umgekehrt proportional zur Masse.", "Kräfte treten paarweise auf: Sie sind gleich groß und entgegengesetzt."],
    items: [["Der Bus bremst, und die Fahrgäste bewegen sich weiter nach vorn", 0], ["Ein Eishockey-Puck gleitet über das Eis und wird dabei fast nicht langsamer", 0], ["Man kann eine Tischdecke mit einem Ruck wegziehen, ohne dass die Teller herunterfallen", 0],
      ["Beim Ausschütteln eines Teppichs löst sich der Staub", 0], ["Das Auto fährt an, und dein Kopf bleibt zurück und drückt gegen die Kopfstütze", 0], ["Eine Raumsonde weit weg von allem fliegt ohne Antrieb immer weiter", 0],
      ["Ein beladener Lkw beschleunigt schwächer als ein leerer", 1], ["Schiebst du kräftiger, beschleunigt der Wagen stärker", 1], ["Ein Motorroller beschleunigt mit zwei Personen schwächer als mit einer", 1],
      ["Beim gleichen Tritt fliegt ein normaler Ball schneller weg als ein Medizinball", 1], ["Ein leichtes Auto mit starkem Motor beschleunigt sehr stark", 1],
      ["Eine Rakete steigt auf, weil sie Gase nach unten ausstößt", 2], ["Beim Rudern drückt das Wasser das Boot nach vorn", 2], ["Beim Schuss stößt das Gewehr zurück", 2],
      ["Du springst vom Boot ans Ufer, und das Boot treibt weg", 2], ["Beim Schwimmen drückst du das Wasser nach hinten und kommst voran", 2], ["Beim Gehen drückst du den Boden nach hinten, und der Boden drückt dich nach vorn", 2]],
    find: ["Welche Situation erklärt man am besten mit dem ersten Gesetz (Trägheitsgesetz)?", "Welche Situation erklärt man am besten mit dem zweiten Gesetz (F = m · a)?", "Welche Situation erklärt man am besten mit dem dritten Gesetz (Kraft und Gegenkraft)?"],
  },
  induccion: {
    q: x => `${cap(x)}. Wird in der Spule ein Strom induziert?`,
    cats: ["Ja, es wird ein Strom induziert", "Nein, es wird kein Strom induziert"],
    why: ["Das Magnetfeld in der Spule ändert sich: Es kommt zur Induktion.", "Das Magnetfeld in der Spule ändert sich nicht: Es kommt nicht zur Induktion."],
    items: [["Du bewegst einen Magneten auf eine Spule zu", 0], ["Du ziehst einen Magneten aus einer Spule heraus", 0, "Das Feld ändert sich: Es kommt zur Induktion. Der Strom fließt in die andere Richtung als beim Hineinschieben."], ["Du bewegst die Spule auf einen ruhenden Magneten zu", 0],
      ["Du drehst die Spule zwischen den Polen eines Magneten", 0], ["Du drehst das Rad, das den Magneten im Fahrraddynamo antreibt", 0], ["Direkt neben der Spule schließt du eine zweite Spule an eine Batterie an", 0, "Beim Anschließen wächst das Feld der zweiten Spule von null auf seinen Endwert. Solange es sich ändert, kommt es zur Induktion."],
      ["Ein Magnet liegt ruhig in einer Spule", 1], ["Die Spule und der Magnet bewegen sich gemeinsam und gleich schnell", 1, "Sie bewegen sich nicht gegeneinander: Das Feld in der Spule ändert sich nicht."],
      ["Durch eine zweite Spule daneben fließt ein konstanter Gleichstrom", 1], ["Ein sehr starker Magnet liegt ruhig neben der Spule", 1], ["Die Spule ruht, weit weg von jedem Magneten", 1]],
    find: ["In welcher Situation wird in der Spule ein Strom induziert?", "In welcher Situation wird in der Spule kein Strom induziert?"],
  },
  motorgen: {
    q: x => `${cap(x)}: Arbeitet das Gerät als Motor oder als Generator?`,
    cats: ["Motor (Elektrizität → Bewegung)", "Generator (Bewegung → Elektrizität)"],
    why: ["Es wandelt elektrische Energie in Bewegung um: Auf stromdurchflossene Spulen wirken im Magnetfeld Kräfte.", "Es wandelt Bewegung in elektrische Energie um, durch Induktion (Faraday)."],
    items: [["ein Ventilator", 0], ["ein Mixer", 0], ["eine Bohrmaschine", 0], ["eine Waschmaschine beim Schleudern", 0], ["ein Elektroauto beim Beschleunigen", 0], ["eine elektrische Zahnbürste", 0], ["ein fahrender E-Scooter", 0],
      ["der Dynamo am Fahrrad", 1], ["die Maschine, die in einem Kraftwerk von der Turbine gedreht wird", 1], ["eine Windkraftanlage", 1], ["ein Elektroauto beim Bremsen, wenn es den Akku auflädt", 1], ["eine Taschenlampe mit Kurbel", 1], ["die Lichtmaschine eines Autos mit Benzinmotor", 1]],
    find: ["Was davon arbeitet als Motor?", "Was davon arbeitet als Generator?"],
  },
  central: {
    q: x => `„${cap(x)}.“ Um welches Kraftwerk geht es?`,
    // Auch ein Kernkraftwerk ist ein Wärmekraftwerk: deshalb der Zusatz
    cats: ["Wärmekraftwerk mit Kohle oder Gas", "Kernkraftwerk", "Wasserkraftwerk", "Windkraftanlage", "Photovoltaikkraftwerk"],
    why: ["Es verbrennt einen Brennstoff, um Dampf zu erzeugen.", "Es nutzt die Spaltung von Uran, um Dampf zu erzeugen.", "Es nutzt das Wasser eines Stausees.", "Sie nutzt den Wind.", "Es wandelt Licht direkt in Strom um."],
    items: [["Hier wird Erdgas verbrannt", 0], ["Hier gibt es einen hohen Schornstein, und es wird Kohle verbrannt", 0], ["Hier wird Wasser mit einem fossilen Brennstoff erhitzt", 0],
      ["Hier nutzt man Uran", 1], ["Hier gibt es Kühltürme und einen Reaktor", 1], ["Hier werden Atomkerne gespalten, um Wasser zu erhitzen", 1], ["Hier entstehen radioaktive Abfälle", 1],
      ["Hier gibt es eine Staumauer", 2], ["Hier nutzt man Wasser, das in die Tiefe fällt", 2], ["Hier kann man Wasser in einen Stausee hochpumpen, um Energie zu speichern", 2],
      ["Hier drehen sich Rotorblätter im Wind", 3], ["Diese Anlagen stehen auf Bergrücken und im Meer, wo es viel Wind gibt", 3],
      ["Hier gibt es keine Turbine, nur Module in der Sonne", 4], ["Hier wird Licht in Strom umgewandelt, ohne dass sich etwas dreht", 4], ["Hier wird nachts kein Strom erzeugt", 4]],
    find: ["Was passt zu einem Wärmekraftwerk mit Kohle oder Gas?", "Was passt zu einem Kernkraftwerk?", "Was passt zu einem Wasserkraftwerk?", "Was passt zu einer Windkraftanlage?", "Was passt zu einem Photovoltaikkraftwerk?"],
  },
  renovable: {
    q: x => `${x === "die Meereswellen" ? "Sind" : "Ist"} ${x} eine erneuerbare oder eine nicht erneuerbare Energiequelle?`,
    cats: ["Erneuerbar", "Nicht erneuerbar"],
    why: ["Diese Energiequelle geht nicht zur Neige: Sie erneuert sich auf natürliche Weise.", "Diese Energiequelle geht zur Neige: Auf der Erde gibt es nur eine begrenzte Menge davon."],
    items: [["der Wind", 0], ["die Sonne", 0], ["das Wasser eines Flusses", 0], ["Biomasse (Holz, Erntereste)", 0], ["die Wärme aus dem Inneren der Erde (Geothermie)", 0], ["die Meereswellen", 0],
      ["Kohle", 1], ["Erdöl", 1], ["Erdgas", 1], ["Uran", 1]],
    find: ["Welche dieser Energiequellen ist erneuerbar?", "Welche dieser Energiequellen ist nicht erneuerbar?"],
  },
});
// Massenverhältnis zweier Elemente: «Im Wasser kommen auf 1 g Wasserstoff 8 g Sauerstoff.»
function verh(a, b, A, B, C) { return `${C === "Wasser" ? "Im" : "In"} ${C} ${+String(b).replace(",", ".") === 1 ? "kommt" : "kommen"} auf ${a} g ${A} ${b} g ${B}.`; }
// ── Letzter Schliff der ganzen Aufgabe (gen/fq9.js ruft S.fq9.post nach dem Runden auf) ──
// Kein DE.wrap(S): fin sucht die Zahlen in der Lösung, und dort dürfen vorher weder U+00A0 noch Ziffernlücken stehen.
// DE.tidy: 12 500 und U+00A0 vor cm, kg, N, J, V, Ω, °C, %…; UNIT: was dort fehlt (u, atm, ppm, µC…) und Einheiten nach Hochzahlen (10⁻⁶ C).
const UNIT = /(\d(?:<\/b>)?) (?=(?:u|atm|mmHg|ppm|[MG]W|GB|Byte|[nµμ]?C|[µμn][msg])(?![\p{L}\d]))/gu;
const HOCH = /([⁰¹²³⁴⁵⁶⁷⁸⁹](?:<\/b>)?) (?=(?:[ck]?m[²³]?|k?g|s|L|W|C|Byte|N·m²)(?![\p{L}\d²³]))/gu;
const fx = s => DE.tidy(s).replace(UNIT, "$1\u00a0").replace(HOCH, "$1\u00a0");
// fq9.cientifico: «Klärte … auf: <b>Dorothy Hodgkin</b>.» beginnt auf Deutsch mit dem Verb; in der Lösung steht nur der Name mit der Begründung.
const WER = new RegExp(`^[^<]*: (?=<b>(?:${S.cientifico.cats.join("|")})</b>)`);
S.post = it => {
  // «4 Ziffern», «4 signifikante Ziffern»: dropUnit nimmt nur ganze Wortgruppen (ohne Leerzeichen verglichen)
  if (/signifikante Ziffern hat/.test(it.q)) it.unit = ["signifikante Ziffern", "signifikante Ziffer", "Ziffern", "Ziffer"];
  if (typeof it.sol === "string") it.sol = it.sol.replace(WER, "");
  for (const k of ["q", "sol", "hint", "ansHtml"]) if (typeof it[k] === "string") it[k] = fx(it[k]);
  if (Array.isArray(it.opts)) it.opts = it.opts.map(fx);
  (it.fields || []).forEach(f => { for (const k of ["label", "ansHtml"]) if (typeof f[k] === "string") f[k] = fx(f[k]); });
  return it;
};
})();
