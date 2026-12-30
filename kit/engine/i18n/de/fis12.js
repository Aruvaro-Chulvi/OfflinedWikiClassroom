/* WikiAula — Texte und Banken von gen/fis12.js (Physik, Klasse 12), auf Deutsch.
   Formelzeichen wie in den Lektionen: φ (Potenzial), v_Bahn, v_Flucht, E_mech; E (Feldstärke), U, Φ_el; B, F = I · ℓ · B · sin α, M; Φ, U_ind, U_max, U_eff;
   s_max, D, φ₀; y_max, k, c; Δs, L_I, f_E; α, β, α_G; Gegenstandsweite g, Bildweite b, f, A = |b|/g > 0 (real_positivo); Brechwert D in dpt; γ, Δt₀, ℓ₀, E₀;
   W_A, U_G, f_G; E_B, Δm, T_1/2.
   Leerzeichen vor Einheiten, Ziffernlücken und weitere richtige Einheiten: S.post am Dateiende (kein DE.wrap: gen/fis12.js sucht die Zahlen in der Lösung). */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.fis12 = G.fis12 || {};
const DE = window.WA.I18N.de.gram;
const { cap } = DE;
const MK = "\u2063";                                             // Marke von gen/fis12.js für gerundete Werte
const UG = "\u2061";                                             // «≈», das fin nicht mehr ändert; S.post schreibt das Zeichen
const ug = (...es) => es.some(e => e === "≈" || String(e).includes(MK)) ? UG : "=";   // gerundeter Wert oder «≈» dabei → «≈»
const zehn = e => `10<sup>${e < 0 ? "−" + -e : e}</sup>`;
const mal = (m, e) => `${m} · ${zehn(e)}`;
const zp = s => /10<sup>/.test(String(s)) ? `(${s})` : String(s);   // 6,37 · 10⁶ als Divisor in Klammern
const pn = s => String(s).startsWith("−") ? `(${s})` : String(s);   // (−3)
const abs = s => String(s).replace(/^[+−]/, "");
const sub = (a, b) => `${a}<sub>${b}</sub>`;
const ew = s => /,\d{3}$/.test(s);                               // Einheitsvektor mit 3 Dezimalen: gerundet (5/13)
const einh = (x, y) => `Einheitsvektor ${ew(x) || ew(y) ? "≈ " : ""}(${x}; ${y})`;
const bruch = s => /^−/.test(s) ? `1/(${s})` : `1/${s}`;
const G11 = mal("6,67", -11), GME = mal("3,98", 14), K9 = mal(9, 9), MU0 = mal("4π", -7), QE = mal("1,6", -19), ME = mal("9,1", -31), MP = mal("1,67", -27), HP = mal("6,63", -34), C8 = mal(3, 8), EPS = mal("8,85", -12), MEV = mal("1,6", -13);
const gG = `G = ${G11} N·m²/kg²`, gGM = `GM = ${GME} m³/s²; R = 6370 km`, gk = `k = ${K9} N·m²/C²`, gmu = `μ₀ = ${MU0} T·m/A`, gh = `h = ${HP} J·s`, gm = `m = ${ME} kg`, ge = `e = ${QE} C`, gc = `c = ${C8} m/s`, geps = `ε₀ = ${EPS} C²/(N·m²)`;
const g98 = "g = 9,8 m/s²", gu = "1 u entspricht 931,5 MeV", ghc = "hc = 1240 eV·nm", schall = "Schallgeschwindigkeit: 340 m/s", SI = "(in SI-Einheiten)";
const [EKIN, EPOT, EMECH, EMAX] = ["kin", "pot", "mech", "max"].map(x => sub("E", x));
const VB = sub("v", "Bahn"), VFL = sub("v", "Flucht"), UI = sub("U", "ind"), UM = sub("U", "max"), UE = sub("U", "eff"), SM = sub("s", "max"), YM = sub("y", "max"), VY = sub("v", "y");
const PP = sub("φ", "P"), PQ = sub("φ", "Q"), PA = sub("φ", "A"), PB = sub("φ", "B"), WA_ = sub("W", "A"), UG_ = sub("U", "G"), FG = sub("f", "G"), EK = `${sub("E", "kin,max")}`, EB = sub("E", "B"), TH = sub("T", "1/2"), FE = sub("f", "E"), FS = sub("f", "S"), VE = sub("v", "E"), VS = sub("v", "S"), LI = sub("L", "I"), AG = sub("α", "G");
const RAUS = "aus der Zeichenebene heraus", REIN = "in die Zeichenebene hinein";
const ecu = s => String(s).replace(/(\d)·(?=\p{L})/gu, "$1 · ");      // y = 0,02·sen(…) → 0,02 · sen(…)
// 1,111 (gerundet) → «etwa 1,11»; 0,5 bleibt
const etwa3 = s => { const x = +String(s).split(MK).join("").replace(",", "."), y = +x.toPrecision(3); return (String(s).includes(MK) || y !== x ? "etwa " : "") + window.WA.H.dec(y); };
// Gerundete Zwischenwerte behalten ihre Endnullen: fest(6,9; 2) → 6,90 (k Nachkommastellen); sig3(2,7 · 10⁹) → 2,70 · 10⁹ (3 geltende Ziffern, nur mit Marke)
const fest = (s, k) => { const [i, f = ""] = String(s).split(","); return `${i},${f.padEnd(k, "0")}`; };
const sig3 = s => String(s).includes(MK) ? String(s).replace(/^([^\d]*)(\d+)(?:,(\d+))?/, (m, v, i, f = "") => { const k = Math.max(0, i === "0" ? f.length : 3 - i.length); return v + (k ? fest(f ? `${i},${f}` : i, k) : f ? `${i},${f}` : i); }) : s;
const tausend = s => String(s).replace(/(\d),(\d\d)( · 10<sup>3<\/sup>)$/, "$1$20");   // −1,81 · 10³ → −1810, wie die gezeigte Antwort
const flie = I => String(I) === "1" ? "fließt" : "fließen";
const VZ = "Gib b mit Vorzeichen an (negativ bei einem virtuellen Bild).";
// Bild: reell/virtuell, umgekehrt/aufrecht, vergrößert/verkleinert/gleich groß
const bild = (real, inv, mayor) => `Das Bild ist ${real ? "reell" : "virtuell"}, ${inv ? "umgekehrt" : "aufrecht"} und ${mayor > 0 ? "vergrößert" : mayor < 0 ? "verkleinert" : "genauso groß wie der Gegenstand"}.`;
Object.assign(S, {
  real_positivo: true,
  // ── Gravitation ── (Genitiv: «an der Oberfläche …»)
  pl_n: ["der Erde", "des Mars", "des Mondes", "des Jupiters", "der Venus"],
  cg_q: [(n, M, R) => `Berechne die Gravitationsfeldstärke (in N/kg) an der Oberfläche ${n} (M = ${M} kg; R = ${R} m; ${gG}).`,
    k => `Wie groß ist die Gravitationsfeldstärke g (in N/kg) in einer Höhe von ${k === 1 ? "einem Erdradius" : `${k} Erdradien`} über der Erdoberfläche? (g₀ = 9,8 N/kg)`,
    (m1, m2, d) => `Zwei Massen von ${m1} kg und ${m2} kg sind ${d} m voneinander entfernt. In welcher Entfernung (in m) von der ersten Masse ist die Feldstärke zwischen ihnen null?`],
  cg_s: [(M, R, r) => `g = GM/R² = ${G11} · ${M} / (${R})² = <b>${r} N/kg</b>`,
    (k, r) => `r = R + ${k === 1 ? "" : k}R = ${k + 1}R, also g = g₀ · R²/r² = 9,8 / ${k + 1}² = 9,8 / ${(k + 1) ** 2} = <b>${r} N/kg</b>`,
    (m1, m2, s, d, s1, r) => `In der Entfernung x von der ersten Masse sind beide Feldstärken gleich groß, und G kürzt sich weg: ${m1}/x² = ${m2}/(d − x)². Wir ziehen die Wurzel (alles ist positiv): (d − x)/x = √(${m2}/${m1}) = ${s}, also d − x ${ug(s)} ${s} · x und x = d/(1 + ${s}) = ${d} / ${s1} = <b>${r} m</b>. Der Punkt liegt näher an der kleineren Masse.`],
  eg_q: [(n, M, R) => `Berechne die Fluchtgeschwindigkeit (in km/s) von der Oberfläche ${n} (M = ${M} kg; R = ${R} m; ${gG}).`,
    (n, M, R) => `Berechne das Gravitationspotenzial (in MJ/kg) an der Oberfläche ${n} (M = ${M} kg; R = ${R} m; ${gG}). Gib das Vorzeichen an.`],
  eg_s: [(M, R, vms, v) => `${VFL} = √(2GM/R) = √(2 · ${G11} · ${M} / (${R})) ≈ ${vms} m/s ≈ <b>${v} km/s</b>`,
    (M, R, V, r) => `φ = −GM/R = −${G11} · ${M} / (${R}) = ${V} J/kg = <b>${tausend(r)} MJ/kg</b> (negativ, weil das Potenzial im Unendlichen null ist)`],
  sa_q: [h => `Mit welcher Geschwindigkeit (in km/s) bewegt sich ein Satellit auf einer Kreisbahn in ${h} km Höhe über der Erde? (${gGM})`,
    h => `Wie groß ist die Umlaufzeit (in min) eines Satelliten auf einer Kreisbahn in ${h} km Höhe über der Erde? (${gGM})`,
    (rp, vp, ra) => `Ein Komet ist im Perihel ${rp} AE von der Sonne entfernt und bewegt sich dort mit ${vp} km/s. Mit welcher Geschwindigkeit (in km/s) bewegt er sich im Aphel, in ${ra} AE Entfernung?`],
  sa_s: [(h, r, vms, v) => `r = R + h = 6370 km + ${h} km = ${r} m (vom <b>Mittelpunkt</b> der Erde aus und in Metern). ${VB} = √(GM/r) = √(${GME} / (${r})) ≈ ${vms} m/s ≈ <b>${v} km/s</b>`,
    (h, r, ts, t) => `r = R + h = 6370 km + ${h} km = ${r} m. T = 2π · √(r³/(GM)) = 2π · √((${r})³ / (${GME})) ≈ ${ts} s; ${ts} / 60 ≈ <b>${t} min</b>`,
    (rp, vp, ra, r) => `Im Perihel und im Aphel steht die Geschwindigkeit senkrecht zum Radius, und der Drehimpuls bleibt erhalten: ${sub("r", "P")} · ${sub("v", "P")} = ${sub("r", "A")} · ${sub("v", "A")}, also ${sub("v", "A")} = ${sub("r", "P")} · ${sub("v", "P")}/${sub("r", "A")} = ${rp} · ${abs(vp)} / ${ra} = <b>${r} km/s</b> (die AE kürzen sich weg).`],
  hu_q: [(d, h) => `Mit welcher Geschwindigkeit (in km/s) entfernt sich eine Galaxie, die ${d} Mpc von uns entfernt ist? (H₀ = ${h} (km/s)/Mpc)`,
    v => `Eine Galaxie entfernt sich mit ${v} km/s von uns. Wie weit (in Mpc) ist sie entfernt? (H₀ = 70 (km/s)/Mpc)`],
  hu_s: [(h, d, r) => `v = H₀ · d = ${h} · ${d} = <b>${r} km/s</b>`, (v, r) => `d = v/H₀ = ${v} / 70 = <b>${r} Mpc</b>`],
  rayas: [["Hα-Linie des Wasserstoffs", 656.3], ["Hβ-Linie des Wasserstoffs", 486.1], ["K-Linie des Calciums", 393.4], ["H-Linie des Calciums", 396.8]],
  hu_zq: (raya, l0, l) => `Die ${raya} liegt im Labor bei ${l0} nm und im Spektrum einer Galaxie bei ${l} nm. Berechne die Rotverschiebung z, die Geschwindigkeit, mit der sich die Galaxie entfernt (in km/s), und ihre Entfernung (in Mpc). (c = ${mal(3, 5)} km/s; H₀ = 70 (km/s)/Mpc)`,
  hu_fv: "v (km/s)", hu_fd: "d (Mpc)",
  hu_zs: (l, l0, z, v, d) => `z = (${sub("λ", "beob")} − ${sub("λ", "emit")})/${sub("λ", "emit")} = (${l} − ${l0}) / ${l0} = <b>${z}</b>. v = z · c = (${l} − ${l0}) / ${l0} · ${mal(3, 5)} = <b>${v} km/s</b>. d = v/H₀ = ${v} / 70 = <b>${d} Mpc</b>.`,
  hu_eq: h => `Welches ungefähre Alter des Universums (in Milliarden Jahren) ergibt 1/H₀, wenn H₀ = ${h} (km/s)/Mpc ist? (1 Mpc = ${mal("3,09", 19)} km; 1 Jahr = ${mal("3,16", 7)} s)`,
  hu_es: (h, s, y) => `Die km kürzen sich weg: 1/H₀ = ${mal("3,09", 19)} km / (${h} km/s) ≈ ${s} s. Wir teilen durch die Sekunden eines Jahres: ${s} s / (${mal("3,16", 7)} s/Jahr) ≈ <b>${y} Milliarden Jahre</b>.`,

  // ── Elektrisches Feld ──
  ce_q: [(q, r) => `Welche elektrische Feldstärke (in kN/C) erzeugt eine Ladung von ${q} μC in ${r} m Entfernung? (${gk})`,
    (q1, q2, r) => `Zwei Ladungen von ${q1} μC und ${q2} μC sind ${r} m voneinander entfernt. Mit welcher Kraft (in N) stoßen sie sich ab? (${gk})`,
    (q, d) => `Eine Ladung von +${q} μC und eine von −${q} μC sind ${d} m voneinander entfernt. Wie groß ist die elektrische Feldstärke (in kN/C) genau in der Mitte zwischen ihnen? (${gk})`,
    (q1, q2, d) => `Zwei Ladungen von +${q1} μC und +${q2} μC sind ${d} m voneinander entfernt. In welcher Entfernung (in m) von der ersten Ladung ist die Feldstärke null?`,
    (m, q, th) => `Eine kleine Kugel (Masse ${m} g, Ladung +${q} μC) hängt an einem Faden in einem waagerechten elektrischen Feld. Der Faden ist um ${th}° gegen die Senkrechte ausgelenkt. Wie groß ist die Feldstärke (in N/C)? (${g98})`],
  ce_s: [(q, r, e) => `E = k · |Q|/r² = ${K9} · ${mal(q, -6)} / ${r}² N/C = <b>${e} kN/C</b>`,
    (q1, q2, r, F) => `${sub("F", "el")} = k · q₁q₂/r² = ${K9} · ${mal(q1, -6)} · ${mal(q2, -6)} / ${r}² = <b>${F} N</b>`,
    (q, r, e1, e) => `Beide Ladungen sind ${r} m entfernt: E₁ = E₂ = ${K9} · ${mal(q, -6)} / ${r}² N/C = ${e1} kN/C. Beide Felder zeigen zur negativen Ladung hin und addieren sich: E = 2 · ${e1} = <b>${e} kN/C</b>`,
    (q1, q2, s, d, s1, r) => `Beide Ladungen sind positiv: Zwischen ihnen haben ihre Felder entgegengesetzte Richtungen. In der Entfernung x von der ersten Ladung gilt ${q1}/x² = ${q2}/(d − x)². Wir ziehen die Wurzel: (d − x)/x = √(${q2}/${q1}) = ${s}, also x = d/(1 + ${s}) = ${d} / ${s1} = <b>${r} m</b>. Der Punkt liegt näher an der kleineren Ladung.`,
    (th, m, t, q, e) => `Im Gleichgewicht ist ${sub("F", "S")} · cos ${th}° = m · g und ${sub("F", "S")} · sin ${th}° = q · E. Wir teilen: tan ${th}° = q · E/(m · g), also E = m · g · tan ${th}°/q = ${mal(m, -3)} · 9,8 · tan ${th}° / (${mal(q, -6)}) ≈ <b>${e} N/C</b>`],
  po_q: [(q, r) => `Wie groß ist das elektrische Potenzial (in kV) in ${r} m Entfernung von einer Ladung von ${q} μC? (${gk})`,
    V => `Ein Elektron wird aus der Ruhe mit einer Spannung von ${V} V beschleunigt. Welche Geschwindigkeit erreicht es? Gib das Ergebnis in ${zehn(6)} m/s an. (${ge}; ${gm})`,
    (V, d) => `Zwischen zwei Platten im Abstand von ${d} cm liegt eine Spannung von ${V} V. Wie groß ist die elektrische Feldstärke (in V/m)?`,
    (Q, q, r1, r2) => `Eine Ladung von ${q} μC bewegt sich im Feld einer Ladung von ${Q} μC. Welche Arbeit (in mJ) verrichtet das Feld, wenn sich ihre Entfernung von ${r1} m auf ${r2} m vergrößert? (${gk})`],
  po_s: [(q, r, v) => `φ = k · Q/r = ${K9} · ${mal(q, -6)} / ${r} V = <b>${v} kV</b>`,
    (V, r) => `½ · m · v² = e · U, also v = √(2 · e · U/m) = √(2 · ${QE} · ${V} / (${ME})) ≈ <b>${r} · 10⁶ m/s</b>`,
    (V, d, r, aprox) => `E = U/d = ${V} V / ${d} m ${aprox ? UG : "="} <b>${r} V/m</b>`,
    (Q, r1, r2, va, vb, q, dv, r) => `${PA} = ${K9} · ${mal(Q, -6)} / ${r1} V = ${va} kV; ${PB} = ${K9} · ${mal(Q, -6)} / ${r2} V = ${vb} kV. ${sub("W", "Feld")} = q · (${PA} − ${PB}) = ${mal(q, -6)} C · ${dv} · 10³ V = <b>${r} mJ</b> (positiv: Die Ladung entfernt sich von selbst)`],
  ga_q: [q => `Eine geschlossene Fläche umschließt eine Ladung von ${q} μC. Wie groß ist der elektrische Fluss durch diese Fläche? Gib das Ergebnis in ${zehn(5)} N·m²/C an. (${geps})`,
    (R, q, r) => `Eine leitende Kugel mit einem Radius von ${R} cm trägt eine Ladung von ${q} nC. Wie groß ist die elektrische Feldstärke (in N/C) in ${r} cm Entfernung vom Mittelpunkt? (${gk})`,
    (l, r) => `Ein sehr langer Draht trägt eine Ladung von ${l} nC pro Meter. Welche elektrische Feldstärke (in N/C) erzeugt er in ${r} cm Entfernung? (${geps})`],
  ga_s: [(q, F, r) => `Gauß’sches Gesetz: ${sub("Φ", "el")} = ${sub("Q", "innen")}/ε₀ = ${mal(q, -6)} / (${EPS}) = <b>${r} · 10⁵ N·m²/C</b>, egal welche Form die Fläche hat.`,
    (inside, q, r, e) => inside ? `Im Innern eines Leiters im elektrostatischen Gleichgewicht ist die Feldstärke <b>0 N/C</b>: Die Ladung sitzt auf der Oberfläche.` : `Außerhalb wirkt die Kugel wie eine Punktladung in ihrem Mittelpunkt: E = k · Q/r² = ${K9} · ${mal(q, -9)} / ${r}² = <b>${e} N/C</b>`,
    (l, r, e) => `Mit einem Zylinder um den Draht (Gauß’sches Gesetz): E = λ/(2π · ε₀ · r) = ${mal(l, -9)} / (2π · ${EPS} · ${r}) = <b>${e} N/C</b>, senkrecht zum Draht.`],

  // ── Magnetfeld ──
  lo_p: ["Proton", "Elektron"],
  lo_q: [(p, v, B) => `Ein ${p} tritt mit ${v} · 10⁶ m/s senkrecht in ein Magnetfeld von ${B} T ein. Welchen Radius (in cm) hat seine Kreisbahn? (${ge}; ${p === "Proton" ? `m = ${MP} kg` : gm})`,
    (E, B) => `In einem Geschwindigkeitsfilter ist E = ${E} N/C und B = ${B} T. Welche Geschwindigkeit (in km/s) haben die Teilchen, die nicht abgelenkt werden?`,
    (v, B) => `Ein Proton bewegt sich mit ${v} · 10⁵ m/s senkrecht zu einem Magnetfeld von ${B} T. Welche Kraft (in fN) wirkt auf das Proton? (1 fN = 1 Femtonewton = ${zehn(-15)} N; ${ge})`],
  lo_s: [(m, v, B, Rm, r) => `|q| · v · B = m · v²/r, also r = m · v/(|q| · B) = ${m} · ${mal(v, 6)} / (${QE} · ${B}) m = <b>${r} cm</b>`,
    (E, B, v, r) => `Sie werden nicht abgelenkt, wenn q · E = q · v · B ist: v = E/B = ${E} / ${B} = ${v} m/s = <b>${r} km/s</b>`,
    (v, B, F, r) => `${sub("F", "L")} = q · v · B · sin 90° = ${QE} · ${mal(v, 5)} · ${B} = ${F} N = <b>${r} fN</b>`],
  co_q: [(I, d) => `Durch einen langen geraden Draht fließen ${I} A. Wie groß ist die magnetische Flussdichte (in μT) in ${d} cm Entfernung? (${gmu})`,
    (N, L, I) => `Durch eine ${L} cm lange Spule mit ${N} Windungen ${flie(I)} ${I} A. Wie groß ist die magnetische Flussdichte (in mT) in ihrem Innern? (${gmu})`,
    (I, R) => `Durch eine kreisförmige Leiterschleife mit ${R} cm Radius ${flie(I)} ${I} A. Wie groß ist die magnetische Flussdichte (in μT) in ihrem Mittelpunkt? (${gmu})`,
    (I1, I2, d) => `Durch zwei lange parallele Drähte im Abstand von ${d} cm fließen ${I1} A und ${I2} A. Welche Kraft pro Meter Länge (in mN/m) üben sie aufeinander aus? (${gmu})`,
    (N, I, r) => `Durch eine Ringspule mit ${N} Windungen ${flie(I)} ${I} A. Wie groß ist die magnetische Flussdichte (in mT) in ihrem Innern, ${r} cm vom Mittelpunkt des Rings entfernt? (${gmu})`],
  co_s: [(I, d, r) => `B = μ₀ · I/(2π · r) = ${MU0} · ${I} / (2π · ${d}) T = <b>${r} μT</b> (r in Metern)`,
    (N, I, L, r) => `B = μ₀ · N · I/ℓ = ${MU0} · ${N} · ${I} / ${L} T = <b>${r} mT</b> (ℓ in Metern)`,
    (I, R, r) => `B = μ₀ · I/(2R) = ${MU0} · ${I} / (2 · ${R}) T = <b>${r} μT</b> (R in Metern)`,
    (I1, I2, d, r) => `F/ℓ = μ₀ · I₁ · I₂/(2π · d) = ${MU0} · ${I1} · ${I2} / (2π · ${d}) N/m = <b>${r} mN/m</b>`,
    (N, I, r, b) => `Ampère’sches Gesetz für einen Kreis mit dem Radius r im Innern der Ringspule: B · 2πr = μ₀ · N · I, also B = μ₀ · N · I/(2π · r) = ${MU0} · ${N} · ${I} / (2π · ${r}) T = <b>${b} mT</b>`],

  // ── Induktion ──
  fa_q: [(N, S, B, t) => `Eine Spule mit ${N} Windungen und ${S} cm² Fläche steht senkrecht zu einem Magnetfeld, dessen Flussdichte in ${t} s von ${B} T auf 0 abnimmt. Wie groß ist der Betrag der induzierten Spannung (in V)?`,
    (B, L, v) => `Ein ${L} m langer Leiterstab bewegt sich mit ${v} m/s senkrecht zu einem Magnetfeld von ${B} T. Wie groß ist der Betrag der induzierten Spannung (in V)?`,
    (B, L, v, R) => `Ein ${L} m langer Leiterstab gleitet mit ${v} m/s auf leitenden Schienen senkrecht zu einem Magnetfeld von ${B} T. Der Stromkreis hat einen Widerstand von ${R} Ω. Wie groß ist die Stromstärke (in A)?`],
  fa_s: [(B, S, dphi, N, t, r) => `Magnetischer Fluss durch eine Windung am Anfang: Φ = B · A = ${B} · ${S} = ${dphi} Wb (A in m²); am Ende: 0. |${UI}| = N · |ΔΦ|/Δt = ${N} · ${zp(dphi)} / ${t} = <b>${r} V</b>`,
    (B, L, v, r) => `|${UI}| = B · ℓ · v = ${B} · ${L} · ${v} = <b>${r} V</b>`,
    (B, L, v, e, R, r) => `|${UI}| = B · ℓ · v = ${B} · ${L} · ${v} = ${e} V; I = |${UI}|/R = ${e} / ${R} = <b>${r} A</b>`],
  tr_v1: [24, 230, 400], tr_red: 230, tr_v2: [5, 12, 23, 46], tr_n1: [460, 920, 2300], tr_f: 50,   // Spannungen (V), Windungszahlen und Netzfrequenz (Hz); 50 Hz steht auch fest in tr_s[3] und S.TR
  tr_q: [(N1, N2, V1) => `Ein Transformator hat eine Primärspule mit ${N1} und eine Sekundärspule mit ${N2} Windungen. An der Primärspule liegen ${V1} V an. Wie groß ist die Spannung (in V) an der Sekundärspule?`,
    (V1, V2, N1) => `Ein Transformator wandelt ${V1} V in ${V2} V um. Seine Primärspule hat ${N1} Windungen. Wie viele Windungen hat die Sekundärspule?`,
    (V1, V2, I2) => `Ein idealer Transformator wandelt ${V1} V in ${V2} V um. In der Sekundärspule ${I2 === 1 ? "fließt" : "fließen"} ${I2} A. Wie groß ist die Stromstärke (in A) in der Primärspule?`,
    (N, S, B, f) => `Eine Spule mit ${N} Windungen und ${S} m² Fläche dreht sich mit ${f} Umdrehungen pro Sekunde in einem Magnetfeld von ${B} T. Wie groß ist die maximale induzierte Spannung (in V)?`],
  tr_s: [(V1, N2, N1, r) => `U₂/U₁ = N₂/N₁, also U₂ = U₁ · N₂/N₁ = ${V1} · ${N2} / ${N1} = <b>${r} V</b>`,
    (N1, V2, V1, r) => `N₂ = N₁ · U₂/U₁ = ${N1} · ${V2} / ${V1} = <b>${r} Windungen</b>`,
    (V2, I2, V1, r) => `Die Leistung bleibt gleich: U₁ · I₁ = U₂ · I₂, also I₁ = U₂ · I₂/U₁ = ${V2} · ${I2} / ${V1} = <b>${r} A</b>`,
    (N, B, S, r) => `ω = 2πf = 2π · 50 ≈ 314,2 rad/s; ${UM} = N · B · A · ω ≈ ${N} · ${B} · ${S} · 314,2 ≈ <b>${r} V</b>`],

  // ── Schwingungen und Wellen ──
  ma_q: [(A, w) => `Für eine harmonische Schwingung gilt s(t) = ${A} · sin(${w}t) ${SI}. Wie groß ist die maximale Geschwindigkeit (in m/s)?`,
    (A, w) => `Für eine harmonische Schwingung gilt s(t) = ${A} · sin(${w}t) ${SI}. Wie groß ist die maximale Beschleunigung (in m/s²)?`,
    (m, k) => `Ein Körper mit der Masse ${m} kg hängt an einer Feder mit der Federkonstante ${k} N/m. Wie groß ist die Periodendauer (in s)?`,
    L => `Wie groß ist die Periodendauer (in s) eines ${L} m langen Fadenpendels? (${g98})`,
    (k, A, x) => `Ein Federpendel mit der Federkonstante D = ${k} N/m schwingt mit der Amplitude ${A} m. Wie groß ist seine kinetische Energie (in J) bei der Auslenkung s = ${x} m?`],
  ma_s: [(w, A, r) => `ω = ${w} rad/s; ${sub("v", "max")} = ${SM} · ω = ${A} · ${w} = <b>${r} m/s</b>`,
    (w, A, r) => `ω = ${w} rad/s; ${sub("a", "max")} = ${SM} · ω² = ${A} · ${w === "π" ? w : `(${w})`}² = <b>${r} m/s²</b>`,
    (m, k, r) => `T = 2π · √(m/D) = 2π · √(${m} / ${k}) = <b>${r} s</b>`,
    (L, r) => `T = 2π · √(ℓ/g) = 2π · √(${L} / 9,8) = <b>${r} s</b>`,
    (k, A, e, x, ep, r) => `E = ½ · D · ${SM}² = ½ · ${k} · ${A}² = ${e} J; ${EPOT} = ½ · D · s² = ½ · ${k} · ${x}² = ${ep} J; ${EKIN} = E − ${EPOT} = ${e} − ${ep} = <b>${r} J</b>`],
  on_q: (eq, what) => `Für eine Welle gilt ${ecu(eq)} ${SI}. Wie groß ist ${what}?`,
  on_w: ["ihre Wellenlänge (in m)", "ihre Frequenz (in Hz)", "ihre Ausbreitungsgeschwindigkeit (in m/s)", "die maximale Geschwindigkeit, mit der ein Punkt schwingt (in m/s)"],
  on_s: [o => `Vergleich mit y = ${YM} · sin(ωt ∓ kx): k = ${o.k} rad/m, also λ = 2π/k = 2π / (${o.k}) = <b>${o.l} m</b>`,
    o => `Vergleich mit y = ${YM} · sin(ωt ∓ kx): ω = ${o.w} rad/s, also f = ω/(2π) = ${o.w} / (2π) = <b>${o.f} Hz</b>`,
    o => `ω = ${o.w} rad/s, also f = ω/(2π) = ${o.f} Hz; k = ${o.k} rad/m, also λ = 2π/k = ${o.l} m. c = λ · f = ${o.l} · ${o.f} = <b>${o.v} m/s</b> (dasselbe wie ω/k)`,
    o => `Jeder Punkt schwingt mit ${VY} = ${YM} · ω · cos(ωt ∓ kx). Das ist am größten, wenn der Kosinus 1 ist: ${sub("v", "y,max")} = ${YM} · ω = ${o.A} · ${o.w} = <b>${o.r} m/s</b>. Das ist nicht die Ausbreitungsgeschwindigkeit der Welle (c = λ · f = ${o.v} m/s).`],
  fe_q: [(x1, x2, l) => `Zwei kohärente Erreger schwingen gleichphasig und erzeugen Wellen mit λ = ${l} m. Ein Punkt ist ${x1} m vom einen und ${x2} m vom anderen Erreger entfernt. Welche Interferenz tritt dort auf?`,
    (L, v, n) => `Auf einer ${L} m langen, an beiden Enden befestigten Saite breiten sich Wellen mit ${v} m/s aus. Wie groß ist die Frequenz (in Hz) der ${n}. Harmonischen${n === 1 ? " (der Grundschwingung)" : ""}?`,
    l => `Wie weit (in m) sind zwei benachbarte Knoten einer stehenden Welle mit λ = ${l} m voneinander entfernt?`],
  fe_o: ["Konstruktive Interferenz", "Destruktive Interferenz"],
  fe_s: [(d, l, k, n) => `Gangunterschied: Δs = ${d} m = ${n} · λ (λ = ${l} m). ${k === 0 ? "Das ist ein ganzzahliges Vielfaches der Wellenlänge: Die Wellen kommen gleichphasig an, die Interferenz ist <b>konstruktiv</b>." : "Das ist ein ungeradzahliges Vielfaches der halben Wellenlänge, (2n + 1) · λ/2: Die Wellen kommen gegenphasig an, die Interferenz ist <b>destruktiv</b>."}`,
    (n, v, L, r) => `${sub("f", "n")} = n · c/(2ℓ) = ${n} · ${v} / (2 · ${L}) = <b>${r} Hz</b>`,
    (l, r) => `Benachbarte Knoten sind eine halbe Wellenlänge voneinander entfernt: λ/2 = ${l} / 2 = <b>${r} m</b>`],
  so_q: [e => `Welchen Schallintensitätspegel (in dB) hat ein Schall mit der Intensität ${zehn(-e)} W/m²? (I₀ = ${zehn(-12)} W/m²)`,
    (b, r1, r2) => `In ${r1} m Entfernung von einem Lautsprecher misst man ${b} dB. Wie viel dB misst man in ${r2} m Entfernung?`,
    (f, v) => `Die Sirene eines Krankenwagens sendet einen Ton mit ${f} Hz aus. Der Krankenwagen fährt mit ${v} m/s auf eine stehende Person zu. Welche Frequenz (in Hz) hört sie? (${schall})`,
    (f, v) => `Die Sirene eines Krankenwagens sendet einen Ton mit ${f} Hz aus. Der Krankenwagen entfernt sich mit ${v} m/s von einer stehenden Person. Welche Frequenz (in Hz) hört sie? (${schall})`,
    (f, v, a) => `Eine fest montierte Sirene sendet einen Ton mit ${f} Hz aus. Ein Auto ${a ? `fährt mit ${v} m/s auf sie zu` : `entfernt sich mit ${v} m/s von ihr`}. Welche Frequenz (in Hz) hört die Person am Steuer? (${schall})`],
  so_s: [(e, n, r) => `${LI} = 10 · lg(I/I₀) dB = 10 · lg(${zehn(-e)} / ${zehn(-12)}) dB = 10 · lg(${zehn(n)}) dB = <b>${r} dB</b>`,
    (s, m, b, baja, r, aprox) => `Die Entfernung wird ${s}-mal so groß. Wegen I ∝ 1/r² wird die Intensität durch ${s}² = ${m} geteilt. ${LI} nimmt um 10 · lg ${m} ${aprox ? "≈" : "="} ${baja} dB ab: ${b} − ${baja} = <b>${r} dB</b>`,
    (f, v, r) => `${FE} = ${FS} · (c + ${VE})/(c − ${VS}) mit ${VE} = 0 und ${VS} = +${v} m/s (Annäherung): ${FE} = ${f} · 340 / (340 − ${v}) = <b>${r} Hz</b>`,
    (f, v, r) => `${FE} = ${FS} · (c + ${VE})/(c − ${VS}) mit ${VE} = 0 und ${VS} = −${v} m/s (Entfernung nimmt zu): ${FE} = ${f} · 340 / (340 − (−${v})) = ${f} · 340 / ${340 + v} = <b>${r} Hz</b>`,
    (f, v, a, r) => `${FE} = ${FS} · (c + ${VE})/(c − ${VS}) mit ${VS} = 0 und ${VE} = ${a ? "+" : "−"}${v} m/s (${a ? "Annäherung" : "Entfernung nimmt zu"}): ${FE} = ${f} · (340 ${a ? "+" : "−"} ${v}) / 340 = <b>${r} Hz</b>`],

  // ── Optik ──
  sn_q: [(i, n) => `Ein Lichtstrahl geht mit einem Einfallswinkel von ${i}° von Luft in ein Medium mit der Brechzahl n = ${n} über. Wie groß ist der Brechungswinkel (in °)?`,
    n => `Wie groß ist der Grenzwinkel der Totalreflexion (in °) beim Übergang von einem Medium mit der Brechzahl n = ${n} in Luft?`,
    n => `Wie groß ist die Lichtgeschwindigkeit in einem Medium mit der Brechzahl n = ${n}? Gib das Ergebnis in ${zehn(8)} m/s an. (${gc})`],
  sn_s: [(i, n, s, r) => `n₁ · sin α = n₂ · sin β, also sin β = 1 · sin ${i}° / ${n} = ${s} und β = <b>${r}°</b> (Taschenrechner auf Grad)`,
    (n, s, r) => `sin ${AG} = n₂/n₁ = 1/${n} = ${s}, also ${AG} = <b>${r}°</b>`,
    (n, r) => `${sub("c", "Medium")} = c/n = ${C8} / ${n} = <b>${r} · 10⁸ m/s</b>`],
  es_t: ["Hohlspiegel", "Wölbspiegel"],
  es_q: [(tipo, f, g, d) => `Ein Gegenstand steht ${d} cm vor einem ${tipo} mit der Brennweite f = ${f} cm. Wie groß ist die Bildweite b (in cm)? ${VZ}`,
    (tipo, f, g, d) => `Ein Gegenstand steht ${d} cm vor einem ${tipo} mit der Brennweite f = ${f} cm. Wie groß ist der Abbildungsmaßstab A = |b|/g?`],
  es_s: [(f, g, b, real) => `1/b = 1/f − 1/g = ${bruch(f)} − 1/${g}, also b = <b>${b} cm</b>. ${real ? "b > 0: Das Bild ist reell und entsteht vor dem Spiegel." : "b < 0: Das Bild ist virtuell und liegt hinter dem Spiegel."}`,
    (f, g, b, A, real, inv, mayor) => `1/b = 1/f − 1/g = ${bruch(f)} − 1/${g}, also b = ${b} cm. A = |b|/g = ${abs(b)} / ${g} = <b>${A}</b>. ${bild(real, inv, mayor)}`],
  le_q: [(f, g, d) => `Ein Gegenstand steht ${d} cm vor einer Linse mit der Brennweite f = ${f} cm. Wie groß ist die Bildweite b (in cm)? ${VZ}`,
    (f, g, d) => `Ein Gegenstand steht ${d} cm vor einer Linse mit der Brennweite f = ${f} cm. Wie groß ist der Abbildungsmaßstab A = |b|/g?`,
    f => `Welchen Brechwert (in dpt) hat eine Linse mit der Brennweite f = ${f} cm? Gib ihn mit Vorzeichen an.`],
  le_s: [(f, g, b, real) => `1/b = 1/f − 1/g = ${bruch(f)} − 1/${g}, also b = <b>${b} cm</b>. ${real ? "b > 0: Das Bild ist reell und entsteht auf der anderen Seite der Linse." : "b < 0: Das Bild ist virtuell und liegt auf derselben Seite wie der Gegenstand."}`,
    (f, g, b, A, real, inv, mayor) => `1/b = 1/f − 1/g = ${bruch(f)} − 1/${g}, also b = ${b} cm. A = |b|/g = ${abs(b)} / ${g} = <b>${A}</b>. ${bild(real, inv, mayor)}`,
    (f, fm, r) => `f = ${f} cm = ${fm} m; D = 1/f = ${bruch(fm)} = <b>${r} dpt</b>`],

  // ── Relativitäts- und Quantenphysik ──
  re_q: [b => `Wie groß ist der Lorentzfaktor γ bei einer Geschwindigkeit von ${b}c?`,
    (b, t) => `Ein Raumschiff fliegt mit ${b}c an der Erde vorbei. Auf der Uhr im Raumschiff ${t === 1 ? "vergeht 1 s" : `vergehen ${t} s`}. Wie viele Sekunden vergehen dabei für einen Beobachter auf der Erde?`,
    (b, L) => `Ein Raumschiff mit ${L} m Eigenlänge fliegt mit ${b}c an der Erde vorbei. Welche Länge (in m) misst ein Beobachter auf der Erde?`,
    m => `Wie groß ist die Ruheenergie einer Masse von ${m} g? Gib das Ergebnis in ${zehn(13)} J an. (${gc})`],
  re_s: [(b, b2, r) => `γ = 1/√(1 − v²/c²) = 1/√(1 − ${b}²) = 1/√(1 − ${b2}) = <b>${r}</b>`,
    (g, t, r) => `Die ${t} s im Raumschiff ${String(t) === "1" ? "ist" : "sind"} die Eigenzeit Δt₀ (dort ruht die Uhr). γ = ${g}; Δt = γ · Δt₀ = ${g} · ${t} = <b>${r} s</b>`,
    (g, L, r) => `${L} m ist die Eigenlänge ℓ₀ (für seine Besatzung ruht das Raumschiff). γ = ${g}; ℓ = ℓ₀/γ = ${L} / ${g} = <b>${r} m</b>`,
    (m, r) => `E₀ = m · c² = ${m} kg · (${C8} m/s)² = <b>${r} · 10¹³ J</b>`],
  cu_q: [l => `Welche Energie (in eV) hat ein Photon mit der Wellenlänge ${l} nm? (${ghc})`,
    (l, W) => `Licht mit der Wellenlänge ${l} nm trifft auf ein Metall mit der Austrittsarbeit ${W} eV. Wie groß ist die maximale kinetische Energie (in eV) der Elektronen? (${ghc})`,
    W => `Wie groß ist die Grenzwellenlänge (in nm) eines Metalls mit der Austrittsarbeit ${WA_} = ${W} eV? (${ghc})`,
    (l, W) => `Licht mit der Wellenlänge ${l} nm trifft auf ein Metall mit der Austrittsarbeit ${W} eV. Wie groß muss die Gegenspannung (in V) sein, damit sie alle Elektronen aufhält? (${ghc})`,
    (P, l) => `Ein Laserpointer mit der Wellenlänge ${l} nm hat eine Leistung von ${P} mW. Wie viele Photonen sendet er pro Sekunde aus? Gib das Ergebnis in ${zehn(15)} Photonen pro Sekunde an. (${gh}; ${gc})`],
  cu_s: [(l, r) => `E = h · c/λ = 1240 / ${l} = <b>${r} eV</b>`,
    (l, e, W, r) => `${sub("E", "Photon")} = h · c/λ = 1240 / ${l} = ${e} eV; ${EK} = ${sub("E", "Photon")} − ${WA_} = ${e} − ${W} = <b>${r} eV</b>`,
    (W, r) => `Bei der Grenzwellenlänge ${sub("λ", "G")} ist h · c/${sub("λ", "G")} = ${WA_}, also ${sub("λ", "G")} = 1240 / ${W} = <b>${r} nm</b>`,
    (e, W, r) => `${sub("E", "Photon")} = h · c/λ = ${e} eV; ${EK} = ${sub("E", "Photon")} − ${WA_} = ${e} − ${W} = ${r} eV. Wegen e · ${UG_} = ${EK} ergibt sich in Volt dieselbe Zahl: ${UG_} = <b>${r} V</b>`,
    (l, e, P, r) => `${sub("E", "Photon")} = h · c/λ = ${HP} · ${C8} / (${mal(l, -7)}) ≈ ${mal(e, -19)} J. Photonen pro Sekunde: P/${sub("E", "Photon")} = ${mal(P, -3)} / (${mal(e, -19)}) ≈ <b>${r} · 10¹⁵ Photonen pro Sekunde</b>`],

  // ── Kernphysik ──
  en_q: [dm => `Ein Atomkern hat einen Massendefekt von ${dm} u. Wie groß ist seine Bindungsenergie (in MeV)? (${gu})`,
    (dm, A) => `Ein Atomkern mit der Massenzahl A = ${A} hat einen Massendefekt von ${dm} u. Wie groß ist seine Bindungsenergie pro Nukleon (in MeV)? (${gu})`],
  en_s: [(dm, r) => `${EB} = Δm · c²; 1 u entspricht 931,5 MeV, also ${EB} = ${dm} · 931,5 = <b>${r} MeV</b>`,
    (dm, e, A, r) => `${EB} = ${dm} · 931,5 = ${e} MeV; ${EB}/A = ${e} / ${A} = <b>${r} MeV pro Nukleon</b>`],
  de_q: [n => `Wie viel Prozent einer radioaktiven Probe sind nach ${n === 1 ? "einer Halbwertszeit" : `${n} Halbwertszeiten`} noch übrig?`,
    (T, p) => `Ein Isotop hat die Halbwertszeit ${TH} = ${T} Jahre. Nach wie vielen Jahren sind noch ${p} % der Probe übrig?`,
    (A, T, t) => `Eine Probe hat eine Aktivität von ${A} Bq. Die Halbwertszeit beträgt ${T} Tage. Wie groß ist die Aktivität (in Bq) nach ${t} Tagen?`,
    (iso, tipo) => `${iso} sendet ${tipo} aus. Gib die Massenzahl A und die Ordnungszahl Z des entstehenden Kerns an.`],
  de_el: (iso, Z) => `Ein ${iso}-Kern (Z = ${Z})`,
  de_iso: [["Uran-238", "Thorium"], ["Radium-226", "Radon"], ["Polonium-210", "Blei"], ["Radon-222", "Polonium"], ["Kohlenstoff-14", "Stickstoff"], ["Cobalt-60", "Nickel"],
    ["Thorium-234", "Protactinium"], ["Strontium-90", "Yttrium"], ["Iod-131", "Xenon"], ["Fluor-18", "Sauerstoff"]],   // [Isotop, Tochterkern]
  de_f: ["A", "Z"],
  de_tipo: ["ein Alphateilchen", "ein β⁻-Teilchen (ein Elektron)", "ein β⁺-Teilchen (ein Positron)"],
  de_s: [(n, p, r) => `In jeder Halbwertszeit zerfällt die Hälfte: (1/2)<sup>${n}</sup> = 1/${p}, also <b>${r} %</b>`,
    (T, p, ln, r) => `N/N₀ = e<sup>−λt</sup> mit λ = ln 2/${TH}. Wir logarithmieren: t = ${TH} · ln(N₀/N)/ln 2 = ${T} · ln(100/${p}) / ln 2 ≈ ${T} · ${ln} / 0,693 ≈ <b>${r} Jahre</b>`,
    (t, T, n, A, p, r) => `${t} Tage sind ${t}/${T} = ${n} ${n === 1 ? "Halbwertszeit" : "Halbwertszeiten"}: A = A₀/2<sup>${n}</sup> = ${A} / ${p} = <b>${r} Bq</b>`,
    (m, A, Z, A2, Z2, hijo) => [`Alphazerfall: Der Kern verliert 2 Protonen und 2 Neutronen. A = ${A} − 4 = <b>${A2}</b>; Z = ${Z} − 2 = <b>${Z2}</b>`,
      `β⁻-Zerfall: Ein Neutron wird zu einem Proton. A ändert sich nicht: A = <b>${A2}</b>; Z = ${Z} + 1 = <b>${Z2}</b>`,
      `β⁺-Zerfall: Ein Proton wird zu einem Neutron. A ändert sich nicht: A = <b>${A2}</b>; Z = ${Z} − 1 = <b>${Z2}</b>`][m] + `. Es entsteht ${hijo}-${A2}.`],
  particulas: {
    q: x => `Zu welcher Teilchenart gehört ${x}?`,
    cats: ["Quark", "Lepton", "Boson", "Hadron (zusammengesetztes Teilchen)"],
    why: ["Ein Elementarteilchen mit drittelzahliger Ladung; Quarks verbinden sich zu Hadronen.", "Ein Elementarteilchen, das nicht der starken Wechselwirkung unterliegt.", "Ein Austauschteilchen, das eine Wechselwirkung vermittelt.", "Es besteht aus Quarks."],
    items: [["das Up-Quark", 0, "Ein Elementarteilchen mit der Ladung +2/3; zwei Up-Quarks und ein Down-Quark bilden das Proton (uud)."],
      ["das Down-Quark", 0, "Ein Elementarteilchen mit der Ladung −1/3; ein Up-Quark und zwei Down-Quarks bilden das Neutron (udd)."],
      ["das Top-Quark", 0, "Ein Elementarteilchen mit der Ladung +2/3, das schwerste bekannte. Es kommt in Protonen und Neutronen (uud und udd) nicht vor und zerfällt fast sofort."],
      ["das Strange-Quark", 0, "Ein Elementarteilchen mit der Ladung −1/3. Es kommt in Protonen und Neutronen (uud und udd) nicht vor, aber in anderen Hadronen."],
      ["das Elektron", 1], ["das Elektron-Neutrino", 1], ["das Myon", 1], ["das Positron", 1],
      ["das Photon", 2], ["das Gluon", 2], ["das W-Boson", 2], ["das Higgs-Boson", 2, "Es ist ein Boson, vermittelt aber keine der vier Grundkräfte: Es ist das Teilchen des Higgs-Felds, das vielen Elementarteilchen ihre Masse gibt."],
      ["das Proton", 3], ["das Neutron", 3], ["das Pion", 3]],
    find: null,
  },
});

