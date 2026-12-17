/* lessons-2.js – Wechselstrom, Drehstrom, Maschinen */
(function (g) {
  'use strict';
  const EL = g.EL, r = String.raw, L = x => EL.lessons.push(x);

  /* ================= WECHSELSTROM ================= */
  L({
    id: 'wechsel', module: 'wechselstrom', title: 'Wechselspannung: Sinus, Frequenz, Effektivwert', minutes: 14,
    goals: ['Du erklärst Periodendauer, Frequenz und Kreisfrequenz.', 'Du unterscheidest Scheitelwert und Effektivwert.', 'Du rechnest zwischen 230 V und 325 V um.'],
    blocks: [
      { t: 'p', text: 'Im Kraftwerk dreht sich ein Generator. Dabei entsteht eine Spannung, die als **Sinuskurve** schwingt: erst positiv, dann negativ, dann wieder positiv. Eine komplette Schwingung heißt **Periode**.' },
      { t: 'formel', tex: r`f = \frac{1}{T}\qquad \omega = 2\pi \cdot f`, vars: [[r`f`, 'Frequenz in Hertz (Hz) = Perioden pro Sekunde'], [r`T`, 'Periodendauer in s'], [r`\omega`, 'Kreisfrequenz in 1/s']], note: 'Netz in Europa: f = 50 Hz, T = 20 ms, ω ≈ 314 1/s.' },
      { t: 'calc', id: 'f-t' },
      { t: 'h', text: 'Scheitelwert und Effektivwert' },
      { t: 'p', text: 'Der **Scheitelwert** û ist der höchste Augenblickswert. Aber ein Wechselstrom liefert nicht dauernd den Höchstwert. Deshalb gibt man den **Effektivwert** an: Ein Wechselstrom mit dem Effektivwert 1 A erzeugt in einem Widerstand dieselbe Wärme wie ein Gleichstrom von 1 A. Alle Angaben wie „230 V“ sind Effektivwerte.' },
      { t: 'formel', tex: r`\hat{u} = \sqrt{2} \cdot U \approx 1{,}414 \cdot U`, note: 'Gilt nur für sinusförmige Größen.' },
      { t: 'bsp', title: 'Netzspannung', task: 'Wie groß ist der Scheitelwert der Steckdosenspannung 230 V?', steps: [r`$\hat{u} = \sqrt{2} \cdot 230\,\text{V} = 1{,}414 \cdot 230\,\text{V}$`], result: r`$\hat{u} \approx 325\,\text{V}$ (bei 400 V: ca. 566 V).` },
      { t: 'calc', id: 'scheitel' },
      { t: 'widget', id: 'wechsel' },
      { t: 'warn', title: 'Isolation und Spitzenwerte', text: 'Bauteile (Kondensatoren, Isolation) müssen den **Scheitelwert** aushalten, nicht nur den Effektivwert. Ein Kondensator „für 250 V~“ ist an 230 V~ knapp an der Grenze.' },
      { t: 'tipp', title: 'Messgeräte', text: 'Billige Multimeter messen den Effektivwert nur richtig bei Sinus. Bei verzerrten Kurven (Dimmer, Frequenzumrichter) brauchst du ein Gerät mit der Angabe „True RMS“.' }
    ]
  });

  L({
    id: 'wechselRLC', module: 'wechselstrom', title: 'Spule und Kondensator im Wechselstromkreis', minutes: 16,
    goals: ['Du berechnest induktiven und kapazitiven Blindwiderstand.', 'Du erklärst, warum Strom und Spannung zeitlich versetzt sind.', 'Du berechnest Scheinwiderstand und Phasenwinkel einer Reihenschaltung.'],
    blocks: [
      { t: 'p', text: 'Im Gleichstromkreis bremst nur der ohmsche Widerstand R. Im Wechselstromkreis bremsen Spulen und Kondensatoren zusätzlich, weil sie auf die Änderung reagieren. Dieser Widerstand heißt **Blindwiderstand** X und hängt von der Frequenz ab.' },
      { t: 'formel', tex: r`X_L = 2\pi \cdot f \cdot L\qquad X_C = \frac{1}{2\pi \cdot f \cdot C}`, vars: [[r`X_L`, 'induktiver Blindwiderstand in Ω'], [r`X_C`, 'kapazitiver Blindwiderstand in Ω'], [r`f`, 'Frequenz in Hz'], [r`L`, 'Induktivität in H'], [r`C`, 'Kapazität in F']], note: 'Spule: Je höher die Frequenz, desto größer der Widerstand (sperrt Wechselstrom hoher Frequenz). Kondensator: Je höher die Frequenz, desto kleiner der Widerstand (lässt ihn durch).' },
      { t: 'bsp', title: 'Blindwiderstände bei 50 Hz', task: 'Berechne X für eine Spule mit 0,1 H und einen Kondensator mit 100 µF.', steps: [r`$X_L = 2\pi \cdot 50\,\text{Hz} \cdot 0{,}1\,\text{H} = 31{,}4\,\Omega$`, r`$X_C = \frac{1}{2\pi \cdot 50 \cdot 100\cdot10^{-6}}\,\Omega = 31{,}8\,\Omega$`], result: 'Beide sind fast gleich groß. In einer Reihenschaltung aus dieser Spule und diesem Kondensator wäre man nahe an der Resonanz (siehe unten).' },
      { t: 'calc', id: 'xl' },
      { t: 'calc', id: 'xc' },
      { t: 'h', text: 'Phasenverschiebung' },
      { t: 'list', items: ['**Ohmscher Widerstand:** Strom und Spannung sind gleichzeitig am Maximum (φ = 0°).', '**Spule:** Der Strom kommt **später** als die Spannung (φ = +90° bei idealer Spule). Merkhilfe: **ELI** – bei der Induktivität (L) eilt die Spannung (E) dem Strom (I) voraus.', '**Kondensator:** Der Strom kommt **früher** als die Spannung (φ = −90°). Merkhilfe: **ICE** – beim Kondensator (C) eilt der Strom (I) der Spannung (E) voraus.'] },
      { t: 'widget', id: 'wechsel' },
      { t: 'h', text: 'Reihenschaltung aus R und X' },
      { t: 'formel', tex: r`Z = \sqrt{R^2 + X^2}\qquad \tan\varphi = \frac{X}{R}\qquad \cos\varphi = \frac{R}{Z}`, vars: [[r`Z`, 'Scheinwiderstand (Impedanz) in Ω'], [r`\varphi`, 'Phasenwinkel']], note: 'Widerstände mit 90° Versatz addiert man nicht direkt, sondern geometrisch wie die Seiten eines rechtwinkligen Dreiecks (Pythagoras).' },
      { t: 'bsp', title: 'Spule mit Wicklungswiderstand', task: r`Eine Spule hat $R = 30\,\Omega$ und $X_L = 40\,\Omega$ an 230 V.`, steps: [r`$Z = \sqrt{30^2 + 40^2}\,\Omega = 50\,\Omega$`, r`$I = \frac{U}{Z} = \frac{230\,\text{V}}{50\,\Omega} = 4{,}6\,\text{A}$`, r`$\cos\varphi = \frac{R}{Z} = \frac{30}{50} = 0{,}6$, also $\varphi \approx 53{,}1°$`], result: r`Der Strom hinkt der Spannung um ca. 53° hinterher (induktiv).` },
      { t: 'calc', id: 'z-reihe' },
      { t: 'h', text: 'Resonanz' },
      { t: 'p', text: r`Haben Spule und Kondensator bei einer bestimmten Frequenz denselben Blindwiderstand, heben sie sich in der Reihenschaltung auf. Dann bleibt nur R übrig und der Strom wird maximal. Das ist die **Resonanz**. Im Reihenschwingkreis können dann Teilspannungen weit über der Quellenspannung liegen.` },
      { t: 'formel', tex: r`f_0 = \frac{1}{2\pi \cdot \sqrt{L \cdot C}}`, note: 'Anwendung: Funkempfänger (Abstimmen), Filter, aber auch unerwünschte Resonanzen in Netzen mit Kompensation und Frequenzumrichtern.' }
    ]
  });

  L({
    id: 'wirkleistung', module: 'wechselstrom', title: 'Wirk-, Blind- und Scheinleistung, cos φ, Kompensation', minutes: 18,
    goals: ['Du unterscheidest P, Q und S und kennst die Einheiten.', 'Du berechnest Leistungen mit dem Leistungsdreieck.', 'Du dimensionierst eine einfache Blindleistungskompensation.'],
    blocks: [
      { t: 'analogie', title: 'Das Bier-Bild', text: 'Im Glas ist das **Bier** (Wirkleistung P, die du nutzen kannst) und der **Schaum** (Blindleistung Q, die nur hin- und herschwappt). Das ganze Glas ist die **Scheinleistung S**, die das Netz liefern muss.' },
      { t: 'illu', id: 'leistungsdreieck', cap: 'Das Leistungsdreieck: P, Q und S stehen im Verhältnis eines rechtwinkligen Dreiecks.' },
      { t: 'table', head: ['Leistung', 'Zeichen', 'Einheit', 'Bedeutung'], rows: [
        ['Wirkleistung', 'P', 'W (Watt)', 'wird in Wärme, Arbeit oder Licht umgesetzt'],
        ['Blindleistung', 'Q', 'var', 'pendelt zwischen Quelle und Spule/Kondensator (baut Felder auf)'],
        ['Scheinleistung', 'S', 'VA (Voltampere)', 'U mal I, bestimmt Leitungen und Trafos']] },
      { t: 'formel', tex: r`S = U \cdot I\qquad P = U \cdot I \cdot \cos\varphi\qquad Q = U \cdot I \cdot \sin\varphi`, vars: [[r`\cos\varphi`, 'Leistungsfaktor (Wirkleistung zu Scheinleistung)']], note: r`$S^2 = P^2 + Q^2$ und $\cos\varphi = P/S$. Auf dem Typenschild steht der cos φ des Motors.` },
      { t: 'bsp', title: 'Einphasiger Motor', task: 'Ein Motor nimmt an 230 V einen Strom von 10 A auf, cos φ = 0,8.', steps: [r`$S = 230\,\text{V} \cdot 10\,\text{A} = 2300\,\text{VA}$`, r`$P = S \cdot \cos\varphi = 2300 \cdot 0{,}8 = 1840\,\text{W}$`, r`$\sin\varphi = 0{,}6$, also $Q = 2300 \cdot 0{,}6 = 1380\,\text{var}$`], result: 'Probe: 1840² + 1380² = 2300². Der Motor leistet 1,84 kW, belastet das Netz aber mit 2,3 kVA.' },
      { t: 'calc', id: 'p-wirk' },
      { t: 'h', text: 'Warum Blindleistung stört' },
      { t: 'p', text: 'Blindleistung leistet keine Arbeit, aber der Blindstrom fließt trotzdem durch Leitungen, Trafos und Sicherungen. Er erzeugt dort Verluste, belastet die Querschnitte und der Netzbetreiber stellt ihn Großverbrauchern in Rechnung. Deshalb **kompensiert** man: Ein Kondensator liefert die induktive Blindleistung der Motoren lokal.' },
      { t: 'formel', tex: r`Q_C = P \cdot (\tan\varphi_1 - \tan\varphi_2)`, vars: [[r`\varphi_1`, 'Winkel vor der Kompensation'], [r`\varphi_2`, 'Zielwinkel (z. B. cos φ = 0,95)']] },
      { t: 'bsp', title: 'Kompensation', task: 'Eine Anlage mit P = 30 kW und cos φ₁ = 0,7 soll auf cos φ₂ = 0,95 kompensiert werden (Drehstrom 400 V, Kondensatoren im Dreieck).', steps: [r`$\tan\varphi_1 = 1{,}020$, $\tan\varphi_2 = 0{,}329$`, r`$Q_C = 30\,\text{kW} \cdot (1{,}020 - 0{,}329) = 20{,}7\,\text{kvar}$`, r`$C = \frac{Q_C}{3 \cdot \omega \cdot U^2} = \frac{20745}{3 \cdot 314{,}2 \cdot 400^2}\,\text{F} \approx 138\,\mu\text{F}$ je Zweig`], result: r`Der Strom sinkt von $I_1 = \frac{30000}{\sqrt{3}\cdot 400 \cdot 0{,}7} = 61{,}9\,\text{A}$ auf $I_2 \approx 45{,}6\,\text{A}$.` },
      { t: 'widget', id: 'kompensation' },
      { t: 'warn', title: 'Nicht überkompensieren', text: 'Zu viel Kapazität kippt die Blindleistung ins Kapazitive. Außerdem können Kondensatoren mit Oberschwingungen (Umrichter, Netzteile) Resonanzen bilden. Dann nimmt man **verdrosselte** Anlagen. Das plant eine Elektrofachkraft.' }
    ]
  });

  /* ================= DREHSTROM ================= */
  L({
    id: 'drehstrom', module: 'drehstrom', title: 'Drehstrom: drei Phasen verstehen', minutes: 16,
    goals: ['Du erklärst, wie Drehstrom entsteht und warum man ihn nutzt.', 'Du rechnest mit Außenleiterspannung und Strangspannung.', 'Du berechnest Leistung und Strom im Drehstromnetz.'],
    blocks: [
      { t: 'p', text: '**Drehstrom** besteht aus drei Wechselspannungen gleicher Frequenz, die um je **120°** zeitlich versetzt sind. Die drei Außenleiter heißen **L1, L2, L3**, dazu kommt der Neutralleiter **N** und der Schutzleiter **PE**.' },
      { t: 'illu', id: 'drehstrom', cap: 'Drei Sinuskurven, je 120° versetzt, in den Farben der Außenleiter.' },
      { t: 'list', items: ['Zu jedem Zeitpunkt ist die **Summe der drei Spannungen null**. Sind die Lasten gleich, ist der **Summenstrom** im N-Leiter null.', 'Die Leistung schwankt nicht (wie bei Einphasenwechselstrom), sondern ist konstant. Motoren laufen ruhig.', 'Drehstrom erzeugt in der Maschine ein **Drehfeld**: ein Motor läuft ohne Anlaufhilfe an.', 'Für gleiche Leistung braucht man weniger Kupfer als bei Wechselstrom.'] },
      { t: 'h', text: 'Zwei Spannungen im 400-V-Netz' },
      { t: 'formel', tex: r`U_{L} = \sqrt{3} \cdot U_{Str}\qquad 400\,\text{V} = \sqrt{3} \cdot 230\,\text{V}`, vars: [[r`U_L`, 'Außenleiterspannung (zwischen zwei Außenleitern), im Netz 400 V'], [r`U_{Str}`, 'Strangspannung (Außenleiter gegen N), 230 V']], note: r`$\sqrt{3} \approx 1{,}732$. Die Spannung zwischen zwei Außenleitern ist nicht doppelt, sondern nur 1,73-fach, weil die Sinuskurven zeitlich versetzt sind.` },
      { t: 'calc', id: 'ul-ustr' },
      { t: 'h', text: 'Leistung im Drehstromnetz' },
      { t: 'formel', tex: r`P = \sqrt{3} \cdot U \cdot I \cdot \cos\varphi\qquad S = \sqrt{3} \cdot U \cdot I\qquad Q = \sqrt{3} \cdot U \cdot I \cdot \sin\varphi`, vars: [[r`U`, 'Außenleiterspannung (Netz: 400 V)'], [r`I`, 'Leiterstrom (Strom in einem Außenleiter)']], note: 'Gilt für gleichmäßig (symmetrisch) belastete Außenleiter, bei Stern und Dreieck.' },
      { t: 'bsp', title: 'Motorstrom', task: 'Ein Drehstrommotor nimmt 4 kW auf, cos φ = 0,82, am 400-V-Netz.', steps: [r`$I = \frac{P}{\sqrt{3} \cdot U \cdot \cos\varphi}$`, r`$I = \frac{4000\,\text{W}}{1{,}732 \cdot 400\,\text{V} \cdot 0{,}82}$`], result: r`$I \approx 7{,}04\,\text{A}$` },
      { t: 'calc', id: 'p-drehstrom' },
      { t: 'merke', text: 'Merke dir für 400 V grob: Pro kW aufgenommener Leistung fließen etwa **1,5 bis 2 A** (je nach cos φ). Das ist eine schnelle Plausibilitätsprobe.' },
      { t: 'tipp', title: 'Drehfeld ausprobieren', text: 'Im Kapitel Maschinen siehst du, wie die drei Ströme zusammen ein umlaufendes Magnetfeld bilden.' }
    ]
  });

  L({
    id: 'sterndreieck', module: 'drehstrom', title: 'Stern- und Dreieckschaltung, Klemmbrett', minutes: 16,
    goals: ['Du zeichnest Stern- und Dreieckschaltung und nennst die Beziehungen.', 'Du schaltest ein Klemmbrett richtig.', 'Du rechnest den Unterschied der Leistung zwischen Stern und Dreieck.'],
    blocks: [
      { t: 'p', text: 'Die drei Wicklungen (Stränge) eines Motors oder Verbrauchers kannst du auf zwei Arten verschalten. Beide hängen an denselben drei Außenleitern, aber die Spannung am einzelnen Strang ist verschieden.' },
      { t: 'illu', id: 'sternDreieck', cap: 'Links Stern (Strang an 230 V), rechts Dreieck (Strang an 400 V).' },
      { t: 'table', head: ['', 'Sternschaltung (Y)', 'Dreieckschaltung (Δ)'], rows: [
        ['Strangspannung', r`$U_{Str} = U_L / \sqrt{3}$ (230 V)`, r`$U_{Str} = U_L$ (400 V)`],
        ['Strangstrom', r`$I_{Str} = I_L$`, r`$I_{Str} = I_L / \sqrt{3}$`],
        ['Leistung bei gleichem Netz', 'P_Y', r`$P_\Delta = 3 \cdot P_Y$`]] },
      { t: 'bsp', title: 'Drei Heizwiderstände', task: 'Drei Heizwiderstände von je 100 Ω hängen an 400 V. Vergleiche Stern und Dreieck.', steps: [r`Stern: $U_{Str} = 230{,}9\,\text{V}$, $I = 2{,}31\,\text{A}$, $P = 3 \cdot 230{,}9 \cdot 2{,}31 = 1600\,\text{W}$`, r`Dreieck: $U_{Str} = 400\,\text{V}$, $I_{Str} = 4\,\text{A}$, $I_L = 6{,}93\,\text{A}$, $P = 3 \cdot 400 \cdot 4 = 4800\,\text{W}$`], result: 'Im Dreieck setzt dieselbe Last die **dreifache** Leistung um. Deshalb darf man einen Motor nicht in der falschen Schaltung betreiben.' },
      { t: 'h', text: 'Das Klemmbrett des Motors' },
      { t: 'p', text: 'Auf dem Typenschild steht z. B. „400/690 V, Δ/Y“. Das heißt: Bei **400 V Netz** schaltest du den Motor im **Dreieck** (jede Wicklung bekommt 400 V). An einem 690-V-Netz müsste man ihn im Stern schalten. Die Stränge heißen U1–U2, V1–V2, W1–W2.' },
      { t: 'illu', id: 'klemmbrett', cap: 'Klemmbrett: Stern mit einer waagerechten Brücke, Dreieck mit drei senkrechten Brücken.' },
      { t: 'tipp', title: 'Eselsbrücke', text: 'Stern: Die **drei Enden (2er-Klemmen oben)** werden verbunden, der Stern ist ein gemeinsamer Punkt. Dreieck: Jedes Ende wird mit dem Anfang der **nächsten** Wicklung verbunden (senkrechte Brücken U1-W2, V1-U2, W1-V2).' },
      { t: 'h', text: 'Stern-Dreieck-Anlauf' },
      { t: 'p', text: 'Ein Motor, der für Dreieck gebaut ist (400 V), wird zum Anlauf kurz im **Stern** betrieben. Jede Wicklung bekommt nur 230 V. Dadurch sinken Anlaufstrom und Anlaufmoment auf **ein Drittel**. Nach einigen Sekunden schaltet ein Zeitrelais auf Dreieck um.' },
      { t: 'formel', tex: r`I_{Y} = \frac{I_{\Delta}}{3}\qquad M_{Y} = \frac{M_{\Delta}}{3}`, note: 'Der Netzstrom beim Anlauf im Stern ist ein Drittel des Stroms bei direktem Anlauf im Dreieck. Das schont das Netz. Nachteil: Auch das Drehmoment ist nur ein Drittel, deshalb nur für Leeranlauf oder leichten Anlauf (z. B. Lüfter, Pumpe).' },
      { t: 'calc', id: 'y-d-strom' }
    ]
  });

  L({
    id: 'sternpunkt', module: 'drehstrom', title: 'Sternpunktverschiebung und Neutralleiter', minutes: 16,
    goals: ['Du erklärst, wozu der Neutralleiter da ist.', 'Du erklärst, was bei einem Neutralleiterbruch passiert.', 'Du weißt, warum der N-Leiter nie eine Sicherung bekommt.'],
    blocks: [
      { t: 'p', text: 'Viele Verbraucher im Haus (Lampen, Steckdosen) laufen an **230 V**, also zwischen einem Außenleiter und dem Neutralleiter N. Die Verbraucher verteilt man auf L1, L2 und L3. Sind sie ungleich belastet, fließt im N-Leiter der **Differenzstrom**.' },
      { t: 'h', text: 'Was macht der Neutralleiter?' },
      { t: 'p', text: 'Der N-Leiter verbindet den **Sternpunkt der Verbraucher** mit dem Sternpunkt der Quelle (Trafo). Er hält den Sternpunkt der Last auf dem Potenzial der Quelle (0 V). Dann bekommt jeder Verbraucher stabil 230 V, egal wie die anderen belastet sind.' },
      { t: 'h', text: 'Was passiert, wenn der Neutralleiter unterbrochen ist?' },
      { t: 'p', text: 'Ohne N-Leiter sind die Verbraucher zwischen den Außenleitern in einer Reihen- und Parallelschaltung verschaltet, der Sternpunkt kann „wandern“. Das ist die **Sternpunktverschiebung**. Die Spannung teilt sich im Verhältnis der Widerstände auf. Der **kleinere Verbraucher** (größerer Widerstand, kleinere Leistung) bekommt dann **mehr** als 230 V.' },
      { t: 'widget', id: 'sternpunkt' },
      { t: 'bsp', title: 'Lampe gegen zwei Heizer', task: 'An L1 hängt eine 60-W-Lampe, an L2 und L3 je ein Heizer mit 2000 W (jeweils auf 230 V bezogen). Der N-Leiter bricht.', steps: [r`Die beiden Heizer liegen jetzt in Reihe an 400 V (L2–L3): je 200 V.`, r`Der Sternpunkt verschiebt sich um ca. 110 V in Richtung L2/L3.`, r`Die Lampe liegt zwischen L1 und dem verschobenen Sternpunkt: ca. 340 V statt 230 V.`], result: 'Die 60-W-Lampe wird mit ca. 340 V betrieben und brennt durch. Teure Geräte (Netzteile, Elektronik) an dieser Phase können beschädigt werden, es besteht Brandgefahr.' },
      { t: 'danger', title: 'Konsequenzen', text: 'Ein Neutralleiterbruch kann **Überspannung an Verbrauchern** verursachen und führt zu Bränden. Deshalb: **Im N-Leiter keine Sicherung und keinen einpoligen Schalter.** Klemmen am N-Leiter immer fest anziehen. Bei Verdacht auf Spannungsschwankungen (Lampen flackern, manche Geräte zu hell) zuerst den N-Leiter prüfen.' },
      { t: 'h', text: 'Rechnen' },
      { t: 'p', text: r`Die Spannung des verschobenen Sternpunkts folgt aus den Leitwerten $Y_i = 1/R_i$ und den Strangspannungen (als Zeiger, also mit Betrag **und** Winkel):` },
      { t: 'formel', tex: r`U_{N'} = \frac{Y_1 \cdot U_1 + Y_2 \cdot U_2 + Y_3 \cdot U_3}{Y_1 + Y_2 + Y_3}`, note: r`Die Werte $U_1, U_2, U_3$ sind Zeiger (um 120° versetzt). Bei gleichen Leitwerten ergibt sich $U_{N'} = 0$.` },
      { t: 'tipp', title: 'Praxis: gleichmäßig verteilen', text: 'Verteile Verbraucher so gleichmäßig wie möglich auf L1, L2, L3. Dann ist der Strom im N-Leiter klein. Aber Vorsicht: Nichtlineare Verbraucher (LED-Netzteile, Schaltnetzteile) erzeugen Oberschwingungen der 3. Ordnung, die sich im N-Leiter **addieren**, auch bei gleichmäßiger Verteilung. Der N-Leiter kann dann so viel Strom führen wie ein Außenleiter oder mehr.' }
    ]
  });

  L({
    id: 'netzformen', module: 'drehstrom', title: 'Netzformen: TN-S, TN-C-S, TT, IT', minutes: 18,
    goals: ['Du liest die Buchstaben einer Netzform richtig.', 'Du erkennst die Netzformen im Bild.', 'Du kennst die Schutzbedingung in TN- und TT-Netzen.'],
    blocks: [
      { t: 'p', text: 'Die **Netzform** beschreibt, wie der Sternpunkt des Trafos geerdet ist und wie die Körper (Metallgehäuse) der Verbraucher geerdet sind. Sie bestimmt, wie der Fehlerstrom fließt und wie abgeschaltet wird.' },
      { t: 'h', text: 'Die Buchstaben' },
      { t: 'table', head: ['Stelle', 'Buchstabe', 'Bedeutung'], rows: [
        ['1. (Quelle)', 'T', 'terre = Erde: Sternpunkt der Quelle direkt geerdet'],
        ['1. (Quelle)', 'I', 'isolé = isoliert: Sternpunkt nicht oder nur hochohmig geerdet'],
        ['2. (Körper)', 'T', 'Körper der Anlage direkt mit Erde verbunden (eigener Erder)'],
        ['2. (Körper)', 'N', 'Körper mit dem Sternpunkt der Quelle verbunden (über PE oder PEN)'],
        ['3./4.', 'S', 'N und PE getrennt (separate)'],
        ['3./4.', 'C', 'N und PE kombiniert (combined) zum PEN']] },
      { t: 'h', text: 'TN-S: getrennt in der ganzen Anlage' },
      { t: 'illu', id: 'netz_tns', cap: 'TN-S: Neutralleiter und Schutzleiter laufen durchgehend getrennt.' },
      { t: 'h', text: 'TN-C-S: erst kombiniert, dann getrennt' },
      { t: 'illu', id: 'netz_tncs', cap: 'TN-C-S: Im Netz ein PEN-Leiter, im Haus (ab Hausanschluss) getrennt in N und PE.' },
      { t: 'p', text: 'Das ist die **häufigste Form** im deutschen Niederspannungsnetz. Der PEN wird im Hausanschlusskasten oder Zählerplatz einmal in N und PE aufgeteilt. **Danach dürfen N und PE nie wieder verbunden werden.** Sonst fließt Betriebsstrom über PE, Rohre und Schirme.' },
      { t: 'h', text: 'TT: eigener Erder in der Anlage' },
      { t: 'illu', id: 'netz_tt', cap: 'TT: Quelle und Anlage haben getrennte Erder. Der Fehlerstrom fließt durch das Erdreich.' },
      { t: 'p', text: r`Der Erdschlussstrom ist wegen des hohen Erdreichwiderstands klein, daher löst ein LS oft nicht aus. Deshalb schützt man im TT-Netz mit **RCD**. Bedingung: $R_A \cdot I_{\Delta n} \le 50\,\text{V}$. Mit einem 30-mA-RCD darf $R_A$ bis ca. 1667 Ω groß sein.` },
      { t: 'h', text: 'IT: isoliertes Netz' },
      { t: 'illu', id: 'netz_it', cap: 'IT: Sternpunkt nicht geerdet, Isolationsüberwachung meldet den ersten Fehler.' },
      { t: 'p', text: 'Ein erster Körperschluss führt nur zu einem kleinen Strom, die Anlage läuft weiter. Eine **Isolationsüberwachung** meldet den Fehler. Man setzt IT dort ein, wo ein Ausfall gefährlich oder teuer wäre (Operationssäle, Prozessanlagen, Bergbau).' },
      { t: 'bsp', title: 'Beispiel: TT-Netz mit RCD', task: 'In einem TT-Netz soll ein 300-mA-RCD (selektiv, als Brandschutz) verwendet werden. Wie groß darf der Erdungswiderstand R_A höchstens sein?', steps: [r`Bedingung: $R_A \cdot I_{\Delta n} \le 50\,\text{V}$`, r`$R_A \le \frac{50\,\text{V}}{0{,}3\,\text{A}}$`], result: r`$R_A \le 167\,\Omega$. Mit einem 30-mA-RCD wären es 1667 Ω: Je empfindlicher der RCD, desto größer der zulässige Erdungswiderstand.` },
      { t: 'calc', id: 'ra-tt' },
      { t: 'h', text: 'Abschaltbedingungen (Richtwerte)' },
      { t: 'table', head: ['Netz', 'Bedingung', 'Typische Abschaltzeit'], rows: [
        ['TN', r`$Z_s \cdot I_a \le U_0$ (Schleifenimpedanz mal Abschaltstrom höchstens 230 V)`, '0,4 s (Steckdosenkreise bis 32 A), 5 s (Verteilerstromkreise)'],
        ['TT', r`$R_A \cdot I_a \le 50\,\text{V}$`, '0,2 s (Endstromkreise bis 32 A), 1 s'],
        ['IT', 'beim ersten Fehler keine Abschaltung, beim zweiten wie TN oder TT', 'abhängig von der Anlage']] },
      { t: 'warn', title: 'Aktuelle Norm', text: 'Die Abschaltzeiten und Querschnitte für den PEN-Leiter (mindestens 10 mm² Kupfer) stammen aus DIN VDE 0100-410 und -540. Richtwerte für das Lernen, die verbindliche Quelle ist immer die aktuelle Norm.' }
    ]
  });

  /* ================= MASCHINEN ================= */
  L({
    id: 'trafo', module: 'maschinen', title: 'Der Transformator', minutes: 14,
    goals: ['Du erklärst Aufbau und Wirkungsweise eines Trafos.', 'Du rechnest Spannung, Strom und Windungszahl.', 'Du kennst Verluste und die Kurzschlussspannung.'],
    blocks: [
      { t: 'p', text: 'Ein **Transformator** wandelt Wechselspannung in eine andere Wechselspannung gleicher Frequenz um, ohne bewegte Teile. Er funktioniert nur mit Wechselspannung: Das wechselnde Magnetfeld der Primärwicklung induziert in der Sekundärwicklung die Spannung.' },
      { t: 'illu', id: 'trafo', cap: 'Zwei Wicklungen auf einem gemeinsamen Eisenkern.' },
      { t: 'formel', tex: r`\frac{U_1}{U_2} = \frac{N_1}{N_2} = ü\qquad \frac{I_1}{I_2} = \frac{N_2}{N_1}`, vars: [[r`U_1, U_2`, 'Primär- und Sekundärspannung'], [r`N_1, N_2`, 'Windungszahlen'], [r`I_1, I_2`, 'Primär- und Sekundärstrom']], note: 'ü = Übersetzungsverhältnis. Mehr Windungen = mehr Spannung, aber weniger Strom. Die Leistung bleibt (ideal) gleich: U₁·I₁ = U₂·I₂.' },
      { t: 'widget', id: 'trafo' },
      { t: 'bsp', title: 'Klingeltrafo', task: 'Ein Trafo hat 1000 Windungen primär und wird an 230 V betrieben. Er soll 24 V liefern und 5 A abgeben.', steps: [r`$N_2 = N_1 \cdot \frac{U_2}{U_1} = 1000 \cdot \frac{24}{230} \approx 104$`, r`$I_1 = I_2 \cdot \frac{N_2}{N_1} = 5\,\text{A} \cdot \frac{104}{1000} \approx 0{,}52\,\text{A}$`], result: 'Sekundär 104 Windungen. Der Netzstrom beträgt nur ca. 0,5 A (die Leistung von 120 VA ist gleich).' },
      { t: 'calc', id: 'uebersetzung' },
      { t: 'h', text: 'Verluste' },
      { t: 'list', items: ['**Eisenverluste** (Umkehr der Magnetisierung und Wirbelströme im Kern): immer vorhanden, sobald der Trafo am Netz hängt. Das Blech wird deshalb dünn, isoliert und geschichtet.', '**Kupferverluste** $P = I^2 \\cdot R$ in den Wicklungen: wachsen mit dem Quadrat des Stroms (Belastung).'] },
      { t: 'h', text: 'Leerlauf und Kurzschluss' },
      { t: 'p', text: 'Im **Leerlauf** (sekundär offen) fließt nur der kleine Magnetisierungsstrom. Im **Kurzschluss** fließt ein sehr hoher Strom. Wie hoch, verrät die **relative Kurzschlussspannung** $u_k$ auf dem Typenschild (z. B. 4 %).' },
      { t: 'formel', tex: r`I_{k} = I_{N} \cdot \frac{100\,\%}{u_{k}}`, note: 'Dauerkurzschlussstrom. Je kleiner u_k, desto größer der Kurzschlussstrom, aber desto steifer ist die Spannung bei Belastung.' },
      { t: 'bsp', title: 'Ortsnetztrafo', task: 'Ein Trafo hat S = 400 kVA, sekundär 400 V, u_k = 4 %.', steps: [r`$I_N = \frac{S}{\sqrt{3} \cdot U} = \frac{400000}{1{,}732 \cdot 400} = 577\,\text{A}$`, r`$I_k = 577\,\text{A} \cdot \frac{100}{4} = 14{,}4\,\text{kA}$`], result: 'Die Schaltgeräte hinter diesem Trafo müssen mindestens 14,4 kA Kurzschlussstrom beherrschen (Schaltvermögen).' },
      { t: 'h', text: 'Besondere Trafos' },
      { t: 'list', items: ['**Trenntransformator:** galvanische Trennung (1:1), kein direkter Zugriff auf Erde. Schutz durch Schutztrennung.', '**Sicherheitstransformator:** Ausgang Schutzkleinspannung (bis 50 V AC), kurzschlussfest.', '**Spartransformator:** Eine Wicklung für beide Seiten, sparsam, aber keine Trennung.', '**Drehstromtransformator:** drei Wicklungspaare, Schaltgruppe z. B. Dyn5 (Dreieck primär, Stern mit herausgeführtem Sternpunkt sekundär).'] }
    ]
  });

  L({
    id: 'asm', module: 'maschinen', title: 'Drehstrom-Asynchronmotor', minutes: 18,
    goals: ['Du erklärst Aufbau und Wirkungsweise des Käfigläufermotors.', 'Du rechnest Drehzahl, Schlupf und Drehmoment.', 'Du liest ein Motor-Typenschild.'],
    blocks: [
      { t: 'p', text: 'Der **Asynchronmotor** ist der meistgenutzte Industriemotor: robust, wartungsarm und günstig. Der **Ständer (Stator)** trägt drei Wicklungen, die ein **Drehfeld** erzeugen. Der **Läufer (Rotor)** besteht beim Käfigläufer aus Stäben, die an den Enden kurzgeschlossen sind. Das Drehfeld induziert im Läufer Ströme, die ein Magnetfeld erzeugen und so den Läufer mitziehen.' },
      { t: 'widget', id: 'drehfeld' },
      { t: 'h', text: 'Drehzahl und Schlupf' },
      { t: 'formel', tex: r`n_s = \frac{60 \cdot f}{p}\qquad s = \frac{n_s - n}{n_s}`, vars: [[r`n_s`, 'Drehfelddrehzahl (synchrone Drehzahl) in 1/min'], [r`f`, 'Netzfrequenz (50 Hz)'], [r`p`, 'Polpaarzahl'], [r`n`, 'Läuferdrehzahl in 1/min'], [r`s`, 'Schlupf (oft in %)']], note: 'Der Läufer dreht sich immer etwas langsamer als das Feld (asynchron), sonst würde keine Spannung induziert und kein Moment entstehen.' },
      { t: 'table', head: ['Polpaare p', 'Polzahl', 'Drehfeld bei 50 Hz', 'Läufer ca.'], rows: [['1', '2', '3000 1/min', '2800 bis 2950'], ['2', '4', '1500 1/min', '1400 bis 1480'], ['3', '6', '1000 1/min', '930 bis 980'], ['4', '8', '750 1/min', '700 bis 735']] },
      { t: 'bsp', title: 'Schlupf', task: 'Ein vierpoliger Motor (p = 2) läuft bei 50 Hz mit 1440 1/min.', steps: [r`$n_s = \frac{60 \cdot 50}{2} = 1500\,\text{1/min}$`, r`$s = \frac{1500 - 1440}{1500} = 0{,}04$`], result: r`$s = 4\,\%$` },
      { t: 'calc', id: 'schlupf' },
      { t: 'h', text: 'Drehmoment und Leistung' },
      { t: 'formel', tex: r`M = \frac{P_{ab}}{2\pi \cdot n} = \frac{9550 \cdot P_{ab}}{n}`, vars: [[r`M`, 'Drehmoment in Nm'], [r`P_{ab}`, 'abgegebene Wellenleistung in kW'], [r`n`, 'Drehzahl in 1/min']], note: 'Die Zahl 9550 gilt nur, wenn P in kW und n in 1/min eingesetzt werden. Sonst: M = P / (2π · n) mit P in W und n in 1/s.' },
      { t: 'bsp', title: 'Motor-Moment', task: 'Ein Motor gibt 4 kW bei 1440 1/min ab.', steps: [r`$M = \frac{9550 \cdot 4}{1440}\,\text{Nm}$`], result: r`$M \approx 26{,}5\,\text{Nm}$` },
      { t: 'calc', id: 'moment' },
      { t: 'h', text: 'Typenschild lesen' },
      { t: 'table', head: ['Angabe', 'Bedeutung'], rows: [
        ['P = 4 kW', 'abgegebene **Wellenleistung** (nicht die aufgenommene)'],
        ['400/690 V Δ/Y', '400 V Netz: Dreieck; 690 V Netz: Stern'],
        ['I = 8,3 A / 4,8 A', 'Nennstrom bei 400 V (Dreieck) / bei 690 V (Stern)'],
        ['cos φ = 0,82', 'Leistungsfaktor bei Nennlast'],
        ['n = 1440 1/min', 'Nenndrehzahl, daraus Polzahl und Schlupf ablesbar'],
        ['η', 'Wirkungsgrad, daraus aufgenommene Leistung P_zu = P_ab / η'],
        ['IP55', 'Schutzart (staub- und strahlwassergeschützt)'],
        ['Isol.-Kl. F', 'Isolierstoffklasse (Grenztemperatur 155 °C)'],
        ['S1', 'Betriebsart Dauerbetrieb']] },
      { t: 'tipp', title: 'Drehrichtung ändern', text: 'Tausche zwei beliebige Außenleiter am Motor, das Drehfeld läuft dann rückwärts. Im Schaltplan macht das die Wendeschaltung mit zwei Schützen (Verriegelung nötig!).' },
      { t: 'warn', title: 'Motorschutz', text: 'Motoren schützt man gegen Überlast mit einem Motorschutzschalter oder einem thermischen Überstromrelais (eingestellt auf den **Nennstrom** am Typenschild) und oft zusätzlich mit Kaltleiterfühlern (PTC) in der Wicklung.' }
    ]
  });

  L({
    id: 'anlauf', module: 'maschinen', title: 'Anlassverfahren und Drehzahlsteuerung', minutes: 12,
    goals: ['Du nennst die vier Anlassverfahren und ihre Vor- und Nachteile.', 'Du erklärst, wie ein Frequenzumrichter die Drehzahl verstellt.'],
    blocks: [
      { t: 'p', text: 'Beim Einschalten eines Asynchronmotors fließt ein **Anlaufstrom** von etwa dem 4- bis 8-fachen Nennstrom. Das belastet Netz und Schutzorgane. Je nach Last wählt man ein Anlassverfahren.' },
      { t: 'table', head: ['Verfahren', 'Prinzip', 'Vorteil', 'Nachteil'], rows: [
        ['Direkt', 'Schütz schaltet den Motor direkt ans Netz', 'einfach, volles Moment', 'hoher Anlaufstrom (4–8 · IN)'],
        ['Stern-Dreieck', 'erst Stern, dann Dreieck', 'Anlaufstrom und Moment nur ⅓', 'nur bei Motoren, die im Dreieck am Netz laufen; Umschaltstromstoß'],
        ['Sanftanlauf', 'Halbleiter (Thyristoren) erhöhen die Spannung langsam', 'stufenloser, ruckfrei, einstellbar', 'weniger Anlaufmoment, Oberschwingungen'],
        ['Frequenzumrichter', 'Spannung und Frequenz werden gemeinsam verstellt', 'Drehzahl stufenlos regelbar, hohes Moment bei kleinem Strom', 'teurer, Störungen (EMV), Oberschwingungen, besondere RCD-Typen'],
        ['Schleifringläufer', 'Läuferwiderstände (Anlasser)', 'hohes Anlaufmoment bei kleinem Strom', 'Verschleiß an Schleifringen, aufwendiger']] },
      { t: 'illu', id: 'anlaufstrom', cap: 'Typische Anlaufströme der Verfahren (Richtwerte, Vielfache des Nennstroms).' },
      { t: 'h', text: 'Drehzahlsteuerung mit Frequenzumrichter' },
      { t: 'p', text: r`Weil $n_s = 60 \cdot f / p$ gilt, stellt man mit der **Frequenz** die Drehzahl ein. Damit der Motor nicht übersättigt, wird die Spannung im gleichen Verhältnis geändert (U/f = konstant). Der Umrichter wandelt Netz-AC in Gleichstrom (Gleichrichter und Zwischenkreis-Kondensator) und erzeugt aus diesem per IGBT mit Pulsweitenmodulation (PWM) wieder ein Drehspannungssystem mit variabler Frequenz.` },
      { t: 'bsp', title: 'Drehzahl durch Frequenz', task: 'Ein vierpoliger Motor soll mit rund der halben Drehzahl laufen.', steps: [r`$n_s = \frac{60 \cdot f}{2}$, bei f = 25 Hz: $n_s = 750\,\text{1/min}$`], result: 'Bei 25 Hz dreht das Feld mit 750 1/min (Läufer etwas darunter).' },
      { t: 'warn', title: 'Frequenzumrichter in der Praxis', text: 'Nach dem Abschalten bleibt der Zwischenkreis geladen (Wartezeit laut Gerät beachten, oft 5 Minuten oder mehr). Fehlerströme sind nicht sinusförmig: Dafür braucht man oft einen allstromsensitiven RCD **Typ B**. Die Motorleitung ist geschirmt zu verlegen (EMV).' },
      { t: 'h', text: 'Steuern der Drehrichtung' },
      { t: 'p', text: 'Mit zwei Schützen (rechts und links) und vertauschten Außenleitern L1 und L2 wird die Drehrichtung umgekehrt. Beide Schütze dürfen nie gleichzeitig anziehen (Kurzschluss zwischen den Phasen). Deshalb **verriegelt** man sie elektrisch über Öffnerkontakte (siehe Lektion Schütz).' }
    ]
  });
})(typeof window !== 'undefined' ? window : globalThis);
