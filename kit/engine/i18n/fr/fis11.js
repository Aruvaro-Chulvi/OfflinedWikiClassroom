/* WikiAula — textes de gen/fis11.js (Physique, 1re), en français de France.
   Traduit par le G de 1re (2026-12-12). Lycée : consignes à l’infinitif ou questions directes sans « tu », « on »
   dans les solutions (coordinacion_mat11.md, glossaire R8). Notations des manuels de lycée (glossaire de sciences,
   tables L1 et L2) : vecteur position $\overrightarrow{OM}$ avec $\vec{i}$, $\vec{j}$ ; v_moy ; réaction normale R_N
   (R_mur, R_sol pour l’échelle) ; frottement f, μ_s (statique) et μ_d ; somme des forces ΣF ; constante de raideur k,
   allongement x, longueur à vide ℓ₀ ; F_moy ; moment $\mathcal{M}$ ; levier F_m d_m = F_r d_r ; puissance $\mathcal{P}$
   (P est le poids) ; E_pp, E_m, W(f⃗) ; θ (°C), θ_éq et ΔT (coordinacion_fis11.md, A.1 et B.1) ; c_eau, c_glace,
   L_fus ; Q_ch, Q_fr, T_ch, T_fr ; ΔU = W + Q ; sin, cos, tan ; tr/min. Unités de lycée : m·s⁻¹, m·s⁻², rad·s⁻¹,
   rad·s⁻², N·m⁻¹, N·kg⁻¹, kg·m·s⁻¹, J·kg⁻¹, J·kg⁻¹·K⁻¹. « × » entre nombres, juxtaposition entre grandeurs
   (m g sin α), jamais « · » ailleurs que dans les unités composées.
   Typographie : l’enveloppement final met l’espace fine insécable avant ; : ! ? et %, l’espace insécable entre un
   nombre et son unité et dans « », et groupe les entiers de 4 chiffres et plus (1 000 ; aucun texte ne porte d’année). */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.fis11 = G.fis11 || {};