// fis12.particulas: Ladung eines Hadrons und Schwelle der Paarbildung
S.PA = {
  carga: { "u": 2 / 3, "d": -1 / 3, "s": -1 / 3, "c": 2 / 3, "ū": -2 / 3, "d̄": 1 / 3, "s̄": 1 / 3, "c̄": -2 / 3 },
  cargaTxt: { "u": "+2/3", "d": "−1/3", "s": "−1/3", "c": "+2/3", "ū": "−2/3", "d̄": "+1/3", "s̄": "+1/3", "c̄": "−2/3" },
  // [Quarks, Name]
  hadrones: [["u u d", "das Proton"], ["u d d", "das Neutron"], ["u u u", "das Teilchen Δ⁺⁺"], ["d d d", "das Teilchen Δ⁻"], ["u d s", "das Lambda-Teilchen Λ⁰"], ["u u s", "das Sigma-Teilchen Σ⁺"],
    ["d d s", "das Sigma-Teilchen Σ⁻"], ["u s s", "das Xi-Teilchen Ξ⁰"], ["d s s", "das Xi-Teilchen Ξ⁻"], ["s s s", "das Omega-Teilchen Ω⁻"], ["u d̄", "das Pion π⁺"], ["d ū", "das Pion π⁻"], ["u s̄", "das Kaon K⁺"],
    ["s ū", "das Kaon K⁻"], ["d s̄", "das Kaon K⁰"], ["c c̄", "das Teilchen J/ψ"], ["u d c", "das Charm-Lambda-Teilchen Λ<sub>c</sub>⁺"], ["c s̄", "das Meson D<sub>s</sub>⁺"]],
  carga_q: qs => `Welche Ladung (als Vielfaches von e, mit Vorzeichen) hat ein Hadron aus den Quarks ${qs}? (Ein Strich über dem Buchstaben bedeutet: Antiquark, mit entgegengesetzter Ladung.)`,
  carga_s: (sum, r, name) => `Wir addieren die Ladungen der Quarks: ${sum} = <b>${r}</b>. Diese Quarks hat zum Beispiel ${name}.`,
  pares: [["ein Elektron-Positron-Paar", 0.511], ["ein Myon-Antimyon-Paar", 105.7], ["ein Proton-Antiproton-Paar", 938.3], ["ein Tauon-Antitauon-Paar", 1777]],
  par_q: p => `Welche Energie (in MeV) muss ein Photon mindestens haben, um ${p} zu erzeugen? (In der Nähe eines Atomkerns, der den Impuls aufnimmt; Ruheenergien: Elektron 0,511 MeV; Myon 105,7 MeV; Proton 938,3 MeV; Tauon 1777 MeV)`,
  par_s: (p, m, r) => `Es müssen zwei Teilchen mit der Masse m entstehen, jedes mit der Ruheenergie m · c² = ${m} MeV: ${sub("E", "min")} = 2 · m · c² = 2 · ${m} = <b>${r} MeV</b>. Was darüber hinausgeht, wird zu kinetischer Energie.`,
};

