# CLAUDE.md – Bauanleitung für die Lernseite „Elektro verstehen“

Diese Datei ist der **Auftrag** (der „Befehl“) für Claude. Wer in diesem Ordner `claude` startet, bekommt damit
alle Regeln, um die Seite weiterzubauen, ohne dass man alles neu erklären muss.

## 1. Auftrag in einem Satz

Baue und erweitere eine **statische Lern-Webseite** für Auszubildende zum **Elektroniker/-in für Betriebstechnik**
(3,5 Jahre, Industrie). Sie ist Nachschlagewerk (wie ein Elektro-Tabellenbuch von Westermann/Europa) **und**
Verstehens-System (Erklärungen, Bilder, Simulationen, Multiple-Choice) – für den Alltag in Schule und Betrieb,
nicht nur für die Prüfung.

## 2. Zielperson

- Azubi im 1. Lehrjahr, will die Formeln **können** und die Elektrotechnik **verstehen**.
- Fängt bei null an („Was ist ein Ampere?“) und soll bis zur Abschlussprüfung tragen (Drehstrom, Motoren,
  Schutztechnik, Steuerungstechnik, Prüfen, Netze).
- Deutsch, Du-Form, einfache Sprache, kurze Sätze. Fachbegriffe werden beim ersten Auftreten erklärt.

## 3. Harte Rahmenbedingungen

- **Nur HTML, CSS, JavaScript. Kein Build, kein Server, keine Abhängigkeiten, keine CDN-Links, keine Webfonts.**
  Es muss per Doppelklick auf `index.html` laufen **und** auf GitHub Pages (Ordner direkt veröffentlichen).
- **Klassische `<script>`-Dateien**, keine ES-Module (sonst geht `file://` nicht). Daten stehen in `data/*.js`
  und hängen sich an das globale Objekt `EL`.
- Routing über `#/…` (Hash), damit GitHub Pages keine Serverregeln braucht.
- Fortschritt in `localStorage` (Schlüssel `elektrolern.v1`), mit Export/Import als JSON.
- Responsiv (Handy zuerst), Dark Mode, Tastaturfokus sichtbar, `prefers-reduced-motion` beachten, Druckansicht.
- Keine Inhalte aus Tabellenbüchern, Normen oder Prüfungsaufgaben kopieren (Urheberrecht). Formeln und Fakten
  sind frei, **Texte, Aufgaben und Grafiken werden selbst geschrieben/gezeichnet.**

## 4. Inhaltsregeln (wichtig – das ist Sicherheitswissen)

1. **Richtigkeit vor Menge.** Jeder Zahlenwert und jede Formel muss stimmen. Im Zweifel weglassen und auf
   „Tabellenbuch/aktuelle Norm prüfen“ verweisen. Normwerte nennen die Norm (z. B. DIN VDE 0100-410).
2. Sicherheitsaussagen (5 Sicherheitsregeln, Grenzwerte, Prüffristen) immer mit Hinweis: Richtwert, gilt die
   aktuelle Norm/Betriebsanweisung. Die Seite ersetzt **keine** Unterweisung und **keine** Elektrofachkraft.
3. Erst **Anschauung** (Wasser-Vergleich, Bild), dann **Begriff**, dann **Formel**, dann **Rechenbeispiel**
   mit Einheiten, dann **Selbsttest**.
4. Jedes Rechenbeispiel wird mit Einheiten durchgerechnet; die Ergebnisse werden im Test (`tests/index.html`)
   gegengeprüft, wenn sie als Formel vorliegen.
5. **KI-Hinweis und Haftungstext bleiben.** Sie stehen in `index.html` (Seitenmenü und Fußzeile), auf der Startseite
   und in `js/app.js` (`R.rechtliches`). Betreiberangaben stehen in `data/legal.js` und werden nie erfunden: leer lassen,
   wenn die Person sie nicht nennt.
6. Multiple-Choice: genau eine richtige Antwort (oder `c` als Array bei Mehrfachauswahl), plausible falsche
   Antworten (typische Denkfehler), **immer** eine Erklärung, die auch die falschen Antworten einordnet.

## 5. Design (festgelegt)

