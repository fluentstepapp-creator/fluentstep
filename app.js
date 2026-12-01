/* FluentStep PWA — app.js */

const VOCAB_DATA = [
  {
    word: "Articulate",
    phonetic: "/ɑːˈtɪkjʊlət/ • Adjective",
    meaning: "Able to express ideas clearly and effectively in speech or writing.",
    example: "She gave an articulate presentation during the client meeting.",
    tip: "Use this when describing clear, confident communication."
  },
  {
    word: "Concise",
    phonetic: "/kənˈsaɪs/ • Adjective",
    meaning: "Giving a lot of information clearly and in a few words.",
    example: "Keep your message concise so everyone can read it easily.",
    tip: "Great for short emails, notes, and polite replies."
  },
  {
    word: "Elaborate",
    phonetic: "/ɪˈlæbərət/ • Verb",
    meaning: "To explain something in more detail.",
    example: "Could you please elaborate on how that worked?",
    tip: "A polite way to ask for more details."
  },
  {
    word: "Consistent",
    phonetic: "/kənˈsɪstənt/ • Adjective",
    meaning: "Doing something steadily in the same helpful way over time.",
    example: "Consistent daily practice builds steady English confidence.",
    tip: "A little practice every day beats cramming once a week."
  },
  {
    word: "Grateful",
    phonetic: "/ˈɡreɪtfəl/ • Adjective",
    meaning: "Feeling or showing appreciation for something helpful.",
    example: "I am grateful for your time and support today.",
    tip: "A warm, natural phrase for thanking colleagues or friends."
  },
  {
    word: "Confident",
    phonetic: "/ˈkɒnfɪdənt/ • Adjective",
    meaning: "Feeling sure of yourself and your abilities.",
    example: "She felt confident speaking English during the interview.",
    tip: "Practice aloud slowly to build confidence."
  }
];

