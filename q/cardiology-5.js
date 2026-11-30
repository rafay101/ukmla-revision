addBatch("Cardiology", [
{
  topic:"Posterior myocardial infarction: ECG",
  stem:"A 59-year-old man has 1 hour of central crushing chest pain and sweating. His ECG shows horizontal ST depression in V1-V3 with tall, broad R waves and upright T waves in V1-V2. There is no ST elevation in the standard 12 leads.",
  lead:"What is the most likely diagnosis and next step?",
  options:[
    "Anterior NSTEMI; treat as NSTEMI with angiography within 72 hours",
    "Posterior STEMI; record posterior leads (V7-V9) and activate the primary PCI pathway",
    "Pericarditis; NSAIDs",
    "Digoxin effect; no action",
    "Right bundle branch block; outpatient follow-up"
  ],
  answer:1,
  explain:[
    "Posterior myocardial infarction (usually from the circumflex or right coronary artery) doesn't produce ST elevation in the standard 12 leads, because no lead faces the posterior wall.",
    "Reciprocal changes in V1-V3 are horizontal ST depression, tall broad R waves (R/S ratio above 1 in V2) and upright T waves (the 'mirror image' of posterior ST elevation and Q waves).",
    "Posterior leads V7-V9 (placed on the back, under the left scapula) show ST elevation of 0.5 mm or more, confirming a posterior STEMI.",
    "Treat as STEMI: activate the primary PCI pathway (reperfusion within 120 minutes of when fibrinolysis could have been given).",
    "Posterior MI often accompanies inferior or lateral STEMI."
  ],
  why:[
    "Isolated ST depression in V1-V3 with tall R waves should prompt consideration of posterior STEMI rather than NSTEMI.",
    "",
    "Pericarditis causes widespread saddle-shaped ST elevation.",
    "The digoxin effect causes downsloping ('reverse tick') ST depression, not a posterior MI pattern with chest pain.",
    "RBBB has a broad QRS with an RSR' pattern, and the clinical picture is ischaemic."
  ],
  key:"ST depression in V1-V3 with tall R waves in a patient with chest pain suggests a posterior STEMI. Do posterior leads (V7-V9) and treat as STEMI with primary PCI.",
  ref:"ESC acute coronary syndrome guidelines (2023); NICE NG185"
},
{
  topic:"Wellens' syndrome",
  stem:"A 52-year-old man had an episode of central chest pain yesterday that lasted 20 minutes and has now resolved. He is pain-free. His ECG now shows deep, symmetrical T-wave inversion in V2-V3 without Q waves or significant ST elevation. Troponin is mildly raised.",
  lead:"What does this ECG pattern most likely indicate?",
  options:[
    "Benign early repolarisation",
    "Left ventricular hypertrophy with strain",
    "Hypokalaemia",
    "Critical proximal left anterior descending artery stenosis (Wellens' syndrome), needing urgent angiography",
    "Pulmonary embolism with right heart strain only"
  ],
  answer:3,
  explain:[
    "Wellens' syndrome: deeply inverted or biphasic T waves in V2-V3 (sometimes extending to V1-V6) in a patient who is pain-free after an episode of chest pain. It indicates critical proximal LAD stenosis.",
    "Type A: biphasic T waves (about 25%). Type B: deep symmetrical T-wave inversion (about 75%).",
    "These patients are at high risk of extensive anterior MI within days to weeks. Treat as NSTE-ACS and arrange urgent coronary angiography with revascularisation.",
    "Avoid exercise stress testing, which may precipitate infarction.",
    "Other important ECG patterns: de Winter T waves (upsloping ST depression with tall T waves in precordial leads, an acute LAD occlusion and a STEMI equivalent), and posterior MI."
  ],
  why:[
    "Early repolarisation causes ST elevation with J-point notching, not deep T inversion.",
    "LVH strain causes lateral ST depression and T inversion with high voltages.",
    "Hypokalaemia causes flattened T waves and U waves.",
    "",
    "PE can cause anterior T inversion, but this history and troponin suggest LAD disease."
  ],
  key:"Pain-free after chest pain, with deep or biphasic T waves in V2-V3, means Wellens' syndrome (critical proximal LAD stenosis). Urgent angiography, and no stress testing.",
  ref:"ESC ACS guidelines (2023)"
},
{
  topic:"New left bundle branch block with chest pain",
  stem:"A 68-year-old woman has 45 minutes of typical ischaemic chest pain, sweating and nausea. Her ECG shows a left bundle branch block, and a previous ECG 6 months ago was normal. BP is 110/70 mmHg.",
  lead:"What is the most appropriate management?",
  options:[
    "Discharge, as LBBB makes the ECG uninterpretable",
    "Wait for a 12-hour troponin before deciding",
    "Outpatient echocardiogram",
    "Exercise stress test",
    "Treat as a STEMI equivalent: activate the primary PCI pathway"
  ],
  answer:4,
  explain:[
    "Left bundle branch block makes ST-segment interpretation difficult. In a patient with ongoing ischaemic symptoms, new or presumed new LBBB may represent an acute coronary occlusion.",
    "ESC 2023: patients with LBBB (or RBBB, or a paced rhythm) and symptoms suggesting ongoing myocardial ischaemia should be managed as STEMI (immediate reperfusion strategy), regardless of whether the LBBB is new.",
    "The Sgarbossa criteria (concordant ST elevation of 1 mm or more, concordant ST depression of 1 mm or more in V1-V3, or excessively discordant ST elevation) increase the specificity for acute MI in LBBB.",
    "Don't delay reperfusion for troponin results in suspected STEMI.",
    "Give antiplatelet therapy per the primary PCI protocol, plus analgesia and oxygen only if hypoxic."
  ],
  why:[
    "Ischaemic symptoms with LBBB need urgent treatment.",
    "Delay for troponin is inappropriate in a STEMI-equivalent.",
    "An outpatient echo is inappropriate for acute chest pain.",
    "Stress testing is contraindicated in acute ACS.",
    ""
  ],
  key:"Ongoing ischaemic chest pain with LBBB (new or not): treat as a STEMI equivalent and activate primary PCI. Sgarbossa criteria help.",
  ref:"ESC acute coronary syndrome guidelines (2023)"
},
{
  topic:"Inferior STEMI: culprit artery",
  stem:"A 63-year-old man has chest pain. His ECG shows ST elevation in leads II, III and aVF, with reciprocal ST depression in I and aVL. ST elevation is greater in lead III than in lead II. He has sinus bradycardia at 48/min.",
  lead:"Which coronary artery is most likely occluded?",
  options:[
    "Right coronary artery",
    "Left anterior descending artery",
    "Left main stem",
    "First diagonal branch",
    "Left circumflex artery (most likely)"
  ],
  answer:0,
  explain:[
    "ECG territories. Inferior (II, III, aVF): usually the right coronary artery (about 80%), otherwise the circumflex. Anterior (V1-V4): LAD. Anteroseptal (V1-V2): LAD (septal branches). Lateral (I, aVL, V5-V6): circumflex or diagonal. Posterior (ST depression in V1-V3, elevation in V7-V9): circumflex or RCA.",
    "RCA occlusion is favoured by ST elevation greater in III than in II, ST depression in I and aVL, and ST elevation in V4R (right ventricular involvement).",
    "The RCA supplies the SA node (in about 60%) and AV node (about 90%), so inferior MI is associated with sinus bradycardia and heart block (often transient, responding to atropine).",
    "Right ventricular infarction: hypotension with clear lung fields and raised JVP. Avoid nitrates and diuretics, and give IV fluids.",
    "Management: primary PCI."
  ],
  why:[
    "",
    "The LAD causes anterior ST elevation (V1-V4).",
    "Left main occlusion causes widespread ST depression with ST elevation in aVR, or cardiogenic shock.",
    "The diagonal causes lateral changes.",
    "The circumflex can cause inferior MI, but greater elevation in III than II with bradycardia favours the RCA."
  ],
  key:"Inferior STEMI (II, III, aVF) is usually the RCA (more so if III is higher than II), with bradycardia or AV block. Check V4R for RV infarction, and avoid nitrates if RV is involved.",
  ref:"ESC ACS guidelines; standard ECG interpretation"
},
{
  topic:"Lateral STEMI: culprit artery",
  stem:"A 57-year-old woman has 2 hours of chest pain. Her ECG shows ST elevation in leads I, aVL, V5 and V6, with reciprocal ST depression in III and aVF.",
  lead:"Which territory and artery are most likely involved?",
  options:[
    "Inferior; right coronary artery",
    "Anteroseptal; septal branches of the LAD",
    "Lateral; left circumflex (or diagonal branch of the LAD)",
    "Posterior; posterior descending artery",
    "Right ventricle; right marginal branch"
  ],
  answer:2,
  explain:[
    "Lateral leads: I, aVL (high lateral) and V5-V6 (low lateral). Lateral STEMI is usually caused by occlusion of the left circumflex artery or a diagonal branch of the LAD.",
    "Reciprocal ST depression in the inferior leads (III, aVF) supports a true lateral STEMI.",
    "High lateral STEMI (I and aVL only) can be subtle, and is easily missed. Look carefully for reciprocal inferior depression.",
    "Anterolateral STEMI (V1-V6, I, aVL) suggests a proximal LAD occlusion.",
    "Management: primary PCI within the target times."
  ],
  why:[
    "Inferior STEMI involves II, III and aVF.",
    "Anteroseptal STEMI involves V1-V2.",
    "",
    "Posterior STEMI shows ST depression in V1-V3.",
    "RV infarction is seen in V4R."
  ],
  key:"Lateral STEMI (I, aVL, V5-V6 with reciprocal inferior depression): circumflex or diagonal. Anterior is LAD, inferior usually RCA, and posterior means ST depression in V1-V3.",
  ref:"Standard ECG interpretation; ESC ACS guidelines"
},
{
  topic:"Hypothermia: ECG changes",
  stem:"An 84-year-old woman is found on her kitchen floor after a night on the floor in winter. Core temperature is 30.5°C. She is drowsy. ECG shows sinus bradycardia at 40/min, a prolonged QT interval and a positive deflection at the junction of the QRS and ST segment in the lateral leads.",
  lead:"What is the ECG finding at the J point called?",
  options:[
    "Delta wave",
    "Epsilon wave",
    "Osborn (J) wave",
    "U wave",
    "Brugada sign"
  ],
  answer:2,
  explain:[
    "Osborn (J) waves are positive deflections at the J point (the junction of the QRS and ST segment), most prominent in the lateral and inferior leads. They are characteristic of hypothermia (usually below 32°C), and their size increases with lower temperature.",
    "Other ECG features of hypothermia: sinus bradycardia, prolonged PR, QRS and QT intervals, shivering artefact, and arrhythmias (AF is common, and VF below about 28°C).",
    "Management: ABCDE, gentle handling (rough movement can trigger VF), passive and active rewarming, and warmed IV fluids. Severe hypothermia with cardiac arrest needs extracorporeal rewarming. Defibrillation may be ineffective below 30°C (limit to 3 shocks until warmed, per RCUK).",
    "'Nobody is dead until warm and dead.'",
    "Other: a delta wave is WPW, an epsilon wave is ARVC, U waves are hypokalaemia, and a coved ST in V1-V2 is Brugada."
  ],
  why:[
    "Delta waves are the slurred QRS upstroke in WPW.",
    "Epsilon waves are seen in arrhythmogenic right ventricular cardiomyopathy.",
    "",
    "U waves follow the T wave (hypokalaemia).",
    "The Brugada sign is coved ST elevation in V1-V2."
  ],
  key:"Hypothermia ECG: Osborn (J) waves, bradycardia, prolonged intervals and AF. Handle gently (risk of VF), and rewarm. 'Not dead until warm and dead.'",
  ref:"Resuscitation Council UK ALS: special circumstances (hypothermia)"
},
{
  topic:"Calcium and the QT interval",
  stem:"A 70-year-old woman with metastatic breast cancer is confused and constipated. Adjusted calcium is 3.4 mmol/L.",
  lead:"Which ECG change is most associated with her electrolyte disturbance?",
  options:[
    "Prolonged QT interval",
    "Tall peaked T waves",
    "Prominent U waves",
    "Delta waves",
    "Shortened QT interval"
  ],
  answer:4,
  explain:[
    "Hypercalcaemia shortens the QT interval (mainly the ST segment). In severe cases it can cause Osborn-like J waves, bradyarrhythmias and AV block.",
    "Hypocalcaemia prolongs the QT interval (lengthening the ST segment) and can lead to torsades de pointes.",
    "Hyperkalaemia: tall tented T waves, flattened P waves, a prolonged PR, broad QRS, and a sine-wave pattern. Hypokalaemia: flattened or inverted T waves, prominent U waves, ST depression and a prolonged QT (or QU).",
    "Hypomagnesaemia: QT prolongation and torsades. It often accompanies hypokalaemia.",
    "Treat hypercalcaemia of malignancy with IV fluids then a bisphosphonate."
  ],
  why:[
    "A prolonged QT occurs with hypocalcaemia, not hypercalcaemia.",
    "Tall peaked T waves suggest hyperkalaemia.",
    "U waves suggest hypokalaemia.",
    "Delta waves suggest WPW.",
    ""
  ],
  key:"Hypercalcaemia shortens the QT. Hypocalcaemia lengthens it. Hyperkalaemia gives tall T waves and a broad QRS. Hypokalaemia gives U waves and flat T waves.",
  ref:"Standard ECG interpretation"
},
{
  topic:"Spontaneous coronary artery dissection",
  stem:"A 38-year-old woman who is 3 weeks postpartum develops sudden central chest pain radiating to her left arm. She has no cardiovascular risk factors. ECG shows ST elevation in V2-V4, and troponin is raised. Coronary angiography shows a long, smooth tapering narrowing of the mid-LAD without atheroma.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Spontaneous coronary artery dissection (SCAD)",
    "Atherosclerotic plaque rupture",
    "Coronary vasospasm (Prinzmetal angina)",
    "Takotsubo cardiomyopathy",
    "Cocaine-induced MI"
  ],
  answer:0,
  explain:[
    "Spontaneous coronary artery dissection (SCAD) is a non-atherosclerotic separation of the coronary artery wall (intramural haematoma), causing ACS. It occurs mostly in young or middle-aged women with few traditional risk factors.",
    "Associations: the peripartum period, fibromuscular dysplasia (screen with imaging of other vascular beds), connective tissue disorders, intense emotional or physical stress, and hormonal therapy.",
    "Angiography may show a long smooth narrowing (type 2, the commonest) or a dissection flap. Intravascular imaging can help.",
    "Management is mostly conservative (most heal spontaneously): antiplatelet therapy, beta-blockers, and avoiding unnecessary PCI (a risk of extending the dissection). PCI or CABG is reserved for ongoing ischaemia, haemodynamic instability or left main involvement.",
    "Recurrence is possible. Offer cardiac rehabilitation and counselling about future pregnancy."
  ],
  why:[
    "",
    "There is no atheroma, and she is a young woman without risk factors.",
    "Vasospasm is transient and resolves with nitrates.",
    "Takotsubo shows apical ballooning with unobstructed coronaries.",
    "There is no history of cocaine use."
  ],
  key:"Young or peripartum woman with ACS and a smooth tapering coronary narrowing without atheroma means SCAD. Usually conservative treatment (beta-blocker, antiplatelet), and screen for FMD.",
  ref:"ESC position paper on SCAD; ESC ACS guidelines (2023)"
},
{
  topic:"Cocaine-associated chest pain",
  stem:"A 26-year-old man has central chest pain, agitation and sweating 1 hour after using cocaine. HR is 124/min and BP 178/104 mmHg. ECG shows sinus tachycardia without ST elevation. Troponin is pending.",
  lead:"What is the most appropriate initial drug treatment?",
  options:[
    "IV metoprolol",
    "IV labetalol as first-line",
    "Thrombolysis",
    "IV benzodiazepine (e.g. diazepam or lorazepam), with aspirin and nitrates if ischaemia is suspected",
    "Oral atenolol"
  ],
  answer:3,
  explain:[
    "Cocaine causes sympathetic stimulation (tachycardia, hypertension, hyperthermia, agitation), coronary vasospasm, accelerated atherosclerosis and thrombosis, and can cause ACS, aortic dissection, arrhythmias and stroke.",
    "First-line: benzodiazepines (reduce sympathetic drive, agitation, BP and heart rate). Aspirin if ACS is suspected, and nitrates (GTN) for chest pain and hypertension. A calcium channel blocker (e.g. verapamil or diltiazem) is second-line for vasospasm or hypertension.",
    "Avoid beta-blockers in the acute phase. Unopposed alpha-adrenergic stimulation may worsen coronary vasospasm and hypertension (labetalol is controversial and generally avoided first-line).",
    "If ST elevation persists, use primary PCI. Exclude aortic dissection if the pain is tearing or BP differs between the arms.",
    "Treat hyperthermia aggressively, and give sodium bicarbonate for QRS widening (sodium channel blockade)."
  ],
  why:[
    "Beta-blockers risk unopposed alpha-stimulation.",
    "Labetalol isn't first-line, because of its predominant beta-blockade.",
    "There is no ST elevation.",
    "",
    "Beta-blockers should be avoided acutely."
  ],
  key:"Cocaine chest pain: benzodiazepines first, then aspirin and GTN, with a calcium channel blocker second-line. Avoid beta-blockers. Exclude dissection, and treat hyperthermia.",
  ref:"ESC ACS guidelines; TOXBASE cocaine guidance"
},
{
  topic:"Post-MI ventricular septal rupture",
  stem:"A 71-year-old woman had an anterior STEMI 4 days ago, treated late with thrombolysis. She suddenly becomes breathless and hypotensive. There is a new loud harsh pansystolic murmur at the left lower sternal edge with a palpable thrill. Echocardiography shows a left-to-right shunt across the interventricular septum.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Acute pericarditis",
    "Post-infarction ventricular septal rupture",
    "Dressler's syndrome",
    "Left ventricular aneurysm",
    "Pulmonary embolism"
  ],
  answer:1,
  explain:[
    "Mechanical complications of MI typically occur 3-7 days after MI, especially with late or no reperfusion. They include ventricular septal rupture, papillary muscle rupture (acute mitral regurgitation), and free wall rupture (tamponade, often fatal).",
    "Ventricular septal rupture: sudden heart failure or cardiogenic shock with a new harsh pansystolic murmur at the left sternal edge, often with a thrill. Echo shows the defect and the left-to-right shunt (with a step-up in oxygen saturation in the right ventricle).",
    "Papillary muscle rupture: acute pulmonary oedema with a new MR murmur (apical, may be soft or absent with severe MR). It is more common after inferior MI (posteromedial papillary muscle).",
    "Management: stabilise (vasodilators if BP allows, inotropes, intra-aortic balloon pump or mechanical support) and arrange urgent surgical repair. Mortality is high.",
    "Left ventricular aneurysm causes persistent ST elevation and heart failure weeks later. Dressler's syndrome causes pericarditis weeks after MI."
  ],
  why:[
    "Pericarditis causes a rub, not a harsh pansystolic murmur with a shunt.",
    "",
    "Dressler's syndrome occurs weeks later, with pericarditis.",
    "An aneurysm causes persistent ST elevation and develops later.",
    "PE doesn't cause a new pansystolic murmur with a shunt."
  ],
  key:"Days 3-7 after MI with sudden shock and a new harsh pansystolic murmur and thrill at the left sternal edge means VSD rupture. Echo, stabilise and urgent surgery. Papillary muscle rupture causes acute MR.",
  ref:"ESC STEMI guidelines (mechanical complications)"
},
{
  topic:"Driving after acute coronary syndrome",
  stem:"A 58-year-old man (a car driver, not a lorry or bus driver) had an NSTEMI treated with successful PCI to a single vessel. His left ventricular ejection fraction is 55%, no other revascularisation is planned, and he has no arrhythmias.",
  lead:"What is the correct DVLA advice for Group 1 (car) driving?",
  options:[
    "He must stop driving for 6 months and inform the DVLA",
    "He can drive immediately",
    "He must stop for 3 months",
    "He can drive after 1 week, with no need to notify the DVLA",
    "He can never drive again"
  ],
  answer:3,
  explain:[
    "DVLA Group 1 (car and motorcycle) after ACS: if successfully treated by angioplasty, with LVEF of 40% or more, no other urgent revascularisation planned, and no other disqualifying condition, he may drive after 1 week.",
    "If not successfully treated by angioplasty, or LVEF is below 40%, or further revascularisation is planned: no driving for 4 weeks.",
    "Group 1 drivers don't need to notify the DVLA after ACS unless other disqualifying conditions apply.",
    "Group 2 (bus and lorry) drivers must stop driving for at least 6 weeks, notify the DVLA, and meet functional (exercise testing) requirements before relicensing.",
    "Other Group 1 rules: CABG, no driving for 4 weeks. Pacemaker insertion, 1 week. ICD after an arrhythmic event, generally 6 months."
  ],
  why:[
    "6 months doesn't apply to Group 1 ACS.",
    "A 1-week restriction applies.",
    "3 months isn't the DVLA rule.",
    "",
    "He can return to driving."
  ],
  key:"DVLA Group 1 after ACS: 1 week if successful PCI, LVEF of 40% or more and no further revascularisation planned. Otherwise 4 weeks. No need to notify. Group 2: 6 weeks or more and notify.",
  ref:"DVLA Assessing fitness to drive: cardiovascular disorders"
},
{
  topic:"Orthostatic (postural) hypotension",
  stem:"A 78-year-old man has dizziness on standing and two falls in the past month. He takes doxazosin, ramipril, furosemide and tamsulosin. Lying BP is 142/80 mmHg. After 3 minutes standing, BP is 112/66 mmHg, and he feels light-headed.",
  lead:"What is the most appropriate initial management?",
  options:[
    "Review and reduce or stop contributing medicines (e.g. doxazosin, tamsulosin, diuretics), advise on hydration and slow standing, and assess for other causes",
    "Start fludrocortisone immediately",
    "Add amlodipine",
    "Reassure, as the BP drop is normal",
    "Implant a pacemaker"
  ],
  answer:0,
  explain:[
    "Orthostatic hypotension: a fall in systolic BP of 20 mmHg or more, or diastolic of 10 mmHg or more, within 3 minutes of standing (or of systolic BP to below 90 mmHg). Here, systolic falls by 30 mmHg.",
    "Causes: drugs (alpha-blockers, diuretics, vasodilators, antihypertensives, antidepressants, antiparkinsonian drugs, nitrates), volume depletion, autonomic failure (Parkinson's, multiple system atrophy, diabetes, amyloid), adrenal insufficiency and prolonged bed rest.",
    "Management: medication review and deprescribing (he takes two alpha-blockers, which is often unnecessary), adequate fluid and salt intake (if not contraindicated), rising slowly, compression stockings or abdominal binders, head-up tilt at night, and counter-manoeuvres.",
    "Drug treatment (specialist) for persistent symptoms: midodrine or fludrocortisone.",
    "Falls assessment and multifactorial intervention."
  ],
  why:[
    "",
    "Drug and non-drug causes should be addressed first.",
    "Another vasodilator would worsen it.",
    "A 30 mmHg systolic drop with symptoms is significant.",
    "This isn't a conduction problem."
  ],
  key:"Orthostatic hypotension (systolic fall of 20 or more, or diastolic of 10 or more, within 3 minutes): review drugs (alpha-blockers, diuretics), give fluid and salt advice, rise slowly, and use stockings. Midodrine or fludrocortisone if persistent.",
  ref:"NICE CG109 Transient loss of consciousness; ESC syncope guidelines (2018)"
},
{
  topic:"Vasovagal syncope",
  stem:"A 19-year-old woman fainted while standing in a hot, crowded concert. She felt hot, nauseated and light-headed with blurred vision beforehand, lost consciousness for about 20 seconds, and recovered fully within a minute without confusion. There was no injury or tongue biting. Examination and 12-lead ECG are normal. She has no family history of sudden death.",
  lead:"According to NICE, what is the most appropriate management?",
  options:[
    "Urgent cardiology referral within 24 hours",
    "Diagnose uncomplicated faint (vasovagal syncope); give information and reassurance, with no further investigation needed",
    "Ambulatory ECG for 7 days for all",
    "CT head",
    "Refer to neurology for an EEG"
  ],
  answer:1,
  explain:[
    "NICE CG109: uncomplicated faint (vasovagal syncope) can be diagnosed when there are no features suggesting another diagnosis, plus the '3 Ps': Posture (prolonged standing), Provoking factors (pain, medical procedures, heat, crowds) and Prodromal symptoms (sweating, feeling hot, nausea, light-headedness, visual blurring).",
    "If uncomplicated faint is diagnosed with a normal examination and ECG, no further immediate management is needed. Explain the diagnosis and advise on avoiding triggers and counter-pressure manoeuvres.",
    "Red flags needing cardiology assessment within 24 hours: an ECG abnormality, heart failure, TLOC during exertion, a family history of sudden cardiac death under 40, new or unexplained breathlessness, a heart murmur, or age over 65 with TLOC without prodromal symptoms.",
    "Features suggesting epilepsy: a bitten tongue (lateral), head turning, unusual posturing, prolonged limb jerking (brief jerks can occur in syncope), confusion afterwards, and déjà vu prodrome.",
    "DVLA: a simple faint (with the 3 Ps) while standing doesn't need DVLA notification for Group 1 drivers."
  ],
  why:[
    "There are no red flags.",
    "",
    "Not needed for uncomplicated faint.",
    "CT head isn't indicated.",
    "There are no features of epilepsy."
  ],
  key:"Vasovagal syncope (the 3 Ps: posture, provoking factors, prodrome) with a normal exam and ECG: reassure, with no further tests. Red flags (exertional, abnormal ECG, family history of sudden death) need cardiology within 24 hours.",
  ref:"NICE CG109 Transient loss of consciousness ('blackouts') in over 16s"
},
{
  topic:"Vasospastic (Prinzmetal) angina",
  stem:"A 44-year-old woman who smokes has recurrent episodes of chest pain at rest, usually in the early morning, lasting 10-15 minutes and relieved by GTN. During an episode, ECG shows transient ST elevation that resolves when the pain settles. Coronary angiography shows no significant stenosis, and provocation testing induces focal spasm.",
  lead:"What is the most appropriate long-term treatment?",
  options:[
    "Beta-blocker (e.g. atenolol) monotherapy",
    "Ticagrelor",
    "Coronary artery bypass grafting",
    "No treatment needed",
    "Calcium channel blocker (e.g. diltiazem or amlodipine), with long-acting nitrates if needed, and smoking cessation"
  ],
  answer:4,
  explain:[
    "Vasospastic (Prinzmetal, variant) angina is caused by focal coronary artery spasm. It causes chest pain at rest (often early morning), transient ST elevation during attacks, and responds rapidly to nitrates. Angiography often shows no significant fixed stenosis, and provocation testing (acetylcholine) can confirm it.",
    "Triggers: smoking, cocaine, cold, hyperventilation, stress, and some drugs (triptans, 5-FU).",
    "Treatment: calcium channel blockers are first-line (diltiazem, verapamil, amlodipine). Add long-acting nitrates if needed. Stop smoking and avoid triggers.",
    "Avoid non-selective beta-blockers, which may worsen spasm (unopposed alpha-adrenergic vasoconstriction).",
    "Other non-obstructive causes of angina: microvascular angina (INOCA). Takotsubo is another differential."
  ],
  why:[
    "Beta-blockers may worsen coronary spasm.",
    "Antiplatelets don't prevent vasospasm.",
    "There is no fixed stenosis to bypass.",
    "Untreated spasm risks MI and arrhythmia.",
    ""
  ],
  key:"Rest angina (early morning) with transient ST elevation and normal coronaries means vasospastic angina: calcium channel blocker with or without nitrates, stop smoking, and avoid beta-blockers.",
  ref:"ESC chronic coronary syndromes guidelines (2024)"
},
{
  topic:"Revascularisation choice: CABG versus PCI",
  stem:"A 66-year-old man with type 2 diabetes has stable angina despite optimal medical therapy. Angiography shows severe three-vessel coronary disease with a high anatomical complexity (SYNTAX) score. His left ventricular function is mildly impaired, and he is fit for surgery.",
  lead:"What is the most appropriate revascularisation strategy?",
  options:[
    "PCI with drug-eluting stents to all three vessels as preferred",
    "Continue medical therapy only",
    "Coronary artery bypass grafting (CABG), after heart team discussion",
    "Thrombolysis",
    "Balloon angioplasty without stents"
  ],
  answer:2,
  explain:[
    "Stable angina management: optimal medical therapy (anti-anginals and secondary prevention) first. Revascularisation if symptoms persist despite this, or for prognostic benefit in high-risk anatomy.",
    "A heart team (cardiologists and cardiac surgeons) should discuss complex disease.",
    "CABG is generally preferred over PCI for multivessel disease with diabetes, complex three-vessel disease (high SYNTAX score), and left main disease with high complexity, because it improves survival and reduces repeat revascularisation (e.g. the FREEDOM trial).",
    "PCI is suitable for single or two-vessel disease and less complex anatomy, or for patients at high surgical risk.",
    "After revascularisation: dual antiplatelet therapy (after PCI), statin, cardiac rehabilitation and risk factor control."
  ],
  why:[
    "PCI is less favourable in complex three-vessel disease with diabetes.",
    "Symptoms persist despite optimal medical therapy, and the anatomy suggests prognostic benefit from surgery.",
    "",
    "Thrombolysis isn't used for stable angina.",
    "Plain balloon angioplasty is outdated."
  ],
  key:"Complex three-vessel or left main disease, especially with diabetes: CABG (heart team decision). PCI for simpler anatomy or high surgical risk.",
  ref:"ESC myocardial revascularisation guidelines; NICE CG126 Stable angina"
},
{
  topic:"Peripartum cardiomyopathy",
  stem:"A 32-year-old woman develops increasing breathlessness, orthopnoea and ankle swelling 3 weeks after an uncomplicated vaginal delivery. She has no previous heart disease. She has bibasal crackles and a raised JVP. NT-proBNP is markedly raised, and echocardiography shows a dilated left ventricle with an ejection fraction of 30%.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Pulmonary embolism",
    "Pre-eclampsia",
    "Normal postpartum oedema",
    "Mitral stenosis unmasked by pregnancy",
    "Peripartum cardiomyopathy"
  ],
  answer:4,
  explain:[
    "Peripartum cardiomyopathy is heart failure with reduced ejection fraction (LVEF below 45%) developing towards the end of pregnancy or in the months after delivery, without another identifiable cause.",
    "Risk factors: older maternal age, multiple pregnancy, pre-eclampsia or hypertension, African ancestry and multiparity.",
    "Management: standard heart failure treatment adapted for pregnancy or breastfeeding (ACE inhibitors such as enalapril are used postpartum, plus beta-blockers and diuretics). Consider bromocriptine (with anticoagulation) under specialist advice. Anticoagulate if there is LV thrombus or a very low EF. Device therapy if no recovery.",
    "Many recover partially or fully. Future pregnancies carry a significant risk of relapse, especially if LV function hasn't normalised, so counsel carefully.",
    "Exclude PE, pre-eclampsia and pre-existing cardiac disease."
  ],
  why:[
    "PE doesn't cause a dilated LV with a reduced EF.",
    "Pre-eclampsia causes hypertension and proteinuria, and doesn't typically cause a dilated LV with EF of 30%.",
    "A raised JVP, crackles and an EF of 30% aren't normal.",
    "Mitral stenosis would show valvular disease on echo.",
    ""
  ],
  key:"New HFrEF in late pregnancy or up to months postpartum means peripartum cardiomyopathy. Standard HF therapy (pregnancy- or breastfeeding-safe), consider bromocriptine, and counsel about future pregnancy.",
  ref:"ESC heart failure and cardiovascular disease in pregnancy guidelines"
},
{
  topic:"Left atrial myxoma",
  stem:"A 46-year-old woman has 3 months of fatigue, weight loss, low-grade fever and exertional breathlessness. She had a transient episode of left arm weakness last week. On auscultation there is a mid-diastolic low-pitched sound ('tumour plop') that varies with position. ESR is raised.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Infective endocarditis",
    "Left atrial myxoma",
    "Rheumatic mitral stenosis",
    "Hypertrophic cardiomyopathy",
    "Pericarditis"
  ],
  answer:1,
  explain:[
    "Cardiac myxoma is the commonest primary cardiac tumour in adults. It is benign, and about 75% are in the left atrium, often attached to the interatrial septum (fossa ovalis). It is more common in women.",
    "Features (the triad): obstructive (mitral valve obstruction causing breathlessness, syncope, and features mimicking mitral stenosis, with a positional 'tumour plop'), embolic (stroke, TIA, peripheral emboli), and constitutional (fever, weight loss, fatigue, raised ESR, anaemia, from IL-6 production).",
    "Diagnosis: echocardiography (transthoracic, then transoesophageal) shows a mobile mass.",
    "Treatment: urgent surgical excision (the risk of embolism and sudden death). Recurrence is possible, especially in familial forms (Carney complex).",
    "The differential includes endocarditis (positive blood cultures, valvular vegetations)."
  ],
  why:[
    "Endocarditis is possible, but a positional tumour plop with a mass points to myxoma (blood cultures would be positive in IE).",
    "",
    "Rheumatic MS causes an opening snap and a rumbling murmur, usually without systemic features.",
    "HCM causes an ejection systolic murmur increasing with Valsalva.",
    "Pericarditis causes chest pain and a rub."
  ],
  key:"Constitutional symptoms plus emboli plus mitral obstruction with a positional 'tumour plop' means left atrial myxoma. Echo, then surgical excision.",
  ref:"ESC cardio-oncology / cardiac tumour literature"
},
{
  topic:"Suspected infective endocarditis: blood cultures",
  stem:"A 64-year-old man with a prosthetic aortic valve has 2 weeks of fever, night sweats and malaise. He has a new early diastolic murmur and splinter haemorrhages. He is haemodynamically stable. He hasn't received antibiotics.",
  lead:"What is the most important first investigation before starting antibiotics?",
  options:[
    "Chest X-ray",
    "CT head",
    "At least three sets of blood cultures from separate venepuncture sites (ideally at different times), before antibiotics",
    "Rheumatoid factor",
    "Urine dipstick only"
  ],
  answer:2,
  explain:[
    "Infective endocarditis: fever plus a new or changed murmur, especially with risk factors (prosthetic valve, previous IE, structural heart disease, IV drug use, intracardiac devices). Peripheral stigmata: splinter haemorrhages, Janeway lesions, Osler's nodes, Roth spots, clubbing and splenomegaly.",
    "Take at least three sets of blood cultures from separate venepuncture sites (spaced out over time if the patient is stable) before starting antibiotics. In stable patients with subacute presentation, waiting for cultures before antibiotics improves the diagnostic yield.",
    "Echocardiography: transthoracic first, and transoesophageal for prosthetic valves or if transthoracic is non-diagnostic but suspicion remains. PET-CT helps with prosthetic valve IE.",
    "Modified Duke (or ESC 2023) criteria. Major: typical organisms in 2 separate blood cultures, and evidence of endocardial involvement (vegetation, abscess, new prosthetic dehiscence). Minor: predisposition, fever, vascular and immunological phenomena.",
    "Empirical antibiotics per local guidance once cultures are taken (for prosthetic valves, often vancomycin plus gentamicin plus rifampicin). Involve the endocarditis team, with surgery for heart failure, uncontrolled infection or embolic risk."
  ],
  why:[
    "A chest X-ray isn't the key diagnostic test.",
    "CT head is only for neurological signs.",
    "",
    "Rheumatoid factor is a minor immunological criterion, not the first test.",
    "Urinalysis may show haematuria but isn't diagnostic."
  ],
  key:"Suspected endocarditis: 3 sets of blood cultures from separate sites before antibiotics (if stable), then echo (TOE for prosthetic valves). Duke or ESC criteria. Endocarditis team.",
  ref:"ESC infective endocarditis guidelines (2023); NICE"
},
{
  topic:"Troponin rise without acute coronary syndrome",
  stem:"A 78-year-old woman is admitted with urosepsis: temperature 39°C, HR 128/min and BP 88/50 mmHg. She has no chest pain. ECG shows sinus tachycardia with non-specific ST depression. High-sensitivity troponin is mildly raised and stable on repeat testing.",
  lead:"What is the most likely explanation of the troponin rise, and the most appropriate management?",
  options:[
    "Type 2 myocardial infarction or myocardial injury from supply-demand mismatch caused by sepsis; treat the sepsis and its effects, not as a primary ACS",
    "Type 1 MI; give dual antiplatelet therapy and arrange urgent angiography",
    "STEMI; primary PCI",
    "Laboratory error; ignore",
    "Aortic dissection; CT angiography"
  ],
  answer:0,
  explain:[
    "Troponin indicates myocardial injury, not necessarily acute coronary syndrome. The Universal Definition of MI separates type 1 MI (atherothrombotic plaque rupture) from type 2 MI (a mismatch between oxygen supply and demand, e.g. sepsis, tachyarrhythmia, anaemia, hypotension, hypoxia).",
    "Non-ischaemic myocardial injury: sepsis, PE, myocarditis, heart failure, CKD, stroke or SAH, Takotsubo, cardiac contusion, cardiotoxic drugs, and strenuous exercise.",
    "A stable (non-dynamic) rise suggests chronic injury. A rising and falling pattern suggests acute injury.",
    "Management of type 2 MI focuses on the underlying cause (here, sepsis resuscitation). Consider later assessment for underlying coronary disease.",
    "Don't automatically give dual antiplatelet therapy or anticoagulation for type 2 MI (bleeding risk without benefit)."
  ],
  why:[
    "",
    "There is no chest pain or dynamic ischaemic pattern, and sepsis explains the troponin.",
    "There is no ST elevation.",
    "Troponin rises are common in sepsis and shouldn't be ignored.",
    "There are no features of dissection."
  ],
  key:"Raised troponin doesn't always mean ACS. Sepsis, PE, tachyarrhythmia and CKD cause type 2 MI or myocardial injury. Treat the cause, and avoid reflex ACS treatment.",
  ref:"Fourth Universal Definition of Myocardial Infarction; ESC ACS guidelines (2023)"
},
{
  topic:"Cor pulmonale",
  stem:"A 69-year-old man with severe COPD (FEV1 32% predicted) has increasing ankle swelling, a raised JVP with prominent v waves, a left parasternal heave, a loud P2 and hepatomegaly. Echocardiography shows a dilated, hypertrophied right ventricle with normal left ventricular function. Resting SpO2 is 87%.",
  lead:"What is the most likely diagnosis and key management?",
  options:[
    "Left ventricular failure; furosemide alone",
    "Constrictive pericarditis; pericardiectomy",
    "Mitral stenosis; valvotomy",
    "Cor pulmonale; assess for long-term oxygen therapy (ABGs) and treat oedema with diuretics",
    "Hypothyroidism; levothyroxine"
  ],
  answer:3,
  explain:[
    "Cor pulmonale is right heart failure caused by pulmonary hypertension from chronic lung disease (most commonly COPD), hypoxia (e.g. OSA, obesity hypoventilation) or pulmonary vascular disease.",
    "Features: peripheral oedema, raised JVP (with prominent v waves if there is tricuspid regurgitation), a parasternal heave, a loud P2, hepatomegaly and ascites. Echo shows RV dilatation and hypertrophy, with LV function often normal.",
    "NICE NG115: assess for long-term oxygen therapy in people with COPD and cor pulmonale (peripheral oedema with PaO2 of 7.3-8 kPa qualifies), because LTOT improves survival.",
    "Treat oedema with diuretics. Don't routinely use ACE inhibitors, calcium channel blockers, alpha-blockers or digoxin for cor pulmonale (unless there is another indication).",
    "Optimise COPD treatment and stop smoking. Look for OSA."
  ],
  why:[
    "LV function is normal, and the findings suggest right heart failure.",
    "There is no evidence of constriction.",
    "There is no mitral valve disease on echo.",
    "",
    "Hypothyroidism doesn't explain RV hypertrophy in severe COPD."
  ],
  key:"Cor pulmonale (right heart failure from chronic lung disease or hypoxia): assess for LTOT (oedema plus PaO2 of 7.3-8 qualifies) and give diuretics for oedema.",
  ref:"NICE NG115 COPD (cor pulmonale)"
},
{
  topic:"Severe hypertriglyceridaemia",
  stem:"A 46-year-old man with poorly controlled type 2 diabetes and heavy alcohol intake has a fasting triglyceride level of 22 mmol/L. He has eruptive xanthomas on his buttocks and lipaemia retinalis. He has no abdominal pain currently.",
  lead:"What is the main acute risk and appropriate management?",
  options:[
    "Acute pancreatitis; urgent specialist lipid referral, alcohol cessation, glycaemic control and a very low-fat diet, with consideration of a fibrate",
    "Immediate MI; start ticagrelor",
    "Gout; allopurinol",
    "Aortic dissection; beta-blocker",
    "Stroke; thrombolysis"
  ],
  answer:0,
  explain:[
    "Severe hypertriglyceridaemia (triglycerides above 10 mmol/L, and especially above 20) markedly increases the risk of acute pancreatitis.",
    "NICE CG181 (lipid modification): refer urgently for specialist assessment if fasting triglycerides are above 20 mmol/L (not due to excess alcohol or poor glycaemic control). Repeat testing within 5-14 days if 10-20 mmol/L, and review secondary causes.",
    "Secondary causes: uncontrolled diabetes, alcohol excess, obesity, hypothyroidism, renal disease (nephrotic syndrome), and drugs (oestrogens, retinoids, antipsychotics, thiazides, beta-blockers, protease inhibitors).",
    "Features: eruptive xanthomas, lipaemia retinalis, hepatosplenomegaly and a milky plasma.",
    "Management: stop alcohol, control glucose (insulin if needed), a very low-fat diet, address secondary causes, and fibrates (e.g. fenofibrate), with omega-3 fatty acids in selected cases. Plasmapheresis or insulin infusion in pancreatitis with severe hypertriglyceridaemia."
  ],
  why:[
    "",
    "Triglycerides at this level are a pancreatitis emergency, not MI.",
    "Hypertriglyceridaemia isn't primarily treated with allopurinol.",
    "There are no dissection features.",
    "There are no stroke features."
  ],
  key:"Triglycerides above 10 (especially above 20) mmol/L carry a high pancreatitis risk: stop alcohol, control diabetes, low-fat diet, fibrate, and specialist referral. Look for secondary causes.",
  ref:"NICE CG181 Cardiovascular disease: risk assessment and reduction, including lipid modification (2023 update)"
},
{
  topic:"Severe hypertension with papilloedema",
  stem:"A 42-year-old man has 1 week of headache and blurred vision. BP is 224/138 mmHg on repeated readings. Fundoscopy shows bilateral papilloedema with flame haemorrhages and cotton wool spots. Creatinine is 160 micromol/L (no previous result).",
  lead:"According to NICE, what is the most appropriate action?",
  options:[
    "Start amlodipine and review in 1 week",
    "Arrange ambulatory BP monitoring",
    "Refer for same-day specialist assessment (admission) for accelerated (malignant) hypertension, with controlled BP lowering",
    "Reassure, as he is young",
    "Give sublingual nifedipine to drop BP rapidly to normal"
  ],
  answer:2,
  explain:[
    "Accelerated (malignant) hypertension: severe hypertension (usually 180/120 mmHg or more) with signs of retinal haemorrhage and/or papilloedema, often with acute organ damage (AKI, encephalopathy, heart failure, microangiopathic haemolysis).",
    "NICE NG136: refer people for same-day specialist assessment if BP is 180/120 mmHg or more with retinal haemorrhage or papilloedema (accelerated hypertension), or with life-threatening symptoms (new confusion, chest pain, signs of heart failure, AKI), or suspected phaeochromocytoma.",
    "In hospital: controlled BP lowering with IV agents (e.g. labetalol, nicardipine, GTN) or oral agents, depending on organ involvement. Typically reduce mean arterial pressure by no more than about 20-25% in the first hours to avoid cerebral, renal or coronary hypoperfusion.",
    "Investigate end-organ damage (U&E, urinalysis, ECG, echo) and secondary causes (renal disease, renovascular disease, aldosteronism, phaeochromocytoma, drugs such as cocaine).",
    "If BP is 180/120 or more without these features: repeat BP and investigate for organ damage. Consider starting treatment immediately if target organ damage is present."
  ],
  why:[
    "Outpatient treatment is unsafe with papilloedema.",
    "ABPM delays management of a hypertensive emergency.",
    "",
    "Age doesn't make this safe.",
    "Rapid uncontrolled lowering risks stroke and organ ischaemia."
  ],
  key:"BP of 180/120 or more with papilloedema or retinal haemorrhage, or life-threatening features: same-day specialist admission, with controlled BP reduction (avoid precipitous falls).",
  ref:"NICE NG136 Hypertension in adults: diagnosis and management (2019, updated 2023)"
},
{
  topic:"Implantable cardioverter-defibrillator: secondary prevention",
  stem:"A 59-year-old man survived an out-of-hospital ventricular fibrillation arrest. Investigations show a previous large anterior MI with a left ventricular ejection fraction of 30%. There was no acute ischaemic trigger or reversible cause for the arrest.",
  lead:"What is the most appropriate long-term intervention to reduce his risk of sudden cardiac death?",
  options:[
    "Amiodarone alone",
    "Beta-blocker alone",
    "Permanent dual-chamber pacemaker",
    "Implantable cardioverter-defibrillator (ICD), alongside optimal heart failure therapy",
    "No further treatment"
  ],
  answer:3,
  explain:[
    "Secondary prevention ICD (NICE TA314): recommended for survivors of cardiac arrest from VF or VT, and for spontaneous sustained VT causing syncope or significant haemodynamic compromise, without a treatable cause.",
    "Primary prevention ICD: considered for people with LVEF of 35% or less with additional risk features (e.g. QRS duration and NYHA class per TA314), at least 6 weeks after MI. CRT-D combines resynchronisation with defibrillation in people with a broad QRS.",
    "Antiarrhythmics such as amiodarone don't improve survival as effectively as an ICD, although they may reduce shocks.",
    "Optimise heart failure medicines (the four pillars) and revascularise where appropriate.",
    "DVLA: Group 1 driving after an ICD for secondary prevention is usually prohibited for 6 months. Group 2 is permanently barred."
  ],
  why:[
    "Amiodarone is inferior to an ICD for mortality.",
    "Beta-blockers are part of therapy but insufficient alone.",
    "A pacemaker doesn't treat VF.",
    "",
    "He is at high risk of recurrence."
  ],
  key:"Survived VF or VT arrest without a reversible cause means a secondary prevention ICD, plus optimal heart failure therapy. Primary prevention ICD if LVEF is 35% or less with risk criteria.",
  ref:"NICE TA314 Implantable cardioverter defibrillators and cardiac resynchronisation therapy"
},
{
  topic:"Ankle oedema from amlodipine",
  stem:"A 62-year-old woman started amlodipine 10 mg for hypertension 2 months ago. Her BP is now well controlled, but she has bilateral ankle swelling. She isn't breathless, JVP isn't raised, and heart sounds, urinalysis, albumin, renal and liver function and NT-proBNP are normal.",
  lead:"What is the most appropriate management?",
  options:[
    "Add furosemide",
    "Reduce the amlodipine dose or switch to an alternative antihypertensive (e.g. an ACE inhibitor or ARB, or a thiazide-like diuretic, as appropriate)",
    "Arrange echocardiography and stop all antihypertensives",
    "Add a second calcium channel blocker",
    "Reassure, as it will always settle without change"
  ],
  answer:1,
  explain:[
    "Peripheral oedema is a common, dose-related side effect of dihydropyridine calcium channel blockers (amlodipine, nifedipine, felodipine). It is caused by precapillary arteriolar dilatation increasing capillary hydrostatic pressure, not fluid retention.",
    "Diuretics are relatively ineffective for CCB oedema.",
    "Options: reduce the dose, switch to another class (per NICE NG136 steps), or add an ACE inhibitor or ARB (which dilates venules and can reduce CCB oedema).",
    "Exclude other causes of bilateral oedema: heart failure (NT-proBNP, JVP), renal (urinalysis, albumin), hepatic, hypoalbuminaemia, venous insufficiency, hypothyroidism and other drugs (NSAIDs, glitazones, steroids).",
    "Other amlodipine effects: flushing, headache and gum hypertrophy."
  ],
  why:[
    "Diuretics are ineffective for CCB-related oedema and add risk.",
    "",
    "Investigations are normal, and stopping all treatment is inappropriate.",
    "This worsens oedema.",
    "Dose-related oedema often persists."
  ],
  key:"Amlodipine ankle oedema is caused by arteriolar dilatation, so diuretics don't help. Reduce the dose, switch class, or add an ACE inhibitor or ARB. Exclude heart failure, renal and liver causes.",
  ref:"BNF amlodipine; NICE NG136"
},
{
  topic:"Flow murmur in pregnancy",
  stem:"A 28-year-old woman who is 26 weeks pregnant is found to have a soft (grade 2/6) ejection systolic murmur at the left sternal edge during a routine antenatal check. She is asymptomatic with normal BP, no radiation of the murmur, normal heart sounds, no added sounds and no signs of heart failure.",
  lead:"What is the most likely cause?",
  options:[
    "Severe aortic stenosis",
    "Mitral regurgitation from rheumatic heart disease",
    "Hypertrophic cardiomyopathy",
    "Ventricular septal defect",
    "A physiological flow murmur caused by the increased cardiac output of pregnancy"
  ],
  answer:4,
  explain:[
    "In pregnancy, blood volume rises by about 40-50% and cardiac output by about 30-50%. A soft ejection systolic flow murmur is very common (in up to 90% of pregnant women) and benign.",
    "Features of an innocent murmur: soft (grade 2/6 or less), systolic, at the left sternal edge or pulmonary area, without radiation, with normal heart sounds and no symptoms or signs.",
    "Other physiological changes: a third heart sound, a venous hum and mammary souffle.",
    "Arrange echocardiography for any diastolic murmur, a loud (grade 3/6 or more) or radiating systolic murmur, abnormal heart sounds, symptoms (breathlessness beyond normal, syncope, chest pain), or signs of heart failure.",
    "Pre-existing heart disease (e.g. rheumatic mitral stenosis, congenital disease) may decompensate in pregnancy and needs specialist care."
  ],
  why:[
    "Severe AS causes a loud radiating murmur with a slow-rising pulse.",
    "MR is pansystolic at the apex, radiating to the axilla.",
    "HCM murmurs increase with Valsalva, and often come with symptoms or a family history.",
    "A VSD typically causes a harsh pansystolic murmur.",
    ""
  ],
  key:"Soft (grade 2/6 or less) ejection systolic murmur in pregnancy with no symptoms or other signs is a physiological flow murmur. Echo for diastolic, loud or radiating murmurs, or symptoms.",
  ref:"ESC cardiovascular disease in pregnancy guidelines (2018)"
}
]);
