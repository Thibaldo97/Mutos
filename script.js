// ==========================================
// 1. CONFIGURATION DU JEU ET CALENDRIER
// ==========================================
const MAX_ATTEMPTS = 6;
const STORAGE_KEY = "sutom_daily_game";
const STREAK_KEY = "sutom_user_streak";
const STATS_KEY = "sutom_user_stats";

const START_DATE = new Date("2026-08-21");

const WORD_CALENDAR = {
  "2026-12-21": "RENNE",
  "2026-12-22": "HOTTE",
  "2026-12-23": "DINDON",
  "2026-12-24": "REVEILLON",
  "2026-12-25": "NOEL",
  "2026-12-26": "FETE",
  "2026-12-27": "JOIE",
  "2026-12-28": "SOUHAIT",
  "2026-12-29": "ANNEE",
  "2026-12-30": "REVEILLON",
  "2026-12-31": "MINUIT",
  "2027-01-01": "CHAMPAGNE",
  "2027-01-02": "BRILLANT",
  "2027-01-03": "NUAGE",
  "2027-01-04": "FLOCON",
  "2027-01-05": "CHALEUR",
  "2027-01-06": "COURONNE",
  "2027-01-07": "GALETTE",
  "2027-01-08": "MONTAGNE",
  "2027-01-09": "BOUSSOLE",
  "2027-01-10": "LUMIERE",
  "2027-01-11": "MYSTERE",
  "2027-01-12": "CRISTAL",
  "2027-01-13": "FORET",
  "2027-01-14": "VOYAGE",
  "2027-01-15": "LANTERNE",
  "2027-01-16": "SILENCE",
  "2027-01-17": "AVENTURE",
  "2027-01-18": "CASCADE",
  "2027-01-19": "ETOILE",
  "2027-01-20": "RIVIERE",
  "2027-01-21": "PARFUM",
  "2027-01-22": "HORIZON",
  "2027-01-23": "GLACIER",
  "2027-01-24": "MUSIQUE",
  "2027-01-25": "CHATEAU",
  "2027-01-26": "PAPIER",
  "2027-01-27": "TRESOR",
  "2027-01-28": "TEMPETE",
  "2027-01-29": "BOUGIE",
  "2027-01-30": "CHEMIN",
  "2027-01-31": "FALAISE",
  "2027-02-01": "COMETE",
  "2027-02-02": "CREPE",
  "2027-02-03": "SOLEIL",
  "2027-02-04": "VELOURS",
  "2027-02-05": "MIRAGE",
  "2027-02-06": "DRAGON",
  "2027-02-07": "ORCHIDEE",
  "2027-02-08": "SENTIER",
  "2027-02-09": "PLUME",
  "2027-02-10": "BALCON",
  "2027-02-11": "SOURIRE",
  "2027-02-12": "FONTAINE",
  "2027-02-13": "CITADELLE",
  "2027-02-14": "PASSION",
  "2027-02-15": "TORNADE",
  "2027-02-16": "COLOMBE",
  "2027-02-17": "DIAMANT",
  "2027-02-18": "PARASOL",
  "2027-02-19": "CABANE",
  "2027-02-20": "CARNAVAL",
  "2027-02-21": "VIOLON",
  "2027-02-22": "DESERT",
  "2027-02-23": "RENARD",
  "2027-02-24": "BRUME",
  "2027-02-25": "PIRATE",
  "2027-02-26": "JARDIN",
  "2027-02-27": "LAGUNE",
  "2027-02-28": "MOULIN",
  "2027-03-01": "PAPILLON",
  "2027-03-02": "BOUQUET",
  "2027-03-03": "CORAIL",
  "2027-03-04": "ECUREUIL",
  "2027-03-05": "GUITARE",
  "2027-03-06": "NAVIRE",
  "2027-03-07": "ORAGE",
  "2027-03-08": "PRAIRIE",
  "2027-03-09": "SAPHIR",
  "2027-03-10": "THERMOS",
  "2027-03-11": "VOLCAN",
  "2027-03-12": "ZEPHYR",
  "2027-03-13": "ABRICOT",
  "2027-03-14": "BALAI",
  "2027-03-15": "CERISE",
  "2027-03-16": "DOLMEN",
  "2027-03-17": "EMERAUDE",
  "2027-03-18": "FOUGERE",
  "2027-03-19": "GRENADE",
  "2027-03-20": "HIRONDELLE",
  "2027-03-21": "IGLOO",
  "2027-03-22": "JASMINS",
  "2027-03-23": "KOALA",
  "2027-03-24": "LIBELLULE",
  "2027-03-25": "MAGNOLIA",
  "2027-03-26": "NECTAR",
  "2027-03-27": "OLIVIER",
  "2027-03-28": "PALMIER",
  "2027-03-29": "QUARTZ",
  "2027-03-30": "ROSEAU",
  
};

