/* WikiAula — Texte von gen/mat12u4.js (Mathematik, Klasse 12, Kapitel 4–6: Vektorgeometrie im Raum, Geraden und Ebenen,
   Abstände, Winkel, Volumen), auf Deutsch. Fragen mit „du“ (Imperativ), Lösungen mit „wir“.
   Geraden g, h; Ebenen E, E₁, E₂; Vektoren (x; y; z), Punkte (x | y | z): Der Code schreibt beides mit nota.pt, PT macht
   daraus Punkte. Koordinatenform Ax + By + Cz + D = 0. Lotfußpunkt H, Spiegelpunkt P′. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m12 = G.m12 || {};
const DE = window.WA.I18N.de.gram;
const neg = n => n < 0 ? "−" + Math.abs(n) : String(n);
const dec = x => String(x).replace("-", "−").replace(".", ",");
const PT = s => String(s).replace(/; /g, " | ");                  // (1; 2; 3) → (1 | 2 | 3)
// gerundeter Wert mit n Nachkommastellen: 4,9 → 4,90; genaue Werte bleiben kurz
const nk = (s, n) => { const [a, b = ""] = dec(s).split(","); return `${a},${b.padEnd(n, "0")}`; };
const EQ = (ex, r, n = 2) => ex ? `= <b>${dec(r)}</b>` : `≈ <b>${nk(r, n)}</b>`;
const FE = r => String(r) === "1" ? "Flächeneinheit" : "Flächeneinheiten";
const VE = r => String(r) === "1" ? "Volumeneinheit" : "Volumeneinheiten";
const fl = (ex, r) => `${EQ(ex, r)} ${FE(dec(r))}`;
const vo = (ex, r) => `${EQ(ex, r)} ${VE(dec(r))}`;
// a/m genau mit zwei Nachkommastellen? a kommt als Text («7» oder «√13»)
const exact = (a, m) => !/√/.test(a + String(m)) && (100 * a) % m === 0;
// Winkel mit cos α = d/m (bzw. sin α): 0, 1/2 und 1 sind genau
const WI = (d, m, r) => { const e = !d || Math.abs(d) === m || 2 * Math.abs(d) === m; return `α ${e ? "=" : "≈"} <b>${e ? dec(r) : nk(r, 1)}°</b>`; };
const lead = c => c === "0" ? "" : c.startsWith("−") ? ` − ${c.slice(1)}` : ` + ${c}`;   // zweiter Summand
const lam = c => c === "1" ? "" : c === "−1" ? "−" : c;
const norm2 = v => { const q = v.replace(/[()−]/g, "").split("; ").map(x => x * x); return `√(${q.join(" + ")}) = √${q.reduce((a, b) => a + b)}`; };
// «x = 1 − 2λ; y = λ; z = 3» → Stützpunkt und Richtungsvektor
const PAR = eq => {
  const P = [], d = [];
  for (const e of eq.split("; ")) {
    const [, c, op, m, k, l] = e.replace(/^. = /, "").match(/^(?:(−?\d+)(?: ([+−]) |$))?(?:(−)?(\d*)([λμ]))?$/);
    P.push(c || "0"); d.push(!l ? "0" : (op === "−" || m ? "−" : "") + (k || "1"));
  }
  return [`(${P.join(" | ")})`, `(${d.join("; ")})`];
};
const SARR = (pl, P, mi, M) => `Regel von Sarrus: Addiert wird ${pl} = ${P}; subtrahiert wird ${mi} = ${M}`;
const T = {
  yesno: ["Ja", "Nein"],
  // ── Kapitel 4 ──
  ve_comb_q: (u, v, op) => `Gegeben sind die Vektoren u = ${u} und v = ${v}. Berechne die Koordinaten von <b>${op}</b>.`,
  ve_comb_s: r => `Wir rechnen Koordinate für Koordinate: <b>${r}</b>.`,
  ve_ab_q: (A, B) => `Berechne die Koordinaten des Vektors AB mit A${PT(A)} und B${PT(B)}.`,
  ve_ab_s: r => `Endpunkt minus Anfangspunkt: AB = B − A = <b>${r}</b>.`,
  ve_mod_q: u => `Berechne den Betrag des Vektors u = ${u}.`,
  ve_mod_s: (sq, s, r) => `|u| = √(${sq}) = √${s} = <b>${r}</b>.`,
  ve_esc_q: (u, v) => `Berechne das Skalarprodukt u · v mit u = ${u} und v = ${v}.`,
  ve_esc_s: (e, r) => `u · v = u₁v₁ + u₂v₂ + u₃v₃ = ${e} = <b>${neg(r)}</b>.`,
  ve_perp_q: (u, v) => `Für welchen Wert von a sind die Vektoren u = ${u} und v = ${v} senkrecht zueinander?`,
  ve_perp_s: (rest, u3, a) => `Sie sind senkrecht zueinander, wenn u · v = 0 ist: ${rest ? `${neg(rest)} ${u3 < 0 ? "−" : "+"} ` : u3 < 0 ? "−" : ""}${Math.abs(u3) === 1 ? "" : Math.abs(u3)}a = 0, also <b>a = ${neg(a)}</b>.`,
  ve_ang_q: (u, v) => `Berechne den Winkel zwischen u = ${u} und v = ${v} in Grad. Runde auf Zehntel.`,
  ve_ang_s: (d, a, b, r) => `cos α = (u · v)/(|u| · |v|) = ${neg(d)}/(${a} · ${b}), also ${WI(d, a * b, r)}.`,
  ve_vec_q: (u, v) => `Berechne das Kreuzprodukt u × v mit u = ${u} und v = ${v}.`,
  ve_vec_steps: (c1, c2, w2, c3) => `Wir decken für jede Koordinate ihre Spalte ab und berechnen die zweireihige Determinante, die übrig bleibt. Erste Koordinate: ${c1}. Zweite Koordinate: ${c2}, mit dem Minuszeichen ergibt sich ${w2}. Dritte Koordinate: ${c3}.`,
  ve_vec_s: (steps, r, c1, c2) => `${steps} Also ist u × v = <b>${r}</b>. Probe: Der Vektor ist senkrecht zu beiden, denn u · (u × v) = ${c1} und v · (u × v) = ${c2}.`,
  ve_tri_s: (ab, ac, steps, w, a, eq, r) => `Es ist AB = B − A = ${ab} und AC = C − A = ${ac}. Jetzt das Kreuzprodukt AB × AC: ${steps} Also ist AB × AC = ${w} mit dem Betrag ${a}. Flächeninhalt: ½ · |AB × AC| = ½ · ${a} ${fl(eq === "=", r)}.`,
  ve_pm_q: (A, B) => `Berechne den Mittelpunkt der Strecke mit den Endpunkten A${PT(A)} und B${PT(B)}.`,
  ve_pm_s: (cs, M) => `Jede Koordinate ist der Mittelwert der Koordinaten von A und B: ${cs}. Also ist der Mittelpunkt M<b>${PT(M)}</b>.`,
  ve_al_q: (A, B, C) => `Liegen die Punkte A${PT(A)}, B${PT(B)} und C${PT(C)} auf einer Geraden?`,
  ve_al_si: (ab, ac, t) => `Es ist AB = ${ab} und AC = ${ac}, also AC = ${t === "−1" ? "−" : `${t} · `}AB. Die Vektoren sind proportional und beginnen beide in A: <b>Ja</b>, die Punkte liegen auf einer Geraden.`,
  ve_al_no: (ab, ac, c, t, c2, kab, w) => `Es ist AB = ${ab} und AC = ${ac}. Wäre AC = k · AB, dann müsste wegen der ${c}-Koordinate k = ${t} sein. Für die ${c2}-Koordinate ergibt das ${kab}, bei AC steht dort aber ${w}. Die Vektoren sind nicht proportional: <b>Nein</b>, die Punkte liegen nicht auf einer Geraden.`,
  ve_pr_q: (u, v) => `Berechne die Projektion von u = ${u} auf die Richtung von v = ${v}. Gib ihre Länge mit Vorzeichen an. (Wenn das Ergebnis nicht genau ist, runde auf Hundertstel.)`,
  ve_pr_s: (d, m, f, ex, r) => `proj<sub>v</sub> u = (u · v)/|v|. Es ist u · v = ${d} und |v| = ${m}, also proj<sub>v</sub> u = ${f} ${EQ(ex || exact(...f.replace("−", "-").split("/")), r)}${r.startsWith("−") ? " (negativ, denn der Winkel zwischen u und v ist stumpf)" : ""}.`,
  ve_cop4_q: (A, B, C, D) => `Liegen die Punkte A${PT(A)}, B${PT(B)}, C${PT(C)} und D${PT(D)} in einer Ebene?`,
  ve_cop4_s: (ab, ac, ad) => `Das ist genau dann so, wenn die Vektoren AB = ${ab}, AC = ${ac} und AD = ${ad} komplanar sind. `,
  // Ende von ve_cop_s, das der Code bei „vier Punkte“ und „Basis?“ ersetzt (gen: body.replace(ve_cop_rx, …))
  ve_cop_rx: /sind die Vektoren <b>.*$/,
  ve_cop4_end: m => m ? "liegen die vier Punkte <b>nicht</b> in einer Ebene." : "liegen die vier Punkte in <b>einer Ebene</b>.",
  ve_base_end: m => m ? "bilden die Vektoren <b>eine Basis</b> (sie sind nicht komplanar, also linear unabhängig)." : "bilden die Vektoren <b>keine Basis</b> (sie sind komplanar, also linear abhängig).",
  ve_base_q: (u, v, w) => `Bilden die Vektoren u = ${u}, v = ${v} und w = ${w} eine Basis des Raums?`,
  ve_tet_s: (ab, ac, ad, det, pl, P, mi, M, mm, am, eq, r) => `Es ist AB = ${ab}, AC = ${ac} und AD = ${ad}. Das Spatprodukt [AB, AC, AD] ist die Determinante ${det}. ${SARR(pl, P, mi, M)}; der Wert ist ${mm}. Volumen: V = (1/6) · |[AB, AC, AD]| = ${am}/6 ${vo(eq === "=", r)}.`,
  ve_par_q: (u, v) => `Berechne den Flächeninhalt des Parallelogramms, das u = ${u} und v = ${v} aufspannen. (Wenn das Ergebnis nicht genau ist, runde auf Hundertstel.)`,
  ve_par_s: (w, a, r, ex) => `Der Flächeninhalt ist |u × v| mit u × v = ${w}: |u × v| ${ex ? fl(true, a) : `= ${a} ${fl(false, r)}`}.`,
  ve_mix_q: (u, v, w) => `Berechne das Spatprodukt [u, v, w] mit u = ${u}, v = ${v} und w = ${w}.`,
  ve_vol_q: (u, v, w) => `Berechne das Volumen des Spats, den u = ${u}, v = ${v} und w = ${w} aufspannen.`,
  ve_mix_s: (m, vol, det, pl, P, mi, M, diff) => `[u, v, w] = u · (v × w) ist die Determinante mit u, v und w als Zeilen: ${det}. ${SARR(pl, P, mi, M)}. Also ist [u, v, w] = ${diff} = ${vol ? `${neg(m)}. Das Volumen ist der Betrag davon: <b>${Math.abs(m)}</b> ${VE(Math.abs(m))}.` : `<b>${neg(m)}</b>.`}`,
  ve_cop_q: (u, v, w) => `Sind die Vektoren u = ${u}, v = ${v} und w = ${w} komplanar?`,
  ve_cop_o: ["Ja", "Nein"],
  ve_cop_s: (m, det, pl, P, mi, M) => `Ihr Spatprodukt ist die Determinante ${det}. ${SARR(pl, P, mi, M)}; der Wert ist ${neg(m)}. ` + (m ? "Das ist nicht 0, also sind die Vektoren <b>nicht komplanar</b>." : "Das ist 0, also sind die Vektoren <b>komplanar</b> (sie sind linear abhängig)."),
  // ── Kapitel 5 ──
  rp_dos_q: (P, Q) => `Welcher Vektor ist ein Richtungsvektor der Geraden durch P${PT(P)} und Q${PT(Q)}?`,
  rp_dos_s: (d, r, g, other) => g > 1 ? `PQ = Q − P = ${d} ist ein Richtungsvektor. Dividieren wir ihn durch ${g}, erhalten wir einen einfacheren mit derselben Richtung: <b>${r}</b>.` : `Ein Richtungsvektor ist PQ = Q − P = <b>${r}</b> (jedes Vielfache außer dem Nullvektor geht auch, zum Beispiel ${other}).`,
  rp_pert_q: (eq, Q) => `Gegeben ist die Gerade g: ${eq}. Liegt der Punkt ${PT(Q)} auf g?`,
  rp_pert_s: (on, t, why) => on ? `<b>Ja</b>: Für λ = ${neg(t)} erhalten wir genau seine drei Koordinaten.` : `${why} <b>Nein</b>, der Punkt liegt nicht auf g.`,
  rp_pert_const: (c, p, w) => `Auf der Geraden ist die ${c}-Koordinate immer ${p}, beim Punkt ist sie aber ${w}.`,
  rp_pert_lam: (c, w, expr, t, c2, v, w2) => `Aus der ${c}-Koordinate folgt ${w} = ${expr}, also λ = ${t}. Für dieses λ ist auf der Geraden ${c2} = ${v}, beim Punkt ist aber ${c2} = ${w2}.`,
  rp_pn_q: (P, n) => `Die Ebene durch P${PT(P)} mit dem Normalenvektor n = ${n} hat die Gleichung Ax + By + Cz + D = 0; dabei sind A, B und C die Koordinaten von n. Welchen Wert hat D?`,
  rp_pn_s: (lhs, P, d, eq) => `Die Koeffizienten von x, y und z sind die Koordinaten des Normalenvektors: ${lhs} + D = 0. Wir setzen P${PT(P)} ein und erhalten <b>D = ${neg(d)}</b>. Die Ebene ist ${eq}.`,
  rp_3p_q: (A, B, C) => `Stelle die Koordinatenform der Ebene durch A${PT(A)}, B${PT(B)} und C${PT(C)} auf. Nimm als Normalenvektor n = AB × AC, ohne ihn zu kürzen.`,
  rp_3p_s: (u, v, cr, n, P, subs, D, eq) => `AB = B − A = ${u} und AC = C − A = ${v} liegen in der Ebene, also ist ihr Kreuzprodukt ein Normalenvektor: n = ${cr} = ${n}. Wir setzen A${PT(P)} ein: ${subs} + D = 0, also D = ${D}. Die Ebene ist <b>${eq}</b>.`,
  rp_rs_q: (r, s) => `Stelle die Koordinatenform der Ebene auf, die die Gerade g: ${r} enthält und parallel zur Geraden h: ${s} ist. Nimm als Normalenvektor n = u × v (u ist der Richtungsvektor von g, v der von h), ohne ihn zu kürzen.`,
  rp_rs_s: (u, v, cr, n, P, subs, D, eq) => `Die Ebene enthält die Richtung von g, u = ${u}, und die von h, v = ${v} (sie ist ja parallel zu h). Ihr Normalenvektor ist also senkrecht zu beiden: n = u × v = ${cr} = ${n}. Für λ = 0 erhalten wir den Punkt P${PT(P)} von g, und der liegt in der Ebene: ${subs} + D = 0, also D = ${D}. Die Ebene ist <b>${eq}</b>.`,
  rp_coefs: ["Koeffizient von x", "Koeffizient von y", "Koeffizient von z", "Absolutglied D"],
  rp_simp: (g, nr, eq) => g > 1 ? ` (Man kann durch ${g} dividieren: Mit dem Normalenvektor ${nr} ergibt sich ${eq}. Das ist dieselbe Ebene; hier wird nicht gekürzt, damit die Lösung eindeutig ist.)` : "",
  rp_pp_q: (a, b) => `Wie liegen die Ebenen E₁: ${a} und E₂: ${b} zueinander?`,
  rp_pp_o: ["Sie sind identisch", "Sie sind echt parallel", "Sie schneiden sich in einer Geraden"],
  rp_pp_s: ["Alle Koeffizienten sind proportional, auch das Absolutglied: Die Ebenen sind <b>identisch</b>.", "Die Koeffizienten von x, y und z sind proportional, das Absolutglied passt aber nicht dazu: Die Ebenen sind <b>echt parallel</b>.", "Die Normalenvektoren sind nicht proportional: Die Ebenen <b>schneiden sich in einer Geraden</b>."],
  rp_rp_q: (eq, pl) => `Wie liegen die Gerade g: ${eq} und die Ebene E: ${pl} zueinander?`,
  rp_rp_o: ["Die Gerade liegt in der Ebene", "Sie sind echt parallel", "Sie schneiden sich in einem Punkt"],
  rp_rp_s: (d, n, e, dn, P, subs, pv, k) => `Richtungsvektor der Geraden: d = ${d}; Normalenvektor der Ebene: n = ${n}. d · n = ${e} = ${dn}. ` + [
    `Das ist 0, also ist die Gerade parallel zur Ebene oder liegt in ihr. Wir setzen ihren Punkt ${PT(P)} in die Ebenengleichung ein: ${subs} = 0. Das stimmt: Die Gerade <b>liegt in der Ebene</b>.`,
    `Das ist 0, also ist die Gerade parallel zur Ebene oder liegt in ihr. Wir setzen ihren Punkt ${PT(P)} in die Ebenengleichung ein: ${subs} = ${pv} ≠ 0. Er liegt nicht in der Ebene: Gerade und Ebene sind <b>echt parallel</b>.`,
    `Das ist nicht 0, also ist die Gerade nicht parallel zur Ebene: Sie <b>schneiden sich in einem Punkt</b>.`][k],
  rp_rr_q: (r, s) => `Wie liegen die Geraden g: ${r} und h: ${s} zueinander?`,
  rp_rr_o: ["Sie sind identisch", "Sie sind echt parallel", "Sie schneiden sich in einem Punkt", "Sie sind windschief"],
  rp_rr_s: (t, u, v, AB, det, pl, mi, m) => `Richtungsvektoren: u = ${u} (von g) und v = ${v} (von h). A und B sind die Punkte für λ = 0 und μ = 0, also AB = ${AB}. ` + [
    `u und v sind proportional: Die Geraden sind parallel oder identisch. Auch AB ist proportional zu u, also liegt B auf g: Sie sind <b>identisch</b>.`,
    `u und v sind proportional: Die Geraden sind parallel oder identisch. AB ist nicht proportional zu u, also liegt B nicht auf g: Sie sind <b>echt parallel</b>.`,
    `u und v sind nicht proportional: Die Geraden schneiden sich oder sind windschief. [AB, u, v] = ${det}, nach Sarrus also (${pl}) − (${mi}) = ${m}. Das ist 0, also liegen beide Geraden in einer Ebene: Sie <b>schneiden sich in einem Punkt</b>.`,
    `u und v sind nicht proportional: Die Geraden schneiden sich oder sind windschief. [AB, u, v] = ${det}, nach Sarrus also (${pl}) − (${mi}) = ${m}. Das ist nicht 0, also liegen die Geraden nicht in einer Ebene: Sie sind <b>windschief</b>.`][t],
  rp_corte_q: (r, pl) => `Bestimme den Schnittpunkt der Geraden g: ${r} mit der Ebene E: ${pl}.`,
  rp_corte_s: (nd, c0, t, X) => `Wir setzen x, y und z der Geraden in die Ebenengleichung ein und fassen zusammen: ${lam(nd)}λ${lead(c0)} = 0, also λ = ${t}. λ = ${t} in die Geradengleichung eingesetzt: Der Schnittpunkt ist <b>${PT(X)}</b>.`,
  // ── Kapitel 6 ──
  pm_pp_q: (A, B) => `Berechne den Abstand der Punkte A${PT(A)} und B${PT(B)}.`,
  pm_pp_s: (u, r) => `d(A; B) = |AB| mit AB = B − A = ${u}: ${norm2(u)} = <b>${r}</b>.`,
  pm_pl_q: (P, pl) => `Berechne den Abstand des Punktes P${PT(P)} von der Ebene E: ${pl}.`,
  pm_pl_s: (subs, num, sq, m, r) => `d(P; E) = |Ax₀ + By₀ + Cz₀ + D| / √(A² + B² + C²). Zähler: |${subs}| = ${num}. Nenner: √(${sq}) = ${m}. Also ist d(P; E) = ${num}/${m} = <b>${dec(r)}</b>.`,
  pm_2p_q: (a, b) => `Berechne den Abstand der parallelen Ebenen E₁: ${a} und E₂: ${b}.`,
  pm_2p_pre: (f, eq) => `Zuerst sorgen wir dafür, dass die Koeffizienten von x, y und z übereinstimmen: Wir dividieren die zweite Gleichung durch ${f < 0 ? `(${neg(f)})` : f} und erhalten ${eq}. `,
  pm_2p_s: (d1, d2, num, sq, m, r) => `In beiden Gleichungen stehen dieselben Koeffizienten A, B, C, also ist d(E₁; E₂) = |D₁ − D₂| / √(A² + B² + C²) = |${d1} − ${d2.startsWith("−") ? "(" + d2 + ")" : d2}| / √(${sq}) = ${num}/${m} = <b>${dec(r)}</b>.`,
  pm_pr_q: (P, r) => `Berechne den Abstand des Punktes P${PT(P)} von der Geraden g: ${r}. (Wenn das Ergebnis nicht genau ist, runde auf Hundertstel.)`,
  pm_pr_s: (A, d, AP, c, sa, m, ex, r) => `Aus der Geradengleichung lesen wir den Punkt A${PT(A)} (λ = 0) und den Richtungsvektor d = ${d} mit |d| = ${m} ab. AP = P − A = ${AP}; AP × d = ${c} mit dem Betrag ${sa}. d(P; g) = |AP × d| / |d| = ${sa}/${m} ${EQ(ex || exact(sa, m), r)}.`,
  pm_cruz_q: (r, s) => `Die Geraden g: ${r} und h: ${s} sind windschief. Berechne ihren Abstand. (Wenn das Ergebnis nicht genau ist, runde auf Hundertstel.)`,
  pm_cruz_s: (A, u, B, v, AB, det, pl, mi, m, w, sa, am, ex, r) => `Punkte und Richtungsvektoren: A${PT(A)}, u = ${u} (von g); B${PT(B)}, v = ${v} (von h). AB = ${AB}. [AB, u, v] = ${det}, nach Sarrus also (${pl}) − (${mi}) = ${m}. u × v = ${w} mit dem Betrag ${sa}. d(g; h) = |[AB, u, v]| / |u × v| = ${am}/${sa} ${EQ(ex || exact(am, sa), r)}.`,
  pm_rr_q: (r, s) => `Berechne den Winkel zwischen den Geraden g: ${r} und h: ${s} in Grad. Runde auf Zehntel.`,
  pm_rr_s: (u, v, dt, nu, nv, d, m, r) => `Richtungsvektoren (die Nenner der symmetrischen Form oder die Koeffizienten des Parameters): u = ${u} und v = ${v}. u · v = ${dt}; |u| = ${nu} und |v| = ${nv}. cos α = |u · v|/(|u| · |v|) = ${d}/${m}, also ${WI(d, m, r)}. (Der Winkel zwischen zwei Geraden liegt zwischen 0° und 90°, daher der Betrag.)`,
  pm_pp_ang_q: (a, b) => `Berechne den Winkel zwischen den Ebenen E₁: ${a} und E₂: ${b} in Grad. Runde auf Zehntel.`,
  pm_pp_ang_s: (u, v, dt, nu, nv, d, m, r) => `Der Winkel zwischen zwei Ebenen ist der Winkel zwischen ihren Normalenvektoren: n₁ = ${u} und n₂ = ${v}. n₁ · n₂ = ${dt}; |n₁| = ${nu} und |n₂| = ${nv}. cos α = |n₁ · n₂|/(|n₁| · |n₂|) = ${d}/${m}, also ${WI(d, m, r)}.`,
  pm_rpl_q: (r, pl) => `Berechne den Winkel zwischen der Geraden g: ${r} und der Ebene E: ${pl} in Grad. Runde auf Zehntel.`,
  pm_rpl_s: (u, v, dt, nu, nv, d, m, r) => `Richtungsvektor der Geraden: d = ${u}; Normalenvektor der Ebene: n = ${v}. d · n = ${dt}; |d| = ${nu} und |n| = ${nv}. Der Winkel zur Ebene ergänzt den Winkel zwischen d und n zu 90°, deshalb nehmen wir den Sinus: sin α = |d · n|/(|d| · |n|) = ${d}/${m}, also ${WI(d, m, r)}.`,
  pm_tri_q: (A, B, C) => `Berechne den Flächeninhalt des Dreiecks mit den Ecken A${PT(A)}, B${PT(B)} und C${PT(C)}. (Wenn das Ergebnis nicht genau ist, runde auf Hundertstel.)`,
  pm_tri_s: (ab, ac, cr, a, eq, r) => `Es ist AB = B − A = ${ab} und AC = C − A = ${ac}. AB × AC = ${cr} mit dem Betrag ${a}. Flächeninhalt: ½ · |AB × AC| = ½ · ${a} ${fl(eq === "=", r)}.`,
  pm_pl_name: pl => `die Ebene E: ${pl}`,
  pm_r_name: r => `die Gerade g: ${r}`,
  pm_pj_q: (sym, P, what) => sym ? `Berechne den <b>Spiegelpunkt</b> des Punktes P${PT(P)} an ${what.replace("die Gerade ", "der Geraden ").replace("die Ebene ", "der Ebene ")}.` : `Berechne die <b>senkrechte Projektion</b> des Punktes P${PT(P)} auf ${what}.`,
  pm_pj_s: (P, n, line, nn, c0, l, H) => `Die Lotgerade durch P (ihr Richtungsvektor ist der Normalenvektor n = ${n}): ${line}. Wir setzen sie in die Ebenengleichung ein und fassen zusammen: ${nn}λ${lead(c0)} = 0, also λ = ${l}. Der Lotfußpunkt, also die Projektion von P, ist H<b>${PT(H)}</b>.`,
  pm_pjr_s: (P, d, pl, r, eq, s0, H) => `Die Lotebene zu g durch P (ihr Normalenvektor ist der Richtungsvektor d = ${d} von g): ${pl}. Wir setzen x, y und z von g (${r}) ein: ${eq.replace(/^0 \+ /, "")}, also λ = ${s0}. Dieser Punkt von g ist die Projektion von P: H<b>${PT(H)}</b>.`,
  pm_sym_s: (H, P, Ps) => ` H ist der Mittelpunkt von P und seinem Spiegelpunkt P′, also gilt für die Koordinaten P′ = 2H − P = 2 · ${H} − ${P}. Der Spiegelpunkt ist P′<b>${PT(Ps)}</b>.`,
  pm_sp_q: (P, Q) => `Berechne den Spiegelpunkt des Punktes P${PT(P)} am Punkt Q${PT(Q)}.`,
  pm_sp_s: (P, Q, Ps) => `Q ist der Mittelpunkt von P und seinem Spiegelpunkt P′, also gilt für die Koordinaten P′ = 2Q − P = 2 · ${Q} − ${P}. Der Spiegelpunkt ist P′<b>${PT(Ps)}</b>.`,
  pm_pc_q: (r, s) => `Die Geraden g: ${r} und h: ${s} sind windschief.`,
  pm_pc_qr: ` Bestimme den Punkt R auf g, der h am nächsten liegt (den Endpunkt des gemeinsamen Lots auf g).`,
  pm_pc_qs: ` Bestimme den Punkt S auf h, der g am nächsten liegt (den Endpunkt des gemeinsamen Lots auf h).`,
  pm_pc_qd: ` Berechne ihren Abstand mit dem gemeinsamen Lot. (Wenn das Ergebnis nicht genau ist, runde auf Hundertstel.)`,
  pm_pc_s: (r, s, AB, e1, e2, l, m, R0, S0, RS) => { const [A, u] = PAR(r), [B, v] = PAR(s);
    return `Stützpunkt und Richtungsvektor von g: A${A}, u = ${u}; von h: B${B}, v = ${v}. Ein beliebiger Punkt R von g gehört zu einem λ, ein beliebiger Punkt S von h zu einem μ: RS = AB + μv − λu mit AB = ${AB}. RS muss senkrecht zu beiden Richtungsvektoren sein. Aus RS · u = 0 und RS · v = 0 folgt ausgerechnet ${e1} und ${e2}. Lösung: λ = ${l} und μ = ${m}, also R<b>${PT(R0)}</b> und S<b>${PT(S0)}</b>. Das gemeinsame Lot ist die Gerade durch R und S mit RS = ${RS}.`; },
  pm_pc_d: (a, eq, r) => ` Der Abstand ist |RS| ${eq === "=" ? EQ(true, r) : `= ${a} ${EQ(false, r)}`}.`,
  pm_tet_q: (A, B, C, D) => `Berechne das Volumen des Tetraeders mit den Ecken A${PT(A)}, B${PT(B)}, C${PT(C)} und D${PT(D)}. (Wenn das Ergebnis nicht genau ist, runde auf Hundertstel.)`,
  pm_tet_s: (m, r, ex) => `V = (1/6) · |[AB, AC, AD]| = ${m}/6 ${vo(ex, r)}.`,
};
DE.wrap(T);
Object.assign(S, T);
})();
