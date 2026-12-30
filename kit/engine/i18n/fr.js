/* WikiAula — textes de l’interface en français de France (fr-FR).
   Même structure que es.js (l’original) :
   ui : interface · ach : succès · gen : textes des générateurs d’exercices (chaque cours
   ajoute sa section depuis i18n/fr/<fichier>.js) · words : nombre écrit en lettres
   · num : séparateurs · sym : signes des opérations · ordAbbr : 1er, 2e…
   Typographie (Imprimerie nationale) : espace fine insécable (U+202F) avant ; : ! ? et %,
   espace insécable (U+00A0) à l’intérieur des guillemets « » et avant une unité (5 km).
   Voir auditoria/wikiaula/traduccion/MOTOR.md et traduccion/fr/ENCARGO_FR.md. */
"use strict";
(function () {
const WA = window.WA = window.WA || {};
WA.I18N = WA.I18N || {};

// ── Nombres en lettres (jusqu’à 999 999 999), orthographe rectifiée de 1990 ──
// Traits d’union entre tous les numéraux (vingt-et-un, deux-cent-cinq, mille-deux-cents) ;
// « vingt » et « cent » multipliés prennent un s quand rien ne les suit (quatre-vingts,
// deux-cents), ni « mille » (deux-cent-mille), mais devant « millions », qui est un nom,
// si (deux-cents millions). « mille » est invariable ; « million » est un nom (séparé par
// une espace et au pluriel).
const U = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix",
  "onze", "douze", "treize", "quatorze", "quinze", "seize"];
const T = ["", "", "vingt", "trente", "quarante", "cinquante", "soixante"];
// fin : rien ne suit dans le nombre (pluriel de quatre-vingts)
function below100(n, fin) {
  if (n <= 16) return U[n];
  if (n < 20) return "dix-" + U[n - 10];
  const t = Math.floor(n / 10), u = n % 10;
  if (t <= 6) return T[t] + (u === 0 ? "" : u === 1 ? "-et-un" : "-" + U[u]);
  if (t === 7) return "soixante-" + (u === 1 ? "et-onze" : below100(10 + u));
  if (t === 8) return u === 0 ? "quatre-vingt" + (fin ? "s" : "") : "quatre-vingt-" + U[u];
  return "quatre-vingt-" + below100(10 + u);   // 90–99
}
function below1000(n, fin) {
  const c = Math.floor(n / 100), r = n % 100;
  const parts = [];
  if (c) parts.push(c === 1 ? "cent" : U[c] + "-cent" + (fin && !r ? "s" : ""));
  if (r) parts.push(below100(r, fin));
  return parts.join("-");
}
function words(n) {
  if (n === 0) return "zéro";
  const mill = Math.floor(n / 1e6), th = Math.floor((n % 1e6) / 1000), r = n % 1000;
  const low = [];
  if (th) low.push(th === 1 ? "mille" : below1000(th, false) + "-mille");
  if (r) low.push(below1000(r, true));
  const out = [];
  if (mill) out.push(mill === 1 ? "un million" : below1000(mill, true) + " millions");
  if (low.length) out.push(low.join("-"));
  return out.join(" ");
}
// Noms des fonctions trigonométriques : espagnol → France (sin, tan… comme les manuels français ;
// « cotan » n’est pas au programme : on garde \cot, qu’écrit LaTeX)
const FN = { sen: "sin", tg: "tan", arcsen: "arcsin", arctg: "arctan", arccotg: "arccot", cotg: "cot", cosec: "csc" };

WA.I18N.fr = {
  words,
  // Centaine lue quand d’autres chiffres suivent : 200 + 5 → « deux-cent » (deux-cent-cinq), sans s
  wordsBefore: n => words(n).replace(/s$/, ""),
  // Ordinaux abrégés : 1er, 1re, 2e, 3e… avec la lettre en exposant (HTML ; dans un dessin SVG, sans <sup>)
  ordAbbr: (n, fem) => `${n}<sup>${n === 1 ? (fem ? "re" : "er") : "e"}</sup>`,
  // Séparateurs : 12 500,75. Groupement dès 4 chiffres (1 000), espace fine insécable.
  // Années, codes et numéros de page ne passent pas par H.n (sinon « 2 026 »).
  // list : séparateur des listes de la réponse (1 ; 2 ; 4), la virgule étant décimale.
  num: { group: " ", decimal: ",", groupMin: 4, list: " ; " },
  // Réponse des cases : « x : 3 ; y : 6 » (espace fine avant le deux-points)
  fields: { colon: " : ", sep: " ; " },
  // Signes : × pour multiplier à tous les niveaux (jamais « · »), « : » pour diviser (comme l’espagnol),
  // × avec espaces dans la notation scientifique (6,02 × 10²³)
  sym: { mul: "×", times: "×", div: ":", sci: "×", sciSpace: true },
  // Argent (H.money, H.cents, SVG.money ; voir MOTOR.md) : euros comme en espagnol, symbole après
  // une espace insécable (2,50 €), centimes « c » comme dans les manuels de l’école (46 c)
  // Unidades escritas con su nombre en las respuestas (wikiaula.js, unitKey): raíces de palabra, sin depender del plural
  units: {
    re: [[/\bpour ?cent\b/gi, "%"], [/\bdegrés? celsius\b/gi, "°C"], [/ par /gi, "/"], [/ (?:au carré|carrée?s?)(?![\p{L}])/giu, "^2"], [/ (?:au cube|cubes?)(?![\p{L}])/giu, "^3"]],
    words: { m: "mètre", cm: "centimètre", mm: "millimètre", km: "kilomètre", dm: "décimètre", dam: "décamètre", hm: "hectomètre", nm: "nanomètre", g: "gramme", kg: "kilogramme kilo", mg: "milligramme", t: "tonne", L: "litre l", mL: "millilitre ml", cL: "centilitre cl", dL: "décilitre dl", s: "seconde sec", min: "minute", h: "heure", N: "newton", J: "joule", kJ: "kilojoule", W: "watt", V: "volt", A: "ampère", Pa: "pascal", Hz: "hertz", K: "kelvin", M: "molaire", atm: "atmosphère", rad: "radian", "Ω": "ohm", "°": "degré", "€": "euro" }
  },
  money: { code: "EUR", sym: "€", before: false, space: " ", cent: " c", coins: [1, 2, 5, 10, 20, 50, 100, 200], bills: [500, 1000, 2000, 5000, 10000, 20000, 50000], typed: /€|euros?|EUR/gi },
  // Heures (H.time) : 19 h 05, 8 h, 14 h 30 (un écran d’horloge numérique s’écrit 19:05 :
  // le texte du générateur le décide, p. ex. S.m2.ampm = false)
  time: (h, m) => m ? `${h} h ${String(m).padStart(2, "0")}` : `${h} h`,
  // Les générateurs écrivent les fonctions à l’espagnole (sen, tg…) : notation française
  genText: s => s
    .replace(/\\operatorname\{(arcsen|arctg|arccotg|cotg|cosec|sen|tg)\}/g, (m, f) => f === "arccotg" ? "\\operatorname{arccot}" : "\\" + FN[f] + " ")
    .replace(/(^|[^\\A-Za-zÀ-ÿ])(arcsen|arctg|arccotg|cotg|cosec|sen|tg)(?![A-Za-zÀ-ÿ])/g, (m, a, f) => a + FN[f]),
  stage: g => ["CP", "CE1", "CE2", "CM1", "CM2", "6e", "5e", "4e", "3e", "Seconde", "Première", "Terminale"][g - 1] || `Année ${g}`,
  ui: {
    site: "Offlined WikiAula",
    tagline: "La classe libre",
    grade: "Année {g}",
    mastery: ["Pas commencé", "Essayé", "Familiarisé", "Compétent", "Maîtrisé"],
    masteryHelp: "Entraîne-toi pour monter de niveau : Familiarisé (50 %), Compétent (80 %) et Maîtrisé (80 % un autre jour, dans la révision ou dans le test de l’unité).",
    level: "Niveau {n}",
    xp: "{n} XP",
    streak: "{n} jours d’affilée",
    streak1: "1 jour d’affilée",
    goal: "Objectif du jour : {a}/{b} XP",
    goalDone: "Objectif du jour atteint !",
    practice: "Entraînement",
    practiceStart: "Commencer l’entraînement",
    practiceNoLoad: "Les exercices n’ont pas pu être chargés. Recharge la page ; si cela ne change rien, le fichier du cours est peut-être incomplet et il faut le télécharger à nouveau.",
    reload: "Recharger la page",
    practiceAgain: "S’entraîner encore",
    practiceIntro: "{n} exercices différents à chaque fois. Ceux que tu rates reviennent plus tard dans la révision.",
    check: "Vérifier",
    next: "Continuer",
    finish: "Voir le résultat",
    correct: "C’est juste !",
    wrong: "Ce n’est pas ça.",
    rightAnswer: "La bonne réponse : {a}",
    yourAnswer: "Ta réponse : {a}",
    showSolution: "Voir la solution",
    solution: "Solution",
    empty: "Écris une réponse",
    combo: "{n} bonnes réponses d’affilée",
    questionOf: "Exercice {a} sur {b}",
    result: "Résultat",
    score: "{a} bonnes réponses sur {b}",
    xpEarned: "+{n} XP",
    masteryUp: "Tu passes au niveau {m} !",
    masteryKeep: "Niveau : {m}",
    perfect: "Séance parfaite !",
    nextLesson: "Leçon suivante",
    backPortal: "Retour au cours",
    askTutor: "Demande à Michael Knowledge",
    askTutorLesson: "Demande une explication à Michael Knowledge",
    aiName: "Michael Knowledge",
    aiChecking: "Vérification de ta réponse",
    aiThinking: "Réflexion en cours",
    aiWaking: "Préparation",
    aiQueued: "Fin d’une autre réponse en cours",
    aiSecs: "{n} s",
    aiSkip: "Passer",
    aiContinue: "Continuer à parler avec Michael Knowledge",
    aiFailed: "Michael Knowledge n’a pas pu vérifier ta réponse.",
    aiFailedExplain: "Michael Knowledge n’a pas pu répondre pour le moment.",
    yes: "Oui", no: "Non",
    close: "Fermer",
    hintList: "Sépare les nombres par des points-virgules. Exemple : 1 ; 2 ; 4",
    hintListSemi: "Sépare les nombres par des points-virgules. Exemple : 0,5 ; 2 ; −3",
    hintNum: "Écris les nombres décimaux avec une virgule. Exemple : 2,5",
    hintFrac: "Écris la fraction avec une barre. Exemple : 3/4",
    hintExpr: "Exemple : 3x^2 − 2x + 1 (^ pour les puissances)",
    hintFactors: "Écris les facteurs premiers avec des puissances. Exemple : 2^3 × 5",
    hintMulti: "Coche toutes les bonnes réponses",
    unitTest: "Test de l’unité",
    unitTestIntro: "{n} exercices sur toutes les leçons de l’unité. Obtiens 75 % pour gagner la médaille.",
    unitTestStart: "Commencer le test",
    unitPassed: "Test réussi ! Tu as gagné la médaille de l’unité.",
    unitFailed: "Il te faut 75 % pour réussir le test. Révise et réessaie !",
    unitMedal: "Médaille gagnée",
    lessons: "Leçons",
    lessonN: "Leçon {a} sur {b}",
    unitN: "Unité {n}",
    continueHere: "Continue ici",
    soon: "En préparation",
    mastered: "{a} sur {b} maîtrisées",
    cardLesson: "Leçon {n}",
    cardMin: "{n} min",
    cardExt: "Approfondissement",
    cardBest: "Meilleur résultat : {n} %",
    cardSessions: "{n} entraînements",
    cardSessions1: "1 entraînement",
    cardReview: "À réviser",
    cardUnitTodo: "Réussis les leçons et gagne la médaille",
    scNone: "Pas commencé",
    scMastered: "{a} sur {b} maîtrisées",
    review: "Révision",
    reviewDue: "Tu as {n} leçons à réviser aujourd’hui.",
    reviewDue1: "Tu as 1 leçon à réviser aujourd’hui.",
    reviewNone: "Rien à réviser pour l’instant. Reviens demain !",
    reviewStart: "Commencer la révision",
    reviewFree: "Révision libre",
    reviewFreeIntro: "Des exercices mélangés des leçons que tu as déjà travaillées.",
    reviewEmpty: "Quand tu t’entraîneras sur une leçon, ses révisions apparaîtront ici.",
    reviewDone: "Révision terminée !",
    toastAch: "Succès débloqué !",
    toastXp: "+{n} XP",
    myProgress: "Ma progression",
    totalXp: "Expérience",
    answers: "Réponses",
    accuracy: "Réussite",
    bestStreak: "Meilleure série",
    days: "{n} jours",
    days1: "1 jour",
    achievements: "Succès",
    courses: "Cours",
    activity: "Activité des dernières semaines",
    dailyGoal: "Objectif quotidien",
    goalOpts: { 20: "Tranquille · 20 XP", 50: "Normal · 50 XP", 100: "Intense · 100 XP" },
    exportBtn: "Enregistrer une copie de ma progression",
    importBtn: "Charger une copie de ma progression",
    importOk: "Progression chargée.",
    importBad: "Ce fichier n’est pas une copie d’Offlined WikiAula.",
    resetBtn: "Effacer toute ma progression",
    resetAsk: "Veux-tu vraiment effacer toute ta progression dans Offlined WikiAula ? C’est irréversible.",
    savedLocal: "Ta progression est enregistrée dans ce navigateur. Enregistres-en une copie de temps en temps pour ne pas la perdre.",
    savedOfflined: "Ta progression est enregistrée dans ton profil Offlined.",
    continueLast: "Continuer : {t}",
    startCourse: "Commencer le cours",
    seenOk: "Leçon lue",
    noJs: "Active JavaScript pour t’entraîner avec de nouveaux exercices à chaque fois.",
  },
  ach: {
    first: ["Premier pas", "Termine ton premier entraînement"],
    perfect: ["Sans faute", "Fais un entraînement sans erreur"],
    combo10: ["Inarrêtable", "Enchaîne 10 bonnes réponses d’affilée"],
    streak3: ["Régularité", "Entraîne-toi 3 jours d’affilée"],
    streak7: ["Une semaine", "Entraîne-toi 7 jours d’affilée"],
    streak30: ["Un mois", "Entraîne-toi 30 jours d’affilée"],
    master1: ["Maîtrise", "Maîtrise ta première leçon"],
    master10: ["Expert", "Maîtrise 10 leçons"],
    unit1: ["Médaille", "Réussis ton premier test d’unité"],
    answers100: ["Cent", "Réponds à 100 exercices"],
    answers1000: ["Mille", "Réponds à 1 000 exercices"],
    review1: ["Mémoire", "Termine une révision"],
    reader10: ["Lecteur", "Lis 10 leçons"],
    goal7: ["Objectif atteint", "Atteins ton objectif quotidien 7 jours"],
    course: ["Cours complet", "Maîtrise toutes les leçons d’un cours"],
  },

  // ── Générateurs d’exercices ─────────────────────────────────────────────
  gen: {
    yesno: ["Oui", "Non"],
  },
};
})();
