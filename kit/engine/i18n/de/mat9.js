/* WikiAula — Texte von gen/mat9.js (Mathematik, Klasse 9), auf Deutsch.
   m9.mov.traslacion, m9.mov.giro und m9.mov.simetria zitiert auch Klasse 8 (u8-semejanza/movimientos).
   Punkte (x | y), Vektoren (4; −2), Mengen {2; 4}, Intervalle [a; b] und ]a; b[; Listen mit Semikolon. Quotient q, y = mx + b,
   Scheitelpunkt S(x_S | y_S), c² = a² + b², Mantellinie s, E + F = K + 2. Erdkugel: O (Ost), W (West).
   Schlüssel für Haken im gemeinsamen Code, die nur hier stehen (gen/mat9.js): f2_same, fe_rel und das dritte Element in pt_ctx. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m9 = G.m9 || {};
const DE = window.WA.I18N.de.gram;
const neg = n => n < 0 ? "−" + Math.abs(n) : String(n);
const P_ = s => String(s).startsWith("−") ? `(${s})` : String(s);   // negative Zahlen in Klammern
const pt = s => String(s).replace(/, /g, " | ");                    // (−3, 5) → (−3 | 5)
const vek = v => String(v).replace(/, /g, "; ");                    // (4, −2) → (4; −2)
Object.assign(S, {
  // m9.mov.traslacion
  tr_q: (P, v) => `Der Punkt P${pt(P)} wird um den Vektor ${vek(v)} verschoben. Welche Koordinaten hat der Bildpunkt P′?`,
  tr_s: (P, v, r, x, y, u, w) => `Wir addieren die Koordinaten des Punktes und des Vektors: P′(${x} + ${P_(u)} | ${y} + ${P_(w)}), also <b>P′${pt(r)}</b>.`,
  tr2_q: (P, Q) => `Eine Verschiebung bildet den Punkt P${pt(P)} auf den Punkt P′${pt(Q)} ab. Welche Koordinaten hat der Vektor der Verschiebung (v₁ für x, v₂ für y)?`,
  tr2_s: (v, x, y, x2, y2) => `Wir subtrahieren die Koordinaten von P von denen von P′: v₁ = ${x2} − ${P_(x)} und v₂ = ${y2} − ${P_(y)}. Der Vektor ist <b>${vek(v)}</b>.`,
  // m9.mov.giro
  gi_q: (P, g) => `Der Punkt P${pt(P)} wird um ${Math.abs(g)}° ${g > 0 ? "gegen den" : "im"} Uhrzeigersinn um den Ursprung gedreht. Welche Koordinaten hat der Bildpunkt P′?`,
  gi_s: (g, r, x, y) => {
    const m = v => v.startsWith("−") ? `−(${v})` : `−${v}`;   // Gegenzahl mit eingesetztem Wert: −(−4)
    const sub = g === 90 ? `(${m(y)} | ${x})` : g === 180 ? `(${m(x)} | ${m(y)})` : `(${y} | ${m(x)})`;
    const rule = g === 90 ? "(−y | x)" : g === 180 ? "(−x | −y)" : "(y | −x)";
    const fin = pt(r);
    return `Bei einer Drehung um ${Math.abs(g)}° ${g > 0 ? "gegen den" : "im"} Uhrzeigersinn${g === 270 ? " (das ist dasselbe wie 90° im Uhrzeigersinn)" : ""} wird aus (x | y) der Punkt ${rule}: ${sub === fin ? "" : `P′${sub}, also `}<b>P′${fin}</b>.`;
  },
  // m9.mov.simetria
  si_q: (P, t) => `Der Punkt P${pt(P)} wird ${t} gespiegelt. Welche Koordinaten hat der Bildpunkt P′?`,
  si_t: ["an der x-Achse", "an der y-Achse", "am Ursprung"],
  si_s: [
    r => `Beim Spiegeln an der x-Achse wechselt y das Vorzeichen: <b>P′${pt(r)}</b>.`,
    r => `Beim Spiegeln an der y-Achse wechselt x das Vorzeichen: <b>P′${pt(r)}</b>.`,
    r => `Beim Spiegeln am Ursprung wechseln beide Koordinaten das Vorzeichen: <b>P′${pt(r)}</b>.`,
  ],
});

// ── Helfer ──
const { noun, qty, and: und } = DE;
const semi = s => String(s).replace(/, /g, "; ");                    // Zahlenlisten mit Semikolon
const nu = s => +String(s).replace(/−/g, "-").replace(/[^\d.,-]/g, "").replace(",", ".");   // «−1,25» → −1.25
const uniq = xs => xs.filter((x, i) => xs.findIndex(y => y.replace(/<[^>]+>/g, "") === x.replace(/<[^>]+>/g, "")) === i);
const chain = xs => { const u = uniq(xs.slice().reverse()).reverse(); return u.join(" = "); };   // Gleichungskette ohne doppelte Glieder (das letzte bleibt)
const isInt = x => Math.abs(x - Math.round(x)) < 1e-7;
const also = xs => xs.length < 2 ? xs.join("") : `${xs[0]}, also ${xs.slice(1, -1).join(", ")}${xs.length > 2 ? " und " : ""}${xs[xs.length - 1]}`;   // «A, also B, C und D»
const EQ = ok => ok ? "=" : "≈";
const cx = c => String(c) === "1" ? "" : String(c) === "−1" || c === -1 ? "−" : typeof c === "number" ? neg(c) : c;   // Koeffizient vor einer Variablen
const plus = v => { const s = typeof v === "number" ? neg(v) : String(v); return s.startsWith("−") ? ` − ${s.slice(1)}` : ` + ${s}`; };   // + 3, − 3
const plusV = (b, v) => { const s = String(b); return s.startsWith("−") ? ` − ${cx(s.slice(1))}${v}` : ` + ${cx(s)}${v}`; };   // + 3y, − y
const lin = (p, q) => window.WA.MATH.lin(p, q, "n");                 // 3n + 1, −2n, n − 4
const fin = (raw, v) => String(v).replace(/<[^>]+>/g, "") === raw ? `<b>${raw}</b>` : `${raw} = <b>${v}</b>`;
const PL = ["Zehntel", "Hundertstel"];
const TBL = 'style="border:1px solid #a2a9b1;padding:4px 10px;text-align:center"';
const fk = (x, k) => { const [i, d = ""] = String(x).split(","); return `${i},${d.padEnd(k, "0")}`; };   // auf k Stellen gerundete Messung: 1,50

Object.assign(S, {
  and: " und ",
  next: "Nächstes Glied",
  O: "W",   // West; das «E» (Ost) aus dem Code wird in ge_q zu «O»
  set_hint: "Trenne die Lösungen mit einem Semikolon, zum Beispiel 2; −3.",
  pol_hint: "Schreibe die Polynome mit x und ^, zum Beispiel 2x^2 − 3x + 1.",
  lb_r: "q",
  iv: (a, b, o) => o ? `]${a}; ${b}[` : `[${a}; ${b}]`,
  cls: (a, b, last) => `[${a}; ${b}${last ? "]" : "["}`,

  // ── Näherungswerte und Fehler ──
  er_q: (x, k) => `Runde <b>${x}</b> auf ${PL[k - 1]} und berechne den absoluten Fehler.`,
  er_f: ["Näherungswert", "Absoluter Fehler"],
  er_s: (x, a, e, k) => `Gerundet: ${x} ≈ <b>${fk(a, k)}</b>. Absoluter Fehler = |genauer Wert − Näherungswert| = |${x} − ${fk(a, k)}| = <b>${e}</b>.`,
  err_q: (r, m) => `Ein Werkstück ist in Wirklichkeit ${r} mm lang, eine Messung ergibt ${m} mm. Wie groß ist der relative Fehler in Prozent? (Runde auf Hundertstel.)`,
  err_s: (r, m, e, p, q, ex) => `Absoluter Fehler: |${r} − ${m}| = ${e} mm. Relativer Fehler: ${e}/${r} ${EQ(ex)} ${q}, in Prozent: ${q} · 100 % = <b>${p} %</b>.`,
  ct_q: (x, k, u) => `Eine Messung wurde auf ${PL[k - 1]} gerundet: <b>${fk(x, k)} ${u}</b>. Wie groß ist die Schranke für den absoluten Fehler (in ${u})? Und die Schranke für den relativen Fehler in Prozent? (Runde die zweite auf Zehntel.)`,
  ct_u: ["m", "kg", "L", "s", "cm"],
  ct_f: ["Schranke absoluter Fehler", "Schranke relativer Fehler (%)"],
  ct_s: (k, c, x, q, p, u) => `Beim Runden auf ${PL[k - 1]} ist der Fehler höchstens ein halbes ${PL[k - 1]}: <b>${c} ${u}</b>. Schranke für den relativen Fehler: ${c}/${fk(x, k)} ${EQ(isInt(nu(c) / nu(x) * 1e4))} ${q}, in Prozent: ${q} · 100 % ${EQ(isInt(nu(c) / nu(x) * 1e3))} <b>${p} %</b>.`,
  tr0_q: (x, k) => `Gib für <b>${x}</b> zwei Näherungswerte an: Schneide einmal nach den ${PL[k - 1]}n ab und runde einmal auf ${PL[k - 1]}.`,
  tr0_f: ["Abgeschnitten", "Gerundet"],
  tr0_s: (x, k, t, dig, up, r) => `Abschneiden: Wir lassen die übrigen Ziffern weg und erhalten <b>${t}</b> (ein Näherungswert von unten, denn er ist kleiner als ${x}). Runden: Die erste weggelassene Ziffer ist eine ${dig}, ${dig >= 5 ? `also 5 oder größer. Wir runden auf und erhalten <b>${r}</b>, einen Näherungswert von oben` : `also kleiner als 5. Wir runden ab und erhalten <b>${r}</b>, wie beim Abschneiden einen Näherungswert von unten`}.`,
  cs_q: s => `Wie viele signifikante Ziffern hat <b>${s}</b>?`,
  cs_s: (s, z, list, n, mid) => `${z ? `${z === 1 ? "Die Null am Anfang zählt nicht, sie zeigt" : `Die ${z} Nullen am Anfang zählen nicht, sie zeigen`} nur, wo das Komma steht. ` : ""}Es zählen alle ${z ? "übrigen " : ""}Ziffern${mid ? ", auch die Nullen dazwischen oder am Ende der Nachkommastellen" : ""}: ${semi(list)}. Das sind <b>${n}</b> signifikante Ziffern.`,

  // ── Dezimalzahlen und Brüche ──
  dt_q: f => `Entscheide, ohne zu dividieren: Welche Art von Dezimalzahl ergibt der Bruch <b>${f}</b>?`,
  dt_o: ["Endlich", "Rein periodisch", "Gemischt periodisch"],
  dt_s: (f, fi, k, fac, c) => `${fi ? `Zuerst kürzen wir mit ${k}: ${f} = ${fi}. ` : `Der Bruch ${f} ist schon vollständig gekürzt. `}Der Nenner ist ${fac}. ${["Er hat nur die Primfaktoren 2 oder 5, also ist die Dezimalzahl <b>endlich</b>.", "Er enthält weder 2 noch 5 als Primfaktor, also ist die Dezimalzahl <b>rein periodisch</b>.", "Er enthält 2 oder 5 und dazu noch andere Primfaktoren, also ist die Dezimalzahl <b>gemischt periodisch</b>."][c]}${fi ? " Am ungekürzten Nenner kann man das nicht sicher ablesen." : ""}`,
  dg_q: x => `Wandle <b>${x}</b> in einen vollständig gekürzten Bruch um.`,
  dg_s: (x, m1, bigS, m0, smallS, den, num, big, small, k, a, f0, r) => {
    const resta = m0 === 1
      ? `Die Periode hat ${k === 1 ? "eine Ziffer" : "zwei Ziffern"}. Wir multiplizieren mit ${m1}: ${m1}x = ${bigS} Davon subtrahieren wir x: ${m1}x − x = ${num}, also ${den}x = ${num}.`
      : `Wir multiplizieren mit ${m1} (das Komma steht dann hinter der ersten Periode) und mit ${m0} (das Komma steht direkt vor der Periode): ${m1}x = ${bigS} und ${m0}x = ${smallS} Beide haben dieselbe Ziffernfolge nach dem Komma. Wir subtrahieren: ${m1}x − ${m0}x = ${big} − ${small} = ${num}, also ${den}x = ${num}.`;
    const regla = `${k === 1 ? "einer Neun" : "zwei Neunen"}${a ? (a === 1 ? " und einer Null" : " und zwei Nullen") : ""}`;
    return `Methode mit dem Subtrahieren: Wir setzen x = ${x} ${resta} Schnellregel: Der Zähler ist ${big} − ${small} = ${num}, der Nenner besteht aus ${regla}: ${den}. Beide Wege ergeben x = ${f0 === r ? `<b>${r}</b>. Dieser Bruch ist schon vollständig gekürzt` : `${f0} = <b>${r}</b>`}.`;
  },
  ir_q: x => `Ist die Zahl <b>${x}</b> rational oder irrational?`,
  ir_o: ["Rational", "Irrational"],
  ir_r: {
    cuad: (n, r) => `√${n} = ${r} ist eine ganze Zahl, also <b>rational</b>.`,
    nocuad: n => `${n} ist keine Quadratzahl. Deshalb hat √${n} unendlich viele Nachkommastellen ohne Periode und ist <b>irrational</b>.`,
    pi: "π = 3,14159… hat unendlich viele Nachkommastellen ohne Periode und ist <b>irrational</b>.",
    frac: "Das ist ein Bruch aus zwei ganzen Zahlen, also ist die Zahl <b>rational</b>.",
    per: "Das ist eine periodische Dezimalzahl (0,333… = 1/3), also ist die Zahl <b>rational</b>.",
    sinper: "Die Zahl hat unendlich viele Nachkommastellen, und kein Block wiederholt sich immer gleich (jedes Mal kommt eine Null dazu). Sie ist <b>irrational</b>.",
    cfrac: (n, d, a, b, a1, b1) => `√(${n}/${d}) = ${a}/${b}${a1 === a ? "" : ` = ${a1}/${b1}`} ist ein Bruch, also <b>rational</b>.`,
    suma: (k, t) => `√${t} ist irrational, und die Summe aus einer rationalen und einer irrationalen Zahl ist nie rational: ${k} + √${t} ist <b>irrational</b>.`,
    exacto: "Das ist eine endliche Dezimalzahl, also ist die Zahl <b>rational</b>.",
    e: "e = 2,718281… hat unendlich viele Nachkommastellen ohne Periode und ist <b>irrational</b>.",
    kpi: k => `π ist irrational und bleibt es, wenn man es mit einer rationalen Zahl außer 0 multipliziert: ${k}π ist <b>irrational</b>.`,
    cubo: (n, r) => `∛${n} = ${r}, denn ${r}³ = ${n}. Die Zahl ist <b>rational</b>.`,
    nocubo: n => `${n} ist keine Kubikzahl. Deshalb hat ∛${n} unendlich viele Nachkommastellen ohne Periode und ist <b>irrational</b>.`,
    prod: (a, b, p, r) => `Vorsicht! √${a} · √${b} = √${p} = ${r}: Das Produkt zweier irrationaler Zahlen kann rational sein. Die Zahl ist <b>rational</b>.`,
  },

  // ── Potenzen mit gebrochenen Exponenten und Wurzeln ──
  pf_q: e => `Berechne <b>${e}</b>.`,
  pf_s: (a, m, n, b, r) => `Der Nenner des Exponenten ist der Wurzelexponent, der Zähler ist der Exponent: Zuerst ziehen wir die ${n === 2 ? "Quadratwurzel" : "Kubikwurzel"} aus ${a}, das ist ${m === 1 ? `<b>${b}</b>` : `${b}. Danach potenzieren wir: ${b}<sup>${m}</sup> = <b>${r}</b>`}.`,
  pf2_q: r => `Welche Potenz ist gleich der Wurzel <b>${r}</b>?`,
  pf2_s: ok => `Der Wurzelexponent wird zum Nenner des Exponenten: <sup>n</sup>√(a<sup>m</sup>) = a<sup>m/n</sup>. Vollständig gekürzt ist das <b>${ok}</b>.`,
  po_q: e => `Schreibe als eine einzige Wurzel: <b>${e}</b>`,
  po_s: (pw, base, s, s2, raw, f, ok) => `Als Potenzen geschrieben: ${pw} = ${base}<sup>${s}</sup>. Mit dem Hauptnenner: ${s2} = ${raw ? `${raw} = ` : ""}${f}. ${/\//.test(f) ? `Zurück zur Wurzel: ${base}<sup>${f}</sup> = <b>${ok}</b>` : `Es bleibt keine Wurzel übrig: <b>${ok}</b>`}.`,
  pn_s: (a, m, n, b, r) => `Zuerst die Wurzel: Die ${n === 2 ? "Quadratwurzel" : "Kubikwurzel"} aus ${a} ist ${b}.${m > 1 ? ` Danach die Potenz: ${b}<sup>${m}</sup> = ${r}.` : ""} Der negative Exponent bildet den Kehrwert: <b>1/${r}</b>.`,
  ps_q: e => `Berechne <b>${e}</b>. (Das Ergebnis ist eine ganze Zahl.)`,
  ps_s: (div, p, r, q, k, base, v) => `Gleiche Basis: Wir ${div ? "subtrahieren" : "addieren"} die Exponenten. ${p}/${q} ${div ? "−" : "+"} ${r}/${q} = ${div ? p - r : p + r}/${q} = ${k}, also bleibt ${k === 1 ? `<b>${v}</b>` : `${base}<sup>${k}</sup> = <b>${v}</b>`}.`,
  re0_q: (n, a) => `Wie viele reelle Lösungen hat die Gleichung <b>x<sup>${n}</sup> = ${a}</b>?`,
  re0_o: ["Keine", "Eine", "Zwei"],
  re0_s: [
    (n, a) => `Der Exponent ist gerade und ${a} ist negativ. Eine Potenz mit geradem Exponenten ist nie negativ, also gibt es <b>keine reelle Lösung</b>.`,
    (n, a, b) => `Der Exponent ist ungerade: Es gibt genau <b>eine</b> Lösung, und sie hat dasselbe Vorzeichen wie ${a}. Sie heißt x = ${a.startsWith("−") ? "−" + b : b}, denn ${a.startsWith("−") ? "(−" + b + ")" : b}<sup>${n}</sup> = ${a}.`,
    (n, a, b) => `Der Exponent ist gerade und ${a} ist positiv: Es gibt <b>zwei</b> Lösungen, x = ${b} und x = −${b}, denn ${b}<sup>${n}</sup> = ${a} und (−${b})<sup>${n}</sup> = ${a}.`,
  ],
  re1_q: r => `Schreibe die Wurzel <b>${r}</b> mit einem möglichst kleinen Wurzelexponenten. Wie heißen dann der Wurzelexponent und der Exponent unter der Wurzel?`,
  re1_f: ["Wurzelexponent", "Exponent"],
  re1_s: (r, k, r2, n, m) => `Wir dividieren Wurzelexponent und Exponent durch dieselbe Zahl, ${k}: ${r} = <b>${r2}</b>. Der Wurzelexponent ist <b>${n}</b>${n === 2 ? " (die Quadratwurzel, man schreibt ihn nicht)" : ""}, der Exponent ist <b>${m}</b>.`,
  re2_q: (a, b) => `Welche Zahl ist größer, <b>${a}</b> oder <b>${b}</b>?`,
  re2_o: (a, b) => [`${a} ist größer`, `${b} ist größer`, "Beide sind gleich groß"],
  re2_s: (L, p, q, r1, r2, s1, s2, t1, t2, A, B, c) => `Wir schreiben beide mit dem gemeinsamen Wurzelexponenten ${L} (kgV von ${p} und ${q}): ${[...new Set([r1, s1, t1])].join(" = ")}${p === L ? " (hat ihn schon)" : ""} und ${[...new Set([r2, s2, t2])].join(" = ")}${q === L ? " (hat ihn schon)" : ""}. ${c === 2 ? `Weil ${A} = ${B} ist, sind <b>beide gleich groß</b>.` : `Weil ${Math.max(A, B)} &gt; ${Math.min(A, B)} ist, ist <b>${c === 0 ? r1 : r2}</b> größer.`}`,
  sc_q: e => `Berechne und gib das Ergebnis in wissenschaftlicher Schreibweise an (a · 10<sup>n</sup> mit 1 ≤ a &lt; 10): <b>${e}</b>`,
  sc_f: ["Mantisse a", "Exponent n"],
  sc_sum: (t2, t2b, m1, resta, m2b, p, s, fix) => `Zum ${resta ? "Subtrahieren" : "Addieren"} müssen beide Zehnerpotenzen gleich sein. Wir schreiben beide mit ${p}: ${t2} = ${t2b}. Nun ${resta ? "subtrahieren" : "addieren"} wir die Mantissen: (${m1} ${resta ? "−" : "+"} ${m2b}) · ${p} = ${fix ? `${s} · ${p}. Wir passen die Mantisse an: <b>${fix}</b>` : `<b>${s} · ${p}</b>`}.`,
  sc_pow: (m, k, mk, e, ek, fix, raw) => `Wir potenzieren die Mantisse und multiplizieren den Exponenten: ${m}<sup>${k}</sup> = ${mk} und 10<sup>${e} · ${k}</sup> = 10<sup>${ek}</sup>. ${fix ? `Das ergibt ${raw}. Wir passen die Mantisse an: <b>${fix}</b>` : `Ergebnis: <b>${raw}</b>`}.`,
  sc_root: (odd, x, r2, e2, e0, r, f) => `${odd ? `Der Exponent ${neg(e0)} ist ungerade, deshalb formen wir zuerst um: ${x} = ${r2} · 10<sup>${e2}</sup>. ` : ""}Die Wurzel aus der Mantisse ist √${r2} = ${r}, die Wurzel aus der Zehnerpotenz ist √(10<sup>${e2}</sup>) = 10<sup>${f}</sup> (wir halbieren den Exponenten). Ergebnis: <b>${r} · 10<sup>${f}</sup></b>.`,
  ra_q: r => `Berechne <b>${r}</b>.`,
  ra_s: (b, n, x) => `Die Wurzel ist <b>${b}</b>, denn ${P_(b)}<sup>${n}</sup> = ${x}.`,
  rm_q: e => `Berechne <b>${e}</b>. (Das Ergebnis ist eine ganze Zahl.)`,
  rm_s: (a, b, p, m, n, r) => {
    const f = [`${p}²`, ...[m, n].filter(k => k > 1).map(k => `${k}²`)];
    const ds = [...new Set([[a, m], [b, n]].filter(([, k]) => k > 1).map(([x, k]) => `${x} = ${p} · ${k}²`))].join(" und ");
    return `√a · √b = √(a · b). Ausmultiplizieren ist nicht nötig: Wegen ${ds} ist √(${a} · ${b}) = √(${f.join(" · ")}) = ${f.map(x => x.slice(0, -1)).join(" · ")} = <b>${r}</b>.`;
  },
  rd_s: (a, b, p, r) => `√a : √b = √(a : b), also √(${a} : ${b}) = √${p} = <b>${r}</b>.`,
  ri_q: e => `Bring den Faktor unter die Wurzel: <b>${e}</b> = √x. Wie groß ist x?`,
  rx_q: (e, cube) => `Zieh teilweise die Wurzel und schreibe das Ergebnis als a${cube ? "<sup>3</sup>" : ""}√b mit möglichst kleinem b: <b>${e}</b>`,
  rx_f: ["a (vor der Wurzel)", "b (unter der Wurzel)"],
  rx_s: (r, n, fs, grp, cube, out, a, ins, b) => `Wir zerlegen ${n} = ${fs}${grp ? " = " + grp : ""}. Aus je ${cube ? "drei" : "zwei"} gleichen Faktoren kommt einer vor die Wurzel. Vor der Wurzel steht dann ${chain([out, String(a)])}, unter der Wurzel bleibt ${chain([ins, String(b)])}. Also ist ${r}${n} = <b>${a}${r}${b}</b>.`,
  rs_q: e => `Berechne und schreibe das Ergebnis als Vielfaches einer Wurzel: <b>${e}</b>`,
  rs_f: b => `Zahl vor √${b}`,
  rs_s: (ext, sub, sum, k, res) => `Wir ziehen teilweise die Wurzel: ${ext}. Eingesetzt: ${sub}. Das sind gleichartige Wurzeln, also rechnen wir mit den Zahlen vor der Wurzel: ${sum} = ${k}. Ergebnis: <b>${res}</b>.`,
  ri_s: (a, b, r) => `Kommt ein Faktor unter die Quadratwurzel, wird er quadriert: ${a}√${b} = √(${a}² · ${b}) = √${r}, also x = <b>${r}</b>.`,

  // ── Folgen ──
  st_q: (f, n) => `Das allgemeine Glied einer Folge ist a<sub>n</sub> = ${f}. Berechne a<sub>${n}</sub>.`,
  st_s: (e, r) => `Wir setzen für n ein: ${e} = <b>${r}</b>.`,
  tg_q: s => `Wie heißt das allgemeine Glied der Folge ${semi(s)}; …?`,
  tg_s: (d, a, c, ok) => `Jedes Glied ist um ${Math.abs(d)} ${d > 0 ? "größer" : "kleiner"} als das vorige, die Formel beginnt also mit ${lin(d, 0)}. Für n = 1 ergibt ${lin(d, 0)} den Wert ${neg(d)}, ${c === 0 ? "und genau das ist das erste Glied" : `wir brauchen aber ${neg(a)}: ${c > 0 ? `Wir addieren ${c}` : `Wir subtrahieren ${-c}`}`}. Also ist a<sub>n</sub> = <b>${ok}</b>.`,
  lu_q: (v, f) => `An welchem Platz steht die Zahl <b>${v}</b> in der Folge a<sub>n</sub> = ${f}? (Gehört sie nicht zur Folge, schreibe 0.)`,
  lu_s: (p, q, v, inS, n0) => `Wir setzen das allgemeine Glied gleich ${v}: ${lin(p, q)} = ${v}${q ? `, also ${p}n = ${v - q}` : ""} und n = ${v - q}/${p}${inS ? ` = ${n0}. Die Zahl ist das Glied a<sub>${n0}</sub> und steht an Platz <b>${n0}</b>.` : `. Das ist keine natürliche Zahl: ${v} <b>gehört nicht</b> zur Folge (Antwort: 0).`}`,
  sn_q: s => `Wie heißt das nächste Glied der Folge ${semi(s)}; …?`,
  sn_s: (d, r) => `Von einem Glied zum nächsten ${d < 0 ? "subtrahieren" : "addieren"} wir immer ${Math.abs(d)}. Das nächste Glied ist <b>${r}</b>.`,
  pa_q: (a1, d, n) => `In einer arithmetischen Folge ist a<sub>1</sub> = ${a1} und die Differenz ist d = ${d}. Berechne a<sub>${n}</sub>.`,
  pa_s: (n, a1, n1, d, r) => `a<sub>n</sub> = a<sub>1</sub> + (n − 1) · d, also a<sub>${n}</sub> = ${a1} + ${n1} · ${P_(d)} = <b>${r}</b>.`,
  pa2_q: (i, ai, j, aj) => `In einer arithmetischen Folge ist a<sub>${i}</sub> = ${ai} und a<sub>${j}</sub> = ${aj}. Berechne die Differenz d und das erste Glied a<sub>1</sub>.`,
  pa2_s: (aj, ai, k, d, a1, i, id) => `Von a<sub>${i}</sub> bis a<sub>${i + k}</sub> sind es ${qty(k, "Schritt")}: d = (${aj} − ${P_(ai)}) : ${k} = <b>${d}</b>. Von a<sub>${i}</sub> zurück bis a<sub>1</sub> ${i === 2 ? "ist es 1 Schritt" : `sind es ${i - 1} Schritte`}: a<sub>1</sub> = ${ai} − ${i === 2 ? "" : `${i - 1} · `}${P_(d)}${i === 2 && id > 0 ? "" : ` = ${ai} ${id < 0 ? "+" : "−"} ${Math.abs(id)}`} = <b>${a1}</b>.`,
  pg_q: (a1, r, n) => `In einer geometrischen Folge ist a<sub>1</sub> = ${a1} und der Quotient ist q = ${r}. Berechne a<sub>${n}</sub>.`,
  pg_s: (n, a1, r, e, v) => `a<sub>n</sub> = a<sub>1</sub> · q<sup>n−1</sup>, also a<sub>${n}</sub> = ${a1} · ${/^\d+$/.test(r) ? r : "(" + r + ")"}<sup>${e}</sup> = <b>${v}</b>.`,
  pg2_q: s => `Die Folge ${semi(s)}; … ist geometrisch. Berechne den Quotienten q und das nächste Glied.`,
  pg2_s: (b, a, r, n) => `q = ${b} : ${P_(a)} = <b>${r}</b>. Wir multiplizieren das letzte Glied mit ${r}: Das nächste Glied ist <b>${n}</b>.`,
  sa_q: (a1, d, n) => `Berechne die Summe der ersten ${n} Glieder der arithmetischen Folge mit a<sub>1</sub> = ${a1} und d = ${d}.`,
  sa_s: (n, an, a1, s, n1, d) => `Zuerst das letzte Glied: a<sub>${n}</sub> = a<sub>1</sub> + (${n} − 1) · d = ${a1} + ${n1} · ${P_(d)} = ${an}. Danach die Summe: S<sub>${n}</sub> = (a<sub>1</sub> + a<sub>${n}</sub>) · ${n} : 2 = (${a1} + ${P_(an)}) · ${n} : 2 = <b>${s}</b>.`,
  pg3_q: (i, ai, j, aj) => `In einer geometrischen Folge ist a<sub>${i}</sub> = ${ai} und a<sub>${j}</sub> = ${aj}. Berechne den Quotienten q.`,
  pg3_s: (aj, ai, r3, r) => `Zwischen den beiden Gliedern liegen 3 Schritte, es wurde also dreimal mit q multipliziert: q³ = ${aj} : ${P_(ai)} = ${r3} und q = ∛${r3.startsWith("−") ? "(" + r3 + ")" : r3} = <b>${r}</b>.`,
  pp_q: [
    (V, p, n) => `${V} € werden zu ${p} % pro Jahr mit Zinseszins angelegt. Wie viel Euro sind es nach ${n} Jahren? (Benutze den Taschenrechner und runde auf Cent.)`,
    (V, p, n) => `Ein Handy kostet neu ${V} € und verliert jedes Jahr ${p} % seines Werts. Wie viel Euro ist es nach ${n} Jahren noch wert? (Benutze den Taschenrechner und runde auf Cent.)`,
  ],
  pp_s: (up, p, f, V, n, fn, res) => {
    const e = nu(f) ** n, ex1 = Math.abs(e * 1e6 - Math.round(e * 1e6)) < 1e-6, ex2 = ex1 && Math.abs(V * e * 100 - Math.round(V * e * 100)) < 1e-6;
    return `Jedes Jahr ${p} % ${up ? "mehr" : "weniger"} heißt: Wir multiplizieren mit ${f}. Das ist eine geometrische Folge mit dem Quotienten q = ${f}. Nach ${n} Jahren: ${V} · ${f}<sup>${n}</sup> ${EQ(ex1)} ${V} · ${fn} ${EQ(ex2)} <b>${res} €</b>.`;
  },
  sp3_q: [
    (a, d, n) => `Marta spart in der ersten Woche ${a} € und danach jede Woche ${d} € mehr als in der Woche davor. Wie viel Euro hat sie nach ${n} Wochen insgesamt gespart?`,
    (a, d, n) => `Ein Theater hat in der ersten Reihe ${a} Plätze, und jede weitere Reihe hat ${d === 1 ? "einen Platz" : `${d} Plätze`} mehr als die Reihe davor. Es gibt ${n} Reihen. Wie viele Plätze sind es insgesamt?`,
  ],
  sp3_i: [
    (a, d) => `Das ist eine arithmetische Folge mit a<sub>1</sub> = ${a} und d = ${d}. Gesucht ist die Summe ihrer Glieder.`,
    (a, d) => `Das ist eine arithmetische Folge mit a<sub>1</sub> = ${a} und d = ${d}. Gesucht ist die Summe ihrer Glieder.`,
  ],
  si2_q: t => `Berechne die unendliche Summe <b>${t} + …</b> (Die Summanden bilden eine geometrische Folge.)`,
  si2_s: (t1, t0, m, a1, omr, s) => `Der Quotient ist q = ${t1} : ${t0} = 1/${m}. Weil |q| &lt; 1 ist, gibt es die unendliche Summe: S = a<sub>1</sub> : (1 − q) = ${a1} : (1 − 1/${m}) = ${a1} : (${omr}) = <b>${s}</b>.`,
  sg_q: (a1, r, n) => `Berechne die Summe der ersten ${n} Glieder der geometrischen Folge mit a<sub>1</sub> = ${a1} und q = ${r}.`,
  sg_s: (a1, r, n, s) => `S<sub>n</sub> = a<sub>1</sub> · (q<sup>n</sup> − 1) : (q − 1), also S<sub>${n}</sub> = ${a1} · (${r}<sup>${n}</sup> − 1) : (${r} − 1) = ${a1} · ${r ** n - 1}${r === 2 ? "" : ` : ${r - 1}`} = <b>${s}</b>.`,

  // ── Polynome ──
  dv_q: (p, d) => `Dividiere <b>${p}</b> durch <b>${d}</b>. Gib den Quotienten und den Rest an.`,
  dv_f: ["Quotient", "Rest"],
  dv_s: (p, d, q, r, steps) => `${steps} Quotient: <b>${q}</b>, Rest: <b>${r}</b>. Probe: (${d}) · ${/ |^−/.test(q) ? `(${q})` : q}${r === "0" ? "" : / /.test(r) ? ` + (${r})` : plus(r)} = ${p}.`,
  dv_step: (lead, dl, m, d, prod, next) => `Wir dividieren: ${lead} : ${dl} = ${m}. Wir multiplizieren: ${m} · (${d}) = ${prod}. Wir subtrahieren: Es bleibt ${next}.`,
  ru_q: (p, d) => `Dividiere mit dem Horner-Schema <b>${p}</b> durch <b>${d}</b>.`,
  ru_s: (a, cs, q, r, first, cols) => `Die Koeffizienten sind ${semi(cs)}; links steht ${a}. Wir übernehmen die ${first}. Dann rechnen wir: ${semi(cols)}. Die untere Zeile liefert den Quotienten <b>${q}</b>, und die letzte Zahl ist der Rest <b>${r}</b>.`,
  re_q: (p, d) => `Bestimme, ohne zu dividieren, den Rest der Division von <b>${p}</b> durch <b>${d}</b>.`,
  re_s: (a, p, r, s, v) => `Nach dem Restsatz ist der Rest P(${a}). Wir setzen x = ${a}${a.startsWith("−") ? " (in Klammern)" : ""} ein: P(${a}) = ${chain([s, v, `<b>${r}</b>`])}.`,
  rk_q: (p, d) => `Wie groß muss k sein, damit die Division von <b>${p}</b> durch <b>${d}</b> aufgeht?`,
  rk_s: (a, k, s, v, mk) => `Die Division geht auf, wenn der Rest P(${a}) gleich 0 ist. P(${a}) = ${chain([`${s} + k`, `${v} + k`, `${mk} + k`])}. Das ist 0 für k = <b>${k}</b>.`,
  f2_same: true,   // Gancho in m9.pol.factoriza2: keine falsche Antwort, die dieselben Nullstellen hat
  f2_q: p => `Zerlege das Polynom <b>${p}</b> in Faktoren.`,
  f2_s: (p, cs, q, ok, steps) => `Zuerst klammern wir den Leitkoeffizienten aus: ${p} = ${cs}(${q}). Jetzt zerlegen wir ${q}. ${steps} Ergebnis mit dem Leitkoeffizienten davor: <b>${ok}</b>.`,
  f3_q: p => `Wie viele reelle Nullstellen hat das Polynom <b>${p}</b>?`,
  f3_s: (a, p, row, q, f1, k) => `Wir probieren die Teiler des Absolutglieds: Für x = ${a} ergibt sich 0, das ist eine Nullstelle. Horner-Schema mit a = ${a}: ${semi(row)}. Also ist ${p} = (${f1})(${q}). Der Faktor ${q} hat keine reelle Nullstelle (x² = −${k} ist unmöglich): Er ist <b>irreduzibel</b> und lässt sich nicht weiter zerlegen. Es gibt nur <b>1</b> reelle Nullstelle, x = ${a}.`,
  fa_q: (p, comun) => `Bestimme die ganzzahligen Nullstellen des Polynoms <b>${p}</b>. (${comun ? "Klammere zuerst x oder eine Potenz von x aus." : "Probiere die Teiler des Absolutglieds."})`,
  fa_s: (p, f, steps, rs) => `${steps} Ergebnis: ${p} = <b>${f}</b>. Nullstellen sind die Werte, für die ein Faktor 0 wird: <b>${semi(rs)}</b>.`,
  fa_doble: " (doppelt)",
  fa_comun: (z, q) => `Das Absolutglied ist 0. Wir klammern ${z === 1 ? "x" : "x²"} aus: ${z === 1 ? "x" : "x²"}(${q}).`,
  fa_ruf: (c, dv, r, row, f1, q) => `Die Teiler von ${c} sind ${semi(dv)}. Wir probieren x = ${r}: Es ergibt sich 0, das ist eine Nullstelle. Horner-Schema mit a = ${r}: ${semi(row)}. Wir erhalten (${f1})(${q}).`,
  fa_quad: (q, s, p, u, v) => `Für ${q} suchen wir zwei Zahlen mit der Summe ${neg(s)} und dem Produkt ${neg(p)}: ${u} und ${v}.`,
});

// ── Gleichungen und Gleichungssysteme ──
const oder = xs => und(xs, "oder");
const FACH = ["", "", "doppelt", "dreimal", "viermal", "fünfmal"];
Object.assign(S, {
  bq_q: e => `Löse die Gleichung <b>${e} = 0</b>.`,
  bq_fac: (q, b, c, u, v, sols) => `Wir klammern x aus: x(${q}) = 0. Nach dem Satz vom Nullprodukt ist x = 0 oder ${q} = 0. Die zweite Gleichung hat die Lösungen x = ${u} und x = ${v}. Lösungen: <b>${semi(sols)}</b>.`,
  bq_zc: (eq, s) => `${eq} = 0, also z(z − ${s}) = 0. Damit ist z = 0 oder z = ${s}`,
  bq_zf: (eq, s, D, r, z1, z2) => `${eq} = 0, also z = (${s} ± √${D})/2 = (${s} ± ${r})/2. Damit ist z = ${z1} oder z = ${z2}`,
  bq_s: (eq, how, z1, z2, a, sols) => {
    const back = z => z < 0 ? `z = ${neg(z)} liefert keine Lösung (x² kann nicht negativ sein)` : z === 0 ? "aus x² = 0 folgt x = 0" : `aus x² = ${z} folgt x = ±${Math.sqrt(z)}`;
    return `Substitution z = x² (dann ist x⁴ = z²): ${how}. Rücksubstitution: ${DE.cap(back(z1))}; ${back(z2)}. Lösungen: <b>${semi(sols)}</b>.`;
  },
  di_q: p => `Wie viele Lösungen hat die Gleichung <b>${p} = 0</b>? Entscheide, ohne sie zu lösen.`,
  di_o: ["Zwei Lösungen", "Eine (doppelte) Lösung", "Keine reelle Lösung"],
  di_s: (b, a, c, D, n) => `Δ = b² − 4ac = ${P_(b)}² − 4 · ${P_(neg(a))} · ${P_(c)} = ${neg(D)}. ${["Weil Δ &gt; 0 ist, gibt es <b>zwei Lösungen</b>.", "Weil Δ = 0 ist, gibt es <b>eine (doppelte) Lösung</b>.", "Weil Δ &lt; 0 ist, gibt es <b>keine reelle Lösung</b>."][n]}`,
  sg2_q: e => `Löse die Gleichung <b>${e}</b>.`,
  sg2_o: std => `Wir lösen die Klammer auf und bringen alles auf eine Seite: <b>${std} = 0</b>.`,
  sg2_p: (sq, rhs, std) => `Wir multiplizieren das Quadrat aus: ${sq} = ${rhs}. Dann bringen wir alles auf eine Seite und fassen zusammen: <b>${std} = 0</b>.`,
  sg2_d: (m6, ex, big, std) => `Wir multiplizieren beide Seiten mit 6 (kgV von 2 und 3): ${m6}, also ${ex}. Wir bringen alles auf eine Seite: ${big} = 0. Dann dividieren wir durch 3: <b>${std} = 0</b>.`,
  sg2_k: (k, std) => k === "−1" ? `Der Koeffizient von x² ist negativ. Wir multiplizieren die ganze Gleichung mit −1 (alle Vorzeichen ändern sich) und erhalten <b>${std} = 0</b>.` : `Alle Koeffizienten sind Vielfache von ${k.replace("−", "")}. Wir dividieren durch ${k} und erhalten <b>${std} = 0</b> mit kleineren Zahlen.`,
  sg2_f: (s, s2, m4p, D, r, sols) => `Lösungsformel mit a = 1: x = (${s} ± √(${s2} ${m4p < 0 ? "−" : "+"} ${Math.abs(m4p)}))/2 = (${s} ± √${D})/2 = (${s} ± ${r})/2, also x = <b>${sols[0]}</b> oder x = <b>${sols[1]}</b>.`,
  er2_q: e => `Löse die Gleichung <b>${e}</b>.`,
  er2_s: (k, sx, std) => `Nicht erlaubter Wert: x = 0, denn dann wäre der Nenner 0. Wir multiplizieren beide Seiten mit x: x²${plus(k)} = ${sx}, also ${std} = 0.`,
  er2_ok: "Keine der beiden ist der nicht erlaubte Wert 0, also gelten beide.",
  er3_q: e => `Löse die Gleichung <b>${e}</b>.`,
  er3_no: "Sie hat keine Lösung",
  er3_s: (a, d, b, c, b1, ab1) => `Nicht erlaubter Wert: x = ${a}, denn dann wäre der Nenner 0. Wir multiplizieren beide Seiten mit (${d}): x + ${b === 1 ? "" : b}(${d}) = ${a}, also ${b1}x ${c < 0 ? "−" : "+"} ${Math.abs(c)} = ${a} und ${b1}x = ${ab1}. Das ergibt x = ${a}, und genau dieser Wert ist nicht erlaubt! Er ist eine Scheinlösung: Die Gleichung <b>hat keine Lösung</b>.`,
  er4_q: e => `Löse die Gleichung <b>${e}</b>.`,
  er4_s: (a, b, m, d2, n, d1, l, r, mn, rhs, x) => {
    const L = m === "1" ? d2 : `${cx(m)}(${d2})`, Rr = n === "1" ? d1 : `${cx(n)}(${d1})`, same = L === l && Rr === r;
    return `Nicht erlaubte Werte: x = ${a} und x = ${b}. Wir multiplizieren beide Seiten mit (${d1})(${d2}): ${L} = ${Rr}${same ? "" : `, also ${l} = ${r}`}. Wir ordnen: ${mn === "x" ? "" : `${mn} = ${rhs}, also `}x = <b>${x}</b>. Dieser Wert ist erlaubt, also ist er die Lösung.`;
  },
  ep3_q: (c, d) => `In einem rechtwinkligen Dreieck ist die Hypotenuse ${c} cm lang, und eine Kathete ist ${d} cm länger als die andere. Wie lang ist die kürzere Kathete (in cm)?`,
  ep3_s: (c, d, k2, K, D, r, a, b, e2, e1) => `Die kürzere Kathete ist x cm lang, die andere (x + ${d}) cm. Satz des Pythagoras: x² + (x + ${d})² = ${c}², also ${e2} = 0. Wir dividieren durch 2: ${e1} = 0. Lösungsformel: x = (−${d} ± √${D})/2 = (−${d} ± ${r})/2. Die kürzere Kathete ist <b>${a} cm</b> lang (die andere Lösung ist negativ und als Länge nicht möglich), die längere ${b} cm.`,
  ep4_q: (v, H) => `Ein Ball wird nach oben geworfen. Seine Höhe ist h = ${v}t − 5t² (h in Metern, t in Sekunden). Zu welchen beiden Zeitpunkten ist er ${H} m hoch?`,
  ep4_s: (v, H, s, p, t1, t2) => `${v}t − 5t² = ${H}, also 5t² − ${v}t + ${H} = 0. Wir dividieren durch 5: t² − ${s}t + ${p} = 0. Lösungsformel: t = (${s} ± √(${s * s} − ${4 * p}))/2 = (${s} ± ${t2 - t1})/2. Beide Lösungen gelten: t = <b>${t1} s</b> (auf dem Weg nach oben) und t = <b>${t2} s</b> (auf dem Weg nach unten).`,
  ep_q: [
    p => `Das Produkt zweier aufeinanderfolgender natürlicher Zahlen ist ${p}. Wie heißt die kleinere?`,
    (P, A) => `Ein Rechteck hat den Umfang ${P} m und den Flächeninhalt ${A} m². Wie lang sind seine beiden Seiten (in m)?`,
    (d, A) => `Verlängert man die Seiten eines Quadrats um ${d} cm, hat das neue Quadrat den Flächeninhalt ${A} cm². Wie lang ist eine Seite des ursprünglichen Quadrats (in cm)?`,
  ],
  ep_s: [
    (p, x, y) => `Die kleinere Zahl ist x, die nächste x + 1: x(x + 1) = ${p}, also x² + x − ${p} = 0. Lösungsformel: x = (−1 ± √(1 + ${4 * p}))/2 = (−1 ± √${1 + 4 * p})/2 = (−1 ± ${2 * x + 1})/2 (die Wurzel mit dem Taschenrechner). Die kleinere Zahl ist <b>${x}</b>; die andere Lösung, −${y}, ist keine natürliche Zahl. Probe: ${x} · ${y} = ${p}. ✓`,
    (s, p, a, b) => `Länge und Breite ergeben zusammen den halben Umfang, ${s} m. Ist eine Seite x lang, dann ist die andere ${s} − x lang. Flächeninhalt: x(${s} − x) = ${p}, also x² − ${s}x + ${p} = 0. Lösungsformel: x = (${s} ± √(${s * s} − ${4 * p}))/2 = (${s} ± √${(b - a) ** 2})/2 = (${s} ± ${b - a})/2. Die Seiten sind <b>${a} m</b> und <b>${b} m</b> lang.`,
    (d, A, l, x) => `Eine neue Seite ist x + ${d} lang: (x + ${d})² = ${A}, also x + ${d} = √${A} = ${l} (die negative Lösung −${l} ist als Länge nicht möglich). Damit ist x = <b>${x} cm</b>.`,
  ],

  ti_q: (e1, e2) => `Wie viele Lösungen hat das Gleichungssystem <b>${e1}</b>; <b>${e2}</b>?`,
  ti_o: ["Genau eine Lösung", "Unendlich viele Lösungen", "Keine Lösung"],
  ti_s: [
    (m, ra, rb) => `Wir vergleichen die Koeffizienten der ersten und der zweiten Gleichung: Der von x wird mit ${ra} multipliziert, der von y mit ${rb}. Das sind verschiedene Zahlen, also sind die Koeffizienten nicht proportional, und die Geraden schneiden sich in einem Punkt: <b>genau eine Lösung</b>.`,
    (m, ra, rb, a, b, c, a2, b2, c2) => { const M = P_(neg(m)); return `Die zweite Gleichung ist die erste mal ${neg(m)}: ${a} · ${M} = ${a2}, ${b} · ${M} = ${b2} und ${c} · ${M} = ${c2}. Die beiden Geraden fallen zusammen: <b>unendlich viele Lösungen</b>.`; },
    (m, ra, rb, a, b, c, a2, b2, c2, mc) => { const M = P_(neg(m)); return `Die Koeffizienten von x und y werden mit ${neg(m)} multipliziert (${a} · ${M} = ${a2} und ${b} · ${M} = ${b2}), die Zahl auf der rechten Seite aber nicht: ${c} · ${M} = ${mc}, und dort steht ${c2}. Die Geraden sind parallel: <b>keine Lösung</b>.`; },
  ],
  sm_q: (e1, e2) => `Löse das Gleichungssystem: <b>${e1}</b>; <b>${e2}</b>.`,
  sm_s: (m1, m2, e1, e2, A, E, x, a, b, e, ax, rest, y) => {
    const how = m1 === "1" && m2 === "1" ? "Die Koeffizienten von y sind schon Gegenzahlen."
      : `Damit y wegfällt, ${m1 === "1" ? `multiplizieren wir die zweite Gleichung mit ${m2}` : m2 === "1" ? `multiplizieren wir die erste Gleichung mit ${m1}` : `multiplizieren wir die erste Gleichung mit ${m1} und die zweite mit ${m2}`}: ${e1} und ${e2}.`;
    const lx = a === "1" ? x : a === "−1" ? `−${P_(x)}` : `${a} · ${P_(x)}`, by = `${cx(b)}y`;
    const st = uniq([`${lx}${plusV(b, "y")} = ${e}`, ax === "0" ? `${by} = ${e}` : `${ax}${plusV(b, "y")} = ${e}`, `${by} = ${rest}`, `y = <b>${y}</b>`]);
    if (st[st.length - 1] !== `y = <b>${y}</b>`) st[st.length - 1] = `y = <b>${y}</b>`;
    return `Additionsverfahren: ${how} Wir addieren: ${A === "1" ? "" : `${cx(A)}x = ${E}, also `}x = <b>${x}</b>. Wir setzen in die erste Gleichung ein: ${also(st)}. Lösung: (${x} | ${y}).`;
  },
  sm2_s: (k6, m, ms, r, rr, A, E, x, mx, y) => `Zuerst ordnen wir. Die erste Gleichung multiplizieren wir mit 6 (kgV von 2 und 3): 3x + 2y = ${k6}. In der zweiten lösen wir die Klammer auf: ${m}x${plus(ms)} − y = ${r}, also ${m}x − y = ${rr}. Additionsverfahren: Wir addieren zur ersten Gleichung das Doppelte der zweiten: ${A}x = ${E}, also x = <b>${x}</b>. In die zweite eingesetzt: ${mx === "0" ? "" : `${mx} − y = ${rr}, also `}${mx === "0" ? `−y = ${rr}, also ` : ""}y = <b>${y}</b>.`,
  sp_q: [
    (t, j, f) => `Eine Mutter ist ${FACH[t]} so alt wie ihr Sohn. ${j === 1 ? "In einem Jahr" : `In ${j} Jahren`} wird sie ${FACH[f]} so alt sein wie er. Wie alt sind die beiden heute?`,
    (n, T) => `In einer Spardose sind ${n} Geldscheine, teils zu 5 € und teils zu 10 €, zusammen ${T} €. Wie viele Scheine sind es von jeder Sorte?`,
    (p, q, A, u, v, B) => `${p} Tassen Kaffee und ${qty(q, "belegtes Brötchen|n|belegte Brötchen")} kosten zusammen ${A} €. ${u === 1 ? "Eine Tasse" : `${u} Tassen`} Kaffee und ${v} belegte Brötchen kosten zusammen ${B} €. Wie viel kosten eine Tasse Kaffee und ein belegtes Brötchen?`,
  ],
  sp_f: [["Mutter", "Sohn"], ["5-€-Scheine", "10-€-Scheine"], ["Kaffee (€)", "Brötchen (€)"]],
  sp_s: [
    (x, y, t, j, f) => `x = Alter der Mutter, y = Alter des Sohnes. Heute: x = ${t}y. ${j === 1 ? "In 1 Jahr" : `In ${j} Jahren`}: x + ${j} = ${f}(y + ${j}). Wir setzen die erste Gleichung in die zweite ein: ${t}y + ${j} = ${f}y + ${f * j}, also ${t - f === 1 ? "" : `${t - f}y = ${f * j - j} und `}y = ${y}. Damit ist x = ${t} · ${y} = ${x}. Die Mutter ist <b>${x} Jahre</b> alt, der Sohn <b>${qty(y, "Jahr")}</b>. Probe: ${x + j} = ${f} · ${y + j}. ✓`,
    (a, b, n, T) => `x = Anzahl der 5-€-Scheine, y = Anzahl der 10-€-Scheine: x + y = ${n} und 5x + 10y = ${T}. Wir subtrahieren das 5-Fache der ersten Gleichung von der zweiten: 5y = ${T} − ${5 * n} = ${T - 5 * n}, also y = ${b} und x = ${n} − ${b} = ${a}. Es sind <b>${a}</b> Scheine zu 5 € und <b>${b}</b> Scheine zu 10 €.`,
    (c, t, p, q, A, u, v, B, uA, pB, uq, pv, dv, dE, qt, pc) => `x = Preis für eine Tasse Kaffee, y = Preis für ein belegtes Brötchen: ${p}x + ${cx(q)}y = ${A} und ${cx(u)}x + ${v}y = ${B}. ${u === p ? `Der Koeffizient von x ist in beiden Gleichungen gleich. Wir subtrahieren die erste von der zweiten: ${Math.abs(v - q) === 1 && v > q ? "" : `${cx(v - q)}y = ${(nu(B) - nu(A)).toFixed(2).replace(".", ",").replace("-", "−")}, also `}y = ${t}.` : `Damit x überall denselben Koeffizienten hat, multiplizieren wir ${u === 1 ? "die zweite Gleichung" : `die erste Gleichung mit ${u} und die zweite`} mit ${p}: ${u * p}x + ${cx(uq)}y = ${uA} und ${u * p}x + ${cx(pv)}y = ${pB}. Wir subtrahieren die erste von der zweiten: ${Math.abs(dv) === 1 && dv > 0 ? "" : `${cx(dv)}y = ${String(dE).replace("-", "−")}, also `}y = ${t}.`} In die erste Gleichung eingesetzt: ${p}x = ${A} − ${qt} = ${pc}, also x = ${c}. Eine Tasse Kaffee kostet <b>${c} €</b>, ein belegtes Brötchen <b>${t} €</b>.`,
  ],

  // ── Funktionen ──
  pb_q: [
    p => `Berechne den Scheitelpunkt S(x<sub>S</sub> | y<sub>S</sub>) der Parabel <b>y = ${p}</b>.`,
    p => `In welchem Punkt schneidet die Parabel <b>y = ${p}</b> die y-Achse? Gib seine y-Koordinate an.`,
    p => `In welchen Punkten trifft die Parabel <b>y = ${p}</b> die x-Achse? Gib die x-Koordinaten an.`,
    p => `Wie ist die Parabel <b>y = ${p}</b> geöffnet?`,
  ],
  pb_f: ["x-Koordinate", "y-Koordinate"],
  pb_o: ["Nach oben (der Scheitelpunkt ist ein Tiefpunkt)", "Nach unten (der Scheitelpunkt ist ein Hochpunkt)"],
  pb_s: [
    (nb, a2, h, k, s, v) => `${nb === 0 ? "Weil b = 0 ist, ist x<sub>S</sub> = −b/(2a) = <b>0</b>." : `x<sub>S</sub> = −b/(2a) = ${neg(nb)}/${P_(neg(a2))} = <b>${h}</b>.`} Wir setzen x = ${h}${h.startsWith("−") ? " (in Klammern)" : ""} ein: y<sub>S</sub> = ${chain([s, v, `<b>${k}</b>`])}. Der Scheitelpunkt ist S(${h} | ${k}).`,
    c => `Für x = 0 bleibt y = c = <b>${c}</b>.`,
    (p, r, mb, D, sq, a2, dbl) => `Wir lösen ${p} = 0 mit der Lösungsformel: x = (${mb} ± √${D})/${P_(a2)} = (${mb} ± ${sq})/${P_(a2)}, also x = <b>${r.split(" und ").join("</b> und x = <b>")}</b>${dbl ? ". Das ist eine doppelte Lösung: Die Parabel berührt die x-Achse im Scheitelpunkt" : ""}.`,
    a => `Der Koeffizient von x² ist ${neg(a)}, also ${a > 0 ? "positiv: Die Parabel ist <b>nach oben</b> geöffnet" : "negativ: Die Parabel ist <b>nach unten</b> geöffnet"}.`,
  ],
  pm_q: [
    P => `Mit ${P} m Zaun soll ein rechteckiges Grundstück mit möglichst großem Flächeninhalt eingezäunt werden. Wie groß ist dieser Flächeninhalt (in m²)?`,
    P => `An einer Mauer soll mit ${P} m Zaun ein rechteckiges Grundstück eingezäunt werden (an der Mauer braucht man keinen Zaun). Wie groß ist der größtmögliche Flächeninhalt (in m²)?`,
    p => `In wie vielen Punkten trifft die Parabel <b>y = ${p}</b> die x-Achse?`,
    p => `Wie heißt der Scheitelpunkt der Parabel <b>y = ${p}</b>?`,
  ],
  pm_o: ["In zwei Punkten", "In einem Punkt (dem Scheitelpunkt)", "In keinem Punkt"],
  pm_s: [
    (P, h, L, A) => `Ist eine Seite x lang, dann ist die andere ${h} − x lang (zusammen der halbe Zaun). Flächeninhalt: A = x(${h} − x) = −x² + ${h}x. Diese Parabel ist nach unten geöffnet, ihr Scheitelpunkt ist der Hochpunkt: x<sub>S</sub> = −b/(2a) = −${h}/(2 · (−1)) = ${L}. Die Seiten sind ${L} m und ${h} − ${L} = ${L} m lang (ein Quadrat!), und der Flächeninhalt ist ${L} · ${L} = <b>${A} m²</b>.`,
    (P, L, h, A) => `Sind die beiden Seiten, die von der Mauer ausgehen, x lang, dann ist die dritte ${P} − 2x lang. Flächeninhalt: A = x(${P} − 2x) = −2x² + ${P}x. Diese Parabel ist nach unten geöffnet, ihr Hochpunkt liegt bei x<sub>S</sub> = −${P}/(2 · (−2)) = ${L}. Die Seiten sind ${L} m und ${P} − 2 · ${L} = ${h} m lang, und der Flächeninhalt ist ${L} · ${h} = <b>${A} m²</b>.`,
    (b, a, c, D, n) => `Δ = b² − 4ac = ${P_(b)}² − 4 · ${a} · ${c} = ${D}. ${["Weil Δ &gt; 0 ist, schneidet die Parabel die x-Achse in <b>zwei Punkten</b>.", "Weil Δ = 0 ist, berührt die Parabel die x-Achse in <b>einem Punkt</b>, dem Scheitelpunkt.", "Weil Δ &lt; 0 ist, trifft die Parabel die x-Achse in <b>keinem Punkt</b>."][n]}`,
    (f, h, q, a) => `Bei der Scheitelpunktform y = a(x − x<sub>S</sub>)² + y<sub>S</sub> liest man den Scheitelpunkt S(x<sub>S</sub> | y<sub>S</sub>) direkt ab. ${h === "0" ? "Hier wird nur x quadriert, also ist x<sub>S</sub> = 0" : `Hier steht in der Klammer ${f}, und das ist 0 für x = ${h}`}: S(<b>${h}</b> | <b>${q}</b>). ${a > 0 ? "Weil a &gt; 0 ist, ist er ein Tiefpunkt." : "Weil a &lt; 0 ist, ist er ein Hochpunkt."}`,
  ],
  rc_q: [
    (m, P) => `Wie heißt die Gleichung der Geraden mit der Steigung ${m} durch den Punkt P${pt(P)}? Gib sie in der Form y = mx + b an.`,
    (e, P) => `Wie heißt die Gleichung der Geraden, die parallel zu y = ${e} ist und durch den Punkt P${pt(P)} geht? Gib sie in der Form y = mx + b an.`,
    (r, q, T) => `Ein Bootsverleih verlangt für ein Motorboot eine feste Grundgebühr und dazu ${r} € pro Stunde. Für ${q} Stunden zahlt man ${T} €. Wie hoch ist die Grundgebühr (in €)?`,
    (r, q, T) => `Eine Fahrradwerkstatt verlangt für die Inspektion einen festen Betrag und dazu ${r} € für jedes ausgetauschte Teil. Mit ${q} neuen Teilen kostet es ${T} €. Wie viel kostet die Inspektion allein (in €)?`,
  ],
  rc_hint: "Schreibe nur das, was hinter „y =“ steht, zum Beispiel −3x + 11.",
  rc_par: m => `Parallele Geraden haben dieselbe Steigung: m = ${m}. `,
  rc_s: (y0, m, xx, mx, res, m2, x0, n, y02) => {
    const rhs = m === "1" ? xx : xx === "x" ? `${cx(m)}x` : `${cx(m)}(${xx})`, st = [];
    if (y0 !== "0") st.push(`y − ${P_(y0)} = ${rhs}`); else st.push(`y = ${rhs}`);
    st.push(`y = ${chain([`${mx}${y0 === "0" ? "" : plus(y0)}`, `<b>${res}</b>`])}`);
    const pr = `${m2 === "1" ? x0 : m2 === "−1" ? "−" + P_(x0) : `${m2} · ${P_(x0)}`}${n ? plus(n) : ""}`;
    const u = uniq(st.slice().reverse()).reverse();   // y − 0 = x + 2 und y = x + 2: nur einmal
    return `Punkt-Steigungs-Form${y0 === "0" ? " mit y<sub>0</sub> = 0" : ""}: ${also(u)}. Probe: Für x = ${x0} ist y = ${pr === y02 ? "" : pr + " = "}${y02}, die y-Koordinate des Punktes. ✓`;
  },
  rc_s2: (r, q, T, rq, F) => `Das ist eine lineare Funktion mit der Steigung ${r}, und ihr Graph geht durch den Punkt (${q} | ${T}). Punkt-Steigungs-Form: y − ${T} = ${r}(x − ${q}), also y = ${r}x − ${rq} + ${T} = ${r}x + ${F}. Der feste Betrag ist der Wert für x = 0: <b>${F} €</b>.`,
  fe_rel: true,   // Gancho in m9.fn.estudio: bei fällt–steigt–fällt ist der innere Hochpunkt der dritte Punkt, nicht der zweite
  fe_q: [
    "Lies am Graphen ab: Wie heißt die Definitionsmenge der Funktion?",
    "Lies am Graphen ab: Wie heißt die Wertemenge der Funktion?",
    up => `Lies am Graphen ab: In welchem Intervall ${up ? "fällt" : "steigt"} die Funktion?`,
    up => `Lies am Graphen ab: Wie groß ist das globale ${up ? "Minimum" : "Maximum"} der Funktion (der y-Wert)?`,
  ],
  fe_s: [
    (a, b, ok) => `Zur Definitionsmenge gehören alle x-Werte, zu denen es einen Punkt des Graphen gibt: von ${a} bis ${b}, beide Enden eingeschlossen (die Punkte sind ausgefüllt). Das ist <b>${ok}</b>. Achtung: Die Definitionsmenge liest man an der x-Achse ab, nicht an der y-Achse.`,
    (a, b, ok) => `Zur Wertemenge gehören alle y-Werte, die die Funktion annimmt: vom kleinsten, ${a}, bis zum größten, ${b}. Das ist <b>${ok}</b>. Man liest sie an der y-Achse ab.`,
    (up, a, b, ok) => `Von links nach rechts gelesen geht der Graph zwischen x = ${a} und x = ${b} ${up ? "nach unten" : "nach oben"}: Die Funktion ${up ? "fällt" : "steigt"} in <b>${ok}</b>. Solche Intervalle gibt man mit x-Werten an, nicht mit y-Werten.`,
    (up, v, at, rel, xr, dif) => `Das globale ${up ? "Minimum" : "Maximum"} ist der ${up ? "kleinste" : "größte"} y-Wert des ganzen Graphen: y = <b>${v}</b> (bei x = ${at.split(" und ").join(" und x = ")}).${dif ? ` Achtung: Das lokale ${up ? "Minimum" : "Maximum"} bei x = ${xr} hat den Wert ${rel} und ist nicht der ${up ? "kleinste" : "größte"} Wert; das globale liegt hier an einem Ende des Graphen.` : ""}`,
  ],
  ip_q: [
    (a, b, c) => `${a} gleiche Wasserhähne füllen ein Becken in ${qty(b, "Stunde", "d")}. Wie viele Stunden brauchen ${c} Wasserhähne?`,
    (a, b, c) => `Ein Zug braucht bei ${a} km/h für eine Strecke ${qty(b, "Stunde")}. Wie viele Stunden braucht er bei ${c} km/h?`,
    (a, b, c) => `Eine Tüte Sticker wird gerecht verteilt: Bei ${a} Freunden bekommt jeder ${qty(b, "Sticker")}. Wie viele Sticker bekommt jeder, wenn es ${c} Freunde sind?`,
  ],
  ip_s: [
    (a, b, k, c, r) => `Wasserhähne und Stunden sind antiproportional (doppelt so viele Hähne, halb so viel Zeit). Das Produkt ist konstant: k = ${a} · ${b} = ${k}. Mit ${c} Wasserhähnen: t = ${k} : ${c} = <b>${qty(r, "Stunde")}</b>.`,
    (a, b, k, c, r) => `Geschwindigkeit und Zeit sind antiproportional. Das Produkt ist die Strecke: k = ${a} · ${b} = ${k} km. Bei ${c} km/h: t = ${k} : ${c} = <b>${qty(r, "Stunde")}</b>.`,
    (a, b, k, c, r) => `Die Anzahl der Freunde und die Sticker pro Person sind antiproportional. Das Produkt ist die Gesamtzahl: k = ${a} · ${b} = ${k} Sticker. Bei ${c} Freunden: ${k} : ${c} = <b>${qty(r, "Sticker")}</b> für jeden.`,
  ],
  iq_q: k => `In welchen Quadranten liegen die Äste der Hyperbel <b>y = ${k}/x</b>, und wie verläuft die Funktion auf jedem Ast?`,
  iq_o: ["1. und 3. Quadrant, sie fällt auf jedem Ast", "2. und 4. Quadrant, sie steigt auf jedem Ast", "1. und 3. Quadrant, sie steigt auf jedem Ast", "2. und 4. Quadrant, sie fällt auf jedem Ast"],
  iq_s: [
    k => `k = ${k} &gt; 0: x und y haben dasselbe Vorzeichen, die Äste liegen also im <b>1. und 3. Quadranten</b>. Auf jedem Ast wird y kleiner, wenn x größer wird: Die Funktion <b>fällt</b>.`,
    k => `k = ${k} &lt; 0: x und y haben verschiedene Vorzeichen, die Äste liegen also im <b>2. und 4. Quadranten</b>. Auf jedem Ast wird y größer, wenn x größer wird: Die Funktion <b>steigt</b>.`,
  ],
  iv_q: P => `Der Graph der antiproportionalen Funktion y = k/x geht durch den Punkt P${pt(P)}. Wie groß ist k?`,
  iv_s: (x, y, k) => `k = x · y = ${x} · ${P_(y)} = <b>${k}</b>.`,
  iv2_q: (k, x) => `Gegeben ist die Funktion y = ${k}/x. Berechne den Funktionswert für x = ${x}.`,
  iv2_s: (k, x, v) => `y = ${fin(`${k}/${P_(x)}`, v)}.`,

  // ── Ebene Geometrie ──  [Frage, Index der Antwort, Begründung]
  lg_n: () => ["Die Mittelsenkrechte einer Strecke", "Die Winkelhalbierende eines Winkels", "Eine Kreislinie", "Zwei parallele Geraden", "Die Mittelparallele"],
  lg: (r, d) => [
    ["Welche Ortslinie bilden die Punkte der Ebene, die von zwei Punkten A und B gleich weit entfernt sind?", 0, "Jeder Punkt der <b>Mittelsenkrechten</b> von AB (der Senkrechten zu AB durch den Mittelpunkt der Strecke) ist von A genauso weit entfernt wie von B, und andere Punkte mit dieser Eigenschaft gibt es nicht."],
    ["Welche Ortslinie bilden die Punkte im Inneren eines Winkels, die von beiden Schenkeln den gleichen Abstand haben?", 1, "Die Punkte mit gleichem Abstand von beiden Schenkeln bilden die <b>Winkelhalbierende</b>. Das ist die Halbgerade, die den Winkel in zwei gleich große Winkel teilt."],
    [`Welche Ortslinie bilden die Punkte der Ebene, die von einem Punkt M ${r} cm entfernt sind?`, 2, `Alle Punkte, die von M ${r} cm entfernt sind, bilden die <b>Kreislinie</b> um M mit dem Radius ${r} cm (nur die Linie, nicht die Kreisfläche).`],
    [`Welche Ortslinie bilden die Punkte der Ebene, die von einer Geraden den Abstand ${d} cm haben?`, 3, `Solche Punkte gibt es auf beiden Seiten der Geraden: Sie bilden <b>zwei parallele Geraden</b>, eine auf jeder Seite.`],
    ["Welche Ortslinie bilden die Punkte der Ebene, die von zwei parallelen Geraden den gleichen Abstand haben?", 4, "Diese Punkte bilden eine weitere Parallele genau in der Mitte: die <b>Mittelparallele</b>."],
    ["Wo liegen die Mittelpunkte aller Kreise, die durch zwei Punkte A und B gehen?", 0, "Der Mittelpunkt ist von A und von B gleich weit entfernt (um den Radius). Er liegt also auf der <b>Mittelsenkrechten</b> von AB."],
  ],
  lga: (r, d) => [
    ["Ein Rettungsschwimmer möchte von zwei Bojen A und B gleich weit entfernt sein. Auf welcher Linie muss er stehen?", 0, "Er muss von A und von B gleich weit entfernt sein, also auf der <b>Mittelsenkrechten</b> der Strecke AB stehen."],
    ["Ein Schiff fährt durch eine Bucht, die die Form eines Winkels hat, und hält von beiden Küsten immer den gleichen Abstand. Welcher Linie folgt es?", 1, "Punkte mit gleichem Abstand von beiden Schenkeln eines Winkels liegen auf der <b>Winkelhalbierenden</b>."],
    [`Eine Ziege ist mit einem ${r} m langen Seil an einen Pfosten gebunden. Welche Linie begrenzt den Bereich, den sie erreicht?`, 2, `Die am weitesten entfernten Punkte, die sie erreicht, sind ${r} m vom Pfosten entfernt: Sie bilden eine <b>Kreislinie</b> mit dem Radius ${r} m.`],
    ["In der Mitte einer geraden Straße wird eine Linie gemalt, die von beiden Rändern den gleichen Abstand hat. Was für eine Linie ist das?", 4, "Die Ränder sind zwei parallele Geraden, und die Linie mit gleichem Abstand von beiden ist die <b>Mittelparallele</b>."],
    [`Neben einem geraden Bahngleis sollen Bäume gepflanzt werden, jeder mit dem Abstand ${d} m vom Gleis. Wo können sie stehen?`, 3, `Sie können auf der einen oder auf der anderen Seite des Gleises stehen: auf <b>zwei parallelen Geraden</b> zum Gleis.`],
  ],
  lgp_n: ["Der Umkreismittelpunkt", "Der Inkreismittelpunkt", "Der Schwerpunkt", "Der Höhenschnittpunkt"],
  lgp: [
    ["Welcher Punkt eines Dreiecks ist von allen drei Eckpunkten gleich weit entfernt?", 0, "Er liegt auf allen drei Mittelsenkrechten und ist deshalb von den drei Eckpunkten gleich weit entfernt: der <b>Umkreismittelpunkt</b>."],
    ["Welcher Punkt eines Dreiecks hat von allen drei Seiten den gleichen Abstand?", 1, "Er liegt auf allen drei Winkelhalbierenden und hat deshalb von den drei Seiten den gleichen Abstand: der <b>Inkreismittelpunkt</b>."],
    ["In welchem Punkt schneiden sich die Seitenhalbierenden eines Dreiecks (von jedem Eckpunkt zum Mittelpunkt der gegenüberliegenden Seite)?", 2, "Die Seitenhalbierenden schneiden sich im <b>Schwerpunkt</b> des Dreiecks."],
    ["In welchem Punkt schneiden sich die drei Höhen eines Dreiecks?", 3, "Die Höhen (oder ihre Verlängerungen) schneiden sich im <b>Höhenschnittpunkt</b>."],
    ["In welchem Punkt schneiden sich die Mittelsenkrechten der drei Seiten eines Dreiecks?", 0, "Jeder Punkt einer Mittelsenkrechten ist von zwei Eckpunkten gleich weit entfernt. Ihr Schnittpunkt ist also von allen drei Eckpunkten gleich weit entfernt: der <b>Umkreismittelpunkt</b>."],
    ["In welchem Punkt schneiden sich die drei Winkelhalbierenden eines Dreiecks?", 1, "Jeder Punkt einer Winkelhalbierenden hat von zwei Seiten den gleichen Abstand. Ihr Schnittpunkt hat also von allen drei Seiten den gleichen Abstand: der <b>Inkreismittelpunkt</b>."],
  ],
  in_q: [
    c => `Ein Mittelpunktswinkel in einem Kreis ist ${c}° groß. Wie groß ist ein Umfangswinkel über demselben Bogen?`,
    i => `Ein Umfangswinkel in einem Kreis ist ${i}° groß. Wie groß ist der Mittelpunktswinkel über demselben Bogen?`,
    a => `AB ist ein Durchmesser eines Kreises, und C ist ein weiterer Punkt auf der Kreislinie. Der Winkel CAB ist ${a}° groß. Wie groß ist der Winkel CBA?`,
    a => `Alle vier Eckpunkte eines Vierecks liegen auf einem Kreis. Einer seiner Winkel ist ${a}° groß. Wie groß ist der gegenüberliegende Winkel?`,
  ],
  in_s: [
    (c, r) => `Der Umfangswinkel ist halb so groß wie der Mittelpunktswinkel: ${c}° : 2 = <b>${r}°</b>.`,
    (i, r) => `Der Mittelpunktswinkel ist doppelt so groß wie der Umfangswinkel: 2 · ${i}° = <b>${r}°</b>.`,
    (a, r) => `Nach dem Satz des Thales ist der Winkel bei C 90° groß. Die drei Winkel des Dreiecks ergeben zusammen 180°: CBA = 180° − 90° − ${a}° = <b>${r}°</b>.`,
    (a, r) => `Das Viereck ist ein Sehnenviereck. Gegenüberliegende Winkel ergeben zusammen 180°: 180° − ${a}° = <b>${r}°</b>.`,
  ],
  af_q: [
    L => `Ein regelmäßiges Sechseck hat die Seitenlänge ${L} cm. Berechne sein Apothema und seinen Flächeninhalt. (Runde auf Zehntel.)`,
    (b, h) => `Ein Fenster besteht aus einem Rechteck, ${b} dm breit und ${h} dm hoch, und einem Halbkreis darüber (sein Durchmesser ist die obere Seite des Rechtecks). Wie groß ist der Flächeninhalt des Fensters (in dm²)? (Runde auf Zehntel.)`,
  ],
  af_f: ["Apothema (cm)", "Flächeninhalt (cm²)"],
  af_s: [
    (L, m, L2, m2, a2, a, P, A) => `Im regelmäßigen Sechseck ist der Radius so lang wie die Seite, ${L} cm. Das Apothema ist eine Kathete im rechtwinkligen Dreieck mit dem Radius (${L} cm) als Hypotenuse und der halben Seite (${m} cm) als anderer Kathete: a = √(${L}² − ${m}²) = √(${L2} − ${m2}) = √${a2} ≈ ${a}, gerundet <b>${window.WA.H.dec(Math.round(Math.sqrt(a2) * 10) / 10)} cm</b>. Umfang: U = 6 · ${L} = ${P} cm. Flächeninhalt: U · a : 2 = ${P} · √${a2} : 2 ≈ <b>${A} cm²</b>.`,
    (b, h, bh, r, s, A) => `Rechteck: ${b} · ${h} = ${bh} dm². Halbkreis: Der Durchmesser ist ${b} dm, der Radius also ${r} dm: π · ${r}² : 2 ≈ ${s} dm². Zusammen: ${bh} + ${s} ≈ <b>${A} dm²</b>.`,
  ],
  tp_q: [
    (c, b, x) => `Ein gerades Förderband ist ${c} m lang und endet in ${b} m Höhe. Wie lang ist die waagerechte Strecke unter dem Band? Wie hoch ist das Band an der Stelle, die waagerecht ${x} m vom unteren Ende entfernt ist?`,
    (c, b, x) => `Ein ${c} m langes Seil ist straff von der Spitze eines ${b} m hohen Mastes zum Boden gespannt. Wie weit vom Fuß des Mastes ist es verankert? Wie hoch ist das Seil an der Stelle, die ${x} m von der Verankerung in Richtung Mast liegt?`,
  ],
  tp_f: ["Waagerecht (m)", "Höhe (m)"],
  tp_s: (c, b, d, a, x, h) => `Satz des Pythagoras: Die waagerechte Strecke ist √(${c}² − ${b}²) = √${d} = <b>${a} m</b> lang. Strahlensatz: Das kleine Dreieck (waagerecht ${x} m, Höhe h) und das große (waagerecht ${a} m, Höhe ${b} m) bilden eine Strahlensatzfigur, also ist h/${x} = ${b}/${a} und h = ${b} · ${x} : ${a} = <b>${h} m</b>.`,
});

// ── Abbildungen, Erdkugel, Körper ──
const ECK = ["", "", "", "Dreieck", "Quadrat", "Fünfeck", "Sechseck", "Siebeneck", "Achteck", "Neuneck", "Zehneck", "Elfeck", "Zwölfeck"];
const VIEL = ["", "", "", "Dreieck", "Viereck", "Fünfeck", "Sechseck", "Siebeneck", "Achteck", "Neuneck", "Zehneck"];
const REG = (w, pl) => (w === "Dreieck" ? (pl ? "gleichseitigen " : "gleichseitige ") : w === "Quadrat" ? "" : pl ? "regelmäßigen " : "regelmäßige ");   // pl: Dativ
const OST = s => String(s).replace(/E(?=$|,)/, "O");                 // «30° E» aus dem Code → «30° O» (Ost)
const gleich = (exakt, wert) => `${EQ(exakt)} ${wert}`;
Object.assign(S, {
  ve_q: (A, B) => `Berechne die Koordinaten und den Betrag des Vektors von A${pt(A)} nach B${pt(B)}.`,
  ve_f: "Betrag",
  ve_s: (bx, ax, by, ay, v, v1, v2, s, m) => `Koordinaten: Endpunkt minus Anfangspunkt, also (${bx} − ${ax}; ${by} − ${ay}) = <b>${vek(v)}</b>. Betrag nach dem Satz des Pythagoras: √(${v1}² + ${v2}²) = √${s} = <b>${m}</b>.`,
  ve2_q: (u, v) => `Zuerst wird um den Vektor ${vek(u)} verschoben, danach um den Vektor ${vek(v)}. Welcher Vektor ersetzt beide Verschiebungen?`,
  ve2_s: (u1, v1, u2, v2, r) => `Zwei Verschiebungen nacheinander ergeben eine Verschiebung um die Summe der Vektoren: (${u1} + ${v1}; ${u2} + ${v2}) = <b>${vek(r)}</b>.`,
  s2_q: [
    P => `Der Punkt P${pt(P)} wird an der Geraden y = x gespiegelt. Welche Koordinaten hat der Bildpunkt P′?`,
    (P, O) => `Der Punkt P${pt(P)} wird am Punkt O${pt(O)} gespiegelt. Welche Koordinaten hat der Bildpunkt P′?`,
  ],
  s2_s: [
    r => `Beim Spiegeln an der Geraden y = x werden die beiden Koordinaten vertauscht: <b>P′${pt(r)}</b>.`,
    (O, a, x, b, y, r, a2, b2) => `O${pt(O)} ist der Mittelpunkt der Strecke von P nach P′. Deshalb ist P′(2 · ${a} − ${x} | 2 · ${b} − ${y}), das heißt P′(${a2} − ${x} | ${b2} − ${y}), also <b>P′${pt(r)}</b>.`,
  ],
  or_fig: [["ein gleichseitiges Dreieck", 3], ["ein Quadrat", 4], ["ein regelmäßiges Fünfeck", 5], ["ein regelmäßiges Sechseck", 6], ["ein regelmäßiges Achteck", 8], ["ein regelmäßiges Zehneck", 10], ["ein regelmäßiges Zwölfeck", 12], ["ein Rechteck (das kein Quadrat ist)", 2], ["eine Raute (die kein Quadrat ist)", 2], ["ein regelmäßiger Stern mit fünf Zacken", 5], ["ein regelmäßiger Stern mit sechs Zacken", 6], ["ein regelmäßiges Neuneck", 9]],
  or_q: f => `Mit welcher Ordnung ist ${f} drehsymmetrisch? Und wie groß ist der kleinste Drehwinkel, bei dem die Figur mit sich selbst zur Deckung kommt?`,
  or_f: ["Ordnung", "Drehwinkel (°)"],
  or_s: (f, n, a) => `Bei einer vollen Drehung um den Mittelpunkt kommt ${f} ${n}-mal mit sich selbst zur Deckung. Die Ordnung ist <b>${n}</b>, und der kleinste Drehwinkel ist 360° : ${n} = <b>${a}°</b>.`,
  oc_q: (a, b, same) => `Zuerst wird um ${a}° gegen den Uhrzeigersinn gedreht, danach um ${b}° ${same ? "ebenfalls gegen den" : "im"} Uhrzeigersinn, beide Male um denselben Punkt. Um wie viel Grad dreht die eine Drehung, die beide ersetzt?`,
  oc_s: (a, b, same, t) => same ? `Zwei Drehungen um denselben Punkt ergeben eine Drehung um die Summe der Winkel: ${a}° + ${b}° = ${a + b > 360 ? `${a + b}°. Das ist eine volle Drehung und noch <b>${a + b - 360}°</b>` : `<b>${a + b}°</b>`}.` : `Die zweite Drehung geht in die andere Richtung, also subtrahieren wir: ${a}° − ${b}° = ${neg(t)}°. Beide zusammen sind eine Drehung um <b>${Math.abs(t)}°</b> ${t > 0 ? "gegen den" : "im"} Uhrzeigersinn.`,
  mo_n: ECK,
  mo_o: ["Ja", "Nein"],
  mo_q: [
    (n, f) => `Kann man die Ebene lückenlos und ohne Überlappung nur mit gleich großen ${REG(f, 1)}${noun(f, 2, "d")} auslegen?`,
    f => `Wie viele ${REG(f)}${noun(f, 2)} treffen in der regelmäßigen Parkettierung aus ${noun(f, 2, "d")} an jedem Eckpunkt zusammen?`,
    g => `An einem Eckpunkt einer Parkettierung treffen diese regelmäßigen Vielecke zusammen: ${g}. Es fehlt noch ein regelmäßiges Vieleck. Wie viele Ecken hat es?`,
  ],
  mo_s: [
    (n, a, ok, k) => { const w = (n - 2) * 180 / n, r = isInt(w * 100); return `Innenwinkel: (${n} − 2) · 180° : ${n} ${gleich(r, a)}°. An jedem Eckpunkt müssen die Winkel zusammen 360° ergeben: 360° : ${a}° ${gleich(isInt(360 / w * 100), k)}. ${ok ? `Das ist eine ganze Zahl: <b>Ja</b>, an jedem Eckpunkt treffen ${k} zusammen.` : "Das ist keine ganze Zahl: <b>Nein</b>, das geht nicht."}`; },
    (n, a, k) => `Jeder Innenwinkel ist ${a}° groß, und an jedem Eckpunkt müssen sie zusammen 360° ergeben: 360° : ${a}° = <b>${k}</b>.`,
    (s, sum, f, name, m) => `${/\+/.test(s) ? `Innenwinkel zusammen: ${s} = ${sum}°` : `Innenwinkel: ${sum}°`}. Es fehlen 360° − ${sum}° = ${f}°. So groß ist der Innenwinkel in einem ${name === "Dreieck" ? "gleichseitigen Dreieck" : name === "Quadrat" ? "Quadrat" : `regelmäßigen ${name}`}: <b>${m} Ecken</b>.`,
  ],

  ge_q: [
    (a, b) => `Zwei Städte liegen auf den Längen ${OST(a)} und ${OST(b)} (O = Ost, W = West). Wie viele Stunden beträgt der Unterschied der Sonnenzeit zwischen ihnen?`,
    (a, b) => `Zwei Orte liegen auf demselben Meridian auf den Breiten ${a} und ${b}. Wie weit sind sie ungefähr voneinander entfernt (in km)? (Rechne mit 1° ≈ 111 km.)`,
    c => `Ein Ort hat die Koordinaten ${OST(c)} (O = Ost, W = West). Auf welchen Halbkugeln liegt er?`,
    (h0, L) => `In Greenwich ist es ${h0}:00 Uhr (Sonnenzeit). Wie spät ist es nach der Sonnenzeit an einem Ort mit der Länge ${OST(L)} (O = Ost, W = West)? (Gib die Uhrzeit an, zum Beispiel 7 Uhr oder 19 Uhr.)`,
  ],
  ge_h: [
    (d, nm) => `${nm ? "Ein Ort liegt auf dem Äquator" : "Eine Stadt liegt auf dem Nullmeridian"}, der Unterschied ist also ${d}°. `,
    (a, b, nm) => `Sie liegen auf verschiedenen Seiten ${nm ? "des Äquators" : "des Nullmeridians"}, also addieren wir: ${a}° + ${b}° = ${a + b}°. `,
    (a, b, nm) => `Sie liegen auf derselben Seite ${nm ? "des Äquators" : "des Nullmeridians"}, also subtrahieren wir: ${a}° − ${b}° = ${a - b}°. `,
  ],
  ge_o: ["Nord- und Westhalbkugel", "Nord- und Osthalbkugel", "Süd- und Westhalbkugel", "Süd- und Osthalbkugel"],
  // Uhrzeit als Text: «14», «14 Uhr», «14:00», «14.00 Uhr», «07:00»; Mitternacht auch «24 Uhr»
  ge_ans: h => ({ kind: "text", ans: [`${h} Uhr`, ...(h ? [h] : [0, 24]).flatMap(x => { const l = [String(x), ...(x < 10 ? ["0" + x] : [])]; return l.flatMap(y => [y, `${y} Uhr`, `${y}:00`, `${y}:00 Uhr`, `${y}.00`, `${y}.00 Uhr`]); }), ...(h ? [] : ["Mitternacht"]), ...(h === 12 ? ["Mittag"] : [])].filter((x, i, a) => a.indexOf(x) === i) }),
  ge_s: [
    (d, h) => `Die Erde dreht sich in 24 Stunden um 360°, das sind 15° pro Stunde. ${d}° : 15° = ${h}, also <b>${qty(h, "Stunde")}</b>.`,
    (d, k) => `Der Breitenunterschied ist ${d}°. Entfernung: ${d} · 111 km = <b>${k} km</b>.`,
    ok => `Die Breite zeigt, ob der Ort nördlich (N) oder südlich (S) des Äquators liegt. Die Länge zeigt, ob er östlich (O) oder westlich (W) des Nullmeridians von Greenwich liegt: <b>${ok}</b>.`,
    (L, n, e, h0, h) => { const t = h0 + (e ? n : -n); return `${L}° : 15° = ${n}, der Ort liegt also ${n === 1 ? "eine Zeitzone" : `${n} Zeitzonen`} ${e ? "östlich" : "westlich"} von Greenwich. ${e ? "Im Osten geht die Sonne früher auf, dort ist es schon später" : "Im Westen geht die Sonne später auf, dort ist es noch früher"}: ${h0} ${e ? "+" : "−"} ${n} = ${neg(t)}${t !== h ? `, das ist ${h} Uhr am ${t > 23 ? "nächsten" : "vorigen"} Tag` : ""}. Es ist <b>${h} Uhr</b>.`; },
  ],
  ph_sol: [
    [[[4, 3]], 3, "ein Tetraeder"], [[[6, 4]], 3, "ein Würfel"], [[[8, 3]], 4, "ein Oktaeder"], [[[12, 5]], 3, "ein Dodekaeder"], [[[20, 3]], 5, "ein Ikosaeder"],
    [[[12, 5], [20, 6]], 3, "ein abgestumpftes Ikosaeder, die Form eines Fußballs"], [[[8, 3], [6, 4]], 4, "ein Kuboktaeder"], [[[2, 6], [6, 4]], 3, "ein sechsseitiges Prisma"],
    [[[2, 5], [5, 4]], 3, "ein fünfseitiges Prisma"], [[[8, 6], [6, 4]], 3, "ein abgestumpftes Oktaeder"],
  ],
  ph_c: (c, n) => `${c} ${["", "", "", "dreieckige", "quadratische", "fünfeckige", "sechseckige"][n]} Flächen`,
  ph_and: l => l.length > 1 ? `${l[0].replace(" Flächen", "")} und ${l[1]}` : l[0],
  pe_n: ["ein Tetraeder", "ein Oktaeder", "ein Dodekaeder", "ein Ikosaeder"],
  ph_q: (f, k) => `Ein Polyeder hat ${f}, und an jeder Ecke treffen ${k} Flächen zusammen. Wie viele Kanten und wie viele Ecken hat es?`,
  ph_f: ["Kanten", "Ecken"],
  ph_s: (l, L, A, k, V, C, name) => `Alle Flächen zusammen haben ${l} = ${L} Seiten. Jede Kante gehört zu 2 Flächen: K = ${L} : 2 = <b>${A}</b>. An jeder Ecke treffen ${k} Flächen zusammen: E = ${L} : ${k} = <b>${V}</b>. Probe mit der eulerschen Formel: E + F = ${V} + ${C} = ${C + V} und K + 2 = ${A} + 2 = ${A + 2}. ✓ (Es ist ${name}.)`,
  ph_pr: n => `ein Prisma mit einem ${VIEL[n]} als Grundfläche`,
  ph_py: n => `eine Pyramide mit einem ${VIEL[n]} als Grundfläche`,
  pe_q: [
    (C, V, A) => `Ein Polyeder hat ${V} Ecken und ${A} Kanten. Wie viele Flächen hat es?`,
    (C, V, A) => `Ein Polyeder hat ${C} Flächen und ${A} Kanten. Wie viele Ecken hat es?`,
    (C, V, A) => `Ein Polyeder hat ${C} Flächen und ${V} Ecken. Wie viele Kanten hat es?`,
  ],
  pe_s: [
    (C, V, A, n) => `Eulersche Formel: E + F = K + 2, also ${V} + F = ${A} + 2 und F = ${A + 2} − ${V} = <b>${C}</b>. (Es könnte ${n} sein.)`,
    (C, V, A, n) => `Eulersche Formel: E + F = K + 2, also E + ${C} = ${A} + 2 und E = ${A + 2} − ${C} = <b>${V}</b>. (Es könnte ${n} sein.)`,
    (C, V, A, n) => `Eulersche Formel: E + F = K + 2, also ${V} + ${C} = K + 2 und K = ${C + V} − 2 = <b>${A}</b>. (Es könnte ${n} sein.)`,
  ],
  pa_n: ["Tetraeder", "Oktaeder", "Ikosaeder"],
  pa_q3: (n, L) => `Alle Kanten eines regelmäßigen ${n}s sind ${L} cm lang. Wie groß ist seine Oberfläche (in cm²)? (Runde auf Zehntel.)`,
  pa_s3: (L, m, h, a1, n, A) => `Jede Fläche ist ein gleichseitiges Dreieck mit der Seitenlänge ${L} cm. Seine Höhe nach dem Satz des Pythagoras: √(${L}² − ${m}²) ≈ ${h} cm. Flächeninhalt eines Dreiecks: ${L} · ${h} : 2 ≈ ${a1} cm². Es sind ${n} Flächen: ${n} · ${a1} ≈ <b>${A} cm²</b> (mit den ungerundeten Werten gerechnet).`,
  cp_q: [
    (L, h) => `Eine Pyramide mit quadratischer Grundfläche hat die Seitenlänge ${L} cm und die Höhe ${h} cm. Berechne die Höhe a′ einer Seitenfläche und die Oberfläche der Pyramide.`,
    (L, h) => `Eine Pyramide mit quadratischer Grundfläche hat die Seitenlänge ${L} cm und die Höhe ${h} cm. Sie wird in halber Höhe parallel zur Grundfläche durchgeschnitten. Welches Volumen hat der Pyramidenstumpf, der unten übrig bleibt (in cm³)?`,
    (r, h) => `Ein Kegel hat den Radius ${r} cm und die Höhe ${h} cm. Berechne seine Mantellinie s und seine Mantelfläche. (Runde die Mantelfläche auf Zehntel.)`,
    (r, g) => `Der Mantel eines Kegels mit dem Radius ${r} cm und der Mantellinie ${g} cm wird abgerollt. Wie viel Grad hat der Winkel des Kreisausschnitts, der dabei entsteht?`,
  ],
  cp_f: ["Höhe a′ (cm)", "Oberfläche (cm²)", "Mantellinie s (cm)", "Mantelfläche (cm²)"],
  cp_s: [
    (h, k, s, a, P, AL, AB, AT) => `a′ ist die Hypotenuse eines rechtwinkligen Dreiecks. Seine Katheten sind die Höhe der Pyramide (${h} cm) und die halbe Seite (${k} cm): a′ = √(${h}² + ${k}²) = √${s} = <b>${a} cm</b>. Mantelfläche: M = U · a′ : 2 = ${P} · ${a} : 2 = ${AL} cm². Grundfläche: G = ${AB} cm². Oberfläche: O = ${AL} + ${AB} = <b>${AT} cm²</b>.`,
    (L, h, Vg, l, hh, Vp, Vt) => `Der Pyramidenstumpf ist die große Pyramide ohne die kleine. Nach dem Strahlensatz hat die kleine die halbe Höhe und die halbe Seitenlänge. Große: ${L}² · ${h} : 3 = ${Vg} cm³. Kleine: ${l}² · ${hh} : 3 = ${Vp} cm³. Pyramidenstumpf: ${Vg} − ${Vp} = <b>${Vt} cm³</b>.`,
    (h, r, s, g, rg, AL) => `Mantellinie nach dem Satz des Pythagoras (mit Höhe und Radius): s = √(${h}² + ${r}²) = √${s} = <b>${g} cm</b>. Mantelfläche: M = π · r · s = π · ${r} · ${g} = ${rg}π ≈ <b>${AL} cm²</b>.`,
    (r, g, r2, g2, f, a) => `Der Bogen des Kreisausschnitts ist so lang wie der Umfang der Grundfläche: 2π · ${r} = ${r2}π. Der ganze Kreis mit dem Radius ${g} cm hat den Umfang ${g2}π. Der Kreisausschnitt ist also ${chain([`${r2}/${g2}`, f])} des Kreises: 360° · ${f} = <b>${a}°</b>.`,
  ],
});

// ── Statistik ──
const SMB = { x2: "x<sub>i</sub>² · H<sub>i</sub>", x1: "x<sub>i</sub> · H<sub>i</sub>" };
const gvTable = (h, xs, fs) => `<table style="border-collapse:collapse;margin:8px 0"><tr><th ${TBL}>${h}</th>${xs.map(v => `<td ${TBL}>${v}</td>`).join("")}</tr><tr><th ${TBL}>H<sub>i</sub></th>${fs.map(f => `<td ${TBL}>${f}</td>`).join("")}</tr></table>`;
Object.assign(S, {
  ds_q: d => `Berechne den Mittelwert, die Varianz und die Standardabweichung der Daten: ${semi(d)}. (Runde Varianz und Standardabweichung auf Hundertstel.)`,
  ds_f: ["Mittelwert", "Varianz", "Standardabweichung"],
  ds_s: (m, sq, n, v, s, sum, tot, sqs, ssq, exact) => { const w = Math.sqrt(ssq / n); return `Mittelwert: x̄ = (${sum}) : ${n} = ${tot} : ${n} = <b>${m}</b>. Quadrate der Abweichungen: ${sq}. Ihre Summe ist ${ssq}. Varianz: s² = ${ssq} : ${n} ${EQ(isInt(ssq / n * 100))} <b>${v}</b>. Standardabweichung: s = √(${ssq} : ${n}) ${EQ(isInt(w * 100))} <b>${s}</b>.`; },
  cv_q: (d, s) => `Die Daten ${semi(d)} haben die Standardabweichung ${s}. Berechne den Variationskoeffizienten in Prozent. (Runde auf Zehntel.)`,
  cv_s: (s, m, cv) => `Der Mittelwert ist x̄ = ${m}. Variationskoeffizient: V = s/x̄ = ${s}/${m} ${EQ(isInt(nu(s) / m * 1000))} <b>${cv} %</b>.`,
  dt2_q: t => `Berechne den Mittelwert, die Varianz und die Standardabweichung der Daten in dieser Tabelle. (Runde auf Hundertstel.)${t}`,
  dt2_s: (xf, sx, N, m, x2f, sx2, a, b, v, s) => {
    const q = sx2 / N, mm = sx / N, vv = q - mm * mm;
    return `N = ${N}. Mittelwert: x̄ = (${xf}) : ${N} = ${sx} : ${N} = <b>${m}</b>. Für die Varianz rechnen wir „Mittelwert der Quadrate minus Quadrat des Mittelwerts“: Σ ${SMB.x2} = ${x2f} = ${sx2}, ${sx2} : ${N} ${EQ(isInt(q * 1e4))} ${a} und x̄² = ${b}. Varianz: s² = ${a} − ${b} ${EQ(isInt(q * 1e4) && isInt(vv * 100))} <b>${v}</b>. Standardabweichung: s = √(s²) ${EQ(isInt(vv * 100) && isInt(Math.sqrt(vv) * 100))} <b>${s}</b>.`;
  },
  ft_table: (vals, fs) => gvTable("x<sub>i</sub>", vals, fs),
  ag_table: (cls, fs) => gvTable("Klasse", cls, fs),
  ag_q: [
    t => `Berechne den Mittelwert dieser Daten, die in Klassen eingeteilt sind. (Runde auf Hundertstel.)${t}`,
    t => `Wie heißt die Modalklasse dieser Daten?${t}`,
    t => `Wie heißt die Medianklasse dieser Daten?${t}`,
    t => `Wie groß ist der Median der Daten in dieser Tabelle?${t}`,
  ],
  ag_s: [
    (mk, xf, sx, N, m) => `Für jede Klasse rechnen wir mit der Klassenmitte: ${semi(mk)}. Σ ${SMB.x1} = ${xf} = ${sx} und N = ${N}. Mittelwert: ${sx} : ${N} ${EQ(isInt(nu(sx) / N * 100))} <b>${m}</b>.`,
    (c, f) => `Die Modalklasse ist die Klasse mit der größten Häufigkeit: <b>${c}</b> mit ${f} Daten.`,
    (N, h, acc, c) => `Die Hälfte von ${N} ist ${h}. Die kumulierten Häufigkeiten sind ${semi(acc)}. Zum ersten Mal wird ${h} in der Klasse <b>${c}</b> erreicht: Das ist die Medianklasse.`,
    (N, h, acc, ent, pos, me) => `N = ${N}, die Hälfte ist ${h}. Die kumulierten Häufigkeiten sind ${semi(acc)}. ${ent ? `${h} ist eine ganze Zahl, also ist der Median der Mittelwert aus dem ${pos}. und dem ${pos + 1}. Wert` : `In der Mitte liegt der ${Math.ceil(pos)}. Wert`}: Median = <b>${me}</b>.`,
  ],
  // [Satz mit den drei Anzahlen, Namen der Felder, wer ausgewählt wird]
  mu_ctx: [
    [N => `Eine Schule hat ${N[0]} Schülerinnen und Schüler in den Klassen 5–7, ${N[1]} in den Klassen 8–10 und ${N[2]} in der Oberstufe.`, ["Klassen 5–7", "Klassen 8–10", "Oberstufe"], "Schülerinnen und Schülern"],
    [N => `Ein Sportverein hat als Mitglieder ${N[0]} Kinder, ${N[1]} Jugendliche und ${N[2]} Erwachsene.`, ["Kinder", "Jugendliche", "Erwachsene"], "Mitgliedern"],
    [N => `In einer Firma arbeiten ${N[0]} Personen in der Produktion, ${N[1]} im Büro und ${N[2]} im Verkauf.`, ["Produktion", "Büro", "Verkauf"], "Beschäftigten"],
  ],
  mu_q: (g, N, names, n, u) => `${g(N)} Es soll eine proportional geschichtete Stichprobe mit ${n} ${u} gezogen werden. Wie viele muss man aus jeder Gruppe auswählen?`,
  mu_s: (sum, T, names, N, ps, m, n) => `Zusammen: ${sum} = ${T}. Jede Gruppe hat in der Stichprobe denselben Anteil wie in der Grundgesamtheit. ${names.map((nm, i) => `${nm}: ${N[i]}/${T} = ${ps[i]} und ${ps[i]} · ${n} = <b>${m[i]}</b>`).join("; ")}. Probe: ${m.join(" + ")} = ${n}. ✓`,
  sesgo_q: q => `${q} Ist diese Stichprobe verzerrt?`,
  sesgo_o: ["Ja, sie ist verzerrt", "Nein, das ist eine gute Stichprobe"],
  sesgo: [
    ["Man möchte wissen, wie gut das Essen in der Mensa schmeckt, und fragt nur die, die sich einen Nachschlag holen.", 1, "<b>Ja</b>: Wer sich einen Nachschlag holt, mag das Essen besonders gern. Die Stichprobe steht nicht für alle."],
    ["Man möchte die mittlere Körpergröße an einer Schule schätzen und misst nur die Kinder der Klasse 5.", 1, "<b>Ja</b>: In der Klasse 5 sind die Jüngsten und Kleinsten. Sie stehen nicht für die ganze Schule."],
    ["Man möchte wissen, wie viele Menschen Bus und Bahn benutzen, und befragt Personen, die aus einem Parkhaus kommen.", 1, "<b>Ja</b>: Wer aus einem Parkhaus kommt, ist mit dem Auto gefahren. Fahrgäste von Bus und Bahn kommen kaum vor."],
    ["Eine Influencerin fragt in ihrer Story: „Gefällt dir mein neues Parfüm?“ 92 % antworten mit Ja.", 1, "<b>Ja</b>: Es antworten nur Menschen, die ihr folgen, und von ihnen nur die, die Lust zum Abstimmen haben."],
    ["Man möchte wissen, wie lange die Schülerinnen und Schüler einer Schule schlafen, und lost aus der Liste der ganzen Schule 60 von ihnen aus.", 0, "<b>Nein</b>: Das ist eine einfache Zufallsstichprobe. Alle haben dieselbe Chance, ausgelost zu werden."],
    ["Man möchte wissen, welchen Sport die Menschen in einem Stadtteil am liebsten mögen, und fragt nach einem Fußballspiel am Ausgang des Stadions.", 1, "<b>Ja</b>: Nach einem Fußballspiel trifft man am Stadion fast nur Fußballfans."],
    ["Man möchte die Meinung zu einem Park erfahren und wählt aus der Adressliste des Stadtteils jede 20. Wohnung aus; die erste wird ausgelost.", 0, "<b>Nein</b>: Das ist eine systematische Stichprobe aus einer vollständigen Liste. Keine Gruppe wird bevorzugt."],
    ["Man möchte schätzen, wie viele Stunden die Schülerinnen und Schüler einer Schule für Hausaufgaben brauchen, und fragt die halbe Klasse 9a.", 1, "<b>Ja</b>: Eine einzige Klasse steht nicht für alle Klassenstufen der Schule."],
    ["An einer Schule sind 60 % in den Klassen 5–10 und 40 % in der Oberstufe. Man lost 30 Personen aus den Klassen 5–10 und 20 aus der Oberstufe aus.", 0, "<b>Nein</b>: Das ist eine proportional geschichtete Stichprobe. Jede Gruppe ist so stark vertreten, wie es ihrer Größe entspricht."],
  ],
  cu_me: "Median",
  cu_q: d => `Berechne die Quartile Q<sub>1</sub> und Q<sub>3</sub> und den Median der Daten: ${semi(d)}.`,
  cq_pos: (name, frac, n, pos, ip, ent, v) => `${name}: ${{ "1/4": `${n}/4`, "1/2": `${n}/2`, "3/4": `3 · ${n}/4` }[frac]} = ${pos}, ${ent ? `eine ganze Zahl → Mittelwert aus dem ${ip}. und dem ${ip + 1}. Wert` : `keine ganze Zahl → der ${ip}. Wert`}: <b>${v}</b>.`,
  at_q: d => `Gibt es unter den Daten ${semi(d)} einen Ausreißer? Wenn ja, gib ihn an; wenn nein, schreibe 0.`,
  at_s: (d, n, steps, q1, q3, ric, k, lo, hi, out) => `Geordnet (N = ${n}): ${semi(d)}. ${steps} Quartilsabstand: QA = Q<sub>3</sub> − Q<sub>1</sub> = ${q3} − ${q1} = ${ric} und 1,5 · QA = ${k}. Grenzen: ${q1} − ${k} = ${lo} und ${q3} + ${k} = ${hi}. ${out !== undefined ? `Der Wert ${out} liegt außerhalb dieser Grenzen: <b>${out} ist ein Ausreißer</b>.` : "Alle Werte liegen innerhalb dieser Grenzen: Es gibt <b>keinen Ausreißer</b> (Antwort: 0)."}`,
  cu_s: (d, n, steps) => `Geordnet (N = ${n}): ${semi(d)}. ${steps}`,
  ri_q2: d => `Berechne den Quartilsabstand QA = Q<sub>3</sub> − Q<sub>1</sub> der Daten: ${semi(d)}.`,
  ri_s2: (d, n, steps, q1, q3, r) => `Geordnet (N = ${n}): ${semi(d)}. ${steps} Quartilsabstand: QA = Q<sub>3</sub> − Q<sub>1</sub> = ${q3} − ${q1} = <b>${r}</b>. So breit ist die Box im Boxplot.`,
});

// ── Wahrscheinlichkeit ──
const WS = "Wie groß ist die Wahrscheinlichkeit";
Object.assign(S, {
  pc_q: [
    s => `Zwei Würfel werden geworfen, und die Augenzahlen werden addiert. ${WS}, dass die Augensumme ${s} ist?`,
    (dado, n) => dado ? `Ein Würfel wird ${n}-mal geworfen. ${WS}, mindestens eine 6 zu werfen?` : `${DE.cap(DE.some(n, "Münze"))} werden geworfen. ${WS}, dass mindestens einmal Kopf fällt?`,
    j => `Drei Münzen werden geworfen. ${WS}, dass genau ${["", "einmal", "zweimal", "dreimal"][j]} Kopf fällt?`,
    (ev, cara) => `Ein Würfel und eine Münze werden geworfen. ${WS}, ${ev} zu würfeln und ${cara ? "Kopf" : "Zahl"} zu werfen?`,
  ],
  pc_ev: [["eine 4", 1], ["eine 6", 1], ["eine gerade Zahl", 3], ["eine durch 3 teilbare Zahl", 2], ["eine Zahl größer als 4", 2], ["eine Zahl kleiner als 5", 4], ["eine ungerade Zahl", 3], ["eine 1 oder eine 2", 2]],
  pc_s: [
    (s, f, v, cs) => `Es gibt 6 · 6 = 36 gleich wahrscheinliche Ergebnisse. ${f === 1 ? `Nur ein Ergebnis hat die Summe ${s}: ${semi(cs[0])}` : `Die Summe ${s} haben ${f} Ergebnisse: ${und(cs.map(semi))}`}. P(Summe ${s}) = ${fin(`${f}/36`, v)}.`,
    (dado, n, num, den, v) => dado ? `Einfacher geht es mit dem Gegenereignis „keine 6“. Bei jedem Wurf hat „keine 6“ die Wahrscheinlichkeit 5/6, und die Würfe beeinflussen sich nicht: (5/6)<sup>${n}</sup> = ${num}/${den}. Also ist P(mindestens eine 6) = 1 − ${num}/${den} = ${fin(`${den - num}/${den}`, v)}.` : `Einfacher geht es mit dem Gegenereignis „nie Kopf“ (immer Zahl): (1/2)<sup>${n}</sup> = 1/${den}. Also ist P(mindestens einmal Kopf) = 1 − 1/${den} = ${fin(`${den - 1}/${den}`, v)}.`,
    (j, c, v) => `Es gibt 2 · 2 · 2 = 8 gleich wahrscheinliche Ergebnisse. ${["", "Genau einmal Kopf haben 3 davon: KZZ, ZKZ und ZZK", "Genau zweimal Kopf haben 3 davon: KKZ, KZK und ZKK", "Dreimal Kopf hat nur eines davon: KKK"][j]}. Die Wahrscheinlichkeit ist ${fin(`${c}/8`, v)}.`,
    (ev, cara, c, v) => `Würfel und Münze beeinflussen sich nicht, also multiplizieren wir. P(${ev}) = ${c}/6 und P(${cara ? "Kopf" : "Zahl"}) = 1/2, zusammen ${c}/6 · 1/2 = ${fin(`${c}/12`, v)}.`,
  ],
  ar_q: (r, b, rep, k) => `In einer Urne sind ${r} rote und ${b} blaue Kugeln. Es werden nacheinander zwei Kugeln gezogen, ${rep ? "mit Zurücklegen (die erste kommt vor dem zweiten Zug wieder in die Urne)" : "ohne Zurücklegen"}. ${WS}, dass ${["beide rot sind", "eine rot und eine blau ist", "mindestens eine rot ist"][k]}?`,
  ar_s0r: (r, t, v, raw) => `Mit Zurücklegen ändert sich der Inhalt der Urne nicht: P(RR) = ${r}/${t} · ${r}/${t} = ${fin(raw, v)}.`,
  ar_s0: (r, t, v, raw) => `Ohne Zurücklegen ist beim zweiten Zug eine rote Kugel weniger in der Urne: P(RR) = ${r}/${t} · ${r - 1}/${t - 1} = ${fin(raw, v)}.`,
  ar_s1r: (r, b, t, v, one, raw) => `Zwei Pfade des Baumdiagramms passen: rot–blau und blau–rot. Entlang eines Pfades multiplizieren wir, dann addieren wir die Pfade: P(RB) + P(BR) = ${r}/${t} · ${b}/${t} + ${b}/${t} · ${r}/${t} = ${one} + ${one} = ${fin(raw, v)}.`,
  ar_s1: (r, b, t, v, one, raw) => `Zwei Pfade des Baumdiagramms passen: rot–blau und blau–rot. Entlang eines Pfades multiplizieren wir, dann addieren wir die Pfade: P(RB) + P(BR) = ${r}/${t} · ${b}/${t - 1} + ${b}/${t} · ${r}/${t - 1} = ${one} + ${one} = ${fin(raw, v)}.`,
  ar_s2: (b, t, rep, aa, raw, v) => `Einfacher geht es mit dem Gegenereignis „beide blau“: P(BB) = ${b}/${t} · ${rep ? b : b - 1}/${rep ? t : t - 1} = ${aa}. Also ist P(mindestens eine rote) = 1 − ${aa} = ${fin(raw, v)}.`,
  // [Satz mit der Quote, die vier Fragen]
  ad_ctx: [
    [p => `Eine Basketballspielerin trifft bei ${p} % ihrer Freiwürfe. Sie wirft zweimal.`, ["sie genau einmal trifft", "sie mindestens einmal trifft", "sie beide Male danebenwirft", "sie beide Male trifft"]],
    [p => `Ein Fußballspieler verwandelt ${p} % seiner Elfmeter. Er schießt zwei Elfmeter.`, ["er genau einen verwandelt", "er mindestens einen verwandelt", "er keinen verwandelt", "er beide verwandelt"]],
    [p => `Bei einer Tennisspielerin landen ${p} % ihrer ersten Aufschläge im Feld. Wir betrachten zwei davon.`, ["genau einer im Feld landet", "mindestens einer im Feld landet", "keiner im Feld landet", "beide im Feld landen"]],
  ],
  ad_q: (who, what, p, k) => `${who(p)} ${WS}, dass ${what[k]}? (Gib sie als Dezimalzahl an.)`,
  ad_s: [
    (p, q, pp, pq, qq, a) => `Baumdiagramm mit zwei Stufen: Treffer T (${p}) oder Fehlversuch F (${q}). Zu „genau einmal“ gehören die Pfade TF und FT: P(TF) + P(FT) = ${p} · ${q} + ${q} · ${p} = ${pq} + ${pq} = <b>${a}</b>.`,
    (p, q, pp, pq, qq, a) => `Einfacher geht es mit dem Gegenereignis „zwei Fehlversuche“: P(FF) = ${q} · ${q} = ${qq}. Also ist P(mindestens ein Treffer) = 1 − ${qq} = <b>${a}</b>.`,
    (p, q, pp, pq, qq, a) => `Das sind zwei Fehlversuche. Entlang des Pfades FF multiplizieren wir: P(FF) = ${q} · ${q} = <b>${a}</b>.`,
    (p, q, pp, pq, qq, a) => `Das sind zwei Treffer. Entlang des Pfades TT multiplizieren wir: P(TT) = ${p} · ${p} = <b>${a}</b>.`,
  ],
  // [Text, Äste, (nur Maschinen) Teiler: 1–9 % statt 10–90 % defekte Teile; Gancho in m9.pb.total]
  pt_ctx: [
    [(a, y, z) => `An ${a} % der Tage regnet es. Bei Regen kommt der Bus mit einer Wahrscheinlichkeit von ${y} % zu spät, sonst mit einer Wahrscheinlichkeit von ${z} %. ${WS}, dass der Bus an einem beliebigen Tag zu spät kommt?`, ["Regen", "kein Regen", "zu spät"]],
    [(a, y, z) => `An einer Schule kommen ${a} % der Schülerinnen und Schüler mit dem Fahrrad. Von ihnen sind ${y} % vor 7:45 Uhr da, von den anderen ${z} %. ${WS}, dass eine zufällig ausgewählte Person vor 7:45 Uhr da ist?`, ["mit dem Fahrrad", "ohne Fahrrad", "vor 7:45 Uhr"]],
    [(a, y, z) => `In einer Fabrik stellt Maschine A ${a} % der Teile her und Maschine B den Rest. Von den Teilen der Maschine A sind ${y} % defekt, von denen der Maschine B ${z} %. ${WS}, dass ein zufällig ausgewähltes Teil defekt ist?`, ["Maschine A", "Maschine B", "defekt"], 10],
  ],
  pt_q: (f, a, y, z) => `${f(a, y, z)} (Gib sie als Dezimalzahl an.)`,
  pt_s: (ev, a, y, pa, a2, z, pb, t) => `Das Baumdiagramm verzweigt sich zuerst in „${ev[0]}“ (${a}) und „${ev[1]}“ (${a2}), danach jeweils in „${ev[2]}“ und das Gegenteil. Zwei Pfade enden bei „${ev[2]}“: ${a} · ${y} = ${pa} und ${a2} · ${z} = ${pb}. Wir addieren die Pfade: ${pa} + ${pb} = <b>${t}</b>.`,
  un_q: (N, a, b) => `Aus den Zahlen von 1 bis ${N} wird zufällig eine gezogen. A ist das Ereignis „durch ${a} teilbar“, B ist das Ereignis „durch ${b} teilbar“. Berechne P(A ∪ B), die Wahrscheinlichkeit, dass die Zahl durch ${a} oder durch ${b} teilbar ist.`,
  un_s: (N, a, b, nA, nB, both, l, raw, v) => `P(A) = ${nA}/${N} und P(B) = ${nB}/${N}. Zahlen, die durch beide teilbar sind (also durch ${l}), wären doppelt gezählt: A ∩ B = {${both.join("; ")}}, P(A ∩ B) = ${both.length}/${N}. P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = (${nA} + ${nB} − ${both.length})/${N} = ${fin(raw, v)}.`,
  un_deck: 52,
  un_bar: [["Herz", 13, "eine Bildkarte", 12, 3], ["Karo", 13, "ein Ass", 4, 1], ["Pik", 13, "eine 7", 4, 1], ["eine Bildkarte", 12, "ein Ass", 4, 0], ["Kreuz", 13, "ein König", 4, 1], ["ein Ass", 4, "eine 7", 4, 0], ["Herz", 13, "ein Bube", 4, 1]],
  ub_q: (x, y) => `Aus einem Kartenspiel mit 52 Karten wird eine Karte gezogen. (Es gibt 4 Farben mit je 13 Karten; Bildkarten sind Bube, Dame und König.) ${WS}, dass die Karte ${x} oder ${y} ist?`,
  ub_s: (x, nx, y, ny, nxy, raw, v) => { const n = s => s.replace(/^eine? /, ""); return `P(${n(x)}) = ${nx}/52 und P(${n(y)}) = ${ny}/52. ${nxy ? `${nxy === 1 ? "Eine Karte ist" : `${nxy} Karten sind`} beides zugleich und ${nxy === 1 ? "darf" : "dürfen"} nicht doppelt gezählt werden: ${nx}/52 + ${ny}/52 − ${nxy}/52 = ${fin(raw, v)}.` : `Die Ereignisse sind unvereinbar (keine Karte ist beides zugleich): ${nx}/52 + ${ny}/52 = ${fin(raw, v)}.`}`; },
  co_table: (a, b, c, d) => {
    const row = (h, xs, t) => `<tr><th ${TBL}>${h}</th>${xs.map(x => `<${t} ${TBL}>${x}</${t}>`).join("")}</tr>`;
    return `<table style="border-collapse:collapse;margin:8px 0">${row("", ["Treibt Sport", "Treibt keinen Sport", "Gesamt"], "th")}${row("Jungen", [a, b, a + b], "td")}${row("Mädchen", [c, d, c + d], "td")}${row("Gesamt", [a + c, b + d, a + b + c + d], "td")}</table>`;
  },
  co_q: [
    t => `An einer Schule wurden Jungen und Mädchen gefragt, ob sie Sport treiben:${t}Aus allen, die Sport treiben, wird eine Person ausgelost. ${WS}, dass es ein Junge ist?`,
    t => `An einer Schule wurden Jungen und Mädchen gefragt, ob sie Sport treiben:${t}Aus allen Jungen wird einer ausgelost. ${WS}, dass er Sport treibt?`,
    t => `An einer Schule wurden Jungen und Mädchen gefragt, ob sie Sport treiben:${t}Aus allen, die keinen Sport treiben, wird eine Person ausgelost. ${WS}, dass es ein Mädchen ist?`,
  ],
  co_s: [
    (a, n, v) => `Es zählen nur die ${n}, die Sport treiben. Davon sind ${a} Jungen: P<sub>Sport</sub>(Junge) = ${fin(`${a}/${n}`, v)}.`,
    (a, n, v) => `Es zählen nur die ${n} Jungen. Davon treiben ${a} Sport: P<sub>Junge</sub>(Sport) = ${fin(`${a}/${n}`, v)}.`,
    (a, n, v) => `Es zählen nur die ${n}, die keinen Sport treiben. Davon sind ${a} Mädchen: P<sub>kein Sport</sub>(Mädchen) = ${fin(`${a}/${n}`, v)}.`,
  ],
});
DE.wrap(S);
})();
