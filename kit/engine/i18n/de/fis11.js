/* WikiAula — Texte von gen/fis11.js (Physik, Klasse 11), auf Deutsch.
   Formelzeichen wie in den Lektionen: Vektoren als Spalten ($…$, KaTeX); a_t, a_Z (R nur in it_*, sonst r); v_Boot, v_Fluss; t_F, h_max; ω, φ, α;
   F_G, F_N, F_S, F_R; μ_H, μ_G; D, s; p, I, u, e; M = F · ℓ; W, P, η; E_kin, E_pot; ϑ_M, q_S; ΔU = Q + W; T_h, T_k, Q_h, Q_k, ε.
   Leerzeichen vor Einheiten, Ziffernlücken und gleichwertige Einheiten: S.post am Dateiende. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.fis11 = G.fis11 || {};
const DE = window.WA.I18N.de.gram;
const { qty } = DE;
const dec = x => window.WA.H.dec(x);
const MK = "\u2063";                                             // Marke von gen/fis11.js für gerundete Werte
const UG = "\u2061";                                             // «≈», das fin nicht mehr in «=» ändert; S.post schreibt das Zeichen
const gl = (...a) => a.some(s => String(s).includes(MK)) ? UG : "=";    // Rechnung geht mit einem gerundeten Wert weiter
const num = s => +String(s).replace(/[^\d,−]/g, "").replace("−", "-").replace(",", ".");
const k1 = n => (n === 1 ? "" : n);                               // 1t → t
const nf = n => dec(Math.abs(n));
const sn = n => (n < 0 ? "−" : "") + nf(n);
const pn = n => (n < 0 ? `(−${nf(n)})` : nf(n));                  // (−3)² und nicht −3²
const sub = (a, b) => `${a}<sub>${b}</sub>`;
const [FN, FS, FR] = ["N", "S", "R"].map(x => sub("F", x));
const [EKIN, EPOT] = ["kin", "pot"].map(x => sub("E", x));
const AT = sub("a", "t"), AZ = sub("a", "Z"), TF = sub("t", "F"), V0X = sub("v", "0x"), V0Y = sub("v", "0y"), VX = sub("v", "x"), VY = sub("v", "y");
const VB = sub("v", "Boot"), VF = sub("v", "Fluss"), MH = sub("μ", "H"), MG = sub("μ", "G"), DG = sub("D", "ges");
const TM = sub("ϑ", "M"), QS = sub("q", "S"), CW = sub("c", "Wasser"), TH = sub("T", "h"), TK = sub("T", "k"), QH = sub("Q", "h"), QK = sub("Q", "k");
const g98 = "(g = 9,8 m/s²)";
const U = n => qty(n, "Umdrehung");                               // 1 Umdrehung, 3 Umdrehungen
// Vektoren als Spalten in $…$; tex: ohne $, zum Einbauen in eine Formel
const tex = s => s.replace(/^\$|\$$/g, "").replace(/−/g, "-");
const col = (x, y) => `$\\begin{pmatrix}${tex(String(x))}\\\\${tex(String(y))}\\end{pmatrix}$`;
const vec = (x, y) => col(sn(x), sn(y));
const c0 = ds => (ds === "+ 0" ? "" : ` ${ds}`);
const rt = (a, b, ds) => `$\\vec r(t) = ${tex(col(`${k1(a)}t`, `${k1(b)}t^2${c0(ds)}`))}$ (in SI-Einheiten)`;
const rAt = (t, r) => `$\\vec r(${t}) = ${tex(r)}$ m`;
// y(t) = d0 + ½·a·t²
const ymr = (d0, a2) => (d0 ? `${sn(d0)} + ½ · ${a2} · t²` : `½ · ${a2} · t²`);
// Vielfache von π: 0,5 → «π/2», 1,5 → «3π/2», 0,75 → «3π/4»
const pi = x => { for (const d of [1, 2, 4]) { const n = Math.round(x * d); if (Math.abs(x * d - n) < 1e-9) { if (!n) return "0"; const t = (n === 1 ? "" : n) + "π"; return d === 1 ? t : `${t}/${d}`; } } return nf(x) + "π"; };
const tx = a => (a === 1 ? "x" : `x/${a}`);
const gcd = (x, y) => (y ? gcd(y, x % y) : x);
const fr2 = (n, d) => { const m = gcd(n, d), p = n / m, q = d / m; return q === 1 ? k1(p) : `(${p}/${q})`; };   // 2/4 → «(1/2)», 4/4 → «»
const boot = (vb, vr) => `Ein Boot fährt mit ${vb} m/s gegenüber dem Wasser, und der Fluss fließt mit ${vr} m/s.`;
const kiste = (m, F, a) => `Du ziehst eine ${m} kg schwere Kiste mit ${F} N an einem Seil, das mit der Waagerechten einen Winkel von ${a}° bildet.`;
const wurf = (v, a) => `Ein Körper wird mit ${v} m/s unter einem Winkel von ${a}° zum Boden abgeworfen.`;
Object.assign(S, {
  vec, pi,
  // ── Kinematik mit Vektoren ──
  ve_q: [(a, b, c, d, t1, t2) => `Für einen Körper gilt ${rt(a, b, d)}. Wie groß ist der Betrag seiner Verschiebung zwischen t = ${t1} s und t = ${t2} s (in m)?`,
    (a, b, d, t) => `Für einen Körper gilt ${rt(a, b, d)}. Wie groß ist der Betrag seiner Geschwindigkeit bei t = ${t} s (in m/s)?`,
    (a, b, d, t1, t2) => `Für einen Körper gilt ${rt(a, b, d)}. Wie groß ist der Betrag seiner Durchschnittsgeschwindigkeit (als Vektor) zwischen t = ${t1} s und t = ${t2} s (in m/s)?`,
    (a, c, b, d) => `Für einen Körper gilt $\\vec r(t) = ${tex(col(c ? `${k1(a)}t + ${k1(c)}t^2` : `${k1(a)}t`, `${k1(b)}t^2${c0(d)}`))}$ (in SI-Einheiten). Wie groß ist der Betrag seiner Beschleunigung (in m/s²)?`,
    (a, b, d, t) => `Für einen Körper gilt ${rt(a, b, d)}. Welchen Winkel bildet seine Geschwindigkeit bei t = ${t} s mit der x-Achse (in Grad)?`,
    (kind, a, b, d, R) => `Für einen Körper gilt $\\vec r(t) = ${tex(kind === 2 ? col(`${R}\\cos t`, `${R}\\sin t`) : col(`${k1(a)}t`, `${k1(b)}t${kind === 0 ? "" : "^2"}${c0(d)}`))}$ (in SI-Einheiten). Welche Form hat seine Bahn?`],
  ve_s: [(t1, r1, t2, r2, dr, dx, dy, r) => `Wir setzen die Zeiten ein: ${rAt(t1, r1)}; ${rAt(t2, r2)}. $\\Delta\\vec r = \\vec r(${t2}) - \\vec r(${t1}) = ${tex(dr)}$ m; $|\\Delta\\vec r|$ = √(${pn(dx)}² + ${pn(dy)}²) = <b>${r} m</b>`,
    (a, a2, d0, t, vx, vy, r) => `x = ${k1(a)}t ist eine gleichförmige Bewegung: ${VX} = ${a} m/s. y = ${ymr(d0, a2)} ist eine gleichmäßig beschleunigte Bewegung mit ${V0Y} = 0 und ${sub("a", "y")} = ${a2} m/s², also ${VY} = ${a2} · t = ${a2} · ${t} = ${vy} m/s. $|\\vec v|$ = √(${vx}² + ${vy}²) = <b>${r} m/s</b>`,
    (t1, r1, t2, r2, dr, dt, vm, vx, vy, r) => `${rAt(t1, r1)}; ${rAt(t2, r2)}; $\\Delta\\vec r = ${tex(dr)}$ m. Durchschnittsgeschwindigkeit: $\\bar{\\vec v} = \\dfrac{\\Delta\\vec r}{\\Delta t} = \\dfrac{1}{${dt}}\\cdot${tex(dr)} = ${tex(vm)}$ m/s; $|\\bar{\\vec v}|$ = √(${vx}² + ${vy}²) = <b>${r} m/s</b>`,
    (a, c, b, d0, ax, ay, va, r) => `${c ? `x = ${k1(a)}t + ½ · ${ax} · t² ist eine gleichmäßig beschleunigte Bewegung: ${sub("a", "x")} = ${ax} m/s²` : `x = ${k1(a)}t ist eine gleichförmige Bewegung: ${sub("a", "x")} = 0`}. y = ${ymr(d0, ay)} ist ${c ? "auch eine" : "eine gleichmäßig"} beschleunigte Bewegung: ${sub("a", "y")} = ${ay} m/s². $\\vec a = ${tex(va)}$ m/s² (konstant); $|\\vec a|$ = √(${ax}² + ${ay}²) = <b>${r} m/s²</b>`,
    (a, a2, d0, t, vy, tg, r) => `x = ${k1(a)}t ist eine gleichförmige Bewegung: ${VX} = ${a} m/s. y = ${ymr(d0, a2)} ist eine gleichmäßig beschleunigte Bewegung: ${VY} = ${a2} · t = ${a2} · ${t} = ${vy} m/s. tan α = ${VY}/${VX} = ${vy} / ${a} = ${tg}, also α ${gl(tg)} arctan ${tg} ${gl(r)} <b>${r}°</b>`,
    (kind, a, b, ds, R) => { if (kind === 2) return `x² + y² = ${R}² · cos² t + ${R}² · sin² t = ${R}² · (cos² t + sin² t) = ${R * R}: Das ist ein <b>Kreis</b> um den Ursprung mit dem Radius ${R} m.`;
      const e = a === 1 ? "x" : `(x/${a})`, m = b === 1 ? "" : `${b} · `;
      return kind === 0 ? `Aus x = ${k1(a)}t folgt t = ${tx(a)}. Eingesetzt: y = ${a === 1 ? `${k1(b)}x` : m + tx(a)}${c0(ds)}. Hier kommt x nur in der ersten Potenz vor: Das ist eine <b>Gerade</b>.`
        : `Aus x = ${k1(a)}t folgt t = ${tx(a)}. Eingesetzt: y = ${a === 1 ? `${k1(b)}x²${c0(ds)}` : `${m}${e}²${c0(ds)} = ${fr2(b, a * a)}x²${c0(ds)}`}. Hier kommt x im Quadrat vor: Das ist eine <b>Parabel</b>.`; }],
  tray: ["Eine Gerade", "Eine Parabel", "Ein Kreis"],
  it_q: [(v, R, at) => `Ein Auto fährt mit ${v} m/s durch eine Kurve mit ${R} m Radius und hat dabei eine Tangentialbeschleunigung von ${at} m/s². Wie groß ist seine gesamte Beschleunigung (in m/s²)?`,
    (v, R) => `Ein Körper bewegt sich mit ${v} m/s durch eine Kurve mit ${R} m Radius. Wie groß ist seine Radialbeschleunigung (in m/s²)?`,
    (v, an) => `Ein Zug fährt mit ${v} m/s. Seine Radialbeschleunigung soll höchstens ${an} m/s² betragen. Welchen Radius müssen die Kurven mindestens haben (in m)?`,
    (v, R, at) => `Ein Auto fährt mit ${v} m/s durch eine Kurve mit ${R} m Radius und bremst dabei mit ${at} m/s². Wie groß ist der Betrag seiner gesamten Beschleunigung (in m/s²)?`,
    (v, R, at, frena) => `Ein Auto fährt mit ${v} m/s durch eine Kurve mit ${R} m Radius und ${frena ? "bremst" : "beschleunigt"} dabei mit ${at} m/s². Welchen Winkel bildet seine gesamte Beschleunigung mit der Tangente an die Kurve (in Grad)?`],
  it_s: [(v, R, an, at, r) => `${AZ} = v²/R = ${v}² / ${R} = ${an} m/s². Die beiden Komponenten stehen senkrecht aufeinander: a = √(${AT}² + ${AZ}²) = √(${at}² + ${an}²) = <b>${r} m/s²</b>`,
    (v, R, r) => `${AZ} = v²/R = ${v}² / ${R} = <b>${r} m/s²</b>`,
    (v, an, r) => `${AZ} = v²/R, also R = v²/${AZ} = ${v}² / ${an} = <b>${r} m</b>`,
    (v, R, an, at, r) => `Das Auto bremst: ${AT} = −${at} m/s². ${AZ} = v²/R = ${v}² / ${R} = ${an} m/s². Die beiden Komponenten stehen senkrecht aufeinander: a = √((−${at})² + ${an}²) = <b>${r} m/s²</b> (beim Quadrieren fällt das Minuszeichen weg).`,
    (v, R, an, at, tg, r, frena) => `${AZ} = v²/R = ${v}² / ${R} = ${an} m/s²; |${AT}| = ${at} m/s². tan φ = ${AZ}/|${AT}| = ${an} / ${at} = ${tg}, also φ = <b>${r}°</b>, zur Innenseite der Kurve und nach ${frena ? "hinten (das Auto bremst)" : "vorn (das Auto beschleunigt)"}.`],
  re_q: [(d, vb, vr) => `Ein Fluss ist ${d} m breit und fließt mit ${vr} m/s. Ein Boot hält mit ${vb} m/s (gegenüber dem Wasser) senkrecht auf das andere Ufer zu. Wie weit treibt die Strömung es ab (in m)?`,
    (vb, vr) => `Ein Boot hält mit ${vb} m/s (gegenüber dem Wasser) senkrecht auf das andere Ufer zu. Der Fluss fließt mit ${vr} m/s. Wie schnell ist das Boot gegenüber dem Ufer (in m/s)?`,
    (v1, v2) => `Du gehst mit ${v1} m/s auf einem Laufband, das sich mit ${v2} m/s in die entgegengesetzte Richtung bewegt. Deine Gehrichtung ist die positive Richtung. Wie groß ist deine Geschwindigkeit gegenüber dem Boden (in m/s)?`,
    (vl, vc) => `Der Regen fällt senkrecht mit ${vl} m/s, und ein Auto fährt mit ${vc} m/s. Wie schnell sind die Tropfen vom Auto aus gesehen (in m/s)?`,
    (vb, vr) => `${boot(vb, vr)} Es soll genau gegenüber ankommen. Um welchen Winkel gegenüber der Senkrechten zum Ufer muss es flussaufwärts steuern (in Grad)?`,
    (d, vb, vr) => `${boot(vb, vr)} Der Fluss ist ${d} m breit. Das Boot steuert so weit flussaufwärts, dass es genau gegenüber ankommt. Wie lange braucht es für die Überfahrt (in s)?`,
    (vl, vc) => `Der Regen fällt senkrecht mit ${vl} m/s, und ein Auto fährt mit ${vc} m/s. Welchen Winkel mit der Senkrechten bildet die Bewegung der Tropfen vom Auto aus gesehen (in Grad)?`],
  re_s: [(d, vb, vr, t, r) => `Für die Überfahrt zählt nur die Geschwindigkeit zum anderen Ufer hin: t = d/${VB} = ${d} / ${vb} = ${t} s. Abdrift: x = ${VF} · t = ${vr} · ${t} = <b>${r} m</b>`,
    (vb, vr, r) => `Die beiden Geschwindigkeiten stehen senkrecht aufeinander: v = √(${VB}² + ${VF}²) = √(${vb}² + ${vr}²) = <b>${r} m/s</b>`,
    (v1, v2, r) => `Deine Gehrichtung ist positiv; das Laufband bewegt sich entgegengesetzt (−${v2} m/s): v = ${v1} + (−${v2}) = <b>${r} m/s</b>`,
    (vl, vc, r) => `Vom Auto aus gesehen bewegen sich die Tropfen mit ${vl} m/s nach unten und außerdem mit ${vc} m/s nach hinten. Beide Geschwindigkeiten stehen senkrecht aufeinander: v′ = √(${vl}² + ${vc}²) = <b>${r} m/s</b>`,
    (vb, vr, s, r) => `Die Komponente der Bootsgeschwindigkeit entlang des Flusses muss die Strömung ausgleichen: ${VB} · sin θ = ${VF}, also sin θ = ${vr} / ${vb} = ${s} und θ = <b>${r}°</b>`,
    (d, vb, vr, s, th, vu, r) => `Damit das Boot nicht abgetrieben wird, muss gelten: sin θ = ${VF}/${VB} = ${vr} / ${vb} = ${s}, also θ = ${th}°. Für die Überfahrt zählt nur ${VB} · cos θ ${gl(th)} ${vb} · cos ${th}° ${gl(th)} ${vu} m/s. t = ${d} / ${vu} = <b>${r} s</b>`,
    (vl, vc, tg, r) => `Vom Auto aus gesehen bewegen sich die Tropfen mit ${vl} m/s nach unten und außerdem mit ${vc} m/s nach hinten: tan α = ${vc} / ${vl} = ${tg}, also α = <b>${r}°</b> zur Senkrechten.`],
  // ── Geradlinige und überlagerte Bewegungen ──
  gr_q: (v, t1, t2, t3) => `Ein Auto beschleunigt in ${t1} s von 0 auf ${v} m/s, fährt ${t2} s lang mit dieser Geschwindigkeit weiter und bremst dann in ${t3} s bis zum Stillstand. Welchen Weg legt es zurück (in m)?`,
  gr_s: (v, t1, t2, t3, a, b, c, r) => `Der Weg ist die Fläche unter dem Graphen im t-v-Diagramm. Dreieck: ½ · ${t1} · ${v} = ${a} m; Rechteck: ${t2} · ${v} = ${b} m; Dreieck: ½ · ${t3} · ${v} = ${c} m. Insgesamt: ${a} + ${b} + ${c} = <b>${r} m</b>`,
  gr_q2: (x1, x2, t1, t2) => `In einem t-x-Diagramm ist der Graph eine Gerade: Bei t = ${t1} s ist x = ${x1} m, bei t = ${t2} s ist x = ${x2} m. Wie groß ist die Geschwindigkeit (in m/s, mit Vorzeichen)?`,
  gr_s2: (x1, x2, t1, t2, dx, dt, r) => `Die Geschwindigkeit ist die Steigung: v = Δx/Δt = (${sn(x2)} − ${pn(x1)}) / (${t2} − ${t1}) = ${sn(dx)} / ${dt} = <b>${r} m/s</b>`,
  gr_q3: (v1, v2, t) => `In einem t-v-Diagramm ist der Graph eine Gerade: Die Geschwindigkeit ändert sich in ${t} s von ${v1} m/s auf ${v2} m/s. Wie groß ist die Beschleunigung (in m/s², mit Vorzeichen)?`,
  gr_s3: (v1, v2, t, dv, r) => `Die Beschleunigung ist die Steigung: a = Δv/Δt = (${v2} − ${v1}) / ${t} = ${dv} / ${t} = <b>${r} m/s²</b>`,
  gr_f: ["Verschiebung (in m)", "Zurückgelegter Weg (in m)"],
  gr_q4: (v0, t) => `Ein Ball wird mit ${v0} m/s senkrecht nach oben geworfen (g = 10 m/s²). Berechne mit dem t-v-Diagramm seine Verschiebung und den zurückgelegten Weg in den ersten ${t} s.`,
  gr_s4: (v0, ts, t, up, tb, vt, dn, dx, dist) => `Der Graph im t-v-Diagramm ist eine Gerade: Sie beginnt bei ${v0} m/s, hat die Steigung −10 m/s² und schneidet die t-Achse bei t = ${v0} / 10 = ${ts} s (höchster Punkt). Aufstieg: Dreieck über der Achse, ½ · ${ts} · ${v0} = ${up} m. Fall: Nach ${String(tb) === "1" ? "1 weiteren Sekunde" : `weiteren ${tb} s`} ist die Geschwindigkeit −${vt} m/s; Dreieck unter der Achse, ½ · ${tb} · ${vt} = ${dn} m. Verschiebung = ${up} − ${dn} = <b>${dx} m</b>; zurückgelegter Weg = ${up} + ${dn} = <b>${dist} m</b>`,
  gr_q5: (x0, v0, a, t) => `Ein Körper startet bei x₀ = ${x0} m ${v0 ? `mit v₀ = ${v0} m/s` : "aus der Ruhe"} und beschleunigt ${t} s lang mit ${a} m/s². Nutze die Flächen im t-a- und im t-v-Diagramm: An welchem Ort x ist er danach (in m)?`,
  gr_s5: (x0, v0, a, t, dv, v, dx, r) => `Fläche im t-a-Diagramm: Δv = ${a} · ${t} = ${dv} m/s, am Ende ist also v = ${v0} + ${dv} = ${v} m/s. Fläche im t-v-Diagramm (${v0 ? "Trapez" : "Dreieck"}): Δx = (${v0} + ${v}) / 2 · ${t} = ${dx} m. x = x₀ + Δx = ${x0} + ${dx} = <b>${r} m</b>`,
  ho_q: [(v, h) => `Ein Stein wird aus ${h} m Höhe mit ${v} m/s waagerecht geworfen. Welche Wurfweite erreicht er (in m)? ${g98}`,
    (h) => `Ein Gegenstand wird aus ${h} m Höhe waagerecht geworfen. Wie lange fällt er bis zum Boden (in s)? ${g98}`,
    (v, h) => `Ein Ball wird aus ${h} m Höhe mit ${v} m/s waagerecht geworfen. Wie schnell ist er, wenn er am Boden ankommt (in m/s)? ${g98}`,
    (h, x) => `Eine Murmel rollt über die Kante eines ${h} m hohen Tisches und kommt ${x} m von der Kante entfernt auf dem Boden auf. Wie schnell war sie an der Kante (in m/s)? ${g98}`],
  ho_s: [(h, t, v, r) => `Am Boden ist y = 0: ${TF} = √(2h/g) = √(2 · ${h} / 9,8) = ${t} s. x = v₀ · ${TF} = ${v} · ${t} = <b>${r} m</b>`,
    (h, r) => `Am Boden ist y = 0: h = ½ · g · ${TF}², also ${TF} = √(2h/g) = √(2 · ${h} / 9,8) = <b>${r} s</b>`,
    (h, t, vy, v, r) => `${TF} = √(2h/g) = √(2 · ${h} / 9,8) = ${t} s; |${VY}| = g · ${TF} = 9,8 · ${t} = ${vy} m/s (nach unten). v = √(v₀² + ${VY}²) = √(${v}² + ${vy}²) = <b>${r} m/s</b>`,
    (h, t, x, r) => `Fallzeit: ${TF} = √(2h/g) = √(2 · ${h} / 9,8) = ${t} s. Aus x = v₀ · ${TF} folgt v₀ = x/${TF} = ${x} / ${t} = <b>${r} m/s</b>`],
  pa_q: [(v, a) => `${wurf(v, a)} Welche Wurfhöhe erreicht er (in m)? ${g98}`,
    (v, a) => `${wurf(v, a)} Wie groß ist seine Wurfweite auf ebenem Boden (in m)? ${g98}`,
    (v, a) => `${wurf(v, a)} Wie groß ist seine Flugzeit auf ebenem Boden (in s)? ${g98}`,
    (v) => `Ein Körper wird auf ebenem Boden mit ${v} m/s abgeworfen; der Abwurfwinkel ist frei wählbar. Wie groß kann seine Wurfweite höchstens sein (in m)? ${g98}`,
    (v, a, t) => `${wurf(v, a)} In welcher Höhe ist er nach ${t} s (in m)? ${g98}`,
    (v, a, d) => `Ein Ball fliegt mit ${v} m/s unter einem Winkel von ${a}° zum Boden los. In welcher Höhe ist er, wenn er waagerecht ${d} m weit gekommen ist (in m)? ${g98}`,
    (v, a, h0) => `Ein Stein wird aus ${h0} m Höhe mit ${v} m/s schräg nach oben geworfen, unter einem Winkel von ${a}° zur Waagerechten. Welche Wurfweite erreicht er, bis er am Boden ankommt (in m)? ${g98}`],
  pa_s: [(v, a, s, vy, r) => `${V0Y} = v₀ · sin θ = ${v} · sin ${a}° = ${v} · ${s} = ${vy} m/s. Am höchsten Punkt ist ${VY} = 0: ${sub("h", "max")} = ${V0Y}²/(2g) = ${vy}² / 19,6 = <b>${r} m</b>`,
    (v, a2, v2, s2, r) => `Abwurf und Aufprall liegen auf gleicher Höhe: ${sub("x", "max")} = v₀² · sin 2θ / g = ${v}² · sin ${a2}° / 9,8 = ${v2} · ${s2} / 9,8 = <b>${r} m</b>`,
    (v, a, s, vy, r) => `${V0Y} = v₀ · sin θ = ${v} · sin ${a}° = ${v} · ${s} = ${vy} m/s. Aufstieg und Fall dauern gleich lange: ${TF} = 2 · ${V0Y}/g = 2 · ${vy} / 9,8 = <b>${r} s</b>`,
    (v, r) => `Die Wurfweite ist bei 45° am größten (sin 90° = 1): ${sub("x", "max")} = v₀²/g = ${v}² / 9,8 = <b>${r} m</b>`,
    (v, a, s, vy, t, p1, p2, r) => `${V0Y} = ${v} · sin ${a}° = ${v} · ${s} = ${vy} m/s. y = ${V0Y} · t − ½ · g · t² = ${vy} · ${t} − 4,9 · ${t}² = ${p1} − ${p2} = <b>${r} m</b>`,
    (v, a, c, s, vx, vy, d, t, p1, p2, r) => `${V0X} = ${v} · cos ${a}° = ${v} · ${c} = ${vx} m/s; ${V0Y} = ${v} · sin ${a}° = ${v} · ${s} = ${vy} m/s. Aus x = ${d} m folgt t = x/${V0X} = ${d} / ${vx} = ${t} s. Dann ist y = ${V0Y} · t − ½ · g · t² = ${vy} · ${t} − 4,9 · ${t}² = ${p1} − ${p2} = <b>${r} m</b>`,
    (v, a, h0, vx, vy, disc, t, tn, r) => `${V0X} = ${v} · cos ${a}° ${gl(vx)} ${vx} m/s; ${V0Y} = ${v} · sin ${a}° ${gl(vy)} ${vy} m/s. Am Boden ist y = h₀ + ${V0Y} · t − ½ · g · t² = 0, das heißt 4,9t² − ${vy}t − ${h0} = 0. t = (${vy} ± √(${vy}² + 4 · 4,9 · ${h0})) / 9,8 = (${vy} ± ${disc}) / 9,8. Die negative Lösung (${tn} s) hat hier keinen Sinn, also ${TF} ${gl(t)} ${t} s. x = ${V0X} · ${TF} = ${vx} · ${t} = <b>${r} m</b>`],
  // ── Kreisbewegung ──
  mc_q: [(rpm, R) => `Eine Scheibe dreht sich mit ${rpm} U/min. Ein Punkt ist ${R} m von der Drehachse entfernt. Wie groß ist seine Bahngeschwindigkeit (in m/s)?`,
    (T, R) => `Ein Punkt bewegt sich gleichförmig auf einer Kreisbahn mit ${R} m Radius. Die Periodendauer beträgt ${T} s. Wie groß ist seine Zentripetalbeschleunigung (in m/s²)?`,
    (r1, r2, w1) => `Zwei Räder mit ${r1} cm und ${r2} cm Radius sind durch einen Riemen verbunden. Das erste dreht sich mit ${w1} rad/s. Wie groß ist die Winkelgeschwindigkeit des zweiten (in rad/s)?`,
    (z1, z2) => `Das Kettenblatt eines Fahrrads hat ${z1} Zähne und das Ritzel ${z2}. Wie viele Umdrehungen macht das Hinterrad bei einer Umdrehung der Tretkurbel?`,
    (p0, w, t) => `Ein Punkt auf einer Kreisbahn startet bei φ₀ = ${p0} rad und dreht sich mit ω = ${w} rad/s. Wie viele Umdrehungen hat er nach ${t} s gemacht?`,
    (p0, w, t) => `Ein Punkt auf einer Kreisbahn startet bei φ₀ = ${p0} rad und dreht sich mit ω = ${w} rad/s. Winkel werden von der positiven x-Achse aus gegen den Uhrzeigersinn gemessen. Welcher Winkel zwischen 0 und 2π gibt seinen Ort nach ${t} s an (in rad)?`],
  mc_s: [(rpm, w, R, r) => `Wir rechnen in rad/s um: ω = ${rpm} · 2π / 60 ${gl(w)} ${w} rad/s. v = ω · r = ${w} · ${R} = <b>${r} m/s</b>`,
    (T, w, R, r) => `ω = 2π/T = 2π / ${T} ${gl(w)} ${w} rad/s; ${AZ} = ω² · r = ${w}² · ${R} = <b>${r} m/s²</b>`,
    (r1, r2, w1, r) => `Der Riemen rutscht nicht: ω₁ · r₁ = ω₂ · r₂, also ω₂ = ω₁ · r₁/r₂ = ${w1} · ${r1} / ${r2} = <b>${r} rad/s</b> (die Zentimeter kürzen sich weg).`,
    (z1, z2, r) => `Der Radius ist proportional zur Zahl der Zähne. Das Ritzel, und mit ihm das Hinterrad, macht pro Umdrehung der Tretkurbel ${z1} / ${z2} = <b>${U(r)}</b>.`,
    (w, t, dphi, turns) => `Drehwinkel: Δφ = ω · t = ${w} · ${t} = ${dphi} rad. Zahl der Umdrehungen: Δφ/(2π) = <b>${U(turns)}</b> (φ₀ zählt nicht mit: Der Winkel gibt nur an, wo der Punkt startet).`,
    (p0, w, t, phi, n, red, r, donde) => `φ = φ₀ + ω · t = ${p0} + ${w} · ${t} = ${phi} rad. ${n ? `Wir ziehen ${n === 1 ? "eine ganze Umdrehung (2π)" : `${n} ganze Umdrehungen (je 2π)`} ab: ` : "Der Winkel liegt schon zwischen 0 und 2π: "}${red === "0" ? "φ = <b>0 rad</b>" : `φ = ${red} rad ≈ <b>${r} rad</b>`}${donde}`],
  dondePi: red => ({ 0: " (rechts vom Mittelpunkt)", 0.5: " (oben)", 1: " (links vom Mittelpunkt)", 1.5: " (unten)" })[red] || "",
  ma_q: [(w0, w, t) => `Die Winkelgeschwindigkeit eines Rades ändert sich in ${t} s gleichmäßig von ${w0} rad/s auf ${w} rad/s. Wie groß ist seine Winkelbeschleunigung (in rad/s², mit Vorzeichen)?`,
    (w0, t) => `Ein Ventilator dreht sich mit ${w0} rad/s und wird dann in ${t} s gleichmäßig bis zum Stillstand abgebremst. Wie viele Umdrehungen macht er dabei noch?`,
    (a, t, R) => `Ein Rad mit ${R} m Radius beginnt sich aus der Ruhe mit α = ${a} rad/s² zu drehen. Wie groß ist die Bahngeschwindigkeit am Rand nach ${t} s (in m/s)?`,
    (rpm, t) => `Eine Zentrifuge wird in ${t} s aus der Ruhe auf ${rpm} U/min beschleunigt. Wie groß ist ihre Winkelbeschleunigung (in rad/s²)?`,
    (al, R, t) => `Eine Zentrifuge beginnt sich aus der Ruhe mit α = ${al} rad/s² zu drehen. Ein Punkt ist ${R} m von der Drehachse entfernt. Wie groß ist seine gesamte Beschleunigung nach ${t} s (in m/s²)?`,
    (v, t, R) => `Ein Auto beschleunigt in ${t} s von 0 auf ${v} m/s. Seine Räder haben ${R} m Radius und rollen, ohne zu rutschen. Wie groß ist die Winkelbeschleunigung der Räder (in rad/s²)?`],
  ma_s: [(w0, w, t, r) => `α = Δω/Δt = (${w} − ${w0}) / ${t} = <b>${r} rad/s²</b>`,
    (w0, t, al, phi, r) => `Der Drehwinkel ist die Fläche unter dem Graphen im t-ω-Diagramm, ein Dreieck: Δφ = ½ · ${w0} · ${t} = ${phi} rad. Zahl der Umdrehungen: Δφ/(2π) = ${phi} / (2π) ≈ <b>${U(r)}</b>`,
    (a, t, w, R, r) => `ω = ω₀ + α · t = 0 + ${a} · ${t} = ${w} rad/s; v = ω · r = ${w} · ${R} = <b>${r} m/s</b>`,
    (rpm, w, t, r) => `ω = ${rpm} · 2π / 60 ${gl(w)} ${w} rad/s; α = Δω/Δt = ${w} / ${t} = <b>${r} rad/s²</b>`,
    (al, t, w, R, at, an, r) => `ω = α · t = ${al} · ${t} = ${w} rad/s. ${AT} = α · r = ${al} · ${R} = ${at} m/s²; ${AZ} = ω² · r = ${w}² · ${R} = ${an} m/s². a = √(${AT}² + ${AZ}²) = √(${at}² + ${an}²) = <b>${r} m/s²</b>`,
    (v, t, a, R, r) => `Beschleunigung des Autos: a = Δv/Δt = ${v} / ${t} = ${a} m/s². Die Räder rutschen nicht: a = α · r, also α = a/r = ${a} / ${R} = <b>${r} rad/s²</b>`],
  // ── Dynamik ──
  ne_q: [(m, F, a) => `${kiste(m, F, a)} Reibung gibt es nicht. Welche Beschleunigung erhält die Kiste (in m/s²)?`,
    (m, F, a) => `${kiste(m, F, a)} Wie groß ist die Normalkraft auf die Kiste (in N)? ${g98}`,
    (m, f1, f2) => `Auf einen ${m} kg schweren Körper wirken die Kräfte $\\vec F_1 = ${tex(vec(f1, 0))}$ N und $\\vec F_2 = ${tex(vec(0, f2))}$ N. Wie groß ist der Betrag seiner Beschleunigung (in m/s²)?`,
    (m, a) => `Ein ${m} kg schweres Bild hängt symmetrisch an zwei Seilen, die mit der Waagerechten jeweils einen Winkel von ${a}° bilden. Wie groß ist die Kraft in jedem Seil (in N)? ${g98}`,
    (m, a, sube) => `Eine ${m} kg schwere Person steht in einem Aufzug auf einer Waage. Der Aufzug fährt mit ${a} m/s² nach ${sube ? "oben" : "unten"} an. Welche Kraft zeigt die Waage an (in N)? ${g98}`,
    (m, a) => `Ein ${m} kg schwerer Klotz gleitet ohne Reibung eine um ${a}° geneigte schiefe Ebene hinab. Wie groß ist seine Beschleunigung (in m/s²)? ${g98}`,
    (P, a1, a2) => `Eine Lampe mit einer Gewichtskraft von ${P} N hängt an zwei Seilen. Seil 1 bildet mit der Decke einen Winkel von ${a1}°, Seil 2 einen Winkel von ${a2}°. Wie groß ist die Kraft in Seil 1 (in N)?`],
  ne_s: [(F, c, fx, m, r) => `x-Achse: ${sub("F", "x")} = F · cos α = ${F} · ${c} = ${fx} N. Aus Σ${sub("F", "x")} = m · a folgt a = ${fx} / ${m} = <b>${r} m/s²</b>`,
    (m, F, s, p, fy, r) => `Senkrecht gibt es keine Beschleunigung: ${FN} + F · sin α − m · g = 0, also ${FN} = m · g − F · sin α = ${m} · 9,8 − ${F} · ${s} = ${p} − ${fy} = <b>${r} N</b>`,
    (f1, f2, F, m, r) => `$\\vec F_\\text{res} = \\vec F_1 + \\vec F_2 = ${tex(vec(f1, f2))}$ N; ${sub("F", "res")} = √(${f1}² + ${f2}²) = ${F} N; a = ${sub("F", "res")}/m = ${F} / ${m} = <b>${r} m/s²</b>`,
    (m, s, r) => `Waagerecht heben sich die Komponenten ${FS} · cos α auf. Senkrecht gilt: 2 · ${FS} · sin α = m · g, also ${FS} = ${m} · 9,8 / (2 · ${s}) = <b>${r} N</b>`,
    (m, a, sube, r) => sube ? `Oben ist positiv; die Beschleunigung zeigt nach oben: ${FN} − m · g = m · a, also ${FN} = m · (g + a) = ${m} · (9,8 + ${a}) = <b>${r} N</b> (mehr als die Gewichtskraft).`
      : `Oben ist positiv; die Beschleunigung zeigt nach unten (−${a} m/s²): ${FN} − m · g = m · (−a), also ${FN} = m · (g − a) = ${m} · (9,8 − ${a}) = <b>${r} N</b> (weniger als die Gewichtskraft).`,
    (a, s, r) => `Achsen: parallel und senkrecht zur Ebene. Entlang der Ebene wirkt nur die Hangabtriebskraft: m · g · sin α = m · a, also a = g · sin α = 9,8 · sin ${a}° = 9,8 · ${s} = <b>${r} m/s²</b> (die Masse kürzt sich weg).`,
    (a1, a2, cc1, cc2, q, s1, s2, P, den, r) => { const F1 = sub("F", "S1"), F2 = sub("F", "S2");
      return `Die Seile hängen nicht symmetrisch: Wir brauchen beide Achsen. x-Achse: ${F1} · cos ${a1}° = ${F2} · cos ${a2}°, also ${F2} = (cos ${a1}° / cos ${a2}°) · ${F1} = (${cc1} / ${cc2}) · ${F1} = ${q} · ${F1}. y-Achse: ${F1} · sin ${a1}° + ${F2} · sin ${a2}° = ${P} N, also (${s1} + ${q} · ${s2}) · ${F1} ${gl(q, s1, s2)} ${P} N und ${F1} = ${P} / ${den} = <b>${r} N</b>`; }],
  ro_q: [(m, F, mu) => `Du ziehst eine ${m} kg schwere Kiste mit einer waagerechten Kraft von ${F} N über den Boden; ${MG} = ${mu}. Wie groß ist ihre Beschleunigung (in m/s²)? ${g98}`,
    (a, mu) => `Ein Klotz gleitet eine um ${a}° geneigte schiefe Ebene hinab; ${MG} = ${mu}. Wie groß ist seine Beschleunigung (in m/s²)? ${g98}`,
    (a) => `Ein Buch liegt auf einem Brett, das langsam geneigt wird. Bei ${a}° beginnt es zu gleiten. Wie groß ist die Haftreibungszahl ${MH}?`,
    (m1, m2, mu) => `Ein ${m1} kg schwerer Klotz liegt auf einem Tisch (${MG} = ${mu}). Ein Seil verbindet ihn über eine Rolle mit einem ${m2} kg schweren Klotz, der frei hängt und ihn über den Tisch zieht. Wie groß ist die Beschleunigung der beiden Klötze (in m/s²)? ${g98}`,
    (m, F, me, md) => `Du schiebst mit einer waagerechten Kraft von ${F} N gegen eine ruhende, ${m} kg schwere Kiste; ${MH} = ${me} und ${MG} = ${md}. Welche Beschleunigung erhält sie (in m/s²)? Schreib 0, wenn sie sich nicht bewegt. ${g98}`,
    (v0, a, mu) => `Ein Klotz wird mit ${v0} m/s eine um ${a}° geneigte schiefe Ebene hinaufgestoßen; ${MG} = ${mu}. Wie weit gleitet er, bis er zum Stillstand kommt (in m)? ${g98}`,
    (m1, a, mu, m2) => `Ein ${m1} kg schwerer Klotz liegt auf einer um ${a}° geneigten schiefen Ebene (${MG} = ${mu}). Ein Seil verbindet ihn über eine Rolle am oberen Ende der Ebene mit einem ${m2} kg schweren Klotz, der frei hängt und ihn die Ebene hinaufzieht. Wie groß ist die Beschleunigung der beiden Klötze (in m/s²)? ${g98}`,
    (m, a, me) => `Ein ${m} kg schwerer Klotz liegt in Ruhe auf einer um ${a}° geneigten schiefen Ebene; ${MH} = ${me}. Wie groß ist die Reibungskraft auf ihn (in N)? ${g98}`],
  ro_s: [(m, mu, N, fr, F, r) => `${FN} = m · g = ${m} · 9,8 = ${N} N; ${sub("F", "Gleit")} = ${MG} · ${FN} = ${mu} · ${N} = ${fr} N. a = (F − ${sub("F", "Gleit")})/m = (${F} − ${fr}) / ${m} = <b>${r} m/s²</b>`,
    (s, mu, c, r) => `Die Richtung die Ebene hinab ist positiv: m · g · sin α − ${MG} · m · g · cos α = m · a, also a = g · (sin α − ${MG} · cos α) = 9,8 · (${s} − ${mu} · ${c}) = <b>${r} m/s²</b>`,
    (a, r) => `Kurz vor dem Gleiten gilt m · g · sin α = ${MH} · m · g · cos α, also ${MH} = tan α = tan ${a}° ${gl(r)} <b>${r}</b>`,
    (m1, m2, mu, P2, fr, M, r) => `Die Bewegungsrichtung ist positiv. Hängender Klotz: ${m2} · 9,8 − ${FS} = ${m2} · a. Klotz auf dem Tisch: ${FS} − ${mu} · ${m1} · 9,8 = ${m1} · a. Addiert man beide Gleichungen, fällt ${FS} weg: ${P2} − ${fr} = ${M} · a, also a = <b>${r} m/s²</b>`,
    (m, N, me, Fe, F, moves, md, Fd, r) => `${FN} = m · g = ${m} · 9,8 = ${N} N. Maximale Haftreibungskraft: ${sub("F", "Haft,max")} = ${MH} · ${FN} = ${me} · ${N} = ${Fe} N. ` + (moves
      ? `${F} N &gt; ${Fe} N: Die Kiste bewegt sich, und nun wirkt die Gleitreibungskraft ${sub("F", "Gleit")} = ${MG} · ${FN} = ${md} · ${N} = ${Fd} N. a = (${F} − ${Fd}) / ${m} = <b>${r} m/s²</b>`
      : `${F} N &lt; ${Fe} N: Die Kiste bewegt sich nicht, also a = <b>0 m/s²</b>. Die Haftreibungskraft beträgt ${F} N, so viel wie gerade nötig, nicht ${Fe} N.`),
    (s, mu, c, ac, v0, r) => `Beim Hinaufgleiten zeigen die Hangabtriebskraft (m · g · sin α) und die Gleitreibungskraft (${MG} · m · g · cos α) beide die Ebene hinab. Die Richtung die Ebene hinauf ist positiv: a = −g · (sin α + ${MG} · cos α) = −9,8 · (${s} + ${mu} · ${c}) = −${ac} m/s². Im Stillstand ist v = 0: 0 − ${v0}² = 2 · a · Δx, also Δx = ${v0}² / (2 · ${ac}) = <b>${r} m</b>`,
    (m1, m2, a, mu, P2, Px, fr, M, net, r) => `Die Bewegungsrichtung ist positiv. Der hängende Klotz bewegt sich nach unten: ${m2} · 9,8 − ${FS} = ${m2} · a. Der andere gleitet die Ebene hinauf: ${FS} − ${m1} · 9,8 · sin ${a}° − ${mu} · ${m1} · 9,8 · cos ${a}° = ${m1} · a. Addiert man beide Gleichungen, fällt ${FS} weg: ${M} · a = ${P2} − ${Px} − ${fr} = ${net}, also a ${gl(Px, fr)} ${net} / ${M} = <b>${r} m/s²</b>`,
    (a, tg, me, m, s, r, max) => `tan ${a}° ${gl(tg)} ${tg} &lt; ${MH} = ${me}: Der Klotz gleitet nicht. Die Haftreibungskraft ist nur so groß wie gerade nötig, also so groß wie die Hangabtriebskraft: ${FR} = m · g · sin α = ${m} · 9,8 · ${s} = <b>${r} N</b> (und nicht ${sub("F", "Haft,max")} = ${MH} · m · g · cos α ${gl(max)} ${max} N).`],
  ci_q: [(mu, R) => `Mit welcher Geschwindigkeit kann ein Auto höchstens durch eine Kurve ohne Querneigung mit ${R} m Radius fahren, wenn ${MH} = ${mu} ist (in m/s)? ${g98}`,
    (R, a) => `Eine überhöhte Kurve hat ${R} m Radius und eine Querneigung von ${a}°. Bei welcher Geschwindigkeit braucht ein Auto darin keine Reibungskraft (in m/s)? ${g98}`,
    (R) => `Welche Geschwindigkeit muss ein Achterbahnwagen im höchsten Punkt eines Loopings mit ${R} m Radius mindestens haben (in m/s)? ${g98}`,
    (m, L, f) => `Ein ${m} kg schwerer Stein kreist an einer ${L} m langen Schnur in einer waagerechten Ebene, mit ${f === 1 ? "einer Umdrehung" : `${f} Umdrehungen`} pro Sekunde. Die Gewichtskraft vernachlässigen wir. Wie groß ist die Kraft in der Schnur (in N)?`,
    (m, R, v) => `Eine ${m} kg schwere Person fährt mit ${v} m/s durch den tiefsten Punkt eines Loopings mit ${R} m Radius. Wie groß ist die Kraft, die der Sitz auf sie ausübt (in N)? ${g98}`,
    (m, R, v) => `Ein ${m} kg schweres Auto fährt mit ${v} m/s über den höchsten Punkt einer Kuppe mit ${R} m Radius. Wie groß ist die Normalkraft der Straße auf das Auto (in N)? ${g98}`],
  ci_s: [(mu, R, r) => `Die Haftreibungskraft zur Seite ist die Zentripetalkraft: ${MH} · m · g = m · v²/r, also ${sub("v", "max")} = √(${MH} · g · r) = √(${mu} · 9,8 · ${R}) = <b>${r} m/s</b>`,
    (R, a, t, r) => `${FN} · cos θ = m · g und ${FN} · sin θ = m · v²/r. Teilt man die zweite Gleichung durch die erste, erhält man tan θ = v²/(g · r), also v = √(g · r · tan θ) = √(9,8 · ${R} · tan ${a}°) ${gl(t)} √(9,8 · ${R} · ${t}) = <b>${r} m/s</b>`,
    (R, r) => `Bei der kleinsten möglichen Geschwindigkeit ist die Normalkraft im höchsten Punkt null: m · g = m · v²/r, also ${sub("v", "min")} = √(g · r) = √(9,8 · ${R}) = <b>${r} m/s</b>`,
    (f, w, m, L, r) => `ω = 2π · f = 2π · ${f} ${gl(w)} ${w} rad/s. Die Kraft in der Schnur ist die Zentripetalkraft: ${FS} = m · ω² · r = ${m} · ${w}² · ${L} = <b>${r} N</b>`,
    (m, v, R, vr, r, k) => `Unten liegt der Mittelpunkt über der Person; oben ist positiv: ${FN} − m · g = m · v²/r, also ${FN} = m · (g + v²/r) = ${m} · (9,8 + ${v}² / ${R}) = ${m} · (9,8 + ${vr}) = <b>${r} N</b>, etwa das ${k}-Fache ihrer Gewichtskraft.`,
    (m, v, R, vr, r, vmax) => `Oben liegt der Mittelpunkt unter dem Auto; unten ist positiv: m · g − ${FN} = m · v²/r, also ${FN} = m · (g − v²/r) = ${m} · (9,8 − ${v}² / ${R}) = ${m} · (9,8 − ${vr}) = <b>${r} N</b>, weniger als die Gewichtskraft (ab √(g · r) ${gl(vmax)} ${vmax} m/s würde es abheben).`],
  ho2_q: [(L0, L, m) => `Eine Feder ist entspannt ${L0} cm lang. Hängt man ${m} g daran, ist sie ${L} cm lang. Wie groß ist ihre Federkonstante D (in N/m)? ${g98}`,
    (k, m, L0) => `Eine Feder mit D = ${k} N/m ist entspannt ${L0} cm lang. Wie lang ist sie, wenn man ${m} kg daran hängt (in cm)? ${g98}`,
    (a, b) => `Zwei Federn mit ${a} N/m und ${b} N/m werden hintereinander (in Reihe) gehängt. Wie groß ist die Gesamtfederkonstante (in N/m)?`,
    (a, b) => `Zwei Federn mit ${a} N/m und ${b} N/m werden nebeneinander (parallel) gehängt und gleich weit gedehnt. Wie groß ist die Gesamtfederkonstante (in N/m)?`,
    (m, k, a, sube) => `In einem Aufzug hängt ein ${m} kg schwerer Körper an einem Kraftmesser (einer Feder mit D = ${k} N/m). Der Aufzug fährt mit ${a} m/s² nach ${sube ? "oben" : "unten"} an. Um wie viel ist die Feder dabei gedehnt (in cm)? ${g98}`],
  ho2_s: [(L0, L, x, xm, m, F, r) => `Dehnung gegenüber der entspannten Feder: s = ${L} − ${L0} = ${x} cm = ${xm} m. Im Gleichgewicht gilt D · s = m · g = ${m} · 9,8 = ${F} N, also D = ${F} / ${xm} = <b>${r} N/m</b>`,
    (m, k, x, xc, L0, r) => `Im Gleichgewicht gilt D · s = m · g, also s = ${m} · 9,8 / ${k} = ${x} m = ${xc} cm. ℓ = ℓ₀ + s = ${L0} + ${xc} = <b>${r} cm</b>`,
    (a, b, r) => `Hintereinander: 1/${DG} = 1/D₁ + 1/D₂, also ${DG} = D₁ · D₂/(D₁ + D₂) = ${a} · ${b} / (${a} + ${b}) = <b>${r} N/m</b>`,
    (a, b, r) => `Nebeneinander: ${DG} = D₁ + D₂ = ${a} + ${b} = <b>${r} N/m</b>`,
    (m, a, sube, F, k, x, r) => `Oben ist positiv: D · s − m · g = m · ${sube ? a : `(−${a})`}, also D · s = m · (g ${sube ? "+" : "−"} a) = ${m} · (9,8 ${sube ? "+" : "−"} ${a}) = ${F} N. s = ${F} / ${k} = ${x} m = <b>${r} cm</b>`],
  // ── Impuls ──
  im_q: [(m, v, t) => `Ein ruhender, ${m} kg schwerer Ball wird geschlagen. Der Schlag dauert ${t} s, danach fliegt der Ball mit ${v} m/s weg. Wie groß ist die mittlere Kraft auf den Ball (in N)?`,
    (m, v1, v2) => `Ein ${m} kg schwerer Ball trifft mit ${v1} m/s senkrecht auf eine Wand und fliegt mit ${v2} m/s zurück. Wie groß ist der Betrag seiner Impulsänderung (in kg·m/s)?`,
    (F, t, m) => `Auf einen ruhenden, ${m} kg schweren Körper wirkt ${t} s lang eine Kraft von ${F} N. Wie schnell ist er danach (in m/s)?`,
    (m, v, t) => `Eine ${m} kg schwere mitfahrende Person bewegt sich mit ${v} m/s. Bei einem Unfall bremst der Airbag sie in ${t} s bis zum Stillstand ab. Wie groß ist die mittlere Kraft auf sie (in N)?`,
    (m, v1, v2, t) => `Ein ${m} kg schwerer Ball trifft mit ${v1} m/s senkrecht auf eine Wand und fliegt mit ${v2} m/s zurück; der Kontakt dauert ${t} s. Wie groß ist der Betrag der mittleren Kraft, die die Wand auf ihn ausübt (in N)?`],
  im_s: [(m, v, p, t, r) => `Δp = m · v − 0 = ${m} · ${v} = ${p} kg·m/s; $\\bar F$ = Δp/Δt = ${p} / ${t} = <b>${r} N</b>`,
    (m, v1, v2, r) => `Die Richtung zur Wand hin ist positiv: ${sub("v", "vor")} = +${v1} m/s und ${sub("v", "nach")} = −${v2} m/s. Δp = m · ${sub("v", "nach")} − m · ${sub("v", "vor")} = ${m} · (−${v2}) − ${m} · ${v1} = −${r} kg·m/s; der Betrag ist <b>${r} kg·m/s</b>`,
    (F, t, I, m, r) => `Kraftstoß: I = F · Δt = ${F} · ${t} = ${I} N·s = Δp. Der Körper war in Ruhe: v = Δp/m = ${I} / ${m} = <b>${r} m/s</b>`,
    (m, v, p, t, r) => `Die Geschwindigkeit sinkt von ${v} m/s auf 0: |Δp| = m · v = ${m} · ${v} = ${p} kg·m/s; $\\bar F$ = |Δp|/Δt = ${p} / ${t} = <b>${r} N</b>`,
    (m, v1, v2, dp, t, r) => `Die Richtung zur Wand hin ist positiv: ${sub("v", "vor")} = +${v1} m/s und ${sub("v", "nach")} = −${v2} m/s. Δp = ${m} · (−${v2}) − ${m} · ${v1} = −${dp} kg·m/s. $\\bar F$ = Δp/Δt = −${dp} / ${t}; der Betrag ist <b>${r} N</b>, und die Kraft zeigt von der Wand weg.`],
  cp_q: [(m1, m2, v1) => `Zwei Personen (${m1} kg und ${m2} kg) stehen auf Schlittschuhen still und stoßen sich voneinander ab. Die erste gleitet mit ${v1} m/s weg; ihre Richtung ist die positive. Welche Geschwindigkeit hat die zweite (in m/s, mit Vorzeichen)?`,
    (M, m, v) => `Eine ruhende, ${M} kg schwere Kanone feuert eine ${m} kg schwere Kugel mit ${v} m/s ab. Die Flugrichtung der Kugel ist die positive Richtung. Welche Geschwindigkeit hat die Kanone beim Rückstoß (in m/s, mit Vorzeichen)?`,
    (m1, v1, m2) => `Eine ${m1} kg schwere Person läuft mit ${v1} m/s und springt auf einen ruhenden, ${m2} kg schweren Wagen. Mit welcher Geschwindigkeit bewegen sich beide zusammen weiter (in m/s)?`,
    (m1, v1, m2) => `Ein ${m1} kg schwerer Waggon rollt mit ${v1} m/s auf einen stehenden, ${m2} kg schweren Waggon und koppelt an. Mit welcher Geschwindigkeit rollen beide zusammen weiter (in m/s)?`,
    (m1, v1, m2, v2) => `Ein ${m1} t schwerer Waggon rollt mit ${v1} m/s. Ein anderer mit ${m2} t kommt ihm mit ${v2} m/s entgegen, und beim Stoß koppeln beide aneinander. Die Richtung des ersten ist die positive. Welche Geschwindigkeit haben sie danach (in m/s, mit Vorzeichen)?`,
    (M, m1, v1, m2, v2, m3) => `Ein ruhender, ${M} kg schwerer Körper zerspringt in drei Bruchstücke. Eines mit ${m1} kg fliegt mit ${v1} m/s nach Osten, ein anderes mit ${m2} kg fliegt mit ${v2} m/s nach Norden. Wie schnell ist das dritte Bruchstück mit ${m3} kg (in m/s)?`],
  cp_s: [(m1, v1, m2, p, r) => `Vorher ist der Gesamtimpuls null. Nachher gilt: 0 = m₁ · u₁ + m₂ · u₂ = ${m1} · ${v1} + ${m2} · u₂, also u₂ = −${p} / ${m2} = <b>${r} m/s</b> (das Minuszeichen bedeutet: in die entgegengesetzte Richtung).`,
    (M, m, v, p, r) => `Vorher ist der Gesamtimpuls null. Nachher gilt: 0 = ${m} · ${v} + ${M} · ${sub("u", "Kanone")}, also ${sub("u", "Kanone")} = −${p} / ${M} = <b>${r} m/s</b> (sie bewegt sich rückwärts).`,
    (m1, v1, m2, p, M, r) => `Vorher: ${m1} · ${v1} = ${p} kg·m/s (der ruhende Wagen hat keinen Impuls). Nachher, gemeinsam: (${m1} + ${m2}) · u = ${p}, also u = ${p} / ${M} = <b>${r} m/s</b>`,
    (m1, v1, m2, p, M, r) => `Vorher: ${m1} · ${v1} = ${p} kg·m/s. Nachher, aneinandergekoppelt: (${m1} + ${m2}) · u = ${p}, also u = ${p} / ${M} = <b>${r} m/s</b>`,
    (m1, v1, m2, v2, p1, p2, p, M, r, pos) => `Der zweite Waggon rollt in die entgegengesetzte Richtung: −${v2} m/s. Vorher: ${m1} · ${v1} + ${m2} · (−${v2}) = ${p1} − ${p2} = ${p} t·m/s (die Tonnen kürzen sich am Ende weg). Nachher, aneinandergekoppelt: (${m1} + ${m2}) · u = ${p}, also u = ${p} / ${M} = <b>${r} m/s</b> (${pos ? "in die Richtung des ersten" : "das Minuszeichen bedeutet: in die Richtung des zweiten"}).`,
    (m1, v1, m2, v2, px, py, p3, m3, r) => { const x = sub("p", "3x"), y = sub("p", "3y");
      return `Vorher ist der Gesamtimpuls null. x-Achse (Osten): 0 = ${m1} · ${v1} + ${x}, also ${x} = −${px} kg·m/s. y-Achse (Norden): 0 = ${m2} · ${v2} + ${y}, also ${y} = −${py} kg·m/s. |p₃| = √(${px}² + ${py}²) = ${p3} kg·m/s; u₃ = |p₃|/m₃ = ${p3} / ${m3} = <b>${r} m/s</b>, in Richtung Südwesten.`; }],
  ch_q: [(m1, v1, m2) => `Ein ${m1} kg schweres Auto stößt mit ${v1} m/s auf ein stehendes, ${m2} kg schweres Auto, und beide bleiben aneinander hängen. Wie viel kinetische Energie geht dabei verloren (in J)?`,
    (m1, v1, m2) => `Eine ${m1} kg schwere Kugel stößt mit ${v1} m/s gerade und elastisch auf eine ruhende, ${m2} kg schwere Kugel. Wie schnell ist die zweite Kugel nach dem Stoß (in m/s)?`,
    (m, M, h) => `Eine ${m} g schwere Gewehrkugel bleibt in einem hängenden, ${M} kg schweren Klotz stecken (ballistisches Pendel). Der Klotz steigt dadurch um ${h} cm. Wie schnell war die Kugel (in m/s)? ${g98}`,
    (m1, v1, m2) => `Eine ${m1} kg schwere Kugel stößt mit ${v1} m/s gerade und elastisch auf eine ruhende, ${m2} kg schwere Kugel. Die ursprüngliche Richtung der ersten Kugel ist die positive. Welche Geschwindigkeit hat die erste Kugel nach dem Stoß (in m/s, mit Vorzeichen)?`,
    (m1, v1, m2, v2) => `Ein ${m1} kg schweres Auto fährt mit ${v1} m/s und stößt frontal mit einem ${m2} kg schweren Auto zusammen, das ihm mit ${v2} m/s entgegenkommt. Beide bleiben aneinander hängen. Die Richtung des ersten ist die positive. Welche Geschwindigkeit haben sie direkt nach dem Stoß (in m/s, mit Vorzeichen)?`,
    (h, h2) => `Ein Ball fällt aus ${h} m Höhe auf den Boden und springt wieder ${h2} m hoch. Wie groß ist die Stoßzahl e?`,
    (a, b, c, d) => `Zwei Kugeln bewegen sich aufeinander zu, die erste mit ${a} m/s und die zweite mit ${b} m/s. Nach dem Stoß bewegen sie sich voneinander weg: Die erste prallt mit ${c} m/s zurück, die zweite mit ${d} m/s. Wie groß ist die Stoßzahl e?`],
  ch_s: [(m1, v1, m2, v, e1, M, e2, r) => `Impulserhaltung: ${m1} · ${v1} = (${m1} + ${m2}) · u, also u ${gl(v)} ${v} m/s. ${sub("E", "kin,vor")} = ½ · ${m1} · ${v1}² = ${e1} J; ${sub("E", "kin,nach")} ${gl(v)} ½ · ${M} · ${v}² ${gl(v)} ${e2} J. Verloren gehen ${e1} − ${e2} = <b>${r} J</b>`,
    (m1, v1, m2, r) => `Elastischer Stoß auf eine ruhende Kugel: u₂ = 2 · m₁ · v₁/(m₁ + m₂) = 2 · ${m1} · ${v1} / (${m1} + ${m2}) = <b>${r} m/s</b>`,
    (h, V, m, M, r) => `Aufstieg (die mechanische Energie bleibt erhalten): u = √(2gh) = √(2 · 9,8 · ${h}) = ${V} m/s. Stoß (der Impuls bleibt erhalten): m · v = (m + M) · u, also v = (${m} + ${M}) · ${V} / ${m} = <b>${r} m/s</b>`,
    (m1, m2, v1, dm, M, r, neg, v2) => `u₁ = (m₁ − m₂)/(m₁ + m₂) · v₁ = (${m1} − ${m2}) / (${m1} + ${m2}) · ${v1} = ${sn(dm)} / ${M} · ${v1} = <b>${r} m/s</b> (${neg ? "negativ: Die erste Kugel ist leichter und prallt zurück" : "sie bewegt sich langsamer in dieselbe Richtung weiter"}). Die zweite Kugel erhält u₂ = 2 · m₁ · v₁/(m₁ + m₂) ${gl(v2)} ${v2} m/s.`,
    (m1, v1, m2, v2, p1, p2, p, M, r, pos) => `Das zweite Auto fährt in die entgegengesetzte Richtung: −${v2} m/s. Impulserhaltung: ${m1} · ${v1} + ${m2} · (−${v2}) = ${p1} − ${p2} = ${p} kg·m/s = (${m1} + ${m2}) · u, also u = ${p} / ${M} = <b>${r} m/s</b> (${pos ? "in die Richtung des ersten" : "das Minuszeichen bedeutet: in die Richtung des zweiten"}).`,
    (h, v, h2, v2, r) => `Der Ball kommt mit v = √(2gh) ${gl(v)} ${v} m/s an und verlässt den Boden mit u = √(2gh′) ${gl(v2)} ${v2} m/s. Der Boden bewegt sich nicht: e = u/v = √(h′/h) = √(${h2} / ${h}) = <b>${r}</b>`,
    (a, b, c, d, ab, cd, r) => `Beim Annähern: ${a} + ${b} = ${ab} m/s; beim Entfernen: ${c} + ${d} = ${cd} m/s. e = Tempo beim Entfernen / Tempo beim Annähern = ${cd} / ${ab} = <b>${r}</b>`],
  // ── Statik ──
  mo_q: [(F, d) => `Du drückst mit ${F} N senkrecht auf einen Hebel, ${d} m von der Drehachse entfernt. Wie groß ist das Drehmoment (in N·m)?`,
    (F, d, a) => `Du drückst mit ${F} N unter einem Winkel von ${a}° auf eine Stange, ${d} m von der Drehachse entfernt. Wie groß ist das Drehmoment (in N·m)?`,
    (M, d) => `Du willst ein Drehmoment von ${M} N·m erreichen und drückst senkrecht auf einen Hebel, ${d} m von der Drehachse entfernt. Welche Kraft ist nötig (in N)?`,
    (F, d) => `Du drehst ein Lenkrad mit ${d} m Durchmesser. Jede Hand übt ${F} N aus, in entgegengesetzte Richtungen. Welches Drehmoment erzeugst du (in N·m)?`],
  mo_s: [(F, d, r) => `Die Kraft wirkt senkrecht, also ist der Hebelarm der Abstand von der Drehachse: M = F · ℓ = ${F} · ${d} = <b>${r} N·m</b>`,
    (F, rr, a, s, br, r) => `M = F · r · sin θ = ${F} · ${rr} · sin ${a}° = ${F} · ${rr} · ${s} = <b>${r} N·m</b> (der Hebelarm ist ℓ = r · sin θ ${gl(br)} ${br} m).`,
    (M, d, r) => `M = F · ℓ, also F = M/ℓ = ${M} / ${d} = <b>${r} N</b>`,
    (F, d, r) => `Das ist ein Kräftepaar: M = F · ℓ, und ℓ ist der Abstand der beiden Wirkungslinien, hier der Durchmesser. M = ${F} · ${d} = <b>${r} N·m</b>`],
  pl_q: [(m1, d1, m2) => `Auf einer Wippe sitzt ein ${m1} kg schweres Kind ${d1} m von der Drehachse entfernt. Auf der anderen Seite setzt sich eine ${m2} kg schwere erwachsene Person hin. Wie weit von der Drehachse entfernt muss sie sitzen, damit die Wippe im Gleichgewicht ist (in m)?`,
    (R, dR, dF) => `Bei einer Schubkarre wirkt eine Last von ${R} N im Abstand von ${dR} m vom Rad; die Hände sind ${dF} m vom Rad entfernt. Welche Kraft muss man aufwenden (in N)?`,
    (L, P, W, d) => `Ein ${L} m langes Brett mit einer Gewichtskraft von ${P} N liegt an seinen Enden A und B auf zwei Stützen. Eine Person mit einer Gewichtskraft von ${W} N steht ${d} m von A entfernt. Wie groß ist die Auflagerkraft in B (in N)?`,
    (L, P, b, Pp, s) => `Eine ${L} m lange Leiter mit einer Gewichtskraft von ${P} N lehnt an einer glatten Wand und bildet mit dem Boden einen Winkel von ${b}°.${Pp ? ` Eine Person mit einer Gewichtskraft von ${Pp} N steht darauf, entlang der Leiter gemessen ${s} m vom Fußpunkt entfernt.` : ""} Wie groß ist die Normalkraft der Wand auf die Leiter (in N)?`,
    (L, Pb, a, Pc) => `Eine waagerechte, ${L} m lange Stange mit einer Gewichtskraft von ${Pb} N ist mit einem Scharnier an der Wand befestigt. Am anderen Ende wird sie von einem Seil gehalten, das mit der Stange einen Winkel von ${a}° bildet. An diesem Ende hängt auch ein Schild mit einer Gewichtskraft von ${Pc} N. Wie groß ist die Seilkraft (in N)?`],
  pl_s: [(m1, d1, m2, r) => `Drehmomente bezüglich der Drehachse: ${m1} · g · ${d1} = ${m2} · g · ℓ₂ (g kürzt sich weg), also ℓ₂ = ${m1} · ${d1} / ${m2} = <b>${r} m</b>`,
    (R, dR, dF, r) => `Drehmomente bezüglich des Rades: F₁ · ${dF} = ${R} · ${dR}, also F₁ = ${R} · ${dR} / ${dF} = <b>${r} N</b>`,
    (L, P, Pp, d, L2, sum, r) => `Drehmomente bezüglich A (so fällt F<sub>A</sub> weg): F<sub>B</sub> · ${L} = ${Pp} · ${d} + ${P} · ${L2} = ${sum}, also F<sub>B</sub> = ${sum} / ${L} = <b>${r} N</b>`,
    (L, P, b, Pp, s, si, c, h, Mw, r, mu) => { const W = sub("F", "N,W");
      return `Drehmomente bezüglich des Fußpunkts (so fallen ${sub("F", "N,B")} und ${FR} weg). Hebelarm von ${W} (Höhe des oberen Endes): ${L} · sin ${b}° ${gl(h)} ${h} m. ${Pp ? "Hebelarme der Gewichtskräfte (waagerechte Abstände)" : "Hebelarm der Gewichtskraft (waagerechter Abstand)"}: ${dec(L / 2)} · cos ${b}°${Pp ? ` und ${s} · cos ${b}°` : ""} mit cos ${b}° ${gl(c)} ${c}. ${W} · ${h} = ${P} · ${dec(L / 2)} · ${c}${Pp ? ` + ${Pp} · ${s} · ${c}` : ""} = ${Mw}, also ${W} = ${Mw} / ${h} = <b>${r} N</b> (damit die Leiter nicht wegrutscht, muss am Boden ${MH} ≥ ${mu} sein).`; },
    (L, Pb, a, Pc, L2, Mw, s, r) => `Drehmomente bezüglich des Scharniers (so fällt seine Kraft weg). Nur die senkrechte Komponente der Seilkraft, ${FS} · sin ${a}°, bewirkt eine Drehung, mit dem Hebelarm ${L} m: ${FS} · sin ${a}° · ${L} = ${Pb} · ${L2} + ${Pc} · ${L} = ${Mw}, also ${FS} = ${Mw} / (${s} · ${L}) = <b>${r} N</b>`],
  // ── Arbeit und Energie ──
  tr_q: [(F, dr) => `Die Kraft $\\vec F = ${tex(F)}$ N verschiebt einen Körper um $\\Delta\\vec r = ${tex(dr)}$ m. Welche Arbeit verrichtet sie (in J, mit Vorzeichen)?`,
    (k, x) => `Welche Arbeit muss man verrichten, um eine Feder mit D = ${k} N/m aus dem entspannten Zustand um ${x} m zu dehnen (in J)?`,
    (F, v) => `Ein Auto fährt mit konstant ${v} m/s und überwindet dabei einen Widerstand von ${F} N. Welche Leistung bringt der Motor auf (in W)?`,
    (F, d1, d2) => `Eine Kraft beträgt auf den ersten ${d1} m ${F} N und nimmt dann auf weiteren ${d2} m gleichmäßig bis auf 0 ab. Welche Arbeit verrichtet sie (in J)?`],
  tr_s: [(fx, fy, dx, dy, a, b, r) => `$W = \\vec F\\cdot\\Delta\\vec r$ = ${sub("F", "x")} · Δx + ${sub("F", "y")} · Δy = ${sn(fx)} · ${pn(dx)} + ${pn(fy)} · ${pn(dy)} = ${sn(a)} + ${pn(b)} = <b>${r} J</b>`,
    (k, x, r) => `W = ½ · D · s² = ½ · ${k} · ${x}² = <b>${r} J</b>`,
    (F, v, r) => `Bei konstanter Geschwindigkeit ist die Antriebskraft so groß wie der Widerstand: P = F · v = ${F} · ${v} = <b>${r} W</b>`,
    (F, d1, d2, a, b, r) => `Die Arbeit ist die Fläche unter der Linie im s-F-Diagramm. Rechteck: ${F} · ${d1} = ${a} J; Dreieck: ½ · ${d2} · ${F} = ${b} J. Insgesamt: ${a} + ${b} = <b>${r} J</b>`],
  co_q: [(h1, h2) => `Ein Achterbahnwagen startet in ${h1} m Höhe aus der Ruhe und fährt ohne Reibung. Wie schnell ist er ${h2 ? `in ${h2} m Höhe` : "am Boden"} (in m/s)? ${g98}`,
    (L) => `Ein ${L} m langes Pendel wird aus der Waagerechten losgelassen. Wie schnell ist es im tiefsten Punkt (in m/s)? ${g98}`,
    (k, x, m) => `Ein ${m} kg schwerer Klotz drückt eine Feder mit ${k} N/m um ${x} m zusammen. Dann lässt man ihn los; Reibung gibt es nicht. Mit welcher Geschwindigkeit verlässt er die Feder (in m/s)?`,
    (R) => `Ein Achterbahnwagen fährt ohne Reibung. Aus welcher Höhe muss man ihn mindestens loslassen, damit er durch den höchsten Punkt eines Loopings mit ${R} m Radius kommt (in m)?`,
    (L, a) => `Ein ${L} m langes Pendel wird um ${a}° aus der Senkrechten ausgelenkt und losgelassen. Wie schnell ist es im tiefsten Punkt (in m/s)? ${g98}`,
    (m, h, k) => `Eine ${m} kg schwere Kugel fällt aus ${h} m Höhe auf eine senkrecht stehende Feder mit ${k} N/m. Vernachlässige die Höhe, die sie während des Zusammendrückens verliert. Um wie viel drückt sie die Feder höchstens zusammen (in cm)? ${g98}`],
  co_s: [(h1, h2, dh, r) => `Ohne Reibung bleibt die mechanische Energie erhalten: m · g · ${h1} = m · g · ${h2} + ½ · m · v² (m kürzt sich weg), also v = √(2g · (h₁ − h₂)) = √(2 · 9,8 · ${dh}) = <b>${r} m/s</b>`,
    (L, r) => `Aus der Waagerechten verliert das Pendel die Höhe h = ℓ = ${L} m: m · g · ℓ = ½ · m · v², also v = √(2gℓ) = √(2 · 9,8 · ${L}) = <b>${r} m/s</b>`,
    (k, x, e, m, r) => `Die Spannenergie ½ · D · s² = ½ · ${k} · ${x}² = ${e} J wird in kinetische Energie umgewandelt: ½ · m · v² = ${e} J, also v = √(2 · ${e} / ${m}) = <b>${r} m/s</b>`,
    (R, R2, R5, r) => `Im höchsten Punkt des Loopings (Höhe 2r = ${R2} m) gilt für die kleinste Geschwindigkeit v² = g · r. Energie am Start = Energie im höchsten Punkt: m · g · h = m · g · ${R2} + ½ · m · g · ${R}, also h = ${R2} + ${R5} = <b>${r} m</b> (das ist 2,5 · r).`,
    (L, a, c, h, r) => `Das Pendel verliert die Höhe h = ℓ − ℓ · cos θ = ${L} · (1 − cos ${a}°) ${gl(c)} ${L} · (1 − ${c}) = ${h} m. Aus m · g · h = ½ · m · v² folgt v = √(2gh) = √(2 · 9,8 · ${h}) = <b>${r} m/s</b>`,
    (m, h, e, k, x, r) => `Die potenzielle Energie m · g · h = ${m} · 9,8 · ${h} = ${e} J wird in Spannenergie umgewandelt: ½ · D · s² = ${e} J, also s = √(2 · ${e} / ${k}) = ${x} m = <b>${r} cm</b>`],
  ba_q: [(m, h, v) => `Eine ${m} kg schwere Person startet auf Skiern aus der Ruhe, fährt ${h} Höhenmeter hinunter und kommt unten mit ${v} m/s an. Wie viel mechanische Energie geht durch Reibung verloren (in J)? ${g98}`,
    (m, v, F) => `Ein ${m} kg schweres Auto fährt mit ${v} m/s und bremst mit einer Kraft von ${F} N. Wie lang ist der Bremsweg (in m)?`,
    (m, L, a, mu) => `Ein ${m} kg schwerer Klotz gleitet aus der Ruhe eine ${L} m lange, um ${a}° geneigte schiefe Ebene hinab; ${MG} = ${mu}. Wie schnell ist er unten (in m/s)? ${g98}`,
    (m, h, t, P) => `Ein Kran hebt ${m} kg in ${t} s um ${h} m und nimmt dabei ${P} W auf. Wie groß ist sein Wirkungsgrad (in %)? ${g98}`],
  ba_s: [(m, h, v, ep, ec, r) => `Oben: ${EPOT} = m · g · h = ${m} · 9,8 · ${h} = ${ep} J. Unten: ${EKIN} = ½ · m · v² = ½ · ${m} · ${v}² = ${ec} J. Verloren gehen ${ep} − ${ec} = <b>${r} J</b>`,
    (m, v, F, ec, r) => `Arbeit-Energie-Satz: −F · s = 0 − ½ · m · v², also s = ½ · ${m} · ${v}² / ${F} = ${ec} / ${F} = <b>${r} m</b>`,
    (L, s, h, m, ep, mu, c, wr, ec, r) => `h = s · sin α = ${L} · ${s} = ${h} m; ${EPOT} = m · g · h = ${m} · 9,8 · ${h} = ${ep} J. Reibungsarbeit: ${sub("W", "R")} = −${MG} · m · g · cos α · s = −${mu} · ${m} · 9,8 · ${c} · ${L} = −${wr} J. ${EKIN} = ${ep} − ${wr} = ${ec} J, also v = √(2 · ${EKIN}/m) = √(2 · ${ec} / ${m}) = <b>${r} m/s</b>`,
    (m, h, u, P, t, c, r) => `Nutzbar: m · g · h = ${m} · 9,8 · ${h} = ${u} J. Zugeführt: P · t = ${P} · ${t} = ${c} J. η = ${u} / ${c} · 100 % = <b>${r} %</b>`],
  // ── Thermodynamik ──
  ca_q: [(m1, t1, m2, t2) => `Wir mischen ${m1} g Wasser von ${t1} °C mit ${m2} g Wasser von ${t2} °C. Welche Mischungstemperatur stellt sich ein (in °C)?`,
    (m, t1, mw, t2, te) => `Ein ${m} g schweres Metallstück von ${t1} °C kommt in ${mw} g Wasser von ${t2} °C, und es stellt sich eine Temperatur von ${te} °C ein. Wie groß ist die spezifische Wärmekapazität des Metalls (in J/(kg·K))? (${CW} = 4180 J/(kg·K))`,
    (L0, dT) => `Eine ${L0} m lange Stahlschiene erwärmt sich um ${dT} °C. Um wie viel wird sie länger (in mm)? (α = 1,2 · 10⁻⁵ K⁻¹)`,
    (m, t) => `Wie viel Eis von 0 °C braucht man, um ${m} kg Wasser von ${t} °C auf 0 °C abzukühlen (in kg)? (${CW} = 4180 J/(kg·K); ${QS} = 334000 J/kg)`,
    (m, t1, t2) => `Wie viel Wärme braucht man, um aus ${m} kg Eis von −${t1} °C Wasser von ${t2} °C zu machen (in kJ)? (${sub("c", "Eis")} = 2100 J/(kg·K); ${CW} = 4180 J/(kg·K); ${QS} = 334000 J/kg)`,
    (mh, mw, tw) => `Wir geben einen ${mh} g schweren Eiswürfel von 0 °C in ${mw} g Wasser von ${tw} °C. Welche Mischungstemperatur stellt sich ein (in °C)? (${CW} = 4180 J/(kg·K); ${QS} = 334000 J/kg)`],
  ca_s: [(m1, t1, m2, t2, s, M, r) => `ΣQ = 0: ${m1} · (${TM} − ${t1}) + ${m2} · (${TM} − ${t2}) = 0 (c ist in beiden Summanden gleich und fällt weg). Wir lösen die Klammern auf: ${M} · ${TM} = ${m1} · ${t1} + ${m2} · ${t2} = ${s}, also ${TM} = ${s} / ${M} = <b>${r} °C</b>`,
    // Q genau (3344 J, nicht 3340 J): sonst stünde nach dem gerundeten Q das genaue Ergebnis 440
    (mw, te, q0, m, dt, r) => { const q = dec(+(num(mw) * 4180 * (num(te) - 20)).toPrecision(12));
      return `Das Wasser nimmt Q = m · c · ΔT = ${mw} · 4180 · (${te} − 20) = ${q} J auf. Das Metall gibt genauso viel ab: ${m} · c · (100 − ${te}) = ${q}, also c = ${q} / (${m} · ${dt}) = <b>${r} J/(kg·K)</b>`; },
    (L0, dT, m, r) => `Δℓ = α · ℓ₀ · ΔT = 1,2 · 10⁻⁵ · ${L0} · ${dT} = ${m} m = <b>${r} mm</b>`,
    (m, t, q, r) => `Das Wasser gibt den Betrag Q = m · c · ΔT = ${m} · 4180 · ${t} = ${q} J ab. Diese Wärme schmilzt das Eis: Q = ${sub("m", "Eis")} · ${QS}, also ${sub("m", "Eis")} = ${q} / 334000 = <b>${r} kg</b>`,
    (m, t1, t2, q1, q2, q3, q, r) => `Drei Etappen. Eis von −${t1} °C auf 0 °C: Q₁ = ${m} · 2100 · ${t1} = ${q1} J. Schmelzen bei 0 °C: Q₂ = ${m} · 334000 = ${q2} J. Wasser von 0 °C auf ${t2} °C: Q₃ = ${m} · 4180 · ${t2} = ${q3} J. Insgesamt: Q = Q₁ + Q₂ + Q₃ = ${q} J ${gl(r)} <b>${r} kJ</b>`,
    (mh, mw, tw, Lq, A, B, Btw, AB, n, r) => `ΣQ = 0. Das Eis schmilzt: Q₁ = ${dec(mh / 1000)} · 334000 = ${Lq} J. Das Schmelzwasser erwärmt sich von 0 °C auf ${TM}: Q₂ = ${dec(mh / 1000)} · 4180 · ${TM} = ${A} · ${TM}. Das Wasser im Glas kühlt ab: Q₃ = ${dec(mw / 1000)} · 4180 · (${TM} − ${tw}) = ${B} · ${TM} − ${Btw}. Die Summe: ${Lq} + ${AB} · ${TM} − ${Btw} = 0, also ${TM} = ${n} / ${AB} = <b>${r} °C</b> (zwischen 0 und ${tw} °C).`],
  pp_q: [(Q, P, v1, v2) => `Einem Gas werden ${Q} J Wärme zugeführt, und es dehnt sich bei konstant ${P} Pa von ${v1} L auf ${v2} L aus. Wie groß ist ΔU (in J, mit Vorzeichen)?`,
    (Q) => `Einem Gas in einem starren Behälter werden ${Q} J Wärme zugeführt. Wie groß ist ΔU (in J, mit Vorzeichen)?`,
    (P, v1, v2, Q) => `Ein Gas wird bei konstant ${P} Pa von ${v1} L auf ${v2} L zusammengedrückt und gibt ${Q} J Wärme ab. Wie groß ist ΔU (in J, mit Vorzeichen)?`,
    (W) => `Bei einer adiabatischen Kompression werden an einem Gas ${W} J Arbeit verrichtet. Wie groß ist ΔU (in J, mit Vorzeichen)?`,
    (W, exp) => exp ? `Ein ideales Gas dehnt sich bei konstanter Temperatur aus und verrichtet dabei ${W} J Arbeit an der Umgebung. Wie groß ist die ausgetauschte Wärme Q (in J, mit Vorzeichen)?`
      : `Ein ideales Gas wird bei konstanter Temperatur zusammengedrückt; dabei werden an ihm ${W} J Arbeit verrichtet. Wie groß ist die ausgetauschte Wärme Q (in J, mit Vorzeichen)?`,
    (p1, p2, v1, v2) => `Ein Gas durchläuft den Kreisprozess A (${v1} L; ${p1} · 10⁵ Pa) → B (${v2} L; ${p1} · 10⁵ Pa) → C (${v2} L; ${p2} · 10⁵ Pa) → D (${v1} L; ${p2} · 10⁵ Pa) → A. Wie viel Arbeit gibt es pro Umlauf insgesamt ab (in J)?`],
  pp_s: [(Q, P, v1, v2, dv, W, r) => `Dem Gas wird Wärme zugeführt: Q = +${Q} J. Es dehnt sich aus: ΔV = ${v2} − ${v1} = ${dv} L = ${dv} · 10⁻³ m³; W = −p · ΔV = −${P} · ${dv} · 10⁻³ = ${W} J. ΔU = Q + W = ${Q} + (${W}) = <b>${r} J</b>`,
    (r) => `Der Behälter ist starr (isochor): ΔV = 0, also W = 0 und ΔU = Q = <b>${r} J</b>`,
    (P, v1, v2, dv, W, Q, r) => `Das Gas wird zusammengedrückt: ΔV = ${v2} − ${v1} = −${dv} L = −${dv} · 10⁻³ m³; W = −p · ΔV = −${P} · (−${dv} · 10⁻³) = +${W} J. Es gibt Wärme ab: Q = −${Q} J. ΔU = Q + W = −${Q} + ${W} = <b>${r} J</b>`,
    (r) => `Adiabatisch: Q = 0. Die Arbeit wird am Gas verrichtet: W = +${r} J. ΔU = Q + W = 0 + ${r} = <b>${r} J</b>`,
    (W, exp) => exp ? `Isotherm (ideales Gas): ΔU = 0. Das Gas verrichtet Arbeit: W = −${W} J. Aus ΔU = Q + W = 0 folgt Q = −W = <b>+${W} J</b> (es nimmt diese Wärme auf und gibt sie vollständig als Arbeit ab).`
      : `Isotherm (ideales Gas): ΔU = 0. Am Gas wird Arbeit verrichtet: W = +${W} J. Aus ΔU = Q + W = 0 folgt Q = −W = <b>−${W} J</b> (es gibt diese Wärme ab).`,
    (p1, p2, v1, v2, dv, wab, wcd, w, r) => `AB, Expansion: W = −${p1} · 10⁵ · ${dv} · 10⁻³ = ${sn(wab)} J. BC und DA, konstantes Volumen: W = 0. CD, Kompression: W = −${p2} · 10⁵ · (−${dv} · 10⁻³) = +${dec(wcd)} J. Gesamte Arbeit am Gas: ${sn(wab)} + ${dec(wcd)} = ${sn(w)} J. Das Gas gibt also pro Umlauf <b>${dec(r)} J</b> ab. Das ist die Fläche des Rechtecks im p-V-Diagramm: (${p1} − ${p2}) · 10⁵ · ${dv} · 10⁻³.`],
  mq_q: [(tc, tf) => `Eine Wärmekraftmaschine arbeitet zwischen ${tc} °C und ${tf} °C. Wie groß ist ihr maximaler Wirkungsgrad (in %)?`,
    (qc, qf) => `Ein Motor nimmt pro Zyklus ${qc} J Wärme auf und gibt ${qf} J Wärme ab. Wie groß ist sein Wirkungsgrad (in %)?`,
    (qf, w) => `Ein Kühlschrank braucht ${w} J elektrische Energie, um seinem Innenraum ${qf} J Wärme zu entziehen. Wie groß ist seine Leistungszahl ε?`,
    (cop, w) => `Eine Wärmepumpe mit der Leistungszahl ε = ${cop} braucht ${w} J elektrische Energie. Wie viel Wärme gibt sie an das Haus ab (in J)?`,
    (eta, w) => `Ein Motor mit einem Wirkungsgrad von ${eta} % verrichtet pro Zyklus ${w} J Arbeit. Wie viel Wärme gibt er pro Zyklus an das kalte Reservoir ab (in J)?`],
  mq_s: [(tc, tf, Tc, Tf, r) => `In Kelvin: ${TH} ≈ ${tc} + 273 = ${Tc} K; ${TK} ≈ ${tf} + 273 = ${Tf} K. ${sub("η", "max")} = 1 − ${TK}/${TH} = 1 − ${Tf} / ${Tc} = <b>${r} %</b>`,
    (qc, qf, w, r) => `|W| = |${QH}| − |${QK}| = ${qc} − ${qf} = ${w} J; η = |W|/|${QH}| = ${w} / ${qc} · 100 % = <b>${r} %</b>`,
    (qf, w, r) => `${sub("ε", "Kühlschrank")} = |${QK}|/|W| = ${qf} / ${w} = <b>${r}</b>`,
    (cop, w, r) => `|${QH}| = ${sub("ε", "Wärmepumpe")} · |W| = ${cop} · ${w} = <b>${r} J</b>`,
    (eta, w, qc, qf) => `η = |W|/|${QH}|, also |${QH}| = ${w} / ${dec(eta / 100)} = ${qc} J aufgenommene Wärme. Was hineingeht, geht auch wieder hinaus: |${QK}| = |${QH}| − |W| = ${qc} − ${w} = <b>${qf} J</b>`],
});
// Lösungen: Steht links von «=» (seit dem letzten Satzzeichen, «und» oder Gleichheitszeichen) ein gerundeter Wert, dann «≈»: 3 · 33,3 ≈ 100
const rund = f => (...a) => { let s = f(...a), t; const re = new RegExp(`(${MK}(?:(?![.;:,] | und | \\((?:der|die|das) )[^=≈${UG}])*)=`, "g"); while ((t = s.replace(re, `$1${UG}`)) !== s) s = t; return s; };
for (const k of Object.keys(S)) if (/_s\d?$/.test(k)) S[k] = Array.isArray(S[k]) ? S[k].map(rund) : rund(S[k]);
// ── Letzter Schliff der ganzen Aufgabe (gen/fis11.js ruft S.fis11.post nach dem Runden auf) ──
// Kein DE.wrap(S): fin sucht die Zahlen in der Lösung, und dort dürfen vorher weder U+00A0 noch Ziffernlücken stehen.
// DE.tidy: 12 500 und U+00A0 vor m, s, N, J, °C, %…; UNIT: was dort fehlt; HOCH: Einheiten nach Hochzahlen (10⁵ Pa); SPALTE: nach $…$.
const UNIT = /(\d(?:<\/b>)?) (?=(?:rad|U\/min|Umdrehung(?:en)?|Zähne|t·m)(?![\p{L}\d]))/gu;
const PI = /(π(?:\/\d)?) (?=rad(?![\p{L}\d]))/gu;
const HOCH = /([⁰¹²³⁴⁵⁶⁷⁸⁹]) (?=(?:m[²³]?|Pa|K)(?![\p{L}\d²³]))/gu;
const SPALTE = /(pmatrix\}\$) (?=(?:m|N)(?![\p{L}\d]))/gu;
const tidy = s => DE.tidy(s.split(UG).join("≈")).replace(UNIT, "$1\u00a0").replace(PI, "$1\u00a0").replace(HOCH, "$1\u00a0").replace(SPALTE, "$1\u00a0");
// gleichwertige Schreibweisen der Einheit, die in der Lösung steht
const SAME = { "rad/s": ["s⁻¹"], "rad/s²": ["s⁻²"], "kg·m/s": ["N·s", "Ns", "Newtonsekunden"], Umdrehungen: ["U"], "N·m": ["Nm"], J: ["Nm", "N·m"], W: ["J/s"], "J/(kg·K)": ["J/(kg·°C)", "J/kg/K", "J/kg·K"] };
S.post = it => {
  if (!it.opts && !it.fields) {
    const u = SAME[(/<b>[^<]*?\d ?([^<\d]*)<\/b>/.exec(it.sol) || [])[1]] || [];
    if (u.length) it.unit = [].concat(it.unit || [], u);
  }
  for (const k of ["q", "sol", "hint", "ansHtml"]) if (typeof it[k] === "string") it[k] = tidy(it[k]);
  if (Array.isArray(it.opts)) it.opts = it.opts.map(tidy);
  (it.fields || []).forEach(f => { for (const k of ["label", "ansHtml"]) if (typeof f[k] === "string") f[k] = tidy(f[k]); });
  return it;
};
})();
