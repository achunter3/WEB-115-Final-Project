// Scene content and choices for the Triangle tour.
// Replace the placeholder descriptions and image paths as the story is written.
const scenes = {
  airport: {
    title: "RDU Airport",
    paragraphs: [
      "{name} has arrived at RDU Airport and is ready to explore the Research Triangle.",
      "Select a city below to learn more about it and see the museums available to visit. Each museum will provide information about its exhibits and present a riddle or puzzle to solve.",
      "Collect stamps from at least one museum in each city to unlock the End the Day option and complete your tour.",
    ],
    image: "assets/image.png",
    imageAlt: "Map of the Triangle",
    tooltip: "Raleigh, Durham, and Chapel Hill make up the Research Triangle.",
    choices: [
      { label: "Visit Raleigh", target: "raleigh" },
      { label: "Visit Durham", target: "durham" },
      { label: "Visit Chapel Hill", target: "chapelHill" },
    ],
  },
  raleigh: {
    title: "Raleigh",
    paragraphs: [
      "{name} is exploring Raleigh.",
      "Raleigh was established in 1792 as North Carolina's permanent capital and designed around five public squares, with the statehouse placed at the center of the original plan. Named for Sir Walter Raleigh, the city has grown into a center of state government, higher education, museums, and historic sites.",
      "Choose a museum to visit or travel to another city.",
    ],
    image: "assets/raleigh.png",
    imageAlt: "Raleigh",
    tooltip: "Raleigh has been North Carolina's capital since 1792.",
    choices: [
      { label: "NC Museum of Natural Sciences", target: "naturalSciences" },
      { label: "NC Museum of Art", target: "raleighArt" },
    ],
    travel: [
      { label: "Travel to Durham", target: "durham" },
      { label: "Travel to Chapel Hill", target: "chapelHill" },
    ],
  },
  durham: {
    title: "Durham",
    paragraphs: [
      "{name} is exploring Durham.",
      "Durham developed around a railroad station in the mid-1800s and later became a major center of tobacco and textile manufacturing, earning the nickname 'Bull City.' Its history also includes the Hayti community and the prosperous African American business district known as Black Wall Street.",
      "Duke University, North Carolina Central University, and Research Triangle Park helped transform Durham into a center for education, medicine, technology, and scientific research.",
    ],
    image: "assets/durham.png",
    imageAlt: "Durham",
    tooltip: "Durham's nickname is the Bull City.",
    choices: [
      { label: "Museum of Life and Science", target: "lifeAndScience" },
      { label: "Nasher Museum of Art", target: "nasher" },
    ],
    travel: [
      { label: "Travel to Raleigh", target: "raleigh" },
      { label: "Travel to Chapel Hill", target: "chapelHill" },
    ],
  },
  chapelHill: {
    title: "Chapel Hill",
    paragraphs: [
      "{name} is exploring Chapel Hill.",
      "Chapel Hill developed alongside the University of North Carolina after the area was selected for the university and an adjoining town in the early 1790s. UNC opened to students in 1795 and has remained central to the town's educational, cultural, medical, and research identity.",
      "Historic Franklin Street connects campus and community life through its restaurants, shops, music venues, and cultural destinations.",
    ],
    image: "assets/chapel-hill.png",
    imageAlt: "Chapel Hill",
    tooltip: "UNC opened to students in 1795.",
    choices: [
      { label: "Ackland Art Museum", target: "ackland" },
      { label: "NC Botanical Garden", target: "botanicalGarden" },
    ],
    travel: [
      { label: "Travel to Raleigh", target: "raleigh" },
      { label: "Travel to Durham", target: "durham" },
    ],
  },
  naturalSciences: {
    title: "NC Museum of Natural Sciences",
    city: "raleigh",
    paragraphs: [
      "{name} is visiting the NC Museum of Natural Sciences.",
      "The museum invites visitors to explore the natural world across seven floors in two connected buildings. Its exhibitions combine prehistoric fossils, living animals, hands-on activities, scientific specimens, and working research laboratories.",
      "Notable attractions include the rare Dueling Dinosaurs fossil, which preserves a tyrannosaur and a Triceratops together, and an 8,000-gallon aquarium representing a tropical Caribbean coastal environment.",
    ],
    image: "assets/natural-science.png",
    imageAlt: "NC Museum of Natural Sciences",
    tooltip: "Look for the Dueling Dinosaurs: a tyrannosaur and a Triceratops preserved together.",
    choices: [],
    puzzle: {
      type: "riddle",
      question:
        "I have cities, but no buildings. I have forests, but no trees. I have water, but no fish. What am I?",
      acceptedAnswers: ["map", "a map", "the map"],
    },
  },
  raleighArt: {
    title: "NC Museum of Art",
    city: "raleigh",
    paragraphs: [
      "{name} is visiting the NC Museum of Art.",
      "The museum combines indoor galleries containing more than 5,000 years of art and culture with the expansive Ann and Jim Goodnight Museum Park. The park features 4.7 miles of recreational trails, permanent and temporary art installations, contemporary gardens, and a terraced pond.",
      "Visitors can walk, run, bike, picnic, observe wildlife, and encounter outdoor works by artists including Auguste Rodin, Yinka Shonibare, Ursula von Rydingsvard, and Henry Moore.",
    ],
    image: "assets/art-museum.png",
    imageAlt: "NC Museum of Art",
    tooltip: "The museum park has 4.7 miles of trails.",
    choices: [],
    puzzle: {
      type: "numerical",
      question: "What number comes next? 2, 4, 8, 16, 32, ?",
      answer: 64,
    },
  },
  lifeAndScience: {
    title: "Museum of Life and Science",
    city: "durham",
    paragraphs: [
      "{name} is visiting the Museum of Life and Science.",
      "The museum combines hands-on science exhibits with outdoor exploration, wildlife habitats, and imaginative play areas. Visitors can walk among hundreds of tropical butterflies in the Butterfly House, encounter life-sized Late Cretaceous dinosaurs along the Dinosaur Trail, and explore treehouses in the two-acre Hideaway Woods.",
      "Its exhibits also include authentic Apollo-era space artifacts and habitats for American black bears, endangered red wolves, ring-tailed lemurs, and radiated tortoises. Visitors can also ride the Ellerbe Creek Railway through the museum grounds.",
    ],
    image: "assets/life-science.png",
    imageAlt: "Museum of Life and Science",
    tooltip: "Hundreds of tropical butterflies live in the Butterfly House.",
    choices: [],
    puzzle: {
      type: "riddle",
      question:
        "I have keys but no locks. I have space but no room. You can enter, but you cannot go inside. What am I?",
      acceptedAnswers: [
        "keyboard",
        "a keyboard",
        "computer keyboard",
        "a computer keyboard",
      ],
    },
  },
  nasher: {
    title: "Nasher Museum of Art",
    city: "durham",
    paragraphs: [
      "{name} is visiting the Nasher Museum of Art.",
      "The Nasher Museum of Art at Duke University is a university art museum with a strong emphasis on modern and contemporary art, particularly work by artists of African descent. Its collection strengths include European medieval art, European and American paintings, Outsider art, classical antiquities, African art, and ancient American art.",
      "Since opening in 2005, the Nasher has developed a collection that places contemporary artistic voices within a much wider history of human creativity while supporting public engagement, university teaching, and scholarly study.",
    ],
    image: "assets/nasher-art.png",
    imageAlt: "Nasher Museum of Art",
    tooltip: "The Nasher opened at Duke University in 2005.",
    choices: [],
    puzzle: {
      type: "numerical",
      question: "What number comes next? 2, 5, 9, 14, 20, ?",
      answer: 27,
    },
  },
  ackland: {
    title: "Ackland Art Museum",
    city: "chapelHill",
    paragraphs: [
      "{name} is visiting the Ackland Art Museum.",
      "The Ackland Art Museum is the art museum of the University of North Carolina at Chapel Hill and holds a permanent collection of more than 21,000 works. Its collection represents cultures and artistic traditions from around the world, with departments devoted to African and Oceanic art, American art, ancient Mediterranean and Middle Eastern art, Asian art, European art, Indigenous American art, and modern and contemporary art.",
      "Its holdings span many forms, including paintings, sculpture, ceramics, textiles, manuscripts, mosaics, photographs, prints, installations, and time-based works. Through changing exhibitions and collection displays, the Ackland serves as both a public museum and a university teaching resource.",
    ],
    image: "assets/ackland-art.png",
    imageAlt: "Ackland Art Museum",
    tooltip: "The Ackland holds more than 21,000 works of art.",
    choices: [],
    puzzle: {
      type: "numerical",
      question: "What number comes next? 1, 11, 21, 1211, 111221, ?",
      answer: 312211,
      hint: "Each number describes the one before it.",
    },
  },
  botanicalGarden: {
    title: "NC Botanical Garden",
    city: "chapelHill",
    paragraphs: [
      "{name} is visiting the NC Botanical Garden.",
      "The North Carolina Botanical Garden is a conservation garden dedicated to native plants, biological diversity, ecological research, education, and a sustainable relationship between people and nature. Its work includes protecting and restoring natural areas, studying the ecology and recovery of rare plants, and maintaining a seed bank that safeguards genetic material for conservation.",
      "The garden demonstrates sustainable practices such as responsible water use, drought-tolerant planting, integrated pest management, recycling, reuse, and the removal of invasive species. Its research includes collaborations examining how climate change may affect fire-management strategies for Venus flytraps and other rare species.",
    ],
    image: "assets/botanical-garden.png",
    imageAlt: "NC Botanical Garden",
    tooltip: "The garden keeps a seed bank to protect rare plants.",
    choices: [],
    puzzle: {
      type: "riddle",
      question:
        "I am always in front of you, but I can never be seen. What am I?",
      acceptedAnswers: ["future", "the future"],
    },
  },
  raleighEnding: {
    title: "Raleigh Ending",
    paragraphs: [
      "{name} ends the day in Raleigh.",
      "Add the Raleigh ending story here.",
      null,
    ],
    image: "assets/raleigh-ending.png",
    imageAlt: "Raleigh skyline at night",
    tooltip: "The Raleigh skyline at night.",
    choices: [],
  },
  durhamEnding: {
    title: "Durham Ending",
    paragraphs: [
      "{name} ends the day in Durham.",
      "Add the Durham ending story here.",
      null,
    ],
    image: "assets/durham-ending.png",
    imageAlt: "Durham skyline at night",
    tooltip: "The Durham skyline at night.",
    choices: [],
  },
  chapelHillEnding: {
    title: "Chapel Hill Ending",
    paragraphs: [
      "{name} ends the day in Chapel Hill.",
      "Add the Chapel Hill ending story here.",
      null,
    ],
    image: "assets/chapel-hill-ending.png",
    imageAlt: "Chapel Hill skyline at night",
    tooltip: "The Chapel Hill skyline at night.",
    choices: [],
  },
};

