/* lessons-0.js – Einstieg ganz von vorn, ohne Formeln */
(function (g) {
  'use strict';
  const EL = g.EL, L = x => EL.lessons.push(x);

  L({
    id: 'elektrizitaet', module: 'grundlagen', title: 'Was ist Elektrizität? Atome, Elektronen, Leiter', minutes: 10,
    goals: ['Du erklärst in einfachen Worten, woraus Elektrizität besteht.', 'Du unterscheidest Leiter und Isolator.', 'Du nennst die Teile eines einfachen Stromkreises.'],
    blocks: [
      { t: 'p', text: 'Alles um dich herum besteht aus winzigen Teilchen, den **Atomen**. Ein Atom hat in der Mitte einen **Kern** und außen herum **Elektronen**. Der Kern ist **positiv** geladen (Plus), die Elektronen sind **negativ** geladen (Minus). Elektrizität hat mit diesen Ladungen zu tun.' },
      { t: 'illu', id: 'atom', cap: 'Links ein Atom. Rechts: In einem Leiter können sich Elektronen bewegen, in einem Isolator nicht.' },
      { t: 'merke', text: '**Gleiche Ladungen stoßen sich ab, verschiedene ziehen sich an.** Plus und Minus ziehen sich an, Plus und Plus stoßen sich ab. Das ist der Grund, warum sich Elektronen bewegen, wenn man sie antreibt.' },
      { t: 'h', text: 'Leiter und Isolator' },
      { t: 'p', text: 'In **Metallen** wie Kupfer oder Aluminium sind einige Elektronen nicht fest an ihr Atom gebunden. Sie können durch das Metall wandern. Solche Stoffe heißen **Leiter**. In **Kunststoff, Gummi, Glas oder Porzellan** sitzen die Elektronen fest. Das sind **Isolatoren**.' },
      { t: 'table', head: ['Leiter (leiten Strom)', 'Isolator (leiten keinen Strom)'], rows: [
        ['Kupfer, Aluminium, Silber', 'Kunststoff (PVC), Gummi'],
        ['Eisen, Stahl', 'Glas, Porzellan, Keramik'],
        ['Wasser mit Salz (feuchte Haut!)', 'Trockene Luft, Holz (trocken)']] },
      { t: 'tipp', text: 'Deshalb besteht eine Leitung aus **Kupfer im Inneren** (leitet) und **Kunststoff außen** (isoliert und schützt dich).' },
      { t: 'h', text: 'Der einfache Stromkreis' },
      { t: 'p', text: 'Damit Elektronen sich dauerhaft bewegen, braucht man einen **geschlossenen Kreis** mit vier Teilen:' },
      { t: 'ol', items: ['**Spannungsquelle**, die antreibt (Batterie, Steckdose).', '**Leitung**, in der sich die Elektronen bewegen.', '**Verbraucher**, der etwas tut (Lampe, Motor, Heizung).', '**Schalter**, der den Kreis öffnet oder schließt.'] },
      { t: 'illu', id: 'stromkreis', cap: 'Ein Stromkreis mit Quelle, Schalter, Lampe und Leitungen. Die Messgeräte (A und V) lernst du in den nächsten Lektionen kennen.' },
      { t: 'merke', text: 'Ist der Kreis **offen** (Schalter aus, Draht durchtrennt), fließt kein Strom. Ist er **geschlossen**, fließt Strom.' },
      { t: 'bsp', title: 'Beispiel: Taschenlampe', task: 'Warum geht eine Taschenlampe an, wenn du den Schalter einschaltest?', steps: ['Die Batterie ist die Quelle. Sie treibt die Elektronen an.', 'Im ausgeschalteten Zustand ist der Kreis an der Schaltstelle unterbrochen. Kein Strom.', 'Eingeschaltet schließt der Schalter den Kreis. Die Elektronen wandern durch die Lampe.'], result: 'Die Lampe leuchtet, solange der Kreis geschlossen ist.' }
    ]
  });

  L({
    id: 'spannung', module: 'grundlagen', title: 'Was ist Spannung? (Volt)', minutes: 8,
    goals: ['Du erklärst, was elektrische Spannung ist.', 'Du kennst die Einheit Volt und typische Spannungen.', 'Du weißt, wie man Spannung misst.'],
    blocks: [
      { t: 'analogie', title: 'Wie ein Wasserdruck', text: 'Stell dir einen Wasserbehälter vor, der oben höher steht als unten. Das Wasser will nach unten fließen. Der Höhenunterschied ist der „Antrieb“. In der Elektrik heißt dieser Antrieb **Spannung**.' },
      { t: 'p', text: 'An einer Batterie gibt es einen **Pluspol** (Mangel an Elektronen) und einen **Minuspol** (Überschuss an Elektronen). Dieser **Unterschied** ist die **Spannung**. Elektronen wollen vom Überschuss zum Mangel. Dafür brauchen sie einen Weg.' },
      { t: 'p', text: 'Das Formelzeichen der Spannung ist **U**. Die Einheit ist das **Volt**, abgekürzt **V**. Je größer die Spannung, desto stärker der Antrieb.' },
      { t: 'table', head: ['Beispiel', 'Spannung'], rows: [
        ['Knopfzelle, Taschenlampen-Batterie', '1,5 V'],
        ['Auto-Batterie', '12 V'],
        ['Steckdose im Haus', '230 V'],
        ['Drehstrom-Steckdose, Motoren in der Industrie', '400 V']] },
      { t: 'merke', text: '**Spannung gibt es auch ohne Strom.** Eine Batterie im Regal hat 1,5 V, obwohl nichts fließt. Eine Steckdose hat 230 V, auch wenn nichts angeschlossen ist. Strom fließt erst, wenn der Kreis geschlossen wird.' },
      { t: 'h', text: 'Spannung messen' },
      { t: 'p', text: 'Spannung misst man mit dem **Voltmeter**. Man hält es **parallel** an die beiden Punkte, zwischen denen man die Spannung wissen will, wie ein Lineal an zwei Stellen eines Höhenunterschieds.' },
      { t: 'illu', id: 'stromkreis', cap: 'Das Voltmeter (V) liegt parallel zur Lampe und misst die Spannung an der Lampe.' },
      { t: 'warn', title: 'Sicherheit', text: 'Spannungen ab etwa 50 V Wechselspannung können für Menschen gefährlich werden. Eine Steckdose mit 230 V kann tödlich sein. Du arbeitest erst an Anlagen, wenn du unterwiesen bist und die Anlage freigeschaltet ist.' },
      { t: 'bsp', title: 'Beispiel: Spannung ablesen', task: 'Du misst an einer Batterie 1,4 V. An der Batterie hängt nichts. Fließt Strom?', steps: ['Das Voltmeter misst den Unterschied zwischen Plus und Minus. Es misst Spannung.', 'Es ist kein Verbraucher angeschlossen. Der Kreis ist offen.'], result: 'Die Spannung ist da (1,4 V), aber es fließt kein Strom.' }
    ]
  });

  L({
    id: 'stromstaerke', module: 'grundlagen', title: 'Was ist Strom? Stromstärke und Ampere', minutes: 8,
    goals: ['Du erklärst, was elektrischer Strom ist.', 'Du kennst die Einheit Ampere und typische Werte.', 'Du weißt, wie man Strom misst.'],
    blocks: [
      { t: 'analogie', title: 'Wie fließendes Wasser', text: 'Wenn die Pumpe Wasser durch das Rohr drückt, fließt Wasser. Wie viel Wasser pro Sekunde durch einen Querschnitt des Rohrs fließt, ist die **Stromstärke**.' },
      { t: 'p', text: '**Elektrischer Strom** ist die gerichtete Bewegung vieler Elektronen durch einen Leiter. Er entsteht, wenn eine Spannung anliegt **und** der Kreis geschlossen ist. Das Formelzeichen der Stromstärke ist **I**, die Einheit ist das **Ampere**, abgekürzt **A**.' },
      { t: 'p', text: 'Ein Ampere bedeutet: Es fließen sehr viele Elektronen pro Sekunde (rund 6 Trillionen) durch den Querschnitt. Die Zahl musst du dir nicht merken. Merke dir: **mehr Ampere = mehr Elektronen pro Sekunde = mehr Strom.**' },
      { t: 'table', head: ['Beispiel', 'Stromstärke'], rows: [
        ['Leuchtdiode (LED)', 'etwa 20 mA = 0,02 A'],
        ['Glühlampe 60 W an 230 V', 'etwa 0,26 A'],
        ['Wasserkocher', 'etwa 9 A'],
        ['Leitungsschutzschalter im Haus', '16 A (Auslösewert)']] },
      { t: 'merke', text: 'Ein **Milliampere** (mA) ist ein Tausendstel Ampere. 1000 mA = 1 A. Mehr dazu in der Lektion über Vorsätze.' },
      { t: 'h', text: 'Strom messen' },
      { t: 'p', text: 'Strom misst man mit dem **Amperemeter**. Der Strom muss **durch** das Messgerät hindurchfließen. Deshalb baut man es **in Reihe** in die Leitung ein. Man muss den Kreis dafür an einer Stelle auftrennen.' },
      { t: 'illu', id: 'stromkreis', cap: 'Das Amperemeter (A) sitzt in der Leitung, der gesamte Strom fließt hindurch.' },
      { t: 'tipp', text: '**Merke:** Strom **durch** das Messgerät = **in Reihe**. Spannung **zwischen** zwei Punkten = **parallel**.' },
      { t: 'merke', text: 'Die **technische Stromrichtung** geht von Plus nach Minus. Die Elektronen bewegen sich in Wirklichkeit von Minus nach Plus. In Schaltplänen gilt immer die technische Richtung.' },
      { t: 'danger', title: 'Der Strom ist gefährlich', text: 'Für den Körper ist der **Strom** gefährlich, der durch ihn fließt. Schon wenige Milliampere spürt man, ab etwa 50 mA kann es lebensgefährlich werden. Die Spannung treibt ihn nur an.' },
      { t: 'bsp', title: 'Beispiel: Wo fließt Strom?', task: 'Eine Lampe hängt an einer Batterie. Der Schalter ist offen. Wie viel Strom fließt, wie viel Spannung liegt an der Batterie?', steps: ['Der Kreis ist offen. Elektronen können nicht im Kreis laufen.', 'Die Batterie selbst hat weiter ihre Spannung.'], result: 'Strom: 0 A. Spannung: z. B. 1,5 V.' }
    ]
  });

  L({
    id: 'widerstand', module: 'grundlagen', title: 'Was ist Widerstand? (Ohm)', minutes: 10,
    goals: ['Du erklärst, was elektrischer Widerstand ist.', 'Du kennst die Einheit Ohm.', 'Du beschreibst, wie Spannung, Strom und Widerstand zusammenhängen.'],
    blocks: [
      { t: 'analogie', title: 'Wie eine Engstelle im Rohr', text: 'Wenn du in einem Wasserrohr eine Engstelle einbaust, fließt bei gleichem Pumpendruck weniger Wasser durch. Diese Bremswirkung heißt in der Elektrik **Widerstand**.' },
      { t: 'p', text: 'Elektronen stoßen beim Wandern durch einen Leiter gegen die Atome. Das bremst sie. Je stärker die Bremswirkung, desto größer der **Widerstand**. Das Formelzeichen ist **R**, die Einheit ist das **Ohm**, geschrieben mit dem griechischen Buchstaben **Ω** (Omega).' },
      { t: 'p', text: 'Ein Teil, das mit Absicht Widerstand hat, nennt man selbst **Widerstand** (Bauteil). Glühlampen, Heizdrähte und Herdplatten sind ebenfalls Widerstände. Dabei entsteht **Wärme**.' },
      { t: 'h', text: 'Wovon hängt der Widerstand ab?' },
      { t: 'list', items: ['**Länge:** Eine lange Leitung hat mehr Widerstand als eine kurze.', '**Dicke (Querschnitt):** Eine dünne Leitung hat mehr Widerstand als eine dicke. Das ist wie ein dünnes und ein dickes Rohr.', '**Material:** Kupfer leitet sehr gut (kleiner Widerstand), Eisen schlechter, Kunststoff praktisch gar nicht (riesiger Widerstand).', '**Temperatur:** Die meisten Metalle haben warm einen größeren Widerstand.'] },
      { t: 'h', text: 'Spannung, Strom und Widerstand zusammen' },
      { t: 'p', text: 'Jetzt kannst du die drei Größen zusammenbringen. Probiere es selbst aus. Ziehe an den Reglern und beobachte, was mit dem Strom passiert:' },
      { t: 'widget', id: 'ohm' },
      { t: 'ol', items: ['**Mehr Spannung** bei gleichem Widerstand: **mehr Strom**.', '**Mehr Widerstand** bei gleicher Spannung: **weniger Strom**.', 'Das ist der Zusammenhang, den **Georg Simon Ohm** gefunden hat. Wie man ihn genau berechnet, lernst du in einer der nächsten Lektionen (Ohmsches Gesetz).'] },
      { t: 'tipp', text: 'Die Kurzform für drei Größen heißt oft **„URI“**: **U**, **R**, **I**. Spannung treibt an, Widerstand bremst, Strom ist das, was dabei herauskommt.' },
      { t: 'bsp', title: 'Beispiel: Welche Leitung wird warm?', task: 'Zwei gleich lange Kabel führen denselben Strom. Eines ist dünn, eines dick. Welches wird wärmer?', steps: ['Das dünne Kabel hat mehr Widerstand.', 'Mehr Widerstand bei gleichem Strom bedeutet mehr Wärme.'], result: 'Das dünne Kabel wird wärmer. Deshalb braucht man für große Ströme dicke Leitungen.' }
    ]
  });
})(window);
