addBatch("Infectious diseases", [
{
  topic:"Bacterial meningitis over 60: covering Listeria",
  stem:"A 74-year-old man is brought to the emergency department with 18 hours of fever, headache and increasing confusion. He has neck stiffness and photophobia. GCS is 14 (confused), with no focal neurology, no papilloedema and no rash. Temperature is 39.0°C, HR 108/min and BP 132/76 mmHg. He has type 2 diabetes and no drug allergies. Blood cultures have been taken.",
  lead:"Which empirical regimen is most appropriate?",
  options:[
    "IV ceftriaxone alone",
    "IV benzylpenicillin alone",
    "IV ceftriaxone plus IV amoxicillin, with dexamethasone",
    "IV vancomycin plus IV meropenem",
    "IV aciclovir and await lumbar puncture results"
  ],
  answer:2,
  explain:[
    "Fever, headache, neck stiffness and confusion suggest bacterial meningitis. In adults the usual causes are Streptococcus pneumoniae and Neisseria meningitidis, but Listeria monocytogenes becomes important in people aged over about 60, and in those who are immunocompromised (including diabetes, alcohol excess, cancer, steroids or other immunosuppression) or pregnant.",
    "Listeria is intrinsically resistant to cephalosporins, so ceftriaxone alone won't cover it. UK specialist society guidance (McGill et al.) advises ceftriaxone 2 g IV 12-hourly, plus amoxicillin 2 g IV 4-hourly when Listeria is a risk (age over 60 or immunocompromised). Co-trimoxazole is the alternative for Listeria if there is true penicillin allergy.",
    "Give dexamethasone (10 mg IV 6-hourly for 4 days in adults) with or just before the first antibiotic dose. It reduces death and hearing loss, particularly in pneumococcal meningitis. NICE NG240 says antibiotics shouldn't be delayed for an LP or imaging.",
    "Add vancomycin (or rifampicin) if the patient has recently been in a country with high rates of penicillin-resistant pneumococci. Add aciclovir if encephalitis is possible, which isn't excluded by meningism alone.",
    "Do an LP as soon as safely possible. CT first only if there are signs of raised intracranial pressure or a mass lesion (focal signs, papilloedema, seizures, GCS 12 or less). Notify UKHSA."
  ],
  why:[
    "Ceftriaxone doesn't cover Listeria, which matters at 74 years.",
    "Benzylpenicillin alone doesn't reliably cover resistant pneumococci or meningococci in an adult admitted to hospital.",
    "",
    "Vancomycin with meropenem isn't standard empirical cover, and neither reliably covers Listeria.",
    "Aciclovir alone doesn't treat bacterial meningitis, and antibiotics mustn't wait for LP results."
  ],
  key:"In suspected bacterial meningitis in adults over 60 or immunocompromised, add IV amoxicillin to ceftriaxone to cover Listeria, and give dexamethasone with the first dose.",
  ref:"UK joint specialist societies guideline on meningitis in adults (McGill et al.); NICE NG240 Meningitis (bacterial) and meningococcal disease"
},
{
  topic:"Viral meningitis: CSF interpretation",
  stem:"A 26-year-old woman has 2 days of headache, photophobia, mild neck stiffness and fever of 38.2°C. She is alert with a GCS of 15 and has no rash or focal signs. She was given IV ceftriaxone on arrival. LP: opening pressure 18 cmH2O, clear fluid, white cells 180 per mm³ (90% lymphocytes), red cells 2 per mm³, protein 0.7 g/L, glucose 3.6 mmol/L (plasma glucose 5.4 mmol/L), Gram stain negative.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Bacterial meningitis",
    "Tuberculous meningitis",
    "Cryptococcal meningitis",
    "Subarachnoid haemorrhage",
    "Viral meningitis"
  ],
  answer:4,
  explain:[
    "A lymphocytic CSF with a mildly raised protein and a normal CSF:plasma glucose ratio (here about 0.67; normal is over 0.6, and under 0.4 suggests bacterial infection) in a well, alert young adult is typical of viral meningitis. Enteroviruses are the commonest cause, then HSV-2 and VZV.",
    "Typical CSF patterns: bacterial: turbid, high neutrophils, protein often over 1 g/L, low glucose. Tuberculous: lymphocytes, very high protein, very low glucose, often with a subacute history. Viral: lymphocytes, normal or slightly raised protein, normal glucose.",
    "Send CSF for viral PCR (enterovirus, HSV, VZV) as well as bacterial culture and meningococcal and pneumococcal PCR. Antibiotics started empirically can be stopped once bacterial infection is reasonably excluded (negative culture, normal glucose, clinical picture), usually at about 48 hours.",
    "Management is supportive: analgesia, fluids and antiemetics. Recovery usually takes days to weeks, and fatigue and headache can persist. Aciclovir is used if HSV encephalitis is suspected (confusion, seizures, focal signs), not routinely for a well patient with viral meningitis.",
    "Recurrent lymphocytic meningitis (Mollaret's) is usually HSV-2. Ask about sexual history and test for HIV, as seroconversion can cause aseptic meningitis."
  ],
  why:[
    "Bacterial meningitis gives a neutrophil-predominant CSF with low glucose.",
    "TB meningitis has a very high protein and low glucose, usually after a subacute illness.",
    "Cryptococcal meningitis is seen mainly in advanced HIV and gives low glucose; diagnose with CSF cryptococcal antigen.",
    "SAH causes a sudden severe headache with red cells and xanthochromia, not a lymphocytosis.",
    ""
  ],
  key:"Lymphocytic CSF with normal glucose and only mildly raised protein in a well patient = viral meningitis (usually enterovirus); low glucose points to bacterial or TB.",
  ref:"UK joint specialist societies guideline on meningitis in adults (McGill et al.)"
},
{
  topic:"Antibiotic stewardship: the 48-72 hour review",
  stem:"A 63-year-old man was admitted 3 days ago with moderate-severity community-acquired pneumonia and started on IV co-amoxiclav and oral clarithromycin. He is now afebrile for 36 hours, eating and drinking, and his HR is 82/min, BP 128/78 mmHg, RR 16/min and SpO2 96% on air. CRP has fallen from 210 to 64 mg/L. Blood cultures are negative and he has no penicillin allergy.",
  lead:"What is the most appropriate antibiotic decision at today's review?",
  options:[
    "Continue IV co-amoxiclav for a total of 14 days",
    "Switch to oral antibiotics to complete a 5-day total course",
    "Escalate to IV piperacillin with tazobactam",
    "Stop all antibiotics today and discharge",
    "Continue IV treatment until CRP is normal"
  ],
  answer:1,
  explain:[
    "UKHSA's 'Start smart then focus' antimicrobial stewardship toolkit says: start effective antibiotics promptly when infection is likely, take cultures first, document the indication, drug, dose, route and review date. Then review at 48-72 hours with a clinical review and the microbiology results.",
    "At the review, record one of 5 decisions: stop (no infection), switch IV to oral, change (narrow or broaden based on results), continue and review again, or outpatient parenteral antibiotic therapy (OPAT).",
    "IV to oral switch criteria include clinical improvement, being afebrile for over 24 hours, haemodynamic stability, being able to take oral drugs with a working gut, and no infection that needs high tissue levels (e.g. endocarditis, meningitis, deep abscess).",
    "NICE NG138: for community-acquired pneumonia, give a 5-day course for low or moderate severity, and consider stopping after 5 days unless microbiological results suggest a longer course or the person isn't clinically stable (fever in the past 48 hours or more than 1 sign of instability).",
    "Stewardship reduces resistance, C. difficile infection, line infections and length of stay."
  ],
  why:[
    "14 days of IV treatment is unnecessary for uncomplicated pneumonia and increases harm.",
    "",
    "He's improving, so there's no reason to escalate to a broader agent.",
    "He's only on day 3; NICE advises a 5-day course for moderate pneumonia.",
    "CRP doesn't have to be normal before switching to oral; the decision is clinical."
  ],
  key:"Review antibiotics at 48-72 hours (Start smart then focus): stop, switch IV to oral, change, continue, or OPAT. An improving patient with pneumonia switches to oral to finish 5 days.",
  ref:"UKHSA Start smart then focus antimicrobial stewardship toolkit; NICE NG138 Pneumonia (community-acquired): antimicrobial prescribing"
},
{
  topic:"Linezolid: thrombocytopenia with prolonged use",
  stem:"A 58-year-old man is in the fourth week of oral linezolid for MRSA osteomyelitis of the tibia after fracture fixation. He has noticed easy bruising and bleeding gums. He takes no other new medicines. FBC: Hb 104 g/L (128 g/L before treatment), WCC 4.1 × 10⁹/L, platelets 48 × 10⁹/L (230 × 10⁹/L before treatment). Clotting screen and liver function are normal.",
  lead:"What is the most likely cause of his thrombocytopenia?",
  options:[
    "Linezolid-induced myelosuppression",
    "Immune thrombocytopenic purpura",
    "Disseminated intravascular coagulation from sepsis",
    "Heparin-induced thrombocytopenia",
    "Vitamin B12 deficiency"
  ],
  answer:0,
  explain:[
    "Linezolid, an oxazolidinone used for MRSA and VRE, can cause reversible myelosuppression (thrombocytopenia most often, also anaemia and leucopenia). The risk rises with treatment over 10-14 days, renal impairment and pre-existing marrow problems.",
    "The BNF/MHRA advice is to monitor FBC weekly during treatment, and to consider stopping if there is significant myelosuppression. Counts usually recover after stopping, so discuss an alternative (e.g. based on sensitivities, with microbiology) for the remaining course.",
    "Other linezolid adverse effects: peripheral and optic neuropathy (with courses over 28 days, so report visual symptoms), lactic acidosis, and serotonin syndrome because it is a weak reversible MAO inhibitor. Avoid with SSRIs, SNRIs, triptans, pethidine and large amounts of tyramine-rich food where possible.",
    "Bone and joint infections often need 6 weeks or more of antibiotics, which is why this toxicity is seen in practice. Courses longer than 28 days need specialist oversight."
  ],
  why:[
    "",
    "ITP is a diagnosis of exclusion, and the drug timing and the falling Hb point to linezolid.",
    "Normal clotting and a well patient make DIC unlikely.",
    "He hasn't been given heparin.",
    "B12 deficiency develops over months and causes macrocytosis, not an isolated drop over 4 weeks."
  ],
  key:"Linezolid causes dose- and duration-related myelosuppression (especially thrombocytopenia after 10-14 days): check FBC weekly. It also interacts with serotonergic drugs.",
  ref:"BNF Linezolid; MHRA advice on linezolid monitoring"
},
{
  topic:"HIV and TB co-infection: when to start ART",
  stem:"A 36-year-old woman is diagnosed with smear-positive pulmonary tuberculosis and HIV at the same admission. She started rifampicin, isoniazid, pyrazinamide and ethambutol 5 days ago and is tolerating them. CD4 count is 38 cells/mm³ and HIV viral load is 410,000 copies/mL. There are no features of TB meningitis.",
  lead:"When should antiretroviral therapy (ART) be started?",
  options:[
    "After completing the 6-month TB treatment course",
    "After the 2-month intensive phase of TB treatment",
    "Only when the CD4 count falls below 20 cells/mm³",
    "Within 2 weeks of starting TB treatment",
    "ART should be started first, and TB treatment delayed for 2 weeks"
  ],
  answer:3,
  explain:[
    "In HIV-TB co-infection, starting ART early reduces death, especially when the CD4 count is very low. BHIVA advises that people with a CD4 count under 50 cells/mm³ start ART as soon as practicable and within 2 weeks of starting TB treatment. With higher CD4 counts, ART can be started a little later in the first weeks to months of TB treatment.",
    "TB treatment always comes first and must never be delayed for ART. TB meningitis is an exception for timing: ART is usually deferred for several weeks because of severe immune reconstitution inflammatory syndrome (IRIS) in the CNS.",
    "Drug interactions matter: rifampicin strongly induces CYP3A4 and UGT1A1. Boosted protease inhibitors shouldn't be used with rifampicin, and dolutegravir needs increasing to 50 mg twice daily. Efavirenz-based regimens are an alternative. Get specialist HIV pharmacy advice.",
    "Warn about TB-IRIS (new fever, lymph node enlargement or worsening chest signs a few weeks after starting ART). It is usually managed with continued treatment and sometimes prednisolone.",
    "With a CD4 count under 200 cells/mm³ she also needs co-trimoxazole prophylaxis against Pneumocystis."
  ],
  why:[
    "Waiting 6 months increases the risk of death and other opportunistic infections at this CD4 count.",
    "Waiting 2 months is too long when the CD4 count is under 50.",
    "There's no such threshold; she needs ART now.",
    "",
    "TB treatment shouldn't be delayed; it is started first."
  ],
  key:"HIV-TB co-infection: start TB treatment first, then ART within 2 weeks if CD4 is under 50 (delay longer in TB meningitis). Watch for rifampicin interactions and IRIS.",
  ref:"BHIVA guidelines for the management of TB in adults living with HIV"
},
{
  topic:"Drug-resistant TB: rapid molecular resistance testing",
  stem:"A 41-year-old man has 6 weeks of cough, night sweats and weight loss. He was treated for pulmonary TB 4 years ago but stopped his tablets after about 3 months. Chest X-ray shows left upper lobe cavitation, and sputum smear is positive for acid-fast bacilli.",
  lead:"Which test is most important to request now to guide initial treatment?",
  options:[
    "Interferon-gamma release assay (IGRA)",
    "Rapid nucleic acid amplification test for M. tuberculosis and rifampicin resistance on sputum",
    "Mantoux tuberculin skin test",
    "CT chest",
    "Bronchoscopy with lavage"
  ],
  answer:1,
  explain:[
    "Risk factors for multidrug-resistant TB (MDR-TB, resistant to at least rifampicin and isoniazid) include previous TB treatment (especially incomplete), contact with a known drug-resistant case, birth in or travel to a high-prevalence country (e.g. parts of eastern Europe, central Asia), HIV infection, and failure to respond to treatment.",
    "NICE NG33: if there are risk factors for MDR-TB, request rapid diagnostic nucleic acid amplification tests (NAAT) for rifampicin resistance (e.g. Xpert MTB/RIF). A result is available within hours to a day, while culture and phenotypic sensitivity testing take weeks. Whole-genome sequencing of cultures is used in England to predict resistance.",
    "Rifampicin resistance is a good marker for MDR-TB. If it is detected, manage with a specialist MDR-TB service; current regimens use newer oral drugs such as bedaquiline, pretomanid and linezolid (e.g. BPaLM).",
    "Infection control: a person with suspected MDR-TB in hospital should be in a negative-pressure single room, and staff and visitors should wear FFP3 masks.",
    "Offer HIV, hepatitis B and C testing to everyone with TB, and notify UKHSA."
  ],
  why:[
    "IGRA detects TB infection, not active disease or drug resistance.",
    "",
    "The Mantoux test is for latent TB and doesn't show resistance.",
    "Imaging won't show which drugs will work.",
    "Bronchoscopy isn't needed when sputum is already smear-positive."
  ],
  key:"Previous incomplete TB treatment is a major risk factor for MDR-TB: request a rapid NAAT for rifampicin resistance before choosing the regimen.",
  ref:"NICE NG33 Tuberculosis"
},
{
  topic:"Pulmonary TB in hospital: ending isolation",
  stem:"A 52-year-old woman on a general medical ward has smear-positive pulmonary tuberculosis. Rapid molecular testing shows no rifampicin resistance and she is HIV-negative. She is in a single room and started standard quadruple therapy 4 days ago. She asks how long she must stay in isolation.",
  lead:"According to NICE, when can she usually be regarded as non-infectious?",
  options:[
    "After 48 hours of treatment",
    "Once her symptoms have completely resolved",
    "After completing the full 6-month course",
    "After 2 weeks of standard treatment with a clinical response",
    "Only once three sputum cultures are negative"
  ],
  answer:3,
  explain:[
    "NICE NG33: people with suspected or confirmed infectious pulmonary TB admitted to hospital should be cared for in a single room. People with drug-sensitive TB who are adherent and responding can usually be considered non-infectious after 2 weeks of standard treatment.",
    "Use a negative-pressure room if MDR-TB is suspected or if the patient is on a ward with immunocompromised people (e.g. HIV units). Staff should wear FFP3 masks for suspected MDR-TB and for aerosol-generating procedures.",
    "She doesn't need to stay in hospital purely for isolation. Many patients are treated at home if well, with advice to avoid new contact with young children and immunocompromised people for the first 2 weeks.",
    "Treatment: 2 months of rifampicin, isoniazid, pyrazinamide and ethambutol, then 4 months of rifampicin and isoniazid, with pyridoxine. Use a named case manager, offer directly observed therapy where adherence is a concern, and notify UKHSA so contact tracing can start.",
    "Close contacts (household) should be screened for active and latent TB."
  ],
  why:[
    "48 hours is too short to reduce infectiousness reliably.",
    "Symptoms can persist after she stops being infectious; NICE uses 2 weeks of treatment.",
    "She won't need isolation for the whole course.",
    "",
    "Culture conversion takes weeks and isn't needed to end isolation in drug-sensitive TB."
  ],
  key:"Drug-sensitive pulmonary TB: isolate in a single room, and the person is usually non-infectious after 2 weeks of treatment with clinical response. Suspected MDR-TB needs a negative-pressure room.",
  ref:"NICE NG33 Tuberculosis"
},
{
  topic:"COVID-19: nirmatrelvir with ritonavir and statin interaction",
  stem:"A 68-year-old man receiving chemotherapy for diffuse large B-cell lymphoma tests positive for COVID-19 on a lateral flow test. His symptoms (cough, sore throat and fever) began 2 days ago. He is managing at home with SpO2 96% on air and doesn't need oxygen. eGFR is 78 mL/min/1.73m². His only other regular medicine is simvastatin 40 mg at night.",
  lead:"What is the most appropriate management?",
  options:[
    "Nirmatrelvir plus ritonavir for 5 days, withholding simvastatin during treatment and for a few days afterwards",
    "No antiviral treatment, as he has had symptoms for over 24 hours",
    "Nirmatrelvir plus ritonavir for 5 days, continuing simvastatin",
    "Oral dexamethasone 6 mg daily for 10 days",
    "Admit for IV remdesivir and tocilizumab"
  ],
  answer:0,
  explain:[
    "People at highest risk of severe COVID-19 (e.g. those with blood cancers on treatment, solid organ transplants, some immune-mediated diseases on immunosuppressants, advanced kidney disease) who don't need oxygen are eligible for antiviral treatment in the community. Nirmatrelvir plus ritonavir is first-line in NICE TA878 and must be started within 5 days of symptom onset.",
    "Ritonavir is a potent CYP3A4 inhibitor that boosts nirmatrelvir levels. It greatly increases levels of simvastatin and lovastatin, with a risk of rhabdomyolysis, so these are withheld (from at least 12 hours before) during the 5-day course and for a few days afterwards. Always check interactions, e.g. with tacrolimus, amiodarone, some anticonvulsants, DOACs and sildenafil.",
    "Reduce the dose in moderate renal impairment (eGFR 30-60), and avoid if eGFR is under 30 or in severe hepatic impairment.",
    "Dexamethasone is only for patients who need supplemental oxygen; giving it to people who don't need oxygen may cause harm. Tocilizumab is for hospitalised patients needing oxygen with raised CRP.",
    "If nirmatrelvir plus ritonavir is unsuitable, alternatives include sotrovimab or remdesivir, per NICE and local pathways."
  ],
  why:[
    "",
    "The treatment window for nirmatrelvir plus ritonavir is 5 days from symptom onset.",
    "Ritonavir raises simvastatin levels with a risk of rhabdomyolysis, so it should be withheld.",
    "Dexamethasone is only for people who need oxygen.",
    "He doesn't need oxygen or admission, and tocilizumab is for severe hospitalised disease."
  ],
  key:"High-risk patients with COVID-19 not needing oxygen: nirmatrelvir plus ritonavir within 5 days of symptoms. Check interactions: withhold simvastatin because of ritonavir's CYP3A4 inhibition.",
  ref:"NICE TA878 Nirmatrelvir plus ritonavir, sotrovimab and tocilizumab for treating COVID-19; Paxlovid SmPC"
},
{
  topic:"RSV vaccine: eligibility in older adults",
  stem:"An 83-year-old woman lives independently and has hypertension. At her flu vaccine appointment in late 2026 she mentions that a friend aged 81 has just had an RSV vaccine. She was told in 2025 that she was too old to have it.",
  lead:"What is the most appropriate advice?",
  options:[
    "She isn't eligible, because the programme is only for people aged 75 to 79",
    "She can only have it if she has chronic lung disease",
    "She needs an RSV vaccine every autumn, like the flu vaccine",
    "She should have 2 doses a month apart",
    "She is now eligible for a single dose of RSV vaccine"
  ],
  answer:4,
  explain:[
    "Respiratory syncytial virus (RSV) causes significant illness, hospital admission and death in older adults as well as infants. The NHS older adult RSV programme started in September 2024 for people turning 75, with a catch-up for people aged 75 to 79.",
    "From 1 April 2026 in England (with similar changes in Wales and Scotland), eligibility was extended to everyone aged 80 and over with no upper age limit, and to residents of care homes for older adults. It is a single dose of Abrysvo (bivalent RSV prefusion F protein vaccine); it isn't an annual vaccine.",
    "From September 2026, adults aged 65 to 74 in certain clinical risk groups also became eligible, on JCVI advice.",
    "A separate maternal RSV programme offers the same vaccine in pregnancy from 28 weeks to protect the baby in the first months of life.",
    "The vaccine is inactivated (a protein subunit), so it can be given to people who are immunosuppressed."
  ],
  why:[
    "Since April 2026 people aged 80 and over are also eligible.",
    "Age alone makes her eligible; no lung disease is needed.",
    "It is a single dose, not annual.",
    "Only one dose is given.",
    ""
  ],
  key:"UK older adult RSV vaccination: a single dose from age 75, extended in 2026 to everyone aged 80 and over and care home residents (and at-risk 65-74 year olds).",
  ref:"UKHSA Green Book chapter 27a and RSV older adult programme letters (2026)"
},
{
  topic:"Zika virus: advice for a pregnant traveller",
  stem:"A 29-year-old woman who is 14 weeks pregnant plans a 2-week holiday to a Caribbean island where the national travel health guidance currently reports an ongoing Zika virus outbreak. Her partner will travel with her. She asks for advice.",
  lead:"What is the most appropriate advice?",
  options:[
    "Travel is fine as long as she has the Zika vaccine first",
    "Take Zika prophylaxis tablets during the trip",
    "Consider postponing non-essential travel until after the pregnancy",
    "Travel is safe after the first trimester, so no special precautions are needed",
    "She should travel but avoid only daytime swimming"
  ],
  answer:2,
  explain:[
    "Zika virus is a flavivirus spread mainly by day-biting Aedes mosquitoes, and also sexually and from mother to fetus. Most infections are mild or asymptomatic (rash, conjunctivitis, arthralgia, low-grade fever), but infection in pregnancy can cause congenital Zika syndrome, including microcephaly, and it is linked to Guillain-Barré syndrome in adults.",
    "UK travel health advice (UKHSA/TravelHealthPro): pregnant women should consider postponing non-essential travel to areas with a high risk of Zika, such as an ongoing outbreak. If travel can't be avoided, use strict bite avoidance day and night (DEET-based repellent, which is safe in pregnancy, covering clothing, screened or air-conditioned rooms).",
    "Because of sexual transmission, her partner should use condoms for the rest of the pregnancy if he travels to a Zika area. Women and couples planning pregnancy are advised to avoid conception for a set period after returning.",
    "A pregnant woman who develops symptoms during or after travel should be tested and, if Zika is confirmed or likely, referred to fetal medicine for serial ultrasound.",
    "There is no vaccine or prophylactic medicine for Zika."
  ],
  why:[
    "There is no licensed Zika vaccine.",
    "No drug prevents Zika.",
    "",
    "Fetal harm can occur at any stage of pregnancy.",
    "Aedes mosquitoes bite mainly in the day, and avoiding swimming doesn't prevent bites."
  ],
  key:"Pregnant women should consider postponing non-essential travel to areas with high Zika risk; if they go, avoid bites, and partners who travel should use condoms for the rest of the pregnancy.",
  ref:"UKHSA and NaTHNaC (TravelHealthPro) Zika virus guidance"
},
{
  topic:"Chikungunya after travel",
  stem:"A 44-year-old man returned 5 days ago from 2 weeks in Sri Lanka. He has a fever of 39.1°C and severe, symmetrical pain and swelling in the small joints of both hands, wrists and ankles, so he can barely hold a cup. A faint maculopapular rash covers his trunk. He took bite precautions only occasionally. Malaria blood films are negative on 3 occasions. FBC: platelets 140 × 10⁹/L, lymphocytes 0.7 × 10⁹/L. ALT is normal.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Dengue fever",
    "Reactive arthritis",
    "Rheumatoid arthritis",
    "Typhoid fever",
    "Chikungunya"
  ],
  answer:4,
  explain:[
    "Chikungunya is an alphavirus spread by Aedes mosquitoes in Asia, Africa, the Indian Ocean, and Central and South America. After 3-7 days' incubation it causes abrupt high fever and severe, often disabling, symmetrical polyarthralgia or arthritis of the small joints of the hands, wrists and ankles. A rash, myalgia and lymphopenia are common.",
    "Dengue overlaps (same mosquito and regions) but typically causes severe myalgia ('breakbone fever'), retro-orbital headache, marked thrombocytopenia and raised transaminases, with less prominent arthritis. Zika is milder with conjunctivitis. Co-infection is possible.",
    "Diagnose by RT-PCR in the first week or serology (IgM) after, via the UKHSA Rare and Imported Pathogens Laboratory. Always exclude malaria first in a febrile traveller.",
    "Treatment is supportive: rest, fluids and paracetamol. Avoid NSAIDs until dengue is excluded because of the bleeding risk. Joint pain can persist for months or years in some people, and chronic arthritis may need rheumatology input."
  ],
  why:[
    "Dengue causes more myalgia, retro-orbital pain, thrombocytopenia and raised ALT, with less arthritis.",
    "Reactive arthritis follows GI or genital infection by weeks and is usually asymmetrical in large lower-limb joints.",
    "RA doesn't start abruptly with a high fever and rash after travel.",
    "Typhoid causes fever, abdominal symptoms and relative bradycardia, not acute polyarthritis.",
    ""
  ],
  key:"Fever with severe symmetrical small-joint polyarthralgia after travel to Asia, Africa or the Americas suggests chikungunya. Exclude malaria and dengue, and avoid NSAIDs until dengue is excluded.",
  ref:"UKHSA and NaTHNaC (TravelHealthPro) chikungunya guidance"
},
{
  topic:"Visceral leishmaniasis",
  stem:"A 47-year-old man has 3 months of intermittent fevers, night sweats and 9 kg weight loss. He spends several months a year at a holiday home in southern Spain. On examination he is thin, with a spleen palpable 12 cm below the costal margin and a palpable liver. FBC: Hb 86 g/L, WCC 2.1 × 10⁹/L, platelets 74 × 10⁹/L. Total protein is 94 g/L with albumin 26 g/L. HIV test is negative. Malaria films are negative.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Visceral leishmaniasis",
    "Chronic myeloid leukaemia",
    "Brucellosis",
    "Schistosomiasis",
    "Infectious mononucleosis"
  ],
  answer:0,
  explain:[
    "Visceral leishmaniasis (kala-azar) is caused by Leishmania donovani or L. infantum, spread by sandflies. It occurs in South Asia, East Africa, Brazil and around the Mediterranean (including Spain, Portugal, Italy, Greece and Cyprus), where dogs are the reservoir.",
    "Features: prolonged fever, weight loss, massive splenomegaly, hepatomegaly, pancytopenia (from hypersplenism and marrow infiltration) and a polyclonal hypergammaglobulinaemia (high total protein with low albumin). Skin darkening gave it the name kala-azar ('black fever'). It's more common and severe in HIV and other immunosuppression.",
    "Diagnosis: Leishmania serology (rK39), PCR of blood or bone marrow, and amastigotes (Leishman-Donovan bodies) in bone marrow aspirate. Splenic aspiration has the highest yield but a risk of bleeding and is done only in specialist settings.",
    "Treatment: liposomal amphotericin B is first-line in the UK, under specialist (tropical medicine) care. Untreated, it is usually fatal.",
    "Post-kala-azar dermal leishmaniasis can follow treatment, especially in Sudan and South Asia."
  ],
  why:[
    "",
    "CML causes splenomegaly but with a raised white count, not pancytopenia and hypergammaglobulinaemia.",
    "Brucellosis causes fever and mild splenomegaly, usually after unpasteurised dairy, not massive splenomegaly with pancytopenia.",
    "Schistosomiasis follows freshwater exposure and causes eosinophilia or portal hypertension rather than this picture.",
    "Glandular fever is an acute illness in young people with lymphocytosis, not 3 months of wasting."
  ],
  key:"Prolonged fever, massive splenomegaly, pancytopenia and hypergammaglobulinaemia after time in the Mediterranean, South Asia or East Africa = visceral leishmaniasis. Treat with liposomal amphotericin B.",
  ref:"UK tropical medicine practice; WHO leishmaniasis guidance"
},
{
  topic:"Neurocysticercosis: first seizure",
  stem:"A 27-year-old man who moved to the UK from rural Bolivia 2 years ago has a first generalised tonic-clonic seizure. He has had occasional headaches for a year. Examination after recovery is normal. MRI brain shows multiple small cystic lesions in the cerebral cortex, several containing a small eccentric dot, and a few calcified lesions. Eosinophil count is normal and HIV test is negative.",
  lead:"What is the most likely cause?",
  options:[
    "Toxoplasma gondii",
    "Echinococcus granulosus",
    "Taenia solium",
    "Mycobacterium tuberculosis",
    "Schistosoma japonicum"
  ],
  answer:2,
  explain:[
    "Neurocysticercosis is infection of the brain by the larval cysts of the pork tapeworm Taenia solium. It's a leading cause of acquired epilepsy worldwide, endemic in Latin America, sub-Saharan Africa and South and Southeast Asia.",
    "People get cysticercosis by swallowing T. solium eggs from food or water contaminated with the faeces of a tapeworm carrier (faecal-oral), not from eating pork. Eating undercooked pork containing cysts gives the intestinal tapeworm (taeniasis).",
    "Imaging: cysts with an eccentric 'dot' (the scolex) are characteristic. Lesions may be ring-enhancing when degenerating and calcified when inactive. Serology (enzyme-linked immunoelectrotransfer blot) supports the diagnosis.",
    "Management (with neurology and infectious diseases): antiseizure medicines; albendazole (plus praziquantel for more than 2 cysts) for viable cysts, given with corticosteroids to reduce the inflammatory response as cysts die. Check for raised ICP and screen the eyes for ocular cysts before antiparasitic treatment, as dying cysts can cause harm.",
    "Calcified lesions alone don't need antiparasitic drugs. Screen household contacts for tapeworm carriage."
  ],
  why:[
    "Cerebral toxoplasmosis occurs mainly in advanced HIV and gives ring-enhancing lesions without a scolex.",
    "Hydatid disease causes large, usually single, cysts, mostly in the liver and lung.",
    "",
    "Tuberculomas are possible but don't contain a scolex and usually come with systemic features.",
    "Cerebral schistosomiasis is rare and doesn't produce cysts with a scolex."
  ],
  key:"Seizures with multiple brain cysts containing a scolex (eccentric dot) in someone from an endemic area = neurocysticercosis (Taenia solium). Treat with antiseizure drugs, plus albendazole and steroids for viable cysts.",
  ref:"IDSA/ASTMH guidelines for neurocysticercosis; WHO taeniasis/cysticercosis guidance"
},
{
  topic:"Hydatid liver cyst: management",
  stem:"A 46-year-old sheep farmer from mid-Wales has 4 months of a dull right upper quadrant ache. He keeps working dogs. He is afebrile and well. LFTs are normal and eosinophils are 0.6 × 10⁹/L. Ultrasound shows an 8 cm cyst in the right lobe of the liver with internal daughter cysts and a partly calcified wall. Echinococcus serology is positive.",
  lead:"What is the most appropriate management?",
  options:[
    "Urgent diagnostic aspiration of the cyst under ultrasound guidance",
    "Oral metronidazole for 10 days",
    "Reassure, as it's a simple liver cyst",
    "Albendazole and referral to a hepatobiliary team for surgery or percutaneous treatment",
    "Percutaneous catheter drainage left in place for 2 weeks without anti-parasitic drugs"
  ],
  answer:3,
  explain:[
    "Cystic echinococcosis (hydatid disease) is caused by the larval stage of the dog tapeworm Echinococcus granulosus. Dogs are infected by eating sheep offal, and humans by swallowing eggs from dog faeces. It still occurs in sheep-farming areas, including mid-Wales.",
    "Cysts grow slowly, mainly in the liver (about 70%) and lungs. They cause pain or a mass, or present with rupture (anaphylaxis), biliary obstruction, cholangitis or secondary infection. Ultrasound features (daughter cysts, 'water lily' sign of a detached membrane, wall calcification) and serology support the diagnosis.",
    "Management depends on the WHO cyst stage and size: albendazole (often with praziquantel) before and after an intervention, and either surgery or PAIR (puncture, aspiration, injection of a scolicidal agent, re-aspiration) under albendazole cover in a specialist centre. Small inactive calcified cysts may just be watched.",
    "Don't do a simple diagnostic aspiration of a suspected hydatid cyst: leaking cyst fluid can cause anaphylaxis and seed new cysts.",
    "Prevent it by deworming dogs regularly and not feeding them raw offal."
  ],
  why:[
    "Simple aspiration risks anaphylaxis and spillage of protoscolices.",
    "Metronidazole treats amoebic liver abscess, not hydatid disease.",
    "Daughter cysts and positive serology mean it isn't a simple cyst.",
    "",
    "Drainage without anti-parasitic cover and specialist protocol risks spread and a persistent biliary fistula."
  ],
  key:"A liver cyst with daughter cysts in someone in contact with sheep and dogs = hydatid disease. Treat with albendazole plus surgery or PAIR in a specialist centre; never aspirate it casually.",
  ref:"WHO Informal Working Group on Echinococcosis expert consensus; UKHSA echinococcosis guidance"
},
{
  topic:"Hookworm: iron-deficiency anaemia with eosinophilia",
  stem:"A 31-year-old man who arrived in the UK from rural Bangladesh 6 months ago has 3 months of tiredness and breathlessness on exertion. He has no GI symptoms, rectal bleeding or weight loss, and eats a mixed diet. FBC: Hb 84 g/L, MCV 66 fL, ferritin 6 micrograms/L, eosinophils 1.6 × 10⁹/L. Coeliac serology is negative. Haemoglobin electrophoresis is normal.",
  lead:"What is the most likely cause of his anaemia?",
  options:[
    "Beta-thalassaemia trait",
    "Hookworm infection",
    "Strongyloides stercoralis infection",
    "Coeliac disease",
    "Schistosoma haematobium infection"
  ],
  answer:1,
  explain:[
    "Hookworms (Necator americanus and Ancylostoma duodenale) are common in the tropics and subtropics. Larvae in soil penetrate the skin (often of bare feet), travel via the lungs and attach to the small bowel mucosa, where they feed on blood.",
    "Heavy infection causes chronic gut blood loss and iron-deficiency anaemia, sometimes with hypoalbuminaemia. Eosinophilia is common. Early features include an itchy rash at the entry site ('ground itch') and a cough during lung migration.",
    "Diagnosis: stool microscopy for ova (several samples may be needed). In people from endemic areas with eosinophilia, also send Strongyloides and schistosoma serology.",
    "Treatment: albendazole (400 mg single dose, or for 3 days) or mebendazole, plus oral iron. Recheck FBC and stool after treatment.",
    "Iron deficiency in a man still needs consideration of GI blood loss from other causes if it doesn't correct after treatment or if there are red flags; follow NICE NG12 suspected cancer criteria where relevant."
  ],
  why:[
    "Thalassaemia trait gives a low MCV with normal ferritin, and his electrophoresis is normal.",
    "",
    "Strongyloides causes eosinophilia but doesn't usually cause iron-deficiency anaemia.",
    "His coeliac serology is negative.",
    "S. haematobium causes haematuria and bladder disease rather than this degree of iron deficiency without urinary symptoms."
  ],
  key:"Iron-deficiency anaemia with eosinophilia in someone from the tropics suggests hookworm. Check stool for ova and treat with albendazole or mebendazole plus iron.",
  ref:"UKHSA migrant health guide: intestinal worms; BNF Albendazole"
},
{
  topic:"Yersinia enterocolitica: pseudo-appendicitis",
  stem:"A 17-year-old boy has 3 days of fever, right iliac fossa pain and loose stools. He went to a family barbecue a week ago where pork was undercooked. He has right iliac fossa tenderness without guarding. CRP is 96 mg/L. At laparoscopy the appendix looks normal, but there are enlarged mesenteric lymph nodes and the terminal ileum is inflamed.",
  lead:"Which organism is most likely?",
  options:[
    "Shigella sonnei",
    "Campylobacter jejuni",
    "Giardia lamblia",
    "Yersinia enterocolitica",
    "Clostridium perfringens"
  ],
  answer:3,
  explain:[
    "Yersinia enterocolitica is a Gram-negative bacterium found in pigs. Infection comes from undercooked pork (including chitterlings), unpasteurised milk or contaminated water. It can multiply at fridge temperatures.",
    "It causes enterocolitis with fever, diarrhoea and abdominal pain. In older children and young adults, mesenteric adenitis and terminal ileitis cause right iliac fossa pain that mimics appendicitis ('pseudo-appendicitis'). Y. pseudotuberculosis behaves similarly.",
    "Diagnosis: stool culture (tell the lab, as special media may be needed) or PCR, and lymph node culture if taken at surgery. Serology can help later.",
    "Most cases settle without antibiotics. Treat severe disease, bacteraemia or immunocompromised patients (e.g. with ciprofloxacin, co-trimoxazole or doxycycline per microbiology). Iron overload (e.g. on desferrioxamine) increases the risk of severe infection.",
    "Post-infective complications include reactive arthritis (especially in HLA-B27-positive people) and erythema nodosum."
  ],
  why:[
    "Shigella causes colitis with bloody diarrhoea and tenesmus, not mesenteric adenitis.",
    "Campylobacter can mimic appendicitis occasionally, but the pork link and mesenteric adenitis with ileitis point to Yersinia.",
    "Giardia causes chronic bloating and greasy diarrhoea without fever or ileitis.",
    "",
    "C. perfringens causes short-lived watery diarrhoea and cramps 8-16 hours after reheated meat dishes."
  ],
  key:"Right iliac fossa pain with mesenteric adenitis and terminal ileitis after undercooked pork = Yersinia enterocolitica (pseudo-appendicitis). It can be followed by reactive arthritis.",
  ref:"UKHSA Yersinia guidance; UKHSA gastrointestinal infection guidance"
},
{
  topic:"Staphylococcus aureus food poisoning",
  stem:"Seven guests at a wedding reception develop sudden severe nausea, repeated vomiting and abdominal cramps, starting 2-4 hours after a buffet of cold ham sandwiches and cream cakes that had been left out in a warm marquee. A few have mild diarrhoea. None has fever or blood in the stool. All feel better within 24 hours.",
  lead:"Which organism is most likely responsible?",
  options:[
    "Salmonella enteritidis",
    "Norovirus",
    "Staphylococcus aureus",
    "Escherichia coli O157",
    "Campylobacter jejuni"
  ],
  answer:2,
  explain:[
    "S. aureus food poisoning is caused by a heat-stable preformed enterotoxin. Food handlers who carry S. aureus contaminate food that needs handling and isn't cooked afterwards (ham, cold meats, sandwiches, cream-filled cakes, dairy). Bacteria multiply and make toxin when the food is left at room temperature.",
    "Because the toxin is already in the food, symptoms start quickly (30 minutes to 8 hours, usually 2-4 hours): sudden nausea, profuse vomiting, cramps, and sometimes diarrhoea, without fever. It resolves within about 24 hours.",
    "Incubation period helps identify the cause: 1-6 hours: S. aureus or Bacillus cereus (vomiting type, from rice); 8-16 hours: Clostridium perfringens or B. cereus (diarrhoeal type); 12-72 hours: Salmonella, norovirus (12-48 hours); 2-5 days: Campylobacter; 3-4 days: E. coli O157.",
    "Management is supportive with oral rehydration. Antibiotics don't help, as the illness is toxin-mediated.",
    "Suspected food poisoning is notifiable. Report the outbreak to the UKHSA health protection team so that the food and food handlers can be investigated."
  ],
  why:[
    "Salmonella has a longer incubation (12-72 hours) and causes fever and diarrhoea.",
    "Norovirus usually starts 12-48 hours after exposure and spreads person to person.",
    "",
    "E. coli O157 takes 3-4 days to start and causes bloody diarrhoea.",
    "Campylobacter starts after 2-5 days with fever and diarrhoea, often bloody."
  ],
  key:"Sudden vomiting 1-6 hours after handled foods (ham, cream cakes) left at room temperature = preformed S. aureus enterotoxin. Supportive care, and notify UKHSA.",
  ref:"UKHSA gastrointestinal infection guidance; Health Protection (Notification) Regulations 2010"
},
{
  topic:"Psittacosis: antibiotic choice",
  stem:"A 52-year-old woman who breeds parrots at home has 6 days of fever, severe headache, dry cough and myalgia. Two of her birds died last month. Temperature is 39.4°C, HR 84/min and she has a palpable spleen tip. Chest X-ray shows patchy consolidation in the right lower zone. Urinary pneumococcal and Legionella antigens are negative. She has no drug allergies.",
  lead:"What is the most appropriate antibiotic?",
  options:[
    "Amoxicillin",
    "Co-amoxiclav",
    "Flucloxacillin",
    "Ceftriaxone",
    "Doxycycline"
  ],
  answer:4,
  explain:[
    "Psittacosis is caused by Chlamydia psittaci, spread by inhaling dust from the dried droppings, feathers or secretions of infected birds (parrots, budgerigars, pigeons, poultry). Sick or dying birds are a clue.",
    "Features: an atypical pneumonia with high fever, severe headache, dry cough and myalgia, often with relative bradycardia and splenomegaly. Hepatitis, rash (Horder's spots), and rarely endocarditis or myocarditis can occur.",
    "Diagnosis: PCR on respiratory samples or serology (paired sera). Ask about bird exposure in every atypical pneumonia.",
    "Treatment: doxycycline (e.g. 200 mg on day 1, then 100 mg daily) for 10-14 days. A macrolide (clarithromycin or azithromycin) is the alternative in pregnancy or when doxycycline is unsuitable.",
    "Beta-lactams don't work against intracellular organisms like Chlamydia, Mycoplasma, Legionella or Coxiella."
  ],
  why:[
    "Amoxicillin doesn't cover intracellular organisms like C. psittaci.",
    "Co-amoxiclav is a beta-lactam and won't treat Chlamydia.",
    "Flucloxacillin covers staphylococci and streptococci only.",
    "Ceftriaxone doesn't cover atypical organisms.",
    ""
  ],
  key:"Atypical pneumonia with headache and splenomegaly in a bird keeper = psittacosis (Chlamydia psittaci). Treat with doxycycline; a macrolide is the alternative.",
  ref:"UKHSA psittacosis guidance; BNF Doxycycline"
},
{
  topic:"Chickenpox in an adult: antiviral treatment",
  stem:"A 34-year-old man who smokes 15 cigarettes a day developed an itchy vesicular rash on his face and trunk 18 hours ago, after a day of fever and malaise. His daughter had chickenpox 2 weeks ago. He has no cough or breathlessness, SpO2 is 98% on air, and his chest is clear. He isn't immunocompromised.",
  lead:"What is the most appropriate management?",
  options:[
    "Supportive care only, as antivirals are never used in immunocompetent adults",
    "Oral aciclovir 800 mg five times a day for 7 days",
    "Varicella zoster immunoglobulin",
    "Admit for IV aciclovir",
    "Oral flucloxacillin to prevent secondary infection"
  ],
  answer:1,
  explain:[
    "Chickenpox in adults is more severe than in children, with a higher risk of complications, especially varicella pneumonia (more common in smokers, pregnant women and immunocompromised people), secondary bacterial skin infection, encephalitis and cerebellar ataxia.",
    "NICE CKS: consider oral aciclovir for adults and adolescents aged 14 and over if they present within 24 hours of rash onset, particularly if they have risk factors for severe disease such as smoking. The dose is 800 mg five times a day for 7 days. It reduces the duration and severity of symptoms.",
    "Admit people with signs of complications (breathlessness, cough, hypoxia, chest pain, haemoptysis, neurological signs, haemorrhagic rash) or who are immunocompromised, for IV aciclovir.",
    "Advise fluids, paracetamol for fever, and emollients or antihistamines for itch. Avoid NSAIDs as they're linked to severe skin and soft tissue infection, including necrotising fasciitis.",
    "He is infectious until all lesions have crusted (usually about 5 days after the rash starts). He should avoid contact with pregnant women, newborns and immunocompromised people."
  ],
  why:[
    "Aciclovir is advised for adults seen within 24 hours, especially smokers.",
    "",
    "VZIG is post-exposure prophylaxis for susceptible high-risk contacts, not treatment of established chickenpox.",
    "He has no complications and isn't immunocompromised, so oral treatment is enough.",
    "Antibiotics are only for proven secondary bacterial infection."
  ],
  key:"Adult or adolescent (14+) with chickenpox seen within 24 hours of rash onset: consider oral aciclovir 800 mg five times a day for 7 days, especially smokers. Admit if there are signs of pneumonia.",
  ref:"NICE CKS Chickenpox"
},
{
  topic:"Subacute sclerosing panencephalitis (SSPE)",
  stem:"A 9-year-old boy who arrived in the UK 3 years ago has had 4 months of worsening school performance, personality change and clumsiness. Over the past few weeks his parents have noticed sudden repetitive jerks of his arms and head every few seconds. He had a febrile illness with rash at 10 months, before any vaccination, but has otherwise been well. EEG shows periodic high-amplitude complexes. CSF has a very high level of measles antibodies.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Subacute sclerosing panencephalitis",
    "Acute disseminated encephalomyelitis",
    "Herpes simplex encephalitis",
    "Juvenile myoclonic epilepsy",
    "Variant Creutzfeldt-Jakob disease"
  ],
  answer:0,
  explain:[
    "SSPE is a rare, progressive and fatal brain disease caused by persistent mutant measles virus. It appears on average 7-10 years after measles. The risk is highest when measles is caught before the age of 2 years, often before the child could have been vaccinated.",
    "Features: gradual cognitive and behavioural decline, then periodic myoclonic jerks, seizures, ataxia and visual loss (chorioretinitis), leading to a vegetative state and death, usually within a few years.",
    "Diagnosis: raised measles antibody titres in CSF (with a raised CSF:serum ratio), periodic EEG complexes, and MRI white-matter changes.",
    "There is no cure. Prevention is by high MMR coverage, which protects infants too young to be vaccinated through herd immunity. Two doses of a measles-containing vaccine are given in the UK routine childhood schedule.",
    "Other measles complications: otitis media, pneumonia (the commonest cause of death), diarrhoea, acute encephalitis (within days to weeks), keratitis, and immune amnesia with later infections."
  ],
  why:[
    "",
    "ADEM follows an infection or vaccination by days to weeks, with an acute onset and multifocal MRI lesions.",
    "HSV encephalitis is acute, with fever, confusion and seizures over days.",
    "JME starts in adolescence with morning jerks, without cognitive decline.",
    "vCJD occurs in young adults with psychiatric symptoms and doesn't give high CSF measles antibodies."
  ],
  key:"Progressive cognitive decline with periodic myoclonus years after early-life measles = SSPE. Diagnose with high CSF measles antibody; prevent with high MMR uptake.",
  ref:"UKHSA Green Book chapter 21 (Measles); UKHSA national measles guidelines"
},
{
  topic:"Congenital rubella syndrome",
  stem:"A term baby boy is born to a 24-year-old woman who moved to the UK late in pregnancy and had no antenatal care. She recalls a mild illness with a rash and swollen glands behind her ears at about 9 weeks' gestation. The baby weighs 2.1 kg. He has bilateral cloudy lenses, a continuous machinery murmur and a purpuric 'blueberry muffin' rash. He fails the newborn hearing screen.",
  lead:"Which congenital infection is most likely?",
  options:[
    "Rubella",
    "Cytomegalovirus",
    "Toxoplasmosis",
    "Syphilis",
    "Varicella zoster virus"
  ],
  answer:0,
  explain:[
    "Rubella infection in the first trimester (especially before 12 weeks) carries a high risk of congenital rubella syndrome (up to about 90% before 11 weeks). The risk falls sharply after 16 weeks.",
    "The classic triad is sensorineural deafness (the commonest feature), eye defects (cataracts, microphthalmia, retinopathy) and heart defects (patent ductus arteriosus, which causes a continuous murmur, and pulmonary artery stenosis). Others include growth restriction, microcephaly, hepatosplenomegaly, thrombocytopenia and a 'blueberry muffin' rash from extramedullary haematopoiesis.",
    "Diagnosis: rubella-specific IgM in the baby's blood or oral fluid, or PCR (e.g. from throat swab, urine). Infants with CRS can shed virus for months, so they must be kept away from pregnant women who aren't immune. Rubella is notifiable.",
    "Prevention: MMR vaccination in childhood. Routine antenatal rubella screening stopped in England in 2016; instead, women should check that they have had 2 doses of MMR before pregnancy and be offered MMR after birth if not (it's live, so it isn't given in pregnancy).",
    "Congenital CMV also causes deafness, microcephaly and periventricular calcification, but cataracts and PDA point to rubella."
  ],
  why:[
    "",
    "CMV causes deafness and periventricular calcification, but not cataracts with PDA.",
    "Toxoplasmosis causes chorioretinitis, hydrocephalus and intracranial calcification.",
    "Congenital syphilis causes rhinitis ('snuffles'), rash on palms and soles, and bone changes.",
    "Congenital varicella causes limb hypoplasia and scarring skin lesions."
  ],
  key:"Congenital rubella syndrome: sensorineural deafness, cataracts and PDA after first-trimester maternal rubella. Prevention is 2 doses of MMR before pregnancy.",
  ref:"UKHSA Green Book chapter 28 (Rubella); UKHSA guidance on rash illness in pregnancy"
},
{
  topic:"Infectious mononucleosis: splenic rupture",
  stem:"A 19-year-old man was diagnosed with glandular fever 2 weeks ago after a positive heterophile antibody test. Today he was tackled during a rugby match and developed left upper quadrant pain and pain at the tip of his left shoulder. He is pale and sweaty. HR is 124/min, BP 92/58 mmHg. His abdomen is tender in the left upper quadrant with guarding.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Peritonsillar abscess",
    "Splenic rupture",
    "Acute pancreatitis",
    "Left lower lobe pneumonia",
    "Fractured left rib with no internal injury"
  ],
  answer:1,
  explain:[
    "The spleen is enlarged in about half of people with infectious mononucleosis (EBV), and it becomes fragile. Rupture is rare but can happen spontaneously or after minor trauma, most often in the first 3 weeks of illness.",
    "Features: left upper quadrant pain, referred pain to the left shoulder tip (Kehr's sign, from diaphragmatic irritation), and signs of hypovolaemic shock.",
    "Management: ABCDE resuscitation, IV access with blood for cross-match, and urgent surgical review. A stable patient may have a CT and non-operative management; an unstable one needs urgent laparotomy and splenectomy (followed by vaccines and antibiotic prophylaxis for asplenia).",
    "NICE CKS advises people with glandular fever to avoid contact sports and heavy lifting for at least the first month, as splenic enlargement can persist, and longer if the spleen remains enlarged.",
    "Other complications: airway obstruction from tonsillar swelling (may need steroids), haemolytic anaemia, thrombocytopenia, hepatitis, and a rash if given amoxicillin."
  ],
  why:[
    "Quinsy causes throat pain, trismus and a deviated uvula, not abdominal pain and shock.",
    "",
    "Pancreatitis causes epigastric pain radiating to the back and isn't related to a tackle.",
    "Pneumonia doesn't cause sudden pain after trauma with shock.",
    "Rib fracture alone wouldn't cause shock and guarding; an underlying splenic injury must be assumed."
  ],
  key:"LUQ pain, left shoulder tip pain and shock in someone with recent glandular fever = splenic rupture. Advise avoiding contact sports for at least a month after IM.",
  ref:"NICE CKS Glandular fever (infectious mononucleosis)"
},
{
  topic:"Diabetic foot infection: mild, oral antibiotic",
  stem:"A 61-year-old woman with type 2 diabetes has a neuropathic ulcer on her right heel. For 3 days the skin around it has been red, warm and tender, extending 1.5 cm from the ulcer edge. There's no deep abscess, no exposed bone, no crepitus and no lymphangitis. She is afebrile, HR 78/min. Foot pulses are present. She has no drug allergies and isn't taking antibiotics. A deep tissue sample has been sent.",
  lead:"According to NICE, what is the most appropriate antibiotic?",
  options:[
    "No antibiotic, just wound care",
    "IV piperacillin with tazobactam",
    "Oral amoxicillin",
    "Oral flucloxacillin for 7 days",
    "Oral ciprofloxacin"
  ],
  answer:3,
  explain:[
    "Diabetic foot infection is graded by severity (IWGDF/IDSA). Mild: local infection with erythema over 0.5 cm and up to 2 cm around the wound, involving only skin and subcutaneous tissue. Moderate: erythema over 2 cm or deeper tissue (abscess, osteomyelitis, septic arthritis, fasciitis). Severe: any infection with signs of systemic inflammatory response (sepsis).",
    "NICE NG19: start antibiotics as soon as possible after taking samples (deep tissue or bone, not superficial swabs). For mild infection, first choice is oral flucloxacillin 500 mg to 1 g four times a day for 7 days (higher doses because of poor absorption and circulation). Clarithromycin or doxycycline are alternatives in penicillin allergy.",
    "Moderate or severe infection needs broader cover (e.g. flucloxacillin, co-amoxiclav or ceftriaxone, with gentamicin or metronidazole added as needed), given IV for at least 48 hours in severe infection. Add MRSA cover if the person is known to be colonised.",
    "Refer anyone with diabetic foot infection to the multidisciplinary foot care service (within 1 working day for an active diabetic foot problem). Look for osteomyelitis with X-ray, and MRI if still suspected.",
    "Don't use antibiotics to prevent infection in an uninfected ulcer."
  ],
  why:[
    "She has signs of infection, so antibiotics are needed.",
    "IV broad-spectrum therapy is for severe infection.",
    "Amoxicillin doesn't cover Staphylococcus aureus, the main pathogen.",
    "",
    "Ciprofloxacin has poor activity against staphylococci and streptococci and isn't recommended."
  ],
  key:"Mild diabetic foot infection: send deep samples, then give oral flucloxacillin 500 mg to 1 g four times a day for 7 days, and refer to the multidisciplinary foot service.",
  ref:"NICE NG19 Diabetic foot problems: prevention and management"
},
{
  topic:"Influenza: post-exposure prophylaxis in a care home",
  stem:"During a period when national surveillance shows influenza circulating in the community, an influenza outbreak is confirmed in a residential care home. An 86-year-old resident with heart failure shared a dining table yesterday with a resident who now has laboratory-confirmed influenza A. She is currently well. She declined this season's flu vaccine. eGFR is 72 mL/min/1.73m².",
  lead:"What is the most appropriate management for her?",
  options:[
    "Oral oseltamivir 75 mg twice daily for 5 days",
    "Give the flu vaccine today with no other treatment",
    "No action unless she develops symptoms",
    "Oral amantadine for 10 days",
    "Oral oseltamivir 75 mg once daily for 10 days, started within 48 hours of contact"
  ],
  answer:4,
  explain:[
    "NICE TA158: oseltamivir (or zanamivir) is recommended as post-exposure prophylaxis for at-risk people who aren't effectively protected by vaccination, when influenza is circulating, if they have had close contact with someone with influenza-like illness and can start within 48 hours (36 hours for zanamivir). Residents of care homes can also be given prophylaxis in local outbreaks.",
    "At-risk groups include people aged 65 and over, chronic heart, lung, kidney, liver or neurological disease, diabetes, and immunosuppression. In outbreaks in care homes UKHSA often advises prophylaxis for residents whatever their vaccination status.",
    "The prophylaxis dose is oseltamivir 75 mg once daily for 10 days (reduced in renal impairment). The treatment dose is 75 mg twice daily for 5 days.",
    "She can also be offered the vaccine, but it takes about 2 weeks to work so it doesn't protect against this exposure.",
    "Outbreak control: isolate symptomatic residents, close the home to new admissions, use PPE, vaccinate staff and inform the UKHSA health protection team."
  ],
  why:[
    "This is the treatment dose and duration, not prophylaxis.",
    "The vaccine won't protect her in time against this exposure.",
    "She's high risk and within 48 hours of contact, so prophylaxis is indicated.",
    "Amantadine isn't recommended because of resistance and side effects.",
    ""
  ],
  key:"Influenza post-exposure prophylaxis for at-risk unprotected contacts: oseltamivir 75 mg once daily for 10 days, started within 48 hours of exposure (treatment is twice daily for 5 days).",
  ref:"NICE TA158 Oseltamivir, amantadine and zanamivir for the prophylaxis of influenza; UKHSA influenza guidance"
},
{
  topic:"Septic arthritis in an adult: empirical antibiotic",
  stem:"A 64-year-old man has a 2-day history of a hot, swollen, painful right knee that he can't bend. Temperature is 38.6°C and CRP 210 mg/L. He has no penicillin allergy, no prosthetic joint, no MRSA history and no risk factors for gonorrhoea. The knee has been aspirated: the fluid is turbid and Gram stain shows Gram-positive cocci in clusters. No crystals are seen. Blood cultures have been taken.",
  lead:"What is the most appropriate empirical antibiotic?",
  options:[
    "Oral amoxicillin",
    "IV ceftriaxone",
    "IV flucloxacillin",
    "IV vancomycin",
    "Oral doxycycline"
  ],
  answer:2,
  explain:[
    "Septic arthritis is an orthopaedic emergency that can destroy a joint within days. Staphylococcus aureus is the commonest cause in adults, then streptococci. Gram-positive cocci in clusters suggest S. aureus.",
    "Aspirate the joint (and take blood cultures) before antibiotics if this doesn't cause delay, then start empirical IV antibiotics. BNF/local guidance: flucloxacillin IV (e.g. 2 g 6-hourly) first-line; clindamycin if penicillin-allergic; vancomycin if MRSA is suspected (known carriage, recent hospital stay); ceftriaxone if gonococcal arthritis or Gram-negative infection is suspected.",
    "Treat for about 4-6 weeks in total (longer if complicated), usually IV for the first 2 weeks, guided by sensitivities and response. Infected native joints need washout (arthroscopic or open) or repeated aspiration, decided with orthopaedics.",
    "Risk factors: age over 80, diabetes, rheumatoid arthritis, recent joint surgery or injection, prosthetic joint, skin infection, immunosuppression and injecting drug use.",
    "A prosthetic joint infection needs urgent orthopaedic referral before antibiotics if the patient is stable."
  ],
  why:[
    "Oral amoxicillin doesn't cover S. aureus and is inadequate for septic arthritis.",
    "Ceftriaxone is used for suspected gonococcal or Gram-negative infection.",
    "",
    "Vancomycin is reserved for suspected MRSA, which he has no risk factors for.",
    "Doxycycline isn't an empirical treatment for septic arthritis."
  ],
  key:"Septic arthritis in an adult: aspirate, take blood cultures, then IV flucloxacillin (vancomycin if MRSA risk, ceftriaxone if gonococcal), for about 4-6 weeks with orthopaedic washout.",
  ref:"BNF Bone and joint infections; BSR/BOA guideline for management of the hot swollen joint in adults"
}
]);
