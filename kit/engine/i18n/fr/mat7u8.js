/* WikiAula — textes de gen/mat7u8.js (5e · Unité 8 : droites et angles), en français de France.
   Typographie : espace fine insécable (U+202F) avant ; : ! ? et %, espace insécable dans les guillemets ;
   « : » de la division entouré d’espaces normales ; « × » pour multiplier. Segment [AB], droite (d).
   « Adjacents » au sens français (ceux que l’espagnol appelle « consecutivos ») : les angles côte à côte qui
   forment un angle plat sont dits ici « adjacents » et « supplémentaires ».
   S.m7 est partagé par les fichiers mat7u*.js : l’enveloppement final ne touche que les clés de ce fichier. */
"use strict";
(function () {
const G = window.WA.I18N.fr.gen;
const S = G.m7 = G.m7 || {};
const T = {
  an_tipo_q: a => `Comment appelle-t-on un angle de <b>${a}</b> ?`,
  an_tipos: ["Aigu", "Droit", "Obtus", "Plat"],
  an_tipo_s: [
    "Il mesure moins de 90° : c’est un angle <b>aigu</b>.",
    "Il mesure exactement 90° : c’est un angle <b>droit</b>.",
    "Il mesure plus de 90° et moins de 180° : c’est un angle <b>obtus</b>.",
    "Il mesure exactement 180° : c’est un angle <b>plat</b>.",
  ],
  an_comp_q: (a, c) => `Combien mesure l’angle ${c ? "complémentaire" : "supplémentaire"} d’un angle de <b>${a}°</b> ? (en degrés)`,
  an_comp_s: (a, c, r) => `${c ? "Deux angles complémentaires ont une somme de 90°" : "Deux angles supplémentaires ont une somme de 180°"} : ${c ? 90 : 180}° − ${a}° = <b>${r}°</b>.`,
  an_par_q: "Les droites horizontales sont parallèles. Combien mesure l’angle marqué « ? », en degrés ?",
  an_par_s_eq: (a) => `Les deux angles sont à la même position par rapport aux parallèles (correspondants, alternes ou opposés par le sommet) : ils ont la même mesure, <b>${a}°</b>.`,
  an_par_s_sup: (a, r) => `Les deux angles sont supplémentaires : l’un est égal à l’angle voisin de l’autre, et deux angles voisins sur une droite ont une somme de 180°. 180° − ${a}° = <b>${r}°</b>.`,
  // Solution avec le nom de la paire (leçon « Angles ») : rel = opuestos, adyacentes, correspondientes, alt_int, alt_ext, distintos
  an_par_s: (rel, a, r) => ({
    opuestos: `Ils sont au même croisement, l’un en face de l’autre : ils sont <b>opposés par le sommet</b> et ont la même mesure, <b>${r}°</b>.`,
    adyacentes: `Ils sont au même croisement, l’un à côté de l’autre (<b>adjacents</b>) : ensemble, ils forment un angle plat, donc leur somme est 180°. 180° − ${a}° = <b>${r}°</b>.`,
    correspondientes: `Ils sont à la même place à chaque croisement : ils sont <b>correspondants</b> et ont la même mesure, <b>${r}°</b>.`,
    alt_int: `Ils sont entre les parallèles, de part et d’autre de la sécante (ils dessinent un « Z ») : ils sont <b>alternes-internes</b> et ont la même mesure, <b>${r}°</b>.`,
    alt_ext: `Ils sont à l’extérieur des parallèles, de part et d’autre de la sécante : ils sont <b>alternes-externes</b> et ont la même mesure, <b>${r}°</b>.`,
    distintos: `À chaque croisement, il n’y a que deux mesures, une aiguë et une obtuse, dont la somme est 180°. L’angle de ${a}° est ${a < 90 ? "aigu" : "obtus"} et l’angle marqué est ${a < 90 ? "obtus" : "aigu"} : 180° − ${a}° = <b>${r}°</b>.`,
  })[rel],
  an_sx_q: e => `Calcule : <b>${e}</b>`,
  an_sx_f: ["Degrés (°)", "Minutes (′)", "Secondes (″)"],
  // Une retenue : 76″ = 1′ 16″ → je retiens 1′ : 63′ + 1′ = 64′
  an_sx_carry: (exc, conv, q, sum) => `${exc} = ${conv} → je retiens ${q} : ${sum}.`,
  an_sx_sum_s: (raw, steps, r) => `J’additionne séparément chaque unité : ${raw}.` + (steps.length ? "<br>" + steps.join("<br>") : " Aucune colonne n’atteint 60.") + `<br>Résultat : <b>${r}</b>.`,
  // Un emprunt : on ne peut pas enlever 40″ à 15″ → je prends 1′ = 60″
  an_sx_borrow: (u, b, a, pide, res) => `On ne peut pas enlever ${b} à ${a} : je prends ${pide} à la colonne de gauche → ${res}.`,
  an_sx_borrow0: (b, a, res) => `On ne peut pas enlever ${b} à ${a}, et il n’y a pas de minutes (0′) où prendre. Je prends 1° = 60′ aux degrés puis, sur ces minutes, 1′ = 60″ → ${res}.`,
  an_sx_res_s: (prep, op, r) => (prep.length ? prep.join("<br>") + "<br>" : "On peut soustraire chaque colonne sans rien emprunter.<br>") + `Je soustrais séparément chaque unité : ${op} = <b>${r}</b>.`,
  // Division (exemple 6) : les degrés, puis ce qui reste passe en minutes (et en secondes)
  an_sx_div_g: (D, n, d, r) => `Pour les degrés, ${D} : ${n} = ${d}°` + (r ? ` et il reste ${r}° = ${60 * r}′.` : " et il ne reste rien."),
  an_sx_div_m: (r1, M, mt, n, m, r2) => `Pour les minutes, ${r1 ? `${60 * r1}′ + ${M}′ = ${mt}′, et ` : ""}${mt}′ : ${n} = ${m}′`
    + (r2 < 0 ? "." : r2 ? ` et il reste ${r2}′ = ${60 * r2}″.` : " et il ne reste rien."),
  an_sx_div_s: (r2, sg, st, n, s) => `Pour les secondes, ${r2 ? `${60 * r2}″ + ${sg}″ = ${st}″, et ` : ""}${st}″ : ${n} = ${s}″.`,
  // le générateur écrit « ${an_sx_res}: » : l’espace fine est donc dans le mot
  an_sx_res: "Résultat ",
  an_sx_mul_s: (raw, steps, r) => `Je multiplie séparément chaque unité : ${raw}.` + (steps.length ? "<br>" + steps.join("<br>") : " Aucune colonne n’atteint 60.") + `<br>Résultat : <b>${r}</b>.`,
  an_sx_conv_q: a => `Exprime <b>${a}°</b> en degrés, minutes et secondes.`,
  an_sx_conv_s: (d, fr, mins, m, rest, s, r) => `Degrés : la partie entière, ${d}°.<br>Minutes : ${fr} × 60 = ${mins}′.`
    + (rest ? `<br>Je garde ${m}′ et il reste ${rest}′. Secondes : ${rest} × 60 = ${s}″.` : "") + `<br>Résultat : <b>${r}</b>.`,
  an_sx_seg_q: a => `Combien de secondes y a-t-il dans <b>${a}</b> ?`,
  an_sx_seg_s: (d, ds, m, ms, s, r) => `${d}° = ${d} × 3600 = ${ds}″ ; ${m}′ = ${m} × 60 = ${ms}″ ; et ${s}″. Total : ${ds} + ${ms} + ${s} = <b>${r}″</b>.`,
  an_tri_q: (a, b) => `Deux angles d’un triangle mesurent <b>${a}°</b> et <b>${b}°</b>. Combien mesure le troisième, en degrés ?`,
  an_tri_s: (a, b, r) => `La somme des angles d’un triangle est égale à 180° : 180° − ${a}° − ${b}° = <b>${r}°</b>.`,
  an_cua_q: (a, b, c) => `Trois angles d’un quadrilatère mesurent ${a}°, ${b}° et ${c}°. Combien mesure le quatrième, en degrés ?`,
  an_cua_s: (a, b, c, r) => `La somme des angles d’un quadrilatère est égale à 360° : 360° − ${a}° − ${b}° − ${c}° = <b>${r}°</b>.`,
  an_pol_q: (n, name) => `Quelle est la somme des angles intérieurs d’un ${name} (${n} côtés), en degrés ?`,
  an_pol_s: (n, r) => `À partir d’un sommet, un polygone à n côtés se partage en n − 2 triangles : 180° × (${n} − 2) = <b>${r}°</b>.`,
  an_reg_q: (n, name) => `Combien mesure chaque angle intérieur d’un ${name} régulier (${n} côtés), en degrés ?`,
  an_reg_s: (n, sum, r) => `Somme des angles : 180° × (${n} − 2) = ${sum}°. Comme ils sont tous égaux, chacun mesure ${sum}° : ${n} = <b>${r}°</b>.`,
  an_pols: { 5: "pentagone", 6: "hexagone", 7: "heptagone", 8: "octogone", 9: "ennéagone", 10: "décagone", 12: "dodécagone", 4: "quadrilatère", 3: "triangle" },
  an_med_q: (d, l) => `Un point P est sur la médiatrice du segment [AB] et sa distance à A est de ${d} cm. À quelle distance de B se trouve-t-il, en cm ?`,
  an_med_s: d => `Tous les points de la médiatrice sont à la même distance des extrémités du segment : PB = PA = <b>${d}</b> cm.`,
  an_med2_q: l => `Un segment [AB] mesure ${l} cm. Sa médiatrice le coupe au point M. Combien mesure AM, en cm ?`,
  an_med2_s: (l, r) => `La médiatrice passe par le milieu du segment, donc AM = ${l} : 2 = <b>${r}</b> cm.`,
  // m7.an.medbis
  mb_bis_q: a => `La bissectrice d’un angle de <b>${a}</b> le partage en deux angles égaux. Combien mesure chacun d’eux, en degrés et minutes ?`,
  mb_bis_s: (a, D, d, r, M, mt, m, res) => `La bissectrice partage l’angle en deux moitiés : je calcule ${a} : 2.<br>Pour les degrés, ${D} : 2 = ${d}°`
    + (r ? ` et il reste 1° = 60′.<br>Pour les minutes, 60′${M ? ` + ${M}′ = ${mt}′` : ""}, et ${mt}′ : 2 = ${m}′.` : ` et il ne reste rien.<br>Pour les minutes, ${M}′ : 2 = ${m}′.`)
    + `<br>Chaque angle mesure <b>${res}</b>.`,
  mb_inv_q: h => `La bissectrice d’un angle forme avec l’un de ses côtés un angle de <b>${h}</b>. Combien mesure l’angle entier, en degrés et minutes ?`,
  mb_inv_s: (h, raw, carry, res) => `La bissectrice partage l’angle en deux moitiés égales, donc l’angle mesure le double : ${h} × 2 = ${raw}.`
    + (carry ? "<br>" + carry : "") + `<br>L’angle mesure <b>${res}</b>.`,
  mb_ec_q: (c, b, v) => `Le point P est sur la médiatrice du segment [AB]. La distance PA mesure (${c}x + ${b}) cm et la distance PB, ${v} cm. Combien vaut x ?`,
  mb_ec_s: (c, b, v, d, x) => `Les points de la médiatrice sont à la même distance de A et de B : PA = PB.<br>${c}x + ${b} = ${v} → ${c}x = ${v} − ${b} = ${d} → x = ${d} : ${c} = <b>${x}</b>.<br>Vérification : ${c} × ${x} + ${b} = ${v} cm ✓`,
  mb_ec2_q: (b, AB) => `Le segment [AB] mesure ${AB} cm et sa médiatrice le coupe en M. Si AM mesure (x + ${b}) cm, combien vaut x ?`,
  mb_ec2_s: (b, AB, v, x) => `La médiatrice passe par le milieu du segment, donc AM = ${AB} : 2 = ${v} cm.<br>x + ${b} = ${v} → x = ${v} − ${b} = <b>${x}</b>.`,
  // m7.geo.rectas
  gr_seg_q: (n, recta) => recta
    ? `Il y a ${n} points dans un plan, et trois d’entre eux ne sont jamais alignés. Combien de droites différentes passent par ces points, pris deux à deux ?`
    : `Combien de segments différents sont déterminés par <b>${n} points alignés</b> ?`,
  gr_seg_s: (n, recta, sum, r) => `Du premier point partent ${n - 1} ${recta ? "droites (une" : "segments (un"} vers chacun des autres). Du deuxième, ${n - 2} ${recta ? "nouvelles (celle" : "nouveaux (celui"} qui le relie au premier est déjà ${recta ? "comptée" : "compté"}), et ainsi de suite jusqu’à l’avant-dernier, qui n’en ajoute ${recta ? "qu’une" : "qu’un"}.<br>Total : ${sum} = <b>${r}</b>.`,
  gr_fig_q: t => `Quelle figure ${t} ?`,
  gr_figs: ["Droite", "Demi-droite", "Segment"],
  // [description, indice de la réponse, explication]
  gr_fig: [
    ["a une origine et n’a pas de fin", 1, "Elle a un début (l’origine), mais pas de fin"],
    ["a deux extrémités", 2, "Il est limité par deux points, ses extrémités"],
    ["n’a ni début ni fin", 0, "Elle se prolonge sans fin des deux côtés"],
    ["a une longueur que l’on peut mesurer avec la règle", 2, "On ne peut mesurer que ce qui a deux extrémités (les deux autres figures ne s’arrêtent pas)"],
    ["ressemble le plus au rayon de lumière d’une lampe de poche", 1, "La lumière part de la lampe (l’origine) et se prolonge sans fin"],
    ["ressemble le plus au bord d’une table", 2, "Le bord commence et finit, il a donc deux extrémités"],
    ["se trouve de chaque côté d’un point marqué sur une droite", 1, "Un point partage la droite en deux parties qui partent de lui et ne s’arrêtent pas"],
    ["se trouve entre deux points marqués sur une droite", 2, "La partie entre deux points a ces deux points pour extrémités"],
    ["se dessine avec des flèches des deux côtés pour montrer qu’elle continue", 0, "Les flèches des deux côtés indiquent qu’elle n’a ni début ni fin"],
  ],
  gr_fig_s: (why, r) => `${why} : c’est ${r === "Segment" ? "un" : "une"} <b>${r.toLowerCase()}</b>.`,
  gr_poss: ["Parallèles", "Perpendiculaires", "Sécantes, mais pas perpendiculaires"],
  gr_pos_q: (r, s, t, p1, p2) => `Dans un plan, (${r}) ${p1 ? "∥" : "⊥"} (${s}) et (${s}) ${p2 ? "∥" : "⊥"} (${t}) (∥ : parallèles ; ⊥ : perpendiculaires). Comment sont les droites (${r}) et (${t}) ?`,
  gr_pos_s: (r, s, t, p1, p2, par) => p1 && p2
    ? `(${r}) et (${t}) sont toutes les deux parallèles à (${s}) : elles ont la même direction que (${s}), donc elles ne se coupent jamais. Elles sont <b>parallèles</b>.`
    : !p1 && !p2
    ? `(${r}) et (${t}) sont toutes les deux perpendiculaires à (${s}), comme les barreaux d’une échelle par rapport à son montant : elles sont <b>parallèles</b>.`
    : `(${p1 ? r : t}) a la même direction que (${s}), et (${p1 ? t : r}) coupe (${s}) en formant des angles droits ; elle coupe donc aussi (${p1 ? r : t}) de la même façon. Elles sont <b>perpendiculaires</b>.`,
  an_bis_q: a => `La bissectrice d’un angle de ${a}° le partage en deux angles égaux. Combien mesure chacun d’eux, en degrés ?`,
  an_bis_s: (a, r, sx) => `La bissectrice le partage en deux moitiés, donc ${a}° : 2 = <b>${r}°</b>${sx ? ` (en degrés et minutes, ${sx}, car 0,5° = 30′)` : ""}.`,
  an_reloj_q: (h, m) => `Quel angle forment les aiguilles de l’horloge à <b>${window.WA.H.time(+h, +m)}</b> ? (le plus petit des deux, en degrés)`,
  // Position de chaque aiguille mesurée à partir du 12 ; si l’écart dépasse 180°, le plus petit angle est 360° moins cet écart
  an_reloj_s: (h, m, ah, am, big, small, diff, over, r, sx) => `Grande aiguille : ${m} × 6° = ${am}°. `
    + `Petite aiguille : ${h % 12 ? h + " × 30°" : "0° (le 12)"} + ${m} × 0,5° = ${ah}° (elle avance de 0,5° par minute). `
    + `Écart : ${big}° − ${small}° = ${diff}°. `
    + (over ? `C’est plus que 180°, donc le plus petit angle mesure 360° − ${diff}° = <b>${r}°</b>` : `C’est le plus petit angle : <b>${r}°</b>`)
    + (sx ? ` (c’est-à-dire ${sx}).` : "."),
};
// ── Mise en forme (comme i18n/fr/mat6.js), seulement sur les clés de ce fichier ──
const g4 = s => s.replace(/(?<![\d\/]|\d[.,]|overline">)\d{4,}(?!\d|,\d|\/|<\/sup>)/g, n => window.WA.H.n(+n));
const UNIT = /(\d(?:<\/?b>)?) (?=(?:k|h|da|d|c|m)?[mgL][²³]?(?![\wÀ-ÿ’'])|t(?![\wÀ-ÿ’'])|ha(?![\wÀ-ÿ])|min(?![\wÀ-ÿ])|h(?![\wÀ-ÿ’'])|€|°C)/g;
const fx = s => typeof s === "string" ? s.split(/(<(?!\/?b>)[\s\S]*?>)/).map((p, i) => i % 2 ? p : g4(p).replace(UNIT, "$1 ")).join("")
  : Array.isArray(s) ? s.map(fx) : s;
const wrap = o => { for (const k of Object.keys(o)) { const v = o[k]; if (typeof v === "function") o[k] = (...a) => fx(v(...a)); else if (v && typeof v === "object") wrap(v); } };
wrap(T);
Object.assign(S, T);
})();
