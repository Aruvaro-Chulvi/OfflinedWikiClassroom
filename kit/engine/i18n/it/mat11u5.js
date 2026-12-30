/* WikiAula — testi di gen/mat11u5.js in italiano (3ª superiore, unità 5: I vettori nel piano). Componenti e coordinate con il punto e
   virgola: S.m11.nota (it/mat11u1.js). */
"use strict";
(function () {
const G = window.WA.I18N.it.gen;
const IT = window.WA.I18N.it.gram;
const S = G.m11 = G.m11 || {};
const T = {
  ve_f: ["Prima componente", "Seconda componente"],
  ve_pf: ["Ascissa (x)", "Ordinata (y)"],
  // m11.ve.componentes
  ve_comp_q: (A, B) => `Calcola le componenti del vettore <b>AB</b>, con A${A} e B${B}.`,
  ve_comp_s: r => `Si sottraggono le coordinate, estremo meno origine: AB = B − A = ${r.replace(/= (\([^()]*\))$/, "= <b>$1</b>")}.`,
  // m11.ve.modulo
  ve_mod_q: v => `Calcola il modulo del vettore <b>v = ${v}</b> (se serve, arrotonda ai centesimi).`,
  ve_mod_s: (a, b, r) => `|v| = √(${a}² + ${b}²) = <b>${r}</b>.`,
  ve_un_q: v => `Calcola il versore che ha la direzione e il verso di <b>v = ${v}</b> (arrotonda ai centesimi).`,
  ve_un_s: (a, b, h, fr, r, e) => `Dividiamo il vettore per il suo modulo: |v| = √(${a}² + ${b}²) = ${h}, quindi v/|v| = ${fr} ${e} <b>${r}</b> (il suo modulo è 1).`,
  // m11.ve.combinacion
  ve_comb_q: e => `Calcola <b>${e}</b>.`,
  ve_comb_d: (e, u, v) => `${e}, con u = ${u} e v = ${v}`,
  ve_comb_s: (mul, sum) => `${mul ? `Moltiplichiamo ogni vettore per il suo numero: ${mul}. ` : ""}Sommiamo componente per componente: ${sum}.`,
  // m11.ve.puntomedio
  ve_pm_q: (A, B) => `Calcola il punto medio del segmento di estremi A${A} e B${B}.`,
  ve_pm_s: (e, r) => `Si fa la media delle coordinate: M = ${e} = <b>${r}</b>.`,
  ve_tri_q: (A, B, two) => `Dividi il segmento di estremi A${A} e B${B} in tre parti uguali. Qual è il punto di divisione più vicino <b>${two ? "a B" : "ad A"}</b>?`,
  ve_tri_s: (v, fr, part, sum) => `AB = ${v}. I punti di divisione si ottengono sommando ad A un terzo e due terzi di AB; quello che cerchiamo è A + ${fr} · AB, con ${fr} · AB = ${part}: ${sum}.`,
  // m11.ve.escalar, .angulo
  ve_esc_q: (u, v) => `Calcola il prodotto scalare di <b>u = ${u}</b> e <b>v = ${v}</b>.`,
  ve_esc_s: (e, r) => `u · v = u₁v₁ + u₂v₂ = ${e} = <b>${r}</b>.`,
  ve_ang_q: (u, v) => `Calcola l’angolo formato da <b>u = ${u}</b> e <b>v = ${v}</b>, in gradi (arrotonda ai centesimi).`,
  ve_ang_s: (dot, m1, m2, c, r, ex) => `cos α = (u · v)/(|u| · |v|) = ${dot}/(${m1} · ${m2}) ${ex ? "=" : "≈"} ${c} → α ${/,/.test(r) ? "≈" : "="} <b>${r}°</b>.`,
  ve_angt_q: (A, B, C) => `Calcola l’angolo nel vertice A del triangolo di vertici A${A}, B${B} e C${C}, in gradi (arrotonda ai centesimi).`,
  ve_angt_s: (u, v, dot) => `L’angolo in A è formato dai vettori che escono da A: u = AB = ${u} e v = AC = ${v}. AB · AC = ${dot}.`,
  // m11.ve.perpendicular, .paralelo
  ve_perp_q: (u, v) => `Per quale valore di k i vettori <b>u = ${u}</b> e <b>v = ${v}</b> sono perpendicolari?`,
  ve_perp_s: (eq, r) => `Due vettori sono perpendicolari se il loro prodotto scalare è 0: ${eq} → <b>k = ${r}</b>.`,
  ve_par_q: (u, v) => `Per quale valore di k i vettori <b>u = ${u}</b> e <b>v = ${v}</b> sono paralleli?`,
  ve_par_s: (eq, r) => `Due vettori sono paralleli se le loro componenti sono proporzionali: ${eq} → <b>k = ${r}</b>.`,
  ve_hint: "Per esempio: se k = −3/2, scrivi −3/2",
  ve_al_q: (A, B, C) => `I punti A${A}, B${B} e C${C} sono allineati?`,
  ve_al_opts: ["Sì", "No"],
  ve_al_s: (u, w, det, ok) => `Sono allineati se u = AB = ${u} e v = AC = ${w} sono paralleli, cioè se u₁v₂ − u₂v₁ = 0: ${det}. ${ok ? "<b>Sì</b>, sono allineati." : "Non è 0: <b>non</b> sono allineati."}`,
  // m11.ve.proyeccion
  ve_proy_q: (u, v) => `Calcola la proiezione (con il segno) di <b>u = ${u}</b> su <b>v = ${v}</b> (arrotonda ai centesimi).`,
  ve_proy_s: (dot, m, r, ex) => `proj = (u · v)/|v| = ${dot}/${m} ${ex ? "=" : "≈"} <b>${r}</b>.`,
  ve_pv_q: (u, v) => `Calcola il vettore proiezione di <b>u = ${u}</b> su <b>v = ${v}</b> (arrotonda ai centesimi).`,
  ve_pv_s: (dot, m2, v, r, e) => `Il vettore proiezione è (u · v / |v|²) · v. Qui u · v = ${dot} e |v|² = ${m2}: (${dot}/${m2}) · ${v} ${e} <b>${r}</b>.`,
  // m11.ve.base
  vb_t: {
    ctx: ["Un pallone viene lanciato a {r} m/s", "Una forza di {r} N tira un oggetto", "Una barca naviga a {r} km/h"],
    q0: (ctx, r, th) => `${ctx.replace("{r}", r)} in una direzione che forma un angolo di ${th}° con il semiasse positivo delle x. Calcola le componenti del vettore (arrotonda ai centesimi).`,
    s0: (r, th, vx, vy, v) => `Un vettore di modulo r che forma un angolo θ con il semiasse positivo delle x è (r cos θ; r sin θ): ${r} · cos ${th}° ${vx} e ${r} · sin ${th}° ${vy}. Vettore: <b>${v}</b>.`,
    q1: v => `Che angolo forma il vettore <b>v = ${v}</b> con il semiasse positivo delle x? (in gradi, tra 0° e 360°; arrotonda ai centesimi)`,
    s1: (b, a, calc, add, r) => `tan θ = v₂/v₁ = ${b}/${a}; la calcolatrice dà ${calc}°. ${add ? `Per i segni delle componenti, il vettore si trova ${add === 360 ? "nel quarto quadrante, e un angolo negativo si riporta tra 0° e 360° aggiungendo un giro" : "in un altro quadrante"}: ${calc}° + ${add}° = ` : "Le due componenti sono positive (primo quadrante): "}<b>${r}°</b>.`,
    q2: (w, u, v) => `I vettori u = ${u} e v = ${v} formano una base. Scrivi <b>w = ${w}</b> come w = a · u + b · v.`,
    s2: (u, v, e1, e2, a, b) => `a · ${u} + b · ${v} = w. Uguagliando componente per componente otteniamo un sistema: ${e1} e ${e2}. Lo risolviamo: <b>a = ${a}, b = ${b}</b>.`,
  },
};
IT.wrap(T);
Object.assign(S, T);
})();
