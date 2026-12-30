/* WikiAula — testi e banche di gen/fis12.js (Fisica, 4ª superiore), in italiano.
   Simboli come nelle lezioni: k₀ (Coulomb); L = lavoro (L_campo, L_est), oppure lunghezza di un filo, di un solenoide, di una sbarretta, di una corda:
   un solo significato per esercizio; v_o, v_fuga; λ_oss, λ_em; Φ_B, ε, ε₀ (valore massimo), V_eff, ε_eff, P_persa; A, ω (pulsazione), φ₀; f′, v_o, v_s (Doppler); î, r̂, î_L.
   Ottica: 1/p + 1/q = 1/f per lenti e specchi e G = −q/p con il segno (real_positivo e aumento_con_signo in gen/fis12.js):
   q > 0 immagine reale, q < 0 virtuale; f > 0 lente convergente e specchio concavo, f < 0 divergente e convesso; G > 0 diritta, G < 0 capovolta; D in diottrie.
   L_e, f₀, V_a (effetto fotoelettrico); γ, Δt₀, L₀; Δm, E_l (energia di legame), T_1/2.
   Niente IT.wrap(S): fin (gen/fis12.js) cerca i numeri nella soluzione prima di arrotondare; spazi unificatori,
   punto delle migliaia e unità equivalenti li mette S.post, in fondo al file. */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const { il, cap } = IT;
