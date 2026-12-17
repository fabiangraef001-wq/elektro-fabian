# Elektro verstehen

Lern- und Nachschlageseite für die Ausbildung zum **Elektroniker/-in für Betriebstechnik**.
Sie erklärt die Elektrotechnik von null an (Was ist ein Ampere?) bis zu Drehstrom, Motoren, Schutztechnik,
Steuerungstechnik und Prüfen. Dazu kommen eine Formelsammlung mit Rechner, Tabellen im Stil eines
Tabellenbuchs, Simulationen zum Ausprobieren und ein Multiple-Choice-System.

Nur HTML, CSS und JavaScript. Kein Build, kein Server, keine Abhängigkeiten, nichts wird aus dem Internet geladen.

## Inhalt

| Bereich | Umfang |
|---|---|
| Lektionen | 41 in 11 Modulen: Grundlagen, Gleichstrom, Felder, Wechselstrom, Drehstrom, Maschinen, Schutz, Schalten und Steuern, Leitungen und Prüfen, Elektronik, Netze |
| Formelsammlung | 82 Formeln, jede mit Rechner (Feld leer lassen = wird berechnet) |
| Tabellen | 26 Tabellen (Aderfarben, IP-Code, Vorsätze, Leitungsbezeichnungen, Klemmbrett und mehr) |
| Simulationen | 13, z. B. Ohmsches Gesetz, LS-Auslösekennlinie, RCD, Sternpunktverschiebung, Drehfeld, Transformator |
| Lernbilder | 26 selbst gezeichnete Grafiken (LS, RCD, Schmelzsicherung, Schütz, Netzformen, Klemmbrett, 5 Sicherheitsregeln …) |
| Multiple-Choice | 275 Fragen, jede mit Erklärung. Üben, Prüfungsmodus, Wiederholen |
| Glossar | 81 Begriffe |

## Lokal öffnen

Ordner entpacken und `index.html` doppelklicken. Fertig.

## Vor dem öffentlichen Veröffentlichen

Die Seite ist mit KI erstellt und trägt das überall sichtbar: im Seitenmenü, in der Fußzeile jeder Seite, auf der
Startseite und ausführlich unter **Rechtliches** (KI-Hinweis, Haftungsausschluss, Datenschutz). Diese Hinweise bitte
nicht entfernen.

Einen Haftungsausschluss gibt es nur **„soweit gesetzlich zulässig“**. In Deutschland lässt sich die Haftung für Vorsatz,
grobe Fahrlässigkeit und Schäden an Leben, Körper und Gesundheit nicht per Text ausschließen. Der Text schützt also nicht
vor allem, er macht aber klar, was die Seite ist und was nicht. Weil es hier um Sicherheit geht, ist das Wichtigste, dass
die Inhalte stimmen: Zahlenwerte gegen das eigene Tabellenbuch prüfen und, wenn möglich, die Ausbilderin oder den
Ausbilder oder die Berufsschule einmal drüberschauen lassen.

**Betreiberangaben:** Wer eine Seite öffentlich betreibt, muss unter Umständen Name und Anschrift angeben
(Anbieterkennzeichnung, „Impressum“). Ob das für dich gilt, hängt vom Einzelfall ab (rein privat und ohne Einnahmen ist
es anders als geschäftsmäßig). Das kann diese README nicht entscheiden, im Zweifel Rat einholen
(Verbraucherzentrale, Rechtsanwalt). Die Angaben trägst du in `data/legal.js` ein, sie erscheinen dann unter
**Rechtliches → Anbieter**. Solange die Datei leer ist, steht dort ein Hinweis, dass die Angaben fehlen.
Beachte: Name und Anschrift sind dann für alle sichtbar, auch auf GitHub.

Der **Datenschutz-Abschnitt** beschreibt die Seite selbst (keine Cookies, kein Tracking, nichts von fremden Servern).
Dass der Hoster beim Abruf technisch notwendige Daten wie die IP-Adresse verarbeitet, steht ebenfalls drin. Das ist ein
Ausgangstext und keine Rechtsberatung.

## Auf GitHub veröffentlichen (GitHub Pages)