// ============================================================
// Classes (E)
// ============================================================

// A StampPad holds the museum stamps the player has collected.
class StampPad {
  constructor() {
    this.stamps = []; // array of museum scene ids, e.g. "nasher"
  }

  has(museumId) {
    return this.stamps.includes(museumId);
  }

  addStamp(museumId) {
    if (this.has(museumId)) return false;
    this.stamps.push(museumId);
    return true;
  }

  // Which cities have at least one stamp? (C: for loop)
  citiesStamped() {
    const cities = new Set();
    for (let i = 0; i < this.stamps.length; i++) {
      cities.add(scenes[this.stamps[i]].city);
    }
    return cities;
  }

  // End the Day unlocks once every city has at least one stamp
  hasAllCities() {
    return this.citiesStamped().size === 3;
  }
}

// A Puzzle is a museum's riddle or number question.
class Puzzle {
  constructor(data) {
    this.type = data.type; // "riddle" or "numerical"
    this.acceptedAnswers = data.acceptedAnswers || [];
    this.answer = data.answer;
  }

  // Is the player's answer correct?
  check(input) {
    if (this.type === "riddle") {
      return validateRiddleAnswer(input, this.acceptedAnswers);
    }
    if (this.type === "numerical") {
      return validateNumericalAnswer(input, this.answer);
    }
    return false;
  }
}

