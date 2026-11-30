addBatch("Respiratory", [
{
  topic:"Asthma diagnosis in adults: first test",
  stem:"A 27-year-old woman has 4 months of intermittent wheeze, chest tightness and a nocturnal cough that is worse after exercise and around cats. Examination today is normal. She has eczema. She isn't on any treatment.",
  lead:"According to BTS/NICE/SIGN guidance, what is the most appropriate first test to confirm asthma?",
  options:[
    "Chest X-ray",
    "Bronchial challenge test",
    "Blood eosinophil count or fractional exhaled nitric oxide (FeNO)",
    "Peak flow diary for 2 weeks as the first test",
    "Trial of salbutamol and assess response"
  ],
  answer:2,
  explain:[
    "BTS/NICE/SIGN NG245 (2024) uses a sequence of objective tests in adults with a history suggestive of asthma: first measure a blood eosinophil count or FeNO. Diagnose asthma if the eosinophil count is above the laboratory reference range or FeNO is 50 ppb or more.",
    "If not confirmed: measure bronchodilator reversibility (BDR) with spirometry. Diagnose asthma if FEV1 rises by 12% or more and 200 mL or more (or FEV1 rises by 10% or more of predicted normal).",
    "If spirometry isn't available or is delayed: peak expiratory flow twice daily for 2 weeks. Diagnose if PEF variability is 20% or more.",
    "If still not confirmed but suspected: refer for a bronchial challenge test.",
    "In children aged 5-16, start with FeNO (35 ppb or more is diagnostic), then BDR, then PEF variability, then skin prick testing or IgE with eosinophils."
  ],
  why:[
    "A chest X-ray doesn't diagnose asthma. It is used if another diagnosis is suspected.",
    "Bronchial challenge is the most accurate test, but it is reserved for when earlier tests don't confirm the diagnosis.",
    "",
    "PEF variability is a substitute only if spirometry is unavailable or delayed, and comes after eosinophils or FeNO.",
    "A treatment trial alone isn't an objective diagnosis, and SABA without ICS isn't recommended."
  ],
  key:"Adult asthma diagnosis (NG245): eosinophil count or FeNO (50 ppb or more) first, then BDR (12% and 200 mL), then PEF variability (20%), then bronchial challenge.",
  ref:"BTS/NICE/SIGN NG245 Asthma: diagnosis, monitoring and chronic asthma management (2024)"
},
{
  topic:"Asthma: initial treatment in adults",
  stem:"A 34-year-old man has newly confirmed asthma (FeNO 62 ppb). He has symptoms about three times a week and wakes once a fortnight with cough. He has never had an acute attack.",
  lead:"According to BTS/NICE/SIGN guidance, what is the most appropriate initial treatment?",
  options:[
    "Salbutamol inhaler as needed only",
    "As-needed low-dose ICS/formoterol combination inhaler (anti-inflammatory reliever, AIR)",
    "Regular salmeterol alone",
    "Montelukast alone",
    "Oral prednisolone 40 mg for 5 days"
  ],
  answer:1,
  explain:[
    "NG245 (2024): for people aged 12 and over with newly diagnosed asthma, offer a low-dose ICS/formoterol combination inhaler to be taken as needed for symptom relief (as-needed AIR therapy).",
    "If they are highly symptomatic at presentation (e.g. regularly woken at night) or present with an acute attack, start low-dose MART (maintenance and reliever therapy) instead, and treat the acute attack.",
    "Don't prescribe SABA to anyone with asthma without a concomitant ICS. SABA alone increases the risk of severe attacks and death.",
    "Step-up for people uncontrolled on AIR: low-dose MART, then moderate-dose MART. If still uncontrolled, check FeNO and eosinophils: if raised, refer to an asthma specialist; if not raised, consider adding an LTRA or LAMA for 8-12 weeks.",
    "Before any step-up, check adherence, inhaler technique, smoking and triggers, and review response 8-12 weeks after any change."
  ],
  why:[
    "SABA without an ICS is no longer recommended at any step.",
    "",
    "A LABA must never be used without an ICS in asthma, because of the risk of death.",
    "LTRAs are add-on therapy, not first-line monotherapy in adults.",
    "Oral steroids are for acute attacks, not initial maintenance."
  ],
  key:"New adult asthma (12 and over): as-needed low-dose ICS/formoterol (AIR). Step up to low-dose then moderate-dose MART. Never prescribe SABA without an ICS.",
  ref:"BTS/NICE/SIGN NG245 Asthma (2024)"
},
{
  topic:"Asthma: stepping up from as-needed AIR",
  stem:"A 41-year-old woman with asthma uses an as-needed low-dose budesonide/formoterol inhaler. Over the past 3 months she has needed it most days and wakes twice a week with wheeze. Her inhaler technique is good, she takes it as advised, and she doesn't smoke.",
  lead:"What is the most appropriate next step in treatment?",
  options:[
    "Add a separate salbutamol inhaler",
    "Switch to regular salmeterol alone",
    "Add oral theophylline",
    "Low-dose MART (maintenance and reliever therapy) with budesonide/formoterol",
    "Refer for a biologic"
  ],
  answer:3,
  explain:[
    "NG245: if asthma is uncontrolled on as-needed AIR, offer low-dose MART, using the same ICS/formoterol inhaler as regular maintenance doses plus additional doses as needed for relief.",
    "If still uncontrolled, increase to moderate-dose MART.",
    "If still uncontrolled on moderate-dose MART: check FeNO and blood eosinophils. If either is raised, refer to an asthma specialist. If neither is raised, consider an LTRA (warn of neuropsychiatric effects of montelukast) or a LAMA for 8-12 weeks, and refer if still uncontrolled.",
    "Before any step-up, check inhaler technique, adherence, smoking, occupational exposures and comorbidities, and consider FeNO.",
    "Uncontrolled asthma: symptoms more than 3 days a week, night waking, reliever use more than 3 days a week, attacks or time off work."
  ],
  why:[
    "SABA isn't added to an ICS/formoterol reliever regimen. Formoterol is the reliever.",
    "LABA monotherapy is dangerous in asthma.",
    "Theophylline isn't part of the current pathway.",
    "",
    "Biologics need specialist assessment after the earlier steps fail, with raised type 2 markers."
  ],
  key:"Asthma uncontrolled on as-needed AIR: step up to low-dose MART, then moderate-dose MART, then check FeNO and eosinophils (refer if raised; otherwise try an LTRA or LAMA).",
  ref:"BTS/NICE/SIGN NG245 Asthma (2024)"
},
{
  topic:"Asthma in children aged 5-11: initial treatment",
  stem:"An 8-year-old boy has newly diagnosed asthma (FeNO 41 ppb). He coughs at night and wheezes with football several times a week.",
  lead:"According to BTS/NICE/SIGN guidance, what is the most appropriate initial maintenance treatment?",
  options:[
    "Regular paediatric low-dose ICS plus SABA as needed",
    "SABA as needed only",
    "Regular salmeterol",
    "Oral prednisolone",
    "Nebulised salbutamol at home"
  ],
  answer:0,
  explain:[
    "NG245: for children aged 5-11 with newly diagnosed asthma, offer twice-daily paediatric low-dose ICS with a SABA as needed. If they are highly symptomatic or present with an acute attack, consider starting paediatric low-dose MART if they can manage it.",
    "If uncontrolled: paediatric low-dose MART (if the child can manage the regimen). Otherwise add an LTRA (montelukast, warning about neuropsychiatric effects such as sleep disturbance and nightmares) for 8-12 weeks.",
    "Further steps: paediatric moderate-dose MART, or moderate-dose ICS/LABA plus SABA, then specialist referral before high-dose ICS.",
    "Use a pMDI with spacer for children, check technique at every review, and give a personalised asthma action plan.",
    "Under 5s: diagnosis is clinical. Trial ICS for 8-12 weeks, and refer if 1 admission or 2 or more ED attendances with wheeze in 12 months."
  ],
  why:[
    "",
    "SABA without an ICS isn't recommended in children.",
    "LABA monotherapy is unsafe in asthma.",
    "Oral steroids are for acute attacks.",
    "Home nebulisers aren't initial treatment and may mask severe attacks."
  ],
  key:"Asthma in children aged 5-11: start regular paediatric low-dose ICS plus SABA as needed. Step up to paediatric low-dose MART (or add an LTRA).",
  ref:"BTS/NICE/SIGN NG245 Asthma (2024)"
},
{
  topic:"Acute asthma: recognising life-threatening features",
  stem:"A 23-year-old woman with asthma presents with 2 days of worsening wheeze. She is exhausted and can only say single words. Peak flow is 28% of her best, SpO2 90% on air, and she has a silent chest on the left. Arterial blood gas on air: PaO2 7.6 kPa, PaCO2 5.4 kPa.",
  lead:"How should this attack be classified?",
  options:[
    "Moderate acute asthma",
    "Acute severe asthma",
    "Near-fatal asthma",
    "Mild exacerbation",
    "Life-threatening asthma"
  ],
  answer:4,
  explain:[
    "BTS/SIGN acute asthma severity in adults. Moderate: PEF above 50-75% best or predicted, no features of severe asthma.",
    "Acute severe: any one of PEF 33-50%, respiratory rate 25/min or more, heart rate 110/min or more, or inability to complete sentences in one breath.",
    "Life-threatening: any one of PEF below 33%, SpO2 below 92%, PaO2 below 8 kPa, normal PaCO2 (4.6-6.0 kPa), silent chest, cyanosis, poor respiratory effort, arrhythmia, exhaustion, altered consciousness or hypotension.",
    "Near-fatal: raised PaCO2 and/or needing mechanical ventilation with raised inflation pressures.",
    "A 'normal' PaCO2 in a breathless asthmatic is a sign of tiring and impending respiratory failure. Involve ICU early. Treat with oxygen (target 94-98%), nebulised salbutamol (oxygen-driven) plus ipratropium, steroids, and consider IV magnesium."
  ],
  why:[
    "She has multiple life-threatening features.",
    "She meets more than severe criteria (PEF below 33%, SpO2 below 92%, silent chest).",
    "Near-fatal asthma needs a raised PaCO2 or ventilation. Her PaCO2 is normal, not raised.",
    "This isn't mild.",
    ""
  ],
  key:"Life-threatening asthma: PEF below 33%, SpO2 below 92%, PaO2 below 8, normal PaCO2, silent chest, exhaustion. A raised PaCO2 means near-fatal asthma, so call ICU.",
  ref:"BTS/SIGN British guideline on the management of asthma (acute asthma)"
},
{
  topic:"Acute asthma: not improving after initial treatment",
  stem:"A 31-year-old man with acute severe asthma has had oxygen, back-to-back nebulised salbutamol 5 mg, nebulised ipratropium 500 micrograms and oral prednisolone 40 mg. After 1 hour his peak flow is still 38% of predicted and he is tiring.",
  lead:"What is the most appropriate additional drug?",
  options:[
    "Oral montelukast",
    "IV magnesium sulfate 1.2-2 g over 20 minutes",
    "IV salbutamol as first add-on",
    "Inhaled budesonide",
    "Oral antibiotics"
  ],
  answer:1,
  explain:[
    "BTS/SIGN: consider a single dose of IV magnesium sulfate (1.2-2 g over 20 minutes) for acute severe asthma without a good initial response to inhaled bronchodilators, or for life-threatening or near-fatal asthma, after senior discussion.",
    "Initial treatment: oxygen to SpO2 94-98%; high-dose nebulised SABA (salbutamol 5 mg, oxygen-driven, repeated or continuous); nebulised ipratropium 0.5 mg 4-6 hourly for severe or poor response; prednisolone 40-50 mg orally (or IV hydrocortisone 100 mg 6-hourly) for at least 5 days.",
    "Further options after senior and ICU input: IV aminophylline, IV salbutamol. Escalate to ICU for intubation if deteriorating, exhausted, with rising PaCO2 or drowsy.",
    "Antibiotics aren't routinely needed, since most triggers are viral.",
    "Before discharge: PEF above 75% of best, stable on discharge medicines for 12-24 hours, inhaler technique checked, steroid course, ICS-containing treatment, written action plan, GP review within 2 working days."
  ],
  why:[
    "Oral LTRAs have no role in acute severe asthma.",
    "",
    "IV salbutamol may be used later with senior input. IV magnesium is the recommended next step.",
    "Inhaled ICS doesn't treat an acute severe attack.",
    "Antibiotics aren't routinely indicated in acute asthma."
  ],
  key:"Acute severe asthma not responding to nebulised salbutamol, ipratropium and steroids: IV magnesium sulfate 1.2-2 g over 20 minutes, with senior and ICU input.",
  ref:"BTS/SIGN British guideline on the management of asthma (acute asthma in adults)"
},
{
  topic:"COPD: confirming the diagnosis",
  stem:"A 59-year-old man who has smoked 30 cigarettes a day for 40 years has 2 years of exertional breathlessness and a productive cough every winter. He has no history of asthma or atopy.",
  lead:"Which result would confirm COPD?",
  options:[
    "FEV1 of 75% predicted alone",
    "Hyperinflation on chest X-ray",
    "A raised blood eosinophil count",
    "Peak flow variability of 25%",
    "Post-bronchodilator FEV1/FVC ratio below 0.7"
  ],
  answer:4,
  explain:[
    "NICE NG115: diagnose COPD based on symptoms and risk factors (usually smoking), and confirm with post-bronchodilator spirometry showing airflow obstruction (FEV1/FVC below 0.7).",
    "Severity of obstruction by FEV1 % predicted: stage 1 mild (80% or more, with symptoms), stage 2 moderate (50-79%), stage 3 severe (30-49%), stage 4 very severe (below 30%).",
    "Other initial tests: chest X-ray (to exclude other pathology), FBC (anaemia or polycythaemia), BMI, and MRC dyspnoea score. Check alpha-1 antitrypsin if onset is early, there is a minimal smoking history, or a family history.",
    "Features suggesting asthma or steroid responsiveness: previous asthma or atopy, raised eosinophil count, substantial FEV1 variation over time (at least 400 mL), or substantial diurnal PEF variation (at least 20%).",
    "Pack-years = cigarettes per day / 20 x years smoked (here 60 pack-years). Smoking cessation is the most effective intervention."
  ],
  why:[
    "FEV1 alone doesn't confirm obstruction. The ratio is needed.",
    "Chest X-ray findings support but don't confirm COPD.",
    "A raised eosinophil count suggests asthmatic features or steroid responsiveness, not COPD.",
    "Marked PEF variability suggests asthma.",
    ""
  ],
  key:"COPD is confirmed by post-bronchodilator FEV1/FVC below 0.7 in a person with typical symptoms and risk factors. FEV1 % predicted grades the severity.",
  ref:"NICE NG115 Chronic obstructive pulmonary disease in over 16s: diagnosis and management"
},
{
  topic:"COPD: inhaler therapy without asthmatic features",
  stem:"A 67-year-old woman with spirometry-confirmed COPD (FEV1 58% predicted) remains breathless walking on the flat despite using salbutamol as needed. She stopped smoking last year, has had her vaccinations and completed pulmonary rehabilitation. She has no history of asthma, her eosinophil count is normal, and there is no marked variability in her symptoms or lung function.",
  lead:"According to NICE, what is the most appropriate next inhaled treatment?",
  options:[
    "LAMA plus LABA",
    "LABA plus ICS",
    "ICS alone",
    "LAMA plus LABA plus ICS straight away",
    "Oral theophylline"
  ],
  answer:0,
  explain:[
    "NICE NG115: for people with COPD and no asthmatic features or features suggesting steroid responsiveness who remain breathless or have exacerbations despite stopping smoking, optimised non-drug management (pulmonary rehabilitation, vaccinations) and a short-acting bronchodilator, offer LAMA plus LABA.",
    "With asthmatic features or features suggesting steroid responsiveness, consider LABA plus ICS.",
    "Triple therapy (LAMA plus LABA plus ICS): offer if on LABA plus ICS with day-to-day symptoms affecting quality of life, or a severe exacerbation needing hospitalisation, or 2 or more moderate exacerbations in a year. Consider it if on LAMA plus LABA with exacerbations as above, or a 3-month trial if quality of life is affected.",
    "ICS in COPD increases pneumonia risk. Explain this to patients.",
    "Other options: mucolytics (carbocisteine) for a chronic productive cough, prophylactic azithromycin, roflumilast (specialist, severe disease with chronic bronchitis and frequent exacerbations), and long-term oxygen therapy if criteria are met."
  ],
  why:[
    "",
    "LABA plus ICS is for people with asthmatic features or steroid responsiveness.",
    "ICS monotherapy isn't recommended in COPD.",
    "Triple therapy is for people still symptomatic or exacerbating on dual therapy.",
    "Theophylline is only used after short- and long-acting bronchodilators, or when inhalers can't be used."
  ],
  key:"COPD, no asthmatic features, still breathless on SABA: LAMA plus LABA. With asthmatic features: LABA plus ICS. Escalate to triple therapy for exacerbations or poor quality of life.",
  ref:"NICE NG115 COPD in over 16s (inhaled therapies)"
},
{
  topic:"COPD: features suggesting steroid responsiveness",
  stem:"A 63-year-old man with spirometry-confirmed COPD remains breathless and had two exacerbations last year despite salbutamol as needed and optimised non-drug management. He had childhood asthma and hay fever, and his blood eosinophil count is raised. His FEV1 varied by 450 mL between two previous tests.",
  lead:"According to NICE, which inhaled treatment should be considered?",
  options:[
    "LAMA alone",
    "LAMA plus LABA",
    "LABA alone",
    "Inhaled sodium cromoglicate",
    "LABA plus ICS"
  ],
  answer:4,
  explain:[
    "NICE NG115: asthmatic features or features suggesting steroid responsiveness include a previous secondary care diagnosis of asthma or atopy, a higher blood eosinophil count, substantial variation in FEV1 over time (at least 400 mL), and substantial diurnal variation in peak flow (at least 20%).",
    "In this group, consider LABA plus ICS if they remain breathless or have exacerbations despite smoking cessation, non-drug management and a short-acting bronchodilator.",
    "If still symptomatic with poor quality of life, or exacerbating, offer LAMA plus LABA plus ICS (triple therapy).",
    "Clarify whether the diagnosis is asthma, COPD or both. Asthma-COPD overlap still needs ICS.",
    "Warn about the pneumonia risk with ICS in COPD."
  ],
  why:[
    "LAMA monotherapy doesn't address the steroid-responsive features.",
    "LAMA plus LABA is for people without asthmatic features.",
    "LABA alone without ICS is unsafe if asthma may coexist.",
    "Cromoglicate has no role in COPD.",
    ""
  ],
  key:"COPD with asthmatic or steroid-responsive features (atopy, raised eosinophils, FEV1 variation of 400 mL or more, PEF variation of 20% or more): consider LABA plus ICS.",
  ref:"NICE NG115 COPD in over 16s (inhaled therapies)"
},
{
  topic:"COPD: long-term oxygen therapy criteria",
  stem:"A 71-year-old woman with severe COPD stopped smoking 5 years ago. She is clinically stable on optimal treatment. Two arterial blood gases 4 weeks apart on air show a PaO2 of 7.6 kPa and 7.7 kPa. She has bilateral ankle oedema, and echocardiography shows pulmonary hypertension.",
  lead:"What is the most appropriate management of her hypoxaemia?",
  options:[
    "No oxygen, as her PaO2 is above 7.3 kPa",
    "Ambulatory oxygen only during exercise",
    "Long-term oxygen therapy for at least 15 hours a day",
    "Nocturnal oxygen only",
    "Short-burst oxygen for breathlessness"
  ],
  answer:2,
  explain:[
    "NICE NG115: assess for long-term oxygen therapy (LTOT) with ABGs on 2 occasions at least 3 weeks apart in stable COPD on optimum treatment.",
    "Consider LTOT in non-smokers with a stable PaO2 below 7.3 kPa, or a PaO2 of 7.3-8 kPa with secondary polycythaemia, peripheral oedema or pulmonary hypertension.",
    "It must be used for at least 15 hours a day to improve survival. It is delivered by an oxygen concentrator.",
    "Do a structured risk assessment (falls from tubing, burns and fires). Don't offer LTOT to people who continue to smoke (including e-cigarettes near oxygen) despite cessation support.",
    "Don't offer LTOT for isolated nocturnal hypoxaemia. Short-burst oxygen isn't recommended for breathlessness without hypoxaemia."
  ],
  why:[
    "She qualifies at 7.3-8 kPa because she has oedema and pulmonary hypertension.",
    "Ambulatory oxygen alone doesn't confer the survival benefit of LTOT.",
    "",
    "Nocturnal-only oxygen isn't LTOT, and isolated nocturnal hypoxaemia isn't an indication.",
    "Short-burst oxygen isn't recommended and doesn't improve survival."
  ],
  key:"COPD LTOT: PaO2 below 7.3 kPa, or 7.3-8 kPa with polycythaemia, oedema or pulmonary hypertension, on 2 ABGs 3 weeks apart, in non-smokers. Use for 15 hours a day or more.",
  ref:"NICE NG115 COPD in over 16s (oxygen)"
},
{
  topic:"COPD exacerbation: non-invasive ventilation",
  stem:"A 68-year-old man with COPD is admitted with an exacerbation. After 1 hour of nebulised bronchodilators, prednisolone and controlled oxygen (SpO2 now 90%), ABG shows pH 7.28, PaCO2 8.9 kPa, PaO2 8.1 kPa and bicarbonate 31 mmol/L. He is alert and has no contraindications.",
  lead:"What is the most appropriate next step?",
  options:[
    "Increase oxygen to 15 L/min via non-rebreathe mask",
    "IV aminophylline only and repeat ABG in 6 hours",
    "Immediate intubation",
    "Start bilevel non-invasive ventilation (NIV)",
    "IV sodium bicarbonate"
  ],
  answer:3,
  explain:[
    "Acute hypercapnic respiratory failure: in COPD, start NIV if pH is below 7.35 and PaCO2 is above 6.5 kPa, persisting despite optimal medical therapy (BTS/ICS NIV guidelines, NICE NG115).",
    "Agree a treatment escalation plan before NIV (whether intubation is appropriate if NIV fails). Recheck ABG at 1-2 hours. NIV failure needs consideration of intubation.",
    "Controlled oxygen: target SpO2 88-92% in people at risk of hypercapnic failure (Venturi mask 24-28%). Excess oxygen worsens hypercapnia.",
    "Exacerbation treatment: nebulised bronchodilators, prednisolone 30 mg daily for 5 days, and antibiotics if sputum is purulent or there are signs of pneumonia (NICE NG114).",
    "The raised bicarbonate indicates chronic compensation (acute-on-chronic respiratory acidosis)."
  ],
  why:[
    "High-flow oxygen worsens hypercapnia in COPD. Target 88-92%.",
    "Delay is dangerous. NIV is indicated now.",
    "Intubation is for NIV failure, contraindications or a reduced conscious level. He is alert.",
    "",
    "Bicarbonate doesn't treat respiratory acidosis."
  ],
  key:"COPD exacerbation with pH below 7.35 and PaCO2 above 6.5 despite medical therapy: start NIV. Target SpO2 88-92%.",
  ref:"BTS/ICS guideline on acute hypercapnic respiratory failure (NIV); NICE NG115"
},
{
  topic:"COPD exacerbation in primary care",
  stem:"A 66-year-old woman with COPD has 3 days of increased breathlessness and an increase in sputum, which has turned green. She is alert, with SpO2 93% on air, respiratory rate 22/min, and no features of pneumonia. She is managing at home with support.",
  lead:"What is the most appropriate management?",
  options:[
    "Increase her short-acting bronchodilator, prednisolone 30 mg daily for 5 days, and an antibiotic (e.g. amoxicillin, doxycycline or clarithromycin) for 5 days",
    "Antibiotics for 14 days without steroids",
    "Prednisolone 60 mg daily for 4 weeks",
    "Admit for IV antibiotics",
    "No treatment change and review in 2 weeks"
  ],
  answer:0,
  explain:[
    "NICE NG115: for COPD exacerbations, increase short-acting bronchodilators and give oral prednisolone 30 mg daily for 5 days if there is a significant increase in breathlessness interfering with daily activities.",
    "NICE NG114: consider antibiotics, taking into account severity, sputum colour change and volume, previous cultures and the risk of complications. First choice is amoxicillin, doxycycline or clarithromycin for 5 days.",
    "Consider hospital admission for: severe breathlessness, rapid onset, poor general condition, cyanosis, confusion, SpO2 below 90%, worsening oedema, or inability to cope at home.",
    "After recovery: review inhaler technique and therapy, refer for pulmonary rehabilitation, and provide a personalised action plan with rescue packs if appropriate.",
    "Repeated steroid courses mean considering osteoporosis prophylaxis."
  ],
  why:[
    "",
    "The course is too long, and steroids are also indicated.",
    "The steroid dose and duration are excessive.",
    "She has no indication for admission.",
    "Inaction risks deterioration."
  ],
  key:"COPD exacerbation in the community: more bronchodilator, prednisolone 30 mg for 5 days, plus a 5-day antibiotic (amoxicillin, doxycycline or clarithromycin) if purulent.",
  ref:"NICE NG115 COPD; NICE NG114 COPD (acute exacerbation): antimicrobial prescribing"
},
{
  topic:"COPD: prophylactic azithromycin",
  stem:"A 70-year-old ex-smoker with COPD had four exacerbations with sputum production last year despite triple inhaled therapy, pulmonary rehabilitation and vaccinations. The respiratory team is considering azithromycin 250 mg three times a week.",
  lead:"Which investigations should be done before starting azithromycin?",
  options:[
    "Bone density scan and urinary calcium",
    "Thyroid function and HbA1c",
    "Sputum culture, CT thorax (to exclude bronchiectasis or other causes), ECG (QT interval) and liver function tests",
    "Alpha-fetoprotein",
    "No tests are needed"
  ],
  answer:2,
  explain:[
    "NICE NG115: consider azithromycin (usually 250 mg three times a week) for non-smokers with COPD who have optimised non-drug and inhaled therapy and frequent exacerbations with sputum production, prolonged exacerbations, or exacerbations leading to hospitalisation.",
    "Before starting: sputum culture and sensitivity (including TB), training in airway clearance, a CT thorax to exclude bronchiectasis and other lung pathology, a baseline ECG to rule out QT prolongation, and baseline liver function tests.",
    "Warn about a small risk of hearing loss and tinnitus.",
    "Review after 3 months, then at least every 6 months. There is no need to stop it during an acute exacerbation. Provide a non-macrolide antibiotic for the rescue pack.",
    "Roflumilast is another option (specialist-initiated) for severe COPD with chronic bronchitis and 2 or more exacerbations a year despite triple therapy."
  ],
  why:[
    "These tests are relevant to steroid use, not azithromycin.",
    "These aren't required before azithromycin.",
    "",
    "AFP isn't relevant.",
    "Macrolides prolong the QT interval and can cause liver injury, so baseline checks are needed."
  ],
  key:"Before prophylactic azithromycin in COPD: sputum culture (including TB), CT thorax, ECG for QTc, and LFTs. Warn about hearing loss, and review at 3 months then every 6 months.",
  ref:"NICE NG115 COPD in over 16s (prophylactic antibiotics)"
},
{
  topic:"Suspected PE: Wells score more than 4",
  stem:"A 46-year-old woman has sudden pleuritic chest pain and breathlessness 10 days after a laparoscopic hysterectomy. HR 112/min, SpO2 93% on air, BP 128/78 mmHg. Her calf is not swollen. The two-level PE Wells score is 6, and her eGFR is normal.",
  lead:"According to NICE, what is the most appropriate next step?",
  options:[
    "D-dimer, and only image if positive",
    "Apply the PERC rule",
    "Lower limb Doppler ultrasound first",
    "Thrombolysis",
    "CTPA immediately (with interim anticoagulation if it is delayed)"
  ],
  answer:4,
  explain:[
    "NICE NG158: with a PE Wells score above 4 (PE likely), offer a CT pulmonary angiogram (CTPA) immediately if possible. If CTPA can't be done immediately, offer interim therapeutic anticoagulation.",
    "If the Wells score is 4 or less (PE unlikely), offer a D-dimer test with results within 4 hours. If positive, do a CTPA (or give interim anticoagulation while waiting). If negative, consider other diagnoses.",
    "Use V/Q SPECT (or planar V/Q) for people with an allergy to contrast, severe renal impairment (creatinine clearance below 30 mL/min) or a high irradiation risk.",
    "The PERC rule is only applied when clinical suspicion is low.",
    "Interim anticoagulation: choose one that can be continued if PE is confirmed (e.g. apixaban or rivaroxaban)."
  ],
  why:[
    "D-dimer is for Wells scores of 4 or less. A high pre-test probability needs imaging regardless.",
    "PERC is only for low clinical suspicion.",
    "Leg ultrasound is used when DVT signs are present or CTPA is unsuitable, not as the first step here.",
    "Thrombolysis is for confirmed PE with haemodynamic instability.",
    ""
  ],
  key:"PE Wells score above 4: immediate CTPA (interim anticoagulation if delayed). Score of 4 or less: D-dimer first. Use V/Q if CrCl is below 30, contrast allergy or radiation concern.",
  ref:"NICE NG158 Venous thromboembolic diseases: diagnosis, management and thrombophilia testing"
},
{
  topic:"PE: anticoagulant choice and duration",
  stem:"A 39-year-old man has a confirmed pulmonary embolism 3 weeks after a fractured ankle was immobilised in a cast. He is haemodynamically stable, has normal renal and liver function, and has no active cancer.",
  lead:"What is the most appropriate anticoagulation?",
  options:[
    "Warfarin alone with no initial heparin",
    "Apixaban or rivaroxaban for 3 months, then review",
    "Aspirin 75 mg",
    "Lifelong apixaban",
    "LMWH for 6 weeks only"
  ],
  answer:1,
  explain:[
    "NICE NG158: offer apixaban or rivaroxaban to people with confirmed proximal DVT or PE. If unsuitable, use LMWH for at least 5 days followed by dabigatran or edoxaban, or LMWH with a vitamin K antagonist (e.g. warfarin) until the INR is 2 or more on 2 consecutive readings.",
    "Duration: at least 3 months for all. For a provoked VTE (major transient risk factor, here immobilisation after a fracture), stop at 3 months after review.",
    "For unprovoked VTE, consider continuing beyond 3 months (typically to 6 months in total, or long term) if the bleeding risk is low, using HAS-BLED or ORBIT and the person's preferences.",
    "Active cancer: DOACs (apixaban or rivaroxaban) are usually used for 3-6 months, then reviewed. Antiphospholipid syndrome: use LMWH then warfarin (avoid DOACs).",
    "Unprovoked PE: review for cancer with history, examination and baseline bloods. Don't routinely do extensive cancer screening or thrombophilia testing."
  ],
  why:[
    "Warfarin needs heparin cover initially and isn't first-line.",
    "",
    "Aspirin isn't adequate treatment for PE.",
    "Lifelong anticoagulation isn't indicated for a provoked PE.",
    "LMWH alone for 6 weeks is too short and isn't first-line."
  ],
  key:"PE or proximal DVT: apixaban or rivaroxaban for at least 3 months. Stop at 3 months if provoked; consider extending if unprovoked and bleeding risk is low. Use warfarin in antiphospholipid syndrome.",
  ref:"NICE NG158 Venous thromboembolic diseases (2020, updated 2023)"
},
{
  topic:"PE with haemodynamic instability",
  stem:"A 58-year-old woman collapses on the ward 5 days after a hip replacement. She is breathless, with BP 76/44 mmHg, HR 128/min, SpO2 86% on oxygen, and a raised JVP. Bedside echo shows a dilated, hypokinetic right ventricle. She has no contraindications to thrombolysis.",
  lead:"What is the most appropriate management?",
  options:[
    "Oral apixaban",
    "Systemic thrombolysis (e.g. alteplase), with unfractionated heparin",
    "Subcutaneous enoxaparin and observe",
    "IVC filter as first-line",
    "Furosemide 80 mg IV"
  ],
  answer:1,
  explain:[
    "PE with haemodynamic instability (high-risk or 'massive' PE: hypotension, shock or cardiac arrest) carries a high mortality.",
    "NICE NG158: for PE with haemodynamic instability, offer continuous unfractionated heparin infusion and consider thrombolytic therapy. Bedside echo showing RV dysfunction supports the diagnosis if she is too unstable for CTPA.",
    "If thrombolysis is contraindicated or has failed, consider surgical embolectomy or catheter-directed treatment.",
    "Give fluids cautiously (a small bolus), because overload worsens RV failure. Use vasopressors if needed.",
    "Recent major surgery is a relative contraindication to thrombolysis, so a senior decision is needed, weighing the bleeding risk against death from obstructive shock."
  ],
  why:[
    "An oral DOAC is too slow and inappropriate in shock.",
    "",
    "LMWH alone doesn't address obstructive shock.",
    "IVC filters are for people who can't be anticoagulated or have recurrent VTE despite anticoagulation, not first-line in shock.",
    "Diuretics would worsen RV preload-dependent shock."
  ],
  key:"PE with haemodynamic instability (massive PE): UFH infusion plus thrombolysis (alteplase). Use embolectomy or catheter-directed therapy if thrombolysis is contraindicated or fails.",
  ref:"NICE NG158 Venous thromboembolic diseases (thrombolytic therapy); ESC PE guideline"
},
{
  topic:"Lung cancer: suspected cancer referral",
  stem:"A 62-year-old woman who smoked until 5 years ago has had 3 episodes of coughing up small amounts of fresh blood over the past fortnight. She has no infective symptoms and is otherwise well. Chest examination is normal.",
  lead:"According to NICE, what is the most appropriate next step?",
  options:[
    "Urgent chest X-ray within 2 weeks only",
    "Course of antibiotics and review in 6 weeks",
    "Refer using a suspected cancer pathway referral for lung cancer",
    "Sputum cytology",
    "Routine respiratory referral"
  ],
  answer:2,
  explain:[
    "NICE NG12: refer people using a suspected cancer pathway referral for lung cancer if they are aged 40 or over with unexplained haemoptysis, or have chest X-ray findings suggesting lung cancer.",
    "Offer an urgent direct-access chest X-ray (within 2 weeks) for people aged 40 or over with 2 or more unexplained symptoms (or who have ever smoked and have 1 or more): cough, fatigue, shortness of breath, chest pain, weight loss or appetite loss.",
    "Consider an urgent chest X-ray for people aged 40 or over with persistent or recurrent chest infection, finger clubbing, supraclavicular lymphadenopathy or persistent cervical lymphadenopathy, chest signs consistent with lung cancer, or thrombocytosis.",
    "Secondary care work-up: contrast CT chest and upper abdomen, then PET-CT, biopsy (EBUS, CT-guided or bronchoscopic), and MDT staging.",
    "Targeted lung cancer screening (low-dose CT) is offered to people aged 55-74 who have ever smoked."
  ],
  why:[
    "A chest X-ray alone isn't sufficient. Haemoptysis at 40 or over warrants direct suspected cancer referral.",
    "Delay is inappropriate with unexplained haemoptysis.",
    "",
    "Sputum cytology isn't a recommended primary care test.",
    "Routine referral is too slow."
  ],
  key:"Unexplained haemoptysis at 40 or over means a suspected cancer pathway referral for lung cancer. An urgent chest X-ray is for 2 or more symptoms (or 1 if ever smoked).",
  ref:"NICE NG12 Suspected cancer: recognition and referral (lung)"
},
{
  topic:"Lung cancer: paraneoplastic hyponatraemia",
  stem:"A 66-year-old man who smokes has weight loss and confusion. A chest X-ray shows a central hilar mass. Sodium is 119 mmol/L, serum osmolality is low, urine osmolality is 520 mOsm/kg, urine sodium is 60 mmol/L, and he is clinically euvolaemic. Thyroid and cortisol tests are normal.",
  lead:"Which type of lung cancer is most likely?",
  options:[
    "Small cell lung carcinoma",
    "Squamous cell carcinoma",
    "Adenocarcinoma",
    "Large cell carcinoma",
    "Bronchial carcinoid"
  ],
  answer:0,
  explain:[
    "This is SIADH: hypo-osmolar hyponatraemia with inappropriately concentrated urine (above 100 mOsm/kg), high urine sodium (above 30 mmol/L) and euvolaemia, with normal thyroid and adrenal function.",
    "Small cell lung cancer (central, strongly smoking-related, neuroendocrine) causes ectopic ADH (SIADH), ectopic ACTH (Cushing's with hypokalaemia), and Lambert-Eaton myasthenic syndrome.",
    "Squamous cell carcinoma (central, cavitating) causes hypercalcaemia via PTH-related peptide. Adenocarcinoma (peripheral, the commonest type, seen in non-smokers) is associated with hypertrophic pulmonary osteoarthropathy and gynaecomastia.",
    "Treatment of SIADH: fluid restriction, treat the cause, and consider tolvaptan with specialist input. Correct chronic hyponatraemia slowly (no more than 10 mmol/L in 24 hours) to avoid osmotic demyelination.",
    "Small cell lung cancer is usually metastatic at diagnosis and is treated with chemotherapy with or without radiotherapy."
  ],
  why:[
    "",
    "Squamous cell is classically associated with hypercalcaemia (PTHrP).",
    "Adenocarcinoma is usually peripheral and less associated with SIADH.",
    "Large cell carcinoma is less associated with SIADH (sometimes gynaecomastia).",
    "Carcinoid causes flushing and diarrhoea (carcinoid syndrome with liver metastases)."
  ],
  key:"Small cell lung cancer causes SIADH, ectopic ACTH and Lambert-Eaton. Squamous cell causes hypercalcaemia (PTHrP). Adenocarcinoma is peripheral and the commonest type.",
  ref:"NICE NG122 Lung cancer: diagnosis and management; Society for Endocrinology hyponatraemia guidance"
},
{
  topic:"Primary spontaneous pneumothorax: minimal symptoms",
  stem:"A 22-year-old tall, thin man who smokes has sudden left-sided chest pain that has since eased. He has no breathlessness at rest and is comfortable. RR 16/min, SpO2 98% on air, HR 82/min, BP normal. A chest X-ray shows a left pneumothorax with a 2.5 cm rim at the hilum. He has no lung disease and lives with his family nearby.",
  lead:"According to BTS 2023 guidance, what is the most appropriate management?",
  options:[
    "Immediate needle decompression",
    "Large-bore surgical chest drain",
    "Urgent video-assisted thoracoscopic surgery (VATS)",
    "Conservative management with outpatient review and safety-netting",
    "High-flow oxygen and admission for 1 week"
  ],
  answer:3,
  explain:[
    "BTS Pleural Disease Guideline (2023): conservative management can be considered for minimally symptomatic (no significant pain or breathlessness and no physiological compromise) or asymptomatic primary spontaneous pneumothorax in adults, regardless of size.",
    "For symptomatic primary spontaneous pneumothorax: ambulatory management (e.g. a pleural vent) in centres with expertise and good support, or needle aspiration or chest drain if not suitable for these.",
    "Secondary pneumothorax (underlying lung disease, or aged over 50 with a significant smoking history) usually needs admission and intervention (chest drain), even when small.",
    "Advise stopping smoking (it increases recurrence), returning if breathless, and avoiding flying until resolution is confirmed on X-ray (usually 1 week after). Avoid diving for life unless definitive surgery is done.",
    "Surgery (VATS pleurodesis or bullectomy) is offered for a second ipsilateral or first contralateral pneumothorax, a persistent air leak, or high-risk occupations."
  ],
  why:[
    "Needle decompression is for tension pneumothorax with haemodynamic compromise.",
    "A drain isn't needed when he is minimally symptomatic.",
    "Surgery is for recurrence or a persistent air leak, not a first episode.",
    "",
    "Routine admission and high-flow oxygen aren't needed in a minimally symptomatic primary pneumothorax."
  ],
  key:"Primary spontaneous pneumothorax with minimal symptoms: conservative management regardless of size (BTS 2023). If symptomatic, ambulatory device, aspiration or drain. Secondary pneumothorax: usually a drain.",
  ref:"BTS Guideline for Pleural Disease (2023)"
},
{
  topic:"Tension pneumothorax",
  stem:"A 30-year-old man is brought to the emergency department after a motorbike crash. He is severely breathless and agitated. BP 74/40 mmHg, HR 138/min, SpO2 82% on high-flow oxygen. The trachea is deviated to the left, the right hemithorax is hyper-resonant with absent breath sounds, and his neck veins are distended.",
  lead:"What is the most appropriate immediate action?",
  options:[
    "Urgent chest X-ray to confirm the diagnosis",
    "Immediate decompression of the right chest (needle or finger thoracostomy), followed by a chest drain",
    "CT chest",
    "IV fluid bolus and reassess in 30 minutes",
    "Intubate and ventilate before any chest intervention"
  ],
  answer:1,
  explain:[
    "Tension pneumothorax is a clinical diagnosis: respiratory distress, hypoxia, hypotension, tachycardia, tracheal deviation away from the affected side, hyper-resonance, absent breath sounds and raised JVP. Don't delay for imaging.",
    "Immediate decompression: needle decompression (in adults, ATLS recommends the 4th or 5th intercostal space just anterior to the mid-axillary line; the 2nd intercostal space mid-clavicular line is the traditional site) or finger thoracostomy in trauma.",
    "Then insert a chest drain in the 'safe triangle' (bordered by the lateral edge of pectoralis major, the anterior border of latissimus dorsi, and a line at the level of the nipple, 5th intercostal space).",
    "Positive pressure ventilation can rapidly worsen a tension pneumothorax, so decompress first.",
    "Follow an ABCDE trauma approach and look for other injuries (haemothorax, flail chest, tamponade)."
  ],
  why:[
    "Waiting for X-ray confirmation in tension pneumothorax can be fatal.",
    "",
    "CT delays life-saving treatment.",
    "Fluids won't resolve obstructive shock from tension.",
    "Positive pressure ventilation before decompression worsens tension physiology."
  ],
  key:"Tension pneumothorax is a clinical diagnosis: decompress immediately (needle or finger thoracostomy) without waiting for an X-ray, then insert a chest drain.",
  ref:"ATLS / RCUK trauma guidance; BTS Pleural Disease Guideline (2023)"
},
{
  topic:"Obstructive sleep apnoea: treatment and driving",
  stem:"A 52-year-old lorry driver with a BMI of 36 kg/m² has loud snoring, witnessed apnoeas and daytime sleepiness. He nearly fell asleep at the wheel last month. His Epworth Sleepiness Scale score is 16. Home respiratory polygraphy shows an apnoea-hypopnoea index of 34 events per hour.",
  lead:"What is the most appropriate management?",
  options:[
    "Mandibular advancement splint and continue driving",
    "Sleeping tablets",
    "Reassure him; no treatment needed",
    "Tonsillectomy",
    "CPAP and weight loss advice; advise him to stop driving and to inform the DVLA until his symptoms are controlled"
  ],
  answer:4,
  explain:[
    "Obstructive sleep apnoea/hypopnoea syndrome (OSAHS): severity by AHI is mild 5-14, moderate 15-30 and severe above 30 events per hour. He has severe OSA with excessive sleepiness.",
    "NICE NG202: offer fixed-level CPAP to adults with moderate or severe OSAHS. Consider it for mild OSAHS if symptoms affect quality of life and lifestyle changes haven't worked.",
    "Lifestyle: weight loss, reduce alcohol and sedatives, stop smoking, and treat comorbidities (hypertension, diabetes).",
    "DVLA: anyone with moderate or severe OSA with excessive sleepiness while awake must not drive and must inform the DVLA. Group 2 (lorry and bus) drivers need confirmed control and adherence before relicensing.",
    "Assessment: Epworth Sleepiness Scale and STOP-Bang, with home respiratory polygraphy or oximetry for diagnosis. Mandibular advancement splints are for mild OSAHS or people who can't tolerate CPAP."
  ],
  why:[
    "A splint is for mild disease or CPAP intolerance, and driving is unsafe.",
    "Sedatives worsen OSA.",
    "Severe OSA with sleepiness needs treatment.",
    "Tonsillectomy is mainly for children with tonsillar hypertrophy.",
    ""
  ],
  key:"Moderate or severe OSA (AHI 15 or more) with sleepiness: CPAP plus weight loss. Stop driving and inform the DVLA until controlled (Group 2 drivers need confirmed control).",
  ref:"NICE NG202 Obstructive sleep apnoea/hypopnoea syndrome and obesity hypoventilation syndrome; DVLA guidance"
},
{
  topic:"Sarcoidosis: Löfgren syndrome",
  stem:"A 29-year-old woman has 2 weeks of painful red nodules on both shins, fever, and painful swollen ankles. She has a mild dry cough. A chest X-ray shows bilateral hilar lymphadenopathy with clear lung fields. Serum calcium is normal, and ACE is raised.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Pulmonary tuberculosis",
    "Lymphoma",
    "Löfgren syndrome (acute sarcoidosis)",
    "Rheumatic fever",
    "Reactive arthritis"
  ],
  answer:2,
  explain:[
    "Löfgren syndrome is an acute presentation of sarcoidosis: erythema nodosum, bilateral hilar lymphadenopathy, arthralgia (often ankles) and fever. It is common in young adults and has an excellent prognosis, usually resolving spontaneously within 2 years.",
    "Sarcoidosis is a multisystem non-caseating granulomatous disease. It affects the lungs (BHL, interstitial disease), skin (lupus pernio), eyes (uveitis), heart (heart block), nerves (facial palsy) and kidneys, and causes hypercalcaemia (macrophage 1-alpha-hydroxylase).",
    "Investigations: CXR staging, CT, lung function, serum calcium, ACE, ECG, eye examination, and tissue biopsy (EBUS-guided node biopsy) when the diagnosis is unclear.",
    "Management: Löfgren syndrome needs NSAIDs for symptoms only. Corticosteroids are for progressive lung disease, hypercalcaemia, or eye, cardiac or neurological involvement.",
    "Exclude TB and lymphoma when the presentation is atypical."
  ],
  why:[
    "TB doesn't usually cause symmetrical BHL with erythema nodosum and arthritis together. It causes systemic symptoms and upper-zone changes.",
    "Lymphoma causes lymphadenopathy, but the triad points to sarcoidosis.",
    "",
    "Rheumatic fever needs a preceding streptococcal infection and causes carditis, not BHL.",
    "Reactive arthritis follows GI or GU infection and doesn't cause BHL."
  ],
  key:"Erythema nodosum, bilateral hilar lymphadenopathy, ankle arthritis and fever means Löfgren syndrome (acute sarcoidosis). It is self-limiting, so use NSAIDs. Steroids only for organ-threatening disease.",
  ref:"BTS clinical statement on pulmonary sarcoidosis (2021)"
},
{
  topic:"Idiopathic pulmonary fibrosis",
  stem:"A 72-year-old retired accountant has 18 months of progressive exertional breathlessness and a dry cough. He has finger clubbing and fine 'velcro' bibasal end-inspiratory crackles. Spirometry shows a restrictive pattern with a reduced gas transfer (TLCO). High-resolution CT shows basal, subpleural reticulation with honeycombing. He has no occupational exposures, connective tissue disease or relevant medicines.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Hypersensitivity pneumonitis",
    "Sarcoidosis",
    "Bronchiectasis",
    "Idiopathic pulmonary fibrosis",
    "Asbestosis"
  ],
  answer:3,
  explain:[
    "Idiopathic pulmonary fibrosis (IPF) presents in older adults (usually over 60, more often men) with progressive exertional breathlessness, dry cough, clubbing and fine bibasal crackles.",
    "HRCT shows a usual interstitial pneumonia (UIP) pattern: basal, subpleural reticulation with honeycombing and traction bronchiectasis. Lung function is restrictive with reduced TLCO.",
    "Exclude secondary causes: hypersensitivity pneumonitis (upper zone, exposures such as birds or mould), connective tissue disease, asbestos, and drugs (amiodarone, methotrexate, nitrofurantoin). Diagnose through an ILD MDT.",
    "NICE: antifibrotic drugs (pirfenidone or nintedanib) slow the decline in FVC. Also offer pulmonary rehabilitation, oxygen if hypoxic, stopping smoking, and palliative and transplant assessment where appropriate.",
    "Prognosis is poor, with median survival around 3-5 years from diagnosis."
  ],
  why:[
    "Hypersensitivity pneumonitis needs an exposure and is often upper or mid-zone predominant.",
    "Sarcoidosis usually affects younger people with upper-zone or perihilar disease and BHL.",
    "Bronchiectasis causes a chronic productive cough and coarse crackles.",
    "",
    "Asbestosis needs asbestos exposure (often with pleural plaques)."
  ],
  key:"Older adult with clubbing, fine bibasal crackles, restrictive spirometry with low TLCO and a UIP pattern on HRCT means IPF. Antifibrotics (pirfenidone or nintedanib) slow decline.",
  ref:"NICE CG163 Idiopathic pulmonary fibrosis in adults; NICE TA504 / TA864"
},
{
  topic:"Bronchiectasis: exacerbation management",
  stem:"A 55-year-old woman with known bronchiectasis has 4 days of increased cough, increased volume of thicker, darker sputum, and increased breathlessness. She is well enough to be managed at home. Her previous sputum cultures grew Haemophilus influenzae sensitive to amoxicillin.",
  lead:"What is the most appropriate management?",
  options:[
    "Send a sputum sample for culture, then start amoxicillin for 7-14 days, guided by previous cultures",
    "No antibiotics unless she has a fever",
    "Inhaled corticosteroids",
    "Antibiotics for 3 days",
    "Start long-term azithromycin today"
  ],
  answer:0,
  explain:[
    "NICE NG117 (bronchiectasis, antimicrobial prescribing): for an acute exacerbation, send a sputum sample for culture and offer an antibiotic, taking previous sputum results into account.",
    "Empirical choice without previous results: amoxicillin, or clarithromycin or doxycycline. Course length is 7-14 days, based on severity and previous response.",
    "Airway clearance techniques (taught by a respiratory physiotherapist) are central to long-term management. Mucoactive agents may help.",
    "Patients with 3 or more exacerbations a year may be considered for long-term macrolide prophylaxis (specialist decision). Pseudomonas colonisation may need eradication treatment.",
    "Investigate causes: CT chest confirms the diagnosis. Check immunoglobulins, Aspergillus serology (ABPA), CF testing if appropriate, and consider primary ciliary dyskinesia."
  ],
  why:[
    "",
    "Antibiotics are indicated for an exacerbation even without fever.",
    "ICS aren't used for bronchiectasis exacerbations.",
    "3 days is too short. Bronchiectasis exacerbations need 7-14 days.",
    "Prophylaxis is a specialist decision for frequent exacerbators and doesn't treat this exacerbation."
  ],
  key:"Bronchiectasis exacerbation: send sputum, then give an antibiotic for 7-14 days guided by previous cultures (empirically amoxicillin). Airway clearance is the mainstay.",
  ref:"NICE NG117 Bronchiectasis (non-cystic fibrosis), acute exacerbation: antimicrobial prescribing"
},
{
  topic:"Pleural effusion: exudate investigation",
  stem:"A 74-year-old man has 6 weeks of breathlessness and weight loss. A chest X-ray shows a large unilateral right pleural effusion. He has no heart failure, and his albumin is normal. Diagnostic aspiration under ultrasound guidance gives a straw-coloured fluid with fluid protein 42 g/L (serum protein 68 g/L) and fluid LDH 380 U/L (serum LDH upper limit 250 U/L).",
  lead:"Which is the most likely explanation of these fluid results?",
  options:[
    "A transudate due to cirrhosis",
    "A transudate due to nephrotic syndrome",
    "A transudate due to hypothyroidism",
    "An exudate, which in this context raises concern for malignancy",
    "Normal pleural fluid"
  ],
  answer:3,
  explain:[
    "Light's criteria: an effusion is an exudate if any of the following are met: pleural fluid protein / serum protein above 0.5; fluid LDH / serum LDH above 0.6; or fluid LDH above two-thirds of the upper limit of normal serum LDH.",
    "Here: protein ratio 0.62 and fluid LDH above 167 U/L (two-thirds of 250), so this is an exudate.",
    "Exudates: malignancy (lung, breast, mesothelioma, lymphoma), parapneumonic effusion or empyema, TB, PE, and rheumatoid arthritis. Transudates: heart failure, cirrhosis, nephrotic syndrome and hypoalbuminaemia, and hypothyroidism.",
    "BTS 2023: send fluid for cytology, microbiology (including AFB), pH, glucose, protein and LDH. A pH below 7.2 in a parapneumonic effusion indicates the need for chest drain insertion.",
    "With suspected malignancy, CT thorax with contrast is next, followed by pleural biopsy (image-guided or thoracoscopic) if cytology is negative."
  ],
  why:[
    "Cirrhosis causes a transudate. These results meet exudate criteria.",
    "Nephrotic syndrome causes a transudate from low oncotic pressure.",
    "Hypothyroidism causes a transudate.",
    "",
    "Normal pleural fluid is a tiny volume. This is pathological."
  ],
  key:"Light's criteria: exudate if fluid/serum protein is above 0.5, fluid/serum LDH is above 0.6, or fluid LDH is above two-thirds of the upper limit of normal. A unilateral exudate with weight loss raises concern for malignancy.",
  ref:"BTS Guideline for Pleural Disease (2023)"
},
{
  topic:"Community-acquired pneumonia severity: CURB-65",
  stem:"A 79-year-old woman has 3 days of productive cough and fever. She is newly confused (AMT 6/10), with RR 32/min, BP 92/54 mmHg, and urea 9.1 mmol/L. A chest X-ray shows right lower lobe consolidation.",
  lead:"What is her CURB-65 score and the most appropriate place of care?",
  options:[
    "Score 2; manage at home",
    "Score 3; short stay in the GP surgery",
    "Score 1; oral antibiotics at home",
    "Score 0; no antibiotics",
    "Score 5; hospital admission with consideration of critical care (high severity)"
  ],
  answer:4,
  explain:[
    "CURB-65 scores 1 point each for: Confusion (AMT 8 or less, or new disorientation); Urea above 7 mmol/L; Respiratory rate 30/min or more; low BP (systolic below 90 or diastolic 60 or below); age 65 or over.",
    "Here: confusion, urea 9.1, RR 32, diastolic 54 and age 79, so the score is 5.",
    "NICE NG138 / CG191: score 0-1 is low severity (consider home treatment); 2 is moderate (consider hospital); 3-5 is high severity (urgent admission and assessment for critical care, especially at 4-5).",
    "High-severity CAP antibiotics (NG138): co-amoxiclav plus clarithromycin (IV if needed), reviewing at 48 hours. Give antibiotics within 4 hours of presentation, or within 1 hour if sepsis is suspected.",
    "In primary care, CRB-65 (without urea) is used."
  ],
  why:[
    "This undercounts. She scores 5.",
    "This undercounts, and a high score needs hospital care.",
    "This undercounts.",
    "She clearly has pneumonia with high severity features.",
    ""
  ],
  key:"CURB-65 (confusion, urea above 7, RR 30 or more, low BP, age 65 or over): 0-1 home, 2 consider hospital, 3-5 high severity (consider ICU at 4-5).",
  ref:"NICE CG191 Pneumonia in adults; NICE NG138 Pneumonia (community-acquired): antimicrobial prescribing"
}
]);
