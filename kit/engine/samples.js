/* WikiAula — ejecuta los generadores en Node (lo usa build.py).
     node samples.js <lang> <entrada.json> <salida.json>
       entrada: {lessonId: spec[]} → salida: {lessonId: [{q, a, sol}]}
       (ejercicios resueltos de muestra, con semilla fija por lección: el
       HTML sale igual en cada compilación y sirve sin JavaScript)
     node samples.js <lang> --test [prefijo]
       prueba cada generador 400 veces (que no falle y que su propia
       respuesta se dé por buena, también escrita con los separadores del
       idioma); con prefijo, solo esos (p. ej. m5). En un idioma que no es
       el español solo se prueban los generadores cuyos textos ya existen
       (i18n/<lang>/<archivo>.js) y se avisa de las claves que faltan.
     WA_EXTRA_GEN=<carpeta>: carga también los generadores de esa carpeta
       (los de un curso de la comunidad, community/<lang>/<curso>/gen):
       WA_EXTRA_GEN=…/gen node samples.js es --test c.autor.curso.
     node samples.js <lang> --ui
       textos de la interfaz (JSON), para build.py
     node samples.js --parse
       casos de lectura de respuestas (números, listas…) en cada idioma con
       casos en PARSE_CASES (ver auditoria/wikiaula/traduccion/MOTOR.md) y, si
       existe i18n/ru.js, la gramática rusa (plural, words, decl, past: RU_GRAM);
       con i18n/hi.js, la hindi (HI_GRAM), con i18n/de.js, la alemana (DE_GRAM), y
       con i18n/it.js, la italiana (IT_GRAM) */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dir = __dirname;
const noop = () => {};
const el = () => ({ classList: { add: noop }, dataset: {}, setAttribute: noop, appendChild: noop, innerHTML: "", textContent: "" });

// Motor completo en un contexto aislado: textos del idioma, generadores y wikiaula.js.
// genOf: generador → archivo de gen/ que lo define. withEs: carga también el español (para comparar claves).
let lastWarn = "";   // último aviso del motor (en --test: por qué un generador no ha dado ejercicio)
function loadEngine(lang, { quiet = false, withEs = false } = {}) {
  const ctx = {
    console: quiet ? Object.assign(Object.create(console), { warn: (...a) => { lastWarn = a.map(String).join(" "); } }) : console, setTimeout, clearTimeout, setInterval, clearInterval, URLSearchParams, Blob: function () {},
    navigator: {}, location: { origin: "", pathname: "" },
    localStorage: { getItem: () => null, setItem: noop },
    document: { documentElement: Object.assign(el(), { lang }), body: Object.assign(el(), { dataset: {} }), readyState: "loading",
      addEventListener: noop, querySelectorAll: () => [], querySelector: () => null, createElement: el },
  };
  ctx.window = ctx; ctx.addEventListener = noop;
  vm.createContext(ctx);
  const load = f => {
    try { vm.runInContext(fs.readFileSync(path.isAbsolute(f) ? f : path.join(dir, f), "utf8"), ctx, { filename: f }); }
    catch (e) { console.error(`AVISO: no se pudo cargar ${f}: ${e.message}`); if (f === `i18n/${lang}.js` || f === "wikiaula.js" || f === "gen/_common.js") throw e; }
  };
  const textFiles = l => fs.existsSync(path.join(dir, "i18n", l)) ? fs.readdirSync(path.join(dir, "i18n", l)).filter(f => f.endsWith(".js")).sort() : [];
  if (withEs && lang !== "es") { load("i18n/es.js"); textFiles("es").forEach(f => load(`i18n/es/${f}`)); }
  load(`i18n/${lang}.js`);
  const texts = textFiles(lang);
  texts.forEach(f => load(`i18n/${lang}/${f}`));
  const genOf = {};
  fs.readdirSync(path.join(dir, "gen")).filter(f => f.endsWith(".js")).sort().forEach(f => {   // _common.js primero
    const before = new Set(Object.keys((ctx.WA && ctx.WA.GEN) || {}));
    load("gen/" + f);
    Object.keys(ctx.WA.GEN).forEach(id => { if (!before.has(id)) genOf[id] = f; });
  });
  // Generadores propios de un curso de la comunidad (build.py --curso): WA_EXTRA_GEN=<carpeta gen/ del curso>
  const extra = process.env.WA_EXTRA_GEN;
  if (extra && fs.existsSync(extra)) fs.readdirSync(extra).filter(f => f.endsWith(".js")).sort().forEach(f => {
    const before = new Set(Object.keys(ctx.WA.GEN));
    load(path.resolve(extra, f));
    Object.keys(ctx.WA.GEN).forEach(id => { if (!before.has(id)) genOf[id] = "com-" + f; });
  });
  ctx.WA.DATA = { courses: {}, pages: {} };
  load("wikiaula.js");
  return { WA: ctx.WA, genOf, texts: new Set(texts) };
}

function hash(s) { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }

