/* WikiAula — textes de gen/fis12.js (Physique, Terminale), en français de France.
   Traduit par le G de Terminale (2026-12-12). Lycée : consignes à l’infinitif ou questions directes sans « tu », « on »
   dans les solutions (coordinacion_fq10.md, A.1 ; glossaire R8). Notations des manuels de Terminale (glossaire de
   sciences, tables L1, L3 et L4) : k (constante de Coulomb), f.é.m. e (e_max, e_moy, e_eff), U₁, U₂ (transformateur),
   ℓ (pendule), E_pe (énergie potentielle élastique), E_p (gravitation, électrique), v_lib (vitesse de libération),
   L (niveau d’intensité sonore), f_E, f_R, v_E, v_R (Doppler), i₁, i₂, i_lim (Snell-Descartes), mesures algébriques
   $\overline{OA}$, $\overline{OA'}$, $\overline{OF'}$ (lentilles) et $\overline{SA}$, $\overline{SF}$ (miroirs), γ (grandissement), C (vergence,
   en δ), G (grossissement), ν et ν₀ (fréquence de la lumière), U₀ (tension d’arrêt), E_ℓ (énergie de liaison),
   t₁/₂ (demi-vie), ua ; produit vectoriel ∧ ; sin, cos, tan. Unités de lycée : m·s⁻¹, N·kg⁻¹, N·C⁻¹, V·m⁻¹,
   km·s⁻¹·Mpc⁻¹… « × » entre nombres (aussi dans la notation scientifique), juxtaposition entre grandeurs.
   Typographie : l’enveloppement final met l’espace fine insécable avant ; : ! ? et %, l’espace insécable entre un
   nombre et son unité, et groupe les entiers de 4 chiffres et plus (1 000), sauf les années précédées de « en ». */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.fis12 = G.fis12 || {};
