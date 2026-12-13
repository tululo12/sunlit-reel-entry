// SUNLIT REEL — HUD, cover and end-state overlays.
// Cream panels, giant numbers, result text that survives a 250x157 cell.
(function (root) {
  "use strict";
  var SR = (root.SR = root.SR || {});
  var W = SR.W, H = SR.H;
  var INK = "#06424f", CREAM = "rgba(255,253,240,0.97)", GOLD = "#ffb300";

  function panel(ctx, x, y, w, h) {
    ctx.fillStyle = CREAM;
    SR.rr(ctx, x, y, w, h, 20); ctx.fill();
    ctx.strokeStyle = GOLD; ctx.lineWidth = 4;
    SR.rr(ctx, x, y, w, h, 20); ctx.stroke();
  }
  SR.panel = panel;

  function chip(ctx, cx, cy, label, fill) {
    ctx.font = "900 29px 'Trebuchet MS', Verdana, sans-serif";
    var w = ctx.measureText(label).width + 48;
    ctx.fillStyle = fill;
    SR.rr(ctx, cx - w / 2, cy - 28, w, 56, 28); ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.9)"; ctx.lineWidth = 3;
    SR.rr(ctx, cx - w / 2, cy - 28, w, 56, 28); ctx.stroke();
    SR.text(ctx, label, cx, cy + 1, 29, "#ffffff", "center", 900);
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

  SR.drawHud = function (ctx, state) {
    var spot = SR.SPOTS[state.day - 1];
    // Day + spot pill, top left.
    panel(ctx, 14, 12, 322, 84);
    SR.text(ctx, "DAY " + state.day + "/3", 100, 42, 44, INK, "center", 900);
    SR.text(ctx, spot.name, 100, 76, 24, "#0a7d8c", "center", 900);
    SR.text(ctx, "🎣 " + state.caughtToday + "/" + spot.quota, 264, 55, 42, "#e65100", "center", 900);

    // Timer pill, top centre — turns red under ten seconds.
    panel(ctx, 404, 12, 216, 84);
    var secs = Math.max(0, Math.ceil(state.timeLeft));
    var clock = Math.floor(secs / 60) + ":" + ("0" + (secs % 60)).slice(-2);
    SR.text(ctx, "⏰ " + clock, 512, 55, 50, secs <= 10 ? "#d81b3a" : INK, "center", 900);

    // Score + line-strength hearts, top right.
    panel(ctx, 688, 12, 322, 84);
    SR.text(ctx, "★ " + state.score, 792, 55, 46, "#e65100", "center", 900);
    for (var i = 0; i < 3; i++) {
      SR.text(ctx, i < state.hearts ? "♥" : "♡", 918 + i * 38, 55, 42,
        i < state.hearts ? "#ff3d6e" : "#b9cdd2", "center", 900);
    }

    // Album strip, bottom left: six species slots with counts.
    panel(ctx, 14, H - 98, 486, 84);
    SR.text(ctx, "ALBUM " + SR.albumCount(state) + "/6", 94, H - 56, 30, INK, "center", 900);
    SR.SPECIES.forEach(function (sp, idx) {
      albumIcon(ctx, sp, state.album[sp.id] > 0, state.album[sp.id], 214 + idx * 55, H - 56, 0.76);
    });
  };

  // Big message banner under the top HUD.
  SR.drawMessage = function (ctx, state) {
    if (!state.message || state.messageTimer <= 0) return;
    ctx.font = "900 38px 'Trebuchet MS', Verdana, sans-serif";
    var w = Math.min(960, ctx.measureText(state.message).width + 64);
    panel(ctx, W / 2 - w / 2, 106, w, 64);
    SR.text(ctx, state.message, W / 2, 139, 38, INK, "center", 900);
  };

  // Cover: giant title, leaping hero fish, system chips, album preview.
  // The lagoon, boat and angler behind it are the real game scene.
  SR.drawCover = function (ctx, state, t) {
    // Leaping silver tuna, right of centre, with splash crown.
    SR.drawFishAt(ctx, SR.speciesById("tuna"), 706, 326, -1, 2.8, t, -0.5);
    SR.drawSplash(ctx, 706, 456, 1.7, t);
    // Leaping golden koi, lower right — the prize.
    SR.drawFishAt(ctx, SR.speciesById("koi"), 884, 462, -1, 2.15, t + 2, -0.35);
    SR.drawSplash(ctx, 884, 554, 1.25, t + 1);

    // Title block on a cream banner, shifted right so the hero
    // angler stays fully visible on the left.
    panel(ctx, 282, 22, 688, 148);
    SR.text(ctx, "SUNLIT REEL", 626, 82, 90, "#e65100", "center", 900);
    SR.text(ctx, "Cast • Hook • Reel — complete the 6-fish album!", 626, 142, 30, INK, "center", 900);

    // System chips row.
    var labels = [["CAST", "#14b8cc"], ["HOOK !", "#ff8f2e"], ["REEL", "#35cc6e"], ["ALBUM 6 FISH", "#a878e8"]];
    var widths = labels.map(function (l) {
      ctx.font = "900 29px 'Trebuchet MS', Verdana, sans-serif";
      return ctx.measureText(l[0]).width + 48;
    });
    var total = widths.reduce(function (a, b) { return a + b; }, 0) + 16 * (labels.length - 1);
    var cx = 626 - total / 2;
    labels.forEach(function (l, i) {
      chip(ctx, cx + widths[i] / 2, 206, l[0], l[1]);
      cx += widths[i] + 16;
    });

    // Album preview panel, bottom centre: all six species to collect.
    panel(ctx, 232, H - 112, 560, 96);
    SR.text(ctx, "COLLECT ALL 6 — LAND THE GOLDEN KOI!", W / 2, H - 88, 25, INK, "center", 900);
    SR.SPECIES.forEach(function (sp, idx) {
      albumIcon(ctx, sp, true, 0, 336 + idx * 71, H - 42, 0.85);
    });

    // Start prompt on a cream pill over open water, left side.
    var pulse = 1 + Math.sin(t * 3.2) * 0.03;
    ctx.save();
    ctx.translate(262, 376);
    ctx.scale(pulse, pulse);
    panel(ctx, -222, -34, 444, 68);
    SR.text(ctx, "▶ PRESS ENTER / TAP TO FISH", 0, 1, 30, "#e65100", "center", 900);
    ctx.restore();
  };

  function statsPanel(ctx, state, cx, cy) {
    panel(ctx, cx - 268, cy - 92, 536, 184);
    var rows = [
      ["★ SCORE", String(state.score)],
      ["🐟 FISH CAUGHT", state.caughtTotal + "  •  album " + SR.albumCount(state) + "/6"],
      ["🎣 CASTS", String(state.casts) + "  •  line snaps " + state.snaps]
    ];
    rows.forEach(function (row, i) {
      SR.text(ctx, row[0], cx - 240, cy - 52 + i * 54, 27, "#0a7d8c", "left", 900);
      SR.text(ctx, row[1], cx + 240, cy - 52 + i * 54, 34, INK, "right", 900);
    });
  }

  // Caught card: the fish you just landed, big, with its points.
  SR.drawCaught = function (ctx, state, t) {
    if (!state.lastCatch) return;
    var c = state.lastCatch;
    panel(ctx, 272, 158, 480, 268);
    if (c.isNew) SR.text(ctx, "✨ NEW SPECIES! ✨", W / 2, 198, 34, "#8e5bd6", "center", 900);
    SR.drawFishAt(ctx, c.sp, W / 2, 292, 1, 1.8, t, 0);
    SR.text(ctx, c.sp.name.toUpperCase(), W / 2, 378, 46, INK, "center", 900);
    SR.text(ctx, c.weightKg.toFixed(1) + " kg   •   +" + c.gained + " ★", W / 2, 412, 32, "#e65100", "center", 900);
  };

  SR.drawVictory = function (ctx, state, t) {
    // Giant golden koi leaping over the lagoon.
    SR.drawFishAt(ctx, SR.speciesById("koi"), W / 2, 302, 1, 3.25, t, -0.18);
    SR.drawSplash(ctx, W / 2 - 100, 452, 1.9, t);
    SR.drawSplash(ctx, W / 2 + 185, 456, 1.35, t + 1);

    panel(ctx, 92, 24, 840, 158);
    var title = state.cause === "koi" ? "🏆 GOLDEN KOI CAUGHT!" : "🏆 ALBUM COMPLETE!";
    SR.text(ctx, title, W / 2, 90, 76, "#e65100", "center", 900);
    SR.text(ctx, state.cause === "koi"
      ? "The rarest fish in the lagoon is yours!"
      : "All six species collected before sunset!",
      W / 2, 150, 31, INK, "center", 900);

    statsPanel(ctx, state, W / 2, 540);
    chip(ctx, W / 2, 212, "ENTER / TAP — FISH AGAIN", "#ff8f2e");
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
    panel(ctx, 52, 24, 920, 158);
    SR.text(ctx, titles[state.cause] || titles.sunset, W / 2, 90, 68, "#c2183f", "center", 900);
    SR.text(ctx, subs[state.cause] || subs.sunset, W / 2, 150, 30, INK, "center", 900);

    // The one that got away, swimming off.
    SR.drawFishAt(ctx, SR.speciesById("koi"), 748, 362, 1, 2.3, t, 0.08);
    panel(ctx, 778 - 178, 438, 356, 50);
    SR.text(ctx, "the golden koi swims on…", 778, 464, 27, INK, "center", 900);

    statsPanel(ctx, state, 330, 540);
    chip(ctx, W / 2, 212, "ENTER / TAP — TRY AGAIN", "#ff8f2e");
  };

})(typeof window !== "undefined" ? window : globalThis);
