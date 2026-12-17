/* lessons-1.js – Grundlagen, Gleichstrom, Felder */
(function (g) {
  'use strict';
  const EL = g.EL, r = String.raw, L = x => EL.lessons.push(x);

  /* ================= GRUNDLAGEN ================= */
  L({
    id: 'strom', module: 'grundlagen', title: 'Zusammenfassung: Ladung, Stromkreis und Messen', minutes: 12,
    goals: ['Du erklärst Spannung, Strom und Widerstand mit dem Wasser-Vergleich.', 'Du weißt, was ein Ampere ist und in welche Richtung der Strom „fließt“.', 'Du schließt Amperemeter und Voltmeter richtig an.'],
    blocks: [
      { t: 'analogie', title: 'Stell dir einen Wasserkreislauf vor', text: 'Eine **Pumpe** drückt Wasser durch ein Rohr. Eine **Engstelle** bremst das Wasser. Die Pumpe ist die Spannungsquelle, das Wasser sind die Ladungen, die Engstelle ist der Widerstand. Strom entsteht nur, wenn der Kreis geschlossen ist.' },
      { t: 'illu', id: 'wasser', cap: 'Wasserkreislauf als Bild für den Stromkreis.' },
      { t: 'h', text: 'Die drei Grundgrößen' },
      { t: 'table', head: ['Größe', 'Wasser-Bild', 'Formelzeichen', 'Einheit'], rows: [
        ['Spannung', 'Druck der Pumpe', 'U', 'Volt (V)'],
        ['Stromstärke', 'Wassermenge pro Sekunde', 'I', 'Ampere (A)'],
        ['Widerstand', 'Engstelle im Rohr', 'R', 'Ohm (Ω)']] },
      { t: 'p', text: '**Elektrischer Strom** ist die gerichtete Bewegung von Ladungsträgern (in Metallen: Elektronen). Die **Stromstärke** sagt, wie viel Ladung pro Sekunde durch den Querschnitt eines Leiters wandert. Die **Spannung** ist der „Antrieb“: der Unterschied der elektrischen Ladung zwischen zwei Punkten. Ohne Spannung fließt kein Strom.' },
      { t: 'h', text: 'Was ist ein Ampere?' },
      { t: 'formel', tex: r`I = \frac{Q}{t}`, vars: [[r`I`, 'Stromstärke in Ampere (A)'], [r`Q`, 'Ladung in Coulomb (C), auch Amperesekunde (As)'], [r`t`, 'Zeit in Sekunden (s)']], note: '1 A bedeutet: 1 Coulomb Ladung fließt pro Sekunde. 1 C = 1 As.' },
      { t: 'calc', id: 'ladung' },
      { t: 'bsp', title: 'Beispiel: Ladung', task: 'Durch eine Lampe fließen 2 A für 30 s. Wie viel Ladung ist geflossen?', steps: [r`Formel umstellen: $Q = I \cdot t$`, r`Einsetzen: $Q = 2\,\text{A} \cdot 30\,\text{s}$`], result: r`$Q = 60\,\text{As} = 60\,\text{C}$` },
      { t: 'h', text: 'Der Stromkreis und die Messgeräte' },
      { t: 'illu', id: 'stromkreis', cap: 'Amperemeter in Reihe, Voltmeter parallel zum Verbraucher.' },
      { t: 'list', items: ['**Strom messen:** Das Amperemeter kommt **in Reihe** (der ganze Strom muss hindurch). Es hat einen sehr kleinen Innenwiderstand.', '**Spannung messen:** Das Voltmeter kommt **parallel** zum Verbraucher. Es hat einen sehr großen Innenwiderstand.'] },
      { t: 'merke', text: 'Die **technische Stromrichtung** ist von Plus nach Minus. Die Elektronen wandern tatsächlich von Minus nach Plus. In Schaltplänen gilt immer die technische Richtung.' },
      { t: 'h', text: 'Gleich- und Wechselstrom' },
      { t: 'p', text: '**Gleichstrom (DC)** fließt immer in dieselbe Richtung (Batterie, Netzteil). **Wechselstrom (AC)** wechselt ständig die Richtung. Das Haushaltsnetz hat 50 Wechsel pro Sekunde, also 50 Hz. Dazu mehr im Kapitel Wechselstrom.' },
      { t: 'warn', title: 'Strom ist nicht Spannung', text: 'Gefährlich für den Körper ist der **Strom**, der durch ihn fließt. Die Spannung treibt ihn nur an. Wie groß der Strom wird, hängt vom Widerstand ab (Haut, Weg, Feuchtigkeit).' }
    ]
  });

  L({
    id: 'uir', module: 'grundlagen', title: 'U, I, R: Formelzeichen und Einheiten', minutes: 8,
    goals: ['Du ordnest Formelzeichen, Einheiten und Einheitenzeichen sicher zu.', 'Du schreibst eine Größe richtig als Zahlenwert mal Einheit.'],
    blocks: [
      { t: 'p', text: 'Fast alle Fehler in Rechnungen entstehen durch Einheiten. Deshalb zuerst die Sprache: Ein **Formelzeichen** steht für eine Größe (kursiv, z. B. $U$), ein **Einheitenzeichen** steht für die Einheit (aufrecht, z. B. V).' },
      { t: 'formel', tex: r`\text{Größe} = \text{Zahlenwert} \cdot \text{Einheit}`, note: r`Beispiel: $U = 230\,\text{V}$. Immer beides hinschreiben, auch im Ergebnis.` },
      { t: 'table', head: ['Größe', 'Zeichen', 'Einheit', 'Einheitenzeichen', 'Merkhilfe'], rows: [
        ['Spannung', 'U', 'Volt', 'V', 'U wie „Unterschied“ (Potenzialunterschied)'],
        ['Stromstärke', 'I', 'Ampere', 'A', 'I wie „Intensität“'],
        ['Widerstand', 'R', 'Ohm', 'Ω', 'R wie „Resistance“'],
        ['Leistung', 'P', 'Watt', 'W', '1 W = 1 V · 1 A'],
        ['Arbeit/Energie', 'W', 'Wattsekunde, kWh', 'Ws, kWh', '1 kWh = 3 600 000 Ws'],
        ['Ladung', 'Q', 'Coulomb', 'C = As', '1 C = 1 A · 1 s'],
        ['Frequenz', 'f', 'Hertz', 'Hz', '1 Hz = 1 pro Sekunde'],
        ['Leitwert', 'G', 'Siemens', 'S', 'G = 1 : R'],
        ['Kapazität', 'C', 'Farad', 'F', 'meist µF oder nF'],
        ['Induktivität', 'L', 'Henry', 'H', 'meist mH']] },
      { t: 'illu', id: 'stromkreis', cap: 'Im Stromkreis hat jede Größe ihren Platz: U an der Quelle, I im Leiter, R am Verbraucher.' },
      { t: 'tipp', text: 'Das Formelzeichen $W$ (Arbeit) und das Einheitenzeichen W (Watt) sehen gleich aus. Du erkennst den Unterschied am Zusammenhang: $W = 5\,\text{kWh}$ ist Arbeit, $P = 5\,\text{W}$ ist Leistung.' },
      { t: 'h', text: 'Einheiten mitrechnen' },
      { t: 'p', text: 'Schreib Einheiten in jeder Zeile mit. Dann merkst du Fehler sofort. Aus dem Ohmschen Gesetz folgt zum Beispiel: Volt geteilt durch Ampere ergibt Ohm.' },
      { t: 'bsp', title: 'Beispiel: Einheitenprobe', task: r`Ein Widerstand hat $R = 50\,\Omega$, es fließt $I = 0{,}2\,\text{A}$. Welche Spannung liegt an?`, steps: [r`$U = R \cdot I$`, r`$U = 50\,\Omega \cdot 0{,}2\,\text{A}$`, r`Einheit: $\Omega \cdot \text{A} = \text{V}$ (passt)`], result: r`$U = 10\,\text{V}$` },
      { t: 'warn', title: 'Typischer Fehler', text: 'Milliampere nicht in Ampere umgerechnet: 20 mA sind 0,02 A, nicht 20 A. Mehr dazu in der nächsten Lektion.' }
    ]
  });

  L({
    id: 'vorsaetze', module: 'grundlagen', title: 'Vorsätze und Zehnerpotenzen (k, M, m, µ)', minutes: 8,
    goals: ['Du rechnest zwischen mA, A, kΩ, MΩ, µF und nF sicher um.', 'Du benutzt die EXP-Taste des Taschenrechners richtig.'],
    blocks: [
      { t: 'p', text: 'Ein **Vorsatz** vor der Einheit ersetzt eine Zehnerpotenz. So schreibst du 4700 Ω kurz als 4,7 kΩ.' },
      { t: 'table', head: ['Vorsatz', 'Zeichen', 'Faktor', 'Beispiel'], rows: [
        ['Giga', 'G', '10⁹ = 1 000 000 000', '2 GHz Prozessortakt'],
        ['Mega', 'M', '10⁶ = 1 000 000', '1 MΩ Isolationswiderstand'],
        ['Kilo', 'k', '10³ = 1 000', '4,7 kΩ, 5 kW'],
        ['(Basis)', '', '1', 'V, A, Ω, W'],
        ['Milli', 'm', '10⁻³ = 0,001', '20 mA'],
        ['Mikro', 'µ', '10⁻⁶ = 0,000001', '100 µF'],
        ['Nano', 'n', '10⁻⁹', '10 nF'],
        ['Piko', 'p', '10⁻¹²', '22 pF']] },
      { t: 'widget', id: 'vorsatz' },
      { t: 'merke', text: 'Beim Umrechnen: **größerer Vorsatz → kleinere Zahl**, und umgekehrt. 0,25 A sind 250 mA (kleinere Einheit, größere Zahl).' },
      { t: 'bsp', title: 'Beispiele zum Umrechnen', task: 'Rechne um:', steps: [r`$250\,\text{mA} = 0{,}25\,\text{A}$ (÷ 1000)`, r`$4{,}7\,\text{k}\Omega = 4700\,\Omega$ (· 1000)`, r`$0{,}5\,\mu\text{F} = 500\,\text{nF}$ (· 1000)`, r`$1{,}5\,\text{M}\Omega = 1500\,\text{k}\Omega$`], result: 'Immer zuerst in die Basiseinheit (V, A, Ω, F, H) umrechnen, dann einsetzen.' },
      { t: 'h', text: 'Vorsicht bei Flächen' },
      { t: 'warn', title: 'Querschnitte: mm² ist kein „Milli“', text: r`$1\,\text{mm}^2 = (10^{-3}\,\text{m})^2 = 10^{-6}\,\text{m}^2$, also **nicht** $10^{-3}$. Bei Leitungsberechnungen rechnet man meist direkt mit mm² und der Einheit Ω·mm²/m, dann entfällt das Umrechnen.` },
      { t: 'h', text: 'Taschenrechner' },
      { t: 'p', text: r`Die Taste **EXP** (oder EE) bedeutet „mal Zehn hoch“. $4{,}7\cdot10^{-6}$ tippst du als 4,7 EXP -6. Wenn dein Rechner ein Ergebnis wie 1,2E-3 zeigt, ist das $1{,}2\cdot10^{-3} = 1{,}2$ m.` }
    ]
  });

  L({
    id: 'ohm', module: 'grundlagen', title: 'Das Ohmsche Gesetz', minutes: 14,
    goals: ['Du rechnest U, I und R mit dem Ohmschen Gesetz in allen drei Richtungen.', 'Du erklärst, was ein ohmscher Widerstand ist.', 'Du schätzt das Ergebnis vorher ab.'],
    blocks: [
      { t: 'p', text: 'Das **Ohmsche Gesetz** ist die wichtigste Formel der Elektrotechnik. Sie sagt: Bei gleichem Widerstand ist der Strom umso größer, je größer die Spannung ist. Bei gleicher Spannung ist der Strom umso kleiner, je größer der Widerstand ist.' },
      { t: 'formel', tex: r`R = \frac{U}{I}\qquad U = R \cdot I\qquad I = \frac{U}{R}`, vars: [[r`U`, 'Spannung in Volt (V)'], [r`I`, 'Stromstärke in Ampere (A)'], [r`R`, 'Widerstand in Ohm (Ω)']], note: '1 Ω ist der Widerstand, bei dem 1 V einen Strom von 1 A treibt.' },
      { t: 'illu', id: 'ohmDreieck', cap: 'Das Merkdreieck: Verdecke die gesuchte Größe, der Rest zeigt die Formel.' },
      { t: 'widget', id: 'ohm' },
      { t: 'calc', id: 'ohm' },
      { t: 'h', text: 'Rechenbeispiele' },
      { t: 'bsp', title: 'Strom gesucht', task: r`Ein Heizwiderstand mit $R = 52{,}9\,\Omega$ liegt an $U = 230\,\text{V}$. Welcher Strom fließt?`, steps: [r`$I = \frac{U}{R}$`, r`$I = \frac{230\,\text{V}}{52{,}9\,\Omega}$`], result: r`$I \approx 4{,}35\,\text{A}$` },
      { t: 'bsp', title: 'Widerstand gesucht', task: r`Eine Spule nimmt an 12 V einen Strom von 500 mA auf. Wie groß ist ihr Widerstand?`, steps: [r`500 mA = 0,5 A`, r`$R = \frac{U}{I} = \frac{12\,\text{V}}{0{,}5\,\text{A}}$`], result: r`$R = 24\,\Omega$` },
      { t: 'bsp', title: 'Spannung gesucht', task: r`Durch einen Widerstand von 470 Ω fließen 20 mA. Welche Spannung liegt an?`, steps: [r`20 mA = 0,02 A`, r`$U = R \cdot I = 470\,\Omega \cdot 0{,}02\,\text{A}$`], result: r`$U = 9{,}4\,\text{V}$` },
      { t: 'h', text: 'Gültigkeit und Leitwert' },
      { t: 'p', text: r`Das Gesetz gilt genau für **ohmsche Widerstände**, deren Wert gleich bleibt (Metalldrähte, Heizdrähte, Metallschichtwiderstände). Dann ist die Kennlinie $I(U)$ eine **Gerade durch den Nullpunkt**. Nicht ohmsch sind zum Beispiel Dioden, LEDs und Glühlampen (der Kaltwiderstand ist viel kleiner als der Heißwiderstand). Der Kehrwert des Widerstands ist der **Leitwert** $G = 1/R$ in Siemens (S).` },
      { t: 'tipp', title: 'Abschätzen', text: 'Vor dem Rechnen: Wird die Spannung größer, muss der Strom größer werden. Wird der Widerstand größer, muss der Strom kleiner werden. Passt dein Ergebnis dazu?' }
    ]
  });

  L({
    id: 'leiterR', module: 'grundlagen', title: 'Widerstand von Leitern, Temperatur, Farbcode', minutes: 14,
    goals: ['Du berechnest den Widerstand einer Leitung aus Länge, Querschnitt und Werkstoff.', 'Du erklärst, wie die Temperatur den Widerstand ändert.', 'Du liest den Farbcode von Widerständen.'],
    blocks: [
      { t: 'analogie', text: 'Ein langes, dünnes Rohr bremst Wasser stärker als ein kurzes, dickes. Genauso hat ein langer, dünner Draht einen größeren Widerstand.' },
      { t: 'formel', tex: r`R = \frac{\rho \cdot l}{A} = \frac{l}{\kappa \cdot A}`, vars: [[r`R`, 'Widerstand in Ω'], [r`\rho`, 'spezifischer Widerstand in Ω·mm²/m'], [r`\kappa`, 'Leitfähigkeit in m/(Ω·mm²), κ = 1/ρ'], [r`l`, 'Länge in m'], [r`A`, 'Querschnitt in mm²']], note: 'Kupfer: ρ ≈ 0,0178 Ω·mm²/m, κ ≈ 56. Aluminium: κ ≈ 36. Bei 20 °C. Genaue Werte stehen im Tabellenbuch.' },
      { t: 'calc', id: 'r-kappa' },
      { t: 'bsp', title: 'Leitungswiderstand', task: r`Eine Kupferleitung (κ = 56) ist 100 m lang und hat 1,5 mm² Querschnitt. Wie groß ist der Widerstand einer Ader?`, steps: [r`$R = \frac{l}{\kappa \cdot A} = \frac{100}{56 \cdot 1{,}5}\,\Omega$`], result: r`$R \approx 1{,}19\,\Omega$ je Ader. Hin- und Rückleiter zusammen: ca. 2,38 Ω.` },
      { t: 'warn', title: 'Hin und zurück', text: 'Bei einem Verbraucher an einer Leitung fließt der Strom über die Hin- **und** die Rückleitung. Für Spannungsfall und Verluste zählt die doppelte Länge (einfache Länge · 2).' },
      { t: 'h', text: 'Temperatur' },
      { t: 'p', text: r`Bei Metallen wird der Widerstand mit steigender Temperatur **größer** (Kaltleiter-Verhalten). Bei Kohle und Halbleitern sinkt er (Heißleiter, NTC). Für kleine Temperaturunterschiede gilt:` },
      { t: 'formel', tex: r`R_{w} = R_{20} \cdot (1 + \alpha \cdot \Delta\vartheta)`, vars: [[r`R_{20}`, 'Widerstand bei 20 °C'], [r`\alpha`, 'Temperaturkoeffizient, Kupfer ca. 0,0039 1/K'], [r`\Delta\vartheta`, 'Temperaturänderung in K gegenüber 20 °C']] },
      { t: 'bsp', title: 'Heiße Motorwicklung', task: r`Eine Kupferwicklung hat bei 20 °C 10 Ω. Im Betrieb erwärmt sie sich auf 80 °C.`, steps: [r`$\Delta\vartheta = 60\,\text{K}$`, r`$R_{w} = 10\,\Omega \cdot (1 + 0{,}0039/\text{K} \cdot 60\,\text{K})$`], result: r`$R_{w} \approx 12{,}3\,\Omega$ (also 23 % mehr).` },
      { t: 'calc', id: 'r-temp' },
      { t: 'h', text: 'Der Farbcode von Widerständen' },
      { t: 'p', text: 'Kleine Widerstände tragen farbige Ringe. Bei 4 Ringen sind die ersten beiden Ringe Ziffern, der dritte ist der Multiplikator, der vierte die Toleranz. Bei 5 Ringen gibt es drei Ziffern. Probiere es aus:' },
      { t: 'widget', id: 'farbcode' },
      { t: 'tipp', text: 'Merke dir die Reihenfolge: schwarz 0, braun 1, rot 2, orange 3, gelb 4, grün 5, blau 6, violett 7, grau 8, weiß 9. Der Toleranzring (Gold ±5 %, Silber ±10 %) steht etwas abgesetzt.' }
    ]
  });

  L({
    id: 'leistung', module: 'grundlagen', title: 'Leistung, Arbeit und Wirkungsgrad', minutes: 16,
    goals: ['Du berechnest elektrische Leistung auf drei Arten.', 'Du rechnest Energie in kWh und die Kosten.', 'Du bestimmst den Wirkungsgrad und erklärst Verluste.'],
    blocks: [
      { t: 'p', text: '**Leistung** sagt, wie schnell Energie umgesetzt wird (Watt). **Arbeit** (Energie) ist die umgesetzte Menge: Leistung mal Zeit. Eine 2-kW-Heizung verbraucht in einer Stunde 2 kWh.' },
      { t: 'formel', tex: r`P = U \cdot I = I^2 \cdot R = \frac{U^2}{R}`, vars: [[r`P`, 'Leistung in Watt (W)'], [r`U`, 'Spannung in V'], [r`I`, 'Strom in A'], [r`R`, 'Widerstand in Ω']], note: 'Die drei Formen entstehen, indem man das Ohmsche Gesetz in P = U · I einsetzt. Nimm die Form, bei der du die gegebenen Größen hast.' },
      { t: 'calc', id: 'p-ui' },
      { t: 'bsp', title: 'Strom einer Heizung', task: 'Ein Heizlüfter hat 2000 W und läuft an 230 V. Welcher Strom fließt?', steps: [r`$I = \frac{P}{U} = \frac{2000\,\text{W}}{230\,\text{V}}$`], result: r`$I \approx 8{,}7\,\text{A}$ (eine 16-A-Sicherung reicht, aber mit wenig Reserve für weitere Geräte).` },
      { t: 'h', text: 'Arbeit und Kosten' },
      { t: 'formel', tex: r`W = P \cdot t`, vars: [[r`W`, 'Arbeit in Wh oder kWh'], [r`P`, 'Leistung in W oder kW'], [r`t`, 'Zeit in h']], note: 'Rechnest du mit kW und h, kommt direkt kWh heraus. In Ws: 1 kWh = 3 600 000 Ws = 3,6 MJ.' },
      { t: 'bsp', title: 'Stromkosten', task: 'Der Heizlüfter (2 kW) läuft 3 Stunden. Der Strompreis sei 0,35 Euro je kWh (Annahme).', steps: [r`$W = 2\,\text{kW} \cdot 3\,\text{h} = 6\,\text{kWh}$`, r`Kosten = 6 kWh · 0,35 Euro/kWh`], result: 'Kosten: 2,10 Euro.' },
      { t: 'calc', id: 'kosten' },
      { t: 'h', text: 'Wirkungsgrad' },
      { t: 'p', text: 'Keine Maschine setzt alle Energie nutzbar um. Ein Teil wird zu Wärme (Verluste). Der **Wirkungsgrad** η (Eta) ist das Verhältnis von abgegebener zu zugeführter Leistung. Er ist immer kleiner als 1 (oder 100 %).' },
      { t: 'formel', tex: r`\eta = \frac{P_{ab}}{P_{zu}}\qquad P_{V} = P_{zu} - P_{ab}`, vars: [[r`\eta`, 'Wirkungsgrad (ohne Einheit, oft in %)'], [r`P_{ab}`, 'abgegebene (nutzbare) Leistung'], [r`P_{zu}`, 'zugeführte Leistung'], [r`P_{V}`, 'Verlustleistung']] },
      { t: 'bsp', title: 'Motor', task: 'Ein Motor nimmt 5,5 kW aus dem Netz auf und gibt an der Welle 4,8 kW ab.', steps: [r`$\eta = \frac{4{,}8}{5{,}5} = 0{,}873$`, r`$P_V = 5{,}5 - 4{,}8 = 0{,}7\,\text{kW}$`], result: r`$\eta \approx 87\,\%$, die Verluste von 0,7 kW erwärmen den Motor.` },
      { t: 'calc', id: 'eta' },
      { t: 'merke', text: 'Bei mehreren Stufen hintereinander (Motor, Getriebe, Pumpe) werden die Wirkungsgrade **multipliziert**: $\\eta_{ges} = \\eta_1 \\cdot \\eta_2 \\cdot \\eta_3$.' }
    ]
  });

  /* ================= GLEICHSTROM ================= */
  L({
    id: 'reihe', module: 'gleichstrom', title: 'Reihenschaltung und Spannungsteiler', minutes: 12,
    goals: ['Du nennst die drei Regeln der Reihenschaltung.', 'Du berechnest Gesamtwiderstand und Teilspannungen.', 'Du setzt den Spannungsteiler ein.'],
    blocks: [
      { t: 'analogie', text: 'Mehrere Engstellen hintereinander in einem Rohr: Durch alle fließt die gleiche Wassermenge. Der Druck wird an jeder Engstelle ein Stück abgebaut.' },
      { t: 'formel', tex: r`I = I_1 = I_2 = I_3\qquad U = U_1 + U_2 + U_3\qquad R = R_1 + R_2 + R_3`, note: 'Reihe: Strom überall gleich, Spannungen addieren sich, Widerstände addieren sich.' },
      { t: 'formel', tex: r`\frac{U_1}{U_2} = \frac{R_1}{R_2}\qquad U_1 = U \cdot \frac{R_1}{R_1 + R_2}`, vars: [[r`U_1`, 'Teilspannung an R1'], [r`U`, 'Gesamtspannung']], note: 'Spannungsteiler: Der größere Widerstand bekommt die größere Teilspannung.' },
      { t: 'widget', id: 'netzwerk' },
      { t: 'bsp', title: 'Drei Widerstände in Reihe', task: r`$R_1 = 100\,\Omega$, $R_2 = 220\,\Omega$, $R_3 = 470\,\Omega$ liegen an 24 V.`, steps: [r`$R = 100 + 220 + 470 = 790\,\Omega$`, r`$I = \frac{24\,\text{V}}{790\,\Omega} = 30{,}4\,\text{mA}$`, r`$U_1 = I \cdot R_1 = 30{,}4\,\text{mA} \cdot 100\,\Omega = 3{,}04\,\text{V}$`, r`$U_3 = I \cdot R_3 = 14{,}3\,\text{V}$`], result: r`Probe: $3{,}04 + 6{,}68 + 14{,}3 \approx 24\,\text{V}$ (passt).` },
      { t: 'calc', id: 'uteiler' },
      { t: 'warn', title: 'Ausfall in der Reihe', text: 'Fällt ein Teil in einer Reihenschaltung aus (Unterbrechung), fließt gar kein Strom mehr. Das nutzt man bewusst bei Sicherungen und Not-Aus-Ketten: Alles liegt in Reihe, ein offener Kontakt schaltet alles ab.' },
      { t: 'tipp', title: 'Vorwiderstand', text: 'Für eine LED oder Lampe an zu hoher Spannung schaltest du einen Widerstand in Reihe. Er „vernichtet“ die überschüssige Spannung. Rechnung: $R_V = (U - U_{LED}) / I$.' }
    ]
  });

  L({
    id: 'parallel', module: 'gleichstrom', title: 'Parallelschaltung und gemischte Schaltungen', minutes: 14,
    goals: ['Du nennst die Regeln der Parallelschaltung.', 'Du berechnest den Ersatzwiderstand paralleler Widerstände.', 'Du löst gemischte Schaltungen Schritt für Schritt.'],
    blocks: [
      { t: 'analogie', text: 'Mehrere Rohre nebeneinander: Jedes hat denselben Druck. Der Gesamtstrom teilt sich auf, und zwar so, dass durch das dickere Rohr (kleinerer Widerstand) mehr fließt.' },
      { t: 'formel', tex: r`U = U_1 = U_2 = U_3\qquad I = I_1 + I_2 + I_3\qquad \frac{1}{R} = \frac{1}{R_1} + \frac{1}{R_2} + \frac{1}{R_3}`, note: 'Parallel: Spannung überall gleich, Ströme addieren sich, Leitwerte addieren sich.' },
      { t: 'formel', tex: r`R = \frac{R_1 \cdot R_2}{R_1 + R_2}`, note: 'Für genau zwei Widerstände. Sind beide gleich groß, ist der Ersatzwiderstand die Hälfte.' },
      { t: 'merke', text: 'Der Ersatzwiderstand einer Parallelschaltung ist **immer kleiner als der kleinste** Einzelwiderstand. Mehr Verbraucher parallel = mehr Strom.' },
      { t: 'calc', id: 'r-par2' },
      { t: 'bsp', title: 'Zwei parallel', task: r`$R_2 = 200\,\Omega$ und $R_3 = 300\,\Omega$ liegen parallel.`, steps: [r`$R_{23} = \frac{200 \cdot 300}{200 + 300}\,\Omega = \frac{60000}{500}\,\Omega$`], result: r`$R_{23} = 120\,\Omega$ (kleiner als 200 Ω, passt)` },
      { t: 'h', text: 'Gemischte Schaltung: so gehst du vor' },
      { t: 'ol', items: ['Zeichne die Schaltung sauber. Markiere, was in Reihe und was parallel liegt.', 'Fasse von **innen nach außen** zusammen: erst die Parallelgruppen, dann die Reihenglieder.', 'Berechne den Gesamtstrom mit dem Ohmschen Gesetz.', 'Gehe wieder **von außen nach innen** zurück und berechne die Teilspannungen und Teilströme.', 'Mach eine Probe (Knoten- oder Maschenregel).'] },
      { t: 'bsp', title: 'Gemischte Schaltung', task: r`$R_1 = 100\,\Omega$ liegt in Reihe mit der Parallelschaltung aus $R_2 = 200\,\Omega$ und $R_3 = 300\,\Omega$. Angelegt sind 22 V.`, steps: [r`Parallelgruppe: $R_{23} = 120\,\Omega$`, r`Gesamt: $R = R_1 + R_{23} = 220\,\Omega$`, r`Gesamtstrom: $I = 22\,\text{V} / 220\,\Omega = 0{,}1\,\text{A}$`, r`$U_1 = 0{,}1\,\text{A} \cdot 100\,\Omega = 10\,\text{V}$, also $U_{23} = 22 - 10 = 12\,\text{V}$`, r`$I_2 = 12/200 = 60\,\text{mA}$, $I_3 = 12/300 = 40\,\text{mA}$`], result: r`Probe: $60\,\text{mA} + 40\,\text{mA} = 100\,\text{mA}$ (passt).` },
      { t: 'tipp', title: 'Im Haus', text: 'Alle Steckdosen und Lampen im Haus liegen **parallel** an 230 V. Jeder Verbraucher bekommt die volle Spannung und zieht seinen eigenen Strom. Schaltest du viele ein, steigt der Gesamtstrom, bis die Sicherung auslöst.' }
    ]
  });

  L({
    id: 'kirchhoff', module: 'gleichstrom', title: 'Kirchhoffsche Regeln: Knoten und Masche', minutes: 10,
    goals: ['Du wendest die Knotenregel und die Maschenregel an.', 'Du prüfst Rechnungen damit gegen.'],
    blocks: [
      { t: 'p', text: 'Zwei einfache Regeln gelten in jeder Schaltung. Sie sind die Grundlage für fast alle Schaltungsberechnungen.' },
      { t: 'illu', id: 'kirchhoff', cap: 'Links ein Knoten mit vier Strömen, rechts eine Masche mit Quelle und drei Verbrauchern.' },
      { t: 'h', text: 'Knotenregel (1. Kirchhoffsche Regel)' },
      { t: 'formel', tex: r`\sum I_{zu} = \sum I_{ab}`, note: 'Was in einen Knoten hineinfließt, fließt auch wieder heraus. Ladung geht nicht verloren.' },
      { t: 'bsp', title: 'Knoten', task: 'In einen Knoten fließen 5 A und 3 A hinein. Ein Strom von 2 A fließt ab. Wie groß ist der zweite abfließende Strom?', steps: [r`$5 + 3 = 2 + I_x$`], result: r`$I_x = 6\,\text{A}$` },
      { t: 'h', text: 'Maschenregel (2. Kirchhoffsche Regel)' },
      { t: 'formel', tex: r`\sum U = 0`, note: 'In einer geschlossenen Masche ist die Summe aller Spannungen null. Quellenspannung = Summe der Spannungen an den Verbrauchern.' },
      { t: 'bsp', title: 'Masche', task: 'Eine Quelle mit 12 V treibt drei Verbraucher in Reihe. An zwei Verbrauchern messen wir 3 V und 4 V. Wie groß ist die Spannung am dritten?', steps: [r`$12 = 3 + 4 + U_x$`], result: r`$U_x = 5\,\text{V}$` },
      { t: 'tipp', title: 'Vorzeichen', text: 'Lege eine Umlaufrichtung fest. Spannungen in dieser Richtung zählen plus, entgegen minus. Wenn du konsequent bleibst, liefert dir am Ende die Gleichung das Vorzeichen des Ergebnisses.' },
      { t: 'merke', text: 'Reihe: gleicher Strom, Spannungen addieren. Parallel: gleiche Spannung, Ströme addieren. Beides folgt direkt aus Kirchhoff.' }
    ]
  });

  /* ================= FELDER ================= */
  L({
    id: 'magnet', module: 'felder', title: 'Magnetismus und Elektromagnetismus', minutes: 14,
    goals: ['Du erklärst, wie ein stromdurchflossener Leiter ein Magnetfeld erzeugt.', 'Du kennst Feldstärke H, Flussdichte B und Fluss Φ.', 'Du erklärst das Motorprinzip (Kraft auf einen Leiter).'],
    blocks: [
      { t: 'p', text: 'Jeder Strom erzeugt ein **Magnetfeld**. Bei einem geraden Draht bilden die Feldlinien Kreise um ihn herum. Die Richtung gibt die **Rechte-Hand-Regel**: Der Daumen zeigt in Stromrichtung, die gekrümmten Finger zeigen die Feldrichtung.' },
      { t: 'p', text: 'Wickelst du den Draht zu einer **Spule**, addieren sich die Felder. Im Inneren entsteht ein fast gleichmäßiges Feld, das außen wie bei einem Stabmagneten verläuft. Mit einem **Eisenkern** wird das Feld viel stärker, weil Eisen das Feld bündelt.' },
      { t: 'table', head: ['Größe', 'Zeichen', 'Einheit', 'Bedeutung'], rows: [
        ['Durchflutung', 'Θ', 'A', 'Ursache des Feldes: Windungen mal Strom'],
        ['Magnetische Feldstärke', 'H', 'A/m', 'Stärke der Ursache je Länge des Weges'],
        ['Flussdichte', 'B', 'T (Tesla)', 'wie dicht die Feldlinien sind'],
        ['Magnetischer Fluss', 'Φ', 'Wb = Vs', 'Gesamtzahl der Feldlinien durch eine Fläche']] },
      { t: 'formel', tex: r`\Theta = I \cdot N\qquad H = \frac{I \cdot N}{l}\qquad B = \mu_0 \cdot \mu_r \cdot H\qquad \Phi = B \cdot A`, vars: [[r`N`, 'Windungszahl'], [r`l`, 'mittlere Feldlinienlänge in m'], [r`\mu_0`, 'magnetische Feldkonstante 4π·10⁻⁷ Vs/(Am) = 1,257·10⁻⁶'], [r`\mu_r`, 'Permeabilitätszahl (Luft 1, Eisen mehrere hundert bis tausende)'], [r`A`, 'Querschnittsfläche in m²']] },
      { t: 'calc', id: 'h-feld' },
      { t: 'bsp', title: 'Spule', task: 'Eine Ringspule hat 500 Windungen, der Strom beträgt 2 A, die mittlere Feldlinienlänge 0,25 m.', steps: [r`$H = \frac{I \cdot N}{l} = \frac{2\,\text{A} \cdot 500}{0{,}25\,\text{m}}$`], result: r`$H = 4000\,\text{A/m}$` },
      { t: 'h', text: 'Kraft auf einen stromdurchflossenen Leiter' },
      { t: 'p', text: 'Ein Leiter mit Strom im Magnetfeld erfährt eine Kraft. Das ist das **Motorprinzip**. Die Richtung gibt die Linke-Hand-Regel (Feldlinien in die Handfläche, Finger in Stromrichtung, Daumen zeigt die Kraft). Die Größe: ' },
      { t: 'formel', tex: r`F = B \cdot I \cdot l`, vars: [[r`F`, 'Kraft in N'], [r`B`, 'Flussdichte in T'], [r`I`, 'Strom in A'], [r`l`, 'Länge des Leiters im Feld in m']], note: 'Gilt, wenn der Leiter senkrecht zum Feld steht.' },
      { t: 'merke', text: 'Alle Elektromotoren, Relais, Schütze und Lautsprecher arbeiten mit dem Elektromagnetismus: Strom erzeugt Magnetfeld, Magnetfeld erzeugt Kraft.' }
    ]
  });

  L({
    id: 'induktion', module: 'felder', title: 'Induktion und Selbstinduktion', minutes: 14,
    goals: ['Du erklärst das Induktionsgesetz mit eigenen Worten.', 'Du berechnest Spannungen im bewegten Leiter und in der Spule.', 'Du verstehst Induktivität und die Lenzsche Regel.'],
    blocks: [
      { t: 'p', text: 'Ändert sich das Magnetfeld, das durch eine Spule geht, entsteht in der Spule eine **Spannung**. Das ist die **Induktion**, das Prinzip von Generator, Transformator und Induktionsherd. Es kommt nur auf die **Änderung** an: ein ruhendes Feld induziert nichts.' },
      { t: 'formel', tex: r`u_i = N \cdot \frac{\Delta\Phi}{\Delta t}\qquad u_i = B \cdot l \cdot v`, vars: [[r`u_i`, 'induzierte Spannung in V'], [r`N`, 'Windungszahl'], [r`\Delta\Phi / \Delta t`, 'Flussänderung pro Zeit in Wb/s'], [r`v`, 'Geschwindigkeit des Leiters in m/s']], note: 'Die zweite Form gilt für einen geraden Leiter, der sich senkrecht zum Feld bewegt (Generatorprinzip).' },
      { t: 'bsp', title: 'Generator', task: 'Ein Leiter von 0,4 m Länge bewegt sich mit 5 m/s senkrecht durch ein Feld mit B = 0,8 T.', steps: [r`$u_i = B \cdot l \cdot v = 0{,}8\,\text{T} \cdot 0{,}4\,\text{m} \cdot 5\,\text{m/s}$`], result: r`$u_i = 1{,}6\,\text{V}$` },
      { t: 'calc', id: 'u-ind-spule' },
      { t: 'h', text: 'Lenzsche Regel' },
      { t: 'p', text: 'Die induzierte Spannung wirkt immer so, dass sie ihrer Ursache **entgegenwirkt**. Fließt Strom durch eine Spule, baut sich das Feld auf und in der Spule selbst wird eine Gegenspannung induziert. Sie bremst den Stromanstieg. Das nennt man **Selbstinduktion**.' },
      { t: 'formel', tex: r`u_L = L \cdot \frac{\Delta i}{\Delta t}\qquad L = \frac{N^2 \cdot \mu \cdot A}{l}`, vars: [[r`L`, 'Induktivität in Henry (H)'], [r`\Delta i / \Delta t`, 'Stromänderung pro Zeit in A/s']], note: '1 H bedeutet: Bei einer Stromänderung von 1 A in einer Sekunde entsteht 1 V.' },
      { t: 'calc', id: 'l-spule' },
      { t: 'warn', title: 'Abschaltspitzen', text: 'Wird der Strom durch eine Spule schlagartig unterbrochen (Relais, Schütz, Magnetventil), ändert er sich extrem schnell. Dabei entsteht eine **hohe Induktionsspannung**, die Kontakte verbrennen und Transistoren zerstören kann. Gegenmittel: eine **Freilaufdiode** parallel zur Spule (bei DC) oder ein RC-Glied/Varistor (bei AC).' },
      { t: 'tipp', title: 'Im Alltag', text: 'Dasselbe Prinzip steckt im Transformator (Primärfeld induziert in der Sekundärspule) und im Generator (Spule dreht sich im Feld). Beides kommt in den Kapiteln Drehstrom und Trafo vor.' }
    ]
  });

  L({
    id: 'kondensator', module: 'felder', title: 'Der Kondensator', minutes: 14,
    goals: ['Du erklärst, was ein Kondensator speichert.', 'Du berechnest Ladung, Energie und Ersatzkapazitäten.', 'Du verstehst die Zeitkonstante τ = R · C.'],
    blocks: [
      { t: 'analogie', text: 'Ein Kondensator ist wie ein Wasserbehälter mit einer elastischen Membran in der Mitte: Er nimmt Ladung auf, bis die Gegenspannung der Quellenspannung entspricht. Bei Gleichstrom sperrt er danach, bei Wechselstrom lässt er den Strom „durch“, weil er ständig lädt und entlädt.' },
      { t: 'formel', tex: r`C = \frac{Q}{U}\qquad C = \varepsilon_0 \cdot \varepsilon_r \cdot \frac{A}{d}\qquad W = \frac{1}{2} \cdot C \cdot U^2`, vars: [[r`C`, 'Kapazität in Farad (F)'], [r`Q`, 'gespeicherte Ladung in C'], [r`A`, 'Plattenfläche'], [r`d`, 'Plattenabstand'], [r`\varepsilon_0`, 'elektrische Feldkonstante 8,854·10⁻¹² As/(Vm)'], [r`\varepsilon_r`, 'Permittivitätszahl (Luft 1)']], note: 'Mehr Fläche, weniger Abstand oder ein besserer Isolierstoff: mehr Kapazität.' },
      { t: 'calc', id: 'q-cu' },
      { t: 'bsp', title: 'Energie', task: 'Ein 470-µF-Kondensator ist auf 24 V geladen.', steps: [r`$W = \frac{1}{2} \cdot 470\cdot10^{-6}\,\text{F} \cdot (24\,\text{V})^2$`], result: r`$W \approx 0{,}135\,\text{Ws}$` },
      { t: 'h', text: 'Schaltungen' },
      { t: 'formel', tex: r`C_{par} = C_1 + C_2 + C_3\qquad C_{reihe} = \frac{C_1 \cdot C_2}{C_1 + C_2}`, note: 'Beim Kondensator ist es genau umgekehrt wie beim Widerstand: Parallel addiert man die Kapazitäten, in Reihe wird die Gesamtkapazität kleiner.' },
      { t: 'h', text: 'Laden und Entladen' },
      { t: 'p', text: r`Über einen Widerstand lädt sich ein Kondensator nicht sofort, sondern wie eine Kurve. Die **Zeitkonstante** $\tau = R \cdot C$ bestimmt das Tempo: Nach 1τ sind 63 % erreicht, nach 5τ gilt er als voll (99,3 %).` },
      { t: 'widget', id: 'rclade' },
      { t: 'calc', id: 'tau-rc' },
      { t: 'warn', title: 'Geladene Kondensatoren', text: 'Große Kondensatoren (Netzteile, Frequenzumrichter, Kompensationsanlagen) können nach dem Abschalten **lebensgefährliche Spannung** halten. Vor dem Arbeiten entladen und die Entladezeit abwarten. Im Zweifel nachmessen.' },
      { t: 'tipp', title: 'Wo du ihn findest', text: 'Siebung im Netzteil, Anlaufkondensator am Einphasenmotor, Blindleistungskompensation, Entstörung, Zeitglieder.' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
