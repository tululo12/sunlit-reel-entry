// SUNLIT REEL — boot, main loop and screenshot-preset wiring.
(function () {
  "use strict";
  var SR = window.SR;
  var canvas = document.getElementById("game");
  var ctx = canvas.getContext("2d");
  canvas.width = SR.W;
  canvas.height = SR.H;

  var params = new URLSearchParams(window.location.search);
  var shot = params.get("shot");
  if (shot) {
    // Preset framing: canvas alone at exactly 1024x640.
    document.getElementById("help").style.display = "none";
    var wrap = document.getElementById("wrap");
    wrap.style.display = "block";
    wrap.style.padding = "0";
    wrap.style.minHeight = "640px";
    document.body.style.margin = "0";
    canvas.style.position = "absolute";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.width = "1024px";
    canvas.style.height = "640px";
    canvas.style.borderRadius = "0";
    canvas.style.boxShadow = "none";
  }
  var state = SR.newGame(shot ? 20261213 : null);
  if (shot) SR.applyShot(state, shot);

  function startOrRestart() {
    if (state.mode === "title") {
      SR.startDay(state, 1);
    } else if (state.mode === "victory" || state.mode === "defeat") {
      var fresh = SR.newGame(null);
      Object.keys(fresh).forEach(function (k) { state[k] = fresh[k]; });
      SR.startDay(state, 1);
    }
  }
  SR.attachInput(canvas, state, startOrRestart);

  // Fixed animation clock for screenshot presets so frames are stable;
  // live play uses real elapsed time.
  var shotTime = 1.35;
  var last = performance.now();
  var clock = 0;

  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (shot) {
      SR.draw(ctx, state, shotTime);
    } else {
      clock += dt;
      SR.update(state, dt);
      SR.draw(ctx, state, clock);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  // Exposed for playtests and debugging; the game needs no console.
  window.__sunlitReel = state;
})();
