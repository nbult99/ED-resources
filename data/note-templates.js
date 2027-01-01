// Researched Emergency Medicine Epic Note Templates
// Formatted with Epic-native *** F2 wildcards for rapid copy-paste or SmartPhrase saving.

window.ED_NOTE_CATEGORIES = [
  { id: "all", label: "All Templates" },
  { id: "provider", label: "ED Provider Notes" },
  { id: "procedures", label: "Procedure Notes" },
  { id: "critical-disp", label: "Critical Care & Dispositions" }
];

window.ED_NOTE_TEMPLATES = [
  // ==================== ED PROVIDER NOTES ====================
  {
    id: "ed-full-2023-em",
    title: "Comprehensive ED Provider Note (2023 E/M MDM-Focused)",
    category: "provider",
    tags: ["provider note", "full note", "hpi", "mdm", "2023 e/m", "epic", "smartphrase"],
    summary: "Streamlined modern ED note aligned with 2023 AMA/ACEP E/M MDM billing rules—eliminates bloated legacy ROS checkboxes.",
    sourceName: "ACEP 2023 E/M Guidelines & ALiEM ED Charting Framework",
    sourceUrl: "https://www.acep.org/administration/reimbursement/reimbursement-faqs/2023-ed-em-guidelines-faqs",
    sourceNotes: "Structured around the 2023 AMA/ACEP E/M update where ED visit level (99281–99285) is driven strictly by Medical Decision Making (problems, data/independent historian/independent interpretation, and risk).",
    content: `CHIEF COMPLAINT: ***

HISTORY OF PRESENT ILLNESS:
***-year-old *** with a past medical history of *** presenting with *** starting ***.
- Context / Character / Severity: ***
- Associated symptoms: ***
- Pertinent negatives (red flags screened): Denies ***.
- Treatments tried prior to arrival: ***
- Independent historian (if applicable): History additionally obtained from *** due to ***.

PERTINENT PAST MEDICAL / SURGICAL / SOCIAL / MEDICATION REVIEW:
Reviewed in chart; pertinent updates: ***.

PHYSICAL EXAM:
- Vitals: Reviewed; notable for ***.
- General: Alert, ***, in no acute distress.
- HEENT: ***
- Cardiovascular: Regular rate and rhythm, no murmurs, normal peripheral perfusion. ***
- Pulmonary: Clear to auscultation bilaterally, no respiratory distress or wheezing. ***
- Abdomen: Soft, non-tender, non-distended, no guarding or rebound. ***
- Extremities / Skin: Warm, dry, no edema, intact distal neurovascular exam. ***
- Neurologic: Alert and oriented x***, cranial nerves II–XII grossly intact, normal strength and sensation. ***

ED DIAGNOSTIC DATA & INDEPENDENT INTERPRETATION:
- Labs reviewed: ***
- ECG (independently interpreted by me): Rate ***, rhythm ***, axis ***, intervals ***, no acute ST-T wave ischemic changes; compared to prior ECG from ***.
- Imaging / POCUS (independently reviewed): ***
- Prior / outside records reviewed: ***

MEDICAL DECISION MAKING:
- Clinical Summary: ***-year-old *** presenting with ***.
- Differential Diagnosis Considered: ***
- Clinical Reasoning & Risk Stratification: ***
- Consultations / External Discussion: Discussed with *** (***) regarding ***.

ED COURSE & RE-EVALUATION:
- Interventions / Medications administered: ***
- Re-evaluation prior to disposition: Patient re-examined at ***; symptoms ***, vital signs stable, ambulating/tolerating PO ***.

DISPOSITION & FOLLOW-UP:
- Disposition: *** (Discharged home / Admitted to *** / Transferred to ***).
- Discharge Medications / Prescriptions: ***
- Follow-Up: *** within ***.
- Return Precautions: Strict return precautions for *** discussed and understood by patient/caregiver.`
  },
  {
    id: "ed-fast-track",
    title: "Fast-Track / Low-Acuity ED Provider Note",
    category: "provider",
    tags: ["fast track", "low acuity", "urgent", "quick note", "short note", "epic"],
    summary: "Rapid, concise Epic note for straightforward minor complaints (URI, sprains, simple UTI, rashes, minor wounds).",
    sourceName: "ALiEM & EMRA Rapid Documentation Framework",
    sourceUrl: "https://www.aliem.com/",
    sourceNotes: "Built for high-throughput fast-track shifts while preserving pertinent red-flag negatives and clear MDM documentation.",
    content: `CHIEF COMPLAINT: ***

HPI:
***-year-old *** presenting with *** x *** days/hours. ***
Pertinent negatives: Denies fever, chills, chest pain, shortness of breath, or ***.

FOCUSED EXAM:
- Vitals: Stable, afebrile. ***
- General: Well-appearing, no acute distress.
- Focused System Exam: ***

DATA / TESTING:
- *** (No laboratory or imaging studies indicated based on reassuring clinical exam.)

MDM & PLAN:
- Clinical impression: ***.
- Differential considered and excluded clinically: ***.
- ED treatment: ***.
- Prescriptions / Home care: ***.
- Disposition: Discharged home in stable condition. Follow up with *** in *** days. Strict return precautions for *** reviewed and understood.`
  },
  {
    id: "ed-pediatric-provider",
    title: "Pediatric ED Provider Note",
    category: "provider",
    tags: ["pediatrics", "peds", "child", "infant", "parent historian", "weight based", "epic"],
    summary: "Pediatric-specific note capturing independent historian credit, hydration/wet diapers, birth/immunization history, and PAT.",
    sourceName: "EMRA & AAP Pediatric ED Documentation Standards",
    sourceUrl: "https://www.emra.org/",
    sourceNotes: "Explicitly documents independent caregiver historian (counts toward 2023 E/M Data), Pediatric Assessment Triangle, hydration status, and clinical rationale when avoiding unnecessary labs/imaging.",
    content: `CHIEF COMPLAINT: ***

HISTORY OF PRESENT ILLNESS:
***-year/month-old *** presenting with *** x *** days/hours.
- Independent Historian: History obtained from *** (mother / father / guardian) due to patient's young age.
- Fever: Max temp ***°F/°C at home, last antipyretic *** at ***.
- Oral Intake & Hydration: Drinking ***, *** wet diapers / voids in past 24 hours, tears present.
- Associated symptoms: ***
- Pertinent negatives: Denies respiratory distress, cyanosis, lethargy, stiff neck, bilious vomiting, or petechial rash. ***
- Birth / PMH / Immunizations: Born at *** weeks gestation, PMH ***, immunizations *** (up to date / ***).

PHYSICAL EXAM (Pediatric Assessment Triangle & Focused Exam):
- Vitals & Weight: Weight *** kg; vitals reviewed and ***.
- Appearance: Alert, interactive, playful/consolable, good eye contact, normal tone. ***
- Work of Breathing: Comfortable, no retractions, nasal flaring, grunting, or stridor at rest. ***
- Circulation / Skin: Pink, warm, capillary refill <2 seconds, moist mucous membranes, no petechiae/purpura. ***
- HEENT / Neck: TMs ***, oropharynx ***, neck supple without meningismus or lymphadenopathy. ***
- Lungs / Heart / Abdomen: ***

DIAGNOSTICS / CLINICAL ASSESSMENT:
- *** (No labs or imaging indicated given well-appearing exam and low-risk clinical criteria.)

MEDICAL DECISION MAKING:
- Differential Diagnosis: Considered ***; low clinical suspicion for serious bacterial infection / *** given ***.
- ED Course / PO Challenge: Tolerated *** mL PO in ED without emesis; weight-based *** administered with improvement.
- Disposition: Discharged home with ***. Weight-based dosing instructions, hydration targets (≥3–4 wet diapers/24 hr), pediatrician follow-up in ***, and strict return precautions reviewed with caregiver who verbalized understanding.`
  },
  {
    id: "ed-trauma-mvc",
    title: "Trauma / MVC Evaluation Note (Primary & Secondary Survey)",
    category: "provider",
    tags: ["trauma", "mvc", "mva", "fall", "atls", "primary survey", "secondary survey", "nexus", "fast"],
    summary: "ATLS-aligned trauma & MVC documentation with mechanism details, primary/secondary survey, eFAST, and clearance rules.",
    sourceName: "ACS ATLS Framework & WikiEM Trauma Documentation",
    sourceUrl: "https://wikem.org/",
    sourceNotes: "Captures mechanism of injury, restraint/airbag status, ATLS primary and head-to-toe secondary survey, eFAST interpretation, and NEXUS/Canadian C-spine clearance.",
    content: `CHIEF COMPLAINT: Trauma / *** (MVC / Fall / Assault)

MECHANISM OF INJURY:
***-year-old *** presenting after *** occurring at ***.
- MVC details (if applicable): *** mph, restrained/unrestrained ***, airbag deployment ***, intrusion/extrication ***, ambulatory at scene ***.
- Anticoagulant / antiplatelet use: *** (None / ***).
- Loss of consciousness / amnesia / headache / neck or back pain: ***.

PRIMARY SURVEY (ATLS):
- Airway: Patent, speaking clearly, cervical spine *** (immobilized in collar / cleared clinically).
- Breathing: Equal bilateral breath sounds, no chest wall instability or hypoxia.
- Circulation: Hemodynamically stable, strong symmetric distal pulses, no active external hemorrhage.
- Disability: GCS *** (E*** V*** M***), pupils *** mm equal and reactive, moving all 4 extremities spontaneously.
- Exposure: Fully exposed; no hidden lacerations, deformities, or step-offs; kept warm.

SECONDARY SURVEY:
- Head / Face: Atraumatic, no Battle sign, hemotympanum, or facial instability. ***
- Neck / C-Spine: *** (No midline cervical tenderness; NEXUS criteria met / CT obtained).
- Chest / Back / T-L Spine: No chest wall crepitus or tenderness; no midline thoracolumbar step-off or tenderness. ***
- Abdomen / Pelvis: Soft, non-tender, no seatbelt sign; pelvis stable to compression. ***
- Extremities: Full ROM, no deformity, intact distal motor/sensory/vascular exam. ***

DIAGNOSTICS & INDEPENDENT INTERPRETATION:
- eFAST Exam (independently performed/interpreted): Negative for free fluid in RUQ, LUQ, pelvis, and pericardium; bilateral lung sliding present. ***
- Labs / Imaging reviewed: ***

MDM & DISPOSITION:
- Differential considered: Intracranial hemorrhage, cervical/thoracolumbar fracture, pneumothorax, blunt solid organ injury, occult extremity fracture.
- Clinical synthesis: ***
- Disposition: *** (Safe for discharge with delayed soreness expectations, analgesics, PCP follow-up in 2–3 days, and strict trauma/head injury return precautions / Admitted to Trauma Surgery for ***).`
  },
  {
    id: "ed-reeval-course",
    title: "Re-Evaluation & Clinical Course Update",
    category: "provider",
    tags: ["reevaluation", "reassessment", "course", "update", "serial exam", "discharge readiness"],
    summary: "Quick timestamped reassessment block showing treatment response, stable vitals, and safe discharge readiness.",
    sourceName: "ACEP Risk Management & EMDocs Charting Pearls",
    sourceUrl: "https://www.emdocs.net/",
    sourceNotes: "Documents serial exams, response to ED therapy, and abnormal vital sign resolution prior to discharge—one of the highest-impact medicolegal safeguards in EM.",
    content: `ED RE-EVALUATION (***):
Patient re-examined at bedside following ***.
- Subjective response: Symptoms are *** (significantly improved / resolved / unchanged). Pain score improved from ***/10 to ***/10.
- Repeat Vitals: Reviewed; heart rate ***, BP ***, SpO2 ***% on room air, afebrile. (Prior abnormal vital sign *** has resolved.)
- Repeat Focused Exam: ***
- Functional / PO Check: Patient is ambulating steadily without dizziness and tolerating oral fluids without nausea/vomiting.
- Plan / Disposition Update: Discussed test results and working diagnosis with patient/family. Patient agrees with plan for *** and demonstrates understanding of return precautions.`
  },

  // ==================== PROCEDURE NOTES ====================
  {
    id: "proc-laceration-repair",
    title: "Laceration Repair Procedure Note",
    category: "procedures",
    tags: ["laceration", "sutures", "stitches", "staples", "dermabond", "procedure", "wound"],
    summary: "Complete Epic procedure note covering consent, length/depth, anesthesia, saline irrigation, neurovascular exam, closure, and tetanus.",
    sourceName: "WikiEM & AAFP Laceration Repair Documentation",
    sourceUrl: "https://wikem.org/",
    sourceNotes: "Includes key billing/medicolegal items: exact wound length (cm) and layer complexity, foreign body & tendon exploration, distal neurovascular status, and tetanus prophylaxis.",
    content: `PROCEDURE: *** (Simple / Intermediate / Complex) Laceration Repair
INDICATION: *** cm laceration to *** requiring closure for hemostasis, infection prevention, and cosmetic healing.
CONSENT: Informed consent obtained from *** after discussing risks (bleeding, infection, scarring, dehiscence, retained foreign body, nerve/tendon injury), benefits, and alternatives. Time-out performed.

PRE-PROCEDURE EXAM:
- Location & Dimensions: ***, measuring *** cm in length, depth ***.
- Neurovascular / Tendon Status: Distal motor, sensation (2-point discrimination where applicable), tendon integrity through full ROM, and capillary refill intact.

ANESTHESIA & PREPARATION:
- Anesthesia: *** mL of ***% lidocaine *** (with / without epinephrine) infiltrated locally (or topical LET gel applied); adequate anesthesia confirmed.
- Irrigation & Exploration: Copiously irrigated with *** mL sterile normal saline under pressure, prepped and draped in sterile fashion. Wound explored to base—no retained foreign body, joint capsule violation, or tendon laceration identified.

TECHNIQUE:
- Deep layer (if applicable): *** (None / *** absorbable buried sutures).
- Skin closure: Closed with *** (***-0 Nylon / Prolene / Fast-absorbing gut / Staples / Dermabond) in *** (simple interrupted / running / vertical mattress) fashion, total *** sutures/staples placed.
- Hemostasis & Alignment: Good wound edge eversion and hemostasis achieved; dressed with plain petroleum jelly and sterile gauze.

ESTIMATED BLOOD LOSS: Minimal (<5 mL).
COMPLICATIONS: None; patient tolerated procedure well.
TETANUS STATUS: *** (Up to date / Tdap administered today).
POST-PROCEDURE PLAN: Distal neurovascular exam intact post-procedure. Written wound care instructions provided; suture/staple removal in *** days.`
  },
  {
    id: "proc-abscess-id",
    title: "Abscess Incision & Drainage (I&D) Procedure Note",
    category: "procedures",
    tags: ["abscess", "i&d", "incision and drainage", "packing", "boil", "procedure", "pocus"],
    summary: "Standardized I&D procedure note with POCUS confirmation, local block, loculation breakup, packing details, and 48h follow-up.",
    sourceName: "WikiEM & IDSA SSTI Documentation Standards",
    sourceUrl: "https://wikem.org/",
    sourceNotes: "Documents bedside ultrasound rule-out of underlying vascular structures/pseudoaneurysm, expression of purulence, cavity exploration, and packing plan.",
    content: `PROCEDURE: Incision and Drainage (I&D) of Cutaneous Abscess
INDICATION: Fluctuant cutaneous abscess on *** measuring *** x *** cm.
CONSENT: Informed consent obtained from *** after discussing risks (pain, bleeding, scarring, recurrence, incomplete drainage), benefits, and alternatives. Time-out performed.

PRE-PROCEDURE POCUS (if performed): Soft-tissue ultrasound confirmed localized *** x *** cm fluid collection without surrounding vascular flow on color Doppler.

ANESTHESIA & PREPARATION:
- Prepped with chlorhexidine/betadine and draped in sterile fashion.
- Local field block achieved with *** mL of ***% lidocaine *** (with/without epinephrine); adequate anesthesia confirmed.

TECHNIQUE:
- Using a #11 scalpel, a *** cm linear incision was made along skin tension lines over the point of maximal fluctuance.
- Approximately *** mL of *** (purulent / serosanguinous) fluid was expressed; wound culture *** (not indicated / sent).
- Cavity gently probed with hemostat to break up loculations and copiously irrigated with sterile normal saline.
- Packing: *** (None placed / Loosely packed with *** cm of 1/4-inch iodoform/plain gauze strip with tail left protruding / Loop drain secured).
- Covered with sterile absorbent gauze dressing.

COMPLICATIONS: None; minimal bleeding, patient tolerated well.
POST-PROCEDURE PLAN: Warm moist compresses 3–4x/day; *** (return in 48 hours for packing check/removal / wound recheck in 2–3 days).`
  },
  {
    id: "proc-splint-application",
    title: "Splint / Immobilization Procedure Note",
    category: "procedures",
    tags: ["splint", "fracture", "ortho", "immobilization", "neurovascular", "procedure"],
    summary: "Essential orthopedic splint note documenting splint type, padding, position of function, and pre-/post-splint neurovascular checks.",
    sourceName: "WikiEM & AAOS Orthopedic Procedure Documentation",
    sourceUrl: "https://wikem.org/",
    sourceNotes: "Explicitly documents pre- and post-splint neurovascular status, adequate padding over bony prominences, and compartment syndrome return precautions.",
    content: `PROCEDURE: Application of *** (Posterior short-leg / Sugar-tong / Volar / Ulnar gutter / Thumb spica / Long-arm) Splint
INDICATION: Immobilization of *** (fracture / severe sprain / tendon injury) of the *** (left / right) ***.
CONSENT: Risks (skin breakdown, stiffness, tight wrap/compartment syndrome), benefits, and alternatives discussed with ***; verbal consent obtained.

PRE-SPLINT NEUROVASCULAR EXAM:
- Skin intact (no open fracture or tenting), distal pulses 2+, capillary refill <2 seconds, intact light touch and motor function of distal digits.

TECHNIQUE:
- Affected extremity positioned in *** (neutral ankle 90° / intrinsic-plus / wrist slight extension / ***).
- Stockinette applied, followed by generous Webril cotton padding (extra padding over bony prominences).
- *** (Plaster / Fiberglass / Ortho-Glass) splint measured, wetted with lukewarm water, applied smoothly without wrinkles or indentations, and secured snugly with elastic ACE wrap.
- Molded gently with palms (no fingertips) until set.

POST-SPLINT CHECK:
- Neurovascular status rechecked: Digits warm, pink, capillary refill <2 seconds, intact sensation and active movement, splint comfortable and not overly tight.
- Post-reduction X-ray (if applicable): ***.
POST-PROCEDURE PLAN: Keep splint clean and dry, elevate above heart 48–72 hours, Orthopedics follow-up in 5–7 days, strict compartment syndrome return precautions reviewed.`
  },
  {
    id: "proc-intubation-rsi",
    title: "Endotracheal Intubation (RSI) Procedure Note",
    category: "procedures",
    tags: ["intubation", "rsi", "airway", "ventilator", "etco2", "procedure", "critical care"],
    summary: "Complete emergency airway note covering indication, pre-oxygenation, RSI drugs/doses, blade/grade, depth, EtCO2 & CXR confirmation.",
    sourceName: "WikiEM & EMDocs Airway Documentation Standards",
    sourceUrl: "https://wikem.org/",
    sourceNotes: "Captures every critical airway quality metric: pre-oxygenation/apneic oxygenation, exact induction/paralytic doses, first-pass details, waveform capnography, and post-intubation sedation.",
    content: `PROCEDURE: Emergent Endotracheal Intubation (Rapid Sequence Intubation)
INDICATION: *** (Acute hypoxic/hypercapnic respiratory failure / Airway protection for GCS ≤8 / Impending airway compromise).
CONSENT: Implied consent due to emergent life-threatening condition. Time-out and airway checklist completed.

PRE-OXYGENATION & AIRWAY PREP:
- Pre-oxygenated with *** (NRB / BVM with PEEP / BiPAP / HFNC) for *** minutes; SpO2 prior to attempt ***%.
- Apneic oxygenation via nasal cannula at 15 L/min. Backup airway equipment (bougie, LMA, surgical airway kit) and suction immediately available at bedside.

MEDICATIONS ADMINISTERED:
- Induction: *** mg IV (e.g., Etomidate 0.3 mg/kg or Ketamine 1.5 mg/kg).
- Paralytic: *** mg IV (e.g., Rocuronium 1.2 mg/kg or Succinylcholine 1.5 mg/kg).

TECHNIQUE:
- Laryngoscopy: *** (Video laryngoscopy — GlideScope/C-MAC size *** blade / Direct laryngoscopy — Mac/Miller size ***).
- Glottic View: Cormack-Lehane Grade ***.
- Endotracheal Tube: Size *** cuffed ETT passed smoothly through vocal cords under direct visualization on attempt #*** (*** with/without bougie).
- Cuff inflated and ETT secured at *** cm at the teeth/lip with commercial holder.

CONFIRMATION:
- Continuous waveform capnography (EtCO2) positive with appropriate square waveform.
- Equal bilateral breath sounds auscultated; absent epigastric sounds; condensation noted in tube.
- Portable chest X-ray ordered and reviewed confirming ETT tip *** cm above carina.

POST-INTUBATION CARE & COMPLICATIONS:
- Ventilator settings: Mode ***, TV *** mL, RR ***, FiO2 ***%, PEEP *** cmH2O.
- Post-intubation analgesia/sedation initiated: ***.
- Complications: *** (None; no hypoxia, hypotension, or dental trauma).`
  },
  {
    id: "proc-central-line",
    title: "Ultrasound-Guided Central Venous Catheter Procedure Note",
    category: "procedures",
    tags: ["central line", "cvc", "ij", "femoral", "ultrasound", "procedure", "critical care"],
    summary: "Sterile ultrasound-guided CVC note with real-time visualization, guidewire confirmation, lumen aspiration/flush, and CXR check.",
    sourceName: "WikiEM & ACEP Ultrasound Procedure Documentation",
    sourceUrl: "https://wikem.org/",
    sourceNotes: "Documents full maximal sterile barrier precautions (CLABSI bundle), real-time ultrasound visualization, wire verification, and post-procedure chest radiograph.",
    content: `PROCEDURE: Ultrasound-Guided Central Venous Catheter Placement
INDICATION: *** (Vasopressor infusion / Difficult venous access / Resuscitation / Central venous monitoring).
CONSENT: Informed consent obtained from *** (or implied consent due to emergent life threat). Time-out performed.

SITE & STERILE BARRIER (CLABSI Bundle):
- Site: *** (Right internal jugular / Left internal jugular / Right femoral / Left femoral) vein.
- Full maximal sterile barrier precautions utilized: sterile cap, mask, gown, sterile gloves, full-body sterile drape, chlorhexidine skin prep allowed to dry completely, and sterile ultrasound probe cover.

TECHNIQUE:
- Local anesthesia: *** mL 1% lidocaine infiltrated (if awake).
- Under continuous real-time ultrasound guidance (images saved), target vein identified (compressible, non-pulsatile) and cannulated on pass #*** with dark non-pulsatile venous blood return.
- Guidewire advanced smoothly without resistance or ectopy; intraluminal venous wire position confirmed on ultrasound in short and long axis.
- Small skin nick made, tract dilated, and ***-French ***-lumen catheter advanced over wire to *** cm at the skin using Seldinger technique.
- Guidewire removed intact in its entirety.

CONFIRMATION & COMPLETION:
- All *** lumens aspirated easily for dark venous blood and flushed smoothly with sterile saline without resistance.
- Catheter secured with *** sutures and dressed with sterile chlorhexidine-impregnated BioPatch and transparent dressing.
- Post-procedure portable chest X-ray (for IJ/subclavian): Reviewed confirming tip at cavoatrial junction and no pneumothorax.
COMPLICATIONS: None; minimal blood loss.`
  },

  // ==================== CRITICAL CARE & DISPOSITIONS ====================
  {
    id: "crit-care-attestation",
    title: "Critical Care Time Attestation (CPT 99291 / 99292)",
    category: "critical-disp",
    tags: ["critical care", "99291", "99292", "time", "billing", "resuscitation", "attestation"],
    summary: "2023 CMS/ACEP-compliant critical care attestation documenting organ failure, imminent deterioration risk, and net time.",
    sourceName: "ACEP Critical Care Coding Guidelines (CPT 99291 / 99292)",
    sourceUrl: "https://www.acep.org/administration/reimbursement/reimbursement-faqs/critical-care-faq",
    sourceNotes: "Meets all 3 mandatory CMS/ACEP criteria: (1) acute impairment of ≥1 vital organ system, (2) high probability of imminent life-threatening deterioration, and (3) exact net time excluding separately billed procedures.",
    content: `CRITICAL CARE ATTESTATION:
I personally provided direct critical care services to this critically ill/injured patient who presented with acute impairment of one or more vital organ systems—specifically *** (respiratory failure / circulatory shock / acute neurologic failure / severe metabolic derangement / active life-threatening hemorrhage)—resulting in a high probability of imminent or life-threatening clinical deterioration.

My critical care management required high-complexity medical decision making to assess, manipulate, and support vital organ system functions, including:
- Frequent bedside evaluations and continuous hemodynamic/respiratory monitoring
- Active resuscitation and titration of *** (vasopressors / NIV or mechanical ventilation / IV fluid resuscitation / blood products / emergent medications)
- Immediate review and interpretation of urgent diagnostic labs, blood gases, ECGs, and imaging
- Direct care coordination with *** (ICU team / surgical consultant / family regarding goals of care)

CRITICAL CARE TIME:
- Total cumulative critical care time personally spent by me: *** minutes.
- Time excluded for separately billable procedures (e.g., intubation, central line, CPR): *** minutes.
- Net billable critical care time: *** minutes (99291: 30–74 min; +99292: each additional 30 min).`
  },
  {
    id: "disp-ama-refusal",
    title: "Against Medical Advice (AMA) / Refusal of Care Note",
    category: "critical-disp",
    tags: ["ama", "against medical advice", "elopement", "refusal", "capacity", "medicolegal"],
    summary: "Medicolegally thorough AMA template documenting capacity, specific risks (including death), harm-reduction plan, and open return.",
    sourceName: "ACEP & EMDocs Medicolegal AMA Documentation Guide",
    sourceUrl: "https://www.emdocs.net/",
    sourceNotes: "Focuses on the 4 pillars of decision-making capacity (understanding, appreciation, reasoning, expressing a choice) plus harm-reduction discharge care and an explicit welcome to return anytime.",
    content: `AGAINST MEDICAL ADVICE (AMA) / REFUSAL OF RECOMMENDED CARE:
Patient has elected to leave the emergency department prior to completion of recommended *** (diagnostic workup / observation / hospital admission / treatment).

DECISION-MAKING CAPACITY ASSESSMENT:
- Patient is alert, oriented x4, calm, clinically sober, and demonstrates intact decision-making capacity: they accurately articulate their current medical condition, the recommended care plan, the risks of leaving, and a consistent personal reason for refusing care.

RISKS & ALTERNATIVES DISCUSSED:
- I had a detailed bedside discussion with the patient (witnessed by ***) explaining in plain language that our medical recommendation is ***.
- Specific risks of leaving against medical advice were explicitly reviewed, including: missed life-threatening diagnosis (such as ***), worsening illness or infection, permanent disability, organ damage, and death.
- Patient's stated reason for leaving: ***.

HARM-REDUCTION PLAN & OPEN INVITATION TO RETURN:
- Alternative outpatient options were offered to maximize patient safety, including *** (prescriptions / partial results reviewed / urgent PCP follow-up in ***).
- Patient was reassured that leaving AMA does NOT prevent them from returning—they are welcome to return to this or any emergency department immediately at any time if they change their mind or symptoms worsen.
- Patient verbalized full understanding of these risks and *** (signed / declined to sign) the AMA form.`
  }
];