const NB = "\u00A0", NF = "\u202F";
// Vecteurs (KaTeX) : OM⃗(t) = 3t i⃗ + (2t² + 1) j⃗
const I = "$\\vec{i}$", J = "$\\vec{j}$", OM = "$\\overrightarrow{OM}$", DOM = "$\\Delta\\overrightarrow{OM}$", MOM = "$\\mathcal{M}$", MP = "$\\mathcal{P}$";
const k1 = n => (n === 1 ? "" : n);
const rt = (a, b, d) => `${k1(a)}t ${I} + ${d === "+ 0" ? `${k1(b)}t² ${J}` : `(${k1(b)}t² ${d}) ${J}`}`;
// Nombres avec le signe moins typographique ; entre parenthèses s’ils sont négatifs (pour remplacer dans un calcul)
const nf = n => String(Math.abs(n)).replace(".", ",");
const sn = n => (n < 0 ? "−" : "") + nf(n);
const pn = n => (n < 0 ? `(−${nf(n)})` : nf(n));
// Vecteur « x i⃗ + y j⃗ » sans composante nulle ni « + − »
const vec = (x, y) => {
  if (!x && !y) return "$\\vec{0}$";
  if (!x) return `${sn(y)} ${J}`;
  return y ? `${sn(x)} ${I} ${y < 0 ? "−" : "+"} ${nf(y)} ${J}` : `${sn(x)} ${I}`;
};
// y(t) = d0 + ½ a t² écrit comme un mouvement uniformément accéléré
const mrua = (d0, a2) => (d0 ? `${sn(d0)} + ½ × ${a2} t²` : `½ × ${a2} t²`);
const UNIF = "mouvement rectiligne uniforme", UACC = "mouvement rectiligne uniformément accéléré";
const GK = "(g = 9,8 N·kg⁻¹)", GA = "(g = 9,8 m·s⁻²)";
Object.assign(S, {
  vec,
  ve_q: [(a, b, c, d, t1, t2) => `Un mobile a pour vecteur position ${OM}(t) = ${rt(a, b, d)} (unités SI). Calculer la norme du déplacement (m) entre t = ${t1} s et t = ${t2} s.`,
    (a, b, d, t) => `Un mobile a pour vecteur position ${OM}(t) = ${rt(a, b, d)} (unités SI). Quelle est la valeur de sa vitesse (m·s⁻¹) à t = ${t} s?`,
    (a, b, d, t1, t2) => `Un mobile a pour vecteur position ${OM}(t) = ${rt(a, b, d)} (unités SI). Quelle est la norme de son vecteur vitesse moyenne (m·s⁻¹) entre t = ${t1} s et t = ${t2} s?`],
  ve_s: [(t1, r1, t2, r2, dr, dx, dy, r) => `On remplace t: ${OM}(${t1}) = ${r1} et ${OM}(${t2}) = ${r2} (en m). ${DOM} = ${OM}(${t2}) − ${OM}(${t1}) = ${dr} (en m); $\\|\\Delta\\overrightarrow{OM}\\|$ = √(${pn(dx)}² + ${pn(dy)}²) = <b>${r} m</b>`,
    (a, a2, d0, t, vx, vy, r) => `x = ${k1(a)}t: ${UNIF}, v<sub>x</sub> = ${a} m·s⁻¹. y = ${mrua(d0, a2)}: ${UACC} avec v<sub>0y</sub> = 0 et a<sub>y</sub> = ${a2} m·s⁻², donc v<sub>y</sub> = ${a2}t = ${a2} × ${t} = ${vy} m·s⁻¹. v = √(${vx}² + ${vy}²) = <b>${r} m·s⁻¹</b>`,
    (t1, r1, t2, r2, dr, dt, vm, vx, vy, r) => `${OM}(${t1}) = ${r1} et ${OM}(${t2}) = ${r2} (en m); ${DOM} = ${dr} (en m). $\\vec{v}_\\text{moy}$ = ${DOM}/Δt = (${dr}) / ${dt} = ${vm} (en m·s⁻¹); v<sub>moy</sub> = √(${vx}² + ${vy}²) = <b>${r} m·s⁻¹</b>`],
  it_q: [(v, R, at) => `Une voiture aborde un virage de ${R} m de rayon à ${v} m·s⁻¹ avec une accélération tangentielle de ${at} m·s⁻². Quelle est la norme de son accélération (m·s⁻²)?`,
    (v, R) => `Quelle est l’accélération normale (m·s⁻²) d’un mobile qui roule à ${v} m·s⁻¹ dans un virage de ${R} m de rayon?`,
    (v, an) => `Un train roulant à ${v} m·s⁻¹ ne doit pas dépasser une accélération normale de ${an} m·s⁻². Quel rayon minimal (m) doivent avoir les virages?`],
  it_s: [(v, R, an, at, r) => `a<sub>n</sub> = v²/R = ${v}² / ${R} = ${an} m·s⁻²; les deux composantes sont perpendiculaires: a = √(a<sub>t</sub>² + a<sub>n</sub>²) = √(${at}² + ${an}²) = <b>${r} m·s⁻²</b>`,
    (v, R, r) => `a<sub>n</sub> = v²/R = ${v}² / ${R} = <b>${r} m·s⁻²</b>`,
    (v, an, r) => `a<sub>n</sub> = v²/R ⇒ R = v²/a<sub>n</sub> = ${v}² / ${an} = <b>${r} m</b>`],
  re_q: [(d, vb, vr) => `Une barque traverse une rivière de ${d} m de large en ramant perpendiculairement à la rive à ${vb} m·s⁻¹; le courant va à ${vr} m·s⁻¹. De combien de mètres le courant la fait-il dériver vers l’aval?`,
    (vb, vr) => `Une barque avance à ${vb} m·s⁻¹ par rapport à l’eau, perpendiculairement à la rive, et le courant va à ${vr} m·s⁻¹. Quelle est la valeur de sa vitesse (m·s⁻¹) par rapport à la rive?`,
    (v1, v2) => `Une personne marche à ${v1} m·s⁻¹ sur un tapis roulant qui avance à ${v2} m·s⁻¹ en sens inverse de sa marche. Quelle est sa vitesse (m·s⁻¹) par rapport au sol? (positive dans le sens de la marche)`,
    (vl, vc) => `La pluie tombe verticalement à ${vl} m·s⁻¹ et une voiture avance à ${vc} m·s⁻¹. À quelle vitesse (m·s⁻¹) le conducteur voit-il arriver la pluie?`],
  re_s: [(d, vb, vr, t, r) => `Seule la vitesse vers l’autre rive compte pour traverser: t = d/v<sub>b</sub> = ${d} / ${vb} = ${t} s. Dérive = v<sub>r</sub> t = ${vr} × ${t} = <b>${r} m</b>`,
    (vb, vr, r) => `Les deux vitesses sont perpendiculaires: v = √(v<sub>b</sub>² + v<sub>r</sub>²) = √(${vb}² + ${vr}²) = <b>${r} m·s⁻¹</b>`,
    (v1, v2, r) => `Sens positif: celui de la marche; le tapis va en sens inverse (−${v2} m·s⁻¹): v = ${v1} + (−${v2}) = <b>${r} m·s⁻¹</b>`,
    (vl, vc, r) => `Dans le référentiel de la voiture, la pluie descend à ${vl} m·s⁻¹ et recule en plus à ${vc} m·s⁻¹, perpendiculairement: v′ = √(${vl}² + ${vc}²) = <b>${r} m·s⁻¹</b>`],
  gr_q: (v, t1, t2, t3) => `Une voiture passe de 0 à ${v} m·s⁻¹ en ${t1} s, garde cette vitesse pendant ${t2} s puis freine jusqu’à l’arrêt en ${t3} s. Quelle distance (m) parcourt-elle?`,
  gr_s: (v, t1, t2, t3, a, b, c, r) => `Aire sous la courbe v(t): triangle ½ × ${t1} × ${v} = ${a} m; rectangle ${t2} × ${v} = ${b} m; triangle ½ × ${t3} × ${v} = ${c} m. Total: ${a} + ${b} + ${c} = <b>${r} m</b>`,
  gr_q2: (x1, x2, t1, t2) => `Le graphique x(t) est une droite: la position passe de ${x1} m à ${x2} m entre t = ${t1} s et t = ${t2} s. Quelle est la vitesse (m·s⁻¹)?`,
  gr_s2: (x1, x2, t1, t2, dx, dt, r) => `Coefficient directeur: v = Δx/Δt = (${sn(x2)} − ${pn(x1)}) / (${t2} − ${t1}) = ${sn(dx)} / ${dt} = <b>${r} m·s⁻¹</b>`,
  gr_q3: (v1, v2, t) => `Le graphique v(t) est une droite: la vitesse passe de ${v1} m·s⁻¹ à ${v2} m·s⁻¹ en ${t} s. Quelle est l’accélération (m·s⁻²)?`,
  gr_s3: (v1, v2, t, dv, r) => `Coefficient directeur: a = Δv/Δt = (${v2} − ${v1}) / ${t} = ${dv} / ${t} = <b>${r} m·s⁻²</b>`,
  ho_q: [(v, h) => `On lance une pierre horizontalement à ${v} m·s⁻¹ depuis une hauteur de ${h} m. À quelle distance horizontale (m) du point de lancement touche-t-elle le sol? ${GA}`,
    (h) => `On lance un objet horizontalement depuis une hauteur de ${h} m. Combien de temps (s) met-il pour atteindre le sol? ${GA}`,
    (v, h) => `On lance une balle horizontalement à ${v} m·s⁻¹ depuis une hauteur de ${h} m. Avec quelle vitesse (m·s⁻¹) arrive-t-elle au sol? ${GA}`,
    (h, x) => `À quelle vitesse (m·s⁻¹) une bille doit-elle quitter une table de ${h} m de haut pour tomber à ${x} m du bord? ${GA}`],
  ho_s: [(h, t, v, r) => `Elle atteint le sol quand y = 0: t = √(2h/g) = √(2 × ${h} / 9,8) = ${t} s. x = v₀ t = ${v} × ${t} = <b>${r} m</b>`,
    (h, r) => `Il atteint le sol quand y = 0: h = ½ g t² ⇒ t = √(2h/g) = √(2 × ${h} / 9,8) = <b>${r} s</b>`,
    (h, t, vy, v, r) => `t = √(2 × ${h} / 9,8) = ${t} s; v<sub>y</sub> = g t = 9,8 × ${t} = ${vy} m·s⁻¹ (vers le bas). v = √(v₀² + v<sub>y</sub>²) = √(${v}² + ${vy}²) = <b>${r} m·s⁻¹</b>`,
    (h, t, x, r) => `Durée de la chute: t = √(2 × ${h} / 9,8) = ${t} s. Pendant ce temps, elle avance de x = v₀ t ⇒ v₀ = x/t = ${x} / ${t} = <b>${r} m·s⁻¹</b>`],
  pa_q: [(v, a) => `Un projectile est lancé à ${v} m·s⁻¹ avec un angle de ${a}° par rapport au sol. Quelle hauteur maximale (m) atteint-il? ${GA}`,
    (v, a) => `Un projectile est lancé à ${v} m·s⁻¹ avec un angle de ${a}° par rapport au sol. Quelle est sa portée (m) sur un terrain horizontal? ${GA}`,
    (v, a) => `Un projectile est lancé à ${v} m·s⁻¹ avec un angle de ${a}° par rapport au sol. Combien de temps (s) reste-t-il en l’air? ${GA}`,
    (v) => `Quelle portée maximale (m) peut atteindre un projectile lancé à ${v} m·s⁻¹ sur un terrain horizontal? ${GA}`],
  pa_s: [(v, a, s, vy, r) => `v<sub>0y</sub> = v₀ sin θ = ${v} × sin ${a}° = ${v} × ${s} = ${vy} m·s⁻¹. Au sommet, v<sub>y</sub> = 0: h = v<sub>0y</sub>²/(2g) = ${vy}² / 19,6 = <b>${r} m</b>`,
    (v, a2, v2, s2, r) => `Il part et retombe à la même hauteur: x<sub>max</sub> = v₀² sin 2θ / g = ${v}² × sin ${a2}° / 9,8 = ${v2} × ${s2} / 9,8 = <b>${r} m</b>`,
    (v, a, s, vy, r) => `v<sub>0y</sub> = ${v} × sin ${a}° = ${v} × ${s} = ${vy} m·s⁻¹. La montée et la descente durent autant: t = 2v<sub>0y</sub>/g = 2 × ${vy} / 9,8 = <b>${r} s</b>`,
    (v, r) => `La portée est maximale pour 45° (sin 90° = 1): x<sub>max</sub> = v₀²/g = ${v}² / 9,8 = <b>${r} m</b>`],
  mc_q: [(rpm, R) => `Un disque tourne à ${rpm} tr/min. Quelle est la vitesse linéaire (m·s⁻¹) d’un point situé à ${R} m de l’axe?`,
    (T, R) => `Un point décrit un cercle de ${R} m de rayon avec une période de ${T} s. Quelle est son accélération normale (m·s⁻²)?`,
    (r1, r2, w1) => `Deux roues de ${r1} cm et ${r2} cm de rayon sont reliées par une courroie. Si la première tourne à ${w1} rad·s⁻¹, à combien de rad·s⁻¹ tourne la seconde?`,
    (z1, z2) => `Le plateau d’un vélo a ${z1} dents et le pignon ${z2}. Combien de tours fait la roue à chaque tour de pédalier?`],
  mc_s: [(rpm, w, R, r) => `En rad·s⁻¹: ω = ${rpm} × 2π/60 = ${w} rad·s⁻¹. v = ω R = ${w} × ${R} = <b>${r} m·s⁻¹</b>`,
    (T, w, R, r) => `ω = 2π/T = 2π / ${T} = ${w} rad·s⁻¹; a<sub>n</sub> = ω² R = ${w}² × ${R} = <b>${r} m·s⁻²</b>`,
    (r1, r2, w1, r) => `La courroie ne glisse pas: ω₁R₁ = ω₂R₂ ⇒ ω₂ = ω₁R₁/R₂ = ${w1} × ${r1} / ${r2} = <b>${r} rad·s⁻¹</b> (les cm se simplifient)`,
    (z1, z2, r) => `Le rayon est proportionnel au nombre de dents: le pignon, et avec lui la roue, fait ${z1} / ${z2} = <b>${r}</b> ${parseFloat(String(r).replace(",", ".")) < 2 ? "tour" : "tours"} par tour de pédalier`],
  ma_q: [(w0, w, t) => `Une roue passe de ${w0} rad·s⁻¹ à ${w} rad·s⁻¹ en ${t} s. Quelle est son accélération angulaire (rad·s⁻²)?`,
    (w0, t) => `Un ventilateur qui tourne à ${w0} rad·s⁻¹ s’arrête de façon uniforme en ${t} s. Combien de tours fait-il avant de s’arrêter?`,
    (a, t, R) => `Une roue de ${R} m de rayon démarre avec α = ${a} rad·s⁻². Quelle est la vitesse linéaire (m·s⁻¹) d’un point de sa périphérie au bout de ${t} s?`,
    (rpm, t) => `Une centrifugeuse passe du repos à ${rpm} tr/min en ${t} s. Quelle est son accélération angulaire (rad·s⁻²)?`],
  ma_s: [(w0, w, t, r) => `α = Δω/Δt = (${w} − ${w0}) / ${t} = <b>${r} rad·s⁻²</b>`,
    (w0, t, al, phi, r) => `α = (0 − ${w0}) / ${t} = −${al} rad·s⁻². Sans le temps: ω² − ω₀² = 2αΔφ ⇒ Δφ = (0 − ${w0}²) / (2 × (−${al})) = ${phi} rad (c’est l’aire du triangle sous le graphique ω(t), ½ × ${w0} × ${t}). Nombre de tours = Δφ/2π = ${phi} / 2π = <b>${r}</b>`,
    (a, t, w, R, r) => `ω = ω₀ + α t = 0 + ${a} × ${t} = ${w} rad·s⁻¹; v = ω R = ${w} × ${R} = <b>${r} m·s⁻¹</b>`,
    (rpm, w, t, r) => `ω = ${rpm} × 2π/60 = ${w} rad·s⁻¹; α = Δω/Δt = ${w} / ${t} = <b>${r} rad·s⁻²</b>`],
  ne_q: [(m, F, a) => `On tire une caisse de ${m} kg (sans frottement) avec une force de ${F} N qui fait un angle de ${a}° avec l’horizontale. Quelle accélération (m·s⁻²) acquiert-elle?`,
    (m, F, a) => `On tire une caisse de ${m} kg avec une force de ${F} N qui fait un angle de ${a}° avec l’horizontale. Quelle est la valeur de la réaction normale du support R<sub>N</sub> (N)? ${GK}`,
    (m, f1, f2) => `Un corps de ${m} kg est soumis à $\\vec{F}_1$ = ${f1} ${I} et $\\vec{F}_2$ = ${f2} ${J} (en N). Quelle est la norme de son accélération (m·s⁻²)?`,
    (m, a) => `Un tableau de ${m} kg est suspendu à deux fils symétriques qui font un angle de ${a}° avec l’horizontale. Quelle est la tension (N) de chaque fil? ${GK}`],
  ne_s: [(F, c, fx, m, r) => `Sur l’axe (Ox): F<sub>x</sub> = F cos α = ${F} × ${c} = ${fx} N. ΣF<sub>x</sub> = m a ⇒ a = ${fx} / ${m} = <b>${r} m·s⁻²</b>`,
    (m, F, s, p, fy, r) => `Pas d’accélération verticale: R<sub>N</sub> + F sin α − m g = 0 ⇒ R<sub>N</sub> = m g − F sin α = ${m} × 9,8 − ${F} × ${s} = ${p} − ${fy} = <b>${r} N</b>`,
    (f1, f2, F, m, r) => `$\\sum\\vec{F}$ = ${f1} ${I} + ${f2} ${J} (en N); ΣF = √(${f1}² + ${f2}²) = ${F} N; a = ΣF/m = ${F} / ${m} = <b>${r} m·s⁻²</b>`,
    (m, s, r) => `Horizontalement, les composantes T cos α se compensent. Verticalement: 2T sin α = m g ⇒ T = ${m} × 9,8 / (2 × ${s}) = <b>${r} N</b>`],
  ro_q: [(m, F, mu) => `On tire une caisse de ${m} kg avec une force horizontale de ${F} N; μ = ${mu}. Quelle est son accélération (m·s⁻²)? ${GK}`,
    (a, mu) => `Un bloc descend un plan incliné de ${a}° avec μ = ${mu}. Quelle est son accélération (m·s⁻²)? ${GA}`,
    (a) => `Un livre commence à glisser quand on incline la planche de ${a}°. Que vaut μ<sub>s</sub>?`,
    (m1, m2, mu) => `Un bloc de ${m1} kg posé sur une table (μ = ${mu}) est relié par un fil passant sur une poulie à un autre bloc de ${m2} kg, suspendu. Quelle est l’accélération (m·s⁻²) du système? ${GK}`],
  ro_s: [(m, mu, N, fr, F, r) => `R<sub>N</sub> = m g = ${m} × 9,8 = ${N} N; f = μ R<sub>N</sub> = ${mu} × ${N} = ${fr} N. a = (F − f)/m = (${F} − ${fr}) / ${m} = <b>${r} m·s⁻²</b>`,
    (s, mu, c, r) => `Sens positif vers le bas du plan: m g sin α − μ m g cos α = m a ⇒ a = g (sin α − μ cos α) = 9,8 × (${s} − ${mu} × ${c}) = <b>${r} m·s⁻²</b>`,
    (a, r) => `Sur le point de glisser: m g sin α = μ<sub>s</sub> m g cos α ⇒ μ<sub>s</sub> = tan α = tan ${a}° = <b>${r}</b>`,
    (m1, m2, mu, P2, fr, M, r) => `Sens positif: celui du mouvement. Bloc suspendu: ${m2} × 9,8 − T = ${m2}a. Bloc sur la table: T − ${mu} × ${m1} × 9,8 = ${m1}a. En additionnant: ${P2} − ${fr} = ${M}a ⇒ a = <b>${r} m·s⁻²</b>`],
  ci_q: [(mu, R) => `À quelle vitesse maximale (m·s⁻¹) peut-on prendre un virage plat de ${R} m de rayon si μ<sub>s</sub> = ${mu}? ${GA}`,
    (R, a) => `À quelle vitesse (m·s⁻¹) faut-il prendre un virage de ${R} m de rayon relevé de ${a}° pour ne pas dépendre des frottements? ${GA}`,
    (R) => `Quelle vitesse minimale (m·s⁻¹) doit avoir un wagonnet au sommet d’un looping de ${R} m de rayon? ${GA}`,
    (m, L, f) => `Une pierre de ${m} kg, attachée à une corde de ${L} m, tourne à raison de ${f} ${f === 1 ? "tour" : "tours"} par seconde (dans un plan horizontal, sans tenir compte du poids). Quelle est la tension (N) de la corde?`],
  ci_s: [(mu, R, r) => `La force de frottement latérale est la force dirigée vers le centre: μ<sub>s</sub> m g = m v²/R ⇒ v = √(μ<sub>s</sub> g R) = √(${mu} × 9,8 × ${R}) = <b>${r} m·s⁻¹</b>`,
    (R, a, t, r) => `R<sub>N</sub> cos θ = m g et R<sub>N</sub> sin θ = m v²/R; en divisant, tan θ = v²/(g R) ⇒ v = √(g R tan θ) = √(9,8 × ${R} × tan ${a}°) = √(9,8 × ${R} × ${t}) = <b>${r} m·s⁻¹</b>`,
    (R, r) => `Au sommet, à la vitesse minimale, la réaction du support s’annule: m g = m v²/R ⇒ v = √(g R) = √(9,8 × ${R}) = <b>${r} m·s⁻¹</b>`,
    (f, w, m, L, r) => `ω = 2πf = 2π × ${f} = ${w} rad·s⁻¹. La tension est la force dirigée vers le centre: T = m ω² ℓ = ${m} × ${w}² × ${L} = <b>${r} N</b>`],
  ho2_q: [(L0, L, m) => `Un ressort de longueur à vide ${L0} cm mesure ${L} cm quand on y suspend ${m} g. Que vaut sa constante de raideur k (N·m⁻¹)? ${GK}`,
    (k, m, L0) => `Un ressort de raideur k = ${k} N·m⁻¹ a une longueur à vide de ${L0} cm. Quelle sera sa longueur (cm) quand on y suspendra ${m} kg? ${GK}`,
    (k1, k2) => `Deux ressorts de raideurs ${k1} N·m⁻¹ et ${k2} N·m⁻¹ sont montés en série. Quelle est la raideur équivalente (N·m⁻¹)?`,
    (k1, k2) => `Deux ressorts de raideurs ${k1} N·m⁻¹ et ${k2} N·m⁻¹ sont montés en parallèle. Quelle est la raideur équivalente (N·m⁻¹)?`],
  ho2_s: [(L0, L, x, xm, m, F, r) => `Allongement par rapport à la longueur à vide: x = ${L} − ${L0} = ${x} cm = ${xm} m. À l’équilibre, k x = m g = ${m} × 9,8 = ${F} N ⇒ k = ${F} / ${xm} = <b>${r} N·m⁻¹</b>`,
    (m, k, x, xc, L0, r) => `À l’équilibre, k x = m g ⇒ x = ${m} × 9,8 / ${k} = ${x} m = ${xc} cm. ℓ = ℓ₀ + x = ${L0} + ${xc} = <b>${r} cm</b>`,
    (k1, k2, r) => `En série: 1/k<sub>éq</sub> = 1/k₁ + 1/k₂ ⇒ k<sub>éq</sub> = k₁k₂/(k₁ + k₂) = ${k1} × ${k2} / (${k1} + ${k2}) = <b>${r} N·m⁻¹</b>`,
    (k1, k2, r) => `En parallèle: k<sub>éq</sub> = k₁ + k₂ = ${k1} + ${k2} = <b>${r} N·m⁻¹</b>`],
  im_q: [(m, v, t) => `Une balle de ${m} kg, initialement au repos, part à ${v} m·s⁻¹ après un choc qui dure ${t} s. Quelle force moyenne (N) reçoit-elle?`,
    (m, v1, v2) => `Une balle de ${m} kg heurte un mur à ${v1} m·s⁻¹ et rebondit à ${v2} m·s⁻¹. Quelle est la norme de la variation de sa quantité de mouvement (kg·m·s⁻¹)?`,
    (F, t, m) => `Une force de ${F} N agit pendant ${t} s sur un corps de ${m} kg au repos. Avec quelle vitesse (m·s⁻¹) part-il?`,
    (m, v, t) => `Un passager de ${m} kg qui roule à ${v} m·s⁻¹ est arrêté en ${t} s grâce à l’airbag. Quelle force moyenne (N) subit-il?`],
  im_s: [(m, v, p, t, r) => `Δp = m v − 0 = ${m} × ${v} = ${p} kg·m·s⁻¹; F<sub>moy</sub> = Δp/Δt = ${p} / ${t} = <b>${r} N</b>`,
    (m, v1, v2, r) => `Sens positif vers le mur: elle arrive à +${v1} m·s⁻¹ et repart à −${v2} m·s⁻¹. Δp = m v₂ − m v₁ = ${m} × (−${v2}) − ${m} × ${v1} = −${r} kg·m·s⁻¹; sa norme vaut <b>${r} kg·m·s⁻¹</b>`,
    (F, t, I, m, r) => `I = F Δt = ${F} × ${t} = ${I} N·s = Δp. Il part du repos: v = Δp/m = ${I} / ${m} = <b>${r} m·s⁻¹</b>`,
    (m, v, p, t, r) => `Il passe de ${v} m·s⁻¹ à 0: |Δp| = m v = ${m} × ${v} = ${p} kg·m·s⁻¹; F<sub>moy</sub> = |Δp|/Δt = ${p} / ${t} = <b>${r} N</b>`],
  cp_q: [(m1, m2, v1) => `Deux patineurs de ${m1} kg et ${m2} kg, au repos, se repoussent. Le premier part à ${v1} m·s⁻¹. En prenant comme sens positif celui du premier, quelle est la vitesse (m·s⁻¹, avec son signe) du second?`,
    (M, m, v) => `Un canon de ${M} kg, au repos, tire un projectile de ${m} kg à ${v} m·s⁻¹. En prenant comme sens positif celui du projectile, quelle est la vitesse de recul du canon (m·s⁻¹, avec son signe)?`,
    (m1, v1, m2) => `Une personne de ${m1} kg court à ${v1} m·s⁻¹ et saute sur un chariot de ${m2} kg au repos. À quelle vitesse (m·s⁻¹) avancent-ils ensemble?`,
    (m1, v1, m2) => `Un wagon de ${m1} kg roulant à ${v1} m·s⁻¹ s’attelle à un autre wagon de ${m2} kg à l’arrêt. À quelle vitesse (m·s⁻¹) continuent-ils?`],
  cp_s: [(m1, v1, m2, p, r) => `Avant, la quantité de mouvement totale est nulle. Après: 0 = m₁v₁ + m₂v₂ = ${m1} × ${v1} + ${m2} × v₂ ⇒ v₂ = −${p} / ${m2} = <b>${r} m·s⁻¹</b> (le signe moins: il part en sens inverse)`,
    (M, m, v, p, r) => `Avant, la quantité de mouvement totale est nulle. Après: 0 = m v + M V = ${m} × ${v} + ${M} × V ⇒ V = −${p} / ${M} = <b>${r} m·s⁻¹</b> (il recule)`,
    (m1, v1, m2, p, M, r) => `Avant: ${m1} × ${v1} = ${p} kg·m·s⁻¹ (le chariot, à l’arrêt, n’apporte rien). Après, ensemble: (${m1} + ${m2}) v = ${p} ⇒ v = ${p} / ${M} = <b>${r} m·s⁻¹</b>`,
    (m1, v1, m2, p, M, r) => `Avant: ${m1} × ${v1} = ${p} kg·m·s⁻¹. Après, attelés: (${m1} + ${m2}) v = ${p} ⇒ v = ${p} / ${M} = <b>${r} m·s⁻¹</b>`],
  ch_q: [(m1, v1, m2) => `Une voiture de ${m1} kg roulant à ${v1} m·s⁻¹ heurte une autre voiture de ${m2} kg à l’arrêt et elles restent accrochées. Quelle énergie cinétique (J) est perdue?`,
    (m1, v1, m2) => `Une boule de ${m1} kg roulant à ${v1} m·s⁻¹ subit un choc élastique avec une autre boule de ${m2} kg au repos. Avec quelle vitesse (m·s⁻¹) part la seconde?`,
    (m, M, h) => `Une balle de ${m} g se loge dans un bloc de ${M} kg suspendu, qui monte de ${h} cm. Quelle était la vitesse (m·s⁻¹) de la balle? ${GA}`],
  ch_s: [(m1, v1, m2, v, e1, M, e2, r) => `Quantité de mouvement: ${m1} × ${v1} = (${m1} + ${m2}) v′ ⇒ v′ = ${v} m·s⁻¹. E<sub>c</sub> avant = ½ × ${m1} × ${v1}² = ${e1} J; après = ½ × ${M} × ${v}² = ${e2} J. Énergie perdue ≈ <b>${r} J</b>`,
    (m1, v1, m2, r) => `Choc élastique avec la seconde au repos: v₂′ = 2m₁v₁/(m₁ + m₂) = 2 × ${m1} × ${v1} / (${m1} + ${m2}) = <b>${r} m·s⁻¹</b>`,
    (h, V, m, M, r) => `Montée (l’énergie mécanique se conserve): V = √(2gh) = √(2 × 9,8 × ${h}) = ${V} m·s⁻¹. Choc (la quantité de mouvement se conserve): m v = (m + M) V ⇒ v = (${m} + ${M}) × ${V} / ${m} = <b>${r} m·s⁻¹</b>`],
  mo_q: [(F, d) => `Une force de ${F} N est appliquée perpendiculairement à la barre, à ${d} m de l’axe de rotation. Quel est son moment (N·m)?`,
    (F, d, a) => `Une force de ${F} N est appliquée à ${d} m de l’axe et fait un angle de ${a}° avec la barre. Quel est son moment (N·m)?`,
    (M, d) => `Quelle force (N) faut-il appliquer perpendiculairement, à ${d} m de l’axe, pour obtenir un moment de ${M} N·m?`,
    (F, d) => `On tourne un volant de ${d} m de diamètre en exerçant ${F} N avec chaque main, en sens opposés. Quel est le moment (N·m) du couple exercé?`],
  mo_s: [(F, d, r) => `Force perpendiculaire: le bras de levier est la distance à l’axe. ${MOM} = F d = ${F} × ${d} = <b>${r} N·m</b>`,
    (F, rr, a, s, br, r) => `${MOM} = F r sin θ = ${F} × ${rr} × sin ${a}° = ${F} × ${rr} × ${s} = <b>${r} N·m</b> (le bras de levier est d = r sin θ = ${br} m)`,
    (M, d, r) => `${MOM} = F d ⇒ F = ${MOM}/d = ${M} / ${d} = <b>${r} N</b>`,
    (F, d, r) => `Couple de forces: ${MOM} = F d, avec d la distance entre les deux forces (le diamètre). ${MOM} = ${F} × ${d} = <b>${r} N·m</b>`],
  pl_q: [(m1, d1, m2) => `Sur une balançoire à bascule, un enfant de ${m1} kg est assis à ${d1} m de l’axe. À quelle distance (m) de l’axe, de l’autre côté, doit s’asseoir un adulte de ${m2} kg?`,
    (R, dR, dF) => `Une brouette porte une charge de ${R} N à ${dR} m de la roue; les mains sont à ${dF} m de la roue. Quelle force (N) faut-il exercer?`,
    (L, P, W, d) => `Une planche de ${L} m et de ${P} N repose sur ses extrémités A et B. Une personne de ${W} N se tient à ${d} m de A. Quelle force (N) supporte l’appui B?`],
  pl_s: [(m1, d1, m2, r) => `Moments par rapport à l’axe: ${m1} × g × ${d1} = ${m2} × g × d (g se simplifie) ⇒ d = ${m1} × ${d1} / ${m2} = <b>${r} m</b>`,
    (R, dR, dF, r) => `Moments par rapport à la roue, F<sub>m</sub> d<sub>m</sub> = F<sub>r</sub> d<sub>r</sub>: F<sub>m</sub> × ${dF} = ${R} × ${dR} ⇒ F<sub>m</sub> = ${R} × ${dR} / ${dF} = <b>${r} N</b>`,
    (L, P, Pp, d, L2, sum, r) => `Moments par rapport à A (ainsi R<sub>A</sub> disparaît): R<sub>B</sub> × ${L} = ${Pp} × ${d} + ${P} × ${L2} = ${sum} ⇒ R<sub>B</sub> = ${sum} / ${L} = <b>${r} N</b>`],
  tr_q: [(F, dr) => `Une force $\\vec{F}$ = ${F} (en N) déplace un corps de $\\overrightarrow{AB}$ = ${dr} (en m). Quel est le travail (J) de cette force?`,
    (k, x) => `Quel travail (J) faut-il fournir pour allonger de ${x} m un ressort de raideur k = ${k} N·m⁻¹?`,
    (F, v) => `Une voiture roule à ${v} m·s⁻¹ en compensant une force résistante de ${F} N. Quelle puissance (W) développe le moteur?`,
    (F, d1, d2) => `Une force vaut ${F} N sur ${d1} m, puis diminue linéairement jusqu’à 0 sur ${d2} m. Quel est son travail (J)?`],
  tr_s: [(fx, fy, dx, dy, a, b, r) => `W = $\\vec{F}\\cdot\\overrightarrow{AB}$ = F<sub>x</sub>Δx + F<sub>y</sub>Δy = ${pn(fx)} × ${pn(dx)} + ${pn(fy)} × ${pn(dy)} = ${sn(a)} + ${pn(b)} = <b>${r} J</b>`,
    (k, x, r) => `W = ½ k x² = ½ × ${k} × ${x}² = <b>${r} J</b>`,
    (F, v, r) => `À vitesse constante, le moteur pousse avec une force égale à la force résistante: ${MP} = F v = ${F} × ${v} = <b>${r} W</b>`,
    (F, d1, d2, a, b, r) => `Aire sous la courbe F(x): rectangle ${F} × ${d1} = ${a} J; triangle ½ × ${d2} × ${F} = ${b} J. Total: <b>${r} J</b>`],
  co_q: [(h1, h2) => `Un wagonnet part du repos à ${h1} m de hauteur. Quelle est sa vitesse (m·s⁻¹) à ${h2} m de hauteur, sans frottement? ${GK}`,
    (L) => `On lâche un pendule de ${L} m depuis la position horizontale. Quelle est sa vitesse (m·s⁻¹) au point le plus bas? ${GK}`,
    (k, x, m) => `Un bloc de ${m} kg comprime de ${x} m un ressort de raideur ${k} N·m⁻¹. Quand on le lâche, avec quelle vitesse (m·s⁻¹) part-il? (sans frottement)`,
    (R) => `De quelle hauteur minimale (m) faut-il lâcher un wagonnet pour qu’il passe au sommet d’un looping de ${R} m de rayon? (sans frottement)`],
  co_s: [(h1, h2, dh, r) => `Sans frottement, E<sub>m</sub>(A) = E<sub>m</sub>(B): m g × ${h1} = m g × ${h2} + ½ m v² (m se simplifie) ⇒ v = √(2g(h₁ − h₂)) = √(2 × 9,8 × ${dh}) = <b>${r} m·s⁻¹</b>`,
    (L, r) => `Depuis l’horizontale, il descend d’une hauteur h = ℓ = ${L} m: m g ℓ = ½ m v² ⇒ v = √(2gℓ) = √(2 × 9,8 × ${L}) = <b>${r} m·s⁻¹</b>`,
    (k, x, e, m, r) => `½ k x² = ½ × ${k} × ${x}² = ${e} J, qui devient de l’énergie cinétique: ½ m v² = ${e} ⇒ v = √(2 × ${e} / ${m}) = <b>${r} m·s⁻¹</b>`,
    (R, R2, R5, r) => `Au sommet (hauteur 2R = ${R2} m), la vitesse minimale vérifie v² = g R. Énergie en bas = énergie au sommet: m g h = m g × ${R2} + ½ m g × ${R} ⇒ h = ${R2} + ${R5} = <b>${r} m</b> (2,5R)`],
  ba_q: [(m, h, v) => `Un skieur de ${m} kg descend un dénivelé de ${h} m en partant du repos et arrive en bas à ${v} m·s⁻¹. Quelle énergie (J) a été dissipée par les frottements? ${GK}`,
    (m, v, F) => `Une voiture de ${m} kg roulant à ${v} m·s⁻¹ freine avec une force de ${F} N. Sur quelle distance (m) s’arrête-t-elle?`,
    (m, L, a, mu) => `Un bloc de ${m} kg descend, en partant du repos, un plan de ${L} m incliné de ${a}° avec μ = ${mu}. Avec quelle vitesse (m·s⁻¹) arrive-t-il en bas? ${GK}`,
    (m, h, t, P) => `Une grue soulève ${m} kg à ${h} m de hauteur en ${t} s en consommant ${P} W. Quel est son rendement (%)? ${GK}`],
  ba_s: [(m, h, v, ep, ec, r) => `En haut: E<sub>pp</sub> = m g h = ${m} × 9,8 × ${h} = ${ep} J. En bas: E<sub>c</sub> = ½ m v² = ½ × ${m} × ${v}² = ${ec} J. Énergie dissipée: ${ep} − ${ec} = <b>${r} J</b>`,
    (m, v, F, ec, r) => `Théorème de l’énergie cinétique: −F d = 0 − ½ m v² ⇒ d = ½ × ${m} × ${v}² / ${F} = ${ec} / ${F} = <b>${r} m</b>`,
    (L, s, h, m, ep, mu, c, wr, ec, r) => `h = L sin α = ${L} × ${s} = ${h} m; E<sub>pp</sub> = ${m} × 9,8 × ${h} = ${ep} J. $W(\\vec{f})$ = −μ m g cos α × L = −${mu} × ${m} × 9,8 × ${c} × ${L} = −${wr} J. E<sub>c</sub> = ${ep} − ${wr} = ${ec} J ⇒ v = √(2 × ${ec} / ${m}) = <b>${r} m·s⁻¹</b>`,
    (m, h, u, P, t, c, r) => `Énergie utile: m g h = ${m} × 9,8 × ${h} = ${u} J. Énergie consommée: ${MP} Δt = ${P} × ${t} = ${c} J. η = ${u} / ${c} × 100 % = <b>${r} %</b>`],
  ca_q: [(m1, t1, m2, t2) => `On mélange ${m1} g d’eau à ${t1} °C avec ${m2} g d’eau à ${t2} °C. Quelle est la température d’équilibre (°C)?`,
    (m, t1, mw, t2, te) => `Un morceau de métal de ${m} g à ${t1} °C est plongé dans ${mw} g d’eau à ${t2} °C, et l’équilibre s’établit à ${te} °C. Quelle est la capacité thermique massique du métal (J·kg⁻¹·K⁻¹)? (c<sub>eau</sub> = 4180 J·kg⁻¹·K⁻¹)`,
    (L0, dT) => `Un rail en acier de ${L0} m est chauffé de ${dT} °C. De combien s’allonge-t-il (mm)? (α = 1,2 × 10⁻⁵ K⁻¹)`,
    (m, t) => `Quelle masse de glace (kg) à 0 °C faut-il pour refroidir ${m} kg d’eau de ${t} °C à 0 °C? (L<sub>fus</sub> = 334000 J·kg⁻¹)`],
  ca_s: [(m1, t1, m2, t2, s, M, r) => `ΣQ = 0: ${m1} × (θ<sub>éq</sub> − ${t1}) + ${m2} × (θ<sub>éq</sub> − ${t2}) = 0 (la capacité thermique massique, la même, se simplifie). En développant: ${M} θ<sub>éq</sub> = ${m1} × ${t1} + ${m2} × ${t2} = ${s} ⇒ θ<sub>éq</sub> = ${s} / ${M} = <b>${r} °C</b>`,
    (mw, te, q, m, dt, r) => `L’eau reçoit Q = m c ΔT = ${mw} × 4180 × (${te} − 20) = ${q} J. Le métal cède la même énergie: ${m} × c × (100 − ${te}) = ${q} ⇒ c = ${q} / (${m} × ${dt}) = <b>${r} J·kg⁻¹·K⁻¹</b>`,
    (L0, dT, m, r) => `Δℓ = α ℓ₀ ΔT = 1,2 × 10⁻⁵ × ${L0} × ${dT} = ${m} m = <b>${r} mm</b>`,
    (m, t, q, r) => `L’eau cède Q = m c ΔT = ${m} × 4180 × ${t} = ${q} J. Cette énergie fait fondre la glace: Q = m<sub>glace</sub> L<sub>fus</sub> ⇒ m<sub>glace</sub> = ${q} / 334000 = <b>${r} kg</b>`],
  pp_q: [(Q, P, v1, v2) => `Un gaz reçoit un transfert thermique de ${Q} J et se détend à la pression constante de ${P} Pa, de ${v1} L à ${v2} L. Que vaut ΔU (J)?`,
    (Q) => `Un gaz enfermé dans un récipient rigide reçoit un transfert thermique de ${Q} J. Que vaut ΔU (J)?`,
    (P, v1, v2, Q) => `Un gaz est comprimé à la pression constante de ${P} Pa, de ${v1} L à ${v2} L, et cède un transfert thermique de ${Q} J. Que vaut ΔU (J)?`,
    (W) => `Au cours d’une compression adiabatique, un gaz reçoit un travail de ${W} J. Que vaut ΔU (J)?`],
  pp_s: [(Q, P, v1, v2, dv, W, r) => `Il reçoit un transfert thermique: Q = +${Q} J. Il se détend: ΔV = ${v2} − ${v1} = ${dv} L = ${dv} × 10⁻³ m³; W = −p ΔV = −${P} × ${dv} × 10⁻³ = ${W} J. ΔU = W + Q = ${W} + ${Q} = <b>${r} J</b>`,
    (r) => `Récipient rigide (transformation isochore): ΔV = 0, donc W = 0 et ΔU = Q = <b>${r} J</b>`,
    (P, v1, v2, dv, W, Q, r) => `Il est comprimé: ΔV = ${v2} − ${v1} = −${dv} L = −${dv} × 10⁻³ m³; W = −p ΔV = −${P} × (−${dv} × 10⁻³) = +${W} J. Il cède un transfert thermique: Q = −${Q} J. ΔU = W + Q = ${W} − ${Q} = <b>${r} J</b>`,
    (r) => `Adiabatique: Q = 0. Le travail est reçu par le gaz, W = +${r} J. ΔU = W + Q = <b>${r} J</b>`],
  mq_q: [(tc, tf) => `Quel est le rendement maximal (%) d’un moteur thermique qui fonctionne entre ${tc} °C et ${tf} °C?`,
    (qc, qf) => `Un moteur reçoit ${qc} J de la source chaude par cycle et cède ${qf} J à la source froide. Quel est son rendement (%)?`,
    (qf, w) => `Un réfrigérateur extrait ${qf} J de l’intérieur pour ${w} J d’énergie électrique. Quel est son coefficient de performance (COP)?`,
    (cop, w) => `Une pompe à chaleur de COP = ${cop} consomme ${w} J. Quelle énergie thermique (J) fournit-elle à la maison?`],
  mq_s: [(tc, tf, Tc, Tf, r) => `En kelvins: T<sub>ch</sub> = ${tc} + 273 = ${Tc} K; T<sub>fr</sub> = ${tf} + 273 = ${Tf} K. η = 1 − T<sub>fr</sub>/T<sub>ch</sub> = 1 − ${Tf}/${Tc} = <b>${r} %</b>`,
    (qc, qf, w, r) => `W = Q<sub>ch</sub> − Q<sub>fr</sub> = ${qc} − ${qf} = ${w} J; η = W/Q<sub>ch</sub> = ${w} / ${qc} × 100 % = <b>${r} %</b>`,
    (qf, w, r) => `COP = Q<sub>fr</sub>/W = ${qf} / ${w} = <b>${r}</b>`,
    (cop, w, r) => `Q<sub>ch</sub> = COP × W = ${cop} × ${w} = <b>${r} J</b>`],
});