// ── Casos de lectura de respuestas: [idioma, tipo, lo que escribe el alumno, respuesta, ¿vale?, extra] ──
// es: nada debe cambiar (coma decimal, miles con espacio o punto). en: punto decimal, miles con coma.
const PARSE_CASES = [
  ["hi", "num", "₹75.50", 75.5, true], ["hi", "num", "₹ 75.5", 75.5, true], ["hi", "num", "75.50 रुपये", 75.5, true], ["hi", "num", "रु. 75.50", 75.5, true],
  ["hi", "num", "₹1,25,000", 125000, true], ["hi", "int", "₹1,250", 1250, true], ["hi", "int", "40 रुपए", 40, true], ["hi", "int", "Rs. 40", 40, true], ["hi", "int", "40/-", 40, true],
  // unidad declarada por el ejercicio (it.unit): vale con ella, no con otra ni si no la declara
  ["hi", "num", "12.5 m/s", 12.5, true, { unit: ["m/s"] }], ["hi", "num", "−4 m/s^2", -4, true, { unit: "m/s²" }], ["hi", "num", "4m/s2", 4, true, { unit: "m/s²" }],
  ["hi", "num", "1,250 N m", 1250, true, { unit: "N·m" }], ["hi", "num", "30°", 30, true, { unit: "°" }], ["hi", "num", "40 %", 40, true, { unit: "%" }],
  ["hi", "num", "5 cm", 5, false, { unit: "m" }], ["hi", "num", "5 m", 5, false],
  ["hi", "num", "75 पैसे", 75, false], ["hi", "num", "₹", 0, false], ["hi", "num", "3/4", 0.75, true],
  ["es", "num", "2,5", 2.5, true], ["es", "num", "2.5", 2.5, true], ["es", "num", "−0,125", -0.125, true],
  ["es", "num", "12 500,75", 12500.75, true], ["es", "num", "12 500,75", 12500.75, true], ["es", "num", "1.234,5", 1234.5, true],
  ["es", "num", "12,500", 12.5, true], ["es", "num", "3/4", 0.75, true], ["es", "num", "1 1/2", 1.5, true],
  ["es", "int", "12 500", 12500, true], ["es", "int", "12.500", 12500, true], ["es", "int", "20,00", 20, true], ["es", "int", "20.0", 20, true],
  ["es", "int", "12,500", 12500, false], ["es", "int", "+7", 7, true],
  ["es", "set", "1, 2, 4", [1, 2, 4], true], ["es", "set", "1 2 4", [1, 2, 4], true], ["es", "set", "0,5; 2; −3", [0.5, 2, -3], true, { sep: ";" }],
  ["es", "set", "0.5, 2, −3", [0.5, 2, -3], false, { sep: ";" }],
  ["en", "num", "2.5", 2.5, true], ["en", "num", "−0.125", -0.125, true], ["en", "num", ".5", 0.5, true],
  ["en", "num", "12,500", 12500, true], ["en", "num", "12 500", 12500, true], ["en", "num", "1,234.5", 1234.5, true],
  ["en", "num", "12,500.75", 12500.75, true], ["en", "num", "1,000,000", 1e6, true], ["en", "num", "1,00,000", 1e5, true],
  ["en", "num", "2,5", 2.5, true], ["en", "num", "0,125", 0.125, true], ["en", "num", "12.500", 12500, false], ["en", "num", "12.500", 12.5, true],
  ["en", "num", "3/4", 0.75, true], ["en", "num", "2 1/2", 2.5, true], ["en", "num", "1.5/3", 0.5, true],
  ["en", "int", "12,500", 12500, true], ["en", "int", "12 500", 12500, true], ["en", "int", "1,000", 1000, true], ["en", "int", "20.0", 20, true],
  ["en", "int", "20,00", 20, true], ["en", "int", "12.500", 12500, false], ["en", "int", "1,234.0", 1234, true],
  ["en", "set", "1, 2, 4", [1, 2, 4], true], ["en", "set", "1,2,4", [1, 2, 4], true], ["en", "set", "0.5; 2; −3", [0.5, 2, -3], true, { sep: ";" }],
  ["en", "set", "0.5, 2, −3", [0.5, 2, -3], true, { sep: ";" }], ["en", "set", "1,250, 3", [1250, 3], false],
  ["en", "frac", "3/4", [3, 4], true], ["en", "frac", "1378/1000", [1378, 1000], true], ["en", "frac", "1,378/1,000", [1378, 1000], true],
  ["en", "frac", "−2,096/990", [-2096, 990], true], ["en", "frac", "1,37/1000", [137, 1000], false], ["es", "frac", "1378/1000", [1378, 1000], true],
  ["es", "frac", "12 500/1000", [12500, 1000], true],["en", "expr", "3x^2 − 2.5x", "3*x^2-2.5*x", true],
  // fr: como es (coma decimal, miles con espacio fino desde 4 cifras); listas con «;» (también con comas)
  ["fr", "num", "2,5", 2.5, true], ["fr", "num", "2.5", 2.5, true], ["fr", "num", "−0,125", -0.125, true],
  ["fr", "num", "12 500,75", 12500.75, true], ["fr", "num", "12 500,75", 12500.75, true], ["fr", "num", "1 234,5", 1234.5, true],
  ["fr", "num", "1 1/2", 1.5, true], ["fr", "int", "1 000", 1000, true], ["fr", "int", "1 000", 1000, true], ["fr", "int", "12.500", 12500, true],
  ["fr", "int", "20,00", 20, true], ["fr", "int", "12,500", 12500, false],
  ["fr", "set", "1 ; 2 ; 4", [1, 2, 4], true], ["fr", "set", "1 ; 2 ; 4", [1, 2, 4], true], ["fr", "set", "1, 2, 4", [1, 2, 4], true],
  ["fr", "set", "0,5 ; 2 ; −3", [0.5, 2, -3], true, { sep: ";" }], ["fr", "set", "0,5 ; 2 ; −3", [0.5, 2, -3], true, { sep: ";" }],
  ["fr", "frac", "1378/1000", [1378, 1000], true], ["fr", "frac", "12 500/1000", [12500, 1000], true],
  ["fr", "expr", "3x^2 − 2,5x", "3*x^2-2.5*x", true], ["fr", "factors", "2^3 × 5", 40, true],
  ["es", "text", "Él", "el", true], ["es", "text", "ácido.", "Acido", true],
  // ru (2026-12-11): como es (coma decimal; miles con espacio fino desde 5 cifras: 10 000, 1000); listas con «;»
  // (también con comas); «·» en los factores; respuestas escritas: «ё» = «е», «й» ≠ «и», letras cirílicas que se
  // escriben como las latinas (Х, С, А, В, Н, О…) valen por ellas (números romanos, puntos, fórmulas)
  ["ru", "num", "2,5", 2.5, true], ["ru", "num", "2.5", 2.5, true], ["ru", "num", "−0,125", -0.125, true],
  ["ru", "num", "12 500,75", 12500.75, true], ["ru", "num", "12 500,75", 12500.75, true], ["ru", "num", "1 1/2", 1.5, true],
  ["ru", "int", "10 000", 10000, true], ["ru", "int", "10 000", 10000, true], ["ru", "int", "1000", 1000, true], ["ru", "int", "12.500", 12500, true],
  ["ru", "int", "20,00", 20, true], ["ru", "int", "12,500", 12500, false],
  ["ru", "set", "1; 2; 4", [1, 2, 4], true], ["ru", "set", "1, 2, 4", [1, 2, 4], true], ["ru", "set", "0,5; 2; −3", [0.5, 2, -3], true, { sep: ";" }],
  ["ru", "frac", "12 500/1000", [12500, 1000], true], ["ru", "expr", "3x^2 − 2,5x", "3*x^2-2.5*x", true],
  ["ru", "factors", "2^3 · 5", 40, true], ["ru", "factors", "2³·5", 40, true],
  ["ru", "text", "еще", "ещё", true], ["ru", "text", "ЁЖ", "ёж", true], ["ru", "text", "мои", "мой", false], ["ru", "text", "Этанол.", "этанол", true],
  ["ru", "text", "ХIV", "XIV", true], ["ru", "text", "АВ", "AB", true], ["ru", "text", "Н2О", "H2O", true], ["ru", "text", "дом", "дым", false],
  // hi (2026-12-22): punto decimal, comas a la india (1,00,000) o internacionales (100,000), cifras devanagari,
  // sin⁻¹; respuestas escritas: nukta, anusvāra = nasal, candrabindu, ZWJ/ZWNJ y danda
  ["hi", "num", "2.5", 2.5, true], ["hi", "num", "−0.125", -0.125, true], ["hi", "num", "1,00,000", 100000, true], ["hi", "num", "100,000", 100000, true],
  ["hi", "num", "12,34,567.5", 1234567.5, true], ["hi", "num", "1,00,00,000", 1e7, true], ["hi", "num", "१२.५", 12.5, true], ["hi", "num", "३/४", 0.75, true],
  ["hi", "num", "1 1/2", 1.5, true], ["hi", "int", "१,००,०००", 100000, true], ["hi", "int", "1,000", 1000, true], ["hi", "int", "1,00,000", 100000, true],
  ["hi", "int", "५०", 50, true], ["hi", "int", "−७", -7, true], ["hi", "int", "५", 6, false], ["hi", "int", "12.500", 12500, false],
  ["hi", "set", "1, 2, 4", [1, 2, 4], true], ["hi", "set", "१, २, ४", [1, 2, 4], true], ["hi", "set", "0.5; 2; −3", [0.5, 2, -3], true, { sep: ";" }],
  ["hi", "set", "1,250, 3", [1250, 3], false], ["hi", "frac", "३/४", [3, 4], true], ["hi", "frac", "1,00,000/1,000", [100000, 1000], true],
  ["hi", "expr", "3x^2 − 2.5x", "3*x^2-2.5*x", true], ["hi", "expr", "1,00,000x", "100000*x", true], ["hi", "expr", "३x + २", "3*x+2", true],
  ["hi", "expr", "sin⁻¹(x/50)", "arcsin(x/50)", true], ["hi", "expr", "tan^(-1)(x/2)", "arctan(x/2)", true], ["hi", "expr", "tan^-1(x)", "arctan(x)", true],
  ["hi", "expr", "1/tan(x)", "arctan(x)", false], ["hi", "factors", "2^3 × 5", 40, true], ["hi", "factors", "२^३ × ५", 40, true],
  ["hi", "text", "हिन्दी", "हिंदी", true], ["hi", "text", "सम्बन्ध", "संबंध", true], ["hi", "text", "पंद्रह", "पन्द्रह", true], ["hi", "text", "पांच", "पाँच", true],
  ["hi", "text", "\u0932\u095c\u0915\u093e", "\u0932\u0921\u093c\u0915\u093e", true], ["hi", "text", "सही ।", "सही", true], ["hi", "text", "सही।", "सही", true],
  ["hi", "text", "हजार", "हज़ार", true], ["hi", "text", "फल", "फ़ल", true], ["hi", "text", "सडक", "सड़क", false], ["hi", "text", "क्\u200dष", "क्ष", true],
  ["hi", "text", "छः", "छह", true], ["hi", "text", "गये", "गए", true], ["hi", "text", "रुपये", "रुपए", true], ["hi", "text", "ग्यारह", "ग्यारह", true],
  ["hi", "text", "सम", "समान", false], ["hi", "text", "जन्म", "जंम", false], ["hi", "text", "अन्न", "अंन", false], ["hi", "text", "नदी", "नदि", false], ["hi", "text", "h2o", "H2O", true],
  // de (2026-12-23): coma decimal; miles con espacio fino desde 5 cifras y, al leer, también con punto («12.500» = 12 500, solo
  // con grupos de 3 bien formados); listas con «;»; ä = ae, ö = oe, ü = ue, ß = ss; lg = logaritmo decimal
  ["de", "num", "12.500", 12500, true], ["de", "num", "12 500", 12500, true], ["de", "num", "12\u202f500", 12500, true], ["de", "num", "12500", 12500, true],
  ["de", "num", "12.500", 12.5, false], ["de", "num", "2,5", 2.5, true], ["de", "num", "2.5", 2.5, true], ["de", "num", "12.50", 12.5, true], ["de", "num", "0.125", 0.125, true],
  ["de", "num", "−0,125", -0.125, true], ["de", "num", "2,125", 2.125, true], ["de", "num", "−12.500", -12500, true], ["de", "num", "1.250.000", 1250000, true],
  ["de", "num", "12.500,75", 12500.75, true], ["de", "num", "1.234.567,8", 1234567.8, true], ["de", "num", "12\u202f500,75", 12500.75, true], ["de", "num", "1 1/2", 1.5, true],
  ["de", "num", "12.50.000", 1250000, false], ["de", "num", "1.2500", 12500, false],
  ["de", "int", "12.500", 12500, true], ["de", "int", "12 500", 12500, true], ["de", "int", "12\u202f500", 12500, true], ["de", "int", "12500", 12500, true], ["de", "int", "2.500", 2500, true],
  ["de", "int", "20,00", 20, true], ["de", "int", "12,500", 12500, false], ["de", "int", "2,5", 25, false], ["de", "int", "2.5", 25, false], ["de", "int", "12.500,00", 12500, true],
  ["de", "set", "1; 2; 4", [1, 2, 4], true], ["de", "set", "1, 2, 4", [1, 2, 4], true], ["de", "set", "0,5; 2; −3", [0.5, 2, -3], true, { sep: ";" }], ["de", "set", "12.500; 3", [12500, 3], true],
  ["de", "frac", "12.500/1.000", [12500, 1000], true], ["de", "frac", "12\u202f500/1000", [12500, 1000], true], ["de", "frac", "3/4", [3, 4], true],
  ["de", "expr", "3x^2 − 2,5x", "3*x^2-2.5*x", true], ["de", "expr", "3x^2 − 2.5x", "3*x^2-2.5*x", true], ["de", "expr", "12.500x", "12500*x", true], ["de", "expr", "1.250,5x", "1250.5*x", true],
  ["de", "expr", "lg(x)", "log(x)", true], ["de", "expr", "sin(2x)", "sen(2x)", true], ["de", "factors", "2^3 · 5", 40, true], ["de", "factors", "2³·5", 40, true],
  ["de", "text", "Hälfte", "Haelfte", true], ["de", "text", "haelfte", "Hälfte", true], ["de", "text", "fuenf", "fünf", true], ["de", "text", "Roemer", "Römer", true], ["de", "text", "gross", "groß", true],
  ["de", "text", "GROẞ", "groß", true], ["de", "text", "Ha\u0308lfte", "Hälfte", true], ["de", "text", "schon", "schön", false], ["de", "text", "Säure.", "säure", true], ["de", "text", "Café", "Cafe", true],
  // …y las otras lenguas no cambian con ä/ae
  ["es", "text", "vergüenza", "verguenza", true], ["es", "text", "vergueenza", "vergüenza", false], ["fr", "text", "maïs", "mais", true],
  // de: dinero y unidades con su nombre
  ["de", "num", "2,50 €", 2.5, true], ["de", "num", "2,50 Euro", 2.5, true], ["de", "num", "€ 2,50", 2.5, true], ["de", "num", "12.500 Euro", 12500, true],
  ["de", "int", "46 ct", 46, true, { q: "", sol: "<b>46\u00a0ct</b>" }], ["de", "int", "46 Cent", 46, true, { q: "", sol: "<b>46\u00a0ct</b>" }], ["de", "int", "50 ct", 50, false, { q: "", sol: "<b>50\u00a0€</b>" }],
  ...[["9,81 Meter pro Sekunde zum Quadrat", 9.81, "m/s²"], ["9,81 Meter pro Quadratsekunde", 9.81, "m/s²"], ["9,81 m/s hoch 2", 9.81, "m/s²"], ["9,81 m s hoch −2", 9.81, "m/s²"], ["12,5 Quadratmeter", 12.5, "m²"], ["12,5 qm", 12.5, "m²"],
    ["12,5 Quadratzentimetern", 12.5, "cm²"], ["12,5 cm hoch 2", 12.5, "cm²"], ["12,5 Zentimeter hoch drei", 12.5, "cm³"], ["12.500 Kubikmeter", 12500, "m³"], ["90 Stundenkilometer", 90, "km/h"], ["90 Kilometer pro Stunde", 90, "km/h"],
    ["90 km/h", 90, "km/h"], ["25 Prozent", 25, "%"], ["25%", 25, "%"], ["20 Grad Celsius", 20, "°C"], ["20 Grad", 20, "°C"], ["45 Grad", 45, "°"], ["3 Stunden", 3, "h"], ["3 Std.", 3, "h"], ["20 Minuten", 20, "min"], ["5 Kilogramm", 5, "kg"], ["5 kg", 5, "kg"],
    ["5 Kilo", 5, "kg"], ["1000 Kilogramm pro Kubikmeter", 1000, "kg/m³"], ["6 Newtonmeter", 6, "N·m"], ["2 Kilowattstunden", 2, "kWh"], ["4 Mol pro Liter", 4, "mol/L"], ["230 Volt", 230, "V"], ["7 Tage", 7, "Tage"], ["7 Äpfel", 7, "Äpfel"], ["1 Apfel", 1, "Apfel"]]
    .map(([input, ans, u]) => ["de", "num", input, ans, true, { q: "", sol: `<b>${String(ans).replace(".", ",")}\u00a0${u}</b>` }]),
  ["de", "num", "12,5 Quadratmeter", 12.5, false, { q: "", sol: "<b>12,5\u00a0m</b>" }], ["de", "num", "12,5 Meter", 12.5, false, { q: "", sol: "<b>12,5\u00a0cm</b>" }], ["de", "num", "5 Kiloohm", 5, false, { q: "", sol: "<b>5\u00a0kg</b>" }],
  ["de", "int", "78 cm2", 78, true, { q: "Flächeninhalt (in cm²)", sol: "6 · 13 = <b>78</b>" }], ["de", "int", "78 Quadratzentimeter", 78, true, { q: "Flächeninhalt (in cm²)", sol: "6 · 13 = <b>78</b>" }], ["de", "int", "5 m", 5, true, { q: "Länge (in Metern)", sol: "= <b>5</b>" }],
  // Unidad escrita detrás del número: vale la de la solución o la que pide el enunciado; otra, no
  ...[["es", "metros por segundo"], ["en", "meters per second"], ["fr", "mètres par seconde"], ["ru", "метров в секунду"], ["hi", "मीटर प्रति सेकंड"], ["de", "Meter pro Sekunde"], ["it", "metri al secondo"]].flatMap(([l, w]) => {
    const u = l === "ru" ? "м/с" : "m/s", m = l === "ru" ? "м" : "m", x = { q: `v (${u})?`, sol: `v = 10/2 = <b>5 ${u}</b>` };
    const p = { tol: 0.1, q: "", sol: `<b>18${l === "en" || l === "hi" ? "." : ","}8·10<sup>6</sup> ${u}</b>` };
    return [[l, "num", "5 " + u, 5, true, x], [l, "num", "5" + u, 5, true, x], [l, "num", `5 ${m}·${u.slice(2)}⁻¹`, 5, true, x], [l, "num", "5 " + w, 5, true, x], [l, "num", "5", 5, true, x],
      [l, "num", "5 " + m, 5, false, x], [l, "num", "5 k" + u, 5, false, x], [l, "num", "5 " + u + "²", 5, false, x], [l, "num", "6 " + u, 5, false, x], [l, "num", "5 xyz", 5, false, x],
      [l, "num", "18.8 × 10⁶ " + u, 18.8, true, p], [l, "num", "18.8·10^6 " + u, 18.8, true, p], [l, "num", "18.8 " + u, 18.8, false, p], [l, "num", "18.8·10⁵ " + u, 18.8, false, p]];
  }),
  ["es", "int", "20 páginas", 20, true, { q: "¿Cuántas?", sol: "Quedan <b>20 páginas</b>" }],
  ["es", "int", "78 cm2", 78, true, { q: "Área (en cm²)", sol: "6 · 13 = <b>78</b>" }],
  ["es", "int", "78 cm", 78, false, { q: "Área (en cm²)", sol: "6 · 13 = <b>78</b>" }],
  ["es", "int", "50 vueltas", 50, true, { q: "", sol: "<b>50 vueltas por minuto</b>" }], ["es", "int", "50 metros", 50, false, { q: "", sol: "<b>50 metros por minuto</b>" }],
  ["es", "int", "6 m", 6, true, { q: "", sol: "mide 6 m por 10 m" }],
  ["es", "num", "903 J/(kg·K)", 903, true, { q: "", sol: "<b>903 J/(kg·K)</b>" }],
  ["es", "frac", "3/4 kg", [3, 4], true, { q: "", sol: "<b>3/4 kg</b>" }],
  ["es", "fields", ["30 m", "2 s"], null, true, { q: "", sol: "<b>30 m</b>; <b>2 s</b>", fields: [{ label: "d (m)", ans: 30 }, { label: "t (s)", ans: 2 }] }],
  ["es", "fields", ["30 m", "2 m"], null, false, { q: "", sol: "<b>30 m</b>; <b>2 s</b>", fields: [{ label: "d (m)", ans: 30 }, { label: "t (s)", ans: 2 }] }],
  // Potencias de funciones: cos⁴x = (cos x)⁴
  ["es", "expr", "cos⁴x", "cos(x)^4", true], ["es", "expr", "cos^4 x", "cos(x)^4", true], ["es", "expr", "−cos⁴(x)/4 + C", "-cos(x)^4/4", true, { upToConst: true }],
  ["es", "expr", "sen²x", "sen(x)^2", true], ["es", "expr", "ln²(x)", "ln(x)^2", true], ["es", "expr", "sen x²", "sen(x)^2", false], ["es", "expr", "sen^-1 x", "1/sen(x)", false],
  // corrección A2 (2026-12-23), en los seis idiomas: nombre de lo contado, «x =» si es lo que se pide, «rad» tras π, 1/s = s⁻¹ = Hz
  // Nombre que pide la pregunta: fórmulas con subíndice y otra palabra que empieza igual (ru, hi)
  ["es", "int", "88 gramos de CO₂", 88, true, { q: "¿Cuántos gramos de CO₂ se forman?", sol: "2 · 44 = <b>88 g</b>" }], ["es", "int", "88 gramos de CO2", 88, true, { q: "¿Cuántos gramos de CO₂ se forman?", sol: "2 · 44 = <b>88 g</b>" }], ["es", "int", "88 gramos de CO", 88, false, { q: "¿Cuántos gramos de CO₂ se forman?", sol: "2 · 44 = <b>88 g</b>" }],
  ["ru", "int", "30 страниц", 30, true, { q: "Сколько страниц в книге?", sol: "<b>30</b>" }], ["ru", "int", "30 стран", 30, false, { q: "Сколько страниц в книге?", sol: "<b>30</b>" }], ["ru", "int", "6 грани", 6, true, { q: "Сколько граней у куба?", sol: "<b>6</b>" }], ["ru", "int", "6 границ", 6, false, { q: "Сколько граней у куба?", sol: "<b>6</b>" }],
  ["hi", "int", "5 पन्ने", 5, true, { q: "कितने पन्ने बचे?", sol: "<b>5</b>" }], ["hi", "int", "5 पन्नी", 5, false, { q: "कितने पन्ने बचे?", sol: "<b>5</b>" }],
  ["es", "int", "5 baldosas", 5, true, { q: "?", sol: "<b>5</b> baldosas" }], ["es", "int", "5 aristas", 5, false, { q: "?", sol: "<b>5</b> baldosas" }], ["es", "int", "x = 9", 9, true, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["es", "int", "y = 9", 9, false, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["es", "int", "2x = 9", 9, false, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["es", "int", "x = 8", 9, false, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["es", "int", "x = 2", 2, false, { q: "P(2)?", sol: "x = 2: P(2) = 6 − 4 = <b>2</b>" }],
  ["es", "num", "N = 24,9", 24.9, true, { q: "¿Cuánto vale la normal? (F = 40 N, α = 37°)", sol: "N = m g − F sen α ≈ 49 − 24,1 = <b>24,9 N</b>" }], ["es", "num", "α = 24,9", 24.9, false, { q: "¿Cuánto vale la normal? (F = 40 N, α = 37°)", sol: "N = m g − F sen α ≈ 49 − 24,1 = <b>24,9 N</b>" }], ["es", "int", "I = 2", 2, true, { q: "Un receptor de 4 Ω se conecta a 8 V. ¿Qué intensidad circula?", sol: "I = V : R = 8 : 4 = <b>2 A</b>" }], ["es", "int", "R = 2", 2, false, { q: "Un receptor de 4 Ω se conecta a 8 V. ¿Qué intensidad circula?", sol: "I = V : R = 8 : 4 = <b>2 A</b>" }], ["es", "int", "y = 2", 2, false, { q: "¿Cuál es la pendiente de la recta 4x − 2y = 10?", sol: "−2y = −4x + 10, así que y = 2x − 5: pendiente 2." }], ["es", "int", "x = 0", 0, false, { q: "¿Cuántas soluciones tiene √(x + 4) = −2?", sol: "No hay solución. (Al elevar al cuadrado saldría x = 0, que es falsa.)" }], ["es", "int", "x = 3", 3, true, { q: "Resuelve 2x − y = 3, x + 3y = 12. ¿Cuánto vale x?", sol: "7x = 21; x = 3 (e y = 3)." }], ["es", "int", "y = 3", 3, false, { q: "Resuelve 2x − y = 3, x + 3y = 12. ¿Cuánto vale x?", sol: "7x = 21; x = 3 (e y = 3)." }], ["es", "int", "L = 30", 30, false, { q: "¿Cuántos mg hay en 1,5 L si tiene 20 mg/L?", sol: "$20\\ \\text{mg/L}\\cdot1{,}5\\ \\text{L} = 30$ mg" }],
  ["es", "num", "126 1/s", 126, true, { q: "k?", sol: "k = <b>126 s⁻¹</b>", tol: 0.5 }], ["es", "num", "126 1/s", 126, true, { q: "k?", sol: "k = <b>126 Hz</b>", tol: 0.5 }], ["es", "num", "126 1/s²", 126, false, { q: "k?", sol: "k = <b>126 s⁻¹</b>", tol: 0.5 }], ["es", "num", "126 1/s²", 126, true, { q: "k?", sol: "k = <b>126 s⁻²</b>", tol: 0.5 }], ["es", "num", "126 1/s", 126, false, { q: "k?", sol: "k = <b>126 m/s</b>", tol: 0.5 }], ["es", "num", "40 1/2", 40.5, true], ["es", "int", "40 1/2", 40, false],
  ["es", "expr", "5π/6 rad", "5*pi/6", true, { q: "rad", sol: "<b>5π/6 rad</b>" }], ["es", "expr", "5π/6 m", "5*pi/6", false, { q: "rad", sol: "<b>5π/6 rad</b>" }], ["es", "expr", "5π/3 rad", "5*pi/6", false, { q: "rad", sol: "<b>5π/6 rad</b>" }],
  ["en", "int", "5 tiles", 5, true, { q: "?", sol: "<b>5</b> tiles" }], ["en", "int", "5 edges", 5, false, { q: "?", sol: "<b>5</b> tiles" }], ["en", "int", "x = 9", 9, true, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["en", "int", "y = 9", 9, false, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["en", "int", "2x = 9", 9, false, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["en", "int", "x = 8", 9, false, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["en", "int", "x = 2", 2, false, { q: "P(2)?", sol: "x = 2: P(2) = 6 − 4 = <b>2</b>" }],
  ["en", "num", "126 1/s", 126, true, { q: "k?", sol: "k = <b>126 s⁻¹</b>", tol: 0.5 }], ["en", "num", "126 1/s", 126, true, { q: "k?", sol: "k = <b>126 Hz</b>", tol: 0.5 }], ["en", "num", "126 1/s²", 126, false, { q: "k?", sol: "k = <b>126 s⁻¹</b>", tol: 0.5 }], ["en", "num", "126 1/s²", 126, true, { q: "k?", sol: "k = <b>126 s⁻²</b>", tol: 0.5 }], ["en", "num", "126 1/s", 126, false, { q: "k?", sol: "k = <b>126 m/s</b>", tol: 0.5 }], ["en", "num", "40 1/2", 40.5, true], ["en", "int", "40 1/2", 40, false],
  ["en", "expr", "5π/6 rad", "5*pi/6", true, { q: "rad", sol: "<b>5π/6 rad</b>" }], ["en", "expr", "5π/6 m", "5*pi/6", false, { q: "rad", sol: "<b>5π/6 rad</b>" }], ["en", "expr", "5π/3 rad", "5*pi/6", false, { q: "rad", sol: "<b>5π/6 rad</b>" }],
  ["fr", "int", "5 carreaux", 5, true, { q: "?", sol: "<b>5</b> carreaux" }], ["fr", "int", "5 arêtes", 5, false, { q: "?", sol: "<b>5</b> carreaux" }], ["fr", "int", "x = 9", 9, true, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["fr", "int", "y = 9", 9, false, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["fr", "int", "2x = 9", 9, false, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["fr", "int", "x = 8", 9, false, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["fr", "int", "x = 2", 2, false, { q: "P(2)?", sol: "x = 2: P(2) = 6 − 4 = <b>2</b>" }],
  ["fr", "num", "B = 0,3", 0.3, false, { q: "P(A ∩ B) = 0,12 et P(B) = 0,4. Que vaut la probabilité de A sachant B ?", sol: "Probabilité de A sachant B = P(A ∩ B) / P(B) = 0,12 / 0,4 = 0,3." }], ["fr", "num", "V = 44,8", 44.8, true, { q: "32 g de CH₄ : quel volume de CO₂ (L) ?", sol: "Une mole occupe 22,4 L : V = 2 × 22,4 = <b>44,8 L</b>" }],
  ["fr", "num", "126 1/s", 126, true, { q: "k?", sol: "k = <b>126 s⁻¹</b>", tol: 0.5 }], ["fr", "num", "126 1/s", 126, true, { q: "k?", sol: "k = <b>126 Hz</b>", tol: 0.5 }], ["fr", "num", "126 1/s²", 126, false, { q: "k?", sol: "k = <b>126 s⁻¹</b>", tol: 0.5 }], ["fr", "num", "126 1/s²", 126, true, { q: "k?", sol: "k = <b>126 s⁻²</b>", tol: 0.5 }], ["fr", "num", "126 1/s", 126, false, { q: "k?", sol: "k = <b>126 m/s</b>", tol: 0.5 }], ["fr", "num", "40 1/2", 40.5, true], ["fr", "int", "40 1/2", 40, false],
  ["fr", "expr", "5π/6 rad", "5*pi/6", true, { q: "rad", sol: "<b>5π/6 rad</b>" }], ["fr", "expr", "5π/6 m", "5*pi/6", false, { q: "rad", sol: "<b>5π/6 rad</b>" }], ["fr", "expr", "5π/3 rad", "5*pi/6", false, { q: "rad", sol: "<b>5π/6 rad</b>" }],
  ["ru", "int", "5 плиток", 5, true, { q: "?", sol: "<b>5</b> плиток" }], ["ru", "int", "5 рёбер", 5, false, { q: "?", sol: "<b>5</b> плиток" }], ["ru", "int", "x = 9", 9, true, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["ru", "int", "y = 9", 9, false, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["ru", "int", "2x = 9", 9, false, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["ru", "int", "x = 8", 9, false, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["ru", "int", "x = 2", 2, false, { q: "P(2)?", sol: "x = 2: P(2) = 6 − 4 = <b>2</b>" }],
  ["ru", "int", "h = 18", 18, true, { q: "Площадь 171 см², основание b = 19 см. Найдите высоту.", sol: "h = 2 · S : b = 2 · 171 : 19 = <b>18</b>" }], ["ru", "int", "b = 18", 18, false, { q: "Площадь 171 см², основание b = 19 см. Найдите высоту.", sol: "h = 2 · S : b = 2 · 171 : 19 = <b>18</b>" }],
  ["ru", "num", "126 1/с", 126, true, { q: "k?", sol: "k = <b>126 с⁻¹</b>", tol: 0.5 }], ["ru", "num", "126 1/с", 126, true, { q: "k?", sol: "k = <b>126 Гц</b>", tol: 0.5 }], ["ru", "num", "126 1/с²", 126, false, { q: "k?", sol: "k = <b>126 с⁻¹</b>", tol: 0.5 }], ["ru", "num", "126 1/с²", 126, true, { q: "k?", sol: "k = <b>126 с⁻²</b>", tol: 0.5 }], ["ru", "num", "126 1/с", 126, false, { q: "k?", sol: "k = <b>126 m/с</b>", tol: 0.5 }], ["ru", "num", "40 1/2", 40.5, true], ["ru", "int", "40 1/2", 40, false],
  ["ru", "expr", "5π/6 рад", "5*pi/6", true, { q: "рад", sol: "<b>5π/6 рад</b>" }], ["ru", "expr", "5π/6 m", "5*pi/6", false, { q: "рад", sol: "<b>5π/6 рад</b>" }], ["ru", "expr", "5π/3 рад", "5*pi/6", false, { q: "рад", sol: "<b>5π/6 рад</b>" }],
  ["hi", "int", "5 टाइल", 5, true, { q: "?", sol: "<b>5</b> टाइल" }], ["hi", "int", "5 किनारे", 5, false, { q: "?", sol: "<b>5</b> टाइल" }], ["hi", "int", "x = 9", 9, true, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["hi", "int", "y = 9", 9, false, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["hi", "int", "2x = 9", 9, false, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["hi", "int", "x = 8", 9, false, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["hi", "int", "x = 2", 2, false, { q: "P(2)?", sol: "x = 2: P(2) = 6 − 4 = <b>2</b>" }],
  ["hi", "num", "126 1/s", 126, true, { q: "k?", sol: "k = <b>126 s⁻¹</b>", tol: 0.5 }], ["hi", "num", "126 1/s", 126, true, { q: "k?", sol: "k = <b>126 Hz</b>", tol: 0.5 }], ["hi", "num", "126 1/s²", 126, false, { q: "k?", sol: "k = <b>126 s⁻¹</b>", tol: 0.5 }], ["hi", "num", "126 1/s²", 126, true, { q: "k?", sol: "k = <b>126 s⁻²</b>", tol: 0.5 }], ["hi", "num", "126 1/s", 126, false, { q: "k?", sol: "k = <b>126 m/s</b>", tol: 0.5 }], ["hi", "num", "40 1/2", 40.5, true], ["hi", "int", "40 1/2", 40, false],
  ["hi", "expr", "5π/6 rad", "5*pi/6", true, { q: "rad", sol: "<b>5π/6 rad</b>" }], ["hi", "expr", "5π/6 m", "5*pi/6", false, { q: "rad", sol: "<b>5π/6 rad</b>" }], ["hi", "expr", "5π/3 rad", "5*pi/6", false, { q: "rad", sol: "<b>5π/6 rad</b>" }],
  ["de", "int", "5 Fliesen", 5, true, { q: "?", sol: "<b>5</b> Fliesen" }], ["de", "int", "5 Kanten", 5, false, { q: "?", sol: "<b>5</b> Fliesen" }], ["de", "int", "x = 9", 9, true, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["de", "int", "y = 9", 9, false, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["de", "int", "2x = 9", 9, false, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["de", "int", "x = 8", 9, false, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["de", "int", "x = 2", 2, false, { q: "P(2)?", sol: "x = 2: P(2) = 6 − 4 = <b>2</b>" }],
  ["de", "num", "126 1/s", 126, true, { q: "k?", sol: "k = <b>126 s⁻¹</b>", tol: 0.5 }], ["de", "num", "126 1/s", 126, true, { q: "k?", sol: "k = <b>126 Hz</b>", tol: 0.5 }], ["de", "num", "126 1/s²", 126, false, { q: "k?", sol: "k = <b>126 s⁻¹</b>", tol: 0.5 }], ["de", "num", "126 1/s²", 126, true, { q: "k?", sol: "k = <b>126 s⁻²</b>", tol: 0.5 }], ["de", "num", "126 1/s", 126, false, { q: "k?", sol: "k = <b>126 m/s</b>", tol: 0.5 }], ["de", "num", "40 1/2", 40.5, true], ["de", "int", "40 1/2", 40, false],
  ["de", "expr", "5π/6 rad", "5*pi/6", true, { q: "rad", sol: "<b>5π/6 rad</b>" }], ["de", "expr", "5π/6 m", "5*pi/6", false, { q: "rad", sol: "<b>5π/6 rad</b>" }], ["de", "expr", "5π/3 rad", "5*pi/6", false, { q: "rad", sol: "<b>5π/6 rad</b>" }],
  // corrección C (2026-12-23): el nombre de lo contado sale también de la pregunta («¿cuántos conejos…?» → «5 conejos»); otro nombre, una unidad a medias o un valor posicional, no
  ["es", "int", "5 conejos", 5, true, { q: "¿Cuántos conejos hay en la granja?", sol: "3 + 2 = <b>5</b>" }], ["es", "int", "6 conejos", 5, false, { q: "¿Cuántos conejos hay en la granja?", sol: "3 + 2 = <b>5</b>" }], ["es", "int", "5 cuadernos", 5, false, { q: "¿Cuántos conejos hay en la granja?", sol: "3 + 2 = <b>5</b>" }], ["es", "int", "5 kg", 5, false, { q: "¿Cuántos conejos hay en la granja?", sol: "3 + 2 = <b>5</b>" }], ["es", "int", "5 metros", 5, false, { q: "¿Cuántos metros cúbicos son 32 litros?", sol: "3 + 2 = <b>5</b>" }], ["es", "int", "5 decenas", 5, false, { q: "¿Cuántas decenas de millar tiene 50 000?", sol: "3 + 2 = <b>5</b>" }], ["es", "int", "x = 100", 100, true, { q: "¿Cuánto vale x en log x = 2?", sol: "x = 10² = <b>100</b>" }], ["es", "int", "y = 100", 100, false, { q: "¿Cuánto vale x en log x = 2?", sol: "x = 10² = <b>100</b>" }],
  ["en", "int", "5 rabbits", 5, true, { q: "How many rabbits are there on the farm?", sol: "3 + 2 = <b>5</b>" }], ["en", "int", "6 rabbits", 5, false, { q: "How many rabbits are there on the farm?", sol: "3 + 2 = <b>5</b>" }], ["en", "int", "5 notebooks", 5, false, { q: "How many rabbits are there on the farm?", sol: "3 + 2 = <b>5</b>" }], ["en", "int", "5 kg", 5, false, { q: "How many rabbits are there on the farm?", sol: "3 + 2 = <b>5</b>" }], ["en", "int", "5 meters", 5, false, { q: "How many cubic meters are 32 liters?", sol: "3 + 2 = <b>5</b>" }], ["en", "int", "5 ten", 5, false, { q: "How many ten thousands are there in 50,000?", sol: "3 + 2 = <b>5</b>" }], ["en", "int", "x = 100", 100, true, { q: "log x = 2. Find x.", sol: "x = 10² = <b>100</b>" }], ["en", "int", "y = 100", 100, false, { q: "log x = 2. Find x.", sol: "x = 10² = <b>100</b>" }],
  ["fr", "int", "5 lapins", 5, true, { q: "Combien de lapins y a-t-il dans la ferme ?", sol: "3 + 2 = <b>5</b>" }], ["fr", "int", "6 lapins", 5, false, { q: "Combien de lapins y a-t-il dans la ferme ?", sol: "3 + 2 = <b>5</b>" }], ["fr", "int", "5 cahiers", 5, false, { q: "Combien de lapins y a-t-il dans la ferme ?", sol: "3 + 2 = <b>5</b>" }], ["fr", "int", "5 kg", 5, false, { q: "Combien de lapins y a-t-il dans la ferme ?", sol: "3 + 2 = <b>5</b>" }], ["fr", "int", "5 mètres", 5, false, { q: "Combien de mètres cubes font 32 litres ?", sol: "3 + 2 = <b>5</b>" }], ["fr", "int", "5 dizaines", 5, false, { q: "Combien de dizaines de mille y a-t-il dans 50 000 ?", sol: "3 + 2 = <b>5</b>" }], ["fr", "int", "x = 100", 100, true, { q: "Déterminer x : log x = 2.", sol: "x = 10² = <b>100</b>" }], ["fr", "int", "y = 100", 100, false, { q: "Déterminer x : log x = 2.", sol: "x = 10² = <b>100</b>" }],
  ["ru", "int", "5 кроликов", 5, true, { q: "Сколько кроликов на ферме?", sol: "3 + 2 = <b>5</b>" }], ["ru", "int", "6 кроликов", 5, false, { q: "Сколько кроликов на ферме?", sol: "3 + 2 = <b>5</b>" }], ["ru", "int", "5 тетрадей", 5, false, { q: "Сколько кроликов на ферме?", sol: "3 + 2 = <b>5</b>" }], ["ru", "int", "5 kg", 5, false, { q: "Сколько кроликов на ферме?", sol: "3 + 2 = <b>5</b>" }], ["ru", "int", "5 метров", 5, false, { q: "Сколько кубических метров составляют 32 литра?", sol: "3 + 2 = <b>5</b>" }], ["ru", "int", "5 десятков", 5, false, { q: "Сколько десятков тысяч в числе 50 000?", sol: "3 + 2 = <b>5</b>" }], ["ru", "int", "x = 100", 100, true, { q: "Найдите x: log x = 2.", sol: "x = 10² = <b>100</b>" }], ["ru", "int", "y = 100", 100, false, { q: "Найдите x: log x = 2.", sol: "x = 10² = <b>100</b>" }],
  ["hi", "int", "5 खरगोश", 5, true, { q: "खेत में कितने खरगोश हैं?", sol: "3 + 2 = <b>5</b>" }], ["hi", "int", "6 खरगोश", 5, false, { q: "खेत में कितने खरगोश हैं?", sol: "3 + 2 = <b>5</b>" }], ["hi", "int", "5 किताबें", 5, false, { q: "खेत में कितने खरगोश हैं?", sol: "3 + 2 = <b>5</b>" }], ["hi", "int", "5 kg", 5, false, { q: "खेत में कितने खरगोश हैं?", sol: "3 + 2 = <b>5</b>" }], ["hi", "int", "5 मीटर", 5, false, { q: "32 लीटर कितने घन मीटर होते हैं?", sol: "3 + 2 = <b>5</b>" }], ["hi", "int", "5 दस", 5, false, { q: "50,000 में कितने दस हज़ार हैं?", sol: "3 + 2 = <b>5</b>" }], ["hi", "int", "x = 100", 100, true, { q: "x का मान ज्ञात कीजिए: log x = 2", sol: "x = 10² = <b>100</b>" }], ["hi", "int", "y = 100", 100, false, { q: "x का मान ज्ञात कीजिए: log x = 2", sol: "x = 10² = <b>100</b>" }],
  ["de", "int", "5 Kaninchen", 5, true, { q: "Wie viele Kaninchen gibt es auf dem Hof?", sol: "3 + 2 = <b>5</b>" }], ["de", "int", "6 Kaninchen", 5, false, { q: "Wie viele Kaninchen gibt es auf dem Hof?", sol: "3 + 2 = <b>5</b>" }], ["de", "int", "5 Hefte", 5, false, { q: "Wie viele Kaninchen gibt es auf dem Hof?", sol: "3 + 2 = <b>5</b>" }], ["de", "int", "5 kg", 5, false, { q: "Wie viele Kaninchen gibt es auf dem Hof?", sol: "3 + 2 = <b>5</b>" }], ["de", "int", "5 Meter", 5, false, { q: "Wie viele Kubikmeter sind 32 Liter?", sol: "3 + 2 = <b>5</b>" }], ["de", "int", "5 Zehner", 5, false, { q: "Wie viele Zehntausender hat 50 000?", sol: "3 + 2 = <b>5</b>" }], ["de", "int", "x = 100", 100, true, { q: "Bestimme x: log x = 2.", sol: "x = 10² = <b>100</b>" }], ["de", "int", "y = 100", 100, false, { q: "Bestimme x: log x = 2.", sol: "x = 10² = <b>100</b>" }],
  ["es", "int", "9 rad", 9, false, { q: "¿A cuántos rad/s gira la segunda?", sol: "10 − 1 = <b>9</b>" }], ["es", "int", "9 rad/s", 9, true, { q: "¿A cuántos rad/s gira la segunda?", sol: "10 − 1 = <b>9 rad/s</b>" }], ["es", "int", "70 hueveras", 70, false, { q: "Hay 7 hueveras con 10 huevos en cada una. ¿Cuántos huevos hay?", sol: "7 · 10 = <b>70</b>" }],
  // it: miles con punto («12.500»), decimales con coma; el punto suelto es decimal salvo en grupos de tres bien formados
  ["it", "num", "12.500", 12500, true], ["it", "num", "12 500", 12500, true], ["it", "num", "12\u202f500", 12500, true], ["it", "num", "12500", 12500, true],
  ["it", "num", "12.500", 12.5, false], ["it", "num", "2,5", 2.5, true], ["it", "num", "2.5", 2.5, true], ["it", "num", "12.50", 12.5, true], ["it", "num", "0.125", 0.125, true],
  ["it", "num", "−0,125", -0.125, true], ["it", "num", "2,125", 2.125, true], ["it", "num", "2.125", 2.125, false], ["it", "num", "2.125", 2125, true], ["it", "num", "−12.500", -12500, true], ["it", "num", "1.250.000", 1250000, true],
  ["it", "num", "12.500,75", 12500.75, true], ["it", "num", "1.234.567,8", 1234567.8, true], ["it", "num", "1 1/2", 1.5, true], ["it", "num", "12.50.000", 1250000, false], ["it", "num", "1.2500", 12500, false],
  ["it", "int", "12.500", 12500, true], ["it", "int", "12 500", 12500, true], ["it", "int", "12500", 12500, true], ["it", "int", "2.500", 2500, true], ["it", "int", "12.500,00", 12500, true], ["it", "int", "12,500", 12500, false], ["it", "int", "2,5", 25, false], ["it", "int", "2.5", 25, false],
  // it: mq, mc… e liste con «e»
  ["it", "int", "36 mq", 36, true, { q: "Area (in m²)", sol: "6 · 6 = <b>36</b> m²" }],
  ["it", "int", "36 metri quadri", 36, true, { q: "Area (in m²)", sol: "6 · 6 = <b>36</b> m²" }],
  ["it", "int", "36 mc", 36, false, { q: "Area (in m²)", sol: "6 · 6 = <b>36</b> m²" }],
  ["it", "int", "36 cmq", 36, false, { q: "Area (in m²)", sol: "6 · 6 = <b>36</b> m²" }],
  ["it", "int", "36 mc", 36, true, { q: "Volume (in m³)", sol: "= <b>36</b> m³" }],
  ["it", "int", "36 mq", 36, false, { q: "Volume (in m³)", sol: "= <b>36</b> m³" }],
  ["it", "int", "36 dmc", 36, true, { q: "Volume (in dm³)", sol: "= <b>36</b> dm³" }],
  ["it", "int", "36 cmc", 36, true, { q: "Volume (in cm³)", sol: "= <b>36</b> cm³" }],
  ["it", "int", "36 kmq", 36, true, { q: "Area (in km²)", sol: "6 · 6 = <b>36</b> km²" }],
  ["it", "int", "36 dmq", 36, true, { q: "Area (in dm²)", sol: "6 · 6 = <b>36</b> dm²" }],
  ["it", "int", "36 cmq", 36, true, { q: "Area (in cm²)", sol: "6 · 6 = <b>36</b> cm²" }],
  ["it", "num", "2,5 mc", 2.5, false, { q: "Carica (in mC)", sol: "= <b>2,5</b> mC" }],
  ["it", "num", "2,5 mC", 2.5, true, { q: "Carica (in mC)", sol: "= <b>2,5</b> mC" }],
  ["it", "int", "5 mc", 5, false, { q: "Lunghezza (in metri)", sol: "= <b>5</b> m" }],
  ["it", "num", "1,2 kg/mc", 1.2, true, { q: "Densità", sol: "= <b>1,2</b> kg/m³" }],
  ["it", "set", "1, 2, 4 e 8", [1, 2, 4, 8], true],
  ["it", "set", "1; 2; 4 e 8", [1, 2, 4, 8], true],
  ["it", "set", "2 e 3", [2, 3], true],
  ["it", "set", "1, 2, e 4", [1, 2, 4], true],
  ["it", "set", "0,5; 2 e −3", [0.5, 2, -3], true, { sep: ";" }],
  ["it", "set", "0,5 e 2,5", [0.5, 2.5], true, { sep: ";" }],
  ["it", "set", "2e3", [2, 3], false],
  ["it", "set", "2e3", [2000], false],
  ["it", "set", "1 e 2 e 4", [1, 2, 4], true], ["it", "set", "2e3 e 4", [2, 3, 4], false],
  ["it", "set", "−3 e −2 e −1", [-3, -2, -1], true, { q: "Risolvi l’equazione x³ + 6x² + 11x + 6 = 0.", sol: "Soluzioni: −3; −2; −1." }],
  ["it", "set", "−3, −2 e −1", [-3, -2, -1], true, { q: "Risolvi l’equazione x³ + 6x² + 11x + 6 = 0.", sol: "Soluzioni: −3; −2; −1." }],
  ["it", "set", "−3 oppure −2 oppure −1", [-3, -2, -1], true, { q: "Risolvi l’equazione x³ + 6x² + 11x + 6 = 0.", sol: "Soluzioni: −3; −2; −1." }],
  ["it", "set", "x = −3 oppure x = −2 oppure x = −1", [-3, -2, -1], true, { q: "Risolvi l’equazione x³ + 6x² + 11x + 6 = 0.", sol: "Soluzioni: −3; −2; −1." }],
  ["it", "set", "x = −3 e x = −2 e x = −1", [-3, -2, -1], true, { q: "Risolvi l’equazione x³ + 6x² + 11x + 6 = 0.", sol: "Soluzioni: −3; −2; −1." }],
  ["it", "set", "−3 e −2", [-3, -2, -1], false, { q: "Risolvi l’equazione x³ + 6x² + 11x + 6 = 0.", sol: "Soluzioni: −3; −2; −1." }],
  ["it", "set", "−3 e −2 e 1", [-3, -2, -1], false, { q: "Risolvi l’equazione x³ + 6x² + 11x + 6 = 0.", sol: "Soluzioni: −3; −2; −1." }],
  ["it", "set", "−3 e −2 e −1 e 0", [-3, -2, -1], false, { q: "Risolvi l’equazione x³ + 6x² + 11x + 6 = 0.", sol: "Soluzioni: −3; −2; −1." }],
  ["it", "set", "−3 e −2 e", [-3, -2, -1], false, { q: "Risolvi l’equazione x³ + 6x² + 11x + 6 = 0.", sol: "Soluzioni: −3; −2; −1." }],
  ["it", "set", "−3 e e −2 e −1", [-3, -2, -1], false, { q: "Risolvi l’equazione x³ + 6x² + 11x + 6 = 0.", sol: "Soluzioni: −3; −2; −1." }],
  ["it", "set", "{2; −4; −1}", [2, -4, -1], true, { q: "Risolvi l’equazione x³ + 3x² − 6x − 8 = 0.", sol: "Soluzioni: −4; −1; 2." }],
  ["it", "set", "S = {2; −4; −1}", [2, -4, -1], true, { q: "Risolvi l’equazione x³ + 3x² − 6x − 8 = 0.", sol: "Soluzioni: −4; −1; 2." }],
  ["it", "set", "{2, −4, −1}", [2, -4, -1], true, { q: "Risolvi l’equazione x³ + 3x² − 6x − 8 = 0.", sol: "Soluzioni: −4; −1; 2." }],
  ["it", "set", "{2; −4}", [2, -4, -1], false, { q: "Risolvi l’equazione x³ + 3x² − 6x − 8 = 0.", sol: "Soluzioni: −4; −1; 2." }],
  ["it", "set", "1, 2 e", [1, 2], false],
  ["it", "set", "1, 2, 4 e 8", [1, 2, 4], false],
  ["it", "expr", "e^x", "e^x", true], ["it", "num", "3 e 4", 3, false], 
  // it: «oppure», «o», «∨» e «±» (solo set)
  ["it", "set", "x = 0 oppure x = −5", [0, -5], true, { q: "Risolvi: x² + 5x = 0", sol: "x (x + 5) = 0 → x = 0; x = −5" }],
  ["it", "set", "0 oppure −5", [0, -5], true, { q: "Risolvi: x² + 5x = 0", sol: "x (x + 5) = 0 → x = 0; x = −5" }],
  ["it", "set", "x = 0 o x = −5", [0, -5], true, { q: "Risolvi: x² + 5x = 0", sol: "x (x + 5) = 0 → x = 0; x = −5" }],
  ["it", "set", "x = 0 ∨ x = −5", [0, -5], true, { q: "Risolvi: x² + 5x = 0", sol: "x (x + 5) = 0 → x = 0; x = −5" }],
  ["it", "set", "x=0∨x=-5", [0, -5], true, { q: "Risolvi: x² + 5x = 0", sol: "x (x + 5) = 0 → x = 0; x = −5" }],
  ["it", "set", "x₁ = 0 oppure x₂ = −5", [0, -5], true, { q: "Risolvi: x² + 5x = 0", sol: "x (x + 5) = 0 → x = 0; x = −5" }],
  ["it", "set", "x = 0 e x = −5", [0, -5], true, { q: "Risolvi: x² + 5x = 0", sol: "x (x + 5) = 0 → x = 0; x = −5" }],
  ["it", "set", "−5 o 0", [0, -5], true, { q: "Risolvi: x² + 5x = 0", sol: "x (x + 5) = 0 → x = 0; x = −5" }],
  ["it", "set", "x = 0; x = −5", [0, -5], true, { q: "Risolvi: x² + 5x = 0", sol: "x (x + 5) = 0 → x = 0; x = −5" }],
  ["it", "set", "x = 0", [0, -5], false, { q: "Risolvi: x² + 5x = 0", sol: "x (x + 5) = 0 → x = 0; x = −5" }],
  ["it", "set", "−5", [0, -5], false, { q: "Risolvi: x² + 5x = 0", sol: "x (x + 5) = 0 → x = 0; x = −5" }],
  ["it", "set", "x = 0 oppure x = 5", [0, -5], false, { q: "Risolvi: x² + 5x = 0", sol: "x (x + 5) = 0 → x = 0; x = −5" }],
  ["it", "set", "o −5", [0, -5], false, { q: "Risolvi: x² + 5x = 0", sol: "x (x + 5) = 0 → x = 0; x = −5" }],
  ["it", "set", "o oppure −5", [0, -5], false, { q: "Risolvi: x² + 5x = 0", sol: "x (x + 5) = 0 → x = 0; x = −5" }],
  ["it", "set", "0 oppure", [0, -5], false, { q: "Risolvi: x² + 5x = 0", sol: "x (x + 5) = 0 → x = 0; x = −5" }],
  ["it", "set", "x = o; x = −5", [0, -5], false, { q: "Risolvi: x² + 5x = 0", sol: "x (x + 5) = 0 → x = 0; x = −5" }],
  ["it", "set", "x = 0 oppure t = −5", [0, -5], false, { q: "Risolvi: x² + 5x = 0", sol: "x (x + 5) = 0 → x = 0; x = −5" }],
  ["it", "set", "0 oppure −5 oppure 1", [0, -5], false, { q: "Risolvi: x² + 5x = 0", sol: "x (x + 5) = 0 → x = 0; x = −5" }],
  ["it", "set", "1 o 2 o 3", [1, 2, 3], true, { q: "Risolvi: x² + 5x = 0", sol: "x (x + 5) = 0 → x = 0; x = −5" }],
  ["it", "set", "±4", [4, -4], true, { q: "Risolvi: x² = 16", sol: "x = <b>±4</b>" }],
  ["it", "set", "x = ±4", [4, -4], true, { q: "Risolvi: x² = 16", sol: "x = <b>±4</b>" }],
  ["it", "set", "x = ± 4", [4, -4], true, { q: "Risolvi: x² = 16", sol: "x = <b>±4</b>" }],
  ["it", "set", "+-4", [4, -4], true, { q: "Risolvi: x² = 16", sol: "x = <b>±4</b>" }],
  ["it", "set", "+/−4", [4, -4], true, { q: "Risolvi: x² = 16", sol: "x = <b>±4</b>" }],
  ["it", "set", "x = 4 o x = −4", [4, -4], true, { q: "Risolvi: x² = 16", sol: "x = <b>±4</b>" }],
  ["it", "set", "4", [4, -4], false, { q: "Risolvi: x² = 16", sol: "x = <b>±4</b>" }],
  ["it", "set", "±5", [4, -4], false, { q: "Risolvi: x² = 16", sol: "x = <b>±4</b>" }],
  ["it", "set", "±4", [4], false, { q: "Risolvi: x² = 16", sol: "x = <b>±4</b>" }],
  ["it", "set", "±4", [4, -4, 0], false, { q: "Risolvi: x² = 16", sol: "x = <b>±4</b>" }],
  ["it", "set", "0 oppure ±4", [4, -4, 0], true, { q: "Risolvi: x² = 16", sol: "x = <b>±4</b>" }],
  ["it", "set", "±1; ±4", [1, -1, 4, -4], true, { q: "Risolvi: x² = 16", sol: "x = <b>±4</b>" }],
  ["it", "set", "±1 e ±4", [1, -1, 4, -4], true, { q: "Risolvi: x² = 16", sol: "x = <b>±4</b>" }],
  ["it", "set", "±4 oppure", [4, -4], false, { q: "Risolvi: x² = 16", sol: "x = <b>±4</b>" }],
  ["it", "set", "3 ± 2", [3, 2, -2], false, { q: "Risolvi: x² = 16", sol: "x = <b>±4</b>" }],
  ["it", "set", "3 ± 2", [5, 1], false, { q: "Risolvi: x² = 16", sol: "x = <b>±4</b>" }],
  ["it", "set", "±±4", [4, -4], false, { q: "Risolvi: x² = 16", sol: "x = <b>±4</b>" }],
  ["it", "set", "±1/2", [0.5, -0.5], true, { q: "Risolvi: x² = 16", sol: "x = <b>±4</b>" }],
  ["it", "set", "±0,5", [0, 5], false, { q: "Risolvi: x² = 16", sol: "x = <b>±4</b>" }],
  ["it", "set", "±0,5", [0.5, -0.5], true, { sep: ";", q: "Risolvi in x", sol: "x = 0,5; x = −2" }],
  ["it", "set", "0,5 oppure −2", [0.5, -2], true, { sep: ";", q: "Risolvi in x", sol: "x = 0,5; x = −2" }],
  ["it", "set", "x = 0,5 o x = −2", [0.5, -2], true, { sep: ";", q: "Risolvi in x", sol: "x = 0,5; x = −2" }],
  ["it", "set", "0 oppure ±1,5", [0, 1.5, -1.5], true, { sep: ";", q: "Risolvi in x", sol: "x = 0,5; x = −2" }],
  ["it", "num", "±4", 4, false], ["it", "int", "±4", 4, false], ["it", "int", "4 o 5", 4, false], ["it", "int", "0 oppure −5", 0, false],
  ["es", "set", "0 o −5", [0, -5], false], ["es", "set", "±4", [4, -4], false],
  // it: «S = {…}», «x₁ = x₂», unidades en las listas y «x = …» si el enunciado pide x
  ["it", "set", "S = {6; −6}", [6, -6], true, { q: "Risolvi l’equazione x² − 36 = 0.", sol: "x = ±√36 = ±6. Soluzioni: 6 e −6." }],
  ["it", "set", "S={6;-6}", [6, -6], true, { q: "Risolvi l’equazione x² − 36 = 0.", sol: "x = ±√36 = ±6. Soluzioni: 6 e −6." }],
  ["it", "set", "{6; −6}", [6, -6], true, { q: "Risolvi l’equazione x² − 36 = 0.", sol: "x = ±√36 = ±6. Soluzioni: 6 e −6." }],
  ["it", "set", "{−6, 6}", [6, -6], true, { q: "Risolvi l’equazione x² − 36 = 0.", sol: "x = ±√36 = ±6. Soluzioni: 6 e −6." }],
  ["it", "set", "{x = 6; x = −6}", [6, -6], true, { q: "Risolvi l’equazione x² − 36 = 0.", sol: "x = ±√36 = ±6. Soluzioni: 6 e −6." }],
  ["it", "set", "{6 e −6}", [6, -6], true, { q: "Risolvi l’equazione x² − 36 = 0.", sol: "x = ±√36 = ±6. Soluzioni: 6 e −6." }],
  ["it", "set", "{±6}", [6, -6], true, { q: "Risolvi l’equazione x² − 36 = 0.", sol: "x = ±√36 = ±6. Soluzioni: 6 e −6." }],
  ["it", "set", "S = {6}", [6, -6], false, { q: "Risolvi l’equazione x² − 36 = 0.", sol: "x = ±√36 = ±6. Soluzioni: 6 e −6." }],
  ["it", "set", "{6; −5}", [6, -6], false, { q: "Risolvi l’equazione x² − 36 = 0.", sol: "x = ±√36 = ±6. Soluzioni: 6 e −6." }],
  ["it", "set", "{6; −6; 0}", [6, -6], false, { q: "Risolvi l’equazione x² − 36 = 0.", sol: "x = ±√36 = ±6. Soluzioni: 6 e −6." }],
  ["it", "set", "{}", [6, -6], false, { q: "Risolvi l’equazione x² − 36 = 0.", sol: "x = ±√36 = ±6. Soluzioni: 6 e −6." }],
  ["it", "set", "{6; −6", [6, -6], false, { q: "Risolvi l’equazione x² − 36 = 0.", sol: "x = ±√36 = ±6. Soluzioni: 6 e −6." }],
  ["it", "set", "T = {6; −6}", [6, -6], false, { q: "Risolvi l’equazione x² − 36 = 0.", sol: "x = ±√36 = ±6. Soluzioni: 6 e −6." }],
  ["it", "set", "x₁ = x₂ = 6", [6, -6], false, { q: "Risolvi l’equazione x² − 36 = 0.", sol: "x = ±√36 = ±6. Soluzioni: 6 e −6." }],
  ["it", "set", "6 m e −6 m", [6, -6], false, { q: "Risolvi l’equazione x² − 36 = 0.", sol: "x = ±√36 = ±6. Soluzioni: 6 e −6." }],
  ["it", "set", "x₁ = 6 x₂ = −6", [6, -6], true, { q: "Risolvi l’equazione x² − 36 = 0.", sol: "x = ±√36 = ±6. Soluzioni: 6 e −6." }],
  ["it", "set", "x₁ = x₂ = −3", [-3], true, { q: "Risolvi l’equazione x² + 6x + 9 = 0.", sol: "(x + 3)² = 0: x = −3 (doppia)." }],
  ["it", "set", "x1 = x2 = -3", [-3], true, { q: "Risolvi l’equazione x² + 6x + 9 = 0.", sol: "(x + 3)² = 0: x = −3 (doppia)." }],
  ["it", "set", "x1=x2=-3", [-3], true, { q: "Risolvi l’equazione x² + 6x + 9 = 0.", sol: "(x + 3)² = 0: x = −3 (doppia)." }],
  ["it", "set", "S = {−3}", [-3], true, { q: "Risolvi l’equazione x² + 6x + 9 = 0.", sol: "(x + 3)² = 0: x = −3 (doppia)." }],
  ["it", "set", "x₁ = x₂ = 3", [-3], false, { q: "Risolvi l’equazione x² + 6x + 9 = 0.", sol: "(x + 3)² = 0: x = −3 (doppia)." }],
  ["it", "set", "t₁ = t₂ = −3", [-3], false, { q: "Risolvi l’equazione x² + 6x + 9 = 0.", sol: "(x + 3)² = 0: x = −3 (doppia)." }],
  ["it", "set", "x₁ = y₂ = −3", [-3], false, { q: "Risolvi l’equazione x² + 6x + 9 = 0.", sol: "(x + 3)² = 0: x = −3 (doppia)." }],
  ["it", "set", "x₁ = x₂ = −3; 4", [-3], false, { q: "Risolvi l’equazione x² + 6x + 9 = 0.", sol: "(x + 3)² = 0: x = −3 (doppia)." }],
  ["it", "set", "3 s e 5 s", [3, 5], true, { q: "h = 40t − 5t² (h in metri, t in secondi). In quali istanti si trova a 75 m di altezza?", sol: "t = <b>3 s</b> (in salita) e t = <b>5 s</b> (in discesa). Vanno bene tutte e due." }],
  ["it", "set", "3 s; 5 s", [3, 5], true, { q: "h = 40t − 5t² (h in metri, t in secondi). In quali istanti si trova a 75 m di altezza?", sol: "t = <b>3 s</b> (in salita) e t = <b>5 s</b> (in discesa). Vanno bene tutte e due." }],
  ["it", "set", "3 e 5 s", [3, 5], true, { q: "h = 40t − 5t² (h in metri, t in secondi). In quali istanti si trova a 75 m di altezza?", sol: "t = <b>3 s</b> (in salita) e t = <b>5 s</b> (in discesa). Vanno bene tutte e due." }],
  ["it", "set", "5 secondi e 3 secondi", [3, 5], true, { q: "h = 40t − 5t² (h in metri, t in secondi). In quali istanti si trova a 75 m di altezza?", sol: "t = <b>3 s</b> (in salita) e t = <b>5 s</b> (in discesa). Vanno bene tutte e due." }],
  ["it", "set", "t = 3 s e t = 5 s", [3, 5], true, { q: "h = 40t − 5t² (h in metri, t in secondi). In quali istanti si trova a 75 m di altezza?", sol: "t = <b>3 s</b> (in salita) e t = <b>5 s</b> (in discesa). Vanno bene tutte e due." }],
  ["it", "set", "t = 3 s oppure t = 5 s", [3, 5], true, { q: "h = 40t − 5t² (h in metri, t in secondi). In quali istanti si trova a 75 m di altezza?", sol: "t = <b>3 s</b> (in salita) e t = <b>5 s</b> (in discesa). Vanno bene tutte e due." }],
  ["it", "set", "3 s o 5 s", [3, 5], true, { q: "h = 40t − 5t² (h in metri, t in secondi). In quali istanti si trova a 75 m di altezza?", sol: "t = <b>3 s</b> (in salita) e t = <b>5 s</b> (in discesa). Vanno bene tutte e due." }],
  ["it", "set", "{3 s; 5 s}", [3, 5], true, { q: "h = 40t − 5t² (h in metri, t in secondi). In quali istanti si trova a 75 m di altezza?", sol: "t = <b>3 s</b> (in salita) e t = <b>5 s</b> (in discesa). Vanno bene tutte e due." }],
  ["it", "set", "3 s", [3, 5], false, { q: "h = 40t − 5t² (h in metri, t in secondi). In quali istanti si trova a 75 m di altezza?", sol: "t = <b>3 s</b> (in salita) e t = <b>5 s</b> (in discesa). Vanno bene tutte e due." }],
  ["it", "set", "3 s e 6 s", [3, 5], false, { q: "h = 40t − 5t² (h in metri, t in secondi). In quali istanti si trova a 75 m di altezza?", sol: "t = <b>3 s</b> (in salita) e t = <b>5 s</b> (in discesa). Vanno bene tutte e due." }],
  ["it", "set", "3 s e 5 s e 7 s", [3, 5], false, { q: "h = 40t − 5t² (h in metri, t in secondi). In quali istanti si trova a 75 m di altezza?", sol: "t = <b>3 s</b> (in salita) e t = <b>5 s</b> (in discesa). Vanno bene tutte e due." }],
  ["it", "set", "3 s; 5 s; 7 s", [3, 5], false, { q: "h = 40t − 5t² (h in metri, t in secondi). In quali istanti si trova a 75 m di altezza?", sol: "t = <b>3 s</b> (in salita) e t = <b>5 s</b> (in discesa). Vanno bene tutte e due." }],
  ["it", "set", "3 m e 5 m", [3, 5], false, { q: "h = 40t − 5t² (h in metri, t in secondi). In quali istanti si trova a 75 m di altezza?", sol: "t = <b>3 s</b> (in salita) e t = <b>5 s</b> (in discesa). Vanno bene tutte e due." }],
  ["it", "set", "3 min e 5 min", [3, 5], false, { q: "h = 40t − 5t² (h in metri, t in secondi). In quali istanti si trova a 75 m di altezza?", sol: "t = <b>3 s</b> (in salita) e t = <b>5 s</b> (in discesa). Vanno bene tutte e due." }],
  ["it", "set", "3 s e 5 m", [3, 5], false, { q: "h = 40t − 5t² (h in metri, t in secondi). In quali istanti si trova a 75 m di altezza?", sol: "t = <b>3 s</b> (in salita) e t = <b>5 s</b> (in discesa). Vanno bene tutte e due." }],
  ["it", "set", "14 m e 15 m", [14, 15], true, { q: "Un rettangolo ha l’area di 210 m². Quanto misurano i suoi lati?", sol: "x = 14 oppure x = 15. I lati misurano 14 m e 15 m." }],
  ["it", "set", "14 metri e 15 metri", [14, 15], true, { q: "Un rettangolo ha l’area di 210 m². Quanto misurano i suoi lati?", sol: "x = 14 oppure x = 15. I lati misurano 14 m e 15 m." }],
  ["it", "set", "14 m² e 15 m²", [14, 15], false, { q: "Un rettangolo ha l’area di 210 m². Quanto misurano i suoi lati?", sol: "x = 14 oppure x = 15. I lati misurano 14 m e 15 m." }],
  ["it", "set", "14 cm e 15 cm", [14, 15], false, { q: "Un rettangolo ha l’area di 210 m². Quanto misurano i suoi lati?", sol: "x = 14 oppure x = 15. I lati misurano 14 m e 15 m." }],
  ["it", "set", "14 m", [14, 15], false, { q: "Un rettangolo ha l’area di 210 m². Quanto misurano i suoi lati?", sol: "x = 14 oppure x = 15. I lati misurano 14 m e 15 m." }],
  ["it", "int", "x = 252", 252, true, { q: "Porta il fattore dentro il segno di radice: 6√7 = √x. Quanto vale x?", sol: "6√7 = √(6² · 7) = √<b>252</b>." }],
  ["it", "int", "x=252", 252, true, { q: "Porta il fattore dentro il segno di radice: 6√7 = √x. Quanto vale x?", sol: "6√7 = √(6² · 7) = √<b>252</b>." }],
  ["it", "int", "y = 252", 252, false, { q: "Porta il fattore dentro il segno di radice: 6√7 = √x. Quanto vale x?", sol: "6√7 = √(6² · 7) = √<b>252</b>." }],
  ["it", "int", "x = 42", 252, false, { q: "Porta il fattore dentro il segno di radice: 6√7 = √x. Quanto vale x?", sol: "6√7 = √(6² · 7) = √<b>252</b>." }],
  ["it", "int", "x = −6", -6, true, { q: "Risolvi 6x − 12 ≥ −48. Qual è il più piccolo numero intero che soddisfa la disequazione?", sol: "Soluzione: x ≥ −6. L’intero più piccolo è <b>−6</b>." }],
  ["it", "int", "x = −5", -6, false, { q: "Risolvi 6x − 12 ≥ −48. Qual è il più piccolo numero intero che soddisfa la disequazione?", sol: "Soluzione: x ≥ −6. L’intero più piccolo è <b>−6</b>." }],
  ["it", "int", "n = −6", -6, false, { q: "Risolvi 6x − 12 ≥ −48. Qual è il più piccolo numero intero che soddisfa la disequazione?", sol: "Soluzione: x ≥ −6. L’intero più piccolo è <b>−6</b>." }],
  ["it", "int", "x = 37", 37, false, { q: "Affittare una sala costa 150 € più 10 € per ogni invitato. Quanti invitati ci possono essere al massimo?", sol: "x ≤ 37: al massimo <b>37</b>." }],
  ["es", "set", "{6; −6}", [6, -6], false], ["es", "set", "3 s; 5 s", [3, 5], false],
  // it: notación científica, «= 6» y «F = 20 N», múltiplos de la unidad pedida, «10%» en probabilidad, «f′(x) = …», «3 cos 3x»
  ...[["8,36 · 10⁴", true], ["8,36·10^4", true], ["8,36 x 10^4", true], ["8,36 × 10⁴", true], ["8,36e4", true], ["8.36e4", true], ["8,36 · 10⁴ J", true], ["8,36e4 J", true], ["83,6 kJ", true], ["0,0836 MJ", true], ["83,6 kilojoule", true],
    ["Q = 83.600 J", true], ["Q = 83,6 kJ", true], ["= 83.600", true], ["83,6 · 10³ J", true], ["836·10^2", true], ["8,36·10^(4)", true],
    ["8,36 · 10³", false], ["8,36 · 10⁵", false], ["8,36 · 10⁻⁴", false], ["−8,36 · 10⁴", false], ["8,26 · 10⁴", false], ["8,36 · 10⁴ kJ", false], ["8,36 · 10⁴ N", false], ["83,6", false], ["83,6 J", false], ["83.600 kJ", false], ["83,6 MJ", false],
    ["836 kJ", false], ["8,36 kJ", false], ["83,6 kN", false], ["F = 83.600 J", false], ["m = 83.600", false], ["−83,6 kJ", false], ["85 kJ", false]]
    .map(([v, ok]) => ["it", "num", v, 83600, ok, { tol: 836, q: "Quanto calore (J) serve per scaldare 1 kg di acqua da 20 °C a 40 °C? (c = 4180 J/(kg·°C))", sol: "Q = m · c · ΔT = 1 · 4180 · 20 = 83.600 J" }]),
  ...[["1,2·10^-3", true], ["1,2·10⁻³", true], ["1,2 · 10^−3 A", true], ["1,2e-3", true], ["1,2 mA", true], ["1200 μA", true], ["1,2·10^3", false], ["1,2·10^-2", false], ["1,2 A", false], ["12 mA", false], ["1200 mA", false], ["0,0012 mA", false], ["I = 0,0012 A", true], ["V = 0,0012", false]]
    .map(([v, ok]) => ["it", "num", v, 0.0012, ok, { tol: 0.000012, q: "Quale intensità di corrente (A) attraversa la resistenza?", sol: "I = V/R = 0,0012 A" }]),
  ...[["F = 20 N", true], ["F = 20", true], ["= 20", true], ["= 20 N", true], ["0,02 kN", true], ["m = 20", false], ["a = 20 N", false], ["f = 20", false], ["= 200", false], ["= −20", false], ["20 kN", false], ["2 kN", false], ["20 J", false]]
    .map(([v, ok]) => ["it", "num", v, 20, ok, { tol: 0.2, q: "Quale forza (N) dà a un corpo di 4 kg un’accelerazione di 5 m/s²?", sol: "F = m · a = 4 · 5 = 20 N" }]),
  ...[["72 km/h", true], ["v = 72 km/h", true], ["20 km/h", false], ["5,56 m/s", false], ["72 m/s", false], ["72", false], ["1200 m/min", true], ["v = 20", true], ["t = 20", false]]
    .map(([v, ok]) => ["it", "num", v, 20, ok, { tol: 0.2, q: "Con quale velocità (m/s) arriva al suolo?", sol: "v = √(2gh) = 20 m/s" }]),
  ...[["0,225 m", true], ["225 mm", true], ["2,25 m", false], ["22,5 m", false], ["0,225 cm", false], ["q = 22,5", true], ["p = 22,5", false]]
    .map(([v, ok]) => ["it", "num", v, 22.5, ok, { tol: 0.225, q: "A quale distanza q (cm) dallo specchio si forma l’immagine?", sol: "1/q = 1/f − 1/p, quindi q = 22,5 cm" }]),
  // el ejercicio es cambiar de unidad o pide una concreta: se sigue exigiendo
  ["it", "num", "72 km/h", 20, false, { tol: 0.1, q: "Esprimi 72 km/h in m/s.", sol: "72 : 3,6 = 20 m/s" }], ["it", "num", "2·10^1 m/s", 20, true, { tol: 0.1, q: "Esprimi 72 km/h in m/s.", sol: "72 : 3,6 = 20 m/s" }],
  ["it", "num", "20 mA", 0.02, false, { tol: 0.0001, q: "Un circuito è percorso da 20 mA. Quale corrente (A) è?", sol: "20 mA = 0,02 A" }], ["it", "num", "800 mV", 0.8, false, { tol: 0.004, q: "Quale tensione, in volt, serve?", sol: "V = R · I = 0,8 V" }],
  ["it", "num", "0,03 kg", 30, false, { tol: 0.1, q: "Quanti grammi di sale ci sono?", sol: "30 g" }], ["it", "num", "0,0667 μN", 66.7, false, { tol: 0.6, q: "Scrivi il risultato in nN (1 nN = 10⁻⁹ N).", sol: "F = 66,7 nN" }],
  ["it", "num", "26,52·10^6 m/s", 26.52, true, { tol: 0.2, q: "Quale velocità ha? Esprimi il risultato in unità di 10⁶ m/s.", sol: "v = 26,52 · 10⁶ m/s" }], ["it", "num", "26,52·10^5 m/s", 26.52, false, { tol: 0.2, q: "Quale velocità ha? Esprimi il risultato in unità di 10⁶ m/s.", sol: "v = 26,52 · 10⁶ m/s" }],
  ["it", "num", "3 mJ", 0, false, { tol: 0.011, q: "Quale lavoro compie la forza normale (J)?", sol: "L = 0 J" }], ["it", "num", "0 kJ", 0, true, { tol: 0.011, q: "Quale lavoro compie la forza normale (J)?", sol: "L = 0 J" }],
  // la unidad de los datos no es la de la respuesta
  ...[["3 kJ/mol", false], ["3 elettroni", true], ["3", true], ["= 3", true], ["5", false]].map(([v, ok]) => ["it", "int", v, 3, ok, { q: "Un elemento ha queste energie di ionizzazione successive (kJ/mol): 578; 1817; 2745; 11.577. Quanti elettroni di valenza ha?", sol: "L’elemento ha 3 elettroni di valenza.", unit: ["elettroni", "elettroni di valenza"] }]),
  ...[["pH = 6,90", true], ["ph = 6,9", true], ["pOH = 6,90", false], ["pH = 7,90", false]].map(([v, ok]) => ["it", "num", v, 6.9, ok, { tol: 0.02, q: "Quale pH ha una soluzione tampone con 0,1 mol/L di acido e 0,2 mol/L del suo sale?", sol: "pKa + log(0,2/0,1) ≈ 6,90" }]),
  // matemáticas
  ...[["10%", true], ["10 %", true], ["P = 0,1", true], ["p = 0,1", true], ["1%", false], ["0,1%", false], ["11%", false], ["100%", false], ["A = 0,1", false]].map(([v, ok]) => ["it", "num", v, 0.1, ok, { tol: 0.0006, q: "Si estrae una pallina. Qual è la probabilità che sia rossa?", sol: "2/20 = 0,1" }]),
  ["it", "num", "10%", 0.1, false, { tol: 0.0006, q: "Qual è la probabilità che sia rossa? (In forma decimale.)", sol: "0,1" }], ["it", "num", "10%", 0.1, false, { tol: 0.0006, q: "Quanto vale la media?", sol: "0,1" }],
  ["it", "frac", "25%", [1, 4], true, { q: "Qual è la probabilità di ottenere due teste?", sol: "1/4" }], ["it", "frac", "20%", [1, 4], false, { q: "Qual è la probabilità di ottenere due teste?", sol: "1/4" }],
  ["it", "frac", "A = 9/4", [9, 4], true, { q: "Calcola l’area della regione.", sol: "9/4" }], ["it", "frac", "P = 9/4", [9, 4], false, { q: "Calcola l’area della regione.", sol: "9/4" }], ["it", "frac", "A = 4/9", [9, 4], false, { q: "Calcola l’area della regione.", sol: "9/4" }],
  ["it", "num", "m = 2", 2, true, { tol: 0, q: "Qual è il coefficiente angolare della retta?", sol: "2" }], ["it", "num", "q = 2", 2, false, { tol: 0, q: "Qual è il coefficiente angolare della retta?", sol: "2" }], ["it", "num", "y = 1,5", 1.5, true, { label: "y" }], ["it", "num", "x = 1,5", 1.5, false, { label: "y" }],
  ...[["f′(x) = 3cos(3x)", true], ["f'(x) = 3 cos 3x", true], ["y′ = 3 cos 3x", true], ["3 cos 3x", true], ["3cos3x", true], ["3 cos(3x)", true], ["g′(x) = 3 cos 3x", false], ["F(x) = 3 cos 3x", false], ["cos 3x", false], ["3 cos x", false], ["3 sin 3x", false], ["−3 cos 3x", false], ["3 cos 3x²", false]]
    .map(([v, ok]) => ["it", "expr", v, "3*cos(3*x)", ok, { q: "Deriva la funzione f(x) = sin(3x)." }]),
  ...[["α = 3π/2", true], ["α = 3π/2 rad", true], ["= 3π/2", true], ["f(x) = 3π", false], ["f′(x) = 3π/2", false], ["α = 2π/3", false]].map(([v, ok]) => ["it", "expr", v, "3*pi/2", ok, { q: "Esprimi 270° in radianti (in funzione di π).", sol: "270 · π/180 = 3π/2 rad" }]),
  ["it", "num", "A = 2", 2, false, { label: "A ciascuno", q: "Distribuiamo 7 adesivi tra 3 amici." }], ["it", "num", "Em = 2", 2, true, { label: "Em iniziale (J)", q: "" }], ["it", "num", "P = 3,4", 3.4, false, { tol: 0.01, q: "Calcola la distanza del punto P(3; 2) dalla retta r." }],
  ["it", "num", "V = 4", 4, true, { label: "Volume (L)", q: "" }], ["it", "num", "m = 4", 4, false, { label: "Volume (L)", q: "" }], ["it", "num", "0,004 kL", 4, true, { tol: 0.04, label: "Volume (L)", q: "" }],
  ["es", "num", "8,36 · 10⁴", 83600, false, { tol: 836, q: "¿Qué calor (J) hace falta?", sol: "Q = 83 600 J" }], ["es", "num", "83,6 kJ", 83600, false, { tol: 836, q: "¿Qué calor (J) hace falta?", sol: "Q = 83 600 J" }], ["es", "num", "= 6", 6, false, { tol: 0 }],
  ["it", "set", "1; 2; 4", [1, 2, 4], true], ["it", "set", "1, 2, 4", [1, 2, 4], true], ["it", "set", "0,5; 2; −3", [0.5, 2, -3], true, { sep: ";" }], ["it", "set", "12.500; 3", [12500, 3], true],
  ["it", "frac", "12.500/1.000", [12500, 1000], true], ["it", "frac", "3/4", [3, 4], true], ["it", "factors", "2^3 · 5", 40, true], ["it", "factors", "2^3 5", 40, true], ["it", "factors", "2^3 × 5", 40, true], ["it", "factors", "2³·5", 40, true],
  ["it", "expr", "3x^2 − 2,5x", "3*x^2-2.5*x", true], ["it", "expr", "3x^2 − 2.5x", "3*x^2-2.5*x", true], ["it", "expr", "12.500x", "12500*x", true], ["it", "expr", "sin(2x)", "sen(2x)", true], ["it", "expr", "sen(2x)", "sen(2x)", true], ["it", "expr", "tg(x)", "tan(x)", true],
  // it: texto con o sin tilde o apóstrofo, y las dos grafías de los números
  ["it", "text", "perche'", "perché", true], ["it", "text", "perchè", "perché", true], ["it", "text", "metà", "meta'", true], ["it", "text", "e'", "è", true], ["it", "text", "un po'", "un po’", true], ["it", "text", "un pò", "un po’", true], ["it", "text", "l'area", "l’area", true], ["it", "text", "l' area", "l’area", true],
  ["it", "text", "ventitre", "ventitré", true], ["it", "text", "centuno", "centouno", true], ["it", "text", "centootto", "centotto", true], ["it", "text", "ventunmila", "ventunomila", true], ["it", "text", "sessanta", "settanta", false], ["it", "text", "Quarantadue.", "quarantadue", true],
  // it: dinero y unidades con su nombre
  ["it", "num", "2,50 €", 2.5, true], ["it", "num", "2,50 euro", 2.5, true], ["it", "num", "€ 2,50", 2.5, true], ["it", "num", "12.500 euro", 12500, true],
  ...["46 centesimi", "46 cent", "46 c"].map(x => ["it", "int", x, 46, true, { q: "", sol: "<b>46\u00a0centesimi</b>" }]), ["it", "int", "50 centesimi", 50, false, { q: "", sol: "<b>50\u00a0€</b>" }], ["it", "int", "1 centesimo", 1, true, { q: "", sol: "<b>1\u00a0centesimo</b>" }],
  ...[["9,81 metri al secondo quadrato", 9.81, "m/s²"], ["9,81 metri al secondo al quadrato", 9.81, "m/s²"], ["9,81 metri per secondo quadrato", 9.81, "m/s²"], ["9,81 m/s alla seconda", 9.81, "m/s²"], ["12,5 metri quadrati", 12.5, "m²"], ["12,5 metri quadri", 12.5, "m²"], ["1 metro quadrato", 1, "m²"], ["12,5 mq", 12.5, "mq"],
    ["12,5 cm al quadrato", 12.5, "cm²"], ["12,5 centimetri cubi", 12.5, "cm³"], ["12.500 metri cubi", 12500, "m³"], ["90 chilometri orari", 90, "km/h"], ["90 chilometri all’ora", 90, "km/h"], ["90 chilometri all'ora", 90, "km/h"], ["90 km orari", 90, "km/h"], ["90 km/h", 90, "km/h"],
    ["25 per cento", 25, "%"], ["25%", 25, "%"], ["25 percento", 25, "%"], ["20 gradi Celsius", 20, "°C"], ["20 gradi centigradi", 20, "°C"], ["20 gradi", 20, "°C"], ["45 gradi", 45, "°"], ["3 ore", 3, "h"], ["1 ora", 1, "h"], ["20 minuti", 20, "min"], ["20 secondi", 20, "s"], ["5 chilogrammi", 5, "kg"], ["5 chili", 5, "kg"], ["1 chilo", 1, "kg"],
    ["1000 chilogrammi al metro cubo", 1000, "kg/m³"], ["1000 chilogrammi per metro cubo", 1000, "kg/m³"], ["6 newton per metro", 6, "N·m"], ["6 newtonmetri", 6, "N·m"], ["2 kilowattora", 2, "kWh"], ["4 moli per litro", 4, "mol/L"], ["230 volt", 230, "V"], ["3 volte", 3, "volte"], ["2 litri", 2, "L"], ["7 giorni", 7, "giorni"], ["1 giorno", 1, "giorno"],
    ["7 mele", 7, "mele"], ["1 mela", 1, "mela"], ["7 uova", 7, "uova"], ["3 mol⁻¹", 3, "mol⁻¹"]].map(([input, ans, u]) => ["it", "num", input, ans, true, { q: "", sol: `<b>${String(ans).replace(".", ",")}\u00a0${u}</b>` }]),
  ["it", "num", "12,5 metri quadrati", 12.5, false, { q: "", sol: "<b>12,5\u00a0m</b>" }], ["it", "num", "12,5 metri", 12.5, false, { q: "", sol: "<b>12,5\u00a0cm</b>" }], ["it", "num", "5 kiloohm", 5, false, { q: "", sol: "<b>5\u00a0kg</b>" }], ["it", "num", "3 volt", 3, false, { q: "", sol: "<b>3</b> volte" }],
  ["it", "int", "78 cm2", 78, true, { q: "Area (in cm²)", sol: "6 · 13 = <b>78</b>" }], ["it", "int", "78 centimetri quadrati", 78, true, { q: "Area (in cm²)", sol: "6 · 13 = <b>78</b>" }], ["it", "int", "5 m", 5, true, { q: "Lunghezza (in metri)", sol: "= <b>5</b>" }],
  // it: singular y plural del nombre, en la solución o en la pregunta
  ["it", "int", "5 piastrelle", 5, true, { q: "?", sol: "<b>5</b> piastrelle" }], ["it", "int", "5 piastrella", 5, true, { q: "?", sol: "<b>5</b> piastrelle" }], ["it", "int", "5 spigoli", 5, false, { q: "?", sol: "<b>5</b> piastrelle" }],
  ...[["uovo", "uova"], ["mela", "mele"], ["amico", "amici"], ["bosco", "boschi"], ["arancia", "arance"], ["ciliegia", "ciliegie"], ["dito", "dita"], ["paio", "paia"], ["zaino", "zaini"], ["problema", "problemi"], ["città", "città"], ["ananas", "ananas"], ["scatola di matite", "scatole di matite"], ["tartaruga", "tartarughe"], ["nuotatore", "nuotatori"]]
    .flatMap(([a, b]) => [["it", "int", `5 ${a}`, 5, true, { q: "", sol: `<b>5</b> ${b}` }], ["it", "int", `1 ${b}`, 1, true, { q: "", sol: `<b>1</b> ${a}` }], ["it", "int", `5 ${b}`, 5, true, { q: `Quante o quanti? Quanti ${b} ci sono?`, sol: "3 + 2 = <b>5</b>" }]]).filter(c => !/^Quante o/.test(c[5].q)),
  ...["uova", "mele", "amici", "boschi", "arance", "scatole di matite"].map(w => ["it", "int", `5 ${w}`, 5, true, { q: `Quanti ${w} ci sono?`, sol: "3 + 2 = <b>5</b>" }]),
  ["it", "int", "5 conigli", 5, true, { q: "Quanti conigli ci sono nella fattoria?", sol: "3 + 2 = <b>5</b>" }], ["it", "int", "6 conigli", 5, false, { q: "Quanti conigli ci sono nella fattoria?", sol: "3 + 2 = <b>5</b>" }], ["it", "int", "5 quaderni", 5, false, { q: "Quanti conigli ci sono nella fattoria?", sol: "3 + 2 = <b>5</b>" }], ["it", "int", "5 kg", 5, false, { q: "Quanti conigli ci sono nella fattoria?", sol: "3 + 2 = <b>5</b>" }],
  ["it", "int", "5 metri", 5, false, { q: "A quanti metri cubi corrispondono 32 litri?", sol: "3 + 2 = <b>5</b>" }], ["it", "int", "5 decine", 5, false, { q: "Quante decine di migliaia ci sono in 50.000?", sol: "3 + 2 = <b>5</b>" }], ["it", "int", "5 piene", 5, false, { q: "Quante scatole piene ci sono?", sol: "3 + 2 = <b>5</b>" }], ["it", "int", "5 scatole", 5, true, { q: "Quante scatole piene ci sono?", sol: "3 + 2 = <b>5</b>" }],
  ["it", "int", "70 cartoni", 70, false, { q: "Ci sono 7 cartoni con 10 uova ciascuno. Quante uova ci sono?", sol: "7 · 10 = <b>70</b>" }], ["it", "int", "9 rad", 9, false, { q: "A quanti rad/s gira la seconda?", sol: "10 − 1 = <b>9</b>" }], ["it", "int", "5 bambine", 5, false, { q: "Quanti bambini ci sono?", sol: "3 + 2 = <b>5</b>" }],
  // it: «x = 9», radianes y «1/s»
  ["it", "int", "x = 9", 9, true, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["it", "int", "y = 9", 9, false, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["it", "int", "2x = 9", 9, false, { q: "2x + 1 = 19", sol: "2x = 18; x = 18 : 2 = <b>9</b>" }], ["it", "int", "x = 100", 100, true, { q: "Trova x: log x = 2.", sol: "x = 10² = <b>100</b>" }], ["it", "int", "x = 2", 2, false, { q: "Quante soluzioni ha x² = 4?", sol: "x = 2 e x = −2: <b>2</b>" }],
  ["it", "num", "126 1/s", 126, true, { q: "k?", sol: "k = <b>126 s⁻¹</b>", tol: 0.5 }], ["it", "num", "126 1/s²", 126, false, { q: "k?", sol: "k = <b>126 s⁻¹</b>", tol: 0.5 }], ["it", "num", "40 1/2", 40.5, true],
  ["it", "expr", "5π/6 rad", "5*pi/6", true, { q: "rad", sol: "<b>5π/6 rad</b>" }], ["it", "expr", "5π/6 radianti", "5*pi/6", true, { q: "in radianti", sol: "<b>5π/6</b>" }], ["it", "expr", "5π/6 m", "5*pi/6", false, { q: "rad", sol: "<b>5π/6 rad</b>" }],
];
// Gramática rusa de i18n/ru.js (plural, words, decl, past) y H.per: [función, argumentos, resultado]
const RU_GRAM = [
  ["plural", [1, "яблоко", "яблока", "яблок"], "яблоко"], ["plural", [2, "яблоко", "яблока", "яблок"], "яблока"],
  ["plural", [5, "яблоко", "яблока", "яблок"], "яблок"], ["plural", [11, "яблоко", "яблока", "яблок"], "яблок"],
  ["plural", [14, "яблоко", "яблока", "яблок"], "яблок"], ["plural", [21, "яблоко", "яблока", "яблок"], "яблоко"],
  ["plural", [22, "яблоко", "яблока", "яблок"], "яблока"], ["plural", [111, "яблоко", "яблока", "яблок"], "яблок"],
  ["plural", [101, "яблоко", "яблока", "яблок"], "яблоко"], ["plural", [0, "яблоко", "яблока", "яблок"], "яблок"],
  ["plural", [-1, "градус", "градуса", "градусов"], "градус"], ["plural", ["2,5", "метр", "метра", "метров"], "метра"],
  ["plural", [0.5, "метр", "метра", "метров"], "метра"], ["plural", ["1/2", "яблоко", "яблока", "яблок"], "яблока"],
  ["plural", ["12 501", "рубль", "рубля", "рублей"], "рубль"], ["plural", ["<b>3</b>", "рубль", "рубля", "рублей"], "рубля"],
  ["qty", [10000, "рубль", "рубля", "рублей"], "10\u202f000 рублей"], ["qty", [2.5, "литр", "литра", "литров"], "2,5 литра"],
  ["words", [0], "ноль"], ["words", [21], "двадцать один"], ["words", [1000], "тысяча"], ["words", [2000], "две тысячи"],
  ["words", [21000], "двадцать одна тысяча"], ["words", [1234], "тысяча двести тридцать четыре"], ["words", [5000], "пять тысяч"],
  ["words", [1000000], "один миллион"], ["words", [2500000], "два миллиона пятьсот тысяч"], ["words", [312], "триста двенадцать"],
  ["words", [999999999], "девятьсот девяносто девять миллионов девятьсот девяносто девять тысяч девятьсот девяносто девять"],
  ["decl", ["Маша", "род"], "Маши"], ["decl", ["Маша", "дат"], "Маше"], ["decl", ["Маша", "вин"], "Машу"], ["decl", ["Маша", "твор"], "Машей"],
  ["decl", ["Ольга", "род"], "Ольги"], ["decl", ["Анна", "твор"], "Анной"], ["decl", ["Иван", "род"], "Ивана"], ["decl", ["Иван", "твор"], "Иваном"],
  ["decl", ["Андрей", "твор"], "Андреем"], ["decl", ["Дмитрий", "пред"], "Дмитрии"], ["decl", ["Игорь", "дат"], "Игорю"],
  ["decl", ["Мария", "дат"], "Марии"], ["decl", ["Мария", "твор"], "Марией"], ["decl", ["Катя", "вин"], "Катю"], ["decl", ["Дарья", "род"], "Дарьи"],
  ["decl", ["Никита", "род"], "Никиты"], ["decl", ["Павел", "род"], "Павла"], ["decl", ["Илья", "твор"], "Ильёй"], ["decl", ["Пётр", "dat"], "Петру"],
  ["gender", ["Никита"], "м"], ["gender", ["Маша"], "ж"], ["gender", ["Игорь"], "м"],
  ["past", ["Маша", "купил"], "купила"], ["past", ["Петя", "купил"], "купил"], ["past", ["Аня", "улыбнулся"], "улыбнулась"],
  ["past", ["мн", "купил"], "купили"], ["past", ["Маша", "пришёл", "пришла"], "пришла"], ["past", ["мн", "пришёл", "пришла"], "пришли"],
  ["g", ["Оля", "должен", "должна"], "должна"], ["ord", [3, "го"], "3-го"],
  ["H.per", ["0,1", "6"], "0,1(6)"],
];
// Gramática hindi de i18n/hi.js (WA.I18N.hi.gram), H.n, H.end…: [función, argumentos, resultado]
const NB = "\u00a0";
const HI_GRAM = [
  ["H.n", [100000], "1,00,000"], ["H.n", [1234567], "12,34,567"], ["H.n", [10000000], "1,00,00,000"], ["H.n", [1000], "1,000"], ["H.n", [999], "999"], ["H.n", [-250000], "−2,50,000"],
  ["H.dec", [123456.75], "1,23,456.75"], ["H.group", ["218700", "{,}"], "2{,}18{,}700"],
  ["H.end", ["यह सही है"], "यह सही है।"], ["H.end", ["x = 15"], "x = 15" + NB + "।"], ["H.end", ["<b>15</b>"], "<b>15</b>" + NB + "।"], ["H.end", ["$x$"], "$x$" + NB + "।"],
  ["H.join", [["पहले", "फिर"]], "पहले। फिर"], ["H.money", [2.5], "₹2.50"], ["H.money", [12], "₹12"], ["H.money", [125000], "₹1,25,000"], ["H.cents", [50], "50" + NB + "पैसे"],
  ["H.time", [8, 0], "सुबह 8:00" + NB + "बजे"], ["H.time", [19, 5], "शाम 7:05" + NB + "बजे"], ["H.time", [12, 30], "दोपहर 12:30" + NB + "बजे"], ["H.time", [0, 15], "रात 12:15" + NB + "बजे"], ["H.time", [21, 0], "रात 9:00" + NB + "बजे"],
  ["words", [0], "शून्य"], ["words", [100], "सौ"], ["words", [105], "एक सौ पाँच"], ["words", [1000], "एक हज़ार"], ["words", [1999], "एक हज़ार नौ सौ निन्यानवे"],
  ["words", [100000], "एक लाख"], ["words", [2550000], "पच्चीस लाख पचास हज़ार"], ["words", [30000000], "तीन करोड़"], ["words", [49], "उनचास"], ["words", [79], "उनासी"], ["words", [89], "नवासी"],
  ["plural", [1, "सेब है", "सेब हैं"], "सेब है"], ["plural", [0.5, "a", "b"], "a"], ["plural", ["1/2", "a", "b"], "a"], ["plural", [0, "a", "b"], "b"], ["plural", ["1.5", "a", "b"], "b"], ["plural", ["1,00,000", "a", "b"], "b"], ["plural", ["<b>3</b>", "a", "b"], "b"],
  ["qty", [3, "किताब"], "3 किताबें"], ["qty", [1, "किताब"], "1 किताब"], ["qty", [5, "लड़का"], "5 लड़के"], ["qty", [5, "लड़का", true], "5 लड़कों"], ["qty", [1, "लड़का", true], "1 लड़के"],
  ["qty", [5, "घंटा", true], "5" + NB + "घंटे"], ["qty", [20, "रुपया"], "20" + NB + "रुपये"], ["qty", [3, "दिन", true], "3" + NB + "दिन"], ["qty", [100000, "व्यक्ति"], "1,00,000 व्यक्ति"], ["qty", [2.5, "लीटर"], "2.5" + NB + "लीटर"],
  ["noun", ["रोटी", 2], "रोटियाँ"], ["noun", ["रोटी", 2, true], "रोटियों"], ["noun", ["मिठाई", 2], "मिठाइयाँ"], ["noun", ["चिड़िया", 2], "चिड़ियाँ"], ["noun", ["चिड़िया", 2, true], "चिड़ियों"], ["noun", ["संख्या", 2], "संख्याएँ"],
  ["noun", ["संख्या", 2, true], "संख्याओं"], ["noun", ["राशि", 2], "राशियाँ"], ["noun", ["आदमी", 2, true], "आदमियों"], ["noun", ["भाई", 2, true], "भाइयों"], ["noun", ["आलू", 2], "आलू"], ["noun", ["आलू", 2, true], "आलुओं"],
  ["noun", ["राजा", 2], "राजा"], ["noun", ["राजा", 1, true], "राजा"], ["noun", ["राजा", 2, true], "राजाओं"], ["noun", ["कुआँ|m", 2], "कुएँ"], ["noun", ["कुआँ|m", 2, true], "कुओं"], ["noun", ["कछुआ", 2], "कछुए"], ["noun", ["वस्तु|f", 2], "वस्तुएँ"], ["noun", ["फ़ोटो", 2], "फ़ोटो"],
  ["noun", ["बड़ा डिब्बा", 1, true], "बड़े डिब्बे"], ["noun", ["लाल गेंद", 2], "लाल गेंदें"], ["noun", ["नया किताब", 2], "नई किताबें"],
  ["ka", ["किताब"], "की"], ["ka", ["डिब्बा"], "का"], ["ka", ["डिब्बा", 2], "के"], ["ka", ["डिब्बा", 1, true], "के"], ["ka", ["किताब", 3], "की"],
  ["pp", ["रवि", "ने"], "रवि ने"], ["pp", ["रवि", "का", "किताब"], "रवि की"], ["pp", ["अनु", "का", "डिब्बा", 2], "अनु के"],
  ["did", ["रवि", "खरीदा", 3, "किताब"], "रवि ने 3 किताबें खरीदीं"], ["did", ["अनु", "खरीदा", 1, "सेब"], "अनु ने 1 सेब खरीदा"], ["did", ["अनु", "खाया", 2, "रोटी"], "अनु ने 2 रोटियाँ खाईं"], ["did", ["रवि", "खाया", 2, "केला"], "रवि ने 2 केले खाए"],
  ["v", ["गया", "f"], "गई"], ["v", ["गया", "m", 2], "गए"], ["v", ["गया", "f", 2], "गईं"], ["v", ["लिया", "f"], "ली"], ["v", ["लिया", "f", 2], "लीं"], ["v", ["किया", "m", 2], "किए"], ["v", ["किया", "f"], "की"], ["v", ["हुआ", "f", 2], "हुईं"], ["v", ["हुआ", "m", 2], "हुए"],
  ["v", ["पढ़ता है", "f"], "पढ़ती है"], ["v", ["पढ़ता है", "m", 2], "पढ़ते हैं"], ["v", ["पढ़ता है", "f", 2], "पढ़ती हैं"], ["v", ["बेचा गया है", "f", 2], "बेची गई हैं"], ["v", ["गया था", "f", 2], "गई थीं"], ["v", ["गया था", "m", 2], "गए थे"],
  ["v", ["पढ़ेगा", "f"], "पढ़ेगी"], ["v", ["पढ़ेगा", "m", 2], "पढ़ेंगे"], ["v", ["जाएगा", "f", 2], "जाएँगी"], ["v", ["होगा", "m", 2], "होंगे"], ["v", ["होगा", "f"], "होगी"], ["v", ["है", "m", 2], "हैं"],
  ["g", ["अनु", "अकेला", "अकेली"], "अकेली"], ["g", [true, "वह गया", "वह गई"], "वह गई"], ["gender", ["रवि"], "m"], ["gender", ["अनु"], "f"],
  ["ord", [1, "f"], "पहली"], ["ord", [1, "m", true], "पहले"], ["ord", [3, "f"], "तीसरी"], ["ord", [5, "m"], "पाँचवाँ"], ["ord", [5, "f"], "पाँचवीं"], ["ord", [5, "m", true], "पाँचवें"], ["ord", [6, "f"], "छठी"], ["ordNum", [12, "f"], "12वीं"], ["ordNum", [2, "f"], "दूसरी"],
  ["and", [["2", "3", "5"]], "2, 3 और 5"], ["clock", [1, 30], "डेढ़ बजे"], ["clock", [4, 45], "पौने पाँच बजे"], ["clock", [12, 45], "पौने एक बजे"], ["clock", [4, 20], "चार बजकर बीस मिनट"], ["clock", [7, 50], "आठ बजने में दस मिनट"], ["clock", [2, 30], "ढाई बजे"], ["clock", [3, 30], "साढ़े तीन बजे"], ["clock", [12, 35], "एक बजने में पच्चीस मिनट"],
  ["hour", [7, 15], "सवा सात"], ["hour", [10, 45], "पौने ग्यारह"], ["hour", [1, 15], "सवा एक"], ["hour", [7, 20], null],
  ["tidy", ["<b>1250</b> cm = 12.5 m।"], "<b>1,250</b>" + NB + "cm = 12.5" + NB + "m" + NB + "।"], ["tidy", ["यह सही है। <b>हाँ</b>।"], "यह सही है। <b>हाँ</b>।"], ["tidy", ["<svg w=\"1234\">5678 m</svg> 0.0625 और (= 15)।"], "<svg w=\"1234\">5678 m</svg> 0.0625 और (= 15)।"], ["tidy", ["सन् 1947 में", false], "सन् 1947 में"], ["tidy", ["1,250" + NB + "g" + NB + "।"], "1,250" + NB + "g" + NB + "।"],
  ["cl", [1234567], "12 | 34 | 567"], ["cl", [100005], "1 | 00 | 005"], ["cl", [1203040506], "1 | 20 | 30 | 40 | 506"], ["cl", [50000, 9], "0 | 00 | 00 | 50 | 000"], ["cl", [999], "999"],
  ["H.fromClasses", [[12, 34, 567]], 1234567], ["H.fromClasses", [[1, 20, 30, 40, 506]], 1203040506],
  ["genText", ["sen x + arctg x"], "sin x + tan⁻¹ x"], ["genText", ["\\operatorname{tg}x + \\operatorname{arcsen}x"], "\\tan x + \\sin^{-1}x"],
];
function testHiGram() {
  if (!fs.existsSync(path.join(dir, "i18n", "hi.js"))) return 0;
  const { WA } = loadEngine("hi", { quiet: true }), I = WA.I18N.hi, G = I.gram;
  let bad = 0;
  const line = (name, got, want) => {
    const ok = got === want;
    if (!ok) bad++;
    console.log(`${ok ? "ok   " : "FALLO"} hi ${name} = «${got}»${ok ? "" : ` (esperado «${want}»)`}`);
  };
  for (const [f, args, want] of HI_GRAM) {
    let got;
    try { got = f.startsWith("H.") ? WA.H[f.slice(2)](...args) : f === "cl" ? WA.H.classes(...args).map(c => c.s).join(" | ") : f === "genText" ? I.genText(...args) : G[f](...args); } catch (e) { got = "ERROR " + e.message; }
    line(`${f}(${args.map(a => JSON.stringify(a)).join(", ")})`, got, want);
  }
  // Números con letra 0–100: 101 palabras, todas distintas y sin espacios; las variantes no chocan con otro número
  const w = Array.from({ length: 101 }, (_, i) => G.words(i));
  line("0–100: palabras distintas", new Set(w).size, 101);
  line("0–100: con espacios", w.filter(x => /\s/.test(x)).length, 0);
  line("variantes que son otro número", w.flatMap((_, i) => G.numAlt(i).slice(1).filter(a => w.some((b, j) => j !== i && a === b))).join(" "), "");
  // Un nombre común desconocido sin género no se adivina
  let err = ""; try { G.noun("कखग", 2); } catch (e) { err = "error"; }
  line("noun de una palabra desconocida", err, "error");
  return bad;
}
function testRuGram() {
  if (!fs.existsSync(path.join(dir, "i18n", "ru.js"))) return 0;
  const { WA } = loadEngine("ru", { quiet: true }), G = WA.I18N.ru.gram;
  let bad = 0;
  for (const [f, args, want] of RU_GRAM) {
    let got;
    try { got = f === "H.per" ? WA.H.per(...args) : f === "words" ? WA.I18N.ru.words(...args) : G[f](...args); } catch (e) { got = "ERROR " + e.message; }
    const ok = got === want;
    if (!ok) bad++;
    console.log(`${ok ? "ok   " : "FALLO"} ru ${f}(${args.map(a => JSON.stringify(a)).join(", ")}) = «${got}»${ok ? "" : ` (esperado «${want}»)`}`);
  }
  return bad;
}
// Gramática alemana de i18n/de.js (WA.I18N.de.gram), words, H.n, H.money…: [función, argumentos, resultado]. «ERROR» = tiene que fallar
const DE_GRAM = [
  ["H.n", [2500], "2500"], ["H.n", [12500], "12\u202f500"], ["H.n", [-1234567], "−1\u202f234\u202f567"], ["H.dec", [12500.75], "12\u202f500,75"], ["H.dec", [2.5], "2,5"],
  ["H.money", [2.5], "2,50" + NB + "€"], ["H.money", [12], "12" + NB + "€"], ["H.money", [12500], "12\u202f500" + NB + "€"], ["H.cents", [46], "46" + NB + "ct"], ["H.time", [8, 0], "8:00" + NB + "Uhr"], ["H.time", [19, 5], "19:05" + NB + "Uhr"],
  ["H.ord", [3], "3."], ["H.ord", [1, true], "1."],
  ["words", [0], "null"], ["words", [1], "eins"], ["words", [16], "sechzehn"], ["words", [17], "siebzehn"], ["words", [21], "einundzwanzig"], ["words", [30], "dreißig"], ["words", [66], "sechsundsechzig"], ["words", [77], "siebenundsiebzig"],
  ["words", [100], "einhundert"], ["words", [101], "einhunderteins"], ["words", [205], "zweihundertfünf"], ["words", [212], "zweihundertzwölf"], ["words", [1000], "eintausend"], ["words", [1300], "eintausenddreihundert"], ["words", [2001], "zweitausendeins"],
  ["words", [21000], "einundzwanzigtausend"], ["words", [101000], "einhunderteintausend"], ["words", [250731], "zweihundertfünfzigtausendsiebenhunderteinunddreißig"], ["words", [1000000], "eine Million"], ["words", [2300000], "zwei Millionen dreihunderttausend"],
  ["words", [21000001], "einundzwanzig Millionen eins"], ["words", [1000000000], "eine Milliarde"], ["wordsBefore", [200], "zweihundert"],
  ["plural", [1, "a", "b"], "a"], ["plural", [0, "a", "b"], "b"], ["plural", [1.5, "a", "b"], "b"], ["plural", [0.5, "a", "b"], "b"], ["plural", ["1", "a", "b"], "a"], ["plural", ["1,5", "a", "b"], "b"], ["plural", ["3/4", "a", "b"], "a"], ["plural", ["1 1/2", "a", "b"], "b"], ["plural", ["<b>1</b>", "a", "b"], "a"], ["plural", ["12\u202f500", "a", "b"], "b"],
  ["noun", ["Murmel", 3], "Murmeln"], ["noun", ["Keks", 3], "Kekse"], ["noun", ["Keks", 3, "d"], "Keksen"], ["noun", ["Kind", 2, "d"], "Kindern"], ["noun", ["Auto", 2, "d"], "Autos"], ["noun", ["Junge", 1, "a"], "Jungen"], ["noun", ["Junge"], "Junge"], ["noun", ["Mensch", 1, "d"], "Menschen"],
  ["noun", ["Kind", 1, "g"], "Kindes"], ["noun", ["Schüler", 1, "g"], "Schülers"], ["noun", ["Ergebnis", 1, "g"], "Ergebnisses"], ["noun", ["Kreis", 1, "g"], "Kreises"], ["noun", ["Radius", 1, "g"], "Radius"], ["noun", ["Name", 1, "a"], "Namen"], ["noun", ["Buchstabe", 1, "g"], "Buchstabens"], ["noun", ["Fläche", 1, "g"], "Fläche"], ["noun", ["Radius", 2], "Radien"],
  ["noun", ["Kiwi|f|Kiwis", 4], "Kiwis"], ["noun", ["Fußball+Karte", 5], "Fußballkarten"], ["noun", ["Quadrat+Fliese", 1], "Quadratfliese"], ["noun", ["Kiwi", 4], "ERROR"], ["noun", ["Kiwi|f", 4], "ERROR"], ["noun", ["Milch", 2], "ERROR"], ["noun", ["Eltern", 1], "ERROR"], ["noun", ["Keks", 1, "x"], "ERROR"],
  ["qty", [3, "Murmel"], "3 Murmeln"], ["qty", [1, "Murmel"], "1 Murmel"], ["qty", [5, "Kind", "d"], "5 Kindern"], ["qty", [5, "Meter"], "5" + NB + "Meter"], ["qty", [5, "Meter", "d"], "5" + NB + "Metern"], ["qty", [2.5, "Liter"], "2,5" + NB + "Liter"], ["qty", [20, "Euro", "d"], "20" + NB + "Euro"], ["qty", [3, "Stunde", "d"], "3 Stunden"], ["qty", [12500, "Punkt"], "12\u202f500 Punkte"], ["qty", ["3/4", "Stunde"], "3/4 Stunde"], ["qty", [5, "Tag", "d"], "5 Tagen"],
  ["some", [1, "Murmel", "a"], "eine Murmel"], ["some", [1, "Keks", "a"], "einen Keks"], ["some", [1, "Ei", "d"], "einem Ei"], ["some", [1, "Keks"], "ein Keks"], ["some", [3, "Keks"], "drei Kekse"], ["some", [25, "Keks"], "25 Kekse"],
  ["the", ["Kreis", "a"], "den Kreis"], ["the", ["Zahl", "d"], "der Zahl"], ["the", ["Dreieck", "g"], "des Dreiecks"], ["the", ["Kind", "d", 2], "den Kindern"], ["the", ["Erwachsene", "n", 2], "die Erwachsenen"], ["a", ["Kreis", "d"], "einem Kreis"], ["a", ["Linie"], "eine Linie"], ["no", ["Keks", 2], "keine Kekse"], ["no", ["Keks", 1, "a"], "keinen Keks"],
  ["det", ["welcher", "Zahl"], "welche"], ["det", ["welcher", "Winkel", 1, "a"], "welchen"], ["det", ["jeder", "Schachtel", 1, "d"], "jeder"], ["det", ["dieser", "Viereck"], "dieses"], ["det", ["alle", "Seite", 2, "d"], "allen"], ["det", ["euer", "Klasse", 1, "a"], "eure"], ["det", ["ein", "Keks", 2], "ERROR"], ["det", ["jeder", "Keks", 2], "ERROR"],
  ["adj", ["rot", "Murmel"], "rote"], ["adj", ["rot", "Ball", 1, "n", "ein"], "roter"], ["adj", ["rot", "Ball", 1, "n", "der"], "rote"], ["adj", ["rot", "Ball", 3], "rote"], ["adj", ["rot", "Ball", 3, "d"], "roten"], ["adj", ["rot", "Ball", 3, "n", "der"], "roten"], ["adj", ["rot", "Auto", 1, "a", "ein"], "rotes"], ["adj", ["dunkel", "Blatt", 2], "dunkle"], ["adj", ["hoch", "Turm", 1, "a", "ein"], "hohen"], ["adj", ["teuer", "Heft", 2], "teure"], ["adj", ["leise", "Kind", 2], "leise"], ["adj", ["lila", "Ball", 2], "lila"], ["adj", ["kalt", "Wasser"], "kaltes"], ["adj", ["schwer", "Kiste", 1, "d", "der"], "schweren"],
  ["np", ["Ball", { det: "der", adj: "rot", c: "a" }], "den roten Ball"], ["np", ["Ball", { n: 3, adj: "rot", c: "d" }], "3 roten Bällen"], ["np", ["Ball", { n: 1, word: true, adj: "rot", c: "n" }], "ein roter Ball"], ["np", ["Ball", { det: "der", n: 3 }], "die 3 Bälle"], ["np", ["Ball", { det: "der", n: 3, adj: "blau", c: "d" }], "den 3 blauen Bällen"], ["np", ["Quadrat", { det: "ein", adj: ["groß", "gelb"] }], "ein großes gelbes Quadrat"], ["np", ["Seite", { pl: true, adj: "gleich lang" }], "gleich lange Seiten"],
  ["prep", ["in", "Korb", "d"], "im Korb"], ["prep", ["zu", "Schule", "d"], "zur Schule"], ["prep", ["in", "Heft", "a"], "ins Heft"], ["prep", ["von", "Kind", "d", 2], "von den Kindern"], ["prep", ["auf", "Tisch", "d"], "auf dem Tisch"],
  ["gender", ["Anna"], "f"], ["gender", ["Leo"], "m"], ["gender", [true], "f"], ["gender", ["Dreieck"], "n"], ["pron", ["Anna"], "sie"], ["pron", ["Leo", "d"], "ihm"], ["pron", ["Anna", "d"], "ihr"], ["pron", ["p", "d"], "ihnen"], ["his", ["Anna"], "ihr"], ["his", ["Leo"], "sein"], ["of", ["Anna"], "Annas"], ["of", ["Max"], "Max’"], ["of", ["Jonas"], "Jonas’"], ["of", ["Moritz"], "Moritz’"], ["of", ["Thales"], "Thales’"], ["gender", ["Xyz"], "ERROR"],
  ["ord", [3, "Zahl"], "dritte"], ["ord", [3, "Platz", "d"], "dritten"], ["ord", [1, "Platz", "n", "ein"], "erster"], ["ordStem", [7], "siebt"], ["ordStem", [8], "acht"], ["ordStem", [20], "zwanzigst"], ["ordStem", [21], "einundzwanzigst"], ["ordStem", [100], "hundertst"], ["ordStem", [103], "hundertdritt"], ["ordNum", [12], "12."],
  ["part", [2], "Halbe"], ["part", [3], "Drittel"], ["part", [8], "Achtel"], ["part", [7], "Siebtel"], ["part", [12], "Zwölftel"], ["part", [20], "Zwanzigstel"], ["part", [100], "Hundertstel"], ["part", [1000], "Tausendstel"], ["frac", [3, 4], "drei Viertel"], ["frac", [1, 4], "ein Viertel"], ["frac", [1, 2], "ein Halb"], ["frac", [3, 2], "drei Halbe"],
  ["times", [1], "einmal"], ["times", [3], "dreimal"], ["times", [15], "15-mal"], ["and", [["2", "3", "5"]], "2, 3 und 5"], ["and", [["2", "3"], "oder"], "2 oder 3"],
  ["clock", [7, 0], "sieben Uhr"], ["clock", [13, 0], "ein Uhr"], ["clock", [7, 15], "Viertel nach sieben"], ["clock", [7, 30], "halb acht"], ["clock", [12, 30], "halb eins"], ["clock", [7, 45], "Viertel vor acht"], ["clock", [7, 25], "fünf vor halb acht"], ["clock", [7, 35], "fünf nach halb acht"], ["clock", [7, 40], "zwanzig vor acht"], ["clock", [7, 10], "zehn nach sieben"],
  ["daytime", [8], "morgens"], ["daytime", [15], "nachmittags"], ["daytime", [23], "nachts"], ["cap", ["<b>ein</b> Keks"], "<b>Ein</b> Keks"],
  ["tidy", ["<b>12500</b> cm = 125 m, 2500 g"], "<b>12\u202f500</b>" + NB + "cm = 125" + NB + "m, 2500" + NB + "g"], ["tidy", ["25% von 80 %, z. B. um 8:00 Uhr"], "25" + NB + "% von 80" + NB + "%, z." + NB + "B. um 8:00" + NB + "Uhr"], ["tidy", ["3 Murmeln, 5 Meter, 5 Minuten"], "3 Murmeln, 5" + NB + "Meter, 5 Minuten"],
  ["tidy", ["<svg w=\"12345\">56789 m</svg> $12345 m$ 0,012345 28013"], "<svg w=\"12345\">56789 m</svg> $12345 m$ 0,012345 28\u202f013"], ["tidy", ["28013 Berlin", false], "28013 Berlin"], ["tidy", ["12\u202f500" + NB + "m"], "12\u202f500" + NB + "m"],
  ["genText", ["sen x + arctg x + log 2"], "sin x + arctan x + lg 2"], ["genText", ["\\operatorname{tg}x + \\operatorname{arcsen}x"], "\\tan x + \\arcsin x"], ["genText", ["log<sub>2</sub> 8 + \\log 2 + console.log(3)"], "log<sub>2</sub> 8 + \\log 2 + console.log(3)"],
];
function testDeGram() {
  if (!fs.existsSync(path.join(dir, "i18n", "de.js"))) return 0;
  const { WA } = loadEngine("de", { quiet: true }), I = WA.I18N.de, G = I.gram;
  let bad = 0;
  const line = (name, got, want) => {
    const ok = got === want;
    if (!ok) bad++;
    console.log(`${ok ? "ok   " : "FALLO"} de ${name} = «${got}»${ok ? "" : ` (esperado «${want}»)`}`);
  };
  for (const [f, args, want] of DE_GRAM) {
    let got;
    try { got = f.startsWith("H.") ? WA.H[f.slice(2)](...args) : /^(words|wordsBefore|genText)$/.test(f) ? I[f](...args) : G[f](...args); } catch (e) { got = want === "ERROR" && /^de\.gram/.test(e.message) ? "ERROR" : "ERROR " + e.message; }
    line(`${f}(${args.map(a => JSON.stringify(a)).join(", ")})`, got, want);
  }
  // Números con letra 0–9999: todos distintos, sin espacios y en minúsculas
  const w = Array.from({ length: 10000 }, (_, i) => I.words(i));
  line("0–9999: palabras distintas", new Set(w).size, 10000);
  line("0–9999: con espacios o mayúsculas", w.filter(x => /[^a-zäöüß]/.test(x)).length, 0);
  // Todos los nombres: genitivo con apóstrofo solo tras s, ß, x, z o ce
  line("genitivo de los nombres", Object.keys(G.NAMES).filter(n => !(/(?:[sßxz]|ce)$/i.test(n) ? G.of(n) === n + "’" : G.of(n) === n + "s")).join(" "), "");
  return bad;
}
// Gramática italiana de i18n/it.js (WA.I18N.it.gram), words, H.n, H.money…: [función, argumentos, resultado]. «ERROR» = tiene que fallar
const IT_GRAM = [
  ["H.n", [2500], "2500"], ["H.n", [12500], "12.500"], ["H.n", [-1234567], "−1.234.567"], ["H.dec", [12500.75], "12.500,75"], ["H.dec", [2.5], "2,5"], ["H.ord", [3], "3º"], ["H.ord", [1, true], "1ª"],
  ["H.money", [2.5], "2,50" + NB + "€"], ["H.money", [12], "12" + NB + "€"], ["H.money", [12500], "12.500" + NB + "€"], ["H.cents", [46], "46" + NB + "centesimi"], ["H.cents", [1], "1" + NB + "centesimo"], ["H.time", [8, 0], "8:00"], ["H.time", [19, 5], "19:05"],
  ["H.aprox", ["è 100 · 125 = 12.500"], "è 100 · 125 = 12.500"], ["H.aprox", ["è 100 · 125 = 12.501"], "è 100 · 125 ≈ 12.501"], ["H.aprox", ["$A = 125 \\cdot 100 = 12{.}500$"], "$A = 125 \\cdot 100 = 12{.}500$"], ["H.aprox", ["è 10 : 3 = 3,33"], "è 10 : 3 ≈ 3,33"],
  ["words", [0], "zero"], ["words", [3], "tre"], ["words", [21], "ventuno"], ["words", [23], "ventitré"], ["words", [28], "ventotto"], ["words", [88], "ottantotto"], ["words", [100], "cento"], ["words", [101], "centouno"], ["words", [103], "centotré"], ["words", [108], "centotto"], ["words", [111], "centoundici"], ["words", [180], "centottanta"], ["words", [205], "duecentocinque"],
  ["words", [1000], "mille"], ["words", [1001], "milleuno"], ["words", [1300], "milletrecento"], ["words", [2001], "duemilauno"], ["words", [3000], "tremila"], ["words", [21000], "ventunomila"], ["words", [23000], "ventitremila"], ["words", [250731], "duecentocinquantamilasettecentotrentuno"], ["words", [1000000], "un milione"], ["words", [2300000], "due milioni trecentomila"], ["words", [23000001], "ventitré milioni uno"], ["words", [1000000000], "un miliardo"], ["wordsBefore", [200], "duecento"],
  ["plural", [1, "a", "b"], "a"], ["plural", [0, "a", "b"], "b"], ["plural", [1.5, "a", "b"], "b"], ["plural", [0.5, "a", "b"], "b"], ["plural", ["1", "a", "b"], "a"], ["plural", ["1/4", "a", "b"], "a"], ["plural", ["3/4", "a", "b"], "b"], ["plural", ["1 1/2", "a", "b"], "b"], ["plural", ["<b>1</b>", "a", "b"], "a"], ["plural", ["12.500", "a", "b"], "b"],
  ["noun", ["mela", 3], "mele"], ["noun", ["uovo", 2], "uova"], ["noun", ["uovo"], "uovo"], ["noun", ["amico", 2], "amici"], ["noun", ["ciliegia", 2], "ciliegie"], ["noun", ["arancia", 2], "arance"], ["noun", ["paio", 3], "paia"], ["noun", ["centinaio", 3], "centinaia"], ["noun", ["città", 3], "città"], ["noun", ["scatola di matite", 2], "scatole di matite"], ["noun", ["numero primo", 2], "numeri primi"], ["noun", ["mango|m|manghi", 4], "manghi"], ["noun", ["mango", 4], "ERROR"], ["noun", ["latte", 2], "ERROR"], ["noun", ["occhiali"], "ERROR"],
  ["il", ["8"], "l’8"], ["il", ["11", { p: "di" }], "dell’11"], ["il", ["80%", { p: "di" }], "dell’80%"], ["il", ["25%", { p: "di" }], "del 25%"], ["il", ["0"], "lo 0"], ["il", ["1"], "l’1"], ["il", ["3", { p: "a" }], "al 3"], ["il", ["8 giocatori", { pl: true }], "gli 8 giocatori"], ["il", ["11.000 abitanti", { pl: true, p: "di" }], "degli 11.000 abitanti"], ["il", ["3 mele", { g: "f", pl: true }], "le 3 mele"], ["il", ["8 mele", { g: "f", pl: true }], "le 8 mele"], ["il", ["1º posto"], "il 1º posto"], ["il", ["8º posto"], "l’8º posto"], ["il", ["XI secolo", { p: "in" }], "nell’XI secolo"], ["il", ["XX secolo"], "il XX secolo"], ["il", ["x", { g: "f" }], "la x"], ["il", ["<b>8</b>"], "l’<b>8</b>"], ["il", ["area", { g: "f", p: "in" }], "nell’area"], ["il", ["−8"], "il −8"],
  ["un", ["zero"], "uno zero"], ["un", ["8"], "un 8"], ["un", ["ora", "f"], "un’ora"], ["un", ["altro"], "un altro"],
  ["the", ["angolo"], "l’angolo"], ["the", ["angolo", 2], "gli angoli"], ["the", ["zaino"], "lo zaino"], ["the", ["zero", 2], "gli zeri"], ["the", ["uovo"], "l’uovo"], ["the", ["uovo", 2], "le uova"], ["the", ["ora", 2], "le ore"], ["the", ["quadrato", 2], "i quadrati"], ["the", ["sfera"], "la sfera"], ["the", ["specchio"], "lo specchio"], ["the", ["ione", 2], "gli ioni"], ["the", ["yogurt"], "lo yogurt"], ["the", ["occhiali"], "gli occhiali"], ["the", ["gnomo|m|gnomi", 2], "gli gnomi"],
  ["a", ["zaino"], "uno zaino"], ["a", ["amica"], "un’amica"], ["a", ["amico"], "un amico"], ["a", ["mela"], "una mela"], ["no", ["mela"], "nessuna mela"], ["no", ["studente"], "nessuno studente"], ["no", ["area"], "nessun’area"], ["no", ["uovo"], "nessun uovo"],
  ["prep", ["di", "angolo"], "dell’angolo"], ["prep", ["di", "uovo", 2], "delle uova"], ["prep", ["a", "studente", 2], "agli studenti"], ["prep", ["in", "scatola"], "nella scatola"], ["prep", ["in", "zaino"], "nello zaino"], ["prep", ["su", "tavolo"], "sul tavolo"], ["prep", ["da", "scuola"], "dalla scuola"], ["prep", ["con", "amico", 2], "con gli amici"], ["prep", ["per", "classe"], "per la classe"], ["prep", ["di", "lato", 2], "dei lati"],
  ["det", ["questo", "uovo", 2], "queste"], ["det", ["quello", "zaino"], "quello"], ["det", ["quello", "numero", 2], "quei"], ["det", ["quello", "angolo", 2], "quegli"], ["det", ["quello", "angolo"], "quell’"], ["det", ["quanto", "uovo", 2], "quante"], ["det", ["quanto", "litro", 2], "quanti"], ["det", ["quale", "angolo", 2], "quali"], ["det", ["suo", "libro", 2], "suoi"], ["det", ["suo", "mela", 2], "sue"], ["det", ["poco", "mela", 2], "poche"], ["det", ["poco", "libro", 2], "pochi"], ["det", ["ogni", "mela"], "ogni"], ["det", ["ogni", "mela", 2], "ERROR"], ["det", ["un", "mela", 2], "ERROR"],
  ["adj", ["rosso", "mela", 3], "rosse"], ["adj", ["bianco", "gatto", 2], "bianchi"], ["adj", ["bianco", "rosa", 2], "bianche"], ["adj", ["simpatico", "amico", 2], "simpatici"], ["adj", ["lungo", "corda", 2], "lunghe"], ["adj", ["lungo", "filo", 2], "lunghi"], ["adj", ["verde", "uovo", 2], "verdi"], ["adj", ["blu", "penna", 2], "blu"], ["adj", ["doppio", "fila", 2], "doppie"], ["adj", ["stanco", "Anna"], "stanca"], ["adj", ["rosso", true], "rossa"], ["adj", ["magico", "quadrato", 2], "magici"], ["pp", ["andato", "Luca"], "andato"], ["pp", ["rimasto", "mela", 3], "rimaste"], ["pp", ["arrivato", "mp"], "arrivati"],
  ["qty", [3, "mela"], "3 mele"], ["qty", [1, "mela"], "1 mela"], ["qty", [0, "mela"], "0 mele"], ["qty", [5, "metro"], "5" + NB + "metri"], ["qty", [2.5, "litro"], "2,5" + NB + "litri"], ["qty", [20, "euro"], "20" + NB + "euro"], ["qty", [12500, "punto"], "12.500 punti"], ["qty", ["3/4", "litro"], "3/4 di litro"], ["qty", ["3/4", "ora"], "3/4 d’ora"], ["qty", ["1/2", "litro"], "1/2" + NB + "litro"], ["qty", ["2 milioni", "abitante"], "2 milioni di abitanti"],
  ["some", [1, "ora"], "un’ora"], ["some", [1, "zaino"], "uno zaino"], ["some", [1, "uovo"], "un uovo"], ["some", [3, "uovo"], "tre uova"], ["some", [25, "mela"], "25 mele"], ["some", [2, "metro"], "due metri"], ["times", [1], "una volta"], ["times", [3], "tre volte"], ["times", [15], "15 volte"], ["mult", [2], "il doppio"], ["mult", [5], "5 volte"],
  ["np", ["uovo", { det: "il", n: 3 }], "le 3 uova"], ["np", ["bambino", { det: "il", n: 8, p: "a" }], "agli 8 bambini"], ["np", ["zaino", { det: "il", adj: "rosso", p: "in" }], "nello zaino rosso"], ["np", ["gatto", { n: 1, word: true, adj: "nero" }], "un gatto nero"], ["np", ["lato", { det: "tutto", n: 4 }], "tutti i 4 lati"], ["np", ["mela", { det: "tutto", pl: true }], "tutte le mele"], ["np", ["quadrato", { det: "un", adj: ["grande", "giallo"] }], "un quadrato grande giallo"], ["np", ["numero", { det: "quello", n: 3 }], "quei 3 numeri"], ["np", ["angolo", { det: "un", pre: "altro" }], "un altro angolo"], ["np", ["studente", { det: "il", pre: "nuovo" }], "il nuovo studente"], ["np", ["amica", { det: "un", pre: "nuovo" }], "una nuova amica"], ["np", ["mela", { det: "il", n: 1 }], "la mela"],
  ["poss", ["suo", "quaderno"], "il suo quaderno"], ["poss", ["suo", "quaderno", 2, "in"], "nei suoi quaderni"], ["poss", ["suo", "madre"], "sua madre"], ["poss", ["suo", "fratello", 2], "i suoi fratelli"], ["poss", ["loro", "padre"], "il loro padre"], ["poss", ["suo", "mamma"], "la sua mamma"], ["poss", ["suo", "nonna", 1, "da"], "da sua nonna"],
  ["gender", ["Anna"], "f"], ["gender", ["Luca"], "m"], ["gender", ["uovo", 2], "f"], ["gender", ["Xyz"], "ERROR"], ["pron", ["Anna"], "lei"], ["pron", ["Luca", "d"], "gli"], ["pron", ["mela", "o", 3], "le"], ["to", ["Anna"], "ad Anna"], ["to", ["Elena"], "a Elena"], ["to", ["Luca"], "a Luca"],
  ["ord", [3, "riga"], "terza"], ["ord", [8], "ottavo"], ["ord", [11], "undicesimo"], ["ord", [20], "ventesimo"], ["ord", [21], "ventunesimo"], ["ord", [23], "ventitreesimo"], ["ord", [26], "ventiseiesimo"], ["ord", [100], "centesimo"], ["ord", [1000], "millesimo"], ["ord", [2000], "duemillesimo"], ["ordNum", [3], "3º"], ["ordNum", [3, true], "3ª"],
  ["part", [2], "mezzo"], ["part", [4, 3], "quarti"], ["frac", [1, 3], "un terzo"], ["frac", [3, 4], "tre quarti"], ["frac", [1, 8], "un ottavo"], ["frac", [1, 2], "un mezzo"], ["frac", [3, 2], "tre mezzi"], ["frac", [5, 12], "cinque dodicesimi"], ["frac", [7, 100], "sette centesimi"],
  ["and", [["2", "3", "5"]], "2, 3 e 5"], ["and", [["2", "3"], "o"], "2 o 3"], ["and", [["Luca", "Elena"]], "Luca ed Elena"], ["and", [["a", "e"]], "a e e"], ["et", ["Anna"], "e Anna"],
  ["time", [8, 0], "le 8:00"], ["time", [8, 0, "a"], "alle 8:00"], ["time", [1, 15, "a"], "all’1:15"], ["time", [1, 0, "è"], "è l’1:00"], ["time", [19, 5, "da"], "dalle 19:05"], ["time", [15, 30, "è"], "sono le 15:30"],
  ["clock", [7, 0], "le sette"], ["clock", [13, 0, "è"], "è l’una"], ["clock", [14, 0, "è"], "sono le due"], ["clock", [1, 30, "è"], "è l’una e mezza"], ["clock", [7, 15], "le sette e un quarto"], ["clock", [7, 45], "le otto meno un quarto"], ["clock", [12, 45, "a"], "all’una meno un quarto"], ["clock", [2, 40, "a"], "alle tre meno venti"], ["clock", [2, 35], "le due e trentacinque"], ["clock", [12, 0, "a"], "a mezzogiorno"], ["clock", [0, 0, "è"], "è mezzanotte"], ["clock", [12, 30, "è"], "sono le dodici e mezza"],
  ["daytime", [8], "di mattina"], ["daytime", [15], "del pomeriggio"], ["daytime", [21], "di sera"], ["daytime", [2], "di notte"], ["day", [8, "marzo"], "l’8 marzo"], ["day", [1, "marzo"], "il 1º marzo"], ["day", [11, "aprile", "da"], "dall’11 aprile"], ["cap", ["<b>il</b> gatto"], "<b>Il</b> gatto"], ["cap", ["è vero"], "È vero"],
  ["tidy", ["<b>12500</b> cm = 125 m, 2500 g"], "<b>12.500</b>" + NB + "cm = 125" + NB + "m, 2500" + NB + "g"], ["tidy", ["25 % di 80%, l'area"], "25% di 80%, l’area"], ["tidy", ["3 mele, 5 metri, 5 minuti, 3 mesi"], "3 mele, 5" + NB + "metri, 5 minuti, 3 mesi"], ["tidy", ["<svg w=\"12345\">56789 m</svg> $12345 m$ 0,012345 28013"], "<svg w=\"12345\">56789 m</svg> $12345 m$ 0,012345 28.013"], ["tidy", ["00184 Roma, 28013", false], "00184 Roma, 28013"], ["tidy", ["12.500" + NB + "m"], "12.500" + NB + "m"],
  ["genText", ["sen x + arctg x + tg 2"], "sin x + arctan x + tan 2"], ["genText", ["\\operatorname{tg}x + \\operatorname{arcsen}x"], "\\tan x + \\arcsin x"], ["genText", ["il seno, tgv, senza"], "il seno, tgv, senza"],
  ["genText", ["3 × 4 = 12", 5, "m5.potvalor"], "3 × 4 = 12"], ["genText", ["3 × 4 = 12", 6, "m5.potvalor"], "3 · 4 = 12"], ["genText", ["<b>5 × 6</b> e 2 m × 3 m × 1 m", 6, "m6.capvol"], "<b>5 · 6</b> e 2 m × 3 m × 1 m"], ["genText", ["foglio 30 × 20 cm, 3×2, volume 3 cm³ × 2, lato: 4 × 5 cm = 20 cm", 6, "m5.x"], "foglio 30 × 20 cm, 3×2, volume 3 cm³ · 2, lato: 4 · 5 cm = 20 cm"], ["genText", ["2 × 3", 11, "m11.x"], "2 × 3"],
];
function testItGram() {
  if (!fs.existsSync(path.join(dir, "i18n", "it.js"))) return 0;
  const { WA } = loadEngine("it", { quiet: true }), I = WA.I18N.it, G = I.gram;
  let bad = 0;
  const line = (name, got, want) => {
    const ok = got === want;
    if (!ok) bad++;
    console.log(`${ok ? "ok   " : "FALLO"} it ${name} = «${got}»${ok ? "" : ` (esperado «${want}»)`}`);
  };
  for (const [f, args, want] of IT_GRAM) {
    let got;
    try { got = f.startsWith("H.") ? WA.H[f.slice(2)](...args) : /^(words|wordsBefore|genText)$/.test(f) ? I[f](...args) : G[f](...args); } catch (e) { got = want === "ERROR" && /^it\.gram/.test(e.message) ? "ERROR" : "ERROR " + e.message; }
    line(`${f}(${args.map(a => JSON.stringify(a)).join(", ")})`, got, want);
  }
  // Números con letra 0–9999: todos distintos, sin espacios y en minúsculas
  const w = Array.from({ length: 10000 }, (_, i) => I.words(i));
  line("0–9999: palabras distintas", new Set(w).size, 10000);
  line("0–9999: distintas tras fold", new Set(w.map(x => I.fold(x))).size, 10000);
  line("0–9999: con espacios o mayúsculas", w.filter(x => /[^a-zé]/.test(x)).length, 0);
  // Todos los nombres del léxico pasan por el, un y las preposiciones sin fallar
  line("nombres con artículo mal formado", Object.keys(G.NOUNS).flatMap(k => { const e = G.NOUNS[k]; return [e.sg && G.the(k), e.pl && G.the(k, 2), e.sg && G.prep("di", k), e.sg && e.pl && G.a(k)].filter(x => x && !/^(?:(?:il|lo|la|i|gli|le|un|uno|una|del|dello|della) |(?:l|un|dell)’)\S/.test(x)); }).join(" "), "");
  return bad;
}
function testParse() {
  let bad = 0, n = 0;
  for (const lang of [...new Set(PARSE_CASES.map(c => c[0]))]) {
    if (!fs.existsSync(path.join(dir, "i18n", lang + ".js"))) { console.log(`(sin i18n/${lang}.js: se omiten sus casos)`); continue; }
    const { WA } = loadEngine(lang, { quiet: true });
    for (const [l, kind, input, ans, want, extra] of PARSE_CASES.filter(c => c[0] === lang)) {
      const ok = WA.check(Object.assign({ kind, ans }, extra || {}), input) === want;
      n++; if (!ok) bad++;
      console.log(`${ok ? "ok   " : "FALLO"} ${l} ${kind.padEnd(4)} «${input}» ${want ? "=" : "≠"} ${JSON.stringify(ans)}`);
    }
  }
  const badG = testRuGram(), badH = testHiGram(), badD = testDeGram(), badI = testItGram();
  console.log(`${n} casos, ${bad} FALLO` + (badG ? ` · gramática ru: ${badG} FALLO` : "") + (badH ? ` · gramática hi: ${badH} FALLO` : "") + (badD ? ` · gramática de: ${badD} FALLO` : "") + (badI ? ` · gramática it: ${badI} FALLO` : ""));
  process.exit(bad || badG || badH || badD || badI ? 1 : 0);
}

if (process.argv[2] === "--parse") testParse();

const lang = process.argv[2] || "es";
const mode = process.argv[3];
const E = loadEngine(lang, { quiet: mode === "--test", withEs: mode === "--test" && lang !== "es" });
const WA = E.WA;

if (mode === "--ui") { process.stdout.write(JSON.stringify(WA.I18N[lang].ui)); process.exit(0); }

// Respuesta "tecleada" a partir de la correcta (para la prueba de ida y vuelta),
// con el separador decimal del idioma
function typed(it) {
  const ds = WA.H.ds;
  switch (it.kind) {
    case "int": return String(it.ans);
    case "fields": return it.fields.map(f => typed(Object.assign({ kind: "int" }, f)));
    case "choice": return it.correct;
    case "multi": return it.correct.slice();
    case "set": return it.ans.map(x => String(x).replace(".", ds)).join(it.sep === ";" ? "; " : ", ");
    case "factors": { const f = WA.MATH.factorize(it.ans); return Object.keys(f).map(p => f[p] > 1 ? `${p}^${f[p]}` : p).join(" · "); }
    case "num": return String(it.ans).replace(".", ds);
    case "frac": return `${it.ans[0]}/${it.ans[1]}`;
    case "expr": return it.ans;
    case "text": return [].concat(it.ans)[0];
  }
}
// La misma respuesta escrita como la enseña el motor (con separador de miles: 12 500 · 12,500)
function typedGrouped(it) {
  if (it.kind === "int" && Math.abs(it.ans) >= 1000) return WA.H.n(it.ans);
  if (it.kind === "frac" && Math.max(Math.abs(it.ans[0]), it.ans[1]) >= 1000) return (it.ans[0] < 0 ? "−" : "") + WA.H.n(Math.abs(it.ans[0])) + "/" + WA.H.n(it.ans[1]);
  if (it.kind === "num" && Math.abs(it.ans) >= 1000 &&Math.abs(it.ans * 1e6 - Math.round(it.ans * 1e6)) < 1e-6) return WA.H.dec(it.ans);
  return null;
}

// Claves de un idioma que no es el español: lo que falta respecto a es.js y a cada i18n/es/<archivo>.js
function checkKeys() {
  const es = WA.I18N.es, L = WA.I18N[lang];
  if (!es) return;
  const warn = [];
  const cmp = (a, b, where) => Object.keys(a || {}).forEach(k => {
    if (!(b && k in b)) warn.push(`${where}.${k}: falta`);
    else if (typeof a[k] !== typeof b[k]) warn.push(`${where}.${k}: tipo ${typeof b[k]} (en es, ${typeof a[k]})`);
    else if (Array.isArray(a[k]) !== Array.isArray(b[k]) || (Array.isArray(a[k]) && a[k].length !== b[k].length && typeof a[k][0] !== "string")) warn.push(`${where}.${k}: lista distinta`);
  });
  ["ui", "ach"].forEach(k => cmp(es[k], L[k], k));
  ["words", "num", "sym", "ordAbbr", "wordsBefore", "money", "time"].forEach(k => { if (!(k in L)) warn.push(`${k}: falta en i18n/${lang}.js`); });
  for (const sec of Object.keys(L.gen || {})) if (es.gen && es.gen[sec] && typeof es.gen[sec] === "object") cmp(es.gen[sec], L.gen[sec], `gen.${sec}`);
  // las claves que faltan, agrupadas por apartado (un archivo a medio traducir no llena la pantalla)
  const miss = {};
  warn.forEach(w => { const m = /^(.*)\.([^.]+): falta$/.exec(w); if (m) (miss[m[1]] = miss[m[1]] || []).push(m[2]); else console.log("AVISO " + w); });
  for (const [where, ks] of Object.entries(miss))
    console.log(`AVISO ${where}: falta${ks.length > 1 ? "n" : ""} ${ks.length} clave${ks.length > 1 ? "s" : ""}: ${ks.slice(0, 8).join(", ")}${ks.length > 8 ? "…" : ""}`);
  return warn.length;
}

if (mode === "--test") {
  let bad = 0, skipped = 0, missingText = 0;
  // node samples.js es --test m5  → solo los generadores m5.*; varios, separados por comas o espacios: m5.,m7.ent.recta
  const prefixes = process.argv.slice(4).join(",").split(",").filter(Boolean);
  for (const x of prefixes) if (!Object.keys(WA.GEN).some(id => id.startsWith(x))) console.log(`FALLO ningún generador empieza por «${x}»`);
  if (lang !== "es") checkKeys();
  for (const id of Object.keys(WA.GEN).sort().filter(x => !prefixes.length || prefixes.some(p => x.startsWith(p)))) {
    const file = E.genOf[id];
    if (lang !== "es" && file !== "_common.js" && !file.startsWith("com-") && !E.texts.has(file)) { skipped++; continue; }
    const R = WA.makeRng(hash(id));
    let fails = 0, nulls = 0, err = "";
    lastWarn = "";
    const qs = new Set();
    for (let k = 0; k < 400; k++) {
      let it;
      try { it = WA.makeItem({ gen: id }, R); } catch (e) { fails++; err = String(e); continue; }
      if (!it) { nulls++; continue; }
      qs.add(it.q);
      if (!it.q || !WA.check(it, typed(it))) { fails++; err = JSON.stringify(it).slice(0, 300); }
      const g = typedGrouped(it);
      if (g !== null && !WA.check(it, g)) { fails++; err = `no se acepta «${g}»: ` + JSON.stringify(it).slice(0, 240); }
      if (/undefined|NaN/.test(it.q + (it.sol || "") + WA.answerHtml(it))) { fails++; err = "undefined/NaN: " + (it.q + " | " + it.sol).slice(0, 300); }
    }
    // en un idioma a medio traducir, un generador que nunca da ejercicio porque le faltan textos no es un fallo del motor
    const noText = lang !== "es" && nulls === 400 && /is not a function|Cannot read propert|is not iterable|of undefined/.test(lastWarn);
    const status = noText ? "TEXTO" : fails || nulls > 40 ? "FALLO" : "ok";
    if (status === "FALLO") bad++;
    if (noText) { missingText++; err = "faltan textos: " + lastWarn.slice(0, 160); }
    console.log(`${status.padEnd(5)} ${id.padEnd(18)} distintos=${qs.size} nulos=${nulls} fallos=${fails} ${err}`);
  }
  if (missingText) console.log(`(${missingText} generadores con estado TEXTO: les faltan claves en i18n/${lang}/; no cuentan como FALLO)`);
  if (skipped) console.log(`(${skipped} generadores sin textos en «${lang}» (falta su i18n/${lang}/<archivo>.js): no se prueban)`);
  process.exit(bad ? 1 : 0);
}

const input = JSON.parse(fs.readFileSync(process.argv[3], "utf8"));
const out = {};
for (const [lid, spec] of Object.entries(input)) {
  const R = WA.makeRng(hash(lid));
  const items = [], seenGen = new Set();
  // un ejercicio de cada generador/pregunta, hasta 6
  for (const s of spec) {
    if (items.length >= 6) break;
    const key = s.gen || JSON.stringify(s.fixed).slice(0, 80);
    if (seenGen.has(key)) continue;
    seenGen.add(key);
    const it = WA.makeItem(Object.assign({}, s, s.fixed ? { fixed: Object.assign({}, s.fixed, { shuffle: false }) } : {}), R, +(/^[a-z]+(\d+)\./.exec(lid) || [])[1]);
    if (!it) continue;
    let q = it.q;
    if (it.kind === "choice" || it.kind === "multi") q += "<br>" + it.opts.map((o, i) => `${String.fromCharCode(97 + i)}) ${o}`).join(" &nbsp; ");
    items.push({ q, a: WA.answerHtml(it), sol: it.sol || "" });
  }
  out[lid] = items;
}
fs.writeFileSync(process.argv[4], JSON.stringify(out), "utf8");