const S = G.fis12 = G.fis12 || {};
const MK = "\u2063";                                             // segno di gen/fis12.js per i valori arrotondati
const SEP = "\u2062";                                            // vedi S.EE.s0
const UG = "\u2061";                                             // «≈» che fin non cambia più in «=»; lo scrive S.post
const gl = (...a) => a.some(s => s === "≈" || String(s).includes(MK)) ? UG : "=";    // il conto prosegue con un valore arrotondato (o c’è già un «≈»)
const nudo = s => String(s).split(MK).join("");
const dieci = e => `10<sup>${e < 0 ? "−" + -e : e}</sup>`;
const per = (m, e) => `${m} · ${dieci(e)}`;
const zp = s => /10<sup>/.test(String(s)) ? `(${s})` : String(s);    // una potenza di dieci dentro un prodotto o un divisore: tra parentesi
const pn = s => String(s).startsWith("−") ? `(${s})` : String(s);    // (−3)
const senzaSegno = s => String(s).replace(/^[+−]/, "");
const sub = (a, b) => `${a}<sub>${b}</sub>`;
const terzo = s => /,\d{3}$/.test(nudo(s));                      // distanza o versore con 3 decimali: arrotondato (5/13)
const ugd = s => terzo(s) ? "≈" : "=";
const versore = (x, y) => `versore ${terzo(x) || terzo(y) ? "≈ " : ""}(${x}; ${y})`;
const inv = s => /^−/.test(s) ? `1/(${s})` : `1/${s}`;           // 1/(−20)
const G11 = per("6,67", -11), GMT = per("3,98", 14), K9 = per(9, 9), MU0 = per("4π", -7), QE = per("1,6", -19), ME = per("9,1", -31), MP = per("1,67", -27), HP = per("6,63", -34), C8 = per(3, 8), EPS = per("8,85", -12), MEV = per("1,6", -13);
const gG = `G = ${G11} N·m²/kg²`, gGM = `GM = ${GMT} m³/s²; R = 6370 km`, gk = `k₀ = ${K9} N·m²/C²`, gmu = `μ₀ = ${MU0} T·m/A`, gh = `h = ${HP} J·s`, gm = `m = ${ME} kg`, ge = `e = ${QE} C`, gc = `c = ${C8} m/s`, geps = `ε₀ = ${EPS} C²/(N·m²)`;
const g98 = "g = 9,8 m/s²", gu = "1 u corrisponde a 931,5 MeV", ghc = "hc ≈ 1240 eV·nm", suono = "velocità del suono: 340 m/s", SI = "(SI)";
const EC = sub("E", "c"), EP = sub("E", "p"), EM = sub("E", "m"), ECM = sub("E", "c,max"), EF = sub("E", "fotone"), LE = sub("L", "e"), VA = sub("V", "a"), EL = sub("E", "l"), TD = sub("T", "1/2");
const VO = sub("v", "o"), VS = sub("v", "s"), VF = sub("v", "fuga"), VY = sub("v", "y"), PB = sub("Φ", "B"), EFF = sub("ε", "eff"), EMAX = sub("ε", "max"), PP = sub("P", "persa");
const V_P = sub("V", "P"), V_Q = sub("V", "Q"), V_A = sub("V", "A"), V_B = sub("V", "B"), LC = sub("L", "campo"), LX = sub("L", "est"), MPR = sub("m", "p"), GT = "G", IL_ = sub("î", "L");
const ecu = s => String(s).replace(/(\d)·(?=\p{L})/gu, "$1 · ");      // y = 0,02·sen(…) → 0,02 · sen(…)
// Valori intermedi arrotondati con i loro zeri finali: fisso("6,9", 2) → 6,90 (k decimali); cif3 → 3 cifre significative, solo se c’è il segno MK
const fisso = (s, k) => { const [i, f = ""] = String(s).split(","); return `${i},${f.padEnd(k, "0")}`; };
const cif3 = s => String(s).includes(MK) ? String(s).replace(/^([^\d]*)(\d+)(?:,(\d+))?/, (m, v, i, f = "") => { const k = Math.max(0, i === "0" ? f.length : 3 - i.length), n = f ? `${i},${f}` : i; return v + (k ? fisso(n, k) : n); }) : s;
const migliaia = s => String(s).replace(/(\d),(\d\d)( · 10<sup>3<\/sup>|·10<sup>3<\/sup>)$/, "$1$20");   // −1,81 · 10³ → −1810, come la risposta che si vede
// Percentuale con l’articolo: «il 3,1%», «lo 0,03%», «circa l’1,24%»
const quota = s => { const x = +nudo(s).replace(",", "."), y = +x.toPrecision(3), t = window.WA.H.dec(y, 8); return (String(s).includes(MK) || y !== x ? "circa " : "") + il(`${t}%`); };
const SEGNO_Q = "Scrivi q con il suo segno (negativo se l’immagine è virtuale).";
const immagine = (real, capo, mayor) => `L’immagine è ${real ? "reale" : "virtuale"}, ${capo ? "capovolta" : "diritta"} e ${mayor > 0 ? "più grande" : mayor < 0 ? "più piccola" : "della stessa grandezza"} dell’oggetto.`;
const conta = (n, uno, altri) => `${n} ${nudo(n) === "1" ? uno : altri}`, sp = n => conta(n, "spira", "spire");      // 1 spira, 50 spire
const diottrie = n => /^[−+]?1$/.test(nudo(n)) ? "diottria" : "diottrie";
Object.assign(S, {
  // Convenzione italiana in gen/fis12.js: distanze positive per ciò che è reale, ingrandimento con il segno (G = −q/p)
  real_positivo: true,
  aumento_con_signo: true,
  // ── Gravitazione ── («sulla superficie …»)
  pl_n: ["della Terra", "di Marte", "della Luna", "di Giove", "di Venere"],
  cg_q: [(n, M, R) => `Calcola l’intensità del campo gravitazionale (N/kg) sulla superficie ${n} (M = ${M} kg; R = ${R} m; ${gG}).`,
    k => `Quanto vale g (N/kg) a un’altezza uguale ${k === 1 ? "al raggio terrestre" : `a ${k} raggi terrestri`} sopra la superficie della Terra? (g₀ = 9,8 N/kg)`,
    (m1, m2, d) => `Due masse di ${m1} kg e di ${m2} kg si trovano a ${d} m di distanza. A quale distanza (m) dalla prima si annulla il campo gravitazionale tra le due masse?`],
  cg_s: [(M, R, r) => `g = GM/R² = ${G11} · ${M} / (${R})² = <b>${r} N/kg</b>`,
    (k, r) => `r = R + ${k === 1 ? "" : k}R = ${k + 1}R, quindi g = g₀ · R²/r² = 9,8 / ${k + 1}² = 9,8 / ${(k + 1) ** 2} = <b>${r} N/kg</b>`,
    (m1, m2, s, d, s1, r) => `A una distanza x dalla prima massa i due campi hanno lo stesso modulo e G si semplifica: ${m1}/x² = ${m2}/(d − x)². Estraiamo la radice (è tutto positivo): (d − x)/x = √(${m2}/${m1}) = ${s}, quindi d − x ${gl(s)} ${s} · x e x = d/(1 + ${s}) = ${d} / ${s1} = <b>${r} m</b>. Il punto è più vicino alla massa minore.`],
  eg_q: [(n, M, R) => `Calcola la velocità di fuga (km/s) dalla superficie ${n} (M = ${M} kg; R = ${R} m; ${gG}).`,
    (n, M, R) => `Calcola il potenziale gravitazionale (MJ/kg) sulla superficie ${n} (M = ${M} kg; R = ${R} m; ${gG}). Scrivi anche il segno.`],
  eg_s: [(M, R, vms, v) => `${VF} = √(2GM/R) = √(2 · ${G11} · ${M} / (${R})) ≈ ${vms} m/s ≈ <b>${v} km/s</b>`,
    (M, R, V, r) => `V = −GM/R = −${G11} · ${M} / (${R}) = ${V} J/kg = <b>${migliaia(r)} MJ/kg</b> (negativo, perché il potenziale è zero all’infinito)`],
  sa_q: [h => `A quale velocità (km/s) si muove un satellite in orbita circolare a ${h} km di altezza sopra la Terra? (${gGM})`,
    h => `Qual è il periodo (min) di un satellite in orbita circolare a ${h} km di altezza sopra la Terra? (${gGM})`,
    (rp, vp, ra) => `Una cometa passa al perielio, a ${rp} UA dal Sole, con una velocità di ${vp} km/s. A quale velocità (km/s) passa all’afelio, a ${ra} UA dal Sole?`],
  sa_s: [(h, r, vms, v) => `r = R + h = 6370 km + ${h} km = ${r} m (dal <b>centro</b> della Terra e in metri). ${VO} = √(GM/r) = √(${GMT} / (${r})) ≈ ${vms} m/s ≈ <b>${v} km/s</b>`,
    (h, r, ts, t) => `r = R + h = 6370 km + ${h} km = ${r} m. T = 2π · √(r³/(GM)) = 2π · √((${r})³ / (${GMT})) ≈ ${ts} s; ${ts} / 60 ≈ <b>${t} min</b>`,
    (rp, vp, ra, r) => `Al perielio e all’afelio la velocità è perpendicolare al raggio e il momento angolare si conserva: ${sub("r", "p")} · ${sub("v", "p")} = ${sub("r", "a")} · ${sub("v", "a")}, quindi ${sub("v", "a")} = ${sub("r", "p")} · ${sub("v", "p")}/${sub("r", "a")} = ${rp} · ${nudo(vp)} / ${ra} = <b>${r} km/s</b> (le UA si semplificano).`],
  hu_q: [(d, h) => `Con H₀ = ${h} (km/s)/Mpc, a quale velocità (km/s) si allontana una galassia che si trova a ${d} Mpc da noi?`,
    v => `Con H₀ = 70 (km/s)/Mpc, a quale distanza (Mpc) si trova una galassia che si allontana da noi a ${v} km/s?`],
  hu_s: [(h, d, r) => `v = H₀ · d = ${h} · ${d} = <b>${r} km/s</b>`, (v, r) => `d = v/H₀ = ${v} / 70 = <b>${r} Mpc</b>`],
  rayas: [["Hα dell’idrogeno", 656.3], ["Hβ dell’idrogeno", 486.1], ["K del calcio", 393.4], ["H del calcio", 396.8]],
  hu_zq: (raya, l0, l) => `La riga ${raya}, che in laboratorio ha una lunghezza d’onda di ${l0} nm, compare a ${l} nm nello spettro di una galassia. Calcola lo spostamento verso il rosso z, la velocità con cui la galassia si allontana (km/s) e la sua distanza (Mpc). (c = ${per(3, 5)} km/s; H₀ = 70 (km/s)/Mpc)`,
  hu_fv: "v (km/s)", hu_fd: "d (Mpc)",
  hu_zs: (l, l0, z, v, d) => `z = (${sub("λ", "oss")} − ${sub("λ", "em")})/${sub("λ", "em")} = (${l} − ${l0}) / ${l0} = <b>${z}</b>. v = z · c = (${l} − ${l0}) / ${l0} · ${per(3, 5)} = <b>${v} km/s</b>. d = v/H₀ = ${v} / 70 = <b>${d} Mpc</b>.`,
  hu_eq: h => `Quale età approssimativa dell’universo (in miliardi di anni) si ricava da 1/H₀ con H₀ = ${h} (km/s)/Mpc? (1 Mpc = ${per("3,09", 19)} km; 1 anno = ${per("3,16", 7)} s)`,
  hu_es: (h, s, y) => `I km si semplificano: 1/H₀ = ${per("3,09", 19)} km / (${h} km/s) ≈ ${s} s. Dividiamo per i secondi di un anno: ${s} s / (${per("3,16", 7)} s/anno) ≈ <b>${y} miliardi di anni</b>.`,

  // ── Campo elettrico ──
  ce_q: [(q, r) => `Quale campo elettrico (kN/C) crea una carica di ${q} μC a ${r} m di distanza? (${gk})`,
    (q1, q2, r) => `Con quale forza (N) si respingono due cariche di ${q1} μC e di ${q2} μC a ${r} m di distanza? (${gk})`,
    (q, d) => `Una carica di +${q} μC e una di −${q} μC si trovano a ${d} m di distanza. Quanto vale il campo elettrico (kN/C) nel punto medio? (${gk})`,
    (q1, q2, d) => `Due cariche di +${q1} μC e di +${q2} μC si trovano a ${d} m di distanza. A quale distanza (m) dalla prima si annulla il campo elettrico?`,
    (m, q, th) => `Una pallina di ${m} g con carica +${q} μC è appesa a un filo in un campo elettrico orizzontale, e il filo si inclina di ${th}° rispetto alla verticale. Quanto vale il campo (N/C)? (${g98})`],
  ce_s: [(q, r, e) => `E = k₀ · |Q|/r² = ${K9} · ${per(q, -6)} / ${r}² N/C = <b>${e} kN/C</b>`,
    (q1, q2, r, F) => `F = k₀ · q₁q₂/r² = ${K9} · ${per(q1, -6)} · ${per(q2, -6)} / ${r}² = <b>${F} N</b>`,
    (q, r, e1, e) => `Ogni carica è a ${r} m dal punto medio: E₁ = E₂ = ${K9} · ${per(q, -6)} / ${r}² N/C = ${e1} kN/C. I due campi puntano verso la carica negativa e si sommano: E = 2 · ${e1} = <b>${e} kN/C</b>`,
    (q1, q2, s, d, s1, r) => `Le due cariche sono positive: tra le cariche i loro campi hanno versi opposti. A una distanza x dalla prima: ${q1}/x² = ${q2}/(d − x)². Estraiamo la radice: (d − x)/x = √(${q2}/${q1}) = ${s}, quindi x = d/(1 + ${s}) = ${d} / ${s1} = <b>${r} m</b>. Il punto è più vicino alla carica minore.`,
    (th, m, t, q, e) => `All’equilibrio, T · cos ${th}° = m · g e T · sin ${th}° = q · E. Dividiamo le due equazioni: tan ${th}° = q · E/(m · g), quindi E = m · g · tan ${th}°/q = ${per(m, -3)} · 9,8 · tan ${th}° / (${per(q, -6)}) ≈ <b>${e} N/C</b>`],
  po_q: [(q, r) => `Quale potenziale elettrico (kV) crea una carica di ${q} μC a ${r} m di distanza? (${gk})`,
    V => `Un elettrone parte da fermo ed è accelerato da una differenza di potenziale di ${V} V. Quale velocità raggiunge? Esprimi il risultato in unità di ${dieci(6)} m/s. (${ge}; ${gm})`,
    (V, d) => `Tra due piastre a ${d} cm di distanza c’è una differenza di potenziale di ${V} V. Quanto vale il campo elettrico (V/m)?`,
    (Q, q, r1, r2) => `Quale lavoro (mJ) compie il campo di una carica di ${Q} μC quando una carica di ${q} μC passa da ${r1} m a ${r2} m di distanza? (${gk})`],
  po_s: [(q, r, v) => `V = k₀ · Q/r = ${K9} · ${per(q, -6)} / ${r} V = <b>${v} kV</b>`,
    (V, r) => `½ · m · v² = e · ΔV, quindi v = √(2 · e · ΔV/m) = √(2 · ${QE} · ${V} / (${ME})) ≈ <b>${per(r, 6)} m/s</b>`,
    (V, d, r, aprox) => `E = ΔV/d = ${V} V / ${d} m ${aprox ? UG : "="} <b>${r} V/m</b>`,
    (Q, r1, r2, va, vb, q, dv, r) => `${V_A} = ${K9} · ${per(Q, -6)} / ${r1} V = ${va} kV; ${V_B} = ${K9} · ${per(Q, -6)} / ${r2} V = ${vb} kV. ${LC} = q · (${V_A} − ${V_B}) = ${per(q, -6)} C · ${per(dv, 3)} V = <b>${r} mJ</b> (positivo: la carica si allontana da sola)`],
  ga_q: [q => `Qual è il flusso elettrico attraverso una superficie chiusa che racchiude una carica di ${q} μC? Esprimi il risultato in unità di ${dieci(5)} N·m²/C. (${geps})`,
    (R, q, r) => `Una sfera conduttrice di ${R} cm di raggio ha una carica di ${q} nC. Quanto vale il campo elettrico (N/C) a ${r} cm dal centro? (${gk})`,
    (l, r) => `Un filo molto lungo ha una carica di ${l} nC per ogni metro. Quale campo elettrico (N/C) crea a ${r} cm di distanza? (${geps})`],
  ga_s: [(q, F, r) => `Teorema di Gauss: Φ = ${sub("Q", "int")}/ε₀ = ${per(q, -6)} / (${EPS}) = <b>${per(r, 5)} N·m²/C</b>, qualunque sia la forma della superficie.`,
    (inside, q, r, e) => inside ? `All’interno di un conduttore in equilibrio elettrostatico il campo vale <b>0 N/C</b>: la carica si trova sulla superficie.` : `All’esterno la sfera si comporta come una carica puntiforme posta nel suo centro: E = k₀ · Q/r² = ${K9} · ${per(q, -9)} / ${r}² = <b>${e} N/C</b>`,
    (l, r, e) => `Con un cilindro coassiale come superficie gaussiana: E = λ/(2π · ε₀ · r) = ${per(l, -9)} / (2π · ${EPS} · ${r}) = <b>${e} N/C</b>, perpendicolare al filo.`],

  // ── Campo magnetico ── (qui L è una lunghezza)
  lo_p: ["protone", "elettrone"],
  lo_q: [(p, v, B) => `Un ${p} entra a ${per(v, 6)} m/s perpendicolarmente a un campo magnetico di ${B} T. Quale raggio (cm) ha la sua traiettoria? (${ge}; ${p === "protone" ? `m = ${MP} kg` : gm})`,
    (E, B) => `In un selettore di velocità, E = ${E} N/C e B = ${B} T. Quale velocità (km/s) hanno le particelle che non vengono deviate?`,
    (v, B) => `Un protone si muove a ${per(v, 5)} m/s perpendicolarmente a un campo magnetico di ${B} T. Quale forza (fN) subisce? (1 fN = 1 femtonewton = ${dieci(-15)} N; ${ge})`],
  lo_s: [(m, v, B, Rm, r) => `|q| · v · B = m · v²/R, quindi R = m · v/(|q| · B) = ${m} · ${per(v, 6)} / (${QE} · ${B}) m = <b>${r} cm</b>`,
    (E, B, v, r) => `Non vengono deviate se q · E = q · v · B: v = E/B = ${E} / ${B} = ${v} m/s = <b>${r} km/s</b>`,
    (v, B, F, r) => `F = q · v · B · sin 90° = ${QE} · ${per(v, 5)} · ${B} = ${F} N = <b>${r} fN</b>`],
  co_q: [(I, d) => `Quale campo magnetico (μT) crea un filo rettilineo molto lungo, percorso da ${I} A, a ${d} cm di distanza? (${gmu})`,
    (N, L, I) => `Un solenoide lungo ${L} cm ha ${sp(N)} ed è percorso da ${I} A. Quanto vale il campo magnetico (mT) al suo interno? (${gmu})`,
    (I, R) => `Quale campo magnetico (μT) crea nel suo centro una spira circolare di ${R} cm di raggio, percorsa da ${I} A? (${gmu})`,
    (I1, I2, d) => `Due fili paralleli molto lunghi, a ${d} cm di distanza, sono percorsi da ${I1} A e da ${I2} A. Quale forza per ogni metro di lunghezza (mN/m) esercitano l’uno sull’altro? (${gmu})`,
    (N, I, r) => `Un toroide di ${sp(N)} è percorso da ${I} A. Quanto vale il campo magnetico (mT) al suo interno, a ${r} cm dal centro? (${gmu})`],
  co_s: [(I, d, r) => `B = μ₀ · I/(2π · d) = ${MU0} · ${I} / (2π · ${d}) T = <b>${r} μT</b> (d in metri)`,
    (N, I, L, r) => `B = μ₀ · N · I/L = ${MU0} · ${N} · ${I} / ${L} T = <b>${r} mT</b> (L, la lunghezza, in metri)`,
    (I, R, r) => `B = μ₀ · I/(2R) = ${MU0} · ${I} / (2 · ${R}) T = <b>${r} μT</b> (R in metri)`,
    (I1, I2, d, r) => `F/L = μ₀ · I₁ · I₂/(2π · d) = ${MU0} · ${I1} · ${I2} / (2π · ${d}) N/m = <b>${r} mN/m</b>`,
    (N, I, r, b) => `Legge di Ampère con una circonferenza di raggio r dentro il toroide: B · 2πr = μ₀ · N · I, quindi B = μ₀ · N · I/(2π · r) = ${MU0} · ${N} · ${I} / (2π · ${r}) T = <b>${b} mT</b>`],

  // ── Induzione ──
  fa_q: [(N, S, B, t) => `Una bobina di ${sp(N)} di ${S} cm² è perpendicolare a un campo magnetico che passa da ${B} T a 0 in ${t} s. Quanto vale, in valore assoluto, la f.e.m. indotta (V)?`,
    (B, L, v) => `Una sbarretta di ${L} m si muove a ${v} m/s in un campo magnetico di ${B} T; la sbarretta, la sua velocità e il campo sono perpendicolari tra loro. Quanto vale, in valore assoluto, la f.e.m. indotta (V)?`,
    (B, L, v, R) => `Una sbarretta di ${L} m scorre a ${v} m/s su due binari conduttori, in un campo magnetico di ${B} T perpendicolare al circuito, che ha una resistenza di ${R} Ω. Quale intensità di corrente (A) circola?`],
  fa_s: [(B, S, dphi, N, t, r) => `Flusso iniziale attraverso ogni spira: ${PB} = B · S = ${B} · ${S} = ${dphi} Wb (S in m²); alla fine è 0. |ε| = N · |Δ${PB}|/Δt = ${N} · ${zp(dphi)} / ${t} = <b>${r} V</b>`,
    (B, L, v, r) => `|ε| = B · L · v = ${B} · ${L} · ${v} = <b>${r} V</b>`,
    (B, L, v, e, R, r) => `|ε| = B · L · v = ${B} · ${L} · ${v} = ${e} V; I = |ε|/R = ${e} / ${R} = <b>${r} A</b>`],
  tr_v1: [24, 230, 400], tr_red: 230, tr_v2: [5, 12, 23, 46], tr_n1: [460, 920, 2300], tr_f: 50,   // tensioni (V), spire e frequenza della rete (Hz); i 50 Hz sono scritti anche in tr_s[3] e in S.TR
  tr_q: [(N1, N2, V1) => `Un trasformatore ha ${sp(N1)} nel primario e ${N2} nel secondario. Se al primario arrivano ${V1} V, quale tensione (V) dà il secondario?`,
    (V1, V2, N1) => `Un trasformatore abbassa la tensione da ${V1} V a ${V2} V e il suo primario ha ${sp(N1)}. Quante spire ha il secondario?`,
    (V1, V2, I2) => `Un trasformatore ideale abbassa la tensione da ${V1} V a ${V2} V e il secondario fornisce ${I2} A. Quale intensità di corrente (A) assorbe il primario?`,
    (N, S, B, f) => `Una bobina di ${sp(N)} di ${S} m² fa ${f} giri al secondo in un campo magnetico di ${B} T. Quanto vale la f.e.m. massima (V)?`],
  tr_s: [(V1, N2, N1, r) => `V₂/V₁ = N₂/N₁, quindi V₂ = V₁ · N₂/N₁ = ${V1} · ${N2} / ${N1} = <b>${r} V</b>`,
    (N1, V2, V1, r) => `N₂ = N₁ · V₂/V₁ = ${N1} · ${V2} / ${V1} = <b>${sp(r)}</b>`,
    (V2, I2, V1, r) => `La potenza si conserva: V₁ · I₁ = V₂ · I₂, quindi I₁ = V₂ · I₂/V₁ = ${V2} · ${I2} / ${V1} = <b>${r} A</b>`,
    (N, B, S, r) => `ω = 2πf = 2π · 50 ≈ 314,2 rad/s; ε₀ = N · B · S · ω ≈ ${N} · ${B} · ${S} · 314,2 ≈ <b>${r} V</b>`],

  // ── Oscillazioni e onde ──
  ma_q: [(A, w) => `Un oscillatore si muove secondo x = ${A} · sin(${w}t) ${SI}. Quanto vale la sua velocità massima (m/s)?`,
    (A, w) => `Un oscillatore si muove secondo x = ${A} · sin(${w}t) ${SI}. Quanto vale la sua accelerazione massima (m/s²)?`,
    (m, k) => `Qual è il periodo (s) di una massa di ${m} kg appesa a una molla di ${k} N/m?`,
    L => `Qual è il periodo (s) di un pendolo semplice di ${L} m? (${g98})`,
    (k, A, x) => `Un oscillatore con k = ${k} N/m ha un’ampiezza di ${A} m. Quale energia cinetica (J) ha nel punto x = ${x} m?`],
  ma_s: [(w, A, r) => `ω = ${w} rad/s; ${sub("v", "max")} = A · ω = ${A} · ${w} = <b>${r} m/s</b>`,
    (w, A, r) => `ω = ${w} rad/s; ${sub("a", "max")} = A · ω² = ${A} · ${w === "π" ? w : `(${w})`}² = <b>${r} m/s²</b>`,
    (m, k, r) => `T = 2π · √(m/k) = 2π · √(${m} / ${k}) = <b>${r} s</b>`,
    (L, r) => `T = 2π · √(L/g) = 2π · √(${L} / 9,8) = <b>${r} s</b> (L è la lunghezza del filo)`,
    (k, A, e, x, ep, r) => `E = ½ · k · A² = ½ · ${k} · ${A}² = ${e} J; ${EP} = ½ · k · x² = ½ · ${k} · ${x}² = ${ep} J; ${EC} = E − ${EP} = ${e} − ${ep} = <b>${r} J</b>`],
  on_q: (eq, what) => `Un’onda ha equazione ${ecu(eq)} ${SI}. Quanto vale ${what}?`,
  on_w: ["la sua lunghezza d’onda (m)", "la sua frequenza (Hz)", "la sua velocità di propagazione (m/s)", "la velocità massima di vibrazione di un punto (m/s)"],
  on_s: [o => `Confrontiamo con y = A · sin(ωt ∓ kx): k = ${o.k} rad/m, quindi λ = 2π/k = 2π / ${o.k === "π" ? o.k : `(${o.k})`} = <b>${o.l} m</b>`,
    o => `Confrontiamo con y = A · sin(ωt ∓ kx): ω = ${o.w} rad/s, quindi f = ω/(2π) = ${o.w} / (2π) = <b>${o.f} Hz</b>`,
    o => `ω = ${o.w} rad/s, quindi f = ω/(2π) = ${o.f} Hz; k = ${o.k} rad/m, quindi λ = 2π/k = ${o.l} m. v = λ · f = ${o.l} · ${o.f} = <b>${o.v} m/s</b> (lo stesso valore di ω/k)`,
    o => `Ogni punto vibra con ${VY} = A · ω · cos(ωt ∓ kx), che è massima quando il coseno vale 1: ${sub("v", "y,max")} = A · ω = ${o.A} · ${o.w} = <b>${o.r} m/s</b>. Non è la velocità di propagazione dell’onda (v = λ · f = ${o.v} m/s).`],
  fe_q: [(x1, x2, l) => `Due sorgenti coerenti emettono in fase onde con λ = ${l} m. Che interferenza c’è in un punto a ${x1} m da una sorgente e a ${x2} m dall’altra?`,
    (L, v, n) => `In una corda di ${L} m, fissata alle due estremità, le onde viaggiano a ${v} m/s. Qual è la frequenza (Hz) della ${window.WA.H.ord(n, true)} armonica${n === 1 ? " (la fondamentale)" : ""}?`,
    l => `Quale distanza (m) c’è tra due nodi consecutivi di un’onda stazionaria con λ = ${l} m?`],
  fe_o: ["Costruttiva", "Distruttiva"],
  fe_s: [(d, l, k, n) => `Differenza di cammino: Δx = ${d} m = ${n} · λ (λ = ${l} m). ${k === 0 ? "È un numero intero di lunghezze d’onda: le onde arrivano in fase e l’interferenza è <b>costruttiva</b>." : "È un numero dispari di mezze lunghezze d’onda, (2n + 1) · λ/2: le onde arrivano in opposizione di fase e l’interferenza è <b>distruttiva</b>."}`,
    (n, v, L, r) => `${sub("f", "n")} = n · v/(2L) = ${n} · ${v} / (2 · ${L}) = <b>${r} Hz</b> (L è la lunghezza della corda)`,
    (l, r) => `Tra due nodi consecutivi c’è mezza lunghezza d’onda: λ/2 = ${l} / 2 = <b>${r} m</b>`],
  so_q: [e => `Qual è il livello di intensità (dB) di un suono con un’intensità di ${dieci(-e)} W/m²? (I₀ = ${dieci(-12)} W/m²)`,
    (b, r1, r2) => `Un altoparlante produce ${b} dB a ${r1} m di distanza. Quanti dB si misurano a ${r2} m?`,
    (f, v) => `Un’ambulanza emette un suono di ${f} Hz e si avvicina a ${v} m/s a un pedone fermo. Quale frequenza (Hz) sente il pedone? (${suono})`,
    (f, v) => `Un’ambulanza emette un suono di ${f} Hz e si allontana a ${v} m/s da un pedone fermo. Quale frequenza (Hz) sente il pedone? (${suono})`,
    (f, v, a) => `Un’auto che va a ${v} m/s ${a ? "si avvicina a" : "si allontana da"} una sirena ferma di ${f} Hz. Quale frequenza (Hz) sente chi guida? (${suono})`],
  so_s: [(e, n, r) => `β = 10 · log(I/I₀) = 10 · log(${dieci(-e)} / ${dieci(-12)}) = 10 · log ${dieci(n)} = <b>${r} dB</b>`,
    (s, m, b, baja, r, aprox) => `La distanza si moltiplica per ${s}; poiché I ∝ 1/r², l’intensità si divide per ${s}² = ${m}. β diminuisce di 10 · log ${m} ${aprox ? "≈" : "="} ${baja} dB: ${b} − ${baja} = <b>${r} dB</b>`,
    (f, v, r) => `f′ = f · (v + ${VO})/(v − ${VS}), con ${VO} = 0 e ${VS} = +${v} m/s (si avvicina): f′ = ${f} · 340 / (340 − ${v}) = <b>${r} Hz</b>`,
    (f, v, r) => `f′ = f · (v + ${VO})/(v − ${VS}), con ${VO} = 0 e ${VS} = −${v} m/s (si allontana): f′ = ${f} · 340 / (340 − (−${v})) = ${f} · 340 / ${340 + v} = <b>${r} Hz</b>`,
    (f, v, a, r) => `f′ = f · (v + ${VO})/(v − ${VS}), con ${VS} = 0 e ${VO} = ${a ? "+" : "−"}${v} m/s (${a ? "si avvicina" : "si allontana"}): f′ = ${f} · (340 ${a ? "+" : "−"} ${v}) / 340 = <b>${r} Hz</b>`],

  // ── Ottica ──
  sn_q: [(i, n) => `Un raggio di luce passa dall’aria a un mezzo con indice di rifrazione n = ${n}, con un angolo di incidenza di ${i}°. Quanto vale l’angolo di rifrazione (°)?`,
    n => `Quanto vale l’angolo limite (°) nel passaggio da un mezzo con n = ${n} all’aria?`,
    n => `A quale velocità viaggia la luce in un mezzo con n = ${n}? Esprimi il risultato in unità di ${dieci(8)} m/s. (${gc})`],
  sn_s: [(i, n, s, r) => `n₁ · sin î = n₂ · sin r̂, quindi sin r̂ = 1 · sin ${i}° / ${n} = ${s} e r̂ = <b>${r}°</b> (calcolatrice in gradi)`,
    (n, s, r) => `sin ${IL_} = n₂/n₁ = 1/${n} = ${s}, quindi ${IL_} = <b>${r}°</b>`,
    (n, r) => `v = c/n = ${C8} / ${n} = <b>${per(r, 8)} m/s</b>`],
  es_t: ["concavo", "convesso"],
  es_q: [(tipo, f, p, d) => `Un oggetto si trova ${d} cm davanti a uno specchio ${tipo} con distanza focale f = ${f} cm. A quale distanza q (cm) dallo specchio si forma l’immagine? ${SEGNO_Q}`,
    (tipo, f, p, d) => `Un oggetto si trova ${d} cm davanti a uno specchio ${tipo} con distanza focale f = ${f} cm. Quanto vale l’ingrandimento lineare G (con il segno)?`],
  es_s: [(f, p, q, real) => `1/q = 1/f − 1/p = ${inv(f)} − 1/${p}, quindi q = <b>${q} cm</b>. ${real ? "q > 0: l’immagine è reale e si forma davanti allo specchio." : "q < 0: l’immagine è virtuale e si forma dietro lo specchio."}`,
    (f, p, q, A, real, capo, mayor) => `1/q = 1/f − 1/p = ${inv(f)} − 1/${p}, quindi q = ${q} cm. G = −q/p = −${pn(q)}/${p} = <b>${A}</b>. ${immagine(real, capo, mayor)}`],
  le_q: [(f, p, d) => `Un oggetto si trova ${d} cm davanti a una lente con distanza focale f = ${f} cm. A quale distanza q (cm) dalla lente si forma l’immagine? ${SEGNO_Q}`,
    (f, p, d) => `Un oggetto si trova ${d} cm davanti a una lente con distanza focale f = ${f} cm. Quanto vale l’ingrandimento lineare G (con il segno)?`,
    f => `Quale potere diottrico (in diottrie) ha una lente con distanza focale f = ${f} cm? Scrivi anche il segno.`],
  le_s: [(f, p, q, real) => `1/q = 1/f − 1/p = ${inv(f)} − 1/${p}, quindi q = <b>${q} cm</b>. ${real ? "q > 0: l’immagine è reale e si forma dall’altra parte della lente." : "q < 0: l’immagine è virtuale e si trova dalla stessa parte dell’oggetto."}`,
    (f, p, q, A, real, capo, mayor) => `1/q = 1/f − 1/p = ${inv(f)} − 1/${p}, quindi q = ${q} cm. G = −q/p = −${pn(q)}/${p} = <b>${A}</b>. ${immagine(real, capo, mayor)}`,
    (f, fm, r) => `f = ${f} cm = ${fm} m; D = 1/f = ${inv(fm)} = <b>${r} ${diottrie(r)}</b>. ${/^−/.test(f) ? "f < 0: è una lente divergente." : "f > 0: è una lente convergente."}`],

  // ── Relatività e fisica quantistica ──
  re_q: [b => `Quanto vale il fattore di Lorentz γ per una velocità di ${b}c?`,
    (b, t) => `Un’astronave passa vicino alla Terra a ${b}c. Sull’orologio dell’astronave ${String(t) === "1" ? "passa" : "passano"} ${t} s. Quanti secondi passano per un osservatore sulla Terra?`,
    (b, L) => `Un’astronave con una lunghezza propria di ${L} m passa vicino alla Terra a ${b}c. Quale lunghezza (m) misura un osservatore sulla Terra?`,
    m => `Quale energia a riposo ha una massa di ${m} g? Esprimi il risultato in unità di ${dieci(13)} J. (${gc})`],
  re_s: [(b, b2, r) => `γ = 1/√(1 − v²/c²) = 1/√(1 − ${b}²) = 1/√(1 − ${b2}) = <b>${r}</b>`,
    (g, t, r) => `Il tempo segnato dall’orologio dell’astronave è il tempo proprio, Δt₀ = ${t} s (lì l’orologio è fermo). γ = ${g}; Δt = γ · Δt₀ = ${g} · ${t} = <b>${r} s</b>`,
    (g, L, r) => `La lunghezza propria è L₀ = ${L} m (quella dell’astronave a riposo). γ = ${g}; L = L₀/γ = ${L} / ${g} = <b>${r} m</b>`,
    (m, r) => `E₀ = m · c² = ${m} kg · (${C8} m/s)² = <b>${per(r, 13)} J</b>`],
  cu_q: [l => `Quale energia (eV) ha un fotone con una lunghezza d’onda di ${l} nm? (${ghc})`,
    (l, W) => `Una luce di ${l} nm illumina un metallo con un lavoro di estrazione di ${W} eV. Quanto vale l’energia cinetica massima (eV) degli elettroni? (${ghc})`,
    W => `Qual è la lunghezza d’onda di soglia (nm) di un metallo con un lavoro di estrazione ${LE} = ${W} eV? (${ghc})`,
    (l, W) => `Una luce di ${l} nm illumina un metallo con un lavoro di estrazione di ${W} eV. Quale potenziale di arresto (V) ferma tutti gli elettroni? (${ghc})`,
    (P, l) => `Un puntatore laser di ${l} nm ha una potenza di ${P} mW. Quanti fotoni emette ogni secondo? Esprimi il risultato in unità di ${dieci(15)} fotoni al secondo. (${gh}; ${gc})`],
  cu_s: [(l, r) => `E = h · c/λ = 1240 / ${l} = <b>${r} eV</b>`,
    (l, e, W, r) => `${EF} = h · c/λ = 1240 / ${l} = ${e} eV; ${ECM} = ${EF} − ${LE} = ${e} − ${W} = <b>${r} eV</b>`,
    (W, r) => `Alla soglia, h · c/λ₀ = ${LE}, quindi λ₀ = 1240 / ${W} = <b>${r} nm</b>`,
    (e, W, r) => `${EF} = h · c/λ = ${e} eV; ${ECM} = ${EF} − ${LE} = ${e} − ${W} = ${r} eV. Poiché e · ${VA} = ${ECM}, in volt si ottiene lo stesso numero: ${VA} = <b>${r} V</b>`,
    (l, e, P, r) => `${EF} = h · c/λ = ${HP} · ${C8} / (${per(l, -7)}) ≈ ${per(e, -19)} J. Fotoni al secondo: P/${EF} = ${per(P, -3)} / (${per(e, -19)}) ≈ <b>${per(r, 15)} fotoni al secondo</b>`],

  // ── Fisica nucleare ──
  en_q: [dm => `Un nucleo ha un difetto di massa di ${dm} u. Qual è la sua energia di legame (MeV)? (${gu})`,
    (dm, A) => `Un nucleo con numero di massa A = ${A} ha un difetto di massa di ${dm} u. Qual è la sua energia di legame per nucleone (MeV)? (${gu})`],
  en_s: [(dm, r) => `${EL} = Δm · c²; 1 u corrisponde a 931,5 MeV, quindi ${EL} = ${dm} · 931,5 = <b>${r} MeV</b>`,
    (dm, e, A, r) => `${EL} = ${dm} · 931,5 = ${e} MeV; ${EL}/A = ${e} / ${A} = <b>${r} MeV per nucleone</b>`],
  de_q: [n => `Quale percentuale di un campione radioattivo resta dopo ${n === 1 ? "un tempo" : `${n} tempi`} di dimezzamento?`,
    (T, p) => `Un isotopo ha un tempo di dimezzamento di ${conta(T, "anno", "anni")}. Dopo quanti anni resta ${il(`${p}%`)} del campione?`,
    (A, T, t) => `Un campione ha un’attività di ${A} Bq e il suo tempo di dimezzamento è di ${conta(T, "giorno", "giorni")}. Quale attività (Bq) avrà dopo ${conta(t, "giorno", "giorni")}?`,
    (iso, tipo) => `${iso} emette ${tipo}. Scrivi il numero di massa A e il numero atomico Z del nucleo che si ottiene.`],
  de_el: (iso, Z) => `${cap(il(iso))} (Z = ${Z})`,
  de_iso: [["uranio-238", "torio"], ["radio-226", "radon"], ["polonio-210", "piombo"], ["radon-222", "polonio"], ["carbonio-14", "azoto"], ["cobalto-60", "nichel"],
    ["torio-234", "protoattinio"], ["stronzio-90", "ittrio"], ["iodio-131", "xenon"], ["fluoro-18", "ossigeno"]],   // [isotopo, nucleo figlio]
  de_f: ["A", "Z"],
  de_tipo: ["una particella α", "una particella β⁻ (un elettrone)", "una particella β⁺ (un positrone)"],
  de_s: [(n, p, r) => `A ogni tempo di dimezzamento resta la metà: (1/2)<sup>${n}</sup> = 1/${p}, cioè <b>${r}%</b>`,
    (T, p, ln, r) => `N/N₀ = e<sup>−λt</sup> con λ = ln 2/${TD}. Passando ai logaritmi: t = ${TD} · ln(N₀/N)/ln 2 = ${T} · ln(100/${p}) / ln 2 ≈ ${T} · ${ln} / 0,693 ≈ <b>${conta(r, "anno", "anni")}</b>`,
    (t, T, n, A, p, r) => `${conta(t, "giorno", "giorni")} ${nudo(t) === "1" ? "corrisponde" : "corrispondono"} a ${t}/${T} = ${n} ${n === 1 ? "tempo" : "tempi"} di dimezzamento: A = A₀/2<sup>${n}</sup> = ${A} / ${p} = <b>${r} Bq</b>`,
    (m, A, Z, A2, Z2, hijo) => [`Decadimento α: il nucleo perde 2 protoni e 2 neutroni. A = ${A} − 4 = <b>${A2}</b>; Z = ${Z} − 2 = <b>${Z2}</b>`,
      `Decadimento β⁻: un neutrone si trasforma in un protone. A non cambia: A = <b>${A2}</b>; Z = ${Z} + 1 = <b>${Z2}</b>`,
      `Decadimento β⁺: un protone si trasforma in un neutrone. A non cambia: A = <b>${A2}</b>; Z = ${Z} − 1 = <b>${Z2}</b>`][m] + `. Si ottiene ${hijo}-${A2}.`],
  particulas: {
    q: x => `Che tipo di particella è ${x}?`,
    cats: ["Quark", "Leptone", "Bosone", "Adrone (particella composta)"],
    why: ["È una particella elementare con carica frazionaria; i quark si uniscono e formano gli adroni.", "È una particella elementare che non risente dell’interazione forte.", "È una particella mediatrice di un’interazione.", "È una particella formata da quark."],
    items: [["il quark up", 0, "È una particella elementare di carica +2/3; due quark up e un quark down formano il protone (uud)."],
      ["il quark down", 0, "È una particella elementare di carica −1/3; un quark up e due quark down formano il neutrone (udd)."],
      ["il quark top", 0, "È una particella elementare di carica +2/3, la più pesante che si conosca. Non fa parte dei protoni né dei neutroni (che sono uud e udd): decade quasi all’istante."],
      ["il quark strange", 0, "È una particella elementare di carica −1/3. Non fa parte dei protoni né dei neutroni (che sono uud e udd), ma di altri adroni sì."],
      ["l’elettrone", 1], ["il neutrino elettronico", 1], ["il muone", 1], ["il positrone", 1],
      ["il fotone", 2], ["il gluone", 2], ["il bosone W", 2], ["il bosone di Higgs", 2, "È un bosone, ma non è il mediatore di nessuna delle quattro interazioni fondamentali: è la particella del campo di Higgs, che dà la massa a molte particelle elementari."],
      ["il protone", 3], ["il neutrone", 3], ["il pione", 3]],
    find: null,
  },
});

