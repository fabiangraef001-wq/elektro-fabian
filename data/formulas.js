/* data/formulas.js – Formelsammlung. Jede Formel hat einen eingebauten Rechner (js/calc.js).
   F(id, kapitel, stufe, titel, tex, vars, lösungen, hinweis, lektion)
   Stufe: 1 Grundlagen, 2 Fortgeschritten, 3 Prüfung/Anwendung
   vars:  [schlüssel, tex, name, einheit, {np:1 = ohne Vorsatz, rng:[min,max] für Selbsttest}]
   lösungen: { schlüssel: [umgestellte Formel (tex), Funktion(v)] }                                   */
(function (g) {
  'use strict';
  const EL = g.EL, T = String.raw;
  const PI = Math.PI, sq = Math.sqrt, rad = x => x * PI / 180, deg = x => x * 180 / PI;
  const MU0 = 4 * PI * 1e-7, EPS0 = 8.854187817e-12;
  const NP = { np: 1 };

  EL.chapters.push(
    { id: 'gleich', t: 'Gleichstrom' }, { id: 'leiter', t: 'Leiter und Widerstand' },
    { id: 'energie', t: 'Arbeit, Wirkungsgrad, Wärme' }, { id: 'feld', t: 'Magnetismus und Induktion' },
    { id: 'kond', t: 'Kondensator' }, { id: 'wechsel', t: 'Wechselstrom' },
    { id: 'leistung', t: 'Wechselstromleistung und Kompensation' }, { id: 'dreh', t: 'Drehstrom' },
    { id: 'trafo', t: 'Transformator' }, { id: 'motor', t: 'Motoren' },
    { id: 'schutz', t: 'Schutz und Prüfen' }, { id: 'leitung', t: 'Leitungsberechnung' },
    { id: 'elektronik', t: 'Elektronik' }, { id: 'mess', t: 'Messtechnik' }, { id: 'steuer', t: 'Steuerung und Signale' }
  );

  function F(id, ch, lv, title, tex, vars, solves, note, lesson) {
    EL.formulas.push({
      id, ch, lv, title, tex, note: note || '', lesson: lesson || '',
      vars: vars.map(a => {
        const o = a[4] || {};
        return { k: a[0], tex: a[1], name: a[2], unit: a[3] || '', noPrefix: !!(o.np || !a[3] || a[3] === '%' || a[3] === '°'), rng: o.rng };
      }),
      eq: Object.fromEntries(Object.entries(solves).map(([k, s]) => [k, s[0]])),
      fn: Object.fromEntries(Object.entries(solves).map(([k, s]) => [k, s[1]]))
    });
  }

  /* ===== Gleichstrom ===== */
  F('ohm', 'gleich', 1, 'Ohmsches Gesetz', T`R = \frac{U}{I}`,
    [['U', 'U', 'Spannung', 'V'], ['I', 'I', 'Stromstärke', 'A'], ['R', 'R', 'Widerstand', 'Ω']],
    { U: [T`U = R \cdot I`, v => v.R * v.I], I: [T`I = \frac{U}{R}`, v => v.U / v.R], R: [T`R = \frac{U}{I}`, v => v.U / v.I] },
    'Merkdreieck: U steht oben, R und I unten. Zuhalten, was du suchst.', 'ohm');
  F('ladung', 'gleich', 1, 'Ladung und Stromstärke', T`Q = I \cdot t`,
    [['Q', 'Q', 'Ladungsmenge', 'C'], ['I', 'I', 'Stromstärke', 'A'], ['t', 't', 'Zeit', 's']],
    { Q: [T`Q = I \cdot t`, v => v.I * v.t], I: [T`I = \frac{Q}{t}`, v => v.Q / v.t], t: [T`t = \frac{Q}{I}`, v => v.Q / v.I] },
    '1 C = 1 As. Ein Akku mit 2 Ah hat 7200 C gespeichert.', 'strom');
  F('p-ui', 'gleich', 1, 'Elektrische Leistung', T`P = U \cdot I`,
    [['P', 'P', 'Leistung', 'W'], ['U', 'U', 'Spannung', 'V'], ['I', 'I', 'Stromstärke', 'A']],
    { P: [T`P = U \cdot I`, v => v.U * v.I], U: [T`U = \frac{P}{I}`, v => v.P / v.I], I: [T`I = \frac{P}{U}`, v => v.P / v.U] },
    'Gilt für Gleichstrom und für ohmsche Last im Wechselstromnetz.', 'leistung');
  F('p-i2r', 'gleich', 1, 'Leistung aus Strom und Widerstand', T`P = I^2 \cdot R`,
    [['P', 'P', 'Leistung', 'W'], ['I', 'I', 'Stromstärke', 'A'], ['R', 'R', 'Widerstand', 'Ω']],
    { P: [T`P = I^2 \cdot R`, v => v.I * v.I * v.R], I: [T`I = \sqrt{\frac{P}{R}}`, v => sq(v.P / v.R)], R: [T`R = \frac{P}{I^2}`, v => v.P / (v.I * v.I)] },
    'Der Strom geht quadratisch ein: doppelter Strom = vierfache Verlustwärme im Leiter.', 'leistung');
  F('p-u2r', 'gleich', 1, 'Leistung aus Spannung und Widerstand', T`P = \frac{U^2}{R}`,
    [['P', 'P', 'Leistung', 'W'], ['U', 'U', 'Spannung', 'V'], ['R', 'R', 'Widerstand', 'Ω']],
    { P: [T`P = \frac{U^2}{R}`, v => v.U * v.U / v.R], U: [T`U = \sqrt{P \cdot R}`, v => sq(v.P * v.R)], R: [T`R = \frac{U^2}{P}`, v => v.U * v.U / v.P] },
    'Beispiel: Heizstab 2000 W an 230 V hat R = 26,45 Ω.', 'leistung');
  F('r-reihe', 'gleich', 1, 'Reihenschaltung: Gesamtwiderstand', T`R_{ges} = R_1 + R_2 + R_3`,
    [['Rg', 'R_{ges}', 'Gesamtwiderstand', 'Ω'], ['R1', 'R_1', 'Widerstand 1', 'Ω'], ['R2', 'R_2', 'Widerstand 2', 'Ω'], ['R3', 'R_3', 'Widerstand 3', 'Ω']],
    { Rg: [T`R_{ges} = R_1 + R_2 + R_3`, v => v.R1 + v.R2 + v.R3], R1: [T`R_1 = R_{ges} - R_2 - R_3`, v => v.Rg - v.R2 - v.R3],
      R2: [T`R_2 = R_{ges} - R_1 - R_3`, v => v.Rg - v.R1 - v.R3], R3: [T`R_3 = R_{ges} - R_1 - R_2`, v => v.Rg - v.R1 - v.R2] },
    'Nur zwei Widerstände? Trage bei $R_3$ eine 0 ein.', 'reihe');
  F('r-par2', 'gleich', 1, 'Parallelschaltung: zwei Widerstände', T`R_{ges} = \frac{R_1 \cdot R_2}{R_1 + R_2}`,
    [['Rg', 'R_{ges}', 'Gesamtwiderstand', 'Ω'], ['R1', 'R_1', 'Widerstand 1', 'Ω'], ['R2', 'R_2', 'Widerstand 2', 'Ω']],
    { Rg: [T`R_{ges} = \frac{R_1 \cdot R_2}{R_1 + R_2}`, v => v.R1 * v.R2 / (v.R1 + v.R2)],
      R1: [T`R_1 = \frac{R_{ges} \cdot R_2}{R_2 - R_{ges}}`, v => v.Rg * v.R2 / (v.R2 - v.Rg)],
      R2: [T`R_2 = \frac{R_{ges} \cdot R_1}{R_1 - R_{ges}}`, v => v.Rg * v.R1 / (v.R1 - v.Rg)] },
    'Der Gesamtwiderstand ist immer kleiner als der kleinste Einzelwiderstand.', 'parallel');
  F('r-par3', 'gleich', 1, 'Parallelschaltung: drei Widerstände', T`\frac{1}{R_{ges}} = \frac{1}{R_1} + \frac{1}{R_2} + \frac{1}{R_3}`,
    [['Rg', 'R_{ges}', 'Gesamtwiderstand', 'Ω'], ['R1', 'R_1', 'Widerstand 1', 'Ω'], ['R2', 'R_2', 'Widerstand 2', 'Ω'], ['R3', 'R_3', 'Widerstand 3', 'Ω']],
    { Rg: [T`R_{ges} = \frac{1}{\frac{1}{R_1} + \frac{1}{R_2} + \frac{1}{R_3}}`, v => 1 / (1 / v.R1 + 1 / v.R2 + 1 / v.R3)],
      R1: [T`R_1 = \frac{1}{\frac{1}{R_{ges}} - \frac{1}{R_2} - \frac{1}{R_3}}`, v => 1 / (1 / v.Rg - 1 / v.R2 - 1 / v.R3)],
      R2: [T`R_2 = \frac{1}{\frac{1}{R_{ges}} - \frac{1}{R_1} - \frac{1}{R_3}}`, v => 1 / (1 / v.Rg - 1 / v.R1 - 1 / v.R3)],
      R3: [T`R_3 = \frac{1}{\frac{1}{R_{ges}} - \frac{1}{R_1} - \frac{1}{R_2}}`, v => 1 / (1 / v.Rg - 1 / v.R1 - 1 / v.R2)] },
    'Einfacher über den Leitwert: $G_{ges} = G_1 + G_2 + G_3$.', 'parallel');
  F('leitwert', 'gleich', 1, 'Leitwert', T`G = \frac{1}{R}`,
    [['G', 'G', 'Leitwert', 'S'], ['R', 'R', 'Widerstand', 'Ω']],
    { G: [T`G = \frac{1}{R}`, v => 1 / v.R], R: [T`R = \frac{1}{G}`, v => 1 / v.G] },
    '1 S (Siemens) = 1 / Ω. Bei Parallelschaltung addieren sich die Leitwerte.', 'parallel');
  F('uteiler', 'gleich', 1, 'Spannungsteiler (unbelastet)', T`U_2 = U \cdot \frac{R_2}{R_1 + R_2}`,
    [['U2', 'U_2', 'Teilspannung an R2', 'V'], ['U', 'U', 'Gesamtspannung', 'V'], ['R1', 'R_1', 'Widerstand 1', 'Ω'], ['R2', 'R_2', 'Widerstand 2', 'Ω']],
    { U2: [T`U_2 = U \cdot \frac{R_2}{R_1 + R_2}`, v => v.U * v.R2 / (v.R1 + v.R2)],
      U: [T`U = U_2 \cdot \frac{R_1 + R_2}{R_2}`, v => v.U2 * (v.R1 + v.R2) / v.R2],
      R1: [T`R_1 = R_2 \cdot \left(\frac{U}{U_2} - 1\right)`.replace(/\\left|\\right/g, ''), v => v.R2 * (v.U / v.U2 - 1)],
      R2: [T`R_2 = \frac{R_1 \cdot U_2}{U - U_2}`, v => v.R1 * v.U2 / (v.U - v.U2)] },
    'Die größere Teilspannung liegt am größeren Widerstand. Gilt nur ohne Last am Abgriff.', 'kirchhoff');
  F('iteiler', 'gleich', 2, 'Stromteiler (zwei parallele Zweige)', T`I_1 = I \cdot \frac{R_2}{R_1 + R_2}`,
    [['I1', 'I_1', 'Strom durch R1', 'A'], ['I', 'I', 'Gesamtstrom', 'A'], ['R1', 'R_1', 'Widerstand 1', 'Ω'], ['R2', 'R_2', 'Widerstand 2', 'Ω']],
    { I1: [T`I_1 = I \cdot \frac{R_2}{R_1 + R_2}`, v => v.I * v.R2 / (v.R1 + v.R2)],
      I: [T`I = I_1 \cdot \frac{R_1 + R_2}{R_2}`, v => v.I1 * (v.R1 + v.R2) / v.R2],
      R1: [T`R_1 = R_2 \cdot \left(\frac{I}{I_1} - 1\right)`.replace(/\\left|\\right/g, ''), v => v.R2 * (v.I / v.I1 - 1)],
      R2: [T`R_2 = \frac{R_1 \cdot I_1}{I - I_1}`, v => v.R1 * v.I1 / (v.I - v.I1)] },
    'Der größere Strom fließt durch den kleineren Widerstand (Weg des geringsten Widerstands).', 'kirchhoff');

  /* ===== Leiter ===== */
  F('r-leiter', 'leiter', 1, 'Widerstand eines Leiters (mit ρ)', T`R = \frac{\rho \cdot l}{A}`,
    [['R', 'R', 'Leiterwiderstand', 'Ω'], ['rho', '\\rho', 'spezifischer Widerstand', 'Ω·mm²/m', NP], ['l', 'l', 'Leiterlänge', 'm'], ['A', 'A', 'Querschnitt', 'mm²', NP]],
    { R: [T`R = \frac{\rho \cdot l}{A}`, v => v.rho * v.l / v.A], rho: [T`\rho = \frac{R \cdot A}{l}`, v => v.R * v.A / v.l],
      l: [T`l = \frac{R \cdot A}{\rho}`, v => v.R * v.A / v.rho], A: [T`A = \frac{\rho \cdot l}{R}`, v => v.rho * v.l / v.R] },
    'Kupfer: ρ ≈ 0,0178 Ω·mm²/m. Länge zählt hin und zurück, wenn du den ganzen Stromkreis meinst!', 'leiterR');
  F('r-kappa', 'leiter', 1, 'Widerstand eines Leiters (mit κ)', T`R = \frac{l}{\kappa \cdot A}`,
    [['R', 'R', 'Leiterwiderstand', 'Ω'], ['l', 'l', 'Leiterlänge', 'm'], ['kappa', '\\kappa', 'elektrische Leitfähigkeit', 'm/(Ω·mm²)', NP], ['A', 'A', 'Querschnitt', 'mm²', NP]],
    { R: [T`R = \frac{l}{\kappa \cdot A}`, v => v.l / (v.kappa * v.A)], l: [T`l = R \cdot \kappa \cdot A`, v => v.R * v.kappa * v.A],
      kappa: [T`\kappa = \frac{l}{R \cdot A}`, v => v.l / (v.R * v.A)], A: [T`A = \frac{l}{\kappa \cdot R}`, v => v.l / (v.kappa * v.R)] },
    'Kupfer: κ ≈ 56 m/(Ω·mm²), Aluminium: κ ≈ 36. Es gilt κ = 1/ρ.', 'leiterR');
  F('r-temp', 'leiter', 2, 'Widerstand bei Temperaturänderung', T`R_{\vartheta} = R_{20} \cdot (1 + \alpha \cdot \Delta\vartheta)`,
    [['Rt', 'R_{\\vartheta}', 'Widerstand bei Temperatur ϑ', 'Ω'], ['R20', 'R_{20}', 'Widerstand bei 20 °C', 'Ω'], ['a', '\\alpha', 'Temperaturbeiwert', '1/K', NP], ['dT', '\\Delta\\vartheta', 'Temperaturänderung', 'K', NP]],
    { Rt: [T`R_{\vartheta} = R_{20} \cdot (1 + \alpha \cdot \Delta\vartheta)`, v => v.R20 * (1 + v.a * v.dT)],
      R20: [T`R_{20} = \frac{R_{\vartheta}}{1 + \alpha \cdot \Delta\vartheta}`, v => v.Rt / (1 + v.a * v.dT)],
      a: [T`\alpha = \frac{R_{\vartheta}/R_{20} - 1}{\Delta\vartheta}`, v => (v.Rt / v.R20 - 1) / v.dT],
      dT: [T`\Delta\vartheta = \frac{R_{\vartheta}/R_{20} - 1}{\alpha}`, v => (v.Rt / v.R20 - 1) / v.a] },
    'Kupfer: α ≈ 0,0039 1/K. Δϑ = ϑ − 20 °C. Warme Wicklung = größerer Widerstand.', 'leiterR');

  /* ===== Energie ===== */
  F('arbeit', 'energie', 1, 'Elektrische Arbeit (Energie)', T`W = P \cdot t`,
    [['W', 'W', 'Arbeit', 'Wh'], ['P', 'P', 'Leistung', 'W'], ['t', 't', 'Zeit', 'h', NP]],
    { W: [T`W = P \cdot t`, v => v.P * v.t], P: [T`P = \frac{W}{t}`, v => v.W / v.t], t: [T`t = \frac{W}{P}`, v => v.W / v.P] },
    '1 kWh = 1000 Wh = 3,6 MJ. Zeit in Stunden einsetzen.', 'leistung');
  F('kosten', 'energie', 1, 'Energiekosten', T`K = W \cdot p`,
    [['K', 'K', 'Kosten', '€', NP], ['W', 'W', 'Arbeit', 'kWh', NP], ['p', 'p', 'Preis je kWh', '€/kWh', NP]],
    { K: [T`K = W \cdot p`, v => v.W * v.p], W: [T`W = \frac{K}{p}`, v => v.K / v.p], p: [T`p = \frac{K}{W}`, v => v.K / v.W] },
    'Arbeit in kWh, Preis in €/kWh.', 'leistung');
  F('eta', 'energie', 1, 'Wirkungsgrad', T`\eta = \frac{P_{ab}}{P_{zu}}`,
    [['eta', '\\eta', 'Wirkungsgrad (0 bis 1)', '', { rng: [0.3, 0.95] }], ['Pab', 'P_{ab}', 'abgegebene Leistung', 'W'], ['Pzu', 'P_{zu}', 'zugeführte Leistung', 'W']],
    { eta: [T`\eta = \frac{P_{ab}}{P_{zu}}`, v => v.Pab / v.Pzu], Pab: [T`P_{ab} = \eta \cdot P_{zu}`, v => v.eta * v.Pzu], Pzu: [T`P_{zu} = \frac{P_{ab}}{\eta}`, v => v.Pab / v.eta] },
    'η ist immer kleiner als 1 (also unter 100 %). Die Differenz ist Verlustleistung (meist Wärme).', 'leistung');
  F('eta-ges', 'energie', 2, 'Gesamtwirkungsgrad (zwei Stufen)', T`\eta_{ges} = \eta_1 \cdot \eta_2`,
    [['eg', '\\eta_{ges}', 'Gesamtwirkungsgrad', '', { rng: [0.3, 0.9] }], ['e1', '\\eta_1', 'Wirkungsgrad Stufe 1', '', { rng: [0.5, 0.99] }], ['e2', '\\eta_2', 'Wirkungsgrad Stufe 2', '', { rng: [0.5, 0.99] }]],
    { eg: [T`\eta_{ges} = \eta_1 \cdot \eta_2`, v => v.e1 * v.e2], e1: [T`\eta_1 = \frac{\eta_{ges}}{\eta_2}`, v => v.eg / v.e2], e2: [T`\eta_2 = \frac{\eta_{ges}}{\eta_1}`, v => v.eg / v.e1] },
    'Beispiel: Frequenzumrichter (0,97) und Motor (0,90) ergeben zusammen 0,873.', 'leistung');
  F('waerme', 'energie', 2, 'Wärmemenge', T`Q = c \cdot m \cdot \Delta\vartheta`,
    [['Q', 'Q', 'Wärmemenge', 'J'], ['c', 'c', 'spezifische Wärmekapazität', 'J/(kg·K)', NP], ['m', 'm', 'Masse', 'kg', NP], ['dT', '\\Delta\\vartheta', 'Temperaturdifferenz', 'K', NP]],
    { Q: [T`Q = c \cdot m \cdot \Delta\vartheta`, v => v.c * v.m * v.dT], c: [T`c = \frac{Q}{m \cdot \Delta\vartheta}`, v => v.Q / (v.m * v.dT)],
      m: [T`m = \frac{Q}{c \cdot \Delta\vartheta}`, v => v.Q / (v.c * v.dT)], dT: [T`\Delta\vartheta = \frac{Q}{c \cdot m}`, v => v.Q / (v.c * v.m)] },
    'Wasser: c = 4190 J/(kg·K). 1 Liter Wasser ≈ 1 kg.', 'leistung');
  F('aufheizen', 'energie', 3, 'Aufheizzeit von Wasser (Boiler, Heizstab)', T`t = \frac{c \cdot m \cdot \Delta\vartheta}{P \cdot \eta}`,
    [['t', 't', 'Aufheizzeit', 's', NP], ['m', 'm', 'Wassermasse', 'kg', NP], ['dT', '\\Delta\\vartheta', 'Temperaturanstieg', 'K', NP], ['P', 'P', 'Heizleistung', 'W'], ['eta', '\\eta', 'Wirkungsgrad', '', { rng: [0.6, 0.99] }]],
    { t: [T`t = \frac{c \cdot m \cdot \Delta\vartheta}{P \cdot \eta}`, v => 4190 * v.m * v.dT / (v.P * v.eta)], m: [T`m = \frac{t \cdot P \cdot \eta}{c \cdot \Delta\vartheta}`, v => v.t * v.P * v.eta / (4190 * v.dT)],
      dT: [T`\Delta\vartheta = \frac{t \cdot P \cdot \eta}{c \cdot m}`, v => v.t * v.P * v.eta / (4190 * v.m)], P: [T`P = \frac{c \cdot m \cdot \Delta\vartheta}{t \cdot \eta}`, v => 4190 * v.m * v.dT / (v.t * v.eta)],
      eta: [T`\eta = \frac{c \cdot m \cdot \Delta\vartheta}{t \cdot P}`, v => 4190 * v.m * v.dT / (v.t * v.P)] },
    'Hier ist c = 4190 J/(kg·K) schon eingebaut (Wasser). Zeit in Sekunden.', 'leistung');

  /* ===== Magnetismus ===== */
  F('theta', 'feld', 2, 'Durchflutung', T`\Theta = I \cdot N`,
    [['Th', '\\Theta', 'Durchflutung', 'A'], ['I', 'I', 'Stromstärke', 'A'], ['N', 'N', 'Windungszahl', '', { rng: [10, 1000] }]],
    { Th: [T`\Theta = I \cdot N`, v => v.I * v.N], I: [T`I = \frac{\Theta}{N}`, v => v.Th / v.N], N: [T`N = \frac{\Theta}{I}`, v => v.Th / v.I] },
    'Mehr Windungen oder mehr Strom = stärkeres Magnetfeld.', 'magnet');
  F('h-feld', 'feld', 2, 'Magnetische Feldstärke', T`H = \frac{I \cdot N}{l}`,
    [['H', 'H', 'Feldstärke', 'A/m', NP], ['I', 'I', 'Stromstärke', 'A'], ['N', 'N', 'Windungszahl', '', { rng: [10, 1000] }], ['l', 'l', 'mittlere Feldlinienlänge', 'm']],
    { H: [T`H = \frac{I \cdot N}{l}`, v => v.I * v.N / v.l], I: [T`I = \frac{H \cdot l}{N}`, v => v.H * v.l / v.N], N: [T`N = \frac{H \cdot l}{I}`, v => v.H * v.l / v.I], l: [T`l = \frac{I \cdot N}{H}`, v => v.I * v.N / v.H] },
    '', 'magnet');
  F('b-phi', 'feld', 2, 'Magnetische Flussdichte', T`B = \frac{\Phi}{A}`,
    [['B', 'B', 'Flussdichte', 'T'], ['Phi', '\\Phi', 'magnetischer Fluss', 'Vs'], ['A', 'A', 'Fläche', 'm²', NP]],
    { B: [T`B = \frac{\Phi}{A}`, v => v.Phi / v.A], Phi: [T`\Phi = B \cdot A`, v => v.B * v.A], A: [T`A = \frac{\Phi}{B}`, v => v.Phi / v.B] },
    '1 T = 1 Vs/m². Fläche in m² (1 cm² = 0,0001 m²).', 'magnet');
  F('u-ind-leiter', 'feld', 2, 'Induktion im bewegten Leiter', T`U_i = B \cdot l \cdot v`,
    [['Ui', 'U_i', 'induzierte Spannung', 'V'], ['B', 'B', 'Flussdichte', 'T'], ['l', 'l', 'wirksame Leiterlänge', 'm'], ['v', 'v', 'Geschwindigkeit', 'm/s', NP]],
    { Ui: [T`U_i = B \cdot l \cdot v`, v => v.B * v.l * v.v], B: [T`B = \frac{U_i}{l \cdot v}`, v => v.Ui / (v.l * v.v)], l: [T`l = \frac{U_i}{B \cdot v}`, v => v.Ui / (v.B * v.v)], v: [T`v = \frac{U_i}{B \cdot l}`, v => v.Ui / (v.B * v.l)] },
    'Prinzip des Generators: Leiter bewegt sich quer zum Magnetfeld.', 'induktion');
  F('u-ind-spule', 'feld', 2, 'Induktionsgesetz (Spule)', T`U_i = N \cdot \frac{\Delta\Phi}{\Delta t}`,
    [['Ui', 'U_i', 'induzierte Spannung', 'V'], ['N', 'N', 'Windungszahl', '', { rng: [10, 1000] }], ['dPhi', '\\Delta\\Phi', 'Flussänderung', 'Vs'], ['dt', '\\Delta t', 'Zeitraum', 's']],
    { Ui: [T`U_i = N \cdot \frac{\Delta\Phi}{\Delta t}`, v => v.N * v.dPhi / v.dt], N: [T`N = \frac{U_i \cdot \Delta t}{\Delta\Phi}`, v => v.Ui * v.dt / v.dPhi],
      dPhi: [T`\Delta\Phi = \frac{U_i \cdot \Delta t}{N}`, v => v.Ui * v.dt / v.N], dt: [T`\Delta t = \frac{N \cdot \Delta\Phi}{U_i}`, v => v.N * v.dPhi / v.Ui] },
    'Schnelle Flussänderung = große Spannung (Grundprinzip von Trafo und Generator).', 'induktion');
  F('l-spule', 'feld', 3, 'Induktivität einer langen Spule', T`L = \frac{\mu_0 \cdot \mu_r \cdot N^2 \cdot A}{l}`,
    [['L', 'L', 'Induktivität', 'H'], ['mur', '\\mu_r', 'Permeabilitätszahl', '', { rng: [1, 500] }], ['N', 'N', 'Windungszahl', '', { rng: [10, 1000] }], ['A', 'A', 'Spulenquerschnitt', 'm²', NP], ['l', 'l', 'Spulenlänge', 'm']],
    { L: [T`L = \frac{\mu_0 \cdot \mu_r \cdot N^2 \cdot A}{l}`, v => MU0 * v.mur * v.N * v.N * v.A / v.l], mur: [T`\mu_r = \frac{L \cdot l}{\mu_0 \cdot N^2 \cdot A}`, v => v.L * v.l / (MU0 * v.N * v.N * v.A)],
      N: [T`N = \sqrt{\frac{L \cdot l}{\mu_0 \cdot \mu_r \cdot A}}`, v => sq(v.L * v.l / (MU0 * v.mur * v.A))], A: [T`A = \frac{L \cdot l}{\mu_0 \cdot \mu_r \cdot N^2}`, v => v.L * v.l / (MU0 * v.mur * v.N * v.N)],
      l: [T`l = \frac{\mu_0 \cdot \mu_r \cdot N^2 \cdot A}{L}`, v => MU0 * v.mur * v.N * v.N * v.A / v.L] },
    'Magnetische Feldkonstante μ₀ = 4π·10⁻⁷ Vs/(Am) ist eingebaut. Die Windungszahl geht quadratisch ein.', 'induktion');
  F('u-selbst', 'feld', 2, 'Selbstinduktionsspannung', T`u_L = L \cdot \frac{\Delta i}{\Delta t}`,
    [['u', 'u_L', 'Spulenspannung', 'V'], ['L', 'L', 'Induktivität', 'H'], ['di', '\\Delta i', 'Stromänderung', 'A'], ['dt', '\\Delta t', 'Zeitraum', 's']],
    { u: [T`u_L = L \cdot \frac{\Delta i}{\Delta t}`, v => v.L * v.di / v.dt], L: [T`L = \frac{u_L \cdot \Delta t}{\Delta i}`, v => v.u * v.dt / v.di], di: [T`\Delta i = \frac{u_L \cdot \Delta t}{L}`, v => v.u * v.dt / v.L], dt: [T`\Delta t = \frac{L \cdot \Delta i}{u_L}`, v => v.L * v.di / v.u] },
    'Deshalb gibt es beim Abschalten einer Spule (Schütz, Relais) Spannungsspitzen: Freilaufdiode oder RC-Glied einsetzen.', 'induktion');
  F('w-spule', 'feld', 3, 'Energie im Magnetfeld einer Spule', T`W = \frac{1}{2} \cdot L \cdot I^2`,
    [['W', 'W', 'gespeicherte Energie', 'J'], ['L', 'L', 'Induktivität', 'H'], ['I', 'I', 'Strom', 'A']],
    { W: [T`W = \frac{1}{2} \cdot L \cdot I^2`, v => 0.5 * v.L * v.I * v.I], L: [T`L = \frac{2 \cdot W}{I^2}`, v => 2 * v.W / (v.I * v.I)], I: [T`I = \sqrt{\frac{2 \cdot W}{L}}`, v => sq(2 * v.W / v.L)] },
    '', 'induktion');

  /* ===== Kondensator ===== */
  F('q-cu', 'kond', 1, 'Ladung eines Kondensators', T`Q = C \cdot U`,
    [['Q', 'Q', 'Ladung', 'C'], ['C', 'C', 'Kapazität', 'F'], ['U', 'U', 'Spannung', 'V']],
    { Q: [T`Q = C \cdot U`, v => v.C * v.U], C: [T`C = \frac{Q}{U}`, v => v.Q / v.U], U: [T`U = \frac{Q}{C}`, v => v.Q / v.C] },
    '1 F = 1 C/V. Übliche Werte: pF, nF, µF, mF.', 'kondensator');
  F('c-platte', 'kond', 2, 'Plattenkondensator', T`C = \frac{\varepsilon_0 \cdot \varepsilon_r \cdot A}{d}`,
    [['C', 'C', 'Kapazität', 'F'], ['er', '\\varepsilon_r', 'Permittivitätszahl', '', { rng: [1, 10] }], ['A', 'A', 'Plattenfläche', 'm²', NP], ['d', 'd', 'Plattenabstand', 'm']],
    { C: [T`C = \frac{\varepsilon_0 \cdot \varepsilon_r \cdot A}{d}`, v => EPS0 * v.er * v.A / v.d], er: [T`\varepsilon_r = \frac{C \cdot d}{\varepsilon_0 \cdot A}`, v => v.C * v.d / (EPS0 * v.A)],
      A: [T`A = \frac{C \cdot d}{\varepsilon_0 \cdot \varepsilon_r}`, v => v.C * v.d / (EPS0 * v.er)], d: [T`d = \frac{\varepsilon_0 \cdot \varepsilon_r \cdot A}{C}`, v => EPS0 * v.er * v.A / v.C] },
    'Elektrische Feldkonstante ε₀ = 8,854·10⁻¹² As/(Vm) ist eingebaut. Große Fläche und kleiner Abstand = große Kapazität.', 'kondensator');
  F('c-par', 'kond', 1, 'Kondensatoren parallel', T`C_{ges} = C_1 + C_2 + C_3`,
    [['Cg', 'C_{ges}', 'Gesamtkapazität', 'F'], ['C1', 'C_1', 'Kapazität 1', 'F'], ['C2', 'C_2', 'Kapazität 2', 'F'], ['C3', 'C_3', 'Kapazität 3', 'F']],
    { Cg: [T`C_{ges} = C_1 + C_2 + C_3`, v => v.C1 + v.C2 + v.C3], C1: [T`C_1 = C_{ges} - C_2 - C_3`, v => v.Cg - v.C2 - v.C3], C2: [T`C_2 = C_{ges} - C_1 - C_3`, v => v.Cg - v.C1 - v.C3], C3: [T`C_3 = C_{ges} - C_1 - C_2`, v => v.Cg - v.C1 - v.C2] },
    'Umgekehrt wie bei Widerständen: parallel addiert sich die Kapazität.', 'kondensator');
  F('c-reihe', 'kond', 1, 'Kondensatoren in Reihe (zwei)', T`C_{ges} = \frac{C_1 \cdot C_2}{C_1 + C_2}`,
    [['Cg', 'C_{ges}', 'Gesamtkapazität', 'F'], ['C1', 'C_1', 'Kapazität 1', 'F'], ['C2', 'C_2', 'Kapazität 2', 'F']],
    { Cg: [T`C_{ges} = \frac{C_1 \cdot C_2}{C_1 + C_2}`, v => v.C1 * v.C2 / (v.C1 + v.C2)], C1: [T`C_1 = \frac{C_{ges} \cdot C_2}{C_2 - C_{ges}}`, v => v.Cg * v.C2 / (v.C2 - v.Cg)], C2: [T`C_2 = \frac{C_{ges} \cdot C_1}{C_1 - C_{ges}}`, v => v.Cg * v.C1 / (v.C1 - v.Cg)] },
    'Reihe macht die Gesamtkapazität kleiner als die kleinste Einzelkapazität, erhöht aber die zulässige Spannung.', 'kondensator');
  F('w-kond', 'kond', 2, 'Energie im Kondensator', T`W = \frac{1}{2} \cdot C \cdot U^2`,
    [['W', 'W', 'gespeicherte Energie', 'J'], ['C', 'C', 'Kapazität', 'F'], ['U', 'U', 'Spannung', 'V']],
    { W: [T`W = \frac{1}{2} \cdot C \cdot U^2`, v => 0.5 * v.C * v.U * v.U], C: [T`C = \frac{2 \cdot W}{U^2}`, v => 2 * v.W / (v.U * v.U)], U: [T`U = \sqrt{\frac{2 \cdot W}{C}}`, v => sq(2 * v.W / v.C)] },
    'Große Kondensatoren (Kompensation, Frequenzumrichter) bleiben nach dem Abschalten geladen – Entladezeit abwarten!', 'kondensator');
  F('tau-rc', 'kond', 2, 'Zeitkonstante RC-Glied', T`\tau = R \cdot C`,
    [['tau', '\\tau', 'Zeitkonstante', 's'], ['R', 'R', 'Widerstand', 'Ω'], ['C', 'C', 'Kapazität', 'F']],
    { tau: [T`\tau = R \cdot C`, v => v.R * v.C], R: [T`R = \frac{\tau}{C}`, v => v.tau / v.C], C: [T`C = \frac{\tau}{R}`, v => v.tau / v.R] },
    'Nach τ ist der Kondensator zu 63 % geladen, nach 5τ praktisch voll (99,3 %).', 'kondensator');
  F('tau-rl', 'kond', 3, 'Zeitkonstante RL-Glied', T`\tau = \frac{L}{R}`,
    [['tau', '\\tau', 'Zeitkonstante', 's'], ['L', 'L', 'Induktivität', 'H'], ['R', 'R', 'Widerstand', 'Ω']],
    { tau: [T`\tau = \frac{L}{R}`, v => v.L / v.R], L: [T`L = \tau \cdot R`, v => v.tau * v.R], R: [T`R = \frac{L}{\tau}`, v => v.L / v.tau] },
    'Der Strom in einer Spule steigt langsam an: nach τ sind 63 % des Endwertes erreicht.', 'kondensator');
  F('lade', 'kond', 3, 'Ladekurve des Kondensators', T`u_C = U_0 \cdot (1 - e^{-t/\tau})`,
    [['uc', 'u_C', 'Kondensatorspannung', 'V'], ['U0', 'U_0', 'Quellenspannung', 'V'], ['t', 't', 'Zeit seit Einschalten', 's'], ['tau', '\\tau', 'Zeitkonstante', 's']],
    { uc: [T`u_C = U_0 \cdot (1 - e^{-t/\tau})`, v => v.U0 * (1 - Math.exp(-v.t / v.tau))], U0: [T`U_0 = \frac{u_C}{1 - e^{-t/\tau}}`, v => v.uc / (1 - Math.exp(-v.t / v.tau))],
      t: [T`t = -\tau \cdot \ln\!\left(1 - \frac{u_C}{U_0}\right)`.replace(/\\left|\\right/g, '').replace(/\\!/g, ''), v => -v.tau * Math.log(1 - v.uc / v.U0)], tau: [T`\tau = \frac{-t}{\ln(1 - u_C/U_0)}`, v => -v.t / Math.log(1 - v.uc / v.U0)] },
    '', 'kondensator');

  /* ===== Wechselstrom ===== */
  F('f-t', 'wechsel', 1, 'Frequenz und Periodendauer', T`f = \frac{1}{T}`,
    [['f', 'f', 'Frequenz', 'Hz'], ['T', 'T', 'Periodendauer', 's']],
    { f: [T`f = \frac{1}{T}`, v => 1 / v.T], T: [T`T = \frac{1}{f}`, v => 1 / v.f] },
    '50 Hz ⇒ T = 20 ms. Das Netz schwingt 50-mal pro Sekunde hin und her.', 'wechsel');
  F('omega', 'wechsel', 1, 'Kreisfrequenz', T`\omega = 2\pi \cdot f`,
    [['w', '\\omega', 'Kreisfrequenz', '1/s', NP], ['f', 'f', 'Frequenz', 'Hz']],
    { w: [T`\omega = 2\pi \cdot f`, v => 2 * PI * v.f], f: [T`f = \frac{\omega}{2\pi}`, v => v.w / (2 * PI)] },
    '50 Hz ⇒ ω ≈ 314 1/s.', 'wechsel');
  F('scheitel', 'wechsel', 1, 'Scheitelwert und Effektivwert', T`\hat{u} = \sqrt{2} \cdot U`,
    [['uh', '\\hat{u}', 'Scheitelwert', 'V'], ['U', 'U', 'Effektivwert', 'V']],
    { uh: [T`\hat{u} = \sqrt{2} \cdot U`, v => sq(2) * v.U], U: [T`U = \frac{\hat{u}}{\sqrt{2}}`, v => v.uh / sq(2)] },
    '230 V Effektivwert ⇒ Scheitelwert ≈ 325 V. Gilt für Sinus (auch für Ströme).', 'wechsel');
  F('xl', 'wechsel', 2, 'Induktiver Blindwiderstand', T`X_L = 2\pi \cdot f \cdot L`,
    [['XL', 'X_L', 'induktiver Blindwiderstand', 'Ω'], ['f', 'f', 'Frequenz', 'Hz'], ['L', 'L', 'Induktivität', 'H']],
    { XL: [T`X_L = 2\pi \cdot f \cdot L`, v => 2 * PI * v.f * v.L], f: [T`f = \frac{X_L}{2\pi \cdot L}`, v => v.XL / (2 * PI * v.L)], L: [T`L = \frac{X_L}{2\pi \cdot f}`, v => v.XL / (2 * PI * v.f)] },
    'Je höher die Frequenz, desto mehr sperrt die Spule. Bei Gleichstrom (f = 0) ist X_L = 0.', 'wechselRLC');
  F('xc', 'wechsel', 2, 'Kapazitiver Blindwiderstand', T`X_C = \frac{1}{2\pi \cdot f \cdot C}`,
    [['XC', 'X_C', 'kapazitiver Blindwiderstand', 'Ω'], ['f', 'f', 'Frequenz', 'Hz'], ['C', 'C', 'Kapazität', 'F']],
    { XC: [T`X_C = \frac{1}{2\pi \cdot f \cdot C}`, v => 1 / (2 * PI * v.f * v.C)], f: [T`f = \frac{1}{2\pi \cdot X_C \cdot C}`, v => 1 / (2 * PI * v.XC * v.C)], C: [T`C = \frac{1}{2\pi \cdot f \cdot X_C}`, v => 1 / (2 * PI * v.f * v.XC)] },
    'Je höher die Frequenz, desto besser leitet der Kondensator. Bei Gleichstrom sperrt er (X_C → ∞).', 'wechselRLC');
  F('z-reihe', 'wechsel', 2, 'Scheinwiderstand (Reihe aus R und X)', T`Z = \sqrt{R^2 + X^2}`,
    [['Z', 'Z', 'Scheinwiderstand', 'Ω'], ['R', 'R', 'Wirkwiderstand', 'Ω'], ['X', 'X', 'Blindwiderstand', 'Ω']],
    { Z: [T`Z = \sqrt{R^2 + X^2}`, v => sq(v.R * v.R + v.X * v.X)], R: [T`R = \sqrt{Z^2 - X^2}`, v => sq(v.Z * v.Z - v.X * v.X)], X: [T`X = \sqrt{Z^2 - R^2}`, v => sq(v.Z * v.Z - v.R * v.R)] },
    'Widerstände und Blindwiderstände dürfen nicht einfach addiert werden – sie stehen im rechten Winkel zueinander. Bei Reihe aus L und C: $X = X_L - X_C$.', 'wechselRLC');
  F('phi-rx', 'wechsel', 2, 'Phasenwinkel (Reihe aus R und X)', T`\tan\varphi = \frac{X}{R}`,
    [['phi', '\\varphi', 'Phasenwinkel', '°', { rng: [5, 80] }], ['X', 'X', 'Blindwiderstand', 'Ω'], ['R', 'R', 'Wirkwiderstand', 'Ω']],
    { phi: [T`\varphi = \arctan\frac{X}{R}`, v => deg(Math.atan(v.X / v.R))], X: [T`X = R \cdot \tan\varphi`, v => v.R * Math.tan(rad(v.phi))], R: [T`R = \frac{X}{\tan\varphi}`, v => v.X / Math.tan(rad(v.phi))] },
    'Winkel in Grad. Bei reinem R ist φ = 0°, bei reiner Spule/reinem Kondensator ±90°.', 'wechselRLC');
  F('cos-rz', 'wechsel', 2, 'Leistungsfaktor aus Widerständen', T`\cos\varphi = \frac{R}{Z}`,
    [['c', '\\cos\\varphi', 'Leistungsfaktor', '', { rng: [0.3, 0.95] }], ['R', 'R', 'Wirkwiderstand', 'Ω'], ['Z', 'Z', 'Scheinwiderstand', 'Ω']],
    { c: [T`\cos\varphi = \frac{R}{Z}`, v => v.R / v.Z], R: [T`R = Z \cdot \cos\varphi`, v => v.Z * v.c], Z: [T`Z = \frac{R}{\cos\varphi}`, v => v.R / v.c] },
    '', 'wechselRLC');
  F('resonanz', 'wechsel', 3, 'Resonanzfrequenz (Reihenschwingkreis)', T`f_0 = \frac{1}{2\pi \cdot \sqrt{L \cdot C}}`,
    [['f0', 'f_0', 'Resonanzfrequenz', 'Hz'], ['L', 'L', 'Induktivität', 'H'], ['C', 'C', 'Kapazität', 'F']],
    { f0: [T`f_0 = \frac{1}{2\pi \cdot \sqrt{L \cdot C}}`, v => 1 / (2 * PI * sq(v.L * v.C))], L: [T`L = \frac{1}{(2\pi \cdot f_0)^2 \cdot C}`, v => 1 / (Math.pow(2 * PI * v.f0, 2) * v.C)], C: [T`C = \frac{1}{(2\pi \cdot f_0)^2 \cdot L}`, v => 1 / (Math.pow(2 * PI * v.f0, 2) * v.L)] },
    'Bei f₀ ist X_L = X_C: die Blindwiderstände heben sich auf.', 'wechselRLC');

  /* ===== Wechselstromleistung ===== */
  F('s-ui', 'leistung', 2, 'Scheinleistung (einphasig)', T`S = U \cdot I`,
    [['S', 'S', 'Scheinleistung', 'VA'], ['U', 'U', 'Spannung', 'V'], ['I', 'I', 'Stromstärke', 'A']],
    { S: [T`S = U \cdot I`, v => v.U * v.I], U: [T`U = \frac{S}{I}`, v => v.S / v.I], I: [T`I = \frac{S}{U}`, v => v.S / v.U] },
    'Leitungen, Trafos und Schalter müssen für die Scheinleistung (den Strom) ausgelegt werden, nicht nur für die Wirkleistung.', 'wirkleistung');
  F('p-wirk', 'leistung', 2, 'Wirkleistung (einphasig)', T`P = U \cdot I \cdot \cos\varphi`,
    [['P', 'P', 'Wirkleistung', 'W'], ['U', 'U', 'Spannung', 'V'], ['I', 'I', 'Stromstärke', 'A'], ['c', '\\cos\\varphi', 'Leistungsfaktor', '', { rng: [0.4, 0.99] }]],
    { P: [T`P = U \cdot I \cdot \cos\varphi`, v => v.U * v.I * v.c], U: [T`U = \frac{P}{I \cdot \cos\varphi}`, v => v.P / (v.I * v.c)], I: [T`I = \frac{P}{U \cdot \cos\varphi}`, v => v.P / (v.U * v.c)], c: [T`\cos\varphi = \frac{P}{U \cdot I}`, v => v.P / (v.U * v.I)] },
    'Nur die Wirkleistung wird in Wärme, Licht oder Bewegung umgesetzt.', 'wirkleistung');
  F('q-blind', 'leistung', 2, 'Blindleistung (einphasig)', T`Q = U \cdot I \cdot \sin\varphi`,
    [['Q', 'Q', 'Blindleistung', 'var'], ['U', 'U', 'Spannung', 'V'], ['I', 'I', 'Stromstärke', 'A'], ['phi', '\\varphi', 'Phasenwinkel', '°', { rng: [10, 70] }]],
    { Q: [T`Q = U \cdot I \cdot \sin\varphi`, v => v.U * v.I * Math.sin(rad(v.phi))], U: [T`U = \frac{Q}{I \cdot \sin\varphi}`, v => v.Q / (v.I * Math.sin(rad(v.phi)))], I: [T`I = \frac{Q}{U \cdot \sin\varphi}`, v => v.Q / (v.U * Math.sin(rad(v.phi)))], phi: [T`\varphi = \arcsin\frac{Q}{U \cdot I}`, v => deg(Math.asin(v.Q / (v.U * v.I)))] },
    'Blindleistung pendelt zwischen Quelle und Spule/Kondensator hin und her.', 'wirkleistung');
  F('s-dreieck', 'leistung', 2, 'Leistungsdreieck', T`S = \sqrt{P^2 + Q^2}`,
    [['S', 'S', 'Scheinleistung', 'VA'], ['P', 'P', 'Wirkleistung', 'W'], ['Q', 'Q', 'Blindleistung', 'var']],
    { S: [T`S = \sqrt{P^2 + Q^2}`, v => sq(v.P * v.P + v.Q * v.Q)], P: [T`P = \sqrt{S^2 - Q^2}`, v => sq(v.S * v.S - v.Q * v.Q)], Q: [T`Q = \sqrt{S^2 - P^2}`, v => sq(v.S * v.S - v.P * v.P)] },
    'Satz des Pythagoras im Leistungsdreieck.', 'wirkleistung');
  F('cos-ps', 'leistung', 2, 'Leistungsfaktor aus Leistungen', T`\cos\varphi = \frac{P}{S}`,
    [['c', '\\cos\\varphi', 'Leistungsfaktor', '', { rng: [0.3, 0.95] }], ['P', 'P', 'Wirkleistung', 'W'], ['S', 'S', 'Scheinleistung', 'VA']],
    { c: [T`\cos\varphi = \frac{P}{S}`, v => v.P / v.S], P: [T`P = S \cdot \cos\varphi`, v => v.S * v.c], S: [T`S = \frac{P}{\cos\varphi}`, v => v.P / v.c] },
    '', 'wirkleistung');
  F('qc', 'leistung', 3, 'Kompensations-Blindleistung', T`Q_C = P \cdot (\tan\varphi_1 - \tan\varphi_2)`,
    [['Qc', 'Q_C', 'benötigte Kondensator-Blindleistung', 'var'], ['P', 'P', 'Wirkleistung der Anlage', 'W'], ['p1', '\\varphi_1', 'Winkel vorher', '°', { rng: [30, 60] }], ['p2', '\\varphi_2', 'Winkel nachher (Ziel)', '°', { rng: [5, 25] }]],
    { Qc: [T`Q_C = P \cdot (\tan\varphi_1 - \tan\varphi_2)`, v => v.P * (Math.tan(rad(v.p1)) - Math.tan(rad(v.p2)))], P: [T`P = \frac{Q_C}{\tan\varphi_1 - \tan\varphi_2}`, v => v.Qc / (Math.tan(rad(v.p1)) - Math.tan(rad(v.p2)))],
      p1: [T`\varphi_1 = \arctan\left(\frac{Q_C}{P} + \tan\varphi_2\right)`.replace(/\\left|\\right/g, ''), v => deg(Math.atan(v.Qc / v.P + Math.tan(rad(v.p2))))], p2: [T`\varphi_2 = \arctan\left(\tan\varphi_1 - \frac{Q_C}{P}\right)`.replace(/\\left|\\right/g, ''), v => deg(Math.atan(Math.tan(rad(v.p1)) - v.Qc / v.P))] },
    'Winkel aus cos φ bestimmen: φ = arccos(cos φ). Beispiel: cos φ 0,7 → 45,6°, Ziel 0,95 → 18,2°.', 'wirkleistung');
  F('c-komp1', 'leistung', 3, 'Kompensationskondensator (einphasig)', T`C = \frac{Q_C}{2\pi \cdot f \cdot U^2}`,
    [['C', 'C', 'Kapazität', 'F'], ['Qc', 'Q_C', 'Blindleistung', 'var'], ['f', 'f', 'Frequenz', 'Hz', { rng: [40, 60] }], ['U', 'U', 'Spannung am Kondensator', 'V']],
    { C: [T`C = \frac{Q_C}{2\pi \cdot f \cdot U^2}`, v => v.Qc / (2 * PI * v.f * v.U * v.U)], Qc: [T`Q_C = 2\pi \cdot f \cdot C \cdot U^2`, v => 2 * PI * v.f * v.C * v.U * v.U], f: [T`f = \frac{Q_C}{2\pi \cdot C \cdot U^2}`, v => v.Qc / (2 * PI * v.C * v.U * v.U)], U: [T`U = \sqrt{\frac{Q_C}{2\pi \cdot f \cdot C}}`, v => sq(v.Qc / (2 * PI * v.f * v.C))] },
    '', 'wirkleistung');
  F('c-komp-d', 'leistung', 3, 'Kompensation Drehstrom: Dreieckschaltung', T`C_{\Delta} = \frac{Q_C}{3 \cdot 2\pi \cdot f \cdot U_L^2}`,
    [['C', 'C_{\\Delta}', 'Kapazität je Kondensator', 'F'], ['Qc', 'Q_C', 'Gesamt-Blindleistung', 'var'], ['f', 'f', 'Frequenz', 'Hz', { rng: [40, 60] }], ['UL', 'U_L', 'Außenleiterspannung', 'V']],
    { C: [T`C_{\Delta} = \frac{Q_C}{3 \cdot 2\pi \cdot f \cdot U_L^2}`, v => v.Qc / (3 * 2 * PI * v.f * v.UL * v.UL)], Qc: [T`Q_C = 3 \cdot 2\pi \cdot f \cdot C_{\Delta} \cdot U_L^2`, v => 3 * 2 * PI * v.f * v.C * v.UL * v.UL], f: [T`f = \frac{Q_C}{3 \cdot 2\pi \cdot C_{\Delta} \cdot U_L^2}`, v => v.Qc / (3 * 2 * PI * v.C * v.UL * v.UL)], UL: [T`U_L = \sqrt{\frac{Q_C}{3 \cdot 2\pi \cdot f \cdot C_{\Delta}}}`, v => sq(v.Qc / (3 * 2 * PI * v.f * v.C))] },
    'In Dreieck liegt jeder Kondensator an der vollen Außenleiterspannung. Es wird nur ein Drittel der Kapazität gebraucht wie in Stern.', 'wirkleistung');
  F('c-komp-y', 'leistung', 3, 'Kompensation Drehstrom: Sternschaltung', T`C_{Y} = \frac{Q_C}{2\pi \cdot f \cdot U_L^2}`,
    [['C', 'C_Y', 'Kapazität je Kondensator', 'F'], ['Qc', 'Q_C', 'Gesamt-Blindleistung', 'var'], ['f', 'f', 'Frequenz', 'Hz', { rng: [40, 60] }], ['UL', 'U_L', 'Außenleiterspannung', 'V']],
    { C: [T`C_{Y} = \frac{Q_C}{2\pi \cdot f \cdot U_L^2}`, v => v.Qc / (2 * PI * v.f * v.UL * v.UL)], Qc: [T`Q_C = 2\pi \cdot f \cdot C_{Y} \cdot U_L^2`, v => 2 * PI * v.f * v.C * v.UL * v.UL], f: [T`f = \frac{Q_C}{2\pi \cdot C_{Y} \cdot U_L^2}`, v => v.Qc / (2 * PI * v.C * v.UL * v.UL)], UL: [T`U_L = \sqrt{\frac{Q_C}{2\pi \cdot f \cdot C_{Y}}}`, v => sq(v.Qc / (2 * PI * v.f * v.C))] },
    'In Stern liegt jeder Kondensator nur an $U_L/\\sqrt{3}$.', 'wirkleistung');

  /* ===== Drehstrom ===== */
  F('ul-ustr', 'dreh', 1, 'Außenleiter- und Strangspannung', T`U_L = \sqrt{3} \cdot U_{Str}`,
    [['UL', 'U_L', 'Außenleiterspannung', 'V'], ['Us', 'U_{Str}', 'Strangspannung', 'V']],
    { UL: [T`U_L = \sqrt{3} \cdot U_{Str}`, v => sq(3) * v.Us], Us: [T`U_{Str} = \frac{U_L}{\sqrt{3}}`, v => v.UL / sq(3)] },
    'Im 230/400-V-Netz: 230 V · √3 ≈ 400 V. Gilt für die Sternschaltung.', 'drehstrom');
  F('il-istr', 'dreh', 2, 'Leiter- und Strangstrom im Dreieck', T`I_L = \sqrt{3} \cdot I_{Str}`,
    [['IL', 'I_L', 'Leiterstrom', 'A'], ['Is', 'I_{Str}', 'Strangstrom', 'A']],
    { IL: [T`I_L = \sqrt{3} \cdot I_{Str}`, v => sq(3) * v.Is], Is: [T`I_{Str} = \frac{I_L}{\sqrt{3}}`, v => v.IL / sq(3)] },
    'Im Dreieck: $U_L = U_{Str}$ und $I_L = \\sqrt{3} \\cdot I_{Str}$. Im Stern: $I_L = I_{Str}$.', 'sterndreieck');
  F('p-drehstrom', 'dreh', 2, 'Drehstrom-Wirkleistung', T`P = \sqrt{3} \cdot U_L \cdot I_L \cdot \cos\varphi`,
    [['P', 'P', 'Wirkleistung', 'W'], ['UL', 'U_L', 'Außenleiterspannung', 'V'], ['IL', 'I_L', 'Leiterstrom', 'A'], ['c', '\\cos\\varphi', 'Leistungsfaktor', '', { rng: [0.4, 0.99] }]],
    { P: [T`P = \sqrt{3} \cdot U_L \cdot I_L \cdot \cos\varphi`, v => sq(3) * v.UL * v.IL * v.c], UL: [T`U_L = \frac{P}{\sqrt{3} \cdot I_L \cdot \cos\varphi}`, v => v.P / (sq(3) * v.IL * v.c)],
      IL: [T`I_L = \frac{P}{\sqrt{3} \cdot U_L \cdot \cos\varphi}`, v => v.P / (sq(3) * v.UL * v.c)], c: [T`\cos\varphi = \frac{P}{\sqrt{3} \cdot U_L \cdot I_L}`, v => v.P / (sq(3) * v.UL * v.IL)] },
    'Die wichtigste Drehstromformel. $U_L$ und $I_L$ sind Werte am Außenleiter (egal ob Stern oder Dreieck).', 'sterndreieck');
  F('s-drehstrom', 'dreh', 2, 'Drehstrom-Scheinleistung', T`S = \sqrt{3} \cdot U_L \cdot I_L`,
    [['S', 'S', 'Scheinleistung', 'VA'], ['UL', 'U_L', 'Außenleiterspannung', 'V'], ['IL', 'I_L', 'Leiterstrom', 'A']],
    { S: [T`S = \sqrt{3} \cdot U_L \cdot I_L`, v => sq(3) * v.UL * v.IL], UL: [T`U_L = \frac{S}{\sqrt{3} \cdot I_L}`, v => v.S / (sq(3) * v.IL)], IL: [T`I_L = \frac{S}{\sqrt{3} \cdot U_L}`, v => v.S / (sq(3) * v.UL)] },
    '', 'sterndreieck');
  F('q-drehstrom', 'dreh', 2, 'Drehstrom-Blindleistung', T`Q = \sqrt{3} \cdot U_L \cdot I_L \cdot \sin\varphi`,
    [['Q', 'Q', 'Blindleistung', 'var'], ['UL', 'U_L', 'Außenleiterspannung', 'V'], ['IL', 'I_L', 'Leiterstrom', 'A'], ['phi', '\\varphi', 'Phasenwinkel', '°', { rng: [10, 70] }]],
    { Q: [T`Q = \sqrt{3} \cdot U_L \cdot I_L \cdot \sin\varphi`, v => sq(3) * v.UL * v.IL * Math.sin(rad(v.phi))], UL: [T`U_L = \frac{Q}{\sqrt{3} \cdot I_L \cdot \sin\varphi}`, v => v.Q / (sq(3) * v.IL * Math.sin(rad(v.phi)))],
      IL: [T`I_L = \frac{Q}{\sqrt{3} \cdot U_L \cdot \sin\varphi}`, v => v.Q / (sq(3) * v.UL * Math.sin(rad(v.phi)))], phi: [T`\varphi = \arcsin\frac{Q}{\sqrt{3} \cdot U_L \cdot I_L}`, v => deg(Math.asin(v.Q / (sq(3) * v.UL * v.IL)))] },
    '', 'sterndreieck');
  F('y-d-strom', 'dreh', 3, 'Stern-Dreieck-Anlauf: Strom', T`I_Y = \frac{I_{\Delta}}{3}`,
    [['Iy', 'I_Y', 'Netzstrom in Stern', 'A'], ['Id', 'I_{\\Delta}', 'Netzstrom in Dreieck', 'A']],
    { Iy: [T`I_Y = \frac{I_{\Delta}}{3}`, v => v.Id / 3], Id: [T`I_{\Delta} = 3 \cdot I_Y`, v => 3 * v.Iy] },
    'In Stern sind auch Drehmoment und Leistung nur ein Drittel. Deshalb nur bei leichtem Anlauf (Leerlauf, Lüfter, Pumpe).', 'sterndreieck');

  /* ===== Transformator ===== */
  F('uebersetzung', 'trafo', 2, 'Spannungsübersetzung', T`\frac{U_1}{U_2} = \frac{N_1}{N_2}`,
    [['U1', 'U_1', 'Primärspannung', 'V'], ['U2', 'U_2', 'Sekundärspannung', 'V'], ['N1', 'N_1', 'Windungen primär', '', { rng: [100, 2000] }], ['N2', 'N_2', 'Windungen sekundär', '', { rng: [10, 500] }]],
    { U1: [T`U_1 = U_2 \cdot \frac{N_1}{N_2}`, v => v.U2 * v.N1 / v.N2], U2: [T`U_2 = U_1 \cdot \frac{N_2}{N_1}`, v => v.U1 * v.N2 / v.N1], N1: [T`N_1 = N_2 \cdot \frac{U_1}{U_2}`, v => v.N2 * v.U1 / v.U2], N2: [T`N_2 = N_1 \cdot \frac{U_2}{U_1}`, v => v.N1 * v.U2 / v.U1] },
    'Mehr Windungen = mehr Spannung. Das Verhältnis $N_1/N_2$ heißt Übersetzungsverhältnis ü.', 'trafo');
  F('trafo-strom', 'trafo', 2, 'Leistungsgleichheit (idealer Trafo)', T`U_1 \cdot I_1 = U_2 \cdot I_2`,
    [['U1', 'U_1', 'Primärspannung', 'V'], ['I1', 'I_1', 'Primärstrom', 'A'], ['U2', 'U_2', 'Sekundärspannung', 'V'], ['I2', 'I_2', 'Sekundärstrom', 'A']],
    { U1: [T`U_1 = \frac{U_2 \cdot I_2}{I_1}`, v => v.U2 * v.I2 / v.I1], I1: [T`I_1 = \frac{U_2 \cdot I_2}{U_1}`, v => v.U2 * v.I2 / v.U1], U2: [T`U_2 = \frac{U_1 \cdot I_1}{I_2}`, v => v.U1 * v.I1 / v.I2], I2: [T`I_2 = \frac{U_1 \cdot I_1}{U_2}`, v => v.U1 * v.I1 / v.U2] },
    'Wird die Spannung herunter transformiert, steigt der Strom im gleichen Verhältnis. Beim echten Trafo gibt es kleine Verluste.', 'trafo');
  F('trafo-ik', 'trafo', 3, 'Dauerkurzschlussstrom eines Trafos', T`I_k = \frac{I_N}{u_k}`,
    [['Ik', 'I_k', 'Kurzschlussstrom', 'A'], ['In', 'I_N', 'Nennstrom', 'A'], ['uk', 'u_k', 'Kurzschlussspannung (0,04 = 4 %)', '', { rng: [0.03, 0.08] }]],
    { Ik: [T`I_k = \frac{I_N}{u_k}`, v => v.In / v.uk], In: [T`I_N = I_k \cdot u_k`, v => v.Ik * v.uk], uk: [T`u_k = \frac{I_N}{I_k}`, v => v.In / v.Ik] },
    'Beispiel: 630-kVA-Trafo, 400 V, u_k = 4 %: I_N = 909 A, I_k ≈ 22,7 kA. Das bestimmt das nötige Schaltvermögen.', 'trafo');

  /* ===== Motoren ===== */
  F('drehzahl', 'motor', 2, 'Synchrone Drehzahl (Drehfeld)', T`n_s = \frac{60 \cdot f}{p}`,
    [['ns', 'n_s', 'Drehfelddrehzahl', '1/min', NP], ['f', 'f', 'Netzfrequenz', 'Hz', { rng: [40, 60] }], ['p', 'p', 'Polpaarzahl', '', { rng: [1, 6] }]],
    { ns: [T`n_s = \frac{60 \cdot f}{p}`, v => 60 * v.f / v.p], f: [T`f = \frac{n_s \cdot p}{60}`, v => v.ns * v.p / 60], p: [T`p = \frac{60 \cdot f}{n_s}`, v => 60 * v.f / v.ns] },
    '50 Hz: p = 1 → 3000, p = 2 → 1500, p = 3 → 1000, p = 4 → 750 1/min.', 'asm');
  F('schlupf', 'motor', 2, 'Schlupf', T`s = \frac{n_s - n}{n_s}`,
    [['s', 's', 'Schlupf (0,04 = 4 %)', '', { rng: [0.01, 0.1] }], ['ns', 'n_s', 'Drehfelddrehzahl', '1/min', NP], ['n', 'n', 'Läuferdrehzahl', '1/min', NP]],
    { s: [T`s = \frac{n_s - n}{n_s}`, v => (v.ns - v.n) / v.ns], n: [T`n = n_s \cdot (1 - s)`, v => v.ns * (1 - v.s)], ns: [T`n_s = \frac{n}{1 - s}`, v => v.n / (1 - v.s)] },
    'Ein Asynchronmotor läuft immer etwas langsamer als das Drehfeld. Typisch: 2 bis 6 % Schlupf bei Nennlast.', 'asm');
  F('moment', 'motor', 2, 'Drehmoment', T`M = \frac{9550 \cdot P}{n}`,
    [['M', 'M', 'Drehmoment', 'Nm', NP], ['P', 'P', 'Wellenleistung (in kW!)', 'kW', NP], ['n', 'n', 'Drehzahl', '1/min', NP]],
    { M: [T`M = \frac{9550 \cdot P}{n}`, v => 9550 * v.P / v.n], P: [T`P = \frac{M \cdot n}{9550}`, v => v.M * v.n / 9550], n: [T`n = \frac{9550 \cdot P}{M}`, v => 9550 * v.P / v.M] },
    'Zahlenwertgleichung: P in kW, n in 1/min, M in Nm. Hergeleitet aus $M = P / (2\\pi \\cdot n)$.', 'asm');
  F('p-motor', 'motor', 2, 'Abgegebene Motorleistung (Drehstrom)', T`P_{ab} = \sqrt{3} \cdot U \cdot I \cdot \cos\varphi \cdot \eta`,
    [['Pab', 'P_{ab}', 'mechanische Leistung (Welle)', 'W'], ['U', 'U', 'Außenleiterspannung', 'V'], ['I', 'I', 'Leiterstrom', 'A'], ['c', '\\cos\\varphi', 'Leistungsfaktor', '', { rng: [0.6, 0.95] }], ['eta', '\\eta', 'Wirkungsgrad', '', { rng: [0.6, 0.97] }]],
    { Pab: [T`P_{ab} = \sqrt{3} \cdot U \cdot I \cdot \cos\varphi \cdot \eta`, v => sq(3) * v.U * v.I * v.c * v.eta], U: [T`U = \frac{P_{ab}}{\sqrt{3} \cdot I \cdot \cos\varphi \cdot \eta}`, v => v.Pab / (sq(3) * v.I * v.c * v.eta)],
      I: [T`I = \frac{P_{ab}}{\sqrt{3} \cdot U \cdot \cos\varphi \cdot \eta}`, v => v.Pab / (sq(3) * v.U * v.c * v.eta)], c: [T`\cos\varphi = \frac{P_{ab}}{\sqrt{3} \cdot U \cdot I \cdot \eta}`, v => v.Pab / (sq(3) * v.U * v.I * v.eta)], eta: [T`\eta = \frac{P_{ab}}{\sqrt{3} \cdot U \cdot I \cdot \cos\varphi}`, v => v.Pab / (sq(3) * v.U * v.I * v.c)] },
    'Das Typenschild nennt die abgegebene (mechanische) Leistung. Der Motor nimmt mehr aus dem Netz auf.', 'asm');

  /* ===== Schutz ===== */
  F('ik-schleife', 'schutz', 2, 'Kurzschlussstrom aus Schleifenimpedanz', T`I_k = \frac{U_0}{Z_s}`,
    [['Ik', 'I_k', 'Fehlerstrom', 'A'], ['U0', 'U_0', 'Spannung Außenleiter–Erde', 'V', { rng: [100, 240] }], ['Zs', 'Z_s', 'Schleifenimpedanz', 'Ω']],
    { Ik: [T`I_k = \frac{U_0}{Z_s}`, v => v.U0 / v.Zs], U0: [T`U_0 = I_k \cdot Z_s`, v => v.Ik * v.Zs], Zs: [T`Z_s = \frac{U_0}{I_k}`, v => v.U0 / v.Ik] },
    'Im 230/400-V-Netz ist $U_0$ = 230 V. Die Abschaltbedingung lautet $Z_s \\cdot I_a \\le U_0$.', 'schutzkonzept');
  F('ia-ls', 'schutz', 2, 'Auslösestrom des Leitungsschutzschalters', T`I_a = k \cdot I_n`,
    [['Ia', 'I_a', 'sicherer Auslösestrom (magnetisch)', 'A'], ['k', 'k', 'Faktor: B = 5, C = 10, D = 20', '', { rng: [5, 20] }], ['In', 'I_n', 'Nennstrom des LS', 'A']],
    { Ia: [T`I_a = k \cdot I_n`, v => v.k * v.In], k: [T`k = \frac{I_a}{I_n}`, v => v.Ia / v.In], In: [T`I_n = \frac{I_a}{k}`, v => v.Ia / v.k] },
    'Beispiel: B16 → $I_a$ = 5 · 16 A = 80 A. Dann darf $Z_s$ höchstens 230 V / 80 A = 2,875 Ω sein.', 'ls');
  F('ra-tt', 'schutz', 3, 'Erdungswiderstand im TT-Netz', T`R_A \le \frac{U_L}{I_{\Delta n}}`,
    [['RA', 'R_A', 'höchstzulässiger Erdungswiderstand', 'Ω'], ['UL', 'U_L', 'zulässige Berührungsspannung (50 V)', 'V', { rng: [25, 50] }], ['Id', 'I_{\\Delta n}', 'Bemessungsdifferenzstrom des RCD', 'A']],
    { RA: [T`R_A = \frac{U_L}{I_{\Delta n}}`, v => v.UL / v.Id], UL: [T`U_L = R_A \cdot I_{\Delta n}`, v => v.RA * v.Id], Id: [T`I_{\Delta n} = \frac{U_L}{R_A}`, v => v.UL / v.RA] },
    'Mit 30-mA-RCD: höchstens 50 V / 0,03 A = 1667 Ω. Mit 300 mA: nur 167 Ω.', 'schutzkonzept');

  /* ===== Leitungen ===== */
  F('du-1ph', 'leitung', 2, 'Spannungsfall (Wechselstrom, einphasig)', T`\Delta U = \frac{2 \cdot l \cdot I \cdot \cos\varphi}{\kappa \cdot A}`,
    [['dU', '\\Delta U', 'Spannungsfall', 'V'], ['l', 'l', 'einfache Leitungslänge', 'm'], ['I', 'I', 'Laststrom', 'A'], ['c', '\\cos\\varphi', 'Leistungsfaktor', '', { rng: [0.5, 1] }], ['kappa', '\\kappa', 'Leitfähigkeit (Cu 56)', 'm/(Ω·mm²)', NP], ['A', 'A', 'Leiterquerschnitt', 'mm²', NP]],
    { dU: [T`\Delta U = \frac{2 \cdot l \cdot I \cdot \cos\varphi}{\kappa \cdot A}`, v => 2 * v.l * v.I * v.c / (v.kappa * v.A)], l: [T`l = \frac{\Delta U \cdot \kappa \cdot A}{2 \cdot I \cdot \cos\varphi}`, v => v.dU * v.kappa * v.A / (2 * v.I * v.c)],
      I: [T`I = \frac{\Delta U \cdot \kappa \cdot A}{2 \cdot l \cdot \cos\varphi}`, v => v.dU * v.kappa * v.A / (2 * v.l * v.c)], c: [T`\cos\varphi = \frac{\Delta U \cdot \kappa \cdot A}{2 \cdot l \cdot I}`, v => v.dU * v.kappa * v.A / (2 * v.l * v.I)],
      kappa: [T`\kappa = \frac{2 \cdot l \cdot I \cdot \cos\varphi}{\Delta U \cdot A}`, v => 2 * v.l * v.I * v.c / (v.dU * v.A)], A: [T`A = \frac{2 \cdot l \cdot I \cdot \cos\varphi}{\kappa \cdot \Delta U}`, v => 2 * v.l * v.I * v.c / (v.kappa * v.dU)] },
    'Faktor 2: Hin- und Rückleiter. Für Gleichstrom cos φ = 1. Empfohlen: höchstens ca. 3 % der Nennspannung.', 'leitungen');
  F('du-3ph', 'leitung', 2, 'Spannungsfall (Drehstrom)', T`\Delta U = \frac{\sqrt{3} \cdot l \cdot I \cdot \cos\varphi}{\kappa \cdot A}`,
    [['dU', '\\Delta U', 'Spannungsfall (zwischen Außenleitern)', 'V'], ['l', 'l', 'einfache Leitungslänge', 'm'], ['I', 'I', 'Laststrom', 'A'], ['c', '\\cos\\varphi', 'Leistungsfaktor', '', { rng: [0.5, 1] }], ['kappa', '\\kappa', 'Leitfähigkeit (Cu 56)', 'm/(Ω·mm²)', NP], ['A', 'A', 'Leiterquerschnitt', 'mm²', NP]],
    { dU: [T`\Delta U = \frac{\sqrt{3} \cdot l \cdot I \cdot \cos\varphi}{\kappa \cdot A}`, v => sq(3) * v.l * v.I * v.c / (v.kappa * v.A)], l: [T`l = \frac{\Delta U \cdot \kappa \cdot A}{\sqrt{3} \cdot I \cdot \cos\varphi}`, v => v.dU * v.kappa * v.A / (sq(3) * v.I * v.c)],
      I: [T`I = \frac{\Delta U \cdot \kappa \cdot A}{\sqrt{3} \cdot l \cdot \cos\varphi}`, v => v.dU * v.kappa * v.A / (sq(3) * v.l * v.c)], c: [T`\cos\varphi = \frac{\Delta U \cdot \kappa \cdot A}{\sqrt{3} \cdot l \cdot I}`, v => v.dU * v.kappa * v.A / (sq(3) * v.l * v.I)],
      kappa: [T`\kappa = \frac{\sqrt{3} \cdot l \cdot I \cdot \cos\varphi}{\Delta U \cdot A}`, v => sq(3) * v.l * v.I * v.c / (v.dU * v.A)], A: [T`A = \frac{\sqrt{3} \cdot l \cdot I \cdot \cos\varphi}{\kappa \cdot \Delta U}`, v => sq(3) * v.l * v.I * v.c / (v.kappa * v.dU)] },
    'Bei symmetrischer Last fließt kein Strom im Neutralleiter. Statt 2 steht √3 im Zähler.', 'leitungen');
  F('du-proz', 'leitung', 2, 'Prozentualer Spannungsfall', T`\Delta u = \frac{\Delta U}{U} \cdot 100\,\%`,
    [['du', '\\Delta u', 'Spannungsfall in Prozent', '%', { rng: [0.5, 5] }], ['dU', '\\Delta U', 'Spannungsfall', 'V'], ['U', 'U', 'Nennspannung', 'V']],
    { du: [T`\Delta u = \frac{\Delta U}{U} \cdot 100\,\%`, v => v.dU / v.U * 100], dU: [T`\Delta U = \frac{\Delta u \cdot U}{100\,\%}`, v => v.du * v.U / 100], U: [T`U = \frac{\Delta U \cdot 100\,\%}{\Delta u}`, v => v.dU * 100 / v.du] },
    '', 'leitungen');

  /* ===== Elektronik ===== */
  F('led-r', 'elektronik', 1, 'Vorwiderstand einer LED', T`R_V = \frac{U_B - U_F}{I_F}`,
    [['Rv', 'R_V', 'Vorwiderstand', 'Ω'], ['Ub', 'U_B', 'Betriebsspannung', 'V'], ['Uf', 'U_F', 'Flussspannung der LED (rot ca. 2 V)', 'V'], ['If', 'I_F', 'LED-Strom (z. B. 20 mA)', 'A']],
    { Rv: [T`R_V = \frac{U_B - U_F}{I_F}`, v => (v.Ub - v.Uf) / v.If], Ub: [T`U_B = U_F + R_V \cdot I_F`, v => v.Uf + v.Rv * v.If], Uf: [T`U_F = U_B - R_V \cdot I_F`, v => v.Ub - v.Rv * v.If], If: [T`I_F = \frac{U_B - U_F}{R_V}`, v => (v.Ub - v.Uf) / v.Rv] },
    'Eine LED darf nie ohne Vorwiderstand (oder Konstantstromquelle) an eine Spannungsquelle.', 'halbleiter');
  F('gleichrichter', 'elektronik', 2, 'Gleichrichter (Brücke, ungeglättet)', T`U_{DC} \approx 0{,}9 \cdot U`,
    [['Udc', 'U_{DC}', 'Gleichspannungs-Mittelwert', 'V'], ['U', 'U', 'Effektivwert der Wechselspannung', 'V']],
    { Udc: [T`U_{DC} \approx 0{,}9 \cdot U`, v => 0.9 * v.U], U: [T`U = \frac{U_{DC}}{0{,}9}`, v => v.Udc / 0.9] },
    'Mit Glättungskondensator steigt die Gleichspannung auf etwa den Scheitelwert ($\\sqrt{2} \\cdot U$), minus ca. 1,4 V Diodenverluste.', 'halbleiter');
  F('ic-ib', 'elektronik', 2, 'Transistor: Stromverstärkung', T`I_C = B \cdot I_B`,
    [['Ic', 'I_C', 'Kollektorstrom', 'A'], ['B', 'B', 'Stromverstärkung', '', { rng: [50, 300] }], ['Ib', 'I_B', 'Basisstrom', 'A']],
    { Ic: [T`I_C = B \cdot I_B`, v => v.B * v.Ib], B: [T`B = \frac{I_C}{I_B}`, v => v.Ic / v.Ib], Ib: [T`I_B = \frac{I_C}{B}`, v => v.Ic / v.B] },
    'Ein kleiner Basisstrom steuert einen großen Kollektorstrom. Als Schalter wird der Basisstrom reichlich bemessen (Übersteuerung).', 'transistor');
  F('rb', 'elektronik', 2, 'Transistor: Basisvorwiderstand', T`R_B = \frac{U_E - U_{BE}}{I_B}`,
    [['Rb', 'R_B', 'Basisvorwiderstand', 'Ω'], ['Ue', 'U_E', 'Steuerspannung', 'V'], ['Ube', 'U_{BE}', 'Basis-Emitter-Spannung (Silizium ca. 0,7 V)', 'V', { rng: [0.6, 0.8] }], ['Ib', 'I_B', 'Basisstrom', 'A']],
    { Rb: [T`R_B = \frac{U_E - U_{BE}}{I_B}`, v => (v.Ue - v.Ube) / v.Ib], Ue: [T`U_E = U_{BE} + R_B \cdot I_B`, v => v.Ube + v.Rb * v.Ib], Ube: [T`U_{BE} = U_E - R_B \cdot I_B`, v => v.Ue - v.Rb * v.Ib], Ib: [T`I_B = \frac{U_E - U_{BE}}{R_B}`, v => (v.Ue - v.Ube) / v.Rb] },
    '', 'transistor');

  /* ===== Messtechnik ===== */
  F('mess-rv', 'mess', 3, 'Messbereichserweiterung Spannung (Vorwiderstand)', T`R_V = R_i \cdot \left(\frac{U}{U_M} - 1\right)`.replace(/\\left|\\right/g, ''),
    [['Rv', 'R_V', 'Vorwiderstand', 'Ω'], ['Ri', 'R_i', 'Innenwiderstand des Messwerks', 'Ω'], ['U', 'U', 'neuer Messbereich', 'V'], ['Um', 'U_M', 'Messbereich des Messwerks', 'V']],
    { Rv: [T`R_V = R_i \cdot \left(\frac{U}{U_M} - 1\right)`.replace(/\\left|\\right/g, ''), v => v.Ri * (v.U / v.Um - 1)], Ri: [T`R_i = \frac{R_V}{\frac{U}{U_M} - 1}`, v => v.Rv / (v.U / v.Um - 1)],
      U: [T`U = U_M \cdot \left(1 + \frac{R_V}{R_i}\right)`.replace(/\\left|\\right/g, ''), v => v.Um * (1 + v.Rv / v.Ri)], Um: [T`U_M = \frac{U}{1 + R_V/R_i}`, v => v.U / (1 + v.Rv / v.Ri)] },
    'Der Vorwiderstand liegt in Reihe zum Messwerk und nimmt den Überschuss an Spannung auf.', 'messen');
  F('mess-shunt', 'mess', 3, 'Messbereichserweiterung Strom (Nebenwiderstand)', T`R_N = \frac{I_M \cdot R_i}{I - I_M}`,
    [['Rn', 'R_N', 'Nebenwiderstand (Shunt)', 'Ω'], ['Im', 'I_M', 'Messbereich des Messwerks', 'A'], ['Ri', 'R_i', 'Innenwiderstand des Messwerks', 'Ω'], ['I', 'I', 'neuer Messbereich', 'A']],
    { Rn: [T`R_N = \frac{I_M \cdot R_i}{I - I_M}`, v => v.Im * v.Ri / (v.I - v.Im)], Ri: [T`R_i = \frac{R_N \cdot (I - I_M)}{I_M}`, v => v.Rn * (v.I - v.Im) / v.Im],
      Im: [T`I_M = \frac{R_N \cdot I}{R_i + R_N}`, v => v.Rn * v.I / (v.Ri + v.Rn)], I: [T`I = I_M \cdot \frac{R_N + R_i}{R_N}`, v => v.Im * (v.Rn + v.Ri) / v.Rn] },
    'Der Nebenwiderstand liegt parallel zum Messwerk und nimmt den größten Teil des Stroms auf.', 'messen');
  F('mess-fehler', 'mess', 2, 'Relativer Messfehler', T`F_{rel} = \frac{A - W}{W} \cdot 100\,\%`,
    [['f', 'F_{rel}', 'relativer Fehler', '%', { rng: [-5, 5] }], ['A', 'A', 'angezeigter Wert', '', NP], ['W', 'W', 'wahrer (richtiger) Wert', '', NP]],
    { f: [T`F_{rel} = \frac{A - W}{W} \cdot 100\,\%`, v => (v.A - v.W) / v.W * 100], A: [T`A = W \cdot \left(1 + \frac{F_{rel}}{100\,\%}\right)`.replace(/\\left|\\right/g, ''), v => v.W * (1 + v.f / 100)], W: [T`W = \frac{A}{1 + F_{rel}/100\,\%}`, v => v.A / (1 + v.f / 100)] },
    'Absoluter Fehler: F = Anzeige − wahrer Wert. Anzeige zu hoch = positiver Fehler.', 'messen');

  /* ===== Steuerung ===== */
  F('analog-420', 'steuer', 2, '4…20-mA-Signal umrechnen', T`X = X_{min} + \frac{I - 4\,\text{mA}}{16\,\text{mA}} \cdot (X_{max} - X_{min})`,
    [['X', 'X', 'Messwert (z. B. °C, bar, %)', '', NP], ['I', 'I', 'Signalstrom', 'mA', { np: 1, rng: [5, 19] }], ['Xmin', 'X_{min}', 'Messbereichsanfang (bei 4 mA)', '', NP], ['Xmax', 'X_{max}', 'Messbereichsende (bei 20 mA)', '', NP]],
    { X: [T`X = X_{min} + \frac{I - 4\,\text{mA}}{16\,\text{mA}} \cdot (X_{max} - X_{min})`, v => v.Xmin + (v.I - 4) / 16 * (v.Xmax - v.Xmin)], I: [T`I = 4\,\text{mA} + 16\,\text{mA} \cdot \frac{X - X_{min}}{X_{max} - X_{min}}`, v => 4 + 16 * (v.X - v.Xmin) / (v.Xmax - v.Xmin)],
      Xmax: [T`X_{max} = X_{min} + \frac{16\,\text{mA} \cdot (X - X_{min})}{I - 4\,\text{mA}}`, v => v.Xmin + 16 * (v.X - v.Xmin) / (v.I - 4)] },
    'Beispiel: 4…20 mA entspricht 0…10 bar; 12 mA ⇒ 5 bar. Unter 4 mA = Leitungsbruch (deshalb "Live Zero").', 'sps');
  F('zustaende', 'steuer', 1, 'Anzahl der Zustände bei n Bit', T`Z = 2^n`,
    [['Z', 'Z', 'Anzahl der Zustände', '', { np: 1, rng: [2, 256] }], ['n', 'n', 'Anzahl Bit', '', { np: 1, rng: [1, 8] }]],
    { Z: [T`Z = 2^n`, v => Math.pow(2, v.n)], n: [T`n = \log_2 Z`, v => Math.log2(v.Z)] },
    '8 Bit = 256 Zustände (0 bis 255). 16 Bit = 65 536 (z. B. analoge Eingangskarte).', 'digital');
})(typeof window !== 'undefined' ? window : globalThis);