// fis12.dosmasas (Feld zweier Massen in einem Punkt außerhalb ihrer Verbindungslinie)
S.DM = {
  q: (m1, m2, a, px, py) => `Eine Masse von ${m1} kg befindet sich in A(0 | 0) und eine Masse von ${m2} kg in B(${a} | 0) (Koordinaten in m). Berechne die Komponenten der Gravitationsfeldstärke in P(${px} | ${py}). Gib sie in ${zehn(-9)} N/kg an. (${gG})`,
  fx: `g<sub>x</sub> (${zehn(-9)} N/kg)`, fy: `g<sub>y</sub> (${zehn(-9)} N/kg)`,
  paso: (i, m, r, g, dx, dy, ux, uy) => `Masse ${i}: ${sub("r", i)} = ${r} m; ${sub("g", i)} = G · ${sub("m", i)}/${sub("r", i)}² = ${G11} · ${m} / ${r}² = ${mal(sig3(g), -9)} N/kg, von P zur Masse gerichtet: Vektor (${dx}; ${dy}), ${einh(ux, uy)}.`,
  suma: (gx, gy, ex, ey) => `Wir addieren die Komponenten (Betrag mal Einheitsvektor): g<sub>x</sub> ${ex} <b>${gx} · ${zehn(-9)} N/kg</b> und g<sub>y</sub> ${ey} <b>${gy} · ${zehn(-9)} N/kg</b>.`,
};

