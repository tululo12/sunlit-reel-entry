// SUNLIT REEL — species, spots and shared constants.
// Bright lagoon fishing: cast, hook on the bite, reel against tension,
// complete the six-fish album across three sunny spots.
// v3 step-change: one giant hero moment per frame, saturated actors
// with dark-teal outlines on a near-white lagoon, almost no small text.
// Palettes lifted again so luma rises while contrast comes from edges.
(function (root) {
  "use strict";
  var SR = (root.SR = root.SR || {});

  SR.W = 1024;
  SR.H = 640;
  SR.SEA_Y = 252;

  // Six album species. size = body scale, strength = reel fight,
  // weight = spawn weight before the spot's golden-koi bonus.
  SR.SPECIES = [
    { id: "clown",  name: "Clownfish",    points: 100,  weight: 30, size: 1.22, strength: 0.55,
      body: "#ffb03a", belly: "#fffaf0", fin: "#ff8a1e", accent: "#ffffff" },
    { id: "tang",   name: "Blue Tang",    points: 150,  weight: 24, size: 1.32, strength: 0.75,
      body: "#6db3ff", belly: "#d6eaff", fin: "#ffe873", accent: "#3d7ac2" },
    { id: "puffer", name: "Pufferfish",   points: 200,  weight: 18, size: 1.26, strength: 0.9,
      body: "#ffe873", belly: "#fffdf0", fin: "#ffd23f", accent: "#f5a623" },
    { id: "tuna",   name: "Silver Tuna",  points: 300,  weight: 14, size: 1.62, strength: 1.25,
      body: "#eefaff", belly: "#ffffff", fin: "#7db8ec", accent: "#5b9bd8" },
    { id: "octo",   name: "Pink Octopus", points: 400,  weight: 9,  size: 1.44, strength: 1.45,
      body: "#ffb3d1", belly: "#fff0f6", fin: "#ff8fba", accent: "#f06ba0" },
    { id: "koi",    name: "Golden Koi",   points: 1000, weight: 3,  size: 1.68, strength: 1.7,
      body: "#ffda4d", belly: "#fff6c0", fin: "#ffb84d", accent: "#fffdf0" }
  ];

  // Three spots, one per day. Quotas rise, the golden koi gets likelier,
  // and every palette stays bright: pale sky, turquoise water, cream sand.
  SR.SPOTS = [
    { name: "Lagoon Dawn", quota: 3, time: 75, koiBonus: 0,
      sky: ["#fffef4", "#eafaff", "#d4f4ff"],
      sea: ["#effff7", "#d2faee", "#abece2"] },
    { name: "Coral Reef", quota: 4, time: 75, koiBonus: 4,
      sky: ["#fffdf0", "#e4f7ff", "#c8efff"],
      sea: ["#eafff6", "#c4f8e8", "#93e6dc"] },
    { name: "Golden Bay", quota: 5, time: 80, koiBonus: 12,
      sky: ["#fffbe8", "#eefaff", "#d8f4ff"],
      sea: ["#f2fff8", "#d8faea", "#a8ece0"] }
  ];

  SR.speciesById = function (id) {
    for (var i = 0; i < SR.SPECIES.length; i++) {
      if (SR.SPECIES[i].id === id) return SR.SPECIES[i];
    }
    return SR.SPECIES[0];
  };

  // Weighted species pick; later spots add weight to the golden koi.
  SR.pickSpecies = function (rand, spot) {
    var total = 0;
    SR.SPECIES.forEach(function (sp) {
      total += sp.weight + (sp.id === "koi" ? spot.koiBonus : 0);
    });
    var roll = rand() * total;
    for (var i = 0; i < SR.SPECIES.length; i++) {
      var sp = SR.SPECIES[i];
      roll -= sp.weight + (sp.id === "koi" ? spot.koiBonus : 0);
      if (roll <= 0) return sp;
    }
    return SR.SPECIES[0];
  };

  // Small deterministic PRNG so screenshot presets and playtests repeat.
  SR.makeRng = function (seed) {
    var s = (seed >>> 0) || 1;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  };

  if (typeof module !== "undefined" && module.exports) module.exports = SR;

})(typeof window !== "undefined" ? window : globalThis);
