/* WikiAula — Texte von gen/mat11u1.js (Mathematik, Klasse 11, Kapitel 1: reelle Zahlen), auf Deutsch.
   Zuerst die Schlüssel der Generatoren, die Klasse 10 zitiert (m11.re.absoluto, re.log, re.logprop, re.logecuacion);
   die übrigen (Klasse 11) stehen darunter in einem eigenen Object.assign. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m11 = G.m11 || {};
const DE = window.WA.I18N.de.gram;
const nk = (s, n) => { const [a, b] = String(s).split(","); return a + "," + (b || "").padEnd(n, "0"); };   // gerundeter Wert mit n Nachkommastellen: 36,6 → 36,60 (wie in mat10.js)
// Der Code schreibt log(…): im Deutschen lg (…), und das Produkt in eckigen Klammern wie in der Lektion
const lg = s => String(s).replace(/\blog(?=[ (\[])/g, "lg").replace(/\blg(?=[(\[])/g, "lg ");
const T = {
  // Schreibweise, die der Code aller mat11-Dateien selbst einsetzt: (x | y), ]a; b[, ℝ \ {a; b}
  nota: {
    pt: (a, b) => `(${a} | ${b})`,
    iv: (l, lc, r, rc) => `${lc ? "[" : "]"}${l}; ${r}${rc ? "]" : "["}`,
    rm: (...v) => `ℝ \\ {${v.join("; ")}}`,
    sep: "; ",
    // dieselben Intervalle ohne Randpunkte (falsche Antwort in gen/mat11u3.js)
    ord: true,   // gen/mat11u10.js (tgcond): die gespiegelten Tangenten geordnet, damit für p = 0 nicht zwei Antworten richtig sind
    open: s => s.replace(/[\[\]]([^\[\]]+?)[\[\]]/g, "]$1["),
  },
  abs_q: e => /=/.test(e) ? `Löse die Gleichung <b>${e}</b>.` : `Löse die Ungleichung <b>${e}</b>.`,
  abs_hint: "Schreibe beide Lösungen mit einem Semikolon dazwischen, zum Beispiel −2; 3.",
  abs_sols: (a, b) => ` Lösungen: <b>${a}; ${b}</b>.`,
  abs_eq_s: (sa, a, r, x1, x2) => `|${sa}| = ${r} bedeutet: x hat von ${a} den Abstand ${r}. Also ist x = ${x1} oder x = ${x2}.`,
  abs_in_s: (sa, a, r, lo, hi, res, lt, eq) => lt
    ? `|${sa}| ${eq ? "≤" : "&lt;"} ${r}: Gesucht sind die Zahlen, die ${eq ? `höchstens ${r}` : `weniger als ${r}`} von ${a} entfernt sind, also ${lo} ${eq ? "≤" : "&lt;"} x ${eq ? "≤" : "&lt;"} ${hi}${eq ? " (mit den Randpunkten: Klammer nach innen)" : " (ohne die Randpunkte: Klammer nach außen)"}: <b>${res}</b>.`
    : `|${sa}| ${eq ? "≥" : "&gt;"} ${r}: Gesucht sind die Zahlen, die ${eq ? `mindestens ${r}` : `mehr als ${r}`} von ${a} entfernt sind, also x ${eq ? "≤" : "&lt;"} ${lo} oder x ${eq ? "≥" : "&gt;"} ${hi}${eq ? " (mit den Randpunkten: Klammer nach innen)" : " (ohne die Randpunkte: Klammer nach außen)"}: <b>${res}</b>.`,
  log_q: e => `Berechne <b>${lg(e)}</b>.`,
  log_s: (b, x, r) => `Der Logarithmus ist der Exponent: ${b}<sup>${r}</sup> = ${x}, also ist das Ergebnis <b>${r}</b>.`,
  logp_d: "lg 2 ≈ 0,301 und lg 3 ≈ 0,477",
  logp_q: (e, vals) => `Es ist ${vals}. Berechne damit <b>${lg(e)}</b>. (Runde auf Tausendstel.)`,
  logp_s: (dec, sub, r) => `Wir zerlegen mit den Logarithmengesetzen und setzen ein: ${lg(dec)} ≈ ${sub}${/=/.test(sub) ? " ≈ " : " = "}<b>${r}</b>.`,
  logeq_q: e => `Löse die Gleichung <b>${lg(e)}</b>.`,
  logeq_s: s => lg(s),
  logeq_def: (p, x) => `Nach der Definition des Logarithmus ist x = ${p} = <b>${x}</b>.`,
  logeq_exp: (e, r) => `Es ist ${e}. Die Exponenten müssen gleich sein: ${r}.`,
  logeq_or: (a, b) => `${a} oder ${b}`,
  logeq_disc: (st, o, x) => `Wir fassen zusammen: ${st}. Für x = −${o} käme lg (−${o}) vor, und das ist nicht definiert (Logarithmen gibt es nur von positiven Zahlen): Diese Scheinlösung scheidet aus. Lösung: <b>x = ${x}</b>.`,
};
DE.wrap(T);
Object.assign(S, T);
// ── Klasse 11: die übrigen Schlüssel (m11.re.*) ──
const minus = s => String(s).replace(/(^|[\s(>])-(?=\d)/g, "$1−");
const T11 = {
  int_q: d => `Welches Intervall gehört zu <b>${d}</b>?`,
  int_s: (r, why) => `${why} Es ist das Intervall <b>${r}</b>.`,
  iv_t: {
    ext: (v, inc) => `Die ${v} gehört ${inc ? "dazu: Klammer nach innen." : "nicht dazu: Klammer nach außen."}`,
    inf: "Auf der anderen Seite gibt es keinen Randpunkt: Bei unendlich zeigt die Klammer immer nach außen.",
    q1: (a, b, op) => `Es ist A = ${a} und B = ${b}. Bestimme <b>A ${op} B</b>.`,
    s1: (lo, loI, hi, hiI, ok) => `Das Gemeinsame beginnt beim größeren der beiden linken Randpunkte, ${lo}; er liegt ${loI ? "in beiden Intervallen (Klammer nach innen)" : "nicht in beiden Intervallen (Klammer nach außen)"}. Es endet beim kleineren der beiden rechten Randpunkte, ${hi}; er liegt ${hiI ? "in beiden Intervallen (Klammer nach innen)" : "nicht in beiden Intervallen (Klammer nach außen)"}. Zeichne die Intervalle untereinander, dann siehst du es: <b>${ok}</b>.`,
    s1v: (X, e, s) => `${X} endet bei ${e}, und das andere Intervall beginnt erst bei ${s}: Die beiden haben keine Zahl gemeinsam. Der Schnitt ist die <b>leere Menge, ∅</b>.`,
    s2: (L, LI, U, UI, ok) => `Die Intervalle überlappen sich, also ist die Vereinigung ein einziges Intervall ohne Lücke. Sie beginnt beim kleineren der beiden linken Randpunkte, ${L}; er gehört ${LI ? "dazu (Klammer nach innen)" : "nicht dazu (Klammer nach außen)"}. Sie endet beim größeren der beiden rechten Randpunkte, ${U}; er gehört ${UI ? "dazu (Klammer nach innen)" : "nicht dazu (Klammer nach außen)"}: <b>${ok}</b>.`,
    E: "E",
    // Der Code schreibt E(3 | 2) und E*(3 | 2): Umgebung U₂(3) und punktierte Umgebung
    q3: e => { const [, red, c, r] = /^E(\*?)\((\S+) \| (\S+)\)$/.exec(e);
      return red ? `Schreibe die <b>punktierte Umgebung von ${c} mit dem Radius ${r}</b> als Vereinigung von Intervallen.` : `Schreibe die Umgebung <b>U<sub>${r}</sub>(${c})</b> als Intervall.`; },
    s3: (c, r, lo, hi, ok) => `Das sind die Zahlen, die weniger als ${r} von ${c} entfernt sind, ohne die Randpunkte: von ${c} − ${r} = ${lo} bis ${c} + ${r} = ${hi}. Ergebnis: <b>${ok}</b>.`,
    s3r: (c, r, lo, hi, ok) => `Die Umgebung ist U<sub>${r}</sub>(${c}) = ]${lo}; ${hi}[. Bei der punktierten Umgebung nimmt man den Mittelpunkt ${c} heraus, und das Intervall zerfällt in zwei Teile. Ergebnis: <b>${ok}</b>.`,
  },
  ia_t: {
    q: e => `Löse die Ungleichung <b>${e}</b>.`,
    none: r => `Ein Betrag ist nie negativ, also kann er nicht kleiner als ${r} sein: Es gibt keine Lösung. Ergebnis: <b>∅</b>.`,
    all: r => `Ein Betrag ist nie negativ, also ist er immer größer als ${r}: Jede reelle Zahl ist eine Lösung. Ergebnis: <b>]−∞; +∞[</b>.`,
    minus: b => `Wir subtrahieren überall ${b}`, plus: b => `Wir addieren überall ${b}`, es: "das heißt",
    slt: (A, op, r, mid, sub, m, negm, after, ok) => `|${A}| ${op} ${r} ist gleichbedeutend mit −${r} ${op} ${A} ${op} ${r}. ${sub}: ${mid}. Wir dividieren durch ${m}${negm ? "; das ist negativ, also drehen sich die Ungleichheitszeichen um" : ""}: ${after}. Ergebnis: <b>${ok}</b>.`,
    sgt: (A, op, oL, r, p1, p2, negm, ok) => `|${A}| ${op} ${r} zerfällt in zwei Teile: ${A} ${oL} −${r} oder ${A} ${op} ${r}. Der erste: ${p1}. Der zweite: ${p2}${negm ? " (beim Dividieren durch eine negative Zahl dreht sich das Ungleichheitszeichen um)" : ""}. Ergebnis: <b>${ok}</b>.`,
  },
  rad_q: (e, cube) => `Ziehe teilweise die Wurzel und schreibe die Zahl als ${cube ? "a∛b" : "a√b"}, mit möglichst kleinem b: <b>${e}</b>`,
  rad_f: ["a (vor der Wurzel)", "b (unter der Wurzel)"],
  rad_s: (r, n, fs, grp, cube, out, a, ins, b) => `Wir zerlegen in Primfaktoren: ${n} = ${fs}${grp ? " = " + grp : ""}. Aus ${cube ? "jeder Dreiergruppe" : "jedem Paar"} gleicher Faktoren kommt ein einziger Faktor vor die Wurzel: Davor steht ${out}${out === String(a) ? "" : " = " + a}, darunter bleibt ${ins}${ins === String(b) ? "" : " = " + b}. Also ist ${r}${n} = <b>${a}${r}${b}</b>.`,
  radsum_q: e => `Fasse zu einem Vielfachen einer einzigen Wurzel zusammen: <b>${e}</b>`,
  radsum_f: r => [`Koeffizient von √${r}`],
  radsum_s: (ext, sub, sum, k, res) => `Wir ziehen teilweise die Wurzel: ${ext}. Wir setzen ein: ${sub}. Die Wurzeln sind gleichartig, also fassen wir die Koeffizienten zusammen: ${sum} = ${k}. Ergebnis: <b>${res}</b>.`,
  racio_q: e => `Mach den Nenner rational: <b>${e}</b>`,
  racio_s: [
    (b, st, g, r) => `Wir erweitern mit √${b}: ${st}${g ? ` = <b>${r}</b> (gekürzt mit ${g})` : ""}.${g ? "" : ` Ergebnis: <b>${r}</b>.`}`,
    (conj, st, d, r) => `Im Nenner steht eine Summe oder Differenz mit einer Wurzel: Wir erweitern mit dem konjugierten Term ${conj} und benutzen die dritte binomische Formel. Es ist ${st}${d === 1 ? ` = <b>${r}</b>.` : d === -1 ? `. Durch −1 dividieren heißt das Vorzeichen ändern: <b>${r}</b>.` : d < 0 ? `. Der Nenner ist negativ, also nehmen wir das Minuszeichen nach oben: <b>${r}</b>.` : `. Ergebnis: <b>${r}</b>.`}`,
  ],
  lf_t: {
    s0: (b, p, m, a, n, r) => `Es ist ${b} = ${p}${m === 1 ? "" : `<sup>${m}</sup>`} und ${a} = ${p}${n}. Gesucht ist der Exponent y mit (${p}<sup>${m}</sup>)<sup>y</sup> = ${p}${n}, also ${m}y = ${n.replace("⁻", "−").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c))} und y = <b>${r}</b>.`,
    s1: (p, a, n, nn, r) => `Es ist 1/${p} = ${p}⁻¹ und ${a} = ${p}${n}. Gesucht ist y mit (${p}⁻¹)<sup>y</sup> = ${p}<sup>−y</sup> = ${p}${n}, also −y = ${nn < 0 ? "−" + -nn : nn} und y = <b>${r}</b>.`,
    s2: (rad, x, n, p, e, inv, r, nm) => `Wir schreiben die Wurzel als Potenz: ${rad} = ${x === String(p) ? "" : `${x}<sup>1/${n}</sup> = `}${p}<sup>${e}</sup>${inv ? `. Sie steht im Nenner, also ist 1/${rad} = ${p}<sup>−${e}</sup>` : ""}. Der Logarithmus ist der Exponent: ${lg(nm)} = <b>${r}</b>.`,
    s3: (arg, pw, r, a = arg.replace(/^\((.*)\)$/, "$1")) => `ln ist der natürliche Logarithmus, der Logarithmus zur Basis e. ${a === pw ? `${a} ist schon eine Potenz von e.` : `Wir schreiben ${a} als Potenz von e: ${a} = ${pw}.`} Der Logarithmus ist der Exponent: <b>${r}</b>.`,
  },
  xl_t: {
    q0: e => `Löse die Gleichung <b>${e}</b>. (Runde auf Hundertstel.)`,
    s0: (a, b, lhs, xe, lb, la, v0, end0, v = nk(v0, 2), end = end0 && end0.replace(/≈ (\S+)/, (m, x) => "≈ " + nk(x, 2)).replace(/= (\S+)$/, (m, x) => "= " + nk(x, 2))) => `${b} ist keine Potenz von ${a} mit ganzzahligem Exponenten: Wir logarithmieren beide Seiten und holen den Exponenten herunter. ${lhs} · lg ${a} = lg ${b}, also ${xe} = lg ${b} / lg ${a} ≈ ${lb} / ${la} ≈ ${v}.${end ? " Wir lösen nach x auf: " + end + "." : ""} Lösung: <b>x ≈ ${end ? end.split(" = ").pop() : v}</b>.`,
    s1: (n, nm, N, st, o, x) => lg(`Rechts steht eine einzelne Zahl: Wir schreiben sie als Logarithmus, ${n} = ${nm} ${N}. Mit dem Gesetz für Produkte fassen wir die Logarithmen zusammen: ${st}. Für x = −${o} käme ${nm}(−${o}) vor, und das ist nicht definiert: Diese Scheinlösung scheidet aus. Lösung: <b>x = ${x}</b>.`),
    s2: (a, b, ab, x, p1, p2) => `Wir schreiben 1 = lg 10 und fassen mit dem Gesetz für Quotienten zusammen: lg [(x + ${a})/(x − ${b})] = lg 10 → (x + ${a})/(x − ${b}) = 10 → x + ${a} = 10x − ${10 * b} → 9x = ${ab} → x = ${x}. Probe: x + ${a} = ${p1} und x − ${b} = ${p2} sind positiv, also ist <b>x = ${x}</b> die Lösung.`,
    q3: (e1, e2) => `Löse das Gleichungssystem: <b>${lg(e1)}</b> und <b>${lg(e2)}</b>`,
    s3: (n, N, d, y, x) => `Die erste Gleichung ist lg (xy) = ${n} = lg ${N}, also xy = ${N}. Aus der zweiten folgt x = y + ${d}. Wir setzen ein: (y + ${d}) · y = ${N} → y² + ${d}y − ${N} = 0 → y = ${y} oder y = −${x}. Für negatives y ist lg y nicht definiert, also ist y = ${y} und x = ${y} + ${d} = ${x}. Lösung: <b>x = ${x}; y = ${y}</b>.`,
    s3b: (s, y, x) => `Die erste Gleichung ist lg (x/y) = 1 = lg 10, also x/y = 10 und x = 10y. Wir setzen in die zweite ein: 10y + y = ${s} → 11y = ${s} → y = ${y} und x = 10 · ${y} = ${x}. Beide Zahlen sind positiv, also ist die Lösung <b>x = ${x}; y = ${y}</b>.`,
  },
  ix_t: {
    q0: e => `Schreibe als eine einzige Wurzel: <b>${e}</b>`,
    s0: (n1, n2, L, r1, r2, res) => { const rs = [r1, r2].filter(r => { const [a, b] = r.split(" = "); return a !== b; });
      return `Die Basen sind verschieden, also brauchen wir einen gemeinsamen Wurzelexponenten: das kgV von ${n1} und ${n2}, das ist ${L}. Wir multiplizieren Wurzelexponent und Exponent mit derselben Zahl: ${rs.join(" und ")}. Bei gleichem Wurzelexponenten multipliziert man die Radikanden: ${res}.`; },
    q1: e => `Kürze den Wurzelexponenten so weit wie möglich: <b>${e}</b>`,
    s1: (rad, x, pw, e, e2, r) => `Wir schreiben die Wurzel als Potenz: ${x} = ${pw}, also ist ${rad} = ${pw.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+$/, "")}<sup>${e}</sup>. Wir kürzen den Bruch im Exponenten: ${e} = ${e2}. Zurück zur Wurzel: <b>${r}</b>.`,
    q2: (p, e) => `Schreibe als Potenz von ${p} und gib den Exponenten an: <b>${e}</b>`,
    s2: (each, sum, com, raw, r, p) => `Wir schreiben jede Wurzel als Potenz: ${[...new Set(each.split("; "))].join("; ")}. Beim Multiplizieren addiert man die Exponenten, beim Dividieren subtrahiert man sie: ${sum} = ${com}${raw ? " = " + minus(raw) : ""} = ${r}. Das ist ${p}<sup>${r}</sup>, der Exponent ist also <b>${r}</b>.`,
  },
};
DE.wrap(T11);
Object.assign(S, T11);
})();
