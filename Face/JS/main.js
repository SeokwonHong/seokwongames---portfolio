const byId = id => document.getElementById(id);

const answers = [];


// When each facial feature appears

const revealAt = {
  eyebrows: 4,
  eyes: 8,
  noses: 12,
  mouths: 16,
  ears: 20
};


// Start questionnaire

function begin() {

  clearInterval(timer);
  timer = null;

  answers.length = 0;

  byId("home").hidden = true;
  byId("quiz").hidden = false;

  byId("matches").removeAttribute("aria-label");

  byId("matches").textContent =
    "Your portrait begins after four answers.";

  showQuestion();
}


// Display current question

function showQuestion() {

  const n = answers.length;
  const done = n === questions.length;

  byId("questionnaire").hidden = done;
  byId("result").hidden = !done;

  byId("bar").max = questions.length;
  byId("bar").value = n;


  // Update portrait at each milestone

  if (Object.values(revealAt).includes(n) || done) {

    const face = matchFace(calculateScores(answers));

    const visible = {};

    for (const [part, step] of Object.entries(revealAt)) {

      if (n >= step && face[part]) {
        visible[part] = face[part];
      }
    }

    drawPortrait(visible);


    // Final result

    if (done) {

      showMeanings(visible);

      byId("resultTitle").focus();

      return;
    }
  }


  // Question counter

  byId("progress").textContent =
    `${n + 1} / ${questions.length}`;


  // Question text

  byId("questionText").textContent =
    questions[n].text;

  byId("options").replaceChildren();


  // Answer buttons

  for (const option of [...answerOptions].reverse()) {

    const button = document.createElement("button");

    button.textContent = option.text;

    button.onclick = () => {

      answers.push(option.value);

      showQuestion();

    };

    byId("options").append(button);
  }

  refreshText();

  byId("questionText").focus();
}

// Generate a completely random face

let previousFace = {};

function randomPortrait() {

  const face = {};
  let top = [];

  // Generate a face with three meaningful characteristics

  for (let attempt = 0; attempt < 40; attempt++) {

    for (const [part, list] of Object.entries(facialFeatures)) {

      const available = list.filter(
        feature => feature !== previousFace[part]
      );

      face[part] = available[
        Math.floor(Math.random() * available.length)
      ];

    }


    // Calculate characteristics from facial features

    const scores = {};

    for (const key of Object.keys(englishTraits)) {

      const values = Object.values(face)
        .map(feature => feature[key])
        .filter(value => value != null);

      if (values.length) {

        scores[key] =
          values.reduce((a, b) => a + b, 0) / values.length;

      }

    }

    top = getTopCharacteristics(scores);

    if (top.length === 3) break;

  }

  previousFace = face;


  // Draw portrait

  const frame = document.createElement("div");

  drawPortrait(face, frame);


  // Characteristic capsules

  const row = document.createElement("div");

  row.className = "preview-traits";

  frame.append(row);


  // Translate characteristics

  frame.updateTraits = () => {

    row.replaceChildren(...top.map(({ name, value }) => {

      const pill = document.createElement("span");

      pill.className = "trait-capsule";

      const pair =
        lang.traits?.[name] ?? englishTraits[name];

      pill.textContent = pair[value < 0.5 ? 0 : 1];

      return pill;

    }));

  };

  return frame;

}


// Homepage portrait animation

let timer = null;
let nextFrame = randomPortrait();

async function rotateFace() {

  const preview = byId("preview");

  const fade = {
    duration: 180,
    easing: "ease-in-out"
  };

  // Fade out
  if (preview.firstElementChild) {

    await preview.animate(
      [{ opacity: 1 }, { opacity: 0 }],
      fade
    ).finished;

  }

  // Change portrait
  nextFrame.updateTraits();

preview.replaceChildren(nextFrame);

  // Fade in
  preview.animate(
    [{ opacity: 0 }, { opacity: 1 }],
    fade
  );

  // Prepare next portrait
  nextFrame = randomPortrait();
}


// Pause and resume

function togglePreview() {

  if (timer === null) {

    timer = setInterval(rotateFace, 1800);
    byId("pauseButton").textContent = "Pause";

  } else {

    clearInterval(timer);
    timer = null;
    byId("pauseButton").textContent = "Play";

  }

    byId("bookTrack").style.animationPlayState =
    timer === null ? "paused" : "running";

  refreshText();
}

// Original book illustrations

const pages = (name, count) =>
  Array.from(
    { length: count },
    (_, i) => name + (i + 1)
  );

const scans = [

  ...pages("eyebrows", 6),
  ...pages("eyes", 10),
  ...pages("nose", 7),

  "mouth1",
  "mouth2",
  "mouth7",

  ...pages("ear", 4)

];

const track = byId("bookTrack");


// Duplicate images for seamless looping

for (const file of [...scans, ...scans]) {

  const img = new Image();

  img.alt = "";
  img.loading = "lazy";
  img.decoding = "async";

  img.src = `../images/Face/originalbook/${file}.png`;

  track.append(img);

}

// Display the first portrait immediately

rotateFace();

byId("pauseButton").onclick = togglePreview;

  
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  togglePreview();
}
// Button events

byId("startButton").onclick = begin;
byId("restartButton").onclick = begin;