1. Auf github.com anmelden und **New repository** wählen. Name zum Beispiel `elektro-lernseite`, Sichtbarkeit **Public**
   (Pages für private Repositories gibt es nur in bezahlten Tarifen).
2. Im neuen Repository **uploading an existing file** wählen. Den **Inhalt** des entpackten Ordners hineinziehen
   (nicht den Ordner selbst). `index.html` muss danach direkt im Hauptverzeichnis des Repositories liegen.
   Mit **Commit changes** bestätigen.
3. **Settings → Pages**. Bei *Build and deployment* die Quelle **Deploy from a branch** wählen, Branch `main` und
   Ordner `/ (root)`, dann **Save**.
4. Nach ein bis zwei Minuten ist die Seite unter `https://<dein-name>.github.io/elektro-lernseite/` erreichbar.

Die Seite funktioniert auch auf dem Handy. Im Browser lässt sie sich zum Startbildschirm hinzufügen.

## Dein Fortschritt

Wird nur im Browser gespeichert (`localStorage`), nichts wird gesendet. Unter **Mein Fortschritt** kannst du ihn als
Datei sichern und auf einem anderen Gerät wieder einlesen. Löschst du die Browserdaten, ist er weg, deshalb ab und zu
exportieren.

## Selbsttest

`tests/index.html` im Browser öffnen. Die Seite prüft alle Daten: doppelte IDs, kaputte Verweise, jede Frage
(Antworten, richtige Lösung, Erklärung), jede Lektion (Beispiel, Bild, Ziele), alle Formeln (jede umgestellte Form wird
gegen die anderen gerechnet), alle Grafiken und alle Simulationen. Vor jedem Hochladen sollte oben **„Alles in Ordnung“** stehen.

## Neue Inhalte ergänzen

- **Frage**: in `data/quiz-*.js` einen Aufruf nach dem Muster der vorhandenen ergänzen:
  `Q('schutz', 'rcd', 2, 'Frage?', ['A', 'B', 'C', 'D'], 1, 'Erklärung, auch zu den falschen Antworten.')`
  (Thema, Lektion, Stufe 1 bis 3, Frage, Antworten, Index der richtigen Antwort ab 0, Erklärung.
  Bei mehreren richtigen Antworten statt der Zahl eine Liste wie `[0, 2]`.)
- **Lektion**: in `data/lessons-*.js` ein Objekt mit `id`, `module`, `title`, `minutes`, `goals[]` und `blocks[]` anfügen.
  Vorbild ist jede vorhandene Lektion.
- **Formel**: in `data/formulas.js` mit `F(...)` ergänzen. Der Selbsttest prüft die Umstellungen automatisch.
- **Grafik**: als Funktion in `js/illu.js`, dann in der Lektion mit `{ t: 'illu', id: '…' }` einbinden.

Die ausführlichen Regeln stehen in [CLAUDE.md](CLAUDE.md). Wer in diesem Ordner `claude` startet, kann die Seite
damit direkt weiterbauen lassen.

## Wichtig zu den Inhalten

- Alle Inhalte wurden mit Hilfe von KI (Claude von Anthropic) erstellt und sind **nicht von einer Fachstelle geprüft**.
  Texte, Aufgaben und Grafiken sind neu geschrieben und gezeichnet. Es wurde nichts aus Tabellenbüchern, Normen oder
  Prüfungen übernommen.
- Die Inhalte wurden **nicht gegen dein Tabellenbuch (Westermann oder Europa) abgeglichen**. Bei Zahlenwerten, Normen
  und Fristen gilt immer dein Tabellenbuch, die aktuelle Norm (z. B. DIN VDE 0100, VDE 0105-100) und die Betriebsanweisung.
- Sicherheitsaussagen sind Richtwerte zum Lernen. Die Seite ersetzt keine Unterweisung und keine Elektrofachkraft.
  Arbeiten an elektrischen Anlagen nur, wenn du dafür beauftragt und unterwiesen bist.

## Ausbaustufen

Wirtschafts- und Sozialkunde, Auftragsdokumentation und Fachgespräch, mehr Fragen der Stufe 3 (Abschlussprüfung),
weitere Simulationen (Wendeschaltung, SPS-Zyklus, Kennlinien). Details in CLAUDE.md, Abschnitt 9.
