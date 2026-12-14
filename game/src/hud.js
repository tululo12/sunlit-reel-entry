// SUNLIT REEL — HUD, cover and end-state overlays.
// v5: a new hero composition — oversized titles, giant pale fish,
// light chips with ink text, white panels only. At most three text
// elements per frame, each readable in a 250x157 cell in one second.
(function (root) {
  "use strict";
  var SR = (root.SR = root.SR || {});
  var W = SR.W, H = SR.H;
  var INK = "#0a5a6b", CREAM = "rgba(255,255,255,0.99)", GOLD = "#ffd98a";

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
    ctx.lineWidth = size * 0.24;
    ctx.strokeText(str, x, y);
    ctx.strokeStyle = "rgba(10,90,107,0.5)";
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
    SR.text(ctx, label, x, y + 2, r * 0.52, "#8c1d38", "center", 900);
  }

  // Pale sunburst wedges behind a hero fish (victory).
  function sunburst(ctx, x, y, r, t) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(t * 0.03);
    for (var i = 0; i < 16; i++) {
      ctx.rotate(6.283 / 16);
      ctx.fillStyle = i % 2 === 0 ? "rgba(255,240,180,0.28)" : "rgba(255,255,255,0.85)";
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
    var cols = ["#ffd98a", "#c2f2f2", "#ffd9e8", "#fff6b0", "#d2f7dc"];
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
    ctx.font = "900 40px 'Trebuchet MS', Verdana, sans-serif";
    var w = ctx.measureText(label).width + 72;
    ctx.fillStyle = fill;
    SR.rr(ctx, cx - w / 2, cy - 40, w, 80, 40); ctx.fill();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 5;
    SR.rr(ctx, cx - w / 2, cy - 40, w, 80, 40); ctx.stroke();
    SR.text(ctx, label, cx, cy + 1, 40, INK, "center", 900);
    return w;
  }
  SR.chip = chip;

  // Mini album icon: a small fish silhouette in the species colour,
  // greyed with a "?" until that species has been caught.
  function albumIcon(ctx, sp, caught, count, x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s || 1, s || 1);
    ctx.fillStyle = caught ? sp.body : "rgba(190,214,222,0.55)";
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
    SR.text(ctx, "🎣" + state.caughtToday + "/" + spot.quota, 292, 57, 54, "#ff8a3d", "center", 900);

    panel(ctx, 392, 10, 240, 92);
    var secs = Math.max(0, Math.ceil(state.timeLeft));
    var clock = Math.floor(secs / 60) + ":" + ("0" + (secs % 60)).slice(-2);
    SR.text(ctx, "⏰ " + clock, 512, 57, 58, secs <= 10 ? "#d81b3a" : INK, "center", 900);

    panel(ctx, 656, 10, 356, 92);
    SR.text(ctx, "★ " + state.score, 772, 57, 58, "#ff8a3d", "center", 900);
    for (var i = 0; i < 3; i++) {
      SR.text(ctx, i < state.hearts ? "♥" : "♡", 906 + i * 42, 57, 52,
        i < state.hearts ? "#ff9ab3" : "#dcecf0", "center", 900);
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
    ctx.font = "900 62px 'Trebuchet MS', Verdana, sans-serif";
    var w = Math.min(990, ctx.measureText(state.message).width + 88);
    panel(ctx, W / 2 - w / 2, 108, w, 92);
    SR.text(ctx, state.message, W / 2, 155, 62, "#ff8a3d", "center", 900);
  };

  // Cover v3: ONE hero moment. A golden koi wider than half the frame
  // leaps diagonally out of a white foam burst toward the angler;
  // the title is outlined type straight on the sky; a single cream
  // band at the bottom carries the album and the start prompt.
  SR.drawCover = function (ctx, state, t) {
    // v5: the koi arcs corner to corner — tail in a frame-wide foam
    // burst bottom-right, head diving at the giant angler. It spans
    // ~80% of the frame width; nothing else competes with it.
    SR.drawFoam(ctx, 736, 506, 2.45, t);
    SR.drawFishAt(ctx, SR.speciesById("koi"), 682, 364, -1, 3.75, t, -0.38);
    SR.drawSplash(ctx, 468, 514, 1.9, t + 1);

    // Title: two stacked words, oversized, fills lifted to pale
    // orange and bright teal so the sky stays white behind them.
    bigTitle(ctx, "SUNLIT", 272, 72, 142, "#ffa04d", "left");
    bigTitle(ctx, "REEL", 276, 202, 142, "#2ec4d8", "left");
    bigTitle(ctx, "CAST • HOOK • REEL!", 280, 282, 54, "#14a3b8", "left");

    // Bottom cream band: album of six, start prompt. Nothing else.
    ctx.fillStyle = CREAM;
    ctx.fillRect(0, H - 112, W, 112);
    ctx.fillStyle = GOLD;
    ctx.fillRect(0, H - 118, W, 6);
    SR.text(ctx, "ALBUM 6", 36, H - 56, 52, INK, "left", 900);
    SR.SPECIES.forEach(function (sp, idx) {
      albumIcon(ctx, sp, true, 0, 320 + idx * 64, H - 56, 1.16);
    });
    var pulse = 1 + Math.sin(t * 3.2) * 0.03;
    ctx.save();
    ctx.translate(856, H - 56);
    ctx.scale(pulse, pulse);
    chip(ctx, 0, 0, "▶ TAP TO FISH", "#ffd98a");
    ctx.restore();
  };

  // Bottom cream band with three giant stats — no rows of fine print.
  function statsBand(ctx, state) {
    ctx.fillStyle = CREAM;
    ctx.fillRect(0, H - 142, W, 142);
    ctx.fillStyle = GOLD;
    ctx.fillRect(0, H - 148, W, 6);
    var cols = [
      ["★ " + state.score, "SCORE"],
      ["🐟 " + state.caughtTotal + " · " + SR.albumCount(state) + "/6", "FISH · ALBUM"],
      ["🎣 " + state.casts + " · 💔" + state.snaps, "CASTS · SNAPS"]
    ];
    cols.forEach(function (c, i) {
      var cx = 190 + i * 322;
      SR.text(ctx, c[0], cx, H - 84, 68, INK, "center", 900);
      SR.text(ctx, c[1], cx, H - 30, 34, "#14a3b8", "center", 900);
    });
  }

  // Caught card: the fish you just landed, big, with its points.
  SR.drawCaught = function (ctx, state, t) {
    if (!state.lastCatch) return;
    var c = state.lastCatch;
    panel(ctx, 222, 138, 580, 330);
    if (c.isNew) SR.text(ctx, "✨ NEW SPECIES! ✨", W / 2, 184, 44, "#b388e8", "center", 900);
    SR.drawFishAt(ctx, c.sp, W / 2, 300, 1, 2.6, t, 0);
    SR.text(ctx, c.sp.name.toUpperCase(), W / 2, 408, 58, INK, "center", 900);
    SR.text(ctx, c.weightKg.toFixed(1) + " kg   •   +" + c.gained + " ★", W / 2, 452, 42, "#ff8a3d", "center", 900);
  };

  SR.drawVictory = function (ctx, state, t) {
    // v5: the koi is held high over the boat, spanning ~88% of the
    // frame on a white sunburst, foam exploding at its tail.
    sunburst(ctx, W / 2, 330, 720, t);
    SR.drawFoam(ctx, 248, 500, 2.45, t);
    SR.drawFishAt(ctx, SR.speciesById("koi"), 518, 352, 1, 4.45, t, -0.14);
    confetti(ctx, t);

    var title = state.cause === "koi" ? "GOLDEN KOI!" : "ALBUM COMPLETE!";
    bigTitle(ctx, "🏆 " + title, W / 2, 78, 128, "#ffa04d");
    chip(ctx, W / 2, 172, state.cause === "koi"
      ? "THE RAREST FISH IS YOURS!"
      : "ALL 6 SPECIES BEFORE SUNSET!", "#ffd98a");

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

    // v5: the koi escapes huge, tail whipping out of a frame-wide
    // foam burst — defeat is a bright splash, never a dark screen.
    sunburst(ctx, 660, 370, 680, t);
    SR.drawFoam(ctx, 664, 502, 2.6, t);
    SR.drawFishAt(ctx, SR.speciesById("koi"), 676, 362, 1, 3.85, t, 0.28);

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
    burst(ctx, 500, 288, 108, "SNAP!", "#ffb3c6");

    bigTitle(ctx, titles[state.cause] || titles.sunset, W / 2, 78, 128, "#ff8fab");
    chip(ctx, W / 2, 172, subs[state.cause] || subs.sunset, "#ffe0b3");

    statsBand(ctx, state);
  };

})(typeof window !== "undefined" ? window : globalThis);
