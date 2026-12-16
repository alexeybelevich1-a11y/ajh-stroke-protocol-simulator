// ============================================================================
// AJH StrokeSim — Anna Jaques Hospital (Beth Israel Lahey Health)
// Structured Protocol Data extracted directly from AJH Stroke Program binder
// ============================================================================

window.AJH_DATA = {
  hospital: {
    name: "Anna Jaques Hospital",
    system: "Beth Israel Lahey Health",
    program: "AJH Stroke Program",
    codeStrokeNumber: "#444",
    codeStrokeAnnouncement: 'Inpatient Rapid Response Code Stroke (Unit & Room Number)',
    telestrokeNumbers: ["(617) 667-9000", "(978) 667-9000"],
    transferCenterNumbers: ["(617) 278-7777", "(978) 278-7777"],
    transferCenterFlowchartAlt: "(617) 278-7733"
  },

  timeTargets: [
    { id: "md", label: "Door (Code Stroke) to MD Assessment", targetMin: 10, display: "≤ 10 min", critical: true },
    { id: "transport", label: "Transport to CT Initiation", targetMin: 15, display: "≤ 15 min", critical: false },
    { id: "ct", label: "Door (Code Stroke) to CT", targetMin: 25, display: "≤ 25 min", critical: true },
    { id: "ct_results", label: "Door (Code Stroke) to CT Results", targetMin: 45, display: "≤ 45 min", critical: true },
    { id: "ecg", label: "Door (Code Stroke) to ECG Completion", targetMin: 45, display: "≤ 45 min", critical: false },
    { id: "labs", label: "Door (Code Stroke) to Lab Results", targetMin: 45, display: "≤ 45 min", critical: false },
    { id: "tnk", label: "Door (Code Stroke) to Needle (TNK)", targetMin: 60, idealMin: 45, display: "≤ 60 min (Ideal ≤ 45 min)", critical: true },
    { id: "lvo", label: "Door (Code Stroke) to Transfer (LVO)", targetMin: 90, display: "≤ 90 min", critical: true },
    { id: "ich", label: "Door (Code Stroke) to Transfer (Non-Traumatic ICH)", targetMin: 120, display: "≤ 120 min", critical: true }
  ],

  absoluteContraindications: [
    { id: "doac", roman: "i", text: "Recent use of DOACs (apixaban, rivaroxaban, dabigatran, edoxaban, or betrixaban) within 48 hours from LKW" },
    { id: "warfarin", roman: "ii", text: "Patients on warfarin with INR > 1.7" },
    { id: "lmwh", roman: "iii", text: "Use of therapeutic low molecular weight heparin (LMWH) at the time of stroke-onset" },
    { id: "trauma_stroke", roman: "iv", text: "Serious head trauma or history of ischemic stroke in the previous 3 months" },
    { id: "ich_hx", roman: "v", text: "Previous history of non-traumatic, spontaneous ICH or recent history of any ICH" },
    { id: "platelets", roman: "vi", text: "Known history or lab evidence of thrombocytopenia (platelet count < 100,000/mm³)" },
    { id: "surgery_bleed", roman: "vii", text: "Recent major surgery or bleeding (requiring blood transfusion)" }
  ],

  symptomsClassification: {
    disabling: [
      "Arm or leg weakness",
      "Hand weakness",
      "Language difficulties (aphasia)",
      "Vision loss (hemianopia)",
      "Gait ataxia / inability to walk"
    ],
    nonDisabling: [
      "Isolated sensory changes",
      "Isolated facial droop",
      "Isolated or resolving vertigo",
      "Isolated ptosis",
      "Isolated dysarthria"
    ],
    lvoSyndrome: [
      "Dense hemiparesis or hemiplegia with or without associated aphasia or neglect (lack of self-awareness of neurological deficits or failure to identify own hand)",
      "Head and/or gaze (eye) deviation away from the hemiparetic side"
    ]
  },

  tnkProtocol: {
    kitLocation: "ED & ICU Omnicell",
    kitContents: [
      "Tenecteplase (TNK) 25 mg Vial (1)",
      "Sterile Water 5.2 mL (Supplied) (1)",
      "0.9% NS 10 mL Flush Syringes (2)",
      "10 mL Syringe (1)",
      "5 mL Syringe (1)",
      "Blunt Fill Needles (3)",
      "4 Alcohol Wipes",
      "TNK Dosing Reference Chart"
    ],
    priorChecklist: [
      "Obtain actual patient weight (kg)",
      "Assure at least 1 patent IV",
      "Check VS within 5 minutes of IV bolus (notify MD if SBP > 180 or DBP > 105)",
      "Make sure PT/INR is drawn if patient on anticoagulants or heparin",
      "Make sure provider obtained and documented verbal consent"
    ],
    reconstitutionSteps: [
      "Using 10 mL syringe, withdraw 5.2 mL Sterile Water",
      "Inject 5.2 mL Sterile Water into TNK 25 mg vial",
      "Gently swirl until contents are dissolved and bubbles dissipate (DO NOT SHAKE)",
      "Reconstituted solution concentration is 5 mg/mL"
    ],
    administrationSteps: [
      "Using 5 mL syringe, withdraw ordered dose (0.25 mg/kg; Max dose 25 mg = 5 mL)",
      "Flush IV with 10 mL 0.9% NS",
      "Administer IV TNK bolus over 5 seconds",
      "Flush IV with 10 mL 0.9% NS"
    ],
    postMonitoring: [
      "Within 5 minutes prior to TNK administration",
      "Every 15 minutes × 8 (2 hours)",
      "Every 30 minutes × 12 (6 hours)",
      "Every 1 hour × 16 (16 hours), then per hospitalist order/unit policy"
    ],
    notifyMdImmediately: [
      "SBP > 180 or < 100 mmHg, or DBP > 105 or < 70 mmHg",
      "Any symptoms suggestive of angioedema or intracerebral hemorrhage (severe headache, acute HTN, nausea, vomiting, or worsening neuro exam)",
      "Monitor for bleeding for 24 hours s/p administration (IV sites, gums, skin, emesis, urine, stool)"
    ]
  },

  roles: [
    {
      id: "hospitalist",
      name: "Hospitalist",
      color: "#38bdf8",
      duties: [
        "Evaluate patient & confirm Code Stroke Activation (Goal ≤ 10 min)",
        "Assess & document NIHSS and time performed (do NOT delay imaging)",
        "Enter 'Code Stroke Panel' order set in Epic",
        "Consult Intensivist early if patient may need ICU level of care",
        "Follow BIDMC TeleStroke Activation Flowchart; if activating, instruct UC/RN to call (617) 667-9000 with your callback number",
        "Accompany patient to CT scan and remain in CT if TeleStroke is activated",
        "Communicate with BIDMC TeleStroke Neurologist via phone then video regarding plan of care",
        "If TNK recommended: obtain/document verbal consent, order TNK & 'Stroke Post-Thrombolytic Order Panel' in Epic",
        "If NOT a TNK candidate: document reason why in EMR; call BILH Transfer Center if transfer needed",
        "If CT reveals hemorrhagic stroke: place 'Intraparenchymal Hemorrhage Order Set (non-traumatic)' & call BILH Transfer Center (617-278-7777)",
        "If CTA reveals LVO: activate BIDMC TeleStroke if not yet activated & prepare for immediate transfer (≤ 90 min)",
        "If canceling Code Stroke: must document reason why in patient record",
        "Complete 'Stroke Event Note' in Epic; keep patient NPO (including meds) until Dysphagia Screen passed or SLP cleared"
      ]
    },
    {
      id: "primary_rn",
      name: "Primary RN",
      color: "#34d399",
      duties: [
        "Perform BEFAST; any +1 abnormal finding or focal neuro deficit with LKW ≤ 4.5h -> notify Charge RN & activate via #444",
        "Open Flow Sheets in Epic ('Code Stroke' tab) & document BEFAST, LKW time, and symptom onset time",
        "Perform full set of VS and POC glucose (may delegate to PCA or another RN)",
        "Assess and maintain ABCs (O2 sat goal ≥ 94%) and keep HOB at 30°",
        "Give report to Rapid Response Stroke Team (Hospitalist, ICU RN, Supervisor, RT)",
        "Ensure patient has patent IV and actual weight documented in EHR",
        "Assist transfer to stretcher & place portable cardiac monitor",
        "Ensure Hospitalist utilizes 'Code Stroke' order panel",
        "Travel with patient to CT scan & give bedside report if moving to Tele or ICU",
        "Keep patient NPO (including medications) until Dysphagia Screen is passed"
      ]
    },
    {
      id: "icu_rn",
      name: "ICU RN",
      color: "#f472b6",
      duties: [
        "Respond to Inpatient RR Code Stroke with TNK Kit (from ICU Omnicell)",
        "Perform/document BEFAST in EMR and collaborate with Primary RN",
        "Accompany patient to CT on stretcher and cardiac monitor",
        "Establish secondary IV (if needed) and draw labs in CT",
        "Ensure Hospitalist follows BIDMC TeleStroke Activation Flowchart",
        "Assist BIDMC TeleStroke Neurologist with neuro exam in CT",
        "If TNK ordered: follow TNK Clinical Practice Guideline (reconstitution, 5-sec bolus, post-TNK monitoring q15m×2h, q30m×6h, q1h×16h)",
        "Admit patient to ICU level of care s/p TNK until stat transfer to BIDMC occurs",
        "Maintain NPO (including meds) until Dysphagia Screen is passed"
      ]
    },
    {
      id: "supervisor",
      name: "Nursing Supervisor",
      color: "#fbbf24",
      duties: [
        "Respond to Inpatient RR Code Stroke, utilize Code Stroke Checklist, and assume role of Team Leader",
        "Determine if TeleStroke will be consulted",
        "Deliver TeleStroke Camera from ED to CT if applicable",
        "Facilitate patient transfer to ICU or Tele (if medically stable and TNK not given)",
        "Collaborate with Hospitalist if no ICU/Tele beds are available"
      ]
    },
    {
      id: "pca",
      name: "PCA",
      color: "#a78bfa",
      duties: [
        "Assist with patient care under direction of Primary RN and ICU RN",
        "Check VS and POC glucose when delegated by Primary RN",
        "Place patient on a stretcher / pronation mat as directed",
        "Place patient on portable cardiac monitor"
      ]
    },
    {
      id: "rt",
      name: "Respiratory Therapist",
      color: "#60a5fa",
      duties: [
        "Respond to Code Stroke and collaborate with Hospitalist, ICU RN, and Primary RN",
        "Perform respiratory assessment and airway/oxygenation interventions as indicated (O2 sat goal ≥ 94%)"
      ]
    },
    {
      id: "transport",
      name: "Transport",
      color: "#94a3b8",
      duties: [
        "Respond to Code Stroke with stretcher",
        "Assist in transporting patient to CT when transport is available"
      ]
    }
  ],

  nihssItems: [
    {
      id: "1a",
      title: "1A. Level of Consciousness",
      note: "If full evaluation is prevented by ET tube, language barrier, or orotracheal trauma, the investigator must choose a response.",
      options: [
        { score: 0, label: "0 — Alert, keenly responsive" },
        { score: 1, label: "1 — Not alert; arousable by minor stimulation to obey, answer, or respond" },
        { score: 2, label: "2 — Not alert; requires repeated stimulation to attend, or obtunded requiring strong/painful stimulation" },
        { score: 3, label: "3 — Responds only with reflex motor or autonomic effects, or totally unresponsive, flaccid, areflexic" }
      ]
    },
    {
      id: "1b",
      title: "1B. LOC Questions (Month & Age)",
      note: "Ask the patient for the current month and their age.",
      options: [
        { score: 0, label: "0 — Answers both questions correctly" },
        { score: 1, label: "1 — Answers one question correctly" },
        { score: 2, label: "2 — Answers neither question correctly" }
      ]
    },
    {
      id: "1c",
      title: "1C. LOC Commands",
      note: "Ask patient to open/close eyes, and grip/release non-paretic hand. Only first attempt is scored.",
      options: [
        { score: 0, label: "0 — Performs both tasks correctly" },
        { score: 1, label: "1 — Performs one task correctly" },
        { score: 2, label: "2 — Performs neither task correctly" }
      ]
    },
    {
      id: "2",
      title: "2. Best Gaze (Horizontal Only)",
      note: "Only test horizontal eye movement.",
      options: [
        { score: 0, label: "0 — Normal" },
        { score: 1, label: "1 — Partial gaze palsy (abnormal in one/both eyes, but forced deviation or total gaze paresis not present)" },
        { score: 2, label: "2 — Forced deviation, or total gaze paresis not overcome by oculocephalic maneuver" }
      ]
    },
    {
      id: "3",
      title: "3. Visual Fields",
      note: "Test upper and lower quadrants by confrontation.",
      options: [
        { score: 0, label: "0 — No visual loss" },
        { score: 1, label: "1 — Partial hemianopia (Quadrantanopia)" },
        { score: 2, label: "2 — Complete hemianopia" },
        { score: 3, label: "3 — Bilateral hemianopia (blind including cortical blindness)" }
      ]
    },
    {
      id: "4",
      title: "4. Facial Palsy",
      note: "Ask patient to show teeth, raise eyebrows, and close eyes.",
      options: [
        { score: 0, label: "0 — Normal symmetrical movements" },
        { score: 1, label: "1 — Minor paralysis (flattening of nasolabial fold, asymmetry on smiling)" },
        { score: 2, label: "2 — Partial paralysis (total or near-total paralysis of lower face)" },
        { score: 3, label: "3 — Complete paralysis of one or both sides (absence of movement in upper and lower face)" }
      ]
    },
    {
      id: "5a",
      title: "5A. Motor Arm — Left",
      note: "Extend arms (palms down) 90° sitting or 45° supine. Drift scored if arm falls before 10 seconds.",
      options: [
        { score: 0, label: "0 — No drift; holds for full 10 seconds" },
        { score: 1, label: "1 — Drift before 10 seconds; does not hit bed/support" },
        { score: 2, label: "2 — Some effort against gravity; drifts down to bed" },
        { score: 3, label: "3 — No effort against gravity; limb falls" },
        { score: 4, label: "4 — No movement" },
        { score: 0, un: true, label: "UN — Untestable (amputation or joint fusion)" }
      ]
    },
    {
      id: "5b",
      title: "5B. Motor Arm — Right",
      note: "Extend arms (palms down) 90° sitting or 45° supine. Drift scored if arm falls before 10 seconds.",
      options: [
        { score: 0, label: "0 — No drift; holds for full 10 seconds" },
        { score: 1, label: "1 — Drift before 10 seconds; does not hit bed/support" },
        { score: 2, label: "2 — Some effort against gravity; drifts down to bed" },
        { score: 3, label: "3 — No effort against gravity; limb falls" },
        { score: 4, label: "4 — No movement" },
        { score: 0, un: true, label: "UN — Untestable (amputation or joint fusion)" }
      ]
    },
    {
      id: "6a",
      title: "6A. Motor Leg — Left",
      note: "Hold leg at 30° supine. Drift assessed if leg falls before 5 seconds.",
      options: [
        { score: 0, label: "0 — No drift; holds 30° for full 5 seconds" },
        { score: 1, label: "1 — Drift before 5 seconds; does not hit bed" },
        { score: 2, label: "2 — Some effort against gravity; falls to bed by 5 seconds" },
        { score: 3, label: "3 — No effort against gravity; falls to bed immediately" },
        { score: 4, label: "4 — No movement" },
        { score: 0, un: true, label: "UN — Untestable (amputation or joint fusion)" }
      ]
    },
    {
      id: "6b",
      title: "6B. Motor Leg — Right",
      note: "Hold leg at 30° supine. Drift assessed if leg falls before 5 seconds.",
      options: [
        { score: 0, label: "0 — No drift; holds 30° for full 5 seconds" },
        { score: 1, label: "1 — Drift before 5 seconds; does not hit bed" },
        { score: 2, label: "2 — Some effort against gravity; falls to bed by 5 seconds" },
        { score: 3, label: "3 — No effort against gravity; falls to bed immediately" },
        { score: 4, label: "4 — No movement" },
        { score: 0, un: true, label: "UN — Untestable (amputation or joint fusion)" }
      ]
    },
    {
      id: "7",
      title: "7. Limb Ataxia",
      note: "Finger-to-nose and heel-shin with eyes open. Absent if patient cannot understand or is paralyzed.",
      options: [
        { score: 0, label: "0 — Absent" },
        { score: 1, label: "1 — Present in one limb" },
        { score: 2, label: "2 — Present in two limbs" },
        { score: 0, un: true, label: "UN — Untestable (amputation or joint fusion)" }
      ]
    },
    {
      id: "8",
      title: "8. Sensory",
      note: "Pinprick sensation or grimace/withdrawal to noxious stimulus. Score 2 only if severe/total loss clearly demonstrated.",
      options: [
        { score: 0, label: "0 — Normal; no sensory loss" },
        { score: 1, label: "1 — Mild-to-moderate sensory loss (dull/less sharp, aware of being touched)" },
        { score: 2, label: "2 — Severe or total sensory loss (not aware of being touched in face, arm, and leg)" }
      ]
    },
    {
      id: "9",
      title: "9. Best Language",
      note: "Cookie Theft picture, naming sheet (glove, key, cactus, chair, feather, hammock), and sentences. Coma automatically scores 3.",
      options: [
        { score: 0, label: "0 — No aphasia" },
        { score: 1, label: "1 — Mild-to-moderate aphasia" },
        { score: 2, label: "2 — Severe aphasia" },
        { score: 3, label: "3 — Mute, global aphasia" }
      ]
    },
    {
      id: "10",
      title: "10. Dysarthria",
      note: 'Read/repeat: MAMA, TIP-TOP, FIFTY-FIFTY, THANKS, HUCKLEBERRY, BASEBALL PLAYER; "You know how", "Down to earth", "I got home from work", "Near the table in the dining room", "They heard him speak on the radio last night."',
      options: [
        { score: 0, label: "0 — Normal" },
        { score: 1, label: "1 — Mild-to-moderate dysarthria (slurs some words, understood with some difficulty)" },
        { score: 2, label: "2 — Severe dysarthria (unintelligible or mute)" },
        { score: 0, un: true, label: "UN — Untestable (intubated or physical barrier)" }
      ]
    },
    {
      id: "11",
      title: "11. Extinction and Inattention (Neglect)",
      note: "Bilateral simultaneous visual/tactile stimulation.",
      options: [
        { score: 0, label: "0 — No abnormality" },
        { score: 1, label: "1 — Visual, tactile, auditory, spatial, or personal inattention, or extinction in one modality" },
        { score: 2, label: "2 — Profound hemi-inattention or extinction to >1 modality; does not recognize own hand" }
      ]
    }
  ]
};
