/* WikiAula — texts and banks for gen/fis12.js (Physics, Grade 12), in English (US). */
"use strict";
(function () {
const G = window.WA.I18N.en.gen;
const S = G.fis12 = G.fis12 || {};
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const nn = x => window.WA.H.n(x);   // 1,000 · 10,500
// "a" or "an" before a number as it is read aloud: an 8, an 11, an 18, an 80, an 800; a 1,800, a 180, a 0.5
const aN = x => { const t = String(x).replace(/[^\d.]/g, ""), ip = t.split(".")[0], lead = ip.slice(0, ((ip.length - 1) % 3) + 1);
  return /^8/.test(t) || lead === "11" || lead === "18" ? "an" : "a"; };
const AN = x => cap(aN(x));
const aW = w => /^[aeio]/i.test(w) ? "an" : "a";   // before a word (a gold nucleus, an aluminum nucleus)
const rr = r => /[.,]\d{3}$/.test(r) ? "≈" : "=";   // a distance rounded to three decimals: "≈"
const G11 = "6.67 × 10<sup>−11</sup>", K9 = "9 × 10<sup>9</sup>", MU0 = "4π × 10<sup>−7</sup>", QE = "1.6 × 10<sup>−19</sup>";
const ORD = ["", "first", "second", "third", "fourth"];
const halfLives = n => `${n} half-li${n > 1 ? "ves" : "fe"}`;
const image = (real, inv, mayor) => `the image is ${real ? "real" : "virtual"}, ${inv ? "inverted" : "upright"}, and ${mayor > 0 ? "larger than" : mayor < 0 ? "smaller than" : "the same size as"} the object.`;
Object.assign(S, {
  pl_n: ["Earth", "Mars", "the Moon", "Jupiter", "Venus"],
  cg_q: [(n, M, R) => `Find the gravitational field strength (N/kg) at the surface of ${n} (M = ${M} kg; R = ${R} m; G = 6.67 × 10<sup>−11</sup>).`,
    (k) => `What is g (N/kg) at a height of ${k} Earth ${k > 1 ? "radii" : "radius"} above the surface? (g₀ = 9.8 N/kg)`,
    (m1, m2, d) => `Two masses of ${m1} kg and ${m2} kg are ${d} m apart. At what distance (m) from the first mass is the gravitational field between them zero?`],
  cg_s: [(M, R, r) => `g = GM/R² = ${G11} · ${M} / (${R})² ≈ <b>${r} N/kg</b>`,
    (k, r) => `r = R + ${k}R = ${k + 1}R ⇒ g = g₀R²/r² = 9.8/${(k + 1) ** 2} ${Math.abs(9.8 / (k + 1) ** 2 - parseFloat(String(r).replace(/[^\d.]/g, ""))) > 1e-9 ? "≈" : "="} <b>${r} N/kg</b>`,
    (m1, m2, s, d, s1, r) => `At a distance x from the first mass, the two fields have the same magnitude and G cancels: ${nn(m1)}/x² = ${nn(m2)}/(d − x)². Take the square root (everything is positive): (d − x)/x = √(${nn(m2)}/${nn(m1)}) = ${s}, so d − x = ${s}·x and x = d/(1 + ${s}) = ${d}/${s1} = <b>${r} m</b>. It is closer to the smaller mass.`],
  eg_q: [(n, M, R) => `Find the escape speed (km/s) from ${n} (M = ${M} kg; R = ${R} m).`,
    (n, M, R) => `Find the gravitational potential (MJ/kg) at the surface of ${n} (M = ${M} kg; R = ${R} m). Include the sign.`],
  eg_s: [(M, R, vms, v) => `v<sub>esc</sub> = √(2GM/R) = √(2 · ${G11} · ${M} / (${R})) ≈ ${vms} m/s = <b>${v} km/s</b>`,
    (M, R, V, r) => `V = −GM/R = −${G11} · ${M} / (${R}) = ${V} J/kg = <b>${r} MJ/kg</b> (negative: it is zero at infinity)`],
  sa_q: [(h) => `How fast (km/s) does a satellite move in a circular orbit ${h} km above Earth's surface? (GM = 3.98 × 10<sup>14</sup> m³/s²; R = 6,370 km)`,
    (h) => `What is the period (min) of a satellite in a circular orbit at an altitude of ${h} km? (GM = 3.98 × 10<sup>14</sup> m³/s²; R = 6,370 km)`,
    (rp, vp, ra) => `A comet passes ${rp} AU from the Sun at ${vp} km/s. How fast (km/s) is it moving at aphelion, ${ra} AU from the Sun?`],
  sa_s: [(h, r, vms, v) => `r = R + h = 6,370 km + ${h} km = ${r} m (measured to Earth's <b>center</b>, in meters). v = √(GM/r) = √(3.98 × 10<sup>14</sup> / (${r})) ≈ ${vms} m/s ≈ <b>${v} km/s</b>`,
    (h, r, ts, t) => `r = R + h = 6,370 km + ${h} km = ${r} m. T = 2π√(r³/GM) = 2π√((${r})³ / (3.98 × 10<sup>14</sup>)) ≈ ${ts} s; ${ts} / 60 ≈ <b>${t} min</b>`,
    (rp, vp, ra, r) => `At perihelion and aphelion the velocity is perpendicular to the radius, and angular momentum is conserved: r<sub>p</sub>v<sub>p</sub> = r<sub>a</sub>v<sub>a</sub> ⇒ v<sub>a</sub> = r<sub>p</sub>v<sub>p</sub>/r<sub>a</sub> = ${rp} · ${vp} / ${ra} = <b>${r} km/s</b> (the AU cancel).`],
  hu_q: [(d, h) => `With H₀ = ${h} (km/s)/Mpc, how fast (km/s) is a galaxy ${d} Mpc away receding?`, (v) => `With H₀ = 70 (km/s)/Mpc, how far away (Mpc) is a galaxy that is receding at ${v} km/s?`],
  hu_s: [(h, d, r) => `v = H₀·d = ${h} · ${d} = <b>${r} km/s</b>`, (v, r) => `d = v/H₀ = ${v} / 70 ≈ <b>${r} Mpc</b>`],
  rayas: [["hydrogen Hα", 656.3], ["hydrogen Hβ", 486.1], ["calcium K", 393.4], ["calcium H", 396.8]],
  hu_zq: (raya, l0, l) => `The ${raya} line, at ${l0} nm in the lab, appears at ${l} nm in the spectrum of a galaxy. Find its redshift z, its recession speed (km/s), and its distance (Mpc). (c = 3 × 10<sup>5</sup> km/s; H₀ = 70 (km/s)/Mpc)`,
  hu_fv: "v (km/s)", hu_fd: "d (Mpc)",
  hu_zs: (l, l0, z, v, d) => `z = (λ<sub>obs</sub> − λ<sub>emit</sub>)/λ<sub>emit</sub> = (${l} − ${l0}) / ${l0} = <b>${z}</b>. v = z·c = ${z} · 300,000 = <b>${v} km/s</b>. d = v/H₀ = ${v} / 70 = <b>${d} Mpc</b>.`,
  hu_eq: h => `If H₀ = ${h} (km/s)/Mpc, what approximate age (in billions of years) does 1/H₀ give? (1 Mpc = 3.09 × 10<sup>19</sup> km; 1 year = 3.16 × 10<sup>7</sup> s)`,
  hu_es: (h, s, y) => `The km cancel: 1/H₀ = 3.09 × 10<sup>19</sup> km / ${h} km/s ≈ ${s} s. Divide by the number of seconds in a year: ${s} / (3.16 × 10<sup>7</sup>) ≈ <b>${y}</b> billion years.`,
  ce_q: [(q, r) => `What electric field (kN/C) does ${aN(q)} ${q} μC charge produce ${r} m away? (k = 9 × 10⁹)`,
    (q1, q2, r) => `Two charges of ${q1} μC and ${q2} μC are ${r} m apart. With what force (N) do they repel each other? (k = 9 × 10⁹)`,
    (q, d) => `A +${q} μC charge and a −${q} μC charge are ${d} m apart. What is the electric field (kN/C) at the midpoint?`,
    (q1, q2, d) => `Two charges of +${q1} μC and +${q2} μC are ${d} m apart. At what distance (m) from the first charge is the electric field zero?`,
    (m, q, th) => `A small ${m} g ball carrying +${q} μC hangs from a thread in a horizontal electric field, and the thread makes an angle of ${th}° with the vertical. What is the field strength (N/C)? (g = 9.8 m/s²)`],
  ce_s: [(q, r, e) => `E = k|Q|/r² = ${K9} · ${q} × 10<sup>−6</sup> / ${r}² = <b>${e} kN/C</b>`,
    (q1, q2, r, F) => `F = kq₁q₂/r² = ${K9} · ${q1} × 10<sup>−6</sup> · ${q2} × 10<sup>−6</sup> / ${r}² ≈ <b>${F} N</b>`,
    (q, r, e1, e) => `Each charge is ${r} m away: E₁ = E₂ = ${K9} · ${q} × 10<sup>−6</sup> / ${r}² = ${e1} kN/C. Both fields point toward the negative charge, so they add: <b>${e} kN/C</b>`,
    (q1, q2, s, d, s1, r) => `Both charges are positive, so between them their fields point in opposite directions. At a distance x from the first charge: ${q1}/x² = ${q2}/(d − x)². Take the square root: (d − x)/x = √(${q2}/${q1}) = ${s}, so x = d/(1 + ${s}) = ${d}/${s1} = <b>${r} m</b>, closer to the smaller charge.`,
    (th, m, t, q, e) => `In equilibrium, T·cos ${th}° = mg and T·sin ${th}° = qE. Dividing: tan ${th}° = qE/(mg) ⇒ E = mg·tan ${th}°/q = ${m} × 10<sup>−3</sup> · 9.8 · ${t} / (${q} × 10<sup>−6</sup>) ≈ <b>${e} N/C</b>`],
  po_q: [(q, r) => `What electric potential (kV) does ${aN(q)} ${q} μC charge produce ${r} m away? (k = 9 × 10⁹)`,
    (V) => `An electron starts from rest and is accelerated through ${V} V. What speed does it reach (in 10⁶ m/s)? (e = 1.6 × 10<sup>−19</sup> C; m = 9.1 × 10<sup>−31</sup> kg)`,
    (V, d) => `Two plates ${d} cm apart have a potential difference of ${V} V. What is the electric field (V/m) between them?`,
    (Q, q, r1, r2) => `How much work (mJ) does the field of ${aN(Q)} ${Q} μC charge do when ${aN(q)} ${q} μC charge is moved from ${r1} m to ${r2} m away from it?`],
  po_s: [(q, r, v) => `V = kQ/r = ${K9} · ${q} × 10<sup>−6</sup> / ${r} = <b>${v} kV</b>`,
    (V, r) => `½mv² = eΔV ⇒ v = √(2eΔV/m) = √(2 · ${QE} · ${V} / (9.1 × 10<sup>−31</sup>)) ≈ <b>${r} × 10⁶ m/s</b>`,
    (V, d, r, aprox) => `E = ΔV/d = ${V} V / ${d} m ${aprox ? "≈" : "="} <b>${r} V/m</b>`,
    (Q, r1, r2, va, vb, q, dv, r) => `V<sub>A</sub> = ${K9} · ${Q} × 10<sup>−6</sup> / ${r1} = ${va} kV; V<sub>B</sub> = ${K9} · ${Q} × 10<sup>−6</sup> / ${r2} = ${vb} kV. W = q(V<sub>A</sub> − V<sub>B</sub>) = ${q} × 10<sup>−6</sup> C · ${dv} × 10³ V = <b>${r} mJ</b> (positive: left to itself, the repelled charge would move away on its own).`],
  ga_q: [(q) => `What electric flux (in 10⁵ N·m²/C) passes through a closed surface that encloses ${q} μC? (ε₀ = 8.85 × 10<sup>−12</sup>)`,
    (R, q, r) => `A conducting sphere with a radius of ${R} cm carries ${q} nC. What is the electric field (N/C) ${r} cm from its center?`,
    (l, r) => `A very long wire carries a charge of ${l} nC per meter. What field (N/C) does it produce ${r} cm away? (ε₀ = 8.85 × 10<sup>−12</sup>)`],
  ga_s: [(q, F, r) => `Gauss's law: Φ = Q/ε₀ = ${q} × 10<sup>−6</sup> / (8.85 × 10<sup>−12</sup>) ≈ ${/10<sup>5</.test(F) ? "" : `${F} N·m²/C = `}<b>${r} × 10⁵ N·m²/C</b>, whatever the shape of the surface.`,
    (inside, q, r, e) => inside ? `Inside a conductor in electrostatic equilibrium the field is <b>0</b>: the charge sits on the surface.` : `Outside, the sphere acts like a point charge at its center: E = kQ/r² = ${K9} · ${q} × 10<sup>−9</sup> / ${r}² ≈ <b>${e} N/C</b>`,
    (l, r, e) => `With a coaxial cylinder as the Gaussian surface: E = λ/(2πε₀r) = ${l} × 10<sup>−9</sup> / (2π · 8.85 × 10<sup>−12</sup> · ${r}) ≈ <b>${e} N/C</b>, perpendicular to the wire.`],
  lo_p: ["A proton", "An electron"],
  lo_q: [(p, v, B) => `${p} enters a ${B} T magnetic field at ${v} × 10⁶ m/s, perpendicular to the field. What is the radius (cm) of its path?`,
    (E, B) => `In a velocity selector, E = ${E} N/C and B = ${B} T. What speed (km/s) must the particles have to pass through undeflected?`,
    (v, B) => `What force (in fN; 1 fN = 1 femtonewton = 10<sup>−15</sup> N) acts on a proton moving at ${v} × 10⁵ m/s perpendicular to a ${B} T magnetic field?`],
  lo_s: [(m, v, B, Rm, r) => `|q|vB = mv²/R ⇒ R = mv/(|q|B) = ${m} · ${v} × 10<sup>6</sup> / (${QE} · ${B}) ≈ ${Rm} m = <b>${r} cm</b>`,
    (E, B, v, r) => `They pass through undeflected if qE = qvB: v = E/B = ${E} / ${B} = ${v} m/s = <b>${r} km/s</b>`,
    (v, B, F, r) => `F = qvB·sin 90° = ${QE} · ${v} × 10<sup>5</sup> · ${B} = ${F} N = <b>${r} fN</b> (1 fN = 10<sup>−15</sup> N)`],
  co_q: [(I, d) => `What magnetic field (μT) does a long straight wire carrying ${I} A produce ${d} cm away? (μ₀ = 4π × 10⁻⁷)`,
    (N, L, I) => `What is the magnetic field (mT) inside ${aN(L)} ${L} cm solenoid with ${N} turns carrying ${I} A?`,
    (I, R) => `What magnetic field (μT) does a circular loop with a radius of ${R} cm carrying ${I} A produce at its center?`,
    (I1, I2, d) => `Two parallel wires ${d} cm apart carry ${I1} A and ${I2} A. What force per unit length (mN/m) do they exert on each other?`,
    (N, I, r) => `A toroid with ${N} turns carries ${I} A. What is the magnetic field (mT) inside it, ${r} cm from its center? (μ₀ = 4π × 10⁻⁷)`],
  co_s: [(I, d, r) => `B = μ₀I/(2πd) = ${MU0} · ${I} / (2π · ${d}) = <b>${r} μT</b> (d in meters)`,
    (N, I, L, r) => `B = μ₀NI/L = ${MU0} · ${N} · ${I} / ${L} = <b>${r} mT</b> (L in meters)`,
    (I, R, r) => `B = μ₀I/(2R) = ${MU0} · ${I} / (2 · ${R}) = <b>${r} μT</b> (R in meters)`,
    (I1, I2, d, r) => `F/L = μ₀I₁I₂/(2πd) = ${MU0} · ${I1} · ${I2} / (2π · ${d}) = <b>${r} mN/m</b>`,
    (N, I, r, b) => `Ampère's law with a circle of radius r inside the toroid: B·2πr = μ₀NI ⇒ B = μ₀NI/(2πr) = ${MU0} · ${N} · ${I} / (2π · ${r}) = <b>${b} mT</b>`],
  fa_q: [(N, S, B, t) => `A coil with ${N} turns and an area of ${S} cm² sits in a perpendicular magnetic field that drops from ${B} T to 0 in ${t} s. What emf (V) is induced?`,
    (B, L, v) => `A ${L} m rod moves at ${v} m/s perpendicular to a ${B} T magnetic field. What emf (V) is induced?`,
    (B, L, v, R) => `A ${L} m rod slides at ${v} m/s along rails in a ${B} T magnetic field; the circuit has a resistance of ${R} Ω. What current (A) flows?`],
  fa_s: [(B, S, dphi, N, t, r) => `Initial flux through each turn: Φ = BA = ${B} · ${S} = ${dphi} Wb (A in m²); at the end, 0. |ε| = N·|ΔΦ|/Δt = ${N} · ${dphi} / ${t} = <b>${r} V</b>`,
    (B, L, v, r) => `|ε| = BLv = ${B} · ${L} · ${v} = <b>${r} V</b>`,
    (B, L, v, e, R, r) => `ε = BLv = ${B} · ${L} · ${v} = ${e} V; I = ε/R = ${e} / ${R} = <b>${r} A</b>`],
  tr_v1: [120, 240, 480], tr_red: 120, tr_v2: [5, 6, 12, 24], tr_n1: [480, 960, 2400], tr_f: 60,   // US: 120 V outlets, 60 Hz grid
  tr_q: [(N1, N2, V1) => `A transformer has ${N1} turns on the primary and ${N2} on the secondary. If the input voltage is ${V1} V, what is the output voltage (V)?`,
    (V1, V2, N1) => `A transformer steps ${V1} V down to ${V2} V, and its primary has ${N1} turns. How many turns does the secondary have?`,
    (V1, V2, I2) => `An ideal transformer steps ${V1} V down to ${V2} V, and the secondary delivers ${I2} A. What current (A) does the primary draw?`,
    (N, S, B, f) => `A coil with ${N} turns and an area of ${S} m² rotates at ${f} Hz in a ${B} T magnetic field. What is the peak emf (V)?`],
  tr_s: [(V1, N2, N1, r) => `V₂/V₁ = N₂/N₁ ⇒ V₂ = V₁·N₂/N₁ = ${V1} · ${N2} / ${N1} = <b>${r} V</b>`,
    (N1, V2, V1, r) => `N₂ = N₁·V₂/V₁ = ${N1} · ${V2} / ${V1} = <b>${r}</b> turns`,
    (V2, I2, V1, r) => `Power is conserved: V₁I₁ = V₂I₂ ⇒ I₁ = V₂I₂/V₁ = ${V2} · ${I2} / ${V1} ≈ <b>${r} A</b>`,
    (N, B, S, r) => `ω = 2πf = 2π · 60 ≈ 377.0 rad/s; ε₀ = NBAω = ${N} · ${B} · ${S} · 377.0 ≈ <b>${r} V</b>`],
  ma_q: [(A, w) => `An oscillator moves according to x = ${A}·sin(${w}t) (SI units). What is its maximum speed (m/s)?`,
    (A, w) => `An oscillator moves according to x = ${A}·sin(${w}t) (SI units). What is its maximum acceleration (m/s²)?`,
    (m, k) => `What is the period (s) of ${aN(m)} ${m} kg mass hanging from a spring with k = ${k} N/m?`,
    (L) => `What is the period (s) of ${aN(L)} ${L} m simple pendulum? (g = 9.8)`,
    (k, A, x) => `An oscillator has k = ${k} N/m and an amplitude of ${A} m. What kinetic energy (J) does it have at x = ${x} m?`],
  ma_s: [(w, A, r) => `ω = ${w} rad/s; v<sub>max</sub> = Aω = ${A} · ${w} ≈ <b>${r} m/s</b>`,
    (w, A, r) => `ω = ${w} rad/s; a<sub>max</sub> = Aω² = ${A} · (${w})² ≈ <b>${r} m/s²</b>`,
    (m, k, r) => `T = 2π√(m/k) = 2π√(${m} / ${k}) ≈ <b>${r} s</b>`,
    (L, r) => `T = 2π√(L/g) = 2π√(${L} / 9.8) ≈ <b>${r} s</b>`,
    (k, A, e, x, ep, r) => `E = ½kA² = ½ · ${k} · ${A}² = ${e} J; U = ½kx² = ½ · ${k} · ${x}² = ${ep} J; K = E − U = <b>${r} J</b>`],
  on_q: (eq, what) => `A wave is described by ${eq} (SI units). What is ${what}?`,
  on_w: ["its wavelength (m)", "its frequency (Hz)", "its wave speed (m/s)", "the maximum particle speed (m/s) of a point on the wave"],
  on_s: [(o) => `Comparing with y = A·sin(ωt ∓ kx): k = ${o.k} rad/m ⇒ λ = 2π/k = <b>${o.l} m</b>`,
    (o) => `Comparing with y = A·sin(ωt ∓ kx): ω = ${o.w} rad/s ⇒ f = ω/(2π) = <b>${o.f} Hz</b>`,
    (o) => `ω = ${o.w} rad/s ⇒ f = ω/(2π) = ${o.f} Hz; k = ${o.k} rad/m ⇒ λ = 2π/k = ${o.l} m. v = λf = ${o.l} · ${o.f} = <b>${o.v} m/s</b> (the same as ω/k).`,
    (o) => `Each point oscillates with particle velocity v<sub>y</sub> = Aω·cos(ωt ∓ kx), which is greatest when the cosine equals 1: v<sub>y,max</sub> = Aω = ${o.A} · ${o.w} ≈ <b>${o.r} m/s</b>. This is not the wave speed (v = λf = ${o.v} m/s).`],
  fe_q: [(x1, x2, l) => `Two coherent sources emit in phase with λ = ${l} m. At a point ${x1} m from one source and ${x2} m from the other, what kind of interference occurs?`,
    (L, v, n) => `Waves travel at ${v} m/s on ${aN(L)} ${L} m string fixed at both ends. What is the frequency (Hz) of the ${ORD[n]} harmonic?`,
    (l) => `What is the distance (m) between two adjacent nodes of a standing wave with λ = ${l} m?`],
  fe_o: ["Constructive", "Destructive"],
  fe_s: [(d, l, k, n) => `Path difference: Δx = ${d} m = ${n}·λ (λ = ${l} m). ${k === 0 ? "It is a whole number of wavelengths: the waves arrive in phase, so the interference is <b>constructive</b>." : "It is an odd number of half wavelengths, (2n + 1)·λ/2: the waves arrive out of phase, so the interference is <b>destructive</b>."}`,
    (n, v, L, r) => `f<sub>n</sub> = n·v/(2L) = ${n} · ${v} / (2 · ${L}) = <b>${r} Hz</b>`,
    (l, r) => `Adjacent nodes are half a wavelength apart: λ/2 = ${l}/2 = <b>${r} m</b>`],
  so_q: [(e) => `What is the sound intensity level (dB) of a sound with an intensity of 10<sup>−${e}</sup> W/m²? (I₀ = 10<sup>−12</sup> W/m²)`,
    (b, r1, r2) => `A loudspeaker produces ${b} dB at ${r1} m. What level (dB) is measured at ${r2} m?`,
    (f, v) => `An ambulance moving at ${v} m/s approaches a pedestrian who is standing still. Its siren emits ${f} Hz. What frequency (Hz) does the pedestrian hear? (v<sub>sound</sub> = 340 m/s)`,
    (f, v) => `An ambulance moving at ${v} m/s drives away from a pedestrian who is standing still. Its siren emits ${f} Hz. What frequency (Hz) does the pedestrian hear? (v<sub>sound</sub> = 340 m/s)`,
    (f, v, a) => `A car traveling at ${v} m/s ${a ? "approaches" : "moves away from"} a stationary ${f} Hz siren. What frequency (Hz) does the driver hear? (v<sub>sound</sub> = 340 m/s)`],
  so_s: [(e, n, r) => `β = 10·log(I/I₀) = 10·log(10<sup>−${e}</sup> / 10<sup>−12</sup>) = 10·log 10<sup>${n}</sup> = <b>${r} dB</b>`,
    (s, m, b, baja, r, aprox) => `The distance is multiplied by ${s}; since I ∝ 1/r², the intensity is divided by ${s}² = ${m}. β drops by 10·log ${m} ${aprox ? "≈" : "="} ${baja} dB: ${b} − ${baja} = <b>${r} dB</b>`,
    (f, v, r) => `f' = f·(v + v<sub>o</sub>)/(v − v<sub>s</sub>), with v<sub>o</sub> = 0 and v<sub>s</sub> = +${v} m/s (approaching): f' = ${f} · 340 / (340 − ${v}) ≈ <b>${r} Hz</b>`,
    (f, v, r) => `f' = f·(v + v<sub>o</sub>)/(v − v<sub>s</sub>), with v<sub>o</sub> = 0 and v<sub>s</sub> = −${v} m/s (moving away): f' = ${f} · 340 / (340 − (−${v})) = ${f} · 340 / ${340 + v} ≈ <b>${r} Hz</b>`,
    (f, v, a, r) => `f' = f·(v + v<sub>o</sub>)/(v − v<sub>s</sub>), with v<sub>s</sub> = 0 and v<sub>o</sub> = ${a ? "+" : "−"}${v} m/s (${a ? "approaching" : "moving away"}): f' = ${f} · (340 ${a ? "+" : "−"} ${v}) / 340 ≈ <b>${r} Hz</b>`],
  sn_q: [(i, n) => `A ray passes from air into a medium with n = ${n} at an angle of incidence of ${i}°. What is the angle of refraction (°)?`,
    (n) => `What is the critical angle (°) between a medium with n = ${n} and air?`,
    (n) => `How fast (in 10⁸ m/s) does light travel in a medium with n = ${n}?`],
  sn_s: [(i, n, s, r) => `n₁·sin θ₁ = n₂·sin θ₂ ⇒ sin θ₂ = 1 · sin ${i}° / ${n} = ${s} ⇒ θ₂ = <b>${r}°</b> (calculator in degree mode)`,
    (n, s, r) => `sin θ<sub>c</sub> = n₂/n₁ = 1/${n} = ${s} ⇒ θ<sub>c</sub> = <b>${r}°</b>`,
    (n, r) => `v = c/n = 3 × 10<sup>8</sup> / ${n} = <b>${r} × 10⁸ m/s</b>`],
  es_t: ["concave", "convex"],
  es_q: [(tipo, f, s, d) => `An object is ${d} cm in front of a ${tipo} mirror with a focal length of f = ${f} cm (DIN sign convention: s = ${s} cm). Where does the image form? Give s' (cm) with its sign.`,
    (tipo, f, s, d) => `An object is ${d} cm in front of a ${tipo} mirror with a focal length of f = ${f} cm (DIN sign convention: s = ${s} cm). What is the lateral magnification? (Include the sign.)`],
  es_s: [(f, s, r, real) => `1/s' = 1/f − 1/s = 1/(${f}) − 1/(${s}) ⇒ s' = <b>${r} cm</b>. ${real ? "s' < 0: the image is in front of the mirror, so it is real." : "s' > 0: the image is behind the mirror, so it is virtual."}`,
    (f, s, sp, r, real, inv, mayor) => `1/s' = 1/(${f}) − 1/(${s}) ⇒ s' = ${sp} cm; m = −s'/s = −(${sp})/(${s}) = <b>${r}</b>: ${image(real, inv, mayor)}`],
  le_q: [(f, s, d) => `An object is ${d} cm in front of a lens with f' = ${f} cm (DIN sign convention: s = ${s} cm). Where does the image form? Give s' (cm) with its sign.`,
    (f, s, d) => `An object is ${d} cm in front of a lens with f' = ${f} cm (DIN sign convention: s = ${s} cm). What is the lateral magnification? (Include the sign.)`,
    (f) => `What is the power (diopters) of a lens with a focal length of ${f} cm? (Include the sign.)`],
  le_s: [(f, s, r, real) => `1/s' = 1/f' + 1/s = 1/(${f}) + 1/(${s}) ⇒ s' = <b>${r} cm</b>. ${real ? "s' > 0: the image forms on the other side of the lens, so it is real." : "s' < 0: the image is on the same side as the object, so it is virtual."}`,
    (f, s, sp, r, real, inv, mayor) => `1/s' = 1/(${f}) + 1/(${s}) ⇒ s' = ${sp} cm; m = s'/s = ${sp}/(${s}) = <b>${r}</b>: ${image(real, inv, mayor)}`, (f, fm, r) => `f' = ${f} cm = ${fm} m; P = 1/f' = 1/${fm} = <b>${r} D</b>`],
  re_q: [(b) => `What is the Lorentz factor γ for a speed of ${b}c?`,
    (b, t) => `A spaceship travels at ${b}c. If ${t} s ${String(t) === "1" ? "passes" : "pass"} on a clock aboard the ship, how many seconds pass for an observer on Earth?`,
    (b, L) => `A spaceship ${L} m long passes by at ${b}c. What length (m) does an observer on Earth measure?`,
    (m) => `What is the rest energy (in 10¹³ J) of a mass of ${m} g? (c = 3 × 10⁸ m/s)`],
  re_s: [(b, b2, r) => `γ = 1/√(1 − v²/c²) = 1/√(1 − ${b}²) = 1/√(1 − ${b2}) ≈ <b>${r}</b>`,
    (g, t, r) => `The ${t} s on the ship ${String(t) === "1" ? "is" : "are"} proper time (the clock is at rest on the ship). γ = ${g}; Δt = γΔt₀ = ${g} · ${t} ≈ <b>${r} s</b>`,
    (g, L, r) => `${L} m is the proper length (the length of the ship at rest). γ = ${g}; L = L₀/γ = ${L} / ${g} ≈ <b>${r} m</b>`,
    (m, r) => `E₀ = mc² = ${m} kg · (3 × 10<sup>8</sup>)² = <b>${r} × 10¹³ J</b>`],
  cu_q: [(l) => `What is the energy (eV) of ${aN(l)} ${l} nm photon? (hc = 1,240 eV·nm)`,
    (l, W) => `Light with a wavelength of ${l} nm shines on a metal with a work function of ${W} eV. What is the maximum kinetic energy (eV) of the emitted electrons? (hc = 1,240 eV·nm)`,
    (W) => `What is the threshold wavelength (nm) of a metal with φ = ${W} eV? (hc = 1,240 eV·nm)`,
    (l, W) => `Light with a wavelength of ${l} nm shines on a metal with a work function of ${W} eV. What stopping potential (V) is needed to stop all the electrons? (hc = 1,240 eV·nm)`,
    (P, l) => `${AN(l)} ${l} nm laser pointer has a power of ${P} mW. How many photons does it emit per second (in 10<sup>15</sup> photons/s)? (h = 6.63 × 10<sup>−34</sup> J·s; c = 3 × 10<sup>8</sup> m/s)`],
  cu_s: [(l, r) => `E = hc/λ = 1,240 / ${l} ≈ <b>${r} eV</b>`, (l, e, W, r) => `E<sub>photon</sub> = 1,240 / ${l} = ${e} eV; K<sub>max</sub> = E − φ = ${e} − ${W} = <b>${r} eV</b>`, (W, r) => `At the threshold, hc/λ₀ = φ: λ₀ = 1,240 / ${W} ≈ <b>${r} nm</b>`,
    (e, W, r) => `E<sub>photon</sub> = 1,240/λ = ${e} eV; K<sub>max</sub> = E − φ = ${e} − ${W} = ${r} eV. Since eV<sub>stop</sub> = K<sub>max</sub>, the number in volts is the same: V<sub>stop</sub> = <b>${r} V</b>`,
    (l, e, P, r) => `E<sub>photon</sub> = hc/λ = 6.63 × 10<sup>−34</sup> · 3 × 10<sup>8</sup> / (${l} × 10<sup>−7</sup>) ≈ ${e} × 10<sup>−19</sup> J. N = P/E = ${P} × 10<sup>−3</sup> / (${e} × 10<sup>−19</sup>) ≈ <b>${r} × 10<sup>15</sup> photons/s</b>`],
  en_q: [(dm) => `A nucleus has a mass defect of ${dm} u. What is its binding energy (MeV)? (1 u ≡ 931.5 MeV/c²)`,
    (dm, A) => `A nucleus with A = ${A} has a mass defect of ${dm} u. What is its binding energy per nucleon (MeV)? (1 u ≡ 931.5 MeV/c²)`],
  en_s: [(dm, r) => `E<sub>b</sub> = Δm · 931.5 = ${dm} · 931.5 ≈ <b>${r} MeV</b>`, (dm, e, A, r) => `E<sub>b</sub> = ${dm} · 931.5 = ${e} MeV; E<sub>b</sub>/A = ${e} / ${A} ≈ <b>${r} MeV/nucleon</b>`],
  de_q: [(n) => `What percentage of a radioactive sample is left after ${halfLives(n)}?`,
    (T, p) => `An isotope has T½ = ${T} years. How many years will it take for only ${p}% of the sample to remain?`,
    (A, T, t) => `A sample has an activity of ${A} Bq. If T½ = ${T} days, what will its activity (Bq) be after ${t} days?`,
    (iso, tipo) => `${iso} emits ${tipo}. Give the mass number A and the atomic number Z of the resulting nucleus.`],
  de_el: (iso, Z) => `${cap(iso)} (Z = ${Z})`,
  de_iso: [["uranium-238", "thorium"], ["radium-226", "radon"], ["polonium-210", "lead"], ["radon-222", "polonium"], ["carbon-14", "nitrogen"], ["cobalt-60", "nickel"],
    ["thorium-234", "protactinium"], ["strontium-90", "yttrium"], ["iodine-131", "xenon"], ["fluorine-18", "oxygen"]],   // [isotope, daughter nucleus]
  de_f: ["A", "Z"],
  de_tipo: ["an alpha particle", "a beta-minus particle", "a beta-plus particle (a positron)"],
  de_s: [(n, p, r) => `Half is left after each half-life: (1/2)<sup>${n}</sup> = 1/${p} ⇒ <b>${r}%</b>`,
    (T, p, ln, r) => `N/N₀ = e<sup>−λt</sup> with λ = ln 2/T½. Taking logarithms: t = T½·ln(N₀/N)/ln 2 = ${T} · ln(100/${p}) / 0.693 = ${T} · ${ln} / 0.693 ≈ <b>${r} years</b>`,
    (t, T, n, A, p, r) => `${t} days is ${t}/${T} = ${halfLives(n)}: A = A₀/2<sup>${n}</sup> = ${A} / ${p} = <b>${r} Bq</b>`,
    (m, A, Z, A2, Z2, hijo) => [`Alpha emission: the nucleus loses 2 protons and 2 neutrons. A = ${A} − 4 = <b>${A2}</b>; Z = ${Z} − 2 = <b>${Z2}</b>`,
      `Beta-minus emission: a neutron turns into a proton. A does not change, <b>${A2}</b>; Z = ${Z} + 1 = <b>${Z2}</b>`,
      `Beta-plus emission: a proton turns into a neutron. A does not change, <b>${A2}</b>; Z = ${Z} − 1 = <b>${Z2}</b>`][m] + `. It is ${hijo}-${A2}.`],
  particulas: {
    q: x => `What type of particle is ${x}?`,
    cats: ["Quark", "Lepton", "Boson", "Hadron (composite particle)"],
    why: ["An elementary particle with a fractional charge; quarks combine to form hadrons.", "An elementary particle that does not feel the strong interaction.", "A particle that carries an interaction.", "It is made of quarks."],
    items: [["the up quark", 0, "An elementary particle with a charge of +2/3; two up quarks and one down quark make up the proton (uud)."],
      ["the down quark", 0, "An elementary particle with a charge of −1/3; one up quark and two down quarks make up the neutron (udd)."],
      ["the top quark", 0, "An elementary particle with a charge of +2/3, the heaviest one known. It is not part of protons or neutrons (which are uud and udd): it decays almost instantly."],
      ["the strange quark", 0, "An elementary particle with a charge of −1/3. It is not part of protons or neutrons (which are uud and udd), but it is part of other hadrons."],
      ["the electron", 1], ["the electron neutrino", 1], ["the muon", 1], ["the positron", 1],
      ["the photon", 2], ["the gluon", 2], ["the W boson", 2], ["the Higgs boson", 2, "It is a boson, but it does not carry any interaction: it is the particle of the Higgs field, which gives the other particles their mass."],
      ["the proton", 3], ["the neutron", 3], ["the pion", 3]],
    find: null,
  },
});

// fis12.particulas: charge of a hadron and pair-production threshold
S.PA = {
  carga: { "u": 2 / 3, "d": -1 / 3, "s": -1 / 3, "c": 2 / 3, "ū": -2 / 3, "d̄": 1 / 3, "s̄": 1 / 3, "c̄": -2 / 3 },
  cargaTxt: { "u": "+2/3", "d": "−1/3", "s": "−1/3", "c": "+2/3", "ū": "−2/3", "d̄": "+1/3", "s̄": "+1/3", "c̄": "−2/3" },
  // [quarks, name]
  hadrones: [["u u d", "the proton"], ["u d d", "the neutron"], ["u u u", "the Δ⁺⁺ particle"], ["d d d", "the Δ⁻ particle"], ["u d s", "the lambda, Λ⁰"], ["u u s", "the sigma, Σ⁺"],
    ["d d s", "the sigma, Σ⁻"], ["u s s", "the xi, Ξ⁰"], ["d s s", "the xi, Ξ⁻"], ["s s s", "the omega, Ω⁻"], ["u d̄", "the pion π⁺"], ["d ū", "the pion π⁻"], ["u s̄", "the kaon K⁺"],
    ["s ū", "the kaon K⁻"], ["d s̄", "the kaon K⁰"], ["c c̄", "the J/ψ"], ["u d c", "the charmed lambda, Λc⁺"], ["c s̄", "the Ds⁺ meson"]],
  carga_q: qs => `What is the charge (in units of e, with its sign) of a hadron made of the quarks ${qs}? (A bar over a letter means an antiquark, which has the opposite charge.)`,
  carga_s: (sum, r, name) => `Add up the charges of the quarks: ${sum} = <b>${r}</b>. It is ${name}.`,
  pares: [["an electron–positron pair", 0.511], ["a muon–antimuon pair", 105.7], ["a proton–antiproton pair", 938.3], ["a tau–antitau pair", 1777]],
  par_q: p => `What is the minimum energy (MeV) a photon needs to create ${p}? (near a nucleus, which absorbs the recoil momentum)`,
  par_s: (p, m, r) => `Two particles of mass m must be created, each with mc² = ${m} MeV: E<sub>min</sub> = 2mc² = 2 · ${m} = <b>${r} MeV</b>. Any energy left over becomes kinetic energy.`,
};

// fis12.dosmasas (field of two masses at a point off the line joining them)
S.DM = {
  q: (m1, m2, a, px, py) => `${AN(m1)} ${m1} kg mass is at A(0, 0) m and ${aN(m2)} ${m2} kg mass is at B(${a}, 0) m. Find the components of the gravitational field at P(${px}, ${py}) m, in 10<sup>−9</sup> N/kg. (G = 6.67 × 10<sup>−11</sup>)`,
  fx: "g_x (10⁻⁹ N/kg)", fy: "g_y (10⁻⁹ N/kg)",
  paso: (i, m, r, g, dx, dy, ux, uy) => `Mass ${i}: r<sub>${i}</sub> ${rr(r)} ${r} m; g<sub>${i}</sub> = Gm/r² = ${G11} · ${m} / ${r}² = ${g} × 10<sup>−9</sup> N/kg, pointing from P toward the mass: vector (${dx}, ${dy}), unit vector (${ux}, ${uy}).`,
  suma: (gx, gy, ex, ey) => `Adding components (magnitude times unit vector): g<sub>x</sub> ${ex} <b>${gx}</b> and g<sub>y</sub> ${ey} <b>${gy}</b> (in 10<sup>−9</sup> N/kg).`,
};

// fis12.trabajog (potential of two masses and work done by the field)
S.TG = {
  q: (m1, m2, a, P, Q, m) => `${AN(m1)} ${m1} kg mass is at A(0, 0) m and ${aN(m2)} ${m2} kg mass is at B(${a}, 0) m. Find the gravitational potential at P(${P[0]}, ${P[1]}) m and at Q(${Q[0]}, ${Q[1]}) m (in 10<sup>−8</sup> J/kg, with its sign) and the work (in 10<sup>−8</sup> J) done by the field when ${aN(m)} ${m} kg mass is moved from P to Q. (G = 6.67 × 10<sup>−11</sup>)`,
  fp: "V_P (10⁻⁸ J/kg)", fq: "V_Q (10⁻⁸ J/kg)", fw: "W (10⁻⁸ J)",
  s: (m1, m2, p1, p2, q1, q2, vp, vq, m, w, e) => `Potential is a scalar, so add the potentials of the two masses: V = −Gm₁/r₁ − Gm₂/r₂. At P (r₁ ${rr(p1)} ${p1} m, r₂ ${rr(p2)} ${p2} m): V<sub>P</sub> = −${G11} · (${nn(m1)}/${p1} + ${nn(m2)}/${p2}) ${e[0]} <b>${vp}</b> × 10<sup>−8</sup> J/kg. At Q (r₁ ${rr(q1)} ${q1} m, r₂ ${rr(q2)} ${q2} m): V<sub>Q</sub> = −${G11} · (${nn(m1)}/${q1} + ${nn(m2)}/${q2}) ${e[1]} <b>${vq}</b> × 10<sup>−8</sup> J/kg. Work done by the field: W = −m(V<sub>Q</sub> − V<sub>P</sub>) ${e[0] + e[1] === "==" ? "=" : "≈"} ${m} · (${vp} − (${vq})) ${e[2]} <b>${w}</b> × 10<sup>−8</sup> J${/[1-9]/.test(w) ? /^−/.test(w) ? " (negative: moving the mass toward higher potential takes work from outside)" : " (positive: the mass moves toward lower potential on its own)" : ""}.`,
};

// fis12.orbita (multi-step orbit problem)
S.OR = {
  q0: (m, h) => `${AN(m)} ${m} kg satellite is in a circular orbit at an altitude of ${h} km. Find its speed (km/s), its period (min), and its mechanical energy (in 10<sup>9</sup> J). (GM = 3.98 × 10<sup>14</sup> m³/s²; R = 6,370 km)`,
  fv: "v (km/s)", ft: "T (min)", fe: "E (10⁹ J)",
  s0: (h, r, v, av, t, at, m, e, ae) => `r = R + h = 6,370 + ${h} km = ${r} m. v = √(GM/r) ≈ ${v} m/s = <b>${av} km/s</b>. T = 2πr/v ≈ ${t} s = <b>${at} min</b>. E = −GMm/(2r) = −3.98 × 10<sup>14</sup> · ${m} / (2 · ${r}) ≈ ${e} J = <b>${ae} × 10⁹ J</b> (negative: the satellite is bound).`,
  q1: (m, h1, h2) => `${AN(m)} ${m} kg satellite moves from a circular orbit at an altitude of ${h1} km to another one at ${h2} km. Find its mechanical energy in each orbit and the energy that must be supplied (in 10<sup>9</sup> J). (GM = 3.98 × 10<sup>14</sup> m³/s²; R = 6,370 km)`,
  fe1: "E initial (10⁹ J)", fe2: "E final (10⁹ J)", fde: "ΔE (10⁹ J)",
  s1: (m, r1, r2, e1, e2, d) => `Radii (to Earth's center, in m): r₁ = ${r1}, r₂ = ${r2}. E = −GMm/(2r): E₁ ≈ <b>${e1} × 10⁹ J</b>, E₂ ≈ <b>${e2} × 10⁹ J</b>. Energy supplied: ΔE = E₂ − E₁ = ${e2} − (${e1}) ≈ <b>${d} × 10⁹ J</b>. It is positive: moving to a higher orbit takes energy, even though the satellite ends up moving more slowly.`,
  q2: (m, h) => `${AN(m)} ${m} kg satellite is launched from the ground into a circular orbit at an altitude of ${h} km. What minimum energy (in 10<sup>9</sup> J) must it be given (ignoring Earth's rotation)? Once in orbit, what speed (km/s) would it need to escape? (GM = 3.98 × 10<sup>14</sup> m³/s²; R = 6,370 km)`,
  fsu: "ΔE (10⁹ J)", fve: "v_esc (km/s)",
  s2: (m, r, d, vo, ve) => `On the ground there is only potential energy, −GMm/R; in orbit (r = ${r} m), the mechanical energy is −GMm/(2r). ΔE = GMm(1/R − 1/(2r)) = 3.98 × 10<sup>14</sup> · ${m} · (1/(6.37 × 10<sup>6</sup>) − 1/(2 · ${r})) ≈ <b>${d} × 10⁹ J</b>. In orbit, v<sub>orb</sub> = √(GM/r) ≈ ${vo} km/s, and to escape, E must be raised to zero: v<sub>esc</sub> = √2·v<sub>orb</sub> ≈ <b>${ve} km/s</b>.`,
};

// fis12.doscargas (field of two charges at a point off the line joining them)
S.DC = {
  q: (q1, q2, a, px, py) => `A ${q1} μC charge is at the origin and a ${q2} μC charge is at (${a}, 0) m. Find the components of the electric field at P(${px}, ${py}) m, in kN/C. (k = 9 × 10<sup>9</sup> N·m²/C²)`,
  fx: "E_x (kN/C)", fy: "E_y (kN/C)",
  paso: (i, q, r, e, posi, ux, uy, eq) => `Charge ${i} (${q} μC): r<sub>${i}</sub> ${rr(r)} ${r} m; E<sub>${i}</sub> = k|q|/r² = ${K9} · ${q.replace(/^[+−]/, "")} × 10<sup>−6</sup> / ${r}² ${eq} ${e} kN/C, ${posi ? "pointing away from the charge (it is positive)" : "pointing toward the charge (it is negative)"}: unit vector (${ux}, ${uy}).`,
  suma: (ex, ey, sx, sy) => `Adding components: E<sub>x</sub> ${sx} <b>${ex} kN/C</b> and E<sub>y</sub> ${sy} <b>${ey} kN/C</b>.`,
};

// fis12.energiae (electric potential energy: two charges, closest approach, three charges, speed)
S.EE = {
  q0: (q1, q2, a, h, q3) => `A ${q1} μC charge is at the origin and a ${q2} μC charge is at (${a}, 0) m. Find the potential (kV) at P(0, ${h}) m and the external work (mJ) needed to bring a +${q3} μC charge from infinity to P. (k = 9 × 10<sup>9</sup>)`,
  fv: "V_P (kV)", fw: "W_ext (mJ)",
  s0: (q1, r1, v1, q2, r2, v2, v, q3, w, e) => `Potentials add with their signs: V₁ = k·q₁/r₁ = ${K9} · (${q1} × 10<sup>−6</sup>) / ${r1} = ${v1} kV; V₂ = k·q₂/r₂, with r₂ = ${r2} m: ${K9} · (${q2} × 10<sup>−6</sup>) / ${r2} = ${v2} kV. V<sub>P</sub> ${e[0]} <b>${v} kV</b>. At infinity V = 0, so W<sub>ext</sub> = q·V<sub>P</sub> = ${q3} × 10<sup>−6</sup> C · ${v} × 10³ V ${e[1]} <b>${w} mJ</b> (if it comes out negative, the charge gets there on its own and the field does the work).`,
  proy: [["An alpha particle", 2], ["A proton", 1]],
  nucleos: [["gold", 79], ["silver", 47], ["copper", 29], ["aluminum", 13], ["lead", 82]],
  q1: (p, Ec, nuc, Z) => `${p} with ${Ec} MeV of kinetic energy is fired head-on at ${aW(nuc)} ${nuc} nucleus (Z = ${Z}), which stays at rest. What is its distance of closest approach (in 10<sup>−14</sup> m)? (k = 9 × 10<sup>9</sup>; e = 1.6 × 10<sup>−19</sup> C; 1 MeV = 1.6 × 10<sup>−13</sup> J)`,
  s1: (zp, Z, Ec, r, e) => `K + U is conserved. Far away, U = 0; at the closest point the particle stops: K = k(${zp}e)(${Z}e)/d ⇒ d = ${K9} · ${zp * Z} · (1.6 × 10<sup>−19</sup>)² / (${Ec} · 1.6 × 10<sup>−13</sup>) ${e} <b>${r} × 10<sup>−14</sup> m</b>`,
  q2: (q, L) => `Three charges of ${q[0]} μC, ${q[1]} μC, and ${q[2]} μC sit at the vertices of an equilateral triangle with ${L} cm sides. What is the potential energy of the system (J)? (k = 9 × 10<sup>9</sup>)`,
  s2: (q, sum, L, e, eq) => `Add the energies of the three pairs: U = k(q₁q₂ + q₁q₃ + q₂q₃)/L = ${K9} · [${q[0]}·${q[1]} + ${q[0]}·${q[2]} + ${q[1]}·${q[2]}] × 10<sup>−12</sup> / ${L} = ${K9} · ${sum} × 10<sup>−12</sup> / ${L} ${eq} <b>${e} J</b>`,
  q3: (ra, Q, rb) => `A proton starts from rest ${ra} cm from a fixed +${Q} nC charge and moves away from it. What is its speed (in 10<sup>5</sup> m/s) when it is ${rb} cm away? (k = 9 × 10<sup>9</sup>; e = 1.6 × 10<sup>−19</sup> C; m<sub>p</sub> = 1.67 × 10<sup>−27</sup> kg)`,
  s3: (Q, ra, va, rb, vb, dv, r) => `V<sub>A</sub> = kQ/r<sub>A</sub> = ${K9} · ${Q} × 10<sup>−9</sup> / (${ra} × 10<sup>−2</sup>) = ${va} V; V<sub>B</sub> = ${K9} · ${Q} × 10<sup>−9</sup> / (${rb} × 10<sup>−2</sup>) = ${vb} V. The field does work W = e(V<sub>A</sub> − V<sub>B</sub>) = e · ${dv} V, which becomes kinetic energy: v = √(2e·${dv} / m<sub>p</sub>) ≈ <b>${r} × 10⁵ m/s</b>`,
};

// fis12.lorentz: direction of the force and of the circular motion
S.LO = {
  dirs: ["To the right (+x)", "To the left (−x)", "Up (+y)", "Down (−y)", "Out of the page (⊙)", "Into the page (⊗)"],
  dirTxt: ["to the right", "to the left", "up", "down", "out of the page (⊙)", "into the page (⊗)"],
  vec: ["+i", "−i", "+j", "−j", "+k", "−k"],
  bTxt: ["pointing to the right", "pointing to the left", "pointing up", "pointing down", "pointing out of the page (⊙)", "pointing into the page (⊗)"],
  dir_q: (pos, v, b) => `In a diagram with x to the right and y up, ${pos ? "a proton" : "an electron"} moves ${v} in a magnetic field ${b}. Which way does the magnetic force point?`,
  dir_s: (v, b, c, pos, r) => `v = ${v}, B = ${b} (as unit vectors), so v × B = (${v}) × (${b}) = ${c} (cyclic rule i → j → k).${pos ? "" : " The charge is negative, so the direction is reversed."} Force: <b>${r.toLowerCase()}</b>.`,
  giros: ["Clockwise", "Counterclockwise"],
  giro_q: (pos, sale) => `${pos ? "A proton" : "An electron"} enters a uniform magnetic field ${sale ? "pointing out of the page (⊙)" : "pointing into the page (⊗)"}, moving perpendicular to it. As you look at the page, which way does it circle?`,
  giro_s: (pos, sale, anti) => `For example, if it moves to the right (v = +i) with B = ${sale ? "+k" : "−k"}: v × B = ${sale ? "−j" : "+j"}${pos ? "" : ", and since the charge is negative the force points the other way, " + (sale ? "+j" : "−j")}. The center of the circle is ${(sale === pos) ? "below" : "above"} the particle: it circles <b>${anti ? "counterclockwise" : "clockwise"}</b>.`,
};

// fis12.doshilos (two wires: field at a point and force on a passing charge)
S.DH = {
  q: (d, I1, I2, sale2, p1, p2, lugar, pos, v) => `Two long parallel wires, perpendicular to the page, are ${d} cm apart: wire 1, on the left, carries ${I1} A out of the page (⊙), and wire 2, on the right, carries ${I2} A ${sale2 ? "out of the page (⊙)" : "into the page (⊗)"}. Point P lies on the line joining them, ${p1} cm from wire 1 and ${p2} cm from wire 2 (${["between the two wires", "to the left of wire 1", "to the right of wire 2"][lugar]}). With x to the right and y up: a) what is B<sub>y</sub> at P (μT, with its sign)? b) ${pos ? "A proton" : "An electron"} passes through P at ${v} × 10<sup>5</sup> m/s parallel to the wires, moving out of the page. What force F<sub>x</sub> acts on it (in 10<sup>−18</sup> N, with its sign)? (μ₀ = 4π × 10<sup>−7</sup>)`,
  fb: "B_y (μT)", ff: "F_x (10⁻¹⁸ N)",
  paso: (i, I, r, b, der, sale, arriba, eq) => `Wire ${i}: B = μ₀I/(2πr) = 2 × 10<sup>−7</sup> · ${I} / ${r} ${eq} ${b} μT. Its current ${sale ? "comes out of the page: your fingers curl counterclockwise" : "goes into the page: your fingers curl clockwise"}, and P is to its ${der ? "right" : "left"}, so its field points ${arriba ? "up (+)" : "down (−)"}.`,
  suma: (by, pos, v, fx, e) => `a) B<sub>y</sub> ${e[0]} <b>${by} μT</b>. b) v = v·k and B = B<sub>y</sub>·j: v × B = v·B<sub>y</sub>·(k × j) = −v·B<sub>y</sub>·i, so F<sub>x</sub> = −q·v·B<sub>y</sub> = −(${pos ? "+" : "−"}1.6 × 10<sup>−19</sup>) · ${v} × 10<sup>5</sup> · (${by} × 10<sup>−6</sup>) ${e[1]} <b>${fx} × 10<sup>−18</sup> N</b>: ${!/[1-9]/.test(fx) ? "there is no force" : fx.startsWith("−") ? "to the left" : "to the right"}.`,
};

// fis12.faraday: direction, changing field, sinusoidal field and rotating coil
S.FA = {
  sentidos: ["Clockwise", "Counterclockwise", "No current flows"],
  // [cause, change in flux: +1 increases, −1 decreases, 0 no change]
  causas: [["the field is increasing", 1], ["the field is decreasing", -1], ["the loop is stretched and its area increases", 1], ["the loop is squashed and its area decreases", -1],
    ["the loop is moving into the region where the field is", 1], ["the loop is moving out of the region where the field is", -1], ["the field is constant and the loop is at rest", 0],
    ["the loop slides without rotating inside a uniform field, without leaving it", 0]],
  sen_q: (hacia, c) => `A loop lies in the plane of the page, in a perpendicular magnetic field that ${hacia ? "points out of the page (toward you, ⊙)" : "points into the page (away from you, ⊗)"}, and ${c}. As you look at the page, which way does the induced current flow?`,
  sen_s: (hacia, cambio, k) => cambio === 0 ? `The flux does not change, so no emf is induced: <b>no current flows</b>.` :
    `The flux ${hacia ? "toward you" : "into the page"} is ${cambio > 0 ? "increasing" : "decreasing"}. By Lenz's law, the induced field ${cambio > 0 ? "opposes the change: it points the opposite way" : "makes up for the loss: it points the same way"}, ${(cambio > 0) === hacia ? "into the page" : "toward you"}. With your thumb in that direction, your fingers curl <b>${k === 0 ? "clockwise" : "counterclockwise"}</b>.`,
  bt_q: (N, S, a, sg, b) => `A coil with ${N} turns and an area of ${S} cm² is perpendicular to a magnetic field B(t) = ${a} ${sg} ${b}t (SI units). What emf (V, magnitude) is induced?`,
  bt_s: (a, sg, b, S, N, sube, r) => `Φ = N·B·A, with A = ${S} m². dB/dt = ${sube ? "+" : "−"}${b} T/s (the derivative of ${a} ${sg} ${b}t). ε = −N·A·dB/dt = ${sube ? "−" : "+"}${N} · ${S} · ${b}: |ε| = <b>${r} V</b>, constant.`,
  sin_q: (N, S, B0, f) => `A fixed coil with ${N} turns and an area of ${S} cm² is perpendicular to a magnetic field that varies as B = ${B0}·sin(2π·${f}·t) T. What is the peak emf (V)?`,
  sin_s: (f, w, N, S, B0, r) => `ω = 2π·${f} ≈ ${w} rad/s. ε = −N·A·dB/dt = −N·A·B₀·ω·cos(ωt) (chain rule), with a peak value ε<sub>max</sub> = N·A·B₀·ω = ${N} · ${S} · ${B0} · ${w} ≈ <b>${r} V</b>`,
  giro_q: (N, S, B, t) => `A coil with ${N} turns and an area of ${S} cm² is perpendicular to a ${B} T magnetic field, and in ${t} s it rotates until it is parallel to the field. What average emf (V) is induced?`,
  giro_s: (B, S, phi, N, t, r) => `At first, the flux through each turn is BA = ${B} · ${S} = ${phi} Wb (normal parallel to the field); at the end, 0 (cos 90° = 0). |ε<sub>avg</sub>| = N·|ΔΦ|/Δt = ${N} · ${phi} / ${t} = <b>${r} V</b>`,
};

// fis12.varilla (sliding rod on rails)
S.VA = {
  q: (L, v, B, R) => `A ${L} m rod slides at ${v} m/s along two rails connected by a ${R} Ω resistor, in a ${B} T magnetic field perpendicular to the circuit. Find the emf (V), the current (A), the magnetic force that slows the rod down (N), and the power (W) needed to keep it moving at constant speed.`,
  fe: "ε (V)", fi: "I (A)", ff: "F (N)", fp: "P (W)",
  s: (B, L, v, e, R, I, F, P) => `ε = BLv = ${B} · ${L} · ${v} = <b>${e} V</b>. I = ε/R = ${e} / ${R} = <b>${I} A</b>. F = ILB = ${I} · ${L} · ${B} = <b>${F} N</b>, opposite to the velocity (Lenz's law). P = F·v = <b>${P} W</b>, the same power that is dissipated in the resistor (ε·I): conservation of energy.`,
};

// fis12.transformador: emf at an instant, rms value and transmission-line losses
S.TR = {
  inst_q: (N, S, B, t) => `A coil with ${N} turns and an area of ${S} m² rotates at 60 Hz in a ${B} T magnetic field, and at t = 0 its plane is perpendicular to the field. What is the emf (V) at t = ${t} ms?`,
  inst_s: (e0, t, ph, s, r) => `ε = ε₀·sin ωt, with ε₀ = NBAω ≈ ${e0} V and ω = 120π rad/s. At t = ${t} ms: ωt = 120π · ${t} × 10<sup>−3</sup> ≈ ${ph} rad (calculator in radian mode!), sin ωt ≈ ${s}; ε ≈ ${e0} · ${s} ≈ <b>${r} V</b>`,
  ef_q: (N, S, B) => `A coil with ${N} turns and an area of ${S} m² rotates at 60 Hz in a ${B} T magnetic field. What is the rms value (V) of the emf?`,
  ef_s: (N, B, S, e0, r) => `ε₀ = NBAω = ${N} · ${B} · ${S} · 120π ≈ ${e0} V; ε<sub>rms</sub> = ε₀/√2 = ${e0} / 1.414 ≈ <b>${r} V</b>`,
  lin_v: [10, 20, 69, 138, 230, 500], lin_pmax: { 10: 1, 20: 4 },   // US transmission-line voltages (kV)
  lin_q: (P, V, R) => `A transmission line with a resistance of ${R} Ω carries ${P} MW at ${V} kV. Find the current (A) and the power lost in the line (kW).`,
  fi: "I (A)", fp: "P_loss (kW)",
  lin_s: (P, V, I, R, pp, pc) => `I = P/V = ${P} × 10<sup>6</sup> / (${V} × 10<sup>3</sup>) = <b>${I} A</b>. P<sub>loss</sub> = I²R = ${I}² · ${R} = <b>${pp} kW</b>, ${pc}% of the power transmitted. A higher voltage means a lower current and much smaller losses.`,
};

// fis12.mas: amplitude and initial phase from x₀ and v₀
S.MA = {
  q: (m, k, x0, v0) => `${AN(m)} ${m} kg mass is attached to a spring with k = ${k} N/m. At t = 0 it is at x = ${x0} cm and its velocity is ${v0} m/s. Write x = A·sin(ωt + φ₀): find A (cm) and φ₀ (rad, between 0 and 2π).`,
  fa: "A (cm)", ff: "φ₀ (rad)",
  s: (m, k, w, x0, v0, A, sn, cs, xpos, vpos, f) => `ω = √(k/m) = √(${k}/${m}) = ${w} rad/s. From energy conservation, A = √(x₀² + v₀²/ω²) = √((${x0})² + (${v0}/${w})²) m = <b>${A} cm</b>. At t = 0: sin φ₀ = x₀/A = ${sn} and cos φ₀ = v₀/(Aω) = ${cs}; the sine is ${xpos ? "positive" : "negative"} and the cosine ${vpos ? "positive" : "negative"}: ${xpos ? (vpos ? "first" : "second") : (vpos ? "fourth" : "third")} quadrant. φ₀ ≈ <b>${f} rad</b>.`,
};

// fis12.ondas: a point at an instant, phase difference and initial phase
S.ON = {
  fy: "y (cm)", fv: "v_y (m/s)",
  pt_q: (eq, x, t) => `A wave is described by ${eq} (SI units). Find the displacement (cm) and the particle velocity (m/s) of the point x = ${x} m at time t = ${t} s.`,
  pt_s: (w, t, sg, k, x, ph, A, y, v, e) => `Phase: ${w}·${t} ${sg} ${k}·${x} ${e[0]} ${ph} rad (calculator in radian mode). y = ${A}·sin(${ph}) m ${e[1]} <b>${y} cm</b>. v<sub>y</sub> = Aω·cos(phase) = ${A} · ${w} · cos(${ph}) ≈ <b>${v} m/s</b>.`,
  dx_q: (eq, dx) => `A wave is described by ${eq} (SI units). What is the phase difference (rad) between two points ${dx} m apart?`,
  dx_s: (k, dx, c, r) => `Δφ = k·Δx = ${k} · ${dx} = ${c}π ≈ <b>${r} rad</b>`,
  dt_q: (eq, dt) => `A wave is described by ${eq} (SI units). What is the phase difference (rad) at the same point between two instants ${dt} s apart?`,
  dt_s: (w, dt, c, r) => `Δφ = ω·Δt = ${w} · ${dt} = ${c}π ≈ <b>${r} rad</b>`,
  estados: ["is at y = 0 moving up", "is at its highest point (y = A)", "is at y = 0 moving down", "is at its lowest point (y = −A)"],
  fases: ["0", "π/2", "π", "3π/2"],
  f0_q: (A, f, v, menos, e) => `A wave with an amplitude of ${A} m and a frequency of ${f} Hz travels at ${v} m/s in the ${menos ? "+x" : "−x"} direction. At x = 0 and t = 0, the point ${e}. If you write y = A·sin(ωt ${menos ? "−" : "+"} kx + φ₀), what is φ₀?`,
  f0_s: (w, k, sg, A, c) => `ω = ${w} rad/s and k = ${k} rad/m (${sg} sign because the wave travels in the ${sg === "−" ? "+x" : "−x"} direction). At x = 0, t = 0: y = ${A}·sin φ₀ and v<sub>y</sub> = Aω·cos φ₀. ${["y = 0 ⇒ φ₀ = 0 or π; the point is moving up (v<sub>y</sub> > 0, cos φ₀ > 0) ⇒ φ₀ = <b>0</b>.", "y = A ⇒ sin φ₀ = 1 ⇒ φ₀ = <b>π/2</b>.", "y = 0 ⇒ φ₀ = 0 or π; the point is moving down (v<sub>y</sub> < 0, cos φ₀ < 0) ⇒ φ₀ = <b>π</b>.", "y = −A ⇒ sin φ₀ = −1 ⇒ φ₀ = <b>3π/2</b> (or −π/2)."][c]}`,
};

// fis12.fenomenos: pipes
S.FE = {
  tubo_q: (cerrado, L, sig) => `${AN(L)} ${L} m pipe, ${cerrado ? "closed at one end" : "open at both ends"}, is filled with air (v = 340 m/s). What is ${sig ? "the frequency (Hz) of the next possible harmonic above the fundamental" : "its fundamental frequency (Hz)"}?`,
  tubo_s: (cerrado, n, L, r) => cerrado ? `Closed at one end: a node at the closed end and an antinode at the open end; only odd harmonics, f = (2n − 1)·v/(4L). ${n === 1 ? "Fundamental" : "The next possible one is the third harmonic"}: f = ${n} · 340 / (4 · ${L}) ≈ <b>${r} Hz</b>` :
    `Open at both ends: antinodes at both ends, and the same formula as for a string: f<sub>n</sub> = n·v/(2L). ${n === 1 ? "Fundamental" : "Second harmonic"}: f = ${n} · 340 / (2 · ${L}) ≈ <b>${r} Hz</b>`,
};

// fis12.snell: two media, wavelength in the medium and slab
S.SN = {
  med: ["glass", "water", "diamond", "oil"],
  dos_q: (m1, n1, m2, n2, i) => `A ray passes from ${m1} (n = ${n1}) into ${m2} (n = ${n2}) at an angle of incidence of ${i}°. At what angle (°) is it refracted?`,
  dos_s: (n1, i, n2, s, r, aleja) => `n₁·sin θ₁ = n₂·sin θ₂ ⇒ sin θ₂ = ${n1} · sin ${i}° / ${n2} ≈ ${s} ⇒ θ₂ ≈ <b>${r}°</b>: ${aleja ? "it bends away from the normal (it enters a medium with a lower index)" : "it bends toward the normal (it enters a medium with a higher index)"}.`,
  lam_q: (l, n) => `Light with a wavelength of ${l} nm in a vacuum enters a medium with n = ${n}. What is its wavelength (nm) inside the medium?`,
  lam_s: (l, n, r) => `The frequency does not change and the speed is divided by n, so λ = λ₀/n = ${l} / ${n} ≈ <b>${r} nm</b> (and the color stays the same).`,
  lam2_q: (e, i, n) => `A ray strikes a parallel-sided glass slab ${e} cm thick (n = ${n}) at an angle of incidence of ${i}°. How far (cm) is the emerging ray shifted sideways?`,
  lam2_s: (i, n, r, e, dif, d) => `Inside: sin θ₂ = sin ${i}°/${n} ⇒ θ₂ ≈ ${r}°. The ray comes out parallel to the incoming ray, shifted by d = e·sin(θ₁ − θ₂)/cos θ₂ = ${e} · sin ${dif}° / cos ${r}° ≈ <b>${d} cm</b>`,
};

// fis12.doslentes (system of two lenses)
S.DL = {
  q: (s, f1, D, f2) => `An object is ${s} cm in front of a converging lens with f'₁ = ${f1} cm. A second lens with f'₂ = ${f2} cm is ${D} cm behind it. Find the position of the image formed by the first lens (s'₁, cm), the position of the final image measured from the second lens (s'₂, cm), and the total magnification (DIN sign convention).`,
  f1: "s'₁ (cm)", f2: "s'₂ (cm)", fa: "Total m",
  s: (f1, s1, sp1, A1, D, s2, f2, sp2, A2, A, e) => `Lens 1: 1/s'₁ = 1/${f1} + 1/(${s1}) ⇒ s'₁ ${e[0]} <b>${sp1} cm</b>; m₁ = s'₁/s₁ ${e[1]} ${A1}. That image is the object for lens 2, which is ${D} cm away: s₂ = s'₁ − ${D} ${e[2]} ${s2} cm (in front of it). Lens 2: 1/s'₂ = 1/(${f2}) + 1/(${s2}) ⇒ s'₂ ${e[3]} <b>${sp2} cm</b>; m₂ ${e[4]} ${A2}. Total magnification: m = m₁·m₂ ${e[5]} <b>${A}</b>.`,
};

// fis12.relatividad: relativistic kinetic energy and speed for E = n·E₀
S.RE = {
  parts: [["an electron", 0.511], ["a proton", 938.3]],
  ec_q: (p, b) => `What is the kinetic energy (MeV) of ${p} moving at ${b}c? (Rest energies: electron 0.511 MeV; proton 938.3 MeV)`,
  ec_s: (b, g, e0, r) => `γ = 1/√(1 − ${b}²) = ${g}; K = (γ − 1)·mc² = (${g} − 1) · ${e0} ≈ <b>${r} MeV</b>`,
  v_q: n => `At what fraction of the speed of light (v/c) must a particle travel for its total energy to be ${n} times its rest energy?`,
  v_s: (n, inv, r) => `E = γmc² = ${n}·mc² ⇒ γ = ${n} ⇒ 1 − v²/c² = 1/${n}² = ${inv} ⇒ v/c = √(1 − ${inv}) ≈ <b>${r}</b>`,
};

// fis12.frenado (h and φ from two measurements)
S.FR = {
  metales: [["sodium or potassium", 2.3], ["sodium or potassium", 2.3], ["cesium", 2.1], ["lithium or calcium", 2.9], ["lithium or calcium", 2.9], ["zinc", 4.3], ["copper", 4.7]],
  q: (f1, V1, f2, V2) => `When a metal is illuminated with light of frequency ${f1} × 10<sup>15</sup> Hz, the stopping potential is ${V1} V; with light of ${f2} × 10<sup>15</sup> Hz, it is ${V2} V. Find h (in 10<sup>−34</sup> J·s), the work function (eV), and the threshold frequency (in 10<sup>15</sup> Hz). (e = 1.6 × 10<sup>−19</sup> C)`,
  fh: "h (10⁻³⁴ J·s)", fw: "φ (eV)", ff: "f₀ (10¹⁵ Hz)",
  s: (V2, V1, f2, f1, s, h, hf, W, f0, met, e) => `eV<sub>stop</sub> = hf − φ, so V<sub>stop</sub> = (h/e)·f − φ/e: a straight line with slope h/e. Slope = (${V2} − ${V1}) / ((${f2} − ${f1}) × 10<sup>15</sup>) ${e[0]} ${s} × 10<sup>−15</sup> V·s, and h = e · slope ${e[0]} 1.6 × 10<sup>−19</sup> · ${s} × 10<sup>−15</sup> ${e[1]} <b>${h} × 10<sup>−34</sup> J·s</b>. Using the first measurement, in eV: hf ${e[0]} ${s} × 10<sup>−15</sup> · ${f1} × 10<sup>15</sup> ${e[2]} ${hf} eV and φ = hf − eV<sub>stop</sub> ${e[0] + e[2] === "==" ? "=" : "≈"} ${hf} − ${V1} ${e[3]} <b>${W} eV</b> (the metal is ${met}). f₀ = φ/h ${e[4]} <b>${f0} × 10<sup>15</sup> Hz</b>.`,
};

// fis12.enlace: mass defect from the masses (nuclear masses)
S.EN = {
  // [nucleus, Z, A, nuclear mass (u)]
  nucleos: [["helium-4", 2, 4, 4.00151], ["lithium-7", 3, 7, 7.01436], ["carbon-12", 6, 12, 11.99671], ["nitrogen-14", 7, 14, 13.99923], ["oxygen-16", 8, 16, 15.99052], ["iron-56", 26, 56, 55.92068], ["uranium-235", 92, 235, 234.99342]],
  q: (name, Z, A, m) => `The mass of the ${name} nucleus (Z = ${Z}, A = ${A}) is ${m} u. Using m<sub>p</sub> = 1.00728 u and m<sub>n</sub> = 1.00866 u, find its mass defect (u) and its binding energy per nucleon (MeV). (1 u ≡ 931.5 MeV/c²)`,
  fm: "Δm (u)", fe: "E_b/A (MeV)",
  s: (Z, N, m, dm, e, A, ea) => `Δm = Z·m<sub>p</sub> + N·m<sub>n</sub> − m = ${Z} · 1.00728 + ${N} · 1.00866 − ${m} = <b>${dm} u</b>. E<sub>b</sub> = Δm · 931.5 = ${e} MeV; E<sub>b</sub>/A = ${e} / ${A} = <b>${ea} MeV/nucleon</b>.`,
};
/* ── Texts for the added generators: force on currents, the eye and optical instruments,
   electromagnetic waves, wave–particle duality and uncertainty, nuclear reactions ── */

// fis12.laplace
S.LP = {
  f_q: (L, I, B, a) => `What force (in N) acts on ${L} cm of wire carrying ${I} A ${a === 90 ? "perpendicular to" : `at ${a}° to`} a ${B} T magnetic field?`,
  f_s: (I, L, B, a, r) => `Magnetic force on a current-carrying wire: F = I·L·B·sin α = ${I} · ${L} · ${B} · sin ${a}° = <b>${r} N</b>.${a === 90 ? "" : " If the wire were parallel to the field, the force would be zero."}`,
  i_q: (L, B, F) => `What current (in A) must flow through ${aN(L)} ${L} cm wire perpendicular to a ${B} T magnetic field for the force on it to be ${F} N?`,
  i_s: (F, L, B, r) => `From F = I·L·B (sin 90° = 1): I = F / (L·B) = ${F} / (${L} · ${B}) = <b>${r} A</b>.`,
  bal_q: (L, m, B) => `A horizontal ${L} cm section of ${aN(m)} ${m} g wire hangs from two springs in a horizontal ${B} T magnetic field, perpendicular to the wire. What current (in A) makes the springs support no weight at all? (g = 9.8 m/s²)`,
  bal_s: (m, L, B, r) => `The magnetic force must balance the weight: I·L·B = m·g, so I = m·g / (L·B) = ${m} · 9.8 / (${L} · ${B}) ≈ <b>${r} A</b> (in the direction that makes the force point up).`,
  m_q: (N, S, I, B, th) => `A coil with ${N} turns of ${S} cm² each carries ${I} A in a uniform ${B} T magnetic field. ${th === 90 ? "Its plane is parallel to the field." : `Its normal makes an angle of ${th}° with the field.`} What torque (in N·m) acts on it?`,
  m_s: (N, I, S, B, th, r) => `τ = N·I·A·B·sin θ, where θ is the angle between the <b>normal</b> and the field${th === 90 ? " (plane parallel to the field: θ = 90°, maximum torque)" : ""}. A = ${S} m². τ = ${N} · ${I} · ${S} · ${B} · sin ${th}° = <b>${r} N·m</b>.`,
  im_q: (N, S, B, M) => `A coil with ${N} turns and an area of ${S} cm² has its plane parallel to a ${B} T magnetic field. What current (in A) produces a torque of ${M} N·m?`,
  im_s: (M, N, S, B, r) => `Plane parallel to the field: θ = 90°. I = τ / (N·A·B) = ${M} / (${N} · ${S} · ${B}) = <b>${r} A</b> (A in m²).`,
  cambio: (i, x) => `${["the current", "the length of wire inside the field", "the magnetic field"][i]} ${{ 2: "doubles", 3: "triples", 0.5: "is halved" }[x]}`,
  lista: cs => cs.length > 2 ? cs.slice(0, -1).join(", ") + ", and " + cs[cs.length - 1] : cs.join(" and "),
  prop_q: c => `A current-carrying wire is in a magnetic field. If ${c}, by what factor is the force on the wire multiplied?`,
  prop_s: (fs, r, many) => `F = I·L·B·sin α is proportional to I, L, and B: it is multiplied by ${many ? `${fs} = ` : ""}<b>${r}</b>.`,
};

// fis12.ojo
S.OJ = {
  miope_q: r => `A nearsighted person's far point is ${r} cm away. What power (in diopters) should their glasses have? (Ignore the distance between the glasses and the eye.)`,
  miope_s: (r, P) => `For distant objects (s = −∞), the lens must form a virtual image at the far point (s′ = −${r} m): P = 1/s′ − 1/s = 1/(−${r}) = <b>${P} D</b>. A diverging lens.`,
  lejos_q: pp => `A person's near point is ${pp} cm away, and they want to read at 25 cm. What power (in diopters) should their glasses have?`,
  lejos_s: (pp, inv, P) => `For the book (s = −0.25 m), the lens must form a virtual image at the near point (s′ = −${pp} m): P = 1/s′ − 1/s = −${inv} + 4 = <b>${P} D</b>. A converging lens.`,
  lupa_q: f => `What is the magnification of a magnifying glass with a focal length of ${f} cm, with the image at infinity (relaxed eye)?`,
  lupa_s: (f, M) => `M = 25 cm / f′ = 25 / ${f} = <b>${M}</b>.`,
  lupaf_q: M => `What focal length (in cm) must a magnifying glass have to give a magnification of ${M} with a relaxed eye?`,
  lupaf_s: (M, f) => `From M = 25 cm / f′: f′ = 25 / ${M} = <b>${f} cm</b>.`,
  micro_q: (fo, fc, L) => `What is the magnification (magnitude) of a microscope with ${aN(fo)} ${fo} mm objective, ${aN(fc)} ${fc} mm eyepiece, and a tube length of ${L} mm?`,
  micro_s: (L, fo, fc, a, b, M) => `|M| = (L / f′<sub>obj</sub>) · (250 mm / f′<sub>eye</sub>) = (${L} / ${fo}) · (250 / ${fc}) = ${a} · ${b} = <b>${M}</b>. The final image is inverted.`,
  tele_q: (fo, fc) => `What is the magnification of a telescope with an objective of focal length ${fo} m and an eyepiece of focal length ${fc} cm?`,
  tele_s: (fo, fc, M) => `|M| = f′<sub>obj</sub> / f′<sub>eye</sub>, with both focal lengths in the same unit: ${fo} cm / ${fc} cm = <b>${M}</b>.`,
  tubo_q: (fo, fc) => `A Keplerian telescope has an objective of focal length ${fo} m and an eyepiece of focal length ${fc} cm. About how long (in m) is the tube?`,
  tubo_s: (fo, fc, L) => `The focal points of the objective and the eyepiece coincide, so the tube length is the sum of the focal lengths: ${fo} + ${fc} = <b>${L} m</b>.`,
  acom_q: s => `In a simple model of the eye, the lens is ${s} mm from the retina. What is its power (in diopters) when the eye looks at infinity?`,
  acom_s: (s, P) => `Looking at infinity, the image forms on the retina: P = 1/s′ − 1/s = 1/${s} − 0 ≈ <b>${P} D</b>. To focus at 25 cm, the lens has to gain about 4 D more (accommodation).`,
  // [question, options (the correct one first), explanation]
  conceptos: [
    ["What type of lens corrects nearsightedness (myopia)?", ["Diverging", "Converging", "Cylindrical"], "A nearsighted eye is too converging and focuses in front of the retina: it needs a <b>diverging</b> lens."],
    ["What type of lens corrects farsightedness (hyperopia)?", ["Converging", "Diverging", "Cylindrical"], "A farsighted eye is not converging enough and focuses behind the retina: it needs a <b>converging</b> lens."],
    ["What type of lens corrects astigmatism?", ["Cylindrical", "Converging", "Diverging"], "The cornea has a different curvature in each direction: it is corrected with a <b>cylindrical</b> lens."],
    ["What does a nearsighted person see poorly?", ["Distant objects", "Nearby objects", "Colors"], "A nearsighted eye focuses distant objects in front of the retina: it sees <b>distant objects</b> poorly."],
    ["Presbyopia (age-related farsightedness) appears with age because…", ["The lens loses flexibility and the eye cannot accommodate to see up close", "The eye gets longer", "The cornea becomes too curved"], "As it loses flexibility, the lens cannot accommodate: the near point moves farther away. It is corrected with converging reading glasses."],
    ["The image the eye forms on the retina is…", ["Real, inverted, and smaller", "Virtual and upright", "Real, upright, and larger"], "The eye is a converging system, like a camera: the image is <b>real, inverted, and smaller</b>; the brain turns it right side up."],
    ["The most important feature of an astronomical telescope is…", ["The diameter of the objective, which collects more light", "Its magnification", "The length of the tube"], "The larger the objective, the <b>more light it collects</b>: you can see fainter objects and finer details."],
    ["How does the eye focus on objects at different distances?", ["The ciliary muscles change the curvature of the lens", "The lens moves toward or away from the retina", "The pupil changes size"], "This is <b>accommodation</b>: the power of the lens changes. Cameras, on the other hand, move the lens."],
  ],
};

// fis12.ondasem
S.OE = {
  fm_q: f => `What is the wavelength (in m) of an FM radio station broadcasting at ${f} MHz? (c = 3 × 10<sup>8</sup> m/s)`,
  fm_s: (f, l) => `λ = c / f = 3 × 10<sup>8</sup> / (${f} × 10<sup>6</sup>) ≈ <b>${l} m</b>.`,
  ghz: [["Wi-Fi", 2.4], ["Wi-Fi on its upper band", 5], ["a microwave oven", 2.45], ["Bluetooth", 2.4], ["a police radar gun", 24]],
  ghz_q: (w, f) => `${w.charAt(0).toUpperCase() + w.slice(1)} operates at ${f} GHz. What is the wavelength (in cm) of that radiation? (c = 3 × 10<sup>8</sup> m/s)`,
  ghz_s: (f, l) => `λ = c / f = 3 × 10<sup>8</sup> / (${f} × 10<sup>9</sup>) m = 30 / ${f} cm ≈ <b>${l} cm</b>.`,
  luz_q: l => `What is the frequency of light with a wavelength of ${l} nm? Give the result in units of 10<sup>14</sup> Hz.`,
  luz_s: (l, f) => `f = c / λ = 3 × 10<sup>8</sup> / (${l} × 10<sup>−9</sup>) ≈ <b>${f} × 10<sup>14</sup> Hz</b>.`,
  b_q: E => `The electric field of an electromagnetic wave in a vacuum has an amplitude of ${E} V/m. What is the amplitude of the magnetic field? Give the result in units of 10<sup>−8</sup> T.`,
  b_s: (E, b, n) => `In an electromagnetic wave, E = c·B: B₀ = E₀ / c = ${E} / (3 × 10<sup>8</sup>) ≈ <b>${b} × 10<sup>−8</sup> T</b>${n ? ` = ${n} T` : ""}. It is tiny: antennas mainly detect the electric field.`,
  // [trip, distance (mantissa, exponent), in minutes]
  viajes: [["from the Sun to Earth", 1.5, 11, true], ["from the Moon to Earth", 3.84, 8, false], ["from Jupiter to Earth when they are closest", 6.3, 11, true], ["from a GPS satellite to Earth", 2.02, 7, false]],
  t_q: (w, d, min) => `How long does light take to travel ${w} (a distance of ${d} m)? Give the result in ${min ? "minutes, to one decimal place" : "seconds"}.`,
  t_s: (d, t, min, r) => `t = d / c = ${d} / (3 × 10<sup>8</sup>) ≈ ${t} s${min ? ` = <b>${r} min</b>` : `: <b>${r} s</b>`}.`,
  int_q: (P, r) => `A light bulb emits ${P} W of light equally in all directions. What intensity (in W/m²) reaches a point ${r} m away?`,
  int_s: (P, r, I) => `The power spreads out over a sphere with a radius of ${r} m: I = P / (4πr²) = ${P} / (4π · ${r * r}) ≈ <b>${I} W/m²</b>. It decreases with the square of the distance.`,
  // [radiation, sample wavelengths, range, subject, name in the sentence]
  espectro: [["Radio waves", ["3 m", "300 m", "10 m"], "longer than 1 m", "Radio waves have", "radio waves"], ["Microwaves", ["12 cm", "1 cm", "5 mm"], "between 1 mm and 1 m", "Microwaves have", "microwaves"],
    ["Infrared", ["10 μm", "2 μm", "900 nm"], "between 700 nm and 1 mm", "Infrared radiation has", "infrared radiation"], ["Visible light", ["500 nm", "650 nm", "450 nm"], "between 400 and 700 nm", "Visible light has", "visible light"],
    ["Ultraviolet", ["250 nm", "300 nm", "100 nm"], "between 10 and 400 nm", "Ultraviolet radiation has", "ultraviolet radiation"], ["X-rays", ["0.1 nm", "1 nm", "0.05 nm"], "between 0.01 and 10 nm", "X-rays have", "X-rays"],
    ["Gamma rays", ["0.001 nm", "0.0005 nm", "0.002 nm"], "shorter than 0.01 nm", "Gamma rays have", "gamma rays"]],
  tipo_q: l => `What type of electromagnetic radiation has a wavelength of ${l}?`,
  tipo_s: (l, e) => `${e[3]} wavelengths ${e[2]}. A wavelength of ${l} corresponds to <b>${e[4]}</b>.`,
  masf_q: "Which of these types of radiation has the highest frequency?",
  menf_q: "Which of these types of radiation has the lowest frequency?",
  orden_s: (e, hi) => `From lowest to highest frequency: radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, and gamma rays (wavelength goes the other way). ${hi ? "Highest" : "Lowest"} frequency: <b>${e[4]}</b>.`,
};

// fis12.debroglie
S.DB = {
  v_q: v => `What is the de Broglie wavelength (in nm) of an electron moving at ${v} × 10<sup>6</sup> m/s? (h = 6.63 × 10<sup>−34</sup> J·s; m = 9.1 × 10<sup>−31</sup> kg)`,
  v_s: (v, l) => `λ = h / (m·v) = 6.63 × 10<sup>−34</sup> / (9.1 × 10<sup>−31</sup> · ${v} × 10<sup>6</sup>) ≈ <b>${l} nm</b>, about the size of an atom.`,
  V_q: V => `What is the wavelength (in nm) of an electron accelerated from rest through ${V} V? (h = 6.63 × 10<sup>−34</sup> J·s; m = 9.1 × 10<sup>−31</sup> kg; e = 1.6 × 10<sup>−19</sup> C)`,
  V_s: (V, l) => `From ½mv² = eV, p = √(2meV): λ = h / √(2meV) = 6.63 × 10<sup>−34</sup> / √(2 · 9.1 × 10<sup>−31</sup> · 1.6 × 10<sup>−19</sup> · ${V}) ≈ <b>${l} nm</b>.`,
  ep_q: "An electron and a proton move at the same speed. How many times longer is the de Broglie wavelength of the electron? (m<sub>p</sub> = 1.67 × 10<sup>−27</sup> kg; m<sub>e</sub> = 9.1 × 10<sup>−31</sup> kg)",
  ep_s: r => `λ = h / (m·v): at the same speed, λ is inversely proportional to the mass. λ<sub>e</sub> / λ<sub>p</sub> = m<sub>p</sub> / m<sub>e</sub> ≈ <b>${r}</b>.`,
  dxe_q: dx => `The position of an electron is known with an uncertainty of ${dx} m. What is the minimum uncertainty in its velocity? Give the result in units of 10<sup>5</sup> m/s. (h = 6.63 × 10<sup>−34</sup> J·s; m = 9.1 × 10<sup>−31</sup> kg)`,
  dxe_s: (dx, r) => `From Δx·Δp ≥ h/(4π): Δv ≥ h / (4π·m·Δx) = 6.63 × 10<sup>−34</sup> / (4π · 9.1 × 10<sup>−31</sup> · ${dx}) ≈ <b>${r} × 10<sup>5</sup> m/s</b>. That is why we talk about orbitals in an atom, not orbits.`,
  dxp_q: "A proton is confined in a nucleus, with Δx ≈ 10<sup>−14</sup> m. What is the minimum uncertainty in its velocity? Give the result in units of 10<sup>6</sup> m/s. (h = 6.63 × 10<sup>−34</sup> J·s; m<sub>p</sub> = 1.67 × 10<sup>−27</sup> kg)",
  dxp_s: r => `Δv ≥ h / (4π·m·Δx) = 6.63 × 10<sup>−34</sup> / (4π · 1.67 × 10<sup>−27</sup> · 10<sup>−14</sup>) ≈ <b>${r} × 10<sup>6</sup> m/s</b>: nucleons move very fast inside the nucleus.`,
  dE_q: t => `An atom stays in an excited state for about ${t} s. What is the minimum uncertainty in the energy of that state? Give the result in units of 10<sup>−8</sup> eV. (h = 6.63 × 10<sup>−34</sup> J·s; 1 eV = 1.6 × 10<sup>−19</sup> J)`,
  dE_s: (t, r) => `ΔE ≥ h / (4π·Δt) = 6.63 × 10<sup>−34</sup> / (4π · ${t}) J; dividing by 1.6 × 10<sup>−19</sup>: ≈ <b>${r} × 10<sup>−8</sup> eV</b>. That is why spectral lines have a natural width.`,
  p_q: l => `What is the momentum of a photon of ${l} nm light? Give the result in units of 10<sup>−27</sup> kg·m/s. (h = 6.63 × 10<sup>−34</sup> J·s)`,
  p_s: (l, r) => `For a photon, p = h / λ = 6.63 × 10<sup>−34</sup> / (${l} × 10<sup>−9</sup>) ≈ <b>${r} × 10<sup>−27</sup> kg·m/s</b>. (You don't use m·v: a photon has no mass.)`,
};

// fis12.reacciones
S.RN = {
  elem: { Kr: "krypton", Sr: "strontium", Rb: "rubidium", Zr: "zirconium", Y: "yttrium", Mo: "molybdenum" },
  fisn_q: (x, y) => `Complete the fission reaction ²³⁵U + n → ${x} + ${y} + x n. What is x?`,
  fisn_s: (ax, ay, n) => `Mass number is conserved: 235 + 1 = ${ax} + ${ay} + x, so x = 236 − ${ax + ay} = <b>${n}</b> neutrons.`,
  fisx_q: (x, n) => `Complete the fission reaction <sup>235</sup><sub>92</sub>U + <sup>1</sup><sub>0</sub>n → ${x} + <sup>A</sup><sub>Z</sub>X + ${n} <sup>1</sup><sub>0</sub>n. What are A and Z?`,
  fisx_s: (ax, n, A, zx, Z, el) => `Nucleons and charge are conserved. A = 236 − ${ax} − ${n} = <b>${A}</b>; Z = 92 − ${zx} = <b>${Z}</b>: it is ${el}-${A}.`,
  // [reaction, mass of the reactants, mass of the products] (u)
  reac: [["D + T → ⁴He + n (masses in u: D 2.014102; T 3.016049; ⁴He 4.002603; n 1.008665)", 5.030151, 5.011268],
    ["D + D → ³He + n (masses in u: D 2.014102; ³He 3.016029; n 1.008665)", 4.028204, 4.024694],
    ["D + D → T + p (masses in u: D 2.014102; T 3.016049; p 1.007825)", 4.028204, 4.023874],
    ["D + ³He → ⁴He + p (masses in u: D 2.014102; ³He 3.016029; ⁴He 4.002603; p 1.007825)", 5.030131, 5.010428],
    ["⁶Li + n → ⁴He + T (masses in u: ⁶Li 6.015123; n 1.008665; ⁴He 4.002603; T 3.016049)", 7.023788, 7.018652],
    ["²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3 n (masses in u: ²³⁵U 235.043930; n 1.008665; ¹⁴¹Ba 140.914411; ⁹²Kr 91.926156)", 236.052595, 235.866562]],
  q_q: r => `How much energy (in MeV) does the reaction ${r} release? (1 u ≡ 931.5 MeV/c²)`,
  q_s: (mr, mp, dm, Q) => `Reactants: ${mr} u; products: ${mp} u. Δm = ${dm} u, and Q = Δm · 931.5 ≈ <b>${Q} MeV</b>. The products have slightly less mass because they are more tightly bound.`,
  fps_q: P => `A reactor produces ${P} MW of thermal power. If each fission releases about 200 MeV, how many fissions occur each second? Give the result in units of 10<sup>19</sup>. (1 MeV = 1.6 × 10<sup>−13</sup> J)`,
  fps_s: (P, n) => `Each fission: 200 · 1.6 × 10<sup>−13</sup> = 3.2 × 10<sup>−11</sup> J. Fissions per second = ${P} × 10<sup>6</sup> / (3.2 × 10<sup>−11</sup>) ≈ <b>${n} × 10<sup>19</sup></b>.`,
  // [reaction, A, Z, particle]
  trans: [["<sup>14</sup><sub>7</sub>N + <sup>4</sup><sub>2</sub>He → <sup>17</sup><sub>8</sub>O + <sup>A</sup><sub>Z</sub>X", 1, 1, "a proton (Rutherford's reaction, 1919)"],
    ["<sup>9</sup><sub>4</sub>Be + <sup>4</sup><sub>2</sub>He → <sup>12</sup><sub>6</sub>C + <sup>A</sup><sub>Z</sub>X", 1, 0, "a neutron (this is how Chadwick discovered it in 1932)"],
    ["<sup>27</sup><sub>13</sub>Al + <sup>4</sup><sub>2</sub>He → <sup>30</sup><sub>15</sub>P + <sup>A</sup><sub>Z</sub>X", 1, 0, "a neutron (the first artificial radioactive isotope, 1934)"],
    ["<sup>7</sup><sub>3</sub>Li + <sup>1</sup><sub>1</sub>H → 2 <sup>A</sup><sub>Z</sub>X", 4, 2, "helium-4: two alpha particles"],
    ["<sup>2</sup><sub>1</sub>H + <sup>3</sup><sub>1</sub>H → <sup>A</sup><sub>Z</sub>X + <sup>1</sup><sub>0</sub>n", 4, 2, "helium-4 (deuterium–tritium fusion)"],
    ["<sup>6</sup><sub>3</sub>Li + <sup>1</sup><sub>0</sub>n → <sup>4</sup><sub>2</sub>He + <sup>A</sup><sub>Z</sub>X", 3, 1, "tritium (this is how tritium will be produced in fusion reactors)"]],
  trans_q: r => `Complete the nuclear reaction ${r}. What are A and Z?`,
  trans_s: (A, Z, name) => `Mass number and charge are conserved on both sides: A = <b>${A}</b> and Z = <b>${Z}</b>. It is ${name}.`,
  // [question, options (the correct one first), explanation]
  conceptos: [
    ["In a nuclear reactor, the moderator is used to…", ["Slow down the neutrons so they cause more fissions of uranium-235", "Absorb neutrons and shut down the reactor", "Cool the fuel"], "U-235 fissions much more easily with <b>slow</b> neutrons. The control rods are what absorb neutrons."],
    ["In a nuclear reactor, the control rods are used to…", ["Absorb neutrons and regulate the chain reaction", "Slow down the neutrons", "Produce steam"], "They are made of boron or cadmium and <b>absorb neutrons</b>; if they are fully inserted, they stop the reaction."],
    ["What does nuclear fusion need in order to happen?", ["Temperatures above a hundred million degrees, to overcome the electric repulsion", "Enriched uranium", "Slow neutrons"], "Nuclei, which are positively charged, repel each other: they only get close enough if they collide at enormous speeds, at <b>extremely high temperatures</b> (a plasma)."],
    ["Compared with the mass of the reactants, the mass of the products of fission or fusion is…", ["Slightly smaller; the difference is released as energy", "Exactly the same", "Larger"], "The nucleons are conserved, but they end up more tightly bound: the mass decreases slightly and Q = Δm·c² is released."],
    ["What is fluorine-18 used for in medicine?", ["As a positron emitter in PET scans", "As a neutron source", "To sterilize instruments"], "It is attached to glucose: the cells that use the most glucose, such as tumor cells, show up in the <b>PET</b> image."],
    ["Can a nuclear power plant explode like an atomic bomb?", ["No: its fuel is not enriched enough", "Yes, if the cooling system fails", "Yes, if the control rods are removed"], "The uranium in a power plant contains only 3–5% U-235. Steam or hydrogen explosions can happen, but <b>not a nuclear explosion</b>."],
    ["Where does the Sun's energy come from?", ["From the fusion of hydrogen into helium", "From the fission of uranium", "From burning hydrogen"], "In its core, at 15 million degrees, the proton–proton chain turns hydrogen into <b>helium</b>."],
    ["What percentage of U-235 does the fuel of a nuclear power plant contain?", ["About 3–5%", "0.7%, like natural uranium", "More than 90%"], "It is enriched from the natural 0.7% to <b>3–5%</b>."],
  ],
};

// Integers of 4+ digits that reach the texts unformatted (1000 turns, 2000 kg, 1777 MeV…) get a thousands comma
// (same g4 as i18n/en/fis11.js). RN.trans_s is left out: its names carry years (1919, 1932, 1934).
const g4 = s => typeof s === "string" ? s.replace(/(?<![\d\/]|\d[.,]|overline">)\d{4,}(?!\d|,\d|\/|<\/sup>)/g, n => nn(+n)) : s;
const wrap = o => { for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === "function") o[k] = (...a) => g4(v(...a)); else if (v && typeof v === "object") wrap(v); } };
const trans_s = S.RN.trans_s;
wrap(S);
S.RN.trans_s = trans_s;
})();
