addBatch("Cardiology", [
{
  topic:"Right bundle branch block: ECG pattern",
  stem:"A 59-year-old man has a routine ECG before starting a new job as a bus driver. He has no symptoms. The ECG shows sinus rhythm at 70 bpm, normal axis and PR interval 170 ms. The QRS duration is 136 ms, with an RSR' pattern in V1 and a wide, slurred S wave in leads I and V6.",
  lead:"Which ECG abnormality is present?",
  options:[
    "Left bundle branch block",
    "Left anterior fascicular block",
    "Right bundle branch block",
    "Wolff-Parkinson-White pattern",
    "Brugada pattern"
  ],
  answer:2,
  explain:[
    "Bundle branch block widens the QRS to 120 ms or more. In right bundle branch block (RBBB) the right ventricle is activated late, giving an RSR' ('M') pattern in V1 and a broad, slurred S wave in the lateral leads (I, aVL, V5-V6). Secondary T wave inversion in V1-V3 is expected.",
    "In left bundle branch block (LBBB) there is a broad monophasic R wave in I, aVL and V5-V6 (sometimes notched, 'M' shaped) with a deep S wave in V1 ('W' shaped). A useful memory aid is 'WiLLiaM' (LBBB) and 'MaRRoW' (RBBB).",
    "Isolated RBBB is common, can be a normal finding and usually needs no treatment in an asymptomatic person with a normal examination. Causes include ASD, pulmonary embolism (new RBBB), cor pulmonale, ischaemic heart disease and degenerative conduction disease.",
    "In contrast, new LBBB is almost always pathological (ischaemic heart disease, cardiomyopathy, aortic stenosis, hypertension) and should prompt echocardiography.",
    "Look for associated conduction disease: RBBB with left axis deviation is bifascicular block, and adding a prolonged PR interval is called trifascicular block. These carry a higher risk of progression to complete heart block, especially with syncope."
  ],
  why:[
    "LBBB gives a broad R wave in the lateral leads and a deep S wave in V1.",
    "Isolated left anterior fascicular block causes left axis deviation without a broad QRS.",
    "",
    "WPW gives a short PR interval and a delta wave.",
    "Brugada pattern is coved ST elevation in V1-V2, not a broad slurred lateral S wave."
  ],
  key:"RSR' in V1 with a broad slurred S wave in I and V6 and QRS of 120 ms or more: right bundle branch block. Isolated RBBB is often benign; new LBBB is usually pathological.",
  ref:"Standard ECG interpretation; ESC Guidelines on cardiac pacing and cardiac resynchronisation therapy"
},
{
  topic:"Trifascicular block with syncope",
  stem:"A 78-year-old woman is brought to the emergency department after collapsing without warning while shopping. She was unconscious for under a minute and recovered fully at once. Her ECG shows sinus rhythm at 64 bpm with PR interval 260 ms, QRS duration 140 ms with an RSR' pattern in V1, and a QRS axis of -60 degrees.",
  lead:"Which term best describes this ECG?",
  options:[
    "Mobitz type I second-degree heart block",
    "Trifascicular block",
    "Complete heart block",
    "Left bundle branch block alone",
    "Sick sinus syndrome"
  ],
  answer:1,
  explain:[
    "Below the bundle of His, conduction travels down three fascicles: the right bundle, and the left anterior and left posterior fascicles of the left bundle.",
    "Bifascicular block is RBBB plus left anterior fascicular block (left axis deviation) or, less often, left posterior fascicular block (right axis deviation). When first-degree AV block (PR over 200 ms) is added, this is traditionally called trifascicular block, although the long PR may arise in the AV node rather than the remaining fascicle.",
    "In an asymptomatic person this pattern needs no treatment, but it shows extensive conduction disease. Unexplained syncope (sudden, without warning, rapid recovery) strongly suggests intermittent complete heart block.",
    "Management: admit for cardiac monitoring, check electrolytes and stop AV-nodal blocking drugs. ESC pacing guidance supports a permanent pacemaker in people with bundle branch block and unexplained syncope when an electrophysiology study or prolonged monitoring shows high-grade block (and pacing can be considered directly in older frail people with bifascicular block and unexplained syncope).",
    "The DVLA requires people with syncope of presumed cardiac cause to stop driving until it is assessed and treated."
  ],
  why:[
    "Mobitz I shows progressive PR lengthening before a dropped beat; here every P is conducted.",
    "",
    "In complete heart block P waves and QRS complexes are dissociated; here every P wave is followed by a QRS.",
    "The RSR' in V1 shows a right bundle branch pattern, not LBBB.",
    "Sick sinus syndrome causes sinus pauses or brady-tachy episodes, not bundle branch and fascicular block."
  ],
  key:"RBBB + left axis deviation + prolonged PR = 'trifascicular' block. With unexplained syncope, suspect intermittent complete heart block and admit for monitoring and pacing assessment.",
  ref:"ESC Guidelines on cardiac pacing and cardiac resynchronisation therapy; ESC Guidelines for the diagnosis and management of syncope"
},
{
  topic:"First-degree heart block: significance",
  stem:"A 68-year-old man has an ECG at a pre-assessment clinic before a hernia repair. He has no palpitations, dizziness or syncope and takes only a statin. Examination is normal. The ECG shows sinus rhythm at 66 bpm, a constant PR interval of 236 ms, every P wave followed by a QRS complex, and a normal QRS duration.",
  lead:"What is the most appropriate management of the ECG finding?",
  options:[
    "No specific treatment; it doesn't need action in someone with no symptoms",
    "Refer for a permanent pacemaker",
    "Postpone surgery for an urgent cardiology review",
    "Start bisoprolol",
    "Give atropine before the anaesthetic"
  ],
  answer:0,
  explain:[
    "First-degree AV block is a PR interval over 200 ms (5 small squares) with every P wave conducted. It reflects slowed conduction, usually in the AV node.",
    "Causes include normal ageing and high vagal tone (athletes), AV-nodal blocking drugs (beta-blockers, rate-limiting calcium channel blockers, digoxin, amiodarone), hypokalaemia, inferior MI, myocarditis, Lyme disease and rheumatic fever.",
    "Isolated first-degree block in an asymptomatic person needs no treatment and isn't a reason to delay surgery. Review medicines and electrolytes if the change is new.",
    "Pacing is only considered for very long PR intervals (around 300 ms or more) causing symptoms similar to pacemaker syndrome, or when it occurs with other conduction disease and syncope.",
    "Take more notice if there is also bundle branch block (bifascicular disease) or the patient has syncope, as this suggests risk of higher-grade block."
  ],
  why:[
    "",
    "Pacing isn't indicated for asymptomatic isolated first-degree block.",
    "It doesn't carry a significant anaesthetic risk on its own.",
    "A beta-blocker would slow AV conduction further.",
    "Atropine isn't needed for an asymptomatic patient with a normal heart rate."
  ],
  key:"Isolated first-degree heart block (PR over 200 ms, all beats conducted) in someone without symptoms needs no treatment. Review AV-nodal blocking drugs and electrolytes.",
  ref:"ESC Guidelines on cardiac pacing and cardiac resynchronisation therapy"
},
{
  topic:"Digoxin effect versus digoxin toxicity",
  stem:"An 81-year-old woman takes digoxin 125 micrograms daily and apixaban for permanent AF. She feels well, with no nausea or visual change. Pulse is 74 bpm and irregular. Potassium is 4.3 mmol/L, eGFR 58 mL/min/1.73m2 and a trough digoxin level is within the therapeutic range. Her ECG shows AF with downsloping 'sagging' ST depression in V5-V6 and a short QT interval.",
  lead:"What is the most appropriate action?",
  options:[
    "Stop digoxin and give digoxin-specific antibody fragments",
    "Stop digoxin and arrange an urgent exercise test",
    "Admit for cardiac monitoring",
    "Halve the digoxin dose",
    "Continue digoxin; these are expected ECG changes of digoxin effect"
  ],
  answer:4,
  explain:[
    "Digoxin effect describes ECG changes seen at therapeutic levels: downsloping ST depression with a 'reverse tick' or 'sagging' shape (best seen in the lateral leads), flattened or inverted T waves, a short QT interval and sometimes prominent U waves. They don't mean toxicity and need no action.",
    "Digoxin toxicity is a clinical diagnosis supported by a level: nausea, vomiting, diarrhoea, confusion, yellow-green visual disturbance (xanthopsia) and arrhythmias. Typical arrhythmias are frequent ventricular ectopics, bigeminy, atrial tachycardia with block, regularised slow AF, high-grade AV block and bidirectional VT.",
    "Risk factors for toxicity: hypokalaemia, hypomagnesaemia, hypercalcaemia, renal impairment, older age, hypothyroidism and interacting drugs (amiodarone, verapamil, diltiazem, clarithromycin, spironolactone).",
    "Measure digoxin levels at least 6 hours after a dose. Routine monitoring isn't needed unless toxicity or non-adherence is suspected, or renal function changes.",
    "Treatment of toxicity: stop digoxin, correct potassium and magnesium, monitor, and give digoxin-specific antibody fragments (DigiFab) for life-threatening arrhythmias, haemodynamic compromise or severe hyperkalaemia."
  ],
  why:[
    "There are no features of toxicity to justify antibody fragments.",
    "The ST changes are drug-related; exercise testing is unreliable on digoxin and isn't needed.",
    "She is well, with a therapeutic level and no arrhythmia.",
    "Her level is therapeutic and rate control is good.",
    ""
  ],
  key:"'Reverse tick' ST depression and a short QT on digoxin with a therapeutic level and no symptoms is digoxin effect, not toxicity. Toxicity is clinical (GI upset, visual change, arrhythmias).",
  ref:"NICE NG196 Atrial fibrillation; BNF: digoxin"
},
{
  topic:"Pulmonary embolism: most common ECG finding",
  stem:"A 34-year-old woman develops pleuritic left-sided chest pain and breathlessness 2 days after a 12-hour flight. She takes the combined oral contraceptive pill. Heart rate is 112 bpm, BP 122/76 mmHg, oxygen saturation 93% on air. A CTPA later confirms segmental pulmonary emboli.",
  lead:"Which ECG finding is most likely?",
  options:[
    "Deep S wave in I, Q wave and inverted T wave in III",
    "Right bundle branch block",
    "Right axis deviation",
    "Sinus tachycardia",
    "New-onset atrial fibrillation"
  ],
  answer:3,
  explain:[
    "The ECG is often normal or shows only sinus tachycardia in PE, which is the most common abnormality. The ECG is mainly used to look for other causes of chest pain, such as MI or pericarditis.",
    "Signs of right ventricular strain are seen with larger clots: S1Q3T3 (deep S in I, Q wave and inverted T in III), T wave inversion in V1-V4, new RBBB, right axis deviation and P pulmonale. S1Q3T3 is classic but uncommon.",
    "NICE NG158: if PE is suspected, do a two-level PE Wells score. If PE is likely (over 4 points), arrange CTPA and give interim anticoagulation if it can't be done straight away. If unlikely (4 or less), do a D-dimer and arrange CTPA if positive.",
    "Treatment: apixaban or rivaroxaban first-line for most. Thrombolysis is for PE with haemodynamic instability (systolic BP under 90 mmHg).",
    "Treat for at least 3 months; for PE provoked by a transient risk factor, 3 months is usually enough. Stop oestrogen-containing contraception."
  ],
  why:[
    "S1Q3T3 is classic but seen in only a minority of patients.",
    "New RBBB occurs mainly with large emboli and is less common than tachycardia.",
    "Right axis deviation suggests RV strain and is uncommon.",
    "",
    "AF can occur but much less often than sinus tachycardia."
  ],
  key:"The most common ECG finding in PE is sinus tachycardia. S1Q3T3 is classic but uncommon; a normal ECG doesn't exclude PE.",
  ref:"NICE NG158 Venous thromboembolic diseases: diagnosis, management and thrombophilia testing"
},
{
  topic:"Left ventricular hypertrophy on ECG",
  stem:"A 64-year-old man with long-standing poorly controlled hypertension attends for review. He has no chest pain. His ECG shows sinus rhythm, an S wave of 22 mm in V1 and an R wave of 25 mm in V5, with downsloping ST depression and asymmetrical T wave inversion in I, aVL, V5 and V6. QRS duration is 100 ms. He doesn't take digoxin.",
  lead:"What do these ECG findings most likely show?",
  options:[
    "Lateral non-ST-elevation MI",
    "Left bundle branch block",
    "Hypokalaemia",
    "Digoxin effect",
    "Left ventricular hypertrophy with a 'strain' pattern"
  ],
  answer:4,
  explain:[
    "Voltage criteria for LVH: Sokolow-Lyon is S in V1 plus R in V5 or V6 over 35 mm. Here 22 + 25 = 47 mm. Voltage criteria are less reliable in young, thin people, so look for supporting features.",
    "The 'strain' pattern is downsloping ST depression with asymmetrical T wave inversion in the lateral leads (I, aVL, V5-V6). It reflects repolarisation abnormality from the thickened ventricle and may be mistaken for ischaemia.",
    "Causes of LVH: hypertension (most common), aortic stenosis, hypertrophic cardiomyopathy, coarctation and infiltrative disease such as amyloid (which typically gives low voltages despite thick walls on echo).",
    "In hypertension, LVH is target organ damage. NICE NG136 recommends a 12-lead ECG for everyone with hypertension. Echocardiography confirms LVH and assesses function and valves.",
    "LVH increases the risk of heart failure, AF, ventricular arrhythmias and stroke, and can regress with good BP control (especially with ACE inhibitors or ARBs)."
  ],
  why:[
    "There's no chest pain, and big voltages with lateral changes point to hypertrophy.",
    "The QRS is under 120 ms.",
    "Hypokalaemia gives U waves and flattened T waves, not tall voltages.",
    "He doesn't take digoxin, and digoxin doesn't increase voltages.",
    ""
  ],
  key:"S in V1 + R in V5/V6 over 35 mm with lateral downsloping ST depression and T inversion: LVH with strain. In hypertension this is target organ damage; confirm with echo.",
  ref:"NICE NG136 Hypertension in adults: diagnosis and management"
},
{
  topic:"Benign early repolarisation in a young athlete",
  stem:"A 23-year-old rugby player has a pre-participation ECG. He has no symptoms and no family history of sudden death. Examination is normal. The ECG shows sinus bradycardia at 52 bpm with 1-2 mm concave ST elevation in V2-V5, notching at the J point and tall upright T waves. There's no reciprocal ST depression and no PR depression. An ECG from 2 years ago looks the same.",
  lead:"What is the most likely explanation for these ECG findings?",
  options:[
    "Acute pericarditis",
    "Benign early repolarisation",
    "Anterior STEMI",
    "Brugada syndrome",
    "Left ventricular aneurysm"
  ],
  answer:1,
  explain:[
    "Early repolarisation is common in young, fit men and people of African-Caribbean origin. It gives concave ST elevation (usually under 2 mm in the chest leads) with J point notching or slurring ('fish hook'), tall T waves, and is often accompanied by sinus bradycardia.",
    "Pointers to benign early repolarisation: no symptoms, no reciprocal changes, no PR depression, the changes are stable over time, and the ST/T ratio in V6 is under 0.25 (in pericarditis it is usually over 0.25).",
    "Pericarditis gives widespread concave ST elevation with PR depression in a patient with pleuritic, positional chest pain. STEMI gives territorial, often convex ST elevation with reciprocal depression and evolving changes.",
    "In athletes, ESC sports cardiology guidance treats early repolarisation, sinus bradycardia, first-degree heart block and isolated voltage criteria for LVH as normal training-related findings that need no further tests.",
    "Comparing with an old ECG is one of the most useful steps when ST elevation is found."
  ],
  why:[
    "Pericarditis causes chest pain and PR depression, and the changes evolve.",
    "",
    "He has no symptoms, there are no reciprocal changes and the ECG is unchanged over 2 years.",
    "Brugada shows coved ST elevation in V1-V2 with T inversion.",
    "An LV aneurysm follows an MI and gives persistent ST elevation with Q waves."
  ],
  key:"Concave ST elevation with J point notching, no reciprocal changes or PR depression, and no change over time, in a fit young man: benign early repolarisation.",
  ref:"ESC Guidelines on sports cardiology and exercise in patients with cardiovascular disease"
},
{
  topic:"Giant v waves in the JVP",
  stem:"A 63-year-old woman with pulmonary hypertension due to COPD has worsening ankle swelling and abdominal fullness. The JVP is raised to the earlobes with large systolic waves that move her earlobes. There is a pulsatile, tender liver edge and a pansystolic murmur at the lower left sternal edge that gets louder on inspiration.",
  lead:"What is the most likely cause of these signs?",
  options:[
    "Mitral regurgitation",
    "Complete heart block",
    "Pulmonary stenosis",
    "Tricuspid regurgitation",
    "Constrictive pericarditis"
  ],
  answer:3,
  explain:[
    "The normal JVP has an a wave (atrial contraction), an x descent, a v wave (atrial filling against a closed tricuspid valve) and a y descent.",
    "In tricuspid regurgitation, blood flows back into the right atrium in systole, producing large systolic 'cv' or giant v waves, a pulsatile liver and a pansystolic murmur at the lower left sternal edge that increases on inspiration (Carvallo's sign) because inspiration increases right heart filling.",
    "Most TR is functional (secondary) from RV dilatation, such as with pulmonary hypertension, left heart disease or right ventricular infarction. Primary causes include infective endocarditis in people who inject drugs, carcinoid syndrome, rheumatic disease, Ebstein's anomaly and pacemaker lead damage.",
    "Other JVP signs: large a waves (pulmonary hypertension, pulmonary or tricuspid stenosis), absent a waves (AF), cannon a waves (atrium contracting against a closed tricuspid valve, such as in complete heart block or VT), and Kussmaul's sign (JVP rising on inspiration, such as in constrictive pericarditis).",
    "Investigate with echocardiography. Treat the cause, use diuretics for congestion, and consider surgery or transcatheter repair for severe symptomatic TR."
  ],
  why:[
    "MR causes an apical pansystolic murmur radiating to the axilla, not giant v waves.",
    "Complete heart block gives irregular cannon a waves and a slow pulse.",
    "Pulmonary stenosis causes large a waves and an ejection systolic murmur.",
    "",
    "Constriction gives a raised JVP with Kussmaul's sign and a pericardial knock, not a pansystolic murmur."
  ],
  key:"Giant v waves, a pulsatile liver and a pansystolic murmur at the left sternal edge that is louder on inspiration: tricuspid regurgitation, usually secondary to pulmonary hypertension.",
  ref:"ESC/EACTS Guidelines for the management of valvular heart disease"
},
{
  topic:"Pulse character: pulsus alternans",
  stem:"A 72-year-old man with ischaemic cardiomyopathy is admitted with breathlessness. He is in sinus rhythm at 96 bpm. On palpation of the radial pulse, and on his arterial line trace, every other beat is noticeably weaker than the one before, although the rhythm is regular. The variation doesn't change with breathing.",
  lead:"What does this pulse finding most likely indicate?",
  options:[
    "Cardiac tamponade",
    "Severe aortic stenosis",
    "Severe left ventricular systolic dysfunction",
    "Mixed aortic stenosis and regurgitation",
    "Severe aortic regurgitation"
  ],
  answer:2,
  explain:[
    "Pulsus alternans is a regular rhythm with alternating strong and weak beats. It is a sign of severe left ventricular systolic dysfunction and carries a poor prognosis.",
    "Pulsus paradoxus is an exaggerated fall in systolic BP on inspiration (more than 10 mmHg). Causes: cardiac tamponade, severe acute asthma or COPD, and constrictive pericarditis (less often).",
    "Slow-rising (plateau) pulse: aortic stenosis. Collapsing ('water hammer') pulse: aortic regurgitation, PDA, and high-output states such as anaemia, thyrotoxicosis and pregnancy.",
    "Bisferiens pulse (two systolic peaks): mixed aortic valve disease with dominant regurgitation, or hypertrophic obstructive cardiomyopathy.",
    "This man needs heart failure assessment: echocardiography, and treatment of decompensation with diuretics, then optimisation of HFrEF medicines (ACE inhibitor or ARNI, beta-blocker, MRA and SGLT2 inhibitor)."
  ],
  why:[
    "Tamponade causes pulsus paradoxus, which varies with respiration.",
    "AS gives a slow-rising, low-volume pulse.",
    "",
    "Mixed aortic valve disease gives a bisferiens pulse.",
    "AR gives a collapsing pulse."
  ],
  key:"Pulsus alternans (alternating strong and weak beats in a regular rhythm) means severe LV systolic dysfunction. Don't confuse it with pulsus paradoxus (respiratory variation, tamponade).",
  ref:"Clinical examination of the cardiovascular system; NICE NG106 Chronic heart failure in adults"
},
{
  topic:"Third heart sound in a young adult",
  stem:"A 20-year-old university athlete has a medical check before joining a rowing squad. She has no symptoms and no family history of heart disease. Pulse is 54 bpm and regular, BP 112/68 mmHg. With the bell at the apex and her lying on her left side, there is a soft, low-pitched sound shortly after S2. There are no murmurs and her chest is clear.",
  lead:"What is the most appropriate interpretation?",
  options:[
    "A physiological third heart sound that needs no further tests",
    "Heart failure needing urgent echocardiography",
    "A fourth heart sound from a stiff ventricle",
    "An opening snap of mitral stenosis",
    "A pericardial knock from constrictive pericarditis"
  ],
  answer:0,
  explain:[
    "S3 is a low-pitched sound in early diastole just after S2, caused by rapid ventricular filling. It is heard best with the bell at the apex with the patient in the left lateral position.",
    "S3 can be normal in children, young adults (usually under about 40), athletes and pregnancy, reflecting a compliant ventricle with brisk filling.",
    "In older adults, an S3 suggests raised LV filling pressure, such as in heart failure, or volume overload from mitral or aortic regurgitation. A 'gallop' rhythm with tachycardia is a sign of decompensated heart failure.",
    "S4 occurs just before S1 when the atrium contracts against a stiff ventricle (LVH, hypertension, aortic stenosis, HCM, acute MI). It is never normal and can't occur in AF.",
    "Other diastolic sounds: an opening snap (mitral stenosis, high-pitched, followed by a rumble) and a pericardial knock (constrictive pericarditis)."
  ],
  why:[
    "",
    "She has no symptoms or signs of heart failure, and an S3 is normal at her age.",
    "S4 comes just before S1 (late diastole) and is always abnormal.",
    "An opening snap is high-pitched and followed by a mid-diastolic murmur.",
    "There's no history or signs to suggest constriction."
  ],
  key:"An S3 can be normal in young people, athletes and pregnancy. In older adults it suggests heart failure. An S4 (before S1) is always abnormal.",
  ref:"Clinical examination of the cardiovascular system"
},
{
  topic:"High-sensitivity troponin: single-sample rule-out",
  stem:"A 52-year-old man attends the emergency department with central chest tightness that started 6 hours ago and lasted 40 minutes. He is now pain-free with normal observations. His ECG is normal. A high-sensitivity troponin T taken on arrival is below the assay's limit of detection.",
  lead:"What is the most appropriate interpretation of the troponin result?",
  options:[
    "Myocardial infarction is ruled out without a repeat troponin",
    "Repeat the troponin at 12 hours before deciding",
    "Start fondaparinux and ticagrelor for presumed NSTEMI",
    "A normal troponin excludes coronary artery disease",
    "Arrange urgent coronary angiography today"
  ],
  answer:0,
  explain:[
    "High-sensitivity troponin assays allow MI to be ruled out much faster than older assays (which needed 10-12 hour samples). NICE DG40 recommends high-sensitivity troponin tests with early rule-out using a single test or serial tests within 3 hours.",
    "Single-sample rule-out: if symptoms started more than 3 hours before the sample and the hs-troponin is very low (below the assay's limit of detection or a validated low cut-off), MI can be ruled out without repeat testing, provided the ECG doesn't show ischaemia and the clinical picture fits.",
    "Otherwise use a 0/1 hour or 0/2 hour (ESC) or 0/3 hour algorithm: the change from baseline plus the absolute values place people into rule-out, observe or rule-in groups. Troponin can't be interpreted without the time since symptom onset.",
    "Ruling out MI doesn't exclude stable coronary artery disease. If the history suggests angina, refer to a rapid-access chest pain clinic for CT coronary angiography (NICE CG95).",
    "Remember other causes of troponin rise: PE, myocarditis, sepsis, renal failure, tachyarrhythmias and heart failure. Diagnosis of MI needs a rise or fall with at least one value above the 99th centile, plus symptoms or ECG changes."
  ],
  why:[
    "",
    "12-hour sampling belongs to older, less sensitive assays.",
    "There's no evidence of ACS to justify antithrombotic treatment.",
    "Troponin rules out MI, not stable coronary disease.",
    "Angiography isn't indicated after a valid MI rule-out."
  ],
  key:"Chest pain over 3 hours before the sample with an hs-troponin below the limit of detection and a normal ECG: MI is ruled out on a single test. Consider outpatient assessment for angina.",
  ref:"NICE DG40 High-sensitivity troponin tests for the early rule out of NSTEMI; ESC Guidelines for the management of acute coronary syndromes"
},
{
  topic:"Dual antiplatelet therapy: duration after ACS",
  stem:"A 52-year-old man had a drug-eluting stent placed for an NSTEMI 12 months ago (single-vessel disease). He takes aspirin 75 mg, ticagrelor 90 mg twice daily, atorvastatin 80 mg, ramipril and bisoprolol. He has had no further chest pain and no bleeding. He doesn't have diabetes, renal function is normal and this was his first MI.",
  lead:"What is the most appropriate antiplatelet plan now?",
  options:[
    "Continue aspirin and ticagrelor 90 mg twice daily lifelong",
    "Stop both antiplatelets",
    "Stop aspirin and continue ticagrelor alone",
    "Switch to aspirin and clopidogrel for a further 12 months",
    "Stop ticagrelor and continue aspirin 75 mg lifelong"
  ],
  answer:4,
  explain:[
    "NICE NG185: after an ACS, offer aspirin lifelong. For people treated with PCI, add a second antiplatelet (prasugrel or ticagrelor, or clopidogrel if bleeding risk is high or on an anticoagulant) for up to 12 months.",
    "At 12 months, stop the P2Y12 inhibitor and continue aspirin alone, unless there is a specific reason to extend.",
    "NICE TA420: ticagrelor 60 mg twice daily with aspirin can be considered for up to 3 further years in people who had an MI at least a year earlier and are at high risk of another event (for example age 65 or over, diabetes needing medicine, a second MI, multivessel coronary disease or chronic kidney disease). He has none of these.",
    "Stopping DAPT too early (especially in the first month after stenting) is the main risk factor for stent thrombosis. Elective surgery that needs DAPT stopped should ideally be delayed until the minimum course is complete.",
    "If someone has a high bleeding risk, a shorter DAPT course (such as 1-6 months) may be chosen by the cardiology team."
  ],
  why:[
    "Lifelong full-dose DAPT increases bleeding without added benefit.",
    "Aspirin should continue lifelong after MI.",
    "Aspirin is the long-term agent in UK guidance.",
    "There's no indication to extend DAPT in this low-risk man.",
    ""
  ],
  key:"After ACS treated with PCI: aspirin lifelong plus prasugrel or ticagrelor for 12 months, then aspirin alone unless high risk (consider ticagrelor 60 mg twice daily, TA420).",
  ref:"NICE NG185 Acute coronary syndromes; NICE TA420 Ticagrelor for preventing atherothrombotic events after myocardial infarction"
},
{
  topic:"Stent thrombosis after stopping antiplatelets",
  stem:"A 58-year-old woman had a drug-eluting stent placed in her left anterior descending artery for an NSTEMI 3 weeks ago. Five days ago she stopped her ticagrelor because of bruising. She now has sudden crushing central chest pain and sweating. Her ECG shows ST elevation in V1-V5.",
  lead:"What is the most likely underlying cause?",
  options:[
    "In-stent restenosis",
    "Coronary artery vasospasm",
    "Stent thrombosis",
    "Dressler's syndrome",
    "Progression of disease in another coronary artery"
  ],
  answer:2,
  explain:[
    "Stent thrombosis is sudden thrombotic occlusion of a stent. It usually presents as STEMI or sudden death and has a high mortality. Most cases are early (within 30 days), and the commonest cause is stopping DAPT too soon.",
    "Other risk factors: stent underexpansion or malapposition, long or multiple stents, small vessels, diabetes, renal impairment, low ejection fraction and poor response to clopidogrel.",
    "Management: as for STEMI, with emergency coronary angiography and PCI, and restarting antiplatelet therapy.",
    "In-stent restenosis is gradual narrowing from neointimal growth, usually 3-12 months after PCI. It presents with recurrent stable angina rather than sudden STEMI, and is much less common with drug-eluting stents.",
    "Prevention: explain why DAPT matters before discharge, warn patients not to stop it without speaking to cardiology, and manage minor bleeding (such as bruising) without stopping treatment where possible."
  ],
  why:[
    "Restenosis develops gradually over months and causes recurrent angina.",
    "Vasospasm isn't the expected cause after stopping antiplatelet therapy early.",
    "",
    "Dressler's causes pericarditis weeks after MI, not anterior STEMI.",
    "ST elevation in the LAD territory points to the recently stented vessel."
  ],
  key:"STEMI in the territory of a recent stent after stopping DAPT early: stent thrombosis. Never stop the P2Y12 inhibitor in the first months without cardiology advice.",
  ref:"NICE NG185 Acute coronary syndromes; ESC Guidelines for the management of acute coronary syndromes"
},
{
  topic:"Lipid-lowering when statins aren't tolerated",
  stem:"A 66-year-old man had an MI 2 years ago. Atorvastatin 80 mg, then atorvastatin 20 mg and rosuvastatin 5 mg each caused muscle aches with a normal CK. The symptoms settled each time the statin was stopped and came back when restarted. His non-HDL cholesterol is 4.1 mmol/L off treatment.",
  lead:"What is the most appropriate next lipid-lowering treatment?",
  options:[
    "Fenofibrate",
    "Omega-3 fatty acid capsules",
    "No further drug treatment; diet alone",
    "Ezetimibe 10 mg daily",
    "Nicotinic acid"
  ],
  answer:3,
  explain:[
    "NICE NG238: if a person can't tolerate a statin after trying lower doses and different statins, offer ezetimibe (NICE TA385 supports ezetimibe monotherapy when statins are contraindicated or not tolerated). Ezetimibe blocks cholesterol absorption in the gut (NPC1L1) and lowers LDL by about 20%.",
    "If ezetimibe alone doesn't control LDL, bempedoic acid with ezetimibe is an option when statins are contraindicated or not tolerated (NICE TA694). Bempedoic acid acts upstream of HMG-CoA reductase in the liver, so muscle symptoms are uncommon.",
    "Inclisiran (TA733) and PCSK9 inhibitors (alirocumab TA393, evolocumab TA394) are options in secondary prevention when LDL stays above set thresholds despite maximum tolerated treatment.",
    "Secondary prevention target: LDL cholesterol 2.0 mmol/L or less, or non-HDL 2.6 mmol/L or less (NICE NG238).",
    "Fibrates, nicotinic acid and omega-3 supplements aren't recommended to prevent CVD."
  ],
  why:[
    "NICE doesn't recommend fibrates for preventing CVD.",
    "Omega-3 capsules aren't recommended for CVD prevention.",
    "He has established CVD and needs drug treatment to lower LDL.",
    "",
    "Nicotinic acid isn't recommended and has poor tolerability."
  ],
  key:"Genuine statin intolerance after trying several statins and doses: offer ezetimibe. Bempedoic acid with ezetimibe, inclisiran or PCSK9 inhibitors follow if LDL remains high.",
  ref:"NICE NG238 Cardiovascular disease: risk assessment and reduction, including lipid modification; NICE TA385; NICE TA694"
},
{
  topic:"White-coat effect on ambulatory monitoring",
  stem:"A 44-year-old teacher has clinic BP readings of 158/98 mmHg and 154/96 mmHg. She feels anxious at the surgery. Ambulatory BP monitoring over 24 hours shows a daytime average of 128/79 mmHg. Urine dipstick, HbA1c, eGFR and ECG are normal. Her 10-year QRISK3 score is 3%.",
  lead:"What is the most appropriate interpretation?",
  options:[
    "Stage 1 hypertension",
    "White-coat effect; hypertension isn't diagnosed",
    "Stage 2 hypertension",
    "Masked hypertension",
    "Isolated systolic hypertension"
  ],
  answer:1,
  explain:[
    "NICE NG136 diagnostic thresholds: stage 1 hypertension is clinic BP 140/90 or higher with ABPM daytime average (or home BP average) of 135/85 or higher. Stage 2 is clinic 160/100 or higher with ABPM or home average of 150/95 or higher.",
    "Her daytime ABPM average is below 135/85, so hypertension isn't diagnosed despite raised clinic readings. A clinic-ABPM difference of more than 20/10 mmHg is called the white-coat effect.",
    "If hypertension isn't diagnosed, NICE advises measuring clinic BP at least every 5 years, and more often if it is close to 140/90. People with white-coat effect have a higher chance of developing sustained hypertension, so keep an eye on her.",
    "Masked hypertension is the reverse: a normal clinic BP but raised ambulatory or home readings.",
    "For home monitoring, the person takes 2 readings at least a minute apart, twice daily, for at least 4 (ideally 7) days. Discard the first day and average the rest."
  ],
  why:[
    "Stage 1 needs an ABPM daytime average of 135/85 or more.",
    "",
    "Stage 2 needs an ABPM average of 150/95 or more.",
    "Masked hypertension is a normal clinic BP with raised out-of-clinic readings.",
    "Her ambulatory systolic average is normal."
  ],
  key:"Raised clinic BP but ABPM daytime average under 135/85: hypertension isn't diagnosed (white-coat effect). Recheck clinic BP at least every 5 years, more often if near 140/90.",
  ref:"NICE NG136 Hypertension in adults: diagnosis and management"
},
{
  topic:"Pacemaker syndrome",
  stem:"A 76-year-old man had a single-chamber ventricular (VVI) pacemaker fitted 2 months ago for intermittent complete heart block; he is in sinus rhythm. Since then he has had tiredness, light-headedness, a pounding sensation in his neck and breathlessness on exertion. When he is paced, his BP falls by 20 mmHg and irregular large pulsations are seen in his neck. Pacing checks show normal capture and sensing.",
  lead:"What is the most appropriate management?",
  options:[
    "Start a beta-blocker",
    "Remove the pacemaker",
    "Increase the lower pacing rate",
    "Upgrade to a dual-chamber pacemaker",
    "Reassure that symptoms will settle with time"
  ],
  answer:3,
  explain:[
    "Pacemaker syndrome is caused by loss of AV synchrony with ventricular pacing. The atria contract against closed AV valves (giving cannon a waves and neck pulsation) and the ventricle loses the atrial 'kick', reducing cardiac output and BP.",
    "Symptoms: fatigue, dizziness or presyncope, palpitations, neck pulsation, breathlessness and heart failure symptoms. It is most common with VVI pacing in people who still have sinus rhythm.",
    "Treatment: restore AV synchrony by upgrading to a dual-chamber (DDD) system. Sometimes reprogramming (for example lowering the pacing rate to let intrinsic rhythm through) helps when pacing is infrequent.",
    "Prevention: dual-chamber pacing is preferred for AV block in people in sinus rhythm (NICE TA88). VVI pacing is used mainly for permanent AF with slow ventricular response.",
    "Other pacemaker complications to know: pneumothorax, pocket haematoma, lead displacement, device infection, and tricuspid regurgitation from the lead."
  ],
  why:[
    "A beta-blocker would worsen low cardiac output and doesn't restore AV synchrony.",
    "He still needs pacing for complete heart block.",
    "A faster ventricular rate means more pacing and more AV dissociation.",
    "",
    "Pacemaker syndrome doesn't usually settle without correcting the loss of AV synchrony."
  ],
  key:"Fatigue, dizziness, neck pulsation and a BP drop with VVI pacing in sinus rhythm: pacemaker syndrome. Treat by upgrading to dual-chamber pacing.",
  ref:"NICE TA88 Dual-chamber pacemakers for symptomatic bradycardia; ESC Guidelines on cardiac pacing and cardiac resynchronisation therapy"
},
{
  topic:"Cardiac device pocket infection",
  stem:"A 74-year-old woman had a dual-chamber pacemaker fitted 6 weeks ago. Her pacemaker site has become red, swollen and tender over a week, and now has a small area of skin breakdown with purulent discharge. She is systemically well with a temperature of 37.6°C. CRP is 68 mg/L.",
  lead:"What is the definitive management?",
  options:[
    "Oral flucloxacillin for 2 weeks",
    "Needle aspiration of the pocket for culture",
    "Complete removal of the device and leads, with antibiotics",
    "Surgical washout of the pocket, leaving the device in place",
    "Topical antiseptic dressings and review in 2 weeks"
  ],
  answer:2,
  explain:[
    "Cardiac implantable electronic device (CIED) infection includes pocket infection and lead or valve endocarditis. Signs of pocket infection: erythema, swelling, pain, warmth, discharge, wound breakdown or erosion of the device through the skin.",
    "Most infections are caused by staphylococci (Staph. aureus and coagulase-negative staphylococci) introduced at implantation. Risk factors: early re-intervention, pocket haematoma, diabetes, renal failure, steroids and anticoagulation.",
    "Investigations: at least 2 sets of blood cultures before antibiotics, and echocardiography (often transoesophageal) to look for lead or valve vegetations. Don't aspirate the pocket, as this risks introducing infection.",
    "Definitive treatment (EHRA and ESC guidance): complete removal of the whole system (generator and all leads) by an experienced centre, plus antibiotics, including vancomycin to cover MRSA until cultures are known. Antibiotics alone or local washout lead to high relapse rates.",
    "Reassess the need for a new device. If needed, re-implant on the other side once infection has cleared."
  ],
  why:[
    "Antibiotics alone don't clear infection from the hardware.",
    "Aspiration risks seeding infection and doesn't treat it.",
    "",
    "Leaving the device in place leads to high relapse rates.",
    "This is an established device infection needing removal."
  ],
  key:"Cardiac device pocket infection (even without bacteraemia) needs complete removal of the generator and leads plus antibiotics. Never aspirate the pocket.",
  ref:"EHRA international consensus on prevention, diagnosis and treatment of CIED infections; ESC Guidelines for the management of endocarditis"
},
{
  topic:"Myocarditis after mRNA COVID-19 vaccination",
  stem:"A 19-year-old man has had central chest pain, worse lying flat, for 2 days. It started 3 days after his second dose of an mRNA COVID-19 vaccine. He is otherwise well. Heart rate is 98 bpm and BP 124/72 mmHg. ECG shows widespread concave ST elevation. High-sensitivity troponin I is 2,450 ng/L. Echocardiography shows mildly reduced LV function.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Acute pericarditis without myocardial involvement",
    "Myocarditis",
    "Anterior STEMI from coronary thrombosis",
    "Takotsubo cardiomyopathy",
    "Pulmonary embolism"
  ],
  answer:1,
  explain:[
    "Myocarditis and pericarditis are rare side effects of mRNA COVID-19 vaccines. They occur most often in young men, usually within a few days of the second dose. Most cases are mild and recover fully with supportive care. MHRA advice is to seek urgent care for chest pain, breathlessness or palpitations after vaccination.",
    "Pericarditis alone causes pleuritic, positional pain with widespread ST elevation and PR depression, but troponin is normal or only slightly raised. A markedly raised troponin and LV dysfunction indicate myocardial involvement (myopericarditis or myocarditis).",
    "Investigations: ECG, troponin, CRP, echocardiography and cardiac MRI (shows oedema and late gadolinium enhancement in a non-coronary pattern). Coronary angiography or CT coronary angiography may be needed to exclude ACS.",
    "Management: admit for monitoring (arrhythmia risk), heart failure treatment if LV function is reduced, and avoid competitive sport and strenuous exercise for 3-6 months until reassessment. NSAIDs may be used for pain once LV function is known.",
    "Report suspected vaccine side effects through the Yellow Card scheme."
  ],
  why:[
    "The very high troponin and reduced LV function show myocardial involvement.",
    "",
    "STEMI is very unlikely at 19 with widespread rather than territorial changes after vaccination.",
    "Takotsubo usually affects older women after emotional or physical stress.",
    "PE doesn't explain widespread ST elevation and positional pain."
  ],
  key:"Chest pain, widespread ST elevation, high troponin and LV dysfunction in a young man days after an mRNA vaccine: myocarditis. Admit, image, and avoid strenuous exercise for 3-6 months.",
  ref:"MHRA Drug Safety Update: COVID-19 mRNA vaccines and myocarditis/pericarditis; ESC Guidelines for the management of myocarditis and pericarditis"
},
{
  topic:"Bicuspid aortic valve: associated aortopathy",
  stem:"A 28-year-old man is found to have an ejection click and a soft ejection systolic murmur at a sports medical. Echocardiography shows a two-leaflet aortic valve with mild aortic stenosis and normal LV function. His father had aortic valve surgery in his fifties.",
  lead:"Which associated abnormality should be specifically looked for?",
  options:[
    "Dilatation of the ascending aorta",
    "Mitral valve prolapse",
    "Hypertrophic cardiomyopathy",
    "Atrial septal defect",
    "Pulmonary stenosis"
  ],
  answer:0,
  explain:[
    "Bicuspid aortic valve is the most common congenital heart defect (about 1-2% of people, more common in men). It may be inherited, and is associated with Turner syndrome.",
    "It predisposes to early aortic stenosis (often in the 50s-60s), aortic regurgitation and infective endocarditis.",
    "It is also associated with an aortopathy: dilatation of the aortic root or ascending aorta, independent of valve function, with a risk of aortic dissection. Coarctation of the aorta is another association.",
    "Management: image the whole thoracic aorta (echo, plus CT or MRI if the ascending aorta isn't fully seen) and monitor regularly. Control BP. Surgery is considered for severe valve disease or when the aorta reaches a set diameter (usually around 55 mm, or lower with risk factors such as a family history of dissection).",
    "Because it runs in families, echocardiographic screening of first-degree relatives is recommended when there's aortic dilatation."
  ],
  why:[
    "",
    "MVP isn't a typical association of bicuspid aortic valve.",
    "HCM isn't associated with bicuspid aortic valve.",
    "ASD isn't a typical association.",
    "Pulmonary stenosis isn't associated with bicuspid aortic valve."
  ],
  key:"Bicuspid aortic valve: look for ascending aortic dilatation (dissection risk) and coarctation, as well as monitoring for AS, AR and endocarditis.",
  ref:"ESC Guidelines for the management of adult congenital heart disease; ESC/EACTS Guidelines for the management of valvular heart disease"
},
{
  topic:"Ebstein's anomaly",
  stem:"A 24-year-old woman has palpitations. Her mother took lithium for bipolar disorder during pregnancy. She has mild cyanosis of the lips. There is a split S1, a soft pansystolic murmur at the lower left sternal edge and a quiet precordium. Her ECG shows a short PR interval with a delta wave. A chest X-ray shows a large globular heart with a very large right atrium.",
  lead:"What is the most likely underlying cardiac abnormality?",
  options:[
    "Tetralogy of Fallot",
    "Eisenmenger syndrome",
    "Ventricular septal defect",
    "Pulmonary stenosis",
    "Ebstein's anomaly"
  ],
  answer:4,
  explain:[
    "Ebstein's anomaly is downward (apical) displacement of the tricuspid valve leaflets into the right ventricle. This 'atrialises' part of the RV, leaving a small functional RV, a very large right atrium and tricuspid regurgitation.",
    "Associations: first-trimester lithium exposure (the risk is lower than once thought, but it is the classic link), an interatrial communication (ASD or patent foramen ovale, causing a right-to-left shunt and cyanosis) and accessory pathways (Wolff-Parkinson-White) in about a quarter of people.",
    "Features: cyanosis, breathlessness, palpitations or SVT, signs of TR, a widely split S1 and S2, and a 'box-shaped' or globular heart on chest X-ray.",
    "Diagnosis: echocardiography. Management in specialist adult congenital centres: treat heart failure and arrhythmias, catheter ablation of accessory pathways, and tricuspid repair (such as the cone procedure) or replacement for significant symptoms.",
    "Lithium in pregnancy needs specialist planning; if continued, offer a detailed fetal echocardiogram."
  ],
  why:[
    "Fallot gives an ejection systolic murmur and a boot-shaped heart, not a giant right atrium.",
    "Eisenmenger causes cyanosis from pulmonary hypertension with a loud P2, not a huge right atrium.",
    "VSD causes a pansystolic murmur but not giant RA, cyanosis and WPW.",
    "Pulmonary stenosis causes an ejection systolic murmur and isn't linked to lithium or WPW.",
    ""
  ],
  key:"Maternal lithium, cyanosis, tricuspid regurgitation, a huge right atrium and WPW: Ebstein's anomaly (apically displaced tricuspid valve).",
  ref:"ESC Guidelines for the management of adult congenital heart disease"
},
{
  topic:"Cardiac arrest in pregnancy: uterine displacement",
  stem:"A woman who is 32 weeks pregnant collapses on the antenatal ward and is in cardiac arrest. Chest compressions and bag-mask ventilation have been started with her lying flat on her back. The obstetric and neonatal teams have been called.",
  lead:"What is the most important immediate modification to resuscitation?",
  options:[
    "Halve the dose of adrenaline",
    "Manually displace the uterus to the left",
    "Delay defibrillation until fetal monitoring is in place",
    "Stop compressions while the patient is turned fully onto her side",
    "Avoid intubation because of the risk of aspiration"
  ],
  answer:1,
  explain:[
    "From about 20 weeks, the uterus compresses the inferior vena cava and aorta when the woman lies on her back, cutting venous return and making CPR much less effective.",
    "Resuscitation Council UK guidance: call for obstetric and neonatal help early, start standard ALS, and relieve aortocaval compression by manual left uterine displacement (preferred because good-quality compressions can continue). A left lateral tilt is an alternative if a firm surface allows it.",
    "Drug doses, defibrillation energies and pad positions are the same as for non-pregnant adults. Early airway protection by an experienced person is important because of aspiration risk and rapid desaturation.",
    "If there isn't a rapid return of spontaneous circulation, prepare for resuscitative hysterotomy (perimortem caesarean) at the site of the arrest. Traditional UK teaching is to aim for delivery within about 5 minutes of collapse. It is done mainly to improve maternal resuscitation.",
    "Consider pregnancy-specific causes: haemorrhage, VTE, amniotic fluid embolism, eclampsia, sepsis, cardiac disease (peripartum cardiomyopathy, dissection) and magnesium toxicity (antidote: calcium)."
  ],
  why:[
    "Adrenaline doses are unchanged in pregnancy.",
    "",
    "Defibrillation shouldn't be delayed; fetal monitoring has no role during arrest.",
    "Interrupting compressions to turn her fully is harmful; manual displacement lets CPR continue.",
    "The airway should be secured early by an experienced person, not avoided."
  ],
  key:"Cardiac arrest after about 20 weeks: manual left uterine displacement, standard ALS doses and shocks, and prepare early for resuscitative hysterotomy.",
  ref:"Resuscitation Council UK Guidelines: Special circumstances (cardiac arrest in pregnancy)"
},
{
  topic:"Hypothermic cardiac arrest: drugs and shocks",
  stem:"A 34-year-old man is pulled from a river in winter and is in ventricular fibrillation. CPR is in progress. His core temperature is 27.5°C. Three shocks have been given without success. Active rewarming is under way and an ECMO team has been contacted.",
  lead:"What is the most appropriate next step?",
  options:[
    "Give adrenaline 1 mg IV and amiodarone 300 mg IV now",
    "Stop resuscitation, as the outlook is hopeless",
    "Give further shocks every 2 minutes as per the standard algorithm",
    "Continue CPR and rewarming, withholding adrenaline and further shocks until core temperature is above 30°C",
    "Give adrenaline 5 mg IV as a single dose"
  ],
  answer:3,
  explain:[
    "In hypothermia, the heart responds poorly to drugs and defibrillation, and drugs accumulate because metabolism is slow.",
    "Resuscitation Council UK (adapted from the ERC): if VF persists after 3 shocks, delay further shocks until core temperature is above 30°C. Below 30°C, adrenaline accumulates and may do more harm than good, so it is withheld until the core temperature is above 30°C.",
    "Hypothermia is protective for the brain, and survival with good neurological outcome is possible after prolonged arrest. 'Nobody is dead until warm and dead': continue resuscitation during rewarming unless there are injuries incompatible with life or other clear signs that resuscitation is futile.",
    "Rewarming in arrest: extracorporeal life support (VA-ECMO) is the preferred method. Transfer to a centre that can provide it. Confirm core temperature with an oesophageal (or epitympanic) probe.",
    "Below about 28°C, CPR can be delayed or given intermittently if continuous CPR isn't possible during difficult rescue or transport."
  ],
  why:[
    "Adrenaline and amiodarone accumulate below 30°C and are withheld.",
    "Hypothermic patients can survive prolonged arrest with rewarming.",
    "Further shocks are delayed after 3 failed shocks until the patient is above 30°C.",
    "",
    "High-dose adrenaline isn't used and would be harmful."
  ],
  key:"Hypothermic arrest below 30°C: give up to 3 shocks, then withhold further shocks and adrenaline until above 30°C. Continue CPR and rewarm, ideally with ECMO.",
  ref:"Resuscitation Council UK Guidelines: Special circumstances (hypothermia)"
},
{
  topic:"Unstable tachycardia: after 3 failed synchronised shocks",
  stem:"A 62-year-old man has a regular broad complex tachycardia at 180 bpm. He has chest pain, is confused and his BP is 74/40 mmHg. He is sedated, and 3 synchronised DC shocks are given, but he stays in the same rhythm with the same adverse features.",
  lead:"What is the most appropriate next step?",
  options:[
    "Adenosine 6 mg IV rapid bolus",
    "Unsynchronised shock at maximum energy",
    "Verapamil 5 mg IV",
    "Wait 1 hour before trying further shocks",
    "Amiodarone 300 mg IV over 10-20 minutes, then repeat the synchronised shock"
  ],
  answer:4,
  explain:[
    "In the Resuscitation Council UK tachycardia algorithm, adverse features are shock (hypotension, pallor, sweating, cold peripheries), syncope, myocardial ischaemia and severe heart failure.",
    "With adverse features, give synchronised DC cardioversion under sedation or anaesthesia, up to 3 attempts. Synchronisation times the shock away from the T wave to avoid triggering VF.",
    "If 3 attempts fail, give amiodarone 300 mg IV over 10-20 minutes (via a large or central vein) and repeat the synchronised shock. Then give amiodarone 900 mg over 24 hours.",
    "Without adverse features, broad complex regular tachycardia is treated as VT with amiodarone 300 mg IV over 10-60 minutes (or adenosine if it is known to be SVT with bundle branch block).",
    "Look for and correct causes: ischaemia, potassium and magnesium imbalance, and drugs that prolong the QT."
  ],
  why:[
    "Adenosine isn't the next step in unstable broad complex tachycardia after failed shocks.",
    "Unsynchronised shocks are for pulseless VT or VF; he has a pulse.",
    "Verapamil can cause collapse in VT and is contraindicated here.",
    "He is unstable and needs treatment now.",
    ""
  ],
  key:"Unstable tachycardia: synchronised DC shock up to 3 times; if it fails, amiodarone 300 mg IV over 10-20 minutes and shock again, then amiodarone 900 mg over 24 hours.",
  ref:"Resuscitation Council UK Guidelines: Adult advanced life support (tachycardia algorithm)"
},
{
  topic:"Atrial fibrillation with mitral stenosis: anticoagulant choice",
  stem:"A 54-year-old woman who grew up in Pakistan has known rheumatic mitral stenosis. Echocardiography shows a mitral valve area of 1.2 cm2. She presents with palpitations and is found to be in AF. Her eGFR is 82 mL/min/1.73m2. She has never had a stroke.",
  lead:"What is the most appropriate anticoagulant for stroke prevention?",
  options:[
    "Warfarin with a target INR of 2.5",
    "Apixaban",
    "Rivaroxaban",
    "Aspirin 75 mg",
    "No anticoagulation, as her CHA2DS2-VASc score is 1"
  ],
  answer:0,
  explain:[
    "AF with moderate or severe mitral stenosis carries a very high stroke risk, so anticoagulation is indicated whatever the CHA2DS2-VASc score.",
    "DOACs are licensed for 'non-valvular' AF. Moderate to severe mitral stenosis and mechanical heart valves are excluded, and a vitamin K antagonist (warfarin, target INR 2.5, range 2-3) is recommended. In the INVICTUS trial in rheumatic heart disease with AF, warfarin was better than rivaroxaban.",
    "DOACs can be used in AF with other valve disease, such as aortic stenosis, mitral regurgitation or a bioprosthetic valve after the first few months.",
    "Rheumatic mitral stenosis: features include breathlessness, a malar flush, a tapping apex beat, a loud S1, an opening snap and a mid-diastolic rumble. Mitral valve area under 1.5 cm2 is considered clinically significant.",
    "Rate control with a beta-blocker helps by lengthening diastole. Percutaneous balloon mitral commissurotomy or valve surgery is considered for symptomatic significant MS."
  ],
  why:[
    "",
    "DOACs aren't recommended in AF with moderate to severe mitral stenosis.",
    "Rivaroxaban did worse than warfarin in rheumatic heart disease with AF.",
    "Aspirin isn't adequate stroke prevention in AF.",
    "Anticoagulation is indicated in mitral stenosis with AF whatever the score."
  ],
  key:"AF with moderate or severe mitral stenosis (or a mechanical valve): use warfarin, not a DOAC, whatever the CHA2DS2-VASc score.",
  ref:"NICE NG196 Atrial fibrillation; ESC Guidelines for the management of atrial fibrillation; ESC/EACTS Guidelines for valvular heart disease"
},
{
  topic:"Dabigatran-associated major bleeding: reversal",
  stem:"A 79-year-old man on dabigatran 110 mg twice daily for AF has fallen and hit his head. He is drowsy and a CT head shows an acute subdural haematoma. His last dose was 4 hours ago. BP is 146/84 mmHg and eGFR 48 mL/min/1.73m2.",
  lead:"What is the most appropriate specific reversal agent?",
  options:[
    "Vitamin K 10 mg IV",
    "Protamine sulfate",
    "Idarucizumab 5 g IV",
    "Andexanet alfa",
    "Fresh frozen plasma"
  ],
  answer:2,
  explain:[
    "Dabigatran is a direct thrombin inhibitor. Its specific reversal agent is idarucizumab, a humanised antibody fragment that binds dabigatran. The dose is 5 g IV (two 2.5 g doses) and it acts within minutes.",
    "Indications: life-threatening or uncontrolled bleeding (such as intracranial haemorrhage) or emergency surgery that can't be delayed.",
    "Andexanet alfa reverses the factor Xa inhibitors apixaban and rivaroxaban. Prothrombin complex concentrate is used for warfarin (with vitamin K 5-10 mg IV) and sometimes for factor Xa inhibitor bleeding when andexanet isn't suitable. Protamine reverses heparin.",
    "General measures for major bleeding on any anticoagulant: stop the drug, resuscitate, get urgent haematology and neurosurgical advice, check FBC, clotting and renal function, and note the time of the last dose. Dabigatran is mainly excreted by the kidneys, and it can be removed by haemodialysis.",
    "After the bleed, the decision to restart anticoagulation balances the stroke risk against the risk of rebleeding, usually with specialist input."
  ],
  why:[
    "Vitamin K reverses warfarin, not dabigatran.",
    "Protamine reverses heparin.",
    "",
    "Andexanet alfa reverses factor Xa inhibitors, not dabigatran.",
    "FFP doesn't reliably reverse dabigatran."
  ],
  key:"Life-threatening bleeding on dabigatran: idarucizumab 5 g IV. Andexanet alfa is for apixaban and rivaroxaban; vitamin K and PCC for warfarin.",
  ref:"NICE NG196 Atrial fibrillation; BNF: idarucizumab; NICE TA697 Andexanet alfa for reversing anticoagulation"
}
]);