const NB = " ", NF = " ";
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const low = s => s.charAt(0).toLowerCase() + s.slice(1);
const par = x => (/^[−-]/.test(x) ? `(${x})` : x);   // nombre négatif entre parenthèses dans un produit : × (−9)
// « de » élidé devant une voyelle ou un h muet : noyau d’uranium, d’hélium, de thorium
const de = x => (/^[aeiouyhéèêœ]/i.test(x) ? "d’" : "de ") + x;
const rr = r => /[.,]\d{3}$/.test(r) ? "≈" : "=";   // distance arrondie à trois décimales : « ≈ »
const G11 = "6,67 × 10<sup>−11</sup>", K9 = "9 × 10<sup>9</sup>", MU0 = "4π × 10<sup>−7</sup>", QE = "1,6 × 10<sup>−19</sup>";
const GSI = "G = 6,67 × 10<sup>−11</sup> N·m²·kg⁻²", KSI = "k = 9 × 10<sup>9</sup> N·m²·C⁻²", MSI = "μ₀ = 4π × 10<sup>−7</sup> T·m·A⁻¹";
const GMT = "(GM<sub>T</sub> = 3,98 × 10<sup>14</sup> m³·s⁻²; R<sub>T</sub> = 6370 km)";
const U1 = "énergie de masse de 1 u: 931,5 MeV";
// Équation d’onde écrite par le générateur (« y = 0,02·sen(4πt − 2πx) ») : notation française
const ond = eq => eq.replace(/^y = /, "y(x, t) = ").replace("·sen(", " sin(");
// Milieux de fis12.snell : du verre / de l’eau ; au verre / à l’eau
const du = m => (/^[aeiouyh]/.test(m) ? "de l’" : "du ") + m, au = m => (/^[aeiouyh]/.test(m) ? "à l’" : "au ") + m;
// Mesures algébriques (KaTeX)
const OA = "$\\overline{OA}$", OAp = "$\\overline{OA'}$", OFp = "$\\overline{OF'}$", SA = "$\\overline{SA}$", SAp = "$\\overline{SA'}$", SF = "$\\overline{SF}$";
Object.assign(S, {
  pl_n: ["la Terre", "Mars", "la Lune", "Jupiter", "Vénus"],
  cg_q: [(n, M, R) => `Calculer l’intensité du champ de gravitation (N·kg⁻¹) à la surface de ${n} (M = ${M} kg; R = ${R} m; ${GSI}).`,
    (k) => `Que vaut g (N·kg⁻¹) à une altitude égale à ${k > 1 ? `${k} rayons terrestres` : "un rayon terrestre"} au-dessus de la surface? (g₀ = 9,8 N·kg⁻¹)`,
    (m1, m2, d) => `Deux masses de ${m1} kg et ${m2} kg sont séparées de ${d} m. À quelle distance (m) de la première le champ de gravitation est-il nul entre elles?`],
  cg_s: [(M, R, r) => `g = GM/R² = ${G11} × ${M} / (${R})² ≈ <b>${r} N·kg⁻¹</b>`,
    (k, r) => `r = R + ${k}R = ${k + 1}R ⇒ g = g₀R²/r² = 9,8/${(k + 1) ** 2} ${Math.abs(9.8 / (k + 1) ** 2 - parseFloat(r.replace(",", "."))) > 1e-9 ? "≈" : "="} <b>${r} N·kg⁻¹</b>`,
    (m1, m2, s, d, s1, r) => `À une distance x de la première masse, les deux champs ont la même valeur et G se simplifie: ${m1}/x² = ${m2}/(d − x)². On prend la racine carrée (tout est positif): (d − x)/x = √(${m2}/${m1}) = ${s}, donc d − x = ${s} × x et x = d/(1 + ${s}) = ${d}/${s1} = <b>${r} m</b>. Le point est plus près de la masse la plus petite.`],
  eg_q: [(n, M, R) => `Calculer la vitesse de libération (km·s⁻¹) à la surface de ${n} (M = ${M} kg; R = ${R} m).`,
    (n, M, R) => `Calculer le potentiel de gravitation (MJ·kg⁻¹) à la surface de ${n} (M = ${M} kg; R = ${R} m). Donner son signe.`],
  eg_s: [(M, R, vms, v) => `v<sub>lib</sub> = √(2GM/R) = √(2 × ${G11} × ${M} / (${R})) ≈ ${vms} m·s⁻¹ = <b>${v} km·s⁻¹</b>`,
    (M, R, V, r) => `V = −GM/R = −${G11} × ${M} / (${R}) =${V} J·kg⁻¹ = <b>${r} MJ·kg⁻¹</b> (négatif: il est nul à l’infini)`],
  sa_q: [(h) => `À quelle vitesse (km·s⁻¹) tourne un satellite en orbite circulaire à ${h} km d’altitude autour de la Terre? ${GMT}`,
    (h) => `Quelle est la période de révolution (min) d’un satellite en orbite circulaire à ${h} km d’altitude? ${GMT}`,
    (rp, vp, ra) => `Une comète passe à ${rp} ua du Soleil à ${vp} km·s⁻¹. À quelle vitesse (km·s⁻¹) passe-t-elle à son aphélie, à ${ra} ua?`],
  sa_s: [(h, r, vms, v) => `r = R<sub>T</sub> + h = 6370 km + ${h} km = ${r} m (distance au <b>centre</b> de la Terre, en mètres). v = √(GM<sub>T</sub>/r) = √(3,98 × 10<sup>14</sup> / (${r})) ≈ ${vms} m·s⁻¹ ≈ <b>${v} km·s⁻¹</b>`,
    (h, r, ts, t) => `r = R<sub>T</sub> + h = 6370 km + ${h} km = ${r} m. T = 2π√(r³/GM<sub>T</sub>) = 2π√((${r})³ / (3,98 × 10<sup>14</sup>)) ≈ ${ts} s; ${ts} / 60 ≈ <b>${t} min</b>`,
    (rp, vp, ra, r) => `Au périhélie et à l’aphélie, la vitesse est perpendiculaire au rayon et le moment cinétique se conserve: r<sub>p</sub>v<sub>p</sub> = r<sub>a</sub>v<sub>a</sub> ⇒ v<sub>a</sub> = r<sub>p</sub>v<sub>p</sub>/r<sub>a</sub> = ${rp} × ${vp} / ${ra} = <b>${r} km·s⁻¹</b> (les ua se simplifient).`],
  hu_q: [(d, h) => `Avec H₀ = ${h} km·s⁻¹·Mpc⁻¹, à quelle vitesse (km·s⁻¹) s’éloigne une galaxie située à ${d} Mpc?`, (v) => `Avec H₀ = 70 km·s⁻¹·Mpc⁻¹, à quelle distance (Mpc) se trouve une galaxie qui s’éloigne à ${v} km·s⁻¹?`],
  hu_s: [(h, d, r) => `v = H₀ d = ${h} × ${d} = <b>${r} km·s⁻¹</b>`, (v, r) => `d = v/H₀ = ${v} / 70 ≈ <b>${r} Mpc</b>`],
  rayas: [["Hα de l’hydrogène", 656.3], ["Hβ de l’hydrogène", 486.1], ["K du calcium", 393.4], ["H du calcium", 396.8]],
  hu_zq: (raya, l0, l) => `La raie ${raya}, de longueur d’onde ${l0} nm au laboratoire, apparaît à ${l} nm dans le spectre d’une galaxie. Calculer le décalage vers le rouge z, la vitesse d’éloignement de la galaxie (km·s⁻¹) et sa distance (Mpc). (c = 3 × 10<sup>5</sup> km·s⁻¹; H₀ = 70 km·s⁻¹·Mpc⁻¹)`,
  hu_fv: "v (km·s⁻¹)", hu_fd: "d (Mpc)",
  hu_zs: (l, l0, z, v, d) => `z = (λ<sub>obs</sub> − λ<sub>émis</sub>)/λ<sub>émis</sub> = (${l} − ${l0}) / ${l0} = <b>${z}</b>. v = z c = ${z} × 300000 = <b>${v} km·s⁻¹</b>. d = v/H₀ = ${v} / 70 = <b>${d} Mpc</b>.`,
  hu_eq: h => `Si H₀ = ${h} km·s⁻¹·Mpc⁻¹, quel âge approximatif (en milliards d’années) donne 1/H₀? (1 Mpc = 3,09 × 10<sup>19</sup> km; 1 an = 3,16 × 10<sup>7</sup> s)`,
  hu_es: (h, s, y) => `Les km se simplifient: 1/H₀ = 3,09 × 10<sup>19</sup> km / ${h} km·s⁻¹ ≈ ${s} s. En divisant par le nombre de secondes d’une année: ${s} / (3,16 × 10<sup>7</sup>) ≈ <b>${y}</b> milliards d’années.`,
  ce_q: [(q, r) => `Quel champ électrique (kN·C⁻¹) crée une charge de ${q} μC à ${r} m? (${KSI})`,
    (q1, q2, r) => `Avec quelle force (N) se repoussent deux charges de ${q1} μC et ${q2} μC séparées de ${r} m? (${KSI})`,
    (q, d) => `Une charge de +${q} μC et une charge de −${q} μC sont séparées de ${d} m. Que vaut le champ (kN·C⁻¹) au milieu du segment qui les joint?`,
    (q1, q2, d) => `Deux charges de +${q1} μC et +${q2} μC sont séparées de ${d} m. À quelle distance (m) de la première le champ est-il nul?`,
    (m, q, th) => `Une petite boule de ${m} g portant une charge de +${q} μC est suspendue à un fil dans un champ électrique horizontal; à l’équilibre, le fil fait un angle de ${th}° avec la verticale. Que vaut le champ (N·C⁻¹)? (g = 9,8 N·kg⁻¹)`],
  ce_s: [(q, r, e) => `E = k|Q|/r² = ${K9} × ${q} × 10<sup>−6</sup> / ${r}² = <b>${e} kN·C⁻¹</b>`,
    (q1, q2, r, F) => `F = k q₁q₂/r² = ${K9} × ${q1} × 10<sup>−6</sup> × ${q2} × 10<sup>−6</sup> / ${r}² ≈ <b>${F} N</b>`,
    (q, r, e1, e) => `Chaque charge est à ${r} m: E₁ = E₂ = ${K9} × ${q} × 10<sup>−6</sup> / ${r}² = ${e1} kN·C⁻¹. Les deux champs sont dirigés vers la charge négative et s’ajoutent: <b>${e} kN·C⁻¹</b>`,
    (q1, q2, s, d, s1, r) => `Les deux charges sont positives: entre elles, leurs champs sont de sens opposés. À une distance x de la première: ${q1}/x² = ${q2}/(d − x)². On prend la racine carrée: (d − x)/x = √(${q2}/${q1}) = ${s}, donc x = d/(1 + ${s}) = ${d}/${s1} = <b>${r} m</b>, plus près de la plus petite charge.`,
    (th, m, t, q, e) => `À l’équilibre, T cos ${th}° = mg et T sin ${th}° = qE. En divisant: tan ${th}° = qE/(mg) ⇒ E = mg tan ${th}°/q = ${m} × 10<sup>−3</sup> × 9,8 × ${t} / (${q} × 10<sup>−6</sup>) ≈ <b>${e} N·C⁻¹</b>`],
  po_q: [(q, r) => `Quel potentiel (kV) crée une charge de ${q} μC à ${r} m? (${KSI})`,
    (V) => `Un électron part du repos et est accéléré sous une tension de ${V} V. Quelle vitesse atteint-il (en 10⁶ m·s⁻¹)? (e = 1,6 × 10<sup>−19</sup> C; m = 9,1 × 10<sup>−31</sup> kg)`,
    (V, d) => `Deux plaques séparées de ${d} cm sont soumises à une tension de ${V} V. Que vaut le champ (V·m⁻¹) entre elles?`,
    (Q, q, r1, r2) => `Quel travail (mJ) la force électrique due à une charge de ${Q} μC effectue-t-elle sur une charge de ${q} μC qui passe de ${r1} m à ${r2} m de celle-ci?`],
  po_s: [(q, r, v) => `V = kQ/r = ${K9} × ${q} × 10<sup>−6</sup> / ${r} = <b>${v} kV</b>`,
    (V, r) => `½mv² = eU ⇒ v = √(2eU/m) = √(2 × ${QE} × ${V} / (9,1 × 10<sup>−31</sup>)) ≈ <b>${r} × 10⁶ m·s⁻¹</b>`,
    (V, d, r, aprox) => `E = U/d = ${V} V / ${d} m ${aprox ? "≈" : "="} <b>${r} V·m⁻¹</b>`,
    (Q, r1, r2, va, vb, q, dv, r) => `V<sub>A</sub> = ${K9} × ${Q} × 10<sup>−6</sup> / ${r1} = ${va} kV; V<sub>B</sub> = ${K9} × ${Q} × 10<sup>−6</sup> / ${r2} = ${vb} kV. W = q(V<sub>A</sub> − V<sub>B</sub>) = ${q} × 10<sup>−6</sup> C × ${dv} × 10³ V = <b>${r} mJ</b> (positif: la charge s’éloigne spontanément).`],
  ga_q: [(q) => `Quel flux du champ électrique (en 10⁵ N·m²·C⁻¹) traverse une surface fermée qui contient une charge de ${q} μC? (ε₀ = 8,85 × 10<sup>−12</sup> F·m⁻¹)`,
    (R, q, r) => `Une sphère conductrice de ${R} cm de rayon porte une charge de ${q} nC. Que vaut le champ (N·C⁻¹) à ${r} cm de son centre?`,
    (l, r) => `Un fil très long porte une charge linéique de ${l} nC·m⁻¹. Quel champ (N·C⁻¹) crée-t-il à ${r} cm de lui? (ε₀ = 8,85 × 10<sup>−12</sup> F·m⁻¹)`],
  ga_s: [(q, F, r) => `Théorème de Gauss: Φ = Q/ε₀ = ${q} × 10<sup>−6</sup> / (8,85 × 10<sup>−12</sup>) ≈ ${/10<sup>5</.test(F) ? "" : `${F} N·m²·C⁻¹ = `}<b>${r} × 10⁵ N·m²·C⁻¹</b>, quelle que soit la forme de la surface.`,
    (inside, q, r, e) => inside ? `À l’intérieur d’un conducteur en équilibre, le champ est nul: E = <b>0</b>; la charge se répartit à la surface.` : `À l’extérieur, la sphère se comporte comme une charge ponctuelle placée en son centre: E = kQ/r² = ${K9} × ${q} × 10<sup>−9</sup> / ${r}² ≈ <b>${e} N·C⁻¹</b>`,
    (l, r, e) => `Avec un cylindre coaxial comme surface de Gauss: E = λ/(2πε₀r) = ${l} × 10<sup>−9</sup> / (2π × 8,85 × 10<sup>−12</sup> × ${r}) ≈ <b>${e} N·C⁻¹</b>, perpendiculaire au fil.`],
  lo_p: ["proton", "électron"],
  lo_q: [(p, v, B) => `Un ${p} entre à ${v} × 10⁶ m·s⁻¹ perpendiculairement à un champ magnétique de ${B} T. Quel est le rayon (cm) de sa trajectoire?`,
    (E, B) => `Dans un filtre de vitesse, E = ${E} N·C⁻¹ et B = ${B} T. Quelle vitesse (km·s⁻¹) ont les particules qui ne sont pas déviées?`,
    (v, B) => `Quelle force (en fN; 1 fN = 1 femtonewton = 10<sup>−15</sup> N) subit un proton qui se déplace à ${v} × 10⁵ m·s⁻¹ perpendiculairement à un champ magnétique de ${B} T?`],
  lo_s: [(m, v, B, Rm, r) => `|q|vB = mv²/R ⇒ R = mv/(|q|B) = ${m} × ${v} × 10<sup>6</sup> / (${QE} × ${B}) ≈ ${Rm} m = <b>${r} cm</b>`,
    (E, B, v, r) => `Elles ne sont pas déviées si qE = qvB: v = E/B = ${E} / ${B} = ${v} m·s⁻¹ = <b>${r} km·s⁻¹</b>`,
    (v, B, F, r) => `F = |q|vB sin 90° = ${QE} × ${v} × 10<sup>5</sup> × ${B} = ${F} N = <b>${r} fN</b> (1 fN = 10<sup>−15</sup> N)`],
  co_q: [(I, d) => `Quel champ magnétique (μT) crée un fil rectiligne parcouru par un courant de ${I} A à ${d} cm de lui? (${MSI})`,
    (N, L, I) => `Quel champ (mT) règne à l’intérieur d’un solénoïde de ${L} cm comportant ${N} spires et parcouru par un courant de ${I} A?`,
    (I, R) => `Quel champ (μT) crée en son centre une spire circulaire de ${R} cm de rayon parcourue par un courant de ${I} A?`,
    (I1, I2, d) => `Deux fils parallèles séparés de ${d} cm sont parcourus par des courants de ${I1} A et ${I2} A. Quelle force par mètre (mN·m⁻¹) exercent-ils l’un sur l’autre?`,
    (N, I, r) => `Une bobine torique de ${N} spires est parcourue par un courant de ${I} A. Quel champ (mT) règne à l’intérieur, à ${r} cm de son centre? (${MSI})`],
  co_s: [(I, d, r) => `B = μ₀I/(2πd) = ${MU0} × ${I} / (2π × ${d}) = <b>${r} μT</b> (d en mètres)`,
    (N, I, L, r) => `B = μ₀NI/L = ${MU0} × ${N} × ${I} / ${L} = <b>${r} mT</b> (L en mètres)`,
    (I, R, r) => `B = μ₀I/(2R) = ${MU0} × ${I} / (2 × ${R}) = <b>${r} μT</b> (R en mètres)`,
    (I1, I2, d, r) => `F/ℓ = μ₀I₁I₂/(2πd) = ${MU0} × ${I1} × ${I2} / (2π × ${d}) = <b>${r} mN·m⁻¹</b>`,
    (N, I, r, b) => `Théorème d’Ampère avec un cercle de rayon r à l’intérieur du tore: B × 2πr = μ₀NI ⇒ B = μ₀NI/(2πr) = ${MU0} × ${N} × ${I} / (2π × ${r}) = <b>${b} mT</b>`],
  fa_q: [(N, Sf, B, t) => `Une bobine de ${N} spires et de ${Sf} cm² est placée dans un champ perpendiculaire à ses spires, qui passe de ${B} T à 0 en ${t} s. Quelle f.é.m. (V) est induite?`,
    (B, L, v) => `Une tige de ${L} m se déplace à ${v} m·s⁻¹ perpendiculairement à un champ magnétique de ${B} T. Quelle f.é.m. (V) est induite?`,
    (B, L, v, R) => `Une tige de ${L} m glisse à ${v} m·s⁻¹ sur des rails dans un champ magnétique de ${B} T; la résistance du circuit vaut ${R} Ω. Quelle intensité (A) circule?`],
  fa_s: [(B, Sf, dphi, N, t, r) => `Flux initial à travers une spire: Φ = BS = ${B} × ${Sf} = ${dphi} Wb (S en m²); à la fin, 0. |e| = N |ΔΦ|/Δt = ${N} × ${dphi} / ${t} = <b>${r} V</b>`,
    (B, L, v, r) => `|e| = Bℓv = ${B} × ${L} × ${v} = <b>${r} V</b>`,
    (B, L, v, fem, R, r) => `e = Bℓv = ${B} × ${L} × ${v} = ${fem} V; I = e/R = ${fem} / ${R} = <b>${r} A</b>`],
  // tensions (V), spires et fréquence (Hz) du réseau : 230 V et 50 Hz, comme en Espagne
  tr_v1: [120, 230, 400], tr_red: 230, tr_v2: [5, 12, 23, 46], tr_n1: [460, 920, 2300], tr_f: 50,
  tr_q: [(N1, N2, V1) => `Un transformateur comporte ${N1} spires au primaire et ${N2} au secondaire. Si la tension d’entrée vaut ${V1} V, quelle est la tension (V) de sortie?`,
    (V1, V2, N1) => `Un transformateur abaisse la tension de ${V1} V à ${V2} V et son primaire comporte ${N1} spires. Combien de spires comporte le secondaire?`,
    (V1, V2, I2) => `Un transformateur parfait abaisse la tension de ${V1} V à ${V2} V et le secondaire débite ${I2} A. Quelle intensité (A) traverse le primaire?`,
    (N, Sm, B, f) => `Une bobine de ${N} spires et de ${Sm} m² tourne à la fréquence de ${f} Hz dans un champ magnétique de ${B} T. Quelle est la f.é.m. maximale (V)?`],
  tr_s: [(V1, N2, N1, r) => `U₂/U₁ = N₂/N₁ ⇒ U₂ = U₁N₂/N₁ = ${V1} × ${N2} / ${N1} = <b>${r} V</b>`,
    (N1, V2, V1, r) => `N₂ = N₁U₂/U₁ = ${N1} × ${V2} / ${V1} = <b>${r}</b> spires`,
    (V2, I2, V1, r) => `La puissance se conserve: U₁I₁ = U₂I₂ ⇒ I₁ = U₂I₂/U₁ = ${V2} × ${I2} / ${V1} ≈ <b>${r} A</b>`,
    (N, B, Sm, r) => `ω = 2πf = 2π × 50 ≈ 314,2 rad·s⁻¹; e<sub>max</sub> = NBSω = ${N} × ${B} × ${Sm} × 314,2 ≈ <b>${r} V</b>`],
  ma_q: [(A, w) => `Un oscillateur harmonique a pour équation horaire x(t) = ${A} sin(${w}t) (unités SI). Quelle est sa vitesse maximale (m·s⁻¹)?`,
    (A, w) => `Un oscillateur harmonique a pour équation horaire x(t) = ${A} sin(${w}t) (unités SI). Quelle est son accélération maximale (m·s⁻²)?`,
    (m, k) => `Quelle est la période (s) d’une masse de ${m} kg suspendue à un ressort de raideur ${k} N·m⁻¹?`,
    (L) => `Quelle est la période (s) d’un pendule simple de longueur ${L} m? (g = 9,8 m·s⁻²)`,
    (k, A, x) => `Un oscillateur a une raideur k = ${k} N·m⁻¹ et une amplitude de ${A} m. Quelle est son énergie cinétique (J) quand x = ${x} m?`],
  ma_s: [(w, A, r) => `ω = ${w} rad·s⁻¹; v<sub>max</sub> = Aω = ${A} × ${w} ≈ <b>${r} m·s⁻¹</b>`,
    (w, A, r) => `ω = ${w} rad·s⁻¹; a<sub>max</sub> = Aω² = ${A} × (${w})² ≈ <b>${r} m·s⁻²</b>`,
    (m, k, r) => `T = 2π√(m/k) = 2π√(${m} / ${k}) ≈ <b>${r} s</b>`,
    (L, r) => `T = 2π√(ℓ/g) = 2π√(${L} / 9,8) ≈ <b>${r} s</b>`,
    (k, A, e, x, ep, r) => `E<sub>m</sub> = ½kA² = ½ × ${k} × ${A}² = ${e} J; E<sub>pe</sub> = ½kx² = ½ × ${k} × ${x}² = ${ep} J; E<sub>c</sub> = E<sub>m</sub> − E<sub>pe</sub> = <b>${r} J</b>`],
  on_q: (eq, what) => `Une onde a pour équation ${ond(eq)} (unités SI). Que vaut ${what}?`,
  on_w: ["sa longueur d’onde (m)", "sa fréquence (Hz)", "sa célérité (m·s⁻¹)", "la vitesse maximale de vibration d’un point du milieu (m·s⁻¹)"],
  on_s: [(o) => `Par identification avec y = A sin(ωt ∓ kx): k = ${o.k} rad·m⁻¹ ⇒ λ = 2π/k = <b>${o.l} m</b>`,
    (o) => `Par identification avec y = A sin(ωt ∓ kx): ω = ${o.w} rad·s⁻¹ ⇒ f = ω/(2π) = <b>${o.f} Hz</b>`,
    (o) => `ω = ${o.w} rad·s⁻¹ ⇒ f = ω/(2π) = ${o.f} Hz; k = ${o.k} rad·m⁻¹ ⇒ λ = 2π/k = ${o.l} m. v = λf = ${o.l} × ${o.f} = <b>${o.v} m·s⁻¹</b> (c’est aussi ω/k).`,
    (o) => `Chaque point vibre avec v<sub>y</sub> = Aω cos(ωt ∓ kx), maximale quand le cosinus vaut 1: v<sub>y,max</sub> = Aω = ${o.A} × ${o.w} ≈ <b>${o.r} m·s⁻¹</b>. Ce n’est pas la célérité de l’onde (v = λf = ${o.v} m·s⁻¹).`],
  fe_q: [(x1, x2, l) => `Deux sources cohérentes émettent en phase avec λ = ${l} m. En un point situé à ${x1} m de l’une et à ${x2} m de l’autre, quelles interférences observe-t-on?`,
    (L, v, n) => `Une corde de ${L} m, fixée à ses deux extrémités, transmet des ondes à ${v} m·s⁻¹. Quelle est la fréquence (Hz) de l’harmonique de rang ${n}?`,
    (l) => `Quelle distance (m) sépare deux nœuds consécutifs d’une onde stationnaire de longueur d’onde λ = ${l} m?`],
  fe_o: ["Constructives", "Destructives"],
  fe_s: [(d, l, k, n) => `Différence de marche: Δx = ${d} m = ${n} λ (λ = ${l} m). ${k === 0 ? "C’est un nombre entier de longueurs d’onde: les ondes arrivent en phase, interférences <b>constructives</b>." : "C’est un nombre impair de demi-longueurs d’onde, (2n + 1) λ/2: les ondes arrivent en opposition de phase, interférences <b>destructives</b>."}`,
    (n, v, L, r) => `f<sub>n</sub> = n v/(2L) = ${n} × ${v} / (2 × ${L}) = <b>${r} Hz</b>`,
    (l, r) => `Deux nœuds consécutifs sont séparés d’une demi-longueur d’onde: λ/2 = ${l}/2 = <b>${r} m</b>`],
  so_q: [(e) => `Quel est le niveau d’intensité sonore (dB) d’un son d’intensité 10<sup>−${e}</sup> W·m⁻²? (I₀ = 10<sup>−12</sup> W·m⁻²)`,
    (b, r1, r2) => `Un haut-parleur produit un niveau d’intensité sonore de ${b} dB à ${r1} m. Quel niveau (dB) mesure-t-on à ${r2} m?`,
    (f, v) => `Une ambulance émet un son de fréquence ${f} Hz et s’approche à ${v} m·s⁻¹ d’un piéton immobile. Quelle fréquence (Hz) le piéton perçoit-il? (v<sub>son</sub> = 340 m·s⁻¹)`,
    (f, v) => `Une ambulance émet un son de fréquence ${f} Hz et s’éloigne à ${v} m·s⁻¹ d’un piéton immobile. Quelle fréquence (Hz) le piéton perçoit-il? (v<sub>son</sub> = 340 m·s⁻¹)`,
    (f, v, a) => `Une voiture qui roule à ${v} m·s⁻¹ ${a ? "s’approche" : "s’éloigne"} d’une sirène fixe de fréquence ${f} Hz. Quelle fréquence (Hz) le conducteur perçoit-il? (v<sub>son</sub> = 340 m·s⁻¹)`],
  so_s: [(e, n, r) => `L = 10 log(I/I₀) = 10 log(10<sup>−${e}</sup> / 10<sup>−12</sup>) = 10 log 10<sup>${n}</sup> = <b>${r} dB</b>`,
    (s, m, b, baja, r, aprox) => `La distance est multipliée par ${s}; comme I est proportionnelle à 1/r², l’intensité est divisée par ${s}² = ${m}. L diminue de 10 log ${m} ${aprox ? "≈" : "="} ${baja} dB: ${b} − ${baja} = <b>${r} dB</b>`,
    (f, v, r) => `f<sub>R</sub> = f<sub>E</sub> (v + v<sub>R</sub>)/(v − v<sub>E</sub>), avec v<sub>R</sub> = 0 et v<sub>E</sub> = +${v} m·s⁻¹ (la source s’approche): f<sub>R</sub> = ${f} × 340 / (340 − ${v}) ≈ <b>${r} Hz</b>`,
    (f, v, r) => `f<sub>R</sub> = f<sub>E</sub> (v + v<sub>R</sub>)/(v − v<sub>E</sub>), avec v<sub>R</sub> = 0 et v<sub>E</sub> = −${v} m·s⁻¹ (la source s’éloigne): f<sub>R</sub> = ${f} × 340 / (340 − (−${v})) = ${f} × 340 / ${340 + v} ≈ <b>${r} Hz</b>`,
    (f, v, a, r) => `f<sub>R</sub> = f<sub>E</sub> (v + v<sub>R</sub>)/(v − v<sub>E</sub>), avec v<sub>E</sub> = 0 et v<sub>R</sub> = ${a ? "+" : "−"}${v} m·s⁻¹ (l’observateur ${a ? "s’approche" : "s’éloigne"}): f<sub>R</sub> = ${f} × (340 ${a ? "+" : "−"} ${v}) / 340 ≈ <b>${r} Hz</b>`],
  sn_q: [(i, n) => `Un rayon lumineux passe de l’air dans un milieu d’indice n = ${n} avec un angle d’incidence de ${i}°. Quel est l’angle de réfraction (°)?`,
    (n) => `Quel est l’angle limite (°) entre un milieu d’indice n = ${n} et l’air?`,
    (n) => `À quelle vitesse (en 10⁸ m·s⁻¹) la lumière se propage-t-elle dans un milieu d’indice n = ${n}?`],
  sn_s: [(i, n, s, r) => `n₁ sin i₁ = n₂ sin i₂ ⇒ sin i₂ = 1 × sin ${i}° / ${n} = ${s} ⇒ i₂ = <b>${r}°</b> (calculatrice en mode degré)`,
    (n, s, r) => `sin i<sub>lim</sub> = n₂/n₁ = 1/${n} = ${s} ⇒ i<sub>lim</sub> = <b>${r}°</b>`,
    (n, r) => `v = c/n = 3 × 10<sup>8</sup> / ${n} = <b>${r} × 10⁸ m·s⁻¹</b>`],
  es_t: ["concave", "convexe"],
  es_q: [(tipo, f, s, d) => `Un objet est placé à ${d} cm devant un miroir sphérique ${tipo} de foyer ${SF} = ${f} cm (mesures algébriques orientées dans le sens de la lumière incidente: ${SA} = ${s} cm). Où se forme l’image? Donner ${SAp} (cm) avec son signe.`,
    (tipo, f, s, d) => `Un objet est placé à ${d} cm devant un miroir sphérique ${tipo} de foyer ${SF} = ${f} cm (mesures algébriques orientées dans le sens de la lumière incidente: ${SA} = ${s} cm). Quel est le grandissement γ (avec son signe)?`],
  es_s: [(f, s, r, real) => `1/${SAp} + 1/${SA} = 1/${SF}, donc 1/${SAp} = 1/(${f}) − 1/(${s}) ⇒ ${SAp} = <b>${r} cm</b>. ${real ? `${SAp} < 0: l’image est devant le miroir, elle est réelle.` : `${SAp} > 0: l’image est derrière le miroir, elle est virtuelle.`}`,
    (f, s, sp, r, real, inv, mayor) => `1/${SAp} = 1/(${f}) − 1/(${s}) ⇒ ${SAp} = ${sp} cm; γ = −${SAp}/${SA} = −(${sp})/(${s}) = <b>${r}</b>: image ${real ? "réelle" : "virtuelle"}, ${inv ? "renversée" : "droite"} ${mayor > 0 ? "et plus grande que" : mayor < 0 ? "et plus petite que" : "et de même taille que"} l’objet.`],
  le_q: [(f, s, d) => `Un objet est placé à ${d} cm devant une lentille mince de distance focale ${OFp} = ${f} cm (mesures algébriques orientées dans le sens de la lumière: ${OA} = ${s} cm). Où se forme l’image? Donner ${OAp} (cm) avec son signe.`,
    (f, s, d) => `Un objet est placé à ${d} cm devant une lentille mince de distance focale ${OFp} = ${f} cm (mesures algébriques orientées dans le sens de la lumière: ${OA} = ${s} cm). Quel est le grandissement γ (avec son signe)?`,
    (f) => `Quelle est la vergence (en dioptries, δ) d’une lentille de distance focale ${OFp} = ${f} cm? (avec son signe)`],
  le_s: [(f, s, r, real) => `Relation de conjugaison: 1/${OAp} − 1/${OA} = 1/${OFp}, donc 1/${OAp} = 1/(${f}) + 1/(${s}) ⇒ ${OAp} = <b>${r} cm</b>. ${real ? `${OAp} > 0: l’image se forme de l’autre côté de la lentille, elle est réelle.` : `${OAp} < 0: l’image est du même côté que l’objet, elle est virtuelle.`}`,
    (f, s, sp, r, real, inv, mayor) => `1/${OAp} = 1/(${f}) + 1/(${s}) ⇒ ${OAp} = ${sp} cm; γ = ${OAp}/${OA} = ${sp}/(${s}) = <b>${r}</b>: image ${real ? "réelle" : "virtuelle"}, ${inv ? "renversée" : "droite"} ${mayor > 0 ? "et plus grande que" : mayor < 0 ? "et plus petite que" : "et de même taille que"} l’objet.`, (f, fm, r) => `${OFp} = ${f} cm = ${fm} m; C = 1/${OFp} = 1/${fm} = <b>${r} δ</b>`],
  re_q: [(b) => `Que vaut le facteur de Lorentz γ pour une vitesse de ${b}c?`,
    (b, t) => `Une horloge se déplace à ${b}c. Si une durée de ${t} s s’écoule dans le vaisseau, combien de secondes s’écoulent pour un observateur au sol?`,
    (b, L) => `Un vaisseau de ${L} m de long passe à ${b}c. Quelle longueur (m) mesure un observateur au sol?`,
    (m) => `Quelle énergie de masse (en 10¹³ J) possède une masse de ${m} g? (c = 3 × 10⁸ m·s⁻¹)`],
  re_s: [(b, b2, r) => `γ = 1/√(1 − v²/c²) = 1/√(1 − ${b}²) = 1/√(1 − ${b2}) ≈ <b>${r}</b>`,
    (g, t, r) => `La durée de ${t} s mesurée dans le vaisseau est une durée propre (l’horloge y est immobile). γ = ${g}; Δt = γΔt₀ = ${g} × ${t} ≈ <b>${r} s</b>`,
    (g, L, r) => `${L} m est la longueur propre (celle du vaisseau au repos). γ = ${g}; L = L₀/γ = ${L} / ${g} ≈ <b>${r} m</b>`,
    (m, r) => `E₀ = mc² = ${m} kg × (3 × 10<sup>8</sup>)² = <b>${r} × 10¹³ J</b>`],
  cu_q: [(l) => `Quelle est l’énergie (eV) d’un photon de longueur d’onde ${l} nm? (hc = 1240 eV·nm)`,
    (l, W) => `Une lumière de longueur d’onde ${l} nm éclaire un métal dont le travail d’extraction vaut ${W} eV. Quelle est l’énergie cinétique maximale (eV) des électrons émis? (hc = 1240 eV·nm)`,
    (W) => `Quelle est la longueur d’onde seuil (nm) d’un métal de travail d’extraction W₀ = ${W} eV? (hc = 1240 eV·nm)`,
    (l, W) => `Une lumière de longueur d’onde ${l} nm éclaire un métal dont le travail d’extraction vaut ${W} eV. Quelle tension d’arrêt U₀ (V) faut-il appliquer pour arrêter tous les électrons? (hc = 1240 eV·nm)`,
    (P, l) => `Un pointeur laser de longueur d’onde ${l} nm a une puissance de ${P} mW. Combien de photons émet-il par seconde (en 10<sup>15</sup> photons par seconde)? (h = 6,63 × 10<sup>−34</sup> J·s; c = 3 × 10<sup>8</sup> m·s⁻¹)`],
  cu_s: [(l, r) => `E = hc/λ = 1240 / ${l} ≈ <b>${r} eV</b>`, (l, e, W, r) => `E<sub>photon</sub> = 1240 / ${l} = ${e} eV; E<sub>c,max</sub> = E − W₀ = ${e} − ${W} = <b>${r} eV</b>`, (W, r) => `Au seuil, hc/λ₀ = W₀: λ₀ = 1240 / ${W} ≈ <b>${r} nm</b>`,
    (e, W, r) => `E<sub>photon</sub> = 1240/λ = ${e} eV; E<sub>c,max</sub> = E − W₀ = ${e} − ${W} = ${r} eV. Comme eU₀ = E<sub>c,max</sub>, on obtient le même nombre en volts: U₀ = <b>${r} V</b>`,
    (l, e, P, r) => `E<sub>photon</sub> = hc/λ = 6,63 × 10<sup>−34</sup> × 3 × 10<sup>8</sup> / (${l} × 10<sup>−7</sup>) ≈ ${e} × 10<sup>−19</sup> J. N = $\\mathcal{P}$/E = ${P} × 10<sup>−3</sup> / (${e} × 10<sup>−19</sup>) ≈ <b>${r} × 10<sup>15</sup> photons par seconde</b>`],
  en_q: [(dm) => `Un noyau a un défaut de masse de ${dm} u. Quelle est son énergie de liaison (MeV)? (${U1})`,
    (dm, A) => `Un noyau de nombre de masse A = ${A} a un défaut de masse de ${dm} u. Quelle est son énergie de liaison par nucléon (MeV)? (${U1})`],
  en_s: [(dm, r) => `E<sub>ℓ</sub> = Δm × 931,5 = ${dm} × 931,5 ≈ <b>${r} MeV</b>`, (dm, e, A, r) => `E<sub>ℓ</sub> = ${dm} × 931,5 = ${e} MeV; E<sub>ℓ</sub>/A = ${e} / ${A} ≈ <b>${r} MeV par nucléon</b>`],
  de_q: [(n) => `Quel pourcentage d’un échantillon radioactif reste-t-il au bout de ${n} demi-vie${n > 1 ? "s" : ""}?`,
    (T, p) => `Un isotope a une demi-vie t<sub>1/2</sub> = ${T} ans. Au bout de combien d’années ne restera-t-il que ${p} % de l’échantillon?`,
    (A, T, t) => `Un échantillon a une activité de ${A} Bq. Si t<sub>1/2</sub> = ${T} jours, quelle sera son activité (Bq) au bout de ${t} jours?`,
    (iso, tipo) => `${iso} émet une particule ${tipo}. Donner le nombre de masse A et le numéro atomique Z du noyau obtenu.`],
  de_el: (iso, Z) => `Le noyau ${de(iso)} (Z = ${Z})`,
  de_iso: [["uranium 238", "thorium"], ["radium 226", "radon"], ["polonium 210", "plomb"], ["radon 222", "polonium"], ["carbone 14", "azote"], ["cobalt 60", "nickel"],
    ["thorium 234", "protactinium"], ["strontium 90", "yttrium"], ["iode 131", "xénon"], ["fluor 18", "oxygène"]],   // [isotope, noyau fils]
  de_f: ["A", "Z"],
  de_tipo: ["α", "β⁻ (un électron)", "β⁺ (un positon)"],
  de_s: [(n, p, r) => `À chaque demi-vie, il en reste la moitié: (1/2)<sup>${n}</sup> = 1/${p} ⇒ <b>${r} %</b>`,
    (T, p, ln, r) => `N/N₀ = e<sup>−λt</sup> avec λ = ln 2/t<sub>1/2</sub>. En prenant le logarithme: t = t<sub>1/2</sub> ln(N₀/N)/ln 2 = ${T} × ln(100/${p}) / 0,693 = ${T} × ${ln} / 0,693 ≈ <b>${r} ans</b>`,
    (t, T, n, A, p, r) => `${t} jours correspondent à ${t}/${T} = ${n} demi-vie${n > 1 ? "s" : ""}: A = A₀/2<sup>${n}</sup> = ${A} / ${p} = <b>${r} Bq</b>`,
    (m, A, Z, A2, Z2, hijo) => [`Émission α: le noyau perd 2 protons et 2 neutrons. A = ${A} − 4 = <b>${A2}</b>; Z = ${Z} − 2 = <b>${Z2}</b>`,
      `Émission β⁻: un neutron se transforme en proton. A ne change pas: <b>${A2}</b>; Z = ${Z} + 1 = <b>${Z2}</b>`,
      `Émission β⁺: un proton se transforme en neutron. A ne change pas: <b>${A2}</b>; Z = ${Z} − 1 = <b>${Z2}</b>`][m] + `. C’est un noyau ${de(hijo)} ${A2}.`],
  particulas: {
    q: x => `${cap(x)}: de quel type de particule s’agit-il?`,
    cats: ["Quark", "Lepton", "Boson", "Hadron (particule composée)"],
    why: ["Particule élémentaire de charge fractionnaire; les quarks s’associent pour former les hadrons.", "Particule élémentaire qui n’est pas soumise à l’interaction forte.", "Particule médiatrice d’une interaction.", "Particule formée de quarks."],
    items: [["le quark up", 0, "Particule élémentaire de charge +2/3; deux quarks up et un quark down forment le proton (uud)."],
      ["le quark down", 0, "Particule élémentaire de charge −1/3; un quark up et deux quarks down forment le neutron (udd)."],
      ["le quark top", 0, "Particule élémentaire de charge +2/3, la plus massive connue. Il n’entre ni dans les protons ni dans les neutrons (qui sont uud et udd): il se désintègre presque instantanément."],
      ["le quark étrange (s)", 0, "Particule élémentaire de charge −1/3. Il n’entre ni dans les protons ni dans les neutrons (qui sont uud et udd), mais il entre dans d’autres hadrons."],
      ["l’électron", 1], ["le neutrino électronique", 1], ["le muon", 1], ["le positon", 1],
      ["le photon", 2], ["le gluon", 2], ["le boson W", 2], ["le boson de Higgs", 2, "C’est un boson, mais il ne transmet aucune interaction: c’est la particule associée au champ de Higgs, qui donne leur masse aux autres particules."],
      ["le proton", 3], ["le neutron", 3], ["le pion", 3]],
    find: null,
    sol: (x, cat, why) => `${x}: <b>${cat}</b>. ${why}`,   // solution du banc (gen/_common.js) : « : » avec l’espace fine
  },
});

