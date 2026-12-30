/* WikiAula — Texte von gen/mat7.js (Mathematik, Klasse 7, Kapitel 1 und 2: Natürliche Zahlen, Teilbarkeit), auf Deutsch.
   Aufgaben mit «du» und Imperativ, Lösungen mit «wir». Diese Schlüssel stehen direkt in WA.I18N.de.gen (nicht in .m7).
   Listen, die der Code mit Komma verbindet, bekommen hier ein Semikolon (semi); ggT(30; 45), kgV(4; 6).
   Division mit Rest: 8130 : 60 = 135 Rest 30. */
"use strict";
(function () {
const G = window.WA.I18N.de.gen;
const DE = window.WA.I18N.de.gram;
const { qty, noun, a: ein, and, times, PLACE } = DE;
const semi = s => String(s).replace(/, /g, "; ");
const end = n => String(n).slice(-1);
const T = {
  posNames: PLACE.slice(0, 9),
  posName1: PLACE.slice(0, 9),
  // Dezimalsystem
  posicional_q: (n, d) => `Welchen Wert hat die Ziffer <b>${d}</b> in der Zahl <b>${n}</b>?`,
  posicional_s: (d, pos, v) => `Die ${d} steht an der ${pos}stelle, also hat sie den Wert <b>${v}</b>.`,
  orden_q: (n, pos) => `Welche Ziffer steht in der Zahl <b>${n}</b> an der ${pos}stelle?`,
  orden_s: (n, pos, d, walk) => `Wir zählen die Stellen von rechts ab: ${walk.map(([name, x], i) => i === walk.length - 1 ? `${name} <b>${x}</b>` : `${name} ${x}`).join(", ")}. An der ${pos}stelle von ${n} steht die <b>${d}</b>.`,
  redondeo_q: (n, pos) => `Runde <b>${n}</b> auf ${pos}.`,
  redondeo_s: (look, up, r) => `Wir schauen auf die Ziffer rechts neben der Rundungsstelle: Es ist die ${look}. ${up ? "Sie ist 5 oder größer, also wird die Ziffer an der Rundungsstelle um 1 größer" : "Sie ist kleiner als 5, also bleibt die Ziffer an der Rundungsstelle gleich"}. Rechts davon stehen dann nur noch Nullen: <b>${r}</b>.`,
  descomp_q: e => `Welche Zahl ist <b>${e}</b>?`,
  descomp_s: (vals, sum, r, zeros, mixed) => `Wir berechnen jedes Produkt: ${vals.join("; ")}.<br>${mixed ? "Dann addieren wir, von der größten Zahl zur kleinsten" : "Dann addieren wir"}: ${sum} = <b>${r}</b>.` +
    (zeros.length ? `<br>Es gibt ${and(zeros.map(z => `keine ${z}`))}: ${zeros.length > 1 ? "An diesen Stellen" : "An dieser Stelle"} steht eine 0.` : ""),
  letras_q: w => `Schreibe mit Ziffern: <i>${w}</i>.`,
  letras_s: (groups, r) => `Wir teilen die Zahl in Dreiergruppen auf: ${groups.map(x => x.w ? `„${x.w}“ → ${x.g}` : `${["Millionen", "Tausender", "Hunderter, Zehner und Einer"][x.cls]} kommen nicht vor → ${x.g}`).join(" | ")}. Jede Gruppe außer der ersten hat drei Ziffern. Wir schreiben <b>${r}</b>.`,
  // Rechenarten
  division_q: (a, b) => `Berechne mit Rest: <b>${a} : ${b}</b>.`,
  division_f: ["Quotient", "Rest"],
  division_s: (a, b, q, r) => `Der Quotient ist <b>${q}</b> und der Rest <b>${r}</b>, denn ${a} = ${b} · ${q} + ${r}. (Der Rest ist immer kleiner als der Divisor.)`,
  dividendo_q: (d, q, r) => `Bei einer Division ist der Divisor <b>${d}</b>, der Quotient <b>${q}</b> und der Rest <b>${r}</b>. Wie groß ist der Dividend?`,
  dividendo_s: (d, q, r, D) => `Dividend = Divisor · Quotient + Rest = ${d} · ${q} + ${r} = <b>${D}</b>.`,
  distrib_q: e => `Berechne möglichst geschickt: <b>${e}</b>`,
  distrib_s: (a, b, c, s, r) => `Wir klammern ${a} aus: ${a} · (${b} + ${c}) = ${a} · ${s} = <b>${r}</b>.`,
  distrib_s2: (a, b, c, s, r) => `Wir klammern ${a} aus: ${a} · (${b} − ${c}) = ${a} · ${s} = <b>${r}</b>.`,
  problemas: [
    { q: (a, b, c) => `Ein Theater hat ${a} Reihen mit je ${b} Sitzplätzen. Heute bleiben ${c} Plätze leer. Wie viele Zuschauer sind im Theater?`,
      s: (a, b, c, r) => `Das Theater hat ${a} · ${b} = ${a * b} Sitzplätze. Davon bleiben ${c} leer. Im Theater sind also ${a * b} − ${c} = <b>${r}</b> Zuschauer.`, f: (a, b, c) => a * b - c },
    { q: (a, b, c) => `Eine Bäckerei backt jeden Tag ${a} Brötchen und packt sie in Tüten zu je ${b} Stück. Wie viele Tüten füllt sie in ${c} Tagen?`,
      s: (a, b, c, r) => `An einem Tag füllt sie ${a} : ${b} = ${a / b} Tüten, in ${c} Tagen also ${a / b} · ${c} = <b>${r}</b> Tüten.`, f: (a, b, c) => a / b * c, div: true },
    { q: (a, b, c) => `Lucia hat ${a} €. Sie kauft ${b} Hefte zu je ${c} €. Wie viel Euro hat sie dann noch?`,
      s: (a, b, c, r) => `Lucia bezahlt ${b} · ${c} = ${b * c} €. Sie hat noch ${a} − ${b * c} = <b>${r} €</b>.`, f: (a, b, c) => a - b * c, money: true },
    { q: (a, b, c) => `Ein Lkw transportiert ${a} Kisten mit je ${b} Flaschen. Unterwegs gehen ${c} Flaschen kaputt. Wie viele Flaschen kommen heil an?`,
      s: (a, b, c, r) => `Im Lkw sind ${a} · ${b} = ${a * b} Flaschen. Heil kommen ${a * b} − ${c} = <b>${r}</b> Flaschen an.`, f: (a, b, c) => a * b - c },
  ],
  // Vorrangregeln
  jer_q: e => `Berechne: <b>${e}</b>`,
  jer_s_intro: "Zuerst berechnen wir die Klammern (von innen nach außen), dann die Potenzen, danach Multiplikationen und Divisionen und zum Schluss Additionen und Subtraktionen. Gleichrangige Rechenarten rechnen wir von links nach rechts:",
  paren_q: (e, v) => `Wo muss man bei <b>${e}</b> Klammern setzen, damit <b>${v}</b> herauskommt?`,
  paren_none: "Nirgends: Es kommt schon so heraus",
  paren_s: (e, v) => `So passt es: ${e} = <b>${v}</b>.`,
  paren_s_none: (steps, change, other) => `Auch ohne Klammern multiplizieren wir zuerst: ${steps.map((s, i) => i === steps.length - 1 ? `<b>${s}</b>` : s).join(" = ")}. Wir brauchen also keine Klammern. Bei ${change} käme ${other} heraus.`,
  // Potenzen
  potvalor_q: p => `Berechne <b>${p}</b>.`,
  potvalor_s: (prod, r) => `Wir schreiben die Potenz als Produkt: ${prod} = <b>${r}</b>.`,
  potpartes_q: (p, what) => `Wie heißt ${what === "b" ? "die Basis" : "der Exponent"} der Potenz <b>${p}</b>?`,
  potpartes_s: (b, e) => `Die Basis ist die Zahl, die mit sich selbst multipliziert wird: ${b}. Der Exponent gibt an, wie oft sie als Faktor vorkommt: ${e}.`,
  potprod_q: e => `Schreibe als eine einzige Potenz: <b>${e}</b>`,
  potprod_s: (b, m, n, r) => `Bei gleicher Basis addieren wir die Exponenten: ${b}<sup>${m}+${n}</sup> = <b>${r}</b>.`,
  potcoc_s: (b, m, n, r) => `Bei gleicher Basis subtrahieren wir die Exponenten: ${b}<sup>${m}−${n}</sup> = <b>${r}</b>.`,
  potpot_s: (b, m, n, r) => `Bei der Potenz einer Potenz multiplizieren wir die Exponenten: ${b}<sup>${m}·${n}</sup> = <b>${r}</b>.`,
  potdiez_q: e => `Welche Zahl ist <b>${e}</b>?`,
  potdiez_s: (k, r) => `10<sup>${k}</sup> ist eine 1 mit ${k} Nullen. Wir hängen also ${k} Nullen an: <b>${r}</b>.`,
  potarea_q: l => `Ein quadratischer Hof hat eine Seitenlänge von ${l} m. Wie groß ist sein Flächeninhalt (in m²)?`,
  potarea_s: (l, r) => `Flächeninhalt des Quadrats = Seitenlänge hoch 2 = ${l}<sup>2</sup> = <b>${r} m²</b>.`,
  potcubo_q: l => `Eine würfelförmige Schachtel hat eine Kantenlänge von ${l} cm. Wie groß ist ihr Volumen (in cm³)?`,
  potcubo_s: (l, r) => `Volumen des Würfels = Kantenlänge hoch 3 = ${l}<sup>3</sup> = <b>${r} cm³</b>.`,
  // Quadratwurzeln
  raiz_q: r => `Berechne <b>${r}</b>.`,
  raiz_s: (n, r) => `Es ist ${r}<sup>2</sup> = ${n}, also ist die Wurzel <b>${r}</b>.`,
  raizent_q: r => `Wie heißt die ganzzahlige Quadratwurzel aus <b>${r}</b>, und welcher Rest bleibt?`,
  raizent_f: ["Ganzzahlige Wurzel", "Rest"],
  raizent_s: (n, r, s) => `Wir suchen die größte Quadratzahl, die nicht größer als ${n} ist: ${r}<sup>2</sup> = ${r * r} ≤ ${n} &lt; ${(r + 1) * (r + 1)} = ${r + 1}<sup>2</sup>. Die ganzzahlige Wurzel ist <b>${r}</b> und der Rest ${n} − ${r * r} = <b>${s}</b>.`,
  raizentre_q: r => `<b>${r}</b> liegt zwischen zwei aufeinanderfolgenden natürlichen Zahlen. Zwischen welchen?`,
  raizentre_f: ["Zwischen", "und"],
  raizentre_s: (n, a) => `Es ist ${a}<sup>2</sup> = ${a * a} und ${a + 1}<sup>2</sup> = ${(a + 1) * (a + 1)}. Weil ${a * a} &lt; ${n} &lt; ${(a + 1) * (a + 1)} ist, liegt die Wurzel zwischen <b>${a}</b> und <b>${a + 1}</b>.`,
  raizlado_q: a => `Ein quadratischer Gemüsegarten hat einen Flächeninhalt von ${a} m². Wie lang ist eine Seite (in m)?`,
  raizlado_s: (a, l) => `Die Seitenlänge ist die Quadratwurzel aus dem Flächeninhalt: √${a} = ${l}, denn ${l}<sup>2</sup> = ${a}. Eine Seite ist <b>${l} m</b> lang.`,
  raizlado_t: (a, tant, l) => `Die Seitenlänge ist die Quadratwurzel aus dem Flächeninhalt, also √${a}.<br>${tant}<br>Eine Seite ist <b>${l} m</b> lang.`,
  raiz_tant_dec: (r, n) => `Diese Quadratzahl kennen wir nicht auswendig, aber sie gehört zu einer glatten Zehnerzahl: ${r}<sup>2</sup> = ${r} · ${r} = ${n}. Die Wurzel ist <b>${r}</b>.`,
  raiz_tant: (k, k2, K, K2, last, ends, cands, r, n) => {
    const tries = [];
    for (const c of cands) { tries.push(c === r ? `${c}<sup>2</sup> = ${n} ✓` : `${c}<sup>2</sup> = ${c * c}, das passt nicht`); if (c === r) break; }
    return `Diese Quadratzahl kennen wir nicht auswendig, also tasten wir uns mit den Zehnern heran. Es ist ${k}<sup>2</sup> = ${k2} und ${K}<sup>2</sup> = ${K2}, also liegt die Wurzel zwischen ${k} und ${K}. ` +
      `${n} endet auf ${last}, und nur Quadrate von Zahlen, die auf ${ends.join(" oder ")} enden, enden auf ${last}. ` +
      `${cands.length > 1 ? `Infrage kommen ${and(cands.map(String))}` : `Infrage kommt nur ${cands[0]}`}. Wir probieren: ${tries.join("; ")}. Die Wurzel ist <b>${r}</b>.`; },
  raizent_tant: (n, k, K, r, s) => `Wir tasten uns mit den Zehnern heran: ${k}<sup>2</sup> = ${k * k} ≤ ${n} &lt; ${K * K} = ${K}<sup>2</sup>, also liegt die Wurzel zwischen ${k} und ${K}. ` +
    `Nun genauer: ${r}<sup>2</sup> = ${r * r} passt noch, ${r + 1}<sup>2</sup> = ${(r + 1) * (r + 1)} ist schon zu groß. Die ganzzahlige Wurzel ist <b>${r}</b> und der Rest ${n} − ${r * r} = <b>${s}</b>.`,
  // Strategien zum Problemlösen (m7.heur); klein: weniger Beine oder Räder (na), gross: mehr (nb)
  heur_pares: [
    { lugar: "Auf einem Bauernhof leben", todo: "Tiere", pie: "Bein", klein: "Huhn", gross: "Kaninchen", na: 2, nb: 4 },
    { lugar: "Auf einer Wiese sind", todo: "Tiere", pie: "Bein", klein: "Ente", gross: "Schaf", na: 2, nb: 4 },
    { lugar: "Auf einem Parkplatz stehen", todo: "Fahrzeuge", pie: "Rad", klein: "Motorrad", gross: "Auto", na: 2, nb: 4 },
    { lugar: "In einem Fahrradladen stehen", todo: "Fahrzeuge", pie: "Rad", klein: "Fahrrad", gross: "Dreirad", na: 2, nb: 3 },
    { lugar: "In einem Speisesaal stehen", todo: "Sitzgelegenheiten", pie: "Bein", klein: "Hocker", gross: "Stuhl", mitk: " mit 3 Beinen", mitg: " mit 4 Beinen", na: 3, nb: 4 },
  ],
  heur_patas_q: (P, n, total, askBig) => `${P.lugar} ${n} ${P.todo}: ${noun(P.klein, "pl")}${P.mitk || ""} und ${noun(P.gross, "pl")}${P.mitg || ""}. Zusammen haben sie ${qty(total, P.pie, "a")}. Wie viele ${noun(askBig ? P.gross : P.klein, "pl")} sind es?`,
  heur_patas_s: (P, n, total, big, small) => { const d = P.nb - P.na, base = n * P.na;
    return `Wir probieren systematisch. Wären alles ${noun(P.klein, "pl")}, dann wären es ${n} · ${P.na} = ${qty(base, P.pie)}. Es fehlen noch ${total} − ${base} = ${total - base}.<br>` +
      `Jedes Mal, wenn wir ${ein(P.klein, "a")} gegen ${ein(P.gross, "a")} tauschen, ${d === 1 ? "kommt" : "kommen"} ${qty(d, P.pie)} dazu. Wir müssen also ${d === 1 ? `${big}-mal` : `${total - base} : ${d} = ${big}-mal`} tauschen.<br>` +
      `Es sind <b>${qty(big, P.gross)}</b> und <b>${qty(small, P.klein)}</b>. Probe: ${small} · ${P.na} + ${big} · ${P.nb} = ${small * P.na} + ${big * P.nb} = ${total} ✓`; },
  heur_num_q: (a, b, plus, c) => `Ich denke mir eine Zahl, multipliziere sie mit ${a}, ${plus ? "addiere" : "subtrahiere"} ${b} und erhalte ${c}. Welche Zahl war es?`,
  heur_num_s: (a, b, plus, c, x) => `Wir arbeiten rückwärts und machen jeden Schritt mit der umgekehrten Rechenart rückgängig.<br>` +
    `Vor dem ${plus ? `Addieren der ${b} waren es ${c} − ${b} = ${c - b}` : `Subtrahieren der ${b} waren es ${c} + ${b} = ${c + b}`}.<br>` +
    `Vor dem Multiplizieren mit ${a} waren es ${x * a} : ${a} = <b>${x}</b>.<br>Probe: ${x} · ${a} ${plus ? "+" : "−"} ${b} = ${x * a} ${plus ? "+" : "−"} ${b} = ${c} ✓`,
  heur_apret_q: (n, ctx) => ctx ? `In einer Liga mit ${n} Teams spielt jedes Team genau einmal gegen jedes andere. Wie viele Spiele gibt es insgesamt?`
    : `Bei einem Treffen sind ${n} Personen, und jede gibt jeder anderen einmal die Hand. Wie oft werden Hände geschüttelt?`,
  heur_apret_s: (n, ctx, terms, r) => ctx ? `Wir beginnen mit kleinen Fällen und suchen eine Regel. Das erste Team spielt gegen ${n - 1} andere, das zweite noch gegen ${n - 2} neue (gegen das erste hat es schon gespielt), das dritte noch gegen ${n - 3}${n > 4 ? " neue … und das vorletzte noch gegen 1" : " neues"}.<br>Insgesamt gibt es ${terms} = <b>${r}</b> Spiele.`
    : `Wir beginnen mit kleinen Fällen und suchen eine Regel. Die erste Person begrüßt ${n - 1} andere, die zweite noch ${n - 2} neue (die erste hat sie schon begrüßt), die dritte noch ${n - 3}${n > 4 ? " neue … und die vorletzte noch 1" : " neue"}.<br>Insgesamt werden ${terms} = <b>${r}</b>-mal Hände geschüttelt.`,
  heur_animal: ["Eine Schnecke", "Ein Frosch", "Eine Eidechse"],
  heur_pozo_q: (who, h, up, down) => { const er = /^Ein /.test(who) ? "er" : "sie";
    return `${who} sitzt auf dem Grund eines ${h} m tiefen Brunnens. Jeden Tag klettert ${er} ${up} m hoch, und jede Nacht rutscht ${er} ${down} m zurück. Am wievielten Tag kommt ${er} aus dem Brunnen heraus?`; },
  heur_pozo_s: (h, up, down, g, day, sPrev, s) => `Wir machen eine Tabelle. An einem Tag mit der Nacht danach geht es um ${up} − ${down} = ${g} m nach oben. Deshalb beginnt jeder Tag ${g} m höher als der davor: Tag 1 bei 0 m, Tag 2 bei ${g} m, Tag 3 bei ${2 * g} m …<br>` +
    `Tag ${day - 1} beginnt bei ${sPrev} m. Es geht hinauf bis ${sPrev + up} m: Das reicht noch nicht bis ${h} m, und nachts geht es wieder abwärts.<br>` +
    `Tag ${day} beginnt bei ${s} m. Bis zum Rand fehlen ${h} − ${s} = ${h - s} m, und ${h - s === up ? `genau ${up} m` : `${up} m`} ${up === 1 ? "ist" : "sind"} an einem Tag möglich. Am <b>${day}. Tag</b> ist der Rand erreicht, und das Zurückrutschen fällt weg.`,
  // Teilbarkeit
  multiplo_q: (a, b) => `Ist <b>${a}</b> ein Vielfaches von <b>${b}</b>?`,
  multiplo_s: (a, b, ok, q, r) => ok ? `Ja: Die Division ${a} : ${b} = ${q} geht auf (${a} = ${b} · ${q}).` : `Nein: Die Division geht nicht auf, denn ${a} : ${b} = ${q} Rest ${r}.`,
  divisores_q: n => `Schreibe alle Teiler von <b>${n}</b> auf.`,
  divisores_s: (n, pairs, list) => `Wir suchen Zahlenpaare mit dem Produkt ${n}: ${semi(pairs)}. Teiler von ${n}: <b>${semi(list)}</b>.`,
  multrango_q: (n, a, b) => `Schreibe alle Vielfachen von <b>${n}</b> auf, die zwischen <b>${a}</b> und <b>${b}</b> liegen.`,
  multrango_s: (n, list) => `Wir multiplizieren ${n} mit 1, 2, 3 … und behalten die Ergebnisse, die in dem Bereich liegen: <b>${semi(list)}</b>.`,
  divde_q: n => `Welche dieser Zahlen ist ein Teiler von <b>${n}</b>?`,
  divde_s: (n, d) => `Die Division ${n} : ${d} = ${n / d} geht auf, also ist <b>${d}</b> ein Teiler von ${n}.`,
  crit_q: (n, d) => `Ist <b>${n}</b> durch <b>${d}</b> teilbar?`,
  crit_rule: {
    2: (n, ok) => `Eine Zahl ist durch 2 teilbar, wenn ihre letzte Ziffer gerade ist. ${n} endet auf ${end(n)}: ${ok ? "Ja" : "Nein"}.`,
    3: (n, ok, s) => `Eine Zahl ist durch 3 teilbar, wenn ihre Quersumme ein Vielfaches von 3 ist. Die Quersumme ist hier ${s}, ${ok ? "ein" : "kein"} Vielfaches von 3: ${ok ? "Ja" : "Nein"}.`,
    4: (n, ok, s, a, b, raw) => { const dos = raw % 100;
      return `Eine Zahl ist durch 4 teilbar, wenn ihre letzten beiden Ziffern eine Zahl bilden, die durch 4 teilbar ist. ${n} endet auf ${String(dos).padStart(2, "0")}${dos < 10 ? ` (also ${dos})` : ""}, und ${ok ? `${dos} = 4 · ${dos / 4} ist durch 4 teilbar: Ja` : `${dos} ist nicht durch 4 teilbar: Nein`}.`; },
    6: (n, ok, s, a, b, raw) => { const par = raw % 2 === 0, tres = s % 3 === 0;
      return `Eine Zahl ist durch 6 teilbar, wenn sie durch 2 und auch durch 3 teilbar ist. ${n} endet auf ${raw % 10} (${par ? "gerade, also durch 2 teilbar" : "ungerade, also nicht durch 2 teilbar"}), und die Quersumme ist ${s} (${tres ? "ein Vielfaches von 3, also durch 3 teilbar" : "kein Vielfaches von 3, also nicht durch 3 teilbar"}): ${ok ? "Ja" : "Nein"}.`; },
    5: (n, ok) => `Eine Zahl ist durch 5 teilbar, wenn sie auf 0 oder 5 endet. ${n} endet auf ${end(n)}: ${ok ? "Ja" : "Nein"}.`,
    9: (n, ok, s) => `Eine Zahl ist durch 9 teilbar, wenn ihre Quersumme ein Vielfaches von 9 ist. Die Quersumme ist hier ${s}, ${ok ? "ein" : "kein"} Vielfaches von 9: ${ok ? "Ja" : "Nein"}.`,
    10: (n, ok) => `Eine Zahl ist durch 10 teilbar, wenn sie auf 0 endet. ${n} endet auf ${end(n)}: ${ok ? "Ja" : "Nein"}.`,
    11: (n, ok, s, a, b) => `Eine Zahl ist durch 11 teilbar, wenn sich die Summe der Ziffern an den ungeraden Stellen und die Summe der Ziffern an den geraden Stellen um 0 oder ein Vielfaches von 11 unterscheiden. Von rechts gezählt sind es hier ${a} und ${b}, der Unterschied ist ${Math.abs(a - b)}: ${ok ? "Ja" : "Nein"}.`,
  },
  critmulti_q: n => `Durch welche dieser Zahlen ist <b>${n}</b> teilbar? (Kreuze alle an.)`,
  critmulti_s: (n, list) => list ? `${n} ist durch <b>${semi(list)}</b> teilbar.` : `${n} ist durch <b>keine</b> dieser Zahlen teilbar.`,
  critcifra_q: (shown, d) => `Welche Ziffern passen in die Lücke, damit <b>${shown}</b> durch <b>${d}</b> teilbar ist? Schreibe alle auf.`,
  critcifra_s: (d, sumTxt, s, sums, ok) => `Wir addieren die Ziffern, die schon da sind: ${sumTxt} = ${s}. Die Quersumme muss ein Vielfaches von ${d} sein, hier also ${and(sums.map(String), "oder")}. Dafür fehlen noch ${and(ok.map(String), "oder")}. ${ok.length > 1 ? "Es passen" : "Es passt nur"} <b>${ok.join("; ")}</b>.`,
  critcifra_s11: (odd, even, holeOdd, so, se, x, A, B) => `Wir zählen die Stellen von rechts. Ziffern an den ungeraden Stellen: ${odd.concat(holeOdd ? ["□"] : []).join(" + ")}. Ziffern an den geraden Stellen: ${even.concat(holeOdd ? [] : ["□"]).join(" + ")}. ` +
    `Ohne die Lücke sind die Summen ${so} und ${se}. Der Unterschied muss 0 oder ein Vielfaches von 11 sein. Mit □ = ${x} sind die Summen ${A} und ${B}, und der Unterschied ist ${Math.abs(A - B)}. Es passt nur <b>${x}</b>.`,
  critcifra_none: "keine",
  primo_q: n => `Ist <b>${n}</b> eine Primzahl oder eine zusammengesetzte Zahl?`,
  primo_opts: ["Primzahl", "Zusammengesetzte Zahl"],
  primo_s_p: (n, tried, q) => `Wir teilen ${n} nacheinander durch die Primzahlen ${and(tried.map(String))}: Keine Division geht auf. Die nächste Primzahl ist ${q}, und ${q} · ${q} = ${q * q} ist schon größer als ${n}: Wir müssen nicht weiter probieren. ${n} ist eine <b>Primzahl</b>.`,
  primo_s_c: (n, d, before) => `${before.length ? `${n} ist nicht durch ${and(before.map(String), "oder")} teilbar. ` : ""}Wir probieren ${d}: Die Division ${n} : ${d} = ${n / d} geht auf. Also ist ${n} = ${d} · ${n / d}. Die Zahl hat mehr Teiler als nur 1 und sich selbst: Sie ist <b>zusammengesetzt</b>.`,
  factoriza_q: n => `Zerlege <b>${n}</b> in Primfaktoren.`,
  factoriza_s: (steps, veces, f) => `Wir teilen Schritt für Schritt, immer durch die kleinste Primzahl, die möglich ist:<br>${steps}<br>Dabei haben wir ${and(veces)} geteilt: <b>${f}</b>.`,
  factoriza_veces: (p, k) => `${times(k)} durch ${p}`,
  defact_q: f => `Welche Zahl hat die Primfaktorzerlegung <b>${f}</b>?`,
  defact_s: (f, r, pows, steps) => `${pows.length ? `Zuerst berechnen wir die Potenzen: ${pows.join("; ")}. ` : ""}${steps.length ? `${pows.length ? "Dann" : "Wir"} multiplizieren ${pows.length ? "wir " : ""}Schritt für Schritt: ${steps.join("; ")}. ` : ""}Also ist ${f} = <b>${r}</b>.`,
  mcd_q: (a, b) => `Berechne den größten gemeinsamen Teiler: <b>ggT(${a}; ${b})</b>.`,
  mcd_s: (fa, fb, res) => `Wir zerlegen beide Zahlen in Primfaktoren: ${fa} und ${fb}. ` + (/teilerfremd/.test(res) ? `${res}.` : `Wir nehmen die gemeinsamen Primfaktoren mit dem kleinsten Exponenten: ${res}.`),
  mcm_q: (a, b) => `Berechne das kleinste gemeinsame Vielfache: <b>kgV(${a}; ${b})</b>.`,
  mcm_s: (fa, fb, res) => `Wir zerlegen beide Zahlen in Primfaktoren: ${fa} und ${fb}. Wir nehmen alle Primfaktoren, die gemeinsamen und die anderen, mit dem größten Exponenten: ${res}.`,
  nocommon: "Sie haben keinen gemeinsamen Primfaktor (sie sind teilerfremd), also ist der ggT <b>1</b>",
  // pista: passt nach «Wir wollen …»
  mcdprob: [
    { pista: "die beiden Bänder in gleich lange und möglichst lange Stücke schneiden", q: (a, b) => `Wir haben zwei Bänder, eins ist ${a} cm und eins ${b} cm lang. Wir wollen beide in gleich lange Stücke schneiden. Die Stücke sollen möglichst lang sein, und es soll nichts übrig bleiben. Wie lang wird jedes Stück (in cm)?`,
      s: (a, b, r) => `Wir suchen die größte Zahl, die ein Teiler von ${a} und von ${b} ist: ggT(${a}; ${b}) = ${r}. Jedes Stück wird <b>${r} cm</b> lang.` },
    { pista: "die Bonbons auf möglichst viele gleiche Tüten verteilen", q: (a, b) => `Aus ${a} Erdbeerbonbons und ${b} Zitronenbonbons sollen lauter gleiche Tüten gepackt werden. Es sollen möglichst viele Tüten sein, und kein Bonbon soll übrig bleiben. Wie viele Tüten kann man packen?`,
      s: (a, b, r) => `Die Anzahl der Tüten muss ein Teiler von ${a} und von ${b} sein, und zwar der größte: ggT(${a}; ${b}) = ${r}. Man kann <b>${qty(r, "Tüte", "a")}</b> packen.` },
    { pista: "den Fußboden mit gleichen und möglichst großen Quadraten auslegen", q: (a, b) => `Ein rechteckiger Fußboden ist ${b} dm lang und ${a} dm breit. Er soll mit gleichen quadratischen Fliesen ausgelegt werden. Die Fliesen sollen möglichst groß sein, und keine soll zerschnitten werden. Wie lang ist die Seite einer Fliese (in dm)?`,
      s: (a, b, r) => `Die Seitenlänge muss ein Teiler von ${a} und von ${b} sein, und zwar der größte: ggT(${a}; ${b}) = ${r}. Eine Fliese ist <b>${r} dm</b> lang.` },
  ],
  // pista: passt nach «Wir wollen wissen, wann …»
  mcmprob: [
    { pista: "die beiden Busse wieder gleichzeitig abfahren", q: (a, b) => `An einem Busbahnhof fahren zwei Linien ab: eine alle ${a} Minuten und eine alle ${b} Minuten. Gerade sind beide Busse gleichzeitig abgefahren. In wie vielen Minuten fahren zum nächsten Mal beide gleichzeitig ab?`,
      s: (a, b, r) => `Wir suchen das erste gemeinsame Vielfache von ${a} und ${b}: kgV(${a}; ${b}) = ${r}. Beide fahren in <b>${r} Minuten</b> wieder gleichzeitig ab.` },
    { pista: "die beiden Leuchttürme wieder gleichzeitig aufleuchten", q: (a, b) => `Ein Leuchtturm leuchtet alle ${a} Sekunden auf, ein anderer alle ${b} Sekunden. Gerade haben beide gleichzeitig aufgeleuchtet. Nach wie vielen Sekunden leuchten sie zum nächsten Mal gleichzeitig auf?`,
      s: (a, b, r) => `Wir brauchen das kleinste gemeinsame Vielfache von ${a} und ${b}: kgV(${a}; ${b}) = ${r}. Sie leuchten nach <b>${r} Sekunden</b> wieder gleichzeitig auf.` },
    { pista: "sich Anna und Malte wieder treffen", q: (a, b) => `Anna geht alle ${a} Tage ins Schwimmbad und Malte alle ${b} Tage. Heute haben sie sich dort getroffen. In wie vielen Tagen treffen sie sich dort wieder?`,
      s: (a, b, r) => `Wir suchen das kleinste gemeinsame Vielfache von ${a} und ${b}: kgV(${a}; ${b}) = ${r}. Sie treffen sich in <b>${r} Tagen</b> wieder.` },
  ],
  mcx_q: q => `Was musst du berechnen, um diese Aufgabe zu lösen?<br><i>${q}</i>`,
  mcx_opts: ["Den größten gemeinsamen Teiler (ggT)", "Das kleinste gemeinsame Vielfache (kgV)"],
  mcx_s_mcd: p => `Wir wollen ${p}, und nichts soll übrig bleiben. Wir suchen also die größte Zahl, durch die beide Zahlen teilbar sind: den <b>ggT</b>. (Er ist höchstens so groß wie die kleinere der beiden Zahlen.)`,
  mcx_s_mcm: p => `Wir wollen wissen, wann ${p}. Wir suchen also das erste gemeinsame Vielfache der beiden Zahlen: das <b>kgV</b>. (Es ist mindestens so groß wie die größere der beiden Zahlen.)`,
  // Informatisches Denken (m7.algo)
  algo_euc_q: (a, b) => `Berechne <b>ggT(${a}; ${b})</b> mit dem euklidischen Algorithmus. Wie viele Durchgänge hat die Schleife?`,
  algo_euc_f: ["ggT", "Durchgänge"],
  algo_euc_s: rows => rows.map(([a, b, q, r], i) => `Durchgang ${i + 1}: a = ${a}, b = ${b}. Es ist ${a} = ${q} · ${b} + ${r}. ${r ? `Der Rest ${r} ist nicht 0. Jetzt ist a = ${b} und b = ${r}.` : `Der Rest ist 0. Der Algorithmus gibt b = <b>${b}</b> aus.`}`).join("<br>") +
    `<br>Der ggT ist <b>${rows[rows.length - 1][1]}</b>, und die Schleife hat <b>${qty(rows.length, "Durchgang|m|Durchgänge", "a")}</b> (einen für jede Division).`,
  algo_bucle_q: (n0, mul, k, lim, until) => `Führe diesen Algorithmus aus: „Beginne mit n = ${n0}. Wiederhole: Gib n aus; n bekommt den Wert n ${mul ? "·" : "+"} ${k}; ${until ? `bis n größer als ${lim} ist` : `solange n kleiner als ${lim} ist`}.“ Welche Zahl gibt er als letzte aus?`,
  algo_bucle_s: (out, n, lim, until) => `Wir gehen alle Schritte durch. Der Algorithmus gibt nacheinander ${out.slice(0, -1).join("; ")} und <b>${out[out.length - 1]}</b> aus. Danach ist n = ${n}, und das ist ${until ? `größer als ${lim}` : `nicht mehr kleiner als ${lim}`}: Die Schleife endet. Die letzte ausgegebene Zahl ist <b>${out[out.length - 1]}</b>.`,
  algo_cifras_q: n => `Ein Algorithmus addiert die Ziffern einer Zahl und macht mit dem Ergebnis so lange weiter, bis nur noch eine Ziffer übrig ist. Welche Ziffer bleibt bei <b>${n}</b> übrig?`,
  algo_cifras_s: (steps, m) => `Wir addieren die Ziffern: ${steps.join("; noch einmal: ")}. Es bleibt nur noch eine Ziffer: <b>${m}</b>.`,
};
DE.wrap(T);
Object.assign(G, T);
})();
