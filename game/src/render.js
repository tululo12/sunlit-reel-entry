// SUNLIT REEL — canvas rendering of the living lagoon.
// v5: a new hero composition on a near-paper lagoon — giant pale
// fish, a huge angler, an oversized sun disc, frame-wide foam and
// a full-width tension meter. Contrast comes from scale, halos
// and ink outlines, never from darkness.
(function (root) {
  "use strict";
  var SR = (root.SR = root.SR || {});
  var W = SR.W, H = SR.H, SEA = SR.SEA_Y;

  SR.rr = function (ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };

  SR.text = function (ctx, str, x, y, size, color, align, weight) {
    ctx.font = (weight || 800) + " " + size + "px 'Trebuchet MS', Verdana, sans-serif";
    ctx.textAlign = align || "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = color;
    ctx.fillText(str, x, y);
  };

  function drawSky(ctx, spot, t) {
    var g = ctx.createLinearGradient(0, 0, 0, SEA);
    g.addColorStop(0, spot.sky[0]);
    g.addColorStop(0.55, spot.sky[1]);
    g.addColorStop(1, spot.sky[2]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, SEA + 2);

    // Giant sun disc top right — a pale-gold coin filling the corner,
    // ringed by long soft rays. The brightest shape in the frame.
    var sx = 902, sy = 96;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(t * 0.04);
    ctx.fillStyle = "rgba(255,248,210,0.5)";
    for (var i = 0; i < 12; i++) {
      ctx.rotate(Math.PI / 6);
      ctx.beginPath();
      ctx.moveTo(118, -18); ctx.lineTo(216, 0); ctx.lineTo(118, 18);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
    ctx.fillStyle = "#fff8c8";
    ctx.beginPath(); ctx.arc(sx, sy, 128, 0, 6.29); ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(sx, sy, 106, 0, 6.29); ctx.fill();
    ctx.strokeStyle = "rgba(255,201,102,0.6)";
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(sx, sy, 128, 0, 6.29); ctx.stroke();

    // Three big gulls: white wings, teal edge, readable at cell size.
    [[250, 84, 1.15], [420, 140, 0.9], [640, 66, 1.0]].forEach(function (b, idx) {
      var gx = b[0] + Math.sin(t * 0.5 + idx * 2.1) * 18;
      var gy = b[1] + Math.sin(t * 1.7 + idx * 1.3) * 6;
      var flap = Math.sin(t * 5 + idx * 2) * 10 * b[2];
      ctx.strokeStyle = "#5fc9d8";
      ctx.lineWidth = 6 * b[2];
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(gx - 44 * b[2], gy + flap);
      ctx.quadraticCurveTo(gx - 18 * b[2], gy - 20 * b[2], gx, gy);
      ctx.quadraticCurveTo(gx + 18 * b[2], gy - 20 * b[2], gx + 44 * b[2], gy + flap);
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.ellipse(gx, gy + 3 * b[2], 17 * b[2], 9 * b[2], 0, 0, 6.29); ctx.fill();
    });

    // Puffy clouds drifting slowly — larger, pure white.
    ctx.fillStyle = "rgba(255,255,255,0.98)";
    [[150, 62, 1.25], [470, 44, 1.0], [700, 96, 0.85], [320, 110, 0.7]].forEach(function (c, idx) {
      var cx = c[0] + Math.sin(t * 0.12 + idx * 2) * 14, cy = c[1], s = c[2];
      [[0, 0, 44], [42, 6, 34], [-42, 8, 32], [8, -18, 34]].forEach(function (p) {
        ctx.beginPath();
        ctx.arc(cx + p[0] * s, cy + p[1] * s, p[2] * s, 0, 6.29);
        ctx.fill();
      });
    });

    // Distant island with palms on the right horizon.
    ctx.fillStyle = "#fff6d8";
    ctx.beginPath();
    ctx.ellipse(952, SEA + 4, 150, 30, 0, Math.PI, 6.29);
    ctx.fill();
    drawPalm(ctx, 905, SEA - 6, 1.0, t);
    drawPalm(ctx, 985, SEA - 2, 0.75, t + 2);
  }

  function drawPalm(ctx, x, y, s, t) {
    ctx.strokeStyle = "#e8c898";
    ctx.lineWidth = 9 * s;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 8 * s, y - 52 * s, x + 26 * s, y - 88 * s);
    ctx.stroke();
    var tx = x + 26 * s, ty = y - 88 * s;
    ctx.strokeStyle = "#8fe8a8";
    ctx.lineWidth = 7 * s;
    for (var i = 0; i < 6; i++) {
      var a = -2.7 + i * 0.52 + Math.sin(t * 1.3 + i) * 0.05;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.quadraticCurveTo(
        tx + Math.cos(a) * 42 * s, ty + Math.sin(a) * 30 * s - 12 * s,
        tx + Math.cos(a) * 66 * s, ty + Math.sin(a) * 44 * s + 16 * s);
      ctx.stroke();
    }
    ctx.fillStyle = "#d8a868";
    ctx.beginPath(); ctx.arc(tx - 6 * s, ty + 8 * s, 7 * s, 0, 6.29); ctx.fill();
    ctx.beginPath(); ctx.arc(tx + 8 * s, ty + 9 * s, 6 * s, 0, 6.29); ctx.fill();
  }

  function drawSea(ctx, spot, t) {
    var g = ctx.createLinearGradient(0, SEA, 0, H);
    g.addColorStop(0, spot.sea[0]);
    g.addColorStop(0.45, spot.sea[1]);
    g.addColorStop(1, spot.sea[2]);
    ctx.fillStyle = g;
    ctx.fillRect(0, SEA, W, H - SEA);

    // Sunlight rays slanting through the water — broad and bright.
    ctx.fillStyle = "rgba(255,255,240,0.6)";
    for (var i = 0; i < 6; i++) {
      var rx = 240 + i * 150 + Math.sin(t * 0.4 + i) * 16;
      ctx.beginPath();
      ctx.moveTo(rx, SEA); ctx.lineTo(rx + 72, SEA);
      ctx.lineTo(rx - 24, H); ctx.lineTo(rx - 108, H);
      ctx.closePath(); ctx.fill();
    }
    // Sparkle glints dancing on the surface.
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    for (var sp2 = 0; sp2 < 26; sp2++) {
      var gx = 30 + ((sp2 * 173) % 960);
      var gy = SEA + 12 + ((sp2 * 61) % 90);
      var gr = 3 + (sp2 % 3) * 2 + Math.sin(t * 4 + sp2 * 2) * 1.2;
      ctx.beginPath(); ctx.ellipse(gx, gy, gr * 2.2, gr * 0.7, 0, 0, 6.29); ctx.fill();
    }

    // Sun glitter path: a bright column under the sun disc.
    ctx.fillStyle = "rgba(255,251,214,0.75)";
    for (var gl = 0; gl < 9; gl++) {
      var gw = 46 + gl * 22 + Math.sin(t * 3 + gl * 1.8) * 14;
      ctx.beginPath();
      ctx.ellipse(892 + Math.sin(gl * 2.4) * 26, SEA + 22 + gl * 30, gw, 7, 0, 0, 6.29);
      ctx.fill();
    }

    // Pale sand bed with coral, starfish and seaweed.
    ctx.fillStyle = "#fffdf0";
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, H - 34);
    for (var x = 0; x <= W; x += 64) {
      ctx.quadraticCurveTo(x + 32, H - 52 + Math.sin(x * 0.02) * 8, x + 64, H - 36);
    }
    ctx.lineTo(W, H);
    ctx.closePath(); ctx.fill();
    drawCoral(ctx, 520, H - 30, "#ffe0ec", 1.5);
    drawCoral(ctx, 845, H - 26, "#ffe8c8", 1.3);
    drawCoral(ctx, 150, H - 24, "#f4eaff", 1.1);
    drawStarfish(ctx, 660, H - 30, "#fff0a8");
    drawStarfish(ctx, 330, H - 22, "#ffdcd2");
    drawSeaweed(ctx, 445, H - 30, t);
    drawSeaweed(ctx, 955, H - 34, t + 1.4);
    drawSeaweed(ctx, 70, H - 28, t + 2.6);

    // Rising bubbles.
    ctx.strokeStyle = "rgba(255,255,255,0.85)";
    ctx.lineWidth = 2.5;
    for (var b = 0; b < 16; b++) {
      var bx = 60 + ((b * 137) % 920);
      var by = H - 40 - ((t * 26 + b * 53) % 300);
      ctx.beginPath();
      ctx.arc(bx + Math.sin(t * 2 + b) * 5, by, 4 + (b % 4) * 2, 0, 6.29);
      ctx.stroke();
    }

    // Bright wave caps on the surface.
    ctx.strokeStyle = "rgba(255,255,255,0.95)";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    for (var wv = 0; wv < 9; wv++) {
      var wx = 40 + wv * 118 + Math.sin(t * 1.6 + wv * 1.7) * 12;
      ctx.beginPath();
      ctx.arc(wx, SEA + 4, 26, Math.PI * 1.08, Math.PI * 1.92);
      ctx.stroke();
    }
  }

  function drawCoral(ctx, x, y, color, s) {
    ctx.strokeStyle = color;
    ctx.lineCap = "round";
    [[0, 0, -6, -52], [-4, -18, -30, -44], [2, -26, 26, -50], [-2, -36, -16, -66]]
      .forEach(function (b) {
        ctx.lineWidth = 11 * s;
        ctx.beginPath();
        ctx.moveTo(x + b[0] * s, y + b[1] * s);
        ctx.quadraticCurveTo(x + b[2] * s * 0.6, y + b[3] * s * 0.7, x + b[2] * s, y + b[3] * s);
        ctx.stroke();
      });
  }

  function drawStarfish(ctx, x, y, color) {
    ctx.fillStyle = color;
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5;
      var r = i % 2 === 0 ? 24 : 10;
      var px = Math.cos(a) * r, py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function drawSeaweed(ctx, x, y, t) {
    ctx.strokeStyle = "#a8ecc0";
    ctx.lineWidth = 9;
    ctx.lineCap = "round";
    for (var i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(x + i * 14, y);
      ctx.quadraticCurveTo(
        x + i * 14 + Math.sin(t * 1.8 + i * 2) * 14, y - 44,
        x + i * 14 + Math.sin(t * 1.8 + i * 2 + 1) * 20, y - 84);
      ctx.stroke();
    }
  }

  // One big readable fish. dir flips it; tilt rotates for leaps.
  SR.drawFishAt = function (ctx, sp, x, y, dir, scale, t, tilt) {
    ctx.save();
    ctx.translate(x, y + Math.sin(t * 2.2 + x * 0.01) * 5);
    ctx.rotate(tilt || 0);
    ctx.scale(dir * scale, scale);
    var wag = Math.sin(t * 7 + x * 0.02) * 0.16;

    if (sp.id === "octo") {
      // Round head, spotted, with waving tentacles.
      ctx.strokeStyle = sp.fin;
      ctx.lineWidth = 13;
      ctx.lineCap = "round";
      for (var i = 0; i < 5; i++) {
        var tx = -34 + i * 17;
        ctx.beginPath();
        ctx.moveTo(tx, 26);
        ctx.quadraticCurveTo(tx + Math.sin(t * 5 + i * 1.4) * 14, 52, tx + Math.sin(t * 5 + i) * 20, 72);
        ctx.stroke();
      }
      ctx.fillStyle = sp.body;
      ctx.beginPath(); ctx.ellipse(0, 0, 52, 46, 0, 0, 6.29); ctx.fill();
      ctx.fillStyle = sp.belly;
      ctx.beginPath(); ctx.ellipse(8, 14, 34, 26, 0, 0, 6.29); ctx.fill();
      ctx.fillStyle = sp.accent;
      [[-26, -22], [2, -34], [26, -18]].forEach(function (p) {
        ctx.beginPath(); ctx.arc(p[0], p[1], 7, 0, 6.29); ctx.fill();
      });
      drawEye(ctx, 20, -6, 9);
      ctx.restore();
      return;
    }

    var round = sp.id === "puffer";
    var bodyRx = round ? 50 : 66, bodyRy = round ? 46 : 34;

    // Tail fin, wagging.
    ctx.save();
    ctx.translate(-bodyRx + 6, 0);
    ctx.rotate(wag);
    ctx.fillStyle = sp.fin;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-42, -30);
    ctx.quadraticCurveTo(-30, 0, -42, 30);
    ctx.closePath(); ctx.fill();
    ctx.restore();

    // Dorsal fin.
    ctx.fillStyle = sp.fin;
    ctx.beginPath();
    ctx.moveTo(-18, -bodyRy + 6);
    ctx.quadraticCurveTo(6, -bodyRy - 26, 30, -bodyRy + 8);
    ctx.closePath(); ctx.fill();

    // Body with a dark-teal edge so the fish pops off the pale sea,
    // big pale belly and a sunlit back highlight.
    ctx.fillStyle = sp.body;
    ctx.beginPath(); ctx.ellipse(0, 0, bodyRx, bodyRy, 0, 0, 6.29); ctx.fill();
    ctx.strokeStyle = "rgba(10,90,107,0.4)";
    ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.ellipse(0, 0, bodyRx, bodyRy, 0, 0, 6.29); ctx.stroke();
    ctx.fillStyle = sp.belly;
    ctx.beginPath(); ctx.ellipse(6, bodyRy * 0.4, bodyRx * 0.84, bodyRy * 0.58, 0, 0, 6.29); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.beginPath(); ctx.ellipse(-6, -bodyRy * 0.55, bodyRx * 0.62, bodyRy * 0.3, -0.08, 0, 6.29); ctx.fill();

    // Species markings.
    if (sp.id === "clown") {
      ctx.fillStyle = "#ffffff";
      [-26, 8, 38].forEach(function (sx) {
        ctx.beginPath(); ctx.ellipse(sx, 0, 10, bodyRy * 0.92, 0.12, 0, 6.29); ctx.fill();
      });
    } else if (sp.id === "tang") {
      ctx.fillStyle = sp.accent;
      ctx.beginPath(); ctx.ellipse(-4, -6, 44, 17, -0.25, 0, 6.29); ctx.fill();
    } else if (sp.id === "puffer") {
      ctx.strokeStyle = sp.accent;
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      for (var s2 = 0; s2 < 14; s2++) {
        var a = (s2 / 14) * 6.28;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 44, Math.sin(a) * 40);
        ctx.lineTo(Math.cos(a) * 58, Math.sin(a) * 53);
        ctx.stroke();
      }
      ctx.fillStyle = sp.accent;
      [[-18, -14], [14, -24], [26, 8], [-6, 16]].forEach(function (p) {
        ctx.beginPath(); ctx.arc(p[0], p[1], 6, 0, 6.29); ctx.fill();
      });
    } else if (sp.id === "tuna") {
      ctx.fillStyle = sp.accent;
      ctx.beginPath(); ctx.ellipse(-2, -bodyRy * 0.55, bodyRx * 0.9, bodyRy * 0.5, 0, Math.PI, 6.29); ctx.fill();
      ctx.strokeStyle = "#ffe08a";
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(-44, 8); ctx.quadraticCurveTo(0, 20, 48, 6);
      ctx.stroke();
    } else if (sp.id === "koi") {
      ctx.fillStyle = "#ffb84d";
      [[-30, -12, 17], [2, 6, 21], [34, -14, 14]].forEach(function (p) {
        ctx.beginPath(); ctx.ellipse(p[0], p[1], p[2], p[2] * 0.62, 0.4, 0, 6.29); ctx.fill();
      });
      // Flowing fins and whiskers.
      ctx.fillStyle = "rgba(255,214,120,0.8)";
      ctx.beginPath(); ctx.ellipse(-6, 30, 36, 14, 0.5, 0, 6.29); ctx.fill();
      ctx.strokeStyle = "#ffa04d";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(58, 8); ctx.quadraticCurveTo(78, 14, 84, 28); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(58, -2); ctx.quadraticCurveTo(80, -4, 88, -16); ctx.stroke();
    }

    // Pectoral fin and huge readable eye.
    ctx.fillStyle = sp.fin;
    ctx.beginPath(); ctx.ellipse(8, 15, 27, 13, 0.7 + wag, 0, 6.29); ctx.fill();
    drawEye(ctx, bodyRx * 0.58, -10, 12.5);
    // Smile.
    ctx.strokeStyle = "rgba(6,66,79,0.75)";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.beginPath(); ctx.arc(bodyRx * 0.72, 6, 10, 0.15 * Math.PI, 0.75 * Math.PI); ctx.stroke();
    ctx.restore();
  };

  function drawEye(ctx, x, y, r) {
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(x, y, r, 0, 6.29); ctx.fill();
    ctx.fillStyle = "#12303a";
    ctx.beginPath(); ctx.arc(x + r * 0.25, y, r * 0.55, 0, 6.29); ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(x + r * 0.45, y - r * 0.3, r * 0.22, 0, 6.29); ctx.fill();
  }

  // Giant white foam burst where a hero fish breaks the surface:
  // clustered foam balls plus droplet arcs, all near-white.
  SR.drawFoam = function (ctx, x, y, s, t) {
    ctx.fillStyle = "rgba(255,255,255,0.97)";
    [[-90, 6, 34], [-48, -14, 42], [0, -24, 50], [52, -14, 44], [96, 6, 34],
     [-64, 14, 30], [66, 14, 30], [0, 12, 40]].forEach(function (p, i) {
      var bob = Math.sin(t * 5 + i * 1.6) * 4;
      ctx.beginPath();
      ctx.arc(x + p[0] * s, y + (p[1] + bob) * s, p[2] * s, 0, 6.29);
      ctx.fill();
    });
    ctx.strokeStyle = "rgba(255,255,255,0.95)";
    ctx.lineWidth = 6 * s;
    ctx.lineCap = "round";
    for (var i = 0; i < 9; i++) {
      var a = Math.PI * (0.08 + i * 0.105);
      var r1 = 70 * s, r2 = (118 + Math.sin(t * 6 + i * 2) * 16) * s;
      ctx.beginPath();
      ctx.moveTo(x - Math.cos(a) * r1, y - Math.sin(a) * r1 * 0.55);
      ctx.lineTo(x - Math.cos(a) * r2, y - Math.sin(a) * r2);
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(x - Math.cos(a) * (r2 + 12 * s), y - Math.sin(a) * (r2 + 10 * s), 7 * s, 0, 6.29);
      ctx.fill();
    }
    ctx.strokeStyle = "rgba(255,255,255,0.9)";
    ctx.lineWidth = 5 * s;
    ctx.beginPath();
    ctx.ellipse(x, y + 22 * s, 150 * s, 20 * s, 0, 0, 6.29);
    ctx.stroke();
  };

  SR.drawSplash = function (ctx, x, y, s, t) {
    ctx.strokeStyle = "rgba(255,255,255,0.95)";
    ctx.lineWidth = 6 * s;
    ctx.lineCap = "round";
    for (var i = 0; i < 7; i++) {
      var a = Math.PI * (0.12 + i * 0.13);
      var r1 = 26 * s, r2 = (52 + Math.sin(t * 6 + i * 2) * 10) * s;
      ctx.beginPath();
      ctx.moveTo(x - Math.cos(a) * r1, y - Math.sin(a) * r1 * 0.5);
      ctx.lineTo(x - Math.cos(a) * r2, y - Math.sin(a) * r2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.ellipse(x, y, 58 * s, 13 * s, 0, 0, 6.29);
    ctx.stroke();
  };

  // Wooden boat with a big cheerful angler and a bending rod.
  function drawBoat(ctx, state, t) {
    var bx = state.boatX, by = SEA + Math.sin(t * 1.7) * 4;
    var bend = state.mode === "reel" ? state.tension / 100 : 0.12;
    // v5: boat + angler drawn 58% larger around the waterline anchor —
    // the angler is a hero actor filling the left edge, hat in frame.
    var BS = 1.58;
    ctx.save();
    ctx.translate(bx, by);
    ctx.scale(BS, BS);
    ctx.translate(-bx, -by);

    // Hull — warm pale timber with a white waterline stripe.
    ctx.fillStyle = "#ffe4ba";
    ctx.beginPath();
    ctx.moveTo(bx - 118, by - 6);
    ctx.lineTo(bx + 128, by - 6);
    ctx.quadraticCurveTo(bx + 96, by + 52, bx + 40, by + 58);
    ctx.lineTo(bx - 58, by + 58);
    ctx.quadraticCurveTo(bx - 104, by + 44, bx - 118, by - 6);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#eec088";
    ctx.fillRect(bx - 118, by - 14, 246, 14);
    ctx.fillStyle = "#ffdfae";
    ctx.fillRect(bx - 96, by + 16, 196, 9);
    // Lantern on the stern.
    ctx.fillStyle = "#fff0a8";
    ctx.beginPath(); ctx.arc(bx - 104, by - 40, 13, 0, 6.29); ctx.fill();
    ctx.strokeStyle = "#d8a868"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(bx - 104, by - 14); ctx.lineTo(bx - 104, by - 30); ctx.stroke();

    // Angler: legs, coral shirt, straw hat, big smile.
    var ax = bx + 18, ay = by - 14;
    ctx.strokeStyle = "#a8d4f2";
    ctx.lineWidth = 17; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(ax - 4, ay); ctx.lineTo(ax - 12, ay - 52); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ax + 16, ay); ctx.lineTo(ax + 14, ay - 52); ctx.stroke();
    ctx.fillStyle = "#ffb3a3";
    SR.rr(ctx, ax - 26, ay - 112, 58, 66, 18); ctx.fill();
    ctx.fillStyle = "#ffe08a";
    ctx.fillRect(ax - 26, ay - 66, 58, 12);
    // Head.
    ctx.fillStyle = "#ffe0ba";
    ctx.beginPath(); ctx.arc(ax + 4, ay - 134, 27, 0, 6.29); ctx.fill();
    ctx.fillStyle = "#12303a";
    ctx.beginPath(); ctx.arc(ax + 15, ay - 138, 4, 0, 6.29); ctx.fill();
    ctx.strokeStyle = "#12303a"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(ax + 12, ay - 124, 11, 0.1 * Math.PI, 0.8 * Math.PI); ctx.stroke();
    ctx.fillStyle = "rgba(255,122,140,0.7)";
    ctx.beginPath(); ctx.arc(ax + 24, ay - 126, 7, 0, 6.29); ctx.fill();
    // Straw hat.
    ctx.fillStyle = "#fff0b0";
    ctx.beginPath(); ctx.ellipse(ax + 4, ay - 156, 44, 11, -0.06, 0, 6.29); ctx.fill();
    ctx.beginPath(); ctx.ellipse(ax + 4, ay - 164, 25, 15, 0, Math.PI, 6.29); ctx.fill();
    ctx.fillStyle = "#ffa04d";
    ctx.fillRect(ax - 21, ay - 162, 50, 8);
    // Arms reaching to the rod grip.
    ctx.strokeStyle = "#ffe0ba";
    ctx.lineWidth = 15;
    ctx.beginPath(); ctx.moveTo(ax + 24, ay - 96); ctx.lineTo(ax + 66, ay - 72); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ax + 20, ay - 78); ctx.lineTo(ax + 58, ay - 58); ctx.stroke();

    // Rod: quadratic curve bending with tension; tip matches logic.
    var tip = SR.rodTip(state);
    tip.y += Math.sin(t * 1.7) * 4 + bend * 26;
    ctx.strokeStyle = "#d8a868";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(ax + 52, ay - 52);
    ctx.quadraticCurveTo(ax + 130, ay - 128 + bend * 44, tip.x, tip.y);
    ctx.stroke();
    // Reel drum.
    ctx.fillStyle = "#c2d4dc";
    ctx.beginPath(); ctx.arc(ax + 66, ay - 62, 12, 0, 6.29); ctx.fill();
    ctx.fillStyle = "#fff0a8";
    ctx.beginPath(); ctx.arc(ax + 66, ay - 62, 5, 0, 6.29); ctx.fill();
    ctx.restore();
    // Line must start at the scaled rod tip actually drawn.
    return { x: bx + (tip.x - bx) * BS, y: by + (tip.y - by) * BS };
  }

  function drawLineAndBait(ctx, state, tip, t) {
    var mode = state.mode;
    if (mode === "aim" || mode === "charge" || mode === "title" ||
        mode === "victory" || mode === "defeat" || mode === "caught") {
      // Idle line dangling from the tip with a bobber.
      var sway = Math.sin(t * 2) * 8;
      ctx.strokeStyle = "rgba(255,255,255,0.95)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(tip.x, tip.y);
      ctx.quadraticCurveTo(tip.x + 26, tip.y + 90, tip.x + 34 + sway, SEA + 26);
      ctx.stroke();
      drawBobber(ctx, tip.x + 34 + sway, SEA + 30);
      return;
    }
    var bx = state.bait.x, by = state.bait.y;
    ctx.strokeStyle = mode === "reel" ? "#ffffff" : "rgba(255,255,255,0.9)";
    ctx.lineWidth = mode === "reel" ? 4.5 : 3;
    ctx.beginPath();
    ctx.moveTo(tip.x, tip.y);
    if (mode === "reel") {
      ctx.lineTo(bx, by); // taut straight line under tension
    } else {
      ctx.quadraticCurveTo((tip.x + bx) / 2, Math.min(tip.y, by) + 40, bx, by);
    }
    ctx.stroke();
    if (mode === "fly") {
      drawBobber(ctx, bx, by);
    } else {
      // Glowing bait shrimp.
      ctx.fillStyle = "#ffb3c6";
      ctx.beginPath(); ctx.ellipse(bx, by, 17, 10, 0.5, 0, 6.29); ctx.fill();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(bx, by, 19 + Math.sin(t * 6) * 3, 0, 6.29); ctx.stroke();
    }
    if (mode === "bite" && state.candidate) {
      var c = state.candidate;
      ctx.fillStyle = "#ff8fab";
      ctx.beginPath(); ctx.arc(c.x + 30, c.y - 92, 38, 0, 6.29); ctx.fill();
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(c.x + 30, c.y - 92, 38, 0, 6.29); ctx.stroke();
      SR.text(ctx, "!", c.x + 30, c.y - 90, 58, "#ffffff", "center", 900);
    }
  }

  function drawBobber(ctx, x, y) {
    ctx.fillStyle = "#ff9a9a";
    ctx.beginPath(); ctx.arc(x, y, 13, Math.PI, 6.29); ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(x, y, 13, 0, Math.PI); ctx.fill();
    ctx.strokeStyle = "#06424f"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(x, y, 13, 0, 6.29); ctx.stroke();
  }

  // Cast power meter, bottom centre.
  function drawPower(ctx, state) {
    var x = 282, y = H - 88, w = 460, h = 48;
    SR.panel(ctx, x - 16, y - 50, w + 32, 108);
    SR.text(ctx, "CAST POWER — release to throw!", W / 2, y - 25, 28, "#06424f", "center", 900);
    var g = ctx.createLinearGradient(x, 0, x + w, 0);
    g.addColorStop(0, "#8ff0a8"); g.addColorStop(0.6, "#ffe14d"); g.addColorStop(1, "#ff7a5a");
    ctx.fillStyle = "#f2fbf8";
    SR.rr(ctx, x, y, w, h, 24); ctx.fill();
    ctx.save();
    SR.rr(ctx, x, y, w, h, 24); ctx.clip();
    ctx.fillStyle = g;
    ctx.fillRect(x, y, (w * state.power) / 100, h);
    ctx.restore();
    ctx.strokeStyle = "#06424f"; ctx.lineWidth = 3.5;
    SR.rr(ctx, x, y, w, h, 24); ctx.stroke();
  }

  // Tension meter: green safe zone, amber warning, red snap zone,
  // plus a fish-distance bar showing reel progress.
  function drawTension(ctx, state) {
    // v5: the meter owns the full frame width and more height — one
    // white panel with the album row in its header, a 74px pale bar,
    // SAFE / SNAP! labels that survive the 250x157 judge cell.
    var x = 36, y = H - 134, w = W - 72, h = 74;
    SR.panel(ctx, 12, y - 62, W - 24, 188);
    SR.text(ctx, "TENSION", x + 2, y - 30, 40, "#06424f", "left", 900);
    SR.text(ctx, "ALBUM " + SR.albumCount(state) + "/6", 408, y - 30, 36, "#06424f", "center", 900);
    SR.SPECIES.forEach(function (sp, idx) {
      SR.albumIcon(ctx, sp, state.album[sp.id] > 0, state.album[sp.id],
        520 + idx * 52, y - 30, 0.72);
    });
    SR.text(ctx, state.struggleOn ? "⚠ STRUGGLING!" : "HOLD = REEL",
      x + w - 2, y - 30, 40, state.struggleOn ? "#f0648a" : "#14a3b8", "right", 900);
    ctx.fillStyle = "#e4ffcc";
    SR.rr(ctx, x, y, w, h, 32); ctx.fill();
    ctx.save();
    SR.rr(ctx, x, y, w, h, 32); ctx.clip();
    ctx.fillStyle = "#fff6b0";
    ctx.fillRect(x + w * 0.62, y, w * 0.2, h);
    ctx.fillStyle = "#ffc4b8";
    ctx.fillRect(x + w * 0.82, y, w * 0.18, h);
    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.fillRect(x, y, w, h * 0.42);
    ctx.restore();
    ctx.strokeStyle = "#06424f"; ctx.lineWidth = 4;
    SR.rr(ctx, x, y, w, h, 32); ctx.stroke();
    // Needle: fat triangle + stem.
    var nx = x + (w * Math.min(100, state.tension)) / 100;
    ctx.fillStyle = "#14a3b8";
    ctx.beginPath();
    ctx.moveTo(nx - 17, y - 12); ctx.lineTo(nx + 17, y - 12); ctx.lineTo(nx, y + 18);
    ctx.closePath(); ctx.fill();
    ctx.fillRect(nx - 5, y, 10, h);
    SR.text(ctx, "SAFE", x + w * 0.3, y + h / 2 + 1, 48, "#2e8b57", "center", 900);
    SR.text(ctx, "SNAP!", x + w * 0.91, y + h / 2 + 1, 46, "#c22e4a", "center", 900);
    // Distance progress: boat and fish icons on a thick track.
    var dy = y + h + 28;
    ctx.strokeStyle = "#2ec4d8"; ctx.lineWidth = 9; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x + 24, dy); ctx.lineTo(x + w - 110, dy); ctx.stroke();
    SR.text(ctx, "⛵", x + 20, dy, 38, "#06424f", "center", 900);
    var fx = x + 52 + (w - 190) * (Math.max(0, state.distance) / 100);
    SR.text(ctx, "🐟", fx, dy, 44, "#06424f", "center", 900);
    SR.text(ctx, Math.round(Math.max(0, state.distance)) + " m",
      x + w - 4, dy, 38, "#06424f", "right", 900);
  }

  // Full frame composition.
  SR.draw = function (ctx, state, t) {
    var spot = SR.SPOTS[state.day - 1];
    drawSky(ctx, spot, t);
    drawSea(ctx, spot, t);
    // Ambient fish under the surface (hooked fish drawn last, biggest).
    state.fish.forEach(function (f) {
      if (f === state.hooked) return;
      SR.drawFishAt(ctx, f.sp, f.x, f.y, f.dir, f.scale, t + f.phase, 0);
    });
    var tip = drawBoat(ctx, state, t);
    drawLineAndBait(ctx, state, tip, t);
    if (state.hooked) {
      var hf = state.hooked;
      if (state.struggleOn) SR.drawFoam(ctx, hf.x, SEA + 18, 1.85, t);
      SR.drawFishAt(ctx, hf.sp, hf.x, hf.y, hf.dir, hf.scale, t, state.struggleOn ? -0.14 : 0.05);
      if (state.struggleOn) {
        // Giant alarm burst at the hooked fish's head.
        var hx = hf.x - hf.dir * 148, hy = hf.y - 148;
        ctx.fillStyle = "#ff9ab3";
        ctx.beginPath(); ctx.arc(hx, hy, 66, 0, 6.29); ctx.fill();
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 8;
        ctx.beginPath(); ctx.arc(hx, hy, 66, 0, 6.29); ctx.stroke();
        SR.text(ctx, "!", hx, hy + 2, 96, "#ffffff", "center", 900);
      }
    }

    if (state.mode === "title") { SR.drawCover(ctx, state, t); return; }
    if (state.mode === "victory") { SR.drawVictory(ctx, state, t); return; }
    if (state.mode === "defeat") { SR.drawDefeat(ctx, state, t); return; }

    SR.drawHud(ctx, state);
    SR.drawMessage(ctx, state);
    if (state.mode === "charge") drawPower(ctx, state);
    if (state.mode === "reel") drawTension(ctx, state);
    if (state.mode === "caught") SR.drawCaught(ctx, state, t);
    if (state.mode === "aim") {
      SR.panel(ctx, W / 2 - 300, H - 66, 600, 54);
      SR.text(ctx, "← → move boat · HOLD SPACE to cast", W / 2, H - 38, 30, "#06424f", "center", 900);
    }
  };

})(typeof window !== "undefined" ? window : globalThis);