// fis12.particulas : charge d’un hadron et seuil de création de paires
S.PA = {
  carga: { "u": 2 / 3, "d": -1 / 3, "s": -1 / 3, "c": 2 / 3, "ū": -2 / 3, "d̄": 1 / 3, "s̄": 1 / 3, "c̄": -2 / 3 },
  cargaTxt: { "u": "+2/3", "d": "−1/3", "s": "−1/3", "c": "+2/3", "ū": "−2/3", "d̄": "+1/3", "s̄": "+1/3", "c̄": "−2/3" },
  // [quarks, nom]
  hadrones: [["u u d", "le proton"], ["u d d", "le neutron"], ["u u u", "la particule Δ⁺⁺"], ["d d d", "la particule Δ⁻"], ["u d s", "le baryon lambda, Λ⁰"], ["u u s", "le baryon sigma, Σ⁺"],
    ["d d s", "le baryon sigma, Σ⁻"], ["u s s", "le baryon xi, Ξ⁰"], ["d s s", "le baryon xi, Ξ⁻"], ["s s s", "le baryon oméga, Ω⁻"], ["u d̄", "le pion π⁺"], ["d ū", "le pion π⁻"], ["u s̄", "le kaon K⁺"],
    ["s ū", "le kaon K⁻"], ["d s̄", "le kaon K⁰"], ["c c̄", "le méson J/ψ"], ["u d c", "le baryon lambda charmé, Λc⁺"], ["c s̄", "le méson Ds⁺"]],
  carga_q: qs => `Quelle charge (en unités de e, avec son signe) possède un hadron formé des quarks ${qs}? (Une barre au-dessus d’une lettre indique un antiquark, de charge opposée.)`,
  carga_s: (sum, r, name) => `On additionne les charges des quarks: ${sum} = <b>${r}</b>. C’est ${name}.`,
  pares: [["une paire électron-positon", 0.511], ["une paire muon-antimuon", 105.7], ["une paire proton-antiproton", 938.3], ["une paire tau-antitau", 1777]],
  par_q: p => `Quelle énergie minimale (MeV) doit avoir un photon pour créer ${p}? (au voisinage d’un noyau, qui emporte la quantité de mouvement)`,
  par_s: (p, m, r) => `Il faut créer deux particules de masse m, chacune d’énergie de masse mc² = ${m} MeV: E<sub>min</sub> = 2mc² = 2 × ${m} = <b>${r} MeV</b>. L’énergie en excès devient de l’énergie cinétique.`,
};