// fis12.particulas: carica di un adrone ed energia di soglia per la produzione di coppie
S.PA = {
  carga: { "u": 2 / 3, "d": -1 / 3, "s": -1 / 3, "c": 2 / 3, "ū": -2 / 3, "d̄": 1 / 3, "s̄": 1 / 3, "c̄": -2 / 3 },
  cargaTxt: { "u": "+2/3", "d": "−1/3", "s": "−1/3", "c": "+2/3", "ū": "−2/3", "d̄": "+1/3", "s̄": "+1/3", "c̄": "−2/3" },
  // [quark, nome]
  hadrones: [["u u d", "il protone"], ["u d d", "il neutrone"], ["u u u", "la particella Δ⁺⁺"], ["d d d", "la particella Δ⁻"], ["u d s", "la particella lambda, Λ⁰"], ["u u s", "la particella sigma, Σ⁺"],
    ["d d s", "la particella sigma, Σ⁻"], ["u s s", "la particella xi, Ξ⁰"], ["d s s", "la particella xi, Ξ⁻"], ["s s s", "la particella omega, Ω⁻"], ["u d̄", "il pione π⁺"], ["d ū", "il pione π⁻"], ["u s̄", "il kaone K⁺"],
    ["s ū", "il kaone K⁻"], ["d s̄", "il kaone K⁰"], ["c c̄", "la particella J/ψ"], ["u d c", "la particella lambda con charm, Λ<sub>c</sub>⁺"], ["c s̄", "il mesone D<sub>s</sub>⁺"]],
  carga_q: qs => `Quale carica (in unità di e, con il segno) ha un adrone formato dai quark ${qs}? (Un trattino sopra la lettera indica un antiquark, di carica opposta.)`,
  carga_s: (sum, r, name) => `Sommiamo le cariche dei quark: ${sum} = <b>${r}</b>. Con questi quark è formata, per esempio, ${name}.`.replace(/formata(?=, per esempio, il )/, "formato"),
  pares: [["una coppia elettrone-positrone", 0.511], ["una coppia muone-antimuone", 105.7], ["una coppia protone-antiprotone", 938.3], ["una coppia tau-antitau", 1777]],
  par_q: p => `Quale energia minima (MeV) deve avere un fotone per produrre ${p}? (Vicino a un nucleo, che assorbe la quantità di moto. Energie a riposo: elettrone 0,511 MeV; muone 105,7 MeV; protone 938,3 MeV; tau 1777 MeV)`,
  par_s: (p, m, r) => `Bisogna creare due particelle di massa m, ognuna con un’energia a riposo m · c² = ${m} MeV: ${sub("E", "min")} = 2 · m · c² = 2 · ${m} = <b>${r} MeV</b>. L’energia in più diventa energia cinetica.`,
};

