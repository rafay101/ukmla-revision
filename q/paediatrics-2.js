addBatch("Paediatrics", [
{
  topic:"Suspected meningococcal disease in primary care",
  stem:"A 4-year-old girl is seen by her GP with a 6-hour history of fever, lethargy and cold hands. There is a non-blanching purpuric rash on her legs. Capillary refill is 4 seconds. An ambulance has been called.",
  lead:"What is the most appropriate action while awaiting transfer?",
  options:[
    "Oral amoxicillin",
    "Wait for hospital assessment before any antibiotic",
    "Give IM or IV benzylpenicillin (or ceftriaxone) immediately, as long as this doesn't delay transfer",
    "Lumbar puncture in the surgery",
    "Oral paracetamol and reassess in 1 hour"
  ],
  answer:2,
  explain:[
    "Fever with a non-blanching purpuric rash suggests meningococcal septicaemia. Rapid deterioration is possible.",
    "NICE NG240 (2024): for suspected meningococcal disease, give IV or IM ceftriaxone or benzylpenicillin as soon as possible outside hospital, unless this will delay transfer. Transfer immediately to hospital (emergency ambulance).",
    "Benzylpenicillin IM or IV doses: under 1 year 300 mg; 1-9 years 600 mg; 10 years and over 1.2 g. Only withhold for a history of anaphylaxis to penicillin.",
    "In hospital: IV ceftriaxone (or cefotaxime), fluid resuscitation for shock, and senior or PICU involvement. Blood cultures and PCR, but don't delay antibiotics.",
    "Notify UKHSA. Close contacts need chemoprophylaxis (ciprofloxacin) and possibly vaccination."
  ],
  why:[
    "Oral antibiotics are inadequate for suspected meningococcal sepsis.",
    "Delaying antibiotics increases mortality.",
    "",
    "LP isn't done in primary care, and is contraindicated with shock or purpura.",
    "This is an emergency and needs antibiotics and transfer."
  ],
  key:"Suspected meningococcal disease (fever plus non-blanching rash): IM or IV benzylpenicillin (or ceftriaxone) immediately in primary care, without delaying emergency transfer.",
  ref:"NICE NG240 Meningitis (bacterial) and meningococcal disease: recognition, diagnosis and management (2024)"
},
{
  topic:"Bacterial meningitis in a child: hospital treatment",
  stem:"A 3-year-old boy has fever, vomiting, neck stiffness, photophobia and drowsiness. There is no rash. He is haemodynamically stable with no signs of raised ICP, and LP is being arranged. He has no penicillin allergy and no risk factors for Listeria.",
  lead:"What is the most appropriate initial treatment?",
  options:[
    "IV ceftriaxone, plus IV dexamethasone given with or before the first antibiotic dose if possible",
    "IV amoxicillin alone",
    "Oral ciprofloxacin",
    "IV aciclovir alone",
    "IV ceftriaxone, with dexamethasone only if the CSF is purulent after 24 hours"
  ],
  answer:0,
  explain:[
    "NICE NG240: for suspected bacterial meningitis in children aged 3 months and over, give IV ceftriaxone. Add amoxicillin or ampicillin if there is a risk of Listeria (under 3 months, older people, immunocompromised, pregnant).",
    "Give dexamethasone to babies over 3 months, children and adults with suspected or confirmed bacterial meningitis. Give the first dose with or before the first antibiotic dose if possible. If it is delayed by less than 12 hours, give it as soon as possible. Beyond 12 hours, seek infection specialist advice. Don't routinely give corticosteroids for meningococcal septicaemia without meningitis.",
    "Do an LP if no contraindications (raised ICP signs, shock, purpura, coagulopathy, local infection, seizures). Don't delay antibiotics for LP. Take blood cultures and meningococcal and pneumococcal PCR.",
    "Babies under 3 months: IV cefotaxime (or ceftriaxone if appropriate) plus amoxicillin or ampicillin.",
    "Complications: sensorineural hearing loss (do audiological assessment after recovery), seizures, hydrocephalus and neurodevelopmental problems. Notify UKHSA."
  ],
  why:[
    "",
    "Amoxicillin alone doesn't cover the likely organisms adequately.",
    "Oral ciprofloxacin is for contact prophylaxis, not treatment.",
    "Aciclovir alone treats HSV encephalitis, not bacterial meningitis (it may be added if encephalitis is suspected).",
    "Dexamethasone should be given early, not delayed."
  ],
  key:"Suspected bacterial meningitis in a child aged 3 months or over: IV ceftriaxone plus early dexamethasone. Add amoxicillin if under 3 months or at Listeria risk. Arrange a hearing test after recovery.",
  ref:"NICE NG240 Meningitis (bacterial) and meningococcal disease (2024)"
},
{
  topic:"Anaphylaxis in a school-age child",
  stem:"An 8-year-old boy with a peanut allergy collapses at school after eating a biscuit. He has widespread urticaria, lip swelling, stridor and wheeze, and is pale and floppy. A school first aider calls 999. He weighs 26 kg.",
  lead:"What is the correct dose of IM adrenaline?",
  options:[
    "50 micrograms (0.05 mL of 1 mg/mL)",
    "150 micrograms (0.15 mL of 1 mg/mL)",
    "1 mg (1 mL of 1 mg/mL)",
    "500 micrograms (0.5 mL of 1 mg/mL)",
    "300 micrograms (0.3 mL of 1 mg/mL)"
  ],
  answer:4,
  explain:[
    "RCUK (2021) IM adrenaline doses (1 mg/mL, i.e. 1:1000): under 6 months 100-150 micrograms; 6 months to 6 years 150 micrograms; 6-12 years 300 micrograms; over 12 years and adults 500 micrograms (300 micrograms if a small or prepubertal child).",
    "Give into the anterolateral thigh. Repeat after 5 minutes if there is no improvement.",
    "Lie the child flat (or sitting if breathing is difficult), with legs raised if hypotensive. Give high-flow oxygen and IV fluids (10 mL/kg crystalloid bolus in children) if shocked.",
    "Refractory anaphylaxis (no improvement after 2 IM doses): an adrenaline infusion with critical care support.",
    "After recovery: observation (often 6-12 hours, longer if severe), mast cell tryptase timing, two adrenaline auto-injectors, training, an allergy clinic referral, and a written action plan."
  ],
  why:[
    "This dose is far too low.",
    "150 micrograms is the dose for 6 months to 6 years.",
    "1 mg IM is an overdose for a child.",
    "500 micrograms is the dose for over 12 years and adults.",
    ""
  ],
  key:"IM adrenaline 1 mg/mL: under 6 months 100-150 micrograms; 6 months to 6 years 150; 6-12 years 300; over 12 years 500 (300 if small). Repeat after 5 minutes.",
  ref:"Resuscitation Council UK Emergency treatment of anaphylaxis (2021)"
},
{
  topic:"Acute asthma in a young child",
  stem:"A 4-year-old girl with known asthma has wheeze and breathlessness during a cold. She can talk in short sentences. HR is 130/min, RR 38/min and SpO2 94% on air. She improves partly after salbutamol via a spacer.",
  lead:"What is the most appropriate oral corticosteroid dose?",
  options:[
    "Prednisolone 5 mg once",
    "Prednisolone 20 mg daily for 3 days",
    "Prednisolone 60 mg daily for 7 days",
    "IV hydrocortisone 500 mg",
    "Inhaled budesonide only"
  ],
  answer:1,
  explain:[
    "BTS/SIGN acute asthma in children: give oral prednisolone early in an attack. Doses: 2-5 years 20 mg; over 5 years 30-40 mg; already on maintenance oral steroids, 2 mg/kg (maximum 60 mg). Usually given for 3 days (longer if needed).",
    "Bronchodilator: salbutamol via pMDI and spacer (2-10 puffs, each inhaled separately, repeated every 20-30 minutes as needed), or nebulised if severe or life-threatening (oxygen-driven). Add ipratropium for severe attacks or a poor response.",
    "Severe asthma (ages 2-5): SpO2 below 92%, too breathless to talk or feed, HR above 140/min, RR above 40/min, use of accessory muscles. Life-threatening: SpO2 below 92% plus silent chest, poor respiratory effort, agitation, altered consciousness or cyanosis.",
    "Second-line: IV magnesium sulfate (40 mg/kg) or IV salbutamol or aminophylline under senior guidance.",
    "Discharge: stable on 4-hourly bronchodilator, inhaler technique checked, a personalised asthma action plan, and review within 2 working days."
  ],
  why:[
    "5 mg is too low.",
    "",
    "60 mg is excessive for a 4-year-old.",
    "IV hydrocortisone isn't first-line, and this dose is far too high.",
    "Inhaled steroids alone don't treat an acute attack."
  ],
  key:"Acute childhood asthma: prednisolone 20 mg (2-5 years) or 30-40 mg (over 5) for 3 days, plus salbutamol via a spacer. Add ipratropium if severe, then IV magnesium.",
  ref:"BTS/SIGN British guideline on the management of asthma (acute asthma in children)"
},
{
  topic:"Measles",
  stem:"An unvaccinated 3-year-old boy has 4 days of high fever, cough, coryza and red, watery eyes. Today a red maculopapular rash started behind his ears and on his face and is spreading down his body. Small white spots are seen on the buccal mucosa opposite the molars.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Roseola infantum",
    "Rubella",
    "Scarlet fever",
    "Measles",
    "Kawasaki disease"
  ],
  answer:3,
  explain:[
    "Measles (a paramyxovirus) is highly infectious (airborne). A prodrome of fever, cough, coryza and conjunctivitis ('3 Cs') is followed by Koplik spots (white spots on the buccal mucosa), then a maculopapular rash starting behind the ears and on the face and spreading downwards.",
    "Infectious from about 4 days before to 4 days after the rash appears. Exclude from nursery or school for 4 days from the rash.",
    "Complications: otitis media (the commonest), pneumonia (the commonest cause of death), diarrhoea, encephalitis, febrile seizures, subacute sclerosing panencephalitis (years later), and severe disease in malnourished or immunocompromised children.",
    "It is a notifiable disease. Inform UKHSA urgently on clinical suspicion. Confirm with oral fluid or a swab (PCR or IgM). Treatment is supportive. Vitamin A is used in some settings.",
    "Contacts: offer MMR (within 3 days) to unvaccinated contacts, and human normal immunoglobulin to susceptible pregnant women, immunocompromised people and infants (per UKHSA)."
  ],
  why:[
    "Roseola (HHV-6) causes high fever then a rash as the fever settles, without Koplik spots.",
    "Rubella is milder, with lymphadenopathy (postauricular and suboccipital).",
    "Scarlet fever causes a sandpaper rash, a strawberry tongue and pharyngitis.",
    "",
    "Kawasaki disease needs 5 or more days of fever with mucocutaneous features, but Koplik spots and coryza point to measles."
  ],
  key:"Prodrome of cough, coryza and conjunctivitis, Koplik spots, then a rash spreading downwards from behind the ears means measles. It is notifiable. Exclude for 4 days from rash onset. Offer MMR or immunoglobulin to contacts.",
  ref:"UKHSA national measles guidelines; Green Book chapter 21"
},
{
  topic:"Scarlet fever",
  stem:"A 6-year-old girl has 2 days of fever, sore throat and headache, followed by a fine, red, 'sandpaper' rash on her trunk with flushed cheeks and circumoral pallor. Her tongue is red with prominent papillae. Her tonsils are swollen with exudate.",
  lead:"What is the most appropriate management?",
  options:[
    "No antibiotics; it is viral",
    "Aciclovir",
    "Topical steroid for the rash",
    "Clarithromycin as first-line for all",
    "Phenoxymethylpenicillin for 10 days, notify UKHSA, and exclude from school until 24 hours after starting antibiotics"
  ],
  answer:4,
  explain:[
    "Scarlet fever is caused by group A Streptococcus (Streptococcus pyogenes) toxin. It is most common in children aged 2-8.",
    "Features: fever, sore throat, tonsillopharyngitis, a fine 'sandpaper' erythematous rash (starting on the trunk, accentuated in flexures as Pastia's lines), flushed cheeks with circumoral pallor, and a strawberry tongue. Desquamation of the palms and soles later.",
    "Treatment: phenoxymethylpenicillin for 10 days (azithromycin or clarithromycin if penicillin-allergic). It is a notifiable disease. Exclude from school or nursery until 24 hours after starting antibiotics.",
    "Complications: otitis media, quinsy, rheumatic fever, post-streptococcal glomerulonephritis, and rarely invasive group A streptococcal infection (iGAS: sepsis, necrotising fasciitis, empyema), which needs urgent referral.",
    "Safety-net parents about signs of serious illness."
  ],
  why:[
    "Scarlet fever is bacterial (group A strep) and needs antibiotics.",
    "Aciclovir treats herpes viruses.",
    "The rash resolves with antibiotic treatment.",
    "Macrolides are reserved for penicillin allergy.",
    ""
  ],
  key:"Scarlet fever (sandpaper rash, strawberry tongue, circumoral pallor): penicillin V for 10 days. It is notifiable. Exclude for 24 hours after antibiotics. Watch for invasive group A strep.",
  ref:"UKHSA scarlet fever guidance; NICE NG84 Sore throat (acute)"
},
{
  topic:"Slapped cheek syndrome (parvovirus B19)",
  stem:"A 7-year-old boy has bright red cheeks after a few days of mild cold symptoms. A day later a lacy, reticular rash appears on his arms and legs. He is well and afebrile. His mother is 14 weeks pregnant.",
  lead:"What is the most appropriate advice?",
  options:[
    "Exclude him from school for 2 weeks",
    "Start oral aciclovir",
    "No action is needed for the mother",
    "He doesn't need to be excluded from school (he is no longer infectious once the rash appears); his pregnant mother should be tested for parvovirus B19 immunity and infection",
    "Give the boy MMR vaccination"
  ],
  answer:3,
  explain:[
    "Erythema infectiosum (fifth disease, slapped cheek syndrome) is caused by parvovirus B19. It causes a mild coryzal illness, then bright red cheeks, then a lacy reticular rash on the limbs. It can cause arthralgia in adults.",
    "Infectivity is before the rash appears, so school exclusion isn't needed once the rash has appeared.",
    "Pregnant women exposed before 20 weeks need urgent testing (parvovirus IgG and IgM, after discussion). Infection can cause fetal anaemia, hydrops fetalis and miscarriage. Infected pregnancies need referral to fetal medicine for serial ultrasound (middle cerebral artery Doppler), and in utero transfusion if needed.",
    "Parvovirus can cause an aplastic crisis in people with chronic haemolytic anaemia (sickle cell disease, hereditary spherocytosis) and chronic anaemia in immunocompromised people.",
    "Treatment for the child is supportive."
  ],
  why:[
    "He is no longer infectious once the rash has appeared.",
    "Aciclovir isn't active against parvovirus.",
    "The pregnant mother needs assessment because of the fetal risk.",
    "",
    "MMR doesn't protect against parvovirus."
  ],
  key:"Slapped cheek (parvovirus B19): no school exclusion once the rash appears. Exposed pregnant women (before 20 weeks) need testing (hydrops risk). It can cause aplastic crisis in sickle cell disease and spherocytosis.",
  ref:"UKHSA guidance on viral rash in pregnancy; NICE CKS Parvovirus B19"
},
{
  topic:"Chickenpox in a child",
  stem:"A 5-year-old girl has 2 days of an itchy rash of macules, papules, vesicles and crusts in different stages over her trunk, face and scalp. She has a mild fever and is otherwise well. She has no immunosuppression. Her parents ask about pain relief and nursery.",
  lead:"What is the most appropriate advice?",
  options:[
    "Paracetamol for fever, avoid NSAIDs, use emollients or antihistamines for itch, and keep her off nursery until all the vesicles have crusted over",
    "Ibuprofen is the preferred antipyretic",
    "Start oral aciclovir for all children",
    "She can return to nursery immediately",
    "Give varicella vaccine now to treat the infection"
  ],
  answer:0,
  explain:[
    "Chickenpox (varicella-zoster virus) causes crops of lesions in different stages (macules, papules, vesicles, crusts), mainly on the trunk, face and scalp. It is infectious from about 48 hours before the rash until all vesicles have crusted (usually about 5 days).",
    "Management in healthy children is supportive: paracetamol, fluids, emollients, calamine or antihistamines for itch, and cutting nails to reduce scratching.",
    "Avoid NSAIDs (ibuprofen), which are associated with an increased risk of severe skin and soft tissue infections, including necrotising fasciitis and invasive group A strep.",
    "Aciclovir isn't routinely recommended in healthy children. Consider it for adolescents and adults if started within 24 hours of rash onset, and treat immunocompromised children urgently (IV aciclovir).",
    "Safety-net for complications: secondary bacterial infection (spreading redness, high fever after initial improvement), pneumonitis, encephalitis or cerebellitis (ataxia), and dehydration. Exposed pregnant women and immunocompromised people need assessment."
  ],
  why:[
    "",
    "NSAIDs increase the risk of severe skin and soft tissue infection in chickenpox.",
    "Aciclovir isn't routine for healthy children.",
    "She is infectious until all lesions have crusted.",
    "Vaccine isn't a treatment for active infection."
  ],
  key:"Chickenpox in a healthy child: paracetamol (avoid NSAIDs because of the risk of iGAS and necrotising fasciitis), manage itch, and exclude until all lesions have crusted (about 5 days). No routine aciclovir.",
  ref:"NICE CKS Chickenpox; UKHSA exclusion guidance"
},
{
  topic:"Not walking at 18 months: check creatine kinase",
  stem:"An 18-month-old boy isn't yet walking independently. He was born at term and his other milestones are slightly delayed. On examination he has large calves, and he uses his hands to push up on his thighs when standing up from the floor.",
  lead:"What is the most appropriate initial investigation?",
  options:[
    "MRI brain",
    "Hip ultrasound",
    "Serum creatine kinase",
    "Thyroid function only",
    "Reassure and review at 3 years"
  ],
  answer:2,
  explain:[
    "Gross motor milestones (approximate median ages): sitting unsupported at about 6-8 months, crawling at about 8-9 months, walking at about 12 months. Not walking independently by 18 months is a red flag.",
    "NICE (developmental guidance and the neuromuscular pathway): measure serum creatine kinase in boys who aren't walking by 18 months, to look for Duchenne muscular dystrophy. CK is markedly raised (often 10-100 times normal).",
    "Duchenne muscular dystrophy is X-linked recessive (dystrophin gene). Features: delayed walking, Gowers' sign (using the hands to 'climb up' the legs to stand), calf pseudohypertrophy, a waddling gait, and difficulty with stairs.",
    "Confirm with genetic testing. Complications include scoliosis, cardiomyopathy, respiratory failure and loss of ambulation in early adolescence. Corticosteroids slow progression. Multidisciplinary care is needed.",
    "Other causes of delayed walking: global developmental delay, cerebral palsy, DDH and neuromuscular disease."
  ],
  why:[
    "MRI isn't first-line given the features of a myopathy.",
    "DDH is less likely, and the Gowers' sign suggests muscle disease.",
    "",
    "Thyroid function alone is insufficient, and the CK is key.",
    "Not walking at 18 months with Gowers' sign needs investigation now."
  ],
  key:"Boy not walking by 18 months (especially with Gowers' sign or calf hypertrophy): check CK for Duchenne muscular dystrophy.",
  ref:"NICE CG170 / developmental guidance; Muscular Dystrophy UK"
},
{
  topic:"Duchenne muscular dystrophy",
  stem:"A 5-year-old boy has frequent falls and difficulty climbing stairs. To stand from the floor, he rolls onto his front and walks his hands up his legs. His calves are enlarged and firm. His maternal uncle used a wheelchair from age 11.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Spinal muscular atrophy",
    "Duchenne muscular dystrophy",
    "Cerebral palsy",
    "Myasthenia gravis",
    "Guillain-Barré syndrome"
  ],
  answer:1,
  explain:[
    "Duchenne muscular dystrophy (DMD) is X-linked recessive. Absent dystrophin causes progressive proximal muscle weakness, and it affects boys (with female carriers).",
    "Features: delayed motor milestones, a waddling gait, Gowers' sign, calf pseudohypertrophy (fat and fibrous replacement), and difficulty with stairs and running. It may come with learning difficulties.",
    "Investigations: CK is markedly raised. Genetic testing (dystrophin gene deletions) confirms the diagnosis. Muscle biopsy is rarely needed.",
    "Course: loss of walking by about 10-13 years, scoliosis, dilated cardiomyopathy and respiratory failure. Life expectancy has improved with modern care (ventilation, cardiac drugs).",
    "Becker muscular dystrophy is a milder form (reduced or abnormal dystrophin) with later onset."
  ],
  why:[
    "SMA causes hypotonia and weakness with absent reflexes and tongue fasciculations, not calf pseudohypertrophy.",
    "",
    "Cerebral palsy is a non-progressive motor disorder from early brain injury.",
    "Myasthenia gravis causes fatigable weakness, often ocular.",
    "GBS is an acute ascending neuropathy."
  ],
  key:"Boy with Gowers' sign, calf pseudohypertrophy and an affected maternal uncle (X-linked) means Duchenne muscular dystrophy. Markedly raised CK, confirmed by dystrophin genetic testing.",
  ref:"Muscular Dystrophy UK; DMD Care Considerations"
},
{
  topic:"Down syndrome: associated conditions",
  stem:"A baby girl with Down syndrome (trisomy 21) diagnosed antenatally is born at term. On day 1 she has bilious vomiting and abdominal distension. Abdominal X-ray shows a 'double bubble' sign with no distal gas.",
  lead:"Which associated condition is most likely, and which cardiac lesion is most commonly associated with Down syndrome?",
  options:[
    "Pyloric stenosis; ventricular septal defect",
    "Duodenal atresia; atrioventricular septal defect",
    "Malrotation; tetralogy of Fallot",
    "Hirschsprung's disease; patent ductus arteriosus",
    "Oesophageal atresia; coarctation of the aorta"
  ],
  answer:1,
  explain:[
    "A 'double bubble' (dilated stomach and proximal duodenum) with no distal gas means duodenal atresia, which is strongly associated with Down syndrome. It presents with bilious vomiting (if the atresia is distal to the ampulla) in the first day of life. Polyhydramnios is seen antenatally. Treatment is a duodenoduodenostomy.",
    "Down syndrome congenital heart disease (about 40-50%): atrioventricular septal defect (the most characteristic), VSD, ASD, PDA and tetralogy of Fallot. All babies with Down syndrome need an echocardiogram.",
    "Other associations: hypothyroidism (screen regularly), Hirschsprung's disease, coeliac disease, leukaemia (ALL, AML, and transient abnormal myelopoiesis), atlantoaxial instability, hearing loss and otitis media with effusion, cataracts, early-onset Alzheimer's disease, and obstructive sleep apnoea.",
    "Features: hypotonia, upslanting palpebral fissures, epicanthic folds, flat nasal bridge, a single palmar crease, a sandal gap and Brushfield spots.",
    "Screening: the combined test (11-14 weeks) or the quadruple test. NIPT if higher chance. Karyotype confirms the diagnosis."
  ],
  why:[
    "Pyloric stenosis presents at 2-8 weeks with non-bilious projectile vomiting.",
    "",
    "Malrotation can occur, but the double bubble with no distal gas indicates atresia.",
    "Hirschsprung's presents with delayed meconium and distension, not a double bubble.",
    "Oesophageal atresia presents with drooling and choking, and an NG tube coiling in the pouch."
  ],
  key:"Down syndrome: duodenal atresia (double bubble, bilious vomiting) and AVSD are classic. Screen for hypothyroidism, hearing and eye problems. Increased leukaemia and early Alzheimer's risk.",
  ref:"RCPCH / Down Syndrome Medical Interest Group surveillance guidance"
},
{
  topic:"Cystic fibrosis: diagnosis",
  stem:"A 4-month-old boy has recurrent chest infections, a persistent cough and failure to thrive despite a good appetite. He has frequent bulky, pale, greasy, offensive stools. He was born abroad, where newborn blood spot screening wasn't done.",
  lead:"Which test is most appropriate to confirm the likely diagnosis?",
  options:[
    "Coeliac serology",
    "Faecal calprotectin",
    "Chest CT",
    "Sweat chloride test",
    "Barium swallow"
  ],
  answer:3,
  explain:[
    "Cystic fibrosis (CF) is autosomal recessive, caused by CFTR gene mutations (commonly F508del). Defective chloride transport leads to thick secretions in the lungs, pancreas, gut and reproductive tract.",
    "Presentations: meconium ileus (neonates), recurrent chest infections, bronchiectasis, failure to thrive, steatorrhoea (pancreatic insufficiency), rectal prolapse, nasal polyps, and male infertility (congenital bilateral absence of the vas deferens).",
    "UK newborn blood spot screening measures immunoreactive trypsinogen (IRT), followed by DNA analysis. The diagnosis is confirmed by a sweat test: sweat chloride of 60 mmol/L or more.",
    "Management (MDT): airway clearance physiotherapy, mucolytics (dornase alfa, hypertonic saline), antibiotics (including Pseudomonas prophylaxis and eradication), pancreatic enzyme replacement (Creon), a high-calorie diet with fat-soluble vitamins (A, D, E, K), and CFTR modulators (e.g. elexacaftor/tezacaftor/ivacaftor).",
    "Complications: CF-related diabetes, liver disease, distal intestinal obstruction syndrome, and osteoporosis."
  ],
  why:[
    "Coeliac disease doesn't explain recurrent chest infections.",
    "Calprotectin assesses intestinal inflammation.",
    "CT may show bronchiectasis but doesn't confirm CF.",
    "",
    "A barium swallow isn't diagnostic."
  ],
  key:"Recurrent chest infections plus steatorrhoea and failure to thrive suggest CF. Confirm with a sweat chloride of 60 mmol/L or more (newborn screening uses IRT then DNA). Treat with enzymes, physio and CFTR modulators.",
  ref:"NICE NG78 Cystic fibrosis: diagnosis and management"
},
{
  topic:"Coeliac disease in a child",
  stem:"A 3-year-old girl has 6 months of loose stools, abdominal distension, irritability and falling across two weight centiles. She eats a normal diet including wheat. FBC shows iron deficiency anaemia.",
  lead:"What is the most appropriate first investigation?",
  options:[
    "Duodenal biopsy before any blood test",
    "Start a gluten-free diet and see if symptoms improve",
    "Stool culture only",
    "Sweat test",
    "Total IgA and IgA tissue transglutaminase (tTG) antibodies while she is eating gluten"
  ],
  answer:4,
  explain:[
    "Coeliac disease is an immune-mediated enteropathy triggered by gluten. Children may present with chronic diarrhoea, abdominal distension, faltering growth, irritability, anaemia, short stature or delayed puberty.",
    "NICE NG20: first test total IgA and IgA tTG antibodies. Use IgA EMA if tTG is weakly positive. Use IgG-based tests if IgA deficient. The person must be eating gluten (in more than one meal a day for at least 6 weeks) before testing.",
    "Children: ESPGHAN guidance allows a 'no-biopsy' diagnosis in symptomatic children with tTG-IgA 10 times or more the upper limit of normal plus a positive EMA on a separate sample. Otherwise refer for endoscopic biopsy.",
    "Treatment: a lifelong strict gluten-free diet with dietitian support. Monitor growth, symptoms and serology.",
    "Higher-risk groups: type 1 diabetes, autoimmune thyroid disease, Down syndrome, Turner syndrome, and first-degree relatives."
  ],
  why:[
    "Serology comes first, and biopsy may not be needed in children.",
    "Starting gluten-free before testing causes false negatives.",
    "Stool culture won't diagnose coeliac disease.",
    "A sweat test is for CF, and there are no respiratory symptoms.",
    ""
  ],
  key:"Suspected coeliac disease: total IgA plus tTG-IgA while eating gluten. Children with tTG 10 times the upper limit or more plus a positive EMA may avoid biopsy. Then a lifelong gluten-free diet.",
  ref:"NICE NG20 Coeliac disease; ESPGHAN 2020 diagnostic guidelines"
},
{
  topic:"DKA in a child: cerebral oedema",
  stem:"A 9-year-old girl with newly diagnosed type 1 diabetes is being treated for DKA. Four hours after starting IV fluids and insulin, she develops headache, becomes irritable, then confused. Her heart rate falls to 58/min and BP rises.",
  lead:"What is the most appropriate immediate management?",
  options:[
    "Give a further 20 mL/kg 0.9% saline bolus",
    "Increase the insulin infusion rate",
    "Give IV mannitol (or hypertonic 3% saline), reduce IV fluid rate, and get senior and PICU help",
    "Give IV sodium bicarbonate",
    "Stop insulin and give 50% glucose"
  ],
  answer:2,
  explain:[
    "Cerebral oedema is the leading cause of death in paediatric DKA. It usually occurs 4-12 hours after starting treatment. Features: headache, irritability, confusion, reduced conscious level, bradycardia with hypertension (Cushing's response), abnormal posturing, and pupillary changes.",
    "BSPED 2021: treat immediately on clinical suspicion. Give IV mannitol (0.5-1 g/kg) or hypertonic (2.7% or 3%) saline. Reduce the fluid rate. Get senior help and PICU. Elevate the head of the bed. Do a CT only once the child is stable.",
    "Prevention (BSPED 2021): give IV fluid boluses only if needed for shock (10 mL/kg, reassess). Replace the deficit over 48 hours. Start insulin (0.05-0.1 units/kg/hour) 1-2 hours after starting fluids. Avoid bicarbonate. Monitor neurological status closely.",
    "Risk factors: young age, new diagnosis, severe acidosis, high urea, low PaCO2, and failure of the corrected sodium to rise during treatment.",
    "Hypokalaemia and hypoglycaemia are other complications to monitor."
  ],
  why:[
    "More fluid could worsen cerebral oedema.",
    "Increasing insulin doesn't treat cerebral oedema.",
    "",
    "Bicarbonate is associated with cerebral oedema.",
    "Hypoglycaemia isn't the problem, and stopping insulin worsens ketoacidosis."
  ],
  key:"Headache, confusion, bradycardia and hypertension during paediatric DKA treatment means cerebral oedema: IV mannitol or hypertonic saline, reduce fluids, and call PICU. Prevent it with cautious fluids and delayed insulin.",
  ref:"BSPED Integrated care pathway for DKA in children and young people (2021)"
},
{
  topic:"Respiratory distress syndrome in a preterm baby",
  stem:"A baby born at 29 weeks' gestation develops grunting, nasal flaring, intercostal recession and tachypnoea within minutes of birth, with rising oxygen requirements. His mother didn't receive antenatal steroids. Chest X-ray shows diffuse bilateral 'ground-glass' opacification with air bronchograms.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Transient tachypnoea of the newborn",
    "Meconium aspiration syndrome",
    "Congenital diaphragmatic hernia",
    "Respiratory distress syndrome (surfactant deficiency)",
    "Pneumothorax"
  ],
  answer:3,
  explain:[
    "Neonatal respiratory distress syndrome (RDS) is caused by surfactant deficiency in preterm babies (more common at lower gestation). Risk factors also include maternal diabetes, male sex, and caesarean birth without labour.",
    "Features: respiratory distress within 4 hours of birth (tachypnoea, grunting, recession, nasal flaring, cyanosis). Chest X-ray shows ground-glass appearance, air bronchograms and low lung volumes.",
    "Prevention: antenatal corticosteroids (24+0 to 33+6 weeks) promote surfactant production.",
    "Management: CPAP from birth for preterm babies with breathing difficulties. Endotracheal or less invasive surfactant administration (LISA) for those needing it. Ventilation if needed. Oxygen targets to avoid retinopathy of prematurity.",
    "Complications: pneumothorax, bronchopulmonary dysplasia, intraventricular haemorrhage, and retinopathy of prematurity."
  ],
  why:[
    "TTN affects term or near-term babies after caesarean, and is mild and self-limiting.",
    "Meconium aspiration occurs in term or post-term babies with meconium-stained liquor.",
    "CDH causes a scaphoid abdomen with bowel loops in the chest.",
    "",
    "A pneumothorax causes unilateral signs and hyperlucency."
  ],
  key:"Preterm baby with distress from birth and ground-glass lungs with air bronchograms means RDS (surfactant deficiency). Prevent with antenatal steroids. Treat with CPAP and surfactant.",
  ref:"European Consensus Guidelines on the management of RDS; NICE NG124 Specialist neonatal respiratory care"
},
{
  topic:"Transient tachypnoea of the newborn",
  stem:"A baby born at 38 weeks by elective caesarean section (no labour) develops tachypnoea (RR 75/min) with mild recession in the first hour. He needs only a small amount of oxygen. Chest X-ray shows fluid in the horizontal fissure and hyperinflation. Infection markers are reassuring.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Respiratory distress syndrome",
    "Congenital pneumonia",
    "Transient tachypnoea of the newborn",
    "Meconium aspiration",
    "Cyanotic congenital heart disease"
  ],
  answer:2,
  explain:[
    "Transient tachypnoea of the newborn (TTN) is caused by delayed clearance of lung fluid. It is common after elective caesarean section without labour (the catecholamine surge in labour helps absorb lung fluid), and in late preterm and term babies.",
    "Features: tachypnoea shortly after birth with mild respiratory distress and a modest oxygen requirement.",
    "Chest X-ray: fluid in the horizontal fissure, prominent perihilar vascular markings, hyperinflation and small effusions.",
    "Management is supportive (oxygen, sometimes CPAP, feeding support). It usually resolves within 24-72 hours.",
    "Exclude sepsis (risk factors and clinical assessment per NICE NG195) and other causes if not improving."
  ],
  why:[
    "RDS mainly affects preterm babies, with ground-glass lungs.",
    "Congenital pneumonia is less likely with reassuring markers and typical X-ray findings, although sepsis should be considered.",
    "",
    "There was no meconium.",
    "Mild distress with typical X-ray findings and a small oxygen need is less consistent with cyanotic heart disease."
  ],
  key:"Term baby after elective caesarean with early tachypnoea and fluid in the horizontal fissure means TTN. Supportive care, resolving in 24-72 hours. Exclude sepsis.",
  ref:"NICE CKS / neonatal guidance; NICE NG195 Neonatal infection"
},
{
  topic:"Early-onset neonatal infection: antibiotics",
  stem:"A baby born at 37 weeks is 6 hours old. His mother had prolonged rupture of membranes and an intrapartum fever of 38.6°C. The baby is now grunting, tachycardic and feeding poorly. Blood cultures have been taken.",
  lead:"According to NICE, what is the first-choice empirical antibiotic regimen?",
  options:[
    "IV benzylpenicillin with gentamicin",
    "Oral amoxicillin",
    "IV ceftriaxone alone",
    "IV vancomycin alone",
    "Oral erythromycin"
  ],
  answer:0,
  explain:[
    "Early-onset neonatal infection (within 72 hours of birth) is usually caused by group B streptococcus and E. coli.",
    "Risk factors (NICE NG195): invasive GBS infection in a previous baby, maternal GBS colonisation or bacteriuria, pre-labour or prolonged rupture of membranes, preterm birth after spontaneous labour, intrapartum fever above 38°C or chorioamnionitis, and suspected or confirmed infection in a co-twin.",
    "NICE NG195: use IV benzylpenicillin sodium (25 mg/kg every 12 hours, shortened to every 8 hours if very unwell) with gentamicin (5 mg/kg, with a second dose usually at 36 hours guided by levels) as first-choice empirical treatment.",
    "Take blood cultures before antibiotics and a CRP at presentation and 18-24 hours later. Consider stopping antibiotics at 36 hours if cultures are negative, CRP is reassuring and the baby is well. Do an LP if meningitis is suspected or a culture is positive.",
    "Late-onset infection (after 72 hours) in hospital is treated with a combination of narrow-spectrum antibiotics (e.g. flucloxacillin plus gentamicin), per local guidance."
  ],
  why:[
    "",
    "Oral antibiotics are inappropriate for a sick neonate.",
    "Ceftriaxone isn't first-choice in neonates and is avoided with calcium-containing infusions.",
    "Vancomycin isn't first-line for early-onset sepsis.",
    "Oral erythromycin is inappropriate."
  ],
  key:"Early-onset neonatal sepsis: IV benzylpenicillin plus gentamicin. Blood culture and CRP, then consider stopping at 36 hours if culture-negative and well.",
  ref:"NICE NG195 Neonatal infection: antibiotics for prevention and treatment (2021)"
},
{
  topic:"Necrotising enterocolitis",
  stem:"A baby born at 28 weeks, now 10 days old and on increasing enteral milk feeds, develops feed intolerance with bilious aspirates, abdominal distension and bloody stools. She is lethargic with temperature instability. Abdominal X-ray shows intramural gas (pneumatosis intestinalis).",
  lead:"What is the most likely diagnosis?",
  options:[
    "Hirschsprung's disease",
    "Necrotising enterocolitis",
    "Pyloric stenosis",
    "Cow's milk protein allergy",
    "Meconium ileus"
  ],
  answer:1,
  explain:[
    "Necrotising enterocolitis (NEC) is inflammation and necrosis of the bowel, mainly in preterm babies (especially below 32 weeks or very low birthweight), often after starting enteral feeds.",
    "Features: feed intolerance, bilious aspirates or vomiting, abdominal distension and tenderness, bloody stools, and systemic signs (lethargy, apnoea, temperature instability, shock).",
    "Abdominal X-ray: dilated loops, bowel wall oedema, pneumatosis intestinalis (intramural gas), portal venous gas, and pneumoperitoneum if perforated (Rigler's sign, football sign).",
    "Management: stop enteral feeds (nil by mouth), nasogastric decompression, parenteral nutrition, IV broad-spectrum antibiotics, and supportive care. Surgical referral for perforation or deterioration (laparotomy and resection).",
    "Prevention: breast milk (or donor milk), cautious feed advancement, and probiotics in some units. Long-term complications include strictures and short bowel syndrome."
  ],
  why:[
    "Hirschsprung's presents with delayed meconium and distension, usually in term babies.",
    "",
    "Pyloric stenosis presents at 2-8 weeks with non-bilious vomiting.",
    "CMPA doesn't cause pneumatosis and systemic collapse.",
    "Meconium ileus presents in the first days with obstruction (associated with CF)."
  ],
  key:"Preterm baby on feeds with bilious aspirates, distension, bloody stools and pneumatosis intestinalis means NEC. Nil by mouth, NG decompression, IV antibiotics and TPN, and surgery if perforated.",
  ref:"BAPM / neonatal network NEC guidance"
},
{
  topic:"Nocturnal enuresis",
  stem:"A 7-year-old boy wets the bed 5 nights a week and has never been dry at night. He is dry during the day, with no urgency, constipation, or other symptoms. Urinalysis is normal. The family is motivated and wants long-term treatment.",
  lead:"According to NICE, what is the most appropriate first-line treatment?",
  options:[
    "Oxybutynin",
    "Restrict all fluids after midday",
    "Imipramine",
    "Renal ultrasound",
    "An enuresis alarm, with positive reward systems for agreed behaviour"
  ],
  answer:4,
  explain:[
    "Primary nocturnal enuresis (never consistently dry at night) is common. About 1 in 7 children aged 5 have bedwetting, and the condition improves with age.",
    "NICE CG111: assess fluid intake, toileting patterns, daytime symptoms, constipation, UTI, diabetes, and psychosocial factors. Do urinalysis if indicated. Advise adequate fluid intake spread through the day, toileting before bed, and reward systems for agreed behaviours (not for dry nights).",
    "First-line: an enuresis alarm (for motivated families, used for at least 4 weeks, continuing until 2 weeks of uninterrupted dry nights). Desmopressin is first-line if an alarm is inappropriate or undesirable, or if rapid or short-term improvement is needed (e.g. sleepovers). Advise fluid restriction from 1 hour before bedtime until 8 hours after a desmopressin dose.",
    "Refer if there is daytime wetting, recurrent UTIs, or failure of the alarm and desmopressin.",
    "Secondary enuresis (wetting after 6 months dry) needs assessment for UTI, diabetes, constipation and emotional stress or safeguarding."
  ],
  why:[
    "Antimuscarinics are for overactive bladder with daytime symptoms, usually specialist-initiated.",
    "Excessive fluid restriction isn't recommended. Spread fluids through the day.",
    "Tricyclics are third-line, specialist only.",
    "Imaging isn't needed for uncomplicated enuresis.",
    ""
  ],
  key:"Primary nocturnal enuresis: enuresis alarm first (with rewards for behaviours, not dry nights). Desmopressin if an alarm is unsuitable or for short-term use. Secondary enuresis means looking for UTI, diabetes or stress.",
  ref:"NICE CG111 Bedwetting in under 19s"
},
{
  topic:"Bruising in a non-mobile infant",
  stem:"A 4-month-old baby who can't roll or crawl is brought to the GP with a cold. You notice a 2 cm bruise on his cheek and a smaller one on his upper arm. His mother says she doesn't know how they happened.",
  lead:"What is the most appropriate action?",
  options:[
    "Refer urgently to children's social care and for same-day paediatric child protection assessment",
    "Reassure, as babies bruise easily",
    "Check FBC and clotting and review in 2 weeks",
    "Document only and review at the next routine check",
    "Advise the mother to keep a bruise diary"
  ],
  answer:0,
  explain:[
    "NICE CG89 (Child maltreatment): suspect child maltreatment if there is bruising in any child who isn't independently mobile, or bruising in unusual places (face, ears, neck, buttocks, trunk, hands), in clusters or patterned, or with an absent or inconsistent explanation. 'Those who don't cruise rarely bruise.'",
    "Refer to children's social care (following local safeguarding procedures) and arrange urgent same-day paediatric assessment for a child protection medical.",
    "The paediatric assessment includes a full examination, investigations to exclude bleeding disorders (FBC, clotting), and a skeletal survey and CT head where appropriate in infants. Consider ophthalmology review for retinal haemorrhages.",
    "Document clearly (what was seen, what was said, body maps). Share information appropriately. Don't promise confidentiality to parents.",
    "Consider other children in the household."
  ],
  why:[
    "",
    "Bruising in a non-mobile infant isn't normal and must be investigated.",
    "Delay is inappropriate. Investigation for bleeding disorders happens alongside the child protection assessment.",
    "Inaction risks further harm.",
    "This delays safeguarding."
  ],
  key:"Any bruise in a non-mobile infant means suspected maltreatment: refer urgently to children's social care and for same-day paediatric child protection assessment.",
  ref:"NICE CG89 Child maltreatment: when to suspect maltreatment in under 18s; RCPCH Child Protection Companion"
},
{
  topic:"Faltering growth in infancy",
  stem:"A 7-month-old girl was born on the 50th centile for weight. Her weight has now fallen to just below the 9th centile, while her length remains on the 50th centile. She is otherwise well and feeding on demand.",
  lead:"According to NICE, how should this be interpreted?",
  options:[
    "Faltering growth, because her weight has fallen across 2 or more centile spaces (birthweight between the 9th and 91st centiles)",
    "Normal growth, as she is still above the 2nd centile",
    "Faltering growth only if she falls below the 0.4th centile",
    "Normal growth, because length is preserved",
    "Faltering growth only if she has lost more than 10% of birthweight"
  ],
  answer:0,
  explain:[
    "NICE NG75 (Faltering growth): concern is raised after the early days of life by a fall across 1 or more weight centile spaces if birthweight was below the 9th centile; 2 or more centile spaces if birthweight was between the 9th and 91st centiles; or 3 or more centile spaces if birthweight was above the 91st centile. Also current weight below the 2nd centile.",
    "Early days: a weight loss of 10% or more of birthweight, or not regaining birthweight by 3 weeks, is a concern.",
    "Assessment: a detailed feeding history (observe a feed), dietary intake, parent-child interaction, and signs of underlying illness (e.g. coeliac disease, CMPA, cardiac or renal disease, UTI). Consider safeguarding.",
    "Investigations only if indicated (e.g. urine for UTI, or coeliac screen if solids including gluten have been introduced). Involve dietitians or the health visitor. Consider referral if there are concerns about an underlying disorder or severe faltering.",
    "Length is usually affected later than weight in undernutrition. Measure length if there are concerns."
  ],
  why:[
    "",
    "NICE thresholds depend on centile spaces crossed, not just the absolute centile.",
    "This isn't the threshold.",
    "Length preservation doesn't exclude faltering weight gain.",
    "The 10% weight loss threshold applies to the early days of life."
  ],
  key:"Faltering growth: a fall across 1 or more centile spaces (birthweight below 9th), 2 or more (9th-91st), or 3 or more (above 91st), or weight below the 2nd centile. Do a feeding assessment first.",
  ref:"NICE NG75 Faltering growth: recognition and management"
},
{
  topic:"Acute epiglottitis",
  stem:"An unvaccinated 4-year-old boy develops a high fever over a few hours. He is sitting forward, drooling, with soft inspiratory stridor and a muffled voice, and he looks toxic. He refuses to swallow.",
  lead:"What is the most appropriate immediate management?",
  options:[
    "Examine the throat with a tongue depressor",
    "Keep him calm with a parent and don't examine the throat; call senior anaesthetic and ENT help urgently for a secured airway, followed by IV antibiotics",
    "Lie him flat and take bloods immediately",
    "Oral dexamethasone and discharge",
    "Lateral neck X-ray before any airway assessment"
  ],
  answer:1,
  explain:[
    "Acute epiglottitis is a life-threatening infection of the epiglottis, classically caused by Haemophilus influenzae type b (now rare because of Hib vaccination). It can also be caused by streptococci and staphylococci, and is seen in adults too.",
    "Features: rapid onset of high fever, toxic appearance, drooling, dysphagia, a muffled 'hot potato' voice, soft stridor, and a 'tripod' sitting position. Cough is usually absent, unlike croup.",
    "Don't examine the throat or cause distress (e.g. cannulation, lying flat), which may precipitate complete airway obstruction. Keep the child with the parent, and give oxygen if tolerated without distress.",
    "Call senior anaesthetist and ENT urgently to secure the airway (intubation in theatre, with a tracheostomy set available). Then give IV antibiotics (e.g. ceftriaxone) and take cultures.",
    "Give rifampicin prophylaxis to household contacts in Hib cases (per UKHSA), and notify."
  ],
  why:[
    "Throat examination can precipitate complete airway obstruction.",
    "",
    "Lying flat and distressing procedures risk obstruction.",
    "This isn't croup, and discharging him would be dangerous.",
    "Imaging delays airway management (the 'thumb sign' isn't needed for diagnosis)."
  ],
  key:"Epiglottitis (toxic, drooling, tripod, muffled voice, soft stridor): don't examine the throat. Keep calm, call anaesthetist and ENT to secure the airway, then IV ceftriaxone.",
  ref:"APLS; UKHSA Hib guidance"
},
{
  topic:"Childhood absence epilepsy",
  stem:"A 7-year-old girl's teacher reports that she has frequent brief episodes of staring and unresponsiveness, lasting about 10 seconds, many times a day. She doesn't fall and resumes activity immediately with no confusion. Hyperventilation in clinic provokes an episode. EEG shows 3 Hz generalised spike-and-wave discharges.",
  lead:"According to NICE, what is the first-line treatment?",
  options:[
    "Carbamazepine",
    "Phenytoin",
    "Gabapentin",
    "Ethosuximide",
    "No treatment needed"
  ],
  answer:3,
  explain:[
    "Childhood absence epilepsy: onset at about 4-10 years, frequent brief absences (seconds) with abrupt onset and offset, provoked by hyperventilation. EEG shows 3 Hz generalised spike-and-wave. Development is normal. Many remit by adolescence.",
    "NICE NG217 (2022): offer ethosuximide first-line for absence seizures. If not effective or tolerated, offer valproate (considering the MHRA pregnancy prevention requirements in girls). Lamotrigine or levetiracetam are further options.",
    "Avoid carbamazepine, oxcarbazepine, phenytoin, gabapentin, pregabalin, tiagabine and vigabatrin, which can worsen absence seizures.",
    "Absences affect learning and safety (e.g. swimming, crossing roads). Provide school support and safety advice.",
    "Juvenile absence epilepsy and juvenile myoclonic epilepsy start later and may need different treatment."
  ],
  why:[
    "Carbamazepine can exacerbate absence seizures.",
    "Phenytoin can worsen absences.",
    "Gabapentin can worsen generalised epilepsies.",
    "",
    "Frequent absences impair learning and safety and need treatment."
  ],
  key:"Childhood absence epilepsy (3 Hz spike-wave, provoked by hyperventilation): ethosuximide first-line, then valproate. Avoid carbamazepine, phenytoin and gabapentin.",
  ref:"NICE NG217 Epilepsies in children, young people and adults (2022)"
},
{
  topic:"Infantile spasms (West syndrome)",
  stem:"A 6-month-old boy has clusters of sudden flexion of the trunk and arms ('jack-knife' movements), especially on waking, for 2 weeks. His parents think he has lost some skills: he no longer smiles or reaches for toys as before. EEG shows hypsarrhythmia.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Benign sleep myoclonus",
    "Colic",
    "Febrile seizures",
    "Gastro-oesophageal reflux (Sandifer syndrome)",
    "Infantile spasms (West syndrome)"
  ],
  answer:4,
  explain:[
    "Infantile spasms (West syndrome) usually start at 3-8 months: clusters of brief flexor (or extensor) spasms ('salaam' or 'jack-knife'), often on waking, with developmental regression and hypsarrhythmia on EEG.",
    "Causes: tuberous sclerosis (examine for ash-leaf macules with a Wood's lamp), hypoxic-ischaemic encephalopathy, brain malformations, metabolic and genetic disorders, and congenital infection. About a third have no identifiable cause.",
    "It is a neurological emergency. Urgent referral to paediatric neurology (EEG within days). Treatment: prednisolone or ACTH (hormonal therapy), or vigabatrin (first-line in tuberous sclerosis). Vigabatrin can cause visual field defects.",
    "Prognosis is often poor (developmental impairment, later epilepsy such as Lennox-Gastaut), but early treatment improves outcomes.",
    "Spasms can be mistaken for colic or reflux, so take video recordings from parents seriously."
  ],
  why:[
    "Benign sleep myoclonus occurs only in sleep in neonates, with normal development.",
    "Colic doesn't cause clustered spasms and regression.",
    "Febrile seizures occur with fever, usually from 6 months to 5 years, without regression.",
    "Sandifer syndrome causes posturing with reflux, without hypsarrhythmia or regression.",
    ""
  ],
  key:"Clusters of flexor spasms on waking at 3-8 months with developmental regression and hypsarrhythmia mean infantile spasms (West syndrome). Urgent neurology referral, steroids or vigabatrin. Look for tuberous sclerosis.",
  ref:"NICE NG217 Epilepsies; BPNA infantile spasms guidance"
}
]);