// A ProgressBar is a "2/3" count plus a bar that fills up.
class ProgressBar {
  constructor(valueElement, fillElement, total) {
    this.valueElement = valueElement;
    this.fillElement = fillElement;
    this.total = total;
  }

  update(count) {
    this.valueElement.textContent = `${count}/${this.total}`;
    this.fillElement.style.width = `${(count / this.total) * 100}%`;
  }
}

// ============================================================
// DOM elements (A)
// ============================================================
const elements = {
  header: document.querySelector("header"),
  location: document.getElementById("location"),
  image: document.getElementById("story-image"),
  tooltip: document.getElementById("tooltip"),
  paragraphs: [
    document.getElementById("paragraph1"),
    document.getElementById("paragraph2"),
    document.getElementById("paragraph3"),
  ],
  choices: document.getElementById("choice-buttons"),
  travel: document.getElementById("travel-buttons"),
  back: document.getElementById("backButton"),
  getStamp: document.getElementById("getStampButton"),
  stampArea: document.getElementById("stamp-area"),
  tourTimer: document.getElementById("tour-timer"),
  endDay: document.getElementById("endDayButton"),
  citiesValue: document.getElementById("cities-value"),
  citiesFill: document.getElementById("cities-fill"),
  museumsValue: document.getElementById("museums-value"),
  museumsFill: document.getElementById("museums-fill"),
  stampList: document.getElementById("stamp-list"),
  stampHint: document.getElementById("stamp-hint"),
  save: document.getElementById("saveButton"),
  load: document.getElementById("loadButton"),
  saveMessage: document.getElementById("save-message"),
  nameScreen: document.getElementById("name-screen"),
  nameForm: document.getElementById("name-form"),
  nameInput: document.getElementById("player-name"),
  nameError: document.getElementById("name-error"),
  story: document.getElementById("story"),
  stampPad: document.getElementById("stamp-pad"),
  stampPadTitle: document.getElementById("stamp-pad-title"),
  puzzleContainer: document.getElementById("puzzle-container"),
  puzzleQuestion: document.getElementById("puzzle-question"),
  puzzleInput: document.getElementById("puzzle-input"),
  puzzleSubmit: document.getElementById("puzzle-submit"),
  puzzleHint: document.getElementById("puzzle-hint"),
  puzzleHintText: document.getElementById("puzzle-hint-text"),
  puzzleFeedback: document.getElementById("puzzle-feedback"),
  journal: document.getElementById("journal"),
  journalLog: document.getElementById("journal-log"),
};