// fis12.trabajog (Potenzial zweier Massen und Arbeit des Feldes)
S.TG = {
  q: (m1, m2, a, P, Q, m) => `Eine Masse von ${m1} kg befindet sich in A(0 | 0) und eine Masse von ${m2} kg in B(${a} | 0) (Koordinaten in m). Berechne das Gravitationspotenzial in P(${P[0]} | ${P[1]}) und in Q(${Q[0]} | ${Q[1]}) (in ${zehn(-8)} J/kg, mit Vorzeichen) und die Arbeit (in ${zehn(-8)} J, mit Vorzeichen), die das Feld verrichtet, wenn sich eine Masse von ${m} kg von P nach Q bewegt. (${gG})`,
  fp: `${PP} (${zehn(-8)} J/kg)`, fq: `${PQ} (${zehn(-8)} J/kg)`, fw: `W (${zehn(-8)} J)`,
  s: (m1, m2, p1, p2, q1, q2, vp, vq, m, w, e) => `Das Potenzial ist ein Skalar: Wir addieren die Potenziale beider Massen, φ = −G · m₁/r₁ − G · m₂/r₂. In P (r₁ ${ew(p1) ? "≈" : "="} ${p1} m; r₂ ${ew(p2) ? "≈" : "="} ${p2} m): ${PP} = −${G11} · (${m1}/${p1} + ${m2}/${p2}) ${e[0]} <b>${vp} · ${zehn(-8)} J/kg</b>. In Q (r₁ ${ew(q1) ? "≈" : "="} ${q1} m; r₂ ${ew(q2) ? "≈" : "="} ${q2} m): ${PQ} = −${G11} · (${m1}/${q1} + ${m2}/${q2}) ${e[1]} <b>${vq} · ${zehn(-8)} J/kg</b>. Arbeit des Feldes: W = −m · (${PQ} − ${PP}) = m · (${PP} − ${PQ}) ${ug(e[0], e[1])} ${m} · (${vp} − (${vq})) · ${zehn(-8)} J ${ug(...e)} <b>${w} · ${zehn(-8)} J</b>${/[1-9]/.test(w) ? /^−/.test(w) ? " (negativ: Um die Masse zu bewegen, muss man von außen Arbeit verrichten)" : " (positiv: Die Masse gelangt zu einem kleineren Potenzial)" : ""}.`,
};

// fis12.orbita (zusammenhängende Aufgabe zu Kreisbahnen)
S.OR = {
  q0: (m, h) => `Ein Satellit mit der Masse ${m} kg bewegt sich auf einer Kreisbahn in ${h} km Höhe um die Erde. Berechne seine Bahngeschwindigkeit (in km/s), seine Umlaufzeit (in min) und seine mechanische Energie (in ${zehn(9)} J, mit Vorzeichen). (${gGM})`,
  fv: `${VB} (km/s)`, ft: "T (min)", fe: `${EMECH} (${zehn(9)} J)`,
  s0: (h, r, v, av, t, at, m, e, ae) => `r = R + h = 6370 km + ${h} km = ${r} m. ${VB} = √(GM/r) ≈ ${v} m/s ≈ <b>${av} km/s</b>. T = 2πr/${VB} ≈ ${t} s ≈ <b>${at} min</b>. ${EMECH} = −GMm/(2r) = −${GME} · ${m} / (2 · ${r}) = <b>${ae} · 10⁹ J</b> (negativ: Der Satellit ist an die Erde gebunden).`,
  q1: (m, h1, h2) => `Ein Satellit mit der Masse ${m} kg wechselt von einer Kreisbahn in ${h1} km Höhe auf eine Kreisbahn in ${h2} km Höhe. Berechne seine mechanische Energie auf beiden Bahnen (mit Vorzeichen) und die Energie, die man ihm zuführen muss (alles in ${zehn(9)} J). (${gGM})`,
  fe1: `${EMECH} am Anfang (${zehn(9)} J)`, fe2: `${EMECH} am Ende (${zehn(9)} J)`, fde: `ΔE (${zehn(9)} J)`,
  s1: (m, r1, r2, e1, e2, d) => `Bahnradien (vom Erdmittelpunkt aus): r₁ = ${r1} m; r₂ = ${r2} m. ${EMECH} = −GMm/(2r): E₁ ≈ <b>${e1} · 10⁹ J</b>; E₂ ≈ <b>${e2} · 10⁹ J</b>. Zugeführte Energie: ΔE = E₂ − E₁ = GMm · (1/(2r₁) − 1/(2r₂)) = ${GME} · ${m} · (1/(2 · ${r1}) − 1/(2 · ${r2})) J ≈ <b>${d} · 10⁹ J</b>. Sie ist positiv: Eine höhere Bahn kostet Energie, obwohl der Satellit dort langsamer ist.`,
  q2: (m, h) => `Ein Satellit mit der Masse ${m} kg soll vom Boden auf eine Kreisbahn in ${h} km Höhe gebracht werden. Wie viel Energie (in ${zehn(9)} J) muss man ihm mindestens zuführen, ohne die Erddrehung zu berücksichtigen? Und mit welcher Geschwindigkeit (in km/s) müsste er danach seine Bahn verlassen, um der Erde zu entkommen? (${gGM})`,
  fsu: `ΔE (${zehn(9)} J)`, fve: `${VFL} (km/s)`,
  s2: (m, r, d, vo, ve) => `Am Boden hat er nur potenzielle Energie, −GMm/R; auf der Bahn (r = ${r} m) ist die mechanische Energie −GMm/(2r). ΔE = GMm · (1/R − 1/(2r)) = ${GME} · ${m} · (1/(${mal("6,37", 6)}) − 1/(2 · ${r})) J ≈ <b>${d} · 10⁹ J</b>. Auf der Bahn ist ${VB} = √(GM/r) ≈ ${fest(vo, 2)} km/s. Zum Entkommen muss ${EMECH} null werden: ${VFL} = √2 · ${VB} ≈ <b>${ve} km/s</b>.`,
};

// fis12.doscargas (Feld zweier Ladungen in einem Punkt außerhalb ihrer Verbindungslinie)
S.DC = {
  q: (q1, q2, a, px, py) => `Eine Ladung von ${q1} μC befindet sich im Ursprung und eine Ladung von ${q2} μC im Punkt (${a} | 0) (Koordinaten in m). Berechne die Komponenten der elektrischen Feldstärke in P(${px} | ${py}) (in kN/C, mit Vorzeichen). (${gk})`,
  fx: "E<sub>x</sub> (kN/C)", fy: "E<sub>y</sub> (kN/C)",
  paso: (i, q, r, e, posi, ux, uy, eq) => `Ladung ${i} (${q} μC): ${sub("r", i)} ${ew(r) ? "≈" : "="} ${r} m; ${sub("E", i)} = k · |${sub("q", i)}|/${sub("r", i)}² = ${K9} · ${mal(abs(q), -6)} / ${r}² N/C ${eq} ${eq === "≈" ? fest(e, 1) : e} kN/C, ${posi ? "von der Ladung weg (sie ist positiv)" : "zur Ladung hin (sie ist negativ)"}: ${einh(ux, uy)}.`,
  suma: (ex, ey, sx, sy) => `Wir addieren die Komponenten (Betrag mal Einheitsvektor): E<sub>x</sub> ${sx} <b>${ex} kN/C</b> und E<sub>y</sub> ${sy} <b>${ey} kN/C</b>.`,
};

// fis12.energiae (elektrische potenzielle Energie: zwei Ladungen, kleinster Abstand, drei Ladungen, Geschwindigkeit)
S.EE = {
  q0: (q1, q2, a, h, q3) => `Eine Ladung von ${q1} μC befindet sich im Ursprung und eine Ladung von ${q2} μC im Punkt (${a} | 0) (Koordinaten in m). Berechne das Potenzial in P(0 | ${h}) (in kV) und die äußere Arbeit (in mJ), mit der man eine Ladung von +${q3} μC aus dem Unendlichen nach P bringt (beides mit Vorzeichen). (${gk})`,
  fv: `${PP} (kV)`, fw: `${sub("W", "ext")} (mJ)`,
  s0: (q1, r1, v1, q2, r2, v2, v, q3, w, e) => `Potenziale addiert man mit Vorzeichen: φ₁ = k · q₁/r₁ = ${K9} · (${mal(q1, -6)}) / ${r1} V = ${v1} kV; φ₂ = k · q₂/r₂ mit r₂ ${ew(r2) ? "≈" : "="} ${r2} m: φ₂ = ${K9} · (${mal(q2, -6)}) / ${r2} V = ${v2} kV. ${PP} = φ₁ + φ₂ ${e[0]} <b>${v} kV</b>. Im Unendlichen ist φ = 0, also ${sub("W", "ext")} = q · ${PP} ${ug(e[0])} ${mal(q3, -6)} C · ${/^−/.test(v) ? `(${v} · 10³ V)` : `${v} · 10³ V`} ${ug(...e)} <b>${w} mJ</b>${/^−/.test(w) ? " (negativ: Die Ladung kommt von selbst, das Feld verrichtet die Arbeit)" : ""}.`,
  proy: [["Alphateilchen", 2], ["Proton", 1]],
  nucleos: [["Gold", 79], ["Silber", 47], ["Kupfer", 29], ["Aluminium", 13], ["Blei", 82]],
  q1: (p, Ec, nuc, Z) => `Ein ${p} mit ${Ec} MeV kinetischer Energie fliegt frontal auf einen ruhenden ${nuc}kern (Z = ${Z}) zu, der sich nicht bewegt. Wie nahe kommt es ihm höchstens? Gib den Abstand in ${zehn(-14)} m an. (${gk}; ${ge}; 1 MeV = ${MEV} J)`,
  s1: (zp, Z, Ec, r, e) => `${EKIN} + ${EPOT} bleibt erhalten. Weit entfernt ist ${EPOT} = 0; im kleinsten Abstand d kommt das Teilchen kurz zur Ruhe: ${EKIN} = k · ${zp === 1 ? "e" : `(${zp}e)`} · (${Z}e)/d, also d = ${K9} · ${zp === 1 ? "" : `${zp} · `}${Z} · (${QE})² / (${Ec} · ${MEV}) ${e} <b>${r} · ${zehn(-14)} m</b>`,
  q2: (q, L) => `Drei Ladungen von ${q[0]} μC, ${q[1]} μC und ${q[2]} μC befinden sich in den Ecken eines gleichseitigen Dreiecks mit ${L} cm Seitenlänge. Wie groß ist die potenzielle Energie des Systems (in J, mit Vorzeichen)? (${gk})`,
  s2: (q, sum, L, e, eq) => `Wir addieren die Energien der drei Paare (Seitenlänge a): ${EPOT} = k · (q₁q₂ + q₁q₃ + q₂q₃)/a = ${K9} · [${q[0]} · ${q[1]} + ${q[0]} · ${q[2]} + ${q[1]} · ${q[2]}] · ${zehn(-12)} / ${L} = ${K9} · ${/^−/.test(sum) ? `(${mal(sum, -12)})` : mal(sum, -12)} / ${L} ${eq} <b>${e} J</b>`,
  q3: (ra, Q, rb) => `Ein Proton startet aus der Ruhe in ${ra} cm Entfernung von einer festen Ladung von +${Q} nC und entfernt sich von ihr. Welche Geschwindigkeit hat es in ${rb} cm Entfernung? Gib das Ergebnis in ${zehn(5)} m/s an. (${gk}; ${ge}; ${sub("m", "p")} = ${MP} kg)`,
  s3: (Q, ra, va, rb, vb, dv, r) => `${PA} = k · Q/${sub("r", "A")} = ${K9} · ${mal(Q, -9)} / (${mal(ra, -2)}) = ${va} V; ${PB} = ${K9} · ${mal(Q, -9)} / (${mal(rb, -2)}) = ${vb} V. Das Feld verrichtet die Arbeit W = e · (${PA} − ${PB}) = e · ${dv} V. Sie wird zu kinetischer Energie: v = √(2 · e · (${PA} − ${PB})/${sub("m", "p")}) = √(2 · ${QE} · ${dv} / (${MP})) ≈ <b>${r} · 10⁵ m/s</b>`,
};

