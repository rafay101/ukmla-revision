addBatch("Pharmacology", [
{
  topic:"Paracetamol overdose: timed single ingestion",
  stem:"A 19-year-old woman took 24 paracetamol 500 mg tablets (12 g) at once, 6 hours ago. She weighs 60 kg. She has mild nausea. Her plasma paracetamol level taken now is above the treatment line on the nomogram. ALT and INR are normal.",
  lead:"What is the most appropriate management?",
  options:[
    "IV acetylcysteine",
    "Activated charcoal only",
    "Repeat paracetamol level in 4 hours before deciding",
    "Oral methionine as first-line",
    "Discharge with psychiatry follow-up"
  ],
  answer:0,
  explain:[
    "For a single acute ingestion with a known time, take a paracetamol level at 4 hours or more after ingestion. If it is on or above the treatment line (100 mg/L at 4 hours in the UK nomogram), give IV acetylcysteine.",
    "Start acetylcysteine without waiting for the level if more than 8 hours have passed since an ingestion of 150 mg/kg or more, if the time of ingestion is uncertain or staggered, or if there is clinical evidence of liver injury.",
    "Activated charcoal can be considered within 1 hour of ingesting more than 150 mg/kg.",
    "Current UK regimens include the SNAP 12-hour regimen used in many hospitals, or the licensed 21-hour regimen. Anaphylactoid reactions (flushing, rash, bronchospasm) are common: stop or slow the infusion and give an antihistamine, then restart.",
    "Check INR, LFTs, U&E, venous gas and glucose at the end of treatment. Refer to the liver unit if there is acidosis, a rising INR or creatinine, or encephalopathy (King's College criteria). Psychiatric assessment before discharge."
  ],
  why:[
    "",
    "Charcoal is only useful within 1 hour and doesn't replace acetylcysteine.",
    "The level is already above the line at 6 hours, so treatment shouldn't be delayed.",
    "Methionine is rarely used in UK practice. Acetylcysteine is standard.",
    "A level above the line needs treatment."
  ],
  key:"Paracetamol level at 4 hours or more on or above the treatment line (100 mg/L at 4 hours): IV acetylcysteine. Treat without waiting if staggered, the time is unknown, or more than 8 hours with 150 mg/kg or more.",
  ref:"TOXBASE paracetamol guidance; MHRA 2012 nomogram advice"
},
{
  topic:"Warfarin: high INR without bleeding",
  stem:"A 74-year-old man on warfarin for AF has a routine INR of 8.2. He has no bleeding and no bruising. Recently he started a course of clarithromycin for a chest infection.",
  lead:"What is the most appropriate management?",
  options:[
    "Continue warfarin and recheck INR in 1 week",
    "IV prothrombin complex concentrate",
    "Fresh frozen plasma",
    "Stop warfarin only, without vitamin K",
    "Withhold warfarin and give oral vitamin K (phytomenadione) 1-5 mg, recheck INR the next day, and restart warfarin when the INR is below 5"
  ],
  answer:4,
  explain:[
    "BNF and BSH guidance on high INR with warfarin. INR 5-8 without bleeding: withhold 1-2 doses and reduce the maintenance dose. INR 5-8 with minor bleeding: stop warfarin and give IV vitamin K 1-3 mg.",
    "INR above 8 without bleeding: stop warfarin and give oral vitamin K 1-5 mg (repeat if still high after 24 hours). Restart when INR is below 5.",
    "INR above 8 with minor bleeding: stop warfarin, give IV vitamin K 1-3 mg, and restart when INR is below 5.",
    "Major bleeding at any INR: stop warfarin, give IV vitamin K 5 mg plus prothrombin complex concentrate (or FFP if PCC is unavailable).",
    "Clarithromycin is a CYP3A4 inhibitor that raises the INR. Others include erythromycin, fluconazole, metronidazole, ciprofloxacin, amiodarone, alcohol binges and cranberry juice. Inducers (rifampicin, carbamazepine, phenytoin) lower the INR."
  ],
  why:[
    "An INR above 8 needs warfarin withheld and vitamin K.",
    "PCC is for major bleeding.",
    "FFP is reserved for major bleeding when PCC is unavailable.",
    "At an INR above 8, oral vitamin K is recommended even without bleeding.",
    ""
  ],
  key:"INR above 8 without bleeding: stop warfarin and give oral vitamin K 1-5 mg. Major bleeding: IV vitamin K 5 mg plus PCC. Watch for interacting enzyme inhibitors.",
  ref:"BNF warfarin (management of high INR); BSH oral anticoagulation guidance"
},
{
  topic:"Warfarin: major bleeding",
  stem:"An 81-year-old woman on warfarin for a mechanical mitral valve falls and develops drowsiness. A CT head shows an acute subdural haematoma. INR is 3.4.",
  lead:"What is the most appropriate immediate reversal?",
  options:[
    "Oral vitamin K 5 mg only",
    "Stop warfarin; give IV vitamin K 5 mg and prothrombin complex concentrate",
    "Protamine sulfate",
    "Idarucizumab",
    "Tranexamic acid alone"
  ],
  answer:1,
  explain:[
    "Major or life-threatening bleeding on warfarin (e.g. intracranial haemorrhage): stop warfarin. Give IV vitamin K (phytomenadione) 5 mg and four-factor prothrombin complex concentrate (PCC) for immediate reversal.",
    "FFP is only used if PCC isn't available (it is slower and has a large volume).",
    "Reversal is needed even with a mechanical valve, because life-threatening bleeding takes priority. Decide when to restart anticoagulation with cardiology and neurosurgery.",
    "Other reversal agents: protamine for heparin (partially for LMWH). Idarucizumab for dabigatran. Andexanet alfa (or PCC) for apixaban or rivaroxaban.",
    "Get neurosurgical input for the subdural."
  ],
  why:[
    "Oral vitamin K is too slow for life-threatening bleeding.",
    "",
    "Protamine reverses heparin, not warfarin.",
    "Idarucizumab reverses dabigatran only.",
    "Tranexamic acid doesn't reverse warfarin."
  ],
  key:"Life-threatening bleeding on warfarin: stop it, and give IV vitamin K 5 mg plus PCC (FFP only if PCC is unavailable). Idarucizumab reverses dabigatran, and protamine reverses heparin.",
  ref:"BNF warfarin; BSH guideline on reversal of anticoagulation"
},
{
  topic:"Lithium toxicity",
  stem:"A 56-year-old woman with bipolar disorder on long-term lithium was started on bendroflumethiazide for hypertension 3 weeks ago. She now has vomiting, diarrhoea, a coarse tremor, slurred speech and an unsteady gait. Her serum lithium is 2.4 mmol/L, and creatinine has risen.",
  lead:"What is the most appropriate management?",
  options:[
    "Continue lithium and add propranolol for the tremor",
    "Reduce lithium by half and recheck in a week",
    "Give activated charcoal",
    "Stop lithium and the thiazide, give IV 0.9% saline, monitor levels and renal function, and discuss haemodialysis with toxicology (TOXBASE) if severe",
    "Start furosemide to increase excretion"
  ],
  answer:3,
  explain:[
    "Lithium has a narrow therapeutic range (usually 0.4-1.0 mmol/L, measured 12 hours after the dose). Toxicity is likely above 1.5 mmol/L.",
    "Features: GI upset, coarse tremor, ataxia, dysarthria, confusion, hyperreflexia, seizures, coma and arrhythmia. Chronic toxicity can occur at lower levels.",
    "Precipitants: dehydration, renal impairment, and drugs that reduce lithium excretion (thiazides, ACE inhibitors, ARBs, NSAIDs).",
    "Management: stop lithium and the interacting drugs, give IV fluids (0.9% saline), and check levels, U&E and ECG. Haemodialysis is used for severe toxicity (neurological features, renal failure). Activated charcoal doesn't bind lithium.",
    "Long-term monitoring: lithium level every 3 months in the first year then 6-monthly, and renal and thyroid function every 6 months. Lithium causes hypothyroidism, nephrogenic diabetes insipidus, hypercalcaemia and weight gain."
  ],
  why:[
    "Continuing lithium at a toxic level is dangerous.",
    "Neurological toxicity needs lithium stopped, not just reduced.",
    "Activated charcoal doesn't adsorb lithium.",
    "",
    "Loop diuretics cause volume depletion and may worsen toxicity."
  ],
  key:"Lithium toxicity (coarse tremor, ataxia, confusion, often after starting a thiazide, ACE inhibitor or NSAID): stop lithium, give IV saline, and consider haemodialysis if severe. Charcoal doesn't work.",
  ref:"BNF lithium; NICE CG185 Bipolar disorder; TOXBASE"
},
{
  topic:"Digoxin toxicity: precipitant",
  stem:"An 83-year-old man with AF and heart failure takes digoxin and furosemide. His furosemide dose was doubled last week. He now has nausea, confusion and yellow-tinged vision. The ECG shows frequent ventricular ectopics and downsloping ST depression.",
  lead:"Which electrolyte abnormality has most likely precipitated this?",
  options:[
    "Hypernatraemia",
    "Hyperkalaemia",
    "Hypokalaemia",
    "Hypocalcaemia",
    "Hypophosphataemia"
  ],
  answer:2,
  explain:[
    "Digoxin toxicity: nausea, vomiting, anorexia, confusion, visual disturbance (yellow-green vision, xanthopsia), and arrhythmias (ectopics, bigeminy, AV block, atrial tachycardia with block, VT).",
    "Precipitants: hypokalaemia (from loop or thiazide diuretics), hypomagnesaemia, hypercalcaemia, hypothyroidism, renal impairment, older age, and interacting drugs (amiodarone, verapamil, diltiazem, clarithromycin).",
    "Hypokalaemia increases digoxin binding to the Na+/K+-ATPase, potentiating toxicity, even at a 'normal' digoxin level.",
    "Management: stop digoxin, correct potassium and magnesium, and monitor the ECG. Give digoxin-specific antibody fragments (DigiFab) for life-threatening arrhythmias, severe hyperkalaemia from acute overdose, or haemodynamic compromise.",
    "Measure digoxin levels at least 6 hours after a dose. The 'reverse tick' ST depression is a digoxin effect, not proof of toxicity."
  ],
  why:[
    "Hypernatraemia doesn't potentiate digoxin.",
    "Hyperkalaemia is seen in acute severe overdose, but hypokalaemia is the classic precipitant of toxicity.",
    "",
    "Hypercalcaemia, not hypocalcaemia, predisposes to toxicity.",
    "Hypophosphataemia isn't a recognised precipitant."
  ],
  key:"Digoxin toxicity (nausea, confusion, yellow vision, arrhythmias) is precipitated by hypokalaemia (diuretics), hypomagnesaemia, hypercalcaemia, renal impairment, amiodarone and verapamil. Use DigiFab if life-threatening.",
  ref:"BNF digoxin; TOXBASE"
},
{
  topic:"Gentamicin monitoring",
  stem:"A 68-year-old man with pyelonephritis and sepsis is started on once-daily IV gentamicin (7 mg/kg, dose by weight). His eGFR is 52 mL/min/1.73m².",
  lead:"How should his gentamicin therapy be monitored?",
  options:[
    "No monitoring is needed with once-daily dosing",
    "Peak levels only, after the fifth dose",
    "Monthly hearing tests only",
    "Liver function tests daily",
    "A blood level taken 6-14 hours after the first dose, interpreted on a nomogram (e.g. Hartford) to set the dosing interval, plus daily renal function"
  ],
  answer:4,
  explain:[
    "Aminoglycosides (gentamicin, amikacin) are concentration-dependent bactericidal antibiotics with a narrow therapeutic index. They are nephrotoxic and ototoxic (vestibular and cochlear damage, which can be irreversible).",
    "Once-daily (extended-interval) dosing: take a level 6-14 hours after the start of the first infusion and plot it on the Hartford nomogram to set the dosing interval (24, 36 or 48 hours). Repeat levels per local policy, and monitor renal function at least daily or every 2-3 days.",
    "Reduce the dose or extend the interval in renal impairment. Avoid other nephrotoxic or ototoxic drugs (loop diuretics, vancomycin, NSAIDs).",
    "Contraindicated in myasthenia gravis (neuromuscular blockade). Use caution in pregnancy (fetal ototoxicity). Use the shortest course (review at 72 hours).",
    "Multiple daily dosing (e.g. in endocarditis) uses pre-dose (trough) and 1-hour post-dose (peak) levels."
  ],
  why:[
    "Once-daily dosing still needs level monitoring.",
    "Single-daily dosing uses a timed level after the first dose, not a peak after the fifth.",
    "Hearing tests don't replace drug level and renal monitoring.",
    "Gentamicin isn't primarily hepatotoxic.",
    ""
  ],
  key:"Once-daily gentamicin: level 6-14 hours after the first dose on the Hartford nomogram, plus regular renal function. Watch for nephrotoxicity and ototoxicity, and avoid in myasthenia.",
  ref:"BNF aminoglycosides; local antimicrobial guidance (Hartford nomogram)"
},
{
  topic:"Opioid toxicity in acute kidney injury",
  stem:"A 79-year-old woman on oral morphine for a hip fracture develops AKI (creatinine 290 micromol/L). She is now very drowsy, with a respiratory rate of 7/min, pinpoint pupils and SpO2 88% on air.",
  lead:"What is the most appropriate immediate drug treatment?",
  options:[
    "Flumazenil",
    "IV atropine",
    "IV naloxone (e.g. 100-200 micrograms titrated, or 400 micrograms), repeated as needed, with an infusion if required, plus a review of the opioid",
    "Doxapram",
    "Oral naltrexone"
  ],
  answer:2,
  explain:[
    "Opioid toxicity: reduced consciousness, respiratory depression and pinpoint pupils. Morphine and its active metabolites (morphine-6-glucuronide) accumulate in renal impairment.",
    "Give oxygen and support the airway. Give IV naloxone in titrated doses (e.g. 100-200 microgram increments to avoid sudden withdrawal and severe pain, or 400 micrograms in respiratory arrest). It can also be given IM or intranasally.",
    "Naloxone has a short half-life (about 60-90 minutes), shorter than many opioids, so toxicity can recur. Monitor and consider a naloxone infusion.",
    "In renal impairment, prefer opioids less dependent on renal excretion at reduced doses (e.g. low-dose oxycodone with caution, or alfentanil or fentanyl in severe CKD with specialist advice).",
    "Find and treat the cause of the AKI."
  ],
  why:[
    "Flumazenil reverses benzodiazepines.",
    "Atropine treats bradycardia, not opioid toxicity.",
    "",
    "Doxapram is a respiratory stimulant that isn't used for opioid reversal.",
    "Oral naltrexone isn't used for acute reversal."
  ],
  key:"Opioid toxicity (pinpoint pupils, low RR): titrated IV naloxone, then monitor for recurrence (short half-life). Morphine accumulates in AKI and CKD.",
  ref:"BNF naloxone; Palliative care guidance on opioids in renal impairment"
},
{
  topic:"Serotonin syndrome",
  stem:"A 42-year-old man on sertraline was prescribed tramadol for back pain 2 days ago. He is now agitated, sweaty and tremulous, with a temperature of 38.9°C and HR 124/min. He has hyperreflexia, inducible ankle clonus and dilated pupils. He has diarrhoea.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Serotonin syndrome",
    "Neuroleptic malignant syndrome",
    "Malignant hyperthermia",
    "Sepsis",
    "Anticholinergic toxicity"
  ],
  answer:0,
  explain:[
    "Serotonin syndrome is caused by excess serotonergic activity, often from combining serotonergic drugs (SSRIs, SNRIs, MAOIs, tramadol, fentanyl, triptans, linezolid, St John's wort, MDMA, lithium). Onset is rapid, within hours.",
    "Triad: altered mental state (agitation, confusion), autonomic instability (hyperthermia, tachycardia, sweating, diarrhoea, mydriasis), and neuromuscular hyperactivity (clonus, especially inducible or ocular clonus, hyperreflexia, tremor), more marked in the lower limbs.",
    "Management: stop the serotonergic drugs, give supportive care (IV fluids, cooling) and benzodiazepines for agitation. Consider cyproheptadine (a 5-HT2A antagonist) for moderate cases. Severe hyperthermia needs ICU and paralysis.",
    "Neuroleptic malignant syndrome develops over days after dopamine antagonists, with 'lead-pipe' rigidity, bradyreflexia and a very high CK.",
    "Anticholinergic toxicity causes dry, hot skin, urinary retention and reduced bowel sounds, without clonus."
  ],
  why:[
    "",
    "NMS develops slowly after antipsychotics, with rigidity rather than clonus.",
    "Malignant hyperthermia follows volatile anaesthetics or suxamethonium.",
    "Sepsis doesn't cause clonus and hyperreflexia after a new serotonergic drug.",
    "Anticholinergic toxicity causes dry skin and absent bowel sounds, not sweating, diarrhoea and clonus."
  ],
  key:"Serotonin syndrome: rapid onset after combining serotonergic drugs (e.g. SSRI plus tramadol), with clonus, hyperreflexia, hyperthermia, sweating and diarrhoea. Stop the drugs, give benzodiazepines, and consider cyproheptadine.",
  ref:"BNF; TOXBASE serotonin toxicity guidance"
},
{
  topic:"Neuroleptic malignant syndrome",
  stem:"A 35-year-old man with schizophrenia was started on haloperidol 5 days ago. He is now confused, with a temperature of 40.1°C, labile BP, sweating, and generalised 'lead-pipe' rigidity with reduced reflexes. CK is 18,000 U/L, and creatinine is rising.",
  lead:"What is the most appropriate management?",
  options:[
    "Increase haloperidol for agitation",
    "Stop haloperidol, give supportive care (IV fluids, cooling) and benzodiazepines; consider dantrolene or bromocriptine in severe cases, with HDU or ICU",
    "Cyproheptadine as the main treatment",
    "Start lithium",
    "Paracetamol and observe on the ward"
  ],
  answer:1,
  explain:[
    "Neuroleptic malignant syndrome (NMS) is a rare, life-threatening reaction to dopamine antagonists (antipsychotics, metoclopramide, prochlorperazine), or to withdrawal of dopaminergic drugs (levodopa) in Parkinson's disease.",
    "Features develop over days: hyperthermia, 'lead-pipe' rigidity, bradyreflexia, altered consciousness, autonomic instability, very high CK, leucocytosis, and AKI from rhabdomyolysis.",
    "Management: stop the causative drug (or restart dopaminergic therapy if withdrawal is the cause), cool, give IV fluids (to protect the kidneys), and give benzodiazepines. In severe cases, dantrolene (a muscle relaxant) and/or bromocriptine (a dopamine agonist), with HDU or ICU care.",
    "After recovery, wait at least 2 weeks before cautiously restarting an antipsychotic, using a low-potency or atypical agent.",
    "Serotonin syndrome is distinguished by rapid onset, clonus and hyperreflexia."
  ],
  why:[
    "More antipsychotic would worsen NMS.",
    "",
    "Cyproheptadine is used for serotonin syndrome.",
    "Lithium may increase the risk of NMS and isn't treatment.",
    "NMS needs active, high-level care."
  ],
  key:"NMS (days after an antipsychotic: lead-pipe rigidity, hyperthermia, bradyreflexia, very high CK): stop the drug, cool, give IV fluids and benzodiazepines, and consider dantrolene or bromocriptine.",
  ref:"BNF antipsychotics; Maudsley Prescribing Guidelines"
},
{
  topic:"Simvastatin and clarithromycin interaction",
  stem:"A 66-year-old man taking simvastatin 40 mg needs a 7-day course of clarithromycin for a lower respiratory tract infection.",
  lead:"What is the most appropriate advice about his statin?",
  options:[
    "Double the simvastatin dose during the course",
    "Stop simvastatin permanently",
    "Switch the antibiotic to rifampicin",
    "Temporarily stop simvastatin during the clarithromycin course",
    "No change is needed"
  ],
  answer:3,
  explain:[
    "Simvastatin (and atorvastatin to a lesser degree) is metabolised by CYP3A4. Strong CYP3A4 inhibitors (clarithromycin, erythromycin, itraconazole, ketoconazole, HIV protease inhibitors) greatly increase statin levels and the risk of myopathy and rhabdomyolysis.",
    "MHRA and BNF: simvastatin is contraindicated with clarithromycin, so withhold it during the course. Pravastatin and rosuvastatin are less affected.",
    "Other important simvastatin interactions (dose limits): amlodipine, diltiazem and verapamil (maximum 20 mg), and amiodarone (maximum 20 mg). Grapefruit juice should be avoided.",
    "Advise patients on statins to report unexplained muscle pain, tenderness or weakness. Check CK if symptomatic, and stop the statin if CK is more than 5 times the upper limit of normal.",
    "Check baseline LFTs before starting a statin, and again at 3 and 12 months."
  ],
  why:[
    "A higher dose would increase myopathy risk.",
    "Only temporary withholding is needed.",
    "Rifampicin is an enzyme inducer and isn't a suitable chest infection antibiotic here.",
    "",
    "The combination is contraindicated."
  ],
  key:"Simvastatin plus clarithromycin or erythromycin (CYP3A4 inhibitors) risks rhabdomyolysis: withhold simvastatin during the course. Limit the dose to 20 mg with amlodipine or amiodarone.",
  ref:"BNF simvastatin interactions; MHRA drug safety update on statins"
},
{
  topic:"Hyperkalaemia with ECG changes",
  stem:"A 72-year-old man with heart failure takes ramipril and spironolactone. He has had diarrhoea for 3 days. His potassium is 7.1 mmol/L, and the ECG shows tall tented T waves and widened QRS complexes.",
  lead:"What is the most appropriate first drug treatment?",
  options:[
    "Oral calcium resonium",
    "IV calcium gluconate 10% (30 mL) or calcium chloride, to stabilise the myocardium",
    "IV furosemide",
    "Nebulised salbutamol alone",
    "IV sodium bicarbonate in all patients"
  ],
  answer:1,
  explain:[
    "Severe hyperkalaemia (6.5 mmol/L or more) or any hyperkalaemia with ECG changes is an emergency. ECG changes include tall tented T waves, flattened P waves, a prolonged PR interval, broad QRS, a sine-wave pattern, and VF or asystole.",
    "Step 1 (UK Kidney Association 2023): protect the heart with IV calcium (30 mL of 10% calcium gluconate, or 10 mL of 10% calcium chloride) over 5-10 minutes. Repeat if ECG changes persist. It doesn't lower potassium.",
    "Step 2: shift potassium into cells with IV insulin and glucose (10 units soluble insulin in 25 g glucose). Monitor glucose for hypoglycaemia. Nebulised salbutamol is an adjunct.",
    "Step 3: remove potassium with a potassium binder (sodium zirconium cyclosilicate or patiromer). Dialysis if refractory or with severe AKI.",
    "Stop contributing drugs (ACE inhibitors, ARBs, spironolactone, trimethoprim, NSAIDs, potassium supplements) and treat the cause (AKI from dehydration here)."
  ],
  why:[
    "Calcium resonium is slow and doesn't protect the heart (newer binders are preferred).",
    "",
    "Furosemide isn't first-line, especially with dehydration.",
    "Salbutamol is an adjunct to insulin and glucose, not the first step.",
    "Bicarbonate isn't routine and is only considered with acidosis."
  ],
  key:"Hyperkalaemia with ECG changes: IV calcium first (cardioprotection), then insulin and glucose (plus salbutamol), then a potassium binder or dialysis. Stop the culprit drugs.",
  ref:"UK Kidney Association: Treatment of acute hyperkalaemia in adults (2023)"
},
{
  topic:"Valproate in women of childbearing potential",
  stem:"A 23-year-old woman with generalised epilepsy is seen in clinic. She isn't pregnant but is sexually active. Her neurologist is considering sodium valproate because two other antiseizure medicines have failed.",
  lead:"According to MHRA requirements, what must be in place if valproate is prescribed?",
  options:[
    "Nothing beyond standard counselling",
    "Folic acid 400 micrograms only",
    "Annual pregnancy test only",
    "Valproate Pregnancy Prevention Programme: highly effective contraception, annual specialist review with a signed risk acknowledgement form, and a second specialist's agreement that no other treatment is suitable",
    "Switch to carbamazepine routinely"
  ],
  answer:3,
  explain:[
    "Valproate is highly teratogenic: about a 10% risk of major congenital malformations (neural tube defects, cardiac defects, cleft palate), and up to 30-40% risk of neurodevelopmental disorders (autism, lower IQ).",
    "MHRA: valproate must not be used in women and girls of childbearing potential unless there is a Pregnancy Prevention Programme in place. This includes highly effective contraception and annual review with a signed Annual Risk Acknowledgement Form.",
    "Since 2024, valproate shouldn't be started in anyone under 55 unless two specialists independently agree there is no other effective or tolerated treatment (men included, because of possible risks via paternal exposure).",
    "Women planning pregnancy need specialist review to switch treatment before conception. Don't stop valproate abruptly.",
    "Other antiseizure medicines in pregnancy: lamotrigine and levetiracetam are preferred. Carbamazepine and topiramate also carry risks. Give folic acid 5 mg preconception."
  ],
  why:[
    "Valproate needs a formal Pregnancy Prevention Programme.",
    "Folic acid doesn't remove the risk, and the dose would be 5 mg anyway.",
    "Annual pregnancy tests alone don't meet the requirements.",
    "",
    "Carbamazepine isn't automatically preferred and also has teratogenic risks."
  ],
  key:"Valproate in women and girls of childbearing potential needs the Pregnancy Prevention Programme (highly effective contraception and an annual signed risk form). New starts under 55 need two specialists' agreement.",
  ref:"MHRA valproate safety measures (2023-2024)"
},
{
  topic:"Withdrawing oral corticosteroids",
  stem:"A 58-year-old man has been taking prednisolone 40 mg daily for 5 weeks for a flare of interstitial lung disease. His symptoms have settled, and he asks if he can stop the tablets today.",
  lead:"What is the most appropriate advice?",
  options:[
    "Stop the prednisolone today",
    "Switch to inhaled steroids and stop the tablets",
    "Double the dose for 1 week, then stop",
    "Stop if his morning cortisol is normal",
    "Withdraw prednisolone gradually, give a Steroid Emergency Card, and teach sick day rules"
  ],
  answer:4,
  explain:[
    "Long-term or high-dose glucocorticoids suppress the hypothalamic-pituitary-adrenal axis. Abrupt withdrawal can cause adrenal crisis.",
    "BNF: withdraw gradually if the person has had more than 40 mg prednisolone (or equivalent) daily for more than 1 week, more than 3 weeks of treatment, repeated evening doses, repeat courses recently, or other risk factors for adrenal suppression.",
    "Reduce the dose stepwise to a physiological level (about 5-7.5 mg prednisolone), then more slowly, with assessment of adrenal function if prolonged therapy.",
    "NICE NG243: give an NHS Steroid Emergency Card to people at risk of adrenal insufficiency, including those on prolonged oral steroids, and teach sick day rules.",
    "Long-term steroid side effects include osteoporosis (bone protection if 3 months or more), hyperglycaemia, hypertension, infections, peptic ulcer (PPI if at risk), mood changes, cataracts and myopathy."
  ],
  why:[
    "Stopping abruptly after 5 weeks of 40 mg risks adrenal crisis.",
    "Inhaled steroids don't replace systemic cortisol.",
    "There is no rationale for doubling the dose.",
    "A single cortisol level isn't the basis for abrupt cessation here.",
    ""
  ],
  key:"Taper prednisolone if more than 40 mg for over 1 week or more than 3 weeks of treatment (among other criteria). Give a Steroid Emergency Card and sick day rules.",
  ref:"BNF corticosteroids (withdrawal); NICE NG243 Adrenal insufficiency"
},
{
  topic:"Theophylline toxicity: enzyme inhibition",
  stem:"A 69-year-old woman with COPD on oral theophylline is prescribed ciprofloxacin for a UTI. Four days later she has vomiting, palpitations, tremor and agitation. ECG shows a sinus tachycardia of 140/min, and potassium is 3.0 mmol/L.",
  lead:"What is the most likely cause?",
  options:[
    "Hypokalaemia from ciprofloxacin",
    "Urosepsis alone",
    "Theophylline toxicity, because ciprofloxacin inhibits theophylline metabolism",
    "Hyperthyroidism",
    "Salbutamol overuse only"
  ],
  answer:2,
  explain:[
    "Theophylline has a narrow therapeutic range (10-20 mg/L) and is metabolised by CYP1A2.",
    "Enzyme inhibitors increase levels: ciprofloxacin, erythromycin, clarithromycin, fluvoxamine, cimetidine, allopurinol and fluconazole. Smoking cessation also raises levels. Inducers (rifampicin, carbamazepine, phenytoin, smoking, alcohol) reduce levels.",
    "Toxicity: nausea, vomiting, tachycardia and arrhythmias, agitation, seizures, hypokalaemia, hyperglycaemia and metabolic acidosis.",
    "Management: stop theophylline, check levels, cardiac monitoring, correct potassium, multiple-dose activated charcoal, treat seizures with benzodiazepines, and consider haemodialysis in severe cases.",
    "Mnemonic for enzyme inhibitors: 'SICKFACES.COM' (e.g. sodium valproate, isoniazid, cimetidine, ketoconazole, fluconazole, alcohol binge, chloramphenicol, erythromycin, sulfonamides, ciprofloxacin, omeprazole, metronidazole)."
  ],
  why:[
    "Ciprofloxacin doesn't directly cause marked hypokalaemia. Theophylline toxicity does.",
    "Sepsis doesn't explain tremor and vomiting starting after the new interacting drug.",
    "",
    "There is no history suggesting hyperthyroidism.",
    "Salbutamol can cause tremor and low potassium, but the drug interaction is the key trigger."
  ],
  key:"Ciprofloxacin, macrolides and fluvoxamine inhibit theophylline metabolism, causing toxicity (vomiting, tachyarrhythmia, seizures, hypokalaemia). Check levels when interacting drugs are added.",
  ref:"BNF theophylline interactions; TOXBASE"
},
{
  topic:"Enzyme inducers and contraception",
  stem:"A 25-year-old woman with focal epilepsy has just started carbamazepine. She uses the combined oral contraceptive pill and doesn't want to become pregnant.",
  lead:"What is the most appropriate contraceptive advice?",
  options:[
    "Switch to a copper IUD, LNG-IUS or DMPA injection, which aren't affected by enzyme inducers",
    "Continue the standard COC with no change",
    "Switch to the progestogen-only pill",
    "Use the etonogestrel implant",
    "Take double-dose levonorgestrel emergency contraception monthly"
  ],
  answer:0,
  explain:[
    "Carbamazepine (like phenytoin, phenobarbital, topiramate at higher doses, rifampicin, St John's wort and some HIV drugs) is an enzyme-inducing drug. It reduces the effectiveness of combined hormonal contraception, progestogen-only pills, the implant and oral emergency contraception.",
    "FSRH: advise contraception unaffected by enzyme inducers: copper IUD, LNG-IUS or progestogen-only injectable (DMPA).",
    "If the person still chooses a COC, an adjusted regimen (higher ethinylestradiol dose and tricycling with a shortened pill-free interval) plus condoms may be considered, but it is less effective.",
    "Enzyme induction persists for up to 28 days after stopping the drug, so additional precautions are needed during that time.",
    "Emergency contraception with enzyme inducers: copper IUD preferred, or double-dose levonorgestrel (3 mg). Ulipristal isn't recommended."
  ],
  why:[
    "",
    "Carbamazepine reduces COC efficacy.",
    "POP efficacy is reduced by enzyme inducers.",
    "Implant efficacy is reduced by enzyme inducers.",
    "This isn't an appropriate ongoing method."
  ],
  key:"Enzyme inducers (carbamazepine, phenytoin, rifampicin, St John's wort) reduce hormonal contraception. Use a copper IUD, LNG-IUS or DMPA, and continue for 28 days after stopping the inducer.",
  ref:"FSRH Clinical Guidance: Drug interactions with hormonal contraception"
},
{
  topic:"ACE inhibitor cough",
  stem:"A 56-year-old woman started ramipril for hypertension 6 weeks ago. Her BP is now well controlled, but she has an irritating dry cough that keeps her awake. Chest examination and chest X-ray are normal. She doesn't smoke.",
  lead:"What is the most appropriate change to her treatment?",
  options:[
    "Add codeine linctus and continue ramipril",
    "Switch to a different ACE inhibitor",
    "Switch to an angiotensin II receptor blocker (e.g. losartan)",
    "Start a salbutamol inhaler",
    "Stop all antihypertensives"
  ],
  answer:2,
  explain:[
    "Dry cough affects about 10-15% of people on ACE inhibitors. It is thought to be caused by accumulation of bradykinin (ACE also breaks down bradykinin). It can start weeks to months after starting and takes weeks to settle after stopping.",
    "Management: switch to an ARB (e.g. losartan, candesartan), which doesn't affect bradykinin, so cough is much less common. Switching to another ACE inhibitor usually doesn't help (a class effect).",
    "Angioedema is a rarer, more serious bradykinin-mediated effect. It is more common in people of Black African or Caribbean family origin. Stop the ACE inhibitor permanently.",
    "Other ACE inhibitor effects: first-dose hypotension, hyperkalaemia, AKI (especially with renal artery stenosis or with NSAIDs and diuretics, the 'triple whammy'), and teratogenicity.",
    "Check U&E before and 1-2 weeks after starting or increasing the dose."
  ],
  why:[
    "Suppressing the cough doesn't address the cause.",
    "Cough is a class effect of ACE inhibitors.",
    "",
    "There is no evidence of bronchospasm.",
    "She still needs BP control."
  ],
  key:"ACE inhibitor cough is caused by bradykinin. Switch to an ARB, because changing ACE inhibitor doesn't help. Angioedema means the drug must be stopped permanently.",
  ref:"BNF ACE inhibitors; NICE NG136 Hypertension in adults"
},
{
  topic:"Amiodarone: pulmonary toxicity",
  stem:"A 74-year-old man has taken amiodarone for 14 months for recurrent AF. He has 2 months of progressive breathlessness and a dry cough, with fine bibasal crackles. Chest X-ray shows bilateral interstitial shadowing, and gas transfer (TLCO) is reduced.",
  lead:"What is the most likely cause?",
  options:[
    "Amiodarone-induced pulmonary toxicity (pneumonitis or fibrosis)",
    "Pulmonary oedema from beta-blocker therapy",
    "Asbestosis",
    "Community-acquired pneumonia",
    "Bronchiectasis"
  ],
  answer:0,
  explain:[
    "Amiodarone pulmonary toxicity (interstitial pneumonitis or fibrosis) is dose- and duration-related. It presents with breathlessness, cough, crackles, interstitial changes and a reduced TLCO.",
    "Management: stop amiodarone (it has a very long half-life, so effects persist), consider corticosteroids, and get respiratory input.",
    "Other amiodarone adverse effects: hypo- and hyperthyroidism (it contains iodine), hepatotoxicity, photosensitivity and slate-grey skin, corneal microdeposits, optic neuropathy, peripheral neuropathy, bradycardia and QT prolongation.",
    "Monitoring: TFTs and LFTs before starting and every 6 months. Baseline chest X-ray. Advise sun protection.",
    "Interactions: amiodarone increases levels of warfarin, digoxin and simvastatin."
  ],
  why:[
    "",
    "Beta-blockers don't cause interstitial lung disease.",
    "There is no history of asbestos exposure.",
    "A 2-month progressive course without fever with interstitial changes isn't typical of pneumonia.",
    "Bronchiectasis causes a chronic productive cough and coarse crackles."
  ],
  key:"Amiodarone causes pulmonary fibrosis, thyroid dysfunction, hepatotoxicity, photosensitivity (grey skin), corneal deposits and neuropathy. Monitor TFTs and LFTs 6-monthly, and stop it if lungs are affected.",
  ref:"BNF amiodarone"
},
{
  topic:"Medicines sick day rules in AKI",
  stem:"A 72-year-old woman with type 2 diabetes and hypertension has had vomiting and diarrhoea for 2 days. She takes metformin, ramipril, furosemide and empagliflozin. Her creatinine has risen from 90 to 210 micromol/L.",
  lead:"Which medicines should be withheld while she is unwell?",
  options:[
    "Only the metformin",
    "None; continue all medicines",
    "Only the ramipril",
    "Metformin, ramipril, furosemide and empagliflozin",
    "Only the furosemide"
  ],
  answer:3,
  explain:[
    "During dehydrating illness (vomiting, diarrhoea, fever) or AKI, temporarily withhold medicines that can worsen kidney function or cause harm when renal function falls. The 'SADMANS' list: Sulfonylureas, ACE inhibitors, Diuretics, Metformin, ARBs, NSAIDs, SGLT-2 inhibitors.",
    "Metformin can accumulate and cause lactic acidosis in AKI. SGLT-2 inhibitors risk euglycaemic DKA and volume depletion. ACE inhibitors, ARBs and diuretics reduce renal perfusion. NSAIDs reduce afferent arteriolar flow.",
    "Restart once she is eating and drinking normally for 24-48 hours, with renal function checked.",
    "NICE NG148 (AKI): look for and stop nephrotoxic drugs, assess volume status, and treat the cause.",
    "Monitor glucose when glucose-lowering drugs are paused."
  ],
  why:[
    "Other drugs on her list also need withholding.",
    "Continuing them risks worsening AKI, lactic acidosis or DKA.",
    "Other drugs also need withholding.",
    "",
    "Other drugs also need withholding."
  ],
  key:"Sick day rules (SADMANS): pause sulfonylureas, ACE inhibitors, diuretics, metformin, ARBs, NSAIDs and SGLT-2 inhibitors during dehydrating illness or AKI. Restart once recovered.",
  ref:"NICE NG148 Acute kidney injury; Think Kidneys medicines sick day guidance"
},
{
  topic:"Clozapine: agranulocytosis",
  stem:"A 31-year-old man with treatment-resistant schizophrenia started clozapine 6 weeks ago. He now has a sore throat, mouth ulcers and a temperature of 38.3°C.",
  lead:"What is the most appropriate immediate action?",
  options:[
    "Prescribe phenoxymethylpenicillin and continue clozapine",
    "Double the clozapine dose",
    "Switch to haloperidol",
    "Reassure, as this is a viral sore throat",
    "Urgent full blood count (neutrophil count), and contact the clozapine monitoring service; withhold clozapine and treat neutropenic sepsis if the neutrophils are low"
  ],
  answer:4,
  explain:[
    "Clozapine is used for treatment-resistant schizophrenia (after 2 other antipsychotics, at least one atypical). It can cause neutropenia and agranulocytosis (about 0.8%), most often in the first 18 weeks.",
    "Mandatory FBC monitoring through a registered service: weekly for the first 18 weeks, then fortnightly up to 1 year, then monthly.",
    "Any signs of infection (sore throat, fever) need an urgent FBC. If neutrophils are low ('red' result), stop clozapine and treat as neutropenic sepsis.",
    "Other serious adverse effects: myocarditis and cardiomyopathy (especially in the first 2 months: tachycardia, chest pain, fever, raised troponin and CRP), severe constipation and ileus (can be fatal), seizures (dose-related), hypersalivation, weight gain and metabolic syndrome.",
    "Smoking induces CYP1A2. Stopping smoking can raise clozapine levels markedly, so monitor levels."
  ],
  why:[
    "Continuing clozapine with possible agranulocytosis could be fatal.",
    "A higher dose won't help, and the blood count must be checked first.",
    "Switching drugs before assessing the neutrophils misses an emergency.",
    "A sore throat on clozapine must be investigated urgently.",
    ""
  ],
  key:"Sore throat or fever on clozapine means an urgent FBC (risk of agranulocytosis). Also watch for myocarditis, severe constipation and seizures. Stopping smoking raises clozapine levels.",
  ref:"BNF clozapine; Maudsley Prescribing Guidelines"
},
{
  topic:"Tricyclic antidepressant overdose",
  stem:"A 34-year-old woman is brought in 2 hours after taking a large amount of amitriptyline. She is drowsy, with dilated pupils, dry flushed skin and a GCS of 11. HR is 128/min and BP 92/58 mmHg. ECG shows a QRS duration of 140 ms. Venous pH is 7.30.",
  lead:"What is the most appropriate specific treatment?",
  options:[
    "Flumazenil",
    "IV sodium bicarbonate",
    "Physostigmine",
    "IV amiodarone",
    "Naloxone"
  ],
  answer:1,
  explain:[
    "Tricyclic antidepressant (TCA) overdose causes anticholinergic effects (dilated pupils, dry skin, urinary retention, tachycardia), reduced consciousness, seizures, hypotension, and cardiotoxicity through sodium channel blockade (QRS widening, arrhythmias).",
    "A QRS over 100 ms predicts seizures, and over 160 ms predicts ventricular arrhythmias.",
    "Management: ABC, ECG monitoring, and activated charcoal within 1 hour if the airway is protected. Give IV sodium bicarbonate (e.g. 50-100 mL of 8.4%) for QRS prolongation, arrhythmias, hypotension or acidosis. Alkalinisation and the sodium load reduce cardiotoxicity.",
    "Treat seizures with benzodiazepines. Avoid class Ia/Ic antiarrhythmics and flumazenil. Intralipid can be considered in life-threatening toxicity, with toxicology advice (TOXBASE).",
    "Correct hypoxia and acidosis, because acidosis increases free drug."
  ],
  why:[
    "Flumazenil can precipitate seizures in TCA overdose and is contraindicated.",
    "",
    "Physostigmine is dangerous in TCA overdose (it can cause asystole).",
    "Amiodarone and other antiarrhythmics are avoided. Bicarbonate is first-line for arrhythmias.",
    "Naloxone reverses opioids, not TCAs."
  ],
  key:"TCA overdose (anticholinergic features, seizures, QRS over 100 ms): IV sodium bicarbonate. Avoid flumazenil and class I antiarrhythmics.",
  ref:"TOXBASE tricyclic antidepressant guidance"
},
{
  topic:"Anticholinergic burden in older people",
  stem:"An 84-year-old woman has 3 weeks of increasing confusion, constipation and urinary retention. Her medicines were recently changed: oxybutynin for urge incontinence and amitriptyline for neuropathic pain were added to her existing chlorphenamine. Infection screen and bloods are normal.",
  lead:"What is the most likely cause of her confusion?",
  options:[
    "Alzheimer's disease",
    "Urinary tract infection",
    "Hyponatraemia",
    "Cumulative anticholinergic burden from her medicines",
    "Stroke"
  ],
  answer:3,
  explain:[
    "Anticholinergic burden is the cumulative effect of multiple drugs with antimuscarinic activity. Older people are especially vulnerable to confusion or delirium, falls, constipation, urinary retention, dry mouth, blurred vision and tachycardia. A high burden is linked to cognitive decline and increased mortality.",
    "Common culprits: oxybutynin, tolterodine, tricyclic antidepressants (amitriptyline), first-generation antihistamines (chlorphenamine, promethazine), hyoscine, paroxetine, some antipsychotics and some antiemetics.",
    "Use a tool such as the Anticholinergic Burden scale (ACB) during medication review. Deprescribe or switch to lower-burden alternatives (e.g. mirabegron for overactive bladder, or a non-sedating antihistamine).",
    "NICE NG123: don't offer immediate-release oxybutynin to older women at higher risk of sudden deterioration in physical or mental health.",
    "Use STOPP/START criteria and structured medication reviews in older people with polypharmacy."
  ],
  why:[
    "Subacute confusion after new medicines suggests a reversible drug cause, not dementia.",
    "The infection screen is normal.",
    "Bloods are normal.",
    "",
    "There are no focal neurological signs."
  ],
  key:"Confusion, constipation and urinary retention after oxybutynin, amitriptyline or chlorphenamine in an older person means anticholinergic burden. Deprescribe, and use mirabegron instead of oxybutynin.",
  ref:"NICE NG123 (oxybutynin); STOPP/START criteria; ACB scale"
},
{
  topic:"Beta-blocker overdose",
  stem:"A 47-year-old man took 40 tablets of propranolol 80 mg an hour ago. He is drowsy, with HR 38/min and BP 70/40 mmHg. Glucose is 3.6 mmol/L. ECG shows sinus bradycardia with a long PR interval.",
  lead:"After IV atropine, what is the most appropriate specific treatment?",
  options:[
    "IV adenosine",
    "IV glucagon (and/or high-dose insulin euglycaemic therapy), with cardiac pacing if needed, on toxicology (TOXBASE) advice",
    "IV verapamil",
    "Flumazenil",
    "IV digoxin-specific antibody fragments"
  ],
  answer:1,
  explain:[
    "Beta-blocker overdose causes bradycardia, hypotension, heart block, cardiogenic shock, hypoglycaemia (especially in children), and with propranolol (lipophilic, membrane-stabilising), seizures and QRS widening.",
    "Management: ABC and activated charcoal if within 1 hour with a protected airway. IV atropine for bradycardia. IV glucagon (acts via adenylate cyclase, bypassing beta-receptors) and/or high-dose insulin euglycaemic therapy for refractory hypotension, with inotropes or vasopressors.",
    "Cardiac pacing and lipid emulsion (in refractory cases) may be considered. ECMO in specialist centres.",
    "Treat QRS widening with sodium bicarbonate. Treat seizures with benzodiazepines.",
    "Calcium-channel blocker overdose is managed similarly, with IV calcium and high-dose insulin therapy."
  ],
  why:[
    "Adenosine would worsen the bradycardia and heart block.",
    "",
    "Verapamil would worsen bradycardia and hypotension.",
    "Flumazenil reverses benzodiazepines.",
    "DigiFab is for digoxin toxicity."
  ],
  key:"Beta-blocker overdose (bradycardia, hypotension, hypoglycaemia): atropine, then IV glucagon and/or high-dose insulin euglycaemic therapy, inotropes and pacing. Get TOXBASE advice.",
  ref:"TOXBASE beta-blocker guidance"
},
{
  topic:"Benzodiazepine overdose",
  stem:"A 52-year-old man is found drowsy after taking an unknown number of his diazepam tablets. He is rousable to voice (GCS 13) with a respiratory rate of 14/min, SpO2 97% on air and normal BP. He has a history of alcohol dependence and has had withdrawal seizures before.",
  lead:"What is the most appropriate management?",
  options:[
    "Routine IV flumazenil to reverse the benzodiazepine",
    "Naloxone",
    "Supportive care with observation (airway, breathing and conscious level), toxicology advice, and psychiatric assessment when recovered",
    "Activated charcoal 4 hours after ingestion",
    "Gastric lavage"
  ],
  answer:2,
  explain:[
    "Benzodiazepine overdose alone usually causes drowsiness, ataxia and slurred speech, and rarely significant respiratory depression unless combined with alcohol, opioids or other sedatives.",
    "Management is mainly supportive: maintain the airway, monitor respiration, oxygen saturations and GCS, and check for co-ingestants (paracetamol and salicylate levels, ECG).",
    "Flumazenil (a benzodiazepine antagonist) isn't routinely recommended. It can precipitate seizures, especially in benzodiazepine-dependent patients, those with epilepsy, or those who co-ingested TCAs. It is only used in specific situations, such as iatrogenic over-sedation in benzodiazepine-naive patients.",
    "Activated charcoal is only useful within 1 hour of a potentially toxic ingestion. Gastric lavage isn't routinely recommended.",
    "Assess suicide risk once recovered, and screen for alcohol withdrawal."
  ],
  why:[
    "Flumazenil risks seizures, especially with dependence or a seizure history.",
    "Naloxone is for opioid toxicity.",
    "",
    "Charcoal is ineffective at 4 hours.",
    "Gastric lavage isn't recommended and carries aspiration risk."
  ],
  key:"Benzodiazepine overdose: supportive care. Avoid routine flumazenil (it causes seizures in dependent patients, epilepsy or with TCA co-ingestion). Check paracetamol and salicylate levels.",
  ref:"TOXBASE benzodiazepine guidance; BNF flumazenil"
},
{
  topic:"Salicylate overdose",
  stem:"A 28-year-old woman took a large number of aspirin tablets 6 hours ago. She has tinnitus, vomiting, sweating and rapid deep breathing, and is becoming confused. Arterial gas: pH 7.29, PaCO2 2.9 kPa and bicarbonate 10 mmol/L. Salicylate level is 820 mg/L, and renal function is normal.",
  lead:"What is the most appropriate management?",
  options:[
    "Haemodialysis",
    "Oral sodium bicarbonate tablets only",
    "IV acetylcysteine",
    "Flumazenil",
    "Discharge after a normal ECG"
  ],
  answer:0,
  explain:[
    "Salicylate poisoning initially causes respiratory alkalosis (direct stimulation of the respiratory centre), followed by a high anion gap metabolic acidosis. It is often mixed, as here.",
    "Features: tinnitus, deafness, vomiting, sweating, hyperventilation, hyperthermia, hypo- or hyperglycaemia, hypokalaemia, non-cardiogenic pulmonary oedema, confusion and seizures.",
    "Management: activated charcoal (within 1 hour, and possibly longer for large ingestions), correct dehydration and potassium, and urinary alkalinisation with IV sodium bicarbonate (1.26% or 8.4%) for moderate toxicity (e.g. 500-700 mg/L in adults), aiming for urine pH 7.5-8.5.",
    "Haemodialysis is indicated for a salicylate level above 700 mg/L, or severe metabolic acidosis, renal failure, pulmonary oedema, seizures, CNS features or failure to respond to bicarbonate. Here, a level of 820 mg/L with confusion meets these criteria, so arrange haemodialysis urgently with toxicology and renal input, giving IV bicarbonate meanwhile.",
    "Repeat salicylate levels every 2-3 hours, because absorption can be delayed with enteric-coated or large ingestions."
  ],
  why:[
    "",
    "Oral bicarbonate isn't the treatment. With a level above 700 mg/L and CNS features, dialysis is needed.",
    "Acetylcysteine treats paracetamol poisoning.",
    "Flumazenil is for benzodiazepines.",
    "This is serious poisoning."
  ],
  key:"Salicylate poisoning: mixed respiratory alkalosis and metabolic acidosis, with tinnitus. IV bicarbonate alkalinisation for moderate toxicity. Haemodialysis if above 700 mg/L, severe acidosis, CNS features or renal failure.",
  ref:"TOXBASE salicylate guidance"
},
{
  topic:"SSRI-induced hyponatraemia",
  stem:"An 81-year-old woman started citalopram 20 mg for depression 3 weeks ago. She now has confusion, nausea and unsteadiness. Sodium is 122 mmol/L, serum osmolality is low, urine osmolality is 480 mOsm/kg, and urine sodium is 52 mmol/L. She is clinically euvolaemic. TFTs and cortisol are normal.",
  lead:"What is the most likely cause and the most appropriate management?",
  options:[
    "Primary polydipsia; restrict fluids only",
    "Hypovolaemic hyponatraemia; give IV 0.9% saline rapidly",
    "Addison's disease; give hydrocortisone",
    "Pseudohyponatraemia; no action",
    "SIADH caused by citalopram; stop citalopram, restrict fluids, and correct sodium slowly (no more than 10 mmol/L in 24 hours)"
  ],
  answer:4,
  explain:[
    "SSRIs (citalopram, sertraline, fluoxetine) commonly cause hyponatraemia through SIADH, especially in older people, typically within the first weeks of treatment. Other culprits: thiazides, carbamazepine, PPIs, antipsychotics, opioids, MDMA and cyclophosphamide.",
    "SIADH: hypo-osmolar hyponatraemia, inappropriately concentrated urine (above 100 mOsm/kg), urine sodium above 30 mmol/L, euvolaemia, and normal thyroid and adrenal function.",
    "Management: stop the causative drug and restrict fluids. Correct chronic hyponatraemia slowly (no more than 10 mmol/L in 24 hours) to avoid osmotic demyelination syndrome. Severe symptomatic hyponatraemia (seizures, reduced GCS) needs hypertonic saline in HDU.",
    "Check sodium in older people before and 2-4 weeks after starting an SSRI, especially with other risk factors.",
    "Citalopram also causes dose-dependent QT prolongation (MHRA maximum 20 mg in people over 65)."
  ],
  why:[
    "Primary polydipsia gives a dilute urine (osmolality below 100).",
    "She is euvolaemic with high urine sodium, and rapid saline risks overcorrection.",
    "Cortisol is normal.",
    "Serum osmolality is low, so this is true hyponatraemia.",
    ""
  ],
  key:"SSRIs (especially in older people) cause SIADH hyponatraemia: stop the drug, restrict fluids, and correct by no more than 10 mmol/L in 24 hours. Citalopram maximum dose is 20 mg over 65 (QT).",
  ref:"BNF SSRIs; MHRA citalopram QT advice; Society for Endocrinology hyponatraemia guidance"
}
]);
