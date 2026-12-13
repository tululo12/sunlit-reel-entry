// SUNLIT REEL — screenshot presets (?shot=cover|play|victory|defeat).
// Each preset seeds the real game state; the normal renderer draws it,
// so every screenshot is an honest frame of the game itself.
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
      state.fish = [
        fishOf(state, "clown", 478, 478, 1, 1.45),
        fishOf(state, "puffer", 168, 528, 1, 1.3),
        fishOf(state, "octo", 952, 352, -1, 1.25),
        fishOf(state, "tang", 852, 596, -1, 1.3)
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
      state.boatX = 215;
      var tuna = fishOf(state, "tuna", 705, 438, -1, 1.95);
      tuna.weightKg = 3.8;
      state.hooked = tuna;
      state.fish = [
        tuna,
        fishOf(state, "clown", 520, 520, 1, 1.4),
        fishOf(state, "tang", 880, 360, -1, 1.5),
        fishOf(state, "puffer", 600, 368, 1, 1.25),
        fishOf(state, "octo", 920, 540, -1, 1.35)
      ];
      state.tension = 58;
      state.distance = 38;
      state.struggleOn = true;
      state.bait = { x: 640, y: 420, vx: 0, vy: 0, depth: 430 };
      SR.say(state, "REEL! Keep the tension in the GREEN!", 99);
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
        fishOf(state, "clown", 240, 520, 1, 1.3),
        fishOf(state, "tang", 820, 540, -1, 1.4)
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
        fishOf(state, "clown", 300, 530, 1, 1.3),
        fishOf(state, "puffer", 560, 470, 1, 1.2)
      ];
      return state;
    }

    return state;

  };
})(typeof window !== "undefined" ? window : globalThis);
