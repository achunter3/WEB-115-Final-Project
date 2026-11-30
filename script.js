// Scene content and choices for the Triangle tour.
// Replace the placeholder descriptions and image paths as the story is written.
const scenes = {
  airport: {
    title: "RDU Airport",
    paragraphs: [
      "{name} has arrived in the Triangle and is ready to explore.",
      "Choose a city to begin your adventure.",
      "",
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
      "Choose a museum. Use Back to return to the airport.",
      "",
    ],
    image: "assets/raleigh.png",
    imageAlt: "Map of the Triangle",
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
      "Choose a museum. Use Back to return to the airport.",
      "",
    ],
    image: "assets/durham.png",
    imageAlt: "Map of the Triangle",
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
      "Choose a museum. Use Back to return to the airport.",
      "",
    ],
    image: "assets/chapel-hill.png",
    imageAlt: "Map of the Triangle",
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
      "This museum's story goes here.",
      "This museum's challenge goes here.",
    ],
    image: "assets/natural-science.png",
    imageAlt: "Map of the Triangle",
    choices: [],
  },
  raleighArt: {
    title: "NC Museum of Art",
    city: "raleigh",
    paragraphs: [
      "{name} is visiting the NC Museum of Art.",
      "This museum's story goes here.",
      "This museum's challenge goes here.",
    ],
    image: "assets/art-museum.png",
    imageAlt: "Map of the Triangle",
    choices: [],
  },
  lifeAndScience: {
    title: "Museum of Life and Science",
    city: "durham",
    paragraphs: [
      "{name} is visiting the Museum of Life and Science.",
      "This museum's story goes here.",
      "This museum's challenge goes here.",
    ],
    image: "assets/life-science.png",
    imageAlt: "Map of the Triangle",
    choices: [],
  },
  nasher: {
    title: "Nasher Museum of Art",
    city: "durham",
    paragraphs: [
      "{name} is visiting the Nasher Museum of Art.",
      "This museum's story goes here.",
      "This museum's challenge goes here.",
    ],
    image: "assets/nasher-art.png",
    imageAlt: "Map of the Triangle",
    choices: [],
  },
  ackland: {
    title: "Ackland Art Museum",
    city: "chapelHill",
    paragraphs: [
      "{name} is visiting the Ackland Art Museum.",
      "This museum's story goes here.",
      "This museum's challenge goes here.",
    ],
    image: "assets/ackland-art.png",
    imageAlt: "Map of the Triangle",
    choices: [],
  },
  botanicalGarden: {
    title: "NC Botanical Garden",
    city: "chapelHill",
    paragraphs: [
      "{name} is visiting the NC Botanical Garden.",
      "This museum's story goes here.",
      "This museum's challenge goes here.",
    ],
    image: "assets/botanical-garden.png",
    imageAlt: "Map of the Triangle",
    choices: [],
  },
  raleighEnding: {
    title: "Raleigh Ending",
    paragraphs: [
      "{name} ends the day in Raleigh.",
      "Add the Raleigh ending story here.",
      "",
    ],
    image: "assets/raleigh-ending.png",
    imageAlt: "Map of the Triangle",
    choices: [],
  },
  durhamEnding: {
    title: "Durham Ending",
    paragraphs: [
      "{name} ends the day in Durham.",
      "Add the Durham ending story here.",
      "",
    ],
    image: "assets/durham-ending.png",
    imageAlt: "Map of the Triangle",
    choices: [],
  },
  chapelHillEnding: {
    title: "Chapel Hill Ending",
    paragraphs: [
      "{name} ends the day in Chapel Hill.",
      "Add the Chapel Hill ending story here.",
      "",
    ],
    image: "assets/chapel-hill-ending.png",
    imageAlt: "Map of the Triangle",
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

  // Which cities have at least one stamp?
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
};

// ============================================================
// Game state (U)
// ============================================================
let currentSceneId = "airport";
let sceneHistory = [];
let stampPad = new StampPad();
let visitedMuseums = new Set(); // museum ids the player has walked into
let storyTimer = null; // delayed museum paragraphs (S)
let playerName = ""; // set on the name screen (X)

// Development helpers: label each paragraph [P1], [P2], [P3].
// Set DEV_MODE to false before turning the project in.
const DEV_MODE = true;
const MUSEUM_TEXT_DELAY = 1000; // milliseconds before paragraphs 2 and 3 appear

// Museum tour countdown (T)
const TOUR_TIME_SECONDS = 5 * 60; // 5 minutes
let tourTimer = null;
let tourSecondsLeft = 0;

// Every scene that has a city is a museum
const museumIds = Object.keys(scenes).filter((id) => scenes[id].city);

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

  // Countdown and Get Stamp button only show inside museums
  elements.stampArea.hidden = !isMuseum;
  if (isMuseum) {
    updateStampButton();
    if (!stampPad.has(currentSceneId)) {
      startTourTimer(scene.city);
    }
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
  elements.getStamp.disabled = alreadyStamped;
  elements.getStamp.textContent = alreadyStamped ? "✅ Stamped" : "🔖 Get Stamp";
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
  moveToScene(city);
  setParagraph(2, "The tour ended before {name} got the stamp. Try visiting again!");
}

// Update the two progress bars in the status bar (L, O)
function updateProgress() {
  const citiesDone = stampPad.citiesStamped().size;
  const museumsVisited = visitedMuseums.size;

  elements.citiesValue.textContent = `${citiesDone}/3`;
  elements.citiesFill.style.width = `${(citiesDone / 3) * 100}%`;

  elements.museumsValue.textContent = `${museumsVisited}/${museumIds.length}`;
  elements.museumsFill.style.width = `${(museumsVisited / museumIds.length) * 100}%`;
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
  } else if (DEV_MODE) {
    paragraph.textContent = `[P${index + 1}] ${addName(text) || "(empty)"}`;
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

// Draw the stamp pad: one slot per museum (D, N)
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
  renderScene();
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
      (gameState.visitedMuseums || []).filter((id) => scenes[id] && scenes[id].city),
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
  } else {
    elements.nameInput.focus();
  }
});

// Save / Load buttons
elements.save.addEventListener("click", saveGame);
elements.load.addEventListener("click", loadGame);

// Can't save until the trip has started; the name screen shows first
elements.save.disabled = true;
elements.nameInput.focus();