const FALLBACK_WORD = "SUTOM";

const KEYBOARD_LAYOUT = [
  ["A", "Z", "E", "R", "T", "Y", "U", "I", "O", "P"],
  ["Q", "S", "D", "F", "G", "H", "J", "K", "L", "M"],
  ["ENTER", "W", "X", "C", "V", "B", "N", "BACKSPACE"]
];

// ==========================================
// 2. VARIABLES D'ÉTAT GLOBALES
// ==========================================
let currentDayIndex = -1;
let SECRET_WORD = "";
let WORD_LENGTH = 0;
let currentAttempt = 0;
let currentGuess = "";
let gameOver = false;
let guessesHistory = [];
let keyStateMap = {};

// Éléments du DOM
const grid = document.getElementById("grid");
const messageEl = document.getElementById("message");
const dayNumberEl = document.getElementById("day-number");
const shareBtn = document.getElementById("share-btn");
const streakCountEl = document.getElementById("streak-count");
const keyboardEl = document.getElementById("keyboard");

// ==========================================
// 3. GESTION DES STATISTIQUES ET SÉRIE
// ==========================================
function getStats() {
  const saved = localStorage.getItem(STATS_KEY);
  if (!saved) {
    return {
      played: 0,
      wins: 0,
      currentStreak: 0,
      maxStreak: 0,
      guesses: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 }
    };
  }
  try {
    return JSON.parse(saved);
  } catch (e) {
    return { played: 0, wins: 0, currentStreak: 0, maxStreak: 0, guesses: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 } };
  }
}

function recordGameResult(hasWon, attemptCount) {
  const { dayNumber } = getDayInfo();
  if (localStorage.getItem(`stats_recorded_${dayNumber}`)) return; // Évite d'enregistrer deux fois le même jour

  const stats = getStats();
  stats.played += 1;

  if (hasWon) {
    stats.wins += 1;
    stats.currentStreak += 1;
    if (stats.currentStreak > stats.maxStreak) {
      stats.maxStreak = stats.currentStreak;
    }
    stats.guesses[attemptCount] = (stats.guesses[attemptCount] || 0) + 1;
  } else {
    stats.currentStreak = 0; // Réinitialise la série en cas de défaite
  }

  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  localStorage.setItem(`stats_recorded_${dayNumber}`, "true");
  
  // Synchronise aussi l'ancienne clé STREAK_KEY pour la barre de titre
  localStorage.setItem(STREAK_KEY, JSON.stringify({ count: stats.currentStreak, lastDayPlayed: currentDayIndex }));

  updateStatsDisplay();
}