const GRAMMAR_DATA = [
  // --- PRESENT TENSES (4) ---
  {
    category: "tense",
    badge: "Present Tense • Simple",
    title: "Simple Present Tense",
    hindiCue: "पहचान: ता है, ती है, ते हैं (आदत, रोज़मर्रा के काम या पक्की बात)",
    formula: "Subject + Base Verb (v1 / v1 + s/es for He, She, It, singular)",
    rule: "Use for daily habits, routines, general truths, and permanent situations.",
    example: "She practices speaking English every morning.",
    exampleHi: "वह हर सुबह अंग्रेज़ी बोलने का अभ्यास करती है।"
  },
  {
    category: "tense",
    badge: "Present Tense • Continuous",
    title: "Present Continuous Tense",
    hindiCue: "पहचान: रहा है, रही है, रहे हैं (अभी चल रहा काम)",
    formula: "Subject + am / is / are + Verb-ing",
    rule: "Use for actions happening right now at the moment of speaking or temporary current actions.",
    example: "I am learning new English words right now.",
    exampleHi: "मैं अभी नए अंग्रेज़ी शब्द सीख रहा/रही हूँ।"
  },
  {
    category: "tense",
    badge: "Present Tense • Perfect",
    title: "Present Perfect Tense",
    hindiCue: "पहचान: चुका है, चुकी है, लिया है, दिया है (हाल ही में पूरा हुआ काम)",
    formula: "Subject + has / have + Past Participle (v3)",
    rule: "Use when a past action has a clear result or connection to the present, without a finished past time.",
    example: "We have completed today's grammar lesson.",
    exampleHi: "हमने आज का व्याकरण पाठ पूरा कर लिया है।"
  },
  {
    category: "tense",
    badge: "Present Tense • Perfect Continuous",
    title: "Present Perfect Continuous Tense",
    hindiCue: "पहचान: से रहा है, से रही है + समय (since / for)",
    formula: "Subject + has been / have been + Verb-ing + since / for + time",
    rule: "Use for an action that started in the past and is still continuing up to now.",
    example: "He has been practicing pronunciation for two weeks.",
    exampleHi: "वह दो हफ़्तों से उच्चारण का अभ्यास कर रहा है।"
  },

  // --- PAST TENSES (4) ---
  {
    category: "tense",
    badge: "Past Tense • Simple",
    title: "Simple Past Tense",
    hindiCue: "पहचान: या, ये, यी, था, थे, थी (बीते हुए समय में पूरा काम)",
    formula: "Subject + Past Verb (v2) | Negative/Question: did + v1",
    rule: "Use for completed actions at a specific or finished time in the past.",
    example: "They attended the workshop yesterday.",
    exampleHi: "वे कल कार्यशाला में शामिल हुए।"
  },
  {
    category: "tense",
    badge: "Past Tense • Continuous",
    title: "Past Continuous Tense",
    hindiCue: "पहचान: रहा था, रही थी, रहे थे (बीते समय में जारी काम)",
    formula: "Subject + was / were + Verb-ing",
    rule: "Use for an ongoing action in the past, often interrupted by another event.",
    example: "I was reading when you called me.",
    exampleHi: "जब आपने मुझे फ़ोन किया, तब मैं पढ़ रहा/रही था/थी।"
  },
  {
    category: "tense",
    badge: "Past Tense • Perfect",
    title: "Past Perfect Tense",
    hindiCue: "पहचान: चुका था, चुकी थी, लिया था (दो बीते कामों में पहले पूरा हुआ काम)",
    formula: "Subject + had + Past Participle (v3)",
    rule: "Use to show which of two past actions happened first.",
    example: "The meeting had started before we arrived.",
    exampleHi: "हमारे पहुँचने से पहले मीटिंग शुरू हो चुकी थी।"
  },
  {
    category: "tense",
    badge: "Past Tense • Perfect Continuous",
    title: "Past Perfect Continuous Tense",
    hindiCue: "पहचान: से रहा था, से रही थी + समय (बीते समय तक जारी काम)",
    formula: "Subject + had been + Verb-ing + since / for + time",
    rule: "Use for a continuous past action that went on for a duration before another past point.",
    example: "She had been working on the report for three hours.",
    exampleHi: "वह तीन घंटे से रिपोर्ट पर काम कर रही थी।"
  },

  // --- FUTURE TENSES (4) ---
  {
    category: "tense",
    badge: "Future Tense • Simple",
    title: "Simple Future Tense",
    hindiCue: "पहचान: गा, गे, गी (भविष्य का निर्णय, वादा या अनुमान)",
    formula: "Subject + will + Base Verb (v1)",
    rule: "Use for future decisions made at the moment, promises, predictions, or offers.",
    example: "I will share the notes with you tonight.",
    exampleHi: "मैं आज रात आपको नोट्स भेज दूँगा/दूँगी।"
  },
  {
    category: "tense",
    badge: "Future Tense • Continuous",
    title: "Future Continuous Tense",
    hindiCue: "पहचान: रहा होगा, रही होगी, रहे होंगे (भविष्य के किसी समय जारी काम)",
    formula: "Subject + will be + Verb-ing",
    rule: "Use for an action that will be in progress at a specific time in the future.",
    example: "At 10 AM tomorrow, we will be traveling.",
    exampleHi: "कल सुबह 10 बजे हम यात्रा कर रहे होंगे।"
  },
  {
    category: "tense",
    badge: "Future Tense • Perfect",
    title: "Future Perfect Tense",
    hindiCue: "पहचान: चुका होगा, चुकी होगी (भविष्य की किसी समय-सीमा तक पूरा काम)",
    formula: "Subject + will have + Past Participle (v3)",
    rule: "Use for an action that will be finished before a specific time or event in the future.",
    example: "By Friday, she will have finished the course.",
    exampleHi: "शुक्रवार तक वह कोर्स पूरा कर चुकी होगी।"
  },
  {
    category: "tense",
    badge: "Future Tense • Perfect Continuous",
    title: "Future Perfect Continuous Tense",
    hindiCue: "पहचान: से रहा होगा + समय (भविष्य में किसी अवधि तक चलता हुआ काम)",
    formula: "Subject + will have been + Verb-ing + for / by",
    rule: "Use to emphasize how long an action will have been continuing up to a future point.",
    example: "By next month, I will have been studying here for a year.",
    exampleHi: "अगले महीने तक मुझे यहाँ पढ़ते हुए एक साल हो चुका होगा।"
  },

  // --- CORE GRAMMAR RULES (4) ---
  {
    category: "grammar",
    badge: "Grammar Rule • Articles",
    title: "Articles: A, An, and The",
    hindiCue: "नियम: ध्वनि (Sound) देखें, केवल पहला अक्षर नहीं",
    formula: "a (consonant sound) • an (vowel sound: अ, आ, इ, ई, उ, ऊ, ए, ऐ, ओ, औ) • the (specific)",
    rule: "Use 'a' or 'an' for singular countable things mentioned generally; use 'the' for specific or unique items.",
    example: "I need an honest answer and the final file.",
    exampleHi: "मुझे एक ईमानदार जवाब और अंतिम फ़ाइल चाहिए।"
  },
  {
    category: "grammar",
    badge: "Grammar Rule • Subject-Verb",
    title: "Subject–Verb Agreement",
    hindiCue: "नियम: एकवचन कर्ता = एकवचन क्रिया, बहुवचन कर्ता = बहुवचन क्रिया",
    formula: "Singular subject + singular verb (is / was / has / goes) • Plural + plural (are / were / have / go)",
    rule: "The verb must match the true subject—watch out for phrases between the subject and verb.",
    example: "The list of daily tasks is on my desk.",
    exampleHi: "रोज़ के कामों की सूची मेरी डेस्क पर है।"
  },
  {
    category: "grammar",
    badge: "Grammar Rule • Prepositions",
    title: "Time Prepositions: In, On, At",
    hindiCue: "नियम: बड़े समय के लिए In, दिन/तारीख के लिए On, सटीक समय के लिए At",
    formula: "in (months, years, seasons, mornings) • on (days, dates) • at (exact clock time, night)",
    rule: "Choose 'in' for broader periods, 'on' for specific days/dates, and 'at' for exact points in time.",
    example: "We meet at 9:30 AM on Monday in December.",
    exampleHi: "हम दिसंबर में सोमवार को सुबह 9:30 बजे मिलते हैं।"
  },
  {
    category: "grammar",
    badge: "Grammar Rule • Polite Requests",
    title: "Polite Requests & Questions",
    hindiCue: "नियम: Could / Would / May से वाक्य अधिक विनम्र बनता है",
    formula: "Could you + base verb...? • Would you mind + Verb-ing...?",
    rule: "Use 'Could you...' or 'Would you mind...' in workplace and everyday English to sound polite and natural.",
    example: "Could you please repeat that slowly?",
    exampleHi: "क्या आप कृपया इसे धीरे से दोहरा सकते हैं?"
  }
];

