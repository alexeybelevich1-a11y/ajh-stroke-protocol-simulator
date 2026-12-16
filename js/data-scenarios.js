// ============================================================================
// AJH StrokeSim — Concise, High-Signal Clinical Scenarios & Drills
// Grounded in Anna Jaques Hospital (Beth Israel Lahey Health) Stroke Protocols
// ============================================================================

window.AJH_SCENARIOS = {
  codeStrokeCases: [
    {
      id: "case-tnk-classic",
      blindTitle: "Case 1",
      blindMeta: "Med-Surg 3B • 72F",
      title: "Acute Ischemic Stroke — TNK",
      subtitle: "LKW 45m • Right weakness & aphasia",
      difficulty: "Core",
      roles: ["Hospitalist", "Primary RN", "ICU RN", "Supervisor"],
      patient: {
        name: "Margaret O., 72F",
        unit: "Med-Surg 3B",
        weightKg: 80,
        lkw: "45 min ago",
        bp: "168/92",
        hr: "88",
        spo2: "96%",
        glucose: "134",
        exam: "Right facial droop, right arm drift, expressive aphasia (NIHSS 10).",
        details: "PMH: HTN, DM2, CAP. Meds: Lisinopril, Metformin, Ceftriaxone, SQ Heparin ppx. No contraindications."
      },
      steps: [
        {
          timeDelta: 2,
          milestone: "0–5 min",
          prompt: "Sudden right weakness & aphasia (LKW 45m). First action?",
          options: [
            {
              text: "BEFAST → Call #444 Code Stroke → VS/Glucose, HOB 30°, NPO",
              correct: true,
              timePenalty: 0,
              feedback: "Correct! Any +1 BEFAST or focal deficit ≤4.5h triggers #444 Code Stroke, VS + POC glucose, O2 ≥94%, HOB 30°, and strict NPO."
            },
            {
              text: "Recheck in 15 min to see if symptoms resolve",
              correct: false,
              timePenalty: 15,
              feedback: "Never wait 15 min! Activate #444 immediately and keep patient NPO."
            },
            {
              text: "Call BIDMC Telestroke (617-667-9000) before calling #444",
              correct: false,
              timePenalty: 8,
              feedback: "Call #444 first to activate the inpatient Code Stroke pathway (MD assessment ≤10 min)."
            }
          ]
        },
        {
          timeDelta: 6,
          milestone: "MD ≤ 10 min",
          prompt: "NIHSS 10 (disabling), LKW 45m, no contraindications. Next step?",
          options: [
            {
              text: "Order 'Code Stroke Panel' (CT + CTA) & activate Telestroke EN ROUTE to CT",
              correct: true,
              timePenalty: 0,
              feedback: "Spot on! LKW <4.5h + disabling symptoms + no contraindications = Activate Telestroke EN ROUTE to CT (617-667-9000)."
            },
            {
              text: "Wait for Radiology CTA read before calling Telestroke",
              correct: false,
              timePenalty: 14,
              feedback: "Too slow! Waiting for CTA is only for non-disabling symptoms or contraindications without LVO syndrome."
            },
            {
              text: "Hold CT transport until formal lab results return",
              correct: false,
              timePenalty: 18,
              feedback: "Never delay imaging for labs! Only POC glucose is needed first."
            }
          ]
        },
        {
          roleTag: "Hospitalist",
          timeDelta: 12,
          milestone: "CT ≤ 25 min",
          prompt: "CT negative for bleed. Telestroke recommends TNK. Weight 80 kg, BP 172/96. Pre-TNK step?",
          options: [
            {
              text: "Verify BP <180/105 & patent IV, get verbal consent, order 20 mg (4 mL) TNK + Post-Thrombolytic Panel",
              correct: true,
              timePenalty: 0,
              feedback: "Perfect! 80 kg × 0.25 mg/kg = 20 mg (4.0 mL at 5 mg/mL). BP 172/96 is below the 180/105 trigger."
            },
            {
              text: "Give IV labetalol to drop BP <140/90, then give max 25 mg TNK",
              correct: false,
              timePenalty: 10,
              feedback: "Don't overtreat BP <180/105, and dose is 0.25 mg/kg (20 mg), not 25 mg!"
            },
            {
              text: "Give sip of water and obtain written signed consent",
              correct: false,
              timePenalty: 8,
              feedback: "Strict NPO until Dysphagia Screen! Provider obtains & documents VERBAL consent."
            }
          ]
        },
        {
          roleTag: "ICU RN",
          timeDelta: 8,
          milestone: "Needle ≤ 45–60 min",
          prompt: "How do you reconstitute & give 20 mg (4.0 mL) TNK?",
          options: [
            {
              text: "5.2 mL Sterile Water → Gently swirl (NO SHAKE) → 10 mL NS flush → 5-sec bolus → 10 mL NS flush",
              correct: true,
              timePenalty: 0,
              feedback: "Textbook AJH TNK! 5.2 mL sterile water = 5 mg/mL. Gentle swirl, 5-second IV bolus, 10 mL NS flush before & after."
            },
            {
              text: "10 mL NS → Shake vigorously → Infuse over 60 min",
              correct: false,
              timePenalty: 12,
              feedback: "Never shake, only use 5.2 mL Sterile Water, and push over 5 seconds (not 60 min)."
            },
            {
              text: "5.2 mL Sterile Water → Swirl → Slow 2-min push without flushing",
              correct: false,
              timePenalty: 5,
              feedback: "Must flush 10 mL NS before & after, and push bolus over 5 seconds."
            }
          ]
        },
        {
          roleTag: "ICU RN & Hospitalist",
          timeDelta: 5,
          milestone: "Post-TNK Care",
          prompt: "TNK complete! What is the post-TNK monitoring schedule & MD alert trigger?",
          options: [
            {
              text: "ICU care • q15m×2h, q30m×6h, q1h×16h • Call MD if BP >180/105 or <100/70, angioedema, or ICH signs",
              correct: true,
              timePenalty: 0,
              feedback: "Mastered! Also monitor bleeding × 24h (IV sites, gums, skin, emesis, urine, stool) and complete Stroke Event Note."
            },
            {
              text: "Return to Med-Surg on q4h vitals & start oral aspirin",
              correct: false,
              timePenalty: 10,
              feedback: "Post-TNK requires ICU level of care, strict q15m/q30m/q1h neuro/VS checks, and NPO until dysphagia screen."
            }
          ]
        }
      ]
    },

    {
      id: "case-lvo-doac",
      blindTitle: "Case 2",
      blindMeta: "Telemetry 2A • 79M",
      title: "LVO on Apixaban — No TNK",
      subtitle: "LKW 2.5h • Dense hemiplegia + gaze deviation",
      difficulty: "Intermediate",
      roles: ["Hospitalist", "ICU RN"],
      patient: {
        name: "Robert K., 79M",
        unit: "Telemetry 2A",
        weightKg: 88,
        lkw: "2.5 hrs ago",
        bp: "162/88",
        hr: "94 AFib",
        spo2: "95%",
        glucose: "118",
        exam: "Dense left hemiplegia, forced right gaze deviation, left neglect (NIHSS 17).",
        details: "PMH: AFib, CHF. Meds: Apixaban 5 mg BID (last dose 10 hours ago!)."
      },
      steps: [
        {
          roleTag: "Hospitalist",
          timeDelta: 7,
          milestone: "≤ 10 min",
          prompt: "Took Apixaban 10h ago + dense left hemiplegia & right gaze deviation. Assessment?",
          options: [
            {
              text: "Absolute TNK contraindication (DOAC <48h) + LVO syndrome",
              correct: true,
              timePenalty: 0,
              feedback: "Exact! DOAC within 48h from LKW rules out TNK, and dense hemiplegia + gaze deviation = classic LVO syndrome."
            },
            {
              text: "TNK eligible since Apixaban was >6h ago",
              correct: false,
              timePenalty: 10,
              feedback: "AJH cutoff for DOACs is within 48 hours from LKW."
            },
            {
              text: "Cancel Code Stroke since he can't get TNK",
              correct: false,
              timePenalty: 20,
              feedback: "Never cancel! LVO patients still need STAT thrombectomy transfer (≤90 min)."
            }
          ]
        },
        {
          roleTag: "Hospitalist",
          timeDelta: 6,
          milestone: "Telestroke Timing",
          prompt: "LKW <4.5h, TNK contraindicated, LVO syndrome present. When to activate Telestroke?",
          options: [
            {
              text: "Activate Telestroke when patient is IN THE CT SCANNER",
              correct: true,
              timePenalty: 0,
              feedback: "Exact BIDMC Flowchart! Contraindication + LVO syndrome = Activate Telestroke IN THE CT SCANNER."
            },
            {
              text: "No Telestroke — routine neurology consult",
              correct: false,
              timePenalty: 15,
              feedback: "LVO syndrome within 24h requires urgent Telestroke activation!"
            }
          ]
        },
        {
          roleTag: "Hospitalist",
          timeDelta: 18,
          milestone: "LVO Transfer ≤ 90 min",
          prompt: "CTA confirms Right M1 LVO. Telestroke advises thrombectomy. Next step?",
          options: [
            {
              text: "Call BILH Transfer Center (617-278-7777), target departure ≤90 min, document why no TNK + Stroke Event Note",
              correct: true,
              timePenalty: 0,
              feedback: "Spot on! LVO transfer target is ≤90 min, and AJH requires documenting why patient is not a TNK candidate."
            },
            {
              text: "Give half-dose TNK before transfer",
              correct: false,
              timePenalty: 15,
              feedback: "Never! Apixaban <48h is an absolute contraindication."
            }
          ]
        }
      ]
    },

    {
      id: "case-ich",
      blindTitle: "Case 3",
      blindMeta: "Med-Surg 2B • 64M",
      title: "Hemorrhagic Stroke (ICH)",
      subtitle: "LKW 30m • Thunderclap HA • Warfarin INR 2.8",
      difficulty: "Intermediate",
      roles: ["Hospitalist", "Primary RN", "ICU RN"],
      patient: {
        name: "David M., 64M",
        unit: "Med-Surg 2B",
        weightKg: 92,
        lkw: "30 min ago",
        bp: "208/114",
        hr: "76",
        spo2: "97%",
        glucose: "148",
        exam: "Severe headache, vomiting, drowsy, left hemiparesis.",
        details: "PMH: HTN, Mechanical Valve. Meds: Warfarin (INR 2.8)."
      },
      steps: [
        {
          roleTag: "Team",
          timeDelta: 8,
          milestone: "Pre-CT Check",
          prompt: "Drowsy, BP 208/114, INR 2.8. Key AJH flowchart check before CT?",
          options: [
            {
              text: "Check hemodynamic/airway stability (ICU first if unstable; otherwise Stat CT on monitor with MD + Primary/ICU RN)",
              correct: true,
              timePenalty: 0,
              feedback: "Correct! AJH Flow Chart asks: 'Is patient hemodynamically stable?' If No → ICU to stabilize before CT."
            },
            {
              text: "Skip CT and give IV TNK immediately",
              correct: false,
              timePenalty: 20,
              feedback: "Never give TNK without CT, and Warfarin INR >1.7 is an absolute contraindication!"
            }
          ]
        },
        {
          roleTag: "Hospitalist",
          timeDelta: 15,
          milestone: "ICH Transfer ≤ 120 min",
          prompt: "CT reveals acute right basal ganglia ICH! Exact AJH action?",
          options: [
            {
              text: "Place 'IPH Order Set (non-traumatic)', call BILH Transfer Center (617-278-7777), target departure ≤120 min + IV reversal",
              correct: true,
              timePenalty: 0,
              feedback: "Exact AJH protocol! IPH Order Set + BILH Transfer Center + ≤120 min ICH transfer target + BILH Antithrombotic Reversal CPG."
            },
            {
              text: "Admit to Telemetry and give oral Vitamin K with water",
              correct: false,
              timePenalty: 20,
              feedback: "Strict NPO! ICH requires IPH Order Set, IV reversal, and STAT transfer ≤120 min."
            }
          ]
        }
      ]
    },

    {
      id: "case-wakeup-lvo",
      blindTitle: "Case 4",
      blindMeta: "Obs 104 • 68F",
      title: "Wake-Up Stroke (LKW 9h)",
      subtitle: "Extended window • Dense weakness & aphasia",
      difficulty: "Intermediate",
      roles: ["Hospitalist", "ICU RN"],
      patient: {
        name: "Elena R., 68F",
        unit: "Obs 104",
        weightKg: 70,
        lkw: "9 hrs ago",
        bp: "156/84",
        hr: "82",
        spo2: "98%",
        glucose: "105",
        exam: "Global aphasia, dense right hemiparesis, left gaze preference (NIHSS 15).",
        details: "PMH: HTN, Smoker. Meds: Amlodipine."
      },
      steps: [
        {
          roleTag: "Hospitalist",
          timeDelta: 6,
          milestone: "4.5–24h Window",
          prompt: "LKW 9 hours + LVO syndrome (dense hemiparesis + gaze preference). Plan?",
          options: [
            {
              text: "Stat CT + CTA & activate Telestroke IN THE CT SCANNER",
              correct: true,
              timePenalty: 0,
              feedback: "Exact! LKW 4.5–24h + LVO syndrome = Stat CT + CTA + Activate Telestroke IN THE CT SCANNER."
            },
            {
              text: "Outside 4.5h window — skip Telestroke, routine MRI later",
              correct: false,
              timePenalty: 25,
              feedback: "Thrombectomy window goes up to 24 hours from LKW!"
            }
          ]
        },
        {
          roleTag: "Hospitalist",
          timeDelta: 19,
          milestone: "Transfer Target",
          prompt: "CTA confirms Left ICA LVO. What is the AJH Door-to-Transfer target?",
          options: [
            {
              text: "≤ 90 minutes (LVO target)",
              correct: true,
              timePenalty: 0,
              feedback: "Correct! LVO transfer ≤90 min (vs ≤120 min for non-traumatic ICH)."
            },
            {
              text: "≤ 120 minutes",
              correct: false,
              timePenalty: 5,
              feedback: "120 min is for ICH. LVO transfer target is ≤90 min!"
            }
          ]
        }
      ]
    },

    {
      id: "case-mimic-nondisabling",
      blindTitle: "Case 5",
      blindMeta: "Med-Surg 3A • 58M",
      title: "Non-Disabling & Cancel Rule",
      subtitle: "LKW 2h • Isolated facial droop • Mimic check",
      difficulty: "Tricky",
      roles: ["Hospitalist", "Primary RN"],
      patient: {
        name: "Thomas B., 58M",
        unit: "Med-Surg 3A",
        weightKg: 84,
        lkw: "2 hrs ago",
        bp: "144/82",
        hr: "98",
        spo2: "97%",
        glucose: "Pending",
        exam: "Isolated mild left facial droop & fingertip tingling (NIHSS 2). Normal strength & speech.",
        details: "PMH: DM2 on insulin, HTN."
      },
      steps: [
        {
          roleTag: "Primary RN",
          timeDelta: 3,
          milestone: "≤ 10 min",
          prompt: "Mandatory bedside POC test within 10 min to rule out stroke mimic?",
          options: [
            {
              text: "POC Fingerstick Glucose (plus BP, HR, RR, O2 Sat)",
              correct: true,
              timePenalty: 0,
              feedback: "Correct! Hypoglycemia is the #1 reversible stroke mimic."
            },
            {
              text: "Serum Troponin & D-Dimer",
              correct: false,
              timePenalty: 10,
              feedback: "Never delay for lab assays—check bedside POC glucose immediately."
            }
          ]
        },
        {
          roleTag: "Hospitalist",
          timeDelta: 6,
          milestone: "BIDMC Flowchart",
          prompt: "Glucose is 122. Isolated facial droop + isolated sensory change (NIHSS 2). Telestroke?",
          options: [
            {
              text: "Non-disabling → Stat CT + CTA & WAIT FOR CTA (activate only if LVO)",
              correct: true,
              timePenalty: 0,
              feedback: "Exact! Isolated facial droop & isolated sensory changes are NON-DISABLING → Wait for CTA."
            },
            {
              text: "Activate Telestroke en route to CT because LKW <4.5h",
              correct: false,
              timePenalty: 5,
              feedback: "En route activation requires SEVERE OR DISABLING symptoms."
            }
          ]
        },
        {
          roleTag: "Hospitalist",
          timeDelta: 5,
          milestone: "Cancel Rule",
          prompt: "If symptoms were hypoglycemia (resolved) and stroke/TIA is ruled out, what is required to cancel Code Stroke?",
          options: [
            {
              text: "Cancel RR Code Stroke AND document the reason why in the EMR",
              correct: true,
              timePenalty: 0,
              feedback: "Exact AJH rule! You must document the reason for cancellation in the patient record."
            },
            {
              text: "Verbal cancellation only — no documentation needed",
              correct: false,
              timePenalty: 5,
              feedback: "AJH requires documenting why the RR Code Stroke was canceled in the EMR."
            }
          ]
        }
      ]
    },

    {
      id: "case-post-tnk-bleed",
      blindTitle: "Case 6",
      blindMeta: "ICU Bed 4 • 75F",
      title: "Post-TNK Deterioration",
      subtitle: "45m post-TNK • BP 194/110 • Severe HA & vomiting",
      difficulty: "High-Stakes",
      roles: ["ICU RN", "Hospitalist"],
      patient: {
        name: "Sandra L., 75F",
        unit: "ICU Bed 4",
        weightKg: 68,
        lkw: "45m s/p TNK 17 mg",
        bp: "194/110",
        hr: "64",
        spo2: "96%",
        glucose: "140",
        exam: "Sudden severe headache, vomiting, somnolence, worsening right weakness.",
        details: "Received TNK 17 mg (3.4 mL) 45 min ago. Post-TNK protocol active."
      },
      steps: [
        {
          roleTag: "ICU RN",
          timeDelta: 2,
          milestone: "Immediate Alert",
          prompt: "BP 194/110 + severe headache + vomiting + worsening neuro exam. Action?",
          options: [
            {
              text: "Notify MD IMMEDIATELY (BP >180/105 + suspected ICH) & prep STAT Head CT",
              correct: true,
              timePenalty: 0,
              feedback: "Life-saving! Meets AJH red-star triggers: SBP >180, DBP >105, and ICH symptoms."
            },
            {
              text: "Give oral ondansetron & recheck in 15 min",
              correct: false,
              timePenalty: 15,
              feedback: "Never wait or give PO meds! Suspected symptomatic ICH requires immediate MD alert & STAT CT."
            }
          ]
        },
        {
          roleTag: "ICU RN",
          timeDelta: 3,
          milestone: "Bleeding Watch",
          prompt: "How long do you monitor post-TNK patients for bleeding, and where?",
          options: [
            {
              text: "24 hours: IV sites, gums, skin, emesis, urine, and stool",
              correct: true,
              timePenalty: 0,
              feedback: "Exact match to AJH Quick Notes ~ TNK!"
            },
            {
              text: "4 hours at the IV site only",
              correct: false,
              timePenalty: 5,
              feedback: "AJH requires 24-hour surveillance of IV sites, gums, skin, emesis, urine, and stool."
            }
          ]
        }
      ]
    }
  ],

  // --------------------------------------------------------------------------
  // TELESTROKE RAPID-FIRE FLASHCARDS (Compact tags + 1-line summary)
  // --------------------------------------------------------------------------
  telestrokeDrills: [
    { id: "td1", tags: ["LKW 1.5h", "NIHSS 9", "No Contraindications"], vignette: "Right arm/leg weakness + aphasia.", correct: "en_route", explanation: "LKW <4.5h + disabling + no contraindications → Activate EN ROUTE to CT." },
    { id: "td2", tags: ["LKW 2h", "NIHSS 16", "Rivaroxaban 18h ago"], vignette: "Dense left hemiplegia + right gaze deviation.", correct: "in_ct", explanation: "DOAC <48h rules out TNK, but LVO syndrome → Activate IN CT SCANNER." },
    { id: "td3", tags: ["LKW 11h", "NIHSS 14", "No Bleed Hx"], vignette: "Dense right hemiparesis + neglect.", correct: "in_ct", explanation: "LKW 4.5–24h + LVO syndrome → Activate IN CT SCANNER." },
    { id: "td4", tags: ["LKW 30h", "NIHSS 6", "Stable"], vignette: "Moderate left arm weakness.", correct: "no_telestroke", explanation: "LKW >24h → Telestroke NOT required; routine neuro consult." },
    { id: "td5", tags: ["LKW 2h", "NIHSS 1", "No Contraindications"], vignette: "Isolated mild facial droop only.", correct: "wait_cta", explanation: "Isolated facial droop = Non-disabling → Wait for CTA." },
    { id: "td6", tags: ["LKW 3h", "NIHSS 0", "Resolved"], vignette: "Symptoms completely resolved on arrival (TIA).", correct: "wait_cta", explanation: "TIA / NIHSS 0 → Wait for CTA; activate only if LVO." },
    { id: "td7", tags: ["LKW 1h", "NIHSS 7", "Warfarin INR 2.1"], vignette: "Aphasia + right hand weakness. No gaze deviation or dense hemiplegia.", correct: "wait_cta", explanation: "Warfarin INR >1.7 rules out TNK; no LVO syndrome → Wait for CTA." },
    { id: "td8", tags: ["LKW 2h", "CT Result", "Acute Bleed"], vignette: "CT Head shows acute right thalamic hemorrhage.", correct: "transfer_bleed", explanation: "CT shows bleed → Call BIDMC/BILH Transfer Center (≤120 min) + IPH Order Set." },
    { id: "td9", tags: ["LKW 2.5h", "NIHSS 5", "No Contraindications"], vignette: "Gait ataxia (unable to walk) + left hemianopia.", correct: "en_route", explanation: "Gait ataxia & hemianopia are DISABLING! LKW <4.5h → Activate EN ROUTE to CT." },
    { id: "td10", tags: ["LKW 3h", "NIHSS 13", "Plt 78,000"], vignette: "Dense left hemiparesis + neglect.", correct: "in_ct", explanation: "Plt <100k rules out TNK, but LVO syndrome → Activate IN CT SCANNER." },
    { id: "td11", tags: ["LKW 1.5h", "NIHSS 1", "CTA: No LVO / No Bleed"], vignette: "Isolated right cheek numbness.", correct: "no_telestroke", explanation: "Non-disabling + No LVO + No bleed → Routine neuro consult." },
    { id: "td12", tags: ["LKW 2h", "NIHSS 1", "CTA: Basilar LVO"], vignette: "Isolated dysarthria — Radiology calls with Basilar LVO!", correct: "activate_now", explanation: "LVO identified on CTA → Activate Telestroke NOW & prep transfer (≤90 min)!" }
  ],

  // --------------------------------------------------------------------------
  // YALE SWALLOW CASES (Concise single-card flashcards)
  // --------------------------------------------------------------------------
  yaleSwallowCases: [
    {
      id: "ys1",
      title: "Disoriented but Alert",
      tags: ["Step 1", "Awake & Alert", "Wrong Year"],
      scenario: "Knows name & hospital, says year is 2019, follows mouth/tongue/smile commands. Next?",
      options: [
        { text: "Document 'Did not respond to all' & CONTINUE to Step 2", correct: true, feedback: "Disorientation increases aspiration odds, but is NOT an exclusion in Step 1." },
        { text: "Exclude immediately, make NPO & consult SLP", correct: false, feedback: "Trap! Continue screening regardless of Step 1 orientation answers." }
      ]
    },
    {
      id: "ys2",
      title: "HOB ≤ 30° Restriction",
      tags: ["Exclusion Check", "Awake", "HOB ≤ 30°"],
      scenario: "Awake & alert, no trach, but spinal order restricts HOB to ≤30°. Action?",
      options: [
        { text: "Exclude, NPO, notify Provider, reevaluate med route (reassess if lifted)", correct: true, feedback: "Exact! First-tier exclusion (no auto SLP consult; loops back if restriction ends)." },
        { text: "Test with 1 oz water at 30°", correct: false, feedback: "HOB ≤30° is an automatic exclusion; water test requires 80–90° upright." }
      ]
    },
    {
      id: "ys3",
      title: "Active Tracheostomy",
      tags: ["Exclusion Check", "Upright 90°", "Active Trach"],
      scenario: "Wide awake, sitting at 90°, has an active tracheostomy. Action?",
      options: [
        { text: "Exclude, NPO, notify Provider, reevaluate med route + enter SLP consult", correct: true, feedback: "Exact! Active trach or pre-existing dysphagia = Exclude + SLP consult." },
        { text: "Proceed to Step 1 since upright & awake", correct: false, feedback: "Active tracheostomy is an explicit exclusion." }
      ]
    },
    {
      id: "ys4",
      title: "Abnormal Oral Mechanism",
      tags: ["Step 2", "Poor Lip Seal", "High Risk"],
      scenario: "Incomplete tongue ROM & poor lip seal. Your clinical judgment: increased aspiration risk.",
      options: [
        { text: "Document 'Exception to WDL, consult speech' → Auto OPA SLP, NPO", correct: true, feedback: "Spot on! Step 2 uses nursing clinical judgment to stop if aspiration risk is high." },
        { text: "Always proceed to 3 oz water test", correct: false, feedback: "When you judge increased aspiration risk in Step 2, stop and consult SLP." }
      ]
    },
    {
      id: "ys5",
      title: "3 oz Water Test — Stops Halfway",
      tags: ["Step 3", "90 mL Water", "No Cough"],
      scenario: "Upright 85°, drinks half of 3 oz (90 mL) water, pauses to breathe, finishes with no cough. Result?",
      options: [
        { text: "FAIL → Auto OPA SLP, NPO, notify Provider", correct: true, feedback: "Must drink ALL 3 oz (90 mL) UNINTERRUPTED AND have no cough/choking for 1 min." },
        { text: "PASS because there was no coughing", correct: false, feedback: "Stopping mid-drink is an automatic Fail on the Yale Swallow 3 oz test." }
      ]
    },
    {
      id: "ys6",
      title: "Prior Fail — Deficit Resolved",
      tags: ["Reassessment", "NPO", "Neuro Improved"],
      scenario: "Failed screen 6h ago. Now primary neuro deficit has completely resolved. Next?",
      options: [
        { text: "Document Nursing Neuro exam, notify Provider & request order to reassess screen", correct: true, feedback: "Exact bottom-of-flowchart loop! Never clear PO without reassessing." },
        { text: "Start regular diet immediately", correct: false, feedback: "Must obtain order and pass reassessed screen (or SLP clearance) first." }
      ]
    }
  ]
};
