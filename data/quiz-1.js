/* quiz-1.js – Fragen: Grundlagen, Gleichstrom, Felder
   EL.Q(Thema, Lektion, Stufe 1-3, Frage, [Antworten], richtigerIndex | [Indizes], Erklärung) */
(function (g) {
  'use strict';
  const Q = g.EL.Q;

  /* ---------- strom ---------- */
  Q('grundlagen', 'strom', 1, 'Welche Einheit hat die elektrische Stromstärke?',
    ['Volt (V)', 'Ampere (A)', 'Ohm (Ω)', 'Watt (W)'], 1,
    'Die Stromstärke I wird in Ampere gemessen. Volt ist die Einheit der Spannung, Ohm die des Widerstands und Watt die der Leistung.');
  Q('grundlagen', 'strom', 1, 'Wie wird ein Amperemeter in den Stromkreis eingebaut?',
    ['Parallel zum Verbraucher', 'In Reihe mit dem Verbraucher', 'Parallel zur Spannungsquelle', 'Es wird nur an die Erde angeschlossen'], 1,
    'Der gesamte Strom muss durch das Amperemeter fließen, deshalb liegt es in Reihe. Parallel zur Quelle angeschlossen wäre es ein Kurzschluss, weil sein Innenwiderstand sehr klein ist.');
  Q('grundlagen', 'strom', 1, 'Im Wasser-Vergleich entspricht die elektrische Spannung …',
    ['der Wassermenge pro Sekunde', 'der Engstelle im Rohr', 'dem Druck, den die Pumpe erzeugt', 'dem Durchmesser des Rohres'], 2,
    'Die Pumpe erzeugt Druck, das ist die Spannung. Die Wassermenge pro Sekunde ist die Stromstärke, die Engstelle der Widerstand.');
  Q('grundlagen', 'strom', 1, 'Durch eine Lampe fließen 3 A für 20 s. Welche Ladung ist geflossen?',
    ['6,7 As', '23 As', '60 As', '60 A'], 2,
    'Q = I · t = 3 A · 20 s = 60 As (= 60 C). Das Ergebnis ist eine Ladung (As), kein Strom (A). 6,7 wäre t geteilt durch I.');
  Q('grundlagen', 'strom', 1, 'In welche Richtung zeigt die technische Stromrichtung?',
    ['Von Minus nach Plus', 'Von Plus nach Minus', 'Immer von links nach rechts', 'Sie wechselt bei jedem Bauteil'], 1,
    'Per Festlegung fließt der Strom außerhalb der Quelle von Plus nach Minus. Die Elektronen wandern tatsächlich von Minus nach Plus, in Plänen gilt aber die technische Richtung.');
  Q('grundlagen', 'strom', 2, 'Ein Voltmeter soll eine Spannung am Verbraucher messen. Wie schließt du es an und welchen Innenwiderstand hat es?',
    ['In Reihe, sehr klein', 'In Reihe, sehr groß', 'Parallel, sehr klein', 'Parallel, sehr groß'], 3,
    'Spannung misst man zwischen zwei Punkten, also parallel. Der Innenwiderstand ist sehr groß, damit das Messgerät den Stromkreis kaum beeinflusst.');

  /* ---------- uir ---------- */
  Q('grundlagen', 'uir', 1, 'Welches Formelzeichen hat der elektrische Widerstand?',
    ['W', 'Ω', 'R', 'S'], 2,
    'Das Formelzeichen ist R. Ω (Ohm) ist die Einheit, W steht für Arbeit bzw. Watt, S für Scheinleistung bzw. Siemens.');
  Q('grundlagen', 'uir', 1, 'Welche Angabe ist vollständig und korrekt?',
    ['U = 230', 'U = V', 'U = 230 V', '230 = V'], 2,
    'Eine Größe besteht aus Zahlenwert und Einheit: U = 230 V. Ohne Einheit ist die Angabe unvollständig.');
  Q('grundlagen', 'uir', 1, 'Wofür steht die Einheit Hertz (Hz)?',
    ['Leistung', 'Frequenz', 'Kapazität', 'Spannung'], 1,
    'Hertz ist die Einheit der Frequenz: 1 Hz = eine Schwingung pro Sekunde. Das Netz hat 50 Hz.');
  Q('grundlagen', 'uir', 1, 'Wie viele Wattsekunden hat 1 Kilowattstunde?',
    ['1000 Ws', '3600 Ws', '60 000 Ws', '3 600 000 Ws'], 3,
    '1 kWh = 1000 W · 3600 s = 3 600 000 Ws.');
  Q('grundlagen', 'uir', 2, 'Aus welcher Einheitenkombination ergibt sich die Einheit Volt?',
    ['Ω · A', 'Ω / A', 'A / Ω', 'W · A'], 0,
    'Aus U = R · I folgt V = Ω · A. Ω/A und A/Ω ergeben keine Spannungseinheit, W · A schon gar nicht (U = P / I, also W / A).');

  /* ---------- vorsaetze ---------- */
  Q('grundlagen', 'vorsaetze', 1, 'Wie viel Ohm sind 4,7 kΩ?',
    ['47 Ω', '470 Ω', '4700 Ω', '47 000 Ω'], 2,
    'Kilo bedeutet 1000. 4,7 · 1000 Ω = 4700 Ω.');
  Q('grundlagen', 'vorsaetze', 1, 'Wie viel Ampere sind 250 mA?',
    ['0,025 A', '0,25 A', '2,5 A', '250 A'], 1,
    'Milli bedeutet ein Tausendstel. 250 mA = 250 : 1000 A = 0,25 A.');
  Q('grundlagen', 'vorsaetze', 1, 'Wie viel Nanofarad sind 0,5 µF?',
    ['5 nF', '50 nF', '500 nF', '5000 nF'], 2,
    '1 µF = 1000 nF, also 0,5 µF = 500 nF.');
  Q('grundlagen', 'vorsaetze', 2, 'Wie viel Quadratmeter sind 1 mm²?',
    ['10⁻³ m²', '10⁻⁶ m²', '10⁻⁹ m²', '10⁻¹² m²'], 1,
    '1 mm = 10⁻³ m, also 1 mm² = (10⁻³ m)² = 10⁻⁶ m². Bei Flächen wird der Faktor quadriert.');
  Q('grundlagen', 'vorsaetze', 1, 'Welcher der folgenden Werte ist der größte?',
    ['0,5 A', '900 mA', '1,1 A', '1050 mA'], 2,
    'In A umgerechnet: 0,5 A, 0,9 A, 1,1 A, 1,05 A. Der größte Wert ist 1,1 A.');
  Q('grundlagen', 'vorsaetze', 2, 'Wie viele Kiloohm sind 2,2 MΩ?',
    ['0,0022 kΩ', '22 kΩ', '220 kΩ', '2200 kΩ'], 3,
    '1 MΩ = 1000 kΩ, also 2,2 MΩ = 2200 kΩ.');

  /* ---------- ohm ---------- */
  Q('grundlagen', 'ohm', 1, 'Ein Widerstand liegt an 12 V, es fließen 0,5 A. Wie groß ist der Widerstand?',
    ['6 Ω', '12 Ω', '24 Ω', '60 Ω'], 2,
    'R = U / I = 12 V / 0,5 A = 24 Ω. Wer 12 · 0,5 rechnet, kommt auf 6 und hat die Formel verwechselt.');
  Q('grundlagen', 'ohm', 1, 'Durch 470 Ω fließen 20 mA. Welche Spannung liegt an?',
    ['0,094 V', '9,4 V', '23,5 V', '94 V'], 1,
    'U = R · I = 470 Ω · 0,02 A = 9,4 V. Milliampere zuerst in Ampere umrechnen.');
  Q('grundlagen', 'ohm', 1, 'Ein Heizgerät hat 52,9 Ω und liegt an 230 V. Welcher Strom fließt?',
    ['0,23 A', '4,35 A', '12 168 A', '23 A'], 1,
    'I = U / R = 230 V / 52,9 Ω ≈ 4,35 A. Die anderen Werte entstehen durch falsches Umstellen oder Kommafehler.');
  Q('grundlagen', 'ohm', 1, 'Die Spannung an einem ohmschen Widerstand wird verdoppelt. Was passiert mit dem Strom?',
    ['Er halbiert sich', 'Er bleibt gleich', 'Er verdoppelt sich', 'Er vervierfacht sich'], 2,
    'I = U / R: Bei gleichem R ist der Strom proportional zur Spannung. Er verdoppelt sich.');
  Q('grundlagen', 'ohm', 1, 'Bei gleicher Spannung wird der Widerstand verdoppelt. Was passiert mit dem Strom?',
    ['Er halbiert sich', 'Er bleibt gleich', 'Er verdoppelt sich', 'Er wird null'], 0,
    'I = U / R: Doppelter Widerstand bedeutet halber Strom.');
  Q('grundlagen', 'ohm', 2, 'Wie sieht die Kennlinie I(U) eines ohmschen Widerstands aus?',
    ['Gerade durch den Nullpunkt', 'Parabel', 'Waagerechte Gerade', 'Knick bei 0,7 V'], 0,
    'Bei konstantem R ist I proportional zu U, das ergibt eine Gerade durch den Nullpunkt. Der Knick bei 0,7 V gehört zur Siliziumdiode.');
  Q('grundlagen', 'ohm', 2, 'Welchen Leitwert hat ein Widerstand von 50 Ω?',
    ['0,02 S', '0,2 S', '2 S', '50 S'], 0,
    'G = 1 / R = 1 / 50 Ω = 0,02 S.');

  /* ---------- leiterR ---------- */
  Q('grundlagen', 'leiterR', 2, 'Eine Kupferader (κ = 56 m/(Ω·mm²)) ist 100 m lang und hat 1,5 mm². Wie groß ist ihr Widerstand?',
    ['0,84 Ω', '1,19 Ω', '2,38 Ω', '8,4 Ω'], 1,
    'R = l / (κ · A) = 100 / (56 · 1,5) Ω = 1,19 Ω. Hin- und Rückleiter zusammen wären 2,38 Ω.');
  Q('grundlagen', 'leiterR', 1, 'Wie ändert sich der Widerstand eines Drahtes, wenn man bei gleicher Länge den Querschnitt verdoppelt?',
    ['Er verdoppelt sich', 'Er halbiert sich', 'Er bleibt gleich', 'Er vervierfacht sich'], 1,
    'R = l / (κ · A): Doppelter Querschnitt bedeutet halber Widerstand, weil mehr Platz für den Strom da ist.');
  Q('grundlagen', 'leiterR', 1, 'Was passiert bei Metallen wie Kupfer, wenn die Temperatur steigt?',
    ['Der Widerstand sinkt', 'Der Widerstand steigt', 'Der Widerstand bleibt gleich', 'Das Metall wird zum Isolator'], 1,
    'Metalle haben einen positiven Temperaturkoeffizienten: Warm bedeutet größerer Widerstand. Bei Heißleitern (NTC) ist es umgekehrt.');
  Q('grundlagen', 'leiterR', 2, 'Ein Widerstand hat die Ringe gelb – violett – orange – gold. Welcher Wert und welche Toleranz?',
    ['4,7 kΩ ± 5 %', '47 kΩ ± 5 %', '470 kΩ ± 5 %', '47 kΩ ± 10 %'], 1,
    'Gelb = 4, Violett = 7, Orange = ×1000: 47 000 Ω = 47 kΩ. Gold bedeutet ± 5 %, Silber wäre ± 10 %.');
  Q('grundlagen', 'leiterR', 2, 'Ein Widerstand hat die Ringe braun – schwarz – rot – gold. Welchen Wert hat er?',
    ['100 Ω', '1 kΩ', '10 kΩ', '102 Ω'], 1,
    'Braun = 1, Schwarz = 0, Rot = ×100: 10 · 100 Ω = 1000 Ω = 1 kΩ.');
  Q('grundlagen', 'leiterR', 2, 'Ein Verbraucher ist 30 m von der Verteilung entfernt (einfache Länge). Welche Leiterlänge zählt für den Spannungsfall bei Wechselstrom?',
    ['15 m', '30 m', '60 m', '90 m'], 2,
    'Der Strom fließt hin und zurück (Außenleiter und Neutralleiter), also zählt die doppelte Länge: 60 m.');
  Q('grundlagen', 'leiterR', 1, 'Was kennzeichnet einen NTC-Widerstand (Heißleiter)?',
    ['Sein Widerstand sinkt bei Erwärmung', 'Sein Widerstand steigt bei Erwärmung', 'Er ist unabhängig von der Temperatur', 'Er leitet nur in einer Richtung'], 0,
    'NTC steht für „negative temperature coefficient“. Bei Erwärmung nimmt der Widerstand ab. Der Gegentyp ist der PTC (Kaltleiter).');

  /* ---------- leistung ---------- */
  Q('grundlagen', 'leistung', 1, 'Ein Gerät nimmt bei 230 V einen Strom von 5 A auf. Welche Leistung ist das?',
    ['46 W', '225 W', '1150 W', '1 150 000 W'], 2,
    'P = U · I = 230 V · 5 A = 1150 W.');
  Q('grundlagen', 'leistung', 2, 'Durch einen Widerstand von 10 Ω fließen 2 A. Welche Leistung wird umgesetzt?',
    ['20 W', '40 W', '5 W', '200 W'], 1,
    'P = I² · R = (2 A)² · 10 Ω = 40 W. Wer I · R = 20 rechnet, hat nur die Spannung (20 V) berechnet.');
  Q('grundlagen', 'leistung', 1, 'Ein 2-kW-Heizgerät läuft 3 Stunden. Wie viel Energie wird verbraucht?',
    ['0,67 kWh', '5 kWh', '6 kWh', '6000 kWh'], 2,
    'W = P · t = 2 kW · 3 h = 6 kWh.');
  Q('grundlagen', 'leistung', 1, 'Der Strom kostet 0,30 Euro je kWh. Was kosten 6 kWh?',
    ['0,50 Euro', '1,80 Euro', '2,00 Euro', '18 Euro'], 1,
    'Kosten = 6 kWh · 0,30 Euro/kWh = 1,80 Euro.');
  Q('grundlagen', 'leistung', 1, 'Ein Motor nimmt 5,5 kW auf und gibt 4,8 kW ab. Wie groß ist der Wirkungsgrad?',
    ['ca. 87 %', 'ca. 115 %', 'ca. 13 %', 'ca. 50 %'], 0,
    'η = P_ab / P_zu = 4,8 / 5,5 ≈ 0,87 = 87 %. Der Wirkungsgrad ist immer kleiner als 100 %. 13 % wäre der Verlustanteil.');
  Q('grundlagen', 'leistung', 2, 'Ein Gerät mit η = 0,8 gibt 400 W ab. Welche Leistung nimmt es auf?',
    ['320 W', '400 W', '480 W', '500 W'], 3,
    'P_zu = P_ab / η = 400 W / 0,8 = 500 W. Die Verluste von 100 W erwärmen das Gerät.');
  Q('grundlagen', 'leistung', 2, 'Drei Stufen haben die Wirkungsgrade 0,9, 0,95 und 0,8. Wie groß ist der Gesamtwirkungsgrad?',
    ['0,68', '0,88', '0,95', '2,65'], 0,
    'Wirkungsgrade hintereinander werden multipliziert: 0,9 · 0,95 · 0,8 = 0,684 ≈ 0,68. Der Mittelwert 0,88 wäre falsch.');

  /* ---------- reihe ---------- */
  Q('gleichstrom', 'reihe', 1, 'Welche Größe ist in einer Reihenschaltung an allen Bauteilen gleich?',
    ['Die Spannung', 'Der Strom', 'Die Leistung', 'Der Widerstand'], 1,
    'In einer Reihenschaltung gibt es nur einen Weg. Der Strom ist überall gleich, die Spannungen teilen sich auf.');
  Q('gleichstrom', 'reihe', 1, 'Wie groß ist der Gesamtwiderstand von 100 Ω, 220 Ω und 470 Ω in Reihe?',
    ['70 Ω', '790 Ω', '100 Ω', '21 Ω'], 1,
    'In Reihe werden die Widerstände addiert: 100 + 220 + 470 = 790 Ω.');
  Q('gleichstrom', 'reihe', 2, 'Zwei Widerstände (R1 = 100 Ω, R2 = 300 Ω) liegen in Reihe an 20 V. Welche Spannung liegt an R1?',
    ['5 V', '10 V', '15 V', '20 V'], 0,
    'U1 = U · R1 / (R1 + R2) = 20 V · 100 / 400 = 5 V. An R2 liegen 15 V.');
  Q('gleichstrom', 'reihe', 1, 'In einer Reihenschaltung fällt ein Verbraucher durch Drahtbruch aus. Was passiert mit den anderen?',
    ['Sie leuchten heller', 'Sie bleiben unverändert', 'Sie gehen ebenfalls aus', 'Sie werden parallel geschaltet'], 2,
    'Der Stromkreis ist unterbrochen, also fließt kein Strom mehr. Alle Verbraucher in der Reihe gehen aus.');
  Q('gleichstrom', 'reihe', 2, 'Eine LED (U_F = 2 V, 20 mA) soll an 12 V betrieben werden. Welcher Vorwiderstand ist nötig?',
    ['100 Ω', '500 Ω', '600 Ω', '10 Ω'], 1,
    'R_V = (U − U_F) / I = (12 V − 2 V) / 0,02 A = 500 Ω.');
  Q('gleichstrom', 'reihe', 1, 'Wie verteilt sich die Gesamtspannung auf Widerstände in Reihe?',
    ['Gleichmäßig', 'Im Verhältnis der Widerstände', 'Der kleinste bekommt am meisten', 'Gar nicht'], 1,
    'Je größer der Widerstand, desto größer die Teilspannung (U1 : U2 = R1 : R2).');

  /* ---------- parallel ---------- */
  Q('gleichstrom', 'parallel', 1, 'Welche Größe ist in einer Parallelschaltung an allen Zweigen gleich?',
    ['Der Strom', 'Die Spannung', 'Die Leistung', 'Der Widerstand'], 1,
    'Alle Zweige liegen an denselben zwei Punkten, also gleiche Spannung. Die Ströme addieren sich.');
  Q('gleichstrom', 'parallel', 1, 'Zwei Widerstände mit je 100 Ω liegen parallel. Wie groß ist der Ersatzwiderstand?',
    ['200 Ω', '100 Ω', '50 Ω', '25 Ω'], 2,
    'Bei zwei gleichen Widerständen ist der Ersatzwiderstand die Hälfte: 50 Ω.');
  Q('gleichstrom', 'parallel', 2, 'Welche Aussage über den Ersatzwiderstand paralleler Widerstände ist richtig?',
    ['Er ist größer als der größte Einzelwiderstand', 'Er ist die Summe aller Einzelwiderstände', 'Er ist kleiner als der kleinste Einzelwiderstand', 'Er ist der Mittelwert'], 2,
    'Mit jedem weiteren Zweig kommt ein zusätzlicher Stromweg hinzu, der Gesamtwiderstand sinkt immer unter den kleinsten Einzelwert.');
  Q('gleichstrom', 'parallel', 2, '200 Ω und 300 Ω liegen parallel. Wie groß ist R_ges?',
    ['500 Ω', '250 Ω', '120 Ω', '60 Ω'], 2,
    'R = (200 · 300) / (200 + 300) = 60 000 / 500 = 120 Ω. 60 ist nur das Zwischenergebnis des Zählers geteilt durch 1000.');
  Q('gleichstrom', 'parallel', 1, 'Drei Verbraucher liegen parallel an 230 V und nehmen 1 A, 2 A und 3 A auf. Wie groß ist der Gesamtstrom?',
    ['2 A', '3 A', '6 A', '230 A'], 2,
    'In der Parallelschaltung addieren sich die Zweigströme: 1 + 2 + 3 = 6 A.');
  Q('gleichstrom', 'parallel', 1, 'Warum werden Steckdosen im Haus parallel geschaltet?',
    ['Damit der Strom überall gleich ist', 'Damit jeder Verbraucher die volle Spannung bekommt', 'Weil Parallelschaltung weniger Kupfer braucht', 'Damit bei Ausfall alle ausgehen'], 1,
    'In der Parallelschaltung liegt jeder Verbraucher an 230 V und arbeitet unabhängig von den anderen.');
  Q('gleichstrom', 'parallel', 3, 'R1 = 100 Ω liegt in Reihe mit R2 = 200 Ω ∥ R3 = 300 Ω an 22 V. Welcher Strom fließt durch R2?',
    ['40 mA', '60 mA', '100 mA', '110 mA'], 1,
    'R_ges = 100 + 120 = 220 Ω, I = 100 mA. U1 = 10 V, an R2/R3 liegen 12 V. I2 = 12 V / 200 Ω = 60 mA (I3 = 40 mA).');

  /* ---------- kirchhoff ---------- */
  Q('gleichstrom', 'kirchhoff', 1, 'Was besagt die Knotenregel?',
    ['Die Summe der Spannungen im Knoten ist null', 'Die Summe der zufließenden Ströme ist gleich der Summe der abfließenden', 'In jedem Knoten ist der Strom null', 'Die Spannung am Knoten ist immer 230 V'], 1,
    'Ladung geht nicht verloren: Was in den Knoten hineinfließt, fließt auch wieder heraus.');
  Q('gleichstrom', 'kirchhoff', 1, 'Was besagt die Maschenregel?',
    ['Die Summe aller Spannungen in einer geschlossenen Masche ist null', 'Die Summe aller Ströme in der Masche ist null', 'Jede Masche braucht eine Sicherung', 'Die Spannung ist in jeder Masche gleich'], 0,
    'Die Quellenspannung entspricht der Summe der Spannungsfälle an den Verbrauchern (mit Vorzeichen: ΣU = 0).');
  Q('gleichstrom', 'kirchhoff', 1, 'In einen Knoten fließen 5 A und 3 A hinein, 2 A fließen ab. Wie groß ist der zweite abfließende Strom?',
    ['2 A', '4 A', '6 A', '10 A'], 2,
    '5 A + 3 A = 8 A fließen hinein, 2 A ab, also müssen 6 A über den anderen Weg abfließen.');
  Q('gleichstrom', 'kirchhoff', 1, 'Eine 12-V-Quelle speist drei Verbraucher in Reihe. An zweien messen Sie 3 V und 4 V. Wie groß ist die Spannung am dritten?',
    ['3 V', '5 V', '7 V', '12 V'], 1,
    '12 V − 3 V − 4 V = 5 V (Maschenregel).');

  /* ---------- magnet ---------- */
  Q('felder', 'magnet', 1, 'Welche Einheit hat die magnetische Flussdichte B?',
    ['Weber (Wb)', 'Tesla (T)', 'Henry (H)', 'Ampere pro Meter (A/m)'], 1,
    'B wird in Tesla gemessen. Weber ist die Einheit des Flusses Φ, Henry die der Induktivität, A/m die der Feldstärke H.');
  Q('felder', 'magnet', 1, 'Was zeigt der Daumen bei der Rechte-Hand-Regel für einen stromdurchflossenen Leiter?',
    ['Die Feldrichtung', 'Die Stromrichtung', 'Die Kraftrichtung', 'Die Bewegungsrichtung der Elektronen'], 1,
    'Daumen = (technische) Stromrichtung, die gekrümmten Finger zeigen die Richtung der Feldlinien um den Leiter.');
  Q('felder', 'magnet', 2, 'Eine Spule hat 500 Windungen und führt 2 A. Die Feldlinienlänge beträgt 0,25 m. Wie groß ist die Feldstärke H?',
    ['250 A/m', '1000 A/m', '4000 A/m', '40 000 A/m'], 2,
    'H = I · N / l = 2 A · 500 / 0,25 m = 4000 A/m.');
  Q('felder', 'magnet', 1, 'Warum verwendet man bei Spulen einen Eisenkern?',
    ['Er schützt vor Berührung', 'Er verstärkt das Magnetfeld erheblich', 'Er senkt den Strom', 'Er erzeugt Gleichspannung'], 1,
    'Eisen hat eine große Permeabilitätszahl μr und bündelt das Feld. Bei gleichem Strom wird das Feld viel stärker.');
  Q('felder', 'magnet', 2, 'Ein Leiter von 0,2 m Länge führt 10 A in einem senkrechten Feld von 0,5 T. Welche Kraft wirkt?',
    ['0,1 N', '1 N', '10 N', '100 N'], 1,
    'F = B · I · l = 0,5 T · 10 A · 0,2 m = 1 N. Das ist das Motorprinzip.');

  /* ---------- induktion ---------- */
  Q('felder', 'induktion', 1, 'Wann wird in einer Spule eine Spannung induziert?',
    ['Wenn ein konstantes Magnetfeld die Spule durchsetzt', 'Wenn sich der magnetische Fluss durch die Spule ändert', 'Nur bei Gleichstrom', 'Nur bei Eisenkern'], 1,
    'Entscheidend ist die Änderung des Flusses. Ein ruhendes, konstantes Feld induziert keine Spannung.');
  Q('felder', 'induktion', 2, 'Ein Leiter (0,4 m) bewegt sich mit 5 m/s senkrecht durch ein Feld mit 0,8 T. Welche Spannung wird induziert?',
    ['0,16 V', '1,6 V', '16 V', '1,6 mV'], 1,
    'u = B · l · v = 0,8 T · 0,4 m · 5 m/s = 1,6 V.');
  Q('felder', 'induktion', 1, 'Was sagt die Lenzsche Regel?',
    ['Die induzierte Spannung wirkt ihrer Ursache entgegen', 'Die induzierte Spannung verstärkt ihre Ursache', 'Induktion gibt es nur bei Wechselstrom', 'Die induzierte Spannung ist immer null'], 0,
    'Die Gegenspannung bremst den Stromanstieg in einer Spule. Wäre es umgekehrt, würde sich der Strom von selbst aufschaukeln.');
  Q('felder', 'induktion', 2, 'Wozu dient eine Freilaufdiode parallel zu einer Relaisspule?',
    ['Sie erhöht die Anzugskraft', 'Sie leitet die Abschaltspannungsspitze ab', 'Sie wandelt Wechsel- in Gleichstrom', 'Sie begrenzt den Einschaltstrom'], 1,
    'Beim Abschalten induziert die Spule eine hohe Spannung. Die Freilaufdiode lässt den Strom weiterfließen und schützt Transistor und Kontakte.');
  Q('felder', 'induktion', 1, 'Welche Einheit hat die Induktivität?',
    ['Farad', 'Henry', 'Tesla', 'Siemens'], 1,
    'Die Induktivität L wird in Henry (H) gemessen. Farad gehört zur Kapazität.');

  /* ---------- kondensator ---------- */
  Q('felder', 'kondensator', 1, 'Was speichert ein Kondensator?',
    ['Magnetische Energie', 'Elektrische Ladung und Energie im elektrischen Feld', 'Wärme', 'Nur Gleichstrom'], 1,
    'Ein Kondensator speichert Ladung. Die Energie steckt im elektrischen Feld zwischen den Platten. Magnetische Energie speichert die Spule.');
  Q('felder', 'kondensator', 1, 'Zwei Kondensatoren (10 µF und 22 µF) liegen parallel. Wie groß ist die Gesamtkapazität?',
    ['6,9 µF', '12 µF', '32 µF', '220 µF'], 2,
    'Parallel addieren sich die Kapazitäten: 10 + 22 = 32 µF. Bei Reihenschaltung wäre es 6,9 µF.');
  Q('felder', 'kondensator', 2, 'Wie groß ist die Zeitkonstante τ bei R = 10 kΩ und C = 100 µF?',
    ['0,1 s', '1 s', '10 s', '100 s'], 1,
    'τ = R · C = 10 000 Ω · 0,0001 F = 1 s.');
  Q('felder', 'kondensator', 1, 'Nach wie vielen Zeitkonstanten gilt ein Kondensator als vollständig geladen?',
    ['1 τ', '2 τ', '5 τ', '10 τ'], 2,
    'Nach 1τ sind 63 %, nach 5τ etwa 99,3 % erreicht. Technisch gilt er dann als voll.');
  Q('felder', 'kondensator', 3, 'Welche Energie steckt in einem 100-µF-Kondensator, der auf 10 V geladen ist?',
    ['0,5 mJ', '5 mJ', '50 mJ', '1 J'], 1,
    'W = ½ · C · U² = 0,5 · 100·10⁻⁶ F · (10 V)² = 5·10⁻³ J = 5 mJ.');
  Q('felder', 'kondensator', 1, 'Warum sind geladene Kondensatoren in Netzteilen und Umrichtern gefährlich?',
    ['Sie sind sehr heiß', 'Sie können nach dem Abschalten noch gefährliche Spannung halten', 'Sie erzeugen Magnetfelder', 'Sie sind radioaktiv'], 1,
    'Auch bei abgeschaltetem Gerät kann der Kondensator Ladung speichern. Vor Arbeiten entladen bzw. die Entladezeit abwarten und nachmessen.');
})(typeof window !== 'undefined' ? window : globalThis);
