addBatch("Cardiology", [
{
  topic:"Ivabradine in heart failure",
  stem:"A 66-year-old man has heart failure with reduced ejection fraction (LVEF 30%), NYHA class III. He takes ramipril, bisoprolol at the maximum tolerated dose (higher doses caused dizziness), spironolactone, dapagliflozin and furosemide. He is in sinus rhythm at 84 bpm. BP is 112/70 mmHg.",
  lead:"Which additional drug is most appropriate to consider, on specialist advice?",
  options:[
    "Diltiazem",
    "Digoxin as first choice",
    "Amlodipine",
    "Ivabradine",
    "Flecainide"
  ],
  answer:3,
  explain:[
    "Ivabradine inhibits the If ('funny') current in the sinoatrial node, slowing the heart rate without affecting contractility or BP. It only works in sinus rhythm.",
    "NICE TA267: ivabradine is recommended for chronic heart failure with NYHA class II-IV symptoms and LVEF of 35% or less, in sinus rhythm with a resting heart rate of 75 bpm or more, given with standard therapy (including a beta-blocker unless contraindicated or not tolerated). It should be started by a heart failure specialist.",
    "Other specialist options for persistent symptoms: switching the ACE inhibitor to sacubitril/valsartan, hydralazine with a nitrate (especially in people of African or Caribbean origin), digoxin, and cardiac resynchronisation therapy.",
    "Side effects: phosphenes (luminous visual disturbances), bradycardia and AF. Avoid with strong CYP3A4 inhibitors.",
    "Rate-limiting calcium channel blockers (diltiazem, verapamil) are negatively inotropic and should be avoided in HFrEF."
  ],
  why:[
    "Diltiazem is negatively inotropic and should be avoided in HFrEF.",
    "Digoxin is an option, but ivabradine specifically targets a high sinus rate when beta-blockers are maxed.",
    "Amlodipine has no prognostic benefit in heart failure.",
    "",
    "Flecainide is contraindicated in structural heart disease."
  ],
  key:"HFrEF (LVEF 35% or less) in sinus rhythm with HR 75 bpm or more despite maximum tolerated beta-blocker: consider ivabradine (specialist). Avoid rate-limiting CCBs.",
  ref:"NICE TA267 Ivabradine for chronic heart failure; NICE NG106"
},
{
  topic:"Switching to sacubitril/valsartan",
  stem:"A 61-year-old woman with HFrEF (LVEF 32%) remains in NYHA class II-III despite ramipril 10 mg daily, bisoprolol, eplerenone and empagliflozin. Her heart failure specialist plans to switch ramipril to sacubitril/valsartan. She asks if she can take her last ramipril tonight and start the new tablet tomorrow morning.",
  lead:"What is the correct advice?",
  options:[
    "Yes, start the morning after the last ramipril dose",
    "Stop ramipril at least 36 hours before starting sacubitril/valsartan",
    "Take both together for a week, then stop ramipril",
    "Stop ramipril 7 days before",
    "Switch to losartan first for 4 weeks"
  ],
  answer:1,
  explain:[
    "Sacubitril/valsartan combines a neprilysin inhibitor (sacubitril) with an angiotensin II receptor blocker. Neprilysin breaks down natriuretic peptides and bradykinin.",
    "NICE TA388: recommended for symptomatic chronic heart failure (NYHA II-IV) with LVEF of 35% or less in people already taking a stable dose of an ACE inhibitor or ARB. It is started by a heart failure specialist.",
    "Combining an ACE inhibitor with neprilysin inhibition greatly increases bradykinin, causing a high risk of angioedema. The ACE inhibitor must be stopped at least 36 hours before starting sacubitril/valsartan (no washout is needed when switching from an ARB).",
    "Never give sacubitril/valsartan with an ACE inhibitor or another ARB, or with a history of angioedema.",
    "Monitor BP (hypotension is common), potassium and renal function. BNP rises on treatment because neprilysin breaks it down, so use NT-proBNP for monitoring."
  ],
  why:[
    "This doesn't allow the 36-hour washout, risking angioedema.",
    "",
    "Co-administration is contraindicated (angioedema).",
    "A 7-day gap is unnecessarily long and leaves her untreated.",
    "This step isn't needed."
  ],
  key:"Switching from an ACE inhibitor to sacubitril/valsartan: stop the ACE inhibitor at least 36 hours first (angioedema risk). Never combine them.",
  ref:"NICE TA388 Sacubitril valsartan for treating heart failure; NICE NG106"
},
{
  topic:"Amiodarone: thyroid monitoring",
  stem:"A 72-year-old man has taken amiodarone for 14 months for recurrent ventricular tachycardia (he also has an ICD). He reports tiredness, weight gain and feeling cold. TSH is 18 mU/L and free T4 is low.",
  lead:"What is the most appropriate management?",
  options:[
    "Stop amiodarone immediately and start carbimazole",
    "Start carbimazole",
    "Radioactive iodine",
    "No treatment, as this is expected",
    "Start levothyroxine, and continue amiodarone if it is still needed for his arrhythmia"
  ],
  answer:4,
  explain:[
    "Amiodarone is iodine-rich and structurally similar to thyroid hormone. It can cause hypothyroidism (commoner in iodine-sufficient areas) or hyperthyroidism (type 1: iodine-induced excess synthesis; type 2: destructive thyroiditis).",
    "Amiodarone-induced hypothyroidism is treated with levothyroxine. Amiodarone can usually be continued if it is needed for a life-threatening arrhythmia.",
    "Amiodarone monitoring: baseline TFTs, LFTs, U&E and chest X-ray, then TFTs and LFTs every 6 months. Check potassium and magnesium, and review for lung and eye problems.",
    "Other adverse effects: pulmonary fibrosis or pneumonitis, liver toxicity, corneal microdeposits (common, usually harmless) and optic neuropathy, photosensitivity and slate-grey skin, peripheral neuropathy, bradycardia and QT prolongation.",
    "Interactions: it increases warfarin and digoxin levels (reduce doses), and raises the risk of myopathy with simvastatin. Its very long half-life means effects persist for months after stopping."
  ],
  why:[
    "He is hypothyroid, not hyperthyroid, and stopping amiodarone may be unsafe.",
    "Carbimazole treats hyperthyroidism.",
    "Radioactive iodine treats hyperthyroidism and is ineffective after iodine loading.",
    "Symptomatic hypothyroidism needs treatment.",
    ""
  ],
  key:"Amiodarone-induced hypothyroidism: levothyroxine, continuing amiodarone if needed. Monitor TFTs and LFTs 6-monthly; watch for lung fibrosis, eye and skin effects, and drug interactions.",
  ref:"BNF amiodarone monitoring; NICE CKS"
},
{
  topic:"Apixaban dose in atrial fibrillation",
  stem:"An 82-year-old woman with non-valvular atrial fibrillation (CHA2DS2-VASc 5) is starting apixaban. She weighs 58 kg, and her serum creatinine is 98 µmol/L (creatinine clearance 38 mL/min). She has no other relevant interacting medicines.",
  lead:"What is the correct apixaban dose?",
  options:[
    "2.5 mg twice daily",
    "5 mg twice daily",
    "10 mg twice daily for 7 days, then 5 mg twice daily",
    "5 mg once daily",
    "Apixaban is contraindicated"
  ],
  answer:0,
  explain:[
    "Apixaban for stroke prevention in non-valvular AF is 5 mg twice daily.",
    "Reduce to 2.5 mg twice daily if 2 or more of: age 80 or over, weight 60 kg or less, or serum creatinine 133 µmol/L or more. Also use 2.5 mg twice daily if creatinine clearance is 15-29 mL/min. Here she meets 2 criteria (age and weight).",
    "Calculate creatinine clearance (Cockcroft-Gault, using actual body weight) for DOAC dosing, rather than eGFR. Avoid DOACs if creatinine clearance is under 15 mL/min.",
    "The 10 mg twice daily loading regimen is for treating VTE, not for AF.",
    "Before starting: check FBC, U&E, LFTs and clotting, assess bleeding risk (ORBIT), and review interacting drugs (e.g. strong CYP3A4 and P-gp inhibitors or inducers). Review renal function at least annually (more often if impaired)."
  ],
  why:[
    "",
    "She meets 2 dose-reduction criteria.",
    "That is the VTE treatment loading regimen.",
    "Apixaban is given twice daily.",
    "Her renal function allows apixaban."
  ],
  key:"Apixaban in AF: 5 mg twice daily; reduce to 2.5 mg twice daily if 2 of: age 80 or over, weight 60 kg or less, creatinine 133 µmol/L or more (or CrCl 15-29). Use Cockcroft-Gault.",
  ref:"Apixaban SmPC; NICE NG196 Atrial fibrillation"
},
{
  topic:"'Pill-in-the-pocket' for paroxysmal AF",
  stem:"A 42-year-old man has paroxysmal atrial fibrillation with episodes about every 3-4 months, lasting a few hours, causing palpitations but no syncope. Echocardiogram is normal, with no valve disease, and he has no ischaemic heart disease. His systolic BP is 130 mmHg. He wants a treatment he can take only when an episode happens. CHA2DS2-VASc is 0.",
  lead:"Which approach is most appropriate?",
  options:[
    "Regular amiodarone",
    "Long-term apixaban",
    "A 'pill-in-the-pocket' strategy with oral flecainide, taken at the onset of an episode",
    "Regular digoxin",
    "No treatment and no follow-up"
  ],
  answer:2,
  explain:[
    "NICE NG196: consider a 'pill-in-the-pocket' strategy for people with paroxysmal AF who have infrequent episodes, no history of left ventricular dysfunction or valvular or ischaemic heart disease, a systolic BP over 100 mmHg and resting heart rate over 70 bpm, and who can understand how and when to take the medicine.",
    "Flecainide is a class Ic antiarrhythmic used for this. The first dose is often supervised in hospital. Many specialists give a beta-blocker or calcium channel blocker alongside, to avoid 1:1 conduction if the rhythm converts to atrial flutter.",
    "Flecainide is contraindicated in structural or ischaemic heart disease: the CAST trial showed increased mortality after MI.",
    "Anticoagulation depends on stroke risk, not on whether AF is paroxysmal or persistent. CHA2DS2-VASc 0 in a man needs no anticoagulation.",
    "Catheter ablation is an option for symptomatic paroxysmal AF if antiarrhythmics fail or aren't tolerated, or as first-line in selected people."
  ],
  why:[
    "Regular amiodarone has significant toxicity and isn't needed for infrequent episodes.",
    "CHA2DS2-VASc 0 in a man doesn't need anticoagulation.",
    "",
    "Digoxin doesn't terminate AF and isn't effective in paroxysmal AF.",
    "Symptomatic AF warrants a management plan."
  ],
  key:"Infrequent paroxysmal AF in a structurally normal heart: consider 'pill-in-the-pocket' flecainide. Never use it with ischaemic or structural heart disease. Anticoagulate by CHA2DS2-VASc.",
  ref:"NICE NG196 Atrial fibrillation: diagnosis and management"
},
{
  topic:"Accelerated idioventricular rhythm after reperfusion",
  stem:"A 58-year-old man had primary PCI to his right coronary artery for an inferior STEMI 2 hours ago. The monitor now shows a regular broad-complex rhythm at 78 bpm, with occasional fusion beats, lasting a few minutes at a time. He is pain-free, with BP 124/76 mmHg, and feels well.",
  lead:"What is the most appropriate management?",
  options:[
    "Observe: this is usually a benign reperfusion rhythm needing no treatment",
    "Synchronised DC cardioversion",
    "IV amiodarone 300 mg",
    "IV lidocaine",
    "Emergency repeat angiography"
  ],
  answer:0,
  explain:[
    "Accelerated idioventricular rhythm (AIVR) is a regular, broad-complex ventricular rhythm at 50-110 bpm (faster than the normal ventricular escape rate but slower than VT). It is common after reperfusion of an occluded coronary artery and is regarded as a marker of reperfusion.",
    "Features: regular broad complexes, often with fusion and capture beats, competing with sinus rhythm. Patients are usually haemodynamically stable.",
    "It is usually benign and self-limiting, so no treatment is needed. Observe on cardiac monitoring and correct potassium and magnesium.",
    "Antiarrhythmics can cause asystole by suppressing the only active pacemaker if sinus activity is slow.",
    "Distinguish from VT (rate over 100-120 bpm, often unstable), which needs treatment. Atropine may help if AIVR results from sinus bradycardia and causes symptoms."
  ],
  why:[
    "",
    "Cardioversion isn't indicated for a stable, benign rhythm.",
    "Antiarrhythmics can suppress the escape focus and cause asystole.",
    "Lidocaine isn't needed and risks suppressing the rhythm.",
    "AIVR suggests successful reperfusion; he is pain-free and stable."
  ],
  key:"Regular broad-complex rhythm at 50-110 bpm after reperfusion in a stable patient: accelerated idioventricular rhythm. Benign, so observe; don't give antiarrhythmics.",
  ref:"ESC STEMI guidelines; Resuscitation Council UK"
},
{
  topic:"Ventricular ectopics in a young adult",
  stem:"A 24-year-old woman has a 'missed beat' or 'thump' feeling in her chest several times a day, worse when resting and after coffee. She has no chest pain, syncope or breathlessness, exercises without problems, and has no family history of sudden death. A 12-lead ECG is normal apart from isolated monomorphic ventricular ectopics. Electrolytes and thyroid function are normal.",
  lead:"What is the most appropriate management?",
  options:[
    "Start amiodarone",
    "Refer for an ICD",
    "Start flecainide",
    "Reassure, advise reducing caffeine and alcohol, and consider an echocardiogram or Holter if frequent or symptoms persist",
    "Advise stopping all exercise"
  ],
  answer:3,
  explain:[
    "Ventricular ectopics (premature ventricular complexes) are very common and usually benign in people with structurally normal hearts. They are often felt as a missed or extra beat, and can be worse at rest.",
    "Initial assessment: history and examination, 12-lead ECG, and bloods (potassium, magnesium, calcium, thyroid function, FBC). Ask about red flags: syncope, exertional symptoms, a family history of sudden cardiac death or inherited cardiac disease, and signs of structural heart disease.",
    "Ambulatory ECG monitoring and echocardiography are reasonable for frequent ectopics (a high burden, over about 10% of beats, can cause cardiomyopathy) or if any concerning features are present.",
    "Management: reassurance, and reducing triggers (caffeine, alcohol, nicotine, stimulants, sleep deprivation). Beta-blockers can help if symptoms are troublesome. Catheter ablation is for frequent symptomatic or cardiomyopathy-causing ectopics.",
    "Refer if there are red flags, polymorphic or exercise-induced ectopics, or abnormal ECG features (e.g. long QT, Brugada pattern, pre-excitation)."
  ],
  why:[
    "Amiodarone is inappropriate for benign ectopics.",
    "An ICD isn't indicated.",
    "Flecainide isn't needed for benign ectopics.",
    "",
    "Exercise doesn't need to stop with benign ectopics and no red flags."
  ],
  key:"Isolated ventricular ectopics with a normal ECG and no red flags in a young adult: reassure and reduce triggers; echo or Holter if frequent. Refer if syncope, exertional symptoms or family history.",
  ref:"NICE CKS Palpitations; BHRS / Arrhythmia Alliance guidance"
},
{
  topic:"Driving after pacemaker insertion",
  stem:"A 74-year-old woman had a dual-chamber pacemaker fitted yesterday for complete heart block that caused syncope. She holds a car licence (group 1) and asks when she can drive again.",
  lead:"What is the DVLA advice?",
  options:[
    "She can drive immediately",
    "She must not drive for 6 months",
    "She must not drive for 1 week, and can then drive if there are no other disqualifying conditions",
    "She must not drive for 4 weeks",
    "She must surrender her licence permanently"
  ],
  answer:2,
  explain:[
    "DVLA (group 1, car and motorcycle): after pacemaker implantation, don't drive for 1 week. She can then drive provided there are no other disqualifying conditions, and she doesn't need to notify the DVLA in most cases.",
    "Group 2 (bus and lorry): don't drive for 6 weeks after implantation, and the DVLA must be notified.",
    "ICD (group 1): 6 months off driving after implantation for secondary prevention (after a ventricular arrhythmia), and 1 month after a prophylactic ICD. Group 2 licences are permanently refused with an ICD.",
    "Other cardiac examples: after ACS treated with successful PCI, 1 week (group 1); after CABG, 4 weeks.",
    "Patients have a legal duty to tell the DVLA about notifiable conditions. Doctors should advise them, and may disclose to the DVLA if a patient continues to drive when unsafe (GMC guidance)."
  ],
  why:[
    "There is a 1-week restriction after implantation.",
    "6 months applies after a secondary prevention ICD.",
    "",
    "4 weeks applies after CABG.",
    "Pacemakers don't permanently disqualify driving."
  ],
  key:"DVLA group 1: pacemaker, 1 week off driving; ICD for secondary prevention, 6 months; ACS with successful PCI, 1 week; CABG, 4 weeks.",
  ref:"DVLA Assessing fitness to drive: cardiovascular disorders"
},
{
  topic:"HOCM murmur: dynamic manoeuvres",
  stem:"A 19-year-old footballer is referred after a pre-participation screen. He has an ejection systolic murmur loudest at the left lower sternal edge, which doesn't radiate to the carotids. His ECG shows deep T-wave inversion and voltage criteria for left ventricular hypertrophy. His uncle died suddenly at 35.",
  lead:"Which manoeuvre would be expected to make his murmur louder?",
  options:[
    "Squatting",
    "Sustained handgrip",
    "Passive leg raising",
    "Lying supine",
    "Valsalva manoeuvre (or standing up from squatting)"
  ],
  answer:4,
  explain:[
    "Hypertrophic cardiomyopathy (HCM) is usually autosomal dominant (sarcomere protein mutations, e.g. MYH7, MYBPC3). Asymmetric septal hypertrophy can cause left ventricular outflow tract obstruction (HOCM), with systolic anterior motion of the mitral valve.",
    "The murmur is ejection systolic at the left sternal edge. Unlike aortic stenosis, it gets louder when LV volume falls (reduced preload or afterload): Valsalva and standing. It gets quieter when LV volume rises: squatting, handgrip and passive leg raising.",
    "ECG: LVH, deep T-wave inversion and pathological Q waves. Diagnosis: echocardiography and cardiac MRI. Screen first-degree relatives (ECG and echo, with genetic testing).",
    "Management: avoid dehydration and competitive high-intensity sport where advised; beta-blockers or verapamil for symptoms; mavacamten (NICE TA) for symptomatic obstructive HCM; septal reduction for refractory obstruction; ICD if at high risk of sudden cardiac death (ESC HCM risk-SCD score).",
    "Avoid vasodilators (nitrates, dihydropyridines) and high-dose diuretics, which worsen obstruction."
  ],
  why:[
    "Squatting increases preload and afterload, which softens the murmur.",
    "Handgrip increases afterload, which softens the murmur.",
    "Leg raising increases preload, which softens the murmur.",
    "Lying supine increases venous return, which softens the murmur.",
    ""
  ],
  key:"HOCM murmur gets louder with Valsalva and standing (less preload) and quieter with squatting and handgrip, the opposite of aortic stenosis. Screen relatives; assess SCD risk for an ICD.",
  ref:"ESC Guidelines on cardiomyopathies (2023)"
},
{
  topic:"Early prosthetic valve endocarditis",
  stem:"A 69-year-old man had a mechanical aortic valve replacement 6 weeks ago. He now has fevers, rigors and malaise. Three sets of blood cultures grow a coagulase-negative staphylococcus. Transoesophageal echo shows a vegetation on the prosthetic valve and a small paravalvular leak.",
  lead:"Which organism is the most likely cause?",
  options:[
    "Streptococcus viridans (oral streptococci)",
    "Staphylococcus epidermidis",
    "Enterococcus faecalis",
    "Coxiella burnetii",
    "Streptococcus gallolyticus"
  ],
  answer:1,
  explain:[
    "Prosthetic valve endocarditis (PVE) is classified as early (within 1 year of surgery, especially within 2 months) or late (more than 1 year).",
    "Early PVE is usually acquired peri-operatively. The commonest organisms are coagulase-negative staphylococci (especially Staphylococcus epidermidis) and Staphylococcus aureus; also Gram-negatives and fungi.",
    "Late PVE resembles native valve endocarditis: oral streptococci, S. aureus and enterococci.",
    "Management: TOE for diagnosis, prolonged IV antibiotics guided by microbiology. Empirical treatment for PVE (e.g. vancomycin, gentamicin and rifampicin per BSAC guidance), and early discussion with cardiothoracic surgeons.",
    "PVE often needs redo valve surgery, especially with staphylococcal infection, valve dehiscence, paravalvular abscess, heart failure or persistent bacteraemia. Mortality is high."
  ],
  why:[
    "Oral streptococci are typical of native valve or late PVE.",
    "",
    "Enterococci are more typical of older patients after GU or GI procedures, or of late PVE.",
    "Coxiella causes culture-negative endocarditis.",
    "S. gallolyticus is associated with colorectal neoplasia."
  ],
  key:"Endocarditis within 2 months (to a year) of valve surgery: coagulase-negative staphylococci (S. epidermidis) and S. aureus. Late PVE resembles native valve organisms. Often needs redo surgery.",
  ref:"ESC Guidelines for the management of endocarditis (2023); BSAC endocarditis guidance"
},
{
  topic:"Cardiac rehabilitation after MI",
  stem:"A 78-year-old woman is about to be discharged 4 days after an NSTEMI treated with PCI. She has mild arthritis and says she doesn't think rehabilitation classes are meant for someone her age. She is otherwise independent.",
  lead:"What is the most appropriate advice?",
  options:[
    "She is too old to benefit, so don't refer",
    "Only refer if she has a further event",
    "Refer only if she has heart failure",
    "Advise bed rest for 6 weeks",
    "Offer cardiac rehabilitation regardless of age: an exercise, education, lifestyle and psychological programme, starting before discharge, with a first session within 10 days"
  ],
  answer:4,
  explain:[
    "Cardiac rehabilitation reduces cardiovascular mortality and readmissions and improves quality of life after MI.",
    "NICE NG185: offer cardiac rehabilitation to all people after MI (including NSTEMI and after PCI or CABG), regardless of age, sex, ethnicity or comorbidity. Start it as soon as possible, ideally before discharge, and invite the person to a session within 10 days of discharge.",
    "Programmes include exercise training, health education, stress management and psychological support, lifestyle advice (smoking cessation, diet, alcohol, weight), and medication adherence.",
    "Encourage uptake by addressing barriers (transport, timing, culture, language, home or digital options). Many people with mobility problems can take part with adapted exercise.",
    "Also give advice on returning to work, driving (DVLA), sexual activity (usually once comfortable, about 4 weeks after MI) and secondary prevention medicines."
  ],
  why:[
    "Older adults benefit, and age isn't a barrier.",
    "Rehabilitation should be offered after the first event.",
    "It is offered after MI regardless of heart failure.",
    "Prolonged bed rest is harmful; early mobilisation is encouraged.",
    ""
  ],
  key:"Offer cardiac rehabilitation to everyone after MI regardless of age: start before discharge and invite to a session within 10 days. It reduces mortality and readmissions.",
  ref:"NICE NG185 Acute coronary syndromes"
},
{
  topic:"PDE5 inhibitors and nitrates",
  stem:"A 59-year-old man is reviewed 3 months after an MI. He is stable and pain-free on aspirin, ticagrelor, atorvastatin, bisoprolol, ramipril and isosorbide mononitrate, with GTN spray as needed. He has erectile dysfunction and asks for sildenafil.",
  lead:"What is the most appropriate advice?",
  options:[
    "Prescribe sildenafil 100 mg",
    "Prescribe tadalafil instead",
    "Don't prescribe a PDE5 inhibitor while he takes nitrates (including GTN), because of the risk of severe hypotension; review whether the nitrate is needed or consider alternatives",
    "Prescribe sildenafil and stop his beta-blocker",
    "Tell him sexual activity is unsafe after MI"
  ],
  answer:2,
  explain:[
    "Phosphodiesterase-5 (PDE5) inhibitors (sildenafil, tadalafil, vardenafil, avanafil) enhance nitric oxide-mediated vasodilatation. Combined with nitrates (GTN, isosorbide mononitrate or dinitrate) or nicorandil, they cause profound, potentially fatal hypotension. The combination is contraindicated.",
    "Patients taking PDE5 inhibitors who develop chest pain must not use GTN within 24 hours of sildenafil or vardenafil, or within 48 hours of tadalafil, and emergency staff should be told.",
    "NICE NG185: after MI, reassure patients that sexual activity isn't associated with increased risk and can resume once they feel comfortable (usually about 4 weeks after MI). PDE5 inhibitors may be considered after MI if the patient isn't taking nitrates or nicorandil and is stable.",
    "Here: review whether the long-acting nitrate is still needed (he is pain-free), with cardiology input, or consider non-PDE5 options.",
    "Erectile dysfunction is common after MI and may relate to vascular disease, beta-blockers or anxiety."
  ],
  why:[
    "PDE5 inhibitors with nitrates cause severe hypotension.",
    "Tadalafil is also contraindicated with nitrates, for even longer.",
    "",
    "Stopping the beta-blocker doesn't remove the nitrate interaction.",
    "Sexual activity can usually resume once comfortable."
  ],
  key:"PDE5 inhibitors (sildenafil, tadalafil) are contraindicated with nitrates or nicorandil (severe hypotension). After MI, sexual activity can resume once comfortable.",
  ref:"NICE NG185 Acute coronary syndromes; BNF"
},
{
  topic:"Inclisiran after MI",
  stem:"A 57-year-old man had an MI a year ago. He takes atorvastatin 80 mg daily and ezetimibe 10 mg daily, with good adherence. His LDL cholesterol remains 2.9 mmol/L (non-HDL 3.6 mmol/L). He doesn't have familial hypercholesterolaemia.",
  lead:"Which lipid-lowering option is most appropriate to consider next?",
  options:[
    "Inclisiran (a twice-yearly siRNA injection after loading doses)",
    "Add simvastatin",
    "Add omega-3 fatty acid supplements",
    "Switch atorvastatin to pravastatin",
    "Add fenofibrate"
  ],
  answer:0,
  explain:[
    "NICE NG238: for secondary prevention, aim for LDL cholesterol of 2.0 mmol/L or less (or non-HDL 2.6 mmol/L or less). Use a high-intensity statin first (atorvastatin 80 mg), then add ezetimibe if the target isn't met.",
    "NICE TA733: inclisiran is recommended for people with a history of cardiovascular events whose LDL remains 2.6 mmol/L or more despite maximum tolerated lipid-lowering therapy. It is given as a subcutaneous injection initially, at 3 months, then every 6 months.",
    "PCSK9 monoclonal antibodies (alirocumab, evolocumab) are alternatives at higher LDL thresholds per NICE TAs. Bempedoic acid with ezetimibe is an option for people who can't take statins.",
    "Inclisiran is a small interfering RNA that reduces hepatic PCSK9 production, increasing LDL receptor recycling and lowering LDL by about 50%.",
    "Don't combine statins. Omega-3 supplements and fibrates aren't recommended for cardiovascular prevention (icosapent ethyl is an exception for raised triglycerides per NICE TA805)."
  ],
  why:[
    "",
    "Statins aren't combined.",
    "Omega-3 supplements aren't recommended for prevention.",
    "Pravastatin is less potent.",
    "Fibrates aren't recommended for CVD prevention."
  ],
  key:"Secondary prevention: target LDL 2.0 mmol/L or less. High-intensity statin, then add ezetimibe; if LDL is still 2.6 or more, consider inclisiran (or a PCSK9 antibody).",
  ref:"NICE NG238 Cardiovascular disease: risk assessment and reduction; NICE TA733 Inclisiran"
},
{
  topic:"Postural tachycardia syndrome",
  stem:"A 22-year-old woman has had light-headedness, palpitations, fatigue and 'brain fog' on standing since a viral illness 6 months ago. Lying, her HR is 68 bpm and BP 112/72 mmHg. After 10 minutes standing, HR is 112 bpm and BP 108/70 mmHg, and she feels unwell. ECG, FBC, TFTs and a 24-hour tape are normal apart from sinus tachycardia on standing.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Orthostatic hypotension",
    "Inappropriate sinus tachycardia",
    "Vasovagal syncope",
    "Postural tachycardia syndrome (PoTS)",
    "Supraventricular tachycardia"
  ],
  answer:3,
  explain:[
    "Postural tachycardia syndrome is a form of orthostatic intolerance: a sustained heart rate increase of 30 bpm or more (40 or more in people aged 12-19) within 10 minutes of standing or head-up tilt, without orthostatic hypotension, with symptoms of orthostatic intolerance.",
    "It is commonest in young women and may follow viral illness, and is associated with joint hypermobility syndromes. Symptoms: light-headedness, palpitations, fatigue, cognitive difficulty, tremor and exercise intolerance.",
    "Diagnosis: an active stand test (or tilt-table test) and exclusion of other causes (dehydration, anaemia, hyperthyroidism, medications, deconditioning).",
    "Management: education, increased fluids (2-3 L a day) and salt intake (if no contraindication), compression garments, gradual reconditioning exercise (starting recumbent), and avoiding triggers. Specialist drugs include midodrine, fludrocortisone, ivabradine and low-dose beta-blockers.",
    "Orthostatic hypotension, by contrast, is a fall in systolic BP of 20 mmHg or more (or diastolic 10 mmHg or more) within 3 minutes of standing."
  ],
  why:[
    "Her BP doesn't fall significantly.",
    "Inappropriate sinus tachycardia is a raised resting rate, not mainly postural.",
    "She hasn't lost consciousness, and there is no vasovagal prodrome and recovery pattern.",
    "",
    "Sinus tachycardia on standing isn't SVT."
  ],
  key:"HR rise of 30 bpm or more within 10 minutes of standing without a BP fall, in a young woman after a viral illness: PoTS. Fluids, salt, compression and reconditioning; specialist drugs.",
  ref:"NICE CKS Postural tachycardia syndrome; Heart Rhythm Society consensus"
},
{
  topic:"Syncope on turning the head",
  stem:"An 80-year-old man has had three episodes of sudden collapse with brief loss of consciousness over 6 months: once when looking up and over his shoulder while reversing his car, and once while shaving. He recovers quickly. ECG and echo are normal. Carotid sinus massage with ECG monitoring causes 5 seconds of asystole and reproduces his symptoms.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Vasovagal syncope",
    "Carotid sinus hypersensitivity (cardioinhibitory)",
    "Vertebrobasilar TIA",
    "Epilepsy",
    "Subclavian steal syndrome"
  ],
  answer:1,
  explain:[
    "Carotid sinus hypersensitivity is an exaggerated baroreceptor response to carotid sinus stimulation (head turning, tight collars, shaving), causing bradycardia or asystole (cardioinhibitory) and/or a fall in BP (vasodepressor). It mainly affects older men and is a cause of unexplained falls and syncope.",
    "Diagnosis: carotid sinus massage with ECG and BP monitoring (avoid with a carotid bruit, recent TIA or stroke, or recent MI). A positive test is a pause of 3 seconds or more and/or a systolic BP fall of 50 mmHg or more, reproducing symptoms.",
    "Management: avoid triggers (tight collars, sudden head movements). For cardioinhibitory carotid sinus syndrome with recurrent syncope, dual-chamber pacing is recommended.",
    "Vasodepressor forms respond less well to pacing; measures include stopping vasodilators and increasing fluids.",
    "NICE CG109: refer people with transient loss of consciousness and red flags (ECG abnormality, heart failure, exertional syncope, family history of sudden death) for urgent cardiovascular assessment."
  ],
  why:[
    "Vasovagal syncope has a prodrome and situational triggers such as standing, pain or emotion, typically in younger people.",
    "",
    "A TIA doesn't cause brief loss of consciousness reproducibly with carotid massage.",
    "Rapid recovery and the clear trigger suggest a cardiovascular cause.",
    "Subclavian steal causes symptoms with arm exercise."
  ],
  key:"Older man with syncope on head turning or shaving and asystole of 3 seconds or more on carotid sinus massage: carotid sinus hypersensitivity. Dual-chamber pacing for the cardioinhibitory type.",
  ref:"ESC Guidelines on syncope (2018); NICE CG109 Transient loss of consciousness"
},
{
  topic:"Transthyretin cardiac amyloidosis",
  stem:"An 81-year-old man has progressive breathlessness and ankle swelling. He had bilateral carpal tunnel release 8 years ago and has lumbar spinal stenosis. ECG shows low QRS voltages, yet echocardiography shows marked concentric left ventricular wall thickening with a preserved ejection fraction and a 'sparkling' myocardium. Troponin is persistently mildly raised. Serum free light chains and immunofixation are normal.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Hypertensive heart disease",
    "Hypertrophic cardiomyopathy",
    "Transthyretin (ATTR) cardiac amyloidosis",
    "Constrictive pericarditis",
    "Aortic stenosis"
  ],
  answer:2,
  explain:[
    "Cardiac amyloidosis is infiltration of the myocardium by amyloid fibrils, causing restrictive cardiomyopathy and HFpEF. The main types are AL (light chain, from a plasma cell dyscrasia) and ATTR (transthyretin: wild-type in older men, or hereditary variants such as V122I, common in people of West African ancestry).",
    "Clues: HFpEF in an older man, bilateral carpal tunnel syndrome (often years before), lumbar spinal stenosis, biceps tendon rupture, intolerance of antihypertensives, AV block, and low ECG voltages despite thick ventricular walls on echo.",
    "Investigations: echo (thick walls, apical sparing of longitudinal strain), cardiac MRI (diffuse late gadolinium enhancement), and bone scintigraphy (Tc-99m DPD or PYP). Grade 2-3 uptake with no evidence of a monoclonal protein (normal serum free light chains, and serum and urine immunofixation) is diagnostic of ATTR without biopsy.",
    "Management: careful diuretics, avoiding digoxin and rate-limiting drugs where possible, and disease-modifying therapy such as tafamidis (a transthyretin stabiliser) per NICE TA, under the National Amyloidosis Centre. Genetic testing for hereditary ATTR.",
    "AL amyloidosis needs urgent haematology treatment (chemotherapy)."
  ],
  why:[
    "Hypertensive LVH usually shows high ECG voltages.",
    "HCM usually shows high voltages and asymmetric septal hypertrophy in younger people.",
    "",
    "Constriction doesn't cause thick ventricular walls.",
    "There is no valvular stenosis described."
  ],
  key:"HFpEF with thick LV walls but low ECG voltages, a history of carpal tunnel and raised troponin in an older man: ATTR cardiac amyloidosis. DPD scintigraphy plus normal light chains; tafamidis.",
  ref:"ESC position statement on cardiac amyloidosis; National Amyloidosis Centre guidance"
},
{
  topic:"Cardiac sarcoidosis",
  stem:"A 38-year-old woman presents with dizziness and a syncopal episode. ECG shows complete heart block. She has had a dry cough and tender red shin nodules in the past year. Chest X-ray shows bilateral hilar lymphadenopathy, and serum ACE is raised. Cardiac MRI shows patchy late gadolinium enhancement in the basal septum.",
  lead:"What is the most likely cause of her heart block?",
  options:[
    "Lyme carditis",
    "Idiopathic degenerative conduction disease",
    "Hypothyroidism",
    "Congenital heart block",
    "Cardiac sarcoidosis"
  ],
  answer:4,
  explain:[
    "Cardiac sarcoidosis is granulomatous infiltration of the myocardium. It often affects the basal septum and conduction system, causing AV block, ventricular arrhythmias, sudden cardiac death and heart failure.",
    "Suspect it in a young or middle-aged adult (under 60) with unexplained high-grade AV block or VT, especially with systemic sarcoidosis (hilar lymphadenopathy, erythema nodosum, uveitis, raised ACE or calcium).",
    "Investigations: cardiac MRI (patchy late gadolinium enhancement, often basal septal or subepicardial) and FDG-PET (active inflammation). Endomyocardial biopsy has low sensitivity due to patchy involvement.",
    "Management: immunosuppression (corticosteroids, with steroid-sparing agents such as methotrexate) for active inflammation, and devices. A pacemaker for AV block often needs an ICD given the risk of ventricular arrhythmias.",
    "Unexplained AV block in a younger adult also warrants consideration of Lyme disease (travel or tick exposure), myocarditis, and inherited conduction disease."
  ],
  why:[
    "Lyme carditis needs tick exposure, with erythema migrans, and doesn't explain hilar nodes and raised ACE.",
    "Degenerative conduction disease is usually in older people.",
    "Hypothyroidism causes bradycardia but not complete heart block with granulomatous disease.",
    "Congenital heart block presents in infancy (maternal anti-Ro).",
    ""
  ],
  key:"Complete heart block in a younger adult with hilar nodes, erythema nodosum and raised ACE: cardiac sarcoidosis. Cardiac MRI or FDG-PET; steroids plus a device (often an ICD).",
  ref:"HRS consensus on cardiac sarcoidosis; BTS sarcoidosis guidance"
},
{
  topic:"Left ventricular thrombus after anterior MI",
  stem:"A 63-year-old man had primary PCI with a stent to his left anterior descending artery for an anterior STEMI 4 days ago. Echocardiogram shows an akinetic apex with a 1.5 cm mobile apical thrombus. He is in sinus rhythm and has no history of bleeding.",
  lead:"What is the most appropriate additional treatment?",
  options:[
    "No additional treatment, as antiplatelets are enough",
    "Oral anticoagulation (e.g. warfarin or a DOAC per local policy) for about 3-6 months, with antiplatelet therapy, keeping the duration of combined therapy as short as possible",
    "Thrombolysis",
    "Surgical thrombectomy",
    "Increase aspirin to 300 mg daily"
  ],
  answer:1,
  explain:[
    "Left ventricular thrombus is a complication of large anterior MIs with apical akinesis or aneurysm, especially with delayed reperfusion. It carries a risk of systemic embolism (stroke, limb ischaemia).",
    "Diagnosis: echocardiography (with contrast if needed). Cardiac MRI is the most sensitive test.",
    "Management: oral anticoagulation (warfarin, or a DOAC in many centres) typically for 3-6 months, with repeat imaging to confirm resolution. It is given with antiplatelet therapy after PCI, but the duration of triple therapy is minimised (often anticoagulant plus clopidogrel after a short period) to limit bleeding.",
    "Use a PPI for gastroprotection while on combined therapy.",
    "Thrombolysis and surgery aren't used for LV thrombus."
  ],
  why:[
    "Antiplatelets alone don't adequately prevent embolism from LV thrombus.",
    "",
    "Thrombolysis risks embolisation and bleeding.",
    "Surgery isn't indicated for LV thrombus.",
    "Higher-dose aspirin doesn't treat thrombus."
  ],
  key:"LV thrombus after anterior MI: oral anticoagulation for 3-6 months with antiplatelet therapy (minimise triple therapy and use a PPI), and re-image to confirm resolution.",
  ref:"ESC Guidelines for the management of acute coronary syndromes (2023)"
},
{
  topic:"Infective endocarditis: indication for urgent surgery",
  stem:"A 52-year-old man with Staphylococcus aureus native aortic valve endocarditis has been on IV flucloxacillin for 5 days. He becomes acutely breathless with bibasal crackles, a new loud early diastolic murmur, and a collapsing pulse. TOE shows severe aortic regurgitation with an aortic root abscess.",
  lead:"What is the most appropriate management?",
  options:[
    "Continue IV antibiotics and review in a week",
    "Add gentamicin and continue medical therapy",
    "Switch to oral antibiotics",
    "Urgent cardiac surgery (valve replacement and debridement of the abscess) alongside antibiotics",
    "Insert a permanent pacemaker only"
  ],
  answer:3,
  explain:[
    "Most endocarditis is treated medically with prolonged IV antibiotics. About half of patients need surgery.",
    "Indications for surgery (ESC): heart failure (from severe regurgitation, obstruction or fistula), uncontrolled infection (abscess, false aneurysm, fistula, enlarging vegetation, persistent bacteraemia despite appropriate antibiotics, or fungal or multiresistant organisms), and prevention of embolism (large vegetations, especially over 10 mm with an embolic event).",
    "Heart failure from acute aortic regurgitation is an indication for emergency or urgent surgery. Aortic root abscess indicates uncontrolled local infection.",
    "Aortic root abscess may also cause new conduction abnormalities (e.g. prolonged PR or AV block), so do serial ECGs.",
    "Antibiotics continue after surgery; involve an endocarditis team (cardiology, cardiac surgery, microbiology)."
  ],
  why:[
    "Delay risks death from heart failure and uncontrolled infection.",
    "Gentamicin isn't routinely added for native valve S. aureus, and he needs surgery.",
    "Oral therapy is inappropriate for complicated endocarditis.",
    "",
    "A pacemaker doesn't address the regurgitation or abscess."
  ],
  key:"Endocarditis surgery indications: heart failure (acute severe regurgitation), uncontrolled infection (abscess, persistent bacteraemia, fungal), and embolic risk (large vegetations). Root abscess plus acute AR means urgent surgery.",
  ref:"ESC Guidelines for the management of endocarditis (2023)"
},
{
  topic:"Acute pericarditis: ECG features",
  stem:"A 27-year-old man has sharp central chest pain for 2 days that is worse lying flat and on deep breathing and is relieved by sitting forward. He had a cold a week ago. Troponin is normal. A scratchy sound is heard at the left sternal edge.",
  lead:"Which ECG pattern is most likely?",
  options:[
    "Widespread concave (saddle-shaped) ST elevation with PR depression, and no reciprocal ST depression (except in aVR)",
    "ST elevation in II, III and aVF with reciprocal depression in I and aVL",
    "Deep symmetrical T-wave inversion in V2-V3",
    "Low-voltage QRS with electrical alternans only",
    "Delta waves with a short PR interval"
  ],
  answer:0,
  explain:[
    "Acute pericarditis causes sharp, pleuritic, positional chest pain (better sitting forward), sometimes with a pericardial friction rub. It is often viral or idiopathic.",
    "ECG: widespread concave (saddle-shaped) ST elevation across many leads not confined to one coronary territory, PR depression (most specific, especially in II), and ST depression with PR elevation in aVR. There are no reciprocal changes or Q waves.",
    "Changes evolve over stages: ST elevation, then normalisation, then T-wave inversion, then resolution.",
    "In STEMI, ST elevation is convex, territorial, with reciprocal ST depression, Q waves and a rise in troponin.",
    "Treatment: NSAID (e.g. ibuprofen) plus colchicine for 3 months, with exercise restriction. Echo to look for effusion. Admit if high-risk features (fever over 38°C, large effusion or tamponade, raised troponin, immunosuppression, anticoagulation, failure of NSAIDs)."
  ],
  why:[
    "",
    "Territorial ST elevation with reciprocal changes suggests inferior STEMI.",
    "Deep T-wave inversion in V2-V3 suggests Wellens' syndrome.",
    "Low voltage with electrical alternans suggests a large effusion or tamponade.",
    "Delta waves and short PR indicate WPW."
  ],
  key:"Pericarditis ECG: widespread saddle-shaped ST elevation plus PR depression, with no reciprocal changes (except aVR). Treat with NSAID plus colchicine for 3 months.",
  ref:"ESC Guidelines for the management of pericardial diseases"
},
{
  topic:"Cardiogenic shock after STEMI",
  stem:"A 70-year-old woman presents 2 hours after the onset of chest pain with an anterior STEMI. She is cold, clammy and confused, with BP 78/50 mmHg, HR 118 bpm, lactate 5.2 mmol/L and pulmonary oedema. There is no new murmur.",
  lead:"What is the most appropriate management?",
  options:[
    "Fibrinolysis and transfer to a general ward",
    "Emergency coronary angiography with PCI of the culprit artery, with oxygen and ventilatory support as needed, and inotrope or vasopressor support in a critical care setting",
    "Routine intra-aortic balloon pump before any angiography",
    "Immediate PCI of every significant stenosis at once",
    "High-dose IV furosemide and GTN infusion"
  ],
  answer:1,
  explain:[
    "Cardiogenic shock (hypotension with signs of hypoperfusion such as cold peripheries, confusion, oliguria and raised lactate) complicates large MIs and carries high mortality.",
    "Emergency revascularisation is the key treatment: immediate coronary angiography and PCI of the culprit lesion, regardless of time from symptom onset. Emergency CABG may be needed for anatomy unsuitable for PCI.",
    "Culprit-lesion-only PCI is preferred in shock (CULPRIT-SHOCK trial), with staged revascularisation of other lesions later.",
    "Supportive care: oxygen and ventilation as needed, inotropes (e.g. dobutamine) and vasopressors (e.g. noradrenaline), and critical care. Routine intra-aortic balloon pump use isn't recommended (IABP-SHOCK II). Mechanical circulatory support may be considered in selected patients.",
    "Exclude mechanical complications (VSD, papillary muscle rupture, free wall rupture) with echocardiography. GTN and high-dose diuretics worsen hypotension."
  ],
  why:[
    "Primary PCI is preferred, and she needs critical care.",
    "",
    "Routine IABP doesn't improve outcomes.",
    "Multivessel PCI at once worsened outcomes in shock.",
    "Nitrates and diuretics worsen hypotension and don't address the cause."
  ],
  key:"Cardiogenic shock after STEMI: emergency PCI of the culprit artery only, plus inotropes or vasopressors in critical care. No routine IABP; exclude mechanical complications with echo.",
  ref:"ESC Guidelines for the management of acute coronary syndromes (2023)"
},
{
  topic:"Soft ejection systolic murmur in an older adult",
  stem:"An 83-year-old woman has a soft ejection systolic murmur heard at the right upper sternal edge, found incidentally. She has no chest pain, syncope or breathlessness. The second heart sound is normal, the murmur doesn't radiate to the carotids, and the pulse character is normal. Echocardiography shows thickened aortic valve leaflets with a peak velocity of 1.9 m/s.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Aortic sclerosis",
    "Severe aortic stenosis",
    "Mitral regurgitation",
    "Hypertrophic obstructive cardiomyopathy",
    "Pulmonary stenosis"
  ],
  answer:0,
  explain:[
    "Aortic sclerosis is thickening and calcification of the aortic valve without significant obstruction to outflow (peak velocity under about 2.5 m/s). It is common in older adults.",
    "Features: a soft ejection systolic murmur at the aortic area, a normal second heart sound, no radiation to the carotids, and a normal pulse.",
    "Aortic stenosis, by contrast: a harsh ejection systolic murmur radiating to the carotids, slow-rising pulse, narrow pulse pressure, soft or absent S2, and symptoms (exertional angina, syncope, breathlessness). Severe AS has a peak velocity of 4 m/s or more.",
    "Aortic sclerosis is a marker of increased cardiovascular risk and can progress to stenosis. Manage cardiovascular risk factors; there is no specific valve treatment.",
    "Consider repeat echo if symptoms or examination findings change."
  ],
  why:[
    "",
    "Severe AS has a slow-rising pulse, soft S2 and high velocity (4 m/s or more).",
    "MR is pansystolic at the apex, radiating to the axilla.",
    "HOCM causes an ESM at the left sternal edge, in younger people, with LVH.",
    "Pulmonary stenosis is heard at the left upper sternal edge."
  ],
  key:"Soft ESM in an older person with normal S2, normal pulse, no carotid radiation and low valve velocity: aortic sclerosis. It is a cardiovascular risk marker that can progress to stenosis.",
  ref:"ESC/EACTS Guidelines for the management of valvular heart disease"
},
{
  topic:"Digoxin for rate control in sedentary AF",
  stem:"An 88-year-old woman with permanent atrial fibrillation lives in a nursing home and walks only a few steps with a frame. Her ventricular rate is 110-120 bpm at rest. She had severe bronchospasm with bisoprolol in the past, and she has HFpEF with ankle oedema that worsened on diltiazem.",
  lead:"Which rate-control drug is most appropriate?",
  options:[
    "Verapamil",
    "Sotalol",
    "Amiodarone first-line",
    "Digoxin monotherapy",
    "Flecainide"
  ],
  answer:3,
  explain:[
    "NICE NG196: offer a standard beta-blocker (not sotalol) or a rate-limiting calcium channel blocker (diltiazem or verapamil) as first-line monotherapy for rate control, based on comorbidities and preferences.",
    "Consider digoxin monotherapy for people with non-paroxysmal AF only if they are sedentary (do no or very little physical exercise), or if other rate-limiting drugs are ruled out because of comorbidities or preferences.",
    "Digoxin controls the resting heart rate but is less effective during exertion. It has a narrow therapeutic index: toxicity is increased by hypokalaemia, renal impairment and interacting drugs (amiodarone, verapamil, macrolides).",
    "If monotherapy fails, combine any 2 of beta-blocker, diltiazem and digoxin. Amiodarone isn't used for long-term rate control.",
    "Anticoagulation should be considered based on CHA2DS2-VASc and bleeding risk."
  ],
  why:[
    "Verapamil, like diltiazem, worsens her heart failure symptoms.",
    "Sotalol is a beta-blocker that worsens bronchospasm, and isn't used for rate control.",
    "Amiodarone isn't used for long-term rate control.",
    "",
    "Flecainide is a rhythm-control drug and isn't for permanent AF."
  ],
  key:"AF rate control: beta-blocker (not sotalol) or diltiazem or verapamil first-line. Digoxin monotherapy only for sedentary people or when the others are ruled out.",
  ref:"NICE NG196 Atrial fibrillation: diagnosis and management"
},
{
  topic:"Anticoagulation around elective AF cardioversion",
  stem:"A 64-year-old man has had symptomatic persistent atrial fibrillation for 4 months. He is haemodynamically stable, and he and his cardiologist agree on elective electrical cardioversion to restore sinus rhythm. CHA2DS2-VASc is 2.",
  lead:"What is the most appropriate anticoagulation plan?",
  options:[
    "No anticoagulation, as he is stable",
    "Anticoagulate only on the day of cardioversion",
    "Start anticoagulation after cardioversion for 1 week",
    "Aspirin for 3 weeks before cardioversion",
    "Therapeutic anticoagulation for at least 3 weeks before cardioversion (or TOE-guided cardioversion), continued for at least 4 weeks after, then long term based on stroke risk"
  ],
  answer:4,
  explain:[
    "Cardioversion (electrical or pharmacological) carries a risk of thromboembolism, from pre-existing left atrial appendage thrombus and atrial stunning afterwards.",
    "NICE NG196: for AF that has lasted more than 48 hours, offer electrical (rather than pharmacological) cardioversion after at least 3 weeks of therapeutic anticoagulation. If cardioversion is needed sooner, TOE-guided cardioversion can be done after excluding left atrial thrombus, with anticoagulation started beforehand.",
    "Continue anticoagulation for at least 4 weeks after cardioversion, then long term according to CHA2DS2-VASc (regardless of whether sinus rhythm is maintained). With CHA2DS2-VASc 2, long-term anticoagulation is recommended.",
    "Consider amiodarone for 4 weeks before and up to 12 months after electrical cardioversion to improve success in people with an increased risk of recurrence.",
    "For AF of under 48 hours' duration, cardioversion can be done with heparin cover."
  ],
  why:[
    "AF for more than 48 hours carries a thromboembolic risk at cardioversion.",
    "This is inadequate before cardioversion.",
    "Pre-cardioversion anticoagulation is needed.",
    "Aspirin isn't adequate stroke prevention.",
    ""
  ],
  key:"AF over 48 hours: anticoagulate for at least 3 weeks before cardioversion (or TOE-guided) and for at least 4 weeks after, then long term by CHA2DS2-VASc.",
  ref:"NICE NG196 Atrial fibrillation: diagnosis and management"
},
{
  topic:"Mid-systolic click with a late systolic murmur",
  stem:"A 26-year-old slim woman has occasional palpitations and fleeting non-exertional chest pain. On auscultation there is a mid-systolic click followed by a late systolic murmur at the apex. When she stands up, the click comes earlier and the murmur lengthens. ECG is normal.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Aortic stenosis",
    "Atrial septal defect",
    "Mitral valve prolapse",
    "Mitral stenosis",
    "Ventricular septal defect"
  ],
  answer:2,
  explain:[
    "Mitral valve prolapse (MVP) is the systolic displacement of thickened (myxomatous) mitral leaflets into the left atrium. It is common, especially in young women, and may be associated with connective tissue disorders (Marfan syndrome, Ehlers-Danlos syndrome) and polycystic kidney disease.",
    "Features: often asymptomatic, or palpitations, atypical chest pain and anxiety. A mid-systolic click followed by a late systolic murmur (from mitral regurgitation) is classic. Standing and Valsalva (smaller LV) make the click earlier and the murmur longer; squatting does the opposite.",
    "Diagnosis: echocardiography.",
    "Management: reassurance for most. Beta-blockers for troublesome palpitations. Follow-up echo if there is significant MR. Surgery (repair) for severe MR.",
    "Complications (uncommon): progressive mitral regurgitation, chordal rupture, endocarditis and arrhythmias."
  ],
  why:[
    "AS causes an ejection systolic murmur radiating to the carotids.",
    "ASD causes fixed splitting of S2 and a pulmonary flow murmur.",
    "",
    "Mitral stenosis causes a mid-diastolic rumble with an opening snap.",
    "VSD causes a pansystolic murmur at the lower left sternal edge."
  ],
  key:"Mid-systolic click and late systolic murmur that comes earlier on standing, in a young woman: mitral valve prolapse. Usually benign; echo to assess MR.",
  ref:"ESC/EACTS Guidelines for the management of valvular heart disease"
}
]);