/* ── Types à plusieurs étapes (ronde M) : ajoutés à la fin de chaque liste, dans l’ordre des indices de gen/fis11.js ── */
// Multiples de π : 0,5 → « π/2 », 1,5 → « 3π/2 », 0,75 → « 3π/4 »
const pi = x => { for (const d of [1, 2, 4]) { const n = Math.round(x * d); if (Math.abs(x * d - n) < 1e-9) { if (!n) return "0"; const t = (n === 1 ? "" : n) + "π"; return d === 1 ? t : `${t}/${d}`; } } return nf(x) + "π"; };
const yLin = (b, ds) => (ds === "+ 0" ? `${k1(b)}t ${J}` : `(${k1(b)}t ${ds}) ${J}`);
const tx = a => (a === 1 ? "x" : `x/${a}`);
const dsx = ds => (ds === "+ 0" ? "" : ` ${ds}`);
// Fraction simplifiée n/d comme coefficient : 2/4 → « (1/2) », 4/4 → « » (vaut 1), 8/4 → « 2 »
const gcd = (x, y) => (y ? gcd(y, x % y) : x);
const fr2 = (n, d) => { const m = gcd(n, d), p = n / m, q = d / m; return q === 1 ? k1(p) : `(${p}/${q})`; };
Object.assign(S, {
  pi,
  dondePi: red => ({ 0: " (à droite du centre)", 0.5: " (en haut)", 1: " (à gauche)", 1.5: " (en bas)" })[red] || "",
  tray: ["Une droite", "Une parabole", "Un cercle"],
  gr_f: ["Déplacement (m)", "Distance parcourue (m)"],
  gr_q4: (v0, t) => `On lance une balle vers le haut à ${v0} m·s⁻¹ (g = 10 m·s⁻²). À l’aide du graphique v(t), calculer son déplacement et la distance qu’elle parcourt (m) entre t = 0 s et t = ${t} s.`,
  gr_s4: (v0, ts, t, up, tb, vt, dn, dx, dist) => `Le graphique v(t) est une droite qui part de ${v0} m·s⁻¹ avec un coefficient directeur −10 et coupe l’axe en t = ${v0}/10 = ${ts} s (le point le plus haut). Montée: triangle ½ × ${ts} × ${v0} = ${up} m, au-dessus de l’axe. Descente: en ${tb} s, elle atteint −${vt} m·s⁻¹; triangle ½ × ${tb} × ${vt} = ${dn} m, sous l’axe. Déplacement = ${up} − ${dn} = <b>${dx} m</b>; distance = ${up} + ${dn} = <b>${dist} m</b>`,
  gr_q5: (x0, v0, a, t) => `Un mobile se trouve en x₀ = ${x0} m ${v0 ? `avec v₀ = ${v0} m·s⁻¹` : "au repos"} et accélère à ${a} m·s⁻² pendant ${t} s. À l’aide des aires sous les graphiques a(t) et v(t), déterminer sa position finale (m).`,
  gr_s5: (x0, v0, a, t, dv, v, dx, r) => `Aire sous a(t): ${a} × ${t} = ${dv} m·s⁻¹, donc à la fin v = ${v0} + ${dv} = ${v} m·s⁻¹. Aire sous v(t) (${v0 ? "trapèze" : "triangle"}): (${v0} + ${v}) / 2 × ${t} = ${dx} m. x = x₀ + Δx = ${x0} + ${dx} = <b>${r} m</b>`,
});
S.ve_q.push(
  (a, c, b, d) => `Un mobile a pour vecteur position ${OM}(t) = ${c ? `(${k1(a)}t + ${k1(c)}t²) ${I}` : `${k1(a)}t ${I}`} + ${d === "+ 0" ? `${k1(b)}t² ${J}` : `(${k1(b)}t² ${d}) ${J}`} (unités SI). Quelle est la norme de son accélération (m·s⁻²)?`,
  (a, b, d, t) => `Un mobile a pour vecteur position ${OM}(t) = ${rt(a, b, d)} (unités SI). Quel angle (°) son vecteur vitesse fait-il avec l’axe (Ox) à t = ${t} s?`,
  (kind, a, b, d, R) => `Un mobile a pour vecteur position ${OM}(t) = ${kind === 2 ? `${R} cos t ${I} + ${R} sin t ${J}` : `${k1(a)}t ${I} + ${kind === 0 ? yLin(b, d) : (d === "+ 0" ? `${k1(b)}t² ${J}` : `(${k1(b)}t² ${d}) ${J}`)}`} (unités SI). Quelle est la forme de sa trajectoire?`);
