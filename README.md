# Auna Davids Games Pro – Fußball

Ein Fußballspiel von Davidgamespro.

## Spielen

`index.html` im Browser öffnen, fertig. Es braucht keine Installation und keinen Server.

| Taste | Aktion |
| --- | --- |
| Pfeiltasten oder WASD | Bewegen |
| Leertaste | Schießen (wenn der Ball nah ist) |
| P | Pause |
| R | Neustart |

Du spielst Blau und schießt aufs rechte Tor. Rot wird vom Computer gesteuert. Ein Spiel dauert 2 Minuten.

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `index.html` | Seite mit Spielfeld und Anzeige |
| `style.css` | Aussehen der Seite |
| `js/config.js` | Alle Spielwerte (Tempo, Schusskraft, Spielzeit, Farben) |
| `js/input.js` | Tastatursteuerung |
| `js/entities.js` | Spieler und Ball (Bewegung, Schießen, Abprallen) |
| `js/game.js` | Spielstand, Zeit, Tore, Gegner-KI, Spielfeld zeichnen |
| `js/main.js` | Startet die Spielschleife |

Wer das Spiel leichter oder schwerer machen will, ändert die Werte in `js/config.js`.

## Status

Ein spielbares Grundgerüst: 1 gegen 1, Tore, Spielzeit, Pause und Neustart.

## Mitmachen

Ideen und Fehlermeldungen gern als Issue hier im Repository.
