/* WikiAula — testi e banche di gen/fq10.js (Fisica e Chimica, 2ª superiore), in italiano.
   Simboli come nelle lezioni: vettori (4; −3), sin, cos, tan; F_tot = risultante, F_p, F_N, F_a, F_c, a_c, T; p = F/S, p_atm; F_A = spinta di Archimede;
   L (lavoro), P, η; E_c, E_p; λ_f, λ_v (calori latenti); λ = v/f; n, M, N_A, c (mol/L), pV = nRT; E_a, ΔH, [A]. kWh a 0,30 €. Passaggi in «noi».
   Niente IT.wrap(S): fin (gen/fq10.js) cerca i numeri nella soluzione prima di arrotondare; spazi unificatori,
   punto delle migliaia e % li mette S.post, in fondo al file. */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const { il, cap } = IT;
const S = G.fq10 = G.fq10 || {};
const par = s => String(s).startsWith("−") ? `(${s})` : s;      // (−3)² e non −3²
const eqS = s => s === "0,5" ? "=" : "≈";                        // sin 30° = 0,5, ma sin 45° ≈ 0,707
const uno = n => String(n).replace(/\u2063/g, "") === "1";       // U+2063: segno di gen/fq10.js per i valori arrotondati
const conc = (n, sing, plur) => uno(n) ? sing : plur;            // 1 mol contiene, 2 mol contengono, 0,5 mol contengono
const lo = n => il(n, { g: "m" }), dello = n => il(n, { g: "m", p: "di" });          // elementi, composti, combustibili: tutti maschili
const IlN = n => cap(il(String(n).replace(/\u2063/g, "")).replace(/[\d.,]+$/, "")) + n;       // Il 24,6 · L’8,2 · L’11
const liqF = n => /^acqua/.test(n) ? "f" : "m";                  // liquidi: femminile solo l’acqua
const di = x => x.replace(/^la /, "della ").replace(/^l’/, "dell’").replace(/^il /, "del ");   // «la forza» → «della forza»
const CC = n => `${n} ${n === 1 ? "atomo" : "atomi"} di carbonio`;
const EL = n => `${n} ${n === 1 ? "elettrone" : "elettroni"}`;
const COP = n => `${n} ${n === 1 ? "coppia" : "coppie"}`;
const EW = s => s > 0 ? "est" : "ovest", NS = s => s > 0 ? "nord" : "sud";
const [FT, FP, FN, FA, FC, ARCH] = ["tot", "p", "N", "a", "c", "A"].map(x => `F<sub>${x}</sub>`);
const FTx = "F<sub>tot,x</sub>", FTy = "F<sub>tot,y</sub>", FPP = "F<sub>p∥</sub>";
const NA = "N<sub>A</sub>", LF = "λ<sub>f</sub>", LV = "λ<sub>v</sub>", CG = "c<sub>ghiaccio</sub>", CA = "c<sub>acqua</sub>";
const EC = "E<sub>c</sub>", EP = "E<sub>p</sub>", EA = "E<sub>a</sub>", LU = "L<sub>utile</sub>", ECON = "E<sub>consumata</sub>", LA = "L<sub>attrito</sub>";
const ALTO = "Scegliamo come verso positivo quello verso l’alto";
Object.assign(S, {
  // ── Vettori ──
  ve_q: (x, y) => `Un vettore ha componenti (${x}; ${y}). Calcola il suo modulo.`,
  ve_s: (x, y, r) => `|v| = √(${par(x)}² + ${par(y)}²) = <b>${r}</b>`,
  ve_q2: (v, a, c, s) => `Un vettore di modulo ${v} forma un angolo di ${a}° con l’asse x. Calcola le sue componenti (cos ${a}° ${eqS(c)} ${c}; sin ${a}° ${eqS(s)} ${s}).`,
  ve_f: ["Componente x", "Componente y"],
  ve_s2: (v, a, c, s, x, y) => `v<sub>x</sub> = ${v} · cos ${a}° = ${v} · ${c} = <b>${x}</b>; v<sub>y</sub> = ${v} · sin ${a}° = ${v} · ${s} = <b>${y}</b>`,
  ve_q3: (a, b) => `Somma i vettori a = (${a.join("; ")}) e b = (${b.join("; ")}).`,
  ve_s3: (a, b, x, y) => `Sommiamo componente per componente: a + b = (${a[0]} + ${par(b[0])}; ${a[1]} + ${par(b[1])}) = (<b>${x}</b>; <b>${y}</b>).`,
  ve_f3: ["Componente x", "Componente y"],
  ve_ctx: [["Una nave percorre", "km"], ["Un’escursionista percorre", "km"], ["Un drone percorre", "m"], ["Una formica percorre", "cm"]],
  ve_q4: (c, u, p, sx, q, sy, xf) => { const h = `${p} ${u} verso ${EW(sx)}`, v = `${q} ${u} verso ${NS(sy)}`;
    return `${c} ${xf ? h : v} e poi ${xf ? v : h}. Con l’est come x positivo e il nord come y positivo, scrivi il suo spostamento come vettore (x; y) e calcola il suo modulo (${u}).`; },
  ve_f4: ["Componente x", "Componente y", "Modulo"],
  ve_s4: (x, y, r, u, sx, sy) => `Verso ${EW(sx)}, x = ${x}; verso ${NS(sy)}, y = ${y} (${sx < 0 && sy < 0 ? "ovest e sud hanno il segno meno" : sx < 0 ? "l’ovest ha il segno meno" : sy < 0 ? "il sud ha il segno meno" : "tutti e due i versi sono positivi"}). Δr = (<b>${x}</b>; <b>${y}</b>) ${u}; |Δr| = √(${par(x)}² + ${par(y)}²) = √${r * r} = <b>${r} ${u}</b>`,
  ve_q5: (x, y) => `Quale angolo (in gradi) forma con l’asse x il vettore (${x}; ${y})? (Usa SHIFT tan sulla calcolatrice, in modalità DEG.)`,
  ve_s5: (x, y, t, a, ex) => `tan α = v<sub>y</sub> / v<sub>x</sub> = ${y} / ${x} ${ex ? "=" : "≈"} ${t}; con la calcolatrice, SHIFT tan ${t} = ${a}°, quindi α = <b>${a}°</b>`,

  // ── Forze: risultante, molla, equilibrio ──
  re_q: [(a, b) => `Due forze di ${a} N e ${b} N agiscono nella stessa direzione e nello stesso verso. Quanto vale la risultante (N)?`,
    (a, b) => `Due forze di ${a} N e ${b} N agiscono nella stessa direzione, ma in versi opposti. Quanto vale la risultante (N)?`,
    (a, b) => `Due forze di ${a} N e ${b} N sono perpendicolari. Quanto vale la risultante (N)?`,
    (a, b) => `Una forza di ${a} N è orizzontale e un’altra, di ${b} N, forma un angolo di 60° con la prima. Quanto vale la risultante (N)? (cos 60° = 0,5; sin 60° ≈ 0,866)`,
    (k, cm) => `Una molla di costante k = ${k} N/m si allunga di ${cm} cm. Quale forza esercita (N)?`,
    (k, F) => `Una molla di costante k = ${k} N/m sostiene un peso di ${F} N. Di quanti centimetri si allunga?`,
    (F, cm) => `Una molla si allunga di ${cm} cm quando le appendiamo un peso di ${F} N. Qual è la sua costante (N/m)?`,
    (P, al, s) => `Un quadro che pesa ${P} N è appeso a due funi simmetriche che formano un angolo di ${al}° con l’orizzontale (sin ${al}° ${eqS(s)} ${s}). Quale tensione sopporta ogni fune (N)?`],
  re_s: [(a, b, r) => `${FT} = ${a} + ${b} = <b>${r} N</b>`, (a, b, r) => `${FT} = |${a} − ${b}| = <b>${r} N</b>${r ? ", nel verso della maggiore" : ": si annullano"}`, (a, b, r) => `${FT} = √(${a}² + ${b}²) = <b>${r} N</b>`,
    (a, b, rx, ry, r) => `Per componenti: ${FTx} = ${a} + ${b} · cos 60° = ${a} + ${b} · 0,5 = ${rx} N; ${FTy} = 0 + ${b} · sin 60° = ${b} · 0,866 = ${ry} N; ${FT} = √(${rx}² + ${ry}²) = <b>${r} N</b>`,
    (k, cm, m, F) => `L’allungamento, in metri: Δl = ${cm} cm = ${m} m. F = k Δl = ${k} · ${m} = <b>${F} N</b>`,
    (k, F, m, cm) => `F = k Δl: ${F} = ${k} · Δl, quindi Δl = ${F} / ${k} = ${m} m = <b>${cm} cm</b>`,
    (F, cm, m, k) => `Δl = ${cm} cm = ${m} m. k = F / Δl = ${F} / ${m} = <b>${k} N/m</b>`,
    (P, al, s, s2, t) => `Le componenti orizzontali, T cos ${al}°, sono uguali e opposte: si annullano. Quelle verticali, T sin ${al}° (l’angolo è misurato dall’orizzontale), sostengono il peso: 2 T sin ${al}° = ${P}, cioè ${s2 === "1" ? `2 · T · 0,5 = ${P}, quindi T = <b>${t} N</b>` : `${s2} T = ${P}, quindi T = ${P} / ${s2} = <b>${t} N</b>`}${+al < 30 ? " (funi quasi orizzontali: la tensione è molto maggiore del peso)" : ""}`],

  // ── Moto ──
  en_q: [(d, v1, v2) => `Due auto partono nello stesso istante da due città distanti ${d} km, una verso l’altra, a ${v1} km/h e ${v2} km/h. Dopo quante ore si incontrano e a quanti km dalla città della prima?`,
    (h, v1, v2) => `Una ciclista parte a ${v1} km/h. Dopo ${h} h, dallo stesso punto e sulla stessa strada, parte una moto a ${v2} km/h. Quante ore impiega la moto a raggiungerla, contando da quando parte la moto, e a quanti km dal punto di partenza la raggiunge?`],
  en_f: ["Tempo (h)", "Posizione (km)"],
  en_s: [(d, v1, v2, s, r, x) => `Origine nella prima città: x₁ = ${v1}t; x₂ = ${d} − ${v2}t. Uguagliamo: ${v1}t = ${d} − ${v2}t; portiamo ${v2}t al primo membro, cambiando segno: ${s}t = ${d}, quindi t = ${d} / ${s} = <b>${r} h</b>. Posizione: x = ${v1} · ${r} = <b>${x} km</b> dalla prima città.`,
    (h, v1, v2, p, dv, tc, r, x) => `Il cronometro parte insieme alla ciclista: x<sub>c</sub> = ${v1}t. La moto è in marcia da t − ${h} ore: x<sub>m</sub> = ${v2}(t − ${h}). Uguagliamo: ${v1}t = ${v2}t − ${p}; portiamo ${v2}t al primo membro, cambiando segno: ${dv}t = −${p}, quindi t = ${tc} h. La moto è in marcia da ${tc} − ${h} = <b>${r} h</b>. Posizione: x = ${v1} · ${tc} = <b>${x} km</b>.`],
  dz_q: [(a, d1, b, d2, t) => `Cammini per ${a} m verso ${d1} e poi per ${b} m verso ${d2}; in tutto impieghi ${t} s. Qual è la tua velocità scalare media? E il modulo della tua velocità media? (m/s)`,
    (D, t) => `Vai dal fornaio, a ${D} m da casa, e torni per la stessa strada; in tutto impieghi ${t} s. Qual è la tua velocità scalare media? E il modulo della tua velocità media? (m/s)`,
    (x0, v, t) => `Un corpo in MRU passa per x₀ = ${x0} m con una velocità di ${v} m/s. In quale posizione (m) si trova ${t} s dopo?`,
    (x1, x2, t1, t2) => `In un grafico posizione-tempo, un corpo in MRU si trova in x = ${x1} m all’istante t = ${t1} s e in x = ${x2} m all’istante t = ${t2} s. Qual è la sua velocità (m/s, con il segno)?`],
  dz_f: ["Velocità scalare media (m/s)", "Velocità media, modulo (m/s)"],
  dz_s: [(a, b, s, t, rs, c, rv) => `Distanza percorsa: s = ${a} + ${b} = ${s} m; velocità scalare media = ${s} / ${t} = <b>${rs} m/s</b>. I due tratti sono perpendicolari: lo spostamento misura |Δr| = √(${a}² + ${b}²) = ${c} m (Pitagora, come con i vettori); |v<sub>m</sub>| = ${c} / ${t} = <b>${rv} m/s</b>.`,
    (D, s, t, rs) => `Distanza percorsa: s = 2 · ${D} = ${s} m; velocità scalare media = ${s} / ${t} = <b>${rs} m/s</b>. Alla fine torni al punto di partenza: lo spostamento è zero e anche la velocità media, <b>0 m/s</b>.`,
    (x0, v, t, vt, x) => `x = x₀ + v t = ${x0} + ${par(v)} · ${t} = ${x0} + ${par(vt)} = <b>${x} m</b>`,
    (x1, x2, t1, t2, dx, dt, v) => `La pendenza della retta è la velocità: v = (${x2} − ${x1}) / (${t2} − ${t1}) = ${dx} / ${dt} = <b>${v} m/s</b>${v.startsWith("−") ? " (la retta scende: il corpo si muove nel verso negativo)" : ""}.`],
  vt_q: [v => `Si lancia una palla verso l’alto a ${v} m/s. Quale altezza massima raggiunge (m)? (g = 9,8 m/s²)`,
    v => `Si lancia una palla verso l’alto a ${v} m/s. Quanto tempo impiega ad arrivare nel punto più alto (s)? (g = 9,8 m/s²)`,
    h => `Si lascia cadere una pietra da ${h} m di altezza. Quanto tempo impiega ad arrivare a terra (s)? (g = 9,8 m/s²)`,
    h => `Con quale velocità (m/s) bisogna lanciare un oggetto verso l’alto perché salga di ${h} m? (g = 9,8 m/s²)`],
  vt_s: [(v, t, r, ex) => `${ALTO}. Nel punto più alto v = 0: 0 = ${v} − 9,8 t, quindi t = ${v} / 9,8 ${ex ? "=" : "≈"} ${t} s. Altezza: y = v₀ t − 4,9 t² = ${v} · ${t} − 4,9 · ${t}² ${ex ? "=" : "≈"} <b>${r} m</b>`,
    (v, r) => `${ALTO}. Nel punto più alto v = 0: 0 = ${v} − 9,8 t; portiamo 9,8 t al primo membro, cambiando segno: 9,8 t = ${v}, quindi t = ${v} / 9,8 = <b>${r} s</b>`,
    (h, t2, r) => `${ALTO}, con l’origine a terra: y₀ = ${h} m, v₀ = 0. La pietra arriva a terra quando y = 0: 0 = ${h} − 4,9 t², quindi 4,9 t² = ${h}, t² = ${h} / 4,9 = ${t2} e t = √${t2} = <b>${r} s</b>`,
    (h, v2, r) => `Nel punto più alto v = 0; con a = −9,8 m/s² e Δy = ${h} m: v² − v₀² = 2 a Δy, 0 − v₀² = 2 · (−9,8) · ${h}, cioè v₀² = 19,6 · ${h} = ${v2}, quindi v₀ = √${v2} = <b>${r} m/s</b>`],
  mc_q: [T => `Una giostra compie un giro ogni ${T} s. Qual è la sua velocità angolare (rad/s)?`,
    (w, R) => `Una ruota di raggio ${R} m gira a ${w} rad/s. Quale velocità lineare (m/s) ha un punto del bordo?`,
    rpm => `Un disco gira a ${rpm} giri/min. Qual è la sua velocità angolare (rad/s)?`,
    (v, R) => `Un’auto percorre una curva di raggio ${R} m a ${v} m/s. Qual è la sua accelerazione centripeta (m/s²)?`,
    f => `Un ventilatore gira con una frequenza di ${f} Hz. Qual è il suo periodo (s)?`],
  mc_s: [(T, r) => `ω = 2π / T = 2π / ${T} = <b>${r} rad/s</b>`, (w, R, r) => `v = ω · R = ${w} · ${R} = <b>${r} m/s</b>`,
    (rpm, f, r) => `Prima la frequenza in hertz: f = ${rpm} / 60 = ${f} Hz. Poi ω = 2π f = 2π · ${f} = <b>${r} rad/s</b>`, (v, R, r) => `a<sub>c</sub> = v² / R = ${v}² / ${R} = <b>${r} m/s²</b>`, (f, r) => `T = 1 / f = 1 / ${f} = <b>${r} s</b>`],

  // ── Dinamica ──
  nw_q: [(m, f1, f2) => `Due funi tirano una slitta di ${m} kg sul ghiaccio (senza attrito): una con ${f1} N verso est, l’altra con ${f2} N verso nord. Quanto vale la forza risultante (N)? E l’accelerazione (m/s²)?`,
    (v, t, m) => `Un’auto a ${v} km/h urta un ostacolo e si ferma in ${t} s. Quale forza media (N) deve esercitare la cintura di sicurezza su un passeggero di ${m} kg per fermarlo insieme all’auto?`,
    (nm, m, E) => `${nm} ha una massa di ${m} kg e decolla in verticale con una spinta di ${E} N. Quale accelerazione ha (m/s²)? (g = 9,8 m/s²)`,
    (ma, mb, F) => `Una pattinatrice di ${ma} kg spinge un compagno di ${mb} kg con ${F} N. Quale accelerazione acquista ciascuno dei due (m/s²)?`,
    (P, as, g) => `Un robot esploratore pesa ${P} N sulla Terra (g = 9,8 m/s²). Quanto peserà ${as} (g = ${g} m/s²)? (N)`],
  nw_f: ["Risultante (N)", "Accelerazione (m/s²)", "Lei (m/s²)", "Lui (m/s²)"],
  nw_s: [(f1, f2, F, m, a) => `Le forze sono perpendicolari: si sommano come vettori, con Pitagora: ${FT} = √(${f1}² + ${f2}²) = <b>${F} N</b>. Seconda legge, ${FT} = m a: a = ${F} / ${m} = <b>${a} m/s²</b>, nella direzione della risultante (non in quella di una delle due funi).`,
    (v, vs, t, a, m, F, n) => `${v} km/h = ${v} / 3,6 = ${vs} m/s. Accelerazione (in modulo): a = ${vs} / ${t} = ${a} m/s². Forza: F = m a = ${m} · ${a} = <b>${F} N</b>, circa ${n} volte il suo peso: senza cintura nessuno riesce a reggersi con le mani.`,
    (m, E, P, s, a) => `Forze: la spinta, ${E} N verso l’alto, e il peso, ${FP} = m g = ${m} · 9,8 = ${P} N verso il basso. Risultante: ${FT} = ${E} − ${P} = ${s} N, verso l’alto. a = ${FT} / m = ${s} / ${m} = <b>${a} m/s²</b>`,
    (ma, mb, F, aa, ab) => `Per la terza legge, tutti e due ricevono ${F} N (in versi opposti). Lei: a = ${F} / ${ma} = <b>${aa} m/s²</b>; lui: a = ${F} / ${mb} = <b>${ab} m/s²</b>. Forze uguali, accelerazioni diverse: chi ha meno massa accelera di più.`,
    (P, m, as, g, r) => `La massa non cambia: m = ${FP} / g = ${P} / 9,8 = ${m} kg. ${cap(as)}: ${FP} = m g = ${m} · ${g} = <b>${r} N</b>.`],
  di_q: [(m, F, mu) => `Trascini una cassa di ${m} kg con una forza orizzontale di ${F} N; μ = ${mu}. Quale accelerazione acquista la cassa (m/s²)? (g = 9,8)`,
    a => `Un corpo scivola senza attrito lungo un piano inclinato di ${a}°. Quale accelerazione ha (m/s²)? (g = 9,8)`,
    (m1, m2) => `Due masse di ${m1} kg e ${m2} kg sono appese ai due capi del filo di una carrucola (macchina di Atwood). Quale accelerazione ha il sistema (m/s²)? (g = 9,8)`,
    (m, a) => `Una persona di ${m} kg sale in un ascensore che accelera verso l’alto a ${a} m/s². Quanto vale la forza normale (N)? (g = 9,8)`,
    (m, mu) => `Una cassa di ${m} kg è appoggiata sul pavimento; μ = ${mu}. Quanto vale la forza d’attrito quando la trasciniamo (N)? (g = 9,8)`,
    (m, al, mu, s, co) => `Un blocco di ${m} kg scende scivolando lungo un piano inclinato di ${al}° con μ = ${mu} (sin ${al}° ${s === "0,5" || s === "0,6" ? "=" : "≈"} ${s}; cos ${al}° ${co === "0,8" ? "=" : "≈"} ${co}). Quale accelerazione ha (m/s²)? (g = 9,8)`,
    (m, R, v) => `Un’auto di ${m} kg percorre una curva piana di raggio ${R} m a ${v} m/s. Quale coefficiente d’attrito μ le serve, come minimo, per non uscire di strada? (g = 9,8)`],
  di_s: [(m, F, mu, fr, r) => `Asse verticale: ${FN} = ${FP} = ${m} · 9,8. Attrito: ${FA} = ${mu} · ${m} · 9,8 = ${fr} N. Asse orizzontale: ${F} − ${fr} = ${m} a, quindi a = (${F} − ${fr}) / ${m} = <b>${r} m/s²</b>`,
    (a, r) => `Senza attrito, l’unica forza lungo il piano è ${FPP} = m g sin ${a}°: m a = m g sin ${a}°, la massa si semplifica e a = 9,8 · sin ${a}° = <b>${r} m/s²</b>`,
    (m1, m2, p1, p2, dp, ms, r) => `Un’equazione per ogni corpo. Blocco di ${m1} kg (scende): ${p1} − T = ${m1} a. Blocco di ${m2} kg (sale): T − ${p2} = ${m2} a. Sommando, la T sparisce (in un’equazione si sottrae e nell’altra si somma): ${dp} = ${ms} a, quindi a = ${dp} / ${ms} = <b>${r} m/s²</b>`,
    (m, a, mg, ma, r) => `${ALTO}: ${FN} − m g = m a, cioè ${FN} − ${mg} = ${m} · ${a} = ${ma}, quindi ${FN} = ${mg} + ${ma} = <b>${r} N</b> (la bilancia segnerebbe più che da fermi)`,
    (m, mu, r) => `Sul pavimento orizzontale, ${FN} = m g. ${FA} = μ ${FN} = ${mu} · ${m} · 9,8 = <b>${r} N</b>`,
    (m, P, al, s, Pp, co, N, mu, Fr, net, r) => `${FP} = ${m} · 9,8 = ${P} N. Lungo il piano: ${FPP} = ${FP} sin ${al}° = ${P} · ${s} = ${Pp} N. Forza normale: ${FN} = ${FP} cos ${al}° = ${P} · ${co} = ${N} N; attrito (lungo il piano, verso l’alto): ${FA} = ${mu} · ${N} = ${Fr} N. Accelerazione: a = (${Pp} − ${Fr}) / ${m} = ${net} / ${m} = <b>${r} m/s²</b>`,
    (m, v, R, Fc, mg, r, x) => `Forza centripeta necessaria: ${FC} = m v² / R = ${m} · ${v}² / ${R} = ${Fc} N. La fornisce l’attrito, al massimo μ m g = μ · ${mg}: μ ≥ ${Fc} / ${mg} = <b>${r}</b>${x > 0.8 ? " (più dell’asfalto asciutto, 0,8: uscirebbe di strada)" : x > 0.5 ? " (sull’asfalto asciutto va bene; con la pioggia, 0,5, uscirebbe di strada)" : " (basta anche l’asfalto bagnato, 0,5)"}`],
  gv_q: [k => `Quanto vale g (m/s²) a un’altezza di ${k} ${k === 1 ? "raggio terrestre" : "raggi terrestri"} sopra la superficie? (g₀ = 9,8 m/s²)`,
    (a, b) => `Un pianeta ha una massa pari a ${a} volte quella della Terra e un raggio pari a ${b} volte quello terrestre. Quanto vale g sulla sua superficie (m/s²)? (g₀ = 9,8)`,
    (m1, m2, d) => `Calcola la forza gravitazionale tra due masse di ${m1} kg e ${m2} kg distanti ${d} m. È così piccola che si esprime in nanonewton: scrivi il risultato in nN (1 nN = 10⁻⁹ N). (G = 6,67 · 10⁻¹¹ N·m²/kg²)`,
    (nm, r) => `${nm} si trova, in media, a ${r} UA dal Sole. Quanti anni impiega a compiere un giro? (Terza legge di Keplero: T² = r³, con T in anni e r in UA.)`,
    t => `Un asteroide impiega ${t} anni a compiere un giro intorno al Sole. A quante UA si trova, in media? (T² = r³, con T in anni e r in UA.)`],
  gv_s: [(k, r) => `La distanza dal centro è R + ${k}R = ${k + 1}R, ${k + 1} volte maggiore, quindi g si divide per ${k + 1}² = ${(k + 1) ** 2}: g = 9,8 / ${(k + 1) ** 2} = <b>${r} m/s²</b>`,
    (a, b, b2, r) => `g = G M / R²: se la massa è ${a} volte quella della Terra, g si moltiplica per ${a}; se il raggio è ${b} volte quello terrestre, g si divide per ${b}² = ${b2}. g = 9,8 · ${a} / ${b2} = <b>${r} m/s²</b>`,
    (m1, m2, d, p, f, r) => `F = G m₁ m₂ / r² = 6,67 · 10⁻¹¹ · ${m1} · ${m2} / ${d}². Prima i numeri: ${m1} · ${m2} / ${d}² = ${p} e 6,67 · ${p} = ${f}; così F = ${f} · 10⁻¹¹ N. Per passare ai nN dividiamo per 10⁻⁹: 10⁻¹¹ / 10⁻⁹ = 10⁻², e F = ${f} · 10⁻² = <b>${r} nN</b>`,
    (r, r3, t, d) => `T² = r³ = ${r}³ = ${r3}, quindi T = √${r3} = <b>${t} anni</b> (circa ${d} giorni).`,
    (t, t2, r) => `r³ = T² = ${t}² = ${t2}; r è il numero che elevato al cubo dà ${t2}: r = <b>${r} UA</b> (verifica: ${r}³ = ${t2}).`],

  // ── Fluidi ──
  pr_q: [(F, S) => `Un corpo che pesa ${F} N appoggia su una superficie di ${S} m². Quale pressione esercita (Pa)?`,
    (F, P) => `Quale superficie d’appoggio (m²) deve avere un oggetto che pesa ${F} N per esercitare ${P} Pa?`,
    (F, cm) => `Una persona che pesa ${F} N si appoggia tutta su un tacco di ${cm} cm². Quale pressione esercita (Pa)?`,
    atm => `Esprimi ${atm} atm in pascal.`],
  pr_s: [(F, S, r) => `p = F / S = ${F} / ${S} = <b>${r} Pa</b>`, (F, P, r) => `S = F / p = ${F} / ${P} = <b>${r} m²</b>`,
    (F, m2, r) => `S = ${m2} m²; p = ${F} / ${m2} = <b>${r} Pa</b>`, (atm, r) => `Usiamo 1 atm ≈ 101.300 Pa: ${atm} · 101.300 = <b>${r} Pa</b>`],
  hi_q: [(liq, rho, h) => `Quale pressione esercita ${il(liq, { g: liqF(liq) })} (ρ = ${rho} kg/m³) a ${h} m di profondità, senza contare quella atmosferica (Pa)? (g = 9,8)`,
    (s1, s2, F) => `Un torchio idraulico ha i pistoni di ${s1} cm² e ${s2} cm². Se spingiamo quello piccolo con ${F} N, quale forza (N) otteniamo su quello grande?`,
    (s1, s2, F) => `Un sollevatore idraulico (quello delle officine) ha i pistoni di ${s1} cm² e ${s2} cm². Quale forza (N) bisogna esercitare su quello piccolo per sollevare ${F} N?`,
    h => `Quale pressione totale (Pa) sopporta un subacqueo a ${h} m di profondità in mare? (ρ = 1030 kg/m³; p<sub>atm</sub> = 101.300 Pa; g = 9,8)`,
    (s1, s2, d) => `Un torchio idraulico ha i pistoni di ${s1} cm² e ${s2} cm². Se il pistone piccolo scende di ${d} cm, di quanti centimetri sale quello grande?`],
  hi_s: [(rho, h, r) => `p = ρ · g · h = ${rho} · 9,8 · ${h} = <b>${r} Pa</b>`,
    (s1, s2, n, F, r) => `Rapporto tra le superfici: ${s2} / ${s1} = ${n}. La pressione è la stessa sui due pistoni, quindi la forza si moltiplica per ${n}: F₂ = ${F} · ${n} = <b>${r} N</b>`,
    (s1, s2, n, F, r) => `Rapporto tra le superfici: ${s2} / ${s1} = ${n}. Sul pistone piccolo basta una forza ${n} volte minore: F₁ = ${F} / ${n} = <b>${r} N</b>`,
    (h, pa, r) => `Pressione dell’acqua: p = ρ g h = 1030 · 9,8 · ${h} = ${pa} Pa. In totale, con quella atmosferica: 101.300 + ${pa} = <b>${r} Pa</b>`,
    (s1, d, V, s2, r) => `Il liquido non si comprime: il volume spinto dal pistone piccolo, ${s1} · ${d} = ${V} cm³, è quello che fa salire il grande. Salita: ${V} / ${s2} = <b>${r} cm</b> (si guadagna forza, ma si perde corsa).`],
  em_q: [(v, u, liq, rho) => `Un corpo di ${v} ${u} è completamente immerso in ${liq} (ρ = ${rho} kg/m³). Quale spinta riceve (N)? (g = 9,8)`,
    (P, v, u) => `Un blocco che pesa ${P} N e ha un volume di ${v} ${u} si immerge completamente in acqua (ρ = 1000 kg/m³). Qual è il suo peso apparente, cioè quello che segna il dinamometro (N)? (g = 9,8)`,
    (rc, rl) => `Un corpo di densità ${rc} kg/m³ galleggia in un liquido di densità ${rl} kg/m³. Quale percentuale del suo volume resta immersa?`,
    (rc, liq) => `Un oggetto di densità ${rc} kg/m³ si mette in ${liq}. Che cosa gli succede?`,
    (P1, P2) => `Un oggetto appeso a un dinamometro pesa ${P1} N nell’aria e ${P2} N completamente immerso nell’acqua. Qual è la sua densità (kg/m³)?`],
  em_v: (v, u, V) => u === "m³" ? `V = ${V} m³` : `V = ${v} ${u} = ${V} m³ (1 ${u} = ${u === "L" ? "10⁻³" : "10⁻⁶"} m³)`,
  em_s: [(rho, vs, V, r) => `${vs}. ${ARCH} = ρ · g · V = ${rho} · 9,8 · ${V} = <b>${r} N</b>`,
    (P, vs, V, E, r) => `${vs}. Spinta: ${ARCH} = 1000 · 9,8 · ${V} = ${E} N. Peso apparente = ${FP} − ${ARCH} = ${P} − ${E} = <b>${r} N</b>`,
    (rc, rl, r) => `Galleggia: spinta = peso, e V<sub>imm</sub> / V = ${rc} / ${rl} = <b>${r}%</b>`, (rc, rl, ans) => `La sua densità (${rc}) è ${rc > rl ? "maggiore" : "minore"} di quella del liquido (${rl}): <b>${ans.toLowerCase()}</b>.`,
    (P1, P2, E, q, r, nm) => `Spinta: ${ARCH} = ${P1} − ${P2} = ${E} N, il peso di un volume d’acqua uguale a quello dell’oggetto. Così ρ / ρ<sub>acqua</sub> = ${FP} / ${ARCH} = ${P1} / ${E} = ${q}, e ρ = ${q} · 1000 = <b>${r} kg/m³</b>: è ${nm}.`],
  em_o: ["Affonda", "Galleggia"],
  at_q: [mm => `Un barometro segna ${mm} mmHg. A quanti pascal corrispondono? (760 mmHg ≈ 101.300 Pa)`,
    pa => `La pressione è di ${pa} Pa. A quanti mmHg corrisponde? (760 mmHg ≈ 101.300 Pa)`,
    (rho, liq) => `Quale altezza (m) avrebbe la colonna del barometro di Torricelli se si usasse ${il(liq, { g: liqF(liq) })} (ρ = ${rho} kg/m³)? (p = 101.300 Pa, quella atmosferica arrotondata; g = 9,8)`,
    (obj, a, b) => `Quale forza (N) esercita l’atmosfera (101.300 Pa) ${obj} di ${a} m × ${b} m?`],
  at_s: [(mm, r, m, r2) => `Con la proporzione: ${mm} · 101.300 / 760 = <b>${r} Pa</b>. Va bene anche la colonna di mercurio, come nella lezione: p = ρ g h = 13.600 · 9,8 · ${m} = ${r2} Pa; ${r2 === r ? "il risultato è lo stesso" : "la piccola differenza viene dagli arrotondamenti"}.`,
    (pa, r) => `${pa} · 760 / 101.300 = <b>${r} mmHg</b>`, (rho, r) => `101.300 = ${rho} · 9,8 · h, quindi h = 101.300 / (${rho} · 9,8) = <b>${r} m</b>`,
    (a, b, S, r, kg) => `S = ${a} · ${b} = ${S} m²; F = p · S = 101.300 · ${S} = <b>${r} N</b>, il peso di circa ${kg} kg. Non si rompe perché l’aria spinge allo stesso modo dall’altra parte.`],

  // ── Energia, calore e onde ──
  tr_kwh: 0.3,
  tr_q: [(F, d, a, c) => `Una forza di ${F} N sposta un corpo di ${d} m e forma un angolo di ${a}° con lo spostamento (cos ${a}° ${c === "0,866" ? "≈" : "="} ${c}). Quale lavoro compie (J, con il segno)?`,
    (m, h) => `Quale lavoro (J) compie una gru per sollevare ${m} kg a ${h} m di altezza a velocità costante? (g = 9,8)`,
    (W, t) => `Un motore compie un lavoro di ${W} J in ${t} s. Quale potenza ha (W)?`,
    (P, m, h, t) => `Un motore da ${P} W solleva ${m} kg a ${h} m di altezza in ${t} s. Qual è il suo rendimento (%)? (g = 9,8)`,
    (m, d, fr, w) => `Una cassa di ${m} kg scivola per ${d} m sul pavimento e la forza d’attrito vale ${fr} N. Quale lavoro compie ${w ? "la forza normale" : "l’attrito"} (J, con il segno)?`,
    (nm, P, h) => `${nm} da ${P} W è in funzione ${h} h al giorno. Quanti kWh consuma in un mese (30 giorni)?`],
  tr_s: [(F, d, a, c, r) => `L = F · Δx · cos α = ${F} · ${d} · ${par(c)} = <b>${r} J</b>` + (a === 90 ? " (la forza è perpendicolare allo spostamento: non compie lavoro)" : a === 180 ? " (è opposta allo spostamento: gli toglie energia)" : ""),
    (m, h, r) => `L = m g h = ${m} · 9,8 · ${h} = <b>${r} J</b>`, (W, t, r) => `P = L / t = ${W} / ${t} = <b>${r} W</b>`,
    (m, h, u, P, t, c, r) => `Lavoro utile (sollevare il carico): ${LU} = m g h = ${m} · 9,8 · ${h} = ${u} J. Energia consumata: ${ECON} = P · t = ${P} · ${t} = ${c} J. Rendimento: η = ${LU} / ${ECON} · 100% = ${u} / ${c} · 100% = <b>${r}%</b>`,
    (m, d, fr, w, r) => w ? `La forza normale è perpendicolare allo spostamento (α = 90°, cos 90° = 0): L = <b>0 J</b>. Lo stesso vale per il peso.` : `L’attrito è opposto allo spostamento (α = 180°, cos 180° = −1): L = ${fr} · ${d} · (−1) = <b>${r} J</b>. Toglie energia alla cassa, e questa energia si trasforma in calore.`,
    (P, h, e, eur, costo) => `E = P · t, con P in kW e t in ore: ${P} kW · ${h} h · 30 = <b>${e} kWh</b> (a 0,30 € al kWh, circa ${costo || eur + " €"}).`],
  co_q: [h => `Una palla cade senza attrito da ${h} m di altezza, partendo da ferma. Con quale velocità arriva a terra (m/s)? (g = 9,8)`,
    (m, h, v) => `Un bambino di ${m} kg scende da uno scivolo alto ${h} m e arriva in fondo a ${v} m/s. Quanta energia (J) si è dissipata per attrito? (g = 9,8)`,
    (m, v) => `Un’auto di ${m} kg frena da ${v} m/s a 0. Quale lavoro (J) compiono i freni? (scrivi il segno)`,
    (k, x, m) => `Una molla con k = ${k} N/m si comprime di ${x} m e lancia una pallina di ${m} kg. Con quale velocità parte la pallina (m/s)?`,
    (v) => `Uno skateboard imbocca una rampa a ${v} m/s, senza attrito. Quale altezza (m) raggiunge? (g = 9,8)`],
  co_s: [(h, v2, r) => `In alto l’energia è tutta potenziale e in basso tutta cinetica: m g h = ½ m v². La massa si semplifica: v² = 2 · 9,8 · ${h} = ${v2}, quindi v = √${v2} = <b>${r} m/s</b>`, (ep, ec, r, m, h, v) => `Energia in alto: ${EP} = m g h = ${m} · 9,8 · ${h} = ${ep} J. Energia in basso: ${EC} = ½ m v² = ½ · ${m} · ${v}² = ${ec} J. Lavoro dell’attrito: ${LA} = ${ec} − ${ep} = −${r} J: si sono dissipati <b>${r} J</b> (in calore).`,
    (m, v, r) => `L = Δ${EC} = 0 − ½ · ${m} · ${v}² = <b>${r} J</b>`, (k, x, e, m, hm, v2, r) => `Energia della molla: ½ k x² = ½ · ${k} · ${x}² = ${e} J. Diventa tutta cinetica: ${e} = ½ · ${m} · v², cioè ${e} = ${hm} v²; v² = ${e} / ${hm} = ${v2} e v = √${v2} = <b>${r} m/s</b>`, (v, r) => `In basso l’energia è tutta cinetica e in alto tutta potenziale: ½ m v² = m g h. La massa si semplifica: ½ · ${v}² = 9,8 · h, quindi h = ${v}² / (2 · 9,8) = <b>${r} m</b>`],
  la_q: [m => `Quanta energia (J) serve per fondere ${m} kg di ghiaccio a 0 °C? (${LF} = 334.000 J/kg)`,
    m => `Quanta energia (J) serve per vaporizzare ${m} kg di acqua a 100 °C? (${LV} = 2.260.000 J/kg)`,
    (m, t) => `Si ${conc(m, "fonde", "fondono")} ${m} kg di ghiaccio a 0 °C e l’acqua si riscalda fino a ${t} °C. Quanta energia (J) serve? (${LF} = 334.000 J/kg; c = 4180 J/(kg·°C))`,
    (Q, W) => `Una macchina termica riceve ${Q} J di calore e produce ${W} J di lavoro. Qual è il suo rendimento (%)?`,
    (m, t1, t2) => `Quanta energia (J) serve per trasformare ${m} kg di ghiaccio a −${t1} °C in acqua a ${t2} °C? (${CG} = 2100 J/(kg·°C); ${LF} = 334.000 J/kg; ${CA} = 4180 J/(kg·°C))`,
    (m, t) => `Quanto calore (J) bisogna sottrarre a ${m} kg di acqua a ${t} °C per trasformarla in ghiaccio a 0 °C? (c = 4180 J/(kg·°C); ${LF} = 334.000 J/kg)`],
  la_s: [(m, r) => `Q = m ${LF} = ${m} · 334.000 = <b>${r} J</b>`, (m, r) => `Q = m ${LV} = ${m} · 2.260.000 = <b>${r} J</b>`,
    (q1, q2, r, m, t) => `Fondere: Q₁ = m ${LF} = ${m} · 334.000 = ${q1} J. Riscaldare l’acqua: Q₂ = m c ΔT = ${m} · 4180 · ${t} = ${q2} J. In totale: Q₁ + Q₂ = <b>${r} J</b>`, (Q, W, r) => `η = ${W} / ${Q} · 100% = <b>${r}%</b>`,
    (m, t1, t2, q1, q2, q3, r) => `Tre tratti. Riscaldare il ghiaccio fino a 0 °C: Q₁ = m ${CG} ΔT = ${m} · 2100 · ${t1} = ${q1} J. Fonderlo: Q₂ = m ${LF} = ${m} · 334.000 = ${q2} J. Riscaldare l’acqua: Q₃ = m ${CA} ΔT = ${m} · 4180 · ${t2} = ${q3} J. In totale: Q₁ + Q₂ + Q₃ = <b>${r} J</b>`,
    (m, t, q1, q2, r) => `Raffreddare l’acqua fino a 0 °C: Q₁ = m c ΔT = ${m} · 4180 · ${t} = ${q1} J. Congelarla, senza che la temperatura scenda: Q₂ = m ${LF} = ${m} · 334.000 = ${q2} J. Bisogna sottrarre Q₁ + Q₂ = <b>${r} J</b> (è il congelatore a portarli via).`],
  on_q: [(f, v) => `Un suono di ${f} Hz si propaga ${v === 1500 ? "sott’acqua" : "nell’aria"} a ${v} m/s. Qual è la sua lunghezza d’onda (m)?`,
    f => `Una stazione radio trasmette a ${f} MHz. Qual è la lunghezza d’onda (m)? (c = 3 · 10⁸ m/s)`,
    t => `Vedi un lampo e senti il tuono ${t} s dopo. A quanti metri si trova il temporale? (v = 340 m/s)`,
    T => `Un’onda ha un periodo di ${T} s. Qual è la sua frequenza (Hz)?`,
    (l, f) => `Un’onda del mare ha una lunghezza d’onda di ${l} m e una frequenza di ${f} Hz. A quale velocità avanza (m/s)?`,
    (w, t) => w ? `Una nave manda un impulso di ultrasuoni verso il fondo e riceve l’eco ${t} s dopo. Nell’acqua il suono viaggia a 1500 m/s. Quanto è profondo il mare (m)?` : `Gridi davanti a una montagna e senti l’eco ${t} s dopo. A quale distanza si trova la montagna (m)? (v = 340 m/s)`,
    x => `${x}: l’onda è trasversale o longitudinale?`],
  on_o: ["Trasversale (vibra perpendicolarmente alla direzione in cui avanza)", "Longitudinale (vibra nella direzione in cui avanza)"],
  on_tl: [["Il suono nell’aria", 1], ["Un’onda su una corda di chitarra", 0], ["La luce", 0], ["Una molla spinta avanti e indietro da un’estremità", 1], ["Una molla scossa da un lato all’altro", 0],
    ["La «ola» del pubblico in uno stadio", 0], ["Le onde radio", 0], ["Gli ultrasuoni di un’ecografia", 1], ["Il canto di una balena sott’acqua", 1], ["Una corda per saltare agitata su e giù", 0]],
  on_s: [(v, f, r) => `λ = v / f = ${v} / ${f} = <b>${r} m</b>`, (f, r) => `λ = c / f = 3 · 10⁸ / (${f} · 10⁶) = <b>${r} m</b>`, (t, r) => `d = 340 · ${t} = <b>${r} m</b>`,
    (T, r) => `f = 1 / T = 1 / ${T} = <b>${r} Hz</b>`, (l, f, r) => `v = λ · f = ${l} · ${f} = <b>${r} m/s</b>`,
    (v, t, vt, r) => `Il suono va e torna: in ${t} s percorre ${v} · ${t} = ${vt} m, il doppio della distanza. d = ${vt} / 2 = <b>${r} m</b>`,
    (x, c) => `${x}: <b>${c ? "longitudinale" : "trasversale"}</b>; ${c ? "il mezzo vibra nella stessa direzione in cui avanza l’onda (compressioni e rarefazioni)" : "quello che vibra si muove perpendicolarmente alla direzione in cui avanza l’onda"}.`],

  // ── La mole, le soluzioni e i gas ──
  mo_q: [(m, f, M) => `Quante moli ci sono in ${m} g di ${f} (M = ${M} g/mol)?`,
    (n, f, M) => `Quale massa (g) ${conc(n, "ha", "hanno")} ${n} mol di ${f} (M = ${M} g/mol)?`,
    (n, f) => `Quante molecole ci sono in ${n} mol di ${f}? (${NA} = 6,022 · 10²³) Scrivi il risultato in notazione scientifica, a · 10<sup>b</sup> con a tra 1 e 10.`,
    (m, f, M) => `Quante molecole ci sono in ${m} g di ${f} (M = ${M} g/mol)? (${NA} = 6,022 · 10²³) Scrivi il risultato in notazione scientifica, a · 10<sup>b</sup> con a tra 1 e 10.`],
  mo_f: ["a (il numero davanti)", "b (l’esponente)"],
  mo_s: [(m, M, r) => `n = m / M = ${m} / ${M} = <b>${r} mol</b>`, (n, M, r) => `m = n · M = ${n} · ${M} = <b>${r} g</b>`],
  mo_sci: (n, p, a, e) => `N = n · ${NA} = ${n} · 6,022 · 10²³. Prima i numeri: ${n} · 6,022 = ${p}; la potenza resta 10²³. ` +
    (e === 23 ? `Insieme: N = <b>${a} · 10²³</b> molecole.` : `Insieme, ${p} · 10²³; spostiamo la virgola per avere una sola cifra intera: N = <b>${a} · 10<sup>${e}</sup></b> molecole.`),
  ml_q: [(m, f, M, V) => `Si ${conc(m, "scioglie", "sciolgono")} ${m} g di ${f} (M = ${M} g/mol) in acqua fino a ottenere ${V} mL di soluzione. Qual è la molarità (mol/L)?`,
    (c, V, f, M) => `Quale massa (g) di ${f} (M = ${M} g/mol) serve per preparare ${V} mL di una soluzione di concentrazione ${c} mol/L?`,
    (c, V) => `Quante moli di soluto ci sono in ${V} mL di una soluzione di concentrazione ${c} mol/L?`],
  ml_s: [(m, M, n, V, r, mL) => `n = m / M = ${m} / ${M} = ${n} mol; il volume, in litri: ${mL} mL = ${V} L; c = n / V = ${n} / ${V} = <b>${r} mol/L</b>`,
    (c, V, M, n, r, mL) => `Il volume, in litri: ${mL} mL = ${V} L; n = c · V = ${c} · ${V} = ${n} mol; m = n · M = ${n} · ${M} = <b>${r} g</b>`,
    (c, V, r, mL) => `Il volume, in litri: ${mL} mL = ${V} L; n = c · V = ${c} · ${V} = <b>${r} mol</b>`],
  gi_q: [(n, T, V) => `${n} mol di gas a ${T} K ${conc(n, "occupa", "occupano")} ${V} L. Quale pressione ${conc(n, "esercita", "esercitano")} (atm)? (R = 0,082 atm·L/(mol·K))`,
    (n, T, P) => `Quale volume (L) ${conc(n, "occupa", "occupano")} ${n} mol di gas a ${T} K e ${P} atm? (R = 0,082 atm·L/(mol·K))`,
    n => `Quale volume (L) ${conc(n, "occupa", "occupano")} ${n} mol di gas in condizioni normali (0 °C e 1 atm)?`,
    (P, V, T) => `Quante moli di gas ci sono in ${V} L a ${P} atm e ${T} K? (R = 0,082 atm·L/(mol·K))`],
  gi_s: [(n, T, V, nrt, r) => `Sostituiamo in pV = nRT: p · ${V} = ${n} · 0,082 · ${T} = ${nrt}. ${IlN(V)} passa a dividere: p = ${nrt} / ${V} = <b>${r} atm</b>`,
    (n, T, P, nrt, r) => `Sostituiamo in pV = nRT: ${P} · V = ${n} · 0,082 · ${T} = ${nrt}. ` + (P === 1 ? `Quindi V = <b>${r} L</b>` : `${IlN(P)} passa a dividere: V = ${nrt} / ${P} = <b>${r} L</b>`),
    (n, r) => `V = ${n} · 22,4 = <b>${r} L</b>`,
    (P, V, T, pv, rt, r) => `Sostituiamo in pV = nRT: ${P} · ${V} = n · 0,082 · ${T}, cioè ${pv} = ${rt} · n. ${IlN(rt)} passa a dividere: n = ${pv} / ${rt} = <b>${r} mol</b>`],

  // ── Stechiometria ──
  es_q: (eq, mA, A, B, prod) => `${eq}<br>` + (prod ? `Quanti grammi di ${B} si ottengono da ${mA} g di ${A}?` : `Quanti grammi di ${B} servono per far reagire ${mA} g di ${A}?`),
  es_f: (n, ca, cb, A, B) => `${n} mol ${A} · (${cb} mol ${B} / ${ca} mol ${A})`,
  es_s(mA, MA, nA, ca, cb, nB, MB, r, A, B) { return `Moli di ${A}: n = ${mA} / ${MA} = ${nA} mol. Proporzione, come fattore di conversione: ${this.es_f(nA, ca, cb, A, B)} = ${nB} mol di ${B} (i «mol ${A}» si semplificano). Massa: m = ${nB} · ${MB} = <b>${r} g</b>`; },
  es_qv: (eq, mA, A, B, prod) => `${eq}<br>Quale volume di ${B}, in condizioni normali (L), ` + (prod ? `si ottiene da ${mA} g di ${A}?` : `serve per far reagire ${mA} g di ${A}?`),
  es_sv(mA, MA, nA, ca, cb, nB, r, A, B) { return `Moli di ${A}: n = ${mA} / ${MA} = ${nA} mol. Proporzione: ${this.es_f(nA, ca, cb, A, B)} = ${nB} mol di ${B}. In condizioni normali, ogni mole di gas occupa 22,4 L: V = ${nB} · 22,4 = <b>${r} L</b>`; },
  es_ql: (eq, mA, A, mB, B) => `${eq}<br>Si mescolano ${mA} g di ${A} e ${mB} g di ${B}. Qual è il reagente limitante?`,
  es_o3: "Nessuno: sono nella proporzione esatta",
  es_qp: (eq, mA, A, mB, B, P) => `${eq}<br>Si mescolano ${mA} g di ${A} e ${mB} g di ${B}. Quanti grammi di ${P} si formano al massimo?`,
  es_sl: (mA, MA, nA, mB, MB, nB, ca, cb, qA, qB, A, B, L) => `Moli: ${A}, ${mA} / ${MA} = ${nA} mol; ${B}, ${mB} / ${MB} = ${nB} mol. Rapporti moli / coefficiente: ${A}, ${nA} / ${ca} = ${qA}; ${B}, ${nB} / ${cb} = ${qB}. Il minore è quello di ${L}: il limitante è <b>${L}</b> (si esaurisce prima; dell’altro avanza una parte).`,
  es_sp(nL, cL, cp, nP, MP, r, L, P) { return `Calcoliamo tutto con il limitante: ${this.es_f(nL, cL, cp, L, P)} = ${nP} mol di ${P}; m = ${nP} · ${MP} = <b>${r} g</b>`; },
  es_qd: (eq, m, A, c) => `${eq}<br>Quanti mL di HCl di concentrazione ${c} mol/L servono per far reagire ${m} g di ${A}?`,
  es_sd: (m, M, n, ch, nH, c, V, mL, A) => `Moli di ${A}: n = ${m} / ${M} = ${n} mol. Proporzione: ${n} mol ${A} · (${ch} mol HCl / 1 mol ${A}) = ${nH} mol di HCl. Sostituiamo in n = c · V: ${nH} = ${c} · V, quindi V = ${nH} / ${c} = ${V} L = <b>${mL} mL</b>`,
  es_qr: (eq, mA, A, obt, P) => `${eq}<br>Da ${mA} g di ${A} si ottengono ${obt} g di ${P}. Qual è la resa (%)?`,
  es_sr(mA, MA, nA, ca, cp, nP, MP, teo, obt, y, A, P) { return `Quantità teorica: ${mA} / ${MA} = ${nA} mol di ${A}; ${this.es_f(nA, ca, cp, A, P)} = ${nP} mol di ${P}, cioè ${nP} · ${MP} = ${teo} g. Resa = ottenuta / teorica · 100% = ${obt} / ${teo} · 100% = <b>${y}%</b>`; },

  // ── Energia di reazione e pH ──
  er_q: [(dh) => `Una reazione ha ΔH = ${dh} kJ. È esotermica o endotermica?`,
    (r0, mx, p, w) => `In un diagramma di energia, i reagenti sono a ${r0} kJ, la cima a ${mx} kJ e i prodotti a ${p} kJ. Quanto vale ${["l’energia di attivazione della reazione diretta", "l’energia di attivazione della reazione inversa", "ΔH, con il segno,"][w]} in kJ?`,
    (nm, f, m, M, dh) => `La combustione ${dello(nm)} (${f}, M = ${M} g/mol) ha ΔH = −${dh} kJ per ogni mole. Quanti kJ libera la combustione di ${m} g?`,
    (c1, c2, dt) => `Nella reazione A → B, la concentrazione di A scende da ${c1} a ${c2} mol/L in ${dt} s. Qual è la velocità media (mol/(L·s))?`],
  er_o: ["Esotermica (libera calore)", "Endotermica (assorbe calore)"],
  er_s: [(dh, k) => `ΔH = ${dh} kJ ${k === 0 ? "< 0" : "> 0"}: <b>${k === 0 ? "esotermica" : "endotermica"}</b>.`,
    (r0, mx, p, w, r) => [`La reazione diretta sale dai reagenti fino alla cima: ${EA} = ${mx} − ${par(r0)} = <b>${r} kJ</b>.`,
      `La reazione inversa parte dai prodotti e sale fino alla stessa cima: ${EA} = ${mx} − ${par(p)} = <b>${r} kJ</b>.`,
      `ΔH = prodotti − reagenti = ${p} − ${par(r0)} = <b>${r} kJ</b> (${r.startsWith("−") ? "negativo: esotermica" : "positivo: endotermica"}).`][w],
    (m, M, n, dh, r) => `Moli: n = ${m} / ${M} = ${n} mol. Ogni mole libera ${dh} kJ (il segno meno di ΔH dice che la reazione perde questa energia): Q = ${n} · ${dh} = <b>${r} kJ</b> liberati.`,
    (c1, c2, dt, dc, r) => `v = −Δ[A] / Δt = −(${c2} − ${c1}) / ${dt} = −(${dc}) / ${dt} = <b>${r} mol/(L·s)</b> (il segno meno fa sì che risulti positiva, perché A diminuisce).`],
  ph_q: [e => `Quale pH ha una soluzione con [H⁺] = 10<sup>−${e}</sup> mol/L?`, (a, b) => `Quante volte è maggiore la concentrazione di H⁺ in una soluzione a pH ${a} rispetto a una a pH ${b}?`,
    p => `Una soluzione ha pH ${p}. È acida, neutra o basica?`,
    (ac, c) => `Quale pH ha una soluzione di ${ac} di concentrazione ${c} mol/L? (È un acido forte.)`,
    (cb, Va, ac, ca) => `Quanti mL di NaOH di concentrazione ${cb} mol/L servono per neutralizzare ${Va} mL di ${ac} di concentrazione ${ca} mol/L?`,
    (Va, ac, Vb, cb) => `Per neutralizzare ${Va} mL di ${ac} di concentrazione sconosciuta servono ${Vb} mL di NaOH di concentrazione ${cb} mol/L. Quale concentrazione ha l’acido (mol/L)?`],
  ph_s: [(e) => `pH = −log 10<sup>−${e}</sup> = <b>${e}</b>`, (a, b, r) => `Ogni unità di pH è un fattore 10: 10<sup>${b - a}</sup> = <b>${r}</b> volte.`, (p, k) => `pH ${p}: <b>${["acida", "neutra", "basica"][k]}</b> (7 è neutro).`,
    (ac, c, e) => `${cap(il(ac))} è un acido forte e si dissocia completamente: [H⁺] = ${c} = 10<sup>−${e}</sup> mol/L, quindi pH = <b>${e}</b>.`,
    (ca, Va, na, ac, k, nb, cb, VbL, Vb) => `Moli di acido: n = c · V = ${ca} · ${Va} = ${na} mol. ` + (k === 1 ? `Proporzione 1 : 1 (HCl + NaOH → NaCl + H₂O): ${nb} mol di NaOH. ` : `Proporzione 1 : 2 (H₂SO₄ + 2 NaOH → Na₂SO₄ + 2 H₂O): ${na} · 2 = ${nb} mol di NaOH. `) + `Volume: V = n / c = ${nb} / ${cb} = ${VbL} L = <b>${Vb} mL</b>`,
    (cb, VbL, nb, ac, k, na, Va, ca) => `Moli di NaOH: n = ${cb} · ${VbL} = ${nb} mol. ` + (k === 1 ? `Proporzione 1 : 1: ${conc(na, "c’è", "ci sono")} anche ${na} mol di HCl. ` : `Proporzione 1 : 2: di H₂SO₄ ce n’è la metà, ${nb} / 2 = ${na} mol. `) + `Concentrazione: c = ${na} / ${Va} = <b>${ca} mol/L</b>`],
  ph_o: ["Acida", "Neutra", "Basica"],

  // ── Analisi dimensionale ──
  di_dim: { q: (x, df) => `Quali sono le dimensioni ${di(x)} (${df})?`, sol: (x, df, p, d) => `${cap(x.replace(/^(?:la |il |l’)/, ""))} = ${df}. Dimensioni: ${p} = <b>${d}</b>` },
  di_hom: { q: f => `La formula ${f} è omogenea? (Controlla se i due membri hanno le stesse dimensioni.)`, o: ["Sì, è omogenea", "No, non è omogenea"],
    sol: (f, ok, l, r) => `${f}: primo membro, ${l}; secondo membro, ${r}. ${ok ? "Coincidono: <b>è omogenea</b>." : "Non coincidono: <b>non è omogenea</b>; la formula è sbagliata."}` },

  // ── Configurazione elettronica, tendenze periodiche, Lewis ──
  co_cfg: (n, Z) => `Qual è la configurazione elettronica ${dello(n)} (Z = ${Z})?`,
  co_cfg_s: (c) => `Seguiamo lo schema delle diagonali: <b>${c}</b>`,
  co_val: (n, Z) => `Quanti elettroni di valenza ha ${lo(n)} (Z = ${Z})?`,
  co_val_s: (c, r) => `${c}: <b>${r}</b> ${r === 1 ? "elettrone" : "elettroni"} nell’ultimo livello.`,
  co_pg: (n, Z) => `Scrivi il periodo e il gruppo ${dello(n)} (Z = ${Z}).`,
  co_pg_f: ["Periodo", "Gruppo"],
  co_pg_s: (c, p, v, g) => `${c}. Livello più alto: ${p}, quindi periodo <b>${p}</b>. ${EL(v)} di valenza: ${v <= 2 ? `gruppo <b>${g}</b>` : `gruppo 10 + ${v} = <b>${g}</b> (da 3 a 8 elettroni, gruppi da 13 a 18)`}.`,
  te_q: (prop, a, b) => `Quale elemento ha ${prop} maggiore: ${lo(a)} o ${lo(b)}?`,
  te_s: (prop, w, why) => `${cap(lo(w)).replace(/(\p{L}+)$/u, "<b>$1</b>")} ha ${prop} maggiore. ${why}`,
  te_prop: ["il raggio atomico", "l’elettronegatività", "il carattere metallico", "l’energia di ionizzazione"],
  te_why: ["Il raggio atomico aumenta verso il basso in un gruppo e verso sinistra in un periodo.", "L’elettronegatività aumenta verso l’alto e verso destra (il fluoro ha il valore massimo).",
    "Il carattere metallico aumenta verso il basso e verso sinistra.", "L’energia di ionizzazione aumenta verso l’alto e verso destra."],
  le_q: m => `Nella struttura di Lewis di ${m}, quante coppie di elettroni condivise (legami) e quante coppie solitarie ci sono in tutto?`,
  le_f: ["Coppie condivise", "Coppie solitarie"],
  le_s: (m, b, l, sum, tot, st, wh) => `${m}: ${sum} = ${tot} elettroni di valenza, ${COP(tot / 2)}. Struttura: ${st}. Coppie condivise (ogni legame singolo è 1 coppia; il doppio, 2; il triplo, 3): <b>${b}</b>. Coppie solitarie: <b>${l}</b>${l ? " (" + wh + ")" : ""}. Controllo: ${b} + ${l} = ${COP(tot / 2)}.`,
  le_est: { "H₂O": ["H–O–H", "2 sull’O"], "NH₃": ["l’N al centro, unito a 3 H", "1 sull’N"], "CH₄": ["il C al centro, unito a 4 H", ""], "CO₂": ["O=C=O", "2 su ogni O"],
    "N₂": ["N≡N", "1 su ogni N"], "O₂": ["O=O", "2 su ogni O"], "HCl": ["H–Cl", "3 sul Cl"], "Cl₂": ["Cl–Cl", "3 su ogni Cl"], "HCN": ["H–C≡N", "1 sull’N"], "H₂": ["H–H", ""],
    "F₂": ["F–F", "3 su ogni F"], "CH₂O": ["il C al centro, unito ai 2 H e con un legame doppio all’O (C=O)", "2 sull’O", "CH₂O (metanale)"], "PH₃": ["il P al centro, unito a 3 H", "1 sul P"],
    "H₂S": ["H–S–H", "2 sull’S"], "CCl₄": ["il C al centro, unito a 4 Cl con legami singoli", "3 su ogni Cl: 4 · 3 = 12"], "C₂H₂": ["H–C≡C–H", "", "C₂H₂ (etino)"], "C₂H₄": ["H₂C=CH₂ (ogni C, unito a 2 H)", "", "C₂H₄ (etene)"] },

  // ── Nomenclatura inorganica ──
  te_q2: n => `Qual è la formula ${dello(n)}?`, te_q3: f => `Come si chiama ${f}?`,
  te_w: n => `Scrivi la formula ${dello(n)} (i pedici, con numeri normali: per esempio, H2O).`,
  te_el: { S: "zolfo", N: "azoto", C: "carbonio", Cl: "cloro", P: "fosforo", Br: "bromo",
    Li: "litio", Na: "sodio", K: "potassio", Be: "berillio", Mg: "magnesio", Ca: "calcio", B: "boro", Al: "alluminio", Si: "silicio", O: "ossigeno", F: "fluoro" },   // non metalli degli ossiacidi ed elementi di fq10.tendencia
  te_end: a => a.endsWith("ico") ? "-ico → -ato" : "-oso → -ito",
  te_salt_s(ci, ai, acid, poly, raw, g, f, nc, qc, na, qa) {
    const head = poly ? `Ioni: ${ci} e ${ai}${acid ? ` (dall’acido ${acid}: ${this.te_end(acid)})` : " (idrossido)"}. Incrociamo le cariche come pedici` : `Numeri di ossidazione: ${ci} e ${ai}. Li incrociamo senza segno come pedici`;
    return `${head}${g > 1 ? `: ${raw}, e semplifichiamo dividendo per ${g}` : ""}: <b>${f}</b>. Controllo: ${nc} · (+${qc}) + ${na} · (−${qa}) = 0.`;
  },
  te_acid_s(n, xn, v, a, sub) {
    if (a.three) return `${cap(n)}: il fosforo ha numero di ossidazione +5 (-ico). Ossido: P₂O₅; è l’eccezione: si combina con tre molecole d’acqua, P₂O₅ + 3 H₂O → H₆P₂O₈; semplifichiamo dividendo per 2: <b>H₃PO₄</b>.`;
    return `${cap(n)}: ${lo(xn)} ha numero di ossidazione +${v} (tabella degli ossiacidi). Ossido: ${sub(a.ox)}; sommiamo l’acqua e contiamo gli atomi: ` + (a.raw ? `${sub(a.raw)}; semplifichiamo dividendo per 2: <b>${sub(a.f)}</b>.` : `<b>${sub(a.f)}</b>.`);
  },
  te_ox_q: (xn, f) => `Quale numero di ossidazione ha ${lo(xn)} in ${f}? (Scrivi solo il numero.)`,
  te_ox_s: (xn, nc, qc, cs, o, v, name) => `Chiamiamo x il numero di ossidazione ${dello(xn)}. La somma è zero: ${nc > 1 ? nc + " · " : ""}(+${qc}) + x + ${o > 1 ? o + " · " : ""}(−2) = 0, cioè ${nc * qc} + x − ${2 * o} = 0. Ricaviamo x = ${2 * o} − ${nc * qc} = <b>+${v}</b> (${name}).`,
  te_name_s: (f, ci, ai, acid, n, nc, qc, na, qa) => `${f}: ioni ${ci} e ${ai}` + (acid ? `; l’anione deriva dall’acido ${acid} (${S.te_end(acid)})` : " (idrossido)") + `. Neutralità: ${nc} · (+${qc}) + ${na} · (−${qa}) = 0. È ${lo(n).replace(/^(l’|il |lo )(.*)$/, "$1<b>$2</b>")}.`,

  // ── Idrocarburi ──
  hc_q: [n => `Qual è la formula molecolare ${dello(n)}?`, f => `Come si chiama ${f}?`, n => `Quanti atomi di idrogeno ha l’alcano con ${CC(n)}?`,
    f => `Un idrocarburo a catena aperta ha formula ${f}. Di che tipo è?`],
  hc_o: ["Alcano (solo legami singoli)", "Alchene (un doppio legame)", "Alchino (un triplo legame)"],
  hc_s: [(nm, n, t, f, h) => `${cap(nm)}: ${["alcano", "alchene", "alchino"][t]} con ${CC(n)}, ${["C<sub>n</sub>H<sub>2n+2</sub>", "C<sub>n</sub>H<sub>2n</sub>", "C<sub>n</sub>H<sub>2n−2</sub>"][t]}: ${["2 · " + n + " + 2", "2 · " + n, "2 · " + n + " − 2"][t]} = ${h} atomi di idrogeno, <b>${f}</b>.`,
    (f, why, nm) => `${f}: ${why} → <b>${nm}</b>.`, (n, r) => `C<sub>n</sub>H<sub>2n+2</sub>: 2 · ${n} + 2 = <b>${r}</b>`,
    (n, a, h, t) => `Con ${CC(n)}, un alcano avrebbe 2 · ${n} + 2 = ${a} atomi di idrogeno. Questo ne ha ${h}: ` + [`non ne manca nessuno, quindi è un <b>alcano</b>.`, `ne mancano 2, cioè c’è un doppio legame: è un <b>alchene</b>.`, `ne mancano 4, cioè c’è un triplo legame: è un <b>alchino</b>.`][t]],
  // catene lineari: [formula condensata, nome, nomi sbagliati, ragionamento]
  hc_lin: [["CH₃–CH₂–CH₂–CH₃", "butano", ["but-1-ene", "propano", "pentano"], "4 atomi di carbonio (but-), solo legami singoli"],
    ["CH₂=CH–CH₃", "propene", ["propano", "propino", "prop-2-ene"], "3 atomi di carbonio (prop-) e un doppio legame; può cominciare solo dal carbonio 1, quindi non serve indicare la posizione"],
    ["CH≡C–CH₃", "propino", ["propene", "propano", "prop-2-ino"], "3 atomi di carbonio (prop-) e un triplo legame, sul carbonio 1"],
    ["CH₂=CH–CH₂–CH₃", "but-1-ene", ["but-2-ene", "but-3-ene", "butano"], "4 atomi di carbonio e un doppio legame; numerando da sinistra comincia dal carbonio 1"],
    ["CH₃–CH₂–CH=CH₂", "but-1-ene", ["but-3-ene", "but-2-ene", "butano"], "4 atomi di carbonio e un doppio legame; numerando da destra, l’estremità più vicina, comincia dal carbonio 1 (il but-3-ene non esiste)"],
    ["CH₃–CH=CH–CH₃", "but-2-ene", ["but-1-ene", "but-3-ene", "but-2-ino"], "4 atomi di carbonio e un doppio legame che comincia dal carbonio 2"],
    ["CH₃–CH=CH–CH₂–CH₃", "pent-2-ene", ["pent-3-ene", "pent-1-ene", "pent-2-ino"], "5 atomi di carbonio e un doppio legame; numerando da sinistra, l’estremità più vicina, comincia dal carbonio 2"],
    ["CH≡C–CH₂–CH₃", "but-1-ino", ["but-2-ino", "but-1-ene", "butano"], "4 atomi di carbonio e un triplo legame sul carbonio 1"],
    ["CH₃–C≡C–CH₃", "but-2-ino", ["but-1-ino", "but-2-ene", "butano"], "4 atomi di carbonio e un triplo legame che comincia dal carbonio 2"],
    ["CH₃–CH₂–CH₂–C≡CH", "pent-1-ino", ["pent-4-ino", "pent-1-ene", "pentano"], "5 atomi di carbonio e un triplo legame; numerando da destra, l’estremità più vicina, comincia dal carbonio 1"],
    ["CH₃–CH₂–CH₂–CH₂–CH₃", "pentano", ["pent-1-ene", "butano", "esano"], "5 atomi di carbonio (pent-), solo legami singoli"],
    ["CH₂=CH–CH₂–CH₂–CH₂–CH₃", "es-1-ene", ["es-2-ene", "es-5-ene", "esano"], "6 atomi di carbonio (es-) e un doppio legame sul carbonio 1"],
    ["CH₃–CH₂–CH=CH–CH₂–CH₃", "es-3-ene", ["es-2-ene", "es-4-ene", "esano"], "6 atomi di carbonio e un doppio legame che comincia dal carbonio 3 (dalle due estremità si ottiene lo stesso numero)"]],
  // ramificati: [formula, nome, nomi sbagliati, ragionamento]
  hc_ram: [["CH₃–CH(CH₃)–CH₃", "2-metilpropano", ["butano", "1-metilpropano", "2-metilbutano"], "catena più lunga, 3 atomi di carbonio (propano), con un metile sul carbonio 2; ha 4 C in tutto, come il butano: sono isomeri"],
    ["CH₃–CH(CH₃)–CH₂–CH₃", "2-metilbutano", ["3-metilbutano", "pentano", "2-metilpropano"], "catena più lunga, 4 atomi di carbonio (butano); numerando dall’estremità più vicina alla ramificazione, il metile si trova sul carbonio 2"],
    ["CH₃–CH₂–CH(CH₃)–CH₃", "2-metilbutano", ["3-metilbutano", "pentano", "2-etilpropano"], "catena più lunga, 4 atomi di carbonio; numerando da destra, l’estremità più vicina alla ramificazione, il metile si trova sul carbonio 2 (non sul 3)"],
    ["CH₃–CH(CH₃)–CH₂–CH₂–CH₃", "2-metilpentano", ["4-metilpentano", "esano", "2-metilbutano"], "catena più lunga, 5 atomi di carbonio (pentano), con il metile sul carbonio 2"],
    ["CH₃–CH₂–CH(CH₃)–CH₂–CH₃", "3-metilpentano", ["2-metilpentano", "esano", "3-etilbutano"], "catena più lunga, 5 atomi di carbonio (pentano); il metile è sul carbonio 3 da tutte e due le estremità"],
    ["CH₃–CH(CH₂–CH₃)–CH₃", "2-metilbutano", ["2-etilpropano", "pentano", "3-metilbutano"], "attenzione, la catena più lunga non è quella orizzontale: passando per la ramificazione ci sono 4 atomi di carbonio (butano), con un metile sul carbonio 2"],
    ["CH₃–CH(CH₂–CH₃)–CH₂–CH₂–CH₃", "3-metilesano", ["2-etilpentano", "eptano", "4-metilesano"], "attenzione, la catena più lunga passa per la ramificazione: 6 atomi di carbonio (esano), con un metile sul carbonio 3"]],

  // ── Redox e combustioni ──
  rx_q: (eq, w) => `In ${eq}, quale specie ${w ? "si riduce (acquista elettroni)" : "si ossida (perde elettroni)"}?`,
  rx_s: (sx, sr) => `${sx}: perde elettroni, <b>si ossida</b>. ${sr}: acquista elettroni, <b>si riduce</b>. Le due cose avvengono nello stesso momento.`,
  // [equazione, si ossida, si riduce, spiegazione dell’ossidazione, della riduzione, opzioni]
  redox: [["Zn + Cu²⁺ → Zn²⁺ + Cu", "Zn", "Cu²⁺", "Lo Zn passa da atomo neutro a Zn²⁺", "Il Cu²⁺ passa a Cu", ["Zn", "Cu²⁺", "Zn²⁺"]],
    ["Fe + Cu²⁺ → Fe²⁺ + Cu", "Fe", "Cu²⁺", "Il Fe passa da atomo neutro a Fe²⁺", "Il Cu²⁺ passa a Cu", ["Fe", "Cu²⁺", "Cu"]],
    ["Mg + 2 H⁺ → Mg²⁺ + H₂", "Mg", "H⁺", "Il Mg passa a Mg²⁺", "Ogni H⁺ va a formare H₂, senza carica", ["Mg", "H⁺", "Mg²⁺"]],
    ["2 Mg + O₂ → 2 MgO", "Mg", "O₂", "Il Mg passa a Mg²⁺ (nel MgO)", "L’O passa a O²⁻", ["Mg", "O₂", "MgO"]],
    ["Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag", "Cu", "Ag⁺", "Il Cu passa da atomo neutro a Cu²⁺", "Ogni Ag⁺ passa ad Ag", ["Cu", "Ag⁺", "Ag"]],
    ["Zn + 2 H⁺ → Zn²⁺ + H₂", "Zn", "H⁺", "Lo Zn passa a Zn²⁺", "Ogni H⁺ va a formare H₂", ["Zn", "H⁺", "Zn²⁺"]],
    ["2 Na + Cl₂ → 2 NaCl", "Na", "Cl₂", "L’Na passa a Na⁺ (nell’NaCl)", "Il Cl passa a Cl⁻", ["Na", "Cl₂", "NaCl"]],
    ["4 Fe + 3 O₂ → 2 Fe₂O₃", "Fe", "O₂", "Il Fe passa a Fe³⁺ (nell’ossido)", "L’O passa a O²⁻", ["Fe", "O₂", "Fe₂O₃"]]],
  cb_mol: (m, M, n, f) => `Moli di ${f}: n = ${m} / ${M} = ${n} mol. `,
  cb_q: [(eq, nm, m) => `${eq}<br>Quanti grammi di CO₂ si producono bruciando ${m} g di ${nm}? (CO₂ = 44 g/mol)`,
    (nm, f, m, dh) => `La combustione ${dello(nm)} (${f}) ha ΔH = −${dh} kJ per ogni mole. Quanti kJ libera la combustione di ${m} g?`,
    (eq, nm, m) => `${eq}<br>Quanti grammi di acqua si formano bruciando ${m} g di ${nm}? (H₂O = 18 g/mol)`],
  cb_s: [(n, cc, nC, r, f, two) => `Ogni mole di ${f} dà ${cc} mol di CO₂${two ? ` (nell’equazione c’è un 2 davanti: ${2 * cc} diviso 2)` : ""}: ${n} · ${cc} = ${nC} mol di CO₂. Massa: ${nC} · 44 = <b>${r} g</b> (più del combustibile: conta anche l’ossigeno dell’aria).`,
    (n, dh, r) => `Ogni mole libera ${dh} kJ: Q = ${n} · ${dh} = <b>${r} kJ</b> liberati.`,
    (n, ch, nW, r, f, two) => `Ogni mole di ${f} dà ${ch} mol di H₂O${two ? ` (nell’equazione c’è un 2 davanti: ${2 * ch} diviso 2)` : ""}: ${n} · ${ch} = ${nW} mol di acqua. Massa: ${nW} · 18 = <b>${r} g</b>.`],

  // ── Modello quantistico ──
  cu_q: [L => `Una riga dello spettro ha λ = ${L} nm. Quale energia ha ogni fotone, in joule? (h = 6,63 · 10⁻³⁴ J·s; c = 3 · 10⁸ m/s) Scrivi il risultato in notazione scientifica, a · 10<sup>b</sup> con a tra 1 e 10.`,
    s => `Quanti elettroni può contenere al massimo il sottolivello ${s}?`,
    n => `Quanti elettroni può contenere al massimo il livello n = ${n}?`,
    (a, b) => `Quale fotone ha più energia: uno da ${a} nm o uno da ${b} nm?`],
  cu_o: L => `Quello da ${L} nm`, cu_o3: "Hanno la stessa energia",
  cu_s: [(L, lm, q, fm, p, a) => `Trasformiamo i nm in metri: λ = ${L} · 10⁻⁹ m = ${lm} · 10⁻⁷ m. Frequenza, f = c / λ, con i numeri da una parte e le potenze dall’altra: 3 / ${lm} = ${q} e 10⁸ / 10⁻⁷ = 10¹⁵; f = ${q} · 10¹⁵ = ${fm} · 10¹⁴ Hz. Energia, E = h f: 6,63 · ${fm} = ${p} e 10⁻³⁴ · 10¹⁴ = 10⁻²⁰, quindi E = ${p} · 10⁻²⁰ = <b>${a} · 10⁻¹⁹ J</b>`,
    (s, l, o, r) => `Un sottolivello ${l} ha ${o} ${o === 1 ? "orbitale" : "orbitali"}, con al massimo 2 elettroni in ognuno: ${o} · 2 = <b>${r}</b>`,
    (n, subs, os, no, r) => `Il livello ${n} ha ${n === 1 ? "un sottolivello" : n + " sottolivelli"}: ${subs}. Orbitali: ${os}${n > 1 ? " = " + no : ""}. Elettroni: ${no} · 2 = <b>${r}</b> (è 2n² = 2 · ${n}² = ${r})`,
    (w, o) => `<b>Quello da ${w} nm</b>: minore lunghezza d’onda significa maggiore frequenza (f = c / λ) e, poiché E = h f, più energia di quello da ${o} nm.`],
  cuantico: {
    q: x => `${cap(x)}: a quale modello o fenomeno si riferisce?`,
    cats: ["Modello di Bohr", "Modello quantistico attuale", "Spettri atomici"],
    why: ["Bohr: orbite circolari con energia quantizzata.", "Orbitali: zone di probabilità, con i sottolivelli s, p, d e f.", "Ogni elemento emette o assorbe luce di colori ben precisi."],
    items: [["gli elettroni girano su orbite circolari fisse", 0], ["il primo modello che spiegò lo spettro dell’idrogeno (1913)", 0], ["quando salta da un’orbita all’altra, l’elettrone emette o assorbe un fotone", 0],
      ["l’orbitale è la zona dove è più probabile trovare l’elettrone", 1], ["i sottolivelli s, p, d e f", 1], ["un orbitale contiene al massimo due elettroni", 1], ["non si possono conoscere con precisione, nello stesso momento, la posizione e la velocità dell’elettrone", 1],
      ["ogni elemento ha un «codice a barre» di righe colorate", 2], ["lo spettro di una stella rivela di che cosa è fatta", 2], ["così si scoprì l’elio nel Sole", 2]],
    find: null,
  },
  enlace: {
    q: x => `${cap(x)}: che tipo di sostanza è?`,
    cats: ["Ionica", "Covalente molecolare", "Covalente reticolare", "Metallica"],
    why: ["Reticolo di ioni: dura, fragile, alta temperatura di fusione, conduce se è sciolta o fusa.", "Molecole separate: bassa temperatura di fusione, non conduce.", "Reticolo gigante di atomi uniti da legami covalenti: durissima quasi sempre, con temperatura di fusione altissima.", "Reticolo di cationi con elettroni liberi: conduce, è duttile e malleabile."],
    items: [["il cloruro di sodio (NaCl)", 0], ["l’ossido di magnesio (MgO)", 0], ["il fluoruro di calcio (CaF₂)", 0], ["un solido fragile che conduce solo quando è fuso", 0],
      ["l’acqua (H₂O)", 1], ["il metano (CH₄)", 1], ["lo iodio (I₂)", 1], ["lo zucchero (saccarosio)", 1], ["un gas formato da molecole", 1],
      ["il diamante", 2], ["il quarzo (SiO₂)", 2], ["la grafite", 2, "Reticolo covalente a strati: ogni atomo di carbonio si unisce ad altri tre e forma fogli che scivolano uno sull’altro (per questo è tenera e la matita scrive); conduce la corrente elettrica e fonde a più di 3500 °C."], ["un solido durissimo che fonde a più di 1500 °C e non conduce", 2],
      ["il rame", 3], ["l’alluminio", 3], ["l’oro", 3], ["un solido lucente che si può tirare in fili", 3]],
    find: null,
  },
  intermol: {
    q: x => `${cap(x)}: qual è la forza intermolecolare più caratteristica tra le sue molecole?`,
    cats: ["Forze di dispersione", "Dipolo-dipolo", "Legami a idrogeno"],
    why: ["Molecole apolari: solo dipoli momentanei.", "Molecole polari senza H unito a F, O o N.", "H unito a F, O o N in una molecola e attratto dall’F, dall’O o dall’N di un’altra."],
    items: [["il metano (CH₄)", 0], ["l’azoto (N₂)", 0], ["lo iodio (I₂)", 0], ["il diossido di carbonio (CO₂)", 0], ["la benzina (ottano)", 0],
      ["il cloruro di idrogeno (HCl)", 1], ["il solfuro di idrogeno (H₂S)", 1], ["l’acetone (CH₃–CO–CH₃, con un O ma senza nessun H unito a esso)", 1],
      ["l’acqua (H₂O)", 2], ["l’ammoniaca (NH₃)", 2], ["l’etanolo", 2], ["il fluoruro di idrogeno (HF)", 2], ["la doppia elica del DNA (tra i suoi due filamenti)", 2]],
    find: null,
  },

  // ── Gruppi funzionali ──
  fu_q: f => `Come si chiama ${f}?`,
  fu_pre: ["", "met", "et", "prop", "but", "pent"],
  fu_s(f, n, fam, loc, nm) {
    const d = [`gruppo –OH${loc ? ` sul carbonio ${loc}` : ""}: alcol, desinenza -olo`, "gruppo –CHO alla fine della catena (il suo carbonio conta): aldeide, -ale",
      `C=O in mezzo alla catena${loc ? `, sul carbonio ${loc}` : ""}: chetone, -one`, "gruppo –COOH (il suo carbonio conta): acido carbossilico, acido -oico", "", "gruppo –NH₂: ammina"][fam];
    return `${f}: ${CC(n)} (${this.fu_pre[n]}-); ${d}. Nome: <b>${nm}</b>.`;
  },
  fu_eq: (a, on) => `Quale estere formano l’acido ${a}anoico e ${lo(on)}?`,
  fu_es: (a, on, o, ok) => `Acido + alcol → estere + acqua. La parte dell’acido (acido ${a}anoico) dà <b>${a}anoato</b>; quella dell’alcol (${on}) dà <b>${o}ile</b>: <b>${ok}</b>. Prima l’acido e poi l’alcol.`,
  funcional: {
    q: x => `${x}: quale gruppo funzionale ha?`,
    cats: ["Alcol", "Aldeide", "Chetone", "Acido carbossilico", "Estere", "Ammina"],
    why: ["Gruppo –OH.", "Gruppo –CHO alla fine della catena.", "Gruppo C=O in mezzo alla catena.", "Gruppo –COOH.", "Gruppo –COO– (da un acido e un alcol).", "Gruppo –NH₂."],
    items: [["CH₃–CH₂OH", 0], ["CH₃OH", 0], ["CH₃–CHOH–CH₃", 0], ["CH₃–CH₂–CH₂OH", 0], ["HCHO", 1], ["CH₃–CHO", 1], ["CH₃–CH₂–CHO", 1],
      ["CH₃–CO–CH₃", 2], ["CH₃–CO–CH₂–CH₃", 2], ["CH₃–CH₂–CO–CH₂–CH₃", 2], ["HCOOH", 3], ["CH₃–COOH", 3], ["CH₃–CH₂–COOH", 3],
      ["CH₃–COO–CH₂–CH₃", 4], ["HCOO–CH₃", 4], ["CH₃–COO–CH₃", 4], ["La molecola di un grasso o di un olio", 4], ["CH₃–NH₂", 5], ["CH₃–CH₂–NH₂", 5]],
    find: null,
  },
  tiporeac: {
    q: x => `${cap(x)}: che tipo di reazione è?`,
    cats: ["Combustione", "Neutralizzazione", "Redox in pile, elettrolisi o corrosione"],
    why: ["Un combustibile reagisce con l’ossigeno e libera energia (è anche una redox, ma si chiama combustione).", "Un acido e una base danno sale e acqua.", "C’è un trasferimento di elettroni."],
    items: [["il butano che brucia in un fornello", 0], ["CH₄ + 2 O₂ → CO₂ + 2 H₂O", 0], ["la benzina in un motore", 0], ["una candela accesa", 0],
      ["HCl + NaOH → NaCl + H₂O", 1], ["un antiacido che calma il bruciore di stomaco", 1], ["spargere calce su un terreno troppo acido", 1], ["aggiungere calce alle acque di scarico acide di una fabbrica", 1],
      ["una pila alcalina che eroga corrente", 2], ["il ferro che arrugginisce", 2], ["ottenere alluminio per elettrolisi", 2], ["Zn + Cu²⁺ → Zn²⁺ + Cu", 2],
      ["il rame che si deposita su un chiodo di ferro in una soluzione azzurra di solfato di rame", 2], ["cromare un rubinetto per elettrolisi", 2], ["la batteria di un cellulare che si scarica", 2]],
    find: null,
  },
  // ── dati ──
  // gruppi funzionali (gen FUNC, stesso ordine): [nome, nomi sbagliati]
  fu_nm: [["acido propanoico", ["propanale", "propanone", "propan-1-olo"]],
    ["acido butanoico", ["butanale", "butanone", "acido propanoico"]],
    ["propanale", ["propanone", "acido propanoico", "propan-1-olo"]],
    ["butanale", ["butanone", "acido butanoico", "propanale"]],
    ["propanone", ["propanale", "propan-2-olo", "acido propanoico"]],
    ["butanone", ["butanale", "butan-2-olo", "acido butanoico"]],
    ["pentan-2-one", ["pentan-3-one", "pentanale", "pentan-2-olo"]],
    ["pentan-3-one", ["pentan-2-one", "pentanale", "pentan-3-olo"]],
    ["propan-1-olo", ["propan-2-olo", "propanale", "propanone"]],
    ["propan-2-olo", ["propan-1-olo", "propanone", "propanale"]],
    ["butan-1-olo", ["butan-2-olo", "butanale", "acido butanoico"]],
    ["butan-2-olo", ["butan-1-olo", "butanone", "butanale"]],
    ["acido metanoico", ["metanale", "acido etanoico", "metanolo"]],
    ["acido etanoico", ["etanale", "acido metanoico", "etanolo"]],
    ["etanolo", ["etanale", "metanolo", "acido etanoico"]],
    ["metanale", ["metanolo", "acido metanoico", "etanale"]],
    ["metilammina", ["etilammina", "metanolo", "metanale"]],
    ["etilammina", ["metilammina", "etanolo", "etanale"]]],
  fu_alc: { 1: "metanolo", 2: "etanolo", 3: "propan-1-olo", 5: "pentan-1-olo" },
  fu_ester: (a, o) => `${S.fu_pre[a]}anoato di ${S.fu_pre[o]}ile`,   // a, o: atomi di carbonio dell’acido e dell’alcol
  cb_nm: ["metano", "propano", "butano", "etanolo", "ottano", "idrogeno"],   // combustibili di COMB e FUEL
  // [grandezza, dimensioni, definizione (va nella domanda), passaggi della soluzione]
  di_dims: [["la velocità", "L·T⁻¹", "distanza / tempo", "L / T"],
    ["l’accelerazione", "L·T⁻²", "velocità / tempo", "L·T⁻¹ / T"],
    ["la forza", "M·L·T⁻²", "massa · accelerazione", "M · L·T⁻²"],
    ["l’energia", "M·L²·T⁻²", "forza · distanza", "M·L·T⁻² · L"],
    ["la potenza", "M·L²·T⁻³", "energia / tempo", "M·L²·T⁻² / T"],
    ["la pressione", "M·L⁻¹·T⁻²", "forza / superficie", "M·L·T⁻² / L²"],
    ["la densità", "M·L⁻³", "massa / volume", "M / L³"],
    ["il volume", "L³", "lunghezza · lunghezza · lunghezza", "L · L · L"],
    ["la frequenza", "T⁻¹", "1 / periodo; il periodo è un tempo", "1 / T"],
    ["la superficie", "L²", "lunghezza · lunghezza", "L · L"]],
  // È omogenea? [formula, sì/no, dimensioni del primo membro, del secondo]
  di_homog: [["x = v · t", 1, "L", "L·T⁻¹ · T = L"],
    ["x = v · t²", 0, "L", "L·T⁻¹ · T² = L·T"],
    ["v = a · t", 1, "L·T⁻¹", "L·T⁻² · T = L·T⁻¹"],
    ["v = a / t", 0, "L·T⁻¹", "L·T⁻² / T = L·T⁻³"],
    ["x = ½ a t²", 1, "L", "L·T⁻² · T² = L (½ non ha dimensioni)"],
    ["x = a · t", 0, "L", "L·T⁻² · T = L·T⁻¹ (una velocità)"],
    ["v² = 2 a x", 1, "L²·T⁻²", "L·T⁻² · L = L²·T⁻²"],
    ["v = 2 a x", 0, "L·T⁻¹", "L·T⁻² · L = L²·T⁻²"],
    ["F = m · a", 1, "M·L·T⁻²", "M · L·T⁻² = M·L·T⁻²"],
    ["F = m · v", 0, "M·L·T⁻²", "M · L·T⁻¹ = M·L·T⁻¹"],
    ["E = m g h", 1, "M·L²·T⁻²", "M · L·T⁻² · L = M·L²·T⁻²"],
    ["E = m g", 0, "M·L²·T⁻²", "M · L·T⁻² = M·L·T⁻² (una forza)"],
    ["t = d / v", 1, "T", "L / (L·T⁻¹) = T"],
    ["t = v / d", 0, "T", "L·T⁻¹ / L = T⁻¹"],
    ["v = √(2 g h)", 1, "L·T⁻¹", "√(L·T⁻² · L) = √(L²·T⁻²) = L·T⁻¹"],
    ["E = ½ m v", 0, "M·L²·T⁻²", "M · L·T⁻¹ = M·L·T⁻¹"],
    ["a = v / t", 1, "L·T⁻²", "L·T⁻¹ / T = L·T⁻²"],
    ["x = x₀ + v t", 1, "L", "L + L·T⁻¹ · T = L + L (ogni addendo, L)"],
    ["x = x₀ + v", 0, "L", "L + L·T⁻¹: non si possono sommare"],
    ["E = ½ m v²", 1, "M·L²·T⁻²", "M · (L·T⁻¹)² = M·L²·T⁻²"],
    ["p = F · S", 0, "M·L⁻¹·T⁻² (pressione)", "M·L·T⁻² · L² = M·L³·T⁻²"]],
  co_el: { 1: "idrogeno", 3: "litio", 4: "berillio", 5: "boro", 6: "carbonio", 7: "azoto", 8: "ossigeno", 9: "fluoro", 10: "neon", 11: "sodio", 12: "magnesio", 13: "alluminio", 14: "silicio", 15: "fosforo", 16: "zolfo", 17: "cloro", 18: "argon", 19: "potassio", 20: "calcio", 21: "scandio", 22: "titanio", 26: "ferro", 28: "nichel", 30: "zinco", 31: "gallio", 33: "arsenico", 34: "selenio", 35: "bromo", 36: "kripton" },
  // composti di SALT (gen, stesso ordine): [nome, acido di origine (o ""), nomi sbagliati (o null)]
  te_sn: [["idrossido di sodio", "", null],
    ["idrossido di potassio", "", null],
    ["idrossido di calcio", "", null],
    ["idrossido di magnesio", "", null],
    ["idrossido di alluminio", "", null],
    ["idrossido di ferro(III)", "", ["idrossido di ferro(II)", "ossido di ferro(III)", "idruro di ferro(III)"]],
    ["idrossido di ferro(II)", "", ["idrossido di ferro(III)", "ossido di ferro(II)", "idruro di ferro(II)"]],
    ["idrossido di rame(II)", "", ["idrossido di rame(I)", "ossido di rame(II)", "idruro di rame(II)"]],
    ["solfato di sodio", "solforico", ["solfito di sodio", "solfuro di sodio", "persolfato di sodio"]],
    ["solfito di sodio", "solforoso", ["solfato di sodio", "solfuro di sodio", "iposolfito di sodio"]],
    ["solfato di rame(II)", "solforico", ["solfato di rame(I)", "solfito di rame(II)", "solfuro di rame(II)"]],
    ["solfato di alluminio", "solforico", ["solfito di alluminio", "solfuro di alluminio", "persolfato di alluminio"]],
    ["solfato di ferro(III)", "solforico", ["solfato di ferro(II)", "solfito di ferro(III)", "solfuro di ferro(III)"]],
    ["solfato di ferro(II)", "solforico", ["solfato di ferro(III)", "solfito di ferro(II)", "solfuro di ferro(II)"]],
    ["nitrato di potassio", "nitrico", ["nitrito di potassio", "nitruro di potassio", "pernitrato di potassio"]],
    ["nitrito di potassio", "nitroso", ["nitrato di potassio", "nitruro di potassio", "iponitrito di potassio"]],
    ["nitrato di calcio", "nitrico", ["nitrito di calcio", "nitruro di calcio", "pernitrato di calcio"]],
    ["nitrato di argento", "nitrico", ["nitrito di argento", "nitruro di argento", "iponitrito di argento"]],
    ["carbonato di calcio", "carbonico", ["carbonito di calcio", "carburo di calcio", "percarbonato di calcio"]],
    ["carbonato di sodio", "carbonico", ["carbonito di sodio", "carburo di sodio", "percarbonato di sodio"]],
    ["fosfato di calcio", "fosforico", ["fosfito di calcio", "fosfuro di calcio", "ipofosfito di calcio"]],
    ["ipoclorito di sodio", "ipocloroso", ["clorito di sodio", "clorato di sodio", "cloruro di sodio"]],
    ["perclorato di potassio", "perclorico", ["clorato di potassio", "clorito di potassio", "cloruro di potassio"]],
    ["clorato di magnesio", "clorico", ["clorito di magnesio", "perclorato di magnesio", "cloruro di magnesio"]],
    ["ossido di alluminio", "", null],
    ["ossido di ferro(III)", "", null],
    ["ossido di magnesio", "", null],
    ["ossido di piombo(IV)", "", null],
    ["cloruro di calcio", "", null],
    ["cloruro di ferro(III)", "", null],
    ["solfuro di sodio", "", null]],
  // ossiacidi di ACID (gen, stesso ordine): [nome, nomi sbagliati]
  te_an: [["acido solforico", ["acido solforoso", "acido iposolforoso", "acido persolforico"]],
    ["acido solforoso", ["acido solforico", "acido iposolforoso", "acido persolforico"]],
    ["acido nitrico", ["acido nitroso", "acido iponitroso", "acido pernitrico"]],
    ["acido nitroso", ["acido nitrico", "acido iponitroso", "acido pernitrico"]],
    ["acido carbonico", ["acido carbonoso", "acido percarbonico", "acido ipocarbonoso"]],
    ["acido fosforico", ["acido fosforoso", "acido ipofosforoso", "acido perfosforico"]],
    ["acido perclorico", ["acido clorico", "acido cloroso", "acido ipocloroso"]],
    ["acido clorico", ["acido perclorico", "acido cloroso", "acido ipocloroso"]],
    ["acido cloroso", ["acido clorico", "acido ipocloroso", "acido perclorico"]],
    ["acido ipocloroso", ["acido cloroso", "acido cloridrico", "acido perclorico"]],
    ["acido bromico", ["acido perbromico", "acido bromoso", "acido ipobromoso"]]],
  hc_pre: ["met", "et", "prop", "but", "pent", "es", "ept", "ott"],
  hc_nm: (n, t) => S.hc_pre[n - 1] + ["ano", "ene", "ino"][t],   // alcano, alchene o alchino con n atomi di carbonio (senza posizione)
  dz_dir: [["est", "nord"], ["nord", "ovest"], ["ovest", "sud"], ["sud", "est"]],
  nw_coh: ["Un razzo ad acqua", "Un modellino di razzo", "Un piccolo razzo", "Un razzo"],
  nw_astro: ["sulla Luna", "su Marte", "su Giove", "su Venere"],   // con la preposizione: «Quanto peserà sulla Luna…?»
  gv_nm: ["Mercurio", "Venere", "Marte", "Cerere", "Giove", "Saturno", "Un asteroide"],
  liq: ["acqua", "acqua di mare", "olio", "alcol", "acqua dolce", "mercurio"],
  em_mat: ["alluminio", "ferro", "rame", "piombo", "oro", "vetro", "argento"],
  // [oggetto con la preposizione, lunghezza (m), larghezza (m)]
  at_obj: [["su una finestra", 1, 1.2], ["su una finestra", 0.8, 1], ["sul piano di un tavolo", 1, 0.8], ["su una porta", 0.8, 2], ["su un foglio A4", 0.21, 0.297], ["sullo schermo di un cellulare", 0.07, 0.15], ["su un tavolo da cucina", 1.2, 0.8], ["su un libro aperto", 0.3, 0.2]],
  // apparecchi di casa: [nome, potenza (W), ore al giorno]
  tr_apar: [["Un forno", 2000, 0.75],
    ["Una lampadina LED", 10, 5],
    ["Una lampadina a incandescenza", 60, 5],
    ["Un piccolo server", 150, 24],
    ["Una stufa elettrica", 1500, 3],
    ["Un televisore", 100, 4],
    ["Un computer", 200, 3],
    ["Una lavatrice", 2000, 1],
    ["Un asciugacapelli", 1800, 0.25],
    ["Un condizionatore", 1200, 6]],
});
// ── Ultimo ritocco dell’esercizio intero (gen/fq10.js chiama S.fq10.post dopo gli arrotondamenti) ──
// Niente IT.wrap(S): fin cerca i numeri nella soluzione, e lì prima non ci devono essere né U+00A0 né punti delle migliaia.
// IT.tidy: 12.500 e U+00A0 davanti a cm, kg, N, J, mol, Pa, °C…; UNIT: quello che lì manca;
// ESP: unità dopo una potenza (10⁻¹⁹ J, 10<sup>−3</sup> mol/L).
const UNIT = /(\d(?:<\/b>)?) (?=(?:atm|mmHg|MHz|n[mN]|rad|giri\/min|UA|anni|giorni|volte)(?![\p{L}\d]))/gu;
const ESP = /((?:[⁰¹²³⁴⁵⁶⁷⁸⁹]|<\/sup>)(?:<\/b>)?) (?=(?:m[²³]?|kg|s|J|N|Pa|Hz|nN|mol)(?![\p{L}\d²³]))/gu;
const fx = s => IT.tidy(s).replace(UNIT, "$1\u00a0").replace(ESP, "$1\u00a0");
// altri modi di scrivere l’unità che compare nella soluzione, oltre a quelli che il motore riconosce da solo
const SAME = { UA: ["unità astronomiche", "unità astronomica", "au"], "rad/s": ["s⁻¹", "s-1", "s^-1", "radianti al secondo"], Hz: ["s⁻¹", "s-1", "s^-1"], nN: ["nanonewton"],
  "mol/L": ["M", "mol·L⁻¹", "molare"], Pa: ["N/m²", "N/m2", "N/m^2"], J: ["Nm", "N·m"], W: ["J/s"], L: ["dm³", "dm3", "dm^3"], mL: ["cm³", "cm3", "cm^3"] };