// fis12.dosmasas (campo di due masse in un punto fuori dalla retta che le unisce)
S.DM = {
  q: (m1, m2, a, px, py) => `Una massa di ${m1} kg si trova in A(0; 0) m e un’altra di ${m2} kg in B(${a}; 0) m. Calcola le componenti del campo gravitazionale in P(${px}; ${py}) m, in unità di ${dieci(-9)} N/kg e con il segno. (${gG})`,
  fx: `${sub("g", "x")} (${dieci(-9)} N/kg)`, fy: `${sub("g", "y")} (${dieci(-9)} N/kg)`,
  paso: (i, m, r, g, dx, dy, ux, uy) => `Massa ${i}: ${sub("r", i)} = ${r} m; ${sub("g", i)} = G · ${sub("m", i)}/${sub("r", i)}² = ${G11} · ${m} / ${r}² = ${per(cif3(g), -9)} N/kg, da P verso la massa: vettore (${dx}; ${dy}), ${versore(ux, uy)}.`,
  suma: (gx, gy, ex, ey) => `Sommiamo le componenti (modulo per versore): ${sub("g", "x")} ${ex} <b>${per(gx, -9)} N/kg</b> e ${sub("g", "y")} ${ey} <b>${per(gy, -9)} N/kg</b>.`,
};

// fis12.trabajog (potenziale di due masse e lavoro del campo; qui L è il lavoro)
S.TG = {
  q: (m1, m2, a, P, Q, m) => `Una massa di ${m1} kg si trova in A(0; 0) m e un’altra di ${m2} kg in B(${a}; 0) m. Calcola il potenziale gravitazionale in P(${P[0]}; ${P[1]}) m e in Q(${Q[0]}; ${Q[1]}) m (in unità di ${dieci(-8)} J/kg, con il segno) e il lavoro (in unità di ${dieci(-8)} J, con il segno) che compie il campo quando una massa di ${m} kg si sposta da P a Q. (${gG})`,
  fp: `${V_P} (${dieci(-8)} J/kg)`, fq: `${V_Q} (${dieci(-8)} J/kg)`, fw: `${LC} (${dieci(-8)} J)`,
  s: (m1, m2, p1, p2, q1, q2, vp, vq, m, w, e) => `Il potenziale è uno scalare: sommiamo quelli delle due masse, V = −G · m₁/r₁ − G · m₂/r₂. In P (r₁ ${ugd(p1)} ${p1} m; r₂ ${ugd(p2)} ${p2} m): ${V_P} = −${G11} · (${m1}/${p1} + ${m2}/${p2}) ${e[0]} <b>${per(vp, -8)} J/kg</b>. In Q (r₁ ${ugd(q1)} ${q1} m; r₂ ${ugd(q2)} ${q2} m): ${V_Q} = −${G11} · (${m1}/${q1} + ${m2}/${q2}) ${e[1]} <b>${per(vq, -8)} J/kg</b>. Lavoro del campo: ${LC} = −m · (${V_Q} − ${V_P}) = m · (${V_P} − ${V_Q}) ${gl(e[0], e[1])} ${m} · (${vp} − (${vq})) · ${dieci(-8)} J ${gl(...e)} <b>${/[1-9]/.test(w) ? per(w, -8) : w} J</b>${/[1-9]/.test(w) ? /^−/.test(w) ? " (negativo: per spostare la massa verso un potenziale maggiore bisogna compiere lavoro dall’esterno)" : " (positivo: la massa va da sola verso un potenziale minore)" : " (il potenziale è lo stesso nei due punti)"}.`,
};

// fis12.orbita (problema a più domande sulle orbite)
S.OR = {
  q0: (m, h) => `Un satellite di ${m} kg è in orbita circolare a ${h} km di altezza sopra la Terra. Calcola la sua velocità (km/s), il suo periodo (min) e la sua energia meccanica (in unità di ${dieci(9)} J, con il segno). (${gGM})`,
  fv: `${VO} (km/s)`, ft: "T (min)", fe: `${EM} (${dieci(9)} J)`,
  s0: (h, r, v, av, t, at, m, e, ae) => `r = R + h = 6370 km + ${h} km = ${r} m. ${VO} = √(GM/r) ≈ ${v} m/s ≈ <b>${av} km/s</b>. T = 2πr/${VO} ≈ ${t} s ≈ <b>${at} min</b>. ${EM} = −GMm/(2r) = −${GMT} · ${m} / (2 · ${r}) = <b>${per(ae, 9)} J</b> (negativa: il satellite è legato alla Terra).`,
  q1: (m, h1, h2) => `Un satellite di ${m} kg passa da un’orbita circolare a ${h1} km di altezza a un’altra a ${h2} km. Calcola la sua energia meccanica nelle due orbite (con il segno) e l’energia che bisogna fornirgli, tutto in unità di ${dieci(9)} J. (${gGM})`,
  fe1: `${EM} iniziale (${dieci(9)} J)`, fe2: `${EM} finale (${dieci(9)} J)`, fde: `ΔE (${dieci(9)} J)`,
  s1: (m, r1, r2, e1, e2, d) => `Raggi (dal centro della Terra): r₁ = ${r1} m; r₂ = ${r2} m. ${EM} = −GMm/(2r): E₁ ≈ <b>${per(e1, 9)} J</b>; E₂ ≈ <b>${per(e2, 9)} J</b>. Energia da fornire: ΔE = E₂ − E₁ = GMm · (1/(2r₁) − 1/(2r₂)) = ${GMT} · ${m} · (1/(2 · ${r1}) − 1/(2 · ${r2})) J ≈ <b>${per(d, 9)} J</b>. È positiva: per salire su un’orbita più alta serve energia, anche se alla fine il satellite va più lentamente.`,
  q2: (m, h) => `Un satellite di ${m} kg viene lanciato dal suolo e messo in orbita circolare a ${h} km di altezza. Quale energia minima (in unità di ${dieci(9)} J) bisogna fornirgli, senza contare la rotazione della Terra? E con quale velocità (km/s) dovrebbe poi lasciare l’orbita per sfuggire alla Terra? (${gGM})`,
  fsu: `ΔE (${dieci(9)} J)`, fve: `${VF} (km/s)`,
  s2: (m, r, d, vo, ve) => `Al suolo ha solo energia potenziale, −GMm/R; in orbita (r = ${r} m) la sua energia meccanica è −GMm/(2r). ΔE = GMm · (1/R − 1/(2r)) = ${GMT} · ${m} · (1/(${per("6,37", 6)}) − 1/(2 · ${r})) J ≈ <b>${per(d, 9)} J</b>. In orbita ${VO} = √(GM/r) ≈ ${fisso(vo, 2)} km/s; per sfuggire bisogna portare ${EM} a zero: ${VF} = √2 · ${VO} ≈ <b>${ve} km/s</b>.`,
};

// fis12.doscargas (campo di due cariche in un punto fuori dalla retta che le unisce)
S.DC = {
  q: (q1, q2, a, px, py) => `Una carica di ${q1} μC si trova nell’origine e un’altra di ${q2} μC in (${a}; 0) m. Calcola le componenti del campo elettrico in P(${px}; ${py}) m (kN/C, con il segno). (${gk})`,
  fx: `${sub("E", "x")} (kN/C)`, fy: `${sub("E", "y")} (kN/C)`,
  paso: (i, q, r, e, posi, ux, uy, eq) => `Carica ${i} (${q} μC): ${sub("r", i)} ${ugd(r)} ${r} m; ${sub("E", i)} = k₀ · |${sub("q", i)}|/${sub("r", i)}² = ${K9} · ${per(senzaSegno(q), -6)} / ${r}² N/C ${eq} ${eq === "≈" ? fisso(e, 1) : e} kN/C, ${posi ? "si allontana dalla carica (è positiva)" : "va verso la carica (è negativa)"}: ${versore(ux, uy)}.`,
  suma: (ex, ey, sx, sy) => `Sommiamo le componenti (modulo per versore): ${sub("E", "x")} ${sx} <b>${ex} kN/C</b> ed ${sub("E", "y")} ${sy} <b>${ey} kN/C</b>.`,
};

// fis12.energiae (energia potenziale elettrica: due cariche, distanza minima, tre cariche, velocità; qui L è il lavoro)
S.EE = {
  q0: (q1, q2, a, h, q3) => `Una carica di ${q1} μC si trova nell’origine e un’altra di ${q2} μC in (${a}; 0) m. Calcola il potenziale (kV) in P(0; ${h}) m e il lavoro esterno (mJ) necessario per portare una carica di +${q3} μC dall’infinito fino a P, tutti e due con il segno. (${gk})`,
  fv: `${V_P} (kV)`, fw: `${LX} (mJ)`,
  // sotto i 10 kV fin scrive la risposta con 3 cifre (−6,75), ma v arriva con un solo decimale (−6,7): nel lavoro si ricalcola dai dati (vl).
  // SEP, dentro vl, fa sì che fin non lo prenda per la risposta già scritta; lo toglie S.post
  s0: (q1, r1, v1, q2, r2, v2, v, q3, w, e) => { const N = s => +String(s).replace("−", "-").replace(",", "."), x = +(9 * (N(q1) / N(r1) + N(q2) / N(r2))).toPrecision(12);
    let vl = v, s0 = e[0]; if (e[0] === "≈" && Math.abs(x) < 10) { vl = x.toPrecision(3).replace("-", "−").replace(".", SEP + ","); s0 = Math.abs(+x.toPrecision(3) - x) < 1e-9 ? "=" : "≈"; if (s0 === "=" && +q3 === 1) w = String(w).replace(",", SEP + ","); }
    return `I potenziali si sommano con il segno: V₁ = k₀ · q₁/r₁ = ${K9} · (${per(q1, -6)}) / ${r1} V = ${v1} kV; V₂ = k₀ · q₂/r₂, con r₂ ${ugd(r2)} ${r2} m: V₂ = ${K9} · (${per(q2, -6)}) / ${r2} V = ${v2} kV. ${V_P} = V₁ + V₂ ${e[0]} <b>${v} kV</b>. All’infinito V = 0, quindi ${LX} = q · ${V_P} ${gl(s0)} ${per(q3, -6)} C · ${/^−/.test(vl) ? `(${per(vl, 3)} V)` : `${per(vl, 3)} V`} ${gl(s0, e[1])} <b>${w} mJ</b>${/^−/.test(w) ? " (negativo: la carica arriva da sola e il lavoro lo compie il campo)" : ""}.`; },
  proy: [["Una particella α", 2], ["Un protone", 1]],
  nucleos: [["d’oro", 79], ["d’argento", 47], ["di rame", 29], ["di alluminio", 13], ["di piombo", 82]],
  q1: (p, Ec, nuc, Z) => `${p} con ${Ec} MeV di energia cinetica viene ${/^Una/.test(p) ? "lanciata" : "lanciato"} frontalmente contro un nucleo ${nuc} (Z = ${Z}), che non si muove. A quale distanza minima arriva? Esprimi il risultato in unità di ${dieci(-14)} m. (${gk}; ${ge}; 1 MeV = ${MEV} J)`,
  s1: (zp_, Z, Ec, r, e) => `Si conserva ${EC} + ${EP}. Lontano dal nucleo ${EP} = 0; nel punto più vicino, a distanza d, la particella si ferma per un istante: ${EC} = k₀ · ${zp_ === 1 ? "e" : `(${zp_}e)`} · (${Z}e)/d, quindi d = ${K9} · ${zp_ === 1 ? "" : `${zp_} · `}${Z} · (${QE})² / (${Ec} · ${MEV}) ${e} <b>${per(r, -14)} m</b>`,
  q2: (q, L) => `Tre cariche di ${q[0]} μC, ${q[1]} μC e ${q[2]} μC si trovano nei vertici di un triangolo equilatero di ${L} cm di lato. Quanto vale l’energia potenziale del sistema (J, con il segno)? (${gk})`,
  s2: (q, sum, L, e, eq) => `Sommiamo le energie delle tre coppie (a è il lato): ${EP} = k₀ · (q₁q₂ + q₁q₃ + q₂q₃)/a = ${K9} · [${q[0]} · ${q[1]} + ${q[0]} · ${q[2]} + ${q[1]} · ${q[2]}] · ${dieci(-12)} / ${L} = ${K9} · ${/^−/.test(sum) ? `(${per(sum, -12)})` : per(sum, -12)} / ${L} ${eq} <b>${e} J</b>`,
  q3: (ra, Q, rb) => `Un protone parte da fermo a ${ra} cm da una carica fissa di +${Q} nC e si allontana. Quale velocità ha quando è a ${rb} cm dalla carica? Esprimi il risultato in unità di ${dieci(5)} m/s. (${gk}; ${ge}; ${MPR} = ${MP} kg)`,
  s3: (Q, ra, va, rb, vb, dv, r) => `${V_A} = k₀ · Q/${sub("r", "A")} = ${K9} · ${per(Q, -9)} / (${per(ra, -2)}) = ${va} V; ${V_B} = ${K9} · ${per(Q, -9)} / (${per(rb, -2)}) = ${vb} V. Il campo compie il lavoro ${LC} = e · (${V_A} − ${V_B}) = e · ${dv} V, che diventa energia cinetica: v = √(2 · e · (${V_A} − ${V_B})/${MPR}) = √(2 · ${QE} · ${dv} / (${MP})) ≈ <b>${per(r, 5)} m/s</b>`,
};

