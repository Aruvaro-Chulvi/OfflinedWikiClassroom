/* WikiAula — Texte von gen/mat7u5.js (Mathematik, Klasse 7, Kapitel 5: Dezimalzahlen), auf Deutsch.
   endlich / rein periodisch / gemischt periodisch; Nachkommastellen; das Komma rückt um n Stellen; Einheitentreppe mit Stufen. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m7 = G.m7 || {};
const DE = window.WA.I18N.de.gram;
const { qty, det, cap } = DE;
const semi = s => String(s).replace(/, /g, "; ");
const stellen = n => `um ${n} Stelle${n === 1 ? "" : "n"}`;
const stufen = n => n === 1 ? "1 Stufe" : `${n} Stufen`;
Object.assign(S, {
  dc_q: e => `Berechne: <b>${e}</b>`,
  // m7.dec.tipo
  dc_tipo_q: f => `Welche Art von Dezimalzahl ergibt <b>${f}</b>? Entscheide, ohne zu dividieren.`,
  dc_tipos: ["Endlich", "Rein periodisch", "Gemischt periodisch"],
  dc_tipo_s: (f, fac, t) => `Der Bruch ${f} ist schon vollständig gekürzt. Sein Nenner ist ${fac}. ${t}`,
  dc_tipo_s2: (f, k, f1, fac, t) => `Vorsicht, ${f} ist noch nicht vollständig gekürzt! Zuerst kürzen wir mit ${k}: ${f} = ${f1}. Der neue Nenner ist ${fac}. ${t}`,
  dc_tipo_t: [
    "Außer 2 und 5 kommt darin kein Primfaktor vor: Die Dezimalzahl ist <b>endlich</b>.",
    "Weder 2 noch 5 kommt darin als Primfaktor vor: Die Dezimalzahl ist <b>rein periodisch</b>.",
    "Darin kommt der Primfaktor 2 oder 5 vor und außerdem ein anderer: Die Dezimalzahl ist <b>gemischt periodisch</b>.",
  ],
  // m7.dec.periodo
  dc_per_q: f => `Schreibe <b>${f}</b> als Dezimalzahl. Welche Periode hat sie? (Gib nur die Ziffern an, die sich wiederholen.)`,
  dc_per_s: DE.digits((f, dec, p, n, d, rests, r, ante) => `Wir dividieren ${n} : ${d} und schreiben die Reste auf: ${rests.join("; ")} … Dann kommt wieder der Rest ${r}, und von da an wiederholen sich auch die Ziffern: ` +
    `${f} = ${dec}…${ante ? (ante.length > 1 ? ` Die Ziffern ${ante} stehen vor der Periode (Vorperiode).` : ` Die Ziffer ${ante} steht vor der Periode (Vorperiode).`) : ""} Die Periode ist <b>${p}</b>.` +
    (p[0] === "0" ? " Die 0 am Anfang gehört zur Periode, sie ist keine Vorperiode." : "")),
  // m7.dec.unidades
  met_fam: [
    { u: ["km", "hm", "dam", "m", "dm", "cm", "mm"], lo: 0, hi: 6 },
    { u: ["kg", "hg", "dag", "g", "dg", "cg", "mg"], lo: 0, hi: 6 },
    { u: ["kL", "hL", "daL", "L", "dL", "cL", "mL"], lo: 1, hi: 6 },
  ],
  met_q: (v, a, b) => `Rechne <b>${v} ${a}</b> in <b>${b}</b> um. (Schreibe die Zahl, wenn nötig, mit Komma.)`,
  met_s: (v, a, b, path, steps, r) => { const n = Math.abs(steps), f = ["", "10", "100", "1000"][n], down = steps > 0;
    return `Von ${a} zu ${b} geht es auf der Einheitentreppe ${stufen(n)} ${down ? "hinunter" : "hinauf"} (${(down ? path : path.slice().reverse()).join(" → ")}). ` +
      `Wir ${down ? `multiplizieren mit ${f}` : `teilen durch ${f}`}, das Komma rückt also ${stellen(n)} nach ${down ? "rechts" : "links"}. (Fehlen Ziffern, ergänzen wir Nullen.) ${v} ${a} = <b>${r} ${b}</b>.`; },
  met_suma_q: (a, ua, b, ub, u) => `Addiere: ${a} ${ua} + ${b} ${ub}. Gib das Ergebnis in <b>${u}</b> an.`,
  met_suma_s: (a, ua, b, ub, n, toSmall, aSmall, bBig, r) => `Zuerst schreiben wir beide Größen in derselben Einheit, hier in ${toSmall ? ub : ua}. ` +
    (toSmall ? `Es geht ${stufen(n)} hinunter, das Komma rückt ${stellen(n)} nach rechts: ${a} ${ua} = ${aSmall} ${ub}. Zusammen sind es ${aSmall} + ${b} = <b>${r} ${ub}</b>.`
      : `Es geht ${stufen(n)} hinauf, das Komma rückt ${stellen(n)} nach links: ${b} ${ub} = ${bBig} ${ua}. Zusammen sind es ${a} + ${bBig} = <b>${r} ${ua}</b>.`),
  dc_hint_digits: "Schreibe nur die Ziffern. Beispiel: 36",
  // Rechnen mit Dezimalzahlen
  dc_sum_s: (e, r) => `Wir schreiben Komma unter Komma (fehlende Stellen füllen wir mit Nullen auf) und rechnen: ${e} = <b>${r}</b>.`,
  dc_mul_s: (a, b, ia, ib, p, k, r) => `Wir multiplizieren zuerst ohne Komma: ${ia} · ${ib} = ${p}. Beide Faktoren haben zusammen ${qty(k, "Nachkommastelle", "a")}, also bekommt auch das Ergebnis ${k === 1 ? "eine" : k}: <b>${r}</b>.`,
  dc_div_s: (a, b, m, a2, b2) => `Der Divisor hat ein Komma. Damit es verschwindet, multiplizieren wir beide Zahlen mit ${m}: ${a} · ${m} = ${a2} und ${b} · ${m} = ${b2}. Jetzt teilen wir ${a2} durch ${b2}.`,
  dc_div_s1: "Der Dividend hat ein Komma, der Divisor nicht. Wir dividieren wie mit natürlichen Zahlen und setzen im Quotienten das Komma, sobald wir die erste Nachkommastelle herunterholen.",
  dc_div_s2: "Keine der Zahlen hat ein Komma, aber die Division geht nicht auf. Sind alle Ziffern verbraucht, setzen wir im Quotienten das Komma und hängen an den Rest eine 0 an.",
  dc_ld_ent: (I, d, q, r) => `${I} : ${d} = ${q} Rest ${r}.`,
  dc_ld_cero: (I, d) => `${d} passt nicht in ${I}: Wir schreiben 0 in den Quotienten (Rest ${I}).`,
  dc_ld_paso: (primero, bajo, next, num, d, c, r) => `Wir ${primero ? `setzen im Quotienten das Komma und ${bajo ? `holen die ${next} herunter (die erste Nachkommastelle)` : "hängen an den Rest eine 0 an"}` : bajo ? `holen die ${next} herunter` : "hängen an den Rest eine 0 an"}: ${num} : ${d} = ${c} Rest ${r}.`,
  dc_ld_fin: q => `Der Rest ist 0, also ist der Quotient <b>${q}</b>.`,
  dc_gen_den: (n9, n0, den) => n0 ? `so viele Neunen, wie die Periode Ziffern hat (${n9}), und dahinter so viele Nullen, wie die Vorperiode Ziffern hat (${n0}), also ${den}` : `so viele Neunen, wie die Periode Ziffern hat, also ${den}`,
  dc_p10_dir: ["rechts", "links"],
  dc_p10_s: (op, k, dir, r) => `${op === "mul" ? "Multiplizieren wir mit" : "Dividieren wir durch"} ${10 ** k}, dann rückt das Komma ${stellen(k)} nach ${dir} (${10 ** k} hat ${k === 1 ? "eine Null" : `${k} Nullen`}): <b>${r}</b>.`,
  // m7.dec.redondeo, m7.dec.truncar, m7.dec.comparar
  dc_red_q: (x, pos) => `Runde <b>${x}</b> auf ${pos}.`,
  dc_trunc_q: (x, pos) => `Schneide <b>${x}</b> nach den ${pos}n ab (ohne zu runden).`,
  dc_pos: ["Einer", "Zehntel", "Hundertstel", "Tausendstel"],
  dc_red_s: (look, up, r) => `Wir schauen auf die nächste Ziffer: Es ist die ${look}. ${up ? "Sie ist 5 oder größer, also wird die Ziffer davor um 1 größer" : "Sie ist kleiner als 5, also bleibt die Ziffer davor gleich"}. Das Ergebnis ist <b>${r}</b>.`,
  dc_trunc_s: r => `Beim Abschneiden lassen wir die Ziffern dahinter einfach weg, egal, welche es sind: <b>${r}</b>.`,
  dc_may_q: big => `Welche dieser Zahlen ist die ${big ? "größte" : "kleinste"}?`,
  dc_may_s: (list, r) => `Wir hängen Nullen an, bis alle gleich viele Nachkommastellen haben, und vergleichen Ziffer für Ziffer: ${semi(list)}. Gesucht ist <b>${r}</b>.`,
  // Brüche und Dezimalzahlen
  dc_f2d_q: f => `Schreibe <b>${f}</b> als Dezimalzahl.`,
  dc_f2d_s: (n, d, r) => `Wir teilen den Zähler durch den Nenner: ${n} : ${d} = <b>${r}</b>.`,
  dc_d2f_q: x => `Schreibe <b>${x}</b> als vollständig gekürzten Bruch.`,
  dc_d2f_s: (x, f0, r) => `In den Nenner kommt eine 1 mit so vielen Nullen, wie die Zahl Nachkommastellen hat: ${x} = ${f0 === r ? `<b>${r}</b> (schon vollständig gekürzt)` : `${f0} = <b>${r}</b> (gekürzt)`}.`,
  dc_gen_q: x => `Wandle die periodische Dezimalzahl <b>${x}</b> in einen Bruch um und kürze ihn vollständig.`,
  dc_gen_s: (num, den, f0, r) => `In den Zähler kommt die Zahl ohne Komma, vermindert um den Teil, der sich nicht wiederholt: ${num}. In den Nenner kommen ${den}. Der Bruch ist ${f0 === r ? `<b>${r}</b>` : `${f0} = <b>${r}</b> (gekürzt)`}.`,
  // m7.dec.problema
  dc_prob: [
    { q: (n, p, u) => `Du kaufst ${qty(n, u, "a")}. ${cap(det("jeder", u))} kostet ${p} €. Wie viel Euro bezahlst du?`, k: "mul",
      s: (n, p, r) => `Wir multiplizieren: ${n} · ${p} = <b>${r} €</b>.` },
    { q: (a, b) => `Dein Einkauf kostet ${a} €, und du bezahlst mit einem ${b}-Euro-Schein. Wie viel Euro bekommst du zurück?`, k: "sub",
      s: (a, b, r) => `Wir subtrahieren: ${b} − ${a} = <b>${r} €</b>.` },
    { q: (t, n) => `Ein ${t} m langes Band wird in ${n} gleich lange Stücke geschnitten. Wie lang ist jedes Stück (in m)?`, k: "div",
      s: (t, n, r) => `Wir dividieren: ${t} : ${n} = <b>${r} m</b>.` },
  ],
  dc_units: ["Heft", "Kugelschreiber", "Postkarte", "Eiskugel"],
});
DE.wrap(S);
})();
