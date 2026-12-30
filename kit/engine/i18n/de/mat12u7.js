/* WikiAula — Texte von gen/mat12u7.js (Mathematik, Klasse 12, Kapitel 7–11: Grenzwerte und Stetigkeit, Ableitungen,
   unbestimmte Integrale, Integralrechnung, Wahrscheinlichkeit), auf Deutsch. Fragen mit „du“ (Imperativ), Lösungen mit „wir“.
   Schiefe Asymptote und Tangente y = mx + b; Intervalle ]a; b[ und [a; b]; P_B(A); K(x) für Kosten, O(x) für die Oberfläche;
   Flächeninhalte in FE; Treffer statt „éxito“. Kartenspiel mit 52 Karten, Notenpunkte von 0 bis 15. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m12 = G.m12 || {};
const DE = window.WA.I18N.de.gram;
const neg = n => n < 0 ? "−" + Math.abs(n) : String(n);
const pn = n => n < 0 ? `(${neg(n)})` : String(n);
const pt = s => String(s).startsWith("−") ? `(${s})` : String(s);          // negativer Text in Klammern
const dec = x => String(x).replace("-", "−").replace(".", ",");
const num = s => Number(String(s).replace("−", "-").replace(",", "."));
// gerundeter Wert mit n Nachkommastellen: 4,9 → 4,90; genaue Werte bleiben kurz
const nk = (s, n) => { const [a, b = ""] = dec(s).split(","); return n ? `${a},${b.padEnd(n, "0")}` : a; };
const EQ = (ex, r, n = 2) => ex ? `= <b>${dec(r)}</b>` : `≈ <b>${nk(r, n)}</b>`;
const plus = s => String(s).startsWith("−") ? `− ${String(s).slice(1)}` : `+ ${s}`;   // zweiter Summand
const ko = c => c === "1" ? "" : c === "−1" ? "−" : `${c} · `;              // Faktor vor einem Term: 1 und −1 ohne Ziffer
const eh = k => String(k) === "1" ? "e" : `e<sup>${k}</sup>`;
const SEMI = s => String(s).replace(/, /g, "; ");
const IV = s => String(s).replace(/, /g, ";\\ ");                            // $[0, 3]$ → $[0;\ 3]$
const XB = s => String(s).replace(/2x\(x\)/g, "2x\\cdot x").replace(/\(x\)\^/g, "x^").replace(/\(x\)\\,/g, "x\\,").replace(/- \(x\)\}/g, "- x}");   // überflüssige Klammern aus dem Code
const FE = r => `${r} FE`;
const HUN = "(Wenn das Ergebnis nicht genau ist, runde auf Hundertstel.)";
const BR = "(Gib das Ergebnis als Bruch an.)";
const P4 = "(Wenn nötig, runde auf 4 Nachkommastellen.)";
const PB = (b, a) => `P<sub>${b}</sub>(${a})`;
const PARB = "(Bei einer Parabel ist c immer die Mitte des Intervalls.)";
const EUR = p => (p > 9 ? `${p}\u202f` : p) + "000";                       // 5 → 5000, 10 → 10 000
const A2 = a => a === 1 ? "" : `${a} · `;
const T = {
  ord_l: "b",   // y-Achsenabschnitt (y = mx + b): Eingabefeld und LaTeX des Codes
  // ── Kapitel 7 ──
  lc_bz_q: f => `Gegeben ist ${f}. In welchem dieser Intervalle hat f nach dem Nullstellensatz mit Sicherheit eine Nullstelle?`,
  lc_bz_qe: (eq, f) => `Um herauszufinden, wo die Gleichung ${eq} eine Lösung hat, bringt man alles auf eine Seite: ${f} = 0. In welchem dieser Intervalle liegt nach dem Nullstellensatz mit Sicherheit eine Lösung?`,
  lc_bz_why: ["Die Funktion f ist eine Summe von Funktionen, die auf ganz ℝ stetig sind; sie ist also auf jedem abgeschlossenen Intervall stetig", "Die Funktion f ist eine Summe von Funktionen, die für x &gt; 0 stetig sind (nur dort ist ln x definiert); sie ist also auf jedem Intervall [a; b] mit a &gt; 0 stetig", "Die Funktion f ist eine Differenz von Funktionen, die auf ganz ℝ stetig sind; sie ist also auf jedem abgeschlossenen Intervall stetig", "Die Funktion f ist ein Polynom, also auf jedem abgeschlossenen Intervall stetig"],
  lc_bz_s: (why, a, b, vals) => `${why}. Funktionswerte an den Rändern der angebotenen Intervalle: ${vals.replace(/, (?=f\()/g, "; ").replace(/≈ (−?\d+(?:,\d+)?)/g, (m, v) => `≈ ${nk(v, 2)}`)}. Nur bei [${a}; ${b}] haben f(${a}) und f(${b}) verschiedene Vorzeichen: Nach dem Nullstellensatz gibt es mindestens eine Nullstelle in <b>]${a}; ${b}[</b>. Bei den anderen Intervallen haben die Randwerte jeweils dasselbe Vorzeichen; dort sagt der Satz nichts aus.`,
  lc_bz2_q: (eq, a, b) => `Mit dem Nullstellensatz soll gezeigt werden, dass die Gleichung ${eq} in ]${a}; ${b}[ eine Lösung hat. Dazu bringt man alles auf die linke Seite und schreibt f(x) = 0. Berechne f(${a}) und f(${b}). Runde auf Hundertstel.`,
  lc_bz2_s: (eq, f, why, a, fa, b, fb) => `1. Alles auf eine Seite: Aus ${eq} wird f(x) = 0 mit ${f}. 2. ${why}. 3. f(${a}) = <b>${fa}</b> und f(${b}) ≈ <b>${nk(fb, 2)}</b> haben verschiedene Vorzeichen. 4. Nach dem Nullstellensatz gibt es ein c ∈ ]${a}; ${b}[ mit f(c) = 0, also eine Lösung der Gleichung.`,
  lc_lim_q: e => `Berechne ${e}.`,
  lc_rf0: " (mit 0 für fehlende Potenzen)",
  lc_rf: (a, cs, s1, s2, s3) => `Horner-Schema mit ${a} und den Koeffizienten ${cs.replace(/ {2}/g, "; ")}: Wir übernehmen die 1; ${s1}; ${s2}; ${s3} (Rest 0)`,
  lc_ru_s: (a, rf, cq, den, lim, v) => {
    const f = `(x ${a.startsWith("−") ? `+ ${a.slice(1)}` : `− ${a}`})`, L = lim.replace(/ = \\frac\{(-?\d+)\}\{(-?\d+)\}\$$/, (m, n, d) => d === "1" || v === `$\\frac{${n}}{${d}}$` ? "$" : m);
    return `Setzen wir x = ${a} ein, ergibt sich 0/0. Zähler und Nenner sind also durch ${f} teilbar. ${rf}: Der Quotient ist ${cq}. Nenner: ${den}. Wir kürzen den Faktor ${f}: ${L} = <b>${v}</b>.`; },
  lc_lat_q: (f, a) => `Gegeben ist ${f}. Wie lauten der linksseitige und der rechtsseitige Grenzwert an der Stelle x = ${a}?`,
  lc_lat_o: ["links +∞, rechts +∞", "links +∞, rechts −∞", "links −∞, rechts +∞", "links −∞, rechts −∞"],
  lc_lat_s: (xa, a, k, sq) => `Setzen wir ein, ergibt sich ${k}/0: Die einseitigen Grenzwerte sind unendlich, und ihr Vorzeichen hängt von Zähler und Nenner ab. Der Zähler geht gegen ${k}. ` + (sq ? `Der Nenner ist ein Quadrat: Er geht von beiden Seiten mit positiven Werten gegen 0. ` : `Der Nenner ${xa} geht von links (x &lt; ${a}) mit negativen und von rechts (x &gt; ${a}) mit positiven Werten gegen 0. `) + `Ergebnis: `,
  lc_rt_s: (minus, k2, b, c, den, v) => `Wir dividieren Zähler und Nenner durch x. ` + (minus ? `Für x &lt; 0 ist x = −√(x²); unter der Wurzel wird also durch x² dividiert, und davor steht ein Minuszeichen. ` : `Für x &gt; 0 ist x = √(x²); unter der Wurzel wird also durch x² dividiert. `) + `Der Bruch wird zu ${minus ? "−" : ""}√(${k2} + ${b}/x²)/(${den}) und geht gegen ${minus ? "−" : ""}√${k2}/${pt(c)} = <b>${v}</b>.`,
  lc_cj_s: (bx, b, v, bt, bf) => `Der Term hat die Form ∞ − ∞ und enthält eine Wurzel. Wir erweitern mit dem konjugierten Term: (√(x² ${bx}) − x)(√(x² ${bx}) + x) = x² ${bx} − x² = ${bt}. Es bleibt ${bt}/(√(x² ${bx}) + x). Wir dividieren Zähler und Nenner durch x: ${b}/(√(1 ${bf}) + 1) → <b>${v}</b>.`,
  lc_e_q: e => `${e} hat die Form 1<sup>∞</sup> und ist gleich e<sup>L</sup>. Welchen Wert hat L?`,
  lc_e_s: (g, L) => `Formel für 1<sup>∞</sup>: Der Grenzwert ist e<sup>L</sup> mit L = lim g · (f − 1); dabei ist f die Basis und g der Exponent. g · (f − 1) = ${g}. Also ist <b>L = ${L}</b>.`,
  lc_as_eq: f => `Welche waagerechten Asymptoten hat ${f}? Gib den Wert von y für x → +∞ und für x → −∞ an.`,
  lc_as_es: (a, b, c, bc) => { const em = "e<sup>−x</sup>", C = c === 1 ? em : `${c} · ${em}`, B = b === "0" ? "" : b.startsWith("−") ? ` − ${ko(b.slice(1))}${em}` : ` + ${ko(b)}${em}`;
    return `Für x → +∞ wächst eˣ unbegrenzt. Wir dividieren Zähler und Nenner durch eˣ: ${B ? `(${a}${B})` : a}/(1 + ${C}) → ${a}, also ist <b>y = ${a}</b> eine Asymptote. Für x → −∞ gilt eˣ → 0, der Bruch geht also gegen ${c === 1 ? "" : `${b}/${c} = `}${bc}: Asymptote <b>y = ${bc}</b>. Beide Seiten untersucht man getrennt.`; },
  lc_as_oq: f => `${f} hat eine schiefe Asymptote y = mx + b. Berechne m und b.`,
  lc_as_os: (m, n, y, div, den) => `${m}; ${n}. Die Asymptote ist <b>${y}</b>. (Kürzer: Die Polynomdivision ergibt ${div}, und der Rest geteilt durch ${den} geht gegen 0.)`,
  lc_as_rq: (f, s) => `${f} hat für x → ${s} eine schiefe Asymptote y = mx + b. Berechne m und b.`,
  lc_as_rs: (minus, bx, b, m, n) => { const bf = `√(1 ${bx.replace("x", "")}/x)`, bX = `${b}x`;
    return (minus ? `Für x → −∞ ist x negativ, also √(x²) = −x. m = lim f(x)/x = lim (−${bf}) = <b>−1</b>. b = lim (f(x) − mx) = lim (√(x² ${bx}) + x) hat die Form ∞ − ∞. Mit dem konjugierten Term erhalten wir ${bX}/(√(x² ${bx}) − x), und nach dem Dividieren durch x bleibt ${b}/(−${bf} − 1) → ${b}/(−2), also <b>b = ${n}</b>.`
      : `Für x → +∞ ist m = lim f(x)/x = lim ${bf} = <b>1</b>. b = lim (√(x² ${bx}) − x) hat die Form ∞ − ∞. Mit dem konjugierten Term erhalten wir ${bX}/(√(x² ${bx}) + x), und nach dem Dividieren durch x bleibt ${b}/(${bf} + 1) → ${b}/2, also <b>b = ${n}</b>.`) + ` Asymptote: y = ${m === 1 ? "" : "−"}x ${plus(n)}.`; },
  lc_ct1_q: f => `Bestimme a so, dass ${f} auf ganz ℝ stetig ist.`,
  lc_ct1_s: (p, mult, k, a, arg) => `Jeder Abschnitt ist auf seinem Intervall stetig (der Logarithmus, weil ${arg} &gt; 0 ist für x &gt; ${p}). Es fehlt die Nahtstelle x = ${p}. Von links und an der Stelle selbst: ${mult ? `a · e<sup>0</sup> = a` : `e<sup>0</sup> + a = 1 + a`}. Von rechts: ${k === "0" ? "ln 1 = 0" : `ln 1 ${plus(k)} = ${k}`}. Wir setzen gleich: ${mult ? `<b>a = ${a}</b>` : `1 + a = ${k}, also <b>a = ${a}</b>`}.`,
  lc_ct_q: f => `Bestimme a und b so, dass ${f} auf ganz ℝ stetig ist.`,
  lc_ct_s: (q, pq, q2b, one, K, b, p, pp, pb, p2, bp2, a) => `Jeder Abschnitt ist stetig. Es fehlen die Nahtstellen: Dort müssen beide einseitigen Grenzwerte und der Funktionswert übereinstimmen. Bei x = ${q}: von links (Abschnitt b · x²) b · ${pq}² = ${q2b}, von rechts und an der Stelle selbst ${K}. Wir setzen gleich: ${one ? `<b>b = ${b}</b>` : `${q2b} = ${K}, also <b>b = ${b}</b>`}. Bei x = ${p}: von links (Abschnitt x + a) ${p} + a, von rechts und an der Stelle selbst b · ${pp}² = ${pb} · ${p2} = ${bp2}. Wir setzen gleich: ${p} + a = ${bp2}, also <b>a = ${a}</b>.`,
  // ── Kapitel 8 ──
  dv_der_q: f => `Bestimme a und b so, dass ${f} auf ganz ℝ differenzierbar ist.`,
  dv_der_s: (c, pc, c2, k, b, bck, v, a) => `Zuerst die Stetigkeit bei x = ${c} (wo eine Funktion differenzierbar ist, da ist sie auch stetig): von links ${pc}² + a = ${c2} + a, von rechts b · ${pc}${k}. Dann die Differenzierbarkeit: f′(x) ist links 2x und rechts b, also 2 · ${pc} = b und damit <b>b = ${b}</b>. Wir setzen b in die Stetigkeitsbedingung ein: ${c2} + a = ${bck} = ${v}, also <b>a = ${a}</b>.`,
  dv_derexp_s: (c0, ek, k, ka, eqb, b) => `Zuerst die Stetigkeit bei x = 0: von links a · e<sup>0</sup> = a, von rechts 0² + b · 0 ${plus(c0)} = ${c0}. Also ist <b>a = ${c0}</b>. Dann die Differenzierbarkeit: f′(x) ist links ${k}a · e<sup>${ek}</sup> (Kettenregel) und rechts 2x + b. Bei x = 0 ergibt sich links ${ka} und rechts b, also ${eqb} = <b>${b}</b>.`,
  dv_dep_f: ["Seite der Grundfläche (m)", "Höhe (m)"],
  dv_abs_q: (f, x0) => `Ist ${f} an der Stelle x = ${x0} differenzierbar?`,
  dv_abs_s: [
    (k, k2, k2x) => `Wir lösen den Betrag auf und sehen uns das Vorzeichen in der Nähe von x = ${k} an: x² − ${k2} ist links negativ und rechts positiv. Links ist f(x) = ${k2} − x² und f′(${k}⁻) = −2 · ${k} = −${k2x}; rechts ist f(x) = x² − ${k2} und f′(${k}⁺) = ${k2x}. Die einseitigen Ableitungen stimmen nicht überein (der Graph hat einen Knick): <b>Nein</b>, f ist dort nicht differenzierbar.`,
    (k, k2, k2x) => `Links von ${k} ist |x − ${k}| = −(x − ${k}), also f(x) = −(x − ${k})² mit f′(x) = −2(x − ${k}) → 0. Rechts ist f(x) = (x − ${k})² mit f′(x) = 2(x − ${k}) → 0. Beide einseitigen Ableitungen sind 0: <b>Ja</b>, f ist dort differenzierbar (stetig und ohne Knick).`,
    (k, k2, k2x) => `In der Nähe von x = 0 ist x² − ${k2} negativ (bei 0 ist der Wert −${k2}). Dort ist also f(x) = ${k2} − x², ein Polynom: <b>Ja</b>, f ist dort differenzierbar, und f′(0) = 0. (Fraglich sind nur die Stellen x = ±${k}, an denen der Term im Betrag 0 wird.)`],
  dv_rp_q: (f, p, L) => `Bestimme a, b und c so, dass ${f} auf [0; ${L}] die Voraussetzungen des Satzes von Rolle erfüllt.`,
  dv_rp_s: (p, L, p2, p2x, a, b, c, x0) => `Es gibt drei Bedingungen. Stetigkeit bei x = ${p}: ${p2} + ${p === 1 ? "" : p}a = ${p === 1 ? "" : p}b + c. Differenzierbarkeit bei x = ${p}: f′(x) ist links 2x + a und rechts b, also ${p2x} + a = b. Und f(0) = f(${L}): 0 = ${L}b + c. Wir setzen b = ${p2x} + a und c = −${L}b in die erste Gleichung ein und lösen auf: <b>a = ${a}</b>, <b>b = ${b}</b> und <b>c = ${c}</b>. Für x &lt; ${p} wird dann f′(x) = 2x + a an der Stelle ${x0} null. Sie liegt in ]0; ${L}[: Das ist die Stelle, die der Satz von Rolle garantiert.`,
  dv_hip_q: (f, a, b) => `Welche Voraussetzung des Satzes von Rolle ist für ${f} auf [${a}; ${b}] nicht erfüllt?`,
  // die ersten beiden schließen sich aus: Eine Funktion, die nicht stetig ist, ist auch nicht differenzierbar
  dv_hip_o: ["f ist auf dem Intervall nicht stetig", "f ist stetig, aber im Inneren nicht überall differenzierbar", "f(a) ≠ f(b)", "Keine: Alle sind erfüllt"],
  dv_hip_s: [
    (k, a, b) => `Es ist f(${a}) = f(${b}), und f ist stetig (wie jeder Betrag einer stetigen Funktion). Aber bei x = ${k} hat der Graph einen Knick: Die einseitigen Ableitungen sind −1 und 1. Es fehlt die <b>Differenzierbarkeit</b>.`,
    (k, a, b) => `Bei x = ${k}, also mitten in [${a}; ${b}], wird der Nenner 0: f ist dort nicht definiert und geht gegen +∞. Es fehlt die <b>Stetigkeit</b> (und der Satz von Rolle sagt nichts aus, obwohl f(${a}) = f(${b}) ist).`,
    (k, a, b, fa, fb) => `Es ist ein Polynom, also stetig und differenzierbar. Aber f(${a}) = ${fa} und f(${b}) = ${fb} sind verschieden: Es fehlt <b>f(a) = f(b)</b>.`,
    (k, a, b, fa, fb, v, fd) => `Es ist ein Polynom (stetig und differenzierbar), und es ist f(${a}) = f(${b}) = ${v}: <b>Alle</b> Voraussetzungen sind erfüllt. Nach dem Satz von Rolle gibt es ein c mit f′(c) = 0: ${fd.replace(/([+-]) ?\$$/, "$1 1$$")} wird am Scheitelpunkt der Parabel null, und der liegt im Inneren des Intervalls.`],
  dv_nsol_q: e => `Wie viele reelle Lösungen hat die Gleichung ${e}?`,
  dv_nsol_s: (m3, m, mm, fa, mp, fb, three, q) => `Mit f(x) = x³ − ${m3}x ${q} ist f′(x) = 3x² − ${m3}, und das wird nur bei x = ${mm} und x = ${mp} null. Nach dem Satz von Rolle läge zwischen zwei Nullstellen von f immer eine von f′. Also hat f <b>höchstens 3</b> Nullstellen, höchstens eine in jedem der Abschnitte ]−∞; ${mm}[, ]${mm}; ${mp}[ und ]${mp}; +∞[. Es ist f(${mm}) = ${fa} und f(${mp}) = ${fb}. ` + (three ? `f(${mm}) &gt; 0 &gt; f(${mp}), und f verläuft von −∞ nach +∞: Nach dem Nullstellensatz liegt in jedem Abschnitt eine Nullstelle. Es gibt <b>3 Lösungen</b>.` : `Beide Werte haben dasselbe Vorzeichen. Also wechselt f nur in einem der Abschnitte das Vorzeichen (Nullstellensatz), und in den anderen wird f nicht null (f ist in jedem monoton): Es gibt <b>1 Lösung</b>.`),
  dv_tvm_q: (f, a, b) => `Bestimme für ${f} auf [${a}; ${b}] die Stelle c, die der Mittelwertsatz garantiert.`,
  dv_tvm_s: (a, b, chord, m, fd, eq, c, extra) => { const ex = extra === PARB;
    return `Voraussetzungen: f ist ein Polynom, also auf [${a}; ${b}] stetig und auf ]${a}; ${b}[ differenzierbar. Steigung der Sehne: (f(${b}) − f(${a}))/(${b} − ${pt(a)}) = ${chord} = ${m}. Es ist ${fd}. Gesucht ist c mit f′(c) = ${m}: ${eq}, also <b>c ${ex ? `= ${c}` : `= ${b}/√3 ≈ ${nk(c, 2)}`}</b>. Diese Stelle liegt in ]${a}; ${b}[.${extra ? " " + extra : ""}`; },
  dv_tvm_par: PARB,
  dv_tvm_cub: (b, c) => `(Die negative Lösung −${b}/√3 ≈ −${nk(c, 2)} liegt nicht im Intervall.)`,
  dv_dec: " " + HUN,
  dv_tvm_raiz: (a, b, chord, m, sc, c) => `Voraussetzungen: √x ist auf [${a}; ${b}] stetig und auf ]${a}; ${b}[ differenzierbar (nur bei x = 0 nicht, und diese Stelle liegt nicht im Inneren). Steigung der Sehne: (√${b} − √${a})/(${b} − ${a}) = ${chord} = ${m}. Es ist f′(x) = 1/(2√x). Gesucht ist c mit 1/(2√c) = ${m}: 2√c = ${m.replace("1/", "")}, √c = ${sc}, also <b>c = ${c}</b>. Diese Stelle liegt in ]${a}; ${b}[.`,
  dv_rolle_q: (f, a, b) => `Für ${f} gilt f(${a}) = f(${b}). Bestimme die Stelle c in ]${a}; ${b}[, die der Satz von Rolle garantiert.`,
  dv_rolle_s: (a, b, fd, eq, c) => `Voraussetzungen: f ist ein Polynom (auf [${a}; ${b}] stetig und auf ]${a}; ${b}[ differenzierbar), und es ist f(${a}) = f(${b}). Nach dem Satz von Rolle gibt es ein c mit f′(c) = 0: Es ist ${fd}, und aus ${eq} folgt <b>c = ${c}</b>. Diese Stelle liegt in ]${a}; ${b}[.`,
  dv_lh_q: e => `Berechne ${e}.`,
  dv_lhe_q: e => `${e} hat die Form 1<sup>∞</sup> und ist gleich e<sup>L</sup>. Berechne L, indem du logarithmierst.`,
  dv_lh2_s: [
    k => k === 1 ? `Der Term hat die Form 0 · ∞. Wir schreiben x in den Nenner und lassen den Logarithmus im Zähler (er lässt sich leicht ableiten): x · ln x = ln x / (1/x) hat die Form ∞/∞. Regel von de L’Hospital: (1/x)/(−1/x²) = −x → <b>0</b>.` : `Der Term hat die Form 0 · ∞. Wir schreiben die Potenz in den Nenner und lassen den Logarithmus im Zähler (er lässt sich leicht ableiten): x<sup>${k}</sup> · ln x = ln x / x<sup>−${k}</sup> hat die Form ∞/∞. Regel von de L’Hospital: (1/x)/(−${k}x<sup>−${k + 1}</sup>) = −x<sup>${k}</sup>/${k} → <b>0</b>.`,
    () => `Der Term hat die Form ∞ − ∞. Wir bilden den gemeinsamen Nenner: (eˣ − 1 − x)/(x(eˣ − 1)) hat die Form 0/0. Regel von de L’Hospital: (eˣ − 1)/(eˣ − 1 + x · eˣ), wieder 0/0. Noch einmal: eˣ/(2eˣ + x · eˣ) → <b>1/2</b>.`,
    (a, ax, a2, L) => { const X = a === 1 ? " x" : `(${ax})`, k = a === 1 ? "" : a;
      return `Ist der Grenzwert e<sup>L</sup>, dann ist L der Grenzwert des Logarithmus: ln((cos${X})<sup>1/x²</sup>) = ln(cos${X})/x² hat die Form 0/0. Regel von de L’Hospital: (−${k} sin${X}/cos${X})/(2x) = −${k} tan${X}/(2x), wieder 0/0. Noch einmal: −${a2}/(2 cos²${X}) → <b>L = ${L}</b>.`.replace(/− (?=sin|tan)/g, "−"); }],
  dv_lhp_qa: e => `Für welchen Wert von a ist ${e} endlich?`,
  dv_lhp_qv: e => `Die Zahl a ist so gewählt, dass ${e} endlich ist. Berechne diesen Grenzwert.`,
  dv_lhp_s: (ex, k, kc, v) => { const c = kc === "1" ? "" : kc, c2 = k === 1 ? "" : k * k;
    return `Für x = 0 ist der Zähler ${ex ? "1 + 0 − 1" : "ln 1 + 0"} = 0, egal welchen Wert a hat: Der Term hat die Form 0/0. Regel von de L’Hospital: (${ex ? `${c}e<sup>${c}x</sup>` : `${kc}/(1 + ${c}x)`} + a)/(2x). Der Nenner geht gegen 0 und der Zähler gegen ${kc} + a. Ist das nicht 0, dann ist der Grenzwert nicht endlich. Er kann also nur endlich sein, wenn sich wieder 0/0 ergibt: <b>a = −${k}</b>. Mit a = −${k} wenden wir die Regel noch einmal an: ${ex ? `${c2}e<sup>${c}x</sup>/2` : `(−${k * k}/(1 + ${c}x)²)/2`}. Der Grenzwert ist <b>${v}</b>.`; },
  dv_lh_s: [
    (z, b, end) => `Der Term hat die Form 0/0. Regel von de L’Hospital: Wir leiten Zähler und Nenner getrennt ab. ${b === "1" ? z : `(${z})/${b}`} → ${end}.`,
    (z, b, end) => `Der Term hat die Form 0/0. Regel von de L’Hospital: Wir leiten Zähler und Nenner getrennt ab. ${b === "1" ? z : `(${z})/${b}`} → ${end}.`,
    (z, b, end) => `Der Term hat die Form 0/0 (ln 1 = 0). Regel von de L’Hospital: Die Ableitung des Zählers ist ${z}, die des Nenners ${b}. ${b === "1" ? z : `(${z})/${b}`} → ${end}.`,
    (s1, c2, end) => `Der Term hat die Form 0/0. Regel von de L’Hospital: ${/·/.test(s1) ? `(${s1})` : s1}/(2x), immer noch 0/0. Noch einmal: ${/·/.test(c2) ? `(${c2})` : c2}/2 → ${end}.`,
    end => `Der Term hat die Form 0/0. Wir wenden die Regel von de L’Hospital dreimal an: (1 − cos x)/(3x²) → sin x/(6x) → cos x/6 → ${end}.`,
    (chain, n, end) => `Der Term hat die Form ∞/∞. Wir wenden die Regel von de L’Hospital ${["", "einmal", "zweimal", "dreimal", "viermal"][n]} an: ${chain}. Der Zähler ist jetzt konstant, und der Nenner eˣ wächst unbegrenzt: Der Grenzwert ist ${end}.`,
    (b, a, end) => `Der Term hat die Form 0/0 (ln 1 = 0). Regel von de L’Hospital: 2x / (1/(x − ${b})) = 2x · (x − ${b}) → 2 · ${a} · 1 = ${end}.`],
  dv_caja_min: v8 => ` Probe: O″(x) = 2 + ${v8}/x³ &gt; 0 für x &gt; 0, es ist also ein <b>Minimum</b>.`,
  dv_cajat_q: V => `Eine Schachtel <b>mit Deckel</b> hat eine quadratische Grundfläche und ein Volumen von ${V} cm³. Sie soll mit möglichst wenig Material hergestellt werden. Welche Maße muss sie haben?`,
  dv_cajat_s: (V, V4, x, V8) => `Mit der Seite x der Grundfläche und der Höhe h ist x²h = ${V}, also h = ${V}/x². Oberfläche mit Deckel: O(x) = 2x² + 4xh = 2x² + ${V4}/x. O′(x) = 4x − ${V4}/x² = 0, also x³ = ${V}, <b>x = ${x} cm</b> und <b>h = ${V}/${x * x} = ${x} cm</b>: Es ist ein Würfel. Probe: O″(x) = 4 + ${V8}/x³ &gt; 0, es ist also ein Minimum.`,
  dv_dep_q: (V, pb, pp) => `Ein oben offener Behälter mit quadratischer Grundfläche soll ${V} m³ fassen. Das Material für den Boden kostet ${pb} €/m², das für die Seitenwände ${pp} €/m². Bei welchen Maßen sind die Kosten am kleinsten?`,
  dv_dep_s: (V, pb, pp, c4, pb2, x3, x, h, c8) => `Mit der Seite x der Grundfläche und der Höhe h ist x²h = ${V}, also h = ${V}/x². Kosten: K(x) = ${pb} · x² + ${A2(pp)}4xh = ${pb}x² + ${c4}/x. K′(x) = ${pb2}x − ${c4}/x² = 0, also x³ = ${c4}/${pb2} = ${x3}, <b>x = ${x} m</b> und <b>h = ${V}/${x * x} = ${h} m</b>. Probe: K″(x) = ${pb2} + ${c8}/x³ &gt; 0, es ist also ein Minimum.`,
  dv_min: "Minimum", dv_max: "Maximum",
  dv_es1_q: f => `Bestimme für ${f} die Extremstelle und die Wendestelle (die x-Werte).`,
  dv_es1_f: ["Extremstelle x", "Wendestelle x"],
  dv_es1_s: (kx, pk, t1, t2, kc, e1, e2, tipo) => { const E = `e<sup>${kx}</sup>`;
    return `Produkt- und Kettenregel: f′(x) = ${E} + x · ${pk}${E} = (${t1}) · ${E}. Die Exponentialfunktion wird nie null, also ist f′(x) = 0 nur für ${t1} = 0: Extremstelle <b>x = ${e1}</b>. Wir leiten noch einmal ab: f″(x) = ${pk}${E} + (${t1}) · ${pk}${E} = ${kc}(${t2}) · ${E}. Das wechselt bei ${t2} = 0 das Vorzeichen: Wendestelle <b>x = ${e2}</b>. (An der Extremstelle ist f″(x) ${tipo === "Minimum" ? "positiv" : "negativ"}: Es ist ein ${tipo}.)`; },
  dv_es2_q: f => `Bestimme die Stellen (x-Werte), an denen ${f} ein lokales Maximum und ein lokales Minimum hat.`,
  dv_es2_f: ["Maximum bei x", "Minimum bei x"],
  dv_es2_s: (d, fd, xmax, xmin, as) => `Definitionsmenge: ℝ ohne x = ${d} (senkrechte Asymptote). Quotientenregel: ${XB(fd)}. f′(x) = 0 gilt, wenn der Zähler 0 ist: x = ${xmax} und x = ${xmin}. Vorzeichen von f′ (der Nenner ist positiv): + links von ${xmax}, − zwischen ${xmax} und ${xmin} (außer bei x = ${d}) und + rechts von ${xmin}. Maximum bei <b>x = ${xmax}</b>, Minimum bei <b>x = ${xmin}</b>. (Außerdem ist ${as} eine schiefe Asymptote.)`,
  dv_es3_q: (p, P) => `Bestimme a, b und c so, dass f(x) = x³ + ax² + bx + c bei x = ${p} eine Wendestelle und in ${P.replace(", ", " | ")} einen Extrempunkt hat.`,
  dv_es3_s: (p, pp, a, q, pq, e2, b, e3, c, f2, min) => `f′(x) = 3x² + 2ax + b und f″(x) = 6x + 2a. Wendestelle bei ${p}: f″(${p}) = 6 · ${pp} + 2a = 0, also <b>a = ${a}</b>. Extremum bei x = ${q}: f′(${q}) = 0, das heißt ${e2}, also <b>b = ${b}</b>. Der Punkt liegt auf dem Graphen: f(${q}) = ${e3}, also <b>c = ${c}</b>. Probe: f″(${q}) = ${f2} ${min ? "&gt; 0, es ist ein Tiefpunkt" : "&lt; 0, es ist ein Hochpunkt"}.`,
  dv_tg_q: (f, x0) => `Bestimme die Tangente an den Graphen von ${XB(f)} an der Stelle x = ${x0} in der Form y = mx + b.`,
  dv_tg_s: (x0, y0, fd, m, pt2, y) => { const P = pt2.replace(/ - \(-(\d+)\)/, " + $1").replace(/\by - 0 = /, "y = ").replace(/= \((x[^()]*)\)\$$/, "= $1$"), same = P === y;
    return `Punkt: f(${x0}) = ${y0}. Steigung: ${XB(fd)}, also m = f′(${x0}) = ${m}. Tangente: ${same ? "" : `${P}, also `}<b>${y}</b>.`; },
  dv_op1_q: k => `Welcher Punkt der Parabel y = x² liegt am nächsten am Punkt A(0 | ${k})? Gib seine positive x-Koordinate an.`,
  dv_op1_s: (k, s2, s, ds, d0) => `Ein beliebiger Punkt der Parabel ist P(x | x²). Sein Abstand von A ist √(x² + (x² − ${k})²). Wir minimieren das Quadrat davon, denn es hat seine Minima an denselben Stellen und keine Wurzel: D(x) = x² + (x² − ${k})². D′(x) = 2x + 4x(x² − ${k}) = 2x(2x² − 2 · ${k} + 1) = 0, also x = 0 oder x² = ${s2}, das heißt x = ±${s}. D(±${s}) = ${s2} + 0,25 = ${ds} und D(0) = ${d0}. Weil D(x) → +∞ geht für x → ±∞, ist der kleinste dieser Werte das globale Minimum: <b>x = ${s}</b> (und symmetrisch dazu −${s}).`,
  dv_op2_q: f => `Ein Rechteck hat zwei Ecken auf der x-Achse und die beiden anderen auf der Parabel ${f} oberhalb der x-Achse. Wie groß ist sein Flächeninhalt höchstens?`,
  dv_op2_s: (c, s2, s, h, A) => `Wegen der Symmetrie sind die Ecken (±x | 0) und (±x | ${c} − x²) mit 0 &lt; x &lt; √${c}. Flächeninhalt: A(x) = 2x · (${c} − x²) = ${2 * c}x − 2x³. A′(x) = ${2 * c} − 6x² = 0, also x² = ${s2} und x = ${s}. A″(x) = −12x &lt; 0: Maximum. Grundseite 2 · ${s} = ${2 * s}, Höhe ${c} − ${s2} = ${h}: <b>A = ${A}</b> Flächeneinheiten.`,
  dv_op3_q: (h, L, p1, p2) => `Ein Haus A steht auf einer Insel, ${h} km von einem geraden Ufer entfernt. Der Wasserspeicher B liegt am Ufer, ${L} km von dem Punkt P entfernt, der auf dem Ufer am nächsten an A liegt. Die Leitung verläuft unter Wasser von A zu einem Punkt Q am Ufer (${EUR(p1)} €/km) und an Land von Q nach B (${EUR(p2)} €/km). Wie weit muss Q von P entfernt sein, damit die Kosten minimal sind, und wie hoch sind sie dann (in Tausend Euro)?`,
  dv_op3_f: ["Entfernung PQ (km)", "Kosten (Tausend Euro)"],
  dv_op3_s: (p1, p2, h, L, eq, x, C0, Cm, CL) => `Mit x = PQ und 0 ≤ x ≤ ${L} ist die Strecke unter Wasser √(x² + ${h * h}) lang (Satz des Pythagoras) und die an Land ${L} − x. Kosten in Tausend Euro: K(x) = ${p1}√(x² + ${h * h}) + ${p2}(${L} − x). K′(x) = ${p1}x/√(x² + ${h * h}) − ${p2} = 0, also ${p1}x = ${p2}√(x² + ${h * h}). Wir quadrieren: ${eq}, also x = ${x}. Wir vergleichen mit den Randwerten: K(0) = ${C0}, K(${x}) = ${Cm}, K(${L}) ≈ ${nk(CL, 1)}. Minimum: <b>x = ${x} km</b> mit Kosten von <b>${Cm}</b> Tausend Euro.`,
  dv_caja_q: V => `Eine Schachtel ohne Deckel hat eine quadratische Grundfläche und ein Volumen von ${V} cm³. Sie soll mit möglichst wenig Material hergestellt werden. Welche Maße muss sie haben?`,
  dv_caja_f: ["Seite der Grundfläche (cm)", "Höhe (cm)"],
  dv_caja_s: (V, V4, x, h) => `Mit der Seite x der Grundfläche und der Höhe h ist x²h = ${V}, also h = ${V}/x². Oberfläche: O(x) = x² + 4xh = x² + ${V4}/x. O′(x) = 2x − ${V4}/x² = 0, also x³ = ${V4 / 2}, <b>x = ${x} cm</b> und <b>h = ${dec(h)} cm</b>.`,
  // ── Kapitel 9 ──
  in_q: e => `Berechne ${e}.`,
  in_hint: "Gib eine Stammfunktion ein (+ C darfst du weglassen), zum Beispiel x^3/3, ln|x − 2|, e^(2x)/2, −cos(3x)/3, cos(x)^4/4 oder arctan(x).",
  in_inm_pot: (a, n, n1, r) => `Grundintegral einer Potenz: ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C${a === "1" ? "" : `; der Faktor ${a} bleibt stehen`}. ${ko(a)}x<sup>${n1}</sup>/${n1} = ${r}.`,
  in_inm_poli: "Ein Polynom integrieren wir Summand für Summand mit ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C: Der Exponent wird um 1 größer, und wir dividieren durch den neuen Exponenten.",
  in_inm_log: a => `Grundintegral: ∫(1/x) dx = ln|x| + C${a === "1" ? "" : `; der Faktor ${a} bleibt stehen`}.`,
  in_inm_exp: (a, k, c) => k === "1" ? `Grundintegral: ∫eˣ dx = eˣ + C${a === "1" ? "" : `; der Faktor ${a} bleibt stehen`}.` : `∫e<sup>kx</sup> dx = e<sup>kx</sup>/k + C: Beim Ableiten von e<sup>kx</sup> entsteht ein zusätzlicher Faktor k, den wir durch Dividieren ausgleichen. Vor der Exponentialfunktion steht also ${a === "1" && !k.startsWith("−") ? "" : `${a}/${pt(k)} = `}${c}.`,
  in_inm_lin: (k, f, g) => f === "exp" ? `Lineares Argument: ∫e<sup>ax + b</sup> dx = e<sup>ax + b</sup>/a + C. (Beim Ableiten entsteht ein zusätzlicher Faktor ${k}; wir gleichen ihn aus, indem wir durch ${k} dividieren.)` : `Lineares Argument: ∫${f}(ax + b) dx = ${g}(ax + b)/a + C. Beim Ableiten von ${g}(${k}x + b) entsteht ein zusätzlicher Faktor ${k} (Kettenregel), deshalb dividieren wir durch ${k}.`,
  in_inm_raiz: (a, c) => `√x = x<sup>1/2</sup>: ∫x<sup>1/2</sup> dx = x<sup>3/2</sup>/(3/2) + C = (2/3) · x<sup>3/2</sup> + C. Mit dem Faktor ${a}: ${a} · (2/3) = ${c}.`,
  in_inm_atg: a => `Grundintegral des Arkustangens: ∫1/(1 + x²) dx = arctan x + C${a === 1 ? "" : `; der Faktor ${a} bleibt stehen`}.`,
  in_inm_ax: b => `Grundintegral von aˣ: ∫aˣ dx = aˣ/ln a + C, denn (aˣ)′ = aˣ · ln a. Hier ist a = ${b}.`,
  in_cv_s: (u, du, sub, I, pos) => `Substitution: ${u}, also ${du} und ${sub}. In der Variablen u lautet das Integral ${I.replace(/u\^\{1\}/g, "u")} + C${pos || ""}. Rücksubstitution:`,
  in_cv_pos: " (hier ist u immer positiv, also brauchen wir den Betrag nicht)",
  in_pp_s: (u, du, dv, v, rest) => `Partielle Integration: ∫ u dv = uv − ∫ v du. In zwei Spalten: ${u}, abgeleitet ${du}; ${dv}, integriert ${v} (eine Stammfunktion ohne + C). Es bleibt ${rest}, und dieses Integral ist leicht zu lösen:`,
  in_pp_dos: "<b>Zweimal</b> partielle Integration. Zuerst mit u = x² (du = 2x dx) und dv = eˣ dx (v = eˣ): ∫x²eˣ dx = x²eˣ − ∫2x · eˣ dx. Dann mit u = 2x (du = 2 dx) und dv = eˣ dx: ∫2x · eˣ dx = 2x · eˣ − ∫2eˣ dx = 2x · eˣ − 2eˣ. Zusammen ist das x²eˣ − 2x · eˣ + 2eˣ:",
  in_pp_cic: "Partielle Integration, bei der <b>das Integral wieder auftaucht</b>. Wir nennen das Integral I. Mit u = sin x (du = cos x dx) und dv = eˣ dx (v = eˣ): I = eˣ sin x − ∫eˣ cos x dx. Noch einmal, mit u = cos x (du = −sin x dx) und dv = eˣ dx: ∫eˣ cos x dx = eˣ cos x − ∫eˣ(−sin x) dx = eˣ cos x + I. Also ist I = eˣ sin x − eˣ cos x − I, und aufgelöst 2I = eˣ(sin x − cos x):",
  in_ra_log: (a, d) => `Das Integral führt auf einen Logarithmus: ∫a/(x − b) dx = a · ln|x − b| + C, hier mit a = ${a} und dem Nenner ${d}.`,
  in_ra_fac: (a, b, f) => `Der Nenner wird für x = ${a} und x = ${b} null (quadratische Gleichung), also ist ${f}. `,
  in_ra_ab: (d, eq, a, A, b, B) => `Partialbruchzerlegung: ${d}. Wir multiplizieren mit dem Nenner: ${eq.replace(/([AB])\(x\)/g, "$1x")}. Für x = ${a} ergibt sich <b>A = ${A}</b>, für x = ${b} <b>B = ${B}</b>. Jeder Partialbruch führt auf einen Logarithmus:`,
  in_ra_div: d => `Der Grad des Zählers ist nicht kleiner als der des Nenners. Wir dividieren zuerst, ${d}, und integrieren dann jeden Summanden:`,
  in_ra_dob: (d, eq, k, I) => `Doppelte Nullstelle: ${d}. Wir multiplizieren mit dem Nenner: ${eq}. Der Vergleich der Koeffizienten ergibt A = 1 und B = ${k}. Der erste Partialbruch führt auf einen Logarithmus, der zweite ist eine Potenz: ${I.replace("= -\\frac{-", "= \\frac{")}.`,
  in_ra_atg: (k, k2) => k === 1 ? "Der Nenner hat keine reellen Nullstellen. Es ist das Grundintegral des Arkustangens: ∫1/(x² + 1) dx = arctan x + C." : `Der Nenner hat keine reellen Nullstellen. Wir klammern ${k2} aus, damit „Quadrat plus 1“ entsteht: x² + ${k2} = ${k2}[(x/${k})² + 1]. Mit u = x/${k} (dx = ${k} du): (1/${k2}) · ∫${k} du/(u² + 1) = (1/${k}) · arctan u + C.`,
  in_met_q: e => `Mit welcher Methode berechnest du ${e} am besten?`,
  in_met_o: ["Grundintegral (höchstens aufteilen oder einen Faktor ausgleichen)", "Substitution", "Partielle Integration", "Partialbruchzerlegung (oder Polynomdivision)"],
  in_met_s: [
    "Die Funktion steht in der Tabelle der Grundintegrale oder ist eine Summe solcher Funktionen, höchstens mit einem linearen Argument: Es ist ein <b>Grundintegral</b>.",
    "Eine Funktion und (bis auf einen konstanten Faktor) ihre Ableitung kommen vor: u ist die „innere“ Funktion, und wir verwenden die <b>Substitution</b>.",
    "Es ist ein Produkt aus zwei verschiedenen Typen (Polynom mal Exponentialfunktion, Sinus, Kosinus oder Logarithmus; Exponentialfunktion mal Kosinus) oder ein einzelner Arkustangens: <b>partielle Integration</b>.",
    "Es ist ein Quotient von Polynomen: Ist der Grad des Zählers größer als der des Nenners oder gleich groß, dividieren wir; sonst faktorisieren wir den Nenner und zerlegen in <b>Partialbrüche</b>."],
  // ── Kapitel 10 ──
  id_br_q: e => `Berechne ${e.replace("e^{1}}", "e}").replace(/ \((x)\)\\,dx/, " $1\\,dx")}.`,
  id_dec: " (Wenn nötig, runde auf Hundertstel.)",
  id_br_s: (F, b, a, Fb, Fa, d, v, ng) => `Hauptsatz: Eine Stammfunktion ist ${F}. F(${b}) = ${Fb} und F(${a}) = ${Fa}${ng ? ` (Achte beim Einsetzen der negativen Zahl auf die Vorzeichen!)` : ""}. Das Integral ist F(${b}) − F(${a}) = ${d} = <b>${v}</b>.`,
  id_abs_s: (c, I, v1, v2, v) => `Wir lösen den Betrag auf und teilen das Integral bei x = ${c}, wo der Term im Betrag 0 wird: Links davon ist er negativ (wir ändern das Vorzeichen), rechts davon positiv. ${I.replace(/ \((x)\)\\,dx/, " $1\\,dx")}. Das erste Integral ist ${v1}, das zweite ${v2} (es sind Flächeninhalte von Dreiecken). Zusammen: <b>${v}</b>.`,
  id_trs: [
    (a, m, r) => { const k = a === "1" ? "" : a === "−1" ? "−" : `${a} · `; return `Eine Stammfunktion von ${a}/x ist F(x) = ${k}ln x (auf [1; ${eh(m)}] ist x positiv). F(${eh(m)}) − F(1) = ${k}${m} − 0 = <b>${r}</b>, denn ln ${eh(m)} = ${m} und ln 1 = 0.`; },
    (a, k, r) => { const c = a === 1 ? "" : a; return `Eine Stammfunktion ist F(x) = ${c}e<sup>${k === 1 ? "" : k}x</sup>${k === 1 ? "" : `/${k}`}. F(1) − F(0) = ${c}${k === 1 ? "(e − 1)" : `(e<sup>${k}</sup> − 1)/${k}`} ≈ <b>${nk(r, 2)}</b>.`.replace("= (e − 1)", "= e − 1"); },
    (a, half) => { const c = a === 1 ? "" : `${a} · `; return `Eine Stammfunktion ist F(x) = −${c}cos x. ${half ? `F(π/2) − F(0) = ${c ? `−${c}0` : "0"} − (−${c}1) = <b>${a}</b>` : `F(π) − F(0) = −${c}(−1) − (−${c}1) = ${a} + ${a} = <b>${2 * a}</b>`}.`; },
    () => `Partielle Integration (u = x, dv = eˣ dx): Eine Stammfunktion ist F(x) = x · eˣ − eˣ = eˣ(x − 1). F(1) − F(0) = e · 0 − 1 · (−1) = <b>1</b>.`,
    (b, b2, r) => `Substitution u = x² + 1 (du = 2x dx): Eine Stammfunktion ist F(x) = ln(x² + 1). F(${b}) − F(0) = ln ${b2} − ln 1 = ln ${b2} ≈ <b>${nk(r, 2)}</b>.`],
  id_fu_q: f => `Bestimme die Stellen (x-Werte), an denen ${f} ein lokales Maximum und ein lokales Minimum hat.`,
  id_fu_s: (Fp, h, a, b) => `Nach dem Hauptsatz (1. Teil) ist ${Fp.replace(/= \((x[^()]*)\)\$$/, "= $1$")}: Wir ersetzen t durch x und müssen das Integral nicht berechnen. F′(x) wird für x = ${a} und x = ${b} null${h ? `, denn ${h} ist immer positiv` : ""}. Vorzeichen von F′: + links von ${a}, − zwischen ${a} und ${b}, + rechts von ${b}. Bei x = ${a} geht F vom Steigen ins Fallen über: <b>Maximum bei x = ${a}</b>. Bei x = ${b} geht F vom Fallen ins Steigen über: <b>Minimum bei x = ${b}</b>.`,
  id_fc_q: (g, x0) => `Gegeben ist ${g}. Berechne G′(${x0}).`,
  id_fc_s: (A, Ap, Gp, x0, cnt, v) => `G ist eine verkettete Funktion: G(x) = A(x²) mit ${A}. Nach dem Hauptsatz (1. Teil) ist ${Ap}. Mit der Kettenregel folgt ${Gp.replace(/\(x\^\{2\}\)(?=\\cdot 2x\$)/, "x^{2}")}. Für x = ${x0}: ${cnt} = <b>${v}</b>.`,
  id_ar_q: f => `Berechne den Inhalt der Fläche, die der Graph von ${f} mit der x-Achse einschließt.`,
  id_ar_s: (a, b, I, above, v) => `Der Graph schneidet die x-Achse bei x = ${a} und x = ${b}, und dazwischen liegt er ${above ? "oberhalb" : "unterhalb"} der Achse. Hauptsatz: ${I}. Der Flächeninhalt ist ${above ? "gleich diesem Integral" : "der Betrag davon"}: <b>${FE(v)}</b>.`,
  id_ar2_q: (f, g) => `Berechne den Inhalt der Fläche zwischen ${f} und ${g}.`,
  id_ar2_s: (a, b, I, v) => `Die Graphen schneiden sich dort, wo x² gleich dem Term der Geraden ist: bei x = ${a} und x = ${b}. Dazwischen liegt die Gerade oberhalb, wir integrieren also „Gerade minus Parabel“: ${I} = <b>${FE(v)}</b>.`,
  id_cub_s: (k, k2, P, h, v, mh) => `x³ − ${k2 === 1 ? "" : k2}x = x(x − ${k})(x + ${k}) hat die Nullstellen −${k}, 0 und ${k}. Es gibt <b>zwei Flächenstücke</b>, eines oberhalb und eines unterhalb der x-Achse. Eine Stammfunktion ist ${P}. Von −${k} bis 0 ist das Integral ${h}, von 0 bis ${k} ist es ${mh}. (Würden wir von −${k} bis ${k} in einem Schritt integrieren, käme 0 heraus.) Wir addieren die Beträge: <b>${FE(v)}</b>.`,
  id_sen_q: (f, b) => `Berechne den Inhalt der Fläche zwischen dem Graphen von ${f} und der x-Achse von x = 0 bis x = ${b}.`,
  id_sen_s: b => `sin x wechselt bei jedem Vielfachen von π das Vorzeichen: ${b === 1 ? "Zwischen 0 und π gibt es ein Flächenstück, oberhalb der Achse" : `Es gibt ${b} Flächenstücke, abwechselnd oberhalb und unterhalb der Achse`}. Mit der Stammfunktion −cos x ergibt sich für ${b === 1 ? "dieses" : "jedes"} der Inhalt 2. Gesamter Flächeninhalt: ${b === 1 ? "" : `${b} · 2 = `}<b>${2 * b} FE</b>.${b > 1 ? ` (Das Integral von 0 bis ${b}π in einem Schritt wäre ${b % 2 ? 2 : 0}.)` : ""}`,
  id_ln_q: (f, x) => `Berechne den Inhalt der Fläche zwischen dem Graphen von ${f}, der x-Achse und der Geraden ${x}.`,
  id_ln_s: (k, m, r) => { const c = k === 1 ? "" : `${k} · `;
    return `${k === 1 ? "" : `${k} `}ln x hat die Nullstelle x = 1 und ist rechts davon positiv: Die Fläche reicht von 1 bis ${eh(m)}. Eine Stammfunktion von ln x ist x ln x − x (partielle Integration). Flächeninhalt: ${c}[x ln x − x] von 1 bis ${eh(m)} = ${c ? `${c}(` : ""}${m === 1 ? "(e − e)" : "(2e² − e²)"} − (0 − 1)${c ? ")" : ""} ${m === 1 ? `= <b>${r} FE</b>` : `≈ <b>${nk(r, 2)} FE</b>`}.`; },
  id_tg_q: p => `Berechne den Inhalt der Fläche, die von der Parabel y = x², ihrer Tangente an der Stelle x = ${p} und der x-Achse begrenzt wird.`,
  id_tg_s: (p, tg, half, a1, a2, v) => `Tangente bei x = ${p}: f(${p}) = ${p * p} und f′(${p}) = ${2 * p}, also ${tg}. Sie schneidet die x-Achse bei x = ${half}. Die Fläche reicht von 0 bis ${p}: Von der Fläche unter der Parabel, ∫₀<sup>${p}</sup> x² dx = ${a1}, ziehen wir das Dreieck unter der Tangente zwischen ${half} und ${p} ab; sein Inhalt ist ${a2}. Flächeninhalt: ${a1} − ${a2} = <b>${FE(v)}</b>.`,
  id_par_q: A => `Für welchen Wert von a &gt; 0 hat die Fläche zwischen y = x² und y = ax den Inhalt ${A}?`,
  id_par_s: (A, a3, a) => `x² = ax gilt für x = 0 und x = a, und dazwischen liegt die Gerade oberhalb: Der Flächeninhalt ist ∫₀<sup>a</sup> (ax − x²) dx = a³/2 − a³/3 = a³/6. Aus a³/6 = ${A} folgt a³ = ${a3}, also <b>a = ${a}</b>.`,
  id_vol_q: (f, a, b) => `Die Fläche zwischen dem Graphen von ${f} und der x-Achse von x = ${a} bis x = ${b} rotiert um die x-Achse. Das Volumen des Rotationskörpers ist k · π. Welchen Wert hat k?`,
  id_vol_s: (I, v) => { const [, l] = I.match(/= ([^=]*)\$$/); const g = s => s.replace(/[\s$]|\\cdot/g, ""); const n = l.match(/\\frac\{(\d+)\}\{(\d+)\}/);
    return `Formel für den Rotationskörper: V = π · ∫ f(x)² dx. Also ist ${I}${n && g(v) === `\\frac{${n[1]}}{${n[2]}}\\pi` ? "" : ` = ${v.replace("$1\\pi", "$\\pi")}`} und damit <b>k = ${v.replace("\\pi", "")}</b>.`; },
  id_pr_q: (data, e) => `Es ist ${data.replace(",\\; ", "$ und $")}. Berechne ${e}.`,
  id_pr_s: [(p, q, r) => `Intervalladditivität: ${neg(p)} + ${pn(q)} = <b>${neg(r)}</b>.`, (p, q, r, e) => `Vertauscht man die Integrationsgrenzen, dann wechselt das Integral das Vorzeichen. Mit der Intervalladditivität folgt ${e} = −(${neg(p)} + ${pn(q)}) = <b>${neg(r)}</b>.`, () => "Sind beide Integrationsgrenzen gleich, dann ist das Integral <b>0</b>.", (p, q, r) => `Einen konstanten Faktor kann man vor das Integral ziehen: 3 · ${pn(p)} = <b>${neg(r)}</b>.`],
  // ── Kapitel 11 ──
  pr_maq: ["Fabrik A", "Fabrik B", "Fabrik C"],
  pr_desc: (m, p, d) => `${m} stellt ${p} % der Teile her, davon sind ${d} % defekt`,
  pr_tot_q: d => `Ein Unternehmen hat ${/Fabrik C/.test(d) ? "drei" : "zwei"} Fabriken: ${d}. Ein Teil wird zufällig ausgewählt. Wie groß ist die Wahrscheinlichkeit, dass es defekt ist? (Wenn nötig, runde auf Tausendstel.)`,
  pr_tot_s: (steps, pre, t, v, exact) => `Baumdiagramm, Pfade zu einem defekten Teil (D): ${steps}. Totale Wahrscheinlichkeit (wir addieren die Pfade): ${pre} = ${exact ? `<b>${t}</b>` : `${t} ≈ <b>${nk(v, 3)}</b>`}.`,
  pr_bay_q: (d, m) => `Ein Unternehmen hat ${/Fabrik C/.test(d) ? "drei" : "zwei"} Fabriken: ${d}. Ein zufällig ausgewähltes Teil ist defekt. Wie groß ist die Wahrscheinlichkeit, dass es aus ${m} stammt? ${P4}`,
  pr_bay_s: (steps, sum, L, pm, pd, path, t, v, exact) => `Baumdiagramm, Pfade zu einem defekten Teil (D): ${steps}. ${sum}. Satz von Bayes (der Pfad von ${L} geteilt durch die Summe aller Pfade): ${PB("D", L)} = P(${L}) · ${PB(L, "D")}/P(D) = ${pm} · ${pd}/${t} = ${path}/${t} ${EQ(exact, v, 4)}.`,
  pr_ms_q: (n, p) => `Die Zufallsgröße X ist B(${n}; ${p})-verteilt. Welchen Erwartungswert und welche Standardabweichung hat die Normalverteilung, mit der man sie annähert?`,
  pr_ms_s: (n, p, mu, sd, q, npq) => `μ = n · p = ${n} · ${p} = <b>${mu}</b> und σ = √(n · p · q) = √(${n} · ${p} · ${q}) = √${dec(npq)} = <b>${sd}</b>.`,
  pr_ok_q: (n, p) => `Darf man die Binomialverteilung B(${n}; ${p}) nach der Faustregel n · p ≥ 5 und n · q ≥ 5 durch eine Normalverteilung annähern?`,
  pr_ok_s: (n, p, np, nq, ok) => `Beide Bedingungen müssen gelten: n · p ≥ 5 und n · q ≥ 5. Hier ist n · p = ${n} · ${p} = ${np} und n · q = ${nq}. ` + (ok ? "Beide sind erfüllt: <b>Ja</b>." : "Mindestens ein Wert ist kleiner als 5: <b>Nein</b> (die Verteilung liegt zu nah am Rand, um einer Glockenkurve zu ähneln)."),
  pr_ap_q: (n, p, ask, datos) => `X ist B(${n}; ${p})-verteilt. Berechne P(${ask}) näherungsweise mit der Normalverteilung (mit Stetigkeitskorrektur). (Aus der Tabelle: ${datos}.)`,
  pr_ap_tip2: (z1, z2) => `z₁ = ${z1} und z₂ = ${z2}`,
  pr_ap_s: (n, p, np, nq, mu, sd, ask, corr, tip, last, r) => `Es ist n · p = ${dec(np)} ≥ 5 und n · q = ${dec(nq)} ≥ 5. Wir dürfen X also durch X′ annähern, das N(${mu}; ${sd})-verteilt ist (μ = n · p und σ = √(n · p · q)). Stetigkeitskorrektur: P(${ask}) ≈ P(${corr}). Standardisieren: ${tip}. ${last.endsWith(`= ${r}`) ? last.slice(0, -r.length) + `<b>${r}</b>` : last}.`,
};
DE.wrap(T);
Object.assign(S, T);

// ═════ Bedingte Wahrscheinlichkeit und Unabhängigkeit ═════
const WS = "Wie groß ist die Wahrscheinlichkeit";
const kl = s => s.replace(/ \([^)]*\)$/, "").replace(/^./, c => c.toLowerCase());
const CD = {
  sino: ["Ja", "Nein"],
  def_q: (pi, pb) => `Es ist P(A ∩ B) = ${pi} und P(B) = ${pb}. Wie groß ist ${PB("B", "A")}?`,
  def_s: (pi, pb, r) => `${PB("B", "A")} = P(A ∩ B)/P(B) = ${pi}/${pb} = <b>${r}</b>. Wir dividieren durch die Wahrscheinlichkeit dessen, was <b>bekannt ist</b>, also von B.`,
  prod_q: (pb, pab) => `Es ist P(B) = ${pb} und ${PB("B", "A")} = ${pab}. Wie groß ist P(A ∩ B)?`,
  prod_s: (pb, pab, r) => `Produktregel: P(A ∩ B) = P(B) · ${PB("B", "A")} = ${pb} · ${pab} = <b>${r}</b>.`,
  // [was bekannt ist, Bedingung] und [wonach gefragt wird, Bedingung]
  dadoB: [["eine Zahl größer als 2", x => x > 2], ["eine Zahl größer als 3", x => x > 3], ["eine gerade Zahl", x => x % 2 === 0], ["eine ungerade Zahl", x => x % 2 === 1], ["eine Zahl kleiner als 5", x => x < 5], ["eine Primzahl", x => [2, 3, 5].includes(x)]],
  dadoA: [["gerade", x => x % 2 === 0], ["durch 3 teilbar", x => x % 3 === 0], ["eine 6", x => x === 6], ["eine Primzahl", x => [2, 3, 5].includes(x)], ["größer als 4", x => x > 4], ["ungerade", x => x % 2 === 1]],
  dado_q: (b, a) => `Man wirft einen Würfel, und es fällt ${b}. ${WS}, dass die geworfene Zahl ${a} ist? ${BR}`,
  dado_s: (B, AB, n, m, r) => `Weil wir schon etwas wissen, bleiben als mögliche Ergebnisse nur noch {${SEMI(B)}}: ${m} gleich wahrscheinliche. Günstig davon ${n === 1 ? "ist" : "sind"} {${SEMI(AB)}}: ${n}. P = ${`${n}/${m}` === r ? `<b>${r}</b>` : `${n}/${m} = <b>${r}</b>`}.`,
  ind_q: (pa, pb, pu) => `Es ist P(A) = ${pa}, P(B) = ${pb} und P(A ∪ B) = ${pu}. Sind A und B unabhängig?`,
  ind_s: (pa, pb, pu, pi, pp, ind) => `P(A ∩ B) = P(A) + P(B) − P(A ∪ B) = ${pa} + ${pb} − ${pu} = ${pi}, und P(A) · P(B) = ${pa} · ${pb} = ${pp}. ${ind ? "Beide Werte stimmen überein: <b>Ja</b>, A und B sind unabhängig." : "Die Werte stimmen nicht überein: <b>Nein</b>, A und B sind nicht unabhängig."}`,
  // [Ereignis der Zeilen, Ereignis der Spalten, Zeilentitel, Spaltentitel]
  tablas: [["S", "B", ["Treibt Sport (S)", "Treibt keinen Sport"], ["Trägt eine Brille (B)", "Trägt keine Brille"]], ["M", "Ph", ["Besteht Mathematik (M)", "Besteht Mathematik nicht"], ["Besteht Physik (Ph)", "Besteht Physik nicht"]],
    ["F", "P", ["Frühstückt zu Hause (F)", "Frühstückt nicht zu Hause"], ["Kommt pünktlich (P)", "Kommt nicht pünktlich"]], ["R", "W", ["Kommt mit dem Rad (R)", "Kommt nicht mit dem Rad"], ["Wohnt weit weg (W)", "Wohnt in der Nähe"]]],
  total: "Summe",
  p: (x, y) => `$P_{${y}}(${x})$`,
  p1: x => `$P(${x})$`,
  leyenda: (n1, f, n2, c) => `${n1}: „${kl(f)}“, ${n2}: „${kl(c)}“`,
  tabla_q: (tot, ley, txt) => `Die Vierfeldertafel teilt ${tot} Jugendliche ein (${ley}). Eine Person wird zufällig ausgewählt. Berechne <b>${txt}</b>. ${BR}`,
  tabla_s: (k, txt, n, d, r) => `${k === 3 ? "Wir brauchen die Summe der Zeile und die Gesamtzahl" : "Wir betrachten nur die Zeile oder Spalte dessen, was <b>bekannt ist</b> (die Bedingung)"}: ${txt} = ${`${n}/${d}` === r ? `<b>${r}</b>` : `${n}/${d} = <b>${r}</b>`}.`,
  // [Geräte, mindestens …]
  aparatos: [["Alarmanlagen", "eine"], ["Rauchmelder", "einer"], ["Wasserpumpen", "eine"], ["Notstromaggregate", "eines"]],
  alarma_q: (w, f, ps) => `Ein Gebäude hat ${ps.length === 2 ? "zwei" : "drei"} ${w}, die unabhängig voneinander arbeiten und mit den Wahrscheinlichkeiten ${ps.slice(0, -1).join("; ")} und ${ps[ps.length - 1]} versagen. ${WS}, dass mindestens ${f} funktioniert? ${P4}`,
  alarma_s: (f, prod, all, r) => `Das Gegenteil von „mindestens ${f} funktioniert“ ist „alle versagen“. Weil sie unabhängig sind, ist P(alle versagen) = ${prod} = ${all}. P = 1 − ${all} ${EQ(Math.abs(1 - num(all) - num(r)) < 1e-9, r, 4)}.`,
  // [[woher, was, Ereignis], günstige, alle]
  extrac: [[["aus einem Kartenspiel mit 52 Karten (4 Asse) zwei Karten", "beide Asse sind"], 4, 52, "Karte"], [["aus einem Kartenspiel mit 52 Karten (13 Herzkarten) zwei Karten", "beide Herzkarten sind"], 13, 52, "Karte"], [["aus einer Urne mit 5 roten und 7 schwarzen Kugeln zwei Kugeln", "beide rot sind"], 5, 12, "Kugel"], [["aus einer Tüte mit 6 Erdbeerbonbons und 4 Zitronenbonbons zwei Bonbons", "beide nach Erdbeere schmecken"], 6, 10, "Bonbon"], [["aus einem Kartenspiel mit 52 Karten (12 Bildkarten) zwei Karten", "beide Bildkarten sind"], 12, 52, "Karte"]],
  extr_q: ([w, e], repl, f) => `Man zieht ${w} nacheinander, ${repl ? "mit" : "ohne"} Zurücklegen. ${WS}, dass ${e}? ${BR}`,
  extr_s: (g, t, repl, r, f) => repl ? `Mit Zurücklegen hängt der zweite Zug nicht vom ersten ab: P = ${g}/${t} · ${g}/${t} = <b>${r}</b>.` : `Produktregel: Beim ersten Zug ist die Wahrscheinlichkeit ${g}/${t}. War der erste Zug günstig, dann sind von den übrigen ${t - 1} noch ${g - 1} günstig: ${g - 1}/${t - 1}. P = ${g}/${t} · ${g - 1}/${t - 1} = <b>${r}</b>.`,
  dados_q: (s, six) => `Man wirft zwei Würfel. Die Augensumme ist ${s}. ${WS}, dass ${six ? "mindestens eine 6 dabei ist" : "beide Würfel dieselbe Zahl zeigen"}? ${BR}`,
  dados_s: (s, list, n, m, r) => `Die Augensumme ${s} ergibt sich bei ${list.replace(/\((\d),(\d)\)/g, "($1 | $2)").replace(/, /g, "; ")}: Das sind ${m} gleich wahrscheinliche Ergebnisse. Günstig davon ${n === 1 ? "ist" : "sind"} ${n}. P = ${`${n}/${m}` === r ? `<b>${r}</b>` : `${n}/${m} = <b>${r}</b>`}.`,
  dm_u: "P(A ∪ B)", dm_n: "$P(\\overline{A} \\cap \\overline{B})$", dm_c: "$P_{\\overline{B}}(\\overline{A})$",
  dm_q: (pa, pb, pab, what) => `Es ist P(A) = ${pa}, P(B) = ${pb} und ${PB("B", "A")} = ${pab}. Berechne ${what}. ${P4}`,
  dm_s: (w, pa, pb, pab, pi, pu, nn, nb, c) => `Zuerst ist P(A ∩ B) = P(B) · ${PB("B", "A")} = ${pb} · ${pab} = ${pi}. Damit ist P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = ${pa} + ${pb} − ${pi} = ${w === 0 ? `<b>${pu}</b>` : pu}.` + (w >= 1 ? ` „Weder A noch B“ ist das Gegenereignis von „A oder B“ (Regel von De Morgan): $P(\\overline{A} \\cap \\overline{B})$ = 1 − P(A ∪ B) = 1 − ${pu} = ${w === 1 ? `<b>${nn}</b>` : nn}.` : "") + (w === 2 ? ` Also ist $P_{\\overline{B}}(\\overline{A})$ = $P(\\overline{A} \\cap \\overline{B})$ / $P(\\overline{B})$ = ${nn}/${nb} ${EQ(Math.abs(num(nn) / num(nb) - num(c)) < 1e-9, c, 4)}.` : ""),
  incomp_q: (pa, pb) => `A und B sind unvereinbare Ereignisse mit P(A) = ${pa} und P(B) = ${pb}. Sind sie unabhängig?`,
  incomp_s: (pa, pb, pp) => `Weil sie unvereinbar sind, ist P(A ∩ B) = 0. Aber P(A) · P(B) = ${pa} · ${pb} = ${pp} ≠ 0: <b>Nein</b>, sie sind nicht unabhängig. Tritt eines ein, dann wissen wir sicher, dass das andere nicht eingetreten ist.`,
};
// ═════ Binomialverteilung im Kontext ═════
// Potenz mit ihrem Wert: genau, wenn sie höchstens 4 Nachkommastellen hat (0,2² = 0,04), sonst gerundet
const potenz = (q, e, w) => e === 1 ? q : `${q}<sup>${e}</sup> ${(q.split(",")[1] || "").length * e <= 4 ? `= ${w}` : `≈ ${nk(w, 4)}`}`;
const BI = {
  // [Kontext, p]
  ctx: [["Ein Basketballspieler trifft bei 70 % seiner Freiwürfe", 0.7], ["In einer Fabrik sind 5 % der Teile defekt", 0.05], ["Ein Medikament heilt 80 % der Erkrankten", 0.8],
    ["10 % der Fluggäste mit Ticket erscheinen nicht zum Abflug", 0.1], ["Ein Samenkorn keimt mit der Wahrscheinlichkeit 0,6", 0.6], ["20 % der Jugendlichen einer Schule kommen mit dem Rad", 0.2],
    ["Ein Bogenschütze trifft die Scheibe bei 40 % seiner Schüsse", 0.4], ["15 % der E-Mails, die in einem Postfach ankommen, sind Werbung", 0.15]],
  n_q: (txt, c) => `${txt} (dieses Ereignis nennen wir „Treffer“). Wie viele Versuche braucht man mindestens, damit die Wahrscheinlichkeit für mindestens einen Treffer ${c} oder mehr beträgt?`,
  n_s: (p, q, c, r, l, n, a, b) => `Bei n Versuchen ist P(mindestens ein Treffer) = 1 − P(kein Treffer) = 1 − ${q}ⁿ. Es soll 1 − ${q}ⁿ ≥ ${c} sein, also ${q}ⁿ ≤ ${r}. Wir logarithmieren (ln ${q} ist negativ, deshalb dreht sich das Ungleichheitszeichen um): n ≥ ln ${r} / ln ${q} ≈ ${nk(l, 2)}. Die kleinste ganze Zahl ist <b>n = ${n}</b>. (Probe: ${potenz(q, n - 1, a)} ist noch größer als ${r}; ${potenz(q, n, b)} ist es nicht mehr.)`,
  ms_q: (txt, n) => `${txt} (dieses Ereignis nennen wir „Treffer“). Man untersucht ${n} zufällig ausgewählte Fälle, und X zählt die Treffer. Wie groß sind der Erwartungswert und die Standardabweichung von X? ${HUN}`,
  ms_s: (n, p, q, mu, npq, sd, ex) => `X ist B(${n}; ${p})-verteilt: n unabhängige Versuche mit gleicher Trefferwahrscheinlichkeit. μ = n · p = ${n} · ${p} = <b>${mu}</b> und σ = √(n · p · q) = √(${n} · ${p} · ${q}) = √${npq} ${EQ(ex, sd)}.`,
  eq_q: (txt, n, k) => `${txt} (dieses Ereignis nennen wir „Treffer“). Man untersucht ${n} zufällig ausgewählte Fälle. ${WS} für genau ${k} Treffer? Runde auf 4 Nachkommastellen.`,
  eq_s: (n, p, k, c, q, m, v) => { const h = (b, e) => `${b}${e === 1 ? "" : `<sup>${e}</sup>`}`;
    return `X ist B(${n}; ${p})-verteilt. P(X = ${k}) = $\\binom{${n}}{${k}}$ · ${h(p, k)} · ${h(q, m)} = ${c} · ${h(p, k)} · ${h(q, m)} ${EQ(Math.abs(c * num(p) ** k * num(q) ** m - num(v)) < 1e-9, v, 4)}. (Der Binomialkoeffizient „${n} über ${k}“ zählt, auf wie viele Arten sich ${k === 1 ? "der eine" : `die ${k}`} Treffer auf die ${n} Versuche verteilen ${k === 1 ? "kann" : "können"}.)`; },
  w: ["mindestens", "mehr als", "höchstens", "weniger als"],
  rel: [k => `X ≥ ${k}`, k => `X &gt; ${k}, also X ≥ ${k + 1}`, k => `X ≤ ${k}`, k => `X &lt; ${k}, also X ≤ ${k - 1}`],
  tr_q: (txt, n, w, k) => `${txt} (dieses Ereignis nennen wir „Treffer“). Man untersucht ${n} zufällig ausgewählte Fälle. ${WS} für ${w} ${k} Treffer? Runde auf 4 Nachkommastellen.`,
  tr_s: (n, p, w, k, rel, xs, terms, v, one) => { const m = xs.match(/^X = (\d+), …, (\d+)$/), X = !m ? xs : +m[2] === +m[1] + 1 ? `X = ${m[1]} und X = ${m[2]}` : `X = ${m[1]} bis X = ${m[2]}`;
    return `X ist B(${n}; ${p})-verteilt. „${w[0].toUpperCase()}${w.slice(1)} ${k}“ bedeutet ${rel} (bei der Binomialverteilung ist &gt; nicht dasselbe wie ≥). ${one ? `Es zählt nur ${X}: P(${X}) ≈ <b>${nk(v, 4)}</b>.` : `Es zählen ${X}: ${terms.replace(/= (\d[\d,]*)(?=;|$)/g, (a, b) => `≈ ${nk(b, 4)}`)}. Zusammen (mit den ungerundeten Werten): ≈ <b>${nk(v, 4)}</b>.`}`; },
};
// ═════ Normalverteilung ═════
const symm = zs => zs.length ? ` (Für negatives z gilt wegen der Symmetrie der Glockenkurve ${zs.map(z => `P(Z ≤ ${z}) = 1 − P(Z ≤ ${z.slice(1)})`).join(" und ")}.)` : "";
const NO = {
  // [Kontext, μ, σ, Einheit]
  ctx: [["Die Körpergröße der Jugendlichen einer Schule", 170, 8, "cm"], ["Das Gewicht der Reispackungen einer Abfüllanlage", 1000, 12, "g"], ["Das Ergebnis einer landesweiten Prüfung in Notenpunkten (0 bis 15)", 7.4, 2.4, "Notenpunkte"],
    ["Die Akkulaufzeit eines Handymodells", 30, 4, "h"], ["Die Fahrzeit eines Busses für seine Strecke", 45, 5, "min"], ["Die Höchsttemperatur an einem Julitag in einer Stadt in Südspanien", 32, 3, "°C"]],
  d_q: (txt, mu, sd, rel, datos) => `${txt} ist N(${mu}; ${sd})-verteilt${EIN(txt)}. Berechne P(${rel}). (Aus der Tabelle: ${datos}.)`,
  d_s: (mu, sd, w, x1, z1, x2, z2, P1, P2, v) => `Wir standardisieren mit Z = (X − μ)/σ: z${w === 2 ? "₁" : ""} = (${x1} − ${mu})/${sd} = ${z1}${w === 2 ? ` und z₂ = (${x2} − ${mu})/${sd} = ${z2}` : ""}. ` + [
    z1.startsWith("−") ? `P(X ≤ ${x1}) = P(Z ≤ ${z1}) = 1 − P(Z ≤ ${z1.slice(1)}) = 1 − ${dec(Math.round((1 - num(v)) * 1e4) / 1e4)} = <b>${v}</b> (wegen der Symmetrie der Glockenkurve).` : `P(X ≤ ${x1}) = P(Z ≤ ${z1}) = <b>${v}</b>.`,
    `P(X ≥ ${x1}) = 1 − P(Z ≤ ${z1}) = 1 − ${P1} = <b>${v}</b>.`,
    `P(${x1} ≤ X ≤ ${x2}) = P(Z ≤ ${z2}) − P(Z ≤ ${z1}) = ${P2} − ${P1} = <b>${v}</b>.`][w] + symm(w ? [z1].concat(w === 2 ? [z2] : []).filter(z => z.startsWith("−")) : []),
  i_q: (txt, mu, sd, pct, dato) => `${txt} ist N(${mu}; ${sd})-verteilt${EIN(txt)}. Welcher Wert wird nur mit einer Wahrscheinlichkeit von ${pct} % überschritten? (Aus der Tabelle: ${dato}.)`,
  i_s: (pct, c, z, mu, sd, x, u) => `Die Aufgabe geht rückwärts: Die Wahrscheinlichkeit ist bekannt, der Wert gesucht. Wird x nur mit ${pct} % überschritten, dann ist P(X ≤ x) = ${c}. Wir suchen ${c} <b>im Inneren</b> der Tabelle und lesen das zugehörige z ab: z ≈ ${z}. Wir machen das Standardisieren rückgängig: x = μ + z · σ = ${mu} + ${z} · ${sd} ≈ <b>${nk(x, 2)}</b> ${u}.`,
  c_q: (txt, mu, sd, pc, dato) => `${txt} ist N(${mu}; ${sd})-verteilt${EIN(txt)}. Bestimme das zum Erwartungswert symmetrische Intervall, in dem ${pc} % der Werte liegen. (Aus der Tabelle: ${dato}.)`,
  c_f: ["Linke Grenze", "Rechte Grenze"],
  c_s: (pc, cola, tail, z, mu, sd, zs, a, b) => `Liegen ${pc} % in der Mitte, dann liegen auf jeder Seite ${cola} % außerhalb. Unterhalb der rechten Grenze liegt also der Anteil ${tail}, und damit ist z ≈ ${z}. Das Intervall ist μ ± z · σ = ${mu} ± ${z} · ${sd} ≈ ${mu} ± ${zs}: <b>[${a}; ${b}]</b>.`,
  p_q: (txt, p1, x1, p2, x2, datos) => `${txt} ist normalverteilt${EIN(txt)}. ${p1} % der Werte liegen unter ${x1} und ${p2} % über ${x2}. Bestimme μ und σ. Runde auf Zehntel. (Aus der Tabelle: ${datos}.)`,
  p_s: (x1, z1, x2, z2, d, zs, s, m) => `Wir standardisieren beide Werte mit den z-Werten der Tabelle: ${x1} liegt um das ${z1}-Fache von σ unter dem Erwartungswert, ${x2} um das ${z2}-Fache darüber. Also ist μ − ${z1}σ = ${x1} und μ + ${z2}σ = ${x2}. Wir subtrahieren: ${zs}σ = ${d}, also σ ≈ <b>${nk(s, 1)}</b> und μ = ${x1} + ${z1} · σ ≈ <b>${nk(m, 1)}</b>.`,
};
// Einheit der Zufallsgröße: „(X in cm)“
function EIN(txt) { const c = NO.ctx.find(c => c[0] === txt); return c ? ` (X in ${c[3]}${c[3] === "Notenpunkte" ? "n" : ""})` : ""; }
// ═════ Dichtefunktionen ═════
const DF = {
  k_q: (f, I) => `Die Zufallsgröße X hat auf ${IV(I)} die Dichtefunktion ${f} (und außerhalb den Wert 0). Welchen Wert hat k?`,
  k_s: (n, a, n1, an, k) => `Der gesamte Flächeninhalt unter einer Dichtefunktion ist 1: ∫₀<sup>${a}</sup> k · x${n === 1 ? "" : "²"} dx = k · [x<sup>${n1}</sup>/${n1}]₀<sup>${a}</sup> = k · ${an}/${n1} = 1, also <b>k = ${k}</b>.`,
  p_q: (f, I, b) => `Die Zufallsgröße X hat auf ${IV(I)} die Dichtefunktion ${f} (und außerhalb den Wert 0). Berechne P(X ≤ ${b}).`,
  p_s: (I, v) => `Die Wahrscheinlichkeit ist der Flächeninhalt unter der Dichtefunktion: ${I} = <b>${v}</b>.`,
  m_q: (f, I) => `Die Zufallsgröße X hat auf ${IV(I)} die Dichtefunktion ${f} (und außerhalb den Wert 0). Berechne ihren Erwartungswert μ.`,
  m_s: (I, m) => `μ = ∫ x · f(x) dx: ${I} = <b>${m}</b>.`,
};
[CD, BI, NO, DF].forEach(o => DE.wrap(o));
S.CD = CD; S.BI = BI; S.NO = NO; S.DE = DF;
})();
