// SUNLIT REEL — keyboard and touch input.
// Hold/release SPACE (or press-and-hold anywhere) casts, hooks and reels;
// arrow keys / A,D move the boat; ENTER starts or restarts.
(function (root) {
  "use strict";
  var SR = (root.SR = root.SR || {});

  SR.attachInput = function (canvas, state, onStart) {
    var input = state.input;

    function press() {
      if (!input.hold) input.pressed = true;
      input.hold = true;
    }
    function release() { input.hold = false; }

    window.addEventListener("keydown", function (ev) {
      var k = ev.key;
      if (k === " " || k === "Spacebar") { press(); ev.preventDefault(); }
      else if (k === "ArrowLeft" || k === "a" || k === "A") { input.left = true; ev.preventDefault(); }
      else if (k === "ArrowRight" || k === "d" || k === "D") { input.right = true; ev.preventDefault(); }
      else if (k === "Enter") { onStart(); }
    });
    window.addEventListener("keyup", function (ev) {
      var k = ev.key;
      if (k === " " || k === "Spacebar") release();
      else if (k === "ArrowLeft" || k === "a" || k === "A") input.left = false;
      else if (k === "ArrowRight" || k === "d" || k === "D") input.right = false;
    });

    // Touch / mouse: press-and-hold anywhere on the canvas.
    // A tap on the title or end screens starts the game.
    canvas.addEventListener("pointerdown", function (ev) {
      ev.preventDefault();
      if (state.mode === "title" || state.mode === "victory" || state.mode === "defeat") {
        onStart();
        return;
      }
      press();
    });
    canvas.addEventListener("pointerup", release);
    canvas.addEventListener("pointercancel", release);
    canvas.addEventListener("pointerleave", release);

    // Losing focus must never leave a phantom hold on the line.
    window.addEventListener("blur", function () {
      input.hold = false;
      input.left = false;
      input.right = false;
    });

  };
})(typeof window !== "undefined" ? window : globalThis);
