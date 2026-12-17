/* quiz-2.js – Fragen: Wechselstrom, Drehstrom, Maschinen */
(function (g) {
  'use strict';
  const Q = g.EL.Q;

  /* ---------- wechsel ---------- */
  Q('wechselstrom', 'wechsel', 1, 'Wie groß ist die Periodendauer bei 50 Hz?',
    ['2 ms', '20 ms', '50 ms', '0,5 s'], 1,
    'T = 1 / f = 1 / 50 Hz = 0,02 s = 20 ms.');
  Q('wechselstrom', 'wechsel', 1, 'Welchen Scheitelwert hat die Netzspannung 230 V (Effektivwert)?',
    ['ca. 163 V', 'ca. 230 V', 'ca. 325 V', 'ca. 460 V'], 2,
    'û = √2 · U = 1,414 · 230 V ≈ 325 V. Der Scheitelwert ist immer größer als der Effektivwert.');
  Q('wechselstrom', 'wechsel', 1, 'Was bedeutet der Effektivwert eines Wechselstroms?',
    ['Der höchste Augenblickswert', 'Der Mittelwert über eine volle Periode', 'Der Gleichstrom mit gleicher Wärmewirkung', 'Der Wert zum Zeitpunkt null'], 2,
    'Ein Wechselstrom mit 1 A Effektivwert erwärmt einen Widerstand wie 1 A Gleichstrom. Der Mittelwert einer Sinusschwingung über die Periode ist null.');
  Q('wechselstrom', 'wechsel', 2, 'Wie groß ist die Kreisfrequenz ω bei 50 Hz?',
    ['50 1/s', '157 1/s', '314 1/s', '628 1/s'], 2,
    'ω = 2π · f = 6,283 · 50 Hz ≈ 314 1/s.');
  Q('wechselstrom', 'wechsel', 2, 'Ein Signal hat die Periodendauer 4 ms. Welche Frequenz hat es?',
    ['25 Hz', '125 Hz', '250 Hz', '4000 Hz'], 2,
    'f = 1 / T = 1 / 0,004 s = 250 Hz.');
  Q('wechselstrom', 'wechsel', 2, 'Wofür braucht man ein Multimeter mit „True RMS“?',
    ['Um Gleichspannung zu messen', 'Um den Effektivwert verzerrter (nicht sinusförmiger) Größen richtig zu messen', 'Um Widerstände genauer zu messen', 'Um Frequenzen über 1 MHz zu messen'], 1,
    'Einfache Multimeter rechnen den Effektivwert nur für reinen Sinus richtig. Bei Dimmern oder Umrichtern zeigen sie falsche Werte, True-RMS-Geräte nicht.');

  /* ---------- wechselRLC ---------- */
  Q('wechselstrom', 'wechselRLC', 1, 'Was passiert mit dem induktiven Blindwiderstand X_L, wenn die Frequenz steigt?',
    ['Er sinkt', 'Er steigt', 'Er bleibt gleich', 'Er wird negativ'], 1,
    'X_L = 2π · f · L steigt proportional zur Frequenz. Spulen sperren hohe Frequenzen.');
  Q('wechselstrom', 'wechselRLC', 1, 'Was passiert mit dem kapazitiven Blindwiderstand X_C, wenn die Frequenz steigt?',
    ['Er steigt', 'Er sinkt', 'Er bleibt gleich', 'Er verdoppelt sich'], 1,
    'X_C = 1 / (2π · f · C) wird mit steigender Frequenz kleiner. Kondensatoren lassen hohe Frequenzen durch.');
  Q('wechselstrom', 'wechselRLC', 2, 'Wie groß ist X_L einer Spule mit 0,1 H bei 50 Hz?',
    ['5 Ω', '31,4 Ω', '314 Ω', '3,14 Ω'], 1,
    'X_L = 2π · 50 Hz · 0,1 H = 31,4 Ω.');
  Q('wechselstrom', 'wechselRLC', 2, 'Was bedeutet die Merkhilfe ELI?',
    ['Bei der Induktivität eilt die Spannung dem Strom voraus', 'Bei der Induktivität eilt der Strom der Spannung voraus', 'Beim Kondensator eilt die Spannung dem Strom voraus', 'Strom und Spannung sind in Phase'], 0,
    'ELI: E (Spannung) eilt vor I (Strom) bei L. Der Strom kommt bei der Spule später.');
  Q('wechselstrom', 'wechselRLC', 2, 'Was bedeutet die Merkhilfe ICE?',
    ['Beim Kondensator eilt der Strom der Spannung voraus', 'Beim Kondensator eilt die Spannung dem Strom voraus', 'Bei der Spule eilt der Strom voraus', 'Der Strom ist beim Kondensator null'], 0,
    'ICE: I (Strom) eilt vor E (Spannung) bei C. Der Strom fließt zuerst, dann baut sich die Spannung auf.');
  Q('wechselstrom', 'wechselRLC', 2, 'Eine Spule hat R = 30 Ω und X_L = 40 Ω. Wie groß ist der Scheinwiderstand Z?',
    ['10 Ω', '35 Ω', '50 Ω', '70 Ω'], 2,
    'Z = √(R² + X²) = √(900 + 1600) Ω = √2500 Ω = 50 Ω. Man addiert geometrisch, nicht direkt (70 Ω).');
  Q('wechselstrom', 'wechselRLC', 3, 'Wie groß ist cos φ bei R = 30 Ω und Z = 50 Ω?',
    ['0,5', '0,6', '0,8', '1,67'], 1,
    'cos φ = R / Z = 30 / 50 = 0,6. (sin φ wäre 0,8.)');
  Q('wechselstrom', 'wechselRLC', 2, 'Was gilt im Resonanzfall des Reihenschwingkreises?',
    ['X_L = X_C', 'R = 0', 'L = C', 'f = 0'], 0,
    'Bei der Resonanzfrequenz heben sich die Blindwiderstände auf, nur R bleibt: Der Strom wird maximal.');
  Q('wechselstrom', 'wechselRLC', 2, 'Wie verhält sich eine ideale Spule bei Gleichstrom (nach dem Einschwingen)?',
    ['Wie ein offener Schalter', 'Wie ein Kurzschluss (X_L = 0)', 'Wie ein Kondensator', 'Wie eine Diode'], 1,
    'Bei f = 0 ist X_L = 0. Nur der Drahtwiderstand begrenzt den Strom. Ein Kondensator sperrt Gleichstrom dagegen.');

  /* ---------- wirkleistung ---------- */
  Q('wechselstrom', 'wirkleistung', 1, 'In welcher Einheit wird die Blindleistung angegeben?',
    ['W', 'VA', 'var', 'Wh'], 2,
    'Blindleistung Q in var, Wirkleistung P in W, Scheinleistung S in VA.');
  Q('wechselstrom', 'wirkleistung', 2, 'Ein Motor nimmt an 230 V 10 A auf, cos φ = 0,8. Wie groß ist die Wirkleistung?',
    ['1380 W', '1840 W', '2300 W', '2875 W'], 1,
    'S = 2300 VA, P = S · cos φ = 2300 · 0,8 = 1840 W. 2300 ist die Scheinleistung, 1380 die Blindleistung (var).');
  Q('wechselstrom', 'wirkleistung', 2, 'P = 600 W und Q = 800 var. Wie groß ist die Scheinleistung S?',
    ['200 VA', '1000 VA', '1400 VA', '700 VA'], 1,
    'S = √(P² + Q²) = √(360 000 + 640 000) = 1000 VA. Addiert man direkt, ergäben sich 1400, das wäre falsch.');
  Q('wechselstrom', 'wirkleistung', 2, 'Was ist der Hauptzweck einer Blindleistungskompensation?',
    ['Die Wirkleistung zu erhöhen', 'Den Blindstrom im Netz zu verringern', 'Die Spannung zu erhöhen', 'Den Motor schneller laufen zu lassen'], 1,
    'Kondensatoren liefern die induktive Blindleistung vor Ort. Dadurch sinkt der Strom in Zuleitung und Trafo, die Wirkleistung bleibt unverändert.');
  Q('wechselstrom', 'wirkleistung', 2, 'Eine Last hat P = 1,5 kW und S = 2 kVA. Wie groß ist der Leistungsfaktor?',
    ['0,6', '0,75', '1,33', '0,9'], 1,
    'cos φ = P / S = 1,5 / 2 = 0,75.');
  Q('wechselstrom', 'wirkleistung', 3, 'Was wird mit Kondensatoren kompensiert?',
    ['Kapazitive Blindleistung von Leitungen', 'Induktive Blindleistung von Motoren und Trafos', 'Die Wirkleistung von Heizungen', 'Die Netzfrequenz'], 1,
    'Induktive Lasten (Motoren, Trafos) nehmen Blindleistung auf. Der Kondensator liefert sie, weil er die entgegengesetzte Phasenlage hat.');
  Q('wechselstrom', 'wirkleistung', 3, 'P = 30 kW wird von cos φ = 0,7 auf 0,95 kompensiert (tan φ₁ = 1,02, tan φ₂ = 0,33). Welche Kompensationsleistung Q_C ist nötig?',
    ['ca. 9 kvar', 'ca. 20,7 kvar', 'ca. 30 kvar', 'ca. 41 kvar'], 1,
    'Q_C = P · (tan φ₁ − tan φ₂) = 30 kW · (1,02 − 0,33) ≈ 20,7 kvar.');

  /* ---------- drehstrom ---------- */
  Q('drehstrom', 'drehstrom', 1, 'Um wie viel Grad sind die drei Spannungen im Drehstromsystem gegeneinander versetzt?',
    ['60°', '90°', '120°', '180°'], 2,
    'Drei Spannungen im gleichen Abstand über 360° ergeben 120° Versatz.');
  Q('drehstrom', 'drehstrom', 1, 'Welche Spannung herrscht im deutschen Niederspannungsnetz zwischen zwei Außenleitern?',
    ['230 V', '400 V', '690 V', '1000 V'], 1,
    'Zwischen zwei Außenleitern liegen 400 V (Außenleiterspannung), zwischen Außenleiter und N 230 V (Strangspannung).');
  Q('drehstrom', 'drehstrom', 2, 'In welcher Beziehung stehen Außenleiter- und Strangspannung?',
    ['U_L = U_Str · 3', 'U_L = U_Str · √3', 'U_L = U_Str / √3', 'U_L = U_Str / 3'], 1,
    '230 V · √3 = 398 V ≈ 400 V. Die Spannungen sind um 120° versetzt, deshalb nur √3 statt 2.');
  Q('drehstrom', 'drehstrom', 2, 'Ein Verbraucher nimmt 10 A bei 400 V auf, cos φ = 0,8 (Drehstrom). Wie groß ist die Wirkleistung?',
    ['3200 W', '4000 W', '5543 W', '9600 W'], 2,
    'P = √3 · U · I · cos φ = 1,732 · 400 · 10 · 0,8 ≈ 5543 W.');
  Q('drehstrom', 'drehstrom', 2, 'Ein Motor nimmt 4 kW bei 400 V auf, cos φ = 0,82. Welcher Strom fließt?',
    ['3,5 A', '7,0 A', '12,2 A', '14,1 A'], 1,
    'I = P / (√3 · U · cos φ) = 4000 / (1,732 · 400 · 0,82) ≈ 7,04 A.');
  Q('drehstrom', 'drehstrom', 1, 'Welche Farben haben die Außenleiter L1, L2, L3 in dieser Reihenfolge?',
    ['braun, schwarz, grau', 'schwarz, braun, grau', 'grau, braun, schwarz', 'blau, braun, schwarz'], 0,
    'L1 braun, L2 schwarz, L3 grau. Blau ist N, grün-gelb ist PE.');
  Q('drehstrom', 'drehstrom', 2, 'Wie groß ist der Strom im Neutralleiter bei einer symmetrischen ohmschen Last?',
    ['Gleich dem Außenleiterstrom', 'Dreimal so groß wie der Außenleiterstrom', 'Null', 'Die Hälfte'], 2,
    'Die drei um 120° versetzten Ströme addieren sich zu null. Der Neutralleiter bleibt stromlos.');

  /* ---------- sterndreieck ---------- */
  Q('drehstrom', 'sterndreieck', 2, 'Welche Spannung liegt an einem Strang in der Sternschaltung im 400-V-Netz?',
    ['133 V', '230 V', '400 V', '690 V'], 1,
    'U_Str = U_L / √3 = 400 V / 1,732 = 231 V ≈ 230 V.');
  Q('drehstrom', 'sterndreieck', 2, 'Welche Beziehung gilt in der Dreieckschaltung?',
    ['I_L = I_Str', 'I_L = √3 · I_Str', 'I_L = I_Str / √3', 'U_Str = U_L / √3'], 1,
    'Im Dreieck liegt der Strang an der vollen Außenleiterspannung. Der Leiterstrom ist √3-mal so groß wie der Strangstrom.');
  Q('drehstrom', 'sterndreieck', 2, 'Dieselbe Last wird einmal im Stern und einmal im Dreieck an dasselbe 400-V-Netz geschaltet. Wie verhalten sich die Leistungen?',
    ['P_Δ = P_Y', 'P_Δ = √3 · P_Y', 'P_Δ = 3 · P_Y', 'P_Δ = 9 · P_Y'], 2,
    'Im Dreieck liegt jeder Strang an √3-facher Spannung. Strangstrom und Leistung wachsen insgesamt um den Faktor 3.');
  Q('drehstrom', 'sterndreieck', 1, 'Auf dem Typenschild steht „400/690 V, Δ/Y“. Wie schaltest du den Motor am 400-V-Netz?',
    ['Stern', 'Dreieck', 'Es ist egal', 'Gar nicht, er braucht 690 V'], 1,
    'Jede Wicklung ist für 400 V ausgelegt. Am 400-V-Netz schaltest du deshalb im Dreieck, so bekommt jede Wicklung 400 V.');
  Q('drehstrom', 'sterndreieck', 2, 'Wie viel Prozent des Direktanlaufstroms (im Dreieck) fließt beim Anlauf in Sternschaltung?',
    ['ca. 33 %', 'ca. 50 %', 'ca. 58 %', 'ca. 100 %'], 0,
    'Im Stern beträgt der Netzstrom ein Drittel: I_Y = I_Δ / 3. Das Anlaufmoment ist ebenfalls nur ein Drittel.');
  Q('drehstrom', 'sterndreieck', 1, 'Wie wird das Klemmbrett für Sternschaltung gebrückt?',
    ['W2, U2 und V2 werden miteinander verbunden', 'U1, V1 und W1 werden miteinander verbunden', 'U1 mit V2, V1 mit W2, W1 mit U2', 'Es werden keine Brücken benötigt'], 0,
    'Beim Stern verbindet man die drei Wicklungsenden (U2, V2, W2) zum Sternpunkt. Die Anfänge U1, V1, W1 gehen an L1, L2, L3.');
  Q('drehstrom', 'sterndreieck', 3, 'Wofür eignet sich die Stern-Dreieck-Anlaufschaltung?',
    ['Für Antriebe mit sehr hohem Anlaufmoment (Brecher)', 'Für Antriebe mit leichtem Anlauf, z. B. Lüfter und Pumpen', 'Für Einphasenmotoren', 'Für Gleichstrommotoren'], 1,
    'Weil auch das Moment auf ein Drittel sinkt, startet man damit nur Lasten mit kleinem Anlaufmoment.');

  /* ---------- sternpunkt ---------- */
  Q('drehstrom', 'sternpunkt', 2, 'Wozu dient der Neutralleiter bei ungleich belasteten Außenleitern?',
    ['Er leitet den Fehlerstrom ab', 'Er hält den Sternpunkt der Last auf Potenzial der Quelle und führt den Differenzstrom', 'Er erhöht die Spannung', 'Er dient nur als Schutzleiter'], 1,
    'Der N-Leiter verbindet die Sternpunkte und führt den Ausgleichsstrom. Dadurch hat jeder Verbraucher stabil 230 V.');
  Q('drehstrom', 'sternpunkt', 2, 'Was passiert bei ungleicher Last, wenn der Neutralleiter unterbrochen wird?',
    ['Nichts, die Spannungen bleiben gleich', 'Der Sternpunkt verschiebt sich, Verbraucher bekommen zu hohe oder zu niedrige Spannung', 'Alle Verbraucher gehen sofort aus', 'Der Strom in den Außenleitern verdoppelt sich'], 1,
    'Die Spannung teilt sich im Verhältnis der Widerstände auf. Der kleine Verbraucher (großer Widerstand) bekommt mehr als 230 V.');
  Q('drehstrom', 'sternpunkt', 3, 'Eine 60-W-Lampe hängt an L1, an L2 und L3 hängen je 2000-W-Heizer. Der N-Leiter bricht. Welche Spannung bekommt die Lampe ungefähr?',
    ['115 V', '230 V', '340 V', '400 V'], 2,
    'Die Heizer liegen in Reihe an 400 V (je 200 V). Der Sternpunkt verschiebt sich um ca. 110 V. Die Lampe erhält ca. 340 V und brennt durch.');
  Q('drehstrom', 'sternpunkt', 2, 'Warum darf im Neutralleiter keine Sicherung sitzen?',
    ['Weil der N-Leiter keinen Strom führt', 'Weil beim Ansprechen die Sternpunktverschiebung droht', 'Weil N bereits geerdet ist', 'Weil Sicherungen nur Außenleiter schützen können'], 1,
    'Schmilzt die Sicherung im N-Leiter, ist der Neutralleiter unterbrochen. Verbraucher können dann Überspannung bekommen.');
  Q('drehstrom', 'sternpunkt', 2, 'Bei völlig symmetrischer Last fällt der N-Leiter aus. Was passiert?',
    ['Der Sternpunkt verschiebt sich stark', 'Es ändert sich nichts, der Sternpunkt bleibt in der Mitte', 'Alle Verbraucher fallen aus', 'Die Spannung verdoppelt sich'], 1,
    'Bei gleicher Last bleibt der Sternpunkt von allein in der Mitte. Der N-Leiter ist stromlos, nur bei Symmetrie.');
  Q('drehstrom', 'sternpunkt', 3, 'Warum kann der Neutralleiter bei vielen LED- und Schaltnetzteilen stark belastet sein, obwohl die Last gleichmäßig verteilt ist?',
    ['Weil sie Gleichstrom erzeugen', 'Wegen der Oberschwingungen 3. Ordnung, die sich im N addieren', 'Weil sie keinen Schutzleiter haben', 'Weil sie ein falsches cos φ haben'], 1,
    'Die dritte Oberschwingung ist in allen drei Außenleitern in Phase und addiert sich im N-Leiter, statt sich aufzuheben.');

  /* ---------- netzformen ---------- */
  Q('drehstrom', 'netzformen', 1, 'Was bedeutet der erste Buchstabe T in TN, TT?',
    ['Der Sternpunkt der Quelle ist direkt geerdet', 'Die Anlage hat einen Trenntrafo', 'Es ist ein Transformator vorhanden', 'Es handelt sich um ein Dreiphasennetz'], 0,
    'T (terre) = Erde: Der Sternpunkt der Quelle ist direkt geerdet. I wäre isoliert.');
  Q('drehstrom', 'netzformen', 1, 'Welche Netzform ist im deutschen Niederspannungsnetz am häufigsten?',
    ['TN-C-S', 'IT', 'TT', 'TN-S'], 0,
    'Meist kommt ein PEN-Leiter ins Haus, der am Hausanschluss in N und PE aufgeteilt wird (TN-C-S).');
  Q('drehstrom', 'netzformen', 2, 'Was darf nach der Aufteilung des PEN in N und PE nie wieder passieren?',
    ['N und PE getrennt führen', 'N und PE wieder verbinden', 'PE erden', 'N schalten'], 1,
    'Nach der Trennung dürfen N und PE nicht mehr verbunden werden, sonst fließt Betriebsstrom über den Schutzleiter, Rohre und Schirme.');
  Q('drehstrom', 'netzformen', 2, 'Welche Schutzeinrichtung wird im TT-Netz üblicherweise für den Fehlerschutz eingesetzt?',
    ['Nur LS', 'RCD', 'Nur Schmelzsicherung', 'Isolationsüberwachung'], 1,
    'Der Erdschlussstrom im TT-Netz ist wegen des hohen Erdreichwiderstands klein. Ein RCD löst schon bei wenigen mA aus.');
  Q('drehstrom', 'netzformen', 2, 'Wie groß darf der Erdungswiderstand R_A im TT-Netz bei einem 30-mA-RCD höchstens sein (50-V-Bedingung)?',
    ['167 Ω', '1667 Ω', '16 667 Ω', '50 Ω'], 1,
    'R_A ≤ 50 V / 0,03 A = 1667 Ω.');
  Q('drehstrom', 'netzformen', 1, 'Welche Besonderheit hat das IT-Netz?',
    ['Der Sternpunkt ist direkt geerdet', 'Der Sternpunkt ist isoliert, der erste Fehler wird nur gemeldet', 'Es hat keinen Schutzleiter', 'Es gibt nur zwei Außenleiter'], 1,
    'Bei einem ersten Körperschluss fließt nur ein kleiner Strom. Eine Isolationsüberwachung meldet den Fehler, die Anlage läuft weiter.');
  Q('drehstrom', 'netzformen', 2, 'Welche maximale Abschaltzeit gilt im TN-System für Steckdosenstromkreise bis 32 A (230 V)?',
    ['0,1 s', '0,4 s', '5 s', '1 min'], 1,
    'Richtwert nach DIN VDE 0100-410: 0,4 s für Endstromkreise bis 32 A, 5 s für Verteilerstromkreise.');
  Q('drehstrom', 'netzformen', 2, 'Was bedeutet das S in TN-S?',
    ['Schutzleiter und Neutralleiter sind getrennt', 'Es ist ein Sondernetz', 'Es ist ein Sicherheitsnetz', 'Der Sternpunkt ist schwebend'], 0,
    'S = separat (getrennt): N und PE laufen in der ganzen Anlage getrennt. C wäre combined (PEN).');

  /* ---------- trafo ---------- */
  Q('maschinen', 'trafo', 1, 'Ein Trafo hat N1 = 1000 und N2 = 100 Windungen, U1 = 230 V. Welche Sekundärspannung liegt an (ideal)?',
    ['2300 V', '230 V', '23 V', '2,3 V'], 2,
    'U2 = U1 · N2 / N1 = 230 V · 100 / 1000 = 23 V.');
  Q('maschinen', 'trafo', 1, 'Mit welcher Spannungsart funktioniert ein Transformator?',
    ['Nur Gleichspannung', 'Nur Wechselspannung', 'Beiden', 'Nur Hochspannung'], 1,
    'Nur ein sich änderndes Magnetfeld induziert die Sekundärspannung. Bei Gleichspannung gibt es nach dem Einschalten keine Änderung.');
  Q('maschinen', 'trafo', 2, 'Ein Trafo mit Übersetzung 10:1 liefert sekundär 5 A. Welcher Strom fließt (ideal) primär?',
    ['0,5 A', '5 A', '50 A', '0,05 A'], 0,
    'Die Ströme verhalten sich umgekehrt zu den Windungszahlen. I1 = 5 A / 10 = 0,5 A.');
  Q('maschinen', 'trafo', 2, 'Warum besteht der Eisenkern eines Trafos aus dünnen, gegeneinander isolierten Blechen?',
    ['Zur Kühlung', 'Um Wirbelstromverluste zu verringern', 'Um Gewicht zu sparen', 'Damit er biegsam bleibt'], 1,
    'Im massiven Eisen würden große Wirbelströme fließen und den Kern erwärmen. Die Isolation unterbricht sie.');
  Q('maschinen', 'trafo', 3, 'Ein Trafo (400 kVA, 400 V) hat u_k = 4 %. Wie groß ist etwa der Dauerkurzschlussstrom?',
    ['577 A', '2,3 kA', '14,4 kA', '57,7 kA'], 2,
    'I_N = S / (√3 · U) = 577 A. I_k = I_N · 100 % / u_k = 577 A · 25 ≈ 14,4 kA.');
  Q('maschinen', 'trafo', 2, 'Was ist die besondere Eigenschaft eines Trenntransformators?',
    ['Er erhöht die Spannung', 'Er trennt Primär- und Sekundärseite galvanisch', 'Er hat nur eine Wicklung', 'Er arbeitet mit Gleichstrom'], 1,
    'Es gibt keine leitende Verbindung zwischen Primär- und Sekundärseite. Das ist die Grundlage der Schutztrennung.');
  Q('maschinen', 'trafo', 2, 'Welche Verluste fallen auch im Leerlauf an?',
    ['Kupferverluste', 'Eisenverluste', 'Keine', 'Nur Lagerverluste'], 1,
    'Eisenverluste (Ummagnetisierung, Wirbelströme) entstehen, sobald der Trafo an Spannung liegt. Kupferverluste wachsen mit dem Strom.');

  /* ---------- asm ---------- */
  Q('maschinen', 'asm', 1, 'Welche Drehfelddrehzahl hat ein vierpoliger Motor (p = 2) am 50-Hz-Netz?',
    ['750 1/min', '1000 1/min', '1500 1/min', '3000 1/min'], 2,
    'n_s = 60 · f / p = 60 · 50 / 2 = 1500 1/min.');
  Q('maschinen', 'asm', 2, 'Ein Motor mit n_s = 1500 1/min läuft mit 1440 1/min. Wie groß ist der Schlupf?',
    ['2 %', '4 %', '6 %', '40 %'], 1,
    's = (1500 − 1440) / 1500 = 0,04 = 4 %.');
  Q('maschinen', 'asm', 2, 'Ein Motor gibt 4 kW bei 1440 1/min ab. Welches Drehmoment liefert er?',
    ['ca. 2,65 Nm', 'ca. 26,5 Nm', 'ca. 265 Nm', 'ca. 6 Nm'], 1,
    'M = 9550 · P / n = 9550 · 4 / 1440 ≈ 26,5 Nm (P in kW, n in 1/min).');
  Q('maschinen', 'asm', 1, 'Welche Leistung gibt die Angabe P auf dem Motor-Typenschild an?',
    ['Die aufgenommene elektrische Leistung', 'Die abgegebene mechanische Wellenleistung', 'Die Scheinleistung', 'Die Verlustleistung'], 1,
    'P ist die Wellenleistung. Die aufgenommene Leistung ist größer: P_zu = P_ab / η.');
  Q('maschinen', 'asm', 1, 'Wie kehrst du die Drehrichtung eines Drehstrommotors um?',
    ['Zwei Außenleiter vertauschen', 'Den N-Leiter vertauschen', 'Die Spannung erhöhen', 'Stern auf Dreieck umschalten'], 0,
    'Das Drehfeld läuft rückwärts, wenn zwei Außenleiter getauscht werden. Mit dem N-Leiter oder der Spannung hat das nichts zu tun.');
  Q('maschinen', 'asm', 2, 'Warum heißt der Asynchronmotor „asynchron“?',
    ['Weil er nur mit Gleichstrom läuft', 'Weil der Läufer langsamer als das Drehfeld dreht', 'Weil er keinen Läufer hat', 'Weil er Wechselstrom braucht'], 1,
    'Nur wenn der Läufer langsamer ist als das Drehfeld, wird im Läufer Spannung induziert und Drehmoment erzeugt.');
  Q('maschinen', 'asm', 2, 'Ein sechspoliger Motor (p = 3) läuft am 50-Hz-Netz. Welche Drehfelddrehzahl hat er?',
    ['500 1/min', '1000 1/min', '1500 1/min', '3000 1/min'], 1,
    'n_s = 60 · 50 / 3 = 1000 1/min.');

  /* ---------- anlauf ---------- */
  Q('maschinen', 'anlauf', 1, 'Mit welchem Vielfachen des Nennstroms muss man beim direkten Einschalten eines Asynchronmotors etwa rechnen?',
    ['0,5- bis 1-fach', '1- bis 2-fach', '4- bis 8-fach', '100-fach'], 2,
    'Der Anlaufstrom ist etwa 4- bis 8-mal so hoch wie der Nennstrom.');
  Q('maschinen', 'anlauf', 2, 'Wie stellt ein Frequenzumrichter die Drehzahl eines Asynchronmotors ein?',
    ['Durch Ändern der Polzahl', 'Durch Ändern der Frequenz (und Spannung)', 'Durch Ändern des Schlupfs mit einem Widerstand', 'Durch Ändern der Stromrichtung'], 1,
    'n_s = 60 · f / p: Mit der Frequenz verändert sich die Drehfelddrehzahl. Die Spannung wird proportional mitgeführt (U/f konstant).');
  Q('maschinen', 'anlauf', 2, 'Warum müssen die Schütze einer Wendeschaltung gegeneinander verriegelt sein?',
    ['Damit der Motor leiser läuft', 'Damit nicht beide gleichzeitig anziehen und einen Kurzschluss verursachen', 'Damit die Spulenspannung niedriger ist', 'Das ist nicht nötig'], 1,
    'Ziehen beide Schütze gleichzeitig an, werden zwei Außenleiter kurzgeschlossen. Die Verriegelung mit Öffnern verhindert das.');
  Q('maschinen', 'anlauf', 2, 'Welches Bauteil steuert den Sanftanlauf hauptsächlich?',
    ['Thyristoren (Halbleiter)', 'Zusatzwiderstände im Läufer', 'Eine Gleichspannungsquelle', 'Ein Transformator mit Anzapfungen'], 0,
    'Ein Sanftanlaufgerät erhöht die Motorspannung mit Thyristoren (Phasenanschnitt) langsam.');
  Q('maschinen', 'anlauf', 2, 'Welcher RCD-Typ wird für dreiphasige Frequenzumrichter oft gefordert?',
    ['Typ AC', 'Typ A', 'Typ B (allstromsensitiv)', 'Typ S'], 2,
    'Frequenzumrichter erzeugen auch glatte Gleichfehlerströme, die nur Typ B (oder entsprechende Typ-A-Lösungen mit DC-Erkennung) sicher erfassen.');
})(typeof window !== 'undefined' ? window : globalThis);