// fis12.dosmasas (champ de deux masses en un point hors de la droite qui les joint)
S.DM = {
  q: (m1, m2, a, px, py) => `Une masse de ${m1} kg est placée en A(0; 0) et une autre de ${m2} kg en B(${a}; 0), coordonnées en mètres. Calculer les coordonnées du champ de gravitation en P(${px}; ${py}), en 10<sup>−9</sup> N·kg⁻¹. (${GSI})`,
  fx: "g_x (10⁻⁹ N·kg⁻¹)", fy: "g_y (10⁻⁹ N·kg⁻¹)",
  paso: (i, m, r, g, dx, dy, ux, uy) => `Masse ${i}: r<sub>${i}</sub> ${rr(r)} ${r} m; g<sub>${i}</sub> = Gm/r² = ${G11} × ${m} / ${r}² = ${g} × 10<sup>−9</sup> N·kg⁻¹, dirigé de P vers la masse: vecteur (${dx}; ${dy}), vecteur unitaire (${ux}; ${uy}).`,
  suma: (gx, gy, ex, ey) => `En additionnant les coordonnées (valeur × vecteur unitaire): g<sub>x</sub> ${ex} <b>${gx}</b> et g<sub>y</sub> ${ey} <b>${gy}</b> (en 10<sup>−9</sup> N·kg⁻¹).`,
};

// fis12.trabajog (potentiel de deux masses et travail de la force de gravitation)
S.TG = {
  q: (m1, m2, a, P, Q, m) => `Une masse de ${m1} kg est placée en A(0; 0) et une autre de ${m2} kg en B(${a}; 0), coordonnées en mètres. Calculer le potentiel de gravitation en P(${P[0]}; ${P[1]}) et en Q(${Q[0]}; ${Q[1]}) (en 10<sup>−8</sup> J·kg⁻¹, avec son signe), puis le travail (en 10<sup>−8</sup> J) de la force de gravitation quand une masse de ${m} kg va de P à Q. (${GSI})`,
  fp: "V_P (10⁻⁸ J·kg⁻¹)", fq: "V_Q (10⁻⁸ J·kg⁻¹)", fw: "W_PQ (10⁻⁸ J)",
  s: (m1, m2, p1, p2, q1, q2, vp, vq, m, w, e) => `Le potentiel est un scalaire: on additionne ceux des deux masses, V = −Gm₁/r₁ − Gm₂/r₂. En P (r₁ ${rr(p1)} ${p1} m, r₂ ${rr(p2)} ${p2} m): V<sub>P</sub> = −${G11} × (${m1}/${p1} + ${m2}/${p2}) ${e[0]} <b>${vp}</b> × 10<sup>−8</sup> J·kg⁻¹. En Q (r₁ ${rr(q1)} ${q1} m, r₂ ${rr(q2)} ${q2} m): V<sub>Q</sub> = −${G11} × (${m1}/${q1} + ${m2}/${q2}) ${e[1]} <b>${vq}</b> × 10<sup>−8</sup> J·kg⁻¹. Travail de la force de gravitation: W<sub>PQ</sub> = −m(V<sub>Q</sub> − V<sub>P</sub>) ${e[0] + e[1] === "==" ? "=" : "≈"} ${m} × (${vp} − (${vq})) ${e[2]} <b>${w}</b> × 10<sup>−8</sup> J${/[1-9]/.test(w) ? /^−/.test(w) ? " (négatif: pour amener la masse vers les potentiels plus élevés, il faut fournir un travail de l’extérieur)" : " (positif: la masse va d’elle-même vers les potentiels plus bas)" : ""}.`,
};

// fis12.orbita (problème enchaîné sur les orbites)
S.OR = {
  q0: (m, h) => `Un satellite de ${m} kg décrit une orbite circulaire à ${h} km d’altitude. Calculer sa vitesse (km·s⁻¹), sa période de révolution (min) et son énergie mécanique (en 10<sup>9</sup> J). ${GMT}`,
  fv: "v (km·s⁻¹)", ft: "T (min)", fe: "Eₘ (10⁹ J)",
  s0: (h, r, v, av, t, at, m, e, ae) => `r = R<sub>T</sub> + h = 6370 + ${h} km = ${r} m. v = √(GM<sub>T</sub>/r) ≈ ${v} m·s⁻¹ = <b>${av} km·s⁻¹</b>. T = 2πr/v ≈ ${t} s = <b>${at} min</b>. E<sub>m</sub> = −GM<sub>T</sub>m/(2r) = −3,98 × 10<sup>14</sup> × ${m} / (2 × ${r}) ≈ ${e} J = <b>${ae} × 10⁹ J</b> (négative: le satellite est lié à la Terre).`,
  q1: (m, h1, h2) => `Un satellite de ${m} kg passe d’une orbite circulaire à ${h1} km d’altitude à une autre à ${h2} km. Calculer son énergie mécanique sur chaque orbite et l’énergie qu’il faut lui fournir (en 10<sup>9</sup> J). ${GMT}`,
  fe1: "Eₘ initiale (10⁹ J)", fe2: "Eₘ finale (10⁹ J)", fde: "ΔE (10⁹ J)",
  s1: (m, r1, r2, e1, e2, d) => `Rayons (distance au centre, en m): r₁ = ${r1}, r₂ = ${r2}. E<sub>m</sub> = −GM<sub>T</sub>m/(2r): E₁ ≈ <b>${e1} × 10⁹ J</b>, E₂ ≈ <b>${e2} × 10⁹ J</b>. Énergie à fournir: ΔE = E₂ − E₁ = ${e2} − (${e1}) ≈ <b>${d} × 10⁹ J</b>. Elle est positive: monter sur une orbite plus haute coûte de l’énergie, même si le satellite finit par aller moins vite.`,
  q2: (m, h) => `On lance depuis le sol un satellite de ${m} kg jusqu’à une orbite circulaire à ${h} km d’altitude. Quelle énergie minimale (en 10<sup>9</sup> J) faut-il lui fournir (sans tenir compte de la rotation de la Terre)? Une fois en orbite, à quelle vitesse (km·s⁻¹) devrait-il partir pour s’échapper? ${GMT}`,
  fsu: "ΔE (10⁹ J)", fve: "v_lib (km·s⁻¹)",
  s2: (m, r, d, vo, ve) => `Au sol, il n’y a que l’énergie potentielle de gravitation, −GM<sub>T</sub>m/R<sub>T</sub>; sur l’orbite (r = ${r} m), l’énergie mécanique, −GM<sub>T</sub>m/(2r). ΔE = GM<sub>T</sub>m(1/R<sub>T</sub> − 1/(2r)) = 3,98 × 10<sup>14</sup> × ${m} × (1/(6,37 × 10<sup>6</sup>) − 1/(2 × ${r})) ≈ <b>${d} × 10⁹ J</b>. Sur l’orbite, v<sub>orb</sub> = √(GM<sub>T</sub>/r) ≈ ${vo} km·s⁻¹; pour s’échapper, il faut amener E<sub>m</sub> à zéro: v<sub>lib</sub> = √2 × v<sub>orb</sub> ≈ <b>${ve} km·s⁻¹</b>.`,
};

// fis12.doscargas (champ de deux charges en un point hors de la droite qui les joint)
S.DC = {
  q: (q1, q2, a, px, py) => `Une charge de ${q1} μC est placée à l’origine et une autre de ${q2} μC en (${a}; 0), coordonnées en mètres. Calculer les coordonnées du champ électrique en P(${px}; ${py}), en kN·C⁻¹. (${KSI})`,
  fx: "E_x (kN·C⁻¹)", fy: "E_y (kN·C⁻¹)",
  paso: (i, q, r, e, posi, ux, uy, eq) => `Charge ${i} (${q} μC): r<sub>${i}</sub> ${rr(r)} ${r} m; E<sub>${i}</sub> = k|q|/r² = ${K9} × ${q.replace(/^[+−]/, "")} × 10<sup>−6</sup> / ${r}² ${eq} ${e} kN·C⁻¹, ${posi ? "dirigé à l’opposé de la charge (elle est positive)" : "dirigé vers la charge (elle est négative)"}: vecteur unitaire (${ux}; ${uy}).`,
  suma: (ex, ey, sx, sy) => `En additionnant les coordonnées: E<sub>x</sub> ${sx} <b>${ex} kN·C⁻¹</b> et E<sub>y</sub> ${sy} <b>${ey} kN·C⁻¹</b>.`,
};

// fis12.energiae (énergie potentielle électrique : deux charges, distance minimale, trois charges, vitesse)
S.EE = {
  q0: (q1, q2, a, h, q3) => `Une charge de ${q1} μC est placée à l’origine et une autre de ${q2} μC en (${a}; 0), coordonnées en mètres. Calculer le potentiel (kV) en P(0; ${h}) et le travail W<sub>ext</sub> (mJ) qu’une force extérieure doit fournir pour amener une charge de +${q3} μC de l’infini jusqu’en P. (${KSI})`,
  fv: "V_P (kV)", fw: "W_ext (mJ)",
  s0: (q1, r1, v1, q2, r2, v2, v, q3, w, e) => `Les potentiels s’additionnent avec leur signe: V₁ = k q₁/r₁ = ${K9} × (${q1} × 10<sup>−6</sup>) / ${r1} = ${v1} kV; V₂ = k q₂/r₂, avec r₂ = ${r2} m: ${K9} × (${q2} × 10<sup>−6</sup>) / ${r2} = ${v2} kV. V<sub>P</sub> ${e[0]} <b>${v} kV</b>. À l’infini, V = 0, donc W<sub>ext</sub> = q V<sub>P</sub> = ${q3} × 10<sup>−6</sup> C × ${par(v)} × 10³ V ${e[1]} <b>${w} mJ</b> (s’il est négatif, la charge arrive d’elle-même et c’est le champ qui fournit le travail).`,
  proy: [["Une particule α", 2], ["Un proton", 1]],
  nucleos: [["or", 79], ["argent", 47], ["cuivre", 29], ["aluminium", 13], ["plomb", 82]],
  q1: (p, Ec, nuc, Z) => `On lance ${low(p)} d’énergie cinétique ${Ec} MeV droit sur un noyau ${de(nuc)} (Z = ${Z}) immobile. Quelle est la distance minimale d’approche (en 10<sup>−14</sup> m)? (${KSI}; e = 1,6 × 10<sup>−19</sup> C; 1 MeV = 1,6 × 10<sup>−13</sup> J)`,
  s1: (zp, Z, Ec, r, e) => `E<sub>c</sub> + E<sub>p</sub> se conserve. Loin du noyau, E<sub>p</sub> = 0; au point le plus proche, la particule s’arrête: E<sub>c</sub> = k(${zp}e)(${Z}e)/d ⇒ d = ${K9} × ${zp * Z} × (1,6 × 10<sup>−19</sup>)² / (${Ec} × 1,6 × 10<sup>−13</sup>) ${e} <b>${r} × 10<sup>−14</sup> m</b>`,
  q2: (q, L) => `Trois charges de ${q[0]} μC, ${q[1]} μC et ${q[2]} μC sont placées aux sommets d’un triangle équilatéral de ${L} cm de côté. Quelle est l’énergie potentielle électrique du système (J)? (${KSI})`,
  s2: (q, sum, L, e, eq) => `On additionne les énergies des trois paires de charges: E<sub>p</sub> = k(q₁q₂ + q₁q₃ + q₂q₃)/L = ${K9} × [${q[0]} × ${q[1]} + ${q[0]} × ${q[2]} + ${q[1]} × ${q[2]}] × 10<sup>−12</sup> / ${L} = ${K9} × ${par(sum)} × 10<sup>−12</sup> / ${L} ${eq} <b>${e} J</b>`,
  q3: (ra, Q, rb) => `Un proton part du repos à ${ra} cm d’une charge fixe de +${Q} nC et s’en éloigne. Quelle est sa vitesse (en 10<sup>5</sup> m·s⁻¹) à ${rb} cm? (${KSI}; e = 1,6 × 10<sup>−19</sup> C; m<sub>p</sub> = 1,67 × 10<sup>−27</sup> kg)`,
  s3: (Q, ra, va, rb, vb, dv, r) => `V<sub>A</sub> = kQ/r<sub>A</sub> = ${K9} × ${Q} × 10<sup>−9</sup> / (${ra} × 10<sup>−2</sup>) = ${va} V; V<sub>B</sub> = ${K9} × ${Q} × 10<sup>−9</sup> / (${rb} × 10<sup>−2</sup>) = ${vb} V. La force électrique fournit le travail W = e(V<sub>A</sub> − V<sub>B</sub>) = e × ${dv} V, qui devient de l’énergie cinétique: v = √(2e × ${dv} / m<sub>p</sub>) ≈ <b>${r} × 10⁵ m·s⁻¹</b>`,
};

