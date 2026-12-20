# Davids Games Pro – Fußball

Ein Fußballspiel von Davidgamespro.

## Spielen

`index.html` im Browser öffnen, fertig. Es braucht keine Installation und keinen Server.

Online spielen: https://davidgamespro.github.io/Fussball/

| Aktion | Handy / Maus | Tastatur |
| --- | --- | --- |
| Bewegen | Finger oder Maus aufs Feld halten, der Spieler läuft hin | Pfeiltasten oder WASD |
| Schießen (wenn der Ball nah ist) | Knopf „Schießen“ | Leertaste |
| Pause | Knopf „Pause“ | P |
| Neustart | Knopf „Neustart“ | R |

Auf dem Handy spielt es sich quer gehalten am besten, weil das Feld dann größer ist.

Du spielst Blau und schießt aufs rechte Tor. Rot wird vom Computer gesteuert. Ein Spiel dauert 2 Minuten.

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `index.html` | Seite mit Spielfeld und Anzeige |
| `style.css` | Aussehen der Seite |
| `js/config.js` | Alle Spielwerte (Tempo, Schusskraft, Spielzeit, Farben) |
| `js/input.js` | Steuerung per Tastatur, Touch, Maus und Knöpfe |
| `js/entities.js` | Spieler und Ball (Bewegung, Schießen, Abprallen) |
| `js/game.js` | Spielstand, Zeit, Tore, Gegner-KI, Spielfeld zeichnen |
| `js/main.js` | Startet die Spielschleife |

Wer das Spiel leichter oder schwerer machen will, ändert die Werte in `js/config.js`.

## Status

Ein spielbares Grundgerüst: 1 gegen 1, Tore, Spielzeit, Pause und Neustart.

## Mitmachen

Ideen und Fehlermeldungen gern als Issue hier im Repository.
