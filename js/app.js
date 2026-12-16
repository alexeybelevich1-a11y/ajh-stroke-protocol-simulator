// ============================================================================
// AJH StrokeSim — Application Logic & Interactive Engines
// ============================================================================

(function () {
  const DATA = window.AJH_DATA;
  const SCENARIOS = window.AJH_SCENARIOS;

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
    document.getElementById("globalProgressText").textContent = `${done} / ${total} Cases Mastered`;
  }

  // --------------------------------------------------------------------------
  // TAB NAVIGATION
  // --------------------------------------------------------------------------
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
  // MODULE 1: CODE STROKE SIMULATIONS
  // --------------------------------------------------------------------------
  let activeCase = null;
  let activeStepIdx = 0;
  let elapsedMin = 0;
  let stepScore = 0;
  let stepAnswered = false;

  const caseGrid = document.getElementById("caseGrid");
  const roleFilterSelect = document.getElementById("roleFilterSelect");
  const simHub = document.getElementById("sim-hub");
  const simRunner = document.getElementById("sim-runner");
  const simPatientCard = document.getElementById("simPatientCard");
  const simStage = document.getElementById("simStage");
  const simClockDisplay = document.getElementById("simClockDisplay");
  const simMilestones = document.getElementById("simMilestones");

  function renderCaseGrid() {
    const selectedRole = roleFilterSelect.value;
    caseGrid.innerHTML = "";
    SCENARIOS.codeStrokeCases.forEach((c) => {
      const isDone = !!progress.completedCases[c.id];
      const badgeClass =
        c.difficulty === "Core" ? "badge-core" :
        c.difficulty === "Intermediate" ? "badge-intermediate" :
        c.difficulty === "Tricky" ? "badge-tricky" : "badge-high";

      const card = document.createElement("div");
      card.className = `case-card${isDone ? " completed" : ""}`;
      card.innerHTML = `
        <div>
          <div class="case-meta">
            <span class="badge ${badgeClass}">${c.difficulty}</span>
            ${isDone ? `<span class="badge badge-done">✓ Mastered (${progress.completedCases[c.id].score}%)</span>` : ""}
          </div>
          <h3 style="margin:10px 0 6px;">${c.title}</h3>
          <p class="muted small">${c.patient.name} • ${c.patient.unit}</p>
          <p class="muted small" style="margin-top:6px;">${c.patient.exam}</p>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div class="target-line">⏱ ${c.targetSummary}</div>
          <div class="role-tags">
            ${c.roles.map(r => `<span class="role-chip${selectedRole === r ? " highlight" : ""}">${r}</span>`).join("")}
          </div>
          <button class="btn btn-primary" data-start-case="${c.id}">
            ${isDone ? "Replay Simulation" : "Start Code Stroke Sim"} →
          </button>
        </div>
      `;
      caseGrid.appendChild(card);
    });

    caseGrid.querySelectorAll("[data-start-case]").forEach((btn) => {
      btn.addEventListener("click", () => startCase(btn.dataset.startCase));
    });
  }

  roleFilterSelect.addEventListener("change", renderCaseGrid);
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

    simHub.classList.add("hidden");
    simRunner.classList.remove("hidden");
    renderPatientCard();
    renderSimStep();
  }

  function renderPatientCard() {
    const p = activeCase.patient;
    simPatientCard.innerHTML = `
      <span class="badge badge-core" style="margin-bottom:8px;">Inpatient Chart</span>
      <h3>${p.name}</h3>
      <p class="muted small">${p.unit} • Weight: <strong>${p.weightKg} kg</strong></p>
      <div class="vitals-grid">
        <div class="vital-item"><div class="vital-label">BP</div><div class="vital-val">${p.vitals.bp}</div></div>
        <div class="vital-item"><div class="vital-label">HR / RR</div><div class="vital-val">${p.vitals.hr} / ${p.vitals.rr}</div></div>
        <div class="vital-item"><div class="vital-label">SpO2</div><div class="vital-val">${p.vitals.spo2}</div></div>
        <div class="vital-item"><div class="vital-label">POC Glucose</div><div class="vital-val">${p.vitals.glucose}</div></div>
      </div>
      <div class="chart-row"><strong>Last Known Well (LKW)</strong>${p.lkw}</div>
      <div class="chart-row"><strong>Exam Findings</strong>${p.exam}</div>
      <div class="chart-row"><strong>PMH</strong>${p.pmh}</div>
      <div class="chart-row"><strong>Active Meds</strong>${p.meds}</div>
    `;
  }

  function updateClockUI() {
    simClockDisplay.textContent = `${String(elapsedMin).padStart(2, "0")} min`;
    const milestones = [
      { label: "MD ≤10m", limit: 10 },
      { label: "CT ≤25m", limit: 25 },
      { label: "Ideal TNK ≤45m", limit: 45 },
      { label: "TNK ≤60m", limit: 60 }
    ];
    simMilestones.innerHTML = milestones
      .map((m) => {
        const cls = elapsedMin <= m.limit ? "met" : "missed";
        return `<span class="m-chip ${cls}">${m.label}</span>`;
      })
      .join("");
  }

  function renderSimStep() {
    updateClockUI();
    if (activeStepIdx >= activeCase.steps.length) {
      renderSimDebrief();
      return;
    }

    const step = activeCase.steps[activeStepIdx];
    stepAnswered = false;
    simStage.innerHTML = `
      <div class="step-header">
        <span class="badge badge-core">Step ${activeStepIdx + 1} of ${activeCase.steps.length} • ${step.roleTag}</span>
        <span class="muted small">Milestone: <strong>${step.milestone}</strong></span>
      </div>
      <div class="step-prompt">${step.prompt}</div>
      <div class="option-list" id="simOptionList">
        ${step.options.map((opt, idx) => `
          <button class="option-btn" data-opt-idx="${idx}">${opt.text}</button>
        `).join("")}
      </div>
      <div id="simFeedback" class="feedback-box hidden"></div>
      <div style="margin-top:16px; display:flex; justify-content:flex-end;">
        <button class="btn btn-primary hidden" id="btnNextSimStep">
          ${activeStepIdx === activeCase.steps.length - 1 ? "View Debrief Scorecard →" : "Continue to Next Step →"}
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
    updateClockUI();

    const btns = simStage.querySelectorAll(".option-btn");
    btns.forEach((b, i) => {
      b.disabled = true;
      if (step.options[i].correct) b.classList.add("correct");
      else if (i === idx) b.classList.add("wrong");
    });

    const fb = document.getElementById("simFeedback");
    fb.className = `feedback-box ${chosen.correct ? "ok" : "err"}`;
    fb.innerHTML = `
      <strong>${chosen.correct ? "✓ Correct AJH Protocol!" : "✕ Protocol Deviation"}${chosen.timePenalty ? ` (+${chosen.timePenalty} min delay penalty)` : ""}</strong><br/>
      ${chosen.feedback}
    `;
    fb.classList.remove("hidden");
    document.getElementById("btnNextSimStep").classList.remove("hidden");
  }

  function renderSimDebrief() {
    const pct = Math.round((stepScore / activeCase.steps.length) * 100);
    progress.completedCases[activeCase.id] = { score: pct, time: elapsedMin };
    saveProgress();

    simStage.innerHTML = `
      <span class="badge ${pct === 100 ? "badge-done" : "badge-intermediate"}">Simulation Complete</span>
      <h2 style="margin:10px 0 6px;">${activeCase.title}</h2>
      <p class="muted">Clinical Decision Accuracy: <strong>${stepScore} / ${activeCase.steps.length} (${pct}%)</strong> • Total Simulated Clock: <strong>${elapsedMin} min</strong></p>
      <div class="feedback-box ${pct === 100 ? "ok" : "info"}" style="margin:16px 0;">
        ${pct === 100
          ? "Outstanding work! Every decision matched Anna Jaques Hospital's exact Stroke Program protocol without avoidable delays."
          : "Good practice! Review any missed steps and replay to lock in 100% protocol mastery."}
      </div>
      <div class="btn-row">
        <button class="btn btn-primary" id="btnReplayCase">↺ Replay This Case</button>
        <button class="btn btn-ghost" id="btnReturnHub">← Back to All Cases</button>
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
  // MODULE 2: TNK MIX & DOSE LAB
  // --------------------------------------------------------------------------
  let tnkWeightKg = 80;

  function generateTnkPatient() {
    const weights = [52, 60, 68, 72, 76, 80, 84, 88, 92, 96, 104, 112, 124];
    tnkWeightKg = weights[Math.floor(Math.random() * weights.length)];
    const lbs = Math.round(tnkWeightKg * 2.20462);
    document.getElementById("tnkPatientBox").innerHTML = `
      <div style="font-size:0.8rem;color:var(--text-muted);text-transform:uppercase;">Active TNK Order Challenge</div>
      <div style="font-size:1.25rem;font-weight:800;margin:4px 0;">Actual Patient Weight: <span style="color:var(--primary);">${tnkWeightKg} kg</span> <span class="muted small">(${lbs} lbs)</span></div>
      <div class="muted small">Reconstituted TNK concentration: <strong>5 mg/mL</strong> (25 mg vial + 5.2 mL Sterile Water). Calculate the ordered dose (mg) and volume to withdraw (mL).</div>
    `;
    document.getElementById("tnkMgInput").value = "";
    document.getElementById("tnkMlInput").value = "";
    document.getElementById("tnkDoseFeedback").classList.add("hidden");
  }

  document.getElementById("btnNewTnkPatient").addEventListener("click", generateTnkPatient);

  document.getElementById("btnShowTnkHint").addEventListener("click", () => {
    const fb = document.getElementById("tnkDoseFeedback");
    fb.className = "feedback-box info";
    fb.innerHTML = `<strong>AJH TNK Formula:</strong> Dose = <strong>0.25 mg/kg</strong> (MAX <strong>25 mg</strong> for patients ≥ 100 kg). Volume = Dose (mg) ÷ <strong>5 mg/mL</strong> (MAX <strong>5.0 mL</strong>).`;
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
      fb.textContent = "Please enter both the ordered dose (mg) and volume to withdraw (mL).";
      fb.classList.remove("hidden");
      return;
    }

    const mgOk = Math.abs(userMg - expectedMg) <= 0.15;
    const mlOk = Math.abs(userMl - expectedMl) <= 0.05;

    if (mgOk && mlOk) {
      fb.className = "feedback-box ok";
      fb.innerHTML = `<strong>✓ Exact Match!</strong> For ${tnkWeightKg} kg: 0.25 mg/kg = <strong>${expectedMg} mg</strong> ${tnkWeightKg >= 100 ? "(capped at 25 mg MAX!)" : ""} → withdraw <strong>${expectedMl} mL</strong> using the 5 mL syringe.`;
    } else {
      fb.className = "feedback-box err";
      fb.innerHTML = `<strong>✕ Check your math:</strong> For ${tnkWeightKg} kg, 0.25 mg/kg = <strong>${expectedMg} mg</strong> ${tnkWeightKg >= 100 ? "(MAX dose is 25 mg for ≥100 kg!)" : ""}. At 5 mg/mL, withdraw <strong>${expectedMl} mL</strong>.`;
    }
    fb.classList.remove("hidden");
  });

  // TNK Sequencer
  const TNK_TRUE_STEPS = [
    "Using 10 mL syringe, withdraw 5.2 mL supplied Sterile Water",
    "Inject 5.2 mL Sterile Water into the TNK 25 mg vial",
    "Gently swirl until dissolved and bubbles dissipate (DO NOT SHAKE)",
    "Using 5 mL syringe, withdraw ordered dose (0.25 mg/kg, max 25 mg / 5 mL)",
    "Flush patent IV with 10 mL 0.9% NS",
    "Administer IV TNK bolus over 5 seconds",
    "Flush IV with 10 mL 0.9% NS"
  ];

  const TNK_TRAPS = [
    { text: "Shake vial vigorously for 30 seconds to dissolve powder quickly", why: "NEVER SHAKE TNK! Gently swirl until dissolved and bubbles dissipate." },
    { text: "Infuse TNK over 60 minutes via smart IV pump", why: "That's alteplase! TNK is a single IV bolus administered over 5 seconds." }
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
      progressEl.textContent = "✓ Complete — All 7 AJH Steps Verified!";
      choicesEl.innerHTML = "";
      fb.className = "feedback-box ok";
      fb.innerHTML = "<strong>✓ Reconstitution & Administration Mastered!</strong> Reconstituted concentration is 5 mg/mL; bolus over 5 seconds with 10 mL NS flush before and after.";
      fb.classList.remove("hidden");
      return;
    }

    progressEl.textContent = `Select Step ${tnkSeqIdx + 1} of ${TNK_TRUE_STEPS.length}:`;
    const remaining = TNK_TRUE_STEPS.slice(tnkSeqIdx).map((text) => ({ text, trap: null }));
    const pool = [...remaining, ...TNK_TRAPS].sort(() => Math.random() - 0.5);

    choicesEl.innerHTML = "";
    pool.forEach((item) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.textContent = item.text;
      btn.addEventListener("click", () => {
        if (item.trap) {
          fb.className = "feedback-box err";
          fb.innerHTML = `<strong>✕ Safety Trap!</strong> ${item.trap}`;
          fb.classList.remove("hidden");
        } else if (item.text === TNK_TRUE_STEPS[tnkSeqIdx]) {
          tnkSeqIdx++;
          fb.classList.add("hidden");
          renderTnkSequencer();
        } else {
          fb.className = "feedback-box err";
          fb.innerHTML = `<strong>✕ Out of Order:</strong> That is a real step, but it doesn't come at Step ${tnkSeqIdx + 1}. Think through the exact sequence from sterile water → vial → swirl → draw dose → flush → 5s bolus → flush.`;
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
      <div class="safety-mini-card">
        <h4>Prior to TNK Administration</h4>
        <ul>${t.priorChecklist.map((x) => `<li>${x}</li>`).join("")}</ul>
      </div>
      <div class="safety-mini-card">
        <h4>Post-TNK VS &amp; Neuro Schedule</h4>
        <ul>${t.postMonitoring.map((x) => `<li>${x}</li>`).join("")}</ul>
      </div>
      <div class="safety-mini-card">
        <h4 style="color:#fca5a5;">★ Notify MD Immediately If:</h4>
        <ul>${t.notifyMdImmediately.map((x) => `<li>${x}</li>`).join("")}</ul>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // MODULE 3: BIDMC TELESTROKE DRILL
  // --------------------------------------------------------------------------
  const TS_CHOICES = [
    { key: "en_route", label: "Activate Telestroke EN ROUTE to CT" },
    { key: "in_ct", label: "Activate Telestroke IN THE CT SCANNER" },
    { key: "wait_cta", label: "Wait for CTA to be performed first" },
    { key: "activate_now", label: "Activate Telestroke NOW (LVO on CTA)" },
    { key: "transfer_bleed", label: "Contact BIDMC Transfer Center (Bleed)" },
    { key: "no_telestroke", label: "Telestroke NOT Required (Routine Neuro)" }
  ];

  let tsQueue = [];
  let tsIdx = 0;
  let tsCorrect = 0;
  let tsAttempts = 0;
  let tsStreak = 0;

  function initTsDrill() {
    tsQueue = [...SCENARIOS.telestrokeDrills].sort(() => Math.random() - 0.5);
    tsIdx = 0;
    tsCorrect = 0;
    tsAttempts = 0;
    tsStreak = 0;
    updateTsStats();
    renderTsCard();
  }

  function updateTsStats() {
    document.getElementById("tsScorePill").textContent = `Score: ${tsCorrect} / ${tsAttempts}`;
    document.getElementById("tsStreakPill").textContent = `Streak: ${tsStreak} 🔥`;
  }

  function renderTsCard() {
    const card = document.getElementById("tsDrillCard");
    if (tsIdx >= tsQueue.length) {
      const pct = Math.round((tsCorrect / tsQueue.length) * 100);
      card.innerHTML = `
        <span class="badge badge-done">Drill Complete</span>
        <h3 style="margin:10px 0;">You scored ${tsCorrect} / ${tsQueue.length} (${pct}%)</h3>
        <p class="muted" style="margin-bottom:16px;">Great practice on the BIDMC Telestroke Activation Flowchart, 7 Absolute Contraindications, and Disabling vs Non-Disabling symptoms.</p>
        <button class="btn btn-primary" id="btnTsAgain">Shuffle &amp; Run Again</button>
      `;
      document.getElementById("btnTsAgain").addEventListener("click", initTsDrill);
      return;
    }

    const item = tsQueue[tsIdx];
    card.innerHTML = `
      <div class="step-header">
        <span class="badge badge-core">Scenario ${tsIdx + 1} of ${tsQueue.length}</span>
        <span class="muted small">BIDMC Telestroke Flowchart Decision</span>
      </div>
      <div class="drill-vignette">${item.vignette}</div>
      <div class="drill-actions" id="tsBtnGroup">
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
        const isRight = btn.dataset.tsKey === item.correct;
        if (isRight) {
          tsCorrect++;
          tsStreak++;
        } else {
          tsStreak = 0;
        }
        updateTsStats();

        card.querySelectorAll("[data-ts-key]").forEach((b) => {
          b.disabled = true;
          if (b.dataset.tsKey === item.correct) b.classList.add("correct");
          else if (b === btn) b.classList.add("wrong");
        });

        const fb = document.getElementById("tsFeedback");
        fb.className = `feedback-box ${isRight ? "ok" : "err"}`;
        fb.innerHTML = `<strong>${isRight ? "✓ Correct!" : "✕ Review Flowchart Branch:"}</strong> ${item.explanation}`;
        fb.classList.remove("hidden");
        document.getElementById("btnTsNext").classList.remove("hidden");
      });
    });

    document.getElementById("btnTsNext").addEventListener("click", () => {
      tsIdx++;
      renderTsCard();
    });
  }

  document.getElementById("btnResetTsDrill").addEventListener("click", initTsDrill);

  // --------------------------------------------------------------------------
  // MODULE 4: YALE SWALLOW PROTOCOL
  // --------------------------------------------------------------------------
  function renderYaleCases() {
    const grid = document.getElementById("yaleGrid");
    grid.innerHTML = "";
    SCENARIOS.yaleSwallowCases.forEach((yc) => {
      const card = document.createElement("div");
      card.className = "case-card";
      card.innerHTML = `
        <div>
          <span class="badge badge-core" style="margin-bottom:8px;">Yale Swallow Case</span>
          <h3>${yc.title}</h3>
          <p class="muted small" style="margin:8px 0 14px;">${yc.scenario}</p>
          <div class="option-list">
            ${yc.options.map((o, idx) => `<button class="option-btn" data-yale-opt="${idx}">${o.text}</button>`).join("")}
          </div>
          <div class="feedback-box hidden" data-yale-fb></div>
        </div>
      `;

      let done = false;
      card.querySelectorAll("[data-yale-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (done) return;
          done = true;
          const idx = Number(btn.dataset.yaleOpt);
          const chosen = yc.options[idx];
          card.querySelectorAll("[data-yale-opt]").forEach((b, i) => {
            b.disabled = true;
            if (yc.options[i].correct) b.classList.add("correct");
            else if (i === idx) b.classList.add("wrong");
          });
          const fb = card.querySelector("[data-yale-fb]");
          fb.className = `feedback-box ${chosen.correct ? "ok" : "err"}`;
          fb.innerHTML = `<strong>${chosen.correct ? "✓ Correct!" : "✕ Protocol Note:"}</strong> ${chosen.feedback}`;
          fb.classList.remove("hidden");
        });
      });

      grid.appendChild(card);
    });
  }

  // --------------------------------------------------------------------------
  // MODULE 5: INTERACTIVE NIHSS CALCULATOR
  // --------------------------------------------------------------------------
  const nihssScores = {};

  function renderNihss() {
    const grid = document.getElementById("nihssGrid");
    grid.innerHTML = "";
    DATA.nihssItems.forEach((item) => {
      if (nihssScores[item.id] === undefined) nihssScores[item.id] = 0;
      const card = document.createElement("div");
      card.className = "nihss-card";
      card.innerHTML = `
        <h4>${item.title}</h4>
        <div class="nihss-note">${item.note}</div>
        ${item.options.map((opt, idx) => `
          <button class="nihss-opt${idx === 0 ? " selected" : ""}" data-item="${item.id}" data-score="${opt.score}" data-idx="${idx}">
            ${opt.label}
          </button>
        `).join("")}
      `;
      card.querySelectorAll(".nihss-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          card.querySelectorAll(".nihss-opt").forEach((b) => b.classList.remove("selected"));
          btn.classList.add("selected");
          nihssScores[item.id] = Number(btn.dataset.score);
          updateNihssTotal();
        });
      });
      grid.appendChild(card);
    });
    updateNihssTotal();
  }

  function updateNihssTotal() {
    const total = Object.values(nihssScores).reduce((sum, v) => sum + v, 0);
    document.getElementById("nihssTotalScore").textContent = total;
    let sev = "No Stroke Symptoms (0)";
    if (total >= 1 && total <= 4) sev = "Minor Stroke (1–4)";
    else if (total >= 5 && total <= 15) sev = "Moderate Stroke (5–15)";
    else if (total >= 16 && total <= 20) sev = "Moderate-to-Severe (16–20)";
    else if (total >= 21) sev = "Severe Stroke (21–42)";
    document.getElementById("nihssSeverity").textContent = sev;
  }

  document.getElementById("btnResetNihss").addEventListener("click", () => {
    Object.keys(nihssScores).forEach((k) => delete nihssScores[k]);
    renderNihss();
  });

  // --------------------------------------------------------------------------
  // MODULE 6: SEARCHABLE QUICK REFERENCE
  // --------------------------------------------------------------------------
  function renderReference(filter = "") {
    const q = filter.trim().toLowerCase();
    const container = document.getElementById("referenceContainer");

    const sections = [
      {
        title: "⏱ Acute Stroke Time Targets & Critical Phone Numbers",
        html: `
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
            <span class="hotline-badge red">Inpatient RR Code Stroke: <strong>${DATA.hospital.codeStrokeNumber}</strong></span>
            <span class="hotline-badge blue">BIDMC Telestroke: <strong>${DATA.hospital.telestrokeNumbers.join(" / ")}</strong></span>
            <span class="hotline-badge amber">BILH / BIDMC Transfer Center: <strong>${DATA.hospital.transferCenterNumbers.join(" / ")}</strong></span>
          </div>
          <table class="ref-table">
            <thead><tr><th>Milestone</th><th>AJH Target</th></tr></thead>
            <tbody>
              ${DATA.timeTargets.map((t) => `<tr><td>${t.label}</td><td><strong>${t.display}</strong></td></tr>`).join("")}
            </tbody>
          </table>
        `
      },
      {
        title: "🚫 7 Absolute Contraindications to IV Thrombolysis (AJH)",
        html: `
          <ol style="padding-left:20px;font-size:0.9rem;">
            ${DATA.absoluteContraindications.map((c) => `<li style="margin-bottom:6px;"><strong>(${c.roman})</strong> ${c.text}</li>`).join("")}
          </ol>
        `
      },
      {
        title: "⚖️ Disabling vs Non-Disabling Symptoms & LVO Syndrome",
        html: `
          <div class="three-col">
            <div class="safety-mini-card">
              <h4 style="color:#4ade80;">Disabling Symptoms / Deficits</h4>
              <ul>${DATA.symptomsClassification.disabling.map((s) => `<li>${s}</li>`).join("")}</ul>
            </div>
            <div class="safety-mini-card">
              <h4 style="color:#fcd34d;">Non-Disabling Symptoms</h4>
              <ul>${DATA.symptomsClassification.nonDisabling.map((s) => `<li>${s}</li>`).join("")}</ul>
            </div>
            <div class="safety-mini-card">
              <h4 style="color:#fca5a5;">Large Vessel Occlusion (LVO) Syndrome</h4>
              <ul>${DATA.symptomsClassification.lvoSyndrome.map((s) => `<li>${s}</li>`).join("")}</ul>
            </div>
          </div>
        `
      },
      {
        title: "💉 Quick Notes ~ TNK (ED & ICU Omnicell Kit)",
        html: `
          <div class="three-col">
            <div class="safety-mini-card">
              <h4>Kit Contents</h4>
              <ul>${DATA.tnkProtocol.kitContents.map((x) => `<li>${x}</li>`).join("")}</ul>
            </div>
            <div class="safety-mini-card">
              <h4>Reconstitution (5 mg/mL)</h4>
              <ol style="padding-left:18px;font-size:0.84rem;">${DATA.tnkProtocol.reconstitutionSteps.map((x) => `<li style="margin-bottom:4px;">${x}</li>`).join("")}</ol>
            </div>
            <div class="safety-mini-card">
              <h4>Administration (0.25 mg/kg, Max 25 mg)</h4>
              <ol style="padding-left:18px;font-size:0.84rem;">${DATA.tnkProtocol.administrationSteps.map((x) => `<li style="margin-bottom:4px;">${x}</li>`).join("")}</ol>
            </div>
          </div>
        `
      },
      {
        title: "👥 Inpatient Rapid Response Code Stroke Team Responsibilities (All 7 Roles)",
        html: `
          <div class="role-grid">
            ${DATA.roles.map((r) => `
              <div class="role-card" style="border-top:3px solid ${r.color};">
                <h4 style="color:${r.color};">${r.name}</h4>
                <ul>${r.duties.map((d) => `<li>${d}</li>`).join("")}</ul>
              </div>
            `).join("")}
          </div>
        `
      }
    ];

    const filtered = q
      ? sections.filter((s) => (s.title + " " + s.html).toLowerCase().includes(q))
      : sections;

    container.innerHTML = filtered.length
      ? filtered.map((s) => `<div class="ref-section"><h3>${s.title}</h3>${s.html}</div>`).join("")
      : `<div class="card"><p class="muted">No protocol items match "<strong>${filter}</strong>".</p></div>`;
  }

  document.getElementById("refSearchInput").addEventListener("input", (e) => {
    renderReference(e.target.value);
  });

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

  // --------------------------------------------------------------------------
  // INITIALIZE ALL MODULES
  // --------------------------------------------------------------------------
  updateGlobalProgressUI();
  renderCaseGrid();
  generateTnkPatient();
  renderTnkSequencer();
  renderTnkSafetyCards();
  initTsDrill();
  renderYaleCases();
  renderNihss();
  renderReference();
})();