// fis12.lorentz: verso della forza e verso di rotazione
S.LO = {
  dirs: ["Verso destra (+x)", "Verso sinistra (−x)", "Verso l’alto (+y)", "Verso il basso (−y)", "Uscente dal foglio (⊙)", "Entrante nel foglio (⊗)"],
  dirTxt: ["verso destra", "verso sinistra", "verso l’alto", "verso il basso", "uscendo dal foglio (⊙)", "entrando nel foglio (⊗)"],
  vec: ["+\\vec i", "-\\vec i", "+\\vec j", "-\\vec j", "+\\vec k", "-\\vec k"],                  // TeX, solo in dir_s
  bTxt: ["diretto verso destra", "diretto verso sinistra", "diretto verso l’alto", "diretto verso il basso", "uscente dal foglio (⊙)", "entrante nel foglio (⊗)"],
  dir_q: (pos, v, b) => `In un disegno con x verso destra e y verso l’alto, ${pos ? "un protone" : "un elettrone"} si muove ${v} in un campo magnetico ${b}. Verso dove punta la forza magnetica?`,
  dir_s: (v, b, c, pos, r) => { const f = s => s[0] === "-" ? `(${s})` : s.slice(1), t = s => s.replace(/^\+/, "");
    return `$\\vec v$ è diretto lungo $${v}$ e $\\vec B$ lungo $${b}$, quindi $\\vec v\\times\\vec B$ è diretto come $${f(v)}\\times${f(b)} = ${t(c)}$ (ordine ciclico $\\vec i\\to\\vec j\\to\\vec k\\to\\vec i$).${pos ? "" : " La carica è negativa: il verso si inverte."} Verso della forza: <b>${r.charAt(0).toLowerCase() + r.slice(1)}</b>.`; },
  giros: ["Orario", "Antiorario"],
  giro_q: (pos, sale) => `${pos ? "Un protone" : "Un elettrone"} entra perpendicolarmente a un campo magnetico uniforme ${sale ? "uscente dal foglio (⊙)" : "entrante nel foglio (⊗)"}. Guardando il foglio di fronte, in quale verso gira?`,
  giro_s: (pos, sale, anti) => `Per esempio, se va verso destra, $\\vec v$ è diretto lungo $+\\vec i$, e $\\vec B$ lungo $${sale ? "+" : "-"}\\vec k$: $\\vec v\\times\\vec B$ è diretto lungo $${sale ? "-" : "+"}\\vec j$${pos ? "" : `; la carica è negativa, quindi la forza ha il verso opposto, $${sale ? "+" : "-"}\\vec j$`}. Il centro della circonferenza è ${sale === pos ? "sotto" : "sopra"} la particella, che gira in senso <b>${anti ? "antiorario" : "orario"}</b>.`,
};

// fis12.doshilos (due fili: campo in un punto e forza su una carica che ci passa)
S.DH = {
  q: (d, I1, I2, sale2, p1, p2, lugar, pos, v) => `Due fili lunghi e paralleli, perpendicolari al foglio, sono a ${d} cm di distanza. Il filo 1, a sinistra, è percorso da ${I1} A uscenti dal foglio (⊙); il filo 2, a destra, è percorso da ${I2} A ${sale2 ? "uscenti dal foglio (⊙)" : "entranti nel foglio (⊗)"}. Il punto P è sulla retta che unisce i due fili, a ${p1} cm dal filo 1 e a ${p2} cm dal filo 2 (${["tra i due fili", "a sinistra del filo 1", "a destra del filo 2"][lugar]}). L’asse x è diretto verso destra e l’asse y verso l’alto. a) Quanto vale ${sub("B", "y")} in P (μT, con il segno)? b) ${pos ? "Un protone" : "Un elettrone"} passa per P a ${per(v, 5)} m/s, parallelamente ai fili e uscendo dal foglio. Quale forza ${sub("F", "x")} subisce (in unità di ${dieci(-18)} N, con il segno)? (${gmu}; ${ge})`,
  fb: `${sub("B", "y")} (μT)`, ff: `${sub("F", "x")} (${dieci(-18)} N)`,
  paso: (i, I, r, b, der, sale, arriba, eq) => `Filo ${i}: ${sub("B", i)} = μ₀ · ${sub("I", i)}/(2π · ${sub("d", i)}) = ${per(2, -7)} · ${I} / ${r} T ${eq} ${b} μT. La corrente ${sale ? "esce dal foglio e le linee di campo girano in senso antiorario" : "entra nel foglio e le linee di campo girano in senso orario"} (regola della mano destra); P è a ${der ? "destra" : "sinistra"} del filo, quindi lì il campo punta verso ${arriba ? "l’alto (+)" : "il basso (−)"}.`,
  suma: (by, pos, v, fx, e) => `a) ${sub("B", "y")} ${e[0]} <b>${by} μT</b>. b) La velocità è diretta lungo $+\\vec k$ e il campo è parallelo all’asse y. Poiché $\\vec k\\times\\vec j = -\\vec i$, ${sub("F", "x")} = −q · v · ${sub("B", "y")} ${gl(e[0])} −(${pos ? "+" : "−"}${QE}) · ${per(v, 5)} · (${per(by, -6)}) N ${gl(...e)} <b>${/[1-9]/.test(fx) ? per(fx, -18) : fx} N</b>${!/[1-9]/.test(fx) ? " (non c’è nessuna forza)" : fx.startsWith("−") ? " (verso sinistra)" : " (verso destra)"}.`,
};

// fis12.faraday: verso della corrente, campo variabile, campo sinusoidale e bobina che ruota
S.FA = {
  sentidos: ["Orario", "Antiorario", "Non circola corrente"],
  // [causa, variazione del flusso: +1 aumenta, −1 diminuisce, 0 non cambia]
  causas: [["Il campo aumenta", 1], ["Il campo diminuisce", -1], ["La spira viene deformata in modo che la sua area aumenti", 1], ["La spira viene schiacciata e la sua area diminuisce", -1],
    ["La spira entra nella regione in cui c’è il campo", 1], ["La spira esce dalla regione in cui c’è il campo", -1], ["Il campo è costante e la spira è ferma", 0],
    ["La spira si sposta senza ruotare in un campo uniforme, senza uscirne", 0]],
  sen_q: (hacia, c) => `Una spira si trova nel piano del foglio, in un campo magnetico perpendicolare ${hacia ? "uscente dal foglio (verso di te, ⊙)" : "entrante nel foglio (si allontana da te, ⊗)"}. ${c}. Guardando il foglio di fronte, in quale verso circola la corrente indotta?`,
  sen_s: (hacia, cambio, k) => cambio === 0 ? "Il flusso non cambia, quindi non si induce nessuna f.e.m.: <b>non circola corrente</b>." :
    `Il flusso ${hacia ? "uscente dal foglio" : "entrante nel foglio"} ${cambio > 0 ? "aumenta" : "diminuisce"}. Per la legge di Lenz, il campo indotto si oppone a questa variazione: ha ${cambio > 0 ? "verso opposto a quello" : "lo stesso verso"} del campo esterno, quindi ${(cambio > 0) === hacia ? "entra nel foglio" : "esce dal foglio"}. Con il pollice della mano destra in quel verso, le dita girano in senso <b>${k === 0 ? "orario" : "antiorario"}</b>.`,
  bt_q: (N, S, a, sg, b) => `Una bobina di ${sp(N)} di ${S} cm² è perpendicolare a un campo magnetico B(t) = ${a} ${sg} ${b}t ${SI}. Quanto vale, in valore assoluto, la f.e.m. indotta (V)?`,
  bt_s: (a, sg, b, S, N, sube, r) => `Flusso attraverso ogni spira: ${PB} = B · S, con S = ${S} m². La derivata di ${a} ${sg} ${b}t è dB/dt = ${sube ? "+" : "−"}${b} T/s. ε = −N · S · dB/dt = −${N} · ${S} · (${sube ? "+" : "−"}${b}), quindi |ε| = <b>${r} V</b> (costante).`,
  sin_q: (N, S, B0, f) => `Una bobina ferma di ${sp(N)} di ${S} cm² è perpendicolare a un campo magnetico B(t) = ${B0} · sin(2π · ${f} · t) ${SI}. Quanto vale la f.e.m. massima (V)?`,
  sin_s: (f, w, N, S, B0, r) => `ω = 2π · ${f} ≈ ${w} rad/s. ε = −N · S · dB/dt = −N · S · B₀ · ω · cos(ωt) (regola della catena), con valore massimo ${EMAX} = N · S · B₀ · ω ≈ ${N} · ${S} · ${B0} · ${w} ≈ <b>${r} V</b>`,
  giro_q: (N, S, B, t) => `Una bobina di ${sp(N)} di ${S} cm² è perpendicolare a un campo magnetico di ${B} T. In ${t} s ruota finché il suo piano è parallelo al campo. Quanto vale, in valore assoluto, la f.e.m. media indotta (V)?`,
  giro_s: (B, S, phi, N, t, r) => `All’inizio il flusso attraverso ogni spira è ${PB} = B · S = ${B} · ${S} = ${phi} Wb (la normale è parallela al campo); alla fine è 0 (cos 90° = 0). |ε| = N · |Δ${PB}|/Δt = ${N} · ${zp(phi)} / ${t} = <b>${r} V</b>`,
};

// fis12.varilla (sbarretta su binari)
S.VA = {
  q: (L, v, B, R) => `Una sbarretta di ${L} m scorre a ${v} m/s su due binari collegati da un resistore di ${R} Ω, in un campo magnetico di ${B} T perpendicolare al circuito. Calcola il valore assoluto della f.e.m. indotta (V), l’intensità di corrente (A), la forza magnetica che frena la sbarretta (N) e la potenza (W) necessaria per mantenere costante la sua velocità.`,
  fe: "|ε| (V)", fi: "I (A)", ff: "F (N)", fp: "P (W)",
  s: (B, L, v, e, R, I, F, P) => `|ε| = B · L · v = ${B} · ${L} · ${v} = <b>${e} V</b>. I = |ε|/R = ${e} / ${R} = <b>${I} A</b>. F = I · L · B = ${I} · ${L} · ${B} = <b>${F} N</b>, opposta alla velocità (Lenz). P = F · v = ${F} · ${v} = <b>${P} W</b>, la stessa che si dissipa nel resistore (|ε| · I): l’energia si conserva.`,
};

// fis12.transformador: f.e.m. in un istante, valore efficace e perdite sulla linea
S.TR = {
  inst_q: (N, S, B, t) => `Una bobina di ${sp(N)} di ${S} m² fa 50 giri al secondo in un campo magnetico di ${B} T. In t = 0 il suo piano è perpendicolare al campo. Quanto vale la f.e.m. (V, con il segno) in t = ${t} ms?`,
  inst_s: (e0, t, ph, s, r) => `ε = ε₀ · sin(ωt), con ω = 2π · 50 = 100π rad/s ed ε₀ = N · B · S · ω ≈ ${nudo(e0)} V. In t = ${t} ms: ωt = 100π · ${per(t, -3)} ≈ ${ph} rad (calcolatrice in radianti), sin(ωt) ≈ ${s}; ε ≈ ${e0} · ${pn(s)} ≈ <b>${r} V</b>`,
  ef_q: (N, S, B) => `Una bobina di ${sp(N)} di ${S} m² fa 50 giri al secondo in un campo magnetico di ${B} T. Qual è il valore efficace della f.e.m. (V)?`,
  ef_s: (N, B, S, e0, r) => `ε₀ = N · B · S · ω = ${N} · ${B} · ${S} · 100π ≈ ${e0} V; ${EFF} = ε₀/√2 ≈ ${e0} / √2 ≈ <b>${r} V</b>`,
  lin_v: [15, 20, 132, 150, 220, 380], lin_pmax: { 15: 2, 20: 4 },   // tensioni delle linee in Italia (kV); con 15 kV al massimo 2 MW, con 20 kV 4 MW
  lin_q: (P, V, R) => `Una linea con una resistenza di ${R} Ω trasporta ${P} MW a ${V} kV. Calcola l’intensità di corrente (A) e la potenza che si perde nei cavi (kW).`,
  fi: "I (A)", fp: `${PP} (kW)`,
  lin_s: (P, V, I, R, pp, pc) => `I = P/V = ${per(P, 6)} / (${per(V, 3)}) = <b>${I} A</b>. ${PP} = I² · R = (${per(P, 6)} / (${per(V, 3)}))² · ${R} W = <b>${pp} kW</b>, cioè ${quota(pc)} della potenza trasportata. Più alta è la tensione, minori sono la corrente e le perdite.`,
};

// fis12.mas: ampiezza e fase iniziale da x₀ e v₀
S.MA = {
  q: (m, k, x0, v0) => `Una massa di ${m} kg è attaccata a una molla di ${k} N/m. In t = 0 si trova in x₀ = ${x0} cm e ha una velocità v₀ = ${v0} m/s. Scriviamo il suo moto come x = A · sin(ωt + φ₀): calcola A (cm) e φ₀ (rad, tra 0 e 2π).`,
  fa: "A (cm)", ff: "φ₀ (rad)",
  s: (m, k, w, x0, v0, A, sn, cs, xpos, vpos, f) => `ω = √(k/m) = √(${k}/${m}) = ${w} rad/s. Per la conservazione dell’energia, A = √(x₀² + v₀²/ω²) = √(${pn(x0)}² + (${v0}/${w})²) m = <b>${A} cm</b>. In t = 0: sin φ₀ = x₀/A = ${sn} e cos φ₀ = v₀/(A · ω) = ${cs}. Il seno è ${xpos ? "positivo" : "negativo"} e il coseno è ${vpos ? "positivo" : "negativo"}: ${xpos ? (vpos ? "primo" : "secondo") : (vpos ? "quarto" : "terzo")} quadrante. φ₀ ≈ <b>${f} rad</b> (calcolatrice in radianti)`,
};