// fis12.lorentz: Richtung der Kraft und Umlaufsinn
S.LO = {
  dirs: ["Nach rechts (+x)", "Nach links (−x)", "Nach oben (+y)", "Nach unten (−y)", "Aus der Zeichenebene heraus (⊙)", "In die Zeichenebene hinein (⊗)"],
  dirTxt: ["nach rechts", "nach links", "nach oben", "nach unten", `${RAUS} (⊙)`, `${REIN} (⊗)`],
  vec: ["\\vec e_x", "-\\vec e_x", "\\vec e_y", "-\\vec e_y", "\\vec e_z", "-\\vec e_z"],                  // TeX, nur in dir_s
  bTxt: ["nach rechts", "nach links", "nach oben", "nach unten", `${RAUS} (⊙)`, `${REIN} (⊗)`],
  dir_q: (pos, v, b) => `In einer Zeichnung zeigt x nach rechts und y nach oben. ${pos ? "Ein Proton" : "Ein Elektron"} bewegt sich ${v}. Das Magnetfeld zeigt ${b}. In welche Richtung zeigt die magnetische Kraft?`,
  dir_s: (v, b, c, pos, r) => { const k = s => s.startsWith("-") ? `(${s})` : s;
    return `$\\vec v$ hat die Richtung $${v}$ und $\\vec B$ die Richtung $${b}$, also hat $\\vec v\\times\\vec B$ die Richtung $${k(v)}\\times${k(b)} = ${c}$ (zyklische Reihenfolge $\\vec e_x\\to\\vec e_y\\to\\vec e_z$).${pos ? "" : " Die Ladung ist negativ: Die Richtung kehrt sich um."} Die Kraft zeigt <b>${r.charAt(0).toLowerCase() + r.slice(1)}</b>.`; },
  giros: ["Im Uhrzeigersinn", "Gegen den Uhrzeigersinn"],
  giro_q: (pos, sale) => `${pos ? "Ein Proton" : "Ein Elektron"} tritt senkrecht in ein homogenes Magnetfeld ein, das ${sale ? `${RAUS} (⊙)` : `${REIN} (⊗)`} zeigt. In welchem Drehsinn bewegt es sich, wenn man von vorn auf die Zeichenebene schaut?`,
  giro_s: (pos, sale, anti) => `Beispiel: Das Teilchen bewegt sich nach rechts, $\\vec v$ hat also die Richtung $\\vec e_x$, und $\\vec B$ hat die Richtung $${sale ? "" : "-"}\\vec e_z$. Dann hat $\\vec v\\times\\vec B$ die Richtung $${sale ? "-" : ""}\\vec e_y$${pos ? "" : `; die Ladung ist negativ, also zeigt die Kraft umgekehrt in Richtung $${sale ? "" : "-"}\\vec e_y$`}. Der Mittelpunkt der Kreisbahn liegt ${sale === pos ? "unterhalb" : "oberhalb"} des Teilchens: Es bewegt sich <b>${anti ? "gegen den Uhrzeigersinn" : "im Uhrzeigersinn"}</b>.`,
};

// fis12.doshilos (zwei Drähte: Feld in einem Punkt und Kraft auf eine vorbeifliegende Ladung)
S.DH = {
  q: (d, I1, I2, sale2, p1, p2, lugar, pos, v) => `Zwei lange parallele Drähte stehen im Abstand von ${d} cm senkrecht zur Zeichenebene. Im linken Draht 1 fließen ${I1} A ${RAUS} (⊙), im rechten Draht 2 fließen ${I2} A ${sale2 ? `${RAUS} (⊙)` : `${REIN} (⊗)`}. Der Punkt P liegt auf der Geraden durch beide Drähte, ${p1} cm von Draht 1 und ${p2} cm von Draht 2 entfernt (${["zwischen den Drähten", "links von Draht 1", "rechts von Draht 2"][lugar]}). x zeigt nach rechts und y nach oben. a) Wie groß ist B<sub>y</sub> in P (in μT, mit Vorzeichen)? b) ${pos ? "Ein Proton" : "Ein Elektron"} fliegt mit ${mal(v, 5)} m/s parallel zu den Drähten ${RAUS} durch P. Wie groß ist die Kraftkomponente F<sub>x</sub> (in ${zehn(-18)} N, mit Vorzeichen)? (${gmu}; ${ge})`,
  fb: "B<sub>y</sub> (μT)", ff: `F<sub>x</sub> (${zehn(-18)} N)`,
  paso: (i, I, r, b, der, sale, arriba, eq) => `Draht ${i}: ${sub("B", i)} = μ₀ · ${sub("I", i)}/(2π · ${sub("r", i)}) = ${mal(2, -7)} · ${I} / ${r} T ${eq} ${b} μT. Der Strom fließt ${sale ? `${RAUS}: Die Feldlinien laufen gegen den Uhrzeigersinn` : `${REIN}: Die Feldlinien laufen im Uhrzeigersinn`} (Rechte-Faust-Regel). P liegt ${der ? "rechts" : "links"} vom Draht, also zeigt das Feld dort nach ${arriba ? "oben (+)" : "unten (−)"}.`,
  suma: (by, pos, v, fx, e) => `a) B<sub>y</sub> ${e[0]} <b>${by} μT</b>. b) Die Geschwindigkeit hat die Richtung +z, das Feld liegt in y-Richtung. Wegen $\\vec e_z\\times\\vec e_y = -\\vec e_x$ ist F<sub>x</sub> = −q · v · B<sub>y</sub> ${ug(e[0])} −(${pos ? "+" : "−"}${QE}) · ${mal(v, 5)} · (${mal(by, -6)}) N ${ug(...e)} <b>${fx} · ${zehn(-18)} N</b>${fx === "0" ? " (es wirkt keine Kraft)" : fx.startsWith("−") ? " (nach links)" : " (nach rechts)"}.`,
};

// fis12.faraday: Stromrichtung, veränderliches Feld, sinusförmiges Feld und sich drehende Spule
S.FA = {
  sentidos: ["Im Uhrzeigersinn", "Gegen den Uhrzeigersinn", "Es fließt kein Strom"],
  // [Ursache, Änderung des Flusses: +1 nimmt zu, −1 nimmt ab, 0 ändert sich nicht]
  causas: [["Das Feld wird stärker", 1], ["Das Feld wird schwächer", -1], ["Die Schleife wird so verformt, dass ihre Fläche größer wird", 1], ["Die Schleife wird so zusammengedrückt, dass ihre Fläche kleiner wird", -1],
    ["Die Schleife bewegt sich in den Bereich des Feldes hinein", 1], ["Die Schleife bewegt sich aus dem Bereich des Feldes heraus", -1], ["Das Feld ist konstant, und die Schleife ruht", 0],
    ["Die Schleife bewegt sich in einem homogenen Feld, ohne sich zu drehen und ohne es zu verlassen", 0]],
  sen_q: (hacia, c) => `Eine Leiterschleife liegt in der Zeichenebene. Senkrecht dazu verläuft ein Magnetfeld, das ${hacia ? `${RAUS} zeigt (auf dich zu, ⊙)` : `${REIN} zeigt (von dir weg, ⊗)`}. ${c}. Du schaust von vorn auf die Zeichenebene: Wie herum fließt der induzierte Strom?`,
  sen_s: (hacia, cambio, k) => cambio === 0 ? `Der magnetische Fluss ändert sich nicht, also wird keine Spannung induziert: <b>Es fließt kein Strom.</b>` :
    `Der magnetische Fluss ${hacia ? RAUS : REIN} nimmt ${cambio > 0 ? "zu" : "ab"}. Nach der Lenz’schen Regel wirkt das induzierte Feld dieser Änderung entgegen: Es hat ${cambio > 0 ? "die entgegengesetzte" : "dieselbe"} Richtung wie das äußere Feld und zeigt ${(cambio > 0) === hacia ? REIN : RAUS}. Zeigt der Daumen der rechten Hand in diese Richtung, krümmen sich die Finger <b>${k === 0 ? "im Uhrzeigersinn" : "gegen den Uhrzeigersinn"}</b>.`,
  bt_q: (N, S, a, sg, b) => `Eine Spule mit ${N} Windungen und ${S} cm² Fläche steht senkrecht zu einem Magnetfeld mit B(t) = ${a} ${sg} ${b}t ${SI}. Wie groß ist der Betrag der induzierten Spannung (in V)?`,
  bt_s: (a, sg, b, S, N, sube, r) => `Fluss durch eine Windung: Φ = B · A mit A = ${S} m². Ableitung von ${a} ${sg} ${b}t: ΔB/Δt = ${sube ? "+" : "−"}${b} T/s. ${UI} = −N · A · ΔB/Δt = −${N} · ${S} · (${sube ? "+" : "−"}${b}), also |${UI}| = <b>${r} V</b> (konstant).`,
  sin_q: (N, S, B0, f) => `Eine ruhende Spule mit ${N} Windungen und ${S} cm² Fläche steht senkrecht zu einem Magnetfeld mit B(t) = ${B0} · sin(2π · ${f} · t) ${SI}. Wie groß ist die maximale induzierte Spannung (in V)?`,
  sin_s: (f, w, N, S, B0, r) => `ω = 2π · ${f} ≈ ${w} rad/s. ${UI} = −N · A · B′(t) = −N · A · ${sub("B", "max")} · ω · cos(ωt) (Kettenregel). Der größte Wert ist ${UM} = N · A · ${sub("B", "max")} · ω ≈ ${N} · ${S} · ${B0} · ${w} ≈ <b>${r} V</b>`,
  giro_q: (N, S, B, t) => `Eine Spule mit ${N} Windungen und ${S} cm² Fläche steht senkrecht zu einem Magnetfeld von ${B} T. In ${t} s wird sie so gedreht, dass ihre Ebene parallel zum Feld liegt. Wie groß ist der Betrag der mittleren induzierten Spannung (in V)?`,
  giro_s: (B, S, phi, N, t, r) => `Am Anfang ist der Fluss durch eine Windung Φ = B · A = ${B} · ${S} = ${phi} Wb (die Normale ist parallel zum Feld); am Ende ist er 0 (cos 90° = 0). |${UI}| = N · |ΔΦ|/Δt = ${N} · ${zp(phi)} / ${t} = <b>${r} V</b>`,
};

// fis12.varilla (Leiterstab auf Schienen)
S.VA = {
  q: (L, v, B, R) => `Ein ${L} m langer Leiterstab gleitet mit ${v} m/s auf zwei leitenden Schienen, die über einen Widerstand von ${R} Ω verbunden sind. Ein Magnetfeld von ${B} T steht senkrecht zum Stromkreis. Berechne den Betrag der induzierten Spannung (in V), die Stromstärke (in A), die magnetische Kraft, die den Stab bremst (in N), und die Leistung (in W), die nötig ist, damit seine Geschwindigkeit konstant bleibt.`,
  fe: `${UI} (V)`, fi: "I (A)", ff: "F (N)", fp: "P (W)",
  s: (B, L, v, e, R, I, F, P) => `|${UI}| = B · ℓ · v = ${B} · ${L} · ${v} = <b>${e} V</b>. I = |${UI}|/R = ${e} / ${R} = <b>${I} A</b>. F = I · ℓ · B = ${I} · ${L} · ${B} = <b>${F} N</b>, der Bewegung entgegengesetzt (Lenz’sche Regel). P = F · v = ${F} · ${v} = <b>${P} W</b>. Genauso groß ist die Leistung im Widerstand (${UI} · I): Die Energie bleibt erhalten.`,
};

// fis12.transformador: Spannung zu einem Zeitpunkt, Effektivwert und Verluste in der Leitung
S.TR = {
  inst_q: (N, S, B, t) => `Eine Spule mit ${N} Windungen und ${S} m² Fläche dreht sich mit 50 Umdrehungen pro Sekunde in einem Magnetfeld von ${B} T. Bei t = 0 steht ihre Ebene senkrecht zum Feld. Wie groß ist die induzierte Spannung (in V, mit Vorzeichen) bei t = ${t} ms?`,
  inst_s: (e0, t, ph, s, r) => `${UI} = ${UM} · sin(ωt) mit ω = 2π · 50 = 100π rad/s und ${UM} = N · B · A · ω ≈ ${abs(e0)} V. Bei t = ${t} ms: ωt = 100π · ${mal(t, -3)} ≈ ${ph} rad (Taschenrechner auf RAD), sin(ωt) ≈ ${s}; ${UI} ≈ ${e0} · ${pn(s)} ≈ <b>${r} V</b>`,
  ef_q: (N, S, B) => `Eine Spule mit ${N} Windungen und ${S} m² Fläche dreht sich mit 50 Umdrehungen pro Sekunde in einem Magnetfeld von ${B} T. Wie groß ist der Effektivwert der induzierten Spannung (in V)?`,
  ef_s: (N, B, S, e0, r) => `${UM} = N · B · A · ω = ${N} · ${B} · ${S} · 100π ≈ ${e0} V; ${UE} = ${UM}/√2 ≈ ${e0} / √2 ≈ <b>${r} V</b>`,
  lin_v: [30, 110, 220, 380], lin_pmax: { 30: 5 },   // Spannungen der Leitungen (kV) in Deutschland; mit 30 kV höchstens 5 MW
  lin_q: (P, V, R) => `Eine Leitung mit ${R} Ω Widerstand überträgt ${P} MW bei ${V} kV. Berechne die Stromstärke (in A) und die Leistung, die in den Kabeln verloren geht (in kW).`,
  fi: "I (A)", fp: `${sub("P", "Verlust")} (kW)`,
  lin_s: (P, V, I, R, pp, pc) => `I = P/U = ${mal(P, 6)} / (${mal(V, 3)}) = <b>${I} A</b>. ${sub("P", "Verlust")} = I² · R = (${mal(P, 6)} / (${mal(V, 3)}))² · ${R} W = <b>${pp} kW</b>, das sind ${etwa3(pc)} % der übertragenen Leistung. Je höher die Spannung ist, desto kleiner ist die Stromstärke, und die Verluste sind viel kleiner.`,
};

// fis12.mas: Amplitude und Nullphasenwinkel aus s₀ und v₀
S.MA = {
  q: (m, k, x0, v0) => `Ein Körper mit der Masse ${m} kg schwingt an einer Feder mit der Federkonstante ${k} N/m. Bei t = 0 ist seine Auslenkung s₀ = ${x0} cm und seine Geschwindigkeit v₀ = ${v0} m/s. Schreibe die Schwingung als s(t) = ${SM} · sin(ωt + φ₀): Berechne ${SM} (in cm) und φ₀ (in rad, zwischen 0 und 2π).`,
  fa: `${SM} (cm)`, ff: "φ₀ (rad)",
  s: (m, k, w, x0, v0, A, sn, cs, xpos, vpos, f) => `ω = √(D/m) = √(${k}/${m}) = ${w} rad/s. Aus der Energieerhaltung folgt ${SM} = √(s₀² + v₀²/ω²) = √(${pn(x0)}² + (${v0}/${w})²) m = <b>${A} cm</b>. Bei t = 0: sin φ₀ = s₀/${SM} = ${sn} und cos φ₀ = v₀/(${SM} · ω) = ${cs}. Der Sinus ist ${xpos ? "positiv" : "negativ"} und der Kosinus ${vpos ? "positiv" : "negativ"}: ${xpos ? (vpos ? "erster" : "zweiter") : (vpos ? "vierter" : "dritter")} Quadrant. φ₀ ≈ <b>${f} rad</b> (Taschenrechner auf RAD)`,
};

