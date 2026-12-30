/* WikiAula — Texte von gen/mat11u9.js (Mathematik, Klasse 11, Kapitel 9: Grenzwerte und Stetigkeit), auf Deutsch.
   «von links» / «von rechts» in der Rechnung, «linksseitiger / rechtsseitiger Grenzwert» als Name; schiefe Asymptote y = mx + b. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m11 = G.m11 || {};
const DE = window.WA.I18N.de.gram;
const txt = s => String(s).replace(/<[^>]+>/g, "");
const END = (e, v) => e.split(" = ").pop() === txt(v) ? e.replace(/[^=]*$/, ` <b>${v}</b>`) : `${e} = <b>${v}</b>`;   // «= 3/4», nicht «= 3/4 = 3/4»
const NEG = n => n < 0 ? "−" + -n : String(n);
const X = s => s.replace(/^(.*)\(x\)$/, (m, a) => /\)$/.test(a) ? "x" + a : a + "x").replace(/^\(x\)/, "x");   // 5/(x) → 5/x; (x + 4)(x) → x(x + 4); (x)/(x + 4) → x/(x + 4)
const LI = ["von links −∞ und von rechts +∞", "von links +∞ und von rechts −∞"];
const T = {
  li_si: "für",
  li_lat_q: (f, c) => `Es ist ${f}. Berechne die einseitigen Grenzwerte an der Stelle x = ${c}.`,
  li_lat_f: ["Linksseitiger Grenzwert", "Rechtsseitiger Grenzwert"],
  li_lat_s: (c, l, r, eq) => `Von links (x &lt; ${c}) gilt der erste Term: <b>${l}</b>. Von rechts gilt der zweite: <b>${r}</b>. ` +
    (eq ? `Die einseitigen Grenzwerte stimmen überein: <b>Der Grenzwert existiert und ist ${l}</b>.` : `Die einseitigen Grenzwerte sind verschieden: An der Stelle x = ${c} <b>existiert der Grenzwert nicht</b>.`),
  li_lat_q2: (f, c) => `Wie verhält sich <b>f(x) = ${X(f)}</b> auf den beiden Seiten der Stelle x = ${c}?`,
  li_lat_inf: ["Von links strebt f(x) gegen −∞ und von rechts gegen +∞", "Von links strebt f(x) gegen +∞ und von rechts gegen −∞", "Von beiden Seiten strebt f(x) gegen +∞", "Von beiden Seiten strebt f(x) gegen 0"],
  li_lat_s2: (c, d, pos) => `Beim Einsetzen erhalten wir k/0 mit k ≠ 0. Wir betrachten das Vorzeichen des Nenners ${d}: Für x &lt; ${c} ist er eine negative Zahl ganz nahe bei 0 (0⁻), für x &gt; ${c} eine positive (0⁺). Der Zähler ist ${pos ? "positiv" : "negativ"}, also erhalten wir <b>${LI[pos ? 0 : 1]}</b>. Der Grenzwert existiert nicht (es gibt eine senkrechte Asymptote).`,
  li_dir_q: l => `Berechne <b>${l}</b>.`,
  li_dir_s: (a, v) => `Die Funktion ist an der Stelle x = ${a} stetig: Wir müssen nur einsetzen. Der Grenzwert ist <b>${v}</b>.`,
  li_dir_p: (a, sub, vals, v) => `Polynome sind stetig: Wir müssen nur x = ${a} einsetzen. ${sub} = ${vals === v ? "" : `${vals} = `}<b>${v}</b>.`,
  li_dir_f: (a, den, e, v) => `Der Nenner ist an der Stelle x = ${a} gleich ${den}, also nicht 0: Die Funktion ist dort stetig, und wir müssen nur einsetzen. ${END(e, v)}.`,
  li_inf_m: d => d % 2 ? "" : " (Auch für x → −∞, denn x² ist immer positiv.)",
  li_inf_q: l => `Berechne <b>${l}</b>.`,
  // k = 2: +∞, k = 3: −∞. Für x → −∞ und ungeraden Unterschied der Grade dreht sich das Vorzeichen um (man erkennt es an r)
  li_inf_s: (k, p, q, r) => {
    const same = !txt(r).startsWith("−"), turn = k >= 2 && same !== (k === 2);
    return `Unbestimmter Ausdruck ∞/∞: Wir vergleichen die Grade (Zähler: ${p}, Nenner: ${q}). ` + [
      `Die Grade sind gleich: Der Grenzwert ist der Quotient der Leitkoeffizienten, <b>${r}</b>.`,
      "Der Nenner hat den höheren Grad: Der Grenzwert ist <b>0</b>.",
      `Der Zähler hat den höheren Grad, und die Leitkoeffizienten haben ${same ? "dasselbe Vorzeichen" : "verschiedene Vorzeichen"}${turn ? ". Für x → −∞ ist x negativ, und der Unterschied der Grade ist ungerade: Das Vorzeichen dreht sich um" : ""}. Der Grenzwert ist <b>${k === 2 ? "+∞" : "−∞"}</b>.`,
    ][Math.min(k, 2)];
  },
  li_cero_q: l => `Berechne <b>${l}</b>.`,
  li_cero_s: (a, n, d, r, v) => `Beim Einsetzen erhalten wir 0/0. Wir faktorisieren: ${n} / ${d}. Wir kürzen den gemeinsamen Faktor und erhalten ${r}; jetzt setzen wir x = ${a} ein: <b>${v}</b>.`,
  li_rz0_s: (a, a2, v) => `Beim Einsetzen erhalten wir 0/0. Wir erweitern mit dem konjugierten Term √(x + ${a2}) + ${a}: Im Zähler bleibt (x + ${a2}) − ${a2} = x. Wir kürzen das x: 1/(√(x + ${a2}) + ${a}) → 1/(${a} + ${a}) = <b>${v}</b>.`,
  li_inf2_q: l => `Berechne <b>${l}</b>.`,
  li_rzi_s: (p, r, b, v) => `Unbestimmter Ausdruck ∞ − ∞. Wir erweitern mit dem konjugierten Term: (${p} − x²)/(√(${p}) + x) = ${r}/(√(${p}) + x). Wir teilen Zähler und Nenner durch x. Um die Wurzel durch x zu teilen, ziehen wir x als x² unter die Wurzel (das ist erlaubt, weil x &gt; 0 ist): √(${p})/x = √((${p})/x²), und das strebt gegen √1 = 1. Der Zähler strebt gegen ${b}, also ist der Grenzwert ${b}/(1 + 1) = <b>${v}</b>.`,
  li_e_q: l => `Berechne <b>${l}</b>.`,
  li_e_hint: "Schreibe das Ergebnis als Potenz von e, zum Beispiel e^6 oder e^(−2).",
  li_e_s: (a, b, k, r) => `Die Basis f(x) strebt gegen 1 und der Exponent g(x) gegen ∞: unbestimmter Ausdruck 1<sup>∞</sup>. Der Grenzwert ist e<sup>L</sup> mit L = lim<sub>x→+∞</sub> g(x) · (f(x) − 1). Hier ist f(x) − 1 = ${a}/x, also L = lim<sub>x→+∞</sub> ${b === 1 ? "" : b}x · ${a.startsWith("−") ? `(${a}/x)` : `${a}/x`} = ${b === 1 ? a : `${b} · ${a.startsWith("−") ? `(${a})` : a} = ${k}`} (das x kürzt sich). Der Grenzwert ist <b>${r}</b>. Kürzer geht es mit der Regel aus der Lektion: (1 + a/x)<sup>bx</sup> → e<sup>a · b</sup>, hier mit a = ${a} und b = ${b}.`,
  li_e2_s: (base, den, d, b, k, r) => `Die Basis f(x) strebt gegen 1 (gleicher Grad in Zähler und Nenner) und der Exponent g(x) gegen ∞: unbestimmter Ausdruck 1<sup>∞</sup>. Der Grenzwert ist e<sup>L</sup> mit L = lim<sub>x→+∞</sub> g(x) · (f(x) − 1). Hier ist f(x) − 1 = ${base} − 1 = ${d}/${den}, also L = lim<sub>x→+∞</sub> ${b === 1 ? "" : b}x · ${d.startsWith("−") ? `(${d}/${den})` : `${d}/${den}`} = ${b === 1 ? "" : `${b} · ${d.startsWith("−") ? `(${d})` : d} = `}${NEG(k)} (gleicher Grad: Quotient der Leitkoeffizienten). Der Grenzwert ist <b>${r}</b>.`,
  li_as_q: f => `Bestimme die Asymptoten von <b>f(x) = ${f}</b>: Gib die senkrechte (x = …) und die waagerechte Asymptote (y = …) an.`,
  li_as_f: ["Senkrecht: x =", "Waagerecht: y ="],
  li_as_s: (c, a) => `Der Nenner wird für x = ${c} null und der Zähler dort nicht: senkrechte Asymptote <b>x = ${c}</b>. Zähler und Nenner haben den Grad 1: Der Grenzwert für x → ±∞ ist der Quotient der Leitkoeffizienten, also waagerechte Asymptote <b>y = ${a}</b>.`,
  li_ob_q: f => `Die Funktion <b>f(x) = ${f}</b> hat eine schiefe Asymptote y = mx + b. Berechne m und b.`,
  li_ob_f: ["m", "b"],
  li_ob_s: (p, d, r, resto, pw, dw) => `Der Grad des Zählers ist um eins größer als der des Nenners. Die Polynomdivision ${pw} : ${dw} ergibt ${r} mit dem Rest ${NEG(resto)}, also f(x) = ${r} ${resto < 0 ? "−" : "+"} ${Math.abs(resto)}/${dw}. Der Bruch strebt für x → ±∞ gegen 0: Die schiefe Asymptote ist <b>y = ${r}</b>.`,
  li_ct_q: f => `Es ist ${f}. Für welchen Wert von k ist f auf ganz ℝ stetig?`,
  li_ct_s: (c, izq, der, k, cuenta) => `Jeder Teil ist auf seinem Intervall stetig; wir müssen nur die Stelle x = ${c} untersuchen. Der linksseitige Grenzwert ist ${izq}. Für den rechtsseitigen Grenzwert und den Funktionswert gilt der zweite Term: f(${c}) = ${cuenta} = ${der}. Damit f stetig ist, müssen alle drei Werte übereinstimmen: ${izq === "k" ? "" : `${izq} = ${der}, also `}<b>k = ${k}</b>.`,
  li_ct2_q: f => `Es ist ${f}. Für welche Werte von a und b ist f auf ganz ℝ stetig?`,
  li_ct2_s: (c, c2, mc, b) => `Jeder Teil ist ein Polynom und auf seinem Intervall stetig: Wir müssen die Stellen x = 0 und x = ${c} untersuchen. Bei x = 0: von links a, von rechts und als Funktionswert 0² + b = b. Also ist a = b. Bei x = ${c}: von links ${c2} + b, von rechts und als Funktionswert ${mc}. Also ist ${c2} + b = ${mc}. Lösung: <b>a = ${b}; b = ${b}</b>.`,
  li_dc_q: (f, a) => `Es ist ${f}. Welche Art von Unstetigkeit hat f an der Stelle x = ${a}?`,
  li_dc_o: ["Eine hebbare Unstetigkeit", "Eine Sprungstelle", "Eine Unendlichkeitsstelle (mit senkrechter Asymptote)"],
  li_dc_s2: (l, v) => `Kürzt man den Bruch, dann sieht man: Der Grenzwert existiert und ist ${l}. Der Funktionswert an dieser Stelle ist aber ${v}; die beiden stimmen nicht überein. Die Unstetigkeit ist <b>hebbar</b> (es genügt, diesen einen Funktionswert neu festzulegen).`,
  lg_t: {
    qt: (a, l, r) => `Mit dem Taschenrechner wurden Funktionswerte von f in der Nähe von x = ${a} berechnet. Von links: ${l}. Von rechts: ${r}. Was lässt sich über lim<sub>x→${a}</sub> f(x) vermuten?`,
    ex: v => `Der Grenzwert existiert und ist ${v}`,
    noex: "Der Grenzwert existiert nicht: Die einseitigen Grenzwerte sind verschieden",
    st: (l, r, eq) => `Von links nähern sich die Werte der Zahl ${l}, von rechts der Zahl ${r}. ${eq ? `Beide einseitigen Grenzwerte sind ${l}: <b>Der Grenzwert existiert und ist ${l}</b>.` : "Die einseitigen Grenzwerte sind verschieden: <b>Der Grenzwert existiert nicht</b>."}`,
    qg: (pic, ask) => `${pic}<br>${ask}`,
    alt: "Graph einer Funktion in der Nähe einer Stelle",
    ask: [a => `Lies am Graphen ab: Wie groß ist <b>lim<sub>x→${a}⁻</sub> f(x)</b>?`, a => `Lies am Graphen ab: Wie groß ist <b>lim<sub>x→${a}⁺</sub> f(x)</b>?`, a => `Lies am Graphen ab: Wie groß ist <b>f(${a})</b>?`, a => `Lies am Graphen ab: Existiert <b>lim<sub>x→${a}</sub> f(x)</b>?`],
    yn: ["Ja", "Nein"],
    nodef: L => ["f ist dort nicht definiert (es gibt nur einen leeren Punkt)", L, "0"],
    sg: (a, l, r, v, eq) => `Nähern wir uns der Stelle x = ${a} von links, dann erreicht die Kurve die Höhe ${l}, von rechts die Höhe ${r}. ${v === null ? `An der Stelle x = ${a} gibt es nur einen leeren Punkt: f(${a}) existiert nicht.` : `Der ausgefüllte Punkt zeigt f(${a}) = ${v}.`} ${eq ? `Die einseitigen Grenzwerte stimmen überein: Der Grenzwert existiert und ist ${l} (es kommt auf die Werte in der Nähe der Stelle an, nicht auf den Wert an der Stelle selbst).` : "Die einseitigen Grenzwerte sind verschieden: Der Grenzwert existiert nicht."}`,
  },
  lm_t: {
    s0: (com, fac, simp, c, v) => `Beim Einsetzen erhalten wir ∞ − ∞. Wir schreiben alles auf einen gemeinsamen Nenner: ${com} = ${fac} = ${simp} (wir kürzen den Faktor, der die 0 verursacht). Jetzt setzen wir x = ${c} ein: <b>${v}</b>.`,
    opts: [`Er existiert nicht: ${LI[0]}`, `Er existiert nicht: ${LI[1]}`, "Er ist 0", "Er ist 1"],
    s1: (n, d, simp, a, k, pos) => `Beim Einsetzen erhalten wir 0/0. Wir faktorisieren und kürzen: ${X(n)} / ${d} = ${X(simp)}. Setzen wir jetzt x = ${a} ein, dann erhalten wir ${k}/0: Wir untersuchen die einseitigen Grenzwerte. Der Nenner ist von links 0⁻ und von rechts 0⁺, und der Zähler ist ${pos ? "positiv" : "negativ"}: <b>${LI[pos ? 0 : 1]}</b>. Der Grenzwert existiert nicht.`,
    s2: (q, den, p, v) => `Unbestimmter Ausdruck ∞/∞. Wir teilen Zähler und Nenner durch x. Achtung: Für x → −∞ ist x negativ und √(x²) = |x| = −x, also √(x² + ${q})/x = −√(1 + ${q}/x²) → −1. Im Nenner gilt (${den})/x → ${p}. Der Grenzwert ist ${txt(v) === `−1/${p}` ? "" : `−1/${p.startsWith("−") ? `(${p})` : p} = `}<b>${v}</b>.`,
  },
  la_t: {
    q: f => `Welche Asymptoten hat <b>f(x) = ${f}</b>?`,
    o0: b => `Senkrecht: x = −${b} und x = ${b}; waagerecht: y = 0`,
    o1: b => `Senkrecht: x = ${b}; waagerecht: y = 0`,
    o2: b => `Senkrecht: x = −${b} und x = ${b}; keine waagerechte`,
    o3: b2 => `Senkrecht: x = ${b2}; waagerecht: y = 1`,
    s0: (b2, b) => `Der Nenner x² − ${b2} wird für x = ${b} und für x = −${b} null (und der Zähler nicht): <b>zwei senkrechte Asymptoten</b>. Der Nenner hat einen höheren Grad als der Zähler: Der Grenzwert für x → ±∞ ist 0, also gibt es die <b>waagerechte Asymptote y = 0</b>.`,
    qv: f => `Welche senkrechten Asymptoten hat <b>f(x) = ${f}</b>?`,
    v1: x => `Nur x = ${x}`,
    v2: (a, b) => `x = ${a} und x = ${b}`,
    v0: "Keine",
    s1: (n, m, a, b) => `Der Nenner wird für x = ${a} und für x = ${b} null, aber wir müssen den Grenzwert untersuchen. Wir faktorisieren und kürzen: (${n})/[(${n})(${m})] = 1/(${m}). An der Stelle x = ${a} existiert der Grenzwert: Dort ist ein Loch und keine Asymptote. An der Stelle x = ${b} erhalten wir k/0 mit k ≠ 0: <b>nur x = ${b}</b>.`,
    qp: (f, a, inf) => `Die Funktion <b>f(x) = ${f}</b> hat die waagerechte Asymptote y = ${a}. Verläuft die Kurve für x → ${inf} oberhalb oder unterhalb der Asymptote?`,
    pos: ["Oberhalb", "Unterhalb"],
    sp: (a, f, d, plus, rp, above) => `Wir untersuchen das Vorzeichen von f(x) − ${a} = ${d}. Für x → ${plus ? "+∞" : "−∞"} ist der Nenner ${plus ? "positiv" : "negativ"}, und der Zähler ist ${rp ? "positiv" : "negativ"}: Die Differenz ist ${above ? "positiv" : "negativ"}. Die Kurve verläuft <b>${above ? "oberhalb" : "unterhalb"}</b> der Asymptote.`,
  },
  li_dc_s: [
    "Die Funktion ist an dieser Stelle nicht definiert, aber der Grenzwert existiert (wir kürzen den Bruch): Die Unstetigkeit ist <b>hebbar</b>.",
    "Die einseitigen Grenzwerte existieren, sind aber verschieden: Es ist eine <b>Sprungstelle</b>.",
    "Nähert sich x dieser Stelle, dann strebt f(x) gegen ±∞: Es ist eine <b>Unendlichkeitsstelle</b> (es gibt eine senkrechte Asymptote).",
  ],
};
DE.wrap(T);
Object.assign(S, T);
})();
