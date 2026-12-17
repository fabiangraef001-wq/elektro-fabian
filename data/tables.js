/* data/tables.js – Tabellen (Nachschlagen). Zellen: Text mit **fett** und $TeX$.
   Besondere Zellen: '@svg:id' = Grafik aus EL.illu, '@sw:#rrggbb Text' = Farbfeld mit Text. */
(function (g) {
  'use strict';
  const EL = g.EL;
  const Tb = (id, group, title, intro, head, rows, note) => EL.tables.push({ id, group, title, intro, head, rows, note: note || '' });
  const GR = ['Größen und Einheiten', 'Werkstoffe und Bauteile', 'Schutz und Sicherheit', 'Schaltpläne und Steuerung', 'Netze und Maschinen', 'Digitaltechnik'];
  EL.tableGroups = GR;

  Tb('einheiten', GR[0], 'Größen, Formelzeichen und Einheiten', 'Die wichtigsten Größen der Elektrotechnik.',
    ['Größe', 'Zeichen', 'Einheit', 'Kurzzeichen', 'Merke'],
    [['Spannung', '$U$', 'Volt', 'V', '1 V = 1 J/C'], ['Stromstärke', '$I$', 'Ampere', 'A', 'Basiseinheit'], ['Widerstand', '$R$', 'Ohm', 'Ω', '1 Ω = 1 V/A'],
     ['Leitwert', '$G$', 'Siemens', 'S', '1 S = 1/Ω'], ['elektrische Ladung', '$Q$', 'Coulomb', 'C', '1 C = 1 As'], ['Leistung (Wirkleistung)', '$P$', 'Watt', 'W', '1 W = 1 VA = 1 J/s'],
     ['Scheinleistung', '$S$', 'Voltampere', 'VA', ''], ['Blindleistung', '$Q$', 'var', 'var', 'Volt-Ampere-reaktiv'], ['Arbeit, Energie', '$W$', 'Joule / Wattsekunde', 'J = Ws', '1 kWh = 3,6 MJ'],
     ['Frequenz', '$f$', 'Hertz', 'Hz', '1 Hz = 1/s'], ['Periodendauer', '$T$', 'Sekunde', 's', ''], ['Kreisfrequenz', '$\\omega$', '1 pro Sekunde', '1/s', '$\\omega = 2\\pi f$'],
     ['Kapazität', '$C$', 'Farad', 'F', '1 F = 1 C/V'], ['Induktivität', '$L$', 'Henry', 'H', '1 H = 1 Vs/A'], ['magnetischer Fluss', '$\\Phi$', 'Weber', 'Wb = Vs', ''],
     ['magnetische Flussdichte', '$B$', 'Tesla', 'T = Vs/m²', ''], ['magnetische Feldstärke', '$H$', 'Ampere je Meter', 'A/m', ''], ['Durchflutung', '$\\Theta$', 'Ampere', 'A', '$\\Theta = I \\cdot N$'],
     ['spezifischer Widerstand', '$\\rho$', 'Ohm mal Quadratmillimeter je Meter', 'Ω·mm²/m', 'Kupfer 0,0178'], ['Leitfähigkeit', '$\\kappa$', 'Meter je Ohm mal Quadratmillimeter', 'm/(Ω·mm²)', '$\\kappa = 1/\\rho$'],
     ['Temperatur', '$\\vartheta$', 'Grad Celsius', '°C', 'Differenzen in K'], ['Drehzahl', '$n$', '1 pro Minute', '1/min', ''], ['Drehmoment', '$M$', 'Newtonmeter', 'Nm', ''],
     ['Wirkungsgrad', '$\\eta$', 'ohne Einheit', '–', 'immer < 1'], ['Leistungsfaktor', '$\\cos\\varphi$', 'ohne Einheit', '–', '0 bis 1']],
    'Richtwerte und Namen gelten allgemein. Prüfe Schreibweisen im Tabellenbuch deiner Schule.');

  Tb('vorsaetze', GR[0], 'Vorsätze für Einheiten (SI)', 'Vorsätze machen sehr große oder kleine Zahlen handlich. Beispiel: 4,7 kΩ = 4700 Ω; 20 mA = 0,02 A.',
    ['Vorsatz', 'Zeichen', 'Faktor', 'Beispiel'],
    [['Tera', 'T', '$10^{12}$', 'THz'], ['Giga', 'G', '$10^{9}$', '1 GHz (Prozessor)'], ['Mega', 'M', '$10^{6}$', '1 MΩ (Isolationswiderstand)'], ['Kilo', 'k', '$10^{3}$', '1 kV, 1 kW'],
     ['(Basis)', '–', '$10^{0}$', '1 V'], ['Milli', 'm', '$10^{-3}$', '30 mA (RCD)'], ['Mikro', 'µ', '$10^{-6}$', '100 µF'], ['Nano', 'n', '$10^{-9}$', '100 nF'], ['Piko', 'p', '$10^{-12}$', '22 pF']],
    'Achtung: m = milli (klein), M = Mega (groß). Verwechslung = Faktor 1 Milliarde!');

  Tb('griechisch', GR[0], 'Griechische Buchstaben in der Elektrotechnik', '',
    ['Buchstabe', 'Name', 'Verwendung'],
    [['α', 'alpha', 'Temperaturbeiwert, Winkel'], ['β (B)', 'beta', 'Stromverstärkung Transistor'], ['Δ', 'Delta', 'Differenz (ΔU, Δϑ); Dreieckschaltung'], ['ε', 'epsilon', 'Permittivität (ε₀ = 8,854·10⁻¹² As/Vm)'],
     ['η', 'eta', 'Wirkungsgrad'], ['ϑ', 'theta', 'Temperatur in °C'], ['Θ', 'Theta', 'Durchflutung'], ['κ', 'kappa', 'elektrische Leitfähigkeit'], ['λ', 'lambda', 'Wellenlänge'],
     ['µ', 'mü', 'Permeabilität, Vorsatz Mikro'], ['π', 'pi', 'Kreiszahl 3,14159…'], ['ρ', 'rho', 'spezifischer Widerstand'], ['τ', 'tau', 'Zeitkonstante'], ['Φ', 'Phi', 'magnetischer Fluss'],
     ['φ', 'phi', 'Phasenwinkel (cos φ)'], ['Ω', 'Omega', 'Einheit Ohm'], ['ω', 'omega', 'Kreisfrequenz']]);

  Tb('werkstoffe', GR[1], 'Spezifischer Widerstand und Leitfähigkeit (bei 20 °C)', 'Richtwerte. Verschiedene Tabellenbücher runden leicht unterschiedlich.',
    ['Werkstoff', '$\\rho$ in Ω·mm²/m', '$\\kappa$ in m/(Ω·mm²)', 'Bemerkung'],
    [['Silber', '0,016', '62,5', 'bester Leiter, teuer (Kontakte)'], ['Kupfer', '0,0178', '56', 'Standard für Leitungen. Temperaturbeiwert ca. 0,0039 1/K'], ['Gold', '0,022', '45', 'korrosionsfest (Steckkontakte)'],
     ['Aluminium', '0,028', '36', 'leicht, für große Querschnitte und Freileitungen, ca. 0,0038 1/K'], ['Messing', '0,07', '14', 'Klemmen, Kontaktteile'], ['Eisen', '0,10', '10', ''], ['Blei', '0,21', '4,8', 'Schmelzleiter-Zusätze'],
     ['Konstantan', '0,5', '2', 'fast temperaturunabhängig, Messwiderstände'], ['Heizleiter (CrNi)', 'ca. 1,1', 'ca. 0,9', 'Heizdrähte, Heizstäbe']]);

  Tb('farbcode', GR[1], 'Widerstands-Farbcode', 'Vierring: 1. Ring = 1. Ziffer, 2. Ring = 2. Ziffer, 3. Ring = Multiplikator, 4. Ring = Toleranz. Fünfring: drei Ziffern, dann Multiplikator und Toleranz.',
    ['Farbe', 'Ziffer', 'Multiplikator', 'Toleranz'],
    [['@sw:#111111 schwarz', '0', '×1 Ω', '–'], ['@sw:#7a4a21 braun', '1', '×10 Ω', '±1 %'], ['@sw:#d32f2f rot', '2', '×100 Ω', '±2 %'], ['@sw:#f57c00 orange', '3', '×1 kΩ', '–'], ['@sw:#fbc02d gelb', '4', '×10 kΩ', '–'],
     ['@sw:#2e9d4a grün', '5', '×100 kΩ', '±0,5 %'], ['@sw:#1976d2 blau', '6', '×1 MΩ', '±0,25 %'], ['@sw:#7b1fa2 violett', '7', '×10 MΩ', '±0,1 %'], ['@sw:#8a8f98 grau', '8', '×100 MΩ', '±0,05 %'],
     ['@sw:#ffffff weiß', '9', '×1 GΩ', '–'], ['@sw:#c9a227 gold', '–', '×0,1 Ω', '±5 %'], ['@sw:#c0c0c0 silber', '–', '×0,01 Ω', '±10 %']],
    'Beispiel: gelb – violett – rot – gold = 4 7 ×100 = 4700 Ω = 4,7 kΩ ±5 %. Den Rechner findest du unter „Werkzeuge“.');

  Tb('ereihen', GR[1], 'Normreihen für Widerstände und Kondensatoren (E-Reihen)', 'Es gibt nicht jeden Wert. Die Reihen gelten für jede Zehnerpotenz (4,7 Ω, 47 Ω, 470 Ω, 4,7 kΩ …).',
    ['Reihe', 'Toleranz', 'Werte einer Dekade'],
    [['E6', '±20 %', '1,0 – 1,5 – 2,2 – 3,3 – 4,7 – 6,8'], ['E12', '±10 %', '1,0 – 1,2 – 1,5 – 1,8 – 2,2 – 2,7 – 3,3 – 3,9 – 4,7 – 5,6 – 6,8 – 8,2'],
     ['E24', '±5 %', '1,0 – 1,1 – 1,2 – 1,3 – 1,5 – 1,6 – 1,8 – 2,0 – 2,2 – 2,4 – 2,7 – 3,0 – 3,3 – 3,6 – 3,9 – 4,3 – 4,7 – 5,1 – 5,6 – 6,2 – 6,8 – 7,5 – 8,2 – 9,1']],
    'Wenn du 3,0 kΩ brauchst und nur E12 hast: nimm 2,7 kΩ oder 3,3 kΩ (oder zwei Widerstände kombinieren).');

  Tb('leitungsarten', GR[1], 'Leitungen und Kabel: Kurzzeichen', 'Gelesen wird von vorn: Norm – Isolierstoff – Aufbau – Schutzleiter.',
    ['Kurzzeichen', 'Name', 'Typischer Einsatz'],
    [['NYM-J', 'Mantelleitung', 'feste Verlegung in Gebäuden, auf/im/unter Putz, trocken und feucht (nicht im Erdreich)'], ['H07V-U', 'PVC-Aderleitung, eindrähtig', 'Verlegung in Rohr, Kanal, Verteiler'],
     ['H07V-K', 'PVC-Aderleitung, feindrähtig', 'Verdrahtung im Schaltschrank, Geräteinnenverdrahtung'], ['H05VV-F', 'PVC-Schlauchleitung', 'leichte, bewegte Geräte innen'],
     ['H07RN-F', 'Gummischlauchleitung', 'robuste, bewegte Anschlüsse: Baustelle, Maschinen, Außen'], ['NYY-J', 'Kunststoffkabel', 'Erdverlegung und im Freien'], ['LiYY / LiYCY', 'Steuer-/Datenleitung (Litze)', 'Signale, Sensoren (geschirmt mit C)']],
    'Buchstaben: N = Norm (VDE), H = harmonisiert; Y = PVC; R = Gummi; M = Mantelleitung; J = mit grün-gelber Ader, O = ohne; F = flexibel, K = feindrähtig für feste Verlegung, U = eindrähtig; 05/07 = Nennspannung 300/500 V bzw. 450/750 V.');

  Tb('adernfarben', GR[2], 'Farben der Leiter (Adernkennzeichnung)', 'In der Norm festgelegt: Die Farbe sagt dir, was der Leiter ist.',
    ['Leiter', 'Kurzzeichen', 'Farbe', 'Hinweis'],
    [['Außenleiter 1', 'L1', '@sw:#8a5a2b braun', ''], ['Außenleiter 2', 'L2', '@sw:#1c1c1c schwarz', ''], ['Außenleiter 3', 'L3', '@sw:#8a8f98 grau', ''],
     ['Neutralleiter', 'N', '@sw:#1976d2 hellblau', 'nur für N verwenden'], ['Schutzleiter', 'PE', '@sw:#2e9d4a grün-gelb', 'nie für etwas anderes verwenden'], ['PEN-Leiter', 'PEN', '@sw:#2e9d4a grün-gelb', 'an den Enden zusätzlich hellblau markiert']],
    'Merkhilfe für die Reihenfolge der Außenleiter: „braun-schwarz-grau“ (BSG).');

  Tb('stromwirkung', GR[2], 'Wirkung des elektrischen Stroms auf den Menschen', 'Wechselstrom 50 Hz, Stromweg z. B. Hand–Fuß. Die Werte sind Richtwerte und hängen von Dauer, Stromweg und Person ab.',
    ['Stromstärke', 'Wirkung'],
    [['ca. 0,5 mA', 'Wahrnehmungsschwelle (Kribbeln)'], ['ca. 10 mA', 'Loslassgrenze: Muskelverkrampfung, man kann den Leiter nicht mehr loslassen'], ['ab ca. 30 mA', 'gefährlich bei längerer Einwirkung: Atemstörungen, Herzrhythmusstörungen. Deshalb: RCD mit 30 mA'],
     ['ab ca. 50 mA', 'Herzkammerflimmern möglich (bei Einwirkdauer über etwa 1 Sekunde: Lebensgefahr)'], ['über 1 A', 'Herzstillstand, schwere Verbrennungen']],
    'Merke: Nicht die Spannung allein, sondern der Strom durch den Körper entscheidet. Dauerhaft zulässige Berührungsspannung: 50 V AC / 120 V DC.');

  Tb('ip1', GR[2], 'Schutzarten (IP-Code): 1. Kennziffer', 'Schutz gegen Berührung und feste Fremdkörper.',
    ['Ziffer', 'Schutz gegen', 'Beispiel'],
    [['0', 'kein Schutz', ''], ['1', 'Fremdkörper ≥ 50 mm', 'Handrücken'], ['2', 'Fremdkörper ≥ 12,5 mm', 'Finger (fingersicher)'], ['3', 'Fremdkörper ≥ 2,5 mm', 'Werkzeug, dicker Draht'],
     ['4', 'Fremdkörper ≥ 1 mm', 'Draht'], ['5', 'staubgeschützt', 'Staub dringt nicht in schädlicher Menge ein'], ['6', 'staubdicht', 'kein Staub dringt ein']]);
  Tb('ip2', GR[2], 'Schutzarten (IP-Code): 2. Kennziffer', 'Schutz gegen Wasser.',
    ['Ziffer', 'Schutz gegen', 'Beispiel'],
    [['0', 'kein Schutz', ''], ['1', 'senkrecht fallendes Tropfwasser', ''], ['2', 'Tropfwasser, Gehäuse bis 15° geneigt', ''], ['3', 'Sprühwasser', 'Regen'], ['4', 'Spritzwasser aus allen Richtungen', 'Außenleuchte'],
     ['5', 'Strahlwasser (Düse)', 'Reinigung mit Schlauch'], ['6', 'starkes Strahlwasser', 'Schiffsdeck'], ['7', 'zeitweiliges Untertauchen', '30 min in 1 m Tiefe'], ['8', 'dauerndes Untertauchen', 'Tauchpumpe'], ['9', 'Hochdruck-/Dampfstrahlreinigung', 'Lebensmittelindustrie']],
    'Beispiel: IP54 = staubgeschützt (5) und Spritzwasser (4). IP20 = fingersicher, aber nur für trockene Räume.');

  Tb('schutzklassen', GR[2], 'Schutzklassen', '',
    ['Klasse', 'Prinzip', 'Zeichen', 'Beispiele'],
    [['I', 'Basisisolierung + Anschluss des Gehäuses an den Schutzleiter (PE)', '@svg:sym_pe', 'Waschmaschine, Bohrmaschine mit Metallgehäuse'], ['II', 'Schutzisolierung bzw. verstärkte Isolierung, kein PE-Anschluss', '@svg:sym_sk2', 'Haartrockner, Staubsauger, Ladegerät'],
     ['III', 'Schutzkleinspannung (SELV/PELV), höchstens 50 V AC bzw. 120 V DC', '@svg:sym_sk3', 'Spielzeug-Trafo, Handleuchte, 24-V-Steuerung']]);

  Tb('lschar', GR[2], 'Leitungsschutzschalter: Auslösecharakteristik', 'Die thermische Auslösung (Überlast) ist bei allen gleich, die magnetische (Kurzschluss) nicht.',
    ['Charakteristik', 'magnetische Auslösung', 'Typischer Einsatz'],
    [['B', '3 bis 5 × $I_n$', 'Steckdosenkreise, Leitungsschutz im Wohnbereich, lange Leitungen'], ['C', '5 bis 10 × $I_n$', 'Beleuchtung, Geräte und kleine Motoren mit mäßigem Einschaltstrom'], ['D', '10 bis 20 × $I_n$', 'Trafos, Motoren mit hohem Anlaufstrom, große Einschaltströme']],
    'Thermisch: bei 1,13 × I_n darf er innerhalb einer Stunde nicht auslösen, bei 1,45 × I_n muss er innerhalb einer Stunde auslösen. Weitere Charakteristiken (K, Z) stehen im Datenblatt.');

  Tb('rcdtypen', GR[2], 'RCD-Typen', 'Der Typ sagt, welche Fehlerstromformen der RCD sicher erkennt.',
    ['Typ', 'erkennt', 'Einsatz'],
    [['AC', 'nur sinusförmige Wechselfehlerströme', 'veraltet, nicht mehr für neue Anlagen'], ['A', 'AC + pulsierende Gleichfehlerströme', 'Standard in Haushalt und Gewerbe'], ['F', 'wie A + Mischfrequenzen (z. B. einphasige Frequenzumrichter)', 'Waschmaschinen, Wärmepumpen mit Umrichter'],
     ['B', 'wie F + glatte Gleichfehlerströme (allstromsensitiv)', 'dreiphasige Frequenzumrichter, PV-Wechselrichter, Ladestationen']],
    'Bemessungsdifferenzströme: 10 mA, 30 mA (Personenschutz), 100 mA, 300 mA (Brandschutz) und 500 mA.');

  Tb('netzformen', GR[4], 'Netzformen im Überblick', '1. Buchstabe: Erdung des Netzes (T = direkt geerdet, I = isoliert). 2. Buchstabe: Erdung der Körper (T = eigener Erder, N = über das Netz). C = combined (PEN), S = separate (N und PE getrennt).',
    ['Netzform', 'Aufbau', 'Merkmal', 'Einsatz'],
    [['TN-S', 'N und PE von der Quelle bis zum Verbraucher getrennt', 'sicher und störarm', 'Neubau, Industrie'], ['TN-C', 'N und PE als PEN kombiniert', 'PEN darf nie unterbrochen werden. Nur noch in Netzen (nicht in Gebäuden)', 'Verteilnetz'],
     ['TN-C-S', 'PEN im Netz, ab Hausanschluss in N und PE getrennt', 'häufigste Form im öffentlichen Netz', 'Haus und Wohnung'], ['TT', 'Anlage hat eigenen Erder, nicht mit dem Betriebserder der Quelle verbunden', 'RCD zwingend', 'ländliche Netze'],
     ['IT', 'Sternpunkt isoliert oder hochohmig geerdet, Körper geerdet', 'erster Fehler schaltet nicht ab, Isolationsüberwachung meldet', 'OP-Räume, Prozessindustrie']]);

  Tb('spannungsebenen', GR[4], 'Spannungsebenen der Energieversorgung', 'Übliche Bezeichnungen im deutschen Netz.',
    ['Ebene', 'Spannung', 'Aufgabe'],
    [['Niederspannung (NS)', '230/400 V', 'Haushalt, Gewerbe, Verbraucher in der Industrie'], ['Mittelspannung (MS)', '10 kV, 20 kV', 'Ortsnetz- und Industrieverteilung'], ['Hochspannung (HS)', '110 kV', 'regionale Verteilung'],
     ['Höchstspannung (HöS)', '220 kV, 380 kV', 'Übertragungsnetz, Kraftwerke, Fernübertragung']],
    'Im Arbeitsschutz (VDE 0105) gilt alles über 1 kV als „Hochspannung“.');

  Tb('synchron', GR[4], 'Drehzahlen von Drehstrommotoren bei 50 Hz', 'Drehfelddrehzahl $n_s = 60 \\cdot f / p$. Die Nenndrehzahl liegt wegen des Schlupfes etwas darunter.',
    ['Polzahl', 'Polpaarzahl p', '$n_s$ in 1/min', 'typische Nenndrehzahl'],
    [['2-polig', '1', '3000', 'ca. 2850'], ['4-polig', '2', '1500', 'ca. 1450'], ['6-polig', '3', '1000', 'ca. 960'], ['8-polig', '4', '750', 'ca. 720'], ['10-polig', '5', '600', 'ca. 580'], ['12-polig', '6', '500', 'ca. 480']],
    'Die genaue Nenndrehzahl steht auf dem Typenschild.');

  Tb('klemmbrett', GR[4], 'Motor-Klemmbrett: Stern und Dreieck', 'Drei Wicklungen: Anfänge U1, V1, W1 – Enden U2, V2, W2.',
    ['Schaltung', 'Brücken', 'Wann (Beispiel Typenschild)'], [['Stern (Y)', 'W2 – U2 – V2 untereinander verbinden', 'Motor mit 400/690 V: Stern bei 690 V, Dreieck bei 400 V'], ['Dreieck (Δ)', 'U1–W2, V1–U2, W1–V2', 'Motor 230/400 V: Stern bei 400 V, Dreieck bei 230 V']],
    'Die kleinere Spannung auf dem Typenschild gilt für Dreieck, die größere für Stern. Netz 400 V ⇒ bei 230/400 V Stern, bei 400/690 V Dreieck.');

  Tb('schuetz', GR[3], 'Anschlussbezeichnungen an Schütz, Relais und Überlastrelais', '',
    ['Anschluss', 'Bedeutung'],
    [['A1, A2', 'Spulenanschlüsse'], ['1-2, 3-4, 5-6 (auch L1-T1, L2-T2, L3-T3)', 'Hauptkontakte (Schließer)'], ['13-14', 'Hilfsschließer (Funktionsziffern 3, 4)'], ['21-22', 'Hilfsöffner (Funktionsziffern 1, 2)'],
     ['95-96', 'Öffner des Überlastrelais'], ['97-98', 'Schließer des Überlastrelais']],
    'Die erste Ziffer ist die Platznummer (Reihenfolge im Gerät), die zweite die Funktion: 1-2 Öffner, 3-4 Schließer.');

  Tb('kennbuchstaben', GR[3], 'Kennbuchstaben für Betriebsmittel (häufige)', 'Im Stromlaufplan steht vor der Nummer ein Buchstabe, der die Art des Betriebsmittels angibt.',
    ['Buchstabe', 'Art', 'Beispiele'],
    [['B', 'Sensor, Messfühler (Umformer)', 'Näherungsschalter, Temperaturfühler'], ['F', 'Schutzeinrichtung', 'Sicherung, LS, Motorschutz, Überlastrelais'], ['G', 'Spannungsquelle, Generator', 'Netzteil, Batterie'], ['H', 'Melde- und Anzeigeeinrichtung', 'Leuchtmelder, Hupe'],
     ['K', 'Signalverarbeitung (Schütze, Relais)', 'Schütz, Hilfsrelais, Zeitrelais'], ['M', 'Motor', 'Drehstrommotor'], ['P', 'Messgerät', 'Voltmeter'], ['Q', 'Schaltgerät im Hauptstromkreis', 'Leistungsschalter, Hauptschalter'],
     ['R', 'Widerstand', 'Vorwiderstand'], ['S', 'Schalter, Taster (Befehlsgeräte)', 'Ein-/Aus-Taster, Not-Halt'], ['T', 'Transformator', 'Steuertrafo'], ['W', 'Leitung', 'Kabel'], ['X', 'Klemme, Steckverbinder', 'Reihenklemme']],
    'Aktuelle Norm: DIN EN 81346-2 (früher DIN EN 61346-2 / DIN 40719). Die Buchstaben sind weitgehend gleich geblieben.');

  Tb('schaltzeichen', GR[3], 'Schaltzeichen (nach DIN EN 60617)', 'Vereinfachte Darstellung der wichtigsten Zeichen.',
    ['Zeichen', 'Name', 'Bedeutung'],
    [['@svg:sym_schliesser', 'Schließer', 'Kontakt in Ruhe geöffnet, schließt bei Betätigung'], ['@svg:sym_oeffner', 'Öffner', 'Kontakt in Ruhe geschlossen, öffnet bei Betätigung'], ['@svg:sym_taster', 'Taster (Schließer)', 'schaltet nur, solange man drückt'],
     ['@svg:sym_spule', 'Schützspule / Relaisspule', 'zieht an, wenn Spannung anliegt (A1/A2)'], ['@svg:sym_motor', 'Drehstrommotor', 'M, 3 ~ = dreiphasiger Wechselstrom'], ['@svg:sym_lampe', 'Leuchte / Meldeleuchte', ''],
     ['@svg:sym_sicherung', 'Sicherung', 'Schmelzsicherung'], ['@svg:sym_widerstand', 'Widerstand', ''], ['@svg:sym_kondensator', 'Kondensator', ''], ['@svg:sym_spuleL', 'Spule (Induktivität)', ''],
     ['@svg:sym_diode', 'Diode', 'Durchlass in Pfeilrichtung'], ['@svg:sym_led', 'Leuchtdiode (LED)', ''], ['@svg:sym_trafo', 'Transformator', ''], ['@svg:sym_erde', 'Erde', ''], ['@svg:sym_pe', 'Schutzleiteranschluss (PE)', 'oder Schutzklasse I']]);

  Tb('normen', GR[2], 'Wichtige Vorschriften und Normen', 'Du musst nicht alle Nummern auswendig können, aber wissen, wo du suchst.',
    ['Norm / Vorschrift', 'Inhalt'],
    [['DIN VDE 0100 (Reihe)', 'Errichten von Niederspannungsanlagen. Beispiele: -410 Schutz gegen elektrischen Schlag, -430 Schutz bei Überstrom, -520 Leitungen, -540 Erdung und Schutzleiter, -600 Prüfungen'],
     ['DIN VDE 0105-100', 'Betrieb von elektrischen Anlagen (u. a. die 5 Sicherheitsregeln)'], ['DIN VDE 0701-0702', 'Prüfung elektrischer Geräte nach Instandsetzung und Wiederholungsprüfung'],
     ['DIN EN 60204-1 (VDE 0113-1)', 'Elektrische Ausrüstung von Maschinen'], ['DIN EN 60898 (VDE 0641)', 'Leitungsschutzschalter'], ['VDE 0664', 'Fehlerstrom-Schutzeinrichtungen (RCD)'],
     ['DIN EN 61439 (VDE 0660-600)', 'Niederspannungs-Schaltgerätekombinationen (Verteiler)'], ['DIN EN 60529', 'IP-Schutzarten'], ['DIN VDE 0298-4', 'Strombelastbarkeit von Leitungen'],
     ['DIN 18015', 'Elektrische Anlagen in Wohngebäuden'], ['VDE-AR-N 4100 (TAR)', 'Technische Regeln für den Anschluss an das Niederspannungsnetz'], ['DGUV Vorschrift 3', 'Unfallverhütung: elektrische Anlagen und Betriebsmittel, Prüfpflicht'],
     ['BetrSichV', 'Betriebssicherheitsverordnung: Prüfung von Arbeitsmitteln']],
    'Die genauen Ausgaben ändern sich. Für Prüfungen und Betrieb immer die aktuelle Fassung nutzen.');

  Tb('cosphi', GR[0], 'cos φ, Winkel und tan φ', 'Für die Kompensationsberechnung.',
    ['cos φ', 'φ in °', 'tan φ'],
    [['1,00', '0', '0'], ['0,95', '18,2', '0,329'], ['0,90', '25,8', '0,484'], ['0,85', '31,8', '0,620'], ['0,80', '36,9', '0,750'], ['0,70', '45,6', '1,020'], ['0,60', '53,1', '1,333'], ['0,50', '60,0', '1,732']]);

  Tb('umrechnung', GR[0], 'Umrechnungen', '',
    ['Größe', 'Umrechnung'],
    [['Energie', '1 kWh = 1000 Wh = 3,6 MJ = 3 600 000 Ws'], ['Ladung', '1 Ah = 3600 C'], ['Leistung', '1 PS ≈ 0,7355 kW, also 1 kW ≈ 1,36 PS'], ['Temperatur', 'T in K = ϑ in °C + 273,15. Differenzen: 1 K = 1 °C'], ['Fläche', '1 mm² = 10⁻⁶ m², 1 cm² = 10⁻⁴ m²'], ['Winkel', 'Vollkreis 360° = 2π rad, 1 rad ≈ 57,3°']]);

  Tb('zahlen', GR[5], 'Zahlensysteme: dezimal, dual, hexadezimal', 'Die SPS und alle Computer rechnen im Dualsystem.',
    ['dezimal', 'dual (4 Bit)', 'hex'],
    [['0', '0000', '0'], ['1', '0001', '1'], ['2', '0010', '2'], ['3', '0011', '3'], ['4', '0100', '4'], ['5', '0101', '5'], ['6', '0110', '6'], ['7', '0111', '7'], ['8', '1000', '8'], ['9', '1001', '9'], ['10', '1010', 'A'], ['11', '1011', 'B'], ['12', '1100', 'C'], ['13', '1101', 'D'], ['14', '1110', 'E'], ['15', '1111', 'F']],
    'Stellenwerte dual: 8 – 4 – 2 – 1 (von links nach rechts bei 4 Bit).');

  Tb('gatter', GR[5], 'Logikgatter', 'A und B sind Eingänge, 1 = EIN, 0 = AUS.',
    ['A', 'B', 'UND (AND)', 'ODER (OR)', 'NAND', 'NOR', 'XOR'],
    [['0', '0', '0', '0', '1', '1', '0'], ['0', '1', '0', '1', '1', '0', '1'], ['1', '0', '0', '1', '1', '0', '1'], ['1', '1', '1', '1', '0', '0', '0']],
    'NICHT (NOT) kehrt um: aus 0 wird 1, aus 1 wird 0. UND = Reihenschaltung zweier Schließer, ODER = Parallelschaltung.');
})(typeof window !== 'undefined' ? window : globalThis);
