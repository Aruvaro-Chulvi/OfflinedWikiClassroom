/* WikiAula — texts for gen/mat12u4.js (Grade 12 · Geometry in Space), in English (US). */
"use strict";
(function () {
const G = window.WA.I18N.en.gen;
const un = v => String(v) === "1" ? "unit" : "units";   // 1 unit², 2 units²
const S = G.m12 = G.m12 || {};
const neg = n => n < 0 ? "−" + Math.abs(n) : String(n);
const dec = x => String(x).replace("-", "−");
// √2525 → √2,525 (also before "/", where the g4 wrapper below leaves numbers alone)
const sq4 = s => String(s).replace(/√(\d{4,})/g, (m, n) => "√" + window.WA.H.n(+n));
const STEPS0 ="Cover the column of each component and find the 2 × 2 determinant that is left. ";
const T = {
  yesno: ["Yes", "No"],
  ve_comb_q: (u, v, op) => `Given u = ${u} and v = ${v}, find the components of <b>${op}</b>.`,
  ve_comb_s: r => `Work component by component: <b>${r}</b>.`,
  ve_ab_q: (A, B) => `Find the components of the vector AB, given A${A} and B${B}.`,
  ve_ab_s: r => `AB = B − A (terminal point minus initial point) = <b>${r}</b>.`,
  ve_mod_q: u => `Find the magnitude of the vector u = ${u}.`,
  ve_mod_s: (sq, s, r) => `|u| = √(${sq}) = √${s} = <b>${r}</b>.`,
  ve_esc_q: (u, v) => `Find the dot product u · v, given u = ${u} and v = ${v}.`,
  ve_esc_s: (e, r) => `u · v = u₁v₁ + u₂v₂ + u₃v₃ = ${e} = <b>${neg(r)}</b>.`,
  ve_perp_q: (u, v) => `What value of a makes the vectors u = ${u} and v = ${v} perpendicular?`,
  ve_perp_s: (rest, u3, a) => `They are perpendicular when u · v = 0: ${neg(rest)} ${u3 < 0 ? "−" : "+"} ${Math.abs(u3) === 1 ? "" : Math.abs(u3)}a = 0 → <b>a = ${neg(a)}</b>.`,
  ve_ang_q: (u, v) => `Find the angle between u = ${u} and v = ${v}, in degrees (to the nearest tenth).`,
  ve_ang_s: (d, a, b, r) => `cos α = (u · v)/(|u|·|v|) = ${neg(d)}/(${a}·${b}), so α ≈ <b>${dec(r)}°</b>.`,
  ve_vec_q: (u, v) => `Find the cross product u × v, given u = ${u} and v = ${v}.`,
  ve_vec_steps: (c1, c2, w2, c3) => `${STEPS0}First: ${c1}. Second: ${c2}, and with the minus sign it becomes ${w2}. Third: ${c3}.`,
  ve_vec_s: (steps, r, c1, c2) => `${steps} u × v = <b>${r}</b>. Check: it is perpendicular to both vectors, u · (u × v) = ${c1} and v · (u × v) = ${c2}.`,
  uni2: "units²", uni3: "units³",   // 1 unit² (en la solución); también se acepta «1 units²»
  ve_tri_s: (ab, ac, steps, w, a, eq, r) => `AB = B − A = ${ab} and AC = C − A = ${ac}. AB × AC: ${steps.replace(STEPS0, "")} AB × AC = ${w}, with magnitude ${a}. Area = ½·|AB × AC| = ½·${a} ${eq} <b>${r}</b> ${un(r)}².`,
  ve_pm_q: (A, B) => `Find the midpoint of the segment with endpoints A${A} and B${B}.`,
  ve_pm_s: (cs, M) => `Each coordinate is the average of the coordinates of A and B: ${cs}. M = <b>${M}</b>.`,
  ve_al_q: (A, B, C) => `Are the points A${A}, B${B}, and C${C} collinear?`,
  ve_al_si: (ab, ac, t) => `AB = ${ab} and AC = ${ac}. AC = ${t}·AB: they are parallel and share the point A, so <b>yes</b>, the points are collinear.`,
  ve_al_no: (ab, ac, c, t, c2, kab, w) => `AB = ${ab} and AC = ${ac}. If AC = k·AB, the ${c}-components would give k = ${t}; but then the ${c2}-component of k·AB would be ${kab}, while AC has ${w}. They are not parallel: the points are <b>not</b> collinear.`,
  ve_pr_q: (u, v) => `Find the scalar projection of u = ${u} onto the direction of v = ${v} (to the nearest hundredth if it is not exact).`,
  ve_pr_s: (d, m, f, exact, r) => `comp<sub>v</sub> u = (u · v)/|v|. u · v = ${d}; |v| = ${m}. comp<sub>v</sub> u = ${f} ${exact ? "=" : "≈"} <b>${r}</b>${r.startsWith("−") ? " (negative: the angle between u and v is obtuse)" : ""}.`,
  ve_cop4_q: (A, B, C, D) => `Are the points A${A}, B${B}, C${C}, and D${D} coplanar?`,
  ve_cop4_s: (ab, ac, ad) => `It is enough to check whether the vectors AB = ${ab}, AC = ${ac}, and AD = ${ad} are coplanar. `,
  ve_cop_rx: /the vectors <b>(are|are not)<\/b> coplanar[^.]*\./,
  ve_cop4_end: m => m ? "the four points <b>do not</b> lie in the same plane." : "the four points <b>do</b> lie in the same plane.",
  ve_base_end: m => m ? "the vectors <b>do</b> form a basis (they are not coplanar, so they are linearly independent)." : "the vectors <b>do not</b> form a basis (they are coplanar: one is a linear combination of the other two).",
  ve_base_q: (u, v, w) => `Do the vectors u = ${u}, v = ${v}, and w = ${w} form a basis for space?`,
  ve_tet_s: (ab, ac, ad, det, pl, P, mi, M, mm, am, eq, r) => `AB = ${ab}, AC = ${ac}, and AD = ${ad}. [AB, AC, AD] = ${det}; by the rule of Sarrus, the positive terms are ${pl} = ${P} and the negative terms are ${mi} = ${M}; the value is ${mm}. V = (1/6)·|[AB, AC, AD]| = ${am}/6 ${eq} <b>${r}</b> ${un(r)}³.`,
  ve_par_q: (u, v) => `Find the area of the parallelogram determined by u = ${u} and v = ${v} (to the nearest hundredth).`,
  ve_par_s: (w, a, r, exact) => `Area = |u × v|, with u × v = ${w}: |u × v| = ${exact ? `<b>${a}</b>` : `${a} ≈ <b>${dec(r)}</b>`} ${un(exact ? a : dec(r))}².`,
  ve_mix_q: (u, v, w) => `Find the scalar triple product [u, v, w], given u = ${u}, v = ${v}, and w = ${w}.`,
  ve_vol_q: (u, v, w) => `Find the volume of the parallelepiped determined by u = ${u}, v = ${v}, and w = ${w}.`,
  ve_mix_s: (m, vol, det, pl, P, mi, M, diff) => `[u, v, w] = u · (v × w) is the determinant with u, v, and w as its rows: ${det}. By the rule of Sarrus, the positive terms are ${pl} = ${P} and the negative terms are ${mi} = ${M}. ` + (vol ? `[u, v, w] = ${diff} = ${neg(m)}. The volume is its absolute value: <b>${Math.abs(m)}</b> ${un(Math.abs(m))}³.` : `[u, v, w] = ${diff} = <b>${neg(m)}</b>.`),
  ve_cop_q: (u, v, w) => `Are the vectors u = ${u}, v = ${v}, and w = ${w} coplanar?`,
  ve_cop_o: ["Yes", "No"],
  ve_cop_s: (m, det, pl, P, mi, M) => `Their scalar triple product is the determinant ${det}. By the rule of Sarrus, the positive terms are ${pl} = ${P} and the negative terms are ${mi} = ${M}; the value is ${neg(m)}. ` + (m ? "Since it is not 0, the vectors <b>are not</b> coplanar." : "Since it is 0, the vectors <b>are</b> coplanar (one is a linear combination of the other two)."),
  rp_dos_q: (P, Q) => `Which of these is a direction vector of the line through P${P} and Q${Q}?`,
  rp_dos_s: (d, r, g, other) => g > 1 ? `PQ = Q − P = ${d} is a direction vector. Dividing by ${g} gives a simpler one with the same direction: <b>${r}</b>.` : `One direction vector is <b>PQ = Q − P = ${r}</b> (any multiple of it, such as ${other}, would also work).`,
  rp_pert_q: (eq, Q) => `Line ℓ has parametric equations ${eq}. Is the point ${Q} on the line?`,
  rp_pert_s: (on, t, why) => on ? `Yes: λ = ${neg(t)} gives exactly its three coordinates.` : `${why} It is <b>not</b> on the line.`,
  rp_pert_const: (c, p, w) => `On the line, the ${c}-coordinate is always ${p}, but the point's ${c}-coordinate is ${w}.`,
  rp_pert_lam: (c, w, expr, t, c2, v, w2) => `From the ${c}-coordinate: ${w} = ${expr} → λ = ${t}. For that value of λ, the line gives ${c2} = ${v}, but the point has ${c2} = ${w2}.`,
  rp_pn_q: (P, n) => `The plane through P${P} with normal vector n = ${n} has the equation ax + by + cz + d = 0. What is the value of d?`,
  rp_pn_s: (lhs, P, d, eq) => `The coefficients of x, y, and z are the components of the normal vector: ${lhs} + d = 0. Substituting P${P} gives <b>d = ${neg(d)}</b>: ${eq}.`,
  rp_3p_q: (A, B, C) => `Write the equation Ax + By + Cz + D = 0 of the plane through A${A}, B${B}, and C${C}. Use n = AB × AC as the normal vector, without simplifying it.`,
  rp_3p_s: (u, v, cr, n, P, subs, D, eq) => `AB = B − A = ${u} and AC = C − A = ${v} lie in the plane, so their cross product is normal to it: n = ${cr} = ${n}. Using A${P}: ${subs} + D = 0 → D = ${D}. The plane is <b>${eq}</b>.`,
  rp_rs_q: (r, s) => `Write the equation Ax + By + Cz + D = 0 of the plane that contains the line ℓ₁: ${r} and is parallel to the line ℓ₂: ${s}. Use n = u × v as the normal vector (u and v are the direction vectors of ℓ₁ and ℓ₂), without simplifying it.`,
  rp_rs_s: (u, v, cr, n, P, subs, D, eq) => `The plane contains the direction of ℓ₁, u = ${u}, and the direction of ℓ₂, v = ${v} (it is parallel to ℓ₂), so its normal is perpendicular to both: n = u × v = ${cr} = ${n}. It passes through the point of ℓ₁ where λ = 0, P${P}: ${subs} + D = 0 → D = ${D}. The plane is <b>${eq}</b>.`,
  rp_coefs: ["coeff. of x", "coeff. of y", "coeff. of z", "constant term"],
  rp_simp: (g, nr, eq) => g > 1 ? ` (You could divide by ${g}: with the normal vector ${nr}, you get ${eq}, which is the same plane. Here we leave it unsimplified so that the answer is unique.)` : "",
  rp_pp_q: (a, b) => `What is the relative position of the planes ${a} and ${b}?`,
  rp_pp_o: ["Coincident", "Parallel", "Intersecting (in a line)"],
  rp_pp_s: ["All of their coefficients are proportional, including the constant term: <b>coincident</b>.", "The coefficients of x, y, and z are proportional, but the constant terms are not: <b>parallel</b>.", "The normal vectors are not parallel: the planes are <b>intersecting</b> (they meet in a line)."],
  rp_rp_q: (eq, pl) => `What is the relative position of the line ${eq} and the plane ${pl}?`,
  rp_rp_o: ["The line lies in the plane", "Parallel", "Intersecting (at a point)"],
  rp_rp_s: (d, n, e, dn, P, subs, pv, k) => `Direction vector of the line: d = ${d}; normal vector of the plane: n = ${n}. d · n = ${e} = ${dn}. ` + [
    `It is 0, so the line is parallel to the plane or lies in it. Substitute its point ${P} into the plane: ${subs} = 0. It satisfies the equation, so the line <b>lies in</b> the plane.`,
    `It is 0, so the line is parallel to the plane or lies in it. Substitute its point ${P} into the plane: ${subs} = ${pv} ≠ 0. It does not satisfy the equation, so they are <b>parallel</b>.`,
    `It is not 0: the line is not parallel to the plane, so they are <b>intersecting</b> (they meet at a point).`][k],
  rp_rr_q: (r, s) => `What is the relative position of the lines ℓ₁: ${r} and ℓ₂: ${s}?`,
  rp_rr_o: ["Coincident", "Parallel", "Intersecting (at a point)", "Skew"],
  rp_rr_s: (t, u, v, AB, det, pl, mi, m) => `Direction vectors: u = ${u} (of ℓ₁) and v = ${v} (of ℓ₂); A and B are the points where λ = 0 and μ = 0, and AB = ${AB}. ` + [
    `u and v are parallel, so the lines are parallel or coincident. AB is also parallel to u, so B lies on ℓ₁: <b>coincident</b>.`,
    `u and v are parallel, so the lines are parallel or coincident. AB is not parallel to u, so B does not lie on ℓ₁: <b>parallel</b>.`,
    `u and v are not parallel, so the lines intersect or are skew. [AB, u, v] = ${det}; by the rule of Sarrus: (${pl}) − (${mi}) = ${m}. It is 0, so they lie in the same plane: <b>intersecting</b>.`,
    `u and v are not parallel, so the lines intersect or are skew. [AB, u, v] = ${det}; by the rule of Sarrus: (${pl}) − (${mi}) = ${m}. It is not 0, so they do not lie in the same plane: <b>skew</b>.`][t],
  rp_corte_q: (r, pl) => `Find the point where the line ${r} intersects the plane ${pl}.`,
  rp_corte_s: (nd, c0, t, X) => `Substitute the line's x, y, and z into the equation of the plane and combine like terms: ${nd === "1" ? "" : nd === "−1" ? "−" : nd}λ${c0 === "0" ? "" : c0.startsWith("−") ? " − " + c0.slice(1) : " + " + c0} = 0 → λ = ${t}. Substituting λ = ${t} into the parametric equations: <b>${X}</b>.`,
  pm_pp_q: (A, B) => `Find the distance between the points A${A} and B${B}.`,
  pm_pp_s: (u, r) => `d(A, B) = |AB|, with AB = ${u}: <b>${r}</b>.`,
  pm_pl_q: (P, pl) => `Find the distance from the point P${P} to the plane ${pl}.`,
  pm_pl_s: (subs, num, sq, m, r) => `d(P, π) = |Ax₀ + By₀ + Cz₀ + D| / √(A² + B² + C²). Numerator: |${subs}| = ${num}. Denominator: √(${sq}) = ${m}. d(P, π) = ${num}/${m} = <b>${dec(r)}</b>.`,
  pm_2p_q: (a, b) => `Find the distance between the parallel planes ${a} and ${b}.`,
  pm_2p_pre: (f, eq) => `First, make the coefficients of x, y, and z the same: dividing the second equation by ${f < 0 ? `(${neg(f)})` : f} gives ${eq}. `,
  pm_2p_s: (d1, d2, num, sq, m, r) => `The two planes have the same coefficients A, B, and C, so d(π₁, π₂) = |D₁ − D₂| / √(A² + B² + C²) = |${d1} − ${d2.startsWith("−") ? "(" + d2 + ")" : d2}| / √(${sq}) = ${num}/${m} = <b>${dec(r)}</b>.`,
  pm_pr_q: (P, r) => `Find the distance from the point P${P} to the line ℓ: ${r} (to the nearest hundredth).`,
  pm_pr_s: (A, d, AP, c, sa, m, exact, r) => (sa = sq4(sa), `From the line: the point A${A} (λ = 0) and the direction vector d = ${d}, with |d| = ${m}. AP = P − A = ${AP}; AP × d = ${c}, with magnitude ${sa}. d(P, ℓ) = |AP × d| / |d| = ${sa}/${m} ${exact ? "=" : "≈"} <b>${r}</b>.`),
  pm_cruz_q: (r, s) => `The lines ℓ₁: ${r} and ℓ₂: ${s} are skew. Find the distance between them (to the nearest hundredth).`,
  pm_cruz_s: (A, u, B, v, AB, det, pl, mi, m, w, sa, am, exact, r) => (sa = sq4(sa), `Points and direction vectors: A${A}, u = ${u} (of ℓ₁); B${B}, v = ${v} (of ℓ₂). AB = ${AB}. [AB, u, v] = ${det}; by the rule of Sarrus: (${pl}) − (${mi}) = ${m}. u × v = ${w}, with magnitude ${sa}. d(ℓ₁, ℓ₂) = |[AB, u, v]| / |u × v| = ${am}/${sa} ${exact ? "=" : "≈"} <b>${r}</b>.`),
  pm_rr_q: (r, s) => `Find the angle between the lines ℓ₁: ${r} and ℓ₂: ${s}, in degrees (to the nearest tenth).`,
  pm_rr_s: (u, v, dt, nu, nv, d, m, r) => `Direction vectors (the denominators of the symmetric equations or the coefficients of the parameter): d₁ = ${u} and d₂ = ${v}. d₁ · d₂ = ${dt}; |d₁| = ${nu} and |d₂| = ${nv}. cos α = |d₁ · d₂|/(|d₁|·|d₂|) = ${d}/${m}, so α ≈ <b>${r}°</b> (the angle between two lines is between 0° and 90°, which is why you take the absolute value).`,
  pm_pp_ang_q: (a, b) => `Find the angle between the planes ${a} and ${b}, in degrees (to the nearest tenth).`,
  pm_pp_ang_s: (u, v, dt, nu, nv, d, m, r) => `The angle between two planes is the angle between their normal vectors: n₁ = ${u} and n₂ = ${v}. n₁ · n₂ = ${dt}; |n₁| = ${nu} and |n₂| = ${nv}. cos α = |n₁ · n₂|/(|n₁|·|n₂|) = ${d}/${m}, so α ≈ <b>${r}°</b>.`,
  pm_rpl_q: (r, pl) => `Find the angle between the line ℓ: ${r} and the plane ${pl}, in degrees (to the nearest tenth).`,
  pm_rpl_s: (u, v, dt, nu, nv, d, m, r) => `Direction vector of the line: d = ${u}; normal vector of the plane: n = ${v}. d · n = ${dt}; |d| = ${nu} and |n| = ${nv}. The angle with the plane is the complement of the angle between d and n, so you use the sine: sin α = |d · n|/(|d|·|n|) = ${d}/${m}, and α ≈ <b>${r}°</b>.`,
  pm_tri_q: (A, B, C) => `Find the area of the triangle with vertices A${A}, B${B}, and C${C} (to the nearest hundredth).`,
  pm_tri_s: (ab, ac, cr, a, eq, r) => `AB = B − A = ${ab} and AC = C − A = ${ac} (terminal point minus initial point). AB × AC = ${cr}, with magnitude ${a}. Area = ½·|AB × AC| = ½·${a} ${eq} <b>${r}</b> ${un(r)}².`,
  pm_pl_name: pl => `the plane π: ${pl}`,
  pm_r_name: r => `the line ℓ: ${r}`,
  pm_pj_q: (sym, P, what) => `Find ${sym ? "the <b>reflection</b> of the point P" + P + " across" : "the <b>orthogonal projection</b> of the point P" + P + " onto"} ${what}.`,
  pm_pj_s: (P, n, line, nn, c0, lam, H) => `The line through P perpendicular to the plane (its direction vector is the normal vector, n = ${n}): ${line}. Substitute into the equation of the plane and combine like terms: ${nn}λ ${c0.startsWith("−") ? "− " + c0.slice(1) : "+ " + c0} = 0 → λ = ${lam}. The foot of the perpendicular, which is the projection, is H = <b>${H}</b>.`,
  pm_pjr_s: (P, d, pl, r, eq, s0, H) => `The plane through P perpendicular to ℓ (its normal vector is the direction vector of ℓ, d = ${d}): ${pl}. Substituting the parametric equations of ℓ (${r}) into it: ${eq} → λ = ${s0}. That point of ℓ is the projection: H = <b>${H}</b>.`,
  pm_sym_s: (H, P, Ps) => ` H is the midpoint of P and its reflection P′, so P′ = 2H − P = 2·${H} − ${P} = <b>${Ps}</b>.`,
  pm_sp_q: (P, Q) => `Find the reflection of the point P${P} across the point Q${Q}.`,
  pm_sp_s: (P, Q, Ps) => `Q is the midpoint of P and its reflection P′: P′ = 2Q − P = 2·${Q} − ${P} = <b>${Ps}</b>.`,
  pm_pc_q: (r, s) => `The lines ℓ₁: ${r} and ℓ₂: ${s} are skew.`,
  pm_pc_qr: ` Find the point R on ℓ₁ that is closest to ℓ₂ (the foot of the common perpendicular on ℓ₁).`,
  pm_pc_qs: ` Find the point S on ℓ₂ that is closest to ℓ₁ (the foot of the common perpendicular on ℓ₂).`,
  pm_pc_qd: ` Find the distance between them by finding the common perpendicular (to the nearest hundredth).`,
  pm_pc_s: (r, s, AB, e1, e2, l, m, R0, S0, RS) => `Let A be the point of ℓ₁ with λ = 0 and u its direction vector; let B be the point of ℓ₂ with μ = 0 and v its direction vector. General points: R on ℓ₁ (${r}) and S on ℓ₂ (${s}). RS = S − R = AB + μv − λu, with AB = ${AB}. RS must be perpendicular to both direction vectors: RS · u = 0 and RS · v = 0, which, after expanding, give ${e1} and ${e2}. Solving: λ = ${l} and μ = ${m}, so R = <b>${R0}</b> and S = <b>${S0}</b>. The common perpendicular is the line RS, with direction vector RS = ${RS}.`,
  pm_pc_d: (a, eq, r) => ` The distance is |RS| = ${String(a) === String(r) ? "" : `${a} ${eq} `}<b>${r}</b>.`,
  pm_tet_q: (A, B, C, D) => `Find the volume of the tetrahedron with vertices A${A}, B${B}, C${C}, and D${D} (to the nearest hundredth if it is not exact).`,
  pm_tet_s: (m, r, exact) => `V = (1/6)·|[AB, AC, AD]| = ${m}/6 ${exact ? "=" : "≈"} <b>${dec(r)}</b> ${un(dec(r))}³.`,
};
// Integers of 4+ digits that reach the texts unformatted (√3285…) get a thousands comma, outside the $…$ formulas
// (as in en/mat12u7.js). S.m12 is shared by three files, so the wrapper only touches this file's own texts.
const FORMULA = /(\$(?!\d[\d.,{}]*[,;:.]?\s+[A-Za-zÀ-ÿ]{2,})[^$\n]+?\$)/;
const g4p = s => s.replace(/(?<![\d\/]|\d[.,]|overline">)\d{4,}(?!\d|,\d|\/|<\/sup>)/g, n => window.WA.H.n(+n));
const g4 = s => typeof s === "string" ? s.split(FORMULA).map((p, i) => i % 2 ? p : g4p(p)).join("") : s;
const wrap = o => { for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === "function") o[k] = (...a) => g4(v(...a)); else if (v && typeof v === "object" && !(v instanceof RegExp)) wrap(v); } };
wrap(T);
Object.assign(S, T);
})();
