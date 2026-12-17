/* quiz-4.js – Fragen: Schalten und Steuern, Leitungen und Prüfen, Elektronik, Energienetz */
(function (g) {
  'use strict';
  const Q = g.EL.Q;

  /* ---------- schaltzeichen ---------- */
  Q('schalten', 'schaltzeichen', 1, 'In welchem Zustand werden Kontakte im Schaltplan gezeichnet?',
    ['Betätigt und unter Spannung', 'Unbetätigt und stromlos (Ruhezustand)', 'Immer geschlossen', 'Immer offen'], 1,
    'Der Ruhezustand ist der Standard. Ein Schließer ist dort offen, ein Öffner geschlossen.');
  Q('schalten', 'schaltzeichen', 1, 'Welche Anschlussbezeichnungen hat die Spule eines Schützes?',
    ['L1 und L2', 'A1 und A2', '13 und 14', '95 und 96'], 1,
    'A1/A2 sind die Spulenanschlüsse. 13-14 ist ein Hilfsschließer, 95-96 der Öffner des Überstromrelais.');
  Q('schalten', 'schaltzeichen', 1, 'Wie sind die Hauptkontakte eines Schützes nummeriert?',
    ['1-2, 3-4, 5-6', '13-14, 23-24, 33-34', 'A1, A2, A3', '95-96, 97-98, 99-100'], 0,
    'Die drei Hauptkontakte tragen die Nummern 1-2, 3-4 und 5-6 (jeweils Schließer).');
  Q('schalten', 'schaltzeichen', 2, 'Was ist 21-22 an einem Schütz?',
    ['Hilfsschließer', 'Hilfsöffner', 'Hauptkontakt', 'Spulenanschluss'], 1,
    'Die zweite Ziffer 1-2 steht für Öffner (21-22). 3-4 steht für Schließer (z. B. 13-14).');
  Q('schalten', 'schaltzeichen', 1, 'Welchen Kennbuchstaben trägt üblicherweise ein Motor im Schaltplan?',
    ['F', 'K', 'M', 'S'], 2,
    'M = Motor. F ist die Schutzeinrichtung, K ein Schütz/Relais, S ein Schalter oder Taster.');
  Q('schalten', 'schaltzeichen', 2, 'Was bedeutet „aufgelöste Darstellung“ im Stromlaufplan?',
    ['Alle Teile werden in einem Kasten gezeichnet', 'Hauptstrom- und Steuerstromkreis werden getrennt, zusammengehörende Teile haben dasselbe Kennzeichen', 'Der Plan wird ohne Beschriftung gezeichnet', 'Es gibt nur ein Schaltzeichen'], 1,
    'Spule und Kontakte eines Schützes stehen an verschiedenen Stellen, erkennbar an gleicher Betriebsmittelbezeichnung (z. B. K1).');

  /* ---------- installation ---------- */
  Q('schalten', 'installation', 1, 'Welche Farbe hat der Außenleiter L2?',
    ['Braun', 'Schwarz', 'Grau', 'Hellblau'], 1,
    'L1 braun, L2 schwarz, L3 grau, N hellblau, PE grün-gelb.');
  Q('schalten', 'installation', 1, 'Welcher Leiter darf grün-gelb gekennzeichnet sein?',
    ['Neutralleiter', 'Schutzleiter', 'Außenleiter L3', 'Jeder beliebige'], 1,
    'Grün-gelb ist ausschließlich dem Schutzleiter (PE) vorbehalten.');
  Q('schalten', 'installation', 1, 'Welchen Leiter unterbricht ein Ausschalter in einer Lampenzuleitung?',
    ['Den Neutralleiter', 'Den Schutzleiter', 'Den Außenleiter', 'Alle drei'], 2,
    'Der Außenleiter wird geschaltet, damit die Lampe bei „Aus“ spannungsfrei ist. N und PE werden durchverbunden.');
  Q('schalten', 'installation', 2, 'Was verbindet zwei Wechselschalter in einer Wechselschaltung?',
    ['Ein Leiter', 'Zwei Korrespondierende', 'Der Schutzleiter', 'Ein Kondensator'], 1,
    'Zwei Adern (Korrespondierende) verbinden die Wechselkontakte beider Schalter. Je nach Stellung ist der Stromkreis offen oder geschlossen.');
  Q('schalten', 'installation', 2, 'Wie schaltet man eine Lampe von drei Stellen aus?',
    ['Mit drei Ausschaltern parallel', 'Mit zwei Wechselschaltern und einem Kreuzschalter dazwischen', 'Mit drei Wechselschaltern', 'Das geht nicht'], 1,
    'Der Kreuzschalter vertauscht die beiden Korrespondierenden. Zwischen den beiden Wechselschaltern können beliebig viele Kreuzschalter sitzen.');

  /* ---------- schuetz ---------- */
  Q('schalten', 'schuetz', 1, 'Wie funktioniert die Selbsthaltung eines Schützes?',
    ['Der EIN-Taster wird festgeklemmt', 'Ein Hilfskontakt des Schützes überbrückt den EIN-Taster', 'Ein Kondensator hält die Spannung', 'Das Schütz wird mechanisch verriegelt'], 1,
    'Der Hilfsschließer 13-14 liegt parallel zum EIN-Taster. Nach dem Loslassen fließt der Spulenstrom über diesen Kontakt weiter.');
  Q('schalten', 'schuetz', 2, 'Warum ist der AUS-Taster ein Öffner?',
    ['Weil Öffner billiger sind', 'Damit bei Drahtbruch die Anlage abschaltet (Ruhestromprinzip)', 'Damit der Motor schneller anläuft', 'Weil Schließer nicht in Reihe passen'], 1,
    'Fällt ein Draht ab oder bricht, wird der Stromkreis unterbrochen und das Schütz fällt ab. Ein Schließer würde im Fehlerfall nicht abschalten.');
  Q('schalten', 'schuetz', 2, 'Wie verriegelt man zwei Schütze einer Wendeschaltung elektrisch?',
    ['Mit einem Schließer des anderen Schützes parallel zur Spule', 'Mit einem Öffner des anderen Schützes in der Spulenleitung', 'Durch Vertauschen von N und PE', 'Mit einer Diode'], 1,
    'Zieht K1 an, öffnet sein Öffner in der Leitung von K2 und umgekehrt. So können nie beide gleichzeitig eingeschaltet sein.');
  Q('schalten', 'schuetz', 1, 'Welche Kontakte eines Not-Aus-Tasters werden verwendet?',
    ['Schließer', 'Öffner', 'Wechsler mit offener Mitte', 'Keine'], 1,
    'Not-Aus verwendet Öffner, damit auch Leitungsunterbrechungen zur Abschaltung führen.');
  Q('schalten', 'schuetz', 2, 'Was geschieht, wenn das thermische Überstromrelais auslöst?',
    ['Es schließt den Hauptstromkreis', 'Sein Öffner 95-96 unterbricht den Steuerstromkreis, das Schütz fällt ab', 'Es erhöht den Motorstrom', 'Es schaltet den RCD ein'], 1,
    'Der Öffnerkontakt 95-96 liegt in Reihe zur Schützspule. Löst es aus, wird die Spule stromlos.');
  Q('schalten', 'schuetz', 2, 'Welche Gebrauchskategorie ist für normalen Betrieb von Käfigläufermotoren typisch?',
    ['AC-1', 'AC-3', 'AC-4', 'DC-13'], 1,
    'AC-3 ist die Kategorie für Käfigläufermotoren im Normalbetrieb (Anlauf und Ausschalten im Betrieb). AC-1 ist ohmsche Last, AC-4 Tippen/Reversieren.');
  Q('schalten', 'schuetz', 1, 'Wozu dienen die Hilfskontakte am Schütz?',
    ['Zum Schalten des Motorstroms', 'Zum Schalten von Steuerstrom, Verriegelungen und Meldungen', 'Zum Schutz vor Überlast', 'Zur Erdung'], 1,
    'Hilfskontakte sind für kleine Ströme gebaut. Der Motorstrom läuft über die Hauptkontakte.');

  /* ---------- digital ---------- */
  Q('schalten', 'digital', 1, 'Welcher Dezimalzahl entspricht die Binärzahl 1101?',
    ['11', '12', '13', '15'], 2,
    '1·8 + 1·4 + 0·2 + 1·1 = 13.');
  Q('schalten', 'digital', 1, 'Wie viele verschiedene Zustände hat ein Byte (8 Bit)?',
    ['8', '16', '128', '256'], 3,
    '2⁸ = 256 Zustände (Zahlen 0 bis 255).');
  Q('schalten', 'digital', 1, 'Wann liefert ein UND-Gatter am Ausgang eine 1?',
    ['Wenn mindestens ein Eingang 1 ist', 'Wenn alle Eingänge 1 sind', 'Wenn die Eingänge verschieden sind', 'Wenn kein Eingang 1 ist'], 1,
    'UND: alle Eingänge 1. ODER: mindestens ein Eingang 1. XOR: Eingänge verschieden. NOR: kein Eingang 1.');
  Q('schalten', 'digital', 2, 'Welcher Kontaktschaltung entspricht eine UND-Verknüpfung?',
    ['Schließer parallel', 'Schließer in Reihe', 'Öffner parallel', 'Ein Wechsler'], 1,
    'Nur wenn alle Schließer in Reihe geschlossen sind, fließt Strom: UND. Parallel wäre ODER.');
  Q('schalten', 'digital', 2, 'Wie viele Zustände hat ein 10-Bit-A/D-Wandler?',
    ['100', '512', '1024', '4096'], 2,
    'Mit n Bit gibt es 2ⁿ Zustände. Für n = 10 sind das 2¹⁰ = 1024.');
  Q('schalten', 'digital', 3, 'Welche Dezimalzahl entspricht der Hexadezimalzahl F?',
    ['10', '14', '15', '16'], 2,
    'Hex-Ziffern: A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.');

  /* ---------- sps ---------- */
  Q('schalten', 'sps', 1, 'Wie arbeitet eine SPS ihr Programm ab?',
    ['Nur bei einer Eingangsänderung', 'Zyklisch: Eingänge einlesen, Programm bearbeiten, Ausgänge schreiben', 'Nur einmal beim Einschalten', 'Parallel in jedem Eingang'], 1,
    'Der Zyklus wiederholt sich ständig, typisch in wenigen Millisekunden.');
  Q('schalten', 'sps', 1, 'Was bedeutet KOP?',
    ['Kontaktplan', 'Kontrollpult', 'Kommunikationsprotokoll', 'Kondensatorplan'], 0,
    'KOP (engl. LD, Ladder Diagram) ähnelt einem Stromlaufplan. FUP ist der Funktionsplan, ST der Strukturierte Text.');
  Q('schalten', 'sps', 2, 'Ein Drucksensor 0 bis 10 bar liefert 4 bis 20 mA. Es fließen 12 mA. Welcher Druck liegt an?',
    ['3 bar', '5 bar', '6 bar', '12 bar'], 1,
    'p = (12 − 4) / 16 · 10 bar = 5 bar. Die Mitte des Bereichs.');
  Q('schalten', 'sps', 2, 'Was bedeutet ein gemessener Strom von 0 mA bei einem 4–20-mA-Signal?',
    ['Messwert null', 'Drahtbruch oder Sensorfehler', 'Maximaler Wert', 'Normalbetrieb'], 1,
    'Der Nullpunkt liegt bei 4 mA („lebender Nullpunkt“). Bei 0 mA ist der Stromkreis unterbrochen oder der Sensor defekt.');
  Q('schalten', 'sps', 2, 'Warum schließt man Stopp-Taster an der SPS als Öffner an?',
    ['Aus Gewohnheit', 'Damit ein Drahtbruch als „Stopp“ erkannt wird', 'Damit die SPS weniger Strom nimmt', 'Es spielt keine Rolle'], 1,
    'Im Normalzustand liegt am Eingang ein Signal. Bricht der Draht, fällt es weg und die SPS stoppt, genau wie beim Ruhestromprinzip.');
  Q('schalten', 'sps', 3, 'Ein Sensor liefert 8 mA (4–20 mA entsprechen 0–100 °C). Welche Temperatur wird angezeigt?',
    ['8 °C', '20 °C', '25 °C', '40 °C'], 2,
    'Anteil = (8 − 4) / 16 = 0,25, also 25 °C.');

  /* ---------- leitungen ---------- */
  Q('leitungen', 'leitungen', 1, 'Was bedeutet „5G2,5“ in einer Leitungsbezeichnung?',
    ['5 Adern ohne Schutzleiter, 2,5 mm²', '5 Adern mit grün-gelber Ader, je 2,5 mm²', '5 mm Durchmesser, 2,5 m lang', '5 Meter, 2,5 Ohm'], 1,
    'Das G zeigt: mit Schutzleiter (grün-gelb). Ein x würde „ohne“ bedeuten.');
  Q('leitungen', 'leitungen', 1, 'Welche Leitung ist eine einadrige, feindrähtige PVC-Aderleitung für Schaltschränke?',
    ['NYM-J 3G1,5', 'H07V-K', 'NYY-O', 'H07RN-F'], 1,
    'H07V-K: PVC-Isolierung, feindrähtig. NYM ist die Mantelleitung, NYY ein Erdkabel, H07RN-F eine Gummischlauchleitung.');
  Q('leitungen', 'leitungen', 2, 'Welcher Spannungsfall gilt in der Praxis meist als zulässig (Richtwert)?',
    ['0,1 %', '3 %', '15 %', '30 %'], 1,
    'Üblich sind höchstens 3 % (je nach Norm und Anwendung bis etwa 4 %).');
  Q('leitungen', 'leitungen', 2, 'Eine Kupferleitung 2,5 mm² (κ = 56) ist 40 m lang, es fließen 16 A (cos φ = 1) bei Wechselstrom. Wie groß ist der Spannungsfall?',
    ['ca. 4,6 V', 'ca. 9,1 V', 'ca. 18 V', 'ca. 0,5 V'], 1,
    'ΔU = 2 · l · I / (κ · A) = 2 · 40 · 16 / (56 · 2,5) = 1280 / 140 ≈ 9,14 V (rund 4 %). Es wären also 4 mm² nötig.');
  Q('leitungen', 'leitungen', 2, 'Was passiert mit dem Spannungsfall, wenn man den Querschnitt verdoppelt?',
    ['Er verdoppelt sich', 'Er halbiert sich', 'Er bleibt gleich', 'Er vervierfacht sich'], 1,
    'ΔU ist umgekehrt proportional zum Querschnitt. Doppelter Querschnitt bedeutet halber Spannungsfall.');
  Q('leitungen', 'leitungen', 2, 'Wovon hängt die Strombelastbarkeit einer Leitung ab? (Mehrere Antworten)',
    ['Querschnitt', 'Verlegeart', 'Anzahl nebeneinander verlegter Leitungen (Häufung)', 'Farbe der Isolierung'], [0, 1, 2],
    'Querschnitt, Verlegeart, Häufung und Umgebungstemperatur bestimmen, wie gut Wärme abgeführt wird. Die Isolierfarbe spielt keine Rolle.');
  Q('leitungen', 'leitungen', 2, 'Welcher Faktor steht bei der Spannungsfall-Formel für Drehstrom statt der 2?',
    ['√2', '√3', '3', '1'], 1,
    'Bei Drehstrom steht √3 (≈ 1,73) vor l · I · cos φ, weil die Ströme der drei Außenleiter sich teilweise aufheben.');

  /* ---------- messen ---------- */
  Q('leitungen', 'messen', 1, 'Wie wird ein Strom mit dem Multimeter im Stromkreis gemessen?',
    ['Parallel zum Verbraucher', 'In Reihe, der Stromkreis wird aufgetrennt', 'Nur mit dem Widerstandsbereich', 'Am Schutzleiter'], 1,
    'Der Strom muss durch das Messgerät fließen. Mit einer Stromzange kann man auch ohne Auftrennen messen.');
  Q('leitungen', 'messen', 1, 'Wie misst man Widerstände mit dem Multimeter?',
    ['Unter Spannung', 'Nur an spannungsfreien Bauteilen, ggf. ausgelötet', 'Nur an 230 V', 'Parallel zu einer Spannungsquelle'], 1,
    'Das Gerät sendet einen eigenen Messstrom. Fremdspannung und Parallelwege verfälschen die Messung und können das Gerät beschädigen.');
  Q('leitungen', 'messen', 2, 'Für welchen Bereich ist ein Messgerät der Kategorie CAT III vorgesehen?',
    ['Steckdosen und Geräte', 'Gebäudeinstallation, Verteiler', 'Hausanschluss und Freileitung', 'Nur elektronische Schaltungen'], 1,
    'CAT II: Steckdosen/Geräte, CAT III: Installation/Verteiler, CAT IV: Einspeisung/Hausanschluss.');
  Q('leitungen', 'messen', 3, 'Ein Messwerk (1 V Endausschlag, R_i = 1 kΩ) soll bis 10 V messen. Welcher Vorwiderstand ist nötig?',
    ['1 kΩ', '9 kΩ', '10 kΩ', '100 kΩ'], 1,
    'R_V = R_i · (n − 1) = 1 kΩ · 9 = 9 kΩ. Am Vorwiderstand fallen 9 V ab, am Messwerk 1 V.');
  Q('leitungen', 'messen', 3, 'Ein Messwerk (1 mA, R_i = 100 Ω) soll bis 100 mA messen. Wie groß muss der Nebenwiderstand (Shunt) sein?',
    ['ca. 1 Ω', '10 Ω', '100 Ω', '9900 Ω'], 0,
    'R_N = R_i / (n − 1) = 100 Ω / 99 ≈ 1,01 Ω.');
  Q('leitungen', 'messen', 2, 'Eine Periode nimmt am Oszilloskop 4 Kästchen ein, die Zeitbasis steht auf 5 ms/Kästchen. Welche Frequenz hat das Signal?',
    ['20 Hz', '50 Hz', '200 Hz', '500 Hz'], 1,
    'T = 4 · 5 ms = 20 ms, f = 1 / 0,02 s = 50 Hz.');
  Q('leitungen', 'messen', 2, 'Welchen Innenwiderstand sollte ein Voltmeter haben?',
    ['Sehr klein', 'Sehr groß', 'Genau 1 Ω', 'Es spielt keine Rolle'], 1,
    'Ein hochohmiges Voltmeter belastet den Stromkreis kaum und verfälscht die Spannung nicht.');
  Q('leitungen', 'messen', 2, 'Du misst 10,2 V, der wahre Wert ist 10,0 V. Wie groß ist der relative Fehler?',
    ['0,2 %', '2 %', '0,02 %', '20 %'], 1,
    'Absoluter Fehler 0,2 V, relativer Fehler = 0,2 / 10 = 0,02 = 2 %.');

  /* ---------- pruefen ---------- */
  Q('leitungen', 'pruefen', 1, 'Welche Reihenfolge der Prüfschritte ist richtig?',
    ['Messen, Erproben, Besichtigen', 'Besichtigen, Erproben, Messen', 'Erproben, Messen, Besichtigen', 'Messen, Besichtigen, Erproben'], 1,
    'Zuerst die Sichtprüfung (ohne Gerät), dann Funktionsprüfung, dann die Messungen.');
  Q('leitungen', 'pruefen', 2, 'Mit welcher Prüfspannung und welchem Mindestwert wird der Isolationswiderstand einer 230/400-V-Installation üblicherweise geprüft (Richtwert)?',
    ['100 V, 0,1 MΩ', '500 V DC, mindestens 1 MΩ', '230 V AC, 10 Ω', '1000 V AC, 100 kΩ'], 1,
    'Nach DIN VDE 0100-600: 500 V DC und mindestens 1 MΩ (bei SELV/PELV: 250 V und 0,5 MΩ).');
  Q('leitungen', 'pruefen', 2, 'Welcher Schutzleiterwiderstand ist bei Geräteprüfung nach VDE 0701-0702 mit bis zu 5 m Leitung höchstens zulässig (Richtwert)?',
    ['0,3 Ω', '3 Ω', '30 Ω', '300 Ω'], 0,
    'Bis 5 m Leitungslänge höchstens 0,3 Ω. Für jede weiteren 7,5 m kommen 0,1 Ω hinzu, höchstens aber 1 Ω.');
  Q('leitungen', 'pruefen', 2, 'Welcher Mindest-Isolationswiderstand gilt bei Geräten der Schutzklasse II (Richtwert nach VDE 0701-0702)?',
    ['0,25 MΩ', '1 MΩ', '2 MΩ', '10 MΩ'], 2,
    'Schutzklasse I: 1 MΩ, Schutzklasse II: 2 MΩ, Schutzklasse III: 0,25 MΩ.');
  Q('leitungen', 'pruefen', 1, 'Wann darf der Isolationswiderstand gemessen werden?',
    ['Unter Netzspannung', 'Nur an spannungsfreien Anlagen oder Geräten', 'Nur bei laufendem Motor', 'Nur mit eingeschaltetem RCD'], 1,
    'Die Messung speist selbst eine Prüfspannung ein. Empfindliche Elektronik vorher abklemmen.');
  Q('leitungen', 'pruefen', 2, 'In welchen Abständen sind ortsfeste Anlagen üblicherweise zu prüfen (Richtwert nach DGUV Vorschrift 3)?',
    ['Jährlich', 'Alle 4 Jahre', 'Alle 10 Jahre', 'Nie'], 1,
    'Ortsfeste Anlagen und Betriebsmittel: Richtwert 4 Jahre. Ortsveränderliche Geräte öfter, je nach Einsatz.');
  Q('leitungen', 'pruefen', 2, 'Wer legt die konkreten Prüffristen fest?',
    ['Der Hersteller allein', 'Der Betreiber nach Gefährdungsbeurteilung', 'Der Lieferant', 'Der Nachbar'], 1,
    'Die Richtwerte der DGUV V3 sind Ausgangspunkt. Die Fristen legt der Unternehmer (Betreiber) mit der Gefährdungsbeurteilung fest.');
  Q('leitungen', 'pruefen', 2, 'Welche Norm gilt für die wiederkehrende Prüfung elektrischer Geräte?',
    ['DIN VDE 0100-410', 'DIN VDE 0701-0702', 'DIN VDE 0298-4', 'DIN VDE 0660'], 1,
    '0701 gilt nach Instandsetzung, 0702 für die wiederkehrende Prüfung von Geräten.');

  /* ---------- halbleiter ---------- */
  Q('elektronik', 'halbleiter', 1, 'In welcher Richtung leitet eine Diode?',
    ['In beiden Richtungen', 'Von Anode (Plus) nach Kathode (Minus)', 'Von Kathode nach Anode', 'Gar nicht'], 1,
    'In Durchlassrichtung (Plus an der Anode) fließt der Strom, wenn die Schleusenspannung erreicht ist.');
  Q('elektronik', 'halbleiter', 1, 'Welche Schleusenspannung hat eine Siliziumdiode etwa?',
    ['0,1 V', '0,7 V', '2 V', '5 V'], 1,
    'Silizium ca. 0,7 V, Schottky ca. 0,3 V, rote LED ca. 2 V.');
  Q('elektronik', 'halbleiter', 2, 'Eine rote LED (2 V, 20 mA) soll an 24 V betrieben werden. Welcher Vorwiderstand ist nötig?',
    ['100 Ω', '1100 Ω', '12 kΩ', '22 Ω'], 1,
    'R = (24 V − 2 V) / 0,02 A = 1100 Ω. Dann den nächsten Normwert (1,2 kΩ) wählen.');
  Q('elektronik', 'halbleiter', 2, 'Warum darf man eine LED nicht direkt an eine Spannungsquelle anschließen?',
    ['Sie leuchtet dann nicht', 'Der Strom steigt unzulässig stark an und zerstört sie', 'Sie wird zum Kondensator', 'Sie braucht Wechselspannung'], 1,
    'Kleine Spannungserhöhungen führen zu großem Stromanstieg. Der Vorwiderstand begrenzt ihn.');
  Q('elektronik', 'halbleiter', 2, 'Welchen Mittelwert hat die ungeglättete Gleichspannung am Brückengleichrichter bei 24 V Wechselspannung (≈ 0,9 · U)?',
    ['ca. 10,8 V', 'ca. 21,6 V', 'ca. 24 V', 'ca. 33,9 V'], 1,
    'U_d ≈ 0,9 · 24 V = 21,6 V. 33,9 V ist der Scheitelwert, 24 V der Effektivwert.');
  Q('elektronik', 'halbleiter', 1, 'Wozu wird ein Ladekondensator hinter dem Gleichrichter eingesetzt?',
    ['Zum Erhöhen der Frequenz', 'Zum Glätten der pulsierenden Gleichspannung', 'Zum Gleichrichten', 'Zum Erzeugen von Wechselstrom'], 1,
    'Der Kondensator lädt auf die Spannungsspitzen und gibt Energie in den Lücken ab. Die Welligkeit sinkt.');
  Q('elektronik', 'halbleiter', 2, 'Wofür verwendet man eine Z-Diode?',
    ['Zum Gleichrichten', 'Zum Stabilisieren einer Spannung in Sperrrichtung', 'Zum Verstärken', 'Zum Schalten von Wechselstrom'], 1,
    'Eine Z-Diode begrenzt in Sperrrichtung die Spannung auf die Z-Spannung und dient als einfache Referenz oder Schutz.');

  /* ---------- transistor ---------- */
  Q('elektronik', 'transistor', 1, 'Wie heißen die drei Anschlüsse eines bipolaren Transistors?',
    ['Anode, Kathode, Gate', 'Basis, Kollektor, Emitter', 'Plus, Minus, Erde', 'Quelle, Senke, Tor'], 1,
    'Bipolar: Basis, Kollektor, Emitter. Anode/Kathode gehören zur Diode, Gate/Source/Drain zum MOSFET.');
  Q('elektronik', 'transistor', 2, 'Ein Transistor schaltet 50 mA Kollektorstrom bei 0,5 mA Basisstrom. Wie groß ist die Stromverstärkung?',
    ['10', '100', '1000', '0,01'], 1,
    'B = I_C / I_B = 50 mA / 0,5 mA = 100.');
  Q('elektronik', 'transistor', 2, 'Steuerspannung 5 V, gewünschter Basisstrom 2 mA, U_BE = 0,7 V. Wie groß ist R_B?',
    ['ca. 350 Ω', 'ca. 2,15 kΩ', 'ca. 21,5 kΩ', 'ca. 215 kΩ'], 1,
    'R_B = (5 V − 0,7 V) / 0,002 A = 2150 Ω. Gewählt wird 2,2 kΩ.');
  Q('elektronik', 'transistor', 2, 'Wozu dient eine Freilaufdiode an einer Relaisspule?',
    ['Sie verstärkt den Strom', 'Sie leitet die beim Abschalten induzierte Spannungsspitze ab', 'Sie erzeugt Gleichspannung', 'Sie ersetzt den Vorwiderstand'], 1,
    'Beim Abschalten induziert die Spule eine hohe Spannung, die den Transistor zerstören könnte. Die Diode lässt den Strom weiterfließen.');
  Q('elektronik', 'transistor', 1, 'Welche Basis-Emitter-Spannung braucht ein Silizium-Transistor, um zu leiten?',
    ['0,1 V', 'ca. 0,7 V', '5 V', '24 V'], 1,
    'Der Basis-Emitter-Übergang ist eine Diode: ca. 0,7 V.');
  Q('elektronik', 'transistor', 2, 'Welches Bauteil findet sich typischerweise im Leistungsteil eines Frequenzumrichters?',
    ['IGBT', 'Reed-Kontakt', 'Bimetall', 'Z-Diode als Hauptschalter'], 0,
    'IGBTs schalten große Ströme schnell und werden mit geringer Leistung angesteuert.');
  Q('elektronik', 'transistor', 2, 'Welches Bauteil wird für Dimmer (Phasenanschnitt) häufig verwendet?',
    ['Triac', 'Z-Diode', 'Kondensator allein', 'Bipolartransistor'], 0,
    'Ein Triac schaltet beide Halbwellen und wird per Zündimpuls im gewünschten Moment leitend.');

  /* ---------- energienetz ---------- */
  Q('netz', 'energienetz', 1, 'Welche Spannung hat das Höchstspannungsnetz in Deutschland (Verbundnetz)?',
    ['10 kV', '110 kV', '220 kV bis 380 kV', '690 V'], 2,
    'Höchstspannung: 220 und 380 kV. Hochspannung ca. 60 bis 110 kV, Mittelspannung 10 bis 30 kV, Niederspannung 400/230 V.');
  Q('netz', 'energienetz', 1, 'Warum werden große Leistungen bei hoher Spannung übertragen?',
    ['Weil Hochspannung ungefährlich ist', 'Weil bei gleicher Leistung der Strom und damit die Verluste kleiner werden', 'Weil die Frequenz dann höher ist', 'Weil Trafos dann billiger sind'], 1,
    'P = √3 · U · I: Bei höherer Spannung genügt ein kleinerer Strom, und die Verluste I² · R sinken.');
  Q('netz', 'energienetz', 2, 'Der Strom in einer Leitung wird halbiert. Wie ändern sich die Leitungsverluste P_V = I² · R?',
    ['Sie halbieren sich', 'Sie vierteln sich', 'Sie bleiben gleich', 'Sie verdoppeln sich'], 1,
    'Die Verluste hängen quadratisch vom Strom ab: (½)² = ¼.');
  Q('netz', 'energienetz', 2, 'Welcher Strom fließt bei der Übertragung von 1 MW (cos φ = 1) bei 20 kV?',
    ['ca. 29 A', 'ca. 50 A', 'ca. 1443 A', 'ca. 29 kA'], 0,
    'I = P / (√3 · U) = 1 000 000 / (1,732 · 20 000) ≈ 28,9 A. Bei 400 V wären es ca. 1443 A.');
  Q('netz', 'energienetz', 1, 'Wo wird die Mittelspannung auf 400/230 V umgespannt?',
    ['Im Hausanschlusskasten', 'Im Ortsnetztrafo (Ortsnetzstation)', 'Im Zähler', 'Im Steckdosengehäuse'], 1,
    'Der Ortsnetztrafo (z. B. 20 kV/400 V) speist das Niederspannungsnetz der Straße.');
  Q('netz', 'energienetz', 2, 'Welche Folge kann eine starke Photovoltaik-Einspeisung in die Niederspannung haben?',
    ['Die Spannung im Netz kann ansteigen', 'Die Frequenz sinkt auf 25 Hz', 'Der Neutralleiter wird überflüssig', 'Es kommt kein Strom mehr an'], 0,
    'Fließt Leistung rückwärts, hebt sie die Spannung am Einspeisepunkt an. Wechselrichter müssen auf Netzstörungen reagieren.');
})(typeof window !== 'undefined' ? window : globalThis);