function updateStatsDisplay() {
  const stats = getStats();

  if (streakCountEl) streakCountEl.textContent = stats.currentStreak;

  const playedEl = document.getElementById("stat-played");
  const winrateEl = document.getElementById("stat-winrate");
  const streakEl = document.getElementById("stat-streak");
  const maxStreakEl = document.getElementById("stat-max-streak");

  if (playedEl) playedEl.textContent = stats.played;
  if (winrateEl) {
    const winRate = stats.played > 0 ? Math.round((stats.wins / stats.played) * 100) : 0;
    winrateEl.textContent = `${winRate}%`;
  }
  if (streakEl) streakEl.textContent = stats.currentStreak;
  if (maxStreakEl) maxStreakEl.textContent = stats.maxStreak;

  // Histogramme
  const distContainer = document.getElementById("guess-distribution");
  if (!distContainer) return;
  distContainer.innerHTML = "";

  const maxVal = Math.max(...Object.values(stats.guesses), 1);

  for (let i = 1; i <= MAX_ATTEMPTS; i++) {
    const count = stats.guesses[i] || 0;
    const percentage = Math.max((count / maxVal) * 100, 7);

    const row = document.createElement("div");
    row.className = "dist-row";
    row.innerHTML = `
      <span>${i}</span>
      <div class="dist-bar-container">
        <div class="dist-bar ${count === 0 ? 'zero' : ''}" style="width: ${count === 0 ? '100%' : percentage + '%'}">
          ${count}
        </div>
      </div>
    `;
    distContainer.appendChild(row);
  }
}

// ==========================================
// 4. FONCTIONS DATES & SAUVEGARDE
// ==========================================
function getFormattedDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getDayInfo() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dateKey = getFormattedDate(today);
  const start = new Date(START_DATE);
  start.setHours(0, 0, 0, 0);
  
  const diffTime = today - start;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const dayNumber = Math.max(1, diffDays + 1);

  const word = WORD_CALENDAR[dateKey] || FALLBACK_WORD;

  return { dayNumber, word, diffDays };
}

function saveGameState() {
  const gameState = {
    dayIndex: currentDayIndex,
    guesses: Array.from(grid.children)
      .slice(0, currentAttempt)
      .map(row => Array.from(row.children).map(cell => cell.textContent).join("")),
    gameOver: gameOver,
    hasWon: currentGuess === SECRET_WORD
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
}

function loadGameState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return null;

  try {
    const gameState = JSON.parse(saved);
    if (gameState.dayIndex === currentDayIndex) {
      return gameState;
    }
  } catch (e) {
    console.error("Erreur de lecture de la sauvegarde", e);
  }
  return null;
}

// ==========================================
// 5. INITIALISATION DU JEU & CLAVIER
// ==========================================
function setupDailyGame() {
  const { dayNumber, word, diffDays } = getDayInfo();

  if (currentDayIndex === diffDays) return;

  currentDayIndex = diffDays;
  SECRET_WORD = word.toUpperCase();
  WORD_LENGTH = SECRET_WORD.length;
  currentAttempt = 0;
  currentGuess = "";
  gameOver = false;
  guessesHistory = [];
  keyStateMap = {};

  if (dayNumberEl) dayNumberEl.textContent = `n°${dayNumber}`;
  if (shareBtn) shareBtn.style.display = "none";

  initGrid();
  createKeyboard();
  setMessage("");
  updateStatsDisplay();

  const savedState = loadGameState();
  if (savedState) {
    savedState.guesses.forEach(guess => {
      currentGuess = guess;
      submitGuess(true);
    });

    if (savedState.gameOver) {
      gameOver = true;
      if (savedState.hasWon) {
        setMessage("Gagné ! 🎉");
      } else {
        setMessage(`Perdu ! Le mot était : ${SECRET_WORD}`);
      }
      showShareButton();
    }
  }
}

function initGrid() {
  grid.innerHTML = ""; 

  for (let i = 0; i < MAX_ATTEMPTS; i++) {
    const row = document.createElement("div");
    row.className = "row";
    row.style.gridTemplateColumns = `repeat(${WORD_LENGTH}, 1fr)`;

    for (let j = 0; j < WORD_LENGTH; j++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      row.appendChild(cell);
    }
    grid.appendChild(row);
  }
}

