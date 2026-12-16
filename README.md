# ViSteps

Freie Werkzeuge und Fortbildungen für Schüler*innen mit Sehbeeinträchtigung und ihre Lehrkräfte – mit Schwerpunkt Förderschwerpunkt Sehen, iPad und Inklusion.

**Website:** https://visteps.github.io

## Werkzeuge

| Werkzeug | Was es macht | Stand |
|---|---|---|
| [ViPages](https://visteps.github.io/vipages/) | Papiervorlagen für Goodnotes (kariert, liniert, gepunktet, Millimeterpapier, Notenpapier) in Farbe, Kontrast und Strichstärke anpassen und als PDF speichern | Version 0.9 – Testphase |
| iPad-Bedienungshilfen Schritt für Schritt | Textgröße, Zoom, Lupe, Mauszeiger und Farbprofil einrichten – Diktierfunktion und Sprachausgabe testen | in Arbeit |

## Lizenzen

- **Inhalte** (Texte, Anleitungen, Grafiken, Logo): [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.de), siehe `LICENSE-INHALTE.txt`
  Namensnennung: „Barbara Remer, ViSteps – https://visteps.github.io“
- **Programmcode**: [GNU GPL 3.0](https://www.gnu.org/licenses/gpl-3.0.html), siehe `LICENSE`
- **Schrift** Atkinson Hyperlegible Next: SIL Open Font License 1.1, siehe `assets/fonts/OFL.txt`

Die mit ViPages erzeugten PDF-Vorlagen darfst du ohne Einschränkung nutzen und weitergeben.

## Aufbau

Reines HTML, CSS und JavaScript ohne Build-Schritt und ohne externe Dienste. Jede Seite funktioniert, wenn man den Ordner einfach auf einen Webserver legt.

```
index.html              Startseite ViSteps
vipages/index.html      Werkzeug ViPages
assets/visteps.css      gemeinsames Design (Farben, Schrift, Kopf, Fuß)
assets/visteps.js       Ansicht und Schriftgröße, gespeichert nur im Browser
assets/fonts/           Schrift, lokal eingebunden
impressum.html, datenschutz.html, barrierefreiheit.html
```

## Rückmeldungen

Fehler gefunden oder einen Wunsch? Kontakt steht im [Impressum](https://visteps.github.io/impressum.html).
