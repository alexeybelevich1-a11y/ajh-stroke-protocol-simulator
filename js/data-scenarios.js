// ============================================================================
// AJH StrokeSim — Clinical Simulation Scenarios, Telestroke Drills & Yale Swallow Cases
// All clinical rules strictly grounded in Anna Jaques Hospital (BILH) protocols
// ============================================================================

window.AJH_SCENARIOS = {
  // --------------------------------------------------------------------------
  // 6 FULL MULTI-STEP CODE STROKE SIMULATIONS
  // --------------------------------------------------------------------------
  codeStrokeCases: [
    {
      id: "case-tnk-classic",
      title: "Case 1: Inpatient Acute Ischemic Stroke — TNK Pathway",
      difficulty: "Core",
      roles: ["Hospitalist", "Primary RN", "ICU RN", "Supervisor"],
      targetSummary: "Door-to-MD ≤10m • CT ≤25m • Needle ≤60m (Ideal ≤45m)",
      patient: {
        name: "Margaret O., 72F",
        unit: "Med-Surg 3B, Room 314",
        weightKg: 80,
        lkw: "45 minutes ago (seen normal by PCA during vitals)",
        pmh: "HTN, Hyperlipidemia, Type 2 DM (admitted for CAP)",
        meds: "Lisinopril, Metformin, Ceftriaxone, DVT prophylaxis SQ Heparin",
        vitals: { bp: "168/92", hr: "88", rr: "18", spo2: "96% RA", glucose: "134 mg/dL" },
        exam: "Sudden right facial droop, right arm drift to bed (some effort), slurred speech & expressive aphasia."
      },
      steps: [
        {
          id: "s1",
          roleTag: "Primary RN",
          timeDelta: 2,
          milestone: "Recognition & Activation (0–5 min)",
          prompt: "You enter Room 314 and notice Margaret has sudden right arm weakness, right facial droop, and difficulty speaking. She was completely normal 45 minutes ago. What is your immediate first sequence per AJH protocol?",
          options: [
            {
              text: "Perform BEFAST, notify Charge RN, activate 'Inpatient Rapid Response Code Stroke' via #444 stating Unit & Room, check full VS + POC glucose, maintain HOB 30° & NPO.",
              correct: true,
              timePenalty: 0,
              feedback: "Exact AJH Primary RN protocol! Any +1 abnormal BEFAST or focal neuro deficit with LKW ≤ 4.5 hours triggers Charge RN notification and #444 activation ('Inpatient Rapid Response Code Stroke, Med-Surg 3B Room 314'). Also check VS + POC glucose (may delegate to PCA), O2 goal ≥94%, HOB 30°, and strict NPO (including meds)."
            },
            {
              text: "Page the Hospitalist routinely, recheck neuro exam in 15 minutes to see if symptoms resolve as a TIA, and give her scheduled oral lisinopril.",
              correct: false,
              timePenalty: 15,
              feedback: "Critical error! Never wait 15 minutes or give oral meds before a Dysphagia Screen. Sudden focal deficits with LKW ≤ 4.5h require immediate #444 Inpatient Rapid Response Code Stroke activation and strict NPO."
            },
            {
              text: "Call BIDMC Telestroke (617-667-9000) directly before activating #444 or notifying the Hospitalist.",
              correct: false,
              timePenalty: 8,
              feedback: "Not yet — first activate Inpatient Rapid Response Code Stroke via #444 so the Hospitalist, ICU RN (with TNK Kit), Supervisor, and RT arrive at bedside (Goal ≤ 10 min). The Hospitalist determines Telestroke activation using the BIDMC Flowchart."
            }
          ]
        },
        {
          id: "s2",
          roleTag: "ICU RN & Supervisor",
          timeDelta: 5,
          milestone: "Team Arrival (Goal ≤ 10 min)",
          prompt: "Code Stroke is called on #444. As the ICU RN and Nursing Supervisor respond to Room 314, what must each bring/prepare immediately?",
          options: [
            {
              text: "ICU RN brings the TNK Kit from the ICU Omnicell; Nursing Supervisor brings the Code Stroke Checklist, assumes Team Leader role, and prepares to bring the TeleStroke Camera from ED to CT if activated.",
              correct: true,
              timePenalty: 0,
              feedback: "Spot on! Per AJH RN Reference Sheet: ICU RN responds with the TNK Kit (ICU Omnicell); Nursing Supervisor utilizes the Code Stroke Checklist, assumes Team Leader role, and brings the TeleStroke Camera from ED to CT if Telestroke is activated."
            },
            {
              text: "ICU RN draws up 25 mg TNK in the room before CT; Nursing Supervisor orders the CT scan in Epic.",
              correct: false,
              timePenalty: 6,
              feedback: "Never reconstitute TNK before CT rules out hemorrhage and a weight-based order is placed! Also, the Hospitalist enters the 'Code Stroke Panel' order set in Epic."
            },
            {
              text: "Primary RN stays behind on the floor while Transport alone brings the patient to CT without a monitor.",
              correct: false,
              timePenalty: 8,
              feedback: "Per AJH protocol, the patient is transported on a stretcher/bed on a portable cardiac monitor accompanied by the Hospitalist, Primary RN, and ICU RN."
            }
          ]
        },
        {
          id: "s3",
          roleTag: "Hospitalist",
          timeDelta: 3,
          milestone: "MD Assessment (Goal ≤ 10 min)",
          prompt: "You arrive at bedside at Minute 10. POC glucose is 134 mg/dL, O2 sat 96%, BP 168/92. You perform NIHSS = 10 (disabling right arm/leg weakness + aphasia). She has NO absolute contraindications to IV thrombolysis. What are your next orders and Telestroke decision?",
          options: [
            {
              text: "Enter 'Code Stroke Panel' in Epic (Stat CT Head + CTA Head/Neck), document NIHSS & time, and activate BIDMC Telestroke EN ROUTE TO CT (LKW < 4.5h, disabling symptoms, no contraindications).",
              correct: true,
              timePenalty: 0,
              feedback: "Textbook BIDMC Telestroke Flowchart! When LKW < 4.5 hours + NO known contraindication to IV thrombolysis + severe/disabling symptoms -> Activate Telestroke when patient is EN ROUTE to CT scanner! Instruct UC/RN to call (617) 667-9000 with your callback number."
            },
            {
              text: "Wait until CTA is read by Radiology before activating BIDMC Telestroke.",
              correct: false,
              timePenalty: 14,
              feedback: "Too slow! Waiting for CTA is only for patients with non-disabling symptoms, NIHSS 0, or contraindications without LVO syndrome. Here LKW < 4.5h + disabling symptoms + no contraindications = Activate Telestroke EN ROUTE to CT!"
            },
            {
              text: "Order CT Head only (skip CTA) and delay CT transport until formal lab results return from the lab.",
              correct: false,
              timePenalty: 18,
              feedback: "Never delay imaging! The Code Stroke Panel includes Stat CT Head + CTA Head & Neck. Only POC glucose is needed before imaging (unless on anticoagulants/heparin requiring PT/INR before TNK)."
            }
          ]
        },
        {
          id: "s4",
          roleTag: "Hospitalist & Team",
          timeDelta: 12,
          milestone: "CT Arrival (Goal ≤ 25 min) & Results (≤ 45 min)",
          prompt: "Patient arrives in CT at Minute 22 (Target ≤ 25 min met!). Non-contrast CT Head shows NO intracranial hemorrhage and no early large infarction. CTA shows a distal M2 occlusion. BIDMC Telestroke Neurologist evaluates via video with you in CT and recommends IV Tenecteplase (TNK). Pre-bolus BP is 172/96 mmHg, actual weight is 80 kg. What must happen BEFORE giving TNK?",
          options: [
            {
              text: "Confirm BP < 180/105 (checked within 5 min prior), verify patent IV & actual weight (80 kg), obtain & document verbal consent, order TNK (0.25 mg/kg = 20 mg = 4.0 mL) and 'Stroke Post-Thrombolytic Order Panel' in Epic.",
              correct: true,
              timePenalty: 0,
              feedback: "Perfect! All 5 pre-TNK gates met: actual weight (80 kg -> 20 mg = 4.0 mL), patent IV, VS within 5 min prior (172/96 is below 180/105 trigger), verbal consent obtained & documented, and 'Stroke Post-Thrombolytic Order Panel' ordered."
            },
            {
              text: "Give IV labetalol first to drop BP below 140/90, then give the maximum 25 mg (5 mL) TNK dose.",
              correct: false,
              timePenalty: 10,
              feedback: "Two errors: (1) AJH pre-TNK BP notification threshold is SBP > 180 or DBP > 105 (172/96 is acceptable—don't over-treat and drop perfusion!). (2) Dose is weight-based 0.25 mg/kg: 80 kg × 0.25 = 20 mg (4.0 mL), NOT 25 mg!"
            },
            {
              text: "Have the patient sign a written consent form after she swallows a small sip of water so she can speak more clearly.",
              correct: false,
              timePenalty: 8,
              feedback: "AJH protocol specifies provider obtains and documents VERBAL consent (do not delay for written forms), and the patient MUST remain strictly NPO until a formal Bedside Dysphagia Screen is passed!"
            }
          ]
        },
        {
          id: "s5",
          roleTag: "ICU RN",
          timeDelta: 8,
          milestone: "TNK Reconstitution & Administration (Goal ≤ 60m, Ideal ≤ 45m)",
          prompt: "You open the TNK Kit to prepare Margaret's ordered 20 mg (4.0 mL) dose. How do you reconstitute and administer TNK per AJH Quick Notes?",
          options: [
            {
              text: "Withdraw 5.2 mL Sterile Water with 10 mL syringe -> inject into 25 mg TNK vial -> GENTLY SWIRL (DO NOT SHAKE) -> withdraw 4.0 mL with 5 mL syringe -> flush IV 10 mL NS -> IV bolus over 5 seconds -> flush IV 10 mL NS.",
              correct: true,
              timePenalty: 0,
              feedback: "100% textbook AJH TNK reconstitution & administration! 5.2 mL sterile water yields 5 mg/mL. Gentle swirl (never shake!), 4.0 mL withdrawn with 5 mL syringe, 10 mL NS flush before & after, and 5-second IV bolus! Door-to-Needle: ~30 min (beats the ≤ 45 min ideal target!)."
            },
            {
              text: "Mix with 10 mL normal saline, shake vigorously for 30 seconds to dissolve, and infuse over 60 minutes via IV pump.",
              correct: false,
              timePenalty: 12,
              feedback: "Dangerous errors! TNK is reconstituted ONLY with supplied 5.2 mL Sterile Water, gently swirled (NEVER shaken—foaming denatures the drug), and given as a single 5-second IV bolus (unlike alteplase's 60-min infusion)."
            },
            {
              text: "Withdraw 5.2 mL Sterile Water, swirl gently, withdraw 4.0 mL, and push slowly over 2 minutes without flushing.",
              correct: false,
              timePenalty: 5,
              feedback: "Close, but AJH Quick Notes require flushing the IV with 10 mL 0.9% NS BEFORE and AFTER the bolus, and administering the IV TNK bolus over 5 seconds."
            }
          ]
        },
        {
          id: "s6",
          roleTag: "ICU RN & Hospitalist",
          timeDelta: 5,
          milestone: "Post-TNK Care & Disposition",
          prompt: "TNK bolus is complete at Minute 35! What is the exact AJH post-TNK monitoring schedule, disposition, and MD notification threshold?",
          options: [
            {
              text: "Admit to ICU level of care; VS & Neuro checks q15min × 2h (8), q30min × 6h (12), q60min × 16h (16); notify MD immediately if SBP >180 or <100, DBP >105 or <70, angioedema, or ICH signs; monitor bleeding × 24h; complete Stroke Event Note.",
              correct: true,
              timePenalty: 0,
              feedback: "Flawless! You mastered the entire AJH Inpatient Code Stroke + TNK workflow from recognition to post-TNK ICU care!"
            },
            {
              text: "Return patient to Med-Surg 3B on q4h vitals and start her on oral aspirin immediately.",
              correct: false,
              timePenalty: 10,
              feedback: "Incorrect! Post-TNK patients require ICU level of care, strict q15m×2h -> q30m×6h -> q1h×16h VS/neuro checks, strict NPO until dysphagia screen, and no antithrombotics per post-thrombolytic protocol."
            }
          ]
        }
      ]
    },

    {
      id: "case-lvo-doac",
      title: "Case 2: LVO Syndrome on Apixaban — Contraindicated for TNK",
      difficulty: "Intermediate",
      roles: ["Hospitalist", "Primary RN", "ICU RN"],
      targetSummary: "Recognize DOAC Contraindication • Telestroke IN CT • LVO Transfer ≤90m",
      patient: {
        name: "Robert K., 79M",
        unit: "Telemetry 2A, Room 208",
        weightKg: 88,
        lkw: "2.5 hours ago",
        pmh: "Atrial Fibrillation, CHF, HTN",
        meds: "Apixaban 5 mg PO BID (last dose given 10 hours ago!), Metoprolol, Furosemide",
        vitals: { bp: "162/88", hr: "94 (AFib)", rr: "20", spo2: "95% 2L NC", glucose: "118 mg/dL" },
        exam: "Dense left hemiplegia (left arm & leg 4/4 no movement), forced right gaze deviation, left visual/tactile neglect. NIHSS = 17."
      },
      steps: [
        {
          id: "l1",
          roleTag: "Hospitalist",
          timeDelta: 7,
          milestone: "Contraindication & Syndrome Assessment (≤ 10 min)",
          prompt: "Code Stroke was activated on #444. You review Robert's MAR: he received Apixaban 5 mg 10 hours ago. His exam shows dense left hemiplegia + forced right gaze deviation (NIHSS 17). How do you classify his TNK eligibility and stroke syndrome?",
          options: [
            {
              text: "Absolute contraindication to IV thrombolysis (DOAC within 48h from LKW), AND exam is strongly concerning for a Large Vessel Occlusion (LVO) syndrome.",
              correct: true,
              timePenalty: 0,
              feedback: "Exact match! AJH Absolute Contraindication (i): Recent use of DOACs (apixaban, rivaroxaban, dabigatran, edoxaban, betrixaban) within 48 hours from LKW. And dense hemiplegia + gaze deviation away from the hemiparetic side = classic LVO syndrome!"
            },
            {
              text: "Eligible for TNK because LKW is < 4.5 hours and apixaban was > 6 hours ago.",
              correct: false,
              timePenalty: 10,
              feedback: "No! The AJH cutoff for DOACs is within 48 hours from LKW — 10 hours is an absolute contraindication to IV thrombolysis."
            },
            {
              text: "Cancel Code Stroke because he cannot receive TNK.",
              correct: false,
              timePenalty: 20,
              feedback: "Never cancel! Even when contraindicated for IV TNK, patients with LVO syndrome are candidates for emergent mechanical thrombectomy transfer (Goal ≤ 90 min)!"
            }
          ]
        },
        {
          id: "l2",
          roleTag: "Hospitalist",
          timeDelta: 6,
          milestone: "BIDMC Telestroke Activation Timing",
          prompt: "You enter the 'Code Stroke Panel' (Stat CT Head + CTA Head & Neck). Per the BIDMC Telestroke Activation Flowchart, WHEN should you activate Telestroke for this patient (LKW < 4.5h, contraindication to TNK, exam concerning for LVO syndrome)?",
          options: [
            {
              text: "Activate Telestroke when the patient is IN THE CT SCANNER (and instruct UC/RN to call 617-667-9000 with your callback number).",
              correct: true,
              timePenalty: 0,
              feedback: "Nailed the exact flowchart branch! LKW < 4.5h (or < 24h) + Known contraindication to IV thrombolysis + Exam concerning for LVO syndrome = Activate Telestroke when patient is IN THE CT SCANNER!"
            },
            {
              text: "Do not activate Telestroke; place a routine inpatient neurology consult.",
              correct: false,
              timePenalty: 15,
              feedback: "Incorrect — LVO syndrome within 24 hours requires urgent Telestroke activation for thrombectomy evaluation and STAT transfer!"
            },
            {
              text: "Wait 2 hours for a repeat neuro exam before calling anyone.",
              correct: false,
              timePenalty: 20,
              feedback: "Time lost is brain lost! LVO transfer target is ≤ 90 minutes from Code Stroke activation."
            }
          ]
        },
        {
          id: "l3",
          roleTag: "Hospitalist & Team",
          timeDelta: 18,
          milestone: "CTA Result & Transfer Execution (Goal ≤ 90 min)",
          prompt: "CT Head is negative for hemorrhage. CTA Head & Neck reveals a complete Right M1 proximal occlusion (LVO!). BIDMC Telestroke Neurologist recommends emergent mechanical thrombectomy transfer. What are your required AJH actions now?",
          options: [
            {
              text: "Call BILH/BIDMC Transfer Center (617-278-7777 / 978-278-7777) for immediate transfer to BIDMC (or Lahey if available) targeting departure ≤ 90 min, document why patient is NOT a TNK candidate, and complete the Stroke Event Note in Epic.",
              correct: true,
              timePenalty: 0,
              feedback: "Complete mastery! Per AJH Hospitalist Reference Sheet: CTA revealing LVO -> prepare for immediate transfer to BIDMC/Lahey (Goal ≤ 90 min), document reason why NOT a candidate for IV thrombolytic, and complete the Stroke Event Note in Epic."
            },
            {
              text: "Administer half-dose TNK anyway before transfer to help dissolve the clot.",
              correct: false,
              timePenalty: 15,
              feedback: "Never! Apixaban within 48 hours is an absolute contraindication to IV thrombolysis — giving TNK risks catastrophic intracranial hemorrhage."
            }
          ]
        }
      ]
    },

    {
      id: "case-ich",
      title: "Case 3: Non-Traumatic Intracerebral Hemorrhage (ICH)",
      difficulty: "Intermediate",
      roles: ["Hospitalist", "Primary RN", "ICU RN"],
      targetSummary: "CT ≤25m • IPH Order Set • BILH Transfer Center • ICH Departure ≤120m",
      patient: {
        name: "David M., 64M",
        unit: "Med-Surg 2B, Room 221",
        weightKg: 92,
        lkw: "30 minutes ago",
        pmh: "Uncontrolled HTN, CKD Stage 3, Mechanical Aortic Valve on Warfarin",
        meds: "Warfarin (morning INR = 2.8), Amlodipine",
        vitals: { bp: "208/114", hr: "76", rr: "16", spo2: "97% RA", glucose: "148 mg/dL" },
        exam: "Sudden severe thunderclap headache, vomiting, progressive lethargy, left arm & leg weakness."
      },
      steps: [
        {
          id: "i1",
          roleTag: "Primary RN & Hospitalist",
          timeDelta: 8,
          milestone: "Stabilization & Imaging",
          prompt: "Code Stroke is activated on #444. David is becoming drowsy with BP 208/114 and INR 2.8. Before transporting to CT, what is the critical hemodynamic/airway checkpoint on the AJH Inpatient Code Stroke Flow Chart?",
          options: [
            {
              text: "Assess hemodynamic & airway stability — if unstable, transfer to ICU to stabilize before CT; if stable with protected airway, transport urgently to Stat CT Head + CTA on monitor with Hospitalist, Primary RN, and ICU RN.",
              correct: true,
              timePenalty: 0,
              feedback: "Correct! The AJH Flow Chart explicitly asks: 'Is patient hemodynamically stable?' If No -> Transfer to ICU to stabilize before CT. If Yes -> Hospitalist, Primary RN, and ICU RN bring patient to CT on stretcher/bed with monitor."
            },
            {
              text: "Skip CT and immediately give IV TNK because his symptoms started 30 minutes ago.",
              correct: false,
              timePenalty: 20,
              feedback: "Never give TNK without CT ruling out hemorrhage — and warfarin with INR > 1.7 (his is 2.8) is also an absolute contraindication!"
            }
          ]
        },
        {
          id: "i2",
          roleTag: "Hospitalist",
          timeDelta: 15,
          milestone: "CT Result: Hemorrhagic Stroke",
          prompt: "David is stable enough for Stat CT at Minute 23. Non-contrast CT Head reveals a 3.5 cm acute right basal ganglia intraparenchymal hemorrhage! What is your exact AJH protocol action?",
          options: [
            {
              text: "Place the 'Intraparenchymal Hemorrhage Order Set (non-traumatic)' in Epic, call BILH Transfer Center (617-278-7777 / 978-278-7777) for immediate transfer to BIDMC (or Lahey), follow BILH Antithrombotic Reversal CPG (warfarin INR 2.8), and target departure ≤ 120 min.",
              correct: true,
              timePenalty: 0,
              feedback: "Spot on! Per AJH Hospitalist Reference Sheet & Checklist: CT reveals hemorrhagic stroke -> place 'IPH Order Panel / Intraparenchymal Hemorrhage Order Set (non-traumatic)', call BILH Transfer Center for STAT transfer (Goal ≤ 120 min), and address anticoagulation reversal."
            },
            {
              text: "Admit to Telemetry and place a routine neurology consult for the morning.",
              correct: false,
              timePenalty: 20,
              feedback: "Critical error! Acute non-traumatic ICH requires immediate IPH Order Set, BILH Transfer Center activation (Goal ≤ 120 min), and ICU-level stabilization/neurosurgical capability."
            },
            {
              text: "Give oral Vitamin K 10 mg with a cup of water immediately.",
              correct: false,
              timePenalty: 10,
              feedback: "Two errors: (1) Patient is strictly NPO (risk of aspiration & no dysphagia screen). (2) Warfarin-associated ICH requires urgent IV reversal (4-factor PCC + IV Vitamin K per BILH Reversal of Antithrombotic Therapy CPG), not oral Vitamin K alone."
            }
          ]
        }
      ]
    },

    {
      id: "case-wakeup-lvo",
      title: "Case 4: Extended-Window Wake-Up Stroke (LKW 9 Hours)",
      difficulty: "Intermediate",
      roles: ["Hospitalist", "ICU RN"],
      targetSummary: "LKW 4.5–24h Branch • Stat CT + CTA • Telestroke IN CT • Transfer ≤90m",
      patient: {
        name: "Elena R., 68F",
        unit: "ED / Inpatient Observation, Room 104",
        weightKg: 70,
        lkw: "9 hours ago (went to sleep normal at 10 PM, woke up at 7 AM with symptoms)",
        pmh: "Hypertension, Smoker",
        meds: "Amlodipine 5 mg daily",
        vitals: { bp: "156/84", hr: "82", rr: "16", spo2: "98% RA", glucose: "105 mg/dL" },
        exam: "Global aphasia, dense right hemiparesis (arm 3/4, leg 3/4), left gaze preference. NIHSS = 15."
      },
      steps: [
        {
          id: "w1",
          roleTag: "Hospitalist",
          timeDelta: 6,
          milestone: "Extended Window Assessment (LKW > 4.5h to < 24h)",
          prompt: "Elena's LKW is 9 hours ago (> 4.5 hours but < 24 hours). She has dense right hemiparesis, global aphasia, and left gaze preference (away from the hemiparetic right side). What is your imaging and Telestroke plan per the BIDMC Flowchart?",
          options: [
            {
              text: "Order Stat CT Head + CTA Head & Neck immediately; because LKW is < 24h AND exam is concerning for LVO syndrome, activate BIDMC Telestroke when patient is IN THE CT SCANNER.",
              correct: true,
              timePenalty: 0,
              feedback: "Exact BIDMC Telestroke Flowchart! LKW > 4.5h to < 24h -> Order Stat CT Head + CTA Head & Neck -> Exam concerning for LVO syndrome (YES) -> Activate Telestroke when patient is IN THE CT SCANNER!"
            },
            {
              text: "Because LKW > 4.5 hours, Telestroke activation is not required; order an MRI brain later today.",
              correct: false,
              timePenalty: 25,
              feedback: "Wrong! The thrombectomy window extends up to 24 hours from LKW! Only LKW > 24 hours skips Telestroke activation."
            },
            {
              text: "Activate Telestroke en route to CT for immediate IV TNK administration.",
              correct: false,
              timePenalty: 8,
              feedback: "Close, but LKW is 9 hours (> 4.5h window for standard IV TNK), so the flowchart routes through the 'LKW < 24 hours + Exam concerning for LVO syndrome' box -> Activate Telestroke when patient is IN THE CT SCANNER."
            }
          ]
        },
        {
          id: "w2",
          roleTag: "Hospitalist & Team",
          timeDelta: 19,
          milestone: "CTA Confirmation & Disposition",
          prompt: "CT Head shows no bleed. CTA identifies a Left ICA terminus occlusion. Telestroke Neurologist recommends urgent transfer for thrombectomy. What is the AJH Door-to-Transfer target for LVO?",
          options: [
            {
              text: "≤ 90 minutes from Door / Code Stroke activation (call BILH Transfer Center 617-278-7777 / 978-278-7777).",
              correct: true,
              timePenalty: 0,
              feedback: "Correct! Door (Code Stroke) to Transfer Large Vessel Occlusion = ≤ 90 minutes (vs ≤ 120 min for Non-Traumatic Hemorrhagic Stroke)."
            },
            {
              text: "≤ 120 minutes from Door / Code Stroke activation.",
              correct: false,
              timePenalty: 5,
              feedback: "≤ 120 minutes is the target for Non-Traumatic Hemorrhagic Stroke. For LVO, the AJH target is ≤ 90 minutes!"
            }
          ]
        }
      ]
    },

    {
      id: "case-mimic-nondisabling",
      title: "Case 5: Non-Disabling Symptoms & Code Stroke Cancellation Rules",
      difficulty: "Tricky",
      roles: ["Hospitalist", "Primary RN"],
      targetSummary: "Disabling vs Non-Disabling • Wait for CTA • Cancel Documentation Rule",
      patient: {
        name: "Thomas B., 58M",
        unit: "Med-Surg 3A, Room 302",
        weightKg: 84,
        lkw: "2 hours ago",
        pmh: "Type 2 DM (on insulin), HTN",
        meds: "Insulin Glargine, Lispro sliding scale, Hydrochlorothiazide",
        vitals: { bp: "144/82", hr: "98", rr: "18", spo2: "97% RA", glucose: "Pending" },
        exam: "Part A: Mild isolated left facial droop & isolated mild sensory tingling in left fingertips. NIHSS = 2. No weakness, no aphasia, no visual loss, normal gait."
      },
      steps: [
        {
          id: "m1",
          roleTag: "Primary RN",
          timeDelta: 3,
          milestone: "Initial Bedside Check",
          prompt: "Before anything else, what point-of-care test is mandatory in the AJH Initial Assessment (Goal ≤ 10 min) because it can mimic acute stroke?",
          options: [
            {
              text: "Point-of-Care (POC) Fingerstick Glucose (along with BP, HR, RR, O2 Sat).",
              correct: true,
              timePenalty: 0,
              feedback: "Correct! Hypoglycemia is the #1 rapidly reversible stroke mimic. AJH Initial Assessment requires BP, HR, RR, O2 Sat, and FS/POC Glucose within 10 minutes."
            },
            {
              text: "Serum Troponin and D-Dimer before calling the Hospitalist.",
              correct: false,
              timePenalty: 10,
              feedback: "Never wait for lab assays! POC glucose is immediate at bedside."
            }
          ]
        },
        {
          id: "m2",
          roleTag: "Hospitalist",
          timeDelta: 6,
          milestone: "Disabling vs Non-Disabling Decision",
          prompt: "POC glucose comes back normal (122 mg/dL). Thomas has ONLY isolated mild facial droop and isolated fingertip sensory changes (NIHSS 2), LKW 2 hours, no LVO signs. How does the BIDMC Telestroke Flowchart handle this?",
          options: [
            {
              text: "These are NON-DISABLING symptoms per AJH criteria. Order Stat CT Head + CTA Head & Neck and WAIT FOR CTA to be performed — only activate Telestroke if Radiology identifies an LVO (or call BIDMC Transfer Center if CT shows a bleed); otherwise routine neurology consult.",
              correct: true,
              timePenalty: 0,
              feedback: "Exact BIDMC Flowchart mastery! Non-disabling symptoms (isolated sensory changes, isolated facial droop, isolated/resolving vertigo, isolated ptosis, isolated dysarthria) route to 'Wait for CTA to be performed' -> If LVO identified -> Activate Telestroke; if No LVO & no bleed -> Telestroke NOT required, routine neurology consult."
            },
            {
              text: "Activate BIDMC Telestroke en route to CT because LKW is < 4.5 hours.",
              correct: false,
              timePenalty: 5,
              feedback: "Look closely at the top green path of the BIDMC Flowchart: activating en route to CT requires LKW < 4.5h + NO contraindication + SEVERE OR DISABLING symptoms. Isolated facial droop and isolated sensory changes are explicitly listed as NON-DISABLING!"
            }
          ]
        },
        {
          id: "m3",
          roleTag: "Hospitalist",
          timeDelta: 5,
          milestone: "Code Stroke Cancellation Rule",
          prompt: "Plot twist: Suppose instead that Thomas's POC glucose had been 38 mg/dL, and after IV D50 his symptoms completely resolved and you determine TIA/stroke is NOT in the differential. Per AJH Hospitalist Reference Sheet, what MUST you do if you cancel the RR Code Stroke?",
          options: [
            {
              text: "You may cancel the Inpatient Rapid Response Code Stroke, AND you MUST document the reason why it was canceled in the patient's medical record.",
              correct: true,
              timePenalty: 0,
              feedback: "Exact AJH rule! 'If you do not feel the patient meets acute code stroke criteria, and you do not feel TIA or stroke is in the patient's differential diagnosis, then you can cancel the RR Code Stroke, but you MUST document a reason why it was canceled in the patient record.'"
            },
            {
              text: "Simply tell the nurse verbally to cancel it; no EMR documentation is needed if it wasn't a stroke.",
              correct: false,
              timePenalty: 5,
              feedback: "Protocol violation! AJH requires explicit documentation in the patient record explaining why the RR Code Stroke was canceled."
            }
          ]
        }
      ]
    },

    {
      id: "case-post-tnk-bleed",
      title: "Case 6: Post-TNK Deterioration & Safety Escalation",
      difficulty: "High-Stakes",
      roles: ["ICU RN", "Hospitalist"],
      targetSummary: "Post-TNK Monitoring • Immediate MD Alert Triggers • ICH / Angioedema Watch",
      patient: {
        name: "Sandra L., 75F",
        unit: "ICU, Bed 4",
        weightKg: 68,
        lkw: "Received IV TNK 17 mg (3.4 mL) 45 minutes ago",
        pmh: "HTN, CAD",
        meds: "Post-TNK protocol active",
        vitals: { bp: "194/110", hr: "64", rr: "16", spo2: "96% 2L NC", glucose: "140 mg/dL" },
        exam: "During her Q15-minute neuro check, Sandra suddenly complains of a severe headache, vomits once, and becomes somnolent with worsening right-sided weakness."
      },
      steps: [
        {
          id: "p1",
          roleTag: "ICU RN",
          timeDelta: 2,
          milestone: "Post-TNK Alert Recognition",
          prompt: "At 45 minutes post-TNK, Sandra's BP spikes to 194/110 (was 158/86), she develops a severe headache, vomits, and her neuro exam worsens. What is your immediate action per AJH Quick Notes ~ TNK?",
          options: [
            {
              text: "Notify MD IMMEDIATELY — this meets multiple AJH emergency triggers (SBP > 180, DBP > 105, AND symptoms suggestive of intracerebral hemorrhage: severe headache, acute HTN, vomiting, worsening neuro exam). Prepare for STAT head CT.",
              correct: true,
              timePenalty: 0,
              feedback: "Life-saving recognition! AJH Quick Notes ~ TNK red-star triggers: Notify MD immediately for SBP >180 or <100, DBP >105 or <70, OR any symptoms suggestive of angioedema or ICH (severe headache, acute HTN, nausea, vomiting, worsening neuro exam)."
            },
            {
              text: "Give PRN oral ondansetron and recheck BP & neuro exam at the next 15-minute interval.",
              correct: false,
              timePenalty: 15,
              feedback: "Never wait AND never give PO meds! Acute HTN + severe headache + vomiting + neuro decline post-TNK = suspected symptomatic ICH until proven otherwise by STAT CT."
            }
          ]
        },
        {
          id: "p2",
          roleTag: "ICU RN",
          timeDelta: 3,
          milestone: "Ongoing Bleeding Surveillance",
          prompt: "In addition to BP and neuro checks (q15m×2h, q30m×6h, q1h×16h), how long must you monitor post-TNK patients for systemic bleeding and which sites are listed on AJH Quick Notes?",
          options: [
            {
              text: "Monitor for bleeding for 24 hours s/p TNK administration: IV sites, gums, skin, emesis, urine, and stool.",
              correct: true,
              timePenalty: 0,
              feedback: "Exact match to AJH Quick Notes ~ TNK! 24 hours post-administration monitoring of IV sites, gums, skin, emesis, urine, and stool."
            },
            {
              text: "Monitor for bleeding for 4 hours at the IV site only.",
              correct: false,
              timePenalty: 5,
              feedback: "Too brief — AJH requires 24-hour bleeding surveillance across IV sites, gums, skin, emesis, urine, and stool."
            }
          ]
        }
      ]
    }
  ],

  // --------------------------------------------------------------------------
  // BIDMC TELESTROKE ACTIVATION & CONTRAINDICATION RAPID-FIRE DRILLS
  // --------------------------------------------------------------------------
  telestrokeDrills: [
    {
      id: "td1",
      vignette: "LKW 1.5 hours ago. Right arm & leg weakness + aphasia (NIHSS 9). No anticoagulants, platelets 210k, no recent surgery/ICH.",
      correct: "en_route",
      explanation: "LKW < 4.5h + NO contraindications + Severe/Disabling symptoms -> Activate Telestroke EN ROUTE to CT scanner."
    },
    {
      id: "td2",
      vignette: "LKW 2 hours ago. Dense left hemiplegia + right gaze deviation (NIHSS 16). Took Rivaroxaban 20 mg 18 hours ago.",
      correct: "in_ct",
      explanation: "DOAC within 48h is an absolute contraindication to IV TNK, BUT exam is concerning for LVO syndrome (dense hemiplegia + gaze deviation) -> Activate Telestroke IN THE CT SCANNER."
    },
    {
      id: "td3",
      vignette: "LKW 11 hours ago. Dense right hemiparesis + neglect (NIHSS 14). No bleeding history.",
      correct: "in_ct",
      explanation: "LKW > 4.5h to < 24h + Exam concerning for LVO syndrome -> Activate Telestroke IN THE CT SCANNER."
    },
    {
      id: "td4",
      vignette: "LKW 30 hours ago. Moderate left arm weakness (NIHSS 6). Stable vitals.",
      correct: "no_telestroke",
      explanation: "LKW > 24 hours -> Telestroke activation is NOT required; routine neurology consultation is suggested."
    },
    {
      id: "td5",
      vignette: "LKW 2 hours ago. Isolated mild facial droop only (NIHSS 1). No arm/leg weakness, no aphasia, no gaze deviation, no visual loss.",
      correct: "wait_cta",
      explanation: "Isolated facial droop is explicitly a NON-DISABLING symptom -> Order Stat CT/CTA and WAIT FOR CTA; activate Telestroke only if Radiology identifies an LVO."
    },
    {
      id: "td6",
      vignette: "LKW 3 hours ago. Symptoms completely resolved on arrival (TIA, NIHSS = 0). No contraindications.",
      correct: "wait_cta",
      explanation: "TIA / resolved symptoms or NIHSS = 0 -> Wait for CTA to be performed; activate Telestroke only if LVO is identified by Radiology."
    },
    {
      id: "td7",
      vignette: "LKW 1 hour ago. Severe aphasia + right hand weakness (NIHSS 7). Patient is on Warfarin with stat INR = 2.1. No gaze deviation, no dense hemiplegia.",
      correct: "wait_cta",
      explanation: "Warfarin with INR > 1.7 is an absolute contraindication to IV TNK, and exam is NOT a classic LVO syndrome -> Wait for CTA to be performed; activate Telestroke if Radiology identifies an LVO."
    },
    {
      id: "td8",
      vignette: "LKW 2 hours ago. Sudden severe headache and left weakness. Non-contrast CT Head just returned showing an acute right thalamic hemorrhage.",
      correct: "transfer_bleed",
      explanation: "CT Head shows a bleed -> Contact BIDMC/BILH Transfer Center (617-278-7777 / 617-278-7733) for immediate transfer (Goal ≤ 120 min) and place IPH Order Set."
    },
    {
      id: "td9",
      vignette: "LKW 2.5 hours ago. Gait ataxia / inability to walk + left hemianopia (NIHSS 5). Platelets 180k, not on anticoagulants, no recent stroke/ICH.",
      correct: "en_route",
      explanation: "Gait ataxia/inability to walk and vision loss (hemianopia) are DISABLING symptoms! LKW < 4.5h + no contraindications -> Activate Telestroke EN ROUTE to CT scanner."
    },
    {
      id: "td10",
      vignette: "LKW 3 hours ago. Dense left hemiparesis + left neglect (NIHSS 13). Platelets = 78,000/mm³.",
      correct: "in_ct",
      explanation: "Platelets < 100,000/mm³ is an absolute contraindication to IV TNK, BUT exam is concerning for LVO syndrome -> Activate Telestroke IN THE CT SCANNER."
    },
    {
      id: "td11",
      vignette: "LKW 1.5 hours ago. Isolated sensory numbness on right cheek (NIHSS 1). CTA just resulted: NO LVO, CT Head: NO bleed.",
      correct: "no_telestroke",
      explanation: "Non-disabling symptom + CTA shows NO LVO + CT Head shows NO bleed -> Telestroke activation is NOT required; routine neurology consultation is suggested."
    },
    {
      id: "td12",
      vignette: "LKW 2 hours ago. Isolated dysarthria (NIHSS 1). Waited for CTA as instructed — Radiology calls: Basilar artery LVO identified!",
      correct: "activate_now",
      explanation: "Once Radiology identifies an LVO on CTA -> YES -> Activate Telestroke immediately and prepare for LVO transfer (Goal ≤ 90 min)!"
    }
  ],

  // --------------------------------------------------------------------------
  // YALE SWALLOW PROTOCOL (BEDSIDE DYSPHAGIA SCREENING) CASES
  // --------------------------------------------------------------------------
  yaleSwallowCases: [
    {
      id: "ys1",
      title: "Patient A: Disoriented but Alert Stroke Patient",
      scenario: "74M admitted with acute ischemic stroke, >18 y.o., awake & alert, HOB can be raised to 90°, no trach, no prior dysphagia. In Step 1 (Cognitive & Alertness), he knows his name and hospital, says the year is 2019, and follows 'open mouth, stick out tongue, smile'. What do you do next?",
      options: [
        {
          text: "Document 'Did not correctly respond to all' and CONTINUE with Step 2 (Oral Mechanism Exam).",
          correct: true,
          feedback: "AJH Yale Swallow Protocol explicitly states: 'Continue with screening regardless of answering correctly. Disorientation increases odds of aspiration risk, however, should NOT be used as exclusionary criteria.'"
        },
        {
          text: "Exclude patient immediately, make NPO, and enter an SLP consult because he got the year wrong.",
          correct: false,
          feedback: "Trap avoided! Disorientation is NOT an exclusionary criterion in Step 1 of the Yale Swallow Protocol — document 'Did not correctly respond to all' and continue to Step 2."
        }
      ]
    },
    {
      id: "ys2",
      title: "Patient B: Strict HOB ≤ 30° Restriction",
      scenario: "66F with suspected stroke also has a spinal/neurosurgical order restricting HOB to ≤ 30 degrees. She is awake and alert, no tracheostomy. What is the correct Yale Swallow action?",
      options: [
        {
          text: "Document 'Exclude', end screening as 'Exclude', make NPO, notify Provider, reevaluate med route (reassess later if the HOB restriction is lifted).",
          correct: true,
          feedback: "Exact flowchart match! HOB restriction of 30° or less is a first-tier Exclusion Criterion -> Document 'Exclude', Make NPO, Notify Provider, reevaluate med route. (Notice: unlike tracheostomy/pre-existing dysphagia, this box loops back if the specific exclusion no longer applies!)"
        },
        {
          text: "Proceed carefully with 1 oz of water while keeping HOB at 30°.",
          correct: false,
          feedback: "Never! HOB ≤ 30° is an automatic exclusion, and the 3 oz water test requires upright positioning at 80–90 degrees."
        }
      ]
    },
    {
      id: "ys3",
      title: "Patient C: Active Tracheostomy",
      scenario: "80M with TIA and residual mild left weakness has an active tracheostomy from a prior hospitalization. He is wide awake and sitting at 90°. What is the correct Yale Swallow action?",
      options: [
        {
          text: "Document 'Exclude', end screening as 'Exclude', make NPO, notify Provider, reevaluate med route, AND enter SLP consult.",
          correct: true,
          feedback: "Active tracheostomy or 'no thin liquids d/t pre-existing dysphagia' is a second-tier Exclusion Criterion -> End as 'Exclude', Make NPO, Notify Provider, reevaluate med route, AND enter SLP consult."
        },
        {
          text: "Proceed to Step 1 because he is awake and upright at 90°.",
          correct: false,
          feedback: "Active tracheostomy is an explicit Exclusion Criterion on the AJH Yale Swallow Protocol."
        }
      ]
    },
    {
      id: "ys4",
      title: "Patient D: Step 2 Oral Mechanism Exam — Incomplete Tongue ROM",
      scenario: "71F passes exclusions and Step 1. During Step 2 (seal lips, move tongue side-to-side, smile/pucker), she has incomplete tongue range of motion and cannot seal her lips tightly. Based on your nursing clinical judgment, this poses an increased aspiration risk. What do you do?",
      options: [
        {
          text: "Document 'Exception to WDL, consult speech', trigger Auto OPA SLP & NPO diet, and end screening as 'Increased aspiration risk'.",
          correct: true,
          feedback: "Spot on! Failing the oral mechanism exam does not automatically exclude the patient, but requires nursing clinical judgment. If you judge increased aspiration risk -> Document 'Exception to WDL, consult speech', Auto OPA SLP, NPO diet, end as 'Increased aspiration risk'."
        },
        {
          text: "Give her 3 oz of water anyway since Step 2 can never stop the screening.",
          correct: false,
          feedback: "Incorrect — Step 2 has a clinical judgment branch: if NOT increased aspiration risk -> 'Exception to WDL, continue per clinical judgment'; if YES increased aspiration risk -> stop, NPO, Auto OPA SLP!"
        }
      ]
    },
    {
      id: "ys5",
      title: "Patient E: Step 3 — 3 oz Water Test (Stops Halfway)",
      scenario: "63M reaches Step 3. You position him upright at 85°, hand him 3 oz (90 mL) of water via cup, and instruct him to drink continuously without stopping. He drinks half, pauses to catch his breath, then finishes the rest without coughing during the 1-minute observation. Pass or Fail?",
      options: [
        {
          text: "FAIL — Document 'Fail', Auto OPA SLP, NPO, notify Provider, reevaluate med route, SLP consult.",
          correct: true,
          feedback: "Exact rule! Step 3 requires drinking the ENTIRE 3 oz (90 mL) amount UNINTERRUPTED AND no coughing/choking within 1 minute after completion. Stopping mid-drink = Fail!"
        },
        {
          text: "PASS — Because he did not cough or choke during the 1-minute observation.",
          correct: false,
          feedback: "Wait! The Yale Swallow 3 oz water test requires BOTH uninterrupted continuous drinking of the entire 90 mL AND no coughing/choking for 1 minute after completion. Interrupting/stopping = Fail!"
        }
      ]
    },
    {
      id: "ys6",
      title: "Patient F: Failed Earlier, Now Primary Neuro Deficit Resolved",
      scenario: "59F failed her initial bedside dysphagia screen 6 hours ago (made NPO, SLP consulted). Now her primary neurological deficit has completely resolved! Per the bottom of the AJH Yale Swallow Protocol, what can you do?",
      options: [
        {
          text: "Document Nursing Neuro assessment, notify Provider of improved neuro status, and request an order to reassess dysphagia screening.",
          correct: true,
          feedback: "Nailed the fine print! When primary neuro deficit resolves after a Fail -> Document Nursing Neuro assessment -> Notify Provider of improved neuro status -> Request order to reassess dysphagia screening (loop back to start!)."
        },
        {
          text: "Immediately clear her for a regular diet without repeating the screen.",
          correct: false,
          feedback: "Never clear PO intake without passing a reassessed dysphagia screen (or SLP clearance)!"
        }
      ]
    }
  ]
};
