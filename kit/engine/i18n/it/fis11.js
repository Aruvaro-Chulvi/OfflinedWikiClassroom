/* WikiAula — testi di gen/fis11.js (Fisica, 3ª superiore), in italiano.
   Simboli come nelle lezioni: vettori con i versori i e j ($…$, KaTeX); a_t, a_c; v_b, v_c (corrente), v′; t_v, x_max, h_max; ω, φ, α;
   F_p, F_N, F_a (F_a,s,max; F_a,d), μ_s, μ_d, T; k, x; p (quantità di moto), I, F_m, e; M = F·d; R_A, R_B, F_N,p (parete), F_N,s (suolo);
   L (lavoro), L_attrito, P, η; E_c, E_p, E_p,e; ℓ (pendolo); t_e (°C), c, λ_f; ΔU = Q − L con L = p·ΔV compiuto DAL gas; Q_c, Q_f, T_c, T_f, COP.
   Niente IT.wrap(S): fin (gen/fis11.js) cerca i numeri nella soluzione prima di arrotondare; spazi unificatori,
   punto delle migliaia e unità equivalenti li mette S.post, in fondo al file. */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const { il } = IT;
const S = G.fis11 = G.fis11 || {};
const dec = x => window.WA.H.dec(x);
const MK = "\u2063";                                             // segno di gen/fis11.js per i valori arrotondati
const UG = "\u2061";                                             // «≈» che fin non cambia più in «=»; lo scrive S.post
const gl = (...a) => a.some(s => String(s).includes(MK)) ? UG : "=";    // il conto prosegue con un valore arrotondato
const nudo = s => String(s).split(MK).join("");
const num = s => +nudo(s).replace(/\./g, "").replace("−", "-").replace(",", ".");
const senzaMeno = s => String(s).replace(/^−/, "");
const k1 = n => (n === 1 ? "" : n);                              // 1t → t
const nf = n => dec(Math.abs(n));
const sn = n => (n < 0 ? "−" : "") + nf(n);
const pn = n => (n < 0 ? `(−${nf(n)})` : nf(n));                 // (−3)² e non −3²
const sub = (a, b) => `${a}<sub>${b}</sub>`;
const [FP, FN, FA, FC, FM] = ["p", "N", "a", "c", "m"].map(x => sub("F", x));
const [FASM, FAD, FNP, FNS] = ["a,s,max", "a,d", "N,p", "N,s"].map(x => sub("F", x));
const AT = sub("a", "t"), AC = sub("a", "c"), TV = sub("t", "v"), V0X = sub("v", "0x"), V0Y = sub("v", "0y"), VX = sub("v", "x"), VY = sub("v", "y");
const VB = sub("v", "b"), VC = sub("v", "c"), MS = sub("μ", "s"), MD = sub("μ", "d"), KEQ = sub("k", "eq");
const EC = sub("E", "c"), EP = sub("E", "p"), LA = sub("L", "attrito");
const TE = sub("t", "e"), LF = sub("λ", "f"), CA = sub("c", "acqua"), CG = sub("c", "ghiaccio");
const TC = sub("T", "c"), TF = sub("T", "f"), QC = sub("Q", "c"), QF = sub("Q", "f"), CJ = "J/(kg·K)";
const g98 = "(g = 9,8 m/s²)";
const giri = n => `${n} ${nudo(n) === "1" ? "giro" : "giri"}`;   // 1 giro, 3 giri, 2,25 giri
const del = n => il(`${n}%`, { g: "m", p: "di" });               // del 25%, dell’80%
// Vettori: x i + y j, senza componenti nulle; tex: senza $, per inserirlo in una formula
const tex = s => String(s).replace(/^\$|\$$/g, "").replace(/−/g, "-");
const vtex = (x, y) => {
  if (!x && !y) return "0";
  const j = n => `${k1(Math.abs(n))}\\,\\vec j`.replace(/^\\,/, "");
  if (!x) return (y < 0 ? "-" : "") + j(y);
  const i = `${x < 0 ? "-" : ""}${k1(Math.abs(x))}\\,\\vec i`.replace(/^(-?)\\,/, "$1");
  return y ? `${i} ${y < 0 ? "-" : "+"} ${j(y)}` : i;
};
const vec = (x, y) => `$${vtex(x, y)}$`;
const comp = (n, u) => n === "0" ? "" : `${/ /.test(n) ? `(${n})` : n}\\,\\vec ${u}`;
const c0 = ds => (ds === "+ 0" ? "" : ` ${ds}`);
const legge = (x, y) => `$\\vec r(t) = ${tex(comp(x, "i"))} + ${tex(comp(y, "j"))}$ (SI)`;
const rt = (a, b, ds) => legge(`${k1(a)}t`, `${k1(b)}t^2${c0(ds)}`);
const corpo = l => `Un corpo si muove secondo la legge ${l}.`;
const rAt = (t, r) => `$\\vec r(${t}) = ${tex(r)}$ m`;
// y(t) = d0 + ½·a·t²
const mrua = (d0, a2) => (d0 ? `${sn(d0)} + ½ · ${a2} · t²` : `½ · ${a2} · t²`);
// Multipli di π: 0,5 → «π/2», 1,5 → «3π/2», 0,75 → «3π/4»
const pi = x => { for (const d of [1, 2, 4]) { const n = Math.round(x * d); if (Math.abs(x * d - n) < 1e-9) { if (!n) return "0"; const t = (n < 0 ? "−" : "") + k1(Math.abs(n)) + "π"; return d === 1 ? t : `${t}/${d}`; } } return nf(x) + "π"; };
const tx = a => (a === 1 ? "x" : `x/${a}`);
const gcd = (x, y) => (y ? gcd(y, x % y) : x);
const fr2 = (n, d) => { const m = gcd(n, d), p = n / m, q = d / m; return q === 1 ? k1(p) : `(${p}/${q})`; };   // 2/4 → «(1/2)», 4/4 → «»
const barca = (vb, vr) => `Una barca va a ${vb} m/s rispetto all’acqua e la corrente del fiume va a ${vr} m/s.`;
const tiro = (v, a) => `Un proiettile parte a ${v} m/s con un angolo di ${a}° con il suolo.`;
const scatola = (m, F, a) => `Tiri una scatola di ${m} kg con una forza di ${F} N che forma un angolo di ${a}° con l’orizzontale`;
const verso = pos => pos ? "proseguono nel verso del primo" : "il segno meno: proseguono nel verso del secondo";
Object.assign(S, {
  vec, pi,
  // ── Cinematica vettoriale ──
  ve_q: [(a, b, c, d, t1, t2) => `${corpo(rt(a, b, d))} Quanto vale il modulo del suo spostamento (m) tra t = ${t1} s e t = ${t2} s?`,
    (a, b, d, t) => `${corpo(rt(a, b, d))} Quanto vale il modulo della sua velocità (m/s) per t = ${t} s?`,
    (a, b, d, t1, t2) => `${corpo(rt(a, b, d))} Quanto vale il modulo della sua velocità media (m/s) tra t = ${t1} s e t = ${t2} s?`,
    (a, c, b, d) => `${corpo(legge(c ? `${k1(a)}t + ${k1(c)}t^2` : `${k1(a)}t`, `${k1(b)}t^2${c0(d)}`))} Quanto vale il modulo della sua accelerazione (m/s²)?`,
    (a, b, d, t) => `${corpo(rt(a, b, d))} Quale angolo (°) forma la sua velocità con l’asse x per t = ${t} s?`,
    (kind, a, b, d, R) => `${corpo(kind === 2 ? `$\\vec r(t) = ${R}\\cos t\\,\\vec i + ${R}\\sin t\\,\\vec j$ (SI)` : legge(`${k1(a)}t`, `${k1(b)}t${kind === 0 ? "" : "^2"}${c0(d)}`))} Che forma ha la sua traiettoria?`],
  ve_s: [(t1, r1, t2, r2, dr, dx, dy, r) => `Sostituiamo il tempo: ${rAt(t1, r1)}; ${rAt(t2, r2)}. $\\Delta\\vec r = \\vec r(${t2}) - \\vec r(${t1}) = ${tex(dr)}$ m; $|\\Delta\\vec r|$ = √(${pn(dx)}² + ${pn(dy)}²) = <b>${r} m</b>`,
    (a, a2, d0, t, vx, vy, r) => `x = ${k1(a)}t è un MRU: ${VX} = ${a} m/s. y = ${mrua(d0, a2)} è un MRUA con ${V0Y} = 0 e ${sub("a", "y")} = ${a2} m/s², quindi ${VY} = ${a2}t = ${a2} · ${t} = ${vy} m/s. $|\\vec v|$ = √(${vx}² + ${vy}²) = <b>${r} m/s</b>`,
    (t1, r1, t2, r2, dr, dt, vm, vx, vy, r) => `${rAt(t1, r1)}; ${rAt(t2, r2)}; $\\Delta\\vec r = ${tex(dr)}$ m. $\\vec v_m = \\dfrac{\\Delta\\vec r}{\\Delta t} = \\dfrac{${tex(dr)}}{${dt}} = ${tex(vm)}$ m/s; $|\\vec v_m|$ = √(${vx}² + ${vy}²) = <b>${r} m/s</b>`,
    (a, c, b, d0, ax, ay, va, r) => `${c ? `x = ${k1(a)}t + ½ · ${ax} · t² è un MRUA: ${sub("a", "x")} = ${ax} m/s²` : `x = ${k1(a)}t è un MRU: ${sub("a", "x")} = 0`}. ${c ? "Anche " : ""}y = ${mrua(d0, ay)} è un MRUA: ${sub("a", "y")} = ${ay} m/s². $\\vec a = ${tex(va)}$ m/s² (costante); $|\\vec a|$ = √(${ax}² + ${ay}²) = <b>${r} m/s²</b>`,
    (a, a2, d0, t, vy, tg, r) => `x = ${k1(a)}t è un MRU: ${VX} = ${a} m/s. y = ${mrua(d0, a2)} è un MRUA: ${VY} = ${a2}t = ${a2} · ${t} = ${vy} m/s. tan α = ${VY}/${VX} = ${vy} / ${a} = ${tg}, quindi α ${gl(tg)} arctan ${tg} ${gl(tg, r)} <b>${r}°</b>`,
    (kind, a, b, ds, R) => { if (kind === 2) return `x² + y² = ${R}² · cos² t + ${R}² · sin² t = ${R}² · (cos² t + sin² t) = ${R * R}: è una <b>circonferenza</b> di raggio ${R} m con il centro nell’origine`;
      const m = b === 1 ? "" : `${b} · `;
      return kind === 0 ? `Da x = ${k1(a)}t si ricava t = ${tx(a)}; sostituendo, y = ${a === 1 ? `${k1(b)}x` : m + tx(a)}${c0(ds)}: la x compare solo alla prima potenza, quindi è una <b>retta</b>`
        : `Da x = ${k1(a)}t si ricava t = ${tx(a)}; sostituendo, y = ${a === 1 ? `${k1(b)}x²${c0(ds)}` : `${m}(x/${a})²${c0(ds)} = ${fr2(b, a * a)}x²${c0(ds)}`}: la x compare al quadrato, quindi è una <b>parabola</b>`; }],
  tray: ["Una retta", "Una parabola", "Una circonferenza"],
  it_q: [(v, R, at) => `Un’auto percorre una curva di ${R} m di raggio a ${v} m/s con un’accelerazione tangenziale di ${at} m/s². Quanto vale il modulo della sua accelerazione totale (m/s²)?`,
    (v, R) => `Un corpo percorre a ${v} m/s una curva di ${R} m di raggio. Quanto vale la sua accelerazione centripeta (m/s²)?`,
    (v, an) => `Un treno che va a ${v} m/s non deve superare un’accelerazione centripeta di ${an} m/s². Quale raggio minimo (m) devono avere le curve?`,
    (v, R, at) => `Un’auto percorre una curva di ${R} m di raggio e frena: in un certo istante va a ${v} m/s e il modulo della sua velocità diminuisce di ${at} m/s ogni secondo. Quanto vale il modulo della sua accelerazione totale (m/s²)?`,
    (v, R, at, frena) => `Un’auto percorre una curva di ${R} m di raggio e ${frena ? "frena" : "accelera"}: in un certo istante va a ${v} m/s e il modulo della sua velocità ${frena ? "diminuisce" : "aumenta"} di ${at} m/s ogni secondo. Quale angolo (°) forma la sua accelerazione totale con la tangente alla curva?`],
  it_s: [(v, R, an, at, r) => `${AC} = v²/R = ${v}² / ${R} = ${an} m/s². Le due componenti sono perpendicolari: $|\\vec a|$ = √(${AT}² + ${AC}²) = √(${at}² + ${an}²) = <b>${r} m/s²</b>`,
    (v, R, r) => `${AC} = v²/R = ${v}² / ${R} = <b>${r} m/s²</b>`,
    (v, an, r) => `${AC} = v²/R, quindi R = v²/${AC} = ${v}² / ${an} = <b>${r} m</b>`,
    (v, R, an, at, r) => `L’auto frena: ${AT} = −${at} m/s². ${AC} = v²/R = ${v}² / ${R} = ${an} m/s². Le due componenti sono perpendicolari: $|\\vec a|$ = √((−${at})² + ${an}²) = <b>${r} m/s²</b> (elevando al quadrato, il segno scompare)`,
    (v, R, an, at, tg, r, frena) => `${AC} = v²/R = ${v}² / ${R} = ${an} m/s²; |${AT}| = ${at} m/s². tan φ = ${AC}/|${AT}| = ${an} / ${at} = ${tg}, quindi φ ${gl(tg)} arctan ${tg} ${gl(tg, r)} <b>${r}°</b>, verso l’interno della curva e ${frena ? "all’indietro (l’auto frena)" : "in avanti (l’auto accelera)"}`],
  re_q: [(d, vb, vr) => `Una barca attraversa un fiume largo ${d} m puntando perpendicolarmente alla riva, a ${vb} m/s rispetto all’acqua; la corrente va a ${vr} m/s. Di quanti metri la trascina verso valle la corrente?`,
    (vb, vr) => `Una barca punta perpendicolarmente alla riva a ${vb} m/s rispetto all’acqua, e la corrente del fiume va a ${vr} m/s. Quanto vale il modulo della sua velocità rispetto alla riva (m/s)?`,
    (v1, v2) => `Cammini a ${v1} m/s su un tapis roulant che si muove a ${v2} m/s nel verso opposto al tuo. Prendendo come positivo il tuo verso, qual è la tua velocità rispetto al suolo (m/s)?`,
    (vl, vc) => `La pioggia cade in verticale a ${vl} m/s e un’auto va a ${vc} m/s. A quale velocità (m/s) chi guida vede arrivare le gocce?`,
    (vb, vr) => `${barca(vb, vr)} Di quale angolo (°) rispetto alla perpendicolare alla riva deve puntare verso monte per arrivare proprio di fronte?`,
    (d, vb, vr) => `${barca(vb, vr)} Il fiume è largo ${d} m. Se la barca punta verso monte in modo da arrivare proprio di fronte, quanto tempo (s) impiega ad attraversarlo?`,
    (vl, vc) => `La pioggia cade in verticale a ${vl} m/s e un’auto va a ${vc} m/s. Quale angolo (°) formano con la verticale le gocce viste da chi guida?`],
  re_s: [(d, vb, vr, t, r) => `Conta solo la velocità verso l’altra riva: t = d/${VB} = ${d} / ${vb} = ${t} s. Deriva: x = ${VC} · t = ${vr} · ${t} = <b>${r} m</b>`,
    (vb, vr, r) => `Le due velocità sono perpendicolari: v = √(${VB}² + ${VC}²) = √(${vb}² + ${vr}²) = <b>${r} m/s</b>`,
    (v1, v2, r) => `Il tuo verso è positivo; il tapis roulant va nel verso opposto (−${v2} m/s): v = ${v1} + (−${v2}) = <b>${r} m/s</b>`,
    (vl, vc, r) => `Rispetto all’auto, la pioggia scende a ${vl} m/s e in più va all’indietro a ${vc} m/s; le due velocità sono perpendicolari: v′ = √(${vl}² + ${vc}²) = <b>${r} m/s</b>`,
    (vb, vr, s, r) => `La componente della velocità della barca lungo il fiume deve annullare la corrente: ${VB} · sin θ = ${VC}, quindi sin θ = ${vr} / ${vb} = ${s} e θ = <b>${r}°</b>`,
    (d, vb, vr, s, th, vu, r) => `Perché la barca non vada alla deriva: sin θ = ${VC}/${VB} = ${vr} / ${vb} = ${s}, quindi θ = ${th}°. Per attraversare conta solo la componente ${VB} · cos θ ${gl(th)} ${vb} · cos ${th}° ${gl(th, vu)} ${vu} m/s. t = ${d} / ${vu} = <b>${r} s</b>`,
    (vl, vc, tg, r) => `Rispetto all’auto, la pioggia scende a ${vl} m/s e in più va all’indietro a ${vc} m/s: tan α = ${vc} / ${vl} = ${tg}, quindi α ${gl(tg)} arctan ${tg} ${gl(tg, r)} <b>${r}°</b> rispetto alla verticale`],
  // ── Moti rettilinei e moti composti ──
  gr_q: (v, t1, t2, t3) => `Un’auto accelera da 0 a ${v} m/s in ${t1} s, mantiene questa velocità per ${t2} s e poi frena fino a fermarsi in ${t3} s. Quale distanza percorre (m)?`,
  gr_s: (v, t1, t2, t3, a, b, c, r) => `La distanza è l’area sotto il grafico v-t: triangolo, ½ · ${t1} · ${v} = ${a} m; rettangolo, ${t2} · ${v} = ${b} m; triangolo, ½ · ${t3} · ${v} = ${c} m. In tutto: ${a} + ${b} + ${c} = <b>${r} m</b>`,
  gr_q2: (x1, x2, t1, t2) => `Il grafico x-t di un corpo è una retta: la posizione passa da ${x1} m a ${x2} m tra t = ${t1} s e t = ${t2} s. Qual è la sua velocità (m/s, con il segno)?`,
  gr_s2: (x1, x2, t1, t2, dx, dt, r) => `La velocità è la pendenza: v = Δx/Δt = (${sn(x2)} − ${pn(x1)}) / (${t2} − ${t1}) = ${sn(dx)} / ${dt} = <b>${r} m/s</b>`,
  gr_q3: (v1, v2, t) => `Il grafico v-t di un corpo è una retta: la velocità passa da ${v1} m/s a ${v2} m/s in ${t} s. Quanto vale l’accelerazione (m/s², con il segno)?`,
  gr_s3: (v1, v2, t, dv, r) => `L’accelerazione è la pendenza: a = Δv/Δt = (${v2} − ${v1}) / ${t} = ${dv} / ${t} = <b>${r} m/s²</b>`,
  gr_f: ["Spostamento (m)", "Distanza percorsa (m)"],
  gr_q4: (v0, t) => `Lanciamo una palla verso l’alto a ${v0} m/s (g = 10 m/s²). Con il grafico v-t, calcola il suo spostamento e la distanza che percorre (m) nei primi ${t} s.`,
  gr_s4: (v0, ts, t, up, tb, vt, dn, dx, dist) => `Il grafico v-t è una retta che parte da ${v0} m/s con pendenza −10 m/s² e taglia l’asse per t = ${v0} / 10 = ${ts} s (punto più alto). Salita: triangolo sopra l’asse, ½ · ${ts} · ${v0} = ${up} m. Discesa: dopo ${String(tb) === "1" ? "un altro secondo" : `altri ${tb} s`} la velocità è −${vt} m/s; triangolo sotto l’asse, ½ · ${tb} · ${vt} = ${dn} m. Spostamento = ${up} − ${dn} = <b>${dx} m</b>; distanza = ${up} + ${dn} = <b>${dist} m</b>`,
  gr_q5: (x0, v0, a, t) => `Un corpo si trova in x₀ = ${x0} m, ${v0 ? `con v₀ = ${v0} m/s` : "fermo"}, e accelera a ${a} m/s² per ${t} s. Con le aree dei grafici a-t e v-t, trova in quale posizione (m) arriva.`,
  gr_s5: (x0, v0, a, t, dv, v, dx, r) => `Area sotto a-t: Δv = ${a} · ${t} = ${dv} m/s, quindi alla fine v = ${v0} + ${dv} = ${v} m/s. Area sotto v-t (${v0 ? "trapezio" : "triangolo"}): Δx = (${v0} + ${v}) / 2 · ${t} = ${dx} m. x = x₀ + Δx = ${x0} + ${dx} = <b>${r} m</b>`,
  ho_q: [(v, h) => `Lanciamo una pietra in orizzontale a ${v} m/s da ${h} m di altezza. Quanto vale la gittata, cioè la distanza orizzontale che percorre prima di toccare il suolo (m)? ${g98}`,
    (h) => `Lanciamo un oggetto in orizzontale da ${h} m di altezza. Quanto tempo (s) impiega ad arrivare al suolo? ${g98}`,
    (v, h) => `Lanciamo una palla in orizzontale a ${v} m/s da ${h} m di altezza. Con quale velocità (m/s, in modulo) arriva al suolo? ${g98}`,
    (h, x) => `Con quale velocità orizzontale (m/s) una biglia deve lasciare il bordo di un tavolo alto ${h} m per toccare il suolo a ${x} m dal tavolo? ${g98}`],
  ho_s: [(h, t, v, r) => `Arriva al suolo quando y = 0: ${TV} = √(2h/g) = √(2 · ${h} / 9,8) = ${t} s. ${sub("x", "max")} = v₀ · ${TV} = ${v} · ${t} = <b>${r} m</b>`,
    (h, r) => `Arriva al suolo quando y = 0: h = ½ · g · ${TV}², quindi ${TV} = √(2h/g) = √(2 · ${h} / 9,8) = <b>${r} s</b>`,
    (h, t, vy, v, r) => `${TV} = √(2h/g) = √(2 · ${h} / 9,8) = ${t} s; |${VY}| = g · ${TV} = 9,8 · ${t} = ${vy} m/s (verso il basso). v = √(v₀² + ${VY}²) = √(${v}² + ${vy}²) = <b>${r} m/s</b>`,
    (h, t, x, r) => `Tempo di volo: ${TV} = √(2h/g) = √(2 · ${h} / 9,8) = ${t} s. In questo tempo la biglia avanza di x = v₀ · ${TV}, quindi v₀ = x/${TV} = ${x} / ${t} = <b>${r} m/s</b>`],
  pa_q: [(v, a) => `${tiro(v, a)} Quale altezza massima raggiunge (m)? ${g98}`,
    (v, a) => `${tiro(v, a)} Quanto vale la sua gittata su un terreno piano (m)? ${g98}`,
    (v, a) => `${tiro(v, a)} Quanto tempo (s) resta in aria, se il terreno è piano? ${g98}`,
    (v) => `Quale gittata massima (m) può raggiungere un proiettile lanciato a ${v} m/s su un terreno piano, scegliendo l’angolo migliore? ${g98}`,
    (v, a, t) => `${tiro(v, a)} A quale altezza (m) si trova dopo ${t} s? ${g98}`,
    (v, a, d) => `Un pallone parte a ${v} m/s con un angolo di ${a}° con il suolo. A quale altezza (m) si trova quando è avanzato di ${d} m in orizzontale? ${g98}`,
    (v, a, h0) => `Da ${h0} m di altezza lanciamo una pietra verso l’alto a ${v} m/s, con un angolo di ${a}° con l’orizzontale. A quale distanza orizzontale (m) cade? ${g98}`],
  pa_s: [(v, a, s, vy, r) => `${V0Y} = v₀ · sin θ = ${v} · sin ${a}° = ${v} · ${s} = ${vy} m/s. Nel punto più alto ${VY} = 0: ${sub("h", "max")} = ${V0Y}²/(2g) = ${vy}² / 19,6 = <b>${r} m</b>`,
    (v, a2, v2, s2, r) => `Parte e cade alla stessa altezza: ${sub("x", "max")} = v₀² · sin 2θ / g = ${v}² · sin ${a2}° / 9,8 = ${v2} · ${s2} / 9,8 = <b>${r} m</b>`,
    (v, a, s, vy, r) => `${V0Y} = v₀ · sin θ = ${v} · sin ${a}° = ${v} · ${s} = ${vy} m/s. La salita e la discesa durano lo stesso tempo: ${TV} = 2 · ${V0Y}/g = 2 · ${vy} / 9,8 = <b>${r} s</b>`,
    (v, r) => `La gittata è massima con 45° (sin 90° = 1): ${sub("x", "max")} = v₀²/g = ${v}² / 9,8 = <b>${r} m</b>`,
    (v, a, s, vy, t, p1, p2, r) => `${V0Y} = ${v} · sin ${a}° = ${v} · ${s} = ${vy} m/s. y = ${V0Y} · t − ½ · g · t² = ${vy} · ${t} − 4,9 · ${t}² = ${p1} − ${p2} = <b>${r} m</b>`,
    (v, a, c, s, vx, vy, d, t, p1, p2, r) => `${V0X} = ${v} · cos ${a}° = ${v} · ${c} = ${vx} m/s; ${V0Y} = ${v} · sin ${a}° = ${v} · ${s} = ${vy} m/s. La condizione è x = ${d} m: t = x/${V0X} = ${d} / ${vx} = ${t} s. In quell’istante y = ${V0Y} · t − ½ · g · t² = ${vy} · ${t} − 4,9 · ${t}² = ${p1} − ${p2} = <b>${r} m</b>`,
    (v, a, h0, vx, vy, disc, t, tn, r) => `${V0X} = ${v} · cos ${a}° = ${vx} m/s; ${V0Y} = ${v} · sin ${a}° = ${vy} m/s. Arriva al suolo quando y = h₀ + ${V0Y} · t − ½ · g · t² = 0, cioè 4,9t² − ${vy}t − ${h0} ${a === 30 || String(a) === "30" ? "=" : UG} 0. t = (${vy} ± √(${vy}² + 4 · 4,9 · ${h0})) / 9,8 ${Math.abs(num(vy) ** 2 + 19.6 * num(h0) - num(disc) ** 2) < 1e-9 ? "=" : UG} (${vy} ± ${disc}) / 9,8. La soluzione negativa (circa ${tn} s) non è accettabile, quindi ${TV} ${gl(vy, disc, t)} ${t} s. x = ${V0X} · ${TV} = ${vx} · ${t} = <b>${r} m</b>`],
  // ── Il moto circolare ──
  mc_q: [(rpm, R) => `Un disco gira a ${rpm} giri/min. Quale velocità lineare (m/s) ha un punto a ${R} m dall’asse?`,
    (T, R) => `Un punto si muove di moto circolare uniforme su una circonferenza di ${R} m di raggio, con un periodo di ${T} s. Quanto vale la sua accelerazione centripeta (m/s²)?`,
    (r1, r2, w1) => `Due ruote di ${r1} cm e ${r2} cm di raggio sono collegate da una cinghia. Se la prima gira a ${w1} rad/s, qual è la velocità angolare della seconda (rad/s)?`,
    (z1, z2) => `La corona di una bici ha ${z1} denti e il pignone ${z2}. Quanti giri fa la ruota per ogni pedalata?`,
    (p0, w, t) => `Un punto su una circonferenza parte da φ₀ = ${p0} rad e gira a ω = ${w} rad/s. Quanti giri ha fatto dopo ${t} s?`,
    (p0, w, t) => `Un punto su una circonferenza parte da φ₀ = ${p0} rad e gira a ω = ${w} rad/s. Gli angoli si misurano dal semiasse positivo delle x, in senso antiorario. Quale angolo (rad, tra 0 e 2π) indica la sua posizione dopo ${t} s?`],
  mc_s: [(rpm, w, R, r) => `Convertiamo in rad/s: ω = ${rpm} · 2π / 60 = ${w} rad/s. v = ω · R = ${w} · ${R} = <b>${r} m/s</b>`,
    (T, w, R, r) => `ω = 2π/T = 2π / ${T} = ${w} rad/s; ${AC} = ω² · R = ${w}² · ${R} = <b>${r} m/s²</b>`,
    (r1, r2, w1, r) => `La cinghia non slitta: ω₁R₁ = ω₂R₂, quindi ω₂ = ω₁R₁/R₂ = ${w1} · ${r1} / ${r2} = <b>${r} rad/s</b> (i centimetri si semplificano)`,
    (z1, z2, r) => `Il raggio è proporzionale al numero di denti: per ogni pedalata il pignone, e con lui la ruota, fa ${z1} / ${z2} = <b>${giri(r)}</b>`,
    (w, t, dphi, turns) => `Angolo di rotazione: Δφ = ω · t = ${w} · ${t} = ${dphi} rad. Numero di giri: Δφ/(2π) = <b>${giri(turns)}</b> (φ₀ non conta: dice solo da dove parte il punto)`,
    (p0, w, t, phi, n, red, r, donde) => `Legge oraria: φ = φ₀ + ω · t = ${p0} + ${w} · ${t} = ${phi} rad. ${n ? `Togliamo ${n === 1 ? "un giro completo (2π rad)" : `${n} giri completi (2π rad ciascuno)`}: ` : "L’angolo è già tra 0 e 2π: "}${red === "0" ? "φ = <b>0 rad</b>" : `φ = ${red} rad ≈ <b>${r} rad</b>`}${donde}`],
  dondePi: red => ({ 0: " (a destra del centro)", 0.5: " (in alto)", 1: " (a sinistra del centro)", 1.5: " (in basso)" })[red] || "",
  ma_q: [(w0, w, t) => `Una ruota passa in modo uniforme da ${w0} rad/s a ${w} rad/s in ${t} s. Quanto vale la sua accelerazione angolare (rad/s², con il segno)?`,
    (w0, t) => `Un ventilatore che gira a ${w0} rad/s rallenta in modo uniforme e si ferma in ${t} s. Quanti giri fa prima di fermarsi?`,
    (a, t, R) => `Una ruota di ${R} m di raggio parte da ferma con α = ${a} rad/s². Quale velocità lineare (m/s) ha il bordo dopo ${t} s?`,
    (rpm, t) => `Una centrifuga passa da ferma a ${rpm} giri/min in ${t} s. Quanto vale la sua accelerazione angolare (rad/s²)?`,
    (al, R, t) => `Una centrifuga parte da ferma con α = ${al} rad/s². Quanto vale il modulo dell’accelerazione totale (m/s²) di un punto a ${R} m dall’asse dopo ${t} s?`,
    (v, t, R) => `Un’auto passa da 0 a ${v} m/s in ${t} s; le sue ruote, di ${R} m di raggio, rotolano senza strisciare. Quanto vale l’accelerazione angolare delle ruote (rad/s²)?`],
  ma_s: [(w0, w, t, r) => `α = Δω/Δt = (${w} − ${w0}) / ${t} = <b>${r} rad/s²</b>`,
    (w0, t, al, phi, r) => `L’angolo di rotazione è l’area sotto il grafico ω-t, un triangolo: Δφ = ½ · ${t} · ${w0} = ${phi} rad. Numero di giri: Δφ/(2π) = ${phi} / (2π) ≈ <b>${giri(r)}</b>`,
    (a, t, w, R, r) => `ω = ω₀ + α · t = 0 + ${a} · ${t} = ${w} rad/s; v = ω · R = ${w} · ${R} = <b>${r} m/s</b>`,
    (rpm, w, t, r) => `ω = ${rpm} · 2π / 60 = ${w} rad/s; α = Δω/Δt = ${w} / ${t} = <b>${r} rad/s²</b>`,
    (al, t, w, R, at, an, r) => `ω = α · t = ${al} · ${t} = ${w} rad/s. ${AT} = α · R = ${al} · ${R} = ${at} m/s²; ${AC} = ω² · R = ${w}² · ${R} = ${an} m/s². $|\\vec a|$ = √(${AT}² + ${AC}²) = √(${at}² + ${an}²) = <b>${r} m/s²</b>`,
    (v, t, a, R, r) => `Accelerazione dell’auto: a = Δv/Δt = ${v} / ${t} = ${a} m/s². Le ruote rotolano senza strisciare: a = α · R, quindi α = a/R = ${a} / ${R} = <b>${r} rad/s²</b>`],
  // ── Dinamica ──
  ne_q: [(m, F, a) => `${scatola(m, F, a)}. Non c’è attrito. Quale accelerazione acquista (m/s²)?`,
    (m, F, a) => `${scatola(m, F, a)}. Quanto vale la forza normale sulla scatola (N)? ${g98}`,
    (m, f1, f2) => `Su un corpo di ${m} kg agiscono le forze $\\vec F_1 = ${vtex(f1, 0)}$ N e $\\vec F_2 = ${vtex(0, f2)}$ N. Quanto vale il modulo della sua accelerazione (m/s²)?`,
    (m, a) => `Un quadro di ${m} kg è appeso a due funi simmetriche che formano un angolo di ${a}° con l’orizzontale. Quale tensione (N) sopporta ciascuna? ${g98}`,
    (m, a, sube) => `Una persona di ${m} kg è su una bilancia in un ascensore che parte verso ${sube ? "l’alto" : "il basso"} con un’accelerazione di ${a} m/s². Quale forza (N) segna la bilancia? ${g98}`,
    (m, a) => `Un blocco di ${m} kg scende senza attrito lungo un piano inclinato di ${a}°. Quanto vale la sua accelerazione (m/s²)? ${g98}`,
    (P, a1, a2) => `Una lampada che pesa ${P} N è appesa a due funi: la prima forma con il soffitto un angolo di ${a1}° e la seconda un angolo di ${a2}°. Quale tensione (N) sopporta la prima fune?`],
  ne_s: [(F, c, fx, m, r) => `Asse x: ${sub("F", "x")} = F · cos α = ${F} · ${c} = ${fx} N. Da Σ${sub("F", "x")} = m · a si ricava a = ${fx} / ${m} = <b>${r} m/s²</b>`,
    (m, F, s, p, fy, r) => `In verticale non c’è accelerazione: ${FN} + F · sin α − mg = 0, quindi ${FN} = mg − F · sin α = ${m} · 9,8 − ${F} · ${s} = ${p} − ${fy} = <b>${r} N</b>`,
    (f1, f2, F, m, r) => `$\\sum\\vec F = ${vtex(f1, f2)}$ N; $|\\sum\\vec F|$ = √(${f1}² + ${f2}²) = ${F} N; dalla seconda legge di Newton, $|\\vec a|$ = ${F} / ${m} = <b>${r} m/s²</b>`,
    (m, s, r) => `In orizzontale, le componenti T · cos α si annullano. In verticale: 2T · sin α = mg, quindi T = ${m} · 9,8 / (2 · ${s}) = <b>${r} N</b>`,
    (m, a, sube, r) => sube ? `Prendiamo come verso positivo quello verso l’alto, lo stesso dell’accelerazione: ${FN} − mg = m · a, quindi ${FN} = m · (g + a) = ${m} · (9,8 + ${a}) = <b>${r} N</b> (più del suo peso)`
      : `Prendiamo come verso positivo quello verso l’alto; l’accelerazione è diretta verso il basso (−${a} m/s²): ${FN} − mg = m · (−a), quindi ${FN} = m · (g − a) = ${m} · (9,8 − ${a}) = <b>${r} N</b> (meno del suo peso)`,
    (a, s, r) => `Assi: uno parallelo e uno perpendicolare al piano. Lungo il piano agisce solo la componente mg · sin α del peso: mg · sin α = m · a, quindi a = g · sin α = 9,8 · sin ${a}° = 9,8 · ${s} = <b>${r} m/s²</b> (la massa si semplifica)`,
    (a1, a2, c1, c2, q, s1, s2, P, den, r) => `Le funi non sono simmetriche: servono i due assi. Asse x: T₁ · cos ${a1}° = T₂ · cos ${a2}°, quindi T₂ = (cos ${a1}° / cos ${a2}°) · T₁ ${gl(c1, c2)} (${c1} / ${c2}) · T₁ ${gl(c1, c2, q)} ${q} · T₁. Asse y: T₁ · sin ${a1}° + T₂ · sin ${a2}° = ${P} N, quindi (${s1} + ${q} · ${s2}) · T₁ ${gl(q, s1, s2)} ${P} N e T₁ ${gl(q, s1, s2)} ${P} / ${den} ${gl(q, s1, s2, r)} <b>${r} N</b>`],
  ro_q: [(m, F, mu) => `Trascini una scatola di ${m} kg su un pavimento orizzontale con una forza orizzontale di ${F} N; il coefficiente d’attrito dinamico è ${MD} = ${mu}. Quanto vale la sua accelerazione (m/s²)? ${g98}`,
    (a, mu) => `Un blocco scende lungo un piano inclinato di ${a}°, con ${MD} = ${mu}. Quanto vale la sua accelerazione (m/s²)? ${g98}`,
    (a) => `Un libro appoggiato su una tavola comincia a scivolare quando la tavola è inclinata di ${a}°. Quanto vale il coefficiente d’attrito statico ${MS}?`,
    (m1, m2, mu) => `Un blocco di ${m1} kg su un tavolo (${MD} = ${mu}) è unito, con una fune che passa per una carrucola, a un altro blocco di ${m2} kg appeso, che lo trascina. Quanto vale l’accelerazione del sistema (m/s²)? ${g98}`,
    (m, F, me, md) => `Spingi una cassa ferma di ${m} kg con una forza orizzontale di ${F} N; ${MS} = ${me} e ${MD} = ${md}. Quale accelerazione acquista (m/s²)? Scrivi 0 se non si muove. ${g98}`,
    (v0, a, mu) => `Lanciamo un blocco a ${v0} m/s verso l’alto lungo un piano inclinato di ${a}°, con ${MD} = ${mu}. Quale distanza (m) percorre prima di fermarsi? ${g98}`,
    (m1, a, mu, m2) => `Un blocco di ${m1} kg su un piano inclinato di ${a}° (${MD} = ${mu}) è unito, con una fune che passa per una carrucola in cima al piano, a un altro blocco di ${m2} kg appeso, che lo tira verso l’alto. Quanto vale l’accelerazione del sistema (m/s²)? ${g98}`,
    (m, a, me) => `Un blocco di ${m} kg è fermo su un piano inclinato di ${a}°, con ${MS} = ${me}. Quanto vale la forza d’attrito (N)? ${g98}`],
  ro_s: [(m, mu, N, fr, F, r) => `${FN} = mg = ${m} · 9,8 = ${N} N; ${FA} = ${MD} · ${FN} = ${mu} · ${N} = ${fr} N. a = (F − ${FA})/m = (${F} − ${fr}) / ${m} = <b>${r} m/s²</b>`,
    (s, mu, c, r) => `Prendiamo come positivo il verso della discesa: mg · sin α − ${MD} · mg · cos α = m · a, quindi a = g · (sin α − ${MD} · cos α) = 9,8 · (${s} − ${mu} · ${c}) = <b>${r} m/s²</b>`,
    (a, r) => `Quando sta per scivolare, mg · sin α = ${MS} · mg · cos α, quindi ${MS} = tan α = tan ${a}° = <b>${r}</b>`,
    (m1, m2, mu, P2, fr, M, r) => `Per ogni blocco prendiamo come positivo il verso del suo moto. Blocco appeso: ${m2} · 9,8 − T = ${m2}a. Blocco sul tavolo: T − ${mu} · ${m1} · 9,8 = ${m1}a. Sommando le due equazioni la T scompare: ${P2} − ${fr} = ${M}a, quindi a = <b>${r} m/s²</b>`,
    (m, N, me, Fe, F, moves, md, Fd, r) => `${FN} = mg = ${m} · 9,8 = ${N} N. Attrito statico massimo: ${FASM} = ${MS} · ${FN} = ${me} · ${N} = ${Fe} N. ` + (moves
      ? `${F} N &gt; ${Fe} N: la cassa si muove, e da quel momento agisce l’attrito dinamico, ${FAD} = ${MD} · ${FN} = ${md} · ${N} = ${Fd} N. a = (${F} − ${Fd}) / ${m} = <b>${r} m/s²</b>`
      : `${F} N &lt; ${Fe} N: la cassa non si muove, quindi a = <b>0 m/s²</b>. L’attrito vale ${F} N, quanto serve per trattenerla, non ${Fe} N`),
    (s, mu, c, ac, v0, r) => `In salita, la componente del peso (mg · sin α) e l’attrito (${MD} · mg · cos α) sono diretti tutti e due verso il basso lungo il piano. Prendiamo come positivo il verso della salita: a = −g · (sin α + ${MD} · cos α) = −9,8 · (${s} + ${mu} · ${c}) = −${ac} m/s². Si ferma quando v = 0: 0 − ${v0}² = 2 · a · d, quindi d = ${v0}² / (2 · ${ac}) = <b>${r} m</b>`,
    (m1, m2, a, mu, P2, Px, fr, M, net, r) => `Per ogni blocco prendiamo come positivo il verso del suo moto. Quello appeso scende: ${m2} · 9,8 − T = ${m2}a. Quello sul piano sale: T − ${m1} · 9,8 · sin ${a}° − ${mu} · ${m1} · 9,8 · cos ${a}° = ${m1}a. Sommando le due equazioni la T scompare: ${M}a = ${P2} − ${Px} − ${fr} = ${net}, quindi a ${gl(Px, fr)} ${net} / ${M} = <b>${r} m/s²</b>`,
    (a, tg, me, m, s, r, max) => `tan ${a}° = ${tg} &lt; ${MS} = ${me}: il blocco non scivola. L’attrito statico vale quanto serve per trattenerlo: ${FA} = mg · sin α = ${m} · 9,8 · ${s} = <b>${r} N</b> (non il massimo, ${FASM} = ${MS} · mg · cos α = ${max} N)`],
  ci_q: [(mu, R) => `A quale velocità massima (m/s) si può percorrere una curva piana di ${R} m di raggio se ${MS} = ${mu}? ${g98}`,
    (R, a) => `A quale velocità (m/s) bisogna percorrere una curva sopraelevata di ${R} m di raggio, inclinata di ${a}°, per non dipendere dall’attrito? ${g98}`,
    (R) => `Quale velocità minima (m/s) deve avere un vagoncino in cima a un giro della morte di ${R} m di raggio? ${g98}`,
    (m, L, f) => `Una pietra di ${m} kg, legata a una corda di ${L} m, gira su un piano orizzontale facendo ${giri(f)} al secondo (senza contare il peso). Quale tensione (N) sopporta la corda?`,
    (m, R, v) => `Una persona di ${m} kg passa a ${v} m/s nel punto più basso di un giro della morte di ${R} m di raggio. Quale forza (N) esercita il sedile sulla persona? ${g98}`,
    (m, R, v) => `Un’auto di ${m} kg passa a ${v} m/s in cima a un dosso di ${R} m di raggio. Quanto vale la forza normale della strada sull’auto (N)? ${g98}`],
  ci_s: [(mu, R, r) => `L’attrito laterale fa da forza centripeta: ${MS} · mg = mv²/R, quindi ${sub("v", "max")} = √(${MS} · g · R) = √(${mu} · 9,8 · ${R}) = <b>${r} m/s</b>`,
    (R, a, t, r) => `${FN} · cos θ = mg e ${FN} · sin θ = mv²/R; dividendo la seconda equazione per la prima, tan θ = v²/(gR), quindi v = √(g · R · tan θ) = √(9,8 · ${R} · tan ${a}°) = √(9,8 · ${R} · ${t}) = <b>${r} m/s</b>`,
    (R, r) => `In cima, alla velocità minima la forza normale si annulla: mg = mv²/R, quindi ${sub("v", "min")} = √(gR) = √(9,8 · ${R}) = <b>${r} m/s</b>`,
    (f, w, m, L, r) => `ω = 2πf = 2π · ${f} = ${w} rad/s. La tensione fa da forza centripeta, e il raggio è la lunghezza della corda: T = m · ω² · R = ${m} · ${w}² · ${L} = <b>${r} N</b>`,
    (m, v, R, vr, r, k) => `In basso, il centro è sopra. Prendiamo come verso positivo quello verso l’alto: ${FN} − mg = mv²/R, quindi ${FN} = m · (g + v²/R) = ${m} · (9,8 + ${v}² / ${R}) = ${m} · (9,8 + ${vr}) = <b>${r} N</b>, circa ${k} volte il suo peso`,
    (m, v, R, vr, r, vmax) => `In cima al dosso, il centro è sotto. Prendiamo come verso positivo quello verso il basso: mg − ${FN} = mv²/R, quindi ${FN} = m · (g − v²/R) = ${m} · (9,8 − ${v}² / ${R}) = ${m} · (9,8 − ${vr}) = <b>${r} N</b>, meno del suo peso (si staccherebbe dal suolo oltre √(gR) = ${vmax} m/s)`],
  ho2_q: [(L0, L, m) => `Una molla con una lunghezza a riposo di ${L0} cm diventa lunga ${L} cm quando le appendiamo ${m} g. Quanto vale la sua costante elastica k (N/m)? ${g98}`,
    (k, m, L0) => `Una molla ha k = ${k} N/m e una lunghezza a riposo di ${L0} cm. Quanto diventa lunga (cm) se le appendiamo ${m} kg? ${g98}`,
    (a, b) => `Due molle di ${a} N/m e ${b} N/m sono collegate in serie. Quanto vale la costante equivalente (N/m)?`,
    (a, b) => `Due molle di ${a} N/m e ${b} N/m sono collegate in parallelo. Quanto vale la costante equivalente (N/m)?`,
    (m, k, a, sube) => `In un ascensore, un oggetto di ${m} kg è appeso a un dinamometro (una molla con k = ${k} N/m). L’ascensore parte verso ${sube ? "l’alto" : "il basso"} con un’accelerazione di ${a} m/s². Di quanto si allunga la molla (cm)? ${g98}`],
  ho2_s: [(L0, L, x, xm, m, F, r) => `Allungamento rispetto alla lunghezza a riposo: x = ${L} − ${L0} = ${x} cm = ${xm} m. In equilibrio, kx = mg = ${m} · 9,8 = ${F} N, quindi k = ${F} / ${xm} = <b>${r} N/m</b>`,
    (m, k, x, xc, L0, r) => `In equilibrio, kx = mg, quindi x = ${m} · 9,8 / ${k} = ${x} m = ${xc} cm. Lunghezza totale: L₀ + x = ${L0} + ${xc} = <b>${r} cm</b>`,
    (a, b, r) => `In serie: 1/${KEQ} = 1/k₁ + 1/k₂, quindi ${KEQ} = k₁k₂/(k₁ + k₂) = ${a} · ${b} / (${a} + ${b}) = <b>${r} N/m</b>`,
    (a, b, r) => `In parallelo: ${KEQ} = k₁ + k₂ = ${a} + ${b} = <b>${r} N/m</b>`,
    (m, a, sube, F, k, x, r) => `Prendiamo come verso positivo quello verso l’alto: kx − mg = m · ${sube ? a : `(−${a})`}, quindi kx = m · (g ${sube ? "+" : "−"} a) = ${m} · (9,8 ${sube ? "+" : "−"} ${a}) = ${F} N. x = ${F} / ${k} = ${x} m = <b>${r} cm</b>`],
  // ── La quantità di moto ──
  im_q: [(m, v, t) => `Una palla di ${m} kg, inizialmente ferma, parte a ${v} m/s dopo un colpo che dura ${t} s. Quale forza media (N) riceve?`,
    (m, v1, v2) => `Una palla di ${m} kg urta contro una parete a ${v1} m/s e rimbalza a ${v2} m/s. Quanto vale il modulo della variazione della sua quantità di moto (kg·m/s)?`,
    (F, t, m) => `Una forza di ${F} N agisce per ${t} s su un corpo fermo di ${m} kg. Con quale velocità (m/s) parte?`,
    (m, v, t) => `In un incidente, un passeggero di ${m} kg che va a ${v} m/s si ferma in ${t} s grazie all’airbag. Quale forza media (N, in modulo) riceve?`,
    (m, v1, v2, t) => `Una palla di ${m} kg urta contro una parete a ${v1} m/s e rimbalza a ${v2} m/s; il contatto dura ${t} s. Quale forza media (N, in modulo) esercita la parete sulla palla?`],
  im_s: [(m, v, p, t, r) => `Δp = m · v − 0 = ${m} · ${v} = ${p} kg·m/s; ${FM} = Δp/Δt = ${p} / ${t} = <b>${r} N</b>`,
    (m, v1, v2, r) => `Prendiamo come verso positivo quello verso la parete: ${sub("v", "i")} = +${v1} m/s e ${sub("v", "f")} = −${v2} m/s. Δp = m · ${sub("v", "f")} − m · ${sub("v", "i")} = ${m} · (−${v2}) − ${m} · ${v1} = −${r} kg·m/s; il suo modulo è <b>${r} kg·m/s</b>`,
    (F, t, I, m, r) => `Impulso: I = F · Δt = ${F} · ${t} = ${I} N·s = Δp. Il corpo parte da fermo: v = Δp/m = ${I} / ${m} = <b>${r} m/s</b>`,
    (m, v, p, t, r) => `La velocità passa da ${v} m/s a 0: |Δp| = m · v = ${m} · ${v} = ${p} kg·m/s; ${FM} = |Δp|/Δt = ${p} / ${t} = <b>${r} N</b>`,
    (m, v1, v2, dp, t, r) => `Prendiamo come verso positivo quello verso la parete: ${sub("v", "i")} = +${v1} m/s e ${sub("v", "f")} = −${v2} m/s. Δp = ${m} · (−${v2}) − ${m} · ${v1} = −${dp} kg·m/s. ${FM} = Δp/Δt = −${dp} / ${t}: il suo modulo è <b>${r} N</b>, nel verso che si allontana dalla parete`],
  cp_q: [(m1, m2, v1) => `Due pattinatori fermi, uno di ${m1} kg e l’altro di ${m2} kg, si spingono. Il primo parte a ${v1} m/s. Prendendo come positivo il verso del primo, qual è la velocità del secondo (m/s, con il segno)?`,
    (M, m, v) => `Un cannone fermo di ${M} kg spara un proiettile di ${m} kg a ${v} m/s. Prendendo come positivo il verso del proiettile, qual è la velocità di rinculo del cannone (m/s, con il segno)?`,
    (m1, v1, m2) => `Una persona di ${m1} kg corre a ${v1} m/s e salta su un carrello fermo di ${m2} kg. Con quale velocità (m/s) proseguono insieme?`,
    (m1, v1, m2) => `Un vagone di ${m1} kg che va a ${v1} m/s ne aggancia un altro fermo, di ${m2} kg. Con quale velocità (m/s) proseguono insieme?`,
    (m1, v1, m2, v2) => `Un vagone di ${m1} t che va a ${v1} m/s urta contro un altro di ${m2} t che gli viene incontro a ${v2} m/s, e i due si agganciano. Prendendo come positivo il verso del primo, qual è la loro velocità dopo l’urto (m/s, con il segno)?`,
    (M, m1, v1, m2, v2, m3) => `Un oggetto fermo di ${M} kg esplode in tre frammenti. Uno di ${m1} kg parte a ${v1} m/s verso est e un altro di ${m2} kg a ${v2} m/s verso nord. Quanto vale il modulo della velocità del terzo, di ${m3} kg (m/s)?`],
  cp_s: [(m1, v1, m2, p, r) => `Prima, la quantità di moto totale è zero. Dopo: 0 = m₁v₁ + m₂v₂ = ${m1} · ${v1} + ${m2} · v₂, quindi v₂ = −${p} / ${m2} = <b>${r} m/s</b> (il segno meno: parte nel verso opposto)`,
    (M, m, v, p, r) => `Prima, la quantità di moto totale è zero. Dopo: 0 = ${m} · ${v} + ${M} · ${sub("v", "cannone")}, quindi ${sub("v", "cannone")} = −${p} / ${M} = <b>${r} m/s</b> (il segno meno: il cannone indietreggia)`,
    (m1, v1, m2, p, M, r) => `Prima: ${m1} · ${v1} = ${p} kg·m/s (il carrello è fermo e non contribuisce). Dopo, insieme: (${m1} + ${m2}) · v′ = ${p}, quindi v′ = ${p} / ${M} = <b>${r} m/s</b>`,
    (m1, v1, m2, p, M, r) => `Prima: ${m1} · ${v1} = ${p} kg·m/s. Dopo, agganciati: (${m1} + ${m2}) · v′ = ${p}, quindi v′ = ${p} / ${M} = <b>${r} m/s</b>`,
    (m1, v1, m2, v2, p1, p2, p, M, r, pos) => `Il secondo va nel verso opposto: −${v2} m/s. Prima: ${m1} · ${v1} + ${m2} · (−${v2}) = ${p1} − ${p2} = ${p} t·m/s (alla fine le tonnellate si semplificano). Dopo, agganciati: (${m1} + ${m2}) · v′ = ${p}, quindi v′ = ${p} / ${M} = <b>${r} m/s</b> (${verso(pos)})`,
    (m1, v1, m2, v2, px, py, p3, m3, r) => { const x = sub("p", "3x"), y = sub("p", "3y");
      return `Prima, la quantità di moto totale è zero. Asse x (est): 0 = ${m1} · ${v1} + ${x}, quindi ${x} = −${px} kg·m/s. Asse y (nord): 0 = ${m2} · ${v2} + ${y}, quindi ${y} = −${py} kg·m/s. |p₃| = √(${px}² + ${py}²) = ${p3} kg·m/s; v₃ = |p₃|/m₃ = ${p3} / ${m3} = <b>${r} m/s</b>, verso sud-ovest`; }],
  ch_q: [(m1, v1, m2) => `Un’auto di ${m1} kg che va a ${v1} m/s ne urta un’altra ferma, di ${m2} kg, e le due restano agganciate. Quanta energia cinetica si perde (J)?`,
    (m1, v1, m2) => `Una palla di ${m1} kg che va a ${v1} m/s urta frontalmente, in modo elastico, un’altra palla ferma di ${m2} kg. Con quale velocità (m/s) parte la seconda?`,
    (m, M, h) => `Un proiettile di ${m} g si conficca in un blocco appeso di ${M} kg, che sale di ${h} cm. Quale velocità (m/s) aveva il proiettile? ${g98}`,
    (m1, v1, m2) => `Una palla di ${m1} kg che va a ${v1} m/s urta frontalmente, in modo elastico, un’altra palla ferma di ${m2} kg. Prendendo come positivo il verso iniziale, qual è la velocità della prima dopo l’urto (m/s, con il segno)?`,
    (m1, v1, m2, v2) => `Un’auto di ${m1} kg che va a ${v1} m/s si scontra frontalmente con un’altra di ${m2} kg che va a ${v2} m/s nel verso opposto, e le due restano agganciate. Prendendo come positivo il verso della prima, qual è la loro velocità subito dopo l’urto (m/s, con il segno)?`,
    (h, h2) => `Una palla cade da ${h} m e rimbalza fino a ${h2} m. Quanto vale il coefficiente di restituzione ($e$) nell’urto con il suolo?`,
    (a, b, c, d) => `Due palle si vengono incontro: la prima a ${a} m/s e la seconda a ${b} m/s. Dopo l’urto si allontanano: la prima rimbalza a ${c} m/s e la seconda a ${d} m/s. Quanto vale il coefficiente di restituzione ($e$)?`],
  ch_s: [(m1, v1, m2, v, e1, M, e2, r) => `Si conserva la quantità di moto: ${m1} · ${v1} = (${m1} + ${m2}) · v′, quindi v′ = ${v} m/s. ${sub("E", "c,prima")} = ½ · ${m1} · ${v1}² = ${e1} J; ${sub("E", "c,dopo")} ${gl(v)} ½ · ${M} · ${v}² = ${e2} J. Energia persa: ${e1} − ${e2} = <b>${r} J</b>`,
    (m1, v1, m2, r) => `Urto elastico con la seconda palla ferma: v₂′ = 2m₁v₁/(m₁ + m₂) = 2 · ${m1} · ${v1} / (${m1} + ${m2}) = <b>${r} m/s</b>`,
    (h, V, m, M, r) => `Salita (si conserva l’energia meccanica): V = √(2gh) = √(2 · 9,8 · ${h}) = ${V} m/s. Urto (si conserva la quantità di moto): m · v = (m + M) · V, quindi v = (${m} + ${M}) · ${V} / ${m} = <b>${r} m/s</b>`,
    (m1, m2, v1, dm, M, r, neg, v2) => `v₁′ = (m₁ − m₂)/(m₁ + m₂) · v₁ = (${m1} − ${m2}) / (${m1} + ${m2}) · ${v1} = ${sn(dm)} / ${M} · ${v1} = <b>${r} m/s</b> (${neg ? "negativa: rimbalza all’indietro, perché è la più leggera" : "prosegue in avanti, più lentamente"}). La seconda parte a v₂′ = 2m₁v₁/(m₁ + m₂) = ${v2} m/s`,
    (m1, v1, m2, v2, p1, p2, p, M, r, pos) => `La seconda auto va nel verso opposto: −${v2} m/s. Si conserva la quantità di moto: ${m1} · ${v1} + ${m2} · (−${v2}) = ${p1} − ${p2} = ${p} kg·m/s = (${m1} + ${m2}) · v′, quindi v′ = ${p} / ${M} = <b>${r} m/s</b> (${pos ? "proseguono nel verso della prima" : "il segno meno: proseguono nel verso della seconda"})`,
    (h, v, h2, v2, r) => `Arriva al suolo a v = √(2gh) = √(2 · 9,8 · ${h}) = ${v} m/s e riparte a v′ = √(2gh′) = √(2 · 9,8 · ${h2}) = ${v2} m/s. Il suolo non si muove: e = v′/v = √(h′/h) = √(${h2} / ${h}) = <b>${r}</b>`,
    (a, b, c, d, ab, cd, r) => `Velocità di avvicinamento: ${a} + ${b} = ${ab} m/s; velocità di allontanamento: ${c} + ${d} = ${cd} m/s. e = velocità di allontanamento / velocità di avvicinamento = ${cd} / ${ab} = <b>${r}</b>`],
  // ── Statica ──
  mo_q: [(F, d) => `Applichi ${F} N perpendicolarmente a una chiave, a ${d} m dall’asse. Quale momento (N·m) produci?`,
    (F, d, a) => `Applichi ${F} N a ${d} m dall’asse di una barra, con un angolo di ${a}° rispetto alla barra. Quale momento (N·m) produci?`,
    (M, d) => `Quale forza (N) bisogna applicare perpendicolarmente a ${d} m dall’asse per ottenere un momento di ${M} N·m?`,
    (F, d) => `Giri un volante di ${d} m di diametro applicando ${F} N con ogni mano, in versi opposti. Quale momento (N·m) eserciti?`],
  mo_s: [(F, d, r) => `La forza è perpendicolare, quindi il braccio è la distanza dall’asse: M = F · d = ${F} · ${d} = <b>${r} N·m</b>`,
    (F, rr, a, s, br, r) => `M = F · r · sin θ = ${F} · ${rr} · sin ${a}° = ${F} · ${rr} · ${s} = <b>${r} N·m</b> (il braccio è d = r · sin θ = ${br} m)`,
    (M, d, r) => `M = F · d, quindi F = M/d = ${M} / ${d} = <b>${r} N</b>`,
    (F, d, r) => `È una coppia di forze: M = F · d, dove d è la distanza tra le due rette d’azione, cioè il diametro. M = ${F} · ${d} = <b>${r} N·m</b>`],
  pl_q: [(m1, d1, m2) => `Su un’altalena a bilico, un bambino di ${m1} kg è seduto a ${d1} m dal fulcro. A quale distanza dal fulcro (m) deve sedersi, dall’altra parte, un adulto di ${m2} kg per equilibrarlo?`,
    (R, dR, dF) => `In una carriola, il carico di ${R} N è a ${dR} m dalla ruota e le mani sono a ${dF} m dalla ruota. Quale forza (N) bisogna applicare?`,
    (L, P, W, d) => `Un’asse di legno di ${L} m che pesa ${P} N poggia sulle due estremità, A e B. Una persona che pesa ${W} N è a ${d} m da A. Quale forza (N) regge l’appoggio B?`,
    (L, P, b, Pp, s) => `Una scala di ${L} m che pesa ${P} N è appoggiata a una parete liscia e forma un angolo di ${b}° con il suolo.${Pp ? ` Una persona che pesa ${Pp} N è salita fino a ${s} m dal piede della scala (misurati lungo la scala).` : ""} Quale forza (N) esercita la parete sulla scala?`,
    (L, Pb, a, Pc) => `Una barra orizzontale di ${L} m che pesa ${Pb} N è fissata alla parete con una cerniera; all’altra estremità è sostenuta da un cavo che forma un angolo di ${a}° con la barra. A questa estremità è appesa un’insegna di ${Pc} N. Quale tensione (N) sopporta il cavo?`],
  pl_s: [(m1, d1, m2, r) => `Momenti rispetto al fulcro: ${m1} · g · ${d1} = ${m2} · g · d (la g si semplifica), quindi d = ${m1} · ${d1} / ${m2} = <b>${r} m</b>`,
    (R, dR, dF, r) => `Momenti rispetto alla ruota: F · ${dF} = ${R} · ${dR}, quindi F = ${R} · ${dR} / ${dF} = <b>${r} N</b>`,
    (L, P, Pp, d, L2, sum, r) => `Momenti rispetto ad A (così ${sub("R", "A")} scompare): ${sub("R", "B")} · ${L} = ${Pp} · ${d} + ${P} · ${L2} = ${sum}, quindi ${sub("R", "B")} = ${sum} / ${L} = <b>${r} N</b>`,
    (L, P, b, Pp, s, si, c, h, Mw, r, mu) => `Momenti rispetto al piede (così ${FNS} e ${FA} scompaiono). Braccio di ${FNP}, cioè l’altezza del punto d’appoggio: ${L} · sin ${b}° = ${L} · ${si} = ${h} m. ${Pp ? "Bracci dei pesi (distanze orizzontali)" : "Braccio del peso (distanza orizzontale)"}: ${dec(L / 2)} · cos ${b}°${Pp ? ` e ${s} · cos ${b}°` : ""}, con cos ${b}° = ${c}. ${FNP} · ${h} = ${P} · ${dec(L / 2)} · ${c}${Pp ? ` + ${Pp} · ${s} · ${c}` : ""} = ${Mw}, quindi ${FNP} = ${Mw} / ${h} = <b>${r} N</b> (perché la scala non scivoli, al suolo serve ${MS} ≥ ${mu})`,
    (L, Pb, a, Pc, L2, Mw, s, r) => `Momenti rispetto alla cerniera (così la sua forza scompare). Del cavo fa girare solo la componente verticale, T · sin ${a}°, con braccio ${L} m: T · sin ${a}° · ${L} = ${Pb} · ${L2} + ${Pc} · ${L} = ${Mw}, quindi T = ${Mw} / (${s} · ${L}) = <b>${r} N</b>`],
  // ── Lavoro ed energia ──
  tr_q: [(F, dr) => `Una forza $\\vec F = ${tex(F)}$ N sposta un corpo di $\\Delta\\vec r = ${tex(dr)}$ m. Quale lavoro compie (J, con il segno)?`,
    (k, x) => `Quale lavoro (J) bisogna compiere per allungare di ${x} m, a partire dalla lunghezza a riposo, una molla con k = ${k} N/m?`,
    (F, v) => `Un’auto va a ${v} m/s costanti vincendo una resistenza di ${F} N. Quale potenza (W) sviluppa il motore?`,
    (F, d1, d2) => `Una forza vale ${F} N per i primi ${d1} m e poi diminuisce in modo lineare fino a 0 in altri ${d2} m. Quale lavoro compie (J)?`],
  tr_s: [(fx, fy, dx, dy, a, b, r) => `$L = \\vec F\\cdot\\Delta\\vec r$ = ${sub("F", "x")} · Δx + ${sub("F", "y")} · Δy = ${sn(fx)} · ${pn(dx)} + ${pn(fy)} · ${pn(dy)} = ${sn(a)} + ${pn(b)} = <b>${r} J</b>`,
    (k, x, r) => `L = ½ · k · x² = ½ · ${k} · ${x}² = <b>${r} J</b>`,
    (F, v, r) => `A velocità costante, la forza del motore è uguale alla resistenza: P = F · v = ${F} · ${v} = <b>${r} W</b>`,
    (F, d1, d2, a, b, r) => `Il lavoro è l’area sotto il grafico F-x: rettangolo, ${F} · ${d1} = ${a} J; triangolo, ½ · ${d2} · ${F} = ${b} J. In tutto: ${a} + ${b} = <b>${r} J</b>`],
  co_q: [(h1, h2) => `Un vagoncino delle montagne russe parte da fermo a ${h1} m di altezza. Senza attrito, quale velocità (m/s) ha ${h2 ? `a ${h2} m di altezza` : "quando arriva al livello del suolo"}? ${g98}`,
    (L) => `Un pendolo lungo ${L} m viene lasciato andare dalla posizione orizzontale. Quale velocità (m/s) ha quando passa per il punto più basso? ${g98}`,
    (k, x, m) => `Un blocco di ${m} kg comprime di ${x} m una molla di ${k} N/m su un tavolo senza attrito. Quando lo lasciamo andare, con quale velocità (m/s) parte?`,
    (R) => `Da quale altezza minima (m) bisogna lasciar andare un vagoncino perché passi in cima a un giro della morte di ${R} m di raggio (senza attrito)?`,
    (L, a) => `Un pendolo lungo ${L} m viene lasciato andare quando forma un angolo di ${a}° con la verticale. Quale velocità (m/s) ha quando passa per il punto più basso? ${g98}`,
    (m, h, k) => `Una palla di ${m} kg cade da ${h} m su una molla verticale di ${k} N/m. Di quanto la comprime al massimo (cm)? Trascura il tratto che la palla percorre mentre comprime la molla. ${g98}`],
  co_s: [(h1, h2, dh, r) => `Senza attrito, l’energia meccanica si conserva: mg · ${h1} = mg · ${h2} + ½mv² (la m si semplifica), quindi v = √(2g · (h₁ − h₂)) = √(2 · 9,8 · ${dh}) = <b>${r} m/s</b>`,
    (L, r) => `Dalla posizione orizzontale, il pendolo scende di h = ℓ = ${L} m: mgℓ = ½mv², quindi v = √(2gℓ) = √(2 · 9,8 · ${L}) = <b>${r} m/s</b>`,
    (k, x, e, m, r) => `L’energia elastica, ${sub("E", "p,e")} = ½kx² = ½ · ${k} · ${x}² = ${e} J, si trasforma in cinetica: ½mv² = ${e} J, quindi v = √(2 · ${e} / ${m}) = <b>${r} m/s</b>`,
    (R, R2, R5, r) => `In cima al giro (altezza 2R = ${R2} m), per la velocità minima vale v² = gR. Energia alla partenza = energia in cima: mgh = mg · ${R2} + ½mg · ${R}, quindi h = ${R2} + ${R5} = <b>${r} m</b> (cioè 2,5R)`,
    (L, a, c, h, r) => `Il pendolo scende di h = ℓ − ℓ · cos θ = ${L} · (1 − cos ${a}°) ${gl(c)} ${L} · (1 − ${c}) = ${h} m. Da mgh = ½mv² si ricava v = √(2gh) = √(2 · 9,8 · ${h}) = <b>${r} m/s</b>`,
    (m, h, e, k, x, r) => `L’energia potenziale che la palla perde, mgh = ${m} · 9,8 · ${h} = ${e} J, passa alla molla: ½kx² = ${e} J, quindi x = √(2 · ${e} / ${k}) = ${x} m = <b>${r} cm</b>`],
  ba_q: [(m, h, v) => `Una persona di ${m} kg parte da ferma sugli sci, scende per un dislivello di ${h} m e arriva in basso a ${v} m/s. Quanta energia meccanica (J) ha perso per attrito? ${g98}`,
    (m, v, F) => `Un’auto di ${m} kg che va a ${v} m/s frena con una forza di ${F} N. Quanto vale lo spazio di frenata (m)?`,
    (m, L, a, mu) => `Un blocco di ${m} kg parte da fermo e scende lungo un piano di ${L} m, inclinato di ${a}°, con ${MD} = ${mu}. Con quale velocità (m/s) arriva in basso? ${g98}`,
    (m, h, t, P) => `Una gru solleva ${m} kg a ${h} m di altezza in ${t} s e consuma ${P} W. Quanto vale il suo rendimento (%)? ${g98}`],
  ba_s: [(m, h, v, ep, ec, r) => `In alto: ${EP} = mgh = ${m} · 9,8 · ${h} = ${ep} J. In basso: ${EC} = ½mv² = ½ · ${m} · ${v}² = ${ec} J. Energia persa: ${ep} − ${ec} = <b>${r} J</b>`,
    (m, v, F, ec, r) => `Teorema dell’energia cinetica: −F · d = 0 − ½mv², quindi d = ½ · ${m} · ${v}² / ${F} = ${ec} / ${F} = <b>${r} m</b>`,
    (L, s, h, m, ep, mu, c, wr, ec, r) => `h = d · sin α = ${L} · ${s} = ${h} m; ${EP} = mgh = ${m} · 9,8 · ${h} = ${ep} J. ${LA} = −${MD} · mg · cos α · d = −${mu} · ${m} · 9,8 · ${c} · ${L} = −${wr} J. In basso: ${EC} = ${EP} + ${LA} = ${ep} − ${wr} = ${ec} J, quindi v = √(2 · ${EC}/m) = √(2 · ${ec} / ${m}) = <b>${r} m/s</b>`,
    (m, h, u, P, t, c, r) => `Energia utile: mgh = ${m} · 9,8 · ${h} = ${u} J. Energia consumata: P · t = ${P} · ${t} = ${c} J. η = ${u} / ${c} · 100% = <b>${r}%</b>`],
  // ── Termodinamica ──
  ca_q: [(m1, t1, m2, t2) => `Mescoliamo ${m1} g di acqua a ${t1} °C con ${m2} g di acqua a ${t2} °C. Quanto vale la temperatura di equilibrio (°C)?`,
    (m, t1, mw, t2, te) => `Mettiamo un pezzo di metallo di ${m} g a ${t1} °C in ${mw} g di acqua a ${t2} °C, e la temperatura di equilibrio è ${te} °C. Quanto vale il calore specifico del metallo (${CJ})? (${CA} = 4180 ${CJ})`,
    (L0, dT) => `La temperatura di una rotaia d’acciaio di ${L0} m aumenta di ${dT} °C. Di quanto si allunga la rotaia (mm)? (α = 1,2 · 10⁻⁵ K⁻¹)`,
    (m, t) => `Quanto ghiaccio (kg) a 0 °C serve per raffreddare ${m} kg di acqua da ${t} °C a 0 °C? (${CA} = 4180 ${CJ}; ${LF} = 334000 J/kg)`,
    (m, t1, t2) => `Quanto calore (kJ) serve per trasformare ${m} kg di ghiaccio a −${t1} °C in acqua a ${t2} °C? (${CG} = 2100 ${CJ}; ${CA} = 4180 ${CJ}; ${LF} = 334000 J/kg)`,
    (mh, mw, tw) => `Mettiamo un cubetto di ghiaccio di ${mh} g a 0 °C in ${mw} g di acqua a ${tw} °C. Quanto vale la temperatura di equilibrio (°C)? (${CA} = 4180 ${CJ}; ${LF} = 334000 J/kg)`],
  ca_s: [(m1, t1, m2, t2, s, M, r) => `In un sistema isolato, la somma dei calori scambiati è zero (ΣQ = 0): ${m1} · (${TE} − ${t1}) + ${m2} · (${TE} − ${t2}) = 0 (il calore specifico è lo stesso e si semplifica). Eliminiamo le parentesi: ${M} · ${TE} = ${m1} · ${t1} + ${m2} · ${t2} = ${s}, quindi ${TE} = ${s} / ${M} = <b>${r} °C</b>`,
    // Q esatto (3344 J, non 3340 J): altrimenti dopo il Q arrotondato ci sarebbe il risultato esatto 440
    (mw, te, q0, m, dt, r) => { const q = dec(+(num(mw) * 4180 * (num(te) - 20)).toPrecision(12));
      return `L’acqua assorbe Q = m · c · ΔT = ${mw} · 4180 · (${te} − 20) = ${q} J. Il metallo cede la stessa quantità di calore: ${m} · c · (100 − ${te}) = ${q}, quindi c = ${q} / (${m} · ${dt}) = <b>${r} ${CJ}</b>`; },
    (L0, dT, m, r) => `ΔL = α · L₀ · ΔT = 1,2 · 10⁻⁵ · ${L0} · ${dT} = ${m} m = <b>${r} mm</b>`,
    (m, t, q, r) => `L’acqua cede, in modulo, Q = m · c · ΔT = ${m} · 4180 · ${t} = ${q} J. Questo calore fonde il ghiaccio: Q = ${sub("m", "ghiaccio")} · ${LF}, quindi ${sub("m", "ghiaccio")} = ${q} / 334000 = <b>${r} kg</b>`,
    (m, t1, t2, q1, q2, q3, q, r) => `Tre tappe. Ghiaccio da −${t1} °C a 0 °C: Q₁ = ${m} · 2100 · ${t1} = ${q1} J. Fusione a 0 °C: Q₂ = m · ${LF} = ${m} · 334000 = ${q2} J. Acqua da 0 °C a ${t2} °C: Q₃ = ${m} · 4180 · ${t2} = ${q3} J. Totale: Q = Q₁ + Q₂ + Q₃ = ${q} J ${gl(r)} <b>${r} kJ</b>`,
    (mh, mw, tw, Lq, A, B, Btw, AB, n, r) => `In un sistema isolato, la somma dei calori scambiati è zero (ΣQ = 0). Il ghiaccio fonde: Q₁ = ${dec(mh / 1000)} · 334000 = ${Lq} J. L’acqua che si forma si riscalda da 0 °C a ${TE}: Q₂ = ${dec(mh / 1000)} · 4180 · ${TE} = ${A} · ${TE}. L’acqua del bicchiere si raffredda: Q₃ = ${dec(mw / 1000)} · 4180 · (${TE} − ${tw}) = ${B} · ${TE} − ${Btw}. Sommiamo: ${Lq} + ${AB} · ${TE} − ${Btw} = 0, quindi ${TE} = ${n} / ${AB} = <b>${r} °C</b> (tra 0 e ${tw} °C)`],
  // Primo principio con la convenzione delle lezioni: ΔU = Q − L, L = p · ΔV = lavoro compiuto DAL gas.
  // Il codice passa W = −L (lavoro compiuto SUL gas): qui il segno si inverte.
  pp_q: [(Q, P, v1, v2) => `Un gas riceve ${Q} J di calore e si espande a ${P} Pa costanti da ${v1} L a ${v2} L. Quanto vale ΔU (J, con il segno)?`,
    (Q) => `Un gas in un recipiente rigido riceve ${Q} J di calore. Quanto vale ΔU (J, con il segno)?`,
    (P, v1, v2, Q) => `Un gas si comprime a ${P} Pa costanti da ${v1} L a ${v2} L e cede ${Q} J di calore. Quanto vale ΔU (J, con il segno)?`,
    (W) => `In una compressione adiabatica si compie sul gas un lavoro di ${W} J. Quanto vale ΔU (J, con il segno)?`,
    (W, exp) => exp ? `Un gas ideale si espande a temperatura costante e compie sull’ambiente un lavoro di ${W} J. Quale calore Q scambia (J, con il segno)?`
      : `Un gas ideale si comprime a temperatura costante; su di esso si compie un lavoro di ${W} J. Quale calore Q scambia (J, con il segno)?`,
    (p1, p2, v1, v2) => `Un gas percorre il ciclo A (${v1} L; ${p1} · 10⁵ Pa) → B (${v2} L; ${p1} · 10⁵ Pa) → C (${v2} L; ${p2} · 10⁵ Pa) → D (${v1} L; ${p2} · 10⁵ Pa) → A. Quale lavoro netto (J) compie il gas in ogni ciclo?`],
  pp_s: [(Q, P, v1, v2, dv, W, r) => { const L = senzaMeno(W);
      return `Riceve calore: Q = +${Q} J. Si espande: ΔV = ${v2} − ${v1} = ${dv} L = ${dv} · 10⁻³ m³; L = p · ΔV = ${P} · ${dv} · 10⁻³ = +${L} J (lavoro compiuto dal gas). ΔU = Q − L = ${Q} − ${L} = <b>${r} J</b>`; },
    (r) => `Trasformazione isocora (recipiente rigido): ΔV = 0, quindi L = 0 e ΔU = Q = <b>${r} J</b>`,
    (P, v1, v2, dv, W, Q, r) => `Si comprime: ΔV = ${v2} − ${v1} = −${dv} L = −${dv} · 10⁻³ m³; L = p · ΔV = ${P} · (−${dv} · 10⁻³) = −${W} J (il lavoro si compie sul gas). Cede calore: Q = −${Q} J. ΔU = Q − L = −${Q} − (−${W}) = <b>${r} J</b>`,
    (r) => `Trasformazione adiabatica: Q = 0. Il lavoro si compie sul gas, quindi L = −${r} J. ΔU = Q − L = 0 − (−${r}) = <b>${r} J</b>`,
    (W, exp) => exp ? `Trasformazione isoterma (gas ideale): ΔU = 0. Il gas compie lavoro: L = +${W} J. Da ΔU = Q − L = 0 si ricava Q = L = <b>+${W} J</b> (riceve questo calore e lo trasforma tutto in lavoro)`
      : `Trasformazione isoterma (gas ideale): ΔU = 0. Il lavoro si compie sul gas: L = −${W} J. Da ΔU = Q − L = 0 si ricava Q = L = <b>−${W} J</b> (cede questo calore)`,
    (p1, p2, v1, v2, dv, wab, wcd, w, r) => `AB, espansione: ${sub("L", "AB")} = ${p1} · 10⁵ · ${dv} · 10⁻³ = +${nf(wab)} J. BC e DA, volume costante: L = 0. CD, compressione: ${sub("L", "CD")} = ${p2} · 10⁵ · (−${dv} · 10⁻³) = −${nf(wcd)} J. Lavoro netto del gas: ${nf(wab)} − ${nf(wcd)} = <b>${dec(r)} J</b> per ogni ciclo (è l’area del rettangolo nel diagramma p-V, (${p1} − ${p2}) · 10⁵ · ${dv} · 10⁻³)`],
  mq_q: [(tc, tf) => `Quanto vale il rendimento massimo (%) di una macchina termica che lavora tra ${tc} °C e ${tf} °C?`,
    (qc, qf) => `Un motore riceve ${qc} J di calore per ciclo e ne cede ${qf} J. Quanto vale il suo rendimento (%)?`,
    (qf, w) => `Un frigorifero toglie ${qf} J dall’interno per ogni ${w} J di energia elettrica. Quanto vale il suo COP?`,
    (cop, w) => `Una pompa di calore con COP = ${cop} consuma ${w} J di energia elettrica. Quanto calore (J) porta in casa?`,
    (eta, w) => `Un motore con un rendimento ${del(eta)} compie un lavoro di ${w} J per ciclo. Quanto calore (J) cede alla sorgente fredda in ogni ciclo?`],
  mq_s: [(tc, tf, Tc, Tf, r) => `In kelvin: ${TC} ≈ ${tc} + 273 = ${Tc} K; ${TF} ≈ ${tf} + 273 = ${Tf} K. ${sub("η", "max")} = 1 − ${TF}/${TC} = 1 − ${Tf} / ${Tc} = <b>${r}%</b>`,
    (qc, qf, w, r) => `|L| = |${QC}| − |${QF}| = ${qc} − ${qf} = ${w} J; η = |L|/|${QC}| = ${w} / ${qc} · 100% = <b>${r}%</b>`,
    (qf, w, r) => `COP = |${QF}|/|L| = ${qf} / ${w} = <b>${r}</b>`,
    (cop, w, r) => `COP = |${QC}|/|L|, quindi |${QC}| = COP · |L| = ${cop} · ${w} = <b>${r} J</b>`,
    (eta, w, qc, qf) => `η = |L|/|${QC}|, quindi |${QC}| = ${w} / ${dec(eta / 100)} = ${qc} J assorbiti. Quello che entra è uguale a quello che esce: |${QF}| = |${QC}| − |L| = ${qc} − ${w} = <b>${qf} J</b>`],
});
// Soluzioni: se a sinistra di «=» (dopo l’ultima punteggiatura, «quindi» o uguale) c’è un valore arrotondato, allora «≈»: 3 · 33,3 ≈ 100
const tondo = f => (...a) => { let s = f(...a), t; const re = new RegExp(`(${MK}(?:(?![.;:,] | e | quindi | \\([a-zà-ù])[^=≈${UG}])*)=`, "g"); while ((t = s.replace(re, `$1${UG}`)) !== s) s = t; return s; };
for (const k of Object.keys(S)) if (/_s\d?$/.test(k)) S[k] = Array.isArray(S[k]) ? S[k].map(tondo) : tondo(S[k]);
// ── Ultimo ritocco dell’esercizio intero (gen/fis11.js chiama S.fis11.post dopo gli arrotondamenti) ──
// IT.tidy: 12.500 e U+00A0 davanti a m, s, kg, N, J, °C…; UNIT: quello che lì manca; PI: 3π/2 rad;
// ESP: unità dopo una potenza (10⁵ Pa); DOLL: unità dopo una formula ($…$ m).
const UNIT = /(\d(?:<\/b>)?) (?=(?:rad|gir[oi]|denti|volte|t·m)(?![\p{L}\d]))/gu;
const PI = /(π(?:\/\d)?) (?=rad(?![\p{L}\d]))/gu;
const ESP = /([⁰¹²³⁴⁵⁶⁷⁸⁹]) (?=(?:m[²³]?|Pa|K)(?![\p{L}\d²³]))/gu;
const DOLL = /(\S\$) (?=(?:m|N)(?![\p{L}\d]))/gu;
const fx = s => IT.tidy(s.split(UG).join("≈")).replace(UNIT, "$1\u00a0").replace(PI, "$1\u00a0").replace(ESP, "$1\u00a0").replace(DOLL, "$1\u00a0");
// altri modi di scrivere l’unità che compare nella soluzione, oltre a quelli che il motore riconosce da solo
const SAME = { "rad/s": ["s⁻¹", "s-1", "s^-1", "radianti al secondo"], "rad/s²": ["s⁻²", "s-2", "s^-2", "radianti al secondo quadrato"],
  "kg·m/s": ["N·s", "Ns", "newton secondo", "newton per secondo"], giri: ["giro", "giri"], giro: ["giro", "giri"], "N·m": ["Nm", "newton metro", "newton per metro"], J: ["Nm", "N·m"], W: ["J/s"],
  N: ["kg·m/s²", "kg·m/s2", "kg·m/s^2"], "m/s²": ["N/kg"], "J/(kg·K)": ["J/(kg·°C)", "J/kg/K", "J/kg·K", "J/(kg K)"] };
