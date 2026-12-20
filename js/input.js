// Merkt sich, welche Tasten gerade gedrückt sind.
const Eingabe = {
  gedrueckt: new Set(),
  einmal: new Set(), // Tasten, die seit dem letzten Frame neu gedrückt wurden

  start() {
    window.addEventListener("keydown", (e) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) {
        e.preventDefault();
      }
      if (!this.gedrueckt.has(e.code)) this.einmal.add(e.code);
      this.gedrueckt.add(e.code);
    });
    window.addEventListener("keyup", (e) => this.gedrueckt.delete(e.code));
    window.addEventListener("blur", () => this.gedrueckt.clear());
  },

  halt(...codes) {
    return codes.some((c) => this.gedrueckt.has(c));
  },

  neu(...codes) {
    return codes.some((c) => this.einmal.has(c));
  },

  // Am Ende jedes Frames aufrufen
  frameEnde() {
    this.einmal.clear();
  },

  // Richtung als Vektor (-1..1) aus Pfeiltasten und WASD
  richtung() {
    let x = 0;
    let y = 0;
    if (this.halt("ArrowLeft", "KeyA")) x -= 1;
    if (this.halt("ArrowRight", "KeyD")) x += 1;
    if (this.halt("ArrowUp", "KeyW")) y -= 1;
    if (this.halt("ArrowDown", "KeyS")) y += 1;
    const laenge = Math.hypot(x, y);
    return laenge > 0 ? { x: x / laenge, y: y / laenge } : { x: 0, y: 0 };
  },
};