// fis12.ondas: un punto in un istante, differenza di fase e fase iniziale
S.ON = {
  fy: "y (cm)", fv: `${VY} (m/s)`,
  pt_q: (eq, x, t) => `Un’onda ha equazione ${ecu(eq)} ${SI}. Calcola l’elongazione y (cm) e la velocità di vibrazione ${VY} (m/s) del punto x = ${x} m nell’istante t = ${t} s, tutte e due con il segno.`,
  pt_s: (w, t, sg, k, x, ph, A, y, v, e) => `Fase: ${w} · ${t} ${sg} ${k} · ${x} ${e[0]} ${ph} rad (calcolatrice in radianti). y = A · sin(fase) ${gl(e[0])} ${A} · sin(${ph}) m ${gl(...e)} <b>${y} cm</b>. ${VY} = A · ω · cos(fase) ${gl(e[0])} ${A} · ${w} · cos(${ph}) ≈ <b>${v} m/s</b>.`,
  dx_q: (eq, dx) => `Un’onda ha equazione ${ecu(eq)} ${SI}. Quale differenza di fase (rad) c’è tra due punti a ${dx} m di distanza?`,
  dx_s: (k, dx, c, r) => `Δφ = k · Δx = ${k} · ${dx} = ${nudo(c) === "1" ? "" : c}π ≈ <b>${r} rad</b>`,
  dt_q: (eq, dt) => `Un’onda ha equazione ${ecu(eq)} ${SI}. Quale differenza di fase (rad) c’è, nello stesso punto, tra due istanti separati da ${dt} s?`,
  dt_s: (w, dt, c, r) => `Δφ = ω · Δt = ${w} · ${dt} = ${nudo(c) === "1" ? "" : c}π ≈ <b>${r} rad</b>`,
  estados: ["si trova in y = 0 e sta salendo", "si trova nel punto più alto (y = A)", "si trova in y = 0 e sta scendendo", "si trova nel punto più basso (y = −A)"],
  fases: ["0", "π/2", "π", "3π/2"],
  f0_q: (A, f, v, menos, e) => `Un’onda di ampiezza ${A} m e frequenza ${f} Hz avanza a ${v} m/s verso ${menos ? "+x" : "−x"}. Il punto x = 0, in t = 0, ${e}. Se scriviamo y = A · sin(ωt ${menos ? "−" : "+"} kx + φ₀), quanto vale φ₀?`,
  f0_s: (w, k, sg, A, c) => `ω = ${w} rad/s e k = ${k} rad/m (il segno davanti a kx è ${sg}, perché l’onda avanza verso ${sg === "−" ? "+x" : "−x"}). In x = 0 e t = 0: y = ${A} · sin φ₀ e ${VY} = A · ω · cos φ₀. ${[`y = 0, quindi φ₀ = 0 oppure π; il punto sale (${VY} > 0, cos φ₀ > 0): φ₀ = <b>0</b>.`, "y = A, quindi sin φ₀ = 1: φ₀ = <b>π/2</b>.", `y = 0, quindi φ₀ = 0 oppure π; il punto scende (${VY} < 0, cos φ₀ < 0): φ₀ = <b>π</b>.`, "y = −A, quindi sin φ₀ = −1: φ₀ = <b>3π/2</b> (equivale a −π/2)."][c]}`,
};

// fis12.fenomenos: tubi sonori
S.FE = {
  tubo_q: (cerrado, L, sig) => `Un tubo di ${L} m, ${cerrado ? "chiuso a un’estremità" : "aperto alle due estremità"}, è pieno d’aria (${suono}). Qual è ${sig ? "la frequenza (Hz) della prima armonica possibile dopo la fondamentale" : "la sua frequenza fondamentale (Hz)"}?`,
  tubo_s: (cerrado, n, L, r) => cerrado ? `Chiuso a un’estremità: nodo all’estremità chiusa e ventre a quella aperta; ci sono solo le armoniche dispari, f = (2n − 1) · v/(4L). ${n === 1 ? "Fondamentale" : "Dopo la fondamentale viene quindi la 3ª armonica"}: f = ${n === 1 ? "" : `${n} · `}340 / (4 · ${L}) = <b>${r} Hz</b>` :
    `Aperto alle due estremità: un ventre a ogni estremità e la stessa formula della corda, ${sub("f", "n")} = n · v/(2L). ${n === 1 ? "Fondamentale" : "2ª armonica"}: f = ${n === 1 ? "" : `${n} · `}340 / (2 · ${L}) = <b>${r} Hz</b>`,
};

// fis12.snell: due mezzi, lunghezza d’onda nel mezzo e lamina
S.SN = {
  med: ["vetro", "acqua", "diamante", "olio"],
  dos_q: (m1, n1, m2, n2, i) => `Un raggio di luce passa ${il(m1, { p: "da", g: m1 === "acqua" ? "f" : "m" })} (n₁ = ${n1}) ${il(m2, { p: "a", g: m2 === "acqua" ? "f" : "m" })} (n₂ = ${n2}) con un angolo di incidenza di ${i}°. Quanto vale l’angolo di rifrazione (°)?`,
  dos_s: (n1, i, n2, s, r, aleja) => `n₁ · sin î = n₂ · sin r̂, quindi sin r̂ = ${n1} · sin ${i}° / ${n2} = ${s} e r̂ = <b>${r}°</b>. Il raggio ${aleja ? "si allontana dalla normale (passa in un mezzo con indice minore)" : "si avvicina alla normale (passa in un mezzo con indice maggiore)"}.`,
  lam_q: (l, n) => `Una luce che nel vuoto ha una lunghezza d’onda di ${l} nm entra in un mezzo con n = ${n}. Quale lunghezza d’onda (nm) ha al suo interno?`,
  lam_s: (l, n, r) => `La frequenza non cambia e la velocità si divide per n, quindi ${sub("λ", "mezzo")} = λ₀/n = ${l} / ${n} = <b>${r} nm</b> (il colore resta lo stesso).`,
  lam2_q: (e, i, n) => `Un raggio di luce arriva con un angolo di incidenza di ${i}° su una lamina di vetro a facce piane e parallele di spessore e = ${e} cm (n = ${n}). Di quanto (cm) è spostato lateralmente il raggio che esce?`,
  lam2_s: (i, n, r, e, dif, d) => `Nel vetro: sin r̂ = sin ${i}° / ${n}, quindi r̂ = ${r}°. Il raggio esce parallelo a quello di entrata, spostato di d = e · sin(î − r̂)/cos r̂ ${gl(r)} ${e} · sin ${dif}° / cos ${r}° ≈ <b>${d} cm</b>`,
};

// fis12.doslentes (sistema di due lenti)
S.DL = {
  q: (p, f1, D, f2) => `Un oggetto si trova ${p} cm davanti a una lente convergente con f₁ = ${f1} cm. A ${D} cm da questa lente, dall’altra parte, c’è una seconda lente con f₂ = ${f2} cm. Calcola la distanza q₁ dell’immagine dalla prima lente (cm), la distanza q₂ dell’immagine finale dalla seconda lente (cm, negativa se l’immagine è virtuale) e l’ingrandimento totale ${GT} (con il segno).`,
  f1: "q₁ (cm)", f2: "q₂ (cm)", fa: GT,
  s: (f1, p1, q1, A1, D, p2, f2, q2, A2, A, e, capo, real) => `Lente 1: 1/q₁ = 1/f₁ − 1/p₁ = 1/${f1} − 1/${p1}, quindi q₁ ${e[0]} <b>${q1} cm</b>; G₁ = −q₁/p₁ ${e[1]} ${A1}. Questa immagine reale fa da oggetto per la lente 2, che è a d = ${D} cm dalla prima: p₂ = d − q₁ ${e[2]} ${p2} cm. Lente 2: 1/q₂ = 1/f₂ − 1/p₂ ${gl(e[2])} ${inv(f2)} − 1/${p2}, quindi q₂ ${e[3]} <b>${q2} cm</b>; G₂ = −q₂/p₂ ${e[4]} ${A2}. ${GT} = G₁ · G₂ ${e[5]} <b>${A}</b>. L’immagine finale è ${real ? "reale" : "virtuale"} e, rispetto all’oggetto, ${capo ? "capovolta" : "diritta"}.`,
};

// fis12.relatividad: energia cinetica relativistica e velocità per E = n · E₀
S.RE = {
  parts: [["un elettrone", 0.511], ["un protone", 938.3]],
  ec_q: (p, b) => `Quale energia cinetica (MeV) ha ${p} che si muove a ${b}c? (Energie a riposo: elettrone 0,511 MeV; protone 938,3 MeV)`,
  ec_s: (b, g0, e0, r, g = g0 === "2" ? g0 + MK : g0) => `γ = 1/√(1 − ${b}²) = ${g}; ${EC} = (γ − 1) · m · c² = (${g} − 1) · ${e0} = <b>${r} MeV</b>`,
  v_q: n => `A quale frazione della velocità della luce (v/c, in forma decimale) deve muoversi una particella perché la sua energia totale sia ${n} volte la sua energia a riposo?`,
  v_s: (n, inv_, r) => `E = γ · m · c² = ${n} · m · c², quindi γ = ${n} e 1 − v²/c² = 1/γ² = 1/${n}² = ${inv_}. Si ricava v/c = √(1 − ${inv_}) = <b>${r}</b>`,
};

// fis12.frenado (h ed L_e da due misure). Sodio e potassio, litio e calcio hanno qui lo stesso lavoro di estrazione
S.FR = {
  metales: [["del sodio o del potassio", 2.3], ["del sodio o del potassio", 2.3], ["del cesio", 2.1], ["del litio o del calcio", 2.9], ["del litio o del calcio", 2.9], ["dello zinco", 4.3], ["del rame", 4.7]],
  q: (f1, V1, f2, V2) => `Quando si illumina un metallo con una luce di frequenza ${per(f1, 15)} Hz, il potenziale di arresto è ${V1} V; con ${per(f2, 15)} Hz è ${V2} V. Calcola h (in unità di ${dieci(-34)} J·s), il lavoro di estrazione (eV) e la frequenza di soglia (in unità di ${dieci(15)} Hz). (${ge})`,
  fh: `h (${dieci(-34)} J·s)`, fw: `${LE} (eV)`, ff: `f₀ (${dieci(15)} Hz)`,
  s: (V2, V1, f2, f1, s, h, hf, W, f0, met, e) => { const hx = gl(e[0], e[2]) === UG ? fisso(hf, 2) : hf;
    return `Da e · ${VA} = h · f − ${LE} si ricava ${VA} = (h/e) · f − ${LE}/e: una retta di pendenza h/e. Pendenza: (${V2} − ${V1}) / ((${f2} − ${f1}) · ${dieci(15)}) ${e[0]} ${per(s, -15)} V·s, quindi h = e · (h/e) ${gl(e[0])} ${QE} · ${per(s, -15)} ${gl(e[0], e[1])} <b>${per(h, -34)} J·s</b>. Con la prima misura, in eV: h · f ${gl(e[0])} ${per(s, -15)} · ${per(f1, 15)} ${gl(e[0], e[2])} ${hx} eV e ${LE} = h · f − e · ${VA} ${gl(e[0], e[2])} ${hx} − ${V1} ${gl(e[0], e[2], e[3])} <b>${W} eV</b> (il valore ${met}). f₀ = ${LE}/h ${gl(e[0], e[3])} ${e[3] === "≈" ? fisso(W, 2) : W} / (${per(s, -15)}) ${gl(e[0], e[3], e[4])} <b>${per(f0, 15)} Hz</b>.`; },
};

// fis12.enlace: difetto di massa dalle masse (masse nucleari)
S.EN = {
  // [nucleo, Z, A, massa nucleare (u)]
  nucleos: [["elio-4", 2, 4, 4.00151], ["litio-7", 3, 7, 7.01436], ["carbonio-12", 6, 12, 11.99671], ["azoto-14", 7, 14, 13.99923], ["ossigeno-16", 8, 16, 15.99052], ["ferro-56", 26, 56, 55.92068], ["uranio-235", 92, 235, 234.99342]],
  q: (name, Z, A, m) => `Il nucleo di ${name} (Z = ${Z}, A = ${A}) ha una massa di ${m} u. Calcola il suo difetto di massa (u) e la sua energia di legame per nucleone (MeV). (${MPR} = 1,00728 u; ${sub("m", "n")} = 1,00866 u; ${gu})`,
  fm: "Δm (u)", fe: `${EL}/A (MeV)`,
  s: (Z, N, m, dm, e, A, ea) => `Δm = Z · ${MPR} + N · ${sub("m", "n")} − m = ${Z} · 1,00728 + ${N} · 1,00866 − ${m} = <b>${dm} u</b>. ${EL} = ${dm} · 931,5 = ${e} MeV; ${EL}/A = ${e} / ${A} = <b>${ea} MeV per nucleone</b>.`,
};

// fis12.laplace: forza sulle correnti (qui L è la lunghezza del filo)
S.LP = {
  f_q: (L, I, B, a) => `Un tratto di ${L} cm di un filo percorso da ${I} A si trova in un campo magnetico di ${B} T, ${a === 90 ? "perpendicolare al filo" : `che forma un angolo di ${a}° con il filo`}. Quale forza (N) agisce su questo tratto?`,
  f_s: (I, L, B, a, r) => `Legge di Laplace: F = I · L · B · sin α = ${I} · ${L} · ${B} · sin ${a}° = <b>${r} N</b>.${a === 90 ? "" : " Se il filo fosse parallelo al campo, la forza sarebbe nulla."}`,
  i_q: (L, B, F) => `Quale intensità di corrente (A) deve percorrere un filo di ${L} cm, perpendicolare a un campo magnetico di ${B} T, perché la forza sul filo sia di ${F} N?`,
  i_s: (F, L, B, r) => `Da F = I · L · B (sin 90° = 1) si ricava I = F/(L · B) = ${F} / (${L} · ${B}) = <b>${r} A</b>.`,
  bal_q: (L, m, B) => `Un tratto di filo orizzontale, lungo ${L} cm e di ${m} g di massa, è appeso a due molle in un campo magnetico orizzontale di ${B} T, perpendicolare al filo. Con quale intensità di corrente (A) le molle non sostengono più nessun peso? (${g98})`,
  bal_s: (m, L, B, r) => `La forza magnetica deve equilibrare il peso: I · L · B = m · g, quindi I = m · g/(L · B) = ${m} · 9,8 / (${L} · ${B}) = <b>${r} A</b> (con il verso adatto perché la forza punti verso l’alto).`,
  m_q: (N, S, I, B, th) => `Una bobina di ${sp(N)} di ${S} cm², percorsa da ${I} A, si trova in un campo magnetico uniforme di ${B} T. ${th === 90 ? "Il suo piano è parallelo al campo." : `La sua normale forma un angolo di ${th}° con il campo.`} Quale momento (N·m) agisce sulla bobina?`,
  m_s: (N, I, S, B, th, r) => `M = N · I · S · B · sin θ, dove θ è l’angolo tra la <b>normale</b> e il campo${th === 90 ? " (piano parallelo al campo: θ = 90°, momento massimo)" : ""}. S = ${S} m². M = ${N} · ${I} · ${zp(S)} · ${B} · sin ${th}° = <b>${r} N·m</b>.`,
  im_q: (N, S, B, M) => `Una bobina di ${sp(N)} di ${S} cm² ha il piano parallelo a un campo magnetico di ${B} T. Quale intensità di corrente (A) produce un momento di ${M} N·m?`,
  im_s: (M, N, S, B, r) => `Il piano è parallelo al campo: θ = 90°. I = M/(N · S · B) = ${M} / (${N} · ${S} · ${B}) = <b>${r} A</b> (S in m²).`,
  cambio: (i, x) => `${{ 2: "raddoppia", 3: "triplica", 0.5: "si dimezza" }[x]} ${["l’intensità di corrente", "la lunghezza del filo immerso nel campo", "il campo magnetico"][i]}`,
  lista: cs => cs.length > 1 ? cs.slice(0, -1).join(", ") + " e " + cs[cs.length - 1] : cs[0],
  prop_q: c => `Un filo percorso da corrente si trova in un campo magnetico. Se ${c}, per quale numero si moltiplica la forza sul filo?`,
  prop_s: (fs, r, many) => `F = I · L · B · sin α è proporzionale a I, a L e a B: la forza si moltiplica per ${many ? `${fs} = ` : ""}<b>${r}</b>${nudo(r) === "1" ? " (non cambia)" : ""}.`,
};