// fis12.lorentz : direction de la force et sens de rotation (produit vectoriel noté ∧)
S.LO = {
  dirs: ["Vers la droite (+x)", "Vers la gauche (−x)", "Vers le haut (+y)", "Vers le bas (−y)", "Sortant de la feuille (⊙)", "Entrant dans la feuille (⊗)"],
  dirTxt: ["vers la droite", "vers la gauche", "vers le haut", "vers le bas", "en sortant de la feuille (⊙)", "en entrant dans la feuille (⊗)"],
  vec: ["+\\vec{i}", "-\\vec{i}", "+\\vec{j}", "-\\vec{j}", "+\\vec{k}", "-\\vec{k}"],
  bTxt: ["dirigé vers la droite", "dirigé vers la gauche", "dirigé vers le haut", "dirigé vers le bas", "sortant de la feuille (⊙)", "entrant dans la feuille (⊗)"],
  dir_q: (pos, v, b) => `Sur un schéma où l’axe x est orienté vers la droite et l’axe y vers le haut, ${pos ? "un proton" : "un électron"} se déplace ${v} dans un champ magnétique ${b}. Quelle est la direction de la force magnétique?`,
  dir_s: (v, b, c, pos, r) => `$\\vec v$ est dirigé selon $${v}$ et $\\vec B$ selon $${b}$, donc $\\vec v \\wedge \\vec B$ est dirigé selon $(${v}) \\wedge (${b}) = ${c}$ (règle cyclique $\\vec i \\to \\vec j \\to \\vec k$).${pos ? "" : " La charge est négative: le sens s’inverse."} Force: <b>${r.toLowerCase()}</b>.`,
  giros: ["Sens horaire", "Sens antihoraire"],
  giro_q: (pos, sale) => `${pos ? "Un proton" : "Un électron"} entre perpendiculairement dans un champ magnétique uniforme ${sale ? "sortant de la feuille (⊙)" : "entrant dans la feuille (⊗)"}. Vu de devant la feuille, dans quel sens tourne-t-il?`,
  giro_s: (pos, sale, anti) => `Par exemple, s’il va vers la droite ($\\vec v = +\\vec i$) avec $\\vec B = ${sale ? "+" : "-"}\\vec k$: $\\vec v \\wedge \\vec B = ${sale ? "-" : "+"}\\vec j$${pos ? "" : ", et comme la charge est négative, la force est de sens opposé, selon $" + (sale ? "+" : "-") + "\\vec j$"}. Le centre du cercle est ${(sale === pos) ? "au-dessous" : "au-dessus"} de la particule: elle tourne dans le sens <b>${anti ? "antihoraire" : "horaire"}</b>.`,
};

// fis12.doshilos (deux fils : champ en un point et force sur une charge qui passe)
S.DH = {
  q: (d, I1, I2, sale2, p1, p2, lugar, pos, v) => `Deux fils longs et parallèles, perpendiculaires à la feuille, sont séparés de ${d} cm: le fil 1, à gauche, est parcouru par un courant de ${I1} A sortant de la feuille (⊙), et le fil 2, à droite, par un courant de ${I2} A ${sale2 ? "sortant de la feuille (⊙)" : "entrant dans la feuille (⊗)"}. Le point P est sur la droite qui joint les fils, à ${p1} cm du fil 1 et à ${p2} cm du fil 2 (${["entre les deux fils", "à gauche du fil 1", "à droite du fil 2"][lugar]}). L’axe x est orienté vers la droite et l’axe y vers le haut. a) Que vaut B<sub>y</sub> en P (μT, avec son signe)? b) ${pos ? "Un proton" : "Un électron"} passe en P à ${v} × 10<sup>5</sup> m·s⁻¹, parallèlement aux fils, en sortant de la feuille. Quelle force F<sub>x</sub> subit-il (en 10<sup>−18</sup> N, avec son signe)? (${MSI})`,
  fb: "B_y (μT)", ff: "F_x (10⁻¹⁸ N)",
  paso: (i, I, r, b, der, sale, arriba, eq) => `Fil ${i}: B = μ₀I/(2πr) = 2 × 10<sup>−7</sup> × ${I} / ${r} ${eq} ${b} μT. Son courant ${sale ? "sort de la feuille: les doigts tournent dans le sens antihoraire" : "entre dans la feuille: les doigts tournent dans le sens horaire"} et P est à sa ${der ? "droite" : "gauche"}, donc son champ est dirigé vers ${arriba ? "le haut (+)" : "le bas (−)"}.`,
  suma: (by, pos, v, fx, e) => `a) B<sub>y</sub> ${e[0]} <b>${by} μT</b>. b) $\\vec v = v\\,\\vec k$ et $\\vec B = B_y\\,\\vec j$: $\\vec v \\wedge \\vec B = v B_y\\,(\\vec k \\wedge \\vec j) = -v B_y\\,\\vec i$, donc F<sub>x</sub> = −q v B<sub>y</sub> = −(${pos ? "+" : "−"}1,6 × 10<sup>−19</sup>) × ${v} × 10<sup>5</sup> × (${by} × 10<sup>−6</sup>) ${e[1]} <b>${fx} × 10<sup>−18</sup> N</b>: ${!/[1-9]/.test(fx) ? "il n’y a pas de force" : fx.startsWith("−") ? "vers la gauche" : "vers la droite"}.`,
};

// fis12.faraday : sens, champ variable, champ sinusoïdal et bobine qui tourne
S.FA = {
  sentidos: ["Sens horaire", "Sens antihoraire", "Aucun courant ne circule"],
  // [cause, variation du flux : +1 augmente, −1 diminue, 0 ne change pas]
  causas: [["le champ augmente", 1], ["le champ diminue", -1], ["on étire la spire et son aire augmente", 1], ["on écrase la spire et son aire diminue", -1],
    ["la spire entre dans la région où règne le champ", 1], ["la spire sort de la région où règne le champ", -1], ["le champ est constant et la spire est immobile", 0],
    ["la spire se déplace sans tourner dans un champ uniforme, sans en sortir", 0]],
  sen_q: (hacia, c) => `Une spire est dans le plan de la feuille, dans un champ magnétique perpendiculaire ${hacia ? "sortant de la feuille (vers le lecteur, ⊙)" : "entrant dans la feuille (en s’éloignant du lecteur, ⊗)"}, et ${c}. Vu de devant la feuille, dans quel sens circule le courant induit?`,
  sen_s: (hacia, cambio, k) => cambio === 0 ? `Le flux ne varie pas, donc aucune f.é.m. n’est induite: <b>aucun courant ne circule</b>.` :
    `Le flux ${hacia ? "sortant" : "entrant"} ${cambio > 0 ? "augmente" : "diminue"}. D’après la loi de Lenz, le champ induit ${cambio > 0 ? "s’oppose à cette augmentation: il est de sens opposé" : "compense cette diminution: il est de même sens"}, ${(cambio > 0) === hacia ? "entrant dans la feuille" : "sortant de la feuille"}. Avec le pouce dans ce sens, les doigts tournent dans le sens <b>${k === 0 ? "horaire" : "antihoraire"}</b>.`,
  bt_q: (N, Sf, a, sg, b) => `Une bobine de ${N} spires et de ${Sf} cm² est perpendiculaire à un champ B(t) = ${a} ${sg} ${b}t (unités SI). Quelle f.é.m. (V, en valeur absolue) est induite?`,
  bt_s: (a, sg, b, Sf, N, sube, r) => `Φ = NBS, avec S = ${Sf} m². dB/dt = ${sube ? "+" : "−"}${b} T·s⁻¹ (la dérivée de ${a} ${sg} ${b}t). e = −NS dB/dt = ${sube ? "−" : "+"}${N} × ${Sf} × ${b}: |e| = <b>${r} V</b>, constante.`,
  sin_q: (N, Sf, B0, f) => `Une bobine fixe de ${N} spires et de ${Sf} cm² est perpendiculaire à un champ qui varie selon B = ${B0} sin(2π × ${f} t) (en T). Quelle est la f.é.m. maximale (V)?`,
  sin_s: (f, w, N, Sf, B0, r) => `ω = 2π × ${f} ≈ ${w} rad·s⁻¹. e = −NS dB/dt = −NSB₀ω cos(ωt) (dérivée d’une fonction composée), de valeur maximale e<sub>max</sub> = NSB₀ω = ${N} × ${Sf} × ${B0} × ${w} ≈ <b>${r} V</b>`,
  giro_q: (N, Sf, B, t) => `Une bobine de ${N} spires et de ${Sf} cm² est perpendiculaire à un champ de ${B} T; en ${t} s, elle tourne jusqu’à lui être parallèle. Quelle f.é.m. moyenne (V) est induite?`,
  giro_s: (B, Sf, phi, N, t, r) => `Au début, le flux à travers une spire vaut BS = ${B} × ${Sf} = ${phi} Wb (normale parallèle au champ); à la fin, 0 (cos 90° = 0). |e<sub>moy</sub>| = N |ΔΦ|/Δt = ${N} × ${phi} / ${t} = <b>${r} V</b>`,
};

// fis12.varilla (tige sur des rails)
S.VA = {
  q: (L, v, B, R) => `Une tige de ${L} m glisse à ${v} m·s⁻¹ sur deux rails reliés par une résistance de ${R} Ω, dans un champ magnétique de ${B} T perpendiculaire au circuit. Calculer la f.é.m. (V), l’intensité du courant (A), la force de Laplace qui freine la tige (N) et la puissance (W) nécessaire pour maintenir sa vitesse.`,
  fe: "e (V)", fi: "I (A)", ff: "F (N)", fp: "$\\mathcal{P}$ (W)",
  s: (B, L, v, e, R, I, F, P) => `e = Bℓv = ${B} × ${L} × ${v} = <b>${e} V</b>. I = e/R = ${e} / ${R} = <b>${I} A</b>. F = IℓB = ${I} × ${L} × ${B} = <b>${F} N</b>, opposée à la vitesse (loi de Lenz). $\\mathcal{P}$ = Fv = <b>${P} W</b>, égale à la puissance dissipée dans la résistance (eI): conservation de l’énergie.`,
};

// fis12.transformador : f.é.m. à un instant, valeur efficace et pertes en ligne
S.TR = {
  inst_q: (N, Sm, B, t) => `Une bobine de ${N} spires et de ${Sm} m² tourne à la fréquence de 50 Hz dans un champ magnétique de ${B} T; à t = 0, son plan est perpendiculaire au champ. Quelle est la f.é.m. (V) à t = ${t} ms?`,
  inst_s: (e0, t, ph, s, r) => `e = e<sub>max</sub> sin ωt, avec e<sub>max</sub> = NBSω ≈ ${e0} V et ω = 100π rad·s⁻¹. À t = ${t} ms: ωt = 100π × ${t} × 10<sup>−3</sup> ≈ ${ph} rad (calculatrice en mode radian!), sin ωt ≈ ${s}; e ≈ ${e0} × ${s} ≈ <b>${r} V</b>`,
  ef_q: (N, Sm, B) => `Une bobine de ${N} spires et de ${Sm} m² tourne à la fréquence de 50 Hz dans un champ magnétique de ${B} T. Quelle est la valeur efficace (V) de la f.é.m.?`,
  ef_s: (N, B, Sm, e0, r) => `e<sub>max</sub> = NBSω = ${N} × ${B} × ${Sm} × 100π ≈ ${e0} V; e<sub>eff</sub> = e<sub>max</sub>/√2 = ${e0} / 1,414 ≈ <b>${r} V</b>`,
  lin_v: [15, 20, 63, 90, 225, 400], lin_pmax: { 15: 2, 20: 4 },   // tensions des lignes du réseau français (kV) : HTA 15 et 20 kV, HTB 63, 90, 225 et 400 kV (RTE)
  lin_q: (P, V, R) => `Une ligne électrique de résistance ${R} Ω transporte une puissance de ${P} MW sous une tension de ${V} kV. Calculer l’intensité (A) et la puissance perdue par effet Joule dans les câbles (kW).`,
  fi: "I (A)", fp: "$\\mathcal{P}_\\text{pertes}$ (kW)",
  lin_s: (P, V, I, R, pp, pc) => `I = $\\mathcal{P}$/U = ${P} × 10<sup>6</sup> / (${V} × 10<sup>3</sup>) = <b>${I} A</b>. $\\mathcal{P}_\\text{pertes}$ = RI² = ${R} × ${I}² = <b>${pp} kW</b>, soit ${pc} % de la puissance transportée. Plus la tension est élevée, plus l’intensité est faible et plus les pertes sont réduites.`,
};

