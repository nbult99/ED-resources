// Emergency Medicine Discharge Instructions Library
// Structured for rapid clinician search and one-click plain-text copy into Epic AVS.

window.ED_SYSTEMS = [
  { id: "all", label: "All Systems", icon: "grid" },
  { id: "cardiovascular", label: "Cardiovascular", icon: "heart" },
  { id: "trauma-ortho", label: "Trauma & Ortho", icon: "bone" },
  { id: "gi", label: "Gastrointestinal", icon: "stomach" },
  { id: "wounds-skin", label: "Wounds & Skin", icon: "bandage" },
  { id: "pulm-ent", label: "Pulmonary & ENT", icon: "lungs" },
  { id: "neuro", label: "Neurology", icon: "brain" },
  { id: "gu-obgyn", label: "GU & OB/GYN", icon: "droplet" },
  { id: "general", label: "General & Allergy", icon: "shield" }
];

window.ED_INSTRUCTIONS = [
  // ==================== CARDIOVASCULAR ====================
  {
    id: "chest-pain-low-risk",
    title: "Chest Pain (Low-Risk / Negative ED Workup)",
    system: "cardiovascular",
    tags: ["chest pain", "cp", "acs", "low risk", "heart", "negative workup", "troponin", "ekg", "non-cardiac"],
    summary: "Negative emergency evaluation for acute coronary syndrome, PE, and other life-threatening causes.",
    quickOptions: {
      label: "Follow-up window",
      placeholder: "{{FOLLOWUP}}",
      choices: ["24-48 hours", "2-3 days", "within 1 week"]
    },
    content: `DISCHARGE INSTRUCTIONS: CHEST PAIN (LOW-RISK EVALUATION)

WHAT WE FOUND TODAY:
Your emergency department evaluation today — including your exam and testing — did not show evidence of a heart attack, blood clot in the lungs, or other immediate life-threatening emergency. While this is reassuring, emergency testing cannot rule out all causes of chest pain, including early or intermittent coronary artery disease, acid reflux, or musculoskeletal strain.

HOME CARE:
- Rest and avoid heavy lifting or strenuous exertion until you are cleared by your doctor.
- Take all prescribed and regular medications as directed. Do not stop heart or blood pressure medications without talking to your doctor.
- If you were advised to take over-the-counter medication for pain or reflux, follow the package directions unless told otherwise.
- Avoid smoking, vaping, cocaine, stimulants, and excessive caffeine or energy drinks.

FOLLOW-UP:
- Follow up with your primary care doctor or cardiologist within {{FOLLOWUP}} to discuss whether further outpatient testing (such as a stress test or imaging) is appropriate.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT OR CALL 911 IMMEDIATELY:
- Chest pain, pressure, tightness, or heaviness that returns, worsens, or feels different than today
- Pain spreading to your jaw, neck, back, shoulders, or either arm
- Shortness of breath, trouble catching your breath, or sudden rapid breathing
- Dizziness, lightheadedness, fainting, cold sweats, or sudden nausea/vomiting
- A racing, pounding, or irregular heartbeat
- New swelling, redness, or pain in one calf or leg`
  },
  {
    id: "palpitations-benign",
    title: "Palpitations (Negative ED Workup)",
    system: "cardiovascular",
    tags: ["palpitations", "arrhythmia", "racing heart", "skipped beats", "pvc", "pac", "svt", "ekg"],
    summary: "Normal or benign rhythm evaluation in the ED; outpatient monitoring guidance.",
    quickOptions: {
      label: "Follow-up window",
      placeholder: "{{FOLLOWUP}}",
      choices: ["2-3 days", "within 1 week", "1-2 weeks"]
    },
    content: `DISCHARGE INSTRUCTIONS: PALPITATIONS

WHAT WE FOUND TODAY:
You were evaluated for a sensation of a fast, fluttering, or pounding heartbeat. Your emergency evaluation did not show a dangerous ongoing heart rhythm disturbance. Palpitations can be triggered by stress, dehydration, caffeine, poor sleep, thyroid changes, or brief extra heartbeats.

HOME CARE:
- Stay well hydrated with water and electrolyte fluids.
- Limit or avoid caffeine (coffee, tea, soda, energy drinks), nicotine, alcohol, and over-the-counter decongestants (such as pseudoephedrine or phenylephrine).
- Keep a brief log of any future episodes: note the time, duration, what you were doing, and any associated symptoms.

FOLLOW-UP:
- Follow up with your primary care doctor or cardiologist within {{FOLLOWUP}} to discuss whether an outpatient heart monitor or lab testing is needed.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT OR CALL 911 IMMEDIATELY:
- Palpitations lasting more than a few minutes that do not stop with rest
- Chest pain, pressure, or tightness
- Shortness of breath or difficulty breathing
- Dizziness, lightheadedness, confusion, or fainting (passing out)`
  },
  {
    id: "hypertension-asymptomatic",
    title: "Elevated Blood Pressure (Asymptomatic / No End-Organ Injury)",
    system: "cardiovascular",
    tags: ["hypertension", "htn", "high blood pressure", "bp", "asymptomatic"],
    summary: "Elevated blood pressure without acute end-organ damage; safe for outpatient management.",
    quickOptions: {
      label: "Follow-up window",
      placeholder: "{{FOLLOWUP}}",
      choices: ["24-48 hours", "3-5 days", "within 1 week"]
    },
    content: `DISCHARGE INSTRUCTIONS: ELEVATED BLOOD PRESSURE

WHAT WE FOUND TODAY:
Your blood pressure was elevated today, but your evaluation did not show signs of an acute hypertensive emergency (such as stroke, heart attack, or acute organ injury). Blood pressure is most safely controlled gradually over days to weeks rather than lowered rapidly in the emergency department.

HOME CARE:
- Take all prescribed blood pressure medications consistently every day. Do not skip doses or double up without medical advice.
- Check your blood pressure at home 1-2 times daily after resting quietly for 5 minutes, and bring a written log to your appointment.
- Reduce dietary sodium (salt), avoid NSAID pain relievers (like ibuprofen or naproxen) if possible, and avoid decongestants or stimulants.

FOLLOW-UP:
- Schedule a follow-up visit with your primary care provider within {{FOLLOWUP}} for blood pressure recheck and medication adjustment.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT OR CALL 911 IMMEDIATELY:
- Chest pain, pressure, or shortness of breath
- Severe sudden headache, confusion, or vision changes
- Weakness, numbness, or drooping on one side of your face or body, or trouble speaking
- Severe back, flank, or tearing chest/abdominal pain`
  },

  // ==================== TRAUMA & ORTHOPEDICS ====================
  {
    id: "mvc-negative-workup",
    title: "Motor Vehicle Collision (MVC) – Negative Workup",
    system: "trauma-ortho",
    tags: ["mvc", "mva", "car accident", "motor vehicle crash", "collision", "whiplash", "trauma", "negative workup"],
    summary: "Reassuring trauma workup after MVC; expected delayed soreness and red-flag return precautions.",
    quickOptions: {
      label: "Follow-up window",
      placeholder: "{{FOLLOWUP}}",
      choices: ["2-3 days", "3-5 days", "within 1 week"]
    },
    content: `DISCHARGE INSTRUCTIONS: MOTOR VEHICLE COLLISION (NEGATIVE WORKUP)

WHAT WE FOUND TODAY:
Your emergency evaluation after your motor vehicle collision did not identify any acute internal bleeding, serious organ injury, or acute fracture requiring hospital admission. It is very common for muscle soreness, neck/back stiffness, and bruising to peak 24 to 72 hours after a crash.

HOME CARE:
- Rest for the next 24-48 hours, then gradually resume gentle daily movement as tolerated to prevent stiffness.
- Apply ice packs wrapped in a towel to sore or bruised areas for 15-20 minutes at a time during the first 48 hours; after 48 hours, gentle heat may help muscle tightness.
- Take prescribed or over-the-counter pain relievers (such as acetaminophen or ibuprofen, if safe for you) as directed. Do not drive or operate machinery if taking muscle relaxants or sedating medications.
- Avoid alcohol or sedatives for at least 24-48 hours so you can monitor for delayed symptoms.

FOLLOW-UP:
- Follow up with your primary care doctor within {{FOLLOWUP}}, or sooner if pain is not improving.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT IMMEDIATELY:
- Worsening or severe abdominal pain, chest pain, or shortness of breath
- Dizziness, lightheadedness, fainting, or feeling weak/pale
- Worsening headache, confusion, drowsiness, slurred speech, vision changes, or repeated vomiting
- New or worsening numbness, tingling, or weakness in your arms, hands, legs, or feet
- Loss of bowel or bladder control
- Severe neck or back pain that prevents normal movement`
  },
  {
    id: "minor-head-injury-concussion",
    title: "Minor Head Injury / Concussion",
    system: "trauma-ortho",
    tags: ["head injury", "concussion", "tbi", "mtbi", "bump on head", "fall", "headache", "ct negative"],
    summary: "Minor closed head injury / concussion precautions, cognitive rest, and graduated return to activity.",
    quickOptions: {
      label: "Follow-up window",
      placeholder: "{{FOLLOWUP}}",
      choices: ["24-48 hours", "2-3 days", "within 1 week"]
    },
    content: `DISCHARGE INSTRUCTIONS: MINOR HEAD INJURY / CONCUSSION

WHAT WE FOUND TODAY:
Your evaluation today showed no signs of severe brain bleeding or skull fracture requiring hospitalization. Even with a reassuring exam or scan, concussion symptoms (headache, fatigue, mild dizziness, sensitivity to light/noise, or trouble concentrating) can appear or fluctuate over the next several days.

HOME CARE:
- Have a responsible adult stay with you for the first 24 hours if possible. Normal sleep is okay, provided you are easily awakened.
- Rest both physically and mentally for the first 24-48 hours; limit heavy screen time, loud environments, and strenuous activity, then gradually return to light activities as symptoms allow.
- Do NOT return to contact sports, high-risk activities, or activities where another head impact could occur until cleared by a physician.
- You may use acetaminophen for headache as directed. Avoid aspirin, ibuprofen, alcohol, or sleeping pills for the first 24-48 hours unless instructed by your doctor.

FOLLOW-UP:
- Follow up with your primary care doctor or concussion clinic within {{FOLLOWUP}} for reassessment and return-to-work/school/sport clearance.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT IMMEDIATELY:
- Worsening, severe, or persistent headache
- Repeated vomiting (more than once)
- Increasing drowsiness, confusion, agitation, slurred speech, or difficulty waking up
- Weakness, numbness, clumsiness, or trouble walking
- One pupil appearing larger than the other, double vision, or vision loss
- Seizure activity or clear/bloody fluid draining from the nose or ears`
  },
  {
    id: "sprain-strain-ortho",
    title: "Ankle / Joint Sprain or Muscle Strain",
    system: "trauma-ortho",
    tags: ["sprain", "strain", "ankle", "wrist", "knee", "twist", "ortho", "rice", "swelling"],
    summary: "Soft-tissue sprain/strain care with RICE protocol, weight-bearing guidance, and return precautions.",
    quickOptions: {
      label: "Follow-up window",
      placeholder: "{{FOLLOWUP}}",
      choices: ["3-5 days", "5-7 days", "1-2 weeks"]
    },
    content: `DISCHARGE INSTRUCTIONS: JOINT SPRAIN OR MUSCLE STRAIN

WHAT WE FOUND TODAY:
Your evaluation indicates a ligament sprain or muscle strain without an acute displaced fracture seen today. Swelling and bruising often worsen over the first 24-48 hours before gradually improving over 1 to 3 weeks.

HOME CARE (R.I.C.E.):
- REST: Protect the injured joint and avoid activities that cause sharp pain. Use crutches, a brace, or a walking boot if provided.
- ICE: Apply an ice pack wrapped in a thin cloth for 15-20 minutes every 2-3 hours during the first 48 hours.
- COMPRESSION: If wearing an elastic wrap (ACE bandage), keep it snug but never tight — remove and re-wrap if toes or fingers become numb, pale, cold, or more swollen.
- ELEVATION: Keep the injured limb elevated above the level of your heart whenever sitting or lying down to reduce swelling.
- Take over-the-counter pain relievers (acetaminophen and/or ibuprofen, if safe for you) as directed.

FOLLOW-UP:
- Follow up with your primary care doctor or orthopedics within {{FOLLOWUP}} if pain or inability to bear weight is not steadily improving.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT IMMEDIATELY:
- Fingers or toes below the injury become cold, pale, blue, numb, or tingly
- Severe or rapidly worsening pain not relieved by elevation and medication
- Spreading redness, warmth, red streaks, or fever
- New calf pain, tenderness, or swelling`
  },
  {
    id: "splint-fracture-care",
    title: "Fracture & Splint Care",
    system: "trauma-ortho",
    tags: ["fracture", "broken bone", "splint", "cast", "ortho", "immobilization", "compartment"],
    summary: "Splint protection, elevation, neurovascular checks, and orthopedic follow-up.",
    quickOptions: {
      label: "Orthopedic follow-up",
      placeholder: "{{FOLLOWUP}}",
      choices: ["3-5 days", "5-7 days", "within 1 week"]
    },
    content: `DISCHARGE INSTRUCTIONS: FRACTURE & SPLINT CARE

WHAT WE FOUND TODAY:
You have a bone fracture (or suspected fracture) that has been stabilized with a splint today. A splint allows room for initial swelling while keeping the bone aligned until definitive orthopedic care.

HOME CARE:
- KEEP THE SPLINT CLEAN AND DRY: Cover completely with a waterproof bag when bathing. Do not submerge in water.
- DO NOT REMOVE OR ADJUST the splint unless explicitly instructed, and never insert objects (like coat hangers or pencils) under the splint to scratch skin.
- ELEVATE the injured limb above the level of your heart as much as possible for the first 48-72 hours to control swelling and pain.
- Apply ice packs over the outside of the splint/wrapped area for 15-20 minutes at a time (keep dry).
- Take prescribed pain medications as directed. Do not drive while taking opioid pain medications.

FOLLOW-UP:
- Follow up with Orthopedics within {{FOLLOWUP}} for repeat X-rays and definitive cast or fracture management. Bring your discharge paperwork and imaging details.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT IMMEDIATELY:
- Severe, escalating pain that feels tight or throbbing and does not improve with elevation and pain medication
- Numbness, tingling, or inability to move your fingers or toes
- Fingers or toes turning pale, gray, blue, or feeling cold to the touch
- Splint becomes loose, broken, soaked, or develops a foul odor or drainage
- Fever or chills`
  },
  {
    id: "low-back-pain-mechanical",
    title: "Mechanical Low Back Pain (Non-Emergent)",
    system: "trauma-ortho",
    tags: ["back pain", "lbp", "lumbar", "sciatica", "strain", "cauda equina", "spine"],
    summary: "Benign mechanical back pain management with strict cauda equina return precautions.",
    quickOptions: {
      label: "Follow-up window",
      placeholder: "{{FOLLOWUP}}",
      choices: ["3-5 days", "1 week", "1-2 weeks"]
    },
    content: `DISCHARGE INSTRUCTIONS: MECHANICAL LOW BACK PAIN

WHAT WE FOUND TODAY:
Your exam today did not show signs of spinal cord compression, serious spinal infection, or other surgical emergencies. Most acute back strains improve significantly over 1 to 4 weeks with conservative care.

HOME CARE:
- STAY GENTLY ACTIVE: Avoid prolonged bed rest (more than 1-2 days can slow recovery). Take short, gentle walks as tolerated and avoid heavy lifting, bending, or twisting.
- Use heat packs (or ice for the first 48 hours if preferred) for 15-20 minutes at a time to ease muscle spasms.
- Take prescribed or over-the-counter medications (such as NSAIDs, acetaminophen, or short-term muscle relaxants) as directed. Do not drive if taking sedating medications.

FOLLOW-UP:
- Follow up with your primary care doctor within {{FOLLOWUP}} if symptoms are not improving or to discuss physical therapy.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT IMMEDIATELY:
- New numbness or tingling in the groin, buttocks, or inner thighs ("saddle area")
- Any new difficulty urinating, inability to hold urine, or loss of bowel control
- New or worsening weakness in one or both legs, foot drop, or trouble walking
- Fever, chills, unexplained weight loss, or severe pain that wakes you from sleep
- Severe abdominal, flank, or tearing pain`
  },

  // ==================== GASTROINTESTINAL ====================
  {
    id: "abdominal-pain-negative",
    title: "Abdominal Pain (Negative / Non-Specific Workup)",
    system: "gi",
    tags: ["abdominal pain", "belly pain", "stomach pain", "negative workup", "non-specific", "appendicitis", "gi"],
    summary: "Negative ED workup for acute surgical abdomen; close observation and return precautions.",
    quickOptions: {
      label: "Follow-up window",
      placeholder: "{{FOLLOWUP}}",
      choices: ["24-48 hours", "2-3 days", "within 1 week"]
    },
    content: `DISCHARGE INSTRUCTIONS: ABDOMINAL PAIN (NEGATIVE ED WORKUP)

WHAT WE FOUND TODAY:
Your emergency evaluation today did not show signs of a surgical emergency (such as appendicitis, bowel obstruction, or ruptured organ) or another condition requiring immediate hospitalization. Sometimes early abdominal conditions take time to evolve, or pain is caused by a self-limited viral illness, gas, constipation, or gastritis.

HOME CARE:
- Start with clear liquids and small, bland meals (toast, rice, crackers, bananas, broth) as tolerated. Avoid fatty, greasy, spicy foods, caffeine, and alcohol until symptoms resolve.
- Stay well hydrated with small, frequent sips of water or oral rehydration solutions.
- Avoid NSAID pain relievers (ibuprofen, naproxen, aspirin) as these can irritate the stomach lining, unless specifically advised by your doctor.
- Take any prescribed medications (such as anti-nausea or acid-reducing medication) as directed.

FOLLOW-UP:
- Follow up with your primary care doctor within {{FOLLOWUP}} for a re-evaluation, especially if pain persists.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT IMMEDIATELY:
- Abdominal pain that becomes severe, steady, sharper, or moves to the lower right or upper right side
- Persistent vomiting or inability to keep fluids down
- Fever of 100.4°F (38°C) or higher, or shaking chills
- Blood in your vomit, vomit that looks like coffee grounds, or bloody/black tarry stools
- Yellowing of the skin or eyes (jaundice)
- Dizziness, fainting, chest pain, or worsening abdominal swelling
- If you could be pregnant: any vaginal bleeding or severe one-sided pelvic pain`
  },
  {
    id: "gastroenteritis-nvd",
    title: "Acute Gastroenteritis (Nausea, Vomiting, Diarrhea)",
    system: "gi",
    tags: ["gastroenteritis", "stomach flu", "nausea", "vomiting", "diarrhea", "nvd", "dehydration", "zofran"],
    summary: "Oral rehydration strategy, diet progression, and dehydration warning signs.",
    quickOptions: {
      label: "Follow-up window",
      placeholder: "{{FOLLOWUP}}",
      choices: ["2-3 days", "3-5 days", "if not improving in 48 hours"]
    },
    content: `DISCHARGE INSTRUCTIONS: ACUTE GASTROENTERITIS (NAUSEA, VOMITING, DIARRHEA)

WHAT WE FOUND TODAY:
Your symptoms are most consistent with acute gastroenteritis (stomach and intestinal inflammation, usually viral or food-related). Most cases improve over 2 to 5 days with hydration and rest.

HOME CARE:
- HYDRATION IS KEY: Take small, frequent sips of water, oral rehydration solution (Pedialyte), diluted sports drinks, or clear broth (e.g., 1-2 tablespoons every 5-10 minutes). Avoid chugging large amounts at once.
- Once vomiting stops for several hours, advance slowly to bland foods (crackers, toast, rice, applesauce, bananas, soup). Temporarily avoid dairy, greasy/spicy foods, caffeine, and alcohol.
- Take prescribed anti-nausea medication (such as ondansetron/Zofran) as directed before trying fluids.
- Wash hands thoroughly with soap and water to prevent spreading infection to others.

FOLLOW-UP:
- Follow up with your primary care doctor in {{FOLLOWUP}}, especially if diarrhea lasts more than 5-7 days.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT IMMEDIATELY:
- Unable to keep liquids down for more than 12-24 hours
- Signs of dehydration: very dark urine, no urination for 8+ hours, severe dry mouth, or dizziness/fainting when standing
- Severe or worsening abdominal pain
- High fever (101.5°F / 38.6°C or higher)
- Blood in your stool or vomit, or black/tarry stools`
  },
  {
    id: "constipation-discharge",
    title: "Constipation",
    system: "gi",
    tags: ["constipation", "stool", "bowel", "miralax", "abdominal pain", "gi"],
    summary: "Bowel regimen, hydration, dietary fiber, and obstruction red flags.",
    quickOptions: {
      label: "Follow-up window",
      placeholder: "{{FOLLOWUP}}",
      choices: ["3-5 days", "1 week", "if no bowel movement in 48 hours"]
    },
    content: `DISCHARGE INSTRUCTIONS: CONSTIPATION

WHAT WE FOUND TODAY:
Your evaluation indicates constipation without signs of an acute bowel obstruction or surgical emergency.

HOME CARE:
- Follow the bowel regimen recommended today (such as polyethylene glycol / MiraLAX, stool softeners, or short-term laxatives) exactly as directed.
- Drink plenty of water throughout the day — fiber and osmotic laxatives work best with adequate fluids.
- Gradually increase dietary fiber (fruits, vegetables, whole grains, prunes) and stay gently active with daily walking.
- Limit constipating foods temporarily (excess cheese, processed foods) and review any constipating medications (like iron or opioids) with your doctor.

FOLLOW-UP:
- Follow up with your primary care doctor within {{FOLLOWUP}} if symptoms do not resolve or recur frequently.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT IMMEDIATELY:
- Severe, constant, or worsening abdominal pain or marked abdominal bloating
- Persistent nausea, vomiting, or inability to keep fluids down
- Inability to pass gas along with worsening pain
- Fever or chills
- Rectal bleeding or black, tarry stools`
  },

  // ==================== WOUNDS, SKIN & SOFT TISSUE ====================
  {
    id: "laceration-wound-care",
    title: "Laceration Repair & Wound Care",
    system: "wounds-skin",
    tags: ["laceration", "lac", "sutures", "stitches", "staples", "dermabond", "skin glue", "wound care", "cut"],
    summary: "Post-repair wound care, bathing instructions, suture/staple removal timeline, and infection signs.",
    quickOptions: {
      label: "Closure / removal timing",
      placeholder: "{{REMOVAL}}",
      choices: [
        "Face sutures: remove in 5 days",
        "Scalp/trunk/extremity sutures or staples: remove in 7-10 days",
        "Joint/hand/foot sutures: remove in 10-14 days",
        "Skin adhesive (Dermabond) or absorbable sutures: no removal needed (peels/dissolves naturally in 7-14 days)"
      ]
    },
    content: `DISCHARGE INSTRUCTIONS: LACERATION REPAIR & WOUND CARE

WHAT WE FOUND TODAY:
Your wound was thoroughly cleaned and repaired today. Proper home care helps prevent infection and promotes the best cosmetic healing.

CLOSURE & REMOVAL TIMELINE:
- {{REMOVAL}}

HOME CARE:
- Keep the wound clean and dry for the first 24 hours.
- After 24 hours, you may gently shower and let clean soapy water run over the area; pat dry gently with a clean towel. Do NOT soak the wound in a bath, hot tub, pool, lake, or ocean until fully healed (and stitches/staples are removed).
- If repaired with stitches or staples: apply a thin layer of plain petroleum jelly (Vaseline) or over-the-counter antibiotic ointment 1-2 times daily and cover with a clean bandage if in an area that rubs on clothing.
- If repaired with skin glue (Dermabond): do NOT apply ointments, creams, or petroleum jelly directly over the glue (this can dissolve it early), and do not pick at the glue.
- Elevate the injured area when possible to reduce swelling and throbbing.
- Protect the healing scar from direct sun exposure (sunscreen SPF 30+ once closed) for 6-12 months to minimize discoloration.

FOLLOW-UP:
- Follow up with your primary care doctor, urgent care, or clinic as listed above for wound check and suture/staple removal (if applicable).

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT OR SEEK PROMPT CARE:
- Increasing redness spreading outward from the wound edges, red streaks, or increasing warmth
- Pus, cloudy/foul-smelling drainage, or worsening swelling and pain
- Fever of 100.4°F (38°C) or higher, or chills
- Wound edges separating or opening up, or bleeding that does not stop with 10-15 minutes of firm direct pressure
- New numbness, tingling, or trouble moving nearby fingers, toes, or joints`
  },
  {
    id: "abscess-id-care",
    title: "Skin Abscess (Incision & Drainage Care)",
    system: "wounds-skin",
    tags: ["abscess", "i&d", "incision and drainage", "packing", "boil", "mrsa", "pus", "wound"],
    summary: "Post-I&D wound care, warm compresses, packing removal follow-up, and worsening infection signs.",
    quickOptions: {
      label: "Packing / recheck plan",
      placeholder: "{{PACKING}}",
      choices: [
        "Packing placed: return in 48 hours for packing removal and wound check",
        "No packing placed: perform warm compresses and follow up in 2-3 days for wound check",
        "Loop drain placed: keep drain in place and follow up in 5-7 days for evaluation"
      ]
    },
    content: `DISCHARGE INSTRUCTIONS: SKIN ABSCESS (INCISION & DRAINAGE)

WHAT WE FOUND TODAY:
Your skin abscess (collection of pus under the skin) was drained today. Drainage is the primary treatment; mild bloody or fluid drainage over the next 2-3 days is normal and helps the cavity heal from the inside out.

WOUND & PACKING PLAN:
- {{PACKING}}

HOME CARE:
- Apply warm, moist compresses (a clean washcloth soaked in warm water) to the area for 15-20 minutes, 3-4 times daily, to promote continued drainage and comfort.
- Keep the area covered with clean, dry gauze and change the dressing whenever it becomes soiled or wet.
- You may shower daily and let warm soapy water rinse gently over the area. Do not soak in baths, pools, or hot tubs until healed.
- If antibiotics were prescribed, take every dose until the bottle is completely finished, even if the area looks better.
- Wash hands thoroughly before and after touching the bandage, and do not share towels, razors, or clothing.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT IMMEDIATELY:
- Rapidly spreading redness, warmth, firmness, or red streaks moving up the limb
- Fever (100.4°F / 38°C or higher), chills, or feeling generally unwell
- Worsening severe pain or re-accumulation of a firm, painful lump
- Heavy bleeding that does not stop with firm pressure`
  },
  {
    id: "cellulitis-ssti",
    title: "Uncomplicated Cellulitis (Skin Infection)",
    system: "wounds-skin",
    tags: ["cellulitis", "skin infection", "ssti", "redness", "antibiotics", "swelling"],
    summary: "Outpatient antibiotic compliance, border tracking, limb elevation, and sepsis/progression warnings.",
    quickOptions: {
      label: "Recheck timing",
      placeholder: "{{FOLLOWUP}}",
      choices: ["24-48 hours", "48 hours", "2-3 days"]
    },
    content: `DISCHARGE INSTRUCTIONS: CELLULITIS (SKIN INFECTION)

WHAT WE FOUND TODAY:
You have cellulitis, a bacterial infection of the skin and underlying soft tissue. It is appropriate for outpatient oral antibiotic therapy at this time. Note that redness can sometimes spread slightly during the first 24 hours even as antibiotics begin working, before stabilizing and fading over 2-3 days.

HOME CARE:
- Take ALL prescribed antibiotics exactly as directed until completely finished. Do not skip doses or stop early.
- ELEVATE the affected arm or leg above heart level whenever sitting or lying down to significantly reduce swelling and pain.
- Track the border of the redness using the pen mark made today (or mark the edges yourself) to monitor whether it shrinks or expands.
- Keep the skin clean and dry. Use acetaminophen or ibuprofen (if safe for you) for pain or mild fever.

FOLLOW-UP:
- Follow up with your primary care doctor in {{FOLLOWUP}} to confirm the infection is improving.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT IMMEDIATELY:
- Redness rapidly expanding well beyond the marked border after 24-48 hours of antibiotics
- Fever (100.4°F / 38°C or higher), shaking chills, confusion, or feeling lightheaded/weak
- Severe pain out of proportion to appearance, skin blistering, purple/dark patches, or crackling under the skin
- Red streaks spreading toward your torso or inability to take your oral antibiotics`
  },
  {
    id: "minor-burn-care",
    title: "Minor Thermal Burn Care",
    system: "wounds-skin",
    tags: ["burn", "thermal", "scald", "blister", "sunburn", "wound"],
    summary: "Superficial/partial-thickness burn dressing care, blister protection, and infection warnings.",
    quickOptions: {
      label: "Follow-up window",
      placeholder: "{{FOLLOWUP}}",
      choices: ["24-48 hours", "2-3 days", "within 1 week"]
    },
    content: `DISCHARGE INSTRUCTIONS: MINOR THERMAL BURN CARE

WHAT WE FOUND TODAY:
You have a minor burn that can be safely cared for at home. Minor burns typically heal over 1 to 3 weeks.

HOME CARE:
- Gently wash the burn once daily with mild soap and cool or lukewarm water; pat dry gently with a clean towel.
- Apply a thin layer of plain petroleum jelly (Vaseline) or prescribed burn ointment (such as bacitracin) and cover with a non-stick dressing (Telfa pad) and soft gauze wrap. Change dressings daily or if wet/soiled.
- DO NOT POP intact blisters — they act as a natural sterile bandage protecting healing skin underneath.
- Do not apply butter, oils, toothpaste, or ice directly to the burn.
- Take acetaminophen or ibuprofen as directed for pain (consider taking a dose 30-45 minutes before dressing changes).
- Protect healed burn skin from sun exposure for 6-12 months.

FOLLOW-UP:
- Follow up with your primary care doctor or wound/burn clinic in {{FOLLOWUP}} for a wound recheck.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT IMMEDIATELY:
- Increasing redness spreading away from the burn, swelling, warmth, or pus/foul-smelling drainage
- Fever of 100.4°F (38°C) or higher, or chills
- Worsening pain not controlled with medication
- Numbness, color change, or tightness/swelling in fingers or toes beyond the burn`
  },

  // ==================== PULMONARY & ENT ====================
  {
    id: "viral-uri-bronchitis",
    title: "Viral Upper Respiratory Infection (URI) / Acute Bronchitis",
    system: "pulm-ent",
    tags: ["uri", "cold", "viral", "bronchitis", "cough", "sore throat", "flu", "covid", "rsv"],
    summary: "Supportive viral symptom relief, expected cough timeline, and respiratory red flags.",
    quickOptions: {
      label: "Follow-up window",
      placeholder: "{{FOLLOWUP}}",
      choices: ["5-7 days if not improving", "1-2 weeks if cough persists", "as needed with PCP"]
    },
    content: `DISCHARGE INSTRUCTIONS: VIRAL RESPIRATORY INFECTION / ACUTE BRONCHITIS

WHAT WE FOUND TODAY:
Your exam today is consistent with a viral respiratory infection (such as a common cold, viral bronchitis, flu-like illness, or similar virus) without signs of severe pneumonia or low oxygen. Antibiotics do not treat viral infections and can cause unnecessary side effects.

HOME CARE:
- Rest and drink plenty of fluids (water, warm tea, broth) to keep mucus thin and prevent dehydration.
- Use a cool-mist humidifier, warm shower steam, or saline nasal spray/rinse to ease congestion.
- Honey (1-2 teaspoons as needed, for adults and children OVER 1 year old only) can help soothe cough.
- Use over-the-counter symptom relief (acetaminophen, ibuprofen, throat lozenges, or cough suppressants) as directed. Avoid smoking or secondhand smoke.
- Note: A viral cough commonly lingers for 2 to 3 weeks even after fever and body aches improve.

FOLLOW-UP:
- Follow up with your primary care doctor in {{FOLLOWUP}}.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT IMMEDIATELY:
- Shortness of breath, labored or rapid breathing, or feeling unable to catch your breath
- Chest pain or tightness
- Blue or gray color around the lips or fingernails
- High or persistent fever returning after initial improvement
- Confusion, extreme drowsiness, dizziness, or inability to keep fluids down`
  },
  {
    id: "pneumonia-outpatient",
    title: "Community-Acquired Pneumonia (Outpatient Treatment)",
    system: "pulm-ent",
    tags: ["pneumonia", "cap", "lung infection", "chest xray", "antibiotics", "cough", "fever"],
    summary: "Outpatient antibiotic completion, hydration, symptom progression, and hypoxia warning signs.",
    quickOptions: {
      label: "Follow-up window",
      placeholder: "{{FOLLOWUP}}",
      choices: ["24-48 hours", "2-3 days", "within 1 week"]
    },
    content: `DISCHARGE INSTRUCTIONS: COMMUNITY-ACQUIRED PNEUMONIA

WHAT WE FOUND TODAY:
You have been diagnosed with pneumonia (a lung infection). Your oxygen level and vital signs are stable, allowing safe treatment at home with oral antibiotics. Most patients start feeling noticeably better within 48 to 72 hours of starting antibiotics, though fatigue and cough may take several weeks to fully clear.

HOME CARE:
- Take ALL prescribed antibiotics exactly as directed until finished. Do not stop early even when you start feeling better.
- Rest and drink plenty of fluids to stay hydrated and help loosen lung secretions.
- Use acetaminophen or ibuprofen as directed for fever or body aches.
- Avoid smoking, vaping, and smoke exposure, which slow lung healing.

FOLLOW-UP:
- Follow up with your primary care doctor within {{FOLLOWUP}} to verify improvement, and ask whether a repeat chest X-ray is recommended in 6-8 weeks.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT IMMEDIATELY:
- Worsening shortness of breath, rapid breathing, or difficulty speaking in full sentences
- New or worsening chest pain
- Fever that persists or worsens after 48-72 hours of antibiotics
- Confusion, dizziness, severe weakness, or bluish lips/fingertips
- Vomiting or inability to keep antibiotics or fluids down`
  },
  {
    id: "asthma-exacerbation",
    title: "Asthma / Reactive Airway Exacerbation",
    system: "pulm-ent",
    tags: ["asthma", "wheezing", "albuterol", "inhaler", "prednisone", "shortness of breath", "copd"],
    summary: "Rescue inhaler schedule, steroid completion, trigger avoidance, and urgent return criteria.",
    quickOptions: {
      label: "Follow-up window",
      placeholder: "{{FOLLOWUP}}",
      choices: ["24-48 hours", "2-3 days", "within 1 week"]
    },
    content: `DISCHARGE INSTRUCTIONS: ASTHMA / REACTIVE AIRWAY FLARE

WHAT WE FOUND TODAY:
You were treated for an asthma / airway tightening flare and responded well to breathing treatments today. Airways remain sensitive for days after a flare, so continuing home medications is essential to prevent rebound symptoms.

HOME CARE:
- Use your rescue inhaler (albuterol) as prescribed (typically 2 puffs every 4-6 hours as needed for wheezing, cough, or shortness of breath). Use a spacer if you have one.
- If prescribed oral steroids (such as prednisone or dexamethasone), take the entire course exactly as directed — this reduces ongoing airway inflammation.
- Continue your daily controller inhaler if you use one.
- Avoid known triggers including cigarette smoke, vaping, dust, strong fumes, and cold air.

FOLLOW-UP:
- Follow up with your primary care doctor or pulmonologist within {{FOLLOWUP}} to review your asthma action plan and controller medications.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT OR CALL 911 IMMEDIATELY:
- Needing your rescue inhaler more often than every 4 hours, or getting little/no relief after using it
- Worsening shortness of breath, chest tightness, or audible wheezing
- Trouble speaking in full sentences or walking short distances
- Lips or fingernails turning pale, gray, or blue
- Feeling drowsy, exhausted, or confused`
  },
  {
    id: "epistaxis-nosebleed",
    title: "Epistaxis (Nosebleed) Care",
    system: "pulm-ent",
    tags: ["epistaxis", "nosebleed", "rhino rocket", "packing", "ent", "bleeding"],
    summary: "Post-nosebleed mucosal care, proper pinching technique, and packing follow-up.",
    quickOptions: {
      label: "Packing / follow-up",
      placeholder: "{{PACKING}}",
      choices: [
        "No packing placed: follow up with PCP/ENT in 1 week if recurrent",
        "Nasal packing placed: do NOT remove packing yourself; return in 48-72 hours for removal",
        "Absorbable packing placed: will dissolve naturally; follow up with ENT in 3-5 days"
      ]
    },
    content: `DISCHARGE INSTRUCTIONS: NOSEBLEED (EPISTAXIS) CARE

WHAT WE FOUND TODAY:
Your nosebleed has been controlled today. The blood vessels inside the nose remain fragile for several days while healing.

PACKING & FOLLOW-UP PLAN:
- {{PACKING}}

HOME CARE:
- For the next 5-7 days: do NOT blow your nose forcefully, pick at crusts, bend over heavily, or lift heavy objects. Sneeze with your mouth open.
- Keep nasal passages moist with saline nasal spray and a small dab of plain petroleum jelly or Ayr gel inside the nostrils (unless packing is in place). Run a humidifier at night.
- Sleep with your head slightly elevated on 1-2 extra pillows for the next 2 nights.
- If you take blood thinners (warfarin, apixaban, rivaroxaban, clopidogrel, aspirin), do NOT stop them unless specifically instructed by a doctor today.

IF BLEEDING RESTARTS AT HOME:
- Sit upright and lean slightly FORWARD (not backward).
- Pinch the soft lower part of your nose firmly shut against the septum continuously for 15 full minutes by the clock without peeking. Spit out blood rather than swallowing it.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT IMMEDIATELY:
- Bleeding continues after 15-20 minutes of firm, continuous pinching
- Heavy blood running down the back of your throat or vomiting blood
- Dizziness, lightheadedness, fainting, chest pain, or shortness of breath
- Fever, facial swelling, or foul-smelling nasal drainage (especially if nasal packing is in place)`
  },

  // ==================== NEUROLOGY ====================
  {
    id: "headache-migraine-benign",
    title: "Primary Headache / Migraine (Benign Workup)",
    system: "neuro",
    tags: ["headache", "migraine", "tension headache", "neuro", "photophobia", "aura"],
    summary: "Benign headache discharge care, rebound prevention, and neurologic red-flag precautions.",
    quickOptions: {
      label: "Follow-up window",
      placeholder: "{{FOLLOWUP}}",
      choices: ["2-3 days if persistent", "within 1 week", "1-2 weeks with PCP/Neurology"]
    },
    content: `DISCHARGE INSTRUCTIONS: HEADACHE / MIGRAINE

WHAT WE FOUND TODAY:
Your emergency evaluation did not show signs of a life-threatening cause of headache such as bleeding in the brain, stroke, or meningitis. Your symptoms are most consistent with a primary headache or migraine.

HOME CARE:
- Rest in a quiet, dark room and apply a cool compress to your forehead or a warm pack to the back of your neck.
- Stay well hydrated and avoid skipping meals.
- Take prescribed medications as directed. Avoid taking over-the-counter pain relievers more than 2-3 days per week to prevent medication-overuse ("rebound") headaches.
- Do not drive for the rest of today if you received sedating IV medications in the emergency department.

FOLLOW-UP:
- Follow up with your primary care doctor or neurologist in {{FOLLOWUP}} to discuss preventive or rescue headache therapies.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT IMMEDIATELY:
- Sudden, explosive "thunderclap" headache reaching peak intensity in seconds
- Fever, stiff neck, rash, or confusion
- New weakness or numbness on one side of the face or body, trouble speaking, or difficulty walking
- Vision loss, double vision, or seizure
- Headache steadily worsening over days despite medication`
  },
  {
    id: "vertigo-dizziness-peripheral",
    title: "Peripheral Vertigo / Dizziness (Benign Workup)",
    system: "neuro",
    tags: ["vertigo", "bppv", "dizziness", "spinning", "meclizine", "epley", "inner ear"],
    summary: "Peripheral vertigo safety, fall prevention, short-term vestibular suppressants, and stroke red flags.",
    quickOptions: {
      label: "Follow-up window",
      placeholder: "{{FOLLOWUP}}",
      choices: ["2-3 days", "within 1 week", "1-2 weeks"]
    },
    content: `DISCHARGE INSTRUCTIONS: PERIPHERAL VERTIGO / DIZZINESS

WHAT WE FOUND TODAY:
Your evaluation today did not show signs of a stroke or central nervous system emergency. Your symptoms are most consistent with peripheral (inner ear) vertigo, such as BPPV or vestibular inflammation.

HOME CARE:
- FALL SAFETY: Move slowly when getting out of bed or turning your head. Sit on the edge of the bed for a minute before standing, and keep hallways well lit at night.
- DO NOT DRIVE, climb ladders, or operate machinery while experiencing spinning dizziness or taking sedating medications (like meclizine).
- Stay well hydrated. If prescribed meclizine or anti-nausea medication, use it only for the first 2-3 days during severe episodes so your brain can naturally recalibrate balance.
- If advised today, perform gentle repositioning exercises (such as the Epley maneuver) as instructed.

FOLLOW-UP:
- Follow up with your primary care doctor within {{FOLLOWUP}} for reassessment or vestibular physical therapy referral.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT IMMEDIATELY:
- Inability to walk unaided or severe new loss of balance/coordination
- Double vision, vision loss, slurred speech, or trouble swallowing
- Weakness, numbness, or drooping on one side of your face or body
- Sudden severe headache or new hearing loss
- Persistent vomiting or inability to keep fluids down`
  },

  // ==================== GENITOURINARY & OB/GYN ====================
  {
    id: "uti-uncomplicated",
    title: "Uncomplicated Urinary Tract Infection (UTI)",
    system: "gu-obgyn",
    tags: ["uti", "urinary tract infection", "dysuria", "cystitis", "burning urination", "antibiotics", "azo"],
    summary: "Antibiotic adherence, symptom relief, hydration, and pyelonephritis warning signs.",
    quickOptions: {
      label: "Follow-up window",
      placeholder: "{{FOLLOWUP}}",
      choices: ["2-3 days if not improving", "within 1 week", "as needed with PCP"]
    },
    content: `DISCHARGE INSTRUCTIONS: URINARY TRACT INFECTION (UTI)

WHAT WE FOUND TODAY:
Your symptoms and urine testing are consistent with an uncomplicated bladder infection (UTI), which can be safely treated at home with oral antibiotics. Symptoms typically start improving within 24 to 48 hours of starting treatment.

HOME CARE:
- Take ALL prescribed antibiotics exactly as directed until finished. Do not stop early even after burning resolves.
- Drink plenty of water throughout the day to help flush bacteria from the urinary tract.
- If using phenazopyridine (AZO) for burning relief, take it for no more than 2 days — note that it harmlessly turns urine bright orange/red and can stain clothing or contact lenses.
- Note: If a urine culture was sent today, the emergency department or your doctor will contact you if your antibiotic needs to be adjusted.

FOLLOW-UP:
- Follow up with your primary care doctor in {{FOLLOWUP}}.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT IMMEDIATELY:
- Fever (100.4°F / 38°C or higher) or shaking chills
- New or worsening pain in your mid-back, flank (side), or lower abdomen
- Nausea, vomiting, or inability to keep antibiotics or fluids down
- Symptoms not improving after 48 hours of antibiotics`
  },
  {
    id: "kidney-stone-nephrolithiasis",
    title: "Uncomplicated Kidney Stone (Nephrolithiasis)",
    system: "gu-obgyn",
    tags: ["kidney stone", "nephrolithiasis", "renal colic", "flank pain", "flomax", "tamsulosin", "strainer"],
    summary: "Outpatient stone passage instructions, tamsulosin/pain care, straining urine, and infected stone red flags.",
    quickOptions: {
      label: "Urology / PCP follow-up",
      placeholder: "{{FOLLOWUP}}",
      choices: ["1 week", "1-2 weeks", "within 2 weeks"]
    },
    content: `DISCHARGE INSTRUCTIONS: UNCOMPLICATED KIDNEY STONE

WHAT WE FOUND TODAY:
Your evaluation shows a kidney stone without signs of kidney infection, severe kidney failure, or intractable pain requiring emergency surgery. Small stones frequently pass on their own over days to a few weeks.

HOME CARE:
- STRAIN YOUR URINE using the provided strainer every time you urinate. If you catch the stone, save it in a clean container and bring it to your follow-up visit for analysis.
- Drink plenty of water throughout the day (aim for pale yellow urine) to help move the stone along.
- Take prescribed pain relievers, anti-nausea medication, and tamsulosin (Flomax, which helps relax the urinary tract) as directed. Stand up slowly if taking tamsulosin, as it can cause mild lightheadedness.
- Mild pink-tinged urine is common as a stone moves down the urinary tract.

FOLLOW-UP:
- Follow up with Urology or your primary care doctor in {{FOLLOWUP}} (sooner if pain persists) to confirm the stone has passed.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT IMMEDIATELY:
- ANY fever (100.4°F / 38°C or higher) or shaking chills — a kidney stone with infection is a medical emergency
- Severe pain that cannot be controlled with your prescribed medications
- Persistent vomiting or inability to keep fluids or medications down
- Inability to urinate or markedly decreased urine output
- Heavy bright red bleeding or blood clots in your urine`
  },
  {
    id: "first-trimester-bleeding",
    title: "First-Trimester Vaginal Bleeding (Stable / Threatened Miscarriage)",
    system: "gu-obgyn",
    tags: ["pregnancy", "first trimester", "vaginal bleeding", "spotting", "threatened miscarriage", "obgyn", "ectopic"],
    summary: "Stable early pregnancy bleeding precautions, pelvic rest, beta-hCG follow-up, and ectopic/hemorrhage red flags.",
    quickOptions: {
      label: "OB/GYN follow-up",
      placeholder: "{{FOLLOWUP}}",
      choices: ["48 hours (for repeat quantitative hCG)", "24-48 hours", "2-3 days"]
    },
    content: `DISCHARGE INSTRUCTIONS: EARLY PREGNANCY VAGINAL BLEEDING

WHAT WE FOUND TODAY:
You were evaluated for vaginal bleeding in early pregnancy. You are medically stable to go home today. Bleeding in the first trimester is relatively common and many pregnancies continue normally, though close follow-up is necessary to monitor the pregnancy and confirm healthy progression.

HOME CARE:
- PELVIC REST: Do not place anything in the vagina (no tampons, douching, or sexual intercourse) until cleared by your OB/GYN. Use sanitary pads only so you can monitor bleeding amount.
- Rest and avoid heavy lifting or strenuous exercise until your follow-up appointment.
- Continue prenatal vitamins and take only pregnancy-safe medications (acetaminophen is generally preferred for mild cramping; avoid ibuprofen/naproxen).

FOLLOW-UP:
- Follow up with your OB/GYN (or return for lab draw as instructed) in {{FOLLOWUP}}.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT IMMEDIATELY:
- Heavy vaginal bleeding: soaking through more than 1 full maxi pad per hour for 2 consecutive hours, or passing large clots/tissue
- Severe or worsening abdominal or pelvic pain, especially sharp pain on one side
- Shoulder tip pain, dizziness, lightheadedness, weakness, or fainting
- Fever (100.4°F / 38°C or higher), chills, or foul-smelling vaginal discharge`
  },

  // ==================== GENERAL & ALLERGY ====================
  {
    id: "mild-allergic-reaction",
    title: "Mild Allergic Reaction / Hives (Non-Anaphylactic)",
    system: "general",
    tags: ["allergic reaction", "allergy", "hives", "urticaria", "rash", "benadryl", "epipen", "anaphylaxis"],
    summary: "Outpatient antihistamine care, trigger avoidance, and strict anaphylaxis/biphasic return precautions.",
    quickOptions: {
      label: "Follow-up window",
      placeholder: "{{FOLLOWUP}}",
      choices: ["2-3 days", "within 1 week", "as needed with PCP/Allergist"]
    },
    content: `DISCHARGE INSTRUCTIONS: MILD ALLERGIC REACTION / HIVES

WHAT WE FOUND TODAY:
You were treated for a mild allergic reaction without signs of severe anaphylaxis or airway compromise at discharge. Hives and itching can occasionally flare back up over the next 24 to 72 hours (a delayed or biphasic reaction), so please monitor closely.

HOME CARE:
- Avoid the suspected trigger (food, medication, insect, or product) completely until evaluated by your doctor.
- Take prescribed or over-the-counter antihistamines (such as cetirizine/Zyrtec, loratadine/Claritin, famotidine/Pepcid, or diphenhydramine/Benadryl) and any prescribed steroids as directed. Do not drive if taking sedating antihistamines.
- Cool compresses, loose clothing, and oatmeal baths can help relieve itching.
- If an epinephrine auto-injector (EpiPen) was prescribed, fill it promptly and carry it with you.

FOLLOW-UP:
- Follow up with your primary care doctor or allergist in {{FOLLOWUP}} for further testing and an allergy action plan.

WHEN TO RETURN TO THE EMERGENCY DEPARTMENT OR CALL 911 IMMEDIATELY:
- Swelling of your lips, tongue, face, eyelids, or throat
- Trouble breathing, wheezing, hoarse voice, cough, or difficulty swallowing
- Chest tightness, dizziness, lightheadedness, or feeling like you might pass out
- Sudden stomach cramping, vomiting, or diarrhea along with worsening hives
(If you have an epinephrine auto-injector and develop these symptoms, use it immediately and call 911.)`
  }
];
