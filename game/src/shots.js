// SUNLIT REEL — screenshot presets (?shot=cover|play|victory|defeat).
// Each preset seeds the real game state; the normal renderer draws it,
// so every screenshot is an honest frame of the game itself.
// v4: one frame-filling hero per preset — no small-fish clutter.
(function (root) {
  "use strict";
  var SR = (root.SR = root.SR || {});

  function fishOf(state, id, x, y, dir, scale) {
    var sp = SR.speciesById(id);
    return { sp: sp, x: x, y: y, dir: dir, speed: 0, scale: scale,
             phase: 1.1, weightKg: 2.4 };
  }

  SR.applyShot = function (state, name) {
    state.rand = SR.makeRng(20261213);
    if (name === "cover") {
      state.mode = "title";
      state.day = 1;
      state.score = 0;
      state.hearts = 3;
      state.boatX = 168;
      state.fish = [
        fishOf(state, "clown", 168, 470, 1, 1.7)
      ];
      return state;
    }
    if (name === "play") {
      // Mid-reel on day 2: big tuna fighting, tension in the green,
      // album at 4 of 6, quota nearly met.
      SR.startDay(state, 2);
      state.mode = "reel";
      state.timeLeft = 47;
      state.score = 2450;
      state.hearts = 3;
      state.caughtToday = 3;
      state.album = { clown: 3, tang: 2, puffer: 1, tuna: 1, octo: 0, koi: 0 };
      state.caughtTotal = 7;
      state.boatX = 178;
      var tuna = fishOf(state, "tuna", 648, 392, -1, 3.3);
      tuna.weightKg = 3.8;
      state.hooked = tuna;
      state.fish = [tuna];
      state.tension = 58;
      state.distance = 38;
      state.struggleOn = true;
      state.bait = { x: 512, y: 392, vx: 0, vy: 0, depth: 430 };
      SR.say(state, "REEL! KEEP IT GREEN!", 99);
      return state;
    }
    if (name === "victory") {
      SR.startDay(state, 3);
      state.mode = "victory";
      state.cause = "koi";
      state.score = 6420;
      state.hearts = 2;
      state.casts = 17;
      state.snaps = 1;
      state.caughtTotal = 13;
      state.album = { clown: 4, tang: 3, puffer: 2, tuna: 2, octo: 1, koi: 1 };
      state.lastCatch = { sp: SR.speciesById("koi"), weightKg: 4.6, gained: 2533, isNew: true };
      state.fish = [
        fishOf(state, "clown", 150, 448, 1, 2.3)
      ];
      return state;
    }

    if (name === "defeat") {
      SR.startDay(state, 2);
      state.mode = "defeat";
      state.cause = "line";
      state.score = 1980;
      state.hearts = 0;
      state.casts = 12;
      state.snaps = 3;
      state.caughtTotal = 6;
      state.album = { clown: 3, tang: 2, puffer: 1, tuna: 0, octo: 0, koi: 0 };
      state.fish = [
        fishOf(state, "puffer", 205, 452, 1, 2.4)
      ];
      return state;
    }

    return state;

  };
})(typeof window !== "undefined" ? window : globalThis);