// fis12.ojo: l’occhio e gli strumenti ottici (nel microscopio L è la lunghezza del tubo)
S.OJ = {
  miope_q: r => `Quale potere diottrico (in diottrie) devono avere gli occhiali di una persona miope con il punto remoto a ${r} cm? Scrivi anche il segno. (Trascura la distanza tra gli occhiali e l’occhio.)`,
  miope_s: (r, P) => `Degli oggetti molto lontani (1/p = 0) la lente deve formare un’immagine virtuale nel punto remoto (q = −${r} m): D = 1/p + 1/q = 0 + 1/(−${r}) = <b>${P} ${diottrie(P)}</b>. È una lente divergente.`,
  lejos_q: pp => `Una persona ha il punto prossimo a ${pp} cm e vuole leggere a 25 cm. Quale potere diottrico (in diottrie) devono avere i suoi occhiali? (Trascura la distanza tra gli occhiali e l’occhio.)`,
  lejos_s: (pp, i, P) => `Del libro (p = 0,25 m) la lente deve formare un’immagine virtuale nel punto prossimo (q = −${pp} m): D = 1/p + 1/q = 1/0,25 + 1/(−${pp}) = 4 − ${i} = <b>${P} ${diottrie(P)}</b>. È una lente convergente.`,
  lupa_q: f => `Quale ingrandimento dà una lente d’ingrandimento con ${f} cm di distanza focale, con l’immagine all’infinito (occhio rilassato)? (Punto prossimo: 25 cm)`,
  lupa_s: (f, M) => `M = 25 cm/f = 25 / ${f} = <b>${M}</b>.`,
  lupaf_q: M => `Quale distanza focale (cm) deve avere una lente d’ingrandimento per dare un ingrandimento di ${M} con l’occhio rilassato? (Punto prossimo: 25 cm)`,
  lupaf_s: (M, f) => `Da M = 25 cm/f si ricava f = 25 cm/M = 25 / ${M} = <b>${f} cm</b>.`,
  micro_q: (fo, fc, L) => `Quale ingrandimento (in valore assoluto) dà un microscopio con un obiettivo di ${fo} mm di distanza focale, un oculare di ${fc} mm e un tubo lungo ${L} mm? (Punto prossimo: 25 cm)`,
  micro_s: (L, fo, fc, a, b, M) => `|M| = (L/${sub("f", "ob")}) · (250 mm/${sub("f", "oc")}) = (${L}/${fo}) · (250/${fc}) = ${a} · ${b} = <b>${M}</b> (tutte le lunghezze in mm). L’immagine finale è capovolta.`,
  tele_q: (fo, fc) => `Quale ingrandimento (in valore assoluto) dà un telescopio con un obiettivo di ${fo} m di distanza focale e un oculare di ${fc} cm?`,
  tele_s: (fo, fc, M) => `|M| = ${sub("f", "ob")}/${sub("f", "oc")}, con le due distanze focali nella stessa unità di misura: ${fo} cm / ${fc} cm = <b>${M}</b>.`,
  tubo_q: (fo, fc) => `Un telescopio di Keplero ha un obiettivo di ${fo} m di distanza focale e un oculare di ${fc} cm. Quale lunghezza approssimativa (m) ha il tubo?`,
  tubo_s: (fo, fc, L) => `I fuochi dell’obiettivo e dell’oculare coincidono, quindi la lunghezza del tubo è la somma delle distanze focali: ${fo} + ${fc} = <b>${L} m</b>.`,
  acom_q: s => `In un modello semplice dell’occhio, la lente è a ${s} mm dalla retina. Quale potere diottrico (in diottrie) ha quando l’occhio guarda all’infinito?`,
  acom_s: (s, P) => `Quando l’occhio guarda all’infinito (1/p = 0), l’immagine si forma sulla retina (q = ${s} m): D = 1/p + 1/q = 0 + 1/${s} = <b>${P} diottrie</b>. Per mettere a fuoco a 25 cm il cristallino deve guadagnare altre 4 diottrie circa (accomodamento).`,
  // [domanda, risposte (la prima è quella giusta), spiegazione]
  conceptos: [
    ["Quale tipo di lente corregge la miopia?", ["Divergente", "Convergente", "Cilindrica"], "L’occhio miope è troppo convergente e mette a fuoco davanti alla retina: serve una lente <b>divergente</b>."],
    ["Quale tipo di lente corregge l’ipermetropia?", ["Convergente", "Divergente", "Cilindrica"], "L’occhio ipermetrope è poco convergente e mette a fuoco dietro la retina: serve una lente <b>convergente</b>."],
    ["Quale tipo di lente corregge l’astigmatismo?", ["Cilindrica", "Convergente", "Divergente"], "La cornea ha una curvatura diversa a seconda della direzione: si corregge con una lente <b>cilindrica</b>."],
    ["Che cosa vede male una persona miope senza occhiali?", ["Gli oggetti lontani", "Gli oggetti vicini", "I colori"], "L’occhio miope mette a fuoco gli oggetti lontani davanti alla retina: vede male <b>da lontano</b>."],
    ["Perché con l’età compare la presbiopia?", ["Perché il cristallino perde elasticità e l’occhio non riesce più ad accomodare per vedere da vicino", "Perché l’occhio si allunga", "Perché la cornea si incurva troppo"], "Quando il cristallino perde <b>elasticità</b>, l’occhio accomoda meno e il punto prossimo si allontana. Si corregge con lenti convergenti per leggere."],
    ["Com’è l’immagine che l’occhio forma sulla retina?", ["Reale, capovolta e più piccola dell’oggetto", "Virtuale e diritta", "Reale, diritta e più grande dell’oggetto"], "L’occhio è un sistema convergente, come una fotocamera: l’immagine è <b>reale, capovolta e più piccola</b> dell’oggetto; è il cervello a raddrizzarla."],
    ["Che cosa conta di più in un telescopio astronomico?", ["Il diametro dell’obiettivo, che raccoglie più luce", "L’ingrandimento", "La lunghezza del tubo"], "Più grande è l’obiettivo, <b>più luce raccoglie</b>: si vedono astri più deboli e dettagli più fini."],
    ["Come fa l’occhio a mettere a fuoco oggetti a distanze diverse?", ["I muscoli ciliari cambiano la curvatura del cristallino", "Il cristallino si avvicina alla retina o se ne allontana", "La pupilla cambia dimensione"], "È l’<b>accomodamento</b>: cambia il potere diottrico del cristallino. Nelle fotocamere, invece, si sposta l’obiettivo."],
  ],
};

// fis12.ondasem: le onde elettromagnetiche
const DELLE = { "onde radio": "delle onde radio", "microonde": "delle microonde", "radiazione infrarossa": "dell’infrarosso", "luce visibile": "della luce visibile", "radiazione ultravioletta": "dell’ultravioletto", "raggi X": "dei raggi X", "raggi gamma": "dei raggi gamma" };
S.OE = {
  fm_q: f => `Quale lunghezza d’onda (m) hanno le onde di una stazione radio FM che trasmette a ${f} MHz? (${gc})`,
  fm_s: (f, l) => `λ = c/f = ${C8} / (${per(f, 6)}) = <b>${l} m</b>.`,
  ghz: [["il Wi-Fi", 2.4], ["il Wi-Fi nella banda alta", 5], ["un forno a microonde", 2.45], ["il Bluetooth", 2.4], ["un radar per il controllo della velocità", 24]],
  ghz_q: (w, f) => `${cap(w)} funziona a ${f} GHz. Quale lunghezza d’onda (cm) ha questa radiazione? (${gc})`,
  ghz_s: (f, l) => `λ = c/f = ${C8} / (${per(f, 9)}) m = 30 / ${f} cm = <b>${l} cm</b>.`,
  luz_q: l => `Quale frequenza ha una luce di ${l} nm? Esprimi il risultato in unità di ${dieci(14)} Hz. (${gc})`,
  luz_s: (l, f) => `f = c/λ = ${C8} / (${per(l, -9)}) = <b>${per(f, 14)} Hz</b>.`,
  b_q: E => `Il campo elettrico di un’onda elettromagnetica nel vuoto ha un’ampiezza E₀ = ${E} V/m. Quale ampiezza ha il campo magnetico? Esprimi il risultato in unità di ${dieci(-8)} T. (${gc})`,
  b_s: (E, b, n) => `In un’onda elettromagnetica nel vuoto E = c · B, quindi B₀ = E₀/c = ${E} / (${C8}) = <b>${per(b, -8)} T</b>${n ? ` = ${n} T` : ""}. È minuscolo: le antenne rivelano soprattutto il campo elettrico.`,
  // [tragitto, distanza (mantissa, esponente), in minuti]
  viajes: [["dal Sole alla Terra", 1.5, 11, true], ["dalla Luna alla Terra", 3.84, 8, false], ["da Giove alla Terra, quando i due pianeti sono più vicini", 6.3, 11, true], ["da un satellite GPS alla Terra", 2.02, 7, false]],
  t_q: (w, d, min) => `Quanto tempo impiega la luce ad arrivare ${w}? La distanza è di ${d} m. Esprimi il risultato in ${min ? "minuti, con una cifra decimale" : "secondi"}. (${gc})`,
  t_s: (d, t, min, r) => min ? `t = d/c = ${d} / (${C8}) = ${t} s; ${t} / 60 = <b>${r} min</b>.` : `t = d/c = ${d} / (${C8}) = <b>${r} s</b>.`,
  int_q: (P, r) => `Una lampadina emette ${P} W di luce in modo uguale in tutte le direzioni. Quale intensità (W/m²) arriva a ${r} m di distanza?`,
  int_s: (P, r, I) => `La potenza si distribuisce su una sfera di raggio ${r} m: I = P/(4πr²) = ${P} / (4π · ${r}²) = <b>${I} W/m²</b>. Diminuisce con il quadrato della distanza.`,
  // [radiazione, lunghezze d’onda di esempio, intervallo, soggetto, nome nella frase]
  espectro: [["Onde radio", ["3 m", "300 m", "10 m"], "maggiori di 1 m", "Le onde radio hanno", "onde radio"], ["Microonde", ["12 cm", "1 cm", "5 mm"], "tra 1 mm e 1 m", "Le microonde hanno", "microonde"],
    ["Infrarosso", ["10 μm", "2 μm", "900 nm"], "tra 700 nm e 1 mm", "L’infrarosso ha", "radiazione infrarossa"], ["Luce visibile", ["500 nm", "650 nm", "450 nm"], "tra 400 nm e 700 nm", "La luce visibile ha", "luce visibile"],
    ["Ultravioletto", ["250 nm", "300 nm", "100 nm"], "tra 10 nm e 400 nm", "L’ultravioletto ha", "radiazione ultravioletta"], ["Raggi X", ["0,1 nm", "1 nm", "0,05 nm"], "tra 0,01 nm e 10 nm", "I raggi X hanno", "raggi X"],
    ["Raggi gamma", ["0,001 nm", "0,0005 nm", "0,002 nm"], "minori di 0,01 nm", "I raggi gamma hanno", "raggi gamma"]],
  tipo_q: l => `Quale tipo di radiazione elettromagnetica ha una lunghezza d’onda di ${l}?`,
  tipo_s: (l, e) => `${e[3]} lunghezze d’onda ${e[2]}: ${l} corrisponde a <b>${e[4]}</b>.`,
  masf_q: "Quale di queste radiazioni ha la frequenza maggiore?",
  menf_q: "Quale di queste radiazioni ha la frequenza minore?",
  orden_s: (e, hi) => `Dalla frequenza minore alla maggiore: onde radio, microonde, infrarosso, luce visibile, ultravioletto, raggi X, raggi gamma (per la lunghezza d’onda l’ordine è inverso). Qui la frequenza ${hi ? "maggiore" : "minore"} è quella <b>${DELLE[e[4]]}</b>.`,
};

// fis12.debroglie: dualismo onda-particella e principio di indeterminazione
S.DB = {
  v_q: v => `Quale lunghezza d’onda di de Broglie (nm) ha un elettrone che si muove a ${per(v, 6)} m/s? (${gh}; ${gm})`,
  v_s: (v, l) => `λ = h/(m · v) = ${HP} / (${ME} · ${per(v, 6)}) m = <b>${l} nm</b>. È l’ordine di grandezza delle dimensioni di un atomo.`,
  V_q: V => `Un elettrone, inizialmente fermo, è accelerato da una differenza di potenziale di ${V} V. Quale lunghezza d’onda di de Broglie (nm) ha alla fine? (${gh}; ${gm}; ${ge})`,
  V_s: (V, l) => `Da ½ · m · v² = e · V si ricava p = √(2 · m · e · V): λ = h/√(2 · m · e · V) = ${HP} / √(2 · ${ME} · ${QE} · ${V}) m = <b>${l} nm</b>.`,
  ep_q: `Un elettrone e un protone si muovono alla stessa velocità. Quanto vale il rapporto tra la lunghezza d’onda di de Broglie dell’elettrone e quella del protone? (${MPR} = ${MP} kg; ${sub("m", "e")} = ${ME} kg)`,
  ep_s: r => `λ = h/(m · v): a parità di velocità, λ è inversamente proporzionale alla massa. ${sub("λ", "e")}/${sub("λ", "p")} = ${MPR}/${sub("m", "e")} = ${MP} / (${ME}) = <b>${r}</b>.`,
  dxe_q: dx => `La posizione di un elettrone è nota con un’indeterminazione di ${dx} m. Qual è l’indeterminazione minima della sua velocità? Esprimi il risultato in unità di ${dieci(5)} m/s. (${gh}; ${gm})`,
  dxe_s: (dx, r) => `Da Δx · Δp ≥ h/(4π) si ricava Δv ≥ h/(4π · m · Δx) = ${HP} / (4π · ${ME} · ${dx}) m/s = <b>${per(r, 5)} m/s</b>. Per questo nell’atomo si parla di orbitali e non di orbite.`,
  dxp_q: `Un protone è confinato in un nucleo, con Δx ≈ ${dieci(-14)} m. Qual è l’indeterminazione minima della sua velocità? Esprimi il risultato in unità di ${dieci(6)} m/s. (${gh}; ${MPR} = ${MP} kg)`,
  dxp_s: r => `Da Δx · Δp ≥ h/(4π) si ricava Δv ≥ h/(4π · m · Δx) = ${HP} / (4π · ${MP} · ${dieci(-14)}) m/s = <b>${per(r, 6)} m/s</b>. I nucleoni si muovono molto velocemente dentro il nucleo.`,
  dE_q: t => `Un atomo resta in uno stato eccitato per circa ${t.replace(/^1 ?· ?/, "")} s. Qual è l’indeterminazione minima dell’energia di questo stato? Esprimi il risultato in unità di ${dieci(-8)} eV. (${gh}; 1 eV = ${QE} J)`,
  dE_s: (t, r) => `ΔE ≥ h/(4π · Δt) = ${HP} / (4π · ${t.replace(/^1 ?· ?/, "")}) J. Dividiamo per ${QE} J/eV: l’indeterminazione minima è ≈ <b>${per(r, -8)} eV</b>. Per questo le righe spettrali hanno una larghezza naturale.`,
  p_q: l => `Quale quantità di moto ha un fotone di luce di ${l} nm? Esprimi il risultato in unità di ${dieci(-27)} kg·m/s. (${gh})`,
  p_s: (l, r) => `Per un fotone, p = h/λ = ${HP} / (${per(l, -9)}) = <b>${per(r, -27)} kg·m/s</b>. (Non si usa p = m · v: il fotone non ha massa.)`,
};