// fis12.ondas: ein Punkt zu einem Zeitpunkt, Phasendifferenz und Nullphasenwinkel
S.ON = {
  fy: "y (cm)", fv: `${VY} (m/s)`,
  pt_q: (eq, x, t) => `Für eine Welle gilt ${ecu(eq)} ${SI}. Berechne für den Punkt x = ${x} m zum Zeitpunkt t = ${t} s die Auslenkung y (in cm) und die Geschwindigkeit ${VY}, mit der er schwingt (in m/s), jeweils mit Vorzeichen.`,
  pt_s: (w, t, sg, k, x, ph, A, y, v, e) => `Phase: ${w} · ${t} ${sg} ${k} · ${x} ${e[0]} ${ph} rad (Taschenrechner auf RAD). y = ${YM} · sin(Phase) ${ug(e[0])} ${A} · sin(${ph}) m ${ug(...e)} <b>${y} cm</b>. ${VY} = ${YM} · ω · cos(Phase) ${ug(e[0])} ${A} · ${w} · cos(${ph}) ≈ <b>${v} m/s</b>.`,
  dx_q: (eq, dx) => `Für eine Welle gilt ${ecu(eq)} ${SI}. Wie groß ist die Phasendifferenz (in rad) zwischen zwei Punkten, die ${dx} m voneinander entfernt sind?`,
  dx_s: (k, dx, c, r) => `Δφ = k · Δx = ${k} · ${dx} = ${c === "1" ? "" : c}π ≈ <b>${r} rad</b>`,
  dt_q: (eq, dt) => `Für eine Welle gilt ${ecu(eq)} ${SI}. Wie groß ist die Phasendifferenz (in rad) an ein und demselben Punkt zwischen zwei Zeitpunkten, die ${dt} s auseinanderliegen?`,
  dt_s: (w, dt, c, r) => `Δφ = ω · Δt = ${w} · ${dt} = ${c === "1" ? "" : c}π ≈ <b>${r} rad</b>`,
  estados: ["ist der Punkt bei y = 0 und bewegt sich nach oben", `ist der Punkt ganz oben (y = ${YM})`, "ist der Punkt bei y = 0 und bewegt sich nach unten", `ist der Punkt ganz unten (y = −${YM})`],
  fases: ["0", "π/2", "π", "3π/2"],
  f0_q: (A, f, v, menos, e) => `Eine Welle mit der Amplitude ${A} m und der Frequenz ${f} Hz breitet sich mit ${v} m/s in Richtung ${menos ? "+x" : "−x"} aus. Bei x = 0 und t = 0 ${e}. Wie groß ist φ₀, wenn man y = ${YM} · sin(ωt ${menos ? "−" : "+"} kx + φ₀) schreibt?`,
  f0_s: (w, k, sg, A, c) => `ω = ${w} rad/s und k = ${k} rad/m (Vorzeichen ${sg}, weil sich die Welle in Richtung ${sg === "−" ? "+x" : "−x"} ausbreitet). Bei x = 0 und t = 0 ist y = ${A} · sin φ₀ und ${VY} = ${YM} · ω · cos φ₀. ${[`y = 0, also φ₀ = 0 oder π; der Punkt bewegt sich nach oben (${VY} > 0, cos φ₀ > 0): φ₀ = <b>0</b>.`, `y = ${YM}, also sin φ₀ = 1: φ₀ = <b>π/2</b>.`, `y = 0, also φ₀ = 0 oder π; der Punkt bewegt sich nach unten (${VY} < 0, cos φ₀ < 0): φ₀ = <b>π</b>.`, `y = −${YM}, also sin φ₀ = −1: φ₀ = <b>3π/2</b> (gleichwertig: −π/2).`][c]}`,
};

// fis12.fenomenos: Luftsäulen in Rohren
S.FE = {
  tubo_q: (cerrado, L, sig) => `Ein ${L} m langes, ${cerrado ? "einseitig geschlossenes" : "beidseitig offenes"} Rohr ist mit Luft gefüllt (${schall}). Wie groß ist ${sig ? "die Frequenz (in Hz) der nächsten möglichen Harmonischen nach der Grundschwingung" : "seine Grundfrequenz (in Hz)"}?`,
  tubo_s: (cerrado, n, L, r) => cerrado ? `Einseitig geschlossen: Knoten am geschlossenen und Bauch am offenen Ende; nur ungerade Harmonische sind möglich, f = (2n − 1) · c/(4ℓ). ${n === 1 ? "Grundfrequenz" : "Nach der Grundschwingung kommt also die 3. Harmonische"}: f = ${n === 1 ? "" : `${n} · `}340 / (4 · ${L}) = <b>${r} Hz</b>` :
    `Beidseitig offen: Bäuche an beiden Enden, dieselbe Formel wie bei der Saite, ${sub("f", "n")} = n · c/(2ℓ). ${n === 1 ? "Grundfrequenz" : "2. Harmonische"}: f = ${n === 1 ? "" : `${n} · `}340 / (2 · ${L}) = <b>${r} Hz</b>`,
};

// fis12.snell: zwei Medien, Wellenlänge im Medium und planparallele Platte
S.SN = {
  med: ["Glas", "Wasser", "Diamant", "Öl"],
  dos_q: (m1, n1, m2, n2, i) => `Ein Lichtstrahl geht mit einem Einfallswinkel von ${i}° von ${m1} (n₁ = ${n1}) in ${m2} (n₂ = ${n2}) über. Wie groß ist der Brechungswinkel (in °)?`,
  dos_s: (n1, i, n2, s, r, aleja) => `n₁ · sin α = n₂ · sin β, also sin β = ${n1} · sin ${i}° / ${n2} = ${s} und β = <b>${r}°</b>. Der Strahl wird ${aleja ? "vom Lot weg gebrochen (er geht in ein Medium mit kleinerer Brechzahl über)" : "zum Lot hin gebrochen (er geht in ein Medium mit größerer Brechzahl über)"}.`,
  lam_q: (l, n) => `Licht mit einer Wellenlänge von ${l} nm im Vakuum tritt in ein Medium mit der Brechzahl n = ${n} ein. Welche Wellenlänge (in nm) hat es dort?`,
  lam_s: (l, n, r) => `Die Frequenz ändert sich nicht, und die Geschwindigkeit wird durch n geteilt, also ${sub("λ", "Medium")} = λ₀/n = ${l} / ${n} = <b>${r} nm</b> (die Farbe bleibt gleich).`,
  lam2_q: (e, i, n) => `Ein Lichtstrahl trifft mit einem Einfallswinkel von ${i}° auf eine ${e} cm dicke planparallele Glasplatte (n = ${n}). Um wie viel (in cm) ist der austretende Strahl seitlich verschoben?`,
  lam2_s: (i, n, r, e, dif, d) => `Im Glas: sin β = sin ${i}° / ${n}, also β = ${r}°. Der Strahl tritt parallel zum einfallenden Strahl aus, verschoben um x = d · sin(α − β)/cos β ${ug(r)} ${e} · sin ${dif}° / cos ${r}° ≈ <b>${d} cm</b>`,
};

// fis12.doslentes (System aus zwei Linsen)
S.DL = {
  q: (g, f1, D, f2) => `Ein Gegenstand steht ${g} cm vor einer Sammellinse mit f₁ = ${f1} cm. In ${D} cm Abstand hinter ihr steht eine zweite Linse mit f₂ = ${f2} cm. Berechne die Bildweite b₁ der ersten Linse (in cm), die Bildweite b₂ des endgültigen Bildes, von der zweiten Linse aus gemessen (in cm, negativ bei einem virtuellen Bild), und den gesamten Abbildungsmaßstab ${sub("A", "ges")}.`,
  f1: "b₁ (cm)", f2: "b₂ (cm)", fa: sub("A", "ges"),
  s: (f1, g1, b1, A1, D, g2, f2, b2, A2, A, e, inv, real) => `Linse 1: 1/b₁ = 1/f₁ − 1/g₁ = 1/${f1} − 1/${g1}, also b₁ ${e[0]} <b>${b1} cm</b>; A₁ = |b₁|/g₁ ${e[1]} ${A1}. Dieses reelle Bild ist der Gegenstand für Linse 2, die ${D} cm hinter Linse 1 steht: g₂ = ${D} − b₁ ${e[2]} ${g2} cm. Linse 2: 1/b₂ = 1/f₂ − 1/g₂ ${ug(e[2])} ${bruch(f2)} − 1/${g2}, also b₂ ${e[3]} <b>${b2} cm</b>; A₂ = |b₂|/g₂ ${e[4]} ${A2}. ${sub("A", "ges")} = A₁ · A₂ ${e[5]} <b>${A}</b>. Das endgültige Bild ist ${real ? "reell" : "virtuell"} und gegenüber dem Gegenstand ${inv ? "umgekehrt" : "aufrecht"}.`,
};

// fis12.relatividad: relativistische kinetische Energie und Geschwindigkeit für E = n · E₀
S.RE = {
  parts: [["ein Elektron", 0.511], ["ein Proton", 938.3]],
  ec_q: (p, b) => `Welche kinetische Energie (in MeV) hat ${p} mit der Geschwindigkeit ${b}c? (Ruheenergien: Elektron 0,511 MeV; Proton 938,3 MeV)`,
  ec_s: (b, g0, e0, r, g = g0 === "2" ? g0 + MK : g0) => `γ = 1/√(1 − ${b}²) = ${g}; ${EKIN} = (γ − 1) · m · c² = (${g} − 1) · ${e0} = <b>${r} MeV</b>`,
  v_q: n => `Bei welchem Bruchteil der Lichtgeschwindigkeit (v/c, als Dezimalzahl) ist die Gesamtenergie eines Teilchens ${n}-mal so groß wie seine Ruheenergie?`,
  v_s: (n, inv, r) => `E = γ · m · c² = ${n} · m · c², also γ = ${n} und 1 − v²/c² = 1/γ² = 1/${n}² = ${inv}. Daraus folgt v/c = √(1 − ${inv}) = <b>${r}</b>`,
};

// fis12.frenado (h und W_A aus zwei Messungen). Natrium und Kalium bzw. Lithium und Calcium haben hier dieselbe Austrittsarbeit
S.FR = {
  metales: [["Natrium oder Kalium", 2.3], ["Natrium oder Kalium", 2.3], ["Caesium", 2.1], ["Lithium oder Calcium", 2.9], ["Lithium oder Calcium", 2.9], ["Zink", 4.3], ["Kupfer", 4.7]],
  q: (f1, V1, f2, V2) => `Bestrahlt man ein Metall mit Licht der Frequenz ${mal(f1, 15)} Hz, beträgt die Gegenspannung ${V1} V; bei ${mal(f2, 15)} Hz sind es ${V2} V. Berechne h (in ${zehn(-34)} J·s), die Austrittsarbeit (in eV) und die Grenzfrequenz (in ${zehn(15)} Hz). (${ge})`,
  fh: `h (${zehn(-34)} J·s)`, fw: `${WA_} (eV)`, ff: `${FG} (${zehn(15)} Hz)`,
  s: (V2, V1, f2, f1, s, h, hf, W, f0, met, e) => `Aus e · ${UG_} = h · f − ${WA_} folgt ${UG_} = (h/e) · f − ${WA_}/e: eine Gerade mit der Steigung h/e. Steigung: (${V2} − ${V1}) / ((${f2} − ${f1}) · ${zehn(15)}) ${e[0]} ${mal(s, -15)} V·s, also h = e · (h/e) ${ug(e[0])} ${QE} · ${mal(s, -15)} ${ug(e[0], e[1])} <b>${h} · ${zehn(-34)} J·s</b>. Mit der ersten Messung, in eV: h · f ${ug(e[0])} ${mal(s, -15)} · ${mal(f1, 15)} ${ug(e[0], e[2])} ${ug(e[0], e[2]) === UG ? fest(hf, 2) : hf} eV und ${WA_} = h · f − e · ${UG_} ${ug(e[0], e[2])} ${ug(e[0], e[2]) === UG ? fest(hf, 2) : hf} − ${V1} ${ug(e[0], e[2], e[3])} <b>${W} eV</b> (das passt zu ${met}). ${FG} = ${WA_}/h ${ug(e[0], e[3])} ${e[3] === "≈" ? fest(W, 2) : W} / (${mal(s, -15)}) ${ug(e[0], e[3], e[4])} <b>${f0} · ${zehn(15)} Hz</b>.`,
};

// fis12.enlace: Massendefekt aus den Massen (Kernmassen)
S.EN = {
  // [Kern, Z, A, Kernmasse (u)]
  nucleos: [["Helium-4", 2, 4, 4.00151], ["Lithium-7", 3, 7, 7.01436], ["Kohlenstoff-12", 6, 12, 11.99671], ["Stickstoff-14", 7, 14, 13.99923], ["Sauerstoff-16", 8, 16, 15.99052], ["Eisen-56", 26, 56, 55.92068], ["Uran-235", 92, 235, 234.99342]],
  q: (name, Z, A, m) => `Ein ${name}-Kern (Z = ${Z}, A = ${A}) hat die Masse ${m} u. Berechne seinen Massendefekt (in u) und seine Bindungsenergie pro Nukleon (in MeV). (${sub("m", "p")} = 1,00728 u; ${sub("m", "n")} = 1,00866 u; ${gu})`,
  fm: "Δm (u)", fe: `${EB}/A (MeV)`,
  s: (Z, N, m, dm, e, A, ea) => `Δm = Z · ${sub("m", "p")} + N · ${sub("m", "n")} − m = ${Z} · 1,00728 + ${N} · 1,00866 − ${m} = <b>${dm} u</b>. ${EB} = ${dm} · 931,5 = ${e} MeV; ${EB}/A = ${e} / ${A} = <b>${ea} MeV pro Nukleon</b>.`,
};

// fis12.laplace: Kraft auf stromdurchflossene Leiter
S.LP = {
  f_q: (L, I, B, a) => `Durch einen geraden Draht ${flie(I)} ${I} A. ${L} cm des Drahtes befinden sich in einem Magnetfeld von ${B} T, ${a === 90 ? "senkrecht zum Feld" : `in einem Winkel von ${a}° zum Feld`}. Welche Kraft (in N) wirkt auf dieses Drahtstück?`,
  f_s: (I, L, B, a, r) => `F = I · ℓ · B · sin α = ${I} · ${L} · ${B} · sin ${a}° = <b>${r} N</b>.${a === 90 ? "" : " Wäre der Draht parallel zum Feld, wäre die Kraft null."}`,
  i_q: (L, B, F) => `Ein ${L} cm langes Drahtstück steht senkrecht zu einem Magnetfeld von ${B} T. Bei welcher Stromstärke (in A) wirkt auf das Drahtstück eine Kraft von ${F} N?`,
  i_s: (F, L, B, r) => `Aus F = I · ℓ · B (sin 90° = 1) folgt I = F/(ℓ · B) = ${F} / (${L} · ${B}) = <b>${r} A</b>.`,
  bal_q: (L, m, B) => `Ein waagerechtes, ${L} cm langes Drahtstück mit einer Masse von ${m} g hängt an zwei Federn in einem waagerechten Magnetfeld von ${B} T, das senkrecht zum Draht verläuft. Bei welcher Stromstärke (in A) müssen die Federn nichts mehr tragen? (${g98})`,
  bal_s: (m, L, B, r) => `Die magnetische Kraft muss die Gewichtskraft ausgleichen: I · ℓ · B = m · g, also I = m · g/(ℓ · B) = ${m} · 9,8 / (${L} · ${B}) = <b>${r} A</b> (und zwar in der Richtung, bei der die Kraft nach oben zeigt).`,
  m_q: (N, S, I, B, th) => `Durch eine Spule mit ${N} Windungen und ${S} cm² Fläche ${I === "1" ? "fließt" : "fließen"} ${I} A. Sie befindet sich in einem homogenen Magnetfeld von ${B} T. ${th === 90 ? "Ihre Ebene ist parallel zum Feld." : `Ihre Normale bildet mit dem Feld einen Winkel von ${th}°.`} Welches Drehmoment (in N·m) wirkt auf sie?`,
  m_s: (N, I, S, B, th, r) => `M = N · I · A · B · sin θ; θ ist der Winkel zwischen der <b>Normale</b> und dem Feld${th === 90 ? " (Ebene parallel zum Feld: θ = 90°, größtes Drehmoment)" : ""}. A = ${S} m². M = ${N} · ${I} · ${zp(S)} · ${B} · sin ${th}° = <b>${r} N·m</b>.`,
  im_q: (N, S, B, M) => `Eine Spule mit ${N} Windungen und ${S} cm² Fläche liegt mit ihrer Ebene parallel zu einem Magnetfeld von ${B} T. Bei welcher Stromstärke (in A) wirkt auf sie ein Drehmoment von ${M} N·m?`,
  im_s: (M, N, S, B, r) => `Die Ebene ist parallel zum Feld: θ = 90°. I = M/(N · A · B) = ${M} / (${N} · ${S} · ${B}) = <b>${r} A</b> (A in m²).`,
  cambio: (i, x) => `${{ 2: "verdoppelt", 3: "verdreifacht", 0.5: "halbiert" }[x]} ${["die Stromstärke", "die Länge des Drahtes im Feld", "die magnetische Flussdichte"][i]}`,
  lista: cs => DE.and(cs),
  prop_q: c => `Ein stromdurchflossener Draht befindet sich in einem Magnetfeld. Man ${c}. Mit welchem Faktor wird die Kraft auf den Draht multipliziert?`,
  prop_s: (fs, r, many) => `F = I · ℓ · B · sin α ist proportional zu I, zu ℓ und zu B. Der Faktor ist ${many ? `${fs} = ` : ""}<b>${r}</b>.`,
};