const JUMBLE_WORDS = [
  { word: "ARTICULATE", hint: "Clear & well-spoken" },
  { word: "CONCISE", hint: "Short, clear & to the point" },
  { word: "ELABORATE", hint: "Explain in more detail" },
  { word: "CONSISTENT", hint: "Steady over time" },
  { word: "GRATEFUL", hint: "Thankful and appreciative" },
  { word: "CONFIDENT", hint: "Feeling sure of yourself" }
];

const MISSING_QUESTIONS = [
  {
    sentence: "She gave an ______ presentation during the client meeting.",
    options: ["articulate", "fragile", "reluctant"],
    answer: "articulate"
  },
  {
    sentence: "Please keep your email ______ so it is easy to read.",
    options: ["concise", "noisy", "heavy"],
    answer: "concise"
  },
  {
    sentence: "Could you ______ on how this feature works?",
    options: ["elaborate", "cancel", "borrow"],
    answer: "elaborate"
  },
  {
    sentence: "______ daily practice helps you remember new English words.",
    options: ["Consistent", "Careless", "Rare"],
    answer: "Consistent"
  }
];

const SPEAK_PHRASES = [
  "Could you please share an update on the project?",
  "I would like to explain this idea clearly.",
  "Thank you for your time and helpful feedback today.",
  "Let us review the key points together."
];

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "Hindi (हिन्दी)" },
  { code: "es", label: "Spanish (Español)" },
  { code: "fr", label: "French (Français)" },
  { code: "de", label: "German (Deutsch)" },
  { code: "ar", label: "Arabic (العربية)" },
  { code: "ta", label: "Tamil (தமிழ்)" },
  { code: "te", label: "Telugu (తెలుగు)" },
  { code: "bn", label: "Bengali (বাংলা)" },
  { code: "mr", label: "Marathi (मराठी)" },
  { code: "pa", label: "Punjabi (ਪੰਜਾਬੀ)" }
];

const STARTER_PHRASES = {
  "en|hi": {
    "hello": "नमस्ते",
    "hi": "नमस्ते",
    "thank you": "धन्यवाद",
    "thanks": "धन्यवाद",
    "good morning": "सुप्रभात",
    "good evening": "शुभ संध्या",
    "how are you": "आप कैसे हैं?",
    "my": "मेरा / मेरी",
    "coming": "आ रहा हूँ / आ रही हूँ",
    "i am coming": "मैं आ रहा हूँ / मैं आ रही हूँ",
    "public": "सार्वजनिक",
    "manage": "प्रबंधित करना",
    "go": "जाना",
    "come": "आना",
    "help": "मदद",
    "work": "काम",
    "time": "समय",
    "today": "आज",
    "please": "कृपया",
    "sorry": "क्षमा करें",
    "yes": "हाँ",
    "no": "नहीं"
  },
  "hi|en": {
    "नमस्ते": "Hello",
    "धन्यवाद": "Thank you",
    "सुप्रभात": "Good morning",
    "शुभ संध्या": "Good evening",
    "आप कैसे हैं": "How are you?",
    "आप कैसे हैं?": "How are you?",
    "मेरा": "My",
    "मेरी": "My",
    "आ रहा हूँ": "Coming",
    "आ रही हूँ": "Coming",
    "मैं आ रहा हूँ": "I am coming",
    "मैं आ रही हूँ": "I am coming",
    "मैं काम कर रहा हूँ": "I am working",
    "मैं काम कर रही हूँ": "I am working",
    "मैं काम कर रही हूं": "I am working",
    "सार्वजनिक": "Public",
    "प्रबंधित करना": "Manage",
    "जाना": "Go",
    "आना": "Come",
    "मदद": "Help",
    "काम": "Work",
    "समय": "Time",
    "आज": "Today",
    "कृपया": "Please",
    "हाँ": "Yes",
    "नहीं": "No"
  }
};

