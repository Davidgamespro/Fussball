// Alle Spielwerte an einer Stelle, damit man leicht daran drehen kann.
const CONFIG = {
  breite: 960,
  hoehe: 600,

  // Spielfeld innerhalb des Canvas (Rand für die Tore)
  feld: { links: 40, oben: 30, rechts: 920, unten: 570 },

  tor: { hoehe: 160, tiefe: 30 },

  spielzeitSekunden: 120,

  spieler: {
    radius: 18,
    tempo: 260, // Pixel pro Sekunde
    schussKraft: 620,
  },

  gegner: {
    tempo: 190,
    schussKraft: 480,
    schussWeite: 320, // schießt erst, wenn der Ball so nah am Tor ist (Pixel)
    schussPause: 1.5, // Sekunden zwischen zwei Schüssen
  },

  ball: {
    radius: 10,
    reibung: 0.55, // Anteil der Geschwindigkeit, der nach 1 Sekunde übrig bleibt
    abprall: 0.8,
    maxTempo: 900,
  },

  farben: {
    rasenHell: "#3f9b4b",
    rasenDunkel: "#388c43",
    linien: "rgba(255, 255, 255, 0.85)",
    blau: "#2f80ed",
    rot: "#e5484d",
    ball: "#ffffff",
  },
};
