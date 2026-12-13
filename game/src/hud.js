// SUNLIT REEL — HUD, cover and end-state overlays.
// Cream panels, giant numbers, result text that survives a 250x157 cell.
(function (root) {
  "use strict";
  var SR = (root.SR = root.SR || {});
  var W = SR.W, H = SR.H;
  var INK = "#06424f", CREAM = "rgba(255,251,232,0.95)", GOLD = "#ffb300";

  function panel(ctx, x, y, w, h) {
    ctx.fillStyle = CREAM;
    SR.rr(ctx, x, y, w, h, 20); ctx.fill();
    ctx.strokeStyle = GOLD; ctx.lineWidth = 4;
    SR.rr(ctx, x, y, w, h, 20); ctx.stroke();
  }
  SR.panel = panel;

  function chip(ctx, cx, cy, label, fill) {
    ctx.font = "800 25px 'Trebuchet MS', Verdana, sans-serif";
    var w = ctx.measureText(label).width + 40;
    ctx.fillStyle = fill;
    SR.rr(ctx, cx - w / 2, cy - 24, w, 48, 24); ctx.fill();
    SR.text(ctx, label, cx, cy + 1, 25, "#ffffff");
    return w;
  }
  SR.chip = chip;

  // Mini album icon: a small fish silhouette in the species colour,
  // greyed with a "?" until that species has been caught.
  function albumIcon(ctx, sp, caught, count, x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = caught ? sp.body : "rgba(140,170,180,0.55)";
    ctx.beginPath(); ctx.ellipse(0, 0, 26, 15, 0, 0, 6.29); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-24, 0); ctx.lineTo(-40, -13); ctx.lineTo(-40, 13);
    ctx.closePath(); ctx.fill();
    if (caught) {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(13, -4, 5, 0, 6.29); ctx.fill();
      ctx.fillStyle = INK;
      ctx.beginPath(); ctx.arc(14, -4, 2.6, 0, 6.29); ctx.fill();
      if (count > 1) SR.text(ctx, "x" + count, 22, 16, 17, INK, "center", 900);
    } else {
      SR.text(ctx, "?", 2, 1, 22, "#ffffff", "center", 900);
    }
    ctx.restore();
  }

  SR.drawHud = function (ctx, state) {
    var spot = SR.SPOTS[state.day - 1];
    // Day + spot pill, top left.
    panel(ctx, 16, 14, 308, 76);
    SR.text(ctx, "DAY " + state.day + "/3", 96, 42, 38, INK, "center", 900);
    SR.text(ctx, spot.name, 96, 72, 21, "#0a7d8c", "center", 800);
    SR.text(ctx, "🎣 " + state.caughtToday + "/" + spot.quota, 252, 52, 36, "#e65100", "center", 900);

    // Timer pill, top centre — turns red under ten seconds.
    panel(ctx, 412, 14, 200, 76);
    var secs = Math.max(0, Math.ceil(state.timeLeft));
    var clock = Math.floor(secs / 60) + ":" + ("0" + (secs % 60)).slice(-2);
    SR.text(ctx, "⏰ " + clock, 512, 53, 44, secs <= 10 ? "#d81b3a" : INK, "center", 900);

    // Score + line-strength hearts, top right.
    panel(ctx, 700, 14, 308, 76);
    SR.text(ctx, "★ " + state.score, 796, 53, 40, "#e65100", "center", 900);
    for (var i = 0; i < 3; i++) {
      SR.text(ctx, i < state.hearts ? "♥" : "♡", 920 + i * 34, 53, 36,
        i < state.hearts ? "#ff3d6e" : "#b9cdd2", "center", 900);
    }

    // Album strip, bottom left: six species slots with counts.
    panel(ctx, 16, H - 92, 470, 76);
    SR.text(ctx, "ALBUM " + SR.albumCount(state) + "/6", 92, H - 54, 26, INK, "center", 900);
    SR.SPECIES.forEach(function (sp, idx) {
      albumIcon(ctx, sp, state.album[sp.id] > 0, state.album[sp.id], 205 + idx * 52, H - 54);
    });
  };

  // Big message banner under the top HUD.
  SR.drawMessage = function (ctx, state) {
    if (!state.message || state.messageTimer <= 0) return;
    ctx.font = "900 34px 'Trebuchet MS', Verdana, sans-serif";
    var w = Math.min(940, ctx.measureText(state.message).width + 56);
    panel(ctx, W / 2 - w / 2, 104, w, 58);
    SR.text(ctx, state.message, W / 2, 134, 34, INK, "center", 900);
  };

  // Cover: giant title, leaping hero fish, system chips, album preview.
  // The lagoon, boat and angler behind it are the real game scene.
  SR.drawCover = function (ctx, state, t) {
    // Leaping silver tuna, right of centre, with splash crown.
    SR.drawFishAt(ctx, SR.speciesById("tuna"), 712, 330, -1, 2.5, t, -0.5);
    SR.drawSplash(ctx, 712, 452, 1.5, t);
    // Leaping golden koi, lower right — the prize.
    SR.drawFishAt(ctx, SR.speciesById("koi"), 878, 468, -1, 1.9, t + 2, -0.35);
    SR.drawSplash(ctx, 878, 552, 1.1, t + 1);

    // Title block on a cream banner, shifted right so the hero
    // angler stays fully visible on the left.
    panel(ctx, 292, 26, 668, 138);
    SR.text(ctx, "SUNLIT REEL", 626, 82, 80, "#e65100", "center", 900);
    SR.text(ctx, "Cast • Hook • Reel — complete the 6-fish album!", 626, 136, 27, INK, "center", 800);

    // System chips row.
    var labels = [["CAST", "#0a9db5"], ["HOOK !", "#ff7a1a"], ["REEL", "#27b45e"], ["ALBUM 6 FISH", "#8e5bd6"]];
    var widths = labels.map(function (l) {
      ctx.font = "800 25px 'Trebuchet MS', Verdana, sans-serif";
      return ctx.measureText(l[0]).width + 40;
    });
    var total = widths.reduce(function (a, b) { return a + b; }, 0) + 18 * (labels.length - 1);
    var cx = 626 - total / 2;
    labels.forEach(function (l, i) {
      chip(ctx, cx + widths[i] / 2, 196, l[0], l[1]);
      cx += widths[i] + 18;
    });

    // Album preview panel, bottom centre: all six species to collect.
    panel(ctx, 272, H - 104, 480, 88);
    SR.text(ctx, "COLLECT ALL 6 — LAND THE GOLDEN KOI!", W / 2, H - 84, 22, INK, "center", 900);
    SR.SPECIES.forEach(function (sp, idx) {
      albumIcon(ctx, sp, true, 0, 348 + idx * 66, H - 42);
    });

    // Start prompt on a cream pill over open water, left side.
    var pulse = 1 + Math.sin(t * 3.2) * 0.03;
    ctx.save();
    ctx.translate(248, 372);
    ctx.scale(pulse, pulse);
    panel(ctx, -196, -30, 392, 60);
    SR.text(ctx, "▶ PRESS ENTER / TAP TO FISH", 0, 1, 27, "#e65100", "center", 900);
    ctx.restore();
  };

  function statsPanel(ctx, state, cx, cy) {
    panel(ctx, cx - 250, cy - 86, 500, 172);
    var rows = [
      ["★ SCORE", String(state.score)],
      ["🐟 FISH CAUGHT", state.caughtTotal + "  •  album " + SR.albumCount(state) + "/6"],
      ["🎣 CASTS", String(state.casts) + "  •  line snaps " + state.snaps]
    ];
    rows.forEach(function (row, i) {
      SR.text(ctx, row[0], cx - 222, cy - 48 + i * 50, 27, "#0a7d8c", "left", 800);
      SR.text(ctx, row[1], cx + 222, cy - 48 + i * 50, 32, INK, "right", 900);
    });
  }

  // Caught card: the fish you just landed, big, with its points.
  SR.drawCaught = function (ctx, state, t) {
    if (!state.lastCatch) return;
    var c = state.lastCatch;
    panel(ctx, 292, 168, 440, 250);
    if (c.isNew) SR.text(ctx, "✨ NEW SPECIES! ✨", W / 2, 204, 30, "#8e5bd6", "center", 900);
    SR.drawFishAt(ctx, c.sp, W / 2, 288, 1, 1.55, t, 0);
    SR.text(ctx, c.sp.name.toUpperCase(), W / 2, 364, 40, INK, "center", 900);
    SR.text(ctx, c.weightKg.toFixed(1) + " kg   •   +" + c.gained + " ★", W / 2, 400, 28, "#e65100", "center", 900);
  };

  SR.drawVictory = function (ctx, state, t) {
    // Giant golden koi leaping over the lagoon.
    SR.drawFishAt(ctx, SR.speciesById("koi"), W / 2, 300, 1, 2.9, t, -0.18);
    SR.drawSplash(ctx, W / 2 - 90, 448, 1.7, t);
    SR.drawSplash(ctx, W / 2 + 170, 452, 1.2, t + 1);

    panel(ctx, 112, 30, 800, 150);
    var title = state.cause === "koi" ? "🏆 GOLDEN KOI CAUGHT!" : "🏆 ALBUM COMPLETE!";
    SR.text(ctx, title, W / 2, 92, 68, "#e65100", "center", 900);
    SR.text(ctx, state.cause === "koi"
      ? "The rarest fish in the lagoon is yours!"
      : "All six species collected before sunset!",
      W / 2, 148, 28, INK, "center", 800);

    statsPanel(ctx, state, W / 2, 540);
    chip(ctx, W / 2, 198, "ENTER / TAP — FISH AGAIN", "#ff7a1a");
  };

  SR.drawDefeat = function (ctx, state, t) {
    var titles = {
      line: "💔 THE LINE SNAPPED",
      sunset: "🌅 SUNSET — ALBUM INCOMPLETE",
      quota: "🌅 THE QUOTA SLIPPED AWAY"
    };
    var subs = {
      line: "Three snaps — the big ones got away this time.",
      sunset: "Day 3 ended with " + SR.albumCount(state) + " of 6 species in the album.",
      quota: "Missed quotas cost the last of your line strength."
    };
    panel(ctx, 72, 30, 880, 150);
    SR.text(ctx, titles[state.cause] || titles.sunset, W / 2, 92, 60, "#c2183f", "center", 900);
    SR.text(ctx, subs[state.cause] || subs.sunset, W / 2, 148, 27, INK, "center", 800);

    // The one that got away, swimming off.
    SR.drawFishAt(ctx, SR.speciesById("koi"), 742, 360, 1, 2.0, t, 0.08);
    SR.text(ctx, "the golden koi swims on…", 742, 452, 25, "#ffffff", "center", 900);

    statsPanel(ctx, state, 330, 540);
    chip(ctx, W / 2, 198, "ENTER / TAP — TRY AGAIN", "#ff7a1a");
  };

})(typeof window !== "undefined" ? window : globalThis);