// fis12.mas : amplitude et phase à l’origine à partir de x₀ et v₀
S.MA = {
  q: (m, k, x0, v0) => `Une masse de ${m} kg est accrochée à un ressort de raideur ${k} N·m⁻¹. À t = 0, elle est en x = ${x0} cm et sa vitesse vaut ${v0} m·s⁻¹. On écrit x(t) = A sin(ωt + φ₀): calculer A (cm) et φ₀ (rad, entre 0 et 2π).`,
  fa: "A (cm)", ff: "φ₀ (rad)",
  s: (m, k, w, x0, v0, A, sn, cs, xpos, vpos, f) => `ω = √(k/m) = √(${k}/${m}) = ${w} rad·s⁻¹. Par conservation de l’énergie, A = √(x₀² + v₀²/ω²) = √((${x0})² + (${v0}/${w})²) m = <b>${A} cm</b>. À t = 0: sin φ₀ = x₀/A = ${sn} et cos φ₀ = v₀/(Aω) = ${cs}; sinus ${xpos ? "positif" : "négatif"} et cosinus ${vpos ? "positif" : "négatif"}: ${xpos ? (vpos ? "premier" : "deuxième") : (vpos ? "quatrième" : "troisième")} quadrant. φ₀ ≈ <b>${f} rad</b>.`,
};

// fis12.ondas : un point à un instant, déphasage et phase à l’origine
S.ON = {
  fy: "y (cm)", fv: "v_y (m·s⁻¹)",
  pt_q: (eq, x, t) => `Une onde a pour équation ${ond(eq)} (unités SI). Calculer l’élongation (cm) et la vitesse de vibration (m·s⁻¹) du point d’abscisse x = ${x} m à l’instant t = ${t} s.`,
  pt_s: (w, t, sg, k, x, ph, A, y, v, e) => `Phase: ${w} × ${t} ${sg} ${k} × ${x} ${e[0]} ${ph} rad (calculatrice en mode radian). y = ${A} sin(${ph}) m ${e[1]} <b>${y} cm</b>. v<sub>y</sub> = Aω cos(phase) = ${A} × ${w} × cos(${ph}) ≈ <b>${v} m·s⁻¹</b>.`,
  dx_q: (eq, dx) => `Une onde a pour équation ${ond(eq)} (unités SI). Quel est le déphasage (rad) entre deux points distants de ${dx} m?`,
  dx_s: (k, dx, c, r) => `Δφ = k Δx = ${k} × ${dx} = ${c}π ≈ <b>${r} rad</b>`,
  dt_q: (eq, dt) => `Une onde a pour équation ${ond(eq)} (unités SI). Quel est le déphasage (rad) en un même point entre deux instants séparés de ${dt} s?`,
  dt_s: (w, dt, c, r) => `Δφ = ω Δt = ${w} × ${dt} = ${c}π ≈ <b>${r} rad</b>`,
  estados: ["est en y = 0 et monte", "est au plus haut (y = A)", "est en y = 0 et descend", "est au plus bas (y = −A)"],
  fases: ["0", "π/2", "π", "3π/2"],
  f0_q: (A, f, v, menos, e) => `Une onde d’amplitude ${A} m et de fréquence ${f} Hz se propage à ${v} m·s⁻¹ vers ${menos ? "+x" : "−x"}. En x = 0 et à t = 0, le point ${e}. Si l’on écrit y = A sin(ωt ${menos ? "−" : "+"} kx + φ₀), que vaut φ₀?`,
  f0_s: (w, k, sg, A, c) => `ω = ${w} rad·s⁻¹ et k = ${k} rad·m⁻¹ (signe ${sg} car l’onde se propage vers ${sg === "−" ? "+x" : "−x"}). En x = 0, t = 0: y = ${A} sin φ₀ et v<sub>y</sub> = Aω cos φ₀. ${["y = 0 ⇒ φ₀ = 0 ou π; le point monte (v<sub>y</sub> > 0, cos φ₀ > 0) ⇒ φ₀ = <b>0</b>.", "y = A ⇒ sin φ₀ = 1 ⇒ φ₀ = <b>π/2</b>.", "y = 0 ⇒ φ₀ = 0 ou π; le point descend (v<sub>y</sub> < 0, cos φ₀ < 0) ⇒ φ₀ = <b>π</b>.", "y = −A ⇒ sin φ₀ = −1 ⇒ φ₀ = <b>3π/2</b> (ou −π/2)."][c]}`,
};

// fis12.fenomenos : tuyaux sonores
S.FE = {
  tubo_q: (cerrado, L, sig) => `Un tuyau sonore de ${L} m, ${cerrado ? "fermé à une extrémité" : "ouvert aux deux extrémités"}, est rempli d’air (v = 340 m·s⁻¹). Quelle est ${sig ? "la fréquence (Hz) du premier harmonique possible au-dessus du fondamental" : "sa fréquence fondamentale (Hz)"}?`,
  tubo_s: (cerrado, n, L, r) => cerrado ? `Fermé à une extrémité: nœud à l’extrémité fermée et ventre à l’extrémité ouverte; seuls les harmoniques de rang impair existent, f = (2n − 1) v/(4L). ${n === 1 ? "Fondamental" : "Le suivant possible est l’harmonique de rang 3"}: f = ${n} × 340 / (4 × ${L}) ≈ <b>${r} Hz</b>` :
    `Ouvert aux deux extrémités: ventres aux deux extrémités, même formule que pour la corde: f<sub>n</sub> = n v/(2L). ${n === 1 ? "Fondamental" : "Harmonique de rang 2"}: f = ${n} × 340 / (2 × ${L}) ≈ <b>${r} Hz</b>`,
};

// fis12.snell : deux milieux, longueur d’onde dans le milieu et lame à faces parallèles
S.SN = {
  med: ["verre", "eau", "diamant", "huile"],
  dos_q: (m1, n1, m2, n2, i) => `Un rayon lumineux passe ${du(m1)} (n = ${n1}) ${au(m2)} (n = ${n2}) avec un angle d’incidence de ${i}°. Quel est l’angle de réfraction (°)?`,
  dos_s: (n1, i, n2, s, r, aleja) => `n₁ sin i₁ = n₂ sin i₂ ⇒ sin i₂ = ${n1} × sin ${i}° / ${n2} ≈ ${s} ⇒ i₂ ≈ <b>${r}°</b>: ${aleja ? "le rayon s’écarte de la normale (il passe dans un milieu d’indice plus petit)" : "le rayon se rapproche de la normale (il passe dans un milieu d’indice plus grand)"}.`,
  lam_q: (l, n) => `Une lumière de longueur d’onde ${l} nm dans le vide entre dans un milieu d’indice n = ${n}. Quelle est sa longueur d’onde (nm) dans ce milieu?`,
  lam_s: (l, n, r) => `La fréquence ne change pas et la vitesse est divisée par n, donc λ = λ₀/n = ${l} / ${n} ≈ <b>${r} nm</b> (et la couleur reste la même).`,
  lam2_q: (e, i, n) => `Un rayon arrive avec un angle d’incidence de ${i}° sur une lame de verre à faces parallèles de ${e} cm d’épaisseur (n = ${n}). De combien (cm) le rayon émergent est-il décalé latéralement?`,
  lam2_s: (i, n, r, e, dif, d) => `À l’intérieur: sin i₂ = sin ${i}°/${n} ⇒ i₂ ≈ ${r}°. Le rayon ressort parallèle au rayon incident, décalé de d = e sin(i₁ − i₂)/cos i₂ = ${e} × sin ${dif}° / cos ${r}° ≈ <b>${d} cm</b>`,
};

// fis12.doslentes (système de deux lentilles)
S.DL = {
  q: (s, f1, D, f2) => `Un objet est placé à ${s} cm devant une lentille convergente L₁ de distance focale f′₁ = ${f1} cm. À ${D} cm derrière elle se trouve une lentille L₂ de distance focale f′₂ = ${f2} cm. Calculer la position de l’image donnée par L₁ ($\\overline{O_1A_1}$, cm), celle de l’image finale mesurée depuis L₂ ($\\overline{O_2A'}$, cm) et le grandissement total (mesures algébriques orientées dans le sens de la lumière).`,
  f1: "$\\overline{O_1A_1}$ (cm)", f2: "$\\overline{O_2A'}$ (cm)", fa: "γ total",
  s: (f1, s1, sp1, A1, D, s2, f2, sp2, A2, A, e) => `Lentille L₁: 1/$\\overline{O_1A_1}$ = 1/${f1} + 1/(${s1}) ⇒ $\\overline{O_1A_1}$ ${e[0]} <b>${sp1} cm</b>; γ₁ = $\\overline{O_1A_1}$/$\\overline{O_1A}$ ${e[1]} ${A1}. Cette image sert d’objet pour L₂, située à ${D} cm: $\\overline{O_2A_1}$ = $\\overline{O_1A_1}$ − ${D} ${e[2]} ${s2} cm (devant L₂). Lentille L₂: 1/$\\overline{O_2A'}$ = 1/(${f2}) + 1/(${s2}) ⇒ $\\overline{O_2A'}$ ${e[3]} <b>${sp2} cm</b>; γ₂ ${e[4]} ${A2}. Grandissement total: γ = γ₁ × γ₂ ${e[5]} <b>${A}</b>.`,
};

// fis12.relatividad : énergie cinétique relativiste et vitesse pour E = n E₀
S.RE = {
  parts: [["un électron", 0.511], ["un proton", 938.3]],
  ec_q: (p, b) => `Quelle énergie cinétique (MeV) possède ${p} qui se déplace à ${b}c? (Énergies de masse: électron 0,511 MeV; proton 938,3 MeV)`,
  ec_s: (b, g, e0, r) => `γ = 1/√(1 − ${b}²) = ${g}; E<sub>c</sub> = (γ − 1)mc² = (${g} − 1) × ${e0} ≈ <b>${r} MeV</b>`,
  v_q: n => `À quelle fraction de la vitesse de la lumière (v/c) doit se déplacer une particule pour que son énergie totale soit égale à ${n} fois son énergie de masse?`,
  v_s: (n, inv, r) => `E = γmc² = ${n} mc² ⇒ γ = ${n} ⇒ 1 − v²/c² = 1/${n}² = ${inv} ⇒ v/c = √(1 − ${inv}) ≈ <b>${r}</b>`,
};

// fis12.frenado (h et W₀ à partir de deux mesures de la tension d’arrêt)
S.FR = {
  metales: [["le sodium ou le potassium", 2.3], ["le sodium ou le potassium", 2.3], ["le césium", 2.1], ["le lithium ou le calcium", 2.9], ["le lithium ou le calcium", 2.9], ["le zinc", 4.3], ["le cuivre", 4.7]],
  q: (f1, V1, f2, V2) => `On éclaire un métal avec une lumière de fréquence ${f1} × 10<sup>15</sup> Hz: la tension d’arrêt vaut ${V1} V; avec ${f2} × 10<sup>15</sup> Hz, elle vaut ${V2} V. Calculer h (en 10<sup>−34</sup> J·s), le travail d’extraction (eV) et la fréquence seuil (en 10<sup>15</sup> Hz). (e = 1,6 × 10<sup>−19</sup> C)`,
  fh: "h (10⁻³⁴ J·s)", fw: "W₀ (eV)", ff: "ν₀ (10¹⁵ Hz)",
  s: (V2, V1, f2, f1, s, h, hf, W, f0, met, e) => `eU₀ = hν − W₀, donc U₀ = (h/e)ν − W₀/e: c’est une droite de coefficient directeur h/e. Coefficient directeur = (${V2} − ${V1}) / ((${f2} − ${f1}) × 10<sup>15</sup>) ${e[0]} ${s} × 10<sup>−15</sup> V·s, et h = e × coefficient directeur ${e[0]} 1,6 × 10<sup>−19</sup> × ${s} × 10<sup>−15</sup> ${e[1]} <b>${h} × 10<sup>−34</sup> J·s</b>. Avec la première mesure, en eV: hν ${e[0]} ${s} × 10<sup>−15</sup> × ${f1} × 10<sup>15</sup> ${e[2]} ${hf} eV et W₀ = hν − eU₀ ${e[0] + e[2] === "==" ? "=" : "≈"} ${hf} − ${V1} ${e[3]} <b>${W} eV</b> (c’est ${met}). ν₀ = W₀/h ${e[4]} <b>${f0} × 10<sup>15</sup> Hz</b>.`,
};

// fis12.enlace : défaut de masse à partir des masses (masses des noyaux)
S.EN = {
  // [noyau, Z, A, masse du noyau (u)]
  nucleos: [["hélium 4", 2, 4, 4.00151], ["lithium 7", 3, 7, 7.01436], ["carbone 12", 6, 12, 11.99671], ["azote 14", 7, 14, 13.99923], ["oxygène 16", 8, 16, 15.99052], ["fer 56", 26, 56, 55.92068], ["uranium 235", 92, 235, 234.99342]],
  q: (name, Z, A, m) => `La masse du noyau ${de(name)} (Z = ${Z}; A = ${A}) vaut ${m} u. Avec m<sub>p</sub> = 1,00728 u et m<sub>n</sub> = 1,00866 u, calculer son défaut de masse (u) et son énergie de liaison par nucléon (MeV). (${U1})`,
  fm: "Δm (u)", fe: "E_ℓ/A (MeV)",
  s: (Z, N, m, dm, e, A, ea) => `Δm = Z m<sub>p</sub> + N m<sub>n</sub> − m = ${Z} × 1,00728 + ${N} × 1,00866 − ${m} = <b>${dm} u</b>. E<sub>ℓ</sub> = Δm × 931,5 = ${e} MeV; E<sub>ℓ</sub>/A = ${e} / ${A} = <b>${ea} MeV par nucléon</b>.`,
};

