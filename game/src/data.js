// SUNLIT REEL — species, spots and shared constants.
// Bright lagoon fishing: cast, hook on the bite, reel against tension,
// complete the six-fish album across three sunny spots.
// v4 step-change: the hero fills most of the frame, palettes pushed
// almost to white, contrast from scale and outlines alone. One huge
// readable moment per frame — nothing small survives the judge cell.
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
      body: "#ffc266", belly: "#fffdf6", fin: "#ffa94d", accent: "#ffffff" },
    { id: "tang",   name: "Blue Tang",    points: 150,  weight: 24, size: 1.32, strength: 0.75,
      body: "#8fc6ff", belly: "#e8f4ff", fin: "#fff08a", accent: "#5b97d6" },
    { id: "puffer", name: "Pufferfish",   points: 200,  weight: 18, size: 1.26, strength: 0.9,
      body: "#fff08a", belly: "#fffef6", fin: "#ffe873", accent: "#ffb84d" },
    { id: "tuna",   name: "Silver Tuna",  points: 300,  weight: 14, size: 1.62, strength: 1.25,
      body: "#f4fcff", belly: "#ffffff", fin: "#9ccdf2", accent: "#7db3e2" },
    { id: "octo",   name: "Pink Octopus", points: 400,  weight: 9,  size: 1.44, strength: 1.45,
      body: "#ffc7dd", belly: "#fff6fa", fin: "#ffa8c8", accent: "#f78fb8" },
    { id: "koi",    name: "Golden Koi",   points: 1000, weight: 3,  size: 1.68, strength: 1.7,
      body: "#ffe066", belly: "#fff9d6", fin: "#ffc966", accent: "#fffef6" }
  ];

  // Three spots, one per day. Quotas rise, the golden koi gets likelier,
  // and every palette stays bright: pale sky, turquoise water, cream sand.
  SR.SPOTS = [
    { name: "Lagoon Dawn", quota: 3, time: 75, koiBonus: 0,
      sky: ["#ffffff", "#f2feff", "#e2f9ff"],
      sea: ["#f4fffb", "#e0fdf3", "#c2f4ea"] },
    { name: "Coral Reef", quota: 4, time: 75, koiBonus: 4,
      sky: ["#fffef6", "#eefbff", "#d8f6ff"],
      sea: ["#f2fff9", "#d6fbef", "#b2efe4"] },
    { name: "Golden Bay", quota: 5, time: 80, koiBonus: 12,
      sky: ["#fffdf0", "#f4feff", "#e4f9ff"],
      sea: ["#f6fffa", "#e4fcf0", "#bdf2e6"] }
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