const STORAGE_KEY = "fluentstep_state_v1";

let state = {
  vocabIndex: 0,
  jumbleIndex: 0,
  missingIndex: 0,
  speakIndex: 0,
  gamePoints: 0,
  gamesSolved: 0,
  phrasesSpoken: 0,
  streakCount: 1,
  exploredWords: [0]
};

let grammarIndex = 0;
let grammarFilter = "all";
let selectedJumbleTiles = [];
let latestTranslationText = "";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    state = {
      ...state,
      ...parsed,
      exploredWords: Array.isArray(parsed.exploredWords) && parsed.exploredWords.length
        ? parsed.exploredWords
        : [0]
    };
  } catch (_) {
    // Ignore storage errors
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {
    // Ignore storage quota or privacy-mode errors
  }
}

function speakText(text, lang = "en-US") {
  if (!text || typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  } catch (_) {
    // Ignore speech errors
  }
}

function updateStatsUI() {
  const streakEl = document.getElementById("streakCount");
  const statStreakEl = document.getElementById("statStreak");
  const statWordsEl = document.getElementById("statWords");
  const statGamesEl = document.getElementById("statGames");
  const statSpokenEl = document.getElementById("statSpoken");
  const gamePointsEl = document.getElementById("gamePoints");

  if (streakEl) streakEl.textContent = String(state.streakCount);
  if (statStreakEl) statStreakEl.textContent = String(state.streakCount);
  if (statWordsEl) statWordsEl.textContent = String(state.exploredWords.length);
  if (statGamesEl) statGamesEl.textContent = String(state.gamesSolved);
  if (statSpokenEl) statSpokenEl.textContent = String(state.phrasesSpoken);
  if (gamePointsEl) gamePointsEl.textContent = String(state.gamePoints);
}

function renderVocab() {
  const item = VOCAB_DATA[state.vocabIndex] || VOCAB_DATA[0];
  if (!state.exploredWords.includes(state.vocabIndex)) {
    state.exploredWords.push(state.vocabIndex);
  }

  const progressEl = document.getElementById("wordProgress");
  const titleEl = document.getElementById("wordTitle");
  const phoneticEl = document.getElementById("wordPhonetic");
  const meaningEl = document.getElementById("wordMeaning");
  const exampleEl = document.getElementById("wordExample");
  const tipEl = document.getElementById("wordTip");

  if (progressEl) progressEl.textContent = `${state.vocabIndex + 1} / ${VOCAB_DATA.length}`;
  if (titleEl) titleEl.textContent = item.word;
  if (phoneticEl) phoneticEl.textContent = item.phonetic;
  if (meaningEl) meaningEl.textContent = item.meaning;
  if (exampleEl) exampleEl.textContent = `"${item.example}"`;
  if (tipEl) tipEl.textContent = item.tip;

  saveState();
  updateStatsUI();
}

function getFilteredGrammar() {
  if (grammarFilter === "all") return GRAMMAR_DATA;
  return GRAMMAR_DATA.filter((item) => item.category === grammarFilter);
}

function renderGrammar() {
  const list = getFilteredGrammar();
  if (!list.length) return;
  grammarIndex = grammarIndex % list.length;
  const item = list[grammarIndex];

  const badgeEl = document.getElementById("grammarCategoryBadge");
  const progEl = document.getElementById("grammarProgress");
  const titleEl = document.getElementById("grammarTitle");
  const hindiEl = document.getElementById("grammarHindiCue");
  const formulaEl = document.getElementById("grammarFormula");
  const ruleEl = document.getElementById("grammarRule");
  const exEl = document.getElementById("grammarExample");
  const exHiEl = document.getElementById("grammarExampleHi");

  if (badgeEl) badgeEl.textContent = item.badge;
  if (progEl) progEl.textContent = `${grammarIndex + 1} / ${list.length}`;
  if (titleEl) titleEl.textContent = item.title;
  if (hindiEl) hindiEl.textContent = item.hindiCue;
  if (formulaEl) formulaEl.textContent = item.formula;
  if (ruleEl) ruleEl.textContent = item.rule;
  if (exEl) exEl.textContent = `"${item.example}"`;
  if (exHiEl) exHiEl.textContent = item.exampleHi;
}

function setupLearnModes() {
  const buttons = document.querySelectorAll("[data-learn-mode]");
  const vocabPanel = document.getElementById("learn-vocab");
  const grammarPanel = document.getElementById("learn-grammar");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.learnMode;
      buttons.forEach((b) => b.classList.toggle("active", b === btn));
      if (vocabPanel) vocabPanel.style.display = mode === "vocab" ? "" : "none";
      if (grammarPanel) grammarPanel.style.display = mode === "grammar" ? "" : "none";
      if (mode === "grammar") renderGrammar();
    });
  });
}

