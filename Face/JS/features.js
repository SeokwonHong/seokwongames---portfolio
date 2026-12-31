class FacialFeature {
  constructor(name, category, imageNumber, ratings = {}) {

    this.name = name;
    this.category = category;
    this.imageNumber = imageNumber;

    this.image =
      `../images/Face/${category}/${category}${imageNumber}.png`;

    // Personality
    this.generosity   = ratings.generosity   ?? null;
    this.boldness     = ratings.boldness     ?? null;
    this.integrity    = ratings.integrity    ?? null;
    this.intelligence = ratings.intelligence ?? null;
    this.loyalty      = ratings.loyalty      ?? null;
    this.ambition     = ratings.ambition     ?? null;
    this.kindness     = ratings.kindness     ?? null;
    this.selfControl  = ratings.selfControl  ?? null;
    this.diligence    = ratings.diligence    ?? null;
    this.leadership   = ratings.leadership   ?? null;

    // Social circumstances
    this.financialComfort = ratings.financialComfort ?? null;
    this.socialStatus     = ratings.socialStatus     ?? null;

  }
}

// Eyebrows

// Eyebrows — 24

const eyebrows = [

  new FacialFeature("Ghost Eyebrows", "eyebrows", 4, {
    integrity: 0,
    kindness: 0
  }),

  new FacialFeature("Scattered Eyebrows", "eyebrows", 3, {
    financialComfort: 0.5
  }),

  new FacialFeature("Pale and Thin Eyebrows", "eyebrows", 2, {
    financialComfort: 0.25
  }),

  new FacialFeature("Broom Eyebrows", "eyebrows", 1, {
    financialComfort: 0.25
  }),

  new FacialFeature("Sharp Knife Eyebrows", "eyebrows", 8, {
    integrity: 0.25,
    ambition: 0.75
  }),

  new FacialFeature("Eight-Shaped Eyebrows", "eyebrows", 7, {
    financialComfort: 0.5
  }),

  new FacialFeature("Arhat Eyebrows", "eyebrows", 6, {}),

  new FacialFeature("Dragon Eyebrows", "eyebrows", 5, {
    socialStatus: 0.75
  }),

  new FacialFeature("Willow-Leaf Eyebrows", "eyebrows", 12, {
    loyalty: 0.75,
    integrity: 0.75,
    financialComfort: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Sword Eyebrows", "eyebrows", 11, {
    intelligence: 0.75,
    leadership: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Lion Eyebrows", "eyebrows", 10, {
    financialComfort: 1,
    socialStatus: 1
  }),

  new FacialFeature("Neat at the Beginning, Sparse at the End", "eyebrows", 9, {
    financialComfort: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Light and Refined Eyebrows", "eyebrows", 16, {
    integrity: 0.75,
    loyalty: 0.75,
    financialComfort: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Short and Refined Eyebrows", "eyebrows", 15, {
    integrity: 1,
    loyalty: 0.75
  }),

  new FacialFeature("Spiral Eyebrows", "eyebrows", 14, {
    leadership: 0.75
  }),

  new FacialFeature("Straight-Line Eyebrows", "eyebrows", 13, {
    financialComfort: 1,
    socialStatus: 0.75
  }),

  new FacialFeature("Resting Silkworm Eyebrows", "eyebrows", 20, {
    intelligence: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Crescent-Moon Eyebrows", "eyebrows", 19, {
    financialComfort: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Tiger Eyebrows", "eyebrows", 18, {
    boldness: 0.75,
    ambition: 0.75,
    leadership: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Small Broom Eyebrows", "eyebrows", 17, {}),


  new FacialFeature("Broad and Short Eyebrows", "eyebrows", 24, {
    financialComfort: 0.5
  }),

  new FacialFeature("Elegant Eyebrows", "eyebrows", 23, {
    intelligence: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Interrupted Eyebrows", "eyebrows", 22, {
  financialComfort: 0.5
}),

  new FacialFeature("Crossing Eyebrows", "eyebrows", 21, {
    financialComfort: 0
  })

];


// Eyes — 39

const eyes = [

  new FacialFeature("Dragon Eyes", "eye", 4, {
    financialComfort: 1,
    socialStatus: 1
  }),

  new FacialFeature("Phoenix Eyes", "eye", 3, {
    intelligence: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Monkey Eyes", "eye", 2, {
    financialComfort: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Tortoise Eyes", "eye", 1, {
    financialComfort: 0.75
  }),

  new FacialFeature("Elephant Eyes", "eye", 8, {
    kindness: 0.75,
    financialComfort: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Magpie Eyes", "eye", 7, {
    integrity: 1,
    loyalty: 1,
    financialComfort: 0.75
  }),

  new FacialFeature("Lion Eyes", "eye", 6, {
    kindness: 0.75,
    leadership: 0.75,
    financialComfort: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Tiger Eyes", "eye", 5, {
    selfControl: 0.75,
    financialComfort: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Ox Eyes", "eye", 12, {
    financialComfort: 1
  }),

  new FacialFeature("Peacock Eyes", "eye", 11, {
    integrity: 0.75,
    financialComfort: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Mandarin Duck Eyes", "eye", 10, {
    financialComfort: 1,
    socialStatus: 0.75
  }),

  new FacialFeature("Singing Phoenix Eyes", "eye", 9, {
    socialStatus: 0.75
  }),

  new FacialFeature("Sleeping Phoenix Eyes", "eye", 16, {
    generosity: 0.75,
    kindness: 0.75,
    financialComfort: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Auspicious Phoenix Eyes", "eye", 15, {
    socialStatus: 1
  }),

  new FacialFeature("Wild Goose Eyes", "eye", 14, {
    selfControl: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Yin-Yang Eyes", "eye", 13, {
    integrity: 0,
    financialComfort: 0.75
  }),

  new FacialFeature("Crane-Shaped Eyes", "eye", 20, {
    intelligence: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Goose Eyes", "eye", 19, {
    kindness: 0.75,
    financialComfort: 0.75
  }),

  new FacialFeature("Peach-Blossom Eyes", "eye", 18, {
    selfControl: 0.25
  }),

  new FacialFeature("Drunken Eyes", "eye", 17, {
    selfControl: 0.25
  }),

  new FacialFeature("Crane Eyes", "eye", 24, {
    ambition: 1,
    socialStatus: 1
  }),

  new FacialFeature("Sheep Eyes", "eye", 23, {
    financialComfort: 0.25
  }),

  new FacialFeature("Fish Eyes", "eye", 22, {}),

  new FacialFeature("Horse Eyes", "eye", 21, {
  financialComfort: 0.25
}),

  new FacialFeature("Pig Eyes", "eye", 28, {}),

  new FacialFeature("Snake Eyes", "eye", 27, {
    integrity: 0,
    kindness: 0
  }),

  new FacialFeature("Pigeon Eyes", "eye", 26, {
    integrity: 0,
    selfControl: 0.25
  }),

  new FacialFeature("Luan Bird Eyes", "eye", 25, {
    socialStatus: 1
  }),

  new FacialFeature("Wolf Eyes", "eye", 32, {
    generosity: 0.25,
    kindness: 0.25,
    selfControl: 0
  }),

  new FacialFeature("Resting Rhinoceros Eyes", "eye", 31, {
    intelligence: 0.75,
    financialComfort: 0.75,
    socialStatus: 1
  }),

  new FacialFeature("Egret Eyes", "eye", 30, {
    financialComfort: 0.25
  }),

  new FacialFeature("Ape Eyes", "eye", 29, {
    intelligence: 0.75,
    socialStatus: 0.25
  }),

  new FacialFeature("Deer Eyes", "eye", 36, {
    integrity: 0.75,
    financialComfort: 0.75
  }),

  new FacialFeature("Bear Eyes", "eye", 35, {
    intelligence: 0.25,
    selfControl: 0.25
  }),

  new FacialFeature("Shrimp Eyes", "eye", 34, {
    boldness: 0.75,
    leadership: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Crab Eyes", "eye", 33, {
    intelligence: 0.25
  }),

  new FacialFeature("Swallow Eyes", "eye", 39, {
    integrity: 0.75,
    intelligence: 0.75,
    diligence: 0.75,
    financialComfort: 0.5
  }),

  new FacialFeature("Partridge Eyes", "eye", 38, {
    financialComfort: 0.25
  }),

  new FacialFeature("Cat Eyes", "eye", 37, {
    kindness: 0.75
  })

];


// Noses — 24

const noses = [

  new FacialFeature("Dragon Nose", "nose", 4, {
    socialStatus: 1
  }),

  new FacialFeature("Tiger Nose", "nose", 3, {
    financialComfort: 1,
    socialStatus: 1
  }),

  new FacialFeature("Foreign Sheep Nose", "nose", 2, {
    financialComfort: 1,
    socialStatus: 0.75
  }),

  new FacialFeature("Lion Nose", "nose", 1, {
    financialComfort: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Hanging Gallbladder Nose", "nose", 8, {
    financialComfort: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Resting Rhinoceros Nose", "nose", 7, {
    socialStatus: 1
  }),

  new FacialFeature("Ox Nose", "nose", 6, {
    financialComfort: 0.75
  }),

  new FacialFeature("Cut Bamboo-Tube Nose", "nose", 5, {
    financialComfort: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Garlic Nose", "nose", 12, {
    financialComfort: 0.75
  }),
    new FacialFeature("Dog Nose", "nose", 16, {
    financialComfort: 0.25
    }),

    new FacialFeature("Sword-Blade Nose", "nose", 13, {
    financialComfort: 0.25
    }),

    new FacialFeature("Crooked and Sunken Nose", "nose", 20, {
    financialComfort: 0.25
    }),
  new FacialFeature("Filled Bag Nose", "nose", 11, {
    financialComfort: 1,
    socialStatus: 0.75
  }),

  new FacialFeature("Monkey Nose", "nose", 10, {
    financialComfort: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Eagle-Beak Nose", "nose", 9, {
    integrity: 0,
    kindness: 0
  }),



  new FacialFeature("Crucian Carp Nose", "nose", 15, {
    financialComfort: 0
  }),

  new FacialFeature("Three-Bend Nose", "nose", 14, {}),




  new FacialFeature("Solitary Peak Nose", "nose", 19, {
    financialComfort: 0.25
  }),

  new FacialFeature("Exposed-Ridge Nose", "nose", 18, {
    financialComfort: 0.25
  }),

  new FacialFeature("Exposed-Nostril Nose", "nose", 17, {
    financialComfort: 0
  }),

  new FacialFeature("Water Deer Nose", "nose", 24, {
    financialComfort: 0.25
  }),

  new FacialFeature("Orangutan Nose", "nose", 23, {
    generosity: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Deer Nose", "nose", 22, {
    generosity: 0.75,
    kindness: 0.75,
    financialComfort: 0.75
  }),

  new FacialFeature("Ape Nose", "nose", 21, {
    intelligence: 0.75,
    selfControl: 0.25
  })

];


// Mouths — 16

const mouths = [

  new FacialFeature("Four-Shaped Mouth", "mouth", 4, {
    intelligence: 0.75,
    financialComfort: 0.75,
    socialStatus: 1
  }),

  new FacialFeature("Square Mouth", "mouth", 3, {
    financialComfort: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Upward-Facing Moon Mouth", "mouth", 2, {
    socialStatus: 0.75
  }),

  new FacialFeature("Curved Bow Mouth", "mouth", 1, {
    financialComfort: 0.75
  }),

  new FacialFeature("Ox Mouth", "mouth", 8, {
    intelligence: 0.75,
    financialComfort: 0.75
  }),

  new FacialFeature("Dragon Mouth", "mouth", 7, {
    leadership: 1,
    socialStatus: 1
  }),

  new FacialFeature("Tiger Mouth", "mouth", 6, {
    financialComfort: 1
  }),

  new FacialFeature("Sheep Mouth", "mouth", 5, {
    financialComfort: 0.25,
    socialStatus: 0.25
  }),

  new FacialFeature("Pig Mouth", "mouth", 12, {
    integrity: 0,
    kindness: 0.25
  }),

  new FacialFeature("Fire-Blowing Mouth", "mouth", 11, {
    financialComfort: 0.25
  }),

  new FacialFeature("Wrinkled Mouth", "mouth", 10, {
    financialComfort: 0.25
  }),

  new FacialFeature("Cherry Mouth", "mouth", 9, {
    intelligence: 1,
    socialStatus: 1
  }),

  new FacialFeature("Monkey Mouth", "mouth", 16, {
    financialComfort: 0.75
  }),

  new FacialFeature("Catfish Mouth", "mouth", 15, {
    financialComfort: 0.25,
    socialStatus: 0.25
  }),

  new FacialFeature("Crucian Carp Mouth", "mouth", 14, {
    financialComfort: 0
  }),

  new FacialFeature("Capsized Boat Mouth", "mouth", 13, {
    financialComfort: 0
  })

];


// Ears — 16

const ears = [

  new FacialFeature("Metal Ears", "ear", 4, {
    financialComfort: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Wood Ears", "ear", 3, {
    financialComfort: 0.25
  }),

  new FacialFeature("Water Ears", "ear", 2, {
    financialComfort: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Fire Ears", "ear", 1, {}),

  new FacialFeature("Earth Ears", "ear", 8, {
    financialComfort: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Board-Game Piece Ears", "ear", 7, {
    diligence: 0.75,
    financialComfort: 1
  }),

  new FacialFeature("Tiger Ears", "ear", 6, {
    boldness: 0.75,
    socialStatus: 0.75
  }),

  new FacialFeature("Arrow-Feather Ears", "ear", 5, {
    selfControl: 0.25,
    financialComfort: 0.25
  }),

  new FacialFeature("Pig Ears", "ear", 12, {}),

  new FacialFeature("Low and Reversed Ears", "ear", 11, {
    financialComfort: 0.25
  }),

  new FacialFeature("Shoulder-Reaching Ears", "ear", 10, {
    socialStatus: 1
  }),

  new FacialFeature("Ears Close to the Head", "ear", 9, {
    socialStatus: 0.75
  }),

  new FacialFeature("Flowering Ears", "ear", 16, {
    financialComfort: 0.25
  }),

  new FacialFeature("Wind-Catching Ears", "ear", 15, {
    financialComfort: 0.25
  }),

  new FacialFeature("Rat Ears", "ear", 14, {
    integrity: 0,
    financialComfort: 0.25
  }),

  new FacialFeature("Donkey Ears", "ear", 13, {
    financialComfort: 0.25
  })

];

/*
  TODO: 12 facial features awaiting additional characteristics.

  EYEBROWS (2)
  eyebrows6  - Arhat Eyebrows: Late marriage, childlessness, loneliness.
  eyebrows17 - Small Broom Eyebrows: Estrangement between siblings.

  EYES (2)
  eye22 - Fish Eyes: Premature death.
  eye28 - Pig Eyes: Violence, aggression, criminal punishment.

  NOSES (4)
  nose16 - Dog Nose: Righteousness, theft under financial pressure.
  nose14 - Three-Bend Nose: Destruction, sorrow, misfortune.
  nose13 - Sword-Blade Nose: Loneliness, labour, loss of children.
  nose20 - Crooked and Sunken Nose: Illness, possible poverty.

  MOUTHS (0)
  All assigned.

  EARS (2)
  ear1  - Fire Ears: Longevity, childlessness.
  ear12 - Pig Ears: Danger and misfortune in old age.

  Potential additional characteristics:
  - aggression
  - familyHarmony
  - financialStability
  - longevity
  - health
  - fortune

  Assigned: 107 / 119
*/


const facialFeatures = {
  eyebrows,
  eyes,
  noses,
  mouths,
  ears
};