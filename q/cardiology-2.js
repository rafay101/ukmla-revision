addBatch("Cardiology", [
{
  topic:"Suspected heart failure: very high NT-proBNP",
  stem:"A 72-year-old woman has 2 months of increasing breathlessness on exertion, orthopnoea and ankle swelling. She has bibasal crackles and pitting oedema to the knees. Her NT-proBNP is 3,800 ng/L. ECG shows sinus rhythm with left bundle branch block.",
  lead:"According to NICE, what is the most appropriate referral?",
  options:[
    "Routine cardiology referral within 18 weeks",
    "No referral; start a diuretic and review in 3 months",
    "Echocardiography within 6 weeks",
    "Urgent specialist assessment and transthoracic echocardiography within 2 weeks",
    "Chest X-ray only"
  ],
  answer:3,
  explain:[
    "NICE NG106: in suspected heart failure, measure NT-proBNP. Above 2,000 ng/L carries a poor prognosis: refer urgently for specialist assessment and echocardiography within 2 weeks.",
    "NT-proBNP 400-2,000 ng/L: specialist assessment and echocardiography within 6 weeks. Below 400 ng/L in an untreated person makes heart failure less likely, so look for other causes.",
    "NT-proBNP is raised by age over 70, AF, renal impairment, pulmonary hypertension, sepsis and ischaemia. It is lowered by obesity, ACE inhibitors, beta-blockers, diuretics, MRAs and Black African or Caribbean family origin.",
    "Start a loop diuretic for fluid overload while awaiting assessment.",
    "Other baseline tests: ECG, chest X-ray, U&E, FBC, TFTs, LFTs, lipids, HbA1c, urine dipstick and spirometry."
  ],
  why:[
    "A level above 2,000 ng/L needs urgent assessment within 2 weeks.",
    "Delaying echocardiography and specialist assessment worsens outcomes when NT-proBNP is very high.",
    "The 6-week pathway is for NT-proBNP of 400-2,000 ng/L.",
    "",
    "A chest X-ray alone doesn't confirm heart failure or its type."
  ],
  key:"NT-proBNP above 2,000 ng/L means specialist assessment and echo within 2 weeks. 400-2,000 means within 6 weeks. Below 400 makes heart failure unlikely if untreated.",
  ref:"NICE NG106 Chronic heart failure in adults (diagnosis)"
},
{
  topic:"Suspected heart failure: moderate NT-proBNP",
  stem:"A 69-year-old man with hypertension has 3 months of breathlessness when climbing stairs and mild ankle swelling. Examination is otherwise unremarkable. His NT-proBNP is 860 ng/L. He takes amlodipine only.",
  lead:"According to NICE, what is the most appropriate next step?",
  options:[
    "Refer for specialist assessment and transthoracic echocardiography within 6 weeks",
    "Refer for echocardiography within 2 weeks",
    "Reassure him that heart failure is excluded",
    "Repeat the NT-proBNP in a year",
    "Start digoxin"
  ],
  answer:0,
  explain:[
    "NICE NG106: NT-proBNP between 400 and 2,000 ng/L means specialist assessment and transthoracic echocardiography within 6 weeks.",
    "Echocardiography classifies heart failure by ejection fraction: reduced (HFrEF, 40% or below), mildly reduced (41-49%) or preserved (50% or above). It also identifies valve disease and other causes.",
    "Amlodipine can cause ankle oedema, which is worth considering, but breathlessness with a raised NT-proBNP needs assessment.",
    "Start a loop diuretic if he has symptomatic fluid overload.",
    "Diagnosis is made by the specialist team, not on NT-proBNP alone."
  ],
  why:[
    "",
    "The 2-week pathway is for NT-proBNP above 2,000 ng/L.",
    "A level above 400 ng/L doesn't exclude heart failure.",
    "Delaying assessment for a year is inappropriate.",
    "Digoxin isn't first-line and the diagnosis isn't yet confirmed."
  ],
  key:"NT-proBNP 400-2,000 ng/L: specialist assessment and echo within 6 weeks.",
  ref:"NICE NG106 Chronic heart failure in adults (diagnosis)"
},
{
  topic:"Heart failure with reduced ejection fraction: core medicines",
  stem:"A 64-year-old man has heart failure with reduced ejection fraction (LVEF 30%) after an MI. He is NYHA class II and euvolaemic on furosemide. BP is 118/72 mmHg, heart rate 82/min in sinus rhythm, potassium 4.4 mmol/L and eGFR 68 mL/min/1.73m². He has no diabetes.",
  lead:"Which combination of medicines does NICE recommend to improve his prognosis?",
  options:[
    "Digoxin and furosemide only",
    "Amlodipine and a nitrate",
    "An ACE inhibitor, a beta-blocker, a mineralocorticoid receptor antagonist and an SGLT2 inhibitor",
    "Verapamil and an ACE inhibitor",
    "An ARB and an ACE inhibitor together"
  ],
  answer:2,
  explain:[
    "NICE NG106 (updated): for people with HFrEF, offer an ACE inhibitor, a beta-blocker licensed for heart failure (bisoprolol, carvedilol or nebivolol), a mineralocorticoid receptor antagonist (spironolactone or eplerenone) and an SGLT2 inhibitor (dapagliflozin or empagliflozin). This is the 'four pillars' approach.",
    "Start at a low dose and titrate up, introducing them in an order that suits the person. Check renal function and potassium before and after starting or changing an ACE inhibitor, ARB, ARNI or MRA.",
    "Diuretics relieve congestion but don't improve survival. Use the lowest dose that keeps the person euvolaemic.",
    "Other care: cardiac rehabilitation, annual flu and pneumococcal vaccination, assessment for IV iron if iron-deficient, and consideration of devices (ICD, CRT) for selected patients.",
    "Avoid drugs that worsen heart failure: rate-limiting calcium-channel blockers, NSAIDs, thiazolidinediones and some antiarrhythmics."
  ],
  why:[
    "Digoxin and diuretics improve symptoms but not survival in HFrEF.",
    "Amlodipine and nitrates don't improve prognosis in HFrEF.",
    "",
    "Verapamil is negatively inotropic and contraindicated in HFrEF.",
    "Combining an ACE inhibitor and an ARB adds risk of hyperkalaemia and renal impairment without benefit."
  ],
  key:"HFrEF: offer an ACE inhibitor, a heart failure beta-blocker, an MRA and an SGLT2 inhibitor, titrated with checks of renal function and potassium. Diuretics are for symptoms.",
  ref:"NICE NG106 Chronic heart failure in adults (updated guidance)"
},
{
  topic:"HFrEF: intolerance of ACE inhibitor",
  stem:"A 70-year-old woman with heart failure with reduced ejection fraction developed an intolerable dry cough on ramipril. There was no swelling of the lips or tongue. She takes bisoprolol, spironolactone and dapagliflozin. Her potassium and renal function are normal.",
  lead:"According to NICE, what should replace the ramipril?",
  options:[
    "Hydralazine and nitrate as first choice",
    "No replacement",
    "Diltiazem",
    "Aliskiren",
    "An angiotensin receptor-neprilysin inhibitor (sacubitril/valsartan)"
  ],
  answer:4,
  explain:[
    "Dry cough affects around 10% of people on ACE inhibitors, from bradykinin accumulation.",
    "NICE NG106: for people with HFrEF who have symptoms of intolerance to ACE inhibitors (other than angioedema), offer an ARNI, a beta-blocker, an MRA and an SGLT2 inhibitor.",
    "Leave a gap of at least 36 hours between the last dose of the ACE inhibitor and the first dose of sacubitril/valsartan, because of the risk of angioedema.",
    "Don't use an ARNI in people with a history of angioedema. Seek specialist advice. ARBs may be considered with caution in some.",
    "If ACE inhibitors, ARNIs and ARBs are all unsuitable, consider hydralazine with a nitrate on specialist advice."
  ],
  why:[
    "Hydralazine with a nitrate is used when ACE inhibitors, ARNIs and ARBs aren't tolerated.",
    "Stopping renin-angiotensin blockade loses its prognostic benefit.",
    "Diltiazem is negatively inotropic and should be avoided in HFrEF.",
    "Aliskiren isn't recommended in heart failure.",
    ""
  ],
  key:"HFrEF with ACE inhibitor cough (not angioedema): switch to sacubitril/valsartan, allowing a 36-hour gap after the last ACE inhibitor dose.",
  ref:"NICE NG106 Chronic heart failure in adults"
},
{
  topic:"HFrEF: persistent symptoms on optimal therapy",
  stem:"A 62-year-old man with HFrEF (LVEF 28%) remains breathless on mild exertion (NYHA III) despite taking target doses of lisinopril, bisoprolol, eplerenone and empagliflozin for 4 months, plus furosemide. BP is 112/70 mmHg, potassium 4.8 mmol/L and eGFR 58 mL/min/1.73m².",
  lead:"Which medication change is most appropriate, with specialist input?",
  options:[
    "Add amlodipine",
    "Replace the lisinopril with sacubitril/valsartan, after a 36-hour washout",
    "Add an ARB to the lisinopril",
    "Stop the beta-blocker",
    "Add verapamil"
  ],
  answer:1,
  explain:[
    "NICE NG106: an ARNI can replace the ACE inhibitor in people with HFrEF who remain symptomatic on an ACE inhibitor, beta-blocker, MRA and SGLT2 inhibitor. It reduces cardiovascular and all-cause mortality compared with an ACE inhibitor.",
    "Allow at least 36 hours between the last ACE inhibitor dose and the first ARNI dose, to reduce the angioedema risk.",
    "Other options for persistent symptoms on specialist advice: ivabradine (sinus rhythm with heart rate 75/min or more and LVEF 35% or less), CRT if QRS is broad, digoxin for worsening or severe heart failure, and IV iron if iron-deficient.",
    "Monitor BP (ARNIs cause more hypotension), renal function and potassium.",
    "Review fluid status, adherence, and precipitants such as arrhythmia, ischaemia or anaemia."
  ],
  why:[
    "Amlodipine doesn't improve heart failure outcomes.",
    "",
    "Combining an ARB with an ACE inhibitor in someone on an MRA risks hyperkalaemia and renal failure.",
    "Beta-blockers reduce mortality and shouldn't be stopped in stable HFrEF.",
    "Verapamil is contraindicated in HFrEF."
  ],
  key:"HFrEF with symptoms despite an ACE inhibitor, beta-blocker, MRA and SGLT2 inhibitor: switch the ACE inhibitor to sacubitril/valsartan (36-hour washout). Consider ivabradine, CRT or digoxin with a specialist.",
  ref:"NICE NG106 Chronic heart failure in adults"
},
{
  topic:"Heart failure with preserved ejection fraction",
  stem:"A 78-year-old woman with hypertension, type 2 diabetes and obesity has breathlessness and ankle oedema. NT-proBNP is 1,100 ng/L. Echocardiography shows LVEF 58%, left ventricular hypertrophy, a dilated left atrium and raised filling pressures. Her BP is 146/84 mmHg on amlodipine.",
  lead:"Which treatment is most appropriate for her heart failure?",
  options:[
    "Digoxin",
    "Ivabradine",
    "Sacubitril/valsartan as first-line",
    "Verapamil",
    "A diuretic for congestion, and consider an SGLT2 inhibitor and a mineralocorticoid receptor antagonist, alongside treatment of hypertension and comorbidities"
  ],
  answer:4,
  explain:[
    "Heart failure with preserved ejection fraction (LVEF 50% or more) is common in older people with hypertension, diabetes, obesity, AF and CKD.",
    "NICE NG106: consider an MRA and an SGLT2 inhibitor (empagliflozin or dapagliflozin, NICE TA929/TA902) for heart failure with preserved ejection fraction.",
    "Use loop diuretics to relieve congestion, at the lowest effective dose.",
    "Treat comorbidities: control hypertension (her BP is above target), manage diabetes (an SGLT2 inhibitor helps both), AF and obesity, and offer cardiac rehabilitation or exercise.",
    "Also offer vaccinations, and review drugs that cause fluid retention (e.g. amlodipine can cause oedema, NSAIDs)."
  ],
  why:[
    "Digoxin is used for AF rate control or severe HFrEF, not routinely in preserved ejection fraction.",
    "Ivabradine is used in HFrEF with sinus tachycardia, not preserved ejection fraction.",
    "ARNIs aren't recommended as first-line for preserved ejection fraction in NICE guidance.",
    "Verapamil isn't a heart failure treatment.",
    ""
  ],
  key:"Heart failure with preserved ejection fraction: diuretics for congestion, consider an SGLT2 inhibitor and an MRA, and treat hypertension, diabetes, AF and obesity.",
  ref:"NICE NG106 Chronic heart failure in adults; NICE TA929/TA902"
},
{
  topic:"Acute heart failure: initial treatment",
  stem:"A 74-year-old man with known heart failure presents with severe breathlessness, orthopnoea and frothy pink sputum. He is sitting upright. RR 30/min, SpO2 86% on air, BP 156/92 mmHg, HR 108/min in sinus rhythm. Chest X-ray shows bilateral alveolar oedema and pleural effusions. ABG shows pH 7.30 with a PaCO2 of 6.8 kPa.",
  lead:"What is the most appropriate initial management?",
  options:[
    "Routine IV morphine and IV nitrate infusion as first-line",
    "Oxygen, IV loop diuretic (e.g. furosemide), and consideration of non-invasive ventilation (CPAP) for respiratory distress with acidaemia",
    "IV fluids for tachycardia",
    "Start a beta-blocker immediately at high dose",
    "Oral furosemide and review in 24 hours"
  ],
  answer:1,
  explain:[
    "Acute pulmonary oedema: sit the person upright, give controlled oxygen to target saturations, and give an IV loop diuretic (furosemide) as first-line.",
    "NICE CG187: consider non-invasive ventilation for people with cardiogenic pulmonary oedema and severe dyspnoea and acidaemia, and invasive ventilation if NIV fails.",
    "NICE CG187: don't routinely offer opiates or nitrates. Nitrates may be considered with concomitant myocardial ischaemia, severe hypertension or regurgitant aortic or mitral valve disease.",
    "Look for and treat precipitants: ACS (ECG, troponin), arrhythmia (e.g. AF), valve disease, infection, hypertension, medication non-adherence and fluid excess. Request an echocardiogram.",
    "Continue a beta-blocker in people already taking one unless they have a heart rate below 50/min, second- or third-degree heart block or shock. Start or titrate prognostic therapy once stable."
  ],
  why:[
    "NICE says not to routinely offer opioids or nitrates in acute heart failure.",
    "",
    "IV fluids would worsen pulmonary oedema.",
    "Starting a high-dose beta-blocker during acute decompensation can worsen heart failure and shock.",
    "Oral diuretics are absorbed poorly in congestion and act too slowly for acute pulmonary oedema."
  ],
  key:"Acute pulmonary oedema: sit up, give oxygen and IV furosemide, and consider CPAP if acidaemic and distressed. Don't routinely give opioids or nitrates; find the precipitant.",
  ref:"NICE CG187 Acute heart failure: diagnosis and management"
},
{
  topic:"Iron deficiency in heart failure",
  stem:"A 68-year-old woman with HFrEF (LVEF 32%) on optimised medical therapy still has fatigue and limited exercise tolerance. Hb is 121 g/L, ferritin 62 µg/L and transferrin saturation 14%. She has no GI symptoms, and colonoscopy and gastroscopy last year were normal.",
  lead:"What is the most appropriate treatment for her iron deficiency?",
  options:[
    "No treatment, as she isn't anaemic",
    "Blood transfusion",
    "Erythropoietin",
    "IV iron (e.g. ferric carboxymaltose or ferric derisomaltose)",
    "Oral folic acid"
  ],
  answer:3,
  explain:[
    "Iron deficiency is common in heart failure and worsens symptoms and exercise capacity, even without anaemia.",
    "In heart failure it is usually defined as ferritin below 100 µg/L, or 100-299 µg/L with transferrin saturation below 20%.",
    "NICE NG106: IV iron (iron sucrose, ferric carboxymaltose or ferric derisomaltose) improves exercise tolerance and quality of life and reduces heart failure hospitalisation in HFrEF with iron deficiency.",
    "Oral iron is poorly absorbed in heart failure and doesn't improve exercise capacity.",
    "Monitor phosphate after ferric carboxymaltose (risk of hypophosphataemia). Investigate the cause of iron deficiency where appropriate."
  ],
  why:[
    "Iron deficiency without anaemia still benefits from treatment in HFrEF.",
    "Transfusion isn't indicated for a haemoglobin of 121 g/L.",
    "Erythropoiesis-stimulating agents haven't improved outcomes in heart failure and increase thrombotic risk.",
    "",
    "Folic acid doesn't treat iron deficiency."
  ],
  key:"In HFrEF with iron deficiency (ferritin below 100, or 100-299 with TSAT below 20%), give IV iron even if Hb is normal. It improves symptoms and reduces admissions.",
  ref:"NICE NG106 Chronic heart failure in adults (iron deficiency)"
},
{
  topic:"Hyperkalaemia on heart failure treatment",
  stem:"A 76-year-old man with HFrEF takes ramipril 10 mg, bisoprolol, spironolactone 25 mg and dapagliflozin. He recently started ibuprofen for knee pain. His potassium has risen to 6.3 mmol/L and creatinine from 110 to 168 µmol/L. ECG shows peaked T waves but no other changes. He is well.",
  lead:"What is the most appropriate management?",
  options:[
    "Treat as hyperkalaemia with ECG changes (IV calcium, insulin-glucose), stop the ibuprofen and spironolactone, review the ACE inhibitor dose, and recheck",
    "Continue all medicines and recheck in 1 month",
    "Stop the beta-blocker only",
    "Increase the spironolactone",
    "Start potassium supplements"
  ],
  answer:0,
  explain:[
    "ACE inhibitors, ARBs, ARNIs and MRAs raise potassium. NSAIDs, dehydration and AKI greatly increase the risk.",
    "Potassium of 6.0-6.4 mmol/L with ECG changes is an emergency: give IV calcium gluconate or chloride for cardiac protection and insulin with glucose to shift potassium into cells (Renal Association/UKKA guidance), with cardiac monitoring.",
    "Stop the NSAID and the MRA, and review or reduce the ACE inhibitor. NICE NG106: if creatinine rises by more than 50% or potassium rises above 5.5 mmol/L, follow local guidelines. MRAs are usually withheld above 6.0 mmol/L.",
    "When stable, reintroduce prognostic drugs cautiously. Potassium binders (patiromer, sodium zirconium cyclosilicate) may allow continued renin-angiotensin-aldosterone blockade in persistent hyperkalaemia (NICE TAs).",
    "Educate the patient to avoid NSAIDs and to follow 'sick day rules' (temporarily stopping ACE inhibitors, diuretics and SGLT2 inhibitors during dehydrating illness)."
  ],
  why:[
    "",
    "A potassium of 6.3 with peaked T waves needs urgent treatment.",
    "Beta-blockers aren't the main cause and stopping them would remove prognostic benefit.",
    "Spironolactone is worsening the hyperkalaemia.",
    "Potassium supplements would be dangerous."
  ],
  key:"Hyperkalaemia on an ACE inhibitor plus MRA: treat with IV calcium and insulin-glucose if there are ECG changes, stop NSAIDs and the MRA, review the ACE inhibitor, and use sick day rules.",
  ref:"NICE NG106 Chronic heart failure (monitoring); UK Kidney Association hyperkalaemia guideline"
},
{
  topic:"Drugs to avoid in heart failure",
  stem:"A 70-year-old woman with HFrEF (LVEF 30%) and paroxysmal AF is well controlled on her heart failure medicines. Her GP is considering a drug to control her heart rate during paroxysms of AF.",
  lead:"Which drug should be avoided in her heart failure?",
  options:[
    "Bisoprolol",
    "Digoxin",
    "Verapamil",
    "Apixaban",
    "Amiodarone (short-term, for rhythm control under specialist advice)"
  ],
  answer:2,
  explain:[
    "Rate-limiting calcium-channel blockers (verapamil and diltiazem) are negatively inotropic and worsen HFrEF. Avoid them (NICE NG106 and NG196).",
    "For rate control in AF with HFrEF, use a beta-blocker licensed for heart failure, with digoxin added if needed.",
    "Other drugs that can worsen heart failure: NSAIDs (fluid retention, renal impairment), thiazolidinediones (pioglitazone), some antiarrhythmics (flecainide, dronedarone in severe heart failure), and some chemotherapy (anthracyclines, trastuzumab).",
    "Amiodarone is the antiarrhythmic of choice for rhythm control in heart failure, under specialist supervision, with monitoring of thyroid, liver and lung function.",
    "Anticoagulate if CHA2DS2-VASc is 2 or more (heart failure scores 1)."
  ],
  why:[
    "Bisoprolol improves survival in HFrEF and controls rate.",
    "Digoxin can be used for rate control in heart failure.",
    "",
    "Anticoagulation is indicated for stroke prevention in AF.",
    "Amiodarone is safe for rhythm control in heart failure under specialist advice."
  ],
  key:"Avoid verapamil and diltiazem in HFrEF (they are negatively inotropic). Also avoid NSAIDs and pioglitazone. Use beta-blockers with or without digoxin for AF rate control.",
  ref:"NICE NG106 Chronic heart failure; NICE NG196 Atrial fibrillation"
},
{
  topic:"Cardiac resynchronisation therapy",
  stem:"A 66-year-old man with non-ischaemic dilated cardiomyopathy has symptomatic heart failure (NYHA III) despite at least 3 months of optimised medical therapy. LVEF is 25%. He is in sinus rhythm, and the ECG shows left bundle branch block with QRS duration 168 ms.",
  lead:"Which device therapy is most likely to improve symptoms and survival?",
  options:[
    "Single-chamber pacemaker",
    "Cardiac resynchronisation therapy (biventricular pacing), with or without a defibrillator",
    "Implantable loop recorder",
    "Left atrial appendage occlusion",
    "Intra-aortic balloon pump"
  ],
  answer:1,
  explain:[
    "Cardiac resynchronisation therapy (CRT) uses biventricular pacing to coordinate contraction of the left and right ventricles when conduction is delayed (e.g. LBBB).",
    "NICE TA314: CRT is recommended for people with heart failure and LVEF of 35% or less, with eligibility based on NYHA class, QRS duration and morphology. LBBB with QRS of 150 ms or more is the strongest indication.",
    "CRT improves symptoms, exercise capacity and survival, and reduces hospitalisation.",
    "An ICD (or CRT-D) is considered for primary prevention of sudden cardiac death in selected people with LVEF of 35% or less.",
    "Continue optimised medical therapy after device implantation."
  ],
  why:[
    "A standard pacemaker treats bradycardia but doesn't resynchronise the ventricles. Right ventricular pacing alone can worsen heart failure.",
    "",
    "A loop recorder detects arrhythmias but doesn't treat heart failure.",
    "Appendage occlusion reduces stroke risk in AF in selected patients. It isn't a heart failure treatment.",
    "IABP is a temporary support for cardiogenic shock, not chronic heart failure."
  ],
  key:"HFrEF with LVEF of 35% or less, symptoms despite optimised therapy, and broad LBBB (QRS 150 ms or more) benefits from CRT. Consider CRT-D or an ICD for sudden death risk.",
  ref:"NICE TA314 Implantable cardioverter defibrillators and cardiac resynchronisation therapy for arrhythmias and heart failure"
},
{
  topic:"Hypertension: confirming the diagnosis",
  stem:"A 48-year-old woman has a clinic BP of 152/96 mmHg at a routine check, confirmed on a second reading with a similar result. She has no symptoms. Fundoscopy is normal and urine dipstick shows no protein or blood.",
  lead:"According to NICE, what is the most appropriate next step?",
  options:[
    "Start ramipril today",
    "Recheck the clinic BP in 5 years",
    "Offer ambulatory blood pressure monitoring (ABPM) to confirm the diagnosis",
    "Same-day referral to the medical team",
    "Echocardiogram"
  ],
  answer:2,
  explain:[
    "NICE NG136: if clinic BP is between 140/90 and 180/120 mmHg, offer ABPM (or home BP monitoring if ABPM isn't suitable) to confirm the diagnosis. Measure in both arms, and use the higher arm.",
    "Hypertension is confirmed if the ABPM daytime average (or HBPM average) is 135/85 mmHg or higher. Stage 2 is 150/95 mmHg or higher on ABPM or HBPM.",
    "While waiting, investigate target organ damage: urine albumin-to-creatinine ratio and dipstick for haematuria, HbA1c, U&E and eGFR, lipids, fundoscopy and a 12-lead ECG. Assess cardiovascular risk with QRISK3.",
    "ABPM avoids treating 'white coat hypertension', which is common.",
    "Clinic BP of 180/120 or more needs assessment for target organ damage, with same-day specialist referral if there are signs of accelerated hypertension (retinal haemorrhage or papilloedema) or life-threatening symptoms."
  ],
  why:[
    "The diagnosis should be confirmed with ABPM before starting treatment.",
    "A raised clinic BP needs confirmation now, not in 5 years.",
    "",
    "Same-day referral is for very high BP with signs of accelerated hypertension or life-threatening symptoms.",
    "An echocardiogram isn't a routine first test for hypertension."
  ],
  key:"Clinic BP of 140/90 to 180/120: confirm with ABPM (daytime average of 135/85 or more = hypertension) and assess target organ damage and QRISK3.",
  ref:"NICE NG136 Hypertension in adults (2023 update)"
},
{
  topic:"Stage 2 hypertension: treatment",
  stem:"A 39-year-old man has ABPM showing a daytime average of 158/99 mmHg. He has no diabetes, renal disease or cardiovascular disease, and his QRISK3 is 4%. Investigations for target organ damage are normal. He has made lifestyle changes.",
  lead:"What is the most appropriate management?",
  options:[
    "Lifestyle advice only, as his QRISK3 is low",
    "Recheck ABPM in 5 years",
    "Start a statin only",
    "Refer to cardiology for echocardiography first",
    "Offer antihypertensive drug treatment, and consider specialist evaluation for secondary causes because he is under 40"
  ],
  answer:4,
  explain:[
    "Stage 2 hypertension: clinic BP of 160/100 or more and ABPM or HBPM of 150/95 or more.",
    "NICE NG136: offer antihypertensive drug treatment in addition to lifestyle advice to adults of any age with persistent stage 2 hypertension, whatever their cardiovascular risk.",
    "For adults under 40 with hypertension, consider referral for specialist evaluation of secondary causes and a more detailed assessment of lifetime cardiovascular risk, because 10-year risk scores underestimate lifetime risk.",
    "Step 1 for a non-Black person under 55 without diabetes is an ACE inhibitor or an ARB.",
    "Target clinic BP below 140/90 mmHg (ABPM or HBPM below 135/85) for people under 80."
  ],
  why:[
    "Stage 2 hypertension warrants drug treatment regardless of QRISK3.",
    "Delaying treatment of stage 2 hypertension is inappropriate.",
    "A statin isn't indicated with a QRISK3 of 4% and doesn't treat his BP.",
    "Echocardiography isn't needed before starting treatment.",
    ""
  ],
  key:"Stage 2 hypertension (ABPM of 150/95 or more): offer drug treatment at any age. People under 40 should be considered for evaluation of secondary causes.",
  ref:"NICE NG136 Hypertension in adults"
},
{
  topic:"Stage 1 hypertension: when to treat",
  stem:"A 62-year-old man has ABPM showing a daytime average of 141/88 mmHg. He has no diabetes, CKD or established cardiovascular disease, and no target organ damage. His QRISK3 10-year risk is 16%. He has tried lifestyle changes for 3 months.",
  lead:"According to NICE, what is the most appropriate management?",
  options:[
    "No treatment until his ABPM is 150/95 mmHg or higher",
    "Repeat ABPM in 1 year",
    "Treat only if he develops diabetes",
    "Discuss starting antihypertensive drug treatment, in addition to lifestyle advice",
    "Refer for renal artery imaging"
  ],
  answer:3,
  explain:[
    "Stage 1 hypertension: clinic BP of 140/90 to 159/99 mmHg, with ABPM or HBPM of 135/85 to 149/94 mmHg.",
    "NICE NG136: discuss starting antihypertensive drug treatment for adults under 80 with persistent stage 1 hypertension who have target organ damage, established cardiovascular disease, renal disease, diabetes, or a 10-year cardiovascular risk of 10% or more.",
    "Consider treatment for adults under 60 with stage 1 hypertension and a 10-year risk below 10%. Consider it for people over 80 if clinic BP is over 150/90.",
    "His QRISK3 of 16% also means a statin should be discussed (NICE NG238).",
    "Step 1 for someone aged 55 or over without diabetes, not of Black African or Caribbean family origin, is a calcium-channel blocker."
  ],
  why:[
    "Stage 1 hypertension with a QRISK3 of 10% or more warrants a discussion about treatment now.",
    "Delaying a year isn't recommended when he meets the criteria.",
    "Diabetes isn't required. His cardiovascular risk alone qualifies.",
    "",
    "There is no suspicion of renovascular disease."
  ],
  key:"Stage 1 hypertension under 80: discuss drug treatment if there is target organ damage, CVD, renal disease, diabetes or QRISK3 of 10% or more.",
  ref:"NICE NG136 Hypertension in adults"
},
{
  topic:"Hypertension step 1: under 55",
  stem:"A 46-year-old White British man has confirmed stage 2 hypertension. He has no diabetes, and isn't of Black African or African-Caribbean family origin. Renal function and potassium are normal.",
  lead:"According to NICE, which drug should be offered first?",
  options:[
    "An ACE inhibitor (e.g. ramipril) or an ARB",
    "Amlodipine",
    "Bendroflumethiazide",
    "Doxazosin",
    "Atenolol"
  ],
  answer:0,
  explain:[
    "NICE NG136 step 1: offer an ACE inhibitor or ARB to adults with type 2 diabetes of any age, and to adults under 55 without type 2 diabetes who aren't of Black African or African-Caribbean family origin.",
    "Offer a calcium-channel blocker to adults aged 55 or over, and to adults of Black African or African-Caribbean family origin without type 2 diabetes (any age). If a CCB isn't suitable (e.g. oedema or heart failure), offer a thiazide-like diuretic (indapamide).",
    "Step 2: add a CCB or thiazide-like diuretic to an ACE inhibitor or ARB, or add an ACE inhibitor or ARB or a thiazide-like diuretic to a CCB. Step 3: ACE inhibitor or ARB plus CCB plus thiazide-like diuretic.",
    "Check U&E before starting an ACE inhibitor and 1-2 weeks after starting or increasing the dose.",
    "ACE inhibitors and ARBs are contraindicated in pregnancy. Use labetalol (or nifedipine or methyldopa) in women who are or may become pregnant."
  ],
  why:[
    "",
    "A CCB is step 1 for people aged 55 or over, or of Black African or African-Caribbean family origin without diabetes.",
    "Thiazide-like diuretics are used when a CCB isn't suitable, or at step 2 or 3.",
    "Alpha-blockers are used at step 4 for resistant hypertension.",
    "Beta-blockers aren't first-line for uncomplicated hypertension."
  ],
  key:"Hypertension step 1: an ACE inhibitor or ARB if under 55 (non-Black, no diabetes) or with type 2 diabetes. A CCB if 55 or over, or of Black African or Caribbean origin without diabetes.",
  ref:"NICE NG136 Hypertension in adults (step 1 treatment)"
},
{
  topic:"Hypertension step 1: aged 55 or over",
  stem:"A 67-year-old woman has confirmed hypertension with ABPM 156/94 mmHg. She has no diabetes, heart failure or oedema. Renal function is normal.",
  lead:"Which drug is the most appropriate first choice?",
  options:[
    "Amlodipine",
    "Ramipril",
    "Losartan",
    "Spironolactone",
    "Bisoprolol"
  ],
  answer:0,
  explain:[
    "NICE NG136: offer a calcium-channel blocker (e.g. amlodipine) as step 1 to adults aged 55 or over without type 2 diabetes.",
    "If a CCB isn't suitable (oedema, intolerance, or heart failure or a high risk of it), offer a thiazide-like diuretic such as indapamide.",
    "Common CCB side effects: ankle oedema, flushing, headache and gingival hyperplasia.",
    "Target clinic BP below 140/90 mmHg under 80 years, and below 150/90 mmHg at 80 or over. Measure standing BP in people over 80, with type 2 diabetes, or with postural symptoms.",
    "Review adherence before adding further drugs."
  ],
  why:[
    "",
    "An ACE inhibitor is step 1 under 55 or with type 2 diabetes. It is a step 2 option here.",
    "An ARB is equivalent to an ACE inhibitor in the algorithm, so it isn't first-line at her age without diabetes.",
    "Spironolactone is step 4 for resistant hypertension.",
    "Beta-blockers aren't first-line for uncomplicated hypertension."
  ],
  key:"Hypertension in people aged 55 or over without diabetes: start a CCB (e.g. amlodipine), or indapamide if a CCB isn't suitable.",
  ref:"NICE NG136 Hypertension in adults"
},
{
  topic:"Hypertension in people of Black African or Caribbean origin",
  stem:"A 52-year-old man of Black African-Caribbean family origin has confirmed hypertension. He has no diabetes. He started amlodipine 10 mg 3 months ago and takes it reliably, but his clinic BP remains 152/94 mmHg.",
  lead:"Which drug is the most appropriate addition?",
  options:[
    "An ACE inhibitor in preference to an ARB",
    "A beta-blocker",
    "An alpha-blocker",
    "Spironolactone",
    "An ARB, in preference to an ACE inhibitor (or a thiazide-like diuretic)"
  ],
  answer:4,
  explain:[
    "NICE NG136: for adults of Black African or African-Caribbean family origin, step 1 is a CCB if they don't have type 2 diabetes. If they have type 2 diabetes, step 1 is an ACE inhibitor or ARB (an ARB preferred).",
    "At step 2, if BP isn't controlled on a CCB, add an ARB in preference to an ACE inhibitor, or a thiazide-like diuretic.",
    "ARBs are preferred because ACE inhibitor-induced angioedema is more common in people of Black African or African-Caribbean family origin.",
    "Step 3 is an ARB (or ACE inhibitor), a CCB and a thiazide-like diuretic. Step 4 for resistant hypertension is low-dose spironolactone if potassium is 4.5 mmol/L or less, or an alpha-blocker or beta-blocker if it is above 4.5.",
    "Always check adherence before escalating."
  ],
  why:[
    "NICE prefers an ARB over an ACE inhibitor in this population because of the higher risk of angioedema.",
    "Beta-blockers aren't step 2 treatment.",
    "Alpha-blockers are step 4 options.",
    "Spironolactone is step 4, for resistant hypertension.",
    ""
  ],
  key:"For people of Black African or African-Caribbean origin: CCB first (no diabetes), then add an ARB in preference to an ACE inhibitor, because of the angioedema risk.",
  ref:"NICE NG136 Hypertension in adults"
},
{
  topic:"Hypertension with type 2 diabetes",
  stem:"A 61-year-old White woman with type 2 diabetes has confirmed hypertension, with clinic BP 148/90 mmHg and ABPM 142/88 mmHg. Her urine albumin-to-creatinine ratio is 6 mg/mmol. eGFR is 72 mL/min/1.73m².",
  lead:"What is the most appropriate first-line antihypertensive?",
  options:[
    "Amlodipine",
    "An ACE inhibitor or ARB",
    "Indapamide",
    "Doxazosin",
    "Labetalol"
  ],
  answer:1,
  explain:[
    "NICE NG136: offer an ACE inhibitor or ARB as step 1 to adults with type 2 diabetes of any age or family origin (with an ARB preferred in people of Black African or African-Caribbean family origin).",
    "She also has raised albuminuria (ACR of 3 mg/mmol or more), which is another reason to use a renin-angiotensin blocker (NICE NG203 CKD).",
    "Target clinic BP below 140/90 mmHg for people under 80 with type 2 diabetes. In CKD with an ACR of 70 mg/mmol or more, NICE NG203 targets a systolic below 130 and diastolic below 80.",
    "Check U&E before starting and 1-2 weeks after starting or increasing the dose. Accept a creatinine rise of up to 30% (or an eGFR fall of up to 25%).",
    "Consider an SGLT2 inhibitor for renal and cardiovascular protection in type 2 diabetes with CKD (NICE NG28)."
  ],
  why:[
    "A CCB is step 1 for people aged 55 or over without diabetes.",
    "",
    "Thiazide-like diuretics are step 1 only when a CCB isn't suitable in the CCB group, or step 2 or 3.",
    "Alpha-blockers are step 4.",
    "Labetalol is used in pregnancy, not as first-line in non-pregnant adults."
  ],
  key:"In type 2 diabetes, start an ACE inhibitor or ARB at any age, especially with albuminuria. Check U&E at 1-2 weeks.",
  ref:"NICE NG136 Hypertension in adults; NICE NG203 Chronic kidney disease"
},
{
  topic:"Resistant hypertension: step 4",
  stem:"A 66-year-old man's clinic BP is 158/92 mmHg despite optimal tolerated doses of ramipril, amlodipine and indapamide, taken reliably. ABPM confirms uncontrolled hypertension (daytime average 151/90 mmHg). Potassium is 4.1 mmol/L and eGFR 74 mL/min/1.73m². Postural BP is normal.",
  lead:"According to NICE, which drug should be considered next?",
  options:[
    "Increase the indapamide to a high dose",
    "Add a second CCB",
    "Low-dose spironolactone",
    "Add an ARB to the ramipril",
    "Stop all medicines and restart one at a time"
  ],
  answer:2,
  explain:[
    "Resistant hypertension is uncontrolled BP despite optimal tolerated doses of an ACE inhibitor or ARB plus a CCB plus a thiazide-like diuretic.",
    "Before escalating, confirm with ABPM or HBPM, check adherence, assess for postural hypotension, and consider secondary causes and interfering drugs (NSAIDs, decongestants, steroids, liquorice, alcohol).",
    "NICE NG136 step 4: consider low-dose spironolactone if blood potassium is 4.5 mmol/L or less (caution if eGFR is reduced). If potassium is above 4.5, consider an alpha-blocker or beta-blocker.",
    "Monitor sodium, potassium and renal function within 1 month of starting spironolactone, and regularly after.",
    "Seek specialist advice if BP stays uncontrolled on four drugs."
  ],
  why:[
    "High-dose thiazides increase metabolic side effects with limited extra effect. NICE suggests spironolactone.",
    "Two CCBs together aren't recommended.",
    "",
    "Combining an ACE inhibitor and an ARB increases harm without benefit.",
    "Stopping all treatment would be unsafe."
  ],
  key:"Resistant hypertension (ACE inhibitor or ARB + CCB + thiazide-like diuretic): confirm with ABPM and check adherence, then add low-dose spironolactone if K is 4.5 or less (alpha- or beta-blocker if higher).",
  ref:"NICE NG136 Hypertension in adults (step 4)"
},
{
  topic:"Primary hyperaldosteronism",
  stem:"A 41-year-old woman has hypertension that has needed three drugs to control. She has muscle weakness and cramps. Before any treatment, her potassium was 3.0 mmol/L and sodium 144 mmol/L. She has no diarrhoea or diuretic use.",
  lead:"What is the most appropriate initial investigation for the likely cause?",
  options:[
    "24-hour urine cortisol",
    "Plasma metanephrines",
    "Renal artery Doppler ultrasound",
    "Aldosterone-to-renin ratio",
    "Thyroid function tests"
  ],
  answer:3,
  explain:[
    "Primary hyperaldosteronism (Conn's syndrome from an adrenal adenoma, or bilateral adrenal hyperplasia) is the commonest secondary cause of hypertension. It causes hypertension, often resistant, with hypokalaemia (in a minority) and a high-normal sodium.",
    "The screening test is the plasma aldosterone-to-renin ratio: high aldosterone with suppressed renin. Correct hypokalaemia first, and be aware that many antihypertensives affect the result.",
    "Confirm with suppression testing (e.g. saline infusion), then adrenal CT and adrenal vein sampling to distinguish a unilateral adenoma from bilateral hyperplasia.",
    "Treatment: laparoscopic adrenalectomy for a unilateral adenoma. Mineralocorticoid antagonists (spironolactone or eplerenone) for bilateral hyperplasia.",
    "Consider screening in resistant hypertension, hypertension with hypokalaemia, an adrenal incidentaloma, or young-onset hypertension."
  ],
  why:[
    "Urinary cortisol is for Cushing's syndrome, which causes hypertension with central obesity, striae and glucose intolerance.",
    "Metanephrines screen for phaeochromocytoma (episodic symptoms).",
    "Renal artery stenosis can cause hypokalaemia from secondary hyperaldosteronism, but with high renin. The ratio separates them.",
    "",
    "Thyroid disease doesn't explain hypokalaemic hypertension."
  ],
  key:"Hypertension with hypokalaemia or resistant hypertension: screen for primary hyperaldosteronism with the aldosterone-to-renin ratio (high aldosterone, low renin).",
  ref:"NICE NG136 Hypertension (secondary causes); Endocrine Society guideline on primary aldosteronism"
},
{
  topic:"Blood pressure target in older people",
  stem:"An 84-year-old man has hypertension and lives independently. He takes amlodipine. His clinic BP is 146/84 mmHg sitting and 142/82 mmHg standing, with no postural symptoms.",
  lead:"According to NICE, what is his clinic blood pressure target?",
  options:[
    "Below 130/80 mmHg",
    "Below 120/70 mmHg",
    "Below 150/90 mmHg",
    "Below 140/90 mmHg",
    "Below 160/100 mmHg"
  ],
  answer:2,
  explain:[
    "NICE NG136: for adults aged 80 and over, reduce and maintain clinic BP below 150/90 mmHg (ABPM or HBPM below 145/85). Use clinical judgement in frailty or multimorbidity.",
    "For adults under 80 the target is a clinic BP below 140/90 (ABPM or HBPM below 135/85).",
    "Measure standing as well as sitting BP in people over 80, those with type 2 diabetes, or those with postural symptoms. If there is a significant postural drop, treat to the standing BP.",
    "His current BP meets the target, so no change is needed. Avoid over-treatment, which causes falls, syncope and AKI.",
    "Review medicines regularly in older people."
  ],
  why:[
    "Lower targets aren't recommended routinely for people over 80.",
    "Too low, with a risk of falls and hypoperfusion.",
    "",
    "Below 140/90 is the target for people under 80.",
    "This is above the NICE target."
  ],
  key:"NICE BP targets: below 140/90 under 80, below 150/90 at 80 or over (clinic). Measure standing BP in people over 80 and treat to it if there is a postural drop.",
  ref:"NICE NG136 Hypertension in adults (targets)"
},
{
  topic:"ACE inhibitor angioedema",
  stem:"A 58-year-old man started lisinopril 2 months ago. He presents with swelling of his lips and tongue that developed over 3 hours, with no urticaria or itching. His airway is currently patent, with no stridor.",
  lead:"What is the most appropriate management of his antihypertensive therapy?",
  options:[
    "Continue lisinopril at a lower dose",
    "Switch to ramipril",
    "Switch to sacubitril/valsartan",
    "Stop lisinopril permanently, record it as an allergy, and use a non-ACE inhibitor alternative (e.g. a CCB); avoid ACE inhibitors in future",
    "Add an antihistamine and continue lisinopril"
  ],
  answer:3,
  explain:[
    "ACE inhibitor angioedema is bradykinin-mediated. It causes non-itchy swelling of the lips, tongue, face or airway, without urticaria, and can occur at any time, even after years of treatment. It is more common in people of Black African or African-Caribbean family origin.",
    "Assess and protect the airway urgently (senior anaesthetic or ENT help if any airway compromise). Antihistamines, steroids and adrenaline are often given but are less effective than in allergic (histamine) angioedema. Icatibant or C1-esterase inhibitor concentrate may be used in severe cases on specialist advice.",
    "Stop the ACE inhibitor permanently and avoid all ACE inhibitors. Record it clearly.",
    "Sacubitril/valsartan is contraindicated after ACE inhibitor angioedema. ARBs carry a small cross-risk and are used with caution, if at all, on specialist advice.",
    "Choose another antihypertensive class (e.g. a CCB or thiazide-like diuretic)."
  ],
  why:[
    "Continuing an ACE inhibitor risks life-threatening recurrence.",
    "All ACE inhibitors share this risk.",
    "ARNIs are contraindicated after ACE inhibitor angioedema.",
    "",
    "Antihistamines don't prevent bradykinin-mediated angioedema."
  ],
  key:"ACE inhibitor angioedema (lips, tongue, no urticaria) is bradykinin-mediated: protect the airway, stop all ACE inhibitors permanently and avoid sacubitril/valsartan.",
  ref:"BNF ACE inhibitor cautions; British Society for Allergy and Clinical Immunology guidance"
},
{
  topic:"Renal artery stenosis",
  stem:"A 71-year-old man with peripheral arterial disease, type 2 diabetes and hypertension was started on ramipril 2 weeks ago. His creatinine has risen from 110 to 182 µmol/L. He has flash pulmonary oedema episodes and an abdominal bruit. He hasn't been dehydrated and takes no NSAIDs.",
  lead:"What is the most likely underlying cause of the creatinine rise?",
  options:[
    "Bilateral renal artery stenosis",
    "Contrast nephropathy",
    "Acute interstitial nephritis",
    "Obstructive uropathy",
    "IgA nephropathy"
  ],
  answer:0,
  explain:[
    "In bilateral renal artery stenosis (or stenosis to a single functioning kidney), the glomerular filtration rate depends on angiotensin II constricting the efferent arterioles. ACE inhibitors and ARBs remove this, so the GFR falls.",
    "Clues: atherosclerotic disease elsewhere (peripheral arterial disease, coronary disease), resistant hypertension, a creatinine rise of more than 30% after starting an ACE inhibitor or ARB, recurrent 'flash' pulmonary oedema, an abdominal bruit, and asymmetric kidney sizes.",
    "NICE: a creatinine rise of more than 30% (or eGFR fall of more than 25%) after starting an ACE inhibitor or ARB means stop it or reduce the dose and investigate other causes. Renovascular disease is a key one.",
    "Investigate with renal artery Doppler, CT or MR angiography.",
    "Management of atherosclerotic disease is usually medical (statin, antiplatelet, BP control). Revascularisation is reserved for selected cases (e.g. flash pulmonary oedema, rapidly declining function). Fibromuscular dysplasia in young women responds well to angioplasty."
  ],
  why:[
    "",
    "He hasn't had contrast.",
    "Interstitial nephritis is drug-induced (e.g. PPIs, antibiotics), often with rash, fever or eosinophilia. It isn't typical of starting an ACE inhibitor.",
    "Obstruction would show hydronephrosis and usually urinary symptoms.",
    "IgA nephropathy causes haematuria, often after infections, in younger people."
  ],
  key:"A creatinine rise of more than 30% after starting an ACE inhibitor in someone with atherosclerosis or flash pulmonary oedema suggests bilateral renal artery stenosis. Stop the drug and image the renal arteries.",
  ref:"NICE NG203 Chronic kidney disease (renin-angiotensin blockade monitoring); core nephrology"
},
{
  topic:"Phaeochromocytoma",
  stem:"A 36-year-old woman has episodes of pounding headache, palpitations, sweating and pallor lasting about 20 minutes, several times a week. During an episode her BP was 210/120 mmHg. Between episodes her BP is 150/95 mmHg. She has lost weight. Her thyroid function is normal.",
  lead:"What is the most appropriate initial investigation?",
  options:[
    "Aldosterone-to-renin ratio",
    "Plasma free metanephrines (or 24-hour urinary metanephrines)",
    "Overnight dexamethasone suppression test",
    "Serum calcium",
    "MIBG scan as the first test"
  ],
  answer:1,
  explain:[
    "Phaeochromocytoma is a catecholamine-secreting tumour of the adrenal medulla (paragangliomas arise outside the adrenal). The classic triad is episodic headache, sweating and palpitations, with paroxysmal or sustained hypertension.",
    "The first test is plasma free metanephrines or 24-hour urinary fractionated metanephrines. These are breakdown products of catecholamines and are highly sensitive.",
    "If positive, localise with CT or MRI of the abdomen. Functional imaging (MIBG, or PET) is used for extra-adrenal or metastatic disease.",
    "Treatment: alpha-blockade first (phenoxybenzamine or doxazosin), then a beta-blocker if needed, before surgical removal. Starting a beta-blocker first can precipitate a hypertensive crisis from unopposed alpha stimulation.",
    "Up to a third are hereditary (MEN2, von Hippel-Lindau, NF1, SDH mutations), so offer genetic testing."
  ],
  why:[
    "The aldosterone-to-renin ratio screens for hyperaldosteronism, which causes sustained rather than episodic hypertension.",
    "",
    "The dexamethasone suppression test screens for Cushing's syndrome.",
    "Calcium may be relevant in MEN syndromes but doesn't diagnose phaeochromocytoma.",
    "Functional imaging comes after biochemical confirmation."
  ],
  key:"Episodic headache, sweating, palpitations and paroxysmal hypertension suggest phaeochromocytoma. Test plasma or urine metanephrines, and alpha-block before any beta-blocker or surgery.",
  ref:"Endocrine Society guideline on phaeochromocytoma and paraganglioma; NICE NG136 (secondary causes)"
},
{
  topic:"Coarctation of the aorta",
  stem:"A 19-year-old man is found to have a BP of 168/94 mmHg in his right arm at a university health check. His femoral pulses are weak and delayed compared with his radial pulses. There is an ejection systolic murmur heard over the back between the shoulder blades. Chest X-ray shows notching of the lower borders of several ribs.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Essential hypertension",
    "Phaeochromocytoma",
    "Aortic stenosis",
    "Renal artery stenosis",
    "Coarctation of the aorta"
  ],
  answer:4,
  explain:[
    "Coarctation of the aorta is a narrowing, usually just beyond the left subclavian artery near the ductus arteriosus. It causes hypertension in the arms with weak, delayed femoral pulses (radio-femoral delay) and a lower BP in the legs.",
    "Collateral vessels through the intercostal arteries cause rib notching on chest X-ray and may produce murmurs over the back. A '3 sign' may be seen on the aortic outline.",
    "Associations: bicuspid aortic valve (common), Turner syndrome, berry aneurysms and other congenital heart defects.",
    "Diagnosis: echocardiography, then CT or MR angiography. Treatment is balloon angioplasty with stenting, or surgical repair.",
    "Even after repair, patients need lifelong follow-up for hypertension, recoarctation, aneurysm and aortic valve disease. Always check femoral pulses in young people with hypertension."
  ],
  why:[
    "Essential hypertension doesn't cause radio-femoral delay or rib notching.",
    "Phaeochromocytoma causes episodic symptoms, not a pulse discrepancy.",
    "Aortic stenosis causes an ejection murmur at the right upper sternal edge radiating to the carotids, with a slow-rising pulse, not radio-femoral delay.",
    "Renal artery stenosis doesn't cause rib notching or radio-femoral delay.",
    ""
  ],
  key:"Hypertension in a young person with radio-femoral delay and rib notching is coarctation of the aorta. Look for a bicuspid valve and Turner syndrome, and check femoral pulses in young hypertensives.",
  ref:"ESC guidelines on adult congenital heart disease; NICE NG136 (secondary causes)"
}
]);