function setupGrammarFilters() {
  const chips = document.querySelectorAll("[data-grammar-filter]");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      grammarFilter = chip.dataset.grammarFilter || "all";
      grammarIndex = 0;
      chips.forEach((c) => c.classList.toggle("active", c === chip));
      renderGrammar();
    });
  });
}

function scrambleWord(word) {
  const letters = word.split("");
  for (let i = letters.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [letters[i], letters[j]] = [letters[j], letters[i]];
  }
  if (letters.join("") === word && letters.length > 1) {
    [letters[0], letters[1]] = [letters[1], letters[0]];
  }
  return letters;
}

function renderJumbleGame() {
  const item = JUMBLE_WORDS[state.jumbleIndex % JUMBLE_WORDS.length];
  const hintEl = document.getElementById("jumbleHintLabel");
  const slotsEl = document.getElementById("jumbleAnswerSlots");
  const tilesEl = document.getElementById("jumbleTiles");
  const feedbackEl = document.getElementById("jumbleFeedback");

  if (!item || !slotsEl || !tilesEl) return;

  selectedJumbleTiles = [];
  if (hintEl) hintEl.textContent = `Hint: ${item.hint}`;
  if (feedbackEl) feedbackEl.textContent = "";

  slotsEl.textContent = "";
  for (let i = 0; i < item.word.length; i++) {
    const slot = document.createElement("span");
    slot.className = "letter-slot";
    slotsEl.appendChild(slot);
  }

  tilesEl.textContent = "";
  scrambleWord(item.word).forEach((letter) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "letter-tile";
    btn.textContent = letter;
    btn.addEventListener("click", () => {
      if (btn.disabled || selectedJumbleTiles.length >= item.word.length) return;
      btn.disabled = true;
      btn.classList.add("used");
      selectedJumbleTiles.push({ letter, btn });
      refreshJumbleSlots(item.word);
    });
    tilesEl.appendChild(btn);
  });
}

function refreshJumbleSlots(targetWord) {
  const slotsEl = document.getElementById("jumbleAnswerSlots");
  const feedbackEl = document.getElementById("jumbleFeedback");
  if (!slotsEl) return;

  const slots = slotsEl.querySelectorAll(".letter-slot");
  slots.forEach((slot, i) => {
    slot.textContent = selectedJumbleTiles[i] ? selectedJumbleTiles[i].letter : "";
  });

  if (selectedJumbleTiles.length === targetWord.length) {
    const guess = selectedJumbleTiles.map((entry) => entry.letter).join("");
    if (guess === targetWord) {
      state.gamePoints += 10;
      state.gamesSolved += 1;
      saveState();
      updateStatsUI();
      if (feedbackEl) {
        feedbackEl.textContent = `✓ Well done! You spelled ${targetWord}. (+10 pts)`;
      }
    } else if (feedbackEl) {
      feedbackEl.textContent = "Not quite — tap Clear to try again.";
    }
  }
}

function clearJumbleGame() {
  const item = JUMBLE_WORDS[state.jumbleIndex % JUMBLE_WORDS.length];
  const tilesEl = document.getElementById("jumbleTiles");
  const feedbackEl = document.getElementById("jumbleFeedback");

  selectedJumbleTiles = [];
  if (tilesEl) {
    tilesEl.querySelectorAll("button").forEach((btn) => {
      btn.disabled = false;
      btn.classList.remove("used");
    });
  }
  if (feedbackEl) feedbackEl.textContent = "";
  if (item) refreshJumbleSlots(item.word);
}

function renderMissingGame() {
  const item = MISSING_QUESTIONS[state.missingIndex % MISSING_QUESTIONS.length];
  const sentenceEl = document.getElementById("missingSentence");
  const optionsEl = document.getElementById("missingOptions");
  const feedbackEl = document.getElementById("missingFeedback");

  if (!item || !sentenceEl || !optionsEl) return;

  sentenceEl.textContent = item.sentence;
  if (feedbackEl) feedbackEl.textContent = "";
  optionsEl.textContent = "";

  item.options.forEach((option) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = option;
    btn.addEventListener("click", () => {
      if (option === item.answer) {
        state.gamePoints += 10;
        state.gamesSolved += 1;
        saveState();
        updateStatsUI();
        if (feedbackEl) {
          feedbackEl.textContent = `✓ Correct! "${item.answer}" completes the sentence. (+10 pts)`;
        }
      } else if (feedbackEl) {
        feedbackEl.textContent = "Try another choice.";
      }
    });
    optionsEl.appendChild(btn);
  });
}

