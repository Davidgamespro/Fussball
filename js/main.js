// Startpunkt: Eingabe aktivieren und die Spielschleife laufen lassen.

Eingabe.start();
const spiel = new Spiel(document.getElementById("spielfeld"));

let letzteZeit = performance.now();

function schleife(jetzt) {
  // dt begrenzen, damit nach einem Tab-Wechsel nichts durchs Feld springt
  const dt = Math.min((jetzt - letzteZeit) / 1000, 0.05);
  letzteZeit = jetzt;

  spiel.update(dt);
  spiel.zeichnen();
  Eingabe.frameEnde();

  requestAnimationFrame(schleife);
}

requestAnimationFrame(schleife);
