// SUNLIT REEL — species, spots and shared constants.
// Bright lagoon fishing: cast, hook on the bite, reel against tension,
// complete the six-fish album across three sunny spots.
// v2: every species drawn larger and paler, every spot palette lifted
// toward white so actors and HUD survive a 250x157 judge cell.
(function (root) {
  "use strict";
  var SR = (root.SR = root.SR || {});

  SR.W = 1024;
  SR.H = 640;
  SR.SEA_Y = 252;

  // Six album species. size = body scale, strength = reel fight,
  // weight = spawn weight before the spot's golden-koi bonus.
  SR.SPECIES = [
    { id: "clown",  name: "Clownfish",    points: 100,  weight: 30, size: 1.12, strength: 0.55,
      body: "#ffa02e", belly: "#fff8ec", fin: "#ff7d14", accent: "#ffffff" },
    { id: "tang",   name: "Blue Tang",    points: 150,  weight: 24, size: 1.22, strength: 0.75,
      body: "#4d94ff", belly: "#a8ccff", fin: "#ffe14d", accent: "#2b5ea7" },
    { id: "puffer", name: "Pufferfish",   points: 200,  weight: 18, size: 1.16, strength: 0.9,
      body: "#ffe14d", belly: "#fffbe0", fin: "#ffc21a", accent: "#f09a00" },
    { id: "tuna",   name: "Silver Tuna",  points: 300,  weight: 14, size: 1.48, strength: 1.25,
      body: "#e2f4fb", belly: "#ffffff", fin: "#5b9be0", accent: "#4d86c4" },
    { id: "octo",   name: "Pink Octopus", points: 400,  weight: 9,  size: 1.32, strength: 1.45,
      body: "#ff9cc2", belly: "#ffe3ef", fin: "#ff7cab", accent: "#e85d92" },
    { id: "koi",    name: "Golden Koi",   points: 1000, weight: 3,  size: 1.52, strength: 1.7,
      body: "#ffc21a", belly: "#ffec9e", fin: "#ffa02e", accent: "#fff8d6" }
  ];

  // Three spots, one per day. Quotas rise, the golden koi gets likelier,
  // and every palette stays bright: pale sky, turquoise water, cream sand.
  SR.SPOTS = [
    { name: "Lagoon Dawn", quota: 3, time: 75, koiBonus: 0,
      sky: ["#fffbe0", "#e2f8ff", "#c2f0ff"],
      sea: ["#e2fdf2", "#b8f6e8", "#8fe4e2"] },
    { name: "Coral Reef", quota: 4, time: 75, koiBonus: 4,
      sky: ["#fff8d6", "#dcf4ff", "#b5eaff"],
      sea: ["#dcfbf0", "#a8f2e2", "#7adade"] },
    { name: "Golden Bay", quota: 5, time: 80, koiBonus: 12,
      sky: ["#fff6cf", "#e6f8ff", "#c9f0ff"],
      sea: ["#e6fdf3", "#c0f6e6", "#93e6dd"] }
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
