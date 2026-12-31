class Question {
  constructor(text, characteristic, reversed = false) {
    this.text = text;
    this.characteristic = characteristic;
    this.reversed = reversed;
  }
}

const questions = [

  // Generosity
  new Question(
    "I enjoy sharing what I have with others.",
    "generosity"
  ),

  new Question(
    "I find it difficult to give away things I own.",
    "generosity", true
  ),

  // Boldness
  new Question(
    "I am willing to take risks despite uncertain outcomes.",
    "boldness"
  ),

  new Question(
    "I avoid situations that make me uncomfortable.",
    "boldness", true
  ),

  // Integrity
  new Question(
    "I admit my mistakes even when nobody notices them.",
    "integrity"
  ),

  new Question(
    "I would bend the rules if it benefited me.",
    "integrity", true
  ),

  // Intelligence
  new Question(
    "I enjoy solving complicated problems.",
    "intelligence"
  ),

  new Question(
    "I quickly recognise patterns that others overlook.",
    "intelligence"
  ),

  // Loyalty
  new Question(
    "I stand by my friends even during difficult times.",
    "loyalty"
  ),

  new Question(
    "I easily abandon commitments when better opportunities appear.",
    "loyalty", true
  ),

  // Ambition
  new Question(
    "I have a strong desire to achieve something remarkable.",
    "ambition"
  ),

  new Question(
    "I am satisfied with my current achievements and rarely seek more.",
    "ambition", true
  ),

  // Kindness
  new Question(
    "I feel concerned when I see a stranger suffering.",
    "kindness"
  ),

  new Question(
    "Other people's problems rarely concern me.",
    "kindness", true
  ),

  // Self-control
  new Question(
    "I remain calm when someone deliberately provokes me.",
    "selfControl"
  ),

  new Question(
    "I often act on impulse and regret it afterwards.",
    "selfControl", true
  ),

  // Diligence
  new Question(
    "I finish what I start, even when it becomes boring.",
    "diligence"
  ),

  new Question(
    "I frequently postpone tasks until the last moment.",
    "diligence", true
  ),

  // Leadership
  new Question(
    "I naturally take charge when working in a group.",
    "leadership"
  ),

  new Question(
    "I prefer letting others make important decisions.",
    "leadership", true
  ),

  // Financial Comfort
  new Question(
    "I can comfortably afford the things I need.",
    "financialComfort"
  ),

  // Social Status
  new Question(
    "I hold a respected position within my community.",
    "socialStatus"
  )

];

const answerOptions = [
  { text: "Strongly disagree", value: 0 },
  { text: "Disagree",          value: 0.25 },
  { text: "Neutral",           value: 0.5 },
  { text: "Agree",             value: 0.75 },
  { text: "Strongly agree",    value: 1 }
];