addBatch("Cardiology", [
{
  topic:"STEMI: primary PCI",
  stem:"A 58-year-old man has had 90 minutes of crushing central chest pain radiating to his left arm, with sweating and nausea. His ECG shows 3 mm ST elevation in leads V1-V4. BP is 132/84 mmHg and SpO2 97% on air. He has been given aspirin 300 mg. The hospital has a 24-hour primary PCI service that can deliver PCI within 60 minutes.",
  lead:"What is the most appropriate reperfusion strategy?",
  options:[
    "Fibrinolysis with tenecteplase now",
    "Fondaparinux and coronary angiography within 72 hours",
    "Primary percutaneous coronary intervention",
    "Repeat troponin at 3 hours before deciding",
    "Coronary artery bypass grafting"
  ],
  answer:2,
  explain:[
    "He has an acute anterior STEMI (ST elevation in contiguous leads V1-V4) presenting within 12 hours of onset.",
    "NICE NG185: offer coronary angiography with follow-on primary PCI if indicated, as the preferred reperfusion strategy for people with acute STEMI if presenting within 12 hours of onset and primary PCI can be delivered within 120 minutes of the time when fibrinolysis could have been given.",
    "Don't wait for troponin results: the ECG and history make the diagnosis, and every minute of delay increases myocardial loss.",
    "Antiplatelet therapy for primary PCI (NG185): prasugrel with aspirin if not on an oral anticoagulant (consider ticagrelor or clopidogrel if aged 75 or over with high bleeding risk); clopidogrel with aspirin if on an oral anticoagulant. Give oxygen only if SpO2 is below 94%.",
    "Radial access is preferred, and unfractionated heparin with bailout GPIIb/IIIa inhibitor is used during the procedure."
  ],
  why:[
    "Fibrinolysis is used only if primary PCI can't be delivered within 120 minutes of when fibrinolysis could have been given.",
    "Fondaparinux with angiography within 72 hours is the pathway for NSTEMI, not STEMI.",
    "",
    "STEMI is diagnosed on the ECG and history, so waiting for troponin delays reperfusion.",
    "CABG isn't the emergency reperfusion strategy for STEMI, though it may be needed for some anatomy or mechanical complications."
  ],
  key:"STEMI within 12 hours: primary PCI if it can be delivered within 120 minutes of when fibrinolysis could be given; otherwise fibrinolysis. Don't wait for troponin.",
  ref:"NICE NG185 Acute coronary syndromes (2020)"
},
{
  topic:"STEMI: fibrinolysis when PCI is delayed",
  stem:"A 63-year-old woman on a Scottish island has had 2 hours of severe central chest pain. Her ECG shows ST elevation in II, III and aVF. The nearest primary PCI centre is a 3-hour transfer away. She has no history of stroke, recent surgery or bleeding, and her BP is 138/86 mmHg.",
  lead:"What is the most appropriate reperfusion treatment?",
  options:[
    "Fibrinolysis, with an antithrombin given at the same time",
    "Transfer for primary PCI regardless of delay",
    "Aspirin alone and observation",
    "Fondaparinux and angiography within 72 hours",
    "Wait until she arrives at the PCI centre to decide"
  ],
  answer:0,
  explain:[
    "She has an inferior STEMI within 12 hours of onset. Primary PCI can't be delivered within 120 minutes of when fibrinolysis could be given, because of transfer time.",
    "NICE NG185: offer fibrinolysis to people with acute STEMI presenting within 12 hours of onset if primary PCI can't be delivered within 120 minutes. Give an antithrombin at the same time.",
    "Check contraindications: previous haemorrhagic stroke, recent ischaemic stroke, intracranial neoplasm, active bleeding, recent major surgery or trauma, aortic dissection, and severe uncontrolled hypertension.",
    "Do an ECG 60-90 minutes after fibrinolysis. If residual ST elevation suggests failed reperfusion, offer immediate angiography with follow-on PCI (rescue PCI). Don't repeat fibrinolysis.",
    "Consider angiography during the same admission for people who are stable after successful fibrinolysis."
  ],
  why:[
    "",
    "A 3-hour transfer exceeds the 120-minute window, and fibrinolysis gives faster reperfusion here.",
    "STEMI needs reperfusion. Aspirin alone isn't enough.",
    "This is the NSTEMI pathway.",
    "Delaying reperfusion increases infarct size and mortality."
  ],
  key:"If primary PCI can't happen within 120 minutes of when fibrinolysis could be given, give fibrinolysis with an antithrombin. Check the ECG at 60-90 minutes and arrange rescue PCI if it has failed.",
  ref:"NICE NG185 Acute coronary syndromes (fibrinolysis)"
},
{
  topic:"Failed fibrinolysis",
  stem:"A 55-year-old man received tenecteplase for an anterior STEMI 75 minutes ago because primary PCI wasn't available in time. He still has chest pain, and the repeat ECG shows ST elevation in V2-V5 that has fallen by less than 50% compared with the initial ECG. He is haemodynamically stable.",
  lead:"What is the most appropriate next step?",
  options:[
    "Give a second dose of tenecteplase",
    "Observe and repeat the ECG in 6 hours",
    "Start fondaparinux and plan angiography in 72 hours",
    "Give IV morphine and nitrates only",
    "Immediate coronary angiography with follow-on PCI (rescue PCI)"
  ],
  answer:4,
  explain:[
    "Failed reperfusion after fibrinolysis is suggested by persistent chest pain and less than 50% resolution of ST elevation on an ECG 60-90 minutes after treatment.",
    "NICE NG185: offer immediate coronary angiography with follow-on PCI if indicated for people whose ECG shows residual ST elevation suggesting failed reperfusion. Don't repeat fibrinolysis.",
    "Arrange urgent transfer to a PCI centre with specialist cardiology input.",
    "Recurrent ischaemia after fibrinolysis also needs immediate specialist advice and angiography.",
    "Continue dual antiplatelet therapy and antithrombin as per protocol."
  ],
  why:[
    "NICE says not to repeat fibrinolytic therapy. Rescue PCI is the treatment for failed fibrinolysis.",
    "Delay prolongs ischaemia and increases infarct size.",
    "This is the NSTEMI pathway and too slow for failed reperfusion of a STEMI.",
    "Symptom relief doesn't restore blood flow.",
    ""
  ],
  key:"Check the ECG 60-90 minutes after fibrinolysis. Persistent ST elevation (under 50% resolution) means failed reperfusion: arrange immediate angiography and rescue PCI, not repeat fibrinolysis.",
  ref:"NICE NG185 Acute coronary syndromes (fibrinolysis)"
},
{
  topic:"STEMI: antiplatelet choice for primary PCI",
  stem:"A 61-year-old man with an acute inferior STEMI is going for primary PCI. He has had aspirin 300 mg. He has no history of stroke or TIA, isn't taking an anticoagulant, and has no high bleeding risk. He weighs 82 kg.",
  lead:"According to NICE, which second antiplatelet should be given with aspirin?",
  options:[
    "Clopidogrel",
    "Prasugrel",
    "Dipyridamole",
    "No second antiplatelet",
    "Warfarin"
  ],
  answer:1,
  explain:[
    "NICE NG185: for people with STEMI undergoing PCI, offer prasugrel as part of dual antiplatelet therapy with aspirin if they aren't already taking an oral anticoagulant.",
    "For people aged 75 or over, consider whether the bleeding risk with prasugrel outweighs its effectiveness, and if so use ticagrelor or clopidogrel. Prasugrel is contraindicated after a previous stroke or TIA.",
    "If the person is already on an oral anticoagulant (e.g. for AF), use clopidogrel with aspirin, because of the bleeding risk.",
    "For STEMI not treated with PCI, offer ticagrelor with aspirin unless there is a high bleeding risk (then clopidogrel, or aspirin alone).",
    "Dual antiplatelet therapy usually continues for up to 12 months after ACS, then aspirin alone lifelong (unless anticoagulated)."
  ],
  why:[
    "Clopidogrel is reserved for people on oral anticoagulation, or as an alternative when the bleeding risk with prasugrel or ticagrelor is too high.",
    "",
    "Dipyridamole isn't used in ACS.",
    "Dual antiplatelet therapy reduces stent thrombosis and recurrent MI after PCI.",
    "Warfarin isn't an antiplatelet and isn't routine after STEMI without another indication."
  ],
  key:"For STEMI with primary PCI and no anticoagulant, NICE recommends prasugrel plus aspirin. Use clopidogrel if they are on an oral anticoagulant; avoid prasugrel after stroke or TIA.",
  ref:"NICE NG185 Acute coronary syndromes (antiplatelet therapy)"
},
{
  topic:"ACS antiplatelet in a patient on anticoagulation",
  stem:"A 72-year-old woman with permanent atrial fibrillation on apixaban presents with an NSTEMI. Angiography shows a tight left anterior descending stenosis, and she is going to have PCI. Her renal function is normal.",
  lead:"Which P2Y12 inhibitor is most appropriate alongside aspirin around PCI?",
  options:[
    "Prasugrel",
    "Ticagrelor",
    "Cangrelor long term",
    "Clopidogrel",
    "No P2Y12 inhibitor"
  ],
  answer:3,
  explain:[
    "People who need ongoing oral anticoagulation (e.g. AF) and have ACS with PCI have a high bleeding risk on triple therapy.",
    "NICE NG185: for unstable angina or NSTEMI with PCI, offer clopidogrel as part of dual antiplatelet therapy with aspirin if there is a separate indication for ongoing oral anticoagulation. Prasugrel or ticagrelor are used if there is none.",
    "Triple therapy (anticoagulant, aspirin, clopidogrel) is usually kept as short as possible, then dual therapy (anticoagulant plus clopidogrel), as decided by the cardiology team according to bleeding and ischaemic risk.",
    "Give a proton pump inhibitor for gastric protection while on combined antithrombotic therapy.",
    "Reassess bleeding risk with tools such as ORBIT, and address modifiable risks (BP, alcohol, NSAIDs)."
  ],
  why:[
    "Prasugrel with an anticoagulant carries an excessive bleeding risk.",
    "Ticagrelor with an anticoagulant also increases bleeding. NICE recommends clopidogrel in this situation.",
    "Cangrelor is an IV agent used during PCI, not a long-term option.",
    "",
    "A P2Y12 inhibitor is needed after stenting to prevent stent thrombosis."
  ],
  key:"For ACS with PCI in someone who needs ongoing anticoagulation (e.g. AF), use clopidogrel as the P2Y12 inhibitor, keep triple therapy as short as possible, and give a PPI.",
  ref:"NICE NG185 Acute coronary syndromes"
},
{
  topic:"NSTEMI: initial antithrombin",
  stem:"A 67-year-old man has had intermittent central chest pain at rest over the past 6 hours. His ECG shows ST depression in V4-V6, and his high-sensitivity troponin is raised and rising. He has had aspirin 300 mg. His creatinine is 92 µmol/L and he has no bleeding history. Angiography is planned for the next day.",
  lead:"Which antithrombin is most appropriate now?",
  options:[
    "Alteplase",
    "Warfarin",
    "No antithrombin until angiography",
    "Fondaparinux",
    "Unfractionated heparin infusion only because of the renal function"
  ],
  answer:3,
  explain:[
    "This is an NSTEMI: ischaemic chest pain with ST depression and a rising troponin, without ST elevation.",
    "NICE NG185: offer fondaparinux to people with unstable angina or NSTEMI who don't have a high bleeding risk, unless they are having immediate coronary angiography.",
    "Consider unfractionated heparin (with monitoring) instead if there is significant renal impairment (creatinine above 265 µmol/L). Give extra unfractionated heparin in the catheter lab during PCI.",
    "Formally assess risk with a scoring system such as GRACE, to guide the timing of angiography.",
    "Fibrinolysis isn't used in NSTEMI."
  ],
  why:[
    "Fibrinolysis is of no benefit in NSTEMI and increases bleeding.",
    "Warfarin isn't an acute treatment for ACS.",
    "Antithrombin therapy is recommended in NSTEMI unless there is a high bleeding risk.",
    "",
    "His creatinine is normal. Unfractionated heparin is the alternative only with significant renal impairment (creatinine above 265 µmol/L)."
  ],
  key:"In NSTEMI, give fondaparinux unless there is a high bleeding risk or immediate angiography. Use unfractionated heparin if creatinine is above 265 µmol/L.",
  ref:"NICE NG185 Acute coronary syndromes (NSTEMI)"
},
{
  topic:"NSTEMI: timing of angiography",
  stem:"A 74-year-old woman with type 2 diabetes is admitted with an NSTEMI. She is pain-free on treatment and haemodynamically stable. Her predicted 6-month mortality using the GRACE score is 8%. She has no contraindication to angiography.",
  lead:"According to NICE, what is the most appropriate plan?",
  options:[
    "Consider coronary angiography, with follow-on PCI if indicated, within 72 hours of admission",
    "Conservative management with no angiography",
    "Immediate fibrinolysis",
    "Outpatient exercise tolerance test in 6 weeks",
    "Angiography only if she has another episode of pain"
  ],
  answer:0,
  explain:[
    "NICE NG185: assess risk with an established score (e.g. GRACE) once NSTEMI is diagnosed.",
    "Consider coronary angiography, with follow-on PCI if indicated, within 72 hours of first admission for people with intermediate or higher risk (predicted 6-month mortality above 3.0%) and no contraindications.",
    "Offer immediate angiography if the person is clinically unstable (e.g. ongoing pain, haemodynamic instability, arrhythmia, heart failure).",
    "For low-risk people (3.0% or below), consider conservative management, and angiography if ischaemia recurs or is shown on testing.",
    "Younger people with low mortality scores may still benefit from early angiography."
  ],
  why:[
    "",
    "Her GRACE risk of 8% favours an invasive strategy.",
    "Fibrinolysis isn't used in NSTEMI.",
    "Exercise testing doesn't replace angiography for intermediate or high-risk NSTEMI.",
    "An invasive strategy is recommended for her risk level without waiting for further pain."
  ],
  key:"NSTEMI with GRACE 6-month mortality above 3%: consider angiography within 72 hours. Do it immediately if unstable, and consider a conservative approach for low risk.",
  ref:"NICE NG185 Acute coronary syndromes (NSTEMI)"
},
{
  topic:"Oxygen in acute coronary syndrome",
  stem:"A 66-year-old man with suspected ACS has central chest pain. His SpO2 is 97% on air, respiratory rate 18/min, and he has no history of lung disease. A student starts to put on high-flow oxygen through a non-rebreathe mask.",
  lead:"What is the most appropriate advice about oxygen?",
  options:[
    "Give 15 L/min oxygen to all patients with chest pain",
    "Don't routinely give oxygen; monitor SpO2 and only give it if SpO2 is below 94%, aiming for 94-98%",
    "Give 28% oxygen to all patients with ACS",
    "Give oxygen only if the troponin is raised",
    "Give oxygen to keep saturations at 100%"
  ],
  answer:1,
  explain:[
    "NICE CG95: don't routinely give oxygen to people with suspected ACS. Monitor SpO2 with pulse oximetry as soon as possible.",
    "Offer supplemental oxygen only if SpO2 is below 94% in people not at risk of hypercapnic respiratory failure, aiming for 94-98%. For people with COPD at risk of hypercapnia, aim for 88-92% until blood gases are available.",
    "Excess oxygen (hyperoxia) may cause coronary vasoconstriction and has no benefit in people with normal saturations.",
    "Other immediate care: aspirin 300 mg (unless allergic), GTN, IV opioid for pain if needed, a 12-lead ECG as soon as possible, and urgent transfer.",
    "Be aware that pulse oximeters may overestimate saturations in people with darker skin."
  ],
  why:[
    "High-flow oxygen for everyone isn't recommended and may be harmful.",
    "",
    "Routine oxygen at any concentration isn't recommended when saturations are normal.",
    "Oxygen use is guided by saturations, not troponin.",
    "Aiming for 100% causes hyperoxia without benefit."
  ],
  key:"In suspected ACS, don't give oxygen routinely. Give it only if SpO2 is below 94% (target 94-98%, or 88-92% if at risk of hypercapnia).",
  ref:"NICE CG95 Recent-onset chest pain of suspected cardiac origin"
},
{
  topic:"Suspected ACS in primary care",
  stem:"A 59-year-old man attends his GP surgery saying he had 30 minutes of central chest tightness with sweating while walking to the surgery 2 hours ago. He is now pain-free. A 12-lead ECG in the surgery shows new T-wave inversion in V2-V5. His observations are normal.",
  lead:"What is the most appropriate action?",
  options:[
    "Arrange an outpatient exercise test",
    "Refer to the rapid-access chest pain clinic within 2 weeks",
    "Arrange a troponin test at the GP surgery and review the result tomorrow",
    "Prescribe GTN and review in a week",
    "Give aspirin 300 mg and refer to hospital as an emergency (999)"
  ],
  answer:4,
  explain:[
    "NICE CG95: refer people with suspected ACS to hospital as an emergency if they currently have chest pain, or are pain-free but had chest pain in the last 12 hours and a resting 12-lead ECG is abnormal or not available.",
    "Refer for urgent same-day assessment if they had chest pain in the last 12 hours but are now pain-free with a normal ECG. If the pain was 12-72 hours ago, refer for assessment in hospital (urgency based on clinical judgement). If more than 72 hours ago, do a full assessment including ECG and troponin.",
    "Give aspirin 300 mg as soon as possible unless allergic, and send a written record with the patient. Recording the ECG shouldn't delay transfer.",
    "Don't use the response to GTN to diagnose or exclude ACS.",
    "T-wave inversion in V2-V5 can indicate a critical proximal LAD stenosis (Wellens' syndrome), which has a high risk of anterior MI."
  ],
  why:[
    "Exercise testing in suspected ACS is unsafe and inappropriate.",
    "The rapid-access chest pain clinic is for suspected stable angina, not suspected ACS.",
    "Primary care troponin testing delays emergency care and isn't recommended in recent suspected ACS.",
    "Delaying assessment risks MI and death.",
    ""
  ],
  key:"Suspected ACS with pain in the last 12 hours and an abnormal ECG (or ongoing pain): give aspirin 300 mg and send to hospital as an emergency.",
  ref:"NICE CG95 Recent-onset chest pain of suspected cardiac origin"
},
{
  topic:"Suspected stable angina: first-line investigation",
  stem:"A 56-year-old man has 2 months of central chest tightness that comes on when he walks uphill and goes within 3-4 minutes of resting. He has hypertension and smokes. Examination and resting ECG are normal.",
  lead:"According to NICE, what is the most appropriate first-line diagnostic test?",
  options:[
    "Exercise tolerance test",
    "Invasive coronary angiography",
    "CT coronary angiography",
    "Echocardiogram",
    "24-hour ECG monitoring"
  ],
  answer:2,
  explain:[
    "NICE CG95 defines angina by three features: constricting discomfort in the front of the chest, neck, shoulders, jaw or arms; brought on by physical exertion; and relieved by rest or GTN within about 5 minutes. All three is typical angina, two is atypical angina, and one or none is non-anginal chest pain.",
    "If clinical assessment suggests typical or atypical angina, offer 64-slice (or above) CT coronary angiography as the first-line test. Also offer it if non-anginal pain comes with ST-T changes or Q waves on the resting ECG.",
    "If CT angiography shows coronary disease of uncertain significance, offer functional imaging (e.g. stress perfusion MRI, stress echocardiography or myocardial perfusion scintigraphy). Invasive angiography is a third-line test.",
    "Exercise ECG is no longer recommended for diagnosing stable angina because of its poor accuracy.",
    "Start symptom relief and secondary prevention while investigations are under way."
  ],
  why:[
    "NICE doesn't recommend exercise ECG to diagnose or exclude stable angina.",
    "Invasive angiography is third-line, after CT angiography and functional testing are non-diagnostic.",
    "",
    "Echocardiography assesses structure and function but doesn't diagnose coronary disease.",
    "Ambulatory ECG is for arrhythmias, not angina diagnosis."
  ],
  key:"For typical or atypical angina, the first-line test is CT coronary angiography. Exercise ECG is no longer recommended.",
  ref:"NICE CG95 Recent-onset chest pain of suspected cardiac origin (2016 update)"
},
{
  topic:"Stable angina: first-line drug treatment",
  stem:"A 62-year-old woman has stable angina confirmed on CT coronary angiography, with moderate disease not needing revascularisation. She has angina about twice a week on exertion. Her heart rate is 78/min and BP 138/82 mmHg. She has no asthma or heart failure. She already takes aspirin and atorvastatin.",
  lead:"What is the most appropriate anti-anginal treatment?",
  options:[
    "Sublingual GTN as needed plus a beta-blocker or a calcium-channel blocker",
    "Ivabradine as first-line",
    "Long-acting nitrate alone",
    "Nicorandil as first-line",
    "Refer for CABG"
  ],
  answer:0,
  explain:[
    "NICE CG126: offer a short-acting nitrate (sublingual GTN) for preventing and relieving attacks, and either a beta-blocker or a calcium-channel blocker as first-line treatment to prevent angina.",
    "If one drug doesn't control symptoms, switch to the other or combine a beta-blocker with a dihydropyridine calcium-channel blocker (e.g. modified-release nifedipine or amlodipine). Avoid combining a beta-blocker with verapamil (risk of heart block).",
    "Second-line add-ons (if first-line drugs are not tolerated or not enough): long-acting nitrate, ivabradine, nicorandil or ranolazine. Consider revascularisation if symptoms aren't controlled.",
    "Secondary prevention: aspirin 75 mg, a statin, an ACE inhibitor if diabetic, BP control, stopping smoking and exercise.",
    "Teach GTN use: sit down, take a dose, repeat after 5 minutes if needed, and call 999 if the pain persists 5 minutes after the second dose."
  ],
  why:[
    "",
    "Ivabradine is a second-line option.",
    "Long-acting nitrates are second-line, and tolerance develops without a nitrate-free period.",
    "Nicorandil is second-line and can cause ulceration.",
    "Revascularisation is considered when symptoms aren't controlled with optimal medical treatment."
  ],
  key:"Stable angina: GTN for attacks, plus a beta-blocker or calcium-channel blocker first-line. Long-acting nitrates, ivabradine, nicorandil and ranolazine are second-line.",
  ref:"NICE CG126 Stable angina: management"
},
{
  topic:"Secondary prevention after myocardial infarction",
  stem:"A 59-year-old man is being discharged 4 days after primary PCI for an anterior STEMI. Echocardiography shows mildly reduced left ventricular function (ejection fraction 48%). He is on aspirin and prasugrel. BP is 128/78 mmHg, heart rate 72/min and creatinine is normal.",
  lead:"Which additional drugs should he be offered as secondary prevention?",
  options:[
    "Warfarin and digoxin",
    "Amiodarone and furosemide",
    "An ACE inhibitor, a beta-blocker and a high-intensity statin (atorvastatin 80 mg)",
    "A calcium-channel blocker only",
    "No further drugs; review at 6 weeks"
  ],
  answer:2,
  explain:[
    "NICE NG185 (MI secondary prevention): offer all people after MI an ACE inhibitor, dual antiplatelet therapy (aspirin plus a second antiplatelet, usually for up to 12 months), a beta-blocker and a statin.",
    "NICE NG238: for secondary prevention, start atorvastatin 80 mg (lower if interactions or a high risk of side effects). Aim for LDL cholesterol of 2.0 mmol/L or less (or non-HDL of 2.6 mmol/L or less), adding ezetimibe or other treatments if needed.",
    "If there is heart failure with reduced ejection fraction, add an aldosterone antagonist (e.g. eplerenone) and treat as for heart failure.",
    "Offer cardiac rehabilitation, starting before discharge (exercise, education, psychological support), and advise on stopping smoking, diet, alcohol and physical activity.",
    "Driving: DVLA rules after ACS for Group 1 depend on treatment (e.g. 1 week after successful angioplasty if no other disqualifying condition). Sexual activity can usually resume after about 4 weeks if well."
  ],
  why:[
    "Warfarin and digoxin aren't routine secondary prevention after MI.",
    "Amiodarone and diuretics aren't routine. They are used only for specific indications.",
    "",
    "A calcium-channel blocker alone doesn't give the prognostic benefit of an ACE inhibitor, beta-blocker and statin.",
    "Secondary prevention should start before discharge."
  ],
  key:"After MI, offer an ACE inhibitor, a beta-blocker, dual antiplatelet therapy (usually for 12 months), atorvastatin 80 mg and cardiac rehabilitation.",
  ref:"NICE NG185 Acute coronary syndromes (secondary prevention); NICE NG238 Cardiovascular disease: risk assessment and reduction"
},
{
  topic:"Dressler's syndrome (post-MI pericarditis)",
  stem:"A 63-year-old man had an anterior STEMI treated with PCI 3 weeks ago. He now has 2 days of sharp central chest pain that is worse lying flat and when breathing in, and eases when he sits forward. He has a low-grade fever. There is a pericardial rub. ECG shows widespread saddle-shaped ST elevation with PR depression. CRP is 64 mg/L. Echocardiography shows a small pericardial effusion without tamponade.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Re-infarction",
    "Dressler's syndrome (post-cardiac injury pericarditis)",
    "Left ventricular aneurysm",
    "Pulmonary embolism",
    "Aortic dissection"
  ],
  answer:1,
  explain:[
    "Dressler's syndrome is an autoimmune pericarditis that occurs weeks to months after MI, cardiac surgery or trauma. It is now less common with early reperfusion.",
    "Features: pleuritic, positional chest pain (better sitting forward), fever, a pericardial rub, raised inflammatory markers, and sometimes pericardial or pleural effusions.",
    "ECG shows widespread concave ST elevation with PR depression, unlike the territorial ST elevation of re-infarction.",
    "Treatment: NSAIDs or high-dose aspirin (aspirin is preferred after MI) with colchicine. Monitor for tamponade.",
    "Early pericarditis can also occur within the first few days after a transmural MI."
  ],
  why:[
    "Re-infarction causes territorial ST elevation and ischaemic pain, not positional pleuritic pain with PR depression.",
    "",
    "A ventricular aneurysm causes persistent ST elevation in the infarct territory and heart failure or arrhythmia, not fever and pleuritic pain.",
    "PE can cause pleuritic pain, but not a pericardial rub with widespread saddle-shaped ST elevation.",
    "Dissection causes sudden tearing pain radiating to the back, with pulse or BP differences."
  ],
  key:"Pleuritic, positional chest pain with fever and a rub weeks after MI, with widespread saddle ST elevation, is Dressler's syndrome. Treat with aspirin or NSAIDs and colchicine.",
  ref:"ESC guidelines on pericardial diseases; core cardiology"
},
{
  topic:"Post-MI papillary muscle rupture",
  stem:"A 70-year-old woman is on day 4 after an inferior STEMI. She suddenly becomes very short of breath. Her BP is 86/52 mmHg, heart rate 118/min and SpO2 84%. There is a new loud pansystolic murmur at the apex radiating to the axilla, and crackles throughout both lungs. Chest X-ray shows pulmonary oedema.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Ventricular septal rupture",
    "Dressler's syndrome",
    "Pulmonary embolism",
    "Acute mitral regurgitation from papillary muscle rupture",
    "Left ventricular aneurysm"
  ],
  answer:3,
  explain:[
    "Mechanical complications of MI typically occur within the first week, especially in late-presenting or unreperfused infarcts.",
    "Papillary muscle rupture (commonly the posteromedial papillary muscle, which has a single blood supply, often after inferior MI) causes acute severe mitral regurgitation: sudden pulmonary oedema and cardiogenic shock with a new apical pansystolic murmur radiating to the axilla. The murmur may be soft or absent because of rapid pressure equalisation.",
    "Confirm with urgent echocardiography. Stabilise with vasodilators, inotropes and diuretics, and mechanical support such as an intra-aortic balloon pump, while arranging emergency surgery (mitral repair or replacement).",
    "Ventricular septal rupture also causes a new pansystolic murmur, heard at the left sternal edge, with a step-up in oxygen saturation in the right ventricle.",
    "Free wall rupture causes sudden tamponade and electromechanical dissociation."
  ],
  why:[
    "Septal rupture causes a pansystolic murmur at the left sternal edge, often with a thrill, rather than an apical murmur radiating to the axilla.",
    "Dressler's syndrome occurs weeks later with pericarditic pain.",
    "PE doesn't cause a new apical pansystolic murmur.",
    "",
    "An aneurysm develops weeks later, causing heart failure, arrhythmias or thrombus, not sudden severe MR."
  ],
  key:"Sudden pulmonary oedema and shock days after MI with a new apical pansystolic murmur is papillary muscle rupture (acute MR). Arrange emergency echocardiography and surgery.",
  ref:"ESC STEMI guidelines (mechanical complications); core cardiology"
},
{
  topic:"Left ventricular aneurysm after MI",
  stem:"A 66-year-old man had a large anterior STEMI that presented late and wasn't reperfused 8 weeks ago. He now has breathlessness on exertion. His ECG shows persistent ST elevation in V1-V4 with Q waves. Echocardiography shows a thin, dyskinetic, bulging area of the left ventricular apex with mural thrombus.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Acute re-infarction",
    "Pericarditis",
    "Hypertrophic cardiomyopathy",
    "Ventricular septal rupture",
    "Left ventricular aneurysm"
  ],
  answer:4,
  explain:[
    "A left ventricular aneurysm is a thin, scarred, dyskinetic segment of ventricular wall after a large transmural MI, usually anterior and apical.",
    "Features: heart failure, ventricular arrhythmias, systemic emboli from mural thrombus, and persistent ST elevation more than a few weeks after MI.",
    "Persistent ST elevation with Q waves weeks after MI, without new symptoms of ischaemia, suggests an aneurysm rather than re-infarction.",
    "Management: heart failure therapy, anticoagulation for mural thrombus, management of arrhythmias, and sometimes surgical aneurysmectomy.",
    "Early reperfusion reduces the risk of aneurysm formation."
  ],
  why:[
    "Re-infarction comes with new ischaemic symptoms and a rise in troponin.",
    "Pericarditis causes widespread saddle ST elevation with pleuritic pain.",
    "HCM causes thickened, not thinned, ventricular walls.",
    "Septal rupture occurs within days of MI with a new murmur and shock.",
    ""
  ],
  key:"Persistent ST elevation weeks after a large anterior MI, with a dyskinetic, thinned apex on echo, is a left ventricular aneurysm. It carries risks of heart failure, arrhythmia and thrombus.",
  ref:"Core cardiology (complications of MI)"
},
{
  topic:"Right ventricular infarction",
  stem:"A 68-year-old man has an inferior STEMI (ST elevation in II, III and aVF). After a dose of sublingual GTN his BP drops from 118/74 to 76/48 mmHg. His JVP is raised but his lung fields are clear. Right-sided chest leads show ST elevation in V4R.",
  lead:"What is the most appropriate immediate management of his hypotension?",
  options:[
    "Cautious IV fluid boluses, avoiding further nitrates and diuretics, while arranging urgent reperfusion",
    "IV furosemide",
    "More GTN by IV infusion",
    "IV morphine and diamorphine",
    "IV metoprolol"
  ],
  answer:0,
  explain:[
    "Right ventricular infarction complicates up to a third of inferior STEMIs, usually from proximal right coronary artery occlusion. Record right-sided leads (V4R) in every inferior STEMI.",
    "Classic triad: hypotension, a raised JVP and clear lungs. The right ventricle depends on preload.",
    "Nitrates, opioids and diuretics reduce preload and can cause profound hypotension, so avoid them.",
    "Treat with cautious IV fluid boluses to support RV filling, inotropes if needed, and urgent reperfusion (primary PCI). Maintain AV synchrony, because heart block is common, and pace if needed.",
    "Monitor for bradyarrhythmias, which are common in inferior MI."
  ],
  why:[
    "",
    "Diuretics reduce preload and worsen hypotension in RV infarction.",
    "More nitrates would worsen preload-dependent hypotension.",
    "Opioids are venodilators and can worsen hypotension.",
    "Beta-blockers in a hypotensive patient with RV infarction may cause shock and bradycardia."
  ],
  key:"Inferior STEMI with hypotension, raised JVP and clear lungs (ST elevation in V4R) is RV infarction. Give fluids, avoid nitrates, opioids and diuretics, and reperfuse urgently.",
  ref:"ESC STEMI guidelines; core cardiology"
},
{
  topic:"Primary prevention: starting a statin",
  stem:"A 56-year-old man with hypertension, who smokes, has a QRISK3 10-year cardiovascular risk of 14%. He has made lifestyle changes over 3 months, but his risk remains similar. Total cholesterol is 6.1 mmol/L and non-HDL cholesterol 4.6 mmol/L. LFTs, renal function and thyroid function are normal. He wants to discuss treatment.",
  lead:"According to NICE, what is the most appropriate lipid-lowering treatment?",
  options:[
    "Atorvastatin 80 mg",
    "Ezetimibe alone",
    "Simvastatin 10 mg",
    "Atorvastatin 20 mg",
    "No drug treatment until the QRISK3 is 20% or more"
  ],
  answer:3,
  explain:[
    "NICE NG238: use QRISK3 for people aged 25-84 without CVD. Offer atorvastatin 20 mg for primary prevention to people with a 10-year risk of 10% or more, after discussing the risks and benefits and optimising lifestyle. Statins can also be considered below 10% if the person prefers.",
    "Check baseline lipids (including non-HDL), HbA1c, renal function, LFTs (ALT or AST) and TSH if dyslipidaemia is present, before starting.",
    "Aim for a reduction in non-HDL cholesterol of more than 40% at 3 months. If not achieved, check adherence and consider increasing the dose.",
    "For secondary prevention (established CVD), the starting dose is atorvastatin 80 mg.",
    "Recheck LFTs at 3 and 12 months. Don't stop statins for minor transaminase rises below 3 times the upper limit of normal."
  ],
  why:[
    "80 mg is the secondary prevention dose.",
    "Ezetimibe alone isn't first-line for primary prevention when a statin can be used.",
    "Low-intensity statins aren't recommended. NICE recommends high-intensity atorvastatin.",
    "",
    "The NICE threshold is 10%, not 20%."
  ],
  key:"Primary prevention: offer atorvastatin 20 mg if QRISK3 is 10% or more, aiming for a non-HDL reduction of more than 40%. For secondary prevention, start atorvastatin 80 mg.",
  ref:"NICE NG238 Cardiovascular disease: risk assessment and reduction, including lipid modification (2023)"
},
{
  topic:"Secondary prevention: lipid target not met",
  stem:"A 64-year-old woman had an NSTEMI 6 months ago and takes atorvastatin 80 mg daily, which she takes reliably and tolerates well. Her LDL cholesterol is 2.7 mmol/L (non-HDL 3.4 mmol/L).",
  lead:"According to NICE, what is the most appropriate next step?",
  options:[
    "Continue the current treatment, as she is on maximum dose",
    "Add ezetimibe",
    "Switch to simvastatin 40 mg",
    "Stop the statin and start fibrate",
    "Add omega-3 fish oil supplements"
  ],
  answer:1,
  explain:[
    "NICE NG238: for secondary prevention, aim for LDL cholesterol of 2.0 mmol/L or less, or non-HDL of 2.6 mmol/L or less.",
    "If this isn't achieved on the maximum tolerated dose of a high-intensity statin (after checking adherence and timing), consider adding ezetimibe.",
    "Further options if still above target include inclisiran or a PCSK9 inhibitor (alirocumab, evolocumab), according to NICE technology appraisal criteria, or bempedoic acid with ezetimibe if statins aren't tolerated.",
    "Don't offer fibrates, nicotinic acid, bile acid sequestrants or omega-3 fatty acids routinely for CVD prevention.",
    "Recheck lipids 2-3 months after changing treatment."
  ],
  why:[
    "Her LDL is above the NICE target, so treatment should be escalated.",
    "",
    "Simvastatin 40 mg is less potent than atorvastatin 80 mg.",
    "Fibrates aren't recommended for CVD prevention, and stopping the statin would remove its proven benefit.",
    "NICE doesn't recommend omega-3 supplements for CVD prevention."
  ],
  key:"Secondary prevention target: LDL 2.0 mmol/L or less (non-HDL 2.6 or less). If not reached on maximum tolerated atorvastatin, add ezetimibe, then consider inclisiran or a PCSK9 inhibitor.",
  ref:"NICE NG238 Cardiovascular disease: risk assessment and reduction, including lipid modification (2023)"
},
{
  topic:"Familial hypercholesterolaemia",
  stem:"A 34-year-old man has a total cholesterol of 10.2 mmol/L and LDL cholesterol of 7.8 mmol/L. His triglycerides are normal. He has thickened Achilles tendons with nodules, and his father had a myocardial infarction at 42. Thyroid function, renal function, LFTs and glucose are normal.",
  lead:"What is the most appropriate next step?",
  options:[
    "Calculate his QRISK3 score to decide on treatment",
    "Reassure and repeat the cholesterol in 5 years",
    "Start ezetimibe alone",
    "Start a fibrate",
    "Refer to a specialist lipid clinic for diagnosis (e.g. Simon Broome or DLCN criteria), genetic testing and cascade testing of relatives, and start high-intensity statin treatment"
  ],
  answer:4,
  explain:[
    "Familial hypercholesterolaemia (FH) is a common autosomal dominant disorder (about 1 in 250), usually caused by an LDL receptor mutation. It causes very high LDL cholesterol from birth and premature coronary heart disease.",
    "Clinical clues: very high total or LDL cholesterol, tendon xanthomata (Achilles, extensor tendons of the hands), corneal arcus before 45, and a family history of premature CHD or high cholesterol.",
    "NICE NG238: arrange specialist assessment if total cholesterol is above 9.0 mmol/L or non-HDL above 7.5 mmol/L, even without a family history. Diagnose using the Simon Broome or Dutch Lipid Clinic Network criteria, with genetic testing.",
    "Don't use QRISK3 in people with FH. They are already at high risk and it underestimates their risk.",
    "Treat with a high-intensity statin, aiming for at least a 50% LDL reduction, plus ezetimibe or PCSK9 inhibitors as needed. Offer cascade testing of first-degree relatives, including children."
  ],
  why:[
    "QRISK3 underestimates risk in FH and shouldn't be used.",
    "His cholesterol and family history need specialist assessment and treatment now.",
    "Ezetimibe alone isn't first-line. High-intensity statins are the basis of treatment.",
    "Fibrates don't treat raised LDL in FH.",
    ""
  ],
  key:"Total cholesterol above 9 mmol/L (non-HDL above 7.5), tendon xanthomata and a family history of premature CHD suggest familial hypercholesterolaemia. Refer, start a high-intensity statin and cascade-test relatives; don't use QRISK3.",
  ref:"NICE NG238 Cardiovascular disease (lipid modification); NICE CG71 Familial hypercholesterolaemia"
},
{
  topic:"Statin-associated muscle symptoms",
  stem:"A 68-year-old man started atorvastatin 80 mg after an MI 3 months ago. He now has aching and weakness in his thighs and shoulders, and dark urine. Creatine kinase is 4,800 U/L (upper limit 200 U/L). Creatinine is normal. He recently started clarithromycin for a chest infection.",
  lead:"What is the most appropriate management?",
  options:[
    "Continue the statin and recheck CK in 1 month",
    "Halve the atorvastatin dose and continue clarithromycin",
    "Stop the statin (and the interacting clarithromycin), check renal function and urine, and reassess",
    "Add coenzyme Q10 and continue",
    "Switch to simvastatin 80 mg"
  ],
  answer:2,
  explain:[
    "Statins can cause muscle symptoms ranging from aches with a normal CK, through myopathy, to rhabdomyolysis (a very high CK, myoglobinuria with dark urine, and acute kidney injury).",
    "NICE NG238: if muscle symptoms occur, measure CK. If CK is more than 5 times the upper limit of normal, stop the statin. Recheck CK in 7 days, and if it is still raised, don't restart the statin. Seek specialist advice.",
    "Risk factors include high doses, older age, hypothyroidism, renal impairment, and drug interactions. CYP3A4 inhibitors (clarithromycin, erythromycin, itraconazole), fibrates (especially gemfibrozil) and amlodipine or diltiazem with simvastatin are important examples.",
    "Check renal function, urine for myoglobin, and TSH. Give IV fluids if there are features of rhabdomyolysis.",
    "Once recovered, consider a lower dose, a different statin, or non-statin therapy for this patient with established CVD."
  ],
  why:[
    "A CK more than 5 times the upper limit with dark urine is dangerous, and the statin must be stopped.",
    "Halving the dose with an ongoing interaction doesn't adequately address the risk of rhabdomyolysis.",
    "",
    "Coenzyme Q10 lacks evidence and doesn't treat significant myopathy.",
    "Simvastatin 80 mg carries an even higher myopathy risk and interacts with clarithromycin."
  ],
  key:"Statin with muscle symptoms: check CK. If more than 5 times the upper limit (or rhabdomyolysis), stop the statin, look for interactions (e.g. clarithromycin) and check renal function.",
  ref:"NICE NG238 Cardiovascular disease (statin intolerance); MHRA statin interactions"
},
{
  topic:"Atrial fibrillation: stroke prevention",
  stem:"A 74-year-old woman has newly diagnosed persistent atrial fibrillation found at a routine check. She has hypertension and type 2 diabetes. Her rate is controlled on bisoprolol. Creatinine clearance is 62 mL/min. She has no history of bleeding, her Hb is normal and she isn't on antiplatelet drugs.",
  lead:"What is the most appropriate approach to stroke prevention?",
  options:[
    "Aspirin 75 mg",
    "No anticoagulation, as her rate is controlled",
    "Offer a direct-acting oral anticoagulant (e.g. apixaban)",
    "Dual antiplatelet therapy",
    "Warfarin with a target INR of 3.5"
  ],
  answer:2,
  explain:[
    "Assess stroke risk with CHA2DS2-VASc: congestive heart failure 1, hypertension 1, age 75 or over 2, diabetes 1, previous stroke or TIA 2, vascular disease 1, age 65-74 1, female sex 1. She scores 4 (hypertension, diabetes, age 65-74, female).",
    "NICE NG196: offer anticoagulation with a direct-acting oral anticoagulant (apixaban, dabigatran, edoxaban or rivaroxaban) to people with a CHA2DS2-VASc of 2 or more, taking bleeding risk into account. Consider it for men with a score of 1. If DOACs are contraindicated or unsuitable, offer a vitamin K antagonist.",
    "Assess bleeding risk with the ORBIT score and address modifiable risk factors (uncontrolled BP, alcohol, NSAIDs or antiplatelets, anaemia).",
    "Don't offer aspirin alone for stroke prevention in AF.",
    "Rate control doesn't remove the stroke risk. Anticoagulation decisions depend on stroke risk, not on the rhythm strategy."
  ],
  why:[
    "NICE says not to offer aspirin monotherapy for stroke prevention in AF.",
    "Stroke risk is independent of rate control.",
    "",
    "Dual antiplatelets aren't recommended for AF stroke prevention and carry bleeding risk.",
    "If warfarin is used, the target INR in AF is 2-3, and DOACs are first-line."
  ],
  key:"AF with CHA2DS2-VASc of 2 or more: offer a DOAC (e.g. apixaban), considering ORBIT bleeding risk. Never use aspirin alone for AF stroke prevention.",
  ref:"NICE NG196 Atrial fibrillation: diagnosis and management (2021)"
},
{
  topic:"Atrial fibrillation: first-line rate control",
  stem:"A 69-year-old man has permanent atrial fibrillation with palpitations and a resting ventricular rate of 118/min. He is haemodynamically stable. Echocardiography shows normal left ventricular function. He has no asthma and his BP is 142/84 mmHg. He is already anticoagulated.",
  lead:"What is the most appropriate initial rate-control drug?",
  options:[
    "Amiodarone",
    "Flecainide",
    "Sotalol",
    "Digoxin and verapamil together",
    "A standard beta-blocker (e.g. bisoprolol) or a rate-limiting calcium-channel blocker (diltiazem or verapamil)"
  ],
  answer:4,
  explain:[
    "NICE NG196: offer rate control as the first-line strategy for AF, except in people with a reversible cause, heart failure thought mainly caused by AF, new-onset AF (under 48 hours), atrial flutter suitable for ablation, or where rhythm control is more suitable on clinical judgement.",
    "First-line rate control is a standard beta-blocker (not sotalol) or a rate-limiting calcium-channel blocker (diltiazem or verapamil) as monotherapy, chosen by symptoms, heart rate, comorbidities and preference.",
    "Consider digoxin monotherapy only for non-paroxysmal AF in sedentary people. If monotherapy fails, combine any two of a beta-blocker, diltiazem or digoxin.",
    "Don't use amiodarone for long-term rate control.",
    "Avoid rate-limiting calcium-channel blockers in heart failure with reduced ejection fraction."
  ],
  why:[
    "NICE says not to offer amiodarone for long-term rate control.",
    "Flecainide is a rhythm-control drug, not for rate control, and is contraindicated in structural heart disease.",
    "Sotalol isn't a standard beta-blocker for rate control because of its pro-arrhythmic risk.",
    "Combining digoxin with verapamil isn't first-line, and verapamil with beta-blockers risks heart block.",
    ""
  ],
  key:"First-line AF rate control is a beta-blocker (not sotalol) or diltiazem or verapamil. Digoxin is for sedentary people. Don't use amiodarone for long-term rate control.",
  ref:"NICE NG196 Atrial fibrillation (rate control)"
},
{
  topic:"Atrial fibrillation with haemodynamic instability",
  stem:"A 71-year-old woman presents with palpitations and dizziness. ECG shows atrial fibrillation with a ventricular rate of 172/min. Her BP is 74/42 mmHg, she is confused, and she has cool peripheries. She has ongoing chest pain.",
  lead:"What is the most appropriate immediate management?",
  options:[
    "Emergency electrical cardioversion (synchronised DC shock) with sedation or anaesthesia",
    "Oral bisoprolol",
    "IV digoxin and review in 6 hours",
    "Start apixaban and arrange outpatient cardioversion",
    "IV flecainide"
  ],
  answer:0,
  explain:[
    "AF with life-threatening haemodynamic instability (shock, syncope, myocardial ischaemia or severe heart failure) needs emergency electrical cardioversion, without delaying for anticoagulation (NICE NG196 / Resuscitation Council UK tachycardia algorithm).",
    "Give synchronised DC shocks (up to 3 attempts) under sedation or general anaesthesia. If unsuccessful, give amiodarone 300 mg IV over 10-20 minutes and repeat the shock.",
    "Start heparin as soon as possible, and assess the need for long-term anticoagulation using CHA2DS2-VASc.",
    "Look for and treat precipitating causes (sepsis, ischaemia, electrolyte disturbance, thyrotoxicosis).",
    "Adverse features in tachycardia: shock (hypotension, pallor, sweating, confusion), syncope, myocardial ischaemia and heart failure."
  ],
  why:[
    "",
    "Oral drugs act too slowly in a shocked patient.",
    "Digoxin acts slowly and doesn't restore sinus rhythm in an unstable patient.",
    "Outpatient cardioversion is for stable AF. She needs emergency treatment now.",
    "IV flecainide isn't appropriate in shock and is contraindicated if there may be structural or ischaemic heart disease."
  ],
  key:"AF with adverse features (shock, syncope, ischaemia, heart failure) needs emergency synchronised DC cardioversion, with amiodarone if it fails. Don't delay for anticoagulation.",
  ref:"NICE NG196 Atrial fibrillation; Resuscitation Council UK tachycardia algorithm (2021)"
},
{
  topic:"Recent-onset atrial fibrillation: rhythm control",
  stem:"A 42-year-old man has had palpitations for 10 hours since a night of heavy drinking. ECG shows atrial fibrillation at 128/min. He is haemodynamically stable. He has no history of heart disease, his echocardiogram is structurally normal, and his CHA2DS2-VASc score is 0. Electrolytes and thyroid function are normal.",
  lead:"What is the most appropriate management?",
  options:[
    "Rate control with digoxin and discharge",
    "Long-term anticoagulation with warfarin",
    "Amiodarone loading for 4 weeks before any cardioversion",
    "Rhythm control with pharmacological cardioversion (e.g. flecainide) or electrical cardioversion, as onset is under 48 hours",
    "Wait 3 weeks on anticoagulation before cardioversion"
  ],
  answer:3,
  explain:[
    "AF of less than 48 hours' duration can be cardioverted without prolonged prior anticoagulation, because the risk of atrial thrombus is low. Heparin is given at presentation according to protocol.",
    "NICE NG196: for new-onset AF (under 48 hours) offer rate or rhythm control. For pharmacological cardioversion in people without structural or ischaemic heart disease, flecainide is an option. Amiodarone is used if there is structural heart disease. Electrical cardioversion is the alternative.",
    "If onset is over 48 hours or uncertain, rate-control first and give at least 3 weeks of therapeutic anticoagulation before elective cardioversion, or use TOE-guided cardioversion.",
    "'Holiday heart' AF after alcohol often reverts spontaneously. Advise on alcohol reduction.",
    "A 'pill-in-the-pocket' strategy (e.g. flecainide) may be considered for infrequent paroxysmal AF in people without structural heart disease."
  ],
  why:[
    "Digoxin is ineffective for acute rate control in active patients and doesn't cardiovert.",
    "With a CHA2DS2-VASc of 0, long-term anticoagulation isn't indicated.",
    "Amiodarone pre-loading isn't needed for structurally normal hearts with AF under 48 hours.",
    "",
    "The 3-week anticoagulation rule applies to AF over 48 hours or of unknown duration."
  ],
  key:"Stable AF of less than 48 hours: offer rhythm control (flecainide if there is no structural heart disease, amiodarone if there is, or DC cardioversion). If over 48 hours, anticoagulate for 3 weeks or use TOE first.",
  ref:"NICE NG196 Atrial fibrillation (rhythm control)"
},
{
  topic:"Atrial fibrillation: assessing bleeding risk",
  stem:"A 79-year-old man with atrial fibrillation (CHA2DS2-VASc 4) is about to start apixaban. He has moderate chronic kidney disease, a haemoglobin of 118 g/L and a history of a GI bleed 5 years ago. He takes ibuprofen most days for knee pain.",
  lead:"According to NICE, which tool should be used to assess his bleeding risk?",
  options:[
    "HAS-BLED",
    "ORBIT",
    "CHA2DS2-VASc",
    "QRISK3",
    "Wells score"
  ],
  answer:1,
  explain:[
    "NICE NG196 (2021): use the ORBIT bleeding risk score, because it has higher accuracy than other tools (HAS-BLED, ATRIA) for predicting absolute bleeding risk.",
    "ORBIT includes older age (over 74), reduced haemoglobin or haematocrit (or a history of anaemia), bleeding history, renal impairment (eGFR below 60) and treatment with antiplatelet drugs.",
    "A high bleeding risk is rarely a reason not to anticoagulate. Use it to identify and modify risks: stop unnecessary NSAIDs and antiplatelets, control BP, reduce alcohol, and treat anaemia.",
    "Reassess stroke and bleeding risk at least annually, and at any change.",
    "CHA2DS2-VASc estimates stroke risk, not bleeding risk."
  ],
  why:[
    "HAS-BLED was used previously, but NICE now recommends ORBIT because it predicts absolute bleeding risk better.",
    "",
    "CHA2DS2-VASc estimates stroke risk.",
    "QRISK3 estimates 10-year cardiovascular risk for primary prevention.",
    "The Wells score is for DVT and PE probability."
  ],
  key:"NICE uses ORBIT to assess bleeding risk in AF and CHA2DS2-VASc for stroke risk. Use bleeding risk to fix modifiable factors (e.g. stop NSAIDs), not to withhold anticoagulation.",
  ref:"NICE NG196 Atrial fibrillation (bleeding risk)"
}
]);
