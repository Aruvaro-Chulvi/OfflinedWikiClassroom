/* WikiAula — texts for gen/fis11.js (Physics, Grade 11), in English (US). */
"use strict";
(function () {
const G = window.WA.I18N.en.gen;
const S = G.fis11 = G.fis11 || {};
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const nn = x => window.WA.H.n(x);   // 1,000 · 10,500
// "a" or "an" before a number as it is read aloud: an 8, an 11, an 18, an 80, an 800; a 1,800, a 180, a 0.5
const aN = x => { const t = String(x).replace(/[^\d.]/g, ""), ip = t.split(".")[0], lead = ip.slice(0, ((ip.length - 1) % 3) + 1);
  return /^8/.test(t) || lead === "11" || lead === "18" ? "an" : "a"; };
const AN = x => cap(aN(x));
// r(t) = a·t i + (b·t² + d) j with no coefficient 1 and no "+ 0" term
const k1 = n => (n === 1 ? "" : n);
const rt = (a, b, d) => `${k1(a)}t i + ${d === "+ 0" ? `${k1(b)}t² j` : `(${k1(b)}t² ${d}) j`}`;
// Numbers with a typographic minus sign; in parentheses when negative (to substitute into a calculation)
const nf = n => window.WA.H.dec(Math.abs(n));
const sn = n => (n < 0 ? "−" : "") + nf(n);
const pn = n => (n < 0 ? `(−${nf(n)})` : nf(n));
// Vector "x i + y j" with no zero components and no "+ −"
const vec = (x, y) => {
  if (!x && !y) return "0";
  if (!x) return `${sn(y)} j`;
  return y ? `${sn(x)} i ${y < 0 ? "−" : "+"} ${nf(y)} j` : `${sn(x)} i`;
};
// y(t) = d0 + ½·a·t² written as motion with constant acceleration
const mrua = (d0, a2) => (d0 ? `${sn(d0)} + ½·${a2}·t²` : `½·${a2}·t²`);
const POS = "The position of an object is r(t) = ";
Object.assign(S, {
  vec,
  ve_q: [(a, b, c, d, t1, t2) => `${POS}${rt(a, b, d)} (SI units). Find the magnitude of its displacement (m) between t = ${t1} s and t = ${t2} s.`,
    (a, b, d, t) => `${POS}${rt(a, b, d)} (SI units). What is its speed (m/s) at t = ${t} s?`,
    (a, b, d, t1, t2) => `${POS}${rt(a, b, d)} (SI units). What is the magnitude of its average velocity (m/s) between t = ${t1} s and t = ${t2} s?`],
  ve_s: [(t1, r1, t2, r2, dr, dx, dy, r) => `Substitute the times: r(${t1}) = ${r1} m; r(${t2}) = ${r2} m. Δr = r(${t2}) − r(${t1}) = ${dr} m; |Δr| = √(${pn(dx)}² + ${pn(dy)}²) = <b>${r} m</b>`,
    (a, a2, d0, t, vx, vy, r) => `x = ${k1(a)}t describes motion at constant velocity: v<sub>x</sub> = ${a} m/s. y = ${mrua(d0, a2)} describes motion with constant acceleration, with v<sub>0y</sub> = 0 and a<sub>y</sub> = ${a2} m/s², so v<sub>y</sub> = ${a2}t = ${a2} · ${t} = ${vy} m/s. |v| = √(${vx}² + ${vy}²) = <b>${r} m/s</b>`,
    (t1, r1, t2, r2, dr, dt, vm, vx, vy, r) => `r(${t1}) = ${r1} m; r(${t2}) = ${r2} m; Δr = ${dr} m. v<sub>avg</sub> = Δr/Δt = (${dr}) / ${dt} = ${vm} m/s; |v<sub>avg</sub>| = √(${vx}² + ${vy}²) = <b>${r} m/s</b>`],
  it_q: [(v, R, at) => `A car goes around a curve with a radius of ${R} m at ${v} m/s with a tangential acceleration of ${at} m/s². What is the magnitude of its total acceleration (m/s²)?`,
    (v, R) => `What is the centripetal acceleration (m/s²) of an object moving at ${v} m/s around a curve with a radius of ${R} m?`,
    (v, an) => `A train moving at ${v} m/s must not exceed a centripetal acceleration of ${an} m/s². What minimum radius (m) must its curves have?`],
  it_s: [(v, R, an, at, r) => `a<sub>n</sub> = v²/R = ${v}² / ${R} = ${an} m/s²; the two are perpendicular: |a| = √(a<sub>t</sub>² + a<sub>n</sub>²) = √(${at}² + ${an}²) = <b>${r} m/s²</b>`,
    (v, R, r) => `a<sub>n</sub> = v²/R = ${v}² / ${R} = <b>${r} m/s²</b>`,
    (v, an, r) => `a<sub>n</sub> = v²/R ⇒ R = v²/a<sub>n</sub> = ${v}² / ${an} = <b>${r} m</b>`],
  re_q: [(d, vb, vr) => `A boat crosses a river ${d} m wide, rowing perpendicular to the bank at ${vb} m/s; the current flows at ${vr} m/s. How many meters downstream does the current carry it?`,
    (vb, vr) => `A boat moves at ${vb} m/s relative to the water, perpendicular to the bank, and the river flows at ${vr} m/s. What is its speed (m/s) relative to the bank?`,
    (v1, v2) => `You walk at ${v1} m/s on a moving walkway that moves at ${v2} m/s in the opposite direction. What is your velocity (m/s) relative to the ground? (positive in your direction)`,
    (vl, vc) => `Rain falls vertically at ${vl} m/s and a car moves at ${vc} m/s. What is the speed (m/s) of the rain as seen by the driver?`],
  re_s: [(d, vb, vr, t, r) => `Only the velocity toward the other bank counts: t = d/v<sub>b</sub> = ${d} / ${vb} = ${t} s. Drift = v<sub>r</sub>·t = ${vr} · ${t} = <b>${r} m</b>`,
    (vb, vr, r) => `They are perpendicular: v = √(v<sub>b</sub>² + v<sub>r</sub>²) = √(${vb}² + ${vr}²) = <b>${r} m/s</b>`,
    (v1, v2, r) => `Positive in your direction; the walkway moves against you (−${v2} m/s): v = ${v1} + (−${v2}) = <b>${r} m/s</b>`,
    (vl, vc, r) => `Relative to the car, the rain falls at ${vl} m/s and also moves backward at ${vc} m/s, at right angles: v' = √(${vl}² + ${vc}²) = <b>${r} m/s</b>`],
  gr_q: (v, t1, t2, t3) => `A car speeds up from 0 to ${v} m/s in ${t1} s, holds that speed for ${t2} s, and brakes to a stop in ${t3} s. How far (m) does it travel?`,
  gr_s: (v, t1, t2, t3, a, b, c, r) => `Area under the v–t graph: triangle ½ · ${t1} · ${v} = ${a} m; rectangle ${t2} · ${v} = ${b} m; triangle ½ · ${t3} · ${v} = ${c} m. Total: ${a} + ${b} + ${c} = <b>${r} m</b>`,
  gr_q2: (x1, x2, t1, t2) => `On a straight-line x–t graph, the position changes from ${x1} m to ${x2} m between t = ${t1} s and t = ${t2} s. What is the velocity (m/s)?`,
  gr_s2: (x1, x2, t1, t2, dx, dt, r) => `Slope: v = Δx/Δt = (${sn(x2)} − ${pn(x1)}) / (${t2} − ${t1}) = ${sn(dx)} / ${dt} = <b>${r} m/s</b>`,
  gr_q3: (v1, v2, t) => `On a straight-line v–t graph, the velocity changes from ${v1} m/s to ${v2} m/s in ${t} s. What is the acceleration (m/s²)?`,
  gr_s3: (v1, v2, t, dv, r) => `Slope: a = Δv/Δt = (${v2} − ${v1}) / ${t} = ${dv} / ${t} = <b>${r} m/s²</b>`,
  ho_q: [(v, h) => `A stone is thrown horizontally at ${v} m/s from a height of ${h} m. How far (m) from the base does it hit the ground? (g = 9.8)`,
    (h) => `An object is launched horizontally from a height of ${h} m. How long (s) does it take to reach the ground? (g = 9.8)`,
    (v, h) => `A ball is thrown horizontally at ${v} m/s from a height of ${h} m. At what speed (m/s) does it hit the ground? (g = 9.8)`,
    (h, x) => `At what speed (m/s) must a marble roll off ${aN(h)} ${h} m high table to land ${x} m from the edge? (g = 9.8)`],
  ho_s: [(h, t, v, r) => `It reaches the ground when y = 0: t = √(2h/g) = √(2 · ${h} / 9.8) = ${t} s. x = v₀·t = ${v} · ${t} = <b>${r} m</b>`,
    (h, r) => `It reaches the ground when y = 0: h = ½gt² ⇒ t = √(2h/g) = √(2 · ${h} / 9.8) = <b>${r} s</b>`,
    (h, t, vy, v, r) => `t = √(2 · ${h} / 9.8) = ${t} s; v<sub>y</sub> = g·t = 9.8 · ${t} = ${vy} m/s (downward). v = √(v₀² + v<sub>y</sub>²) = √(${v}² + ${vy}²) = <b>${r} m/s</b>`,
    (h, t, x, r) => `Fall time: t = √(2 · ${h} / 9.8) = ${t} s. In that time it travels x = v₀·t ⇒ v₀ = x/t = ${x} / ${t} = <b>${r} m/s</b>`],
  pa_q: [(v, a) => `A projectile is launched at ${v} m/s at an angle of ${a}° to the ground. What maximum height (m) does it reach? (g = 9.8)`,
    (v, a) => `A projectile is launched at ${v} m/s at an angle of ${a}° to the ground. What is its range (m) on level ground? (g = 9.8)`,
    (v, a) => `A projectile is launched at ${v} m/s at an angle of ${a}° to the ground. How long (s) does it stay in the air? (g = 9.8)`,
    (v) => `What is the maximum range (m) of a projectile launched at ${v} m/s on level ground? (g = 9.8)`],
  pa_s: [(v, a, s, vy, r) => `v<sub>0y</sub> = v₀·sin θ = ${v} · sin ${a}° = ${v} · ${s} = ${vy} m/s. At the highest point v<sub>y</sub> = 0: h = v<sub>0y</sub>²/(2g) = ${vy}² / 19.6 = <b>${r} m</b>`,
    (v, a2, v2, s2, r) => `It is launched and lands at the same height: x = v₀²·sin 2θ / g = ${v}² · sin ${a2}° / 9.8 = ${v2} · ${s2} / 9.8 = <b>${r} m</b>`,
    (v, a, s, vy, r) => `v<sub>0y</sub> = ${v} · sin ${a}° = ${v} · ${s} = ${vy} m/s. The trip up and the trip down take the same time: t = 2v<sub>0y</sub>/g = 2 · ${vy} / 9.8 = <b>${r} s</b>`,
    (v, r) => `The range is greatest at 45° (sin 90° = 1): x = v₀²/g = ${v}² / 9.8 = <b>${r} m</b>`],
  mc_q: [(rpm, R) => `A disk spins at ${rpm} rpm. What is the linear speed (m/s) of a point ${R} m from the axis?`,
    (T, R) => `A point moves in a circle with a radius of ${R} m and a period of ${T} s. What is its centripetal acceleration (m/s²)?`,
    (r1, r2, w1) => `Two wheels with radii of ${r1} cm and ${r2} cm are connected by a belt. If the first turns at ${w1} rad/s, at how many rad/s does the second turn?`,
    (z1, z2) => `A bike's front chainring has ${z1} teeth and its rear sprocket has ${z2}. How many turns does the wheel make for each turn of the pedals?`],
  mc_s: [(rpm, w, R, r) => `In rad/s: ω = ${rpm} · 2π/60 = ${w} rad/s. v = ω·R = ${w} · ${R} = <b>${r} m/s</b>`,
    (T, w, R, r) => `ω = 2π/T = 2π / ${T} = ${w} rad/s; a<sub>n</sub> = ω²·R = ${w}² · ${R} = <b>${r} m/s²</b>`,
    (r1, r2, w1, r) => `The belt does not slip: ω₁R₁ = ω₂R₂ ⇒ ω₂ = ω₁R₁/R₂ = ${w1} · ${r1} / ${r2} = <b>${r} rad/s</b> (the cm cancel out)`,
    (z1, z2, r) => `The radius is proportional to the number of teeth: the sprocket, and the wheel with it, makes ${z1} / ${z2} = <b>${r}</b> turns per turn of the pedals`],
  ma_q: [(w0, w, t) => `A wheel goes from ${w0} rad/s to ${w} rad/s in ${t} s. What is its angular acceleration (rad/s²)?`,
    (w0, t) => `A fan spinning at ${w0} rad/s slows down uniformly and stops in ${t} s. How many turns does it make before it stops?`,
    (a, t, R) => `A wheel with a radius of ${R} m starts from rest with α = ${a} rad/s². What is the linear speed (m/s) of its rim after ${t} s?`,
    (rpm, t) => `A centrifuge goes from rest to ${rpm} rpm in ${t} s. What is its angular acceleration (rad/s²)?`],
  ma_s: [(w0, w, t, r) => `α = Δω/Δt = (${w} − ${w0}) / ${t} = <b>${r} rad/s²</b>`,
    (w0, t, al, phi, r) => `α = (0 − ${w0}) / ${t} = −${al} rad/s². Without the time: ω² − ω₀² = 2αΔφ ⇒ Δφ = (0 − ${w0}²) / (2 · (−${al})) = ${phi} rad (the area of the triangle under the ω–t graph, ½ · ${w0} · ${t}). Turns = Δφ/2π = ${phi} / 2π = <b>${r}</b>`,
    (a, t, w, R, r) => `ω = ω₀ + α·t = 0 + ${a} · ${t} = ${w} rad/s; v = ω·R = ${w} · ${R} = <b>${r} m/s</b>`,
    (rpm, w, t, r) => `ω = ${rpm} · 2π/60 = ${w} rad/s; α = Δω/Δt = ${w} / ${t} = <b>${r} rad/s²</b>`],
  ne_q: [(m, F, a) => `You pull ${aN(m)} ${m} kg box (no friction) with a force of ${F} N at ${a}° to the horizontal. What acceleration (m/s²) does it have?`,
    (m, F, a) => `You pull ${aN(m)} ${m} kg box with a force of ${F} N at ${a}° to the horizontal. What is the normal force (N)? (g = 9.8)`,
    (m, f1, f2) => `Two forces, F₁ = ${f1} i N and F₂ = ${f2} j N, act on ${aN(m)} ${m} kg object. What is the magnitude of its acceleration (m/s²)?`,
    (m, a) => `${AN(m)} ${m} kg picture hangs from two identical cords, each at ${a}° to the horizontal. What is the tension (N) in each cord? (g = 9.8)`],
  ne_s: [(F, c, fx, m, r) => `x-axis: F<sub>x</sub> = F·cos α = ${F} · ${c} = ${fx} N. ΣF<sub>x</sub> = m·a ⇒ a = ${fx} / ${m} = <b>${r} m/s²</b>`,
    (m, F, s, p, fy, r) => `There is no vertical acceleration: N + F·sin α − mg = 0 ⇒ N = mg − F·sin α = ${m} · 9.8 − ${F} · ${s} = ${p} − ${fy} = <b>${r} N</b>`,
    (f1, f2, F, m, r) => `ΣF = ${f1} i + ${f2} j N; |ΣF| = √(${f1}² + ${f2}²) = ${F} N; a = |ΣF|/m = ${F} / ${m} = <b>${r} m/s²</b>`,
    (m, s, r) => `Horizontally, the T·cos α components cancel. Vertically: 2T·sin α = mg ⇒ T = ${m} · 9.8 / (2 · ${s}) = <b>${r} N</b>`],
  ro_q: [(m, F, mu) => `You drag ${aN(m)} ${m} kg box with a horizontal force of ${F} N; μ = ${mu}. What acceleration (m/s²) does it have? (g = 9.8)`,
    (a, mu) => `A block slides down ${aN(a)} ${a}° incline with μ = ${mu}. What acceleration (m/s²) does it have? (g = 9.8)`,
    (a) => `A book starts to slide when the board it rests on is tilted to ${a}°. What is μₛ?`,
    (m1, m2, mu) => `${AN(m1)} ${m1} kg block on a table (μ = ${mu}) is connected by a string over a pulley to a hanging ${m2} kg block. What is the acceleration (m/s²) of the system? (g = 9.8)`],
  ro_s: [(m, mu, N, fr, F, r) => `N = mg = ${m} · 9.8 = ${N} N; F<sub>f</sub> = μN = ${mu} · ${N} = ${fr} N. a = (F − F<sub>f</sub>)/m = (${F} − ${fr}) / ${m} = <b>${r} m/s²</b>`,
    (s, mu, c, r) => `Positive down the incline: mg·sin α − μmg·cos α = ma ⇒ a = g(sin α − μ·cos α) = 9.8 · (${s} − ${mu} · ${c}) = <b>${r} m/s²</b>`,
    (a, r) => `On the verge of sliding: mg·sin α = μₛmg·cos α ⇒ μₛ = tan α = tan ${a}° = <b>${r}</b>`,
    (m1, m2, mu, P2, fr, M, r) => `Positive in the direction of motion. Hanging block: ${m2} · 9.8 − T = ${m2}a. Block on the table: T − ${mu} · ${m1} · 9.8 = ${m1}a. Adding the two: ${P2} − ${fr} = ${M}a ⇒ a = <b>${r} m/s²</b>`],
  ci_q: [(mu, R) => `What is the maximum speed (m/s) at which a car can take a flat curve with a radius of ${R} m if μₛ = ${mu}? (g = 9.8)`,
    (R, a) => `At what speed (m/s) must a car take a curve with a radius of ${R} m, banked at ${a}°, so that it does not depend on friction? (g = 9.8)`,
    (R) => `What minimum speed (m/s) does a roller coaster car need at the top of a loop with a radius of ${R} m? (g = 9.8)`,
    (m, L, f) => `${AN(m)} ${m} kg stone tied to ${aN(L)} ${L} m string spins at ${f} ${f === 1 ? "revolution" : "revolutions"} per second (in a horizontal plane, ignoring its weight). What is the tension (N) in the string?`],
  ci_s: [(mu, R, r) => `Sideways friction is the force toward the center: μₛmg = mv²/R ⇒ v = √(μₛgR) = √(${mu} · 9.8 · ${R}) = <b>${r} m/s</b>`,
    (R, a, t, r) => `N·cos θ = mg and N·sin θ = mv²/R; dividing, tan θ = v²/(gR) ⇒ v = √(gR·tan θ) = √(9.8 · ${R} · tan ${a}°) = √(9.8 · ${R} · ${t}) = <b>${r} m/s</b>`,
    (R, r) => `At the top, at the minimum speed the normal force is zero: mg = mv²/R ⇒ v = √(gR) = √(9.8 · ${R}) = <b>${r} m/s</b>`,
    (f, w, m, L, r) => `ω = 2πf = 2π · ${f} = ${w} rad/s. The tension is the force toward the center: T = mω²L = ${m} · ${w}² · ${L} = <b>${r} N</b>`],
  ho2_q: [(L0, L, m) => `${AN(L0)} ${L0} cm spring stretches to ${L} cm when ${aN(m)} ${m} g mass hangs from it. What is its spring constant k (N/m)? (g = 9.8)`,
    (k, m, L0) => `A spring has k = ${k} N/m and a natural length of ${L0} cm. How long (cm) will it be when ${aN(m)} ${m} kg mass hangs from it? (g = 9.8)`,
    (k1, k2) => `Two springs of ${k1} N/m and ${k2} N/m are connected in series. What is the equivalent spring constant (N/m)?`,
    (k1, k2) => `Two springs of ${k1} N/m and ${k2} N/m are connected in parallel. What is the equivalent spring constant (N/m)?`],
  ho2_s: [(L0, L, x, xm, m, F, r) => `Stretch from the natural length: x = ${L} − ${L0} = ${x} cm = ${xm} m. At equilibrium, kx = mg = ${m} · 9.8 = ${F} N ⇒ k = ${F} / ${xm} = <b>${r} N/m</b>`,
    (m, k, x, xc, L0, r) => `At equilibrium kx = mg ⇒ x = ${m} · 9.8 / ${k} = ${x} m = ${xc} cm. L = L₀ + x = ${L0} + ${xc} = <b>${r} cm</b>`,
    (k1, k2, r) => `In series: 1/k = 1/k₁ + 1/k₂ ⇒ k = k₁k₂/(k₁ + k₂) = ${k1} · ${k2} / (${k1} + ${k2}) = <b>${r} N/m</b>`,
    (k1, k2, r) => `In parallel: k = k₁ + k₂ = ${k1} + ${k2} = <b>${r} N/m</b>`],
  im_q: [(m, v, t) => `${AN(m)} ${m} kg ball, initially at rest, leaves at ${v} m/s after a hit that lasts ${t} s. What average force (N) acts on it?`,
    (m, v1, v2) => `${AN(m)} ${m} kg ball hits a wall at ${v1} m/s and bounces back at ${v2} m/s. What is the magnitude of its change in momentum (kg·m/s)?`,
    (F, t, m) => `A force of ${F} N acts for ${t} s on ${aN(m)} ${m} kg object at rest. At what speed (m/s) does the object move off?`,
    (m, v, t) => `${AN(m)} ${m} kg passenger moving at ${v} m/s is brought to a stop in ${t} s by the airbag. What average force (N) does the passenger experience?`],
  im_s: [(m, v, p, t, r) => `Δp = m·v − 0 = ${m} · ${v} = ${p} kg·m/s; F = Δp/Δt = ${p} / ${t} = <b>${r} N</b>`,
    (m, v1, v2, r) => `Positive toward the wall: it arrives at +${v1} m/s and leaves at −${v2} m/s. Δp = m·v₂ − m·v₁ = ${m} · (−${v2}) − ${m} · ${v1} = −${r} kg·m/s; its magnitude is <b>${r} kg·m/s</b>`,
    (F, t, I, m, r) => `J = F·Δt = ${F} · ${t} = ${I} N·s = Δp. It starts from rest: v = Δp/m = ${I} / ${m} = <b>${r} m/s</b>`,
    (m, v, p, t, r) => `It goes from ${v} m/s to 0: |Δp| = m·v = ${m} · ${v} = ${p} kg·m/s; F = |Δp|/Δt = ${p} / ${t} = <b>${r} N</b>`],
  cp_q: [(m1, m2, v1) => `Two skaters of ${m1} kg and ${m2} kg, at rest, push off each other. The first one moves off at ${v1} m/s. Taking the first skater's direction as positive, what is the velocity (m/s, with its sign) of the second?`,
    (M, m, v) => `${AN(M)} ${M} kg cannon at rest fires ${aN(m)} ${m} kg projectile at ${v} m/s. Taking the projectile's direction as positive, what is the cannon's recoil velocity (m/s, with its sign)?`,
    (m1, v1, m2) => `${AN(m1)} ${m1} kg person running at ${v1} m/s jumps onto ${aN(m2)} ${m2} kg cart at rest. At what speed (m/s) do they move together?`,
    (m1, v1, m2) => `${AN(m1)} ${m1} kg railroad car moving at ${v1} m/s couples with ${aN(m2)} ${m2} kg railroad car at rest. At what speed (m/s) do they move together?`],
  cp_s: [(m1, v1, m2, p, r) => `Before, the total momentum is 0. After: 0 = m₁v₁ + m₂v₂ = ${m1} · ${v1} + ${m2} · v₂ ⇒ v₂ = −${p} / ${m2} = <b>${r} m/s</b> (the minus sign: it moves in the opposite direction)`,
    (M, m, v, p, r) => `Before, the total momentum is 0. After: 0 = m·v + M·V = ${m} · ${v} + ${M} · V ⇒ V = −${p} / ${M} = <b>${r} m/s</b> (it recoils)`,
    (m1, v1, m2, p, M, r) => `Before: ${m1} · ${v1} = ${p} kg·m/s (the cart, at rest, adds nothing). After, together: (${m1} + ${m2})·v = ${p} ⇒ v = ${p} / ${M} = <b>${r} m/s</b>`,
    (m1, v1, m2, p, M, r) => `Before: ${m1} · ${v1} = ${p} kg·m/s. After, coupled: (${m1} + ${m2})·v = ${p} ⇒ v = ${p} / ${M} = <b>${r} m/s</b>`],
  ch_q: [(m1, v1, m2) => `${AN(m1)} ${m1} kg car moving at ${v1} m/s hits ${aN(m2)} ${m2} kg car at rest, and they stick together. How much kinetic energy (J) is lost?`,
    (m1, v1, m2) => `${AN(m1)} ${m1} kg ball moving at ${v1} m/s collides elastically with ${aN(m2)} ${m2} kg ball at rest. At what speed (m/s) does the second ball move off?`,
    (m, M, h) => `${AN(m)} ${m} g bullet embeds itself in ${aN(M)} ${M} kg hanging block, which rises ${h} cm. How fast (m/s) was the bullet moving? (g = 9.8)`],
  ch_s: [(m1, v1, m2, v, e1, M, e2, r) => `Momentum: ${m1} · ${v1} = (${m1} + ${m2})·v' ⇒ v' = ${v} m/s. K before = ½ · ${m1} · ${v1}² = ${e1} J; after = ½ · ${M} · ${v}² = ${e2} J. Energy lost ≈ <b>${r} J</b>`,
    (m1, v1, m2, r) => `Elastic collision with the second ball at rest: v₂' = 2m₁v₁/(m₁ + m₂) = 2 · ${m1} · ${v1} / (${m1} + ${m2}) = <b>${r} m/s</b>`,
    (h, V, m, M, r) => `The rise (energy is conserved): V = √(2gh) = √(2 · 9.8 · ${h}) = ${V} m/s. The collision (momentum is conserved): m·v = (m + M)·V ⇒ v = (${m} + ${M}) · ${V} / ${m} = <b>${r} m/s</b>`],
  mo_q: [(F, d) => `You apply a force of ${F} N perpendicularly, ${d} m from the axis of rotation. What torque (N·m) do you produce?`,
    (F, d, a) => `You apply a force of ${F} N, ${d} m from the axis, at ${a}° to the bar. What torque (N·m) do you produce?`,
    (M, d) => `What force (N) must be applied perpendicularly, ${d} m from the axis, to produce a torque of ${M} N·m?`,
    (F, d) => `You turn a steering wheel ${d} m in diameter by applying ${F} N with each hand in opposite directions. What torque (N·m) do you exert?`],
  mo_s: [(F, d, r) => `Perpendicular: the lever arm is the distance to the axis. τ = F·d = ${F} · ${d} = <b>${r} N·m</b>`,
    (F, rr, a, s, br, r) => `τ = F·r·sin θ = ${F} · ${rr} · sin ${a}° = ${F} · ${rr} · ${s} = <b>${r} N·m</b> (the lever arm is d = r·sin θ = ${br} m)`,
    (M, d, r) => `τ = F·d ⇒ F = τ/d = ${M} / ${d} = <b>${r} N</b>`,
    (F, d, r) => `A couple: τ = F·d, where d is the distance between the two forces (the diameter). τ = ${F} · ${d} = <b>${r} N·m</b>`],
  pl_q: [(m1, d1, m2) => `On a seesaw, ${aN(m1)} ${m1} kg child sits ${d1} m from the pivot. How far (m) from the pivot must ${aN(m2)} ${m2} kg adult sit on the other side?`,
    (R, dR, dF) => `A wheelbarrow carries a load of ${R} N at ${dR} m from the wheel; your hands are ${dF} m from the wheel. What force (N) do you have to apply?`,
    (L, P, W, d) => `${AN(L)} ${L} m plank weighing ${P} N rests on supports at its ends, A and B. ${AN(W)} ${W} N person stands ${d} m from A. What force (N) does support B exert?`],
  pl_s: [(m1, d1, m2, r) => `Torques about the pivot: ${m1} · g · ${d1} = ${m2} · g · d (g cancels out) ⇒ d = ${m1} · ${d1} / ${m2} = <b>${r} m</b>`,
    (R, dR, dF, r) => `Torques about the wheel: F<sub>e</sub> · ${dF} = ${R} · ${dR} ⇒ F<sub>e</sub> = ${R} · ${dR} / ${dF} = <b>${r} N</b>`,
    (L, P, Pp, d, L2, sum, r) => `Torques about A (so R<sub>A</sub> drops out): R<sub>B</sub> · ${L} = ${Pp} · ${d} + ${P} · ${L2} = ${sum} ⇒ R<sub>B</sub> = ${sum} / ${L} = <b>${r} N</b>`],
  tr_q: [(F, dr) => `A force F = ${F} N moves an object through a displacement Δr = ${dr} m. How much work (J) does it do?`,
    (k, x) => `How much work (J) is needed to stretch a spring with k = ${k} N/m by ${x} m?`,
    (F, v) => `A car moves at ${v} m/s against a resistance of ${F} N. What power (W) does the engine deliver?`,
    (F, d1, d2) => `A force of ${F} N acts over ${d1} m and then decreases linearly to 0 over ${d2} m. How much work (J) does it do?`],
  tr_s: [(fx, fy, dx, dy, a, b, r) => `W = F·Δr = F<sub>x</sub>Δx + F<sub>y</sub>Δy = ${pn(fx)} · ${pn(dx)} + ${pn(fy)} · ${pn(dy)} = ${sn(a)} + ${pn(b)} = <b>${r} J</b>`,
    (k, x, r) => `W = ½kx² = ½ · ${k} · ${x}² = <b>${r} J</b>`,
    (F, v, r) => `At constant velocity, the engine pushes with a force equal to the resistance: P = F·v = ${F} · ${v} = <b>${r} W</b>`,
    (F, d1, d2, a, b, r) => `Area under the F–x graph: rectangle ${F} · ${d1} = ${a} J; triangle ½ · ${d2} · ${F} = ${b} J. Total: <b>${r} J</b>`],
  co_q: [(h1, h2) => `A roller coaster car starts from rest at a height of ${h1} m. How fast (m/s) is it moving at a height of ${h2} m, with no friction? (g = 9.8)`,
    (L) => `${AN(L)} ${L} m pendulum is released from the horizontal position. How fast (m/s) is it moving at its lowest point? (g = 9.8)`,
    (k, x, m) => `${AN(m)} ${m} kg block compresses a spring with k = ${k} N/m by ${x} m. When it is released, at what speed (m/s) does the block leave the spring? (no friction)`,
    (R) => `From what minimum height (m) must a roller coaster car be released to make it over the top of a loop with a radius of ${R} m? (no friction)`],
  co_s: [(h1, h2, dh, r) => `With no friction, E<sub>A</sub> = E<sub>B</sub>: mg·${h1} = mg·${h2} + ½mv² (m cancels out) ⇒ v = √(2g(h₁ − h₂)) = √(2 · 9.8 · ${dh}) = <b>${r} m/s</b>`,
    (L, r) => `From the horizontal position it drops a height h = L = ${L} m: mgL = ½mv² ⇒ v = √(2gL) = √(2 · 9.8 · ${L}) = <b>${r} m/s</b>`,
    (k, x, e, m, r) => `½kx² = ½ · ${k} · ${x}² = ${e} J, which becomes kinetic energy: ½mv² = ${e} ⇒ v = √(2 · ${e} / ${m}) = <b>${r} m/s</b>`,
    (R, R2, R5, r) => `At the top (height 2R = ${R2} m), the minimum speed satisfies v² = gR. Energy at the start = energy at the top: mgh = mg · ${R2} + ½m·g·${R} ⇒ h = ${R2} + ${R5} = <b>${r} m</b> (2.5R)`],
  ba_q: [(m, h, v) => `${AN(m)} ${m} kg skier starts from rest, descends a vertical drop of ${h} m, and reaches ${v} m/s. How much energy (J) was lost to friction? (g = 9.8)`,
    (m, v, F) => `${AN(m)} ${m} kg car moving at ${v} m/s brakes with a force of ${F} N. In what distance (m) does it stop?`,
    (m, L, a, mu) => `${AN(m)} ${m} kg block starts from rest and slides down ${aN(L)} ${L} m incline at ${a}° with μ = ${mu}. How fast (m/s) is it moving at the bottom? (g = 9.8)`,
    (m, h, t, P) => `A crane lifts ${m} kg to a height of ${h} m in ${t} s, using ${P} W of power. What is its efficiency (%)? (g = 9.8)`],
  ba_s: [(m, h, v, ep, ec, r) => `At the top: U<sub>g</sub> = mgh = ${m} · 9.8 · ${h} = ${ep} J. At the bottom: K = ½mv² = ½ · ${m} · ${v}² = ${ec} J. Lost: ${ep} − ${ec} = <b>${r} J</b>`,
    (m, v, F, ec, r) => `Work–energy theorem: −F·d = 0 − ½mv² ⇒ d = ½ · ${m} · ${v}² / ${F} = ${ec} / ${F} = <b>${r} m</b>`,
    (L, s, h, m, ep, mu, c, wr, ec, r) => `h = L·sin α = ${L} · ${s} = ${h} m; U<sub>g</sub> = ${m} · 9.8 · ${h} = ${ep} J. W<sub>fric</sub> = −μ·mg·cos α·L = −${mu} · ${m} · 9.8 · ${c} · ${L} = −${wr} J. K = ${ep} − ${wr} = ${ec} J ⇒ v = √(2 · ${ec} / ${m}) = <b>${r} m/s</b>`,
    (m, h, u, P, t, c, r) => `Useful: mgh = ${m} · 9.8 · ${h} = ${u} J. Input: P·t = ${P} · ${t} = ${c} J. η = ${u} / ${c} · 100% = <b>${r}%</b>`],
  ca_q: [(m1, t1, m2, t2) => `You mix ${m1} g of water at ${t1} °C with ${m2} g of water at ${t2} °C. What is the equilibrium temperature (°C)?`,
    (m, t1, mw, t2, te) => `${AN(m)} ${m} g piece of metal at ${t1} °C is dropped into ${mw} g of water at ${t2} °C, and the equilibrium temperature is ${te} °C. What is the specific heat of the metal (J/(kg·K))? (c<sub>water</sub> = 4,180)`,
    (L0, dT) => `${AN(L0)} ${L0} m steel rail is heated by ${dT} °C. How much longer (mm) does it get? (α = 1.2 × 10⁻⁵ K⁻¹)`,
    (m, t) => `How much ice (kg) at 0 °C is needed to cool ${m} kg of water from ${t} °C to 0 °C? (L<sub>f</sub> = 334,000 J/kg)`],
  ca_s: [(m1, t1, m2, t2, s, M, r) => `ΣQ = 0: ${m1}·(T<sub>f</sub> − ${t1}) + ${m2}·(T<sub>f</sub> − ${t2}) = 0 (the specific heat, the same for both, cancels out). Removing the parentheses: ${M}·T<sub>f</sub> = ${m1} · ${t1} + ${m2} · ${t2} = ${s} ⇒ T<sub>f</sub> = ${s} / ${M} = <b>${r} °C</b>`,
    (mw, te, q, m, dt, r) => `The water absorbs Q = m·c·ΔT = ${mw} · 4,180 · (${te} − 20) = ${q} J. The metal releases the same amount: ${m} · c · (100 − ${te}) = ${q} ⇒ c = ${q} / (${m} · ${dt}) = <b>${r} J/(kg·K)</b>`,
    (L0, dT, m, r) => `ΔL = α·L₀·ΔT = 1.2 × 10⁻⁵ · ${L0} · ${dT} = ${m} m = <b>${r} mm</b>`,
    (m, t, q, r) => `The water releases Q = m·c·ΔT = ${m} · 4,180 · ${t} = ${q} J. That heat melts the ice: Q = m<sub>h</sub>·L<sub>f</sub> ⇒ m<sub>h</sub> = ${q} / 334,000 = <b>${r} kg</b>`],
  pp_q: [(Q, P, v1, v2) => `A gas absorbs ${Q} J of heat and expands at a constant pressure of ${P} Pa from ${v1} L to ${v2} L. What is ΔU (J)?`,
    (Q) => `A gas in a rigid container absorbs ${Q} J of heat. What is ΔU (J)?`,
    (P, v1, v2, Q) => `A gas is compressed at a constant pressure of ${P} Pa from ${v1} L to ${v2} L and releases ${Q} J of heat. What is ΔU (J)?`,
    (W) => `In an adiabatic compression, ${W} J of work is done on a gas. What is ΔU (J)?`],
  pp_s: [(Q, P, v1, v2, dv, W, r) => `It absorbs heat: Q = +${Q} J. It expands: ΔV = ${v2} − ${v1} = ${dv} L = ${dv} × 10⁻³ m³; W = −P·ΔV = −${P} · ${dv} × 10⁻³ = ${W} J. ΔU = Q + W = ${Q} + (${W}) = <b>${r} J</b>`,
    (r) => `Rigid container (isochoric): ΔV = 0, so W = 0 and ΔU = Q = <b>${r} J</b>`,
    (P, v1, v2, dv, W, Q, r) => `It is compressed: ΔV = ${v2} − ${v1} = −${dv} L = −${dv} × 10⁻³ m³; W = −P·ΔV = −${P} · (−${dv} × 10⁻³) = +${W} J. It releases heat: Q = −${Q} J. ΔU = Q + W = −${Q} + ${W} = <b>${r} J</b>`,
    (r) => `Adiabatic: Q = 0. The work is done on the gas, W = +${r} J. ΔU = Q + W = <b>${r} J</b>`],
  mq_q: [(tc, tf) => `What is the maximum efficiency (%) of a heat engine operating between ${tc} °C and ${tf} °C?`,
    (qc, qf) => `An engine takes in ${qc} J per cycle and releases ${qf} J. What is its efficiency (%)?`,
    (qf, w) => `A refrigerator removes ${qf} J from its interior for every ${w} J of electrical energy. What is its COP?`,
    (cop, w) => `A heat pump with COP = ${cop} uses ${w} J. How much heat (J) does it deliver to the house?`],
  mq_s: [(tc, tf, Tc, Tf, r) => `In kelvins: T<sub>H</sub> = ${tc} + 273 = ${Tc} K; T<sub>C</sub> = ${tf} + 273 = ${Tf} K. η = 1 − T<sub>C</sub>/T<sub>H</sub> = 1 − ${Tf}/${Tc} = <b>${r}%</b>`,
    (qc, qf, w, r) => `W = Q<sub>H</sub> − Q<sub>C</sub> = ${qc} − ${qf} = ${w} J; η = W/Q<sub>H</sub> = ${w} / ${qc} · 100% = <b>${r}%</b>`,
    (qf, w, r) => `COP = Q<sub>C</sub>/W = ${qf} / ${w} = <b>${r}</b>`,
    (cop, w, r) => `Q<sub>H</sub> = COP · W = ${cop} · ${w} = <b>${r} J</b>`],
});

/* ── Multistep types (round M): appended to the end of each list, in the order of the indices in gen/fis11.js ── */
// Multiples of π: 0.5 → "π/2", 1.5 → "3π/2", 0.75 → "3π/4"
const pi = x => { for (const d of [1, 2, 4]) { const n = Math.round(x * d); if (Math.abs(x * d - n) < 1e-9) { if (!n) return "0"; const t = (n === 1 ? "" : n) + "π"; return d === 1 ? t : `${t}/${d}`; } } return nf(x) + "π"; };
const yLin = (b, ds) => (ds === "+ 0" ? `${k1(b)}t j` : `(${k1(b)}t ${ds}) j`);
const tx = a => (a === 1 ? "x" : `x/${a}`);
const dsx = ds => (ds === "+ 0" ? "" : ` ${ds}`);
// Simplified fraction n/d as a coefficient: 2/4 → "(1/2)", 4/4 → "" (it is 1), 8/4 → "2"
const gcd = (x, y) => (y ? gcd(y, x % y) : x);
const fr2 = (n, d) => { const m = gcd(n, d), p = n / m, q = d / m; return q === 1 ? k1(p) : `(${p}/${q})`; };
Object.assign(S, {
  pi,
  dondePi: red => ({ 0: " (to the right of the center)", 0.5: " (at the top)", 1: " (to the left)", 1.5: " (at the bottom)" })[red] || "",
  tray: ["A straight line", "A parabola", "A circle"],
  gr_f: ["Displacement (m)", "Distance traveled (m)"],
  gr_q4: (v0, t) => `A ball is thrown straight up at ${v0} m/s (g = 10 m/s²). Using the v–t graph, find its displacement and the distance it travels (m) in the first ${t} s.`,
  gr_s4: (v0, ts, t, up, tb, vt, dn, dx, dist) => `The v–t graph is a straight line that starts at ${v0} m/s with a slope of −10 and crosses the axis at t = ${v0}/10 = ${ts} s (the highest point). Going up: triangle ½ · ${ts} · ${v0} = ${up} m, above the axis. Coming down: in ${tb} s it reaches −${vt} m/s; triangle ½ · ${tb} · ${vt} = ${dn} m, below the axis. Displacement = ${up} − ${dn} = <b>${dx} m</b>; distance = ${up} + ${dn} = <b>${dist} m</b>`,
  gr_q5: (x0, v0, a, t) => `An object is at x₀ = ${x0} m ${v0 ? `with v₀ = ${v0} m/s` : "at rest"} and accelerates at ${a} m/s² for ${t} s. Using the areas under the a–t and v–t graphs, what is its final position (m)?`,
  gr_s5: (x0, v0, a, t, dv, v, dx, r) => `Area under a–t: ${a} · ${t} = ${dv} m/s, so its final velocity is v = ${v0} + ${dv} = ${v} m/s. Area under v–t (${v0 ? "trapezoid" : "triangle"}): (${v0} + ${v}) / 2 · ${t} = ${dx} m. x = x₀ + Δx = ${x0} + ${dx} = <b>${r} m</b>`,
});
S.ve_q.push(
  (a, c, b, d) => `${POS}${c ? `(${k1(a)}t + ${k1(c)}t²) i` : `${k1(a)}t i`} + ${d === "+ 0" ? `${k1(b)}t² j` : `(${k1(b)}t² ${d}) j`} (SI units). What is the magnitude of its acceleration (m/s²)?`,
  (a, b, d, t) => `${POS}${rt(a, b, d)} (SI units). What angle (°) does its velocity make with the x-axis at t = ${t} s?`,
  (kind, a, b, d, R) => `${POS}${kind === 2 ? `${R} cos t i + ${R} sin t j` : `${k1(a)}t i + ${kind === 0 ? yLin(b, d) : (d === "+ 0" ? `${k1(b)}t² j` : `(${k1(b)}t² ${d}) j`)}`} (SI units). What is the shape of its path?`);
S.ve_s.push(
  (a, c, b, d0, ax, ay, va, r) => `${c ? `x = ${k1(a)}t + ½·${ax}·t² describes motion with constant acceleration: a<sub>x</sub> = ${ax} m/s²` : `x = ${k1(a)}t describes motion at constant velocity: a<sub>x</sub> = 0`}. y = ${mrua(d0, ay)} describes motion with constant acceleration: a<sub>y</sub> = ${ay} m/s². a = ${va} m/s² (constant); |a| = √(${ax}² + ${ay}²) = <b>${r} m/s²</b>`,
  (a, a2, d0, t, vy, tg, r) => `x = ${k1(a)}t describes motion at constant velocity: v<sub>x</sub> = ${a} m/s. y = ${mrua(d0, a2)} describes motion with constant acceleration: v<sub>y</sub> = ${a2}t = ${a2} · ${t} = ${vy} m/s. tan α = v<sub>y</sub>/v<sub>x</sub> = ${vy} / ${a} = ${tg} ⇒ α = arctan ${tg} = <b>${r}°</b>`,
  (kind, a, b, ds, R) => kind === 2 ? `x² + y² = ${R}²·cos² t + ${R}²·sin² t = ${R}²·(cos² t + sin² t) = ${R * R}: the path is a <b>circle</b> with a radius of ${R} m, centered at the origin`
    : kind === 0 ? `From x = ${k1(a)}t, t = ${tx(a)}; substituting, y = ${b === 1 ? "" : `${b}·`}${tx(a)}${dsx(ds)}: y is a first-degree function of x, so the path is a <b>straight line</b>`
    : `From x = ${k1(a)}t, t = ${tx(a)}; substituting, y = ${a === 1 ? `${k1(b)}x²${dsx(ds)}` : `${b === 1 ? "" : `${b}·`}(x/${a})²${dsx(ds)} = ${fr2(b, a * a)}x²${dsx(ds)}`}: x appears squared, so the path is a <b>parabola</b>`);
S.it_q.push(
  (v, R, at) => `A car goes around a curve with a radius of ${R} m at ${v} m/s while braking at a rate of ${at} m/s². What is the magnitude of its total acceleration (m/s²)?`,
  (v, R, at, frena) => `A car goes around a curve with a radius of ${R} m at ${v} m/s while ${frena ? "braking" : "speeding up"} at a rate of ${at} m/s². What angle (°) does its acceleration make with the tangent to the curve?`);
S.it_s.push(
  (v, R, an, at, r) => `It is braking: a<sub>t</sub> = −${at} m/s². a<sub>n</sub> = v²/R = ${v}² / ${R} = ${an} m/s². The two are perpendicular: |a| = √((−${at})² + ${an}²) = <b>${r} m/s²</b> (squaring removes the sign)`,
  (v, R, an, at, tg, r, frena) => `a<sub>n</sub> = v²/R = ${v}² / ${R} = ${an} m/s²; |a<sub>t</sub>| = ${at} m/s². tan φ = a<sub>n</sub>/|a<sub>t</sub>| = ${an} / ${at} = ${tg} ⇒ φ = <b>${r}°</b>, pointing toward the inside of the curve and ${frena ? "backward (it is braking)" : "forward (it is speeding up)"}`);
S.re_q.push(
  (vb, vr) => `A boat moves at ${vb} m/s relative to the water, and the river flows at ${vr} m/s. At what angle (°) from the perpendicular to the bank must it head upstream to land directly across?`,
  (d, vb, vr) => `A boat moves at ${vb} m/s relative to the water on a river ${d} m wide that flows at ${vr} m/s. If it heads upstream to land directly across, how long (s) does it take to cross?`,
  (vl, vc) => `Rain falls vertically at ${vl} m/s and a car moves at ${vc} m/s. What angle (°) from the vertical do the raindrops make, as seen by the driver?`);
S.re_s.push(
  (vb, vr, s, r) => `The part of the boat's velocity along the river must cancel the current: v<sub>b</sub>·sin θ = v<sub>r</sub> ⇒ sin θ = ${vr} / ${vb} = ${s} ⇒ θ = <b>${r}°</b>`,
  (d, vb, vr, s, th, vu, r) => `So that it does not drift: sin θ = v<sub>r</sub>/v<sub>b</sub> = ${vr} / ${vb} = ${s} ⇒ θ = ${th}°. Only the part v<sub>b</sub>·cos θ = ${vb} · cos ${th}° = ${vu} m/s carries it across. t = ${d} / ${vu} = <b>${r} s</b>`,
  (vl, vc, tg, r) => `Relative to the car, the rain falls at ${vl} m/s and also moves backward at ${vc} m/s: tan α = ${vc} / ${vl} = ${tg} ⇒ α = <b>${r}°</b> from the vertical`);
S.pa_q.push(
  (v, a, t) => `A projectile is launched at ${v} m/s at an angle of ${a}° to the ground. How high (m) is it after ${t} s? (g = 9.8)`,
  (v, a, d) => `A ball is kicked at ${v} m/s at an angle of ${a}° to the ground. How high (m) is it when it has traveled ${d} m horizontally? (g = 9.8)`,
  (v, a, h0) => `From a height of ${h0} m, a stone is thrown at ${v} m/s at an angle of ${a}° above the horizontal. How far (m) away horizontally does it land? (g = 9.8)`);
S.pa_s.push(
  (v, a, s, vy, t, p1, p2, r) => `v<sub>0y</sub> = ${v} · sin ${a}° = ${v} · ${s} = ${vy} m/s. y = v<sub>0y</sub>·t − ½gt² = ${vy} · ${t} − 4.9 · ${t}² = ${p1} − ${p2} = <b>${r} m</b>`,
  (v, a, c, s, vx, vy, d, t, p1, p2, r) => `v<sub>0x</sub> = ${v} · cos ${a}° = ${v} · ${c} = ${vx} m/s; v<sub>0y</sub> = ${v} · sin ${a}° = ${v} · ${s} = ${vy} m/s. Condition x = ${d}: t = ${d} / ${vx} = ${t} s. At that instant y = ${vy} · ${t} − 4.9 · ${t}² = ${p1} − ${p2} = <b>${r} m</b>`,
  (v, a, h0, vx, vy, disc, t, tn, r) => `v<sub>0x</sub> = ${v} · cos ${a}° = ${vx} m/s; v<sub>0y</sub> = ${v} · sin ${a}° = ${vy} m/s. It reaches the ground when y = 0: 0 = ${h0} + ${vy}t − 4.9t², that is, 4.9t² − ${vy}t − ${h0} = 0. t = (${vy} ± √(${vy}² + 4 · 4.9 · ${h0})) / 9.8 = (${vy} ± ${disc}) / 9.8; the negative root (${tn} s) is rejected: t = ${t} s. x = ${vx} · ${t} = <b>${r} m</b>`);
S.mc_q.push(
  (p0, w, t) => `A point starts at φ₀ = ${p0} rad and rotates at ω = ${w} rad/s. How many turns has it made after ${t} s?`,
  (p0, w, t) => `A point starts at φ₀ = ${p0} rad and rotates at ω = ${w} rad/s (angles measured counterclockwise from the positive x-axis). What angle (rad, between 0 and 2π) gives its position after ${t} s?`);
S.mc_s.push(
  (w, t, dphi, turns) => `Angle turned: Δφ = ω·t = ${w} · ${t} = ${dphi} rad. Turns = Δφ/2π = <b>${turns}</b> (φ₀ does not count: it only tells where the point starts)`,
  (p0, w, t, phi, n, red, r, donde) => `φ = φ₀ + ω·t = ${p0} + ${w} · ${t} = ${phi} rad. ${n ? `Remove ${n} full turn${n > 1 ? "s" : ""} (2π each): ` : "It is already between 0 and 2π: "}${red === "0" ? "φ = <b>0 rad</b>" : `φ = ${red} rad ≈ <b>${r} rad</b>`}${donde}`);
S.ma_q.push(
  (al, R, t) => `A centrifuge starts from rest with α = ${al} rad/s². What is the total acceleration (m/s²) of a point ${R} m from the axis after ${t} s?`,
  (v, t, R) => `A car goes from 0 to ${v} m/s in ${t} s on wheels with a radius of ${R} m that roll without slipping. What is the angular acceleration (rad/s²) of the wheels?`);
S.ma_s.push(
  (al, t, w, R, at, an, r) => `ω = α·t = ${al} · ${t} = ${w} rad/s. a<sub>t</sub> = α·R = ${al} · ${R} = ${at} m/s²; a<sub>n</sub> = ω²·R = ${w}² · ${R} = ${an} m/s². |a| = √(${at}² + ${an}²) = <b>${r} m/s²</b>`,
  (v, t, a, R, r) => `Acceleration of the car: a = Δv/Δt = ${v} / ${t} = ${a} m/s². Rolling without slipping: a = α·R ⇒ α = a/R = ${a} / ${R} = <b>${r} rad/s²</b>`);
S.ne_q.push(
  (m, a, sube) => `${AN(m)} ${m} kg person stands on a bathroom scale in an elevator that starts moving ${sube ? "up" : "down"} with an acceleration of ${a} m/s². What force (N) does the scale read? (g = 9.8)`,
  (m, a) => `${AN(m)} ${m} kg block slides down a frictionless ${a}° incline. What acceleration (m/s²) does it have? (g = 9.8)`,
  (P, a1, a2) => `${AN(P)} ${P} N lamp hangs from two cords that make angles of ${a1}° and ${a2}° with the ceiling. What is the tension (N) in the ${a1}° cord?`);
S.ne_s.push(
  (m, a, sube, r) => sube ? `Positive upward; the acceleration points up: N − mg = m·a ⇒ N = m(g + a) = ${m} · (9.8 + ${a}) = <b>${r} N</b> (more than the person's weight)`
    : `Positive upward; the acceleration points down (−${a} m/s²): N − mg = m·(−a) ⇒ N = m(g − a) = ${m} · (9.8 − ${a}) = <b>${r} N</b> (less than the person's weight)`,
  (a, s, r) => `Take axes parallel and perpendicular to the incline. Along the incline only mg·sin α acts: mg·sin α = m·a ⇒ a = g·sin α = 9.8 · sin ${a}° = 9.8 · ${s} = <b>${r} m/s²</b> (the mass cancels out)`,
  (a1, a2, c1, c2, q, s1, s2, P, den, r) => `The cords are not symmetric, so both axes are needed. In x: T₁·cos ${a1}° = T₂·cos ${a2}° ⇒ T₂ = T₁ · ${c1} / ${c2} = ${q}·T₁. In y: T₁·sin ${a1}° + T₂·sin ${a2}° = ${P} ⇒ T₁·(${s1} + ${q} · ${s2}) = ${P} ⇒ T₁ = ${P} / ${den} = <b>${r} N</b>`);
S.ro_q.push(
  (m, F, me, md) => `You push ${aN(m)} ${m} kg box with a horizontal force of ${F} N; μₛ = ${me} and μ<sub>k</sub> = ${md}. What acceleration (m/s²) does it have? (enter 0 if it does not move; g = 9.8)`,
  (v0, a, mu) => `A block is launched at ${v0} m/s up ${aN(a)} ${a}° incline with μ = ${mu}. How far (m) does it travel before it stops? (g = 9.8)`,
  (m1, a, mu, m2) => `${AN(m1)} ${m1} kg block on ${aN(a)} ${a}° incline (μ = ${mu}) is connected by a string, which passes over a pulley at the top of the incline, to a hanging ${m2} kg block. What is the acceleration (m/s²) of the system? (g = 9.8)`,
  (m, a, me) => `${AN(m)} ${m} kg block is at rest on ${aN(a)} ${a}° incline, with μₛ = ${me}. What is the friction force (N)? (g = 9.8)`);
S.ro_s.push(
  (m, N, me, Fe, F, moves, md, Fd, r) => `N = mg = ${m} · 9.8 = ${N} N. Maximum static friction: μₛN = ${me} · ${N} = ${Fe} N. ` + (moves
    ? `${F} N &gt; ${Fe} N: it moves, and from then on kinetic friction acts, μ<sub>k</sub>N = ${md} · ${N} = ${Fd} N. a = (${F} − ${Fd}) / ${m} = <b>${r} m/s²</b>`
    : `${F} N &lt; ${Fe} N: <b>it does not move</b> (a = 0). The friction force is ${F} N, exactly what is needed, not ${Fe} N`),
  (s, mu, c, ac, v0, r) => `On the way up, the component of the weight (mg·sin α) and friction (μmg·cos α) both point down the incline. Positive up the incline: a = −g(sin α + μ·cos α) = −9.8 · (${s} + ${mu} · ${c}) = −${ac} m/s². It stops when v = 0: 0 − ${v0}² = 2 · (−${ac}) · d ⇒ d = <b>${r} m</b>`,
  (m1, m2, a, mu, P2, Px, fr, M, net, r) => `The ${m2} kg block goes down (positive downward): ${m2} · 9.8 − T = ${m2}a. The block on the incline goes up (positive up the incline): T − ${m1} · 9.8 · sin ${a}° − ${mu} · ${m1} · 9.8 · cos ${a}° = ${m1}a. Adding the two, T cancels out: ${P2} − ${Px} − ${fr} = ${M}a ⇒ ${net} = ${M}a ⇒ a = <b>${r} m/s²</b>`,
  (a, tg, me, m, s, r, max) => `tan ${a}° = ${tg} &lt; μₛ = ${me}: it does not slide. Static friction is just what is needed to hold the block: F<sub>f</sub> = mg·sin α = ${m} · 9.8 · ${s} = <b>${r} N</b> (not the maximum, μₛmg·cos α = ${max} N)`);
S.ci_q.push(
  (m, R, v) => `${AN(m)} ${m} kg person passes through the lowest point of a loop with a radius of ${R} m at ${v} m/s. What force (N) does the seat exert on the person? (g = 9.8)`,
  (m, R, v) => `${AN(m)} ${m} kg car passes over the crest of a hump with a radius of ${R} m at ${v} m/s. What normal force (N) does the road exert on it? (g = 9.8)`);
S.ci_s.push(
  (m, v, R, vr, r, k) => `At the bottom, the center is above: positive upward, N − mg = mv²/R ⇒ N = m(g + v²/R) = ${m} · (9.8 + ${v}²/${R}) = ${m} · (9.8 + ${vr}) = <b>${r} N</b>, about ${k} times the person's weight`,
  (m, v, R, vr, r, vmax) => `At the top, the center is below: positive downward, mg − N = mv²/R ⇒ N = m(g − v²/R) = ${m} · (9.8 − ${v}²/${R}) = ${m} · (9.8 − ${vr}) = <b>${r} N</b>, less than the car's weight (it would leave the road at √(gR) = ${vmax} m/s)`);
S.ho2_q.push((m, k, a, sube) => `${AN(m)} ${m} kg mass hangs from a spring scale (a spring with k = ${k} N/m) inside an elevator that starts moving ${sube ? "up" : "down"} with an acceleration of ${a} m/s². How much does the spring stretch (cm)? (g = 9.8)`);
S.ho2_s.push((m, a, sube, F, k, x, r) => `Positive upward: kx − mg = m·(${sube ? a : `−${a}`}) ⇒ kx = m(g ${sube ? "+" : "−"} a) = ${m} · (9.8 ${sube ? "+" : "−"} ${a}) = ${F} N. x = ${F} / ${k} = ${x} m = <b>${r} cm</b>`);
S.im_q.push((m, v1, v2, t) => `${AN(m)} ${m} kg ball hits a wall at ${v1} m/s and bounces back at ${v2} m/s; the contact lasts ${t} s. What average force (N, magnitude) does the wall exert on the ball?`);
S.im_s.push((m, v1, v2, dp, t, r) => `Positive toward the wall: it arrives at +${v1} m/s and leaves at −${v2} m/s. Δp = ${m} · (−${v2}) − ${m} · ${v1} = −${dp} kg·m/s. F = Δp/Δt = −${dp} / ${t}: its magnitude is <b>${r} N</b>, directed away from the wall`);
S.cp_q.push(
  (m1, v1, m2, v2) => `${AN(m1)} ${m1}-metric-ton railroad car moving at ${v1} m/s collides with ${aN(m2)} ${m2}-metric-ton railroad car coming toward it at ${v2} m/s, and they couple. Taking the first car's direction as positive, what is their velocity (m/s, with its sign) afterward?`,
  (M, m1, v1, m2, v2, m3) => `${AN(M)} ${M} kg object at rest explodes into three pieces. ${AN(m1)} ${m1} kg piece flies off at ${v1} m/s to the east, and ${aN(m2)} ${m2} kg piece at ${v2} m/s to the north. How fast (m/s) does the third piece, with a mass of ${m3} kg, move?`);
S.cp_s.push(
  (m1, v1, m2, v2, p1, p2, p, M, r, pos) => `The second car moves in the opposite direction: −${v2} m/s. Before: ${m1} · ${v1} + ${m2} · (−${v2}) = ${p1} − ${p2} = ${p} metric ton·m/s (you can work in metric tons: they cancel out at the end). After, coupled: (${m1} + ${m2})·v' = ${p} ⇒ v' = ${p} / ${M} = <b>${r} m/s</b> (${pos ? "they keep moving in the first car's direction" : "the minus sign: they move in the second car's direction"})`,
  (m1, v1, m2, v2, px, py, p3, m3, r) => `Before, p = 0. x-axis (east): 0 = ${m1} · ${v1} + p<sub>3x</sub> ⇒ p<sub>3x</sub> = −${px} kg·m/s. y-axis (north): 0 = ${m2} · ${v2} + p<sub>3y</sub> ⇒ p<sub>3y</sub> = −${py} kg·m/s. |p₃| = √(${px}² + ${py}²) = ${p3} kg·m/s ⇒ v₃ = ${p3} / ${m3} = <b>${r} m/s</b>, toward the southwest`);
S.ch_q.push(
  (m1, v1, m2) => `${AN(m1)} ${m1} kg ball moving at ${v1} m/s collides elastically with ${aN(m2)} ${m2} kg ball at rest. Taking the initial direction as positive, what is the velocity (m/s, with its sign) of the first ball afterward?`,
  (m1, v1, m2, v2) => `${AN(m1)} ${m1} kg car moving at ${v1} m/s collides head-on with ${aN(m2)} ${m2} kg car moving at ${v2} m/s in the opposite direction, and they lock together. Taking the first car's direction as positive, what is their velocity (m/s, with its sign) afterward?`,
  (h, h2) => `A ball is dropped from ${h} m and bounces back up to ${h2} m. What is the coefficient of restitution of its collision with the floor? (g = 9.8)`,
  (a, b, c, d) => `Two balls move toward each other head-on: the first at ${a} m/s and the second at ${b} m/s. After the collision they move apart: the first bounces back at ${c} m/s and the second at ${d} m/s. What is the coefficient of restitution?`);
S.ch_s.push(
  (m1, m2, v1, dm, M, r, neg, v2) => `v₁' = (m₁ − m₂)/(m₁ + m₂) · v₁ = (${m1} − ${m2}) / (${m1} + ${m2}) · ${v1} = ${sn(dm)} / ${M} · ${v1} = <b>${r} m/s</b>${neg ? " (negative: it bounces back, because it is lighter)" : " (it keeps moving forward, more slowly)"}. The second ball moves off at v₂' = 2m₁v₁/(m₁ + m₂) = ${v2} m/s`,
  (m1, v1, m2, v2, p1, p2, p, M, r, pos) => `The second car moves in the opposite direction: −${v2} m/s. ${m1} · ${v1} + ${m2} · (−${v2}) = ${p1} − ${p2} = ${p} kg·m/s = (${m1} + ${m2})·v' ⇒ v' = ${p} / ${M} = <b>${r} m/s</b> (${pos ? "they keep moving in the first car's direction" : "the minus sign: they move in the second car's direction"})`,
  (h, v, h2, v2, r) => `It hits the floor at v = √(2gh) = √(2 · 9.8 · ${h}) = ${v} m/s; it leaves at v' = √(2 · 9.8 · ${h2}) = ${v2} m/s. The floor does not move: e = ${v2} / ${v} = <b>${r}</b> (it equals √(h'/h))`,
  (a, b, c, d, ab, cd, r) => `They were approaching each other at ${a} + ${b} = ${ab} m/s; they move apart at ${c} + ${d} = ${cd} m/s. e = speed of separation / speed of approach = ${cd} / ${ab} = <b>${r}</b>`);
S.co_q.push(
  (L, a) => `${AN(L)} ${L} m pendulum is released at ${a}° from the vertical. How fast (m/s) is it moving as it passes through its lowest point? (g = 9.8)`,
  (m, h, k) => `${AN(m)} ${m} kg ball falls from ${h} m onto a vertical spring with k = ${k} N/m. What is the maximum compression of the spring (cm)? (Ignore the extra drop while the spring compresses; g = 9.8)`);
S.co_s.push(
  (L, a, c, h, r) => `It drops a height h = L − L·cos θ = ${L} · (1 − cos ${a}°) = ${L} · (1 − ${c}) = ${h} m. mgh = ½mv² ⇒ v = √(2gh) = √(2 · 9.8 · ${h}) = <b>${r} m/s</b>`,
  (m, h, e, k, x, r) => `The potential energy it loses, mgh = ${m} · 9.8 · ${h} = ${e} J, ends up in the spring: ½kx² = ${e} ⇒ x = √(2 · ${e} / ${k}) = ${x} m = <b>${r} cm</b>`);
S.ca_q.push(
  (m, t1, t2) => `How much heat (kJ) is needed to turn ${m} kg of ice at −${t1} °C into water at ${t2} °C? (c<sub>ice</sub> = 2,100 and c<sub>water</sub> = 4,180 J/(kg·K); L<sub>f</sub> = 334,000 J/kg)`,
  (mh, mw, tw) => `You drop ${aN(mh)} ${mh} g ice cube at 0 °C into ${mw} g of water at ${tw} °C. What is the final temperature (°C) of the mixture? (c<sub>water</sub> = 4,180 J/(kg·K); L<sub>f</sub> = 334,000 J/kg)`);
S.ca_s.push(
  (m, t1, t2, q1, q2, q3, q, r) => `Three steps. Ice from −${t1} °C to 0 °C: Q₁ = ${m} · 2,100 · ${t1} = ${q1} J. Melting at 0 °C: Q₂ = ${m} · 334,000 = ${q2} J. Water from 0 °C to ${t2} °C: Q₃ = ${m} · 4,180 · ${t2} = ${q3} J. Total: ${q} J ≈ <b>${r} kJ</b>`,
  (mh, mw, tw, Lq, A, B, Btw, AB, n, r) => `ΣQ = 0. The ice melts: ${nf(mh / 1000)} · 334,000 = ${Lq} J. Its meltwater warms from 0 °C to T<sub>f</sub>: ${nf(mh / 1000)} · 4,180 · T<sub>f</sub> = ${A}·T<sub>f</sub>. The water in the glass cools: ${nf(mw / 1000)} · 4,180 · (T<sub>f</sub> − ${tw}) = ${B}·T<sub>f</sub> − ${Btw}. Adding: ${Lq} + ${AB}·T<sub>f</sub> − ${Btw} = 0 ⇒ T<sub>f</sub> = ${n} / ${AB} = <b>${r} °C</b> (between 0 and ${tw} °C)`);
S.pp_q.push(
  (W, exp) => exp ? `An ideal gas expands at constant temperature and does ${W} J of work on its surroundings. How much heat (J, with its sign) does it exchange?`
    : `An ideal gas is compressed at constant temperature, and ${W} J of work is done on it. How much heat (J, with its sign) does it exchange?`,
  (p1, p2, v1, v2) => `A gas goes through the cycle A (${v1} L, ${p1} × 10⁵ Pa) → B (${v2} L, ${p1} × 10⁵ Pa) → C (${v2} L, ${p2} × 10⁵ Pa) → D (${v1} L, ${p2} × 10⁵ Pa) → A. How much net work (J) does the gas do in each cycle?`);
S.pp_s.push(
  (W, exp) => exp ? `Isothermal (ideal gas): ΔU = 0. The gas does work: W = −${W} J. ΔU = Q + W = 0 ⇒ Q = −W = <b>+${W} J</b> (it absorbs that heat and gives it all out as work)`
    : `Isothermal (ideal gas): ΔU = 0. Work done on the gas: W = +${W} J. ΔU = Q + W = 0 ⇒ Q = −W = <b>−${W} J</b> (it releases that heat)`,
  (p1, p2, v1, v2, dv, wab, wcd, w, r) => `AB, expansion: W = −${p1} × 10⁵ · ${dv} × 10⁻³ = ${sn(wab)} J. BC and DA, constant volume: W = 0. CD, compression: W = −${p2} × 10⁵ · (−${dv} × 10⁻³) = +${wcd} J. Net work done on the gas: ${sn(wab)} + ${wcd} = ${sn(w)} J, so the gas does <b>${r} J</b> of work per cycle (the area of the rectangle, (${p1} − ${p2}) × 10⁵ · ${dv} × 10⁻³)`);
S.mq_q.push((eta, w) => `A heat engine with an efficiency of ${eta}% does ${w} J of work per cycle. How much heat (J) does it release to the cold reservoir in each cycle?`);
S.mq_s.push((eta, w, qc, qf) => `η = |W|/|Q<sub>H</sub>| ⇒ |Q<sub>H</sub>| = ${w} / ${nf(eta / 100)} = ${qc} J absorbed. Energy in = energy out: |Q<sub>C</sub>| = |Q<sub>H</sub>| − |W| = ${qc} − ${w} = <b>${qf} J</b>`);
S.pl_q.push(
  (L, P, b, Pp, s) => `${AN(L)} ${L} m ladder weighing ${P} N leans against a smooth wall at ${b}° to the floor${Pp ? `, and ${aN(Pp)} ${Pp} N person is standing on it ${s} m from the bottom (measured along the ladder)` : ""}. What force (N) does the wall exert on the ladder?`,
  (L, Pb, a, Pc) => `${AN(L)} ${L} m horizontal beam weighing ${Pb} N is attached to a wall by a hinge and, at the other end, by a cable at ${a}° to the beam. ${AN(Pc)} ${Pc} N sign hangs from the end. What is the tension (N) in the cable?`);
S.pl_s.push(
  (L, P, b, Pp, s, sn_, c, h, Mw, r, mu) => `Torques about the foot of the ladder (so N<sub>floor</sub> and F<sub>f</sub> drop out). Lever arm of the wall's force (height of the contact point): ${L} · sin ${b}° = ${L} · ${sn_} = ${h} m. Lever arms of the weights (horizontal distances): ${nf(L / 2)} · cos ${b}°${Pp ? ` and ${s} · cos ${b}°` : ""}, with cos ${b}° = ${c}. N<sub>wall</sub> · ${h} = ${P} · ${nf(L / 2)} · ${c}${Pp ? ` + ${Pp} · ${s} · ${c}` : ""} = ${Mw} ⇒ N<sub>wall</sub> = <b>${r} N</b> (the floor needs μₛ ≥ ${mu})`,
  (L, Pb, a, Pc, L2, Mw, s, r) => `Torques about the hinge (so its force drops out). Only the vertical component of the cable's force, T·sin ${a}°, causes rotation, with a lever arm of ${L} m: T · ${s} · ${L} = ${Pb} · ${L2} + ${Pc} · ${L} = ${Mw} ⇒ T = <b>${r} N</b>`);

// Integers of 4+ digits that reach the texts unformatted (3000 rpm, 2000 kg, 1200 J…) get a thousands comma
// (same g4 as i18n/en/fq10.js). No text here carries a year.
const g4 = s => typeof s === "string" ? s.replace(/(?<![\d\/]|\d[.,]|overline">)\d{4,}(?!\d|,\d|\/|<\/sup>)/g, n => nn(+n)) : s;
const wrap = o => { for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === "function") o[k] = (...a) => g4(v(...a)); else if (v && typeof v === "object") wrap(v); } };
wrap(S);
})();