function populateLanguages() {
  const srcSelect = document.getElementById("sourceLang");
  const tgtSelect = document.getElementById("targetLang");
  if (!srcSelect || !tgtSelect) return;

  srcSelect.textContent = "";
  tgtSelect.textContent = "";

  LANGUAGES.forEach((lang) => {
    const srcOpt = document.createElement("option");
    srcOpt.value = lang.code;
    srcOpt.textContent = lang.label;
    srcSelect.appendChild(srcOpt);

    const tgtOpt = document.createElement("option");
    tgtOpt.value = lang.code;
    tgtOpt.textContent = lang.label;
    tgtSelect.appendChild(tgtOpt);
  });

  srcSelect.value = "en";
  tgtSelect.value = "hi";
  syncPresetButtons();
}

function syncPresetButtons() {
  const srcSelect = document.getElementById("sourceLang");
  const tgtSelect = document.getElementById("targetLang");
  const enHiBtn = document.getElementById("presetEnHi");
  const hiEnBtn = document.getElementById("presetHiEn");
  if (!srcSelect || !tgtSelect) return;

  if (enHiBtn) {
    enHiBtn.classList.toggle("active", srcSelect.value === "en" && tgtSelect.value === "hi");
  }
  if (hiEnBtn) {
    hiEnBtn.classList.toggle("active", srcSelect.value === "hi" && tgtSelect.value === "en");
  }
}

function getStarterFallback(text, src, tgt) {
  const map = STARTER_PHRASES[`${src}|${tgt}`];
  if (!map) return "";
  return map[text.trim().toLowerCase()] || "";
}

function cleanTranslatedOutput(translated, from, to) {
  let result = String(translated || "").trim();
  if (!result) return "";

  if (from === "hi" && to === "en") {
    result = result.replace(/\b(rahi|raha|rahe|hoon|hai|hain)\b$/i, "").trim();
    if (/^i am /i.test(result)) {
      result = "I am " + result.slice(5);
    } else if (result.length > 1) {
      result = result.charAt(0).toUpperCase() + result.slice(1);
    }
  }

  return result;
}

function pickBestMyMemoryTranslation(apiData, text) {
  const isSingleWord = !/\s+/.test(text.trim());
  const matches = Array.isArray(apiData?.matches) ? apiData.matches : [];

  if (isSingleWord && matches.length) {
    const mtMatch = matches.find(
      (m) =>
        m &&
        (m["created-by"] === "MT" || m.created_by === "MT") &&
        typeof m.translation === "string" &&
        m.translation.trim()
    );
    if (mtMatch) {
      return String(mtMatch.translation).trim();
    }
  }

  const primary = apiData?.responseData?.translatedText;
  if (primary && (!apiData?.responseStatus || Number(apiData.responseStatus) === 200)) {
    return String(primary).trim();
  }

  return "";
}

