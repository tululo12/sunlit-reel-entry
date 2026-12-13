// SUNLIT REEL — species, spots and shared constants.
// Bright lagoon fishing: cast, hook on the bite, reel against tension,
// complete the six-fish album across three sunny spots.
(function (root) {
  "use strict";
  var SR = (root.SR = root.SR || {});

  SR.W = 1024;
  SR.H = 640;
  SR.SEA_Y = 252;

  // Six album species. size = body scale, strength = reel fight,
  // weight = spawn weight before the spot's golden-koi bonus.
  SR.SPECIES = [
    { id: "clown",  name: "Clownfish",    points: 100,  weight: 30, size: 0.95, strength: 0.55,
      body: "#ff8c1a", belly: "#fff3e0", fin: "#ff6a00", accent: "#ffffff" },
    { id: "tang",   name: "Blue Tang",    points: 150,  weight: 24, size: 1.05, strength: 0.75,
      body: "#2e7bff", belly: "#7db4ff", fin: "#ffd23f", accent: "#123a8f" },
    { id: "puffer", name: "Pufferfish",   points: 200,  weight: 18, size: 1.0,  strength: 0.9,
      body: "#ffd23f", belly: "#fff6cf", fin: "#ffb300", accent: "#e08a00" },
    { id: "tuna",   name: "Silver Tuna",  points: 300,  weight: 14, size: 1.3,  strength: 1.25,
      body: "#cfeaf6", belly: "#ffffff", fin: "#3a7bd5", accent: "#2b5ea7" },
    { id: "octo",   name: "Pink Octopus", points: 400,  weight: 9,  size: 1.15, strength: 1.45,
      body: "#ff7fb0", belly: "#ffd3e4", fin: "#ff5c96", accent: "#d63d78" },
    { id: "koi",    name: "Golden Koi",   points: 1000, weight: 3,  size: 1.35, strength: 1.7,
      body: "#ffb300", belly: "#ffe082", fin: "#ff8f00", accent: "#fff3c4" }
  ];

  // Three spots, one per day. Quotas rise, the golden koi gets likelier,
  // and every palette stays bright: pale sky, turquoise water, cream sand.
  SR.SPOTS = [
    { name: "Lagoon Dawn", quota: 3, time: 75, koiBonus: 0,
      sky: ["#fff6cf", "#c9f2ff", "#9fe8ff"],
      sea: ["#c8f9ec", "#93ecdf", "#5fd0d8"] },
    { name: "Coral Reef", quota: 4, time: 75, koiBonus: 4,
      sky: ["#fff3c4", "#bdeaff", "#8fe0ff"],
      sea: ["#bef7e8", "#7fe6da", "#4cc6d2"] },
    { name: "Golden Bay", quota: 5, time: 80, koiBonus: 12,
      sky: ["#ffeec2", "#c4efff", "#a5e6ff"],
      sea: ["#cffae9", "#9deedb", "#66d6cf"] }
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
