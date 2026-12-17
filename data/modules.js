/* data/modules.js – Lernpfad (Module) und Glossar */
(function (g) {
  'use strict';
  const EL = g.EL;

  EL.modules.push(
    { id: 'grundlagen', t: 'Grundlagen', d: 'Strom, Spannung, Widerstand – hier fängt alles an. Kein Vorwissen nötig.' },
    { id: 'gleichstrom', t: 'Gleichstromtechnik', d: 'Reihen- und Parallelschaltung, Spannungsteiler, Kirchhoff.' },
    { id: 'felder', t: 'Magnetismus, Spule, Kondensator', d: 'Was in Trafo, Motor, Schütz und Netzteil wirklich passiert.' },
    { id: 'wechselstrom', t: 'Wechselstrom', d: 'Sinus, Blindwiderstände, Wirk-, Blind- und Scheinleistung.' },
    { id: 'drehstrom', t: 'Drehstrom und Netze', d: 'Stern, Dreieck, Sternpunktverschiebung und die Netzformen.' },
    { id: 'maschinen', t: 'Transformator und Motoren', d: 'Wie Energie umgewandelt wird.' },
    { id: 'schutz', t: 'Schutz und Sicherheit', d: 'Lebenswichtig: Gefahren, 5 Sicherheitsregeln, LS, RCD, Schutzmaßnahmen.' },
    { id: 'schalten', t: 'Schalten und Steuern', d: 'Schaltpläne lesen, Schütz, Selbsthaltung, Digitaltechnik, SPS.' },
    { id: 'leitungen', t: 'Leitungen, Messen, Prüfen', d: 'Leitungen auswählen, richtig messen, Anlagen prüfen.' },
    { id: 'elektronik', t: 'Elektronik', d: 'Diode, LED, Transistor und Netzteil.' },
    { id: 'netz', t: 'Energieversorgung', d: 'Vom Kraftwerk bis zur Steckdose.' }
  );

  const G = (t, d) => EL.glossary.push([t, d]);
  G('Ampere (A)', 'Einheit der Stromstärke. 1 A bedeutet: In jeder Sekunde fließt eine Ladung von 1 Coulomb (ca. 6,24 Trillionen Elektronen) durch den Leiterquerschnitt.');
  G('Spannung (U)', 'Der „Druck“, der Ladungen antreibt. Einheit Volt (V). Man misst sie immer zwischen zwei Punkten.');
  G('Stromstärke (I)', 'Wie viel Ladung pro Sekunde durch einen Leiterquerschnitt fließt. Einheit Ampere (A).');
  G('Widerstand (R)', 'Wie stark ein Bauteil den Strom behindert. Einheit Ohm (Ω). 1 Ω = 1 V / 1 A.');
  G('Leitwert (G)', 'Kehrwert des Widerstands, G = 1/R. Einheit Siemens (S).');
  G('Leistung (P)', 'Umgesetzte Energie pro Zeit. Einheit Watt (W). P = U · I.');
  G('Arbeit / Energie (W)', 'Leistung mal Zeit. Einheit Joule (J) oder Wattsekunde (Ws); im Alltag kWh. 1 kWh = 3,6 MJ.');
  G('Wirkungsgrad (η)', 'Verhältnis von abgegebener zu zugeführter Leistung. Immer kleiner als 1.');
  G('Frequenz (f)', 'Schwingungen pro Sekunde in Hertz (Hz). Das europäische Netz hat 50 Hz.');
  G('Periodendauer (T)', 'Zeit für eine vollständige Schwingung, T = 1/f. Bei 50 Hz sind das 20 ms.');
  G('Effektivwert', 'Der Gleichspannungswert, der dieselbe Wärme erzeugen würde. 230 V im Netz sind Effektivwerte.');
  G('Scheitelwert', 'Höchster Augenblickswert einer Wechselgröße. Bei Sinus: Scheitelwert = √2 · Effektivwert.');
  G('Phasenverschiebung (φ)', 'Zeitlicher Versatz zwischen Spannung und Strom, als Winkel angegeben.');
  G('Wirkleistung (P)', 'Der Teil der Leistung, der tatsächlich Arbeit leistet (Wärme, Licht, Bewegung). Einheit W.');
  G('Blindleistung (Q)', 'Pendelt zwischen Quelle und Spule/Kondensator hin und her, leistet keine Arbeit, belastet aber Leitungen. Einheit var.');
  G('Scheinleistung (S)', 'Gesamte „scheinbare“ Leistung, S = U · I. Einheit VA. Bestimmt, wie dick Leitungen und Trafos sein müssen.');
  G('Leistungsfaktor (cos φ)', 'Verhältnis von Wirk- zu Scheinleistung, cos φ = P/S. Je näher an 1, desto weniger Blindleistung.');
  G('Außenleiter (L1, L2, L3)', 'Die drei spannungsführenden Leiter im Drehstromnetz. Früher R, S, T.');
  G('Neutralleiter (N)', 'Rückleiter zum Sternpunkt der Quelle. Er führt im Normalbetrieb Strom, ist aber auf Betriebsspannung isoliert zu verlegen.');
  G('Schutzleiter (PE)', 'Grün-gelber Leiter. Führt im Normalbetrieb keinen Strom und leitet Fehlerströme zur Abschaltung ab.');
  G('PEN-Leiter', 'Kombination aus Schutz- und Neutralleiter in einem Leiter (TN-C-System). Nur fest verlegt und mit großem Querschnitt erlaubt.');
  G('Sternpunkt', 'Gemeinsamer Verbindungspunkt von drei Strängen in Sternschaltung. Ist er mit der Erde verbunden, heißt er Mittelpunkt.');
  G('Strangspannung', 'Spannung an einem einzelnen Strang bzw. zwischen Außenleiter und Neutralleiter (230 V).');
  G('Außenleiterspannung', 'Spannung zwischen zwei Außenleitern (400 V). Es gilt U_L = √3 · U_Str.');
  G('Netzform', 'Art der Erdung von Netz und Anlage: TN-C, TN-S, TN-C-S, TT oder IT.');
  G('Basisschutz', 'Schutz gegen direktes Berühren aktiver Teile (Isolierung, Abdeckung, Abstand). Früher „Schutz gegen direktes Berühren“.');
  G('Fehlerschutz', 'Schutz bei Isolationsfehlern, wenn ein Gehäuse unter Spannung gerät, z. B. durch automatische Abschaltung. Früher „Schutz bei indirektem Berühren“.');
  G('Zusätzlicher Schutz', 'Weitere Schutzebene, meist ein RCD mit höchstens 30 mA, falls Basis- oder Fehlerschutz versagt.');
  G('Schutzklasse', 'Einteilung von Geräten nach Schutzprinzip: I (mit Schutzleiter), II (schutzisoliert), III (Schutzkleinspannung).');
  G('Schutzart (IP)', 'Code für Schutz gegen Berührung/Fremdkörper (1. Ziffer) und Wasser (2. Ziffer), z. B. IP54.');
  G('Potentialausgleich', 'Leitende Verbindung aller berührbaren leitfähigen Teile, damit keine gefährlichen Spannungsunterschiede entstehen.');
  G('Erder', 'Leitfähiges Teil im Erdreich, z. B. Fundamenterder. Stellt die Verbindung zur Erde her.');
  G('Schleifenimpedanz (Z_s)', 'Gesamtwiderstand der Fehlerschleife (Quelle, Außenleiter, Fehlerstelle, Schutzleiter). Bestimmt den Kurzschlussstrom.');
  G('Berührungsspannung', 'Spannung, die ein Mensch zwischen zwei gleichzeitig berührbaren Teilen überbrücken kann. Dauerhaft zulässig: 50 V AC bzw. 120 V DC.');
  G('Fehlerstrom', 'Strom, der bei einem Isolationsfehler auf anderem Weg als im Betriebsstromkreis zur Erde fließt.');
  G('Differenzstrom', 'Unterschied zwischen Hin- und Rückstrom. Das misst der Summenstromwandler im RCD.');
  G('RCD (FI-Schutzschalter)', 'Fehlerstrom-Schutzeinrichtung. Schaltet ab, wenn der Differenzstrom den Bemessungswert (z. B. 30 mA) erreicht.');
  G('LS (Leitungsschutzschalter)', 'Schützt Leitungen vor Überlast (thermisch, Bimetall) und Kurzschluss (magnetisch). Früher „Sicherungsautomat“.');
  G('Bemessungsstrom I_n', 'Strom, den ein Schutzgerät dauernd führen darf, ohne auszulösen.');
  G('Schaltvermögen', 'Größter Kurzschlussstrom, den ein Schaltgerät sicher abschalten kann (z. B. 6 kA).');
  G('Auslösecharakteristik', 'Kennlinie eines LS (B, C, D …): ab welchem Vielfachen von I_n er magnetisch auslöst.');
  G('Selektivität', 'Nur das Schutzgerät, das direkt vor dem Fehler sitzt, schaltet ab; die vorgeschalteten bleiben eingeschaltet.');
  G('Schütz', 'Ferngesteuerter Schalter für große Ströme, betätigt durch einen Elektromagneten.');
  G('Relais', 'Wie ein Schütz, aber für kleine Ströme und Steuer-/Meldeaufgaben.');
  G('Selbsthaltung', 'Ein Schütz hält sich über seinen eigenen Schließer-Hilfskontakt eingeschaltet, nachdem der Einschalttaster losgelassen wurde.');
  G('Verriegelung', 'Schaltungsmaßnahme, die verhindert, dass zwei Schütze gleichzeitig anziehen (z. B. Rechts-/Linkslauf).');
  G('Schließer / Öffner', 'Kontakt, der in Ruhe geöffnet (Schließer, 13-14) bzw. geschlossen (Öffner, 21-22) ist.');
  G('Motorschutzschalter', 'Kombination aus Überlast- und Kurzschlussschutz für Motoren, einstellbar auf den Motornennstrom.');
  G('Frequenzumrichter (FU)', 'Erzeugt aus dem Netz eine Spannung mit einstellbarer Frequenz und Höhe, um Drehzahl und Drehmoment eines Drehstrommotors zu steuern.');
  G('Sanftanlasser', 'Begrenzt beim Anlauf mit Thyristoren den Motorstrom, indem die Spannung langsam hochgefahren wird.');
  G('Schlupf (s)', 'Relative Drehzahldifferenz zwischen Drehfeld und Läufer beim Asynchronmotor.');
  G('Polpaarzahl (p)', 'Anzahl der Nord-Süd-Polpaare im Motor. Bestimmt zusammen mit der Frequenz die Drehfelddrehzahl.');
  G('Drehfeld', 'Magnetfeld, das durch drei um 120° versetzte Ströme in drei Spulen entsteht und im Stator „umläuft“.');
  G('Asynchronmotor', 'Drehstrommotor, dessen Läufer langsamer als das Drehfeld läuft. Am häufigsten eingesetzter Motor in der Industrie.');
  G('Käfigläufer', 'Läufer mit Stäben und Kurzschlussringen aus Aluminium oder Kupfer; einfach und robust.');
  G('Typenschild', 'Schild am Gerät mit Bemessungsdaten (Spannung, Strom, Leistung, Drehzahl, cos φ, Schutzart …).');
  G('Transformator', 'Überträgt Wechselspannung per Induktion und ändert dabei Spannung und Strom im Verhältnis der Windungszahlen.');
  G('Übersetzungsverhältnis (ü)', 'Verhältnis der Windungszahlen N₁/N₂ (bzw. der Spannungen) beim Trafo.');
  G('Induktion', 'Entstehen einer Spannung durch Änderung des Magnetfeldes in einer Spule oder durch Bewegung eines Leiters im Feld.');
  G('Induktivität (L)', 'Fähigkeit einer Spule, Energie im Magnetfeld zu speichern. Einheit Henry (H).');
  G('Kapazität (C)', 'Fähigkeit eines Kondensators, Ladung zu speichern. Einheit Farad (F).');
  G('Zeitkonstante (τ)', 'Zeit, in der sich ein Kondensator oder eine Spule zu 63 % geladen hat.');
  G('Halbleiter', 'Werkstoff (z. B. Silizium), dessen Leitfähigkeit sich gezielt beeinflussen lässt. Basis von Diode und Transistor.');
  G('Diode', 'Bauteil, das den Strom nur in einer Richtung (Durchlassrichtung) durchlässt.');
  G('LED', 'Leuchtdiode. Braucht immer einen Vorwiderstand oder eine Stromquelle.');
  G('Transistor', 'Halbleiter-Schalter und -Verstärker. Ein kleiner Steuerstrom (Spannung) schaltet einen großen Laststrom.');
  G('SPS', 'Speicherprogrammierbare Steuerung. Liest Eingänge, arbeitet ein Programm ab und setzt Ausgänge – zyklisch, immer wieder.');
  G('Sensor', 'Bauteil, das eine physikalische Größe (Position, Temperatur, Druck …) in ein elektrisches Signal umwandelt.');
  G('Aktor', 'Bauteil, das ein elektrisches Signal in eine Aktion umsetzt (Motor, Ventil, Zylinder, Lampe).');
  G('Elektrofachkraft (EFK)', 'Person mit Ausbildung, Kenntnissen und Erfahrung, die Gefahren der Elektrizität erkennen und vermeiden kann und die Normen kennt.');
  G('Elektrotechnisch unterwiesene Person (EUP)', 'Person, die von einer Elektrofachkraft über übertragene Aufgaben, Gefahren und Schutzmaßnahmen unterrichtet wurde.');
  G('Freischalten', 'Erste der 5 Sicherheitsregeln: Anlage allpolig von allen Spannungsquellen trennen.');
  G('DGUV Vorschrift 3', 'Unfallverhütungsvorschrift „Elektrische Anlagen und Betriebsmittel“: verlangt regelmäßige Prüfungen durch Elektrofachkräfte.');
  G('VDE', 'Verband der Elektrotechnik – gibt die anerkannten Regeln (VDE-Bestimmungen, z. B. VDE 0100) heraus.');
  G('Niederspannung', 'Bereich bis 1000 V Wechselspannung bzw. 1500 V Gleichspannung (Nennspannungen).');
  G('Isolationswiderstand', 'Widerstand der Isolierung zwischen aktiven Teilen und Erde. Er wird mit einem Isolationsmessgerät geprüft.');
  G('EMV', 'Elektromagnetische Verträglichkeit: Geräte dürfen sich nicht gegenseitig stören.');
  G('Kurzschluss', 'Niederohmige Verbindung zwischen Leitern unterschiedlichen Potentials. Sehr hoher Strom.');
  G('Überlast', 'Der Strom ist höher als zulässig, aber noch kein Kurzschluss. Leitung erwärmt sich langsam.');
  G('Körperschluss', 'Leitende Verbindung zwischen einem aktiven Leiter und einem berührbaren Gehäuse.');
  G('Erdschluss', 'Leitende Verbindung zwischen einem Außenleiter und Erde.');
})(typeof window !== 'undefined' ? window : globalThis);