// fis12.ojo: Auge und optische Geräte
S.OJ = {
  miope_q: r => `Der Fernpunkt einer kurzsichtigen Person ist ${r} cm entfernt. Welchen Brechwert (in dpt) muss ihre Brille haben? Gib ihn mit Vorzeichen an. (Der Abstand zwischen Brille und Auge wird vernachlässigt.)`,
  miope_s: (r, P) => `Die Linse muss von sehr weit entfernten Gegenständen (g → ∞, also 1/g → 0) ein virtuelles Bild im Fernpunkt erzeugen (b = −${r} m): D = 1/g + 1/b = 0 + 1/(−${r}) = <b>${P} dpt</b>. Das ist eine Zerstreuungslinse.`,
  lejos_q: pp => `Der Nahpunkt einer Person ist ${pp} cm entfernt, und sie möchte in 25 cm Entfernung lesen. Welchen Brechwert (in dpt) muss ihre Brille haben? (Der Abstand zwischen Brille und Auge wird vernachlässigt.)`,
  lejos_s: (pp, inv, P) => `Die Linse muss vom Buch (g = 0,25 m) ein virtuelles Bild im Nahpunkt erzeugen (b = −${pp} m): D = 1/g + 1/b = 1/0,25 + 1/(−${pp}) = 4 − ${inv} = <b>${P} dpt</b>. Das ist eine Sammellinse.`,
  lupa_q: f => `Welche Vergrößerung hat eine Lupe mit ${f} cm Brennweite, wenn das Bild im Unendlichen liegt (entspanntes Auge)? (Deutliche Sehweite: 25 cm)`,
  lupa_s: (f, M) => `V = s₀/f = 25 cm / ${f} cm = <b>${M}</b>.`,
  lupaf_q: M => `Welche Brennweite (in cm) muss eine Lupe haben, damit sie mit entspanntem Auge ${M}-fach vergrößert? (Deutliche Sehweite: 25 cm)`,
  lupaf_s: (M, f) => `Aus V = s₀/f folgt f = s₀/V = 25 / ${M} = <b>${f} cm</b>.`,
  micro_q: (fo, fc, L) => `Welche Vergrößerung hat ein Mikroskop mit einem Objektiv von ${fo} mm Brennweite, einem Okular von ${fc} mm Brennweite und einer Tubuslänge von ${L} mm? (Deutliche Sehweite: 25 cm)`,
  micro_s: (L, fo, fc, a, b, M) => `V = (t/${sub("f", "Ob")}) · (s₀/${sub("f", "Ok")}) = (${L}/${fo}) · (250/${fc}) = ${a} · ${b} = <b>${M}</b> (alle Längen in mm). Das Bild steht auf dem Kopf.`,
  tele_q: (fo, fc) => `Welche Vergrößerung hat ein Fernrohr mit einem Objektiv von ${fo} m Brennweite und einem Okular von ${fc} cm Brennweite?`,
  tele_s: (fo, fc, M) => `V = ${sub("f", "Ob")}/${sub("f", "Ok")}, beide Brennweiten in derselben Einheit: V = ${fo} cm / ${fc} cm = <b>${M}</b>.`,
  tubo_q: (fo, fc) => `Ein Kepler-Fernrohr hat ein Objektiv mit ${fo} m und ein Okular mit ${fc} cm Brennweite. Wie lang (in m) ist das Fernrohr ungefähr?`,
  tubo_s: (fo, fc, L) => `Die Brennpunkte von Objektiv und Okular fallen zusammen, also ist die Länge die Summe der Brennweiten: ${fo} + ${fc} = <b>${L} m</b>.`,
  acom_q: s => `Bei einem einfachen Auge ist die Linse ${s} mm von der Netzhaut entfernt. Welchen Brechwert (in dpt) hat sie beim Blick ins Unendliche?`,
  acom_s: (s, P) => `Beim Blick ins Unendliche (1/g → 0) entsteht das Bild auf der Netzhaut (b = ${s} m): D = 1/g + 1/b = 0 + 1/${s} = <b>${P} dpt</b>. Um auf 25 cm scharf zu stellen, muss die Augenlinse etwa 4 dpt dazugewinnen (Akkommodation).`,
  // [Frage, Antworten (die richtige zuerst), Erklärung]
  conceptos: [
    ["Welche Art von Linse korrigiert die Kurzsichtigkeit?", ["Eine Zerstreuungslinse", "Eine Sammellinse", "Eine Zylinderlinse"], "Das kurzsichtige Auge bündelt das Licht zu stark, und das scharfe Bild liegt vor der Netzhaut: Es braucht eine <b>Zerstreuungslinse</b>."],
    ["Welche Art von Linse korrigiert die Weitsichtigkeit (Übersichtigkeit)?", ["Eine Sammellinse", "Eine Zerstreuungslinse", "Eine Zylinderlinse"], "Das weitsichtige Auge bündelt das Licht zu schwach, und das scharfe Bild liegt hinter der Netzhaut: Es braucht eine <b>Sammellinse</b>."],
    ["Welche Art von Linse korrigiert die Hornhautverkrümmung (Astigmatismus)?", ["Eine Zylinderlinse", "Eine Sammellinse", "Eine Zerstreuungslinse"], "Die Hornhaut ist je nach Richtung verschieden gekrümmt: Das korrigiert man mit einer <b>Zylinderlinse</b>."],
    ["Was sieht eine kurzsichtige Person ohne Brille unscharf?", ["Weit entfernte Gegenstände", "Nahe Gegenstände", "Nur farbige Gegenstände"], "Weit entfernte Gegenstände werden vor der Netzhaut scharf abgebildet: Man sieht <b>in der Ferne</b> unscharf."],
    ["Warum tritt die Alterssichtigkeit (Presbyopie) mit zunehmendem Alter auf?", ["Weil die Augenlinse an Elastizität verliert und das Auge nicht mehr auf die Nähe akkommodieren kann", "Weil das Auge länger wird", "Weil sich die Hornhaut zu stark krümmt"], "Die Augenlinse verliert an <b>Elastizität</b>, und der Nahpunkt rückt weiter weg. Man korrigiert das mit Sammellinsen zum Lesen."],
    ["Wie ist das Bild, das im Auge auf der Netzhaut entsteht?", ["Reell, umgekehrt und verkleinert", "Virtuell und aufrecht", "Reell, aufrecht und vergrößert"], "Das Auge wirkt wie eine Sammellinse, wie in einer Kamera: Das Bild ist <b>reell, umgekehrt und verkleinert</b>; das Gehirn dreht es um."],
    ["Was ist bei einem astronomischen Fernrohr am wichtigsten?", ["Der Durchmesser des Objektivs, das das Licht sammelt", "Eine möglichst starke Vergrößerung", "Die Länge des Fernrohrs"], "Je größer das Objektiv ist, desto <b>mehr Licht sammelt es</b>: Man sieht schwächere Himmelskörper und feinere Einzelheiten."],
    ["Wie stellt das Auge Gegenstände in verschiedenen Entfernungen scharf?", ["Die Ziliarmuskeln verändern die Krümmung der Augenlinse", "Die Augenlinse bewegt sich zur Netzhaut hin oder von ihr weg", "Die Pupille ändert ihre Größe"], "Das ist die <b>Akkommodation</b>: Der Brechwert der Augenlinse ändert sich. Bei einer Kamera bewegt man dagegen das Objektiv."],
  ],
};

// fis12.ondasem: elektromagnetische Wellen
S.OE = {
  fm_q: f => `Welche Wellenlänge (in m) haben die Wellen eines UKW-Senders mit ${f} MHz? (${gc})`,
  fm_s: (f, l) => `λ = c/f = ${C8} / (${mal(f, 6)}) = <b>${l} m</b>.`,
  ghz: [["WLAN", 2.4], ["WLAN im oberen Frequenzband", 5], ["ein Mikrowellenherd", 2.45], ["Bluetooth", 2.4], ["ein Verkehrsradar", 24]],
  ghz_q: (w, f) => `${cap(w)} arbeitet mit einer Frequenz von ${f} GHz. Welche Wellenlänge (in cm) hat diese Strahlung? (${gc})`,
  ghz_s: (f, l) => `λ = c/f = ${C8} / (${mal(f, 9)}) m = 30 / ${f} cm = <b>${l} cm</b>.`,
  luz_q: l => `Welche Frequenz hat Licht mit einer Wellenlänge von ${l} nm? Gib das Ergebnis in ${zehn(14)} Hz an. (${gc})`,
  luz_s: (l, f) => `f = c/λ = ${C8} / (${mal(l, -9)}) = <b>${f} · ${zehn(14)} Hz</b>.`,
  b_q: E => `Das elektrische Feld einer elektromagnetischen Welle im Vakuum hat die Amplitude ${EMAX} = ${E} V/m. Welche Amplitude hat das Magnetfeld? Gib das Ergebnis in ${zehn(-8)} T an. (${gc})`,
  b_s: (E, b, n) => `Bei einer elektromagnetischen Welle im Vakuum ist E = c · B, also ${sub("B", "max")} = ${EMAX}/c = ${E} / (${C8}) = <b>${b} · ${zehn(-8)} T</b>${n ? ` = ${n} T` : ""}. Das ist winzig: Antennen reagieren vor allem auf das elektrische Feld.`,
  // [Weg, Entfernung (Mantisse, Exponent), in Minuten]
  viajes: [["von der Sonne zur Erde", 1.5, 11, true], ["vom Mond zur Erde", 3.84, 8, false], ["vom Jupiter zur Erde, wenn sich die beiden Planeten am nächsten sind", 6.3, 11, true], ["von einem GPS-Satelliten zur Erde", 2.02, 7, false]],
  t_q: (w, d, min) => `Wie lange braucht das Licht ${w}? Die Entfernung beträgt ${d} m. Gib das Ergebnis in ${min ? "Minuten an und runde auf eine Nachkommastelle" : "Sekunden an"}. (${gc})`,
  t_s: (d, t, min, r) => min ? `t = s/c = ${d} / (${C8}) = ${t} s; ${t} / 60 = <b>${r} min</b>.` : `t = s/c = ${d} / (${C8}) = <b>${r} s</b>.`,
  int_q: (P, r) => `Eine Lampe sendet ${P} W Licht gleichmäßig in alle Richtungen aus. Wie groß ist die Intensität (in W/m²) in ${r} m Entfernung?`,
  int_s: (P, r, I) => `Die Leistung verteilt sich auf eine Kugelfläche mit ${r} m Radius: I = P/(4πr²) = ${P} / (4π · ${r}²) = <b>${I} W/m²</b>. Die Intensität nimmt mit dem Quadrat der Entfernung ab.`,
  // [Strahlung, Beispiele für Wellenlängen, Bereich, Satzanfang, Name im Satz]
  espectro: [["Radiowellen", ["3 m", "300 m", "10 m"], "von mehr als 1 m", "Radiowellen haben", "Radiowellen"], ["Mikrowellen", ["12 cm", "1 cm", "5 mm"], "zwischen 1 mm und 1 m", "Mikrowellen haben", "Mikrowellen"],
    ["Infrarot", ["10 μm", "2 μm", "900 nm"], "zwischen 700 nm und 1 mm", "Infrarot hat", "Infrarot"], ["Sichtbares Licht", ["500 nm", "650 nm", "450 nm"], "zwischen 400 nm und 700 nm", "Sichtbares Licht hat", "sichtbares Licht"],
    ["Ultraviolett", ["250 nm", "300 nm", "100 nm"], "zwischen 10 nm und 400 nm", "Ultraviolett hat", "Ultraviolett"], ["Röntgenstrahlung", ["0,1 nm", "1 nm", "0,05 nm"], "zwischen 0,01 nm und 10 nm", "Röntgenstrahlung hat", "Röntgenstrahlung"],
    ["Gammastrahlung", ["0,001 nm", "0,0005 nm", "0,002 nm"], "von weniger als 0,01 nm", "Gammastrahlung hat", "Gammastrahlung"]],
  tipo_q: l => `Welche Art elektromagnetischer Strahlung hat eine Wellenlänge von ${l}?`,
  tipo_s: (l, e) => `${e[3]} Wellenlängen ${e[2]}. ${l} liegt in diesem Bereich: ${/haben$/.test(e[3]) ? "Das sind" : "Das ist"} <b>${e[4]}</b>.`,
  masf_q: "Welche dieser Strahlungsarten hat die größte Frequenz?",
  menf_q: "Welche dieser Strahlungsarten hat die kleinste Frequenz?",
  orden_s: (e, hi) => `Geordnet von der kleinsten zur größten Frequenz: Radiowellen, Mikrowellen, Infrarot, sichtbares Licht, Ultraviolett, Röntgenstrahlung, Gammastrahlung (bei der Wellenlänge ist es umgekehrt). Die ${hi ? "größte" : "kleinste"} Frequenz hat hier <b>${e[4]}</b>.`,
};