S.ve_s.push(
  (a, c, b, d0, ax, ay, va, r) => `${c ? `x = ${k1(a)}t + ½ × ${ax} t²: mouvement uniformément accéléré, a<sub>x</sub> = ${ax} m·s⁻²` : `x = ${k1(a)}t: ${UNIF}, a<sub>x</sub> = 0`}. y = ${mrua(d0, ay)}: mouvement uniformément accéléré, a<sub>y</sub> = ${ay} m·s⁻². $\\vec{a}$ = ${va} (en m·s⁻², constant); a = √(${ax}² + ${ay}²) = <b>${r} m·s⁻²</b>`,
  (a, a2, d0, t, vy, tg, r) => `x = ${k1(a)}t: ${UNIF}, v<sub>x</sub> = ${a} m·s⁻¹. y = ${mrua(d0, a2)}: ${UACC}, v<sub>y</sub> = ${a2}t = ${a2} × ${t} = ${vy} m·s⁻¹. tan α = v<sub>y</sub>/v<sub>x</sub> = ${vy} / ${a} = ${tg} ⇒ α = arctan ${tg} = <b>${r}°</b>`,
  (kind, a, b, ds, R) => kind === 2 ? `x² + y² = ${R}² cos² t + ${R}² sin² t = ${R}² (cos² t + sin² t) = ${R * R}: c’est un <b>cercle</b> de rayon ${R} m centré sur l’origine`
    : kind === 0 ? `De x = ${k1(a)}t, on tire t = ${tx(a)}; en remplaçant, y = ${b === 1 ? "" : `${b} × `}${tx(a)}${dsx(ds)}: y est une fonction affine de x, c’est une <b>droite</b>`
    : `De x = ${k1(a)}t, on tire t = ${tx(a)}; en remplaçant, y = ${a === 1 ? `${k1(b)}x²${dsx(ds)}` : `${b === 1 ? "" : `${b} × `}(x/${a})²${dsx(ds)} = ${fr2(b, a * a)}x²${dsx(ds)}`}: x apparaît au carré, c’est une <b>parabole</b>`);
