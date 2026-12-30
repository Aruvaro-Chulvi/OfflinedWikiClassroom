/* WikiAula — Texte von gen/mat11u5.js (Mathematik, Klasse 11, Kapitel 5: Vektoren in der Ebene), auf Deutsch.
   Punkte (x | y), Vektoren (x; y): Der Code schreibt beides mit derselben Funktion (nota.pt), also werden hier die
   Vektoren umgeschrieben (V) und die Punkte mit Dezimalzahlen zurück (PT). Die Einträge eines Vektors heißen Koordinaten. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m11 = G.m11 || {};
const DE = window.WA.I18N.de.gram;
const nk = (s, n) => { const [a, b] = String(s).split(","); return a + "," + (b || "").padEnd(n, "0"); };   // gerundeter Wert mit n Nachkommastellen: 36,6 → 36,60 (wie in mat10.js)
const V = s => String(s).replace(/ \| /g, "; ");
const PT = s => String(s).replace(/; /g, " | ");
const num = s => +String(s).replace(/[()\s]/g, "").replace("−", "-").replace(",", ".");
const EQ = ok => ok ? "=" : "≈";
const fits = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-9;   // geht in zwei Nachkommastellen auf
const T = {
  ve_f: ["Erste Koordinate", "Zweite Koordinate"],
  ve_comp_q: (A, B) => `Berechne die Koordinaten des Vektors <b>AB</b> mit A${A} und B${B}.`,
  ve_comp_s: r => `Endpunkt minus Anfangspunkt: AB = B − A = ${V(r).replace(/= (\([^()]*\))$/, "= <b>$1</b>")}.`,
  ve_mod_q: v => `Berechne den Betrag des Vektors <b>v = ${V(v)}</b>. (Runde auf Hundertstel, wenn er nicht aufgeht.)`,
  ve_mod_s: (a, b, r) => `|v| = √(${a}² + ${b}²) = ${String(r).includes("≈") ? String(r).replace(/≈ (.*)$/, "≈ <b>$1</b>") : `<b>${r}</b>`}.`,
  ve_comb_q: e => `Berechne <b>${e}</b>.`,
  ve_comb_d: (e, u, v) => `${e} mit u = ${V(u)} und v = ${V(v)}`,
  ve_comb_s: (mul, sum) => `${mul ? `Wir multiplizieren jeden Vektor mit seiner Zahl: ${V(mul)}. ` : ""}Wir addieren Koordinate für Koordinate: ${V(sum)}.`,
  ve_pm_q: (A, B) => `Berechne den Mittelpunkt M der Strecke von A${A} nach B${B}.`,
  ve_pm_s: (e, r) => `Wir nehmen den Mittelwert der Koordinaten: M${e}, also <b>M${PT(r)}</b>.`,
  ve_esc_q: (u, v) => `Berechne das Skalarprodukt von <b>u = ${V(u)}</b> und <b>v = ${V(v)}</b>.`,
  ve_esc_s: (e, r) => `u · v = u₁v₁ + u₂v₂ = ${e} = <b>${r}</b>.`,
  ve_ang_q: (u, v) => `Berechne den Winkel zwischen <b>u = ${V(u)}</b> und <b>v = ${V(v)}</b> in Grad. (Runde auf Hundertstel.)`,
  ve_ang_s: (dot, m1, m2, c, r, ex) => `cos α = (u · v)/(|u| · |v|) = ${dot}/(${m1} · ${m2}) ${EQ(ex)} ${c}, also α ${EQ(!/,/.test(r))} <b>${r}°</b>.`,
  ve_perp_q: (u, v) => `Für welches k sind <b>u = ${V(u)}</b> und <b>v = ${V(v)}</b> senkrecht zueinander?`,
  ve_perp_s: (eq, r) => `Zwei Vektoren sind senkrecht zueinander, wenn ihr Skalarprodukt 0 ist: ${eq}, also <b>k = ${r}</b>.`,
  ve_par_q: (u, v) => `Für welches k sind <b>u = ${V(u)}</b> und <b>v = ${V(v)}</b> parallel?`,
  ve_par_s: (eq, r) => `Zwei Vektoren sind parallel, wenn ihre Koordinaten proportional sind: ${eq}, also <b>k = ${r}</b>.`,
  ve_proy_q: (u, v) => `Berechne die Projektion von <b>u = ${V(u)}</b> auf <b>v = ${V(v)}</b> (eine Zahl mit Vorzeichen). (Runde auf Hundertstel.)`,
  ve_proy_s: (dot, m, r, ex) => { const g = ex || (!/√/.test(m) && fits(num(dot) / num(m))); return `proj = (u · v)/|v| = ${dot}/${m} ${EQ(g)} <b>${g && /,/.test(r) ? r.replace(/,?0+$/, "") : r}</b>.`; },
  ve_hint: "Einen Bruch schreibst du zum Beispiel so: −3/2.",
  ve_pf: ["x-Koordinate", "y-Koordinate"],
  ve_un_q: v => `Berechne den Einheitsvektor mit der Richtung und der Orientierung von <b>v = ${V(v)}</b>. (Runde auf Hundertstel.)`,
  ve_un_s: (a, b, h, fr, r) => `Wir dividieren den Vektor durch seinen Betrag: |v| = √(${a}² + ${b}²) = ${h}, also v/|v| = ${V(fr)} ${EQ(fits(num(a) / h) && fits(num(b) / h))} <b>${r}</b> (sein Betrag ist 1).`,
  ve_tri_q: (A, B, two) => `Teile die Strecke von A${A} nach B${B} in drei gleich lange Teile. Welcher Teilungspunkt liegt näher bei <b>${two ? "B" : "A"}</b>?`,
  ve_tri_s: (v, fr, part, sum) => `AB = ${V(v)}. Zu den Teilungspunkten kommt man, wenn man zu A ein Drittel und zwei Drittel von AB addiert. Gesucht ist A + ${fr} · AB mit ${fr} · AB = ${V(part)}: ${String(sum).replace(/\+ \(([^()]*)\)/, (m, p) => `+ (${V(p)})`)}.`,
  ve_angt_q: (A, B, C) => `Berechne den Winkel bei A im Dreieck mit den Eckpunkten A${A}, B${B} und C${C} in Grad. (Runde auf Hundertstel.)`,
  ve_angt_s: (u, v, dot) => `Der Winkel bei A ist der Winkel zwischen den beiden Vektoren, die von A ausgehen: u = AB = ${V(u)} und v = AC = ${V(v)}. Skalarprodukt: u · v = ${dot}.`,
  ve_al_q: (A, B, C) => `Liegen die Punkte A${A}, B${B} und C${C} auf einer Geraden?`,
  ve_al_opts: ["Ja", "Nein"],
  ve_al_s: (u, w, det, ok) => `Sie liegen auf einer Geraden, wenn AB = ${V(u)} und AC = ${V(w)} parallel sind, das heißt, wenn u₁v₂ − u₂v₁ = 0 ist: ${det}. ${ok ? "<b>Ja</b>, die Punkte liegen auf einer Geraden." : "Das ist nicht 0: <b>Nein</b>, die Punkte liegen nicht auf einer Geraden."}`,
  ve_pv_q: (u, v) => `Berechne den Projektionsvektor von <b>u = ${V(u)}</b> auf <b>v = ${V(v)}</b>. (Runde auf Hundertstel.)`,
  ve_pv_s: (dot, m2, v, r) => { const k = num(dot) / m2, [a, b] = V(v).split(";").map(num); return `Der Projektionsvektor ist (u · v / |v|²) · v. Hier ist u · v = ${dot} und |v|² = ${m2}: (${dot}/${m2}) · ${V(v)} ${EQ(fits(k * a) && fits(k * b))} <b>${r}</b>.`; },
  vb_t: {
    ctx: ["Ein Ball fliegt mit {r} m/s los", "An einem Gegenstand zieht eine Kraft von {r} N", "Ein Schiff fährt mit {r} km/h"],
    q0: (ctx, r, th) => `${ctx.replace("{r}", r)}. Der Vektor bildet mit der positiven x-Achse einen Winkel von ${th}° (gegen den Uhrzeigersinn gemessen). Berechne seine Koordinaten. (Runde auf Hundertstel.)`,
    s0: (r, th, vx, vy, v) => { const [X, Y] = [[vx, Math.cos], [vy, Math.sin]].map(([s, f]) => { const z = s.slice(2), ex = fits(r * f(th * Math.PI / 180)); return [EQ(ex), ex ? z : nk(z, 2)]; }); return `Ein Vektor mit dem Betrag r, der mit der positiven x-Achse den Winkel θ bildet, hat die Koordinaten (r cos θ; r sin θ): ${r} · cos ${th}° ${X.join(" ")} und ${r} · sin ${th}° ${Y.join(" ")}. Vektor: <b>(${X[1]}; ${Y[1]})</b>.`; },
    q1: v => `Welchen Winkel bildet der Vektor <b>v = ${V(v)}</b> mit der positiven x-Achse? (Gib ihn in Grad an, zwischen 0° und 360°, und runde auf Hundertstel.)`,
    s1: (b, a, c0, add, r0, calc = nk(c0, 2), r = nk(r0, 2)) => `tan θ = v₂/v₁ = ${b}/${a}; der Taschenrechner zeigt mit arctan ${calc}° an. ${add ? `${add === 180 ? "Die erste Koordinate ist negativ, also liegt der Vektor links von der y-Achse" : "Die zweite Koordinate ist negativ, also liegt der Vektor im vierten Quadranten"}: θ ≈ ${calc}° + ${add}° = ` : "Beide Koordinaten sind positiv (erster Quadrant): θ ≈ "}<b>${r}°</b>.`,
    q2: (w, u, v) => `Die Vektoren u = ${V(u)} und v = ${V(v)} bilden eine Basis. Schreibe <b>w = ${V(w)}</b> als Linearkombination w = a · u + b · v.`,
    s2: (u, v, e1, e2, a, b) => `a · ${V(u)} + b · ${V(v)} = w. Wir setzen die Koordinaten gleich und erhalten ein Gleichungssystem: ${e1} und ${e2}. Seine Lösung ist <b>a = ${a}; b = ${b}</b>.`,
  },
};
DE.wrap(T);
Object.assign(S, T);
})();
