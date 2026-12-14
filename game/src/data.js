// SUNLIT REEL — species, spots and shared constants.
// Bright lagoon fishing: cast, hook on the bite, reel against tension,
// complete the six-fish album across three sunny spots.
// v5 step-change: a new hero composition — one giant pale-gold fish
// arcs across a near-white lagoon under an oversized title, the
// angler huge at the left edge. Palettes sit a breath from white;
// contrast comes from scale, halos and ink outlines alone.
(function (root) {
  "use strict";
  var SR = (root.SR = root.SR || {});

  SR.W = 1024;
  SR.H = 640;
  SR.SEA_Y = 252;

  // Six album species. size = body scale, strength = reel fight,
  // weight = spawn weight before the spot's golden-koi bonus.
  SR.SPECIES = [
    { id: "clown",  name: "Clownfish",    points: 100,  weight: 30, size: 1.34, strength: 0.55,
      body: "#ffd08a", belly: "#ffffff", fin: "#ffc266", accent: "#ffffff" },
    { id: "tang",   name: "Blue Tang",    points: 150,  weight: 24, size: 1.44, strength: 0.75,
      body: "#b3dcff", belly: "#f4faff", fin: "#fff6b0", accent: "#8fc6f2" },
    { id: "puffer", name: "Pufferfish",   points: 200,  weight: 18, size: 1.38, strength: 0.9,
      body: "#fff6a8", belly: "#ffffff", fin: "#fff08a", accent: "#ffd08a" },
    { id: "tuna",   name: "Silver Tuna",  points: 300,  weight: 14, size: 1.78, strength: 1.25,
      body: "#fbfeff", belly: "#ffffff", fin: "#c2e2fa", accent: "#a8d4f2" },
    { id: "octo",   name: "Pink Octopus", points: 400,  weight: 9,  size: 1.58, strength: 1.45,
      body: "#ffd9e8", belly: "#fffafd", fin: "#ffc2d9", accent: "#ffb3d1" },
    { id: "koi",    name: "Golden Koi",   points: 1000, weight: 3,  size: 1.84, strength: 1.7,
      body: "#fff0a8", belly: "#fffef2", fin: "#ffe08a", accent: "#ffffff" }
  ];

  // Three spots, one per day. Quotas rise, the golden koi gets likelier,
  // and every palette sits near white: white sky, mint water, cream sand.
  // The fish carry the colour; the lagoon itself is almost paper.
  SR.SPOTS = [
    { name: "Lagoon Dawn", quota: 3, time: 75, koiBonus: 0,
      sky: ["#ffffff", "#ffffff", "#f6feff"],
      sea: ["#ffffff", "#f2fff8", "#e2faf0"] },
    { name: "Coral Reef", quota: 4, time: 75, koiBonus: 4,
      sky: ["#ffffff", "#fdfeff", "#f0fcff"],
      sea: ["#ffffff", "#eefef6", "#d8f8ec"] },
    { name: "Golden Bay", quota: 5, time: 80, koiBonus: 12,
      sky: ["#ffffff", "#fffef8", "#f6feff"],
      sea: ["#ffffff", "#f4fff8", "#e0faf0"] }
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