// fis12.laplace
S.LP = {
  f_q: (L, I, B, a) => `Quelle force (en N) s’exerce sur une portion de ${L} cm d’un fil parcouru par un courant de ${I} A, ${a === 90 ? "perpendiculaire à" : `qui fait un angle de ${a}° avec`} un champ magnétique de ${B} T?`,
  f_s: (I, L, B, a, r) => `Force de Laplace: F = IℓB sin α = ${I} × ${L} × ${B} × sin ${a}° = <b>${r} N</b>.${a === 90 ? "" : " Si le fil était parallèle au champ, la force serait nulle."}`,
  i_q: (L, B, F) => `Quelle intensité (en A) doit parcourir un fil de ${L} cm, perpendiculaire à un champ magnétique de ${B} T, pour que la force qu’il subit vaille ${F} N?`,
  i_s: (F, L, B, r) => `D’après F = IℓB (sin 90° = 1): I = F/(ℓB) = ${F} / (${L} × ${B}) = <b>${r} A</b>.`,
  bal_q: (L, m, B) => `Une portion horizontale de ${L} cm d’un fil de ${m} g est suspendue à deux ressorts dans un champ magnétique horizontal de ${B} T, perpendiculaire au fil. Quelle intensité (en A) fait que les ressorts ne supportent plus aucun poids? (g = 9,8 N·kg⁻¹)`,
  bal_s: (m, L, B, r) => `La force de Laplace doit compenser le poids: IℓB = mg, donc I = mg/(ℓB) = ${m} × 9,8 / (${L} × ${B}) ≈ <b>${r} A</b> (avec le sens du courant qui oriente la force vers le haut).`,
  m_q: (N, Sf, I, B, th) => `Une bobine de ${N} spires de ${Sf} cm², parcourue par un courant de ${I} A, est placée dans un champ magnétique uniforme de ${B} T. ${th === 90 ? "Son plan est parallèle au champ." : `Sa normale fait un angle de ${th}° avec le champ.`} Quel est le moment (en N·m) du couple qui s’exerce sur elle?`,
  m_s: (N, I, Sf, B, th, r) => `$\\mathcal{M}$ = NISB sin θ, où θ est l’angle entre la <b>normale</b> et le champ${th === 90 ? " (plan parallèle au champ: θ = 90°, couple maximal)" : ""}. S = ${Sf} m². $\\mathcal{M}$ = ${N} × ${I} × ${Sf} × ${B} × sin ${th}° = <b>${r} N·m</b>.`,
  im_q: (N, Sf, B, M) => `Une bobine de ${N} spires et de ${Sf} cm² a son plan parallèle à un champ magnétique de ${B} T. Quelle intensité (en A) produit un couple de moment ${M} N·m?`,
  im_s: (M, N, Sf, B, r) => `Plan parallèle au champ: θ = 90°. I = $\\mathcal{M}$/(NSB) = ${M} / (${N} × ${Sf} × ${B}) = <b>${r} A</b> (S en m²).`,
  cambio: (i, x) => { const [sujet, fem] = [["l’intensité", true], ["la longueur du fil plongée dans le champ", true], ["le champ magnétique", false]][i];
    return `${sujet} est ${{ 2: "doublé", 3: "triplé", 0.5: "divisé" }[x]}${fem ? "e" : ""}${x === 0.5 ? " par deux" : ""}`; },
  lista: cs => cs.length > 1 ? cs.slice(0, -1).join(", ") + " et " + cs[cs.length - 1] : cs[0],
  prop_q: c => `Un fil parcouru par un courant est placé dans un champ magnétique. Si ${c}, par combien la force qui s’exerce sur le fil est-elle multipliée?`,
  prop_s: (fs, r, many) => `F = IℓB sin α est proportionnelle à I, à ℓ et à B: elle est multipliée par ${many ? `${fs.split(" · ").join(" × ")} = ` : ""}<b>${r}</b>.`,
};

// fis12.ojo
S.OJ = {
  miope_q: r => `Quelle vergence (en dioptries) doivent avoir les lunettes d’une personne myope dont le punctum remotum est à ${r} cm? (On néglige la distance entre les lunettes et l’œil.)`,
  miope_s: (r, P) => `La lentille doit donner des objets éloignés (${OA} → −∞) une image virtuelle au punctum remotum (${OAp} = −${r} m): C = 1/${OAp} − 1/${OA} = 1/(−${r}) = <b>${P} δ</b>. C’est une lentille divergente.`,
  lejos_q: pp => `Une personne a son punctum proximum à ${pp} cm et veut lire à 25 cm. Quelle vergence (en dioptries) doivent avoir ses lunettes?`,
  lejos_s: (pp, inv, P) => `La lentille doit donner du livre (${OA} = −0,25 m) une image virtuelle au punctum proximum (${OAp} = −${pp} m): C = 1/${OAp} − 1/${OA} = −${inv} + 4 = <b>${P} δ</b>. C’est une lentille convergente.`,
  lupa_q: f => `Quel est le grossissement d’une loupe de distance focale ${f} cm, l’image étant à l’infini (œil au repos)?`,
  lupa_s: (f, M) => `G = 25 cm / f′ = 25 / ${f} = <b>${M}</b>.`,
  lupaf_q: M => `Quelle distance focale (en cm) doit avoir une loupe pour donner un grossissement de ${M}, l’œil étant au repos?`,
  lupaf_s: (M, f) => `D’après G = 25 cm / f′: f′ = 25 / ${M} = <b>${f} cm</b>.`,
  micro_q: (fo, fc, L) => `Quel grossissement (en valeur absolue) donne un microscope dont l’objectif a une distance focale de ${fo} mm et l’oculaire de ${fc} mm, avec une longueur de tube de ${L} mm?`,
  micro_s: (L, fo, fc, a, b, M) => `|G| = (L / f′<sub>ob</sub>) × (250 mm / f′<sub>oc</sub>) = (${L} / ${fo}) × (250 / ${fc}) = ${a} × ${b} = <b>${M}</b>. L’image finale est renversée.`,
  tele_q: (fo, fc) => `Quel grossissement donne une lunette astronomique dont l’objectif a une distance focale de ${fo} m et l’oculaire de ${fc} cm?`,
  tele_s: (fo, fc, M) => `|G| = f′<sub>ob</sub> / f′<sub>oc</sub>, les deux distances focales étant exprimées dans la même unité: ${fo} cm / ${fc} cm = <b>${M}</b>.`,
  tubo_q: (fo, fc) => `Une lunette de Kepler a un objectif de ${fo} m de distance focale et un oculaire de ${fc} cm. Quelle est la longueur approximative (en m) du tube?`,
  tubo_s: (fo, fc, L) => `Le foyer image de l’objectif et le foyer objet de l’oculaire sont confondus (lunette afocale), donc le tube mesure la somme des distances focales: ${fo} + ${fc} = <b>${L} m</b>.`,
  acom_q: s => `Dans un modèle simple de l’œil, la lentille est à ${s} mm de la rétine. Quelle est sa vergence (en dioptries) quand l’œil regarde à l’infini?`,
  acom_s: (s, P) => `L’œil regarde à l’infini: l’image se forme sur la rétine, C = 1/${OAp} − 1/${OA} = 1/${s} − 0 ≈ <b>${P} δ</b>. Pour voir net à 25 cm, le cristallin doit gagner environ 4 δ de plus (accommodation).`,
  // [question, options (la bonne d’abord), explication]
  conceptos: [
    ["Quel type de lentille corrige la myopie?", ["Divergente", "Convergente", "Cylindrique"], "L’œil myope est trop convergent et l’image d’un objet éloigné se forme en avant de la rétine: il faut une lentille <b>divergente</b>."],
    ["Quel type de lentille corrige l’hypermétropie?", ["Convergente", "Divergente", "Cylindrique"], "L’œil hypermétrope n’est pas assez convergent et l’image se forme en arrière de la rétine: il faut une lentille <b>convergente</b>."],
    ["Quel type de lentille corrige l’astigmatisme?", ["Cylindrique", "Convergente", "Divergente"], "La cornée n’a pas la même courbure dans toutes les directions: on corrige avec une lentille <b>cylindrique</b>."],
    ["Que voit mal une personne myope?", ["De loin", "De près", "Les couleurs"], "L’œil myope forme l’image des objets éloignés en avant de la rétine: il voit mal <b>de loin</b>."],
    ["La presbytie apparaît avec l’âge parce que…", ["Le cristallin perd de sa souplesse et l’œil ne peut plus accommoder pour voir de près", "L’œil s’allonge", "La cornée devient trop bombée"], "En perdant sa souplesse, le cristallin n’accommode plus: le punctum proximum s’éloigne. On corrige avec des lentilles convergentes pour lire."],
    ["L’image formée par l’œil sur la rétine est…", ["Réelle, renversée et plus petite", "Virtuelle et droite", "Réelle, droite et plus grande"], "L’œil est un système convergent, comme un appareil photo: l’image est <b>réelle, renversée et plus petite</b>; le cerveau la remet à l’endroit."],
    ["Pour un instrument d’astronomie (lunette ou télescope), le plus important est…", ["Le diamètre de l’objectif, qui collecte plus de lumière", "Le grossissement", "La longueur du tube"], "Plus l’objectif est grand, <b>plus il collecte de lumière</b>: on voit des astres plus faibles et des détails plus fins."],
    ["Comment l’œil fait-il la mise au point sur des objets situés à différentes distances?", ["Les muscles ciliaires modifient la courbure du cristallin", "Le cristallin s’approche ou s’éloigne de la rétine", "La pupille change de taille"], "C’est l’<b>accommodation</b>: la vergence du cristallin change. Les appareils photo, eux, déplacent l’objectif."],
  ],
};

// fis12.ondasem (ν pour la fréquence d’une onde électromagnétique)
S.OE = {
  fm_q: f => `Quelle est la longueur d’onde (en m) d’une station de radio FM qui émet à ${f} MHz? (c = 3 × 10<sup>8</sup> m·s⁻¹)`,
  fm_s: (f, l) => `λ = c/ν = 3 × 10<sup>8</sup> / (${f} × 10<sup>6</sup>) ≈ <b>${l} m</b>.`,
  ghz: [["le wifi", 2.4], ["le wifi dans sa bande haute", 5], ["un four à micro-ondes", 2.45], ["le Bluetooth", 2.4], ["un radar routier", 24]],
  ghz_q: (w, f) => `${cap(w)} fonctionne à ${f} GHz. Quelle est la longueur d’onde (en cm) de ce rayonnement? (c = 3 × 10<sup>8</sup> m·s⁻¹)`,
  ghz_s: (f, l) => `λ = c/ν = 3 × 10<sup>8</sup> / (${f} × 10<sup>9</sup>) m = 30 / ${f} cm ≈ <b>${l} cm</b>.`,
  luz_q: l => `Quelle est la fréquence d’une lumière de longueur d’onde ${l} nm? Donner le résultat en unités de 10<sup>14</sup> Hz.`,
  luz_s: (l, f) => `ν = c/λ = 3 × 10<sup>8</sup> / (${l} × 10<sup>−9</sup>) ≈ <b>${f} × 10<sup>14</sup> Hz</b>.`,
  b_q: E => `Le champ électrique d’une onde électromagnétique dans le vide a une amplitude de ${E} V·m⁻¹. Quelle est l’amplitude du champ magnétique? Donner le résultat en unités de 10<sup>−8</sup> T.`,
  b_s: (E, b, n) => `Pour une onde électromagnétique, E = cB: B₀ = E₀/c = ${E} / (3 × 10<sup>8</sup>) ≈ <b>${b} × 10<sup>−8</sup> T</b>${n ? ` = ${n} T` : ""}. C’est minuscule: les antennes détectent surtout le champ électrique.`,
  // [trajet, distance (mantisse, exposant), en minutes]
  viajes: [["du Soleil à la Terre", 1.5, 11, true], ["de la Lune à la Terre", 3.84, 8, false], ["de Jupiter à la Terre, quand elles sont au plus près", 6.3, 11, true], ["d’un satellite GPS à la Terre", 2.02, 7, false]],
  t_q: (w, d, min) => `Combien de temps met la lumière pour aller ${w} (distance ${d} m)? Donner le résultat en ${min ? "minutes, avec un chiffre après la virgule" : "secondes"}.`,
  t_s: (d, t, min, r) => `t = d/c = ${d} / (3 × 10<sup>8</sup>) ≈ ${t} s${min ? ` = <b>${r} min</b>` : `: <b>${r} s</b>`}.`,
  int_q: (P, r) => `Une lampe émet ${P} W de lumière de la même façon dans toutes les directions. Quelle intensité (en W·m⁻²) reçoit-on à ${r} m d’elle?`,
  int_s: (P, r, I) => `La puissance se répartit sur une sphère de rayon ${r} m: I = $\\mathcal{P}$/(4πr²) = ${P} / (4π × ${r * r}) ≈ <b>${I} W·m⁻²</b>. Elle est inversement proportionnelle au carré de la distance.`,
  // [rayonnement, longueurs d’onde d’exemple, domaine, sujet, nom dans la phrase]
  espectro: [["Ondes radio", ["3 m", "300 m", "10 m"], "supérieures à 1 m", "Les ondes radio ont des", "des ondes radio"], ["Micro-ondes", ["12 cm", "1 cm", "5 mm"], "comprises entre 1 mm et 1 m", "Les micro-ondes ont des", "des micro-ondes"],
    ["Infrarouge", ["10 μm", "2 μm", "900 nm"], "comprises entre 700 nm et 1 mm", "Le rayonnement infrarouge a des", "de l’infrarouge"], ["Lumière visible", ["500 nm", "650 nm", "450 nm"], "comprises entre 400 et 700 nm", "La lumière visible a des", "du visible"],
    ["Ultraviolet", ["250 nm", "300 nm", "100 nm"], "comprises entre 10 et 400 nm", "Le rayonnement ultraviolet a des", "de l’ultraviolet"], ["Rayons X", ["0,1 nm", "1 nm", "0,05 nm"], "comprises entre 0,01 et 10 nm", "Les rayons X ont des", "des rayons X"],
    ["Rayons gamma", ["0,001 nm", "0,0005 nm", "0,002 nm"], "inférieures à 0,01 nm", "Les rayons gamma ont des", "des rayons gamma"]],
  tipo_q: l => `Quel type de rayonnement électromagnétique a une longueur d’onde de ${l}?`,
  tipo_s: (l, e) => `${e[3]} longueurs d’onde ${e[2]}. Un rayonnement de ${l} appartient au domaine <b>${e[4]}</b>.`,
  masf_q: "Lequel de ces rayonnements a la fréquence la plus élevée?",
  menf_q: "Lequel de ces rayonnements a la fréquence la plus basse?",
  orden_s: (e, hi) => `Par fréquence croissante: ondes radio, micro-ondes, infrarouge, visible, ultraviolet, rayons X et gamma (la longueur d’onde varie en sens inverse). La fréquence la plus ${hi ? "élevée" : "basse"} est celle <b>${e[4]}</b>.`,
};

