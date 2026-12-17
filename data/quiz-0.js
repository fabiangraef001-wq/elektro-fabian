/* quiz-0.js – Fragen zu den Einstiegslektionen (ohne Formeln) */
(function (g) {
  'use strict';
  const Q = g.EL.Q;

  /* ---------- elektrizitaet ---------- */
  Q('grundlagen', 'elektrizitaet', 1, 'Welche Ladung haben Elektronen?',
    ['Positiv (Plus)', 'Negativ (Minus)', 'Gar keine', 'Mal positiv, mal negativ'], 1,
    'Elektronen sind negativ geladen. Der Atomkern ist positiv. Ohne Ladung gäbe es keine Elektrizität.');
  Q('grundlagen', 'elektrizitaet', 1, 'Wie verhalten sich zwei Teilchen mit verschiedener Ladung (Plus und Minus)?',
    ['Sie stoßen sich ab', 'Sie ziehen sich an', 'Sie beeinflussen sich nicht', 'Sie löschen sich immer sofort aus'], 1,
    'Verschiedene Ladungen ziehen sich an, gleiche stoßen sich ab. Deshalb bewegen sich Elektronen auf den Pluspol zu.');
  Q('grundlagen', 'elektrizitaet', 1, 'Welcher Stoff ist ein guter elektrischer Leiter?',
    ['Kupfer', 'Gummi', 'Porzellan', 'Trockenes Holz'], 0,
    'In Kupfer sind Elektronen frei beweglich. Gummi, Porzellan und trockenes Holz sind Isolatoren.');
  Q('grundlagen', 'elektrizitaet', 1, 'Warum ist eine Leitung außen mit Kunststoff umhüllt?',
    ['Damit sie besser leitet', 'Damit sie nicht rostet', 'Kunststoff isoliert und schützt vor Berührung', 'Damit sie leichter wird'], 2,
    'Der Kunststoff ist ein Isolator. Er hält den Strom im Kupferleiter und schützt dich vor dem Berühren der Spannung.');
  Q('grundlagen', 'elektrizitaet', 1, 'Wann fließt in einem Stromkreis dauerhaft Strom?',
    ['Wenn der Kreis offen ist', 'Wenn der Kreis geschlossen ist und eine Spannungsquelle da ist', 'Nur wenn ein Schalter fehlt', 'Immer, auch ohne Quelle'], 1,
    'Es braucht Quelle, Leitung und Verbraucher in einem geschlossenen Kreis. Ist der Kreis offen, fließt nichts.');

  /* ---------- spannung ---------- */
  Q('grundlagen', 'spannung', 1, 'Welche Einheit hat die elektrische Spannung?',
    ['Ampere (A)', 'Volt (V)', 'Ohm (Ω)', 'Watt (W)'], 1,
    'Spannung (Formelzeichen U) wird in Volt gemessen. Ampere ist die Einheit des Stroms, Ohm die des Widerstands.');
  Q('grundlagen', 'spannung', 1, 'Was beschreibt die Spannung im Wasser-Vergleich?',
    ['Die Wassermenge pro Sekunde', 'Den Druck der Pumpe', 'Die Engstelle im Rohr', 'Die Länge des Rohrs'], 1,
    'Spannung ist der „Antrieb“ wie der Pumpendruck. Die Wassermenge entspricht dem Strom, die Engstelle dem Widerstand.');
  Q('grundlagen', 'spannung', 1, 'Eine Batterie liegt unbenutzt im Regal. Hat sie eine Spannung?',
    ['Nein, ohne Strom gibt es keine Spannung', 'Ja, die Spannung ist auch ohne Strom da', 'Nur wenn sie warm ist', 'Nur wenn ein Schalter dran ist'], 1,
    'Spannung ist der Unterschied zwischen Plus- und Minuspol und bleibt bestehen. Strom fließt erst, wenn der Kreis geschlossen wird.');
  Q('grundlagen', 'spannung', 1, 'Wie schließt man ein Voltmeter an?',
    ['In Reihe zum Verbraucher', 'Parallel zu den beiden Punkten, zwischen denen man misst', 'Nur an Erde', 'Gar nicht, es misst von allein'], 1,
    'Spannung misst man zwischen zwei Punkten, also parallel. Der Strom wird dagegen in Reihe gemessen.');
  Q('grundlagen', 'spannung', 1, 'Welche Spannung hat eine normale Haushaltssteckdose in Deutschland?',
    ['12 V', '48 V', '230 V', '1000 V'], 2,
    'Im Haushalt liegen 230 V an. Das ist lebensgefährlich. Bei 12 V handelt es sich z. B. um eine Auto-Batterie.');

  /* ---------- stromstaerke ---------- */
  Q('grundlagen', 'stromstaerke', 1, 'Welche Einheit hat die Stromstärke?',
    ['Volt (V)', 'Ohm (Ω)', 'Ampere (A)', 'Watt (W)'], 2,
    'Die Stromstärke (Formelzeichen I) wird in Ampere gemessen.');
  Q('grundlagen', 'stromstaerke', 1, 'Was ist elektrischer Strom?',
    ['Ein Druck in der Leitung', 'Die gerichtete Bewegung von Ladungsträgern', 'Das Bremsen der Elektronen', 'Die Farbe der Leitung'], 1,
    'Strom ist die Bewegung von Elektronen. Druck wäre die Spannung, Bremsen der Widerstand.');
  Q('grundlagen', 'stromstaerke', 1, 'Wie wird ein Amperemeter angeschlossen?',
    ['Parallel zum Verbraucher', 'In Reihe, der Strom fließt durch das Gerät', 'Zwischen Plus und Erde', 'Es wird nur an die Steckdose gehalten'], 1,
    'Der Strom muss durch das Messgerät hindurch. Parallel angeschlossen wäre es ein Kurzschluss.');
  Q('grundlagen', 'stromstaerke', 1, 'Wie viele Milliampere sind 1 Ampere?',
    ['10 mA', '100 mA', '1000 mA', '1 000 000 mA'], 2,
    '„Milli“ bedeutet Tausendstel. Also sind 1000 mA gleich 1 A.');
  Q('grundlagen', 'stromstaerke', 1, 'Was ist für den menschlichen Körper gefährlich?',
    ['Nur die Spannung, nie der Strom', 'Der Strom, der durch den Körper fließt', 'Die Farbe der Leitung', 'Nur die Frequenz'], 1,
    'Gefährlich ist der Strom durch den Körper. Die Spannung treibt ihn an. Wie groß er wird, hängt vom Widerstand ab.');

  /* ---------- widerstand ---------- */
  Q('grundlagen', 'widerstand', 1, 'Welche Einheit hat der elektrische Widerstand?',
    ['Volt (V)', 'Ampere (A)', 'Ohm (Ω)', 'Hertz (Hz)'], 2,
    'Der Widerstand (Formelzeichen R) wird in Ohm gemessen, geschrieben mit dem Zeichen Ω.');
  Q('grundlagen', 'widerstand', 1, 'Was passiert mit dem Strom, wenn bei gleicher Spannung der Widerstand größer wird?',
    ['Der Strom wird größer', 'Der Strom wird kleiner', 'Der Strom bleibt gleich', 'Der Strom ändert die Richtung'], 1,
    'Mehr Widerstand bremst stärker. Bei gleicher Spannung fließt weniger Strom.');
  Q('grundlagen', 'widerstand', 1, 'Welche Leitung hat bei gleicher Länge und gleichem Material den kleineren Widerstand?',
    ['Die dünne Leitung', 'Die dicke Leitung', 'Beide gleich', 'Die gebogene Leitung'], 1,
    'Eine dicke Leitung hat mehr Platz für die Elektronen, also weniger Widerstand. Wie bei einem breiten Rohr.');
  Q('grundlagen', 'widerstand', 1, 'Was entsteht, wenn Strom durch einen Widerstand fließt?',
    ['Kälte', 'Wärme', 'Wasser', 'Gar nichts'], 1,
    'Beim Bremsen der Elektronen entsteht Wärme. Das nutzt man bei Herdplatten, aber es kann Leitungen überhitzen.');
  Q('grundlagen', 'widerstand', 1, 'Mit welchen Buchstaben kürzt man Spannung, Strom und Widerstand ab (URI)?',
    ['U = Strom, R = Spannung, I = Widerstand', 'U = Spannung, R = Widerstand, I = Stromstärke', 'U = Widerstand, R = Strom, I = Spannung', 'U = Leistung, R = Strom, I = Arbeit'], 1,
    'U steht für die Spannung, R für den Widerstand (Resistance), I für die Stromstärke (Intensität).');
})(window);