// ============================================================
// Game state (U)
// ============================================================
let currentSceneId = "airport";
let sceneHistory = [];
let stampPad = new StampPad();
let visitedMuseums = new Set(); // museum ids the player has walked into
let solvedPuzzles = new Set(); // museum ids where the puzzle has been solved
let storyTimer = null; // delayed museum paragraphs (S)
let playerName = ""; // set on the name screen (X)

const MUSEUM_TEXT_DELAY = 1000; // milliseconds before paragraphs 2 and 3 appear
const stampSound = new Audio("assets/stamp.mp3"); // sound effect when a stamp is earned (Q)

// Museum tour countdown (T)
const TOUR_TIME_SECONDS = 5 * 60; // 5 minutes
let tourTimer = null;
let tourSecondsLeft = 0;

// Every scene that has a city is a museum
const museumIds = Object.keys(scenes).filter((id) => scenes[id].city);

// The two progress bars in the status bar (E, O)
const citiesBar = new ProgressBar(elements.citiesValue, elements.citiesFill, 3);
const museumsBar = new ProgressBar(
  elements.museumsValue,
  elements.museumsFill,
  museumIds.length,
);

// Banner color for each city (L)
const cityColors = {
  raleigh: "#CC0000", // NC State Wolfpack Red
  durham: "#00539B", // Duke Blue
  chapelHill: "#4B9CD3", // UNC Carolina Blue
};

const cityNames = {
  raleigh: "Raleigh",
  durham: "Durham",
  chapelHill: "Chapel Hill",
};

// ============================================================
// Puzzle validation functions
// ============================================================

// Validate a riddle answer (case-insensitive, trim whitespace)
function validateRiddleAnswer(answer, acceptedAnswers) {
  const normalized = answer.toLowerCase().trim();
  return acceptedAnswers.includes(normalized);
}

// Validate a numerical answer (digits only, numeric comparison)
function validateNumericalAnswer(answer, correctAnswer) {
  // Ensure input contains only digits
  if (!/^\d+$/.test(answer)) {
    return false;
  }
  return parseInt(answer, 10) === correctAnswer;
}