S.it_q.push(
  (v, R, at) => `Une voiture aborde un virage de ${R} m de rayon à ${v} m·s⁻¹ tout en freinant avec une décélération de ${at} m·s⁻². Quelle est la norme de son accélération (m·s⁻²)?`,
  (v, R, at, frena) => `Une voiture aborde un virage de ${R} m de rayon à ${v} m·s⁻¹ tout en ${frena ? "freinant" : "accélérant"} à raison de ${at} m·s⁻². Quel angle (°) son accélération fait-elle avec la tangente à la trajectoire?`);
S.it_s.push(
  (v, R, an, at, r) => `Elle freine: a<sub>t</sub> = −${at} m·s⁻². a<sub>n</sub> = v²/R = ${v}² / ${R} = ${an} m·s⁻². Les deux composantes sont perpendiculaires: a = √((−${at})² + ${an}²) = <b>${r} m·s⁻²</b> (en élevant au carré, le signe disparaît)`,
  (v, R, an, at, tg, r, frena) => `a<sub>n</sub> = v²/R = ${v}² / ${R} = ${an} m·s⁻²; |a<sub>t</sub>| = ${at} m·s⁻². tan φ = a<sub>n</sub>/|a<sub>t</sub>| = ${an} / ${at} = ${tg} ⇒ φ = <b>${r}°</b>, vers l’intérieur du virage et vers ${frena ? "l’arrière (elle freine)" : "l’avant (elle accélère)"}`);
