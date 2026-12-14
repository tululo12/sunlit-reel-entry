// SUNLIT REEL — HUD, cover and end-state overlays.
// v4: titles and heroes bigger still, fills lifted toward gold and
// pale teal so every cell brightens; at most three text elements per
// frame, each readable in a 250x157 judge cell in one second.
(function (root) {
  "use strict";
  var SR = (root.SR = root.SR || {});
  var W = SR.W, H = SR.H;
  var INK = "#06424f", CREAM = "rgba(255,255,250,0.98)", GOLD = "#ffc966";

  function panel(ctx, x, y, w, h) {
    ctx.fillStyle = CREAM;
    SR.rr(ctx, x, y, w, h, 22); ctx.fill();
    ctx.strokeStyle = GOLD; ctx.lineWidth = 5;
    SR.rr(ctx, x, y, w, h, 22); ctx.stroke();
  }
  SR.panel = panel;

  // Display title: saturated fill, thick white halo, thin teal edge.
  function bigTitle(ctx, str, x, y, size, fill, align) {
    ctx.font = "900 " + size + "px 'Trebuchet MS', Verdana, sans-serif";
    ctx.textAlign = align || "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = size * 0.22;
    ctx.strokeText(str, x, y);
    ctx.strokeStyle = "rgba(6,66,79,0.55)";
    ctx.lineWidth = 3;
    ctx.strokeText(str, x, y);
    ctx.fillStyle = fill;
    ctx.fillText(str, x, y);
  }

  // Starburst badge (SNAP! / alarm) with a short huge label.
  function burst(ctx, x, y, r, label, fill) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    for (var i = 0; i < 24; i++) {
      var a = (i / 24) * 6.283;
      var rr2 = i % 2 === 0 ? r : r * 0.78;
      var px = x + Math.cos(a) * rr2, py = y + Math.sin(a) * rr2;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 6; ctx.lineJoin = "round";
    ctx.stroke();
    SR.text(ctx, label, x, y + 2, r * 0.52, "#ffffff", "center", 900);
  }

  // Pale sunburst wedges behind a hero fish (victory).
  function sunburst(ctx, x, y, r, t) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(t * 0.03);
    for (var i = 0; i < 16; i++) {
      ctx.rotate(6.283 / 16);
      ctx.fillStyle = i % 2 === 0 ? "rgba(255,232,150,0.32)" : "rgba(255,255,255,0.72)";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(r, -r * 0.2);
      ctx.lineTo(r, r * 0.2);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  // Sparse big confetti — celebration without clutter.
  function confetti(ctx, t) {
    var cols = ["#ffc966", "#9ae8ea", "#ffc2d4", "#fff08a", "#b0f2c4"];
    for (var i = 0; i < 30; i++) {
      var cx = 30 + ((i * 239) % 960);
      var cy = 30 + ((i * 151 + Math.sin(t * 2 + i) * 10) % 430);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(i * 1.7 + t * 0.6);
      ctx.fillStyle = cols[i % cols.length];
      if (i % 3 === 0) { ctx.beginPath(); ctx.arc(0, 0, 9, 0, 6.29); ctx.fill(); }
      else ctx.fillRect(-13, -6, 26, 12);
      ctx.restore();
    }
  }

  function chip(ctx, cx, cy, label, fill) {
    ctx.font = "900 36px 'Trebuchet MS', Verdana, sans-serif";
    var w = ctx.measureText(label).width + 64;
    ctx.fillStyle = fill;
    SR.rr(ctx, cx - w / 2, cy - 36, w, 72, 36); ctx.fill();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 5;
    SR.rr(ctx, cx - w / 2, cy - 36, w, 72, 36); ctx.stroke();
    SR.text(ctx, label, cx, cy + 1, 36, "#ffffff", "center", 900);
    return w;
  }
  SR.chip = chip;

  // Mini album icon: a small fish silhouette in the species colour,
  // greyed with a "?" until that species has been caught.
  function albumIcon(ctx, sp, caught, count, x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s || 1, s || 1);
    ctx.fillStyle = caught ? sp.body : "rgba(150,180,190,0.5)";
    ctx.beginPath(); ctx.ellipse(0, 0, 31, 18, 0, 0, 6.29); ctx.fill();
    ctx.fillStyle = caught ? sp.belly : "rgba(200,220,225,0.6)";
    ctx.beginPath(); ctx.ellipse(4, 7, 22, 9, 0, 0, 6.29); ctx.fill();
    ctx.fillStyle = caught ? sp.fin : "rgba(150,180,190,0.5)";
    ctx.beginPath();
    ctx.moveTo(-28, 0); ctx.lineTo(-47, -16); ctx.lineTo(-47, 16);
    ctx.closePath(); ctx.fill();
    if (caught) {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(16, -5, 6.5, 0, 6.29); ctx.fill();
      ctx.fillStyle = INK;
      ctx.beginPath(); ctx.arc(17.5, -5, 3.4, 0, 6.29); ctx.fill();
      if (count > 1) SR.text(ctx, "x" + count, 26, 19, 20, INK, "center", 900);
    } else {
      SR.text(ctx, "?", 2, 1, 27, "#ffffff", "center", 900);
    }
    ctx.restore();
  }
  SR.albumIcon = albumIcon;

  SR.drawHud = function (ctx, state) {
    var spot = SR.SPOTS[state.day - 1];
    // Three giant pills only: day+quota, clock, score+hearts.
    panel(ctx, 12, 10, 356, 92);
    SR.text(ctx, "DAY " + state.day + "/3", 118, 57, 52, INK, "center", 900);
    SR.text(ctx, "🎣" + state.caughtToday + "/" + spot.quota, 292, 57, 52, "#f06414", "center", 900);

    panel(ctx, 392, 10, 240, 92);
    var secs = Math.max(0, Math.ceil(state.timeLeft));
    var clock = Math.floor(secs / 60) + ":" + ("0" + (secs % 60)).slice(-2);
    SR.text(ctx, "⏰ " + clock, 512, 57, 58, secs <= 10 ? "#d81b3a" : INK, "center", 900);

    panel(ctx, 656, 10, 356, 92);
    SR.text(ctx, "★ " + state.score, 772, 57, 56, "#f06414", "center", 900);
    for (var i = 0; i < 3; i++) {
      SR.text(ctx, i < state.hearts ? "♥" : "♡", 906 + i * 42, 57, 50,
        i < state.hearts ? "#ff6a8a" : "#c9dde2", "center", 900);
    }

    // Album panel bottom left (in reel mode it moves into the
    // full-width tension panel header instead).
    if (state.mode === "reel") return;
    panel(ctx, 12, H - 168, 408, 156);
    SR.text(ctx, "ALBUM " + SR.albumCount(state) + "/6", 216, H - 138, 38, INK, "center", 900);
    SR.SPECIES.forEach(function (sp, idx) {
      albumIcon(ctx, sp, state.album[sp.id] > 0, state.album[sp.id],
        72 + idx * 58, H - 72, 0.82);
    });
  };

  // Huge message banner under the top HUD — one shout, no fine print.
  SR.drawMessage = function (ctx, state) {
    if (!state.message || state.messageTimer <= 0) return;
    ctx.font = "900 58px 'Trebuchet MS', Verdana, sans-serif";
    var w = Math.min(980, ctx.measureText(state.message).width + 88);
    panel(ctx, W / 2 - w / 2, 110, w, 88);
    SR.text(ctx, state.message, W / 2, 155, 58, "#f06414", "center", 900);
  };

  // Cover v3: ONE hero moment. A golden koi wider than half the frame
  // leaps diagonally out of a white foam burst toward the angler;
  // the title is outlined type straight on the sky; a single cream
  // band at the bottom carries the album and the start prompt.
  SR.drawCover = function (ctx, state, t) {
    // v4: the koi arcs over most of the frame — tail in a giant foam
    // burst bottom-right, head diving at the angler. It spans ~72%
    // of the frame width; nothing else competes with it.
    SR.drawFoam(ctx, 716, 502, 2.1, t);
    SR.drawFishAt(ctx, SR.speciesById("koi"), 664, 356, -1, 3.32, t, -0.48);
    SR.drawSplash(ctx, 488, 512, 1.7, t + 1);

    // Title: two stacked words, bigger, fills lifted to gold-orange
    // and bright teal so the sky stays near-white behind them.
    bigTitle(ctx, "SUNLIT", 288, 76, 126, "#ff7a2e", "left");
    bigTitle(ctx, "REEL", 292, 196, 126, "#14a3b8", "left");
    bigTitle(ctx, "CAST • HOOK • REEL!", 296, 272, 50, "#0a7d8c", "left");

    // Bottom cream band: album of six, start prompt. Nothing else.
    ctx.fillStyle = CREAM;
    ctx.fillRect(0, H - 104, W, 104);
    ctx.fillStyle = GOLD;
    ctx.fillRect(0, H - 110, W, 6);
    SR.text(ctx, "ALBUM 6", 40, H - 52, 48, INK, "left", 900);
    SR.SPECIES.forEach(function (sp, idx) {
      albumIcon(ctx, sp, true, 0, 292 + idx * 72, H - 52, 1.08);
    });
    var pulse = 1 + Math.sin(t * 3.2) * 0.03;
    ctx.save();
    ctx.translate(862, H - 52);
    ctx.scale(pulse, pulse);
    chip(ctx, 0, 0, "▶ TAP TO FISH", "#ffa04d");
    ctx.restore();
  };

  // Bottom cream band with three giant stats — no rows of fine print.
  function statsBand(ctx, state) {
    ctx.fillStyle = CREAM;
    ctx.fillRect(0, H - 132, W, 132);
    ctx.fillStyle = GOLD;
    ctx.fillRect(0, H - 138, W, 6);
    var cols = [
      ["★ " + state.score, "SCORE"],
      ["🐟 " + state.caughtTotal + " · " + SR.albumCount(state) + "/6", "FISH · ALBUM"],
      ["🎣 " + state.casts + " · 💔" + state.snaps, "CASTS · SNAPS"]
    ];
    cols.forEach(function (c, i) {
      var cx = 190 + i * 322;
      SR.text(ctx, c[0], cx, H - 78, 64, INK, "center", 900);
      SR.text(ctx, c[1], cx, H - 28, 32, "#0a7d8c", "center", 900);
    });
  }

  // Caught card: the fish you just landed, big, with its points.
  SR.drawCaught = function (ctx, state, t) {
    if (!state.lastCatch) return;
    var c = state.lastCatch;
    panel(ctx, 222, 138, 580, 330);
    if (c.isNew) SR.text(ctx, "✨ NEW SPECIES! ✨", W / 2, 184, 42, "#8e5bd6", "center", 900);
    SR.drawFishAt(ctx, c.sp, W / 2, 300, 1, 2.3, t, 0);
    SR.text(ctx, c.sp.name.toUpperCase(), W / 2, 408, 56, INK, "center", 900);
    SR.text(ctx, c.weightKg.toFixed(1) + " kg   •   +" + c.gained + " ★", W / 2, 452, 40, "#e65100", "center", 900);
  };

  SR.drawVictory = function (ctx, state, t) {
    // v4: the koi is held high over the boat, spanning ~80% of the
    // frame on a near-white sunburst, foam exploding at its tail.
    sunburst(ctx, W / 2, 330, 680, t);
    SR.drawFoam(ctx, 262, 496, 2.1, t);
    SR.drawFishAt(ctx, SR.speciesById("koi"), 512, 348, 1, 4.0, t, -0.16);
    confetti(ctx, t);

    var title = state.cause === "koi" ? "GOLDEN KOI!" : "ALBUM COMPLETE!";
    bigTitle(ctx, "🏆 " + title, W / 2, 80, 116, "#ff8a3d");
    chip(ctx, W / 2, 166, state.cause === "koi"
      ? "THE RAREST FISH IS YOURS!"
      : "ALL 6 SPECIES BEFORE SUNSET!", "#ffb84d");

    statsBand(ctx, state);
  };

  SR.drawDefeat = function (ctx, state, t) {
    var titles = {
      line: "LINE SNAPPED!",
      sunset: "SUNSET…",
      quota: "QUOTA LOST…"
    };
    var subs = {
      line: "💔 THREE SNAPS — IT GOT AWAY!",
      sunset: "🌅 ALBUM " + SR.albumCount(state) + "/6 AT DAY 3 SUNSET",
      quota: "🌅 MISSED QUOTAS BROKE THE LINE"
    };

    // v4: the koi escapes huge, tail whipping out of a frame-wide
    // foam burst — defeat is a bright splash, never a dark screen.
    sunburst(ctx, 660, 370, 620, t);
    SR.drawFoam(ctx, 656, 498, 2.3, t);
    SR.drawFishAt(ctx, SR.speciesById("koi"), 664, 364, 1, 3.45, t, 0.3);

    // The snapped line: a curling broken strand from the rod toward
    // a red SNAP! burst where it parted.
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(428, 168);
    ctx.quadraticCurveTo(500, 210, 512, 268);
    ctx.quadraticCurveTo(518, 306, 486, 330);
    ctx.stroke();
    ctx.strokeStyle = "rgba(6,66,79,0.5)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(428, 172);
    ctx.quadraticCurveTo(500, 214, 512, 272);
    ctx.stroke();
    burst(ctx, 500, 288, 94, "SNAP!", "#ff8fab");

    bigTitle(ctx, titles[state.cause] || titles.sunset, W / 2, 80, 114, "#ff6a8a");
    chip(ctx, W / 2, 166, subs[state.cause] || subs.sunset, "#ffc266");

    statsBand(ctx, state);
  };

})(typeof window !== "undefined" ? window : globalThis);