// ============================================================
// Rendering
// ============================================================

// Swap the story image (B, K)
function setImage(filename, altText) {
  elements.image.src = filename;
  elements.image.alt = altText;
}

// Render the current scene
function renderScene() {
  const scene = scenes[currentSceneId];
  const isCityHub = ["raleigh", "durham", "chapelHill"].includes(
    currentSceneId,
  );
  const isMuseum = Boolean(scene.city);

  if (isMuseum) {
    visitedMuseums.add(currentSceneId);
  }

  elements.location.textContent = scene.title;
  setImage(scene.image, scene.imageAlt);
  elements.tooltip.textContent = addName(scene.tooltip);

  // Cancel any delayed text or tour countdown left over from the previous scene
  clearTimeout(storyTimer);
  stopTourTimer();
  elements.paragraphs.forEach((p) => p.classList.remove("fade-in"));

  if (isMuseum) {
    // Museum title line shows right away, the rest after a delay (S)
    setParagraph(0, scene.paragraphs[0]);
    setParagraph(1, null);
    setParagraph(2, null);
    storyTimer = setTimeout(() => {
      setParagraph(1, scene.paragraphs[1]);
      setParagraph(2, scene.paragraphs[2]);
      elements.paragraphs[1].classList.add("fade-in");
      elements.paragraphs[2].classList.add("fade-in");
    }, MUSEUM_TEXT_DELAY);
  } else {
    for (let i = 0; i < elements.paragraphs.length; i++) {
      setParagraph(i, scene.paragraphs[i]);
    }
  }

  // Museum buttons on top, travel buttons underneath
  createChoiceButtons(scene.choices, elements.choices);
  createChoiceButtons(scene.travel || [], elements.travel);

  elements.back.hidden = sceneHistory.length === 0;

  // Update back button text based on scene type
  if (isMuseum) {
    elements.back.textContent = "◀ Leave the Museum";
  } else if (isCityHub) {
    elements.back.textContent = "◀ Airport";
  } else {
    elements.back.textContent = "◀ Back";
  }

  // Countdown and Get Stamp button only show inside museums
  elements.stampArea.hidden = !isMuseum;
  if (isMuseum) {
    updateStampButton();
    if (!stampPad.has(currentSceneId)) {
      startTourTimer(scene.city);
    }
  }

  // Puzzle UI: show in museums, hide elsewhere
  elements.puzzleContainer.hidden = !isMuseum;
  if (isMuseum && scene.puzzle) {
    // Display the puzzle question
    elements.puzzleQuestion.textContent = scene.puzzle.question;

    // Set input type based on puzzle type
    elements.puzzleInput.type =
      scene.puzzle.type === "numerical" ? "number" : "text";

    // Show hint button only if hint exists
    elements.puzzleHint.hidden = !scene.puzzle.hint;
    elements.puzzleHintText.hidden = true;
    elements.puzzleHintText.textContent = scene.puzzle.hint || "";

    // Clear feedback and input
    elements.puzzleFeedback.textContent = "";
    elements.puzzleFeedback.className = "";
    elements.puzzleInput.value = "";
  }

  // End the Day: shown in city hubs, unlocked by the stamp pad (M)
  elements.endDay.hidden = !isCityHub;
  elements.endDay.disabled = !stampPad.hasAllCities();
  elements.endDay.title = stampPad.hasAllCities()
    ? "End the day here"
    : "Get a stamp in every city first";

  renderStampPad();
  updateProgress();
  updateBannerColor();
}

// Which city is this scene in? null for the airport
function getSceneCity(sceneId) {
  const endingCities = {
    raleighEnding: "raleigh",
    durhamEnding: "durham",
    chapelHillEnding: "chapelHill",
  };

  if (cityColors[sceneId]) return sceneId; // a city hub
  if (scenes[sceneId].city) return scenes[sceneId].city; // a museum
  return endingCities[sceneId] || null; // an ending, or the airport
}

// Change the top banner's color to match the current city (L)
function updateBannerColor() {
  const city = getSceneCity(currentSceneId);
  // An empty string removes the inline color, so the CSS default shows
  elements.header.style.backgroundColor = city ? cityColors[city] : "";
}