S.re_q.push(
  (vb, vr) => `Une barque avance à ${vb} m·s⁻¹ par rapport à l’eau et le courant va à ${vr} m·s⁻¹. Quel angle (°) avec la perpendiculaire à la rive doit-elle prendre, vers l’amont, pour arriver juste en face?`,
  (d, vb, vr) => `Une barque avance à ${vb} m·s⁻¹ par rapport à l’eau sur une rivière de ${d} m de large dont le courant va à ${vr} m·s⁻¹. Si elle se dirige vers l’amont pour arriver juste en face, combien de temps (s) met-elle pour traverser?`,
  (vl, vc) => `La pluie tombe verticalement à ${vl} m·s⁻¹ et une voiture avance à ${vc} m·s⁻¹. Quel angle (°) avec la verticale font les gouttes que le conducteur voit arriver?`);
S.re_s.push(
  (vb, vr, s, r) => `La composante de la vitesse de la barque le long de la rivière doit compenser le courant: v<sub>b</sub> sin θ = v<sub>r</sub> ⇒ sin θ = ${vr} / ${vb} = ${s} ⇒ θ = <b>${r}°</b>`,
  (d, vb, vr, s, th, vu, r) => `Pour ne pas dériver: sin θ = v<sub>r</sub>/v<sub>b</sub> = ${vr} / ${vb} = ${s} ⇒ θ = ${th}°. Seule la composante v<sub>b</sub> cos θ = ${vb} × cos ${th}° = ${vu} m·s⁻¹ sert à traverser. t = ${d} / ${vu} = <b>${r} s</b>`,
  (vl, vc, tg, r) => `Dans le référentiel de la voiture, la pluie descend à ${vl} m·s⁻¹ et recule en plus à ${vc} m·s⁻¹: tan α = ${vc} / ${vl} = ${tg} ⇒ α = <b>${r}°</b> avec la verticale`);
S.pa_q.push(
  (v, a, t) => `Un projectile est lancé à ${v} m·s⁻¹ avec un angle de ${a}° par rapport au sol. À quelle hauteur (m) se trouve-t-il au bout de ${t} s? ${GA}`,
  (v, a, d) => `Un ballon est lancé à ${v} m·s⁻¹ avec un angle de ${a}° par rapport au sol. À quelle hauteur (m) passe-t-il quand il a avancé de ${d} m horizontalement? ${GA}`,
  (v, a, h0) => `Depuis une hauteur de ${h0} m, on lance une pierre à ${v} m·s⁻¹ avec un angle de ${a}° au-dessus de l’horizontale. À quelle distance horizontale (m) retombe-t-elle? ${GA}`);
S.pa_s.push(
  (v, a, s, vy, t, p1, p2, r) => `v<sub>0y</sub> = ${v} × sin ${a}° = ${v} × ${s} = ${vy} m·s⁻¹. y = v<sub>0y</sub> t − ½ g t² = ${vy} × ${t} − 4,9 × ${t}² = ${p1} − ${p2} = <b>${r} m</b>`,
  (v, a, c, s, vx, vy, d, t, p1, p2, r) => `v<sub>0x</sub> = ${v} × cos ${a}° = ${v} × ${c} = ${vx} m·s⁻¹; v<sub>0y</sub> = ${v} × sin ${a}° = ${v} × ${s} = ${vy} m·s⁻¹. Condition x = ${d}: t = ${d} / ${vx} = ${t} s. À cet instant, y = ${vy} × ${t} − 4,9 × ${t}² = ${p1} − ${p2} = <b>${r} m</b>`,
  (v, a, h0, vx, vy, disc, t, tn, r) => `v<sub>0x</sub> = ${v} × cos ${a}° = ${vx} m·s⁻¹; v<sub>0y</sub> = ${v} × sin ${a}° = ${vy} m·s⁻¹. Elle atteint le sol quand y = 0: 0 = ${h0} + ${vy}t − 4,9t², c’est-à-dire 4,9t² − ${vy}t − ${h0} = 0. t = (${vy} ± √(${vy}² + 4 × 4,9 × ${h0})) / 9,8 = (${vy} ± ${disc}) / 9,8; la racine négative (${tn} s) ne convient pas: t = ${t} s. x = ${vx} × ${t} = <b>${r} m</b>`);
S.mc_q.push(
  (p0, w, t) => `Un point part de φ₀ = ${p0} rad et tourne à ω = ${w} rad·s⁻¹. Combien de tours a-t-il faits au bout de ${t} s?`,
  (p0, w, t) => `Un point part de φ₀ = ${p0} rad et tourne à ω = ${w} rad·s⁻¹ (angles mesurés depuis le demi-axe des x positifs, dans le sens trigonométrique). Quel angle (rad, entre 0 et 2π) repère sa position au bout de ${t} s?`);
S.mc_s.push(
  (w, t, dphi, turns) => `Angle balayé: Δφ = ω t = ${w} × ${t} = ${dphi} rad. Nombre de tours = Δφ/2π = <b>${turns}</b> (φ₀ ne compte pas: il indique seulement le point de départ)`,
  (p0, w, t, phi, n, red, r, donde) => `φ = φ₀ + ω t = ${p0} + ${w} × ${t} = ${phi} rad. ${n ? `On retire ${n} tour${n > 1 ? "s" : ""} complet${n > 1 ? "s" : ""} (2π chacun): ` : "L’angle est déjà entre 0 et 2π: "}${red === "0" ? "φ = <b>0 rad</b>" : `φ = ${red} rad ≈ <b>${r} rad</b>`}${donde}`);
S.ma_q.push(
  (al, R, t) => `Une centrifugeuse démarre depuis le repos avec α = ${al} rad·s⁻². Quelle est la norme de l’accélération (m·s⁻²) d’un point situé à ${R} m de l’axe au bout de ${t} s?`,
  (v, t, R) => `Une voiture passe de 0 à ${v} m·s⁻¹ en ${t} s avec des roues de ${R} m de rayon qui roulent sans glisser. Quelle est l’accélération angulaire (rad·s⁻²) des roues?`);
S.ma_s.push(
  (al, t, w, R, at, an, r) => `ω = α t = ${al} × ${t} = ${w} rad·s⁻¹. a<sub>t</sub> = α R = ${al} × ${R} = ${at} m·s⁻²; a<sub>n</sub> = ω² R = ${w}² × ${R} = ${an} m·s⁻². a = √(${at}² + ${an}²) = <b>${r} m·s⁻²</b>`,
  (v, t, a, R, r) => `Accélération de la voiture: a = Δv/Δt = ${v} / ${t} = ${a} m·s⁻². Roulement sans glissement: a = α R ⇒ α = a/R = ${a} / ${R} = <b>${r} rad·s⁻²</b>`);
S.ne_q.push(
  (m, a, sube) => `Une personne de ${m} kg se tient sur un pèse-personne dans un ascenseur qui démarre vers le ${sube ? "haut" : "bas"} avec une accélération de ${a} m·s⁻². Quelle force (N) indique le pèse-personne? ${GK}`,
  (m, a) => `Un bloc de ${m} kg descend sans frottement un plan incliné de ${a}°. Quelle est son accélération (m·s⁻²)? ${GA}`,
  (P, a1, a2) => `Une lampe de ${P} N est suspendue à deux fils qui font des angles de ${a1}° et de ${a2}° avec le plafond. Quelle est la tension (N) du fil à ${a1}°?`);
S.ne_s.push(
  (m, a, sube, r) => sube ? `Axe vertical orienté vers le haut; l’accélération est dirigée vers le haut: R<sub>N</sub> − m g = m a ⇒ R<sub>N</sub> = m(g + a) = ${m} × (9,8 + ${a}) = <b>${r} N</b> (plus que son poids)`
    : `Axe vertical orienté vers le haut; l’accélération est dirigée vers le bas (−${a} m·s⁻²): R<sub>N</sub> − m g = m × (−a) ⇒ R<sub>N</sub> = m(g − a) = ${m} × (9,8 − ${a}) = <b>${r} N</b> (moins que son poids)`,
  (a, s, r) => `Axes parallèle et perpendiculaire au plan. Le long du plan, seule la composante m g sin α agit: m g sin α = m a ⇒ a = g sin α = 9,8 × sin ${a}° = 9,8 × ${s} = <b>${r} m·s⁻²</b> (la masse se simplifie)`,
  (a1, a2, c1, c2, q, s1, s2, P, den, r) => `Les fils ne sont pas symétriques: il faut utiliser les deux axes. Sur (Ox): T₁ cos ${a1}° = T₂ cos ${a2}° ⇒ T₂ = T₁ × ${c1} / ${c2} = ${q} T₁. Sur (Oy): T₁ sin ${a1}° + T₂ sin ${a2}° = ${P} ⇒ T₁ × (${s1} + ${q} × ${s2}) = ${P} ⇒ T₁ = ${P} / ${den} = <b>${r} N</b>`);