function createKeyboard() {
  if (!keyboardEl) return;
  keyboardEl.innerHTML = "";

  KEYBOARD_LAYOUT.forEach(rowKeys => {
    const rowEl = document.createElement("div");
    rowEl.className = "keyboard-row";

    rowKeys.forEach(key => {
      const keyBtn = document.createElement("button");
      keyBtn.className = "key";
      keyBtn.dataset.key = key;

      if (key === "ENTER") {
        keyBtn.textContent = "ENTRÉE";
        keyBtn.classList.add("key-large");
      } else if (key === "BACKSPACE") {
        keyBtn.textContent = "⌫";
        keyBtn.classList.add("key-large");
      } else {
        keyBtn.textContent = key;
      }

      keyBtn.addEventListener("click", () => handleInput(key));
      rowEl.appendChild(keyBtn);
    });

    keyboardEl.appendChild(rowEl);
  });
}

function updateKeyboardColors() {
  if (!keyboardEl) return;
  const keys = keyboardEl.querySelectorAll(".key");

  keys.forEach(keyBtn => {
    const keyVal = keyBtn.dataset.key;
    const state = keyStateMap[keyVal];

    if (state) {
      keyBtn.classList.remove("correct", "present", "absent");
      keyBtn.classList.add(state);
    }
  });
}

function updateRow() {
  setMessage("");
  const row = grid.children[currentAttempt];
  for (let i = 0; i < WORD_LENGTH; i++) {
    const cell = row.children[i];
    const prevChar = cell.textContent;
    const newChar = currentGuess[i] || "";

    cell.textContent = newChar;

    if (newChar !== "" && prevChar === "") {
      cell.classList.add("pop");
      setTimeout(() => cell.classList.remove("pop"), 100);
    }
  }
}

function triggerShake() {
  const row = grid.children[currentAttempt];
  row.classList.add("shake");
  setTimeout(() => row.classList.remove("shake"), 400);
}

// ==========================================
// 6. GESTION DES ENTRÉES & DU REPLAY
// ==========================================
function handleInput(key) {
  if (gameOver) return;

  const upperKey = key.toUpperCase();

  if (upperKey === "ENTER") {
    if (currentGuess.length === WORD_LENGTH) {
      submitGuess();
    } else {
      triggerShake();
      setMessage(`Le mot doit faire ${WORD_LENGTH} lettres !`);
    }
  } else if (upperKey === "BACKSPACE") {
    currentGuess = currentGuess.slice(0, -1);
    updateRow();
  } else if (/^[A-Z]$/.test(upperKey) && currentGuess.length < WORD_LENGTH) {
    currentGuess += upperKey;
    updateRow();
  }
}

document.addEventListener("keydown", (e) => {
  handleInput(e.key);
});

function submitGuess(isRestoring = false) {
  const row = grid.children[currentAttempt];
  const targetLetters = SECRET_WORD.split("");
  const guessLetters = currentGuess.split("");
  const result = Array(WORD_LENGTH).fill("absent");

  // Pass 1: Bien placées (Rouge)
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (guessLetters[i] === targetLetters[i]) {
      result[i] = "correct";
      targetLetters[i] = null;
    }
  }

  // Pass 2: Mal placées (Jaune)
  for (let i = 0; i < WORD_LENGTH; i++) {
    if (result[i] !== "correct") {
      const index = targetLetters.indexOf(guessLetters[i]);
      if (index !== -1) {
        result[i] = "present";
        targetLetters[index] = null;
      }
    }
  }

  // Application aux cases et clavier
  for (let i = 0; i < WORD_LENGTH; i++) {
    const cell = row.children[i];
    const letter = guessLetters[i];
    const status = result[i];

    cell.textContent = letter;

    if (!isRestoring) {
      setTimeout(() => {
        cell.classList.add("flip", status);
      }, i * 200);
    } else {
      cell.classList.add(status);
    }

    const currentState = keyStateMap[letter];
    if (status === "correct") {
      keyStateMap[letter] = "correct";
    } else if (status === "present" && currentState !== "correct") {
      keyStateMap[letter] = "present";
    } else if (status === "absent" && !currentState) {
      keyStateMap[letter] = "absent";
    }
  }

  const colorDelay = isRestoring ? 0 : WORD_LENGTH * 200;
  setTimeout(updateKeyboardColors, colorDelay);

  // Historique d'émojis
  const emojiMap = { correct: "🟥", present: "🟨", absent: "⬛" };
  const rowEmojis = result.map(type => emojiMap[type]).join("");
  guessesHistory.push(rowEmojis);

  // ==========================================
  // CONDITIONS DE FIN (VICTOIRE / DÉFAITE)
  // ==========================================
  if (currentGuess === SECRET_WORD) {
    gameOver = true;
    if (!isRestoring) {
      recordGameResult(true, currentAttempt + 1); // Victoire
    }

    setTimeout(() => {
      row.classList.add("win");
      if (!isRestoring) setMessage("Gagné ! 🎉");
      showShareButton();
    }, colorDelay);

  } else if (currentAttempt === MAX_ATTEMPTS - 1) {
    gameOver = true;
    if (!isRestoring) {
      recordGameResult(false, MAX_ATTEMPTS); // Défaite
    }

    setTimeout(() => {
      if (!isRestoring) setMessage(`Perdu ! Le mot était : ${SECRET_WORD}`);
      showShareButton();
    }, colorDelay);

  } else {
    currentAttempt++;
    currentGuess = "";
  }

  if (!isRestoring) {
    saveGameState();
  }
}

