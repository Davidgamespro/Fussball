// Spiellogik: Spielstand, Zeit, Tore, Gegner-KI und Zeichnen des Spielfelds.

class Spiel {
  constructor(canvas) {
    this.ctx = canvas.getContext("2d");
    this.elemente = {
      blau: document.getElementById("score-blau"),
      rot: document.getElementById("score-rot"),
      timer: document.getElementById("timer"),
      meldung: document.getElementById("meldung"),
    };

    const mitteY = CONFIG.hoehe / 2;
    this.spieler = new Spieler(260, mitteY, CONFIG.farben.blau, CONFIG.spieler.tempo, CONFIG.spieler.schussKraft);
    this.gegner = new Spieler(700, mitteY, CONFIG.farben.rot, CONFIG.gegner.tempo, CONFIG.gegner.schussKraft);
    this.ball = new Ball();

    this.neustart();
  }

  neustart() {
    this.tore = { blau: 0, rot: 0 };
    this.restZeit = CONFIG.spielzeitSekunden;
    this.pausiert = false;
    this.vorbei = false;
    this.anstoss();
    this.zeigeMeldung("Anstoß!", 1);
    this.hudAktualisieren();
  }

  anstoss() {
    this.spieler.zurueckAufStart();
    this.gegner.zurueckAufStart();
    this.ball.zurueckAufAnstoss();
    this.wartezeit = 1; // kurze Pause nach Anstoß/Tor
    this.gegnerSchussPause = CONFIG.gegner.schussPause;
  }

  zeigeMeldung(text, sekunden) {
    this.elemente.meldung.textContent = text;
    this.elemente.meldung.hidden = false;
    this.meldungZeit = sekunden;
  }

  update(dt) {
    if (Eingabe.neu("KeyR")) this.neustart();
    if (Eingabe.neu("KeyP") && !this.vorbei) {
      this.pausiert = !this.pausiert;
      this.elemente.meldung.textContent = "Pause";
      this.elemente.meldung.hidden = !this.pausiert;
    }

    if (this.meldungZeit > 0 && !this.pausiert) {
      this.meldungZeit -= dt;
      if (this.meldungZeit <= 0 && !this.vorbei) this.elemente.meldung.hidden = true;
    }

    if (this.pausiert || this.vorbei) return;

    if (this.wartezeit > 0) {
      this.wartezeit -= dt;
      return;
    }

    // Zeit
    this.restZeit -= dt;
    if (this.restZeit <= 0) {
      this.restZeit = 0;
      this.spielEnde();
      this.hudAktualisieren();
      return;
    }

    // Eigener Spieler
    this.spieler.bewegen(this.spielerRichtung(), dt);
    if (Eingabe.neu("Space") && this.spieler.kannSchiessen(this.ball)) {
      this.spieler.schiessen(this.ball);
    }

    // Gegner
    this.gegnerKI(dt);

    // Ball
    this.spieler.beruehrtBall(this.ball);
    this.gegner.beruehrtBall(this.ball);
    const tor = this.ball.update(dt);
    if (tor === "rechts") this.torGefallen("blau");
    if (tor === "links") this.torGefallen("rot");

    this.hudAktualisieren();
  }

  // Tastatur hat Vorrang; sonst läuft der Spieler zum Finger/Mauszeiger
  spielerRichtung() {
    const tasten = Eingabe.richtung();
    if (tasten.x !== 0 || tasten.y !== 0 || !Eingabe.zeiger) return tasten;

    const dx = Eingabe.zeiger.x - this.spieler.x;
    const dy = Eingabe.zeiger.y - this.spieler.y;
    const abstand = Math.hypot(dx, dy);
    if (abstand < 4) return { x: 0, y: 0 };
    // Kurz vor dem Ziel langsamer werden, damit er nicht hin und her zittert
    const tempo = Math.min(1, abstand / 20);
    return { x: (dx / abstand) * tempo, y: (dy / abstand) * tempo };
  }

