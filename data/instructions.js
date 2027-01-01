// Emergency Department Discharge Instructions Library (Adult & Pediatric)
// Plain-language patient paragraphs following ACEP & AHRQ best practices,
// with side-by-side English and Spanish versions ready for Epic AVS copy-paste.

window.ED_SYSTEMS = [
  { id: "all", label: "All Systems" },
  { id: "breathing-ent", label: "Breathing, Cold & ENT" },
  { id: "eye-dental", label: "Eye & Dental" },
  { id: "heart-chest", label: "Heart, Chest & Fainting" },
  { id: "stomach-gi", label: "Stomach & Digestive" },
  { id: "urinary-womens", label: "Urinary & Women's Health" },
  { id: "back-bones-joints", label: "Back, Bones & Joints" },
  { id: "cuts-stitches", label: "Cuts, Stitches & Abscesses" },
  { id: "skin-allergy-burns", label: "Skin, Allergies & Burns" },
  { id: "head-neuro", label: "Head, Concussion & Dizziness" },
  { id: "pediatrics", label: "Pediatrics" }
];

window.ED_INSTRUCTIONS = [
  // ==================== 1. BREATHING, COLD & EAR/NOSE/THROAT ====================
  {
    id: "common-cold-uri",
    title: "Common Cold / Viral Upper Respiratory Infection",
    titleEs: "Resfriado Común / Infección Viral de las Vías Respiratorias Superiores",
    system: "breathing-ent",
    tags: ["cold", "uri", "viral", "congestion", "cough", "runny nose", "resfriado", "gripe"],
    summary: "Viral cold supportive care, hydration, saline/humidifier, honey (>1 yr), and return warnings.",
    content: "You appear to have a viral cold, which antibiotics cannot cure. Get plenty of rest, drink lots of fluids, and use a saline nasal spray or cool-mist humidifier to ease congestion; if you or your child are older than 1 year, a spoonful of honey can help soothe a cough. You may take acetaminophen or ibuprofen as directed on the bottle for fever or aches. Follow up with your regular doctor if you are not getting better after 10 days, and come back to the emergency department right away for trouble breathing, chest pain, or a persistent high fever.",
    contentEs: "Parece que tiene un resfriado viral, el cual los antibióticos no pueden curar. Descanse mucho, tome abundantes líquidos y use un aerosol nasal de solución salina o un humidificador de vapor frío para aliviar la congestión; si usted o su hijo son mayores de 1 año, una cucharada de miel puede ayudar a calmar la tos. Puede tomar acetaminofén o ibuprofeno según las indicaciones del envase para la fiebre o los dolores. Haga una cita con su médico habitual si no mejora después de 10 días, y regrese de inmediato a la sala de emergencias si tiene dificultad para respirar, dolor en el pecho o fiebre alta persistente."
  },
  {
    id: "acute-bronchitis",
    title: "Acute Bronchitis (Chest Cold)",
    titleEs: "Bronquitis Aguda (Resfriado de Pecho)",
    system: "breathing-ent",
    tags: ["bronchitis", "chest cold", "cough", "viral", "airways", "bronquitis", "tos"],
    summary: "Viral airway inflammation; 1–3 week expected cough timeline and return precautions.",
    content: "Bronchitis is swelling in the airways, usually caused by a virus, so antibiotics are not usually needed. It is normal for this cough to last 1 to 3 weeks. Drink plenty of water, run a humidifier at night, and stay away from smoke and strong fumes. You can use acetaminophen or ibuprofen for aches, and honey or an over-the-counter cough medicine if the cough keeps you awake. Follow up with your regular doctor if the cough lasts longer than 3 weeks, and return right away for shortness of breath, wheezing, coughing up blood, or a fever lasting more than 3 days.",
    contentEs: "La bronquitis es una inflamación de las vías respiratorias, generalmente causada por un virus, por lo que normalmente no se necesitan antibióticos. Es normal que esta tos dure de 1 a 3 semanas. Beba abundante agua, use un humidificador por la noche y manténgase alejado del humo y de olores o vapores fuertes. Puede tomar acetaminofén o ibuprofeno para los dolores, y miel o un medicamento de venta libre para la tos si esta no le deja dormir. Consulte con su médico habitual si la tos dura más de 3 semanas, y regrese de inmediato si presenta falta de aire, silbidos al respirar, tos con sangre o fiebre que dure más de 3 días."
  },
  {
    id: "mild-pneumonia-outpatient",
    title: "Mild Pneumonia (Outpatient)",
    titleEs: "Neumonía Leve (Tratamiento en Casa)",
    system: "breathing-ent",
    tags: ["pneumonia", "cap", "lung infection", "antibiotics", "cough", "fever", "neumonía"],
    summary: "Outpatient antibiotic completion, hydration, 2–3 day recheck, and respiratory red flags.",
    content: "You have a mild lung infection that can be treated safely at home. Rest, drink plenty of fluids, and finish every dose of your prescribed antibiotic even if you start feeling better. Take acetaminophen or ibuprofen if you have fever or soreness. Please see your regular doctor in 2 to 3 days for a recheck. Return to the emergency department right away if your breathing gets worse, your lips look bluish, you feel confused, you cannot keep fluids down, or you are not improving after 2 to 3 days.",
    contentEs: "Tiene una infección pulmonar leve que puede tratarse de forma segura en casa. Descanse, tome abundantes líquidos y termine todas las dosis del antibiótico recetado, incluso si comienza a sentirse mejor. Puede tomar acetaminofén o ibuprofeno si tiene fiebre o malestar. Por favor, vea a su médico habitual en 2 a 3 días para una revisión. Regrese de inmediato a la sala de emergencias si su respiración empeora, sus labios se ven azulados, se siente confundido, no puede retener líquidos o no mejora después de 2 a 3 días."
  },
  {
    id: "asthma-flare-up",
    title: "Asthma Flare-Up",
    titleEs: "Crisis o Brote de Asma",
    system: "breathing-ent",
    tags: ["asthma", "wheezing", "albuterol", "inhaler", "steroids", "prednisone", "asma"],
    summary: "Trigger avoidance, daily controller + albuterol rescue inhaler, steroid completion, and return signs.",
    content: "Your breathing has improved enough to go home, but your airways are still recovering. Avoid smoke, dust, pets, or other triggers, and keep taking your daily controller inhaler if you have one. Use your rescue inhaler (albuterol) as directed on your prescription, and finish any steroid pills you were prescribed to keep the swelling down. See your regular doctor or lung specialist within 3 to 5 days. Come back right away if you need your rescue inhaler more often than every 4 hours, have trouble speaking in full sentences, or feel your wheezing getting worse.",
    contentEs: "Su respiración ha mejorado lo suficiente para irse a casa, pero sus vías respiratorias aún se están recuperando. Evite el humo, el polvo, las mascotas u otros desencadenantes, y siga usando su inhalador de control diario si tiene uno. Use su inhalador de rescate (albuterol) según lo indicado en su receta y termine las pastillas de esteroides recetadas para mantener baja la inflamación. Consulte con su médico habitual o especialista en pulmones dentro de 3 a 5 días. Regrese de inmediato si necesita su inhalador de rescate con más frecuencia que cada 4 horas, tiene dificultad para hablar con frases completas o siente que los silbidos al respirar empeoran."
  },
  {
    id: "middle-ear-infection",
    title: "Middle Ear Infection",
    titleEs: "Infección del Oído Medio (Otitis Media)",
    system: "breathing-ent",
    tags: ["ear infection", "otitis media", "aom", "earache", "ear pain", "oído"],
    summary: "Pain relief with warm compress and analgesics, full antibiotic course if given, and mastoiditis/meningitis red flags.",
    content: "You or your child have an infection behind the eardrum. A warm washcloth held against the outside of the ear and acetaminophen or ibuprofen can help ease the pain. Do not put cotton swabs or unprescribed drops inside the ear canal. If an antibiotic was prescribed, finish the entire course as directed. Follow up with your doctor if pain or fever does not improve within 2 to 3 days, and return right away for a stiff neck, severe headache, swelling or redness behind the ear, dizziness, or thick drainage coming from the ear.",
    contentEs: "Usted o su hijo tienen una infección detrás del tímpano. Un paño tibio colocado por fuera de la oreja junto con acetaminofén o ibuprofeno puede ayudar a aliviar el dolor. No introduzca hisopos de algodón ni gotas que no hayan sido recetadas dentro del canal auditivo. Si le recetaron un antibiótico, termine todo el tratamiento según las indicaciones. Consulte con su médico si el dolor o la fiebre no mejoran en 2 a 3 días, y regrese de inmediato si aparece rigidez en el cuello, dolor de cabeza intenso, hinchazón o enrojecimiento detrás de la oreja, mareos o secreción espesa del oído."
  },
  {
    id: "swimmers-ear",
    title: "Swimmer's Ear (Outer Ear Infection)",
    titleEs: "Oído de Nadador (Infección del Oído Externo)",
    system: "breathing-ent",
    tags: ["swimmers ear", "otitis externa", "ear drops", "ear canal", "ear pain"],
    summary: "Prescribed ear drops, strict dry-ear precautions for 7–10 days, and worsening infection warnings.",
    content: "You have an infection in the ear canal. Use your prescribed ear drops exactly as directed for the full course, and keep the ear completely dry for 7 to 10 days—no swimming, and protect it during showers with a cotton ball lightly coated in petroleum jelly. Do not put cotton swabs or fingers in your ear. You may take acetaminophen or ibuprofen for pain. Check in with your doctor if it is not feeling better in 2 to 3 days, and return right away for fever, severe worsening pain, hearing loss, or redness spreading onto your face or outer ear.",
    contentEs: "Tiene una infección en el canal auditivo. Use las gotas óticas recetadas exactamente como se indicó durante todo el tratamiento y mantenga el oído completamente seco durante 7 a 10 días: no nade y protéjalo al ducharse con una bolita de algodón ligeramente cubierta con vaselina. No introduzca hisopos de algodón ni los dedos en el oído. Puede tomar acetaminofén o ibuprofeno para el dolor. Consulte con su médico si no siente mejoría en 2 a 3 días, y regrese de inmediato si tiene fiebre, dolor intenso que empeora, pérdida de audición o enrojecimiento que se extiende hacia la cara o la oreja."
  },
  {
    id: "strep-throat",
    title: "Strep Throat",
    titleEs: "Faringitis Estreptocócica (Infección de Garganta por Estreptococo)",
    system: "breathing-ent",
    tags: ["strep", "pharyngitis", "sore throat", "antibiotics", "tonsils", "garganta"],
    summary: "Complete antibiotics, return-to-work/school rule, toothbrush replacement, and airway/abscess warnings.",
    content: "Your test showed a bacterial throat infection called strep throat. Finish your entire course of prescribed antibiotics, and stay home from work or school until you have been fever-free and on antibiotics for at least 12 to 24 hours. Replace your toothbrush after 24 hours of medicine. Warm salt-water gargles, soft foods, and cool drinks can soothe your throat, and acetaminophen or ibuprofen can help with pain. Return to the emergency department right away for drooling, a muffled voice, trouble swallowing or breathing, or swelling on one side of your neck.",
    contentEs: "Su prueba mostró una infección bacteriana en la garganta llamada faringitis estreptocócica. Termine todo el tratamiento de antibióticos recetados y permanezca en casa sin ir al trabajo o a la escuela hasta llevar al menos 12 a 24 horas sin fiebre y tomando el antibiótico. Cambie su cepillo de dientes después de 24 horas de haber iniciado el medicamento. Hacer gárgaras con agua tibia con sal, comer alimentos blandos y tomar bebidas frías puede aliviar la garganta, y el acetaminofén o el ibuprofeno ayudan con el dolor. Regrese de inmediato a la sala de emergencias si presenta babeo, voz apagada, dificultad para tragar o respirar, o hinchazón en un lado del cuello."
  },
  {
    id: "sinus-infection",
    title: "Sinus Infection (Acute Sinusitis)",
    titleEs: "Infección de los Senos Paranasales (Sinusitis Aguda)",
    system: "breathing-ent",
    tags: ["sinusitis", "sinus infection", "facial pressure", "congestion", "sinus"],
    summary: "Saline rinses, warm compresses, humidifier, medication guidance, and orbital/CNS red flags.",
    content: "Your sinuses are swollen and irritated, which causes facial pressure and congestion. Rinse your nose gently with saline spray, use a warm washcloth on your face, and run a cool-mist humidifier. If you were prescribed an antibiotic, take all of it as directed; otherwise, over-the-counter pain relievers and nasal sprays can help while you heal. Call your doctor if you are not improving after 3 days, and return right away for eye swelling, vision changes, a severe headache, a stiff neck, or a high fever.",
    contentEs: "Sus senos paranasales están inflamados e irritados, lo que causa presión facial y congestión. Enjuague su nariz suavemente con aerosol nasal de solución salina, coloque un paño tibio sobre la cara y use un humidificador de vapor frío. Si le recetaron un antibiótico, tómelo completo según las indicaciones; de lo contrario, los analgésicos y aerosoles nasales de venta libre pueden ayudar mientras sana. Llame a su médico si no mejora después de 3 días, y regrese de inmediato si nota hinchazón alrededor de los ojos, cambios en la visión, dolor de cabeza intenso, rigidez en el cuello o fiebre alta."
  },
  {
    id: "nosebleed-stopped",
    title: "Nosebleed (Stopped)",
    titleEs: "Sangrado Nasal (Detenido)",
    system: "breathing-ent",
    tags: ["nosebleed", "epistaxis", "nasal bleeding", "pinch nose", "blood thinners"],
    summary: "2-day mucosal precautions, moisturizing gel, proper pinching technique, and return criteria.",
    content: "Your nosebleed has stopped, and the lining inside your nose needs time to heal. For the next 2 days, avoid blowing your nose, sneezing with your mouth closed, heavy lifting, or bending over. You can apply a little saline gel or petroleum jelly gently inside your nostrils twice a day to keep them moist. If bleeding starts again, sit up, lean slightly forward, and pinch the soft lower part of your nose firmly for 10 to 15 minutes straight without peeking. Return right away if bleeding lasts longer than 15 to 20 minutes, if you feel dizzy, or if you take blood thinners and the bleeding is heavy.",
    contentEs: "Su sangrado nasal se ha detenido y el revestimiento interno de la nariz necesita tiempo para sanar. Durante los próximos 2 días, evite sonarse la nariz, estornudar con la boca cerrada, levantar objetos pesados o agacharse. Puede aplicar suavemente un poco de gel salino o vaselina dentro de las fosas nasales dos veces al día para mantenerlas húmedas. Si vuelve a sangrar, siéntese erguido, inclínese ligeramente hacia adelante y apriete firmemente la parte blanda inferior de la nariz durante 10 a 15 minutos seguidos sin soltar para revisar. Regrese de inmediato si el sangrado dura más de 15 a 20 minutos, si se siente mareado o si toma anticoagulantes y el sangrado es abundante."
  },
  {
    id: "croup-child-mild",
    title: "Croup (Child, Mild)",
    titleEs: "Crup (Niño, Leve)",
    system: "breathing-ent",
    tags: ["croup", "barking cough", "stridor", "pediatric", "child", "dexamethasone", "crup"],
    summary: "Pediatric viral croup care with cool air/humidifier, steroid reassurance, and stridor/retractions warnings.",
    content: "Your child has croup, a viral swelling in the upper airway that causes a barking cough. Keep your child calm and offer plenty of fluids; sitting in cool night air or near a cool-mist humidifier can help during coughing spells. Your child was likely given a steroid medicine today to shrink the swelling, and you can use acetaminophen or ibuprofen for fever or comfort. Have your child seen by their pediatrician in 1 to 2 days. Come back right away if your child makes a noisy whistling sound while breathing at rest, pulls in the skin between their ribs, drools, or has bluish lips.",
    contentEs: "Su hijo tiene crup, una inflamación viral en las vías respiratorias superiores que causa una tos parecida a un ladrido. Mantenga a su hijo tranquilo y ofrézcale abundantes líquidos; sentarse al aire fresco de la noche o cerca de un humidificador de vapor frío puede ayudar durante los episodios de tos. Es probable que hoy le hayan dado un medicamento esteroide para reducir la inflamación, y puede usar acetaminofén o ibuprofeno para la fiebre o el malestar. Lleve a su hijo a revisión con su pediatra en 1 a 2 días. Regrese de inmediato si su hijo hace un sonido ruidoso o silbido al respirar en reposo, hunde la piel entre las costillas, babea o tiene los labios azulados."
  },

  // ==================== 2. EYE & DENTAL CARE ====================
  {
    id: "pink-eye-conjunctivitis",
    title: "Pink Eye (Conjunctivitis)",
    titleEs: "Ojo Rojo (Conjuntivitis)",
    system: "eye-dental",
    tags: ["pink eye", "conjunctivitis", "eye discharge", "red eye", "contact lenses", "conjuntivitis"],
    summary: "Hygiene, contact lens pause, compresses, drops if prescribed, and vision/pain red flags.",
    content: "Your eye irritation is likely caused by a virus or mild bacterial infection. Wash your hands often, avoid touching your eyes, do not share towels or pillowcases, and do not wear contact lenses until the redness and discharge are completely gone. Cool or warm damp washcloths can feel soothing. Use artificial tears for comfort, and if antibiotic drops or ointment were prescribed, use them for the full course. Follow up with your doctor if your eye is not better in 3 to 5 days, and return right away for eye pain, light sensitivity, blurry vision, or swelling around the eye.",
    contentEs: "La irritación de su ojo probablemente se debe a un virus o a una infección bacteriana leve. Lávese las manos con frecuencia, evite tocarse los ojos, no comparta toallas ni fundas de almohada y no use lentes de contacto hasta que el enrojecimiento y la secreción desaparezcan por completo. Colocar un paño húmedo frío o tibio puede darle alivio. Use lágrimas artificiales para mayor comodidad y, si le recetaron gotas o ungüento antibiótico, úselos durante todo el tratamiento. Consulte con su médico si su ojo no mejora en 3 a 5 días, y regrese de inmediato si presenta dolor ocular, sensibilidad a la luz, visión borrosa o hinchazón alrededor del ojo."
  },
  {
    id: "scratched-eye-corneal-abrasion",
    title: "Scratched Eye (Corneal Abrasion)",
    titleEs: "Rasguño en el Ojo (Abrasión Corneal)",
    system: "eye-dental",
    tags: ["corneal abrasion", "scratched eye", "eye injury", "ophthalmology", "eye drops"],
    summary: "No rubbing or contacts, antibiotic drops/ointment, 24–48 hr eye doctor recheck, and ulcer red flags.",
    content: "You have a small scratch on the clear front surface of your eye. Do not rub your eye and do not wear contact lenses until an eye doctor says it is safe. Wearing sunglasses can help if bright light bothers you. Use your prescribed antibiotic eye drops or ointment exactly as directed to prevent infection, and take acetaminophen or ibuprofen for soreness. Please see an eye doctor within 24 to 48 hours for a recheck. Return right away for worsening pain, decreased vision, or thick discharge.",
    contentEs: "Tiene un pequeño rasguño en la superficie transparente frontal del ojo. No se frote el ojo ni use lentes de contacto hasta que un médico de los ojos le indique que es seguro. Usar gafas de sol puede ayudar si le molesta la luz brillante. Use las gotas o el ungüento antibiótico recetados exactamente como se indicó para prevenir infecciones, y tome acetaminofén o ibuprofeno para el dolor. Por favor, vea a un médico de los ojos dentro de 24 a 48 horas para una revisión. Regrese de inmediato si el dolor empeora, disminuye la visión o aparece secreción espesa."
  },
  {
    id: "toothache-dental-abscess",
    title: "Toothache / Dental Abscess",
    titleEs: "Dolor de Muela / Absceso Dental",
    system: "eye-dental",
    tags: ["toothache", "dental abscess", "tooth pain", "dentist", "jaw swelling", "muela"],
    summary: "Temporary pain/antibiotic management, urgent dentist follow-up, and deep-space infection warnings.",
    content: "Pain medicine and antibiotics can help calm your symptoms temporarily, but only a dentist can fix the tooth itself. Rinse gently with warm salt water after eating and stick to soft foods. Take ibuprofen or acetaminophen as directed for pain, and finish any prescribed antibiotics completely. Call a dentist right away to be seen within 1 to 2 days. Return to the emergency department immediately if you develop swelling in your face or jaw, trouble swallowing or opening your mouth fully, a muffled voice, or a fever.",
    contentEs: "Los medicamentos para el dolor y los antibióticos pueden calmar sus síntomas temporalmente, pero solo un dentista puede arreglar el diente. Enjuáguese suavemente con agua tibia con sal después de comer y consuma alimentos blandos. Tome ibuprofeno o acetaminofén según las indicaciones para el dolor y termine por completo cualquier antibiótico recetado. Llame a un dentista de inmediato para ser atendido en 1 a 2 días. Regrese inmediatamente a la sala de emergencias si desarrolla hinchazón en la cara o la mandíbula, dificultad para tragar o abrir completamente la boca, voz apagada o fiebre."
  },
  {
    id: "subconjunctival-hemorrhage",
    title: "Broken Blood Vessel in the Eye",
    titleEs: "Vaso Sanguíneo Roto en el Ojo (Hemorragia Subconjuntival)",
    system: "eye-dental",
    tags: ["subconjunctival hemorrhage", "broken blood vessel", "red patch eye", "eye bleed"],
    summary: "Benign subconjunctival hemorrhage reassurance (1–3 week resolution), BP check, and return signs.",
    content: "The bright red patch on the white of your eye is a harmless broken surface blood vessel, much like a bruise on the skin. It does not affect your vision and will fade away on its own over the next 1 to 3 weeks. Avoid rubbing your eye, and use plain artificial tears if it feels slightly scratchy. Have your regular doctor check your blood pressure if it has not been checked recently. Return to the emergency department if you develop eye pain, vision changes, or notice repeated bleeding without an injury.",
    contentEs: "La mancha roja brillante en la parte blanca de su ojo es un vaso sanguíneo superficial roto e inofensivo, muy parecido a un moretón en la piel. No afecta su visión y desaparecerá por sí sola en las próximas 1 a 3 semanas. Evite frotarse el ojo y use lágrimas artificiales simples si siente una leve molestia o rasquiña. Pídale a su médico habitual que le revise la presión arterial si no se la ha medido recientemente. Regrese a la sala de emergencias si desarrolla dolor en el ojo, cambios en la visión o nota sangrados repetidos sin haber sufrido una lesión."
  },

  // ==================== 3. HEART, CHEST & FAINTING ====================
  {
    id: "chest-pain-low-risk",
    title: "Chest Pain (Low-Risk / Negative ED Workup)",
    titleEs: "Dolor de Pecho (Evaluación de Bajo Riesgo / Negativa)",
    system: "heart-chest",
    tags: ["chest pain", "cp", "low risk", "negative workup", "acs", "troponin", "ekg", "dolor de pecho"],
    summary: "Reassuring ED evaluation for heart attack/clot; rest, prompt PCP/cardiology follow-up, and 911 signs.",
    content: "Your emergency evaluation today did not show signs of a heart attack, blood clot in the lungs, or other immediate life-threatening emergency. Rest and avoid heavy lifting or strenuous exercise until your doctor clears you, and keep taking all of your regular heart or blood pressure medicines as directed. Avoid smoking, vaping, stimulants, and heavy caffeine. Follow up with your regular doctor or heart specialist within 2 to 3 days to decide if further testing is needed. Call 911 or return right away if chest pain, pressure, or tightness comes back or worsens, spreads to your arm, jaw, neck, or back, or comes with shortness of breath, sweating, dizziness, or nausea.",
    contentEs: "Su evaluación de emergencia de hoy no mostró señales de un ataque al corazón, un coágulo de sangre en los pulmones ni otra emergencia que ponga en peligro inmediato su vida. Descanse y evite levantar objetos pesados o hacer ejercicio intenso hasta que su médico se lo autorice, y siga tomando todos sus medicamentos habituales para el corazón o la presión arterial según las indicaciones. Evite fumar, vapear, usar estimulantes y consumir mucha cafeína. Haga una cita con su médico habitual o cardiólogo dentro de 2 a 3 días para decidir si necesita más estudios. Llame al 911 o regrese de inmediato si el dolor, presión u opresión en el pecho regresa o empeora, se extiende al brazo, mandíbula, cuello o espalda, o se acompaña de falta de aire, sudoración, mareos o náuseas."
  },
  {
    id: "chest-wall-muscle-pain",
    title: "Chest Wall / Muscle Pain",
    titleEs: "Dolor Muscular o de la Pared del Pecho",
    system: "heart-chest",
    tags: ["chest wall", "costochondritis", "muscle pain", "chest pain", "strain"],
    summary: "Musculoskeletal chest wall pain care with rest, warm/cold packs, analgesics, and cardiac return signs.",
    content: "After your evaluation today, your chest pain does not appear to be from your heart and is more likely strained muscles or joints in your chest wall. Rest from heavy lifting or pushing movements, and place a warm or cold pack on the sore spot for 15 to 20 minutes at a time. You may take acetaminophen or ibuprofen as directed on the label if your doctor says they are safe for you. Please follow up with your regular doctor in 3 to 5 days. Call 911 or return right away for pressure or squeezing chest pain, pain spreading to your arm, jaw, or back, shortness of breath, sweating, or nausea.",
    contentEs: "Después de su evaluación de hoy, su dolor en el pecho no parece provenir del corazón y es más probable que se deba a músculos o articulaciones distendidos en la pared del pecho. Descanse de levantar objetos pesados o hacer movimientos de empuje, y coloque una compresa tibia o fría en la zona adolorida durante 15 a 20 minutos cada vez. Puede tomar acetaminofén o ibuprofeno según las indicaciones del envase si su médico le indicó que son seguros para usted. Por favor, consulte con su médico habitual en 3 a 5 días. Llame al 911 o regrese de inmediato si siente presión u opresión en el pecho, dolor que se extiende al brazo, la mandíbula o la espalda, falta de aire, sudoración o náuseas."
  },
  {
    id: "high-blood-pressure",
    title: "High Blood Pressure (No Urgent Symptoms)",
    titleEs: "Presión Arterial Alta (Sin Síntomas Urgentes)",
    system: "heart-chest",
    tags: ["high blood pressure", "hypertension", "htn", "bp", "presión alta"],
    summary: "Asymptomatic elevated BP; home BP log, low-salt diet, medication adherence, and end-organ red flags.",
    content: "Your blood pressure was high today, though your evaluation did not show signs of an immediate emergency. At home, sit quietly for 5 minutes and check your blood pressure each morning and evening, writing the numbers down to share with your doctor. Cut back on salty foods and avoid decongestants and anti-inflammatory pain relievers unless your doctor approves them. Keep taking your prescribed blood pressure medicines and do not double up on doses. Follow up with your doctor within 1 week, and return immediately for chest pain, trouble breathing, a severe headache, vision changes, weakness, or numbness.",
    contentEs: "Su presión arterial estuvo alta hoy, aunque su evaluación no mostró signos de una emergencia inmediata. En casa, siéntese tranquilo durante 5 minutos y tómese la presión arterial cada mañana y cada noche, anotando los resultados para mostrárselos a su médico. Reduzca los alimentos salados y evite los descongestionantes y analgésicos antiinflamatorios a menos que su médico los apruebe. Siga tomando sus medicamentos recetados para la presión arterial y no duplique las dosis. Haga una cita con su médico dentro de 1 semana, y regrese de inmediato si presenta dolor de pecho, dificultad para respirar, dolor de cabeza intenso, cambios en la visión, debilidad o entumecimiento."
  },
  {
    id: "simple-fainting-vasovagal",
    title: "Simple Fainting (Vasovagal Syncope)",
    titleEs: "Desmayo Simple (Síncope Vasovagal)",
    system: "heart-chest",
    tags: ["fainting", "syncope", "vasovagal", "lightheaded", "passed out", "desmayo"],
    summary: "Hydration, rising slowly, lying flat if prodrome starts, driving pause, and cardiac syncope red flags.",
    content: "Your fainting spell appears to have been caused by a temporary drop in blood pressure and heart rate. Drink plenty of fluids, stand up slowly from sitting or lying down, and avoid standing still for long periods in the heat. If you ever feel lightheaded or sweaty again, lie flat right away and prop your legs up. Do not drive until your regular doctor says it is safe, and schedule a follow-up visit within 3 to 5 days. Return immediately if you faint again (especially while sitting, lying down, or exercising), or have chest pain, racing heartbeats, or shortness of breath.",
    contentEs: "Su desmayo parece haber sido causado por una caída temporal de la presión arterial y del ritmo cardíaco. Beba abundantes líquidos, levántese despacio cuando esté sentado o acostado y evite permanecer de pie sin moverse durante mucho tiempo en el calor. Si vuelve a sentirse mareado o sudoroso, acuéstese plano de inmediato y eleve las piernas. No conduzca hasta que su médico habitual le diga que es seguro, y programe una consulta de seguimiento dentro de 3 a 5 días. Regrese inmediatamente si vuelve a desmayarse (especialmente estando sentado, acostado o haciendo ejercicio), o si tiene dolor en el pecho, latidos acelerados o falta de aire."
  },
  {
    id: "palpitations-negative-workup",
    title: "Palpitations (Negative ED Workup)",
    titleEs: "Palpitaciones (Evaluación de Emergencia Negativa)",
    system: "heart-chest",
    tags: ["palpitations", "racing heart", "skipped beats", "arrhythmia", "ekg", "palpitaciones"],
    summary: "Benign rhythm evaluation; hydration, avoiding caffeine/stimulants, symptom log, and return warnings.",
    content: "Your emergency evaluation today did not show a dangerous ongoing heart rhythm problem. Stay well hydrated and limit caffeine, energy drinks, nicotine, alcohol, and over-the-counter decongestants, which can trigger a racing or fluttering heartbeat. Keep a brief note of when any future episodes happen, how long they last, and what you were doing. Follow up with your regular doctor within 3 to 5 days to discuss whether an outpatient heart monitor or lab check is helpful. Return right away or call 911 for a fast heartbeat that will not stop with rest, chest pain, shortness of breath, dizziness, or fainting.",
    contentEs: "Su evaluación de emergencia de hoy no mostró un problema peligroso y continuo del ritmo cardíaco. Manténgase bien hidratado y limite la cafeína, las bebidas energéticas, la nicotina, el alcohol y los descongestionantes de venta libre, ya que pueden provocar latidos acelerados o aleteo en el pecho. Anote brevemente cuándo ocurren futuros episodios, cuánto duran y qué estaba haciendo. Consulte con su médico habitual dentro de 3 a 5 días para hablar sobre si conviene usar un monitor cardíaco ambulatorio o hacer análisis de laboratorio. Regrese de inmediato o llame al 911 si tiene latidos rápidos que no se detienen con el reposo, dolor en el pecho, falta de aire, mareos o desmayos."
  },

  // ==================== 4. STOMACH & DIGESTIVE ====================
  {
    id: "abdominal-pain-negative-workup",
    title: "Abdominal Pain (Negative ED Workup)",
    titleEs: "Dolor Abdominal (Evaluación de Emergencia Negativa)",
    system: "stomach-gi",
    tags: ["abdominal pain", "belly pain", "stomach pain", "negative workup", "non-specific", "dolor abdominal"],
    summary: "Reassuring ED abdominal evaluation; light bland diet, hydration, avoiding NSAIDs, and surgical abdomen red flags.",
    content: "Your evaluation today did not show signs of a surgical emergency such as appendicitis, a bowel blockage, or internal bleeding. Start with clear fluids and small, bland meals like toast, rice, broth, or crackers, and avoid greasy, spicy foods, caffeine, alcohol, and anti-inflammatory pain relievers like ibuprofen until your stomach settles. Take any nausea or acid medicine prescribed as directed. Follow up with your regular doctor in 1 to 2 days if your pain is still there. Return right away for pain that becomes severe, steady, or moves to the lower right belly, repeated vomiting, a fever, bloody or black stools, yellowing of the skin or eyes, or dizziness.",
    contentEs: "Su evaluación de hoy no mostró señales de una emergencia quirúrgica como apendicitis, obstrucción intestinal o sangrado interno. Comience con líquidos claros y comidas pequeñas y suaves como pan tostado, arroz, caldo o galletas saladas, y evite alimentos grasosos o picantes, cafeína, alcohol y analgésicos antiinflamatorios como el ibuprofeno hasta que su estómago mejore. Tome cualquier medicamento recetado para las náuseas o la acidez según las indicaciones. Consulte con su médico habitual en 1 a 2 días si el dolor continúa. Regrese de inmediato si el dolor se vuelve intenso, constante o se desplaza a la parte inferior derecha del abdomen, si tiene vómitos repetidos, fiebre, heces con sangre o negras, coloración amarillenta de la piel o los ojos, o mareos."
  },
  {
    id: "stomach-bug-nvd",
    title: "Stomach Bug (Vomiting & Diarrhea)",
    titleEs: "Infección Estomacal (Vómitos y Diarrea)",
    system: "stomach-gi",
    tags: ["stomach bug", "gastroenteritis", "vomiting", "diarrhea", "nausea", "nvd", "zofran", "diarrea"],
    summary: "Small frequent sips of oral rehydration, gradual bland diet, handwashing, and dehydration red flags.",
    content: "You appear to have a stomach infection that usually clears up over a few days. Focus on staying hydrated by taking small, frequent sips of water, broth, or an oral rehydration drink. Once you feel ready, slowly add bland foods like toast, rice, bananas, or crackers. Wash your hands often to avoid spreading it to others. If nausea medicine was prescribed, take it as directed. Return to the emergency department if you cannot keep fluids down for 24 hours, have bloody stools, severe belly pain, a high fever, dizziness, or are peeing much less than usual.",
    contentEs: "Parece que tiene una infección estomacal que normalmente mejora en pocos días. Concéntrese en mantenerse hidratado tomando pequeños sorbos frecuentes de agua, caldo o una bebida de rehidratación oral. Cuando se sienta listo, agregue poco a poco alimentos suaves como pan tostado, arroz, plátano o galletas saladas. Lávese las manos con frecuencia para evitar contagiar a otras personas. Si le recetaron medicamento para las náuseas, tómelo según las indicaciones. Regrese a la sala de emergencias si no puede retener líquidos durante 24 horas, tiene sangre en las heces, dolor abdominal intenso, fiebre alta, mareos o está orinando mucho menos de lo normal."
  },
  {
    id: "constipation-adult",
    title: "Constipation",
    titleEs: "Estreñimiento",
    system: "stomach-gi",
    tags: ["constipation", "stool", "miralax", "polyethylene glycol", "fiber", "estreñimiento"],
    summary: "Water, gentle activity, fiber, OTC osmotic laxative guidance, and bowel obstruction warnings.",
    content: "Your discomfort is caused by hard or backed-up stool. Drink plenty of water every day, stay gently active, and add more fiber from fruits, vegetables, and whole grains. Do not ignore the urge to use the bathroom. If an over-the-counter stool softener or laxative such as polyethylene glycol was recommended, mix and take it daily as directed on the bottle. Follow up with your regular doctor if constipation keeps coming back. Return right away for severe belly pain, repeated vomiting, being unable to pass gas, fever, or bloody stools.",
    contentEs: "Su molestia se debe a heces duras o acumuladas. Beba abundante agua todos los días, manténgase suavemente activo y agregue más fibra con frutas, verduras y granos integrales. No ignore las ganas de ir al baño. Si le recomendaron un ablandador de heces o laxante de venta libre como el polietilenglicol, mézclelo y tómelo diariamente según las indicaciones del envase. Consulte con su médico habitual si el estreñimiento sigue regresando. Regrese de inmediato si presenta dolor abdominal intenso, vómitos repetidos, incapacidad para expulsar gases, fiebre o heces con sangre."
  },
  {
    id: "acid-reflux-gastritis",
    title: "Acid Reflux / Stomach Irritation",
    titleEs: "Reflujo Ácido / Irritación Estomacal",
    system: "stomach-gi",
    tags: ["gerd", "acid reflux", "gastritis", "heartburn", "epigastric", "reflujo", "acidez"],
    summary: "Small meals, trigger/NSAID avoidance, upright after meals, acid medicine, and GI bleed red flags.",
    content: "Your stomach or food pipe is irritated by acid. Eating smaller, more frequent meals and avoiding spicy, greasy, or acidic foods, caffeine, alcohol, and anti-inflammatory pain relievers like ibuprofen can help calm things down. Try not to lie down for 2 to 3 hours after eating. Take any acid-reducing medicine recommended today exactly as directed. Follow up with your doctor in 1 to 2 weeks if symptoms continue. Return right away for black or tarry stools, throwing up blood or dark coffee-ground material, chest pain, trouble swallowing, or severe belly pain.",
    contentEs: "Su estómago o esófago está irritado por el ácido. Comer porciones más pequeñas y frecuentes y evitar alimentos picantes, grasosos o ácidos, la cafeína, el alcohol y los analgésicos antiinflamatorios como el ibuprofeno puede ayudar a calmar los síntomas. Procure no acostarse durante las 2 a 3 horas después de comer. Tome cualquier medicamento reductor de ácido recomendado hoy exactamente como se indicó. Haga una cita con su médico en 1 a 2 semanas si los síntomas continúan. Regrese de inmediato si presenta heces negras o alquitranadas, vómito con sangre o material oscuro parecido a granos de café, dolor en el pecho, dificultad para tragar o dolor abdominal intenso."
  },
  {
    id: "hemorrhoids",
    title: "Hemorrhoids",
    titleEs: "Hemorroides",
    system: "stomach-gi",
    tags: ["hemorrhoids", "rectal pain", "sitz bath", "hydrocortisone", "bleeding", "hemorroides"],
    summary: "Warm sitz baths, avoiding straining, hydration/fiber, short-term hydrocortisone, and return signs.",
    content: "Hemorrhoids are swollen blood vessels around the bottom that often improve with gentle home care. Soak in a warm shallow bath for 10 to 15 minutes two or three times a day, avoid straining, and try not to sit on the toilet for more than 5 minutes at a time. Drinking extra water and eating more fiber—or taking a daily stool softener—will keep your stools soft. You may use over-the-counter hydrocortisone cream for up to 7 days if itching or swelling bothers you. Return right away for heavy rectal bleeding, severe worsening pain, fever, or dizziness.",
    contentEs: "Las hemorroides son vasos sanguíneos inflamados alrededor del ano que suelen mejorar con cuidados suaves en casa. Tome baños de asiento con agua tibia poco profunda durante 10 a 15 minutos dos o tres veces al día, evite hacer fuerza al evacuar y trate de no sentarse en el inodoro por más de 5 minutos seguidos. Beber más agua y comer más fibra —o tomar un ablandador de heces diario— mantendrá sus heces blandas. Puede usar crema de hidrocortisona de venta libre hasta por 7 días si le molesta la picazón o la inflamación. Regrese de inmediato si presenta sangrado rectal abundante, dolor intenso que empeora, fiebre o mareos."
  },
  {
    id: "anal-fissure",
    title: "Anal Fissure (Small Tear)",
    titleEs: "Fisura Anal (Pequeño Desgarro)",
    system: "stomach-gi",
    tags: ["anal fissure", "rectal tear", "sitz bath", "stool softener", "fisura anal"],
    summary: "Warm shallow baths, soft stools, prescribed topical ointment, 4–6 wk follow-up, and abscess red flags.",
    content: "You have a small, painful tear in the lining near the bottom that heals with soft stools and gentle care. Take warm shallow baths 2 to 3 times a day, especially after a bowel movement. Drink plenty of water, eat high-fiber foods, and use a daily stool softener as recommended so you do not have to strain. Apply any numbing gel or healing ointment exactly as prescribed. See your regular doctor if it has not healed in 4 to 6 weeks, and return right away for fever, spreading swelling or pus, heavy bleeding, or pain you cannot manage.",
    contentEs: "Tiene un pequeño desgarro doloroso en el revestimiento cercano al ano que sana manteniendo las heces blandas y con cuidados suaves. Tome baños tibios poco profundos de 2 a 3 veces al día, especialmente después de evacuar. Beba abundante agua, coma alimentos ricos en fibra y use un ablandador de heces diario según lo recomendado para no tener que hacer fuerza. Aplique cualquier gel anestésico o ungüento cicatrizante exactamente como se lo recetaron. Consulte con su médico habitual si no ha sanado en 4 a 6 semanas, y regrese de inmediato si presenta fiebre, hinchazón que se extiende o pus, sangrado abundante o dolor que no logra controlar."
  },
  {
    id: "gallbladder-pain-biliary-colic",
    title: "Gallbladder Pain (Biliary Colic)",
    titleEs: "Dolor de Vesícula (Cólico Biliar)",
    system: "stomach-gi",
    tags: ["gallbladder", "gallstones", "biliary colic", "ruq pain", "low fat", "vesícula"],
    summary: "Low-fat diet, pain/nausea control, 1–2 wk surgery/PCP follow-up, and cholecystitis/jaundice warnings.",
    content: "Your pain was likely caused by gallstones temporarily blocking your gallbladder. Until you see your follow-up doctor, stick to a low-fat diet and avoid fried, greasy, or heavy meals that can trigger another attack. You may use acetaminophen or ibuprofen for mild soreness and any prescribed nausea medicine if needed. Schedule a visit with your regular doctor or a surgeon within 1 to 2 weeks to discuss next steps. Return right away for constant pain in your upper right belly lasting more than 4 to 6 hours, fever, chills, yellowing of your skin or eyes, or repeated vomiting.",
    contentEs: "Es probable que su dolor haya sido causado por cálculos biliares que bloquearon temporalmente la vesícula. Hasta que vea a su médico de seguimiento, siga una dieta baja en grasas y evite comidas fritas, grasosas o pesadas que puedan provocar otro episodio. Puede usar acetaminofén o ibuprofeno para molestias leves y el medicamento recetado para las náuseas si lo necesita. Programe una cita con su médico habitual o con un cirujano dentro de 1 a 2 semanas para hablar sobre los próximos pasos. Regrese de inmediato si tiene dolor constante en la parte superior derecha del abdomen durante más de 4 a 6 horas, fiebre, escalofríos, coloración amarillenta en la piel o los ojos, o vómitos repetidos."
  },
  {
    id: "mild-diverticulitis",
    title: "Mild Diverticulitis",
    titleEs: "Diverticulitis Leve",
    system: "stomach-gi",
    tags: ["diverticulitis", "llq pain", "clear liquid diet", "bowel", "diverticulitis"],
    summary: "Clear liquids 2–3 days then soft low-fiber diet, acetaminophen over NSAIDs, 2–3 day recheck, and return signs.",
    content: "You have mild inflammation in small pouches in your large intestine. Stick to a clear liquid diet (like water, broth, gelatin, and clear juice) for the next 2 to 3 days, then slowly move to soft, low-fiber foods as your belly feels better. Rest, stay hydrated, and use acetaminophen for soreness rather than ibuprofen. If antibiotics were prescribed, finish the entire course. Follow up with your regular doctor in 2 to 3 days to recheck your progress. Return right away for worsening belly pain, fever, chills, vomiting, or trouble keeping fluids down.",
    contentEs: "Tiene una inflamación leve en pequeñas bolsas del intestino grueso. Siga una dieta de líquidos claros (como agua, caldo, gelatina y jugos claros) durante los próximos 2 a 3 días y luego pase poco a poco a alimentos blandos bajos en fibra conforme su abdomen mejore. Descanse, manténgase hidratado y use acetaminofén para el dolor en lugar de ibuprofeno. Si le recetaron antibióticos, termine todo el tratamiento. Consulte con su médico habitual en 2 a 3 días para revisar su evolución. Regrese de inmediato si empeora el dolor abdominal, aparece fiebre, escalofríos, vómitos o dificultad para retener líquidos."
  },

  // ==================== 5. URINARY & WOMEN'S HEALTH ====================
  {
    id: "bladder-infection-uti",
    title: "Bladder Infection (Urinary Tract Infection)",
    titleEs: "Infección de la Vejiga (Infección de las Vías Urinarias)",
    system: "urinary-womens",
    tags: ["uti", "bladder infection", "cystitis", "dysuria", "phenazopyridine", "azo", "infección urinaria"],
    summary: "Hydration, full antibiotic course, phenazopyridine orange urine note, and pyelonephritis red flags.",
    content: "You have a mild infection in your bladder. Drink plenty of water and finish every single dose of your prescribed antibiotic, even after the burning stops. If you were given medicine to numb your bladder (such as phenazopyridine), remember it safely turns your urine bright orange and should only be taken for 2 days. Return to the emergency department or call your doctor right away if you develop a fever, chills, back or side pain, vomiting, or if your symptoms are not improving after 2 days of antibiotics.",
    contentEs: "Tiene una infección leve en la vejiga. Beba abundante agua y termine cada dosis del antibiótico recetado, incluso después de que desaparezca el ardor. Si le dieron medicamento para calmar la vejiga (como fenazopiridina), recuerde que tiñe la orina de color naranja brillante de forma inofensiva y solo debe tomarse durante 2 días. Regrese a la sala de emergencias o llame a su médico de inmediato si presenta fiebre, escalofríos, dolor en la espalda o el costado, vómitos o si sus síntomas no mejoran después de 2 días de antibióticos."
  },
  {
    id: "mild-kidney-infection",
    title: "Mild Kidney Infection",
    titleEs: "Infección Renal Leve (Pielonefritis)",
    system: "urinary-womens",
    tags: ["pyelonephritis", "kidney infection", "flank pain", "uti", "culture", "riñón"],
    summary: "Outpatient pyelonephritis antibiotics, pending urine culture call-back, 2–3 day recheck, and sepsis warnings.",
    content: "You have a kidney infection that is mild enough to treat at home with close follow-up. Drink plenty of fluids, rest, and finish the entire course of prescribed antibiotics. Your urine test is still being reviewed, so keep your phone handy in case the clinic needs to adjust your medicine. Please see your regular doctor in 2 to 3 days for a recheck. Return right away if you cannot keep your pills or liquids down, have a high fever or chills, feel dizzy, or develop worsening pain in your back or side.",
    contentEs: "Tiene una infección renal lo suficientemente leve como para tratarse en casa con seguimiento cercano. Beba abundantes líquidos, descanse y termine todo el tratamiento de antibióticos recetados. Su análisis de orina aún se está revisando, así que mantenga su teléfono a la mano por si la clínica necesita ajustar su medicamento. Por favor, vea a su médico habitual en 2 a 3 días para una revisión. Regrese de inmediato si no puede retener las pastillas o los líquidos, tiene fiebre alta o escalofríos, se siente mareado o el dolor en la espalda o el costado empeora."
  },
  {
    id: "small-kidney-stone",
    title: "Small Kidney Stone",
    titleEs: "Cálculo Renal Pequeño (Piedra en el Riñón)",
    system: "urinary-womens",
    tags: ["kidney stone", "nephrolithiasis", "renal colic", "flomax", "tamsulosin", "strainer", "piedra"],
    summary: "2–3L water daily, urine straining, prescribed meds, 1–2 wk urology follow-up, and infected-stone red flags.",
    content: "You appear to have a small kidney stone that may pass on its own. Drink 2 to 3 liters of water each day to help flush it out, and pee through the strainer we gave you so you can save the stone for your doctor to test. Take your prescribed pain, nausea, or stone-passing medicine as directed. Follow up with your doctor or a kidney specialist (urologist) within 1 to 2 weeks. Return immediately if you develop a fever, chills, pain or vomiting you cannot control, or if you cannot urinate.",
    contentEs: "Parece que tiene una piedra pequeña en el riñón que puede salir por sí sola. Beba de 2 a 3 litros de agua al día para ayudar a expulsarla y orine a través del colador que le dimos para guardar la piedra y llevarla a su médico para analizarla. Tome los medicamentos recetados para el dolor, las náuseas o para ayudar a expulsar la piedra según las indicaciones. Haga una cita con su médico o con un urólogo dentro de 1 a 2 semanas. Regrese de inmediato si presenta fiebre, escalofríos, dolor o vómitos que no puede controlar, o si no puede orinar."
  },
  {
    id: "vaginal-infection-yeast-bv",
    title: "Vaginal Infection (Yeast or Bacterial Vaginosis)",
    titleEs: "Infección Vaginal (Hongos o Vaginosis Bacteriana)",
    system: "urinary-womens",
    tags: ["vaginal infection", "yeast", "bv", "bacterial vaginosis", "metronidazole", "flagyl", "obgyn"],
    summary: "Avoid irritants, complete oral/topical therapy, CDC 2021 metronidazole guidance, and PID red flags.",
    content: "Your symptoms are caused by a common vaginal imbalance or yeast infection. Avoid douching, scented soaps, and tight synthetic underwear while you heal. Take your prescribed pill or use your vaginal cream exactly as directed until finished. If you were prescribed metronidazole, current CDC guidance notes that alcohol does not cause a dangerous reaction, though avoiding alcohol can still help prevent stomach upset while you heal. See your doctor if symptoms do not clear up, and return right away for fever, severe pelvic pain, or vomiting.",
    contentEs: "Sus síntomas se deben a un desequilibrio vaginal común o a una infección por hongos. Evite las duchas vaginales, los jabones con perfume y la ropa interior sintética ajustada mientras sana. Tome la pastilla recetada o use la crema vaginal exactamente como se indicó hasta terminar el tratamiento. Si le recetaron metronidazol, las guías actuales de los CDC señalan que el alcohol no causa una reacción peligrosa, aunque evitar el alcohol aún puede ayudar a prevenir malestar estomacal mientras se recupera. Consulte con su médico si los síntomas no desaparecen, y regrese de inmediato si presenta fiebre, dolor pélvico intenso o vómitos."
  },
  {
    id: "early-pregnancy-bleeding",
    title: "Early Pregnancy Bleeding (Stable)",
    titleEs: "Sangrado en el Embarazo Temprano (Estable)",
    system: "urinary-womens",
    tags: ["pregnancy", "early pregnancy", "vaginal bleeding", "threatened miscarriage", "ectopic", "obgyn", "embarazo"],
    summary: "Pelvic rest, pad tracking, acetaminophen only, 2-day OB-GYN repeat testing, and hemorrhage/ectopic warnings.",
    content: "Light bleeding in early pregnancy can be scary, though many pregnancies continue normally. For now, place nothing inside the vagina—no tampons, douching, or sex—until your pregnancy doctor clears you. Use pads only and keep track of how many you soak. You may take acetaminophen for mild cramping, but avoid ibuprofen or aspirin. Follow up with your OB-GYN within 2 days for repeat testing. Return right away if you soak 2 or more pads in an hour for 2 hours straight, have severe belly or shoulder pain, feel dizzy or faint, or develop a fever.",
    contentEs: "El sangrado leve al inicio del embarazo puede asustar, aunque muchos embarazos continúan con normalidad. Por ahora, no introduzca nada en la vagina —nada de tampones, duchas vaginales ni relaciones sexuales— hasta que su médico de embarazo se lo autorice. Use únicamente toallas sanitarias y lleve la cuenta de cuántas empapa. Puede tomar acetaminofén para cólicos leves, pero evite el ibuprofeno y la aspirina. Haga seguimiento con su ginecólogo-obstetra dentro de 2 días para repetir los análisis. Regrese de inmediato si empapa 2 o más toallas sanitarias por hora durante 2 horas seguidas, tiene dolor intenso en el abdomen o en el hombro, siente mareos o desmayo, o desarrolla fiebre."
  },
  {
    id: "menstrual-cramps-pelvic-pain",
    title: "Menstrual Cramps / Mild Pelvic Pain",
    titleEs: "Cólicos Menstruales / Dolor Pélvico Leve",
    system: "urinary-womens",
    tags: ["menstrual cramps", "dysmenorrhea", "pelvic pain", "period", "obgyn", "cólicos"],
    summary: "Reassuring exam; heating pad, hydration, NSAIDs with food, and ectopic/torsion/PID red flags.",
    content: "Your evaluation today did not find an emergency cause for your pelvic pain. Placing a warm heating pad on your lower belly or back for 15 to 20 minutes at a time and drinking plenty of water can help relax cramping. You may take ibuprofen or naproxen with food as directed on the bottle for relief. Follow up with your regular doctor or gynecologist if your cramps regularly disrupt your daily life. Return right away for fever, severe or worsening pain on one side, very heavy bleeding, foul-smelling discharge, or new pain with a missed period.",
    contentEs: "Su evaluación de hoy no encontró una causa de emergencia para su dolor pélvico. Colocar una almohadilla térmica tibia en la parte baja del abdomen o la espalda durante 15 a 20 minutos cada vez y beber abundante agua puede ayudar a relajar los cólicos. Puede tomar ibuprofeno o naproxeno con comida según las indicaciones del envase para aliviarse. Consulte con su médico habitual o ginecólogo si los cólicos interrumpen con frecuencia su vida diaria. Regrese de inmediato si presenta fiebre, dolor intenso o que empeora de un solo lado, sangrado muy abundante, flujo con mal olor o un dolor nuevo acompañado de retraso menstrual."
  }
];

