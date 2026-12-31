function calculateScores(answers) {

  const totals = {};
  const counts = {};

  answers.forEach((value, index) => {

    const { characteristic, reversed } = questions[index];

    const score = reversed ? 1 - value : value;

    totals[characteristic] = (totals[characteristic] ?? 0) + score;
    counts[characteristic] = (counts[characteristic] ?? 0) + 1;

  });

  for (const key in totals) {
    totals[key] /= counts[key];
  }

  return totals;
}

// Calculate similarity between user and facial feature

function matchScore(profile, feature) {

  let total = 0;
  let totalWeight = 0;

  for (const [key, value] of Object.entries(profile)) {

    if (feature[key] == null || value == null) continue;

    // Prioritise extreme characteristics
    const importance = Math.abs(value - 0.5) * 2;

    const weight = 1 + importance;

    // Calculate weighted similarity
    const similarity = 1 - Math.abs(value - feature[key]);

    total += similarity * weight;
    totalWeight += weight;
  }

  if (totalWeight === 0) return null;

  return (total + 0.5) / (totalWeight + 1);
}


// Find the best match for each facial part

// Weighted random selection

function pickFeature(profile, features) {

  // Calculate and sort similarity scores

  const ranked = features
    .map(feature => ({
      feature,
      score: matchScore(profile, feature)
    }))
    .filter(item => item.score !== null)
    .sort((a, b) => b.score - a.score);


  if (!ranked.length) return null;


  // Select the top three within 10 percentage points
  // of the highest similarity score

  const top = ranked.slice(0, 3)
    .filter(item =>
      ranked[0].score - item.score <= 0.10 + 1e-9
    );


  // Selection probabilities

  const weights = [55, 30, 15].slice(0, top.length);

  let roll = Math.random() *
    weights.reduce((a, b) => a + b, 0);


  // Select a feature

  for (let i = 0; i < top.length; i++) {

    roll -= weights[i];

    if (roll < 0) {

      // Give identical scores equal chances

      const tied = ranked.filter(
        item => item.score === top[i].score
      );

      return tied[Math.floor(Math.random() * tied.length)]
        .feature;
    }
  }
}


// Generate the complete face

function matchFace(profile) {

  const face = {};

  for (const [part, features] of Object.entries(facialFeatures)) {

    face[part] = pickFeature(profile, features);

  }

  return face;
}

// Get the three strongest characteristics

function getTopCharacteristics(scores) {

  return Object.entries(scores)

    .map(([name, value]) => ({

      name: name,

      value: value,

      strength: Math.abs(value - 0.5) * 2

    }))

    // Exclude neutral characteristics
    .filter(trait => trait.strength > 0)

    // Strongest characteristics first
    .sort((a, b) => b.strength - a.strength)

    // Select three
    .slice(0, 3);

}