  // Einfache KI: läuft hinter den Ball (von links aus gesehen) und schießt Richtung linkes Tor
  gegnerKI(dt) {
    const g = this.gegner;
    const b = this.ball;
    const zielTorX = CONFIG.feld.links;
    const zielTorY = CONFIG.hoehe / 2;

    // Punkt hinter dem Ball, auf der Linie Tor -> Ball
    let dx = b.x - zielTorX;
    let dy = b.y - zielTorY;
    const laenge = Math.hypot(dx, dy) || 1;
    dx /= laenge;
    dy /= laenge;
    const zielX = b.x + dx * (g.radius + b.radius);
    const zielY = b.y + dy * (g.radius + b.radius);

    const rx = zielX - g.x;
    const ry = zielY - g.y;
    const abstand = Math.hypot(rx, ry);
    // Weit weg: hinter den Ball laufen. Direkt hinter dem Ball: Richtung Tor dribbeln.
    const richtung = abstand > 6 ? { x: rx / abstand, y: ry / abstand } : { x: -dx, y: -dy };
    g.bewegen(richtung, dt);

    // Schießen nur in Tornähe, Richtung Tor und mit Pause zwischen zwei Schüssen
    this.gegnerSchussPause -= dt;
    const inSchussweite = b.x - zielTorX < CONFIG.gegner.schussWeite;
    if (this.gegnerSchussPause <= 0 && inSchussweite && g.kannSchiessen(b) && b.x < g.x) {
      g.schiessen(b);
      this.gegnerSchussPause = CONFIG.gegner.schussPause;
    }
  }

  torGefallen(team) {
    this.tore[team] += 1;
    this.zeigeMeldung(team === "blau" ? "Tor für Blau!" : "Tor für Rot!", 1.5);
    this.anstoss();
    this.wartezeit = 1.5;
  }

  spielEnde() {
    this.vorbei = true;
    const { blau, rot } = this.tore;
    let text = "Unentschieden!";
    if (blau > rot) text = "Blau gewinnt!";
    if (rot > blau) text = "Rot gewinnt!";
    this.elemente.meldung.textContent = `${text} (R = Neustart)`;
    this.elemente.meldung.hidden = false;
  }

  hudAktualisieren() {
    this.elemente.blau.textContent = this.tore.blau;
    this.elemente.rot.textContent = this.tore.rot;
    const sek = Math.ceil(this.restZeit);
    this.elemente.timer.textContent = `${Math.floor(sek / 60)}:${String(sek % 60).padStart(2, "0")}`;
  }

  zeichnen() {
    const ctx = this.ctx;
    this.feldZeichnen(ctx);
    this.ball.zeichnen(ctx);
    this.spieler.zeichnen(ctx);
    this.gegner.zeichnen(ctx);
  }

  feldZeichnen(ctx) {
    const { breite, hoehe, feld, tor, farben } = CONFIG;

    // Rasen in Streifen
    const streifen = 12;
    const streifenBreite = breite / streifen;
    for (let i = 0; i < streifen; i++) {
      ctx.fillStyle = i % 2 === 0 ? farben.rasenHell : farben.rasenDunkel;
      ctx.fillRect(i * streifenBreite, 0, streifenBreite + 1, hoehe);
    }

    ctx.strokeStyle = farben.linien;
    ctx.lineWidth = 3;

    // Außenlinie
    ctx.strokeRect(feld.links, feld.oben, feld.rechts - feld.links, feld.unten - feld.oben);

    // Mittellinie und Mittelkreis
    ctx.beginPath();
    ctx.moveTo(breite / 2, feld.oben);
    ctx.lineTo(breite / 2, feld.unten);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(breite / 2, hoehe / 2, 70, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(breite / 2, hoehe / 2, 4, 0, Math.PI * 2);
    ctx.fillStyle = farben.linien;
    ctx.fill();

    // Strafräume
    const strafraumH = 300;
    const strafraumB = 120;
    ctx.strokeRect(feld.links, hoehe / 2 - strafraumH / 2, strafraumB, strafraumH);
    ctx.strokeRect(feld.rechts - strafraumB, hoehe / 2 - strafraumH / 2, strafraumB, strafraumH);

    // Tore
    const torOben = hoehe / 2 - tor.hoehe / 2;
    ctx.fillStyle = "rgba(255, 255, 255, 0.25)";
    ctx.fillRect(feld.links - tor.tiefe, torOben, tor.tiefe, tor.hoehe);
    ctx.fillRect(feld.rechts, torOben, tor.tiefe, tor.hoehe);
    ctx.strokeRect(feld.links - tor.tiefe, torOben, tor.tiefe, tor.hoehe);
    ctx.strokeRect(feld.rechts, torOben, tor.tiefe, tor.hoehe);
  }
}