S.ro_q.push(
  (m, F, me, md) => `On pousse une caisse de ${m} kg avec une force horizontale de ${F} N; μ<sub>s</sub> = ${me} et μ<sub>d</sub> = ${md}. Quelle accélération (m·s⁻²) acquiert-elle? (écrire 0 si elle ne bouge pas; g = 9,8 N·kg⁻¹)`,
  (v0, a, mu) => `On lance un bloc à ${v0} m·s⁻¹ vers le haut d’un plan incliné de ${a}° avec μ = ${mu}. Quelle distance (m) parcourt-il avant de s’arrêter? ${GA}`,
  (m1, a, mu, m2) => `Un bloc de ${m1} kg posé sur un plan incliné de ${a}° (μ = ${mu}) est relié par un fil, qui passe sur une poulie en haut du plan, à un autre bloc de ${m2} kg, suspendu. Quelle est l’accélération (m·s⁻²) du système? ${GK}`,
  (m, a, me) => `Un bloc de ${m} kg est immobile sur un plan incliné de ${a}°, avec μ<sub>s</sub> = ${me}. Quelle est la valeur de la force de frottement (N)? ${GK}`);
S.ro_s.push(
  (m, N, me, Fe, F, moves, md, Fd, r) => `R<sub>N</sub> = m g = ${m} × 9,8 = ${N} N. Frottement statique maximal: μ<sub>s</sub> R<sub>N</sub> = ${me} × ${N} = ${Fe} N. ` + (moves
    ? `${F} N &gt; ${Fe} N: la caisse se met en mouvement, et dès lors c’est le frottement dynamique qui agit, μ<sub>d</sub> R<sub>N</sub> = ${md} × ${N} = ${Fd} N. a = (${F} − ${Fd}) / ${m} = <b>${r} m·s⁻²</b>`
    : `${F} N &lt; ${Fe} N: <b>elle ne bouge pas</b> (a = 0). Le frottement vaut ${F} N, juste ce qu’il faut, et non ${Fe} N`),
  (s, mu, c, ac, v0, r) => `Pendant la montée, la composante du poids le long du plan (m g sin α) et le frottement (μ m g cos α) sont tous deux dirigés vers le bas du plan. Avec le sens positif vers le haut du plan: a = −g (sin α + μ cos α) = −9,8 × (${s} + ${mu} × ${c}) = −${ac} m·s⁻². Il s’arrête quand v = 0: 0 − ${v0}² = 2 × (−${ac}) × d ⇒ d = <b>${r} m</b>`,
  (m1, m2, a, mu, P2, Px, fr, M, net, r) => `Le bloc de ${m2} kg descend (sens positif vers le bas): ${m2} × 9,8 − T = ${m2}a. Celui du plan monte (sens positif vers le haut du plan): T − ${m1} × 9,8 × sin ${a}° − ${mu} × ${m1} × 9,8 × cos ${a}° = ${m1}a. En additionnant, T disparaît: ${P2} − ${Px} − ${fr} = ${M}a ⇒ ${net} = ${M}a ⇒ a = <b>${r} m·s⁻²</b>`,
  (a, tg, me, m, s, r, max) => `tan ${a}° = ${tg} &lt; μ<sub>s</sub> = ${me}: le bloc ne glisse pas. Le frottement statique prend juste la valeur nécessaire pour le retenir: f = m g sin α = ${m} × 9,8 × ${s} = <b>${r} N</b> (et non la valeur maximale μ<sub>s</sub> m g cos α = ${max} N)`);
S.ci_q.push(
  (m, R, v) => `Une personne de ${m} kg passe au point le plus bas d’un looping de ${R} m de rayon à ${v} m·s⁻¹. Quelle force (N) le siège exerce-t-il sur elle? ${GK}`,
  (m, R, v) => `Une voiture de ${m} kg passe à ${v} m·s⁻¹ au sommet d’un dos-d’âne de ${R} m de rayon. Quelle est la réaction normale R<sub>N</sub> (N) de la route? ${GK}`);
S.ci_s.push(
  (m, v, R, vr, r, k) => `En bas, le centre est au-dessus: avec l’axe orienté vers le haut, R<sub>N</sub> − m g = m v²/R ⇒ R<sub>N</sub> = m(g + v²/R) = ${m} × (9,8 + ${v}²/${R}) = ${m} × (9,8 + ${vr}) = <b>${r} N</b>, environ ${k} fois son poids`,
  (m, v, R, vr, r, vmax) => `Au sommet, le centre est en dessous: avec l’axe orienté vers le bas, m g − R<sub>N</sub> = m v²/R ⇒ R<sub>N</sub> = m(g − v²/R) = ${m} × (9,8 − ${v}²/${R}) = ${m} × (9,8 − ${vr}) = <b>${r} N</b>, moins que son poids (elle décollerait à √(g R) = ${vmax} m·s⁻¹)`);
S.ho2_q.push((m, k, a, sube) => `À un dynamomètre (un ressort de raideur k = ${k} N·m⁻¹) est suspendue une masse de ${m} kg, dans un ascenseur qui démarre vers le ${sube ? "haut" : "bas"} avec une accélération de ${a} m·s⁻². De combien le ressort s’allonge-t-il (cm)? ${GK}`);
S.ho2_s.push((m, a, sube, F, k, x, r) => `Axe orienté vers le haut: k x − m g = m × ${sube ? a : `(−${a})`} ⇒ k x = m(g ${sube ? "+" : "−"} a) = ${m} × (9,8 ${sube ? "+" : "−"} ${a}) = ${F} N. x = ${F} / ${k} = ${x} m = <b>${r} cm</b>`);
S.im_q.push((m, v1, v2, t) => `Une balle de ${m} kg heurte un mur à ${v1} m·s⁻¹ et rebondit à ${v2} m·s⁻¹; le contact dure ${t} s. Quelle force moyenne (N, en norme) le mur exerce-t-il sur elle?`);
S.im_s.push((m, v1, v2, dp, t, r) => `Sens positif vers le mur: elle arrive à +${v1} m·s⁻¹ et repart à −${v2} m·s⁻¹. Δp = ${m} × (−${v2}) − ${m} × ${v1} = −${dp} kg·m·s⁻¹. F<sub>moy</sub> = Δp/Δt = −${dp} / ${t}: sa norme vaut <b>${r} N</b>, et elle est dirigée à l’opposé du mur`);
S.cp_q.push(
  (m1, v1, m2, v2) => `Un wagon de ${m1}${NB}t roulant à ${v1} m·s⁻¹ heurte un autre wagon de ${m2}${NB}t qui arrive en sens inverse à ${v2} m·s⁻¹, et ils s’attellent. En prenant comme sens positif celui du premier, quelle est leur vitesse (m·s⁻¹, avec son signe) après le choc?`,
  (M, m1, v1, m2, v2, m3) => `Un objet de ${M} kg au repos explose en trois morceaux. L’un, de ${m1} kg, part à ${v1} m·s⁻¹ vers l’est et un autre, de ${m2} kg, à ${v2} m·s⁻¹ vers le nord. Quelle est la valeur de la vitesse (m·s⁻¹) du troisième, de ${m3} kg?`);
S.cp_s.push(
  (m1, v1, m2, v2, p1, p2, p, M, r, pos) => `Le second va en sens inverse: −${v2} m·s⁻¹. Avant: ${m1} × ${v1} + ${m2} × (−${v2}) = ${p1} − ${p2} = ${p}${NB}t·m·s⁻¹ (les tonnes se simplifient à la fin). Après, attelés: (${m1} + ${m2}) v′ = ${p} ⇒ v′ = ${p} / ${M} = <b>${r} m·s⁻¹</b> (${pos ? "ils continuent dans le sens du premier" : "le signe moins: ils continuent dans le sens du second"})`,
  (m1, v1, m2, v2, px, py, p3, m3, r) => `Avant, la quantité de mouvement totale est nulle. Sur l’axe (Ox), vers l’est: 0 = ${m1} × ${v1} + p<sub>3x</sub> ⇒ p<sub>3x</sub> = −${px} kg·m·s⁻¹. Sur l’axe (Oy), vers le nord: 0 = ${m2} × ${v2} + p<sub>3y</sub> ⇒ p<sub>3y</sub> = −${py} kg·m·s⁻¹. p₃ = √(${px}² + ${py}²) = ${p3} kg·m·s⁻¹ ⇒ v₃ = ${p3} / ${m3} = <b>${r} m·s⁻¹</b>, vers le sud-ouest`);
S.ch_q.push(
  (m1, v1, m2) => `Une boule de ${m1} kg roulant à ${v1} m·s⁻¹ subit un choc élastique avec une autre boule de ${m2} kg au repos. En prenant comme sens positif le sens initial, quelle est la vitesse (m·s⁻¹, avec son signe) de la première après le choc?`,
  (m1, v1, m2, v2) => `Une voiture de ${m1} kg roulant à ${v1} m·s⁻¹ heurte de face une autre voiture de ${m2} kg qui roule à ${v2} m·s⁻¹ en sens inverse, et elles restent accrochées. En prenant comme sens positif celui de la première, quelle est leur vitesse (m·s⁻¹, avec son signe) après le choc?`,
  (h, h2) => `Une balle tombe d’une hauteur de ${h} m et rebondit jusqu’à ${h2} m. Que vaut le coefficient de restitution du choc avec le sol? ${GA}`,
  (a, b, c, d) => `Deux boules se rapprochent de face: la première à ${a} m·s⁻¹ et la seconde à ${b} m·s⁻¹. Après le choc, elles s’éloignent: la première rebondit à ${c} m·s⁻¹ et la seconde à ${d} m·s⁻¹. Que vaut le coefficient de restitution?`);
S.ch_s.push(
  (m1, m2, v1, dm, M, r, neg, v2) => `v₁′ = (m₁ − m₂)/(m₁ + m₂) × v₁ = (${m1} − ${m2}) / (${m1} + ${m2}) × ${v1} = ${sn(dm)} / ${M} × ${v1} = <b>${r} m·s⁻¹</b>${neg ? " (négative: elle rebondit vers l’arrière, car elle est plus légère)" : " (elle continue vers l’avant, plus lentement)"}. La seconde part à v₂′ = 2m₁v₁/(m₁ + m₂) = ${v2} m·s⁻¹`,
  (m1, v1, m2, v2, p1, p2, p, M, r, pos) => `La seconde va en sens inverse: −${v2} m·s⁻¹. ${m1} × ${v1} + ${m2} × (−${v2}) = ${p1} − ${p2} = ${p} kg·m·s⁻¹ = (${m1} + ${m2}) v′ ⇒ v′ = ${p} / ${M} = <b>${r} m·s⁻¹</b> (${pos ? "elles continuent dans le sens de la première" : "le signe moins: elles continuent dans le sens de la seconde"})`,
  (h, v, h2, v2, r) => `Elle arrive à v = √(2gh) = √(2 × 9,8 × ${h}) = ${v} m·s⁻¹ et repart à v′ = √(2 × 9,8 × ${h2}) = ${v2} m·s⁻¹. Le sol ne bouge pas: e = ${v2} / ${v} = <b>${r}</b> (c’est √(h′/h))`,
  (a, b, c, d, ab, cd, r) => `Elles se rapprochaient à ${a} + ${b} = ${ab} m·s⁻¹; elles s’éloignent à ${c} + ${d} = ${cd} m·s⁻¹. e = vitesse de séparation / vitesse de rapprochement = ${cd} / ${ab} = <b>${r}</b>`);