// Show "Get Stamp" or "Stamped" for the current museum
function updateStampButton() {
  const alreadyStamped = stampPad.has(currentSceneId);
  const puzzleSolved = solvedPuzzles.has(currentSceneId);
  const scene = scenes[currentSceneId];
  const hasPuzzle = scene && scene.puzzle;

  // Stamp is disabled if already stamped OR if puzzle exists and not solved
  elements.getStamp.disabled = alreadyStamped || (hasPuzzle && !puzzleSolved);

  if (alreadyStamped) {
    elements.getStamp.textContent = "✅ Stamped";
  } else if (hasPuzzle && !puzzleSolved) {
    elements.getStamp.textContent = "🔖 Solve puzzle first";
  } else {
    elements.getStamp.textContent = "🔖 Get Stamp";
  }

  elements.tourTimer.hidden = alreadyStamped;
}

// ============================================================
// Museum tour countdown (T)
// ============================================================

function startTourTimer(city) {
  tourSecondsLeft = TOUR_TIME_SECONDS;
  showTourTime();

  tourTimer = setInterval(() => {
    tourSecondsLeft--;
    showTourTime();

    if (tourSecondsLeft <= 0) {
      stopTourTimer();
      endTour(city);
    }
  }, 1000);
}

function stopTourTimer() {
  clearInterval(tourTimer);
  tourTimer = null;
}

// Display the time left as m:ss
function showTourTime() {
  const minutes = Math.floor(tourSecondsLeft / 60);
  const seconds = String(tourSecondsLeft % 60).padStart(2, "0");
  elements.tourTimer.textContent = `Time left on tour: ${minutes}:${seconds}`;
}

// Consequence: time ran out without a stamp, so leave the museum
function endTour(city) {
  addJournalEntry(
    `The tour at the ${scenes[currentSceneId].title} ended before {name} got the stamp.`,
  );
  moveToScene(city);
  setParagraph(
    2,
    "The tour ended before {name} got the stamp. Try visiting again!",
  );
}

// Update the two progress bars in the status bar (O)
function updateProgress() {
  citiesBar.update(stampPad.citiesStamped().size);
  museumsBar.update(visitedMuseums.size);
}

// Swap the {name} placeholder in story text for the player's name
function addName(text) {
  return (text || "").replaceAll("{name}", playerName);
}

// Put text in one story paragraph (J). null hides it (it stays empty).
function setParagraph(index, text) {
  const paragraph = elements.paragraphs[index];

  if (text === null) {
    paragraph.textContent = "";
  } else {
    paragraph.textContent = addName(text);
  }
}

// Fill a container with one button per choice (D)
function createChoiceButtons(choices, container) {
  container.replaceChildren();
  choices.forEach((choice) => {
    const button = document.createElement("button");
    button.textContent = choice.label;
    button.addEventListener("click", () => moveToScene(choice.target));
    container.appendChild(button);
  });
}

// Draw the stamp pad: one slot per museum (C, D, N)
function renderStampPad() {
  elements.stampPadTitle.textContent = `${playerName}'s Stamp Pad`;
  elements.stampList.replaceChildren();

  for (let i = 0; i < museumIds.length; i++) {
    const museumId = museumIds[i];
    const museum = scenes[museumId];
    const stamped = stampPad.has(museumId);

    const slot = document.createElement("li");
    slot.className = stamped ? "stamp stamped" : "stamp";

    const mark = document.createElement("span");
    mark.className = "stamp-mark";
    mark.textContent = stamped ? "🏛️" : "?";

    const name = document.createElement("span");
    name.className = "stamp-name";
    name.textContent = museum.title;

    const city = document.createElement("span");
    city.className = "stamp-city";
    city.textContent = cityNames[museum.city];

    slot.appendChild(mark);
    slot.appendChild(name);
    slot.appendChild(city);
    elements.stampList.appendChild(slot);
  }

  const citiesLeft = 3 - stampPad.citiesStamped().size;
  elements.stampHint.textContent =
    citiesLeft === 0
      ? "Every city stamped! Head to any city and end the day."
      : `Get a stamp in ${citiesLeft} more ${citiesLeft === 1 ? "city" : "cities"} to unlock End the Day.`;
}