const alias = it => {
  if (it.opts || it.fields || it.kind === "text") return [];
  const u = [], b = (/<b>[^<]*?\d ?([^<\d]*)<\/b>/.exec(it.sol) || [])[1] || "";
  u.push(...(SAME[b] || []));
  if (b === "m/s²" && /Quanto vale g /.test(it.q)) u.push("N/kg");
  if (/^Quante volte/.test(it.q)) u.push("volte");
  if (/^Quante moli di gas/.test(it.q)) u.push("mol di gas", "moli di gas");
  if (/^Quante moli di soluto/.test(it.q)) u.push("mol di soluto", "moli di soluto");
  if (/^Quanti elettroni/.test(it.q)) u.push("elettroni", "elettrone", "e⁻", "e-");
  if (/^Quanti atomi di idrogeno/.test(it.q)) u.push("atomi", "atomi di idrogeno", "H");
  // «88 g CO2», «88 g di CO₂», «50 mL di NaOH», «36 g di acqua», «5,6 L di H2»
  const st = /(Quanti grammi|Quanti mL|Quale volume|Quale massa \(g\)) di ((?:[A-Z][a-z]?(?:<sub>\d+<\/sub>|[₀-₉])?)+(?![a-z])|acqua)/.exec(it.q);
  if (st) {
    const x = st[2].replace(/<[^>]*>/g, "").replace(/[₀-₉]/g, c => "₀₁₂₃₄₅₆₇₈₉".indexOf(c)), y = x.replace(/\d/g, c => "₀₁₂₃₄₅₆₇₈₉"[c]);
    for (const e of /mL/.test(st[1]) ? ["mL", "ml", "millilitri"] : /volume/.test(st[1]) ? ["L", "l", "litri"] : ["g", "grammi"]) for (const z of new Set([x, y])) u.push(`${e} ${z}`, `${e} di ${z}`);
  }
  return u;
};
S.post = it => {
  // numero di ossidazione con il segno, come nella soluzione (+6); «6» vale lo stesso
  if (!it.ansHtml && !it.opts && /numero di ossidazione/.test(it.q)) { const m = /<b>([+−]\d+)<\/b>/.exec(it.sol); if (m) it.ansHtml = m[1]; }
  const more = alias(it);
  if (more.length) it.unit = [].concat(it.unit || [], more);
  for (const k of ["q", "sol", "hint", "ansHtml"]) if (typeof it[k] === "string") it[k] = fx(it[k]);
  if (Array.isArray(it.opts)) it.opts = it.opts.map(fx);
  (it.fields || []).forEach(f => { for (const k of ["label", "ansHtml"]) if (typeof f[k] === "string") f[k] = fx(f[k]); });
  return it;
};
})();