// Un valore già scritto con «≈» (7,07) che gen/fis11.js non ha segnato: il conto che lo usa va con «≈», non con «=» (8 / 7,07)
const usati = it => {
  const dati = new Set(String(it.q).match(/\d[\d.,]*\d|\d/g)), cifre = n => n.replace(/[.,]/g, "").replace(/^0+/, "").length;
  const R = new Set([...it.sol.matchAll(/[≈\u2061] (?:<b>)?−?(\d[\d.,]*\d)/g)].map(m => m[1]).filter(n => n.includes(",") && cifre(n) >= 3 && !dati.has(n)));
  return R.size ? it.sol.replace(/=(?=\s*([\d.,·/+−()√²\s±]*))/g, (m, c) => /[·/+±²√]| − /.test(c) && (c.match(/\d[\d.,]*\d/g) || []).some(n => R.has(n)) ? "≈" : m) : it.sol;
};
S.post = it => {
  if (typeof it.sol === "string") it.sol = usati(it);
  if (!it.opts && !it.fields) {
    const u = SAME[(/<b>[^<]*?\d ?([^<\d]*)<\/b>/.exec(it.sol) || [])[1]] || [];
    if (u.length) it.unit = [].concat(it.unit || [], u);
  }
  for (const k of ["q", "sol", "hint", "ansHtml"]) if (typeof it[k] === "string") it[k] = fx(it[k]);
  if (Array.isArray(it.opts)) it.opts = it.opts.map(fx);
  (it.fields || []).forEach(f => { for (const k of ["label", "ansHtml"]) if (typeof f[k] === "string") f[k] = fx(f[k]); });
  return it;
};
})();
