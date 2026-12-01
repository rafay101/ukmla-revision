addBatch("Pharmacology", [
{
  topic:"Calculating an infusion rate in mL/h: labetalol",
  stem:"A 31-year-old woman at 35 weeks' gestation has pre-eclampsia with BP 168/112 mmHg despite oral labetalol. The obstetric team prescribes an IV labetalol infusion at 20 mg/hour. Pharmacy supplies labetalol injection 5 mg/mL (100 mg in 20 mL), to be given undiluted via a syringe pump.",
  lead:"At what rate should the syringe pump be set?",
  options:[
    "0.25 mL/hour",
    "1 mL/hour",
    "2 mL/hour",
    "4 mL/hour",
    "20 mL/hour"
  ],
  answer:3,
  explain:[
    "Rate (mL/hour) = dose per hour ÷ concentration. Here 20 mg/hour ÷ 5 mg/mL = 4 mL/hour. Always check that the units match (mg with mg, micrograms with micrograms) before dividing.",
    "A quick sense check helps: 5 mg is in every 1 mL, so 20 mg is in 4 mL. If the dose is weight-based (e.g. micrograms/kg/minute), first multiply by weight, then convert minutes to hours (× 60), then divide by the concentration.",
    "NICE NG133: in severe hypertension in pregnancy (160/110 mmHg or more), treat in hospital with labetalol, nifedipine or hydralazine, aiming for a BP of 135/85 mmHg or less. IV labetalol is commonly started at 20 mg/hour and doubled every 30 minutes as needed, up to 160 mg/hour, per local protocol.",
    "Monitor BP every 15-30 minutes until stable, and watch for maternal bradycardia and fetal heart rate changes. Labetalol should be avoided in women with asthma.",
    "Infusion errors are a common source of harm: write the drug, dose, diluent, final concentration and rate on the chart, and have the pump settings checked by a second person."
  ],
  why:[
    "This divides the concentration by the dose (5 ÷ 20) instead of the dose by the concentration.",
    "This would deliver only 5 mg/hour.",
    "This would deliver 10 mg/hour, half the prescribed dose.",
    "",
    "This treats the dose in mg as if it were a volume in mL, giving 100 mg/hour."
  ],
  key:"Infusion rate (mL/hour) = dose per hour ÷ concentration (per mL). 20 mg/hour of a 5 mg/mL solution runs at 4 mL/hour.",
  ref:"BNF labetalol; NICE NG133 Hypertension in pregnancy"
},
{
  topic:"Ratio strengths: adrenaline 1 in 1000",
  stem:"A 46-year-old man develops widespread urticaria, lip swelling, wheeze and BP 82/50 mmHg within minutes of IV co-amoxiclav on the ward. The nurse hands you ampoules labelled 'Adrenaline 1 in 1000 (1 mg/mL)'. You plan to give the adult intramuscular dose.",
  lead:"What volume should you draw up?",
  options:[
    "0.05 mL",
    "0.5 mL",
    "1 mL",
    "5 mL",
    "10 mL"
  ],
  answer:1,
  explain:[
    "Ratio strength means grams in millilitres: 1 in 1000 is 1 g in 1000 mL, which is 1 mg/mL. 1 in 10,000 is 1 g in 10,000 mL, which is 0.1 mg/mL (100 micrograms/mL).",
    "Resuscitation Council UK (2021): IM adrenaline for anaphylaxis is 500 micrograms (0.5 mL of 1 in 1000) in adults and children over 12, 300 micrograms (0.3 mL) for ages 6-12, and 150 micrograms (0.15 mL) under 6. Give it into the anterolateral thigh.",
    "Repeat the IM dose after 5 minutes if there's no improvement. If there's no response after two IM doses, start an IV adrenaline infusion with expert (critical care) help. Give IV fluid boluses for shock and high-flow oxygen.",
    "IV bolus adrenaline in anaphylaxis is only for specialists, because of the risk of arrhythmias. In cardiac arrest the dose is 1 mg IV, which is 10 mL of 1 in 10,000 or 1 mL of 1 in 1000.",
    "Percentage strengths follow the same logic: 1% means 1 g in 100 mL, which is 10 mg/mL (so 1% lidocaine is 10 mg/mL)."
  ],
  why:[
    "0.05 mL of 1 in 1000 is only 50 micrograms, a tenth of the dose.",
    "",
    "1 mL of 1 in 1000 is 1 mg, double the IM anaphylaxis dose (it's the cardiac arrest dose, given IV).",
    "5 mL of 1 in 1000 is 5 mg, a dangerous overdose.",
    "10 mL is the volume of 1 in 10,000 adrenaline used IV in cardiac arrest, not an IM dose."
  ],
  key:"1 in 1000 adrenaline is 1 mg/mL. The adult IM anaphylaxis dose is 500 micrograms, which is 0.5 mL of 1 in 1000 into the thigh, repeated after 5 minutes if needed.",
  ref:"Resuscitation Council UK Emergency treatment of anaphylaxis (2021)"
},
{
  topic:"Converting mg to mL: oral morphine solution",
  stem:"A 70-year-old man with metastatic lung cancer has just started modified-release morphine 15 mg twice daily. He needs an as-required dose of immediate-release oral morphine for breakthrough pain. The ward stocks oral morphine sulfate solution 10 mg/5 mL.",
  lead:"What volume of solution contains the correct breakthrough dose?",
  options:[
    "2.5 mL",
    "1 mL",
    "5 mL",
    "10 mL",
    "15 mL"
  ],
  answer:0,
  explain:[
    "Breakthrough dose = one-sixth of the total 24-hour dose. His total is 15 mg × 2 = 30 mg/day, so the breakthrough dose is 5 mg.",
    "Volume = dose ÷ concentration. The solution is 10 mg in 5 mL, which is 2 mg/mL, so 5 mg ÷ 2 mg/mL = 2.5 mL.",
    "Prescribe the dose in mg (not just mL), with the strength of the solution, the frequency (e.g. every 2-4 hours as needed) and a maximum in 24 hours. Morphine 10 mg/5 mL is a Schedule 5 preparation, but stronger concentrates (20 mg/mL) are Schedule 2 and are a common cause of tenfold errors.",
    "Review breakthrough use daily: if 2 or more doses a day are needed regularly, increase the background modified-release dose (adding up the breakthrough doses used), and recalculate the breakthrough dose.",
    "With any strong opioid, co-prescribe a laxative and an as-required antiemetic, and warn about drowsiness and driving."
  ],
  why:[
    "",
    "1 mL is only 2 mg of morphine.",
    "5 mL is 10 mg, which is one-third of his daily dose, too much for breakthrough.",
    "10 mL is 20 mg, two-thirds of his daily dose.",
    "15 mL is 30 mg, his whole daily dose. This confuses mg with mL."
  ],
  key:"Breakthrough = one-sixth of the 24-hour dose (30 mg/day gives 5 mg). With 10 mg/5 mL solution (2 mg/mL), 5 mg is 2.5 mL.",
  ref:"BNF Prescribing in palliative care; NICE CG140 Palliative care for adults: strong opioids"
},
{
  topic:"IV paracetamol dose in a low-weight adult",
  stem:"An 82-year-old woman who weighs 40 kg is nil by mouth after a laparotomy for small bowel obstruction. Her eGFR is 72 mL/min/1.73 m2 and liver function is normal. She drinks no alcohol. The surgical team wants to prescribe regular IV paracetamol.",
  lead:"What is the most appropriate dose?",
  options:[
    "1 g every 6 hours",
    "1 g every 4 hours",
    "600 mg every 6 hours",
    "400 mg every 6 hours",
    "1.5 g every 8 hours"
  ],
  answer:2,
  explain:[
    "IV paracetamol in adults over 50 kg is 1 g every 4-6 hours, up to 4 g a day. In adults weighing 50 kg or less, the dose is weight-based: 15 mg/kg every 4-6 hours, up to a maximum of 60 mg/kg a day.",
    "For 40 kg: 15 mg/kg × 40 = 600 mg per dose, and the daily maximum is 60 × 40 = 2.4 g, so 600 mg every 6 hours is right.",
    "MHRA warnings followed deaths from tenfold IV paracetamol overdoses (often mg confused with mL in children) and from 1 g doses given to low-weight adults. Weigh patients rather than estimating, and prescribe in mg.",
    "Also reduce the dose (or lengthen the interval) with other risk factors for hepatotoxicity: chronic alcohol use, malnutrition or low glutathione stores, dehydration and hepatic impairment. In severe renal impairment (CrCl 30 mL/min or less), dose at least 6 hours apart.",
    "Count all routes: oral, rectal and IV paracetamol, and combination products such as co-codamol, all add to the daily total."
  ],
  why:[
    "4 g a day is 100 mg/kg in a 40 kg woman, above the 60 mg/kg maximum.",
    "1 g every 4 hours could reach 6 g a day, a dangerous overdose.",
    "",
    "This is 10 mg/kg, lower than needed for effective analgesia.",
    "1.5 g is above the maximum single dose for any adult."
  ],
  key:"Adults 50 kg or less: IV paracetamol 15 mg/kg per dose (max 60 mg/kg/day). A 40 kg woman gets 600 mg every 6 hours, not 1 g.",
  ref:"BNF paracetamol; MHRA Drug Safety Update on intravenous paracetamol"
},
{
  topic:"Fentanyl patch: calculating the breakthrough dose",
  stem:"A 68-year-old woman with metastatic pancreatic cancer and stable pain control uses a transdermal fentanyl patch, 25 micrograms/hour, changed every 72 hours. She has CKD with an eGFR of 48 mL/min/1.73 m2. She now has episodes of breakthrough pain a few times a week.",
  lead:"What is the most appropriate as-required dose of immediate-release oral morphine?",
  options:[
    "2.5 mg",
    "5 mg",
    "20 mg",
    "30 mg",
    "10 mg"
  ],
  answer:4,
  explain:[
    "Transdermal fentanyl is roughly 100 times as potent as oral morphine. The BNF gives approximate equivalents: 12 micrograms/hour is about 30 mg oral morphine a day, 25 micrograms/hour about 60 mg, 50 micrograms/hour about 120 mg and 100 micrograms/hour about 240 mg.",
    "Breakthrough is one-sixth of the 24-hour oral morphine equivalent: 60 mg ÷ 6 = 10 mg of immediate-release oral morphine, as needed. In significant renal impairment, an alternative such as oxycodone or a fentanyl product may be preferred, with specialist palliative care advice.",
    "Fentanyl patches are useful when oral opioids aren't possible, the patient has stable pain, or there's renal impairment, but they aren't suitable for unstable pain or opioid-naive patients. They take 12-24 hours to reach effect after starting and fentanyl persists for 24 hours or more after removal.",
    "Heat (fever, hot water bottles, electric blankets, saunas) increases absorption and can cause toxicity, and patients must fold used patches sticky side in and dispose of them safely (MHRA warnings about accidental exposure in children).",
    "All opioid conversions are approximate: when switching between opioids, reduce the calculated dose of the new drug and monitor closely."
  ],
  why:[
    "2.5 mg is one-twenty-fourth of 60 mg, too low to be effective.",
    "5 mg would be the breakthrough dose for 30 mg/day (a 12 micrograms/hour patch).",
    "20 mg is one-third of the daily equivalent, too high for breakthrough.",
    "30 mg is half of the daily equivalent, risking toxicity.",
    ""
  ],
  key:"Fentanyl 25 micrograms/hour is about 60 mg oral morphine a day, so the breakthrough dose is about 10 mg oral morphine (one-sixth).",
  ref:"BNF Prescribing in palliative care (opioid equivalences); NICE CG140"
},
{
  topic:"Oral morphine to subcutaneous diamorphine",
  stem:"A 79-year-old man with metastatic bladder cancer takes modified-release morphine 45 mg twice daily with good pain control. He is now in the last days of life, unable to swallow, and the team plans a 24-hour subcutaneous syringe pump. The hospital uses diamorphine for syringe pumps.",
  lead:"What is the equivalent 24-hour dose of subcutaneous diamorphine?",
  options:[
    "30 mg",
    "45 mg",
    "90 mg",
    "180 mg",
    "60 mg"
  ],
  answer:0,
  explain:[
    "Total daily oral morphine is 45 mg × 2 = 90 mg. Oral morphine to subcutaneous diamorphine: divide by 3. So 90 ÷ 3 = 30 mg diamorphine over 24 hours.",
    "Other conversions to know: oral morphine to SC morphine, divide by 2 (90 mg becomes 45 mg); oral oxycodone to SC oxycodone, divide by 2 (some local guides use 1.5). Oral morphine to oral oxycodone, divide by 1.5 to 2.",
    "Start the syringe pump when the next modified-release dose would have been due. The SC breakthrough dose is one-sixth of the 24-hour SC dose (here 5 mg diamorphine SC as needed).",
    "Diamorphine is more soluble than morphine, so large doses fit in small volumes. If it isn't available, use SC morphine instead.",
    "Anticipatory medicines at the end of life cover pain (opioid), nausea (e.g. levomepromazine or haloperidol), agitation (midazolam) and respiratory secretions (e.g. glycopyrronium or hyoscine butylbromide)."
  ],
  why:[
    "",
    "45 mg is the SC morphine equivalent (divide by 2), not diamorphine.",
    "90 mg is the oral morphine dose, without any conversion.",
    "180 mg doubles the oral dose, a large overdose.",
    "60 mg uses a 1.5:1 ratio, which isn't the conversion for diamorphine."
  ],
  key:"Oral morphine to SC diamorphine: divide the 24-hour dose by 3. Oral morphine to SC morphine: divide by 2.",
  ref:"BNF Prescribing in palliative care; NICE NG31 Care of dying adults in the last days of life"
},
{
  topic:"Antiemetic choice in Parkinson's disease",
  stem:"A 74-year-old man with Parkinson's disease on co-careldopa has had nausea and occasional vomiting for 3 days after starting a new antibiotic for a chest infection. He is still taking his tablets, and his ECG shows a normal QTc. He asks for something to stop the nausea.",
  lead:"Which antiemetic is most appropriate?",
  options:[
    "Metoclopramide",
    "Prochlorperazine",
    "Haloperidol",
    "Levomepromazine",
    "Domperidone"
  ],
  answer:4,
  explain:[
    "Dopamine antagonists that cross the blood-brain barrier (metoclopramide, phenothiazines such as prochlorperazine and levomepromazine, and haloperidol) block central D2 receptors and can make Parkinson's disease much worse.",
    "Domperidone is a peripheral D2 antagonist that barely crosses the blood-brain barrier, so it's the preferred antiemetic in Parkinson's disease. It's also used to prevent nausea from apomorphine. Ondansetron or cyclizine are alternatives (avoid combining ondansetron with apomorphine).",
    "MHRA (2014): domperidone carries a small risk of serious ventricular arrhythmias and sudden cardiac death. Use the lowest dose for the shortest time: usually 10 mg up to 3 times a day, for no more than 1 week. Avoid it with QT-prolonging drugs or strong CYP3A4 inhibitors, in cardiac conduction disorders, and in severe hepatic impairment.",
    "Make sure Parkinson's medicines are never missed or delayed, as this risks severe rigidity, dysphagia and a neuroleptic malignant-like syndrome.",
    "Check whether the antibiotic is the cause (e.g. macrolides cause nausea and also interact with domperidone through CYP3A4 and QT prolongation)."
  ],
  why:[
    "Metoclopramide crosses the blood-brain barrier and worsens Parkinson's disease.",
    "Prochlorperazine is a central dopamine antagonist that worsens parkinsonism.",
    "Haloperidol is a potent central D2 antagonist and should be avoided in Parkinson's disease.",
    "Levomepromazine is a phenothiazine that can worsen parkinsonism.",
    ""
  ],
  key:"In Parkinson's disease, avoid metoclopramide, phenothiazines and haloperidol. Domperidone (peripheral, max 10 mg three times daily for up to 1 week, check QT) is the usual choice.",
  ref:"NICE NG71 Parkinson's disease in adults; MHRA Drug Safety Update on domperidone (2014)"
},
{
  topic:"Tramadol: provoking seizures in epilepsy",
  stem:"A 46-year-old man with epilepsy, seizure-free for 3 years on lamotrigine 150 mg twice daily, is brought in after a witnessed generalised tonic-clonic seizure. Eight days ago his GP started naproxen 500 mg twice daily and omeprazole 20 mg daily for sciatica, and replaced co-codamol, which wasn't helping, with tramadol 100 mg four times daily. He says he has taken all his tablets as prescribed, and he hasn't drunk alcohol or lost sleep. Glucose, sodium and calcium are normal.",
  lead:"What is the most likely cause of the seizure?",
  options:[
    "Naproxen reducing lamotrigine levels",
    "Omeprazole reducing lamotrigine absorption",
    "Tramadol lowering the seizure threshold",
    "Withdrawal from codeine",
    "Hyponatraemia from naproxen"
  ],
  answer:2,
  explain:[
    "Tramadol lowers the seizure threshold. Seizures can occur even at licensed doses (up to 400 mg a day), and the risk is higher at high doses, in people with epilepsy, and with other drugs that lower the threshold, such as SSRIs, tricyclic antidepressants, antipsychotics and bupropion.",
    "The BNF advises caution with tramadol in epilepsy and avoiding it if epilepsy isn't controlled. Tramadol is also serotonergic, so with SSRIs, SNRIs or MAOIs it risks serotonin syndrome as well as seizures.",
    "Here, stop the tramadol, confirm adherence to lamotrigine and review his sciatica analgesia in line with NICE NG59: an NSAID with gastroprotection for the shortest time possible, and no opioids for chronic sciatica.",
    "Lamotrigine levels are lowered by oestrogen-containing contraceptives, carbamazepine, phenytoin and rifampicin, and raised by valproate. NSAIDs and PPIs don't have a clinically important effect.",
    "After any seizure, advise him to stop driving and to tell the DVLA, which decides how long he must stay off the road."
  ],
  why:[
    "NSAIDs don't have a clinically important effect on lamotrigine levels.",
    "PPIs don't significantly affect lamotrigine absorption.",
    "",
    "Codeine was replaced by another opioid, so he isn't in opioid withdrawal, which doesn't typically cause seizures anyway.",
    "His sodium is normal, and naproxen rarely causes hyponatraemia."
  ],
  key:"Tramadol lowers the seizure threshold: use it with caution in epilepsy, and be wary with SSRIs, tricyclics or antipsychotics, which add to the seizure and serotonin syndrome risk.",
  ref:"BNF tramadol; NICE NG59 Low back pain and sciatica in over 16s; DVLA Assessing fitness to drive"
},
{
  topic:"Choosing an antibiotic from culture sensitivities",
  stem:"A 42-year-old man has had fever, rigors and right loin pain for 2 days. He is alert, eating and drinking, with temperature 38.3°C, HR 96/min and BP 128/80 mmHg. He has no drug allergies. Urine culture grows E. coli: resistant to amoxicillin, co-amoxiclav, cefalexin and trimethoprim; sensitive to ciprofloxacin, nitrofurantoin, fosfomycin and gentamicin.",
  lead:"Which oral antibiotic is most appropriate?",
  options:[
    "Nitrofurantoin",
    "Fosfomycin",
    "Cefalexin",
    "Ciprofloxacin",
    "Amoxicillin"
  ],
  answer:3,
  explain:[
    "This is acute pyelonephritis (fever, rigors, loin pain). The antibiotic must reach therapeutic levels in the kidney and blood, not just the bladder.",
    "NICE NG111 for non-pregnant adults: cefalexin, co-amoxiclav (only if culture shows sensitivity), trimethoprim (only if sensitive), or ciprofloxacin. Here the only suitable oral option on the sensitivity report is ciprofloxacin, 500 mg twice daily for 7 days.",
    "MHRA (2019 and 2024) restricts fluoroquinolones to when other recommended antibiotics are inappropriate, as here. Warn about tendon damage (stop at the first sign of tendon pain), aortic aneurysm, neuropathy and psychiatric effects, and take care in older people and with corticosteroids.",
    "Nitrofurantoin and fosfomycin concentrate in urine but don't reach adequate tissue or blood levels, so they're for lower UTI only. Refer to hospital if there are signs of sepsis or he can't take oral treatment (IV options include gentamicin or a cephalosporin, guided by sensitivities).",
    "Always read the sensitivity report against the site of infection and the patient's allergies, renal function and interactions."
  ],
  why:[
    "Nitrofurantoin doesn't reach therapeutic levels in renal tissue, so isn't used for pyelonephritis.",
    "Oral fosfomycin is for lower UTI and doesn't treat pyelonephritis reliably.",
    "The organism is resistant to cefalexin.",
    "",
    "The organism is resistant to amoxicillin."
  ],
  key:"Pick an antibiotic the organism is sensitive to that also reaches the site: nitrofurantoin and fosfomycin are for lower UTI only, not pyelonephritis.",
  ref:"NICE NG111 Pyelonephritis (acute): antimicrobial prescribing; MHRA fluoroquinolone safety updates"
},
{
  topic:"Recurrent VTE on warfarin despite a therapeutic INR",
  stem:"A 57-year-old man has taken warfarin (target INR 2.5) for 8 months after an unprovoked pulmonary embolism. He presents with a new right leg DVT confirmed on ultrasound. His INR results over the past 3 months have all been between 2.2 and 3.0, he hasn't missed doses, and screening for cancer was normal. He has no bleeding history.",
  lead:"What is the most appropriate change to his anticoagulation?",
  options:[
    "Continue warfarin with the same target INR of 2.5",
    "Increase the warfarin target INR to 3.5",
    "Add aspirin 75 mg to warfarin",
    "Insert an inferior vena cava filter and stop warfarin",
    "Stop warfarin and give systemic thrombolysis"
  ],
  answer:1,
  explain:[
    "Target INRs for warfarin: 2.5 for VTE treatment, AF and most other indications; 3.5 for recurrent VTE while anticoagulated with an INR in range. Mechanical valves have targets set by valve type and position (typically 2.5-3.5).",
    "BSH (BCSH) warfarin guidance: recurrent VTE while anticoagulated and within the therapeutic range should be managed by increasing the target INR to 3.5. Switching to therapeutic LMWH is an alternative some specialists use, particularly in cancer.",
    "First check that it's a true failure: confirm adherence and INR time in therapeutic range, and look for an underlying cause such as malignancy or antiphospholipid syndrome. If INRs were sub-therapeutic, the fix is better control rather than a higher target.",
    "The higher target increases bleeding risk, so review bleeding risk and interacting drugs. Unprovoked VTE with recurrence usually means indefinite anticoagulation.",
    "IVC filters are reserved for VTE when anticoagulation is contraindicated, or for recurrence despite adequate anticoagulation after other options have been considered (NICE NG158)."
  ],
  why:[
    "He has had a recurrence despite therapeutic INRs, so the same intensity has failed.",
    "",
    "Adding an antiplatelet raises bleeding risk without good evidence for VTE recurrence.",
    "A filter isn't first choice, and stopping anticoagulation would leave him unprotected.",
    "Thrombolysis is for massive PE with haemodynamic compromise, not a DVT."
  ],
  key:"Warfarin target INR is 2.5 for most indications. Recurrent VTE despite an INR in range: raise the target to 3.5.",
  ref:"BSH (BCSH) Guidelines on oral anticoagulation with warfarin; NICE NG158 Venous thromboembolic diseases"
},
{
  topic:"Anticoagulation for PE in severe renal impairment",
  stem:"A 71-year-old woman with stage 5 CKD (not on dialysis) has a confirmed pulmonary embolism. She weighs 60 kg and her creatinine clearance is 12 mL/min. She is haemodynamically stable with no bleeding risk factors. She may need a procedure within the next few days.",
  lead:"What is the most appropriate initial anticoagulant?",
  options:[
    "Enoxaparin 1.5 mg/kg once daily",
    "IV unfractionated heparin infusion, adjusted to the APTT",
    "Apixaban",
    "Rivaroxaban",
    "Fondaparinux"
  ],
  answer:1,
  explain:[
    "LMWH (enoxaparin, dalteparin, tinzaparin) and fondaparinux are renally excreted and accumulate in renal failure, raising bleeding risk. DOACs are contraindicated or not recommended when creatinine clearance is below 15 mL/min.",
    "NICE NG158: for confirmed VTE with severe renal impairment (estimated CrCl below 15 mL/min), offer unfractionated heparin (UFH) with dose adjustment based on the APTT, or LMWH with dose adjustment based on anti-Xa levels. UFH also suits patients at high bleeding risk or who may need a procedure, because it has a short half-life and is fully reversible with protamine.",
    "UFH is given as an IV bolus then an infusion, with the APTT checked about 6 hours after starting or any dose change, and the platelet count monitored for heparin-induced thrombocytopenia.",
    "In moderate renal impairment (CrCl 15-30 mL/min), enoxaparin is reduced to 1 mg/kg once daily, and anti-Xa monitoring may be used. Warfarin can be started alongside heparin for longer-term treatment if appropriate.",
    "Always use creatinine clearance (Cockcroft-Gault) with actual body weight for dosing anticoagulants, not eGFR."
  ],
  why:[
    "Full-dose enoxaparin accumulates when CrCl is below 30 mL/min and needs dose reduction and anti-Xa monitoring.",
    "",
    "Apixaban isn't recommended with CrCl below 15 mL/min.",
    "Rivaroxaban is contraindicated with CrCl below 15 mL/min.",
    "Fondaparinux is contraindicated with CrCl below 20 mL/min."
  ],
  key:"VTE with CrCl below 15 mL/min: use IV unfractionated heparin with APTT monitoring (or anti-Xa-guided LMWH). It's short-acting and reversible with protamine.",
  ref:"NICE NG158 Venous thromboembolic diseases; BNF enoxaparin"
},
{
  topic:"Aspirin in under-16s: Reye's syndrome",
  stem:"A 10-year-old girl has had fever, sore throat, aches and a runny nose for 2 days during a local influenza outbreak. She is drinking well, alert and has no rash or signs of dehydration. Her father wants to give her something from the family medicine cabinet for the fever and aches.",
  lead:"Which medicine should she not be given?",
  options:[
    "Paracetamol",
    "Ibuprofen",
    "Sodium chloride nasal drops",
    "Aspirin",
    "Throat lozenges"
  ],
  answer:3,
  explain:[
    "Aspirin shouldn't be given to children under 16 because of the risk of Reye's syndrome: an acute encephalopathy with fatty liver failure, typically after a viral illness such as influenza or chickenpox. It presents with vomiting, confusion and seizures, with raised transaminases, high ammonia and hypoglycaemia, and has a high mortality.",
    "Exceptions under specialist care include Kawasaki disease (where aspirin is used despite the risk) and some cardiac or neurological conditions.",
    "For fever in children (NICE NG143), use paracetamol or ibuprofen if the child is distressed, not just to lower the temperature. Don't give both at the same time; consider switching if the first doesn't help, and only alternate if distress continues before the next dose is due.",
    "Remember aspirin in combination and over-the-counter products, and that aspirin at analgesic doses should be avoided in breastfeeding.",
    "Advise on safety-netting: seek help for breathing difficulty, dehydration, a non-blanching rash, drowsiness or fever lasting more than 5 days."
  ],
  why:[
    "Paracetamol is a recommended antipyretic for children with fever and distress.",
    "Ibuprofen is a recommended option for fever with distress in a well-hydrated child.",
    "Saline nasal drops are safe for congestion.",
    "",
    "Simple throat lozenges are safe at this age."
  ],
  key:"No aspirin under 16 (Reye's syndrome), except on specialist advice such as Kawasaki disease. Use paracetamol or ibuprofen for fever with distress.",
  ref:"BNF for Children aspirin; NICE NG143 Fever in under 5s (principles)"
},
{
  topic:"Drugs that worsen myasthenia gravis: aminoglycosides",
  stem:"A 63-year-old woman with known generalised myasthenia gravis, stable on pyridostigmine and prednisolone, is admitted with urosepsis. She is started on IV gentamicin, regular paracetamol, prophylactic enoxaparin, omeprazole and IV sodium chloride 0.9%. Over the next 24 hours she develops worsening ptosis, slurred speech, difficulty swallowing and a falling forced vital capacity.",
  lead:"Which of her new medicines is most likely to have worsened her myasthenia?",
  options:[
    "Paracetamol",
    "Enoxaparin",
    "Omeprazole",
    "Sodium chloride 0.9%",
    "Gentamicin"
  ],
  answer:4,
  explain:[
    "Aminoglycosides (gentamicin, tobramycin, neomycin) impair neuromuscular transmission and can precipitate a myasthenic crisis. Infection itself is also a trigger, so this patient has two.",
    "Other drugs that can worsen myasthenia: fluoroquinolones (ciprofloxacin), macrolides, IV magnesium, beta-blockers, quinine and hydroxychloroquine, phenytoin, lithium, botulinum toxin, some anaesthetic drugs (neuromuscular blockers) and immune checkpoint inhibitors. High-dose steroids can cause a transient worsening when started.",
    "Management: stop the gentamicin and choose an alternative guided by cultures (e.g. a cephalosporin). Monitor FVC regularly (not oxygen saturations, which fall late) and involve critical care early if FVC is falling or below about 20 mL/kg, or if swallowing is unsafe.",
    "Myasthenic crisis is treated with IV immunoglobulin or plasma exchange plus supportive care, with ventilation if needed. Continue or adjust pyridostigmine with neurology advice.",
    "Check the BNF interactions and cautions for any new drug in a patient with myasthenia."
  ],
  why:[
    "Paracetamol doesn't affect neuromuscular transmission.",
    "Enoxaparin doesn't affect neuromuscular transmission.",
    "Omeprazole isn't known to worsen myasthenia.",
    "Sodium chloride doesn't worsen myasthenia (unlike IV magnesium).",
    ""
  ],
  key:"Aminoglycosides, fluoroquinolones, macrolides, magnesium and beta-blockers can trigger a myasthenic crisis. Monitor FVC, not SpO2.",
  ref:"BNF cautions in myasthenia gravis; Association of British Neurologists guidance on myasthenia gravis"
},
{
  topic:"NSAID-exacerbated respiratory disease",
  stem:"A 41-year-old woman has asthma and recurrent nasal polyps, for which she had surgery 2 years ago. She has hurt her back and takes several medicines from her bathroom cupboard. Within an hour she develops nasal congestion, facial flushing and severe wheeze. Her regular medicines are a beclometasone/formoterol inhaler and cetirizine for hay fever.",
  lead:"Which medicine is most likely to have caused this reaction?",
  options:[
    "Ibuprofen",
    "Paracetamol",
    "Codeine",
    "Cetirizine",
    "Beclometasone/formoterol"
  ],
  answer:0,
  explain:[
    "Asthma, chronic rhinosinusitis with nasal polyps, and bronchospasm after aspirin or other NSAIDs is NSAID-exacerbated (aspirin-exacerbated) respiratory disease, also called Samter's triad. COX-1 inhibition shifts arachidonic acid towards leukotriene production, causing bronchospasm and rhinitis.",
    "People with this condition should avoid aspirin and all non-selective NSAIDs (ibuprofen, naproxen, diclofenac). Paracetamol is usually tolerated at standard doses. Selective COX-2 inhibitors are often tolerated but should only be used with specialist advice.",
    "Treat the acute attack as acute asthma (oxygen, nebulised salbutamol, ipratropium, oral prednisolone 40-50 mg). Leukotriene receptor antagonists may help long-term control.",
    "Ask every person with asthma whether NSAIDs have ever made their breathing worse, and record it as an intolerance. NSAIDs can still be used in most people with asthma who've tolerated them before.",
    "Aspirin desensitisation is a specialist option for some patients."
  ],
  why:[
    "",
    "Paracetamol is usually tolerated in NSAID-exacerbated respiratory disease.",
    "Codeine can cause drowsiness and constipation, but isn't a typical trigger of bronchospasm.",
    "Cetirizine is a regular medicine she tolerates, and doesn't cause bronchospasm.",
    "Her preventer inhaler doesn't cause this reaction."
  ],
  key:"Asthma plus nasal polyps plus bronchospasm after an NSAID is NSAID-exacerbated respiratory disease: avoid aspirin and non-selective NSAIDs.",
  ref:"BNF NSAIDs cautions in asthma; BTS/NICE/SIGN Asthma guideline (2024)"
},
{
  topic:"Valproate in men: MHRA reproductive advice",
  stem:"A 29-year-old man with juvenile myoclonic epilepsy has had seizures despite levetiracetam and lamotrigine. Two neurologists have independently agreed that sodium valproate is the most appropriate option. He has a female partner and they hope to have children in the next few years.",
  lead:"Which advice about reproductive risk should he be given?",
  options:[
    "No advice is needed, because the risks of valproate only apply to women",
    "He must stop valproate 2 weeks before trying to conceive",
    "He and his partner should use effective contraception during treatment and for 3 months after stopping, and he shouldn't donate sperm",
    "He needs a negative semen analysis before each prescription",
    "He should switch to carbamazepine before trying to conceive, with no need for specialist review"
  ],
  answer:2,
  explain:[
    "MHRA (2024) advice for men: a retrospective study suggested a possible increased risk of neurodevelopmental disorders in children whose fathers took valproate in the 3 months before conception. As a precaution, men taking valproate and their female partners should use effective contraception during treatment and for 3 months after stopping, to allow one full sperm cycle unaffected by valproate.",
    "Men shouldn't donate sperm during treatment or for 3 months after stopping. Anyone planning a family should discuss it with their specialist before stopping valproate, which must never be stopped suddenly without advice.",
    "MHRA rules (from January 2024, updated 2025): valproate must not be started in anyone under 55 (men and women) unless two specialists independently agree there's no other effective or tolerated treatment. Men already established on valproate don't need a second specialist review, but should be counselled at each review.",
    "For women and girls, the Pregnancy Prevention Programme applies: highly effective contraception, pregnancy testing, and an annual risk acknowledgement form. Valproate exposure in pregnancy causes major malformations in about 10% and neurodevelopmental disorders in 30-40%.",
    "Patients should be given the patient guide and the information card, and valproate is dispensed in its original packs with warnings."
  ],
  why:[
    "Since 2024 the MHRA also advises men about a possible risk to children fathered while taking valproate.",
    "The precaution covers 3 months after stopping (one sperm cycle), not 2 weeks.",
    "",
    "Semen analysis isn't part of the valproate safety measures.",
    "Switching should only be done with specialist review, and carbamazepine isn't a reliable treatment for juvenile myoclonic epilepsy (it can worsen myoclonus)."
  ],
  key:"Men on valproate: they and their partners should use effective contraception during treatment and for 3 months after stopping, and they shouldn't donate sperm. New starts under 55 need two specialists to agree.",
  ref:"MHRA Drug Safety Updates on valproate (2024-2025)"
},
{
  topic:"Montelukast: neuropsychiatric adverse effects",
  stem:"A 7-year-old boy with asthma had montelukast added to his paediatric low-dose inhaled corticosteroid 6 weeks ago. His asthma is a little better, but his mother says he now has frequent nightmares, wakes at night, has become irritable and aggressive at school, and recently said he 'wished he wasn't here'.",
  lead:"What is the most appropriate action?",
  options:[
    "Reassure that these are normal behaviour changes at his age",
    "Increase the dose of montelukast",
    "Refer for ADHD assessment and continue montelukast",
    "Add a short course of oral prednisolone",
    "Stop montelukast, review his asthma treatment and report the reaction on a Yellow Card"
  ],
  answer:4,
  explain:[
    "Montelukast, a leukotriene receptor antagonist, can cause neuropsychiatric reactions: sleep disturbance and nightmares, anxiety, agitation, aggression, depression, attention problems, and rarely suicidal thoughts and behaviour. Children are particularly affected, and it can happen at any point in treatment.",
    "MHRA (2019, reinforced 2024): warn patients and carers about these effects, tell them to seek advice promptly if they occur, and consider the risks and benefits of continuing. With these symptoms, including suicidal ideation, montelukast should be stopped.",
    "Report suspected adverse reactions via the Yellow Card scheme. Assess his mental health and safety, given his comment about not wanting to be here, and arrange follow-up.",
    "Then review his asthma: check inhaler technique and adherence, and consider stepping up in a different way (e.g. a paediatric MART regimen or moderate-dose ICS, per the 2024 BTS/NICE/SIGN guideline).",
    "Symptoms usually resolve after stopping montelukast."
  ],
  why:[
    "These changes started after montelukast and include suicidal thoughts, which mustn't be dismissed.",
    "A higher dose would likely worsen the reaction.",
    "This misses a recognised drug reaction and leaves him on the cause.",
    "Oral steroids are for acute exacerbations and won't help a drug reaction.",
    ""
  ],
  key:"New nightmares, aggression, low mood or suicidal thoughts on montelukast: stop it, report via Yellow Card, and review asthma treatment another way.",
  ref:"MHRA Drug Safety Update on montelukast (2019 and 2024); BTS/NICE/SIGN Asthma guideline (2024)"
},
{
  topic:"Gabapentinoids with opioids: respiratory depression",
  stem:"A 76-year-old man with COPD has taken modified-release morphine 20 mg twice daily for osteoarthritis pain for a year without problems. Ten days ago his GP started pregabalin for post-herpetic neuralgia and increased the dose 3 days ago. He is now very drowsy with RR 9/min, SpO2 87% on air and small pupils. His eGFR is 38 mL/min/1.73 m2. Other medicines are amlodipine, tiotropium and lansoprazole, and he has just finished a course of amoxicillin.",
  lead:"Which medicine is most likely to have triggered this presentation?",
  options:[
    "Amlodipine",
    "Tiotropium",
    "Pregabalin",
    "Lansoprazole",
    "Amoxicillin"
  ],
  answer:2,
  explain:[
    "Gabapentinoids (pregabalin and gabapentin) can cause respiratory depression, particularly when combined with opioids or other CNS depressants, and in people with respiratory disease, renal impairment or older age. The MHRA issued a warning in 2019.",
    "Pregabalin is renally excreted, so the dose must be reduced in renal impairment (his eGFR is 38). Starting and increasing it on top of stable opioid therapy explains the new toxicity.",
    "Immediate management: ABC, oxygen titrated to 88-92% given his COPD, and naloxone for opioid-related respiratory depression (titrated in small doses, e.g. 100-200 micrograms IV, to avoid precipitating severe pain or withdrawal). Check an arterial blood gas for hypercapnia.",
    "Afterwards, review the need for both drugs, reduce or stop pregabalin, and if continued, use the lowest effective dose adjusted for renal function. Gabapentinoids are Schedule 3 controlled drugs because of misuse and dependence.",
    "Warn patients starting gabapentinoids with opioids about drowsiness and breathing problems, and to seek help if they occur."
  ],
  why:[
    "Amlodipine doesn't cause sedation or respiratory depression.",
    "Inhaled tiotropium doesn't cause respiratory depression.",
    "",
    "Lansoprazole doesn't cause sedation or respiratory depression.",
    "Amoxicillin doesn't interact with morphine to cause respiratory depression."
  ],
  key:"Pregabalin or gabapentin plus an opioid can cause respiratory depression (MHRA), especially with renal impairment, COPD and older age. Reduce gabapentinoid doses in CKD.",
  ref:"MHRA Drug Safety Update on gabapentin and pregabalin (2019); BNF pregabalin"
},
{
  topic:"Metronidazole and alcohol: disulfiram-like reaction",
  stem:"A 27-year-old woman started oral metronidazole 400 mg twice daily 2 days ago for bacterial vaginosis. Last night she drank two glasses of wine at a party. Within 20 minutes she developed facial flushing, throbbing headache, nausea, vomiting and palpitations. She has no rash, wheeze or lip swelling.",
  lead:"What is the most likely mechanism of this reaction?",
  options:[
    "Induction of hepatic CYP3A4 enzymes",
    "Inhibition of aldehyde dehydrogenase causing acetaldehyde accumulation",
    "Excess serotonin activity",
    "IgE-mediated mast cell degranulation",
    "Hypoglycaemia caused by the combination"
  ],
  answer:1,
  explain:[
    "Metronidazole with alcohol can cause a disulfiram-like reaction: flushing, headache, nausea, vomiting, abdominal cramps, tachycardia and palpitations. The proposed mechanism is inhibition of aldehyde dehydrogenase, so acetaldehyde builds up (as with disulfiram itself, used for alcohol dependence).",
    "The BNF and product information advise avoiding alcohol during metronidazole treatment and for at least 48 hours after the last dose. The evidence for the interaction is debated, but the advice remains standard and is commonly examined.",
    "Treatment is supportive: stop alcohol, give fluids and an antiemetic if needed. The reaction usually settles within a few hours.",
    "Metronidazole also inhibits warfarin metabolism (raising the INR), has a metallic taste, can cause peripheral neuropathy with prolonged use, and is used for anaerobic infections, BV, trichomonas, C. difficile (second line) and H. pylori.",
    "Other drugs with disulfiram-like reactions include tinidazole and some sulfonylureas (chlorpropamide)."
  ],
  why:[
    "Metronidazole is an enzyme inhibitor, not an inducer, and induction wouldn't cause this acute reaction.",
    "",
    "Metronidazole and alcohol don't cause serotonin syndrome.",
    "There's no urticaria, angioedema or wheeze, and the reaction is linked to alcohol, not the drug alone.",
    "Hypoglycaemia doesn't explain flushing and palpitations immediately after alcohol."
  ],
  key:"Metronidazole plus alcohol can cause a disulfiram-like reaction (acetaldehyde build-up): avoid alcohol during treatment and for 48 hours after.",
  ref:"BNF metronidazole; NICE CKS Bacterial vaginosis"
},
{
  topic:"Lithium: ongoing monitoring after the first year",
  stem:"A 45-year-old woman with bipolar disorder has taken lithium carbonate for 3 years. Her lithium levels have been stable at 0.6-0.7 mmol/L, her renal, thyroid and calcium results are normal, and she takes no other regular medicines. She is well, adherent and has no physical illness.",
  lead:"According to NICE, how often should her serum lithium level be checked?",
  options:[
    "Weekly",
    "Monthly",
    "Every 3 months",
    "Every 6 months",
    "Every 2 years"
  ],
  answer:3,
  explain:[
    "NICE CG185: measure lithium levels weekly after starting and after each dose change until stable, then every 3 months for the first year. After the first year, check every 6 months.",
    "Check every 3 months instead if the person is older, takes interacting drugs (ACE inhibitors, ARBs, diuretics, NSAIDs), is at risk of impaired renal or thyroid function, raised calcium or other complications, has poor symptom control or adherence, or had a last level of 0.8 mmol/L or higher.",
    "Measure weight or BMI, renal function (eGFR), thyroid function and calcium every 6 months, more often if results are abnormal.",
    "Take samples 12 hours after the last dose. A usual target range is 0.6-0.8 mmol/L (up to 1.0 mmol/L in some situations).",
    "Warn about toxicity triggers: dehydration, vomiting and diarrhoea, low-salt diets, NSAIDs, ACE inhibitors and diuretics. Toxicity causes coarse tremor, ataxia, confusion and vomiting, progressing to seizures."
  ],
  why:[
    "Weekly levels are only needed after starting or a dose change until stable.",
    "Monthly checks aren't needed once stable.",
    "3-monthly checks are for the first year or for higher-risk groups, which she isn't in.",
    "",
    "2 years is far too infrequent for a drug with a narrow therapeutic range."
  ],
  key:"Lithium levels: weekly until stable, every 3 months in the first year, then every 6 months (3-monthly if higher risk). Renal, thyroid and calcium every 6 months.",
  ref:"NICE CG185 Bipolar disorder: assessment and management"
},
{
  topic:"Clozapine: gastrointestinal hypomotility",
  stem:"A 33-year-old man with treatment-resistant schizophrenia started clozapine 4 months ago and is now on 400 mg/day. He presents with 6 days without opening his bowels, colicky abdominal pain, distension and vomiting. Temperature is 37.4°C, HR 104/min and BP 118/74 mmHg. His abdomen is distended and tympanic with tinkling bowel sounds. His neutrophil count is normal.",
  lead:"What is the most likely explanation?",
  options:[
    "Clozapine-induced gastrointestinal hypomotility with bowel obstruction",
    "Neutropenic enterocolitis",
    "Clozapine-induced myocarditis",
    "Neuroleptic malignant syndrome",
    "Acute pancreatitis from clozapine"
  ],
  answer:0,
  explain:[
    "Clozapine has strong antimuscarinic effects and commonly causes constipation, which can progress to faecal impaction, intestinal obstruction, paralytic ileus, bowel ischaemia and death. The MHRA (2017 and 2020) has warned that these cases can be fatal.",
    "Risk is highest in the first 4 months, and with higher doses, other antimuscarinic drugs (e.g. procyclidine, tricyclics), opioids and low fluid intake. Clozapine is contraindicated in paralytic ileus.",
    "Prevention: ask about bowel habit at every review, warn patients to report constipation immediately, and treat early with a stimulant and softener laxative (avoid bulk-forming laxatives). Monitor clozapine levels if transit slows or the person stops smoking.",
    "This patient needs urgent surgical assessment, abdominal imaging, IV fluids, nil by mouth and a nasogastric tube, with senior psychiatric advice about withholding or reducing clozapine.",
    "Other serious clozapine effects: agranulocytosis (mandatory FBC monitoring), myocarditis and cardiomyopathy (usually in the first 2 months), seizures, hypersalivation and metabolic syndrome."
  ],
  why:[
    "",
    "His neutrophil count is normal, which makes neutropenic enterocolitis unlikely.",
    "Myocarditis causes chest pain, breathlessness, tachycardia and fever, usually in the first 2 months, not obstruction.",
    "NMS causes high fever, rigidity, autonomic instability and confusion, not bowel obstruction.",
    "Pancreatitis causes epigastric pain radiating to the back, not 6 days of absolute constipation with obstructive bowel sounds."
  ],
  key:"Constipation on clozapine can progress to fatal obstruction or ileus. Ask about bowel habit at every review and treat constipation early.",
  ref:"MHRA Drug Safety Update on clozapine and intestinal obstruction (2017, 2020); BNF clozapine"
},
{
  topic:"Carbamazepine: HLA-B*1502 testing before starting",
  stem:"A 38-year-old man of Han Chinese descent has trigeminal neuralgia, with brief electric shock-like pains in his right cheek triggered by chewing and brushing his teeth. His GP plans to start carbamazepine. He has no other medical problems and takes no other medicines.",
  lead:"What should be done before starting carbamazepine?",
  options:[
    "Check his serum carbamazepine level",
    "Perform an ECG",
    "Test for HLA-B*1502",
    "Check thiopurine methyltransferase (TPMT) activity",
    "Perform a skin prick test to carbamazepine"
  ],
  answer:2,
  explain:[
    "HLA-B*1502 is strongly associated with carbamazepine-induced Stevens-Johnson syndrome and toxic epidermal necrolysis (SJS/TEN). The allele is common in people of Han Chinese, Hong Kong Chinese or Thai origin.",
    "The BNF and MHRA advise testing for HLA-B*1502 in these groups before starting carbamazepine, and avoiding it if positive unless there's no alternative. A negative test doesn't remove all risk, so warn about rashes.",
    "SJS/TEN usually starts within the first 2 months: fever and flu-like symptoms, then painful skin with blistering and mucosal involvement. Stop the drug immediately and refer urgently.",
    "Similar pharmacogenetic tests: HLA-B*5801 and allopurinol (SJS/TEN), HLA-B*5701 and abacavir (hypersensitivity), TPMT before azathioprine, and DPD deficiency before fluorouracil or capecitabine.",
    "Before carbamazepine also consider baseline FBC, U&E (hyponatraemia) and LFTs, enzyme induction interactions (e.g. with hormonal contraception and warfarin), and its teratogenicity."
  ],
  why:[
    "A drug level can't be measured before the drug is started.",
    "An ECG isn't the key test before carbamazepine in a young man without cardiac disease.",
    "",
    "TPMT testing is for thiopurines such as azathioprine.",
    "Skin testing doesn't predict SJS/TEN and isn't recommended."
  ],
  key:"Test for HLA-B*1502 before starting carbamazepine in people of Han Chinese or Thai origin: it predicts SJS/TEN.",
  ref:"BNF carbamazepine; MHRA advice on carbamazepine and HLA-B*1502"
},
{
  topic:"Combined pill before major elective surgery",
  stem:"A 32-year-old woman is listed for an elective open abdominal operation in 6 weeks, after which she is expected to have reduced mobility for a couple of weeks. She takes a combined oral contraceptive pill and doesn't want to become pregnant. She has no other risk factors for VTE.",
  lead:"What is the most appropriate advice about her contraception?",
  options:[
    "Stop the combined pill 4 weeks before surgery and switch to an alternative such as a progestogen-only method",
    "Continue the combined pill, as thromboprophylaxis will be given",
    "Stop the combined pill the day before surgery",
    "Stop the combined pill 1 week before surgery and use no contraception",
    "Continue the combined pill and add aspirin"
  ],
  answer:0,
  explain:[
    "Oestrogen-containing contraception (and HRT) increases VTE risk, which adds to the risk from major surgery and immobilisation. Major surgery with prolonged immobilisation is UKMEC 4 for combined hormonal contraception (an unacceptable health risk).",
    "FSRH: stop combined hormonal contraception at least 4 weeks before planned major surgery or an expected period of reduced mobility, and switch to an alternative method (e.g. progestogen-only pill, implant, injectable or an IUD), which aren't thought to raise VTE risk significantly.",
    "Restart combined contraception no sooner than 2 weeks after full mobilisation. If surgery is urgent and the pill hasn't been stopped, give thromboprophylaxis and stop it at the time of surgery.",
    "Minor surgery without immobilisation doesn't require stopping the combined pill.",
    "Remember pregnancy testing before surgery, and that some anaesthetic and surgical teams have local rules for HRT, which is managed on an individual basis."
  ],
  why:[
    "",
    "Thromboprophylaxis doesn't remove the need to stop the combined pill before major surgery with immobilisation.",
    "Oestrogen's effect on clotting factors takes weeks to reverse, so stopping the day before is too late.",
    "1 week isn't long enough, and she would be left at risk of pregnancy.",
    "Aspirin doesn't offset the VTE risk of the combined pill."
  ],
  key:"Stop combined hormonal contraception 4 weeks before major elective surgery with expected immobility, use a progestogen-only method, and restart 2 weeks after full mobilisation.",
  ref:"FSRH Combined hormonal contraception guideline; UKMEC"
},
{
  topic:"'Triple whammy' acute kidney injury",
  stem:"A 77-year-old man with heart failure takes ramipril 5 mg daily and furosemide 40 mg daily. He developed a painful swollen big toe 5 days ago and has been taking naproxen 500 mg twice daily, bought from a pharmacy. He now feels tired with reduced urine output. Creatinine has risen from 105 to 248 micromol/L and potassium is 5.9 mmol/L. He has had no vomiting or diarrhoea.",
  lead:"What is the most likely cause of his acute kidney injury?",
  options:[
    "Ramipril alone, as a delayed reaction",
    "Acute urate nephropathy from the gout",
    "Furosemide-induced interstitial nephritis",
    "Naproxen added to an ACE inhibitor and a diuretic ('triple whammy')",
    "Obstructive uropathy from prostatic enlargement"
  ],
  answer:3,
  explain:[
    "The 'triple whammy' is the combination of an ACE inhibitor or ARB, a diuretic and an NSAID. The diuretic reduces circulating volume, the NSAID constricts the afferent arteriole (blocking prostaglandin-mediated dilatation), and the ACE inhibitor dilates the efferent arteriole. Together they cause a fall in glomerular filtration pressure and AKI, often with hyperkalaemia.",
    "Older people, those with heart failure, CKD, diabetes or dehydration are at highest risk. Many cases follow over-the-counter NSAIDs, so ask about non-prescribed medicines.",
    "Management (NICE NG148): stop the NSAID, temporarily withhold the ACE inhibitor and consider withholding the diuretic depending on fluid status, treat hyperkalaemia as needed, assess volume, and monitor U&E. Restart the ACE inhibitor once renal function recovers.",
    "For an acute gout flare in someone with heart failure and renal impairment, colchicine (reduced dose) or a short course of oral prednisolone is usually safer than an NSAID.",
    "Pharmacists and prescribers should avoid NSAIDs with ACE inhibitors and diuretics where possible, especially in older people."
  ],
  why:[
    "He has been stable on ramipril; the new factor is the NSAID.",
    "Acute urate nephropathy happens with tumour lysis and very high urate, not a single gout flare.",
    "Interstitial nephritis from furosemide is rare, and the timing fits the new naproxen.",
    "",
    "There's nothing to suggest obstruction, and the timing points to the new NSAID."
  ],
  key:"ACE inhibitor or ARB + diuretic + NSAID ('triple whammy') can cause AKI and hyperkalaemia. Avoid NSAIDs in these patients, including over-the-counter ones.",
  ref:"NICE NG148 Acute kidney injury; BNF NSAIDs interactions"
},
{
  topic:"Alendronic acid: how to take it",
  stem:"A 69-year-old woman started alendronic acid 70 mg once weekly 3 weeks ago after a fragility fracture of her wrist. She now has retrosternal burning and pain on swallowing. She takes the tablet with her morning tea and toast, then goes back to bed for an hour. She has no weight loss, vomiting or anaemia.",
  lead:"Which advice would most likely have prevented this problem?",
  options:[
    "Take the tablet at bedtime with milk",
    "Take the tablet with food to protect the stomach",
    "Crush the tablet and mix it with yoghurt",
    "Take it with a calcium supplement at the same time",
    "Swallow it whole with a full glass of plain water on an empty stomach, stay upright for 30 minutes, and wait 30 minutes before eating"
  ],
  answer:4,
  explain:[
    "Oral bisphosphonates can cause oesophagitis, ulceration and strictures, especially if the tablet stays in the oesophagus. Absorption is also very poor (under 1%) and is reduced further by food, drinks other than water, calcium, iron and antacids.",
    "Alendronic acid should be swallowed whole with a full glass of plain water (about 200 mL) on an empty stomach, at least 30 minutes before breakfast or other medicines. The patient must stay upright (sitting or standing) for at least 30 minutes and not lie down until after eating.",
    "Tell patients to stop the tablet and seek advice if they get heartburn, pain on swallowing, difficulty swallowing or chest pain. Bisphosphonates are contraindicated with oesophageal abnormalities that delay emptying (stricture, achalasia) and in people who can't stay upright for 30 minutes.",
    "Other adverse effects: osteonecrosis of the jaw (dental check before starting and good oral hygiene), atypical femoral fractures (report thigh, hip or groin pain), and osteonecrosis of the external auditory canal. Correct calcium and vitamin D before starting, and avoid if eGFR is below 35 mL/min/1.73 m2.",
    "Review treatment after 5 years (3 years for zoledronic acid) to consider a drug holiday."
  ],
  why:[
    "Milk contains calcium, which stops absorption, and lying down at bedtime increases the risk of oesophagitis.",
    "Food greatly reduces absorption, so it must be taken on an empty stomach.",
    "The tablet must be swallowed whole; crushing increases oesophageal irritation, and food blocks absorption.",
    "Calcium binds the bisphosphonate and must be taken at a different time of day.",
    ""
  ],
  key:"Alendronic acid: swallow whole with a full glass of plain water on an empty stomach, stay upright for 30 minutes, and wait 30 minutes before food, drink or other medicines.",
  ref:"BNF alendronic acid; NICE CKS Osteoporosis: prevention of fragility fractures"
},
{
  topic:"Gravity infusion: calculating drops per minute",
  stem:"A 58-year-old man on a surgical ward is prescribed 1 litre of 0.9% sodium chloride over 8 hours. No volumetric infusion pump is free, so the nurse asks you to work out the rate for a standard (non-blood) gravity giving set, which delivers 20 drops/mL.",
  lead:"What rate should the infusion be set at?",
  options:[
    "21 drops per minute",
    "42 drops per minute",
    "83 drops per minute",
    "125 drops per minute",
    "31 drops per minute"
  ],
  answer:1,
  explain:[
    "First work out the rate in mL/h: 1,000 mL over 8 hours is 125 mL/h.",
    "Drops per minute = (mL/h x drops per mL) / 60 = (125 x 20) / 60 = 41.7, so set about 42 drops per minute. In one step: (volume in mL x drop factor) / (time in minutes) = (1,000 x 20) / 480.",
    "Drop factors: a standard crystalloid giving set delivers 20 drops/mL, a blood giving set 15 drops/mL and a paediatric microdrip (burette) set 60 drops/mL, where drops per minute equal mL/h.",
    "Gravity infusions are less accurate than pumps, as the rate drifts with bag height, patient position and cannula patency. Check the rate regularly, and use a volumetric pump for drugs, potassium-containing fluids, children and people at risk of fluid overload, such as those with heart failure or renal impairment.",
    "Check the prescription against NICE CG174: routine maintenance is 25-30 mL/kg/day of water with about 1 mmol/kg/day each of sodium, potassium and chloride and 50-100 g/day of glucose, and fluid status and electrolytes should be reassessed at least daily."
  ],
  why:[
    "This is half the correct rate: the litre would take about 16 hours.",
    "",
    "This would give the litre over about 4 hours, twice as fast as prescribed.",
    "125 is the rate in mL/h, not drops per minute; at 125 drops per minute the litre would run in under 3 hours.",
    "31 drops per minute is the rate using a blood giving set's drop factor of 15 drops/mL."
  ],
  key:"Drops per minute = (volume in mL x drop factor) / (time in minutes). Crystalloid sets give 20 drops/mL and blood sets 15 drops/mL, so 1 litre over 8 hours is about 42 drops per minute.",
  ref:"NICE CG174 Intravenous fluid therapy in adults in hospital"
}
]);
