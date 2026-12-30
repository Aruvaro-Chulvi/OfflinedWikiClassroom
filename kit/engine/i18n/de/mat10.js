/* WikiAula — Texte von gen/mat10.js (Mathematik, Klasse 10), Deutsch.
   Schreibweisen: Punkte (x | y), Vektoren (3; 4), Intervalle ]a; b], Listen und Mengen mit Semikolon,
   lg für den Zehnerlogarithmus, Winkel α, β, γ, Höhenabschnitte p und q, P_B(A). */
"use strict";
(function () {
const DE = window.WA.I18N.de.gram;
const G = window.WA.I18N.de.gen = window.WA.I18N.de.gen || {};
const S = G.m10 = G.m10 || {};

// ── Helfer ──
const neg = n => n < 0 ? "−" + Math.abs(n) : String(n);
const semi = s => String(s).replace(/, /g, "; ");                       // Listen aus dem Code: «2, −3» → «2; −3»
const nu = s => +String(s).replace(/<[^>]+>/g, "").replace(/−/g, "-").replace(/[^\d.,-]/g, "").replace(",", ".");   // geschriebene Zahl → Zahl
const plain = s => String(s).replace(/<[^>]+>/g, "");
const isInt = x => Math.abs(x - Math.round(x)) < 1e-7;
const EQ = ok => ok ? "=" : "≈";
const lt = s => String(s).replace(/</g, "&lt;");
const z1 = s => /,/.test(s) ? String(s) : s + ",0";                     // auf Zehntel gerundet: 5 → 5,0
const IN = "Klammer nach innen", OUT = "Klammer nach außen";
const P_ = s => String(s).startsWith("−") ? `(${s})` : String(s);       // negative Zahl in Klammern
const vec = s => String(s).replace(" | ", "; ");                        // der Code schreibt Vektoren wie Punkte: (3 | 4) → (3; 4)
const fnm = f => ({ sen: "sin", tg: "tan" }[f] || f);
const last = s => String(s).replace(/([^= ][^=]*)$/, "<b>$1</b>");      // «6/10 = 3/5» → nur 3/5 fett
const same = (a, b) => plain(a).replace(/^\((.*)\)$/, "$1") === plain(b);   // «(−3)» und «−3»: nicht zweimal schreiben
const fin = (raw, v) => String(v) === raw ? `<b>${raw}</b>` : `${raw} = <b>${v}</b>`;
const nk = (s, n) => { const [a, b] = String(s).split(","); return b === undefined && !n ? a : a + "," + (b || "").padEnd(n, "0"); };   // gerundeter Wert mit n Nachkommastellen: 9,3 → 9,30
const eur = s => /,\d$/.test(s) ? s + "0" : String(s).replace(/,00$/, "");   // 0,5 → 0,50; 36,00 → 36
const kurz = v => String(v).replace(/(,\d*?)0+$/, "$1").replace(/,$/, "");        // genauer Wert ohne Endnullen: 30,00 → 30
const no0 = e => String(e).replace(/ [+−] 0$/, "");                     // der Code schreibt «3x + 0»
const cents = x => isInt(x * 100);
const ueber = (m, n) => `„${m} über ${n}“`;                             // Binomialkoeffizient in Fließtext
// Stärke des Zusammenhangs nach der Tabelle der Lektion (0,7 und 0,3)
const kor = r => { const a = Math.abs(r), d = r > 0 ? "positiv" : "negativ";
  return a < 0.3 ? "Der Wert liegt nahe bei 0: Es gibt praktisch keinen linearen Zusammenhang." : `Der lineare Zusammenhang ist ${a >= 0.7 ? "stark" : "schwach"} und ${d} (je näher r bei 1 oder −1 liegt, desto stärker).`; };

Object.assign(S, {
  // Schreibweise von Punkten, Intervallen und ℝ ohne einzelne Zahlen (gen/mat10.js, NT)
  nota: { pt: (a, b) => `(${a} | ${b})`, vec: (a, b) => `(${a}; ${b})`, iv: (l, lc, r, rc) => `${lc ? "[" : "]"}${l}; ${r}${rc ? "]" : "["}`, rm: v => `ℝ \\ {${v}}` },
  kmh: "\u00a0km/h",
  letras: 26,
  si: "für",
  set_hint: "Trenne die Lösungen mit einem Semikolon, zum Beispiel 2; −3.",

  // ── Reelle Zahlen ──
  ir_q: DE.digits(x => `Ist die Zahl <b>${x}</b> rational oder irrational?`),
  ir_o: ["Rational", "Irrational"],
  ir_t: {
    sq: (x, a) => `${x} = ${a}, das ist eine ganze Zahl: Sie ist <b>rational</b>.`,
    sqf: (x, f) => `${x} = ${f}, das ist ein Bruch aus ganzen Zahlen: Die Zahl ist <b>rational</b>.`,
    prod: (x, p, r) => `${x} = √${p} = ${r}. Beide Faktoren sind irrational, aber ihr Produkt ist eine ganze Zahl: Sie ist <b>rational</b>. Also erst rechnen, dann einordnen!`,
    quo: (x, q, r) => `Wir dividieren die Radikanden: ${x} = √${q} = ${r}. Der Quotient zweier irrationaler Zahlen kann rational sein: Diese Zahl ist <b>rational</b>.`,
    dif: (x, c) => `${x} = ${c}: Die beiden Wurzeln heben sich auf und es bleibt eine ganze Zahl übrig. Sie ist <b>rational</b>.`,
    per: DE.digits((x, de) => `${x} ist eine periodische Dezimalzahl und lässt sich deshalb als Bruch schreiben, nämlich als ${de}/99: Die Zahl ist <b>rational</b>.`),
    cub: (x, c) => `${x} = ${c}, denn ${c}³ = ${c ** 3}: Die Zahl ist <b>rational</b>.`,
    nsq: (x, n, a) => `${n} ist keine Quadratzahl (sie liegt zwischen ${a}² = ${a * a} und ${a + 1}² = ${(a + 1) ** 2}). Deshalb ist ${x} <b>irrational</b>.`,
    sum: (x, r) => `${r} ist irrational. Addiert oder subtrahiert man eine rationale Zahl, ändert sich daran nichts (wäre ${x} rational, dann wäre es auch ${r}): Die Zahl ist <b>irrational</b>.`,
    mul: (x, t) => `${t} ist irrational und bleibt es auch, wenn man mit einer rationalen Zahl ungleich 0 multipliziert oder durch sie dividiert: ${x} ist <b>irrational</b>.`,
    prodi: (x, p) => `${x} = √${p}, und ${p} ist keine Quadratzahl: Die Zahl ist <b>irrational</b>.`,
    sqfi: (x, r, n) => `${x} = ${r}: Die Wurzel im Nenner geht auf, √${n} aber nicht. Dividiert man eine irrationale Zahl durch eine ganze Zahl, bleibt sie <b>irrational</b>.`,
    cubi: (x, n) => `${n} ist keine Kubikzahl (es gibt keine ganze Zahl, die hoch 3 genau ${n} ergibt). Deshalb ist ${x} <b>irrational</b>.`,
    nper: DE.digits(x => `${x} hat unendlich viele Nachkommastellen <b>ohne Periode</b>, lässt sich also nicht als Bruch schreiben. Die Zahl ist <b>irrational</b>.`),
  },
  re_t: {
    q0: DE.digits(x => `Zu welchen Zahlenmengen gehört <b>${x}</b>?`),
    o: ["Zu ℕ, ℤ, ℚ und ℝ", "Zu ℤ, ℚ und ℝ (nicht zu ℕ)", "Zu ℚ und ℝ (nicht zu ℤ)", "Nur zu ℝ (die Zahl ist irrational)"],
    nat: c => `${c}, das ist eine natürliche Zahl. Jede natürliche Zahl ist auch ganz, rational und reell: <b>ℕ, ℤ, ℚ und ℝ</b>.`,
    ent: c => `${c}, das ist eine negative ganze Zahl, also keine natürliche. Jede ganze Zahl ist rational (man kann sie mit dem Nenner 1 schreiben) und reell: <b>ℤ, ℚ und ℝ</b>.`,
    rac: DE.digits(c => `${c}. Die Zahl ist rational und reell, aber nicht ganz: <b>ℚ und ℝ</b>.`),
    r0: x => `${x} ist ein Bruch, der keine ganze Zahl ergibt`,
    r1: (x, f) => `${x} = ${f}, und dieser Bruch ergibt keine ganze Zahl`,
    r2: DE.digits((x, n) => `${x} ist periodisch, also ein Bruch (${n}/99), der keine ganze Zahl ergibt`),
    iv: (a, b) => `${a} und ${b}`,
    irr: (x, t) => x === `−${t}`
      ? `${t} ist irrational und die Gegenzahl ${x} auch: Sie liegt nicht in ℚ, sondern nur in <b>ℝ</b>.`
      : `${t} ist irrational und ${x} auch (Rechnen mit einer rationalen Zahl ungleich 0 ändert daran nichts): Die Zahl liegt nicht in ℚ, sondern nur in <b>ℝ</b>.`,
    q1: n => `Zwischen welchen beiden aufeinanderfolgenden Zehnteln liegt <b>√${n}</b>? (Ohne Taschenrechner: Vergleiche die Quadrate.)`,
    s1: (n, a, a2, b2, l, l2, h, h2) => `Zuerst die ganzen Zahlen: ${a}² = ${a2} &lt; ${n} &lt; ${b2} = ${a + 1}², also liegt √${n} zwischen ${a} und ${a + 1}. Jetzt genauer mit den Zehnteln: ${l}² = ${l2} &lt; ${n} &lt; ${h2} = ${h}². Also liegt √${n} zwischen <b>${l} und ${h}</b>.`,
  },
  iv_t: {
    q0: d => `Welches Intervall gehört zu <b>${lt(d)}</b>?`,
    ext: (v, inc, sym) => `Die ${v} gehört ${inc ? "dazu" : "nicht dazu"} (${lt(sym)}): Die Klammer zeigt nach ${inc ? "innen" : "außen"}.`,
    inf: "Auf der anderen Seite hört das Intervall nicht auf: Bei ∞ zeigt die Klammer immer nach außen.",
    s0: (p, ok) => `${p} Ergebnis: <b>${ok}</b>.`,
    q1: (a, b, op) => `Gegeben sind A = ${a} und B = ${b}. Bestimme <b>A ${op} B</b>.`,
    one: (v, X, inc) => `Das Gemeinsame beginnt bei ${v}, dem linken Randpunkt von ${X} (dem größeren der beiden). Er ${inc ? `liegt in A und in B (${IN})` : `gehört nicht zu ${X} (${OUT})`}.`,
    both: (v, inc) => `Beide Intervalle beginnen bei ${v}. Dieser Randpunkt ${inc ? `gehört zu beiden (${IN})` : `gehört nicht zu beiden (${OUT})`}.`,
    end: (v, X, inc) => `Das Gemeinsame endet bei ${v}${X === "AB" ? " (dort enden beide)" : `, dem rechten Randpunkt von ${X} (dem kleineren der beiden)`}. Er gehört ${inc ? `dazu (${IN})` : `nicht dazu (${OUT})`}.`.replace("(dort enden beide). Er", "(dort enden beide). Dieser Randpunkt"),
    inf2: `Nach rechts hört es nicht auf (${OUT}).`,
    s1: (a, b, ok) => `${a} ${b} Zeichne die Intervalle zur Probe untereinander: <b>${ok}</b>.`,
    s1v: (X, e, s) => `${X} endet bei ${e}, und das andere Intervall beginnt erst bei ${s}: Sie haben keine Zahl gemeinsam. Der Schnitt ist die <b>leere Menge, ∅</b>.`,
    s2: (L, lc, U, uc, ok) => `Die Intervalle überlappen sich, also hat die Vereinigung keine Lücke. Sie beginnt ganz links bei ${L}${["", ` (gehört dazu: ${IN})`, ` (gehört nicht dazu: ${OUT})`][lc]} und endet ganz rechts bei ${U}${["", ` (gehört dazu: ${IN})`, ` (gehört nicht dazu: ${OUT})`][uc]}: <b>${ok}</b>.`,
    s2h: ok => `A und B berühren sich nicht: Dazwischen bleibt eine Lücke. Deshalb kann man die Vereinigung nicht als ein einziges Intervall schreiben: <b>${ok}</b>.`,
    nb: (c, r) => `U<sub>${r}</sub>(${c})`,
    q3: iv => `Das Intervall <b>${iv}</b> ist eine Umgebung U<sub>r</sub>(a). Wie groß sind ihr Mittelpunkt a und ihr Radius r?`,
    f: ["Mittelpunkt a", "Radius r"],
    s3: (cc, rr, E) => `Der Mittelpunkt liegt genau in der Mitte: ${cc}. Der Radius ist die halbe Länge: ${rr}. Es ist <b>${E}</b>.`,
    q4: E => `Welches Intervall ist die Umgebung <b>${E}</b>?`,
    s4: (c, r, lo, hi, ok) => `Das sind die Zahlen, die weniger als ${r} von ${c} entfernt sind: von ${c} − ${r} = ${lo} bis ${c} + ${r} = ${hi}, ohne die Randpunkte (eine Umgebung ist ein offenes Intervall): <b>${ok}</b>.`,
  },
  ab_t: {
    y2: (a, b) => `${a}; ${b}`,
    q0: (e, r) => `Löse <b>|${e}| = ${r}</b>.`,
    s0: (e, r, s1, s2, l) => `Der Term zwischen den Strichen ist ${r} oder −${r}. Erster Fall: ${s1}. Zweiter Fall: ${s2}. Lösungen: <b>${l}</b>.`,
    q1: eq => `Wie viele Lösungen hat die Gleichung <b>${eq}</b>?`,
    o1: ["Keine", "Eine", "Zwei"],
    s1: (pre, r, a, lo, hi) => `${pre ? `Zuerst isolieren wir den Betrag: ${pre}. ` : ""}${r < 0 ? `Ein Betrag ist ein Abstand und nie negativ: Er kann nicht −${-r} sein. Es gibt <b>keine Lösung</b>.` : r === 0 ? `Nur ${a} selbst hat von ${a} den Abstand 0: <b>eine Lösung</b>, x = ${a}.` : `Zwei Zahlen haben von ${a} den Abstand ${r}, auf jeder Seite eine: x = ${lo} und x = ${hi}. <b>Zwei Lösungen</b>.`}`,
    q2: e => `Löse die Ungleichung <b>${lt(e)}</b>.`,
    s2: (a, op, r, lo, hi, inc, less, ok, rw) => `${rw ? `Wir schreiben ${rw} ${lt(op)} ${r}. ` : ""}Links steht der Abstand zwischen x und ${a}, und der soll ${{ "<": "kleiner als", "≤": "kleiner oder gleich", ">": "größer als", "≥": "größer oder gleich" }[op]} ${r} sein. Genau den Abstand ${r} haben ${lo} und ${hi}. Sie gehören ${inc ? `dazu („gleich“ ist erlaubt): ${IN}` : `nicht dazu („gleich“ ist nicht erlaubt): ${OUT}`}. ${less ? `„Kleiner“ ergibt ein Intervall mit der Mitte ${a}` : `„Größer“ ergibt zwei Teile, die sich von ${a} entfernen`}: <b>${ok}</b>.`,
    q3: e => `Wie groß ist <b>${e}</b>?`,
    s3: (n, s, p, pos, ok) => `√${n} ≈ ${s} ist ${pos ? "kleiner" : "größer"} als ${p}. Der Term zwischen den Strichen, ${p} − √${n}, ist also ${pos ? "positiv: Der Betrag lässt ihn, wie er ist" : "negativ: Beim Betrag ändert sich das Vorzeichen"}. Ergebnis: <b>${ok}</b>.`,
    q4: iv => `Wie schreibt man das Intervall <b>${iv}</b> mit einem Betrag?`,
    s4: (cc, rr, cl, ok) => `Mitte des Intervalls: ${cc}. Radius, die halbe Länge: ${rr}. Es sind die Zahlen, deren Abstand von der Mitte ${cl ? "kleiner oder gleich dem Radius ist (die Klammern zeigen nach innen: Die Randpunkte gehören dazu)" : "kleiner als der Radius ist"}: <b>${lt(ok)}</b>.`,
  },
  pg_t: {
    q0: L => `Die Seite eines Quadrats ist ${z1(L)} cm lang, auf Zehntel gerundet. Zwischen welchen Werten liegt der Flächeninhalt? (Gib ihn in cm² an und runde auf Hundertstel.)`,
    f0: ["Kleinster Flächeninhalt", "Größter Flächeninhalt"],
    sh: ["gleichseitigen Dreiecks", "Quadrats", "regelmäßigen Fünfecks", "regelmäßigen Sechsecks"],
    s0: (lo, hi, lo2, A0, hi2, A1, L, L2) => `Beim Runden auf Zehntel ist der Fehler höchstens 0,05 cm: Die wirkliche Seitenlänge liegt zwischen ${lo} cm und ${hi} cm. Kleinster Flächeninhalt: ${lo}² = ${lo2}, also ungefähr <b>${nk(A0, 2)} cm²</b>. Größter Flächeninhalt: ${hi}² = ${hi2}, also ungefähr <b>${nk(A1, 2)} cm²</b>. Der Taschenrechner liefert ${z1(L)}² = ${L2}, aber der wirkliche Flächeninhalt kann überall in diesem Bereich liegen: Mit all diesen Ziffern täuscht man eine Genauigkeit vor, die es nicht gibt.`,
    q1: (shape, L, tenth) => `Die Seite eines ${shape} ist ${tenth ? z1(L) : L} cm lang, auf ${tenth ? "Zehntel" : "Einer"} gerundet. Wie groß ist die Schranke für den absoluten Fehler des Umfangs (in cm)?`,
    s1: (n, e, c, lo, hi, P) => `Jede Seite kann um höchstens ${e} cm abweichen (eine halbe Einheit der letzten Stelle), und der Umfang besteht aus ${n} gleich langen Seiten: Die Schranke ist ${n} · ${e} = <b>${c} cm</b>. Der Umfang liegt zwischen ${lo} cm und ${hi} cm, auch wenn der Taschenrechner ${P} cm liefert: Beim Addieren addieren sich auch die Fehler.`,
    q2: (d, t) => `Ein Auto fährt ${z1(d)} km in ${z1(t)} h (beides sind Messwerte). Wie gibt man die mittlere Geschwindigkeit sinnvoll an?`,
    s2: (d, t, full, ok) => `Der Taschenrechner liefert ${z1(d)} : ${z1(t)} ${EQ(isInt(nu(d) / nu(t) * 1000))} ${full} (in km/h). Am ungenauesten ist die Zeit, ${z1(t)} h, mit 2 signifikanten Ziffern: Auch das Ergebnis gibt man mit 2 an, <b>${ok} km/h</b>.`,
  },

  // ── Polynome und Bruchterme ──
  fs_q: e => `Kürze den Bruchterm <b>${e}</b>.`,
  fs_s: [
    (a2, a, ok) => `Im Zähler hilft die dritte binomische Formel: x² − ${a2} = (x + ${a})(x − ${a}). Wir kürzen den Faktor (x − ${a}), und es bleibt <b>${ok}</b> (für x ≠ ${a}).`,
    (num, ok, r) => `Der Zähler ist das Quadrat eines Binoms: ${num} = (${ok})² = (${ok})(${ok}). Wir kürzen einen Faktor (${ok}) mit dem Nenner, und es bleibt <b>${ok}</b> (für x ≠ ${r}).`,
    (num, f, ok) => `Im Zähler klammern wir aus: ${num} = ${f}(${ok}). Wir kürzen ${f}, und es bleibt <b>${ok}</b> (für x ≠ 0).`,
  ],
  fz_t: {
    q: p => `Faktorisiere das Polynom <b>${p}</b>.`,
    q0: (Q, k, s) => `${Q} = 0 ergibt x² = ${k}, also x = ±√${k} = ±${s}`,
    qf: (Q, mb, D, s, x1, x2) => `${Q} = 0 ergibt mit der Lösungsformel x = (${mb} ± √${D}) / 2 = (${mb} ± ${s}) / 2, also x = ${x1} oder x = ${x2}`,
    s4: (c, dv, r1, ev1, Q1, r2, ev2, Q2, how, ok) => `Ausklammern kann man hier nichts. Teiler von ${c}: ${semi(dv)}. P(${r1}) = ${ev1} = 0: Das ist eine Nullstelle, und das Horner-Schema mit ${r1} liefert den Quotienten ${Q1}. Damit machen wir weiter: Für x = ${r2} ist ${ev2} = 0, und das Horner-Schema mit ${r2} liefert ${Q2}. ${how}. Ergebnis: <b>${ok}</b>.`,
    comun: Q => `Es gibt kein Absolutglied: Wir klammern x aus, und es bleibt x(${Q}).`,
    ruf1: (c, dv, r, ev, Q) => `Teiler von ${c}: ${semi(dv)}. Für x = ${r} ist ${ev} = 0: eine Nullstelle! Das Horner-Schema mit ${r} liefert den Quotienten ${Q}.`,
    sc: (P, cs, M, steps, ok) => `Zuerst klammern wir den Leitkoeffizienten aus: ${P} = ${cs}(${M}). ${steps} Ergebnis, mit ${cs === "−" ? "dem Minuszeichen" : `dem Faktor ${cs}`} davor: <b>${ok}</b>.`,
    si: (c, dv, r, ev, Q, k, ok) => `Teiler von ${c}: ${semi(dv)}. Für x = ${r} ist ${ev} = 0: eine Nullstelle! Das Horner-Schema mit ${r} liefert den Quotienten ${Q}. Dieser hat keine reelle Nullstelle (x² = −${k} ist unmöglich): Er ist irreduzibel. Ergebnis: <b>${ok}</b>.`,
    sx: (P, f, Q, how, ok) => `Wir klammern aus: ${P} = ${f}(${Q}). ${how}. Ergebnis: <b>${ok}</b> (0 ist eine doppelte Nullstelle).`,
  },
  fs_t: {
    s3: (N, u, v, Nf, D, u2, w, Df, fu, ok, e1, e2) => `Wir faktorisieren Zähler und Nenner: ${N} hat die Nullstellen ${u} und ${v}, also ist ${N} = ${Nf}; ${D} hat die Nullstellen ${u2} und ${w}, also ist ${D} = ${Df}. Wir kürzen den gemeinsamen Faktor (${fu}): <b>${ok}</b> (für x ≠ ${e1} und x ≠ ${e2}).`,
    s4a: A => `Die Faktoren ${A} − x und x − ${A} unterscheiden sich nur <b>im Vorzeichen</b>: ${A} − x = −(x − ${A}). Im Zähler ist x² − ${A * A} = (x + ${A})(x − ${A}). Also ergibt sich (x + ${A})(x − ${A}) / (−(x − ${A})) = −(x + ${A}) = <b>−x − ${A}</b> (für x ≠ ${A}).`,
    s4b: A => `Die Faktoren ${A} − x und x − ${A} unterscheiden sich nur <b>im Vorzeichen</b>: ${A} − x = −(x − ${A}). Im Nenner ist x² − ${A * A} = (x + ${A})(x − ${A}). Also ergibt sich −(x − ${A}) / ((x + ${A})(x − ${A})) = <b>−1 / (x + ${A})</b> (für x ≠ ±${A}).`,
    q5: e => `Für welche Werte von x ist der Bruchterm ${e} <b>nicht definiert</b>?`,
    ex: [
      (d, c) => `Er ist dort nicht definiert, wo der Nenner 0 wird. Wir klammern x aus: ${d} = x(x ${c[0] === "−" ? "+ " + c.slice(1) : "− " + c}). Das ist 0 für x = 0 und für x = ${c}. Werte: <b>0; ${c}</b>.`,
      (d, c) => `Er ist dort nicht definiert, wo der Nenner 0 wird. Dritte binomische Formel: ${d} = (x + ${c})(x − ${c}). Das ist 0 für x = −${c} und für x = ${c}. Werte: <b>−${c}; ${c}</b>.`,
      (d, f, u, v) => `Er ist dort nicht definiert, wo der Nenner 0 wird. ${d} hat die Nullstellen ${u} und ${v}: ${d} = ${f}. Werte: <b>${u}; ${v}</b>.`,
      (d, f, c) => `Er ist dort nicht definiert, wo der Nenner 0 wird. ${d} ist das Quadrat eines Binoms, (${f})², und das ist nur für x = ${c} gleich 0. Wert: <b>${c}</b>.`,
    ],
  },
  fo_t: {
    s3: (f1, f2, den, miss, plus, a, ok) => `Wir faktorisieren die Nenner: ${f1} und ${f2}. Das kgV ist ${den}. Den ersten Bruch erweitern wir mit (${miss}), den zweiten mit x. ${plus ? `Zähler: (${miss}) + x = 2x + ${a}` : `Zähler: (${miss}) − x = ${a}`}. Ergebnis: <b>${ok}</b>.`,
    s4: (a, b, n0, n1, n2, ok) => `Hauptnenner: (x − ${a})(x + ${a}) = x² − ${a * a}. Den ersten Bruch erweitern wir mit (x + ${a}), den zweiten mit (x − ${a}). Zähler: ${n0} = ${n1} = ${n2}. Achte auf das Minuszeichen: −${b === 1 ? "" : b}(x − ${a}) = −${b === 1 ? "" : b}x + ${a * b}! Ergebnis: <b>${ok}</b>.`,
    s5: (a, b, ok) => `Wir multiplizieren mit dem Kehrwert des zweiten Bruchs: (x + ${a})/(x − ${b}) · (x² − ${b * b})/(x² − ${a * a}). Wir faktorisieren: (x + ${a})(x + ${b})(x − ${b}) / ((x − ${b})(x + ${a})(x − ${a})). Wir kürzen (x + ${a}) und (x − ${b}): <b>${ok}</b>.`,
    s6: (a, ok) => `Vor dem Multiplizieren faktorisieren wir: (x + ${a})(x − ${a})/x · x · x/(x + ${a}). Wir kürzen (x + ${a}) und einmal x: <b>${ok}</b>.`,
  },
  fo_q: e => `Berechne und vereinfache: <b>${e}</b>.`,
  fo_s: [
    (ok, a, b) => `Hauptnenner ist das Produkt (x − ${a})(x − ${b}). Jeden Bruch erweitern wir mit dem Nenner des anderen: (x − ${b}) / ((x − ${a})(x − ${b})) + (x − ${a}) / ((x − ${a})(x − ${b})). Wir addieren die Zähler, (x − ${b}) + (x − ${a}) = 2x − ${a + b}: <b>${ok}</b>.`,
    (ok, a) => `Wir multiplizieren Zähler mit Zähler und Nenner mit Nenner: (x + ${a}) · x² / (x · (x + ${a})). Wir kürzen den Faktor (x + ${a}) und einmal x: <b>${ok}</b>.`,
    (ok, a, b) => `Hauptnenner x²: Den ersten Bruch erweitern wir mit x, ${a}/x = ${a === 1 ? "x" : a + "x"}/x². Wir subtrahieren die Zähler: <b>${ok}</b>.`,
  ],

  // ── Gleichungen ──
  ep_q: p => `Löse die Gleichung <b>${p} = 0</b>.`,
  ep_s: [
    (Q, how, l) => `Es gibt kein Absolutglied, also klammern wir x aus: x(${Q}) = 0. Ein Produkt ist 0, wenn einer der Faktoren 0 ist: x = 0 oder ${Q} = 0. ${how}. Lösungen: <b>${semi(l)}</b>.`,
    (c, dv, r, ev, row, f1, Q, how, l) => `Wir probieren die Teiler des Absolutglieds ${c}: ${semi(dv)}. Für x = ${r} ist ${ev} = 0: eine Nullstelle! Horner-Schema mit ${r}: Der Quotient hat die Koeffizienten ${semi(row)}, der Rest ist 0. Es bleibt (${f1})(${Q}) = 0, also x = ${r} oder ${Q} = 0. ${how}. Lösungen: <b>${semi(l)}</b>.`,
  ],
  ep_q0: (Q, k, s) => `${Q} = 0 ergibt x² = ${k}, also x = ±√${k} = ±${s}`,
  ep_qf: (Q, mb, D, s, x1, x2) => `${Q} = 0 ergibt mit der Lösungsformel x = (${mb} ± √${D}) / 2 = (${mb} ± ${s}) / 2, also x = ${x1} oder x = ${x2}`,
  er_t: {
    q: e => `Löse die Gleichung <b>${e}</b>.`,
    s0: (a, xx, Q, how, x1, x2) => `Nicht erlaubt: x = 0. Wir multiplizieren beide Seiten mit x: ${a} = ${xx}. Alles auf eine Seite gebracht: ${Q} = 0. ${how}, also x = ${x1} oder x = ${x2}. Keiner der Werte ist 0: Beide gelten. Lösungen: <b>${x1}; ${x2}</b>.`,
    s1: (a, eq, Q, how, s, f) => `Wir faktorisieren: x² − ${a * a} = (x − ${a})(x + ${a}), und das ist das kgV. Nicht erlaubt: x = ${a} und x = −${a}. Wir multiplizieren alles mit (x − ${a})(x + ${a}): ${eq}. Ausmultipliziert und auf eine Seite gebracht: ${Q} = 0. ${how}, also x = ${s} oder x = ${f}. Aber x = ${f} ist nicht erlaubt: Diese Scheinlösung scheidet aus. Lösung: <b>x = ${s}</b>.`,
    q2: e => `Wie viele Lösungen hat die Gleichung <b>${e}</b>?`,
    o2: ["Keine", "Eine", "Zwei"],
    s2: (a, m, x, none) => `Nicht erlaubt: x = ${a}. Der Zähler ist x² − ${a * a} = (x + ${a})(x − ${a}). Wir kürzen (x − ${a}), und es bleibt x + ${a} = ${m}, also x = ${x}. ${none ? `Das ist der nicht erlaubte Wert! Er scheidet aus: Es gibt <b>keine</b> Lösung.` : `Dieser Wert ist erlaubt: Es gibt <b>eine</b> Lösung, x = ${x}.`}`,
  },
  ei_t: {
    q: e => `Löse die Gleichung <b>${e}</b>.`,
    s0: (iso, sq, Q, how, x1, x2, chk, ok) => `Zuerst <b>isolieren</b> wir die Wurzel: ${iso}. Dann quadrieren wir: ${sq}. Alles auf eine Seite gebracht: ${Q} = 0. ${how}, also x = ${x1} oder x = ${x2}. Probe in der ursprünglichen Gleichung: ${chk}. Lösung: <b>x = ${ok}</b>.`,
    s1: (a, c, c2, c2b, d, m, x, r) => `Wir isolieren eine Wurzel: √(x + ${a}) = ${c} + √x. Wir quadrieren (Vorsicht mit dem doppelten Produkt!): x + ${a} = ${c2} + ${c2b}√x + x. Die x fallen weg: ${a} − ${c2} = ${c2b}√x, also ${d} = ${c2b}√x und √x = ${m}. Damit ist <b>x = ${x}</b>. Probe: √${x + a} − √${x} = ${r} − ${m} = ${c}. Das stimmt.`,
    q2: e => `Wie viele Lösungen hat die Gleichung <b>${e}</b>?`,
    o2: ["Keine", "Eine", "Zwei"],
    chk: (x, n, r, v, ok, b) => `für x = ${x} ist ${x} − √${n} = ${x} − ${r} = ${v}${ok ? " (das stimmt)" : ` und nicht ${b} (das stimmt nicht)`}`,
    s2n: e => `Wir isolieren die Wurzel: ${e}. Eine Quadratwurzel ist nie negativ: Es gibt <b>keine</b> Lösung.`,
    s2u: (e, sq, x) => `Wir isolieren die Wurzel: ${e}, und das ist nicht negativ. Wir quadrieren: ${sq}${sq.startsWith("x = ") ? "" : `, also x = ${x}`}. Die Probe stimmt: Es gibt <b>eine</b> Lösung.`,
  },
  ex_t: {
    q: e => `Löse die Gleichung <b>${e}</b>.`,
    q0: e => `Löse die Gleichung <b>${e}</b>. Runde auf Hundertstel.`,
    s0: (a, b, c, q, lq, lb, v) => `${a === 1 ? "" : `Zuerst isolieren wir die Potenz und dividieren durch ${a}: ${b}<sup>x</sup> = ${c} : ${a} = ${q}. `}${q} ist keine glatte Potenz von ${b}, also logarithmieren wir beide Seiten: x · lg ${b} = lg ${q}. Damit ist x = lg ${q} / lg ${b} ≈ ${lq} / ${lb} ≈ <b>${nk(v, 2)}</b>.`,
    s1: (a, b, one, Q, how, r, s) => `Wir fassen zusammen: lg [x(x − ${a})] = ${one ? "1" : `lg ${b}`}. Wir beseitigen die Logarithmen: x(x − ${a}) = ${one ? "10¹ = 10" : b}, also ${Q} = 0. ${how}, also x = ${r} oder x = −${-s}. Probe: Für x = −${-s} käme lg (−${-s}) vor, und das ist nicht definiert: Diese Scheinlösung scheidet aus. Lösung: <b>x = ${r}</b>.`,
    q2: (C, i, D) => `Ein Kapital von ${C} € wird mit Zinseszins zu ${i} % pro Jahr angelegt. Nach wie vielen vollen Jahren sind es zum ersten Mal mehr als ${D} €?`,
    s2: (C, i, b, D, f, lf, lb, v, n) => `Nach t Jahren sind es ${C} · ${b}<sup>t</sup> €. Gesucht ist ${C} · ${b}<sup>t</sup> &gt; ${D}, das heißt ${b}<sup>t</sup> &gt; ${f}. Wir logarithmieren: t &gt; lg ${f} / lg ${b} ≈ ${lf} / ${lb} ≈ ${v}. Weil es volle Jahre sein müssen, dauert es <b>${n} Jahre</b>.`,
    s3: (b, bb, Q, t1, t2, e1, e2, l) => `Weil ${bb}<sup>x</sup> = (${b}<sup>x</sup>)² ist, setzen wir t = ${b}<sup>x</sup>: ${Q} = 0 mit den Lösungen t = ${t1} und t = ${neg(t2)}. Rücksubstitution: ${b}<sup>x</sup> = ${t1} ergibt x = ${e1}; ${e2 === null ? `${b}<sup>x</sup> = −${-t2} hat keine Lösung, denn ${b}<sup>x</sup> ist immer positiv` : `${b}<sup>x</sup> = ${t2} ergibt x = ${e2}`}. ${e2 === null ? "Lösung" : "Lösungen"}: <b>${semi(l)}</b>.`,
  },

  // ── Ungleichungen ──
  si_q: (a, b) => `Welcher dieser Punkte ist eine Lösung des Systems von Ungleichungen <b>${a}</b>; <b>${b}</b>?`,
  si_y: (a, b) => `${a} ✓ und ${b} ✓`,
  si_s: (p, chk, b, why) => `Wir setzen jeden Punkt in beide Ungleichungen ein. ${p}: ${chk}. Beide sind erfüllt, also ist <b>${p}</b> eine Lösung. Bei ${b} klappt es zum Beispiel nicht: ${why}.`,
  sx_t: {
    none: "Es gibt keine Lösung",
    ie: (a, b) => `${a}, also ${b}`,
    q1: (a, b) => `Löse das System von Ungleichungen <b>${a}</b>; <b>${b}</b>.`,
    s1: (a, x1, x2, meet, ok) => `Wir lösen jede Ungleichung für sich. Erste: ${a}, also ${x1}. Zweite: ${x2}. ${meet ? `Die Lösungsmenge ist das, was beide gemeinsam haben (der Schnitt der Intervalle): <b>${ok}</b>.` : "Keine Zahl erfüllt beide zugleich: Es gibt <b>keine Lösung</b>."}`,
    q2: (a, b) => `Ein Gebiet wird unter anderem von den Geraden <b>${a}</b> und <b>${b}</b> begrenzt. In welchem Eckpunkt schneiden sie sich?`,
    s2: (a, b, c1, c2, st, y, x, ok) => `Wir lösen das Gleichungssystem aus beiden Geradengleichungen mit dem Additionsverfahren. Dazu subtrahieren wir von der zweiten Gleichung ${a === 1 ? "die erste" : `das ${a}-Fache der ersten`}: ${st}${(" " + st).endsWith(` y = ${y}`) ? "" : `${st.includes(", also ") ? " und damit" : ", also"} y = ${y}`}. In die erste eingesetzt: ${x}. Der Eckpunkt ist <b>${ok}</b>.`,
  },
  i1_t: {
    q: e => `Löse die Ungleichung <b>${no0(e)}</b>.`,
    s0: (grp, st, ng, ok) => `Wir bringen die Glieder mit x auf eine Seite und die Zahlen auf die andere: ${grp}. Zusammengefasst: ${st}${ng ? ` (beim Dividieren durch ${ng}, eine negative Zahl, <b>dreht sich das Ungleichheitszeichen um</b>)` : ""}. Lösungsmenge: <b>${ok}</b>.`,
    s1: (L, ex, dev, st, flip, ok) => `Wir multiplizieren alles mit ${L}, dem kgV der Nenner (es ist positiv, das Zeichen bleibt): ${ex}. Wir lösen die Klammern auf (das Minus gilt für die ganze zweite Klammer!) und fassen zusammen: ${dev}. Wir lösen nach x auf: ${st}${flip ? " (der Koeffizient war negativ: <b>Das Ungleichheitszeichen dreht sich um</b>)" : ""}. Lösungsmenge: <b>${ok}</b>.`,
    none: "Es gibt keine Lösung",
    all: "Alle reellen Zahlen, ℝ",
    s2: (e, r, truth) => `Wir lösen die Klammer auf: ${no0(e)}. Das x fällt weg, und es bleibt ${r}. Das ist ${truth ? "<b>immer wahr</b>: Jede Zahl erfüllt die Ungleichung, die Lösungsmenge ist ℝ" : "<b>immer falsch</b>: Keine Zahl erfüllt die Ungleichung, es gibt keine Lösung"}.`,
    // [Anbieter 1, Anbieter 2, Zeitraum, Einheit (Einzahl), Einheit (Dativ Mehrzahl), «das zweite»]
    ctx: [["Ein Fitnessstudio", "ein anderes", "im Monat", "Stunde", "Stunden", "das zweite"], ["Ein Handytarif", "ein anderer", "im Monat", "Gigabyte", "Gigabyte", "der zweite"], ["Ein Fahrradverleih", "ein anderer", "am Tag", "Kilometer", "Kilometern", "der zweite"]],
    q3: (c, A, p, B, q) => `${c[0]} kostet ${A} € ${c[2]} und dazu ${eur(p)} € pro ${c[3]}, ${c[1]} ${B} € ${c[2]} und dazu ${eur(q)} € pro ${c[3]}. Ab wie vielen ${c[4]} ist ${c[5]} günstiger? (Gib die Grenze an.)`,
    s3: (c, B, q, A, p, D, d, x) => { const px = p === "1" ? "x" : p + "x"; return `Bei x ${c[4]} ist ${c[5]} günstiger, wenn ${B} + ${q}x &lt; ${A} + ${px} ist. Wir ordnen: ${B} − ${A} &lt; ${px} − ${q}x, also ${D} &lt; ${d}x. Wir dividieren durch ${d} (positiv, das Zeichen bleibt): x &gt; ${x}. Bei mehr als <b>${x}</b> ${c[4]} lohnt sich ${c[5]}, bei genau ${x} kosten beide gleich viel.`; },
  },
  i2_t: {
    q: e => `Löse die Ungleichung <b>${e}</b>.`,
    s3: (P, how, r1, r2, f, t, v, tin, less, inc, op, ok) => `Nullstellen: ${P} = 0 ergibt ${how}, also x = ${r1} und x = ${r2}. Damit ist ${P} = ${f.includes("(x)") ? "x" + f.replace("(x)", "") : f}. Wir setzen eine Zahl ein: Für x = ${t} erhalten wir ${neg(v)}, also etwas ${v < 0 ? "Negatives" : "Positives"}. ${tin ? "Zwischen den" : "Außerhalb der"} Nullstellen ist der Term demnach ${v < 0 ? "negativ" : "positiv"} (die Parabel ist nach oben geöffnet: zwischen den Nullstellen negativ, außerhalb positiv). Gesucht ist ${op} 0${inc ? ", die Nullstellen gehören also dazu" : ""}: <b>${ok}</b>.`,
    s0: (eq, how, r1, r2, less, inc, ok) => `Der Koeffizient von x² ist negativ: Wir multiplizieren mit −1, und <b>das Ungleichheitszeichen dreht sich um</b>: ${eq}. Nullstellen: ${how}, also x = ${r1} und x = ${r2}. Diese Parabel ist nach oben geöffnet: zwischen den Nullstellen negativ, außerhalb positiv. ${less ? "Gesucht ist „kleiner“: zwischen den Nullstellen" : "Gesucht ist „größer“: außerhalb der Nullstellen"}${inc ? ", und sie gehören dazu" : ""}: <b>${ok}</b>.`,
    o1: ["Es gibt keine Lösung", "Alle reellen Zahlen, ℝ"],
    s1: (P, D, pos) => `Die Diskriminante ist ${neg(D)} &lt; 0: ${P} = 0 hat keine Lösung, also schneidet die Parabel die x-Achse nicht. Weil sie nach oben geöffnet ist, ist ${P} <b>immer positiv</b>. ${pos ? "Genau das ist verlangt: <b>Jede reelle Zahl</b> erfüllt die Ungleichung, die Lösungsmenge ist ℝ." : "Der Term wird nie negativ und auch nie 0: Es gibt <b>keine Lösung</b>."}`,
    o2: [r => `Alle reellen Zahlen außer ${r}`, "Alle reellen Zahlen, ℝ", "Es gibt keine Lösung", r => `Nur x = ${r}`],
    s2: (P, f, r, c) => `${P} = (${f})² ist ein Quadrat: Es ist nie negativ und nur für x = ${r} gleich 0. ${[`Verlangt ist &gt; 0: Das gilt für alle Zahlen außer ${r}, denn dort ergibt sich 0. Lösungsmenge: <b>]−∞; ${r}[ ∪ ]${r}; +∞[</b>.`, "Verlangt ist ≥ 0: Das erfüllt <b>jede reelle Zahl</b>, die Lösungsmenge ist ℝ.", "Verlangt ist &lt; 0: Ein Quadrat ist nie negativ, es gibt <b>keine Lösung</b>.", `Verlangt ist ≤ 0: Das Quadrat kann höchstens gleich 0 sein, also nur <b>x = ${r}</b>.`][c]}`,
  },
  nl_t: {
    y: "und",
    none: "Es gibt keine Lösung",
    xs: (a, b) => `x = ${a} und x = ${b}`,
    q: (a, b) => `Löse das Gleichungssystem <b>${a}</b>; <b>${b}</b>. (Jede Lösung ist ein Paar (x | y).)`,
    s0: (par, rect, Q, how, u, v, r, ok) => `Die beiden Terme für y müssen gleich sein: ${par} = ${r}. Alles auf eine Seite gebracht: ${Q} = 0. ${how}, also x = ${u} oder x = ${v}. Zu jedem x gehört ein y (${/x/.test(r) ? `auf der Geraden ist y = ${r}` : `hier immer y = ${r}`}): <b>${ok}</b>.`,
    s1: (ys, sub, Q2, Q, x1, x2, ok) => `Wir lösen die Geradengleichung nach y auf: ${ys}. In die Kreisgleichung eingesetzt: ${sub}. Ausmultipliziert ergibt das ${Q2} = 0, und nach dem Dividieren durch 2 bleibt ${Q} = 0: x = ${x1} oder x = ${x2}. Zu jedem x gehört ein y: <b>${ok}</b>.`,
    s2: (par, r, Q, D) => `Wir setzen gleich: ${par} = ${r}, also ${Q} = 0. Die Diskriminante ist ${neg(D)}, also negativ: Es gibt kein passendes x. Gerade und Parabel schneiden sich nicht: Es gibt <b>keine Lösung</b>.`,
    s3: (s, p, Q, how, u, v, ok) => `Aus der ersten Gleichung folgt y = ${s} − x. In die zweite eingesetzt: x(${s} − x) = ${p}, also ${s}x − x² = ${p}. Alles auf eine Seite gebracht: ${Q} = 0. ${how}, also x = ${v} oder x = ${u}. Für x = ${u} ist y = ${v}, für x = ${v} ist y = ${u}: <b>${ok}</b>.`,
  },

  // ── Trigonometrie ──
  tz_t: {
    q: [
      (a, b, c, o) => `In einem rechtwinkligen Dreieck sind die Katheten ${a} und ${b} lang und die Hypotenuse ${c}. Der Winkel α liegt der Kathete mit der Länge ${o} gegenüber. Berechne sin α, cos α und tan α (als Brüche).`,
      (a, b, o) => `Die Katheten eines rechtwinkligen Dreiecks sind ${a} und ${b} lang. Der Winkel α liegt der Kathete mit der Länge ${o} gegenüber. Berechne sin α, cos α und tan α (als Brüche).`,
      (c, k, o) => `In einem rechtwinkligen Dreieck ist die Hypotenuse ${c} lang und eine Kathete ${k}. Der Winkel α liegt ${o === k ? "dieser" : "der anderen"} Kathete gegenüber. Berechne sin α, cos α und tan α (als Brüche).`,
    ],
    hip: (a, b, s, c) => `Zuerst die Hypotenuse nach dem Satz des Pythagoras: √(${a}² + ${b}²) = √${s} = ${c}. `,
    cat: (c, k, w, s) => `Zuerst die andere Kathete nach dem Satz des Pythagoras: √(${c}² − ${k}²) = √${s} = ${w}. `,
    s: (sn, co, tg) => `Vom Winkel α aus gesehen: sin α = Gegenkathete/Hypotenuse = ${last(sn)}; cos α = Ankathete/Hypotenuse = ${last(co)}; tan α = Gegenkathete/Ankathete = ${last(tg)}.`,
  },
  tl_q: (r, v) => `Der Winkel α ist spitz, und es ist ${fnm(r)} α = ${v}. Berechne ${r === "sen" ? "cos α und tan α" : r === "cos" ? "sin α und tan α" : "sin α und cos α"} (als Brüche).`,
  tl_t: {
    s0: (f, v, g2, c2, w2, w, c, tg) => `Der trigonometrische Pythagoras sagt sin² α + cos² α = 1: ${fnm(f)}² α = 1 − (${v})² = 1 − ${g2}/${c2} = ${w2}/${c2}, also ${fnm(f)} α = √${w2}/√${c2} = <b>${w}/${c}</b> (positiv, weil α spitz ist). Außerdem ist tan α = sin α / cos α = ${last(tg)}.`,
    s1: (a, b, a2, b2, c2, c) => `Es gilt 1 + tan² α = 1/cos² α: 1 + (${a}/${b})² = 1 + ${a2}/${b2} = ${c2}/${b2}. Also ist cos² α = ${b2}/${c2} und cos α = <b>${b}/${c}</b> (positiv, weil α spitz ist). Damit ist sin α = tan α · cos α = ${a}/${b} · ${b}/${c} = <b>${a}/${c}</b>.`,
    q2: (f, v, g) => `Der Winkel α ist spitz, und es ist ${fnm(f)} α = ${v}. Wie groß ist ${fnm(g)} α?`,
    s2: (g, v, n2, m, r) => `Der trigonometrische Pythagoras liefert ${fnm(g)}² α = 1 − (${v})² = 1 − 1/${n2} = ${m}/${n2}, also ${fnm(g)} α = √${m}/√${n2} = ${last(r)} (positiv, weil α spitz ist; ein Bruch aus ganzen Zahlen ist das nicht, denn ${m} ist keine Quadratzahl).`,
    q3: (f, A, v, g, B, e) => `Es ist ${fnm(f)} ${A}° ${e} ${v}. Wie groß ist ${fnm(g)} ${B}°? (Ohne Taschenrechner, auf Tausendstel.)`,
    s3: (A, B, g, f, v, e) => `${A}° und ${B}° sind <b>Komplementwinkel</b> (zusammen 90°)${A === B ? "" : ": Im selben rechtwinkligen Dreieck ist die Gegenkathete des einen die Ankathete des anderen"}. Deshalb ist ${fnm(g)} ${B}° = ${fnm(f)} ${A}° ${e} <b>${v}</b>.`,
  },
  tv_t: {
    q: [
      (h, A) => `Eine ${h} m lange Leiter lehnt an einer Wand und bildet mit dem Boden einen Winkel von ${A}°. Wie viele Meter hoch reicht sie? (Runde auf Hundertstel.)`,
      (c, A) => `Aus ${c} m Entfernung vom Fuß eines Gebäudes sieht man seine Spitze unter einem Höhenwinkel von ${A}°. Wie viele Meter hoch ist das Gebäude? (Runde auf Hundertstel.)`,
      (a, b) => a === b
        ? `Beide Katheten eines rechtwinkligen Dreiecks sind ${a} lang. Wie groß ist jeder der spitzen Winkel? (In Grad, runde auf Zehntel.)`
        : `Die Katheten eines rechtwinkligen Dreiecks sind ${a} und ${b} lang. Wie groß ist der Winkel gegenüber der Kathete mit der Länge ${a}? (In Grad, runde auf Zehntel.)`,
      (c, A) => `Eine Kathete eines rechtwinkligen Dreiecks ist ${c} cm lang, und der spitze Winkel, der an ihr anliegt, ist ${A}° groß. Wie viele Zentimeter lang ist die Hypotenuse? (Runde auf Hundertstel.)`,
      (h, A) => `Von einer ${h} m hohen Klippe aus sieht man ein Schiff unter einem Tiefenwinkel von ${A}°. Wie viele Meter ist das Schiff vom Fuß der Klippe entfernt? (Runde auf Hundertstel.)`,
      p => `Eine Straße hat eine Steigung von ${p} %. Welchen Winkel bildet sie mit der Waagerechten? (In Grad, runde auf Zehntel.)`,
      (h, o) => `In einem rechtwinkligen Dreieck ist die Hypotenuse ${h} lang und eine Kathete ${o}. Wie groß ist der Winkel gegenüber dieser Kathete? (In Grad, runde auf Zehntel.)`,
    ],
    s: [
      (h, A, v) => `Die Höhe ist die Gegenkathete des Winkels und die Leiter die Hypotenuse: sin ${A}° = h/${h}, also h = ${h} · sin ${A}° ≈ <b>${v} m</b>.`,
      (c, A, v, e) => `Die Höhe ist die Gegenkathete und die Entfernung die Ankathete: tan ${A}° = h/${c}, also h = ${c} · tan ${A}° ${e} <b>${v} m</b>.`,
      (a, b, v) => `tan α = Gegenkathete/Ankathete = ${a}/${b}, also α = arctan(${a}/${b}) ${a === b ? "=" : "≈"} <b>${a === b ? kurz(v) : v}°</b>.`,
      (c, A, cs, v) => `Die gegebene Kathete ist die Ankathete des Winkels: cos ${A}° = ${c}/Hypotenuse. Hier muss man <b>dividieren</b>: Hypotenuse = ${c} / cos ${A}° ${A === 60 ? "=" : "≈"} ${c} / ${cs} ${A === 60 ? "=" : "≈"} <b>${v} cm</b>.`,
      (h, A, tg, v) => `Stell dir oben auf der Klippe eine waagerechte Linie vor: Die Blicklinie geht von ihr aus um ${A}° nach unten. Diese Linie und das Meer sind parallel, also sieht man vom Schiff aus die Klippe unter einem Höhenwinkel von ebenfalls ${A}° (Wechselwinkel, wie bei einem Z). Dann ist tan ${A}° = ${h}/d und d = ${h} / tan ${A}° ≈ ${h} / ${tg} ≈ <b>${v} m</b>.`,
      (p, t, v) => `Bei ${p} % Steigung geht es auf 100 m waagerecht um ${p} m nach oben: tan α = ${p}/100 = ${t}, also α = arctan ${t} ≈ <b>${v}°</b>.`,
      (h, o, s, v) => `sin α = Gegenkathete/Hypotenuse = ${o}/${h} ${EQ(isInt(o / h * 1e4))} ${s}, also α = arcsin(${o}/${h}) ${EQ(2 * o === h)} <b>${2 * o === h ? kurz(v) : v}°</b>.`,
    ],
  },
  ob_t: {
    q0: (b, c, A) => `In einem Dreieck ABC ist b = ${b}, c = ${c} und α = ${A}°. Berechne die Seite a mithilfe der Höhe von C auf c. (Runde auf Hundertstel.)`,
    s0: (b, A, h, AH, c, HB, a) => `Die Höhe von C trifft die Seite c in einem Punkt H, und es entstehen zwei rechtwinklige Dreiecke. Im linken ist h = ${b} · sin ${A}° ≈ ${h} und AH = ${b} · cos ${A}° ≈ ${AH}. Dann ist HB ≈ ${c} − ${AH} = ${HB}. Im rechten gilt nach dem Satz des Pythagoras: a ≈ √(${h}² + ${HB}²) ≈ <b>${a}</b>.`,
    q1: (a, b, C) => `Zwei Seiten eines Dreiecks sind ${a} cm und ${b} cm lang und bilden einen Winkel von ${C}°. Wie groß ist der Flächeninhalt? (In cm², runde auf Hundertstel.)`,
    s1: (a, b, C, ref, s, v, obt) => { const e = EQ(ref === 30); return `A = ½ · ${a} · ${b} · sin ${C}°. ${obt ? `Der Winkel ist stumpf: Wir nehmen den Sinus des Winkels, der ihn zu 180° ergänzt, sin ${C}° = sin (180° − ${C}°) = sin ${ref}°` : `Es ist sin ${C}°`} ${e} ${s}. Also ist A ${e} ½ · ${a} · ${b} · ${s} ${e} <b>${v} cm²</b>.`; },
    q2: (d, a, b) => `Zwei Personen A und B stehen ${d} m voneinander entfernt und sehen einen Ballon, der <b>zwischen</b> ihnen in der Luft steht: A unter einem Höhenwinkel von ${a}°, B unter ${b}°. Wie viele Meter hoch ist der Ballon? (Runde auf Zehntel.)`,
    s2: (d, a, b, ta, tb, x, h) => `Der Ballon steht zwischen den beiden: Ist der Punkt am Boden unter ihm x (in m) von B entfernt, dann ist er ${d} − x von A entfernt. Von B aus gilt h = x · tan ${b}°, von A aus h = (${d} − x) · tan ${a}°. Gleichgesetzt: x · (tan ${b}° + tan ${a}°) = ${d} · tan ${a}°, also x ≈ ${d} · ${ta} / (${tb} + ${ta}) ≈ ${x} und h ≈ ${x} · ${tb} ≈ ${h}. Der Ballon ist etwa <b>${h} m</b> hoch.`,
  },
  ar_t: {
    q0: t => `Wie viel Grad sind <b>${t} rad</b>? (Runde auf Zehntel.)`,
    s0: (t, v) => `π rad sind 180°, also multiplizieren wir mit 180°/π: ${t} · 180°/π ≈ <b>${v}°</b>.`,
    q1: (r, t) => `Ein Kreis hat den Radius ${r} cm. Wie lang ist der Kreisbogen, der zum Winkel <b>${t} rad</b> gehört? (In cm, runde auf Hundertstel.)`,
    s1: (r, t, p, v) => `Mit dem Winkel im Bogenmaß ist die Länge des Kreisbogens b = r · θ = ${r} · ${t} = ${p} ≈ <b>${v} cm</b>.`,
    q2: (r, t) => `Welchen Flächeninhalt hat ein Kreisausschnitt mit dem Radius ${r} cm und dem Winkel ${t} rad? (In cm², runde auf Hundertstel.)`,
    s2: (r, t, r2, v) => `Mit dem Winkel im Bogenmaß ist der Flächeninhalt des Kreisausschnitts A = r² · θ / 2 = ${r2} · ${t} / 2 = <b>${kurz(v)} cm²</b>.`,
    q3: (r, g) => `Ein Kreis hat den Radius ${r} cm. Wie lang ist der Kreisbogen, der zum Winkel <b>${g}°</b> gehört? (In cm, runde auf Hundertstel.)`,
    s3: (g, t, r, p, v) => `Zuerst rechnen wir ins Bogenmaß um (b = r · θ gilt nur im Bogenmaß): ${g}° = ${g} · π/180 = ${t} rad. Dann ist b = ${r} · ${t} = ${p} ≈ <b>${v} cm</b>.`,
  },

  // ── Funktionen ──
  tp_q: (f, x) => `Gegeben ist die abschnittsweise definierte Funktion f(x) =${f}Berechne f(${x}).`,
  tp_s: (x, first, v) => `x = ${x} liegt ${first ? "links von der Grenze: Es gilt der erste Teil" : "nicht links von der Grenze: Es gilt der zweite Teil"}. f(${x}) = <b>${v}</b>.`,
  tp_t: {
    precios: [[1.8, 2, 2.2, 2.5], [2.8, 3, 3.2, 3.5, 4]],
    s0: (x, first, p, e, v) => `x = ${x} ist ${first ? `kleiner als ${p}, die Stelle, an der die Formel wechselt: Es gilt der erste Teil` : x === p ? `genau die Stelle, an der die Formel wechselt. Wegen x ≥ ${p} gilt der zweite Teil` : `größer als ${p}, die Stelle, an der die Formel wechselt: Es gilt der zweite Teil`}. f(${x}) = ${same(e, v) ? "" : `${e} = `}<b>${v}</b>.`,
    q1: (f, p) => `Gegeben ist die abschnittsweise definierte Funktion f(x) =${f}Hat sie bei x = ${p} einen Sprung? Gib an, wie groß er ist (0, wenn es keinen Sprung gibt).`,
    s1: (p, e1, L, e2, Rv, d) => `Wir vergleichen an der Stelle x = ${p}, welchen Wert jeder Teil dort erreicht. Der erste nähert sich ${same(e1, L) ? L : `${e1} = ${L}`}, der zweite beginnt bei ${same(e2, Rv) ? Rv : `${e2} = ${Rv}`}. ${d ? `Die Werte sind verschieden: Es gibt einen <b>Sprung der Höhe ${d}</b>.` : "Die Werte stimmen überein: Es gibt <b>keinen Sprung</b> (0)."}`,
    q2: (p, L, q, x) => `In einem Ort kosten die ersten ${L} m³ Wasser ${eur(p)} € pro m³, jeder weitere Kubikmeter kostet ${eur(q)} €. Wie viel Euro kosten ${x} m³?`,
    s2a: (x, L, p, v) => `${x} m³ sind nicht mehr als ${L} m³: Alles wird zum ersten Preis berechnet, ${x} · ${eur(p)} € = <b>${eur(v)} €</b>.`,
    s2b: (x, L, p, ex, q, a, b, v) => `Die ersten ${L} m³ kosten ${eur(p)} € pro m³: ${L} · ${eur(p)} € = ${eur(a)} €. ${ex === 1 ? "Der übrige m³ kostet" : `Die übrigen ${x} − ${L} = ${ex} m³ kosten`} ${eur(q)} € pro m³: ${ex} · ${eur(q)} € = ${eur(b)} €. Zusammen: ${eur(a)} € + ${eur(b)} € = <b>${eur(v)} €</b>.`,
  },
  fq_t: {
    s1: (den, c, nc, nv, num, den2, ax, a) => `Senkrecht: Der Nenner ${den} wird für x = ${c} gleich 0, und der Zähler hat dort den Wert ${same(nc, nv) ? nv : `${nc} = ${nv}`}, also nicht 0: senkrechte Asymptote <b>x = ${c}</b>. Waagerecht: Für sehr großes x fallen die Zahlen ohne x kaum ins Gewicht, und es ist (${num})/${den2 === "x" ? "x" : `(${den2})`} ≈ ${ax}/x = ${a}: waagerechte Asymptote <b>y = ${a}</b>.`.replace(/\((−?\d*x)\)\/x ≈ \1\/x/, "$1/x"),
    ctx: [["Das Drucken von x Plakaten", "Plakat"], ["Die Herstellung von x Stühlen", "Stuhl"], ["Die Herstellung von x Büchern", "Buch"]],
    q2: (c, F, v) => `${c[0]} verursacht ${F} € Fixkosten und dazu ${v} € pro ${c[1]}. Welchem Wert (in Euro) nähern sich die Kosten pro ${c[1]}, wenn sehr viele hergestellt werden?`,
    s2: (F, v, c) => `Kosten pro ${c[1]}: (${F} + ${v}x)/x = ${v} + ${F}/x. Ist x sehr groß, dann nähert sich ${F}/x der 0 (waagerechte Asymptote): Die Kosten pro ${c[1]} nähern sich <b>${v} €</b>.`,
  },
  cb_t: {
    q0: (p, pos) => `In welchen Intervallen ist die Funktion f(x) = ${p} <b>${pos ? "positiv" : "negativ"}</b>?`,
    s0: (fac, roots, tl, pos, ok) => `Wir faktorisieren: f(x) = ${fac}. Nullstellen: ${semi(roots)}. Zwischen zwei benachbarten Nullstellen ändert sich das Vorzeichen nicht, also genügt es, in jedem Abschnitt eine Zahl einzusetzen: ${tl}. Die Funktion ist ${pos ? "positiv" : "negativ"} in <b>${ok}</b>.`,
    f: ["p", "q"],
    q1: p => `Schreibe <b>${p}</b> in der Scheitelpunktform (x − p)² + q.`,
    s1: (xb, b, half, sq, h2, P, c, q, h) => `Quadratische Ergänzung mit den Gliedern ${xb}: Die Hälfte von ${b} ist ${half}, und es ist ${sq} = ${xb} + ${h2}. Also ist ${xb} = ${sq} − ${h2} und ${P} = ${c ? `${sq} − ${h2}${c < 0 ? ` − ${-c}` : ` + ${c}`} = ` : ""}${sq}${q[0] === "−" ? ` − ${q.slice(1)}` : q === "0" ? "" : ` + ${q}`}. Damit ist <b>p = ${h}</b> und <b>q = ${q}</b> (der Scheitelpunkt ist (${h} | ${q})).`,
  },
  md_t: {
    q0: (up, p) => `Eine Größe <b>nimmt jedes Jahr um ${p} % ${up ? "zu" : "ab"}</b>. Mit welcher Zahl wird sie jedes Jahr multipliziert?`,
    s0: (up, p, r, f) => `Nach einem Jahr sind es 100 % ${up ? "+" : "−"} ${p} % = ${r} % des vorigen Werts: Die Größe wird mit <b>${f}</b> multipliziert (nicht mit ${p}/100, denn das ist nur die ${up ? "Zunahme" : "Abnahme"}).`,
    q1: (C, r, t) => `${C} € werden mit Zinseszins zu ${r} % pro Jahr angelegt. Wie viel Euro sind es nach ${t} Jahren? (Runde auf Cent.)`,
    s1: (C, r, f, t, v) => `Jedes Jahr wird das Kapital mit 1 + ${r}/100 = ${f} multipliziert: K(t) = ${C} · ${f}<sup>t</sup>. Nach ${t} Jahren: ${C} · ${f}<sup>${t}</sup> ${EQ(cents(C * nu(f) ** t))} <b>${eur(v)} €</b>.`,
    obj: ["0", "0", "1", "1"],   // der Gegenstand richtet sich nach dem Preis (q2)
    q2: (o, V, p, t) => `${(V >= 10000 ? ["Ein Auto", "Ein Motorrad"] : ["Ein Handy", "Ein Computer"])[+o]} kostet ${V} € und verliert jedes Jahr ${p} % an Wert. Wie viel Euro ist es nach ${t} Jahren noch wert? (Runde auf Cent.)`.replace(/(Ein Computer.*)ist es nach/, "$1ist er nach"),
    s2: (p, f, V, t, v) => `Jedes Jahr bleiben 100 % − ${p} % übrig: Der Wert wird mit ${f} multipliziert. Nach ${t} Jahren: ${V} · ${f}<sup>${t}</sup> ${EQ(cents(V * nu(f) ** t))} <b>${eur(v)} €</b>.`,
    q3: r => `Ein Kapital wird mit Zinseszins zu ${r} % pro Jahr angelegt. Nach wie vielen Jahren hat es sich verdoppelt? (Runde auf Zehntel.)`,
    s3: (f, lf, v, n) => `Gesucht ist t mit ${f}<sup>t</sup> = 2. Wir logarithmieren: t = lg 2 / lg ${f} ≈ 0,30103 / ${lf} ≈ <b>${nk(v, 1)} Jahre</b> (in vollen Jahren: ${n}).`,
    q4: a => `Ist die Funktion y = ${a}<sup>x</sup> steigend oder fallend?`,
    o4: ["Steigend", "Fallend"],
    s4: (a, up) => `Die Basis ${a} ${up ? "ist größer als 1: Wird x um 1 größer, dann wird der Wert mit einer Zahl über 1 multipliziert. Die Funktion ist <b>steigend</b>" : "liegt zwischen 0 und 1: Wird x um 1 größer, dann wird der Wert mit einer Zahl unter 1 multipliziert. Die Funktion ist <b>fallend</b>"}.`,
  },
  fe_q: [
    (a, b, x) => `Gegeben ist die Exponentialfunktion f(x) = ${a}${b}<sup>x</sup>. Berechne f(${x}).`,
    (b, v) => `Berechne ${b === 10 ? "lg" : `log<sub>${b}</sub>`} ${v}.`,
    (b, c) => `In welchem Punkt schneidet der Graph der Funktion f(x) = ${b}<sup>x</sup> ${c < 0 ? "−" : "+"} ${Math.abs(c)} die y-Achse? Gib die y-Koordinate an.`,
  ],
  fe_s: [
    (a, b, x, v) => `f(${x}) = ${a === 1 ? "" : a + " · "}${b}<sup>${x}</sup> = <b>${v}</b>.`,
    (b, e, v) => `Weil ${b}<sup>${e}</sup> = ${v} ist, ist der Logarithmus <b>${e}</b>.`,
    (b, c, v) => `Auf der y-Achse ist x = 0. Wegen ${b}<sup>0</sup> = 1 ist f(0) = 1 ${c[0] === "−" ? "− " + c.slice(1) : "+ " + c} = <b>${v}</b>.`,
  ],
  fr_q: f => `Gib die Asymptoten der Funktion f(x) = ${String(f).replace("/(x)", "/x")} an.`,
  fr_f: ["Senkrechte Asymptote (x)", "Waagerechte Asymptote (y)"],
  fr_s: (a, b) => `Der Nenner wird für x = ${a} gleich 0: senkrechte Asymptote <b>x = ${a}</b>. Wird x sehr groß, dann nähert sich der Bruch der 0: waagerechte Asymptote <b>y = ${b}</b>.`,

  // ── Kombinatorik und Wahrscheinlichkeit ──
  cm_q: [
    (a, b, c) => `Auf einer Menükarte stehen ${a} Vorspeisen, ${b} Hauptgerichte und ${c} Desserts. Wie viele verschiedene Menüs kann man zusammenstellen?`,
    n => `Ein Zahlenschloss hat ${n} Rädchen mit den Ziffern von 0 bis 9. Wie viele verschiedene Einstellungen gibt es?`,
    n => `Eine Münze wird ${n}-mal geworfen. Wie viele verschiedene Ergebnisse (Folgen aus Kopf und Zahl) gibt es?`,
  ],
  cm_s: [
    (a, b, c, r) => `Zählprinzip: ${a} · ${b} · ${c} = <b>${r}</b>.`,
    (n, r) => `Jedes der ${n} Rädchen hat 10 Möglichkeiten: 10<sup>${n}</sup> = <b>${r}</b>.`,
    (n, r) => `Jeder Wurf hat 2 Ergebnisse: 2<sup>${n}</sup> = <b>${r}</b>.`,
  ],
  cv_q: [
    (m, n) => `An einem Wettlauf nehmen ${m} Personen teil. Auf wie viele Arten können ${n === 2 ? "Gold und Silber" : "Gold, Silber und Bronze"} verteilt werden?`,
    (m, n) => `Wie viele Wörter aus ${n} Buchstaben (mit oder ohne Sinn) kann man mit einem Alphabet aus ${m} Buchstaben bilden, wenn sich die Buchstaben wiederholen dürfen?`,
  ],
  cv_s: [
    (m, n, r) => `Es kommt auf die Reihenfolge an, und nichts wiederholt sich (Variationen ohne Wiederholung): ${Array.from({ length: n }, (_, i) => m - i).join(" · ")} = <b>${r}</b>.`,
    (m, n, r) => `Es kommt auf die Reihenfolge an, und Wiederholungen sind erlaubt (Variationen mit Wiederholung): ${m}<sup>${n}</sup> = <b>${r}</b>.`,
  ],
  cp_q: [
    n => `Auf wie viele Arten können sich ${n} Personen auf ${n} Stühle in einer Reihe setzen?`,
    w => `Wie viele verschiedene Wörter (mit oder ohne Sinn) kann man bilden, wenn man alle Buchstaben von <b>${w}</b> umordnet?`,
  ],
  cp_s: [
    (n, r) => `Permutationen von ${n} Elementen: ${n}! = ${Array.from({ length: n }, (_, i) => n - i).join(" · ")} = <b>${r}</b>.`,
    (n, reps, r) => reps.length ? `Permutationen mit Wiederholung: ${n}! geteilt durch ${reps.map(x => x + "!").join(" · ")} (wegen der gleichen Buchstaben) = <b>${r}</b>.` : `Alle Buchstaben sind verschieden: ${n}! = <b>${r}</b>.`,
  ],
  cc_q: [
    (m, n) => `Aus einer Gruppe von ${m} Freunden werden ${n} für eine Reise ausgewählt. Wie viele verschiedene Gruppen sind möglich?`,
    (m, n) => `Eine Pizzeria bietet ${m} Beläge an. Wie viele verschiedene Pizzen mit ${n} verschiedenen Belägen gibt es?`,
    (m, n) => `Eine Klasse mit ${m} Jugendlichen wählt ein Komitee aus ${n} Personen. Wie viele verschiedene Komitees sind möglich?`,
  ],
  cc_s: (m, n, r) => `Es kommt nicht auf die Reihenfolge an, und nichts wiederholt sich (Kombinationen): ${ueber(m, n)} = <b>${r}</b>.`,
  rc_t: {
    baraja: { n: 52, palo: 13 },
    q0: (n, p, q, k) => `Aus ${p} Jungen und ${q} Mädchen wird ein Komitee aus ${n} Personen ausgelost. Wie groß ist die Wahrscheinlichkeit, dass genau ${k === 1 ? "ein Mädchen" : `${k} Mädchen`} dabei ${k === 1 ? "ist" : "sind"}? (Gib sie als Bruch an.)`,
    s0: (t, n, tot, q, k, cq, p, nk, cp, fav, f) => `Alle Komitees sind gleich wahrscheinlich: Laplace-Regel, gezählt wird mit Kombinationen. Mögliche Ergebnisse: ${ueber(t, n)} = ${tot}. Günstige: ${k} von ${q} Mädchen und ${nk} von ${p} Jungen, ${ueber(q, k)} · ${ueber(p, nk)} = ${cq} · ${cp} = ${fav}. P = ${fin(`${fav}/${tot}`, f)}.`,
    palo: ["Herz", "Karo", "Pik", "Kreuz"],
    ases: "Asse",
    figuras: "Bilder (Bube, Dame oder König)",
    q1: w => `Aus einem Kartenspiel mit 52 Karten werden zwei Karten auf einmal gezogen. Wie groß ist die Wahrscheinlichkeit, dass beide ${w} sind? (Gib sie als Bruch an.)`,
    s1: (m, fav, tot, f, m1) => `Mögliche Ergebnisse sind alle Paare von Karten: ${ueber(52, 2)} = ${tot}. Günstig sind die Paare aus den ${m} passenden Karten: ${ueber(m, 2)} = ${fav}. P = ${fin(`${fav}/${tot}`, f)}. (Mit dem Baum kommt dasselbe heraus: ${m}/52 · ${m1}/51.)`,
    unAs: "ein Ass", unaFigura: "ein Bild (Bube, Dame oder König)", mayor5: "größer als 8 (9, 10, Bube, Dame oder König)", sieteOseis: "eine Sieben",
    figs: "Bilder", mayores: "Karten größer als 8", seisSiete: "Siebenen",
    q2: (a, b) => `Aus einem Kartenspiel mit 52 Karten wird eine Karte gezogen. Wie groß ist die Wahrscheinlichkeit, dass sie ${a} oder ${b} ist? (Gib sie als Bruch an.)`,
    s2: (la, a, lb, b, c, n, f) => `P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Es gibt ${a} Karten der Farbe ${la} und ${b} ${lb}; beides zugleich ${c === 1 ? "ist 1 Karte" : `sind ${c} Karten`} (subtrahiert man sie nicht, zählt man sie doppelt). P = ${a}/52 + ${b}/52 − ${c}/52 = ${fin(`${n}/52`, f)}.`,
  },
  cd_t: {
    // [«a treiben Sport» (vor, nach der Zahl), «b spielen …», Relativsatz, Nebensatz mit «sie auch», Aussage mit «auch»]
    pares: [
      ["treiben", "Sport", "spielen", "ein Instrument", "die Sport treiben", "auch ein Instrument spielt", "spielen auch ein Instrument"],
      ["fahren", "mit dem Bus", "haben", "Geschwister", "die mit dem Bus fahren", "auch Geschwister hat", "haben auch Geschwister"],
      ["lesen", "Comics", "spielen", "Schach", "die Comics lesen", "auch Schach spielt", "spielen auch Schach"]],
    q0: (N, a, b, c, P) => `In einer Klasse mit ${N} Jugendlichen ${P[0]} ${a} ${P[1]}, ${b} ${P[2]} ${P[3]}, und auf ${c} trifft beides zu. Aus denen, ${P[4]}, wird eine Person ausgelost. Wie groß ist die Wahrscheinlichkeit, dass sie ${P[5]}? (Gib sie als Bruch an.)`,
    s0: (a, c, P, raw, f) => `Wir wissen schon etwas über die Person, also zählen nur die ${a} Jugendlichen, ${P[4]}: Das ist die neue Ergebnismenge. Von ihnen ${c === 1 ? P[6].replace(/^spielen/, "spielt").replace(/^haben/, "hat").replace(/ auch/, " 1 auch") : P[6].replace(/ auch/, ` ${c} auch`)}: P = ${fin(raw, f)}.`,
    q1: (ab, pb) => `Es ist P(A ∩ B) = ${ab} und P(B) = ${pb}. Wie groß ist P<sub>B</sub>(A)?`,
    s1: (ab, pb, v) => `Nach der Definition ist P<sub>B</sub>(A) = P(A ∩ B) / P(B) = ${ab} / ${pb} = <b>${v}</b>.`,
    q2: (pa, pb, ab) => `Es ist P(A) = ${pa}, P(B) = ${pb} und P(A ∩ B) = ${ab}. Sind A und B unabhängig?`,
    o2: ["Ja", "Nein"],
    s2: (pa, pb, prod, ab, ind) => `Unabhängig sind sie, wenn P(A ∩ B) = P(A) · P(B) gilt. Hier ist P(A) · P(B) = ${pa} · ${pb} = ${prod} und P(A ∩ B) = ${ab}: ${ind ? "Die Werte stimmen überein, also <b>ja</b>: A und B sind unabhängig" : "Die Werte sind verschieden, also <b>nein</b>: A und B sind nicht unabhängig"}.`,
  },
  tb_t: {
    // [Ort, Gruppe 1, Gruppe 2, Verb Mehrzahl, Rest, Relativsatz Einzahl, «eine Frau», «der Mitglieder», Merkmal 1, Merkmal 2, Gruppe 2 Dativ]
    ctx: [
      ["In einem Sportverein", "Frauen", "Männer", "spielen", "Tennis", "Tennis spielt", "eine Frau", "der Mitglieder", "Frau", "spielt Tennis", "Männern"],
      ["An einer Schule", "Mädchen", "Jungen", "spielen", "Theater", "Theater spielt", "ein Mädchen", "der Jugendlichen", "Mädchen", "spielt Theater", "Jungen"],
      ["In einer Firma", "Frauen", "Männer", "fahren", "mit dem Rad zur Arbeit", "mit dem Rad zur Arbeit fährt", "eine Frau", "der Beschäftigten", "Frau", "fährt mit dem Rad zur Arbeit", "Männern"]],
    q0: (C, r, a, b, ask) => `${C[0]} sind ${r} % ${C[7]} ${C[1]}. ${a} % der ${C[1]} und ${b} % der ${C[2]} ${C[3]} ${C[4]}. ${ask ? `Eine Person, die ${C[5]}, wird ausgelost. Wie groß ist die Wahrscheinlichkeit, dass es ${C[6]} ist?` : `Eine Person wird ausgelost. Wie groß ist die Wahrscheinlichkeit, dass sie ${C[5]}?`} (Runde auf Tausendstel.)`,
    s0: (C, nA, xA, nB, xB, tot, ask, v) => `Wir nehmen 1000 Personen an: ${nA} ${C[1]}, von denen ${xA} ${C[4]} ${C[3]}, und ${nB} ${C[2]}, von denen ${xB} ${C[4]} ${C[3]}. Insgesamt ${C[3]} also ${tot} Personen ${C[4]}. ${ask ? `Davon sind ${xA} ${C[1]}: P = ${xA}/${tot} ${(1000 * xA) % tot === 0 ? `= <b>${v}</b>` : `≈ <b>${nk(v, 3)}</b>`}.` : `P = ${tot}/1000 = <b>${v}</b>.`}`,
    q1: (C, N, nA, xT, xA, w) => `${C[0]} sind ${N} Personen, davon ${nA} ${C[1]}. ${xT} Personen ${C[3]} ${C[4]}, darunter ${xA} ${C[1]}. Eine Person wird ausgelost. Wie groß ist die Wahrscheinlichkeit, dass ${w ? `es ${C[6]} ist und sie ${C[5]}` : `sie ${C[5]}`}? (Gib sie als Bruch an.)`,
    s1: (C, w, xA, xT, N, f) => w ? `Gesucht ist die Wahrscheinlichkeit des <b>Schnitts</b>: das Feld der ${C[1]}, die ${C[4]} ${C[3]}, durch die Gesamtzahl, ${fin(`${xA}/${N}`, f)}.` : `Gesucht ist eine <b>einfache</b> Wahrscheinlichkeit: die Summe aller, die ${C[4]} ${C[3]}, durch die Gesamtzahl, ${fin(`${xT}/${N}`, f)}.`,
    q2: (C, N, nA, xT, xA) => `${C[0]} sind ${N} Personen, davon ${nA} ${C[1]}. ${xT} Personen ${C[3]} ${C[4]}, darunter ${xA} ${C[1]}. Sind die Merkmale „${C[8]}“ und „${C[9]}“ unabhängig?`,
    o2: ["Ja", "Nein"],
    s2: (C, xT, N, pX, xA, nA, pXA, eq) => `Wir vergleichen den Anteil unter allen Personen, ${xT}/${N} ${EQ((1000 * xT) % N === 0)} ${pX}, mit dem Anteil unter den ${C[1]}, ${xA}/${nA} ${EQ((1000 * xA) % nA === 0)} ${pXA}. ${eq ? `Sie sind gleich: Zu wissen, dass es ${C[6]} ist, ändert die Wahrscheinlichkeit nicht. Also <b>ja</b>, die Merkmale sind unabhängig.` : "Sie sind verschieden, also <b>nein</b>: Die Merkmale sind nicht unabhängig."}`,
  },
  cm_t: {
    q3: (n, w) => `Wie viele ${n === 3 ? "dreistellige" : "vierstellige"} Zahlen sind ${["ungerade", "gerade", "Vielfache von 5"][w]}?`,
    s3: (n, w, last_, ans) => `Wir beginnen mit den Kästchen, die eingeschränkt sind. Letzte Ziffer: ${last_} Möglichkeiten (${["1, 3, 5, 7, 9", "0, 2, 4, 6, 8", "0 oder 5"][w]}). Erste Ziffer: 9 Möglichkeiten (sie darf nicht 0 sein). ${n === 3 ? "Mittlere Ziffer: 10 Möglichkeiten" : "Die beiden mittleren Ziffern: je 10 Möglichkeiten"}. Insgesamt: 9 · ${n === 3 ? "10" : "10 · 10"} · ${last_} = <b>${ans}</b>.`,
    q4: d => `Ein Zugangscode besteht aus einem Buchstaben (26 stehen zur Wahl) und danach ${d} <b>verschiedenen</b> Ziffern. Wie viele Codes gibt es?`,
    s4: (d, prod, ans) => `Zählprinzip, Kästchen für Kästchen: Für den Buchstaben gibt es 26 Möglichkeiten, für die erste Ziffer 10 und für jede weitere eine weniger als für die vorige (sie dürfen sich nicht wiederholen). ${prod} = <b>${ans}</b>.`,
    q5: (a, b, both) => `Zur Schule führen ${a} Fußwege und ${b} Buslinien. Auf wie viele Arten kommt man ${both ? "hin und wieder zurück (auch auf dem Rückweg darf man alles benutzen)" : "zur Schule"}?`,
    s5: (a, b, both, s, p) => `Zu Fuß <b>oder</b> mit dem Bus: Das sind Alternativen, wir addieren: ${a} + ${b} = ${both ? s : `<b>${s}</b>`} Arten.${both ? ` Hin <b>und</b> zurück sind zwei Stufen nacheinander, wir multiplizieren: ${s} · ${s} = <b>${p}</b>.` : ""}`,
  },
  cp_w: ["TASSE", "KETTE", "BALL", "HUND", "TOMATE", "PAPPE", "LAMPE", "BANANE", "KAFFEE", "ZIMMER", "MAMA", "ROSE", "OTTO", "KANNE", "WASSER", "ANANAS"],
  cp_t: {
    list: a => DE.and(a),
    rep: (c, x) => `das ${c} ${DE.times(x)}`,
    s1: (w, n, reps, dens, f, den, ans) => reps ? `${w} hat ${n} Buchstaben, dabei kommt ${reps} vor. Wären alle verschieden, gäbe es ${n}! = ${f} Reihenfolgen. Vertauscht man aber gleiche Buchstaben, bleibt das Wort dasselbe: Wir teilen durch ${dens} = ${den} und erhalten ${f}/${den} = <b>${ans}</b>.` : `${w} hat ${n} Buchstaben, und alle sind verschieden: ${n}! = <b>${ans}</b>.`,
    q2: n => `Auf wie viele Arten können sich ${n} Personen an einen runden Tisch setzen? (Es zählt nur, wer neben wem sitzt, rechts und links werden unterschieden.)`,
    s2: (n, m, r) => `Im Kreis gibt es keinen ersten Platz: Wir halten eine Person fest und ordnen die übrigen von ihr aus an, (${n} − 1)! = ${m}! = <b>${r}</b>.`,
    q3: (n, t) => `${n} Freunde stellen sich für ein Foto in einer Reihe auf. Zwei von ihnen wollen <b>${t ? "nebeneinanderstehen" : "nicht nebeneinanderstehen"}</b>. Auf wie viele Arten können sie sich aufstellen?`,
    s3: (n, t, k, m, fm, tog, fn, rest) => t ? `Wir kleben die beiden zu einem Block zusammen: Der Block und die übrigen ${k} Personen sind ${m} Elemente, und die kann man auf ${m}! = ${fm} Arten anordnen. Im Block gibt es 2 Reihenfolgen. Insgesamt: ${fm} · 2 = <b>${tog}</b>.` : `Am besten zählen wir umgekehrt: Insgesamt gibt es ${n}! = ${fn} Reihen, und bei ${tog} davon stehen die beiden nebeneinander (Block: ${m}! · 2). Nicht nebeneinander: ${fn} − ${tog} = <b>${rest}</b>.`,
  },
  cc_t: {
    s0: (m, n, num, v, den, f, r) => `Es kommt nicht auf die Reihenfolge an: Kombinationen. Zuerst zählen wir mit Reihenfolge: ${num} = ${v}. Dabei kommt jede Gruppe ${n}! = ${den} = ${f} Mal vor. Also ${ueber(m, n)} = ${v} / ${f} = <b>${r}</b>.`,
    q1: (a, p, b, q) => `Ein Komitee besteht aus ${a} Jungen (von ${p}) und ${b} Mädchen (von ${q}). Wie viele verschiedene Komitees gibt es?`,
    s1: (p, a, ca, q, b, cb, r) => `Wir wählen die Jungen aus und zu jeder dieser Möglichkeiten die Mädchen, also multiplizieren wir: ${ueber(p, a)} · ${ueber(q, b)} = ${ca} · ${cb} = <b>${r}</b>.`,
    q2: (n, p, q) => `Aus ${p} Jungen und ${q} Mädchen wird eine Gruppe von ${n} Personen ausgewählt. In wie vielen Gruppen ist <b>mindestens ein Junge</b>?`,
    s2: (t, n, tot, q, none, r) => `„Mindestens einer“ zählt man am besten umgekehrt: alle Gruppen ohne die, in denen kein Junge ist. Alle: ${ueber(t, n)} = ${tot}. Ohne Jungen (nur Mädchen): ${ueber(q, n)} = ${none}. Mit mindestens einem Jungen: ${tot} − ${none} = <b>${r}</b>.`,
    q3: (m, n) => `Berechne <b>${ueber(m, n)}</b> ohne Taschenrechner.`,
    s3: (m, n, r, num, den, v) => `${n} von ${m} auszuwählen ist dasselbe, wie ${r === 1 ? "das eine auszuwählen, das" : `die ${r} auszuwählen, die`} übrig ${r === 1 ? "bleibt" : "bleiben"}: ${ueber(m, n)} = ${ueber(m, r)} = ${r === 1 ? "" : `(${num}) / (${den}) = `}<b>${v}</b>.`,
  },
  ct_q: s => `Womit zählt man in dieser Situation? <i>${s}</i>`,
  ct_o: ["Mit Variationen ohne Wiederholung", "Mit Variationen mit Wiederholung", "Mit Permutationen", "Mit Kombinationen"],
  ct: [
    ["Unter 20 Vereinsmitgliedern werden drei Ämter vergeben: Vorsitz, Schriftführung und Kasse.", 0],
    ["Man bildet dreistellige Zahlen mit lauter verschiedenen Ziffern von 1 bis 9.", 0],
    ["Gold, Silber und Bronze werden unter 12 Teilnehmenden verteilt.", 0],
    ["Man bildet Passwörter aus 4 Ziffern (die Ziffern dürfen sich wiederholen).", 1],
    ["Man beantwortet einen Test mit 10 Fragen und je 3 Antworten.", 1],
    ["Man schreibt Wörter aus 3 Buchstaben, mit oder ohne Sinn, mit den 26 Buchstaben des Alphabets (auch mehrfach).", 1],
    ["Man stellt 8 verschiedene Bücher in ein Regal.", 2],
    ["5 Personen stellen sich für ein Foto in einer Reihe auf.", 2],
    ["Man zählt die Anagramme des Wortes KETTE.", 2],
    ["Man wählt 3 verschiedene Eissorten aus 10 für einen Becher aus.", 3],
    ["Man kreuzt beim Lotto 6 von 49 Zahlen an.", 3],
    ["Aus 12 Personen wird ein Team aus 5 gebildet, ohne feste Positionen.", 3],
    ["In einer Klasse mit 25 Jugendlichen werden 2 Personen mit gleichen Aufgaben gewählt.", 3],
    ["9 Personen geben sich die Hand, jedes Paar einmal: Wie oft werden Hände geschüttelt?", 3],
  ],
  ct_s: [
    "Man wählt einige Elemente aus, <b>es kommt auf die Reihenfolge an</b> (die Ämter oder Plätze sind verschieden), und nichts wiederholt sich: <b>Variationen ohne Wiederholung</b>.",
    "<b>Es kommt auf die Reihenfolge an</b>, und <b>Wiederholungen sind erlaubt</b>: <b>Variationen mit Wiederholung</b> (eine Potenz).",
    "Man ordnet <b>alle</b> Elemente an: <b>Permutationen</b> (sind einige gleich, wie das T und das E in KETTE, dann sind es Permutationen mit Wiederholung).",
    "Man wählt einige Elemente aus, und <b>es kommt nicht auf die Reihenfolge an</b>: <b>Kombinationen</b>.",
  ],

  // ── Wurzeln und Logarithmen ──
  rd_t: {
    eq: "Beide sind gleich groß",
    same: (r, L) => `${r} hat schon den Wurzelexponenten ${L}`,
    y2: (a, b) => `${a} und ${b}`,
    q0: (a, b) => `Was ist größer, <b>${a}</b> oder <b>${b}</b>? (Ohne Taschenrechner.)`,
    s0: (n1, n2, L, sa, sb, big) => `Wir bringen beide auf einen gemeinsamen Wurzelexponenten, das kgV von ${n1} und ${n2}, also ${L}: ${sa}; ${sb}. Bei gleichem Wurzelexponenten ist die Wurzel mit dem größeren Radikanden größer: <b>${big}</b>.`,
    q1: e => `Schreibe als eine einzige Wurzel: <b>${e}</b>`,
    s1: (n1, n2, L, st, quo, one, ok) => `Die Wurzelexponenten sind verschieden: Wir bringen beide Wurzeln auf den gemeinsamen Wurzelexponenten ${L}, das kgV von ${n1} und ${n2}. ${/^\d/.test(st) ? "Es ist " + st : st}. Bei gleichem Wurzelexponenten ${quo ? "dividiert" : "multipliziert"} man die Radikanden: ${one} = <b>${ok}</b>. (Vorsicht: Die Wurzelexponenten addiert man nicht.)`,
    q2: e => `Berechne <b>${e}</b> (das Ergebnis ist eine ganze Zahl).`,
    s2: (m, n, mn, a, in1, in2) => `Wurzel aus einer Wurzel: Man multipliziert die Wurzelexponenten, ${m} · ${n} = ${mn}. ${a}. Es geht auch Schritt für Schritt: ${in1} und ${in2}.`,
    q3: e => `Ziehe die Wurzel so weit wie möglich: <b>${e}</b> (die Buchstaben stehen für positive Zahlen).`,
    st: (f, x, n, q, r) => q === 0 ? `${f}: ${x} ist kleiner als ${n}, bleibt unter der Wurzel` : `${f}: ${x} : ${n} ergibt den Quotienten ${q} und den Rest ${r}${r ? "" : " (unter der Wurzel bleibt davon nichts)"}`,
    s3: (fac, n, steps, out, inn, res) => `Wir zerlegen: ${fac}. Jeden Exponenten dividieren wir durch den Wurzelexponenten ${n}: Der <b>Quotient</b> ist der Exponent, mit dem der Faktor vor die Wurzel kommt, und der <b>Rest</b> der, mit dem er darunter bleibt. ${steps}. Vor der Wurzel: ${out}; unter der Wurzel: ${inn}. ${res}.`,
  },
  lg_t: {
    q0: e => `Berechne <b>${e}</b> (das Ergebnis kann ein Bruch sein).`,
    s0: (B, Bp, N, Np, b, p, q, r) => `Wir schreiben beide Zahlen als Potenzen von ${b}: ${B} = ${b}<sup>${p}</sup> und ${N} = ${Np}. Gesucht ist x mit ${B}<sup>x</sup> = ${N}: (${b}<sup>${p}</sup>)<sup>x</sup> = ${Np}, also ${b}<sup>${p}x</sup> = ${Np}. Sind zwei Potenzen mit derselben Basis gleich, dann auch die Exponenten: ${p}x = ${q}, also x = <b>${r}</b>.`,
    q1: e => `Bestimme x: <b>${e}</b>.`,
    s1: (b, e, v) => `Als Potenz geschrieben: x = ${b}<sup>${e}</sup> = ${last(v)}.`,
    s1b: (e, N, x) => `Als Potenz geschrieben: x<sup>${e}</sup> = ${N}. Welche Zahl hoch ${e} ergibt ${N}? <b>x = ${x}</b> (die Basis eines Logarithmus ist positiv).`,
    s1c: (b, num, den, r, v) => `Als Potenz geschrieben: x = ${b}<sup>${num}/${den}</sup>. Zuerst die Wurzel: ${den === 2 ? "√" : den === 3 ? "∛" : "⁴√"}${b} = ${r}. Dann die Potenz: x = ${r}<sup>${num}</sup> = <b>${v}</b>.`,
    btw: (a, b) => `Zwischen ${a} und ${b}`,
    q2: e => `Zwischen welchen beiden aufeinanderfolgenden ganzen Zahlen liegt <b>${e}</b>? (Ohne Taschenrechner.)`,
    s2: (b, e, lo, N, hi, L) => `Wir suchen die nächstgelegenen Potenzen von ${b}: ${b}<sup>${e}</sup> = ${lo} &lt; ${N} &lt; ${hi} = ${b}<sup>${e + 1}</sup>. Also ist ${e} &lt; ${L} &lt; ${e + 1}: <b>zwischen ${e} und ${e + 1}</b>.`,
  },
  lp_t: {
    q0: N => `Es ist lg 2 ≈ 0,301 und lg 3 ≈ 0,477. Berechne damit <b>lg ${N}</b> (auf Tausendstel).`,
    s0: (N, dec, sum, num, part, r, many) => { const d = dec.replace(/\/([^/]* · [^/]*)$/, "/($1)"), xs = [num, ...(many ? [part] : []), r].filter((x, i, a) => i === a.length - 1 || x !== a[i + 1]);
      return `Wir zerlegen: ${N} = ${d}. Nach den Logarithmengesetzen ist lg ${N} = ${sum} ≈ ${xs.map((x, i) => i === xs.length - 1 ? `<b>${x}</b>` : x).join(" = ")}.`; },
    q1: e => `Schreibe als einen einzigen Logarithmus: <b>${e}</b>`,
    s1: (a, b, c, ok) => `Die Koeffizienten werden zu Exponenten: ${DE.and([a, b, c].filter(x => { const [l, r] = x.split(" = "); return l !== r; }))}. Dann wird aus der Summe ein Produkt und aus der Differenz ein Quotient: <b>${ok}</b>.`,
    q2: e => `Zerlege mit den Logarithmengesetzen: <b>${e}</b>`,
    s2: (x, p, y, n, fr, z, ok) => { const w = n === 2 ? "√" : "∛"; return `Aus dem Produkt wird eine Summe und aus dem Quotienten eine Differenz: lg ${x}<sup>${p}</sup> + lg ${w}${y} − lg ${z}. Der Exponent kommt als Faktor nach vorn, lg ${x}<sup>${p}</sup> = ${p} lg ${x}, und die Wurzel ist eine Potenz mit dem Exponenten ${fr}: lg ${w}${y} = ${fr} lg ${y}. Ergebnis: <b>${ok}</b>.`; },
    q3: e => `Berechne <b>${e}</b> mit dem Taschenrechner und einem Basiswechsel. Runde auf Hundertstel.`,
    s3: (e, N, b, lN, lb, r) => `Basiswechsel: ${e} = lg ${N} / lg ${b} ≈ ${lN} / ${lb} ≈ <b>${nk(r, 2)}</b>.`,
    q4: (b, n, lb) => `Wie viele Ziffern hat <b>${b}<sup>${n}</sup></b>? (lg ${b} ≈ ${lb})`,
    s4: (b, n, lb, L, e, e1, c) => `lg ${b}<sup>${n}</sup> = ${n} · lg ${b} ≈ ${n} · ${lb} ${window.WA.H.eq(n * +String(lb).replace(",", "."), 3)} ${L}. Also ist 10<sup>${e}</sup> &lt; ${b}<sup>${n}</sup> &lt; 10<sup>${e1}</sup>. Weil 10<sup>${e}</sup> schon ${e1} Ziffern hat und 10<sup>${e1}</sup> die kleinste Zahl mit ${e1 + 1} Ziffern ist, hat die Zahl <b>${c} Ziffern</b> (der ganzzahlige Teil des Logarithmus plus 1).`,
  },
  rx_q: (e, r) => `Ziehe teilweise die Wurzel und schreibe in der Form a${r}b mit möglichst kleinem b: <b>${e}</b>`,
  rx_f: ["a (vor der Wurzel)", "b (unter der Wurzel)"],
  rx_paso: (pe, e, n, pq, q, pr, r) => q === 0 ? `${pe}: ${e} ist kleiner als ${n}, also bleibt es unter der Wurzel` : `${pe}: ${e} : ${n} ergibt den Quotienten ${q} und den Rest ${r}, also kommt ${pq} vor die Wurzel${r ? ` und ${pr} bleibt darunter` : ""}`,
  rx_s: (rad, N, fs, n, steps, outL, out, res) => `Wir zerlegen ${N} = ${fs}. Jeden Exponenten dividieren wir durch den Wurzelexponenten ${n}: Der <b>Quotient</b> ist der Exponent, mit dem der Faktor vor die Wurzel kommt, und der <b>Rest</b> der, mit dem er darunter bleibt. ${steps}. Vor der Wurzel steht ${outL}${String(out) === outL ? "" : " = " + out}, also ist ${rad} = <b>${res}</b>.`,
  rs_q: (t, r) => `Berechne und schreibe das Ergebnis in der Form k${r}: <b>${t}</b>`,
  rs_f: r => `k (in k${r})`,
  rs_s: (ext, sub, sum, res) => `Zuerst ziehen wir teilweise die Wurzel: ${semi(ext)}. Es ergibt sich ${sub}. Überall steht jetzt dieselbe Wurzel, also fassen wir die Koeffizienten zusammen: ${sum} = <b>${res}</b>.`,
  rz_q: e => `Mach den Nenner rational: <b>${e}</b>`,
  rz_s: [
    (num, b, un, g, ok) => `Wir erweitern mit √${b}, denn √${b} · √${b} = ${b}: ${num} / (√${b} · √${b}) = ${g ? `${un} = <b>${ok}</b> (mit ${g} gekürzt)` : `<b>${ok}</b>`}.`,
    (pe, pf, p, st, un, m, g, ok) => `Im Nenner steht ${pe.replace(/<sup>1<\/sup>/, "")} unter einer dritten Wurzel. Bis ${p}³ fehlt noch ${pf.replace(/<sup>1<\/sup>/, "")}, also erweitern wir mit ∛${m}: ${st} = ${g ? `${un} = <b>${ok}</b> (mit ${g} gekürzt)` : `<b>${ok}</b>`}.`,
    (conj, st0, st1, st2, negd, ok) => `Wir erweitern mit dem konjugierten Term ${conj} (nur das mittlere Vorzeichen ändert sich) und benutzen die dritte binomische Formel: ${st0} = ${st1}${st2}.${negd ? " Weil der Nenner negativ ist, ändern wir in Zähler und Nenner das Vorzeichen." : ""} Ergebnis: <b>${ok}</b>.`,
  ],
  rz_simp: (g, s) => ` = ${s} (mit ${g} gekürzt)`,

  // ── Ähnlichkeit, exakte Werte, Einheitskreis ──
  al_q: [
    (q, p) => q === p ? `In einem rechtwinkligen Dreieck teilt die Höhe die Hypotenuse in zwei Abschnitte von je ${q} cm. Wie viele Zentimeter lang ist die Höhe?` : `In einem rechtwinkligen Dreieck teilt die Höhe die Hypotenuse in zwei Abschnitte von ${q} cm und ${p} cm. Wie viele Zentimeter lang ist die Höhe?`,
    (c, m) => `Die Hypotenuse eines rechtwinkligen Dreiecks ist ${c} cm lang, und der Hypotenusenabschnitt an einer Kathete ist ${m} cm lang. Wie viele Zentimeter lang ist diese Kathete? (Runde auf Hundertstel, wenn es nicht aufgeht.)`,
    (b, c) => `Eine Kathete eines rechtwinkligen Dreiecks ist ${b} cm lang, die Hypotenuse ${c} cm. Wie viele Zentimeter lang ist der Hypotenusenabschnitt an dieser Kathete? (Runde auf Hundertstel, wenn es nicht aufgeht.)`,
    (r, vol) => vol ? `Zwei Skulpturen sind ähnlich, und das Volumen der großen ist ${r}-mal so groß wie das der kleinen. Wievielmal so hoch wie die kleine ist die große?` : `Zwei Karten desselben Landes sind ähnlich, und der Flächeninhalt der großen ist ${r}-mal so groß wie der der kleinen. Wievielmal so lang ist auf der großen Karte die Entfernung zwischen zwei Städten?`,
  ],
  al_s: [
    (q, p, pr, h) => `Höhensatz: h² = p · q = ${p} · ${q} = ${pr}, also h = √${pr} = <b>${h} cm</b>.`,
    (c, m, p, v) => `Kathetensatz: Kathete² = Hypotenuse · Hypotenusenabschnitt = ${c} · ${m} = ${p}, also ist die Kathete √${p} ${v[0] === "≈" ? `≈ <b>${nk(v.replace("≈ ", ""), 2)}` : `= <b>${v}`} cm</b> lang.`,
    (b, c, p, v) => `Kathetensatz: Kathete² = Hypotenuse · Hypotenusenabschnitt, also ${b}² = ${c} · q, das heißt ${p} = ${c} · q. Aufgelöst: q = ${p} : ${c} ${isInt(p / c * 100) ? `= <b>${v.replace("≈ ", "")}` : `≈ <b>${nk(v.replace("≈ ", ""), 2)}`} cm</b>.`,
    (r, vol, k) => vol ? `Volumen werden mit k³ multipliziert, Längen mit k: k³ = ${r}, also k = ∛${r} = <b>${k}</b>.` : `Flächeninhalte werden mit k² multipliziert, Längen mit k: k² = ${r}, also k = √${r} = <b>${k}</b>.`,
  ],
  nt_q: [
    (f, a) => `Welchen genauen Wert hat <b>${fnm(f)} ${a}°</b>?`,
    (f, v) => `Für welchen spitzen Winkel α ist <b>${fnm(f)} α = ${v}</b>?`,
  ],
  nt_s: [
    (f, a, E, fr, ok) => `${a === 45 ? "In einem halben Quadrat mit der Seitenlänge 1 sind beide Katheten 1 lang und die Hypotenuse √2" : "In einem halben gleichseitigen Dreieck mit der Seitenlänge 2 liegt dem Winkel 30° die Kathete 1 gegenüber und dem Winkel 60° die Höhe √3; die Hypotenuse ist 2 lang"}. ${fnm(f)} ${a}° = ${f === "sen" ? "Gegenkathete/Hypotenuse" : f === "cos" ? "Ankathete/Hypotenuse" : "Gegenkathete/Ankathete"} = ${fr === ok ? "" : fr + " = "}<b>${ok}</b>${fr.includes("/√") ? " (mit rationalem Nenner)" : ""}.`,
    (f, v, a) => `Aus dem halben Quadrat und dem halben gleichseitigen Dreieck kennen wir ${fnm(f)} 30° = ${{ sen: "1/2", cos: "√3/2", tg: "√3/3" }[f]}, ${fnm(f)} 45° = ${{ sen: "√2/2", cos: "√2/2", tg: "1" }[f]} und ${fnm(f)} 60° = ${{ sen: "√3/2", cos: "1/2", tg: "√3" }[f]}. Den Wert ${v} ergibt <b>${a}°</b>.`,
  ],
  qn: ["", "ersten", "zweiten", "dritten", "vierten"],
  qw: ["", "oben rechts", "oben links", "unten links", "unten rechts"],
  sgn_txt: (f, q) => {
    const up = q <= 2, right = q === 1 || q === 4, eq = q === 1 || q === 3;
    if (f === "sen") return `Der Sinus ist die y-Koordinate des Punktes, und der liegt ${up ? "oben" : "unten"}: Der Sinus ist <b>${up ? "positiv" : "negativ"}</b>`;
    if (f === "cos") return `Der Kosinus ist die x-Koordinate des Punktes, und der liegt ${right ? "rechts" : "links"}: Der Kosinus ist <b>${right ? "positiv" : "negativ"}</b>`;
    return `Der Tangens ist Sinus durch Kosinus, und die haben hier ${eq ? "dasselbe Vorzeichen" : "verschiedene Vorzeichen"}: Der Tangens ist <b>${eq ? "positiv" : "negativ"}</b>`;
  },
  ex_noex: "Nicht definiert",
  ex_q: (f, a) => `Welchen genauen Wert hat <b>${fnm(f)} ${a}°</b>?`,
  ex_s: [
    (f, a, x, y, ok, noex) => `Bei ${a}° liegt der Punkt des Einheitskreises auf einer Achse: Es ist (${x} | ${y}). ${f === "sen" ? `Der Sinus ist die y-Koordinate: sin ${a}° = <b>${ok}</b>.` : f === "cos" ? `Der Kosinus ist die x-Koordinate: cos ${a}° = <b>${ok}</b>.` : noex ? `Der Tangens ist Sinus durch Kosinus, und hier ist der Kosinus 0: Durch 0 kann man nicht dividieren, also ist tan ${a}° <b>nicht definiert</b>.` : `Der Tangens ist Sinus durch Kosinus: tan ${a}° = 0 / ${x[0] === "−" ? `(${x})` : x} = <b>0</b>.`}`,
    (f, a, q, how, ref, base, ok) => q === 1 ? `${a}° ist ein spitzer Winkel (erster Quadrant), und seinen Wert kennen wir: ${fnm(f)} ${a}° = <b>${ok}</b>.` : `${a}° liegt im ${S.qn[q]} Quadranten (${S.qw[q]}). Wegen ${how} ist der Bezugswinkel (der Winkel mit der x-Achse) ${ref}°. Ohne Vorzeichen ist der Wert derselbe wie ${fnm(f)} ${ref}° = ${base}; das Vorzeichen bestimmt der Quadrant. ${S.sgn_txt(f, q)}. Also ist ${fnm(f)} ${a}° = <b>${ok}</b>.`,
  ],
  sg_q: (f, a) => `Welches Vorzeichen hat <b>${fnm(f)} ${a < 0 ? `(−${-a}°)` : a + "°"}</b>?`,
  sg_o: ["Positiv", "Negativ"],
  sg_s: (f, a, q) => `${a < 0 ? `Negative Winkel misst man im Uhrzeigersinn: Zu −${-a}° gehört derselbe Punkt wie zu ${a + 360}°. Er` : `Der Punkt zu ${a}°`} liegt im ${S.qn[q]} Quadranten (${S.qw[q]}). ${S.sgn_txt(f, q)}.`,
  cu_q: (f, v, q, g) => `Es ist <b>${fnm(f)} α = ${v}</b>, und α liegt im ${S.qn[q]} Quadranten. Berechne <b>${fnm(g)} α</b> (als Bruch).`,
  cu_s: (fg, fw, sq, sqv, rest, abs, q, ws) => `Nach dem trigonometrischen Pythagoras ist ${fnm(fw)}² α = 1 − ${sq} = 1 − ${sqv} = ${rest}, also ${fnm(fw)} α = ±√(${rest}) = ±${abs}. Im ${S.qn[q]} Quadranten liegt der Punkt ${S.qw[q]}: Der ${fw === "sen" ? "Sinus" : "Kosinus"} ist dort ${ws[0] === "−" ? "negativ" : "positiv"}. Also ist ${fnm(fw)} α = <b>${ws}</b>.`,

  // ── Vektoren, Geraden, Kreise ──
  vc_t: {
    f: ["Erste Koordinate", "Zweite Koordinate"],
    q0: (A, B) => `Bestimme die Koordinaten des Vektors <b>AB</b> mit A${A} und B${B}.`,
    s0: (x, y, r) => `Endpunkt minus Anfangspunkt, negative Zahlen in Klammern: AB = (${x}; ${y}) = <b>${vec(r)}</b>.`,
    q1: (A, B) => `Berechne den Betrag des Vektors AB mit A${A} und B${B}. (Runde auf Hundertstel, wenn er nicht aufgeht.)`,
    s1: (x, y, v, sq, s, r) => `Zuerst die Koordinaten: AB = (${x}; ${y}) = ${vec(v)}. Der Betrag nach dem Satz des Pythagoras: |AB| = √(${sq}) = √${s} ${r.replace(/^(=|≈) (.*)$/, (_, e, z) => `${e} <b>${e === "≈" ? nk(z, 2) : z}</b>`)}.`,
    q2: (A, B) => `Bestimme den Mittelpunkt M der Strecke von A${A} nach B${B}.`,
    s2: (x, y, M) => `Von A nach M geht man den halben Vektor AB. Das ist dasselbe wie der Mittelwert der Koordinaten: ${x} und ${y}. Der Mittelpunkt ist <b>M${M}</b>.`,
    q3: (A, M) => `Spiegle den Punkt A${A} am Punkt M${M}. Welche Koordinaten hat der Spiegelpunkt B?`,
    s3: (a0, m0, b0, a1, m1, b1, B, AM) => `M ist der Mittelpunkt der Strecke von A nach B. Erste Koordinate: (${a0} + x)/2 = ${m0}, also x = 2 · ${P_(m0)} − ${P_(a0)} = ${b0}. Zweite: (${a1} + y)/2 = ${m1}, also y = 2 · ${P_(m1)} − ${P_(a1)} = ${b1}. Der Spiegelpunkt ist <b>B${B}</b>. (Oder so: Von M aus geht man noch einmal den Vektor AM = ${vec(AM)}.)`,
  },
  vo_t: {
    q0: (u, v, e) => `Gegeben sind die Vektoren u = ${vec(u)} und v = ${vec(v)}. Berechne <b>${e}</b>.`,
    s0: (au, AU, bv, BV, sum, r) => `${au === "u" ? `Zuerst ${bv} = ${vec(BV)}` : bv === "v" ? `Zuerst ${au} = ${vec(AU)}` : `Zuerst die Vielfachen: ${au} = ${vec(AU)} und ${bv} = ${vec(BV)}`}. Dann addieren wir Koordinate für Koordinate: ${vec(sum)} = <b>${vec(r)}</b>.`,
    q1: (u, v) => `Sind die Vektoren <b>${vec(u)}</b> und <b>${vec(v)}</b> parallel?`,
    o1: ["Ja", "Nein"],
    s1: (r0, r1, par, k, v, u) => `Sie sind parallel, wenn einer ein Vielfaches des anderen ist. Wir vergleichen die Quotienten der Koordinaten: ${r0} und ${r1}. ${par ? `Beide ergeben ${k}, also <b>ja</b>: ${vec(v)} = ${k} · ${vec(u)}.` : "Sie sind verschieden, also <b>nein</b>: Die Vektoren sind nicht parallel."}`,
  },
  gd_t: {
    q0: e => `Welcher dieser Vektoren ist ein Richtungsvektor der Geraden <b>${e}</b>?`,
    s0: (A, B, ok, AB) => `In der allgemeinen Form Ax + By + C = 0 ist (−B; A) ein Richtungsvektor. Hier ist A = ${A} und B = ${B}, also <b>${vec(ok)}</b>. Vorsicht: ${vec(AB)} sind die Koeffizienten (A; B), und dieser Vektor steht <b>senkrecht</b> auf der Geraden.`,
    q1: (P, v) => `Schreibe die Gleichung der Geraden durch P${P} mit dem Richtungsvektor ${vec(v)} in der allgemeinen Form.`,
    s1: (c, x, ok) => `Symmetrische Form: ${c.replace(/\(([xy])\)/g, "$1")}. Wir multiplizieren über Kreuz: ${x.replace(/(−?\d+|\(−\d+\))\(([xy])\)/g, (m, n, l) => n === "1" ? l : /^\(/.test(n) ? `${n} · ${l}` : n + l)}. Klammern aufgelöst und alles auf eine Seite gebracht: <b>${ok}</b>.`,
    q2: (P, v, t) => `Eine Gerade geht durch den Punkt P${P} und hat den Richtungsvektor ${vec(v)}. Welcher Punkt der Geraden gehört zum Parameter t = ${t}?`,
    s2: (x0, t, v1, y0, v2, Q) => `Koordinatenweise geschrieben: x = ${x0} + ${t} · ${v1} und y = ${y0} + ${t} · ${v2}. Der Punkt ist <b>${Q}</b>.`,
  },
  gc_t: {
    q: (a, b) => `In welchem Punkt schneiden sich die Geraden <b>${a}</b> und <b>${b}</b>?`,
    s: (add, ex, x, ey, y, P) => `Additionsverfahren: Wir ${add ? "addieren" : "subtrahieren"} die beiden Gleichungen, damit y wegfällt: ${ex === `x = ${x}` ? ex : `${ex}, also x = ${x}`}. Wir setzen x = ${x} in die erste ein: ${ey === `y = ${y}` ? ey : `${ey}, also y = ${y}`}. Schnittpunkt: <b>${P}</b>.`,
  },
  dr_t: {
    q0: (P, r) => `Welchen Abstand hat der Punkt P${P} von der Geraden <b>${r}</b>? (Runde auf Hundertstel, wenn er nicht aufgeht.)`,
    s0: (sub, num, ab, sq, s, root, r) => `Wir setzen den Punkt in die Gleichung ein: ${sub} = ${num}. Der Betrag davon ist ${ab}. Nenner: √(${sq}) = √${s}${root[0] === "√" ? "" : ` = ${root}`}. d = ${ab}/${root} ${root[0] !== "√" && isInt(ab / nu(root) * 100) ? "=" : "≈"} ${r.replace(/^[=≈] /, "")}.`,
    q1: e => `Welchen Mittelpunkt M(a | b) und welchen Radius r hat der Kreis <b>${e}</b>?`,
    f: ["a", "b", "r"],
    s1: (xs, ys, xa, yb, r2, r, C) => `Wir vergleichen mit (x − a)² + (y − b)² = r²${xa || yb ? ` und schreiben dazu Differenzen: ${[xa && `${xs} = ${xa}`, yb && `${ys} = ${yb}`].filter(Boolean).join(" und ")}` : ""}. Der Mittelpunkt ist <b>M${C}</b> und der Radius r = √${r2} = <b>${r}</b>.`,
    q2: (P, C, r) => `Liegt der Punkt ${P} innerhalb des Kreises mit dem Mittelpunkt ${C} und dem Radius ${r}, auf dem Kreis oder außerhalb?`,
    o2: ["Innerhalb", "Auf dem Kreis", "Außerhalb"],
    s2: (sq, s, d, r, w) => `Abstand vom Mittelpunkt: √(${sq}) = √${s} ${d}. Wir vergleichen mit dem Radius ${r}: ${["Der Abstand ist kleiner, also liegt der Punkt <b>innerhalb</b>", "Beide sind gleich groß, also liegt der Punkt <b>auf dem Kreis</b>", "Der Abstand ist größer, also liegt der Punkt <b>außerhalb</b>"][w]}.`,
  },
  gr_hint: "Schreibe die Gleichung als y = mx + b, zum Beispiel y = 2x − 3 oder y = −x/2 + 1.",
  gr_end: (mid, e) => { const [md, fn] = mid.split("|"); return `${md ? `Wir lösen die Klammer auf: ${md}. Nach y aufgelöst` : fn}: <b>${e}</b>.`; },
  gr_fin: ["|Nach y aufgelöst", "|Klammer aufgelöst", "|Das ist schon die Normalform"],
  gr_q: [
    (P, m) => `Gib die Gleichung der Geraden durch P${P} mit der Steigung ${m} in der Normalform y = mx + b an.`,
    (A, B) => `Gib die Gleichung der Geraden durch A${A} und B${B} in der Normalform y = mx + b an.`,
  ],
  gr_s: [
    (pp, mid, e) => `Punkt-Steigungs-Form: ${pp}. ${S.gr_end(mid, e)}`,
    (fr, pp, mid, e) => `Steigung: m = ${fr}. Punkt-Steigungs-Form mit A: ${pp}. ${S.gr_end(mid, e)}`,
  ],
  gp_q: (perp, r, P) => `Gib die Gleichung der Geraden durch P${P}, die ${perp ? "senkrecht" : "parallel"} zu <b>${r}</b> ist, in der Normalform y = mx + b an.`,
  gp_s: (perp, A, B, m, mm, pp, mid, e) => `Die gegebene Gerade hat die Steigung m = −A/B mit A = ${A} und B = ${B}: m = ${m}. ${perp ? `Senkrechte Geraden haben den negativen Kehrwert als Steigung, −1/m = ${mm}.` : "Parallele Geraden haben dieselbe Steigung."} Punkt-Steigungs-Form mit P: ${pp}. ${S.gr_end(mid, e)}`,
  gm_q: (A, B) => `Gib die Gleichung der Mittelsenkrechten der Strecke von A${A} nach B${B} in der Normalform y = mx + b an.`,
  gm_s: (mx, my, M, m, mp, pp, mid, e) => `Die Mittelsenkrechte geht durch den Mittelpunkt der Strecke und steht senkrecht auf ihr. Mittelpunkt: M(${mx} | ${my}) = M${M}. Steigung von AB: ${m}; die Mittelsenkrechte hat den negativen Kehrwert, ${mp}. Punkt-Steigungs-Form mit M: ${pp}. ${S.gr_end(mid, e)}`,
  gd_q: (A, B) => `Berechne den Abstand der Punkte A${A} und B${B}. (Runde auf Hundertstel, wenn er nicht aufgeht.)`,
  gd_s: (a2, b2, p, q, s, r) => `d = √((x₂ − x₁)² + (y₂ − y₁)²) = √(${a2} + ${b2}) = √(${p} + ${q}) = √${s} ${r}.`,

  // ── Verschiebungen, Funktionstypen, Wertemenge ──
  ft_q: (b, g) => `Den Graphen von <b>y = ${g}</b> erhält man, wenn man den von y = ${b} verschiebt. Um wie viele Einheiten? (Positiv: nach rechts oder oben; negativ: nach links oder unten.)`,
  ft_f: ["Waagerecht", "Senkrecht"],
  ft_s: (xx, h, v) => `y = f(x − h) + k ist der Graph von f, waagerecht um h und senkrecht um k Einheiten verschoben. ${h ? `Innen steht „${xx}“: Es geht um ${Math.abs(h)} nach ${h > 0 ? "rechts" : "links"} (Vorsicht mit dem Vorzeichen innen!)` : "Innen steht nur x: Waagerecht verschiebt sich nichts"}. ${v ? `Außen wird ${Math.abs(v)} ${v > 0 ? "addiert" : "subtrahiert"}: Es geht um ${Math.abs(v)} nach ${v > 0 ? "oben" : "unten"}` : "Außen wird nichts addiert: Senkrecht verschiebt sich nichts"}. Waagerecht: <b>${neg(h)}</b>; senkrecht: <b>${neg(v)}</b>.`,
  fy_q: f => `Zu welchem Typ gehört die Funktion <b>f(x) = ${f}</b>?`,
  fy_o: ["Lineare Funktion", "Quadratische Funktion", "Ganzrationale Funktion vom Grad 3", "Antiproportionale Funktion", "Exponentialfunktion", "Logarithmusfunktion"],
  fy_s: [
    "x kommt nur in der ersten Potenz vor: eine <b>lineare Funktion</b>. Ihr Graph ist eine Gerade.",
    "Der größte Exponent von x ist 2: eine <b>quadratische Funktion</b>. Ihr Graph ist eine Parabel.",
    "Der größte Exponent von x ist 3: eine <b>ganzrationale Funktion vom Grad 3</b> (kubische Funktion).",
    "Sie hat die Form k/x: eine <b>antiproportionale Funktion</b>. Ihr Graph ist eine Hyperbel.",
    "x steht im Exponenten: eine <b>Exponentialfunktion</b>.",
    "Es ist ein Logarithmus von x: eine <b>Logarithmusfunktion</b>.",
  ],
  fc_q: f => `Welche Wertemenge hat die Funktion <b>f(x) = ${f}</b>?`,
  fc_s: (k, c, V) => [
    `Ein Quadrat ist nie negativ und im Scheitelpunkt gleich 0, also ist f(x) ≥ ${c}. Wertemenge: <b>[${V}; +∞[</b>.`,
    `Mit dem Minuszeichen davor ist −(…)² nie positiv, also ist f(x) ≤ ${c}: Der Scheitelpunkt ist der höchste Punkt. Wertemenge: <b>]−∞; ${V}]</b>.`,
    `Die Wurzel nimmt alle Werte größer oder gleich 0 an, also ist f(x) ≥ ${c}. Wertemenge: <b>[${V}; +∞[</b>.`,
    `Ein Bruch mit dem Zähler 1 ist nie 0 (jeden anderen Wert nimmt er an). ${V === "0" ? "Also nimmt f(x) nie den Wert 0 an" : `Also nimmt f(x) = ${c.replace(/^0/, "1/(…)").replace(/ = .*$/, "")} jeden Wert außer ${V} an`}. Wertemenge: <b>ℝ \\ {${V}}</b>.`,
  ][k],

  // ── Zweidimensionale Daten ──
  ec_rd: x => Math.sign(x) * Math.round(Math.abs(x) * 100 + 1e-9) / 100,   // −2,125 → −2,13 (gen: m10.es.cov)
  ec_q: (xs, ys) => `Berechne die Kovarianz der Daten x: ${semi(xs)} und y: ${semi(ys)} (jedes x gehört zu dem y an derselben Stelle). Runde auf Hundertstel.`,
  ec_s: (sx, N, mx, sy, my, prods, sp, mxy, dot, P, c, cr, exact, pos) => `Mittelwerte: x̄ = ${sx}/${N} = ${mx} und ȳ = ${sy}/${N} = ${my}. Summe der Produkte: ${prods} = ${sp}. s<sub>xy</sub> = ${sp}/${N} − x̄ · ȳ = ${mxy} − ${dot} = ${mxy} − ${P} = ${exact ? `<b>${c}</b>` : `${c} ≈ <b>${cr}</b>`}. ${pos ? "Sie ist positiv: Wird x größer, dann wird y tendenziell auch größer." : "Sie ist negativ: Wird x größer, dann wird y tendenziell kleiner."}`,
  rr_t: {
    fuerte: "stark", moderada: "schwach", debil: "schwach",   // die Texte richten sich nach r (Tabelle der Lektion): kor()
    q0: (sxy, sx, sy) => `Bei zweidimensionalen Daten ist s<sub>xy</sub> = ${sxy}, s<sub>x</sub> = ${sx} und s<sub>y</sub> = ${sy}. Berechne den Korrelationskoeffizienten r (auf Hundertstel).`,
    s0: (sxy, sx, sy, p, r, kd, pos) => `r = s<sub>xy</sub> / (s<sub>x</sub> · s<sub>y</sub>) = ${sxy} / (${sx} · ${sy}) = ${sxy} / ${p} ${r.slice(0, 2)}<b>${r.slice(2)}</b>. ${kor(nu(r.slice(2)))}`,
    q1: (sxy, vx, vy) => `Bei zweidimensionalen Daten ist s<sub>xy</sub> = ${sxy}, s<sub>x</sub>² = ${vx} und s<sub>y</sub>² = ${vy}. Berechne den Korrelationskoeffizienten r (auf Hundertstel).`,
    s1: (vx, sx, vy, sy, sxy, p, r, kd, pos) => `Vorsicht: In der Formel stehen die Standardabweichungen, also die Wurzeln aus den Varianzen: s<sub>x</sub> = √${vx} = ${sx} und s<sub>y</sub> = √${vy} = ${sy}. r = ${sxy} / (${sx} · ${sy}) = ${sxy} / ${p} = <b>${r}</b>. ${kor(nu(r))}`,
    q2: (lo, hi, r, x0) => `Bei den Daten liegt x zwischen ${lo} und ${hi}, und es ist r = ${r}. Mit der Regressionsgeraden soll y für x = ${x0} geschätzt werden. Ist diese Schätzung zuverlässig?`,
    o2: ["Ja: Der Zusammenhang ist stark, und x liegt im Bereich der Daten.", "Nein: Der Zusammenhang ist zwar stark, aber x liegt weit außerhalb des Bereichs der Daten.", "Nein: Es gibt keinen starken linearen Zusammenhang."],
    s2: [
      (r, x, lo, hi) => `r = ${r} liegt nahe bei ${r[0] === "−" ? "−1" : "1"} (starker Zusammenhang), und x = ${x} liegt zwischen ${lo} und ${hi}, also im Bereich der Daten: Die Schätzung ist <b>zuverlässig</b>.`,
      (r, x, lo, hi) => `Der Zusammenhang ist zwar stark (r = ${r}), aber x = ${x} liegt weit außerhalb des Bereichs der Daten (zwischen ${lo} und ${hi}). Das heißt <b>extrapolieren</b>, und niemand weiß, ob die Tendenz dort weitergeht: Die Schätzung ist nicht zuverlässig.`,
      (r, x, lo, hi) => `r = ${r} ist weit von ${r[0] === "−" ? "−1" : "1"} entfernt: Der lineare Zusammenhang ist <b>nicht stark</b>, die Punkte streuen weit um die Gerade. Die Schätzung ist nicht zuverlässig, ${x >= lo && x <= hi ? "obwohl x im Bereich der Daten liegt" : `und außerdem liegt x = ${x} weit außerhalb des Bereichs der Daten`}.`,
    ],
  },
  er_f: ["m", "b"],
  er_q: (xb, yb, sx2, sxy) => `Bei zweidimensionalen Daten ist x̄ = ${xb}, ȳ = ${yb}, s<sub>x</sub>² = ${sx2} und s<sub>xy</sub> = ${sxy}. Berechne die Steigung m und den y-Achsenabschnitt b der Regressionsgeraden von y in Abhängigkeit von x.`,
  er_s: (sxy, sx2, m, yb, M, xb, st, n) => `Steigung: m = s<sub>xy</sub>/s<sub>x</sub>² = ${sxy}/${sx2} = <b>${m}</b>. Die Gerade geht durch den Punkt der Mittelwerte: y − ȳ = m(x − x̄), also y − ${yb} = ${m === "1" ? "" : m}(x − ${xb}). Nach y aufgelöst ist der y-Achsenabschnitt b = ȳ − m · x̄ = ${yb} − ${M} · ${xb} = ${st} = <b>${n}</b>.`,
  ee_q: (xb, yb, sx2, sxy, x0) => `Bei zweidimensionalen Daten ist x̄ = ${xb}, ȳ = ${yb}, s<sub>x</sub>² = ${sx2} und s<sub>xy</sub> = ${sxy}. Schätze mit der Regressionsgeraden von y in Abhängigkeit von x den Wert von y für x = ${x0}.`,
  ee_s: (sxy, sx2, m, yb, M, xb, x0, d, st, y0) => `m = s<sub>xy</sub>/s<sub>x</sub>² = ${sxy}/${sx2} = ${m}. Die Gerade geht durch (x̄ | ȳ): y − ${yb} = ${m}(x − ${xb}). Für x = ${x0}: y = ${yb} + ${M} · (${x0} − ${xb}) = ${yb} + ${M} · ${d} = ${st} = <b>${y0}</b>.`,

  // ── Totale Wahrscheinlichkeit ──
  pt_m: (n, s) => n === "A" ? `stellt Maschine A ${s} %` : `Maschine ${n} ${s} %`,
  pt_d: (n, d) => n === "A" ? `${d} % der Teile von A` : `${d} % der Teile von ${n}`,
  pt_y: " und ",
  pt_q: [
    (c, d) => `In einer Fabrik ${c} der Teile her. Defekt sind ${d}. Ein Teil wird zufällig ausgewählt. Wie groß ist die Wahrscheinlichkeit, dass es defekt ist? (Runde auf Tausendstel.)`,
    (c, d, n) => `In einer Fabrik ${c} der Teile her. Defekt sind ${d}. Ein Teil wird zufällig ausgewählt, und es ist defekt. Wie groß ist die Wahrscheinlichkeit, dass es von Maschine ${n} stammt? (Runde auf Tausendstel.)`,
  ],
  pt_s: [
    (st, sum, t, v, exact) => `Wir zeichnen den Baum (zuerst die Maschine, dann defekt, D) und multiplizieren entlang der Äste jedes Pfads, der zu D führt: ${st}. Die Pfade addieren wir: ${sum}${exact ? `. Die Wahrscheinlichkeit ist <b>${kurz(v)}</b>` : ` ≈ <b>${v}</b>`}.`,
    (st, sum, n, pn, t, v) => `Pfade, die zu einem defekten Teil (D) führen: ${st}. ${sum}. Jetzt rückwärts: Wir teilen den Pfad über ${n} durch die Summe aller Pfade, die zu D führen, P<sub>D</sub>(${n}) = ${pn} / ${t} ${EQ(isInt(nu(pn) / nu(t) * 1000))} <b>${v}</b>.`,
  ],
});

DE.wrap(S);
})();