async function translateText() {
  const inputEl = document.getElementById("translateInput");
  const srcEl = document.getElementById("sourceLang");
  const tgtEl = document.getElementById("targetLang");
  const outEl = document.getElementById("translateOutput");
  const statusEl = document.getElementById("translateStatus");

  const text = (inputEl?.value || "").trim();
  const from = (srcEl?.value || "en").trim().toLowerCase();
  const to = (tgtEl?.value || "hi").trim().toLowerCase();

  if (!text) {
    latestTranslationText = "";
    if (outEl) outEl.textContent = "Your translation will appear here.";
    if (statusEl) statusEl.textContent = "Enter a word or phrase first.";
    return;
  }

  if (text.length > 500) {
    if (statusEl) statusEl.textContent = "Please keep text under 500 characters.";
    return;
  }

  if (from === to) {
    latestTranslationText = text;
    if (outEl) outEl.textContent = text;
    if (statusEl) statusEl.textContent = "Source and target languages are the same.";
    return;
  }

  if (statusEl) statusEl.textContent = "Translating...";

  try {
    let translated = getStarterFallback(text, from, to);

    if (!translated) {
      try {
        const fnUrl = `/.netlify/functions/translate?q=${encodeURIComponent(text)}&from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`;
        const fnRes = await fetch(fnUrl);
        if (fnRes.ok) {
          const fnData = await fnRes.json();
          if (fnData?.translatedText) {
            translated = String(fnData.translatedText);
          }
        }
      } catch (_) {
        // Fall through to direct API if serverless function is unavailable
      }
    }

    if (!translated) {
      const apiUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${encodeURIComponent(from)}|${encodeURIComponent(to)}`;
      const apiRes = await fetch(apiUrl);
      if (apiRes.ok) {
        const apiData = await apiRes.json();
        translated = pickBestMyMemoryTranslation(apiData, text);
      }
    }

    translated = cleanTranslatedOutput(translated, from, to);

    if (translated) {
      latestTranslationText = translated;
      if (outEl) outEl.textContent = translated;
      if (statusEl) statusEl.textContent = "Translation complete.";
      return;
    }

    throw new Error("No translation returned");
  } catch (_) {
    latestTranslationText = "";
    if (outEl) outEl.textContent = "Full live translation is not connected yet.";
    if (statusEl) {
      statusEl.textContent = "Check your internet connection and try again.";
    }
  }
}

function renderSpeakPhrase() {
  const targetEl = document.getElementById("speakTarget");
  const phrase = SPEAK_PHRASES[state.speakIndex % SPEAK_PHRASES.length] || SPEAK_PHRASES[0];
  if (targetEl && phrase) {
    targetEl.textContent = `"${phrase}"`;
  }
}

function startSpeechRecognition() {
  const targetEl = document.getElementById("speakTarget");
  const outputEl = document.getElementById("spokenOutput");
  const scoreEl = document.getElementById("speakScoreText");

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    state.phrasesSpoken += 1;
    saveState();
    updateStatsUI();
    if (outputEl) outputEl.textContent = "Voice recognition is not supported on this browser.";
    if (scoreEl) scoreEl.textContent = "Use 🔊 Listen to hear the sentence and practice aloud.";
    return;
  }

  const recognition = new SpeechRecognition();
  recognition.lang = "en-US";
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  if (outputEl) outputEl.textContent = "Listening... speak clearly now.";
  if (scoreEl) scoreEl.textContent = "";

  recognition.onresult = (event) => {
    const heard = event.results?.[0]?.[0]?.transcript || "";
    state.phrasesSpoken += 1;
    saveState();
    updateStatsUI();

    if (outputEl) outputEl.textContent = heard || "Could not hear speech clearly.";
    const targetClean = (targetEl ? targetEl.textContent : "")
      .replace(/^"|"$/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, "");
    const heardClean = heard.toLowerCase().replace(/[^a-z0-9\s]/g, "");

    if (scoreEl) {
      scoreEl.textContent = targetClean && heardClean.includes(targetClean.split(" ").slice(0, 3).join(" "))
        ? "Great clarity! Keep practicing at a steady pace."
        : "Good attempt! Try reading again slowly and clearly.";
    }
  };

  recognition.onerror = () => {
    if (outputEl) outputEl.textContent = "Could not capture audio. Please check microphone permission.";
  };

  try {
    recognition.start();
  } catch (_) {
    if (outputEl) outputEl.textContent = "Microphone is busy or unavailable.";
  }
}

function setupNavigation() {
  const navItems = document.querySelectorAll(".nav-item[data-tab]");
  const panels = document.querySelectorAll(".tab-panel");

  navItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.tab;
      navItems.forEach((item) => item.classList.toggle("active", item === btn));
      panels.forEach((panel) => panel.classList.toggle("active", panel.id === targetId));
    });
  });
}

function setupGameModes() {
  const modeBtns = document.querySelectorAll(".mode-btn[data-game]");
  const jumbleBox = document.getElementById("game-jumble");
  const missingBox = document.getElementById("game-missing");

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.game;
      modeBtns.forEach((b) => b.classList.toggle("active", b === btn));
      if (jumbleBox) jumbleBox.classList.toggle("active", mode === "jumble");
      if (missingBox) missingBox.classList.toggle("active", mode === "missing");
    });
  });
}

function bindEvents() {
  document.getElementById("prevWordBtn")?.addEventListener("click", () => {
    state.vocabIndex = (state.vocabIndex - 1 + VOCAB_DATA.length) % VOCAB_DATA.length;
    renderVocab();
  });

  document.getElementById("nextWordBtn")?.addEventListener("click", () => {
    state.vocabIndex = (state.vocabIndex + 1) % VOCAB_DATA.length;
    renderVocab();
  });

  document.getElementById("speakWordBtn")?.addEventListener("click", () => {
    const item = VOCAB_DATA[state.vocabIndex];
    if (item) speakText(item.word, "en-US");
  });

  document.getElementById("speakExampleBtn")?.addEventListener("click", () => {
    const item = VOCAB_DATA[state.vocabIndex];
    if (item) speakText(item.example, "en-US");
  });

  document.getElementById("prevGrammarBtn")?.addEventListener("click", () => {
    const list = getFilteredGrammar();
    if (!list.length) return;
    grammarIndex = (grammarIndex - 1 + list.length) % list.length;
    renderGrammar();
  });

  document.getElementById("nextGrammarBtn")?.addEventListener("click", () => {
    const list = getFilteredGrammar();
    if (!list.length) return;
    grammarIndex = (grammarIndex + 1) % list.length;
    renderGrammar();
  });

  document.getElementById("speakGrammarBtn")?.addEventListener("click", () => {
    const list = getFilteredGrammar();
    const item = list[grammarIndex % list.length];
    if (item) speakText(item.example, "en-US");
  });

  document.getElementById("jumbleHearBtn")?.addEventListener("click", () => {
    const item = JUMBLE_WORDS[state.jumbleIndex % JUMBLE_WORDS.length];
    if (item) speakText(item.word, "en-US");
  });

  document.getElementById("clearJumbleBtn")?.addEventListener("click", clearJumbleGame);

  document.getElementById("nextJumbleBtn")?.addEventListener("click", () => {
    state.jumbleIndex = (state.jumbleIndex + 1) % JUMBLE_WORDS.length;
    renderJumbleGame();
  });

  document.getElementById("nextMissingBtn")?.addEventListener("click", () => {
    state.missingIndex = (state.missingIndex + 1) % MISSING_QUESTIONS.length;
    renderMissingGame();
  });

  document.getElementById("presetEnHi")?.addEventListener("click", () => {
    const srcEl = document.getElementById("sourceLang");
    const tgtEl = document.getElementById("targetLang");
    if (srcEl && tgtEl) {
      srcEl.value = "en";
      tgtEl.value = "hi";
      syncPresetButtons();
    }
  });

  document.getElementById("presetHiEn")?.addEventListener("click", () => {
    const srcEl = document.getElementById("sourceLang");
    const tgtEl = document.getElementById("targetLang");
    if (srcEl && tgtEl) {
      srcEl.value = "hi";
      tgtEl.value = "en";
      syncPresetButtons();
    }
  });

  document.getElementById("swapLangBtn")?.addEventListener("click", () => {
    const srcEl = document.getElementById("sourceLang");
    const tgtEl = document.getElementById("targetLang");
    if (srcEl && tgtEl) {
      const temp = srcEl.value;
      srcEl.value = tgtEl.value;
      tgtEl.value = temp;
      syncPresetButtons();
    }
  });

  document.getElementById("sourceLang")?.addEventListener("change", syncPresetButtons);
  document.getElementById("targetLang")?.addEventListener("change", syncPresetButtons);
  document.getElementById("runTranslateBtn")?.addEventListener("click", translateText);

  document.getElementById("clearTranslateBtn")?.addEventListener("click", () => {
    const inputEl = document.getElementById("translateInput");
    const outputEl = document.getElementById("translateOutput");
    const statusEl = document.getElementById("translateStatus");
    latestTranslationText = "";
    if (inputEl) inputEl.value = "";
    if (outputEl) outputEl.textContent = "Your translation will appear here.";
    if (statusEl) statusEl.textContent = "";
  });

  document.getElementById("listenTranslationBtn")?.addEventListener("click", () => {
    if (!latestTranslationText) return;
    const tgt = document.getElementById("targetLang")?.value || "hi";
    speakText(latestTranslationText, tgt === "hi" ? "hi-IN" : "en-US");
  });

  document.getElementById("copyTranslationBtn")?.addEventListener("click", async () => {
    const statusEl = document.getElementById("translateStatus");
    if (!latestTranslationText) return;
    try {
      await navigator.clipboard.writeText(latestTranslationText);
      if (statusEl) statusEl.textContent = "Copied translation to clipboard.";
    } catch (_) {
      if (statusEl) statusEl.textContent = "Could not copy automatically.";
    }
  });

  document.getElementById("practiceTranslatedBtn")?.addEventListener("click", () => {
    const targetEl = document.getElementById("speakTarget");
    const speakNavBtn = document.querySelector('.nav-item[data-tab="tab-speak"]');
    const inputText = document.getElementById("translateInput")?.value.trim();
    const phrase = latestTranslationText || inputText;
    if (phrase && targetEl) {
      targetEl.textContent = `"${phrase}"`;
    }
    speakNavBtn?.click();
  });

  document.getElementById("listenTargetBtn")?.addEventListener("click", () => {
    const raw = document.getElementById("speakTarget")?.textContent || "";
    const cleaned = raw.replace(/^"|"$/g, "");
    if (cleaned) speakText(cleaned, "en-US");
  });

  document.getElementById("startMicBtn")?.addEventListener("click", startSpeechRecognition);

  document.getElementById("nextPhraseBtn")?.addEventListener("click", () => {
    state.speakIndex = (state.speakIndex + 1) % SPEAK_PHRASES.length;
    renderSpeakPhrase();
  });

  document.getElementById("resetProgressBtn")?.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    state = {
      vocabIndex: 0,
      jumbleIndex: 0,
      missingIndex: 0,
      speakIndex: 0,
      gamePoints: 0,
      gamesSolved: 0,
      phrasesSpoken: 0,
      streakCount: 1,
      exploredWords: [0]
    };
    grammarIndex = 0;
    grammarFilter = "all";
    saveState();
    renderVocab();
    renderGrammar();
    renderJumbleGame();
    renderMissingGame();
    renderSpeakPhrase();
    updateStatsUI();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadState();
  populateLanguages();
  setupNavigation();
  setupLearnModes();
  setupGrammarFilters();
  setupGameModes();
  bindEvents();
  renderVocab();
  renderGrammar();
  renderJumbleGame();
  renderMissingGame();
  renderSpeakPhrase();
  updateStatsUI();
});