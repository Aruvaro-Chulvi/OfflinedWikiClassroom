/* WikiAula — Texte von gen/mat11u2.js (Mathematik, Klasse 11: komplexe Zahlen), auf Deutsch.
   Kartesische Form a + bi, Polarform r mit dem Argument als Index (in Grad, von 0° bis unter 360°). */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m11 = G.m11 || {};
const DE = window.WA.I18N.de.gram;
const nk = (s, n) => { const [a, b] = String(s).split(","); return a + "," + (b || "").padEnd(n, "0"); };   // gerundeter Wert mit n Nachkommastellen: 36,6 → 36,60 (wie in mat10.js)
// Argument über 360°: 750° − 2 · 360° = 30°
const turn = (raw, a) => { const k = (raw - a) / 360; return raw === a ? "" : `, und das ist gleichwertig mit ${raw}° − ${k === 1 ? "" : k + " · "}360° = ${a}°`; };
const T = {
  cx_q: e => `Berechne und schreibe das Ergebnis in der kartesischen Form a + bi: <b>${e}</b>`,
  cx_f: ["Realteil (a)", "Imaginärteil (b)"],
  cx_pot_q: n => `Welchen Wert hat <b>i<sup>${n}</sup></b>?`,
  cx_pot_s: (n, r, v) => `Die Potenzen von i wiederholen sich alle vier Schritte (i, −1, −i, 1). Wir dividieren ${n} durch 4: Der Rest ist ${r}, also ist i<sup>${n}</sup> = i<sup>${r}</sup> = <b>${v}</b>.`,
  cx_ec_q: e => `Löse die Gleichung <b>${e}</b>. Gib die Lösung mit positivem Imaginärteil an.`,
  cx_ec_s: (D, sq, fr, pm, sol, conj) => `Mit der Lösungsformel für quadratische Gleichungen: Die Diskriminante ist ${D} &lt; 0, und √(${D}) = ${sq}. Also ist x = ${fr} = ${pm}. Die beiden Lösungen sind konjugiert komplex; die mit positivem Imaginärteil ist <b>x = ${sol}</b> (die andere ist ${conj}).`,
  cx_ec3_s: (r, fac, c2, ci) => `Wir suchen eine Nullstelle unter den Teilern des Absolutglieds (Horner-Schema): x = ${r} ist eine Nullstelle, und aus der Gleichung wird (${fac})(x² + ${c2}) = 0. Der zweite Faktor ergibt x² = −${c2}, also x = ±√(−${c2}) = ±${ci}. Lösungen: ${r}; ${ci}; −${ci}. Die mit positivem Imaginärteil ist <b>${ci}</b>.`,
  cxp_t: {
    q: (e, real) => `Für welchen Wert von k ist die komplexe Zahl <b>${e}</b> ${real ? "<b>reell</b>" : "<b>rein imaginär</b>"}?`,
    sp: (re, im, real, cond, k) => `Wir multiplizieren die Klammern aus (mit i² = −1) und ordnen nach a + bi: Der Realteil ist ${re}, der Imaginärteil ist ${im}. Die Zahl ist ${real ? "reell, wenn ihr Imaginärteil 0 ist" : "rein imaginär, wenn ihr Realteil 0 ist"}: ${cond} = 0 → k = <b>${k}</b>.`,
    sd: (conj, den, re, im, real, cond, k) => `Wir erweitern mit der konjugiert komplexen Zahl des Nenners, ${conj}: Unten steht dann ${den} (eine reelle Zahl), und oben ist der Realteil ${re} und der Imaginärteil ${im}. Die Zahl ist ${real ? "reell, wenn der Imaginärteil 0 ist" : "rein imaginär, wenn der Realteil 0 ist"}: ${cond} = 0 → k = <b>${k}</b>.`,
  },
  cx_sum_s: (e, r) => `Man ${/\) − \(/.test(e) ? "subtrahiert" : "addiert"} die Realteile und die Imaginärteile getrennt: ${e} = <b>${r}</b>.`,
  cx_mul_s: (e, e2, r) => `Wir multiplizieren die Klammern aus: ${e}. Wegen i² = −1 ändert das letzte Glied sein Vorzeichen: ${e2}${e2 === r ? ". Ergebnis: " : " = "}<b>${r}</b>.`,
  cx_div_s: (conj, num, den, sp, r) => `Wir erweitern mit der konjugiert komplexen Zahl des Nenners, ${conj}. Zähler: ${num} (mit i² = −1). Nenner: ${den}. Wir dividieren Realteil und Imaginärteil durch ${den.split(" = ").pop()}: ${sp} = <b>${r}</b>.`,
  cx_mod_q: z => `Berechne den Betrag von <b>z = ${z}</b>.`,
  cx_mod_s: (a, b, r) => `|z| = √(a² + b²) = √(${a}² + ${b}²) = <b>${r}</b>.`,
  cx_arg_q: z => `Berechne das Argument von <b>z = ${z}</b> (in Grad, von 0° bis unter 360°).`,
  cx_arg_s: (q, r, ref) => `Wir zeichnen z in die gaußsche Zahlenebene: Der Punkt liegt ${q}.${ref ? " Realteil und Imaginärteil haben denselben Betrag, also bildet der Vektor mit der reellen Achse einen Winkel von 45°." : ""} Das Argument ist <b>${r}°</b>.`,
  cx_arg_dec: " Runde auf Zehntel.",
  cx_arg_calc: (b, a, c0, q, add, r0, calc = nk(c0, 1), r = nk(r0, 1)) => `tan α = ${b}/${a}; der Taschenrechner liefert arctan(${b}/${a}) ≈ ${calc}°. Der Punkt liegt ${q}${add ? `, also ist α ≈ ${calc}° + ${add}° = <b>${r}°</b>` : `, also stimmt der Winkel schon: α ≈ <b>${r}°</b>`}.`,
  cx_arg_s3: (t, ref, q, f, r) => `|tan α| = |b/a| = ${t}, also ist der Winkel zur reellen Achse ${ref}°. Der Punkt liegt ${q}: α = ${f}<b>${r}°</b>.`,
  // mit Präposition: «liegt im ersten Quadranten»
  cx_quad: ["im ersten Quadranten", "im zweiten Quadranten", "im dritten Quadranten", "im vierten Quadranten", "auf dem positiven Teil der reellen Achse", "auf dem positiven Teil der imaginären Achse", "auf dem negativen Teil der reellen Achse", "auf dem negativen Teil der imaginären Achse"],
  cx_pb_q: z => `Schreibe die komplexe Zahl <b>${z}</b> in der kartesischen Form. (Runde auf Hundertstel.)`,
  cx_pb_s: (r, t, a, b, ea, eb) => `a = r · cos α = ${r} · cos ${t}° ${ea ? `= ${a}` : `≈ ${nk(a, 2)}`}; b = r · sin α = ${r} · sin ${t}° ${eb ? `= ${b}` : `≈ ${nk(b, 2)}`}.`,
  cx_pp_q: e => `Berechne und gib das Ergebnis in der Polarform an: <b>${e}</b>`,
  cx_pp_f: ["Betrag", "Argument (°)"],
  cx_pp_prod_s: (r1, r2, a1, a2, r, a, raw) => `In der Polarform multipliziert man die Beträge (${r1} · ${r2} = ${r}) und addiert die Argumente (${a1}° + ${a2}° = ${raw}°${turn(raw, a)}): <b>${r}<sub>${a}°</sub></b>.`,
  cx_pp_coc_s: (r1, r2, a1, a2, r, a, raw) => `In der Polarform dividiert man die Beträge (${r1} : ${r2} = ${r}) und subtrahiert die Argumente (${a1}° − ${a2}° = ${raw < 0 ? "−" + -raw : raw}°${raw !== a ? `, und das ist gleichwertig mit −${-raw}° + 360° = ${a}°` : ""}): <b>${r}<sub>${a}°</sub></b>.`,
  cx_pp_pot_s: (r1, a1, n, r, a, raw) => `Nach dem Satz von Moivre potenziert man den Betrag (${r1}<sup>${n}</sup> = ${r}) und multipliziert das Argument mit dem Exponenten (${n} · ${a1}° = ${raw}°${turn(raw, a)}): <b>${r}<sub>${a}°</sub></b>.`,
  cx_raiz_q: (n, z) => `Berechne die ${n === 2 ? "Quadratwurzeln" : n === 3 ? "dritten Wurzeln" : "vierten Wurzeln"} aus <b>${z}</b>. Gib den Betrag der Wurzeln an, dazu das Argument der ersten (der mit dem kleinsten Argument) und das der letzten.`,
  cx_raiz_f: ["Betrag", "Argument der ersten (°)", "Argument der letzten (°)"],
  cx_raiz_pol: (z, r, a) => `Zuerst schreiben wir die Zahl in der Polarform: ${z} = ${r}<sub>${a}°</sub>. `,
  cx_raiz_s: (n, r, a, mod, a1, step, last) => `Es gibt ${n} Wurzeln. Alle haben den Betrag ${n === 2 ? "√" : n === 3 ? "∛" : "⁴√"}${r} = <b>${mod}</b>, und ihre Argumente sind (${a}° + 360° · k)/${n} mit k = 0${n > 2 ? ", 1" : ""}${n > 3 ? ", 2" : ""} und ${n - 1}. Die erste (k = 0) hat das Argument <b>${a1}°</b>; mit jedem weiteren k kommen 360°/${n} = ${step}° dazu, und die letzte (k = ${n - 1}) hat das Argument (${a}° + 360° · ${n - 1})/${n} = <b>${last}°</b>.`,
};
DE.wrap(T);
Object.assign(S, T);
})();
