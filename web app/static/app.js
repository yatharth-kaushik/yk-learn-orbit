const API_BASE = String(
  typeof window !== "undefined" ? window.YK_API_BASE || "" : "",
).replace(/\/+$/, "");
if (API_BASE && typeof fetch === "function") {
  fetch(`${API_BASE}/health`, { method: "GET" }).catch(() => {});
}

const chapters = [
  "Units & Measurements",
  "Motion in a Straight Line",
  "Motion in a Plane",
  "Laws of Motion",
  "Work, Energy & Power",
  "System of Particles & Centre of Mass",
  "Rotational Motion",
  "Gravitation",
  "Mechanical Properties of Solids",
  "Mechanical Properties of Fluids",
  "Thermal Properties of Matter",
  "Thermodynamics",
  "Kinetic Theory of Gases",
  "Oscillations & Waves",
];
const pages = {
  home: "Home",
  class11: "Class 11",
  class12: "Class 12",
  simulations: "Simulations",
  about: "About",
};
const dict = {
  en: {
    workspace: "WORKSPACE",
    home: "Home",
    simulations: "Simulations",
    about: "About",
    sidebarNote: "Build your intuition.\nOne concept at a time.",
    workspaceCrumb: "Workspace",
    eyebrow: "YOUR PERSONAL LEARNING SPACE",
    heroTitle: "Big ideas become clear<br><em>when you see how they work.</em>",
    heroSub:
      "A focused JEE space for problem solving, revision, and interactive concepts.",
    quickSolve: "QUICK SOLVE",
    solveTitle: "What are you working on?",
    solveSub: "Paste a question or add a page from your notes.",
    questionLabel: "Your physics question",
    questionPlaceholder: "Type or paste your question here…",
    addFile: "Add file",
    fileHint: "PDF or image · up to 10 MB",
    solveButton: "Solve",
    pickUp: "PICK UP WHERE YOU LEFT OFF",
    exploreTitle: "Explore your workspace",
    jeeTrack: "A focused JEE track",
    class11Title: "Class 11 Physics",
    class11Desc: "Build the concepts that carry forward.",
    class12Title: "Class 12 Physics",
    class12Desc: "The next part of your physics journey.",
    comingSoon: "COMING SOON",
    simTitle: "Simulations",
    simDesc: "Change a value. Watch physics respond.",
    footerLine: "Made for curious minds preparing for JEE.",
    chapterIntro:
      "Choose a chapter to open its formula sheet, flash cards, and exam priorities.",
    selectChapter: "Select a chapter",
    selectChapterSub: "Your revision tools will appear here.",
    aboutEyebrow: "ABOUT THIS PROJECT",
    aboutTitle: "A JEE problem solver <em>built to teach.</em>",
    aboutDescription:
      "Created by Yatharth Kaushik, this learning project aims to help JEE students turn a Physics question into a clear, structured solution. It focuses on the given values, units, relevant formula, and working—not only the final number.",
    aboutStepsTitle: "Planned question-solving flow",
    aboutStep1Title: "Submit a question",
    aboutStep1Text: "Type it, or provide a PDF or image.",
    aboutStep2Title: "Extract the information",
    aboutStep2Text:
      "Groq identifies the language, topic, given values with units, and what is being asked.",
    aboutStep3Title: "Route to the coded Physics",
    aboutStep3Text:
      "The extracted values are passed to the existing chapter classes and their prewritten formulas.",
    aboutStep4Title: "Calculate and explain",
    aboutStep4Text:
      "Python performs the calculation and returns the result with working. Groq extracts information; it does not solve.",
    aboutFuture:
      "Physics is the first subject; the learning space is planned to grow to Chemistry and Mathematics too.",
  },
  hi: {
    workspace: "आपका कार्यक्षेत्र",
    home: "होम",
    simulations: "सिमुलेशन",
    about: "परिचय",
    sidebarNote: "अपनी समझ बनाएं।\nएक बार में एक विचार।",
    workspaceCrumb: "कार्य-क्षेत्र",
    eyebrow: "आपका निजी अध्ययन-स्थान",
    heroTitle: "बड़े विचार साफ़ होते हैं<br><em>जब उनका काम समझ आता है।</em>",
    heroSub: "JEE के लिए सवाल, दोहराई और इंटरैक्टिव सीख—एक ही जगह।",
    quickSolve: "जल्दी हल करें",
    solveTitle: "आप किस सवाल पर काम कर रहे हैं?",
    solveSub: "सवाल लिखें या नोट्स का पेज जोड़ें।",
    questionLabel: "आपका फिज़िक्स सवाल",
    questionPlaceholder: "अपना सवाल यहां लिखें या पेस्ट करें…",
    addFile: "फ़ाइल जोड़ें",
    fileHint: "PDF या तस्वीर · अधिकतम 10 MB",
    solveButton: "हल करें",
    pickUp: "जहां छोड़ा था, वहीं से",
    exploreTitle: "अपना कार्यक्षेत्र देखें",
    jeeTrack: "JEE की तैयारी",
    class11Title: "कक्षा 11 भौतिकी",
    class11Desc: "आगे काम आने वाली बुनियाद बनाएं।",
    class12Title: "कक्षा 12 भौतिकी",
    class12Desc: "आपकी भौतिकी यात्रा का अगला हिस्सा।",
    comingSoon: "जल्द आ रहा है",
    simTitle: "सिमुलेशन",
    simDesc: "मान बदलें और भौतिकी का असर देखें।",
    footerLine: "JEE की तैयारी कर रहे जिज्ञासु छात्रों के लिए।",
    chapterIntro:
      "अध्याय चुनें—उसकी फ़ॉर्मूला शीट, फ़्लैश कार्ड और परीक्षा प्राथमिकताएं खोलें।",
    selectChapter: "एक अध्याय चुनें",
    selectChapterSub: "आपके दोहराने के टूल यहां दिखेंगे।",
    aboutEyebrow: "इस प्रोजेक्ट के बारे में",
    aboutTitle: "JEE सवालों का हल <em>समझाने के लिए।</em>",
    aboutDescription:
      "यथार्थ कौशिक का यह learning project JEE छात्रों को Physics के सवाल को साफ़ और व्यवस्थित हल में बदलने में मदद करने के लिए बनाया जा रहा है। ध्यान दिए गए मान, इकाइयों, सही फ़ॉर्मूला और हल के चरणों पर रहेगा—सिर्फ़ अंतिम उत्तर पर नहीं।",
    aboutStepsTitle: "सवाल हल करने का प्रस्तावित तरीका",
    aboutStep1Title: "सवाल भेजें",
    aboutStep1Text: "सवाल लिखें या PDF अथवा तस्वीर दें।",
    aboutStep2Title: "ज़रूरी जानकारी निकालें",
    aboutStep2Text:
      "Groq भाषा, विषय, दिए गए मान और इकाइयां, और क्या पूछा है—यह पहचानेगा।",
    aboutStep3Title: "मौजूद Physics code तक पहुंचाएं",
    aboutStep3Text:
      "निकाले गए मान सही chapter class और पहले से लिखे फ़ॉर्मूला तक भेजे जाएंगे।",
    aboutStep4Title: "गणना और समझ",
    aboutStep4Text:
      "Python गणना करके उत्तर और हल के चरण देगा। Groq जानकारी निकालेगा, सवाल हल नहीं करेगा।",
    aboutFuture:
      "पहला विषय Physics है; आगे Chemistry और Mathematics भी इस learning space में जोड़ने की योजना है।",
  },
};
let language = "en",
  selectedFiles = [];
const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
function showPage(name) {
  const page = $(`#${name}Page`);
  if (!page) return;
  $$(".page").forEach((p) => p.classList.toggle("active", p === page));
  $$(".nav-link[data-page]").forEach((b) =>
    b.classList.toggle("active", b.dataset.page === name),
  );
  const crumb = $("#crumbCurrent");
  if (crumb) crumb.textContent = pages[name] || name;
  $("#sidebar")?.classList.remove("open");
  const drawer = $("#mobileNavDrawer");
  if (drawer) drawer.hidden = true;
  $("#mobileMenu")?.setAttribute("aria-expanded", "false");
  if (name === "simulations") {
    requestAnimationFrame(() => resizeCanvas());
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}
$$("[data-page]").forEach((el) =>
  el.addEventListener("click", () => showPage(el.dataset.page)),
);
$("#brandLink")?.addEventListener("click", (event) => {
  event.preventDefault();
  showPage("home");
});
function setLearningProfile(user) {
  const name = user?.name?.trim() || "Learner profile";
  const avatar = $("#profileAvatar");
  const profileName = $("#profileName");
  const profileCaption = $("#profileCaption");
  if (profileName) profileName.textContent = name;
  if (profileCaption) {
    profileCaption.textContent = user?.name ? "LEARNER" : "PERSONAL SPACE";
  }
  if (!avatar) return;
  if (user?.picture) {
    const photo = document.createElement("img");
    photo.src = user.picture;
    photo.alt = `${name} profile photo`;
    avatar.replaceChildren(photo);
  } else {
    avatar.textContent =
      name === "Learner profile"
        ? "YK"
        : name
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0])
            .join("")
            .toUpperCase();
  }
}
window.setLearningProfile = setLearningProfile;
$("#mobileMenu")?.addEventListener("click", () => {
  const drawer = $("#mobileNavDrawer");
  if (drawer) {
    const willOpen = drawer.hidden;
    drawer.hidden = !willOpen;
    $("#mobileMenu").setAttribute("aria-expanded", String(willOpen));
  } else {
    $("#sidebar")?.classList.toggle("open");
  }
});
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("ykTheme", theme);
  const dark = theme === "dark";
  const metaTheme = $('meta[name="theme-color"]');
  if (metaTheme) metaTheme.content = dark ? "#0a0814" : "#f6f4fb";
  $$(".theme-logo").forEach((logo) => {
    logo.src = `assets/yk-mark-${dark ? "dark" : "light"}.png?v=yk4`;
  });
  const favicon = $("#siteFavicon");
  if (favicon) {
    favicon.href = `assets/favicon-${dark ? "dark" : "light"}.png?v=yk4`;
  }
  if ($("#themeIcon")) $("#themeIcon").textContent = dark ? "☀" : "☾";
  if ($("#themeToggle")) {
    $("#themeToggle").setAttribute(
      "aria-label",
      dark ? "Switch to light theme" : "Switch to dark theme",
    );
    $("#themeToggle").title = dark
      ? "Switch to light theme"
      : "Switch to dark theme";
  }
  if ($("#simReadout")) drawSimulation();
}
$("#themeToggle")?.addEventListener("click", () =>
  applyTheme(
    document.documentElement.dataset.theme === "dark" ? "light" : "dark",
  ),
);
$("#languageToggle")?.addEventListener("click", () => {
  language = language === "en" ? "hi" : "en";
  document.documentElement.lang = language;
  if ($("#languageLabel"))
    $("#languageLabel").textContent = language.toUpperCase();
  const d = dict[language];
  $$("[data-i18n]").forEach((el) => {
    const value = d[el.dataset.i18n];
    if (value !== undefined) el.innerHTML = value.replaceAll("\n", "<br>");
  });
  $$("[data-i18n-placeholder]").forEach((el) => {
    const value = d[el.dataset.i18nPlaceholder];
    if (value) el.placeholder = value;
  });
});

function enhanceFlashCards(body) {
  $$(".flash-card", body).forEach((card) => {
    const top = $(".flash-card-top", card);
    const front = $(".flash-front", card);
    const back = $(".flash-back", card);
    if (top && front && back && !$(".flash-card-inner", card)) {
      const topClone = top.cloneNode(true);
      const frontFace = document.createElement("div");
      frontFace.className = "flash-face flash-face-front";
      front.classList.add("flash-front-body");
      frontFace.append(top, front);

      const backFace = document.createElement("div");
      backFace.className = "flash-face flash-face-back";
      const backLabel = $(".flash-answer-label", back);
      const backBody = back.lastElementChild;
      const backAnswer = document.createElement("div");
      backAnswer.className = "flash-answer-body";
      if (backBody) backAnswer.innerHTML = backBody.innerHTML;
      backFace.append(
        topClone,
        backAnswer,
        backLabel || document.createElement("span"),
      );

      const inner = document.createElement("div");
      inner.className = "flash-card-inner";
      inner.append(frontFace, backFace);
      card.replaceChildren(inner);
    }
    card.addEventListener("click", () => {
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
    });
  });
}

function selectChapter(index, initialTab = "formula") {
  const name = chapters[index];
  if (!name) return;
  localStorage.setItem("ykLastChapterIndex", String(index));
  updateContinueCard();
  $$(".chapter-item").forEach((x) =>
    x.classList.toggle("active", Number(x.dataset.index) === index),
  );
  renderChapterDetail(name, index, initialTab);
}

function renderChapters() {
  const host = $("#chapterList");
  if (!host) return;
  host.replaceChildren();
  chapters.forEach((name, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chapter-item";
    b.dataset.index = String(i);
    b.dataset.name = name.toLowerCase();
    b.innerHTML = `<span class="chapter-num">${String(i + 1).padStart(2, "0")}</span><span class="chapter-name">${name}</span><span class="chapter-arrow">↗</span>`;
    b.addEventListener("click", () => selectChapter(i, "formula"));
    host.append(b);
  });
  const searchInput = $("#chapterSearchInput");
  const countBadge = $("#chapterCountBadge");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      let visible = 0;
      $$(".chapter-item", host).forEach((item) => {
        const match = !q || item.dataset.name.includes(q);
        item.hidden = !match;
        if (match) visible += 1;
      });
      if (countBadge) {
        countBadge.textContent = q
          ? `${visible} of ${chapters.length} chapters`
          : `${chapters.length} chapters`;
      }
    });
  }
}
function renderChapterDetail(name, index, initialTab = "formula") {
  const detail = $("#chapterDetail");
  if (!detail) return;
  const isFirstChapter = index === 0;
  detail.innerHTML = `<div class="detail-head"><div class="feature-meta">CLASS 11 · CHAPTER ${index + 1}</div><h2>${name}</h2></div><div class="detail-tabs"><button class="detail-tab${initialTab === "formula" ? " active" : ""}" data-tab="formula">Formula Sheet</button><button class="detail-tab${initialTab === "flash" ? " active" : ""}" data-tab="flash">Flash Cards</button><button class="detail-tab${initialTab === "exam" ? " active" : ""}" data-tab="exam">Most Important</button><button class="detail-tab${initialTab === "simulation" ? " active" : ""}" data-tab="simulation">Simulation</button></div><div class="detail-content" data-chapter="${index}"></div>`;
  const renderTabInner = (tab) => {
    const body = $(".detail-content", detail);
    if (tab === "simulation") {
      const simCh = simChapters[index] || simChapters[0];
      const simLinks = (simCh?.sims || [])
        .map(
          ([simId, simLabel]) =>
            `<button type="button" class="solve-action-btn chapter-sim-launch" data-sim-ch="${simCh.id}" data-sim-id="${simId}">${simLabel} →</button>`,
        )
        .join("");
      body.innerHTML = `<div class="resource-heading"><div><p class="formula-kicker">INTERACTIVE LAB · CHAPTER ${index + 1}</p><h3>${name} Simulations</h3><p class="formula-subtitle">Launch an interactive model for this chapter with live graphs and sliders.</p></div></div><div class="solve-result-actions">${simLinks}</div>`;
      $$(".chapter-sim-launch", body).forEach((btn) => {
        btn.addEventListener("click", () => {
          simChapter = btn.dataset.simCh;
          sim = btn.dataset.simId;
          simTime = 0;
          renderChapterTabs();
          renderSimTabs();
          makeControls();
          showPage("simulations");
        });
      });
      return;
    }
    if (isFirstChapter && tab === "formula") {
      body.innerHTML = renderUnitsFormulaSheet();
      $("#downloadFormulaPdf", body)?.addEventListener("click", () =>
        downloadFormulaPdf(name, index),
      );
      return;
    }
    if (isFirstChapter && tab === "flash") {
      body.innerHTML = renderUnitsFlashCards();
      return;
    }
    if (isFirstChapter && tab === "exam") {
      body.innerHTML = renderUnitsExamPriorities();
      return;
    }
    if (index === 1 && tab === "formula") {
      body.innerHTML = renderMotionFormulaSheet();
      $("#downloadFormulaPdf", body)?.addEventListener("click", () =>
        downloadFormulaPdf(name, index),
      );
      return;
    }
    if (index === 1 && tab === "flash") {
      body.innerHTML = renderMotionFlashCards();
      return;
    }
    if (index === 1 && tab === "exam") {
      body.innerHTML = renderMotionExamPriorities();
      return;
    }
    if (index === 2 && tab === "formula") {
      body.innerHTML = renderPlaneFormulaSheet();
      $("#downloadFormulaPdf", body)?.addEventListener("click", () =>
        downloadFormulaPdf(name, index),
      );
      return;
    }
    if (index === 2 && tab === "flash") {
      body.innerHTML = renderPlaneFlashCards();
      return;
    }
    if (index === 2 && tab === "exam") {
      body.innerHTML = renderPlaneExamPriorities();
      return;
    }
    if (index === 3 && tab === "formula") {
      body.innerHTML = renderNewtonFormulaSheet();
      $("#downloadFormulaPdf", body)?.addEventListener("click", () =>
        downloadFormulaPdf(name, index),
      );
      return;
    }
    if (index === 3 && tab === "flash") {
      body.innerHTML = renderNewtonFlashCards();
      return;
    }
    if (index === 3 && tab === "exam") {
      body.innerHTML = renderNewtonExamPriorities();
      return;
    }
    if (index === 4 && tab === "formula") {
      body.innerHTML = renderWorkEnergyFormulaSheet();
      $("#downloadFormulaPdf", body)?.addEventListener("click", () =>
        downloadFormulaPdf(name, index),
      );
      return;
    }
    if (index === 4 && tab === "flash") {
      body.innerHTML = renderWorkEnergyFlashCards();
      return;
    }
    if (index === 4 && tab === "exam") {
      body.innerHTML = renderWorkEnergyExamPriorities();
      return;
    }
    if (index === 5 && tab === "formula") {
      body.innerHTML = renderComFormulaSheet();
      $("#downloadFormulaPdf", body)?.addEventListener("click", () =>
        downloadFormulaPdf(name, index),
      );
      return;
    }
    if (index === 5 && tab === "flash") {
      body.innerHTML = renderComFlashCards();
      return;
    }
    if (index === 5 && tab === "exam") {
      body.innerHTML = renderComExamPriorities();
      return;
    }
    if (index === 6 && tab === "formula") {
      body.innerHTML = renderRotationFormulaSheet();
      $("#downloadFormulaPdf", body)?.addEventListener("click", () =>
        downloadFormulaPdf(name, index),
      );
      return;
    }
    if (index === 6 && tab === "flash") {
      body.innerHTML = renderRotationFlashCards();
      return;
    }
    if (index === 6 && tab === "exam") {
      body.innerHTML = renderRotationExamPriorities();
      return;
    }
    if (index === 7 && tab === "formula") {
      body.innerHTML = renderGravitationFormulaSheet();
      $("#downloadFormulaPdf", body)?.addEventListener("click", () =>
        downloadFormulaPdf(name, index),
      );
      return;
    }
    if (index === 7 && tab === "flash") {
      body.innerHTML = renderGravitationFlashCards();
      return;
    }
    if (index === 7 && tab === "exam") {
      body.innerHTML = renderGravitationExamPriorities();
      return;
    }
    if (index === 8 && tab === "formula") {
      body.innerHTML = renderSolidsFormulaSheet();
      $("#downloadFormulaPdf", body)?.addEventListener("click", () =>
        downloadFormulaPdf(name, index),
      );
      return;
    }
    if (index === 8 && tab === "flash") {
      body.innerHTML = renderSolidsFlashCards();
      return;
    }
    if (index === 8 && tab === "exam") {
      body.innerHTML = renderSolidsExamPriorities();
      return;
    }
    if (index === 9 && tab === "formula") {
      body.innerHTML = renderFluidsFormulaSheet();
      $("#downloadFormulaPdf", body)?.addEventListener("click", () =>
        downloadFormulaPdf(name, index),
      );
      return;
    }
    if (index === 9 && tab === "flash") {
      body.innerHTML = renderFluidsFlashCards();
      return;
    }
    if (index === 9 && tab === "exam") {
      body.innerHTML = renderFluidsExamPriorities();
      return;
    }
    if (index === 10 && tab === "formula") {
      body.innerHTML = renderThermalFormulaSheet();
      $("#downloadFormulaPdf", body)?.addEventListener("click", () =>
        downloadFormulaPdf(name, index),
      );
      return;
    }
    if (index === 10 && tab === "flash") {
      body.innerHTML = renderThermalFlashCards();
      return;
    }
    if (index === 10 && tab === "exam") {
      body.innerHTML = renderThermalExamPriorities();
      return;
    }
    if (index === 11 && tab === "formula") {
      body.innerHTML = renderThermodynamicsFormulaSheet();
      $("#downloadFormulaPdf", body)?.addEventListener("click", () =>
        downloadFormulaPdf(name, index),
      );
      return;
    }
    if (index === 11 && tab === "flash") {
      body.innerHTML = renderThermodynamicsFlashCards();
      return;
    }
    if (index === 11 && tab === "exam") {
      body.innerHTML = renderThermodynamicsExamPriorities();
      return;
    }
    if (index === 12 && tab === "formula") {
      body.innerHTML = renderKtgFormulaSheet();
      $("#downloadFormulaPdf", body)?.addEventListener("click", () =>
        downloadFormulaPdf(name, index),
      );
      return;
    }
    if (index === 12 && tab === "flash") {
      body.innerHTML = renderKtgFlashCards();
      return;
    }
    if (index === 12 && tab === "exam") {
      body.innerHTML = renderKtgExamPriorities();
      return;
    }
    if (index === 13 && tab === "formula") {
      body.innerHTML = renderOscillationsWavesFormulaSheet();
      $("#downloadFormulaPdf", body)?.addEventListener("click", () =>
        downloadFormulaPdf(name, index),
      );
      return;
    }
    if (index === 13 && tab === "flash") {
      body.innerHTML = renderOscillationsWavesFlashCards();
      return;
    }
    if (index === 13 && tab === "exam") {
      body.innerHTML = renderOscillationsWavesExamPriorities();
      return;
    }
    const messages = {
      formula: [
        "Formula Sheet",
        "This chapter’s formula sheet will be added after Units & Measurements.",
      ],
      flash: [
        "Flash Cards",
        "Quick recall cards are planned after the formula sheets.",
      ],
      exam: [
        "Most Important for Exams",
        "JEE Main + Advanced priorities will be added chapter by chapter.",
      ],
    };
    const [title, text] = messages[tab];
    body.innerHTML = `<h3>${title}</h3><p>${text}</p>`;
  };
  const renderTab = (tab) => {
    renderTabInner(tab);
    if (tab === "flash") {
      enhanceFlashCards($(".detail-content", detail));
    }
  };
  renderTab(initialTab);
  $$(".detail-tab", detail).forEach((btn) =>
    btn.addEventListener("click", () => {
      $$(".detail-tab", detail).forEach((x) =>
        x.classList.toggle("active", x === btn),
      );
      renderTab(btn.dataset.tab);
    }),
  );
}

const unitsFormulaItems = [
  [
    "SI base quantities and units",
    "Length: metre (m) · Mass: kilogram (kg) · Time: second (s) · Current: ampere (A) · Temperature: kelvin (K) · Amount: mole (mol) · Luminous intensity: candela (cd)",
  ],
  [
    "Common SI prefixes",
    "femto (f) = 10⁻¹⁵ · pico (p) = 10⁻¹² · nano (n) = 10⁻⁹ · micro (μ) = 10⁻⁶ · milli (m) = 10⁻³ · centi (c) = 10⁻² · kilo (k) = 10³ · mega (M) = 10⁶ · giga (G) = 10⁹",
  ],
  [
    "Least count and resolution",
    "Least count is the smallest scale change an instrument can resolve. Include the unit and appropriate precision whenever you report a measurement.",
  ],
  [
    "Plane angle and solid angle",
    "Plane angle θ = arc length / radius (rad) · Solid angle Ω = area / radius² (sr)",
  ],
  ["General dimensional formula", "[Q] = Mᵃ Lᵇ Tᶜ Iᵈ Θᵉ Nᶠ Jᵍ"],
  [
    "Common kinematics quantities",
    "Area [A] = L² · Volume [V] = L³ · Speed/velocity [v] = LT⁻¹ · Acceleration [a] = LT⁻²",
  ],
  [
    "Force, momentum and impulse",
    "Force [F] = MLT⁻² · Momentum [p] = MLT⁻¹ · Impulse [J] = MLT⁻¹",
  ],
  ["Work, energy and power", "Work/energy [W] = ML²T⁻² · Power [P] = ML²T⁻³"],
  ["Pressure and density", "Pressure [p] = ML⁻¹T⁻² · Density [ρ] = ML⁻³"],
  ["Gravitational constant", "From F = Gm₁m₂/r²: [G] = M⁻¹L³T⁻²"],
  [
    "Frequency and angular frequency",
    "Frequency [f] = T⁻¹ · Angular frequency [ω] = T⁻¹ · Dimensionless: angle in radians",
  ],
  [
    "Elasticity, surface tension and viscosity",
    "Spring constant [k] = MT⁻² · Surface tension [S] = MT⁻² · Dynamic viscosity [η] = ML⁻¹T⁻¹",
  ],
  [
    "Heat and thermal quantities",
    "Specific heat capacity [c] = L²T⁻²Θ⁻¹ · Thermal conductivity [K] = MLT⁻³Θ⁻¹ · Latent heat [L] = L²T⁻²",
  ],
  [
    "Planck and Boltzmann constants",
    "Planck constant [h] = ML²T⁻¹ · Boltzmann constant [kᵦ] = ML²T⁻²Θ⁻¹",
  ],
  [
    "Principle of homogeneity of dimensions",
    "In a valid physical equation, every additive term has the same dimensions; dimensions on the left and right sides must match.",
  ],
  [
    "Convert a quantity between unit systems",
    "If [Q] = MᵃLᵇTᶜ, then n₂ = n₁ (M₁/M₂)ᵃ (L₁/L₂)ᵇ (T₁/T₂)ᶜ, where Q = n₁u₁ = n₂u₂.",
  ],
  ["Mean measured value", "Mean x̄ = (x₁ + x₂ + ⋯ + xₙ) / n"],
  [
    "Absolute, relative and percentage error",
    "Mean absolute error Δx̄ = Σ|xᵢ − x̄| / n · Relative error = Δx̄/|x̄| · Percentage error = (Δx̄/|x̄|) × 100%",
  ],
  [
    "Error in a sum or difference",
    "If z = x ± y, maximum absolute error: Δz = Δx + Δy",
  ],
  [
    "Error in a product or quotient",
    "If z = xy or x/y, maximum fractional error: Δz/|z| = Δx/|x| + Δy/|y|",
  ],
  ["Error in powers", "If z = xᵐyⁿ, then Δz/|z| = |m|Δx/|x| + |n|Δy/|y|"],
  [
    "Vernier calipers",
    "Least count = |1 main-scale division − 1 vernier-scale division| · Reading = main-scale reading + (coinciding vernier division × least count)",
  ],
  [
    "Vernier calipers: basic parts and use",
    "A fixed main scale and sliding vernier scale are read together. Use external jaws for outside dimensions, internal jaws for inside dimensions, and the depth rod for depth.",
  ],
  [
    "Vernier calipers: direct vernier",
    "If n vernier-scale divisions = (n − 1) main-scale divisions, least count = 1 MSD/n. Example: 10 VSD = 9 MSD gives LC = 0.1 MSD.",
  ],
  [
    "Vernier calipers: observed reading",
    "MSR is the main-scale mark just before the vernier zero. Observed reading = MSR + (coinciding vernier division × LC). Then apply zero correction.",
  ],
  [
    "Screw gauge / micrometer: pitch",
    "Pitch = spindle movement in one complete turn. Measure travel over several turns and divide the total travel by the number of turns.",
  ],
  [
    "Screw gauge / micrometer: least count",
    "Least count = pitch / number of circular-scale divisions (N). Example: pitch 0.5 mm and 50 divisions gives LC = 0.01 mm.",
  ],
  [
    "Screw gauge / micrometer: observed reading",
    "PSR = pitch-scale reading; CSR = circular-scale reading. Observed reading = PSR + (CSR × LC). Use the ratchet gently for repeatable contact.",
  ],
  [
    "Positive and negative zero error",
    "If the instrument reads +e at true zero, correction = −e. If it reads −e, correction = +|e|. Corrected reading = observed reading + zero correction.",
  ],
  [
    "Backlash error in a screw gauge",
    "Thread wear can make spindle motion lag after reversing direction. Approach the final reading from the same direction and use the ratchet; do not overtighten.",
  ],
  [
    "Significant figures in calculations",
    "Multiplication/division: keep the fewest significant figures among inputs · Addition/subtraction: keep the fewest decimal places among inputs",
  ],
  [
    "Accuracy and precision",
    "Accuracy means closeness to an accepted value; precision means repeatability between readings. A small least count alone does not guarantee accuracy.",
  ],
  [
    "Resolution-limited uncertainty",
    "For an analogue instrument with the nearest-division convention: reading uncertainty is commonly taken as ±(least count / 2). Use the convention specified in the question.",
  ],
];
const motionFormulaItems = [
  [
    "Displacement",
    "s = x₂ − x₁ · Displacement is signed and depends on the chosen positive direction.",
  ],
  [
    "Velocity from displacement and time",
    "v = s/t (as represented in the existing chapter class). For an interval, average velocity is Δx/Δt.",
  ],
  ["Average velocity", "v_avg = s/(t₂ − t₁) = displacement / elapsed time."],
  [
    "Acceleration",
    "a = (v − u)/(t₂ − t₁) · For constant acceleration over Δt: v = u + aΔt.",
  ],
  [
    "Average acceleration",
    "a_avg = (v − u)/(t₂ − t₁). It may differ from instantaneous acceleration when acceleration varies.",
  ],
  ["First equation of motion", "v = u + at · Use for constant acceleration."],
  [
    "Second equation of motion",
    "s = ut + ½at² · Use for constant acceleration, with s measured from the initial position.",
  ],
  [
    "Third equation of motion",
    "v² = u² + 2as · Use when time is not given; acceleration must be constant.",
  ],
  [
    "Displacement during the nth second",
    "sₙ = u + ½a(2n − 1) · This is displacement in the nth one-second interval, with SI time units and constant acceleration.",
  ],
  [
    "Maximum height in vertical upward motion",
    "h_max = u²/(2g) · At the highest point, instantaneous velocity is zero; take upward as positive for the derivation.",
  ],
  [
    "Time of ascent",
    "t_ascent = u/g · Constant g, negligible air resistance, and upward launch.",
  ],
  [
    "Time of descent from maximum height",
    "t_descent = u/g · Applies to return to the launch level in the no-air-resistance model.",
  ],
  [
    "Total time of flight to the same level",
    "t_flight = 2u/g = 2t_ascent · Assumes launch and landing heights are equal, constant g and no air resistance.",
  ],
  [
    "Free-fall time from rest through height h",
    "t = √(2h/g) · Drop from rest, constant g and negligible air resistance.",
  ],
  [
    "Speed after falling through height h from rest",
    "v = √(2gh) · This is speed; the velocity direction is downward.",
  ],
  [
    "Ascent time with constant opposing retardation",
    "t_ascent = u/(g + a_air) · Uses the existing class convention: a_air is a constant acceleration magnitude opposing upward motion.",
  ],
  [
    "Descent time under constant opposing acceleration",
    "For a drop from rest through height h with constant upward acceleration a_air during descent: t = √(2h/(g − a_air)), requiring g > a_air. The source entry t_d = u/(g − a_air) is not generally the time from the apex; descent time depends on fall height and initial velocity.",
  ],
  [
    "Velocity as the slope of a position-time graph",
    "v = dx/dt · Average velocity over an interval is the slope of the secant; instantaneous velocity is the tangent slope.",
  ],
  [
    "Acceleration as the slope of a velocity-time graph",
    "a = dv/dt · The slope gives average acceleration over an interval or instantaneous acceleration at a point.",
  ],
  [
    "Displacement from a velocity-time graph",
    "Δx = ∫ v(t) dt · Signed area under the v–t graph gives displacement; area using speed gives distance.",
  ],
  [
    "Change in velocity from an acceleration-time graph",
    "Δv = ∫ a(t) dt · Signed area under the a–t graph gives change in velocity.",
  ],
];
const planeFormulaItems = [
  [
    "Initial velocity components",
    "uₓ = u cosθ · uᵧ = u sinθ · θ is measured from the +x horizontal axis.",
  ],
  [
    "Initial speed from components",
    "u = √(uₓ² + uᵧ²) · Component signs depend on the chosen axes.",
  ],
  [
    "Horizontal velocity in ideal projectile motion",
    "vₓ = u cosθ · Constant when air resistance is neglected.",
  ],
  [
    "Vertical velocity at time t",
    "vᵧ = u sinθ − gt · Upward is positive; gravity acts downward.",
  ],
  [
    "Velocity vector and speed",
    'Vector form: <span class="vector-symbol">v</span> = vₓ i + vᵧ j = (vₓ, vᵧ), where i and j are unit vectors along x and y · Speed = |<span class="vector-symbol">v</span>| = √(vₓ² + vᵧ²) is a scalar.',
  ],
  [
    "Projectile speed at time t",
    "v = √[(u cosθ)² + (u sinθ − gt)²] · This is the magnitude of (vₓ, vᵧ); it assumes ideal projectile motion with no air resistance.",
  ],
  [
    "Position components after time t",
    "x = u cosθ · t · y = u sinθ · t − ½gt² · Origin is the launch point; y is positive upward.",
  ],
  [
    "Position vector and distance from launch",
    'Vector form: <span class="vector-symbol">r</span> = x i + y j = (x, y), where i and j are unit vectors along x and y · At time t: x = u cosθ·t, y = u sinθ·t − ½gt², so |<span class="vector-symbol">r</span>| = √[(u cosθ·t)² + (u sinθ·t − ½gt²)²]. This is straight-line distance from launch, not curved path length.',
  ],
  [
    "Time to maximum height",
    "t_ascent = u sinθ/g · At the top vᵧ = 0, while vₓ remains u cosθ.",
  ],
  [
    "Time of descent to launch level",
    "t_descent = u sinθ/g · Same-level landing, constant g and no air resistance.",
  ],
  [
    "Total flight time for same-level landing",
    "T = 2u sinθ/g · Assumes launch and landing heights are equal.",
  ],
  [
    "Maximum height",
    "H = u² sin²θ/(2g) · Measured vertically from the launch point.",
  ],
  [
    "Horizontal range for same-level landing",
    "R = u² sin(2θ)/g · Assumes constant g, no air resistance, and equal launch/landing heights.",
  ],
  [
    "Kinetic energy at the highest point",
    "K_top = ½m(u cosθ)² · Vertical velocity is zero there, so speed equals the horizontal component.",
  ],
  [
    "Relative velocity of A with respect to B",
    'Vector form: <span class="vector-symbol">v</span><sub>AB</sub> = <span class="vector-symbol">v</span><sub>A</sub> − <span class="vector-symbol">v</span><sub>B</sub> = (v<sub>Ax</sub> − v<sub>Bx</sub>)i + (v<sub>Ay</sub> − v<sub>By</sub>)j = (v<sub>Ax</sub> − v<sub>Bx</sub>, v<sub>Ay</sub> − v<sub>By</sub>). In one dimension, use signed velocities.',
  ],
  [
    "Reverse relative velocity: B with respect to A",
    'Vector form: <span class="vector-symbol">v</span><sub>BA</sub> = <span class="vector-symbol">v</span><sub>B</sub> − <span class="vector-symbol">v</span><sub>A</sub> = −<span class="vector-symbol">v</span><sub>AB</sub>.',
  ],
  [
    "River crossing time at steering angle θ",
    "t_cross = d/(v_boat cosθ) · θ is measured from the direction straight across; v_boat is speed relative to water.",
  ],
  [
    "River drift while crossing",
    "drift = v_river · t_cross = v_river d/(v_boat cosθ) for a general steering angle. For straight-across heading (θ = 0): drift = v_river d/v_boat.",
  ],
  [
    "Shortest-path river heading",
    "sinθ = v_river/v_boat · Aim upstream so the boat's upstream component cancels the current; requires v_boat ≥ v_river. Then t_cross = d/v_boat.",
  ],
  [
    "Projectile calculus: position → velocity → acceleration",
    "If r(t) = (x(t), y(t)), then vₓ = dx/dt and vᵧ = dy/dt. Next, aₓ = dvₓ/dt = d²x/dt² and aᵧ = dvᵧ/dt = d²y/dt². For an ideal projectile, x = u cosθ·t gives aₓ = 0; y = u sinθ·t − ½gt² gives aᵧ = −g.",
  ],
  [
    "Recover position from component velocities",
    "x(t) = ∫vₓ(t)dt + x₀ · y(t) = ∫vᵧ(t)dt + y₀. The chapter helpers integrate each component over a time interval.",
  ],
  [
    "Same-level projectile relations in the legacy α solver group",
    "T = 2u sinα/g · R = u² sin(2α)/g · H = u² sin²α/(2g). These are same-level formulas when α is measured from horizontal, despite the source names containing “incline”.",
  ],
];
function renderUnitsFormulaSheet() {
  const items = unitsFormulaItems
    .map(
      ([title, formula], i) =>
        `<li class="formula-item" style="animation-delay:${Math.min(i * 22, 360)}ms"><span class="formula-number">${i + 1}</span><div><h4>${title}</h4><p>${formula}</p></div></li>`,
    )
    .join("");
  return `<div class="formula-sheet-heading"><div><p class="formula-kicker">CLASS 11 · CHAPTER 1 · JEE MAIN + ADVANCED</p><h3>Units &amp; Measurements</h3><p class="formula-subtitle">Core relations, dimensions, measurement and error formulas.</p></div><button id="downloadFormulaPdf" class="download-sheet-btn" type="button"><span aria-hidden="true">↓</span> Download PDF</button></div><ol class="formula-list">${items}</ol><p class="formula-note"><strong>Notation:</strong> M = mass, L = length, T = time, I = electric current, Θ = temperature, N = amount of substance, J = luminous intensity. Error formulas give maximum error unless stated otherwise.</p>`;
}
function renderMotionFormulaSheet() {
  const items = motionFormulaItems
    .map(
      ([title, formula], i) =>
        `<li class="formula-item" style="animation-delay:${Math.min(i * 22, 360)}ms"><span class="formula-number">${i + 1}</span><div><h4>${title}</h4><p>${formula}</p></div></li>`,
    )
    .join("");
  return `<div class="formula-sheet-heading"><div><p class="formula-kicker">CLASS 11 · CHAPTER 2 · JEE MAIN + ADVANCED</p><h3>Motion in a Straight Line</h3><p class="formula-subtitle">Numbered formulas taken from the existing chapter class, including its calculus helpers.</p></div><button id="downloadFormulaPdf" class="download-sheet-btn" type="button"><span aria-hidden="true">↓</span> Download PDF</button></div><ol class="formula-list">${items}</ol><p class="formula-note"><strong>Sign convention:</strong> Choose a positive direction and keep displacement, velocity and acceleration signs consistent. The equations of motion require constant acceleration. <strong>Source-file review:</strong> the stored air-resistance descent expression t_d = u/(g − a_air) is not generally the time from the apex; descent time depends on fall height and initial velocity. The corrected constant-acceleration case is listed above. Constant a_air is an idealisation, not a general drag model.</p>`;
}
function renderPlaneFormulaSheet() {
  const items = planeFormulaItems
    .map(
      ([title, formula], i) =>
        `<li class="formula-item" style="animation-delay:${Math.min(i * 22, 360)}ms"><span class="formula-number">${i + 1}</span><div><h4>${title}</h4><p>${formula}</p></div></li>`,
    )
    .join("");
  return `<div class="formula-sheet-heading"><div><p class="formula-kicker">CLASS 11 · CHAPTER 3 · JEE MAIN + ADVANCED</p><h3>Motion in a Plane</h3><p class="formula-subtitle">Numbered vector, projectile, relative-motion and river-boat relations from the chapter file.</p></div><button id="downloadFormulaPdf" class="download-sheet-btn" type="button"><span aria-hidden="true">↓</span> Download PDF</button></div><ol class="formula-list">${items}</ol><p class="formula-note"><strong>Assumptions:</strong> Unless stated otherwise, projectile relations assume constant g, no air resistance, and use +y upward. The Python solver expects angles in radians. <strong>Source-file notes:</strong> the “incline” solver formulas are same-level projectile formulas when α is measured from horizontal. The stored river drift formula without cosθ applies to a straight-across heading; the general relation is shown above.</p>`;
}
const unitsFlashCards = [
  [
    "What does least count tell you?",
    "The smallest scale change an instrument can resolve. It describes resolution, not accuracy by itself.",
  ],
  [
    "How do you find vernier least count?",
    "LC = |1 MSD − 1 VSD|. For a direct vernier with n VSD = (n − 1) MSD, LC = 1 MSD/n.",
  ],
  [
    "How do you read a vernier calipers?",
    "Reading = MSR + (coinciding vernier division × LC). Apply zero correction to get the corrected reading.",
  ],
  [
    "Which part measures depth on a vernier calipers?",
    "The depth rod. External jaws measure outside dimensions; internal jaws measure inside dimensions.",
  ],
  [
    "What is the pitch of a screw gauge?",
    "The linear distance the spindle advances in one complete rotation.",
  ],
  [
    "How do you calculate screw gauge least count?",
    "LC = pitch / number of circular-scale divisions.",
  ],
  [
    "How do you read a screw gauge or micrometer?",
    "Observed reading = PSR + (CSR × LC). Add zero correction for the corrected reading.",
  ],
  [
    "What correction is used for positive zero error?",
    "Subtract it: zero correction = − zero error.",
  ],
  [
    "How do you reduce backlash error?",
    "Approach the final reading from the same direction; use the ratchet gently and avoid overtightening.",
  ],
  [
    "How do errors combine for a sum or difference?",
    "For maximum absolute error, Δz = Δx + Δy when z = x ± y.",
  ],
  [
    "How do fractional errors combine for a product or quotient?",
    "For z = xy or x/y, Δz/|z| = Δx/|x| + Δy/|y| (maximum error).",
  ],
  [
    "What is dimensional homogeneity?",
    "Both sides of a valid physical equation have the same dimensions; every term added or subtracted must also match dimensionally.",
  ],
  [
    "How do significant figures work in calculations?",
    "Multiplication/division: use the fewest significant figures. Addition/subtraction: use the fewest decimal places.",
  ],
];
function renderUnitsFlashCards() {
  const cards = unitsFlashCards
    .map(
      ([question, answer], i) =>
        `<button class="flash-card" type="button" aria-pressed="false" aria-label="Flash card ${i + 1}: ${question}"><span class="flash-card-top"><span>FLASH CARD ${String(i + 1).padStart(2, "0")}</span><span aria-hidden="true">↻</span></span><span class="flash-front"><strong>${question}</strong><span class="flash-hint">Tap or click to reveal answer</span></span><span class="flash-back"><span class="flash-answer-label">ANSWER</span><span>${answer}</span></span></button>`,
    )
    .join("");
  return `<div class="resource-heading"><div><p class="formula-kicker">ACTIVE RECALL · CLASS 11</p><h3>Units &amp; Measurements Flash Cards</h3><p class="formula-subtitle">Try to answer first, then tap a card to reveal it.</p></div></div><div class="flash-card-grid">${cards}</div>`;
}
function renderUnitsExamPriorities() {
  return `<div class="resource-heading"><div><p class="formula-kicker">JEE MAIN + ADVANCED</p><h3>What to prioritise</h3><p class="formula-subtitle">Study priorities based on syllabus coverage and official-paper review; not a prediction of question count.</p></div></div><div class="priority-list">
    <article class="priority-card priority-high"><span class="priority-rank">01</span><div><div class="priority-title-row"><h4>Dimensional analysis and dimensional equations</h4><span class="priority-badge">High</span></div><p>Derive dimensions from defining equations, test dimensional homogeneity, find unknown powers and convert units. JEE Advanced 2025 Paper 2 included a dimensional-formula question.</p></div></article>
    <article class="priority-card priority-high"><span class="priority-rank">02</span><div><div class="priority-title-row"><h4>Error analysis and significant figures</h4><span class="priority-badge">High</span></div><p>Practise absolute, relative and percentage error; propagation in sums, products and powers; rounding and precision in final answers.</p></div></article>
    <article class="priority-card priority-high"><span class="priority-rank">03</span><div><div class="priority-title-row"><h4>Vernier calipers and screw gauge</h4><span class="priority-badge">High</span></div><p>Calculate least count, read both scales, apply signed zero correction and interpret diameter, thickness or depth measurements. Both are named in official syllabus or experimental-skill lists.</p></div></article>
    <article class="priority-card priority-medium"><span class="priority-rank">04</span><div><div class="priority-title-row"><h4>SI units, prefixes and unit conversion</h4><span class="priority-badge">Core</span></div><p>Know base versus derived units, common prefixes and how numerical values change when the unit system changes.</p></div></article>
    <article class="priority-card priority-medium"><span class="priority-rank">05</span><div><div class="priority-title-row"><h4>Measurement-based experimental questions</h4><span class="priority-badge">Core</span></div><p>Connect least count and errors to practical readings, graph/data interpretation and the experiments named in the syllabus.</p></div></article>
  </div><div class="priority-sources"><strong>Official references</strong><a href="https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2025/10/202510311323551056.pdf" target="_blank" rel="noreferrer">JEE Main 2026 syllabus · Units and Measurements / Experimental Skills</a><a href="https://jeeadv.ac.in/documents/IBEnglish_2026.pdf" target="_blank" rel="noreferrer">JEE Advanced 2026 syllabus · Physics General</a><a href="https://jeeadv.ac.in/past_qps/2025_2_English.pdf" target="_blank" rel="noreferrer">JEE Advanced 2025 Paper 2</a></div>`;
}
const motionFlashCards = [
  [
    "What is displacement?",
    "s = x₂ − x₁. It is the signed change in position, not the total path length.",
  ],
  [
    "How do you calculate average velocity?",
    "v_avg = displacement / elapsed time = s/(t₂ − t₁).",
  ],
  [
    "What is the first equation of motion?",
    "v = u + at, for constant acceleration.",
  ],
  [
    "When is s = ut + ½at² useful?",
    "For constant acceleration when displacement, initial velocity, time and acceleration are related.",
  ],
  [
    "Which equation avoids time?",
    "v² = u² + 2as, valid for constant acceleration.",
  ],
  [
    "What does the slope of an x–t graph represent?",
    "Velocity. A tangent gives instantaneous velocity; a secant gives average velocity.",
  ],
  [
    "What does the slope of a v–t graph represent?",
    "Acceleration. A tangent slope gives instantaneous acceleration.",
  ],
  [
    "What does signed area under a v–t graph give?",
    "Displacement. The area under a speed–time graph gives distance travelled.",
  ],
  [
    "What does area under an a–t graph give?",
    "Change in velocity: Δv = ∫a(t)dt.",
  ],
  [
    "What is displacement in the nth second for constant acceleration?",
    "sₙ = u + ½a(2n − 1), for a one-second interval and SI time units.",
  ],
  [
    "At the highest point of vertical upward motion, what is zero?",
    "Instantaneous velocity is zero; acceleration remains downward with magnitude g.",
  ],
  [
    "When is total flight time 2u/g?",
    "For a vertical launch returning to the same level, with constant g and negligible air resistance.",
  ],
  [
    "What sign convention should you use?",
    "Choose a positive axis first; use signed displacement, velocity and acceleration consistently throughout the calculation.",
  ],
  [
    "What is average acceleration?",
    "a_avg = (v_f − v_i)/Δt. It uses the net velocity change over the full time interval.",
  ],
  [
    "How do you get displacement during the nth second?",
    "For constant acceleration and a one-second interval: s_n = u + ½a(2n − 1). It is signed displacement, not necessarily distance.",
  ],
  [
    "How long does an object dropped from rest take to fall height h?",
    "t = √(2h/g), assuming constant g and negligible air resistance.",
  ],
  [
    "What is its speed just before impact after falling height h?",
    "v = √(2gh), for a drop from rest with negligible air resistance. Velocity points downward.",
  ],
  [
    "How does constant opposing acceleration change ascent time?",
    "If gravity and a constant retardation a_air both oppose upward motion, t_ascent = u/(g + a_air). This is an idealised constant-acceleration model.",
  ],
  [
    "Why is the stored air-resistance descent formula flagged?",
    "The source's t_d = u/(g − a_air) is not generally the time from the apex. For a drop from rest through height h under constant downward acceleration g − a_air, t = √[2h/(g − a_air)].",
  ],
  [
    "When can you use v² = u² + 2as?",
    "When acceleration is constant over the interval. It relates signed initial/final velocities, displacement and acceleration without time.",
  ],
  [
    "How do you distinguish displacement from distance?",
    "Displacement is signed change in position; distance is total path length and cannot decrease as an object retraces its path.",
  ],
];
function renderMotionFlashCards() {
  const cards = motionFlashCards
    .map(
      ([question, answer], i) =>
        `<button class="flash-card" type="button" aria-pressed="false" aria-label="Flash card ${i + 1}: ${question}"><span class="flash-card-top"><span>FLASH CARD ${String(i + 1).padStart(2, "0")}</span><span aria-hidden="true">↻</span></span><span class="flash-front"><strong>${question}</strong><span class="flash-hint">Tap or click to reveal answer</span></span><span class="flash-back"><span class="flash-answer-label">ANSWER</span><span>${answer}</span></span></button>`,
    )
    .join("");
  return `<div class="resource-heading"><div><p class="formula-kicker">ACTIVE RECALL · CLASS 11</p><h3>Motion in a Straight Line Flash Cards</h3><p class="formula-subtitle">Try to answer first, then tap a card to reveal it.</p></div></div><div class="flash-card-grid">${cards}</div>`;
}
function renderMotionExamPriorities() {
  return `<div class="resource-heading"><div><p class="formula-kicker">JEE MAIN + ADVANCED</p><h3>What to prioritise</h3><p class="formula-subtitle">Syllabus-led study priorities, cross-checked against official papers; these are not a prediction of question count.</p></div></div><div class="priority-list">
    <article class="priority-card priority-high"><span class="priority-rank">01</span><div><div class="priority-title-row"><h4>Position, velocity and acceleration graphs</h4><span class="priority-badge">High</span></div><p>Read slopes and signed areas, identify intervals of rest or reversal, and recover motion quantities from x(t), v(t) or a(t). The official 2025 Advanced Paper 1 includes a time-dependent elevator position function whose acceleration affects apparent weight.</p></div></article>
    <article class="priority-card priority-high"><span class="priority-rank">02</span><div><div class="priority-title-row"><h4>Constant-acceleration equations and sign conventions</h4><span class="priority-badge">High</span></div><p>Choose the equation that omits the unknown, keep signs consistent, and handle piecewise motion with a fresh interval at every change in acceleration.</p></div></article>
    <article class="priority-card priority-high"><span class="priority-rank">03</span><div><div class="priority-title-row"><h4>Vertical motion, free fall and return time</h4><span class="priority-badge">High</span></div><p>Practise maximum height, time to the top, same-level flight, free fall from rest, and interpreting velocity versus speed at the highest point.</p></div></article>
    <article class="priority-card priority-medium"><span class="priority-rank">04</span><div><div class="priority-title-row"><h4>Functions of time and calculus links</h4><span class="priority-badge">Core</span></div><p>Differentiate position to get velocity and acceleration; integrate velocity or acceleration for displacement or change in velocity. The Advanced syllabus includes one-dimensional kinematics.</p></div></article>
    <article class="priority-card priority-medium"><span class="priority-rank">05</span><div><div class="priority-title-row"><h4>Average versus instantaneous quantities</h4><span class="priority-badge">Core</span></div><p>Distinguish displacement from distance, average speed from average velocity, and average acceleration from the value at an instant. Include relative-velocity questions from the broader Kinematics unit.</p></div></article>
  </div><div class="priority-sources"><strong>Official references</strong><a href="https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2025/10/202510311323551056.pdf" target="_blank" rel="noreferrer">JEE Main 2026 syllabus · Kinematics</a><a href="https://jeeadv.ac.in/documents/IBEnglish_2026.pdf" target="_blank" rel="noreferrer">JEE Advanced 2026 syllabus · Mechanics</a><a href="https://jeeadv.ac.in/past_qps/2025_1_English.pdf" target="_blank" rel="noreferrer">JEE Advanced 2025 Paper 1</a></div>`;
}
const planeFlashCards = [
  [
    "How do you split an initial velocity u at angle θ?",
    "uₓ = u cosθ and uᵧ = u sinθ, with θ measured from the +x horizontal axis.",
  ],
  [
    "What is the horizontal acceleration of an ideal projectile?",
    "aₓ = 0, so horizontal velocity remains constant when air resistance is neglected.",
  ],
  [
    "What is vertical velocity after time t?",
    "vᵧ = u sinθ − gt for upward-positive y.",
  ],
  [
    "What is the projectile's speed at its highest point?",
    "|v| = |u cosθ|; the vertical component is zero there.",
  ],
  [
    "When is T = 2u sinθ/g valid?",
    "When the projectile lands at its launch height, with constant g and no air resistance.",
  ],
  [
    "What is the same-level horizontal range?",
    "R = u² sin(2θ)/g under the ideal projectile assumptions.",
  ],
  [
    "What does |r| = √(x² + y²) represent?",
    'For <span class="vector-symbol">r</span> = x i + y j, it is the magnitude of the position vector from the chosen origin; it is not the total distance travelled along a curved path.',
  ],
  [
    "How do you calculate relative velocity of A with respect to B?",
    '<span class="vector-symbol">v</span><sub>AB</sub> = <span class="vector-symbol">v</span><sub>A</sub> − <span class="vector-symbol">v</span><sub>B</sub> = (v<sub>Ax</sub> − v<sub>Bx</sub>)i + (v<sub>Ay</sub> − v<sub>By</sub>)j. Subtract components using a common coordinate system; reversing the order gives <span class="vector-symbol">v</span><sub>BA</sub> = −<span class="vector-symbol">v</span><sub>AB</sub>.',
  ],
  [
    "How do you steer a boat for shortest-path crossing?",
    "Aim upstream so the upstream component cancels the current: sinθ = v_river/v_boat, where θ is measured from straight across.",
  ],
  [
    "How do you calculate river drift for any heading angle?",
    "drift = v_river × t_cross, with t_cross = river width/(v_boat cosθ) if θ is measured from straight across.",
  ],
  [
    "What is the kinetic energy at the top of a same-level projectile path?",
    "K_top = ½m(u cosθ)², because only horizontal velocity remains.",
  ],
  [
    "Which units should the current chapter's trigonometric formulas use?",
    "The Python class declares angles in radians. Convert degrees before using formulas in its solver.",
  ],
  [
    "What changes when air resistance is included?",
    "Horizontal velocity is no longer constant in the usual drag models; ideal projectile formulas should not be applied unchanged.",
  ],
  [
    "What are the velocity components at time t?",
    "vₓ = u cosθ and vᵧ = u sinθ − gt for an ideal projectile launched at θ above +x.",
  ],
  [
    "How do you find projectile speed at time t?",
    "v = √[(u cosθ)² + (u sinθ − gt)²], the magnitude of the horizontal and vertical velocity components.",
  ],
  [
    "What is the projectile's position vector at time t?",
    '<span class="vector-symbol">r</span> = x i + y j, where x = u cosθ·t and y = u sinθ·t − ½gt².',
  ],
  [
    "What does the magnitude of the position vector tell you?",
    '|<span class="vector-symbol">r</span>| = √(x² + y²) is straight-line distance from the chosen origin, not the length of the curved trajectory.',
  ],
  [
    "How is reverse relative velocity written?",
    '<span class="vector-symbol">v</span><sub>BA</sub> = <span class="vector-symbol">v</span><sub>B</sub> − <span class="vector-symbol">v</span><sub>A</sub> = −<span class="vector-symbol">v</span><sub>AB</sub>. Swap the order of subtraction.',
  ],
  [
    "What is time to cross a river at steering angle θ?",
    "t_cross = d/(v_boat cosθ) when θ is measured from straight across and v_boat is relative to the water.",
  ],
  [
    "How do you calculate river drift?",
    "drift = v_river·t_cross. For straight-across steering, t_cross = d/v_boat, so drift = v_river d/v_boat.",
  ],
  [
    "How do position and velocity connect by calculus?",
    "Differentiate position components: vₓ = dx/dt and vᵧ = dy/dt. Differentiate again for acceleration; an ideal projectile has (aₓ, aᵧ) = (0, −g).",
  ],
  [
    "What angle unit does the chapter's Python solver expect?",
    "Radians. Convert degree inputs before passing angles to its trigonometric formulas.",
  ],
];
function renderPlaneFlashCards() {
  const cards = planeFlashCards
    .map(
      ([question, answer], i) =>
        `<button class="flash-card" type="button" aria-pressed="false" aria-label="Flash card ${i + 1}: ${question}"><span class="flash-card-top"><span>FLASH CARD ${String(i + 1).padStart(2, "0")}</span><span aria-hidden="true">↻</span></span><span class="flash-front"><strong>${question}</strong><span class="flash-hint">Tap or click to reveal answer</span></span><span class="flash-back"><span class="flash-answer-label">ANSWER</span><span>${answer}</span></span></button>`,
    )
    .join("");
  return `<div class="resource-heading"><div><p class="formula-kicker">ACTIVE RECALL · CLASS 11</p><h3>Motion in a Plane Flash Cards</h3><p class="formula-subtitle">Try to answer first, then tap a card to reveal it.</p></div></div><div class="flash-card-grid">${cards}</div>`;
}
function renderPlaneExamPriorities() {
  return `<div class="resource-heading"><div><p class="formula-kicker">JEE MAIN + ADVANCED</p><h3>What to prioritise</h3><p class="formula-subtitle">Priorities are based on official syllabus scope and paper review, not a promised question count.</p></div></div><div class="priority-list">
    <article class="priority-card priority-high"><span class="priority-rank">01</span><div><div class="priority-title-row"><h4>Projectile motion: components and constraints</h4><span class="priority-badge">High</span></div><p>Resolve initial velocity, keep horizontal and vertical motion separate, then connect them through time. Practise same-level range, maximum height, flight time and speed/direction at a specified instant.</p></div></article>
    <article class="priority-card priority-high"><span class="priority-rank">02</span><div><div class="priority-title-row"><h4>Relative velocity and vector subtraction</h4><span class="priority-badge">High</span></div><p>Use a shared coordinate system for boats, rain/person and moving-object questions. The JEE syllabi explicitly include relative velocity in Kinematics/Mechanics.</p></div></article>
    <article class="priority-card priority-high"><span class="priority-rank">03</span><div><div class="priority-title-row"><h4>River crossing: time, drift and shortest path</h4><span class="priority-badge">High</span></div><p>Distinguish steering direction from the ground-relative resultant; find crossing time and lateral drift from velocity components.</p></div></article>
    <article class="priority-card priority-medium"><span class="priority-rank">04</span><div><div class="priority-title-row"><h4>Vector components and position/velocity magnitudes</h4><span class="priority-badge">Core</span></div><p>Move between component and magnitude-angle forms, preserve signs, and distinguish displacement magnitude from path length.</p></div></article>
    <article class="priority-card priority-medium"><span class="priority-rank">05</span><div><div class="priority-title-row"><h4>Non-ideal and combined projectile questions</h4><span class="priority-badge">Advanced</span></div><p>Be ready to combine projectile kinematics with another model. JEE Advanced 2025 included a projectile in a viscous medium; the chapter's current solver covers ideal motion, so drag needs separate equations.</p></div></article>
  </div><div class="priority-sources"><strong>Official references</strong><a href="https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2025/10/202510311323551056.pdf" target="_blank" rel="noreferrer">JEE Main 2026 syllabus · Kinematics</a><a href="https://jeeadv.ac.in/documents/IBEnglish_2026.pdf" target="_blank" rel="noreferrer">JEE Advanced 2026 syllabus · Mechanics</a><a href="https://jeeadv.ac.in/past_qps/2025_2_English.pdf" target="_blank" rel="noreferrer">JEE Advanced 2025 Paper 2 · projectile with viscous drag</a></div>`;
}
const newtonFormulaItems = [
  [
    "Newton's first law and equilibrium",
    "If the net force is zero, a body remains at rest or moves with constant velocity: ΣF = 0 ⇒ a = 0.",
  ],
  [
    "Newton's second law",
    "ΣF = dp/dt · For constant mass: ΣF = ma. Resolve forces along chosen axes and keep signs consistent.",
  ],
  [
    "Newton's third law",
    "F_AB = −F_BA · The action–reaction pair acts on two different bodies, so it does not cancel on one body's free-body diagram.",
  ],
  [
    "Weight and mass",
    "Weight: W = mg, vertically downward near Earth's surface · Mass is a property of the body; weight depends on the local gravitational field.",
  ],
  [
    "Normal reaction on a horizontal surface",
    "For a body with no vertical acceleration and no other vertical forces: N = mg. N is a contact force, not always equal to mg.",
  ],
  [
    "Normal reaction on a simple incline",
    "If no other force has a component perpendicular to the plane and there is no perpendicular acceleration: N = mg cosθ.",
  ],
  [
    "Static friction",
    "0 ≤ fₛ ≤ μₛN · Static friction adjusts to the needed value up to its limiting value fₛ,max = μₛN.",
  ],
  [
    "Kinetic friction",
    "fₖ = μₖN · It acts opposite the relative sliding direction between the contacting surfaces.",
  ],
  [
    "Friction on a simple incline",
    "For a block on an incline with no other perpendicular force: N = mg cosθ, so limiting static friction is μₛmg cosθ and kinetic-friction magnitude is μₖmg cosθ.",
  ],
  [
    "Gravity component along an incline",
    "Down the plane: F_g,∥ = mg sinθ · With no friction, a = g sinθ down the plane.",
  ],
  [
    "Block sliding down a rough incline",
    "With down the plane positive: a = g(sinθ − μₖcosθ), while it slides down. If this expression is negative, acceleration points up the plane.",
  ],
  [
    "Block moving up a rough incline",
    "While the block moves up, gravity's and friction's components both point down the plane: a_down = g(sinθ + μₖcosθ). This is the down-plane acceleration component.",
  ],
  [
    "Angle of repose",
    "At impending downward slip on an incline: μₛ = tanθ_r. This follows from mg sinθ_r = μₛmg cosθ_r.",
  ],
  [
    "Impulse and momentum",
    "p = mv · Impulse J = Δp = ∫F_net dt; for constant force, J = F_netΔt.",
  ],
  [
    "Average force during a time interval",
    "F_avg = Δp/Δt = (p_f − p_i)/(t_f − t_i) · Direction follows the signed momentum change.",
  ],
  [
    "Spring force",
    "For an ideal spring, F_s = −kx along the spring axis; magnitude = k|x|. The minus sign indicates restoring direction.",
  ],
  [
    "Static vertical spring extension",
    "At equilibrium for a hanging mass: kx = mg, so x = mg/k. This is the extension from the spring's natural length.",
  ],
  [
    "Spring extension on a smooth incline",
    "At equilibrium when the spring acts along the incline: kx = mg sinθ, so x = mg sinθ/k. Assumes no friction and no other force along the plane.",
  ],
  [
    "Elevator: apparent weight / normal force",
    "At rest or constant velocity: N = mg · Accelerating upward with magnitude a: N = m(g + a) · Accelerating downward: N = m(g − a).",
  ],
  [
    "Atwood machine: acceleration and tension",
    "For an ideal light string and frictionless pulley: a = |m₁ − m₂|g/(m₁ + m₂), T = 2m₁m₂g/(m₁ + m₂). The heavier mass accelerates downward.",
  ],
  [
    "Table block connected to a hanging mass",
    "For a smooth table, ideal string and pulley: a = m₂g/(m₁ + m₂), T = m₁m₂g/(m₁ + m₂), where m₂ hangs.",
  ],
  [
    "Connected blocks moving together",
    "For blocks that share acceleration a, treat them as one system: a = F_ext,net/(Σm). To find an internal contact force or tension, isolate one part and apply ΣF = ma.",
  ],
  [
    "Three bodies in contact on a smooth line",
    "For three blocks moving together under net external force F_t: F_t = (m₁ + m₂ + m₃)a. This gives the system acceleration; isolate a block or subgroup to find contact forces.",
  ],
  [
    "Tension in a uniformly heavy rope pulled at one end",
    "The source relation is T = F(x/L): for a uniform rope of length L accelerating under an end force F, tension varies with the length fraction x/L measured from the free end. Confirm the diagram's x-direction and force setup before applying it.",
  ],
  [
    "String-length constraint",
    "For an inextensible taut string, its total length is constant: L = constant. Differentiate the geometry-based length relation to get linked velocities, and differentiate again to get linked accelerations.",
  ],
  [
    "Velocity projection constraint from the chapter file",
    "The file's relation v₂ = v₁ cosθ applies when v₂ is the component of v₁ along the taut-string direction. The exact sign and angle depend on the pulley geometry.",
  ],
  [
    "Equal velocity projections for two string segments",
    "The file gives v₂ cosθ = v₁ cosβ. Use this only when the two velocity components are measured along the same inextensible-string direction, with signs chosen consistently from the geometry.",
  ],
  [
    "Pseudo force in a translating accelerating frame",
    "In a frame accelerating with a_frame, include F_pseudo = −m a_frame on each mass; then apply ΣF_real + F_pseudo = m a_relative.",
  ],
  [
    "Two masses on smooth inclines joined by an ideal string",
    "For m₁ on angle α and m₂ on angle β: a = g(m₁sinα − m₂sinβ)/(m₁ + m₂) if positive is chosen as m₁ down its plane; T = m₁m₂g(sinα + sinβ)/(m₁ + m₂). Angles are in radians in the Python solver.",
  ],
  [
    "Minimum pull to start a block sliding on a rough horizontal surface",
    "For a pull at an optimised upward angle: F_min = μₛmg/√(1 + μₛ²). The source file omits the normal-load factor mg, so its stored expression is dimensionally incomplete; use the corrected form here.",
  ],
];
function renderNewtonFormulaSheet() {
  const items = newtonFormulaItems
    .map(
      ([title, formula], i) =>
        `<li class="formula-item" style="animation-delay:${Math.min(i * 22, 360)}ms"><span class="formula-number">${i + 1}</span><div><h4>${title}</h4><p>${formula}</p></div></li>`,
    )
    .join("");
  return `<div class="formula-sheet-heading"><div><p class="formula-kicker">CLASS 11 · CHAPTER 4 · JEE MAIN + ADVANCED</p><h3>Laws of Motion</h3><p class="formula-subtitle">Numbered relations from the existing Newton's Laws chapter class, with sign conventions and assumptions.</p></div><button id="downloadFormulaPdf" class="download-sheet-btn" type="button"><span aria-hidden="true">↓</span> Download PDF</button></div><ol class="formula-list">${items}</ol><p class="formula-note"><strong>Use with care:</strong> Draw a separate free-body diagram for each body. Friction, normal reaction and tension depend on contact/string constraints. Pulley and connected-mass formulas assume ideal strings/pulleys unless stated otherwise. The string-projection formulas need the matching geometry and sign convention. The source file's minimum-pull expression omits mg; the sheet shows the dimensionally complete version.</p>`;
}
const newtonFlashCards = [
  [
    "What does Newton's first law say when ΣF = 0?",
    "Acceleration is zero: the body stays at rest or continues with constant velocity.",
  ],
  [
    "What is Newton's second law in its general form?",
    "ΣF = dp/dt. For constant mass, ΣF = ma.",
  ],
  [
    "Do action and reaction cancel each other on one free-body diagram?",
    "No. They act on different bodies; draw each force on the body it acts on.",
  ],
  [
    "Is static friction always μₛN?",
    "No. It adjusts from 0 to a maximum μₛN; equality holds at impending slip in the ideal model.",
  ],
  [
    "Which way does kinetic friction act?",
    "Opposite the relative sliding direction at the contact surface.",
  ],
  [
    "What is the normal force on a simple incline?",
    "N = mg cosθ only when there are no other perpendicular forces and perpendicular acceleration is zero.",
  ],
  [
    "What is acceleration down a rough incline while sliding down?",
    "With down-plane positive: a = g(sinθ − μₖcosθ).",
  ],
  [
    "What is the angle-of-repose relation?",
    "μₛ = tanθ_r at impending slip, under the simple block-on-incline model.",
  ],
  ["What is impulse?", "J = Δp = ∫F_net dt; for constant force, J = F_netΔt."],
  [
    "What does the minus sign in F_s = −kx mean?",
    "The spring force is restoring: it points opposite the displacement from equilibrium.",
  ],
  [
    "What is apparent weight in an elevator accelerating upward?",
    "The normal force is N = m(g + a), if the person remains in contact with the floor.",
  ],
  [
    "What is the Atwood acceleration magnitude?",
    "a = |m₁ − m₂|g/(m₁ + m₂) for ideal string and pulley; the heavier mass moves down.",
  ],
  [
    "How do you find tension in an Atwood machine?",
    "T = 2m₁m₂g/(m₁ + m₂), for the ideal two-mass setup.",
  ],
  [
    "How do you get velocity constraints for connected masses?",
    "Write the inextensible string's total length as a constant in terms of coordinates, then differentiate with respect to time.",
  ],
  [
    "What is pseudo force in an accelerating frame?",
    "F_pseudo = −m a_frame, opposite the frame's acceleration.",
  ],
  [
    "What is the weight of a body near Earth's surface?",
    "W = mg, directed vertically downward. Mass is unchanged if the local value of g changes.",
  ],
  [
    "When is the normal force on a horizontal surface equal to mg?",
    "When there is no vertical acceleration and no other vertical force. In general, find N from the perpendicular force equation.",
  ],
  [
    "What is acceleration while a block moves up a rough incline?",
    "With down-plane positive, a = g(sinθ + μₖcosθ); gravity and kinetic friction both point down the plane while the block slides up.",
  ],
  [
    "How do you calculate average force from momentum change?",
    "F_avg = Δp/Δt = (p_f − p_i)/(t_f − t_i), including the direction/sign of the momentum change.",
  ],
  [
    "How far does a hanging mass stretch an ideal vertical spring at equilibrium?",
    "kx = mg, so extension x = mg/k from the spring's natural length.",
  ],
  [
    "What is the equilibrium extension of a spring along a smooth incline?",
    "x = mg sinθ/k, if the spring is along the plane and there is no friction or other force along it.",
  ],
  [
    "What is apparent weight in an elevator accelerating downward?",
    "For downward acceleration a while the person stays in contact with the floor, N = m(g − a). At rest or constant velocity, N = mg.",
  ],
  [
    "What are acceleration and tension for a smooth table block plus hanging mass?",
    "For m₁ on the smooth table and m₂ hanging, with ideal string/pulley: a = m₂g/(m₁ + m₂), T = m₁m₂g/(m₁ + m₂).",
  ],
  [
    "How do you find the acceleration of three blocks moving together?",
    "Treat them as one system: F_ext,net = (m₁ + m₂ + m₃)a. Then isolate a block or subgroup to find internal contact forces.",
  ],
  [
    "What does T = F(x/L) describe for a heavy rope?",
    "For a uniform rope pulled at one end and accelerating, tension varies with the rope-length fraction x/L measured from the free end. Check the diagram's x-direction before using this source-specific relation.",
  ],
  [
    "What do the chapter's string velocity-projection constraints mean?",
    "For the matching pulley geometry, linked speeds have equal projections along a taut string, e.g. v₂ = v₁cosθ or v₂cosθ = v₁cosβ. Choose signs and angles from the diagram.",
  ],
  [
    "What are acceleration and tension for two masses on smooth inclines?",
    "For ideal string/pulley and angles α, β: signed a = g(m₁sinα − m₂sinβ)/(m₁ + m₂), taking m₁ down its plane positive; T = m₁m₂g(sinα + sinβ)/(m₁ + m₂).",
  ],
  [
    "What is the corrected minimum pull to start sliding on a rough horizontal surface?",
    "If the pull angle is optimised upward, F_min = μₛmg/√(1 + μₛ²). The Python source omits mg, so its stored expression is dimensionally incomplete.",
  ],
];
function renderNewtonFlashCards() {
  const cards = newtonFlashCards
    .map(
      ([question, answer], i) =>
        `<button class="flash-card" type="button" aria-pressed="false" aria-label="Flash card ${i + 1}: ${question}"><span class="flash-card-top"><span>FLASH CARD ${String(i + 1).padStart(2, "0")}</span><span aria-hidden="true">↻</span></span><span class="flash-front"><strong>${question}</strong><span class="flash-hint">Tap or click to reveal answer</span></span><span class="flash-back"><span class="flash-answer-label">ANSWER</span><span>${answer}</span></span></button>`,
    )
    .join("");
  return `<div class="resource-heading"><div><p class="formula-kicker">ACTIVE RECALL · CLASS 11</p><h3>Laws of Motion Flash Cards</h3><p class="formula-subtitle">Try to answer first, then tap a card to reveal it.</p></div></div><div class="flash-card-grid">${cards}</div>`;
}
function renderNewtonExamPriorities() {
  return `<div class="resource-heading"><div><p class="formula-kicker">JEE MAIN + ADVANCED</p><h3>What to prioritise</h3><p class="formula-subtitle">Syllabus-led priorities for revision, not a prediction of question count.</p></div></div><div class="priority-list">
    <article class="priority-card priority-high"><span class="priority-rank">01</span><div><div class="priority-title-row"><h4>Free-body diagrams and Newton's second law</h4><span class="priority-badge">High</span></div><p>Isolate each body, resolve forces on chosen axes, and use ΣF = ma. Practise connected systems where internal tensions cancel only after treating the bodies as one system.</p></div></article>
    <article class="priority-card priority-high"><span class="priority-rank">02</span><div><div class="priority-title-row"><h4>Static and kinetic friction on inclines</h4><span class="priority-badge">High</span></div><p>Choose friction direction from impending or actual relative motion. Distinguish fₛ ≤ μₛN from limiting friction fₛ = μₛN, then check whether the assumed motion is consistent.</p></div></article>
    <article class="priority-card priority-high"><span class="priority-rank">03</span><div><div class="priority-title-row"><h4>Strings, pulleys and contact constraints</h4><span class="priority-badge">High</span></div><p>Write the string-length constraint, derive linked accelerations, and combine it with a separate force equation for each mass. Ideal-string assumptions matter.</p></div></article>
    <article class="priority-card priority-medium"><span class="priority-rank">04</span><div><div class="priority-title-row"><h4>Elevators and accelerating frames</h4><span class="priority-badge">Core</span></div><p>Find apparent weight from the normal force; in a non-inertial frame include pseudo force opposite the frame acceleration.</p></div></article>
    <article class="priority-card priority-medium"><span class="priority-rank">05</span><div><div class="priority-title-row"><h4>Impulse, momentum and force-time variation</h4><span class="priority-badge">Core</span></div><p>Use impulse as the change in momentum and read it as signed area under a force-time graph when force varies.</p></div></article>
  </div><div class="priority-sources"><strong>Official references</strong><a href="https://jeemain.nta.nic.in/document/syllabus-2026/" target="_blank" rel="noreferrer">JEE Main 2026 syllabus · Laws of Motion</a><a href="https://jeeadv.ac.in/documents/IBEnglish_2026.pdf" target="_blank" rel="noreferrer">JEE Advanced 2026 syllabus · Newton's laws and friction</a></div>`;
}
const workEnergyFormulaItems = [
  [
    "Work by a constant force",
    "W = F s cosθ = F · displacement · θ is the angle between force and displacement. Work is positive, negative or zero according to the dot product.",
  ],
  [
    "Work by a variable force",
    "W = ∫ F · dr · In one dimension with a fixed angle: W = ∫[xᵢ→x_f] F(x)cosθ dx. Signed area under the Fₓ–x graph gives work.",
  ],
  [
    "Work done by gravity",
    "W_g = mg(hᵢ − h_f), taking h upward from a chosen reference. Gravity does positive work when the object moves downward.",
  ],
  [
    "Work done by kinetic friction",
    "W_f = −fₖs when friction has constant magnitude and opposes sliding over path length s. If friction changes, integrate F_f · dr.",
  ],
  [
    "Work done by an ideal spring",
    "W_spring = ½k(xᵢ² − x_f²) = −ΔU_spring · Here x is signed displacement from the natural/equilibrium length along the spring axis.",
  ],
  [
    "Kinetic energy",
    "K = ½mv² · K is a scalar and is non-negative; speed is the magnitude of velocity.",
  ],
  [
    "Momentum–kinetic-energy relation",
    "p² = 2mK, so |p| = √(2mK) and K = p²/(2m) for a non-relativistic particle of constant mass.",
  ],
  [
    "Work–energy theorem",
    "W_net = ΔK = K_f − K_i · This applies to the net work done by all forces on the particle/system being analysed.",
  ],
  [
    "Gravitational potential energy near Earth's surface",
    "U_g = mgh relative to a chosen zero-height reference, for approximately constant g. Only changes in U matter physically.",
  ],
  [
    "Spring potential energy",
    "U_spring = ½kx² for an ideal spring, with x measured from its natural/equilibrium length.",
  ],
  [
    "Mechanical energy conservation",
    "K_i + U_i = K_f + U_f when only conservative forces do work (or non-conservative work is zero). Otherwise W_noncons = Δ(K + U).",
  ],
  [
    "Average power",
    "P_avg = W/Δt · It can be negative when energy is transferred out of the chosen system.",
  ],
  [
    "Instantaneous power",
    "P = dW/dt = F · v = Fv cosθ · θ is the angle between force and velocity; use the dot product for vector directions.",
  ],
  [
    "Work from time-dependent power",
    "W = ∫[tᵢ→t_f] P(t)dt · Signed area under a power–time graph gives work/energy transferred.",
  ],
  [
    "Force from potential energy",
    "For a conservative force: F = −∇U. In one dimension, Fₓ = −dU/dx; the force points toward decreasing potential energy.",
  ],
  [
    "Equilibrium from potential energy",
    "In one dimension, equilibrium positions satisfy dU/dx = 0. Stable if U has a local minimum (U″ > 0); unstable at a local maximum (U″ < 0). If U″ = 0, inspect higher-order behaviour; the test is inconclusive.",
  ],
];
function renderWorkEnergyFormulaSheet() {
  const items = workEnergyFormulaItems
    .map(
      ([title, formula], i) =>
        `<li class="formula-item" style="animation-delay:${Math.min(i * 22, 360)}ms"><span class="formula-number">${i + 1}</span><div><h4>${title}</h4><p>${formula}</p></div></li>`,
    )
    .join("");
  return `<div class="formula-sheet-heading"><div><p class="formula-kicker">CLASS 11 · CHAPTER 5 · JEE MAIN + ADVANCED</p><h3>Work, Energy &amp; Power</h3><p class="formula-subtitle">Numbered relations from the existing chapter class, including variable-force, potential-energy and power helpers.</p></div><button id="downloadFormulaPdf" class="download-sheet-btn" type="button"><span aria-hidden="true">↓</span> Download PDF</button></div><ol class="formula-list">${items}</ol><p class="formula-note"><strong>Sign and reference conventions:</strong> Work uses force · displacement; height and spring displacement are measured from chosen references. The source gravity-work formula mgh assumes a downward displacement of magnitude h; the general signed form is shown above. The Python helper prints “p” in a few power messages, but the physical quantity and formula are power P.</p>`;
}
const workEnergyFlashCards = [
  [
    "How do you calculate work by a constant force?",
    "W = F s cosθ, where θ is the angle between force and displacement.",
  ],
  [
    "How do you calculate work by a position-dependent force?",
    "W = ∫ F · dr. In one dimension, integrate the force component along displacement over the position interval.",
  ],
  [
    "When is work positive, negative or zero?",
    "Positive if force has a component along displacement; negative if opposite; zero if perpendicular or there is no displacement.",
  ],
  [
    "What is work done by gravity between heights hᵢ and h_f?",
    "W_g = mg(hᵢ − h_f), with height measured upward. Gravity does positive work during downward motion.",
  ],
  [
    "What is work done by kinetic friction over distance s?",
    "W_f = −fₖs when its magnitude is constant and it opposes sliding.",
  ],
  [
    "What is the work done by a spring from xᵢ to x_f?",
    "W_spring = ½k(xᵢ² − x_f²) = −ΔU_spring.",
  ],
  [
    "State the work–energy theorem.",
    "Net work equals change in kinetic energy: W_net = K_f − K_i.",
  ],
  [
    "How are momentum and kinetic energy related?",
    "K = p²/(2m), or |p| = √(2mK), for a non-relativistic particle of constant mass.",
  ],
  [
    "What is gravitational potential energy near Earth's surface?",
    "U_g = mgh relative to a chosen zero-height level, when g is approximately constant.",
  ],
  [
    "What is the potential energy stored in an ideal spring?",
    "U_spring = ½kx², where x is displacement from the spring's natural/equilibrium length.",
  ],
  [
    "When is mechanical energy conserved?",
    "K + U stays constant when only conservative forces do work. More generally, W_noncons = Δ(K + U).",
  ],
  ["What is average power?", "P_avg = work/elapsed time = W/Δt."],
  [
    "What is instantaneous power delivered by a force?",
    "P = F · v = Fv cosθ, where θ is the angle between force and velocity.",
  ],
  [
    "How do you get work from a power-versus-time function?",
    "W = ∫P(t)dt over the time interval; signed area under the P–t graph is work.",
  ],
  [
    "How do you find a conservative force from potential energy?",
    "F = −∇U; in one dimension Fₓ = −dU/dx.",
  ],
  [
    "How do you identify equilibrium and stability from U(x)?",
    "Equilibrium requires U′ = 0. A local minimum is stable, a local maximum unstable; U″ = 0 alone does not decide stability.",
  ],
];
function renderWorkEnergyFlashCards() {
  const cards = workEnergyFlashCards
    .map(
      ([question, answer], i) =>
        `<button class="flash-card" type="button" aria-pressed="false" aria-label="Flash card ${i + 1}: ${question}"><span class="flash-card-top"><span>FLASH CARD ${String(i + 1).padStart(2, "0")}</span><span aria-hidden="true">↻</span></span><span class="flash-front"><strong>${question}</strong><span class="flash-hint">Tap or click to reveal answer</span></span><span class="flash-back"><span class="flash-answer-label">ANSWER</span><span>${answer}</span></span></button>`,
    )
    .join("");
  return `<div class="resource-heading"><div><p class="formula-kicker">ACTIVE RECALL · CLASS 11</p><h3>Work, Energy &amp; Power Flash Cards</h3><p class="formula-subtitle">Try to answer first, then tap a card to reveal it.</p></div></div><div class="flash-card-grid">${cards}</div>`;
}
function renderWorkEnergyExamPriorities() {
  return `<div class="resource-heading"><div><p class="formula-kicker">JEE MAIN + ADVANCED</p><h3>What to prioritise</h3><p class="formula-subtitle">Syllabus-led revision priorities, not a prediction of question count.</p></div></div><div class="priority-list">
    <article class="priority-card priority-high"><span class="priority-rank">01</span><div><div class="priority-title-row"><h4>Work by constant and variable forces</h4><span class="priority-badge">High</span></div><p>Use the force–displacement dot product, identify the sign of work, and integrate a position-dependent force or read signed area from an Fₓ–x graph.</p></div></article>
    <article class="priority-card priority-high"><span class="priority-rank">02</span><div><div class="priority-title-row"><h4>Work–energy theorem and changing speed</h4><span class="priority-badge">High</span></div><p>Relate net work to the change in kinetic energy; combine multiple forces and carefully track initial and final states.</p></div></article>
    <article class="priority-card priority-high"><span class="priority-rank">03</span><div><div class="priority-title-row"><h4>Conservation of mechanical energy</h4><span class="priority-badge">High</span></div><p>Choose a potential-energy reference, include kinetic and potential energy at both states, and account for friction or other non-conservative work when present.</p></div></article>
    <article class="priority-card priority-medium"><span class="priority-rank">04</span><div><div class="priority-title-row"><h4>Spring and gravitational potential energy</h4><span class="priority-badge">Core</span></div><p>Connect spring work to change in ½kx², and gravity work to the change in mgh; distinguish force work from potential-energy change.</p></div></article>
    <article class="priority-card priority-medium"><span class="priority-rank">05</span><div><div class="priority-title-row"><h4>Power and energy-time graphs</h4><span class="priority-badge">Core</span></div><p>Use P = F · v instantaneously, average power over an interval, or integrate P(t) to find transferred work.</p></div></article>
  </div><div class="priority-sources"><strong>Official references</strong><a href="https://jeemain.nta.nic.in/document/syllabus-2026/" target="_blank" rel="noreferrer">JEE Main 2026 syllabus · Work, Energy and Power</a><a href="https://jeeadv.ac.in/documents/IBEnglish_2026.pdf" target="_blank" rel="noreferrer">JEE Advanced 2026 syllabus · Kinetic and potential energy; work and power</a></div>`;
}
const comFormulaItems = [
  [
    "Centre of mass of point masses",
    '<span class="vector-symbol">R</span>_COM = (Σmᵢ<span class="vector-symbol">r</span>ᵢ)/(Σmᵢ) · In coordinates: X_COM = Σmᵢxᵢ/M, with analogous y and z components; M = Σmᵢ.',
  ],
  [
    "Centre of mass of a continuous body",
    '<span class="vector-symbol">R</span>_COM = (1/M)∫<span class="vector-symbol">r</span> dm · For uniform thin laminae or solids, mass elements can be replaced by area or volume elements.',
  ],
  [
    "Composite bodies and removed portions",
    "X_COM = Σmᵢxᵢ/Σmᵢ (and similarly for other coordinates). For uniform-density composite areas/volumes, use Aᵢ or Vᵢ as weights; represent a hole as a negative area/volume at its centroid.",
  ],
  [
    "Two masses separated by distance d",
    "If masses m and M lie on a line, their distances from the centre of mass are x_m = Md/(m+M) and x_M = md/(m+M). They lie on opposite sides and m x_m = M x_M.",
  ],
  [
    "Standard centre of mass: semicircle and hemisphere",
    "Uniform semicircular wire: 2R/π from the circle centre along its symmetry axis · Uniform semicircular lamina: 4R/(3π) · Thin hemispherical shell: R/2 from sphere centre · Solid hemisphere: 3R/8.",
  ],
  [
    "Standard centre of mass: cones",
    "Uniform thin conical shell: h/3 from the base along the axis · Uniform solid cone: h/4 from the base along the axis.",
  ],
  [
    "Standard centre of mass: circular arc and sector",
    "For a uniform arc subtending total angle 2θ, distance from centre = R sinθ/θ · For a uniform circular sector lamina of total angle 2θ, distance = 2R sinθ/(3θ). θ is the half-angle in radians.",
  ],
  [
    "Velocity and momentum of the centre of mass",
    '<span class="vector-symbol">V</span>_COM = (Σmᵢ<span class="vector-symbol">v</span>ᵢ)/M = <span class="vector-symbol">P</span>_total/M.',
  ],
  [
    "Acceleration and external force of a system",
    '<span class="vector-symbol">a</span>_COM = (Σmᵢ<span class="vector-symbol">a</span>ᵢ)/M = <span class="vector-symbol">F</span>_external/M · Internal forces cancel in the whole-system sum.',
  ],
  [
    "Boat–person or plank displacement",
    "If a person of mass m walks distance L relative to a boat/plank of mass M on frictionless water, the boat shifts by magnitude x = mL/(M+m), opposite the person's motion. The combined COM stays fixed horizontally.",
  ],
  [
    "Recoil when projectile speed is measured from ground",
    "For an initially stationary gun/body of mass M firing a projectile of mass m at ground-frame speed u: recoil speed = mu/M, opposite the projectile.",
  ],
  [
    "Recoil when projectile speed is relative to the gun",
    "If u is the projectile's speed relative to the recoiling body, recoil speed = mu/(M+m), opposite the projectile. This follows from momentum conservation and relative velocity.",
  ],
  [
    "Two-particle velocities in the centre-of-mass frame",
    "For signed 1D velocities: v₁,COM = m₂(v₁−v₂)/(m₁+m₂), v₂,COM = m₁(v₂−v₁)/(m₁+m₂). Their total momentum in this frame is zero.",
  ],
  [
    "Kinetic-energy decomposition for two particles",
    "K_total = ½(m₁+m₂)V_COM² + ½μ(v₁−v₂)², where μ = m₁m₂/(m₁+m₂) is the reduced mass. The first term is COM motion; the second is relative motion.",
  ],
  [
    "Momentum conservation in a 1D collision",
    "If net external impulse during collision is negligible: m₁u₁ + m₂u₂ = m₁v₁ + m₂v₂. Use signed velocities along one chosen axis.",
  ],
  [
    "Coefficient of restitution",
    "e = (separation speed along line of impact)/(approach speed along line of impact) = (v₂−v₁)/(u₁−u₂) for the source's 1D sign convention; 0 ≤ e ≤ 1 for ordinary passive collisions.",
  ],
  [
    "Final velocities in a 1D collision",
    "v₁ = [(m₁−em₂)u₁ + (1+e)m₂u₂]/(m₁+m₂) · v₂ = [(m₂−em₁)u₂ + (1+e)m₁u₁]/(m₁+m₂). Assumes negligible external impulse.",
  ],
  [
    "Perfectly inelastic collision",
    "The bodies stick and share V = (m₁u₁ + m₂u₂)/(m₁+m₂). Momentum is conserved, but kinetic energy generally is not.",
  ],
  [
    "Kinetic-energy loss in a 1D collision",
    "ΔK_loss = ½μ(1−e²)(u₁−u₂)², where μ = m₁m₂/(m₁+m₂). Assumes an isolated 1D collision and the usual restitution model.",
  ],
  [
    "Energy in an elastic collision",
    "For e = 1, relative kinetic energy ½μ(u₁−u₂)² is conserved; the COM kinetic energy ½(m₁+m₂)V_COM² is unchanged. This relative energy is not energy lost.",
  ],
  [
    "Maximum compression of a spring between two masses",
    "For two masses interacting only through an ideal spring, maximum compression x_max = |v₁−v₂|√(μ/k), where μ = m₁m₂/(m₁+m₂); their relative speed is zero at maximum compression.",
  ],
  [
    "Explosion of a body initially at rest",
    "For two fragments with equal and opposite momentum p: K_total = p²/(2m₁)+p²/(2m₂) = p²(m₁+m₂)/(2m₁m₂). Total momentum remains zero.",
  ],
  [
    "Ballistic pendulum: bullet embeds in a block",
    "Immediately after impact V = mu/(M+m). If the combined mass rises by height h, ½(M+m)V² = (M+m)gh, so h = V²/(2g). Momentum applies during impact; mechanical energy applies during the subsequent rise.",
  ],
  [
    "Repeated vertical bounces",
    "For constant restitution e and upward rebound speed u: after n impacts, rebound speed = eⁿu, rebound height = e²ⁿu²/(2g), and each flight interval scales as t_n = eⁿt_i. The infinite total time after the initial rebound is 2u/[g(1−e)] for 0 ≤ e < 1.",
  ],
  [
    "Infinite total distance for repeated bounces",
    "Starting with upward speed u and counting the initial rise and all later up/down travel: D_total = u²(1+e²)/[2g(1−e²)] for 0 ≤ e < 1.",
  ],
  [
    "Projectile rebound from a horizontal surface",
    "If impact is at ground level, horizontal velocity is unchanged and vertical velocity reverses and scales by e. After n identical bounces: h_n = e²ⁿh_i, R_n = eⁿR_i, and tanα_n = eⁿtanθ for angles from horizontal, assuming no air resistance.",
  ],
];
function renderComFormulaSheet() {
  const items = comFormulaItems
    .map(
      ([title, formula], i) =>
        `<li class="formula-item" style="animation-delay:${Math.min(i * 22, 360)}ms"><span class="formula-number">${i + 1}</span><div><h4>${title}</h4><p>${formula}</p></div></li>`,
    )
    .join("");
  return `<div class="formula-sheet-heading"><div><p class="formula-kicker">CLASS 11 · CHAPTER 6 · JEE MAIN + ADVANCED</p><h3>System of Particles &amp; Centre of Mass</h3><p class="formula-subtitle">Centre of mass, recoil, collisions and repeated-bounce relations from the existing chapter class.</p></div><button id="downloadFormulaPdf" class="download-sheet-btn" type="button"><span aria-hidden="true">↓</span> Download PDF</button></div><ol class="formula-list">${items}</ol><p class="formula-note"><strong>Sign and model notes:</strong> Use signed coordinates and velocities. Collision formulas assume negligible external impulse; standard shapes assume uniform density and symmetry. I reviewed all 41 source formula objects. The source entries <code>Force_Analysis</code>, <code>Max_Compression_in_spring_Force</code>, <code>Velocity_of_body_and_wedge_after_being_separated</code>, <code>Velocity_of_block_after_separation</code>, <code>Oblique_Collision_on_horizontal_ground</code>, <code>Oblique_Collision_Incline</code>, and <code>Projectile_Motion_with_collision_imp_case</code> lack enough setup or have inconsistent relations, so I have not presented them as reliable general formulas. The helper <code>Com_from_Moi</code> finds stationary points of a moment-of-inertia expression; it does not in general determine a body's centre of mass. The source's “after n bounces” total-time and distance expressions are infinite-series totals, not finite-n totals.</p>`;
}
const comFlashCards = [
  [
    "How do you find the centre of mass of point particles?",
    '<span class="vector-symbol">R</span>_COM = (Σmᵢ<span class="vector-symbol">r</span>ᵢ)/(Σmᵢ). Calculate each coordinate with the same mass-weighted average.',
  ],
  [
    "How do you treat a hole in a composite lamina?",
    "Use its area as a negative contribution at the hole's centroid, then divide the signed first moment by the signed total area.",
  ],
  [
    "Where is the COM of two masses separated by distance d?",
    "The distances are inversely proportional to the masses: x_m = Md/(m+M), x_M = md/(m+M), on opposite sides.",
  ],
  [
    "What is the COM of a semicircular wire and a semicircular lamina?",
    "Along the symmetry axis from circle centre: wire 2R/π; lamina 4R/(3π).",
  ],
  [
    "Where is the COM of a thin hemispherical shell and a solid hemisphere?",
    "Along the symmetry axis from sphere centre: shell R/2; solid hemisphere 3R/8.",
  ],
  [
    "Where is the COM of a hollow and solid cone?",
    "Along the axis from the base: thin hollow conical shell h/3; uniform solid cone h/4.",
  ],
  [
    "What are the COM distances for a circular arc and sector of total angle 2θ?",
    "Uniform arc: R sinθ/θ. Uniform sector lamina: 2R sinθ/(3θ). Here θ is the half-angle in radians.",
  ],
  [
    "How are COM velocity and total momentum related?",
    '<span class="vector-symbol">V</span>_COM = <span class="vector-symbol">P</span>_total/M.',
  ],
  [
    "What determines the acceleration of a system's COM?",
    '<span class="vector-symbol">a</span>_COM = <span class="vector-symbol">F</span>_external/M; internal forces cancel in the whole-system sum.',
  ],
  [
    "Why does a boat move when a person walks on it?",
    "With no external horizontal force, the system COM stays fixed. If the person moves distance L relative to boat mass M, boat mass M shifts by mL/(M+m) in the opposite direction.",
  ],
  [
    "How does recoil speed depend on the projectile's speed reference frame?",
    "Ground-frame projectile speed u: recoil magnitude mu/M. Speed u relative to the recoiling body: mu/(M+m). Directions are opposite.",
  ],
  [
    "What is the total momentum in the COM frame?",
    "Zero. For two masses, their COM-frame momenta are equal in magnitude and opposite in direction.",
  ],
  [
    "How does two-particle kinetic energy split into COM and relative motion?",
    "K = ½(m₁+m₂)V_COM² + ½μ(v₁−v₂)², with reduced mass μ = m₁m₂/(m₁+m₂).",
  ],
  [
    "What is conserved during an isolated collision?",
    "Total linear momentum. Kinetic energy is conserved only for an elastic collision.",
  ],
  [
    "What does coefficient of restitution measure?",
    "Relative separation speed divided by relative approach speed along the line of impact; e = 1 elastic, e = 0 perfectly inelastic.",
  ],
  [
    "What is the shared velocity after a perfectly inelastic collision?",
    "V = (m₁u₁ + m₂u₂)/(m₁+m₂), from momentum conservation.",
  ],
  [
    "What is kinetic-energy loss for a 1D collision with restitution e?",
    "½μ(1−e²)(u₁−u₂)², with μ = m₁m₂/(m₁+m₂).",
  ],
  [
    "When is relative kinetic energy stored in a spring at maximum compression?",
    "When the two masses have the same instantaneous velocity. Then x_max = |v₁−v₂|√(μ/k).",
  ],
  [
    "How does a ballistic pendulum solve a bullet-block event?",
    "Conserve momentum during the short impact to find combined speed, then conserve mechanical energy during the rise to find height.",
  ],
  [
    "How does rebound speed change after n identical bounces?",
    "v_n = eⁿu; rebound height scales as e²ⁿ. For total infinite bounce time/distance, require 0 ≤ e < 1.",
  ],
  [
    "What are the total time and distance for infinitely many vertical bounces?",
    "For initial upward speed u and 0 ≤ e < 1: T_total = 2u/[g(1−e)] and D_total = u²(1+e²)/[2g(1−e²)]. These are infinite-series totals, not finite-n totals.",
  ],
  [
    "How do repeated projectile rebounds scale on a horizontal floor?",
    "With no air resistance, horizontal speed is unchanged and vertical rebound speed is multiplied by e. After n bounces: h_n = e²ⁿh_i, range R_n = eⁿR_i, and tanα_n = eⁿtanθ for angles from horizontal.",
  ],
  [
    "What happens to momentum and kinetic energy in an explosion from rest?",
    "Total momentum remains zero, so fragment momenta are equal and opposite. Their kinetic energies add: K_total = p²/(2m₁) + p²/(2m₂). The released internal energy becomes kinetic energy (and other forms).",
  ],
];
function renderComFlashCards() {
  const cards = comFlashCards
    .map(
      ([question, answer], i) =>
        `<button class="flash-card" type="button" aria-pressed="false" aria-label="Flash card ${i + 1}: ${question}"><span class="flash-card-top"><span>FLASH CARD ${String(i + 1).padStart(2, "0")}</span><span aria-hidden="true">↻</span></span><span class="flash-front"><strong>${question}</strong><span class="flash-hint">Tap or click to reveal answer</span></span><span class="flash-back"><span class="flash-answer-label">ANSWER</span><span>${answer}</span></span></button>`,
    )
    .join("");
  return `<div class="resource-heading"><div><p class="formula-kicker">ACTIVE RECALL · CLASS 11</p><h3>Centre of Mass &amp; Collisions Flash Cards</h3><p class="formula-subtitle">Try to answer first, then tap a card to reveal it.</p></div></div><div class="flash-card-grid">${cards}</div>`;
}
function renderComExamPriorities() {
  return `<div class="resource-heading"><div><p class="formula-kicker">JEE MAIN + ADVANCED</p><h3>What to prioritise</h3><p class="formula-subtitle">Priorities follow official syllabus coverage; they do not predict question counts.</p></div></div><div class="priority-list">
    <article class="priority-card priority-high"><span class="priority-rank">01</span><div><div class="priority-title-row"><h4>Centre of mass and composite bodies</h4><span class="priority-badge">High</span></div><p>Use mass-weighted coordinates, symmetry and signed area/volume for holes. Know standard centroid locations and distinguish the body's COM from its geometric centre.</p></div></article>
    <article class="priority-card priority-high"><span class="priority-rank">02</span><div><div class="priority-title-row"><h4>COM motion, momentum and recoil</h4><span class="priority-badge">High</span></div><p>Apply V_COM = P_total/M and M a_COM = F_external. Practise recoil, explosions and boat/person systems with clearly stated velocity frames.</p></div></article>
    <article class="priority-card priority-high"><span class="priority-rank">03</span><div><div class="priority-title-row"><h4>One-dimensional elastic and inelastic collisions</h4><span class="priority-badge">High</span></div><p>Conserve momentum, use restitution with a consistent sign convention, and check kinetic-energy conservation only when e = 1.</p></div></article>
    <article class="priority-card priority-medium"><span class="priority-rank">04</span><div><div class="priority-title-row"><h4>COM frame and reduced mass</h4><span class="priority-badge">Core</span></div><p>Separate centre-of-mass motion from relative motion to simplify two-body collision and spring-compression problems.</p></div></article>
    <article class="priority-card priority-medium"><span class="priority-rank">05</span><div><div class="priority-title-row"><h4>Impulse and repeated rebounds</h4><span class="priority-badge">Core</span></div><p>Use momentum change over short interactions and geometric scaling by coefficient of restitution for repeated vertical bounces.</p></div></article>
  </div><div class="priority-sources"><strong>Official references</strong><a href="https://jeemain.nta.nic.in/document/syllabus-2026/" target="_blank" rel="noreferrer">JEE Main 2026 syllabus · Centre of Mass and collisions</a><a href="https://jeeadv.ac.in/documents/IBEnglish_2026.pdf" target="_blank" rel="noreferrer">JEE Advanced 2026 syllabus · Systems, COM, impulse and collisions</a></div>`;
}
const rotationFormulaItems = [
  [
    "Moment of inertia: discrete and continuous bodies",
    "I = Σmᵢrᵢ² · For a continuous distribution, I = ∫r²dm. The perpendicular distance r is measured from the chosen axis.",
  ],
  [
    "Thin rod about a central or end axis",
    "For an axis through the centre making angle θ with the rod: I = ML²sin²θ/12 · Through an end with the same orientation: I = ML²sin²θ/3. For an axis perpendicular to the rod, set θ = 90°.",
  ],
  [
    "Ring and disc about symmetry axis",
    "Thin ring: I = MR² · Uniform disc: I = MR²/2. Both axes pass through the centre and are perpendicular to the plane.",
  ],
  [
    "Triangle, cone and sphere moments of inertia",
    "Uniform triangular lamina about its base: I = MH²/6 · Solid cone about symmetry axis: 3MR²/10 · Thin conical shell about symmetry axis: MR²/2 · Thin spherical shell about a diameter: 2MR²/3 · Solid sphere about a diameter: 2MR²/5.",
  ],
  [
    "Ring and disc about a diameter",
    "Thin ring: I = MR²/2 · Uniform disc: I = MR²/4. The diameter axes lie in the plane and pass through the centre.",
  ],
  [
    "Tangential axes for ring, disc and sphere",
    "Use the parallel-axis theorem from the matching central axis: ring tangent perpendicular to plane 2MR²; ring tangent in plane 3MR²/2; disc tangent perpendicular to plane 3MR²/2; disc tangent in plane 5MR²/4; solid sphere tangent 7MR²/5; thin spherical shell tangent 5MR²/3.",
  ],
  [
    "Rectangular and square lamina",
    "Rectangle about centre, perpendicular to plane: I = M(L²+B²)/12 · Square of side L about centre perpendicular to plane: ML²/6 · Square about a centre diagonal in its plane: ML²/12.",
  ],
  [
    "Rectangular lamina about in-plane axes",
    "Through the centre, parallel to side L: I = MB²/12; parallel to side B: I = ML²/12 · Through an edge parallel to L: I = MB²/3; through an edge parallel to B: I = ML²/3.",
  ],
  [
    "Cuboid and cube about central axes",
    "Cuboid through its centre along axes parallel to its edges: Iₓ = M(B²+H²)/12, Iᵧ = M(L²+H²)/12, I_z = M(L²+B²)/12. Cube side L: I_centre = ML²/6; a parallel axis through a vertex has I = 2ML²/3.",
  ],
  [
    "Cylinder about longitudinal, transverse and tangent axes",
    "Thin hollow cylinder about its length axis: MR² · Solid cylinder about its length axis: MR²/2 · Hollow cylinder about a transverse central axis: M(L²/12 + R²/2) · Hollow cylinder about a transverse axis through one end: M(L²/3 + R²/2) · Solid cylinder about a transverse central axis: M(L²/12 + R²/4) · Solid cylinder about a tangent axis parallel to its length: 3MR²/2.",
  ],
  [
    "Parallel-axis theorem",
    "I = I_COM + Md², where the new axis is parallel to a centre-of-mass axis and separated by perpendicular distance d.",
  ],
  [
    "Perpendicular-axis theorem",
    "For a planar lamina in the xy-plane: I_z = I_x + I_y, where all three axes meet at one point and z is perpendicular to the plane.",
  ],
  [
    "Radius of gyration",
    "I = Mk², so k = √(I/M). Examples: thin rod about centre k²=L²/12; about end L²/3 · disc R²/2 · ring R².",
  ],
  [
    "Torque",
    '<span class="vector-symbol">τ</span> = <span class="vector-symbol">r</span> × <span class="vector-symbol">F</span> · Magnitude τ = rF sinθ, where θ is the angle between lever-arm vector r and force F.',
  ],
  [
    "Rotational form of Newton's second law",
    "For rotation about a fixed axis with constant I: Στ = Iα. In general, torque about an origin is dL/dt.",
  ],
  [
    "Rotational kinetic energy",
    "K_rot = ½Iω² for a rigid body rotating about the stated axis.",
  ],
  [
    "Angular momentum",
    "For a particle: L = r × p, with magnitude rp sinθ · For a rigid body about a fixed principal axis: L = Iω.",
  ],
  [
    "Angular impulse",
    "ΔL = ∫τ dt · The signed/angular impulse equals the change in angular momentum about the same axis.",
  ],
  [
    "Angular momentum of a translating and rotating rigid body",
    "About an origin O: L_O = I_COMω + r_COM × Mv_COM, with vector directions and the inertia tensor handled consistently.",
  ],
  [
    "Conservation of angular momentum",
    "If net external torque about an axis is zero: L_i = L_f. For fixed-axis rotation with I changing, I_iω_i = I_fω_f.",
  ],
  [
    "No-slip rolling constraint",
    "At contact with a stationary surface: v_COM = Rω and a_COM = Rα in magnitude. The contact point is instantaneously at rest relative to the surface.",
  ],
  [
    "Belt or string connecting two rotating pulleys",
    "With no slip and a common belt speed: R₁ω₁ = R₂ω₂ in magnitude. Use signs from the actual rotation directions.",
  ],
  [
    "Velocity of any point on a rolling body",
    "v_P = v_COM + ω × r_P/COM · Use vector addition; speeds do not generally add as scalars.",
  ],
  [
    "Rolling between moving surfaces",
    "No slip means the body's contact-point velocity equals the local surface velocity. With signed horizontal velocities and CCW-positive ω: v_bottom = v_COM − Rω; v_top = v_COM + Rω.",
  ],
  [
    "Total kinetic energy of a rolling body",
    "K = ½Mv_COM² + ½I_COMω². Under pure rolling, K = ½Mv²(1 + k²/R²), where k² = I_COM/M.",
  ],
  [
    "Rolling down a fixed incline",
    "For a body rolling without slipping, a = g sinθ/[1 + k²/R²]. From rest over distance L: t = √[2L/a], and after vertical drop h: v = √[2gh/(1+k²/R²)]. Static friction must be sufficient to prevent slipping.",
  ],
  [
    "Required static friction on a rolling incline",
    "For the standard body rolling down without slipping: f = Mg sinθ·(k²/R²)/(1+k²/R²), directed up the incline; μ_s,required = tanθ·(k²/R²)/(1+k²/R²).",
  ],
  [
    "Combining two co-axial rotating discs",
    "With no external torque: (I₁+I₂)ω_f = I₁ω₁ + I₂ω₂ using signed angular velocities. Kinetic-energy loss on joining = ½[I₁I₂/(I₁+I₂)](ω₁−ω₂)².",
  ],
  [
    "Person jumping from or landing on a rotating disc",
    "If a person of mass m at radius r carries angular momentum magnitude mvr and jumps to the ground, the disc's angular momentum changes by the opposite amount: |Δω_disc| = mvr/I. If the person lands and sticks to a stationary platform, ω_f = mvr/(I+mr²).",
  ],
  [
    "Collision of a particle with a hinged rod",
    "For impact at distance ℓ from the hinge, conserve angular momentum about the hinge during the short impact. If a particle sticks, I_after = I_rod,hinge + mℓ²; if it stops at impact, only rod rotation remains.",
  ],
  [
    "Toppling threshold for a rectangular body",
    "For a horizontal force F applied at height h and base width L, impending rotation about the lower edge occurs at Fh = Mg(L/2), so F = MgL/(2h). Assumes level ground and no sliding first.",
  ],
];
function renderRotationFormulaSheet() {
  const items = rotationFormulaItems
    .map(
      ([title, formula], i) =>
        `<li class="formula-item" style="animation-delay:${Math.min(i * 22, 360)}ms"><span class="formula-number">${i + 1}</span><div><h4>${title}</h4><p>${formula}</p></div></li>`,
    )
    .join("");
  return `<div class="formula-sheet-heading"><div><p class="formula-kicker">CLASS 11 · CHAPTER 7 · JEE MAIN + ADVANCED</p><h3>Rotational Motion</h3><p class="formula-subtitle">Numbered moment-of-inertia, torque, angular-momentum and rolling relations from the chapter file.</p></div><button id="downloadFormulaPdf" class="download-sheet-btn" type="button"><span aria-hidden="true">↓</span> Download PDF</button></div><ol class="formula-list">${items}</ol><p class="formula-note"><strong>Axis and source notes:</strong> Every moment of inertia depends on its axis; use the axis descriptions above. The source's rod formulas use θ between rod and axis. <code>MOI_of_Rectangular_Plate</code> lacks an axis/second side dimension, while <code>MOI_Rectangular_Lamina_along_sides</code> and <code>MOI_Rectangular_Lamina_perp_along_edge_center</code> have ambiguous labels or an incorrect edge-axis expression; corrected standard cases are shown here. The transverse-axis entries for the solid cylinder are kept distinct from its tangent axis. The source's <code>Collision_Problem_ball_hits_rod_no_hinge</code> equations lack enough setup to establish whether they are general. The helper <code>Com_from_Moi</code> does not determine a centre of mass. No-slip and fixed-axis equations apply only under their stated constraints.</p>`;
}
const rotationFlashCards = [
  [
    "How is moment of inertia defined for point masses?",
    "I = Σmᵢrᵢ², where rᵢ is perpendicular distance from the chosen axis.",
  ],
  ["How do you calculate I for a continuous body?", "I = ∫r²dm."],
  [
    "What is the parallel-axis theorem?",
    "I = I_COM + Md² for parallel axes separated by perpendicular distance d.",
  ],
  [
    "When can you use the perpendicular-axis theorem?",
    "For a planar lamina: I_z = I_x + I_y, with all axes through one point and z perpendicular to the plane.",
  ],
  [
    "What is I of a rod about its centre and end, perpendicular to the rod?",
    "Centre: ML²/12. End: ML²/3.",
  ],
  [
    "What is I of a ring and disc about the central perpendicular axis?",
    "Ring: MR². Disc: MR²/2.",
  ],
  [
    "What is I of a solid sphere and thin shell about a diameter?",
    "Solid sphere: 2MR²/5. Thin shell: 2MR²/3.",
  ],
  [
    "What are standard I values for a triangle, cone and sphere?",
    "Triangle about its base: MH²/6. Solid cone about its axis: 3MR²/10. Thin conical shell: MR²/2. Solid sphere: 2MR²/5.",
  ],
  [
    "What is I of a hollow cylinder and solid cylinder about their long axes?",
    "Thin hollow cylinder: MR². Solid cylinder: MR²/2.",
  ],
  [
    "What is I of a cuboid about its three central axes?",
    "For side lengths L, B, H: I_x=M(B²+H²)/12, I_y=M(L²+H²)/12, I_z=M(L²+B²)/12.",
  ],
  [
    "How do you get the moment of inertia about a tangent axis?",
    "Apply the parallel-axis theorem: I_tangent = I_centre + Md². For a circular body's tangent axis, d=R.",
  ],
  ["What is the radius of gyration?", "I = Mk², so k = √(I/M)."],
  [
    "What is I of a rectangular lamina about central in-plane axes?",
    "Parallel to side L: MB²/12. Parallel to side B: ML²/12. For edge axes, replace the divisor 12 with 3 and use the perpendicular side dimension.",
  ],
  ["How do you calculate torque?", "τ = r × F; magnitude τ = rF sinθ."],
  [
    "When is Στ = Iα valid?",
    "For net torque about a fixed axis when I about that axis is constant.",
  ],
  ["What is angular momentum of a particle?", "L = r × p; magnitude rp sinθ."],
  [
    "When is angular momentum conserved?",
    "When the net external torque about the chosen axis is zero.",
  ],
  ["What is angular impulse?", "ΔL = ∫τdt about the same axis."],
  ["What is rotational kinetic energy?", "K_rot = ½Iω²."],
  [
    "What is the no-slip condition on a stationary surface?",
    "v_COM = Rω; the contact point is instantaneously at rest relative to the surface.",
  ],
  [
    "How do you tell whether a rolling body is slipping?",
    "Pure rolling requires the contact-point velocity relative to the surface to be zero. On a fixed surface, compare signed v_COM and Rω; they must match.",
  ],
  [
    "How are angular speeds related for two pulleys connected by a no-slip belt?",
    "R₁ω₁ = R₂ω₂ in magnitude. Rotation signs depend on the belt routing.",
  ],
  [
    "What are top and bottom contact velocities for a rolling wheel?",
    "With CCW-positive ω: v_bottom = v_COM − Rω; v_top = v_COM + Rω. At a stationary bottom contact, set v_bottom = 0.",
  ],
  [
    "How do you find a point's velocity on a rotating body?",
    "v_P = v_COM + ω × r_P/COM. Use vector addition.",
  ],
  [
    "What is total kinetic energy in pure rolling?",
    "K = ½Mv² + ½I_COMω² = ½Mv²(1+k²/R²).",
  ],
  [
    "How does a body accelerate down a rolling incline?",
    "a = g sinθ/(1+k²/R²), if it rolls without slipping.",
  ],
  [
    "How does friction act when a wheel starts with slipping?",
    "Friction opposes the relative motion of the contact point against the surface. Use the signed contact-point velocity to decide its direction; once pure rolling begins, v_COM = Rω.",
  ],
  [
    "How do two co-axial discs settle after coupling?",
    "ω_f = (I₁ω₁ + I₂ω₂)/(I₁+I₂), using signed angular velocities.",
  ],
  [
    "What is the skater relation when arms are pulled in?",
    "With negligible external torque: I₁ω₁ = I₂ω₂. Decreasing I increases angular speed while angular momentum stays fixed.",
  ],
  [
    "What happens to kinetic energy when discs couple?",
    "It may decrease; ΔK_loss = ½[I₁I₂/(I₁+I₂)](ω₁−ω₂)².",
  ],
  [
    "How do you analyse a particle hitting a hinged rod?",
    "Conserve angular momentum about the hinge during the short impact. If it sticks at distance ℓ, add mℓ² to the rod's I.",
  ],
  [
    "How does landing on a rotating platform change its angular speed?",
    "If the person of mass m arrives with angular momentum mvr and sticks at radius r, conserve angular momentum: ω_f = mvr/(I_platform + mr²), if the platform starts at rest.",
  ],
  [
    "What force just topples a block before it slides?",
    "Fh = Mg(L/2), so F = MgL/(2h), for a horizontal pull at height h.",
  ],
];
function renderRotationFlashCards() {
  const cards = rotationFlashCards
    .map(
      ([question, answer], i) =>
        `<button class=\"flash-card\" type=\"button\" aria-pressed=\"false\" aria-label=\"Flash card ${i + 1}: ${question}\"><span class=\"flash-card-top\"><span>FLASH CARD ${String(i + 1).padStart(2, "0")}</span><span aria-hidden=\"true\">↻</span></span><span class=\"flash-front\"><strong>${question}</strong><span class=\"flash-hint\">Tap or click to reveal answer</span></span><span class=\"flash-back\"><span class=\"flash-answer-label\">ANSWER</span><span>${answer}</span></span></button>`,
    )
    .join("");
  return `<div class=\"resource-heading\"><div><p class=\"formula-kicker\">ACTIVE RECALL · CLASS 11</p><h3>Rotational Motion Flash Cards</h3><p class=\"formula-subtitle\">Try to answer first, then tap a card to reveal it.</p></div></div><div class=\"flash-card-grid\">${cards}</div>`;
}
function renderRotationExamPriorities() {
  return `<div class=\"resource-heading\"><div><p class=\"formula-kicker\">JEE MAIN + ADVANCED</p><h3>What to prioritise</h3><p class=\"formula-subtitle\">Syllabus-led priorities, cross-checked against official papers; not a prediction of question count.</p></div></div><div class=\"priority-list\">
    <article class=\"priority-card priority-high\"><span class=\"priority-rank\">01</span><div><div class=\"priority-title-row\"><h4>Moment of inertia and axis theorems</h4><span class=\"priority-badge\">High</span></div><p>Know standard bodies, identify the axis, and apply parallel/perpendicular-axis theorems only when their geometry permits.</p></div></article>
    <article class=\"priority-card priority-high\"><span class=\"priority-rank\">02</span><div><div class=\"priority-title-row\"><h4>Torque and angular momentum</h4><span class=\"priority-badge\">High</span></div><p>Choose a pivot that simplifies unknown forces, track direction, and check external torque before conserving angular momentum.</p></div></article>
    <article class=\"priority-card priority-high\"><span class=\"priority-rank\">03</span><div><div class=\"priority-title-row\"><h4>Rolling without slipping</h4><span class=\"priority-badge\">High</span></div><p>Combine translation, rotation, contact-point constraints and energy. Official Advanced papers include multi-body rolling setups.</p></div></article>
    <article class=\"priority-card priority-medium\"><span class=\"priority-rank\">04</span><div><div class=\"priority-title-row\"><h4>Angular collisions and coupled bodies</h4><span class=\"priority-badge\">Core</span></div><p>Conserve angular momentum about a suitable point during a short impact; use energy afterward only when losses are absent.</p></div></article>
    <article class=\"priority-card priority-medium\"><span class=\"priority-rank\">05</span><div><div class=\"priority-title-row\"><h4>Rotational energy, friction and toppling</h4><span class=\"priority-badge\">Core</span></div><p>Include translational and rotational kinetic energy, and compare slipping and toppling thresholds.</p></div></article>
  </div><div class=\"priority-sources\"><strong>Official references</strong><a href=\"https://jeemain.nta.nic.in/document/syllabus-2027/\" target=\"_blank\" rel=\"noreferrer\">JEE Main 2027 syllabus · Rotational Motion</a><a href=\"https://jeeadv.ac.in/documents/IBEnglish_2026.pdf\" target=\"_blank\" rel=\"noreferrer\">JEE Advanced 2026 syllabus · Rigid bodies, torque and rolling</a><a href=\"https://jeeadv.ac.in/documents/p1_solutions_final.pdf\" target=\"_blank\" rel=\"noreferrer\">JEE Advanced 2026 Paper 1 official solutions · Rolling disks</a><a href=\"https://www.jeeadv.ac.in/past_qps/2025_1_English.pdf\" target=\"_blank\" rel=\"noreferrer\">JEE Advanced 2025 Paper 1 · Rolling disk inside a ring</a></div>`;
}
const gravitationFormulaItems = [
  [
    "Newton's law of gravitation",
    "F = Gm₁m₂/r² · The force is attractive and acts along the line joining the masses.",
  ],
  [
    "Gravitational field and potential of a point mass",
    "g⃗ = −(GM/r²) r̂ · V = −GM/r, taking zero potential at infinity. Field magnitude is GM/r².",
  ],
  [
    "Zero-field point between two masses",
    "For m₁ and m₂ separated by distance d: x = d/[1 + √(m₂/m₁)], measured from m₁ toward m₂. This point lies between them.",
  ],
  [
    "Force/field on the axis of a uniform rod",
    "At axial distance d from the nearer end of a uniform rod of mass M and length L: F = GmM/[d(d+L)] and g = GM/[d(d+L)].",
  ],
  [
    "Gravitational field and force on the axis of a ring",
    "At axial distance x from the centre of a ring of radius R and mass M: g = GMx/(R²+x²)^(3/2), directed toward the ring's plane. A test mass m experiences F=mg.",
  ],
  [
    "Small oscillations on the axis of a ring",
    "Near the centre, g ≈ −(GM/R³)x, so T = 2π√(R³/GM) for a small test mass moving along the axis.",
  ],
  [
    "Ring-field maximum versus equilibrium",
    "The axial field magnitude is maximum at |x|=R/√2; the equilibrium point is x=0. The source solver comment confuses these two points.",
  ],
  [
    "Gravitational potential on the axis of a ring",
    "V(x) = −GM/√(R²+x²), with V(∞)=0.",
  ],
  [
    "Gravitational field of a uniform thin disc on its axis",
    "For x>0 above a disc of radius R and mass M: g = (2GM/R²)[1 − x/√(x²+R²)], toward the disc. Use the signed direction on the other side. The source field expression has an extra x factor.",
  ],
  [
    "Gravitational potential of a uniform thin disc on its axis",
    "For x≥0: V(x) = −(2GM/R²)[√(R²+x²) − x], with V(∞)=0.",
  ],
  [
    "Field and potential of a spherical shell",
    "Outside (r≥R): g = GM/r² and V = −GM/r · Inside (r<R): g = 0 and V = −GM/R, constant.",
  ],
  [
    "Field and potential of a uniform solid sphere",
    "Outside (r≥R): g = GM/r², V = −GM/r · Inside: g = GMr/R³ and V = −GM(3R²−r²)/(2R³). At the centre V = −3GM/(2R).",
  ],
  [
    "Gravitational potential energy",
    "U = mV = −GMm/r for a point mass m in the field of M, with zero at infinity.",
  ],
  [
    "Gravitational potential on the axis of a uniform rod",
    "For a uniform rod of mass M and length L, at axial distance d from its nearer end: V=−(GM/L) ln[(d+L)/d], with V(∞)=0.",
  ],
  [
    "Field of a finite uniform circular arc",
    "At its centre, for an arc of radius R, linear density λ and total subtended angle θ: g = 2Gλ sin(θ/2)/R along the angle bisector. Use θ in radians in this form.",
  ],
  [
    "Field of a finite straight wire",
    "For perpendicular distance R and endpoint angles θ₁, θ₂ measured from the perpendicular: g⊥=(Gλ/R)(sinθ₁+sinθ₂), while the along-wire component has magnitude (Gλ/R)|cosθ₂−cosθ₁|. Assign its sign from the endpoint geometry.",
  ],
  [
    "Three equal masses at an equilateral triangle's vertices",
    "For each vertex mass m at side d, on the axis through the centroid: g=3Gmx/(d²/3+x²)^(3/2), toward the plane. Near the centroid T=2π√[(d²/3)^(3/2)/(3Gm)].",
  ],
  [
    "Thin-disc centre-plane behaviour",
    "The axial field formula above is valid. An ideal zero-thickness disc has a field jump across its plane, so a test mass crossing the centre does not execute SHM; the source's disc-period expression is not valid for that setup.",
  ],
  [
    "Gravitational constant and surface gravity",
    "For a spherical planet: g=GM/R² and a test mass m experiences F=mg=GMm/R² at its surface. G is the universal gravitational constant; M and R are the planet's mass and radius.",
  ],
  [
    "Variation of g with altitude",
    "At altitude h: g_h = g[R/(R+h)]² = g/(1+h/R)².",
  ],
  [
    "Variation of g with depth",
    "For a uniform-density spherical Earth: g_d = g(1−d/R), where d is depth below the surface.",
  ],
  [
    "Effective gravity due to Earth's rotation",
    "At latitude φ measured from the equator: g_eff ≈ g − ω²R cos²φ, neglecting Earth’s oblateness and local variations.",
  ],
  [
    "Gravity inside a uniform Earth and tunnel oscillation",
    "Inside a uniform-density sphere, g(r)=g_surface·r/R. A particle in an ideal straight tunnel through the centre executes SHM with T=2π√(R/g_surface)=2π√(R³/GM).",
  ],
  [
    "Escape speed from a spherical body",
    "v_escape = √(2GM/R) = √(2gR), neglecting atmosphere and the body's rotation.",
  ],
  [
    "Speed at infinity after launch",
    "v_∞ = √(v₀² − v_escape²) if v₀≥v_escape, from energy conservation with launch from the surface and zero potential at infinity.",
  ],
  [
    "Circular orbital speed and period",
    "At orbital radius r=R+h: v_orbit=√(GM/r), T=2π√(r³/GM). Use the body's centre-to-satellite distance, not altitude alone.",
  ],
  [
    "Energy of a satellite in a circular orbit",
    "K=GMm/(2r), U=−GMm/r, E_total=−GMm/(2r).",
  ],
  [
    "Kepler's third law for bodies orbiting the same central mass",
    "T²∝a³, so T₁/T₂=(a₁/a₂)^(3/2), where a is the orbital semi-major axis; for circular orbits a=r.",
  ],
  [
    "Elliptical orbit speeds at apsides",
    "For semi-major axis a and eccentricity e around mass M: v_aphelion=√[GM(1−e)/(a(1+e))], v_perihelion=√[GM(1+e)/(a(1−e))].",
  ],
  [
    "Field, force and period near a thin ring of masses",
    "On the axis, use the ring field above; near its centre the restoring acceleration is approximately −(GM/R³)x and the small-oscillation period is 2π√(R³/GM).",
  ],
  [
    "Field and orbital period for an ideal infinite straight mass line",
    "For linear density λ at radial distance r: g=2Gλ/r. A test mass in a circular orbit has T=2π√[r²/(2Gλ)], assuming an infinitely long line and Newtonian gravity.",
  ],
];
function renderGravitationFormulaSheet() {
  const items = gravitationFormulaItems
    .map(
      ([title, formula], i) =>
        `<li class=\"formula-item\" style=\"animation-delay:${Math.min(i * 22, 360)}ms\"><span class=\"formula-number\">${i + 1}</span><div><h4>${title}</h4><p>${formula}</p></div></li>`,
    )
    .join("");
  return `<div class=\"formula-sheet-heading\"><div><p class=\"formula-kicker\">CLASS 11 · CHAPTER 8 · JEE MAIN + ADVANCED</p><h3>Gravitation</h3><p class=\"formula-subtitle\">Numbered field, potential, orbital and escape relations from the existing chapter class.</p></div><button id=\"downloadFormulaPdf\" class=\"download-sheet-btn\" type=\"button\"><span aria-hidden=\"true\">↓</span> Download PDF</button></div><ol class=\"formula-list\">${items}</ol><p class=\"formula-note\"><strong>Source review:</strong> I reviewed all 46 Formula objects. The source disc-field expression has an extra x factor, and the stored ideal-disc oscillation-period and triangle-period expressions need correction. The source's separate disc force expression also does not match the stated uniform-disc model. The triangle result above uses the side length and equal vertex mass. The stored inner-sphere potential is only the centre value, so the full interior expression is included. The rotating-Earth expression needs cos²φ when φ is latitude from the equator. The source Kepler exponent uses an unspecified n; for inverse-square gravity the exponent is 3/2. A solver comment labels x=R/√2 as ring-field equilibrium; it is the field-magnitude maximum, while equilibrium is at the centre. Rod/ring/wire formulas require the stated geometry and angle convention.</p>`;
}
const gravitationFlashCards = [
  [
    "What is Newton's law of gravitation?",
    "F = Gm₁m₂/r², attractive along the line joining the masses.",
  ],
  [
    "What are gravitational field and potential of a point mass?",
    "Field magnitude g=GM/r² toward the mass; potential V=−GM/r if V(∞)=0.",
  ],
  [
    "Where is the zero-field point between two masses?",
    "For separation d, measured from m₁: x=d/[1+√(m₂/m₁)].",
  ],
  [
    "What is the gravitational field of a uniform rod on its axis?",
    "At distance d from its near end, for rod mass M and length L: g=GM/[d(d+L)]. The force on test mass m is mg.",
  ],
  [
    "What is the axial gravitational field of a ring?",
    "g=GMx/(R²+x²)^(3/2), directed toward the ring's plane.",
  ],
  [
    "What is the small-oscillation period near the centre of a ring?",
    "T=2π√(R³/GM), for small axial displacement of a test mass.",
  ],
  [
    "Where are the axial field maximum and equilibrium for a ring?",
    "Field magnitude is maximum at |x|=R/√2; equilibrium is at x=0.",
  ],
  [
    "What is gravitational potential on a ring's axis?",
    "V=−GM/√(R²+x²), taking zero at infinity.",
  ],
  [
    "What is field on the axis of a uniform disc?",
    "For x>0, g=(2GM/R²)[1−x/√(x²+R²)], toward the disc.",
  ],
  [
    "What is the gravitational potential on a uniform disc's axis?",
    "For x≥0, V=−(2GM/R²)[√(R²+x²)−x], with V=0 at infinity.",
  ],
  [
    "Does a test mass oscillate in SHM through the centre of an ideal thin disc?",
    "No. The ideal disc's field jumps across its plane, so acceleration is not proportional to displacement near the centre. The source's disc-period formula should not be used.",
  ],
  [
    "What is the small-oscillation period on the axis through an equilateral triangle of equal masses?",
    "For side d and mass m at each vertex: T=2π√[(d²/3)^(3/2)/(3Gm)], for small displacement from the centroid.",
  ],
  [
    "What is field inside a spherical shell?",
    "Zero everywhere inside; potential is constant at −GM/R.",
  ],
  [
    "What are field and potential inside a uniform solid sphere?",
    "g=GMr/R³; V=−GM(3R²−r²)/(2R³). At the centre V=−3GM/(2R).",
  ],
  [
    "What is the potential of a uniform rod on its axis?",
    "At distance d from the nearer end: V=−(GM/L)ln[(d+L)/d], with zero at infinity.",
  ],
  [
    "What are the two field components of a finite straight wire?",
    "With endpoint angles θ₁,θ₂ measured from the perpendicular: g⊥=(Gλ/R)(sinθ₁+sinθ₂); |g∥|=(Gλ/R)|cosθ₂−cosθ₁|.",
  ],
  [
    "How does g vary with altitude and depth?",
    "Altitude h: g_h=g[R/(R+h)]². Uniform Earth depth d: g_d=g(1−d/R).",
  ],
  [
    "How does Earth's rotation affect effective gravity at latitude φ?",
    "Approximately g_eff=g−ω²Rcos²φ, with φ measured from the equator and oblateness neglected.",
  ],
  [
    "What is escape speed from a planet's surface?",
    "v_e=√(2GM/R)=√(2gR), neglecting atmosphere and rotation.",
  ],
  [
    "What speed remains at infinity after launching at v₀?",
    "v_∞=√(v₀²−v_e²), if v₀≥v_e.",
  ],
  [
    "What are circular orbital speed and period?",
    "At radius r from the planet centre: v=√(GM/r), T=2π√(r³/GM).",
  ],
  [
    "What is the total energy of a satellite in a circular orbit?",
    "E=−GMm/(2r); K=GMm/(2r) and U=−GMm/r.",
  ],
  [
    "State Kepler's third law for bodies orbiting the same mass.",
    "T²∝a³, so T₁/T₂=(a₁/a₂)^(3/2).",
  ],
  [
    "How do aphelion and perihelion speeds compare?",
    "v_a=√[GM(1−e)/(a(1+e))], v_p=√[GM(1+e)/(a(1−e))]; perihelion speed is larger for e>0.",
  ],
  [
    "What is the field of a finite uniform circular arc at its centre?",
    "g=2Gλsin(θ/2)/R along its angle bisector, for total arc angle θ in radians.",
  ],
  [
    "What is the small-oscillation period through an ideal uniform Earth tunnel?",
    "T=2π√(R/g)=2π√(R³/GM), assuming uniform density and a straight frictionless tunnel through the centre.",
  ],
  [
    "What is gravitational potential energy of m near a point mass M?",
    "U=−GMm/r when zero potential energy is chosen at infinity.",
  ],
  [
    "What is effective gravity at the equator due to Earth's rotation?",
    "Approximately g_eff=g−ω²R, before accounting for oblateness and other local effects.",
  ],
  [
    "What should you check in a distributed-mass gravity formula?",
    "Geometry, distance/axis definition, and whether the field/potential expression matches the stated distribution.",
  ],
];
function renderGravitationFlashCards() {
  const cards = gravitationFlashCards
    .map(
      ([question, answer], i) =>
        `<button class=\"flash-card\" type=\"button\" aria-pressed=\"false\" aria-label=\"Flash card ${i + 1}: ${question}\"><span class=\"flash-card-top\"><span>FLASH CARD ${String(i + 1).padStart(2, "0")}</span><span aria-hidden=\"true\">↻</span></span><span class=\"flash-front\"><strong>${question}</strong><span class=\"flash-hint\">Tap or click to reveal answer</span></span><span class=\"flash-back\"><span class=\"flash-answer-label\">ANSWER</span><span>${answer}</span></span></button>`,
    )
    .join("");
  return `<div class=\"resource-heading\"><div><p class=\"formula-kicker\">ACTIVE RECALL · CLASS 11</p><h3>Gravitation Flash Cards</h3><p class=\"formula-subtitle\">Try to answer first, then tap a card to reveal it.</p></div></div><div class=\"flash-card-grid\">${cards}</div>`;
}
function renderGravitationExamPriorities() {
  return `<div class=\"resource-heading\"><div><p class=\"formula-kicker\">JEE MAIN + ADVANCED</p><h3>What to prioritise</h3><p class=\"formula-subtitle\">Syllabus-led revision priorities, not a prediction of question count.</p></div></div><div class=\"priority-list\">
    <article class=\"priority-card priority-high\"><span class=\"priority-rank\">01</span><div><div class=\"priority-title-row\"><h4>Gravitational field and potential</h4><span class=\"priority-badge\">High</span></div><p>Move between force, field and potential; use shell/sphere results inside and outside, and keep the zero-potential reference explicit.</p></div></article>
    <article class=\"priority-card priority-high\"><span class=\"priority-rank\">02</span><div><div class=\"priority-title-row\"><h4>Satellite motion and orbital energy</h4><span class=\"priority-badge\">High</span></div><p>Use centre-to-centre orbital radius, circular speed/period, and the K, U and total-energy relations. Relate orbit size through Kepler's third law.</p></div></article>
    <article class=\"priority-card priority-high\"><span class=\"priority-rank\">03</span><div><div class=\"priority-title-row\"><h4>Escape speed and energy conservation</h4><span class=\"priority-badge\">High</span></div><p>Connect launch speed with energy at infinity; distinguish escape speed from the speed remaining far away.</p></div></article>
    <article class=\"priority-card priority-medium\"><span class=\"priority-rank\">04</span><div><div class=\"priority-title-row\"><h4>Variation of g and ideal Earth tunnel</h4><span class=\"priority-badge\">Core</span></div><p>Track assumptions for altitude, depth and latitude, and use uniform density for linear g(r) and tunnel SHM.</p></div></article>
    <article class=\"priority-card priority-medium\"><span class=\"priority-rank\">05</span><div><div class=\"priority-title-row\"><h4>Fields and potentials of extended bodies</h4><span class=\"priority-badge\">Core</span></div><p>Practise axial field/potential of rings and discs, and integrate finite rod/wire geometry with clear angle conventions. Check assumptions carefully for ideal thin-disc motion.</p></div></article>
  </div><div class=\"priority-sources\"><strong>Official references</strong><a href=\"https://jeemain.nta.nic.in/document/syllabus-2027/\" target=\"_blank\" rel=\"noreferrer\">JEE Main 2027 syllabus · Gravitation</a><a href=\"https://jeeadv.ac.in/documents/jee-advanced-2026-syllabus.pdf\" target=\"_blank\" rel=\"noreferrer\">JEE Advanced 2026 syllabus · Gravitation, Kepler laws and escape velocity</a></div>`;
}
const solidsFormulaItems = [
  [
    "Normal stress",
    "σ = F/A, where F is the perpendicular force and A is cross-sectional area. Tensile stress is positive; compressive stress is negative under the usual sign convention.",
  ],
  [
    "Longitudinal strain",
    "ε = ΔL/L. For compression, ΔL is negative if signed; strain has no unit.",
  ],
  [
    "Volumetric strain",
    "εᵥ = ΔV/V. A decrease in volume gives negative signed strain.",
  ],
  [
    "Shear strain",
    "γ = x/h ≈ tanθ ≈ θ for small angular deformation θ, where x is the relative lateral shift across height h.",
  ],
  [
    "Hooke's law and elastic modulus",
    "Within the proportional limit, stress ∝ strain. The modulus of elasticity is stress/strain and has unit pascal (Pa).",
  ],
  [
    "Young's modulus",
    "Y = longitudinal stress/longitudinal strain = FL/(AΔL). Use magnitudes for tensile extension; include signs separately when needed.",
  ],
  [
    "Extension of a uniform rod",
    "ΔL = FL/(YA). This assumes a uniform rod and a load in the linear elastic range.",
  ],
  [
    "Bulk modulus",
    "B = −ΔP/(ΔV/V) = −VΔP/ΔV. The minus sign makes B positive when pressure rises and volume falls.",
  ],
  [
    "Shear modulus / modulus of rigidity",
    "G = shear stress/shear strain = (F/A)/(x/h) = Fh/(Ax).",
  ],
  [
    "Equivalent spring constant of a rod",
    "k = YA/L, since F=kΔL=YAΔL/L for a uniform rod under axial loading.",
  ],
  [
    "Longitudinal oscillation of a mass attached to a rod",
    "For mass m attached to a light rod acting as a spring: T=2π√(m/k)=2π√(mL/(YA)). The rod mass is neglected.",
  ],
  [
    "Elastic energy density",
    "u = ½(stress)(strain) = ½Yε² = (stress)²/(2Y), for linear elasticity.",
  ],
  [
    "Elastic energy stored in a stretched rod",
    "U = ½FΔL = ½(YA/L)(ΔL)². Energy density u=U/(AL).",
  ],
  [
    "Linear thermal expansion",
    "ΔL = αLΔT, where α is the coefficient of linear expansion.",
  ],
  [
    "Thermal stress when expansion is fully prevented",
    "|σ| = Yα|ΔT| and |F| = YAα|ΔT|. Stress direction depends on whether heating or cooling is restrained.",
  ],
  [
    "Poisson's ratio",
    "ν = −(transverse strain)/(longitudinal strain) = −(Δd/d)/(ΔL/L). The minus sign accounts for opposite strain directions in ordinary materials.",
  ],
  [
    "Young, shear and Poisson relation",
    "Y = 2G(1+ν), for a homogeneous, isotropic, linearly elastic material.",
  ],
  [
    "Young, bulk and Poisson relation",
    "Y = 3B(1−2ν), for a homogeneous, isotropic, linearly elastic material.",
  ],
  [
    "Stress-strain graph",
    "In the linear elastic region, slope = stress/strain = elastic modulus. The area under a stress-strain curve gives elastic energy per unit volume when deformation is elastic.",
  ],
];
function renderSolidsFormulaSheet() {
  const items = solidsFormulaItems
    .map(
      ([title, formula], i) =>
        `<li class=\"formula-item\" style=\"animation-delay:${Math.min(i * 22, 360)}ms\"><span class=\"formula-number\">${i + 1}</span><div><h4>${title}</h4><p>${formula}</p></div></li>`,
    )
    .join("");
  return `<div class=\"formula-sheet-heading\"><div><p class=\"formula-kicker\">CLASS 11 · CHAPTER 9 · JEE MAIN + ADVANCED</p><h3>Mechanical Properties of Solids</h3><p class=\"formula-subtitle\">Numbered elasticity relations, including every formula in the existing chapter class and its solver.</p></div><button id=\"downloadFormulaPdf\" class=\"download-sheet-btn\" type=\"button\"><span aria-hidden=\"true\">↓</span> Download PDF</button></div><ol class=\"formula-list\">${items}</ol><p class=\"formula-note\"><strong>Source review:</strong> The source's bulk-modulus equation uses positive magnitudes; the standard signed relation includes a minus sign. Its strain aliases represent signed compression/extension variants, not separate physical laws. The thermal-expansion relation is present in the solver but missing from the Formula list, so it is included here. Rod oscillation assumes the rod's own mass is negligible. Modulus relations require a homogeneous, isotropic, linearly elastic material.</p>`;
}
const solidsFlashCards = [
  [
    "What is normal stress?",
    "σ=F/A; its SI unit is pascal (Pa). State whether the loading is tensile or compressive.",
  ],
  [
    "What is longitudinal strain?",
    "ε=ΔL/L. It is dimensionless; use signed ΔL for extension or compression.",
  ],
  [
    "What is volumetric strain?",
    "εᵥ=ΔV/V; it is dimensionless and negative for a decrease in volume.",
  ],
  [
    "What is shear strain for a small angle?",
    "γ≈θ≈x/h, where x is lateral displacement and h is the separation between faces.",
  ],
  [
    "State Hooke's law.",
    "Within the proportional limit, stress is proportional to strain: stress = modulus × strain.",
  ],
  [
    "Define Young's modulus.",
    "Y=(F/A)/(ΔL/L)=FL/(AΔL), for longitudinal deformation in the linear elastic range.",
  ],
  [
    "How much does a uniform rod extend under an axial force?",
    "ΔL=FL/(YA). Extension grows with force and length, and decreases with area and Young's modulus.",
  ],
  [
    "Define bulk modulus with the standard sign convention.",
    "B=−ΔP/(ΔV/V)=−VΔP/ΔV; the minus sign makes B positive for compression.",
  ],
  [
    "What is the modulus of rigidity?",
    "G=(F/A)/(x/h)=Fh/(Ax), using shear force F, area A and face separation h.",
  ],
  [
    "What is the spring constant of a uniform rod?",
    "k=YA/L, because F=kΔL=YAΔL/L.",
  ],
  [
    "What is the oscillation period of a mass on a light elastic rod?",
    "T=2π√(mL/YA)=2π√(m/k), neglecting the rod's mass.",
  ],
  [
    "Give the elastic energy-density formulas.",
    "u=½(stress)(strain)=½Yε²=(stress)²/(2Y), for linear elasticity.",
  ],
  [
    "What is the elastic energy stored in a stretched rod?",
    "U=½FΔL=½(YA/L)(ΔL)²; energy density is U/(AL).",
  ],
  [
    "What is linear thermal expansion?",
    "ΔL=αLΔT, where α is the linear expansion coefficient.",
  ],
  [
    "What thermal stress develops if expansion is fully prevented?",
    "Magnitude |σ|=Yα|ΔT| and |F|=YAα|ΔT|; determine sign from heating/cooling and the constraint.",
  ],
  [
    "Define Poisson's ratio.",
    "ν=−(transverse strain)/(longitudinal strain)=−(Δd/d)/(ΔL/L).",
  ],
  [
    "Relate Young's modulus, shear modulus and Poisson's ratio.",
    "Y=2G(1+ν), for a homogeneous isotropic linear elastic material.",
  ],
  [
    "Relate Young's modulus, bulk modulus and Poisson's ratio.",
    "Y=3B(1−2ν), for a homogeneous isotropic linear elastic material.",
  ],
  [
    "What does the slope of a stress-strain graph represent in its linear region?",
    "The relevant elastic modulus. The area under an elastic stress-strain curve is stored energy per unit volume.",
  ],
  ["What is the SI unit of an elastic modulus?", "Pascal: Pa=N/m²."],
];
function renderSolidsFlashCards() {
  const cards = solidsFlashCards
    .map(
      ([question, answer], i) =>
        `<button class=\"flash-card\" type=\"button\" aria-pressed=\"false\" aria-label=\"Flash card ${i + 1}: ${question}\"><span class=\"flash-card-top\"><span>FLASH CARD ${String(i + 1).padStart(2, "0")}</span><span aria-hidden=\"true\">↻</span></span><span class=\"flash-front\"><strong>${question}</strong><span class=\"flash-hint\">Tap or click to reveal answer</span></span><span class=\"flash-back\"><span class=\"flash-answer-label\">ANSWER</span><span>${answer}</span></span></button>`,
    )
    .join("");
  return `<div class=\"resource-heading\"><div><p class=\"formula-kicker\">ACTIVE RECALL · CLASS 11</p><h3>Mechanical Properties of Solids Flash Cards</h3><p class=\"formula-subtitle\">Recall the definition or relation before revealing the answer.</p></div></div><div class=\"flash-card-grid\">${cards}</div>`;
}
function renderSolidsExamPriorities() {
  return `<div class=\"resource-heading\"><div><p class=\"formula-kicker\">JEE MAIN + ADVANCED</p><h3>What to prioritise</h3><p class=\"formula-subtitle\">Built around the published syllabus and the standard elasticity applications.</p></div></div><div class=\"priority-list\">
    <article class=\"priority-card priority-high\"><span class=\"priority-rank\">01</span><div><div class=\"priority-title-row\"><h4>Stress, strain and Hooke's law</h4><span class=\"priority-badge\">High</span></div><p>Translate the setup into signed stress and strain, then identify the linear elastic range and the correct modulus.</p></div></article>
    <article class=\"priority-card priority-high\"><span class=\"priority-rank\">02</span><div><div class=\"priority-title-row\"><h4>Young's modulus and rod deformation</h4><span class=\"priority-badge\">High</span></div><p>Use ΔL=FL/(YA), compare rods in series or parallel, and connect an elastic rod to an equivalent spring.</p></div></article>
    <article class=\"priority-card priority-high\"><span class=\"priority-rank\">03</span><div><div class=\"priority-title-row\"><h4>Elastic energy and stress-strain graphs</h4><span class=\"priority-badge\">Core</span></div><p>Relate graph slope to modulus and graph area to energy density; distinguish total energy from energy per unit volume.</p></div></article>
    <article class=\"priority-card priority-medium\"><span class=\"priority-rank\">04</span><div><div class=\"priority-title-row\"><h4>Bulk, shear and Poisson relations</h4><span class=\"priority-badge\">Core</span></div><p>Track the minus sign in bulk modulus and use isotropic-material relations only when their assumptions apply.</p></div></article>
    <article class=\"priority-card priority-medium\"><span class=\"priority-rank\">05</span><div><div class=\"priority-title-row\"><h4>Thermal stress and measurement experiment</h4><span class=\"priority-badge\">Core</span></div><p>Know free thermal expansion versus fully constrained expansion, and revise the Young's-modulus elasticity experiment.</p></div></article>
  </div><div class=\"priority-sources\"><strong>Official references</strong><a href=\"https://jeemain.nta.nic.in/document/syllabus-2027/\" target=\"_blank\" rel=\"noreferrer\">JEE Main 2027 syllabus · Hooke's law, Young's modulus and elasticity experiment</a><a href=\"https://jeeadv.ac.in/documents/jee-advanced-2026-syllabus.pdf\" target=\"_blank\" rel=\"noreferrer\">JEE Advanced 2026 syllabus · Hooke's law, Young's modulus, rigidity and bulk modulus</a></div>`;
}
const fluidsFormulaItems = [
  [
    "Relative density",
    "Relative density = ρ_body/ρ_reference. It is dimensionless; water is the usual reference for solids and liquids.",
  ],
  [
    "Density of a mixture from component masses",
    "ρ_mix = (Σmᵢ)/(Σmᵢ/ρᵢ), assuming volumes add and there is no contraction or expansion on mixing.",
  ],
  [
    "Density of a mixture from component volumes",
    "ρ_mix = (ΣρᵢVᵢ)/(ΣVᵢ), assuming volumes add. This corrects the inverted volume-branch expression in the source helper.",
  ],
  ["Pressure", "P = F/A for a force normal to area A. 1 Pa = 1 N/m²."],
  [
    "Hydrostatic pressure",
    "Gauge pressure at depth h: P_g=ρgh. Absolute pressure: P_abs=P_surface+ρgh. The pressure force on area A is F=PA.",
  ],
  [
    "Pressure in a horizontally accelerated liquid",
    "For container acceleration a, effective gravity magnitude g_eff=√(g²+a²), with tanθ=a/g. A pressure change along effective-gravity depth h is ΔP=ρg_eff h.",
  ],
  [
    "Hydrostatic force on a vertical rectangular wall",
    "For a wall of width b and liquid depth h with its top at the free surface: F=½ρgbh²=½ρghA. More generally, F=P_average A.",
  ],
  [
    "Torque on a vertical wall about its lower edge",
    "For width b and fluid depth h with the free surface at the top: τ=ρgbh³/6.",
  ],
  [
    "Pressure variation in a rotating liquid",
    "Between radii r₁ and r₂ in rigid-body rotation: P₂−P₁=½ρω²(r₂²−r₁²). The source tube formula is the special case r₂=l and r₁=y.",
  ],
  [
    "Free surface of a rotating liquid",
    "For rotation about a vertical axis: z(r)−z(0)=ω²r²/(2g), a parabola.",
  ],
  [
    "Hydrostatic force components on a dam or curved surface",
    "For a vertical rectangular projection of height h starting at the free surface: F_h=½ρghA. In general F_h=ρg z_c A_v for projected area A_v with centroid depth z_c. For a curved surface F_v=ρgV_displaced; combine components by vector addition.",
  ],
  [
    "Work to equalise liquid levels in equal-area vessels",
    "For two vessels each with cross-sectional area A and initial level difference ΔH: W=ρAg(ΔH)²/4, assuming no losses.",
  ],
  [
    "Pascal's law and hydraulic lift",
    "F₁/A₁=F₂/A₂, so F₂=F₁A₂/A₁ for an ideal hydraulic system.",
  ],
  [
    "Open-tube manometer",
    "For two points in the same static liquid separated vertically by h: P₂−P₁=ρgh; pressure increases downward.",
  ],
  [
    "Archimedes' principle and buoyancy",
    "F_B=ρ_fluid gV_displaced, upward. A floating body's submerged fraction is ρ_body/ρ_fluid.",
  ],
  [
    "Floating ice or candle: submerged and exposed fractions",
    "V_sub/V_total=ρ_body/ρ_fluid; V_exposed/V_sub=(ρ_fluid−ρ_body)/ρ_body. The same density ratios apply to length only for uniform cross-section.",
  ],
  [
    "Buoyancy-force components in the source's string setup",
    "The source gives B_h=Tsinθ and B_v=Mg+Tcosθ. These are force-balance components for its particular angle convention, not a general buoyancy law; derive them from the free-body diagram.",
  ],
  [
    "Displacement-volume bookkeeping for floating mixed bodies",
    "The source model writes V_initial=V_water+(m_f+m_wood)/ρ_water and V_final=V_water+m_f/ρ_body+m_wood/ρ_water. Use only if those masses and density changes match the stated physical setup.",
  ],
  [
    "Sink rate of a fully submerged denser body",
    "Neglecting drag: a_down=g(ρ_body−ρ_fluid)/ρ_body; from rest through distance h, t=√(2h/a_down) and v=√(2ha_down).",
  ],
  [
    "Source rubber-ball rise helper: setup required",
    "The file gives a_up=g(ρ_fluid−ρ_body)/ρ_body and h=d·a_up/g. The acceleration is the ideal buoyant result for a lighter fully submerged body; the height relation needs its original motion/setup and is not universal.",
  ],
  [
    "Pendulum in a fluid (idealised effective gravity)",
    "If buoyancy reduces gravity to g_eff=g(ρ_body−ρ_fluid)/ρ_body, T=2π√(L/g_eff). This model neglects drag and requires the stated displaced-fluid/body-density setup.",
  ],
  [
    "Equation of continuity",
    "For steady incompressible flow: A₁v₁=A₂v₂. More generally, ρ₁A₁v₁=ρ₂A₂v₂.",
  ],
  [
    "Bernoulli's equation",
    "P+½ρv²+ρgz = constant along a streamline for steady, incompressible, non-viscous flow with no pump/turbine work.",
  ],
  [
    "Pressure-speed trade-off at equal height",
    "P₁+½ρv₁²=P₂+½ρv₂², when the two points have equal elevation and Bernoulli's assumptions hold.",
  ],
  [
    "Venturimeter speed",
    "For a horizontal ideal meter with A₁>A₂ and pressure-head difference Δh=(P₂−P₁)/(ρg): v₁=√[2gΔh/((A₁/A₂)²−1)].",
  ],
  [
    "Efflux speed from a tank",
    "Torricelli: v=√(2gh) for a large open tank and a small outlet. For finite tank area A₁, outlet A₂, and pressure difference, v=√[2(P₁−P_atm+ρgh)/(ρ(1−(A₂/A₁)²))].",
  ],
  [
    "Reaction force from a steady water jet",
    "F=ṁv=ρAv² for a jet brought to rest, with jet area A and speed v; force direction follows momentum change.",
  ],
  [
    "Time for a tank to drain to half its initial depth",
    "For constant tank area A_t, outlet area a, initial depth h, and an open small outlet: t=2A_t(√h−√(h/2))/(a√(2g)).",
  ],
  [
    "Efflux through two immiscible liquid layers",
    "For the source's two-layer arrangement: v=√[2g(ρ₁H₁+ρ₂H₂)/ρ₂], with the lower/outflowing liquid density ρ₂ and stated layer heights H₁,H₂.",
  ],
  [
    "Viscosity and Newton's law of viscosity",
    "For a Newtonian fluid between layers: shear stress τ=η(dv/dy); η is dynamic viscosity (Pa·s).",
  ],
  [
    "Stokes drag and terminal speed of a small sphere",
    "At low Reynolds number: F_d=6πηrv. In a large fluid at terminal speed, v_t=2r²(ρ_s−ρ_f)g/(9η), for a sphere denser than the fluid.",
  ],
  [
    "Reynolds number and critical speed",
    "Re=ρvD/η for flow through a tube of diameter D. A quoted critical speed v_c=Re_cη/(ρD) depends on the tube and flow conditions; transition is not set by one universal Re_c.",
  ],
  [
    "Surface tension",
    "γ=F/L for a single liquid surface. A soap film has two surfaces, so its pull on a movable edge is 2γL.",
  ],
  [
    "Surface-tension force between circular contact boundaries",
    "The source lists F=4πγ(r₁+r₂), but its contact geometry is not specified. Do not use this as a general surface-tension law; derive force from γ × total contact-line length and number of surfaces.",
  ],
  ["Excess pressure in a spherical liquid drop", "ΔP=P_inside−P_outside=2γ/r."],
  [
    "Excess pressure in a soap bubble",
    "ΔP=4γ/r because the film has two interfaces. For a bubble submerged in liquid, P_outside is the local liquid pressure, including hydrostatic depth.",
  ],
  [
    "Surface energy change",
    "ΔU=γΔA for one interface; for a soap bubble with two interfaces, ΔU=2γΔA.",
  ],
  [
    "Work to form one spherical drop or soap bubble",
    "Drop: W=4πγr². Soap bubble: W=8πγr², creating two spherical surfaces from negligible initial area.",
  ],
  [
    "Work to expand a soap bubble",
    "W=8πγ(r₂²−r₁²), for an isothermal/quasistatic change with constant surface tension and two interfaces.",
  ],
  [
    "Splitting one drop into n equal drops",
    "Volume conservation gives r=R/n^(1/3); area increase ΔA=4πR²(n^(1/3)−1), so required work W=γΔA.",
  ],
  [
    "Capillary rise or fall",
    "h=2γcosθ/(ρgr), where r is tube radius and θ is contact angle. Rise for cosθ>0; depression for cosθ<0.",
  ],
  [
    "Coalescence of two soap bubbles in vacuum",
    "If isothermal and no gas escapes: r_final=√(r₁²+r₂²), using ΔP=4γ/r and the ideal-gas relation.",
  ],
  [
    "Radius of a common curved surface",
    "The source gives R_c=r₁r₂/(r₂−r₁); this requires signed curvature radii and a specified meniscus orientation. Equal radii give a planar interface (infinite radius).",
  ],
];
function renderFluidsFormulaSheet() {
  const items = fluidsFormulaItems
    .map(
      ([title, formula], i) =>
        `<li class=\"formula-item\" style=\"animation-delay:${Math.min(i * 18, 360)}ms\"><span class=\"formula-number\">${i + 1}</span><div><h4>${title}</h4><p>${formula}</p></div></li>`,
    )
    .join("");
  return `<div class=\"formula-sheet-heading\"><div><p class=\"formula-kicker\">CLASS 11 · CHAPTER 10 · JEE MAIN + ADVANCED</p><h3>Mechanical Properties of Fluids</h3><p class=\"formula-subtitle\">Numbered hydrostatics, flow, buoyancy, viscosity and surface-tension relations.</p></div><button id=\"downloadFormulaPdf\" class=\"download-sheet-btn\" type=\"button\"><span aria-hidden=\"true\">↓</span> Download PDF</button></div><ol class=\"formula-list\">${items}</ol><p class=\"formula-note\"><strong>Source audit:</strong> I reviewed all 41 Formula entries and the solver helpers. The volume-based mixture-density helper is inverted; the correct weighted relation is shown. The rotating-tube equation is stated using radii. The submerged-bubble pressure must use local outside pressure. Some source helpers (accelerated-frame buoyancy, floating mixed bodies, rubber-ball rise, and the concentric-contact force) lack enough setup to be universal, so their limits are called out. Viscosity, Stokes terminal speed and critical-speed/Reynolds relations are added because they are in the JEE Main syllabus but absent from the chapter's formula list; Poiseuille flow is excluded for JEE Advanced.</p>`;
}
const fluidsFlashCards = [
  [
    "How do you calculate relative density?",
    "ρ_body/ρ_reference; it has no unit.",
  ],
  [
    "What is mixture density from component volumes?",
    "ρ_mix=ΣρᵢVᵢ/ΣVᵢ, if volumes add.",
  ],
  ["What is pressure and its SI unit?", "P=F/A for normal force; 1 Pa=1 N/m²."],
  [
    "What is gauge pressure at depth h?",
    "P_g=ρgh; add the surface pressure to get absolute pressure.",
  ],
  [
    "State Pascal's law.",
    "A pressure change applied to a confined fluid is transmitted throughout; in an ideal lift F₁/A₁=F₂/A₂.",
  ],
  [
    "What pressure difference does an open manometer show?",
    "ΔP=ρgh for a single static manometer liquid; pressure is greater at the lower point.",
  ],
  [
    "State Archimedes' principle.",
    "Upthrust equals the weight of displaced fluid: F_B=ρ_fluid gV_displaced.",
  ],
  [
    "What fraction of a floating body is submerged?",
    "V_sub/V_total=ρ_body/ρ_fluid.",
  ],
  [
    "How does pressure vary radially in a rotating liquid?",
    "P₂−P₁=½ρω²(r₂²−r₁²).",
  ],
  [
    "What shape does a rotating liquid's free surface take?",
    "A paraboloid: z(r)−z(0)=ω²r²/(2g).",
  ],
  [
    "State the continuity equation for incompressible flow.",
    "A₁v₁=A₂v₂; a narrower section has greater speed.",
  ],
  [
    "State Bernoulli's equation and its assumptions.",
    "P+½ρv²+ρgz=constant along a streamline for steady, incompressible, non-viscous flow without added shaft work.",
  ],
  [
    "What is Torricelli's efflux speed for a large open tank?",
    "v=√(2gh), where h is the liquid height above the outlet.",
  ],
  [
    "What is the reaction force of a jet brought to rest?",
    "F=ρAv², from momentum flow rate ṁv.",
  ],
  [
    "What is Newton's law of viscosity?",
    "Shear stress τ=η(dv/dy) for a Newtonian fluid.",
  ],
  [
    "State Stokes' drag law.",
    "F_d=6πηrv for a small sphere moving slowly in a viscous fluid (low Reynolds number).",
  ],
  [
    "What is terminal speed of a small sphere falling in a viscous fluid?",
    "v_t=2r²(ρ_s−ρ_f)g/(9η), when ρ_s>ρ_f and Stokes' law applies.",
  ],
  [
    "What is Reynolds number, and how is critical speed estimated?",
    "Re=ρvD/η; v_c=Re_cη/(ρD). The critical value depends on geometry and conditions.",
  ],
  [
    "Define surface tension.",
    "Force per unit length along a liquid surface: γ=F/L. A soap film has two surfaces.",
  ],
  [
    "What is excess pressure inside a drop and a soap bubble?",
    "Drop: 2γ/r. Soap bubble: 4γ/r because it has two interfaces.",
  ],
  [
    "How much surface energy is needed to increase area by ΔA?",
    "γΔA for one interface; 2γΔA for a soap bubble.",
  ],
  [
    "What is capillary rise?",
    "h=2γcosθ/(ρgr); the sign of cosθ distinguishes rise from depression.",
  ],
  [
    "What is the radius after two soap bubbles coalesce in vacuum?",
    "r=√(r₁²+r₂²), assuming isothermal coalescence and no gas loss.",
  ],
  [
    "How does a drop split into n equal drops?",
    "Each radius r=R/n^(1/3); surface area increases by 4πR²(n^(1/3)−1).",
  ],
  [
    "When can Bernoulli's equation not be applied directly?",
    "When viscosity/dissipation, unsteady flow, compressibility, pumps/turbines, or a non-streamline comparison invalidates its assumptions.",
  ],
];
function renderFluidsFlashCards() {
  const cards = fluidsFlashCards
    .map(
      ([question, answer], i) =>
        `<button class=\"flash-card\" type=\"button\" aria-pressed=\"false\" aria-label=\"Flash card ${i + 1}: ${question}\"><span class=\"flash-card-top\"><span>FLASH CARD ${String(i + 1).padStart(2, "0")}</span><span aria-hidden=\"true\">↻</span></span><span class=\"flash-front\"><strong>${question}</strong><span class=\"flash-hint\">Tap or click to reveal answer</span></span><span class=\"flash-back\"><span class=\"flash-answer-label\">ANSWER</span><span>${answer}</span></span></button>`,
    )
    .join("");
  return `<div class=\"resource-heading\"><div><p class=\"formula-kicker\">ACTIVE RECALL · CLASS 11</p><h3>Fluids Flash Cards</h3><p class=\"formula-subtitle\">Recall the principle, then reveal its equation and conditions.</p></div></div><div class=\"flash-card-grid\">${cards}</div>`;
}
function renderFluidsExamPriorities() {
  return `<div class=\"resource-heading\"><div><p class=\"formula-kicker\">JEE MAIN + ADVANCED</p><h3>What to prioritise</h3><p class=\"formula-subtitle\">Syllabus-led priorities with conditions attached to each model.</p></div></div><div class=\"priority-list\">
    <article class=\"priority-card priority-high\"><span class=\"priority-rank\">01</span><div><div class=\"priority-title-row\"><h4>Hydrostatics, pressure and Pascal's law</h4><span class=\"priority-badge\">High</span></div><p>Use gauge versus absolute pressure consistently; practise manometers, hydraulic systems and forces on walls.</p></div></article>
    <article class=\"priority-card priority-high\"><span class=\"priority-rank\">02</span><div><div class=\"priority-title-row\"><h4>Buoyancy and floating bodies</h4><span class=\"priority-badge\">High</span></div><p>Relate displaced volume to density and force balance. Separate equilibrium results from accelerated-frame setups.</p></div></article>
    <article class=\"priority-card priority-high\"><span class=\"priority-rank\">03</span><div><div class=\"priority-title-row\"><h4>Continuity, Bernoulli and applications</h4><span class=\"priority-badge\">High</span></div><p>Combine area-speed continuity with pressure and height terms; use Venturi and efflux relations only under ideal-flow assumptions.</p></div></article>
    <article class=\"priority-card priority-medium\"><span class=\"priority-rank\">04</span><div><div class=\"priority-title-row\"><h4>Surface tension and capillarity</h4><span class=\"priority-badge\">Core</span></div><p>Count interfaces correctly for drops, soap bubbles and surface energy; track the contact-angle sign in capillary rise.</p></div></article>
    <article class=\"priority-card priority-medium\"><span class=\"priority-rank\">05</span><div><div class=\"priority-title-row\"><h4>Viscosity and terminal velocity</h4><span class=\"priority-badge\">Core</span></div><p>Know Newton's viscosity law, Stokes drag and terminal speed, and state the low-speed regime where Stokes' law applies.</p></div></article>
  </div><div class=\"priority-sources\"><strong>Official references</strong><a href=\"https://jeemain.nta.nic.in/document/syllabus-2027/\" target=\"_blank\" rel=\"noreferrer\">JEE Main 2027 syllabus · Fluids</a><a href=\"https://jeeadv.ac.in/documents/jee-advanced-2026-syllabus.pdf\" target=\"_blank\" rel=\"noreferrer\">JEE Advanced 2026 syllabus · Fluids; Poiseuille equation excluded</a></div>`;
}
const thermalFormulaItems = [
  [
    "Temperature difference",
    "ΔT=T_f−T_i. A temperature difference has the same numerical value in kelvins and degrees Celsius.",
  ],
  [
    "Celsius and Fahrenheit",
    "T_C=(5/9)(T_F−32); equivalently T_F=(9/5)T_C+32.",
  ],
  [
    "Celsius and Kelvin",
    "T_K=T_C+273.15. Use kelvin for absolute-temperature laws and radiation.",
  ],
  ["Linear expansion", "L_f=L_0(1+αΔT), so ΔL≈αL_0ΔT for small expansion."],
  ["Areal expansion", "A_f≈A_0(1+βΔT), with β≈2α for an isotropic solid."],
  ["Volumetric expansion", "V_f≈V_0(1+γΔT), with γ≈3α for an isotropic solid."],
  [
    "Thermal stress when expansion is prevented",
    "Stress magnitude |σ|=Yα|ΔT| and force magnitude |F|=YAα|ΔT|; the sign depends on whether heating or cooling is constrained.",
  ],
  [
    "Density change on heating",
    "For constant mass and small isotropic expansion: ρ_f≈ρ_0(1−3αΔT). More generally, ρ_f=ρ_0/[1+γΔT].",
  ],
  [
    "Pendulum time-period change with temperature",
    "For small length change: T_f≈T_i(1+½αΔT), since T∝√L.",
  ],
  [
    "Expansion of a measuring scale",
    "A scale division expands to d_f=d_0(1+αΔT); a fixed length then reads n_f≈n_0(1−αΔT).",
  ],
  [
    "Heating a rotating body with no external torque",
    "Angular momentum is conserved: I_iω_i=I_fω_f. For I=MR² and R_f≈R_i(1+αΔT), ω_f≈ω_i(1−2αΔT).",
  ],
  [
    "Anisotropic expansion coefficients",
    "For principal linear coefficients α_x, α_y, α_z: β_xy=α_x+α_y and γ=α_x+α_y+α_z.",
  ],
  [
    "Isotropic expansion coefficients",
    "β≈2α and γ≈3α for small temperature changes.",
  ],
  [
    "Effective expansion coefficient of rods joined end-to-end",
    "α_eff=(L_1α_1+L_2α_2)/(L_1+L_2), when both rods undergo the same ΔT and can expand freely.",
  ],
  [
    "Two side-by-side wires",
    "The source gives R=[2d+(α_1+α_2)ΔT·d]/[2ΔT(α_2−α_1)], but its geometry is not defined well enough to use generally. Derive from the actual constraint and compatibility condition.",
  ],
  [
    "Heat for a temperature change",
    "Q=mcΔT, where c is specific heat capacity. For a body described by total heat capacity C, Q=CΔT.",
  ],
  [
    "Latent heat",
    "Q=mL during a phase change at constant temperature and pressure; L is the specific latent heat.",
  ],
  [
    "Heating across multiple phases",
    "Add each sensible-heat segment mcΔT and each phase-change term mL. For water at standard pressure, the source method uses rounded 0°C and 100°C transition points.",
  ],
  [
    "Rate of heat flow",
    "H=dQ/dt; if Q(t) is known, differentiate it with respect to time.",
  ],
  [
    "Steady one-dimensional conduction through a slab",
    "H=K A(T_hot−T_cold)/L, where K is thermal conductivity and L is thickness.",
  ],
  ["Thermal resistance", "R_th=L/(K A), so H=ΔT/R_th. Unit: K/W."],
  [
    "Thermal resistances in series and parallel",
    "Series: R_eq=ΣR_i. Parallel: 1/R_eq=Σ(1/R_i); for two branches R_eq=R_1R_2/(R_1+R_2).",
  ],
  [
    "Junction temperature between two rods",
    "For equal cross-sectional areas and steady conduction: T_j=(K_1T_1L_2+K_2T_2L_1)/(K_1L_2+K_2L_1).",
  ],
  [
    "Radial conduction through a spherical shell",
    "R_th=(1/(4πK))(1/a−1/b)=(b−a)/(4πKab), for inner radius a and outer radius b.",
  ],
  [
    "Radial conduction through a cylindrical shell",
    "R_th=ln(b/a)/(2πKL), for length L and radii a,b.",
  ],
  [
    "Absorptivity and emissivity",
    "Absorptivity=absorbed radiant power/incident radiant power. Emissivity=emitted power/(blackbody power at the same temperature and area).",
  ],
  [
    "Kirchhoff's law of thermal radiation",
    "At thermal equilibrium, spectral emissivity equals spectral absorptivity at the same wavelength and temperature.",
  ],
  [
    "Stefan–Boltzmann law",
    "P_emit=εσAT⁴. For surroundings at T_s and a gray body at T_b: P_net=εσA(T_b⁴−T_s⁴), using Kirchhoff's law.",
  ],
  [
    "Radiative cooling rate",
    "For a body of mass m and specific heat c: −dT_b/dt=εσA(T_b⁴−T_s⁴)/(mc), if radiation is the only heat-loss mechanism.",
  ],
  [
    "Wien's displacement law",
    "λ_max T=b, where b≈2.898×10⁻³ m·K for an ideal blackbody.",
  ],
  [
    "Newton's law of cooling",
    "For a small temperature excess over surroundings: dT/dt=−k(T−T_s), so T−T_s=(T_0−T_s)e^(−kt).",
  ],
  [
    "Overflow from heating a liquid and its container",
    "For initial volume V_0: ΔV_overflow≈3V_0(α_liquid−α_container)ΔT. Level change in a vessel of area A is Δh=ΔV_overflow/A.",
  ],
  [
    "Buoyant force after heating",
    "For a fully submerged body: B=ρ_fluid gV_body. To first order B_f/B_0≈1+3(α_body−α_fluid)ΔT, assuming both expand isotropically.",
  ],
];
function renderThermalFormulaSheet() {
  const items = thermalFormulaItems
    .map(
      ([title, formula], i) =>
        `<li class=\"formula-item\" style=\"animation-delay:${Math.min(i * 16, 360)}ms\"><span class=\"formula-number\">${i + 1}</span><div><h4>${title}</h4><p>${formula}</p></div></li>`,
    )
    .join("");
  return `<div class=\"formula-sheet-heading\"><div><p class=\"formula-kicker\">CLASS 11 · CHAPTER 11 · JEE MAIN + ADVANCED</p><h3>Thermal Properties of Matter</h3><p class=\"formula-subtitle\">Numbered expansion, calorimetry, conduction and radiation relations.</p></div><button id=\"downloadFormulaPdf\" class=\"download-sheet-btn\" type=\"button\"><span aria-hidden=\"true\">↓</span> Download PDF</button></div><ol class=\"formula-list\">${items}</ol><p class=\"formula-note\"><strong>Source audit:</strong> I reviewed all 29 Formula entries plus the source helpers. Most expansion relations are first-order approximations. The Kelvin conversion was corrected to +273.15, and a missing multiplication operator in the source Stefan net-power equation was fixed. The phase-change helper rounds water transitions to 273 K and 373 K and assumes standard pressure. The side-by-side-wire relation lacks enough geometry to be general, so it is flagged. Newton cooling, Kirchhoff/Wien relations and convection context are supplemented from the JEE syllabus.</p>`;
}
const thermalFlashCards = [
  [
    "How do you convert Celsius to kelvin?",
    "T_K=T_C+273.15. Use absolute kelvin in radiation and other absolute-temperature laws.",
  ],
  ["What is the Fahrenheit-to-Celsius conversion?", "T_C=(5/9)(T_F−32)."],
  ["State the linear expansion relation.", "ΔL≈αLΔT for small expansion."],
  [
    "How are areal and volumetric expansion coefficients related to α?",
    "For an isotropic solid, β≈2α and γ≈3α.",
  ],
  [
    "What stress arises when thermal expansion is fully prevented?",
    "Magnitude σ=Yα|ΔT|; determine the sign from whether heating or cooling is constrained.",
  ],
  [
    "How does density change on heating a solid?",
    "For small isotropic expansion, ρ_f≈ρ_0(1−3αΔT).",
  ],
  [
    "How does a pendulum period change with temperature?",
    "T_f≈T_i(1+½αΔT), for small expansion.",
  ],
  [
    "What is the effective α of rods joined end-to-end?",
    "α_eff=(L₁α₁+L₂α₂)/(L₁+L₂) for free expansion under the same ΔT.",
  ],
  [
    "How much heat changes a body's temperature?",
    "Q=mcΔT, or Q=CΔT using total heat capacity C.",
  ],
  [
    "What is latent heat?",
    "Q=mL during a phase change without a temperature change.",
  ],
  [
    "How do you handle a multi-stage heating curve?",
    "Sum mcΔT for each temperature interval and mL for each phase change.",
  ],
  ["What is rate of heat flow?", "H=dQ/dt, measured in watts."],
  [
    "State the steady slab-conduction equation.",
    "H=KAΔT/L; thermal resistance is R_th=L/(KA).",
  ],
  [
    "How do thermal resistances combine?",
    "Series: add them. Parallel: add reciprocals, 1/R_eq=Σ1/R_i.",
  ],
  [
    "What is the radial thermal resistance of a spherical shell?",
    "R_th=(1/(4πK))(1/a−1/b).",
  ],
  [
    "What is the radial thermal resistance of a cylinder?",
    "R_th=ln(b/a)/(2πKL).",
  ],
  [
    "State Kirchhoff's law of radiation.",
    "At thermal equilibrium, spectral emissivity equals spectral absorptivity at the same wavelength and temperature.",
  ],
  [
    "State the Stefan–Boltzmann law.",
    "P=εσAT⁴; net exchange with surroundings is εσA(T_b⁴−T_s⁴).",
  ],
  ["What is Wien's displacement law?", "λ_maxT≈2.898×10⁻³ m·K."],
  [
    "When does Newton's law of cooling apply?",
    "For a small temperature difference: dT/dt=−k(T−T_s).",
  ],
  [
    "How does heating affect a liquid's level in its vessel?",
    "ΔV≈3V₀(α_liquid−α_container)ΔT; divide by vessel area for level change.",
  ],
  [
    "How does a body's buoyancy change on heating?",
    "For full submersion and isotropic expansion, B_f/B₀≈1+3(α_body−α_fluid)ΔT.",
  ],
  [
    "How does a heated ruler's reading change for a fixed object?",
    "Its divisions expand: n_f≈n₀(1−αΔT), while each division length becomes d_f=d₀(1+αΔT).",
  ],
  [
    "How does heating affect a freely rotating body with no external torque?",
    "Angular momentum stays constant. For I=MR², ω_f≈ω₀(1−2αΔT) for small expansion.",
  ],
  [
    "What are the anisotropic area and volume coefficients?",
    "β_xy=α_x+α_y; γ=α_x+α_y+α_z along the principal axes.",
  ],
  [
    "What assumptions are needed for the Stefan net-power formula?",
    "A gray surface with emissivity ε in large surroundings at T_s, using Kirchhoff's law and radiation as the exchange mechanism.",
  ],
];
function renderThermalFlashCards() {
  const cards = thermalFlashCards
    .map(
      ([question, answer], i) =>
        `<button class=\"flash-card\" type=\"button\" aria-pressed=\"false\" aria-label=\"Flash card ${i + 1}: ${question}\"><span class=\"flash-card-top\"><span>FLASH CARD ${String(i + 1).padStart(2, "0")}</span><span aria-hidden=\"true\">↻</span></span><span class=\"flash-front\"><strong>${question}</strong><span class=\"flash-hint\">Tap or click to reveal answer</span></span><span class=\"flash-back\"><span class=\"flash-answer-label\">ANSWER</span><span>${answer}</span></span></button>`,
    )
    .join("");
  return `<div class=\"resource-heading\"><div><p class=\"formula-kicker\">ACTIVE RECALL · CLASS 11</p><h3>Thermal Properties Flash Cards</h3><p class=\"formula-subtitle\">Recall the relation and its assumptions before revealing the answer.</p></div></div><div class=\"flash-card-grid\">${cards}</div>`;
}
function renderThermalExamPriorities() {
  return `<div class=\"resource-heading\"><div><p class=\"formula-kicker\">JEE MAIN + ADVANCED</p><h3>What to prioritise</h3><p class=\"formula-subtitle\">Syllabus-led priorities across thermal expansion, calorimetry and heat transfer.</p></div></div><div class=\"priority-list\">
    <article class=\"priority-card priority-high\"><span class=\"priority-rank\">01</span><div><div class=\"priority-title-row\"><h4>Thermal expansion and constraints</h4><span class=\"priority-badge\">High</span></div><p>Connect linear, area and volume expansion; handle compound rods, overflow, constrained stress and scale corrections with a clear reference temperature.</p></div></article>
    <article class=\"priority-card priority-high\"><span class=\"priority-rank\">02</span><div><div class=\"priority-title-row\"><h4>Calorimetry and phase changes</h4><span class=\"priority-badge\">High</span></div><p>Break a heating/cooling path at every phase boundary and combine sensible heat with latent heat using consistent signs.</p></div></article>
    <article class=\"priority-card priority-high\"><span class=\"priority-rank\">03</span><div><div class=\"priority-title-row\"><h4>Conduction and thermal resistance</h4><span class=\"priority-badge\">Core</span></div><p>Use series/parallel resistance networks and radial shell resistance; derive junction temperatures by equating steady heat flow.</p></div></article>
    <article class=\"priority-card priority-medium\"><span class=\"priority-rank\">04</span><div><div class=\"priority-title-row\"><h4>Radiation and cooling</h4><span class=\"priority-badge\">Core</span></div><p>Use absolute temperature in fourth-power radiation laws; distinguish net Stefan exchange from Newton cooling's small-temperature-difference approximation.</p></div></article>
    <article class=\"priority-card priority-medium\"><span class=\"priority-rank\">05</span><div><div class=\"priority-title-row\"><h4>Expansion effects on density and motion</h4><span class=\"priority-badge\">Core</span></div><p>Track how thermal expansion changes density, buoyancy and a pendulum's period; state the small-change approximation.</p></div></article>
  </div><div class=\"priority-sources\"><strong>Official references</strong><a href=\"https://jeemain.nta.nic.in/document/syllabus-2027/\" target=\"_blank\" rel=\"noreferrer\">JEE Main 2027 syllabus · Thermal expansion, calorimetry and heat transfer</a><a href=\"https://jeeadv.ac.in/documents/jee-advanced-2026-syllabus.pdf\" target=\"_blank\" rel=\"noreferrer\">JEE Advanced 2026 syllabus · Conduction, Newton cooling and radiation laws</a></div>`;
}
const thermodynamicsFormulaItems = [
  [
    "Zeroth law of thermodynamics",
    "If A is in thermal equilibrium with C, and B is also in thermal equilibrium with C, then T_A=T_B. This defines temperature as a state variable.",
  ],
  [
    "Ideal gas equation",
    "PV=nRT=nN_Ak_BT. For molar mass M and mass density ρ: PM=ρRT.",
  ],
  [
    "State-variable changes",
    "ΔT=T_f−T_i, ΔP=P_f−P_i, and ΔV=V_f−V_i. Keep all changes signed consistently with the chosen initial/final states.",
  ],
  ["Boyle's law", "At constant temperature and amount: P₁V₁=P₂V₂."],
  [
    "Charles' law",
    "At constant pressure and amount: V₁/T₁=V₂/T₂, with absolute temperature.",
  ],
  [
    "Pressure law (Gay-Lussac law)",
    "At constant volume and amount: P₁/T₁=P₂/T₂, with absolute temperature.",
  ],
  ["Avogadro's law", "At the same pressure and temperature, V∝n; V₁/n₁=V₂/n₂."],
  [
    "First law: sign convention",
    "Q=ΔU+W, where Q is heat added to the gas and W is work done by the gas. Equivalently, ΔU=Q−W.",
  ],
  [
    "Internal energy of an ideal gas",
    "For constant active degrees of freedom f: U=(f/2)nRT and ΔU=(f/2)nRΔT=nC_VΔT. Internal energy depends only on temperature for an ideal gas.",
  ],
  [
    "Work in a quasi-static volume change",
    "W=∫(V_i to V_f) P_ext dV. For a reversible/quasi-static path, use the gas pressure P; expansion work is positive under the convention above.",
  ],
  ["Isochoric process", "ΔV=0, so W=0 and Q=ΔU=nC_VΔT."],
  ["Isobaric process", "W=PΔV=nRΔT; Q=nC_PΔT; ΔU=nC_VΔT."],
  [
    "Molar heat capacity",
    "For a temperature change at fixed process conditions: Q=nC_mΔT; use C_V for constant volume and C_P for constant pressure.",
  ],
  [
    "Mayer's relation and heat-capacity ratio",
    "For an ideal gas: C_P−C_V=R, γ=C_P/C_V, C_V=R/(γ−1), and C_P=γR/(γ−1). These are molar capacities.",
  ],
  [
    "Isothermal process for an ideal gas",
    "ΔT=0, ΔU=0, W=nRT ln(V_f/V_i)=nRT ln(P_i/P_f), and Q=W for a quasi-static process.",
  ],
  [
    "Reversible adiabatic relations",
    "Q=0; PV^γ=constant, TV^(γ−1)=constant, and T^γP^(1−γ)=constant for a fixed amount of ideal gas with constant γ.",
  ],
  [
    "Work and internal-energy change in a reversible adiabatic process",
    "W=(P_iV_i−P_fV_f)/(γ−1)=−ΔU, and ΔU=(P_fV_f−P_iV_i)/(γ−1).",
  ],
  [
    "Cyclic process",
    "After a complete cycle, ΔU=0, so net heat added equals net work done: Q_net=W_net. On a P–V diagram, the enclosed area is the net work, with sign from cycle direction.",
  ],
  [
    "Polytropic process: P T^m = constant",
    "The source relation gives W=nR(m+1)(T_f−T_i), for an ideal gas and m≠−1. The exponent m defines this specific process law.",
  ],
  [
    "Polytropic process: P V^m = constant",
    "W=nR(T_i−T_f)/(m−1), for an ideal gas and m≠1. The isothermal case m=1 is handled separately by the logarithmic formula.",
  ],
  [
    "Heat-engine efficiency",
    "η=W_out/Q_in=1−Q_out/Q_in, with 0≤η<1 for a real engine.",
  ],
  [
    "Carnot-engine efficiency",
    "For a reversible engine between hot and cold reservoirs: η_C=1−T_c/T_h, with both temperatures in kelvins. No engine between the same reservoirs is more efficient.",
  ],
  [
    "Mixing ideal gases: total moles and internal energy",
    "n_mix=n₁+n₂ and U_mix=U₁+U₂ for non-reacting gases in an isolated mixing process; conserve total energy and account for any boundary work.",
  ],
  [
    "Mixture heat capacities and gamma",
    "C_V,mix=(n₁C_V1+n₂C_V2)/(n₁+n₂); likewise for C_P. Then γ_mix=(n₁C_P1+n₂C_P2)/(n₁C_V1+n₂C_V2).",
  ],
  [
    "Second law: engine limit",
    "A cyclic engine cannot convert all heat taken from a single reservoir into work. Reversible engines set the maximum efficiency between two reservoirs.",
  ],
];
function renderThermodynamicsFormulaSheet() {
  const items = thermodynamicsFormulaItems
    .map(
      ([title, formula], i) =>
        `<li class=\"formula-item\" style=\"animation-delay:${Math.min(i * 18, 360)}ms\"><span class=\"formula-number\">${i + 1}</span><div><h4>${title}</h4><p>${formula}</p></div></li>`,
    )
    .join("");
  return `<div class=\"formula-sheet-heading\"><div><p class=\"formula-kicker\">CLASS 11 · CHAPTER 12 · JEE MAIN + ADVANCED</p><h3>Thermodynamics</h3><p class=\"formula-subtitle\">Numbered ideal-gas laws, first-law processes, work and heat-engine relations.</p></div><button id=\"downloadFormulaPdf\" class=\"download-sheet-btn\" type=\"button\"><span aria-hidden=\"true\">↓</span> Download PDF</button></div><ol class=\"formula-list\">${items}</ol><p class=\"formula-note\"><strong>Source audit:</strong> The Python file combines Kinetic Theory and Thermodynamics; molecular-speed, kinetic-pressure and degree-of-freedom formulas are reserved for the next chapter. Thermodynamic formulas use W as work done by the gas and Q as heat added. Isothermal and adiabatic equations require ideal-gas assumptions; the adiabatic equations further assume a reversible path and constant γ. Carnot relations and the second-law limit supplement the source for the JEE syllabus.</p>`;
}
const thermodynamicsFlashCards = [
  [
    "State the zeroth law.",
    "If A and B are each in thermal equilibrium with C, then A and B are in thermal equilibrium with each other.",
  ],
  [
    "What is the ideal-gas equation?",
    "PV=nRT. Use absolute temperature in kelvins.",
  ],
  ["State Boyle's law.", "At fixed T and n: P₁V₁=P₂V₂."],
  ["State Charles' law.", "At fixed P and n: V/T=constant, with T in kelvins."],
  [
    "State the pressure law.",
    "At fixed V and n: P/T=constant, with T in kelvins.",
  ],
  [
    "State the first law using work done by the gas.",
    "Q=ΔU+W, where positive Q enters the gas and positive W is done by the gas.",
  ],
  [
    "What is the ideal-gas internal-energy change?",
    "ΔU=nC_VΔT; it depends only on temperature.",
  ],
  [
    "How is quasi-static pressure-volume work calculated?",
    "W=∫P dV; expansion is positive under the work-by-gas convention.",
  ],
  ["What happens in an isochoric process?", "W=0, so Q=ΔU=nC_VΔT."],
  ["What is work in an isobaric ideal-gas process?", "W=PΔV=nRΔT."],
  [
    "State Mayer's relation.",
    "C_P−C_V=R for molar heat capacities of an ideal gas.",
  ],
  [
    "What are γ and heat capacities in terms of γ?",
    "γ=C_P/C_V; C_V=R/(γ−1), C_P=γR/(γ−1).",
  ],
  [
    "What are W, Q and ΔU in an isothermal ideal-gas process?",
    "ΔU=0; W=nRT ln(V_f/V_i); Q=W for a quasi-static process.",
  ],
  [
    "State the reversible adiabatic relations.",
    "PV^γ=constant, TV^(γ−1)=constant, T^γP^(1−γ)=constant, and Q=0.",
  ],
  [
    "What is work in a reversible adiabatic process?",
    "W=−ΔU=(P_iV_i−P_fV_f)/(γ−1).",
  ],
  [
    "What is the net heat-work relation for a complete cycle?",
    "ΔU_cycle=0, so Q_net=W_net; the signed P–V loop area is net work.",
  ],
  ["What is heat-engine efficiency?", "η=W_out/Q_in=1−Q_out/Q_in."],
  [
    "What is Carnot efficiency?",
    "η_C=1−T_c/T_h, with reservoir temperatures in kelvins.",
  ],
  [
    "Why can't a real heat engine reach 100% efficiency?",
    "The second law forbids complete conversion of heat from one reservoir into work in a cycle; heat must be rejected.",
  ],
  [
    "How do ideal-gas mixture heat capacities combine?",
    "Mole-weighted average: C_V,mix=Σn_iC_Vi/Σn_i; similarly for C_P, then γ_mix=C_P,mix/C_V,mix.",
  ],
  [
    "What are the source's two polytropic work formulas?",
    "For PT^m=constant: W=nR(m+1)(T_f−T_i). For PV^m=constant: W=nR(T_i−T_f)/(m−1), each outside its singular special case.",
  ],
  [
    "When may you use the isothermal logarithmic work formula?",
    "For an ideal gas on a quasi-static isothermal path; use W=nRT ln(V_f/V_i).",
  ],
];
function renderThermodynamicsFlashCards() {
  const cards = thermodynamicsFlashCards
    .map(
      ([question, answer], i) =>
        `<button class=\"flash-card\" type=\"button\" aria-pressed=\"false\" aria-label=\"Flash card ${i + 1}: ${question}\"><span class=\"flash-card-top\"><span>FLASH CARD ${String(i + 1).padStart(2, "0")}</span><span aria-hidden=\"true\">↻</span></span><span class=\"flash-front\"><strong>${question}</strong><span class=\"flash-hint\">Tap or click to reveal answer</span></span><span class=\"flash-back\"><span class=\"flash-answer-label\">ANSWER</span><span>${answer}</span></span></button>`,
    )
    .join("");
  return `<div class=\"resource-heading\"><div><p class=\"formula-kicker\">ACTIVE RECALL · CLASS 11</p><h3>Thermodynamics Flash Cards</h3><p class=\"formula-subtitle\">Recall the sign convention and process assumptions before revealing the answer.</p></div></div><div class=\"flash-card-grid\">${cards}</div>`;
}
function renderThermodynamicsExamPriorities() {
  return `<div class=\"resource-heading\"><div><p class=\"formula-kicker\">JEE MAIN + ADVANCED</p><h3>What to prioritise</h3><p class=\"formula-subtitle\">Mapped to the published thermodynamics syllabus and the existing solver formulas.</p></div></div><div class=\"priority-list\">
    <article class=\"priority-card priority-high\"><span class=\"priority-rank\">01</span><div><div class=\"priority-title-row\"><h4>First law and sign convention</h4><span class=\"priority-badge\">High</span></div><p>Keep heat added positive and work done by the gas positive; apply Q=ΔU+W to cycles and process paths.</p></div></article>
    <article class=\"priority-card priority-high\"><span class=\"priority-rank\">02</span><div><div class=\"priority-title-row\"><h4>Work on P–V paths</h4><span class=\"priority-badge\">High</span></div><p>Read work as signed area under the curve; compare isochoric, isobaric, isothermal and adiabatic paths.</p></div></article>
    <article class=\"priority-card priority-high\"><span class=\"priority-rank\">03</span><div><div class=\"priority-title-row\"><h4>Isothermal and adiabatic processes</h4><span class=\"priority-badge\">High</span></div><p>Separate Q, W and ΔU, and verify the ideal-gas, reversible-path and constant-γ assumptions before using process equations.</p></div></article>
    <article class=\"priority-card priority-medium\"><span class=\"priority-rank\">04</span><div><div class=\"priority-title-row\"><h4>Heat capacities and gas mixing</h4><span class=\"priority-badge\">Core</span></div><p>Use Mayer's relation, γ=C_P/C_V, and mole-weighted heat capacities for non-reacting ideal-gas mixtures.</p></div></article>
    <article class=\"priority-card priority-medium\"><span class=\"priority-rank\">05</span><div><div class=\"priority-title-row\"><h4>Heat engines and second law</h4><span class=\"priority-badge\">Core</span></div><p>Calculate efficiency from heat/work and use Carnot efficiency as the reversible upper limit between reservoirs.</p></div></article>
  </div><div class=\"priority-sources\"><strong>Official references</strong><a href=\"https://jeemain.nta.nic.in/document/syllabus-2027/\" target=\"_blank\" rel=\"noreferrer\">JEE Main 2027 syllabus · First and second laws, ideal-gas processes</a><a href=\"https://jeeadv.ac.in/documents/jee-advanced-2026-syllabus.pdf\" target=\"_blank\" rel=\"noreferrer\">JEE Advanced 2026 syllabus · First/second laws, reversible processes and Carnot engine</a></div>`;
}
const oscillationsWavesFormulaItems = [
  ["Angular frequency", "ω=2πf=2π/T; for a spring–mass oscillator, ω=√(k/m)."],
  [
    "SHM condition and restoring force",
    "a=−ω²x and F=−kx (k=mω²). The minus sign points toward equilibrium; the source stores the magnitudes without it.",
  ],
  [
    "Position in SHM",
    "x=A sin(ωt+φ) (or an equivalent cosine form); A is amplitude and φ is phase constant.",
  ],
  [
    "Velocity in SHM",
    "v=Aω cos(ωt+φ); at displacement x, v=±ω√(A²−x²). Both signs are possible.",
  ],
  ["Acceleration in SHM", "a=−Aω² sin(ωt+φ)=−ω²x."],
  ["Maximum speed and acceleration", "v_max=ωA; a_max=ω²A."],
  ["SHM energy", "K=(1/2)mω²(A²−x²), U=(1/2)mω²x², E=(1/2)mω²A²=K+U."],
  [
    "Equal kinetic and potential energy",
    "|x|=A/√2, |v|=ωA/√2 and |a|=ω²A/√2. The source lists the positive displacement branch.",
  ],
  [
    "Simple pendulum (small angle)",
    "T=2π√(l/g), f=(1/2π)√(g/l). Valid for small angular oscillations.",
  ],
  [
    "Pendulum in a vertically accelerating lift",
    "Replace g by effective g: upward acceleration a_up gives g_eff=g+a_up; downward acceleration a_down gives g_eff=g−a_down (when positive). T=2π√(l/g_eff). If the lift accelerates down faster than g, g_eff=a_down−g and the effective direction reverses.",
  ],
  [
    "Pendulum in a horizontally accelerating frame",
    "g_eff=√(g²+a²), so T=2π√(l/g_eff); equilibrium tilts with tan θ=a/g.",
  ],
  [
    "Pendulum in a liquid",
    "For a fully immersed bob of density ρ_b in liquid density ρ_l: g_eff=g(ρ_b−ρ_l)/ρ_b and T=2π√(l/g_eff), assuming ρ_b>ρ_l.",
  ],
  [
    "Temperature effect on pendulum",
    "For small expansion, L_f=L_i(1+αΔT), and ΔT_f/T_i≈(1/2)αΔT.",
  ],
  [
    "Compound (physical) pendulum",
    "T=2π√(I/(mgd))=2π√((k_g²+d²)/(gd)), where d is pivot-to-COM distance and I=m(k_g²+d²).",
  ],
  [
    "Change in pendulum period with altitude or depth",
    "At altitude H: g_H=g[R/(R+H)]² and T_H=2π√(l/g_H). At depth d≪R: g_d≈g(1−d/R) and T_d=2π√(l/g_d), assuming uniform Earth density for the depth approximation.",
  ],
  [
    "Infinite-depth (long-string) pendulum approximation",
    "For a bob at distance l from the surface of a spherical Earth of radius R, T=2π√(1/[g(1/R+1/l)]), using the inverse-square gravity model.",
  ],
  [
    "Pendulum thread elongation under bob load",
    "For thread length L, Young's modulus Y, area S and bob mass M: ΔL=MgL/(YS); the new period is T=2π√((L+ΔL)/g). Small extension may be approximated to first order.",
  ],
  ["Torsional pendulum", "τ=−Cθ; T=2π√(I/C), where C is torsional constant."],
  [
    "Spring–mass oscillator",
    "T=2π√(m/k), ω=√(k/m); spring potential U=(1/2)kx² and total energy E=(1/2)kA².",
  ],
  [
    "Springs in series and parallel",
    "Two springs: k_series=k₁k₂/(k₁+k₂); k_parallel=k₁+k₂. For n identical springs: k/n in series and nk in parallel.",
  ],
  [
    "Cut spring",
    "For a uniform spring, stiffness is inversely proportional to its length: a piece of length ℓ_i cut from original length ℓ has k_i=kℓ/ℓ_i.",
  ],
  [
    "Two masses connected by a spring",
    "For relative oscillation, μ=m₁m₂/(m₁+m₂), so T=2π√(μ/k).",
  ],
  ["Wave frequency, wavelength and speed", "v=fλ=ω/k; f=1/T, ω=2πf, k=2π/λ."],
  [
    "Progressive wave travelling +x",
    "y=A sin(ωt−kx+φ); travelling −x: y=A sin(ωt+kx+φ).",
  ],
  [
    "Phase difference",
    "At the same time, Δφ=2πΔx/λ=kΔx; at the same position, Δφ=2πΔt/T=ωΔt.",
  ],
  [
    "Wave equation",
    "For a one-dimensional travelling wave: ∂²y/∂x²=(1/v²)∂²y/∂t².",
  ],
  [
    "Linear mass density of a string",
    "μ=m/L; transverse wave speed v=√(F_T/μ), where F_T is string tension.",
  ],
  [
    "Sound speed in a medium",
    "v=√(B/ρ) for fluids and v=√(Y/ρ) for a slender solid rod (longitudinal wave). B is bulk modulus; Y is Young's modulus.",
  ],
  [
    "Sound speed in an ideal gas",
    "v=√(γP/ρ)=√(γRT/M), for adiabatic sound propagation; M is molar mass in kg/mol.",
  ],
  [
    "Wave intensity and average power",
    "For a sinusoidal plane sound wave: I=(1/2)ρvω²A²=2π²ρv f²A²; power through area S is P=IS.",
  ],
  [
    "Sound level",
    "β=10 log₁₀(I/I₀) dB, with reference intensity I₀=10⁻¹² W m⁻² in air.",
  ],
  [
    "Pressure amplitude in a sound wave",
    "Δp_max=BkA=BωA/v; instantaneous pressure variation is sinusoidal and is in phase with longitudinal displacement gradient, not displacement.",
  ],
  [
    "Superposition and beats",
    "Resultant displacement is the algebraic sum. For close frequencies f₁ and f₂, beat frequency f_beat=|f₁−f₂|.",
  ],
  [
    "Standing wave",
    "Two equal waves travelling oppositely form y=2A sin(kx)cos(ωt) (phase choice may vary); node-to-node and antinode-to-antinode spacing is λ/2, node-to-neighbouring-antinode is λ/4.",
  ],
  [
    "Standing-wave node and antinode amplitudes",
    "A_node=0; A_antinode=2A, where A is the amplitude of each constituent wave.",
  ],
  [
    "String fixed at both ends",
    "f_n=nv/(2L)=n/(2L)√(F_T/μ), n=1,2,3,…; all integer harmonics occur.",
  ],
  [
    "Open organ pipe",
    "f_n=nv/(2L), n=1,2,3,…; all integer harmonics occur (end correction neglected).",
  ],
  [
    "Pipe closed at one end",
    "f_n=(2n−1)v/(4L), n=1,2,3,…; only odd harmonics occur (end correction neglected).",
  ],
  [
    "Resonance",
    "Resonance occurs when driving frequency matches a natural frequency; for an ideal pipe/string use its allowed harmonic frequencies.",
  ],
  [
    "Doppler effect in sound",
    "For source/observer moving along the line, f′=f(v±v_o)/(v∓v_s): choose +v_o toward source and −v_o away; choose −v_s toward observer and +v_s away. Speeds are relative to the medium.",
  ],
  [
    "Reflection at a fixed end",
    "A reflected transverse pulse inverts (phase change π); at a free end it reflects without inversion. Reflection/transmission amplitude relations depend on the two media and wave impedance.",
  ],
  [
    "Bulk modulus and Newton–Laplace sound speed",
    "B_iso=P; B_adiabatic=γP. Thus Newton's isothermal estimate is √(P/ρ), while the correct adiabatic gas speed is √(γP/ρ).",
  ],
  [
    "Pressure oscillation in a sound wave",
    "For a progressive plane sound wave, Δp=BkA cos(ωt−kx) (phase convention dependent), with amplitude Δp_max=BkA. Absolute pressure is p_atm+Δp; the source compression/rarefaction entries give the extreme values p_atm±BkA.",
  ],
  [
    "Wave power and reflection/transmission (source relations)",
    "Source sinusoidal-wave power: P=2π²ρSf²vA² and I=P/S. Its interface amplitude entries are A_t=2v₂A_i/(v₁+v₂), A_r=(v₂−v₁)A_i/(v₁+v₂), with power fractions ((v₁−v₂)/(v₁+v₂))² and 4v₁v₂/(v₁+v₂)². These coefficients assume the source's stated ideal interface model; general strings require impedance matching.",
  ],
  [
    "Heavy uniform rope (source special case)",
    "For a uniform hanging rope of total mass M and length L, the source gives tension T(x)=Mgx/L and local wave speed v=√(gx), where x is measured upward from the free end. Its transit-time expressions assume the same ideal setup.",
  ],
  [
    "Standing-wave particle speed",
    "The source's maximum transverse particle speed at an antinode is v_particle,max=2Aω, where A is the amplitude of each travelling wave.",
  ],
  [
    "String fixed at one end and free at the other",
    "Allowed frequencies are odd quarter-wave modes: f_n=(2n−1)v/(4L), n=1,2,3,… . The source expression using n directly is only valid if n is restricted to odd integers.",
  ],
  [
    "Sound in rods and fluids",
    "Source relations: v=√(Y/ρ) for longitudinal waves in a thin rod; v=√(B/ρ) in a fluid. The source stress/pressure definitions are σ=F/S and p=F/S, respectively (uniform normal force).",
  ],
  [
    "Source completeness note for SHM special cases",
    "Spring-supported elastic wire: T=2π√(ML/(YS)). Spring-block immersed in liquid: equilibrium extension x=Mg(ρ_b−ρ_l)/(kρ_b). Their use requires the source's idealised geometry and equilibrium assumptions.",
  ],
];
function renderOscillationsWavesFormulaSheet() {
  const items = oscillationsWavesFormulaItems
    .map(
      ([title, formula], i) =>
        `<li class="formula-item" style="animation-delay:${Math.min(i * 20, 360)}ms"><span class="formula-number">${i + 1}</span><div><h4>${title}</h4><p>${formula}</p></div></li>`,
    )
    .join("");
  return `<div class="formula-sheet-heading"><div><p class="formula-kicker">CLASS 11 · CHAPTER 14 · JEE MAIN + ADVANCED</p><h3>Oscillations &amp; Waves</h3><p class="formula-subtitle">Combined, serially numbered revision sheet audited against SHM.py and Waves.py.</p></div><button id="downloadFormulaPdf" class="download-sheet-btn" type="button"><span aria-hidden="true">↓</span> Download PDF</button></div><ol class="formula-list">${items}</ol><p class="formula-note"><strong>Source audit:</strong> I reviewed all 35 SHM and 43 Waves Formula declarations, plus their solver formula dictionaries. The source SHM force and acceleration omit the restoring minus sign, so signed forms are corrected here; the speed–displacement relation needs ±. The source one-end-fixed string and closed-pipe formulas label every integer as a harmonic, but only odd modes are allowed. Its gas sound-speed expression in the pipe formulas uses Young's modulus where γ is required. Pendulum-in-liquid, accelerated-frame and other special cases are shown with assumptions. Beats, Doppler effect, superposition and the wave equation are added to complete the official JEE syllabus.</p>`;
}
const oscillationsWavesFlashCards = [
  [
    "What is the defining SHM acceleration relation?",
    "a=−ω²x: acceleration is proportional to displacement and points toward equilibrium.",
  ],
  [
    "What is the velocity at displacement x in SHM?",
    "v=±ω√(A²−x²); the sign depends on direction of motion.",
  ],
  [
    "What is total energy in a spring oscillator?",
    "E=(1/2)kA²=(1/2)mω²A²; it is conserved for an ideal oscillator.",
  ],
  [
    "When are kinetic and potential energies equal in SHM?",
    "At |x|=A/√2; each energy is half the total.",
  ],
  [
    "When is the simple-pendulum formula valid?",
    "For small angular oscillations; T=2π√(l/g).",
  ],
  [
    "How does a vertical lift affect a pendulum period?",
    "Use effective gravity: g+a for upward acceleration; g−a for downward acceleration while the lift remains supported.",
  ],
  [
    "What is a physical pendulum's period?",
    "T=2π√(I/(mgd)), with I about the pivot and d from pivot to centre of mass.",
  ],
  [
    "What is a torsional pendulum's period?",
    "T=2π√(I/C), where C is torsional constant.",
  ],
  [
    "What is the effective mass for two masses joined by a spring?",
    "Reduced mass μ=m₁m₂/(m₁+m₂); T=2π√(μ/k).",
  ],
  ["What relation connects wave speed, frequency and wavelength?", "v=fλ=ω/k."],
  [
    "Which travelling-wave sign moves toward +x?",
    "y=A sin(ωt−kx+φ) travels in +x; the +kx form travels in −x.",
  ],
  [
    "How far apart are adjacent nodes?",
    "λ/2; a node and its nearest antinode are λ/4 apart.",
  ],
  [
    "Which harmonics occur in a string fixed at both ends?",
    "All integer harmonics: f_n=nv/(2L), n=1,2,3,…",
  ],
  [
    "Which harmonics occur in a pipe closed at one end?",
    "Only odd harmonics: f_n=(2n−1)v/(4L), n=1,2,3,…",
  ],
  ["What is the beat frequency for two nearby tones?", "f_beat=|f₁−f₂|."],
  [
    "What determines sound speed in an ideal gas?",
    "v=√(γP/ρ)=√(γRT/M), for adiabatic propagation.",
  ],
  [
    "What is the Doppler shift rule for sound?",
    "f′=f(v±v_o)/(v∓v_s); signs depend on motion toward or away, and velocities are measured relative to the medium.",
  ],
  [
    "What are the source audit's main corrections?",
    "Restore minus signs in SHM restoring force/acceleration, include ± for velocity at a given displacement, restrict closed-pipe/one-end string modes to odd harmonics, and use γ rather than Young's modulus in gas pipe sound speed.",
  ],
];
function renderOscillationsWavesFlashCards() {
  const cards = oscillationsWavesFlashCards
    .map(
      ([question, answer], i) =>
        `<button class="flash-card" type="button" aria-pressed="false" aria-label="Flash card ${i + 1}: ${question}"><span class="flash-card-top"><span>FLASH CARD ${String(i + 1).padStart(2, "0")}</span><span aria-hidden="true">↻</span></span><span class="flash-front"><strong>${question}</strong><span class="flash-hint">Tap or click to reveal answer</span></span><span class="flash-back"><span class="flash-answer-label">ANSWER</span><span>${answer}</span></span></button>`,
    )
    .join("");
  return `<div class="resource-heading"><div><p class="formula-kicker">ACTIVE RECALL · CLASS 11</p><h3>Oscillations &amp; Waves Flash Cards</h3><p class="formula-subtitle">Recall the model, boundary conditions and assumptions before revealing.</p></div></div><div class="flash-card-grid">${cards}</div>`;
}
function renderOscillationsWavesExamPriorities() {
  return `<div class="resource-heading"><div><p class="formula-kicker">JEE MAIN + ADVANCED</p><h3>What to prioritise</h3><p class="formula-subtitle">Syllabus-led checklist; topics are not ranked by claimed past-paper frequency.</p></div></div><div class="priority-list">
    <article class="priority-card priority-high"><span class="priority-rank">01</span><div><div class="priority-title-row"><h4>SHM graphs, phase and energy</h4><span class="priority-badge">High</span></div><p>Connect x, v and a; identify extrema, phase differences, energy exchange and spring combinations.</p></div></article>
    <article class="priority-card priority-high"><span class="priority-rank">02</span><div><div class="priority-title-row"><h4>Simple and compound oscillators</h4><span class="priority-badge">High</span></div><p>Use the small-angle pendulum, effective gravity, spring systems and physical pendulum with clear assumptions.</p></div></article>
    <article class="priority-card priority-high"><span class="priority-rank">03</span><div><div class="priority-title-row"><h4>Progressive-wave representation and superposition</h4><span class="priority-badge">High</span></div><p>Read direction, phase, wavelength and speed from y(x,t); form and interpret stationary waves.</p></div></article>
    <article class="priority-card priority-high"><span class="priority-rank">04</span><div><div class="priority-title-row"><h4>Strings, air columns and resonance</h4><span class="priority-badge">High</span></div><p>Apply boundary conditions: strings/open pipes support all integer harmonics, while a pipe closed at one end supports odd harmonics.</p></div></article>
    <article class="priority-card priority-medium"><span class="priority-rank">05</span><div><div class="priority-title-row"><h4>Beats, sound speed and Doppler effect</h4><span class="priority-badge">Core</span></div><p>Track medium-relative motion and distinguish material properties used for sound speed in solids, fluids and gases.</p></div></article>
  </div><div class="priority-sources"><strong>Official references</strong><a href="https://jeemain.nta.nic.in/document/syllabus-2027/" target="_blank" rel="noreferrer">JEE Main 2027 syllabus · Oscillations and Waves</a><a href="https://jeeadv.ac.in/documents/jee-advanced-2026-syllabus.pdf" target="_blank" rel="noreferrer">JEE Advanced 2026 syllabus · SHM, waves, resonance, beats and Doppler effect</a></div>`;
}

const ktgFormulaItems = [
  [
    "Ideal-gas equation and molecule count",
    "PV=nRT=Nk_BT, where N=nN_A and k_B=R/N_A. Use T in kelvins.",
  ],
  [
    "Kinetic theory pressure equation",
    "P=(1/3)ρv_rms², or PV=(1/3)M_gas v_rms², where M_gas is the total gas mass.",
  ],
  [
    "Mean translational kinetic energy",
    "Per molecule: ⟨K_trans⟩=(3/2)k_BT. Per mole: (3/2)RT.",
  ],
  [
    "RMS speed",
    "v_rms=√(3k_BT/m₀)=√(3RT/M), where m₀ is molecular mass and M is molar mass in kg/mol.",
  ],
  ["Mean speed", "v_avg=√(8k_BT/(πm₀))=√(8RT/(πM))."],
  ["Most-probable speed", "v_mp=√(2k_BT/m₀)=√(2RT/M)."],
  [
    "Order of molecular speeds",
    "v_rms > v_avg > v_mp for a Maxwell–Boltzmann gas at a given temperature.",
  ],
  ["Boltzmann constant", "k_B=R/N_A≈1.380649×10⁻²³ J/K; R=N_Ak_B."],
  [
    "Equipartition theorem",
    "Each active quadratic energy term contributes (1/2)k_BT per molecule, or (1/2)RT per mole.",
  ],
  [
    "Energy in one active vibrational mode",
    "A harmonic vibrational mode has kinetic and potential quadratic terms, so its mean energy is k_BT per molecule or RT per mole.",
  ],
  [
    "Ideal-gas internal energy from active degrees of freedom",
    "For f active quadratic degrees per molecule: U=(f/2)nRT and ΔU=(f/2)nRΔT=nC_VΔT.",
  ],
  [
    "Degrees of freedom and heat capacities",
    "C_V=(f/2)R, C_P=((f+2)/2)R, and γ=C_P/C_V=(f+2)/f, for an ideal gas with constant active f.",
  ],
  [
    "Monoatomic ideal gas",
    "At ordinary temperatures f=3: C_V=3R/2, C_P=5R/2, γ=5/3.",
  ],
  [
    "Diatomic ideal gas",
    "With vibration frozen (ordinary temperatures): f=5, C_V=5R/2, C_P=7R/2, γ=7/5. With one vibrational mode fully active, add 2 quadratic degrees: f=7 and γ=9/7.",
  ],
  [
    "Vibrational modes versus energy degrees",
    "A vibrational mode counts as one mode but contributes two quadratic energy degrees when fully active. Count translational, rotational and active vibrational contributions consistently.",
  ],
  [
    "Mean free path for hard-sphere molecules",
    "λ=1/(√2πd²n_N)=k_BT/(√2πd²P), where d is molecular diameter and n_N=N/V is number density. This uses the dilute hard-sphere model.",
  ],
  [
    "Molecular number density from ideal-gas pressure",
    "N/V=P/(k_BT); molar concentration n/V=P/(RT).",
  ],
  ["Gas density and molar mass", "ρ=PM/(RT), equivalently PM=ρRT."],
  [
    "Speed from pressure and density",
    "Combining kinetic theory with the ideal-gas equation: v_rms=√(3P/ρ).",
  ],
];
function renderKtgFormulaSheet() {
  const items = ktgFormulaItems
    .map(
      ([title, formula], i) =>
        `<li class=\"formula-item\" style=\"animation-delay:${Math.min(i * 20, 360)}ms\"><span class=\"formula-number\">${i + 1}</span><div><h4>${title}</h4><p>${formula}</p></div></li>`,
    )
    .join("");
  return `<div class=\"formula-sheet-heading\"><div><p class=\"formula-kicker\">CLASS 11 · CHAPTER 13 · JEE MAIN + ADVANCED</p><h3>Kinetic Theory of Gases</h3><p class=\"formula-subtitle\">Numbered molecular-speed, pressure, equipartition and mean-free-path relations.</p></div><button id=\"downloadFormulaPdf\" class=\"download-sheet-btn\" type=\"button\"><span aria-hidden=\"true\">↓</span> Download PDF</button></div><ol class=\"formula-list\">${items}</ol><p class=\"formula-note\"><strong>Source audit:</strong> The Python file combines KTG and Thermodynamics; its molecular-speed, kinetic-pressure, Boltzmann and equipartition relations are represented here, while process equations stay in Chapter 12. The source degree-of-freedom helper reports 3N as the total even when it lists vibrational modes; that undercounts energy degrees when vibration is active. One fully active harmonic mode contributes two quadratic terms. Mean free path is added from the JEE Main syllabus because it is absent from the source file.</p>`;
}
const ktgFlashCards = [
  [
    "What is the ideal-gas equation in molecule and mole form?",
    "PV=Nk_BT=nRT, with N=nN_A and k_B=R/N_A.",
  ],
  ["State the kinetic theory pressure relation.", "P=(1/3)ρv_rms²."],
  [
    "What is a molecule's mean translational kinetic energy?",
    "(3/2)k_BT; per mole it is (3/2)RT.",
  ],
  [
    "What is RMS speed in terms of molar mass?",
    "v_rms=√(3RT/M), with M in kg/mol.",
  ],
  ["What is mean molecular speed?", "v_avg=√(8RT/(πM))."],
  ["What is most-probable molecular speed?", "v_mp=√(2RT/M)."],
  ["Order RMS, mean and most-probable speeds.", "v_rms>v_avg>v_mp."],
  ["What is the Boltzmann constant relation?", "k_B=R/N_A."],
  [
    "State equipartition for one active quadratic term.",
    "Mean energy is (1/2)k_BT per molecule or (1/2)RT per mole.",
  ],
  [
    "How much energy does a fully active harmonic vibrational mode contribute?",
    "k_BT per molecule, because it has kinetic and potential quadratic terms; RT per mole.",
  ],
  [
    "What are f, C_V, C_P and γ for an ordinary-temperature monoatomic gas?",
    "f=3, C_V=3R/2, C_P=5R/2, γ=5/3.",
  ],
  [
    "What are the ordinary-temperature diatomic values when vibration is frozen?",
    "f=5, C_V=5R/2, C_P=7R/2, γ=7/5.",
  ],
  [
    "How should a fully active diatomic vibration be counted?",
    "One vibrational mode adds two quadratic energy degrees, giving f=7 and γ=9/7.",
  ],
  [
    "What is the general internal energy for f active degrees?",
    "U=(f/2)nRT; ΔU=(f/2)nRΔT.",
  ],
  [
    "What is mean free path for hard-sphere molecules?",
    "λ=1/(√2πd²n_N), where d is molecular diameter and n_N is number density.",
  ],
  [
    "How is mean free path written using pressure?",
    "λ=k_BT/(√2πd²P), for a dilute hard-sphere gas.",
  ],
  ["What is number density for an ideal gas?", "N/V=P/(k_BT)."],
  ["What is gas density in terms of molar mass?", "ρ=PM/(RT)."],
  ["How do pressure and density determine RMS speed?", "v_rms=√(3P/ρ)."],
  [
    "What is the source helper's degree-of-freedom counting issue?",
    "It reports total f=3N even while listing vibration. If a harmonic vibrational mode is active, its kinetic and potential terms contribute two energy degrees.",
  ],
];
function renderKtgFlashCards() {
  const cards = ktgFlashCards
    .map(
      ([question, answer], i) =>
        `<button class=\"flash-card\" type=\"button\" aria-pressed=\"false\" aria-label=\"Flash card ${i + 1}: ${question}\"><span class=\"flash-card-top\"><span>FLASH CARD ${String(i + 1).padStart(2, "0")}</span><span aria-hidden=\"true\">↻</span></span><span class=\"flash-front\"><strong>${question}</strong><span class=\"flash-hint\">Tap or click to reveal answer</span></span><span class=\"flash-back\"><span class=\"flash-answer-label\">ANSWER</span><span>${answer}</span></span></button>`,
    )
    .join("");
  return `<div class=\"resource-heading\"><div><p class=\"formula-kicker\">ACTIVE RECALL · CLASS 11</p><h3>Kinetic Theory Flash Cards</h3><p class=\"formula-subtitle\">Recall the molecular model, equation and conditions before revealing the answer.</p></div></div><div class=\"flash-card-grid\">${cards}</div>`;
}
function renderKtgExamPriorities() {
  return `<div class=\"resource-heading\"><div><p class=\"formula-kicker\">JEE MAIN + ADVANCED</p><h3>What to prioritise</h3><p class=\"formula-subtitle\">Syllabus-led review across molecular speeds, kinetic pressure and energy degrees.</p></div></div><div class=\"priority-list\">
    <article class=\"priority-card priority-high\"><span class=\"priority-rank\">01</span><div><div class=\"priority-title-row\"><h4>RMS speed and kinetic interpretation of temperature</h4><span class=\"priority-badge\">High</span></div><p>Derive the pressure relation and connect mean translational kinetic energy to absolute temperature.</p></div></article>
    <article class=\"priority-card priority-high\"><span class=\"priority-rank\">02</span><div><div class=\"priority-title-row\"><h4>Three characteristic molecular speeds</h4><span class=\"priority-badge\">High</span></div><p>Use molar mass in kg/mol, compare v_rms, v_avg and v_mp, and track their square-root temperature dependence.</p></div></article>
    <article class=\"priority-card priority-high\"><span class=\"priority-rank\">03</span><div><div class=\"priority-title-row\"><h4>Equipartition, degrees of freedom and specific heats</h4><span class=\"priority-badge\">High</span></div><p>Separate vibrational mode counts from quadratic energy degrees; apply C_V, C_P and γ only to active modes.</p></div></article>
    <article class=\"priority-card priority-medium\"><span class=\"priority-rank\">04</span><div><div class=\"priority-title-row\"><h4>Mean free path</h4><span class=\"priority-badge\">Core</span></div><p>Know its hard-sphere expression and how mean free path changes with pressure and temperature.</p></div></article>
    <article class=\"priority-card priority-medium\"><span class=\"priority-rank\">05</span><div><div class=\"priority-title-row\"><h4>Ideal-gas density and number relations</h4><span class=\"priority-badge\">Core</span></div><p>Move consistently between molecular mass, molar mass, number density, mass density and the ideal-gas equation.</p></div></article>
  </div><div class=\"priority-sources\"><strong>Official references</strong><a href=\"https://jeemain.nta.nic.in/document/syllabus-2027/\" target=\"_blank\" rel=\"noreferrer\">JEE Main 2027 syllabus · Kinetic theory, degrees of freedom and mean free path</a><a href=\"https://jeeadv.ac.in/documents/jee-advanced-2026-syllabus.pdf\" target=\"_blank\" rel=\"noreferrer\">JEE Advanced 2026 syllabus · RMS, average and most-probable speeds</a></div>`;
}
function downloadFormulaPdf(chapterName = "Units & Measurements", index = 0) {
  const oldTitle = document.title;
  const safeTitle = chapterName.replaceAll("&", "and");
  document.title = `Class 11 Chapter ${index + 1} - ${safeTitle} Formula Sheet`;
  window.print();
  window.setTimeout(() => {
    document.title = oldTitle;
  }, 800);
}
renderChapters();

function addSolveFiles(fileList) {
  let added = 0;
  for (const rawFile of fileList) {
    let file = rawFile;
    const isAllowedMime = /^(application\/pdf|image\/(png|jpe?g|webp))$/i.test(
      file.type,
    );
    const isAllowedExt = /\.(pdf|png|jpe?g|webp)$/i.test(file.name || "");
    if (!isAllowedExt && !isAllowedMime) {
      showMessage(
        `${file.name || "File"}: only PDF and image files are supported.`,
      );
      continue;
    }
    if (!file.name || !/\./.test(file.name)) {
      const ext =
        file.type === "application/pdf"
          ? "pdf"
          : (file.type.split("/")[1] || "png").replace("jpeg", "jpg");
      file = new File([file], `pasted-${Date.now()}.${ext}`, {
        type: file.type,
      });
    }
    if (file.size > 10 * 1024 * 1024) {
      showMessage(`${file.name}: file is larger than 10 MB.`);
      continue;
    }
    if (selectedFiles.length >= 4) {
      showMessage("Add up to 4 files at a time.");
      break;
    }
    if (
      !selectedFiles.some((f) => f.name === file.name && f.size === file.size)
    ) {
      selectedFiles.push(file);
      added += 1;
    }
  }
  if (added > 0 || selectedFiles.length) renderFiles();
}

$("#uploadButton")?.addEventListener("click", () => $("#fileInput")?.click());
$("#fileInput")?.addEventListener("change", (e) => {
  addSolveFiles(e.target.files);
  e.target.value = "";
});

const solveCardEl = $("#solveCard");
if (solveCardEl) {
  ["dragenter", "dragover"].forEach((evtName) => {
    solveCardEl.addEventListener(evtName, (e) => {
      e.preventDefault();
      solveCardEl.classList.add("is-dragover");
    });
  });
  ["dragleave", "dragend"].forEach((evtName) => {
    solveCardEl.addEventListener(evtName, (e) => {
      if (!solveCardEl.contains(e.relatedTarget)) {
        solveCardEl.classList.remove("is-dragover");
      }
    });
  });
  solveCardEl.addEventListener("drop", (e) => {
    e.preventDefault();
    solveCardEl.classList.remove("is-dragover");
    if (e.dataTransfer?.files?.length) {
      addSolveFiles(e.dataTransfer.files);
    }
  });
  solveCardEl.addEventListener("paste", (e) => {
    const items = [...(e.clipboardData?.items || [])];
    const files = items
      .filter((item) => item.kind === "file")
      .map((item) => item.getAsFile())
      .filter(Boolean);
    if (files.length) {
      e.preventDefault();
      addSolveFiles(files);
    }
  });
}
function renderFiles() {
  const list = $("#fileList");
  list.replaceChildren();
  selectedFiles.forEach((file, i) => {
    const chip = document.createElement("div");
    chip.className = "file-chip";
    chip.innerHTML = `<span>▧ ${file.name}</span><button aria-label="Remove ${file.name}">×</button>`;
    $("button", chip).addEventListener("click", () => {
      selectedFiles.splice(i, 1);
      renderFiles();
    });
    list.append(chip);
  });
}
function showMessage(text) {
  hideSolveLoading();
  const message = $("#solveMessage");
  message.replaceChildren();
  message.textContent = text;
}
function hideSolveLoading() {
  const overlay = document.querySelector(".solve-loading-overlay");
  if (overlay) {
    overlay._cleanup?.();
    overlay.remove();
  }
  document.body.classList.remove("is-solving");
}
function startBlackHoleCanvas(canvas) {
  const isMobilePerf =
    Boolean(window.matchMedia?.("(pointer: coarse)").matches) ||
    Math.min(window.innerWidth || 9999, window.innerHeight || 9999) < 768;
  const gl =
    canvas.getContext("webgl", {
      alpha: true,
      antialias: !isMobilePerf,
      powerPreference: isMobilePerf ? "low-power" : "high-performance",
    }) ||
    canvas.getContext("experimental-webgl", {
      alpha: true,
      antialias: !isMobilePerf,
    });
  if (!gl) return startBlackHole2DFallback(canvas);

  const vertSrc = `
    attribute vec2 a_pos;
    void main() {
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const fragSrc = `
    precision ${isMobilePerf ? "mediump" : "highp"} float;
    uniform sampler2D u_tex;
    uniform vec2 u_res;
    uniform vec2 u_imgRes;
    uniform float u_time;
    uniform vec2 u_pointer;
    uniform float u_pulse;

    float hash2(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    vec4 cubicWeight(float x) {
      float x2 = x * x;
      float x3 = x2 * x;
      vec4 w;
      w.x = -0.5 * x3 + x2 - 0.5 * x;
      w.y = 1.5 * x3 - 2.5 * x2 + 1.0;
      w.z = -1.5 * x3 + 2.0 * x2 + 0.5 * x;
      w.w = 0.5 * x3 - 0.5 * x2;
      return w;
    }

    vec3 sampleBicubic(vec2 uv) {
      vec2 texSize = max(u_imgRes, vec2(1.0));
      vec2 texCoord = uv * texSize - 0.5;
      vec2 f = fract(texCoord);
      vec2 base = floor(texCoord);
      vec4 wx = cubicWeight(f.x);
      vec4 wy = cubicWeight(f.y);
      vec3 col = vec3(0.0);
      for (int j = -1; j <= 2; j++) {
        float yw = j == -1 ? wy.x : (j == 0 ? wy.y : (j == 1 ? wy.z : wy.w));
        vec3 row = vec3(0.0);
        for (int i = -1; i <= 2; i++) {
          float xw = i == -1 ? wx.x : (i == 0 ? wx.y : (i == 1 ? wx.z : wx.w));
          vec2 coord = clamp((base + vec2(float(i), float(j)) + 0.5) / texSize, 0.001, 0.999);
          row += texture2D(u_tex, coord).rgb * xw;
        }
        col += row * yw;
      }
      return clamp(col, 0.0, 1.0);
    }

    vec3 sampleSharpened(vec2 uv) {
      ${
        isMobilePerf
          ? `return texture2D(u_tex, clamp(uv, 0.001, 0.999)).rgb;`
          : `vec2 px = 0.75 / max(u_imgRes, vec2(1.0));
      vec3 c = sampleBicubic(uv);
      vec3 blur = (
        sampleBicubic(uv + vec2(0.0, px.y)) +
        sampleBicubic(uv - vec2(0.0, px.y)) +
        sampleBicubic(uv + vec2(px.x, 0.0)) +
        sampleBicubic(uv - vec2(px.x, 0.0))
      ) * 0.25;
      return clamp(c + (c - blur) * 1.15, 0.0, 1.4);`
      }
    }

    vec2 flowSampleOffset(vec2 uv, vec2 center, float phase) {
      vec2 d = uv - center;
      float tilt = -0.45;
      float ct = cos(tilt), st = sin(tilt);
      vec2 p = mat2(ct, -st, st, ct) * d;
      vec2 ep = vec2(p.x * 0.62, p.y * 1.45);
      float r = length(ep);

      float mask = smoothstep(0.02, 0.08, r) * smoothstep(0.66, 0.16, r);
      float angVel = (0.34 / (r + 0.18)) * phase * mask * (1.0 + 0.35 * u_pulse);
      float ca = cos(angVel), sa = sin(angVel);
      vec2 rotated = mat2(ca, -sa, sa, ca) * ep;
      rotated.x /= 0.62;
      rotated.y /= 1.45;
      vec2 back = mat2(ct, st, -st, ct) * rotated;
      return clamp(center + back, 0.002, 0.998);
    }

    void main() {
      vec2 screenUv = gl_FragCoord.xy / u_res;
      float screenAspect = u_res.x / max(u_res.y, 1.0);
      float imgAspect = u_imgRes.x / max(u_imgRes.y, 1.0);
      vec2 uv = screenUv;
      if (screenAspect > imgAspect) {
        float scale = imgAspect / screenAspect;
        uv.y = (uv.y - 0.5) * scale + 0.5;
      } else {
        float scale = screenAspect / imgAspect;
        uv.x = (uv.x - 0.5) * scale + 0.5;
      }

      float breath = 1.0 - 0.018 * sin(u_time * 0.45);
      uv = (uv - 0.5) * breath + 0.5 - u_pointer * 0.015;

      vec2 core = vec2(0.50, 0.56);

      float cycle = u_time * 0.24;
      float p0 = fract(cycle);
      float p1 = fract(cycle + 0.5);
      float blend = abs(p0 * 2.0 - 1.0);

      vec2 uv0 = flowSampleOffset(uv, core, p0 - 0.5);
      vec2 uv1 = flowSampleOffset(uv, core, p1 - 0.5);

      vec3 c0 = sampleSharpened(uv0);
      vec3 c1 = sampleSharpened(uv1);
      vec3 col = mix(c0, c1, blend);

      col = pow(max(col, 0.0), vec3(1.08)) * 1.12;

      float coreDist = length((uv - core) * vec2(screenAspect, 1.0));
      float pulse = 0.85 + 0.25 * sin(u_time * 2.1) + 0.35 * u_pulse;
      col += vec3(1.0, 0.78, 0.36) * exp(-coreDist * 18.0) * 0.22 * pulse;

      vec2 starGrid = screenUv * vec2(screenAspect, 1.0) * 72.0;
      vec2 sg = floor(starGrid);
      float sr = hash2(sg);
      if (sr > 0.986) {
        float sd = length(fract(starGrid) - 0.5);
        float tw = 0.6 + 0.4 * sin(u_time * (1.4 + sr * 3.0) + sr * 37.0);
        float pinpoint = exp(-sd * 16.0) * smoothstep(0.32, 0.02, sd);
        col += vec3(1.0, 0.96, 0.90) * pinpoint * tw * smoothstep(0.06, 0.20, coreDist) * 0.95;
      }

      col = col / (1.0 + col * 0.22);
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  };
  const vs = compile(gl.VERTEX_SHADER, vertSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) return startBlackHole2DFallback(canvas);
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS))
    return startBlackHole2DFallback(canvas);

  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW,
  );
  const posLoc = gl.getAttribLocation(prog, "a_pos");
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, "u_res");
  const uImgRes = gl.getUniformLocation(prog, "u_imgRes");
  const uTime = gl.getUniformLocation(prog, "u_time");
  const uPtr = gl.getUniformLocation(prog, "u_pointer");
  const uPulse = gl.getUniformLocation(prog, "u_pulse");

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  if (canvas.parentElement) {
    canvas.parentElement.style.background =
      '#05030b url("assets/blackhole-vortex.jpg?v=galaxy-20261203") center / cover no-repeat';
  }
  canvas.style.opacity = "0";
  canvas.style.transition = "opacity 0.25s ease";

  let imgW = 1024;
  let imgH = 576;
  let texReady = false;
  const img = new Image();
  img.onload = () => {
    try {
      imgW = img.naturalWidth || 1024;
      imgH = img.naturalHeight || 576;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      texReady = true;
    } catch {
      texReady = false;
    }
  };
  img.src = "assets/blackhole-vortex.jpg?v=galaxy-20261203";

  const reducedMotion = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  let rafId = 0;
  let pulse = 0;
  const pointer = { tx: 0, ty: 0, x: 0, y: 0 };

  const resize = () => {
    const dpr = isMobilePerf ? 1 : Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.floor(window.innerWidth * dpr);
    const h = Math.floor(window.innerHeight * dpr);
    canvas.width = w;
    canvas.height = h;
    gl.viewport(0, 0, w, h);
  };
  const onMove = (e) => {
    if (!window.innerWidth || !window.innerHeight) return;
    pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
    pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
  };
  const onDown = () => {
    pulse = 1;
  };
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerdown", onDown, { passive: true });

  const startTime = performance.now();
  let lastDraw = 0;
  const minFrameMs = isMobilePerf ? 32 : 0;
  const render = (now) => {
    if (minFrameMs && lastDraw && now - lastDraw < minFrameMs) {
      if (!reducedMotion) rafId = requestAnimationFrame(render);
      return;
    }
    lastDraw = now;
    const t = (now - startTime) * 0.001;
    pointer.x += (pointer.tx - pointer.x) * 0.06;
    pointer.y += (pointer.ty - pointer.y) * 0.06;
    pulse *= 0.94;

    if (texReady) {
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uImgRes, imgW, imgH);
      gl.uniform1f(uTime, t);
      gl.uniform2f(uPtr, pointer.x, pointer.y);
      gl.uniform1f(uPulse, pulse);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      canvas.style.opacity = "1";
    }

    if (!reducedMotion) rafId = requestAnimationFrame(render);
  };
  rafId = requestAnimationFrame(render);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerdown", onDown);
    gl.deleteTexture(tex);
    gl.deleteProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    gl.deleteBuffer(buf);
  };
}
function startBlackHole2DFallback(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {};
  const reducedMotion = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = 0;
  let pulse = 0;
  const pointer = { tx: 0, ty: 0, x: 0, y: 0 };

  const stars = Array.from({ length: 95 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.5 + Math.random() * 1.4,
    alpha: 0.2 + Math.random() * 0.65,
    twinkle: Math.random() * Math.PI * 2,
    speed: 0.6 + Math.random() * 1.4,
  }));

  const diskParticles = Array.from({ length: 220 }, (_, i) => {
    const band = Math.pow(Math.random(), 0.75);
    return {
      angle: Math.random() * Math.PI * 2,
      radiusNorm: 0.36 + band * 0.64,
      speed: (0.45 + (1 - band) * 1.35) * (i % 5 === 0 ? 1.15 : 1),
      size: 0.8 + Math.random() * 2.1,
      hue:
        band < 0.35
          ? "#fff4d2"
          : band < 0.7
            ? "#ffbe5c"
            : i % 4 === 0
              ? "#9c82ff"
              : "#e37b2c",
      alpha: 0.35 + (1 - band) * 0.55,
      yJitter: (Math.random() - 0.5) * 0.08,
    };
  });

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const onMove = (e) => {
    if (!width || !height) return;
    pointer.tx = (e.clientX / width - 0.5) * 2;
    pointer.ty = (e.clientY / height - 0.5) * 2;
  };
  const onDown = () => {
    pulse = 1;
  };
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerdown", onDown, { passive: true });

  const startTime = performance.now();
  const drawFrame = (now) => {
    const t = (now - startTime) * 0.001;
    pointer.x += (pointer.tx - pointer.x) * 0.06;
    pointer.y += (pointer.ty - pointer.y) * 0.06;
    pulse *= 0.94;

    ctx.clearRect(0, 0, width, height);

    const cx = width * 0.5 + pointer.x * 16;
    const cy = height * 0.44 + pointer.y * 12;
    const baseR = Math.min(width * 0.34, height * 0.32, 230);
    const coreR = baseR * 0.31;
    const tilt = 0.32 + pointer.y * 0.06;
    const diskRot = -0.14 + pointer.x * 0.08;

    // 1. Twinkling cosmic starfield
    for (const s of stars) {
      const sx = s.x * width - pointer.x * 6 * s.r;
      const sy = s.y * height - pointer.y * 6 * s.r;
      const tw = 0.55 + 0.45 * Math.sin(t * s.speed + s.twinkle);
      ctx.fillStyle = `rgba(255, 244, 224, ${(s.alpha * tw).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Ambient gravitational aura
    const aura = ctx.createRadialGradient(
      cx,
      cy,
      coreR * 0.8,
      cx,
      cy,
      baseR * 1.45,
    );
    aura.addColorStop(0, "rgba(255, 210, 130, 0.26)");
    aura.addColorStop(0.35, "rgba(232, 140, 42, 0.14)");
    aura.addColorStop(0.7, "rgba(116, 86, 224, 0.07)");
    aura.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, cy, baseR * 1.45, 0, Math.PI * 2);
    ctx.fill();

    // 3. Gravitational pulse ripple on click/tap
    if (pulse > 0.02) {
      const rippleR = coreR * (1.2 + (1 - pulse) * 2.8);
      ctx.strokeStyle = `rgba(255, 222, 150, ${(pulse * 0.45).toFixed(3)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, rippleR, 0, Math.PI * 2);
      ctx.stroke();
    }

    const drawDiskHalf = (frontHalf) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(diskRot);

      // Smooth glowing accretion bands
      for (let b = 0; b < 3; b += 1) {
        const rx = baseR * (0.62 + b * 0.22);
        const ry = rx * tilt;
        ctx.beginPath();
        ctx.ellipse(
          0,
          0,
          rx,
          ry,
          0,
          frontHalf ? 0 : Math.PI,
          frontHalf ? Math.PI : Math.PI * 2,
        );
        ctx.strokeStyle =
          b === 0
            ? "rgba(255, 236, 186, 0.42)"
            : b === 1
              ? "rgba(245, 166, 56, 0.28)"
              : "rgba(150, 114, 245, 0.14)";
        ctx.lineWidth = (3 - b) * 3.5;
        ctx.stroke();
      }

      // Orbiting accretion particles
      for (const p of diskParticles) {
        const theta = p.angle + t * p.speed * (1 + pulse * 0.6);
        const sinT = Math.sin(theta);
        const isFront = sinT >= 0;
        if (isFront !== frontHalf) continue;
        const rx = baseR * p.radiusNorm;
        const ry = rx * tilt;
        const px = Math.cos(theta) * rx;
        const py = sinT * ry + p.yJitter * baseR;
        ctx.fillStyle = p.hue;
        ctx.globalAlpha = p.alpha * (isFront ? 1 : 0.6);
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    };

    // Back half of accretion disk (behind event horizon)
    drawDiskHalf(false);

    // 4. Gravitational lensing Einstein arc
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(diskRot);
    const lensGrad = ctx.createRadialGradient(
      0,
      0,
      coreR * 0.92,
      0,
      0,
      coreR * 1.48,
    );
    lensGrad.addColorStop(0, "rgba(255, 244, 208, 0.82)");
    lensGrad.addColorStop(0.35, "rgba(246, 174, 66, 0.36)");
    lensGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = lensGrad;
    ctx.beginPath();
    ctx.arc(0, 0, coreR * 1.48, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 5. Pitch-black event horizon core
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
    ctx.fillStyle = "#030206";
    ctx.shadowColor = "rgba(255, 214, 130, 0.72)";
    ctx.shadowBlur = 22;
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = "rgba(255, 238, 194, 0.55)";
    ctx.stroke();
    ctx.restore();

    // Front half of accretion disk (in front of event horizon)
    drawDiskHalf(true);

    if (!reducedMotion) {
      rafId = requestAnimationFrame(drawFrame);
    }
  };

  rafId = requestAnimationFrame(drawFrame);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerdown", onDown);
  };
}
function showSolveLoading() {
  hideSolveLoading();
  document.body.classList.add("is-solving");
  const overlay = document.createElement("div");
  overlay.className = "solve-loading-overlay";
  overlay.setAttribute("role", "status");
  overlay.setAttribute("aria-live", "polite");
  overlay.setAttribute(
    "aria-label",
    language === "hi"
      ? "सवाल हल किया जा रहा है"
      : "Working through your question",
  );

  const bhCanvas = document.createElement("canvas");
  bhCanvas.className = "black-hole-canvas";
  bhCanvas.setAttribute("aria-hidden", "true");

  const card = document.createElement("div");
  card.className = "solve-loading-card";
  const copy = document.createElement("div");
  copy.className = "solve-loading-copy";
  const title = document.createElement("strong");
  const phases =
    language === "hi"
      ? [
          "सवाल पढ़ा जा रहा है…",
          "सही सूत्र चुने जा रहे हैं…",
          "हल के चरण तैयार हो रहे हैं…",
        ]
      : [
          "Reading your question…",
          "Mapping chapter formulas…",
          "Working through step-by-step solution…",
        ];
  let phaseIndex = 0;
  title.textContent = phases[0];

  const equation = document.createElement("span");
  equation.className = "solve-loading-equation";
  ["ΣF = ma", "v = u + at", "ω = 2πf", "E = mc²"].forEach((formula, index) => {
    const fragment = document.createElement("i");
    fragment.textContent = formula;
    fragment.style.setProperty("--formula-index", index);
    equation.append(fragment);
  });
  copy.append(title, equation);
  card.append(copy);
  overlay.append(bhCanvas, card);
  document.body.append(overlay);

  const stopCanvas = startBlackHoleCanvas(bhCanvas);
  const phaseTimer = window.setInterval(() => {
    phaseIndex = (phaseIndex + 1) % phases.length;
    title.textContent = phases[phaseIndex];
  }, 1900);

  overlay._cleanup = () => {
    stopCanvas();
    window.clearInterval(phaseTimer);
  };
}
function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(reader.result));
    reader.addEventListener("error", () =>
      reject(new Error(`${file.name}: could not read this file.`)),
    );
    reader.readAsDataURL(file);
  });
}
function cleanSolverExpression(value) {
  let text = String(value || "")
    .replace(/\uFFFD/g, "")
    .trim();
  if (text.startsWith("Eq(") && text.endsWith(") = 0")) {
    const body = text.slice(3, -5);
    let depth = 0;
    let splitAt = -1;
    for (let index = 0; index < body.length; index += 1) {
      if (body[index] === "(") depth += 1;
      if (body[index] === ")") depth -= 1;
      if (body[index] === "," && depth === 0) {
        splitAt = index;
        break;
      }
    }
    if (splitAt >= 0)
      text = `${body.slice(0, splitAt).trim()} = ${body.slice(splitAt + 1).trim()}`;
  }
  return text
    .replace(/([ijk])\^(?![\da-zA-Z(])/g, (_, axis) =>
      axis === "i" ? "î" : axis === "j" ? "ĵ" : "k\u0302",
    )
    .replace(/\\(?:left|right)\s*([()[\]|])/g, "$1")
    .replace(/\\(?:text|mathrm|mathbf|operatorname)\{([^}]*)\}/g, "$1")
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, "($1)/($2)")
    .replace(/\\sqrt\{([^}]*)\}/g, "√($1)")
    .replace(/\\int\b/g, "∫ ")
    .replace(/\\(?:cdot|bullet)\b/g, "·")
    .replace(/\\times\b/g, "×")
    .replace(/\\pm\b/g, "±")
    .replace(/\\pi\b/g, "π")
    .replace(/\\theta\b/g, "θ")
    .replace(/\\alpha\b/g, "α")
    .replace(/\\beta\b/g, "β")
    .replace(/\\gamma\b/g, "γ")
    .replace(/\\omega\b/g, "ω")
    .replace(/\\Delta\b/g, "Δ")
    .replace(/\\[,;:!]/g, " ")
    .replace(/\{([^{}]+)\}/g, "$1")
    .replace(/\*\*\((-?\d+(?:\.\d+)?(?:\/\d+)?)\)/g, "^($1)")
    .replace(/\*\*(-?\d+)/g, "^$1")
    .replace(/\*/g, " · ")
    .replace(/\bsqrt\(/g, "√(")
    .replace(/\bpi\b/g, "π")
    .replace(/\s{2,}/g, " ")
    .replace(/\b(\d+\.\d{5,})\b/g, (_, num) => {
      const n = Number(num);
      return Number.isFinite(n) ? String(Number(n.toFixed(4))) : num;
    })
    .trim();
}
const PHYSICS_SYMBOL_ALIASES = {
  ɵ: "θ",
  angle_theta: "θ",
  angle_alpha: "α",
  rp: "R",
  hp: "H_max",
  hmax: "H_max",
  Hmax: "H_max",
  hip: "H_incline",
  rip: "R_incline",
  tf_incline: "T_incline",
  ux: "u_x",
  uy: "u_y",
  vx: "v_x",
  vy: "v_y",
  ax: "a_x",
  ay: "a_y",
  rx: "r_x",
  ry: "r_y",
  sx: "s_x",
  sy: "s_y",
  Fx: "F_x",
  Fy: "F_y",
  Ix: "I_x",
  Iy: "I_y",
  Iz: "I_z",
  vgh: "v_g",
  tfg: "T_f",
  tfh: "T_h",
  ta: "t_a",
  td: "t_d",
  tp: "T",
  sn: "s_n",
  vboat: "v_boat",
  vr: "v_r",
  va: "v_A",
  vb: "v_B",
  vab: "v_AB",
  vba: "v_BA",
  tcross: "t_cross",
  dapp: "d_app",
  us: "μ_s",
  uk: "μ_k",
  fk: "f_k",
  fs: "f_s",
  Fmin: "F_min",
  Fs: "F_s",
  Ft: "F_t",
  geff: "g_eff",
  gd: "g_d",
  gh: "g_h",
  gp: "g_p",
  vrms: "v_rms",
  vavg: "v_avg",
  aavg: "a_avg",
  vcom: "v_com",
  V_com: "v_com",
  X_com: "x_com",
  PE: "U",
  Pe: "U",
  PE_spring: "U_s",
  Ke: "K",
  ke: "K",
  KE_spring: "K_s",
  Ke_rot: "K_rot",
  Ke_trans: "K_trans",
  Total_Ke: "K_total",
  TE: "E_total",
  TE_spring: "E_total",
  torque: "τ",
  lamda: "λ",
  Ve: "v_e",
  Vorbit: "v_o",
  del_Q: "ΔQ",
  del_U: "ΔU",
  del_V: "ΔV",
  del_T: "ΔT",
  delta_T: "ΔT",
  del_P: "ΔP",
  del_l: "ΔL",
  delta_A: "ΔA",
  "△L": "ΔL",
  "△T": "ΔT",
  "△V": "ΔV",
  "△d": "Δd",
  "△KE": "ΔKE",
  delta_K: "ΔK",
  KB: "k_B",
  Na: "N_A",
  M_wt: "M",
  Patm: "P_atm",
  den_body: "ρ_body",
  den_water: "ρ_water",
  vefflux: "v_efflux",
  FB: "F_B",
  vreb: "v_reb",
  vefflux: "v_efflux",
  Vorbit: "v_o",
  Ve: "v_e",
  Vp: "v_p",
  Va: "v_a",
  Vproj: "v_proj",
  Vinter: "v_inter",
  Te: "T_e",
  mp: "M_p",
  ms: "M_s",
  lat: "λ",
  ke: "K",
  Ke: "K",
  KE: "K",
  Ke_rot: "K_rot",
  Ke_trans: "K_trans",
  Total_Ke: "K_total",
  KEi: "K_i",
  KEf: "K_f",
  Kei: "K_i",
  Kef: "K_f",
  Pe: "U",
  PE: "U",
  TE: "E",
  Ang_P: "L",
  torque: "τ",
  I_new: "I'",
  Ei: "E_i",
  Ef: "E_f",
  Ui: "U_i",
  Uf: "U_f",
  xi: "x_i",
  xf: "x_f",
  pi: "p_i",
  pf: "p_f",
  ti: "t_i",
  tf: "t_f",
  Ti: "T_i",
  Tf: "T_f",
  Ts: "T_s",
  Tb: "T_b",
  To: "T_0",
  Td: "T_d",
  Th: "T_h",
  Li: "L_i",
  Lf: "L_f",
  Lo: "L_0",
  Vi: "V_i",
  Vf: "V_f",
  Vo: "V_0",
  Ai: "A_i",
  Af: "A_f",
  Ao: "A_0",
  Pi: "P_i",
  Pf: "P_f",
  Patm: "P_atm",
  Pavg: "P_avg",
  Ptop: "P_top",
  Pbottom: "P_bottom",
  Ri: "R_i",
  Rf: "R_f",
  Ro: "R_0",
  Rs: "R_s",
  Rp: "R_p",
  Io: "I_0",
  If: "I_f",
  do: "d_0",
  df: "d_f",
  no: "n_0",
  nf: "n_f",
  omegao: "ω_0",
  omegaf: "ω_f",
  den_body: "ρ_body",
  den_water: "ρ_water",
  rel_den: "ρ_rel",
  FB: "F_B",
  Fh: "F_h",
  Fv: "F_v",
  Bh: "B_h",
  Bv: "B_v",
  Cp: "C_p",
  Cv: "C_v",
  Qp: "Q_p",
  Qv: "Q_v",
  KB: "k_B",
  Na: "N_A",
  M_wt: "M",
  Knew: "k'",
  Kp: "k_p",
  Ks: "k_s",
  Kr: "k_r",
  vmax_standing_wave: "v_max",
  vs: "v_s",
  fn: "f_n",
  yR: "y_R",
  Lf_latent: "L_f",
  Lv: "L_v",
};
const MATH_FUNCTIONS = new Set([
  "sin",
  "cos",
  "tan",
  "csc",
  "sec",
  "cot",
  "asin",
  "acos",
  "atan",
  "sinh",
  "cosh",
  "tanh",
  "log",
  "ln",
  "exp",
  "abs",
]);
function appendMathAtom(parent, atom, vectorSymbols) {
  if (/^\d+(?:\.\d+)?$/.test(atom)) {
    parent.append(document.createTextNode(atom));
    return;
  }
  if (MATH_FUNCTIONS.has(atom)) {
    const fnSpan = document.createElement("span");
    fnSpan.textContent = atom;
    parent.append(fnSpan);
    return;
  }
  const vectorName = atom.endsWith("_vec") ? atom.slice(0, -4) : atom;
  const isVector =
    vectorSymbols.has(atom) ||
    vectorSymbols.has(vectorName) ||
    atom.endsWith("_vec") ||
    vectorName === "r_com";
  let aliased = PHYSICS_SYMBOL_ALIASES[vectorName] || vectorName;
  aliased = aliased
    .replace(/^(?:delta_|del_|△)/i, "Δ_")
    .replace(/^([A-Za-z]+?)(\d+)$/, "$1_$2");
  const [baseRaw, ...subscript] = aliased.split("_").filter(Boolean);
  const greek = {
    alpha: "α",
    beta: "β",
    delta: "Δ",
    epsilon: "ε",
    eta: "η",
    gamma: "γ",
    Gamma: "Γ",
    lamda: "λ",
    lambda: "λ",
    mu: "μ",
    omega: "ω",
    Omega: "Ω",
    phi: "φ",
    pi: "π",
    rho: "ρ",
    sigma: "σ",
    tau: "τ",
    theta: "θ",
    ɵ: "θ",
  };
  let base = greek[baseRaw] || baseRaw;
  if (base === "Δ" && subscript.length) {
    base = `Δ${greek[subscript[0]] || subscript.shift()}`;
  }
  const symbol = document.createElement("span");
  symbol.className = isVector ? "math-symbol is-vector" : "math-symbol";
  const baseText = document.createElement("span");
  baseText.textContent = base;
  symbol.append(baseText);
  if (subscript.length) {
    const sub = document.createElement("sub");
    sub.textContent = subscript.map((part) => greek[part] || part).join(",");
    symbol.append(sub);
  }
  if (isVector) {
    const arrow = document.createElement("span");
    arrow.className = "math-vector-arrow";
    arrow.textContent = "→";
    symbol.append(arrow);
  }
  parent.append(symbol);
}
function appendMathExpression(parent, source, vectorSymbols = new Set()) {
  const supMap = {
    "⁰": "0",
    "¹": "1",
    "²": "2",
    "³": "3",
    "⁴": "4",
    "⁵": "5",
    "⁶": "6",
    "⁷": "7",
    "⁸": "8",
    "⁹": "9",
    "⁻": "-",
  };
  const text = String(source ?? "")
    .replace(/\*\*\((-?\d+(?:\.\d+)?)\)/g, "^($1)")
    .replace(/\*\*(-?\d+)/g, "^$1")
    .replace(/([A-Za-z0-9_)])([⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (_, base, sup) => {
      const ascii = [...sup].map((ch) => supMap[ch] ?? ch).join("");
      return `${base}^${ascii}`;
    })
    .replace(/\/([A-Za-z][A-Za-z0-9_]*)\^(-?\d+)/g, "/($1^$2)");
  // Keep grouped sums/products together when rendering a fraction. The
  // previous one-level pattern split expressions such as (a + (b/c))/(d+e).
  const grouped = String.raw`\((?:[^()]|\([^()]*\))*\)`;
  const fnCall = String.raw`(?:[A-Za-z△Δ][A-Za-z0-9_]*|√)\s*${grouped}(?:\^-?\d+)?`;
  const atom = String.raw`(?:${fnCall}|${grouped}(?:\^-?\d+)?|[A-Za-z△Δ][A-Za-z0-9_]*(?:\^-?\d+)?|\d+(?:\.\d+)?)`;
  const expressionToken = new RegExp(
    `(${atom})\\s*\\/\\s*(${atom})|${atom}`,
    "g",
  );
  let cursor = 0;
  let match;
  while ((match = expressionToken.exec(text))) {
    if (match.index > cursor)
      parent.append(document.createTextNode(text.slice(cursor, match.index)));
    const token = match[0];
    if (match[1] !== undefined && match[2] !== undefined) {
      const fraction = document.createElement("span");
      fraction.className = "math-fraction";
      const numerator = document.createElement("span");
      const denominator = document.createElement("span");
      appendMathExpression(numerator, match[1], vectorSymbols);
      appendMathExpression(denominator, match[2], vectorSymbols);
      fraction.append(numerator, denominator);
      parent.append(fraction);
    } else {
      const fnPower = token.match(
        /^([A-Za-z△Δ][A-Za-z0-9_]*|√)\s*\(([\s\S]*)\)(?:\^(-?\d+))?$/,
      );
      const groupPower = token.match(/^(\([\s\S]*\))\^(-?\d+)$/);
      if (fnPower) {
        appendMathAtom(parent, fnPower[1], vectorSymbols);
        parent.append(document.createTextNode("("));
        appendMathExpression(parent, fnPower[2], vectorSymbols);
        parent.append(document.createTextNode(")"));
        if (fnPower[3]) {
          const exponent = document.createElement("sup");
          exponent.textContent = fnPower[3];
          parent.append(exponent);
        }
      } else if (groupPower) {
        parent.append(document.createTextNode("("));
        appendMathExpression(parent, groupPower[1].slice(1, -1), vectorSymbols);
        parent.append(document.createTextNode(")"));
        const exponent = document.createElement("sup");
        exponent.textContent = groupPower[2];
        parent.append(exponent);
      } else if (token.startsWith("(") && token.endsWith(")")) {
        parent.append(document.createTextNode("("));
        appendMathExpression(parent, token.slice(1, -1), vectorSymbols);
        parent.append(document.createTextNode(")"));
      } else {
        const powerAt = token.lastIndexOf("^");
        const atomPart = powerAt < 0 ? token : token.slice(0, powerAt);
        appendMathAtom(parent, atomPart, vectorSymbols);
        if (powerAt >= 0) {
          const exponent = document.createElement("sup");
          exponent.textContent = token.slice(powerAt + 1);
          parent.append(exponent);
        }
      }
    }
    cursor = expressionToken.lastIndex;
  }
  if (cursor < text.length)
    parent.append(document.createTextNode(text.slice(cursor)));
}
function appendMathUnit(parent, unit) {
  const supDigits = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  const normalizePower = (rawPow) =>
    String(rawPow || "").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (d) => supDigits.indexOf(d));
  const raw = String(unit || "")
    .replace(/\*\*\((-?\d+)\)/g, "^$1")
    .replace(/\*\*(-?\d+)/g, "^$1")
    .replace(/[∙⋅*]/g, "·")
    .trim();
  const [numerator = "", ...denominators] = raw.split("/");
  const appendFactor = (factor, isDenominator, isFirst) => {
    const clean = factor.trim();
    if (!clean) return;
    const match = clean.match(/^([A-Za-z]+)(?:\^?([0-9⁰¹²³⁴⁵⁶⁷⁸⁹-]+))?$/);
    const prefix = isFirst ? "" : "·";
    parent.append(
      document.createTextNode(`${prefix}${match ? match[1] : clean}`),
    );
    if (match?.[2]) {
      const power = document.createElement("sup");
      const norm = normalizePower(match[2]);
      power.textContent = isDenominator
        ? norm.startsWith("-")
          ? norm.slice(1)
          : `−${norm}`
        : norm;
      parent.append(power);
    } else if (isDenominator && match) {
      const power = document.createElement("sup");
      power.textContent = "−1";
      parent.append(power);
    }
  };
  const numFactors = numerator.replace(/[()]/g, "").split("·").filter(Boolean);
  if (numFactors.length) {
    numFactors.forEach((f, idx) => appendFactor(f, false, idx === 0));
  } else if (numerator) {
    parent.append(document.createTextNode(numerator));
  }
  denominators.forEach((part) => {
    part
      .replace(/[()]/g, "")
      .split("·")
      .filter(Boolean)
      .forEach((factor) =>
        appendFactor(factor, true, !numFactors.length && !numerator),
      );
  });
}
function parseSolverSteps(working) {
  const marker =
    /^\s*[^\w\n]*STEP\s+(\d+)\s*[—–-]\s*(?:\[([^\]]+)\]|([^:]+?))\s*:?\s*$/i;
  const steps = [];
  let current = null;
  String(working || "")
    .split(/\r?\n/)
    .forEach((line) => {
      const match = line.match(marker);
      if (match) {
        const name = (match[2] || match[3] || "Step").trim();
        current = { number: Number(match[1]), name, rows: [] };
        if (!/^answer$/i.test(name)) steps.push(current);
        else current = null;
        return;
      }
      if (!current) return; // Drop the solver's duplicate FIND/GIVEN banner.
      const value = line.trim().replace(/^[─=\-\s]+|[─=\-\s]+$/g, "");
      if (!value) return;
      const footerText = value.replace(/^[^A-Za-z]+/, "");
      if (
        /\b(?:ANSWER|SOLVED|ITERATION|NO PROGRESS|FAILED)\b/i.test(footerText)
      )
        return;
      if (/^(?:FIND|GIVEN)\b/i.test(footerText)) return;
      let row;
      if ((row = value.match(/^Formula\s*:\s*(.+)$/i))) {
        current.rows.push({
          label: language === "hi" ? "सूत्र" : "Formula",
          value: cleanSolverExpression(row[1]),
          kind: "equation",
        });
      } else if ((row = value.match(/^Substitute\s*:\s*(.+)$/i))) {
        current.rows.push({
          label: language === "hi" ? "मान रखने पर" : "Substitute",
          value: cleanSolverExpression(row[1]),
          kind: "equation",
        });
      } else if ((row = value.match(/^Solving for\s*:\s*(.+)$/i))) {
        current.rows.push({
          label: language === "hi" ? "हल कर रहे हैं" : "Solve for",
          value: row[1],
          kind: "plain",
        });
      } else if ((row = value.match(/^[✓✔]\s*(.+)$/))) {
        current.rows.push({
          label: language === "hi" ? "मध्यवर्ती परिणाम" : "Result",
          value: cleanSolverExpression(row[1]),
          kind: "result",
        });
      } else {
        const sectionName = current.name.toLowerCase();
        const label =
          sectionName === "formula"
            ? language === "hi"
              ? "सूत्र"
              : "Formula"
            : sectionName === "rearranged"
              ? language === "hi"
                ? "पुनर्व्यवस्थित"
                : "Rearranged"
              : sectionName === "substitution"
                ? language === "hi"
                  ? "मान रखने पर"
                  : "Substitute"
                : sectionName === "simplify"
                  ? language === "hi"
                    ? "सरलीकरण"
                    : "Simplify"
                  : language === "hi"
                    ? "चरण"
                    : "Working";
        current.rows.push({
          label,
          value: cleanSolverExpression(value.replace(/^[📐📝🔢✅✓✔]\s*/, "")),
          kind: "equation",
        });
      }
    });
  const parsedSteps = steps.filter((step) => step.rows.length);
  if (parsedSteps.length) return parsedSteps;

  // Dedicated chapter helpers print their own Formula/Substitution/Result
  // output instead of SmartSolver's numbered STEP format. Group them into clean
  // numbered cards matching SmartSolver, while skipping duplicate Given lines.
  const fallbackSteps = [];
  let section = "body";
  let currentStep = null;
  const ensureFallbackStep = (stepName) => {
    if (!currentStep || currentStep.name !== stepName) {
      currentStep = {
        number: fallbackSteps.length + 1,
        name: stepName,
        rows: [],
      };
      fallbackSteps.push(currentStep);
    }
    return currentStep;
  };
  const emojiNoise =
    /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu;
  String(working || "")
    .split(/\r?\n/)
    .forEach((line) => {
      const value = line.trim().replace(/^[─=\-\s]+|[─=\-\s]+$/g, "");
      if (!value) return;
      if (/^[=─\-*]{3,}$/.test(value)) return;
      const headingClean = value
        .replace(emojiNoise, "")
        .replace(/[:\-]+$/g, "")
        .trim();
      if (/^(?:FIND|GIVEN(?:\s+VALUES|\s+DATA)?)$/i.test(headingClean)) {
        section = "given";
        return;
      }
      if (/^(?:ANSWER|ANSWERS|RESULT|FINAL\s+RESULT)$/i.test(headingClean)) {
        section = "result";
        ensureFallbackStep("result");
        return;
      }
      if (/^(?:FORMULAE?|FOMRULA|EQUATION)$/i.test(headingClean)) {
        section = "formula";
        ensureFallbackStep("formula");
        return;
      }
      if (
        /^(?:SUBSTITUTION|SOLUTION|REARRANGED|SIMPLIFY|WORKING|CALCULATION)$/i.test(
          headingClean,
        )
      ) {
        section = headingClean.toLowerCase();
        ensureFallbackStep(
          section === "simplify"
            ? "simplify"
            : section === "rearranged"
              ? "rearranged"
              : "substitution",
        );
        return;
      }
      if (section === "given") return;
      if (
        /^(?:SOLVED|ITERATION|NO PROGRESS|FAILED)\b/i.test(
          headingClean.replace(/^[^A-Za-z]+/, ""),
        )
      )
        return;
      // Skip all-caps banner titles like "WORK DONE BY VARIABLE FORCE"
      if (
        section === "body" &&
        !fallbackSteps.length &&
        emojiNoise.test(value) &&
        !/[=+\-*/()]/.test(headingClean)
      )
        return;
      const cleaned = cleanSolverExpression(
        value.replace(emojiNoise, "").replace(/^[✅✓✔\s]+/, ""),
      );
      if (!cleaned) return;
      const step = ensureFallbackStep(
        section === "formula"
          ? "formula"
          : section === "result"
            ? "result"
            : section === "simplify"
              ? "simplify"
              : section === "rearranged"
                ? "rearranged"
                : section === "body"
                  ? "working"
                  : "substitution",
      );
      step.rows.push({ label: "", value: cleaned, kind: "equation" });
    });
  return fallbackSteps.filter((step) => step.rows.length);
}
function solverStepTitle(name) {
  const key = String(name || "")
    .trim()
    .toLowerCase();
  const known = {
    first_eom:
      language === "hi" ? "गति का पहला समीकरण" : "First equation of motion",
    second_eom:
      language === "hi" ? "गति का दूसरा समीकरण" : "Second equation of motion",
    third_eom:
      language === "hi" ? "गति का तीसरा समीकरण" : "Third equation of motion",
    formula: language === "hi" ? "सूत्र" : "Formula",
    rearranged:
      language === "hi" ? "सूत्र को व्यवस्थित करें" : "Rearrange the formula",
    substitution:
      language === "hi" ? "दिए गए मान रखें" : "Substitute the values",
    simplify: language === "hi" ? "सरलीकरण" : "Simplify",
    result: language === "hi" ? "परिणाम" : "Result",
    working: language === "hi" ? "गणना" : "Calculation",
  };
  if (known[key]) return known[key];
  return String(name || "Step")
    .replace(/_/g, " ")
    .replace(/\beom\b/gi, "equation of motion")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}
function renderSolveResult(payload) {
  hideSolveLoading();
  const message = $("#solveMessage");
  message.replaceChildren();
  const hi = language === "hi";
  const extraction = payload.extraction || {};
  const vectorSymbols = new Set();
  const vectorHint =
    /\bvector\b|relative velocity|position vector|displacement vector|acceleration vector|सदिश|स्थिति सदिश|विस्थापन सदिश|सापेक्ष वेग/i;
  (Array.isArray(extraction.given) ? extraction.given : []).forEach((entry) => {
    if (
      entry.symbol &&
      (vectorHint.test(String(entry.quantity || "")) ||
        /_vec$/.test(entry.symbol))
    )
      vectorSymbols.add(entry.symbol);
  });
  if (
    extraction.find_symbol &&
    vectorHint.test(String(extraction.asked_quantity || ""))
  )
    vectorSymbols.add(extraction.find_symbol);
  const panel = document.createElement("section");
  panel.className = "solve-result";
  const title = document.createElement("h3");
  title.textContent = hi ? "सवाल से मिली जानकारी" : "Read from your question";
  panel.append(title);

  const summary = document.createElement("p");
  summary.className = "solve-result-summary";
  summary.textContent = [extraction.chapter, extraction.topic]
    .filter(Boolean)
    .join(" · ");
  panel.append(summary);

  if (Array.isArray(extraction.given) && extraction.given.length) {
    const label = document.createElement("h4");
    label.textContent = hi ? "दिए गए मान" : "Given values";
    panel.append(label);
    const list = document.createElement("ul");
    list.className = "solve-given-list";
    extraction.given.forEach((item) => {
      const row = document.createElement("li");
      const rawSym = String(item.symbol || "").trim();
      const aliasSym = PHYSICS_SYMBOL_ALIASES[rawSym] || rawSym;
      const qText = String(item.quantity || "").trim();
      const qNorm = qText.toLowerCase();
      const hideQty =
        !qText ||
        qNorm === rawSym.toLowerCase() ||
        qNorm === aliasSym.toLowerCase() ||
        qNorm === rawSym.replace(/_/g, " ").toLowerCase();
      if (!hideQty) {
        const quantity = document.createElement("span");
        quantity.className = "solve-given-quantity";
        quantity.textContent = qText;
        row.append(quantity);
      }
      const equation = document.createElement("div");
      equation.className = "solve-given-equation";
      const symbol = document.createElement("span");
      symbol.className = "solve-given-symbol";
      appendMathExpression(symbol, rawSym || "—", vectorSymbols);
      const equals = document.createElement("span");
      equals.className = "solve-given-equals";
      equals.textContent = "=";
      const value = document.createElement("strong");
      appendMathExpression(
        value,
        cleanSolverExpression(String(item.value ?? "—")),
        vectorSymbols,
      );
      const unit = document.createElement("span");
      unit.className = "solve-given-unit";
      appendMathUnit(unit, item.unit || "");
      equation.append(symbol, equals, value, unit);
      row.append(equation);
      list.append(row);
    });
    panel.append(list);
  }

  if (extraction.asked_quantity || extraction.find_symbol) {
    const find = document.createElement("p");
    find.className = "solve-find-row";
    const askedText = (extraction.asked_quantity || "").trim();
    const findSym = (extraction.find_symbol || "").trim();
    const sameAsSym =
      askedText && findSym && askedText.toLowerCase() === findSym.toLowerCase();
    const labelText = `${hi ? "ज्ञात करना है" : "Find"}: ${!sameAsSym && askedText && askedText.toLowerCase() !== "com" ? `${askedText} ` : ""}`;
    find.append(document.createTextNode(labelText));
    if (findSym) appendMathExpression(find, findSym, vectorSymbols);
    panel.append(find);
  }

  if (extraction.needs_clarification && extraction.clarification) {
    const note = document.createElement("p");
    note.className = "solve-clarification";
    note.textContent = extraction.clarification;
    panel.append(note);
  }

  if (payload.solution) {
    const result = document.createElement("div");
    result.className = `solver-answer${payload.solution.solved ? " is-solved" : ""}`;
    const answerLine = document.createElement("div");
    answerLine.className = "solver-answer-line";
    const answerMark = document.createElement("span");
    answerMark.className = "solver-answer-mark";
    answerMark.textContent = payload.solution.solved ? "✓" : "!";
    const answer = document.createElement("strong");
    answer.className = "solver-answer-math";
    appendMathExpression(
      answer,
      cleanSolverExpression(payload.solution.answer),
      vectorSymbols,
    );
    answerLine.append(answerMark, answer);
    result.append(answerLine);
    if (payload.solution.solved && payload.solution.working?.trim()) {
      const toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "solver-steps-toggle";
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.textContent = hi
        ? "हल के चरण देखें ▾"
        : "Show solution steps ▾";
      result.append(toggleBtn);

      const working = document.createElement("section");
      working.className = "solver-working";
      working.hidden = true;
      const heading = document.createElement("h4");
      heading.className = "solver-working-title";
      heading.textContent = hi ? "हल के चरण" : "Solution steps";
      working.append(heading);
      const stepList = document.createElement("ol");
      stepList.className = "solver-step-list";
      parseSolverSteps(payload.solution.working).forEach((step) => {
        const item = document.createElement("li");
        const directSteps = step.name === "direct_steps";
        item.className = `solver-step-card${directSteps ? " is-direct" : ""}`;
        if (!directSteps) {
          const stepHeading = document.createElement("div");
          stepHeading.className = "solver-step-heading";
          const number = document.createElement("span");
          number.className = "solver-step-number";
          number.textContent = String(step.number).padStart(2, "0");
          const title = document.createElement("strong");
          title.textContent = solverStepTitle(step.name);
          stepHeading.append(number, title);
          item.append(stepHeading);
        }
        step.rows.forEach((row) => {
          const rowElement = document.createElement("div");
          rowElement.className = `solver-step-row is-${row.kind}`;
          const headingText = !directSteps
            ? solverStepTitle(step.name).toLowerCase()
            : "";
          const rowLabelText = String(row.label || "")
            .trim()
            .toLowerCase();
          const isDuplicateLabel =
            !directSteps &&
            (!rowLabelText ||
              step.rows.length === 1 ||
              rowLabelText === "working" ||
              rowLabelText === "हल" ||
              headingText.includes(rowLabelText));
          if (!isDuplicateLabel) {
            const label = document.createElement("span");
            label.className = "solver-step-label";
            label.textContent = row.label;
            rowElement.append(label);
          }
          const value = document.createElement(
            row.kind === "equation" ? "span" : "strong",
          );
          if (
            row.kind === "equation" ||
            row.kind === "result" ||
            row.kind === "solve_for"
          ) {
            value.className = "solver-math";
            appendMathExpression(value, row.value, vectorSymbols);
          } else {
            value.textContent = row.value;
          }
          rowElement.append(value);
          item.append(rowElement);
        });
        stepList.append(item);
      });
      working.append(stepList);
      result.append(working);

      toggleBtn.addEventListener("click", () => {
        const open = working.hidden;
        working.hidden = !open;
        toggleBtn.setAttribute("aria-expanded", String(open));
        toggleBtn.textContent = open
          ? hi
            ? "हल के चरण छिपाएं ▴"
            : "Hide solution steps ▴"
          : hi
            ? "हल के चरण देखें ▾"
            : "Show solution steps ▾";
      });
    }
    panel.append(result);
  }

  const actions = document.createElement("div");
  actions.className = "solve-result-actions";
  const similarBtn = document.createElement("button");
  similarBtn.type = "button";
  similarBtn.className = "solve-action-btn";
  similarBtn.textContent = hi
    ? "मिलता-जुलता सवाल आज़माएं"
    : "Try a similar question";
  similarBtn.addEventListener("click", () => {
    const chName = String(extraction.chapter || "").toLowerCase();
    const similarPrompt = chName.includes("gravitation")
      ? "Find acceleration due to gravity at height h = 3200 km above Earth's surface (R = 6400 km, g = 9.8 m/s²)."
      : chName.includes("work") || chName.includes("energy")
        ? "A block of mass 4 kg moves with velocity 6 m/s. Find its kinetic energy."
        : chName.includes("newton") || chName.includes("laws")
          ? "A force of 25 N acts on a 5 kg block initially at rest. Find its acceleration."
          : "A projectile is thrown with speed 30 m/s at 45° above horizontal. Find its maximum height (g = 10 m/s²).";
    if ($("#questionInput")) {
      $("#questionInput").value = similarPrompt;
      $("#questionInput").focus();
      $("#solveCard")?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  const saveBtn = document.createElement("button");
  saveBtn.type = "button";
  saveBtn.className = "solve-action-btn";
  saveBtn.textContent = hi ? "दोहराने के लिए सेव करें" : "Save to revise";
  saveBtn.addEventListener("click", () => {
    const saved = JSON.parse(localStorage.getItem("ykSavedQuestions") || "[]");
    const entry = {
      question:
        $("#questionInput")?.value.trim() ||
        extraction.topic ||
        "Saved question",
      chapter: extraction.chapter || "",
      answer: payload.solution?.answer || "",
      savedAt: new Date().toISOString(),
    };
    saved.unshift(entry);
    localStorage.setItem(
      "ykSavedQuestions",
      JSON.stringify(saved.slice(0, 25)),
    );
    saveBtn.classList.add("is-saved");
    saveBtn.textContent = hi ? "✓ सेव हो गया" : "✓ Saved to revise";
  });

  actions.append(similarBtn, saveBtn);
  panel.append(actions);
  message.append(panel);
}
$("#solveButton").addEventListener("click", async () => {
  const question = $("#questionInput").value.trim();
  if (!question && !selectedFiles.length) {
    showMessage(
      language === "hi"
        ? "पहले सवाल लिखें या PDF/तस्वीर जोड़ें।"
        : "Add a question or a PDF/image first.",
    );
    return;
  }
  const button = $("#solveButton");
  const buttonLabel = $("[data-i18n='solveButton']", button);
  const originalLabel = buttonLabel.textContent;
  button.disabled = true;
  button.classList.add("is-working");
  buttonLabel.textContent = language === "hi" ? "हल हो रहा है…" : "Solving…";
  showSolveLoading();
  try {
    const files = await Promise.all(
      selectedFiles.map(async (file) => ({
        name: file.name,
        data_url: await readFileAsDataUrl(file),
      })),
    );
    const response = await fetch(`${API_BASE}/api/solve`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, files }),
    });
    const payload = await response.json();
    if (!response.ok)
      throw new Error(payload.error || "The question could not be processed.");
    renderSolveResult(payload);
  } catch (error) {
    showMessage(
      error.message ||
        (language === "hi"
          ? "सवाल हल नहीं हो सका।"
          : "Could not process the question."),
    );
  } finally {
    hideSolveLoading();
    button.disabled = false;
    button.classList.remove("is-working");
    buttonLabel.textContent = originalLabel;
  }
});

const canvas = $("#simCanvas"),
  ctx = canvas.getContext("2d");
let simChapter = "plane",
  sim = "projectile",
  simTime = 0,
  simPlaying = true,
  simSpeed = 1,
  simShowVectors = true,
  simLastNow = 0;
const simValues = {};
applyTheme(localStorage.getItem("ykTheme") || "dark");

const simChapters = [
  {
    id: "plane",
    label: "Motion in a Plane",
    sims: [
      ["projectile", "Projectile Motion"],
      ["riverboat", "River–Boat Crossing"],
    ],
  },
  {
    id: "straight",
    label: "Motion in a Straight Line",
    sims: [
      ["straight", "Uniform Acceleration"],
      ["freefall", "Vertical Free Fall"],
    ],
  },
  {
    id: "laws",
    label: "Laws of Motion",
    sims: [
      ["atwood", "Atwood Machine"],
      ["incline", "Rough Inclined Plane"],
      ["table_hanging", "Table + Hanging Mass"],
      ["double_wedge", "Double Wedge Pulley"],
    ],
  },
  {
    id: "work",
    label: "Work, Energy & Power",
    sims: [
      ["spring_energy", "Spring–Block Energy"],
      ["vertical_loop", "Vertical Loop"],
    ],
  },
  {
    id: "com",
    label: "Centre of Mass & Collisions",
    sims: [
      ["com", "Centre of Mass"],
      ["collision", "1D Collision (All Cases)"],
      ["oblique_collision", "2D Oblique Collision"],
      ["boat_plank", "Boat & Plank COM"],
    ],
  },
  {
    id: "rotation",
    label: "Rotational & Circular Motion",
    sims: [
      ["moi_shapes", "MOI of All Rigid Bodies"],
      ["disc_above_disc", "Disc Above Disc"],
      ["rotation", "Disc Rotation (τ = Iα)"],
      ["rolling_incline", "Rolling on Incline"],
      ["conical_pendulum", "Conical Pendulum"],
    ],
  },
  {
    id: "gravity",
    label: "Gravitation",
    sims: [
      ["gravity", "Satellite Orbit"],
      ["g_height", "Gravity vs Height/Depth"],
    ],
  },
  {
    id: "solids",
    label: "Mechanical Properties of Solids",
    sims: [["youngs", "Young's Modulus"]],
  },
  {
    id: "fluids",
    label: "Mechanical Properties of Fluids",
    sims: [
      ["fluids", "Hydrostatic Pressure"],
      ["buoyancy", "Buoyancy & Floating"],
      ["efflux", "Torricelli Efflux"],
      ["rotating_liquid", "Rotating Liquid Paraboloid"],
    ],
  },
  {
    id: "thermal",
    label: "Thermal Properties of Matter",
    sims: [
      ["thermal", "Calorimetry (mcΔT)"],
      ["expansion", "Linear Expansion"],
      ["phase_change", "Phase Change Heating Curve"],
    ],
  },
  {
    id: "thermo",
    label: "Thermodynamics & KTG",
    sims: [
      ["idealgas", "Ideal Gas & Molecules"],
      ["carnot_engine", "Carnot Heat Engine"],
    ],
  },
  {
    id: "shm",
    label: "Simple Harmonic Motion",
    sims: [
      ["shm", "Spring Oscillator"],
      ["pendulum_lift", "Pendulum in Lift"],
    ],
  },
  {
    id: "waves",
    label: "Waves",
    sims: [
      ["wave", "Travelling Wave"],
      ["standing_wave", "Standing Wave Harmonics"],
    ],
  },
  {
    id: "units",
    label: "Units & Measurements",
    sims: [
      ["units", "Scale & Least Count"],
      ["vernier", "Vernier Callipers"],
      ["screw_gauge", "Screw Gauge (Micrometer)"],
    ],
  },
];

const simConfig = {
  projectile: {
    title: "PROJECTILE MOTION · IDEAL TRAJECTORY",
    metric: "Flight time · Range · Max height",
    note: "Idealised projectile with velocity components vₓ and vᵧ; air resistance is ignored.",
    controls: [
      ["Initial speed (u)", "speed", 24, 5, 50, "m/s"],
      ["Launch angle (θ)", "angle", 52, 10, 85, "°"],
      ["Gravity (g)", "gravity", 9.8, 1, 25, "m/s²"],
    ],
  },
  riverboat: {
    title: "RELATIVE MOTION · RIVER–BOAT CROSSING",
    metric: "Crossing time · Drift · Net speed",
    note: "Boat steers at angle θ upstream/downstream relative to the normal across a flowing river.",
    controls: [
      ["River width (d)", "riverWidth", 120, 40, 300, "m"],
      ["Boat speed (v_b)", "boatSpeed", 10, 3, 25, "m/s"],
      ["River flow (v_r)", "riverSpeed", 4, 0, 15, "m/s"],
      ["Steering angle (θ)", "steerAngle", 15, -60, 60, "°"],
    ],
  },
  straight: {
    title: "STRAIGHT-LINE MOTION · s = ut + ½at²",
    metric: "Position · Instantaneous velocity",
    note: "Constant acceleration along a straight track with live x–t and v–t curves.",
    controls: [
      ["Initial velocity (u)", "initialVelocity", 5, -15, 25, "m/s"],
      ["Acceleration (a)", "acceleration", 2, -8, 8, "m/s²"],
      ["Duration (T)", "elapsedTime", 5, 1, 12, "s"],
    ],
  },
  freefall: {
    title: "VERTICAL MOTION UNDER GRAVITY",
    metric: "Max height · Time of flight",
    note: "Vertical throw upward from ground with speed u under uniform gravity g.",
    controls: [
      ["Throw speed (u)", "throwSpeed", 20, 5, 45, "m/s"],
      ["Gravity (g)", "fallGravity", 9.8, 1.6, 25, "m/s²"],
    ],
  },
  atwood: {
    title: "LAWS OF MOTION · ATWOOD MACHINE",
    metric: "Acceleration · String tension",
    note: "Ideal light inextensible string over a frictionless massless pulley.",
    controls: [
      ["Mass 1 (m₁)", "atwoodM1", 6, 1, 20, "kg"],
      ["Mass 2 (m₂)", "atwoodM2", 4, 1, 20, "kg"],
      ["Gravity (g)", "atwoodG", 9.8, 2, 20, "m/s²"],
    ],
  },
  incline: {
    title: "LAWS OF MOTION · ROUGH INCLINED PLANE",
    metric: "Acceleration · Normal · Friction",
    note: "Block on rough incline θ: moves when tan θ > μ_s, otherwise held by static friction.",
    controls: [
      ["Mass (m)", "incMass", 4, 1, 20, "kg"],
      ["Incline angle (θ)", "incAngle", 35, 5, 75, "°"],
      ["Static friction (μ_s)", "incMuS", 0.4, 0, 1, ""],
      ["Kinetic friction (μ_k)", "incMuK", 0.3, 0, 0.9, ""],
    ],
  },
  spring_energy: {
    title: "WORK & ENERGY · SPRING–BLOCK CONSERVATION",
    metric: "Total energy · Max speed",
    note: "Mechanical energy E = ½mv² + ½kx² remains conserved on a frictionless surface.",
    controls: [
      ["Mass (m)", "spMass", 2, 0.5, 10, "kg"],
      ["Spring constant (k)", "spK", 32, 5, 100, "N/m"],
      ["Amplitude (A)", "spAmp", 1.5, 0.3, 3, "m"],
    ],
  },
  vertical_loop: {
    title: "WORK & ENERGY · VERTICAL CIRCULAR LOOP",
    metric: "Bottom/Top speed · Top normal",
    note: "Minimum bottom speed √(5gR) is required to complete the vertical loop without slack.",
    controls: [
      ["Loop radius (R)", "loopR", 2, 0.5, 5, "m"],
      ["Bottom speed (v₀)", "loopV0", 10.5, 4, 20, "m/s"],
      ["Mass (m)", "loopM", 1, 0.5, 5, "kg"],
    ],
  },
  com: {
    title: "SYSTEM OF PARTICLES · CENTRE OF MASS",
    metric: "Centre of mass position",
    note: "Balance marker shows x_COM = (m₁x₁ + m₂x₂) / (m₁ + m₂).",
    controls: [
      ["Mass 1 (m₁)", "mass1", 2, 0.5, 15, "kg"],
      ["Position 1 (x₁)", "position1", -1.5, -3, 3, "m"],
      ["Mass 2 (m₂)", "mass2", 4, 0.5, 15, "kg"],
      ["Position 2 (x₂)", "position2", 1.5, -3, 3, "m"],
    ],
  },
  collision: {
    title: "CENTRE OF MASS · 1D COLLISION (RESTITUTION e)",
    metric: "Final velocities · KE loss",
    note: "Momentum is conserved; e = 1 is perfectly elastic and e = 0 is perfectly inelastic.",
    controls: [
      ["Mass 1 (m₁)", "colM1", 3, 0.5, 12, "kg"],
      ["Initial v₁ (u₁)", "colU1", 6, 1, 15, "m/s"],
      ["Mass 2 (m₂)", "colM2", 2, 0.5, 12, "kg"],
      ["Initial v₂ (u₂)", "colU2", -2, -10, 5, "m/s"],
      ["Restitution (e)", "colE", 0.85, 0, 1, ""],
    ],
  },
  disc_above_disc: {
    title: "ROTATIONAL MOTION · DISC DROPPED ABOVE ROTATING DISC",
    metric: "Final ω_f · Rotational KE loss",
    note: "Angular momentum L = I₁ω₁ + I₂ω₂ is conserved when the upper disc lands coaxially.",
    controls: [
      ["Bottom disc mass (M₁)", "ddM1", 4, 1, 15, "kg"],
      ["Bottom radius (R₁)", "ddR1", 1.2, 0.4, 2.5, "m"],
      ["Bottom ω₁", "ddW1", 6, 1, 15, "rad/s"],
      ["Top disc mass (M₂)", "ddM2", 2, 0.5, 15, "kg"],
      ["Top radius (R₂)", "ddR2", 0.8, 0.3, 2.5, "m"],
    ],
  },
  rotation: {
    title: "ROTATIONAL MOTION · DISC ROTATION (τ = Iα)",
    metric: "Torque · Tangential & centripetal acc.",
    note: "Uniform solid disc rotating under constant angular speed or applied torque.",
    controls: [
      ["Disc mass (M)", "rotMass", 3, 0.5, 15, "kg"],
      ["Disc radius (R)", "radius", 1.5, 0.3, 3, "m"],
      ["Angular speed (ω)", "angularSpeed", 2.5, 0.2, 10, "rad/s"],
      ["Applied torque (τ)", "rotTorque", 1.5, 0, 12, "N·m"],
    ],
  },
  rolling_incline: {
    title: "ROTATIONAL MOTION · PURE ROLLING ON INCLINE",
    metric: "Linear acc. · Minimum μ_s",
    note: "Compare pure rolling acceleration a = g sinθ / (1 + k²/R²) for solid sphere, disc, and ring.",
    controls: [
      ["Incline angle (θ)", "rollAngle", 30, 10, 65, "°"],
      ["Shape factor (k²/R²)", "rollBeta", 0.5, 0.4, 1, ""],
      ["Gravity (g)", "rollG", 9.8, 2, 20, "m/s²"],
    ],
  },
  gravity: {
    title: "GRAVITATION · SATELLITE CIRCULAR ORBIT",
    metric: "Orbital speed · Period",
    note: "Orbital velocity v₀ = √(GM/r) and Kepler's third law T = 2π√(r³/GM).",
    controls: [
      ["Central mass (M)", "centralMass", 1, 0.5, 5, "M_E"],
      ["Orbital radius (r)", "orbitalRadius", 8, 6.5, 42, "×10⁶ m"],
    ],
  },
  g_height: {
    title: "GRAVITATION · g VARIATION WITH HEIGHT & DEPTH",
    metric: "Effective gravity g(r)",
    note: "Inside Earth g ∝ r; outside Earth g ∝ 1/(R+h)².",
    controls: [
      ["Position from surface", "ghOffset", 1600, -6400, 12800, "km"],
      ["Surface g₀", "ghG0", 9.8, 2, 20, "m/s²"],
    ],
  },
  youngs: {
    title: "SOLIDS · YOUNG'S MODULUS WIRE STRETCH",
    metric: "Elongation ΔL · Stress · Strain",
    note: "Hooke's law ΔL = FL / (AY) within elastic limit.",
    controls: [
      ["Load (F)", "ymForce", 200, 20, 1000, "N"],
      ["Wire length (L)", "ymLength", 2, 0.5, 5, "m"],
      ["Area (A)", "ymArea", 1, 0.2, 5, "mm²"],
      ["Young's modulus (Y)", "ymY", 200, 50, 300, "GPa"],
    ],
  },
  fluids: {
    title: "FLUIDS · HYDROSTATIC PRESSURE (p = ρgh)",
    metric: "Gauge pressure at depth",
    note: "Hydrostatic gauge pressure in a stationary, uniform-density liquid.",
    controls: [
      ["Depth (h)", "depth", 2, 0.1, 5, "m"],
      ["Fluid density (ρ)", "density", 1000, 600, 2000, "kg/m³"],
      ["Gravity (g)", "fluidGravity", 9.8, 2, 20, "m/s²"],
    ],
  },
  buoyancy: {
    title: "FLUIDS · BUOYANCY & FLOATING BODY",
    metric: "Submerged fraction · Net force",
    note: "Body floats when ρ_body ≤ ρ_fluid with submerged fraction ρ_body / ρ_fluid.",
    controls: [
      ["Body density (ρ_b)", "buoyBody", 650, 200, 1600, "kg/m³"],
      ["Fluid density (ρ_f)", "buoyFluid", 1000, 500, 2000, "kg/m³"],
      ["Block volume (V)", "buoyVol", 0.05, 0.01, 0.2, "m³"],
    ],
  },
  efflux: {
    title: "FLUIDS · TORRICELLI EFFLUX JET",
    metric: "Efflux speed · Horizontal range",
    note: "Speed v = √(2gh) and ground range R = 2√(h(H−h)); maximum when h = H/2.",
    controls: [
      ["Tank water height (H)", "efH", 4, 1, 8, "m"],
      ["Hole depth (h)", "efHole", 2, 0.2, 7.5, "m"],
      ["Gravity (g)", "efG", 9.8, 2, 20, "m/s²"],
    ],
  },
  thermal: {
    title: "THERMAL PROPERTIES · CALORIMETRY (Q = mcΔT)",
    metric: "Temperature rise ΔT",
    note: "Ideal heating with no phase change or heat loss.",
    controls: [
      ["Mass (m)", "heatedMass", 1, 0.2, 5, "kg"],
      ["Specific heat (c)", "specificHeat", 420, 200, 1200, "J/kg·K"],
      ["Heat supplied (Q)", "heatSupplied", 12000, 1000, 50000, "J"],
    ],
  },
  expansion: {
    title: "THERMAL PROPERTIES · LINEAR EXPANSION (ΔL = LαΔT)",
    metric: "Length increase ΔL · Final L",
    note: "Solid rod expands proportionally to initial length, α, and temperature rise ΔT.",
    controls: [
      ["Initial length (L₀)", "expL0", 2, 0.5, 5, "m"],
      ["Coeff. α (×10⁻⁵ /K)", "expAlpha", 1.7, 0.5, 5, "×10⁻⁵"],
      ["Temp rise (ΔT)", "expDT", 120, 0, 400, "K"],
    ],
  },
  idealgas: {
    title: "THERMODYNAMICS & KTG · IDEAL GAS PISTON",
    metric: "Pressure P · v_rms",
    note: "Molecules bounce faster (v_rms ∝ √T) and exert pressure P = nRT / V on the movable piston.",
    controls: [
      ["Moles (n)", "gasN", 1, 0.2, 4, "mol"],
      ["Temperature (T)", "gasT", 300, 100, 800, "K"],
      ["Volume (V)", "gasV", 0.025, 0.01, 0.06, "m³"],
    ],
  },
  shm: {
    title: "SHM · SPRING–MASS OSCILLATOR & WAVEFORM",
    metric: "Period T · Max speed v_max",
    note: "x = A sin(ωt + φ) with live block oscillation, velocity & acceleration vectors.",
    controls: [
      ["Amplitude (A)", "amplitude", 1.2, 0.3, 2, "m"],
      ["Angular freq (ω)", "omega", 2, 0.5, 6, "rad/s"],
      ["Phase (φ)", "phase", 0, -3.14, 3.14, "rad"],
    ],
  },
  pendulum_lift: {
    title: "SHM · PENDULUM IN ACCELERATING LIFT",
    metric: "g_eff · Time period T",
    note: "Effective gravity g_eff = g + a (positive a = upward lift acceleration).",
    controls: [
      ["String length (L)", "pendL", 1.2, 0.3, 3, "m"],
      ["Lift acceleration (a)", "pendA", 2, -6, 8, "m/s²"],
      ["Max angle (θ₀)", "pendAmp", 18, 5, 35, "°"],
    ],
  },
  wave: {
    title: "WAVES · TRAVELLING WAVE (y = A sin(kx − ωt))",
    metric: "Wave speed v = fλ",
    note: "Transverse wave with oscillating medium particles.",
    controls: [
      ["Amplitude (A)", "amplitude", 1, 0.2, 2, "m"],
      ["Wavelength (λ)", "wavelength", 4, 1, 8, "m"],
      ["Frequency (f)", "frequency", 1, 0.25, 3, "Hz"],
    ],
  },
  standing_wave: {
    title: "WAVES · STANDING WAVE HARMONICS",
    metric: "Harmonic frequency · Node spacing",
    note: "Fixed-ends string vibrating in nth harmonic with stationary nodes (N) and antinodes (A).",
    controls: [
      ["Harmonic (n)", "swN", 3, 1, 6, ""],
      ["String length (L)", "swL", 2, 0.5, 5, "m"],
      ["Wave speed (v)", "swV", 40, 10, 100, "m/s"],
    ],
  },
  units: {
    title: "MEASUREMENT · SCALE READING & UNCERTAINTY",
    metric: "Uncertainty ±Δx · Relative %",
    note: "Ruler reading with half the least count as absolute uncertainty.",
    controls: [
      ["Measured length", "reading", 125, 20, 300, "mm"],
      ["Least count", "leastCount", 0.5, 0.1, 2, "mm"],
    ],
  },
  vernier: {
    title: "MEASUREMENT · VERNIER CALLIPERS",
    metric: "Total reading = MSR + VSR × LC",
    note: "Main scale (1 mm) and sliding Vernier scale (LC = 0.1 mm).",
    controls: [
      ["Object width", "vcWidth", 24.6, 2, 55, "mm"],
      ["Zero error", "vcZero", 0, -0.5, 0.5, "mm"],
    ],
  },
  screw_gauge: {
    title: "MEASUREMENT · SCREW GAUGE (MICROMETER)",
    metric: "Total reading = PSR + CSR × 0.01 mm",
    note: "Pitch = 1 mm, 100 circular scale divisions (LC = 0.01 mm).",
    controls: [
      ["Object diameter", "sgDiam", 3.24, 0.2, 12, "mm"],
      ["Zero error", "sgZero", 0, -0.1, 0.1, "mm"],
    ],
  },
  table_hanging: {
    title: "LAWS OF MOTION · TABLE BLOCK & HANGING MASS",
    metric: "Acceleration · String tension",
    note: "Block m₁ on horizontal table (friction μ) pulled by hanging mass m₂.",
    controls: [
      ["Table mass (m₁)", "thM1", 5, 1, 20, "kg"],
      ["Hanging mass (m₂)", "thM2", 3, 0.5, 20, "kg"],
      ["Friction (μ)", "thMu", 0.2, 0, 0.8, ""],
    ],
  },
  oblique_collision: {
    title: "COLLISIONS · 2D OBLIQUE COLLISION",
    metric: "Normal restitution (e) · Tangential conservation",
    note: "Equal masses with e = 1 split at 90°! Adjust impact angle θ and e.",
    controls: [
      ["Mass m₁", "obM1", 2, 0.5, 10, "kg"],
      ["Mass m₂", "obM2", 2, 0.5, 10, "kg"],
      ["Speed u₁", "obU1", 8, 2, 16, "m/s"],
      ["Impact angle (θ)", "obTheta", 35, 5, 75, "°"],
      ["Restitution (e)", "obE", 1, 0, 1, ""],
    ],
  },
  moi_shapes: {
    title: "ROTATION · MOMENT OF INERTIA (ALL RIGID BODIES)",
    metric:
      "1:Rod(C) 2:Rod(End) 3:Ring 4:Disc 5:H.Sphere 6:S.Sphere 7:Cylinder",
    note: "Switch shapes (1–7) and compare rotational inertia I and angular acceleration α = τ/I.",
    controls: [
      ["Body shape (1–7)", "moiShape", 3, 1, 7, ""],
      ["Mass (M)", "moiM", 4, 0.5, 20, "kg"],
      ["Radius / Length", "moiR", 1.2, 0.4, 3, "m"],
      ["Torque (τ)", "moiTau", 6, 0, 20, "N·m"],
    ],
  },
  double_wedge: {
    title: "LAWS OF MOTION · TWO-INCLINE WEDGE PULLEY",
    metric: "Acceleration · Tension",
    note: "Masses m₁ and m₂ on smooth inclines α and β connected over a pulley.",
    controls: [
      ["Mass 1 (m₁)", "dwM1", 5, 1, 20, "kg"],
      ["Angle α", "dwAlpha", 30, 10, 75, "°"],
      ["Mass 2 (m₂)", "dwM2", 3, 1, 20, "kg"],
      ["Angle β", "dwBeta", 45, 10, 75, "°"],
    ],
  },
  boat_plank: {
    title: "CENTRE OF MASS · MAN WALKING ON BOAT/PLANK",
    metric: "Boat displacement · Net shift",
    note: "No external horizontal force: COM stays fixed, so Δx_boat = −m₁L / (m₁ + m₂).",
    controls: [
      ["Person mass (m₁)", "bpM1", 60, 20, 120, "kg"],
      ["Boat mass (m₂)", "bpM2", 180, 40, 400, "kg"],
      ["Plank length (L)", "bpL", 4, 1, 10, "m"],
    ],
  },
  conical_pendulum: {
    title: "CIRCULAR MOTION · CONICAL PENDULUM",
    metric: "Angular speed ω · Period T · Tension",
    note: "Bob revolves in a horizontal circle of radius L sinθ with T cosθ = mg.",
    controls: [
      ["String length (L)", "cpL", 1.5, 0.4, 3, "m"],
      ["Cone angle (θ)", "cpTheta", 35, 10, 70, "°"],
      ["Bob mass (m)", "cpM", 1, 0.2, 5, "kg"],
    ],
  },
  rotating_liquid: {
    title: "FLUIDS · ROTATING LIQUID PARABOLOID",
    metric: "Meniscus height y = ω²R² / (2g)",
    note: "Spinning cylindrical vessel forms a parabolic free surface y = ω²x²/(2g).",
    controls: [
      ["Angular speed (ω)", "rlOmega", 8, 0, 20, "rad/s"],
      ["Vessel radius (R)", "rlR", 0.25, 0.1, 0.5, "m"],
      ["Gravity (g)", "rlG", 9.8, 2, 20, "m/s²"],
    ],
  },
  phase_change: {
    title: "THERMAL PROPERTIES · PHASE TRANSFORMATION CURVE",
    metric: "Final temperature · State",
    note: "Heating 1 kg ice from −20 °C through 0 °C (fusion) and 100 °C (vaporization).",
    controls: [
      ["Heat supplied (Q)", "pcHeat", 500, 0, 3200, "kJ"],
      ["Mass (m)", "pcMass", 1, 0.2, 3, "kg"],
    ],
  },
  carnot_engine: {
    title: "THERMODYNAMICS · CARNOT HEAT ENGINE",
    metric: "Efficiency η · Work output",
    note: "Reversible cycle between source T_H and sink T_C: η = 1 − T_C / T_H.",
    controls: [
      ["Hot source (T_H)", "ceTH", 600, 350, 1200, "K"],
      ["Cold sink (T_C)", "ceTC", 300, 100, 500, "K"],
      ["Heat absorbed (Q_H)", "ceQH", 1000, 200, 5000, "J"],
    ],
  },
};

function simVal(id, fallback = 0) {
  if (id in simValues) return simValues[id];
  const el = document.getElementById(id);
  return el ? Number(el.value) : fallback;
}

function setSimStep(step) {
  const views = {
    chapters: $("#simStepChapters"),
    list: $("#simStepList"),
    stage: $("#simStepStage"),
  };
  Object.entries(views).forEach(([key, el]) => {
    if (!el) return;
    const active = key === step;
    el.hidden = !active;
    el.classList.toggle("is-active", active);
  });
  if (step === "stage") {
    requestAnimationFrame(() => resizeCanvas());
  }
}

function renderChapterTabs() {
  const host = $("#simChapterTabs");
  if (!host) return;
  host.replaceChildren();
  simChapters.forEach((ch, idx) => {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.role = "tab";
    tab.setAttribute("aria-selected", String(ch.id === simChapter));
    tab.className = `sim-pill-tab${ch.id === simChapter ? " active" : ""}`;
    tab.textContent = `${String(idx + 1).padStart(2, "0")}. ${ch.label}`;
    tab.addEventListener("click", () => {
      simChapter = ch.id;
      sim = ch.sims[0][0];
      simTime = 0;
      renderChapterTabs();
      renderSimTabs();
      makeControls();
      requestAnimationFrame(() => resizeCanvas());
    });
    host.append(tab);
  });
}

function renderSimTabs() {
  const host = $("#simTabs");
  if (!host) return;
  const ch = simChapters.find((c) => c.id === simChapter) || simChapters[0];
  host.replaceChildren();
  ch.sims.forEach(([simId, simLabel]) => {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.role = "tab";
    tab.setAttribute("aria-selected", String(simId === sim));
    tab.className = `sim-pill-tab${simId === sim ? " active" : ""}`;
    tab.textContent = simLabel;
    tab.addEventListener("click", () => {
      sim = simId;
      simTime = 0;
      renderSimTabs();
      makeControls();
      requestAnimationFrame(() => resizeCanvas());
    });
    host.append(tab);
  });
}

function formatSimInputVal(val, step) {
  const stepStr = String(step);
  const decimals = stepStr.includes(".") ? stepStr.split(".")[1].length : 0;
  return Number(Number(val).toFixed(Math.min(3, decimals)));
}

function makeControls() {
  const cfg = simConfig[sim],
    host = $("#simControls");
  if (!cfg || !host) return;
  $("#simStageLabel").textContent = cfg.title;
  $("#simFootnote").textContent = cfg.note;
  host.innerHTML = `<h3>Adjust the system</h3><p>Drag sliders or type exact values directly.</p>`;
  cfg.controls.forEach(([label, id, defVal, min, max, unit]) => {
    const initial = id in simValues ? simValues[id] : defVal;
    const isInt = id === "swN" || id === "moiShape";
    const step = isInt ? 1 : Number(((max - min) / 200).toPrecision(2));
    const roundedInitial = formatSimInputVal(initial, step);
    simValues[id] = roundedInitial;
    const row = document.createElement("div");
    row.className = "control-row";
    row.innerHTML = `<div class="control-label"><span>${label}</span><span class="control-value-wrap"><input type="number" class="control-num-input" data-num="${id}" step="${isInt ? 1 : step}" value="${roundedInitial}"><span class="control-unit-tag">${unit}</span></span></div><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${Math.min(max, Math.max(min, roundedInitial))}">`;
    host.append(row);
    const rangeEl = $(`#${id}`, row);
    const numEl = $(`[data-num="${id}"]`, row);
    rangeEl.addEventListener("input", () => {
      delete simTweenTargets[id];
      const v = formatSimInputVal(rangeEl.value, step);
      simValues[id] = v;
      numEl.value = v;
      drawSimulation();
    });
    numEl.addEventListener("input", () => {
      const v = Number(numEl.value);
      if (!Number.isFinite(v)) return;
      rangeEl.value = Math.min(max, Math.max(min, v));
      smoothSetSimValue(id, v);
    });
  });
  const readout = document.createElement("div");
  readout.className = "sim-readout";
  readout.innerHTML = `<small>${cfg.metric}</small><strong id="simReadout">—</strong>`;
  host.append(readout);
  drawSimulation();
}

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect(),
    dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, rect.width * dpr);
  canvas.height = Math.max(1, rect.height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  drawSimulation();
}

function drawSimulation() {
  if (!canvas.isConnected) return;
  const w = canvas.clientWidth,
    h = canvas.clientHeight;
  if (!w || !h) return;
  const dark = document.documentElement.dataset.theme === "dark";
  ctx.clearRect(0, 0, w, h);

  // Subtle radial stage backdrop
  const bg = ctx.createRadialGradient(
    w * 0.5,
    h * 0.45,
    20,
    w * 0.5,
    h * 0.5,
    Math.max(w, h) * 0.75,
  );
  bg.addColorStop(0, dark ? "#242131" : "#faf8ff");
  bg.addColorStop(1, dark ? "#171521" : "#efecf7");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Crisp coordinate grid
  ctx.strokeStyle = dark ? "#2d2a3d" : "#e5e0f0";
  ctx.lineWidth = 1;
  for (let x = 36; x < w; x += 36) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 32; y < h; y += 36) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  const base = h - 54,
    left = 38;
  const axis = dark ? "#676078" : "#b2abc2";
  const accent = dark ? "#b9a3ff" : "#6d4cd1";
  const warm = dark ? "#ffc46b" : "#dd8638";
  const teal = dark ? "#5ad6b8" : "#248f77";
  const rose = dark ? "#ff7b93" : "#d13f5c";
  const ink = dark ? "#dfd9ee" : "#4b435a";

  const dot = (x, y, radius, color = warm) => {
    const g = ctx.createRadialGradient(
      x - radius * 0.3,
      y - radius * 0.3,
      radius * 0.1,
      x,
      y,
      radius,
    );
    g.addColorStop(0, "#ffffff");
    g.addColorStop(0.35, color);
    g.addColorStop(1, dark ? "#14111d" : "#3b2f56");
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = 10;
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const label = (value, x, y, color = ink, size = 11) => {
    ctx.fillStyle = color;
    ctx.font = `600 ${size}px 'DM Sans', sans-serif`;
    ctx.fillText(value, x, y);
  };

  const drawArrow = (x1, y1, x2, y2, color, text = "") => {
    const dx = x2 - x1,
      dy = y2 - y1,
      len = Math.hypot(dx, dy);
    if (len < 3) return;
    const ang = Math.atan2(dy, dx),
      head = Math.min(9, len * 0.35);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(
      x2 - head * Math.cos(ang - 0.45),
      y2 - head * Math.sin(ang - 0.45),
    );
    ctx.lineTo(
      x2 - head * Math.cos(ang + 0.45),
      y2 - head * Math.sin(ang + 0.45),
    );
    ctx.closePath();
    ctx.fill();
    if (text) label(text, x2 + 6, y2 - 4, color, 10);
    ctx.restore();
  };

  const drawSpring = (x1, y1, x2, y2, coils = 10, amp = 9) => {
    const dx = x2 - x1,
      dy = y2 - y1,
      len = Math.hypot(dx, dy);
    if (len < 6) return;
    const ux = dx / len,
      uy = dy / len,
      nx = -uy,
      ny = ux;
    ctx.strokeStyle = axis;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    for (let i = 1; i < coils * 2; i++) {
      const f = i / (coils * 2);
      const side = (i % 2 === 1 ? 1 : -1) * amp;
      ctx.lineTo(x1 + dx * f + nx * side, y1 + dy * f + ny * side);
    }
    ctx.lineTo(x2, y2);
    ctx.stroke();
  };

  const drawMiniGraph = (gx, gy, gw, gh, pts, title, color = accent) => {
    if (!simShowVectors || pts.length < 2) return;
    ctx.save();
    ctx.fillStyle = dark ? "#14121dcc" : "#ffffffd9";
    ctx.strokeStyle = dark ? "#3b354f" : "#d5cee8";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(gx, gy, gw, gh, 8);
    ctx.fill();
    ctx.stroke();
    label(title, gx + 8, gy + 14, ink, 9);
    const minY = Math.min(...pts),
      maxY = Math.max(...pts),
      span = Math.max(maxY - minY, 1e-4);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    pts.forEach((v, i) => {
      const px = gx + 8 + (i / (pts.length - 1)) * (gw - 16);
      const py = gy + gh - 8 - ((v - minY) / span) * (gh - 26);
      i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
    });
    ctx.stroke();
    ctx.restore();
  };

  let readout = "";

  if (sim === "projectile") {
    const speed = Math.max(0.1, simVal("speed", 24)),
      angle = simVal("angle", 52),
      g = Math.max(0.1, simVal("gravity", 9.8)),
      rad = (angle * Math.PI) / 180,
      T = (2 * speed * Math.sin(rad)) / g,
      Hmax = (speed * speed * Math.sin(rad) ** 2) / (2 * g),
      R = (speed * speed * Math.sin(2 * rad)) / g;
    const scaleX = (w - 84) / Math.max(R * 1.1, 1),
      scaleY = (base - 48) / Math.max(Hmax * 1.25, 1);

    ctx.strokeStyle = axis;
    ctx.beginPath();
    ctx.moveTo(left, 24);
    ctx.lineTo(left, base);
    ctx.lineTo(w - 20, base);
    ctx.stroke();

    ctx.beginPath();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.8;
    for (let i = 0; i <= 100; i++) {
      const tt = (T * i) / 100,
        x = speed * Math.cos(rad) * tt,
        y = speed * Math.sin(rad) * tt - 0.5 * g * tt * tt;
      const px = left + x * scaleX,
        py = base - y * scaleY;
      i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
    }
    ctx.stroke();

    const t = simTime % Math.max(T, 0.1),
      x = speed * Math.cos(rad) * t,
      y = Math.max(0, speed * Math.sin(rad) * t - 0.5 * g * t * t),
      vx = speed * Math.cos(rad),
      vy = speed * Math.sin(rad) - g * t,
      px = left + x * scaleX,
      py = base - y * scaleY;

    if (simShowVectors) {
      drawArrow(px, py, px + vx * 1.8, py, teal, `vₓ=${vx.toFixed(1)}`);
      drawArrow(px, py, px, py - vy * 1.8, rose, `vᵧ=${vy.toFixed(1)}`);
      label(
        `Hₘₐₓ = ${Hmax.toFixed(1)} m`,
        left + R * 0.5 * scaleX - 32,
        base - Hmax * scaleY - 12,
        warm,
        10,
      );
      label(
        `R = ${R.toFixed(1)} m`,
        left + R * scaleX - 42,
        base + 16,
        accent,
        10,
      );
    }
    dot(px, py, 7, warm);
    readout = `T = ${T.toFixed(2)} s · R = ${R.toFixed(1)} m · H = ${Hmax.toFixed(1)} m`;
  } else if (sim === "riverboat") {
    const d = Math.max(5, simVal("riverWidth", 120)),
      vb = Math.max(0.5, simVal("boatSpeed", 10)),
      vr = simVal("riverSpeed", 4),
      deg = simVal("steerAngle", 15),
      rad = (deg * Math.PI) / 180;
    const vy = vb * Math.cos(rad),
      vx = vr - vb * Math.sin(rad),
      tCross = vy > 0.05 ? d / vy : 999,
      drift = vx * tCross,
      vNet = Math.hypot(vx, vy);
    const topY = 48,
      botY = base - 16,
      midX = w * 0.45;
    ctx.fillStyle = dark ? "#1c2c42" : "#dcecfb";
    ctx.fillRect(left, topY, w - left - 24, botY - topY);
    // Flowing water lines
    ctx.strokeStyle = dark ? "#3b5e8a" : "#9dc4ee";
    ctx.lineWidth = 1.5;
    for (let r = 1; r <= 5; r++) {
      const ry = topY + ((botY - topY) * r) / 6;
      const offset = (simTime * vr * 14) % 70;
      for (let x = left + offset; x < w - 45; x += 70) {
        ctx.beginPath();
        ctx.moveTo(x, ry);
        ctx.lineTo(x + 26, ry);
        ctx.stroke();
      }
    }
    const frac = vy > 0.05 ? (simTime % tCross) / tCross : 0;
    const pxScale = (botY - topY) / d;
    const bx = midX + drift * frac * pxScale,
      by = botY - d * frac * pxScale;
    ctx.strokeStyle = accent;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(midX, botY);
    ctx.lineTo(midX + drift * pxScale, topY);
    ctx.stroke();
    ctx.setLineDash([]);
    if (simShowVectors) {
      drawArrow(
        bx,
        by,
        bx + vx * 4,
        by - vy * 4,
        teal,
        `v_net=${vNet.toFixed(1)}`,
      );
      drawArrow(
        bx,
        by,
        bx - vb * Math.sin(rad) * 4,
        by - vb * Math.cos(rad) * 4,
        warm,
        "v_boat",
      );
    }
    dot(bx, by, 7, warm);
    readout =
      vy > 0.05
        ? `t = ${tCross.toFixed(2)} s · Drift = ${drift.toFixed(1)} m · v_net = ${vNet.toFixed(2)} m/s`
        : "Cannot cross (θ too steep)";
  } else if (sim === "straight") {
    const u = simVal("initialVelocity", 5),
      a = simVal("acceleration", 2),
      duration = Math.max(0.5, simVal("elapsedTime", 5)),
      pts = [];
    for (let i = 0; i <= 80; i++) {
      const tt = (duration * i) / 80;
      pts.push({ t: tt, s: u * tt + 0.5 * a * tt * tt, v: u + a * tt });
    }
    const min = Math.min(...pts.map((p) => p.s)),
      max = Math.max(...pts.map((p) => p.s)),
      span = Math.max(max - min, 0.2),
      mapX = (s) => left + 30 + ((s - min) / span) * (w - left - 70),
      trackY = h * 0.56,
      curT = simTime % duration,
      curS = u * curT + 0.5 * a * curT * curT,
      curV = u + a * curT,
      px = mapX(curS);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(left + 18, trackY);
    ctx.lineTo(w - 22, trackY);
    ctx.stroke();
    dot(px, trackY, 9, warm);
    if (simShowVectors) {
      drawArrow(
        px,
        trackY - 16,
        px + curV * 3.5,
        trackY - 16,
        teal,
        `v=${curV.toFixed(1)}`,
      );
      drawArrow(
        px,
        trackY + 18,
        px + a * 8,
        trackY + 18,
        rose,
        `a=${a.toFixed(1)}`,
      );
      drawMiniGraph(
        w - 175,
        26,
        152,
        74,
        pts.map((p) => p.s),
        "x(t)",
        accent,
      );
    }
    const finalS = u * duration + 0.5 * a * duration * duration,
      finalV = u + a * duration;
    readout = `s = ${finalS.toFixed(2)} m · v = ${finalV.toFixed(2)} m/s`;
  } else if (sim === "freefall") {
    const u = Math.max(0.5, simVal("throwSpeed", 20)),
      g = Math.max(0.5, simVal("fallGravity", 9.8)),
      T = (2 * u) / g,
      Hmax = (u * u) / (2 * g),
      t = simTime % T,
      y = Math.max(0, u * t - 0.5 * g * t * t),
      v = u - g * t,
      py = base - (y / Math.max(Hmax * 1.15, 1)) * (base - 48),
      cx = w * 0.45;
    ctx.strokeStyle = axis;
    ctx.beginPath();
    ctx.moveTo(left, base);
    ctx.lineTo(w - 24, base);
    ctx.stroke();
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx - 50, base - (Hmax / Math.max(Hmax * 1.15, 1)) * (base - 48));
    ctx.lineTo(cx + 50, base - (Hmax / Math.max(Hmax * 1.15, 1)) * (base - 48));
    ctx.stroke();
    ctx.setLineDash([]);
    dot(cx, py, 9, warm);
    if (simShowVectors) {
      drawArrow(cx + 16, py, cx + 16, py - v * 2.5, teal, `v=${v.toFixed(1)}`);
      drawArrow(cx - 16, py, cx - 16, py + g * 2.8, rose, `g=${g.toFixed(1)}`);
    }
    label(
      `Hₘₐₓ = ${Hmax.toFixed(2)} m`,
      cx + 56,
      base - (Hmax / Math.max(Hmax * 1.15, 1)) * (base - 48) + 4,
      accent,
    );
    readout = `Hₘₐₓ = ${Hmax.toFixed(2)} m · T = ${T.toFixed(2)} s`;
  } else if (sim === "atwood") {
    const m1 = Math.max(0.1, simVal("atwoodM1", 6)),
      m2 = Math.max(0.1, simVal("atwoodM2", 4)),
      g = Math.max(0.1, simVal("atwoodG", 9.8)),
      a = ((m1 - m2) / (m1 + m2)) * g,
      T = (2 * m1 * m2 * g) / (m1 + m2),
      cx = w * 0.48,
      py = 62,
      pr = 26,
      cycle = Math.sin(simTime * 0.9) * 38 * Math.sign(m1 - m2 || 1),
      y1 = py + 95 + cycle,
      y2 = py + 95 - cycle;
    ctx.strokeStyle = axis;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, 18);
    ctx.lineTo(cx, py);
    ctx.stroke();
    // Strings
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - pr, py);
    ctx.lineTo(cx - pr, y1);
    ctx.moveTo(cx + pr, py);
    ctx.lineTo(cx + pr, y2);
    ctx.stroke();
    dot(cx, py, pr, axis);
    // Blocks
    const b1 = Math.min(44, 22 + m1 * 1.2),
      b2 = Math.min(44, 22 + m2 * 1.2);
    ctx.fillStyle = accent;
    ctx.fillRect(cx - pr - b1 / 2, y1, b1, b1);
    ctx.fillStyle = warm;
    ctx.fillRect(cx + pr - b2 / 2, y2, b2, b2);
    label(`m₁=${m1}kg`, cx - pr - b1 / 2 - 48, y1 + b1 / 2, accent);
    label(`m₂=${m2}kg`, cx + pr + b2 / 2 + 8, y2 + b2 / 2, warm);
    if (simShowVectors) {
      drawArrow(cx - pr, y1, cx - pr, y1 - 28, teal, `T=${T.toFixed(1)}N`);
      drawArrow(cx - pr, y1 + b1, cx - pr, y1 + b1 + 26, rose, "m₁g");
      drawArrow(cx + pr, y2, cx + pr, y2 - 28, teal, "T");
      drawArrow(cx + pr, y2 + b2, cx + pr, y2 + b2 + 26, rose, "m₂g");
    }
    readout = `a = ${Math.abs(a).toFixed(2)} m/s² · T = ${T.toFixed(2)} N`;
  } else if (sim === "incline") {
    const m = Math.max(0.1, simVal("incMass", 4)),
      theta = simVal("incAngle", 35),
      us = simVal("incMuS", 0.4),
      uk = simVal("incMuK", 0.3),
      g = 9.8,
      rad = (theta * Math.PI) / 180,
      N = m * g * Math.cos(rad),
      fDrive = m * g * Math.sin(rad),
      slides = fDrive > us * N,
      fric = slides ? uk * N : fDrive,
      a = slides ? (fDrive - fric) / m : 0;
    const x0 = w * 0.25,
      y0 = base,
      len = Math.min(w * 0.55, (base - 40) / Math.max(Math.sin(rad), 0.2));
    const topX = x0 + len * Math.cos(rad),
      topY = y0 - len * Math.sin(rad);
    ctx.fillStyle = dark ? "#2a2639" : "#e2ddf1";
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(topX, y0);
    ctx.lineTo(topX, topY);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = axis;
    ctx.lineWidth = 2;
    ctx.stroke();
    const prog = slides
      ? ((0.5 * a * (simTime % 3) ** 2) % 1) * 0.72 + 0.14
      : 0.45;
    const bx = topX - prog * len * Math.cos(rad),
      by = topY + prog * len * Math.sin(rad);
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(-rad);
    ctx.fillStyle = warm;
    ctx.fillRect(-18, -32, 36, 32);
    if (simShowVectors) {
      drawArrow(0, -16, 0, -56, teal, `N=${N.toFixed(1)}N`);
      drawArrow(0, -16, 38, -16, rose, `f=${fric.toFixed(1)}N`);
    }
    ctx.restore();
    readout = `${slides ? "Sliding" : "Static"} · a = ${a.toFixed(2)} m/s² · f = ${fric.toFixed(1)} N`;
  } else if (sim === "spring_energy") {
    const m = Math.max(0.1, simVal("spMass", 2)),
      k = Math.max(0.5, simVal("spK", 32)),
      A = Math.max(0.1, simVal("spAmp", 1.5)),
      omega = Math.sqrt(k / m),
      x = A * Math.cos(omega * simTime),
      v = -A * omega * Math.sin(omega * simTime),
      ke = 0.5 * m * v * v,
      pe = 0.5 * k * x * x,
      E = ke + pe;
    const wallX = left + 20,
      eqX = w * 0.48,
      scale = (w * 0.26) / Math.max(A, 0.5),
      bx = eqX + x * scale,
      trackY = h * 0.54;
    ctx.strokeStyle = axis;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(wallX, trackY - 38);
    ctx.lineTo(wallX, trackY + 26);
    ctx.lineTo(w - 30, trackY + 26);
    ctx.stroke();
    drawSpring(wallX, trackY, bx - 22, trackY, 11, 11);
    ctx.fillStyle = warm;
    ctx.fillRect(bx - 22, trackY - 22, 44, 44);
    if (simShowVectors) {
      drawArrow(
        bx,
        trackY - 32,
        bx + v * 5,
        trackY - 32,
        teal,
        `v=${v.toFixed(1)}`,
      );
      // Energy bars
      const barX = w - 120,
        barW = 90;
      ctx.fillStyle = teal;
      ctx.fillRect(barX, 34, (ke / E) * barW, 12);
      ctx.fillStyle = accent;
      ctx.fillRect(barX, 54, (pe / E) * barW, 12);
      label(`KE ${ke.toFixed(1)}J`, barX, 30, teal, 9);
      label(`PE ${pe.toFixed(1)}J`, barX, 50, accent, 9);
    }
    readout = `E = ${E.toFixed(2)} J · v_max = ${(A * omega).toFixed(2)} m/s`;
  } else if (sim === "vertical_loop") {
    const R = Math.max(0.3, simVal("loopR", 2)),
      v0 = Math.max(0.5, simVal("loopV0", 10.5)),
      m = Math.max(0.1, simVal("loopM", 1)),
      g = 9.8,
      vMin = Math.sqrt(5 * g * R),
      completes = v0 >= vMin,
      cx = w * 0.48,
      cy = h * 0.5,
      radPx = Math.min(w, h) * 0.3;
    ctx.strokeStyle = axis;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, radPx, 0, Math.PI * 2);
    ctx.stroke();
    const ang = completes
      ? simTime * (v0 / Math.max(R, 0.5)) * 0.35
      : Math.sin(simTime * 2) * 1.4;
    const bx = cx + radPx * Math.sin(ang),
      by = cy + radPx * Math.cos(ang);
    const height = R * (1 - Math.cos(ang));
    const vSq = Math.max(0, v0 * v0 - 2 * g * height);
    const vTop = Math.sqrt(Math.max(0, v0 * v0 - 4 * g * R));
    const nTop = completes ? (m * vTop * vTop) / R - m * g : 0;
    dot(bx, by, 8, completes ? warm : rose);
    if (simShowVectors) {
      const vMag = Math.sqrt(vSq);
      drawArrow(
        bx,
        by,
        bx + vMag * 2.5 * Math.cos(ang),
        by - vMag * 2.5 * Math.sin(ang),
        teal,
        `v=${vMag.toFixed(1)}`,
      );
    }
    readout = completes
      ? `Completes loop! v_top = ${vTop.toFixed(2)} m/s · N_top = ${nTop.toFixed(1)} N`
      : `Falls short (need v₀ ≥ ${vMin.toFixed(2)} m/s)`;
  } else if (sim === "com") {
    const m1 = Math.max(0.1, simVal("mass1", 2)),
      m2 = Math.max(0.1, simVal("mass2", 4)),
      x1 = simVal("position1", -1.5),
      x2 = simVal("position2", 1.5),
      xCom = (m1 * x1 + m2 * x2) / (m1 + m2),
      x0 = left + 26,
      xEnd = w - 26,
      y = h * 0.52,
      minX = Math.min(-3, x1, x2) - 0.5,
      maxX = Math.max(3, x1, x2) + 0.5,
      mapX = (x) => x0 + ((x - minX) / (maxX - minX)) * (xEnd - x0);
    ctx.strokeStyle = axis;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(xEnd, y);
    ctx.stroke();
    dot(mapX(x1), y, Math.max(7, Math.min(18, 6 + m1 * 1.1)), accent);
    dot(mapX(x2), y, Math.max(7, Math.min(18, 6 + m2 * 1.1)), warm);
    ctx.strokeStyle = teal;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(mapX(xCom), y - 42);
    ctx.lineTo(mapX(xCom), y + 20);
    ctx.stroke();
    ctx.setLineDash([]);
    label(`m₁=${m1}kg`, mapX(x1) - 18, y - 24, accent);
    label(`m₂=${m2}kg`, mapX(x2) - 18, y - 24, warm);
    label(`COM (${xCom.toFixed(2)}m)`, mapX(xCom) - 28, y - 48, teal);
    readout = `x_COM = ${xCom.toFixed(3)} m`;
  } else if (sim === "collision") {
    const m1 = Math.max(0.1, simVal("colM1", 3)),
      u1 = simVal("colU1", 6),
      m2 = Math.max(0.1, simVal("colM2", 2)),
      u2 = simVal("colU2", -2),
      e = Math.max(0, Math.min(1, simVal("colE", 0.85)));
    const v1 = (m1 * u1 + m2 * u2 - m2 * e * (u1 - u2)) / (m1 + m2);
    const v2 = (m1 * u1 + m2 * u2 + m1 * e * (u1 - u2)) / (m1 + m2);
    const keInit = 0.5 * m1 * u1 * u1 + 0.5 * m2 * u2 * u2;
    const keFinal = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
    const keLoss = Math.max(0, keInit - keFinal);
    const r1 = 10 + Math.min(15, Math.sqrt(m1) * 3.5);
    const r2 = 10 + Math.min(15, Math.sqrt(m2) * 3.5);
    const tCyc = (simTime % 4) - 2;
    const cx = w * 0.5,
      trackY = h * 0.52,
      sc = 24;
    const x1 = cx + (tCyc < 0 ? u1 * tCyc * sc : v1 * tCyc * sc) - r1 - 1;
    const x2 = cx + (tCyc < 0 ? u2 * tCyc * sc : v2 * tCyc * sc) + r2 + 1;

    // Case badge
    const caseName =
      e >= 0.99
        ? "ELASTIC COLLISION (e = 1 · KE conserved)"
        : e <= 0.01
          ? "PERFECTLY INELASTIC (e = 0 · Stick together)"
          : `INELASTIC COLLISION (e = ${e.toFixed(2)})`;
    label(
      caseName,
      left + 12,
      42,
      e >= 0.99 ? teal : e <= 0.01 ? rose : warm,
      10.5,
    );

    ctx.strokeStyle = axis;
    ctx.beginPath();
    ctx.moveTo(left, trackY + Math.max(r1, r2) + 8);
    ctx.lineTo(w - 24, trackY + Math.max(r1, r2) + 8);
    ctx.stroke();

    // Impact flash at t = 0
    if (Math.abs(tCyc) < 0.16) {
      ctx.strokeStyle = warm;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, trackY, 26 * (1 - Math.abs(tCyc) / 0.16), 0, Math.PI * 2);
      ctx.stroke();
    }

    const px1 = Math.max(left + r1 + 4, Math.min(w - r1 - 24, x1));
    const px2 = Math.max(left + r2 + 4, Math.min(w - r2 - 24, x2));
    dot(px1, trackY, r1, accent);
    dot(px2, trackY, r2, warm);
    label(`m₁=${m1.toFixed(1)}`, px1 - 18, trackY + r1 + 20, accent, 9.5);
    label(`m₂=${m2.toFixed(1)}`, px2 - 18, trackY + r2 + 20, warm, 9.5);

    if (simShowVectors) {
      const curV1 = tCyc < 0 ? u1 : v1,
        curV2 = tCyc < 0 ? u2 : v2;
      drawArrow(
        px1,
        trackY - r1 - 10,
        px1 + curV1 * 6,
        trackY - r1 - 10,
        accent,
        `${curV1.toFixed(1)} m/s`,
      );
      drawArrow(
        px2,
        trackY - r2 - 10,
        px2 + curV2 * 6,
        trackY - r2 - 10,
        warm,
        `${curV2.toFixed(1)} m/s`,
      );
    }

    // KE conservation bar
    const barW = 160,
      keRatio = keInit > 0.01 ? Math.min(1, keFinal / keInit) : 1;
    ctx.fillStyle = dark ? "#241d38" : "#e3dcf2";
    ctx.fillRect(left + 12, base - 20, barW, 8);
    ctx.fillStyle = teal;
    ctx.fillRect(left + 12, base - 20, barW * keRatio, 8);
    label(
      `KE retained: ${(keRatio * 100).toFixed(0)}%`,
      left + 12,
      base - 26,
      ink,
      9.5,
    );

    readout = `v₁ = ${v1.toFixed(2)} m/s · v₂ = ${v2.toFixed(2)} m/s · ΔKE = ${keLoss.toFixed(1)} J`;
  } else if (sim === "oblique_collision") {
    const m1 = Math.max(0.1, simVal("obM1", 2)),
      m2 = Math.max(0.1, simVal("obM2", 2)),
      u1 = Math.max(0.5, simVal("obU1", 8)),
      th = (simVal("obTheta", 35) * Math.PI) / 180,
      e = Math.max(0, Math.min(1, simVal("obE", 1)));
    const u1n = u1 * Math.cos(th),
      u1t = u1 * Math.sin(th);
    const v1n = ((m1 - e * m2) * u1n) / (m1 + m2);
    const v2n = ((1 + e) * m1 * u1n) / (m1 + m2);
    const v1 = Math.hypot(v1n, u1t),
      v2 = Math.abs(v2n);
    const cx = w * 0.45,
      cy = h * 0.5,
      r1 = 11 + Math.min(10, Math.sqrt(m1) * 3),
      r2 = 11 + Math.min(10, Math.sqrt(m2) * 3),
      sc = 18;
    const tCyc = (simTime % 3.4) - 1.5;

    // Line of impact & common tangent
    ctx.save();
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = dark ? "rgba(233,200,255,0.28)" : "rgba(76,29,149,0.28)";
    ctx.beginPath();
    ctx.moveTo(cx - 120 * Math.cos(th), cy - 120 * Math.sin(th));
    ctx.lineTo(cx + 120 * Math.cos(th), cy + 120 * Math.sin(th));
    ctx.stroke();
    ctx.restore();
    label(
      "Line of Impact",
      cx + 68 * Math.cos(th),
      cy + 68 * Math.sin(th) - 8,
      ink,
      9,
    );

    let x1, y1, x2, y2;
    if (tCyc < 0) {
      x1 = cx + u1 * tCyc * sc - (r1 + r2) * Math.cos(th);
      y1 = cy - (r1 + r2) * Math.sin(th);
      x2 = cx;
      y2 = cy;
    } else {
      const v1x = v1n * Math.cos(th) - u1t * Math.sin(th),
        v1y = v1n * Math.sin(th) + u1t * Math.cos(th);
      const v2x = v2n * Math.cos(th),
        v2y = v2n * Math.sin(th);
      x1 = cx - (r1 + r2) * Math.cos(th) + v1x * tCyc * sc;
      y1 = cy - (r1 + r2) * Math.sin(th) + v1y * tCyc * sc;
      x2 = cx + v2x * tCyc * sc;
      y2 = cy + v2y * tCyc * sc;
    }
    dot(x1, y1, r1, accent);
    dot(x2, y2, r2, warm);
    label(`m₁=${m1.toFixed(1)}`, x1 - 14, y1 - r1 - 6, accent, 9.5);
    label(`m₂=${m2.toFixed(1)}`, x2 - 14, y2 + r2 + 14, warm, 9.5);
    const splitAngle = ((Math.atan2(u1t, v1n) + 0) * 180) / Math.PI;
    readout = `v₁ = ${v1.toFixed(2)} m/s · v₂ = ${v2.toFixed(2)} m/s · Separation ≈ ${Math.abs(splitAngle).toFixed(0)}°`;
  } else if (sim === "moi_shapes") {
    const shapeIdx = Math.max(
        1,
        Math.min(7, Math.round(simVal("moiShape", 3))),
      ),
      M = Math.max(0.5, simVal("moiM", 4)),
      R = Math.max(0.4, simVal("moiR", 1.2)),
      tau = simVal("moiTau", 6);
    const shapes = [
      {
        name: "Thin Rod (Centre)",
        k: 1 / 12,
        formula: "I = (1/12)ML²",
        kind: "rod_c",
      },
      {
        name: "Thin Rod (One End)",
        k: 1 / 3,
        formula: "I = (1/3)ML²",
        kind: "rod_e",
      },
      { name: "Circular Ring (Axis)", k: 1, formula: "I = MR²", kind: "ring" },
      { name: "Solid Disc (Axis)", k: 0.5, formula: "I = ½MR²", kind: "disc" },
      {
        name: "Hollow Sphere",
        k: 2 / 3,
        formula: "I = (2/3)MR²",
        kind: "hsphere",
      },
      {
        name: "Solid Sphere",
        k: 0.4,
        formula: "I = (2/5)MR²",
        kind: "ssphere",
      },
      { name: "Solid Cylinder", k: 0.5, formula: "I = ½MR²", kind: "cyl" },
    ];
    const sh = shapes[shapeIdx - 1];
    const I = sh.k * M * R * R;
    const alpha = tau / I;
    const omega = alpha * (simTime % 6);
    const theta = 0.5 * alpha * Math.pow(simTime % 6, 2) + simTime * 0.9;
    const cx = w * 0.46,
      cy = h * 0.48,
      pxR = 34 + Math.min(68, R * 26);

    label(`${shapeIdx}. ${sh.name}`, left + 12, 42, accent, 12);
    label(sh.formula, left + 12, 62, warm, 11);

    // Axis of rotation (dashed vertical line)
    ctx.save();
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = dark ? "rgba(251,191,36,0.55)" : "rgba(180,83,9,0.55)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx, cy - pxR - 34);
    ctx.lineTo(cx, cy + pxR + 34);
    ctx.stroke();
    ctx.restore();
    label("Axis", cx + 6, cy - pxR - 22, warm, 9.5);

    ctx.save();
    ctx.translate(cx, cy);
    if (sh.kind === "rod_c" || sh.kind === "rod_e") {
      ctx.rotate(theta);
      const rodLen = pxR * 2;
      const xStart = sh.kind === "rod_c" ? -pxR : 0;
      ctx.fillStyle = accent;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(xStart, -7, rodLen, 14, 6);
      ctx.fill();
      ctx.stroke();
      dot(0, 0, 5, warm);
    } else if (sh.kind === "ring" || sh.kind === "disc") {
      ctx.rotate(theta);
      ctx.beginPath();
      ctx.arc(0, 0, pxR, 0, Math.PI * 2);
      if (sh.kind === "disc") {
        ctx.fillStyle = dark
          ? "rgba(168,85,247,0.34)"
          : "rgba(124,58,237,0.22)";
        ctx.fill();
      }
      ctx.strokeStyle = accent;
      ctx.lineWidth = sh.kind === "ring" ? 9 : 3;
      ctx.stroke();
      // Spoke to make rotation clearly visible
      ctx.strokeStyle = warm;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(pxR, 0);
      ctx.stroke();
      dot(pxR, 0, 4.5, warm);
    } else if (sh.kind === "hsphere" || sh.kind === "ssphere") {
      const grad = ctx.createRadialGradient(
        -pxR * 0.3,
        -pxR * 0.3,
        4,
        0,
        0,
        pxR,
      );
      grad.addColorStop(0, dark ? "#c084fc" : "#ddd6fe");
      grad.addColorStop(1, dark ? "#2e1065" : "#7c3aed");
      ctx.beginPath();
      ctx.arc(0, 0, pxR, 0, Math.PI * 2);
      if (sh.kind === "ssphere") {
        ctx.fillStyle = grad;
        ctx.fill();
      } else {
        ctx.fillStyle = dark
          ? "rgba(168,85,247,0.16)"
          : "rgba(124,58,237,0.12)";
        ctx.fill();
      }
      ctx.strokeStyle = accent;
      ctx.lineWidth = sh.kind === "hsphere" ? 4.5 : 2;
      ctx.stroke();
      // Rotating meridian ellipse
      ctx.strokeStyle = warm;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.ellipse(
        0,
        0,
        Math.max(4, Math.abs(Math.cos(theta)) * pxR),
        pxR,
        0,
        0,
        Math.PI * 2,
      );
      ctx.stroke();
    } else {
      // Solid Cylinder
      const cw = pxR * 1.15,
        ch = pxR * 1.5;
      ctx.fillStyle = dark ? "rgba(168,85,247,0.28)" : "rgba(124,58,237,0.2)";
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      ctx.fillRect(-cw / 2, -ch / 2, cw, ch);
      ctx.strokeRect(-cw / 2, -ch / 2, cw, ch);
      ctx.beginPath();
      ctx.ellipse(0, -ch / 2, cw / 2, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const stripeX = Math.sin(theta) * (cw * 0.44);
      ctx.strokeStyle = warm;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(stripeX, -ch / 2 + 10);
      ctx.lineTo(stripeX, ch / 2);
      ctx.stroke();
    }
    ctx.restore();
    readout = `I = ${I.toFixed(2)} kg·m² · α = ${alpha.toFixed(2)} rad/s² · ω = ${omega.toFixed(1)} rad/s`;
  } else if (sim === "disc_above_disc") {
    const M1 = Math.max(0.1, simVal("ddM1", 4)),
      R1 = Math.max(0.1, simVal("ddR1", 1.2)),
      w1 = simVal("ddW1", 6),
      M2 = Math.max(0.1, simVal("ddM2", 2)),
      R2 = Math.max(0.1, simVal("ddR2", 0.8));
    const I1 = 0.5 * M1 * R1 * R1,
      I2 = 0.5 * M2 * R2 * R2,
      wf = (I1 * w1) / (I1 + I2),
      keInit = 0.5 * I1 * w1 * w1,
      keFinal = 0.5 * (I1 + I2) * wf * wf,
      keLoss = keInit - keFinal;
    const cyc = simTime % 5; // 0..2.2 dropping, 2.2..5 merged
    const merged = cyc >= 2.2;
    const dropFrac = merged ? 1 : cyc / 2.2;
    const cx = w * 0.48,
      botY = h * 0.64,
      topY = h * 0.24 + dropFrac * (botY - h * 0.24 - 16);
    const rx1 = Math.min(110, 48 + R1 * 28),
      rx2 = Math.min(110, 48 + R2 * 28);
    const curW1 = merged ? wf : w1;
    const angle1 = simTime * curW1;

    // Axle
    ctx.strokeStyle = axis;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, h * 0.14);
    ctx.lineTo(cx, botY + 28);
    ctx.stroke();

    // Bottom disc (3D tilted ellipse + rotating spoke markers)
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.ellipse(cx, botY, rx1, rx1 * 0.28, 0, 0, Math.PI * 2);
    ctx.fill();
    for (let s = 0; s < 4; s++) {
      const a = angle1 + (s * Math.PI) / 2;
      dot(
        cx + Math.cos(a) * rx1 * 0.72,
        botY + Math.sin(a) * rx1 * 0.2,
        4,
        "#fff",
      );
    }

    // Top disc dropping & locking onto bottom disc
    ctx.fillStyle = warm;
    ctx.beginPath();
    ctx.ellipse(cx, topY, rx2, rx2 * 0.28, 0, 0, Math.PI * 2);
    ctx.fill();
    if (merged) {
      for (let s = 0; s < 4; s++) {
        const a = angle1 + (s * Math.PI) / 2;
        dot(
          cx + Math.cos(a) * rx2 * 0.72,
          topY + Math.sin(a) * rx2 * 0.2,
          3.5,
          "#1a1524",
        );
      }
    }
    label(
      merged
        ? `Merged! ω_f = ${wf.toFixed(2)} rad/s`
        : `Dropping I₂ onto I₁ (ω₁ = ${w1} rad/s)`,
      left + 12,
      32,
      merged ? teal : warm,
      12,
    );
    readout = `ω_f = ${wf.toFixed(2)} rad/s · ΔKE_loss = ${keLoss.toFixed(2)} J`;
  } else if (sim === "rotation") {
    const M = Math.max(0.1, simVal("rotMass", 3)),
      radius = Math.max(0.1, simVal("radius", 1.5)),
      omega = simVal("angularSpeed", 2.5),
      torque = simVal("rotTorque", 1.5),
      I = 0.5 * M * radius * radius,
      alpha = torque / I,
      cx = w * 0.48,
      cy = h * 0.5,
      orbit = Math.min(w * 0.28, h * 0.32),
      theta = simTime * omega + 0.5 * alpha * (simTime % 6) ** 2 * 0.15;
    ctx.fillStyle = dark ? "#2d2842" : "#e3ddf5";
    ctx.beginPath();
    ctx.arc(cx, cy, orbit, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    for (let s = 0; s < 4; s++) {
      const a = theta + (s * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + orbit * Math.cos(a), cy + orbit * Math.sin(a));
      ctx.stroke();
    }
    const px = cx + orbit * Math.cos(theta),
      py = cy + orbit * Math.sin(theta);
    dot(cx, cy, 7, ink);
    dot(px, py, 8, warm);
    if (simShowVectors) {
      drawArrow(
        px,
        py,
        px - Math.sin(theta) * 42,
        py + Math.cos(theta) * 42,
        teal,
        "v",
      );
      drawArrow(
        px,
        py,
        px - Math.cos(theta) * 34,
        py - Math.sin(theta) * 34,
        rose,
        "a_c",
      );
    }
    readout = `I = ${I.toFixed(2)} kg·m² · α = ${alpha.toFixed(2)} rad/s² · v = ${(omega * radius).toFixed(2)} m/s`;
  } else if (sim === "rolling_incline") {
    const theta = simVal("rollAngle", 30),
      beta = Math.max(0, simVal("rollBeta", 0.5)),
      g = Math.max(0.5, simVal("rollG", 9.8)),
      rad = (theta * Math.PI) / 180,
      a = (g * Math.sin(rad)) / (1 + beta),
      muMin = (beta * Math.tan(rad)) / (1 + beta);
    const x0 = w * 0.25,
      y0 = base,
      len = Math.min(w * 0.55, (base - 40) / Math.max(Math.sin(rad), 0.2));
    const topX = x0 + len * Math.cos(rad),
      topY = y0 - len * Math.sin(rad);
    ctx.fillStyle = dark ? "#2a2639" : "#e2ddf1";
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(topX, y0);
    ctx.lineTo(topX, topY);
    ctx.closePath();
    ctx.fill();
    const prog = ((0.5 * a * (simTime % 3) ** 2) % 1) * 0.72 + 0.14;
    const rPx = 18,
      bx = topX - prog * len * Math.cos(rad) - rPx * Math.sin(rad),
      by = topY + prog * len * Math.sin(rad) - rPx * Math.cos(rad);
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(-prog * 14);
    dot(0, 0, rPx, warm);
    ctx.strokeStyle = "#161421";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-rPx, 0);
    ctx.lineTo(rPx, 0);
    ctx.stroke();
    ctx.restore();
    readout = `a = ${a.toFixed(2)} m/s² · μ_min = ${muMin.toFixed(3)}`;
  } else if (sim === "gravity") {
    const earthMass = Math.max(0.1, simVal("centralMass", 1)),
      radius = Math.max(1, simVal("orbitalRadius", 8)) * 1e6,
      G = 6.6743e-11,
      mass = earthMass * 5.972e24,
      speed = Math.sqrt((G * mass) / radius),
      period = 2 * Math.PI * Math.sqrt(radius ** 3 / (G * mass)),
      cx = w * 0.48,
      cy = h * 0.5,
      orbit = Math.min(w * 0.29, h * 0.34),
      planet = Math.max(16, orbit * 0.2),
      theta = simTime * (speed / 7500);
    ctx.strokeStyle = axis;
    ctx.setLineDash([4, 5]);
    ctx.beginPath();
    ctx.arc(cx, cy, orbit, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    dot(cx, cy, planet, "#2d6cdf");
    const sx = cx + orbit * Math.cos(theta),
      sy = cy + orbit * Math.sin(theta);
    dot(sx, sy, 7, warm);
    if (simShowVectors) {
      drawArrow(
        sx,
        sy,
        sx - Math.sin(theta) * 40,
        sy + Math.cos(theta) * 40,
        teal,
        "v₀",
      );
      drawArrow(
        sx,
        sy,
        sx - Math.cos(theta) * 34,
        sy - Math.sin(theta) * 34,
        rose,
        "F_g",
      );
    }
    readout = `v₀ = ${(speed / 1000).toFixed(2)} km/s · T = ${(period / 3600).toFixed(2)} h`;
  } else if (sim === "g_height") {
    const off = simVal("ghOffset", 1600),
      g0 = Math.max(0.5, simVal("ghG0", 9.8)),
      R = 6400,
      r = Math.max(0, R + off),
      gEff = off >= 0 ? g0 / (1 + off / R) ** 2 : g0 * (r / R);
    const pts = [];
    for (let rk = 0; rk <= 19200; rk += 400) {
      pts.push(rk <= R ? g0 * (rk / R) : g0 * (R / rk) ** 2);
    }
    const cx = w * 0.34,
      cy = h * 0.52,
      rPx = Math.min(w, h) * 0.22;
    dot(cx, cy, rPx, "#2d6cdf");
    const markerR = (r / R) * rPx;
    ctx.strokeStyle = warm;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.arc(cx, cy, Math.min(markerR, Math.min(w, h) * 0.44), 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    dot(cx + Math.min(markerR, Math.min(w, h) * 0.44), cy, 6, warm);
    drawMiniGraph(w - 190, 32, 165, 95, pts, "g(r) profile", teal);
    readout = `g(r) = ${gEff.toFixed(2)} m/s² (r = ${r.toFixed(0)} km)`;
  } else if (sim === "youngs") {
    const F = Math.max(0, simVal("ymForce", 200)),
      L = Math.max(0.1, simVal("ymLength", 2)),
      A = Math.max(0.05, simVal("ymArea", 1)) * 1e-6,
      Y = Math.max(1, simVal("ymY", 200)) * 1e9,
      dL = (F * L) / (A * Y),
      stress = F / A,
      strain = dL / L;
    const cx = w * 0.48,
      topY = 44,
      wireH = 110 + Math.min(70, dL * 40000);
    ctx.strokeStyle = axis;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - 48, topY);
    ctx.lineTo(cx + 48, topY);
    ctx.stroke();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, topY);
    ctx.lineTo(cx, topY + wireH);
    ctx.stroke();
    ctx.fillStyle = warm;
    ctx.fillRect(cx - 20, topY + wireH, 40, 34);
    label(`${F} N`, cx - 14, topY + wireH + 22, "#14121d", 10);
    readout = `ΔL = ${(dL * 1000).toFixed(3)} mm · σ = ${(stress / 1e6).toFixed(1)} MPa`;
  } else if (sim === "fluids") {
    const depth = Math.max(0, simVal("depth", 2)),
      density = Math.max(100, simVal("density", 1000)),
      g = Math.max(0.5, simVal("fluidGravity", 9.8)),
      pressure = density * g * depth,
      boxX = w * 0.34,
      boxW = w * 0.3,
      boxY = 40,
      boxH = h - 105,
      surface = boxY + boxH * 0.25,
      markerY = surface + boxH * 0.7 * Math.min(1, depth / 5);
    ctx.fillStyle = dark ? "#24344d" : "#dcecfb";
    ctx.fillRect(boxX, surface, boxW, boxY + boxH - surface);
    ctx.strokeStyle = axis;
    ctx.lineWidth = 2;
    ctx.strokeRect(boxX, boxY, boxW, boxH);
    ctx.strokeStyle = warm;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(boxX - 10, markerY);
    ctx.lineTo(boxX + boxW + 18, markerY);
    ctx.stroke();
    dot(boxX + boxW / 2, markerY, 6, warm);
    label(`${depth.toFixed(1)} m deep`, boxX + boxW + 22, markerY - 4, accent);
    readout = `P = ${(pressure / 1000).toFixed(2)} kPa`;
  } else if (sim === "buoyancy") {
    const rb = Math.max(50, simVal("buoyBody", 650)),
      rf = Math.max(50, simVal("buoyFluid", 1000)),
      V = Math.max(0.001, simVal("buoyVol", 0.05)),
      g = 9.8,
      subFrac = Math.min(1, rb / rf),
      mg = rb * V * g,
      fb = rf * (subFrac * V) * g,
      floats = rb <= rf;
    const boxX = w * 0.3,
      boxW = w * 0.38,
      boxY = 44,
      boxH = h - 108,
      surface = boxY + boxH * 0.28;
    ctx.fillStyle = dark ? "#1f334a" : "#d9ecfb";
    ctx.fillRect(boxX, surface, boxW, boxY + boxH - surface);
    ctx.strokeStyle = axis;
    ctx.strokeRect(boxX, boxY, boxW, boxH);
    const blkS = 54,
      bx = boxX + boxW / 2 - blkS / 2;
    const by = floats ? surface - blkS * (1 - subFrac) : boxY + boxH - blkS - 2;
    ctx.fillStyle = warm;
    ctx.fillRect(bx, by, blkS, blkS);
    if (simShowVectors) {
      drawArrow(
        boxX + boxW / 2 - 14,
        by + blkS / 2,
        boxX + boxW / 2 - 14,
        by + blkS / 2 - 36,
        teal,
        `F_B=${fb.toFixed(1)}N`,
      );
      drawArrow(
        boxX + boxW / 2 + 14,
        by + blkS / 2,
        boxX + boxW / 2 + 14,
        by + blkS / 2 + 36,
        rose,
        `mg=${mg.toFixed(1)}N`,
      );
    }
    readout = floats
      ? `Floats (${(subFrac * 100).toFixed(1)}% submerged)`
      : `Sinks (a = ${(g * (1 - rf / rb)).toFixed(2)} m/s²)`;
  } else if (sim === "efflux") {
    const H = Math.max(0.5, simVal("efH", 4)),
      hole = Math.max(0.1, Math.min(H - 0.1, simVal("efHole", 2))),
      g = Math.max(0.5, simVal("efG", 9.8)),
      v = Math.sqrt(2 * g * hole),
      R = 2 * Math.sqrt(hole * (H - hole));
    const tankX = left + 30,
      tankW = 90,
      tankTop = 44,
      tankH = base - tankTop;
    const holeY = tankTop + (hole / H) * tankH;
    ctx.fillStyle = dark ? "#223750" : "#d9ecfb";
    ctx.fillRect(tankX, tankTop, tankW, tankH);
    ctx.strokeStyle = axis;
    ctx.strokeRect(tankX, tankTop, tankW, tankH);
    ctx.strokeStyle = teal;
    ctx.lineWidth = 3;
    ctx.beginPath();
    const scX = (w - tankX - tankW - 40) / Math.max(R * 1.1, 1);
    for (let i = 0; i <= 50; i++) {
      const f = i / 50;
      const jx = tankX + tankW + f * R * scX;
      const jy = holeY + f * f * (base - holeY);
      i === 0 ? ctx.moveTo(jx, jy) : ctx.lineTo(jx, jy);
    }
    ctx.stroke();
    label(
      `R = ${R.toFixed(2)} m`,
      tankX + tankW + R * scX - 24,
      base - 10,
      teal,
    );
    readout = `v = ${v.toFixed(2)} m/s · R = ${R.toFixed(2)} m`;
  } else if (sim === "thermal") {
    const mass = Math.max(0.05, simVal("heatedMass", 1)),
      c = Math.max(10, simVal("specificHeat", 420)),
      heat = Math.max(0, simVal("heatSupplied", 12000)),
      deltaT = heat / (mass * c),
      tubeX = w * 0.46,
      tubeTop = 48,
      tubeH = h - 130,
      fill = Math.max(0.04, Math.min(0.95, deltaT / 180));
    ctx.fillStyle = dark ? "#302b3b" : "#ebe6f1";
    ctx.beginPath();
    ctx.roundRect(tubeX, tubeTop, 36, tubeH, 18);
    ctx.fill();
    ctx.strokeStyle = axis;
    ctx.stroke();
    ctx.fillStyle = warm;
    ctx.beginPath();
    ctx.roundRect(tubeX + 9, tubeTop + tubeH * (1 - fill), 18, tubeH * fill, 9);
    ctx.fill();
    dot(tubeX + 18, tubeTop + tubeH + 10, 20, warm);
    readout = `ΔT = ${deltaT.toFixed(2)} K`;
  } else if (sim === "expansion") {
    const L0 = Math.max(0.1, simVal("expL0", 2)),
      alpha = simVal("expAlpha", 1.7) * 1e-5,
      dT = simVal("expDT", 120),
      dL = L0 * alpha * dT;
    const x0 = left + 30,
      y = h * 0.52,
      baseLen = w * 0.48,
      extra = Math.min(90, dL * 14000);
    ctx.fillStyle = warm;
    ctx.fillRect(x0, y - 16, baseLen + extra, 32);
    ctx.strokeStyle = accent;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(x0 + baseLen, y - 34);
    ctx.lineTo(x0 + baseLen, y + 34);
    ctx.stroke();
    ctx.setLineDash([]);
    label(
      `ΔL = ${(dL * 1000).toFixed(3)} mm`,
      x0 + baseLen + extra + 8,
      y + 4,
      accent,
    );
    readout = `ΔL = ${(dL * 1000).toFixed(3)} mm · L = ${(L0 + dL).toFixed(5)} m`;
  } else if (sim === "idealgas") {
    const n = Math.max(0.05, simVal("gasN", 1)),
      T = Math.max(10, simVal("gasT", 300)),
      V = Math.max(0.002, simVal("gasV", 0.025)),
      R = 8.314,
      P = (n * R * T) / V,
      vrms = Math.sqrt((3 * R * T) / 0.028);
    const boxX = w * 0.28,
      boxW = w * 0.42,
      boxY = 44,
      boxH = h - 108;
    const pistY = boxY + boxH * (1 - Math.min(0.88, Math.max(0.22, V / 0.06)));
    ctx.strokeStyle = axis;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(boxX, boxY, boxW, boxH);
    ctx.fillStyle = accent;
    ctx.fillRect(boxX + 2, pistY - 12, boxW - 4, 12);
    // Moving gas molecules
    const speedScale = Math.sqrt(T / 300);
    for (let i = 0; i < 28; i++) {
      const mx =
        boxX +
        12 +
        Math.abs(
          Math.sin(i * 1.7 + simTime * speedScale * (1.2 + (i % 3) * 0.4)),
        ) *
          (boxW - 24);
      const my =
        pistY +
        10 +
        Math.abs(
          Math.cos(i * 2.3 + simTime * speedScale * (1.1 + (i % 4) * 0.3)),
        ) *
          (boxY + boxH - pistY - 18);
      dot(mx, my, 3.5, T > 450 ? rose : warm);
    }
    readout = `P = ${(P / 1000).toFixed(1)} kPa · v_rms = ${vrms.toFixed(0)} m/s`;
  } else if (sim === "shm") {
    const A = Math.max(0.05, simVal("amplitude", 1.2)),
      omega = Math.max(0.1, simVal("omega", 2)),
      phase = simVal("phase", 0),
      mid = h * 0.48,
      scale = (h * 0.28) / 2,
      period = (2 * Math.PI) / omega,
      windowTime = 2 * period,
      currentTime = simTime % windowTime,
      xEnd = w - 24;
    ctx.strokeStyle = axis;
    ctx.beginPath();
    ctx.moveTo(left, mid);
    ctx.lineTo(xEnd, mid);
    ctx.stroke();
    ctx.beginPath();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.5;
    for (let x = left; x <= xEnd; x += 2) {
      const tt = ((x - left) / (xEnd - left)) * windowTime;
      const y = mid - A * scale * Math.sin(omega * tt + phase);
      x === left ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
    const mx = left + (currentTime / windowTime) * (xEnd - left);
    const my = mid - A * scale * Math.sin(omega * currentTime + phase);
    const v = A * omega * Math.cos(omega * currentTime + phase);
    dot(mx, my, 7, warm);
    if (simShowVectors)
      drawArrow(mx, my, mx, my - v * 8, teal, `v=${v.toFixed(1)}`);
    readout = `T = ${period.toFixed(2)} s · v_max = ${(A * omega).toFixed(2)} m/s`;
  } else if (sim === "pendulum_lift") {
    const L = Math.max(0.1, simVal("pendL", 1.2)),
      a = simVal("pendA", 2),
      amp = (simVal("pendAmp", 18) * Math.PI) / 180,
      gEff = Math.max(0.5, 9.8 + a),
      T = 2 * Math.PI * Math.sqrt(L / gEff),
      omega = (2 * Math.PI) / T,
      theta = amp * Math.cos(omega * simTime),
      cx = w * 0.45,
      lenPx = 78 + Math.min(92, L * 36),
      cabW = 190,
      cabH = lenPx + 66,
      cabX = cx - cabW / 2,
      cabBob =
        Math.abs(a) > 0.05
          ? Math.sin(simTime * 2.2) * Math.min(8, Math.abs(a) * 1.1)
          : 0,
      cabY = Math.max(36, (h - cabH) * 0.46 + cabBob),
      topY = cabY + 18;

    // Elevator shaft rails & moving floor-level markers (scroll opposite to lift acceleration)
    const shaftL = cabX - 24,
      shaftR = cabX + cabW + 24;
    ctx.strokeStyle = dark ? "rgba(154,136,184,0.28)" : "rgba(90,75,120,0.25)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(shaftL, 12);
    ctx.lineTo(shaftL, base + 12);
    ctx.moveTo(shaftR, 12);
    ctx.lineTo(shaftR, base + 12);
    ctx.stroke();

    if (Math.abs(a) > 0.05) {
      // Scrolling shaft markers give instant visual sense of upward vs downward motion
      const dir = a > 0 ? 1 : -1;
      const scroll = (((simTime * Math.abs(a) * 18 * dir) % 44) + 44) % 44;
      ctx.strokeStyle = dark
        ? "rgba(168,85,247,0.32)"
        : "rgba(124,58,237,0.28)";
      ctx.lineWidth = 1.5;
      for (let sy = 16 + scroll; sy < base + 8; sy += 44) {
        ctx.beginPath();
        ctx.moveTo(shaftL - 10, sy);
        ctx.lineTo(shaftL, sy);
        ctx.moveTo(shaftR, sy);
        ctx.lineTo(shaftR + 10, sy);
        ctx.stroke();
      }
    }

    // Suspension cable from top of shaft
    ctx.strokeStyle = axis;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, cabY);
    ctx.stroke();

    // Lift cabin frame
    ctx.fillStyle = dark ? "rgba(29,21,48,0.68)" : "rgba(241,236,250,0.72)";
    ctx.strokeStyle = axis;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(cabX, cabY, cabW, cabH, 10);
    ctx.fill();
    ctx.stroke();

    // Pendulum inside lift
    const bx = cx + lenPx * Math.sin(theta),
      by = topY + lenPx * Math.cos(theta);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(cx, topY);
    ctx.lineTo(bx, by);
    ctx.stroke();
    dot(cx, topY, 3.5, axis);
    dot(bx, by, 10.5, warm);

    // Acceleration vector on lift cabin + Pseudo-force & g_eff on bob
    if (Math.abs(a) > 0.05) {
      const aLen = 22 + Math.min(44, Math.abs(a) * 6);
      const aCol = a > 0 ? teal : rose;
      const ax = shaftR + 26;
      const ay0 = a > 0 ? cabY + cabH * 0.62 : cabY + cabH * 0.38;
      const ay1 = a > 0 ? ay0 - aLen : ay0 + aLen;
      drawArrow(
        ax,
        ay0,
        ax,
        ay1,
        aCol,
        `a = ${a > 0 ? "+" : ""}${a.toFixed(1)} m/s²`,
      );
      label(
        a > 0 ? "Lift accelerates UP" : "Lift accelerates DOWN",
        ax - 12,
        a > 0 ? ay0 + 18 : ay0 - 12,
        aCol,
        10,
      );
      label(
        a > 0 ? "g_eff = g + a (faster T)" : "g_eff = g − |a| (slower T)",
        ax - 12,
        a > 0 ? ay0 + 32 : ay0 - 26,
        ink,
        9.5,
      );

      // Pseudo-force arrow on bob (opposite to lift acceleration)
      if (simShowVectors) {
        const pLen = 16 + Math.min(34, Math.abs(a) * 4.5);
        const py1 = a > 0 ? by + pLen : by - pLen;
        drawArrow(bx + 14, by, bx + 14, py1, rose, "ma (pseudo)");
      }
    } else {
      label(
        "Rest / Constant v (g_eff = g)",
        shaftR + 18,
        cabY + cabH * 0.5,
        ink,
        10,
      );
    }

    if (simShowVectors) {
      drawArrow(bx - 12, by, bx - 12, by + 32, warm, "mg");
    }
    readout = `g_eff = ${gEff.toFixed(2)} m/s² · T = ${T.toFixed(2)} s`;
  } else if (sim === "wave") {
    const A = Math.max(0.05, simVal("amplitude", 1)),
      lambda = Math.max(0.2, simVal("wavelength", 4)),
      freq = Math.max(0.05, simVal("frequency", 1)),
      mid = h * 0.48,
      scale = (h * 0.28) / 2,
      phase = simTime * 2 * Math.PI * freq;
    ctx.strokeStyle = axis;
    ctx.beginPath();
    ctx.moveTo(left, mid);
    ctx.lineTo(w - 20, mid);
    ctx.stroke();
    ctx.beginPath();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.5;
    for (let x = left; x < w - 18; x += 2) {
      const px = ((x - left) / (w - left - 18)) * 12;
      const y = mid - A * scale * Math.sin((2 * Math.PI * px) / lambda - phase);
      x === left ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
    readout = `v = ${(lambda * freq).toFixed(2)} m/s`;
  } else if (sim === "standing_wave") {
    const n = Math.max(1, Math.round(simVal("swN", 3))),
      L = Math.max(0.2, simVal("swL", 2)),
      v = Math.max(1, simVal("swV", 40)),
      freq = (n * v) / (2 * L),
      mid = h * 0.48,
      ampPx = h * 0.24 * Math.cos(simTime * 5),
      xEnd = w - 28;
    ctx.strokeStyle = axis;
    ctx.beginPath();
    ctx.moveTo(left, mid);
    ctx.lineTo(xEnd, mid);
    ctx.stroke();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let x = left; x <= xEnd; x += 2) {
      const f = (x - left) / (xEnd - left);
      const y = mid - ampPx * Math.sin(n * Math.PI * f);
      x === left ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
    for (let k = 0; k <= n; k++)
      dot(left + (k / n) * (xEnd - left), mid, 4.5, rose);
    readout = `f_${n} = ${freq.toFixed(1)} Hz · λ = ${((2 * L) / n).toFixed(2)} m`;
  } else if (sim === "vernier") {
    const width = Math.max(0, simVal("vcWidth", 24.6)),
      zero = simVal("vcZero", 0),
      obs = Math.max(0, width + zero),
      msr = Math.floor(obs),
      vsr = Math.round((obs - msr) * 10) % 10;
    const metalLight = dark ? "#3e3759" : "#d8d3e8",
      metalDark = dark ? "#241f36" : "#b8b0cf",
      metalEdge = dark ? "#7c6fa8" : "#6f6494";
    const beamX = left + 46,
      beamY = h * 0.37,
      beamH = 38,
      sc = Math.max(3.2, (w - beamX - 115) / 62),
      beamW = 62 * sc;
    const jawX = beamX + 28,
      gapPx = obs * sc,
      slideX = jawX + gapPx;

    const callout = (tx, ty, lx, ly, text, align = "left") => {
      ctx.save();
      ctx.strokeStyle = dark
        ? "rgba(233,200,255,0.45)"
        : "rgba(76,29,149,0.45)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(lx, ly);
      ctx.stroke();
      dot(tx, ty, 3, accent);
      ctx.font = '600 10.5px "DM Sans", sans-serif';
      const tw = ctx.measureText(text).width + 12;
      const bx =
        align === "right" ? lx - tw : align === "center" ? lx - tw / 2 : lx;
      const by = ly - 10;
      ctx.fillStyle = dark ? "rgba(22,16,36,0.9)" : "rgba(255,255,255,0.92)";
      ctx.strokeStyle = dark ? "#3b2c5c" : "#cfc4ea";
      ctx.beginPath();
      ctx.roundRect(bx, by, tw, 18, 6);
      ctx.fill();
      ctx.stroke();
      label(text, bx + 6, by + 12.5, ink, 10.5);
      ctx.restore();
    };

    // Depth rod extending from right of beam
    const depthLen = 28 + gapPx * 0.72;
    ctx.fillStyle = metalEdge;
    ctx.fillRect(beamX + beamW, beamY + beamH * 0.44, depthLen, 5);

    // Fixed Main Scale Beam + Fixed External Jaw (down) + Fixed Internal Jaw (up)
    const beamGrad = ctx.createLinearGradient(0, beamY, 0, beamY + beamH);
    beamGrad.addColorStop(0, metalLight);
    beamGrad.addColorStop(1, metalDark);
    ctx.fillStyle = beamGrad;
    ctx.strokeStyle = metalEdge;
    ctx.lineWidth = 1.5;

    ctx.beginPath();
    ctx.moveTo(beamX, beamY - 46); // internal jaw tip
    ctx.lineTo(jawX, beamY - 20);
    ctx.lineTo(jawX, beamY);
    ctx.lineTo(beamX + beamW, beamY);
    ctx.lineTo(beamX + beamW, beamY + beamH);
    ctx.lineTo(jawX, beamY + beamH);
    ctx.lineTo(jawX, beamY + beamH + 92);
    ctx.lineTo(jawX - 18, beamY + beamH + 74);
    ctx.lineTo(beamX, beamY + beamH + 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Object between external jaws
    if (gapPx > 3) {
      const objY = beamY + beamH + 22,
        objH = 44;
      const objGrad = ctx.createLinearGradient(jawX, objY, slideX, objY);
      objGrad.addColorStop(0, "rgba(251,191,36,0.32)");
      objGrad.addColorStop(0.5, "rgba(251,191,36,0.58)");
      objGrad.addColorStop(1, "rgba(251,191,36,0.32)");
      ctx.fillStyle = objGrad;
      ctx.strokeStyle = warm;
      ctx.lineWidth = 1.6;
      ctx.fillRect(jawX + 1, objY, Math.max(2, gapPx - 2), objH);
      ctx.strokeRect(jawX + 1, objY, Math.max(2, gapPx - 2), objH);
      if (gapPx > 28) {
        label(
          `${width.toFixed(1)} mm`,
          jawX + gapPx / 2 - 20,
          objY + 26,
          warm,
          10.5,
        );
      }
    }

    // Main scale graduations (0..55 mm)
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1;
    for (let mm = 0; mm <= 55; mm++) {
      const mx = jawX + mm * sc;
      if (mx > beamX + beamW - 8) break;
      const tickH = mm % 10 === 0 ? 15 : mm % 5 === 0 ? 10 : 6;
      ctx.beginPath();
      ctx.moveTo(mx, beamY + beamH);
      ctx.lineTo(mx, beamY + beamH - tickH);
      ctx.stroke();
      if (mm % 10 === 0) {
        label(`${mm / 10}`, mx - 3, beamY + 14, ink, 9.5);
      }
    }

    // Sliding Vernier Assembly (Movable Internal Jaw + Body + Lock Screw + Movable External Jaw)
    const vernierW = Math.max(46, 11 * sc);
    ctx.fillStyle = dark ? "rgba(54,44,86,0.94)" : "rgba(227,221,245,0.95)";
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(slideX, beamY - 20);
    ctx.lineTo(slideX + 14, beamY - 46); // movable internal jaw tip
    ctx.lineTo(slideX + 20, beamY - 8);
    ctx.lineTo(slideX + vernierW, beamY - 8);
    ctx.lineTo(slideX + vernierW, beamY + beamH + 22);
    ctx.lineTo(slideX + 18, beamY + beamH + 22);
    ctx.lineTo(slideX + 18, beamY + beamH + 74);
    ctx.lineTo(slideX, beamY + beamH + 92);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Lock screw on top of slider
    const lockX = slideX + vernierW * 0.55;
    ctx.fillStyle = warm;
    ctx.fillRect(lockX - 3, beamY - 18, 6, 10);
    ctx.fillRect(lockX - 8, beamY - 22, 16, 5);

    // Vernier scale ticks (10 divisions = 9 MSD)
    const vsStart = slideX;
    for (let v = 0; v <= 10; v++) {
      const vx = vsStart + v * 0.9 * sc;
      const isCoin = v === vsr;
      ctx.strokeStyle = isCoin ? warm : ink;
      ctx.lineWidth = isCoin ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(vx, beamY + beamH + 2);
      ctx.lineTo(vx, beamY + beamH + (v % 5 === 0 ? 13 : 8));
      ctx.stroke();
      if (v === 0 || v === 5 || v === 10) {
        label(`${v}`, vx - 3, beamY + beamH + 20, isCoin ? warm : ink, 8.5);
      }
    }

    // Labeled callouts for Vernier parts
    callout(
      beamX + 6,
      beamY - 38,
      beamX - 24,
      beamY - 58,
      "Internal Jaws",
      "left",
    );
    callout(
      beamX + beamW * 0.65,
      beamY + 4,
      beamX + beamW * 0.52,
      beamY - 50,
      "Main Scale (cm/mm)",
      "center",
    );
    callout(lockX, beamY - 22, lockX + 20, beamY - 50, "Lock Screw", "left");
    callout(
      jawX - 8,
      beamY + beamH + 62,
      beamX - 24,
      beamY + beamH + 86,
      "External Jaws",
      "left",
    );
    callout(
      slideX + vernierW * 0.45,
      beamY + beamH + 22,
      slideX + vernierW + 18,
      beamY + beamH + 62,
      "Vernier Scale (LC 0.1 mm)",
      "left",
    );
    callout(
      beamX + beamW + depthLen * 0.65,
      beamY + beamH * 0.48,
      beamX + beamW + 14,
      beamY + beamH + 24,
      "Depth Rod",
      "left",
    );

    readout = `MSR = ${msr} mm · VSR = ${vsr} (×0.1) · Total = ${obs.toFixed(1)} mm${zero !== 0 ? ` · Corrected = ${width.toFixed(1)} mm` : ""}`;
  } else if (sim === "screw_gauge") {
    const diam = Math.max(0.2, simVal("sgDiam", 3.24)),
      zero = simVal("sgZero", 0),
      obs = Math.max(0, diam + zero),
      psr = Math.floor(obs),
      csr = Math.round((obs - psr) * 100) % 100;
    const metalLight = dark ? "#3f385a" : "#d8d3e8",
      metalDark = dark ? "#241f36" : "#b5add0",
      metalEdge = dark ? "#7c6fa8" : "#6b5f8f";

    const cy = h * 0.44,
      anvilX = left + 86,
      sc = Math.min(8.5, Math.max(4.5, (w - anvilX - 240) / 14)),
      spindleX = anvilX + obs * sc,
      sleeveX = anvilX + 14 * sc + 16,
      sleeveW = 13 * sc + 18,
      thimbleX = sleeveX + obs * sc * 0.9 + 14,
      thimbleW = 68,
      ratchetX = thimbleX + thimbleW;

    const sgCallout = (tx, ty, lx, ly, text, align = "left") => {
      ctx.save();
      ctx.strokeStyle = dark
        ? "rgba(233,200,255,0.45)"
        : "rgba(76,29,149,0.45)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(lx, ly);
      ctx.stroke();
      dot(tx, ty, 3, accent);
      ctx.font = '600 10.5px "DM Sans", sans-serif';
      const tw = ctx.measureText(text).width + 12;
      const bx =
        align === "right" ? lx - tw : align === "center" ? lx - tw / 2 : lx;
      const by = ly - 10;
      ctx.fillStyle = dark ? "rgba(22,16,36,0.9)" : "rgba(255,255,255,0.92)";
      ctx.strokeStyle = dark ? "#3b2c5c" : "#cfc4ea";
      ctx.beginPath();
      ctx.roundRect(bx, by, tw, 18, 6);
      ctx.fill();
      ctx.stroke();
      label(text, bx + 6, by + 12.5, ink, 10.5);
      ctx.restore();
    };

    // U-Shaped Frame
    ctx.strokeStyle = metalEdge;
    ctx.lineWidth = 16;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(anvilX - 18, cy + 4);
    ctx.bezierCurveTo(
      anvilX - 30,
      cy + 125,
      sleeveX + 20,
      cy + 125,
      sleeveX + 10,
      cy + 12,
    );
    ctx.stroke();
    ctx.strokeStyle = metalLight;
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(anvilX - 18, cy + 4);
    ctx.bezierCurveTo(
      anvilX - 30,
      cy + 125,
      sleeveX + 20,
      cy + 125,
      sleeveX + 10,
      cy + 12,
    );
    ctx.stroke();
    ctx.lineCap = "butt";

    // Fixed Anvil (Stud)
    ctx.fillStyle = metalLight;
    ctx.strokeStyle = metalEdge;
    ctx.lineWidth = 1.5;
    ctx.fillRect(anvilX - 24, cy - 11, 24, 22);
    ctx.strokeRect(anvilX - 24, cy - 11, 24, 22);

    // Object / Wire between Anvil and Spindle
    const objW = Math.max(3, spindleX - anvilX);
    const objGrad = ctx.createRadialGradient(
      anvilX + objW * 0.4,
      cy - 4,
      2,
      anvilX + objW * 0.5,
      cy,
      Math.max(12, objW * 0.7),
    );
    objGrad.addColorStop(0, "#fde68a");
    objGrad.addColorStop(1, "#d97706");
    ctx.fillStyle = objGrad;
    ctx.strokeStyle = warm;
    ctx.fillRect(anvilX + 1, cy - 14, Math.max(2, objW - 2), 28);
    ctx.strokeRect(anvilX + 1, cy - 14, Math.max(2, objW - 2), 28);

    // Movable Spindle
    ctx.fillStyle = metalDark;
    ctx.fillRect(spindleX, cy - 9, sleeveX - spindleX + 6, 18);
    ctx.strokeRect(spindleX, cy - 9, sleeveX - spindleX + 6, 18);

    // Sleeve (Pitch / Main Scale)
    const slGrad = ctx.createLinearGradient(0, cy - 22, 0, cy + 22);
    slGrad.addColorStop(0, metalLight);
    slGrad.addColorStop(1, metalDark);
    ctx.fillStyle = slGrad;
    ctx.fillRect(sleeveX, cy - 22, sleeveW, 44);
    ctx.strokeRect(sleeveX, cy - 22, sleeveW, 44);

    // Datum line + Pitch scale ticks (0..12 mm)
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(sleeveX + 10, cy);
    ctx.lineTo(sleeveX + sleeveW - 6, cy);
    ctx.stroke();
    for (let mm = 0; mm <= 12; mm++) {
      const px = sleeveX + 14 + mm * sc * 0.9;
      if (px > sleeveX + sleeveW - 6) break;
      ctx.beginPath();
      ctx.moveTo(px, cy);
      ctx.lineTo(px, cy - (mm % 5 === 0 ? 14 : 9));
      ctx.stroke();
      if (mm % 5 === 0) label(`${mm}`, px - 3, cy - 16, ink, 8.5);
    }

    // Rotating Thimble (Circular Scale)
    const thGrad = ctx.createLinearGradient(0, cy - 32, 0, cy + 32);
    thGrad.addColorStop(0, dark ? "#4c426e" : "#e5e0f4");
    thGrad.addColorStop(0.5, dark ? "#2f2748" : "#cbc3e4");
    thGrad.addColorStop(1, dark ? "#1f1933" : "#b3a8d4");
    ctx.fillStyle = thGrad;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(thimbleX, cy - 22);
    ctx.lineTo(thimbleX + 16, cy - 32);
    ctx.lineTo(ratchetX, cy - 32);
    ctx.lineTo(ratchetX, cy + 32);
    ctx.lineTo(thimbleX + 16, cy + 32);
    ctx.lineTo(thimbleX, cy + 22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Circular scale divisions rotating smoothly around datum line
    for (let offset = -4; offset <= 4; offset++) {
      const divVal = (csr + offset * 5 + 100) % 100;
      const dy = cy - offset * 6.5;
      const isDatum = offset === 0;
      ctx.strokeStyle = isDatum ? warm : ink;
      ctx.lineWidth = isDatum ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(thimbleX + 3, dy);
      ctx.lineTo(thimbleX + (isDatum ? 18 : 12), dy);
      ctx.stroke();
      if (offset % 2 === 0) {
        label(`${divVal}`, thimbleX + 20, dy + 3, isDatum ? warm : ink, 8.5);
      }
    }

    // Rotating knurled grip bands on Thimble (scrolling vertically with simTime)
    const knurlPhase = (simTime * 22) % 7;
    ctx.save();
    ctx.beginPath();
    ctx.rect(thimbleX + 42, cy - 30, thimbleW - 44, 60);
    ctx.clip();
    ctx.strokeStyle = dark ? "rgba(233,200,255,0.24)" : "rgba(76,29,149,0.22)";
    ctx.lineWidth = 1.2;
    for (let ky = cy - 35 + knurlPhase; ky <= cy + 35; ky += 7) {
      ctx.beginPath();
      ctx.moveTo(thimbleX + 43, ky);
      ctx.lineTo(ratchetX - 2, ky);
      ctx.stroke();
    }
    ctx.restore();

    // Ratchet knob on right with rotating knurl bands
    ctx.fillStyle = metalDark;
    ctx.strokeStyle = metalEdge;
    ctx.fillRect(ratchetX, cy - 15, 24, 30);
    ctx.strokeRect(ratchetX, cy - 15, 24, 30);
    ctx.save();
    ctx.beginPath();
    ctx.rect(ratchetX + 2, cy - 14, 20, 28);
    ctx.clip();
    ctx.strokeStyle = dark ? "rgba(251,191,36,0.35)" : "rgba(180,83,9,0.35)";
    ctx.lineWidth = 1.1;
    for (let ry = cy - 18 + knurlPhase; ry <= cy + 18; ry += 5.5) {
      ctx.beginPath();
      ctx.moveTo(ratchetX + 3, ry);
      ctx.lineTo(ratchetX + 21, ry);
      ctx.stroke();
    }
    ctx.restore();

    // Smooth curved rotation indicator arrow beside Ratchet
    const rotPulse = 0.55 + 0.35 * Math.sin(simTime * 2.5);
    ctx.save();
    ctx.strokeStyle = dark
      ? `rgba(251,191,36,${rotPulse.toFixed(2)})`
      : `rgba(180,83,9,${rotPulse.toFixed(2)})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(ratchetX + 34, cy, 11, -Math.PI * 0.65, Math.PI * 0.65);
    ctx.stroke();
    const tipX = ratchetX + 34 + 11 * Math.cos(Math.PI * 0.65);
    const tipY = cy + 11 * Math.sin(Math.PI * 0.65);
    dot(tipX, tipY, 2.3, warm);
    ctx.restore();

    // Labeled callouts for Screw Gauge parts
    sgCallout(anvilX - 12, cy - 11, left + 12, cy - 66, "Anvil", "left");
    sgCallout(
      anvilX + objW * 0.5,
      cy - 14,
      anvilX + objW * 0.5,
      cy - 92,
      `Object (${diam.toFixed(2)} mm)`,
      "center",
    );
    sgCallout(spindleX + 12, cy - 9, spindleX + 10, cy - 60, "Spindle", "left");
    sgCallout(
      sleeveX + sleeveW * 0.45,
      cy - 22,
      sleeveX + sleeveW * 0.35,
      cy - 86,
      "Sleeve (Pitch Scale)",
      "center",
    );
    sgCallout(
      thimbleX + thimbleW * 0.5,
      cy - 32,
      thimbleX + 10,
      cy - 62,
      "Thimble (Circular Scale)",
      "left",
    );
    sgCallout(
      ratchetX + 12,
      cy + 15,
      ratchetX - 12,
      cy + 68,
      "Ratchet",
      "left",
    );
    sgCallout(anvilX + 24, cy + 94, anvilX + 54, cy + 126, "U-Frame", "left");

    readout = `PSR = ${psr} mm · CSR = ${csr} (×0.01) · Total = ${obs.toFixed(2)} mm${zero !== 0 ? ` · Corrected = ${diam.toFixed(2)} mm` : ""}`;
  } else if (sim === "units") {
    // units ruler
    const reading = simVal("reading", 125),
      leastCount = Math.max(0.01, simVal("leastCount", 0.5)),
      x0 = left + 18,
      x1 = w - 32,
      y = h * 0.54,
      scale = (x1 - x0) / 280,
      marker = x0 + (Math.min(300, Math.max(20, reading)) - 20) * scale;
    ctx.strokeStyle = axis;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x0, y);
    ctx.lineTo(x1, y);
    ctx.stroke();
    for (let mm = 20; mm <= 300; mm += 5) {
      const x = x0 + (mm - 20) * scale,
        major = mm % 50 === 0;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y - (major ? 26 : mm % 10 === 0 ? 16 : 9));
      ctx.stroke();
      if (major) label(`${mm}`, x - 6, y + 18, ink, 8);
    }
    drawArrow(marker, y - 48, marker, y, warm, `${reading.toFixed(1)} mm`);
    readout = `±${(leastCount / 2).toFixed(2)} mm · ${((leastCount / 2 / Math.max(reading, 1)) * 100).toFixed(2)}%`;
  } else if (sim === "table_hanging") {
    const m1 = Math.max(0.1, simVal("thM1", 5)),
      m2 = Math.max(0.1, simVal("thM2", 3)),
      mu = Math.max(0, simVal("thMu", 0.2)),
      g = 9.8,
      net = m2 * g - mu * m1 * g,
      moves = net > 0,
      a = moves ? net / (m1 + m2) : 0,
      T = m2 * (g - a);
    const tableY = h * 0.44,
      px = w * 0.58;
    ctx.fillStyle = dark ? "#2a2639" : "#e2ddf1";
    ctx.fillRect(left + 12, tableY, px - left - 12, h * 0.4);
    const slide = moves ? ((0.5 * a * (simTime % 2.8) ** 2) % 1) * 75 : 0;
    const bx = left + 48 + slide;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(bx + 36, tableY - 16);
    ctx.lineTo(px, tableY - 16);
    ctx.lineTo(px + 14, tableY + 55 + slide);
    ctx.stroke();
    dot(px, tableY - 6, 12, axis);
    ctx.fillStyle = accent;
    ctx.fillRect(bx, tableY - 32, 36, 32);
    ctx.fillStyle = warm;
    ctx.fillRect(px + 2, tableY + 55 + slide, 26, 26);
    readout = `${moves ? "Moves" : "Static"} · a = ${a.toFixed(2)} m/s² · T = ${T.toFixed(2)} N`;
  } else if (sim === "double_wedge") {
    const m1 = Math.max(0.1, simVal("dwM1", 5)),
      aDeg = simVal("dwAlpha", 30),
      m2 = Math.max(0.1, simVal("dwM2", 3)),
      bDeg = simVal("dwBeta", 45),
      g = 9.8,
      aRad = (aDeg * Math.PI) / 180,
      bRad = (bDeg * Math.PI) / 180,
      f1 = m1 * g * Math.sin(aRad),
      f2 = m2 * g * Math.sin(bRad),
      a = (f1 - f2) / (m1 + m2),
      T = f2 + m2 * a;
    const apexX = w * 0.48,
      apexY = 62,
      hW = base - apexY;
    const lx = apexX - hW / Math.tan(aRad),
      rx = apexX + hW / Math.tan(bRad);

    // Wedge body
    ctx.fillStyle = dark ? "#2a243d" : "#e2ddf1";
    ctx.strokeStyle = dark ? "#4b3e6e" : "#b8add6";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(lx, base);
    ctx.lineTo(apexX, apexY);
    ctx.lineTo(rx, base);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Angle labels on wedge
    label(`α=${aDeg.toFixed(0)}°`, lx + 22, base - 10, ink, 10);
    label(`β=${bDeg.toFixed(0)}°`, rx - 58, base - 10, ink, 10);

    // Block sizes scale visibly with masses m1 and m2
    const sz1 = 20 + Math.min(28, Math.sqrt(m1) * 5.2);
    const sz2 = 20 + Math.min(28, Math.sqrt(m2) * 5.2);
    const shift = Math.sin(simTime * 1.2) * 0.16 * Math.sign(a || 1);
    const fL = 0.48 - shift,
      fR = 0.48 + shift;

    // Slope unit vectors (pointing away from apex along each incline)
    const lenL = Math.hypot(lx - apexX, hW),
      uxL = (lx - apexX) / lenL,
      uyL = hW / lenL;
    const nxL = -uyL,
      nyL = uxL; // outward normal on left slope (pointing up-left)
    const lenR = Math.hypot(rx - apexX, hW),
      uxR = (rx - apexX) / lenR,
      uyR = hW / lenR;
    const nxR = uyR,
      nyR = -uxR; // outward normal on right slope (pointing up-right)

    // Pulley above apex so string clears the wedge edges cleanly
    const pulleyR = 13;
    const pulleyX = apexX,
      pulleyY = apexY - pulleyR + 2;

    // Block center positions resting flush on slopes
    const c1x = apexX + (lx - apexX) * fL + nxL * (sz1 * 0.5);
    const c1y = apexY + hW * fL + nyL * (sz1 * 0.5);
    const c2x = apexX + (rx - apexX) * fR + nxR * (sz2 * 0.5);
    const c2y = apexY + hW * fR + nyR * (sz2 * 0.5);

    // String attachment points (top-center of each block facing pulley)
    const s1x = c1x - uxL * (sz1 * 0.5),
      s1y = c1y - uyL * (sz1 * 0.5);
    const s2x = c2x - uxR * (sz2 * 0.5),
      s2y = c2y - uyR * (sz2 * 0.5);

    // Pulley tangent points along normals
    const p1x = pulleyX + nxL * pulleyR,
      p1y = pulleyY + nyL * pulleyR;
    const p2x = pulleyX + nxR * pulleyR,
      p2y = pulleyY + nyR * pulleyR;

    // Taut string connecting Block 1 -> Pulley -> Block 2
    ctx.save();
    ctx.strokeStyle = dark ? "#e9c8ff" : "#4c1d95";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(s1x, s1y);
    ctx.lineTo(p1x, p1y);
    ctx.arc(
      pulleyX,
      pulleyY,
      pulleyR,
      Math.atan2(p1y - pulleyY, p1x - pulleyX),
      Math.atan2(p2y - pulleyY, p2x - pulleyX),
      false,
    );
    ctx.lineTo(s2x, s2y);
    ctx.stroke();
    ctx.restore();

    // Draw Pulley wheel
    ctx.fillStyle = dark ? "#3e3759" : "#cfc8e4";
    ctx.strokeStyle = axis;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(pulleyX, pulleyY, pulleyR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    dot(pulleyX, pulleyY, 4, warm);

    // Helper to draw rotated mass block on slope
    const drawSlopeBlock = (cx, cy, sz, angle, fill, text) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.fillStyle = fill;
      ctx.strokeStyle = dark ? "#fbf4ff" : "#160f29";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(-sz / 2, -sz / 2, sz, sz, 4);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
      label(text, cx - 22, cy - sz * 0.65 - 6, ink, 10.5);
    };

    drawSlopeBlock(c1x, c1y, sz1, -aRad, accent, `m₁=${m1.toFixed(1)}kg`);
    drawSlopeBlock(c2x, c2y, sz2, bRad, warm, `m₂=${m2.toFixed(1)}kg`);
    readout = `a = ${Math.abs(a).toFixed(2)} m/s² (${a >= 0 ? "left" : "right"}) · T = ${T.toFixed(2)} N`;
  } else if (sim === "boat_plank") {
    const m1 = Math.max(1, simVal("bpM1", 60)),
      m2 = Math.max(1, simVal("bpM2", 180)),
      L = Math.max(0.5, simVal("bpL", 4)),
      dxBoat = (m1 * L) / (m1 + m2),
      frac = 0.5 - 0.5 * Math.cos(simTime * 1.4),
      waterY = h * 0.62,
      sc = 28,
      boatX = w * 0.35 - frac * dxBoat * sc,
      boatW = L * sc;
    ctx.fillStyle = dark ? "#1c2c42" : "#dcecfb";
    ctx.fillRect(left, waterY, w - left - 24, base - waterY + 12);
    ctx.fillStyle = accent;
    ctx.fillRect(boatX, waterY - 14, boatW, 18);
    dot(boatX + 8 + frac * (boatW - 16), waterY - 26, 9, warm);
    readout = `Δx_boat = ${dxBoat.toFixed(3)} m (opposite to person)`;
  } else if (sim === "conical_pendulum") {
    const L = Math.max(0.2, simVal("cpL", 1.5)),
      theta = simVal("cpTheta", 35),
      m = Math.max(0.1, simVal("cpM", 1)),
      g = 9.8,
      rad = (theta * Math.PI) / 180,
      omega = Math.sqrt(g / (L * Math.cos(rad))),
      T_period = (2 * Math.PI) / omega,
      Tension = (m * g) / Math.cos(rad),
      cx = w * 0.48,
      topY = 42,
      lenPx = Math.min(h * 0.48, 165),
      rPx = lenPx * Math.sin(rad),
      yPx = topY + lenPx * Math.cos(rad),
      ang = simTime * omega;
    ctx.strokeStyle = axis;
    ctx.beginPath();
    ctx.ellipse(cx, yPx, rPx, rPx * 0.3, 0, 0, Math.PI * 2);
    ctx.stroke();
    const bx = cx + rPx * Math.cos(ang),
      by = yPx + rPx * 0.3 * Math.sin(ang);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, topY);
    ctx.lineTo(bx, by);
    ctx.stroke();
    dot(bx, by, 9, warm);
    readout = `ω = ${omega.toFixed(2)} rad/s · T = ${T_period.toFixed(2)} s · Tension = ${Tension.toFixed(1)} N`;
  } else if (sim === "rotating_liquid") {
    const omega = Math.max(0, simVal("rlOmega", 8)),
      R = Math.max(0.05, simVal("rlR", 0.25)),
      g = Math.max(1, simVal("rlG", 9.8)),
      yMax = (omega * omega * R * R) / (2 * g),
      cx = w * 0.48,
      boxW = 190,
      boxTop = 52,
      boxH = base - boxTop,
      midY = boxTop + boxH * 0.55;
    ctx.strokeStyle = axis;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(cx - boxW / 2, boxTop, boxW, boxH);
    ctx.fillStyle = dark ? "#223750" : "#d9ecfb";
    ctx.beginPath();
    ctx.moveTo(cx - boxW / 2 + 2, boxTop + boxH - 2);
    for (let i = 0; i <= 40; i++) {
      const f = i / 40,
        xNorm = f * 2 - 1;
      const py = midY + Math.min(48, yMax * 180) * (0.35 - xNorm * xNorm);
      ctx.lineTo(cx - boxW / 2 + 2 + f * (boxW - 4), Math.max(boxTop + 4, py));
    }
    ctx.lineTo(cx + boxW / 2 - 2, boxTop + boxH - 2);
    ctx.closePath();
    ctx.fill();
    readout = `Δh_parabola = ${(yMax * 100).toFixed(2)} cm`;
  } else if (sim === "phase_change") {
    const Q = Math.max(0, simVal("pcHeat", 500)),
      m = Math.max(0.1, simVal("pcMass", 1)),
      q1 = m * 2.1 * 20,
      q2 = q1 + m * 334,
      q3 = q2 + m * 4.18 * 100,
      q4 = q3 + m * 2260;
    let T = -20,
      state = "Ice";
    if (Q <= q1) {
      T = -20 + Q / (m * 2.1);
      state = "Solid Ice";
    } else if (Q <= q2) {
      T = 0;
      state = "Melting (Ice + Water)";
    } else if (Q <= q3) {
      T = (Q - q2) / (m * 4.18);
      state = "Liquid Water";
    } else if (Q <= q4) {
      T = 100;
      state = "Boiling (Water + Steam)";
    } else {
      T = 100 + (Q - q4) / (m * 2.0);
      state = "Steam";
    }
    const x0 = left + 26,
      xEnd = w - 28,
      yBot = base - 16,
      yTop = 44;
    const mapX = (qv) => x0 + Math.min(1, qv / (q4 * 1.1)) * (xEnd - x0);
    const mapY = (tv) => yBot - ((tv + 20) / 160) * (yBot - yTop);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(mapX(0), mapY(-20));
    ctx.lineTo(mapX(q1), mapY(0));
    ctx.lineTo(mapX(q2), mapY(0));
    ctx.lineTo(mapX(q3), mapY(100));
    ctx.lineTo(mapX(q4), mapY(100));
    ctx.lineTo(mapX(q4 * 1.1), mapY(120));
    ctx.stroke();
    dot(mapX(Q), Math.max(yTop, mapY(T)), 8, warm);
    readout = `T = ${T.toFixed(1)} °C · ${state}`;
  } else {
    // carnot_engine
    const TH = Math.max(200, simVal("ceTH", 600)),
      TC = Math.max(50, Math.min(TH - 10, simVal("ceTC", 300))),
      QH = Math.max(50, simVal("ceQH", 1000)),
      eta = 1 - TC / TH,
      W = eta * QH,
      QC = QH - W;
    const cx = w * 0.45,
      cy = h * 0.5;
    ctx.fillStyle = rose;
    ctx.fillRect(cx - 70, 32, 140, 34);
    label(`Hot Source ${TH} K`, cx - 44, 54, "#fff");
    dot(cx, cy, 26, warm);
    label("Engine", cx - 18, cy + 4, "#14121d", 10);
    ctx.fillStyle = teal;
    ctx.fillRect(cx - 70, base - 24, 140, 34);
    label(`Cold Sink ${TC} K`, cx - 40, base - 2, "#fff");
    drawArrow(cx, 66, cx, cy - 26, rose, `Q_H=${QH}J`);
    drawArrow(cx + 26, cy, cx + 115, cy, warm, `W=${W.toFixed(0)}J`);
    drawArrow(cx, cy + 26, cx, base - 24, teal, `Q_C=${QC.toFixed(0)}J`);
    readout = `η = ${(eta * 100).toFixed(1)}% · W = ${W.toFixed(1)} J`;
  }

  $("#simReadout").textContent = readout;
}

// Navigation & Toolbar event listeners
$("#simBackToChapters")?.addEventListener("click", () =>
  setSimStep("chapters"),
);
$("#simStageBackChapters")?.addEventListener("click", () =>
  setSimStep("chapters"),
);
$("#simStageBackList")?.addEventListener("click", () => setSimStep("list"));

$("#simPlayBtn")?.addEventListener("click", () => {
  simPlaying = !simPlaying;
  $("#simPlayBtn").textContent = simPlaying ? "Pause" : "Play";
  $("#simPlayBtn").classList.toggle("is-primary", simPlaying);
});
$("#simResetBtn")?.addEventListener("click", () => {
  simTime = 0;
  simPlaying = true;
  if ($("#simPlayBtn")) {
    $("#simPlayBtn").textContent = "Pause";
    $("#simPlayBtn").classList.add("is-primary");
  }
  const cfg = simConfig[sim];
  if (cfg) {
    cfg.controls.forEach(([, id, defVal]) => {
      simValues[id] = defVal;
    });
    makeControls();
  } else {
    drawSimulation();
  }
});
$$("#simSpeedGroup [data-speed]").forEach((btn) =>
  btn.addEventListener("click", () => {
    simSpeed = Number(btn.dataset.speed) || 1;
    $$("#simSpeedGroup [data-speed]").forEach((b) =>
      b.classList.toggle("is-active", b === btn),
    );
  }),
);
$("#simVectorsBtn")?.addEventListener("click", () => {
  simShowVectors = !simShowVectors;
  $("#simVectorsBtn").classList.toggle("is-active", simShowVectors);
  drawSimulation();
});

renderChapterTabs();
renderSimTabs();
makeControls();
new ResizeObserver(resizeCanvas).observe(canvas);
window.addEventListener("resize", resizeCanvas);

const simTweenTargets = {};
function smoothSetSimValue(id, target) {
  simTweenTargets[id] = {
    start: simVal(id, target),
    target,
    t0: performance.now(),
    dur: 280,
  };
}

function simTick(now) {
  if (!simLastNow) simLastNow = now;
  const dt = Math.min(0.05, (now - simLastNow) * 0.001);
  simLastNow = now;
  let tweenActive = false;
  for (const [id, tw] of Object.entries(simTweenTargets)) {
    const p = Math.min(1, (now - tw.t0) / tw.dur);
    const ease = 1 - Math.pow(1 - p, 3);
    simValues[id] = tw.start + (tw.target - tw.start) * ease;
    tweenActive = true;
    if (p >= 1) {
      simValues[id] = tw.target;
      delete simTweenTargets[id];
    }
  }
  if ($("#simulationsPage").classList.contains("active")) {
    if (simPlaying) {
      simTime += dt * simSpeed;
      drawSimulation();
    } else if (tweenActive) {
      drawSimulation();
    }
  }
  requestAnimationFrame(simTick);
}
requestAnimationFrame(simTick);

// ============================================================================
// HOME QUICK CARDS (Continue, Try an Example, Curated Important Formula)
// ============================================================================

const curatedImportantFormulas = [
  { formula: "v² = u² + 2as", chapterIndex: 1 },
  { formula: "s = ut + ½at²", chapterIndex: 1 },
  { formula: "R = u² sin(2θ) / g", chapterIndex: 2 },
  { formula: "H = u² sin²θ / (2g)", chapterIndex: 2 },
  { formula: "F = ma · f_max = μN", chapterIndex: 3 },
  { formula: "W = F · s cosθ", chapterIndex: 4 },
  { formula: "K = ½mv² = p² / (2m)", chapterIndex: 4 },
  { formula: "x_cm = Σmᵢxᵢ / Σmᵢ", chapterIndex: 5 },
  { formula: "τ = Iα · L = Iω", chapterIndex: 6 },
  { formula: "g_h = g (R / (R + h))²", chapterIndex: 7 },
  { formula: "v_e = √(2GM / R)", chapterIndex: 7 },
  { formula: "Y = (F / A) / (ΔL / L)", chapterIndex: 8 },
  { formula: "P + ½ρv² + ρgh = const", chapterIndex: 9 },
  { formula: "ΔQ = ΔU + ΔW", chapterIndex: 11 },
  { formula: "PV = nRT · v_rms = √(3RT/M)", chapterIndex: 12 },
  { formula: "T = 2π √(l / g)", chapterIndex: 13 },
];

function updateContinueCard() {
  const idx = Math.max(
    0,
    Math.min(
      chapters.length - 1,
      Number(localStorage.getItem("ykLastChapterIndex") || 5),
    ),
  );
  if ($("#continueTitle")) $("#continueTitle").textContent = chapters[idx];
  if ($("#continueSub")) {
    $("#continueSub").textContent = `Chapter ${idx + 1} · Class 11`;
  }
  $("#continueCard")?.setAttribute("data-chapter-index", String(idx));
}

updateContinueCard();

$("#continueCard")?.addEventListener("click", () => {
  const idx = Number(
    $("#continueCard").getAttribute("data-chapter-index") || 5,
  );
  showPage("class11");
  selectChapter(idx, "formula");
});

const curatedExamples = [
  {
    title: "Projectile Motion · Range",
    sub: "u = 20 m/s at 30°, find range",
    question:
      "A projectile is launched with initial speed u = 20 m/s at an angle of 30 degree above the horizontal. Find the horizontal range (g = 10 m/s²).",
  },
  {
    title: "Projectile · Max Height",
    sub: "u = 40 m/s at 60°, find H_max",
    question:
      "A ball is projected with speed u = 40 m/s at 60 degree with the horizontal. Find the maximum height reached (g = 10 m/s²).",
  },
  {
    title: "Gravitation · Altitude g",
    sub: "Height h = 3200 km, find g_h",
    question:
      "Find the acceleration due to gravity at a height h = 3200 km above Earth's surface (R = 6400 km, g = 9.8 m/s²).",
  },
  {
    title: "Gravitation · Escape Speed",
    sub: "R = 6400 km, g = 9.8 m/s², find v_e",
    question:
      "Calculate the escape velocity from the surface of Earth given radius R = 6400 km and g = 9.8 m/s².",
  },
  {
    title: "Laws of Motion · Block",
    sub: "25 N force on 5 kg block, find a",
    question:
      "A constant horizontal force of 25 N acts on a 5 kg block initially at rest on a smooth surface. Find its acceleration.",
  },
  {
    title: "Laws of Motion · Friction",
    sub: "m = 10 kg, μ = 0.4, find f_max",
    question:
      "A block of mass 10 kg rests on a rough horizontal floor with coefficient of static friction μ = 0.4. Find the maximum static friction force (g = 9.8 m/s²).",
  },
  {
    title: "Work, Energy & Power · KE",
    sub: "m = 4 kg at v = 6 m/s, find KE",
    question:
      "A block of mass 4 kg moves with velocity 6 m/s. Find its kinetic energy.",
  },
  {
    title: "Work, Energy & Power · Spring",
    sub: "k = 200 N/m, x = 0.1 m, find U",
    question:
      "A spring of spring constant k = 200 N/m is compressed by x = 0.1 m. Find the elastic potential energy stored.",
  },
  {
    title: "Motion in a Straight Line",
    sub: "u = 10 m/s, a = 2 m/s², t = 5 s",
    question:
      "A car starts with initial velocity u = 10 m/s and accelerates uniformly at 2 m/s² for 5 s. Find the displacement covered.",
  },
  {
    title: "Kinematics · Stopping Distance",
    sub: "u = 20 m/s, a = -4 m/s², find s",
    question:
      "A train moving at u = 20 m/s decelerates uniformly at a = -4 m/s² until it comes to rest. Find the stopping distance.",
  },
  {
    title: "Centre of Mass · Two Masses",
    sub: "m₁ = 2 kg at 0, m₂ = 4 kg at 6 m",
    question:
      "Two particles of masses 2 kg and 4 kg are placed at x₁ = 0 m and x₂ = 6 m. Find the position of their centre of mass.",
  },
  {
    title: "Rotational Motion · Torque",
    sub: "I = 2 kg·m², α = 3 rad/s², find τ",
    question:
      "A flywheel of moment of inertia I = 2 kg·m² has an angular acceleration α = 3 rad/s². Find the net torque acting on it.",
  },
  {
    title: "Rotational · Kinetic Energy",
    sub: "I = 4 kg·m², ω = 5 rad/s, find K_rot",
    question:
      "A rigid body of moment of inertia I = 4 kg·m² rotates at angular speed ω = 5 rad/s. Find its rotational kinetic energy.",
  },
  {
    title: "Properties of Solids · Stress",
    sub: "F = 1000 N on A = 0.002 m², find σ",
    question:
      "A tensile force of 1000 N acts uniformly on a wire of cross-sectional area 0.002 m². Find the tensile stress.",
  },
  {
    title: "Fluids · Gauge Pressure",
    sub: "Water ρ = 1000 kg/m³, h = 5 m",
    question:
      "Find the gauge pressure at a depth of 5 m below the free surface of water (ρ = 1000 kg/m³, g = 9.8 m/s²).",
  },
  {
    title: "Thermal Properties · Expansion",
    sub: "L₀ = 2 m, α = 1.2e-5 /K, ΔT = 50 K",
    question:
      "A metal rod of length L₀ = 2 m and linear expansion coefficient α = 0.000012 /K is heated by ΔT = 50 K. Find the increase in length ΔL.",
  },
  {
    title: "Thermodynamics · First Law",
    sub: "ΔQ = 500 J, ΔW = 200 J, find ΔU",
    question:
      "A thermodynamic system absorbs heat ΔQ = 500 J and performs work ΔW = 200 J. Find the change in internal energy ΔU.",
  },
  {
    title: "KTG · RMS Speed",
    sub: "T = 300 K, M = 0.032 kg/mol, find v_rms",
    question:
      "Find the rms speed of oxygen molecules (M = 0.032 kg/mol) at temperature T = 300 K (R = 8.314 J/(mol·K)).",
  },
  {
    title: "Oscillations · Pendulum",
    sub: "Length l = 1 m, find time period",
    question:
      "Find the time period of a simple pendulum of length 1 m (g = 9.8 m/s²).",
  },
  {
    title: "Waves · Speed on String",
    sub: "T = 100 N, μ = 0.01 kg/m, find v",
    question:
      "A stretched string under tension T = 100 N has linear mass density μ = 0.01 kg/m. Find the speed of a transverse wave on it.",
  },
];

let exampleBag = [];
let currentExample = null;
function nextExampleFromBag() {
  if (!exampleBag.length) {
    exampleBag = curatedExamples.map((_, i) => i);
    for (let i = exampleBag.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [exampleBag[i], exampleBag[j]] = [exampleBag[j], exampleBag[i]];
    }
    if (
      currentExample &&
      exampleBag[exampleBag.length - 1] ===
        curatedExamples.indexOf(currentExample)
    ) {
      [exampleBag[0], exampleBag[exampleBag.length - 1]] = [
        exampleBag[exampleBag.length - 1],
        exampleBag[0],
      ];
    }
  }
  currentExample = curatedExamples[exampleBag.pop()];
  return currentExample;
}
function renderExampleCard() {
  const ex = currentExample || nextExampleFromBag();
  if (!ex) return;
  if ($("#exampleTitle")) $("#exampleTitle").textContent = ex.title;
  if ($("#exampleSub")) $("#exampleSub").textContent = ex.sub;
}
renderExampleCard();

$("#exampleCard")?.addEventListener("click", () => {
  const input = $("#questionInput");
  if (!input) return;
  const ex = currentExample || nextExampleFromBag();
  input.value = ex.question;
  input.focus();
  $("#solveCard")?.scrollIntoView({ behavior: "smooth", block: "center" });
  nextExampleFromBag();
  renderExampleCard();
});

(() => {
  const pick =
    curatedImportantFormulas[
      Math.floor(Math.random() * curatedImportantFormulas.length)
    ];
  if (!pick) return;
  if ($("#importantFormulaText")) {
    $("#importantFormulaText").textContent = pick.formula;
  }
  if ($("#importantFormulaChapter")) {
    $("#importantFormulaChapter").textContent =
      `${chapters[pick.chapterIndex]} · Open Sheet →`;
  }
  $("#importantFormulaCard")?.addEventListener("click", () => {
    showPage("class11");
    selectChapter(pick.chapterIndex, "formula");
  });
})();

// ============================================================================
// FIRST-VISIT INTRO SCREEN (Preserved WebGL Space Shader + Word-by-Word Reveal)
// ============================================================================

function initIntroScreen() {
  const overlay = $("#introOverlay");
  if (!overlay) return;
  if (sessionStorage.getItem("ykIntroSeen") === "1") {
    overlay.hidden = true;
    return;
  }
  overlay.hidden = false;

  const splitWords = (el, startDelayMs, stepMs) => {
    if (!el) return;
    const words = el.textContent.trim().split(/\s+/);
    el.replaceChildren();
    words.forEach((word, i) => {
      const span = document.createElement("span");
      span.className = "intro-word";
      span.style.animationDelay = `${startDelayMs + i * stepMs}ms`;
      span.textContent = word;
      el.append(span);
      if (i < words.length - 1) el.append(document.createTextNode(" "));
    });
  };
  splitWords($("#introLine1"), 180, 220);
  splitWords($("#introLine2"), 1050, 220);

  let rafId = 0;
  let glAlive = true;

  const dismissIntro = () => {
    sessionStorage.setItem("ykIntroSeen", "1");
    glAlive = false;
    if (rafId) cancelAnimationFrame(rafId);
    overlay.classList.add("is-leaving");
    window.setTimeout(() => {
      overlay.hidden = true;
    }, 560);
  };

  $("#introSkipBtn")?.addEventListener("click", dismissIntro);
  $("#introEnterBtn")?.addEventListener("click", dismissIntro);

  const isMobilePerf =
    Boolean(window.matchMedia?.("(pointer: coarse)").matches) ||
    Math.min(window.innerWidth || 9999, window.innerHeight || 9999) < 768;
  const introCanvas = $("#introCanvas");
  const gl =
    introCanvas?.getContext("webgl", {
      alpha: false,
      antialias: !isMobilePerf,
      powerPreference: isMobilePerf ? "low-power" : "default",
    }) ||
    introCanvas?.getContext("experimental-webgl");
  if (!gl || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const vertSrc = `
    attribute vec2 a_pos;
    void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
  `;
  const fragSrc = `
    precision ${isMobilePerf ? "mediump" : "highp"} float;
    uniform sampler2D u_tex;
    uniform vec2 u_res;
    uniform vec2 u_imgRes;
    uniform float u_time;
    const float TWO_PI = 6.28318530718;

    float hash2(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    vec4 cubicWeight(float x) {
      float x2 = x * x, x3 = x2 * x;
      return vec4(
        -0.5 * x3 + x2 - 0.5 * x,
        1.5 * x3 - 2.5 * x2 + 1.0,
        -1.5 * x3 + 2.0 * x2 + 0.5 * x,
        0.5 * x3 - 0.5 * x2
      );
    }

    vec3 sampleBicubic(vec2 uv) {
      vec2 texSize = max(u_imgRes, vec2(1.0));
      vec2 texCoord = uv * texSize - 0.5;
      vec2 f = fract(texCoord);
      vec2 base = floor(texCoord);
      vec4 wx = cubicWeight(f.x);
      vec4 wy = cubicWeight(f.y);
      vec3 col = vec3(0.0);
      for (int j = -1; j <= 2; j++) {
        float yw = j == -1 ? wy.x : (j == 0 ? wy.y : (j == 1 ? wy.z : wy.w));
        vec3 row = vec3(0.0);
        for (int i = -1; i <= 2; i++) {
          float xw = i == -1 ? wx.x : (i == 0 ? wx.y : (i == 1 ? wx.z : wx.w));
          vec2 coord = clamp((base + vec2(float(i), float(j)) + 0.5) / texSize, 0.001, 0.999);
          row += texture2D(u_tex, coord).rgb * xw;
        }
        col += row * yw;
      }
      return clamp(col, 0.0, 1.0);
    }

    vec3 sampleSharp(vec2 uv) {
      ${
        isMobilePerf
          ? `return texture2D(u_tex, clamp(uv, 0.001, 0.999)).rgb;`
          : `vec2 px = 0.75 / max(u_imgRes, vec2(1.0));
      vec3 c = sampleBicubic(uv);
      vec3 blur = (
        sampleBicubic(uv + vec2(0.0, px.y)) +
        sampleBicubic(uv - vec2(0.0, px.y)) +
        sampleBicubic(uv + vec2(px.x, 0.0)) +
        sampleBicubic(uv - vec2(px.x, 0.0))
      ) * 0.25;
      return clamp(c + (c - blur) * 0.75, 0.0, 1.25);`
      }
    }

    vec2 rotateRing(vec2 uv, vec2 center, float phase, float aspect) {
      vec2 d = uv - center;
      vec2 ep = vec2(d.x * aspect, d.y);
      float r = length(ep);
      float mask = smoothstep(0.115, 0.165, r) * smoothstep(0.32, 0.23, r);
      float ang = 0.26 * phase * mask;
      float c = cos(ang), s = sin(ang);
      vec2 rot = mat2(c, -s, s, c) * ep;
      rot.x /= aspect;
      return center + rot;
    }

    void main() {
      vec2 screenUv = gl_FragCoord.xy / u_res;
      float screenAspect = u_res.x / max(u_res.y, 1.0);
      float imgAspect = u_imgRes.x / max(u_imgRes.y, 1.0);
      vec2 uv = screenUv;
      if (screenAspect > imgAspect) {
        float scale = imgAspect / screenAspect;
        uv.y = (uv.y - 0.5) * scale + 0.5;
      } else {
        float scale = screenAspect / imgAspect;
        uv.x = (uv.x - 0.5) * scale + 0.5;
      }

      float loopT = fract(u_time / 12.0);
      float loopAng = TWO_PI * loopT;
      vec2 bhCore = vec2(0.685, 0.485);

      float zoomAmount = 0.015 * (0.5 - 0.5 * cos(loopAng));
      uv = (uv - bhCore) * (1.0 - zoomAmount) + bhCore;

      vec2 astroPos = vec2(0.59, 0.70);
      float astroMask = smoothstep(0.11, 0.03, length((uv - astroPos) * vec2(imgAspect, 1.0)));
      uv -= vec2(sin(loopAng) * 0.004, cos(loopAng) * 0.007) * astroMask;

      vec2 ast1 = vec2(0.87, 0.84);
      float m1 = smoothstep(0.24, 0.07, length((uv - ast1) * vec2(imgAspect, 1.0)));
      uv -= vec2(sin(loopAng) * 0.006, cos(loopAng) * 0.005) * m1;

      vec2 ast2 = vec2(0.76, 0.09);
      float m2 = smoothstep(0.22, 0.06, length((uv - ast2) * vec2(imgAspect, 1.0)));
      uv -= vec2(-cos(loopAng) * 0.005, sin(loopAng) * 0.006) * m2;

      vec2 ast3 = vec2(0.92, 0.58);
      float m3 = smoothstep(0.15, 0.04, length((uv - ast3) * vec2(imgAspect, 1.0)));
      uv -= vec2(sin(loopAng) * 0.004, -cos(loopAng) * 0.005) * m3;

      vec2 moonPos = vec2(0.325, 0.315);
      float moonDist = length((uv - moonPos) * vec2(imgAspect, 1.0));
      float moonMask = smoothstep(0.11, 0.05, moonDist);
      uv -= vec2(sin(loopAng) * 0.0035, cos(loopAng) * 0.0045) * moonMask;

      float bigPlanetMask = smoothstep(0.44, 0.20, uv.x);
      uv -= vec2(sin(loopAng) * 0.0018, cos(loopAng) * 0.0022) * bigPlanetMask;

      float ringCycle = fract(loopT * 3.0);
      float p0 = ringCycle;
      float p1 = fract(ringCycle + 0.5);
      float blend = abs(p0 * 2.0 - 1.0);
      vec2 uv0 = clamp(rotateRing(uv, bhCore, p0 - 0.5, imgAspect), 0.002, 0.998);
      vec2 uv1 = clamp(rotateRing(uv, bhCore, p1 - 0.5, imgAspect), 0.002, 0.998);
      vec3 col = mix(sampleSharp(uv0), sampleSharp(uv1), blend);

      float redVein = max(0.0, col.r - max(col.g, col.b) * 1.15) * bigPlanetMask;
      float veinPulse = 0.5 + 0.5 * sin(loopAng * 2.0 + uv.y * 10.0 - uv.x * 6.0);
      col += vec3(1.0, 0.32, 0.12) * redVein * 0.55 * veinPulse;

      float rimZone = smoothstep(0.18, 0.34, uv.x) * smoothstep(0.45, 0.35, uv.x);
      float blueRim = max(0.0, col.b - col.r * 0.7) * rimZone;
      col += vec3(0.45, 0.78, 1.0) * blueRim * 0.28 * (0.5 + 0.5 * cos(loopAng + uv.y * 4.0));

      float moonRim = smoothstep(0.095, 0.065, moonDist) * smoothstep(0.03, 0.08, moonDist);
      col += vec3(0.65, 0.76, 1.0) * moonRim * 0.08 * (0.5 + 0.5 * sin(loopAng));

      float bhDist = length((uv - bhCore) * vec2(imgAspect, 1.0));
      float ringGlow = exp(-pow((bhDist - 0.21) / 0.05, 2.0));
      col += vec3(1.0, 0.76, 0.42) * ringGlow * 0.10 * (0.5 + 0.5 * sin(loopAng * 2.0));

      vec2 starGrid = screenUv * vec2(screenAspect, 1.0) * 68.0;
      vec2 sg = floor(starGrid);
      float sr = hash2(sg);
      if (sr > 0.985) {
        float sd = length(fract(starGrid) - 0.5);
        float harm = floor(1.0 + fract(sr * 17.0) * 3.0);
        float tw = 0.55 + 0.45 * sin(loopAng * harm + sr * TWO_PI);
        float pinpoint = exp(-sd * 16.0) * smoothstep(0.32, 0.02, sd);
        float skyMask = smoothstep(0.16, 0.28, bhDist) * smoothstep(0.28, 0.52, uv.x);
        col += vec3(0.95, 0.97, 1.0) * pinpoint * tw * skyMask * 0.85;
      }

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
  };
  const vs = compile(gl.VERTEX_SHADER, vertSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) return;
  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW,
  );
  const posLoc = gl.getAttribLocation(prog, "a_pos");
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, "u_res");
  const uImgRes = gl.getUniformLocation(prog, "u_imgRes");
  const uTime = gl.getUniformLocation(prog, "u_time");

  const img = new Image();
  img.onload = () => {
    if (!glAlive) return;
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.uniform2f(uImgRes, img.naturalWidth, img.naturalHeight);

    const resize = () => {
      const dpr = isMobilePerf ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      introCanvas.width = Math.max(1, Math.floor(window.innerWidth * dpr));
      introCanvas.height = Math.max(1, Math.floor(window.innerHeight * dpr));
      gl.viewport(0, 0, introCanvas.width, introCanvas.height);
      gl.uniform2f(uRes, introCanvas.width, introCanvas.height);
    };
    resize();
    window.addEventListener("resize", resize);

    const t0 = performance.now();
    let lastDraw = 0;
    const minFrameMs = isMobilePerf ? 32 : 0;
    const tick = (now) => {
      if (!glAlive) {
        window.removeEventListener("resize", resize);
        return;
      }
      if (minFrameMs && lastDraw && now - lastDraw < minFrameMs) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      lastDraw = now;
      gl.uniform1f(uTime, (now - t0) * 0.001);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      introCanvas.classList.add("is-ready");
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  };
  img.src = "assets/intro-space.jpg";
}

initIntroScreen();
