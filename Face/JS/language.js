let lang = {};
let lastFace = null;

const selector = document.getElementById("languageSelect");

const intro = document.querySelector(".intro-panel p");
const englishIntro = intro.innerHTML;

const note = document.querySelector(".historical-note");
const englishNote = note.innerHTML;


// Update displayed text

function refreshText() {
   byId("preview").firstElementChild?.updateTraits();
  // Project title

  const title = lang.title ?? "Drawing\nPersonality";

  document.querySelector(".intro-panel h1").innerText = title;

  document.title = title.replace(/\n/g, " ");


  // Start button

  byId("startButton").textContent =
    (lang.start ?? "Start") + " →";

  byId("restartButton").textContent =
    (lang.retry ?? "Try again") + " →";

  byId("resultTitle").textContent =
    lang.result ?? "Your Portrait";

  byId("pauseButton").textContent =
    timer === null
      ? (lang.play ?? "Play")
      : (lang.pause ?? "Pause");


  // Questionnaire

  const n = answers.length;

  if (byId("quiz").hidden || n >= questions.length) return;

  if (n < revealAt.eyebrows) {

    byId("matches").textContent =
      lang.wait ?? "Your portrait begins after four answers.";

  }

  byId("questionText").textContent =
    lang.questions?.[n] ?? questions[n].text;


  // Answer buttons

  const options = [...answerOptions].reverse();

  [...byId("options").children].forEach((button, i) => {

    button.textContent =
      lang.answers?.[i] ?? options[i].text;

  });
}


// Change language

selector.onchange = async () => {

  const code = selector.value;

  try {

    const response = await fetch(
      `translations/${code}.json`
    );

    if (!response.ok) {
      throw new Error(code + ".json missing");
    }

    const data = await response.json();

    if (selector.value !== code) return;

    lang = data;

    document.documentElement.lang = code;


    // Homepage description

    if (lang.intro) {
      intro.textContent = lang.intro;
    } else {
      intro.innerHTML = englishIntro;
    }


    // Historical source

    if (lang.source) {
      note.textContent = lang.source;
    } else {
      note.innerHTML = englishNote;
    }


    refreshText();


    // Update existing portrait descriptions

    if (lastFace && !byId("result").hidden) {
      showMeanings(lastFace);
    }

  } catch (error) {

    if (selector.value === code) {
      selector.value = document.documentElement.lang;
    }

    console.error(error);
  }
};

// English characteristic labels
// [Low value, High value]

const englishTraits = {

  generosity: [
    "Frugal",
    "Generous"
  ],

  boldness: [
    "Cautious",
    "Brave"
  ],

  integrity: [
    "Dishonest",
    "Honest"
  ],

  intelligence: [
    "Less analytical",
    "Analytical"
  ],

  loyalty: [
    "Uncommitted",
    "Loyal"
  ],

  ambition: [
    "Content",
    "Ambitious"
  ],

  kindness: [
    "Indifferent",
    "Compassionate"
  ],

  selfControl: [
    "Impulsive",
    "Disciplined"
  ],

  diligence: [
    "Procrastinating",
    "Hardworking"
  ],

  leadership: [
    "Follower",
    "Leader"
  ],

  financialComfort: [
    "Financially struggling",
    "Financially comfortable"
  ],

  socialStatus: [
    "Low social standing",
    "Highly respected"
  ]

};