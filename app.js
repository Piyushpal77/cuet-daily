(() => {
  const rawModules = window.CUET_MODULES || [];
  const STORAGE_KEY = "cuet_daily_prep_v1";

  const IMPORTANT_DAYS = {
    "12-06": {
      title: "Mahaparinirvan Diwas — Tribute to Bharat Ratna Dr. B.R. Ambedkar (6 December)",
      summary:
        "India observes Mahaparinirvan Diwas on 6 December to commemorate the death anniversary of Dr. Bhimrao Ramji Ambedkar, the chief architect of the Indian Constitution.",
      keyPoints: [
        "Dr. B.R. Ambedkar (14 April 1891 – 6 December 1956) served as Chairman of the Drafting Committee of the Constituent Assembly and independent India's first Law Minister.",
        "His memorial, Chaitya Bhoomi, is located at Dadar in Mumbai; he was posthumously awarded the Bharat Ratna in 1990.",
        "He famously called Article 32 (Right to Constitutional Remedies) the 'Heart and Soul of the Constitution'."
      ],
      examTip:
        "Remember all 3 key Ambedkar dates: 14 April (Jayanti), 26 November (Constitution Day), and 6 December (Mahaparinirvan Diwas)."
    },
    "12-07": {
      title: "Armed Forces Flag Day & International Civil Aviation Day (7 December)",
      summary:
        "India observes Armed Forces Flag Day on 7 December to honor soldiers, sailors, and airmen and raise welfare funds for veterans and martyrs' families, alongside International Civil Aviation Day (ICAO).",
      keyPoints: [
        "Armed Forces Flag Day has been observed annually in India since 1949 through the Kendriya Sainik Board under the Ministry of Defence.",
        "International Civil Aviation Day (7 Dec) marks the 1944 signing of the Chicago Convention that established ICAO (HQ: Montreal, Canada).",
        "India is one of the world's fastest-growing domestic aviation markets under the UDAN (Ude Desh ka Aam Naagrik) regional connectivity scheme."
      ],
      examTip:
        "ICAO (International Civil Aviation Organization) is headquartered in Montreal, Canada."
    },
    "12-09": {
      title: "International Anti-Corruption Day (9 December)",
      summary:
        "Observed globally by the United Nations to raise awareness against corruption and promote transparency under the UN Convention against Corruption (UNCAC).",
      keyPoints: [
        "The UN General Assembly adopted UNCAC in October 2003 and designated 9 December as International Anti-Corruption Day.",
        "In India, key anti-corruption institutions include the Central Vigilance Commission (CVC, est. 1964 on Santhanam Committee recommendation) and Lokpal (est. under Lokpal and Lokayuktas Act, 2013).",
        "Transparency International publishes the annual Corruption Perceptions Index (CPI)."
      ],
      examTip:
        "CVC was set up on the Santhanam Committee's recommendation (1964) and gained statutory status in 2003."
    },
    "12-10": {
      title: "Human Rights Day & Nasha Mukti Sankalp Diwas (10 December)",
      summary:
        "10 December commemorates the 1948 adoption of the Universal Declaration of Human Rights (UDHR) by the UNGA, and is also observed as India's monthly Nasha Mukti Sankalp Diwas.",
      keyPoints: [
        "The Universal Declaration of Human Rights (UDHR) was adopted on 10 December 1948 in Paris with 30 Articles.",
        "India's National Human Rights Commission (NHRC) is a statutory body established in 1993 under the Protection of Human Rights Act.",
        "The Nobel Peace Prize is traditionally awarded in Oslo, Norway on 10 December (Alfred Nobel's death anniversary)."
      ],
      examTip:
        "Remember: Nobel Prizes are awarded on 10 December every year (Peace Prize in Oslo; all others in Stockholm)."
    },
    "12-11": {
      title: "UNICEF Day & International Mountain Day (11 December)",
      summary:
        "11 December marks the founding of UNICEF (1946) for child welfare worldwide and UN International Mountain Day highlighting fragile mountain ecosystems.",
      keyPoints: [
        "UNICEF (United Nations Children's Fund) was created on 11 December 1946 and is headquartered in New York.",
        "Mountains cover ~27% of Earth's land surface and supply freshwater to over half of humanity.",
        "India's Himalayan states are supported under the National Mission for Sustaining the Himalayan Ecosystem (NMSHE)."
      ],
      examTip:
        "UNICEF HQ = New York; UNESCO HQ = Paris; UNEP HQ = Nairobi."
    },
    "12-14": {
      title: "National Energy Conservation Day (14 December)",
      summary:
        "Led by the Bureau of Energy Efficiency (BEE) under the Ministry of Power, 14 December promotes energy efficiency and India's clean-energy transition.",
      keyPoints: [
        "Observed annually since 1991; BEE was established in 2002 under the Energy Conservation Act, 2001.",
        "Star Labelling Programme (1 to 5 stars) by BEE helps consumers choose energy-efficient appliances.",
        "India targets 500 GW of non-fossil fuel power capacity by 2030 and Net Zero emissions by 2070."
      ],
      examTip:
        "BEE operates under the Ministry of Power (Energy Conservation Act, 2001)."
    },
    "12-16": {
      title: "Vijay Diwas — Commemorating India's 1971 War Victory (16 December)",
      summary:
        "India observes Vijay Diwas on 16 December to honor the Armed Forces' historic victory in the 1971 war that led to the liberation of Bangladesh.",
      keyPoints: [
        "On 16 December 1971, Lt. Gen. A.A.K. Niazi signed the Instrument of Surrender in Dhaka before Lt. Gen. Jagjit Singh Aurora.",
        "Around 93,000 Pakistani troops surrendered—the largest military surrender since World War II.",
        "Field Marshal Sam Manekshaw was the Chief of Army Staff during the 1971 war."
      ],
      examTip:
        "Don't confuse Vijay Diwas (16 Dec, 1971 war) with Kargil Vijay Diwas (26 July, 1999 war)."
    },
    "12-19": {
      title: "Goa Liberation Day — Operation Vijay 1961 (19 December)",
      summary:
        "19 December celebrates the liberation of Goa, Daman, and Diu from 451 years of Portuguese colonial rule in 1961.",
      keyPoints: [
        "The Indian Armed Forces launched Operation Vijay on 18–19 December 1961 to liberate Goa.",
        "Goa was initially a Union Territory before becoming India's 25th state on 30 May 1987 (56th Constitutional Amendment).",
        "Goa is India's smallest state by area and is home to the Uniform Civil Code (Portuguese Civil Code)."
      ],
      examTip:
        "Goa Liberation Day = 19 Dec (Operation Vijay, 1961); Goa Statehood Day = 30 May (1987)."
    },
    "12-22": {
      title: "National Mathematics Day — Birth Anniversary of Srinivasa Ramanujan (22 December)",
      summary:
        "India celebrates National Mathematics Day on 22 December to honor legendary mathematician Srinivasa Ramanujan (1887–1920).",
      keyPoints: [
        "Declared in 2012 on Ramanujan's 125th birth anniversary.",
        "1729 is famously known as the Hardy–Ramanujan number (smallest number expressible as the sum of two cubes in two different ways: 1³+12³ and 9³+10³).",
        "Ramanujan made groundbreaking contributions to infinite series, number theory, and continued fractions."
      ],
      examTip:
        "1729 = Hardy–Ramanujan number; National Mathematics Day = 22 December."
    },
    "12-23": {
      title: "Kisan Diwas (National Farmers' Day) — 23 December",
      summary:
        "Observed on the birth anniversary of India's 5th Prime Minister, Bharat Ratna Chaudhary Charan Singh, recognizing farmers' role in the economy.",
      keyPoints: [
        "Chaudhary Charan Singh championed agrarian reforms, zamindari abolition, and rural welfare.",
        "He was posthumously conferred the Bharat Ratna in 2024.",
        "Key farmer schemes: PM-KISAN (₹6,000/year), PM Fasal Bima Yojana (PMFBY), and e-NAM."
      ],
      examTip:
        "23 Dec = Kisan Diwas (Chaudhary Charan Singh); 25 Dec = Good Governance Day (Atal Bihari Vajpayee)."
    },
    "12-24": {
      title: "National Consumer Rights Day (24 December)",
      summary:
        "Marks the presidential assent to the Consumer Protection Act on 24 December 1986, later strengthened by the Consumer Protection Act, 2019.",
      keyPoints: [
        "The Consumer Protection Act, 2019 established the Central Consumer Protection Authority (CCPA) and covers e-commerce.",
        "World Consumer Rights Day is observed separately on 15 March.",
        "India's national consumer awareness slogan is 'Jago Grahak Jago'."
      ],
      examTip:
        "National Consumer Rights Day = 24 Dec; World Consumer Rights Day = 15 March."
    },
    "12-25": {
      title: "Good Governance Day (Sushasan Diwas) — 25 December",
      summary:
        "Observed annually on the birth anniversary of former Prime Minister Bharat Ratna Atal Bihari Vajpayee to promote accountable, citizen-centric governance.",
      keyPoints: [
        "Initiated in 2014; Atal Bihari Vajpayee received the Bharat Ratna in 2015.",
        "Major initiatives launched during his tenure include the Golden Quadrilateral highway project, Sarva Shiksha Abhiyan, and Pokhran-II (1998).",
        "Good Governance Index (GGI) is released by DARPG (Department of Administrative Reforms and Public Grievances)."
      ],
      examTip:
        "Sushasan Diwas = 25 December; Pokhran-II nuclear tests (Operation Shakti) took place in May 1998."
    },
    "12-26": {
      title: "Veer Bal Diwas (26 December)",
      summary:
        "Observed across India to honor the supreme courage and martyrdom of Sahibzada Zorawar Singh and Sahibzada Fateh Singh, the younger sons of Guru Gobind Singh Ji.",
      keyPoints: [
        "Declared as an annual national observance in 2022.",
        "Guru Gobind Singh Ji was the 10th Sikh Guru and founded the Khalsa Panth in 1699 at Anandpur Sahib.",
        "Schools and institutions nationwide hold programs highlighting valor, ethics, and nation-building."
      ],
      examTip:
        "Veer Bal Diwas = 26 December; Khalsa Panth founded in 1699 by Guru Gobind Singh Ji."
    }
  };

  const RANKS = [
    { name: "Aspirant", icon: "🌱", minXP: 0 },
    { name: "Scholar", icon: "📖", minXP: 100 },
    { name: "Challenger", icon: "⚡", minXP: 300 },
    { name: "Achiever", icon: "🏆", minXP: 600 },
    { name: "CUET Topper", icon: "👑", minXP: 1000 }
  ];

  const defaultState = {
    dark: false,
    readIds: {},
    savedItems: {}, // id -> { id, date, type, title, detail }
    quizResults: {}, // date -> { answers: {}, submitted: bool, score: number, correct: number, wrong: number }
    activeDays: [],
    xp: 0,
    xpClaimed: {}, // key -> true
    activityLog: {}, // YYYY-MM-DD -> action count
    srsCards: {}, // fcId -> { id, q, a, tag, sectionTitle, date, rating: 'hard'|'good'|'easy', updatedAt }
    wrongQuestions: {} // qId -> { id, date, topic, format, question, options, answer, explanation }
  };

  let state = loadState();
  let currentDayIndex = 0;
  let activeCategory = "All";
  let quizMode = "practice"; // 'practice' | 'exam' | 'cbt' | 'rapid' | 'mistakes'
  let timerId = null;
  let secondsLeft = 50 * 60;

  // NTA CBT session state (per active day)
  let cbtIndex = 0;
  let cbtVisited = {};
  let cbtReview = {};

  // Rapid Fire session state
  let rapidSession = null; // { questions, index, answers, submitted, qSeconds, timerId }

  // Mistakes-Only Re-test session state
  let mistakesSession = null; // { questions, answers, masteredCount }

  // Audio Listen Mode state
  let speakingCardId = null;
  let speakingItemObj = null;
  let speakingOnFinished = null;
  let listenAllQueue = [];
  let isListeningAll = false;

  // Toast timer
  let toastTimer = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefaultState();
      const parsed = JSON.parse(raw);
      return {
        ...cloneDefaultState(),
        ...parsed,
        readIds: parsed.readIds || {},
        savedItems: parsed.savedItems || {},
        quizResults: parsed.quizResults || {},
        activeDays: Array.isArray(parsed.activeDays) ? parsed.activeDays : [],
        xp: typeof parsed.xp === "number" ? parsed.xp : 0,
        xpClaimed: parsed.xpClaimed || {},
        activityLog: parsed.activityLog || {},
        srsCards: parsed.srsCards || {},
        wrongQuestions: parsed.wrongQuestions || {},
        speechRate: typeof parsed.speechRate === "number" ? parsed.speechRate : 1.0
      };
    } catch {
      return cloneDefaultState();
    }
  }

  function cloneDefaultState() {
    return {
      dark: false,
      readIds: {},
      savedItems: {},
      quizResults: {},
      activeDays: [],
      xp: 0,
      xpClaimed: {},
      activityLog: {},
      srsCards: {},
      wrongQuestions: {},
      speechRate: 1.0
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getTodayISO() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function formatDisplayDate(d) {
    return d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }

  function seededShuffle(list, seed) {
    const arr = [...list];
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    for (let i = arr.length - 1; i > 0; i--) {
      s = (s * 16807) % 2147483647;
      const j = s % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function ensureTodayModule(baseModules) {
    if (!baseModules.length) return [];
    const todayISO = getTodayISO();
    if (baseModules.some((m) => m.date === todayISO)) {
      return baseModules;
    }

    const now = new Date();
    const displayDate = formatDisplayDate(now);
    const mmdd = todayISO.slice(5); // MM-DD
    const seed = Number(todayISO.replace(/-/g, "")) || 20261206;

    // Collect deduplicated pools across all stored modules
    const caPool = [];
    const caSeen = new Set();
    const gkPool = [];
    const gkSeen = new Set();
    const qPool = [];
    const qSeen = new Set();

    baseModules.forEach((m) => {
      (m.currentAffairs || []).forEach((item) => {
        if (!caSeen.has(item.id)) {
          caSeen.add(item.id);
          caPool.push(item);
        }
      });
      (m.staticGK || []).forEach((sec) => {
        if (!gkSeen.has(sec.id)) {
          gkSeen.add(sec.id);
          gkPool.push(sec);
        }
      });
      (m.questions || []).forEach((q) => {
        if (!qSeen.has(q.id)) {
          qSeen.add(q.id);
          qPool.push(q);
        }
      });
    });

    // Build today's Current Affairs (today's Important Day spotlight + unread prioritized + date-seeded rotation)
    const todayCA = [];
    const daySpotlight = IMPORTANT_DAYS[mmdd];
    if (daySpotlight) {
      todayCA.push({
        id: `ca-${todayISO.replace(/-/g, "")}-day`,
        category: "Important Days",
        title: daySpotlight.title,
        summary: daySpotlight.summary,
        keyPoints: daySpotlight.keyPoints,
        examTip: daySpotlight.examTip
      });
    }

    const unreadCA = seededShuffle(
      caPool.filter((c) => !state.readIds[c.id]),
      seed
    );
    const readCA = seededShuffle(
      caPool.filter((c) => !!state.readIds[c.id]),
      seed + 17
    );
    const neededCA = 20 - todayCA.length;
    todayCA.push(...unreadCA.slice(0, neededCA));
    if (todayCA.length < 20) {
      todayCA.push(...readCA.slice(0, 20 - todayCA.length));
    }

    // Build today's 10 Static GK modules (date-seeded rotation)
    const todayGK = seededShuffle(gkPool, seed + 31).slice(0, 10);

    // Build today's 50 MCQs (missed questions first + date-seeded fresh mix)
    const wrongIds = new Set(Object.keys(state.wrongQuestions || {}));
    const priorityQ = seededShuffle(
      qPool.filter((q) => wrongIds.has(q.id)),
      seed + 53
    );
    const otherQ = seededShuffle(
      qPool.filter((q) => !wrongIds.has(q.id)),
      seed + 71
    );
    const todayQ = [...priorityQ, ...otherQ].slice(0, 50);

    const todayModule = {
      date: todayISO,
      displayDate,
      theme: daySpotlight
        ? `${daySpotlight.title.split("—")[0].trim()} · Auto-Refreshed Daily CUET Mix`
        : "Auto-Refreshed Daily Smart Mix · High-Yield Current Affairs, Static GK & 50 MCQs",
      currentAffairs: todayCA,
      staticGK: todayGK,
      questions: todayQ
    };

    return [todayModule, ...baseModules];
  }

  const modules = ensureTodayModule(rawModules);

  function currentModule() {
    return modules[currentDayIndex] || modules[0];
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.add("hidden");
    }, 2600);
  }

  function logActivity(units = 1) {
    const today = getTodayISO();
    state.activityLog[today] = (state.activityLog[today] || 0) + units;
    if (!state.activeDays.includes(today)) {
      state.activeDays.push(today);
    }
  }

  function getRankInfo(xp) {
    let current = RANKS[0];
    let next = null;
    for (let i = 0; i < RANKS.length; i++) {
      if (xp >= RANKS[i].minXP) {
        current = RANKS[i];
        next = RANKS[i + 1] || null;
      }
    }
    return { current, next };
  }

  function awardXP(claimKey, amount, reason) {
    if (claimKey && state.xpClaimed[claimKey]) return false;
    const prevRank = getRankInfo(state.xp).current.name;
    state.xp += amount;
    if (claimKey) state.xpClaimed[claimKey] = true;
    logActivity(1);
    const newRank = getRankInfo(state.xp).current;
    saveState();
    if (newRank.name !== prevRank) {
      showToast(`🎉 +${amount} XP! Rank Up: ${newRank.icon} ${newRank.name}!`);
    } else {
      showToast(`⭐ +${amount} XP · ${reason}`);
    }
    return true;
  }

  function markDayActive(dateStr) {
    const d = dateStr || getTodayISO();
    if (!state.activeDays.includes(d)) {
      state.activeDays.push(d);
    }
    logActivity(1);
    saveState();
  }

  function recordQuestionOutcome(q, userAns, modDate) {
    if (userAns === undefined) return;
    if (userAns !== q.answer) {
      state.wrongQuestions[q.id] = {
        id: q.id,
        date: modDate || currentModule().displayDate,
        topic: q.topic,
        format: q.format,
        question: q.question,
        options: q.options,
        answer: q.answer,
        explanation: q.explanation
      };
    } else if (state.wrongQuestions[q.id]) {
      delete state.wrongQuestions[q.id];
    }
  }

  // Theme
  function applyTheme() {
    document.body.classList.toggle("dark", state.dark);
    document.getElementById("themeToggle").textContent = state.dark ? "☀️" : "🌙";
  }

  // Audio Listen Mode (Web Speech API)
  function getSpeechRate() {
    const r = Number(state.speechRate);
    if (!Number.isFinite(r)) return 1.0;
    return Math.min(2.0, Math.max(0.5, Math.round(r * 4) / 4));
  }

  function updateSpeedometerUI() {
    const rate = getSpeechRate();
    const slider = document.getElementById("speechSpeedSlider");
    const valEl = document.getElementById("speechSpeedVal");
    const arc = document.getElementById("speedoArc");
    const needle = document.getElementById("speedoNeedle");
    if (slider) slider.value = String(rate);
    if (valEl) valEl.textContent = `${rate.toFixed(rate % 0.5 === 0 ? 1 : 2)}x`;
    const ratio = (rate - 0.5) / 1.5; // 0 to 1
    if (arc) {
      const totalLen = 50.26;
      arc.setAttribute("stroke-dashoffset", String((totalLen * (1 - ratio)).toFixed(2)));
    }
    if (needle) {
      const deg = -80 + ratio * 160;
      needle.setAttribute("transform", `rotate(${deg.toFixed(1)} 20 20)`);
    }
  }

  function setSpeechRate(newRate) {
    const clamped = Math.min(2.0, Math.max(0.5, Math.round(Number(newRate) * 4) / 4));
    state.speechRate = clamped;
    saveState();
    updateSpeedometerUI();
    showToast(`🏎️ Speech speed set to ${clamped.toFixed(clamped % 0.5 === 0 ? 1 : 2)}x`);
    // If currently speaking, seamlessly restart current item at new speed
    if (speakingCardId && speakingItemObj) {
      const item = speakingItemObj;
      const cb = speakingOnFinished;
      speakSingleItem(item, cb);
    }
  }

  function stopAudio() {
    isListeningAll = false;
    listenAllQueue = [];
    speakingCardId = null;
    speakingItemObj = null;
    speakingOnFinished = null;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    updateAudioButtons();
  }

  function pickIndianVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return (
      voices.find((v) => v.lang && v.lang.toLowerCase().includes("en-in")) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("en")) ||
      null
    );
  }

  function buildCardSpeechText(item) {
    const pts = (item.keyPoints || []).join(". ");
    return `${item.category}. ${item.title}. ${item.summary}. ${pts}. Exam tip: ${item.examTip}`;
  }

  function speakSingleItem(item, onFinished) {
    if (!("speechSynthesis" in window)) {
      showToast("🔇 Audio Listen Mode is not supported in this browser.");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(buildCardSpeechText(item));
    const voice = pickIndianVoice();
    if (voice) utter.voice = voice;
    utter.lang = "en-IN";
    utter.rate = getSpeechRate();
    speakingCardId = item.id;
    speakingItemObj = item;
    speakingOnFinished = onFinished || null;
    updateAudioButtons();

    utter.onend = () => {
      if (speakingCardId === item.id) {
        speakingCardId = null;
        speakingItemObj = null;
        speakingOnFinished = null;
        updateAudioButtons();
        if (typeof onFinished === "function") onFinished();
      }
    };
    utter.onerror = () => {
      speakingCardId = null;
      speakingItemObj = null;
      speakingOnFinished = null;
      isListeningAll = false;
      updateAudioButtons();
    };
    window.speechSynthesis.speak(utter);
  }

  function startListenAll(items) {
    if (!("speechSynthesis" in window)) {
      showToast("🔇 Audio Listen Mode is not supported in this browser.");
      return;
    }
    if (!items.length) return;
    stopAudio();
    isListeningAll = true;
    listenAllQueue = [...items];
    updateAudioButtons();

    const playNext = () => {
      if (!isListeningAll || !listenAllQueue.length) {
        stopAudio();
        return;
      }
      const nextItem = listenAllQueue.shift();
      const cardEl = document.querySelector(`[data-ca-card="${nextItem.id}"]`);
      if (cardEl) cardEl.scrollIntoView({ behavior: "smooth", block: "center" });
      speakSingleItem(nextItem, playNext);
    };
    playNext();
  }

  function updateAudioButtons() {
    const isPlaying = Boolean(speakingCardId || isListeningAll);
    const listenAllBtn = document.getElementById("listenAllBtn");
    if (listenAllBtn) {
      listenAllBtn.textContent = isListeningAll ? "⏹️ Stop Audio" : "🎧 Listen All";
      listenAllBtn.classList.toggle("speaking", isListeningAll);
    }
    const stopAudioBtn = document.getElementById("stopAudioBtn");
    if (stopAudioBtn) {
      stopAudioBtn.classList.toggle("hidden", !isPlaying);
    }
    const floatingBar = document.getElementById("audioFloatingBar");
    const floatingTitle = document.getElementById("audioNowPlayingTitle");
    if (floatingBar) {
      floatingBar.classList.toggle("hidden", !isPlaying);
    }
    if (floatingTitle && speakingItemObj) {
      floatingTitle.textContent = speakingItemObj.title;
    }
    document.querySelectorAll("[data-listen]").forEach((btn) => {
      const id = btn.dataset.listen;
      const active = speakingCardId === id;
      btn.textContent = active ? "⏹️ Stop" : "🔊 Listen";
      btn.classList.toggle("speaking", active);
    });
    document.querySelectorAll("[data-ca-card]").forEach((card) => {
      card.classList.toggle("is-speaking", card.dataset.caCard === speakingCardId);
    });
  }

  // Init controls
  function initDaySelect() {
    const sel = document.getElementById("daySelect");
    sel.innerHTML = "";
    const todayISO = getTodayISO();
    const todayIndex = modules.findIndex((m) => m.date === todayISO);
    if (todayIndex !== -1) {
      currentDayIndex = todayIndex;
    }
    modules.forEach((m, idx) => {
      const opt = document.createElement("option");
      opt.value = idx;
      if (m.date === todayISO) {
        opt.textContent = `Today · ${m.displayDate}`;
      } else if (idx === 0) {
        opt.textContent = `Latest · ${m.displayDate}`;
      } else {
        opt.textContent = m.displayDate;
      }
      sel.appendChild(opt);
    });
    sel.value = currentDayIndex;
    sel.addEventListener("change", (e) => {
      currentDayIndex = Number(e.target.value);
      activeCategory = "All";
      cbtIndex = 0;
      cbtVisited = {};
      cbtReview = {};
      stopTimer();
      stopRapidTimer();
      stopAudio();
      renderAll();
    });
  }

  function initTabs() {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.tab !== "current-affairs") stopAudio();
        document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
        document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
        if (btn.dataset.tab === "saved") {
          renderSaved();
        }
      });
    });
  }

  function updateStats() {
    const mod = currentModule();
    const totalCA = mod.currentAffairs.length;
    const readCA = mod.currentAffairs.filter((item) => state.readIds[item.id]).length;
    document.getElementById("streakCount").textContent = state.activeDays.length || 1;
    document.getElementById("readCount").textContent = `${readCA}/${totalCA}`;
    document.getElementById("savedCount").textContent = Object.keys(state.savedItems).length;

    const { current } = getRankInfo(state.xp);
    const xpEl = document.getElementById("xpDisplay");
    const rankEl = document.getElementById("rankDisplay");
    if (xpEl) xpEl.textContent = `${state.xp} XP`;
    if (rankEl) rankEl.textContent = `${current.icon} ${current.name}`;

    const mistakesBadge = document.getElementById("mistakesCountBadge");
    if (mistakesBadge) {
      mistakesBadge.textContent = Object.keys(state.wrongQuestions).length;
    }

    const scores = Object.entries(state.quizResults)
      .filter(([, r]) => r.submitted)
      .map(([date, r]) => {
        const m = modules.find((x) => x.date === date);
        const max = (m ? m.questions.length : 50) * 5;
        return { score: r.score, max };
      });
    if (scores.length) {
      const best = scores.reduce((a, b) => (b.score > a.score ? b : a), scores[0]);
      document.getElementById("bestScore").textContent = `${best.score}/${best.max}`;
    } else {
      document.getElementById("bestScore").textContent = "—";
    }
  }

  // Current Affairs
  function getFilteredCA() {
    const mod = currentModule();
    return activeCategory === "All"
      ? mod.currentAffairs
      : mod.currentAffairs.filter((c) => c.category === activeCategory);
  }

  function renderCurrentAffairs() {
    const mod = currentModule();
    document.getElementById("caTitle").textContent = `Current Affairs · ${mod.displayDate}`;
    document.getElementById("caSubtitle").textContent = `Focus: ${mod.theme}`;

    const categories = ["All", ...new Set(mod.currentAffairs.map((c) => c.category))];
    const filterRow = document.getElementById("caFilters");
    filterRow.innerHTML = "";
    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.className = `filter-chip ${activeCategory === cat ? "active" : ""}`;
      btn.textContent = cat;
      btn.addEventListener("click", () => {
        activeCategory = cat;
        stopAudio();
        renderCurrentAffairs();
      });
      filterRow.appendChild(btn);
    });

    const list = document.getElementById("caList");
    list.innerHTML = "";
    const filtered = getFilteredCA();

    filtered.forEach((item) => {
      const isRead = !!state.readIds[item.id];
      const isSaved = !!state.savedItems[item.id];
      const isSpeaking = speakingCardId === item.id;
      const card = document.createElement("article");
      card.className = `card ${isRead ? "is-read" : ""} ${isSpeaking ? "is-speaking" : ""}`;
      card.dataset.caCard = item.id;
      card.innerHTML = `
        <div class="card-top">
          <span class="badge">${item.category}</span>
          <span class="muted" style="font-size:0.78rem">${isRead ? "✓ Read" : "Unread"}</span>
        </div>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
        ${
          item.keyPoints && item.keyPoints.length
            ? `<ul class="gk-points">${item.keyPoints.map((pt) => `<li>${pt}</li>`).join("")}</ul>`
            : ""
        }
        <div class="exam-tip"><strong>🎯 CUET Exam Tip:</strong> ${item.examTip}</div>
        <div class="card-actions">
          <button class="mini-btn ${isRead ? "active" : ""}" data-read="${item.id}">
            ${isRead ? "✓ Marked Read" : "Mark as Read (+10 XP)"}
          </button>
          <button class="mini-btn audio-btn ${isSpeaking ? "speaking" : ""}" data-listen="${item.id}">
            ${isSpeaking ? "⏹️ Stop" : "🔊 Listen"}
          </button>
          <button class="mini-btn ${isSaved ? "saved" : ""}" data-save="${item.id}">
            ${isSaved ? "🔖 Saved" : "Save for Revision"}
          </button>
        </div>
      `;

      card.querySelector(`[data-read]`).addEventListener("click", () => {
        const nowRead = !state.readIds[item.id];
        state.readIds[item.id] = nowRead;
        if (nowRead) {
          awardXP(`read:${item.id}`, 10, "News Read");
        }
        markDayActive(mod.date);
        saveState();
        renderCurrentAffairs();
        updateStats();
      });

      card.querySelector(`[data-listen]`).addEventListener("click", () => {
        if (speakingCardId === item.id) {
          stopAudio();
        } else {
          isListeningAll = false;
          listenAllQueue = [];
          speakSingleItem(item);
        }
      });

      card.querySelector(`[data-save]`).addEventListener("click", () => {
        if (state.savedItems[item.id]) {
          delete state.savedItems[item.id];
        } else {
          state.savedItems[item.id] = {
            id: item.id,
            date: mod.displayDate,
            type: `Current Affairs · ${item.category}`,
            title: item.title,
            detail: `${item.summary} — Tip: ${item.examTip}`
          };
        }
        saveState();
        renderCurrentAffairs();
        renderSaved();
        updateStats();
      });

      list.appendChild(card);
    });
    updateAudioButtons();
  }

  // Static GK with Spaced Repetition Flashcards
  function ratingLabel(rating) {
    if (rating === "hard") return "🔴 Hard (Due in Revision)";
    if (rating === "good") return "🟡 Good (In Queue)";
    if (rating === "easy") return "🟢 Mastered";
    return "";
  }

  function renderStaticGK() {
    const mod = currentModule();
    const container = document.getElementById("gkContainer");
    container.innerHTML = "";

    mod.staticGK.forEach((sec, idx) => {
      const isSaved = !!state.savedItems[sec.id];
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <div class="card-top">
          <span class="badge">Section ${idx + 1} · ${sec.tag}</span>
          <button class="mini-btn ${isSaved ? "saved" : ""}" data-save-gk="${sec.id}">
            ${isSaved ? "🔖 Saved" : "Save Section"}
          </button>
        </div>
        <h3>${sec.title}</h3>
        <p class="muted">${sec.overview}</p>
        <ul class="gk-points">
          ${sec.points.map((p) => `<li>${p}</li>`).join("")}
        </ul>
        <h4 style="margin:14px 0 6px;">⚡ Spaced Repetition Flashcards (Tap to flip · +5 XP)</h4>
        <div class="flashcard-grid">
          ${sec.flashcards
            .map((fc, fIdx) => {
              const fcId = `${sec.id}-${fIdx}`;
              const srs = state.srsCards[fcId];
              const badgeHtml = srs
                ? `<span class="srs-pill srs-${srs.rating}">${ratingLabel(srs.rating)}</span>`
                : "";
              return `
            <div class="flashcard ${srs ? `srs-border-${srs.rating}` : ""}" data-fc="${fcId}">
              <div class="flashcard-head">
                <div class="flashcard-label">Question (Tap to reveal)</div>
                ${badgeHtml}
              </div>
              <div class="fc-body">${fc.q}</div>
              <div class="srs-actions hidden">
                <span class="srs-prompt">How well did you recall this?</span>
                <div class="srs-btn-row">
                  <button class="srs-btn hard" data-rate="hard">Hard</button>
                  <button class="srs-btn good" data-rate="good">Good</button>
                  <button class="srs-btn easy" data-rate="easy">Easy</button>
                </div>
              </div>
            </div>
          `;
            })
            .join("")}
        </div>
      `;

      card.querySelectorAll(".flashcard").forEach((el, fIdx) => {
        const fcId = `${sec.id}-${fIdx}`;
        const fcData = sec.flashcards[fIdx];
        let flipped = false;
        el.addEventListener("click", () => {
          flipped = !flipped;
          el.classList.toggle("is-flipped", flipped);
          el.querySelector(".flashcard-label").textContent = flipped
            ? "Answer (Rate below or tap to hide)"
            : "Question (Tap to reveal)";
          el.querySelector(".fc-body").textContent = flipped ? fcData.a : fcData.q;
          el.querySelector(".srs-actions").classList.toggle("hidden", !flipped);
          if (flipped) {
            awardXP(`fc:${fcId}`, 5, "Flashcard Flipped");
            updateStats();
          }
        });

        el.querySelectorAll("[data-rate]").forEach((rateBtn) => {
          rateBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            const rating = rateBtn.dataset.rate;
            state.srsCards[fcId] = {
              id: fcId,
              q: fcData.q,
              a: fcData.a,
              tag: sec.tag,
              sectionTitle: sec.title,
              date: mod.displayDate,
              rating,
              updatedAt: Date.now()
            };
            logActivity(1);
            saveState();
            showToast(
              rating === "easy"
                ? "🟢 Marked Mastered! Removed from Revision queue."
                : rating === "hard"
                ? "🔴 Added to Spaced Repetition Queue in Revision tab."
                : "🟡 Saved as Good — will appear in Revision queue."
            );
            renderStaticGK();
            renderSaved();
            updateStats();
          });
        });
      });

      card.querySelector(`[data-save-gk]`).addEventListener("click", () => {
        if (state.savedItems[sec.id]) {
          delete state.savedItems[sec.id];
        } else {
          state.savedItems[sec.id] = {
            id: sec.id,
            date: mod.displayDate,
            type: `Static GK · ${sec.tag}`,
            title: sec.title,
            detail: sec.points.join(" | ")
          };
        }
        saveState();
        renderStaticGK();
        renderSaved();
        updateStats();
      });

      container.appendChild(card);
    });
  }

  // Category-Wise Accuracy & Shareable Scorecards
  function normalizeTopic(topic) {
    if (!topic) return "General";
    const parts = topic.split("·");
    return parts.length > 1 ? parts[1].trim() : topic.trim();
  }

  function renderCategoryBreakdownHTML(questions, answers) {
    const buckets = {};
    questions.forEach((q) => {
      const cat = normalizeTopic(q.topic);
      if (!buckets[cat]) buckets[cat] = { total: 0, attempted: 0, correct: 0 };
      buckets[cat].total++;
      const ans = answers[q.id];
      if (ans !== undefined) {
        buckets[cat].attempted++;
        if (ans === q.answer) buckets[cat].correct++;
      }
    });

    const rows = Object.entries(buckets)
      .filter(([, b]) => b.attempted > 0)
      .map(([cat, b]) => {
        const pct = Math.round((b.correct / b.attempted) * 100);
        return { cat, ...b, pct };
      })
      .sort((a, b) => a.pct - b.pct);

    if (!rows.length) return "";

    return `
      <div class="cat-breakdown">
        <h4>📊 Subject-Wise Accuracy (Weakest → Strongest)</h4>
        <div class="cat-bars">
          ${rows
            .map((r) => {
              const level = r.pct >= 75 ? "strong" : r.pct >= 50 ? "mid" : "weak";
              const tag = r.pct >= 75 ? "Strong" : r.pct >= 50 ? "Average" : "Needs Focus";
              return `
                <div class="cat-row">
                  <div class="cat-row-head">
                    <span><strong>${r.cat}</strong> (${r.correct}/${r.attempted})</span>
                    <span class="cat-pct ${level}">${r.pct}% · ${tag}</span>
                  </div>
                  <div class="cat-track">
                    <div class="cat-fill ${level}" style="width:${r.pct}%"></div>
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  function shareScorecard({ modeLabel, dateLabel, score, maxScore, correct, wrong, skipped }) {
    const attempted = correct + wrong;
    const accuracy = attempted ? Math.round((correct / attempted) * 100) : 0;
    const { current } = getRankInfo(state.xp);
    const streak = state.activeDays.length || 1;
    const text = [
      `🎯 UG Daily Prep — ${modeLabel} (${dateLabel})`,
      `📊 Score: ${score}/${maxScore} (${accuracy}% Accuracy)`,
      `✅ Correct: ${correct} | ❌ Wrong: ${wrong} | ⏭️ Skipped: ${skipped}`,
      `🔥 Streak: ${streak}d | ⭐ ${state.xp} XP (${current.icon} ${current.name})`,
      `Can you beat my score today? 💪`
    ].join("\n");

    if (navigator.share) {
      navigator
        .share({ title: "UG Daily Prep Scorecard", text })
        .catch(() => copyTextFallback(text));
    } else {
      copyTextFallback(text);
    }
  }

  function copyTextFallback(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast("📋 Scorecard copied! Paste in WhatsApp/Telegram to share."))
        .catch(() => showToast("📋 Copy failed — please copy manually."));
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast("📋 Scorecard copied! Paste in WhatsApp/Telegram to share.");
    }
  }

  // Quiz State & Timers
  function getDayQuizState() {
    const mod = currentModule();
    if (!state.quizResults[mod.date]) {
      state.quizResults[mod.date] = {
        answers: {},
        submitted: false,
        score: 0,
        correct: 0,
        wrong: 0
      };
    }
    return state.quizResults[mod.date];
  }

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function stopRapidTimer() {
    if (rapidSession && rapidSession.timerId) {
      clearInterval(rapidSession.timerId);
      rapidSession.timerId = null;
    }
  }

  function startTimer() {
    stopTimer();
    const mod = currentModule();
    secondsLeft = (mod.questions ? mod.questions.length : 50) * 60;
    updateTimerText();
    timerId = setInterval(() => {
      secondsLeft--;
      updateTimerText();
      if (secondsLeft <= 0) {
        stopTimer();
        submitExam();
      }
    }, 1000);
  }

  function updateTimerText() {
    const m = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
    const s = String(secondsLeft % 60).padStart(2, "0");
    document.getElementById("timerDisplay").textContent = `${m}:${s}`;
  }

  function submitExam() {
    stopTimer();
    const mod = currentModule();
    const qState = getDayQuizState();
    let correct = 0;
    let wrong = 0;
    mod.questions.forEach((q) => {
      const ans = qState.answers[q.id];
      if (ans !== undefined) {
        recordQuestionOutcome(q, ans, mod.displayDate);
        if (ans === q.answer) correct++;
        else wrong++;
      }
    });
    qState.submitted = true;
    qState.correct = correct;
    qState.wrong = wrong;
    qState.score = correct * 5 - wrong * 1;
    awardXP(`quiz:${mod.date}`, 50, "Test Completed");
    markDayActive(mod.date);
    saveState();
    renderQuiz();
    renderSaved();
    updateStats();
  }

  // Rapid Fire Mode (10 random MCQs across all days, 30s per question)
  function startRapidFire() {
    stopTimer();
    stopRapidTimer();
    const pool = [];
    modules.forEach((m) => {
      (m.questions || []).forEach((q) => {
        pool.push({ ...q, _date: m.displayDate });
      });
    });
    // Fisher-Yates shuffle
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const picked = pool.slice(0, 10);
    rapidSession = {
      questions: picked,
      index: 0,
      answers: {},
      submitted: false,
      qSeconds: 30,
      timerId: null
    };
    startRapidQuestionTimer();
    renderQuiz();
  }

  function startRapidQuestionTimer() {
    stopRapidTimer();
    if (!rapidSession || rapidSession.submitted) return;
    rapidSession.qSeconds = 30;
    rapidSession.timerId = setInterval(() => {
      if (!rapidSession || rapidSession.submitted) {
        stopRapidTimer();
        return;
      }
      rapidSession.qSeconds--;
      const tEl = document.getElementById("rapidCountdown");
      const barEl = document.getElementById("rapidProgressFill");
      if (tEl) tEl.textContent = `${rapidSession.qSeconds}s`;
      if (barEl) barEl.style.width = `${(rapidSession.qSeconds / 30) * 100}%`;

      if (rapidSession.qSeconds <= 0) {
        advanceRapidFire();
      }
    }, 1000);
  }

  function advanceRapidFire() {
    stopRapidTimer();
    if (!rapidSession) return;
    if (rapidSession.index < rapidSession.questions.length - 1) {
      rapidSession.index++;
      startRapidQuestionTimer();
      renderQuiz();
    } else {
      finishRapidFire();
    }
  }

  function finishRapidFire() {
    stopRapidTimer();
    if (!rapidSession || rapidSession.submitted) return;
    rapidSession.submitted = true;
    rapidSession.questions.forEach((q) => {
      const ans = rapidSession.answers[q.id];
      if (ans !== undefined) {
        recordQuestionOutcome(q, ans, q._date);
      }
    });
    awardXP(`rapid:${getTodayISO()}:${Date.now()}`, 50, "Rapid Fire Finished");
    saveState();
    renderQuiz();
    renderSaved();
    updateStats();
  }

  // Mistakes-Only Re-test Mode
  function startMistakesMode() {
    stopTimer();
    stopRapidTimer();
    const list = Object.values(state.wrongQuestions);
    mistakesSession = {
      questions: list,
      answers: {},
      masteredCount: 0
    };
    renderQuiz();
  }

  // Quiz Rendering Dispatcher
  function renderQuiz() {
    const mod = currentModule();
    const qState = getDayQuizState();

    document.getElementById("practiceModeBtn").classList.toggle("active", quizMode === "practice");
    document.getElementById("examModeBtn").classList.toggle("active", quizMode === "exam");
    document.getElementById("cbtModeBtn").classList.toggle("active", quizMode === "cbt");
    document.getElementById("rapidFireBtn").classList.toggle("active", quizMode === "rapid");
    document.getElementById("mistakesModeBtn").classList.toggle("active", quizMode === "mistakes");

    const showExamBar = quizMode === "exam" || quizMode === "cbt";
    document.getElementById("examBar").classList.toggle("hidden", !showExamBar);
    document.getElementById("cbtLegend").classList.toggle("hidden", quizMode !== "cbt");

    const heading = document.getElementById("quizHeading");
    const subheading = document.getElementById("quizSubheading");

    if (quizMode === "rapid") {
      heading.textContent = "⚡ 5-Minute Rapid Fire (10 Random MCQs)";
      subheading.innerHTML = "30 seconds per question across all days · <strong>+5</strong> correct · <strong>-1</strong> wrong";
      renderRapidFire();
      return;
    }

    if (quizMode === "mistakes") {
      heading.textContent = "🎯 Mistakes-Only Re-test";
      subheading.innerHTML = "Answer your previously missed questions correctly to clear them from your mistake bank.";
      renderMistakesMode();
      return;
    }

    if (quizMode === "cbt") {
      heading.textContent = `🖥️ NTA CUET-UG CBT Simulator (${mod.questions.length} Qs)`;
      subheading.innerHTML = "1 question at a time · Mark for Review · Real NTA status palette";
      renderCBTMode();
      return;
    }

    heading.textContent = `UG Practice Test (${mod.questions.length} Questions)`;
    subheading.innerHTML = `Scoring: <strong>+5</strong> correct · <strong>-1</strong> wrong · <strong>0</strong> skipped (Max ${mod.questions.length * 5})`;

    renderStandardQuiz(mod, qState);
  }

  function renderStandardQuiz(mod, qState) {
    const summaryEl = document.getElementById("quizSummary");
    const attemptedCount = Object.keys(qState.answers).length;

    if ((quizMode === "exam" && qState.submitted) || (quizMode === "practice" && attemptedCount > 0)) {
      let correct = 0;
      let wrong = 0;
      mod.questions.forEach((q) => {
        const a = qState.answers[q.id];
        if (a !== undefined) {
          if (a === q.answer) correct++;
          else wrong++;
        }
      });
      const skipped = mod.questions.length - correct - wrong;
      const score = correct * 5 - wrong * 1;
      const maxScore = mod.questions.length * 5;
      summaryEl.classList.remove("hidden");
      summaryEl.innerHTML = `
        <div class="summary-top">
          <div>
            <h3 style="margin:0;">📊 ${quizMode === "exam" ? "NTA Score Card" : "Live Practice Scorecard"}: ${score} / ${maxScore}</h3>
            <p style="margin:6px 0 0;">
              ✅ Correct: <strong>${correct}</strong> (+${correct * 5}) ·
              ❌ Wrong: <strong>${wrong}</strong> (-${wrong}) ·
              ⏭️ Skipped: <strong>${skipped}</strong> (0)
            </p>
          </div>
          <button class="primary-btn" id="shareScoreBtn">📤 Share Result</button>
        </div>
        ${renderCategoryBreakdownHTML(mod.questions, qState.answers)}
      `;
      document.getElementById("shareScoreBtn").addEventListener("click", () => {
        shareScorecard({
          modeLabel: quizMode === "exam" ? "Timed Exam" : "Practice Mode",
          dateLabel: mod.displayDate,
          score,
          maxScore,
          correct,
          wrong,
          skipped
        });
      });
    } else {
      summaryEl.classList.add("hidden");
    }

    // Palette
    const palette = document.getElementById("questionPalette");
    palette.innerHTML = "";
    mod.questions.forEach((q, idx) => {
      const dot = document.createElement("button");
      dot.className = "palette-dot";
      dot.textContent = idx + 1;
      const ans = qState.answers[q.id];
      if (ans !== undefined) {
        if (quizMode === "practice" || qState.submitted) {
          dot.classList.add(ans === q.answer ? "correct" : "wrong");
        } else {
          dot.classList.add("answered");
        }
      }
      dot.addEventListener("click", () => {
        document.getElementById(`q-card-${idx}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      palette.appendChild(dot);
    });

    // Questions
    const container = document.getElementById("quizContainer");
    container.innerHTML = "";
    mod.questions.forEach((q, idx) => {
      const userAns = qState.answers[q.id];
      const reveal =
        (quizMode === "practice" && userAns !== undefined) ||
        (quizMode === "exam" && qState.submitted);

      const card = document.createElement("article");
      card.className = "card";
      card.id = `q-card-${idx}`;
      card.innerHTML = `
        <div class="card-top">
          <span class="badge">Q${idx + 1} · ${q.topic}</span>
          <span class="badge format">${q.format}</span>
        </div>
        <div class="q-stem">${q.question}</div>
        <div class="options-list">
          ${q.options
            .map((opt, oIdx) => {
              let cls = "option-btn";
              if (reveal) {
                if (oIdx === q.answer) cls += " correct";
                else if (oIdx === userAns) cls += " wrong";
              } else if (oIdx === userAns) {
                cls += " selected";
              }
              return `<button class="${cls}" data-opt="${oIdx}">${String.fromCharCode(65 + oIdx)}. ${opt}</button>`;
            })
            .join("")}
        </div>
        ${
          reveal
            ? `<div class="explanation-box">
                <strong>${userAns === q.answer ? "✅ Correct (+5)" : userAns === undefined ? "⏭️ Unattempted (0)" : "❌ Incorrect (-1)"}</strong><br/>
                ${q.explanation}
              </div>`
            : ""
        }
      `;

      card.querySelectorAll("[data-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (quizMode === "exam" && qState.submitted) return;
          const chosen = Number(btn.dataset.opt);
          qState.answers[q.id] = chosen;
          if (quizMode === "practice") {
            recordQuestionOutcome(q, chosen, mod.displayDate);
          }
          markDayActive(mod.date);
          saveState();
          renderQuiz();
          updateStats();
        });
      });

      container.appendChild(card);
    });
  }

  // NTA CBT Simulator (1-question-at-a-time)
  function renderCBTMode() {
    const mod = currentModule();
    const qState = getDayQuizState();
    const total = mod.questions.length;
    if (cbtIndex >= total) cbtIndex = 0;

    const currentQ = mod.questions[cbtIndex];
    cbtVisited[currentQ.id] = true;

    const summaryEl = document.getElementById("quizSummary");
    if (qState.submitted) {
      const skipped = total - qState.correct - qState.wrong;
      const maxScore = total * 5;
      summaryEl.classList.remove("hidden");
      summaryEl.innerHTML = `
        <div class="summary-top">
          <div>
            <h3 style="margin:0;">🖥️ NTA CBT Final Score: ${qState.score} / ${maxScore}</h3>
            <p style="margin:6px 0 0;">
              ✅ Correct: <strong>${qState.correct}</strong> (+${qState.correct * 5}) ·
              ❌ Wrong: <strong>${qState.wrong}</strong> (-${qState.wrong}) ·
              ⏭️ Skipped: <strong>${skipped}</strong> (0)
            </p>
          </div>
          <button class="primary-btn" id="shareCbtBtn">📤 Share Result</button>
        </div>
        ${renderCategoryBreakdownHTML(mod.questions, qState.answers)}
      `;
      document.getElementById("shareCbtBtn").addEventListener("click", () => {
        shareScorecard({
          modeLabel: "NTA CBT Simulator",
          dateLabel: mod.displayDate,
          score: qState.score,
          maxScore,
          correct: qState.correct,
          wrong: qState.wrong,
          skipped
        });
      });
    } else {
      summaryEl.classList.add("hidden");
    }

    // NTA Palette
    const palette = document.getElementById("questionPalette");
    palette.innerHTML = "";
    mod.questions.forEach((q, idx) => {
      const dot = document.createElement("button");
      dot.className = "palette-dot cbt-dot";
      dot.textContent = idx + 1;
      if (idx === cbtIndex) dot.classList.add("current");

      const ans = qState.answers[q.id];
      const isRev = !!cbtReview[q.id];
      const isVis = !!cbtVisited[q.id];

      if (qState.submitted) {
        if (ans !== undefined) dot.classList.add(ans === q.answer ? "correct" : "wrong");
        else dot.classList.add("cbt-not-answered");
      } else if (ans !== undefined && isRev) {
        dot.classList.add("cbt-answered-review");
      } else if (isRev) {
        dot.classList.add("cbt-review");
      } else if (ans !== undefined) {
        dot.classList.add("cbt-answered");
      } else if (isVis) {
        dot.classList.add("cbt-not-answered");
      } else {
        dot.classList.add("cbt-not-visited");
      }

      dot.addEventListener("click", () => {
        cbtIndex = idx;
        renderCBTMode();
      });
      palette.appendChild(dot);
    });

    // Single Question Card
    const container = document.getElementById("quizContainer");
    container.innerHTML = "";
    const userAns = qState.answers[currentQ.id];
    const reveal = qState.submitted;

    const card = document.createElement("article");
    card.className = "card cbt-card";
    card.innerHTML = `
      <div class="card-top">
        <span class="badge">Question ${cbtIndex + 1} of ${total} · ${currentQ.topic}</span>
        <span class="badge format">${currentQ.format}</span>
      </div>
      <div class="q-stem">${currentQ.question}</div>
      <div class="options-list">
        ${currentQ.options
          .map((opt, oIdx) => {
            let cls = "option-btn";
            if (reveal) {
              if (oIdx === currentQ.answer) cls += " correct";
              else if (oIdx === userAns) cls += " wrong";
            } else if (oIdx === userAns) {
              cls += " selected";
            }
            return `<button class="${cls}" data-opt="${oIdx}">${String.fromCharCode(65 + oIdx)}. ${opt}</button>`;
          })
          .join("")}
      </div>
      ${
        reveal
          ? `<div class="explanation-box">
              <strong>${userAns === currentQ.answer ? "✅ Correct (+5)" : userAns === undefined ? "⏭️ Unattempted (0)" : "❌ Incorrect (-1)"}</strong><br/>
              ${currentQ.explanation}
            </div>`
          : ""
      }
      <div class="cbt-nav-bar">
        <button class="secondary-btn" id="cbtPrevBtn" ${cbtIndex === 0 ? "disabled" : ""}>← Previous</button>
        ${
          !reveal
            ? `<button class="secondary-btn" id="cbtClearBtn">Clear Response</button>
               <button class="secondary-btn review-btn" id="cbtMarkBtn">${cbtReview[currentQ.id] ? "Unmark Review" : "🟣 Mark for Review & Next"}</button>`
            : ""
        }
        <button class="primary-btn" id="cbtNextBtn">${cbtIndex === total - 1 ? (reveal ? "Back to Q1" : "Save & Review Q1") : "Save & Next →"}</button>
      </div>
    `;

    card.querySelectorAll("[data-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (qState.submitted) return;
        qState.answers[currentQ.id] = Number(btn.dataset.opt);
        saveState();
        renderCBTMode();
      });
    });

    card.querySelector("#cbtPrevBtn").addEventListener("click", () => {
      if (cbtIndex > 0) {
        cbtIndex--;
        renderCBTMode();
      }
    });

    const clearBtn = card.querySelector("#cbtClearBtn");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        delete qState.answers[currentQ.id];
        saveState();
        renderCBTMode();
      });
    }

    const markBtn = card.querySelector("#cbtMarkBtn");
    if (markBtn) {
      markBtn.addEventListener("click", () => {
        cbtReview[currentQ.id] = !cbtReview[currentQ.id];
        if (cbtIndex < total - 1) cbtIndex++;
        renderCBTMode();
      });
    }

    card.querySelector("#cbtNextBtn").addEventListener("click", () => {
      cbtIndex = cbtIndex < total - 1 ? cbtIndex + 1 : 0;
      renderCBTMode();
    });

    container.appendChild(card);
  }

  // Rapid Fire Renderer
  function renderRapidFire() {
    if (!rapidSession) {
      startRapidFire();
      return;
    }

    const palette = document.getElementById("questionPalette");
    const summaryEl = document.getElementById("quizSummary");
    const container = document.getElementById("quizContainer");

    palette.innerHTML = "";
    rapidSession.questions.forEach((q, idx) => {
      const dot = document.createElement("button");
      dot.className = "palette-dot";
      dot.textContent = idx + 1;
      if (idx === rapidSession.index && !rapidSession.submitted) dot.classList.add("current");
      const ans = rapidSession.answers[q.id];
      if (rapidSession.submitted) {
        if (ans !== undefined) dot.classList.add(ans === q.answer ? "correct" : "wrong");
      } else if (ans !== undefined) {
        dot.classList.add("answered");
      }
      palette.appendChild(dot);
    });

    if (rapidSession.submitted) {
      let correct = 0;
      let wrong = 0;
      rapidSession.questions.forEach((q) => {
        const a = rapidSession.answers[q.id];
        if (a !== undefined) {
          if (a === q.answer) correct++;
          else wrong++;
        }
      });
      const skipped = rapidSession.questions.length - correct - wrong;
      const score = correct * 5 - wrong * 1;
      const maxScore = rapidSession.questions.length * 5;

      summaryEl.classList.remove("hidden");
      summaryEl.innerHTML = `
        <div class="summary-top">
          <div>
            <h3 style="margin:0;">⚡ Rapid Fire Score: ${score} / ${maxScore}</h3>
            <p style="margin:6px 0 0;">
              ✅ Correct: <strong>${correct}</strong> · ❌ Wrong: <strong>${wrong}</strong> · ⏭️ Timed Out/Skipped: <strong>${skipped}</strong>
            </p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="primary-btn" id="shareRapidBtn">📤 Share Result</button>
            <button class="secondary-btn" id="playRapidAgainBtn">🔄 Play Again</button>
          </div>
        </div>
        ${renderCategoryBreakdownHTML(rapidSession.questions, rapidSession.answers)}
      `;
      document.getElementById("shareRapidBtn").addEventListener("click", () => {
        shareScorecard({
          modeLabel: "5-Min Rapid Fire",
          dateLabel: getTodayISO(),
          score,
          maxScore,
          correct,
          wrong,
          skipped
        });
      });
      document.getElementById("playRapidAgainBtn").addEventListener("click", startRapidFire);

      container.innerHTML = "";
      rapidSession.questions.forEach((q, idx) => {
        const userAns = rapidSession.answers[q.id];
        const card = document.createElement("article");
        card.className = "card";
        card.innerHTML = `
          <div class="card-top">
            <span class="badge">Q${idx + 1} · ${q.topic} (${q._date})</span>
            <span class="badge format">${q.format}</span>
          </div>
          <div class="q-stem">${q.question}</div>
          <div class="options-list">
            ${q.options
              .map((opt, oIdx) => {
                let cls = "option-btn";
                if (oIdx === q.answer) cls += " correct";
                else if (oIdx === userAns) cls += " wrong";
                return `<button class="${cls}" disabled>${String.fromCharCode(65 + oIdx)}. ${opt}</button>`;
              })
              .join("")}
          </div>
          <div class="explanation-box">
            <strong>${userAns === q.answer ? "✅ Correct (+5)" : userAns === undefined ? "⏱️ Timed Out (0)" : "❌ Incorrect (-1)"}</strong><br/>
            ${q.explanation}
          </div>
        `;
        container.appendChild(card);
      });
      return;
    }

    summaryEl.classList.add("hidden");
    const q = rapidSession.questions[rapidSession.index];
    container.innerHTML = "";
    const card = document.createElement("article");
    card.className = "card rapid-card";
    card.innerHTML = `
      <div class="rapid-timer-head">
        <span class="badge">⚡ Question ${rapidSession.index + 1} / ${rapidSession.questions.length} · ${q._date}</span>
        <span class="rapid-clock">⏱️ <strong id="rapidCountdown">${rapidSession.qSeconds}s</strong></span>
      </div>
      <div class="rapid-bar"><div id="rapidProgressFill" class="rapid-fill" style="width:${(rapidSession.qSeconds / 30) * 100}%"></div></div>
      <div class="card-top" style="margin-top:10px;">
        <span class="badge">${q.topic}</span>
        <span class="badge format">${q.format}</span>
      </div>
      <div class="q-stem">${q.question}</div>
      <div class="options-list">
        ${q.options
          .map((opt, oIdx) => `<button class="option-btn" data-opt="${oIdx}">${String.fromCharCode(65 + oIdx)}. ${opt}</button>`)
          .join("")}
      </div>
      <div class="cbt-nav-bar">
        <button class="secondary-btn" id="skipRapidBtn">Skip Question →</button>
        <button class="secondary-btn" id="endRapidBtn">Finish Early</button>
      </div>
    `;

    card.querySelectorAll("[data-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        rapidSession.answers[q.id] = Number(btn.dataset.opt);
        advanceRapidFire();
      });
    });
    card.querySelector("#skipRapidBtn").addEventListener("click", advanceRapidFire);
    card.querySelector("#endRapidBtn").addEventListener("click", finishRapidFire);
    container.appendChild(card);
  }

  // Mistakes-Only Re-test Renderer
  function renderMistakesMode() {
    if (!mistakesSession) {
      startMistakesMode();
      return;
    }
    const palette = document.getElementById("questionPalette");
    const summaryEl = document.getElementById("quizSummary");
    const container = document.getElementById("quizContainer");

    palette.innerHTML = "";
    container.innerHTML = "";

    if (!mistakesSession.questions.length) {
      summaryEl.classList.add("hidden");
      container.innerHTML = `
        <div class="card" style="text-align:center;padding:28px;">
          <h3>🎉 Zero Mistakes Pending!</h3>
          <p class="muted">Any questions you answer wrong in Practice, Timed Exam, CBT, or Rapid Fire will automatically appear here for targeted revision.</p>
        </div>
      `;
      return;
    }

    const attempted = Object.keys(mistakesSession.answers).length;
    if (attempted > 0) {
      let correct = 0;
      let wrong = 0;
      mistakesSession.questions.forEach((q) => {
        const a = mistakesSession.answers[q.id];
        if (a !== undefined) {
          if (a === q.answer) correct++;
          else wrong++;
        }
      });
      summaryEl.classList.remove("hidden");
      summaryEl.innerHTML = `
        <div class="summary-top">
          <div>
            <h3 style="margin:0;">🎯 Mistakes Re-test Progress</h3>
            <p style="margin:6px 0 0;">
              ✅ Cleared &amp; Mastered: <strong>${correct}</strong> · ❌ Still Needs Work: <strong>${wrong}</strong> · Remaining: <strong>${mistakesSession.questions.length - attempted}</strong>
            </p>
          </div>
          <button class="secondary-btn" id="refreshMistakesBtn">🔄 Reload Remaining</button>
        </div>
        ${renderCategoryBreakdownHTML(mistakesSession.questions, mistakesSession.answers)}
      `;
      document.getElementById("refreshMistakesBtn").addEventListener("click", startMistakesMode);
    } else {
      summaryEl.classList.add("hidden");
    }

    mistakesSession.questions.forEach((q, idx) => {
      const userAns = mistakesSession.answers[q.id];
      const reveal = userAns !== undefined;

      const dot = document.createElement("button");
      dot.className = "palette-dot";
      dot.textContent = idx + 1;
      if (reveal) dot.classList.add(userAns === q.answer ? "correct" : "wrong");
      dot.addEventListener("click", () => {
        document.getElementById(`m-card-${idx}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      palette.appendChild(dot);

      const card = document.createElement("article");
      card.className = "card";
      card.id = `m-card-${idx}`;
      card.innerHTML = `
        <div class="card-top">
          <span class="badge">Mistake #${idx + 1} · ${q.topic} (${q.date})</span>
          <span class="badge format">${q.format}</span>
        </div>
        <div class="q-stem">${q.question}</div>
        <div class="options-list">
          ${q.options
            .map((opt, oIdx) => {
              let cls = "option-btn";
              if (reveal) {
                if (oIdx === q.answer) cls += " correct";
                else if (oIdx === userAns) cls += " wrong";
              }
              return `<button class="${cls}" data-opt="${oIdx}">${String.fromCharCode(65 + oIdx)}. ${opt}</button>`;
            })
            .join("")}
        </div>
        ${
          reveal
            ? `<div class="explanation-box">
                <strong>${userAns === q.answer ? "✅ Mastered! Removed from Mistake Bank." : "❌ Still Incorrect — will stay in your Mistake Bank."}</strong><br/>
                ${q.explanation}
              </div>`
            : ""
        }
      `;

      card.querySelectorAll("[data-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const chosen = Number(btn.dataset.opt);
          mistakesSession.answers[q.id] = chosen;
          if (chosen === q.answer) {
            delete state.wrongQuestions[q.id];
            awardXP(`mistake:${q.id}:${Date.now()}`, 10, "Mistake Mastered");
          }
          saveState();
          renderMistakesMode();
          updateStats();
        });
      });

      container.appendChild(card);
    });
  }

  // Revision Tab: Gamification, 30-Day Heatmap, SRS Queue, Score History & Bookmarks
  function renderGamificationCard() {
    const el = document.getElementById("gamificationCard");
    if (!el) return;
    const { current, next } = getRankInfo(state.xp);
    const pct = next
      ? Math.min(100, Math.round(((state.xp - current.minXP) / (next.minXP - current.minXP)) * 100))
      : 100;

    el.innerHTML = `
      <div class="summary-top">
        <div>
          <h3 style="margin:0;">${current.icon} Rank: ${current.name} · ${state.xp} XP</h3>
          <p class="muted" style="margin:4px 0 0;">
            ${next ? `${next.minXP - state.xp} XP needed to unlock ${next.icon} ${next.name}` : "Maximum rank unlocked! You are a CUET Topper 👑"}
          </p>
        </div>
        <div class="xp-legend">📰 +10 XP · ⚡ +5 XP · 📝 +50 XP</div>
      </div>
      <div class="xp-progress-track">
        <div class="xp-progress-fill" style="width:${pct}%"></div>
      </div>
      <div class="badge-shelf">
        ${RANKS.map((r) => {
          const unlocked = state.xp >= r.minXP;
          return `<span class="rank-badge ${unlocked ? "unlocked" : "locked"}">${r.icon} ${r.name} (${r.minXP}+)</span>`;
        }).join("")}
      </div>
    `;
  }

  function renderHeatmapCard() {
    const el = document.getElementById("heatmapCard");
    if (!el) return;
    const days = [];
    const now = new Date();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      const label = d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
      const count = state.activityLog[iso] || (state.activeDays.includes(iso) ? 1 : 0);
      const level = count >= 8 ? 4 : count >= 4 ? 3 : count >= 2 ? 2 : count >= 1 ? 1 : 0;
      days.push({ iso, label, count, level });
    }
    const activeLast30 = days.filter((d) => d.count > 0).length;

    el.innerHTML = `
      <div class="summary-top">
        <div>
          <h3 style="margin:0;">🔥 30-Day Consistency Heatmap</h3>
          <p class="muted" style="margin:4px 0 0;">Active on <strong>${activeLast30} / 30</strong> days · Total Streak Days: <strong>${state.activeDays.length || 1}</strong></p>
        </div>
        <div class="hm-legend">
          <span>Less</span>
          <i class="hm-cell lv-0"></i>
          <i class="hm-cell lv-1"></i>
          <i class="hm-cell lv-2"></i>
          <i class="hm-cell lv-3"></i>
          <i class="hm-cell lv-4"></i>
          <span>More</span>
        </div>
      </div>
      <div class="heatmap-grid">
        ${days
          .map(
            (d) =>
              `<div class="hm-cell lv-${d.level}" title="${d.label} (${d.iso}): ${d.count} study action${d.count === 1 ? "" : "s"}"></div>`
          )
          .join("")}
      </div>
    `;
  }

  function renderSRSSection() {
    const el = document.getElementById("srsSection");
    if (!el) return;
    const due = Object.values(state.srsCards)
      .filter((c) => c.rating === "hard" || c.rating === "good")
      .sort((a, b) => (a.rating === "hard" ? -1 : 1));
    const masteredCount = Object.values(state.srsCards).filter((c) => c.rating === "easy").length;

    if (!due.length) {
      el.innerHTML = `
        <h3 style="margin-top:0;">🔁 Spaced Repetition Queue (0 Due · ${masteredCount} Mastered)</h3>
        <p class="muted">Flip any Static GK flashcard and tap <strong>Hard</strong> or <strong>Good</strong> to schedule it here until you master it.</p>
      `;
      return;
    }

    el.innerHTML = `
      <h3 style="margin-top:0;">🔁 Spaced Repetition Queue (${due.length} Due · ${masteredCount} Mastered)</h3>
      <p class="muted" style="margin-bottom:12px;">Tap a card to reveal the answer, then rate it <strong>Easy</strong> once you've mastered it.</p>
      <div class="flashcard-grid" id="srsGrid">
        ${due
          .map(
            (c) => `
          <div class="flashcard srs-border-${c.rating}" data-srs-id="${c.id}">
            <div class="flashcard-head">
              <div class="flashcard-label">${c.tag} · Tap to reveal</div>
              <span class="srs-pill srs-${c.rating}">${c.rating === "hard" ? "🔴 Hard" : "🟡 Good"}</span>
            </div>
            <div class="fc-body">${c.q}</div>
            <div class="srs-actions hidden">
              <div class="srs-btn-row">
                <button class="srs-btn hard" data-srs-rate="hard">Still Hard</button>
                <button class="srs-btn good" data-srs-rate="good">Good</button>
                <button class="srs-btn easy" data-srs-rate="easy">Easy (Mastered)</button>
              </div>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    el.querySelectorAll("[data-srs-id]").forEach((cardEl) => {
      const id = cardEl.dataset.srsId;
      const item = state.srsCards[id];
      let flipped = false;
      cardEl.addEventListener("click", () => {
        flipped = !flipped;
        cardEl.classList.toggle("is-flipped", flipped);
        cardEl.querySelector(".fc-body").textContent = flipped ? item.a : item.q;
        cardEl.querySelector(".srs-actions").classList.toggle("hidden", !flipped);
      });
      cardEl.querySelectorAll("[data-srs-rate]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const newRating = btn.dataset.srsRate;
          state.srsCards[id].rating = newRating;
          state.srsCards[id].updatedAt = Date.now();
          logActivity(1);
          saveState();
          if (newRating === "easy") {
            awardXP(`srs-master:${id}`, 5, "Flashcard Mastered");
          }
          renderSRSSection();
          renderStaticGK();
          updateStats();
        });
      });
    });
  }

  function renderSaved() {
    renderGamificationCard();
    renderHeatmapCard();
    renderSRSSection();

    const historyEl = document.getElementById("scoreHistory");
    const entries = Object.entries(state.quizResults).filter(([, r]) => r.submitted);
    historyEl.innerHTML = entries.length
      ? `<h3 style="margin-top:0;">📈 Timed Test History</h3>` +
        entries
          .map(([date, r]) => {
            const m = modules.find((x) => x.date === date);
            const max = (m ? m.questions.length : 50) * 5;
            return `<p style="margin:6px 0;"><strong>${date}</strong>: ${r.score}/${max} (✅ ${r.correct}, ❌ ${r.wrong})</p>`;
          })
          .join("")
      : `<h3 style="margin-top:0;">📈 Timed Test History</h3><p class="muted">Complete a Timed Exam or NTA CBT test to track your scores here.</p>`;

    const savedList = document.getElementById("savedList");
    const items = Object.values(state.savedItems);
    if (!items.length) {
      savedList.innerHTML = `<div class="card"><p class="muted">No bookmarks yet. Tap "Save for Revision" on any Current Affairs card or Static GK section.</p></div>`;
      return;
    }

    savedList.innerHTML = "";
    items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "card";
      card.innerHTML = `
        <div class="card-top">
          <span class="badge">${item.type} · ${item.date}</span>
          <button class="mini-btn" data-remove="${item.id}">Remove</button>
        </div>
        <h3>${item.title}</h3>
        <p>${item.detail}</p>
      `;
      card.querySelector(`[data-remove]`).addEventListener("click", () => {
        delete state.savedItems[item.id];
        saveState();
        renderAll();
      });
      savedList.appendChild(card);
    });
  }

  function renderAll() {
    renderCurrentAffairs();
    renderStaticGK();
    renderQuiz();
    renderSaved();
    updateStats();
  }

  // Event listeners
  document.getElementById("themeToggle").addEventListener("click", () => {
    state.dark = !state.dark;
    saveState();
    applyTheme();
  });

  document.getElementById("listenAllBtn").addEventListener("click", () => {
    if (isListeningAll) {
      stopAudio();
    } else {
      startListenAll(getFilteredCA());
    }
  });

  document.getElementById("practiceModeBtn").addEventListener("click", () => {
    quizMode = "practice";
    stopTimer();
    stopRapidTimer();
    renderQuiz();
  });

  document.getElementById("examModeBtn").addEventListener("click", () => {
    quizMode = "exam";
    stopRapidTimer();
    const qState = getDayQuizState();
    if (!qState.submitted) startTimer();
    renderQuiz();
  });

  document.getElementById("cbtModeBtn").addEventListener("click", () => {
    quizMode = "cbt";
    stopRapidTimer();
    const qState = getDayQuizState();
    if (!qState.submitted && !timerId) startTimer();
    renderQuiz();
  });

  document.getElementById("rapidFireBtn").addEventListener("click", () => {
    quizMode = "rapid";
    startRapidFire();
  });

  document.getElementById("mistakesModeBtn").addEventListener("click", () => {
    quizMode = "mistakes";
    startMistakesMode();
  });

  document.getElementById("submitExamBtn").addEventListener("click", submitExam);

  document.getElementById("resetQuizBtn").addEventListener("click", () => {
    const mod = currentModule();
    state.quizResults[mod.date] = {
      answers: {},
      submitted: false,
      score: 0,
      correct: 0,
      wrong: 0
    };
    cbtIndex = 0;
    cbtVisited = {};
    cbtReview = {};
    saveState();
    if (quizMode === "exam" || quizMode === "cbt") startTimer();
    renderQuiz();
    updateStats();
  });

  document.getElementById("clearSavedBtn").addEventListener("click", () => {
    state.savedItems = {};
    saveState();
    renderAll();
  });

  function renderTodayDate() {
    const el = document.getElementById("todayDateDisplay");
    if (!el) return;
    el.textContent = new Date().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  }

  // Speech Speedometer controls
  const speedSlider = document.getElementById("speechSpeedSlider");
  if (speedSlider) {
    speedSlider.addEventListener("input", (e) => setSpeechRate(e.target.value));
  }
  const speedDownBtn = document.getElementById("speedDownBtn");
  if (speedDownBtn) {
    speedDownBtn.addEventListener("click", () => setSpeechRate(getSpeechRate() - 0.25));
  }
  const speedUpBtn = document.getElementById("speedUpBtn");
  if (speedUpBtn) {
    speedUpBtn.addEventListener("click", () => setSpeechRate(getSpeechRate() + 0.25));
  }
  const speedValBtn = document.getElementById("speechSpeedVal");
  if (speedValBtn) {
    speedValBtn.addEventListener("click", () => setSpeechRate(1.0));
  }

  const stopAudioBtn = document.getElementById("stopAudioBtn");
  if (stopAudioBtn) {
    stopAudioBtn.addEventListener("click", () => {
      stopAudio();
      showToast("⏹️ Voice-over stopped");
    });
  }
  const floatingStopAudioBtn = document.getElementById("floatingStopAudioBtn");
  if (floatingStopAudioBtn) {
    floatingStopAudioBtn.addEventListener("click", () => {
      stopAudio();
      showToast("⏹️ Voice-over stopped");
    });
  }

  // Boot
  applyTheme();
  updateSpeedometerUI();
  renderTodayDate();
  initDaySelect();
  initTabs();
  if (modules.length) markDayActive(getTodayISO());
  renderAll();
})();
