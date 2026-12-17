/* lessons-4.js – Schalten und Steuern, Leitungen und Prüfen, Elektronik, Energienetz */
(function (g) {
  'use strict';
  const EL = g.EL, r = String.raw, L = x => EL.lessons.push(x);

  /* ================= SCHALTEN UND STEUERN ================= */
  L({
    id: 'schaltzeichen', module: 'schalten', title: 'Schaltzeichen und Stromlaufplan lesen', minutes: 12,
    goals: ['Du erkennst die wichtigsten Schaltzeichen.', 'Du liest einen Stromlaufplan in aufgelöster Darstellung.', 'Du kennst die Kennbuchstaben und die Kontaktnummerierung.'],
    blocks: [
      { t: 'p', text: 'Ein **Schaltplan** ist die Sprache der Elektrotechnik. Er besteht aus **Schaltzeichen** (genormten Symbolen), die mit Linien verbunden werden. Du brauchst nur wenige Zeichen, um die meisten Anlagen zu lesen.' },
      { t: 'table', head: ['Zeichen', 'Name', 'Kennbuchstabe (üblich)'], rows: [
        ['@svg:sym_schliesser', 'Schließer (Kontakt schließt bei Betätigung)', 'S, K, Q'],
        ['@svg:sym_oeffner', 'Öffner (Kontakt öffnet bei Betätigung)', 'S, K, Q'],
        ['@svg:sym_taster', 'Taster (federrückgestellt, nur solange gedrückt)', 'S'],
        ['@svg:sym_spule', 'Schützspule / Relaisspule', 'K'],
        ['@svg:sym_sicherung', 'Schmelzsicherung', 'F'],
        ['@svg:sym_motor', 'Drehstrommotor', 'M'],
        ['@svg:sym_lampe', 'Leuchte, Meldeleuchte', 'H (E)'],
        ['@svg:sym_widerstand', 'Widerstand', 'R'],
        ['@svg:sym_kondensator', 'Kondensator', 'C'],
        ['@svg:sym_spuleL', 'Spule, Drossel (Induktivität)', 'L'],
        ['@svg:sym_diode', 'Diode', 'V'],
        ['@svg:sym_led', 'Leuchtdiode (LED)', 'V'],
        ['@svg:sym_trafo', 'Transformator', 'T'],
        ['@svg:sym_erde', 'Erde / Schutzleiter', 'PE']] },
      { t: 'tipp', title: 'Kennbuchstaben', text: 'Die Kennbuchstaben stammen aus der Normenreihe DIN EN 61346 / 81346. Dein Betrieb kann eigene Regeln haben, schau in die Betriebsunterlagen.' },
      { t: 'bsp', title: 'Beispiel: einen Plan lesen', task: 'Im Plan steht: Taster S2 (Schließer) in Reihe mit Spule K1, die an A1/A2 liegt. Parallel zu S2 liegt der Kontakt 13-14 von K1. Was passiert, wenn du S2 drückst und wieder loslässt?', steps: ['Ruhezustand: S2 offen, 13-14 offen, die Spule ist stromlos.', 'S2 gedrückt: Strom fließt durch K1, das Schütz zieht an.', 'Dadurch schließt der Schließer 13-14 von K1 (gleiches Kennzeichen K1).', 'S2 losgelassen: Der Strom fließt über 13-14 weiter, K1 bleibt angezogen.'], result: 'Das ist eine Selbsthaltung. Zum Abschalten braucht man zusätzlich einen Öffner in der Zuleitung.' },
      { t: 'h', text: 'Aufgelöste Darstellung' },
      { t: 'p', text: 'In der **aufgelösten Darstellung** zeichnet man Hauptstromkreis (Motor, Leistungskontakte) und Steuerstromkreis (Taster, Spule, Hilfskontakte) getrennt. Zusammengehörige Teile erkennst du am **Betriebsmittelkennzeichen**: K1 an der Spule und K1 an den Kontakten gehören zum selben Schütz.' },
      { t: 'h', text: 'Kontaktnummerierung' },
      { t: 'table', head: ['Teil', 'Anschlussnummern'], rows: [['Spule', 'A1 und A2'], ['Hauptkontakte (Leistung)', '1-2, 3-4, 5-6 (Schließer)'], ['Hilfskontakt Schließer', 'x3-x4 (z. B. 13-14, 23-24)'], ['Hilfskontakt Öffner', 'x1-x2 (z. B. 21-22, 31-32)']] },
      { t: 'merke', text: 'Die **erste Ziffer** (Ordnungsziffer) nummeriert die Kontakte durch, die **zweite Ziffer** (Funktionsziffer) sagt, was er ist: 1-2 Öffner, 3-4 Schließer. Bei Schützen 13-14 = erster Hilfsschließer.' },
      { t: 'h', text: 'Ruhezustand' },
      { t: 'p', text: 'Kontakte werden immer im **stromlosen, unbetätigten Zustand** gezeichnet. Ein Schließer ist dort offen, ein Öffner geschlossen. Das ist wichtig beim Lesen: Du musst dir vorstellen, wie sich alles beim Drücken des Tasters ändert.' }
    ]
  });

  L({
    id: 'installation', module: 'schalten', title: 'Installationsschaltungen und Leiterfarben', minutes: 12,
    goals: ['Du kennst die Leiterfarben nach Norm.', 'Du erklärst Aus-, Wechsel- und Kreuzschaltung.'],
    blocks: [
      { t: 'h', text: 'Leiterfarben (Kennzeichnung)' },
      { t: 'table', head: ['Leiter', 'Farbe'], rows: [['L1', '@sw:#8a5a2b braun'], ['L2', '@sw:#1c1c1c schwarz'], ['L3', '@sw:#8a8f98 grau'], ['N', '@sw:#1976d2 hellblau'], ['PE', 'grün-gelb']] },
      { t: 'danger', title: 'Grün-gelb ist nur PE', text: 'Die Farbe grün-gelb ist ausschließlich dem **Schutzleiter** vorbehalten. Blau ist dem Neutralleiter vorbehalten. Wer einen blauen oder grün-gelben Leiter zweckentfremdet, muss ihn an den Enden eindeutig umkennzeichnen. Das ist eine Ausnahme, keine Regel.' },
      { t: 'h', text: 'Ausschaltung' },
      { t: 'p', text: 'Ein Schalter unterbricht den **Außenleiter** (nicht N!) zur Lampe. Wenn der Schalter aus ist, ist die Lampe **spannungsfrei** (nicht unter Phase). Das ist wichtig beim Lampenwechsel.' },
      { t: 'h', text: 'Wechselschaltung' },
      { t: 'illu', id: 'wechselschaltung', cap: 'Wechselschaltung: Eine Lampe von zwei Stellen aus schalten.' },
      { t: 'p', text: 'Zwei **Wechselschalter** sind durch **zwei Korrespondierende** verbunden. Jede Betätigung eines der Schalter ändert den Stromweg und damit den Zustand der Lampe. Der Außenleiter L geht an den Mittelkontakt von S1, die Lampe hängt am Mittelkontakt von S2.' },
      { t: 'bsp', title: 'Beispiel: Stromweg verfolgen', task: 'Im Bild oben steht S1 oben, S2 unten. Die Lampe ist aus. Du betätigst S2. Warum geht sie an?', steps: ['Ausgangslage: S1 verbindet den Außenleiter mit der oberen Korrespondierenden, S2 hängt an der unteren. Der Weg ist unterbrochen.', 'S2 wird umgelegt: Er verbindet jetzt die obere Korrespondierende mit der Lampe.', 'Der Strom fließt: Außenleiter, S1, obere Korrespondierende, S2, Lampe, Neutralleiter.'], result: 'Lampe an. Betätigst du S1 (oder S2) erneut, wechselt der Zustand wieder. Das ist die Wechselschaltung.' },
      { t: 'h', text: 'Kreuzschaltung' },
      { t: 'p', text: 'Sollen mehr als zwei Stellen schalten (Flur mit drei Türen), kommen zwischen die beiden Wechselschalter ein oder mehrere **Kreuzschalter**. Sie vertauschen die beiden Korrespondierenden.' },
      { t: 'h', text: 'Weitere Schaltungen' },
      { t: 'list', items: ['**Serienschaltung:** Ein Doppelschalter schaltet zwei Lampen oder Lampengruppen getrennt.', '**Stromstoßschalter (Relais):** Ein kurzer Impuls schaltet um. Beliebig viele Taster parallel, spart Kreuzschalter bei vielen Stellen.', '**Dimmer, Bewegungsmelder:** elektronische Schalter, brauchen oft einen Neutralleiter.'] },
      { t: 'tipp', title: 'Praxistipp', text: 'Bei jedem Schalter: Außenleiter **schalten**, Neutralleiter **durchverbinden**. Nie den Schutzleiter schalten oder unterbrechen.' }
    ]
  });

  L({
    id: 'schuetz', module: 'schalten', title: 'Schütz, Selbsthaltung und Motorsteuerung', minutes: 20,
    goals: ['Du erklärst die Funktion eines Schützes.', 'Du liest die Selbsthaltung im Stromlaufplan.', 'Du erklärst Verriegelung und Not-Aus.'],
    blocks: [
      { t: 'p', text: 'Ein **Schütz** ist ein Schalter, der **elektrisch** betätigt wird. Er schaltet große Ströme (Motor) mit einem kleinen Steuerstrom (Taster, SPS). Eine Spule zieht einen Anker an, der die Kontakte schließt.' },
      { t: 'illu', id: 'schuetz', cap: 'Schütz im Stromlaufplan: Spule K1, Hauptkontakte, Hilfskontakt 13-14.' },
      { t: 'list', items: ['**Hauptkontakte (1-2, 3-4, 5-6):** tragen den Motorstrom, stark ausgeführt mit Löschkammern.', '**Hilfskontakte (13-14, 21-22 …):** schalten nur Steuerstrom (Meldeleuchten, Verriegelungen, SPS-Eingänge).', '**Spule A1/A2:** Spulenspannung beachten (24 V DC, 230 V AC …). Falsche Spannung = Spule verbrennt oder zieht nicht an.', '**Gebrauchskategorie:** AC-1 für ohmsche Lasten, AC-3 für Käfigläufer im Normalbetrieb, AC-4 für Tippen/Reversieren.'] },
      { t: 'h', text: 'Selbsthaltung' },
      { t: 'illu', id: 'selbsthaltung', cap: 'Selbsthaltung: Der Hilfskontakt 13-14 überbrückt den Ein-Taster.' },
      { t: 'ol', items: ['EIN-Taster S2 (Schließer) drücken: Strom fließt durch die Spule K1, das Schütz zieht an.', 'Der Hilfskontakt 13-14 von K1 schließt, er liegt **parallel zu S2**.', 'Taster loslassen: Der Strom fließt jetzt über 13-14 weiter. Das Schütz „hält sich selbst“.', 'AUS-Taster S1 (Öffner) drücken: Der Stromkreis wird unterbrochen, K1 fällt ab, 13-14 öffnet. Die Selbsthaltung ist gelöst.'] },
      { t: 'merke', title: 'Warum der AUS-Taster ein Öffner ist', text: 'Bei Drahtbruch oder Wackelkontakt im Steuerkreis fällt das Schütz ab (**Ruhestromprinzip**). Mit einem Schließer als AUS-Taster würde ein Drahtbruch die Anlage nicht mehr abschalten lassen. Für Sicherheitsfunktionen (Not-Aus) gilt deshalb immer: Öffner.' },
      { t: 'bsp', title: 'Beispiel: Drahtbruch', task: 'Im AUS-Taster-Zweig bricht ein Draht. Was passiert, wenn der AUS-Taster ein Öffner ist? Und wenn er ein Schließer wäre?', steps: ['Öffner als AUS-Taster: Im Ruhezustand ist er geschlossen und der Strom fließt. Bricht der Draht, wird der Stromkreis unterbrochen. Das Schütz fällt ab, die Anlage schaltet ab (sicherer Zustand).', 'Schließer als AUS-Taster (falsch): Im Ruhezustand wäre er offen. Ein Drahtbruch würde nichts ändern, die Anlage ließe sich aber nicht mehr abschalten.'], result: 'Ruhestromprinzip: Ein Fehler führt zum sicheren Zustand.' },
      { t: 'h', text: 'Überlastschutz im Motorkreis' },
      { t: 'p', text: 'Im Hauptstromkreis sitzen: **Sicherung/LS** (Kurzschluss), **Schütz** (Schalten), **thermisches Überstromrelais** (Überlast, eingestellt auf Motornennstrom). Das Überstromrelais hat einen Öffnerkontakt (95-96) im Steuerstromkreis, der bei Auslösung die Spule stromlos macht. Alternativ übernimmt ein **Motorschutzschalter** beides.' },
      { t: 'h', text: 'Wendeschaltung mit Verriegelung' },
      { t: 'p', text: 'Zum Umkehren der Drehrichtung brauchen wir zwei Schütze (K1 rechts, K2 links), die zwei Außenleiter vertauschen. **Wenn beide gleichzeitig anziehen, entsteht ein Kurzschluss** zwischen L1 und L3. Deshalb: **elektrische Verriegelung:** In die Spulenleitung von K1 kommt ein **Öffner** von K2, und umgekehrt. Zusätzlich oft eine mechanische Verriegelung am Schütz.' },
      { t: 'warn', title: 'Not-Aus', text: 'Not-Aus-Taster haben **Öffnerkontakte**, rastend, rot auf gelbem Grund. Sie trennen den Steuerstromkreis oder besser die Hauptstromversorgung. Not-Aus ist **kein** Ersatz für Freischalten nach den 5 Sicherheitsregeln.' }
    ]
  });

  L({
    id: 'digital', module: 'schalten', title: 'Digitaltechnik: Binärzahlen und Logikgatter', minutes: 14,
    goals: ['Du wandelst Dezimal-, Binär- und Hexadezimalzahlen um.', 'Du kennst UND, ODER, NICHT, XOR und ihre Wahrheitstabellen.'],
    blocks: [
      { t: 'p', text: 'Digitale Schaltungen kennen nur zwei Zustände: **0** (aus, niedrig) und **1** (ein, hoch). Ein solches Zeichen heißt **Bit**. 8 Bit = 1 **Byte**. In der Steuerungstechnik ist das ein Eingang oder Ausgang: Taster gedrückt (1) oder nicht (0), Schütz an oder aus.' },
      { t: 'h', text: 'Binärzahlen' },
      { t: 'p', text: r`Jede Stelle hat die Wertigkeit einer Zweierpotenz: von rechts $2^0 = 1$, $2^1 = 2$, $2^2 = 4$, $2^3 = 8$, … Mit **n Bit** gibt es $2^n$ verschiedene Zustände, also die Zahlen 0 bis $2^n - 1$.` },
      { t: 'bsp', title: 'Umrechnen', task: 'Wandle 1101 (binär) in Dezimal und Hexadezimal um.', steps: [r`$1101_2 = 1\cdot8 + 1\cdot4 + 0\cdot2 + 1\cdot1 = 13$`, r`Hexadezimal fasst 4 Bit zu einer Ziffer zusammen: 1101 = D (die Ziffern 10 bis 15 heißen A bis F).`], result: r`$1101_2 = 13_{10} = \text{D}_{16}$` },
      { t: 'calc', id: 'zustaende' },
      { t: 'table', head: ['Bits', 'Zustände', 'Anwendung'], rows: [['4', '16', 'eine Hexadezimalziffer'], ['8', '256', 'Byte, Analog-Eingang einfach'], ['10', '1024', 'typische Auflösung eines A/D-Wandlers'], ['12', '4096', 'genauere Messung'], ['16', '65 536', 'Wort (WORD) in der SPS']] },
      { t: 'h', text: 'Logikgatter' },
      { t: 'table', head: ['A', 'B', 'UND (A·B)', 'ODER (A+B)', 'XOR (verschieden)', 'NAND', 'NOR'], rows: [['0', '0', '0', '0', '0', '1', '1'], ['0', '1', '0', '1', '1', '1', '0'], ['1', '0', '0', '1', '1', '1', '0'], ['1', '1', '1', '1', '0', '0', '0']] },
      { t: 'list', items: ['**UND:** Ausgang 1 nur, wenn **alle** Eingänge 1 sind (Reihenschaltung von Schließern).', '**ODER:** Ausgang 1, wenn **mindestens ein** Eingang 1 ist (Parallelschaltung von Schließern).', '**NICHT:** invertiert (Öffner statt Schließer).', '**XOR:** 1, wenn die Eingänge verschieden sind (Wechselschaltung).'] },
      { t: 'tipp', title: 'Von der Schaltung zur Logik', text: 'Jede Kontaktschaltung ist eine Logikfunktion: Schließer in Reihe = UND, Schließer parallel = ODER, Öffner = NICHT. Die Selbsthaltung heißt dann: K1 = (S2 ODER K1) UND (NICHT S1).' }
    ]
  });

  L({
    id: 'sps', module: 'schalten', title: 'SPS: speicherprogrammierbare Steuerung', minutes: 16,
    goals: ['Du erklärst den Aufbau und den zyklischen Ablauf einer SPS.', 'Du übersetzt eine Schützschaltung in ein SPS-Programm.', 'Du rechnest analoge Signale (4–20 mA) um.'],
    blocks: [
      { t: 'p', text: 'Statt Schütze und Relais fest zu verdrahten (**VPS**, verbindungsprogrammiert), steuert eine **SPS** die Anlage per **Programm**. Änderung = Programm ändern statt neu verdrahten. Das ist flexibel, übersichtlich und bei komplexen Aufgaben günstiger.' },
      { t: 'h', text: 'Aufbau' },
      { t: 'list', items: ['**Netzteil** (meist 24 V DC)', '**CPU:** verarbeitet das Programm', '**Eingänge (E):** Sensoren, Taster, Initiatoren', '**Ausgänge (A):** Schützspulen, Magnetventile, Meldeleuchten', '**Speicher:** Programm, Merker (M), Zeiten, Zähler'] },
      { t: 'h', text: 'Zyklus' },
      { t: 'ol', items: ['**Eingänge einlesen** und im Prozessabbild speichern', '**Programm abarbeiten** von oben nach unten', '**Ausgänge schreiben** aus dem Prozessabbild', 'Von vorn (typisch in wenigen Millisekunden)'] },
      { t: 'h', text: 'Programmiersprachen nach IEC 61131-3' },
      { t: 'table', head: ['Sprache', 'Kürzel', 'Idee'], rows: [['Kontaktplan', 'KOP (LD)', 'wie ein Stromlaufplan, gut für Einsteiger'], ['Funktionsplan', 'FUP (FBD)', 'Logikgatter-Bausteine'], ['Strukturierter Text', 'ST', 'Textsprache wie Pascal'], ['Anweisungsliste', 'AWL (IL)', 'maschinennah, veraltet'], ['Ablaufsprache', 'AS (SFC)', 'Schrittketten für Abläufe']] },
      { t: 'h', text: 'Beispiel: Selbsthaltung' },
      { t: 'html', html: '<pre><code>// Strukturierter Text (ST)\nMotor := (Start OR Motor) AND Stopp;\n// Start = Schließer-Taster (E0.0), Stopp = Öffner-Taster (E0.1), Motor = Ausgang (A0.0)</code></pre>' },
      { t: 'p', text: 'Das ist dieselbe Logik wie im Stromlaufplan: Die Selbsthaltung wird durch den Ausgang selbst hergestellt. Der Stopp-Taster wird als **Öffner** angeschlossen und liefert im Normalzustand eine 1. Fällt der Draht ab, wird er 0, der Motor schaltet ab.' },
      { t: 'h', text: 'Sensoren' },
      { t: 'list', items: ['**PNP:** schaltet +24 V auf den Eingang (üblich in Europa). **NPN:** schaltet 0 V.', '**Öffner/Schließer-Sensoren:** Wie bei Tastern. Wählt man den Öffner, erkennt die SPS einen Drahtbruch als „Betätigung“.', '**Analoge Signale:** 0 bis 10 V oder 4 bis 20 mA. Bei 4–20 mA ist **4 mA der Nullpunkt**. Bei 0 mA liegt ein Fehler vor (Drahtbruch erkennbar).'] },
      { t: 'bsp', title: 'Drucksensor 4–20 mA', task: 'Ein Drucksensor misst 0 bis 10 bar und liefert 4 bis 20 mA. Es fließen 12 mA.', steps: [r`Spanne: 20 − 4 = 16 mA für 10 bar`, r`$p = \frac{12\,\text{mA} - 4\,\text{mA}}{16\,\text{mA}} \cdot 10\,\text{bar} = 0{,}5 \cdot 10\,\text{bar}$`], result: r`$p = 5\,\text{bar}$` },
      { t: 'calc', id: 'analog-420' }
    ]
  });

  /* ================= LEITUNGEN UND PRÜFEN ================= */
  L({
    id: 'leitungen', module: 'leitungen', title: 'Leitungen, Querschnitt und Spannungsfall', minutes: 18,
    goals: ['Du liest Leitungsbezeichnungen wie NYM-J 5G2,5.', 'Du wählst den Querschnitt nach Belastung und Spannungsfall.', 'Du rechnest den Spannungsfall.'],
    blocks: [
      { t: 'h', text: 'Die Bezeichnung lesen' },
      { t: 'table', head: ['Kürzel', 'Bedeutung'], rows: [
        ['NYM-J 3G1,5', 'N = genormt (VDE), Y = PVC-Isolierung, M = Mantelleitung, J = mit grün-gelbem Leiter, 3G = drei Adern **mit** Schutzleiter, 1,5 mm² (Feuchtraum-Installation)'],
        ['NYY-O 4x16', 'PVC-Isolierung und PVC-Mantel, Erdkabel, O = ohne grün-gelbe Ader, 4 Adern, 16 mm²'],
        ['H07V-K 2,5', 'H = harmonisiert, 07 = 450/750 V, V = PVC, K = feindrähtig: Aderleitung in Schaltschränken (einadrig)'],
        ['H07RN-F 3G1,5', 'R = Gummi, N = Chloropren-Mantel, F = feindrähtig: robuste Anschlussleitung für Baustelle und Werkstatt'],
        ['3G1,5 und 3x1,5', 'G = mit grün-gelber Ader, x = ohne (J bzw. O im Kürzel)']] },
      { t: 'h', text: 'Querschnitte' },
      { t: 'p', text: 'Genormte Querschnitte (mm²): 1,5 · 2,5 · 4 · 6 · 10 · 16 · 25 · 35 · 50 · 70 · 95 · 120 · 150 · 185 · 240. Der Querschnitt bestimmt: **Strombelastbarkeit** (Erwärmung), **Spannungsfall** (Verluste), **Kurzschlussfestigkeit**.' },
      { t: 'h', text: 'Strombelastbarkeit' },
      { t: 'p', text: 'Wie viel Strom eine Leitung dauerhaft tragen darf, hängt von **Querschnitt, Verlegeart** (in der Wand gedämmt, auf der Wand, im Kabelkanal, im Erdreich), **Häufung** mehrerer Leitungen und der **Umgebungstemperatur** ab. Die Werte stehen im Tabellenbuch (DIN VDE 0298-4 bzw. DIN VDE 0100-520). Wir geben hier bewusst keine Tabelle: Immer das aktuelle Tabellenbuch benutzen.' },
      { t: 'warn', title: 'Reduktionsfaktoren', text: 'Mehrere Leitungen nebeneinander oder hohe Umgebungstemperatur verringern die zulässige Belastung. Nimm die Tabellenwerte mit den Faktoren für Häufung und Temperatur mal $I_Z$.' },
      { t: 'h', text: 'Spannungsfall' },
      { t: 'p', text: 'Auf der Leitung fällt wegen ihres Widerstands Spannung ab. Am Ende kommt weniger an. Als Richtwert gilt meist **höchstens 3 %** (die Norm erlaubt je nach Anwendung bis etwa 4 %). Zu viel Spannungsfall: Motoren laufen schlecht an, Lampen sind dunkler, Geräte schalten ab.' },
      { t: 'formel', tex: r`\Delta U = \frac{2 \cdot l \cdot I \cdot \cos\varphi}{\kappa \cdot A}\quad(\text{Wechselstrom})\qquad \Delta U = \frac{\sqrt{3} \cdot l \cdot I \cdot \cos\varphi}{\kappa \cdot A}\quad(\text{Drehstrom})`, vars: [[r`l`, 'einfache Leitungslänge in m'], [r`I`, 'Betriebsstrom in A'], [r`\kappa`, 'Leitfähigkeit, Kupfer 56, Aluminium 36'], [r`A`, 'Querschnitt in mm²']], note: 'Bei Drehstrom ist √3 statt 2 einzusetzen, weil sich die Ströme der Außenleiter teilweise aufheben. Prozentual: ΔU / U · 100 %.' },
      { t: 'bsp', title: 'Zu dünn oder gerade richtig?', task: 'Eine Kupferleitung (2,5 mm²) ist 40 m lang und versorgt einen Verbraucher mit 16 A (cos φ = 1) an 230 V. Wie groß ist der Spannungsfall? Wie sieht es mit 4 mm² aus?', steps: [r`2,5 mm²: $\Delta U = \frac{2 \cdot 40 \cdot 16 \cdot 1}{56 \cdot 2{,}5} = \frac{1280}{140} = 9{,}14\,\text{V}$, also $3{,}98\,\%$ (zu viel)`, r`4 mm²: $\Delta U = \frac{1280}{56 \cdot 4} = 5{,}71\,\text{V}$, also $2{,}48\,\%$ (passt)`], result: 'Obwohl 2,5 mm² für 16 A bei guter Verlegung thermisch reichen kann, wird wegen der Länge 4 mm² nötig.' },
      { t: 'widget', id: 'spannungsfall' },
      { t: 'calc', id: 'du-1ph' }
    ]
  });

  L({
    id: 'messen', module: 'leitungen', title: 'Messen: Multimeter, Oszilloskop, Messfehler', minutes: 16,
    goals: ['Du wählst Messart und Messkategorie richtig.', 'Du erweiterst Messbereiche mit Vorwiderstand und Shunt.', 'Du liest ein Oszilloskopbild.'],
    blocks: [
      { t: 'h', text: 'Multimeter richtig einsetzen' },
      { t: 'table', head: ['Messung', 'Anschluss', 'Wichtig'], rows: [
        ['Spannung', '**parallel** zum Verbraucher', 'Gerät hat hohen Innenwiderstand'],
        ['Strom', '**in Reihe** (Stromkreis auftrennen) oder mit Stromzange', 'Gerät hat kleinen Innenwiderstand. Nie parallel zur Spannungsquelle (Kurzschluss!)'],
        ['Widerstand', 'nur an **spannungsfreien** Bauteilen', 'Parallele Wege verfälschen die Messung'],
        ['Durchgang', 'spannungsfrei', 'Signalton bei niedrigem Widerstand']] },
      { t: 'h', text: 'Messkategorien (CAT)' },
      { t: 'p', text: 'Die Kategorie gibt an, in welchem Teil der Anlage das Messgerät sicher benutzt werden darf, je höher die Kategorie, desto näher an der Einspeisung und desto größer die möglichen Kurzschlussströme und Spannungsspitzen.' },
      { t: 'table', head: ['Kategorie', 'Bereich'], rows: [['CAT II', 'Steckdosen, Geräte (hinter Steckdose)'], ['CAT III', 'Gebäudeinstallation, Verteiler, fest installierte Verbraucher'], ['CAT IV', 'Einspeisung, Hausanschluss, Zähler, Freileitung']] },
      { t: 'danger', title: 'Falsche Messart = Lichtbogen', text: 'Stromeingang (Ampere) an eine Netzspannung gelegt ist ein Kurzschluss: Das Gerät kann explodieren. Vor dem Messen: Messart, Messbereich, Buchsen und Kategorie prüfen.' },
      { t: 'h', text: 'Messbereich erweitern' },
      { t: 'p', text: 'Ein Messwerk hat einen kleinen Messbereich. Mit einem **Vorwiderstand in Reihe** misst es größere Spannungen, mit einem **Nebenwiderstand (Shunt) parallel** größere Ströme.' },
      { t: 'bsp', title: 'Spannung erweitern', task: 'Ein Messwerk (1 V Endausschlag, Innenwiderstand 1 kΩ) soll bis 10 V messen.', steps: [r`Faktor $n = 10$. Der Vorwiderstand muss 9 V verkraften, also: $R_V = R_i \cdot (n - 1) = 1\,\text{k}\Omega \cdot 9$`], result: r`$R_V = 9\,\text{k}\Omega$` },
      { t: 'bsp', title: 'Strom erweitern', task: 'Ein Messwerk (1 mA Endausschlag, Innenwiderstand 100 Ω) soll bis 100 mA messen.', steps: [r`Faktor $n = 100$. Der Shunt muss 99 mA aufnehmen: $R_N = \frac{R_i}{n - 1} = \frac{100}{99}\,\Omega$`], result: r`$R_N \approx 1{,}01\,\Omega$` },
      { t: 'calc', id: 'mess-rv' },
      { t: 'h', text: 'Messfehler' },
      { t: 'formel', tex: r`F = \frac{\text{Messwert} - \text{wahrer Wert}}{\text{wahrer Wert}} \cdot 100\,\%`, note: 'Absoluter Fehler = Messwert − wahrer Wert. Relativer Fehler = Fehler / wahrer Wert (in %). Kleine Messwerte nahe am Messbereichsende genauer messen: In der unteren Skala ist der relative Fehler größer.' },
      { t: 'calc', id: 'mess-fehler' },
      { t: 'h', text: 'Oszilloskop' },
      { t: 'p', text: 'Das Oszilloskop zeichnet eine Spannung über der Zeit: **senkrecht** die Spannung (Volt je Kästchen), **waagerecht** die Zeit (Zeit je Kästchen). Damit liest du Scheitelwert, Periodendauer und Frequenz direkt ab.' },
      { t: 'bsp', title: 'Frequenz ablesen', task: 'Eine Periode nimmt 4 Kästchen ein, die Zeitbasis steht auf 5 ms/Div.', steps: [r`$T = 4 \cdot 5\,\text{ms} = 20\,\text{ms}$`, r`$f = \frac{1}{T} = \frac{1}{0{,}02\,\text{s}}$`], result: r`$f = 50\,\text{Hz}$` },
      { t: 'tipp', title: 'Tastkopf', text: 'Ein Tastkopf mit 10:1 teilt das Signal durch 10. Das Oszilloskop muss dazu auf 10:1 eingestellt sein (oder du rechnest mal 10). Masse nie an eine Netzphase legen: Sie ist über das Gerät geerdet.' }
    ]
  });

  L({
    id: 'pruefen', module: 'leitungen', title: 'Prüfen elektrischer Anlagen und Geräte', minutes: 18,
    goals: ['Du kennst die Prüfschritte Besichtigen, Erproben, Messen.', 'Du nennst Mess- und Grenzwerte (Richtwerte) für Schutzleiter und Isolation.', 'Du erklärst den Unterschied zwischen DIN VDE 0100-600 und DIN VDE 0701-0702.'],
    blocks: [
      { t: 'p', text: 'Elektrische Anlagen und Geräte werden **vor der ersten Inbetriebnahme** und danach **regelmäßig** geprüft. Die Prüfung stellt sicher, dass Schutzmaßnahmen wirken. Die Ergebnisse werden protokolliert.' },
      { t: 'table', head: ['Norm', 'Gegenstand', 'Wann'], rows: [['DIN VDE 0100-600', 'ortsfeste Anlagen (Installation)', 'Erstprüfung vor Inbetriebnahme, nach Änderung'], ['DIN VDE 0105-100', 'Betrieb und Wiederholungsprüfung von Anlagen', 'regelmäßig'], ['DIN VDE 0701-0702', 'Elektrogeräte nach Instandsetzung (0701) und **wiederkehrend** (0702)', 'nach Reparatur und in Fristen'], ['DGUV Vorschrift 3', 'Pflichten des Unternehmers: Prüffristen', 'Unfallverhütung']] },
      { t: 'illu', id: 'pruefablauf', cap: 'Der Ablauf einer Prüfung.' },
      { t: 'h', text: 'Drei Schritte: Besichtigen, Erproben, Messen' },
      { t: 'ol', items: ['**Besichtigen:** Sicht prüfen (Gehäuse, Leitungen, Stecker, Kennzeichnung, Vollständigkeit). Ohne Messgerät!', '**Erproben:** Funktion prüfen (RCD-Prüftaste, Schalter, Sicherheitseinrichtungen, Drehfeld).', '**Messen:** Schutzleiterwiderstand, Isolationswiderstand, Ableitströme, Schleifenimpedanz, RCD-Auslösung.'] },
      { t: 'h', text: 'Messungen und Grenzwerte (Richtwerte)' },
      { t: 'table', head: ['Messung', 'Messgröße', 'Grenzwert (Richtwert)'], rows: [
        ['Schutzleiter-Durchgang (Gerät, 0701-0702)', 'Widerstand PE bis zum Gehäuse', 'höchstens 0,3 Ω bei Leitungen bis 5 m (je weitere 7,5 m + 0,1 Ω, max. 1 Ω)'],
        ['Isolationswiderstand Installation', 'Prüfspannung 500 V DC bei Nennspannung 230/400 V', 'mindestens 1 MΩ'],
        ['Isolationswiderstand SELV/PELV', 'Prüfspannung 250 V DC', 'mindestens 0,5 MΩ'],
        ['Isolationswiderstand Gerät, Schutzklasse I', 'Prüfspannung 500 V', 'mindestens 1 MΩ'],
        ['Isolationswiderstand Gerät, Schutzklasse II', 'Prüfspannung 500 V', 'mindestens 2 MΩ'],
        ['Schleifenimpedanz', 'Z_s', 'so klein, dass die Schutzeinrichtung rechtzeitig auslöst (Z_s · I_a ≤ U₀)'],
        ['RCD', 'Auslösestrom und -zeit', 'Auslösung zwischen 0,5 und 1 · IΔn, ≤ 300 ms bei IΔn']] },
      { t: 'warn', title: 'Richtwerte', text: 'Die Grenzwerte hängen von der Ausgabe der Norm ab (z. B. Heizgeräte, hohe Leistung). Für die Prüfung gelten die Werte in der jeweils aktuellen DIN VDE 0100-600 bzw. 0701-0702 und dem Prüfgerät.' },
      { t: 'h', text: 'Prüffristen (Richtwerte nach DGUV Vorschrift 3)' },
      { t: 'table', head: ['Prüfgegenstand', 'Richtwert'], rows: [['ortsfeste Anlagen und Betriebsmittel', 'alle 4 Jahre'], ['RCD in ortsfesten Anlagen: Prüftaste', 'alle 6 Monate'], ['ortsveränderliche Geräte im Büro', 'alle 2 Jahre (Fehlerquote < 2 %)'], ['ortsveränderliche Geräte in Werkstatt und Industrie', 'Richtwert 6 Monate, bei geringer Fehlerquote bis 1 Jahr'], ['ortsveränderliche Geräte auf Baustellen', 'meist alle 3 Monate']] },
      { t: 'tipp', title: 'Wer legt die Fristen fest?', text: 'Die Fristen legt der Betreiber nach einer **Gefährdungsbeurteilung** fest. Die Tabelle gibt übliche Werte (Fehlerquote beachten). Die Prüfung führt eine Elektrofachkraft durch.' },
      { t: 'bsp', title: 'Isolationsmessung: Beispiel', task: 'Ein Stromkreis wird mit 500 V DC gemessen. Das Gerät zeigt 12 MΩ.', steps: [r`Mindestwert 1 MΩ, gemessen 12 MΩ`, r`Der Isolationsstrom bei 500 V wäre nur $I = 500\,\text{V} / 12\,\text{M}\Omega \approx 42\,\mu\text{A}$`], result: 'Die Isolation ist in Ordnung (Messwert deutlich über dem Grenzwert).' },
      { t: 'danger', title: 'Vor jeder Messung', text: 'Isolationsmessung nur an **spannungsfreien** Anlagen (Sicherheitsregeln 1 bis 3). Empfindliche Elektronik (Dimmer, Netzteile) vorher abklemmen. Nach der Messung entladen sich Kapazitäten: erst warten, dann berühren.' }
    ]
  });

  /* ================= ELEKTRONIK ================= */
  L({
    id: 'halbleiter', module: 'elektronik', title: 'Halbleiter, Dioden und Gleichrichter', minutes: 16,
    goals: ['Du erklärst Halbleiter und pn-Übergang.', 'Du kennst Durchlass- und Sperrrichtung der Diode.', 'Du berechnest einen LED-Vorwiderstand.'],
    blocks: [
      { t: 'p', text: '**Halbleiter** (Silizium) leiten schlechter als Metalle, aber besser als Isolatoren. Durch gezieltes **Dotieren** (Fremdatome) macht man sie leitfähig: **n-Typ** mit Elektronenüberschuss, **p-Typ** mit Elektronenmangel („Löcher“). Treffen n- und p-Gebiet aufeinander, entsteht ein **pn-Übergang**: die Diode.' },
      { t: 'h', text: 'Die Diode' },
      { t: 'list', items: ['**Durchlassrichtung** (Plus an Anode, Minus an Kathode): Strom fließt, sobald die **Schleusenspannung** erreicht ist (Silizium etwa 0,7 V).', '**Sperrrichtung:** Es fließt praktisch kein Strom, bis die Sperrspannung überschritten wird.', 'Der Strich im Schaltzeichen zeigt die **Kathode**; der Pfeil zeigt die Durchlassrichtung.'] },
      { t: 'table', head: ['Bauteil', 'Funktion', 'Schleusenspannung (Richtwert)'], rows: [['Siliziumdiode', 'Gleichrichten, Schutz', '≈ 0,7 V'], ['Schottky-Diode', 'schnell, geringer Spannungsabfall', '≈ 0,3 V'], ['LED', 'Licht, Anzeige', 'rot ≈ 2 V, grün ≈ 2,2 V, blau/weiß ≈ 3 V'], ['Z-Diode', 'Spannung stabilisieren (in Sperrrichtung)', 'Z-Spannung z. B. 5,1 V']] },
      { t: 'h', text: 'LED mit Vorwiderstand' },
      { t: 'formel', tex: r`R_V = \frac{U - U_F}{I_F}`, vars: [[r`U`, 'Betriebsspannung'], [r`U_F`, 'Durchlassspannung der LED'], [r`I_F`, 'Durchlassstrom (z. B. 20 mA)']], note: 'Eine LED darf nie ohne Strombegrenzung betrieben werden: Ihr Strom steigt bei kleiner Spannungsänderung enorm an.' },
      { t: 'bsp', title: 'LED an 24 V', task: 'Eine rote LED (UF = 2 V) soll mit 20 mA an 24 V leuchten.', steps: [r`$R_V = \frac{24\,\text{V} - 2\,\text{V}}{0{,}02\,\text{A}} = 1100\,\Omega$`, r`Nächster Normwert (E12) darüber: 1,2 kΩ`, r`Leistung im Widerstand: $P = 22\,\text{V} \cdot 0{,}02\,\text{A} = 0{,}44\,\text{W}$, also mindestens einen 0,5-W-Widerstand wählen (besser 1 W).`], result: r`$R_V = 1{,}1\,\text{k}\Omega$, gewählt 1,2 kΩ` },
      { t: 'calc', id: 'led-r' },
      { t: 'h', text: 'Gleichrichter' },
      { t: 'p', text: 'Um aus Wechselspannung Gleichspannung zu machen, braucht man Dioden. Bei der **Brückenschaltung (Graetz)** mit vier Dioden werden beide Halbwellen genutzt, es entsteht eine „pulsierende“ Gleichspannung. Ein **Ladekondensator** glättet sie.' },
      { t: 'formel', tex: r`U_{d} = \frac{2}{\pi} \cdot \hat{u} \approx 0{,}9 \cdot U`, note: 'Mittelwert der ungeglätteten Brückengleichrichtung. Mit Glättung steigt die Gleichspannung auf nahezu den Scheitelwert abzüglich 2 Diodenspannungen (ca. 1,4 V).' },
      { t: 'bsp', title: 'Netzteil', task: 'Ein Transformator liefert 24 V Wechselspannung an eine Brücke mit Glättung.', steps: [r`Scheitelwert: $\hat{u} = 24\,\text{V} \cdot \sqrt{2} = 33{,}9\,\text{V}$`, r`Ungeglättet (Mittelwert): $0{,}9 \cdot 24 = 21{,}6\,\text{V}$`, r`Geglättet (Leerlauf): $33{,}9 - 1{,}4 \approx 32{,}5\,\text{V}$`], result: 'Bei Belastung sinkt die geglättete Spannung je nach Kondensator und Strom (Restwelligkeit).' },
      { t: 'calc', id: 'gleichrichter' }
    ]
  });

  L({
    id: 'transistor', module: 'elektronik', title: 'Der Transistor als Schalter und Verstärker', minutes: 14,
    goals: ['Du erklärst, wie ein bipolarer Transistor funktioniert.', 'Du dimensionierst einen Basisvorwiderstand.', 'Du kennst die Freilaufdiode und weitere Halbleiterschalter.'],
    blocks: [
      { t: 'p', text: 'Ein **Transistor** ist ein elektronischer Schalter und Verstärker mit drei Anschlüssen: **Basis (B)**, **Kollektor (C)** und **Emitter (E)**. Ein kleiner Strom in die Basis steuert einen viel größeren Strom durch Kollektor und Emitter. Beim NPN-Transistor fließt der Hauptstrom von C nach E, wenn die Basis etwa 0,7 V über dem Emitter liegt.' },
      { t: 'formel', tex: r`B = \frac{I_C}{I_B}`, vars: [[r`B`, 'Stromverstärkung (Gleichstromverstärkungsfaktor), z. B. 100'], [r`I_C`, 'Kollektorstrom'], [r`I_B`, 'Basisstrom']] },
      { t: 'calc', id: 'ic-ib' },
      { t: 'h', text: 'Als Schalter' },
      { t: 'p', text: 'Im Schalterbetrieb steuert man den Transistor **voll durch** (übersteuert, sättigt) oder **sperrt** ihn. Dann verhält er sich wie ein Schalter mit kleiner Restspannung. Damit er sicher durchschaltet, wählt man einen Basisstrom deutlich größer als nötig (Faktor 2 bis 5).' },
      { t: 'formel', tex: r`R_B = \frac{U_{St} - U_{BE}}{I_B}`, vars: [[r`U_{St}`, 'Steuerspannung'], [r`U_{BE}`, 'Basis-Emitter-Spannung, ≈ 0,7 V'], [r`I_B`, 'gewählter Basisstrom']] },
      { t: 'bsp', title: 'Relais schalten', task: 'Ein Transistor (B ≈ 100) soll ein 24-V-Relais mit 50 mA schalten. Steuerspannung 5 V.', steps: [r`Minimaler Basisstrom: $I_B = \frac{I_C}{B} = \frac{50\,\text{mA}}{100} = 0{,}5\,\text{mA}$`, r`Übersteuern ×4: $I_B = 2\,\text{mA}$`, r`$R_B = \frac{5\,\text{V} - 0{,}7\,\text{V}}{0{,}002\,\text{A}} = 2150\,\Omega$ → gewählt 2,2 kΩ`], result: r`$R_B = 2{,}2\,\text{k}\Omega$` },
      { t: 'calc', id: 'rb' },
      { t: 'warn', title: 'Freilaufdiode', text: 'Beim Abschalten einer Relaisspule entsteht eine hohe Induktionsspannung (siehe Induktion). Sie zerstört den Transistor. Eine Diode **antiparallel zur Spule** (Kathode an Plus) leitet diese Spannung kurz. Ohne sie gehen Schaltungen kaputt.' },
      { t: 'h', text: 'Weitere Halbleiterschalter' },
      { t: 'table', head: ['Bauteil', 'Besonderheit', 'Einsatz'], rows: [['MOSFET', 'spannungsgesteuert, fast leistungslos, schnell', 'Schaltnetzteile, Motoransteuerung, Last-Schalter'], ['IGBT', 'kombiniert MOSFET-Ansteuerung und Leistungs-Transistor', 'Frequenzumrichter, große Leistungen'], ['Thyristor', 'zündet per Impuls und bleibt an, bis der Strom null wird', 'Gleichrichter, Sanftanlauf, Phasenanschnitt'], ['Triac', 'wie zwei Thyristoren gegeneinander, schaltet beide Halbwellen', 'Dimmer, Lampen-Steuerung']] }
    ]
  });

  /* ================= NETZ ================= */
  L({
    id: 'energienetz', module: 'netz', title: 'Das Energieversorgungsnetz', minutes: 12,
    goals: ['Du nennst die Spannungsebenen vom Kraftwerk bis zur Steckdose.', 'Du erklärst, warum Energie bei hoher Spannung übertragen wird.', 'Du rechnest Verluste mit I² · R.'],
    blocks: [
      { t: 'p', text: 'Der Strom aus dem Kraftwerk (oder Windpark) geht über mehrere Spannungsebenen bis zur Steckdose. Dazwischen liegen Transformatoren in Umspannwerken und Ortsnetzstationen.' },
      { t: 'illu', id: 'energienetz', cap: 'Spannungsebenen vom Kraftwerk bis zum Haus.' },
      { t: 'table', head: ['Ebene', 'Spannung (Richtwerte)', 'Aufgabe'], rows: [['Höchstspannung', '220 kV und 380 kV', 'Übertragung über weite Strecken, Verbundnetz'], ['Hochspannung', '60 kV bis 110 kV', 'regionale Verteilung'], ['Mittelspannung', '10 kV bis 30 kV (häufig 10 oder 20 kV)', 'Verteilung in Städten, an Industrie'], ['Niederspannung', '400/230 V', 'Haushalte, Gewerbe, kleine Betriebe']] },
      { t: 'h', text: 'Warum so hoch?' },
      { t: 'p', text: 'Die Leistung ist $P = \\sqrt{3} \\cdot U \\cdot I$. Bei gleicher Leistung bedeutet eine höhere Spannung einen **kleineren Strom**. Und die Verluste in der Leitung steigen mit dem **Quadrat des Stroms**.' },
      { t: 'formel', tex: r`P_V = I^2 \cdot R_{Leitung}`, note: 'Halber Strom = ein Viertel der Verluste.' },
      { t: 'bsp', title: '1 MW übertragen', task: 'Die Leistung von 1 MW (cos φ = 1) soll einmal bei 400 V und einmal bei 20 kV übertragen werden.', steps: [r`400 V: $I = \frac{1\,000\,000}{\sqrt{3} \cdot 400} = 1443\,\text{A}$`, r`20 kV: $I = \frac{1\,000\,000}{\sqrt{3} \cdot 20\,000} = 28{,}9\,\text{A}$`, r`Verhältnis der Ströme: 50. Verhältnis der Verluste bei gleicher Leitung: $50^2 = 2500$.`], result: 'Bei 20 kV sind die Leitungsverluste 2500-mal kleiner. Deshalb gibt es Hochspannungsnetze.' },
      { t: 'h', text: 'Der Ortsnetztrafo' },
      { t: 'p', text: 'Ein Ortsnetztrafo (z. B. 20 kV/400 V, 630 kVA) versorgt etwa 100 bis 300 Haushalte. Auf seiner Niederspannungsseite sitzt der geerdete Sternpunkt (TN-System, siehe Netzformen). Von dort gehen die Abgänge zu den Hausanschlüssen.' },
      { t: 'h', text: 'Dezentrale Einspeisung' },
      { t: 'p', text: 'Photovoltaikanlagen, Windkraft und Batteriespeicher speisen heute **in die Niederspannung** ein. Dadurch fließt Leistung auch **rückwärts**, und die Spannung im Netz kann steigen. Wechselrichter müssen sich bei Netzstörungen abschalten (Netz- und Anlagenschutz).' },
      { t: 'tipp', title: 'Blindleistung im Netz', text: 'Auch auf Netzebene wird kompensiert: Große Verbraucher und Netzbetreiber sorgen dafür, dass kaum Blindleistung transportiert wird, damit Leitungen und Trafos für Wirkleistung frei bleiben.' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
