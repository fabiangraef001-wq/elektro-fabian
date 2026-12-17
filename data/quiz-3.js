/* quiz-3.js – Fragen: Schutz und Sicherheit */
(function (g) {
  'use strict';
  const Q = g.EL.Q;

  /* ---------- gefahr ---------- */
  Q('schutz', 'gefahr', 1, 'Was gefährdet den Menschen bei einem Stromunfall in erster Linie?',
    ['Die Höhe der Spannung allein', 'Der Strom, der durch den Körper fließt', 'Die Farbe der Leitung', 'Das Magnetfeld der Leitung'], 1,
    'Gefährlich ist die Stromstärke im Körper. Die Spannung treibt ihn nur an, wie viel fließt, hängt vom Körperwiderstand ab.');
  Q('schutz', 'gefahr', 1, 'Welche Berührungsspannung gilt im normalen Bereich dauerhaft als ungefährlich (Wechselspannung)?',
    ['12 V', '25 V', '50 V', '230 V'], 2,
    'Als Grenze gelten 50 V AC bzw. 120 V DC. In landwirtschaftlichen Betriebsstätten mit Tierhaltung nur 25 V AC.');
  Q('schutz', 'gefahr', 2, 'Du berührst 230 V, der Körperwiderstand beträgt grob 1 kΩ. Welcher Strom fließt?',
    ['23 mA', '230 mA', '2,3 A', '4,3 mA'], 1,
    'I = U / R = 230 V / 1000 Ω = 0,23 A = 230 mA. Das ist weit über der gefährlichen Schwelle (Kammerflimmern ab etwa 50 mA).');
  Q('schutz', 'gefahr', 1, 'Welcher Stromweg ist besonders gefährlich?',
    ['Von einem Finger zum Daumen derselben Hand', 'Von Hand zu Hand oder Hand zu Fuß (über Brustkorb und Herz)', 'Vom Fuß zum anderen Fuß', 'Von der Stirn zum Hinterkopf'], 1,
    'Geht der Strom durch den Brustkorb, kann er das Herz erreichen und Kammerflimmern auslösen.');
  Q('schutz', 'gefahr', 1, 'Was ist beim Stromunfall der erste Schritt (Niederspannung)?',
    ['Den Verunglückten sofort am Arm wegziehen', 'Selbstschutz beachten und den Strom abschalten', 'Sofort mit der Beatmung beginnen', 'Das Opfer mit Wasser übergießen'], 1,
    'Wer ein Opfer anfasst, das noch unter Spannung steht, wird selbst verletzt. Erst abschalten (NOT-AUS, Sicherung, Stecker) oder isolierend lösen, dann Notruf und Erste Hilfe.');
  Q('schutz', 'gefahr', 1, 'In welchem Verhältnis erfolgt die Herz-Lungen-Wiederbelebung bei Erwachsenen?',
    ['15 Beatmungen : 2 Herzdruckmassagen', '30 Herzdruckmassagen : 2 Beatmungen', '5 : 1', '2 : 30'], 1,
    '30 Herzdruckmassagen, dann 2 Beatmungen. Wenn ein Defibrillator (AED) da ist, einsetzen.');
  Q('schutz', 'gefahr', 2, 'Was ist bei Schrittspannung (Leiter liegt am Boden) richtig?',
    ['Mit großen Schritten wegrennen', 'Mit geschlossenen Füßen oder kleinen Schritten wegbewegen', 'Stehen bleiben und rufen', 'Sich hinlegen'], 1,
    'Zwischen den Füßen kann im Spannungstrichter eine Spannung entstehen. Je kleiner der Schritt, desto kleiner die Spannung.');
  Q('schutz', 'gefahr', 2, 'Welchen Mindestabstand sollen Baumaschinen zu einer Freileitung mit 20 kV (Richtwert) einhalten?',
    ['1 m', '3 m', '5 m', '10 m'], 1,
    'Richtwert für über 1 kV bis 110 kV: 3 m. Bis 1 kV 1 m, bis 220 kV 4 m, darüber oder bei unbekannter Spannung 5 m.');
  Q('schutz', 'gefahr', 2, 'Welche Faktoren erhöhen die Gefahr bei einem Stromunfall? (Mehrere Antworten)',
    ['Höhere Stromstärke', 'Längere Einwirkdauer', 'Trockene Haut mit Gummihandschuhen', 'Stromweg über das Herz'], [0, 1, 3],
    'Stromstärke, Dauer und Stromweg bestimmen die Schwere. Trockene Haut und isolierende Handschuhe erhöhen den Widerstand und mindern die Gefahr.');

  /* ---------- sicherheitsregeln ---------- */
  Q('schutz', 'sicherheitsregeln', 1, 'Was ist die erste der 5 Sicherheitsregeln?',
    ['Spannungsfreiheit feststellen', 'Freischalten', 'Erden und Kurzschließen', 'Abdecken benachbarter Teile'], 1,
    'Reihenfolge: 1. Freischalten, 2. gegen Wiedereinschalten sichern, 3. Spannungsfreiheit allpolig feststellen, 4. Erden und Kurzschließen, 5. benachbarte Teile abdecken/abschranken.');
  Q('schutz', 'sicherheitsregeln', 1, 'Welche Reihenfolge der Sicherheitsregeln ist richtig?',
    ['Freischalten, Spannungsfreiheit feststellen, gegen Wiedereinschalten sichern', 'Freischalten, gegen Wiedereinschalten sichern, Spannungsfreiheit feststellen', 'Gegen Wiedereinschalten sichern, Freischalten, Erden', 'Erden, Freischalten, Abdecken'], 1,
    'Erst freischalten, dann sichern, dann prüfen. Wer prüft, bevor gesichert ist, riskiert, dass jemand wieder einschaltet.');
  Q('schutz', 'sicherheitsregeln', 1, 'Womit stellt man Spannungsfreiheit fest?',
    ['Mit einem einpoligen Phasenprüfer (Schraubendreher mit Lampe)', 'Mit einem geeigneten zweipoligen Spannungsprüfer', 'Durch Anfassen mit dem Handrücken', 'Durch Blick auf den Schalter'], 1,
    'Der einpolige Phasenprüfer ist als alleiniger Nachweis nicht zulässig: Er kann bei schlechtem Kontakt „spannungsfrei“ anzeigen.');
  Q('schutz', 'sicherheitsregeln', 2, 'Warum prüft man den Spannungsprüfer vor und nach der Messung an einer bekannten Spannungsquelle?',
    ['Damit die Batterie geschont wird', 'Damit sicher ist, dass der Prüfer funktioniert und nicht fälschlich „spannungsfrei“ meldet', 'Das ist nur Vorschrift ohne Grund', 'Um ihn zu kalibrieren'], 1,
    'Ein defekter Prüfer zeigt dasselbe wie ein spannungsfreier Leiter. Deshalb: Funktionsprüfung vor und nach dem Messen.');
  Q('schutz', 'sicherheitsregeln', 2, 'Wann ist „Erden und Kurzschließen“ zwingend?',
    ['In jeder Anlage', 'In Anlagen über 1 kV', 'Nur im Außenbereich', 'Nie'], 1,
    'In der Hochspannung ist es Pflicht. In der Niederspannung nur, wenn Rückspeisung oder Spannungsverschleppung möglich ist.');
  Q('schutz', 'sicherheitsregeln', 1, 'Wer darf ein Vorhängeschloss zur Sicherung gegen Wiedereinschalten wieder entfernen?',
    ['Jeder Kollege', 'Der Vorgesetzte', 'Nur derjenige, der es angebracht hat', 'Der Hausmeister'], 2,
    'Nur wer das Schloss angebracht hat, weiß, dass seine Arbeit beendet ist und niemand mehr gefährdet wird.');
  Q('schutz', 'sicherheitsregeln', 2, 'Was bedeutet „allpolig“ bei der Feststellung der Spannungsfreiheit?',
    ['Nur der Außenleiter L1 wird geprüft', 'Alle Leiter (L1, L2, L3, N, ggf. PE) werden gegeneinander und gegen Erde geprüft', 'Nur die Erdung wird geprüft', 'Es wird nur am Schalter geprüft'], 1,
    'Jeder Leiter kann noch unter Spannung stehen. Es wird zwischen allen Leitern und gegen Erde geprüft.');
  Q('schutz', 'sicherheitsregeln', 1, 'Dürfen Auszubildende allein an unter Spannung stehenden Teilen arbeiten?',
    ['Ja, wenn sie vorsichtig sind', 'Ja, mit isoliertem Werkzeug', 'Nein, nur unter Aufsicht einer Elektrofachkraft und nicht unter Spannung', 'Ja, ab dem zweiten Lehrjahr'], 2,
    'Auszubildende arbeiten unter Aufsicht und Verantwortung einer Elektrofachkraft. Arbeiten unter Spannung sind die Ausnahme und nur mit Qualifikation erlaubt.');
  Q('schutz', 'sicherheitsregeln', 2, 'Wie läuft das Wiedereinschalten nach der Arbeit ab?',
    ['In gleicher Reihenfolge wie das Freischalten', 'In umgekehrter Reihenfolge: Erdung entfernen, Abdeckungen und Schilder entfernen, Einschalten', 'Sofort einschalten und dann aufräumen', 'Es wird nur der Hauptschalter eingeschaltet'], 1,
    'Alle Personen aus dem Gefahrenbereich, Erdungen und Abdeckungen entfernen, Schilder und Schlösser durch den Anbringer entfernen, dann einschalten.');

  /* ---------- schutzkonzept ---------- */
  Q('schutz', 'schutzkonzept', 1, 'Wogegen schützt der Basisschutz?',
    ['Gegen direktes Berühren aktiver Teile', 'Gegen Überlast', 'Gegen Überspannung', 'Gegen Frequenzabweichungen'], 0,
    'Basisschutz (früher „Schutz gegen direktes Berühren“) heißt: Isolierung, Abdeckungen, Abstand. Fehlerschutz greift, wenn der Basisschutz versagt.');
  Q('schutz', 'schutzkonzept', 1, 'Was gilt als Zusatzschutz in Steckdosenstromkreisen?',
    ['LS B16', 'RCD mit IΔn ≤ 30 mA', 'Schmelzsicherung 16 A', 'Überspannungsschutz'], 1,
    'Der RCD mit höchstens 30 mA ist der Zusatzschutz. Er schützt, wenn Basis- und Fehlerschutz versagen.');
  Q('schutz', 'schutzkonzept', 1, 'Welche Schutzklasse hat ein Gerät mit doppelter Isolierung ohne Schutzleiter?',
    ['Schutzklasse I', 'Schutzklasse II', 'Schutzklasse III', 'Es hat keine Schutzklasse'], 1,
    'Schutzklasse II: doppelte oder verstärkte Isolierung (Symbol: Quadrat im Quadrat). Klasse I hat Schutzleiter, Klasse III arbeitet mit Schutzkleinspannung.');
  Q('schutz', 'schutzkonzept', 1, 'Was kennzeichnet Schutzklasse III?',
    ['Anschluss an den Schutzleiter', 'Betrieb mit Schutzkleinspannung (SELV)', 'Metallgehäuse', 'Doppelte Isolierung'], 1,
    'Geräte der Schutzklasse III werden mit Schutzkleinspannung (bis 50 V AC/120 V DC) betrieben.');
  Q('schutz', 'schutzkonzept', 2, 'Wie groß darf die Schleifenimpedanz Z_s bei einem LS B16 höchstens sein (TN, 230 V, I_a = 5 · I_n)?',
    ['1,44 Ω', '2,875 Ω', '14,4 Ω', '28,75 Ω'], 1,
    'I_a = 5 · 16 A = 80 A, Z_s ≤ 230 V / 80 A = 2,875 Ω.');
  Q('schutz', 'schutzkonzept', 3, 'Wie groß darf die Schleifenimpedanz bei einem LS C16 sein (I_a = 10 · I_n)?',
    ['0,72 Ω', '1,44 Ω', '2,875 Ω', '14,4 Ω'], 1,
    'I_a = 10 · 16 A = 160 A, Z_s ≤ 230 V / 160 A = 1,4375 Ω ≈ 1,44 Ω. Der C-LS löst erst bei größerem Strom aus, deshalb muss die Schleife besser sein.');
  Q('schutz', 'schutzkonzept', 1, 'Welche maximale Abschaltzeit gilt im TN-System für Endstromkreise bis 32 A (230 V)?',
    ['0,1 s', '0,4 s', '1 s', '5 s'], 1,
    'Richtwert nach DIN VDE 0100-410: 0,4 s für Endstromkreise bis 32 A. 5 s für Verteilerstromkreise.');
  Q('schutz', 'schutzkonzept', 2, 'Was verbindet der Schutzpotentialausgleich?',
    ['Alle Außenleiter miteinander', 'Alle leitfähigen Teile eines Gebäudes mit dem Schutzleitersystem', 'Nur die Wasserleitung mit der Heizung', 'Nur Neutralleiter und Erde'], 1,
    'Rohre, Metallkonstruktionen, Fundamenterder und PE werden an der Haupterdungsschiene verbunden, damit zwischen ihnen keine gefährlichen Spannungen entstehen.');
  Q('schutz', 'schutzkonzept', 2, 'Was ist das Merkmal der Schutztrennung?',
    ['Mehrere Verbraucher an einem Trenntrafo mit Erdung', 'Ein Trenntrafo versorgt nur einen Verbraucher, der Ausgang ist ungeerdet', 'Der Schutzleiter wird getrennt', 'Der RCD wird abgeschaltet'], 1,
    'Ohne Erdverbindung auf der Sekundärseite gibt es bei einem Körperschluss keinen geschlossenen Stromkreis über Erde.');
  Q('schutz', 'schutzkonzept', 2, 'Der Fehlerschutz im TN-System erfolgt hauptsächlich durch …',
    ['Abschaltung durch Überstromschutzeinrichtung oder RCD', 'Dauerbetrieb mit dem Fehler', 'Erhöhung der Spannung', 'Einen größeren Querschnitt'], 0,
    'Beim Körperschluss fließt ein hoher Fehlerstrom über PE, die Schutzeinrichtung schaltet innerhalb der geforderten Zeit ab.');

  /* ---------- ip ---------- */
  Q('schutz', 'ip', 1, 'Was bedeutet IP54?',
    ['Kein Staub- und kein Wasserschutz', 'Staubgeschützt und Schutz gegen Spritzwasser', 'Staubdicht und Hochdruckreinigung', 'Schutz gegen Finger und Untertauchen'], 1,
    '5 = staubgeschützt, 4 = Spritzwasser aus allen Richtungen.');
  Q('schutz', 'ip', 1, 'Wofür steht die erste Ziffer des IP-Codes?',
    ['Schutz gegen Wasser', 'Schutz gegen feste Fremdkörper und Berührung', 'Schutz gegen Strom', 'Schutz gegen Hitze'], 1,
    'Erste Ziffer: Fremdkörper/Berührung (0 bis 6). Zweite Ziffer: Wasser (0 bis 9).');
  Q('schutz', 'ip', 2, 'Was bedeutet IPX7?',
    ['Strahlwasser', 'Zeitweiliges Untertauchen', 'Hochdruckreinigung', 'Tropfwasser'], 1,
    'IPX4 Spritzwasser, IPX5 Strahlwasser, IPX7 zeitweiliges Untertauchen, IPX8 dauerndes Untertauchen, IPX9 Hochdruck-/Dampfstrahl.');
  Q('schutz', 'ip', 1, 'Was schützt IP20?',
    ['Gegen Finger, aber nicht gegen Wasser', 'Gegen Staub und Spritzwasser', 'Gegen Untertauchen', 'Gegen nichts'], 0,
    'Die 2 bedeutet Schutz gegen Fremdkörper über 12,5 mm (Finger), die 0 keinen Wasserschutz.');
  Q('schutz', 'ip', 2, 'Welcher Unterschied besteht zwischen IP-Schutzart und Schutzklasse?',
    ['Es ist dasselbe', 'IP schützt das Gehäuse gegen Fremdkörper/Wasser, die Schutzklasse beschreibt den Schutz gegen elektrischen Schlag', 'IP gilt nur für Außengeräte', 'Schutzklasse bezieht sich nur auf Wasser'], 1,
    'IP-Code beschreibt das Gehäuse, Schutzklasse (I, II, III) die Maßnahme gegen elektrischen Schlag.');

  /* ---------- ls ---------- */
  Q('schutz', 'ls', 1, 'Wovor schützt ein Leitungsschutzschalter in erster Linie?',
    ['Vor Berührung spannungsführender Teile', 'Vor Überlast und Kurzschluss in der Leitung', 'Vor Fehlerströmen gegen Erde', 'Vor Überspannung durch Blitz'], 1,
    'Der LS schützt die Leitung. Den Menschen schützt der RCD, vor Überspannung ein SPD.');
  Q('schutz', 'ls', 1, 'Welcher Auslöser im LS reagiert auf Überlast?',
    ['Die Magnetspule', 'Das Bimetall', 'Die Löschkammer', 'Der Handhebel'], 1,
    'Bei dauerhaftem Überstrom erwärmt sich das Bimetall, biegt sich und entriegelt das Schaltschloss, je höher der Strom, desto schneller.');
  Q('schutz', 'ls', 1, 'Welcher Auslöser im LS reagiert auf Kurzschluss?',
    ['Das Bimetall', 'Die Magnetspule mit Anker', 'Die Prüftaste', 'Die Klemme'], 1,
    'Bei sehr hohem Strom schlägt der Anker der Magnetspule sofort das Schaltschloss aus, in Millisekunden.');
  Q('schutz', 'ls', 2, 'Bei welchem Strom löst ein LS B16 magnetisch aus?',
    ['16 bis 32 A', '48 bis 80 A', '80 bis 160 A', '160 bis 320 A'], 1,
    'B bedeutet 3 bis 5 · I_n = 3 bis 5 · 16 A = 48 bis 80 A.');
  Q('schutz', 'ls', 2, 'Welche Charakteristik passt zu einem Motor mit hohem Einschaltstrom?',
    ['B', 'C', 'Es ist egal', 'Gar keine, nur Sicherungen'], 1,
    'C löst bei 5 bis 10 · I_n aus und verträgt den Einschaltstrom besser. D (10 bis 20 · I_n) ist für extreme Einschaltströme.');
  Q('schutz', 'ls', 1, 'Wozu dient die Löschkammer im LS?',
    ['Sie kühlt das Bimetall', 'Sie teilt, kühlt und löscht den Schaltlichtbogen', 'Sie speichert Energie', 'Sie zeigt den Schaltzustand an'], 1,
    'Beim Öffnen unter Strom entsteht ein Lichtbogen. Er wird in Lamellen gezogen und erlischt.');
  Q('schutz', 'ls', 2, 'Was muss ein LS nach Norm bei 1,45 · I_n spätestens tun?',
    ['Innerhalb 1 h auslösen', 'Innerhalb 1 s auslösen', 'Nie auslösen', 'Sofort magnetisch auslösen'], 0,
    'Bei 1,13 · I_n darf er innerhalb 1 h nicht auslösen, bei 1,45 · I_n muss er innerhalb 1 h auslösen.');
  Q('schutz', 'ls', 2, 'Was gibt das Bemessungsschaltvermögen (z. B. 6000) an?',
    ['Den Nennstrom', 'Den größten Kurzschlussstrom, den der LS sicher abschalten kann', 'Die Anzahl der Schaltspiele', 'Die Betriebsspannung'], 1,
    '6000 bedeutet 6 kA. Der mögliche Kurzschlussstrom am Einbauort muss kleiner oder gleich diesem Wert sein.');
  Q('schutz', 'ls', 2, 'Betriebsstrom I_B = 22 A, die Leitung hat I_Z = 27 A. Welcher LS-Nennstrom ist passend?',
    ['16 A', '20 A', '25 A', '32 A'], 2,
    'Bedingung: I_B ≤ I_n ≤ I_Z, also 22 ≤ I_n ≤ 27: der LS mit 25 A passt. 32 A überschreitet I_Z, 20 A liegt unter I_B.');
  Q('schutz', 'ls', 1, 'Warum darf man einen LS, der ständig auslöst, nicht einfach durch einen größeren ersetzen?',
    ['Weil der größere teurer ist', 'Weil dann die Leitung überhitzen kann, bevor er auslöst', 'Weil der größere nicht passt', 'Es ist erlaubt'], 1,
    'Der LS schützt die Leitung. Ein zu großer Nennstrom lässt Überlast zu, die Leitung kann bis zum Brand erwärmt werden.');

  /* ---------- rcd ---------- */
  Q('schutz', 'rcd', 1, 'Was misst der Summenstromwandler eines RCD?',
    ['Die Spannung im Außenleiter', 'Die Differenz zwischen hin- und zurückfließendem Strom', 'Die Frequenz', 'Die Leistung'], 1,
    'L und N laufen durch einen Ringkern. Normal heben sich ihre Felder auf, bei einem Fehlerstrom bleibt ein Differenzstrom.');
  Q('schutz', 'rcd', 1, 'Wie groß ist die Summe der Ströme im Summenstromwandler im fehlerfreien Betrieb?',
    ['Gleich dem Laststrom', 'Null', 'Gleich IΔn', 'Gleich dem Kurzschlussstrom'], 1,
    'Hinfließender Strom = zurückfließender Strom, die Differenz ist null.');
  Q('schutz', 'rcd', 1, 'Welcher Bemessungsdifferenzstrom gilt für den Personenschutz (Zusatzschutz)?',
    ['10 A', '300 mA', '30 mA', '500 mA'], 2,
    'IΔn ≤ 30 mA. 300 mA ist ein Wert für Brandschutz bzw. Anlagenschutz.');
  Q('schutz', 'rcd', 2, 'Eine Person berührt gleichzeitig Außenleiter und Neutralleiter. Was macht ein RCD?',
    ['Er löst sofort aus', 'Er löst nicht aus, weil kein Differenzstrom entsteht', 'Er löst nach 10 s aus', 'Er schaltet nur den N-Leiter ab'], 1,
    'Der Strom fließt über den Körper von L nach N zurück. Der Summenstrom bleibt null, der RCD sieht keinen Fehler.');
  Q('schutz', 'rcd', 2, 'Welche Auslösezeiten gelten (Richtwerte) für einen RCD?',
    ['≤ 300 ms bei IΔn und ≤ 40 ms bei 5 · IΔn', '≤ 5 s bei IΔn', '≤ 1 ms bei IΔn', 'Keine Vorgabe'], 0,
    'Bei Bemessungsdifferenzstrom höchstens 300 ms, bei dem 5-fachen höchstens 40 ms.');
  Q('schutz', 'rcd', 2, 'Welche Fehlerstromform erkennt ein RCD vom Typ A zusätzlich zu sinusförmigen Fehlerströmen?',
    ['Glatte Gleichfehlerströme', 'Pulsierende Gleichfehlerströme', 'Nur Hochfrequenz', 'Keine weiteren'], 1,
    'Typ A erkennt sinusförmig und pulsierend. Glatte Gleichfehlerströme (z. B. PV, Umrichter) erkennt erst Typ B.');
  Q('schutz', 'rcd', 2, 'Wofür dient die Prüftaste (T) am RCD?',
    ['Zum Einschalten', 'Sie erzeugt einen künstlichen Fehlerstrom und prüft die Auslösung', 'Zum Einstellen von IΔn', 'Zum Zurücksetzen der Zeit'], 1,
    'Ein Widerstand leitet einen Prüfstrom am Wandler vorbei. Der RCD muss auslösen. Regelmäßig prüfen!');
  Q('schutz', 'rcd', 1, 'Wie nennt man die Kombination aus RCD und Leitungsschutzschalter in einem Gerät?',
    ['FI/LS bzw. RCBO', 'SPD', 'NH-Sicherung', 'Motorschutzschalter'], 0,
    'Ein RCBO schützt vor Fehlerströmen und vor Überstrom. Ein reiner RCD schützt nicht vor Überstrom.');
  Q('schutz', 'rcd', 2, 'Ein 30-mA-RCD führt einen Fehlerstrom von 10 mA. Wie verhält er sich?',
    ['Er muss auslösen', 'Er darf nicht auslösen', 'Er löst sofort aus', 'Er löst nur beim Einschalten aus'], 1,
    'Unter 0,5 · IΔn = 15 mA darf er nicht auslösen, damit es keine unnötigen Abschaltungen gibt.');
  Q('schutz', 'rcd', 3, 'Gegen welche Gefahren schützt ein RCD NICHT? (Mehrere Antworten)',
    ['Überlast der Leitung', 'Kurzschluss zwischen L und N', 'Fehlerstrom gegen Erde', 'Berührung von L und N gleichzeitig'], [0, 1, 3],
    'Überlast und Kurzschluss L–N erzeugen keinen Differenzstrom, ebenso nicht die Berührung von L und N zugleich. Dafür braucht man LS bzw. Vorsicht.');
  Q('schutz', 'rcd', 3, 'Warum kann ein RCD vom Typ AC bei einem pulsierenden Gleichfehlerstrom versagen?',
    ['Weil er zu träge ist', 'Weil die Gleichstromkomponente den Wandlerkern vormagnetisiert und der Wandler „blind“ wird', 'Weil die Frequenz zu hoch ist', 'Weil die Spannung zu niedrig ist'], 1,
    'Typ AC ist nur für sinusförmige Fehlerströme ausgelegt. Eine Gleichstromkomponente sättigt den Kern, der Wandler erkennt den Fehler nicht mehr.');

  /* ---------- sicherung ---------- */
  Q('schutz', 'sicherung', 1, 'Wofür steht die Betriebsklasse gG bei Schmelzsicherungen?',
    ['Ganzbereichsschutz für Leitungen (Überlast und Kurzschluss)', 'Nur Kurzschluss für Motoren', 'Halbleiterschutz', 'Gerätesicherung für Elektronik'], 0,
    'gG = Ganzbereichs-Leitungsschutz. aM wäre Teilbereichsschutz für Motoren, gR Halbleiterschutz.');
  Q('schutz', 'sicherung', 2, 'Was bedeutet aM bei einer Sicherung?',
    ['Sie schützt nur gegen Kurzschluss (Motorschutz, mit Überlastrelais kombiniert)', 'Sie schützt gegen Überlast und Kurzschluss', 'Sie ist für Beleuchtung', 'Sie ist wiedereinschaltbar'], 0,
    'aM-Sicherungen sichern nur den Kurzschlussbereich. Den Überlastschutz übernimmt das Überstromrelais.');
  Q('schutz', 'sicherung', 1, 'Welche Farbe hat der Neozed-Einsatz für 16 A?',
    ['Rot', 'Grau', 'Blau', 'Gelb'], 1,
    '10 A rot, 16 A grau, 20 A blau, 25 A gelb.');
  Q('schutz', 'sicherung', 1, 'Welche Farbe hat der Neozed-Einsatz für 10 A?',
    ['Grün', 'Rot', 'Grau', 'Braun'], 1,
    '6 A grün, 10 A rot, 16 A grau, 4 A braun.');
  Q('schutz', 'sicherung', 2, 'Was ist die Aufgabe eines Überspannungsschutzgeräts Typ 1?',
    ['Feinschutz am Endgerät', 'Ableiten von Blitzströmen am Hausanschluss', 'Schutz vor Überlast', 'Schutz vor Berührung'], 1,
    'Typ 1 (Blitzstromableiter) sitzt am Hausanschluss/Hauptverteilung, Typ 2 in der Unterverteilung, Typ 3 am Gerät.');
  Q('schutz', 'sicherung', 2, 'Wo wird ein Überspannungsschutz Typ 3 eingesetzt?',
    ['Am Hausanschlusskasten', 'In der Hauptverteilung', 'Direkt am empfindlichen Gerät (z. B. Steckerleiste)', 'Nur im Außenbereich'], 2,
    'Typ 3 ist der Feinschutz für empfindliche Geräte, ein Teil des Stufenschutzkonzepts.');
  Q('schutz', 'sicherung', 1, 'Worauf stellt man ein thermisches Überstromrelais im Motorkreis ein?',
    ['Auf den Kurzschlussstrom', 'Auf den Nennstrom des Motors laut Typenschild', 'Auf den doppelten Nennstrom', 'Auf den Anlaufstrom'], 1,
    'Es soll bei Dauerüberlast abschalten, aber den kurzen Anlaufstrom zulassen. Daher Nennstrom des Motors.');
  Q('schutz', 'sicherung', 2, 'Was ist beim Wechseln von NH-Sicherungen zu beachten?',
    ['Man darf sie mit der Hand ziehen', 'Nur mit Griffstück und Schutzausrüstung, freigeschaltet bzw. nach Vorschrift, nie unter Last ziehen', 'Nur bei Nacht', 'Nur mit Gummihandschuhen und ohne Griffstück'], 1,
    'Beim Ziehen kann ein Lichtbogen entstehen. Mit Griffstück, Schutzbrille und Schutzkleidung arbeiten und die Sicherheitsregeln beachten.');
})(typeof window !== 'undefined' ? window : globalThis);