// Move to a new scene and update the history
function moveToScene(sceneId) {
  sceneHistory.push(currentSceneId);
  currentSceneId = sceneId;

  // Journal: note museum visits, city arrivals and endings (P)
  const scene = scenes[sceneId];
  if (scene.city) {
    addJournalEntry(`{name} visited the ${scene.title}.`);
  } else if (cityColors[sceneId]) {
    addJournalEntry(`{name} arrived in ${scene.title}.`);
  } else if (sceneId.endsWith("Ending")) {
    addJournalEntry(`{name} ended the day in ${cityNames[getSceneCity(sceneId)]}.`);
  }

  renderScene();
}

// Add one line to the travel journal as a new <p> (P)
function addJournalEntry(text) {
  const entry = document.createElement("p");
  entry.textContent = addName(text);
  elements.journalLog.appendChild(entry);

  // Keep the newest entry in view
  elements.journalLog.scrollTop = elements.journalLog.scrollHeight;
}

// Show a short message next to the save buttons, then clear it
function showSaveMessage(text, isError) {
  elements.saveMessage.textContent = text;
  elements.saveMessage.style.color = isError ? "var(--danger)" : "var(--green)";
  setTimeout(() => {
    elements.saveMessage.textContent = "";
  }, 3000);
}

// ============================================================
// Name entry and validation (X, Y)
// ============================================================

// Letters and spaces only, 1 to 40 characters
const NAME_PATTERN = /^[A-Za-z ]{1,40}$/;

// Returns an error message, or "" if the name is OK
function validateName(name) {
  if (name === "") {
    return "Please enter your name.";
  }
  if (name.length > 40) {
    return "Your name can be at most 40 characters.";
  }
  if (!NAME_PATTERN.test(name)) {
    return "Your name can only contain letters and spaces.";
  }
  return "";
}

// Hide the name screen and show the game
function startGame(name) {
  playerName = name;
  elements.nameScreen.hidden = true;
  elements.story.hidden = false;
  elements.stampPad.hidden = false;
  elements.journal.hidden = false;
  elements.save.disabled = false;
  renderScene();
}

// ============================================================
// Save / Load with JSON + a cookie (F, G, H)
// ============================================================
const SAVE_COOKIE = "tonyTriangleSave";

function saveGame() {
  const gameState = {
    currentSceneId: currentSceneId,
    playerName: playerName,
    sceneHistory: sceneHistory,
    stamps: stampPad.stamps,
    visitedMuseums: [...visitedMuseums],
    solvedPuzzles: [...solvedPuzzles],
  };

  try {
    const json = JSON.stringify(gameState);
    // Cookie lasts 30 days
    document.cookie = `${SAVE_COOKIE}=${encodeURIComponent(json)}; max-age=${60 * 60 * 24 * 30}; path=/; SameSite=Lax`;

    // Some browsers block cookies on local files, so check it stuck
    if (!getCookie(SAVE_COOKIE)) {
      throw new Error("The browser blocked the save cookie.");
    }
    showSaveMessage("Game saved!", false);
  } catch (error) {
    console.error(error);
    showSaveMessage("Could not save: " + error.message, true);
  }
}

function loadGame() {
  try {
    const json = getCookie(SAVE_COOKIE);
    if (!json) {
      throw new Error("No saved game found.");
    }

    const gameState = JSON.parse(json);

    // Make sure the save points at real scenes before using it
    if (!scenes[gameState.currentSceneId]) {
      throw new Error("Saved game is damaged.");
    }

    currentSceneId = gameState.currentSceneId;
    sceneHistory = gameState.sceneHistory.filter((id) => scenes[id]);
    stampPad = new StampPad();
    gameState.stamps.forEach((id) => {
      if (scenes[id] && scenes[id].city) stampPad.addStamp(id);
    });
    visitedMuseums = new Set(
      (gameState.visitedMuseums || []).filter(
        (id) => scenes[id] && scenes[id].city,
      ),
    );
    solvedPuzzles = new Set(
      (gameState.solvedPuzzles || []).filter(
        (id) => scenes[id] && scenes[id].city,
      ),
    );

    // Older saves have no name, so fall back to Tony
    const savedName = String(gameState.playerName || "Tony").trim();
    startGame(validateName(savedName) === "" ? savedName : "Tony");
    showSaveMessage("Game loaded!", false);
  } catch (error) {
    console.error(error);
    showSaveMessage("Could not load: " + error.message, true);
  }
}