window.ED_INSTRUCTIONS.push(
  // ==================== 6. BACK, BONES & JOINTS ====================
  {
    id: "mvc-negative-workup",
    title: "Motor Vehicle Collision (MVC) – Negative Workup",
    titleEs: "Accidente Automovilístico (Evaluación de Emergencia Negativa)",
    system: "back-bones-joints",
    tags: ["mvc", "mva", "car accident", "motor vehicle crash", "collision", "trauma", "negative workup", "accidente"],
    summary: "Reassuring trauma workup after MVC; expected 24–72 hr soreness, ice/heat, analgesics, and delayed injury warnings.",
    content: "Your emergency evaluation after your motor vehicle collision did not find signs of internal bleeding, serious organ injury, or a broken bone needing hospital admission. It is very common for muscle soreness, stiffness, and bruising to feel worse 1 to 3 days after a crash. Rest for the first 1 to 2 days, use ice packs for 15 to 20 minutes at a time during the first 48 hours (then switch to gentle heat), and take acetaminophen or ibuprofen as directed if safe for you. Avoid driving if taking muscle relaxants or sedating medicines. Follow up with your regular doctor in 2 to 3 days if soreness is not improving. Return right away for worsening belly or chest pain, trouble breathing, dizziness, a worsening headache, repeated vomiting, confusion, or new numbness, tingling, or weakness in your arms or legs.",
    contentEs: "Su evaluación de emergencia después del accidente automovilístico no mostró señales de sangrado interno, lesiones graves en órganos ni fracturas que requieran hospitalización. Es muy común que el dolor muscular, la rigidez y los moretones se sientan más fuertes entre 1 y 3 días después de un choque. Descanse durante los primeros 1 a 2 días, use compresas de hielo durante 15 a 20 minutos cada vez en las primeras 48 horas (y luego cambie a calor suave) y tome acetaminofén o ibuprofeno según las indicaciones si son seguros para usted. Evite conducir si toma relajantes musculares o medicamentos que causen sueño. Consulte con su médico habitual en 2 a 3 días si el dolor no mejora. Regrese de inmediato si empeora el dolor en el abdomen o el pecho, tiene dificultad para respirar, mareos, un dolor de cabeza que empeora, vómitos repetidos, confusión o nuevo entumecimiento, hormigueo o debilidad en brazos o piernas."
  },
  {
    id: "low-back-pain-muscle-strain",
    title: "Low Back Pain / Muscle Strain",
    titleEs: "Dolor de Espalda Baja / Distensión Muscular",
    system: "back-bones-joints",
    tags: ["low back pain", "lbp", "lumbar", "back strain", "sciatica", "cauda equina", "espalda"],
    summary: "Stay gently active, heat/stretching, OTC analgesics, 2–4 wk follow-up, and cauda equina red flags.",
    content: "Your back pain appears to be a common muscle or ligament strain. Try to stay gently active and walk around the house—staying in bed all day usually slows healing. A warm heating pad and gentle stretching can help loosen tight muscles. You may take ibuprofen, naproxen, or acetaminophen as directed on the label for soreness. Follow up with your regular doctor if pain lasts longer than 2 to 4 weeks. Return right away for new weakness in your legs, numbness in your groin area, trouble controlling your bladder or bowels, or a fever.",
    contentEs: "Su dolor de espalda parece deberse a una distensión común de músculos o ligamentos. Trate de mantenerse suavemente activo y caminar por la casa; quedarse en cama todo el día suele retrasar la recuperación. Una almohadilla térmica tibia y estiramientos suaves pueden ayudar a relajar los músculos tensos. Puede tomar ibuprofeno, naproxeno o acetaminofén según las indicaciones del envase para el dolor. Consulte con su médico habitual si el dolor dura más de 2 a 4 semanas. Regrese de inmediato si aparece debilidad nueva en las piernas, entumecimiento en la zona de la ingle, dificultad para controlar la vejiga o los intestinos, o fiebre."
  },
  {
    id: "neck-strain-whiplash",
    title: "Neck Strain / Whiplash",
    titleEs: "Distensión de Cuello / Latigazo Cervical",
    system: "back-bones-joints",
    tags: ["neck strain", "whiplash", "cervical strain", "neck pain", "mvc", "cuello"],
    summary: "Ice 2 days then gentle heat, slow movement, analgesics with food, and neurologic red flags.",
    content: "Your neck muscles are sore and stretched, which is very common and often feels slightly stiffer the next morning. Use an ice pack for 15 to 20 minutes at a time during the first 2 days, then switch to gentle heat. Move your neck slowly and gently as comfort allows, and take acetaminophen or ibuprofen with food for pain. Follow up with your regular doctor in 1 to 2 weeks if it is not improving. Return right away for arm or leg weakness, numbness or tingling, a severe headache, vision changes, or trouble with balance.",
    contentEs: "Los músculos de su cuello están adoloridos y estirados, algo muy común que suele sentirse un poco más rígido a la mañana siguiente. Use una compresa de hielo durante 15 a 20 minutos cada vez durante los primeros 2 días y luego cambie a calor suave. Mueva el cuello lenta y suavemente según su comodidad, y tome acetaminofén o ibuprofeno con comida para el dolor. Consulte con su médico habitual en 1 a 2 semanas si no mejora. Regrese de inmediato si presenta debilidad en brazos o piernas, entumecimiento u hormigueo, dolor de cabeza intenso, cambios en la visión o dificultad con el equilibrio."
  },
  {
    id: "ankle-sprain",
    title: "Ankle Sprain",
    titleEs: "Esguince de Tobillo",
    system: "back-bones-joints",
    tags: ["ankle sprain", "sprain", "twist", "brace", "rice", "tobillo"],
    summary: "Rest, ice, snug brace/wrap, elevation above heart, gentle walking as tolerated, and neurovascular red flags.",
    content: "You have stretched the ligaments in your ankle. For the first 2 to 3 days, rest the ankle, apply an ice pack for 15 to 20 minutes every few hours, wear your brace or wrap snugly (not too tight), and prop your foot up above your heart when sitting. Start walking gently with support as pain allows. You may take ibuprofen or acetaminophen for soreness. See your doctor in 5 to 7 days if it is not improving. Return right away if your toes turn cold, pale, or numb, or if pain and swelling get sharply worse.",
    contentEs: "Se ha estirado los ligamentos del tobillo. Durante los primeros 2 a 3 días, descanse el tobillo, aplique una compresa de hielo durante 15 a 20 minutos cada pocas horas, use su férula o vendaje ajustado (no demasiado apretado) y eleve el pie por encima del nivel del corazón al sentarse. Comience a caminar suavemente con apoyo conforme el dolor lo permita. Puede tomar ibuprofeno o acetaminofén para la molestia. Vea a su médico en 5 a 7 días si no mejora. Regrese de inmediato si los dedos del pie se ponen fríos, pálidos o entumecidos, o si el dolor y la hinchazón empeoran bruscamente."
  },
  {
    id: "knee-sprain-bruise",
    title: "Knee Sprain / Bruise",
    titleEs: "Esguince o Golpe de Rodilla",
    system: "back-bones-joints",
    tags: ["knee sprain", "knee bruise", "knee pain", "crutches", "ortho", "rodilla"],
    summary: "Rest, ice 2–3 days, brace/wrap, elevation, crutches if needed, 1 wk follow-up, and locking/septic joint warnings.",
    content: "Your knee is strained or bruised. Rest it, use an ice pack for 15 to 20 minutes several times a day for the first 2 to 3 days, wear your brace or elastic wrap as shown, and keep your leg propped up when resting. Use crutches if putting weight on it hurts too much. Acetaminophen or ibuprofen with food can help with soreness. Follow up with your regular doctor or bone specialist within 1 week. Return right away if your knee locks up or gives out, swells severely, looks red and hot, or your foot feels numb.",
    contentEs: "Su rodilla está distendida o golpeada. Descánsela, aplique una compresa de hielo durante 15 a 20 minutos varias veces al día durante los primeros 2 a 3 días, use su rodillera o vendaje elástico como se le indicó y mantenga la pierna elevada al descansar. Use muletas si apoyar el peso duele demasiado. Tomar acetaminofén o ibuprofeno con comida puede ayudar con el dolor. Consulte con su médico habitual o traumatólogo dentro de 1 semana. Regrese de inmediato si la rodilla se traba o cede, se hincha mucho, se ve roja y caliente, o si siente el pie entumecido."
  },
  {
    id: "wrist-sprain-bruise",
    title: "Wrist Sprain / Bruise",
    titleEs: "Esguince o Golpe de Muñeca",
    system: "back-bones-joints",
    tags: ["wrist sprain", "wrist splint", "scaphoid", "thumb base", "ortho", "muñeca"],
    summary: "Wrist splint, ice, elevation above heart, finger wiggling, 7–10 day recheck (watch thumb base), and nerve warnings.",
    content: "Wear your wrist splint or wrap as instructed to give your wrist time to calm down. Apply an ice pack for 15 to 20 minutes every few hours for the first 2 days, and prop your arm up above heart level to reduce swelling. Wiggle your fingers gently several times a day to keep blood flowing. You may take acetaminophen or ibuprofen for soreness. Follow up with your doctor or bone specialist in 7 to 10 days, especially if it still hurts at the base of your thumb. Return right away for numb, tingling, pale, or cold fingers.",
    contentEs: "Use su férula o vendaje de muñeca según las indicaciones para darle tiempo a la muñeca de recuperarse. Aplique una compresa de hielo durante 15 a 20 minutos cada pocas horas durante los primeros 2 días y mantenga el brazo elevado por encima del nivel del corazón para reducir la hinchazón. Mueva suavemente los dedos varias veces al día para mantener buena circulación. Puede tomar acetaminofén o ibuprofeno para el dolor. Consulte con su médico o traumatólogo en 7 a 10 días, especialmente si aún duele en la base del pulgar. Regrese de inmediato si los dedos se sienten entumecidos, con hormigueo, pálidos o fríos."
  },
  {
    id: "broken-collarbone-clavicle",
    title: "Broken Collarbone (Clavicle Fracture)",
    titleEs: "Fractura de Clavícula",
    system: "back-bones-joints",
    tags: ["clavicle fracture", "broken collarbone", "sling", "ortho", "shoulder", "clavícula"],
    summary: "Sling for comfort, propped sleep, gentle finger/wrist/elbow motion, 5–7 day ortho follow-up, and tenting/neurovascular signs.",
    content: "Your collarbone is broken but lined up well enough to heal without surgery. Wear your sling for comfort and avoid lifting anything heavy with that arm; sleeping slightly propped up on pillows often feels better. Gently wiggle your fingers and bend your wrist and elbow a few times a day so they do not get stiff. Take acetaminophen or ibuprofen as directed for pain. Please follow up with a bone specialist within 5 to 7 days. Return right away for numbness, pale or cold fingers, skin poking sharply over the bone, or shortness of breath.",
    contentEs: "Su clavícula está fracturada, pero está lo suficientemente bien alineada para sanar sin cirugía. Use el cabestrillo para mayor comodidad y evite levantar objetos pesados con ese brazo; dormir ligeramente incorporado sobre almohadas suele sentirse mejor. Mueva suavemente los dedos y flexione la muñeca y el codo varias veces al día para evitar rigidez. Tome acetaminofén o ibuprofeno según las indicaciones para el dolor. Por favor, haga una cita con un traumatólogo dentro de 5 a 7 días. Regrese de inmediato si nota entumecimiento, dedos pálidos o fríos, piel tensa o sobresaliendo de forma puntiaguda sobre el hueso, o falta de aire."
  },
  {
    id: "fracture-splint-care",
    title: "Fracture & Splint Care",
    titleEs: "Cuidado de Fractura y Férula",
    system: "back-bones-joints",
    tags: ["fracture", "splint", "cast", "broken bone", "compartment", "ortho", "férula", "fractura"],
    summary: "Keep splint dry/intact, elevate above heart 48–72 hrs, ortho follow-up, and compartment syndrome warnings.",
    content: "Your injured bone has been stabilized in a splint to protect it while initial swelling goes down. Keep the splint completely clean and dry—cover it with a waterproof bag when bathing—and do not remove it or stick objects underneath to scratch. Keep the injured limb propped up above heart level as much as possible for the first 2 to 3 days, and take prescribed pain medicine as directed. Follow up with a bone specialist (orthopedics) within 5 to 7 days for repeat X-rays and definitive care. Return right away for severe tight pain that does not improve with elevation and pain medicine, numbness or tingling, pale, blue, or cold fingers or toes, a loose or soaked splint, or fever.",
    contentEs: "El hueso lesionado ha sido estabilizado con una férula para protegerlo mientras baja la inflamación inicial. Mantenga la férula completamente limpia y seca —cúbrala con una bolsa impermeable al bañarse— y no se la quite ni introduzca objetos debajo para rascarse. Mantenga la extremidad lesionada elevada por encima del nivel del corazón todo lo posible durante los primeros 2 a 3 días y tome el medicamento para el dolor según las indicaciones. Haga seguimiento con un traumatólogo dentro de 5 a 7 días para nuevas radiografías y tratamiento definitivo. Regrese de inmediato si presenta dolor intenso y opresivo que no mejora con elevación y analgésicos, entumecimiento u hormigueo, dedos pálidos, azulados o fríos, si la férula se afloja o se moja, o si tiene fiebre."
  },
  {
    id: "bruised-cracked-ribs",
    title: "Bruised or Cracked Ribs",
    titleEs: "Costillas Golpeadas o Fisuradas",
    system: "back-bones-joints",
    tags: ["rib fracture", "bruised ribs", "cracked ribs", "chest trauma", "deep breaths", "costillas"],
    summary: "Deep breathing with pillow splinting every hour, no tight wraps, ice/pain control, and pneumothorax/pneumonia warnings.",
    content: "Rib injuries can stay sore for a few weeks, and keeping your lungs clear is the most important part of healing. Hold a pillow against your chest and take 5 to 10 slow, deep breaths every hour while awake so you do not develop pneumonia. Do not wrap a tight band around your chest. Use ice packs for the first 2 days and take acetaminophen or ibuprofen regularly enough to breathe deeply comfortably. Follow up with your doctor in 1 week. Return right away for trouble breathing, worsening chest pain, coughing up blood, fever, or dizziness.",
    contentEs: "Las lesiones en las costillas pueden doler durante varias semanas, y mantener los pulmones despejados es la parte más importante de la recuperación. Sostenga una almohada contra el pecho y haga de 5 a 10 respiraciones lentas y profundas cada hora mientras esté despierto para evitar una neumonía. No se coloque una faja ni venda apretada alrededor del pecho. Use compresas de hielo durante los primeros 2 días y tome acetaminofén o ibuprofeno con suficiente regularidad para poder respirar profundo con comodidad. Consulte con su médico en 1 semana. Regrese de inmediato si tiene dificultad para respirar, dolor en el pecho que empeora, tos con sangre, fiebre o mareos."
  },
  {
    id: "gout-flare",
    title: "Gout Flare",
    titleEs: "Ataque o Brote de Gota",
    system: "back-bones-joints",
    tags: ["gout", "crystal arthritis", "big toe", "podagra", "colchicine", "indomethacin", "gota"],
    summary: "Rest/elevation/cool compresses, hydrate, avoid alcohol/sugary drinks, flare meds without stopping daily meds, and septic joint red flags.",
    content: "Gout causes painful swelling when tiny crystals build up in a joint. Rest and prop up the sore joint, and apply cool compresses for comfort. Drink plenty of water and avoid alcohol, sugary drinks, and rich organ meats while you heal. Take the flare medicine prescribed today exactly as directed, and do not stop any long-term daily gout pills your regular doctor already has you on. Follow up with your doctor in 1 to 2 weeks to talk about preventing future flares. Return right away for fever, chills, rapidly spreading redness, or unbearable pain.",
    contentEs: "La gota causa una inflamación dolorosa cuando se acumulan pequeños cristales en una articulación. Descanse y eleve la articulación adolorida, y aplique compresas frías para aliviarla. Beba abundante agua y evite el alcohol, las bebidas azucaradas y las vísceras mientras se recupera. Tome el medicamento recetado hoy para el brote exactamente como se indicó y no suspenda ninguna pastilla diaria a largo plazo para la gota que ya le haya recetado su médico habitual. Consulte con su médico en 1 a 2 semanas para hablar sobre cómo prevenir futuros brotes. Regrese de inmediato si presenta fiebre, escalofríos, enrojecimiento que se extiende rápidamente o un dolor insoportable."
  },

  // ==================== 7. CUTS, STITCHES & SKIN ABSCESSES ====================
  {
    id: "stitches-face-neck",
    title: "Stitches on the Face or Neck",
    titleEs: "Puntos de Sutura en la Cara o el Cuello",
    system: "cuts-stitches",
    tags: ["stitches", "sutures", "laceration", "face", "neck", "wound care", "removal 3-5 days", "puntadas"],
    summary: "Dry 24 hrs, gentle daily wash + petroleum jelly, sun protection, 3–5 day removal, tetanus, and infection red flags.",
    content: "Keep your cut clean and dry for the first 24 hours. After that, wash it very gently once a day with mild soap and water, pat it dry, and apply a thin layer of plain petroleum jelly to help it heal cleanly. Keep the scar out of direct sunlight for several months. Facial stitches come out in 3 to 5 days to prevent tiny stitch marks, so make a plan with your doctor or urgent care for removal. Check with your team if your tetanus shot is due. Return right away for spreading redness, pus, warmth, opening of the cut, or fever.",
    contentEs: "Mantenga la herida limpia y seca durante las primeras 24 horas. Después, lávela con mucha suavidad una vez al día con agua y jabón suave, séquela dando toques suaves y aplique una capa fina de vaselina simple para ayudar a que cicatrice bien. Proteja la cicatriz de la luz solar directa durante varios meses. Los puntos en la cara se retiran en 3 a 5 días para evitar pequeñas marcas, así que coordine con su médico o una clínica de atención urgente para retirarlos. Verifique con su equipo médico si necesita un refuerzo de la vacuna contra el tétanos. Regrese de inmediato si nota enrojecimiento que se extiende, pus, calor local, apertura de la herida o fiebre."
  },
  {
    id: "stitches-scalp-body-limbs",
    title: "Stitches on the Scalp, Body, Arms, or Legs",
    titleEs: "Puntos de Sutura en el Cuero Cabelludo, Cuerpo, Brazos o Piernas",
    system: "cuts-stitches",
    tags: ["stitches", "sutures", "staples", "laceration", "scalp", "arm", "leg", "wound care", "removal 7-10 days", "puntadas"],
    summary: "Dry 24 hrs, gentle wash, no soaking, 7–10 day suture removal (staples 7–14 days), tetanus, and infection signs.",
    content: "Keep the area clean and dry for 24 hours, then wash gently with mild soap and water once a day and pat dry. Change your bandage daily or if it gets wet or dirty, and do not soak the cut in a bath, pool, or hot tub until the stitches come out. Stitches on the scalp, torso, arms, or legs usually stay in for 7 to 10 days (staples typically 7 to 14 days). See your regular doctor to have them removed on time, and update your tetanus shot if needed. Return right away for pus, spreading redness, red streaks, worsening pain, or fever.",
    contentEs: "Mantenga la zona limpia y seca durante 24 horas; luego lávela suavemente una vez al día con agua y jabón suave y séquela con toques suaves. Cambie el vendaje todos los días o si se moja o ensucia, y no sumerja la herida en bañeras, piscinas ni jacuzzis hasta que retiren los puntos. Los puntos en el cuero cabelludo, torso, brazos o piernas suelen quedarse de 7 a 10 días (las grapas generalmente de 7 a 14 días). Consulte con su médico habitual para retirarlos a tiempo y actualice su vacuna contra el tétanos si es necesario. Regrese de inmediato si presenta pus, enrojecimiento que se extiende, líneas rojas, dolor que empeora o fiebre."
  },
  {
    id: "stitches-hands-feet-joints",
    title: "Stitches on the Hands, Feet, or Over Joints",
    titleEs: "Puntos de Sutura en Manos, Pies o Articulaciones",
    system: "cuts-stitches",
    tags: ["stitches", "sutures", "laceration", "hand", "foot", "joint", "wound care", "removal 10-14 days", "puntadas"],
    summary: "Dry/elevated 1–2 days, no soaking or hard joint stretching, 10–14 day removal, tetanus, and nerve/tendon/infection warnings.",
    content: "Cuts on the hands, feet, or bending joints take a little longer to heal because the skin moves often. Keep the area clean, dry, and propped up for the first 1 to 2 days, then wash gently with soap and water. Do not soak it in water or stretch the joint hard while it heals. Stitches in these areas usually stay in for 10 to 14 days before your doctor removes them. Confirm whether your tetanus shot needs updating. Return right away for numbness, trouble moving a finger or toe, spreading redness, pus, or fever.",
    contentEs: "Las heridas en las manos, los pies o sobre articulaciones que se doblan tardan un poco más en sanar porque la piel se mueve con frecuencia. Mantenga la zona limpia, seca y elevada durante los primeros 1 a 2 días, y luego lávela suavemente con agua y jabón. No la sumerja en agua ni estire con fuerza la articulación mientras sana. Los puntos en estas zonas suelen permanecer de 10 a 14 días antes de que su médico los retire. Confirme si necesita actualizar su vacuna contra el tétanos. Regrese de inmediato si presenta entumecimiento, dificultad para mover un dedo de la mano o del pie, enrojecimiento que se extiende, pus o fiebre."
  },
  {
    id: "puncture-wound",
    title: "Puncture Wound",
    titleEs: "Herida Punzante",
    system: "cuts-stitches",
    tags: ["puncture wound", "nail", "stepped on", "tetanus", "foreign body", "wound care", "herida"],
    summary: "Left open to heal from inside out, daily gentle wash, antibiotics/tetanus, 2–3 day check if red, and retained foreign body signs.",
    content: "Puncture wounds are deep and narrow, so they are left open to heal from the inside out. Wash the area gently every day with mild soap and water, pat it dry, and cover it with a clean bandage if it will be exposed to dirt. Take any prescribed antibiotics completely, and make sure your tetanus shot is up to date. See your regular doctor in 2 to 3 days if redness starts to show. Return right away for worsening pain or swelling, spreading redness, pus, fever, or if it feels like something is still stuck inside.",
    contentEs: "Las heridas punzantes son profundas y estrechas, por lo que se dejan abiertas para que sanen de adentro hacia afuera. Lave la zona suavemente todos los días con agua y jabón suave, séquela con toques suaves y cúbrala con un vendaje limpio si estará expuesta a suciedad. Tome por completo cualquier antibiótico recetado y asegúrese de tener al día su vacuna contra el tétanos. Consulte con su médico habitual en 2 a 3 días si comienza a verse enrojecimiento. Regrese de inmediato si el dolor o la hinchazón empeoran, el enrojecimiento se extiende, sale pus, tiene fiebre o siente que todavía hay algo clavado adentro."
  },
  {
    id: "drained-skin-abscess",
    title: "Drained Skin Abscess (Boil)",
    titleEs: "Absceso Cutáneo Drenado (Forúnculo)",
    system: "cuts-stitches",
    tags: ["abscess", "i&d", "incision and drainage", "packing", "boil", "mrsa", "wound", "absceso"],
    summary: "Daily wash + warm damp compresses, gauze dressing, 2-day packing recheck, finish antibiotics if prescribed, and spreading infection warnings.",
    content: "Your skin pocket was drained today so it can heal cleanly. Wash it gently with soap and water each day, and place a warm damp washcloth over it a few times daily to help any leftover fluid drain out. Cover it with clean gauze as needed. If gauze packing was placed inside, follow up in 2 days to have it checked or removed. Finish any antibiotics if they were prescribed. Return right away for fever, chills, redness spreading outward, red streaks, worsening swelling, or pain that is not getting better.",
    contentEs: "Hoy se drenó su absceso en la piel para que pueda sanar limpiamente. Lávelo suavemente con agua y jabón cada día y coloque un paño tibio y húmedo sobre la zona varias veces al día para ayudar a que siga drenando el líquido restante. Cúbralo con gasa limpia según sea necesario. Si se colocó una mecha de gasa por dentro, acuda a seguimiento en 2 días para revisarla o retirarla. Termine todos los antibióticos si le fueron recetados. Regrese de inmediato si presenta fiebre, escalofríos, enrojecimiento que se extiende hacia afuera, líneas rojas, inflamación que empeora o dolor que no mejora."
  },

  // ==================== 8. SKIN, ALLERGIES & MINOR BURNS ====================
  {
    id: "mild-skin-infection-cellulitis",
    title: "Mild Skin Infection (Cellulitis)",
    titleEs: "Infección Leve de la Piel (Celulitis)",
    system: "skin-allergy-burns",
    tags: ["cellulitis", "ssti", "skin infection", "redness", "pen line", "antibiotics", "celulitis"],
    summary: "Finish antibiotics, elevate limb, trace redness border with pen, 2-day recheck, and sepsis/progression red flags.",
    content: "You have a bacterial infection in the skin that is being treated with antibiotics. Finish every dose of your pills even after the skin looks better. Prop up the area when resting to reduce swelling, and use a pen to lightly trace around the edge of the redness—this makes it easy to tell if the infection is shrinking or spreading. Have your regular doctor recheck it in 2 days. Return right away if redness spreads quickly outside the pen line, if you get blisters, severe pain, fever, chills, or feel sick to your stomach.",
    contentEs: "Tiene una infección bacteriana en la piel que se está tratando con antibióticos. Termine todas las dosis de sus pastillas incluso después de que la piel se vea mejor. Eleve la zona al descansar para reducir la hinchazón y use un bolígrafo para trazar suavemente el borde del enrojecimiento; esto facilita ver si la infección está disminuyendo o extendiéndose. Pida a su médico habitual que la revise en 2 días. Regrese de inmediato si el enrojecimiento se extiende rápidamente fuera de la línea trazada, si aparecen ampollas, dolor intenso, fiebre, escalofríos o malestar estomacal."
  },
  {
    id: "contact-rash-poison-ivy",
    title: "Contact Rash (Such as Poison Ivy)",
    titleEs: "Sarpullido por Contacto (Como Hiedra Venenosa)",
    system: "skin-allergy-burns",
    tags: ["contact dermatitis", "poison ivy", "rash", "itchy", "calamine", "steroids", "sarpullido"],
    summary: "Wash exposed items, cool compresses/oatmeal/calamine, complete steroids, and infection/anaphylaxis warnings.",
    content: "Your skin is reacting to something it touched. Wash all clothes, towels, and bedding that may have touched the plant or irritant. Cool damp washcloths, oatmeal baths, and calamine lotion help calm the itch, and try not to scratch so the skin does not get infected. Use any steroid cream or oral steroid pills exactly as directed until finished. Return right away for pus, spreading warmth or redness, fever, swelling around your face or eyes, or trouble breathing.",
    contentEs: "Su piel está reaccionando a algo con lo que tuvo contacto. Lave toda la ropa, toallas y ropa de cama que hayan podido tocar la planta o sustancia irritante. Los paños húmedos fríos, los baños de avena y la loción de calamina ayudan a calmar la picazón; trate de no rascarse para que la piel no se infecte. Use cualquier crema con esteroides o pastillas de esteroides exactamente como se indicó hasta terminarlas. Regrese de inmediato si aparece pus, calor o enrojecimiento que se extiende, fiebre, hinchazón alrededor de la cara o los ojos, o dificultad para respirar."
  },
  {
    id: "hives-mild-allergic-reaction",
    title: "Hives / Mild Allergic Reaction",
    titleEs: "Urticaria / Reacción Alérgica Leve",
    system: "skin-allergy-burns",
    tags: ["hives", "urticaria", "allergic reaction", "allergy", "cetirizine", "benadryl", "anaphylaxis", "alergia"],
    summary: "Avoid trigger, cool compresses, antihistamines, and immediate 911/anaphylaxis return precautions.",
    content: "Your hives appear to be a mild allergic reaction. Stay away from anything you think may have triggered it, wear loose cool clothes, and use cool washcloths for itchy welts. Take your allergy medicine (such as cetirizine or loratadine) as directed; diphenhydramine can help at night for heavy itching, though it causes drowsiness. Call 911 or return immediately if your lips, tongue, or throat begin to swell, or if you have trouble breathing, wheezing, voice changes, vomiting, or feel dizzy or faint.",
    contentEs: "Sus ronchas parecen deberse a una reacción alérgica leve. Manténgase alejado de cualquier cosa que crea que pudo haberla desencadenado, use ropa suelta y fresca y aplique paños fríos sobre las ronchas con picazón. Tome su medicamento para la alergia (como cetirizina o loratadina) según las indicaciones; la difenhidramina puede ayudar por la noche si la picazón es intensa, aunque produce somnolencia. Llame al 911 o regrese de inmediato si sus labios, lengua o garganta comienzan a hincharse, o si presenta dificultad para respirar, silbidos en el pecho, cambios en la voz, vómitos o mareos/sensación de desmayo."
  },
  {
    id: "minor-burn",
    title: "Minor Burn",
    titleEs: "Quemadura Leve",
    system: "skin-allergy-burns",
    tags: ["burn", "thermal burn", "scald", "blister", "petroleum jelly", "tetanus", "quemadura"],
    summary: "Gentle cool wash, ointment + non-stick bandage, don't pop blisters, tetanus check, 2–5 day recheck, and infection signs.",
    content: "Your burn is minor and can heal cleanly at home. Wash it gently once a day with mild soap and cool water, pat it dry, and apply a thin layer of plain petroleum jelly or antibiotic ointment before covering it with a clean non-stick bandage. Do not pop intact blisters, and do not put ice or butter on the burn. Take acetaminophen or ibuprofen for soreness, and keep your tetanus shot current. See your doctor in 2 to 5 days for a recheck. Return right away for spreading redness, pus, a bad smell, fever, or uncontrolled pain.",
    contentEs: "Su quemadura es leve y puede sanar limpiamente en casa. Lávela suavemente una vez al día con jabón suave y agua fresca, séquela dando toques suaves y aplique una capa fina de vaselina simple o ungüento antibiótico antes de cubrirla con un vendaje limpio antiadherente. No reviente las ampollas intactas y no ponga hielo ni mantequilla sobre la quemadura. Tome acetaminofén o ibuprofeno para el dolor y mantenga al día su vacuna contra el tétanos. Vea a su médico en 2 a 5 días para una revisión. Regrese de inmediato si nota enrojecimiento que se extiende, pus, mal olor, fiebre o dolor que no logra controlar."
  },

  // ==================== 9. HEAD, CONCUSSION & DIZZINESS ====================
  {
    id: "tension-headache-migraine",
    title: "Tension Headache or Migraine (Improved)",
    titleEs: "Dolor de Cabeza Tensional o Migraña (Mejorado)",
    system: "head-neuro",
    tags: ["headache", "migraine", "tension headache", "rebound", "neuro", "dolor de cabeza", "migraña"],
    summary: "Dark quiet rest, hydration, limit acute meds to 2–3 days/wk to avoid rebound, and CNS red flags.",
    content: "Your evaluation today did not show a dangerous cause for your headache. Rest in a quiet, darkened room, drink plenty of water, eat regular meals, and use a cool or warm cloth on your forehead or neck. You may take acetaminophen, ibuprofen, or naproxen at the start of future headaches, but try not to use them more than 2 or 3 days a week so they do not trigger rebound headaches. Follow up with your regular doctor if headaches happen often. Return right away for a sudden, worst-ever headache, fever, stiff neck, confusion, vision changes, weakness, or trouble speaking.",
    contentEs: "Su evaluación de hoy no mostró una causa peligrosa para su dolor de cabeza. Descanse en una habitación tranquila y oscura, beba abundante agua, coma a sus horas regulares y coloque un paño frío o tibio en la frente o el cuello. Puede tomar acetaminofén, ibuprofeno o naproxeno al inicio de futuros dolores de cabeza, pero trate de no usarlos más de 2 o 3 días a la semana para evitar dolores de cabeza de rebote. Consulte con su médico habitual si los dolores de cabeza ocurren con frecuencia. Regrese de inmediato si aparece un dolor de cabeza súbito e intenso (el peor de su vida), fiebre, rigidez en el cuello, confusión, cambios en la visión, debilidad o dificultad para hablar."
  },
  {
    id: "mild-head-injury-concussion",
    title: "Mild Head Injury / Concussion",
    titleEs: "Lesión Leve en la Cabeza / Conmoción Cerebral",
    system: "head-neuro",
    tags: ["concussion", "head injury", "mtbi", "tbi", "bump on head", "conmoción"],
    summary: "1–2 days quiet cognitive rest, gradual return, no sports/driving until cleared, acetaminophen, and intracranial bleed warnings.",
    content: "Your brain needs quiet rest to heal after a bump to the head. For the first 1 to 2 days, take it easy and cut back on bright screens, loud noises, and heavy reading or schoolwork. Slowly return to light normal activities only when they do not make your symptoms worse. Do not play contact sports or drive until your doctor clears you. You may take acetaminophen for headache; avoid alcohol, sleeping pills, and ibuprofen for the first 24 hours unless approved. Return right away for a worsening headache, repeated vomiting, confusion, trouble waking up, seizures, slurred speech, unequal pupils, or weakness.",
    contentEs: "Su cerebro necesita descanso tranquilo para recuperarse después de un golpe en la cabeza. Durante los primeros 1 a 2 días, tómelo con calma y reduzca las pantallas brillantes, los ruidos fuertes y la lectura intensa o tareas escolares. Retome poco a poco las actividades normales ligeras solo cuando no empeoren sus síntomas. No practique deportes de contacto ni conduzca hasta que su médico se lo autorice. Puede tomar acetaminofén para el dolor de cabeza; evite el alcohol, las pastillas para dormir y el ibuprofeno durante las primeras 24 horas a menos que el médico lo apruebe. Regrese de inmediato si el dolor de cabeza empeora, presenta vómitos repetidos, confusión, dificultad para despertar, convulsiones, habla arrastrada, pupilas desiguales o debilidad."
  },
  {
    id: "positional-vertigo-bppv",
    title: "Positional Vertigo (BPPV)",
    titleEs: "Vértigo Posicional (VPPB)",
    system: "head-neuro",
    tags: ["vertigo", "bppv", "dizziness", "spinning", "meclizine", "epley", "vértigo", "mareo"],
    summary: "Fall precautions, repositioning exercises, short-term meclizine (1–3 days), 1 wk follow-up, and stroke red flags.",
    content: "Your spinning dizziness happens when tiny crystals shift inside your inner ear. Sit on the edge of the bed for 30 seconds before standing up, avoid sudden head turns, and clear rugs or cords from walkways so you do not fall. Follow the gentle head-turning exercises your doctor showed you to help settle the crystals. Only use dizziness medicine like meclizine for 1 to 3 days if needed, since using it too long slows recovery. Follow up with your doctor or physical therapist in 1 week. Return right away for double vision, slurred speech, weakness, numbness, severe headache, hearing loss, or trouble walking straight.",
    contentEs: "Su mareo con sensación de giro ocurre cuando pequeños cristales se desplazan dentro del oído interno. Siéntese en el borde de la cama durante 30 segundos antes de ponerse de pie, evite girar la cabeza bruscamente y retire alfombras o cables del paso para evitar caídas. Siga los ejercicios suaves de giro de cabeza que le mostró su médico para ayudar a acomodar los cristales. Use medicamentos para el mareo como la meclizina solo durante 1 a 3 días si es necesario, ya que usarlos demasiado tiempo retrasa la recuperación. Consulte con su médico o fisioterapeuta en 1 semana. Regrese de inmediato si presenta visión doble, habla arrastrada, debilidad, entumecimiento, dolor de cabeza intenso, pérdida de audición o dificultad para caminar derecho."
  },

  // ==================== 10. PEDIATRICS ====================
  {
    id: "peds-fever-over-3-months",
    title: "Fever in a Child (Older Than 3 Months)",
    titleEs: "Fiebre en un Niño (Mayor de 3 Meses)",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "child", "fever", "acetaminophen", "ibuprofen", "no aspirin", "fiebre", "niño"],
    summary: "Light clothing, fluids, weight-based acetaminophen/ibuprofen (>6 mos, never aspirin), treat comfort, and return warnings.",
    content: "A fever is your child's body fighting off a common infection, usually a virus. Dress your child in light clothing, offer plenty of fluids, and let them rest. You can give acetaminophen or ibuprofen (if over 6 months old) dosed by your child's weight to keep them comfortable—never give aspirin to children or teenagers. Treat how your child is acting rather than just the number on the thermometer. Return to the emergency department right away if your child is hard to wake up, has trouble breathing, is not making wet diapers or peeing, has a stiff neck, develops a purple rash, or has a fever lasting more than 3 to 5 days.",
    contentEs: "La fiebre es la forma en que el cuerpo de su hijo combate una infección común, generalmente un virus. Vista a su hijo con ropa ligera, ofrézcale abundantes líquidos y déjelo descansar. Puede darle acetaminofén o ibuprofeno (si es mayor de 6 meses) en dosis según el peso de su hijo para mantenerlo cómodo; nunca dé aspirina a niños ni adolescentes. Guíese por cómo se comporta su hijo más que solo por el número en el termómetro. Regrese de inmediato a la sala de emergencias si a su hijo le cuesta despertarse, tiene dificultad para respirar, no moja pañales ni orina, tiene rigidez en el cuello, le sale un sarpullido morado o tiene fiebre que dura más de 3 a 5 días."
  },
  {
    id: "peds-bronchiolitis-rsv",
    title: "Bronchiolitis / RSV",
    titleEs: "Bronquiolitis / VRS (Virus Respiratorio Sincitial)",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "bronchiolitis", "rsv", "infant", "suctioning", "saline", "bronquiolitis"],
    summary: "Viral lower airway swelling peaking days 3–5; nasal saline + suction, smaller frequent feeds, and respiratory distress red flags.",
    content: "Your child has bronchiolitis, a viral chest cold that makes small airways swollen and mucus-filled. It usually gets worse around days 3 to 5 before slowly improving over 1 to 2 weeks. Use saline nose drops and gentle suctioning before feeds and sleep to help your child breathe easier, offer smaller and more frequent feeds to prevent dehydration, and run a cool-mist humidifier in their room. Antibiotics do not help this virus. Return right away if your child is breathing very fast, pulling in the skin between their ribs or under their neck, flaring their nostrils, refusing to drink, making far fewer wet diapers, or showing bluish lips.",
    contentEs: "Su hijo tiene bronquiolitis, un resfriado viral del pecho que inflama las vías respiratorias pequeñas y las llena de mucosidad. Por lo general empeora alrededor de los días 3 a 5 antes de mejorar poco a poco durante 1 a 2 semanas. Use gotas nasales de solución salina y aspiración suave antes de las tomas y de dormir para ayudarle a respirar mejor, ofrezca comidas más pequeñas y frecuentes para evitar la deshidratación y use un humidificador de vapor frío en su habitación. Los antibióticos no ayudan contra este virus. Regrese de inmediato si su hijo respira muy rápido, hunde la piel entre las costillas o debajo del cuello, ensancha las fosas nasales al respirar, se niega a beber, moja muchos menos pañales o tiene los labios azulados."
  },
  {
    id: "peds-hand-foot-mouth",
    title: "Hand, Foot, and Mouth Disease",
    titleEs: "Enfermedad de Mano, Pie y Boca",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "hfmd", "hand foot mouth", "coxsackie", "mouth sores", "popsicles", "mano pie boca"],
    summary: "7–10 day viral course; cold soft foods/popsicles, weight-based pain relief, hygiene, and dehydration/meningitis signs.",
    content: "This common viral illness causes painful mouth sores and small spots or blisters on the hands, feet, and sometimes the diaper area. It usually clears up on its own in 7 to 10 days. Offer cool, soft foods and plenty of cold drinks or popsicles, and avoid salty, spicy, or acidic foods that sting the sores. Use weight-based acetaminophen or ibuprofen for discomfort, and wash hands often since it spreads easily. Return right away if your child refuses to drink, has fewer than 3 wet diapers in 24 hours, drools constantly, seems unusually sleepy, or develops a stiff neck.",
    contentEs: "Esta enfermedad viral común causa llagas dolorosas en la boca y pequeños granitos o ampollas en las manos, los pies y a veces en el área del pañal. Por lo general desaparece por sí sola en 7 a 10 días. Ofrézcale alimentos fríos y blandos y abundantes bebidas frías o paletas heladas, y evite alimentos salados, picantes o ácidos que hagan arder las llagas. Use acetaminofén o ibuprofeno según el peso para el malestar y lávese las manos con frecuencia ya que se contagia fácilmente. Regrese de inmediato si su hijo se niega a beber, moja menos de 3 pañales en 24 horas, babea constantemente, parece inusualmente somnoliento o desarrolla rigidez en el cuello."
  },
  {
    id: "peds-nursemaids-elbow",
    title: "Nursemaid's Elbow (Pulled Elbow)",
    titleEs: "Codo de Niñera (Subluxación de la Cabeza del Radio)",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "nursemaids elbow", "pulled elbow", "radial head subluxation", "arm", "codo"],
    summary: "Reduced ligament slip; rapid return of arm use, lift under arms (not wrists/hands), and persistent refusal/swelling warnings.",
    content: "A nursemaid's elbow happens when a tiny ligament slips out of place at the elbow, usually from a gentle tug on the arm. The doctor put it back into place today, and most children start using the arm normally again within minutes to an hour. To help prevent it from happening again, avoid lifting or swinging your child by the hands or wrists—always lift them gently under the arms. No sling or splint is usually needed. Return right away or follow up with your pediatrician if your child still refuses to use the arm after a few hours, or if you notice swelling, bruising, or pain in the shoulder or wrist.",
    contentEs: "El codo de niñera ocurre cuando un pequeño ligamento se desliza fuera de su lugar en el codo, generalmente tras un tirón suave del brazo. El médico lo colocó de nuevo en su lugar hoy, y la mayoría de los niños vuelven a usar el brazo normalmente en cuestión de minutos a una hora. Para ayudar a evitar que vuelva a ocurrir, no levante ni balancee a su hijo tomándolo de las manos o muñecas; levántelo siempre con suavidad por debajo de las axilas. Normalmente no se necesita cabestrillo ni férula. Regrese de inmediato o consulte con su pediatra si su hijo sigue negándose a usar el brazo después de unas horas, o si nota hinchazón, moretones o dolor en el hombro o la muñeca."
  },
  {
    id: "peds-simple-febrile-seizure",
    title: "Simple Febrile Seizure",
    titleEs: "Convulsión Febril Simple",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "febrile seizure", "seizure", "fever", "convulsión febril"],
    summary: "Benign reassurance, safe side-positioning and timing if it recurs, 1–2 day peds follow-up, and 911 (>5 min/repeat) criteria.",
    content: "Seeing your child have a seizure from a fever is very frightening, but simple febrile seizures are harmless and do not cause brain damage or epilepsy. If it ever happens again, gently lay your child on their side on a safe flat surface, keep anything out of their mouth, and time how long it lasts. Fever medicines keep your child comfortable, though they do not prevent another seizure. Follow up with your pediatrician within 1 to 2 days. Call 911 right away if a seizure lasts longer than 5 minutes, if your child has trouble breathing afterward, or if they have a second seizure within 24 hours.",
    contentEs: "Ver a su hijo tener una convulsión por fiebre asusta mucho, pero las convulsiones febriles simples son inofensivas y no causan daño cerebral ni epilepsia. Si alguna vez vuelve a ocurrir, acueste suavemente a su hijo de lado sobre una superficie plana y segura, no le ponga nada en la boca y mida cuánto tiempo dura. Los medicamentos para la fiebre mantienen cómodo a su hijo, aunque no previenen otra convulsión. Haga seguimiento con su pediatra dentro de 1 a 2 días. Llame al 911 de inmediato si una convulsión dura más de 5 minutos, si su hijo tiene dificultad para respirar después o si tiene una segunda convulsión dentro de las 24 horas."
  },
  {
    id: "peds-swallowed-foreign-object",
    title: "Swallowed Foreign Object (Coin or Small Toy)",
    titleEs: "Objeto Extraño Tragado (Moneda o Juguete Pequeño)",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "foreign body", "coin", "swallowed", "toy", "button battery", "objeto tragado"],
    summary: "Normal diet, expected passage in days to 1 wk, battery/magnet safety, 1–2 wk peds check, and obstruction red flags.",
    content: "Your child swallowed a small object that is expected to pass safely through the stomach and intestines over the next few days to a week. No special diet or laxatives are needed—let your child eat normally, and check their stools if your doctor asked you to confirm it passed. Button batteries and magnets are true emergencies, so be extra careful to keep them locked away. Follow up with your pediatrician if your child has not passed the object in 1 to 2 weeks. Return right away for drooling, trouble swallowing, chest or belly pain, vomiting, bloody stools, or a fever.",
    contentEs: "Su hijo tragó un objeto pequeño que se espera que pase de forma segura por el estómago y los intestinos durante los próximos días a una semana. No se necesita ninguna dieta especial ni laxantes: deje que su hijo coma normalmente y revise sus heces si el médico le pidió confirmar que salió. Las pilas de botón y los imanes son verdaderas emergencias, así que tenga especial cuidado de mantenerlos guardados bajo llave. Consulte con su pediatra si su hijo no ha expulsado el objeto en 1 a 2 semanas. Regrese de inmediato si presenta babeo, dificultad para tragar, dolor en el pecho o el abdomen, vómitos, heces con sangre o fiebre."
  },
  {
    id: "peds-roseola-viral-rash",
    title: "Roseola / Viral Rash",
    titleEs: "Roséola / Sarpullido Viral",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "roseola", "viral exanthem", "viral rash", "fever breaks", "sarpullido"],
    summary: "Harmless post-fever viral rash fading in days; light cotton clothing, hydration, comfort meds, and petechiae/meningitis red flags.",
    content: "Your child appears to have a harmless viral rash, often showing up right as a fever breaks. Most viral rashes do not itch or hurt and fade on their own over a few days without needing any medicine. Dress your child in loose cotton clothing, keep them cool, and offer plenty of fluids. Give weight-based acetaminophen or ibuprofen if they seem fussy or uncomfortable. Return to the emergency department right away if the rash looks like tiny flat purple or dark red bruises that do not fade when you press on them, or if your child has a fever with a stiff neck, severe headache, or trouble breathing.",
    contentEs: "Su hijo parece tener un sarpullido viral inofensivo, que suele aparecer justo cuando baja la fiebre. La mayoría de los sarpullidos virales no pican ni duelen y desaparecen por sí solos en pocos días sin necesidad de medicamentos. Vista a su hijo con ropa holgada de algodón, manténgalo fresco y ofrézcale abundantes líquidos. Dele acetaminofén o ibuprofeno según su peso si parece irritable o incómodo. Regrese de inmediato a la sala de emergencias si el sarpullido parece pequeños moretones planos morados o rojo oscuro que no se aclaran al presionarlos, o si su hijo tiene fiebre con rigidez en el cuello, dolor de cabeza intenso o dificultad para respirar."
  },
  {
    id: "peds-diaper-rash",
    title: "Diaper Rash",
    titleEs: "Rozadura o Dermatitis del Pañal",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "diaper rash", "zinc oxide", "yeast", "skin", "pañal"],
    summary: "Frequent changes, warm water cleansing, air time, thick zinc oxide paste, yeast cream first if prescribed, and infection signs.",
    content: "Diaper rash is irritated skin caused by moisture and friction. Change diapers often, gently clean the skin with plain warm water and a soft cloth (avoid scented wipes while it is raw), and let your child have some diaper-free air time each day. Apply a thick layer of zinc oxide diaper paste at every change—like frosting on a cake—to shield the skin. If a yeast cream was prescribed, apply it first under the barrier paste. Follow up with your pediatrician if it is not improving in 3 days. Return right away for fever, spreading bright redness, pus-filled blisters, or worsening pain.",
    contentEs: "La dermatitis del pañal es irritación de la piel causada por la humedad y el roce. Cambie los pañales con frecuencia, limpie suavemente la piel con agua tibia y un paño suave (evite toallitas perfumadas mientras esté irritada) y deje a su hijo un rato al día sin pañal para que la piel se ventile. Aplique una capa gruesa de pasta con óxido de zinc en cada cambio —como betún sobre un pastel— para proteger la piel. Si le recetaron crema para hongos, aplíquela primero debajo de la pasta protectora. Consulte con su pediatra si no mejora en 3 días. Regrese de inmediato si presenta fiebre, enrojecimiento intenso que se extiende, ampollas con pus o dolor que empeora."
  },
  {
    id: "peds-constipation",
    title: "Pediatric Constipation",
    titleEs: "Estreñimiento Pediátrico",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "constipation", "stool", "miralax", "polyethylene glycol", "estreñimiento"],
    summary: "Water, fruits (pears/prunes/berries), post-meal toilet sits with foot stool, daily PEG if advised, and obstruction red flags.",
    content: "Children often hold their stool when they have had a painful bowel movement, which makes the problem worse. Help your child drink more water every day, eat extra fruits and vegetables (like pears, prunes, or berries), and sit on the toilet for 5 minutes after meals with their feet supported on a stool. If a daily stool softener such as polyethylene glycol was recommended, mix it into a favorite drink exactly as directed. Follow up with your pediatrician to keep a steady routine going. Return right away for severe belly pain, repeated vomiting, bloody stools, fever, or a very swollen belly.",
    contentEs: "Los niños suelen aguantarse las ganas de evacuar cuando han tenido una evacuación dolorosa, lo cual empeora el problema. Ayude a su hijo a beber más agua cada día, comer más frutas y verduras (como peras, ciruelas pasas o frutos rojos) y sentarse en el inodoro durante 5 minutos después de las comidas con los pies apoyados en un banquito. Si le recomendaron un ablandador de heces diario como el polietilenglicol, mézclelo en una bebida favorita exactamente como se indicó. Haga seguimiento con su pediatra para mantener una rutina constante. Regrese de inmediato si presenta dolor abdominal intenso, vómitos repetidos, heces con sangre, fiebre o el abdomen muy hinchado."
  },
  {
    id: "peds-dehydration-oral-fluids",
    title: "Pediatric Dehydration (After Oral Fluids)",
    titleEs: "Deshidratación Pediátrica (Después de Líquidos Orales)",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "dehydration", "pedialyte", "oral rehydration", "wet diapers", "deshidratación"],
    summary: "1–2 tsp every 5 min oral rehydration, advance to bland diet, track ≥3–4 wet diapers/24 hr, and severe dehydration warnings.",
    content: "Your child is mildly dehydrated but drank well enough today to recover at home. Give small, frequent sips of an oral rehydration drink (like Pedialyte), water, or diluted juice—even 1 to 2 teaspoons every 5 minutes helps if they have an upset stomach. Once they are keeping liquids down, offer their normal diet of bland, easy foods. Keep track of their bathroom trips: young children should make at least 3 to 4 wet diapers in 24 hours. Return right away if your child refuses to drink, cries without tears, has a dry sticky mouth, seems very sleepy, or cannot keep fluids down.",
    contentEs: "Su hijo está levemente deshidratado, pero bebió lo suficientemente bien hoy para recuperarse en casa. Dele sorbos pequeños y frecuentes de una bebida de rehidratación oral (como Pedialyte), agua o jugo diluido; incluso 1 a 2 cucharaditas cada 5 minutos ayudan si tiene malestar estomacal. Una vez que retenga los líquidos, ofrézcale su dieta habitual con alimentos suaves y fáciles de digerir. Lleve la cuenta de sus idas al baño: los niños pequeños deben mojar al menos de 3 a 4 pañales en 24 horas. Regrese de inmediato si su hijo se niega a beber, llora sin lágrimas, tiene la boca seca y pegajosa, parece muy somnoliento o no puede retener líquidos."
  },
  {
    id: "peds-scarlet-fever",
    title: "Scarlet Fever (Strep Rash)",
    titleEs: "Escarlatina (Sarpullido por Estreptococo)",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "scarlet fever", "strep", "sandpaper rash", "antibiotics", "escarlatina"],
    summary: "Complete antibiotics, home 12–24 hrs fever-free on meds, replace toothbrush, soft cool foods, and airway red flags.",
    content: "Scarlet fever is a strep throat infection that comes with a fine, sandpaper-like pink rash. Your child needs to finish the entire course of prescribed antibiotics so the infection clears completely. Keep your child home from school or daycare until they have been fever-free and on antibiotics for at least 12 to 24 hours, and replace their toothbrush after the first day of medicine. Soft foods, cool drinks, and weight-based acetaminophen or ibuprofen can ease throat pain. Return right away for trouble swallowing or breathing, drooling, a muffled voice, or swelling on one side of the neck.",
    contentEs: "La escarlatina es una infección de garganta por estreptococo acompañada de un sarpullido rosado fino, parecido al papel de lija. Su hijo debe terminar todo el tratamiento de antibióticos recetados para que la infección desaparezca por completo. Mantenga a su hijo en casa sin ir a la escuela ni a la guardería hasta llevar al menos 12 a 24 horas sin fiebre y tomando el antibiótico, y cambie su cepillo de dientes después del primer día de medicamento. Los alimentos blandos, las bebidas frías y el acetaminofén o ibuprofeno según su peso pueden aliviar el dolor de garganta. Regrese de inmediato si tiene dificultad para tragar o respirar, babeo, voz apagada o hinchazón en un lado del cuello."
  },
  {
    id: "peds-minor-head-bump",
    title: "Minor Head Bump (Child, Low Risk)",
    titleEs: "Golpe Leve en la Cabeza (Niño, Bajo Riesgo)",
    system: "pediatrics",
    tags: ["pediatrics", "peds", "head bump", "head injury", "pecarn", "concussion", "golpe en la cabeza"],
    summary: "PECARN low-risk head bump; quiet rest, hold rough play until cleared, normal sleep with check-ins, and bleed red flags.",
    content: "Your child's head bump looks mild, and no serious injury was seen today. Let your child rest quietly, keep them away from rough play or sports until cleared by their pediatrician, and offer acetaminophen if they have a mild headache. It is fine for your child to sleep normally, though your doctor may ask you to peek in once or twice during the first night to make sure they are breathing calmly and wake up normally if gently nudged. Return right away for repeated vomiting, extreme sleepiness, confusion, unequal pupils, a worsening headache, slurred speech, or trouble walking.",
    contentEs: "El golpe en la cabeza de su hijo parece leve y hoy no se observó ninguna lesión grave. Deje que su hijo descanse tranquilamente, manténgalo alejado de juegos bruscos o deportes hasta que su pediatra lo autorice y ofrézcale acetaminofén si tiene un dolor de cabeza leve. Está bien que su hijo duerma normalmente, aunque su médico podría pedirle que se asome una o dos veces durante la primera noche para asegurarse de que respira con calma y se despierta normalmente si lo toca suavemente. Regrese de inmediato si presenta vómitos repetidos, somnolencia extrema, confusión, pupilas de distinto tamaño, un dolor de cabeza que empeora, dificultad para hablar o problemas para caminar."
  }
);