S.co_q.push(
  (L, a) => `On lâche un pendule de ${L} m quand il fait un angle de ${a}° avec la verticale. Quelle est sa vitesse (m·s⁻¹) quand il passe par le point le plus bas? ${GK}`,
  (m, h, k) => `Une bille de ${m} kg tombe d’une hauteur de ${h} m sur un ressort vertical de raideur ${k} N·m⁻¹. Quelle est la compression maximale (cm) du ressort? (Négliger la descente pendant la compression; g = 9,8 N·kg⁻¹)`);
S.co_s.push(
  (L, a, c, h, r) => `Il descend d’une hauteur h = ℓ − ℓ cos θ = ${L} × (1 − cos ${a}°) = ${L} × (1 − ${c}) = ${h} m. m g h = ½ m v² ⇒ v = √(2gh) = √(2 × 9,8 × ${h}) = <b>${r} m·s⁻¹</b>`,
  (m, h, e, k, x, r) => `L’énergie potentielle de pesanteur perdue, m g h = ${m} × 9,8 × ${h} = ${e} J, se retrouve dans le ressort: ½ k x² = ${e} ⇒ x = √(2 × ${e} / ${k}) = ${x} m = <b>${r} cm</b>`);
S.ca_q.push(
  (m, t1, t2) => `Quelle énergie (kJ) faut-il fournir pour transformer ${m} kg de glace à −${t1} °C en eau à ${t2} °C? (c<sub>glace</sub> = 2100 et c<sub>eau</sub> = 4180 J·kg⁻¹·K⁻¹; L<sub>fus</sub> = 334000 J·kg⁻¹)`,
  (mh, mw, tw) => `On met un glaçon de ${mh} g à 0 °C dans ${mw} g d’eau à ${tw} °C. À quelle température (°C) le mélange se stabilise-t-il? (c<sub>eau</sub> = 4180 J·kg⁻¹·K⁻¹; L<sub>fus</sub> = 334000 J·kg⁻¹)`);
S.ca_s.push(
  (m, t1, t2, q1, q2, q3, q, r) => `Trois étapes. Glace de −${t1} °C à 0 °C: Q₁ = ${m} × 2100 × ${t1} = ${q1} J. Fusion à 0 °C: Q₂ = ${m} × 334000 = ${q2} J. Eau de 0 °C à ${t2} °C: Q₃ = ${m} × 4180 × ${t2} = ${q3} J. Total: ${q} J ≈ <b>${r} kJ</b>`,
  (mh, mw, tw, Lq, A, B, Btw, AB, n, r) => `ΣQ = 0. La glace fond: ${nf(mh / 1000)} × 334000 = ${Lq} J. L’eau de fusion se réchauffe de 0 °C à θ<sub>éq</sub>: ${nf(mh / 1000)} × 4180 × θ<sub>éq</sub> = ${A} θ<sub>éq</sub>. L’eau du verre se refroidit: ${nf(mw / 1000)} × 4180 × (θ<sub>éq</sub> − ${tw}) = ${B} θ<sub>éq</sub> − ${Btw}. En additionnant: ${Lq} + ${AB} θ<sub>éq</sub> − ${Btw} = 0 ⇒ θ<sub>éq</sub> = ${n} / ${AB} = <b>${r} °C</b> (entre 0 et ${tw} °C)`);
S.pp_q.push(
  (W, exp) => exp ? `Un gaz parfait se détend à température constante et fournit un travail de ${W} J au milieu extérieur. Quel transfert thermique Q (J, avec son signe) échange-t-il?`
    : `Un gaz parfait est comprimé à température constante et reçoit un travail de ${W} J. Quel transfert thermique Q (J, avec son signe) échange-t-il?`,
  (p1, p2, v1, v2) => `Un gaz décrit le cycle A (${v1} L; ${p1} × 10⁵ Pa) → B (${v2} L; ${p1} × 10⁵ Pa) → C (${v2} L; ${p2} × 10⁵ Pa) → D (${v1} L; ${p2} × 10⁵ Pa) → A. Quel travail total (J) le gaz fournit-il à chaque cycle?`);
S.pp_s.push(
  (W, exp) => exp ? `Transformation isotherme (gaz parfait): ΔU = 0. Le gaz fournit du travail: W = −${W} J. ΔU = W + Q = 0 ⇒ Q = −W = <b>+${W} J</b> (il reçoit ce transfert thermique et le restitue entièrement sous forme de travail)`
    : `Transformation isotherme (gaz parfait): ΔU = 0. Travail reçu par le gaz: W = +${W} J. ΔU = W + Q = 0 ⇒ Q = −W = <b>−${W} J</b> (il cède cette énergie par transfert thermique)`,
  (p1, p2, v1, v2, dv, wab, wcd, w, r) => `AB, détente: W = −${p1} × 10⁵ × ${dv} × 10⁻³ = ${sn(wab)} J. BC et DA, volume constant: W = 0. CD, compression: W = −${p2} × 10⁵ × (−${dv} × 10⁻³) = +${wcd} J. Travail total reçu par le gaz: ${sn(wab)} + ${wcd} = ${sn(w)} J: le gaz fournit <b>${r} J</b> par cycle (l’aire du rectangle, (${p1} − ${p2}) × 10⁵ × ${dv} × 10⁻³)`);
S.mq_q.push((eta, w) => `Un moteur thermique de rendement ${eta} % fournit ${w} J de travail par cycle. Quelle énergie (J) cède-t-il à la source froide à chaque cycle?`);
S.mq_s.push((eta, w, qc, qf) => `η = |W|/|Q<sub>ch</sub>| ⇒ |Q<sub>ch</sub>| = ${w} / ${nf(eta / 100)} = ${qc} J reçus. Ce qui entre = ce qui sort: |Q<sub>fr</sub>| = |Q<sub>ch</sub>| − |W| = ${qc} − ${w} = <b>${qf} J</b>`);
S.pl_q.push(
  (L, P, b, Pp, s) => `Une échelle de ${L} m et de ${P} N est appuyée contre un mur lisse et fait un angle de ${b}° avec le sol${Pp ? `; une personne de ${Pp} N s’y tient à ${s} m du pied (distance mesurée le long de l’échelle)` : ""}. Quelle force (N) le mur exerce-t-il sur l’échelle?`,
  (L, Pb, a, Pc) => `Une barre horizontale de ${L} m et de ${Pb} N est fixée au mur par une charnière et, à l’autre extrémité, par un câble qui fait un angle de ${a}° avec la barre. Une enseigne de ${Pc} N est suspendue à cette extrémité. Quelle est la tension (N) du câble?`);
S.pl_s.push(
  (L, P, b, Pp, s, sn_, c, h, Mw, r, mu) => `Moments par rapport au pied (ainsi R<sub>sol</sub> et f disparaissent). Bras de levier de la force du mur (hauteur du point d’appui): ${L} × sin ${b}° = ${L} × ${sn_} = ${h} m. Bras de levier des poids (distances horizontales): ${nf(L / 2)} × cos ${b}°${Pp ? ` et ${s} × cos ${b}°` : ""}, avec cos ${b}° = ${c}. R<sub>mur</sub> × ${h} = ${P} × ${nf(L / 2)} × ${c}${Pp ? ` + ${Pp} × ${s} × ${c}` : ""} = ${Mw} ⇒ R<sub>mur</sub> = <b>${r} N</b> (il faut au sol μ<sub>s</sub> ≥ ${mu})`,
  (L, Pb, a, Pc, L2, Mw, s, r) => `Moments par rapport à la charnière (ainsi sa force disparaît). Seule la composante verticale de la force du câble, T sin ${a}°, fait tourner la barre, avec un bras de levier de ${L} m: T × ${s} × ${L} = ${Pb} × ${L2} + ${Pc} × ${L} = ${Mw} ⇒ T = <b>${r} N</b>`);

// ── Mise en forme de tout ce qui sort de ces textes, hors balises HTML (sauf <b>) ──
// Entiers de 4 chiffres et plus → 1 000 (aucun texte ne porte d’année) ; espace insécable entre un nombre et son unité ;
// espace fine insécable avant ; : ? ! et % collés ; insécable dans « ».
const UNITS = "(?:[kMGmµnc]?(?:m|g|L|s|W|J|N|Pa)|h|min|Ω|°C|K|rad|tr/min)(?![\\wÀ-ÿ’'])";
const UNIT = new RegExp("([\\dπ²³⁰¹⁴⁵⁶⁷⁸⁹](?:</?b>)?) (?=" + UNITS + ")", "g");
const g4 = s => s.replace(/(?<![\d\/]|\d[.,]|overline">)\d{4,}(?!\d|,\d|\/|<\/sup>)/g, n => window.WA.H.n(+n));
const typo = s => g4(s).replace(UNIT, "$1" + NB)
  .replace(/(?<=\S)(?<!&[a-zA-Z]+|&#\d+);(?=[\s<]|$)/g, NF + ";")
  .replace(/(?<=\S)([:?!])(?=[\s<)]|$)/g, NF + "$1")
  .replace(/(\d)[ \u00A0\u202F]?%/g, "$1" + NF + "%")
  .replace(/«[ \u00A0\u202F]?/g, "«" + NB).replace(/[ \u00A0\u202F]?»/g, NB + "»");
const fx = s => {
  if (Array.isArray(s)) return s.map(fx);
  if (typeof s !== "string") return s;
  return s.replace(new RegExp("(</su[pb]>) (?=" + UNITS + ")", "g"), "$1" + NB).replace(/(<\/(?:sup|sub)>)([;:?])(?=[\s<]|$)/g, "$1" + NF + "$2")
    .split(/(<(?!\/?b>)[\s\S]*?>)/).map((p, i) => i % 2 ? p : typo(p)).join("");
};
const KEEP = new Set(["vec", "pi", "dondePi"]);   // morceaux qui entrent dans d’autres textes (déjà mis en forme là)
const wrap = o => { for (const k of Object.keys(o)) { if (o === S && KEEP.has(k)) continue; const v = o[k];
  if (typeof v === "function") o[k] = (...a) => fx(v(...a));
  else if (typeof v === "string") o[k] = fx(v);
  else if (v && typeof v === "object") wrap(v); } };
wrap(S);
})();