// fis12.reacciones: fissione e fusione nucleare
S.RN = {
  elem: { Kr: "kripton", Sr: "stronzio", Rb: "rubidio", Zr: "zirconio", Y: "ittrio", Mo: "molibdeno" },
  fisn_q: (x, y) => `Nella fissione ²³⁵U + n → ${x} + ${y} + x n si liberano x neutroni. Quanto vale x?`,
  fisn_s: (ax, ay, n) => `Il numero di massa si conserva: 235 + 1 = ${ax} + ${ay} + x, quindi x = 236 − ${ax + ay} = <b>${n}</b>.`,
  fisx_q: (x, n) => `Completa la fissione <sup>235</sup><sub>92</sub>U + <sup>1</sup><sub>0</sub>n → ${x} + <sup>A</sup><sub>Z</sub>X + ${n} <sup>1</sup><sub>0</sub>n. Quanto valgono A e Z?`,
  fisx_s: (ax, n, A, zx, Z, el) => `Si conservano il numero di massa e la carica. A = 236 − ${ax} − ${n} = <b>${A}</b>; Z = 92 − ${zx} = <b>${Z}</b>: è ${il(`${el}-${A}`)}.`,
  // [reazione, massa dei reagenti, massa dei prodotti] (u)
  reac: [["D + T → ⁴He + n (masse in u: D 2,014102; T 3,016049; ⁴He 4,002603; n 1,008665)", 5.030151, 5.011268],
    ["D + D → ³He + n (masse in u: D 2,014102; ³He 3,016029; n 1,008665)", 4.028204, 4.024694],
    ["D + D → T + p (masse in u: D 2,014102; T 3,016049; p 1,007825)", 4.028204, 4.023874],
    ["D + ³He → ⁴He + p (masse in u: D 2,014102; ³He 3,016029; ⁴He 4,002603; p 1,007825)", 5.030131, 5.010428],
    ["⁶Li + n → ⁴He + T (masse in u: ⁶Li 6,015123; n 1,008665; ⁴He 4,002603; T 3,016049)", 7.023788, 7.018652],
    ["²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3 n (masse in u: ²³⁵U 235,043930; n 1,008665; ¹⁴¹Ba 140,914411; ⁹²Kr 91,926156)", 236.052595, 235.866562]],
  q_q: r => `Quanta energia (MeV) si libera nella reazione ${r}? (${gu})`,
  q_s: (mr, mp, dm, Q) => `Reagenti: ${mr} u; prodotti: ${mp} u. Δm = ${dm} u, quindi Q = Δm · c² = ${dm} · 931,5 = <b>${Q} MeV</b>. I prodotti hanno una massa un po’ minore perché i loro nucleoni sono più legati.`,
  fps_q: P => `Un reattore nucleare produce una potenza termica di ${P} MW. Ogni fissione libera circa 200 MeV. Quante fissioni avvengono ogni secondo? Esprimi il risultato in unità di ${dieci(19)}. (1 MeV = ${MEV} J)`,
  fps_s: (P, n) => `Ogni fissione: 200 · ${MEV} J = ${per("3,2", -11)} J. Fissioni al secondo: ${per(P, 6)} / (${per("3,2", -11)}) = <b>${per(n, 19)}</b>.`,
  // [reazione, A, Z, particella]
  trans: [["<sup>14</sup><sub>7</sub>N + <sup>4</sup><sub>2</sub>He → <sup>17</sup><sub>8</sub>O + <sup>A</sup><sub>Z</sub>X", 1, 1, "un protone (la reazione di Rutherford, 1919)"],
    ["<sup>9</sup><sub>4</sub>Be + <sup>4</sup><sub>2</sub>He → <sup>12</sup><sub>6</sub>C + <sup>A</sup><sub>Z</sub>X", 1, 0, "un neutrone (così lo scoprì Chadwick nel 1932)"],
    ["<sup>27</sup><sub>13</sub>Al + <sup>4</sup><sub>2</sub>He → <sup>30</sup><sub>15</sub>P + <sup>A</sup><sub>Z</sub>X", 1, 0, "un neutrone (così si ottenne nel 1934 il primo isotopo radioattivo artificiale, il fosforo-30)"],
    ["<sup>7</sup><sub>3</sub>Li + <sup>1</sup><sub>1</sub>H → 2 <sup>A</sup><sub>Z</sub>X", 4, 2, "l’elio-4: si formano due particelle α"],
    ["<sup>2</sup><sub>1</sub>H + <sup>3</sup><sub>1</sub>H → <sup>A</sup><sub>Z</sub>X + <sup>1</sup><sub>0</sub>n", 4, 2, "l’elio-4 (la fusione nucleare del deuterio con il trizio)"],
    ["<sup>6</sup><sub>3</sub>Li + <sup>1</sup><sub>0</sub>n → <sup>4</sup><sub>2</sub>He + <sup>A</sup><sub>Z</sub>X", 3, 1, "il trizio (così si dovrebbe produrre nei reattori a fusione)"]],
  trans_q: r => `Completa la reazione nucleare ${r}. Quanto valgono A e Z?`,
  trans_s: (A, Z, name) => `Il numero di massa e la carica sono uguali nei due membri: A = <b>${A}</b> e Z = <b>${Z}</b>. È ${name}.`,
  // [domanda, risposte (la prima è quella giusta), spiegazione]
  conceptos: [
    ["A che cosa serve il moderatore in un reattore nucleare?", ["A rallentare i neutroni, perché provochino più fissioni dell’uranio-235", "Ad assorbire neutroni e a spegnere il reattore", "A raffreddare il combustibile"], "La fissione dell’uranio-235 avviene molto più facilmente con neutroni <b>lenti</b>. Ad assorbire i neutroni sono le barre di controllo."],
    ["A che cosa servono le barre di controllo in un reattore nucleare?", ["Ad assorbire neutroni e a regolare la reazione a catena", "A rallentare i neutroni", "A produrre vapore"], "Contengono boro o cadmio e <b>assorbono neutroni</b>; se si inseriscono del tutto, fermano la reazione a catena."],
    ["Che cosa serve perché avvenga la fusione nucleare?", ["Temperature di più di cento milioni di gradi, per vincere la repulsione elettrica", "Uranio arricchito", "Neutroni lenti"], "I nuclei, con carica positiva, si respingono: si avvicinano abbastanza solo se si urtano a velocità enormi, cioè a <b>temperature altissime</b> (in un plasma)."],
    ["Com’è la massa dei prodotti di una fissione o di una fusione nucleare rispetto a quella dei reagenti?", ["Un po’ minore; la differenza si libera come energia", "Esattamente uguale", "Maggiore"], "I nucleoni si conservano, ma sono più legati: la massa diminuisce un po’ e si libera l’energia Q = Δm · c²."],
    ["A che cosa serve il fluoro-18 in medicina?", ["Come emettitore di positroni nella tomografia PET", "Come sorgente di neutroni", "A sterilizzare gli strumenti"], "Si lega al glucosio: le cellule che consumano più glucosio, come quelle tumorali, si vedono nell’immagine <b>PET</b>."],
    ["Una centrale nucleare può esplodere come una bomba atomica?", ["No, il suo combustibile non è abbastanza arricchito", "Sì, se si guasta il raffreddamento", "Sì, se si estraggono le barre di controllo"], "L’uranio di una centrale contiene solo il 3–5% di uranio-235. Possono esserci esplosioni di vapore o di idrogeno, ma <b>non un’esplosione nucleare</b>."],
    ["Da dove viene l’energia del Sole?", ["Dalla fusione nucleare dell’idrogeno in elio", "Dalla fissione dell’uranio", "Dalla combustione dell’idrogeno"], "Nel suo centro, a 15 milioni di gradi, la catena protone-protone trasforma l’idrogeno in <b>elio</b>."],
    ["Quale percentuale di uranio-235 contiene il combustibile di una centrale nucleare?", ["Il 3–5%", "Lo 0,7%, come l’uranio naturale", "Più del 90%"], "L’uranio si arricchisce dallo 0,7% naturale fino al <b>3–5%</b>."],
  ],
};

// Soluzioni: se a sinistra di «=» (dopo l’ultima punteggiatura, «e», «quindi» o uguale) c’è un valore arrotondato, allora «≈»: 3 · 33,3 ≈ 100
const tondo = f => (...a) => { let s = f(...a), t; const re = new RegExp(`(${MK}(?:(?![.;:,] | e | quindi | \\([a-zà-ù])[^=≈${UG}])*)=`, "g"); while ((t = s.replace(re, `$1${UG}`)) !== s) s = t; return s; };
const tondi = o => { for (const k of Object.keys(o)) if (/(?:^|_)s\d?$|^paso$|^suma$|^hu_[ez]s$/.test(k)) o[k] = Array.isArray(o[k]) ? o[k].map(tondo) : typeof o[k] === "function" ? tondo(o[k]) : o[k]; };
[S, S.PA, S.DM, S.TG, S.OR, S.DC, S.EE, S.DH, S.FA, S.VA, S.TR, S.MA, S.ON, S.FE, S.SN, S.DL, S.RE, S.FR, S.EN, S.LP, S.OJ, S.OE, S.DB, S.RN].forEach(tondi);

// ── Ultimo ritocco dell’esercizio intero (gen/fis12.js chiama S.fis12.post dopo gli arrotondamenti) ──
// IT.tidy: 12.500 e U+00A0 davanti a m, s, kg, N, J…; UNIT: quello che lì manca, e le unità dopo una potenza di dieci (10⁶ m/s) o dopo π
const UNIT = /([\d⁰¹²³⁴⁵⁶⁷⁸⁹π](?:<\/sup>)?(?:<\/b>)?) (?=(?:(?:[kMGmfnμc]?(?:J|W|N|V|C|T|A|Hz|eV|m|s))[²³]?|kg|g|Mpc|UA|Wb|Ω|rad|u|diottri[ae]|Bq|dB|min|spire|giri|ann[oi]|giorni|miliardi|fotoni|temp[oi] di|raggi)(?![\p{L}\d]|<su[bp]>)|\(km\/s\))/gu;
// Potenze di dieci scritte sempre allo stesso modo: ·10<sup>6</sup> e · 10⁶ → · 10<sup>6</sup>
const APICI = "⁰¹²³⁴⁵⁶⁷⁸⁹", potenze = s => s.replace(/(\d) ?· ?10(⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (m, x, e) => `${x} · 10<sup>${[...e].map(c => c === "⁻" ? "−" : APICI.indexOf(c)).join("")}</sup>`);
const fx = s => IT.tidy(potenze(s.split(SEP).join("").split(UG).join("≈"))).split(/(\$[^$]*\$)/).map((x, i) => i % 2 ? x : x.replace(UNIT, "$1\u00a0")).join("");
// Altri modi giusti di scrivere l’unità che compare nella soluzione o nell’etichetta della casella, oltre a quelli che il motore riconosce da solo
const SAME = { "m/s²": ["N/kg"], "N/kg": ["m/s²", "m/s2", "m/s^2"], "MJ/kg": ["megajoule/kg"], "N/C": ["V/m"], "V/m": ["N/C"], "kN/C": ["kV/m"], mJ: ["millijoule"], fN: ["femtonewton"], mT: ["millitesla"], "μT": ["microtesla", "uT"], "mN/m": ["millinewton/m"],
  Wb: ["V·s", "Vs", "weber"], spire: ["spira", "spire"], "N·m": ["Nm", "newton metro", "newton per metro"], Hz: ["s⁻¹", "s-1", "s^-1"], dB: ["decibel"], Mpc: ["megaparsec"], MeV: ["megaelettronvolt"], Bq: ["becquerel", "s⁻¹", "s-1", "s^-1"],
  diottrie: ["m⁻¹", "m-1", "m^-1", "D", "diottria", "diottrie"], diottria: ["m⁻¹", "m-1", "m^-1", "D", "diottria", "diottrie"], W: ["J/s"], J: ["N·m", "Nm"], kW: ["kJ/s"], N: ["kg·m/s²", "kg·m/s2", "kg·m/s^2"],
  "MeV per nucleone": ["MeV", "MeV/nucleone", "MeV a nucleone"], anni: ["anno", "anni", "a"], "miliardi di anni": ["miliardi di anni", "miliardi d’anni", "miliardi", "Ga"], "N·m²/C": ["V·m", "Vm"], u: ["uma"], "kg·m/s": ["N·s", "Ns"] };
const altre = u => SAME[u] || [];
const piatto = s => String(s).replace(/<sup>(.*?)<\/sup>/g, "^$1").replace(/<[^>]*>/g, "").replace(/\u00a0/g, " ");
// La risposta che si vede vale sempre (se l’arrotondamento conta più di tol)
const vale = o => {
  const v = window.WA.parseNum(String(window.WA.answerHtml(o)).replace(/<[^>]+>/g, "")), d = Math.abs(v - o.ans);
  if (v !== null && o.tol != null && d > o.tol) o.tol = d + 1e-9;
};
S.post = it => {
  for (const k of ["q", "sol", "hint", "ansHtml"]) if (typeof it[k] === "string") it[k] = fx(it[k]);
  if (Array.isArray(it.opts)) it.opts = it.opts.map(fx);
  (it.fields || []).forEach(f => {
    for (const k of ["label", "ansHtml"]) if (typeof f[k] === "string") f[k] = fx(f[k]);
    const m = /\(([^()]*)\)$/.exec(piatto(f.label || "")), u = m ? altre(m[1]) : [];
    if (u.length) f.unit = u;
    if (f.kind === "num") vale(f);
  });
  if (it.kind === "num") {
    let u = ""; for (const m of String(it.sol).matchAll(/<b>[−+]?[\d.,]+(?: · 10<sup>[−\d]+<\/sup>)?(°|[\u00a0 ][^]*?)?<\/b>/g)) u = piatto(m[1] || "").trim();
    const v = altre(u); if (v.length) it.unit = v;
    vale(it);
  }
  return it;
};
})();
