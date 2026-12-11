/* WikiAula — texts for gen/mat11u7.js (Grade 11 · Unit 7: Conic Sections), in English (US). */
"use strict";
(function () {
const G = window.WA.I18N.en.gen;
const S = G.m11 = G.m11 || {};
Object.assign(S, {
  co_cr_q: e => `Find the center and the radius of the circle <b>${e}</b>.`,
  co_cr_f: ["Center x", "Center y", "Radius"],
  co_cr_s: (g, c, red, a, b, r2, r) => `Group the terms: ${g}. Complete the square (add the square of half the coefficient, then subtract it): ${c}. Move the constants to the right side: ${red}. Center <b>(${a}, ${b})</b> and r = √${r2} = <b>${r}</b>.`,
  co_es_q: e => `What does the equation <b>${e}</b> represent?`,
  co_es_opts: ["A circle", "A single point", "No points"],
  co_es_s: (g, c, red, t, C) => `Group the terms and complete the square: ${g} → ${c} → ${red}. ${t === 0 ? "The right side is positive: it's a <b>circle</b>." : t === 1 ? `A sum of squares equals 0 only when both squares are 0: it's <b>a single point</b>, ${C}.` : "A sum of squares can't be negative: <b>no points</b> satisfy the equation."}`,
  co_ce_q: (C, r) => `What is the equation of the circle with center C${C} and radius ${r}?`,
  co_ce_s: (red, dev, e) => `Standard form: ${red}. Expand the squares: ${dev}. Move everything to one side: <b>${e}</b>.`,
  cp_t: {
    q0: (l, C, r) => `What is the position of the line <b>${l}</b> relative to the circle with center ${C} and radius ${r}?`,
    opts: ["Secant", "Tangent", "Does not intersect"],
    s0: (num, d, r, t) => `Compare the distance from the center to the line with the radius: d = ${num}. ${t === 0 ? `d = ${d} &lt; r = ${r}: the line cuts the circle at two points, so it's a <b>secant</b>.` : t === 1 ? `d = r = ${r}: the line touches the circle at exactly one point, so it's <b>tangent</b>.` : `d = ${d} &gt; r = ${r}: the line <b>does not intersect</b> the circle.`}`,
    q1: (C, l) => `Find the radius of the circle with center ${C} that is tangent to the line <b>${l}</b>.`,
    sep: "; ",
    f1: "Radius",
    s1: (num, eq, r) => `If the circle is tangent to the line, the radius is the distance from the center to the line: r = ${num}. The circle is ${eq}. Radius: <b>${r}</b>.`,
    q2: (P, r2) => `Which lines through the exterior point P${P} are tangent to the circle <b>x² + y² = ${r2}</b>?`,
    s2: (l, eq, quad, m1, m2, ok) => `The lines through P are ${l}. They are tangent when their distance from the center (0, 0) equals the radius: ${eq}. Squaring and collecting terms: ${quad}, which gives m = ${m1} or m = ${m2}. Tangent lines: <b>${ok}</b>.`,
  },
  co_fo_q: e => `Where are the foci of the ellipse <b>${e}</b>?`,
  co_fo_s: (a2, v, a, b, c, ok) => `The larger denominator, ${a2}, is under ${v}: the major axis is ${v === "y²" ? "vertical (on the y-axis)" : "horizontal (on the x-axis)"}. a = ${a}, b = ${b}, and c = √(a² − b²) = √(${a * a} − ${b * b}) = ${c}. Foci: <b>${ok}</b>.`,
  co_ee_q: (F, a) => `Write the equation of the ellipse centered at the origin with foci ${F} and semi-major axis ${a}.`,
  co_ee_s: (a, c, b2, vert, ok) => `For an ellipse, b² = a² − c² = ${a * a} − ${c * c} = ${b2}. The foci are on the ${vert ? "y-axis: the larger denominator goes under y²" : "x-axis: the larger denominator goes under x²"}: <b>${ok}</b>.`,
  co_he_q: (a, c) => `Write the equation of the hyperbola centered at the origin with vertices (±${a}, 0) and foci (±${c}, 0).`,
  co_he_s: (a, c, b2, ok) => `For a hyperbola, c² = a² + b², so b² = c² − a² = ${c * c} − ${a * a} = ${b2}. The vertices and foci are on the x-axis: the positive term is the x² term. <b>${ok}</b>.`,
  co_el_q: e => `For the ellipse <b>${e}</b>, find the semi-major axis a, the semi-minor axis b, and the focal distance c (from the center to a focus).`,
  co_el_f: ["a", "b", "c"],
  co_el_s: (a, b, c) => `The denominators are a² and b² (a is the larger): a = ${a}, b = ${b}. For an ellipse, c² = a² − b², so c = √(a² − b²) = <b>${c}</b>.`,
  co_ex_q: e => `Find the eccentricity of the ellipse <b>${e}</b> (round to the nearest hundredth).`,
  co_ex_s: (c, a, r, ex) => `e = c/a = ${c}/${a} ${ex ? "=" : "≈"} <b>${r}</b> (for an ellipse, it's always between 0 and 1).`,
  co_hi_q: e => `For the hyperbola <b>${e}</b>, find c (the focal distance) and the positive slope of its asymptotes.`,
  co_hi_f: ["c", "Slope of the asymptote"],
  co_hi_s: (a, b, c, m, vert) => `${vert ? "The positive term is the y² term: the transverse axis is vertical (the sign decides, not the larger denominator). " : ""}For a hyperbola, c² = a² + b²: c = √(${a * a} + ${b * b}) = <b>${c}</b>. For the asymptotes, set the left side equal to 0 and solve for y: y = ±${vert ? "(a/b)" : "(b/a)"}x, with positive slope <b>${m}</b>.`,
  co_pa_q: e => `Find the coordinates of the focus of the parabola <b>${e}</b>.`,
  co_pa_f: ["Focus x", "Focus y"],
  // US convention y² = 4px (focus p units from the vertex): the p shown is half the Spanish p (y² = 2px); the focus does not change.
  co_pa_s: (eq, p, V, v, F, d, open, disp) => {
    const H = window.WA.H, q = eq.split(" = ")[0], pe = +String(p).replace("−", "-") / 2, ps = H.dec(pe);
    return `Compare with ${v === "x" ? "y² = 4px" : "x² = 4py"}: ${q} = 4 · ${pe < 0 ? `(${ps})` : ps}, so p = ${ps}. ${disp ? `The vertex is shifted to ${V}; ` : "The vertex is the origin; "}the focus is ${pe < 0 ? "|p|" : "p"} units from the vertex, ${open}: <b>${F}</b>. The directrix is ${d}.`;
  },
  co_pa_dir: ["to the right", "to the left", "upward", "downward"],
  co_tipo_q: e => `Which conic section does the equation <b>${e}</b> represent?`,
  co_tipos: ["Circle", "Ellipse", "Hyperbola", "Parabola"],
  co_tipo_g: "To identify the conic section, you only need to look at the x² and y² terms (the other terms just shift it). ",
  co_tipo_s: ["The x² and y² terms have the same coefficient and the same sign: <b>circle</b>.", "The x² and y² terms have different coefficients but the same sign: <b>ellipse</b>.", "The x² and y² terms have opposite signs: <b>hyperbola</b>.", "Only one of the variables is squared: <b>parabola</b>."],
});
})();
