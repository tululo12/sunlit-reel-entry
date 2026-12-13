// SUNLIT REEL — pure game logic (no DOM, no canvas).
// State machine: title -> aim -> charge -> fly -> sink -> bite -> reel
// -> caught -> aim ... with day progression, album, hearts and end states.
(function (root) {
  "use strict";
  var SR = (root.SR = root.SR || {});

  function emptyAlbum() {
    var album = {};
    SR.SPECIES.forEach(function (sp) { album[sp.id] = 0; });
    return album;
  }

  SR.albumCount = function (state) {
    var n = 0;
    SR.SPECIES.forEach(function (sp) { if (state.album[sp.id] > 0) n++; });
    return n;
  };

  SR.newGame = function (seed) {
    var state = {
      mode: "title",
      rand: SR.makeRng(seed == null ? (Date.now() % 2147483647) : seed),
      day: 1, timeLeft: 0, score: 0, hearts: 3,
      album: emptyAlbum(), caughtTotal: 0, caughtToday: 0,
      boatX: 215, power: 0, powerDir: 1,
      bait: { x: 0, y: 0, vx: 0, vy: 0, depth: 430 },
      fish: [], hooked: null, candidate: null,
      tension: 0, distance: 0, struggle: 0, struggleOn: false,
      biteTimer: 0, biteWindow: 0, caughtTimer: 0,
      message: "", messageTimer: 0, lastCatch: null,
      cause: "", elapsed: 0, casts: 0, snaps: 0,
      input: { hold: false, left: false, right: false, pressed: false }
    };
    SR.startDay(state, 1);
    state.mode = "title";
    return state;
  };

  SR.startDay = function (state, day) {
    var spot = SR.SPOTS[day - 1];
    state.day = day;
    state.timeLeft = spot.time;
    state.caughtToday = 0;
    state.boatX = 215;
    state.hooked = null;
    state.candidate = null;
    state.tension = 0;
    state.mode = "aim";
    SR.spawnFish(state);
    SR.say(state, "DAY " + day + " — " + spot.name + "  •  catch " + spot.quota + " fish!", 3);
  };

  SR.say = function (state, text, seconds) {
    state.message = text;
    state.messageTimer = seconds || 2.5;
  };

  SR.spawnFish = function (state) {
    var spot = SR.SPOTS[state.day - 1];
    state.fish = [];
    for (var i = 0; i < 7; i++) {
      var sp = SR.pickSpecies(state.rand, spot);
      state.fish.push({
        sp: sp,
        x: 430 + state.rand() * 520,
        y: 345 + state.rand() * 205,
        dir: state.rand() < 0.5 ? -1 : 1,
        speed: 22 + state.rand() * 30,
        scale: sp.size * (0.9 + state.rand() * 0.4),
        phase: state.rand() * 6.28,
        weightKg: Math.round((0.4 + state.rand() * 2.6) * sp.size * 10) / 10
      });
    }
  };

  function nearestFish(state) {
    var best = null, bestD = 1e9;
    state.fish.forEach(function (f) {
      var dx = f.x - state.bait.x, dy = f.y - state.bait.y;
      var d = dx * dx + dy * dy;
      if (d < bestD) { bestD = d; best = f; }
    });
    return best;
  }

  function rodTip(state) {
    return { x: state.boatX + 168, y: 138 };
  }
  SR.rodTip = rodTip;

  // One simulation step. input.hold = SPACE/touch held this frame,
  // input.pressed = fresh press edge (consumed by the step).
  SR.update = function (state, dt) {
    var input = state.input;
    if (state.messageTimer > 0) state.messageTimer -= dt;
    if (state.mode === "title" || state.mode === "victory" || state.mode === "defeat") {
      swimAmbient(state, dt);
      input.pressed = false;
      return;
    }
    state.elapsed += dt;
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) { endOfDay(state); input.pressed = false; return; }
    swimAmbient(state, dt);

    if (state.mode === "aim") {
      if (input.left) state.boatX = Math.max(120, state.boatX - 190 * dt);
      if (input.right) state.boatX = Math.min(430, state.boatX + 190 * dt);
      if (input.pressed) {
        state.mode = "charge";
        state.power = 0;
        state.powerDir = 1;
      }
    } else if (state.mode === "charge") {
      state.power += state.powerDir * 115 * dt;
      if (state.power >= 100) { state.power = 100; state.powerDir = -1; }
      if (state.power <= 0) { state.power = 0; state.powerDir = 1; }
      if (!input.hold) releaseCast(state);
    } else if (state.mode === "fly") {
      state.bait.vy += 620 * dt;
      state.bait.x += state.bait.vx * dt;
      state.bait.y += state.bait.vy * dt;
      if (state.bait.y >= SR.SEA_Y + 6 && state.bait.vy > 0) {
        state.bait.y = SR.SEA_Y + 6;
        state.mode = "sink";
        state.biteTimer = 1.1 + state.rand() * 1.6;
        SR.say(state, "Wait for the bite… watch for !", 2);
      }
    } else if (state.mode === "sink") {
      if (state.bait.y < state.bait.depth) state.bait.y += 95 * dt;
      var near = nearestFish(state);
      if (near) driftToward(near, state.bait.x, state.bait.y + 26, 120 * dt);
      state.biteTimer -= dt;
      if (state.biteTimer <= 0 && near) {
        state.candidate = near;
        state.mode = "bite";
        state.biteWindow = 0.8;
      }
    } else if (state.mode === "bite") {
      state.biteWindow -= dt;
      if (input.pressed) {
        state.hooked = state.candidate;
        state.candidate = null;
        state.mode = "reel";
        state.tension = 34;
        state.distance = Math.max(26, Math.min(58,
          (state.hooked.x - state.boatX) / 9.5));
        state.struggle = 0.7;
        state.struggleOn = false;
        SR.say(state, "HOOKED! Hold to reel — ease off in the RED!", 2.6);
      } else if (state.biteWindow <= 0) {
        if (state.candidate) state.candidate.x += state.candidate.dir * 130;
        state.candidate = null;
        state.mode = "sink";
        state.biteTimer = 1.4 + state.rand() * 1.8;
        SR.say(state, "Too slow — it stole the bait!", 2);
      }
    } else if (state.mode === "reel") {
      reelStep(state, dt);
    } else if (state.mode === "caught") {
      state.caughtTimer -= dt;
      if (state.caughtTimer <= 0) state.mode = "aim";
    }
    input.pressed = false;
  };

  function swimAmbient(state, dt) {
    state.fish.forEach(function (f) {
      if (f === state.hooked || f === state.candidate) return;
      f.x += f.dir * f.speed * dt;
      if (f.x > 985) { f.x = 985; f.dir = -1; }
      if (f.x < 395) { f.x = 395; f.dir = 1; }
    });
  }

  function driftToward(fish, tx, ty, maxStep) {
    var dx = tx - fish.x, dy = ty - fish.y;
    var d = Math.sqrt(dx * dx + dy * dy) || 1;
    var step = Math.min(maxStep, d);
    fish.x += (dx / d) * step;
    fish.y += (dy / d) * step;
    if (Math.abs(dx) > 4) fish.dir = dx > 0 ? 1 : -1;
  }

  function releaseCast(state) {
    var tip = rodTip(state);
    var power = Math.max(12, state.power);
    state.bait.x = tip.x;
    state.bait.y = tip.y;
    state.bait.vx = 120 + power * 4.6;
    state.bait.vy = -(190 + power * 2.1);
    state.bait.depth = 380 + state.rand() * 150;
    state.casts++;
    state.mode = "fly";
  }

  // Reel fight: holding pulls the fish closer but heats the tension;
  // releasing cools the line while the fish drags distance back.
  // Struggle bursts spike tension — that is when lines snap.
  function reelStep(state, dt) {
    var fish = state.hooked;
    if (!fish) { state.mode = "aim"; return; }
    var strength = fish.sp.strength;

    state.struggle -= dt;
    if (state.struggle <= 0) {
      state.struggleOn = !state.struggleOn;
      state.struggle = state.struggleOn
        ? 0.55 + state.rand() * 0.7
        : 0.8 + state.rand() * 1.1;
    }

    if (state.input.hold) {
      state.distance -= (30 - strength * 6) * dt;
      state.tension += (20 + strength * 13) * dt;
    } else {
      state.tension -= 42 * dt;
      state.distance += (1.5 + strength * 2) * dt;
    }
    if (state.struggleOn) {
      state.tension += (10 + strength * 8) * dt;
      fish.x += 46 * dt;
    } else {
      fish.x -= 30 * dt;
    }
    state.tension = Math.max(0, state.tension);
    state.distance = Math.min(105, state.distance);
    // Keep the fighting fish framed between boat and right edge.
    var targetX = state.boatX + 190 + state.distance * 5.4;
    fish.x += (targetX - fish.x) * Math.min(1, dt * 3.2);
    fish.y += ((430 + Math.sin(state.elapsed * 5) * 26) - fish.y) * Math.min(1, dt * 2.4);
    fish.dir = -1;
    state.bait.x = fish.x - 58 * fish.scale;
    state.bait.y = fish.y - 6;

    if (state.tension >= 100) { snapLine(state); return; }
    if (state.distance <= 0) catchFish(state);
  }

  function catchFish(state) {
    var fish = state.hooked;
    var gained = Math.round(fish.sp.points * (0.7 + fish.weightKg / 3));
    var isNew = state.album[fish.sp.id] === 0;
    state.album[fish.sp.id]++;
    state.caughtTotal++;
    state.caughtToday++;
    state.score += gained;
    state.lastCatch = { sp: fish.sp, weightKg: fish.weightKg, gained: gained, isNew: isNew };
    state.fish = state.fish.filter(function (f) { return f !== fish; });
    state.hooked = null;
    state.tension = 0;

    if (fish.sp.id === "koi") { winGame(state, "koi"); return; }
    if (SR.albumCount(state) >= 6) { winGame(state, "album"); return; }
    state.mode = "caught";
    state.caughtTimer = 2.4;
    SR.say(state, (isNew ? "NEW SPECIES! " : "") + fish.sp.name + " +" + gained, 2.4);
    topUpFish(state);
  }

  function topUpFish(state) {
    var spot = SR.SPOTS[state.day - 1];
    while (state.fish.length < 7) {
      var sp = SR.pickSpecies(state.rand, spot);
      state.fish.push({
        sp: sp, x: 820 + state.rand() * 150, y: 350 + state.rand() * 190,
        dir: -1, speed: 24 + state.rand() * 28,
        scale: sp.size * (0.9 + state.rand() * 0.4),
        phase: state.rand() * 6.28,
        weightKg: Math.round((0.4 + state.rand() * 2.6) * sp.size * 10) / 10
      });
    }
  }

  function snapLine(state) {
    state.snaps++;
    state.hearts--;
    if (state.hooked) {
      state.hooked.x += 160;
      state.hooked.dir = 1;
    }
    state.hooked = null;
    state.tension = 0;
    if (state.hearts <= 0) {
      state.mode = "defeat";
      state.cause = "line";
      SR.say(state, "The line snapped for the last time!", 99);
      return;
    }
    state.mode = "aim";
    SR.say(state, "SNAP! Line strength " + state.hearts + " left — ease off in the red!", 3);
  }

  function endOfDay(state) {
    var spot = SR.SPOTS[state.day - 1];
    state.hooked = null;
    state.candidate = null;
    if (state.caughtToday < spot.quota) state.hearts--;
    if (state.hearts <= 0) {
      state.mode = "defeat";
      state.cause = "quota";
      SR.say(state, "The quota slipped away with the light.", 99);
      return;
    }
    if (state.day >= 3) {
      if (SR.albumCount(state) >= 6) { winGame(state, "album"); return; }
      state.mode = "defeat";
      state.cause = "sunset";
      SR.say(state, "Sunset — the album is still incomplete.", 99);
      return;
    }
    SR.startDay(state, state.day + 1);
  }

  function winGame(state, cause) {
    state.mode = "victory";
    state.cause = cause;
    state.score += 500 + state.hearts * 150;
    SR.say(state, cause === "koi" ? "The Golden Koi is yours!" : "Album complete!", 99);
  }

  if (typeof module !== "undefined" && module.exports) module.exports = SR;

})(typeof window !== "undefined" ? window : globalThis);
