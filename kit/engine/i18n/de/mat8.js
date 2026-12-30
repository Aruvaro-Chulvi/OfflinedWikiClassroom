/* WikiAula — Texte von gen/mat8.js (Mathematik, Klasse 8), auf Deutsch.
   Pythagoras c² = a² + b² (c Hypotenuse); Kegel: Mantellinie s; Pyramide: Höhe der Seitenfläche a′; Zinsen Z = K · p · t / 100;
   Gerade y = mx + b; Punkte (x | y); Klassen [150; 155[; Mengen {2; 4; 6}; Kopf K und Zahl Z; Kartenspiel mit 52 Karten;
   M Mantelfläche, O Oberfläche, G Grundfläche, U Umfang; eulersche Formel E + F = K + 2. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const S = G.m8 = G.m8 || {};
const DE = window.WA.I18N.de.gram;
const { qty, noun, and, times, cap, pron, his } = DE;
const H = () => window.WA.H;
const neg = n => n < 0 ? "−" + Math.abs(n) : String(n);
const nn = x => H().n(x);                                          // 10 500
const dz = x => H().dec(x);                                        // 2,5
const pt = s => String(s).replace(/, /g, " | ");                   // (−3, 0,5) → (−3 | 0,5)
const pts = s => String(s).replace(/\((\d), (\d)\)/g, "($1 | $2)").replace(/\), \(/g, "), (");   // (1, 2), (2, 1) → (1 | 2), (2 | 1)
const semi = s => String(s).replace(/, /g, "; ");                  // Listen mit Zahlen
const fach = k => k === 2 ? "doppelt" : times(k);                  // doppelt, dreimal, viermal (so alt)
Object.assign(S, {
  NAMES: ["Lucia", "Hugo", "Sarah", "Leo", "Nora", "Matteo", "Alma", "Omar", "Ida", "Bruno", "Aylin", "Emre"],
  lista: l => and(l),   // «2, 4 und 6»
  // m8.potneg
  pn_q: e => `Berechne <b>${e}</b> (schreibe das Ergebnis als Bruch).`,
  pn_s: (b, e, r) => `Ein negativer Exponent bedeutet „1 durch die Potenz mit positivem Exponenten“: ${b}<sup>−${e}</sup> = 1/${b}<sup>${e}</sup> = <b>1/${r}</b>.`,
  pn2_q: (f, e) => `Berechne <b>(${f})<sup>−${e}</sup></b>.`,
  pn2_s: (p, q, e, a, b) => { const r = b === 1 ? `<b>${a}</b>` : `<b>${a}/${b}</b>`, inv = p === 1 ? `${q}` : `(${q}/${p})`;
    return `Negativer Exponent: Wir nehmen den Kehrwert des Bruchs, und der Exponent wird positiv: (${p}/${q})<sup>−${e}</sup> = ${e === 1 ? r : `${inv}<sup>${e}</sup> = ${p === 1 ? "" : `${q}<sup>${e}</sup>/${p}<sup>${e}</sup> = `}${r}`}.`; },
  pnn_s: (c, f, r, par) => par
    ? `Mit Klammer ist die Basis −${c}: (−${c})<sup>−${f}</sup> = 1/(−${c})<sup>${f}</sup> = ${f % 2 ? `1/(−${r}) = ` : ""}<b>${f % 2 ? "−" : ""}1/${r}</b> (${f % 2 ? "ungerader Exponent: negativ" : "gerader Exponent: positiv"}).`
    : `Ohne Klammer gehört der Exponent nur zur ${c}, und das Minus bleibt davor stehen: −${c}<sup>−${f}</sup> = −(1/${c}<sup>${f}</sup>) = <b>−1/${r}</b>.`,
  // m8.cientifica, m8.cientops
  nc_q: n => `Schreibe <b>${n}</b> in wissenschaftlicher Schreibweise, also als a · 10<sup>n</sup> (mit 1 ≤ a &lt; 10).`,
  nc_f: ["a (Mantisse)", "n (Exponent)"],
  nc_s: (n, m, e) => `Das Komma steht hinter der ersten Ziffer, die nicht 0 ist: Die Mantisse ist ${m}. Dafür wandert das Komma um <b>${Math.abs(e)}</b> ${noun("Stelle", Math.abs(e))} nach ${e > 0 ? "links (große Zahl: positiver Exponent)" : "rechts (kleine Zahl: negativer Exponent)"}: <b>${m} · 10<sup>${neg(e)}</sup></b>.`,
  nc2_q: e => `Welche Zahl ist <b>${e}</b>?`,
  nc2_s: (e, n) => `Das Komma wandert um ${qty(Math.abs(e), "Stelle")} nach ${e > 0 ? "rechts" : "links"}: <b>${n}</b>.`,
  nco_q: e => `Berechne und schreibe das Ergebnis in wissenschaftlicher Schreibweise (die Mantisse geht genau auf, du musst nicht runden): <b>${e}</b>`,
  nco_s: (mul, a, b, raw, e1, e2, s, adj, m, e) => {
    const op = mul ? "·" : ":", p2 = e2 < 0 ? `(${neg(e2)})` : String(e2);
    const t = `Mantissen: ${a} ${op} ${b} = ${raw}. Zehnerpotenzen: 10<sup>${neg(e1)}</sup> ${op} 10<sup>${neg(e2)}</sup> = 10<sup>${neg(e1)} ${mul ? "+" : "−"} ${p2}</sup> = 10<sup>${neg(s)}</sup>. `;
    if (adj > 0) return t + `Anpassen: ${raw} ist nicht kleiner als 10. Es ist ${raw} = ${m} · 10, also dividieren wir die Mantisse durch 10, und der Exponent wird um 1 größer: <b>${m} · 10<sup>${neg(e)}</sup></b>.`;
    if (adj < 0) return t + `Anpassen: ${raw} ist kleiner als 1. Wir multiplizieren die Mantisse mit 10 (${m}), und der Exponent wird um 1 kleiner: <b>${m} · 10<sup>${neg(e)}</sup></b>.`;
    return t + `Die Mantisse liegt schon zwischen 1 und 10: <b>${m} · 10<sup>${neg(e)}</sup></b>.`;
  },
  // m8.compuesta: [Wasserhähne und Liter, Maschinen und Teile, Herberge und Euro, Pferde und Futter]
  CP: {
    dd_q: [(a, d, m, a2, d2) => `Aus ${a} gleichen Wasserhähnen fließen in ${d} Stunden ${nn(m)} Liter in ein Becken. Wie viele Liter fließen aus ${a2} Wasserhähnen in ${d2} Stunden?`,
      (a, d, m, a2, d2) => `${a} gleiche Maschinen stellen in ${d} Stunden ${nn(m)} Teile her. Wie viele Teile stellen ${a2} Maschinen in ${d2} Stunden her?`,
      (a, d, m, a2, d2) => `In einer Herberge kostet das Essen für ${a} Personen in ${d} Tagen ${nn(m)} €. Wie viel Euro kostet es für ${a2} Personen in ${d2} Tagen?`,
      (a, d, m, a2, d2) => `Für ${a} Pferde braucht man in ${d} Tagen ${nn(m)} kg Futter. Wie viel Kilogramm braucht man für ${a2} Pferde in ${d2} Tagen?`],
    dd_s: [["Wasserhahn", "Stunde", "L", "mehr Wasserhähne, mehr Liter; mehr Stunden, auch mehr Liter", "1 Wasserhahn in 1 Stunde"],
      ["Maschine|f|Maschinen", "Stunde", "Teile", "mehr Maschinen, mehr Teile; mehr Stunden, auch mehr Teile", "1 Maschine in 1 Stunde"],
      ["Person", "Tag", "€", "mehr Personen, höhere Kosten; mehr Tage, auch höhere Kosten", "1 Person an 1 Tag"],
      ["Pferd", "Tag", "kg", "mehr Pferde, mehr Futter; mehr Tage, auch mehr Futter", "1 Pferd an 1 Tag"]].map(([x, y, u, w, eins]) => (a, d, m, ad, k, a2, d2, r) =>
      `Beide Zusammenhänge sind proportional (${w}). Wir rechnen über die Einheit, ${eins}: ${nn(m)} : (${a} · ${d}) = ${nn(m)} : ${nn(ad)} = ${nn(k)} ${u}. ${qty(a2, x)} in ${qty(d2, y, "d")}: ${nn(k)} · ${a2} · ${d2} = <b>${nn(r)} ${u}</b>.`),
    di_q: [(n, m, d, n2, m2) => `${n} Arbeiter asphaltieren in ${d} Tagen ${nn(m)} m Straße. Wie viele Tage brauchen ${n2} Arbeiter für ${nn(m2)} m?`,
      (n, m, d, n2, m2) => `${n} gleiche Drucker drucken in ${d} Minuten ${nn(m)} Seiten. Wie viele Minuten brauchen ${n2} Drucker für ${nn(m2)} Seiten?`],
    di_s: [["Meter", "Arbeiter", "Tage"], ["Seiten", "Drucker", "Minuten"]].map(([w, x, u]) => (d, m2, m, n, n2, num, den, r) =>
      `${w} und ${u}: mehr ${w}, mehr ${u} → <b>proportional</b>: Faktor ${nn(m2)}/${nn(m)}. ${x} und ${u}: mehr ${x}, weniger ${u} → <b>antiproportional</b>: Faktor umgekehrt, ${n}/${n2}. ${u}: ${d} · ${nn(m2)}/${nn(m)} · ${n}/${n2} = (${d} · ${nn(m2)} · ${n})/(${nn(m)} · ${n2}) = ${nn(num)}/${nn(den)} = <b>${nn(r)} ${u}</b>.`),
    ii_q: (n, d, c, n2, c2) => `Eine Berghütte hat Essen für ${n} Bergsteiger für ${d} Tage, bei ${c} Mahlzeiten am Tag. Es kommen aber ${n2} Bergsteiger, die ${c2 === 1 ? "nur 1 Mahlzeit" : `${c2} Mahlzeiten`} am Tag essen. Wie viele Tage reicht das Essen?`,
    ii_s: (d, n, n2, c, c2, num, den, r) => `Bergsteiger und Tage: mehr Bergsteiger, weniger Tage → <b>antiproportional</b>: Faktor ${n}/${n2}. Mahlzeiten am Tag und Tage: mehr Mahlzeiten, weniger Tage → <b>antiproportional</b>: Faktor ${c}/${c2}. Tage: ${d} · ${n}/${n2} · ${c}/${c2} = (${d} · ${n} · ${c})/(${n2} · ${c2}) = ${nn(num)}/${nn(den)} = <b>${qty(r, "Tag")}</b>.`,
  },
  // m8.reparto
  RP: {
    rp_q: (T, names, parts) => `${and(names)} teilen sich ${nn(T)} € im Verhältnis ${parts.join(" : ")}. Wie viel Euro bekommt jede Person?`,
    rp_s: (T, p, g, q, sum, u) => `${g > 1 ? `Wir kürzen mit ${g}: Das Verhältnis ${p.join(" : ")} ist dasselbe wie ${q.join(" : ")}. ` : ""}Alle Teile zusammen: ${q.join(" + ")} = ${sum}. Ein Teil ist ${nn(T)} : ${sum} = ${nn(u)} € wert. Die Anteile: ${q.map(x => `${x} · ${nn(u)} = <b>${nn(x * u)} €</b>`).join("; ")}.`,
    ri_q: (T, names, a) => `Ein Preis von ${nn(T)} € wird im umgekehrten Verhältnis zu den Verspätungen verteilt. Verspätungen: ${names.map((nm, i) => `${nm} ${a[i]}`).join(", ")}. Wie viel Euro bekommt jede Person?`,
    ri_s: (a, L, w, W, T, u) => `Weniger Verspätungen, mehr Geld: Wir verteilen im Verhältnis der Kehrwerte ${and(a.map(x => `1/${x}`))}. Mit dem Hauptnenner ${L}: ${and(w.map(x => `${x}/${L}`))}. Wir verteilen also im Verhältnis ${w.join(" : ")}, das sind zusammen ${W} Teile. Ein Teil: ${nn(T)} : ${W} = ${nn(u)} €. Die Anteile: ${w.map(x => `${x} · ${nn(u)} = <b>${nn(x * u)} €</b>`).join("; ")}.`,
  },
  // m8.encadenados
  en_q: (P, a, b) => `Der Preis eines Artikels beträgt ${P} €. Er steigt um ${a} % und sinkt danach um ${b} %. Wie hoch ist der Endpreis (in Euro)?`,
  en_s: (P, fa, fb, mid, r, f) => `Bei verketteten Prozenten multiplizieren wir nacheinander mit jedem Faktor. Erhöhung: ${P} · ${fa} = ${mid} €. Senkung: ${mid} · ${fb} = <b>${r} €</b>. (In einem Schritt: Der Gesamtfaktor ist ${fa} · ${fb} = ${f}, und ${P} · ${f} = ${r} €.)`,
  en2_q: (a, b) => `Ein Preis steigt um ${a} % und sinkt dann um ${b} %. Um wie viel Prozent hat er sich insgesamt geändert? (Negativ, wenn er gesunken ist.)`,
  en2_s: (fa, fb, f, t) => `Gesamtfaktor: ${fa} · ${fb} = ${f}. Änderung: (${f} − 1) · 100 = <b>${t} %</b>.`,
  // m8.interes
  is_q: (C, r, t) => `Wie viel Euro Zinsen bringen ${C} € zu ${r} % pro Jahr in ${qty(t, "Jahr", "d")} bei einfacher Verzinsung?`,
  is_s: (C, r, t, I) => `Z = K · p · t / 100 = ${C} · ${r} · ${t} / 100 = <b>${I} €</b>.`,
  is2_q: (C, I, t) => `Ein Kapital von ${C} € bringt in ${qty(t, "Jahr", "d")} ${I} € einfache Zinsen. Wie hoch ist der Zinssatz (in Prozent pro Jahr)?`,
  is2_s: (I, C, t, ct, r) => `Wir setzen in Z = K · p · t / 100 ein: ${I} = ${C} · p · ${t} / 100 = ${ct} · p. Also ist p = ${I} : ${ct} = ${r}, das heißt <b>${r} %</b> pro Jahr.`,
  en3_q: (a, b) => `Ein Artikel wird um ${a} % reduziert, und auf den reduzierten Preis gibt es an der Kasse noch einmal ${b} % Rabatt. Wie viel Prozent Rabatt sind das insgesamt?`,
  en3_s: (fa, fb, f, p, t, s) => `Wir multiplizieren die Faktoren: ${fa} · ${fb} = ${f}. Man zahlt ${p} % des Preises, der Rabatt beträgt also insgesamt <b>${t} %</b> (nicht ${s} %: Der zweite Rabatt wird von einem schon reduzierten Preis berechnet).`,
  en4_q: (r, y) => `Ein Preis steigt ${y} Jahre lang jedes Jahr um ${r} %. Um wie viel Prozent ist er insgesamt gestiegen? (Runde auf Hundertstel, wenn es nötig ist.)`,
  en4_s: (f, y, F, pc, pr, s, red) => `Jedes Jahr wird mit ${f} multipliziert, in ${y} Jahren also mit ${f}<sup>${y}</sup> = ${F}. Der Preis ist um ${red ? `${pc} % ≈ <b>${pr} %</b>` : `<b>${pr} %</b>`} gestiegen. Das ist etwas mehr als ${s} %, weil jede Erhöhung von einem schon gestiegenen Preis berechnet wird.`,
  en5_q: (a, b, E) => `Der Preis eines Artikels ist um ${a} % gestiegen und danach um ${b} % gesunken. Jetzt kostet der Artikel ${E} €. Wie viel Euro hat er am Anfang gekostet?`,
  en5_s: (fa, fb, f, E, P0, mid) => `Gesamtfaktor: ${fa} · ${fb} = ${f}. Endpreis = Anfangspreis · ${f}, also Anfangspreis = ${E} : ${f} = <b>${P0} €</b>. Probe: ${P0} · ${fa} = ${mid} € und ${mid} · ${fb} = ${E} €. ✓`,
  ism_q: (C, r, m) => `Wie viel Euro Zinsen bringen ${C} € zu ${r} % pro Jahr in ${qty(m, "Monat", "d")} bei einfacher Verzinsung?`,
  ism_s: (C, r, m, A, I) => `Der Zinssatz gilt für ein Jahr. In einem Jahr sind es ${C} · ${r} / 100 = ${A} €. ${m} Monate sind ${m}/12 eines Jahres: ${A} · ${m}/12 = <b>${I} €</b>. (Man kann auch gleich durch 1200 dividieren: Z = ${C} · ${r} · ${m} / 1200.)`,
  ist_q: (C, r, I) => `Wie viele Jahre muss ein Kapital von ${C} € zu ${r} % pro Jahr angelegt sein, damit es ${I} € einfache Zinsen bringt?`,
  ist_s: (I, C, r, A, t) => `Wir setzen in Z = K · p · t / 100 ein: ${I} = ${C} · ${r} · t / 100 = ${A} · t. Also ist t = ${I} : ${A} = <b>${qty(t, "Jahr")}</b>.`,
  isc_q: (r, I, t) => `Welches Kapital muss man zu ${r} % pro Jahr anlegen, um in ${qty(t, "Jahr", "d")} ${I} € einfache Zinsen zu bekommen?`,
  isc_s: (I, r, t, rt, f, C) => `Wir setzen in Z = K · p · t / 100 ein: ${I} = K · ${r} · ${t} / 100 = K · ${rt} / 100 = ${f} · K. Also ist K = ${I} : ${f} = <b>${C} €</b>.`,
  // m8.polsuma, m8.polmult
  pol_q: e => `Berechne und fasse zusammen: <b>${e}</b>`,
  pol_hint: "Schreibe das Polynom mit x, zum Beispiel 3x^2 − 2x + 5.",
  nums: "Zahlen",
  polsuma_s: (s, expr, gr, r) => `${s > 0 ? "Wir lösen die Klammern auf (steht ein + davor, bleiben die Vorzeichen gleich)" : "Wir lösen die Klammern auf und ändern <b>alle</b> Vorzeichen des zweiten Polynoms (davor steht ein −)"}: ${expr}. ${gr ? `Wir fassen die gleichartigen Glieder zusammen (gleicher Grad): ${gr}.` : "Es gibt keine gleichartigen Glieder, die man zusammenfassen kann."} Ergebnis: <b>${r}</b>.`,
  polmult_s: (prods, expr, gr, r) => `Wir multiplizieren jedes Glied des ersten Faktors mit jedem Glied des zweiten (Distributivgesetz): ${prods}. Wir addieren: ${expr}${gr ? `. Gleichartige Glieder: ${gr}` : ""}. Ergebnis: <b>${r}</b>.`,
  // m8.notables
  not_q: e => `Multipliziere aus: <b>${e}</b>.`,
  not2_q: p => `Welches Produkt ergibt ausmultipliziert <b>${p}</b>?`,
  not_s: [(A, b, a2, ab2, b2, r) => `Erste binomische Formel mit a = ${A} und b = ${b}: a² = ${a2}; 2ab = ${ab2}; b² = ${b2}. (a + b)² = a² + 2ab + b² = <b>${r}</b>.`,
    (A, b, a2, ab2, b2, r) => `Zweite binomische Formel mit a = ${A} und b = ${b}: a² = ${a2}; 2ab = ${ab2}; b² = ${b2}. (a − b)² = a² − 2ab + b² = <b>${r}</b> (vor dem doppelten Produkt steht ein −).`,
    (A, b, a2, ab2, b2, r) => `Dritte binomische Formel mit a = ${A} und b = ${b}: a² = ${a2}; b² = ${b2}. (a + b)(a − b) = a² − b² = <b>${r}</b> (die gemischten Produkte heben sich auf).`],
  // m8.factorcomun, m8.fcescrito
  fc_q: p => `Klammere aus <b>${p}</b> den <b>größten</b> gemeinsamen Faktor aus (sodass man in der Klammer nichts mehr ausklammern kann).`,
  fce_q: (eq, what) => `Hier wurde der <b>größte</b> gemeinsame Faktor ausgeklammert: <b>${eq}</b>. ${what}`,
  fce_num: "Welche Zahl gehört in die Lücke?",
  fce_dentro: "Welche Zahl gehört in die Lücke in der Klammer?",
  fc_s: (f, p, g, e, cs, divs) => `Zahl: Der ggT von ${cs} ist ${g}. Buchstabe: ${e ? `Die kleinste Potenz von x, die in allen Gliedern vorkommt, ist ${e === 1 ? "x" : "x²"}` : "Nicht in allen Gliedern kommt x vor, also klammern wir kein x aus"}. Der größte gemeinsame Faktor ist ${f}. Wir dividieren jedes Glied durch ${f}: ${divs}. Ergebnis: <b>${f}(${p})</b>.${e ? " (Klammert man nur die Zahl oder nur ein x aus, ist die Umformung zwar richtig, aber in der Klammer bleibt noch etwas zum Ausklammern: Es ist nicht der größte gemeinsame Faktor.)" : ""}`,
  // m8.segundo, m8.seginc
  sg_q: p => `Löse die Gleichung <b>${p} = 0</b>.`,
  sg_hint: "Trenne die Lösungen mit einem Semikolon, zum Beispiel 2; −3.",
  sg0_s: (r2, r) => `Das Glied mit x fehlt. Wir lösen nach x² auf: x² = ${r2}, also x = ±√${r2}. Lösungen: <b>${r} und −${r}</b>.`,
  sgi0_s: (ax2, a, ar2, r2, r) => `Das Glied mit x fehlt. Wir lösen nach x² auf. Zuerst ${ar2.startsWith("−") ? "subtrahieren" : "addieren"} wir auf beiden Seiten ${ar2.replace("−", "")}: ${ax2} = ${ar2}.${a ? ` Wir dividieren durch ${a}: x² = ${r2}.` : ""} Beim Wurzelziehen denken wir an das ±: x = ±√${r2} = ±${r}. Lösungen: <b>${r} und −${r}</b>.`,
  sg1_s: (f, r) => `Das Absolutglied fehlt. Wir klammern x aus: x(${f}) = 0. Ein Produkt ist nur dann 0, wenn einer der Faktoren 0 ist: x = 0 oder ${f} = 0, also x = ${r}. Lösungen: <b>0 und ${r}</b>.`,
  // m8.sistema, m8.sisproblema
  si_q: (e1, e2) => `Löse das Gleichungssystem: <b>${e1}</b>; <b>${e2}</b>`,
  sp_q: [
    (n, p, q, t) => `Für ein Konzert wurden ${n} Karten verkauft, teils zu ${p} €, teils zu ${q} €. Eingenommen wurden ${t} €. Wie viele Karten wurden zu jedem Preis verkauft?`,
    (s, d_) => `Die Summe zweier Zahlen ist ${s}, ihre Differenz ist ${d_}. Welche Zahlen sind es?`,
    (cab, pat) => `Auf einem Bauernhof gibt es Hühner und Kaninchen: ${cab} Köpfe und ${pat} Beine. Wie viele Tiere sind es von jeder Art?`,
    (n, k, s) => `Vor ${n} Jahren war Lucia ${fach(k)} so alt wie ihre Cousine. Jetzt sind beide zusammen ${s} Jahre alt. Wie alt sind die beiden jetzt?`],
  sp_f: [[p => `Karten zu ${p} €`, q => `Karten zu ${q} €`], ["Größere Zahl", "Kleinere Zahl"], ["Hühner", "Kaninchen"], ["Lucia", "Ihre Cousine"]],
  sp_s: [
    (x, y, p, q, n, t) => `x = Anzahl der Karten zu ${p} €, y = Anzahl der Karten zu ${q} €. Anzahl: x + y = ${n}. Geld: ${p}x + ${q}y = ${t}. ` + (p > q
      ? `Additionsverfahren: Wir multiplizieren die erste Gleichung mit ${q} (${q}x + ${q}y = ${q * n}) und subtrahieren sie von der zweiten: ${p - q === 1 ? `<b>x = ${x}</b>` : `${p - q}x = ${t - q * n}, also <b>x = ${x}</b>`}. Damit ist y = ${n} − ${x} = <b>${y}</b>.`
      : `Additionsverfahren: Wir multiplizieren die erste Gleichung mit ${p} (${p}x + ${p}y = ${p * n}) und subtrahieren sie von der zweiten: ${q - p === 1 ? `<b>y = ${y}</b>` : `${q - p}y = ${t - p * n}, also <b>y = ${y}</b>`}. Damit ist x = ${n} − ${y} = <b>${x}</b>.`)
      + ` Probe: ${p} · ${x} + ${q} · ${y} = ${p * x} + ${q * y} = ${t}. ✓`,
    (x, y, s, d_) => `x = größere Zahl, y = kleinere Zahl: x + y = ${s} und x − y = ${d_}. Wir addieren beide Gleichungen: 2x = ${s + d_}, also <b>x = ${x}</b>. Damit ist y = ${s} − ${x} = <b>${y}</b>. Probe: ${x} − ${y} = ${d_}. ✓`,
    (g, c, cab, pat) => `x = Anzahl der Hühner, y = Anzahl der Kaninchen. Köpfe: x + y = ${cab}. Beine: 2x + 4y = ${pat}. Additionsverfahren: Wir multiplizieren die erste Gleichung mit 2 (2x + 2y = ${2 * cab}) und subtrahieren sie von der zweiten: 2y = ${pat - 2 * cab}, also y = ${c}: <b>${c} Kaninchen</b>. Damit ist x = ${cab} − ${c} = ${g}: <b>${g} Hühner</b>. Probe: 2 · ${g} + 4 · ${c} = ${2 * g} + ${4 * c} = ${pat}. ✓`,
    (x, y, n, k, s) => `x = Alter von Lucia jetzt, y = Alter ihrer Cousine jetzt. Jetzt: x + y = ${s}. Vor ${n} Jahren: x − ${n} = ${k}(y − ${n}). Einsetzungsverfahren: Aus der ersten Gleichung folgt x = ${s} − y. In die zweite eingesetzt: ${s} − y − ${n} = ${k}y − ${k * n}, also ${s - n} + ${k * n} = ${k}y + y, das heißt ${k + 1}y = ${s - n + k * n} und <b>y = ${y}</b>. Damit ist x = ${s} − ${y} = <b>${x}</b>. Probe: Vor ${n} Jahren waren sie ${x - n} und ${y - n} Jahre alt, und ${x - n} = ${k} · ${y - n}. ✓`],
  // m8.sislineal
  SL: {
    sino: ["Ja", "Nein"],
    es_q: (P, e) => `Ist der Punkt <b>${pt(P)}</b> eine Lösung der Gleichung <b>${e}</b>?`,
    es_s: (x, y, expr, mid, val, c, ok) => `Wir setzen x = ${x} und y = ${y} ein: ${expr}${expr === mid ? "" : ` = ${mid}`} = ${val}. ${ok ? `Das ist genau ${c}: <b>Ja</b>, es ist eine Lösung (der Punkt liegt auf der Geraden).` : `Es müsste aber ${c} sein: <b>Nein</b>, es ist keine Lösung (der Punkt liegt nicht auf der Geraden).`}`,
    y_q: (e, k) => `Wie groß ist y in der Gleichung <b>${e}</b>, wenn x = ${k} ist?`,
    y_s: (k, expr, ak, b, c, dif, y) => `Wir setzen x = ${k} ein: ${expr} = ${c}, also ${ak} ${b > 0 ? "+" : "−"} y = ${c}. Damit ist y = ${dif} = <b>${y}</b>.`,
    n_q: (e1, e2) => `Wie viele Lösungen hat das Gleichungssystem aus <b>${e1}</b> und <b>${e2}</b>?`,
    n_o: ["Eine", "Keine", "Unendlich viele"],
    n_s: (caso, m, km, c2, P) => [
      `Die zweite Gleichung ist kein Vielfaches der ersten: Die Geraden schneiden sich in einem Punkt, ${pt(P)} (prüfe das, indem du ihn in beide Gleichungen einsetzt). Es gibt <b>eine</b> Lösung.`,
      `Multiplizieren wir die erste Gleichung mit ${m}, erhalten wir ${km}. In der zweiten steht links dasselbe, aber rechts ${c2}. Beides zugleich ist nicht möglich: Die Geraden sind parallel, und das Gleichungssystem hat <b>keine</b> Lösung.`,
      `Die zweite Gleichung ist die erste, mit ${m} multipliziert (${km}). Beide gehören zur selben Geraden, also gibt es <b>unendlich viele</b> Lösungen.`][caso],
  },
  // m8.pitagoras
  pi_h_q: (a, b) => `Die Katheten eines rechtwinkligen Dreiecks sind ${a} cm und ${b} cm lang. Wie lang ist die Hypotenuse (in cm)?`,
  pi_h_s: (a, b, s, c, a2, b2) => `Satz des Pythagoras: c² = a² + b² = ${a}² + ${b}² = ${a2} + ${b2} = ${s}, also c = √${s} = <b>${c} cm</b>.`,
  pi_c_q: (c, a) => `Die Hypotenuse eines rechtwinkligen Dreiecks ist ${c} cm lang und eine Kathete ${a} cm. Wie lang ist die andere Kathete (in cm)?`,
  pi_c_s: (c, a, s, b, c2, a2) => `Gesucht ist eine Kathete, also subtrahieren wir: a² = c² − b² = ${c}² − ${a}² = ${c2} − ${a2} = ${s}, also a = √${s} = <b>${b} cm</b>. Probe: ${b}² + ${a}² = ${b * b} + ${a2} = ${c2} = ${c}². ✓`,
  pi_n_q: (a, b) => `Die Katheten eines rechtwinkligen Dreiecks sind ${a} cm und ${b} cm lang. Wie lang ist die Hypotenuse (in cm)? (Die Wurzel geht nicht auf: Nimm den Taschenrechner und runde auf Hundertstel.)`,
  pi_n_s: (x, y, x2, y2, s, d3, r) => `c² = a² + b² = ${x}² + ${y}² = ${x2} + ${y2} = ${s}, also c = √${s} = ${d3}… ≈ <b>${r} cm</b> (auf Hundertstel gerundet).`,
  // m8.pitaplic, m8.pit3d
  pa_q: [(a, b) => `Ein Rechteck hat die Seitenlängen ${a} m und ${b} m. Wie lang ist seine Diagonale (in m)?`, (l, base) => `In einem gleichschenkligen Dreieck sind die Schenkel ${l} cm lang und die Basis ${base} cm. Wie lang ist die Höhe zur Basis (in cm)?`, (c, a) => `Eine ${c} m lange Leiter lehnt an einer Wand, ihr Fuß steht ${a} m davon entfernt. Wie hoch reicht sie (in m)?`],
  pa_esc: (c, a, c2, a2, d, b) => `Die Leiter ist die Hypotenuse, und die Höhe h ist eine Kathete (also subtrahieren wir): h² = ${c}² − ${a}² = ${c2} − ${a2} = ${d}, also h = √${d} = <b>${b} m</b> (prüfe: ${b} · ${b} = ${d}).`,
  pa_s: [(a, b, c) => `Die Diagonale ist die Hypotenuse: d² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${a * a + b * b}, also d = √${a * a + b * b} = <b>${c} m</b>.`, (l, m, h) => `Die Höhe halbiert die Basis (${m} cm). So entsteht ein rechtwinkliges Dreieck, in dem der Schenkel die Hypotenuse ist: h² = ${l}² − ${m}² = ${l * l} − ${m * m} = ${l * l - m * m}, also h = √${l * l - m * m} = <b>${h} cm</b>.`, (c, a, b) => `Die Leiter ist die Hypotenuse: h² = ${c}² − ${a}² = ${c * c} − ${a * a} = ${c * c - a * a}, also h = √${c * c - a * a} = <b>${b} m</b>.`],
  p3_q: (a, b, c) => `Eine Schachtel (ein Quader) hat die Kantenlängen ${a} cm, ${b} cm und ${c} cm. Wie lang ist ihre Raumdiagonale (in cm)?`,
  p3_s: (a, b, c, s, r) => `Pythagoras im Raum: D² = ${a}² + ${b}² + ${c}² = ${a * a} + ${b * b} + ${c * c} = ${s}, also D = √${s} = <b>${r} cm</b>.`,
  // m8.tales, m8.semejanza
  ta_q: (a, b, a2) => `Zwei Geraden schneiden sich in O und werden von zwei Parallelen geschnitten (wie in der Zeichnung der Lektion). Auf der einen Geraden ist OA = ${a} cm und AB = ${b} cm, auf der anderen ist OA′ = ${a2} cm. Wie lang ist A′B′ (in cm)?`,
  ta_s: (a, b, a2, r, k) => `Strahlensatz: Die Abschnitte auf der einen Geraden sind proportional zu denen auf der anderen. Faktor: OA′ : OA = ${a2} : ${a} = ${k}. Also ist A′B′ = AB · ${k} = ${b} · ${k} = <b>${r} cm</b>.`,
  ta2_q: (h, s, S2) => `Ein ${h} m hoher Stab wirft einen ${s} m langen Schatten. Zur selben Zeit ist der Schatten eines Baums ${S2} m lang. Wie hoch ist der Baum (in m)?`,
  ta2_s: (h, s, S2, r, k) => `Die beiden Dreiecke (Gegenstand, Schatten und Sonnenstrahl) sind ähnlich: Das Verhältnis Höhe : Schatten ist gleich. Stab: ${h} : ${s} = ${k}. Baum: h = ${S2} · ${k} = <b>${r} m</b>.`,
  se_q: [(l, l2) => `Zwei Figuren sind ähnlich. Eine Seite der ersten ist ${l} cm lang, die entsprechende Seite der zweiten ${l2} cm. Wie groß ist der Ähnlichkeitsfaktor k von der ersten zur zweiten Figur?`, (k, A, red) => `Eine Figur mit ${A} cm² Flächeninhalt wird mit dem Ähnlichkeitsfaktor ${k} ${red ? "verkleinert" : "vergrößert"}. Wie groß ist der Flächeninhalt der neuen Figur (in cm²)?`, (k, V, red) => `Ein Körper mit ${V} cm³ Volumen wird mit dem Ähnlichkeitsfaktor ${k} ${red ? "verkleinert" : "vergrößert"}. Wie groß ist das Volumen des neuen Körpers (in cm³)?`],
  se_s: [(l2, l, k) => `k = ${l2} : ${l} = <b>${k}</b>.`, (k, A, k2, r) => `Der Flächeninhalt wird mit k² = ${k}² = ${k} · ${k} = ${k2} multipliziert: ${A} · ${k2} = <b>${r} cm²</b>.`, (k, V, k3, r) => `Das Volumen wird mit k³ = ${k}³ = ${k} · ${k} · ${k} = ${k3} multipliziert: ${V} · ${k3} = <b>${r} cm³</b>.`],
  // m8.areavol
  av_q: [(a, b, h) => `Ein Quader ist ${a} cm lang, ${b} cm breit und ${h} cm hoch. Wie groß ist sein Volumen (in cm³)?`, (a, b, h) => `Ein Quader ist ${a} cm lang, ${b} cm breit und ${h} cm hoch. Wie groß ist seine Oberfläche (in cm²)?`, (a, h) => `Eine Pyramide mit quadratischer Grundfläche hat die Seitenlänge ${a} cm und die Höhe ${h} cm. Wie groß ist ihr Volumen (in cm³)? Runde auf Hundertstel, wenn es nicht aufgeht.`, (r, h) => `Ein Zylinder hat den Radius ${r} cm und die Höhe ${h} cm. Wie groß ist sein Volumen (in cm³)? Rechne mit der Taste π und runde auf Hundertstel.`, (r, h) => `Ein Zylinder hat den Radius ${r} cm und die Höhe ${h} cm. Wie groß ist seine Oberfläche (in cm²)? Rechne mit der Taste π und runde auf Hundertstel.`, (r, h) => `Ein Kegel hat den Radius ${r} cm und die Höhe ${h} cm. Wie groß ist sein Volumen (in cm³)? Rechne mit der Taste π und runde auf Hundertstel.`, r => `Eine Kugel hat den Radius ${r} cm. Wie groß ist ihr Volumen (in cm³)? Rechne mit der Taste π und runde auf Hundertstel.`],
  av_s: [
    (a, b, h, V) => `V = Länge · Breite · Höhe = ${a} · ${b} · ${h} = <b>${V} cm³</b>.`,
    (a, b, h, ab, ah, bh, A) => `Sechs Flächen, je zwei sind gleich groß: O = 2 · (${a} · ${b}) + 2 · (${a} · ${h}) + 2 · (${b} · ${h}) = ${ab} + ${ah} + ${bh} = <b>${A} cm²</b>.`,
    (a, h, a2, a2h, eq, v) => `Grundfläche: G = ${a}² = ${a2} cm². V = G · h : 3 = ${a2} · ${h} : 3 = ${a2h} : 3 ${eq} <b>${v} cm³</b>.`,
    (r, h, k, v) => `V = π · r² · h = π · ${r}² · ${h} = ${k}π ≈ <b>${v} cm³</b>.`,
    (r, h, lat, bas, k, v) => `Mantelfläche: 2π · ${r} · ${h} = ${lat}π. Beide Grundflächen: 2 · π · ${r}² = ${bas}π. Oberfläche: ${lat}π + ${bas}π = ${k}π ≈ <b>${v} cm²</b>.`,
    (r, h, k, kd, v) => `V = π · r² · h : 3 = π · ${r}² · ${h} : 3 = ${k}π : 3 ${kd ? `= ${kd} ` : ""}≈ <b>${v} cm³</b>.`,
    (r, r3, k4, kd, v) => `V = (4/3) · π · r³ = 4 · π · ${r}³ : 3 = ${k4}π : 3 ${kd ? `= ${kd} ` : ""}≈ <b>${v} cm³</b>.`],
  // m8.areapris
  AP: {
    ort_q: (a, b, c) => `Ein Quader ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Wie groß ist seine Oberfläche (in cm²)?`,
    ort_s: (a, b, c, ab, ac, bc) => `Sechs Flächen, je zwei sind gleich groß: zwei mit ${a} · ${b} = ${ab}, zwei mit ${a} · ${c} = ${ac} und zwei mit ${b} · ${c} = ${bc} cm². Oberfläche: O = 2 · (${ab} + ${ac} + ${bc}) = 2 · ${ab + ac + bc} = <b>${2 * (ab + ac + bc)} cm²</b>.`,
    cubo_q: l => `Ein Würfel hat die Kantenlänge ${l} cm. Wie groß ist seine Oberfläche (in cm²)?`,
    cubo_s: (l, l2, A) => `Sechs Quadrate mit je ${l} · ${l} = ${l2} cm²: O = 6 · ${l2} = <b>${A} cm²</b>.`,
    tri_q: (p, q, h) => `Die Grundfläche eines Prismas ist ein rechtwinkliges Dreieck mit den Katheten ${p} cm und ${q} cm. Das Prisma ist ${h} cm hoch. Wie groß ist seine Oberfläche (in cm²)?`,
    tri_s: (p, q, r, s, P, h, AL, b1, b2) => `Hypotenuse der Grundfläche nach dem Satz des Pythagoras: √(${p}² + ${q}²) = √${s} = ${r} cm. Umfang der Grundfläche: U = ${p} + ${q} + ${r} = ${P} cm. Mantelfläche: M = ${P} · ${h} = ${AL} cm². Eine Grundfläche: ${p} · ${q} : 2 = ${b1} cm², beide zusammen ${b2} cm². Oberfläche: O = ${AL} + ${b2} = <b>${AL + b2} cm²</b>.`,
    pa_q: (L, ap) => `Die Grundfläche einer quadratischen Pyramide hat die Seitenlänge ${L} cm, und ihre Seitenflächen sind ${ap} cm hoch. Wie groß ist ihre Oberfläche (in cm²)?`,
    pa_s: (L, ap, c, AL, B) => `Jede Seitenfläche ist ein Dreieck: ${L} · ${ap} : 2 = ${c} cm², alle vier zusammen: M = ${AL} cm². Grundfläche: G = ${L}² = ${B} cm². Oberfläche: O = ${AL} + ${B} = <b>${AL + B} cm²</b>.`,
    ph_q: (L, h, lat) => `Eine quadratische Pyramide hat die Seitenlänge ${L} m und die Höhe ${h} m. Wie groß ist ihre ${lat ? "Mantelfläche" : "Oberfläche"} (in m²)?`,
    ph_s: (L, m, h, s, ap, c, AL, B, lat) => `Zuerst berechnen wir die Höhe a′ einer Seitenfläche: Die Höhe der Pyramide (${h} m), die halbe Seitenlänge (${m} m) und a′ bilden ein rechtwinkliges Dreieck. a′ = √(${h}² + ${m}²) = √${s} = ${ap} m. Jede Seitenfläche: ${L} · ${ap} : 2 = ${c} m². ` + (lat ? `Mantelfläche, alle vier zusammen: M = 4 · ${c} = <b>${AL} m²</b>.` : `Alle vier zusammen: M = ${AL} m². Grundfläche: G = ${L}² = ${B} m². Oberfläche: O = ${AL} + ${B} = <b>${AL + B} m²</b>.`),
  },
  // m8.arearedo
  AR: {
    cil_q: (r, h, tot) => `Ein Zylinder hat den Radius ${r} cm und die Höhe ${h} cm. Berechne seine ${tot ? "Oberfläche" : "Mantelfläche"}.`,
    cil_s: (r, h, lat, bas, tot) => `Mantelfläche: M = 2π · ${r} · ${h} = ${lat}π cm².` + (tot ? ` Beide Grundflächen: 2 · π · ${r}² = ${bas}π cm². Oberfläche: O = ${lat}π + ${bas}π = ${lat + bas}π cm².` : ""),
    cono_q: (r, g, tot) => `Ein Kegel hat den Radius ${r} cm und eine ${g} cm lange Mantellinie. Berechne seine ${tot ? "Oberfläche" : "Mantelfläche"}.`,
    conoh_q: (r, h, tot) => `Ein Kegel hat den Radius ${r} cm und die Höhe ${h} cm. Berechne seine ${tot ? "Oberfläche" : "Mantelfläche"}.`,
    gen_s: (r, h, s, g) => `Zuerst die Mantellinie nach dem Satz des Pythagoras: s = √(${r}² + ${h}²) = √${s} = ${g} cm. `,
    cono_s: (r, g, lat, bas, tot) => `Mantelfläche: M = π · ${r} · ${g} = ${lat}π cm².` + (tot ? ` Grundfläche: G = π · ${r}² = ${bas}π cm². Oberfläche: O = ${lat}π + ${bas}π = ${lat + bas}π cm².` : ""),
    esf_q: r => `Eine Kugel hat den Radius ${r} cm. Berechne ihre Oberfläche.`,
    esf_s: (r, r2, k) => `O = 4π · ${r}² = 4π · ${r2} = ${k}π cm².`,
    k_q: "Gib das Ergebnis als Vielfaches von π an: Es sind k · π cm². Wie groß ist k?",
    k_s: k => `Es sind ${k}π cm², also ist <b>k = ${k}</b>.`,
    dec_q: "Rechne mit der Taste π und runde auf Zehntel (in cm²).",
    dec_s: (k, v) => `Mit der Taste π: ${k}π ≈ <b>${v} cm²</b>.`,
  },
  // m8.recta
  re_q: (A, B) => `Berechne die Steigung der Geraden durch A${pt(A)} und B${pt(B)}.`,
  re_s: (y2, y1, x2, x1, fr, m) => `m = (y₂ − y₁)/(x₂ − x₁) = (${y2} − ${y1})/(${x2} − ${x1}) = ${fr ? fr + " = " : ""}<b>${m}</b>.`,
  re2_q: (A, B) => `Wie lautet die Gleichung der Geraden durch A${pt(A)} und B${pt(B)}? Schreibe sie in der Form y = mx + b.`,
  re_hint: "Schreibe die Gleichung als y = mx + b, zum Beispiel y = 2x − 3 oder y = x/2 + 1.",
  re2_s: (sl, y1, mp, x1, p, pp, n, E) => `Zuerst die Steigung: ${sl.replace(/<\/?b>/g, "")} Dann setzen wir den Punkt A in y = mx + b ein: ${y1} = ${mp} · ${x1} + b, also ${y1} = ${p} + b. Damit ist b = ${y1} − ${pp} = ${n}. Gleichung: <b>${E}</b>.`,
});
// ═════ Ungleichungen, die Parabel y = ax² und relative Häufigkeit ═════
const gt = s => s.replace(/</g, "&lt;").replace(/>/g, "&gt;");
const pkt = q => /…$/.test(q) ? q : q + ".";   // kein Punkt nach «…»

// m8.inecuacion
S.IN = {
  resuelve_q: e => `Löse die Ungleichung <b>${gt(e)}</b>.`,
  pasos: (e, s1, s2, m, negM, fin, s0) => `${gt(e)} → ${gt(s1)} → ${gt(s2)}. Wir dividieren durch ${neg(m)}${negM ? `. Das ist eine <b>negative</b> Zahl, also <b>dreht sich</b> das Ungleichheitszeichen <b>um</b>` : " (positiv: das Zeichen bleibt)"}. Lösung: <b>${gt(fin)}</b>.`,
  entero_q: (e, up) => `Löse <b>${gt(e)}</b>. Welches ist die ${up ? "größte" : "kleinste"} ganze Zahl, die die Ungleichung erfüllt?`,
  entero_s: (fin, up, r, eq) => `Die ${up ? "größte" : "kleinste"} ganze Zahl mit ${gt(fin)} ist <b>${neg(r)}</b>${eq ? " (der Rand gehört dazu, weil das Zeichen auch „gleich“ erlaubt)" : " (der Rand gehört nicht dazu, weil das Zeichen „gleich“ nicht erlaubt)"}.`,
  recta_q: "Welche Ungleichung ist auf der Zahlengeraden dargestellt?",
  recta_s: (full, left, fin) => `Der Punkt ist ${full ? "<b>ausgefüllt</b>: Der Rand gehört dazu (≤ oder ≥)" : "<b>leer</b>: Der Rand gehört nicht dazu (&lt; oder &gt;)"}. Der Strahl geht nach ${left ? "links, zu den kleineren Zahlen" : "rechts, zu den größeren Zahlen"}: <b>${gt(fin)}</b>.`,
  sala_q: (F, p, B) => `Ein Partyraum kostet ${F} € Miete und dazu ${p} € pro Gast. Man möchte höchstens ${B} € ausgeben. Wie viele Gäste dürfen höchstens kommen?`,
  sala_s: (F, p, B, q, r) => `„Höchstens“ übersetzen wir mit ≤: ${F} + ${p}x ≤ ${B} → ${p}x ≤ ${B - F} → x ≤ ${pkt(q)} Die Anzahl der Gäste ist eine ganze Zahl, also sind es höchstens <b>${qty(r, "Gast")}</b>.`,
  asc_q: (M, m0, w) => `Ein Aufzug trägt höchstens ${M} kg. Ein ${m0} kg schwerer Arbeiter fährt mit Kisten nach oben, von denen jede ${w} kg wiegt. Wie viele Kisten kann er bei einer Fahrt höchstens mitnehmen?`,
  asc_s: (m0, w, M, q, r) => `${m0} + ${w}x ≤ ${M} → ${w}x ≤ ${M - m0} → x ≤ ${pkt(q)} Die Anzahl der Kisten ist eine ganze Zahl, also sind es höchstens <b>${qty(r, "Kiste")}</b>.`,
  movil_q: (b, p, B) => `Dein Handytarif kostet ${b} € im Monat, und jedes zusätzliche Gigabyte kostet ${p} €. Du möchtest höchstens ${B} € im Monat bezahlen. Wie viele zusätzliche Gigabyte kannst du höchstens nutzen?`,
  movil_s: (b, p, B, d, q, r) => `${b} + ${p}x ≤ ${B} → ${p}x ≤ ${d} → x ≤ ${pkt(q)} Es sind höchstens <b>${r} Gigabyte</b> zusätzlich.`,
  ahorro_q: (s, a, G) => `${s ? `Du hast ${s} € gespart und legst jede Woche ${a} € dazu.` : `Du fängst an zu sparen und legst jede Woche ${a} € zurück.`} Für ein Fahrrad möchtest du mindestens ${G} € haben. Wie viele Wochen musst du mindestens sparen?`,
  ahorro_s: (s, a, G, d, q, r) => `„Mindestens“ übersetzen wir mit ≥: ${s ? `${s} + ${a}x ≥ ${G} → ` : ""}${a}x ≥ ${d} → x ≥ ${pkt(q)} Die Anzahl der Wochen ist eine ganze Zahl, also sind es mindestens <b>${qty(r, "Woche")}</b>.`,
  essol_q: (e, x) => `Ist x = ${neg(x)} eine Lösung der Ungleichung <b>${gt(e)}</b>?`,
  sino: ["Ja", "Nein"],
  essol_s: (x, l, r, s, ok) => `Wir setzen x = ${neg(x)} ein und erhalten ${l} ${gt(s)} ${r}. Das ist <b>${ok ? "wahr" : "falsch"}</b>. ${ok ? "Ja, es ist eine" : "Nein, es ist keine"} Lösung.`,
  prop_q: (rel, ea, eb) => `Es gilt a ${gt(rel)} b. Welches Zeichen gehört in die Lücke? <b>${ea} ☐ ${eb}</b>`,
  prop_s: (add, negM, lt, ea, eb, r, m) => {
    if (add) return `Addiert oder subtrahiert man auf beiden Seiten dieselbe Zahl, bleibt das Ungleichheitszeichen gleich: <b>${ea} ${gt(r)} ${eb}</b>.`;
    if (!negM) return `Multipliziert man beide Seiten mit einer positiven Zahl, bleibt das Ungleichheitszeichen gleich: <b>${ea} ${gt(r)} ${eb}</b>.`;
    const [u, v] = lt ? [1, 2] : [2, 1], pu = m * u, pv = m * v;   // Beispiel mit demselben Faktor und demselben Zeichen
    return `Multipliziert man beide Seiten mit einer <b>negativen</b> Zahl, dreht sich das Ungleichheitszeichen um: <b>${ea} ${gt(r)} ${eb}</b>. Zum Beispiel ist ${u} ${lt ? "&lt;" : "&gt;"} ${v}, aber ${neg(m)} · ${u} = ${neg(pu)} und ${neg(m)} · ${v} = ${neg(pv)}, und es gilt ${neg(pu)} ${lt ? "&gt;" : "&lt;"} ${neg(pv)}.`;
  },
};

// m8.parabola
S.PB = {
  escala_w: ["der Flächeninhalt", "der Weg"],
  valor_q: (E, x) => `Wie groß ist y bei der Funktion <b>${E}</b> für x = ${x}?`,
  valor_s: (a, x, x2, y, n) => `Zuerst quadrieren wir, dann multiplizieren wir: y = ${a === "1" ? "" : `${a} · `}${x}² = ${a === "1" ? "" : `${a} · ${x2} = `}<b>${y}</b>.${n ? " Das Quadrat einer negativen Zahl ist positiv." : ""}`,
  tabla_q: E => `Ergänze die Wertetabelle von <b>${E}</b>.`,
  tabla_s: (list, up) => `${list}. Die Werte treten paarweise auf (x und −x haben dasselbe y): Die y-Achse ist die Symmetrieachse, und der Scheitelpunkt (0 | 0) ist ein ${up ? "Tiefpunkt" : "Hochpunkt"}.`,
  hallar_q: p => `Eine Parabel der Form y = ax² geht durch den Punkt <b>${pt(p)}</b>. Wie groß ist a?`,
  hallar_s: (y, x, x2, a, E) => x2 === 1 ? `Wir setzen den Punkt ein: ${y} = a · ${x}² = a, also <b>a = ${a}</b>. Die Parabel ist ${E}.` : `Wir setzen den Punkt ein: ${y} = a · ${x}² = ${x2}a, also a = ${y} : ${x2} = <b>${a}</b>. Die Parabel ist ${E}.`,
  abre_q: E => `Wohin ist die Parabel <b>${E}</b> geöffnet?`,
  abre_o: ["Nach oben, und ihr Scheitelpunkt ist ein Tiefpunkt", "Nach unten, und ihr Scheitelpunkt ist ein Hochpunkt", "Das hängt vom Wert von x ab"],
  abre_s: (a, up) => up ? `a = ${a} ist positiv: Die Werte von y sind positiv oder null. Die Parabel ist <b>nach oben</b> geöffnet, und der Scheitelpunkt (0 | 0) ist ihr tiefster Punkt, ein <b>Tiefpunkt</b>.` : `a = ${a} ist negativ: Die Werte von y sind negativ oder null. Die Parabel ist <b>nach unten</b> geöffnet, und der Scheitelpunkt (0 | 0) ist ihr höchster Punkt, ein <b>Hochpunkt</b>.`,
  cerrada_q: "Welche dieser Parabeln ist die schmalste?",
  abierta_q: "Welche dieser Parabeln ist die breiteste?",
  cerr_s: (abs, e, closed) => `Wir vergleichen den Betrag von a (${abs}), das Vorzeichen spielt keine Rolle: Je ${closed ? "größer" : "kleiner"} der Betrag ist, desto ${closed ? "schmaler" : "breiter"} ist die Parabel. Am ${closed ? "schmalsten" : "breitesten"} ist <b>${e}</b>.`,
  sino: ["Ja", "Nein"],
  pasa_q: (E, p) => `Liegt der Punkt <b>${pt(p)}</b> auf der Parabel <b>${E}</b>?`,
  pasa_s: (a, x, g, y, ok) => `Für dieses x ist y = ${a === "1" ? "" : `${a} · `}${x}² = ${g}. ${ok ? `Das stimmt überein: <b>Ja</b>, der Punkt liegt auf der Parabel.` : `Es ist ${g} ≠ ${y}: <b>Nein</b>, der Punkt liegt nicht auf der Parabel.`}`,
  escala_q: [k => `Der Flächeninhalt eines Quadrats ist y = x², dabei ist x die Seitenlänge. Die Seitenlänge wird mit ${k} multipliziert. Mit welcher Zahl wird der Flächeninhalt multipliziert?`, k => `Lässt man einen Stein fallen, legt er in t Sekunden den Weg s = 4,9t² zurück (in Metern). Die Zeit wird mit ${k} multipliziert. Mit welcher Zahl wird der Weg multipliziert?`],
  escala_s: (k, v, what) => `Wird ${v} mit ${k} multipliziert, dann wird ${v}² mit ${k}² = ${k * k} multipliziert: (${k}${v})² = ${k}² · ${v}² = ${k * k}${v}². ${cap(what)} wird mit <b>${k * k}</b> multipliziert. Das ist kein proportionaler Zusammenhang, denn sonst wäre es auch nur der Faktor ${k}.`,
  graf_q: "Welche Gleichung gehört zu der gezeichneten Parabel (beide Achsen haben denselben Maßstab)?",
  graf_s: (a, a4, up, E) => `Der Scheitelpunkt ist (0 | 0). Die Parabel ist nach ${up ? "oben" : "unten"} geöffnet, also ist a ${up ? "positiv" : "negativ"}. Sie geht durch den Punkt (1 | ${a}) (und auch durch (2 | ${a4})): a = ${a}. Es ist <b>${E}</b>.`,
};

// m8.frecrel
const wie = (f, N) => f * 1000 % N ? "≈" : "=";   // relative Häufigkeit auf Tausendstel
S.FR = {
  // [was geworfen wird, das Ereignis [Hauptsatz, Nebensatz], das Gegenereignis (Nebensatz)]
  objs: [["Eine Reißzwecke", ["landet sie mit der Spitze nach oben", "sie mit der Spitze nach oben landet"], "sie seitlich landet"],
    ["Ein Flaschendeckel", ["landet er mit der Öffnung nach unten", "er mit der Öffnung nach unten landet"], "er nicht mit der Öffnung nach unten landet"],
    ["Ein Plastikbecher", ["landet er auf der Seite", "er auf der Seite landet"], "er nicht auf der Seite landet"],
    ["Ein gezinkter Würfel", ["fällt die 6", "die 6 fällt"], "die 6 nicht fällt"], ["Eine verbogene Münze", ["fällt Kopf", "Kopf fällt"], "Zahl fällt"]],
  h_q: (o, N, ev, f) => `${o} wird ${N}-mal geworfen, und ${f}-mal ${ev[0]}. Schätze die Wahrscheinlichkeit, dass ${ev[1]} (als Dezimalzahl, auf Tausendstel gerundet, wenn es nötig ist).`,
  h_s: (f, N, h) => `Die relative Häufigkeit ist ${f}/${N} ${wie(f, N)} ${h}. Bei so vielen Würfen ist das eine gute Schätzung: P ≈ <b>${h}</b>.`,
  contr_q: (o, N, ev, f, other) => `${o} wird ${N}-mal geworfen, und ${f}-mal ${ev[0]}. Schätze die Wahrscheinlichkeit, dass ${other} (als Dezimalzahl).`,
  contr_s: (f, N, h, r, other) => `Für das beobachtete Ereignis ist P ≈ ${f}/${N} ${wie(f, N)} ${h}. Gesucht ist die Wahrscheinlichkeit, dass ${other}, also die des Gegenereignisses: 1 − ${h} = <b>${r}</b>.`,
  // [Text (N), günstige, mögliche]
  esperado: [[N => `Ein Würfel wird ${N}-mal geworfen. Wie oft erwartet man die 4?`, 1, 6], [N => `Ein Würfel wird ${N}-mal geworfen. Wie oft erwartet man eine gerade Zahl?`, 1, 2],
    [N => `Ein Würfel wird ${N}-mal geworfen. Wie oft erwartet man ein Vielfaches von 3?`, 1, 3], [N => `Eine Münze wird ${N}-mal geworfen. Wie oft erwartet man Kopf?`, 1, 2],
    [N => `Zwei Münzen werden ${N}-mal zusammen geworfen. Wie oft erwartet man zweimal Kopf?`, 1, 4], [N => `Ein Flaschendeckel landet mit der Wahrscheinlichkeit 0,35 mit der Öffnung nach unten. Wie oft erwartet man das bei ${N} Würfen?`, 7, 20]],
  esp_q: (w, N) => w(N),
  esp_s: (N, a, b, r) => `Erwartete Anzahl = N · P(A) = ${N} · ${b === 20 ? "0,35" : `${a}/${b}`} = ${r}, also <b>${r}-mal</b>. Das ist ein ungefährer Wert: In Wirklichkeit kommt eine Zahl in der Nähe heraus.`,
  vaso: ["Seite", "Öffnung oben", "Öffnung unten"],
  tres_q: (N, ns, j) => `Ein Plastikbecher wird ${N}-mal geworfen: ${ns[0]}-mal landet er auf der Seite, ${ns[1]}-mal mit der Öffnung nach oben und ${ns[2]}-mal mit der Öffnung nach unten. Schätze die Wahrscheinlichkeit, dass er <b>${["auf der Seite", "mit der Öffnung nach oben", "mit der Öffnung nach unten"][j]}</b> landet (als Dezimalzahl).`,
  tres_s: (w, f, N, p) => `P(${w}) ≈ ${f}/${N} ${wie(f, N)} <b>${p}</b>. Alle drei Schätzungen zusammen ergeben 1.`,
  // [Text (N, f), Wahrscheinlichkeit, geschrieben, Folgerung]
  juicio: [[(N, f) => `Eine Münze wird ${N}-mal geworfen, und ${f}-mal fällt Kopf.`, 0.5, "0,5", "die Münze ist dann manipuliert"], [(N, f) => `Ein Würfel wird ${N}-mal geworfen, und ${f}-mal fällt die 6.`, 1 / 6, "1/6 ≈ 0,167", "der Würfel ist dann gezinkt"]],
  juicio_q: (w, N, f) => `${w(N, f)} Was kann man dazu sagen?`,
  juicio_o: ["Sehr wahrscheinlich wird geschummelt", "Bei so wenigen Würfen kann man das nicht wissen", "Das sieht normal aus: Die relative Häufigkeit liegt ganz nah an der Wahrscheinlichkeit"],
  juicio_s: (c, f, N, h, p, obj) => [`Die relative Häufigkeit ist ${f}/${N} ${wie(f, N)} ${h}, sehr weit entfernt von ${p}. Bei ${N} Würfen ist ein so großer Unterschied sehr verdächtig: <b>Sehr wahrscheinlich wird geschummelt</b> (${obj}).`,
    `Die relative Häufigkeit ist ${f}/${N} ${wie(f, N)} ${h}, etwas entfernt von ${p}. Bei so wenigen Wiederholungen schwankt sie aber stark, und so ein Ergebnis kommt oft vor: <b>Man kann es nicht wissen</b>. Dafür müsste man das Experiment viel öfter wiederholen.`,
    `Die relative Häufigkeit ist ${f}/${N} ${wie(f, N)} ${h}, ganz nah an ${p}: Bei ${N} Würfen <b>sieht das normal aus</b>, genau wie es das Gesetz der großen Zahlen sagt.`][c],
  falacia_q: n => `Bei einer fairen Münze ist ${times(n)} hintereinander Kopf gefallen. Wie groß ist die Wahrscheinlichkeit, dass beim nächsten Wurf Zahl fällt?`,
  falacia_o: ["0,5", "Größer als 0,5", "Kleiner als 0,5"],
  falacia_s: "Der Zufall „gleicht“ nichts aus: Die Münze hat kein Gedächtnis, und jeder Wurf ist unabhängig von den vorigen. Die Wahrscheinlichkeit ist weiterhin <b>0,5</b>.",
};
// m8.lineal
S.LI = {
  sino: ["Ja", "Nein"],
  m_q: P => `Die Gerade <b>y = mx</b> geht durch den Punkt <b>${pt(P)}</b>. Wie groß ist m?`,
  m_s: (y, x, m, E) => `Wir setzen den Punkt in y = mx ein: ${y} = m · ${x}, also m = y : x = ${y} : ${x} = <b>${m}</b>. Die Funktion ist ${E}.`,
  tab_q: E => `Ergänze die Wertetabelle der Funktion <b>${E}</b>.`,
  tab_s: (m, list) => `Wir multiplizieren jedes x mit ${m}: ${list}. Für x = 0 wäre auch y = 0: Die Gerade geht durch den Ursprung.`,
  es_q: (xs, ys) => `In einer Tabelle gehören zu den Werten x = ${xs} die Werte y = ${ys}. Ist das eine proportionale Funktion (y = mx)?`,
  inc_q: "Welche dieser Geraden ist die steilste?",
  inc2_q: "Welche dieser Geraden ist die flachste?",
  inc_s: (l, e, big) => `Wie steil eine Gerade ist, sagt der Betrag der Steigung (das Vorzeichen sagt nur, ob sie steigt oder fällt): ${l}. Den ${big ? "größten" : "kleinsten"} Betrag hat <b>${e}</b>.`,
  es_s: (q, yes, E) => `Wir berechnen die Quotienten y : x. Es ist ${q.replace(/= (−?[\d,]+)…/g, "≈ $1")}. ${yes ? `Alle sind gleich: <b>Ja</b>, es ist eine proportionale Funktion, ${E}.` : `Sie sind nicht gleich: <b>Nein</b>, es ist keine proportionale Funktion (die Gerade geht nicht durch den Ursprung).`}`,
};

// ═════ Runde M (2026-11) ═════
const corta = (p, q, g) => `${p} und ${q} mit ${g}`;
const simp = cuts => `(vor dem Multiplizieren gekürzt: ${cuts.join("; ")})`;
// m8.frpot
S.FP = {
  corta, simp,
  q: e => `Berechne und gib das Ergebnis als vollständig gekürzten Bruch an: <b>${e}</b>`,
  par: even => even ? "(gerader Exponent: positiv)" : "(ungerader Exponent: negativ)",
  par_: t => `Klammer: ${t}.`,
  pot: t => `Potenz (Zähler und Nenner potenzieren): ${t}.`,
  prod: t => `Produkt: ${t}.`,
  coc: t => `Quotient (mit dem Kehrwert multiplizieren): ${t}.`,
  resta: t => `Differenz: ${t}.`,
  suma: t => `Summe: ${t}.`,
  fin: r => `Ergebnis: <b>${r}</b>.`,
};
// m8.frprob
const einer = f => /^1\//.test(f);   // 1/4 «kommt», 3/4 «kommen»
S.FB = {
  corta, simp,
  queda1: t => `Nach dem ersten Teil bleibt vom Ganzen: ${t}.`,
  luego: t => `Der zweite Teil ist ein Bruchteil vom Rest, nicht vom Ganzen. Vom Ganzen sind das: ${t}.`,
  queda2: t => `Am Ende bleibt vom Ganzen: ${t}.`,
  fin: r => `Es bleibt <b>${r}</b> des Taschengelds übrig.`,
  frac_q: (nm, a, c) => `${nm} gibt ${a} ${DE.det(his(nm), "Taschengeld|n|Taschengelder", 1, "g")} Taschengelds im Kino aus und ${c} vom Rest für ein Buch. Welcher Bruchteil des Taschengelds bleibt übrig? (Vollständig gekürzter Bruch.)`,
  total_q: [(nm, a, c, r) => `${nm} gibt ${a} ${DE.det(his(nm), "Geld|n|Gelder", 1, "g")} Geldes für Turnschuhe aus und ${c} vom Rest für ein Videospiel. Danach hat ${pron(nm)} noch ${r} €. Wie viel Euro hatte ${pron(nm)} am Anfang?`,
    (nm, a, c, r) => `${nm} liest am Samstag ${a} eines Buchs und am Sonntag ${c} vom Rest. Danach ${DE.v(r, "fehlt", "fehlen")} noch ${qty(r, "Seite")}. Wie viele Seiten hat das Buch?`],
  total_s: (Q, r, qn, qd, j, tot, ctx) => { const u = x => ctx ? qty(x, "Seite") : `${x} €`; return `Der Rest (${u(r)}) ist also ${Q} vom Ganzen. ${qn === 1 ? "" : `Auf 1/${qd} kommen ${r} : ${qn} = ${u(j)}. `}Das Ganze (${qd}/${qd}): ${qd} · ${j} = <b>${u(tot)}</b>.`; },
  dep_q: (a, L, c) => `Ein Tank ist zu ${a} gefüllt. Mit ${L} Litern mehr ist er zu ${c} gefüllt. Wie viele Liter fasst der ganze Tank?`,
  dep_s: (dt, D, L, dn, dd, j, tot, a, va, c, vc) => `Die ${L} Liter sind der Unterschied. Als Bruchteil des Tanks: ${dt}. ${dn === 1 ? "" : `Auf 1/${dd} kommen ${L} : ${dn} = ${j} L. `}Der ganze Tank: ${dd} · ${j} = <b>${tot} L</b>. Probe: ${a} von ${tot} sind ${va} L; ${va} + ${L} = ${va + L}, und ${c} von ${tot} sind ${vc} L. ✓`,
  clase_q: (N, a, c) => `Eine Klasse hat ${N} Schülerinnen und Schüler. Davon ${einer(a) ? "kommt" : "kommen"} ${a} zu Fuß zur Schule und ${c} mit dem Bus, die übrigen kommen mit dem Fahrrad. Wie viele kommen mit dem Fahrrad?`,
  clase_s: (st, rt, r, N, ans) => `Zu Fuß oder mit dem Bus: ${st}. Mit dem Fahrrad: ${rt} der Klasse. ${r[0]}/${r[1]} von ${N}: ${N} : ${r[1]}${r[0] === 1 ? "" : ` · ${r[0]}`} = <b>${qty(ans, "Person")}</b>.`,
};
// m8.periodico
S.PE = {
  q: x => `Schreibe die periodische Dezimalzahl <b>${x}</b> als vollständig gekürzten Bruch.`,
  puro_s: (x, k, p10, xb, big, E, M, diff, ans) => `Wir setzen x = ${x} Die Periode hat ${qty(k, "Ziffer")}, also multiplizieren wir mit ${p10}: ${p10}x = ${xb} Wir subtrahieren, damit die unendlich vielen Nachkommastellen wegfallen: ${p10}x − x = ${E ? `${big} − ${E} = ` : ""}${diff}, also ${M}x = ${diff}. x = ${diff}/${M}${`${diff}/${M}` === ans ? "" : ` = ${ans}`}. Ergebnis: <b>${ans}</b>.`,
  mixto_s: (x, x10, p, xb, k, nb, n10, M, diff, ans) => `Wir setzen x = ${x} Zuerst holen wir die Vorperiode vor das Komma: 10x = ${x10} Jetzt hat die Periode ${qty(k, "Ziffer")}, also multiplizieren wir 10x mit ${p / 10}: ${p}x = ${xb} Wir subtrahieren: ${p}x − 10x = ${nb} − ${n10}, also ${M}x = ${diff}. x = ${diff}/${M}${`${diff}/${M}` === ans ? "" : ` = ${ans}`}. Ergebnis: <b>${ans}</b>.`,
  tipos: ["Endlich", "Rein periodisch", "Gemischt periodisch"],
  tipo_q: f => `Welche Art von Dezimalzahl ergibt der Bruch <b>${f}</b>? Entscheide, ohne zu dividieren.`,
  tipo_s: (f, b, k, dtxt, c, dec) => `Zuerst kürzen! ${f} = ${b} (mit ${k} gekürzt). Jetzt ist der Nenner ${dtxt}. ${["Er enthält nur die Primfaktoren 2 und 5 → <b>endlich</b>", "Er enthält weder 2 noch 5 → <b>rein</b> periodisch", "Er enthält 2 oder 5 und dazu eine andere Primzahl → <b>gemischt</b> periodisch"][c]} (${b} = ${dec}). Ohne Kürzen führt dich der Faktor ${k} im Nenner in die Irre.`,
};
// m8.potprop
S.PP = {
  una_q: (e, b) => `Schreibe <b>${e}</b> als eine einzige Potenz mit der Basis ${b}. Wie groß ist der Exponent?`,
  una_s: (sum, t, b) => `Gleiche Basis: Beim Produkt addieren wir die Exponenten, beim Quotienten subtrahieren wir den des Divisors: ${sum} = ${neg(t)}. Das ist ${b}<sup>${neg(t)}</sup>${t < 0 ? ` = 1/${b}${t < -1 ? `<sup>${-t}</sup>` : ""}` : ""}; der Exponent ist <b>${neg(t)}</b>.`,
  base_s: (b, pasos, junto, sum, t) => `Zuerst schreiben wir alles mit der Basis ${b}: ${pasos.join(" und ")} (Potenz einer Potenz: Exponenten multiplizieren). Es bleibt ${junto} = ${b}<sup>${sum}</sup> = ${b}<sup>${neg(t)}</sup>. Der Exponent ist <b>${neg(t)}</b>.`,
  pot_s: (m, n, t, b) => `Potenz einer Potenz: Wir multiplizieren die Exponenten, ${m} · ${n} = ${neg(t)}. Das ist ${b}<sup>${neg(t)}</sup>; der Exponent ist <b>${neg(t)}</b>.`,
  mismo_q: e => `Berechne <b>${e}</b>, ohne jede Potenz einzeln auszurechnen.`,
  mismo_s: (a, c, n, mul, base, v) => `Gleicher Exponent: Wir ${mul ? "multiplizieren" : "dividieren"} die Basen, ${mul ? `${a}<sup>${n}</sup> · ${c}<sup>${n}</sup> = (${a} · ${c})<sup>${n}</sup>` : `${a}<sup>${n}</sup> : ${c}<sup>${n}</sup> = (${a} : ${c})<sup>${n}</sup>`} = ${base}<sup>${n}</sup> = <b>${nn(v)}</b>.`,
};
// m8.raizaprox
S.RA = {
  q: n => `Finde durch schrittweises Probieren einen Näherungswert für √${n} mit einer Nachkommastelle, und zwar <b>von unten</b> (sein Quadrat ist noch kleiner als ${n}; nicht runden). Die Quadrate darfst du mit dem Taschenrechner berechnen.`,
  s: (n, a, a2, a1, a12, lo, lo2, hi, hi2) => `Zuerst die ganzen Zahlen: ${a}² = ${a2} und ${a1}² = ${a12}, also liegt √${n} zwischen ${a} und ${a1}. Jetzt die Zehntel: ${lo}² = ${lo2} (kleiner als ${n}) und ${hi}² = ${hi2} (größer als ${n}). Von unten ist √${n} ≈ <b>${lo}</b> (und von oben ${hi}).`,
  ex_q: e => `Berechne <b>${e}</b>.`,
  fr_q: "(Schreibe das Ergebnis als Bruch.)",
  dec_s: (x, x2, trap) => `Gesucht ist eine Zahl, deren Quadrat ${x2} ist: ${x}² = ${x} · ${x} = ${x2}, also ist die Wurzel <b>${x}</b>. (Zähle die Nachkommastellen: Beim Quadrieren verdoppelt sich ihre Anzahl. Deshalb ist √${trap} nicht ${x}.)`,
  fr_s: (p, q, p2, q2) => `Wir ziehen die Wurzel aus Zähler und Nenner: √${p2} = ${p} und √${q2} = ${q}, also √(${p2}/${q2}) = <b>${p}/${q}</b>. Probe: (${p}/${q})² = ${p2}/${q2}. ✓`,
  cub_s: (r, rp, c) => `Gesucht ist eine Zahl, deren dritte Potenz ${c} ist: ${rp}³ = ${rp} · ${rp} · ${rp} = ${c}. Die dritte Wurzel ist <b>${r}</b>${String(c).startsWith("−") ? " (dritte Wurzeln aus negativen Zahlen gibt es, und sie sind negativ)" : ""}.`,
};
// m8.polvocab
S.PV2 = {
  sino: ["Ja", "Nein"],
  gr_q: p => `Welchen Grad hat das Polynom <b>${p}</b>?`,
  gr_s: (l, g) => `Der Grad eines Polynoms ist der größte Grad seiner Glieder (auch wenn dieses Glied nicht vorn steht): ${l}. Der größte ist <b>${g}</b>.`,
  mo_q: m => `Welchen Grad hat das Monom <b>${m}</b>?`,
  mo_s: (m, l, s, g) => `Der Grad eines Monoms ist die Summe der Exponenten aller Buchstaben (${semi(l)}): ${s} = <b>${g}</b>. Der Koeffizient zählt nicht mit.`,
  val_q: (p, a) => `Berechne P(${a}) für P(x) = <b>${p}</b>.`,
  val_s: (a, s, v, r) => `Wir setzen ${a} für x ein${String(a).startsWith("−") ? " (eine negative Zahl in Klammern)" : ""} und beachten die Vorrangregeln (zuerst die Potenzen): ${s} = ${v}${v === neg(r) ? "" : ` = ${neg(r)}`}. Also ist P(${a}) = <b>${neg(r)}</b>.`,
  raiz_q: (a, p) => `Ist x = ${a} eine Nullstelle des Polynoms <b>${p}</b>?`,
  raiz_s: (a, s, v, r) => `Wir berechnen P(${a}): ${s} = ${v} = ${neg(r)}. ${r === 0 ? "Das Ergebnis ist 0: <b>Ja</b>, es ist eine Nullstelle." : `Das Ergebnis ist nicht 0: <b>Nein</b>, es ist keine Nullstelle.`}`,
};
// m8.pcvar
S.PV = {
  // [was, Einheit, Anfangswerte, Cent erlaubt?, übliche Änderung in %]; big: was um mehr als 100 % wachsen kann
  ctx: [["Die Monatsmiete einer Wohnung", "€", [400, 500, 600, 750, 800, 1000, 1200], 0, [-25, 40]], ["Der Preis einer Eintrittskarte", "€", [8, 10, 12, 15, 20, 25, 40], 1, [-45, 60]], ["Die Einwohnerzahl eines Dorfs", "", [500, 1200, 2000, 2500, 4000, 8000], 0, [-45, 90]],
    ["Die Anzahl der Besuche auf einer Website", "", [200, 500, 1200, 2000, 5000], 0], ["Der Preis für einen Liter Olivenöl", "€", [4, 5, 6, 8, 10], 1, [-30, 60]], ["Die Mitgliederzahl eines Vereins", "", [40, 60, 80, 120, 200, 250], 0]],
  big: [["Die Anzahl der Besuche auf einer Website", "", [200, 500, 1200, 2000, 5000], 0], ["Die Mitgliederzahl eines Vereins", "", [40, 60, 80, 120, 200, 250], 0], ["Die Besucherzahl eines Stadtfests", "", [500, 800, 1200, 2000, 4000], 0]],
  q: (o, A, B, u) => `${o} ändert sich von ${A}${u ? ` ${u}` : ""} auf ${B}${u ? ` ${u}` : ""}. Um wie viel Prozent ist das? (Schreibe nur die Zahl; negativ, wenn der Wert gesunken ist.)`,
  s: (A, B, i, p, u) => `Wachstumsfaktor: q = Endwert : Anfangswert = ${B} : ${A} = ${i}. ${p > 0 ? `Er ist größer als 1: Der Wert ist um (${i} − 1) · 100 = <b>${p} %</b> gestiegen.` : `Er ist kleiner als 1: Der Wert ist um (1 − ${i}) · 100 = ${-p} % gesunken, die Änderung ist also <b>${neg(p)} %</b>.`}${p >= 100 ? ` Mehr als 100 %! Verdoppelt sich ein Wert, steigt er um 100 %, verdreifacht er sich, um 200 %.` : ""}`,
  pp_ctx: [["Der Marktanteil einer Handymarke"], ["Der Anteil der Jugendlichen, die mit dem Rad kommen,"], ["Die Luftfeuchtigkeit"], ["Der Stimmenanteil einer Partei"]],
  pp_q: (w, a, b) => `${w} ändert sich von ${a} % auf ${b} %. Um wie viele Prozentpunkte ist das? Und um wie viel Prozent? (Negativ, wenn der Wert sinkt.)`,
  pp_f: ["Prozentpunkte", "Änderung in Prozent"],
  pp_s: (a, b, d, p) => `Prozentpunkte: Wir subtrahieren die beiden Prozentsätze, ${b} − ${a} = <b>${neg(d)}</b>. Änderung in Prozent: Wir vergleichen diesen Unterschied mit dem Anfangswert, ${neg(d)} : ${a} = ${dz(d / a)}, das sind <b>${dz(p)} %</b>. Das ist nicht dasselbe: ${Math.abs(d)} von ${a} sind ${dz(Math.abs(p))} % des Anfangswerts.`,
};
// m8.consumo
const KL = U => U === "kg" ? "Kilogramm" : "Liter";
S.CO = {
  // letzte Liste: Grundpreis in 20-Cent-Schritten, von und bis (glaubwürdige Preise; höchstens 35 % Unterschied)
  prods: [["Kaffee", "kg", "g", [50, 100]], ["Reis", "kg", "g", [8, 20]], ["Flüssigwaschmittel", "L", "mL", [10, 30]], ["Olivenöl", "L", "mL", [35, 65]], ["Müsli", "kg", "g", [15, 45]], ["Orangensaft", "L", "mL", [8, 20]]],
  pu_q: (p, s1, e1, s2, e2, U) => `${p} gibt es in zwei Packungen: ${s1} zu ${e1} € und ${s2} zu ${e2} €. Wie viel Euro kostet ein ${KL(U)} in der Packung mit dem günstigeren Grundpreis?`,
  pu_s: (rows, U, win, best) => `Grundpreis = Preis : Menge (in ${U}). ${rows.map(([e, q, k]) => `${e} : ${q} = ${k} €/${U}`).join("; ")}. Günstiger ist die Packung mit ${win}: <b>${best} €/${U}</b>.`,
  of_q: [p => `Ein Angebot lautet „${p} % Rabatt auf den 2. Artikel“. Du kaufst zwei gleiche Artikel. Wie viel Prozent Rabatt bekommst du auf den Gesamtpreis?`,
    (n, m) => `Ein Angebot lautet „${n} für ${m}“ (du nimmst ${n} und zahlst ${m}). Wie viel Prozent Rabatt sind das? (Runde auf Zehntel, wenn es nötig ist.)`,
    g => `Auf einem Shampoo steht „${g} % mehr Inhalt“, der Preis ist gleich geblieben. Wie viel Prozent Rabatt sind das? (Runde auf Zehntel, wenn es nötig ist.)`],
  of_s: [(p, f, t, s, d) => `Für 2 Artikel zahlst du 1 + ${f} = ${t} Artikelpreise. Du sparst ${s} von 2: ${s} : 2 = ${dz(p / 200)}, also <b>${d} %</b> (nicht ${p} %).`,
    (n, m, d) => `Du nimmst ${n} und zahlst ${m}: Von je ${n} zahlst du ${n - m} nicht. ${n - m}/${n} ${(n - m) * 1000 % n ? "≈" : "="} ${d} %, der Rabatt beträgt also <b>${d} %</b>.`,
    (g, t, d) => `Für dasselbe Geld bekommst du ${t} statt 100. Geschenkt sind davon ${g}: ${g}/${t} ${g * 1000 % t ? "≈" : "="} ${d} %. Das entspricht <b>${d} %</b> Rabatt (nicht ${g} %).`],
  pl_q: (C, n, q) => `Ein Computer kostet ${C} € bei Sofortzahlung oder ${n} Raten zu je ${q} €. Um wie viel Prozent zahlt man auf Raten mehr?`,
  pl_s: (n, q, T, C, D, i, p) => `Auf Raten: ${n} · ${q} = ${T} €. Das sind ${T} − ${C} = ${D} € mehr. Verglichen mit dem Preis bei Sofortzahlung: ${D} : ${C} = ${i}, also <b>${p} %</b> mehr.`,
  tar: [["Fitnessstudio", "Fitnessstudio", "Aufnahmegebühr"], ["Handytarif", "Handytarif", "Anschlussgebühr"], ["Musikschule", "Musikschule", "Anmeldegebühr"], ["Schwimmverein", "Schwimmverein", "Aufnahmegebühr"]],
  ta_q: (w, a, b, F) => `${w[0]} A kostet ${a} € im Monat. ${w[1]} B kostet ${b} € im Monat und dazu einmalig ${F} € ${w[2]}. Nach wie vielen Monaten hat man bei beiden gleich viel bezahlt?`,
  ta_s: (a, b, F, d, m) => `Nach x Monaten kostet A ${a}x und B ${b}x + ${F}. Wir setzen gleich: ${a}x = ${b}x + ${F} → ${d}x = ${F} → x = ${F} : ${d} = ${m}, also <b>${qty(m, "Monat")}</b>. Danach ist B günstiger, weil es jeden Monat ${d} € weniger kostet.`,
};
// m8.formula (auch die Schritte der Formel in m8.segundo und m8.ecproblema)
const cx1 = k => k === 1 ? "" : String(k);
S.FO = {
  fs_abc: (a, b, c) => `a = ${a}, b = ${b}, c = ${c}.`,
  fs_D: (pb, pa, pc, b2, ac4, D) => `Diskriminante: Δ = b² − 4ac = ${pb}² − 4 · ${pa} · ${pc} = ${b2} ${ac4 < 0 ? "+" : "−"} ${Math.abs(ac4)} = ${neg(D)}.`,
  fs_doble: (nb, den, r) => `Δ = 0: Es gibt nur eine (doppelte) Lösung, x = −b/(2a) = ${nb}/${den} = <b>${r}</b>.`,
  fs_x: (nb, sD, den, f1, r1, f2, r2) => `√Δ = ${sD}. x = (−b ± √Δ)/(2a) = (${nb} ± ${sD})/${den}: x₁ = (${nb} + ${sD})/${den} = ${f1} = <b>${r1}</b>; x₂ = (${nb} − ${sD})/${den} = ${f2} = <b>${r2}</b>.`,
  fs_neg: p => `a ist negativ. Wir multiplizieren die ganze Gleichung mit −1, die Lösungen ändern sich dadurch nicht: ${p} = 0.`,
  fs_simp: (g, p) => `Alle Koeffizienten sind Vielfache von ${g}. Wir dividieren durch ${g}: ${p} = 0.`,
  r_q: (p, dec) => `Löse die Gleichung <b>${p} = 0</b>.${dec ? " (Eine Lösung ist keine ganze Zahl: Schreibe sie als Dezimalzahl.)" : ""}`,
  hint_pc: "Trenne die Lösungen mit einem Semikolon, zum Beispiel 1,5; −3.",
  n_q: p => `Wie viele Lösungen hat die Gleichung <b>${p} = 0</b>? (Berechne die Diskriminante.)`,
  n_o: ["Zwei verschiedene Lösungen", "Eine (doppelte) Lösung", "Keine Lösung"],
  n_s: (a, b, c, pb, pa, pc, b2, ac4, D, caso) => `a = ${a}, b = ${b}, c = ${c}. Δ = b² − 4ac = ${pb}² − 4 · ${pa} · ${pc} = ${b2} ${ac4 < 0 ? "+" : "−"} ${Math.abs(ac4)} = ${neg(D)}. ` +
    [`Δ ist positiv: <b>zwei verschiedene Lösungen</b> (man kann √Δ addieren und subtrahieren).`, `Δ = 0: <b>eine (doppelte) Lösung</b>, denn es ist egal, ob man √0 addiert oder subtrahiert.`, `Δ ist negativ: <b>keine Lösung</b>, denn aus einer negativen Zahl kann man keine Quadratwurzel ziehen.`][caso],
};
// m8.ecden
S.ED = {
  q: e => `Löse die Gleichung <b>${e}</b>. (Ist die Lösung keine ganze Zahl, schreibe sie als Bruch.)`,
  hint: "Schreibe eine ganze Zahl oder einen Bruch, zum Beispiel 5 oder 2/5.",
  s: (dens, M, divs, mul, minus, ex, agr, X, div) => `kgV(${semi(dens)}) = ${M}. Wir multiplizieren jedes Glied mit ${M} (${semi(divs)}): ${mul}. Wir lösen die Klammern auf${minus ? " (ein Minus davor ändert beide Vorzeichen in der Klammer)" : ""}: ${ex}. Wir ordnen, x auf die eine Seite und die Zahlen auf die andere: ${agr === `x = ${X}` ? `<b>${agr}</b>.` : `${agr}. ${div ? `x = ${div} = ` : ""}<b>${div ? X : `x = ${X}`}</b>.`}`,
};
// m8.ecproblema
S.EP = {
  ed_q: (k, n, m) => `Ein Vater ist ${fach(k)} so alt wie sein Sohn. In ${n} Jahren wird er ${m === 2 ? "nur noch doppelt" : `nur noch ${times(m)}`} so alt sein wie der Sohn dann. Wie alt ist der Sohn jetzt?`,
  ed_s: (k, n, m, km, d, x, kx) => `Unbekannte: x = Alter des Sohnes jetzt; der Vater ist ${k}x Jahre alt. In ${n} Jahren: Sohn x + ${n}, Vater ${k}x + ${n}. Gleichung: ${k}x + ${n} = ${m}(x + ${n}). Wir lösen sie: ${k}x + ${n} = ${m}x + ${m * n} → ${cx1(km)}x = ${m * n} − ${n} = ${d}${km === 1 ? "" : ` → x = ${x}`}. Der Sohn ist <b>${qty(x, "Jahr")}</b> alt. Probe: Jetzt sind sie ${x} und ${kx} Jahre alt, in ${n} Jahren ${x + n} und ${kx + n}, und ${kx + n} = ${m} · ${x + n}. ✓`,
  re_q: (A, d) => `Ein rechteckiger Garten hat einen Flächeninhalt von ${A} m² und ist ${d} m länger als breit. Wie breit ist er (in m)?`,
  re_s: (d, A, D, sD, x, nn_, x2, L) => `Unbekannte: x = Breite; die Länge ist x + ${d}. Gleichung: x(x + ${d}) = ${A}, also x² + ${cx1(d)}x − ${A} = 0. Δ = ${d}² + 4 · ${A} = ${D}, √${D} = ${sD}. x = (−${d} ± ${sD})/2: x₁ = ${x}, x₂ = ${neg(x2)} (negativ: Eine Breite kann das nicht sein). Der Garten ist <b>${x} m</b> breit (und ${L} m lang). Probe: ${x} · ${L} = ${A}. ✓`,
  co_q: P => `Das Produkt zweier aufeinanderfolgender natürlicher Zahlen ist ${P}. Wie heißt die kleinere?`,
  co_s: (P, D, sD, x, x2) => `Unbekannte: x = die kleinere Zahl; die nächste ist x + 1. Gleichung: x(x + 1) = ${P}, also x² + x − ${P} = 0. Δ = 1 + 4 · ${P} = ${D}, √${D} = ${sD}. x = (−1 ± ${sD})/2: x₁ = ${x}, x₂ = ${neg(x2)} (keine natürliche Zahl, scheidet aus). Die kleinere Zahl ist <b>${x}</b>. Probe: ${x} · ${x + 1} = ${P}. ✓`,
  cu_q: (k, N) => `Vom Quadrat einer natürlichen Zahl subtrahiert man ${k === 1 ? "die Zahl selbst" : k === 2 ? "das Doppelte der Zahl" : "das Dreifache der Zahl"} und erhält ${N}. Wie heißt die Zahl?`,
  cu_s: (k, N, D, sD, x, x2) => `Unbekannte: x. Gleichung: x² − ${cx1(k)}x = ${N}, also x² − ${cx1(k)}x − ${N} = 0. Δ = ${k}² + 4 · ${N} = ${D}, √${D} = ${sD}. x = (${k} ± ${sD})/2: x₁ = ${x}, x₂ = ${neg(x2)} (keine natürliche Zahl, scheidet aus). Die Zahl ist <b>${x}</b>. Probe: ${x}² − ${k === 1 ? "" : `${k} · `}${x} = ${x * x} − ${k * x} = ${N}. ✓`,
};
// m8.sistema, m8.sissus, m8.sisigu, m8.sisred
S.SI = {
  por: ["(Benutze das Einsetzungsverfahren.)", "(Benutze das Gleichsetzungsverfahren.)", "(Benutze das Additionsverfahren.)"],
  desp: (v, k, s) => `Wir lösen die ${k ? "zweite" : "erste"} Gleichung nach ${v} auf (Koeffizient ${s < 0 ? "−1" : "1"}):`,
  sust: o => `Wir setzen in die ${o ? "zweite" : "erste"} Gleichung ein:`,
  vuelve: "Zurück zur aufgelösten Gleichung:",
  comp: "Probe:",
  mult: (i, m, eq) => `Wir multiplizieren die ${i ? "zweite" : "erste"} Gleichung mit ${m}: ${eq}.`,
  resta: "Die Koeffizienten sind gleich, also subtrahieren wir Glied für Glied (die erste Gleichung minus die zweite):",
  suma: "Die Koeffizienten sind Gegenzahlen, also addieren wir Glied für Glied:",
  esdecir: "also",
  en1: "Wir setzen in die erste Gleichung ein:",
  en1y: "Wir setzen in den ersten Term ein:",
  ya: "Beide Gleichungen sind schon nach y aufgelöst:",
  desp2: "Wir lösen beide Gleichungen nach y auf:",
  iguala: "Wir setzen die beiden Terme gleich:",
};
// m8.pitplano
S.PL = {
  diag: "Die Diagonale ist die Hypotenuse:", lado: "Die Seite ist die Hypotenuse:",
  hip: (t, a, b, a2, b2, c, u) => `${t} c² = ${a}² + ${b}² = ${a2} + ${b2} = ${a2 + b2}, also c = √${a2 + b2} = <b>${c} ${u}</b>.`,
  iso: m => `Die Höhe h halbiert die Basis (${m} cm): So entsteht ein rechtwinkliges Dreieck, in dem der Schenkel die Hypotenuse ist.`,
  esc: "Die Leiter ist die Hypotenuse und die Höhe eine Kathete (also subtrahieren wir):",
  cat: (c, a, c2, a2, b, u) => `h² = ${c}² − ${a}² = ${c2} − ${a2} = ${c2 - a2}, also h = √${c2 - a2} = <b>${b} ${u}</b>.`,
  rombo_q: (D, d) => `Die Diagonalen einer Raute sind ${D} cm und ${d} cm lang. Wie lang ist ihre Seite (in cm)?`,
  rombo: (p, q) => `Die Diagonalen einer Raute stehen senkrecht aufeinander und halbieren sich. Mit der Seite bilden sie ein rechtwinkliges Dreieck mit den Katheten ${p} und ${q} (die Hälften der Diagonalen).`,
  dist_q: (A, B) => `Wie groß ist der Abstand zwischen den Punkten A${pt(A)} und B${pt(B)}?`,
  dist: (dx, dy, a, b, s, c) => `Die Katheten sind die Unterschiede der Koordinaten: bei x ${dx}, bei y ${dy} (ein negatives Ergebnis macht nichts, denn wir quadrieren es). d² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${s}, also d = √${s} = <b>${c}</b>.`,
  equi_q: l => `Ein gleichseitiges Dreieck hat die Seitenlänge ${l} cm. Wie lang ist seine Höhe (in cm)? (Berechne die Wurzel mit dem Taschenrechner und runde auf Zehntel.)`,
  hex_q: l => `Ein regelmäßiges Sechseck hat die Seitenlänge ${l} cm. Wie lang ist sein Apothema (in cm)? (Berechne die Wurzel mit dem Taschenrechner und runde auf Zehntel.)`,
  equi: "Die Höhe h trifft die Grundseite in ihrem Mittelpunkt: So entsteht ein rechtwinkliges Dreieck mit der Seite als Hypotenuse und der halben Seite als Kathete.",
  hex: l => `Ein regelmäßiges Sechseck besteht aus 6 gleichseitigen Dreiecken mit der Seitenlänge ${l} cm, und das Apothema ist die Höhe h eines dieser Dreiecke: Hypotenuse ${l}, Kathete ${l / 2} (die halbe Seite).`,
  cat2: (l, m, l2, m2, h2, d3, v) => `h² = ${l}² − ${m}² = ${l2} − ${m2} = ${h2}, also h = √${h2} = ${d3}… ≈ <b>${v} cm</b>.`,
};
// m8.pitesp (der Generator schreibt g für die Mantellinie: hier s)
const ML = v => v === "g" ? "s" : v;
S.PE3 = {
  caja: (a, b, c, a2, b2, c2, s, d) => `Pythagoras im Raum: D² = ${a}² + ${b}² + ${c}² = ${a2} + ${b2} + ${c2} = ${s}, also D = √${s} = <b>${d} cm</b>.`,
  cono_g_q: (r, h) => `Ein Kegel hat den Radius ${r} cm und die Höhe ${h} cm. Wie lang ist seine Mantellinie (in cm)?`,
  cono_h_q: (g, r) => `Die Mantellinie eines Kegels ist ${g} cm lang, sein Radius ist ${r} cm. Wie hoch ist der Kegel (in cm)?`,
  cono: "Die Höhe h, der Radius r und die Mantellinie s bilden ein rechtwinkliges Dreieck, und die Mantellinie ist die Hypotenuse.",
  hip3: (v, a, b, a2, b2, c, u) => `${ML(v)}² = ${a}² + ${b}² = ${a2} + ${b2} = ${a2 + b2}, also ${ML(v)} = √${a2 + b2} = <b>${c} ${u}</b>.`,
  cat3: (v, c, a, c2, a2, b) => `${v}² = ${c}² − ${a}² = ${c2} − ${a2} = ${c2 - a2}, also ${v} = √${c2 - a2} = <b>${b} cm</b>.`,
  pir_q: (L, h) => `Eine Pyramide mit quadratischer Grundfläche hat die Seitenlänge ${L} m und die Höhe ${h} m. Wie lang ist die Höhe a′ einer Seitenfläche (in m)?`,
  pir: p => `Die Höhe der Pyramide, das Apothema der Grundfläche (im Quadrat ist es die halbe Seite: ${p} m) und die Höhe a′ der Seitenfläche bilden ein rechtwinkliges Dreieck; a′ ist die Hypotenuse.`,
  cabe_q: (L, a, b, c) => `Passt ein ${L} cm langer Stab in eine Schachtel mit den Kantenlängen ${a} cm, ${b} cm und ${c} cm? (Er darf schräg liegen.)`,
  cabe: (a, b, c, a2, b2, c2, s, D, L, ok) => `Die größte Länge, die hineinpasst, ist die Raumdiagonale: D² = ${a}² + ${b}² + ${c}² = ${a2} + ${b2} + ${c2} = ${s}, also D = √${s} ≈ ${D} cm (mit dem Taschenrechner). Der Stab ist ${L} cm lang, das ist ${ok ? "kürzer" : "länger"} als die Raumdiagonale: <b>${ok ? "Ja, er passt hinein" : "Nein, er passt nicht hinein"}</b>.`,
};
// m8.trisem
const cms = l => and(String(l).split(", ").map(x => `${x} cm`));   // «2 cm, 3 cm und 4 cm»
S.TS = {
  ang_q: (a, b, c, g) => `Ein Dreieck hat zwei Winkel von ${a}° und ${b}°. Ein anderes hat zwei Winkel von ${c}° und ${g}°. Sind die beiden Dreiecke ähnlich?`,
  ang_s: (a, b, c, g, yes) => `Der dritte Winkel des ersten Dreiecks ist 180° − ${a}° − ${b}° = ${c}° groß: Seine Winkel sind ${a}°, ${b}° und ${c}°. ${yes ? `Das zweite hat Winkel von ${b}° und ${g}°, also zwei gleich große Winkel wie das erste: <b>Ja</b>, sie sind ähnlich (bei Dreiecken genügen zwei gleich große Winkel).` : `Das zweite hat einen Winkel von ${g}°, und den gibt es im ersten nicht: <b>Nein</b>, sie sind nicht ähnlich.`}`,
  lad_q: (p, q) => `Ein Dreieck hat die Seitenlängen ${cms(p)}, ein anderes ${cms(q)}. Sind die beiden Dreiecke ähnlich?`,
  lad_s: (l, yes) => `Wir dividieren jede Seite des zweiten Dreiecks durch die entsprechende Seite des ersten (die längste durch die längste und so weiter). Es ist ${l}. ${yes ? "Alle drei Verhältnisse sind gleich, die Seiten sind also proportional: <b>Ja</b>, die Dreiecke sind ähnlich." : "Die Verhältnisse sind nicht alle gleich: <b>Nein</b>, die Dreiecke sind nicht ähnlich."}`,
  tal_q: (AD, DB, AE) => `In einem Dreieck ABC schneidet eine Parallele zu BC die Seite AB in D und die Seite AC in E. Es ist AD = ${AD} cm, DB = ${DB} cm und AE = ${AE} cm. Wie lang ist EC (in cm)?`,
  tal_s: (AD, DB, AE, k, EC) => `Strahlensatz: AE/AD = EC/DB. Verhältnis: AE : AD = ${AE} : ${AD} = ${k}. Also ist EC = DB · ${k} = ${DB} · ${k} = <b>${EC} cm</b>.`,
  de_q: (AD, DB, BC) => `In einem Dreieck ABC schneidet eine Parallele zu BC die Seite AB in D und die Seite AC in E. Es ist AD = ${AD} cm, DB = ${DB} cm und BC = ${BC} cm. Wie lang ist DE (in cm)?`,
  de_s: (AD, DB, AB, BC, DE) => `Die Dreiecke ADE und ABC sind ähnlich (Strahlensatzfigur). Achtung: Zu AD gehört die ganze Seite AB = ${AD} + ${DB} = ${AB} cm und nicht DB. Aus DE/BC = AD/AB folgt DE = ${BC} · ${AD}/${AB} = <b>${DE} cm</b>.`,
};
// m8.escala
S.ES = {
  hab_q: (n, a, b) => `Auf dem Plan eines Hauses im Maßstab 1 : ${n} ist ein rechteckiges Zimmer ${a} cm lang und ${b} cm breit. Wie groß ist sein Flächeninhalt in Wirklichkeit (in m²)?`,
  hab_s: (n, a, b, A, B, Am, Bm, ar) => `Vom Plan zur Wirklichkeit wird jede Länge mit ${n} multipliziert: ${a} · ${n} = ${A} cm = ${Am} m und ${b} · ${n} = ${B} cm = ${Bm} m. Flächeninhalt: ${Am} · ${Bm} = <b>${ar} m²</b>.`,
  sup_q: (n, s) => `Auf einem Plan im Maßstab 1 : ${n} ist ein Garten ${s} cm² groß. Wie groß ist er in Wirklichkeit (in m²)?`,
  sup_s: (n, s, n2, c, m) => `Längen werden mit ${n} multipliziert, der Flächeninhalt also mit ${n}² = ${n2}: ${s} · ${n2} = ${c} cm². Weil 1 m² = ${nn(10000)} cm² ist, sind das ${c} : ${nn(10000)} = <b>${m} m²</b>.`,
  maq_q: (n, V) => `Das Modell eines Wassertanks im Maßstab 1 : ${n} hat ein Volumen von ${V} cm³. Welches Volumen hat der echte Tank (in m³)?`,
  maq_s: (n, V, n3, c, m) => `Längen werden mit ${n} multipliziert, das Volumen also mit ${n}³ = ${n3}: ${V} · ${n3} = ${c} cm³. Weil 1 m³ = ${nn(1000000)} cm³ ist, sind das ${c} : ${nn(1000000)} = <b>${m} m³</b>.`,
  amp_q: (n, d) => `Ein Insekt ist im Maßstab ${n} : 1 gezeichnet (Vergrößerung). In der Zeichnung ist es ${d} cm lang. Wie lang ist es in Wirklichkeit (in mm)?`,
  amp_s: (n, d, mm, r) => `Maßstab ${n} : 1 heißt: Die Zeichnung ist ${n}-mal so groß wie die Wirklichkeit. Also dividieren wir durch ${n}. ${d} cm = ${mm} mm; ${mm} : ${n} = <b>${r} mm</b>.`,
};
// m8.poliedros: der Generator zählt 0 Flächen, 1 Ecken, 2 Kanten
const ELN = ["Flächen", "Ecken", "Kanten"];
const ECK = { 5: "Fünfeck", 6: "Sechseck", 7: "Siebeneck", 8: "Achteck", 9: "Neuneck", 10: "Zehneck", 11: "Elfeck", 12: "Zwölfeck" };
S.PO = {
  el_q: (pir, n, el) => `Wie viele ${ELN[el]} hat ${pir ? "eine Pyramide" : "ein Prisma"} mit einem ${ECK[n]} als Grundfläche?`,
  el_s: (pir, n, el, v) => pir
    ? [`1 Grundfläche und ${n} Seitenflächen (Dreiecke): 1 + ${n} = <b>${v} Flächen</b>.`, `${n} Ecken an der Grundfläche und die Spitze: ${n} + 1 = <b>${v} Ecken</b>.`, `${n} Kanten an der Grundfläche und ${n} Seitenkanten, die zur Spitze gehen: 2 · ${n} = <b>${v} Kanten</b>.`][el]
    : [`2 Grundflächen und ${n} Seitenflächen: 2 + ${n} = <b>${v} Flächen</b>.`, `${n} Ecken an jeder Grundfläche: 2 · ${n} = <b>${v} Ecken</b>.`, `${n} Kanten an jeder Grundfläche und ${n} Seitenkanten: 3 · ${n} = <b>${v} Kanten</b>.`][el],
  eu_q: (miss, C, V, A) => `Ein Polyeder (ohne Löcher) hat ${[`${V} Ecken und ${A} Kanten`, `${C} Flächen und ${A} Kanten`, `${V} Ecken und ${C} Flächen`][miss]}. Wie viele ${ELN[miss]} hat es nach der eulerschen Formel?`,
  eu_s: (miss, C, V, A) => `Eulersche Formel: E + F = K + 2. ` + [
    `Wir setzen ein: ${V} + F = ${A} + 2, also ${V} + F = ${A + 2}. Damit ist F = ${A + 2} − ${V} = ${C}: <b>${C} Flächen</b>.`,
    `Wir setzen ein: E + ${C} = ${A} + 2, also E + ${C} = ${A + 2}. Damit ist E = ${A + 2} − ${C} = ${V}: <b>${V} Ecken</b>.`,
    `Wir setzen ein: ${V} + ${C} = K + 2, also ${C + V} = K + 2. Damit ist K = ${C + V} − 2 = ${A}: <b>${A} Kanten</b>.`][miss] + " (Die Formel verrät die Anzahl, aber nicht, welches Polyeder es ist: Es kann mehrere geben.)",
  cil_q: (a, b) => `Ein Rechteck mit den Seitenlängen ${a} cm und ${b} cm dreht sich um die ${a} cm lange Seite. Wie groß ist der Radius des Zylinders, der dabei entsteht (in cm)?`,
  cil_s: (a, b) => `Die Seite, um die sich das Rechteck dreht (${a} cm), liegt auf der Drehachse: Sie ist die Höhe des Zylinders. Die andere Seite steht senkrecht dazu und überstreicht die Grundfläche: Der Radius ist <b>${b} cm</b>.`,
  con_q: (a, b, g) => `Ein rechtwinkliges Dreieck mit den Katheten ${a} cm und ${b} cm dreht sich um die ${a} cm lange Kathete. Dabei entsteht ein Kegel. Wie ${g ? "lang ist seine Mantellinie" : "groß ist der Radius seiner Grundfläche"} (in cm)?`,
  con_s: (a, b, c, g) => `Die Kathete, um die sich das Dreieck dreht (${a} cm), liegt auf der Drehachse: Sie ist die Höhe des Kegels. Die andere Kathete ist der Radius der Grundfläche` + (g ? `, ${b} cm. Die Mantellinie s ist die Hypotenuse: s² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}, also s = √${c * c} = <b>${c} cm</b>.` : `: <b>${b} cm</b>.`),
  // [Name, Flächen an jeder Ecke, Vieleck, Winkel]
  reg: [["Tetraeder", 3, "gleichseitige Dreiecke", 60], ["Würfel", 3, "Quadrate", 90], ["Oktaeder", 4, "gleichseitige Dreiecke", 60], ["Dodekaeder", 3, "regelmäßige Fünfecke", 108], ["Ikosaeder", 5, "gleichseitige Dreiecke", 60]],
  reg_q: n => `Wie viele Flächen treffen an jeder Ecke eines ${n}s zusammen?`,
  reg_s: (n, k, pol, ang, s) => `Die Flächen eines ${n}s sind ${pol} mit Winkeln von ${ang}°. An jeder Ecke treffen <b>${k} Flächen</b> zusammen: ${k} · ${ang}° = ${s}°, weniger als 360° (bei 360° oder mehr könnte sich die Ecke nicht schließen).`,
};
// m8.funcar
S.FC = {
  iv: (a, b) => `von ${a} bis ${b}`, pt: (a, b) => `(${a} | ${b})`,
  int_q: up => `Sieh dir den Graphen an. In welchem Bereich der x-Werte ist die Funktion <b>${up ? "steigend" : "fallend"}</b>?`,
  int_s: (up, iv, x1, y1, x2, y2) => `Wir lesen von links nach rechts: Zwischen x = ${x1} und x = ${x2} geht der Graph nach ${up ? "oben" : "unten"} (von y = ${y1} auf y = ${y2}). Die Funktion ist also <b>${iv}</b> ${up ? "steigend" : "fallend"}. Solche Bereiche gibt man mit den Werten von <b>x</b> an, nicht mit denen von y.`,
  de: (a, b) => `Von ${a} bis ${b}`,
  rec_q: "Sieh dir den Graphen an (er ist ganz gezeichnet, von x = 0 bis x = 8). Welche Wertemenge hat die Funktion?",
  rec_s: (a, b) => `Die Wertemenge enthält die Werte, die <b>y</b> annimmt: Der tiefste Punkt des Graphen liegt auf der Höhe ${a}, der höchste auf der Höhe ${b}. Wertemenge: <b>von ${a} bis ${b}</b>. (Von 0 bis 8 reicht die Definitionsmenge, das sind die Werte von x.)`,
  max_q: "Sieh dir den Graphen an. In welchem Punkt hat die Funktion ihren Hochpunkt?",
  max_s: (x, y) => `Die Funktion steigt bis x = ${x} und fällt danach: Der höchste Punkt ist <b>(${x} | ${y})</b>. Ein Hochpunkt ist ein Punkt (x | y); ${y} ist nur der größte Funktionswert, also das y.`,
  cx_q: e => `Bei welchem Wert von x schneidet der Graph von <b>y = ${e}</b> die x-Achse?`,
  cx_s: (e, a, b, x) => `Auf der x-Achse ist die Höhe 0, wir setzen also y = 0: ${e} = 0 → ${a === 1 ? "" : `${a === -1 ? "−" : neg(a)}x = ${neg(-b)} → `}x = ${a === 1 ? "" : `${neg(-b)} : ${a < 0 ? `(${neg(a)})` : a} = `}<b>${neg(x)}</b>. Der Graph schneidet die x-Achse in (${neg(x)} | 0).`,
};
// m8.afin: [Kontext, mögliche b, mögliche m]
const geld = s => /,\d$/.test(s) ? s + "0" : s;   // 2,5 → 2,50 €
const AFQ = [
  (n, m) => `Ein Taxi kostet ${geld(n)} € Grundgebühr und ${geld(m)} € pro Kilometer.`,
  (n, m) => `Ein Streamingdienst kostet einmalig ${n} € Anmeldegebühr und ${m} € im Monat.`,
  (n, m) => `In einem Tank sind ${n} Liter Wasser, und in jeder Stunde laufen ${m} Liter aus.`,
  (n, m) => `Eine Kerze ist ${n} cm hoch und brennt in jeder Stunde ${m} cm herunter.`,
  (n, m) => `Ein Klempner verlangt ${n} € für die Anfahrt und ${m} € für jede Arbeitsstunde.`];
const AFX = [["die Anzahl der Kilometer", "der Preis (in €)", "Pro Kilometer"], ["die Anzahl der Monate", "der bezahlte Betrag (in €)", "Pro Monat"], ["die Anzahl der Stunden", "die restliche Wassermenge (in Litern)", "Pro Stunde"], ["die Anzahl der Stunden", "die Höhe der Kerze (in cm)", "Pro Stunde"], ["die Anzahl der Arbeitsstunden", "der Preis (in €)", "Pro Stunde"]];
S.AF = {
  mn_n: "b",   // y-Achsenabschnitt
  ctx: [[0, [3.5, 4, 4.5, 5], [2, 2.2, 2.4, 2.5]], [1, [5, 10, 15], [8, 10, 12]], [2, [100, 120, 150, 200], [-5, -8, -10]], [3, [20, 24, 30], [-1.5, -2]], [4, [30, 40, 50], [50, 55, 60]]],
  f_q: (c, n, m) => `${AFQ[c](n, m)} Dabei ist x ${AFX[c][0]} und y ${AFX[c][1]}.`,
  f0_q: "Welche Formel passt dazu?",
  f_s: (c, n, m, E) => `Am Anfang (x = 0) ist y = ${n}: Das ist der y-Achsenabschnitt, b = ${n}. ${AFX[c][2]} ändert sich y um ${m.startsWith("−") ? `${m} (es wird weniger)` : `+${m}`}: Das ist die Steigung, m = ${m}. Formel: <b>${E}</b>.`,
  y_q: (c, x) => `Wie groß ist y für x = ${x}?`,
  y_s: (E, x, m, n, y, c) => `Die Formel ist ${E}. Wir setzen x = ${x} ein: y = ${m} · ${x} + ${n} = <b>${y}</b>.`,
  x_q: (c, y) => `Für welchen Wert von x ist y = ${y}?`,
  x_s: (E, y, m, n, d, x, c) => { const k = m === "1" ? "" : m === "−1" ? "−" : m; return `Die Formel ist ${E}. Wir setzen y = ${y} ein: ${y} = ${k}x + ${n} → ${k}x = ${y} − ${n} = ${k ? `${d} → x = ${d} : ${m.startsWith("−") ? `(${m})` : m} = ` : ""}<b>${x}</b>.`; },
  mn_q: e => `Wie groß sind die Steigung m und der y-Achsenabschnitt b der Geraden <b>${e}</b>?`,
  mn_s: (e, m, n) => `Zuerst ordnen wir: y = ${e}. Die Steigung ist die Zahl vor dem x: <b>m = ${neg(m)}</b>. Der y-Achsenabschnitt ist die Zahl ohne x: <b>b = ${neg(n)}</b>. (Achtung: Die Zahl, die vorn steht, ist nicht immer die Steigung.)`,
};
// m8.muestra
const aus = s => s.replace(" im ", " aus dem ").replace(" in ", " aus ");   // «Personen im Süden» → «Personen aus dem Süden»
S.MU = {
  prop_ctx: [["An einer Schule gibt es", ["Jugendliche in den Klassen 5 bis 7", "Jugendliche in den Klassen 8 bis 10", "Jugendliche in der Oberstufe"]], ["In einem Dorf wohnen", ["Personen im Norden", "Personen im Süden", "Personen im Ortskern"]], ["Zu einem Verein gehören", ["Kinder", "Jugendliche", "Erwachsene"]]],
  prop_q: (ctx, nm, sz, n, j) => `${ctx} ${and(sz.map((s, i) => `${s} ${nm[i]}`))}. In einer Stichprobe von ${n} Personen soll jede Gruppe denselben Anteil haben wie in der Grundgesamtheit. Wie viele ${aus(nm[j])} müssen in der Stichprobe sein?`,
  prop_s: (nm, s, T, p, t, n, r) => `Von allen ${T} Personen gehören ${s} zu dieser Gruppe (${aus(nm)}). Ihr Anteil ist ${s}/${T} = ${p}/${t}. In der Stichprobe muss der Anteil gleich sein, also ${p}/${t} von ${n}: ${n} : ${t}${p === 1 ? "" : ` · ${p}`} = <b>${r === 1 ? "1 Person" : `${r} ${nm.split(" ")[0]}`}</b>.`,
  // [Situation, verzerrt?, warum]
  ses: [["Man möchte wissen, wie viel Sport die Leute in einem Dorf treiben, und fragt alle, die aus dem Fitnessstudio kommen.", 1, "Wer aus dem Fitnessstudio kommt, treibt mehr Sport als der Durchschnitt. Die Stichprobe bevorzugt eine bestimmte Gruppe"],
    ["Man möchte wissen, wie viele Stunden die Menschen in Deutschland das Internet nutzen, und macht dazu eine Umfrage … im Internet.", 1, "Es antwortet nur, wer das Internet nutzt. Alle anderen kommen nie vor"],
    ["Man möchte wissen, was die ganze Schule von der Mensa hält, und fragt nur in den 5. Klassen.", 1, "Die 5. Klassen stehen nicht für die anderen Klassenstufen"],
    ["Man möchte wissen, wie groß die Jugendlichen einer Schule im Durchschnitt sind, und lost aus allen Klassenlisten 60 Namen aus.", 0, "Alle haben die gleiche Chance, ausgewählt zu werden"],
    ["Man möchte wissen, welche Fußballmannschaft in einer Stadt am beliebtesten ist, und fragt am Ausgang des Stadions von einem der Vereine.", 1, "Am Ausgang eines Stadions trifft man vor allem Fans dieses Vereins"],
    ["Man möchte wissen, wie viel die Jugendlichen einer Schule lesen, und fragt an einem Samstagvormittag in der Bücherei.", 1, "Wer samstags in der Bücherei ist, liest wahrscheinlich mehr als der Durchschnitt"],
    ["Man möchte wissen, wie schwer die Äpfel auf einer Obstplantage sind. Man lost 20 Bäume aus und pflückt von jedem zufällig 5 Äpfel.", 0, "Bäume und Äpfel werden zufällig ausgewählt, ohne eine Sorte zu bevorzugen"],
    ["Man möchte wissen, was die Kinder einer Schule essen. Aus jeder Klasse werden 3 Kinder ausgelost, und eine Woche lang wird notiert, was sie essen.", 0, "Alle Klassen sind vertreten, und die Kinder werden zufällig ausgewählt"]],
  ses_q: t => `${t} Ist die Stichprobe verzerrt?`,
  ses_s: (s, w) => s ? `<b>Ja</b>. ${w}. Die Ergebnisse würden nicht für die ganze Grundgesamtheit gelten.` : `<b>Nein</b>. ${w}. Die Stichprobe ist repräsentativ.`,
  // [Text (N, n), N, n, Merkmal]
  pm: [[(N, n) => `Man möchte wissen, wie viele Stunden die ${N} Leute eines Dorfs schlafen, und fragt ${n} von ihnen.`, 1200, 150, "die Schlafdauer pro Person"],
    [(N, n) => `Man möchte die Lieblingsfarbe der ${N} Jugendlichen einer Schule herausfinden und fragt ${n} von ihnen.`, 800, 80, "die Lieblingsfarbe"],
    [(N, n) => `Eine Fabrik stellt am Tag ${N} Glühlampen her. Um zu prüfen, wie lange sie halten, werden ${n} davon getestet.`, 5000, 100, "die Brenndauer einer Glühlampe"],
    [(N, n) => `Man möchte wissen, wie viele Bücher die ${N} Mitglieder einer Bücherei im Jahr lesen, und fragt ${n} von ihnen.`, 2000, 200, "die Anzahl der gelesenen Bücher"]],
  pm_q: (txt, x, v, w) => `${txt} ${w === 2 ? `Was ist „${v}“?` : `Was sind hier diese ${x}?`}`,
  pm_o: ["Die Grundgesamtheit", "Die Stichprobe", "Ein Merkmalsträger", "Das Merkmal"],
  pm_s: (N, n, v) => `Die <b>Grundgesamtheit</b> ist die ganze Gruppe, die man untersuchen will (alle ${N}). Die <b>Stichprobe</b> ist der Teil, der wirklich untersucht wird (die ${n}). Jedes einzelne Element ist ein <b>Merkmalsträger</b>, und was man misst oder fragt („${v}“), ist das <b>Merkmal</b>.`,
};
// m8.tablafrec, m8.central: der Generator schreibt «0: 4; 1: 8»; hier 0 → 4; 1 → 8 (der Doppelpunkt heißt auch «geteilt durch»)
const jug = n => n === 1 ? "1 Person" : `${n} Jugendliche`;   // die Antwort, mit ihrer Einheit
const tab = s => String(s).replace(/: /g, " → ");
const FRAGE = { g: "wie viele Geschwister sie haben", h: "wie viele Haustiere sie haben", b: "wie viele Bücher sie in den Sommerferien gelesen haben" };
S.TF = {
  lab: c => `[${c[0]}; ${c[1]}[`,
  disc: [["wie viele Geschwister sie haben", [0, 1, 2, 3, 4]], ["wie viele Haustiere sie haben", [0, 1, 2, 3]], ["wie viele Tore sie im letzten Spiel geschossen haben", [0, 1, 2, 3, 4]], [FRAGE.b, [0, 1, 2, 3, 4, 5]]],
  disc_q: (ctx, N, t, v, k) => `Man fragt ${N} Jugendliche, ${ctx}. Anzahl → Häufigkeit: ${tab(t)}. ${[`Bei wie vielen Jugendlichen ist die Anzahl höchstens ${v}?`, `Bei wie vielen Jugendlichen ist die Anzahl größer als ${v}?`, `Bei wie viel Prozent der Jugendlichen ist die Anzahl höchstens ${v}?`][k]}`,
  disc_s: (v, sm, acc, N, k, r) => `Kumulierte Häufigkeit von ${v} (alle mit höchstens ${v}): ${sm} = ${acc}. ` + [`Das ${acc === 1 ? "ist" : "sind"} <b>${jug(r)}</b>.`, `Größer als ${v} ist die Anzahl bei allen anderen: ${N} − ${acc} = <b>${jug(r)}</b>.`, `In Prozent: ${acc} : ${N} = ${dz(acc / N)}, also <b>${r} %</b>.`][k],
  ag_q: t => `Körpergrößen einer Gruppe von Jugendlichen in cm (Klasse → Häufigkeit): ${tab(t)}.`,
  menos_q: L => `Wie viele Jugendliche sind kleiner als ${L} cm?`,
  menos_s: (L, cl, sm, r) => `Kleiner als ${L} cm sind alle in ${/, /.test(cl) ? "den Klassen" : "der Klasse"} ${and(cl.split(", "))} (die ${L} gehört schon zur nächsten Klasse): ${/\+/.test(sm) ? `${sm} = ` : ""}<b>${jug(r)}</b>.`,
  modal_q: "Welches ist die Modalklasse?",
  modal_s: (c, f) => `Die Modalklasse ist die Klasse mit der größten Häufigkeit: <b>${c}</b> mit ${f} Jugendlichen.`,
  marca_q: c => `Wie groß ist die Klassenmitte von ${c}?`,
  marca_s: (a, b, m) => `Die Klassenmitte liegt genau in der Mitte der Klasse: (${a} + ${b}) : 2 = <b>${m}</b>.`,
  front_q: x => `Jemand ist genau ${x} cm groß. Zu welcher Klasse gehört diese Person?`,
  front_s: (x, c) => `Zu einer Klasse [a; b[ gehört der linke Rand, der rechte aber nicht. ${x} cm gehört zu <b>${c}</b>.`,
  // [Situation, Diagramm (0 Säulen, 1 Kreis, 2 Histogramm, 3 Linien), warum]
  graf: [["Die Anzahl der Geschwister der Jugendlichen einer Klasse (0, 1, 2, 3 …).", 0, "Das Merkmal ist quantitativ und diskret: Jeder Wert bekommt eine Säule"],
    ["Welchen Teil ihres Geldes eine Familie für Wohnen, Essen, Verkehr und Freizeit ausgibt.", 1, "Man möchte sehen, welchen Teil des Ganzen jeder Bereich ausmacht"],
    ["Die Körpergrößen von 200 Personen, in Klassen von 5 cm eingeteilt.", 2, "Es sind stetige Daten in Klassen: Rechtecke ohne Lücken"],
    ["Die Temperatur in einer Stadt an jedem Tag eines Monats.", 3, "Man möchte sehen, wie sich etwas im Laufe der Zeit ändert"],
    ["Die Anzahl der Tore in jedem Spiel einer Liga (0, 1, 2 …).", 0, "Das Merkmal ist quantitativ und diskret: Jeder Wert bekommt eine Säule"],
    ["Die Verteilung der Stimmen auf die Parteien bei einer Wahl.", 1, "Man möchte sehen, welchen Teil des Ganzen jede Partei bekommt"],
    ["Die Zeiten, die 100 Jugendliche für einen 1-km-Lauf brauchen, in Klassen von 30 Sekunden eingeteilt.", 2, "Es ist ein stetiges Merkmal, dessen Werte in Klassen eingeteilt sind"],
    ["Die Anzahl der Besucher eines Museums in jedem Monat, zwei Jahre lang.", 3, "Man möchte die Entwicklung im Laufe der Zeit sehen"]],
  graf_q: t => `Welches Diagramm passt am besten, um diese Daten darzustellen? ${t}`,
  graf_o: ["Säulendiagramm", "Kreisdiagramm", "Histogramm", "Liniendiagramm"],
  graf_s: (g, w) => `<b>${g}</b>. ${w}.`,
};
// m8.central
S.CE = {
  med_y: (a, b) => `${a} und ${b}`,
  ctx: [[FRAGE.g, [0, 1, 2, 3, 4]], ["wie viele Punkte sie im Test erreicht haben (von 4 bis 9)", [4, 5, 6, 7, 8, 9]], [FRAGE.h, [0, 1, 2, 3]], [FRAGE.b, [0, 1, 2, 3, 4, 5]]],
  media_q: (ctx, N, t) => `Man fragt ${N} Jugendliche, ${ctx}. Anzahl → Häufigkeit: ${tab(t)}. Berechne den Mittelwert (als Dezimalzahl).`,
  media_s: (pr, s, fs, N, m) => `Wir multiplizieren jeden Wert mit seiner Häufigkeit und addieren: ${pr} = ${s}. Anzahl aller Daten: N = ${fs} = ${N}. Mittelwert = ${s} : ${N} = <b>${m}</b>. (Wir teilen durch ${N}, die Anzahl aller Daten, und nicht durch die Anzahl der verschiedenen Werte.)`,
  med_q: (ctx, N, t) => `Man fragt ${N} Jugendliche, ${ctx}. Anzahl → Häufigkeit: ${tab(t)}. Berechne den Median.`,
  med_s: (N, odd, k, acc, vals, me, o) => odd
    ? `Es sind ${N} Daten (ungerade Anzahl): Der Median ist der ${k}. Wert (auf jeder Seite bleiben ${k - 1} Werte). Kumulierte Häufigkeiten: ${acc}. Der ${k}. Wert ist ${vals}: <b>Median = ${me}</b>.`
    : `Es sind ${N} Daten (gerade Anzahl): In der Mitte stehen der ${k}. und der ${k + 1}. Wert. Kumulierte Häufigkeiten: ${acc}. Diese beiden Werte sind ${vals}: <b>Median = ${me}</b> (der Mittelwert der beiden).`,
  nota_q: (nm, n, m, m2) => `${nm} hat in ${n} Tests im Durchschnitt ${m} Punkte erreicht (von 10). Wie viele Punkte braucht ${pron(nm)} im nächsten Test, damit der Mittelwert auf ${m2} steigt?`,
  nota_s: (n, m, s, m2, n1, s2, x) => `Bis jetzt sind es zusammen ${n} · ${m} = ${s} Punkte. Bei ${n1} Tests und dem Mittelwert ${m2} müssen es zusammen ${n1} · ${m2} = ${s2} Punkte sein. Es fehlen ${s2} − ${s} = <b>${x} Punkte</b>.`,
  cual: [["Gefragt wird nach der Lieblingsfarbe der Jugendlichen einer Klasse."], ["Gefragt wird nach der Handymarke der Lehrkräfte einer Schule."], ["Gefragt wird nach der Lieblingssportart der Mitglieder eines Vereins."]],
  datos: d => `Ein paar Freunde brauchen für ihren Schulweg so viele Minuten: ${semi(d)}.`,
  el_q: t => `${t} Welches Lagemaß beschreibt am besten, was typisch ist?`,
  el_o: ["Der Mittelwert", "Der Median", "Der Modalwert"],
  el_s: (m, me, ext) => ext ? `Mittelwert: ${m}; Median: ${me}. Ein Wert liegt sehr weit von den anderen entfernt (ein Ausreißer) und „zieht“ den Mittelwert zu sich hin: Der <b>Median</b> beschreibt die Mehrheit besser.` : `Mittelwert: ${m}; Median: ${me}. Die Werte sind ähnlich, es gibt keine Ausreißer: Der <b>Mittelwert</b> beschreibt sie gut und berücksichtigt alle Daten.`,
  el_s2: "Das Merkmal ist qualitativ (die Werte sind keine Zahlen): Mittelwert und Median kann man nicht berechnen. Sinnvoll ist nur der <b>Modalwert</b>, der häufigste Wert.",
};
// m8.dispersion
S.DI = {
  dm_q: d => `Berechne die mittlere Abweichung der Daten ${semi(d)}.`,
  dm_s: (sm, s, n, m, dl, ds, sd, dm) => `Mittelwert: (${sm}) : ${n} = ${s} : ${n} = ${m}. Abstände zum Mittelwert (ohne Vorzeichen): ${dl}. Ihre Summe: ${ds} = ${sd}. Mittlere Abweichung: ${sd} : ${n} = <b>${dm}</b>. (Addiert man die Differenzen mit Vorzeichen, ergibt sich immer 0. Deshalb nimmt man die Abstände.)`,
  cmp_ctx: ["Punkte zweier Spielerinnen A und B in 5 Spielen", "Wartezeiten auf zwei Buslinien A und B an 5 Tagen (in Minuten)", "Tore zweier Handballmannschaften A und B in 5 Spielen"],
  cmp_q: (c, a, b) => `${c}. A: ${semi(a)}. B: ${semi(b)}. Der Mittelwert ist bei beiden gleich. Wo sind die Werte gleichmäßiger, streuen also weniger?`,
  cmp_o: ["Bei A", "Bei B", "Bei beiden gleich, weil der Mittelwert gleich ist"],
  cmp_s: (m, ra, rb, da, db, w) => `Beide Datenreihen haben den Mittelwert ${m}, er hilft also nicht, sie zu unterscheiden. Spannweite: A ${ra}, B ${rb}. Mittlere Abweichung: A ${da}, B ${db}. Gleichmäßiger sind die Werte mit der kleineren Streuung: <b>bei ${w}</b>.`,
};
// m8.sucesos
const EXP = [() => "Ein Würfel wird geworfen", n => `Ein Glücksrad mit den Zahlen von 1 bis ${n} wird gedreht`, n => `Ein Glücksrad mit den Zahlen von 1 bis ${n} wird gedreht`];
S.SU = {
  set: s => s.length ? `{${s.join("; ")}}` : "∅",
  prop: (p, k) => ["eine gerade Zahl", "eine ungerade Zahl", "ein Vielfaches von 3", "eine Primzahl", `eine Zahl größer als ${k}`, `eine Zahl kleiner als ${k}`][p],
  head: (e, n, a, b) => `${EXP[e](n)}. A = „${a}“ und B = „${b}“.`,
  sets: (A, B) => `Wir schreiben die Ereignisse als Mengen: A = ${A} und B = ${B}.`,
  u_q: "Wie viele Ergebnisse gehören zu A ∪ B?",
  u_s: (U, n) => `Zu A ∪ B (A <b>oder</b> B) gehören alle Ergebnisse, die in mindestens einem der beiden vorkommen, jedes nur einmal: ${U}. Das sind <b>${qty(n, "Ergebnis")}</b>.`,
  i_q: "Wie viele Ergebnisse gehören zu A ∩ B?",
  i_s: (I, n) => n ? `Zu A ∩ B (A <b>und</b> B) gehören die Ergebnisse, die in beiden zugleich vorkommen: ${I}. Das ${n === 1 ? "ist" : "sind"} <b>${qty(n, "Ergebnis")}</b>.` : `Zu A ∩ B (A <b>und</b> B) gehören die Ergebnisse, die in beiden zugleich vorkommen. Hier gibt es keine: A ∩ B = ∅, also <b>0</b> Ergebnisse.`,
  c_q: (e, n, a) => `${EXP[e](n)}. Welches ist das Gegenereignis von A = „${a}“?`,
  c_s: (A, nA, inc) => `A = ${A}. Zum Gegenereignis („nicht A“) gehören <b>alle</b> Ergebnisse, die nicht in A sind: <b>${nA}</b>. (${inc} hat mit A zwar nichts gemeinsam, aber es fehlen Ergebnisse: Es ist unvereinbar mit A, aber nicht das Gegenereignis.)`,
  k_q: "Sind A und B vereinbar (können sie gleichzeitig eintreten)?",
  k_s: (I, yes) => yes ? `A ∩ B = ${I}: Sie haben gemeinsame Ergebnisse und können gleichzeitig eintreten. <b>Ja</b>, sie sind vereinbar.` : `A ∩ B = ∅: Sie haben kein gemeinsames Ergebnis. <b>Nein</b>, sie sind nicht vereinbar (sie sind unvereinbar).`,
};
// m8.laplace
S.LP = {
  mon_w: w => w.replace(/[CX]/g, c => c === "C" ? "K" : "Z"),   // K = Kopf, Z = Zahl
  dd_q: (s, no) => `Zwei Würfel werden geworfen. Wie groß ist die Wahrscheinlichkeit, dass die Summe ${no ? "<b>nicht</b> " : ""}${s} ist? (Vollständig gekürzter Bruch.)`,
  dob_q: "Zwei Würfel werden geworfen. Wie groß ist die Wahrscheinlichkeit für einen Pasch (beide Würfel zeigen dieselbe Zahl)? (Vollständig gekürzter Bruch.)",
  dd_s: (pairs, f, r) => {
    const s = [...pairs.matchAll(/\((\d), (\d)\)/g)].map(m => +m[1] + +m[2]), was = s.every(x => x === s[0]) ? `Die Summe ${s[0]} ergibt sich` : "Ein Pasch ergibt sich";
    return `Mögliche Ergebnisse: 6 · 6 = 36 (wie in der Tabelle; (1 | 2) und (2 | 1) sind verschiedene Ergebnisse). ${was} bei ${f === 1 ? "nur 1 Ergebnis" : `${f} Ergebnissen`}: ${pts(pairs)}. P = ${r}.`;
  },
  no_s: (p, c) => `Gefragt ist nach dem Gegenereignis: 1 − ${p} = <b>${c}</b>.`,
  mon_q: k => `Drei Münzen werden geworfen. Wie groß ist die Wahrscheinlichkeit, ${k === 0 ? "kein einziges Mal" : `genau ${times(k)}`} Kopf zu werfen? (Vollständig gekürzter Bruch.)`,
  mon_s: (all, fav, f, r) => `Mit K für Kopf und Z für Zahl zeigt ein Baumdiagramm 2 · 2 · 2 = 8 gleich wahrscheinliche Ergebnisse: ${semi(all)}. Günstig: ${semi(fav)} (${f}). P = <b>${r}</b>.`,
  cartas: 52,   // Karten im Spiel, das bar_q beschreibt
  // [gezogene Karte im Akkusativ, günstige, warum, Gegenereignis gefragt?]
  bar: [["ein Ass", 4, "Günstig sind die 4 Asse, eins in jeder Farbe", false], ["eine Bildkarte (Bube, Dame oder König)", 12, "Günstig sind 3 Bildkarten in jeder der 4 Farben, also 12", false],
    ["eine Karokarte", 13, "Günstig sind 13 Karten, denn jede Farbe hat 13", false], ["ein Ass oder einen König", 8, "Günstig sind 4 Asse und 4 Könige, also 8", false], ["eine Bildkarte in Karo", 3, "Günstig sind Karobube, Karodame und Karokönig, also 3", false],
    ["<b>keine</b> Bildkarte", 12, "Es gibt 3 Bildkarten in jeder Farbe, also 12", true], ["<b>keine</b> Herzkarte", 13, "Es gibt 13 Herzkarten", true], ["<b>kein</b> Ass", 4, "Es gibt 4 Asse", true]],
  bar_q: t => `Aus einem Kartenspiel mit 52 Karten (Kreuz, Pik, Herz und Karo, jeweils 2 bis 10, Bube, Dame, König und Ass) wird eine Karte gezogen. Wie groß ist die Wahrscheinlichkeit, ${t} zu ziehen? (Vollständig gekürzter Bruch.)`,
  bar_s: (w, f, r) => `Mögliche Ergebnisse: 52. ${w}. P = ${r}.`,
};
DE.wrap(S);
})();
