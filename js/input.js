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
    window.addEventListener("blur", () => {
      this.gedrueckt.clear();
      this.zeiger = null;
    });

    this.startZeiger();
    this.startKnoepfe();
  },

  // Finger oder Maus auf dem Spielfeld: Zielpunkt in Spielfeld-Koordinaten (oder null)
  zeiger: null,

  startZeiger() {
    const canvas = document.getElementById("spielfeld");

    const umrechnen = (e) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((e.clientX - rect.left) / rect.width) * CONFIG.breite,
        y: ((e.clientY - rect.top) / rect.height) * CONFIG.hoehe,
      };
    };

    canvas.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      try {
        canvas.setPointerCapture(e.pointerId); // Finger darf das Feld kurz verlassen
      } catch (fehler) {
        // Manche Browser erlauben das nicht – dann eben ohne
      }
      this.zeigerId = e.pointerId;
      this.zeiger = umrechnen(e);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (e.pointerId === this.zeigerId && this.zeiger) this.zeiger = umrechnen(e);
    });
    const loslassen = (e) => {
      if (e.pointerId === this.zeigerId) this.zeiger = null;
    };
    canvas.addEventListener("pointerup", loslassen);
    canvas.addEventListener("pointercancel", loslassen);
    canvas.addEventListener("contextmenu", (e) => e.preventDefault());
  },

  // Knöpfe unter dem Spielfeld lösen dieselben Aktionen aus wie die Tasten
  startKnoepfe() {
    document.querySelectorAll("[data-taste]").forEach((knopf) => {
      knopf.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        this.einmal.add(knopf.dataset.taste);
      });
      // Tastatur-Bedienung der Knöpfe (Enter); Klicks per Maus/Finger laufen über pointerdown
      knopf.addEventListener("click", (e) => {
        if (e.detail === 0) this.einmal.add(knopf.dataset.taste);
      });
    });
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