// fis12.debroglie: Welle-Teilchen-Dualismus und Unbestimmtheitsrelation
S.DB = {
  v_q: v => `Welche De-Broglie-Wellenlänge (in nm) hat ein Elektron, das sich mit ${mal(v, 6)} m/s bewegt? (${gh}; ${gm})`,
  v_s: (v, l) => `λ = h/(m · v) = ${HP} / (${ME} · ${mal(v, 6)}) m = <b>${l} nm</b>. Das ist die Größenordnung eines Atoms.`,
  V_q: V => `Ein Elektron wird aus der Ruhe mit einer Spannung von ${V} V beschleunigt. Welche De-Broglie-Wellenlänge (in nm) hat es dann? (${gh}; ${gm}; ${ge})`,
  V_s: (V, l) => `Aus ½ · m · v² = e · U folgt p = √(2 · m · e · U): λ = h/√(2 · m · e · U) = ${HP} / √(2 · ${ME} · ${QE} · ${V}) m = <b>${l} nm</b>.`,
  ep_q: `Ein Elektron und ein Proton haben die gleiche Geschwindigkeit. Wievielmal so groß wie die De-Broglie-Wellenlänge des Protons ist die des Elektrons? (${sub("m", "p")} = ${MP} kg; ${sub("m", "e")} = ${ME} kg)`,
  ep_s: r => `λ = h/(m · v): Bei gleicher Geschwindigkeit ist λ antiproportional zur Masse. ${sub("λ", "e")}/${sub("λ", "p")} = ${sub("m", "p")}/${sub("m", "e")} = ${MP} / (${ME}) = <b>${r}</b>.`,
  dxe_q: dx => `Der Ort eines Elektrons ist mit einer Unbestimmtheit von ${dx} m bekannt. Wie groß ist die Unbestimmtheit seiner Geschwindigkeit mindestens? Gib das Ergebnis in ${zehn(5)} m/s an. (${gh}; ${gm})`,
  dxe_s: (dx, r) => `Aus Δx · Δp ≥ h/(4π) folgt Δv ≥ h/(4π · m · Δx) = ${HP} / (4π · ${ME} · ${dx}) m/s = <b>${r} · 10⁵ m/s</b>. Deshalb spricht man beim Atom von Orbitalen und nicht von Bahnen.`,
  dxp_q: `Ein Proton ist in einem Atomkern eingeschlossen, mit Δx ≈ ${zehn(-14)} m. Wie groß ist die Unbestimmtheit seiner Geschwindigkeit mindestens? Gib das Ergebnis in ${zehn(6)} m/s an. (${gh}; ${sub("m", "p")} = ${MP} kg)`,
  dxp_s: r => `Aus Δx · Δp ≥ h/(4π) folgt Δv ≥ h/(4π · m · Δx) = ${HP} / (4π · ${MP} · ${zehn(-14)}) m/s = <b>${r} · 10⁶ m/s</b>. Nukleonen bewegen sich im Kern also sehr schnell.`,
  dE_q: t => `Ein Atom bleibt etwa ${t.replace(/^1 · /, "")} s lang in einem angeregten Zustand. Wie groß ist die Energieunbestimmtheit dieses Zustands mindestens? Gib das Ergebnis in ${zehn(-8)} eV an. (${gh}; 1 eV = ${QE} J)`,
  dE_s: (t, r) => `ΔE ≥ h/(4π · Δt) = ${HP} / (4π · ${t.replace(/^1 · /, "")}) J. Wir teilen durch ${QE} J/eV: ΔE ≥ <b>${r} · ${zehn(-8)} eV</b> (gerundet). Deshalb haben Spektrallinien eine natürliche Breite.`,
  p_q: l => `Welchen Impuls hat ein Photon mit der Wellenlänge ${l} nm? Gib das Ergebnis in ${zehn(-27)} kg·m/s an. (${gh})`,
  p_s: (l, r) => `Für ein Photon gilt p = h/λ = ${HP} / (${mal(l, -9)}) = <b>${r} · ${zehn(-27)} kg·m/s</b>. (p = m · v gilt hier nicht: Das Photon hat keine Masse.)`,
};

// fis12.reacciones: Kernspaltung und Kernfusion
S.RN = {
  elem: { Kr: "Krypton", Sr: "Strontium", Rb: "Rubidium", Zr: "Zirconium", Y: "Yttrium", Mo: "Molybdän" },
  fisn_q: (x, y) => `Bei der Kernspaltung ²³⁵U + n → ${x} + ${y} + x n werden x Neutronen frei. Wie groß ist x?`,
  fisn_s: (ax, ay, n) => `Die Massenzahl bleibt erhalten: 235 + 1 = ${ax} + ${ay} + x, also x = 236 − ${ax + ay} = <b>${n}</b>.`,
  fisx_q: (x, n) => `Ergänze die Kernspaltung <sup>235</sup><sub>92</sub>U + <sup>1</sup><sub>0</sub>n → ${x} + <sup>A</sup><sub>Z</sub>X + ${n} <sup>1</sup><sub>0</sub>n. Wie groß sind A und Z?`,
  fisx_s: (ax, n, A, zx, Z, el) => `Massenzahl und Ladung bleiben erhalten. A = 236 − ${ax} − ${n} = <b>${A}</b>; Z = 92 − ${zx} = <b>${Z}</b>: Es ist ${el}-${A}.`,
  // [Reaktion, Masse der Ausgangsstoffe, Masse der Produkte] (u)
  reac: [["D + T → ⁴He + n (Massen in u: D 2,014102; T 3,016049; ⁴He 4,002603; n 1,008665)", 5.030151, 5.011268],
    ["D + D → ³He + n (Massen in u: D 2,014102; ³He 3,016029; n 1,008665)", 4.028204, 4.024694],
    ["D + D → T + p (Massen in u: D 2,014102; T 3,016049; p 1,007825)", 4.028204, 4.023874],
    ["D + ³He → ⁴He + p (Massen in u: D 2,014102; ³He 3,016029; ⁴He 4,002603; p 1,007825)", 5.030131, 5.010428],
    ["⁶Li + n → ⁴He + T (Massen in u: ⁶Li 6,015123; n 1,008665; ⁴He 4,002603; T 3,016049)", 7.023788, 7.018652],
    ["²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3 n (Massen in u: ²³⁵U 235,043930; n 1,008665; ¹⁴¹Ba 140,914411; ⁹²Kr 91,926156)", 236.052595, 235.866562]],
  q_q: r => `Wie viel Energie (in MeV) wird bei dieser Kernreaktion frei? ${r}. ${gu}.`,
  q_s: (mr, mp, dm, Q) => `Vor der Reaktion: ${mr} u; danach: ${mp} u. Δm = ${dm} u, also Q = Δm · c² = ${dm} · 931,5 = <b>${Q} MeV</b>. Die Produkte haben eine etwas kleinere Masse, weil sie stärker gebunden sind.`,
  fps_q: P => `Ein Kernreaktor erzeugt eine Wärmeleistung von ${P} MW. Jede Kernspaltung setzt etwa 200 MeV frei. Wie viele Kernspaltungen finden pro Sekunde statt? Gib das Ergebnis in ${zehn(19)} an. (1 MeV = ${MEV} J)`,
  fps_s: (P, n) => `Eine Kernspaltung: 200 · ${MEV} J = ${mal("3,2", -11)} J. Kernspaltungen pro Sekunde: ${mal(P, 6)} / (${mal("3,2", -11)}) = <b>${n} · ${zehn(19)}</b>.`,
  // [Reaktion, A, Z, Teilchen]
  trans: [["<sup>14</sup><sub>7</sub>N + <sup>4</sup><sub>2</sub>He → <sup>17</sup><sub>8</sub>O + <sup>A</sup><sub>Z</sub>X", 1, 1, "ein Proton (die Reaktion von Rutherford, 1919)"],
    ["<sup>9</sup><sub>4</sub>Be + <sup>4</sup><sub>2</sub>He → <sup>12</sup><sub>6</sub>C + <sup>A</sup><sub>Z</sub>X", 1, 0, "ein Neutron (so entdeckte Chadwick es 1932)"],
    ["<sup>27</sup><sub>13</sub>Al + <sup>4</sup><sub>2</sub>He → <sup>30</sup><sub>15</sub>P + <sup>A</sup><sub>Z</sub>X", 1, 0, "ein Neutron (so entstand 1934 das erste künstliche radioaktive Isotop, Phosphor-30)"],
    ["<sup>7</sup><sub>3</sub>Li + <sup>1</sup><sub>1</sub>H → 2 <sup>A</sup><sub>Z</sub>X", 4, 2, "Helium-4: Es entstehen zwei Alphateilchen"],
    ["<sup>2</sup><sub>1</sub>H + <sup>3</sup><sub>1</sub>H → <sup>A</sup><sub>Z</sub>X + <sup>1</sup><sub>0</sub>n", 4, 2, "Helium-4 (die Fusion von Deuterium und Tritium)"],
    ["<sup>6</sup><sub>3</sub>Li + <sup>1</sup><sub>0</sub>n → <sup>4</sup><sub>2</sub>He + <sup>A</sup><sub>Z</sub>X", 3, 1, "Tritium (so soll man es in Fusionsreaktoren herstellen)"]],
  trans_q: r => `Ergänze die Kernreaktion ${r}. Wie groß sind A und Z?`,
  trans_s: (A, Z, name) => `Massenzahl und Ladung sind auf beiden Seiten gleich: A = <b>${A}</b> und Z = <b>${Z}</b>. Es ist ${name}.`,
  // [Frage, Antworten (die richtige zuerst), Erklärung]
  conceptos: [
    ["Wozu dient der Moderator in einem Kernreaktor?", ["Er bremst die Neutronen ab, damit sie mehr Uran-235-Kerne spalten", "Er absorbiert Neutronen und schaltet den Reaktor ab", "Er kühlt den Brennstoff"], "Uran-235 wird von <b>langsamen</b> Neutronen viel leichter gespalten. Neutronen absorbieren die Steuerstäbe."],
    ["Wozu dienen die Steuerstäbe in einem Kernreaktor?", ["Sie absorbieren Neutronen und regeln die Kettenreaktion", "Sie bremsen die Neutronen ab", "Sie erzeugen den Dampf"], "Sie enthalten Bor oder Cadmium und <b>absorbieren Neutronen</b>; fährt man sie ganz ein, stoppt die Kettenreaktion."],
    ["Was ist für die Kernfusion nötig?", ["Temperaturen von mehr als hundert Millionen Grad, um die elektrische Abstoßung zu überwinden", "Angereichertes Uran", "Langsame Neutronen"], "Die Kerne sind positiv geladen und stoßen sich ab: Sie kommen sich nur nahe genug, wenn sie mit riesigen Geschwindigkeiten zusammenstoßen, also bei <b>extrem hohen Temperaturen</b> (in einem Plasma)."],
    ["Wie groß ist die Masse der Produkte einer Kernspaltung oder Kernfusion im Vergleich zur Masse davor?", ["Etwas kleiner; die Differenz wird als Energie frei", "Genau gleich", "Größer"], "Die Zahl der Nukleonen bleibt gleich, aber sie sind stärker gebunden: Die Masse nimmt etwas ab, und die Energie Q = Δm · c² wird frei."],
    ["Wozu verwendet man Fluor-18 in der Medizin?", ["Als Positronenstrahler bei der PET", "Als Neutronenquelle", "Zum Sterilisieren von Instrumenten"], "Man bindet es an Glucose: Zellen, die besonders viel Glucose verbrauchen, zum Beispiel Tumorzellen, werden im <b>PET</b>-Bild (Positronen-Emissions-Tomografie) sichtbar."],
    ["Kann ein Kernkraftwerk wie eine Atombombe explodieren?", ["Nein, sein Brennstoff ist nicht stark genug angereichert", "Ja, wenn die Kühlung ausfällt", "Ja, wenn man die Steuerstäbe herauszieht"], "Das Uran in einem Kernkraftwerk enthält nur 3–5 % Uran-235. Es kann zu Dampf- oder Wasserstoffexplosionen kommen, aber <b>nicht zu einer Kernexplosion</b>."],
    ["Woher kommt die Energie der Sonne?", ["Aus der Fusion von Wasserstoff zu Helium", "Aus der Spaltung von Uran", "Aus der Verbrennung von Wasserstoff"], "In ihrem Zentrum, bei 15 Millionen Grad, wird in der Proton-Proton-Kette Wasserstoff zu <b>Helium</b>."],
    ["Wie viel Prozent Uran-235 enthält der Brennstoff eines Kernkraftwerks?", ["3–5 %", "0,7 %, wie Natururan", "Mehr als 90 %"], "Man reichert Natururan (0,7 %) auf <b>3–5 %</b> an."],
  ],
};

// Lösungen: Steht links von «=» (seit dem letzten Satzzeichen, «und» oder Gleichheitszeichen) ein gerundeter Wert, dann «≈»: 3 · 33,3 ≈ 100
const rund = f => (...a) => { let s = f(...a), t; const re = new RegExp(`(${MK}(?:(?![.;:,] | und | \\()[^=≈${UG}])*)=`, "g"); while ((t = s.replace(re, `$1${UG}`)) !== s) s = t; return s; };
const rundAll = o => { for (const k of Object.keys(o)) if (/(?:^|_)s\d?$|^paso$|^suma$|^hu_[ez]s$/.test(k)) o[k] = Array.isArray(o[k]) ? o[k].map(rund) : typeof o[k] === "function" ? rund(o[k]) : o[k]; };
[S, S.PA, S.DM, S.TG, S.OR, S.DC, S.EE, S.DH, S.FA, S.VA, S.TR, S.MA, S.ON, S.FE, S.SN, S.DL, S.RE, S.FR, S.EN, S.LP, S.OJ, S.OE, S.DB, S.RN].forEach(rundAll);

// ── Letzter Schliff der ganzen Aufgabe (gen/fis12.js ruft S.fis12.post nach dem Runden auf) ──
// DE.tidy: 12 500 und U+00A0 vor m, s, N, J, %…; UNIT: was dort fehlt, und Einheiten nach Zehnerpotenzen (10⁶ m/s) und π
const UNIT = /([\d⁰¹²³⁴⁵⁶⁷⁸⁹π](?:<\/sup>)?(?:<\/b>)?) (?=(?:(?:[kMGmfnμc]?(?:J|W|N|V|C|T|A|Hz|eV|m|s))[²³]?|kg|g|Mpc|AE|Wb|Ω|rad|u|dpt|Bq|dB|min|Windungen|Umdrehungen|Jahren?|Tagen?|Milliarden|Photonen|Halbwertszeit(?:en)?|Erdradien)(?![\p{L}\d]|<su[bp]>)|\(km\/s\))/gu;
// Zehnerpotenzen überall gleich geschrieben: · 10⁶ → · 10<sup>6</sup>
const HZ = "⁰¹²³⁴⁵⁶⁷⁸⁹", hoch = s => s.replace(/· 10(⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m, e) => `· 10<sup>${[...e].map(c => c === "⁻" ? "−" : HZ.indexOf(c)).join("")}</sup>`);
const tidy = s => DE.tidy(hoch(s.split(UG).join("≈"))).split(/(\$[^$]*\$)/).map((x, i) => i % 2 ? x : x.replace(UNIT, "$1\u00a0")).join("");
// Weitere richtige Schreibweisen der Einheit, die in der Lösung oder an der Kästchenbeschriftung steht (Namen wie Newton, Volt, Tesla: i18n/de.js)
const SAME = { "N/kg": ["m/s²"], "MJ/kg": [], "N/C": ["V/m"], "V/m": ["N/C"], "kN/C": ["kV/m"], kV: ["Kilovolt"], mJ: ["Millijoule"], fN: ["Femtonewton"], mT: ["Millitesla"], "μT": ["Mikrotesla"], "mN/m": ["Millinewton/m"],
  Wb: ["V·s", "Vs", "Weber"], Windungen: ["Windung"], "N·m": ["Nm"], "m/s": [], Hz: ["s⁻¹"], dB: ["Dezibel"], Mpc: ["Megaparsec"], MeV: ["Megaelektronenvolt"], u: [], Bq: ["Becquerel", "s⁻¹"], dpt: ["m⁻¹", "Dioptrien"], W: ["J/s"], J: ["N·m", "Nm"], kW: ["kJ/s"],
  "MeV pro Nukleon": ["MeV", "MeV/Nukleon"], Jahre: ["a"], "Milliarden Jahre": ["Mrd Jahre", "Mrd. Jahre", "Milliarden Jahren", "Milliarde Jahre"], "N·m²/C": ["V·m", "Vm"] };
const mehr = u => SAME[u] || [];
const flach = s => String(s).replace(/<sup>(.*?)<\/sup>/g, "^$1").replace(/<[^>]*>/g, "").replace(/[\u00a0\u202f]/g, " ");
// Die gezeigte Antwort gilt immer (falls das Runden mehr ausmacht als tol)
const gilt = o => {
  const v = window.WA.parseNum(String(window.WA.answerHtml(o)).replace(/<[^>]+>/g, "")), d = Math.abs(v - o.ans);
  if (v !== null && o.tol != null && d > o.tol) o.tol = d + 1e-9;
};
S.post = it => {
  for (const k of ["q", "sol", "hint", "ansHtml"]) if (typeof it[k] === "string") it[k] = tidy(it[k]);
  if (Array.isArray(it.opts)) it.opts = it.opts.map(tidy);
  (it.fields || []).forEach(f => {
    for (const k of ["label", "ansHtml"]) if (typeof f[k] === "string") f[k] = tidy(f[k]);
    const m = /\(([^()]*)\)$/.exec(flach(f.label || "")), u = m ? mehr(m[1]) : [];
    if (u.length) f.unit = u;
    if (f.kind === "num") gilt(f);
  });
  if (it.kind === "num") {
    let u = ""; for (const m of String(it.sol).matchAll(/<b>[−+]?[\d,\u202f]+(°|[\u00a0 ][^]*?)?<\/b>/g)) u = flach(m[1] || "").trim();
    const v = mehr(u); if (v.length) it.unit = v;
    gilt(it);
  }
  return it;
};
})();
