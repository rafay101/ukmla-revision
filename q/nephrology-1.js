addBatch("Nephrology", [
{
  topic:"Acute kidney injury: diagnostic criteria",
  stem:"A 74-year-old woman admitted with pneumonia had a creatinine of 88 micromol/L on admission. Two days later it is 121 micromol/L. Her urine output has been about 0.6 mL/kg/hour.",
  lead:"Does she meet the NICE (KDIGO) definition of acute kidney injury?",
  options:[
    "No, because creatinine is still within the normal range",
    "Yes, because creatinine has risen by 26 micromol/L or more within 48 hours",
    "No, because urine output is above 0.5 mL/kg/hour",
    "Yes, but only if eGFR is below 30",
    "No, because a rise needs to be 100% from baseline"
  ],
  answer:1,
  explain:[
    "NICE NG148 detects AKI using any of these criteria: a rise in serum creatinine of 26 micromol/L or more within 48 hours; a 50% or greater rise in creatinine known or presumed to have occurred within the past 7 days; or urine output below 0.5 mL/kg/hour for more than 6 hours in adults (8 hours in children).",
    "Here creatinine rose by 33 micromol/L in 48 hours, so this is AKI even though the value may still be within the laboratory normal range.",
    "KDIGO stages: stage 1 is creatinine 1.5-1.9 times baseline (or a rise of 26 or more); stage 2 is 2.0-2.9 times; stage 3 is 3 times or more, or creatinine of 354 or more, or starting renal replacement therapy.",
    "Management: identify and treat the cause (pre-renal, intrinsic or post-renal), assess volume status, stop or hold nephrotoxic drugs, do urinalysis, monitor urine output and potassium, and arrange ultrasound if the cause isn't clear or obstruction is suspected.",
    "Urinalysis showing blood and protein without an obvious cause suggests intrinsic renal disease (e.g. glomerulonephritis), so refer to nephrology."
  ],
  why:[
    "AKI is defined by change from baseline, not an absolute normal range.",
    "",
    "Meeting any one criterion defines AKI.",
    "eGFR isn't used to diagnose AKI.",
    "The threshold is a 50% rise within 7 days, or 26 micromol/L within 48 hours."
  ],
  key:"AKI: creatinine rise of 26 micromol/L or more in 48 hours, or 50% or more in 7 days, or urine output below 0.5 mL/kg/hour for over 6 hours.",
  ref:"NICE NG148 Acute kidney injury: prevention, detection and management"
},
{
  topic:"AKI with suspected pyonephrosis",
  stem:"A 58-year-old man has fever, rigors and right loin pain. He has a known right ureteric stone. Creatinine has risen from 80 to 240 micromol/L. He is hypotensive and tachycardic despite initial fluids.",
  lead:"What is the most appropriate next step, alongside sepsis treatment?",
  options:[
    "Routine renal ultrasound within 2 weeks",
    "Oral antibiotics and review in 48 hours",
    "Increase IV fluids and wait for urine culture",
    "Start an alpha-blocker to aid stone passage",
    "Immediate renal ultrasound and urgent decompression (nephrostomy or ureteric stent)"
  ],
  answer:4,
  explain:[
    "An obstructed, infected kidney (pyonephrosis) is a urological emergency. It can cause rapid septic shock and loss of the kidney.",
    "NICE NG148: when pyonephrosis is suspected in AKI, offer immediate ultrasound (within 6 hours of assessment). When there is no identified cause or a risk of obstruction, offer ultrasound within 24 hours.",
    "Management: sepsis bundle (blood and urine cultures, IV antibiotics within 1 hour, fluids), then urgent decompression with a percutaneous nephrostomy or retrograde ureteric stent. Treat the stone definitively once the infection has settled.",
    "Don't routinely offer ultrasound when the cause of AKI has been identified (e.g. clear pre-renal causes).",
    "NICE NG118 also advises urgent decompression for an obstructed kidney with infection."
  ],
  why:[
    "A routine scan is far too slow for suspected pyonephrosis.",
    "Oral antibiotics alone won't treat an infected obstructed system.",
    "Antibiotics and fluids are needed, but obstruction must be relieved urgently.",
    "Medical expulsive therapy is contraindicated with infection and obstruction.",
    ""
  ],
  key:"AKI with an infected obstructed kidney (fever, loin pain, stone): immediate ultrasound (within 6 hours) and urgent nephrostomy or stent, plus sepsis treatment.",
  ref:"NICE NG148 Acute kidney injury; NICE NG118 Renal and ureteric stones"
},
{
  topic:"CKD: nephrology referral",
  stem:"A 63-year-old man without diabetes has CKD with an eGFR of 49 mL/min/1.73m², stable over 2 years. His urine ACR is 86 mg/mmol on two occasions. There is no haematuria. His 5-year kidney failure risk is 3%. BP is 138/84 mmHg on ramipril.",
  lead:"According to NICE, what is the most appropriate action?",
  options:[
    "Continue annual monitoring in primary care",
    "Repeat ACR in 1 year",
    "Stop ramipril",
    "Refer to nephrology for specialist assessment",
    "Refer only if eGFR falls below 30"
  ],
  answer:3,
  explain:[
    "NICE NG203: refer adults with CKD for specialist assessment if any of the following apply. A 5-year risk of needing renal replacement therapy above 5% (4-variable Kidney Failure Risk Equation). ACR of 70 mg/mmol or more (unless known to be caused by diabetes and already appropriately treated). ACR above 30 mg/mmol with haematuria. A sustained fall in eGFR of 25% or more with a change in category within 12 months, or of 15 mL/min/1.73m² or more per year. Uncontrolled hypertension despite 4 or more drugs. Known or suspected rare or genetic causes. Suspected renal artery stenosis.",
    "Here ACR is 86 mg/mmol, so refer even though eGFR is stable.",
    "BP targets: with ACR below 70, systolic below 140 (target 120-139) and diastolic below 90. With ACR of 70 or more, systolic below 130 (target 120-129) and diastolic below 80.",
    "Offer an ACE inhibitor or ARB (titrated to the maximum tolerated dose) to people with CKD and hypertension with ACR above 30, or diabetes with ACR of 3 or more, and to anyone with ACR of 70 or more.",
    "Offer atorvastatin 20 mg for primary prevention of CVD in CKD."
  ],
  why:[
    "ACR of 70 or more is a referral criterion.",
    "Delay isn't appropriate with heavy proteinuria.",
    "ACE inhibitors reduce proteinuria and should be optimised, not stopped.",
    "",
    "Referral isn't based on eGFR alone."
  ],
  key:"CKD referral: KFRE 5-year risk above 5%, ACR of 70 or more, ACR above 30 with haematuria, eGFR fall of 25% or more (or 15 or more per year), resistant hypertension, or genetic causes.",
  ref:"NICE NG203 Chronic kidney disease: assessment and management"
},
{
  topic:"CKD with proteinuria: first-line treatment",
  stem:"A 55-year-old woman without diabetes has CKD stage G3a. Her BP is 148/90 mmHg on repeated readings, and her ACR is 48 mg/mmol. Potassium is 4.6 mmol/L. She takes no antihypertensives.",
  lead:"What is the most appropriate antihypertensive?",
  options:[
    "An ACE inhibitor (or ARB), titrated to the highest tolerated dose",
    "Amlodipine",
    "Bendroflumethiazide",
    "Doxazosin",
    "Atenolol"
  ],
  answer:0,
  explain:[
    "NICE NG203: for adults with CKD and hypertension with an ACR above 30 mg/mmol (category A3), offer an ARB or ACE inhibitor, titrated to the highest licensed dose the person can tolerate. These reduce proteinuria and slow CKD progression.",
    "Measure potassium and eGFR before starting and 1-2 weeks after starting or each dose increase. Don't routinely start if potassium is above 5.0 mmol/L. Stop if potassium is 6.0 or more (after stopping other drugs that raise potassium).",
    "An eGFR fall below 25% or a creatinine rise below 30% is acceptable, so continue and recheck. If the fall is greater, investigate (e.g. renal artery stenosis, volume depletion, NSAIDs) and stop or reduce the dose if no other cause.",
    "Add an SGLT-2 inhibitor (dapagliflozin or empagliflozin) as per NICE TA when on the maximum tolerated ACE inhibitor or ARB.",
    "If ACR is 30 or less without diabetes, follow the standard hypertension guideline (NG136)."
  ],
  why:[
    "",
    "Calcium channel blockers lower BP but don't reduce proteinuria as effectively.",
    "Thiazides aren't first-line in proteinuric CKD.",
    "Alpha-blockers are later add-ons.",
    "Beta-blockers aren't first-line for proteinuric CKD."
  ],
  key:"CKD with hypertension and ACR above 30 (or diabetes with ACR of 3 or more, or anyone with ACR of 70 or more): ACE inhibitor or ARB at maximum tolerated dose. Check potassium and eGFR at 1-2 weeks.",
  ref:"NICE NG203 Chronic kidney disease (2021)"
},
{
  topic:"CKD: SGLT-2 inhibitor",
  stem:"A 61-year-old man without diabetes has CKD with an eGFR of 38 mL/min/1.73m² and ACR of 45 mg/mmol. He has been on the maximum tolerated dose of losartan for 6 months, and his BP is at target.",
  lead:"According to NICE, which medicine should be added to slow CKD progression?",
  options:[
    "Spironolactone",
    "Aliskiren",
    "An SGLT-2 inhibitor (e.g. dapagliflozin)",
    "An ACE inhibitor added to the ARB",
    "Allopurinol"
  ],
  answer:2,
  explain:[
    "NICE NG203 and technology appraisals: SGLT-2 inhibitors (dapagliflozin, NICE TA1075; empagliflozin, NICE TA942) are recommended for CKD as add-on to optimised standard care (the highest tolerated dose of an ACE inhibitor or ARB) in adults with an eGFR of 20 to below 45 mL/min/1.73m², or 45-90 with either ACR of 22.6 mg/mmol or more or type 2 diabetes.",
    "SGLT-2 inhibitors slow eGFR decline, reduce progression to kidney failure, and reduce cardiovascular events and heart failure hospitalisation, even without diabetes.",
    "Expect a small initial eGFR dip, which is haemodynamic and not a reason to stop. Advise sick day rules (pause during dehydrating illness).",
    "Finerenone is an option for CKD with type 2 diabetes (eGFR 25 or more, ACR 3 or more) on top of an ACE inhibitor or ARB and an SGLT-2 inhibitor.",
    "Don't combine an ACE inhibitor with an ARB (dual blockade increases hyperkalaemia and AKI risk)."
  ],
  why:[
    "Spironolactone raises the hyperkalaemia risk and isn't the recommended add-on for CKD progression.",
    "Aliskiren with an ARB is harmful (dual RAAS blockade).",
    "",
    "ACE inhibitor plus ARB is not recommended.",
    "Allopurinol hasn't been shown to slow CKD progression."
  ],
  key:"CKD on the maximum tolerated ACE inhibitor or ARB with eGFR 20-45 (or 45-90 with ACR of 22.6 or more, or type 2 diabetes): add dapagliflozin or empagliflozin. Never use dual RAAS blockade.",
  ref:"NICE NG203 CKD; NICE TA1075 dapagliflozin (2025); NICE TA942 empagliflozin"
},
{
  topic:"Creatinine rise after starting an ACE inhibitor",
  stem:"A 66-year-old man with CKD and proteinuria started ramipril 2 weeks ago. His creatinine has risen from 140 to 165 micromol/L (an 18% rise), and potassium is 5.3 mmol/L. He feels well and isn't dehydrated.",
  lead:"What is the most appropriate action?",
  options:[
    "Stop ramipril permanently",
    "Switch to an ARB",
    "Refer urgently for renal artery angiography",
    "Continue ramipril, and recheck creatinine and potassium",
    "Add spironolactone"
  ],
  answer:3,
  explain:[
    "Starting an ACE inhibitor or ARB reduces intraglomerular pressure, so a small rise in creatinine is expected and reflects a protective haemodynamic effect.",
    "NICE NG203: if the eGFR falls by less than 25% or creatinine rises by less than 30% from baseline, don't modify the dose. Repeat the test in 1-2 weeks.",
    "If eGFR falls by 25% or more, or creatinine rises by 30% or more, look for other causes (volume depletion, NSAIDs or other nephrotoxins, renal artery stenosis). If none, stop the drug or reduce to a previously tolerated dose.",
    "Potassium: don't routinely start if it is above 5.0. Stop if it reaches 6.0 or more after other potassium-raising drugs are stopped. A level of 5.3 needs dietary review and monitoring.",
    "Bilateral renal artery stenosis is suggested by a large creatinine rise after starting an ACE inhibitor, flash pulmonary oedema or resistant hypertension."
  ],
  why:[
    "An 18% rise is within the acceptable range.",
    "Switching class doesn't change this expected effect.",
    "Investigation is for a rise of 30% or more or other features of renal artery stenosis.",
    "",
    "Spironolactone would worsen hyperkalaemia."
  ],
  key:"After starting an ACE inhibitor or ARB, accept a creatinine rise below 30% (eGFR fall below 25%) and recheck. A larger rise means looking for causes (including renal artery stenosis) and stopping or reducing the drug.",
  ref:"NICE NG203 Chronic kidney disease"
},
{
  topic:"CKD classification",
  stem:"A 70-year-old woman with type 2 diabetes has an eGFR of 38 mL/min/1.73m² on two tests 3 months apart, and a urine ACR of 45 mg/mmol confirmed on repeat.",
  lead:"How should her CKD be classified?",
  options:[
    "G3b A3",
    "G3a A2",
    "G2 A3",
    "G4 A2",
    "G3b A2"
  ],
  answer:0,
  explain:[
    "CKD is defined as abnormal kidney structure or function lasting more than 3 months (e.g. eGFR below 60 and/or ACR of 3 mg/mmol or more, or structural abnormality).",
    "GFR categories: G1 is 90 or more; G2 is 60-89; G3a is 45-59; G3b is 30-44; G4 is 15-29; G5 is below 15. (Units are mL/min/1.73m².)",
    "ACR categories: A1 is below 3 mg/mmol; A2 is 3-30; A3 is above 30. (Units are mg/mmol.)",
    "eGFR 38 is G3b, and ACR 45 is A3, so the classification is G3b A3 (high risk of progression).",
    "Use the CKD-EPI creatinine equation (without ethnicity adjustment). Confirm ACR of 3-70 with an early-morning sample. Avoid eating meat within 12 hours before an eGFR test."
  ],
  why:[
    "",
    "eGFR 38 is G3b, and ACR 45 is A3.",
    "G2 is eGFR 60-89.",
    "G4 is eGFR 15-29, and ACR 45 is A3.",
    "ACR above 30 is A3."
  ],
  key:"CKD categories: G3a 45-59, G3b 30-44, G4 15-29, G5 below 15. ACR: A1 below 3, A2 3-30, A3 above 30 mg/mmol.",
  ref:"NICE NG203 Chronic kidney disease (classification)"
},
{
  topic:"Anaemia of CKD: correct iron first",
  stem:"A 68-year-old man with CKD stage G4 has fatigue. Hb is 94 g/L, MCV 84 fL, ferritin 62 micrograms/L and transferrin saturation 14%. B12 and folate are normal, and there is no GI blood loss on investigation.",
  lead:"What is the most appropriate next step?",
  options:[
    "Start an erythropoiesis-stimulating agent (ESA) immediately without iron",
    "Blood transfusion",
    "Correct iron deficiency (often with IV iron in CKD) before or alongside starting an ESA",
    "Measure serum erythropoietin to confirm the diagnosis",
    "No treatment until Hb is below 80 g/L"
  ],
  answer:2,
  explain:[
    "Anaemia of CKD is common at eGFR below 60, and especially below 30. It is due to reduced erythropoietin, functional iron deficiency, inflammation and blood loss.",
    "NICE NG203 (anaemia section): investigate and manage anaemia if Hb is 110 g/L or less. Don't routinely measure erythropoietin levels.",
    "Correct iron deficiency first. In CKD, iron deficiency is suggested by ferritin below 100 micrograms/L, or a transferrin saturation below 20% (or % hypochromic red cells above 6%). IV iron is often preferred in non-dialysis CKD if oral iron is not tolerated or ineffective, and in dialysis patients.",
    "Don't start ESA therapy in absolute iron deficiency without also managing the iron deficiency. Typical Hb target on ESA is 100-120 g/L. Avoid aiming higher, because of increased stroke and thrombosis risk.",
    "Avoid transfusion where possible in potential transplant recipients (sensitisation)."
  ],
  why:[
    "ESAs work poorly in iron deficiency, which must be treated too.",
    "Transfusion isn't needed for stable moderate anaemia and causes sensitisation.",
    "",
    "Erythropoietin levels aren't routinely measured.",
    "Treatment is indicated at Hb of 110 or less after assessment."
  ],
  key:"Anaemia of CKD (Hb 110 or less): correct iron first (ferritin below 100 or TSAT below 20%, often IV iron), then an ESA targeting Hb 100-120. Don't measure EPO levels.",
  ref:"NICE NG203 Chronic kidney disease (anaemia, updated 2021)"
},
{
  topic:"CKD mineral and bone disorder: hyperphosphataemia",
  stem:"A 59-year-old woman with CKD stage G5 (not yet on dialysis) has a serum phosphate of 2.3 mmol/L, adjusted calcium 2.18 mmol/L and a raised PTH. She has already had dietary advice from a renal dietitian, but phosphate remains high.",
  lead:"What is the most appropriate treatment for her hyperphosphataemia?",
  options:[
    "Calcium-free diet",
    "Oral phosphate supplements",
    "Cinacalcet first-line",
    "Parathyroidectomy",
    "A phosphate binder (e.g. calcium acetate first-line), taken with meals"
  ],
  answer:4,
  explain:[
    "CKD-mineral and bone disorder (CKD-MBD): reduced phosphate excretion and reduced 1-alpha-hydroxylation of vitamin D lead to hyperphosphataemia, hypocalcaemia and secondary hyperparathyroidism. This causes renal bone disease and vascular calcification.",
    "NICE NG203: first, give specialist dietary advice to restrict phosphate intake. If phosphate remains high, offer a phosphate binder taken with meals. Calcium acetate is first-line. Sevelamer is an option if calcium-based binders aren't suitable (e.g. hypercalcaemia or vascular calcification). Lanthanum is another option.",
    "Give vitamin D supplementation (e.g. colecalciferol) if deficient, and an active vitamin D analogue (alfacalcidol or calcitriol) for hypocalcaemia or secondary hyperparathyroidism under specialist guidance.",
    "Cinacalcet (a calcimimetic) is used in dialysis patients with refractory secondary or tertiary hyperparathyroidism when parathyroidectomy isn't suitable.",
    "Tertiary hyperparathyroidism: autonomous PTH secretion with hypercalcaemia after long-standing secondary disease, which may need parathyroidectomy."
  ],
  why:[
    "Calcium restriction isn't the treatment, and she is mildly hypocalcaemic.",
    "Phosphate supplements would worsen hyperphosphataemia.",
    "Cinacalcet is for refractory hyperparathyroidism on dialysis, not first-line for phosphate.",
    "Surgery is for refractory or tertiary hyperparathyroidism.",
    ""
  ],
  key:"CKD hyperphosphataemia: dietary phosphate restriction, then a phosphate binder with meals (calcium acetate first-line, sevelamer if calcium-based binders are unsuitable), plus vitamin D management.",
  ref:"NICE NG203 Chronic kidney disease (hyperphosphataemia)"
},
{
  topic:"Nephrotic syndrome in an adult",
  stem:"A 56-year-old man has 6 weeks of progressive leg and facial swelling. Urine dipstick shows protein 4+ without blood. Urine protein-creatinine ratio is 720 mg/mmol, serum albumin 18 g/L, and cholesterol is raised. BP and creatinine are normal. Anti-phospholipase A2 receptor (PLA2R) antibodies are positive.",
  lead:"What is the most likely cause?",
  options:[
    "Minimal change disease",
    "Membranous nephropathy",
    "IgA nephropathy",
    "Post-streptococcal glomerulonephritis",
    "Anti-GBM disease"
  ],
  answer:1,
  explain:[
    "Nephrotic syndrome: heavy proteinuria (PCR above 300 mg/mmol, or more than 3.5 g a day), hypoalbuminaemia, oedema and hyperlipidaemia.",
    "Membranous nephropathy is the commonest cause of primary nephrotic syndrome in white adults. Most primary cases have anti-PLA2R antibodies. Secondary causes include malignancy (lung, GI, prostate), hepatitis B, SLE, and drugs (NSAIDs, gold, penicillamine).",
    "Other causes: minimal change disease (children, NSAIDs, Hodgkin lymphoma), focal segmental glomerulosclerosis (more common in people of Black ancestry, HIV, obesity), diabetic nephropathy and amyloid.",
    "Complications: venous and arterial thrombosis (renal vein thrombosis, loss of antithrombin), infection (loss of immunoglobulins), hyperlipidaemia and AKI. Consider anticoagulation when albumin is very low in membranous nephropathy.",
    "Management: ACE inhibitor or ARB, diuretics, sodium restriction and statins. Immunosuppression (e.g. rituximab) for persistent or high-risk membranous nephropathy, under specialist care."
  ],
  why:[
    "Minimal change disease is typical in children, and PLA2R antibodies point elsewhere.",
    "",
    "IgA nephropathy usually causes haematuria (nephritic picture).",
    "Post-streptococcal GN is nephritic, with haematuria and low C3.",
    "Anti-GBM disease causes rapidly progressive nephritis, often with lung haemorrhage."
  ],
  key:"Nephrotic syndrome in an adult with anti-PLA2R antibodies means membranous nephropathy. Screen for secondary causes (cancer, hepatitis B, SLE, drugs) and watch for thrombosis.",
  ref:"KDIGO 2021 glomerular disease guideline; UK Kidney Association guidance"
},
{
  topic:"Minimal change disease in a child",
  stem:"A 4-year-old boy has 1 week of puffy eyes in the morning and swelling of his legs and scrotum. Urine dipstick shows protein 4+ and no blood. Serum albumin is 14 g/L. BP, creatinine and complement are normal.",
  lead:"What is the most appropriate initial treatment?",
  options:[
    "Oral prednisolone (high dose, e.g. 60 mg/m² daily) for 4 weeks, then tapering, with specialist input",
    "Renal biopsy before any treatment",
    "Cyclophosphamide",
    "IV albumin alone",
    "Antibiotics for post-streptococcal GN"
  ],
  answer:0,
  explain:[
    "Minimal change disease causes about 90% of nephrotic syndrome in children aged 1-10. It is a podocytopathy with normal light microscopy and effacement of podocyte foot processes on electron microscopy.",
    "Typical features: age 1-10, no haematuria, normal BP, normal renal function and complement. These predict steroid sensitivity, so treat with steroids without a biopsy.",
    "Treatment: oral prednisolone (e.g. 60 mg/m² daily for 4 weeks, then 40 mg/m² on alternate days for 4 weeks, per local protocol). Over 90% respond.",
    "Supportive care: salt restriction, monitor fluid balance, penicillin prophylaxis while oedematous in some protocols (risk of pneumococcal peritonitis), and watch for thrombosis and hypovolaemia (abdominal pain, tachycardia, high haematocrit). Give IV albumin only for symptomatic hypovolaemia or severe oedema.",
    "Biopsy if atypical: age under 1 or over 12, haematuria, hypertension, renal impairment, low complement, or steroid resistance."
  ],
  why:[
    "",
    "Biopsy isn't needed for typical childhood nephrotic syndrome.",
    "Cyclophosphamide is for frequently relapsing or steroid-dependent disease.",
    "Albumin is only for specific complications.",
    "There is no haematuria, low complement or preceding infection."
  ],
  key:"Typical childhood nephrotic syndrome (age 1-10, no haematuria, normal BP and complement) means minimal change disease: high-dose prednisolone without a biopsy. Watch for infection, thrombosis and hypovolaemia.",
  ref:"BAPN/RCPCH guidance on childhood nephrotic syndrome; KDIGO 2021"
},
{
  topic:"IgA nephropathy",
  stem:"A 22-year-old man has noticed cola-coloured urine 2 days after developing a sore throat and cold. He had a similar episode last year. BP is 132/84 mmHg, creatinine is normal, and complement levels (C3, C4) are normal.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Post-streptococcal glomerulonephritis",
    "Minimal change disease",
    "IgA nephropathy",
    "Bladder cancer",
    "Membranous nephropathy"
  ],
  answer:2,
  explain:[
    "IgA nephropathy (Berger's disease) is the commonest primary glomerulonephritis worldwide. It typically affects young men, with recurrent visible haematuria 1-2 days after an upper respiratory tract infection ('synpharyngitic').",
    "Complement is normal. Biopsy shows mesangial IgA deposition.",
    "Prognosis varies. Worse prognosis with proteinuria above 1 g a day, hypertension and impaired renal function. About 20-40% progress to kidney failure over 20 years.",
    "Management: BP control and an ACE inhibitor or ARB for proteinuria, with an SGLT-2 inhibitor. Specialist treatments include targeted-release budesonide and sparsentan. Steroids are used in selected high-risk patients.",
    "Post-streptococcal GN occurs 1-3 weeks after infection, with low C3. IgA vasculitis (Henoch-Schönlein purpura) is the systemic form with rash, arthralgia and abdominal pain."
  ],
  why:[
    "Post-streptococcal GN occurs 1-3 weeks after infection, with low C3.",
    "Minimal change disease causes nephrotic syndrome without haematuria.",
    "",
    "Bladder cancer is unlikely at 22 with infection-related recurrent haematuria.",
    "Membranous nephropathy is nephrotic, in older adults."
  ],
  key:"Visible haematuria 1-2 days after a URTI in a young man with normal complement means IgA nephropathy. A 1-3 week delay with low C3 means post-streptococcal GN.",
  ref:"KDIGO 2021 glomerular disease guideline"
},
{
  topic:"Post-streptococcal glomerulonephritis",
  stem:"An 8-year-old boy has 2 days of dark brown urine, facial puffiness and headache. He had tonsillitis 2 weeks ago. BP is 136/90 mmHg (high for age). Urine shows blood 3+, protein 1+ and red cell casts. Creatinine is mildly raised, C3 is low, and ASO titre is raised.",
  lead:"What is the most likely diagnosis?",
  options:[
    "IgA nephropathy",
    "Minimal change disease",
    "Haemolytic uraemic syndrome",
    "Alport syndrome",
    "Post-streptococcal glomerulonephritis"
  ],
  answer:4,
  explain:[
    "Post-streptococcal glomerulonephritis is an immune complex nephritis 1-3 weeks after streptococcal pharyngitis (or 3-6 weeks after skin infection). It is most common in children.",
    "Nephritic syndrome: haematuria (cola-coloured urine, red cell casts), oedema, hypertension, oliguria and mild proteinuria.",
    "Investigations: low C3 (normalising within 6-8 weeks), raised ASO or anti-DNase B, and throat swab.",
    "Management is supportive: fluid and salt restriction, diuretics and antihypertensives, and antibiotics (penicillin) to eradicate streptococcus. Most children recover fully.",
    "Persistently low C3 beyond 8 weeks or progressive renal impairment needs biopsy (e.g. membranoproliferative GN)."
  ],
  why:[
    "IgA nephropathy occurs 1-2 days after infection, with normal complement.",
    "Minimal change disease is nephrotic, without haematuria or hypertension.",
    "HUS follows bloody diarrhoea (E. coli O157), with MAHA and low platelets.",
    "Alport syndrome causes persistent haematuria with sensorineural deafness and eye abnormalities.",
    ""
  ],
  key:"Nephritic syndrome 1-3 weeks after a streptococcal infection with low C3 and raised ASO means post-streptococcal GN. Supportive care, with C3 normalising by 8 weeks.",
  ref:"RCPCH / UK Kidney Association guidance"
},
{
  topic:"Anti-GBM disease",
  stem:"A 26-year-old man who smokes has 1 week of haemoptysis and breathlessness. Creatinine has risen to 480 micromol/L, and urine shows blood 3+ with red cell casts. Chest X-ray shows bilateral alveolar shadowing. ANCA is negative. Renal biopsy shows linear IgG deposition along the glomerular basement membrane.",
  lead:"What is the most appropriate treatment?",
  options:[
    "Oral antibiotics",
    "Plasma exchange, with high-dose corticosteroids and cyclophosphamide",
    "ACE inhibitor alone",
    "Diuretics and observation",
    "Haemodialysis alone"
  ],
  answer:1,
  explain:[
    "Anti-glomerular basement membrane (anti-GBM) disease (Goodpasture's disease) is caused by autoantibodies against type IV collagen in the glomerular and alveolar basement membranes.",
    "It causes rapidly progressive glomerulonephritis and pulmonary haemorrhage (more likely in smokers). Biopsy shows crescentic GN with linear IgG deposition. Serum anti-GBM antibodies are positive. About a third are also ANCA-positive.",
    "Treatment is urgent: plasma exchange (to remove antibodies), high-dose corticosteroids and cyclophosphamide. Dialysis if needed.",
    "Prognosis depends on renal function at presentation. Patients who are dialysis-dependent with 100% crescents rarely recover renal function, but lung haemorrhage is still treated.",
    "Stop smoking. Relapse is uncommon."
  ],
  why:[
    "This isn't infection.",
    "",
    "ACE inhibitors don't treat an aggressive autoimmune nephritis.",
    "Observation risks irreversible kidney failure and fatal haemorrhage.",
    "Dialysis may be needed but doesn't treat the antibody-mediated disease."
  ],
  key:"Pulmonary haemorrhage plus rapidly progressive GN with linear IgG on biopsy means anti-GBM disease: plasma exchange, steroids and cyclophosphamide urgently.",
  ref:"KDIGO 2021 glomerular disease guideline"
},
{
  topic:"Autosomal dominant polycystic kidney disease",
  stem:"A 38-year-old woman has hypertension and intermittent loin pain with visible haematuria. Both kidneys are palpable. Her father needed dialysis in his 50s and died of a subarachnoid haemorrhage. Ultrasound shows multiple bilateral renal cysts and liver cysts.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Simple renal cysts",
    "Medullary sponge kidney",
    "Tuberous sclerosis",
    "Autosomal dominant polycystic kidney disease",
    "Renal cell carcinoma"
  ],
  answer:3,
  explain:[
    "Autosomal dominant polycystic kidney disease (ADPKD) is caused by PKD1 (about 85%, more severe) or PKD2 mutations. It is the commonest inherited kidney disease.",
    "Features: hypertension, loin pain, visible haematuria (cyst haemorrhage), cyst infection, kidney stones, bilateral palpable kidneys, and progressive CKD (often kidney failure by 50-60).",
    "Extrarenal: liver cysts (the commonest), intracranial berry aneurysms (subarachnoid haemorrhage), mitral valve prolapse, and colonic diverticula.",
    "Diagnosis: ultrasound (age-specific cyst criteria with a family history) or genetic testing.",
    "Management: BP control (ACE inhibitor or ARB), high fluid intake, avoid nephrotoxins, and tolvaptan (a vasopressin V2 antagonist, NICE TA358) for rapidly progressing disease. Screen for intracranial aneurysm with MR angiography if there is a family history of SAH."
  ],
  why:[
    "Simple cysts are common but don't cause enlarged kidneys, CKD and a family history.",
    "Medullary sponge kidney causes stones and isn't usually inherited in this way.",
    "Tuberous sclerosis causes angiomyolipomas with skin and neurological features.",
    "",
    "RCC is usually a solitary mass, not multiple bilateral cysts with liver cysts."
  ],
  key:"Bilateral enlarged cystic kidneys, hypertension, haematuria, liver cysts and a family history of SAH and kidney failure mean ADPKD. Control BP, consider tolvaptan, and screen for aneurysm if there is a family history.",
  ref:"NICE TA358 Tolvaptan for ADPKD; UK Kidney Association ADPKD guidance"
},
{
  topic:"Rhabdomyolysis",
  stem:"A 34-year-old man was found on the floor after lying for many hours following heavy alcohol intake. His thigh is tender. Urine is dark, and dipstick is positive for blood 3+, but microscopy shows no red cells. CK is 86,000 U/L, creatinine 210 micromol/L and potassium 5.9 mmol/L.",
  lead:"What is the most appropriate initial management?",
  options:[
    "Restrict fluids to protect the kidneys",
    "IV furosemide alone",
    "Oral fluids only",
    "Await renal biopsy",
    "Aggressive IV fluid resuscitation (e.g. 0.9% saline) aiming for a high urine output, with monitoring of potassium, calcium and compartment pressures"
  ],
  answer:4,
  explain:[
    "Rhabdomyolysis is muscle breakdown releasing myoglobin, potassium, phosphate and CK. Causes: prolonged immobilisation (a long lie), crush injury, extreme exercise, seizures, hyperthermia, drugs (statins, especially with interactions; cocaine; alcohol) and infections.",
    "Urine dipstick is positive for 'blood' (myoglobin) without red cells on microscopy. CK is usually above 5 times the upper limit, often much higher.",
    "AKI results from tubular obstruction and direct myoglobin toxicity. Electrolyte disturbances include hyperkalaemia (potentially fatal), hyperphosphataemia and hypocalcaemia early, then hypercalcaemia in recovery.",
    "Management: early aggressive IV fluids (e.g. 0.9% saline, aiming for urine output of about 200-300 mL/hour in adults, with care in heart failure). Treat hyperkalaemia. Avoid calcium supplementation unless symptomatic or for hyperkalaemia. Dialysis if refractory.",
    "Watch for compartment syndrome (pain out of proportion, tense compartment), which needs urgent fasciotomy."
  ],
  why:[
    "Fluid restriction worsens myoglobin-induced AKI.",
    "Diuretics without volume replacement are harmful.",
    "Oral fluids are inadequate for severe rhabdomyolysis.",
    "Biopsy isn't needed.",
    ""
  ],
  key:"Rhabdomyolysis (very high CK, dipstick blood without RBCs, AKI after a long lie): aggressive IV fluids, treat hyperkalaemia, and watch for compartment syndrome.",
  ref:"UK Kidney Association / Think Kidneys guidance; NICE NG148"
},
{
  topic:"Preventing contrast-associated AKI",
  stem:"A 72-year-old woman with CKD and an eGFR of 26 mL/min/1.73m² needs a contrast-enhanced CT for suspected malignancy. She takes metformin, ramipril and furosemide.",
  lead:"What is the most appropriate measure to reduce her risk of contrast-associated AKI?",
  options:[
    "Avoid all imaging",
    "Offer IV volume expansion (0.9% sodium chloride or isotonic sodium bicarbonate) and consider temporarily stopping metformin and nephrotoxic medicines",
    "Oral acetylcysteine only",
    "Give furosemide before contrast",
    "Prophylactic haemodialysis after contrast"
  ],
  answer:1,
  explain:[
    "NICE NG148: before iodinated contrast, assess the risk of AKI. Risk factors: CKD (eGFR below 40, or below 30 in many protocols), diabetes with CKD, heart failure, renal transplant, age 75 or over, hypovolaemia, and a large contrast volume or intra-arterial contrast.",
    "Offer IV volume expansion with either isotonic sodium bicarbonate or 0.9% sodium chloride to adults having iodinated contrast if they are at increased risk (e.g. eGFR below 30, or a renal transplant).",
    "Consider temporarily stopping ACE inhibitors and ARBs in people with eGFR below 40, and nephrotoxic drugs. Metformin: follow the Royal College of Radiologists guidance (temporarily withhold metformin in people with AKI or eGFR below 30 having contrast, and restart once renal function is stable).",
    "Recheck creatinine 48-72 hours after contrast in high-risk patients.",
    "Oral acetylcysteine isn't routinely recommended. Prophylactic haemodialysis isn't recommended."
  ],
  why:[
    "Necessary imaging shouldn't be withheld. Mitigate the risk instead.",
    "",
    "Acetylcysteine lacks consistent evidence and isn't recommended by NICE.",
    "Diuretics increase AKI risk.",
    "Prophylactic dialysis isn't effective."
  ],
  key:"Contrast in at-risk CKD (eGFR below 30): IV volume expansion (0.9% saline or sodium bicarbonate), hold nephrotoxins and metformin per RCR guidance, and recheck creatinine at 48-72 hours.",
  ref:"NICE NG148 Acute kidney injury (contrast); RCR guidance"
},
{
  topic:"Suspected renal colic: imaging",
  stem:"A 41-year-old man has sudden severe colicky left loin pain radiating to the groin, with nausea. Urine dipstick shows blood 2+. He is afebrile with normal renal function.",
  lead:"According to NICE, what is the most appropriate imaging?",
  options:[
    "Plain abdominal X-ray (KUB) only",
    "Intravenous urogram",
    "MRI urogram",
    "Low-dose non-contrast CT KUB within 24 hours",
    "No imaging needed"
  ],
  answer:3,
  explain:[
    "NICE NG118: offer urgent low-dose non-contrast CT (CT KUB) to adults with suspected renal colic, within 24 hours of presentation. Use ultrasound in pregnant women and children.",
    "Analgesia: NSAIDs (any route) first-line. IV paracetamol if NSAIDs are contraindicated. Opioids if both are contraindicated or ineffective. Don't use antispasmodics.",
    "Consider an alpha-blocker (medical expulsive therapy) for distal ureteric stones below 10 mm.",
    "Stones below 5 mm often pass spontaneously. Larger stones or failure to pass need shockwave lithotripsy, ureteroscopy or PCNL (for large renal stones).",
    "Urgent decompression if there is infection with obstruction, an obstructed solitary kidney, or AKI."
  ],
  why:[
    "KUB X-ray misses many stones and isn't first-line.",
    "IVU has been replaced by CT KUB.",
    "MRI isn't first-line for renal colic.",
    "",
    "Imaging confirms the stone and excludes other diagnoses (e.g. AAA)."
  ],
  key:"Suspected renal colic: low-dose non-contrast CT KUB within 24 hours (ultrasound if pregnant or a child), NSAIDs for pain, and an alpha-blocker for distal stones below 10 mm.",
  ref:"NICE NG118 Renal and ureteric stones: assessment and management"
},
{
  topic:"Renal artery stenosis",
  stem:"A 71-year-old man with peripheral arterial disease and resistant hypertension on 4 drugs was started on ramipril 2 weeks ago. His creatinine has risen from 110 to 205 micromol/L. He has had two episodes of sudden 'flash' pulmonary oedema. An abdominal bruit is heard.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Acute interstitial nephritis",
    "Glomerulonephritis",
    "Bilateral atherosclerotic renal artery stenosis",
    "Obstructive uropathy",
    "Diabetic nephropathy"
  ],
  answer:2,
  explain:[
    "Renal artery stenosis is usually atherosclerotic in older people with vascular disease. Fibromuscular dysplasia is seen in younger women.",
    "Clues: resistant or accelerated hypertension, a creatinine rise of 30% or more after starting an ACE inhibitor or ARB, flash pulmonary oedema, asymmetric kidney sizes (more than 1.5 cm difference), an abdominal bruit, and widespread atherosclerosis.",
    "In bilateral stenosis, glomerular filtration depends on angiotensin II-mediated efferent constriction, so ACE inhibitors and ARBs precipitate AKI.",
    "Investigation: duplex ultrasound, CT or MR angiography. Refer to nephrology (NICE NG203 lists suspected renal artery stenosis as a referral criterion).",
    "Management: stop the ACE inhibitor, give statins, antiplatelets and BP control. Revascularisation (angioplasty with or without stenting) is considered for flash pulmonary oedema, rapidly declining function or fibromuscular dysplasia."
  ],
  why:[
    "AIN follows drugs with fever, rash or eosinophilia, and isn't linked to flash pulmonary oedema.",
    "There is no active urinary sediment described.",
    "",
    "There is no history suggesting obstruction.",
    "He isn't described as having diabetes."
  ],
  key:"Resistant hypertension, a large creatinine rise after an ACE inhibitor, flash pulmonary oedema, bruit and vascular disease mean renal artery stenosis. Stop the ACE inhibitor and refer.",
  ref:"NICE NG203 CKD (referral criteria); ESC peripheral arterial disease guidance"
},
{
  topic:"AKI: urgent dialysis indication",
  stem:"A 68-year-old man with AKI from sepsis (creatinine 760 micromol/L, anuric for 24 hours) becomes drowsy. He has a pericardial friction rub. Potassium is 5.8 mmol/L, pH 7.28, and he isn't fluid overloaded.",
  lead:"What is the most appropriate management?",
  options:[
    "Urgent renal replacement therapy (dialysis or haemofiltration)",
    "IV furosemide",
    "Oral sodium bicarbonate",
    "Wait for renal recovery with conservative care",
    "Pericardiocentesis alone"
  ],
  answer:0,
  explain:[
    "Indications for urgent renal replacement therapy in AKI: refractory hyperkalaemia, refractory metabolic acidosis, refractory fluid overload (pulmonary oedema), uraemic complications (pericarditis, encephalopathy, bleeding), and certain poisonings (e.g. lithium, methanol, ethylene glycol, salicylates).",
    "NICE NG148: discuss with a nephrologist or critical care when these are present, and don't delay renal replacement therapy when needed.",
    "Uraemic pericarditis and encephalopathy (drowsiness) are clear indications even if potassium and pH aren't severe.",
    "Mnemonic 'AEIOU': Acidosis, Electrolytes (hyperkalaemia), Intoxication, Overload, Uraemia.",
    "Furosemide doesn't improve outcomes in established AKI and won't work when he is anuric."
  ],
  why:[
    "",
    "Diuretics don't treat uraemic complications, especially in anuria.",
    "Bicarbonate doesn't address uraemia.",
    "Uraemic pericarditis and encephalopathy need urgent RRT.",
    "Pericarditis is treated by dialysis, and there is no tamponade described."
  ],
  key:"Urgent RRT for AKI (AEIOU): refractory acidosis, hyperkalaemia, intoxication, fluid overload, or uraemia (pericarditis, encephalopathy).",
  ref:"NICE NG148 Acute kidney injury; UK Kidney Association AKI guideline"
},
{
  topic:"Hypovolaemic hyponatraemia",
  stem:"A 79-year-old woman has 4 days of vomiting and diarrhoea. She is dry, with a postural BP drop, and mildly confused. Sodium is 124 mmol/L, urine sodium is 8 mmol/L, and serum osmolality is low. She takes no diuretics.",
  lead:"What is the most appropriate management?",
  options:[
    "Fluid restriction to 1 litre a day",
    "Tolvaptan",
    "IV 0.9% sodium chloride, with sodium monitoring to avoid correcting by more than 10 mmol/L in 24 hours",
    "IV 3% hypertonic saline as first-line",
    "Demeclocycline"
  ],
  answer:2,
  explain:[
    "Hyponatraemia assessment: confirm low osmolality, then assess volume status, then measure urine sodium.",
    "Hypovolaemic with low urine sodium (below 20-30 mmol/L) indicates extrarenal losses (vomiting, diarrhoea, burns). Hypovolaemic with high urine sodium indicates renal losses (diuretics, Addison's, salt-wasting nephropathy).",
    "Euvolaemic: SIADH, hypothyroidism, glucocorticoid deficiency. Hypervolaemic: heart failure, cirrhosis, nephrotic syndrome.",
    "Hypovolaemic hyponatraemia: replace volume with 0.9% saline. Once volume is restored, the ADH drive falls and sodium can rise quickly, so monitor closely. Don't raise sodium by more than 10 mmol/L in 24 hours (risk of osmotic demyelination).",
    "Hypertonic saline (e.g. 150 mL of 3% over 20 minutes) is reserved for severe symptoms (seizures, reduced GCS) in HDU."
  ],
  why:[
    "Fluid restriction is for SIADH and would worsen hypovolaemia.",
    "Tolvaptan is for SIADH and is contraindicated in hypovolaemia.",
    "",
    "Hypertonic saline is for severe symptomatic hyponatraemia.",
    "Demeclocycline is used for SIADH."
  ],
  key:"Hypovolaemic hyponatraemia with low urine sodium (GI losses): IV 0.9% saline. Correct by no more than 10 mmol/L in 24 hours. Fluid restriction is for SIADH.",
  ref:"European Society of Endocrinology hyponatraemia guideline; Society for Endocrinology guidance"
},
{
  topic:"Anion gap calculation",
  stem:"A 24-year-old woman with type 1 diabetes is unwell. Sodium 136 mmol/L, potassium 5.0 mmol/L, chloride 98 mmol/L, bicarbonate 8 mmol/L. Venous pH is 7.12. Blood ketones are 5.2 mmol/L.",
  lead:"What is her anion gap, and what type of acidosis is this?",
  options:[
    "12 mmol/L; normal anion gap acidosis",
    "38 mmol/L; normal anion gap acidosis",
    "8 mmol/L; metabolic alkalosis",
    "30 mmol/L; raised anion gap metabolic acidosis",
    "20 mmol/L; respiratory acidosis"
  ],
  answer:3,
  explain:[
    "Anion gap = Na+ - (Cl- + HCO3-) = 136 - (98 + 8) = 30 mmol/L. (Some labs include potassium.) A normal gap is about 8-12 mmol/L (lab-dependent).",
    "Raised anion gap metabolic acidosis (unmeasured anions): ketoacidosis (diabetic, alcoholic, starvation), lactic acidosis (sepsis, ischaemia, metformin), renal failure (urate, phosphate, sulfate), and toxins (methanol, ethylene glycol, salicylates). Mnemonic 'MUDPILES' or 'GOLD MARK'.",
    "Normal anion gap (hyperchloraemic) acidosis: GI bicarbonate loss (diarrhoea, ileostomy, ureterosigmoidostomy), renal tubular acidosis, acetazolamide, Addison's, and large volumes of 0.9% saline.",
    "Check the expected respiratory compensation with Winter's formula: expected PaCO2 = 1.5 x HCO3 + 8 (+/- 2) mmHg.",
    "Here the diagnosis is DKA, so treat per JBDS (fluids, fixed-rate insulin, potassium)."
  ],
  why:[
    "The gap is 30, not 12.",
    "The gap is 30, and that is raised, not normal.",
    "The pH is low, so this is acidosis.",
    "",
    "Low bicarbonate with a low pH is metabolic, not respiratory, acidosis."
  ],
  key:"Anion gap = Na - (Cl + HCO3), normal about 8-12. Raised gap: ketones, lactate, renal failure, toxins (methanol, ethylene glycol, salicylate). Normal gap: diarrhoea, RTA, acetazolamide, excess saline.",
  ref:"Standard acid-base physiology; JBDS DKA guideline"
},
{
  topic:"Severe hypokalaemia: IV replacement",
  stem:"A 66-year-old woman on furosemide has had diarrhoea for a week and now feels weak. Potassium is 2.5 mmol/L, and the ECG shows U waves and ST depression. Magnesium is 0.55 mmol/L. She has a peripheral cannula.",
  lead:"What is the most appropriate management?",
  options:[
    "IV potassium chloride in 0.9% saline at no more than 10 mmol/hour via a peripheral line (with cardiac monitoring), plus magnesium replacement",
    "IV potassium chloride 40 mmol as a bolus over 5 minutes",
    "Oral potassium only and review in a week",
    "Increase furosemide",
    "IV dextrose 5% with potassium at 40 mmol/hour peripherally"
  ],
  answer:0,
  explain:[
    "Severe hypokalaemia (below 2.5 mmol/L, or below 3.0 with symptoms or ECG changes) needs IV replacement. ECG features: flattened T waves, U waves, ST depression, prolonged QT and arrhythmias.",
    "Give IV potassium chloride diluted in 0.9% saline (preferably pre-mixed bags). Peripheral infusion rates shouldn't usually exceed 10 mmol/hour (higher rates up to 20 mmol/hour need a central line and cardiac monitoring in a high-dependency setting). Never give potassium as a bolus.",
    "Avoid glucose-containing fluids initially, because insulin release shifts potassium into cells.",
    "Correct hypomagnesaemia, because low magnesium causes refractory hypokalaemia (renal potassium wasting).",
    "Find the cause: diuretics, GI losses, hyperaldosteronism, refeeding, insulin or beta-agonists, and renal tubular disorders."
  ],
  why:[
    "",
    "IV potassium bolus can cause fatal arrhythmias.",
    "Oral replacement alone is inadequate with ECG changes.",
    "Furosemide worsens potassium loss.",
    "Dextrose drives potassium into cells, and 40 mmol/hour peripherally is unsafe."
  ],
  key:"Severe hypokalaemia with ECG changes: IV KCl in 0.9% saline, no more than 10 mmol/hour peripherally (never a bolus), with ECG monitoring. Correct magnesium.",
  ref:"Trust IV potassium guidance; BNF potassium chloride; MHRA/NPSA safety alert"
},
{
  topic:"Renal transplant: tacrolimus interaction",
  stem:"A 48-year-old man with a stable kidney transplant takes tacrolimus, mycophenolate and prednisolone. A week after starting clarithromycin for a chest infection, he has a tremor and headache, and his creatinine has risen from 120 to 190 micromol/L. Potassium is 5.7 mmol/L.",
  lead:"What is the most likely cause?",
  options:[
    "Acute rejection",
    "Transplant renal artery thrombosis",
    "BK virus nephropathy",
    "Post-transplant lymphoproliferative disorder",
    "Tacrolimus toxicity due to clarithromycin inhibiting its metabolism"
  ],
  answer:4,
  explain:[
    "Calcineurin inhibitors (tacrolimus, ciclosporin) are metabolised by CYP3A4 and have a narrow therapeutic index. CYP3A4 inhibitors (clarithromycin, erythromycin, azole antifungals, diltiazem, verapamil, grapefruit juice) raise levels and cause toxicity. Inducers (rifampicin, carbamazepine, phenytoin, St John's wort) lower levels and risk rejection.",
    "Tacrolimus toxicity: nephrotoxicity (AKI), tremor, headache, hyperkalaemia, hypomagnesaemia, hypertension, new-onset diabetes after transplantation, and neurotoxicity.",
    "Management: check the tacrolimus trough level, stop or switch the interacting drug (e.g. doxycycline instead of clarithromycin, depending on the infection), and adjust the dose with the transplant team.",
    "Always check interactions before prescribing for transplant patients, and involve the transplant unit.",
    "Rejection is also a differential for rising creatinine, but the timing with a new interacting drug and the tremor point to toxicity."
  ],
  why:[
    "Rejection is possible, but the tremor after starting an interacting drug points to toxicity.",
    "Thrombosis usually occurs early after transplant with abrupt anuria.",
    "BK nephropathy develops gradually, without tremor.",
    "PTLD presents with lymphadenopathy, fever or mass lesions.",
    ""
  ],
  key:"Transplant patient with rising creatinine, tremor and high potassium after a macrolide or azole means tacrolimus toxicity (CYP3A4 inhibition). Check the trough level and avoid interacting drugs.",
  ref:"BNF tacrolimus interactions; UK Kidney Association transplant guidance"
},
{
  topic:"Visible haematuria: referral",
  stem:"A 63-year-old man who smokes has had one painless episode of visible haematuria. There are no urinary symptoms, and urine culture is negative. He has no history of trauma, and renal function is normal.",
  lead:"According to NICE, what is the most appropriate action?",
  options:[
    "Repeat urinalysis in 3 months",
    "Refer using a suspected cancer pathway referral for bladder or kidney cancer",
    "Treat for UTI empirically",
    "Routine urology referral",
    "Reassure, as a single episode isn't significant"
  ],
  answer:1,
  explain:[
    "NICE NG12: refer people using a suspected cancer pathway referral for bladder cancer if they are aged 45 or over with unexplained visible haematuria without UTI, or visible haematuria that persists or recurs after successful UTI treatment.",
    "Also refer if aged 60 or over with unexplained non-visible haematuria and either dysuria or a raised white cell count.",
    "Kidney cancer: refer if aged 45 or over with unexplained visible haematuria without UTI, or that persists or recurs after UTI treatment.",
    "Secondary care: flexible cystoscopy, CT urogram, and urine cytology as indicated.",
    "Smoking is the main risk factor for bladder cancer. Others are occupational exposure (aromatic amines, dyes, rubber), schistosomiasis (squamous cell carcinoma), cyclophosphamide and pelvic radiotherapy."
  ],
  why:[
    "Delay is inappropriate for visible haematuria at 45 or over.",
    "",
    "Urine culture is negative, so there is no UTI.",
    "Routine referral is too slow.",
    "Even a single episode of visible haematuria needs investigation."
  ],
  key:"Unexplained visible haematuria at 45 or over (no UTI): suspected cancer pathway referral for bladder or kidney cancer (cystoscopy and CT urogram).",
  ref:"NICE NG12 Suspected cancer: recognition and referral (urological)"
}
]);
