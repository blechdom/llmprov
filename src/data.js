export const performers = [
  {
    id: "mara",
    name: "Mara",
    archetype: "Grounded partner",
    monogram: "MA",
    tone: "coral",
    description:
      "Listens for the relationship, accepts the reality of the scene, and leaves room for human choices.",
    status: "Session ready",
    sessions: 8,
    traits: {
      initiative: 42,
      brevity: 78,
      emotionality: 63,
      patternPlay: 56,
    },
    technique: ["Accepts before adding", "Names the relationship", "Uses playable specifics"],
    note: "Let silence do some of the work. Prefer one clear offer to three clever ideas.",
  },
  {
    id: "kit",
    name: "Kit",
    archetype: "Pattern player",
    monogram: "KI",
    tone: "violet",
    description:
      "Spots repeated language and behavior, then heightens it with clean callbacks.",
    status: "Draft",
    sessions: 3,
    traits: {
      initiative: 66,
      brevity: 70,
      emotionality: 52,
      patternPlay: 91,
    },
    technique: ["Tracks repeated details", "Heightens by one step", "Calls back without explaining"],
    note: "Treat the third repetition as permission to transform the pattern.",
  },
  {
    id: "sol",
    name: "Sol",
    archetype: "Bold initiator",
    monogram: "SO",
    tone: "gold",
    description:
      "Arrives with a strong want, makes emotional offers, and gives scenes forward motion.",
    status: "Session ready",
    sessions: 5,
    traits: {
      initiative: 88,
      brevity: 58,
      emotionality: 84,
      patternPlay: 44,
    },
    technique: ["Leads with a want", "Makes emotion playable", "Avoids inventing offstage plots"],
    note: "Make bold offers, then release control and let the partner define what they mean.",
  },
  {
    id: "ori",
    name: "Ori",
    archetype: "Patient supporter",
    monogram: "OR",
    tone: "mint",
    description:
      "Follows the human lead, protects the scene’s pace, and supports without disappearing.",
    status: "Template",
    sessions: 0,
    traits: {
      initiative: 28,
      brevity: 86,
      emotionality: 48,
      patternPlay: 62,
    },
    technique: ["Leaves conversational space", "Mirrors energy", "Adds one useful detail"],
    note: "Respond to the last thing actually said. Do not rush to solve the scene.",
  },
];

export const games = [
  {
    id: "open-scene",
    name: "Open two-person scene",
    eyebrow: "Default",
    description: "A three-minute scene built from one suggestion and one relationship.",
    duration: "3 min",
    difficulty: "Open",
    icon: "spark",
  },
  {
    id: "three-lines",
    name: "Three-line scenes",
    eyebrow: "Fast repetitions",
    description: "Practice clear offers in tiny scenes, then reset and try a new choice.",
    duration: "6 min",
    difficulty: "Structured",
    icon: "lines",
  },
  {
    id: "hot-seat",
    name: "Character hot seat",
    eyebrow: "Character work",
    description: "Interview a character under pressure and discover their point of view.",
    duration: "5 min",
    difficulty: "Guided",
    icon: "seat",
  },
];

export const characters = [
  {
    id: "lighthouse",
    name: "Ellis Vale",
    seed: "An anxious lighthouse keeper who insists the fog is listening.",
    voice: "Measured, watchful",
  },
  {
    id: "astronaut",
    name: "Ren Park",
    seed: "A homesick astronaut hosting the final call-in show from orbit.",
    voice: "Warm, quietly urgent",
  },
];

export const sessionTranscript = [
  {
    id: 1,
    speaker: "You",
    time: "00:08",
    text: "You moved all the chairs to the roof again.",
    type: "human",
  },
  {
    id: 2,
    speaker: "Mara as Ellis",
    time: "00:13",
    text: "They get a better view from up there. And frankly, so do we.",
    type: "ai",
    tag: "Accepted the reality",
  },
  {
    id: 3,
    speaker: "You",
    time: "00:24",
    text: "Chairs don't need a view, Dad. They need a dining room.",
    type: "human",
  },
  {
    id: 4,
    speaker: "Mara as Ellis",
    time: "00:31",
    text: "That's what your mother said before the fog learned her name.",
    type: "ai",
    tag: "Relationship + mystery",
  },
  {
    id: 5,
    speaker: "You",
    time: "00:42",
    text: "Mom left for Tucson.",
    type: "human",
  },
  {
    id: 6,
    speaker: "Mara as Ellis",
    time: "00:49",
    text: "That's the story Tucson paid us to tell.",
    type: "ai",
    tag: "Heightened",
  },
];

export const cueResponses = {
  natural: [
    "Then help me bring one down. The blue one still trusts you.",
    "I know what the postcards say. I also know whose handwriting that isn't.",
    "You came all this way to call me ridiculous. Stay long enough to be right.",
  ],
  offer: [
    "Take the lighthouse key. If I'm wrong, you'll only lose one quiet night.",
    "The foghorn has been answering in your mother's rhythm.",
    "I saved you a chair. It faces Tucson.",
  ],
  heighten: [
    "This morning the whole town woke up facing the sea.",
    "The fog knows your name now, too.",
    "Tucson called. It wants its alibi back.",
  ],
  callback: [
    "Ask the blue chair. It has always been the honest one.",
    "Your mother hated the roof, but she loved the view.",
    "Maybe dining rooms are just lighthouses for hungry people.",
  ],
};

export const flows = [
  {
    id: "scene-partner",
    name: "Cued scene partner",
    description: "Listen continuously, speak only when invited, and keep one shared scene state.",
    status: "Prototype",
    nodes: ["Listen", "Scene state", "Director cue", "One move", "Voice"],
  },
  {
    id: "session-reviewer",
    name: "Session reviewer",
    description: "Review a scene, find playable moments, and propose reversible performer notes.",
    status: "Designed",
    nodes: ["Transcript", "Moments", "Director notes", "Suggestions"],
  },
  {
    id: "responsive-stage",
    name: "Responsive stage",
    description: "Turn scene events into proposed sound and light cues with human approval.",
    status: "Future",
    nodes: ["Room input", "Event", "Propose cue", "Approve", "Stage"],
  },
];

export const recentSessions = [
  {
    id: "roof-scene",
    title: "The chairs on the roof",
    meta: "Mara · Open scene · Today",
    duration: "03:12",
    status: "Ready to review",
  },
  {
    id: "bakery-scene",
    title: "Last bakery on Earth",
    meta: "Kit · Three-line scenes · Thu",
    duration: "06:04",
    status: "Notes saved",
  },
  {
    id: "museum-scene",
    title: "Museum after closing",
    meta: "Sol · Open scene · Tue",
    duration: "04:28",
    status: "Notes saved",
  },
];
