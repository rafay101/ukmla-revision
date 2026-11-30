addBatch("Oncology", [
{
  topic:"Tumour lysis syndrome",
  stem:"A 22-year-old man with newly diagnosed Burkitt lymphoma and a high tumour burden started chemotherapy 36 hours ago. He now has reduced urine output, muscle cramps and palpitations. Potassium is 6.6 mmol/L, phosphate 2.9 mmol/L, urate markedly raised, calcium 1.82 mmol/L, and creatinine has doubled.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Hypercalcaemia of malignancy",
    "SIADH",
    "Tumour lysis syndrome",
    "Neutropenic sepsis",
    "Rhabdomyolysis from statins"
  ],
  answer:2,
  explain:[
    "Tumour lysis syndrome (TLS) is rapid tumour cell breakdown releasing intracellular contents, usually after starting treatment for highly proliferative tumours (Burkitt lymphoma, ALL, AML, high-grade lymphomas) with a large tumour burden.",
    "Biochemistry: hyperkalaemia, hyperphosphataemia, hyperuricaemia and secondary hypocalcaemia (calcium phosphate precipitation). Complications: AKI, arrhythmias, seizures, tetany.",
    "Prevention: risk-stratify. Give aggressive IV hydration. Use allopurinol for intermediate risk, and rasburicase (recombinant urate oxidase, which is contraindicated in G6PD deficiency) for high risk or established TLS.",
    "Treatment: fluids, treat hyperkalaemia (calcium gluconate, insulin and glucose), rasburicase, avoid calcium supplementation unless symptomatic (precipitation risk), monitor electrolytes frequently, and haemodialysis for refractory cases.",
    "Cairo-Bishop criteria define laboratory and clinical TLS."
  ],
  why:[
    "Calcium is low, not high.",
    "SIADH causes hyponatraemia.",
    "",
    "There is no fever or neutropenia described.",
    "The context is chemotherapy for a high-burden lymphoma."
  ],
  key:"After starting chemotherapy for a bulky, rapidly dividing tumour: high potassium, phosphate and urate, low calcium and AKI mean tumour lysis syndrome. Prevent with fluids plus allopurinol or rasburicase (avoid rasburicase in G6PD deficiency).",
  ref:"BSH guideline on the management of tumour lysis syndrome"
},
{
  topic:"Immune checkpoint inhibitor colitis",
  stem:"A 61-year-old woman with metastatic melanoma on pembrolizumab plus ipilimumab has 4 days of watery diarrhoea (8 stools a day above baseline) with abdominal pain and some blood. Stool cultures and C. difficile toxin are negative.",
  lead:"What is the most appropriate management?",
  options:[
    "Withhold immunotherapy, admit, and start IV methylprednisolone (1-2 mg/kg), with infliximab or vedolizumab if no response",
    "Continue immunotherapy and give loperamide",
    "Oral antibiotics only",
    "Increase the immunotherapy dose",
    "Reassure, as diarrhoea is expected"
  ],
  answer:0,
  explain:[
    "Immune checkpoint inhibitors (anti-PD-1 such as pembrolizumab and nivolumab, anti-PD-L1, and anti-CTLA-4 such as ipilimumab) cause immune-related adverse events (irAEs) that can affect any organ: colitis, hepatitis, pneumonitis, endocrinopathies, dermatitis, nephritis, myocarditis and neurological toxicity.",
    "Colitis grading (CTCAE): grade 3 means an increase of 7 or more stools a day above baseline, severe symptoms or hospitalisation needed.",
    "Grade 3-4 colitis: withhold the checkpoint inhibitor, admit, give IV methylprednisolone 1-2 mg/kg/day, and exclude infection. If there is no response in 48-72 hours, give infliximab (or vedolizumab).",
    "Grade 1: continue with close monitoring and loperamide only after excluding infection. Grade 2: withhold and give oral prednisolone 0.5-1 mg/kg.",
    "Contact the acute oncology team. Taper steroids over 4-6 weeks or more. PCP prophylaxis with prolonged high-dose steroids."
  ],
  why:[
    "",
    "Severe colitis needs immunotherapy withheld and steroids. Loperamide may mask severity.",
    "This isn't infective, and cultures are negative.",
    "Increasing the dose worsens toxicity.",
    "Severe immune colitis can perforate and must be treated."
  ],
  key:"Checkpoint inhibitor colitis grade 3 or above (7 or more extra stools a day): withhold immunotherapy, IV methylprednisolone, then infliximab if steroid-refractory. Exclude infection, and involve acute oncology.",
  ref:"ESMO / ASCO guidelines on management of immune-related adverse events"
},
{
  topic:"Immunotherapy-related hypophysitis",
  stem:"A 58-year-old man on ipilimumab for metastatic melanoma has 2 weeks of severe headache, fatigue, nausea and dizziness on standing. Sodium is 128 mmol/L. His 9 am cortisol and ACTH are low. TSH is low with low free T4. MRI shows an enlarged pituitary.",
  lead:"What is the most likely diagnosis and immediate treatment?",
  options:[
    "Primary hypothyroidism; levothyroxine first",
    "Brain metastasis; whole-brain radiotherapy",
    "SIADH; fluid restriction",
    "Migraine; triptan",
    "Immune checkpoint inhibitor hypophysitis; start hydrocortisone first (before levothyroxine), with endocrinology input"
  ],
  answer:4,
  explain:[
    "Hypophysitis is a characteristic immune-related adverse event of anti-CTLA-4 therapy (ipilimumab), and less often of anti-PD-1 therapy. It presents with headache, fatigue and hypopituitarism (secondary adrenal insufficiency, central hypothyroidism, hypogonadism).",
    "Diagnosis: low ACTH and cortisol, low TSH with low T4 (central pattern), low gonadotrophins, and pituitary enlargement on MRI.",
    "Treatment: replace glucocorticoids first (hydrocortisone, with stress or high doses if severe or in crisis), then thyroxine. Starting thyroxine first can precipitate adrenal crisis. Give sick day rules and a steroid card.",
    "Endocrinopathies are often permanent, needing lifelong replacement. Immunotherapy can often continue once replacement is established.",
    "Other immune-related endocrinopathies: thyroiditis (transient thyrotoxicosis, then hypothyroidism), primary adrenalitis, and immune-mediated type 1 diabetes (which can present with DKA)."
  ],
  why:[
    "TSH is low, so this is central, not primary. Thyroxine before hydrocortisone risks crisis.",
    "MRI shows pituitary enlargement, not metastasis.",
    "Hyponatraemia here relates to cortisol deficiency.",
    "Hormonal deficiencies explain the features.",
    ""
  ],
  key:"Ipilimumab plus headache plus low ACTH, cortisol, TSH and T4 with pituitary enlargement means hypophysitis: hydrocortisone first, then thyroxine. Often a permanent deficiency.",
  ref:"Society for Endocrinology endocrine emergency guidance on checkpoint inhibitor toxicity; ESMO irAE guidelines"
},
{
  topic:"Chemotherapy extravasation",
  stem:"During a peripheral IV infusion of a vesicant chemotherapy drug, a patient reports burning pain at the cannula site, and the nurse notes swelling around it.",
  lead:"What is the most appropriate immediate action?",
  options:[
    "Flush the cannula with saline and continue the infusion",
    "Stop the infusion, leave the cannula in place and try to aspirate residual drug, then remove it; mark the area, elevate the limb, follow the specific extravasation protocol (e.g. warm or cold compress, antidote), document and refer to plastics if needed",
    "Remove the cannula immediately and apply a tight bandage",
    "Ignore it, as minor discomfort is expected",
    "Inject saline into the area"
  ],
  answer:1,
  explain:[
    "Extravasation is leakage of drug from a vein into surrounding tissue. Vesicants (e.g. anthracyclines such as doxorubicin, vinca alkaloids such as vincristine, and some others) can cause severe tissue necrosis.",
    "Immediate management: stop the infusion, keep the cannula in, try to aspirate as much drug as possible through it, then remove it. Mark the affected area, elevate the limb, and give analgesia.",
    "Follow the drug-specific protocol: cold compresses for anthracyclines (with dexrazoxane as an antidote within 6 hours for anthracyclines), and warm compresses with hyaluronidase for vinca alkaloids.",
    "Document, report as an incident, and arrange follow-up. Refer to plastic surgery early for significant vesicant extravasation (washout may be needed).",
    "Prevention: central venous access for vesicant infusions where appropriate, cannulas in good sites (avoiding the hand dorsum and joints), and close monitoring."
  ],
  why:[
    "Continuing the infusion worsens tissue injury.",
    "",
    "The cannula is used first to aspirate the drug, and tight bandages are harmful.",
    "Extravasation can cause necrosis.",
    "Injecting saline isn't the standard first step."
  ],
  key:"Extravasation: stop, aspirate through the cannula, then remove it, elevate, and follow the drug-specific protocol (cold plus dexrazoxane for anthracyclines, warm plus hyaluronidase for vinca alkaloids). Refer to plastics.",
  ref:"UK Oncology Nursing Society / local extravasation guidance"
},
{
  topic:"Tumour markers",
  stem:"A 27-year-old man has had a radical orchidectomy for a non-seminomatous germ cell tumour. The team wants to monitor for relapse.",
  lead:"Which serum tumour markers are most useful for monitoring?",
  options:[
    "CA125",
    "CA19-9",
    "CEA alone",
    "Alpha-fetoprotein (AFP), beta-hCG and LDH",
    "PSA"
  ],
  answer:3,
  explain:[
    "Tumour markers are mostly used for monitoring treatment response and relapse, rather than screening or diagnosis, because they lack sensitivity and specificity.",
    "Germ cell tumours: AFP (raised in yolk sac elements, non-seminomatous; it is never raised in pure seminoma), beta-hCG (choriocarcinoma, and some seminomas), and LDH (tumour burden).",
    "Other markers: CA125 (ovarian, also raised in endometriosis, pregnancy and ascites), CA19-9 (pancreatic and biliary), CEA (colorectal, monitoring after resection), AFP (hepatocellular carcinoma), PSA (prostate), CA15-3 (breast), calcitonin (medullary thyroid), thyroglobulin (differentiated thyroid cancer after thyroidectomy), and chromogranin A (neuroendocrine).",
    "Interpret marker trends rather than single values.",
    "Markers can be raised by benign conditions, causing false positives."
  ],
  why:[
    "CA125 is for ovarian cancer.",
    "CA19-9 is for pancreatic and biliary cancer.",
    "CEA is for colorectal cancer.",
    "",
    "PSA is for prostate cancer."
  ],
  key:"Germ cell tumours: AFP, hCG and LDH (AFP is never raised in pure seminoma). CA125 for ovary, CA19-9 for pancreas, CEA for colorectal, AFP for HCC, calcitonin for medullary thyroid.",
  ref:"ESMO testicular cancer guidelines; general oncology"
},
{
  topic:"ECOG performance status",
  stem:"A 68-year-old woman with metastatic lung cancer is assessed before considering chemotherapy. She is capable of all self-care but unable to carry out any work activities. She is up and about for more than 50% of waking hours.",
  lead:"What is her ECOG (WHO) performance status?",
  options:[
    "0",
    "1",
    "3",
    "2",
    "4"
  ],
  answer:3,
  explain:[
    "ECOG (WHO) performance status. 0: fully active, able to carry on all pre-disease activity without restriction. 1: restricted in strenuous activity but ambulatory and able to do light work. 2: ambulatory and capable of all self-care but unable to work, up and about more than 50% of waking hours.",
    "3: capable of only limited self-care, confined to a bed or chair more than 50% of waking hours. 4: completely disabled, unable to do any self-care, totally confined to a bed or chair. 5: dead.",
    "Performance status strongly predicts tolerance of and benefit from systemic anticancer therapy. Many chemotherapy regimens and trials need a PS of 0-1 (sometimes 2).",
    "Patients with PS 3-4 usually gain little from chemotherapy and may be better served by best supportive and palliative care (although targeted therapies may still help some).",
    "The Karnofsky Performance Status is an alternative 0-100 scale."
  ],
  why:[
    "PS 0 is fully active.",
    "PS 1 can do light work.",
    "PS 3 is in a bed or chair more than 50% of the time.",
    "",
    "PS 4 is completely disabled."
  ],
  key:"ECOG: 0 fully active; 1 light work; 2 self-caring, can't work, up more than 50% of the day; 3 limited self-care, in a bed or chair more than 50%; 4 bedbound. PS guides fitness for treatment.",
  ref:"ECOG / WHO performance status scale"
},
{
  topic:"Trastuzumab cardiotoxicity",
  stem:"A 52-year-old woman with HER2-positive early breast cancer is to start adjuvant trastuzumab after chemotherapy that included an anthracycline.",
  lead:"What monitoring is most important during trastuzumab treatment?",
  options:[
    "Monthly chest X-ray",
    "Cardiac function assessment (echocardiography or MUGA for LVEF) at baseline and regularly (e.g. every 3 months) during treatment",
    "Weekly LFTs",
    "Daily blood glucose",
    "Annual audiometry"
  ],
  answer:1,
  explain:[
    "Trastuzumab (a monoclonal antibody against HER2) improves survival in HER2-positive breast cancer.",
    "Its main toxicity is cardiac dysfunction (a reduced LVEF, heart failure), which is usually reversible on stopping (type II, unlike anthracycline damage). The risk is higher after anthracyclines, and with older age, hypertension and pre-existing cardiac disease.",
    "Monitor LVEF (echocardiography or MUGA) at baseline and about every 3 months during treatment. Withhold trastuzumab if LVEF falls significantly, and start heart failure treatment (ACE inhibitor and beta-blocker) with cardio-oncology input.",
    "Anthracyclines (doxorubicin, epirubicin) cause dose-dependent, often irreversible cardiomyopathy (type I). Track the cumulative lifetime dose.",
    "Other drug toxicities: cisplatin (nephrotoxicity, ototoxicity, neuropathy), bleomycin (pulmonary fibrosis), vincristine (peripheral neuropathy), cyclophosphamide (haemorrhagic cystitis, prevented with mesna), and 5-FU (coronary vasospasm, and severe toxicity with DPD deficiency)."
  ],
  why:[
    "A chest X-ray doesn't monitor cardiac function.",
    "",
    "LFTs aren't the key monitoring.",
    "Glucose isn't the main concern.",
    "Ototoxicity is a cisplatin issue."
  ],
  key:"Trastuzumab means LVEF monitoring (echo or MUGA) at baseline and every 3 months, because cardiotoxicity is usually reversible. Anthracyclines cause cumulative, irreversible cardiomyopathy.",
  ref:"ESC cardio-oncology guidelines (2022); NICE breast cancer guidance"
},
{
  topic:"Chemotherapy drug toxicities: bleomycin",
  stem:"A 32-year-old man treated with BEP chemotherapy (bleomycin, etoposide, cisplatin) for testicular cancer develops progressive breathlessness, dry cough and fine basal crackles. Chest CT shows basal interstitial fibrosis, and TLCO is reduced.",
  lead:"Which drug is most likely responsible?",
  options:[
    "Bleomycin",
    "Etoposide",
    "Cisplatin",
    "Vincristine",
    "Cyclophosphamide"
  ],
  answer:0,
  explain:[
    "Bleomycin causes dose-related pulmonary toxicity (pneumonitis progressing to fibrosis). Risk factors: cumulative dose, older age, renal impairment, smoking, chest radiotherapy, and high inspired oxygen concentrations (including during later anaesthesia).",
    "Monitor lung function (TLCO) during treatment. Stop bleomycin if toxicity develops, and consider corticosteroids.",
    "Patients who have had bleomycin should tell anaesthetists, because high FiO2 can precipitate lung toxicity years later.",
    "Other toxicities: cisplatin (nephrotoxicity, ototoxicity, peripheral neuropathy, hypomagnesaemia), etoposide (myelosuppression, alopecia), vincristine (peripheral and autonomic neuropathy, constipation), cyclophosphamide (haemorrhagic cystitis), methotrexate (pneumonitis, mucositis, myelosuppression) and busulfan (pulmonary fibrosis).",
    "Amiodarone, nitrofurantoin and methotrexate are other drug causes of lung fibrosis."
  ],
  why:[
    "",
    "Etoposide mainly causes myelosuppression.",
    "Cisplatin causes nephrotoxicity, ototoxicity and neuropathy.",
    "Vincristine causes neuropathy.",
    "Cyclophosphamide causes haemorrhagic cystitis."
  ],
  key:"Bleomycin causes pulmonary fibrosis (warn anaesthetists about high FiO2). Cisplatin: kidney, ear and nerve toxicity. Vincristine: neuropathy. Cyclophosphamide: haemorrhagic cystitis (mesna). Anthracyclines: cardiotoxicity.",
  ref:"BNF; ESMO toxicity guidance"
},
{
  topic:"Brain metastases: initial management",
  stem:"A 63-year-old woman with known metastatic breast cancer has 1 week of headache, nausea and new left-sided weakness. CT shows three enhancing lesions with surrounding vasogenic oedema and mild midline shift. She is alert.",
  lead:"What is the most appropriate immediate drug treatment?",
  options:[
    "Prophylactic levetiracetam alone",
    "IV mannitol for 2 weeks",
    "Antibiotics",
    "No treatment until MRI",
    "Dexamethasone (with a PPI and glucose monitoring), with urgent oncology discussion about radiotherapy or surgery"
  ],
  answer:4,
  explain:[
    "Brain metastases are the commonest intracranial tumours in adults (lung, breast, melanoma, renal and colorectal cancer). They present with headache, seizures, focal deficits, cognitive change and raised ICP.",
    "Symptomatic vasogenic oedema: dexamethasone (e.g. 8-16 mg a day in divided doses, given in the morning), with PPI gastroprotection and glucose monitoring. Taper to the lowest effective dose.",
    "Get urgent MRI and acute oncology review. Treatment depends on the number, size and location of lesions, performance status and systemic disease control: surgical resection for a single accessible lesion, stereotactic radiosurgery for limited metastases, whole-brain radiotherapy (selectively), and systemic therapy with CNS activity (e.g. HER2 agents, immunotherapy for melanoma).",
    "Seizure prophylaxis isn't routinely given. Treat seizures if they occur (e.g. levetiracetam).",
    "DVLA: driving restrictions apply."
  ],
  why:[
    "Seizure prophylaxis isn't routine.",
    "Mannitol is for acute herniation, not ongoing management.",
    "This isn't infection.",
    "Steroids shouldn't be delayed when there is symptomatic oedema.",
    ""
  ],
  key:"Symptomatic brain metastases: dexamethasone (with PPI, monitor glucose) and urgent oncology input (surgery, SRS, radiotherapy, systemic therapy). No routine seizure prophylaxis.",
  ref:"NICE NG99 Brain tumours (primary) and brain metastases in over 16s"
},
{
  topic:"Cancer-associated venous thromboembolism",
  stem:"A 59-year-old man with metastatic colorectal cancer on chemotherapy has a proximal DVT. He has no GI or GU bleeding, platelets are normal, and his creatinine clearance is 70 mL/min. He isn't on interacting drugs.",
  lead:"What is the most appropriate anticoagulation?",
  options:[
    "Aspirin alone",
    "Warfarin as first-line",
    "No anticoagulation, because of bleeding risk",
    "A DOAC (e.g. apixaban) for at least 3-6 months, reviewing continuation while the cancer is active",
    "Compression stockings only"
  ],
  answer:3,
  explain:[
    "Active cancer and chemotherapy increase VTE risk substantially (Trousseau syndrome).",
    "NICE NG158: for people with active cancer and confirmed proximal DVT or PE, offer a DOAC (apixaban or rivaroxaban). If a DOAC is unsuitable (e.g. high GI or GU bleeding risk, drug interactions, low platelets), offer LMWH alone or LMWH followed by a vitamin K antagonist.",
    "Duration: treat for 3-6 months, then review. Continue while the cancer is active or treatment ongoing, if the bleeding risk is acceptable.",
    "Edoxaban (after LMWH) is also an option. Caution with DOACs in upper GI or urothelial tumours (higher bleeding risk).",
    "Consider thromboprophylaxis for high-risk ambulatory patients on chemotherapy (e.g. using the Khorana score)."
  ],
  why:[
    "Aspirin isn't adequate treatment for VTE.",
    "Warfarin has more interactions and is less effective in cancer.",
    "Untreated proximal DVT risks PE.",
    "",
    "Stockings don't treat DVT."
  ],
  key:"Cancer-associated VTE: DOAC (apixaban or rivaroxaban) for 3-6 months or more (LMWH if a DOAC is unsuitable, e.g. GI or GU tumour bleeding risk). Continue while the cancer is active.",
  ref:"NICE NG158 Venous thromboembolic diseases (2020, updated 2023)"
},
{
  topic:"BRCA1 carrier: risk-reducing surgery",
  stem:"A 36-year-old woman with a confirmed pathogenic BRCA1 mutation has completed her family. She is well with no cancer diagnosis. She asks about reducing her cancer risk.",
  lead:"What is the most appropriate advice about ovarian cancer risk reduction?",
  options:[
    "Annual CA125 alone is effective screening",
    "Combined oral contraceptive alone eliminates risk",
    "No intervention until age 60",
    "Hysterectomy alone",
    "Offer risk-reducing bilateral salpingo-oophorectomy (typically from 35-40 years for BRCA1), with discussion of HRT until natural menopause age if no breast cancer"
  ],
  answer:4,
  explain:[
    "BRCA1 carriers have a high lifetime risk of breast cancer (about 60-90%) and ovarian or fallopian tube cancer (about 40-60%). BRCA2 carriers have a lower ovarian risk (about 10-30%) and an increased risk of male breast, prostate and pancreatic cancer.",
    "Ovarian cancer screening (CA125 plus ultrasound) isn't effective at reducing mortality.",
    "Risk-reducing bilateral salpingo-oophorectomy (RRSO) is recommended after childbearing is complete: around 35-40 years for BRCA1, and 40-45 years for BRCA2. It reduces ovarian cancer risk by about 80-95%.",
    "Surgical menopause has effects on bone, the heart and symptoms. HRT (oestrogen-only if the uterus is removed) until the age of natural menopause is generally recommended in women without breast cancer.",
    "Breast: annual MRI surveillance (from age 30 in NHS high-risk screening), mammography later, and risk-reducing mastectomy as an option. Also consider chemoprevention."
  ],
  why:[
    "CA125 screening doesn't reduce mortality.",
    "The COC reduces ovarian cancer risk but doesn't eliminate it.",
    "Delay risks cancer, because BRCA1 risk rises from the late 30s.",
    "The ovaries and tubes are the source of risk, so hysterectomy alone doesn't address it.",
    ""
  ],
  key:"BRCA1 carrier: offer RRSO at 35-40 after completing a family (BRCA2 at 40-45). Screening doesn't work. Give HRT after RRSO if no breast cancer, and annual MRI breast surveillance.",
  ref:"NICE CG164 Familial breast cancer; RCOG / BGCS guidance"
},
{
  topic:"Radiation pneumonitis",
  stem:"A 66-year-old woman had radical radiotherapy to the chest for lung cancer, completed 8 weeks ago. She now has a dry cough, low-grade fever and breathlessness. Chest CT shows ground-glass opacities and consolidation confined to the radiotherapy field, with straight margins that don't follow anatomical boundaries. Infection tests are negative.",
  lead:"What is the most likely diagnosis and treatment?",
  options:[
    "Bacterial pneumonia; IV antibiotics",
    "Pulmonary embolism; anticoagulation",
    "Radiation pneumonitis; oral corticosteroids (e.g. prednisolone) with a slow taper",
    "Lymphangitis carcinomatosa; chemotherapy",
    "Heart failure; furosemide"
  ],
  answer:2,
  explain:[
    "Radiation pneumonitis typically occurs 1-6 months after thoracic radiotherapy. Features: dry cough, breathlessness, low-grade fever, and sometimes hypoxia.",
    "Imaging: ground-glass or consolidation corresponding to the radiation field, with sharp, non-anatomical margins. Radiation fibrosis can develop later (6-12 months or more).",
    "Exclude infection, tumour progression, PE and drug toxicity (e.g. immunotherapy pneumonitis or other agents).",
    "Treatment: mild cases may need observation. Symptomatic cases need oral prednisolone (e.g. 40-60 mg a day) with a slow taper over weeks, because rapid tapering can cause relapse. Oxygen if hypoxic.",
    "Risk factors: higher lung dose and volume, concurrent chemotherapy, pre-existing lung disease, and smoking."
  ],
  why:[
    "Infection tests are negative, and the distribution matches the radiation field.",
    "PE doesn't explain field-confined infiltrates.",
    "",
    "Lymphangitis causes interlobular septal thickening without field margins.",
    "Heart failure causes bilateral changes."
  ],
  key:"Cough, breathlessness and fever 1-6 months after chest radiotherapy, with infiltrates confined to the radiation field, means radiation pneumonitis: steroids with a slow taper. Exclude infection and PE.",
  ref:"Royal College of Radiologists; ESMO guidance"
},
{
  topic:"Highly emetogenic chemotherapy: antiemetic prophylaxis",
  stem:"A 45-year-old woman is about to start cisplatin-based chemotherapy (highly emetogenic) for cervical cancer.",
  lead:"What is the most appropriate antiemetic prophylaxis?",
  options:[
    "Cyclizine alone as needed",
    "No prophylaxis until vomiting occurs",
    "Metoclopramide alone",
    "Ondansetron alone as needed",
    "An NK1 receptor antagonist (e.g. aprepitant) plus a 5-HT3 antagonist (e.g. ondansetron) plus dexamethasone, with or without olanzapine"
  ],
  answer:4,
  explain:[
    "Chemotherapy-induced nausea and vomiting (CINV) can be acute (within 24 hours), delayed (24 hours to 5 days) or anticipatory.",
    "Prophylaxis depends on the emetogenicity of the regimen. Highly emetogenic regimens (e.g. cisplatin, AC for breast cancer) need a triple or quadruple regimen: an NK1 antagonist (aprepitant or fosaprepitant) plus a 5-HT3 antagonist (ondansetron, granisetron, palonosetron) plus dexamethasone, often with olanzapine (MASCC/ESMO).",
    "Moderately emetogenic: a 5-HT3 antagonist plus dexamethasone (plus an NK1 antagonist for some regimens such as carboplatin).",
    "Low emetogenic: a single agent (e.g. dexamethasone or metoclopramide).",
    "Anticipatory nausea: prevented by good control from the first cycle. Benzodiazepines can help."
  ],
  why:[
    "Cyclizine alone is inadequate for highly emetogenic chemotherapy.",
    "Prophylaxis is essential.",
    "Metoclopramide alone is insufficient.",
    "An as-needed single agent is inadequate.",
    ""
  ],
  key:"Highly emetogenic chemotherapy (cisplatin): aprepitant plus ondansetron plus dexamethasone, with or without olanzapine. Moderate: 5-HT3 antagonist plus dexamethasone.",
  ref:"MASCC/ESMO antiemetic guidelines"
},
{
  topic:"Fertility preservation before chemotherapy",
  stem:"A 24-year-old man is newly diagnosed with Hodgkin lymphoma and will start chemotherapy that may affect fertility. He has no children and would like a family in the future.",
  lead:"What is the most appropriate action before starting treatment?",
  options:[
    "Offer sperm cryopreservation (sperm banking) before chemotherapy starts, with HIV, hepatitis B and C screening",
    "Advise that fertility is never affected",
    "Delay chemotherapy for 1 year",
    "Offer sperm banking after the first cycle only",
    "Start testosterone injections to protect fertility"
  ],
  answer:0,
  explain:[
    "Many chemotherapy agents (especially alkylating agents) and radiotherapy can cause temporary or permanent infertility.",
    "NICE CG156 (fertility): offer sperm cryopreservation to men and adolescent boys preparing for cancer treatment that is likely to make them infertile. Do this before treatment starts, because sperm quality may be affected even after a single dose.",
    "Pre-storage screening for HIV and hepatitis B and C is required.",
    "Women: offer oocyte or embryo cryopreservation (which may need ovarian stimulation, so discuss timing with oncology), and ovarian tissue cryopreservation in some cases. GnRH agonists may protect ovarian function in some situations.",
    "Discussions about fertility should happen at diagnosis, without significant delay to treatment."
  ],
  why:[
    "",
    "Chemotherapy commonly affects fertility.",
    "Delaying curative treatment is inappropriate.",
    "Banking should be done before any chemotherapy.",
    "Testosterone suppresses spermatogenesis and doesn't preserve fertility."
  ],
  key:"Offer fertility preservation before gonadotoxic cancer treatment: sperm banking before the first dose for men, and oocyte or embryo freezing for women. Screen for HIV and hepatitis B and C.",
  ref:"NICE CG156 Fertility problems: assessment and treatment (cancer section)"
},
{
  topic:"Unexplained weight loss: cancer referral",
  stem:"A 62-year-old man who smokes has lost 8 kg unintentionally over 3 months. He has no specific symptoms. Examination is normal. FBC, U&E, LFTs, calcium, glucose, CRP, TFTs and urinalysis are normal, and a chest X-ray is clear.",
  lead:"According to NICE, what is the most appropriate next step?",
  options:[
    "Reassure, as tests are normal",
    "Refer via a non-specific symptoms (rapid diagnostic centre) pathway or an urgent CT, guided by clinical judgement, because of unexplained weight loss",
    "Repeat tests in 1 year",
    "Prescribe nutritional supplements only",
    "Refer to psychiatry"
  ],
  answer:1,
  explain:[
    "Unexplained weight loss is a recognised feature of many cancers. NICE NG12 lists it as a symptom prompting site-specific investigations (e.g. urgent chest X-ray for lung cancer in people aged 40 or over, urgent CT for pancreatic cancer at 60 or over with weight loss plus other symptoms, and FIT for colorectal cancer).",
    "NHS England's non-specific symptoms (NSS) pathways and Rapid Diagnostic Centres accept patients with vague but concerning symptoms (unexplained weight loss, fatigue, abdominal pain, or a GP's 'gut feeling') after initial tests, often using CT chest, abdomen and pelvis.",
    "Consider other causes: hyperthyroidism, diabetes, malabsorption (coeliac), depression, eating disorders, chronic infection (TB, HIV), and medicines.",
    "In smokers over 40 with unexplained weight loss, lung cancer is a key concern. Chest X-ray can miss tumours, so CT may be needed.",
    "Safety-net and follow up if symptoms persist."
  ],
  why:[
    "Persistent unexplained weight loss needs further investigation.",
    "",
    "Delay is inappropriate.",
    "Supplements don't address the cause.",
    "There are no psychiatric features."
  ],
  key:"Unexplained weight loss with normal initial tests (especially in an older smoker): non-specific symptoms or Rapid Diagnostic Centre pathway, or urgent CT. A chest X-ray can miss lung cancer.",
  ref:"NICE NG12 Suspected cancer; NHS England Rapid Diagnostic Centres"
},
{
  topic:"Lambert-Eaton myasthenic syndrome",
  stem:"A 63-year-old man who smokes has 3 months of proximal leg weakness, making it hard to climb stairs, with a dry mouth and erectile dysfunction. Reflexes are reduced but increase after brief sustained muscle contraction. Chest CT shows a hilar mass.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Myasthenia gravis",
    "Polymyositis",
    "Lambert-Eaton myasthenic syndrome associated with small cell lung cancer",
    "Statin myopathy",
    "Guillain-Barré syndrome"
  ],
  answer:2,
  explain:[
    "Lambert-Eaton myasthenic syndrome (LEMS) is caused by antibodies against presynaptic voltage-gated calcium channels (VGCC), reducing acetylcholine release. About 50-60% are paraneoplastic, most commonly with small cell lung cancer.",
    "Features: proximal limb weakness (legs more than arms), autonomic symptoms (dry mouth, constipation, erectile dysfunction), and reduced or absent reflexes that improve after brief exercise (post-tetanic potentiation). Ocular and bulbar involvement is less prominent than in myasthenia gravis.",
    "Investigations: anti-VGCC antibodies. EMG shows a low compound muscle action potential amplitude with an incremental response (over 100%) on high-frequency stimulation. Search for SCLC (CT or PET).",
    "Treatment: treat the underlying tumour, 3,4-diaminopyridine (amifampridine) to increase acetylcholine release, and immunotherapy (IVIG, steroids) if needed.",
    "Myasthenia gravis: postsynaptic AChR antibodies, fatigable ocular and bulbar weakness, and a decrement on repetitive stimulation."
  ],
  why:[
    "Myasthenia causes fatigable ocular and bulbar weakness, with normal reflexes and no autonomic features.",
    "Polymyositis causes a raised CK without autonomic features or reflex facilitation.",
    "",
    "Statin myopathy doesn't cause autonomic features.",
    "GBS is acute ascending weakness with areflexia."
  ],
  key:"Proximal weakness plus autonomic symptoms plus reflexes improving after exercise in a smoker means LEMS (anti-VGCC, small cell lung cancer). Find the tumour. Amifampridine.",
  ref:"ABN guidance; paraneoplastic neurological syndrome criteria"
}
]);
