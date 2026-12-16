// ============================================================================
// AJH StrokeSim v5 — Visual, Interactive, Case-Based Clinical Simulator
// ============================================================================

(function () {
  const DATA = window.AJH_DATA;
  const SCENARIOS = window.AJH_SCENARIOS;

  const CASE_IMAGES = {
    "case-tnk-classic": "./images/case-1.jpg",
    "case-lvo-doac": "./images/case-2.jpg",
    "case-ich": "./images/case-3.jpg",
    "case-wakeup-lvo": "./images/case-4.jpg",
    "case-mimic-nondisabling": "./images/case-5.jpg",
    "case-post-tnk-bleed": "./images/case-6.jpg"
  };

  const STORAGE_KEY = "ajh_strokesim_progress_v1";
  let progress = loadProgress();

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : { completedCases: {} };
    } catch {
      return { completedCases: {} };
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {}
    updateGlobalProgressUI();
  }

  function updateGlobalProgressUI() {
    const total = SCENARIOS.codeStrokeCases.length;
    const done = Object.keys(progress.completedCases || {}).length;
    const pct = Math.round((done / total) * 100);
    document.getElementById("globalProgressText").textContent = `${done} / ${total} Mastered`;
    const fill = document.getElementById("heroMasteryFill");
    const label = document.getElementById("heroMasteryLabel");
    if (fill) fill.style.width = `${pct}%`;
    if (label) label.textContent = `${done} of ${total} cases mastered`;
  }

  // Hotlines toggle
  const btnHotlines = document.getElementById("btnToggleHotlines");
  const hotlineDrawer = document.getElementById("hotlineDrawer");
  btnHotlines.addEventListener("click", () => {
    const isHidden = hotlineDrawer.classList.toggle("hidden");
    btnHotlines.setAttribute("aria-expanded", String(!isHidden));
  });

  // Main Tabs
  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      document.querySelectorAll(".nav-tab").forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-selected", b === btn ? "true" : "false");
      });
      document.querySelectorAll(".tab-panel").forEach((p) => {
        p.classList.toggle("active", p.id === `tab-${tab}`);
      });
    });
  });

  // --------------------------------------------------------------------------
  // MODULE 1: VISUAL CASE-BASED CODE STROKE SIMULATIONS
  // --------------------------------------------------------------------------
  let activeCase = null;
  let activeStepIdx = 0;
  let elapsedMin = 0;
  let stepScore = 0;
  let stepAnswered = false;

  const caseGrid = document.getElementById("caseGrid");
  const simHub = document.getElementById("sim-hub");
  const simRunner = document.getElementById("sim-runner");
  const simStage = document.getElementById("simStage");
  const simClockDisplay = document.getElementById("simClockDisplay");
  const simMilestones = document.getElementById("simMilestones");
  const simStepper = document.getElementById("simStepper");
  const simChartDrawer = document.getElementById("simChartDrawer");
  const btnToggleChart = document.getElementById("btnToggleChart");

  btnToggleChart.addEventListener("click", () => {
    const isHidden = simChartDrawer.classList.toggle("hidden");
    btnToggleChart.setAttribute("aria-expanded", String(!isHidden));
  });

  document.getElementById("btnRandomCase").addEventListener("click", () => {
    const cases = SCENARIOS.codeStrokeCases;
    const unmastered = cases.filter((c) => !progress.completedCases[c.id]);
    const pool = unmastered.length ? unmastered : cases;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    startCase(pick.id);
  });

  function renderCaseGrid() {
    caseGrid.innerHTML = "";
    SCENARIOS.codeStrokeCases.forEach((c) => {
      const isDone = !!progress.completedCases[c.id];
      const badgeClass =
        c.difficulty === "Core" ? "badge-core" :
        c.difficulty === "Intermediate" ? "badge-intermediate" :
        c.difficulty === "Tricky" ? "badge-tricky" : "badge-high";
      const imgSrc = CASE_IMAGES[c.id] || "";

      const card = document.createElement("div");
      card.className = `case-card${isDone ? " completed" : ""}`;
      card.innerHTML = `
        <div class="case-thumb-wrap">
          <img class="case-thumb" src="${imgSrc}" alt="${c.blindTitle} clinical scene" loading="lazy" />
          <div class="case-thumb-overlay">
            <span class="badge ${badgeClass}">${c.difficulty}</span>
            ${isDone ? `<span class="badge badge-done">✓ ${progress.completedCases[c.id].score}%</span>` : ""}
          </div>
        </div>
        <div class="case-body">
          <div>
            <h3 style="margin:0 0 6px;">${c.blindTitle}</h3>
            <div class="case-meta-row">
              <span class="meta-pill">${c.blindMeta}</span>
              <span class="meta-pill">${c.steps.length} steps</span>
            </div>
          </div>
          <button class="btn btn-primary" style="width:100%;">
            ${isDone ? "Replay Case" : "Start Simulation"} →
          </button>
        </div>
      `;
      card.addEventListener("click", () => startCase(c.id));
      caseGrid.appendChild(card);
    });
  }

  document.getElementById("btnBackToCases").addEventListener("click", () => {
    simRunner.classList.add("hidden");
    simHub.classList.remove("hidden");
    renderCaseGrid();
  });

  function startCase(caseId) {
    activeCase = SCENARIOS.codeStrokeCases.find((c) => c.id === caseId);
    if (!activeCase) return;
    activeStepIdx = 0;
    elapsedMin = 0;
    stepScore = 0;
    stepAnswered = false;

    const p = activeCase.patient;
    simChartDrawer.classList.add("hidden");
    btnToggleChart.setAttribute("aria-expanded", "false");
    simChartDrawer.innerHTML = `
      <div style="font-weight:700;margin-bottom:8px;">${p.name} • ${p.unit} • ${p.weightKg} kg • LKW: ${p.lkw}</div>
      <div class="tag-row">
        <span class="tag-chip">BP ${p.bp}</span>
        <span class="tag-chip">HR ${p.hr}</span>
        <span class="tag-chip">SpO2 ${p.spo2}</span>
        <span class="tag-chip">Glc ${p.glucose}</span>
      </div>
      <div class="small muted">${p.exam}</div>
      <div class="small muted" style="margin-top:4px;">${p.details}</div>
    `;

    simHub.classList.add("hidden");
    simRunner.classList.remove("hidden");
    renderSimStep();
  }

  function updateClockAndStepper() {
    simClockDisplay.textContent = `⏱ ${String(elapsedMin).padStart(2, "0")} min`;
    const milestones = [
      { label: "MD ≤10m", limit: 10 },
      { label: "CT ≤25m", limit: 25 },
      { label: "TNK ≤45m", limit: 45 }
    ];
    simMilestones.innerHTML = milestones
      .map((m) => `<span class="m-chip ${elapsedMin <= m.limit ? "met" : "missed"}">${m.label}</span>`)
      .join("");

    simStepper.innerHTML = activeCase.steps
      .map((_, i) => {
        const cls = i < activeStepIdx ? "done" : i === activeStepIdx ? "current" : "";
        return `<div class="stepper-seg ${cls}"></div>`;
      })
      .join("");
  }

  function renderSimStep() {
    updateClockAndStepper();
    const imgSrc = CASE_IMAGES[activeCase.id] || "";

    if (activeStepIdx >= activeCase.steps.length) {
      renderSimDebrief();
      return;
    }

    const step = activeCase.steps[activeStepIdx];
    const letters = ["A", "B", "C", "D"];
    stepAnswered = false;

    simStage.innerHTML = `
      <div class="sim-hero-banner">
        <img src="${imgSrc}" alt="${activeCase.blindTitle}" />
        <div class="sim-hero-caption">
          <div>
            <span class="badge badge-core">${activeCase.blindTitle} • Step ${activeStepIdx + 1} of ${activeCase.steps.length}</span>
            <div style="font-size:0.9rem;font-weight:700;margin-top:4px;color:#fff;">${activeCase.blindMeta} • ${step.milestone}</div>
          </div>
        </div>
      </div>
      <div class="step-prompt">${step.prompt}</div>
      <div class="option-list">
        ${step.options.map((opt, idx) => `
          <button class="option-btn" data-opt-idx="${idx}">
            <span class="opt-letter">${letters[idx] || idx + 1}</span>
            <span>${opt.text}</span>
          </button>
        `).join("")}
      </div>
      <div id="simFeedback" class="feedback-box hidden"></div>
      <div style="margin-top:16px;display:flex;justify-content:flex-end;">
        <button class="btn btn-primary hidden" id="btnNextSimStep">
          ${activeStepIdx === activeCase.steps.length - 1 ? "See Case Outcome →" : "Next Decision →"}
        </button>
      </div>
    `;

    simStage.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => handleSimOption(Number(btn.dataset.optIdx)));
    });
    document.getElementById("btnNextSimStep").addEventListener("click", () => {
      activeStepIdx++;
      renderSimStep();
    });
  }

  function handleSimOption(idx) {
    if (stepAnswered) return;
    stepAnswered = true;
    const step = activeCase.steps[activeStepIdx];
    const chosen = step.options[idx];

    elapsedMin += step.timeDelta + (chosen.timePenalty || 0);
    if (chosen.correct) stepScore++;
    updateClockAndStepper();

    simStage.querySelectorAll(".option-btn").forEach((b, i) => {
      b.disabled = true;
      if (step.options[i].correct) b.classList.add("correct");
      else if (i === idx) b.classList.add("wrong");
    });

    const fb = document.getElementById("simFeedback");
    fb.className = `feedback-box ${chosen.correct ? "ok" : "err"}`;
    fb.innerHTML = `<strong>${chosen.correct ? "✓ Correct" : "✕ Protocol Deviation"}${chosen.timePenalty ? ` (+${chosen.timePenalty} min)` : ""}:</strong> ${chosen.feedback}`;
    fb.classList.remove("hidden");
    document.getElementById("btnNextSimStep").classList.remove("hidden");
  }

  function renderSimDebrief() {
    const pct = Math.round((stepScore / activeCase.steps.length) * 100);
    progress.completedCases[activeCase.id] = { score: pct, time: elapsedMin };
    saveProgress();
    const imgSrc = CASE_IMAGES[activeCase.id] || "";

    simStage.innerHTML = `
      <div class="sim-hero-banner">
        <img src="${imgSrc}" alt="${activeCase.title}" />
        <div class="sim-hero-caption">
          <div>
            <span class="badge ${pct === 100 ? "badge-done" : "badge-intermediate"}">Case Complete</span>
            <h2 style="margin-top:4px;color:#fff;font-size:1.25rem;">${activeCase.title}</h2>
          </div>
        </div>
      </div>
      <div class="tag-row" style="margin-bottom:16px;">
        <span class="tag-chip">Accuracy: ${stepScore} / ${activeCase.steps.length} (${pct}%)</span>
        <span class="tag-chip">Simulated Clock: ${elapsedMin} min</span>
      </div>
      <div class="btn-row">
        <button class="btn btn-primary" id="btnReplayCase">↺ Replay Case</button>
        <button class="btn btn-ghost" id="btnReturnHub">← All Cases</button>
      </div>
    `;

    document.getElementById("btnReplayCase").addEventListener("click", () => startCase(activeCase.id));
    document.getElementById("btnReturnHub").addEventListener("click", () => {
      simRunner.classList.add("hidden");
      simHub.classList.remove("hidden");
      renderCaseGrid();
    });
  }

  // --------------------------------------------------------------------------
  // MODULE 2: TNK LAB + LIVE SYRINGE GAUGE
  // --------------------------------------------------------------------------
  document.querySelectorAll("[data-tnk-sub]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tnkSub;
      document.querySelectorAll("[data-tnk-sub]").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".tnk-sub-panel").forEach((p) => p.classList.toggle("hidden", p.id !== `tnk-sub-${target}`));
    });
  });

  let tnkWeightKg = 80;

  function updateSyringeGauge(mlVal) {
    const fill = document.getElementById("syringeFill");
    const readout = document.getElementById("syringeReadout");
    if (isNaN(mlVal) || mlVal <= 0) {
      fill.style.width = "0%";
      readout.textContent = "Enter volume to preview draw";
      return;
    }
    const clamped = Math.min(5, Math.max(0, mlVal));
    fill.style.width = `${(clamped / 5) * 100}%`;
    fill.style.background = mlVal > 5 ? "#ef4444" : "linear-gradient(90deg, #38bdf8, #22c55e)";
    readout.textContent = mlVal > 5
      ? `⚠️ ${mlVal} mL exceeds 5.0 mL (25 mg) MAX dose!`
      : `Drawing ${mlVal} mL (${(mlVal * 5).toFixed(1)} mg)`;
  }

  document.getElementById("tnkMlInput").addEventListener("input", (e) => {
    updateSyringeGauge(parseFloat(e.target.value));
  });

  function generateTnkPatient() {
    const weights = [52, 60, 68, 72, 76, 80, 84, 88, 92, 96, 104, 112, 124];
    tnkWeightKg = weights[Math.floor(Math.random() * weights.length)];
    const lbs = Math.round(tnkWeightKg * 2.20462);
    document.getElementById("tnkPatientBox").innerHTML = `
      <div style="font-size:1.35rem;font-weight:800;">Patient Weight: <span style="color:var(--primary);">${tnkWeightKg} kg</span> <span class="muted small">(${lbs} lbs)</span></div>
      <div class="muted small" style="margin-top:4px;">Reconstituted TNK: <strong>5 mg/mL</strong> (25 mg vial + 5.2 mL Sterile Water)</div>
    `;
    document.getElementById("tnkMgInput").value = "";
    document.getElementById("tnkMlInput").value = "";
    updateSyringeGauge(0);
    document.getElementById("tnkDoseFeedback").classList.add("hidden");
  }

  document.getElementById("btnNewTnkPatient").addEventListener("click", generateTnkPatient);

  document.getElementById("btnShowTnkHint").addEventListener("click", () => {
    const fb = document.getElementById("tnkDoseFeedback");
    fb.className = "feedback-box info";
    fb.innerHTML = `<strong>0.25 mg/kg</strong> (Max <strong>25 mg</strong>) • Volume = mg ÷ <strong>5 mg/mL</strong> (Max <strong>5.0 mL</strong>)`;
    fb.classList.remove("hidden");
  });

  document.getElementById("btnCheckTnkDose").addEventListener("click", () => {
    const expectedMg = Math.min(25, Number((tnkWeightKg * 0.25).toFixed(2)));
    const expectedMl = Number((expectedMg / 5).toFixed(2));
    const userMg = parseFloat(document.getElementById("tnkMgInput").value);
    const userMl = parseFloat(document.getElementById("tnkMlInput").value);
    const fb = document.getElementById("tnkDoseFeedback");

    if (isNaN(userMg) || isNaN(userMl)) {
      fb.className = "feedback-box err";
      fb.textContent = "Enter both mg and mL.";
      fb.classList.remove("hidden");
      return;
    }

    const ok = Math.abs(userMg - expectedMg) <= 0.15 && Math.abs(userMl - expectedMl) <= 0.05;
    fb.className = `feedback-box ${ok ? "ok" : "err"}`;
    fb.innerHTML = ok
      ? `<strong>✓ Exact!</strong> ${expectedMg} mg (${expectedMl} mL)${tnkWeightKg >= 100 ? " — capped at 25 mg max!" : ""}`
      : `<strong>✕ Expected:</strong> ${expectedMg} mg → <strong>${expectedMl} mL</strong>`;
    fb.classList.remove("hidden");
    updateSyringeGauge(expectedMl);
  });

  const TNK_TRUE_STEPS = [
    "10 mL syringe: withdraw 5.2 mL Sterile Water",
    "Inject 5.2 mL Sterile Water into 25 mg TNK vial",
    "Gently swirl until dissolved (DO NOT SHAKE)",
    "5 mL syringe: withdraw ordered dose (max 25 mg / 5 mL)",
    "Flush IV with 10 mL 0.9% NS",
    "Administer IV TNK bolus over 5 seconds",
    "Flush IV with 10 mL 0.9% NS"
  ];
  const TNK_TRAPS = [
    { text: "Shake vial vigorously to dissolve fast", why: "NEVER SHAKE TNK! Gently swirl only." },
    { text: "Infuse over 60 minutes via IV pump", why: "TNK is a single 5-second IV bolus." }
  ];
  let tnkSeqIdx = 0;

  function renderTnkSequencer() {
    const progressEl = document.getElementById("tnkSeqProgress");
    const completedEl = document.getElementById("tnkSeqCompleted");
    const choicesEl = document.getElementById("tnkSeqChoices");
    const fb = document.getElementById("tnkSeqFeedback");

    completedEl.innerHTML = TNK_TRUE_STEPS.slice(0, tnkSeqIdx)
      .map((s, i) => `<div class="seq-done-item">✓ ${i + 1}. ${s}</div>`)
      .join("");

    if (tnkSeqIdx >= TNK_TRUE_STEPS.length) {
      progressEl.textContent = "✓ All 7 Steps Complete";
      choicesEl.innerHTML = "";
      fb.className = "feedback-box ok";
      fb.innerHTML = "<strong>✓ Mastered!</strong> 5 mg/mL • 5-sec bolus • 10 mL NS flush before & after.";
      fb.classList.remove("hidden");
      return;
    }

    progressEl.textContent = `Select Step ${tnkSeqIdx + 1} of ${TNK_TRUE_STEPS.length}`;
    const pool = [
      ...TNK_TRUE_STEPS.slice(tnkSeqIdx).map((text) => ({ text, trap: null })),
      ...TNK_TRAPS
    ].sort(() => Math.random() - 0.5);

    choicesEl.innerHTML = "";
    pool.forEach((item) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = item.text;
      btn.addEventListener("click", () => {
        if (item.trap) {
          fb.className = "feedback-box err";
          fb.innerHTML = `<strong>✕ Safety Trap:</strong> ${item.trap}`;
          fb.classList.remove("hidden");
        } else if (item.text === TNK_TRUE_STEPS[tnkSeqIdx]) {
          tnkSeqIdx++;
          fb.classList.add("hidden");
          renderTnkSequencer();
        } else {
          fb.className = "feedback-box err";
          fb.innerHTML = `<strong>✕ Out of order</strong> for Step ${tnkSeqIdx + 1}.`;
          fb.classList.remove("hidden");
        }
      });
      choicesEl.appendChild(btn);
    });
  }

  document.getElementById("btnResetTnkSeq").addEventListener("click", () => {
    tnkSeqIdx = 0;
    document.getElementById("tnkSeqFeedback").classList.add("hidden");
    renderTnkSequencer();
  });

  function renderTnkSafetyCards() {
    const t = DATA.tnkProtocol;
    document.getElementById("tnkSafetyCards").innerHTML = `
      <details class="ref-acc" open>
        <summary>★ Notify MD Immediately</summary>
        <div class="ref-body"><ul>${t.notifyMdImmediately.map((x) => `<li>${x}</li>`).join("")}</ul></div>
      </details>
      <details class="ref-acc">
        <summary>Pre-TNK Checklist</summary>
        <div class="ref-body"><ul>${t.priorChecklist.map((x) => `<li>${x}</li>`).join("")}</ul></div>
      </details>
      <details class="ref-acc">
        <summary>Post-TNK VS &amp; Neuro Schedule</summary>
        <div class="ref-body"><ul>${t.postMonitoring.map((x) => `<li>${x}</li>`).join("")}</ul></div>
      </details>
    `;
  }

  // --------------------------------------------------------------------------
  // MODULE 3: TELESTROKE DRILL
  // --------------------------------------------------------------------------
  const TS_CHOICES = [
    { key: "en_route", label: "Activate EN ROUTE to CT" },
    { key: "in_ct", label: "Activate IN CT SCANNER" },
    { key: "wait_cta", label: "Wait for CTA first" },
    { key: "activate_now", label: "Activate NOW (LVO on CTA)" },
    { key: "transfer_bleed", label: "Call Transfer Center (Bleed)" },
    { key: "no_telestroke", label: "No Telestroke (Routine Neuro)" }
  ];

  let tsQueue = [], tsIdx = 0, tsCorrect = 0, tsAttempts = 0, tsStreak = 0;

  function initTsDrill() {
    tsQueue = [...SCENARIOS.telestrokeDrills].sort(() => Math.random() - 0.5);
    tsIdx = 0; tsCorrect = 0; tsAttempts = 0; tsStreak = 0;
    updateTsStats();
    renderTsCard();
  }

  function updateTsStats() {
    document.getElementById("tsCounter").textContent = `${Math.min(tsIdx + 1, tsQueue.length)} / ${tsQueue.length}`;
    document.getElementById("tsScorePill").textContent = `Score: ${tsCorrect} / ${tsAttempts}`;
    document.getElementById("tsStreakPill").textContent = `${tsStreak} 🔥`;
    document.getElementById("tsProgressFill").style.width = `${(tsIdx / tsQueue.length) * 100}%`;
  }

  function renderTsCard() {
    updateTsStats();
    const card = document.getElementById("tsDrillCard");
    if (tsIdx >= tsQueue.length) {
      card.innerHTML = `
        <h3 style="margin-bottom:10px;">Drill Complete! ${tsCorrect} / ${tsQueue.length} (${Math.round((tsCorrect / tsQueue.length) * 100)}%)</h3>
        <button class="btn btn-primary" id="btnTsAgain">Shuffle &amp; Replay</button>
      `;
      document.getElementById("btnTsAgain").addEventListener("click", initTsDrill);
      return;
    }

    const item = tsQueue[tsIdx];
    card.innerHTML = `
      <div class="tag-row">
        ${item.tags.map((t) => `<span class="tag-chip">${t}</span>`).join("")}
      </div>
      <div class="step-prompt">${item.vignette}</div>
      <div class="drill-actions">
        ${TS_CHOICES.map((c) => `<button class="option-btn" data-ts-key="${c.key}">${c.label}</button>`).join("")}
      </div>
      <div id="tsFeedback" class="feedback-box hidden"></div>
      <div style="margin-top:14px;display:flex;justify-content:flex-end;">
        <button class="btn btn-primary hidden" id="btnTsNext">Next Scenario →</button>
      </div>
    `;

    let answered = false;
    card.querySelectorAll("[data-ts-key]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (answered) return;
        answered = true;
        tsAttempts++;
        const ok = btn.dataset.tsKey === item.correct;
        if (ok) { tsCorrect++; tsStreak++; } else { tsStreak = 0; }
        updateTsStats();

        card.querySelectorAll("[data-ts-key]").forEach((b) => {
          b.disabled = true;
          if (b.dataset.tsKey === item.correct) b.classList.add("correct");
          else if (b === btn) b.classList.add("wrong");
        });

        const fb = document.getElementById("tsFeedback");
        fb.className = `feedback-box ${ok ? "ok" : "err"}`;
        fb.innerHTML = `<strong>${ok ? "✓" : "✕"}</strong> ${item.explanation}`;
        fb.classList.remove("hidden");
        document.getElementById("btnTsNext").classList.remove("hidden");
      });
    });

    document.getElementById("btnTsNext").addEventListener("click", () => { tsIdx++; renderTsCard(); });
  }

  document.getElementById("btnResetTsDrill").addEventListener("click", initTsDrill);

  // --------------------------------------------------------------------------
  // MODULE 4: YALE SWALLOW
  // --------------------------------------------------------------------------
  let yaleIdx = 0;

  document.getElementById("btnToggleYaleGuide").addEventListener("click", () => {
    document.getElementById("yaleGuideDrawer").classList.toggle("hidden");
  });

  function renderYaleCard() {
    const cases = SCENARIOS.yaleSwallowCases;
    const stage = document.getElementById("yaleStage");
    document.getElementById("yaleCounter").textContent = `Case ${Math.min(yaleIdx + 1, cases.length)} / ${cases.length}`;
    document.getElementById("yaleProgressFill").style.width = `${(yaleIdx / cases.length) * 100}%`;

    if (yaleIdx >= cases.length) {
      stage.innerHTML = `
        <h3 style="margin-bottom:10px;">All ${cases.length} Yale Swallow Cases Complete!</h3>
        <button class="btn btn-primary" id="btnYaleRestart">↺ Restart</button>
      `;
      document.getElementById("btnYaleRestart").addEventListener("click", () => { yaleIdx = 0; renderYaleCard(); });
      return;
    }

    const yc = cases[yaleIdx];
    stage.innerHTML = `
      <div class="tag-row">${yc.tags.map((t) => `<span class="tag-chip">${t}</span>`).join("")}</div>
      <div class="step-prompt">${yc.scenario}</div>
      <div class="option-list">
        ${yc.options.map((o, i) => `
          <button class="option-btn" data-yale-opt="${i}">
            <span class="opt-letter">${i === 0 ? "A" : "B"}</span>
            <span>${o.text}</span>
          </button>
        `).join("")}
      </div>
      <div id="yaleFb" class="feedback-box hidden"></div>
      <div style="margin-top:14px;display:flex;justify-content:flex-end;">
        <button class="btn btn-primary hidden" id="btnYaleNext">Next Case →</button>
      </div>
    `;

    let done = false;
    stage.querySelectorAll("[data-yale-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (done) return;
        done = true;
        const idx = Number(btn.dataset.yaleOpt);
        const chosen = yc.options[idx];
        stage.querySelectorAll("[data-yale-opt]").forEach((b, i) => {
          b.disabled = true;
          if (yc.options[i].correct) b.classList.add("correct");
          else if (i === idx) b.classList.add("wrong");
        });
        const fb = document.getElementById("yaleFb");
        fb.className = `feedback-box ${chosen.correct ? "ok" : "err"}`;
        fb.innerHTML = `<strong>${chosen.correct ? "✓" : "✕"}</strong> ${chosen.feedback}`;
        fb.classList.remove("hidden");
        document.getElementById("btnYaleNext").classList.remove("hidden");
      });
    });

    document.getElementById("btnYaleNext").addEventListener("click", () => { yaleIdx++; renderYaleCard(); });
  }

  // --------------------------------------------------------------------------
  // MODULE 5: COMPACT NIHSS
  // --------------------------------------------------------------------------
  const nihssScores = {};

  function renderNihss() {
    const grid = document.getElementById("nihssGrid");
    grid.innerHTML = "";
    DATA.nihssItems.forEach((item) => {
      if (nihssScores[item.id] === undefined) nihssScores[item.id] = 0;
      const row = document.createElement("div");
      row.className = "nihss-row";
      row.innerHTML = `
        <div class="nihss-row-top">
          <span class="nihss-title">${item.title}</span>
          <div class="nihss-pills">
            ${item.options.map((opt, idx) => `
              <button class="nihss-num${idx === 0 ? " selected" : ""}" data-score="${opt.score}" title="${opt.label}">
                ${opt.un ? "UN" : opt.score}
              </button>
            `).join("")}
            <button class="nihss-num" data-help-toggle title="Show criteria">?</button>
          </div>
        </div>
        <div class="nihss-help hidden">
          <div style="margin-bottom:4px;">${item.note}</div>
          <ul>${item.options.map((o) => `<li>${o.label}</li>`).join("")}</ul>
        </div>
      `;

      row.querySelectorAll(".nihss-num[data-score]").forEach((btn) => {
        btn.addEventListener("click", () => {
          row.querySelectorAll(".nihss-num[data-score]").forEach((b) => b.classList.remove("selected"));
          btn.classList.add("selected");
          nihssScores[item.id] = Number(btn.dataset.score);
          updateNihssTotal();
        });
      });

      row.querySelector("[data-help-toggle]").addEventListener("click", () => {
        row.querySelector(".nihss-help").classList.toggle("hidden");
      });

      grid.appendChild(row);
    });
    updateNihssTotal();
  }

  function updateNihssTotal() {
    const total = Object.values(nihssScores).reduce((sum, v) => sum + v, 0);
    document.getElementById("nihssTotalScore").textContent = total;
    let sev = "No Stroke";
    if (total >= 1 && total <= 4) sev = "Minor (1–4)";
    else if (total >= 5 && total <= 15) sev = "Moderate (5–15)";
    else if (total >= 16 && total <= 20) sev = "Mod–Severe (16–20)";
    else if (total >= 21) sev = "Severe (21–42)";
    document.getElementById("nihssSeverity").textContent = sev;
  }

  document.getElementById("btnResetNihss").addEventListener("click", () => {
    Object.keys(nihssScores).forEach((k) => delete nihssScores[k]);
    renderNihss();
  });

  // --------------------------------------------------------------------------
  // MODULE 6: ACCORDION QUICK REFERENCE
  // --------------------------------------------------------------------------
  function renderReference(filter = "") {
    const q = filter.trim().toLowerCase();
    const container = document.getElementById("referenceContainer");

    const sections = [
      {
        title: "⏱ Time Targets & Hotlines",
        html: `
          <div class="tag-row">
            <span class="hotline-badge red">Code Stroke: <strong>#444</strong></span>
            <span class="hotline-badge blue">Telestroke: <strong>617-667-9000</strong></span>
            <span class="hotline-badge amber">Transfer: <strong>617-278-7777</strong></span>
          </div>
          <table class="ref-table">
            ${DATA.timeTargets.map((t) => `<tr><td>${t.label}</td><td>${t.display}</td></tr>`).join("")}
          </table>
        `
      },
      {
        title: "🚫 7 Absolute Contraindications to IV TNK",
        html: `<ol>${DATA.absoluteContraindications.map((c) => `<li>${c.text}</li>`).join("")}</ol>`
      },
      {
        title: "⚖️ Disabling vs Non-Disabling & LVO",
        html: `
          <p><strong>Disabling:</strong> ${DATA.symptomsClassification.disabling.join(", ")}</p>
          <p style="margin-top:8px;"><strong>Non-Disabling:</strong> ${DATA.symptomsClassification.nonDisabling.join(", ")}</p>
          <p style="margin-top:8px;"><strong>LVO Syndrome:</strong> ${DATA.symptomsClassification.lvoSyndrome.join(" • ")}</p>
        `
      },
      {
        title: "💉 TNK Quick Notes (5 mg/mL)",
        html: `
          <p><strong>Dose:</strong> 0.25 mg/kg (Max 25 mg / 5 mL) • <strong>Mix:</strong> 5.2 mL Sterile Water, gently swirl (NO SHAKE)</p>
          <p style="margin-top:6px;"><strong>Push:</strong> 10 mL NS flush → 5-sec IV bolus → 10 mL NS flush</p>
          <p style="margin-top:6px;"><strong>Monitor:</strong> q15m×2h → q30m×6h → q1h×16h • Call MD if BP >180/105 or <100/70</p>
        `
      },
      {
        title: "🩺 Acute Stroke Provider Checklist",
        html: `<ul>${DATA.roles[0].duties.map((d) => `<li>${d}</li>`).join("")}</ul>`
      }
    ];

    const filtered = q
      ? sections.filter((s) => (s.title + " " + s.html).toLowerCase().includes(q))
      : sections;

    container.innerHTML = filtered.length
      ? filtered.map((s, idx) => `
          <details class="ref-acc"${q || idx === 0 ? " open" : ""}>
            <summary>${s.title}</summary>
            <div class="ref-body">${s.html}</div>
          </details>
        `).join("")
      : `<p class="muted small">No matches for "${filter}".</p>`;
  }

  document.getElementById("refSearchInput").addEventListener("input", (e) => renderReference(e.target.value));

  // --------------------------------------------------------------------------
  // PWA SERVICE WORKER & INSTALL PROMPT
  // --------------------------------------------------------------------------
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  let deferredInstallPrompt = null;
  const installBtn = document.getElementById("btnInstallPwa");
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (installBtn) installBtn.classList.remove("hidden");
  });

  if (installBtn) {
    installBtn.addEventListener("click", async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      installBtn.classList.add("hidden");
    });
  }

  window.addEventListener("appinstalled", () => {
    if (installBtn) installBtn.classList.add("hidden");
  });

  // INIT
  updateGlobalProgressUI();
  renderCaseGrid();
  generateTnkPatient();
  renderTnkSequencer();
  renderTnkSafetyCards();
  initTsDrill();
  renderYaleCard();
  renderNihss();
  renderReference();
})();
