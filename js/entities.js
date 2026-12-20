// Spielfiguren und Ball.

function begrenzen(wert, min, max) {
  return Math.max(min, Math.min(max, wert));
}

class Spieler {
  constructor(x, y, farbe, tempo, schussKraft) {
    this.startX = x;
    this.startY = y;
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.radius = CONFIG.spieler.radius;
    this.farbe = farbe;
    this.tempo = tempo;
    this.schussKraft = schussKraft;
  }

  zurueckAufStart() {
    this.x = this.startX;
    this.y = this.startY;
    this.vx = 0;
    this.vy = 0;
  }

  // richtung: Vektor mit Länge 0..1
  bewegen(richtung, dt) {
    this.vx = richtung.x * this.tempo;
    this.vy = richtung.y * this.tempo;
    this.x += this.vx * dt;
    this.y += this.vy * dt;

    const f = CONFIG.feld;
    this.x = begrenzen(this.x, f.links + this.radius, f.rechts - this.radius);
    this.y = begrenzen(this.y, f.oben + this.radius, f.unten - this.radius);
  }

  // Ball wird weggedrückt, wenn der Spieler ihn berührt
  beruehrtBall(ball) {
    const dx = ball.x - this.x;
    const dy = ball.y - this.y;
    const abstand = Math.hypot(dx, dy);
    const minAbstand = this.radius + ball.radius;
    if (abstand === 0 || abstand >= minAbstand) return;

    const nx = dx / abstand;
    const ny = dy / abstand;
    ball.x = this.x + nx * minAbstand;
    ball.y = this.y + ny * minAbstand;

    // Ball bekommt mindestens das Tempo des Spielers in Stoßrichtung
    const spielerTempo = Math.max(0, this.vx * nx + this.vy * ny);
    const ballTempo = ball.vx * nx + ball.vy * ny;
    const ziel = spielerTempo + 40;
    if (ballTempo < ziel) {
      ball.vx += nx * (ziel - ballTempo);
      ball.vy += ny * (ziel - ballTempo);
    }
  }

  kannSchiessen(ball) {
    return Math.hypot(ball.x - this.x, ball.y - this.y) < this.radius + ball.radius + 10;
  }

  schiessen(ball) {
    const dx = ball.x - this.x;
    const dy = ball.y - this.y;
    const abstand = Math.hypot(dx, dy) || 1;
    ball.vx = (dx / abstand) * this.schussKraft;
    ball.vy = (dy / abstand) * this.schussKraft;
  }

  zeichnen(ctx) {
    ctx.beginPath();
    ctx.arc(this.x, this.y + 4, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.farbe;
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();
  }
}

class Ball {
  constructor() {
    this.radius = CONFIG.ball.radius;
    this.zurueckAufAnstoss();
  }

  zurueckAufAnstoss() {
    this.x = CONFIG.breite / 2;
    this.y = CONFIG.hoehe / 2;
    this.vx = 0;
    this.vy = 0;
  }

  // Gibt "links" oder "rechts" zurück, wenn der Ball im Tor ist, sonst null
  update(dt) {
    const c = CONFIG.ball;
    const faktor = Math.pow(c.reibung, dt);
    this.vx *= faktor;
    this.vy *= faktor;

    const tempo = Math.hypot(this.vx, this.vy);
    if (tempo > c.maxTempo) {
      this.vx *= c.maxTempo / tempo;
      this.vy *= c.maxTempo / tempo;
    }

    this.x += this.vx * dt;
    this.y += this.vy * dt;

    const f = CONFIG.feld;
    const r = this.radius;
    const torOben = CONFIG.hoehe / 2 - CONFIG.tor.hoehe / 2;
    const torUnten = CONFIG.hoehe / 2 + CONFIG.tor.hoehe / 2;
    const imTorBereich = this.y > torOben + r && this.y < torUnten - r;

    // Oben und unten abprallen
    if (this.y < f.oben + r) {
      this.y = f.oben + r;
      this.vy = Math.abs(this.vy) * c.abprall;
    } else if (this.y > f.unten - r) {
      this.y = f.unten - r;
      this.vy = -Math.abs(this.vy) * c.abprall;
    }

    // Links und rechts: Tor oder abprallen
    if (this.x < f.links + r) {
      if (imTorBereich) {
        if (this.x < f.links - r) return "links";
      } else {
        this.x = f.links + r;
        this.vx = Math.abs(this.vx) * c.abprall;
      }
    } else if (this.x > f.rechts - r) {
      if (imTorBereich) {
        if (this.x > f.rechts + r) return "rechts";
      } else {
        this.x = f.rechts - r;
        this.vx = -Math.abs(this.vx) * c.abprall;
      }
    }
    return null;
  }

  zeichnen(ctx) {
    ctx.beginPath();
    ctx.arc(this.x, this.y + 3, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = CONFIG.farben.ball;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#222";
    ctx.stroke();
  }
}