// fis12.debroglie
S.DB = {
  v_q: v => `Quelle est la longueur d’onde de de Broglie (en nm) d’un électron qui se déplace à ${v} × 10<sup>6</sup> m·s⁻¹? (h = 6,63 × 10<sup>−34</sup> J·s; m = 9,1 × 10<sup>−31</sup> kg)`,
  v_s: (v, l) => `λ = h/(mv) = 6,63 × 10<sup>−34</sup> / (9,1 × 10<sup>−31</sup> × ${v} × 10<sup>6</sup>) ≈ <b>${l} nm</b>, de l’ordre de la taille d’un atome.`,
  V_q: V => `Quelle est la longueur d’onde (en nm) d’un électron accéléré depuis le repos sous une tension de ${V} V? (h = 6,63 × 10<sup>−34</sup> J·s; m = 9,1 × 10<sup>−31</sup> kg; e = 1,6 × 10<sup>−19</sup> C)`,
  V_s: (V, l) => `De ½mv² = eU, on tire p = √(2meU): λ = h/√(2meU) = 6,63 × 10<sup>−34</sup> / √(2 × 9,1 × 10<sup>−31</sup> × 1,6 × 10<sup>−19</sup> × ${V}) ≈ <b>${l} nm</b>.`,
  ep_q: "Un électron et un proton se déplacent à la même vitesse. Combien de fois la longueur d’onde de de Broglie de l’électron est-elle plus grande que celle du proton? (m<sub>p</sub> = 1,67 × 10<sup>−27</sup> kg; m<sub>e</sub> = 9,1 × 10<sup>−31</sup> kg)",
  ep_s: r => `λ = h/(mv): à vitesse égale, λ est inversement proportionnelle à la masse. λ<sub>e</sub>/λ<sub>p</sub> = m<sub>p</sub>/m<sub>e</sub> ≈ <b>${r}</b>.`,
  dxe_q: dx => `La position d’un électron est connue avec une indétermination de ${dx} m. Quelle est l’indétermination minimale sur sa vitesse? Donner le résultat en unités de 10<sup>5</sup> m·s⁻¹. (h = 6,63 × 10<sup>−34</sup> J·s; m = 9,1 × 10<sup>−31</sup> kg)`,
  dxe_s: (dx, r) => `D’après Δx Δp ≥ h/(4π): Δv ≥ h/(4πm Δx) = 6,63 × 10<sup>−34</sup> / (4π × 9,1 × 10<sup>−31</sup> × ${dx}) ≈ <b>${r} × 10<sup>5</sup> m·s⁻¹</b>. C’est pourquoi on parle d’orbitales dans l’atome, et non d’orbites.`,
  dxp_q: "Un proton est confiné dans un noyau, avec Δx ≈ 10<sup>−14</sup> m. Quelle est l’indétermination minimale sur sa vitesse? Donner le résultat en unités de 10<sup>6</sup> m·s⁻¹. (h = 6,63 × 10<sup>−34</sup> J·s; m<sub>p</sub> = 1,67 × 10<sup>−27</sup> kg)",
  dxp_s: r => `Δv ≥ h/(4πm Δx) = 6,63 × 10<sup>−34</sup> / (4π × 1,67 × 10<sup>−27</sup> × 10<sup>−14</sup>) ≈ <b>${r} × 10<sup>6</sup> m·s⁻¹</b>: les nucléons se déplacent très vite dans le noyau.`,
  dE_q: t => `Un atome reste dans un état excité pendant environ ${t} s. Quelle est l’indétermination minimale sur l’énergie de cet état? Donner le résultat en unités de 10<sup>−8</sup> eV. (h = 6,63 × 10<sup>−34</sup> J·s; 1 eV = 1,6 × 10<sup>−19</sup> J)`,
  dE_s: (t, r) => `ΔE ≥ h/(4πΔt) = 6,63 × 10<sup>−34</sup> / (4π × ${t}) J; en divisant par 1,6 × 10<sup>−19</sup>: ≈ <b>${r} × 10<sup>−8</sup> eV</b>. C’est pourquoi les raies spectrales ont une largeur naturelle.`,
  p_q: l => `Quelle est la quantité de mouvement d’un photon de longueur d’onde ${l} nm? Donner le résultat en unités de 10<sup>−27</sup> kg·m·s⁻¹. (h = 6,63 × 10<sup>−34</sup> J·s)`,
  p_s: (l, r) => `Pour un photon, p = h/λ = 6,63 × 10<sup>−34</sup> / (${l} × 10<sup>−9</sup>) ≈ <b>${r} × 10<sup>−27</sup> kg·m·s⁻¹</b>. (On n’utilise pas mv: le photon n’a pas de masse.)`,
};

// fis12.reacciones
S.RN = {
  elem: { Kr: "krypton", Sr: "strontium", Rb: "rubidium", Zr: "zirconium", Y: "yttrium", Mo: "molybdène" },
  fisn_q: (x, y) => `Compléter l’équation de la fission ²³⁵U + n → ${x} + ${y} + x n. Que vaut x?`,
  fisn_s: (ax, ay, n) => `Le nombre de masse se conserve: 235 + 1 = ${ax} + ${ay} + x, donc x = 236 − ${ax + ay} = <b>${n}</b> neutrons.`,
  fisx_q: (x, n) => `Compléter l’équation de la fission <sup>235</sup><sub>92</sub>U + <sup>1</sup><sub>0</sub>n → ${x} + <sup>A</sup><sub>Z</sub>X + ${n} <sup>1</sup><sub>0</sub>n. Que valent A et Z?`,
  fisx_s: (ax, n, A, zx, Z, el) => `Le nombre de nucléons et la charge se conservent. A = 236 − ${ax} − ${n} = <b>${A}</b>; Z = 92 − ${zx} = <b>${Z}</b>: c’est un noyau ${de(el)} ${A}.`,
  // [réaction, masse des réactifs, masse des produits] (u)
  reac: [["D + T → ⁴He + n (masses en u: D 2,014102; T 3,016049; ⁴He 4,002603; n 1,008665)", 5.030151, 5.011268],
    ["D + D → ³He + n (masses en u: D 2,014102; ³He 3,016029; n 1,008665)", 4.028204, 4.024694],
    ["D + D → T + p (masses en u: D 2,014102; T 3,016049; p 1,007825)", 4.028204, 4.023874],
    ["D + ³He → ⁴He + p (masses en u: D 2,014102; ³He 3,016029; ⁴He 4,002603; p 1,007825)", 5.030131, 5.010428],
    ["⁶Li + n → ⁴He + T (masses en u: ⁶Li 6,015123; n 1,008665; ⁴He 4,002603; T 3,016049)", 7.023788, 7.018652],
    ["²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3 n (masses en u: ²³⁵U 235,043930; n 1,008665; ¹⁴¹Ba 140,914411; ⁹²Kr 91,926156)", 236.052595, 235.866562]],
  q_q: r => `Quelle énergie (en MeV) libère la réaction ${r}? (${U1})`,
  q_s: (mr, mp, dm, Q) => `Réactifs: ${mr} u; produits: ${mp} u. Δm = ${dm} u, et Q = Δm × 931,5 ≈ <b>${Q} MeV</b>. Les produits ont une masse un peu plus faible, car ils sont plus liés.`,
  fps_q: P => `Un réacteur produit une puissance thermique de ${P} MW. Si chaque fission libère environ 200 MeV, combien de fissions se produisent chaque seconde? Donner le résultat en unités de 10<sup>19</sup>. (1 MeV = 1,6 × 10<sup>−13</sup> J)`,
  fps_s: (P, n) => `Chaque fission: 200 × 1,6 × 10<sup>−13</sup> = 3,2 × 10<sup>−11</sup> J. Nombre de fissions par seconde = ${P} × 10<sup>6</sup> / (3,2 × 10<sup>−11</sup>) ≈ <b>${n} × 10<sup>19</sup></b>.`,
  // [réaction, A, Z, particule] (années précédées de « en » : non groupées)
  trans: [["<sup>14</sup><sub>7</sub>N + <sup>4</sup><sub>2</sub>He → <sup>17</sup><sub>8</sub>O + <sup>A</sup><sub>Z</sub>X", 1, 1, "un proton (la réaction de Rutherford, en 1919)"],
    ["<sup>9</sup><sub>4</sub>Be + <sup>4</sup><sub>2</sub>He → <sup>12</sup><sub>6</sub>C + <sup>A</sup><sub>Z</sub>X", 1, 0, "un neutron (c’est ainsi que Chadwick l’a découvert, en 1932)"],
    ["<sup>27</sup><sub>13</sub>Al + <sup>4</sup><sub>2</sub>He → <sup>30</sup><sub>15</sub>P + <sup>A</sup><sub>Z</sub>X", 1, 0, "un neutron (la réaction qui a donné le premier isotope radioactif artificiel, en 1934)"],
    ["<sup>7</sup><sub>3</sub>Li + <sup>1</sup><sub>1</sub>H → 2 <sup>A</sup><sub>Z</sub>X", 4, 2, "de l’hélium 4: deux particules α"],
    ["<sup>2</sup><sub>1</sub>H + <sup>3</sup><sub>1</sub>H → <sup>A</sup><sub>Z</sub>X + <sup>1</sup><sub>0</sub>n", 4, 2, "de l’hélium 4 (la fusion du deutérium et du tritium)"],
    ["<sup>6</sup><sub>3</sub>Li + <sup>1</sup><sub>0</sub>n → <sup>4</sup><sub>2</sub>He + <sup>A</sup><sub>Z</sub>X", 3, 1, "du tritium (c’est ainsi qu’on produira le tritium dans les réacteurs de fusion)"]],
  trans_q: r => `Compléter l’équation de la réaction nucléaire ${r}. Que valent A et Z?`,
  trans_s: (A, Z, name) => `Le nombre de masse et la charge se conservent: A = <b>${A}</b> et Z = <b>${Z}</b>. C’est ${name}.`,
  // [question, options (la bonne d’abord), explication]
  conceptos: [
    ["Dans un réacteur nucléaire, le modérateur sert à…", ["Ralentir les neutrons pour qu’ils provoquent davantage de fissions de l’uranium 235", "Absorber les neutrons et arrêter le réacteur", "Refroidir le combustible"], "L’uranium 235 fissionne beaucoup plus facilement avec des neutrons <b>lents</b>. Ce sont les barres de contrôle qui absorbent les neutrons."],
    ["Dans un réacteur nucléaire, les barres de contrôle servent à…", ["Absorber des neutrons et réguler la réaction en chaîne", "Ralentir les neutrons", "Produire de la vapeur"], "Elles contiennent du bore ou du cadmium et <b>absorbent les neutrons</b>; enfoncées complètement, elles arrêtent la réaction."],
    ["De quoi la fusion nucléaire a-t-elle besoin pour se produire?", ["De températures de plus de cent millions de degrés, pour vaincre la répulsion électrique", "D’uranium enrichi", "De neutrons lents"], "Les noyaux, chargés positivement, se repoussent: ils ne s’approchent assez que s’ils se heurtent à des vitesses énormes, donc à des <b>températures extrêmement élevées</b> (un plasma)."],
    ["Par rapport à celle des réactifs, la masse des produits d’une fission ou d’une fusion est…", ["Un peu plus faible; la différence est libérée sous forme d’énergie", "Exactement la même", "Plus grande"], "Le nombre de nucléons se conserve, mais ils sont plus liés: la masse diminue un peu et l’énergie Q = Δm c² est libérée."],
    ["À quoi sert le fluor 18 en médecine?", ["C’est un émetteur de positons utilisé en tomographie par émission de positons (TEP)", "C’est une source de neutrons", "Il sert à stériliser les instruments"], "On le fixe sur du glucose: les cellules qui consomment le plus de glucose, comme les cellules tumorales, apparaissent sur l’image de <b>TEP</b>."],
    ["Une centrale nucléaire peut-elle exploser comme une bombe atomique?", ["Non: son combustible n’est pas assez enrichi", "Oui, si le refroidissement tombe en panne", "Oui, si l’on retire les barres de contrôle"], "L’uranium d’une centrale ne contient que 3 à 5 % d’uranium 235. Il peut y avoir des explosions de vapeur ou d’hydrogène, mais <b>pas d’explosion nucléaire</b>."],
    ["D’où vient l’énergie du Soleil?", ["De la fusion de l’hydrogène en hélium", "De la fission de l’uranium", "De la combustion de l’hydrogène"], "En son centre, à 15 millions de degrés, la chaîne proton-proton transforme l’hydrogène en <b>hélium</b>."],
    ["Quel pourcentage d’uranium 235 contient le combustible d’une centrale nucléaire?", ["Environ 3 à 5 %", "0,7 %, comme l’uranium naturel", "Plus de 90 %"], "On l’enrichit de 0,7 % (uranium naturel) à <b>3 à 5 %</b>."],
  ],
};

// ── Mise en forme de tout ce qui sort de ces textes, hors balises HTML (sauf <b>) ──
// Entiers de 4 chiffres et plus → 1 000 (pas sous un radical, ni les années précédées de « en ») ; espace insécable
// entre un nombre et son unité ; espace fine insécable avant ; : ? ! et % collés.
const UNITS = "(?:[kMGmµμncfp]?(?:m|g|s|W|J|N|Pa|C|V|A|T|Wb|Hz|eV|Bq|pc)|F|u|ua|Ω|°C|K|rad|dB|δ|min|an|ans|jours)(?![\\wÀ-ÿ’'])";
const UNIT = new RegExp("([\\dπ²³⁰¹⁴⁵⁶⁷⁸⁹](?:</?b>)?) (?=" + UNITS + ")", "g");
const g4 = s => s.split(/(√\([^()]*\))/).map((p, i) => i % 2 ? p
  : p.replace(/(?<![\d\/]|\d[.,]|overline">)(?<!\ben )\d{4,}(?!\d|<\/sup>)/g, n => window.WA.H.n(+n))).join("");
const typo = s => g4(s).replace(UNIT, "$1" + NB)
  .replace(/(?<=\S)(?<!&[a-zA-Z]+|&#\d+);(?=[\s<]|$)/g, NF + ";")
  .replace(/(?<=\S)([:?!])(?=[\s<)]|$)/g, NF + "$1")
  .replace(/(\d)[   ]?%/g, "$1" + NF + "%")
  .replace(/«[   ]?/g, "«" + NB).replace(/[   ]?»/g, NB + "»");
const mef = s => {
  if (Array.isArray(s)) return s.map(mef);
  if (typeof s !== "string") return s;
  return s.replace(new RegExp("(</su[pb]>) (?=" + UNITS + ")", "g"), "$1" + NB).replace(/(<\/(?:sup|sub)>)([;:?])(?=[\s<]|$)/g, "$1" + NF + "$2")
    .split(/(<(?!\/?b>)\/?[a-zA-Z][^>]*>)/).map((p, i) => i % 2 ? p : typo(p)).join("");
};
const wrap = o => { for (const k of Object.keys(o)) { const v = o[k];
  if (typeof v === "function") o[k] = (...a) => mef(v(...a));
  else if (typeof v === "string") o[k] = mef(v);
  else if (v && typeof v === "object") wrap(v); } };
wrap(S);
})();
