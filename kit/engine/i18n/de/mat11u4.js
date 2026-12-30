/* WikiAula — Texte von gen/mat11u4.js (Mathematik, Klasse 11, Kapitel 4: Trigonometrie), auf Deutsch.
   Teilweise: nur die Schlüssel der Generatoren, die Klasse 10 zitiert (m11.tr.radianes, tr.area);
   die übrigen kommen mit Klasse 11, in einem eigenen Object.assign darunter. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m11 = G.m11 || {};
const DE = window.WA.I18N.de.gram;
const nk = (s, n) => { const [a, b] = String(s).split(","); return a + "," + (b || "").padEnd(n, "0"); };   // gerundeter Wert mit n Nachkommastellen: 36,6 → 36,60 (wie in mat10.js)
const T = {
  tr_rad_q: d => `Gib <b>${d}°</b> im Bogenmaß an (als Vielfaches von π).`,
  tr_rad_s: (d, r) => `180° sind π rad, also ist ${d}° = ${d} · π/180 = <b>${r} rad</b>.`,
  tr_deg_q: r => `Gib <b>${r} rad</b> in Grad an.`,
  tr_deg_s: (r, d) => `π rad sind 180°, also: ${r} · 180°/π = <b>${d}°</b>.`,
  tr_hint_pi: "Schreibe pi für π, zum Beispiel 2pi/3.",
  tr_round: " (Runde auf Hundertstel.)",
  tr_deg_s2: (r, d) => r === "1" ? `π rad sind 180°, also ist 1 rad = 180°/π ≈ <b>${nk(d, 2)}°</b>.` : `π rad sind 180°, also ist 1 rad = 180°/π ≈ 57,3°. Damit ist ${r} rad = ${r} · 180°/π ≈ <b>${nk(d, 2)}°</b>.`,
  tr_rad_q2: g => `Gib <b>${g}°</b> im Bogenmaß als Dezimalzahl an. (Runde auf Hundertstel.)`,
  tr_rad_s2: (g, r) => `180° sind π rad, also ist ${g}° = ${g} · π/180 ≈ <b>${nk(r, 2)} rad</b>.`,
  tr_tri_q: (data, ask) => `In einem Dreieck ABC ${data}. Berechne ${ask}. (Runde auf Hundertstel.)`,
  tr_area_d: (a, b, C) => `ist a = ${a}, b = ${b} und der eingeschlossene Winkel γ = ${C}°`,
  tr_area_w: "den Flächeninhalt",
  tr_area_s: (eq, r) => { const e = /sin 30°|sin 90°|sen 30°|sen 90°/.test(eq) ? "=" : "≈"; return `A = ½ · a · b · sin γ = ${eq.replace("sen", "sin")} ${e} <b>${e === "≈" ? nk(r, 2) : r}</b>.`; },
  tr_area_obt: (C, E) => `Der Winkel ist stumpf: Wir nehmen den Sinus des Winkels, der ihn zu 180° ergänzt; er hat denselben Wert, sin ${C}° = sin (180° − ${C}°) = sin ${E}°. `,
};
DE.wrap(T);
Object.assign(S, T);

// ── Klasse 11: die übrigen Schlüssel (m11.tr.*) ──
const FW = f => f === "sin" || f === "sen" ? "Sinus" : f === "cos" ? "Kosinus" : "Tangens";
const SEMI = s => String(s).replace(/, /g, "; ");   // der Code verbindet Lösungen mit ", "
const GR = s => SEMI(s).replace(/°/g, "");   // so, wie man die Antwort eingibt: 30; 150
const VZ = pos => pos ? "positiv" : "negativ";
// Der Code schreibt die Winkel A, B, C wie die Eckpunkte; in der Lektion heißen sie α, β, γ
const W = { A: "α", B: "β", C: "γ" };
const TRI = s => String(s).replace(/(sen|sin|cos) ([ABC])(?![\wÄ-ž])/g, (m, f, x) => `${f === "cos" ? "cos" : "sin"} ${W[x]}`).replace(/(^|[\s(])([ABC])(?= [=≈])/g, (m, v, x) => v + W[x]);
// «≈ 0,6» → «= 0,6», wenn b · sin 30° / a in vier Dezimalen aufgeht
const SINB = s => TRI(s).replace(/= (\d+) · sen 30° \/ (\d+) ≈/, (m, b, a) => Number.isInteger(b / (2 * a) * 1e4) ? m.replace("≈", "=") : m).replace(/≈ ([\d,]+)$/, (m, v) => "≈ " + nk(v, 4));
const EQ = ok => ok ? "=" : "≈";
const RD = (ok, v) => ok ? v : nk(v, 2);   // genau: 5,5; gerundet: 5,50
const T11 = {
  tr_fn: { sin: "sin", cos: "cos", tan: "tan" },
  tr_ex_q: (f, a) => `Welchen genauen Wert hat <b>${f} ${a}°</b>?`,
  tr_ex_s: (f, a, ref, q, r) => a === ref ? `${a}° ist ein besonderer Winkel im ersten Quadranten, und seinen Wert kennen wir: ${f} ${a}° = <b>${r}</b>.` : `${a}° liegt ${q}; der Bezugswinkel ist ${ref}°. Dort ist der ${FW(f)} ${VZ(r[0] !== "−")}: ${f} ${a}° = ${r[0] === "−" ? "−" : ""}${f} ${ref}° = <b>${r}</b>.`,
  tr_ex_eje: (fn, a, eje, pt, f, r) => `Bei ${a}° liegt der Punkt des Einheitskreises ${eje}, nämlich in ${pt}. ${f === "sin" ? `Der Sinus ist die y-Koordinate: sin ${a}° = <b>${r}</b>` : f === "cos" ? `Der Kosinus ist die x-Koordinate: cos ${a}° = <b>${r}</b>` : r === "0" ? `Der Tangens ist Sinus durch Kosinus: tan ${a}° = sin ${a}° / cos ${a}° = <b>0</b>` : `Der Tangens ist Sinus durch Kosinus, und cos ${a}° = 0. Durch 0 kann man nicht dividieren: tan ${a}° ist <b>nicht definiert</b>`}.`,
  tr_ax: ["auf der positiven y-Achse", "auf der negativen x-Achse", "auf der negativen y-Achse"],
  tr_y: " und ", tr_yel: " und ",
  tr_cuad: ["im ersten Quadranten", "im zweiten Quadranten", "im dritten Quadranten", "im vierten Quadranten", "auf einer Achse"],
  tr_noex: "Nicht definiert",
  tr_sig_q: (f, a) => `Welches Vorzeichen hat <b>${f} ${a}°</b>?`,
  tr_sig_opts: ["Positiv", "Negativ"],
  tr_sig_s: (q, f, pos) => `Der Winkel liegt ${q}, und dort ist der ${FW(f)} <b>${VZ(pos)}</b>. (Zur Erinnerung: Der Sinus ist oben positiv, im 1. und 2. Quadranten; der Kosinus rechts, im 1. und 4.; und der Tangens, wenn beide das gleiche Vorzeichen haben, im 1. und 3.)`,
  tr_pit_q: (f, v, q, g) => `Es ist <b>${f} α = ${v}</b>, und α liegt ${q}. Berechne <b>${g} α</b>.`,
  tr_pit_s: (rel, q, fn, pos, r) => `Nach dem trigonometrischen Pythagoras gilt sin²α + cos²α = 1: ${rel}. ${q[0].toUpperCase() + q.slice(1)} ist der ${fn} ${VZ(pos)}: <b>${r}</b>.`,
  tr_pit_fn: { sen: "Sinus", cos: "Kosinus" },
  tr_dob_q: (v, g, quad) => `Es ist <b>sin α = ${v}</b>, und α liegt ${quad}. Berechne <b>${g}</b>.`,
  tr_dob_cos: (s, q, h, quad, neg) => `cos α = ±√(1 − (${s})²) = ±${q}/${h}; ${quad} ist der Kosinus ${VZ(!neg)}: cos α = ${neg ? "−" : ""}${q}/${h}`,
  tr_dob_s: (c, f, r) => `${c}. Doppelter Winkel: ${f} = <b>${r}</b>.`,
  su_t: {
    s0: (fn, th, al, sg, formula, subs, terms, ok) => `${th}° = ${al}° ${sg} 45°, und von diesen beiden Winkeln kennen wir Sinus und Kosinus. Mit dem Additionstheorem: ${fn} ${th}° = ${fn} (${al}° ${sg} 45°) = ${formula} = ${subs} = ${terms} = <b>${ok}</b>.`,
    q1: (sa, qa, cb, qb, g) => `Es ist sin α = ${sa} (α liegt ${qa}) und cos β = ${cb} (β liegt ${qb}). Berechne <b>${g}</b>.`,
    s1: (ca, qa, sb, qb, chain, r) => `Zuerst die beiden Werte, die fehlen, mit sin²α + cos²α = 1 und dem Vorzeichen des Quadranten: ${ca} (${qa}) und ${sb} (${qb}). Dann das Additionstheorem: ${chain} = <b>${r}</b>.`,
    q2: (ca, qa, g) => `Es ist cos α = ${ca}, und α liegt ${qa}. Berechne <b>${g}</b>.`,
    s2: (qa, half, fn, inside, root, r) => `α liegt ${qa}, also liegt α/2 im ${half ? "zweiten" : "ersten"} Quadranten, und dort ist der ${FW(fn)} ${VZ(fn === "sen" || !half)}. Formel für den halben Winkel: ${fn}(α/2) = ±√(${inside}) = ±${root}. Mit dem richtigen Vorzeichen: <b>${r}</b>.`,
  },
  tr_ec_q: e => `Löse in [0°; 360°[: <b>${e}</b>`,
  tr_ec_hint: "Schreibe alle Winkel in Grad mit einem Semikolon dazwischen, zum Beispiel 30; 150.",
  tr_ec_hint2: "Schreibe alle Winkel in Grad mit einem Semikolon dazwischen, zum Beispiel 17,46; 162,54.",
  tr_ec_s: (e, sols) => `${e} ${sols.includes(",") ? "Lösungen" : "Lösung"} (in Grad): <b>${GR(sols)}</b>.`,
  // Der Code ruft diesen Text auch für tan x = ±1 auf, wo der Punkt auf keiner Achse liegt
  tr_ec_axis: (fn, v, sols) => `${fn} x = ${v} gilt bei ${sols}: ${fn === "tan" && v !== "0" ? `Dort haben Sinus und Kosinus den gleichen Betrag und ${v === "1" ? "das gleiche Vorzeichen" : "verschiedene Vorzeichen"}.` : "Dort liegt der Punkt des Einheitskreises auf einer Achse."}`,
  tr_ec_ref: (fn, pos, al, neg, q, list) => `Bezugswinkel${neg ? " (mit dem positiven Wert)" : ""}: ${fn} ${al}° = ${pos}. Der ${FW(fn)} ist im ${q} Quadranten ${VZ(!neg)}: x = ${list.replace(" und ", " oder x = ")}.`,
  tr_ec_n: ["Keine Lösung", "Eine Lösung", "Zwei Lösungen"],
  tr_ec_nq: e => `Wie viele Lösungen hat <b>${e}</b> in [0°; 360°[?`,
  tr_ord: ["ersten", "zweiten", "dritten", "vierten"],
  tr_ec_none: (fn, m) => `Der ${FW(fn)} liegt immer zwischen −1 und 1, also hat er nie den Wert ${m}: Es gibt <b>keine Lösung</b>.`,
  tr_ec_dec: " (Runde auf Hundertstel.)",
  tr_ec_calc: (fn, mm, key, al0, neg, q, l0, s0, al = nk(al0, 2), list = l0.replace(/([\d,]+)°/g, (m, v) => v === "180" || v === "360" ? m : nk(v, 2) + "°"), sols = s0.replace(/([\d,]+)°/g, (m, v) => nk(v, 2) + "°")) => `Bezugswinkel mit dem Taschenrechner${neg ? " (mit dem positiven Wert)" : ""}: arc${fn} ${mm} ≈ ${al}°. Der ${FW(fn)} ist im ${q} Quadranten ${VZ(!neg)}: x ≈ ${list.replace(" und ", " oder x ≈ ")}. Lösungen (in Grad): <b>${GR(sols)}</b>.`,
  e2_t: {
    out: (fn, v) => `${fn} x = ${v} hat keine Lösung (der ${FW(fn)} liegt immer zwischen −1 und 1).`,
    fc: t => `Wir klammern ${t} aus (durch ${t} dividieren wir nicht, sonst gehen Lösungen verloren)`,
    t2: t => `Das ist eine quadratische Gleichung mit der Unbekannten ${t}; die Lösungsformel ergibt`,
    s: (how, roots, txt, sols) => `${how}: ${roots}. ${txt} ${sols.includes(",") ? "Lösungen" : "Lösung"} (in Grad): <b>${GR(sols)}</b>.`,
    d: (e1, e2, a, b, txt, sols) => `Mit sin 2x = 2 sin x cos x: ${e1}. Wir bringen alles auf eine Seite und klammern aus (dividieren dürfen wir nicht, sonst gehen Lösungen verloren): ${e2}. Also ist ${a} oder ${b}. ${txt} Lösungen (in Grad): <b>${GR(sols)}</b>.`,
    or: (a, b) => `${a} oder ${b}`,
    hc: "cos 2x = 2 cos²x − 1", hs: "cos 2x = 1 − 2 sin²x", hp: "sin²x = 1 − cos²x",
    c2: (how, eq, roots, txt, sols) => `Wir formen um, bis nur noch eine Funktion vorkommt (${how}): ${eq}. Das ist eine quadratische Gleichung: ${roots}. ${txt} ${sols.includes(",") ? "Lösungen" : "Lösung"} (in Grad): <b>${GR(sols)}</b>.`,
  },
  tr_ec2_s: (t, sols) => `Das ist eine quadratische Gleichung mit der Unbekannten ${t}. ${SEMI(sols)}.`,
  amb_t: {
    q: data => `In einem Dreieck ABC ${data}. Wie viele verschiedene Dreiecke gibt es mit diesen Angaben?`,
    opts: ["Keines", "Eines", "Zwei"],
    none: eq => `Sinussatz: ${SINB(eq)}. Ein Sinus ist nie größer als 1: Die Seite a ist zu kurz, um die Grundseite zu erreichen. Es gibt <b>kein Dreieck</b>.`,
    sol: (eq, b1, b2, A, t1, t2, two, B1 = nk(b1, 2), B2 = nk(b2, 2), s1 = nk(t1, 2), s2 = nk(t2, 2)) => `Sinussatz: ${SINB(eq)}. Zu diesem Sinus gehören zwei Winkel: β ≈ ${B1}° und β ≈ ${B2}° (180° − ${B1}°). Mit dem ersten ist α + β ≈ ${s1}° &lt; 180°: Das passt. Mit dem zweiten ist α + β ≈ ${s2}°${two ? " &lt; 180°: Das passt auch. Es gibt <b>zwei Dreiecke</b> (der mehrdeutige Fall)." : ": Für den Winkel γ bleibt kein Platz. Es gibt <b>genau ein Dreieck</b>."}`,
    ang: (eq, b1, b2, A, t2, B1 = nk(b1, 2), B2 = nk(b2, 2), s2 = nk(t2, 2)) => `Sinussatz: ${SINB(eq)}, also β ≈ ${B1}°. Der andere Winkel mit diesem Sinus, ${B2}°, kommt nicht infrage: ${A}° + ${B2}° = ${s2}°, und für γ bleibt kein Platz. Also ist <b>β ≈ ${B1}°</b>.`,
  },
  fn_t: {
    q0: e => `Welche Periode hat <b>${e}</b>?`,
    s0: (fn, base, kx, ok, k1) => k1 ? `Der ${FW(fn)} wiederholt sich alle ${base}: Die Periode ist <b>${ok}</b>.` : `Der ${FW(fn)} wiederholt sich alle ${base}. Wird x um ${ok} größer, dann wird ${kx} um ${base} größer (genau eine Periode des ${FW(fn) === "Tangens" ? "Tangens" : FW(fn)}): Die Periode ist <b>${ok}</b>.`,
    q1: e => `Welche Wertemenge hat <b>${e}</b>?`,
    s1: (fn, a, b, lo, hi, ok) => { const n = v => v < 0 ? "−" + -v : String(v), A = Math.abs(a); return `${fn} x nimmt alle Werte von −1 bis 1 an.${a === 1 ? "" : ` Multipliziert mit ${n(a)} reichen die Werte von −${A} bis ${A}${a < 0 ? " (das Minuszeichen spiegelt den Graphen nur)" : ""}.`}${b ? ` ${b < 0 ? `Dann wird ${-b} subtrahiert` : `Dann wird ${b} addiert`}, und der Graph verschiebt sich: Die Werte reichen von ${n(lo)} bis ${n(hi)}.` : ""} Wertemenge: <b>${ok}</b>.`; },
  },
  tr_d3: (p, q, r) => `ist ${TRI(p)}, ${TRI(q)} und ${TRI(r)}`,
  tr_ask: { b: "die Seite b", c: "die Seite c", B: "den Winkel β in Grad", C: "den Winkel γ in Grad" },
  tr_cos_c: (v, e) => `. Also ist c ${e} √${v}`,
  tr_seno_s: (eq, r) => { const m = eq.match(/(\d+)° \/ sen (\d+)°/); return `Sinussatz: a/sin α = b/sin β = c/sin γ. ${TRI(eq)} ${(ok => `${EQ(ok)} <b>${RD(ok, r)}`)(!!m && (m[1] === m[2] || m[1] === "90" && m[2] === "30"))}</b>.`; },
  tr_cos_s: (eq, r, e) => `Kosinussatz: ${TRI(eq)} ${e} <b>${r}</b>.`,
  tr_prob: [
    { q: (d, a) => `Aus ${d} m Entfernung vom Fuß eines Turms sieht man die Spitze unter einem Höhenwinkel von ${a}°. Wie hoch ist der Turm (in m)? (Runde auf Hundertstel.)`,
      s: (d, a, r) => `tan ${a}° = Höhe / ${d}, also Höhe = ${d} · tan ${a}° ${EQ(a === 45)} <b>${RD(a === 45, r)} m</b>.` },
    { q: (d, a) => `Eine ${d} m lange Leiter lehnt an einer Wand und bildet mit dem Boden einen Winkel von ${a}°. Bis in welche Höhe reicht sie (in m)? (Runde auf Hundertstel.)`,
      s: (d, a, r) => `sin ${a}° = Höhe / ${d}, also Höhe = ${d} · sin ${a}° ≈ <b>${nk(r, 2)} m</b>.` },
    { q: (d, a) => `Ein Drachen hängt an einer ${d} m langen Schnur, die mit dem Boden einen Winkel von ${a}° bildet. In welcher Höhe fliegt der Drachen (in m)? (Runde auf Hundertstel.)`,
      s: (d, a, r) => `sin ${a}° = Höhe / ${d}, also Höhe = ${d} · sin ${a}° ${EQ(a === 30)} <b>${RD(a === 30, r)} m</b>.` },
    { q: (d, al, be) => `Von einer Stelle aus sieht man die Spitze eines Turms unter einem Höhenwinkel von ${al}°. Wir gehen ${d} m näher heran und sehen sie jetzt unter ${be}°. Wie hoch ist der Turm (in m)? (Runde auf Hundertstel.)`,
      s: (d, al, be, t1, t2, x0, h0, ta = t1 === "1" ? t1 : nk(t1, 4), tb = t2 === "1" ? t2 : nk(t2, 4), x = nk(x0, 2), h = nk(h0, 2)) => `Es sei x die Entfernung der zweiten Stelle vom Fuß des Turms. Aus der Nähe ist h = x · tan ${be}°, aus der Ferne h = (x + ${d}) · tan ${al}°. Wir setzen gleich: x · tan ${be}° = (x + ${d}) · tan ${al}°, also x · (tan ${be}° − tan ${al}°) = ${d} · tan ${al}° und x ≈ ${d} · ${ta} / (${tb} − ${ta}) ≈ ${x} m. Damit ist h = x · tan ${be}° ≈ <b>${h} m</b>.` },
    { q: (d, al, be) => `Zwei Beobachter A und B stehen an der Küste ${d} m voneinander entfernt und sehen ein Schiff C. Gemessen werden die Winkel α = ${al}° (bei A) und β = ${be}° (bei B). Wie weit ist das Schiff vom Beobachter A entfernt (in m)? (Runde auf Hundertstel.)`,
      s: (d, al, be, C, r) => `Der Winkel beim Schiff ist γ = 180° − ${al}° − ${be}° = ${C}°. Sinussatz: AC / sin β = AB / sin γ, also AC = ${d} · sin ${be}° / sin ${C}° ${EQ(be === C)} <b>${RD(be === C, r)} m</b>.` },
  ],
};
DE.wrap(T11);
Object.assign(S, T11);
})();