function setMessage(msg) {
  if (messageEl) messageEl.textContent = msg;
}

// ==========================================
// 7. PARTAGE DE SCORE
// ==========================================
function generateShareText() {
  const { dayNumber } = getDayInfo();
  const stats = getStats();
  const score = (currentGuess === SECRET_WORD) ? guessesHistory.length : "X";
  
  let text = `Mutos n°${dayNumber} ${score}/${MAX_ATTEMPTS} 📅 Série : ${stats.currentStreak} j\n\n`;
  text += guessesHistory.join("\n");
  text += `\n\nJouer : ${window.location.href}`;
  
  return text;
}

function showShareButton() {
  if (!shareBtn) return;
  shareBtn.style.display = "inline-block";
  
  shareBtn.onclick = async () => {
    const textToCopy = generateShareText();
    
    if (navigator.share) {
      try {
        await navigator.share({ text: textToCopy });
      } catch (err) {
        // Annulé par l'utilisateur
      }
    } else if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(textToCopy).then(() => {
        setMessage("Score copié dans le presse-papier ! 📋");
      }).catch(() => {
        fallbackCopyTextToClipboard(textToCopy);
      });
    } else {
      fallbackCopyTextToClipboard(textToCopy);
    }
  };
}

function fallbackCopyTextToClipboard(text) {
  const textArea = document.createElement("textarea");
  textArea.value = text;
  document.body.appendChild(textArea);
  textArea.select();
  try {
    document.execCommand("copy");
    setMessage("Score copié dans le presse-papier ! 📋");
  } catch (err) {
    setMessage("Erreur lors de la copie du score.");
  }
  document.body.removeChild(textArea);
}

// ==========================================
// 8. INITIALISATION DES MODALES ET DÉMARRAGE
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  // RÈGLES
  const rulesBtn = document.getElementById("rules-btn");
  const rulesModal = document.getElementById("rules-modal");
  const closeRules = document.getElementById("close-rules");

  if (rulesBtn && rulesModal && closeRules) {
    rulesBtn.addEventListener("click", () => rulesModal.classList.add("active"));
    closeRules.addEventListener("click", () => rulesModal.classList.remove("active"));
    window.addEventListener("click", (e) => {
      if (e.target === rulesModal) rulesModal.classList.remove("active");
    });
  }

  // STATISTIQUES
  const statsBtn = document.getElementById("stats-btn");
  const statsModal = document.getElementById("stats-modal");
  closeStats = document.getElementById("close-stats");

  if (statsBtn && statsModal && closeStats) {
    statsBtn.addEventListener("click", () => {
      updateStatsDisplay();
      statsModal.classList.add("active");
    });

    closeStats.addEventListener("click", () => statsModal.classList.remove("active"));
    window.addEventListener("click", (e) => {
      if (e.target === statsModal) statsModal.classList.remove("active");
    });
  }
});

// Lancement du jeu
setupDailyGame();
setInterval(setupDailyGame, 60000);