// Read one cookie's value by name
function getCookie(name) {
  const cookies = document.cookie.split("; ");
  for (let i = 0; i < cookies.length; i++) {
    const [key, value] = cookies[i].split("=");
    if (key === name) {
      return decodeURIComponent(value);
    }
  }
  return null;
}

// ============================================================
// Event listeners (I)
document.addEventListener("keydown", (event) => {
  console.log("Key pressed:", event.key);
});
// ============================================================

// "Back" button
elements.back.addEventListener("click", () => {
  const isCityHub = ["raleigh", "durham", "chapelHill"].includes(
    currentSceneId,
  );

  if (isCityHub) {
    // From a city, Back always returns to the airport
    sceneHistory = [];
    currentSceneId = "airport";
  } else {
    const previousSceneId = sceneHistory.pop();
    if (!previousSceneId) return;
    currentSceneId = previousSceneId;
  }

  renderScene();
});

// "Get Stamp" button
elements.getStamp.addEventListener("click", () => {
  if (stampPad.addStamp(currentSceneId)) {
    // Stamp earned: stop the tour countdown and update only what changed,
    // so the museum text doesn't disappear and fade in again

    // Play sound when stamp is earned (Q)
    stampSound.currentTime = 0;
    stampSound.play().catch((error) => {
      console.error("Error playing stamp sound:", error);
    }
);
    addJournalEntry(`{name} earned a stamp at the ${scenes[currentSceneId].title}.`);
    stopTourTimer();
    updateStampButton();
    renderStampPad();
    updateProgress();
  }
});

// "End the Day" button
elements.endDay.addEventListener("click", () => {
  if (!stampPad.hasAllCities()) return;

  const endingByCity = {
    raleigh: "raleighEnding",
    durham: "durhamEnding",
    chapelHill: "chapelHillEnding",
  };
  moveToScene(endingByCity[currentSceneId]);
});

// Image hover shows the scene's tooltip (V)
elements.image.addEventListener("mouseover", () => {
  if (elements.tooltip.textContent) {
    elements.tooltip.style.display = "block";
  }
});

elements.image.addEventListener("mouseout", () => {
  elements.tooltip.style.display = "none";
});

// Name form: Start button or Enter key
elements.nameForm.addEventListener("submit", (event) => {
  event.preventDefault(); // stop the page from reloading

  const name = elements.nameInput.value.trim();
  const error = validateName(name);

  elements.nameError.textContent = error;
  if (error === "") {
    startGame(name);
    addJournalEntry("{name} landed at RDU Airport and started the trip.");
  } else {
    elements.nameInput.focus();
  }
});

// Save / Load buttons
elements.save.addEventListener("click", saveGame);
elements.load.addEventListener("click", loadGame);

// Puzzle submit button
elements.puzzleSubmit.addEventListener("click", submitPuzzleAnswer);

// Puzzle hint button
elements.puzzleHint.addEventListener("click", () => {
  elements.puzzleHintText.hidden = !elements.puzzleHintText.hidden;
  elements.puzzleHint.textContent = elements.puzzleHintText.hidden
    ? "Show Hint"
    : "Hide Hint";
});

// Puzzle input: allow Enter key to submit (R: keydown, W: event.key)
elements.puzzleInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    submitPuzzleAnswer();
  }
});

// Submit puzzle answer function
function submitPuzzleAnswer() {
  const scene = scenes[currentSceneId];
  if (!scene || !scene.puzzle) return;

  const puzzle = new Puzzle(scene.puzzle);
  const isCorrect = puzzle.check(elements.puzzleInput.value);

  if (isCorrect) {
    elements.puzzleFeedback.textContent =
      "✓ Correct! You can now get the stamp.";
    elements.puzzleFeedback.className = "correct";
    solvedPuzzles.add(currentSceneId);
    updateStampButton();
  } else {
    elements.puzzleFeedback.textContent = "✗ Incorrect. Try again!";
    elements.puzzleFeedback.className = "incorrect";
  }
}

// Can't save until the trip has started; the name screen shows first
elements.save.disabled = true;
elements.nameInput.focus();
