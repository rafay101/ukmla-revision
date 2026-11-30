addBatch("Gastroenterology", [
{
  topic:"Upper GI bleed: risk assessment",
  stem:"A 38-year-old man vomited a small amount of blood after a night of heavy drinking and repeated retching. He is now well. HR 78/min, BP 128/80 mmHg, Hb 148 g/L and urea 5.2 mmol/L. He has no melaena, syncope, liver disease or heart failure.",
  lead:"According to NICE, what is the most appropriate next step?",
  options:[
    "Emergency endoscopy within 1 hour",
    "Calculate the Glasgow-Blatchford score; with a score of 0, consider early discharge with outpatient follow-up",
    "Admit for blood transfusion",
    "Start IV terlipressin",
    "Start an IV PPI infusion before endoscopy"
  ],
  answer:1,
  explain:[
    "NICE CG141: use formal risk scores for all patients with acute upper GI bleeding: the Glasgow-Blatchford score at first assessment, and the full Rockall score after endoscopy.",
    "The Blatchford score uses urea, Hb, systolic BP, pulse, melaena, syncope, hepatic disease and cardiac failure. A score of 0 identifies low-risk patients who can be considered for early discharge and outpatient management.",
    "His presentation, haematemesis after retching from alcohol, suggests a Mallory-Weiss tear, which usually heals spontaneously.",
    "Offer endoscopy within 24 hours to stable patients, and immediately after resuscitation to unstable patients with severe bleeding.",
    "Don't give acid suppression before endoscopy for suspected non-variceal bleeding."
  ],
  why:[
    "Immediate endoscopy is for unstable patients with severe bleeding.",
    "",
    "Transfusion isn't indicated with a normal Hb and stable observations.",
    "Terlipressin is for suspected variceal bleeding in liver disease.",
    "NICE says not to offer PPIs before endoscopy for suspected non-variceal bleeding."
  ],
  key:"Use the Glasgow-Blatchford score in upper GI bleeding. A score of 0 can be considered for early discharge. Endoscopy within 24 hours if stable, immediately if unstable.",
  ref:"NICE CG141 Acute upper gastrointestinal bleeding in over 16s"
},
{
  topic:"Unstable upper GI bleed",
  stem:"A 66-year-old man on naproxen for osteoarthritis presents with large-volume haematemesis and melaena. HR 128/min, BP 82/50 mmHg, Hb 72 g/L. He has no liver disease. Two large-bore cannulas are in place and the major haemorrhage protocol has been activated.",
  lead:"What is the most appropriate timing of endoscopy?",
  options:[
    "Within 72 hours",
    "Once he has received a PPI infusion for 24 hours",
    "Elective outpatient endoscopy",
    "Immediately after resuscitation",
    "Only if he rebleeds"
  ],
  answer:3,
  explain:[
    "NICE CG141: offer endoscopy to unstable patients with severe acute upper GI bleeding immediately after resuscitation, and within 24 hours to all others.",
    "Resuscitation: large-bore IV access, crystalloid then blood, and transfusion per massive haemorrhage protocols. Use restrictive transfusion thresholds (Hb around 70-80 g/L) in stable patients, but transfuse freely in massive bleeding.",
    "Give platelets if actively bleeding with platelets below 50 × 10⁹/L, FFP if fibrinogen or clotting is deranged, and PCC for warfarin-associated bleeding.",
    "Endoscopic treatment of non-variceal bleeding: a mechanical method (clips) with or without adrenaline, thermal coagulation with adrenaline, or fibrin or thrombin with adrenaline. Never adrenaline alone.",
    "If rebleeding occurs after endoscopic treatment, repeat endoscopy or arrange interventional radiology (embolisation), then surgery. Stop NSAIDs and give a PPI after endoscopy if there are stigmata of recent haemorrhage."
  ],
  why:[
    "An unstable patient needs urgent endoscopy, not delay.",
    "PPIs aren't given before endoscopy, and endoscopy shouldn't be delayed for them.",
    "Outpatient endoscopy is for stable, low-risk people.",
    "",
    "Waiting for rebleeding is unsafe with ongoing major haemorrhage."
  ],
  key:"Unstable upper GI bleeding: resuscitate (major haemorrhage protocol), then endoscopy immediately. Stable patients need endoscopy within 24 hours.",
  ref:"NICE CG141 Acute upper gastrointestinal bleeding in over 16s"
},
{
  topic:"Acid suppression in non-variceal bleeding",
  stem:"A 59-year-old woman with melaena and a Blatchford score of 9 is haemodynamically stable after fluids. She has no liver disease. Endoscopy is planned for the morning. The FY1 asks whether to start an IV PPI infusion now.",
  lead:"According to NICE, what is the correct approach?",
  options:[
    "Start a high-dose IV PPI infusion now before endoscopy",
    "Give IV tranexamic acid routinely",
    "Start an H2-receptor antagonist now",
    "Give terlipressin",
    "Don't give acid suppression before endoscopy; give a PPI after endoscopy if there are stigmata of recent haemorrhage"
  ],
  answer:4,
  explain:[
    "NICE CG141: don't offer acid-suppression drugs (PPIs or H2-receptor antagonists) before endoscopy to people with suspected non-variceal upper GI bleeding.",
    "Offer PPIs to people with non-variceal bleeding and stigmata of recent haemorrhage shown at endoscopy (e.g. active bleeding, a visible vessel, adherent clot).",
    "Tranexamic acid doesn't reduce mortality in GI bleeding and increases venous thromboembolism (HALT-IT trial). It isn't recommended routinely.",
    "Terlipressin is for suspected variceal bleeding.",
    "Review anticoagulants and antiplatelets. Restart aspirin for secondary prevention once haemostasis is achieved, after discussion."
  ],
  why:[
    "NICE says not to give PPIs before endoscopy in suspected non-variceal bleeding.",
    "Tranexamic acid doesn't reduce mortality in GI bleeding and increases VTE.",
    "H2-receptor antagonists are also not recommended before endoscopy.",
    "Terlipressin is for variceal bleeding.",
    ""
  ],
  key:"Suspected non-variceal upper GI bleeding: no PPI before endoscopy. Give a PPI after endoscopy if there are stigmata of recent haemorrhage. No routine tranexamic acid.",
  ref:"NICE CG141 Acute upper gastrointestinal bleeding; HALT-IT trial"
},
{
  topic:"Variceal bleeding: initial management",
  stem:"A 52-year-old man with alcohol-related cirrhosis presents with large haematemesis. HR 118/min, BP 92/58 mmHg. He has ascites, spider naevi and jaundice. He has been given blood through the major haemorrhage protocol.",
  lead:"Which drug treatment is most appropriate at presentation, before endoscopy?",
  options:[
    "IV terlipressin and prophylactic IV antibiotics, with endoscopy and band ligation of oesophageal varices after resuscitation",
    "IV PPI infusion only",
    "IV vitamin K only",
    "IV propranolol",
    "Tranexamic acid alone"
  ],
  answer:0,
  explain:[
    "Suspect variceal bleeding in anyone with known or suspected cirrhosis or portal hypertension.",
    "NICE CG141: offer terlipressin at presentation to people with suspected variceal bleeding (a vasoconstrictor that reduces portal pressure), stopping after definitive haemostasis or 5 days. Offer prophylactic antibiotics at presentation, which reduce infection, rebleeding and mortality.",
    "Endoscopy: band ligation for oesophageal varices. For gastric varices, use endoscopic injection of N-butyl-2-cyanoacrylate. Consider TIPS if band ligation doesn't control bleeding.",
    "Avoid over-transfusion, which raises portal pressure. Use restrictive transfusion thresholds once stable. Correct clotting where relevant, protect the airway, and watch for alcohol withdrawal and encephalopathy (lactulose).",
    "Secondary prevention: non-selective beta-blocker (propranolol or carvedilol) plus repeated band ligation."
  ],
  why:[
    "",
    "PPIs aren't the key treatment for varices.",
    "Vitamin K alone doesn't control variceal bleeding.",
    "Beta-blockers are used for prevention, not in an acutely hypotensive bleed.",
    "Tranexamic acid isn't effective for variceal bleeding."
  ],
  key:"Suspected variceal bleeding: terlipressin plus prophylactic antibiotics at presentation, then band ligation. TIPS if uncontrolled. Avoid over-transfusion.",
  ref:"NICE CG141 Acute upper gastrointestinal bleeding (variceal bleeding); BSG/Baveno guidance"
},
{
  topic:"Refractory variceal bleeding",
  stem:"A 47-year-old woman with cirrhosis has bleeding oesophageal varices. Despite terlipressin, antibiotics and two attempts at band ligation, she continues to bleed. She is intubated, and a balloon tamponade tube has been placed as a temporary measure.",
  lead:"What is the most appropriate next definitive step?",
  options:[
    "Repeat band ligation a third time only",
    "Start IV omeprazole",
    "Transjugular intrahepatic portosystemic shunt (TIPS)",
    "Start propranolol",
    "Liver biopsy"
  ],
  answer:2,
  explain:[
    "NICE CG141: consider TIPS if bleeding from oesophageal varices isn't controlled by band ligation.",
    "TIPS creates a shunt between the hepatic and portal veins through the liver, lowering portal pressure. A balloon tamponade tube (e.g. Sengstaken-Blakemore) is a temporary bridge for up to 24 hours.",
    "Complications of TIPS include hepatic encephalopathy and liver failure.",
    "In selected patients with high-risk features (Child-Pugh C or B with active bleeding), 'pre-emptive' TIPS within 72 hours improves survival.",
    "Refer to a transplant centre where appropriate."
  ],
  why:[
    "Repeated failed banding without escalation risks death.",
    "PPIs don't control variceal bleeding.",
    "",
    "Beta-blockers are for prevention and are inappropriate in active haemorrhage with shock.",
    "Biopsy doesn't control bleeding."
  ],
  key:"Variceal bleeding not controlled by band ligation: TIPS (balloon tamponade as a temporary bridge). Encephalopathy is a key complication.",
  ref:"NICE CG141 Acute upper gastrointestinal bleeding (variceal); Baveno VII consensus"
},
{
  topic:"H. pylori testing: PPI washout",
  stem:"A 42-year-old man has 2 months of epigastric discomfort after meals with no alarm features. He bought omeprazole over the counter and has been taking it for 3 weeks. The GP plans to test for Helicobacter pylori with a urea breath test.",
  lead:"What advice should he be given before the test?",
  options:[
    "Continue the omeprazole, as it doesn't affect the test",
    "Stop omeprazole for 48 hours",
    "Take an antibiotic course first",
    "Have an endoscopy instead, as breath tests are unreliable",
    "Stop the omeprazole for 2 weeks before the breath test (and avoid antibiotics for 4 weeks)"
  ],
  answer:4,
  explain:[
    "NICE CG184: leave a 2-week washout period after PPI use before testing for H. pylori with a breath test or stool antigen test. PPIs suppress H. pylori and cause false-negative results.",
    "Antibiotics also cause false negatives. Avoid them for 4 weeks before testing.",
    "For uninvestigated dyspepsia without alarm features: offer lifestyle advice and either 4 weeks of full-dose PPI or H. pylori test and treat. If one fails, try the other.",
    "Serology can't distinguish active from past infection and isn't recommended for test of cure.",
    "Retest after eradication only in specific situations (e.g. peptic ulcer, persistent symptoms), using a breath test."
  ],
  why:[
    "PPIs cause false-negative breath and stool antigen tests.",
    "48 hours isn't long enough. The washout is 2 weeks.",
    "Antibiotics also cause false negatives.",
    "Breath and stool antigen tests are reliable non-invasive tests when done correctly.",
    ""
  ],
  key:"Stop PPIs for 2 weeks (and antibiotics for 4 weeks) before an H. pylori breath or stool antigen test, to avoid false negatives.",
  ref:"NICE CG184 Gastro-oesophageal reflux disease and dyspepsia in adults"
},
{
  topic:"H. pylori eradication therapy",
  stem:"A 45-year-old woman with dyspepsia has a positive H. pylori stool antigen test. She has no penicillin allergy and hasn't taken clarithromycin or metronidazole before.",
  lead:"What is the most appropriate first-line eradication regimen?",
  options:[
    "A PPI plus amoxicillin plus either clarithromycin or metronidazole, twice daily for 7 days",
    "Amoxicillin alone for 7 days",
    "A PPI alone for 8 weeks",
    "Clarithromycin alone for 14 days",
    "Ciprofloxacin for 5 days"
  ],
  answer:0,
  explain:[
    "NICE CG184 and the NICE antimicrobial summary: offer a 7-day, twice-daily triple therapy with a PPI, amoxicillin, and either clarithromycin or metronidazole, choosing the antibiotic the person has had least previous exposure to.",
    "For penicillin allergy: PPI plus clarithromycin plus metronidazole (or, if previously exposed to clarithromycin, PPI plus bismuth plus metronidazole plus tetracycline).",
    "Second-line regimens depend on what was used first (e.g. PPI, amoxicillin, and clarithromycin or metronidazole, whichever wasn't used, or levofloxacin-based regimens).",
    "Adherence is crucial. Warn about side effects (e.g. metronidazole and alcohol).",
    "Retest with a breath test (after a 2-week PPI washout) if symptoms persist, or for peptic ulcers."
  ],
  why:[
    "",
    "Monotherapy has very low eradication rates and promotes resistance.",
    "A PPI alone doesn't eradicate H. pylori.",
    "Clarithromycin alone fails and promotes resistance.",
    "Ciprofloxacin isn't a first-line regimen."
  ],
  key:"H. pylori first-line: PPI + amoxicillin + clarithromycin or metronidazole, twice daily for 7 days. If penicillin allergic: PPI + clarithromycin + metronidazole.",
  ref:"NICE CG184 Dyspepsia; NICE H. pylori eradication antimicrobial summary"
},
{
  topic:"Dysphagia: urgent endoscopy",
  stem:"A 68-year-old man has 6 weeks of progressive difficulty swallowing solid food, which now sticks behind his lower sternum. He has lost 5 kg. He smokes and has a long history of heartburn. Examination is normal.",
  lead:"According to NICE, what is the most appropriate action?",
  options:[
    "Trial of a PPI for 8 weeks, then review",
    "Barium swallow in 3 months",
    "Offer an urgent direct-access upper GI endoscopy (within 2 weeks) to assess for oesophageal cancer",
    "Routine ENT referral",
    "Reassure, as this is reflux"
  ],
  answer:2,
  explain:[
    "NICE NG12: offer urgent direct-access upper GI endoscopy (within 2 weeks) to assess for oesophageal or stomach cancer in people with dysphagia (at any age), or aged 55 or over with weight loss and upper abdominal pain, reflux or dyspepsia.",
    "Progressive dysphagia to solids then liquids, with weight loss, is typical of oesophageal cancer. Risk factors: smoking, alcohol, GORD and Barrett's oesophagus, obesity (adenocarcinoma), and achalasia.",
    "Adenocarcinoma usually affects the lower oesophagus (linked to Barrett's and reflux). Squamous cell carcinoma usually affects the upper and middle oesophagus (linked to smoking and alcohol).",
    "Staging: CT chest, abdomen and pelvis, PET-CT, and endoscopic ultrasound. Treatment depends on stage (neoadjuvant chemoradiotherapy and oesophagectomy, or palliative stenting).",
    "Red-flag dysphagia should never be managed with a PPI trial alone."
  ],
  why:[
    "A PPI trial delays cancer diagnosis in red-flag dysphagia.",
    "Endoscopy (with biopsy) is the first-line test, urgently.",
    "",
    "Dysphagia felt retrosternally is oesophageal, not ENT.",
    "Progressive dysphagia with weight loss is an alarm feature."
  ],
  key:"Dysphagia at any age means an urgent direct-access endoscopy within 2 weeks (NICE NG12), especially with weight loss. Don't use a PPI trial.",
  ref:"NICE NG12 Suspected cancer: recognition and referral (upper GI)"
},
{
  topic:"Barrett's oesophagus",
  stem:"A 57-year-old man with long-standing reflux has an endoscopy. It shows a 4 cm segment of salmon-pink mucosa extending up from the gastro-oesophageal junction. Biopsies show intestinal metaplasia without dysplasia.",
  lead:"What is the most appropriate management?",
  options:[
    "Oesophagectomy",
    "Long-term PPI for reflux symptoms and enrolment in endoscopic surveillance (interval based on length and dysplasia)",
    "Radiofrequency ablation for non-dysplastic Barrett's",
    "No follow-up needed",
    "Stop the PPI"
  ],
  answer:1,
  explain:[
    "Barrett's oesophagus is replacement of the normal squamous lining of the lower oesophagus by columnar epithelium with intestinal metaplasia. It is caused by chronic reflux, and is a precursor of oesophageal adenocarcinoma.",
    "Risk factors: chronic GORD, male sex, white ethnicity, age over 50, obesity and smoking.",
    "Management: PPI for reflux symptoms, and endoscopic surveillance (BSG guidance). For non-dysplastic Barrett's, the interval is about every 3-5 years depending on segment length. It is shorter if dysplasia is present.",
    "Dysplasia: low-grade dysplasia (confirmed by two pathologists) or high-grade dysplasia is treated endoscopically (endoscopic resection of visible lesions plus radiofrequency ablation). Oesophagectomy is reserved for invasive cancer not suitable for endoscopic therapy.",
    "Lifestyle: weight loss and stopping smoking."
  ],
  why:[
    "Surgery isn't indicated for non-dysplastic Barrett's.",
    "",
    "Ablation isn't recommended for non-dysplastic Barrett's.",
    "Barrett's carries a cancer risk, so surveillance is needed.",
    "PPIs control reflux and should continue."
  ],
  key:"Barrett's oesophagus (intestinal metaplasia): PPI plus endoscopic surveillance (every 3-5 years if no dysplasia). Dysplasia is treated with endoscopic resection or ablation.",
  ref:"BSG guidelines on Barrett's oesophagus; NICE CG184"
},
{
  topic:"Achalasia",
  stem:"A 38-year-old woman has 1 year of difficulty swallowing both solids and liquids from the start, with regurgitation of undigested food, especially at night, and a night-time cough. She has lost a little weight. Barium swallow shows a dilated oesophagus tapering to a smooth 'bird's beak' at the gastro-oesophageal junction.",
  lead:"Which investigation confirms the diagnosis?",
  options:[
    "Abdominal ultrasound",
    "24-hour pH monitoring alone",
    "CT abdomen",
    "Oesophageal manometry (after endoscopy to exclude malignancy)",
    "H. pylori breath test"
  ],
  answer:3,
  explain:[
    "Achalasia is failure of the lower oesophageal sphincter to relax and loss of peristalsis, caused by degeneration of inhibitory neurons in the myenteric plexus.",
    "Features: dysphagia for both solids and liquids from the onset (unlike cancer, which progresses from solids to liquids), regurgitation, chest pain, nocturnal cough and aspiration, and weight loss.",
    "Investigations: endoscopy first to exclude malignancy ('pseudoachalasia'), then high-resolution manometry, the diagnostic test (incomplete LOS relaxation and absent peristalsis). Barium swallow shows the 'bird's beak'.",
    "Treatment: pneumatic dilatation, laparoscopic Heller myotomy (with fundoplication), or peroral endoscopic myotomy (POEM). Botulinum toxin injection is used for people unfit for these. Calcium-channel blockers and nitrates have limited benefit.",
    "Long-standing achalasia carries an increased risk of squamous cell carcinoma of the oesophagus."
  ],
  why:[
    "Ultrasound doesn't assess oesophageal motility.",
    "pH monitoring assesses reflux, not achalasia.",
    "CT can show a dilated oesophagus but doesn't confirm the motility disorder.",
    "",
    "H. pylori testing is for dyspepsia."
  ],
  key:"Dysphagia to solids and liquids from the start, with regurgitation and a bird's beak on barium swallow: achalasia, confirmed by manometry after endoscopy excludes cancer.",
  ref:"BSG guidance on oesophageal motility disorders; Chicago classification"
},
{
  topic:"Irritable bowel syndrome: management",
  stem:"A 27-year-old woman has had 18 months of intermittent cramping lower abdominal pain relieved by opening her bowels, bloating, and alternating loose and hard stools, worse with stress. She has no weight loss, rectal bleeding, nocturnal symptoms or family history of bowel cancer or IBD. FBC, CRP, coeliac serology and faecal calprotectin are normal.",
  lead:"What is the most appropriate first-line management?",
  options:[
    "Colonoscopy",
    "Lactulose for the constipation",
    "Explain the diagnosis, give diet and lifestyle advice, and use antispasmodics, laxatives (not lactulose) or loperamide for symptoms",
    "Long-term opioid analgesia",
    "Strict gluten-free diet"
  ],
  answer:2,
  explain:[
    "NICE CG61: consider IBS if there has been abdominal pain or discomfort, bloating or a change in bowel habit for at least 6 months. Diagnose with abdominal pain relieved by defecation or associated with altered bowel frequency or stool form, plus 2 of: altered stool passage, bloating, symptoms made worse by eating, or passage of mucus.",
    "Tests: FBC, ESR or CRP, and coeliac antibodies. Faecal calprotectin helps exclude IBD in people under 50. Don't routinely do colonoscopy, ultrasound, thyroid function tests or hydrogen breath tests in typical IBS without red flags.",
    "First-line: diet and lifestyle advice (regular meals, adequate fluids, limiting caffeine, alcohol, fizzy drinks and insoluble fibre, physical activity), then a low FODMAP diet with a dietitian if needed.",
    "Drugs: antispasmodics (e.g. mebeverine), laxatives for constipation (avoid lactulose, which causes bloating; consider linaclotide if needed), loperamide for diarrhoea. Second-line: a low-dose tricyclic antidepressant (then SSRI).",
    "Refer for psychological therapies (CBT, hypnotherapy) if symptoms persist beyond 12 months despite drug treatment."
  ],
  why:[
    "Colonoscopy isn't needed in typical IBS without red flags and with normal tests.",
    "NICE says not to use lactulose in IBS because it worsens bloating.",
    "",
    "Opioids worsen constipation and cause dependence, including narcotic bowel syndrome.",
    "Coeliac serology is negative. A gluten-free diet isn't indicated."
  ],
  key:"IBS (6 months or more, pain relieved by defecation, normal FBC, CRP, coeliac serology and calprotectin): explanation, diet advice and low FODMAP, antispasmodics, laxatives (not lactulose), loperamide, then low-dose TCA.",
  ref:"NICE CG61 Irritable bowel syndrome in adults"
},
{
  topic:"Change in bowel habit: red flags",
  stem:"A 63-year-old man has had 2 months of looser stools passed more often, and his wife thinks he looks pale. He thought it was 'IBS' because his daughter has it. Hb is 104 g/L with low ferritin. He has no rectal bleeding.",
  lead:"What is the most appropriate next step?",
  options:[
    "Diagnose IBS and start mebeverine",
    "Arrange FIT testing (faecal immunochemical test), and refer on a suspected lower GI cancer pathway if the result is 10 µg Hb/g or more, or if clinical concern remains",
    "Start oral iron and review in 3 months",
    "Arrange a hydrogen breath test",
    "Reassure, as he has no rectal bleeding"
  ],
  answer:1,
  explain:[
    "IBS rarely starts after the age of 50. New bowel symptoms in older adults need investigation for colorectal cancer.",
    "NICE NG12 (2023) and DG56: offer a faecal immunochemical test (FIT) to adults with signs or symptoms suggestive of colorectal cancer, including a change in bowel habit, iron-deficiency anaemia, abdominal pain, weight loss, or a rectal or abdominal mass. Refer on a suspected cancer pathway if FIT is 10 µg Hb/g faeces or more.",
    "People with a rectal mass, unexplained anal mass or ulceration should be referred directly, without FIT. A negative FIT with persisting high clinical suspicion still warrants referral.",
    "Iron-deficiency anaemia in a man (or a postmenopausal woman) always needs GI investigation (BSG): upper and lower GI endoscopy, and coeliac serology.",
    "Don't attribute iron deficiency or new bowel symptoms in this age group to benign causes without investigation."
  ],
  why:[
    "New bowel symptoms with iron deficiency at 63 shouldn't be labelled IBS.",
    "",
    "Iron replacement without investigation could delay a cancer diagnosis.",
    "Breath tests are for suspected SIBO or lactose intolerance, not this presentation.",
    "The absence of bleeding doesn't exclude colorectal cancer."
  ],
  key:"New change in bowel habit or iron-deficiency anaemia in older adults: FIT, and refer on a suspected cancer pathway if FIT is 10 µg Hb/g or more. IBS rarely starts after 50.",
  ref:"NICE NG12 Suspected cancer (colorectal, 2023); NICE DG56 FIT; BSG iron deficiency anaemia guidelines"
},
{
  topic:"Coeliac disease: diagnostic testing",
  stem:"A 34-year-old woman has bloating, loose stools, fatigue and iron-deficiency anaemia. She has already cut down on bread and pasta because she feels better without them, and now eats very little gluten. She asks for a blood test for coeliac disease.",
  lead:"What is the most appropriate advice?",
  options:[
    "Test now; a negative result rules out coeliac disease",
    "Start a strict gluten-free diet without testing",
    "Arrange a stool test for coeliac disease",
    "Eat gluten in more than one meal every day for at least 6 weeks, then test total IgA and IgA tissue transglutaminase (tTG)",
    "HLA-DQ2/DQ8 typing alone to confirm the diagnosis"
  ],
  answer:3,
  explain:[
    "Coeliac serology and biopsy are only accurate while eating gluten.",
    "NICE NG20: advise people to eat some gluten in more than one meal every day for at least 6 weeks before testing. Don't start a gluten-free diet until a specialist confirms the diagnosis.",
    "First-line test: total IgA and IgA tTG. Use IgA endomysial antibodies (EMA) if tTG is weakly positive. Use IgG-based tests (IgG EMA, DGP or tTG) if IgA deficient.",
    "Refer people with positive serology to a gastroenterologist for endoscopic duodenal biopsy (villous atrophy, crypt hyperplasia, intraepithelial lymphocytes).",
    "Offer testing to people with persistent unexplained GI symptoms, IBS-like symptoms, iron, B12 or folate deficiency, faltering growth, type 1 diabetes, autoimmune thyroid disease, dermatitis herpetiformis, or first-degree relatives with coeliac disease."
  ],
  why:[
    "Testing on a gluten-light diet gives false-negative results.",
    "Starting a gluten-free diet without diagnosis makes confirmation difficult and commits to lifelong treatment without evidence.",
    "There is no validated stool test for coeliac disease.",
    "",
    "HLA typing is mainly useful for its negative predictive value (ruling out), not to confirm diagnosis."
  ],
  key:"Coeliac testing: eat gluten in more than one meal daily for at least 6 weeks, then test total IgA and IgA tTG. Refer positives for duodenal biopsy before a gluten-free diet.",
  ref:"NICE NG20 Coeliac disease: recognition, assessment and management"
},
{
  topic:"Coeliac disease: long-term care",
  stem:"A 29-year-old man has just had coeliac disease confirmed on duodenal biopsy. He has started a gluten-free diet with dietitian support. Blood tests show mild iron deficiency and low vitamin D. His spleen is not enlarged, but a blood film shows Howell-Jolly bodies.",
  lead:"Which additional measure is most important?",
  options:[
    "Start long-term oral prednisolone",
    "Lifelong azathioprine",
    "Repeat duodenal biopsy every year",
    "Allow small amounts of gluten once a week",
    "Offer pneumococcal vaccination because of hyposplenism, alongside annual review, and replacement of iron and vitamin D"
  ],
  answer:4,
  explain:[
    "Treatment of coeliac disease is a lifelong strict gluten-free diet, with dietitian support and information about cross-contamination. Oats may be tolerated by many people if uncontaminated.",
    "Coeliac disease can cause functional hyposplenism (Howell-Jolly bodies on the film). Pneumococcal vaccination is recommended (BSG), and consideration of other vaccines.",
    "NICE NG20: offer an annual review to check symptoms, weight and BMI, adherence, and the need for specialist input or nutritional support. Correct deficiencies (iron, folate, B12, vitamin D, calcium) and assess bone health (DEXA where indicated).",
    "Complications: osteoporosis, anaemia, refractory coeliac disease, enteropathy-associated T-cell lymphoma and small bowel adenocarcinoma. These are reduced by adherence.",
    "Persistent symptoms usually mean ongoing gluten exposure. Repeat serology can monitor adherence."
  ],
  why:[
    "Steroids are only for refractory coeliac disease under specialist care.",
    "Immunosuppression isn't routine treatment.",
    "Routine annual biopsy isn't needed. Serology and symptoms guide follow-up.",
    "Any gluten causes ongoing mucosal damage.",
    ""
  ],
  key:"Coeliac disease: strict lifelong gluten-free diet, annual review, correction of iron, vitamin D and calcium, and pneumococcal vaccination for hyposplenism.",
  ref:"NICE NG20 Coeliac disease; BSG coeliac disease guidelines"
},
{
  topic:"Ulcerative proctitis",
  stem:"A 31-year-old woman has 4 weeks of passing small amounts of blood and mucus with her stools, urgency and tenesmus, about 4 times a day. She is systemically well. Flexible sigmoidoscopy shows continuous inflammation limited to the rectum, and biopsies confirm ulcerative colitis. Stool cultures are negative.",
  lead:"What is the most appropriate first-line treatment to induce remission?",
  options:[
    "A topical aminosalicylate (mesalazine suppository)",
    "Oral prednisolone",
    "IV hydrocortisone",
    "Oral azathioprine",
    "Infliximab"
  ],
  answer:0,
  explain:[
    "Ulcerative colitis involves continuous mucosal inflammation starting in the rectum and extending proximally (proctitis, left-sided, or extensive pancolitis). Bloody diarrhoea, urgency and tenesmus are typical.",
    "NICE NG130: for mild to moderate proctitis, offer a topical aminosalicylate (suppositories or enemas) as first-line. If remission isn't achieved within 4 weeks, consider adding an oral aminosalicylate.",
    "For proctosigmoiditis and left-sided UC: a topical aminosalicylate first-line, then add a high-dose oral aminosalicylate. For extensive UC: a topical aminosalicylate plus a high-dose oral aminosalicylate.",
    "Oral steroids (prednisolone) are added if aminosalicylates fail. Severe disease needs admission and IV steroids.",
    "Maintenance: aminosalicylates. Azathioprine or mercaptopurine, or biologics, for frequent relapses or steroid dependence. Monitor renal function on mesalazine."
  ],
  why:[
    "",
    "Oral steroids are for when aminosalicylates fail.",
    "IV steroids are for acute severe UC.",
    "Thiopurines are maintenance or steroid-sparing agents, not first-line induction.",
    "Biologics are for moderate to severe disease after conventional therapy."
  ],
  key:"Mild to moderate ulcerative proctitis: topical aminosalicylate (suppository) first-line, then add an oral aminosalicylate if no remission at 4 weeks.",
  ref:"NICE NG130 Ulcerative colitis: management"
},
{
  topic:"Acute severe ulcerative colitis",
  stem:"A 26-year-old man with known ulcerative colitis has 10 bloody stools a day. Temperature 38.1°C, HR 104/min, Hb 98 g/L, CRP 92 mg/L and albumin 28 g/L. Abdominal X-ray shows no colonic dilatation. Stool cultures and C. difficile toxin are sent.",
  lead:"What is the most appropriate initial management?",
  options:[
    "Oral mesalazine and outpatient review",
    "Loperamide to reduce stool frequency",
    "Oral budesonide",
    "Admit for IV hydrocortisone, VTE prophylaxis, fluids and daily review by gastroenterology and colorectal surgery, assessing response at 72 hours",
    "Immediate colectomy"
  ],
  answer:3,
  explain:[
    "Acute severe UC (Truelove and Witts): 6 or more bloody stools a day plus at least one sign of systemic toxicity (temperature above 37.8°C, HR over 90/min, Hb below 105 g/L, ESR over 30 mm/h). It is a medical emergency.",
    "Admit for IV corticosteroids (hydrocortisone or methylprednisolone), IV fluids and electrolytes, VTE prophylaxis (low molecular weight heparin, despite the bleeding), stool tests for infection including C. difficile, and abdominal imaging for toxic megacolon.",
    "NICE NG130: involve a gastroenterologist and colorectal surgeon. If there is little or no improvement within 72 hours, or symptoms worsen, consider adding IV ciclosporin or infliximab, or surgery (colectomy).",
    "Avoid antimotility drugs, opioids and anticholinergics, which risk toxic megacolon. Avoid NSAIDs.",
    "Toxic megacolon (colon over 5.5-6 cm), perforation or massive haemorrhage needs urgent colectomy."
  ],
  why:[
    "Acute severe UC needs admission and IV steroids.",
    "Antimotility drugs risk toxic megacolon.",
    "Budesonide is too weak for severe disease.",
    "",
    "Immediate surgery is for complications or failure of medical rescue."
  ],
  key:"Acute severe UC (6 or more bloody stools plus systemic toxicity): admit, IV steroids, LMWH and joint medical and surgical care. No response at 72 hours: ciclosporin or infliximab, or colectomy.",
  ref:"NICE NG130 Ulcerative colitis; BSG IBD guidelines"
},
{
  topic:"Crohn's disease: inducing remission",
  stem:"A 23-year-old woman has 2 months of abdominal pain, diarrhoea without blood, weight loss and mouth ulcers. Colonoscopy shows deep ulcers with skip lesions in the terminal ileum, and biopsies show non-caseating granulomas. This is her first presentation. She smokes. Her disease is moderate in severity.",
  lead:"What is the most appropriate treatment to induce remission?",
  options:[
    "Oral mesalazine as first-line",
    "Azathioprine monotherapy",
    "Methotrexate monotherapy",
    "Antibiotics alone",
    "A conventional glucocorticosteroid (e.g. oral prednisolone), with smoking cessation support"
  ],
  answer:4,
  explain:[
    "Crohn's disease is a transmural, patchy (skip lesion) inflammation that can affect anywhere from mouth to anus, most often the terminal ileum. Non-caseating granulomas are characteristic. Complications include strictures, fistulae and abscesses.",
    "NICE NG129: offer monotherapy with a conventional glucocorticosteroid (prednisolone, methylprednisolone or IV hydrocortisone) to induce remission in a first presentation or a single exacerbation in 12 months.",
    "Consider budesonide (for mild to moderate ileocaecal disease) or aminosalicylates if steroids are contraindicated or declined, explaining they are less effective. Don't use them for severe presentations. Enteral nutrition is an alternative, especially in children.",
    "If there are 2 or more exacerbations in 12 months, or steroids can't be tapered, add azathioprine or mercaptopurine (check TPMT first). Don't use thiopurines or methotrexate alone to induce remission. Biologics (infliximab, adalimumab) are for severe or refractory disease.",
    "Smoking worsens Crohn's disease. Stopping smoking is one of the most effective interventions."
  ],
  why:[
    "Aminosalicylates are less effective in Crohn's disease and are only an option if steroids are unsuitable.",
    "NICE says not to use azathioprine as monotherapy to induce remission.",
    "NICE says not to use methotrexate as monotherapy to induce remission.",
    "Antibiotics are used for perianal disease or abscesses, not to induce remission.",
    ""
  ],
  key:"First flare of Crohn's disease: conventional glucocorticosteroid (prednisolone). Add a thiopurine (after TPMT) for recurrent flares, and support stopping smoking.",
  ref:"NICE NG129 Crohn's disease: management"
},
{
  topic:"Thiopurines: TPMT testing",
  stem:"A 28-year-old man with Crohn's disease has needed two courses of prednisolone in the last year. His gastroenterologist plans to start azathioprine as a steroid-sparing maintenance treatment.",
  lead:"Which test must be done before starting azathioprine?",
  options:[
    "Thiopurine methyltransferase (TPMT) activity",
    "G6PD level",
    "HLA-B*5701",
    "Serum ACE",
    "Anti-nuclear antibodies"
  ],
  answer:0,
  explain:[
    "NICE NG129: assess TPMT activity before offering azathioprine or mercaptopurine. Don't offer them if TPMT activity is deficient (very low or absent). Use a lower dose if activity is below normal but not deficient.",
    "TPMT metabolises thiopurines. Deficiency leads to toxic accumulation and severe, potentially fatal myelosuppression. NUDT15 variants are also relevant in some populations.",
    "Monitor FBC and LFTs regularly (weekly at first, then less often). Warn the patient to report sore throat, fever, bruising or bleeding.",
    "Other thiopurine side effects: pancreatitis, hepatotoxicity, nausea, increased infection risk, and non-melanoma skin cancer and lymphoma. Advise sun protection.",
    "Avoid allopurinol with azathioprine unless the dose is substantially reduced under specialist advice, because it inhibits thiopurine metabolism."
  ],
  why:[
    "",
    "G6PD testing is for drugs such as primaquine, dapsone and rasburicase.",
    "HLA-B*5701 testing is for abacavir hypersensitivity.",
    "ACE isn't relevant.",
    "ANA isn't required before thiopurines."
  ],
  key:"Check TPMT before azathioprine or mercaptopurine (deficiency risks severe myelosuppression), then monitor FBC and LFTs. Avoid combining with allopurinol.",
  ref:"NICE NG129 Crohn's disease; BNF azathioprine"
},
{
  topic:"Terminal ileal disease: B12 and bile",
  stem:"A 36-year-old woman had 60 cm of terminal ileum resected for Crohn's disease 3 years ago. She now has fatigue, numbness in her feet, glossitis and a macrocytic anaemia (MCV 112 fL). She also has persistent watery diarrhoea and recently had biliary colic from gallstones.",
  lead:"What is the most likely cause of her anaemia?",
  options:[
    "Iron deficiency",
    "Folate deficiency from poor diet",
    "Vitamin B12 deficiency from loss of terminal ileal absorption",
    "Anaemia of chronic disease",
    "Haemolysis"
  ],
  answer:2,
  explain:[
    "The terminal ileum absorbs vitamin B12 (bound to intrinsic factor) and bile acids.",
    "Resection or disease of the terminal ileum causes B12 deficiency (macrocytic anaemia, glossitis, peripheral neuropathy, subacute combined degeneration), needing lifelong intramuscular hydroxocobalamin (NICE NG239: malabsorption needs IM replacement).",
    "Loss of bile acid reabsorption causes bile acid diarrhoea (treated with bile acid sequestrants such as colestyramine) and, from a depleted bile salt pool, cholesterol gallstones.",
    "Fat malabsorption can also cause fat-soluble vitamin deficiencies and oxalate kidney stones (enteric hyperoxaluria).",
    "Check B12, folate, iron studies, vitamin D and the other fat-soluble vitamins."
  ],
  why:[
    "Iron deficiency causes a microcytic anaemia.",
    "Folate deficiency can cause macrocytosis, but ileal resection with neuropathy points to B12.",
    "",
    "Anaemia of chronic disease is usually normocytic.",
    "There is nothing to suggest haemolysis."
  ],
  key:"Terminal ileal resection or Crohn's disease causes B12 deficiency (lifelong IM hydroxocobalamin), bile acid diarrhoea (colestyramine) and gallstones.",
  ref:"NICE NG239 Vitamin B12 deficiency; BSG IBD guidance"
},
{
  topic:"Faecal calprotectin",
  stem:"A 24-year-old man has had 3 months of loose stools 3-4 times a day with intermittent lower abdominal pain. He has no blood in the stool, weight loss or nocturnal symptoms. FBC and CRP are normal and coeliac serology is negative.",
  lead:"Which test is most useful to help distinguish IBS from inflammatory bowel disease in primary care?",
  options:[
    "Colonoscopy for everyone",
    "Faecal calprotectin",
    "CT abdomen",
    "Serum amylase",
    "Faecal elastase"
  ],
  answer:1,
  explain:[
    "NICE DG11: faecal calprotectin testing is recommended to help distinguish IBD from IBS in adults with recent-onset lower GI symptoms for whom specialist assessment is being considered, if cancer isn't suspected.",
    "Calprotectin is a neutrophil protein released into stool in intestinal inflammation. A normal result makes IBD unlikely and supports an IBS diagnosis, avoiding unnecessary colonoscopy.",
    "A raised calprotectin (thresholds vary locally) warrants referral to gastroenterology. NSAIDs, PPIs, infection and colorectal cancer can also raise it.",
    "Calprotectin isn't a cancer test. Use FIT and urgent referral for suspected colorectal cancer.",
    "Faecal elastase tests pancreatic exocrine function."
  ],
  why:[
    "Colonoscopy isn't needed for everyone with possible IBS.",
    "",
    "CT isn't the first-line test to differentiate IBS from IBD.",
    "Amylase is used for acute pancreatitis.",
    "Faecal elastase assesses pancreatic insufficiency."
  ],
  key:"Faecal calprotectin helps tell IBD from IBS in adults with recent lower GI symptoms (when cancer isn't suspected). A normal result supports IBS.",
  ref:"NICE DG11 Faecal calprotectin diagnostic tests for inflammatory diseases of the bowel"
},
{
  topic:"Microscopic colitis",
  stem:"A 66-year-old woman has 3 months of chronic watery, non-bloody diarrhoea, up to 8 times a day including at night. She takes lansoprazole and sertraline. Bloods, coeliac serology and stool cultures are normal. Colonoscopy appears macroscopically normal, but biopsies show a thickened subepithelial collagen band.",
  lead:"What is the most appropriate treatment?",
  options:[
    "Oral budesonide, and review drugs linked to the condition (e.g. PPIs, SSRIs, NSAIDs)",
    "Oral mesalazine as first-line",
    "Colectomy",
    "Metronidazole",
    "Gluten-free diet"
  ],
  answer:0,
  explain:[
    "Microscopic colitis (collagenous or lymphocytic colitis) causes chronic watery, non-bloody diarrhoea, often nocturnal, typically in middle-aged and older women. The colonoscopy looks normal, so biopsies are essential.",
    "It is associated with drugs (PPIs, NSAIDs, SSRIs, statins), smoking, and autoimmune conditions including coeliac disease.",
    "Treatment: oral budesonide is first-line for induction (and maintenance if it relapses). Stop or switch associated drugs where possible, and encourage stopping smoking.",
    "Loperamide can help mild symptoms. Exclude coeliac disease and bile acid diarrhoea.",
    "Always take colonic biopsies in chronic diarrhoea even if the mucosa looks normal."
  ],
  why:[
    "",
    "Mesalazine is less effective than budesonide.",
    "Surgery isn't indicated.",
    "It isn't infective.",
    "Coeliac serology is negative."
  ],
  key:"Chronic watery diarrhoea in an older woman with a normal-looking colonoscopy but collagenous or lymphocytic histology is microscopic colitis: budesonide, and stop PPIs, NSAIDs or SSRIs.",
  ref:"BSG guidelines on microscopic colitis (2023)"
},
{
  topic:"Bile acid diarrhoea",
  stem:"A 45-year-old man had a right hemicolectomy including the terminal ileum. He now has persistent watery diarrhoea after meals. Stool cultures and C. difficile are negative. A SeHCAT scan shows 7-day retention of 6%.",
  lead:"What is the most appropriate treatment?",
  options:[
    "Oral vancomycin",
    "Lactulose",
    "A bile acid sequestrant (e.g. colestyramine or colesevelam)",
    "Mesalazine",
    "Pancreatic enzyme replacement"
  ],
  answer:2,
  explain:[
    "Bile acid diarrhoea happens when bile acids reach the colon in excess and stimulate secretion. It is common after terminal ileal resection or disease (type 1), idiopathic (type 2), or after cholecystectomy or with other GI conditions (type 3).",
    "SeHCAT measures bile acid retention. Retention below 15% at 7 days is abnormal, and below 5% is severe.",
    "Treatment: bile acid sequestrants (colestyramine, colesevelam or colestipol). Separate them from other drugs, because they bind and reduce absorption, including fat-soluble vitamins.",
    "Bile acid diarrhoea is under-recognised and often misdiagnosed as diarrhoea-predominant IBS.",
    "A low-fat diet may also help."
  ],
  why:[
    "There is no C. difficile infection.",
    "Lactulose worsens diarrhoea.",
    "",
    "Mesalazine treats ulcerative colitis, not bile acid diarrhoea.",
    "Pancreatic enzymes treat exocrine insufficiency (steatorrhoea, low faecal elastase)."
  ],
  key:"Watery diarrhoea after terminal ileal resection with low SeHCAT retention is bile acid diarrhoea: treat with a bile acid sequestrant such as colestyramine, separated from other drugs.",
  ref:"BSG guidelines on chronic diarrhoea (2018)"
},
{
  topic:"NSAID-associated peptic ulcer",
  stem:"A 70-year-old woman with rheumatoid arthritis takes naproxen and has had an endoscopy for dyspepsia. It shows a 1 cm benign gastric ulcer. H. pylori biopsy urease test is negative. Her rheumatologist says she needs to continue an NSAID for now.",
  lead:"What is the most appropriate management?",
  options:[
    "Stop all treatment and repeat endoscopy in a year",
    "Continue the NSAID if necessary, with full-dose PPI for 8 weeks to heal the ulcer and ongoing gastroprotection, and arrange repeat endoscopy with biopsy to confirm healing of the gastric ulcer",
    "H. pylori eradication therapy",
    "Switch to a higher dose of naproxen",
    "Add an SSRI for mood"
  ],
  answer:1,
  explain:[
    "NICE CG184: for people using NSAIDs with a peptic ulcer, stop the NSAID where possible and offer a full-dose PPI or H2-receptor antagonist for 8 weeks. If H. pylori is present, give eradication therapy afterwards.",
    "If the NSAID must continue, discuss the risks, keep it at the lowest dose for the shortest time, consider a COX-2 selective inhibitor, and always co-prescribe a PPI.",
    "Gastric ulcers need repeat endoscopy (with biopsy) after 6-8 weeks of treatment to confirm healing and exclude malignancy. Duodenal ulcers usually don't.",
    "Other risk factors for GI bleeding with NSAIDs: older age, previous ulcer, concurrent anticoagulants, antiplatelets, steroids or SSRIs.",
    "Retest H. pylori where relevant."
  ],
  why:[
    "An ulcer needs treatment, and gastric ulcers need follow-up endoscopy.",
    "",
    "She is H. pylori negative.",
    "Higher NSAID doses worsen ulcer risk.",
    "SSRIs increase GI bleeding risk with NSAIDs."
  ],
  key:"NSAID peptic ulcer: stop the NSAID if possible, give full-dose PPI for 8 weeks, and keep a PPI if the NSAID must continue. Re-scope gastric ulcers to confirm healing.",
  ref:"NICE CG184 Gastro-oesophageal reflux disease and dyspepsia (peptic ulcer)"
},
{
  topic:"Mallory-Weiss tear",
  stem:"A 24-year-old student had several episodes of forceful vomiting after binge drinking, followed by a streak of fresh blood in the last vomit. She is haemodynamically stable with a normal Hb, and her Glasgow-Blatchford score is 0. She has no abdominal pain or surgical emphysema.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Boerhaave syndrome",
    "Oesophageal varices",
    "Peptic ulcer",
    "Mallory-Weiss tear",
    "Oesophageal cancer"
  ],
  answer:3,
  explain:[
    "A Mallory-Weiss tear is a longitudinal mucosal tear at the gastro-oesophageal junction caused by forceful retching or vomiting, often after alcohol.",
    "It typically causes a small amount of fresh haematemesis after repeated vomiting. Most stop spontaneously.",
    "Stable low-risk patients (Blatchford 0) can be considered for early discharge, with endoscopy if bleeding continues or concern remains.",
    "Boerhaave syndrome is a full-thickness oesophageal rupture after vomiting, causing severe chest pain, shock, surgical emphysema (Mackler's triad: vomiting, chest pain, subcutaneous emphysema) and pleural effusion. It is a surgical emergency.",
    "Offer advice about alcohol."
  ],
  why:[
    "Boerhaave syndrome causes severe chest pain, shock and surgical emphysema, not a small bleed in a well patient.",
    "Varices occur with liver disease and portal hypertension.",
    "Peptic ulcer bleeding is usually preceded by dyspepsia or NSAID use, not specifically by retching.",
    "",
    "Cancer is unlikely at 24 and presents with progressive dysphagia and weight loss."
  ],
  key:"Small fresh haematemesis after forceful retching is a Mallory-Weiss tear, usually self-limiting. Severe chest pain and surgical emphysema after vomiting suggest Boerhaave rupture.",
  ref:"NICE CG141 Acute upper GI bleeding; core gastroenterology"
},
{
  topic:"Eosinophilic oesophagitis",
  stem:"A 22-year-old man with asthma and hay fever attends the emergency department with a piece of steak stuck in his oesophagus. He has had intermittent difficulty swallowing solids for 2 years. Endoscopy removes the bolus and shows concentric rings ('trachealisation') and linear furrows. Biopsies show more than 15 eosinophils per high-power field.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Achalasia",
    "Oesophageal cancer",
    "Plummer-Vinson syndrome",
    "Oesophageal candidiasis",
    "Eosinophilic oesophagitis"
  ],
  answer:4,
  explain:[
    "Eosinophilic oesophagitis is a chronic allergic (Th2-mediated) inflammatory disease of the oesophagus. It is commoner in young men with atopy (asthma, eczema, hay fever, food allergy).",
    "Features: dysphagia to solids and food bolus impaction in adults, and feeding problems, vomiting or abdominal pain in children.",
    "Endoscopy may show rings, linear furrows, white exudates and narrowing. Diagnosis needs biopsies with 15 or more eosinophils per high-power field.",
    "Treatment: PPIs, swallowed topical corticosteroids (budesonide orodispersible tablets), elimination diets with a dietitian, and endoscopic dilatation for strictures. Dupilumab is an option for refractory disease.",
    "Food bolus obstruction needs urgent endoscopic removal if it doesn't pass, especially if the patient can't swallow saliva."
  ],
  why:[
    "Achalasia causes dysphagia to both solids and liquids with a dilated oesophagus, not rings and eosinophils.",
    "Cancer is unlikely at 22, and histology shows eosinophilic inflammation.",
    "Plummer-Vinson syndrome is iron deficiency with oesophageal webs, mostly in older women.",
    "Candidiasis shows white plaques with fungal hyphae, usually in immunosuppressed people.",
    ""
  ],
  key:"Food bolus impaction in an atopic young man, with oesophageal rings or furrows and 15 or more eosinophils per HPF, is eosinophilic oesophagitis: PPI, swallowed budesonide, diet, and dilatation for strictures.",
  ref:"BSG / BSPGHAN guidelines on eosinophilic oesophagitis (2022)"
}
]);
