// Pre-Written Emergency Medicine Basic MDM Templates (Adult & Pediatric)
// Uses Epic-native *** wildcards for personalized patient data (press F2 in Epic to jump fields).
// Maps 1-to-1 across all 67 chief complaints and 10 organ systems.

window.ED_MDMS = [
  // ==================== 1. BREATHING, COLD & ENT ====================
  {
    id: "common-cold-uri",
    title: "Common Cold / Viral URI",
    system: "breathing-ent",
    tags: ["cold", "uri", "viral", "cough", "congestion", "mdm"],
    summary: "Clinical viral URI diagnosis; documents absence of bacterial/hypoxic red flags and rationale for no labs/CXR or antibiotics.",
    content: `***-year-old *** presenting with *** days of nasal congestion, rhinorrhea, and cough.
Differential Diagnosis: Viral upper respiratory infection, influenza/COVID-19/RSV, acute bacterial sinusitis, community-acquired pneumonia, acute bronchitis.
Workup & Clinical Reasoning: Vital signs are reassuring with normal oxygenation (SpO2 ***% on RA), normal work of breathing, and clear lung auscultation without focal crackles or egophony. Rapid viral testing *** (not indicated / ***). Given stable vitals and reassuring exam, chest X-ray and laboratory studies are not clinically indicated. Presentation is most consistent with an uncomplicated viral URI; antibiotics are not indicated per CDC outpatient stewardship guidelines.
Disposition: Patient is stable, well-hydrated, and safe for discharge with supportive home care instructions, PCP follow-up if not improving after 10 days, and strict return precautions for dyspnea, chest pain, or persistent high fever.`
  },
  {
    id: "acute-bronchitis",
    title: "Acute Bronchitis (Chest Cold)",
    system: "breathing-ent",
    tags: ["bronchitis", "cough", "chest cold", "mdm"],
    summary: "Documents normal vitals/oxygenation excluding pneumonia, rationale against routine CXR/antibiotics, and supportive plan.",
    content: `***-year-old *** presenting with *** days of cough *** (productive / non-productive).
Differential Diagnosis: Acute viral bronchitis, community-acquired pneumonia, asthma/COPD exacerbation, influenza/COVID-19, pertussis, pulmonary embolism.
Workup & Clinical Reasoning: Patient is afebrile without tachycardia, tachypnea, or hypoxia (SpO2 ***% on RA), with no focal consolidation on lung exam. Chest X-ray *** (not indicated given normal vital signs and non-focal lung exam / reviewed and demonstrates no acute cardiopulmonary infiltrate). Presentation is consistent with uncomplicated acute viral bronchitis; routine antibiotics are not indicated per CDC guidelines.
Disposition: Safe for discharge with symptomatic cough/hydration management, expected 1–3 week cough duration counseling, PCP follow-up if persistent >3 weeks, and return precautions for dyspnea, wheezing, hemoptysis, or prolonged fever.`
  },
  {
    id: "mild-pneumonia-outpatient",
    title: "Mild Pneumonia (Outpatient)",
    system: "breathing-ent",
    tags: ["pneumonia", "cap", "cxr", "curb65", "psi", "mdm"],
    summary: "Captures CXR interpretation, CURB-65/PSI low-risk stratification, antibiotic selection, and safe outpatient criteria.",
    content: `***-year-old *** presenting with *** days of fever, cough, and ***.
Differential Diagnosis: Community-acquired pneumonia (CAP), acute bronchitis, viral pneumonia (influenza/COVID-19), pulmonary embolism, CHF exacerbation.
Workup & Clinical Reasoning: Chest X-ray independently reviewed and notable for *** (focal infiltrate/consolidation without large effusion or empyema). Labs *** (CBC/BMP/lactate/procalcitonin: *** / not indicated in stable outpatient CAP). Risk stratification: CURB-65 score is *** (low risk), SpO2 ***% on room air with normal ambulatory oximetry, hemodynamically stable, and able to tolerate oral therapy reliably. Initiated ATS/IDSA guideline-concordant outpatient antibiotics (***).
Disposition: *** (Safe for discharge home with 2–3 day PCP recheck and strict hypoxia/worsening return precautions / Admitted to *** for IV antibiotics and supplemental oxygen given ***).`
  },
  {
    id: "asthma-flare-up",
    title: "Asthma Flare-Up",
    system: "breathing-ent",
    tags: ["asthma", "wheezing", "albuterol", "steroids", "peak flow", "mdm"],
    summary: "Documents ED bronchodilator + steroid response, repeat exam/SpO2 stability, and safe discharge vs. admission criteria.",
    content: `***-year-old *** with history of asthma presenting with *** hours/days of wheezing and dyspnea triggered by ***.
Differential Diagnosis: Acute asthma exacerbation, viral URI/pneumonia, COPD exacerbation, anaphylaxis, pneumothorax, foreign body aspiration, CHF.
Workup & Clinical Reasoning: Treated in ED with *** (albuterol/ipratropium nebulizers x*** and systemic corticosteroid ***). Chest X-ray *** (not indicated without fever or focal findings / reviewed and negative for infiltrate or pneumothorax). Re-evaluation following therapy demonstrates *** (markedly improved air movement, resolved wheezing/retractions, speaking in full sentences, SpO2 ***% on RA, peak flow ***).
Disposition: *** (Safe for discharge on albuterol rescue inhaler, short oral steroid burst, continued daily controller, 3–5 day follow-up, and strict return precautions / Admitted to *** for continuous bronchodilators and monitoring given ***).`
  },
  {
    id: "middle-ear-infection",
    title: "Middle Ear Infection (Acute Otitis Media)",
    system: "breathing-ent",
    tags: ["otitis media", "ear infection", "ear pain", "peds", "aom", "mdm"],
    summary: "Clinical otoscopic diagnosis; excludes mastoiditis/meningitis without labs/imaging; documents antibiotic vs. watchful waiting.",
    content: `***-year/month-old *** presenting with *** days of *** (left/right/bilateral) ear pain *** and fever.
Differential Diagnosis: Acute otitis media (AOM), otitis externa, otitis media with effusion, mastoiditis, viral URI, referred dental/TMJ pain.
Workup & Clinical Reasoning: Otoscopic exam demonstrates *** (erythematous, bulging, immobile tympanic membrane). Critically, there is no postauricular erythema, edema, tenderness, or auricular protrusion to suggest mastoiditis, and no meningismus or focal neurologic deficits. No blood work or imaging is clinically indicated. Per AAP guidelines, initiated *** (weight-based amoxicillin *** / 48–72 hour watchful waiting with analgesia).
Disposition: Well-appearing and safe for discharge with analgesic dosing, PCP/pediatrician follow-up if not improving in 48–72 hours, and return precautions for postauricular swelling, stiff neck, worsening headache, or persistent fever.`
  },
  {
    id: "swimmers-ear",
    title: "Swimmer's Ear (Acute Otitis Externa)",
    system: "breathing-ent",
    tags: ["otitis externa", "swimmers ear", "ear canal", "ear drops", "mdm"],
    summary: "Documents canal exam excluding necrotizing/malignant otitis externa, topical drop choice, and dry-ear plan.",
    content: `***-year-old *** presenting with *** days of *** (left/right) ear pain and canal drainage following ***.
Differential Diagnosis: Acute otitis externa (AOE), acute otitis media with perforation, malignant/necrotizing otitis externa, auricular cellulitis/perichondritis, foreign body.
Workup & Clinical Reasoning: Exam reveals tragal tenderness and external auditory canal edema/erythema with *** (TM intact / partially visualized). Patient is *** (immunocompetent / diabetic — no cranial nerve deficits, granulation tissue, or severe deep bone pain to suggest necrotizing otitis externa). No labs or imaging required. Prescribed AAO-HNS first-line topical antimicrobial drops (***; safe if TM integrity uncertain) and oral analgesia; systemic antibiotics are not indicated without spreading periauricular cellulitis.
Disposition: Safe for discharge with 7–10 day dry-ear precautions, 2–3 day follow-up if not improving, and return precautions for fever, facial redness, or worsening pain.`
  },
  {
    id: "strep-throat",
    title: "Strep Throat (GAS Pharyngitis)",
    system: "breathing-ent",
    tags: ["strep", "sore throat", "pharyngitis", "centor", "pta", "epiglottitis", "mdm"],
    summary: "Documents Centor/McIsaac risk, high-risk airway/abscess exclusion on exam, RADT/culture result, and antibiotic plan.",
    content: `***-year-old *** presenting with *** days of sore throat *** and fever.
Differential Diagnosis: Group A Streptococcal (GAS) pharyngitis, viral pharyngitis, infectious mononucleosis, peritonsillar abscess (PTA), retropharyngeal abscess, epiglottitis, Lemierre syndrome.
Workup & Clinical Reasoning: High-risk deep-space neck infection and airway compromise are clinically unlikely given absence of drooling, stridor, muffled "hot potato" voice, trismus, uvular deviation, tonsillar asymmetry, or neck stiffness/unilateral swelling. Modified Centor/McIsaac score is ***. Rapid Strep antigen test is *** (positive / negative — throat culture sent per pediatric guidelines). No blood tests or neck imaging are indicated given low-risk exam and ability to swallow fluids comfortably. Prescribed *** (amoxicillin/penicillin/alternative) per IDSA guidelines.
Disposition: Tolerating PO fluids and safe for discharge with 12–24 hour return-to-school/work guidance, analgesia, and strict airway/abscess return precautions.`
  },
  {
    id: "sinus-infection",
    title: "Sinus Infection (Acute Rhinosinusitis)",
    system: "breathing-ent",
    tags: ["sinusitis", "sinus", "facial pain", "congestion", "mdm"],
    summary: "Differentiates viral vs. bacterial sinusitis criteria, excludes orbital/intracranial extension clinically, no sinus CT needed.",
    content: `***-year-old *** presenting with *** days of facial pressure, nasal congestion, and purulent nasal discharge.
Differential Diagnosis: Acute viral rhinosinusitis, acute bacterial rhinosinusitis (ABRS), migraine/tension headache, dental infection, orbital/preseptal cellulitis, intracranial extension.
Workup & Clinical Reasoning: Exam shows no periorbital edema/erythema, normal extraocular movements without pain, normal visual acuity, and no focal neurologic deficits or meningismus—making orbital or intracranial complications unlikely. Sinus CT/X-ray and blood tests are not indicated in uncomplicated acute rhinosinusitis per AAO-HNS guidelines. Symptoms *** (do / do not) meet bacterial criteria (persistent ≥10 days, severe onset, or double-sickening); plan is *** (supportive saline/intranasal steroid therapy / amoxicillin-clavulanate ***).
Disposition: Safe for discharge with symptomatic care, PCP follow-up if not improving in 3–5 days, and strict return precautions for eye swelling, vision changes, severe headache, or high fever.`
  },
  {
    id: "nosebleed-stopped",
    title: "Nosebleed (Epistaxis)",
    system: "breathing-ent",
    tags: ["epistaxis", "nosebleed", "bleeding", "anticoagulant", "packing", "mdm"],
    summary: "Documents anterior source control, hemodynamic stability, anticoagulant/coag review, and packing vs. non-packing plan.",
    content: `***-year-old *** (*** on/not on anticoagulation/antiplatelets) presenting with *** (left/right/bilateral) epistaxis lasting ***.
Differential Diagnosis: Anterior Kiesselbach plexus epistaxis, posterior epistaxis, hypertension-associated bleeding, coagulopathy/supratherapeutic anticoagulation, nasal mass/trauma.
Workup & Clinical Reasoning: Anterior rhinoscopy demonstrated ***; bleeding controlled with *** (direct pressure / topical oxymetazoline / silver nitrate cautery / anterior nasal packing ***). Posterior oropharynx inspected and clear of ongoing brisk bleeding. Labs *** (not indicated given brief self-limited bleed and hemodynamic stability / CBC and INR reviewed: ***). Blood pressure ***.
Disposition: Hemodynamically stable with complete hemostasis after observation; safe for discharge with AAO-HNS moisturizing/pinching instructions, *** (48–72 hr packing removal plan / no packing), and return precautions for recurrent bleeding >15–20 minutes or dizziness.`
  },
  {
    id: "croup-child-mild",
    title: "Croup (Pediatric, Mild)",
    system: "breathing-ent",
    tags: ["croup", "barking cough", "stridor", "peds", "dexamethasone", "mdm"],
    summary: "Pediatric clinical diagnosis (no labs/X-ray needed); documents absence of stridor at rest, dexamethasone response, and safe discharge.",
    content: `***-month/year-old *** presenting with *** days of barking cough and hoarseness.
Differential Diagnosis: Viral croup (laryngotracheobronchitis), foreign body aspiration, bacterial tracheitis, epiglottitis, retropharyngeal abscess, anaphylaxis.
Workup & Clinical Reasoning: Child is well-appearing, interactive, and well-hydrated without drooling, toxic appearance, or severe distress, making epiglottitis, bacterial tracheitis, and airway foreign body clinically unlikely. No laboratory tests or neck X-rays are indicated for classic mild croup. Treated with oral dexamethasone *** mg (0.6 mg/kg) *** (and racemic epinephrine nebulizer — observed ≥*** hours afterward). Re-evaluation shows no stridor at rest, normal work of breathing, and SpO2 ***% on RA.
Disposition: *** (Safe for discharge home with pediatrician follow-up in 1–2 days and strict stridor/retractions return precautions / Admitted for persistent stridor at rest requiring repeated racemic epinephrine).`
  },

  // ==================== 2. EYE & DENTAL CARE ====================
  {
    id: "pink-eye-conjunctivitis",
    title: "Pink Eye (Conjunctivitis)",
    system: "eye-dental",
    tags: ["conjunctivitis", "pink eye", "red eye", "fluorescein", "mdm"],
    summary: "Documents visual acuity, normal pupils/anterior chamber, negative fluorescein exam excluding keratitis/uveitis/glaucoma.",
    content: `***-year-old *** (*** contact lens / non-contact lens wearer) presenting with *** days of *** (left/right/bilateral) eye redness and *** discharge.
Differential Diagnosis: Viral conjunctivitis, bacterial conjunctivitis, allergic conjunctivitis, corneal abrasion/ulcer, infectious keratitis, acute angle-closure glaucoma, anterior uveitis.
Workup & Clinical Reasoning: Visual acuity is intact (OD ***, OS ***), pupils are equal and reactive, cornea is clear without opacity or infiltrate, and fluorescein staining under cobalt blue light shows no epithelial defect or dendritic lesion. No severe deep eye pain, photophobia, or periorbital/orbital cellulitis signs. Plan: *** (supportive artificial tears & hygiene for likely viral conjunctivitis / topical antibiotic drops *** for suspected bacterial etiology).
Disposition: Safe for discharge with strict contact-lens hold, 3–5 day follow-up if not improving, and return precautions for worsening pain, blurry vision, or light sensitivity.`
  },
  {
    id: "scratched-eye-corneal-abrasion",
    title: "Scratched Eye (Corneal Abrasion)",
    system: "eye-dental",
    tags: ["corneal abrasion", "scratched eye", "fluorescein", "slit lamp", "mdm"],
    summary: "Documents fluorescein defect, eyelid eversion (no retained FB), negative Seidel/globe rupture, and antipseudomonal coverage if contacts.",
    content: `***-year-old *** presenting with acute *** (left/right) eye pain and foreign-body sensation after ***.
Differential Diagnosis: Corneal abrasion, retained corneal/subtarsal foreign body, corneal ulcer/microbial keratitis, open globe injury, traumatic iritis/hyphema.
Workup & Clinical Reasoning: Visual acuity OD ***, OS ***. Slit-lamp and fluorescein exam demonstrates *** superficial corneal epithelial defect with negative Seidel sign, deep and quiet anterior chamber (no hyphema/hypopyon), and no corneal infiltrate. Upper eyelid everted—no retained subtarsal foreign body identified. Prescribed topical antibiotic prophylaxis (*** — antipseudomonal fluoroquinolone if contact lens wearer) and oral analgesia; eye patching avoided per AAO guidance.
Disposition: Safe for discharge with strict no-rub/no-contact-lens instructions, Ophthalmology/Optometry recheck within 24–48 hours, and return precautions for worsening pain, decreased vision, or purulent discharge.`
  },
  {
    id: "toothache-dental-abscess",
    title: "Toothache / Dental Abscess",
    system: "eye-dental",
    tags: ["toothache", "dental abscess", "tooth pain", "ludwig", "mdm"],
    summary: "Excludes Ludwig angina/deep-space neck infection clinically; documents ADA first-line NSAID+APAP pain plan and antibiotic criteria.",
    content: `***-year-old *** presenting with *** days of dental pain localized to ***.
Differential Diagnosis: Reversible/irreversible pulpitis, periapical dental abscess, periodontal infection, Ludwig angina / submandibular space infection, parapharyngeal abscess, maxillary sinusitis.
Workup & Clinical Reasoning: Airway is patent with normal voice, no drooling, no trismus, soft and non-elevated floor of mouth, and no spreading facial/cervical fluctuance or systemic toxicity—making deep-space neck infection clinically unlikely. Labs/CT neck *** (not indicated given localized exam / reviewed: ***). Per ADA 2024 acute dental pain guidelines, recommended first-line scheduled NSAID + acetaminophen analgesia (plus *** antibiotic if spreading soft tissue swelling/abscess).
Disposition: Safe for discharge with urgent dental follow-up within 1–2 days and strict return precautions for facial/jaw swelling, trismus, dysphagia, voice change, or fever.`
  },
  {
    id: "subconjunctival-hemorrhage",
    title: "Broken Blood Vessel in the Eye",
    system: "eye-dental",
    tags: ["subconjunctival hemorrhage", "red eye", "blood pressure", "mdm"],
    summary: "Excludes globe trauma/hyphema, checks visual acuity and BP/anticoagulation, reassures benign resolution.",
    content: `***-year-old *** presenting with acute painless bright red patch on the *** (left/right) sclera noticed ***.
Differential Diagnosis: Benign subconjunctival hemorrhage (spontaneous or Valsalva-related), traumatic globe injury/retrobulbar hemorrhage, hyphema, coagulopathy/supratherapeutic anticoagulation, hypertensive urgency.
Workup & Clinical Reasoning: Visual acuity is normal, extraocular movements are full and painless, pupils are symmetric and reactive, and anterior chamber is clear without hyphema. No significant blunt/penetrating orbital trauma. Blood pressure is ***; anticoagulation history reviewed (*** — INR checked if indicated: ***). Presentation is classic for benign subconjunctival hemorrhage requiring no intervention.
Disposition: Reassured and safe for discharge with artificial tears for mild scratchiness, PCP blood pressure follow-up, and return precautions for eye pain, vision changes, or recurrent spontaneous bleeding.`
  },

  // ==================== 3. HEART, CHEST & FAINTING ====================
  {
    id: "chest-pain-low-risk",
    title: "Chest Pain (Low-Risk / Negative ED Workup)",
    system: "heart-chest",
    tags: ["chest pain", "acs", "heart score", "troponin", "ekg", "pe", "mdm"],
    summary: "2021 AHA/ACC & ACEP aligned MDM: ECG interpretation, serial hs-troponins, HEART/PERC scores, and shared decision-making.",
    content: `***-year-old *** with PMH of *** presenting with *** hours of chest pain described as ***.
Differential Diagnosis: Acute coronary syndrome (STEMI/NSTEMI/unstable angina), pulmonary embolism, aortic dissection, pneumothorax, pericarditis/myocarditis, esophageal/GI etiology, musculoskeletal chest wall pain.
Workup & Clinical Reasoning: Independently interpreted 12-lead ECG shows *** (no acute ST-T ischemic changes; compared with prior ECG from ***). Serial high-sensitivity troponins at 0 and *** hours are *** (negative / non-rising). Chest X-ray reviewed and shows no pneumothorax, widened mediastinum, or acute infiltrate. Additional labs (CBC/BMP/D-dimer): ***. Risk stratification: HEART score is *** (low risk, ≤3); PE risk assessed via PERC/Wells (***). Pain is *** (resolved / improved). Shared decision-making conducted regarding low short-term MACE risk and safe outpatient evaluation per 2021 AHA/ACC Chest Pain Guideline.
Disposition: *** (Hemodynamically stable and safe for discharge with 2–3 day PCP/cardiology follow-up and strict 911 return precautions / Admitted to *** for serial testing and telemetry given ***).`
  },
  {
    id: "chest-wall-muscle-pain",
    title: "Chest Wall / Muscle Pain",
    system: "heart-chest",
    tags: ["chest wall", "costochondritis", "chest pain", "msk", "mdm"],
    summary: "Rules out cardiac/pulmonary emergencies before attributing chest pain to reproducible musculoskeletal etiology.",
    content: `***-year-old *** presenting with *** days of localized ***-sided chest wall pain worsened by movement/palpation.
Differential Diagnosis: Musculoskeletal chest wall strain / costochondritis, acute coronary syndrome, pulmonary embolism, pneumothorax, pneumonia/pleurisy, herpes zoster.
Workup & Clinical Reasoning: Vital signs are normal with SpO2 ***% on RA. Exam notable for focal reproducible chest wall tenderness matching patient's exact pain, with clear lungs and no rash. ECG independently interpreted: *** (normal sinus rhythm, no acute ischemia). Additional testing *** (troponin/CXR: *** / not indicated given very low clinical probability and classic reproducible MSK presentation).
Disposition: Safe for discharge with rest, ice/heat, OTC anti-inflammatory/analgesic plan, 3–5 day PCP follow-up, and explicit 911 cardiac/pulmonary return precautions.`
  },
  {
    id: "high-blood-pressure",
    title: "High Blood Pressure (No Urgent Symptoms)",
    system: "heart-chest",
    tags: ["hypertension", "htn", "high blood pressure", "end organ", "acep", "mdm"],
    summary: "ACEP clinical policy MDM: screens and excludes acute target-organ damage, documents rationale against acute IV/PO lowering.",
    content: `***-year-old *** with history of *** presenting with elevated blood pressure (*** / *** mmHg).
Differential Diagnosis: Asymptomatic/uncontrolled chronic hypertension, hypertensive emergency with acute end-organ injury (ACS, acute heart failure/pulmonary edema, stroke/ICH, aortic dissection, acute kidney injury, preeclampsia if pregnant).
Workup & Clinical Reasoning: Thorough symptom screen and exam negative for chest pain, dyspnea, focal neurologic deficits, encephalopathy, papilledema/vision loss, or acute tearing back/flank pain. Testing *** (not routinely indicated in asymptomatic elevated BP per ACEP Clinical Policy / BMP/ECG/UA reviewed and negative for acute target-organ injury: ***). Per ACEP guidelines, rapid acute ED blood pressure lowering is avoided to prevent hypoperfusion; chronic regimen *** (continued / initiated ***).
Disposition: Safe for discharge with AM/PM home BP log, low-sodium counseling, PCP follow-up within 1 week, and strict hypertensive-emergency return precautions.`
  },
  {
    id: "simple-fainting-vasovagal",
    title: "Simple Fainting (Vasovagal Syncope)",
    system: "heart-chest",
    tags: ["syncope", "fainting", "vasovagal", "ecg", "san francisco", "mdm"],
    summary: "2017 AHA/ACC/HRS syncope MDM: ECG screening for arrhythmia/QTc/Brugada, low-risk vasovagal features, driving/hydration plan.",
    content: `***-year-old *** presenting after a brief transient loss of consciousness lasting *** following ***.
Differential Diagnosis: Reflex/vasovagal syncope, orthostatic hypotension/dehydration, cardiac arrhythmia (VT/SVT/heart block/long QT/Brugada), structural heart disease/AS, pulmonary embolism, seizure, GI bleed/ectopic pregnancy.
Workup & Clinical Reasoning: History features classic benign vasovagal prodrome (lightheadedness, diaphoresis, tunnel vision while standing) with rapid complete recovery and no exertional/supine onset or family history of sudden cardiac death. Independently interpreted 12-lead ECG shows NSR, normal axis/PR/QRS/QTc (*** ms), no ischemic changes, WPW, or Brugada pattern. Labs *** (glucose/CBC/BMP/hCG: ***). Orthostatics and repeat vitals stable; trauma exam negative.
Disposition: *** (Low-risk vasovagal syncope safe for discharge with hydration/counterpressure counseling, temporary driving hold until PCP clearance in 3–5 days, and strict return precautions / Admitted to telemetry for ***).`
  },
  {
    id: "palpitations-negative-workup",
    title: "Palpitations (Negative ED Workup)",
    system: "heart-chest",
    tags: ["palpitations", "arrhythmia", "ekg", "svt", "afib", "pvc", "mdm"],
    summary: "Documents ECG/telemetry rhythm review, electrolyte/thyroid/anemia evaluation, and outpatient ambulatory monitor plan.",
    content: `***-year-old *** presenting with intermittent palpitations lasting *** without syncope or chest pain.
Differential Diagnosis: Benign PVCs/PACs, supraventricular tachycardia (SVT), paroxysmal atrial fibrillation/flutter, ventricular arrhythmia, hyperthyroidism, anemia, electrolyte derangement, dehydration/stimulant-induced sinus tachycardia.
Workup & Clinical Reasoning: Independently interpreted 12-lead ECG shows normal sinus rhythm at *** bpm with normal QTc and no pre-excitation (WPW), Brugada, or ischemia; ED telemetry monitoring revealed ***. Labs reviewed: *** (CBC, BMP/Mg, TSH, troponin if indicated). Patient is asymptomatic with normal hemodynamics and no structural heart red flags.
Disposition: *** (Safe for discharge with hydration, trigger/caffeine avoidance, symptom diary, and 3–5 day PCP/cardiology follow-up for outpatient event monitor / Admitted to telemetry given ***).`
  },

  // ==================== 4. STOMACH & DIGESTIVE ====================
  {
    id: "abdominal-pain-negative-workup",
    title: "Abdominal Pain (Negative ED Workup)",
    system: "stomach-gi",
    tags: ["abdominal pain", "belly pain", "non-specific", "appendicitis", "ct", "mdm"],
    summary: "Documents serial abdominal exams, targeted labs/imaging excluding surgical abdomen, PO tolerance, and close PCP recheck.",
    content: `***-year-old *** presenting with *** hours/days of *** abdominal pain.
Differential Diagnosis: Appendicitis, cholecystitis/biliary colic, pancreatitis, bowel obstruction, perforated viscus, nephrolithiasis, UTI, gastroenteritis/gastritis, ectopic pregnancy/ovarian torsion (if applicable), non-specific abdominal pain.
Workup & Clinical Reasoning: Labs reviewed: *** (CBC, CMP, lipase, urinalysis, urine hCG if applicable). Imaging *** (CT abdomen/pelvis / RUQ or pelvic ultrasound: *** / deferred given benign serial exams and low clinical suspicion). Serial abdominal exams remain soft without rebound, rigidity, or focal peritonitis; vital signs normal and afebrile. Symptoms improved following ***, and patient tolerated PO challenge in ED.
Disposition: *** (Safe for discharge with bland diet, NSAID avoidance, 1–2 day PCP recheck, and strict surgical-abdomen return precautions / Admitted to *** for ***).`
  },
  {
    id: "stomach-bug-nvd",
    title: "Stomach Bug (Acute Gastroenteritis)",
    system: "stomach-gi",
    tags: ["gastroenteritis", "nausea", "vomiting", "diarrhea", "zofran", "mdm"],
    summary: "Excludes surgical abdomen/sepsis/severe electrolyte derangement; documents antiemetic/hydration response and PO tolerance.",
    content: `***-year-old *** presenting with *** days of nausea, vomiting, and non-bloody watery diarrhea.
Differential Diagnosis: Viral acute gastroenteritis, bacterial/toxin-mediated enteritis, appendicitis, bowel obstruction, diabetic ketoacidosis, pregnancy/hyperemesis, medication adverse effect.
Workup & Clinical Reasoning: Abdomen is soft without focal guarding or peritonitis; patient is afebrile without severe sepsis signs. Labs *** (not indicated in mild immunocompetent viral AGE / BMP, CBC, lipase, urine hCG reviewed: ***). Treated with *** (ondansetron *** mg and oral/IV hydration *** mL); patient now tolerates oral fluids without emesis with stable vitals. Antibiotics and empiric loperamide are not indicated per IDSA infectious diarrhea guidelines.
Disposition: Safe for discharge with small-sip oral rehydration plan, bland diet progression, hand hygiene, and strict dehydration/bloody-stool return precautions.`
  },
  {
    id: "constipation-adult",
    title: "Constipation (Adult)",
    system: "stomach-gi",
    tags: ["constipation", "bowel", "sbo", "miralax", "mdm"],
    summary: "Excludes mechanical bowel obstruction/ischemia; documents benign exam, PEG 3350 bowel regimen, and red-flag precautions.",
    content: `***-year-old *** presenting with *** days of decreased bowel movements and mild lower abdominal discomfort.
Differential Diagnosis: Functional/medication-induced constipation, fecal impaction, small or large bowel obstruction, diverticulitis, colorectal mass, pelvic pathology.
Workup & Clinical Reasoning: Patient is passing flatus without intractable vomiting, fever, or severe distension. Abdomen is soft without guarding, rebound, or palpable surgical mass. Labs/imaging *** (not indicated given reassuring clinical exam / abdominal X-ray or CT reviewed showing moderate stool burden without obstruction or free air). Initiated AGA/ACG first-line osmotic bowel regimen (polyethylene glycol 17 g daily) with hydration and fiber.
Disposition: Safe for discharge with PCP follow-up if recurrent and strict return precautions for worsening pain, vomiting, inability to pass gas, fever, or hematochezia.`
  },
  {
    id: "acid-reflux-gastritis",
    title: "Acid Reflux / Stomach Irritation (GERD / Gastritis)",
    system: "stomach-gi",
    tags: ["gerd", "reflux", "gastritis", "epigastric", "acs", "gi bleed", "mdm"],
    summary: "Rules out ACS and upper GI bleed before attributing epigastric discomfort to GERD/gastritis; documents H2B/PPI plan.",
    content: `***-year-old *** presenting with *** days of burning epigastric/substernal discomfort worse after meals or lying flat.
Differential Diagnosis: GERD / gastritis / peptic ulcer disease, acute coronary syndrome (epigastric anginal equivalent), biliary colic, pancreatitis, esophageal perforation, upper GI bleeding.
Workup & Clinical Reasoning: Denies melena, hematemesis, dysphagia, or syncope. Abdomen is soft with mild epigastric tenderness and no peritoneal signs. ECG *** (independently interpreted: no acute ischemia / not indicated). Labs *** (troponin/CBC/CMP/lipase: *** / not indicated). Symptoms improved significantly following ED *** (antacid/famotidine/GI cocktail). Initiated ACG-aligned H2 blocker or PPI therapy and lifestyle/NSAID-avoidance counseling.
Disposition: Safe for discharge with 1–2 week PCP follow-up and strict GI-bleed and cardiac return precautions.`
  },
  {
    id: "hemorrhoids",
    title: "Hemorrhoids",
    system: "stomach-gi",
    tags: ["hemorrhoids", "rectal bleeding", "anorectal", "mdm"],
    summary: "Excludes perianal abscess, significant GI hemorrhage, and strangulated prolapse; documents ASCRS conservative regimen.",
    content: `***-year-old *** presenting with *** days of perianal discomfort and scant bright red blood on wiping.
Differential Diagnosis: Uncomplicated internal/external hemorrhoids, thrombosed external hemorrhoid, anal fissure, perianal abscess, lower GI bleed, anorectal malignancy.
Workup & Clinical Reasoning: Hemodynamically stable without orthostasis or large-volume hematochezia. External anorectal exam shows *** (non-strangulated hemorrhoids without fluctuance, spreading cellulitis, or necrotic thrombosis). Labs *** (not indicated given minor self-limited bleeding and normal vitals / CBC Hgb ***). Per ASCRS guidelines, recommended conservative sitz baths, high fiber/PEG stool softener, and short-term topical 1% hydrocortisone (≤7 days).
Disposition: Safe for discharge with PCP follow-up (including age-appropriate colonoscopy screening discussion) and return precautions for heavy bleeding, worsening pain, fever, or dizziness.`
  },
  {
    id: "anal-fissure",
    title: "Anal Fissure",
    system: "stomach-gi",
    tags: ["anal fissure", "rectal pain", "anorectal", "mdm"],
    summary: "Documents visible fissure without perianal abscess/fistula, ASCRS sitz bath + stool softener + topical vasodilator plan.",
    content: `***-year-old *** presenting with *** days of sharp pain during defecation and scant bright red spotting.
Differential Diagnosis: Acute/chronic anal fissure, thrombosed hemorrhoid, perianal abscess, proctitis, inflammatory bowel disease.
Workup & Clinical Reasoning: Patient is afebrile and hemodynamically stable. Focused external perianal inspection reveals *** (posterior/anterior midline mucosal tear without fluctuant mass, purulence, or induration to suggest perianal abscess). No labs or imaging indicated. Initiated ASCRS first-line therapy: warm sitz baths, daily polyethylene glycol + fiber, and topical *** (diltiazem 2%/nifedipine ointment and/or lidocaine gel).
Disposition: Safe for discharge with 4–6 week follow-up if not healed and return precautions for fever, spreading swelling/pus, heavy bleeding, or uncontrolled pain.`
  },
  {
    id: "gallbladder-pain-biliary-colic",
    title: "Gallbladder Pain (Biliary Colic)",
    system: "stomach-gi",
    tags: ["gallbladder", "biliary colic", "gallstones", "ruq", "ultrasound", "mdm"],
    summary: "Documents RUQ ultrasound excluding acute cholecystitis/CBD dilation, normal LFTs/WBC, pain resolution, and outpatient surgery referral.",
    content: `***-year-old *** presenting with episodic right upper quadrant abdominal pain after eating.
Differential Diagnosis: Symptomatic cholelithiasis (biliary colic), acute cholecystitis, choledocholithiasis, ascending cholangitis, gallstone pancreatitis, peptic ulcer disease, ACS.
Workup & Clinical Reasoning: RUQ ultrasound reviewed and shows *** (cholelithiasis without gallbladder wall thickening >3 mm, pericholecystic fluid, sonographic Murphy sign, or CBD dilation). Labs reviewed: WBC ***, AST/ALT ***, Alk Phos ***, total bilirubin ***, lipase *** (no cholestasis, hepatitis, or pancreatitis). Pain resolved in ED following *** and patient tolerates PO without nausea.
Disposition: *** (Safe for discharge on strict low-fat diet, outpatient General Surgery/PCP referral within 1–2 weeks, and strict cholecystitis/cholangitis return precautions / Admitted to General Surgery given ***).`
  },
  {
    id: "mild-diverticulitis",
    title: "Mild Diverticulitis (Uncomplicated)",
    system: "stomach-gi",
    tags: ["diverticulitis", "llq", "ct", "aga", "mdm"],
    summary: "Documents CT-confirmed uncomplicated diverticulitis (no abscess/perforation), AGA selective-antibiotic decision, and 2–3d recheck.",
    content: `***-year-old *** presenting with *** days of left lower quadrant abdominal pain.
Differential Diagnosis: Acute uncomplicated colonic diverticulitis, complicated diverticulitis (abscess/perforation), colitis, nephrolithiasis, ovarian/gynecologic pathology, bowel obstruction.
Workup & Clinical Reasoning: CT abdomen/pelvis reviewed and demonstrates acute uncomplicated ***-sided colonic diverticulitis without abscess, extraluminal air/perforation, or obstruction. Labs reviewed: WBC ***, BMP ***, lactate ***. Patient is immunocompetent, afebrile/non-toxic, hemodynamically stable, and tolerating clear liquids in ED. Per 2021 AGA Clinical Practice Update, managed as outpatient with *** (selective observation without antibiotics / oral antibiotics ***), clear-liquid diet progression, and acetaminophen (avoiding NSAIDs).
Disposition: *** (Safe for discharge with 2–3 day PCP recheck and strict worsening/fever return precautions / Admitted for IV antibiotics and surgical evaluation given ***).`
  },

  // ==================== 5. URINARY & WOMEN'S HEALTH ====================
  {
    id: "bladder-infection-uti",
    title: "Bladder Infection (Uncomplicated UTI)",
    system: "urinary-womens",
    tags: ["uti", "cystitis", "dysuria", "urinalysis", "mdm"],
    summary: "Excludes pyelonephritis/STI/sepsis; documents UA findings, IDSA first-line antibiotic choice, and culture follow-up plan.",
    content: `***-year-old *** presenting with *** days of dysuria, urinary frequency, and urgency.
Differential Diagnosis: Uncomplicated acute cystitis, pyelonephritis, STI/urethritis/vaginitis, nephrolithiasis, pelvic inflammatory disease.
Workup & Clinical Reasoning: Afebrile without flank/CVA tenderness, nausea/vomiting, or systemic sepsis signs, making pyelonephritis unlikely. Urinalysis notable for *** (leukocyte esterase, nitrites, pyuria); urine pregnancy test *** (negative / N/A); urine culture *** (sent / not required in simple cystitis). Prescribed IDSA first-line oral antibiotic (***) plus optional short-term phenazopyridine (≤2 days).
Disposition: Safe for discharge with hydration instructions, pending culture callback awareness, and return precautions for fever, chills, flank pain, vomiting, or lack of improvement after 48 hours.`
  },
  {
    id: "mild-kidney-infection",
    title: "Mild Kidney Infection (Outpatient Pyelonephritis)",
    system: "urinary-womens",
    tags: ["pyelonephritis", "kidney infection", "flank pain", "culture", "mdm"],
    summary: "Documents hemodynamic stability, PO tolerance, pending urine culture, first ED antibiotic dose, and 48–72h recheck.",
    content: `***-year-old *** presenting with *** days of fever, dysuria, and ***-sided flank pain.
Differential Diagnosis: Acute pyelonephritis, obstructing infected nephrolithiasis, uncomplicated cystitis, appendicitis/pelvic pathology, sepsis.
Workup & Clinical Reasoning: Urinalysis shows ***; urine culture sent for susceptibility testing. Labs reviewed: WBC ***, Cr ***, urine hCG ***. Renal imaging *** (not indicated in uncomplicated outpatient pyelonephritis / CT or ultrasound reviewed without hydronephrosis or abscess). Patient received first dose of *** (IV/PO antibiotic) + antipyretic/fluids in ED, is hemodynamically stable without sepsis, and tolerates PO reliably. Discharged on IDSA-concordant oral antibiotic course (***).
Disposition: *** (Safe for outpatient management with 2–3 day PCP recheck, culture follow-up, and strict return precautions / Admitted for IV antibiotics given ***).`
  },
  {
    id: "small-kidney-stone",
    title: "Small Kidney Stone (Uncomplicated Nephrolithiasis)",
    system: "urinary-womens",
    tags: ["kidney stone", "nephrolithiasis", "flank pain", "ct", "flomax", "mdm"],
    summary: "Rules out infected obstructing stone, AAA, and AKI; documents stone size/location, MET (tamsulosin), pain control, and urology follow-up.",
    content: `***-year-old *** presenting with acute ***-sided flank pain radiating to the groin.
Differential Diagnosis: Uncomplicated nephrolithiasis, obstructing infected stone/urosepsis, pyelonephritis, abdominal aortic aneurysm (if >50 yrs), ovarian/testicular torsion, appendicitis.
Workup & Clinical Reasoning: Labs reviewed: Cr *** (no acute kidney injury), WBC ***, UA *** (hematuria without pyuria/infection), urine hCG ***. Imaging (CT KUB / renal POCUS) demonstrates *** mm *** (proximal/mid/distal) ureteral stone with *** hydronephrosis and no perinephric abscess or AAA. Critically, patient is afebrile without infection signs, pain is well controlled after ***, and patient tolerates PO. Discharged on AUA-aligned regimen: NSAID/acetaminophen analgesia, ondansetron PRN, *** (tamsulosin 0.4 mg daily for distal stone ≤10 mm), and urine strainer.
Disposition: *** (Safe for discharge with 1–2 week Urology/PCP follow-up and strict emergent fever/intractable pain return precautions / Admitted for emergent urologic decompression given ***).`
  },
  {
    id: "vaginal-infection-yeast-bv",
    title: "Vaginal Infection (Yeast / Bacterial Vaginosis)",
    system: "urinary-womens",
    tags: ["vaginal infection", "bv", "yeast", "sti", "pid", "mdm"],
    summary: "Excludes PID/ectopic/complicated STI; documents CDC 2021 targeted therapy (BV/yeast) and pending STI testing follow-up.",
    content: `***-year-old *** presenting with *** days of vaginal discharge, odor, or pruritus.
Differential Diagnosis: Bacterial vaginosis (BV), vulvovaginal candidiasis, trichomoniasis, cervicitis (chlamydia/gonorrhea), pelvic inflammatory disease (PID), UTI.
Workup & Clinical Reasoning: Afebrile without lower abdominal tenderness, cervical motion tenderness, or adnexal tenderness/mass—making PID and tubo-ovarian abscess unlikely. Urine hCG ***. Wet prep / vaginal swab notable for *** (STI NAATs sent if indicated). Prescribed CDC 2021 guideline therapy (*** — metronidazole / fluconazole / topical azole) and discussed hygiene and partner/abstinence guidance.
Disposition: Safe for discharge with PCP/GYN follow-up if persistent and return precautions for fever, severe pelvic pain, or vomiting.`
  },
  {
    id: "early-pregnancy-bleeding",
    title: "Early Pregnancy Bleeding (Stable)",
    system: "urinary-womens",
    tags: ["pregnancy", "first trimester", "bleeding", "ectopic", "rhogam", "hcg", "mdm"],
    summary: "Rules out ruptured ectopic/hemodynamic instability; documents pelvic US (IUP vs PUL), Rh status/RhoGAM, and 48h hCG plan.",
    content: `***-year-old *** G***P*** at *** weeks gestation presenting with *** hours/days of light vaginal bleeding *** and mild cramping.
Differential Diagnosis: Threatened miscarriage / subchorionic hemorrhage, ectopic pregnancy, incomplete/inevitable miscarriage, cervical/vaginal source, gestational trophoblastic disease.
Workup & Clinical Reasoning: Hemodynamically stable with soft, non-tender abdomen and non-brisk bleeding on exam. Labs reviewed: quantitative beta-hCG ***, blood type/Rh *** (RhoGAM *** administered / not indicated), CBC Hgb ***. Pelvic ultrasound demonstrates *** (intrauterine pregnancy with fetal cardiac activity / pregnancy of unknown location without free fluid or adnexal mass). Per ACOG Practice Bulletin 200, patient is stable for outpatient expectant follow-up.
Disposition: *** (Safe for discharge with pelvic rest, acetaminophen only, OB-GYN 48-hour repeat quantitative hCG/US follow-up, and strict ectopic/hemorrhage return precautions / Admitted to OB-GYN for ***).`
  },
  {
    id: "menstrual-cramps-pelvic-pain",
    title: "Menstrual Cramps / Mild Pelvic Pain",
    system: "urinary-womens",
    tags: ["menstrual cramps", "dysmenorrhea", "pelvic pain", "torsion", "ectopic", "mdm"],
    summary: "Excludes pregnancy/ectopic, ovarian torsion, PID, and appendicitis; documents ACOG first-line NSAID therapy.",
    content: `***-year-old *** presenting with *** days of lower abdominal cramping associated with menses.
Differential Diagnosis: Primary dysmenorrhea, endometriosis, ovarian cyst/torsion, ectopic pregnancy, pelvic inflammatory disease, appendicitis, UTI.
Workup & Clinical Reasoning: Urine pregnancy test is negative. Patient is afebrile and hemodynamically stable with soft abdomen and no unilateral adnexal peritoneal signs or cervical motion tenderness. Additional labs/pelvic ultrasound *** (not indicated given classic benign exam / reviewed without torsion, TOA, or free fluid: ***). Pain improved in ED with ***. Recommended ACOG first-line NSAIDs and topical heat.
Disposition: Safe for discharge with PCP/GYN follow-up for recurrent symptoms and strict return precautions for fever, severe unilateral pain, heavy bleeding, or syncope.`
  }
];