- **Blau für Elektriker, sauber, ruhig.** Eine auffällige Sache pro Seite, der Rest zurückhaltend.
- Farben: Tiefblau `#0a2540` (Text, Navigation), Prüfblau `#0b4aa6` (Akzent, Links, Buttons),
  Hellblau `#e8f0fb` (Flächen), Papier `#f5f8fc`, Linie `#d3deec`.
  **Warngelb `#ffc62e` nur für Sicherheit/Gefahr**, Rot `#c62828` nur für Fehler/Lebensgefahr.
- **Grafiken benutzen die echten Aderfarben:** L1 braun `#8a5a2b`, L2 schwarz `#1c1c1c`, L3 grau `#8a8f98`,
  N blau `#1976d2`, PE grün-gelb. So sieht man in jedem Bild sofort, welcher Leiter gemeint ist.
- Schrift: Überschriften `Bahnschrift` (DIN-Schrift wie auf Typenschildern), Fließtext `system-ui`,
  Formeln `Cambria Math`/Serif. Zeilenlänge ≤ 72 Zeichen, linksbündig.
- Der Lernpfad ist als **Leitung mit Klemmpunkten** gezeichnet (das ist die eine markante Idee). Keine
  Schatten-Kartenwände, keine Verläufe, keine GROSSBUCHSTABEN-Labels.
- Bewegung nur, wenn sie etwas erklärt (Stromfluss, Drehfeld, Auslösen).

## 6. Dateistruktur

```
index.html            Einstieg, lädt alle Skripte
css/style.css         gesamtes Design
js/core.js            Hilfsfunktionen, Formel-Renderer EL.tex, Speicher, Zahlenformat
js/calc.js            Formel-Rechner (Feld leer lassen = wird berechnet)
js/illu.js            Alle Grafiken als SVG-Funktionen (EL.illu.*)
js/widgets.js         Interaktive Simulationen (EL.widgets.*)
js/quiz.js            Multiple-Choice-Motor (Üben, Prüfung, Wiederholen)
js/app.js             Router und Seiten
data/modules.js       Lernpfad-Module, Kapitel, Glossar
data/formulas.js      Formelsammlung (mit Rechner)
data/tables.js        Tabellen (Tabellenbuch-Teil)
data/lessons-*.js     Lektionen (lessons-0 = Einstieg ganz ohne Formeln: Elektrizität, Spannung, Strom, Widerstand)
data/quiz-*.js        Fragen
data/legal.js         Betreiberangaben für „Rechtliches“ (leer, bis die Person sie einträgt)
tests/index.html      Selbsttest (Daten, Formeln, Renderer) – im Browser öffnen
```

## 7. Datenformate

Lektion (`EL.lessons.push({...})`):
`id, module, title, minutes, goals[], blocks[]` mit Blocktypen
`h, p, list, ol, merke, warn, tipp, analogie, formel{tex,note,vars}, bsp{title,task,steps[],result},
table{head,rows}, illu{id,cap}, widget{id}`.
Text darf `**fett**` und `$TeX$` enthalten (HTML wird escaped).

Formel: `F(id, kapitel, stufe, titel, tex, vars, eqs, note, lektion)` – siehe `data/formulas.js`.
Frage: `Q(thema, lektion, stufe, frage, antworten[], richtigIndex, erklärung)` – siehe `data/quiz-*.js`.

## 8. Qualitäts-Check vor jedem Commit

1. `tests/index.html` im Browser öffnen: alles grün.
2. Jede Seite einmal anklicken, Konsole ohne Fehler, Handy-Breite (375 px) prüfen.
3. Neue Zahlen/Normen gegen Tabellenbuch oder Norm prüfen.
4. Neue Lektion = mindestens 4 Fragen, ein Beispiel mit Rechnung, ein Bild oder eine Simulation.

## 9. Offene Ausbaustufen (Roadmap)

- Wirtschafts- und Sozialkunde (Berufsbildung, Arbeitsrecht, Tarif, Sozialversicherung).
- Mehr Prüfungsstoff: Auftragsdokumentation, Fachgespräch, Schaltplan-Aufgaben, Stromlaufpläne zeichnen.
- Mehr Simulationen: Motorsteuerung (Schütz/Wendeschaltung), SPS-Zyklus, Halbleiter-Kennlinien.
- Mehr Fragen pro Lektion (Ziel: 10+), Fragenpools nach Lehrjahr.
- Prüfungsinfos der eigenen IHK (Termine, erlaubte Hilfsmittel) ergänzen, sobald bekannt.
