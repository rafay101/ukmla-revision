addBatch("Infectious diseases", [
{
  topic:"Suspected sepsis: high risk",
  stem:"A 71-year-old woman is brought to the emergency department with 2 days of fever and confusion. She has dysuria. RR 26/min, SpO2 93% on air, BP 88/52 mmHg, HR 124/min, temperature 38.9°C, and she is newly confused. Her NEWS2 score is 11. Lactate is 3.8 mmol/L.",
  lead:"According to NICE, by when should IV antibiotics be given?",
  options:[
    "Within 1 hour of meeting the high-risk criteria, after blood cultures if they don't delay treatment",
    "Within 3 hours",
    "Within 6 hours",
    "Only once the urine culture result is available",
    "Within 24 hours"
  ],
  answer:0,
  explain:[
    "NICE NG51/NG253 (2024): in people aged 16 and over with suspected sepsis, use NEWS2 to stratify risk. A NEWS2 of 7 or more (or other high-risk criteria) means high risk of severe illness or death.",
    "High risk: arrange immediate review by a senior decision-maker and give broad-spectrum IV antibiotics within 1 hour (a maximum, not a target). Medium risk (NEWS2 5-6): antibiotics within 3 hours if infection is likely. Lower risk: within 6 hours if needed.",
    "Take blood cultures before antibiotics if this doesn't delay treatment. Measure lactate, FBC, U&E, CRP, clotting and blood gas.",
    "For lactate above 2 mmol/L or hypotension, give an IV crystalloid bolus of 500 mL over 15 minutes and reassess. Lactate above 4 mmol/L or persistent hypotension needs critical care review.",
    "Find and control the source (e.g. urine, imaging, drainage), monitor urine output, and give oxygen to target saturations (94-98%, or 88-92% if at risk of hypercapnia)."
  ],
  why:[
    "",
    "The 3-hour window applies to medium risk (NEWS2 5-6). She is high risk.",
    "The 6-hour window applies to lower-risk people.",
    "Waiting for culture would dangerously delay treatment.",
    "A 24-hour delay is unsafe in high-risk sepsis."
  ],
  key:"Suspected sepsis with NEWS2 of 7 or more (high risk): senior review and IV antibiotics within 1 hour (blood cultures first if no delay). Medium risk within 3 hours, lower risk within 6 hours.",
  ref:"NICE NG51/NG253 Suspected sepsis in people aged 16 and over (2024)"
},
{
  topic:"Sepsis: initial IV fluid resuscitation",
  stem:"A 64-year-old man with suspected pneumonia and sepsis has BP 84/48 mmHg, HR 118/min and lactate 4.6 mmol/L. He has no history of heart failure or renal failure. IV antibiotics have been started and blood cultures taken.",
  lead:"What is the most appropriate initial fluid management?",
  options:[
    "No fluids until a central line is in place",
    "1 litre of 5% glucose over 1 hour",
    "500 mL of a crystalloid containing sodium 130-154 mmol/L over less than 15 minutes, then reassess; escalate to critical care given lactate above 4 mmol/L",
    "4 litres of 0.9% saline over 1 hour",
    "Albumin 20% as first-line"
  ],
  answer:2,
  explain:[
    "NICE sepsis guidance: for adults with high-risk sepsis and hypotension or lactate above 2 mmol/L, give a bolus of 500 mL of crystalloid (sodium 130-154 mmol/L, e.g. 0.9% saline or Hartmann's) over less than 15 minutes.",
    "Reassess after each bolus (HR, BP, capillary refill, mental state, urine output, lactate). Repeat as needed, with caution in heart failure or renal failure.",
    "Lactate above 4 mmol/L, or hypotension persisting after fluids, needs urgent critical care review for vasopressors.",
    "Don't use glucose solutions or starch for resuscitation.",
    "Monitor urine output with a catheter if needed (target above 0.5 mL/kg/hour)."
  ],
  why:[
    "Fluids shouldn't be delayed while waiting for central access.",
    "Glucose solutions aren't resuscitation fluids.",
    "",
    "Large uncontrolled volumes risk fluid overload. Give boluses with reassessment.",
    "Albumin isn't first-line resuscitation fluid."
  ],
  key:"Sepsis with hypotension or lactate above 2: 500 mL crystalloid bolus over under 15 minutes, then reassess. Lactate above 4 or persistent hypotension means critical care review.",
  ref:"NICE NG51/NG253 Suspected sepsis in people aged 16 and over"
},
{
  topic:"Community-acquired pneumonia: low severity",
  stem:"A 42-year-old woman has 3 days of productive cough, fever and right-sided pleuritic chest pain. She is alert, RR 20/min, BP 128/76 mmHg, SpO2 96% on air, and urea is 4.2 mmol/L. There are crackles at the right base. Chest X-ray shows right lower lobe consolidation. She has no allergies.",
  lead:"What is the most appropriate management?",
  options:[
    "Admit for IV co-amoxiclav",
    "Clarithromycin for 14 days",
    "No antibiotics, as this is likely viral",
    "Levofloxacin for 7 days",
    "Oral amoxicillin for 5 days, managed at home with safety-netting"
  ],
  answer:4,
  explain:[
    "Assess severity with CRB-65 in primary care or CURB-65 in hospital: confusion, urea above 7 mmol/L, respiratory rate 30/min or more, BP below 90 systolic or 60 diastolic or less, age 65 or over. She scores 0, which is low severity, suitable for home treatment.",
    "NICE NG138: for low-severity community-acquired pneumonia, offer amoxicillin for 5 days. Alternatives for penicillin allergy are doxycycline or clarithromycin (erythromycin in pregnancy).",
    "Moderate severity (CURB-65 of 2): amoxicillin plus clarithromycin. High severity (CURB-65 of 3-5): co-amoxiclav plus clarithromycin (IV initially), or levofloxacin in penicillin allergy, per local guidance.",
    "Stop antibiotics after 5 days unless microbiology suggests a longer course or the person isn't clinically stable.",
    "Advise that symptoms resolve gradually: fever by about 1 week, cough and sputum by 3-6 weeks. Consider a repeat chest X-ray at 6 weeks if symptoms persist or the patient is at high risk of malignancy (e.g. smoker over 50)."
  ],
  why:[
    "CURB-65 of 0 can be managed at home with oral treatment.",
    "Clarithromycin is the alternative for penicillin allergy, and 14 days is too long.",
    "Lobar consolidation with fever needs antibiotics.",
    "Fluoroquinolones are reserved for specific situations because of MHRA safety warnings.",
    ""
  ],
  key:"Low-severity CAP (CURB-65 of 0-1): oral amoxicillin for 5 days at home. Moderate: amoxicillin plus clarithromycin. High: co-amoxiclav plus clarithromycin.",
  ref:"NICE NG138 Pneumonia (community-acquired): antimicrobial prescribing; BTS CAP guideline"
},
{
  topic:"Community-acquired pneumonia: high severity",
  stem:"A 79-year-old man has 2 days of fever, productive cough and breathlessness, and is newly confused (AMT 6/10). RR 32/min, BP 96/58 mmHg, SpO2 90% on air and urea 9.8 mmol/L. Chest X-ray shows left lower lobe consolidation. He has no drug allergies.",
  lead:"What is the most appropriate antibiotic regimen?",
  options:[
    "Oral amoxicillin alone",
    "IV co-amoxiclav plus clarithromycin, with consideration of critical care review",
    "Oral doxycycline",
    "IV vancomycin alone",
    "Oral nitrofurantoin"
  ],
  answer:1,
  explain:[
    "His CURB-65 score is 4: confusion, urea above 7, RR 30 or more, and age 65 or over (systolic BP isn't below 90 and diastolic isn't 60 or less). That is high severity, with significant mortality.",
    "NICE NG138: for high-severity CAP, offer co-amoxiclav plus clarithromycin (IV initially if needed), or levofloxacin alone if penicillin allergic, guided by local resistance and microbiology.",
    "Give oxygen to target saturations, IV fluids, and VTE prophylaxis. Consider HDU or ICU for CURB-65 of 4-5, or for respiratory failure or shock.",
    "Investigations: blood cultures, sputum culture, urinary pneumococcal and Legionella antigens in moderate to high severity, and blood gas.",
    "Review IV-to-oral switch at 48 hours. Total duration is usually 5 days if stable."
  ],
  why:[
    "Oral amoxicillin alone is for low-severity CAP.",
    "",
    "Doxycycline is an alternative for low severity.",
    "Vancomycin alone doesn't cover Gram-negative and atypical organisms. It is used for MRSA when suspected.",
    "Nitrofurantoin is for lower UTI and doesn't reach lung tissue."
  ],
  key:"High-severity CAP (CURB-65 of 3-5): co-amoxiclav plus clarithromycin (levofloxacin if penicillin allergic), with sepsis care and a critical care assessment.",
  ref:"NICE NG138 Pneumonia (community-acquired); BTS CAP guideline"
},
{
  topic:"Legionella pneumonia",
  stem:"A 58-year-old man returned from a hotel holiday in Spain 5 days ago. He now has high fever, dry cough, breathlessness, diarrhoea and confusion. Sodium is 124 mmol/L, ALT 98 U/L, and there is haematuria on dipstick. Chest X-ray shows bilateral patchy consolidation.",
  lead:"Which investigation is most likely to confirm the diagnosis?",
  options:[
    "Cold agglutinins",
    "Sputum acid-fast bacilli smear",
    "Blood film for malaria",
    "Urinary Legionella antigen",
    "Monospot test"
  ],
  answer:3,
  explain:[
    "Legionella pneumophila is spread by aerosolised water (air conditioning, hot water systems, spas, hotels), not person to person.",
    "Clues: travel or hotel stay, high fever, dry cough, GI symptoms (diarrhoea), confusion, hyponatraemia (SIADH), deranged LFTs, haematuria, and lymphopenia.",
    "The urinary Legionella antigen test is rapid (it detects serogroup 1). Sputum culture or PCR also helps.",
    "Treatment: a macrolide (clarithromycin) or a fluoroquinolone (levofloxacin) for severe disease, per microbiology advice.",
    "It is notifiable. The health protection team investigates the source (e.g. a hotel water system)."
  ],
  why:[
    "Cold agglutinins are associated with Mycoplasma pneumonia.",
    "AFB smear is for TB.",
    "Malaria should be considered after travel to an endemic area, but Spain isn't malarious, and the pneumonia with hyponatraemia points to Legionella.",
    "",
    "A Monospot test is for EBV."
  ],
  key:"Pneumonia with diarrhoea, confusion, hyponatraemia and deranged LFTs after a hotel stay or travel suggests Legionella. Do a urinary antigen test and treat with a macrolide or fluoroquinolone.",
  ref:"BTS CAP guideline; UKHSA Legionnaires' disease guidance"
},
{
  topic:"Mycoplasma pneumonia",
  stem:"A 19-year-old university student has 2 weeks of gradually worsening dry cough, headache, malaise and low-grade fever. Several flatmates have similar symptoms. Chest examination shows a few scattered crackles, but the chest X-ray shows more extensive patchy bilateral changes. There are target lesions on his hands. Bloods show mild haemolysis.",
  lead:"What is the most likely causative organism?",
  options:[
    "Streptococcus pneumoniae",
    "Staphylococcus aureus",
    "Klebsiella pneumoniae",
    "Mycoplasma pneumoniae",
    "Pseudomonas aeruginosa"
  ],
  answer:3,
  explain:[
    "Mycoplasma pneumoniae causes 'atypical' pneumonia in young adults, often in outbreaks (schools, universities, military), with epidemics every few years.",
    "It has a gradual onset with dry cough, headache and malaise, and X-ray changes that are often worse than the clinical signs suggest.",
    "Extrapulmonary features: erythema multiforme, cold agglutinin haemolytic anaemia, myocarditis or pericarditis, Guillain-Barré syndrome, encephalitis and Stevens-Johnson syndrome.",
    "Diagnosis is by PCR of respiratory samples, or serology.",
    "Treat with a macrolide (clarithromycin) or doxycycline. Beta-lactams are ineffective because Mycoplasma has no cell wall."
  ],
  why:[
    "Pneumococcus usually causes an acute lobar pneumonia with rigors and productive cough.",
    "S. aureus pneumonia often follows influenza, with cavitation, and is severe.",
    "Klebsiella affects people with alcohol dependence or diabetes, with upper lobe cavitation and 'redcurrant jelly' sputum.",
    "",
    "Pseudomonas affects people with cystic fibrosis, bronchiectasis or hospital-acquired infection."
  ],
  key:"A young adult with gradual dry cough, X-ray changes worse than the signs, erythema multiforme and cold agglutinin haemolysis has Mycoplasma pneumonia. Treat with a macrolide or doxycycline, not a beta-lactam.",
  ref:"BTS CAP guideline; core microbiology"
},
{
  topic:"Lower UTI in a non-pregnant woman",
  stem:"A 32-year-old woman has 2 days of dysuria, urinary frequency and urgency. She has no fever, loin pain, vaginal discharge or vomiting, and isn't pregnant. Urine dipstick is positive for nitrites and leukocytes. Her eGFR is normal and she has had no recent antibiotics.",
  lead:"What is the most appropriate first-line treatment?",
  options:[
    "Ciprofloxacin for 7 days",
    "Nitrofurantoin modified-release 100 mg twice daily for 3 days (or an immediate or back-up prescription)",
    "Amoxicillin for 7 days",
    "Co-amoxiclav for 14 days",
    "Fosfomycin as routine first-line for all women"
  ],
  answer:1,
  explain:[
    "NICE NG109: for non-pregnant women with lower UTI, consider an immediate or back-up antibiotic prescription (to use if not improving within 48 hours or worsening), with self-care advice such as paracetamol or ibuprofen.",
    "First choice: nitrofurantoin 100 mg modified-release twice daily for 3 days (if eGFR is 45 or more), or trimethoprim 200 mg twice daily for 3 days if the risk of resistance is low.",
    "Second choice (if no improvement or first choice unsuitable): nitrofurantoin if not used first, pivmecillinam, or fosfomycin.",
    "Send a urine culture for women over 65, those with recurrent UTI, treatment failure, or risk factors for resistance.",
    "Men need 7 days of treatment and a culture. Pregnant women need a culture and 7 days (nitrofurantoin, avoiding it near term)."
  ],
  why:[
    "Fluoroquinolones aren't first-line for uncomplicated cystitis, because of resistance and MHRA safety warnings.",
    "",
    "Amoxicillin has high E. coli resistance and isn't recommended empirically.",
    "Co-amoxiclav for 14 days is unnecessary for uncomplicated cystitis.",
    "Fosfomycin is a second-choice option."
  ],
  key:"Uncomplicated lower UTI in non-pregnant women: nitrofurantoin MR 100 mg twice daily for 3 days (eGFR of 45 or more), or trimethoprim if resistance risk is low. Consider a back-up prescription.",
  ref:"NICE NG109 Urinary tract infection (lower): antimicrobial prescribing"
},
{
  topic:"UTI in pregnancy",
  stem:"A 26-year-old woman at 20 weeks of pregnancy has dysuria and frequency for 2 days. She has no fever or loin pain. Urine dipstick shows nitrites and leukocytes. She has no allergies and normal renal function.",
  lead:"What is the most appropriate management?",
  options:[
    "Send a midstream urine sample for culture and start nitrofurantoin for 7 days",
    "No antibiotics; review in 1 week",
    "Trimethoprim for 3 days",
    "Ciprofloxacin for 7 days",
    "Wait for culture before treating"
  ],
  answer:0,
  explain:[
    "UTI in pregnancy, including asymptomatic bacteriuria, increases the risk of pyelonephritis, preterm birth and low birth weight, so it is always treated.",
    "NICE NG109: for pregnant women with lower UTI, send a midstream urine for culture and susceptibility testing before antibiotics, and give an immediate antibiotic.",
    "First choice: nitrofurantoin 100 mg modified-release twice daily for 7 days (if eGFR is 45 or more), avoided at term because of the risk of neonatal haemolysis. Alternatives depend on culture: amoxicillin (only if culture shows sensitivity) or cefalexin.",
    "Avoid trimethoprim in the first trimester (it is a folate antagonist and is teratogenic) and in women with low folate or on other folate antagonists.",
    "Do a test of cure culture after treatment. Screen for asymptomatic bacteriuria at booking."
  ],
  why:[
    "",
    "UTI in pregnancy must be treated promptly.",
    "Trimethoprim should be avoided in early pregnancy, and pregnant women need 7 days, not 3.",
    "Fluoroquinolones are avoided in pregnancy.",
    "Treatment shouldn't wait for culture in symptomatic pregnant women."
  ],
  key:"UTI in pregnancy: send an MSU first, then nitrofurantoin for 7 days (avoid at term), or cefalexin. Avoid trimethoprim in the first trimester, and do a test of cure.",
  ref:"NICE NG109 Urinary tract infection (lower): antimicrobial prescribing (pregnancy)"
},
{
  topic:"Acute pyelonephritis",
  stem:"A 34-year-old woman has 2 days of fever (38.7°C), rigors, right loin pain and dysuria. She is tolerating oral fluids, isn't pregnant, and is haemodynamically stable with no signs of sepsis. Urine dipstick is positive for nitrites, leukocytes and blood. She has no allergies.",
  lead:"What is the most appropriate antibiotic treatment?",
  options:[
    "Nitrofurantoin for 3 days",
    "Trimethoprim for 3 days",
    "Fosfomycin single dose",
    "No antibiotics",
    "Oral cefalexin (or co-amoxiclav if culture shows sensitivity, or ciprofloxacin per local guidance) for 7-10 days, with a urine culture sent"
  ],
  answer:4,
  explain:[
    "Acute pyelonephritis (upper UTI) causes fever, rigors, loin pain and tenderness, nausea and vomiting, with or without lower urinary symptoms.",
    "NICE NG111: send a midstream urine for culture. Offer an antibiotic: oral first choices are cefalexin (7-10 days), co-amoxiclav (7-10 days, only if culture shows sensitivity), trimethoprim (14 days, only if culture shows sensitivity) or ciprofloxacin (7 days), depending on local resistance.",
    "Use IV antibiotics if the person is severely unwell or can't take oral treatment.",
    "Nitrofurantoin and fosfomycin don't reach adequate levels in kidney tissue, so they aren't used for pyelonephritis.",
    "Refer to hospital if there are signs of sepsis, she can't keep fluids or antibiotics down, or she is pregnant (with a lower threshold). Consider imaging for obstruction if she doesn't improve."
  ],
  why:[
    "Nitrofurantoin doesn't achieve adequate kidney tissue levels.",
    "Three days of trimethoprim is a cystitis regimen. Pyelonephritis needs longer treatment guided by culture.",
    "Fosfomycin is for lower UTI only.",
    "Pyelonephritis needs antibiotics.",
    ""
  ],
  key:"Pyelonephritis: send an MSU and give 7-10 days of oral cefalexin (or ciprofloxacin, or co-amoxiclav or trimethoprim if sensitive). Never nitrofurantoin or fosfomycin. Admit if septic or vomiting.",
  ref:"NICE NG111 Pyelonephritis (acute): antimicrobial prescribing"
},
{
  topic:"Asymptomatic bacteriuria in a catheterised patient",
  stem:"An 84-year-old woman with a long-term urinary catheter lives in a care home. A routine urine dipstick taken by staff is positive for nitrites and leukocytes, and culture grows E. coli. She has no fever, no new confusion, no loin or suprapubic pain and is eating and drinking normally.",
  lead:"What is the most appropriate management?",
  options:[
    "Trimethoprim for 7 days",
    "Change the catheter and give IV antibiotics",
    "Don't treat with antibiotics; avoid routine dipstick testing in catheterised people, and treat only if symptomatic",
    "Start long-term antibiotic prophylaxis",
    "Remove the catheter permanently"
  ],
  answer:2,
  explain:[
    "Bacteriuria is almost universal in long-term catheterised people. Asymptomatic bacteriuria shouldn't be treated with antibiotics.",
    "NICE NG113 (catheter-associated UTI): don't use dipstick tests to diagnose UTI in catheterised people. Diagnose and treat based on symptoms (fever, rigors, new confusion, loin pain, suprapubic pain, haematuria).",
    "Treating asymptomatic bacteriuria drives antimicrobial resistance, C. difficile infection and adverse effects, without benefit (except in pregnancy or before urological procedures with mucosal breach).",
    "For a symptomatic catheter-associated UTI: change the catheter (if in place over 7 days) before taking a culture from the new catheter, then start antibiotics.",
    "Review regularly whether the catheter is still needed."
  ],
  why:[
    "Treating asymptomatic bacteriuria isn't beneficial and promotes resistance.",
    "There is no infection needing treatment.",
    "",
    "Prophylaxis isn't recommended routinely in catheterised people.",
    "The catheter may still be needed. Review its indication rather than removing it reflexively."
  ],
  key:"Don't dipstick or treat asymptomatic bacteriuria in older or catheterised people. Treat catheter-associated UTI only if symptomatic, changing the catheter first.",
  ref:"NICE NG113 Urinary tract infection (catheter-associated); NICE NG109"
},
{
  topic:"Cellulitis: first-line antibiotic",
  stem:"A 56-year-old man has 2 days of a hot, red, swollen, tender area on his left shin with a poorly demarcated edge. He has athlete's foot between his toes. Temperature is 37.9°C, and he is otherwise well with normal observations. He has no penicillin allergy.",
  lead:"What is the most appropriate treatment?",
  options:[
    "Oral clarithromycin",
    "Oral flucloxacillin for 5-7 days, mark the edge of the erythema, treat the athlete's foot, and elevate the leg",
    "IV meropenem",
    "Topical fusidic acid",
    "No antibiotics"
  ],
  answer:1,
  explain:[
    "Cellulitis is a bacterial infection of the dermis and subcutaneous tissue, usually caused by Streptococcus pyogenes or Staphylococcus aureus. Portals of entry include tinea pedis, wounds, ulcers and lymphoedema.",
    "NICE NG141: oral flucloxacillin for 5-7 days is first-line. For penicillin allergy, use clarithromycin, doxycycline or erythromycin (in pregnancy). Infection near the eyes or nose needs co-amoxiclav.",
    "Mark the extent of erythema to monitor progress. Be aware that redness can be less visible on darker skin.",
    "Classify severity (Eron): admit for IV antibiotics if systemically unwell, there is rapid spread, the person is immunocompromised, or necrotising fasciitis or orbital involvement is suspected.",
    "Treat predisposing factors (tinea pedis, oedema, skin care). Consider DVT, which can mimic cellulitis."
  ],
  why:[
    "Clarithromycin is the alternative for penicillin allergy.",
    "",
    "Meropenem is unnecessarily broad.",
    "Topical treatment doesn't reach dermal infection.",
    "Cellulitis needs antibiotics."
  ],
  key:"Cellulitis: oral flucloxacillin for 5-7 days (clarithromycin or doxycycline if penicillin allergic). Mark the edge, treat tinea pedis and elevate. Admit if systemically unwell.",
  ref:"NICE NG141 Cellulitis and erysipelas: antimicrobial prescribing"
},
{
  topic:"Facial cellulitis",
  stem:"A 41-year-old woman has 2 days of a spreading, painful red swelling of her right cheek extending towards the nose, after squeezing a spot. She is afebrile, with normal vision and eye movements, and no proptosis. She has no penicillin allergy.",
  lead:"Which antibiotic is most appropriate?",
  options:[
    "Flucloxacillin alone",
    "Phenoxymethylpenicillin",
    "Topical mupirocin",
    "Oral trimethoprim",
    "Oral co-amoxiclav"
  ],
  answer:4,
  explain:[
    "NICE NG141: for cellulitis near the eyes or nose, offer co-amoxiclav for 7 days. For penicillin allergy, clarithromycin with metronidazole.",
    "Infections of the central face (the 'danger triangle') can spread through valveless facial veins to the cavernous sinus, causing cavernous sinus thrombosis.",
    "Warning signs needing urgent admission: periorbital swelling with proptosis, painful or restricted eye movements, reduced vision, cranial nerve palsies, or systemic illness.",
    "Draw around the erythema to monitor it, and review within 48 hours or sooner if worsening.",
    "Advise against squeezing facial lesions."
  ],
  why:[
    "Flucloxacillin is used for limb cellulitis. Facial infection near the eyes or nose needs broader cover.",
    "Penicillin V is used for streptococcal throat, not facial cellulitis.",
    "Topical treatment is inadequate.",
    "Trimethoprim doesn't cover the usual skin organisms reliably.",
    ""
  ],
  key:"Cellulitis near the eyes or nose: oral co-amoxiclav (clarithromycin plus metronidazole if penicillin allergic). Watch for orbital and cavernous sinus spread.",
  ref:"NICE NG141 Cellulitis and erysipelas: antimicrobial prescribing"
},
{
  topic:"Necrotising fasciitis",
  stem:"A 52-year-old man with type 2 diabetes cut his thigh on a fence 2 days ago. He now has severe pain in the thigh out of proportion to a modest area of redness, which is spreading rapidly. There are dusky purple patches, blisters, crepitus under the skin and an area of numbness. Temperature is 39.1°C, HR 128/min, BP 92/56 mmHg. CK and lactate are raised.",
  lead:"What is the most appropriate management?",
  options:[
    "Oral flucloxacillin and review in 24 hours",
    "Elevate the leg and give analgesia",
    "Immediate surgical exploration and debridement, with broad-spectrum IV antibiotics and resuscitation",
    "MRI of the thigh before any treatment",
    "IV antibiotics alone, with surgery if no improvement in 48 hours"
  ],
  answer:2,
  explain:[
    "Necrotising fasciitis is a rapidly spreading infection of the fascia and subcutaneous tissue. Type 1 is polymicrobial (often in people with diabetes, or the perineum: Fournier's gangrene). Type 2 is monomicrobial group A Streptococcus, sometimes with S. aureus.",
    "Early clues: pain out of proportion to the skin signs, rapid spread, systemic toxicity, tense oedema beyond the erythema, then bullae, skin necrosis, crepitus and anaesthesia of the skin.",
    "It is a surgical emergency. Treat with urgent surgical debridement (often repeated), broad-spectrum IV antibiotics per local guidance (e.g. meropenem or piperacillin-tazobactam plus clindamycin to inhibit toxin production), and sepsis resuscitation in critical care.",
    "Don't delay surgery for imaging. The LRINEC score and imaging may support the diagnosis but can't exclude it.",
    "Mortality is high, and delay to debridement is the key modifiable factor."
  ],
  why:[
    "Oral treatment and delay would be fatal.",
    "Supportive measures don't treat necrotising infection.",
    "",
    "Imaging mustn't delay surgery when clinical suspicion is high.",
    "Antibiotics alone don't penetrate necrotic tissue, and surgery shouldn't be delayed."
  ],
  key:"Pain out of proportion, rapid spread, crepitus, bullae and septic shock suggest necrotising fasciitis: immediate surgical debridement plus broad-spectrum IV antibiotics including clindamycin.",
  ref:"NICE NG141 Cellulitis (referral); standard surgical and infection practice"
},
{
  topic:"Sore throat: FeverPAIN score",
  stem:"A 24-year-old man has had a sore throat for 2 days with a temperature of 38.4°C. He has pus on his tonsils, his tonsils are severely inflamed, and he has no cough or coryza. He came within 3 days of onset. He has no penicillin allergy and is otherwise well.",
  lead:"What is the most appropriate management?",
  options:[
    "Clarithromycin for 14 days",
    "Amoxicillin for 5 days",
    "No antibiotic under any circumstances",
    "Phenoxymethylpenicillin for 5-10 days (immediate prescription), with self-care advice",
    "Admit for IV benzylpenicillin"
  ],
  answer:3,
  explain:[
    "NICE NG84: use FeverPAIN or Centor to assess the likelihood of streptococcal infection. FeverPAIN gives 1 point each for: fever in the past 24 hours, purulence, attendance within 3 days, inflamed tonsils, and no cough or coryza.",
    "He scores 5. FeverPAIN 4-5 (or Centor 3-4): consider an immediate antibiotic or a back-up prescription. FeverPAIN 2-3: no antibiotic or a back-up prescription. FeverPAIN 0-1 (Centor 0-2): no antibiotic.",
    "First choice is phenoxymethylpenicillin for 5-10 days. Clarithromycin or erythromycin (in pregnancy) for penicillin allergy.",
    "Avoid amoxicillin, which can cause a widespread rash if the cause is actually glandular fever (EBV).",
    "Self-care: paracetamol or ibuprofen, fluids, and medicated lozenges. Refer urgently if there are signs of quinsy, epiglottitis or airway compromise."
  ],
  why:[
    "Clarithromycin is for penicillin allergy, and 14 days is excessive.",
    "Amoxicillin risks a rash in EBV infection and isn't the recommended choice.",
    "With FeverPAIN 5, an antibiotic is reasonable.",
    "",
    "He is systemically well, without complications needing admission."
  ],
  key:"Sore throat with FeverPAIN 4-5 (or Centor 3-4): consider immediate or back-up phenoxymethylpenicillin for 5-10 days. Avoid amoxicillin because of the EBV rash risk.",
  ref:"NICE NG84 Sore throat (acute): antimicrobial prescribing"
},
{
  topic:"Infectious mononucleosis",
  stem:"An 18-year-old woman has 1 week of sore throat, fever, fatigue and swollen neck glands. She has exudative tonsillitis, palatal petechiae, tender posterior cervical lymphadenopathy and a palpable spleen tip. Bloods show atypical lymphocytes, and the heterophile antibody (Monospot) test is positive. ALT is 120 U/L.",
  lead:"Which advice is most important?",
  options:[
    "Avoid contact sports and heavy lifting for at least 4-8 weeks because of the risk of splenic rupture",
    "Start amoxicillin for the tonsillitis",
    "Start oral aciclovir",
    "Strict bed rest for 3 months",
    "Start prednisolone routinely"
  ],
  answer:0,
  explain:[
    "Infectious mononucleosis (glandular fever) is caused by Epstein-Barr virus, typically in adolescents and young adults. Features: fever, exudative pharyngitis, posterior cervical lymphadenopathy, palatal petechiae, splenomegaly, hepatitis and fatigue.",
    "Diagnosis: atypical lymphocytes on the blood film, and a heterophile antibody (Monospot) test. This can be falsely negative early or in children, so use EBV serology if needed.",
    "Splenic enlargement makes rupture possible, even with minor trauma. Advise avoiding contact sports and heavy lifting for at least 4-8 weeks.",
    "Management is supportive (fluids, analgesia). Amoxicillin and ampicillin cause a widespread maculopapular rash in most patients. Steroids are only for airway obstruction, severe haemolysis or thrombocytopenia.",
    "Fatigue can persist for weeks to months. Return to normal activity gradually."
  ],
  why:[
    "",
    "Amoxicillin causes a characteristic rash in EBV and isn't indicated for viral tonsillitis.",
    "Aciclovir isn't effective for infectious mononucleosis.",
    "Prolonged bed rest isn't recommended. Return gradually as tolerated.",
    "Steroids are reserved for complications such as airway obstruction."
  ],
  key:"Glandular fever (EBV): supportive care. Avoid contact sport for at least 4-8 weeks (splenic rupture), and avoid amoxicillin (rash). Steroids only for airway compromise.",
  ref:"Standard infectious diseases practice; NICE NG84 (sore throat)"
},
{
  topic:"Clostridioides difficile: first episode",
  stem:"A 78-year-old woman on day 6 of co-amoxiclav for pneumonia develops 6 episodes of watery diarrhoea a day with mild abdominal cramps. Temperature is 37.6°C, WCC 13 × 10⁹/L and creatinine is at her baseline. Stool C. difficile toxin is positive. She also takes omeprazole.",
  lead:"What is the most appropriate treatment?",
  options:[
    "Oral metronidazole as first-line",
    "Loperamide to reduce stool frequency",
    "Oral vancomycin 125 mg four times daily for 10 days, review the co-amoxiclav (stop if possible) and the PPI, and isolate",
    "IV vancomycin",
    "Faecal microbiota transplant as first-line"
  ],
  answer:2,
  explain:[
    "C. difficile infection is caused by toxin-producing C. difficile, usually after antibiotics (especially clindamycin, cephalosporins, co-amoxiclav and fluoroquinolones). PPIs increase the risk.",
    "NICE NG199: review existing antibiotics and stop them unless essential. Review PPIs and other drugs (e.g. laxatives).",
    "First episode: oral vancomycin 125 mg four times daily for 10 days. Second line: oral fidaxomicin. Further options for life-threatening infection: high-dose oral vancomycin plus IV metronidazole, with urgent specialist and surgical review.",
    "Recurrence within 12 weeks: fidaxomicin. Consider faecal microbiota transplant for 2 or more recurrences.",
    "Infection control: side room isolation, gloves and aprons, and hand washing with soap and water (alcohol gel doesn't kill spores). Avoid antimotility agents."
  ],
  why:[
    "Metronidazole is no longer recommended as first-line by NICE.",
    "Antimotility drugs risk toxic megacolon.",
    "",
    "IV vancomycin doesn't reach the colon. Oral vancomycin is needed.",
    "FMT is for recurrent infection."
  ],
  key:"First C. difficile episode: oral vancomycin 125 mg four times daily for 10 days, stop culprit antibiotics and review PPIs, isolate, and use soap and water. Fidaxomicin second-line or for recurrence.",
  ref:"NICE NG199 Clostridioides difficile infection: antimicrobial prescribing (2021)"
},
{
  topic:"Life-threatening C. difficile infection",
  stem:"A 72-year-old man with C. difficile infection becomes hypotensive (BP 86/50 mmHg) with a distended, tender abdomen and reduced stool output. WCC is 28 × 10⁹/L, lactate 4.2 mmol/L and creatinine has doubled. Abdominal X-ray shows a dilated colon (transverse colon 8 cm).",
  lead:"What is the most appropriate management?",
  options:[
    "Oral vancomycin (high dose) plus IV metronidazole, with urgent senior, critical care and surgical review (possible colectomy)",
    "Loperamide and oral fluids",
    "Oral metronidazole alone",
    "Faecal microbiota transplant today as sole treatment",
    "Colonoscopy to confirm the diagnosis"
  ],
  answer:0,
  explain:[
    "Severe or life-threatening C. difficile: hypotension, shock, ileus, toxic megacolon, marked leucocytosis, rising creatinine and raised lactate.",
    "NICE NG199: for life-threatening infection, offer oral vancomycin (high dose, e.g. 500 mg four times daily, via NG tube if needed) with IV metronidazole, with urgent specialist advice including surgical review.",
    "Toxic megacolon (colonic dilatation over 6 cm) risks perforation. Subtotal colectomy may be lifesaving.",
    "Ileus reduces delivery of oral drugs to the colon. Rectal vancomycin is sometimes used, per specialist advice.",
    "Resuscitate with fluids, monitor in critical care, stop other antibiotics where possible, and avoid antimotility drugs and opioids."
  ],
  why:[
    "",
    "Antimotility drugs worsen toxic megacolon.",
    "Oral metronidazole alone is inadequate for life-threatening disease.",
    "FMT isn't a sole treatment for fulminant colitis with megacolon.",
    "Colonoscopy risks perforation in toxic megacolon."
  ],
  key:"Life-threatening C. difficile (shock, ileus, megacolon): high-dose oral vancomycin plus IV metronidazole, critical care, and urgent surgical review for colectomy.",
  ref:"NICE NG199 Clostridioides difficile infection: antimicrobial prescribing"
},
{
  topic:"Malaria in a returning traveller",
  stem:"A 29-year-old man returned from visiting family in Nigeria 10 days ago. He didn't take malaria prophylaxis. He has fever with rigors, headache, myalgia and diarrhoea. He is alert and haemodynamically stable. Platelets are 82 × 10⁹/L and bilirubin is mildly raised.",
  lead:"What is the most appropriate first investigation?",
  options:[
    "Blood cultures alone",
    "Stool culture alone",
    "HIV test alone",
    "Thick and thin blood films (with a rapid diagnostic antigen test), repeated over 3 days if initially negative",
    "Dengue serology alone"
  ],
  answer:3,
  explain:[
    "Fever in a traveller returning from a malaria-endemic area is malaria until proven otherwise. Plasmodium falciparum from sub-Saharan Africa is the most dangerous.",
    "Symptoms are non-specific: fever, rigors, headache, myalgia and GI upset. Thrombocytopenia and raised bilirubin are common.",
    "UK guidelines: test urgently with thick films (sensitivity) and thin films (species and parasitaemia), plus a rapid diagnostic antigen test. If negative, repeat at 12-24 hourly intervals for a total of 3 tests.",
    "Also do FBC, U&E, LFTs, glucose, blood cultures, and an HIV test, and consider dengue, typhoid and viral haemorrhagic fevers (with infection control) depending on the destination and incubation.",
    "People visiting friends and relatives (VFR travellers) are at particular risk because they often don't take prophylaxis."
  ],
  why:[
    "Blood cultures are useful but don't diagnose malaria.",
    "Diarrhoea is common in malaria. Stool culture shouldn't take priority.",
    "HIV testing is important but doesn't address the urgent possibility of malaria.",
    "",
    "Dengue is a differential, but malaria must be excluded first."
  ],
  key:"Fever after travel to a malarious area is malaria until proven otherwise: thick and thin films plus a rapid antigen test, repeated 3 times if negative.",
  ref:"UK malaria treatment guidelines (Lalloo et al.); UKHSA"
},
{
  topic:"Severe falciparum malaria",
  stem:"A 34-year-old woman returned from Ghana 2 weeks ago and has P. falciparum malaria with 6% parasitaemia. She is drowsy (GCS 13), with glucose 3.1 mmol/L, creatinine 260 µmol/L and haemoglobin 72 g/L.",
  lead:"What is the most appropriate antimalarial treatment?",
  options:[
    "Oral chloroquine",
    "Oral artemether-lumefantrine",
    "Oral primaquine",
    "Oral doxycycline alone",
    "IV artesunate, with critical care support, then a full course of oral artemisinin combination therapy once improving"
  ],
  answer:4,
  explain:[
    "Severe falciparum malaria includes: impaired consciousness or seizures (cerebral malaria), parasitaemia above 2%, hypoglycaemia, acidosis, AKI, severe anaemia, ARDS or pulmonary oedema, shock, DIC and haemoglobinuria.",
    "Treatment: IV artesunate as soon as possible (quinine IV if unavailable), with critical care management. Once the patient can take oral medicines and parasitaemia is below 1%, complete treatment with an oral artemisinin combination therapy (e.g. artemether-lumefantrine).",
    "Correct hypoglycaemia (worsened by quinine) and monitor for complications. Watch for delayed haemolysis after artesunate.",
    "Uncomplicated falciparum malaria: oral artemether-lumefantrine (or another ACT). Non-falciparum (vivax, ovale): chloroquine or an ACT, then primaquine to clear liver hypnozoites, after a G6PD test.",
    "Malaria is notifiable."
  ],
  why:[
    "Chloroquine resistance is widespread in falciparum, and oral treatment is inadequate in severe disease.",
    "Oral ACT is for uncomplicated malaria or follow-on treatment.",
    "Primaquine treats vivax and ovale hypnozoites, not falciparum blood stages.",
    "Doxycycline is an adjunct or prophylaxis, not sole treatment.",
    ""
  ],
  key:"Severe falciparum malaria (impaired consciousness, parasitaemia above 2%, hypoglycaemia, AKI, severe anaemia): IV artesunate and critical care, then oral ACT.",
  ref:"UK malaria treatment guidelines (Lalloo et al.); WHO malaria guidelines"
},
{
  topic:"Active pulmonary tuberculosis",
  stem:"A 34-year-old man who moved to the UK from Pakistan 2 years ago has 2 months of productive cough, night sweats, fever and 6 kg of weight loss. Chest X-ray shows right upper lobe cavitation. Sputum smears are positive for acid-fast bacilli, and PCR detects M. tuberculosis without rifampicin resistance. HIV test is negative.",
  lead:"What is the standard treatment regimen?",
  options:[
    "Isoniazid alone for 9 months",
    "Rifampicin, isoniazid (with pyridoxine), pyrazinamide and ethambutol for 2 months, then rifampicin and isoniazid for 4 more months",
    "Clarithromycin and ethambutol for 12 months",
    "Rifampicin and isoniazid for 3 months",
    "Streptomycin injections for 6 weeks"
  ],
  answer:1,
  explain:[
    "NICE NG33: for active TB without CNS involvement, give isoniazid (with pyridoxine), rifampicin, pyrazinamide and ethambutol for 2 months (initial phase), then isoniazid and rifampicin for a further 4 months. CNS TB needs 12 months in total (with corticosteroids).",
    "Use directly observed or video-observed therapy where adherence is a concern. Before starting, check LFTs, renal function, visual acuity and colour vision (ethambutol), and test for HIV, hepatitis B and C.",
    "Side effects: rifampicin (orange secretions, enzyme induction that reduces contraceptive effectiveness, hepatitis), isoniazid (peripheral neuropathy, prevented with pyridoxine; hepatitis), pyrazinamide (hepatitis, gout), ethambutol (optic neuritis).",
    "TB is notifiable. Arrange contact tracing through the TB service. Infectious pulmonary TB needs isolation (side room, respiratory precautions) until treated for 2 weeks and improving.",
    "Rifampicin resistance on PCR suggests multidrug-resistant TB, which needs specialist regimens."
  ],
  why:[
    "Monotherapy causes resistance and isn't used for active TB.",
    "",
    "Clarithromycin and ethambutol are used for non-tuberculous mycobacteria (e.g. MAC), not M. tuberculosis.",
    "Three months of rifampicin and isoniazid is a regimen for latent TB.",
    "Streptomycin isn't standard first-line therapy."
  ],
  key:"Active TB: RIPE (rifampicin, isoniazid with pyridoxine, pyrazinamide, ethambutol) for 2 months, then RI for 4 months (12 months total for CNS TB). Notify, contact-trace, and check eyes and LFTs.",
  ref:"NICE NG33 Tuberculosis"
},
{
  topic:"Latent TB infection",
  stem:"A 28-year-old healthcare assistant is a close household contact of her partner, who has smear-positive pulmonary TB. She has no symptoms, and her chest X-ray is normal. Her interferon-gamma release assay (IGRA) is positive. LFTs are normal, and she isn't pregnant.",
  lead:"What is the most appropriate management?",
  options:[
    "No treatment, as she has no symptoms",
    "Full 6-month RIPE regimen",
    "BCG vaccination now",
    "Repeat chest X-ray in 5 years",
    "Treatment for latent TB: 3 months of isoniazid (with pyridoxine) and rifampicin, or 6 months of isoniazid (with pyridoxine)"
  ],
  answer:4,
  explain:[
    "Latent TB infection: a positive IGRA or Mantoux test without clinical, radiological or microbiological evidence of active disease. It isn't infectious, but it can reactivate.",
    "Exclude active TB first (symptoms, chest X-ray, and sputum if any symptoms).",
    "NICE NG33: offer treatment to people aged 18-65 with latent TB (e.g. close contacts or new entrants from high-incidence countries): 3 months of isoniazid (with pyridoxine) plus rifampicin, or 6 months of isoniazid (with pyridoxine). Choose based on drug interactions, hepatotoxicity risk and adherence.",
    "Before starting, check LFTs and test for HIV, hepatitis B and C. Warn about rifampicin interactions (e.g. hormonal contraception).",
    "BCG isn't given to people with a positive IGRA or established infection."
  ],
  why:[
    "Treatment reduces the risk of reactivation, especially after recent infection.",
    "RIPE is for active disease.",
    "BCG isn't given after TB infection.",
    "Surveillance alone is less effective than treatment for a recent contact.",
    ""
  ],
  key:"Latent TB (positive IGRA, normal chest X-ray, no symptoms) in adults aged 18-65: 3 months of isoniazid plus rifampicin, or 6 months of isoniazid, with pyridoxine and LFT checks.",
  ref:"NICE NG33 Tuberculosis (latent TB)"
},
{
  topic:"Primary HIV infection (seroconversion)",
  stem:"A 26-year-old man has 1 week of fever, sore throat, a widespread maculopapular rash on his trunk, mouth ulcers, myalgia and diarrhoea. He has tender generalised lymphadenopathy. He had condomless anal sex with a new male partner 3 weeks ago. A Monospot test is negative.",
  lead:"What is the most appropriate investigation?",
  options:[
    "Repeat Monospot in 2 weeks",
    "Throat swab for streptococcus only",
    "Syphilis serology alone",
    "A fourth-generation HIV test (antibody plus p24 antigen), along with other STI screening including syphilis",
    "No investigation; reassure that it is a viral illness"
  ],
  answer:3,
  explain:[
    "Primary HIV infection (seroconversion illness) occurs 2-6 weeks after exposure in many people. It is a glandular fever-like illness with fever, sore throat, a maculopapular rash, mucosal ulcers, lymphadenopathy, myalgia and diarrhoea, and sometimes aseptic meningitis.",
    "Test with a fourth-generation assay (HIV antibody plus p24 antigen), which detects most infections from about 4 weeks (window period up to 45 days). If negative but suspicion is high, repeat it and consider an HIV RNA viral load.",
    "Viral load is very high in primary infection, so the person is highly infectious. Early ART is recommended.",
    "BHIVA guidance: offer HIV testing routinely to everyone with an indicator condition or illness, and in areas of high prevalence.",
    "Also screen for syphilis, hepatitis B and C, gonorrhoea and chlamydia, and arrange partner notification through sexual health services."
  ],
  why:[
    "A negative Monospot with this exposure history should prompt HIV testing.",
    "A throat swab doesn't explain the rash, ulcers, lymphadenopathy and risk exposure.",
    "Syphilis should be tested for too, but HIV seroconversion is the key diagnosis to exclude.",
    "",
    "Missing primary HIV delays treatment and risks onward transmission."
  ],
  key:"A glandular fever-like illness with rash and mucosal ulcers 2-6 weeks after a risk exposure suggests HIV seroconversion: test with a fourth-generation (antibody plus p24) assay and screen for other STIs.",
  ref:"BHIVA/BASHH UK national guidelines for HIV testing"
},
{
  topic:"HIV post-exposure prophylaxis",
  stem:"A 31-year-old nurse sustains a deep needlestick injury with a hollow-bore needle used on a patient known to have HIV. The patient isn't currently on antiretroviral therapy and has a detectable viral load. The injury happened 1 hour ago. The nurse has encouraged bleeding and washed the wound.",
  lead:"What is the most appropriate management for the nurse?",
  options:[
    "No action, as the risk of transmission is negligible",
    "Start HIV post-exposure prophylaxis as soon as possible (ideally within hours, and no later than 72 hours) for 28 days, with baseline testing and occupational health follow-up",
    "Wait for the nurse's own HIV test result before deciding",
    "Start PEP only if symptoms of seroconversion develop",
    "Give hepatitis B immunoglobulin only"
  ],
  answer:1,
  explain:[
    "First aid: encourage bleeding, wash with soap and running water (don't scrub or suck), and report the injury immediately.",
    "The risk of HIV transmission after a percutaneous injury from an HIV-positive source with a detectable viral load is about 1 in 300. PEP reduces it substantially.",
    "PEP (e.g. a 28-day course of antiretrovirals, per UK guidance) should start as soon as possible, ideally within 24 hours and no later than 72 hours. BHIVA advises that PEP isn't needed if the source is on ART with a confirmed undetectable viral load.",
    "Take baseline bloods (HIV, hepatitis B and C) from the healthcare worker, and assess hepatitis B immunity, giving vaccination or immunoglobulin as needed. Follow up with HIV testing at 12 weeks (or per current guidance) and hepatitis C testing.",
    "Advise safer sex and avoiding blood donation until follow-up is complete."
  ],
  why:[
    "A deep hollow-needle injury from a viraemic source carries a significant risk.",
    "",
    "PEP is most effective when started early. Delaying for results loses efficacy.",
    "Waiting for symptoms is far too late.",
    "Hepatitis B management is separate and doesn't address HIV risk."
  ],
  key:"Needlestick from an HIV-positive source with detectable viral load: start PEP as soon as possible (within 72 hours) for 28 days. Not needed if the source is on ART with an undetectable viral load.",
  ref:"BHIVA/BASHH UK guideline for the use of HIV post-exposure prophylaxis (2021)"
},
{
  topic:"Pneumocystis pneumonia in HIV",
  stem:"A 39-year-old man with newly diagnosed HIV (CD4 count 60 cells/mm³) has 3 weeks of progressive dry cough and breathlessness on exertion, with fever. His resting SpO2 is 94%, falling to 85% on walking. PaO2 on air is 8.6 kPa. Chest X-ray shows bilateral perihilar interstitial shadowing.",
  lead:"What is the most appropriate treatment?",
  options:[
    "High-dose co-trimoxazole, plus oral prednisolone because of the low PaO2",
    "Amoxicillin and clarithromycin",
    "Fluconazole",
    "Ganciclovir",
    "Start antiretroviral therapy today and give no specific treatment"
  ],
  answer:0,
  explain:[
    "Pneumocystis jirovecii pneumonia (PCP) occurs with CD4 counts below 200 cells/mm³. It causes subacute dry cough, exertional breathlessness and fever, with desaturation on exertion and bilateral interstitial or perihilar changes (the X-ray can be normal). Pneumothorax is a complication.",
    "Diagnosis: induced sputum or bronchoalveolar lavage for PCR or immunofluorescence. Beta-D-glucan supports the diagnosis.",
    "Treatment: high-dose co-trimoxazole for 21 days. Add corticosteroids if PaO2 is below 9.3 kPa (moderate to severe disease), which reduces mortality.",
    "Start ART, usually within about 2 weeks of starting PCP treatment (BHIVA), and watch for immune reconstitution.",
    "Primary prophylaxis with co-trimoxazole is given when the CD4 count is below 200 cells/mm³."
  ],
  why:[
    "",
    "Standard CAP antibiotics don't treat Pneumocystis.",
    "Pneumocystis is a fungus, but it doesn't respond to fluconazole.",
    "Ganciclovir treats CMV.",
    "ART alone won't treat active PCP, and starting it the same day can risk IRIS."
  ],
  key:"PCP (CD4 below 200, exertional desaturation, perihilar shadowing): high-dose co-trimoxazole for 21 days plus steroids if PaO2 is below 9.3 kPa. Give co-trimoxazole prophylaxis when CD4 is below 200.",
  ref:"BHIVA guidelines on opportunistic infection in HIV"
},
{
  topic:"Chickenpox exposure in pregnancy",
  stem:"A 27-year-old woman at 16 weeks of pregnancy spent 3 hours with her nephew, who developed a chickenpox rash the next day. She can't remember having chickenpox. She is well, with no rash.",
  lead:"What is the most appropriate management?",
  options:[
    "Reassure, as chickenpox doesn't affect pregnancy",
    "Give the varicella vaccine now",
    "Check her varicella zoster IgG urgently; if non-immune, offer oral antiviral prophylaxis (aciclovir or valaciclovir) from day 7 to day 14 after exposure",
    "Start IV aciclovir immediately",
    "Advise termination of pregnancy"
  ],
  answer:2,
  explain:[
    "Varicella in pregnancy can cause severe maternal pneumonia. Infection before 28 weeks carries a small risk of fetal varicella syndrome (limb hypoplasia, skin scarring, eye and neurological defects). Infection near delivery risks severe neonatal varicella.",
    "Significant exposure (e.g. household contact or 15 minutes or more face to face) in a woman without a definite history of chickenpox needs urgent VZV IgG testing.",
    "UKHSA guidance: if non-immune, offer oral aciclovir or valaciclovir from day 7 to day 14 after exposure. Varicella zoster immunoglobulin is now reserved for specific situations, e.g. when antivirals are unsuitable.",
    "If she develops chickenpox, give oral aciclovir within 24 hours of the rash if she is over 20 weeks (consider it earlier), and refer urgently if there are respiratory symptoms or other features of severe disease.",
    "Live varicella vaccine is contraindicated in pregnancy. Offer it postpartum to non-immune women."
  ],
  why:[
    "Varicella in pregnancy carries maternal and fetal risks.",
    "Live vaccines are contraindicated in pregnancy.",
    "",
    "IV aciclovir is for established severe varicella, not prophylaxis in a well woman.",
    "Exposure isn't an indication for termination."
  ],
  key:"Chickenpox exposure in pregnancy: check VZV IgG urgently. If non-immune, give oral aciclovir or valaciclovir from day 7 to 14 after exposure (UKHSA). Never give the live vaccine in pregnancy.",
  ref:"UKHSA Guidelines on post-exposure prophylaxis for varicella; RCOG Green-top Guideline 13 (chickenpox in pregnancy)"
}
]);
