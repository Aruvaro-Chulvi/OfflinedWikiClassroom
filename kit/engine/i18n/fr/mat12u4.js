/* WikiAula — textes de gen/mat12u4.js (Mathématiques, Terminale · géométrie dans l’espace), en français de France.
   Créé par le G de Terminale (2026-12-11). Consignes à l’infinitif (lycée), solutions avec « on ».
   Vecteurs en LaTeX ($\vec{u}$, $\overrightarrow{AB}$), coordonnées (x ; y ; z) (S.m12.nota.pt, dans i18n/fr/mat12u1.js),
   norme ‖u⃗‖, produit scalaire u⃗·v⃗, produit vectoriel u⃗ ∧ v⃗, produit mixte [u⃗, v⃗, w⃗] ; plan ax + by + cz + d = 0 ;
   droites sécantes / strictement parallèles / confondues / non coplanaires ; aires en u.a., volumes en u.v.
   Typographie : même enveloppement que i18n/fr/mat12u1.js. */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m12 = G.m12 || {};
const neg = n => n < 0 ? "−" + Math.abs(n) : String(n);
const dec = x => String(x).replace("-", "−").replace(".", ",");
const $ = s => `$${s}$`;
const U = $("\\vec{u}"), V = $("\\vec{v}"), W = $("\\vec{w}"), Dv = $("\\vec{d}"), Nv = $("\\vec{n}");
const AB = $("\\overrightarrow{AB}"), AC = $("\\overrightarrow{AC}"), AD = $("\\overrightarrow{AD}"), PQ = $("\\overrightarrow{PQ}"), AP = $("\\overrightarrow{AP}"), RS = $("\\overrightarrow{RS}");
const UV = $("\\vec{u}\\cdot\\vec{v}"), UxV = $("\\vec{u}\\wedge\\vec{v}"), ABxAC = $("\\overrightarrow{AB}\\wedge\\overrightarrow{AC}");
const NU = $("\\|\\vec{u}\\|"), NV = $("\\|\\vec{v}\\|");
const MIX = $("[\\vec{u}, \\vec{v}, \\vec{w}]"), MIXA = $("[\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}]"), MIXR = $("[\\overrightarrow{AB}, \\vec{u}, \\vec{v}]");
const vec = op => $(op.replace(/−/g, "-").replace(/[uv]/g, c => `\\vec{${c}}`));   // « 2u + v » → $2\vec{u} + \vec{v}$
// début commun de ve_vec_steps, que ve_tri_s retire
const STEP0 = "On cache la colonne de chaque coordonnée et on calcule le déterminant d’ordre 2 qui reste. ";
const T = {
  yesno: ["Oui", "Non"],
  ve_comb_q: (u, v, op) => `On donne ${U} = ${u} et ${V} = ${v}. Calculer les coordonnées de <b>${vec(op)}</b>.`,
  ve_comb_s: r => `On calcule coordonnée par coordonnée: <b>${r}</b>.`,
  ve_ab_q: (A, B) => `Calculer les coordonnées du vecteur ${AB}, avec A${A} et B${B}.`,
  ve_ab_s: r => `On soustrait les coordonnées de l’origine à celles de l’extrémité: ${AB} = <b>${r}</b>.`,
  ve_mod_q: u => `Calculer la norme du vecteur ${U} = ${u}.`,
  ve_mod_s: (sq, s, r) => `${NU} = √(${sq}) = √${s} = <b>${r}</b>.`,
  ve_esc_q: (u, v) => `Calculer le produit scalaire ${UV}, avec ${U} = ${u} et ${V} = ${v}.`,
  ve_esc_s: (e, r) => `${UV} = u₁v₁ + u₂v₂ + u₃v₃ = ${e} = <b>${neg(r)}</b>.`,
  ve_perp_q: (u, v) => `Pour quelle valeur de a les vecteurs ${U} = ${u} et ${V} = ${v} sont-ils orthogonaux?`,
  ve_perp_s: (rest, u3, a) => `Ils sont orthogonaux si ${UV} = 0: ${neg(rest)} ${u3 < 0 ? "−" : "+"} ${Math.abs(u3) === 1 ? "" : Math.abs(u3)}a = 0 → <b>a = ${neg(a)}</b>.`,
  ve_ang_q: (u, v) => `Calculer l’angle formé par les vecteurs ${U} = ${u} et ${V} = ${v}, en degrés (arrondir au dixième).`,
  ve_ang_s: (d, a, b, r) => `cos α = ${UV}/(${NU} × ${NV}) = ${neg(d)}/(${a} × ${b}), donc α ≈ <b>${dec(r)}°</b>.`,
  ve_vec_q: (u, v) => `Calculer le produit vectoriel ${UxV}, avec ${U} = ${u} et ${V} = ${v}.`,
  ve_vec_steps: (c1, c2, w2, c3) => `${STEP0}Première: ${c1}. Deuxième: ${c2}, et avec le signe moins on obtient ${w2}. Troisième: ${c3}.`,
  ve_vec_s: (steps, r, c1, c2) => `${steps} ${UxV} = <b>${r}</b>. Vérification: il est orthogonal aux deux vecteurs, ${$("\\vec{u}\\cdot(\\vec{u}\\wedge\\vec{v})")} = ${c1} et ${$("\\vec{v}\\cdot(\\vec{u}\\wedge\\vec{v})")} = ${c2}.`,
  ve_tri_s: (ab, ac, steps, w, a, eq, r) => `${AB} = ${ab} et ${AC} = ${ac}. Calcul de ${ABxAC}: ${steps.replace(STEP0, "")} ${ABxAC} = ${w}, de norme ${a}. Aire = ${$("\\frac{1}{2}\\|\\overrightarrow{AB}\\wedge\\overrightarrow{AC}\\|")} = ½ × ${a} ${eq} <b>${r}</b> u.a.`,
  ve_pm_q: (A, B) => `Calculer les coordonnées du milieu M du segment [AB], avec A${A} et B${B}.`,
  ve_pm_s: (cs, M) => `Chaque coordonnée est la moyenne de celles de A et de B: ${cs}. M = <b>${M}</b>.`,
  ve_al_q: (A, B, C) => `Les points A${A}, B${B} et C${C} sont-ils alignés?`,
  ve_al_si: (ab, ac, t) => `${AB} = ${ab} et ${AC} = ${ac}. ${$(`\\overrightarrow{AC} = ${t.replace("−", "-")}\\overrightarrow{AB}`)}: ces vecteurs sont colinéaires et ont le point A en commun, donc les points <b>sont</b> alignés.`,
  ve_al_no: (ab, ac, c, t, c2, kab, w) => `${AB} = ${ab} et ${AC} = ${ac}. Si l’on avait ${$("\\overrightarrow{AC} = k\\,\\overrightarrow{AB}")}, la coordonnée ${c} donnerait k = ${t}; mais pour la coordonnée ${c2}, on aurait ${kab}, alors que celle de ${AC} vaut ${w}. Les coordonnées ne sont pas proportionnelles: les points <b>ne sont pas</b> alignés.`,
  ve_pr_q: (u, v) => `Calculer la projection (scalaire) de ${U} = ${u} sur la direction de ${V} = ${v} (arrondir au centième si le résultat n’est pas exact).`,
  ve_pr_s: (d, m, f, exact, r) => `${$("\\mathrm{proj}_{\\vec{v}}\\,\\vec{u} = \\frac{\\vec{u}\\cdot\\vec{v}}{\\|\\vec{v}\\|}")}. ${UV} = ${d}; ${NV} = ${m}. ${$("\\mathrm{proj}_{\\vec{v}}\\,\\vec{u}")} = ${f} ${exact ? "=" : "≈"} <b>${r}</b>${r.startsWith("−") ? ` (elle est négative: l’angle entre ${U} et ${V} est obtus)` : ""}.`,
  ve_cop4_q: (A, B, C, D) => `Les points A${A}, B${B}, C${C} et D${D} sont-ils coplanaires?`,
  ve_cop4_s: (ab, ac, ad) => `Il suffit de voir si les vecteurs ${AB} = ${ab}, ${AC} = ${ac} et ${AD} = ${ad} le sont. `,
  // fin de ve_cop_s remplacée dans les cas « quatre points » et « forment-ils une base ? » (gen : body.replace(ve_cop_rx, …))
  ve_cop_rx: /ils <b>(?:sont|ne sont pas)<\/b> coplanaires[^.]*\./,
  ve_cop4_end: m => m ? "les quatre points <b>ne sont pas</b> dans un même plan." : "les quatre points <b>sont</b> dans un même plan.",
  ve_base_end: m => m ? "les vecteurs <b>forment</b> une base (ils ne sont pas coplanaires: ils sont linéairement indépendants)." : "les vecteurs <b>ne forment pas</b> une base (ils sont coplanaires: l’un est combinaison linéaire des deux autres).",
  ve_base_q: (u, v, w) => `Les vecteurs ${U} = ${u}, ${V} = ${v} et ${W} = ${w} forment-ils une base de l’espace?`,
  ve_tet_s: (ab, ac, ad, det, pl, P, mi, M, mm, am, eq, r) => `${AB} = ${ab}, ${AC} = ${ac} et ${AD} = ${ad}. ${MIXA} = ${det}; Sarrus: termes ajoutés ${pl} = ${P}; termes retranchés ${mi} = ${M}; il vaut ${mm}. ${$("V = \\frac{1}{6}\\left|[\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}]\\right|")} = ${am}/6 ${eq} <b>${r}</b> u.v.`,
  ve_par_q: (u, v) => `Calculer l’aire du parallélogramme construit sur ${U} = ${u} et ${V} = ${v} (arrondir au centième).`,
  ve_par_s: (w, a, r, exact) => `Aire = ${$("\\|\\vec{u}\\wedge\\vec{v}\\|")}, avec ${UxV} = ${w}: ${$("\\|\\vec{u}\\wedge\\vec{v}\\|")} = ${exact ? `<b>${a}</b>` : `${a} ≈ <b>${dec(r)}</b>`} u.a.`,
  ve_mix_q: (u, v, w) => `Calculer le produit mixte ${MIX}, avec ${U} = ${u}, ${V} = ${v} et ${W} = ${w}.`,
  ve_vol_q: (u, v, w) => `Calculer le volume du parallélépipède construit sur ${U} = ${u}, ${V} = ${v} et ${W} = ${w}.`,
  ve_mix_s: (m, vol, det, pl, P, mi, M, diff) => `${MIX} = ${$("\\vec{u}\\cdot(\\vec{v}\\wedge\\vec{w})")} est le déterminant dont les lignes sont les coordonnées de ${U}, ${V} et ${W}: ${det}. Sarrus: termes ajoutés ${pl} = ${P}; termes retranchés ${mi} = ${M}. ` + (vol ? `${MIX} = ${diff} = ${neg(m)}. Le volume est sa valeur absolue: <b>${Math.abs(m)}</b> u.v.` : `${MIX} = ${diff} = <b>${neg(m)}</b>.`),
  ve_cop_q: (u, v, w) => `Les vecteurs ${U} = ${u}, ${V} = ${v} et ${W} = ${w} sont-ils coplanaires?`,
  ve_cop_o: ["Oui", "Non"],
  ve_cop_s: (m, det, pl, P, mi, M) => `Leur produit mixte est le déterminant ${det}. Sarrus: termes ajoutés ${pl} = ${P}; termes retranchés ${mi} = ${M}; il vaut ${neg(m)}. ` + (m ? "Comme il n’est pas nul, ils <b>ne sont pas</b> coplanaires." : "Comme il est nul, ils <b>sont</b> coplanaires (l’un est combinaison linéaire des deux autres)."),
  rp_dos_q: (P, Q) => `Lequel de ces vecteurs est un vecteur directeur de la droite passant par P${P} et Q${Q}?`,
  rp_dos_s: (d, r, g, other) => g > 1 ? `${PQ} = ${d} est un vecteur directeur. En divisant ses coordonnées par ${g}, on obtient un vecteur plus simple, colinéaire: <b>${r}</b>.` : `Un vecteur directeur est <b>${PQ} = ${r}</b> (tout vecteur colinéaire non nul conviendrait aussi, par exemple ${other}).`,
  rp_pert_q: (eq, Q) => `La droite r a pour représentation paramétrique ${eq}. Le point ${Q} appartient-il à la droite r?`,
  rp_pert_s: (on, t, why) => on ? `Oui: avec λ = ${neg(t)}, on obtient exactement ses trois coordonnées.` : `${why} Il <b>n’appartient pas</b> à la droite.`,
  rp_pert_const: (c, p, w) => `Sur la droite, la coordonnée ${c} vaut toujours ${p}, alors que celle du point vaut ${w}.`,
  rp_pert_lam: (c, w, expr, t, c2, v, w2) => `D’après la coordonnée ${c}: ${w} = ${expr} → λ = ${t}. Pour cette valeur de λ, la droite donne ${c2} = ${v}, mais le point a pour coordonnée ${c2} = ${w2}.`,
  rp_pn_q: (P, n) => `Le plan passant par P${P} et de vecteur normal ${Nv} = ${n} a pour équation ax + by + cz + d = 0. Que vaut d?`,
  rp_pn_s: (lhs, P, d, eq) => `Les coefficients de x, y et z sont les coordonnées du vecteur normal: ${lhs} + d = 0. En remplaçant par les coordonnées de P${P}, on obtient <b>d = ${neg(d)}</b>: ${eq}.`,
  rp_3p_q: (A, B, C) => `Écrire l’équation ax + by + cz + d = 0 du plan passant par A${A}, B${B} et C${C}, en prenant comme vecteur normal ${$("\\vec{n} = \\overrightarrow{AB}\\wedge\\overrightarrow{AC}")}, sans le simplifier.`,
  rp_3p_s: (u, v, cr, n, P, subs, D, eq) => `${AB} = ${u} et ${AC} = ${v} sont des vecteurs du plan, donc leur produit vectoriel est normal au plan: ${Nv} = ${cr} = ${n}. Avec A${P}: ${subs} + d = 0 → d = ${D}. Le plan a pour équation <b>${eq}</b>.`,
  rp_rs_q: (r, s) => `Écrire l’équation ax + by + cz + d = 0 du plan qui contient la droite r: ${r} et qui est parallèle à la droite s: ${s}, en prenant comme vecteur normal ${$("\\vec{n} = \\vec{u}\\wedge\\vec{v}")} (vecteurs directeurs de r et de s), sans le simplifier.`,
  rp_rs_s: (u, v, cr, n, P, subs, D, eq) => `Le plan contient la direction de r, ${U} = ${u}, et celle de s, ${V} = ${v} (il est parallèle à s), donc son vecteur normal est orthogonal aux deux: ${$("\\vec{n} = \\vec{u}\\wedge\\vec{v}")} = ${cr} = ${n}. Il passe par le point de r obtenu pour λ = 0, P${P}: ${subs} + d = 0 → d = ${D}. Le plan a pour équation <b>${eq}</b>.`,
  rp_coefs: ["a (coefficient de x)", "b (coefficient de y)", "c (coefficient de z)", "d (terme constant)"],
  rp_simp: (g, nr, eq) => g > 1 ? ` (On peut diviser par ${g}: avec le vecteur normal ${nr}, on obtient ${eq}, qui est le même plan; on le demande ici sans simplifier pour que la réponse soit unique.)` : "",
  rp_pp_q: (a, b) => `Quelle est la position relative des plans ${a} et ${b}?`,
  rp_pp_o: ["Confondus", "Strictement parallèles", "Sécants (suivant une droite)"],
  rp_pp_s: ["Tous leurs coefficients sont proportionnels, le terme constant aussi: <b>confondus</b>.", "Les coefficients de x, y et z sont proportionnels, mais pas le terme constant: <b>strictement parallèles</b>.", "Les vecteurs normaux ne sont pas colinéaires: <b>sécants</b>, ils se coupent suivant une droite."],
  rp_rp_q: (eq, pl) => `Quelle est la position relative de la droite ${eq} et du plan ${pl}?`,
  rp_rp_o: ["La droite est contenue dans le plan", "Strictement parallèles", "Sécants (en un point)"],
  rp_rp_s: (d, n, e, dn, P, subs, pv, k) => `Vecteur directeur de la droite: ${Dv} = ${d}; vecteur normal du plan: ${Nv} = ${n}. ${$("\\vec{d}\\cdot\\vec{n}")} = ${e} = ${dn}. ` + [
    `Il est nul, donc la droite est parallèle au plan ou contenue dans celui-ci. On remplace par son point ${P} dans l’équation du plan: ${subs} = 0. L’équation est vérifiée: la droite est <b>contenue</b> dans le plan.`,
    `Il est nul, donc la droite est parallèle au plan ou contenue dans celui-ci. On remplace par son point ${P} dans l’équation du plan: ${subs} = ${pv} ≠ 0. L’équation n’est pas vérifiée: ils sont <b>strictement parallèles</b>.`,
    `Il n’est pas nul: la droite n’est pas parallèle au plan, ils sont <b>sécants</b> (en un point).`][k],
  rp_rr_q: (r, s) => `Quelle est la position relative des droites r: ${r} et s: ${s}?`,
  rp_rr_o: ["Confondues", "Strictement parallèles", "Sécantes (en un point)", "Non coplanaires"],
  rp_rr_s: (t, u, v, ab, det, pl, mi, m) => `Vecteurs directeurs: ${U} = ${u} (de r) et ${V} = ${v} (de s); A et B sont les points obtenus pour λ = 0 et μ = 0, et ${AB} = ${ab}. ` + [
    `${U} et ${V} sont colinéaires: droites parallèles ou confondues. ${AB} est aussi colinéaire à ${U}, donc B est sur r: <b>confondues</b>.`,
    `${U} et ${V} sont colinéaires: droites parallèles ou confondues. ${AB} n’est pas colinéaire à ${U}, donc B n’est pas sur r: <b>strictement parallèles</b>.`,
    `${U} et ${V} ne sont pas colinéaires: les droites sont sécantes ou non coplanaires. ${MIXR} = ${det}; Sarrus: (${pl}) − (${mi}) = ${m}. Il est nul, donc elles sont dans un même plan: <b>sécantes</b>.`,
    `${U} et ${V} ne sont pas colinéaires: les droites sont sécantes ou non coplanaires. ${MIXR} = ${det}; Sarrus: (${pl}) − (${mi}) = ${m}. Il n’est pas nul, donc elles ne sont pas dans un même plan: <b>non coplanaires</b>.`][t],
  rp_corte_q: (r, pl) => `Déterminer les coordonnées du point d’intersection de la droite ${r} et du plan ${pl}.`,
  rp_corte_s: (nd, c0, t, X) => `On remplace x, y et z de la représentation paramétrique dans l’équation du plan et on regroupe: ${nd === "1" ? "" : nd === "−1" ? "−" : nd}λ${c0 === "0" ? "" : c0.startsWith("−") ? " − " + c0.slice(1) : " + " + c0} = 0 → λ = ${t}. En reportant λ = ${t} dans la représentation paramétrique: <b>${X}</b>.`,
  pm_pp_q: (A, B) => `Calculer la distance entre les points A${A} et B${B}.`,
  pm_pp_s: (u, r) => `AB = ${$("\\|\\overrightarrow{AB}\\|")}, avec ${AB} = ${u}: <b>${r}</b>.`,
  pm_pl_q: (P, pl) => `Calculer la distance du point P${P} au plan ${pl}.`,
  pm_pl_s: (subs, num, sq, m, r) => `d(P, π) = |ax₀ + by₀ + cz₀ + d| / √(a² + b² + c²). Numérateur: |${subs}| = ${num}. Dénominateur: √(${sq}) = ${m}. d(P, π) = ${num}/${m} = <b>${dec(r)}</b>.`,
  pm_2p_q: (a, b) => `Calculer la distance entre les plans parallèles ${a} et ${b}.`,
  pm_2p_pre: (f, eq) => `On commence par rendre égaux les coefficients de x, y et z: en divisant la deuxième équation par ${f < 0 ? `(${neg(f)})` : f}, on obtient ${eq}. `,
  pm_2p_s: (d1, d2, num, sq, m, r) => `Les deux plans ont les mêmes coefficients a, b et c, donc d(π₁, π₂) = |d₁ − d₂| / √(a² + b² + c²) = |${d1} − ${d2.startsWith("−") ? "(" + d2 + ")" : d2}| / √(${sq}) = ${num}/${m} = <b>${dec(r)}</b>.`,
  pm_pr_q: (P, r) => `Calculer la distance du point P${P} à la droite r: ${r} (arrondir au centième).`,
  pm_pr_s: (A, d, ap, c, sa, m, exact, r) => `Sur la droite: le point A${A} (λ = 0) et le vecteur directeur ${Dv} = ${d}, de norme ${m}. ${AP} = ${ap}; ${$("\\overrightarrow{AP}\\wedge\\vec{d}")} = ${c}, de norme ${sa}. ${$("d(P, r) = \\frac{\\|\\overrightarrow{AP}\\wedge\\vec{d}\\|}{\\|\\vec{d}\\|}")} = ${sa}/${m} ${exact ? "=" : "≈"} <b>${r}</b>.`,
  pm_cruz_q: (r, s) => `Les droites r: ${r} et s: ${s} sont non coplanaires. Calculer la distance entre elles (arrondir au centième).`,
  pm_cruz_s: (A, u, B, v, ab, det, pl, mi, m, w, sa, am, exact, r) => `Points et vecteurs directeurs: A${A}, ${U} = ${u} (de r); B${B}, ${V} = ${v} (de s). ${AB} = ${ab}. ${MIXR} = ${det}; Sarrus: (${pl}) − (${mi}) = ${m}. ${UxV} = ${w}, de norme ${sa}. ${$("d(r, s) = \\frac{\\left|[\\overrightarrow{AB}, \\vec{u}, \\vec{v}]\\right|}{\\|\\vec{u}\\wedge\\vec{v}\\|}")} = ${am}/${sa} ${exact ? "=" : "≈"} <b>${r}</b>.`,
  pm_rr_q: (r, s) => `Calculer l’angle formé par les droites r: ${r} et s: ${s}, en degrés (arrondir au dixième).`,
  pm_rr_s: (u, v, dt, nu, nv, d, m, r) => `Vecteurs directeurs (les dénominateurs de l’écriture sous forme de rapports ou les coefficients du paramètre): ${$("\\vec{d_1}")} = ${u} et ${$("\\vec{d_2}")} = ${v}. ${$("\\vec{d_1}\\cdot\\vec{d_2}")} = ${dt}; ${$("\\|\\vec{d_1}\\|")} = ${nu} et ${$("\\|\\vec{d_2}\\|")} = ${nv}. ${$("\\cos\\alpha = \\frac{|\\vec{d_1}\\cdot\\vec{d_2}|}{\\|\\vec{d_1}\\|\\,\\|\\vec{d_2}\\|}")} = ${d}/${m}, donc α ≈ <b>${r}°</b> (l’angle de deux droites est compris entre 0° et 90°, d’où la valeur absolue).`,
  pm_pp_ang_q: (a, b) => `Calculer l’angle formé par les plans ${a} et ${b}, en degrés (arrondir au dixième).`,
  pm_pp_ang_s: (u, v, dt, nu, nv, d, m, r) => `L’angle de deux plans est celui que forment leurs vecteurs normaux: ${$("\\vec{n_1}")} = ${u} et ${$("\\vec{n_2}")} = ${v}. ${$("\\vec{n_1}\\cdot\\vec{n_2}")} = ${dt}; ${$("\\|\\vec{n_1}\\|")} = ${nu} et ${$("\\|\\vec{n_2}\\|")} = ${nv}. ${$("\\cos\\alpha = \\frac{|\\vec{n_1}\\cdot\\vec{n_2}|}{\\|\\vec{n_1}\\|\\,\\|\\vec{n_2}\\|}")} = ${d}/${m}, donc α ≈ <b>${r}°</b>.`,
  pm_rpl_q: (r, pl) => `Calculer l’angle formé par la droite r: ${r} et le plan ${pl}, en degrés (arrondir au dixième).`,
  pm_rpl_s: (u, v, dt, nu, nv, d, m, r) => `Vecteur directeur de la droite: ${Dv} = ${u}; vecteur normal du plan: ${Nv} = ${v}. ${$("\\vec{d}\\cdot\\vec{n}")} = ${dt}; ${$("\\|\\vec{d}\\|")} = ${nu} et ${$("\\|\\vec{n}\\|")} = ${nv}. L’angle avec le plan est le complémentaire de celui que forment ${Dv} et ${Nv}, donc on utilise le sinus: ${$("\\sin\\alpha = \\frac{|\\vec{d}\\cdot\\vec{n}|}{\\|\\vec{d}\\|\\,\\|\\vec{n}\\|}")} = ${d}/${m}, et α ≈ <b>${r}°</b>.`,
  pm_tri_q: (A, B, C) => `Calculer l’aire du triangle de sommets A${A}, B${B} et C${C} (arrondir au centième).`,
  pm_tri_s: (ab, ac, cr, a, eq, r) => `${AB} = ${ab} et ${AC} = ${ac} (extrémité moins origine). ${ABxAC} = ${cr}, de norme ${a}. Aire = ${$("\\frac{1}{2}\\|\\overrightarrow{AB}\\wedge\\overrightarrow{AC}\\|")} = ½ × ${a} ${eq} <b>${r}</b> u.a.`,
  pm_pl_name: pl => `le plan π: ${pl}`,
  pm_r_name: r => `la droite r: ${r}`,
  pm_pj_q: (sym, P, what) => `Déterminer ${sym ? "le <b>symétrique</b>" : "le <b>projeté orthogonal</b>"} du point P${P} ${sym ? `par rapport ${what.replace(/^le /, "au ").replace(/^la /, "à la ")}` : `sur ${what}`}.`,
  pm_pj_s: (P, n, line, nn, c0, lam, H) => `Droite perpendiculaire au plan passant par P (son vecteur directeur est le vecteur normal, ${Nv} = ${n}): ${line}. En remplaçant dans l’équation du plan et en regroupant: ${nn}λ ${c0.startsWith("−") ? "− " + c0.slice(1) : "+ " + c0} = 0 → λ = ${lam}. Le pied de la perpendiculaire, c’est-à-dire le projeté orthogonal, est H = <b>${H}</b>.`,
  pm_pjr_s: (P, d, pl, r, eq, s0, H) => `Plan perpendiculaire à r passant par P (son vecteur normal est le vecteur directeur de r, ${Dv} = ${d}): ${pl}. On y remplace la représentation paramétrique de r (${r}): ${eq} → λ = ${s0}. Ce point de r est le projeté orthogonal: H = <b>${H}</b>.`,
  pm_sym_s: (H, P, Ps) => ` H est le milieu du segment [PP′], où P′ est le symétrique de P, donc P′ = 2H − P = 2 × ${H} − ${P} = <b>${Ps}</b>.`,
  pm_sp_q: (P, Q) => `Déterminer le symétrique du point P${P} par rapport au point Q${Q}.`,
  pm_sp_s: (P, Q, Ps) => `Q est le milieu du segment [PP′], où P′ est le symétrique cherché: P′ = 2Q − P = 2 × ${Q} − ${P} = <b>${Ps}</b>.`,
  pm_pc_q: (r, s) => `Les droites r: ${r} et s: ${s} sont non coplanaires.`,
  pm_pc_qr: ` Déterminer le point R de r le plus proche de s (le pied de la perpendiculaire commune sur r).`,
  pm_pc_qs: ` Déterminer le point S de s le plus proche de r (le pied de la perpendiculaire commune sur s).`,
  pm_pc_qd: ` Calculer la distance entre elles à l’aide de la perpendiculaire commune (arrondir au centième).`,
  pm_pc_s: (r, s, ab, e1, e2, l, m, R0, S0, rs) => `On note A le point de r tel que λ = 0 et ${U} son vecteur directeur; B le point de s tel que μ = 0 et ${V} son vecteur directeur. Points quelconques: R de r (${r}) et S de s (${s}). ${$("\\overrightarrow{RS} = \\overrightarrow{AB} + \\mu\\vec{v} - \\lambda\\vec{u}")}, avec ${AB} = ${ab}. ${RS} doit être orthogonal aux deux vecteurs directeurs: ${$("\\overrightarrow{RS}\\cdot\\vec{u} = 0")} et ${$("\\overrightarrow{RS}\\cdot\\vec{v} = 0")}, ce qui donne, en développant, ${e1} et ${e2}. On résout: λ = ${l} et μ = ${m}, donc R = <b>${R0}</b> et S = <b>${S0}</b>. La perpendiculaire commune est la droite (RS), de vecteur directeur ${RS} = ${rs}.`,
  pm_pc_d: (a, eq, r) => ` La distance est RS = ${a} ${eq} <b>${r}</b>.`,
  pm_tet_q: (A, B, C, D) => `Calculer le volume du tétraèdre de sommets A${A}, B${B}, C${C} et D${D} (arrondir au centième si le résultat n’est pas exact).`,
  pm_tet_s: (m, r, exact) => `${$("V = \\frac{1}{6}\\left|[\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}]\\right|")} = ${m}/6 ${exact ? "=" : "≈"} <b>${dec(r)}</b> u.v.`,
};
const FF = t => t;   // formules : sans changement
// ── Mise en forme (comme i18n/fr/mat10.js ; « · » laissé par le code → « × » ; espace fine après $…$) ──
const FORMULA = /(\$(?!\d[\d.,{}]*[,;:.]?\s+[A-Za-zÀ-ÿ]{2,})[^$\n]+?\$)/;
const g4 = s => s.replace(/(?<![\d√∛∜]|\d[.,]|overline">)\d{4,}(?!\d|<\/sup>)/g, n => window.WA.H.n(+n));
const UNIT = /([\dπ](?:<\/?b>)?) (?=(?:k|h|da|d|c|m)?[mgL][²³]?(?![\wÀ-ÿ’'])|t(?![\wÀ-ÿ’'])|ha(?![\wÀ-ÿ])|min(?![\wÀ-ÿ])|h(?![\wÀ-ÿ’'])|€|°C)/g;
const dots = s => s.replace(/ · /g, " × ").replace(/(?<=[\d)²³⁴])·(?=[\d(−√])/g, " × ").replace(/(?<=\d)·(?=[A-Za-z])/g, "").replace(/·/g, " × ");
const typo = s => dots(g4(s).replace(UNIT, "$1 "))
  .replace(/(?<=[^\s  ])(?<!&[a-zA-Z]+|&#\d+);(?=[\s<]|$)/g, " ;")
  .replace(/(?<=[^\s  ])([:?])(?=[\s<)]|$)/g, " $1")
  .replace(/(?<=[^\s  \d)])!(?=[\s<)]|$)/g, " !")
  .replace(/(\d)[  ]?%/g, "$1 %")
  .replace(/«[   ]?/g, "« ").replace(/[   ]?»/g, " »");
const fx = s => typeof s === "string" ? s.replace(/\$([;:?!])(?=[\s<]|$)/g, (m, c) => "$ " + c).split(FORMULA).map((t, j) => j % 2 ? FF(t)
    : t.replace(/(<\/(?:sup|sub|span)>)([;:?])(?=[\s<]|$)/g, "$1 $2")
      .split(/(<(?!\/?b>)[\s\S]*?>)/).map((q, i) => i % 2 ? q : typo(q)).join("")).join("")
  : Array.isArray(s) ? s.map(fx) : s;
const wrap = o => { for (const k of Object.keys(o)) { const v = o[k];
  if (typeof v === "function") o[k] = (...a) => fx(v(...a));
  else if (typeof v === "string") o[k] = fx(v);
  else if (v && typeof v === "object" && !(v instanceof RegExp)) wrap(v); } };
wrap(T);
Object.assign(S, T);
})();