window.ED_MDMS.push(
  // ==================== 6. BACK, BONES & JOINTS ====================
  {
    id: "mvc-negative-workup",
    title: "Motor Vehicle Collision (MVC) – Negative Workup",
    system: "back-bones-joints",
    tags: ["mvc", "mva", "trauma", "nexus", "fast", "ct", "mdm"],
    summary: "Documents mechanism, ATLS exam, NEXUS/C-spine clearance, eFAST/imaging results, and delayed-injury return precautions.",
    content: `***-year-old *** presenting after *** (restrained/unrestrained) motor vehicle collision at *** mph with *** airbag deployment.
Differential Diagnosis: Intracranial hemorrhage/concussion, cervical/thoracolumbar spine fracture, blunt chest/abdominal solid organ injury, pneumothorax, extremity fracture, myofascial strain/whiplash.
Workup & Clinical Reasoning: Primary and secondary ATLS trauma surveys reveal GCS 15, normal vital signs, no midline spinal tenderness/step-offs (NEXUS criteria *** met / CT obtained), clear lungs, soft non-tender abdomen without seatbelt sign, stable pelvis, and intact neurovascular exam. Diagnostics *** (eFAST negative for free fluid; CT/X-ray/labs reviewed without acute traumatic injury: *** / imaging deferred given low-risk mechanism and negative clinical decision rules).
Disposition: *** (Ambulatory, pain well controlled, safe for discharge with delayed soreness expectations, analgesics, 2–3 day PCP follow-up, and strict trauma/head-injury return precautions / Admitted to Trauma for ***).`
  },
  {
    id: "low-back-pain-muscle-strain",
    title: "Low Back Pain / Muscle Strain",
    system: "back-bones-joints",
    tags: ["low back pain", "lbp", "cauda equina", "epidural abscess", "aaa", "mdm"],
    summary: "ACP-aligned MDM screening cauda equina, epidural abscess, fracture, and AAA; documents why routine lumbar imaging is not indicated.",
    content: `***-year-old *** presenting with *** days of acute low back pain following ***.
Differential Diagnosis: Mechanical lumbar strain, lumbar disc herniation/radiculopathy, cauda equina syndrome, spinal epidural abscess/osteomyelitis, vertebral compression fracture, AAA, nephrolithiasis.
Workup & Clinical Reasoning: Red-flag screen negative for IV drug use, fever, malignancy history, major trauma, saddle anesthesia, bowel/bladder incontinence or urinary retention, and progressive lower extremity weakness. Neurologic exam shows 5/5 bilateral lower extremity strength, intact sensation, symmetric reflexes, and normal gait. Per ACP guidelines, routine lumbar X-ray/MRI and labs are not indicated in uncomplicated acute mechanical back pain without red flags. Post-void residual / labs / imaging *** (not indicated / ***).
Disposition: Safe for discharge with ACP-recommended gentle activity, heat, NSAIDs/acetaminophen, PCP follow-up in 2–4 weeks if persistent, and strict cauda equina return precautions.`
  },
  {
    id: "neck-strain-whiplash",
    title: "Neck Strain / Whiplash",
    system: "back-bones-joints",
    tags: ["neck strain", "whiplash", "nexus", "cervical spine", "mdm"],
    summary: "Documents NEXUS/Canadian C-spine clearance, normal distal neuro exam, and rationale for conservative mobility over rigid collar.",
    content: `***-year-old *** presenting with *** hours/days of neck stiffness and paraspinal soreness after ***.
Differential Diagnosis: Cervical myofascial strain (whiplash), cervical spine fracture/ligamentous instability, cervical radiculopathy, vertebral/carotid artery dissection, meningitis.
Workup & Clinical Reasoning: Patient is alert, non-intoxicated, without distracting injury, midline bony cervical tenderness, or focal neurologic deficits—meeting NEXUS low-risk criteria (*** C-spine imaging deferred / CT C-spine reviewed without acute fracture or malalignment). Upper/lower extremity strength and sensation intact; no Horner syndrome, ataxia, or severe headache to suggest dissection.
Disposition: Safe for discharge with ice/heat progression, gentle ROM, NSAIDs/acetaminophen, 1–2 week PCP follow-up, and strict neurologic/weakness return precautions.`
  },
  {
    id: "ankle-sprain",
    title: "Ankle Sprain",
    system: "back-bones-joints",
    tags: ["ankle sprain", "ottawa", "fracture", "ortho", "mdm"],
    summary: "Documents Ottawa Ankle Rules assessment, X-ray interpretation if obtained, distal neurovascular integrity, and functional bracing.",
    content: `***-year-old *** presenting with *** (left/right) ankle pain and swelling after an inversion/eversion twist.
Differential Diagnosis: Lateral/medial ankle ligament sprain, malleolar/talus/base-of-5th-metatarsal fracture, syndesmotic (high ankle) injury, Achilles tendon rupture.
Workup & Clinical Reasoning: Exam shows focal soft-tissue swelling/tenderness over *** with intact Achilles Thompson squeeze test, no proximal fibular (Maisonneuve) tenderness, and intact distal sensation, capillary refill, and dorsalis pedis/PT pulses. Ottawa Ankle Rules *** (negative—X-rays not indicated / positive—ankle/foot X-rays reviewed without acute displaced fracture or mortise widening).
Disposition: Safe for discharge in functional ankle brace with R.I.C.E., protected weight-bearing as tolerated, analgesics, 5–7 day PCP/ortho follow-up if not improving, and neurovascular return precautions.`
  },
  {
    id: "knee-sprain-bruise",
    title: "Knee Sprain / Bruise",
    system: "back-bones-joints",
    tags: ["knee sprain", "ottawa knee", "ligament", "septic arthritis", "dvt", "mdm"],
    summary: "Documents Ottawa Knee Rules, ligament/extensor mechanism exam, absence of septic joint/vascular injury, and ortho follow-up.",
    content: `***-year-old *** presenting with *** (left/right) knee pain after ***.
Differential Diagnosis: Knee sprain/contusion, meniscal or cruciate/collateral ligament tear, patellar/tibial plateau fracture, septic arthritis, crystal arthropathy, DVT.
Workup & Clinical Reasoning: Extensor mechanism intact (able to perform straight leg raise), no gross joint instability or locked knee, afebrile without warm erythematous effusion to suggest septic joint, and symmetric distal pulses/sensation. Ottawa Knee Rules *** (negative—X-rays not indicated / knee X-rays reviewed without acute fracture or lipohemarthrosis).
Disposition: Safe for discharge with knee immobilizer/sleeve, crutches if needed, R.I.C.E., NSAIDs/acetaminophen, orthopedic/PCP follow-up within 1 week, and return precautions for locking, hot/red swelling, or calf swelling/numbness.`
  },
  {
    id: "wrist-sprain-bruise",
    title: "Wrist Sprain / Bruise",
    system: "back-bones-joints",
    tags: ["wrist sprain", "scaphoid", "snuffbox", "distal radius", "mdm"],
    summary: "Documents wrist X-ray review, explicit anatomic snuffbox/scaphoid check, intact median/ulnar/radial nerves, and 7–10d recheck.",
    content: `***-year-old *** presenting with *** (left/right) wrist pain after *** (FOOSH / twist).
Differential Diagnosis: Wrist sprain/contusion, occult scaphoid fracture, distal radius/ulnar fracture, perilunate/carpal instability, TFCC tear.
Workup & Clinical Reasoning: Wrist X-rays (including scaphoid views) reviewed without acute displaced fracture or carpal malalignment. Anatomic snuffbox tenderness is *** (absent / present—placed in thumb spica splint for possible occult scaphoid fracture). Distal median, ulnar, and radial motor/sensory function and capillary refill are intact.
Disposition: Safe for discharge in *** (wrist splint / thumb spica), ice/elevation, analgesics, 7–10 day PCP/orthopedic recheck (repeat imaging if thumb-base pain persists), and neurovascular return precautions.`
  },
  {
    id: "broken-collarbone-clavicle",
    title: "Broken Collarbone (Clavicle Fracture)",
    system: "back-bones-joints",
    tags: ["clavicle fracture", "collarbone", "sling", "pneumothorax", "skin tenting", "mdm"],
    summary: "Excludes open fracture, skin tenting, brachial plexus/subclavian injury, and pneumothorax; documents sling and 5–7d ortho follow-up.",
    content: `***-year-old *** presenting with *** (left/right) clavicle pain and deformity after ***.
Differential Diagnosis: Isolated clavicle fracture, open fracture/skin tenting, brachial plexus or subclavian vascular injury, pneumothorax/hemothorax, AC joint separation.
Workup & Clinical Reasoning: Clavicle X-ray confirms *** (non-displaced / minimally displaced midshaft/distal) clavicle fracture without pneumothorax. Skin overlying the fracture is intact without blanching, tenting, or open wound. Distal radial pulse 2+ and symmetric, capillary refill <2 sec, and full median/ulnar/radial motor and sensory exam intact; lungs clear bilaterally.
Disposition: Placed in arm sling for comfort; safe for discharge with analgesics, 5–7 day Orthopedics follow-up to discuss definitive non-operative vs. operative management per AAOS guidelines, and strict tenting/neurovascular/dyspnea return precautions.`
  },
  {
    id: "fracture-splint-care",
    title: "Fracture & Splint Care",
    system: "back-bones-joints",
    tags: ["fracture", "splint", "compartment syndrome", "ortho", "mdm"],
    summary: "Documents fracture classification, closed/neurovascularly intact status, post-splint neurovascular recheck, and ortho follow-up.",
    content: `***-year-old *** presenting with *** (left/right) *** pain after ***.
Differential Diagnosis: Closed extremity fracture, open fracture, neurovascular injury, acute compartment syndrome, concomitant adjacent joint injury.
Workup & Clinical Reasoning: Radiographs reviewed showing *** fracture of *** (*** closed, no open skin defect). *** (Closed reduction performed under *** with post-reduction X-ray confirming acceptable alignment / Splinted in situ.) Placed in well-padded *** splint. Post-splint neurovascular recheck confirms warm pink digits, capillary refill <2 sec, intact distal sensation and motor function, and well-controlled pain.
Disposition: *** (Safe for discharge with elevation, dry splint care, analgesics, 5–7 day Orthopedics follow-up, and explicit compartment syndrome return precautions / Admitted to Orthopedics for operative fixation given ***).`
  },
  {
    id: "bruised-cracked-ribs",
    title: "Bruised or Cracked Ribs",
    system: "back-bones-joints",
    tags: ["rib fracture", "chest trauma", "pneumothorax", "splenic", "incentive spirometry", "mdm"],
    summary: "Excludes pneumothorax, hemothorax, flail chest, and intra-abdominal solid organ injury; emphasizes multimodal pain + pulmonary hygiene.",
    content: `***-year-old *** presenting with focal ***-sided rib pain after blunt chest trauma.
Differential Diagnosis: Rib contusion/uncomplicated rib fracture, pneumothorax/hemothorax, pulmonary contusion, flail chest, liver/splenic injury (lower ribs), cardiac contusion.
Workup & Clinical Reasoning: Vital signs normal with SpO2 ***% on RA and ability to take deep breaths comfortably after analgesia. Chest X-ray *** (and abdominal evaluation/CT if lower ribs: ***) shows *** without pneumothorax, hemothorax, widened mediastinum, or flail segment. Patient is low risk for respiratory decompensation (*** isolated rib(s), age <65 / good pulmonary reserve).
Disposition: *** (Safe for discharge with scheduled multimodal analgesia, hourly pillow-splinted deep breathing/incentive spirometry, no chest binding, 1-week PCP follow-up, and dyspnea/fever return precautions / Admitted for aggressive pain control and pulmonary monitoring given ***).`
  },
  {
    id: "gout-flare",
    title: "Gout Flare",
    system: "back-bones-joints",
    tags: ["gout", "septic arthritis", "podagra", "crystal", "arthrocentesis", "mdm"],
    summary: "Differentiates gout from septic arthritis (documents arthrocentesis or clinical exclusion), flare therapy, and continuing chronic ULT.",
    content: `***-year-old *** (*** with/without prior gout history) presenting with acute onset *** joint pain, erythema, and swelling.
Differential Diagnosis: Acute gout flare, septic arthritis, pseudogout (CPPD), cellulitis, fracture/trauma, reactive arthritis.
Workup & Clinical Reasoning: Afebrile without systemic toxicity or bacteremia risk factors; *** (classic podagra/prior crystal-proven gout—arthrocentesis deferred / arthrocentesis performed demonstrating *** negatively birefringent crystals, WBC ***, negative Gram stain). Labs *** (BMP/Cr *** reviewed to guide NSAID/colchicine safety). Initiated ACR 2020 flare therapy (*** — oral steroid / colchicine / NSAID) and instructed patient NOT to stop chronic daily urate-lowering therapy.
Disposition: Safe for discharge with rest/elevation/hydration, 1–2 week PCP follow-up, and strict return precautions for fever, chills, or worsening pain.`
  },

  // ==================== 7. CUTS, STITCHES & ABSCESSES ====================
  {
    id: "stitches-face-neck",
    title: "Laceration Repair – Face or Neck",
    system: "cuts-stitches",
    tags: ["laceration", "face", "neck", "stitches", "facial nerve", "tetanus", "mdm"],
    summary: "Excludes facial nerve/parotid duct/lacrimal/deep neck injury; documents cosmetic repair, 3–5d removal, and tetanus status.",
    content: `***-year-old *** presenting with a *** cm *** laceration following ***.
Differential Diagnosis: Simple/complex facial laceration, retained foreign body, facial nerve branch injury, parotid duct/lacrimal canaliculus involvement, underlying facial bone fracture.
Workup & Clinical Reasoning: Thorough exam confirms intact facial nerve branches (CN VII symmetric), intact globe/eyelid margin and lacrimal system, no vermilion border step-off or cartilage exposure requiring specialist repair, and no underlying fracture tenderness. Wound copiously irrigated, explored with no retained foreign body, and repaired cleanly with ***. Tetanus prophylaxis verified (***).
Disposition: Safe for discharge with Vaseline wound care, sun protection, 3–5 day suture removal plan, and infection/dehiscence return precautions.`
  },
  {
    id: "stitches-scalp-body-limbs",
    title: "Laceration Repair – Scalp, Body, Arms, or Legs",
    system: "cuts-stitches",
    tags: ["laceration", "stitches", "staples", "scalp", "extremity", "mdm"],
    summary: "Excludes deep neurovascular/tendon/joint-capsule injury and retained FB; documents irrigation, closure, tetanus, and 7–10d removal.",
    content: `***-year-old *** presenting with a *** cm laceration to the *** following ***.
Differential Diagnosis: Superficial/deep laceration, retained foreign body (glass/metal/wood), tendon/nerve/arterial injury, open fracture or joint capsule violation.
Workup & Clinical Reasoning: Distal neurovascular exam and full active range of motion are intact. Wound explored under local anesthesia through full ROM with no tendon, deep neurovascular, or foreign-body involvement (X-ray *** not indicated / negative for radiopaque FB). Irrigated with saline and closed with ***. Tetanus status verified (***); prophylactic antibiotics *** (not indicated in clean immunocompetent wound / prescribed ***).
Disposition: Safe for discharge with 24h dry care, 7–10 day suture removal (7–14 days if staples), and infection return precautions.`
  },
  {
    id: "stitches-hands-feet-joints",
    title: "Laceration Repair – Hands, Feet, or Over Joints",
    system: "cuts-stitches",
    tags: ["laceration", "hand", "foot", "joint", "tendon", "flexor", "mdm"],
    summary: "Documents meticulous 2-point discrimination, FDS/FDP/extensor tendon checks, negative open-joint exam, and 10–14d removal.",
    content: `***-year-old *** presenting with a *** cm laceration over the *** (hand/foot/joint) following ***.
Differential Diagnosis: Laceration with occult flexor/extensor tendon injury, digital nerve/arterial injury, open joint capsule, retained foreign body, fight-bite/animal-bite contamination.
Workup & Clinical Reasoning: Detailed pre-anesthesia exam confirms intact 2-point discrimination (<6 mm), brisk capillary refill, and full FDS/FDP/extensor tendon strength against resistance with no pain on passive stretch. Wound explored directly under local anesthesia—no tendon laceration, joint capsule violation, or retained foreign body (X-ray ***). Repaired with ***; tetanus updated (***).
Disposition: Safe for discharge with 24–48h elevation, gentle movement restrictions, 10–14 day suture removal, and strict infection/tendon/numbness return precautions.`
  },
  {
    id: "puncture-wound",
    title: "Puncture Wound",
    system: "cuts-stitches",
    tags: ["puncture", "nail", "foreign body", "pseudomonas", "tetanus", "mdm"],
    summary: "Documents foreign-body imaging/exploration, neurovascular exam, open healing rationale, tetanus update, and targeted antibiotic decision.",
    content: `***-year-old *** presenting with a puncture wound to the *** after ***.
Differential Diagnosis: Simple puncture wound, retained foreign body, deep plantar/palmar space infection, osteomyelitis/septic arthritis (Pseudomonas if through sneaker), tetanus exposure.
Workup & Clinical Reasoning: Distal neurovascular exam and joint mobility are intact without deep compartment tenderness or ascending lymphangitis. Imaging *** (X-ray / bedside ultrasound negative for retained radiopaque/radiolucent foreign body / not indicated). Wound cleansed and left open to heal by secondary intention per standard wound care. Tetanus booster *** (given / up to date within 5 years); antibiotics *** (not indicated / prescribed *** given high-risk mechanism/comorbidity).
Disposition: Safe for discharge with daily soap-and-water washing, elevation, 2–3 day recheck if redness develops, and deep-infection return precautions.`
  },
  {
    id: "drained-skin-abscess",
    title: "Drained Skin Abscess (I&D)",
    system: "cuts-stitches",
    tags: ["abscess", "i&d", "mrsa", "ssti", "pocus", "mdm"],
    summary: "Documents POCUS/fluctuance, successful I&D drainage, IDSA antibiotic criteria (only if surrounding cellulitis/systemic/immunocompromised), and 48h check.",
    content: `***-year-old *** presenting with a painful fluctuant abscess on *** x *** days.
Differential Diagnosis: Cutaneous abscess (MRSA/MSSA), surrounding cellulitis, necrotizing soft tissue infection (NSTI), hidradenitis, epidermal inclusion cyst, pseudoaneurysm/hernia.
Workup & Clinical Reasoning: Patient is afebrile without sepsis, crepitus, bullae, or pain out of proportion to suggest NSTI. Bedside soft-tissue ultrasound confirmed localized fluid collection without Doppler flow. Under local anesthesia, abscess underwent successful I&D with purulent expression and irrigation (*** packing placed / no packing). Per IDSA SSTI guidelines, adjunctive oral MRSA-active antibiotics *** (not needed for simple drained abscess in healthy host / prescribed *** given surrounding cellulitis/comorbidity).
Disposition: Safe for discharge with warm compresses, clean gauze, 48-hour packing/wound recheck, and spreading-infection return precautions.`
  },

  // ==================== 8. SKIN, ALLERGIES & BURNS ====================
  {
    id: "mild-skin-infection-cellulitis",
    title: "Mild Skin Infection (Cellulitis)",
    system: "skin-allergy-burns",
    tags: ["cellulitis", "ssti", "nsti", "dvt", "pen mark", "mdm"],
    summary: "Excludes NSTI, drainable abscess, DVT, and sepsis; documents border marking, IDSA oral antibiotic choice, elevation, and 48h recheck.",
    content: `***-year-old *** presenting with *** days of spreading erythema, warmth, and tenderness on the ***.
Differential Diagnosis: Uncomplicated non-purulent/purulent cellulitis, underlying drainable abscess, necrotizing soft tissue infection (NSTI), DVT, stasis dermatitis, contact dermatitis.
Workup & Clinical Reasoning: Afebrile and hemodynamically stable without systemic toxicity, hypotension, skin necrosis, hemorrhagic bullae, crepitus, or pain out of proportion to exam—making NSTI clinically unlikely. Bedside ultrasound *** (negative for drainable abscess / not indicated). Erythema borders marked with skin pen. Labs *** (not indicated in mild outpatient cellulitis / WBC, Cr, lactate reviewed: ***). Prescribed IDSA-concordant oral antibiotics (***) for 5–7 days.
Disposition: *** (Safe for outpatient management with limb elevation, 48-hour PCP recheck, and strict progression/sepsis return precautions / Admitted for IV antibiotics given ***).`
  },
  {
    id: "contact-rash-poison-ivy",
    title: "Contact Rash (Allergic Contact Dermatitis)",
    system: "skin-allergy-burns",
    tags: ["contact dermatitis", "poison ivy", "rash", "steroids", "mdm"],
    summary: "Distinguishes contact dermatitis from cellulitis/zoster/SJS; documents mucosal exam and topical vs. 14–21d oral steroid taper.",
    content: `***-year-old *** presenting with *** days of intensely pruritic erythematous/vesicular rash on *** after exposure to ***.
Differential Diagnosis: Allergic/irritant contact dermatitis (e.g., Toxicodendron/poison ivy), cellulitis/secondary impetigo, herpes zoster, urticaria, erythema multiforme/SJS.
Workup & Clinical Reasoning: Rash distribution is classic for contact exposure without dermatomal neuralgia, mucosal ulceration, systemic fever/toxicity, or purulent secondary infection; airway and eyes unaffected. No labs indicated. Plan: wash exposed clothing/gear, cool compresses/oatmeal baths, antihistamine for itch, and *** (topical steroid cream / 14–21 day oral prednisone taper to prevent rebound given extensive/facial involvement).
Disposition: Safe for discharge with PCP follow-up if not improving and return precautions for secondary infection, facial/eye swelling, or dyspnea.`
  },
  {
    id: "hives-mild-allergic-reaction",
    title: "Hives / Mild Allergic Reaction",
    system: "skin-allergy-burns",
    tags: ["hives", "urticaria", "allergic reaction", "anaphylaxis", "epipen", "mdm"],
    summary: "Confirms single-organ cutaneous involvement (no anaphylaxis/airway/hypotension), antihistamine response, and 911/EpiPen plan.",
    content: `***-year-old *** presenting with acute pruritic urticarial plaques after exposure to *** (unknown / ***).
Differential Diagnosis: Acute uncomplicated urticaria / mild allergic reaction, anaphylaxis (multisystem), angioedema, viral exanthem, drug eruption, mast cell disorder.
Workup & Clinical Reasoning: Vital signs are normal without hypotension, tachycardia, or hypoxia. Oropharynx clear without lip/tongue/uvular angioedema, lungs clear without wheezing or stridor, and no persistent GI symptoms—confirming single-organ cutaneous reaction without anaphylaxis criteria per AAAAI/ACAAI 2023 guidelines. Treated in ED with *** (cetirizine/diphenhydramine/famotidine ± steroid) with marked symptomatic improvement after observation.
Disposition: Safe for discharge on daily non-sedating H1 blocker (cetirizine/loratadine) ± H2 blocker, trigger avoidance, *** (EpiPen prescribed if high-risk allergen), and strict 911 anaphylaxis/biphasic return precautions.`
  },
  {
    id: "minor-burn",
    title: "Minor Thermal Burn",
    system: "skin-allergy-burns",
    tags: ["burn", "tbsa", "aba", "blister", "tetanus", "mdm"],
    summary: "Documents burn depth, %TBSA, exclusion of ABA burn-center referral criteria (face/hands/joints/inhalation/circumferential), and wound plan.",
    content: `***-year-old *** presenting with a *** (superficial / superficial partial-thickness) thermal burn to *** from ***.
Differential Diagnosis: Minor outpatient thermal burn, deep partial-/full-thickness burn, circumferential neurovascular compromise, inhalation injury, non-accidental trauma (screened in pediatrics).
Workup & Clinical Reasoning: Estimated burn size is ***% TBSA (<10% adult / <5% pediatric) without involvement of face, hands, feet, genitalia, perineum, or major joints, and no electrical, chemical, circumferential, or inhalation injury—does NOT meet ABA burn center transfer criteria. Distal neurovascular exam intact. Burn gently cleansed, dressed with petroleum jelly/bacitracin and non-stick Telfa dressing; prophylactic oral antibiotics are not indicated per ABA guidelines. Tetanus updated (***).
Disposition: Safe for discharge with daily gentle dressing care, multimodal analgesia, 2–5 day wound recheck, and infection return precautions.`
  },

  // ==================== 9. HEAD, CONCUSSION & DIZZINESS ====================
  {
    id: "tension-headache-migraine",
    title: "Tension Headache or Migraine (Improved)",
    system: "head-neuro",
    tags: ["headache", "migraine", "sah", "meningitis", "ottawa sah", "acep", "mdm"],
    summary: "Screens thunderclap/SAH, meningitis, CVT, GCA, and mass; documents normal neuro/fundoscopic exam, ED cocktail response, and return signs.",
    content: `***-year-old *** (*** with/without prior migraine history) presenting with *** hours/days of *** headache.
Differential Diagnosis: Primary migraine or tension-type headache, subarachnoid hemorrhage (SAH), bacterial/viral meningitis, intracranial mass/ICH, cerebral venous sinus thrombosis, temporal arteritis (if >50 yrs), preeclampsia (if pregnant).
Workup & Clinical Reasoning: Red-flag screen negative for thunderclap/peak-at-onset pain, fever/meningismus, immunocompromised state, new focal neurologic deficit, papilledema/vision loss, or pregnancy. Full neurologic exam is intact (CN II–XII, motor/sensory 5/5, normal coordination/gait). Non-contrast head CT / LP / ESR *** (not indicated per ACEP Acute Headache Policy given classic primary headache and negative red flags / reviewed and negative for hemorrhage or mass: ***). Symptoms improved markedly after ED therapy (***).
Disposition: Pain controlled, ambulating steadily, safe for discharge with acute rescue guidance (≤2–3 days/week to avoid rebound), PCP/neurology follow-up, and strict CNS red-flag return precautions.`
  },
  {
    id: "mild-head-injury-concussion",
    title: "Mild Head Injury / Concussion (Adult)",
    system: "head-neuro",
    tags: ["concussion", "mtbi", "canadian ct head", "head injury", "ich", "mdm"],
    summary: "2023 ACEP mTBI MDM: documents GCS 15, anticoagulation screen, Canadian CT Head Rule / CT result, and safe home observation.",
    content: `***-year-old *** (*** not on / on anticoagulants) presenting after blunt head trauma from *** with *** (no / brief) loss of consciousness.
Differential Diagnosis: Uncomplicated mild traumatic brain injury (concussion), intracranial hemorrhage (SDH/EDH/SAH), skull fracture, cervical spine injury.
Workup & Clinical Reasoning: GCS is 15 with normal cranial nerves, strength, sensation, coordination, and gait; no signs of basilar skull fracture or cervical spine tenderness. Evaluated using Canadian CT Head Rule: *** (low-risk criteria met—head CT deferred per 2023 ACEP mTBI Policy / non-contrast head CT reviewed and negative for acute intracranial hemorrhage or fracture). Patient remained neurologically intact during ED observation.
Disposition: Safe for discharge with responsible adult observation, 24–48 hr cognitive/physical rest, gradual activity return, no contact sports/driving until cleared, acetaminophen only for 24h, PCP follow-up in 2–3 days, and strict ICH return precautions.`
  },
  {
    id: "positional-vertigo-bppv",
    title: "Positional Vertigo (BPPV)",
    system: "head-neuro",
    tags: ["vertigo", "bppv", "hints", "dix hallpike", "epley", "stroke", "grace-3", "mdm"],
    summary: "2023 SAEM GRACE-3 & AAO-HNS MDM: documents triggered episodic timing, positive Dix-Hallpike/Epley response, normal cerebellar/gait exam excluding stroke.",
    content: `***-year-old *** presenting with brief (<1 min) episodes of spinning vertigo triggered by head position changes (rolling in bed / looking up).
Differential Diagnosis: Posterior-canal benign paroxysmal positional vertigo (BPPV), vestibular neuritis, posterior-circulation stroke (cerebellar/brainstem), Meniere disease, vestibular migraine, orthostasis.
Workup & Clinical Reasoning: Timing and triggers are classic for triggered episodic vestibular syndrome (t-EVS). Focused neurologic exam shows intact cranial nerves, no diplopia/dysarthria/dysphagia, no limb dysmetria/ataxia, and ability to walk unaided without severe truncal ataxia—making posterior-circulation stroke unlikely per 2023 SAEM GRACE-3 guidelines. Dix-Hallpike maneuver reproduced brief upbeat torsional nystagmus; Epley canalith repositioning maneuver performed with symptomatic improvement. Routine head CT/MRI is low-yield and not indicated for classic BPPV.
Disposition: Safe for discharge with fall/driving precautions, home Epley instructions, brief meclizine (max 1–3 days only), 1-week PCP/vestibular PT follow-up, and strict stroke red-flag return precautions.`
  },

  // ==================== 10. PEDIATRICS ====================
  {
    id: "peds-fever-over-3-months",
    title: "Fever in a Child (>3 Months Old)",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "fever", "viral", "sbi", "uti", "mdm"],
    summary: "Clinical pediatric assessment (often no blood tests needed): documents well-appearing PAT, immunizations, hydration, source exam, and UTI/SBI risk.",
    content: `***-month/year-old *** (immunizations ***) presenting with *** days of fever (Tmax ***°F/°C) and ***.
Differential Diagnosis: Uncomplicated viral febrile illness, acute otitis media, viral/GAS pharyngitis, urinary tract infection, pneumonia, occult bacteremia, meningitis.
Workup & Clinical Reasoning: Child is well-appearing, alert, interactive, playful/consolable with normal tone, strong cry, normal work of breathing, moist mucous membranes, and capillary refill <2 sec. Full source exam (TMs, oropharynx, supple neck without meningismus, clear lungs, benign abdomen, skin free of petechiae) reveals ***. Given age >3 months, fully immunized status, reassuring exam, and normal hydration, blood work and chest X-ray are NOT clinically indicated (*** urine testing deferred given clear viral source / UA reviewed: ***). Responded well to weight-based antipyretic in ED.
Disposition: Tolerating PO fluids; safe for discharge with weight-based acetaminophen/ibuprofen comfort dosing (no aspirin), pediatrician follow-up if fever persists >3 days, and strict return precautions.`
  },
  {
    id: "peds-bronchiolitis-rsv",
    title: "Bronchiolitis / RSV (Pediatric)",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "bronchiolitis", "rsv", "suctioning", "aap", "mdm"],
    summary: "AAP clinical diagnosis (no CXR, labs, albuterol, or antibiotics needed): documents WOB, SpO2, suctioning response, and PO hydration check.",
    content: `***-month-old *** (born at *** weeks, PMH ***) presenting on day *** of nasal congestion, cough, and mild wheezing/crackles.
Differential Diagnosis: Viral bronchiolitis (RSV/rhinovirus/hMPV), bacterial pneumonia, viral croup, reactive airway disease, foreign body aspiration, congenital heart disease.
Workup & Clinical Reasoning: Per AAP Bronchiolitis Clinical Practice Guideline, bronchiolitis is a clinical diagnosis—chest X-ray, blood work, routine viral panels, albuterol, steroids, and antibiotics are NOT indicated in uncomplicated mild disease. Following nasal saline and gentle suctioning in ED, child has comfortable work of breathing (no severe retractions, grunting, or apnea), SpO2 ***% persistently on room air, and successfully fed *** in ED.
Disposition: *** (Low risk and safe for discharge home with frequent nasal saline/suctioning, small frequent feeds, day 3–5 peak counseling, 1–2 day pediatrician follow-up, and strict respiratory/dehydration return precautions / Admitted for oxygen/respiratory support or hydration given ***).`
  },
  {
    id: "peds-hand-foot-mouth",
    title: "Hand, Foot, and Mouth Disease (Pediatric)",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "hfmd", "mouth sores", "dehydration", "mdm"],
    summary: "Clinical diagnosis (no labs needed): documents characteristic oral/palmoplantar lesions, absence of meningitis/dehydration, and PO challenge.",
    content: `***-month/year-old *** presenting with *** days of low-grade fever, oral ulcers, and papulovesicular rash on hands/feet/diaper area.
Differential Diagnosis: Hand, foot, and mouth disease (enterovirus/coxsackievirus), herpetic gingivostomatitis, GAS pharyngitis, erythema multiforme, viral meningitis (rare enteroviral complication).
Workup & Clinical Reasoning: Exam shows classic benign HFMD distribution; child is well-appearing, interactive, with supple neck, moist mucous membranes, and no toxic signs or meningitis red flags. No laboratory tests or antibiotics are indicated. Given weight-based analgesia (***) in ED, after which child successfully drank *** mL of cold fluids without difficulty.
Disposition: Adequate hydration and safe for discharge with cool soft foods/popsicles, weight-based pain dosing before meals, ≥3 wet diapers/24 hr target, and strict dehydration/CNS return precautions.`
  },
  {
    id: "peds-nursemaids-elbow",
    title: "Nursemaid's Elbow (Radial Head Subluxation)",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "nursemaids elbow", "pulled elbow", "reduction", "mdm"],
    summary: "Clinical diagnosis & reduction (no X-ray needed when classic mechanism and full normal arm use returns): documents reduction and return of function.",
    content: `***-year-old *** presenting with refusal to move the *** (left/right) arm following a longitudinal traction/pull mechanism.
Differential Diagnosis: Radial head subluxation (nursemaid's elbow), supracondylar humeral fracture, clavicle/forearm fracture, septic elbow/osteomyelitis, non-accidental trauma.
Workup & Clinical Reasoning: Classic traction mechanism with arm held in pronation/slight flexion and no bony point tenderness, ecchymosis, deformity, or swelling at the clavicle, shoulder, humerus, elbow, or wrist. No X-ray indicated given classic history and exam. Closed reduction performed via *** (hyperpronation / supination-flexion) with palpable click; within *** minutes child was reaching overhead and using the arm normally without pain.
Disposition: Full recovery confirmed; no sling needed. Safe for discharge with caregiver prevention education (lift under armpits only) and return precautions if child stops using the arm or develops swelling.`
  },
  {
    id: "peds-simple-febrile-seizure",
    title: "Simple Febrile Seizure (Pediatric)",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "febrile seizure", "seizure", "aap", "meningitis", "mdm"],
    summary: "AAP guideline MDM (no routine labs/CT/EEG/LP needed in well-appearing immunized child): confirms simple criteria, baseline neuro exam, and benign prognosis.",
    content: `***-month/year-old *** (age 6–60 months, immunizations up to date) presenting after a brief generalized tonic-clonic seizure lasting *** minutes (<15 min) associated with fever (***°F/°C).
Differential Diagnosis: Simple febrile seizure, complex febrile seizure, bacterial/viral meningitis, intracranial pathology, hypoglycemia/electrolyte abnormality, afebrile epilepsy.
Workup & Clinical Reasoning: Event meets all AAP criteria for a simple febrile seizure (generalized, <15 minutes, single episode in 24 hours). Child has returned completely to neurologic baseline—alert, interactive, playful, normal tone/gait, supple neck without meningeal signs, and fever source identified as ***. Per AAP Febrile Seizure Clinical Practice Guideline, routine blood labs, head CT, EEG, and lumbar puncture are NOT indicated in a well-appearing, fully immunized child with a simple febrile seizure.
Disposition: Returned to baseline and safe for discharge after caregiver reassurance (no brain damage/epilepsy risk), lateral positioning & 5-minute 911 education, and 1–2 day pediatrician follow-up.`
  },
  {
    id: "peds-swallowed-foreign-object",
    title: "Swallowed Foreign Object (Pediatric)",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "foreign body", "coin", "x-ray", "naspghan", "mdm"],
    summary: "NASPGHAN guideline MDM: confirms blunt non-battery/non-magnet object past esophagus on X-ray, normal airway/PO swallow, and expectant passage.",
    content: `***-year-old *** presenting after witnessed/suspected ingestion of a *** (coin / small blunt toy) at ***.
Differential Diagnosis: Gastric/intestinal blunt foreign body (safe for expectant passage), esophageal impaction, button battery or multiple-magnet ingestion (emergent), airway aspiration.
Workup & Clinical Reasoning: Child is asymptomatic, breathing comfortably without stridor, drooling, chest/abdominal pain, or dysphagia, and easily drank water in ED. Radiograph (neck/chest/abdomen) reviewed confirming a single smooth, blunt radiopaque object located *** (in the stomach / distal to the pylorus) with NO double-halo sign to suggest button battery and NO multiple magnets (*** or object radiolucent and child completely asymptomatic with normal swallow). Per NASPGHAN guidelines, asymptomatic blunt gastric objects are safely managed expectantly on a normal diet without laxatives.
Disposition: Safe for discharge with battery/magnet safety counseling, pediatrician follow-up if not passed in 1–2 weeks, and strict obstruction/drooling/pain return precautions.`
  },
  {
    id: "peds-roseola-viral-rash",
    title: "Roseola / Viral Rash (Pediatric)",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "roseola", "viral exanthem", "rash", "petechiae", "mdm"],
    summary: "Clinical diagnosis (no labs needed): confirms blanching viral exanthem, excludes petechiae/meningococcemia/Kawasaki/measles, reassuring home care.",
    content: `***-month/year-old *** presenting with a diffuse pink maculopapular rash appearing *** (as a 2–4 day fever resolved / alongside mild viral URI symptoms).
Differential Diagnosis: Roseola infantum (HHV-6) / benign viral exanthem, drug eruption, scarlet fever, Kawasaki disease, meningococcemia/petechial rash, measles.
Workup & Clinical Reasoning: Rash is completely blanching on pressure with NO petechiae, purpura, bullae, mucosal desquamation, or Kawasaki criteria (no prolonged ≥5 day fever with conjunctivitis/strawberry tongue/extremity edema). Child is well-appearing, playful, well-hydrated, and non-toxic. No blood tests, skin scrapings, or antibiotics are indicated.
Disposition: Reassured caregiver and safe for discharge with supportive comfort care, glass-press non-blanching rash education, and strict fever/meningitis/respiratory return precautions.`
  },
  {
    id: "peds-diaper-rash",
    title: "Diaper Rash (Pediatric)",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "diaper rash", "candida", "zinc oxide", "mdm"],
    summary: "Clinical skin exam (no labs needed): distinguishes irritant vs. candidal/bacterial dermatitis, barrier zinc oxide + antifungal plan.",
    content: `***-month-old *** presenting with *** days of erythematous rash in the diaper distribution.
Differential Diagnosis: Irritant contact diaper dermatitis, candidal diaper dermatitis (satellite lesions/skin folds), bacterial impetigo/cellulitis, perianal strep, seborrheic dermatitis.
Workup & Clinical Reasoning: Child is afebrile, thriving, and well-appearing. Skin exam shows *** (irritant erythema sparing skin folds / beefy-red plaques involving folds with satellite papules consistent with Candida) without deep fluctuance, spreading cellulitis, purulent bullae, or signs of systemic infection. No labs indicated. Plan: frequent diaper changes, warm water cleansing, air time, thick 40% zinc oxide barrier paste *** (plus topical nystatin/clotrimazole underneath for candidal involvement).
Disposition: Safe for discharge with 3-day pediatrician follow-up if not improving and return precautions for fever, spreading redness, or pustules.`
  },
  {
    id: "peds-constipation",
    title: "Pediatric Constipation",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "constipation", "naspghan", "miralax", "mdm"],
    summary: "NASPGHAN clinical diagnosis (no routine abdominal X-ray needed): excludes appendicitis/intussusception/obstruction, initiates PEG + habits.",
    content: `***-year-old *** presenting with *** days of infrequent, hard, or painful bowel movements and intermittent crampy abdominal pain.
Differential Diagnosis: Pediatric functional constipation, fecal impaction, acute appendicitis, intussusception, bowel obstruction, Hirschsprung disease (if neonatal red flags), UTI.
Workup & Clinical Reasoning: Child is afebrile, playful between cramps, without bilious emesis, bloody/"currant-jelly" stools, abdominal rigidity, or focal RLQ peritonitis. Per NASPGHAN guidelines, functional constipation is a clinical diagnosis and routine abdominal X-rays or blood tests are NOT indicated without red flags. Initiated weight-based daily polyethylene glycol (MiraLAX), dietary fruit/water adjustments, milk limit, and post-meal toilet routine.
Disposition: Safe for discharge with pediatrician follow-up to sustain bowel routine and strict return precautions for severe/worsening pain, repeated/bilious vomiting, fever, or bloody stools.`
  },
  {
    id: "peds-dehydration-oral-fluids",
    title: "Pediatric Dehydration (Oral Rehydration Success)",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "dehydration", "pedialyte", "ort", "zofran", "mdm"],
    summary: "Documents clinical hydration exam, antiemetic + ED oral rehydration challenge (avoiding unnecessary IV/labs in mild dehydration), and wet-diaper target.",
    content: `***-month/year-old *** presenting with *** days of vomiting/diarrhea and decreased oral intake.
Differential Diagnosis: Mild-to-moderate dehydration secondary to viral gastroenteritis, bacterial enteritis, appendicitis, intussusception, DKA, UTI.
Workup & Clinical Reasoning: Child is alert and interactive with moist-to-slightly-dry mucous membranes, tears present, capillary refill <2 seconds, normal heart rate, and soft non-tender abdomen without surgical signs. Given mild dehydration without signs of shock, severe lethargy, or DKA, routine blood work and IV fluids are NOT indicated per CDC/AAP oral rehydration guidelines. Administered weight-based ondansetron *** mg PO and child successfully completed an ED oral fluid challenge (*** mL Pedialyte/fluids tolerated without emesis).
Disposition: *** (Safe for discharge home with 5–10 mL ORS every 5 min, ≥3–4 wet diapers/24 hr target, and strict dehydration return precautions / Admitted for IV hydration given persistent emesis or moderate-severe dehydration).`
  },
  {
    id: "peds-scarlet-fever",
    title: "Scarlet Fever (Pediatric Strep Rash)",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "scarlet fever", "strep", "rash", "kawasaki", "mdm"],
    summary: "Documents GAS confirmation, sandpaper rash without Kawasaki/toxic-shock/airway red flags, 10d antibiotic plan, and school exclusion.",
    content: `***-year-old *** presenting with *** days of fever, sore throat, and diffuse fine pink sandpaper-like rash.
Differential Diagnosis: Scarlet fever (Group A Strep pharyngitis), viral exanthem, Kawasaki disease, staphylococcal toxic shock/scalded skin syndrome, peritonsillar/retropharyngeal abscess.
Workup & Clinical Reasoning: Child is well-appearing and hemodynamically stable without hypotension, mucocutaneous desquamation, conjunctivitis, trismus, drooling, or neck stiffness—making toxic shock, Kawasaki disease, and deep-space neck abscess unlikely. Rapid Strep antigen test is *** (positive / throat culture sent). No blood tests or imaging needed. Prescribed IDSA-recommended 10-day course of weight-based amoxicillin (***).
Disposition: Tolerating PO fluids and safe for discharge with 12–24 hr school/daycare exclusion guidance, toothbrush replacement, analgesia, and strict airway/neck-swelling return precautions.`
  },
  {
    id: "peds-minor-head-bump",
    title: "Minor Head Bump (Pediatric, PECARN Low Risk)",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "head bump", "pecarn", "concussion", "ct", "mdm"],
    summary: "PECARN & 2018 CDC Pediatric mTBI MDM: explicitly documents every PECARN criterion met, zero CT radiation needed, and safe home observation.",
    content: `***-month/year-old *** presenting after a minor blunt head injury from *** (mechanism: ***).
Differential Diagnosis: Minor closed head injury / mild concussion, clinically important traumatic brain injury (ciTBI / intracranial hemorrhage), skull fracture, non-accidental trauma (screened—history consistent with injury and developmental stage).
Workup & Clinical Reasoning: Child is at baseline mental status (GCS 15, alert, interactive, playful), with normal neurologic exam, no palpable skull fracture or signs of basilar skull fracture, no severe mechanism, no loss of consciousness, no vomiting, no non-frontal scalp hematoma (if <2 yrs), and no severe worsening headache (if ≥2 yrs). Meets ALL PECARN very-low-risk criteria (<0.05% risk of ciTBI); therefore head CT is NOT indicated per PECARN and 2018 CDC Pediatric mTBI guidelines, avoiding unnecessary ionizing radiation. Observed in ED with reassuring repeat exam.
Disposition: Safe for discharge with caregiver home observation, 24–48 hr quiet rest, no rough play/sports until pediatrician clearance, weight-based acetaminophen only for 24h, and strict head-injury return precautions.`
  }
);