window.ED_REFERENCES = [
  "American College of Emergency Physicians (ACEP). Discharge planning and plain-language smart phrase guidance.",
  "Agency for Healthcare Research and Quality (AHRQ). IDEAL Discharge Planning Overview, Process, and Checklist.",
  "Centers for Disease Control and Prevention (CDC). Outpatient Antibiotic Prescribing Recommendations (URI, Bronchitis, Rhinosinusitis).",
  "Metlay JP, Waterer GW, Long AC, et al. ATS/IDSA Guideline: Community-Acquired Pneumonia. Am J Respir Crit Care Med. 2019;200(7):e45–e67.",
  "Global Initiative for Asthma (GINA). Global Strategy for Asthma Management and Prevention.",
  "Lieberthal AS, Carroll AE, Chonmaitree T, et al. AAP Guideline: Acute Otitis Media. Pediatrics. 2013;131(3):e964–e999.",
  "Rosenfeld RM, Schwartz SR, Cannon CR, et al. AAO-HNS Guideline: Acute Otitis Externa. Otolaryngol Head Neck Surg. 2014;150(1 Suppl):S1–S24.",
  "Shulman ST, Bisno AL, Clegg HW, et al. IDSA Guideline: Group A Streptococcal Pharyngitis. Clin Infect Dis. 2012;55(10):e86–e102.",
  "Tunkel DE, Anne S, Payne SC, et al. AAO-HNS Guideline: Nosebleed (Epistaxis). Otolaryngol Head Neck Surg. 2020;162(1 Suppl):S1–S38.",
  "American Academy of Ophthalmology (AAO). Preferred Practice Pattern: Conjunctivitis.",
  "Peery AF, Shaukat A, Strate LL. AGA Clinical Practice Update on Colonic Diverticulitis. Gastroenterology. 2021;160(3):906–911.",
  "Gupta K, Hooton TM, Naber KG, et al. IDSA/ESCMID Guideline: Acute Uncomplicated Cystitis and Pyelonephritis. Clin Infect Dis. 2011;52(5):e103–e120.",
  "Assimos D, Krambeck A, Miller NL, et al. AUA/Endourological Society Guideline: Surgical Management of Stones. J Urol. 2016;196(4):1153–1160.",
  "Centers for Disease Control and Prevention (CDC). Sexually Transmitted Infections Treatment Guidelines, 2021.",
  "Qaseem A, Wilt TJ, McLean RM, Forciea MA. ACP Guideline: Acute, Subacute, and Chronic Low Back Pain. Ann Intern Med. 2017;166(7):514–530.",
  "FitzGerald JD, Dalbeth N, Mikuls T, et al. 2020 ACR Guideline for the Management of Gout. Arthritis Care Res. 2020;72(6):744–760.",
  "Forsch RT, Little SH, Williams C. Laceration Repair: A Practical Approach (Suture Removal Timelines). Am Fam Physician. 2017;95(10):628–636.",
  "Centers for Disease Control and Prevention (CDC). Pink Book: Tetanus Wound Management.",
  "Stevens DL, Bisno AL, Chambers HF, et al. IDSA Guideline: Skin and Soft Tissue Infections. Clin Infect Dis. 2014;59(2):e10–e52.",
  "American Burn Association (ABA). Outpatient Burn Care Guidelines.",
  "Centers for Disease Control and Prevention (CDC). HEADS UP / Mild Traumatic Brain Injury (mTBI) Guideline.",
  "Bhattacharyya N, Gubbels SP, Schwartz SR, et al. AAO-HNS Guideline: Benign Paroxysmal Positional Vertigo. Otolaryngol Head Neck Surg. 2017;156(3 Suppl):S1–S47.",
  "Ralston SL, Lieberthal AS, Meissner HC, et al. AAP Clinical Practice Guideline: Bronchiolitis. Pediatrics. 2014;134(5):e1474–e1502.",
  "Subcommittee on Febrile Seizures; American Academy of Pediatrics. Febrile Seizures: Guideline for the Neurodiagnostic Evaluation of the Child With a Simple Febrile Seizure. Pediatrics. 2011;127(2):389–394.",
  "Sullivan JE, Farrar HC; Section on Clinical Pharmacology and Therapeutics. Fever and Antipyretic Use in Children. Pediatrics. 2011;127(3):580–587.",
  "Kramer RE, Lerner DG, Lin T, et al. NASPGHAN Clinical Report: Management of Ingested Foreign Bodies in Children. J Pediatr Gastroenterol Nutr. 2015;60(4):562–574.",
  "Kuppermann N, Holmes JF, Dayan PS, et al. Identification of children at very low risk of clinically-important brain injuries after head trauma (PECARN). Lancet. 2009;374(9696):1160–1170."
];
