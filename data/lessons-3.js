/* lessons-3.js – Schutz und Sicherheit */
(function (g) {
  'use strict';
  const EL = g.EL, r = String.raw, L = x => EL.lessons.push(x);

  L({
    id: 'gefahr', module: 'schutz', title: 'Gefahren des elektrischen Stroms', minutes: 14,
    goals: ['Du kennst die Wirkungen des Stroms auf den Körper.', 'Du erklärst, was Berührungsspannung ist und warum 50 V als Grenze gelten.', 'Du kennst die Erste-Hilfe-Schritte bei einem Stromunfall.'],
    blocks: [
      { t: 'danger', title: 'Wichtig vorweg', text: 'Dieser Abschnitt ersetzt keine Unterweisung. Arbeite nie an Anlagen, die du nicht selbst freigeschaltet und geprüft hast. Strom ist unsichtbar, geruchlos und lautlos.' },
      { t: 'p', text: 'Gefährlich ist der **Strom, der durch den Körper fließt**, nicht die Spannung allein. Wie groß er wird, hängt von der Spannung und vom Körperwiderstand ab. Der Körperwiderstand schwankt stark: trockene Haut etwa mehrere kΩ, feuchte oder verletzte Haut und große Kontaktflächen nur noch einige hundert Ω. Als grobe Rechengröße nimmt man oft 1 kΩ.' },
      { t: 'bsp', title: 'Grobe Abschätzung', task: 'Du berührst mit nassen Händen einen Außenleiter (230 V) und stehst auf leitendem Boden. Körperwiderstand (grob) 1 kΩ.', steps: [r`$I = \frac{U}{R} = \frac{230\,\text{V}}{1000\,\Omega}$`], result: r`$I = 0{,}23\,\text{A} = 230\,\text{mA}$. Das liegt weit über der tödlichen Schwelle.` },
      { t: 'h', text: 'Wirkungen nach Stromstärke (Wechselstrom 50 Hz, Richtwerte)' },
      { t: 'table', head: ['Stromstärke', 'Wirkung'], rows: [
        ['ab ca. 0,5 mA', 'Wahrnehmung (Kribbeln), Schreckreaktion möglich'],
        ['ab ca. 10 mA', 'Muskelverkrampfung, Loslassen schwierig bis unmöglich'],
        ['ab ca. 30 mA', 'Atemstörung bis Atemstillstand möglich, ab hier gilt die Grenze für den 30-mA-RCD'],
        ['ab ca. 50 mA', 'Herzkammerflimmern möglich, bei längerer Einwirkung lebensgefährlich'],
        ['mehrere A', 'schwere Verbrennungen, Herzstillstand, Gewebeschäden']] },
      { t: 'illu', id: 'stromwirkung', cap: 'Die Skala ist logarithmisch: Jeder Teilstrich ist zehnmal mehr Strom.' },
      { t: 'warn', title: 'Richtwerte', text: 'Die Grenzen hängen von Dauer, Weg und Person ab (IEC 60479). Entscheidend ist: Je länger und je höher, desto gefährlicher. Strom über Hand-Hand oder Hand-Fuß geht durch den Brustkorb und das Herz und ist am gefährlichsten.' },
      { t: 'h', text: 'Was die Schwere beeinflusst' },
      { t: 'list', items: ['**Stromstärke** und **Einwirkdauer** (Herzkammerflimmern besonders in der empfindlichen Phase des Herzschlags)', '**Stromweg** durch den Körper (Brust/Herz am schlimmsten)', '**Stromart und Frequenz:** Wechselstrom 50 Hz ist besonders kritisch; hoher Gleichstrom wirkt eher thermisch (Verbrennungen), später auch auf das Herz', '**Hautzustand:** feucht, schwitzig, nass senken den Widerstand stark'] },
      { t: 'h', text: 'Berührungsspannung' },
      { t: 'p', text: 'Die **Berührungsspannung** ist die Spannung, die ein Mensch zwischen zwei gleichzeitig berührbaren Teilen überbrücken kann (z. B. Gehäuse und Fußboden). Dauerhaft als ungefährlich gelten:' },
      { t: 'table', head: ['Umgebung', 'Grenze AC', 'Grenze DC'], rows: [['normal', '50 V', '120 V (glatt)'], ['landwirtschaftliche Betriebsstätten (Tierhaltung)', '25 V', '60 V']] },
      { t: 'h', text: 'Hochspannung und Abstände' },
      { t: 'p', text: 'Bei Hochspannung reicht oft eine **Annäherung**: Ein Überschlag (Lichtbogen) kann über die Luft springen. Richtwert: Trockene Luft hält in einem gleichmäßigen Feld bis etwa 30 kV je Zentimeter (3 kV/mm), an Spitzen und Kanten aber deutlich weniger. Deshalb gibt es Mindestabstände.' },
      { t: 'table', head: ['Freileitung Nennspannung', 'Mindestabstand für Baumaschinen, Gerüste, Krane (Richtwert)'], rows: [['bis 1 kV', '1 m'], ['über 1 kV bis 110 kV', '3 m'], ['über 110 kV bis 220 kV', '4 m'], ['über 220 kV bis 380 kV oder unbekannt', '5 m']] },
      { t: 'warn', title: 'Richtwerte', text: 'Die Abstände bei Arbeiten in der Nähe aktiver Teile (Gefahrenzone) legt DIN VDE 0105-100 fest und hängt von der Spannung ab. Schau dort bzw. in der Betriebsanweisung nach. Ein Lichtbogen kann ohne Berührung zünden.' },
      { t: 'tipp', title: 'Schrittspannung', text: 'Liegt ein Leiter am Boden, bildet sich im Erdreich ein Spannungstrichter. Zwischen zwei Füßen kann eine gefährliche **Schrittspannung** entstehen. Verhalten: Füße zusammenhalten und mit kleinen Trippelschritten oder im Entenschritt wegbewegen, nicht rennen.' },
      { t: 'h', text: 'Erste Hilfe bei einem Stromunfall' },
      { t: 'ol', items: ['**Selbstschutz zuerst:** Bei Niederspannung die Anlage ausschalten (NOT-AUS, Sicherung, Stecker ziehen). Bei Hochspannung Abstand halten und die Netzbetreiber alarmieren, nicht nähern.', 'Wenn nötig: Verunglückten mit nicht leitenden Gegenständen (trockenes Holz, Kunststoff) vom Strom trennen. Nicht anfassen, solange er unter Spannung steht.', 'Notruf **112** absetzen.', 'Bewusstsein und Atmung prüfen. Bei fehlender Atmung: Herz-Lungen-Wiederbelebung (30 Herzdruckmassagen, 2 Beatmungen) und, wenn vorhanden, den Defibrillator (AED) einsetzen.', 'Brandwunden keimfrei abdecken (kein Eis, keine Salben).', 'Auch bei scheinbar glimpflichem Ausgang ärztlich untersuchen lassen: Herzrhythmusstörungen können Stunden später auftreten.'] }
    ]
  });

  L({
    id: 'sicherheitsregeln', module: 'schutz', title: 'Die 5 Sicherheitsregeln', minutes: 12,
    goals: ['Du nennst die 5 Sicherheitsregeln in der richtigen Reihenfolge.', 'Du erklärst, warum die Spannungsfreiheit **allpolig** festgestellt wird.', 'Du kennst die Rollen Elektrofachkraft und elektrotechnisch unterwiesene Person.'],
    blocks: [
      { t: 'danger', text: 'Die fünf Sicherheitsregeln gelten **vor jeder Arbeit** an elektrischen Anlagen. Sie sind die wichtigsten Regeln im ganzen Beruf. Die Reihenfolge ist verbindlich.' },
      { t: 'ol', items: ['**Freischalten:** Alle Teile, an denen gearbeitet wird, allpolig von allen möglichen Einspeisungen trennen (Schalter, Trenner, Sicherung entfernen, Stecker ziehen).', '**Gegen Wiedereinschalten sichern:** Schloss, Sperrelement, Warnschild „Nicht schalten – es wird gearbeitet“. Nur wer das Schloss anbringt, darf es entfernen.', '**Spannungsfreiheit allpolig feststellen:** mit einem geeigneten zweipoligen Spannungsprüfer an der Arbeitsstelle, alle Leiter gegeneinander und gegen Erde. Vorher und nachher den Prüfer an einer bekannten Quelle testen.', '**Erden und Kurzschließen:** Ab Hochspannung (über 1 kV) zwingend. In Niederspannung nur, wenn Rückspeisung oder Spannungsverschleppung möglich ist (z. B. Notstromaggregat, Kondensatoren, Photovoltaik).', '**Benachbarte, unter Spannung stehende Teile abdecken oder abschranken:** Isolierende Abdeckungen, Schutzwände, Absperrbänder.'] },
      { t: 'illu', id: 'fuenfRegeln', cap: 'Die fünf Sicherheitsregeln als Ablauf.' },
      { t: 'bsp', title: 'Beispiel: Motor an einer Maschine tauschen', task: 'Du sollst den Motor einer Förderanlage austauschen. So wendest du die Regeln an.', steps: ['**Freischalten:** Anlage am Hauptschalter ausschalten und den Motorabgang (Trennschalter/Sicherung) öffnen. Alle Einspeisungen beachten (z. B. Steuerspannung von einer zweiten Quelle).', '**Sichern:** Vorhängeschloss am Trennschalter, Schild „Nicht schalten“ mit deinem Namen.', '**Spannungsfreiheit:** An den Motorklemmen mit dem zweipoligen Prüfer L1–L2, L2–L3, L1–L3, jede Phase gegen PE (und N, falls vorhanden). Prüfer vor und nach an einer bekannten Quelle testen.', '**Erden und Kurzschließen:** In Niederspannung hier nur nötig, wenn eine Rückspeisung möglich ist (Notstrom, große Kondensatoren, Motor als Generator beim Auslaufen).', '**Abdecken:** Benachbarte Abgänge im Schaltschrank mit isolierenden Abdeckungen sichern.'], result: 'Erst jetzt beginnt die Arbeit. Beim Wiederanschließen: Drehrichtung prüfen, Abdeckungen entfernen, Schloss nur durch dich, dann einschalten.' },
      { t: 'h', text: 'Warum allpolig und zweipolig?' },
      { t: 'list', items: ['**Allpolig:** Es muss jeder Außenleiter (L1, L2, L3), der Neutralleiter und gegebenenfalls PE geprüft werden. Sonst könnte ein Leiter noch unter Spannung stehen.', '**Zweipoliger Spannungsprüfer:** Ein einpoliger Phasenprüfer („Schraubendreher mit Lämpchen“) ist **kein** geeigneter Spannungsprüfer: Er zeigt bei schlechtem Kontakt, trockener Hand oder Schutzkleinspannung nichts an. Er ist als alleiniger Nachweis der Spannungsfreiheit unzulässig.', '**Funktionsprüfung:** Prüfer vor und nach der Messung an einer bekannten Spannungsquelle testen (oder mit dem eingebauten Testschalter). Ein defekter Prüfer zeigt „spannungsfrei“.'] },
      { t: 'h', text: 'Wiedereinschalten' },
      { t: 'p', text: 'In umgekehrter Reihenfolge: Alle Personen aus dem Gefahrenbereich, Werkzeug und Abdeckungen entfernen, Erdung und Kurzschließung entfernen, Schilder und Schlösser entfernen (nur durch den, der sie angebracht hat), dann erst einschalten.' },
      { t: 'h', text: 'Wer darf was?' },
      { t: 'table', head: ['Person', 'Bedeutung'], rows: [
        ['Elektrofachkraft (EFK)', 'Ausbildung, Kenntnisse und Erfahrung, kann Gefahren erkennen. Darf Anlagen errichten, ändern, prüfen.'],
        ['Elektrotechnisch unterwiesene Person (EUP)', 'wurde für bestimmte Tätigkeiten unterwiesen und angeleitet; arbeitet nach Weisung einer EFK.'],
        ['Auszubildende', 'arbeiten unter Aufsicht und Verantwortung einer Elektrofachkraft; nie allein an unter Spannung stehenden Teilen.'],
        ['Laie', 'darf nur Geräte bestimmungsgemäß bedienen.']] },
      { t: 'warn', title: 'Arbeiten unter Spannung (AuS)', text: 'Arbeiten an unter Spannung stehenden Teilen sind die Ausnahme. Sie sind nur mit besonderer Qualifikation, Arbeitsanweisung, Schutzausrüstung und Absicherung erlaubt (DGUV Vorschrift 3, DIN VDE 0105-100). Als Azubi **nicht**.' }
    ]
  });

  L({
    id: 'schutzkonzept', module: 'schutz', title: 'Schutzkonzept: Basisschutz, Fehlerschutz, Zusatzschutz', minutes: 18,
    goals: ['Du unterscheidest Basis-, Fehler- und Zusatzschutz.', 'Du kennst die Schutzklassen I, II, III.', 'Du berechnest die Abschaltbedingung im TN-System.'],
    blocks: [
      { t: 'p', text: 'Der Schutz vor elektrischem Schlag baut auf drei Schichten, damit nicht ein einzelner Fehler zum Unfall führt (DIN VDE 0100-410).' },
      { t: 'table', head: ['Schutz', 'Frage', 'Maßnahmen (Beispiele)'], rows: [
        ['Basisschutz (Schutz gegen direktes Berühren)', 'Kann ich aktive Teile berühren?', 'Basisisolierung, Abdeckung/Gehäuse, Abstand, Hindernisse, Schutzkleinspannung'],
        ['Fehlerschutz (Schutz bei indirektem Berühren)', 'Was passiert, wenn der Basisschutz versagt (Gehäuse unter Spannung)?', 'Schutzpotentialausgleich, Abschaltung im Fehlerfall (LS, Sicherung, RCD), Schutzklassen'],
        ['Zusatzschutz', 'Was, wenn auch das versagt?', 'RCD mit IΔn ≤ 30 mA']] },
      { t: 'h', text: 'Schutzklassen von Geräten' },
      { t: 'table', head: ['Klasse', 'Merkmal', 'Zeichen', 'Beispiel'], rows: [
        ['I', 'Basisisolierung + Schutzleiteranschluss am Gehäuse (PE)', '@svg:sym_pe', 'Waschmaschine, Bohrmaschine mit Metallgehäuse'],
        ['II', 'doppelte oder verstärkte Isolierung, kein PE', '@svg:sym_sk2', 'Haartrockner, Handbohrmaschine mit Kunststoffgehäuse'],
        ['III', 'Schutzkleinspannung (SELV) bis 50 V AC / 120 V DC', '@svg:sym_sk3', 'Klingeltrafo-Verbraucher, Spielzeug, Akku-Schrauber']] },
      { t: 'h', text: 'Fehlerschutz durch Abschaltung (TN-System)' },
      { t: 'p', text: r`Bei einem **Körperschluss** (Außenleiter berührt Gehäuse) fließt der Fehlerstrom über den Schutzleiter zurück zur Quelle. Er muss so groß sein, dass die Schutzeinrichtung (LS, Sicherung) rechtzeitig abschaltet. Dann ist die Berührungsspannung am Gehäuse nur kurz vorhanden.` },
      { t: 'formel', tex: r`Z_s \cdot I_a \le U_0`, vars: [[r`Z_s`, 'Schleifenimpedanz (Außenleiter + Schutzleiter + Quelle) in Ω'], [r`I_a`, 'Strom, der die Schutzeinrichtung in der geforderten Zeit auslöst, in A'], [r`U_0`, 'Nennspannung Außenleiter gegen Erde, 230 V']], note: 'Anders gesagt: Z_s ≤ U₀ / I_a. Je kleiner die Schleifenimpedanz, desto größer der Fehlerstrom und desto sicherer die Abschaltung.' },
      { t: 'table', head: ['Netz / Stromkreis', 'maximale Abschaltzeit (Richtwert)'], rows: [['TN, Endstromkreise bis 32 A, 230 V', '0,4 s'], ['TN, Verteilerstromkreise und Endstromkreise über 32 A', '5 s'], ['TT, Endstromkreise bis 32 A', '0,2 s (bzw. RCD)'], ['TT, Verteilerstromkreise', '1 s']] },
      { t: 'bsp', title: 'Zulässige Schleifenimpedanz', task: 'Bestimme die größte zulässige Schleifenimpedanz bei einem LS B16 und einem LS C16 (TN, U₀ = 230 V).', steps: [r`B16: Magnet-Auslösung sicher bei $I_a = 5 \cdot 16\,\text{A} = 80\,\text{A}$: $Z_s \le \frac{230}{80} = 2{,}875\,\Omega$`, r`C16: $I_a = 10 \cdot 16\,\text{A} = 160\,\text{A}$: $Z_s \le \frac{230}{160} = 1{,}4375\,\Omega$`], result: 'Ein C16 braucht also eine kleinere Schleifenimpedanz (kürzere/dickere Leitung) als ein B16, weil er erst bei größerem Strom auslöst.' },
      { t: 'calc', id: 'ik-schleife' },
      { t: 'h', text: 'Schutzpotentialausgleich' },
      { t: 'p', text: 'Alle leitfähigen Teile eines Gebäudes (Wasserrohre, Gasrohre, Heizung, Metallkonstruktionen, Fundamenterder, PE) werden an einer **Haupterdungsschiene** zusammengeführt. So gibt es zwischen ihnen nur kleine Spannungsunterschiede, auch im Fehlerfall.' },
      { t: 'h', text: 'Weitere Schutzmaßnahmen' },
      { t: 'list', items: ['**Schutzkleinspannung (SELV, PELV):** bis 50 V AC/120 V DC, sicher getrennt vom Netz (Sicherheitstrafo). Für Spielzeug, Bäder, Handleuchten in Kesseln.', '**Schutztrennung:** Trenntrafo versorgt nur **einen** Verbraucher, ungeerdet. Ein Körperschluss gibt keinen Stromkreis über Erde.', '**Zusätzlicher Schutz durch RCD ≤ 30 mA:** in Steckdosenstromkreisen bis 32 A und im Außenbereich vorgeschrieben.'] }
    ]
  });

  L({
    id: 'ip', module: 'schutz', title: 'IP-Schutzarten und Schutzklassen im Alltag', minutes: 10,
    goals: ['Du liest einen IP-Code (z. B. IP54) richtig.', 'Du wählst die Schutzart passend zum Einsatzort.'],
    blocks: [
      { t: 'p', text: 'Der **IP-Code** (International Protection) beschreibt, wie gut ein Gehäuse gegen **feste Fremdkörper/Berührung** (erste Ziffer) und **Wasser** (zweite Ziffer) schützt. Ein X heißt: nicht angegeben.' },
      { t: 'illu', id: 'ipcode', cap: 'So ist der IP-Code aufgebaut.' },
      { t: 'table', head: ['1. Ziffer', 'Schutz'], rows: [['0', 'kein Schutz'], ['2', 'Finger (> 12,5 mm) können nicht eindringen'], ['3', 'Werkzeuge, Drähte > 2,5 mm'], ['4', 'Körper > 1 mm'], ['5', 'staubgeschützt (Staub dringt nicht schädlich ein)'], ['6', 'staubdicht']] },
      { t: 'table', head: ['2. Ziffer', 'Schutz gegen Wasser'], rows: [['0', 'kein Schutz'], ['1', 'senkrecht fallende Tropfen'], ['2', 'Tropfen bei bis 15° Neigung'], ['3', 'Sprühwasser (bis 60°)'], ['4', 'Spritzwasser aus allen Richtungen'], ['5', 'Strahlwasser (Düse)'], ['6', 'starkes Strahlwasser'], ['7', 'zeitweiliges Untertauchen'], ['8', 'dauerndes Untertauchen'], ['9', 'Hochdruck- und Dampfstrahlreinigung (IPX9)']] },
      { t: 'bsp', title: 'Beispiele lesen', task: 'Was bedeuten IP20, IP44, IP54, IP65, IP67?', steps: ['IP20: gegen Finger geschützt, kein Wasserschutz (trockener Innenraum, Verteiler)', 'IP44: Körper > 1 mm, Spritzwasser (Feuchtraum, Außensteckdose, Bad außerhalb der Zonen)', 'IP54: staubgeschützt und Spritzwasser (Werkstatt)', 'IP65: staubdicht und Strahlwasser (Außeneinsatz)', 'IP67: staubdicht und zeitweiliges Untertauchen'], result: 'Je höher die Ziffer, desto besser der Schutz. Aber: Eine hohe Zahl ist nicht „besser für alles“, sondern passend zum Einsatzort auszuwählen.' },
      { t: 'warn', title: 'Nicht verwechseln', text: 'IP 2X (Finger) schützt gegen Berühren, nicht gegen Staub. Ein „Wasserdicht“ im Sinne von IPX7 heißt nicht „Hochdruckreiniger“ (IPX9).' },
      { t: 'tipp', title: 'IP-Code und Schutzklasse', text: 'IP-Schutzart ist nicht gleich Schutzklasse. Die Schutzklasse (I, II, III) beschreibt den Schutz gegen elektrischen Schlag, die IP-Schutzart den Schutz des Gehäuses.' }
    ]
  });

  L({
    id: 'ls', module: 'schutz', title: 'Leitungsschutzschalter (LS): Aufbau und Funktion', minutes: 18,
    goals: ['Du erklärst, wie ein LS bei Überlast und bei Kurzschluss auslöst.', 'Du unterscheidest die Charakteristiken B, C und D.', 'Du wählst einen LS passend zu Leitung und Schleifenimpedanz.'],
    blocks: [
      { t: 'p', text: 'Der **Leitungsschutzschalter** (LS, „Automat“) schützt **Leitungen** vor Überlast und Kurzschluss. Er ersetzt die Schmelzsicherung und ist nach dem Auslösen wieder einschaltbar. Er schützt **nicht** den Menschen (dafür gibt es den RCD).' },
      { t: 'illu', id: 'ls', cap: 'Schnittbild eines LS: Bimetall (Überlast), Magnetspule (Kurzschluss), Schaltschloss, Kontakt, Löschkammer.' },
      { t: 'h', text: 'Zwei Auslöser in einem Gerät' },
      { t: 'list', items: ['**Thermischer Auslöser (Bimetall) = Überlastschutz.** Fließt dauerhaft zu viel Strom, erwärmt sich der Bimetallstreifen und biegt sich. Nach einiger Zeit (Sekunden bis Stunden, je nach Höhe) entriegelt er das Schaltschloss. So kann der LS kurze Überlasten (Anlauf) tolerieren, aber keine Dauerüberlast.', '**Magnetischer Auslöser (Spule mit Anker) = Kurzschlussschutz.** Bei sehr hohem Strom zieht das Magnetfeld der Spule den Anker sofort an und schlägt auf das Schaltschloss. Auslösung in wenigen Millisekunden, unabhängig von der Temperatur.', '**Schaltschloss:** Die Mechanik, die den Kontakt hält. Es löst **freiauslösend** aus: Auch wenn du den Hebel festhältst, öffnet der Kontakt.', '**Löschkammer:** Beim Trennen entsteht ein **Lichtbogen**. Er wird in Lamellen gezogen, aufgeteilt und gekühlt, bis er erlischt.'] },
      { t: 'widget', id: 'ls' },
      { t: 'h', text: 'Charakteristiken' },
      { t: 'table', head: ['Typ', 'magnetische Auslösung', 'typischer Einsatz'], rows: [
        ['B', 'bei 3 bis 5 × In', 'Steckdosen, Beleuchtung, lange Leitungen, Wohnbau'],
        ['C', 'bei 5 bis 10 × In', 'Geräte mit Einschaltstrom: Motoren, Leuchten mit Vorschaltgeräten, Trafos, Industrie'],
        ['D', 'bei 10 bis 20 × In', 'sehr hohe Einschaltströme: große Trafos, Schweißgeräte']] },
      { t: 'p', text: r`Die **thermischen Prüfwerte** sind für alle Typen gleich: Bei $1{,}13 \cdot I_n$ darf er innerhalb 1 h nicht auslösen, bei $1{,}45 \cdot I_n$ muss er innerhalb 1 h auslösen. Bei $2{,}55 \cdot I_n$ muss er (bis 32 A) in 1 bis 60 s auslösen.` },
      { t: 'h', text: 'Die Bezeichnung lesen' },
      { t: 'p', text: r`„**B16**“ heißt: Charakteristik B, Nennstrom 16 A. „6000“ auf dem Gehäuse ist das **Bemessungsschaltvermögen** (6 kA): der höchste Kurzschlussstrom, den der LS sicher abschalten kann. Er muss mindestens so groß sein wie der mögliche Kurzschlussstrom an der Einbaustelle.` },
      { t: 'h', text: 'Auswahl: drei Bedingungen' },
      { t: 'ol', items: [r`**Überlast:** $I_B \le I_n \le I_Z$ (Betriebsstrom ≤ Nennstrom des LS ≤ Strombelastbarkeit der Leitung). Die Strombelastbarkeit $I_Z$ steht im Tabellenbuch und hängt von Querschnitt und Verlegeart ab.`, r`**Kurzschluss / Fehlerschutz:** $Z_s \le U_0 / I_a$ (siehe Schutzkonzept). Der LS muss im Fehlerfall schnell genug auslösen.`, r`**Schaltvermögen:** $I_{cn} \ge I_k$ am Einbauort.`] },
      { t: 'bsp', title: 'Leitung und LS', task: r`Ein Verbraucher nimmt $I_B = 14\,\text{A}$ auf. Die Leitung hat laut Tabelle $I_Z = 20\,\text{A}$.`, steps: [r`Wähle $I_n = 16\,\text{A}$ (nächst größerer Normwert über 14 A).`, r`Prüfe: $14 \le 16 \le 20$ passt.`], result: 'LS B16 ist zulässig (Zs-Bedingung zusätzlich prüfen).' },
      { t: 'calc', id: 'ia-ls' },
      { t: 'warn', title: 'Nie überbrücken', text: 'Ein ausgelöster LS hat einen Grund. Suche die Ursache (Überlast? Kurzschluss? defektes Gerät?), bevor du wieder einschaltest. Nie einen größeren LS einsetzen, nur damit er „nicht mehr fliegt“: Die Leitung kann überhitzen und brennen.' }
    ]
  });

  L({
    id: 'rcd', module: 'schutz', title: 'RCD (Fehlerstromschutzschalter): Aufbau und Funktion', minutes: 20,
    goals: ['Du erklärst den Summenstromwandler und warum der RCD auslöst.', 'Du kennst IΔn, Auslösezeiten und Prüftaste.', 'Du wählst den passenden RCD-Typ (AC, A, F, B).'],
    blocks: [
      { t: 'p', text: 'Der **RCD** (Residual Current Device, früher **FI**) schützt **Menschen** und verhindert Brände durch Fehlerströme. Er vergleicht den Strom, der **hinein** fließt (Außenleiter), mit dem Strom, der **zurück** fließt (Neutralleiter). Normal sind beide gleich groß. Fließt ein Teil über einen anderen Weg (Körper, Erde, defekte Isolation), ist die Summe nicht null: Der RCD schaltet ab.' },
      { t: 'illu', id: 'rcd', cap: 'Summenstromwandler: L und N laufen durch einen Ringkern. Normal heben sich ihre Felder auf.' },
      { t: 'h', text: 'Funktion Schritt für Schritt' },
      { t: 'ol', items: ['Außen- und Neutralleiter laufen **zusammen** durch einen Ringkern (Summenstromwandler).', 'Bei fehlerfreiem Betrieb ist $I_L = I_N$. Die Magnetfelder der beiden Leiter sind gleich groß, aber entgegengesetzt und heben sich im Kern auf. Auf der Sekundärwicklung entsteht keine Spannung.', 'Bei einem Fehler fließt ein Teil über Erde: $I_L > I_N$. Es bleibt ein **Differenzstrom**, im Kern ein Restfeld, in der Sekundärspule eine Spannung.', 'Diese Spannung speist den **Auslöser** (Haltemagnet). Er gibt das Schaltschloss frei, die Kontakte öffnen **alle Leiter** (L und N).'] },
      { t: 'widget', id: 'rcd' },
      { t: 'h', text: 'Kennwerte' },
      { t: 'table', head: ['Größe', 'Bedeutung'], rows: [
        ['IΔn 10 mA', 'sehr empfindlich, besondere Bereiche (Medizin, Labor)'],
        ['IΔn 30 mA', '**Personenschutz** (Zusatzschutz), Steckdosen, Bad, Außenbereich'],
        ['IΔn 100 mA, 300 mA', 'Brand- und Anlagenschutz (300 mA, oft selektiv „S“)'],
        ['Auslösebereich', 'unter 0,5 · IΔn darf er nicht auslösen, spätestens bei 1 · IΔn muss er auslösen'],
        ['Abschaltzeit', 'bei IΔn innerhalb 300 ms, bei 5 · IΔn innerhalb 40 ms'],
        ['Typ S', 'selektiv (zeitverzögert) für vorgeschaltete RCDs']] },
      { t: 'h', text: 'Welcher Typ?' },
      { t: 'table', head: ['Typ', 'erkennt', 'Einsatz (Beispiele)'], rows: [
        ['AC', 'nur sinusförmige Wechselfehlerströme', 'Heute meist überholt, nur reine Wechselstromlasten'],
        ['A', 'sinusförmig **und** pulsierende Gleichfehlerströme', 'Standard in Wohn- und Gewerbebau (Geräte mit Elektronik, Waschmaschinen)'],
        ['F', 'wie A, zusätzlich Mischfrequenzen', 'Geräte mit einphasigem Frequenzumrichter'],
        ['B', 'zusätzlich **glatte Gleichfehlerströme**', 'dreiphasige Frequenzumrichter, Photovoltaik, Wallboxen (oder Typ A mit 6-mA-DC-Erkennung)']] },
      { t: 'warn', title: 'Aktuelle Norm', text: 'Welche Typen zulässig sind, regelt DIN VDE 0100-530 und die Herstellerangabe des Verbrauchers. Ein falscher Typ wird durch Gleichfehlerstrom „blind“ (Vormagnetisierung): Der RCD sieht den Fehler nicht und löst nicht aus.' },
      { t: 'h', text: 'Prüfen und Grenzen' },
      { t: 'list', items: ['**Prüftaste (T):** Sie leitet über einen Widerstand einen Strom **am Wandler vorbei**, ein künstlicher Fehlerstrom. Der RCD muss auslösen. Betätigen in regelmäßigen Abständen (in Anlagen oft halbjährlich, bei ortsveränderlichen RCDs arbeitstäglich).', '**Schutz vor Überstrom bietet der RCD nicht.** Dafür braucht man zusätzlich LS oder Sicherung. Die Kombination heißt **RCBO** (FI/LS).', '**Schutz bei Berührung von L und N gleichzeitig:** Hier fließt kein Differenzstrom (der Strom geht über den Körper von L nach N). Der RCD löst nicht aus!', '**Falsche Verdrahtung:** Wird ein N-Leiter hinter dem RCD mit einem anderen Stromkreis verbunden, löst der RCD „grundlos“ aus (Neutralleiterbrücke).'] },
      { t: 'bsp', title: 'Auslöseüberlegung', task: 'In einem Stromkreis mit RCD 30 mA fließt über einen defekten Heizstab ein Fehlerstrom von 18 mA. Löst der RCD aus?', steps: [r`Untere Grenze: $0{,}5 \cdot 30\,\text{mA} = 15\,\text{mA}$`, r`Obere Grenze: $30\,\text{mA}$`, r`18 mA liegt im Bereich 15 bis 30 mA.`], result: 'Auslösung ist möglich, aber nicht garantiert (Grauzone). Er muss erst bei 30 mA sicher auslösen.' },
      { t: 'danger', title: 'RCD ist kein Freibrief', text: 'Auch mit RCD sind die Sicherheitsregeln einzuhalten. Der RCD kann defekt sein oder bei einem Fehler zu spät schalten. Der Schlag kann trotzdem Muskelverkrampfung und Sturz auslösen.' }
    ]
  });

  L({
    id: 'sicherung', module: 'schutz', title: 'Schmelzsicherung, Motorschutz und Überspannungsschutz', minutes: 14,
    goals: ['Du erklärst die Funktion einer Schmelzsicherung und die Betriebsklassen gG und aM.', 'Du kennst die Farbcodierung der Neozed-Sicherungen.', 'Du unterscheidest Überspannungsschutz Typ 1, 2 und 3.'],
    blocks: [
      { t: 'p', text: 'Eine **Schmelzsicherung** enthält einen dünnen Schmelzleiter in einem Gehäuse mit Quarzsand. Bei zu hohem Strom schmilzt der Leiter, der Lichtbogen wird vom Sand gelöscht. Sie ist **einmalig** (nach dem Auslösen ersetzen) und sehr belastbar im Kurzschluss. Bauformen: Neozed (D01 bis D03), Diazed, NH (Niederspannungs-Hochleistung).' },
      { t: 'illu', id: 'schmelzsicherung', cap: 'Schnitt durch eine Schmelzsicherung.' },
      { t: 'h', text: 'Betriebsklassen' },
      { t: 'table', head: ['Klasse', 'Bedeutung', 'Einsatz'], rows: [
        ['gG', 'Ganzbereichsschutz: Überlast **und** Kurzschluss, für allgemeine Zwecke', 'Leitungsschutz (Kabel, Leitungen)'],
        ['aM', 'Teilbereichsschutz: nur Kurzschluss, **kein** Überlastschutz', 'Motoren (kombiniert mit Überlastrelais)'],
        ['gR / aR', 'flinke Halbleitersicherung', 'Schutz von Leistungselektronik, Umrichtern']] },
      { t: 'h', text: 'Farbcodierung der Neozed-Passeinsätze' },
      { t: 'table', head: ['Nennstrom', 'Farbe'], rows: [['2 A', '@sw:#f2a2b6 rosa'], ['4 A', '@sw:#8a5a2b braun'], ['6 A', '@sw:#2e9d4a grün'], ['10 A', '@sw:#d32f2f rot'], ['16 A', '@sw:#8a8f98 grau'], ['20 A', '@sw:#1976d2 blau'], ['25 A', '@sw:#fbc02d gelb'], ['35 A', '@sw:#1c1c1c schwarz'], ['50 A', '@sw:#ffffff weiß'], ['63 A', '@sw:#b87333 kupfer']] },
      { t: 'bsp', title: 'Beispiel: gG-Sicherung für eine Leitung', task: r`Ein Verbraucher nimmt $I_B = 30\,\text{A}$ auf. Die Leitung kann laut Tabelle $I_Z = 40\,\text{A}$ führen. Reicht eine gG-Sicherung mit 32 A?`, steps: [r`Bedingung 1: $I_B \le I_n \le I_Z$, also $30 \le 32 \le 40$ erfüllt.`, r`Bedingung 2 (Schmelzsicherung): der große Prüfstrom $I_2 = 1{,}6 \cdot I_n = 51{,}2\,\text{A}$ muss kleiner oder gleich $1{,}45 \cdot I_Z = 58\,\text{A}$ sein. Erfüllt.`], result: 'Die 32-A-gG-Sicherung schützt die Leitung vor Überlast. Beim LS ist die zweite Bedingung automatisch erfüllt (I₂ = 1,45 · In).' },
      { t: 'h', text: 'Vergleich LS und Schmelzsicherung' },
      { t: 'table', head: ['', 'LS', 'Schmelzsicherung'], rows: [['Wiedereinschalten', 'ja, per Hebel', 'nein, Ersatz nötig'], ['Auslösegeschwindigkeit bei Kurzschluss', 'sehr schnell', 'sehr schnell, begrenzt Strom stark'], ['Verwechslungsgefahr', 'Typ B/C/D, mehrere Auslösewerte', 'Nennstrom über Farbe/Größe codiert'], ['Typisch', 'Wohnbau, Verteiler', 'Hausanschluss, Industrie, NH']] },
      { t: 'danger', title: 'NH-Sicherungen wechseln', text: 'Nur mit **Griffstück**, Schutzbrille und passender Schutzkleidung, und nur mit der Qualifikation dafür, nie unter Last ziehen. Beim Ziehen kann ein Lichtbogen entstehen. Die Sicherungen werden nach den 5 Sicherheitsregeln freigeschaltet.' },
      { t: 'h', text: 'Überspannungsschutz (SPD)' },
      { t: 'p', text: 'Blitze, Schaltvorgänge und Netzstörungen erzeugen kurze **Überspannungsspitzen** von mehreren kV, die Elektronik zerstören können. Überspannungsschutzgeräte (SPD, Surge Protective Device) leiten solche Spitzen zur Erde ab, indem sie bei Überschreiten einer Grenzspannung niederohmig werden (Varistor, Funkenstrecke).' },
      { t: 'table', head: ['Typ', 'Aufgabe', 'Einbauort'], rows: [['Typ 1', 'Blitzstromableiter, Schutz bei direktem Blitzeinschlag', 'Hausanschluss / Hauptverteilung'], ['Typ 2', 'Überspannungsableiter, Schutz vor Schaltüberspannungen und Restüberspannung', 'Unterverteilung'], ['Typ 3', 'Feinschutz für empfindliche Geräte', 'unmittelbar am Gerät (Steckdose, Steckerleiste)']] },
      { t: 'tipp', title: 'Stufenschutz', text: 'Die Typen werden gestaffelt eingesetzt (Grobschutz → Mittelschutz → Feinschutz) und müssen aufeinander abgestimmt sein (Leitungslänge, Herstellervorgaben).' },
      { t: 'h', text: 'Motorschutz' },
      { t: 'p', text: 'Ein Motor darf kurzzeitig überlastet werden, aber nicht dauerhaft. Dafür gibt es das **thermische Überstromrelais** im Schütz-Kreis oder den **Motorschutzschalter** (kombiniert Überlast- und Kurzschlussschutz, einstellbar auf den Nennstrom des Motors) sowie **PTC-Fühler** in der Wicklung mit Auslösegerät.' }
    ]
  });

  /* ===== versteckte Kompaktlektion für die Seite „Sicherheit“ ===== */
  L({
    id: 'sicherheit-kompakt', module: 'schutz', title: 'Sicherheit kompakt', minutes: 6, hidden: true,
    goals: ['Alles Wichtige zur Sicherheit auf einer Seite.'],
    blocks: [
      { t: 'danger', title: 'Hinweis', text: 'Diese Seite ist eine Gedächtnisstütze. Sie ersetzt weder die Unterweisung im Betrieb noch eine Elektrofachkraft. Bei Zweifel: nicht arbeiten, nachfragen.' },
      { t: 'h', text: 'Die 5 Sicherheitsregeln' },
      { t: 'ol', items: ['Freischalten', 'Gegen Wiedereinschalten sichern', 'Spannungsfreiheit **allpolig** feststellen', 'Erden und Kurzschließen (ab 1 kV zwingend)', 'Benachbarte unter Spannung stehende Teile abdecken oder abschranken'] },
      { t: 'h', text: 'Grenzen auf einen Blick (Richtwerte)' },
      { t: 'table', head: ['Thema', 'Wert'], rows: [
        ['Berührungsspannung', '50 V AC / 120 V DC (25 V AC in landwirtschaftlichen Bereichen)'],
        ['RCD Zusatzschutz', 'IΔn ≤ 30 mA'],
        ['Abschaltzeit TN, Endstromkreis bis 32 A', '0,4 s'],
        ['Abschaltzeit TT, Endstromkreis bis 32 A', '0,2 s'],
        ['Isolationsmessung (230/400 V-Anlage)', '500 V DC, mindestens 1 MΩ'],
        ['Schutzleiterwiderstand Gerät (VDE 0701-0702)', 'bis 5 m Leitung höchstens 0,3 Ω'],
        ['Abstand Freileitung (Baumaschinen)', '1 m bis 1 kV, 3 m bis 110 kV, 4 m bis 220 kV, 5 m darüber/unbekannt']] },
      { t: 'h', text: 'Stromunfall' },
      { t: 'ol', items: ['Selbstschutz: Strom abschalten oder mit isolierendem Gegenstand lösen', 'Notruf **112**', 'Atmung prüfen, ggf. Herz-Lungen-Wiederbelebung (30:2) und Defibrillator (AED)', 'Auch bei leichtem Verlauf zum Arzt (Herzrhythmus)'] },
      { t: 'h', text: 'Brand an elektrischen Anlagen (Richtwerte)' },
      { t: 'table', head: ['Anlage', 'Löschmittel', 'Sicherheitsabstand'], rows: [
        ['bis 1 kV', 'CO₂, Pulver, Wasser (Sprühstrahl bevorzugt)', 'Sprühstrahl 1 m, Vollstrahl 5 m'],
        ['über 1 kV', 'CO₂, Pulver', 'Sprühstrahl 5 m, Vollstrahl 10 m']] },
      { t: 'tipp', text: 'Zuerst, wenn möglich, die Anlage abschalten (NOT-AUS) und die Feuerwehr rufen (112). Die Abstände sind Richtwerte aus DIN VDE 0132, im Betrieb gelten die Brandschutzordnung und die Angaben auf dem Feuerlöscher.' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
