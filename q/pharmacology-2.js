addBatch("Pharmacology", [
{
  topic:"Paracetamol overdose: staggered ingestion",
  stem:"A 24-year-old man attends the emergency department after taking several paracetamol 500 mg tablets every few hours over the last 2 days for toothache, and then more on purpose last night after an argument. He thinks he has taken about 50 tablets in total. He weighs 70 kg. He feels nauseated. Blood tests have just been sent.",
  lead:"What is the most appropriate next step?",
  options:[
    "Wait for the paracetamol level and plot it on the treatment nomogram",
    "Give activated charcoal and repeat the paracetamol level in 4 hours",
    "Treat only if the paracetamol level is above 100 mg/L",
    "Discharge if the ALT is normal",
    "Start IV acetylcysteine now, without waiting for the blood results"
  ],
  answer:4,
  explain:[
    "A staggered overdose is one where the tablets were taken over more than 1 hour. The nomogram can't be used, because it assumes a single ingestion at a known time, so a paracetamol level can't tell you whether treatment is needed.",
    "UK guidance (MHRA, TOXBASE): give IV acetylcysteine straight away to anyone with a staggered overdose or an unknown time of ingestion who has taken a potentially toxic amount (75 mg/kg or more in 24 hours), regardless of the plasma level. Here he has taken about 25 g, roughly 350 mg/kg.",
    "Bloods: paracetamol level, ALT, INR, U&E, venous gas (pH, bicarbonate, lactate) and glucose. Repeat INR, ALT and creatinine near the end of the infusion.",
    "Acetylcysteine can be stopped at the end of the course if the patient is well, the INR is 1.3 or less, the ALT is normal (or not rising) and the paracetamol level is undetectable. Otherwise continue and discuss with a liver unit.",
    "Refer to a liver unit if there is acidosis, a rising INR, rising creatinine, hypoglycaemia or encephalopathy (King's College criteria). Every intentional overdose needs a psychosocial assessment before discharge."
  ],
  why:[
    "The nomogram isn't valid for staggered ingestion, so the level can't guide treatment.",
    "Charcoal only helps within 1 hour of a single large ingestion, and waiting delays treatment.",
    "There's no level below which a staggered overdose is safe; treatment is based on the amount taken.",
    "A normal ALT early on doesn't exclude a toxic overdose; liver injury can appear later.",
    ""
  ],
  key:"Staggered or unknown-time paracetamol overdose of 75 mg/kg or more in 24 hours: start IV acetylcysteine immediately, regardless of the level. The nomogram only works for a single timed ingestion.",
  ref:"TOXBASE paracetamol guidance; MHRA Drug Safety Update on IV acetylcysteine for paracetamol overdose"
},
{
  topic:"Acetylcysteine reaction during infusion",
  stem:"A 31-year-old woman is being treated with IV acetylcysteine for a paracetamol overdose. Thirty minutes into the first bag she develops flushing, an itchy urticarial rash and mild wheeze. BP is 118/76 mmHg, HR 98/min and SpO2 97% on air. Her paracetamol level was well above the treatment line.",
  lead:"What is the most appropriate management?",
  options:[
    "Stop acetylcysteine permanently and switch to oral methionine",
    "Give IM adrenaline 500 micrograms and stop acetylcysteine permanently",
    "Pause the infusion, give an antihistamine (and a salbutamol nebuliser for wheeze), then restart once symptoms settle",
    "Continue the infusion at the same rate and observe",
    "Stop the infusion and repeat the paracetamol level in 4 hours"
  ],
  answer:2,
  explain:[
    "Acetylcysteine commonly causes a non-allergic (anaphylactoid) reaction: flushing, itching, urticaria, nausea and sometimes wheeze or hypotension. It isn't IgE-mediated and is most likely during the first, highest-rate part of the infusion.",
    "Management: stop the infusion temporarily, give an antihistamine (e.g. IV chlorphenamine 10 mg in adults) and a bronchodilator if wheezy, then restart once symptoms have settled, usually at the point where it was stopped.",
    "A previous reaction isn't a contraindication to acetylcysteine, because the benefit in preventing liver failure is far greater than the risk. Simplified regimens (e.g. the 12-hour SNAP regimen) cause fewer reactions than the older 21-hour regimen.",
    "True anaphylaxis with hypotension or airway compromise is treated with IM adrenaline per the anaphylaxis algorithm, then the need for antidote is discussed with a senior or TOXBASE.",
    "Asthma and atopy increase the risk of reactions, but aren't reasons to withhold treatment."
  ],
  why:[
    "Reactions don't mean stopping for good, and methionine is rarely used and less reliable.",
    "She is stable with no hypotension or airway involvement, so this isn't anaphylaxis needing adrenaline.",
    "",
    "Continuing at full rate while symptomatic risks worsening the reaction.",
    "She still needs the antidote; stopping and re-checking the level would leave her untreated."
  ],
  key:"Acetylcysteine reactions are usually anaphylactoid: pause the infusion, give an antihistamine (and bronchodilator if needed), then restart. Don't abandon the antidote.",
  ref:"BNF acetylcysteine monograph; TOXBASE paracetamol guidance"
},
{
  topic:"Lithium: timing of serum levels",
  stem:"A 42-year-old man with bipolar disorder started lithium carbonate 400 mg at night 6 days ago. He feels well with no tremor or GI upset. The ward pharmacist asks when his first lithium level should be taken. He takes his dose at 10 pm.",
  lead:"When should the blood sample be taken?",
  options:[
    "About 12 hours after the last dose, so around 10 am the next morning",
    "Immediately before the next dose at 10 pm",
    "2 hours after the dose, at the peak",
    "Any time of day, as long as he is well hydrated",
    "Only if he develops symptoms of toxicity"
  ],
  answer:0,
  explain:[
    "Lithium has a narrow therapeutic range. Serum levels are standardised by taking the sample 12 hours after the last dose, which for a once-nightly dose means the next morning.",
    "Target range: usually 0.4-1.0 mmol/L (NICE CG185), often 0.6-0.8 mmol/L for most people. Levels above about 1.5 mmol/L cause toxicity.",
    "Monitoring: check the level 1 week after starting and 1 week after every dose change, and weekly until stable, then every 3 months for the first year, then every 6 months (more often in older people, those on interacting drugs, or with poor adherence or renal impairment).",
    "Baseline and ongoing: renal function (eGFR), thyroid function, calcium, weight and ECG if there is cardiac risk. U&E and TFTs every 6 months. Long-term effects include hypothyroidism, hyperparathyroidism, nephrogenic diabetes insipidus and CKD.",
    "Patients should carry a lithium record book and know the features of toxicity: coarse tremor, vomiting, diarrhoea, ataxia, slurred speech and confusion."
  ],
  why:[
    "",
    "A 24-hour trough would read lower than the reference range, which is based on 12-hour samples.",
    "Peak levels are misleadingly high and aren't used for monitoring.",
    "Timing matters; a random sample can't be compared with the reference range.",
    "Routine monitoring is mandatory because toxicity can develop with little warning."
  ],
  key:"Take lithium levels 12 hours after the last dose, 1 week after starting or any dose change, then weekly until stable. Usual target is 0.4-1.0 mmol/L.",
  ref:"NICE CG185 Bipolar disorder; BNF lithium monograph"
},
{
  topic:"SSRI with an NSAID: GI bleeding risk",
  stem:"A 71-year-old woman takes sertraline 100 mg daily for depression. She has a flare of knee osteoarthritis that hasn't settled with paracetamol and topical NSAIDs, and her GP plans a short course of oral naproxen. She has no history of peptic ulcer. Her eGFR is 72.",
  lead:"What is the most appropriate additional prescription?",
  options:[
    "Low-dose aspirin for cardiovascular protection",
    "A proton pump inhibitor such as omeprazole",
    "Codeine to allow a lower naproxen dose",
    "Ranitidine",
    "Nothing extra is needed for a short course"
  ],
  answer:1,
  explain:[
    "SSRIs deplete platelet serotonin, which impairs platelet aggregation and increases the risk of GI bleeding. The risk rises sharply when combined with NSAIDs, aspirin or anticoagulants, and with older age.",
    "NICE advises considering an alternative to an SSRI in people taking NSAIDs, and if they're used together, offering a gastroprotective drug (a PPI).",
    "For osteoarthritis, NICE NG226: if an oral NSAID is needed, use the lowest effective dose for the shortest time, and co-prescribe a PPI. Check renal function, BP and cardiovascular risk.",
    "Other bleeding risks with SSRIs: anticoagulants, antiplatelets and other serotonergic drugs. Explain warning signs (melaena, haematemesis, dizziness).",
    "SSRIs in older people also cause hyponatraemia (SIADH) and falls, so check sodium if she becomes confused or drowsy."
  ],
  why:[
    "Adding aspirin would increase the bleeding risk further.",
    "",
    "Codeine causes constipation, falls and confusion in older people and doesn't protect the stomach.",
    "Ranitidine has been withdrawn in the UK, and H2 blockers protect less well than PPIs.",
    "Even short courses carry a bleeding risk with this combination in older people."
  ],
  key:"SSRI plus NSAID greatly increases GI bleeding risk, especially in older people. Avoid the combination if possible; if not, co-prescribe a PPI.",
  ref:"NICE NG222 Depression in adults; NICE NG226 Osteoarthritis; BNF interactions (SSRIs)"
},
{
  topic:"Phenytoin: non-linear kinetics",
  stem:"A 39-year-old man with epilepsy has taken phenytoin 300 mg daily for years with a level in range. After two breakthrough seizures his dose was increased to 350 mg daily. Three weeks later he has double vision, unsteady gait and slurred speech. There is horizontal nystagmus on lateral gaze. His albumin is normal and he takes no other drugs.",
  lead:"What best explains why a small dose increase caused toxicity?",
  options:[
    "Enzyme induction by phenytoin of its own metabolism",
    "Reduced renal excretion of phenytoin",
    "Displacement of phenytoin from plasma proteins",
    "Saturation of hepatic metabolism, giving zero-order kinetics",
    "Phenytoin has a very short half-life at higher doses"
  ],
  answer:3,
  explain:[
    "Phenytoin is metabolised by liver enzymes (CYP2C9 and CYP2C19) that become saturated within the therapeutic range. Above that point, a fixed amount is cleared per unit time (zero-order kinetics), so a small dose increase can cause a disproportionately large rise in the level.",
    "Features of toxicity: nystagmus, diplopia, ataxia, dysarthria, drowsiness and confusion. Paradoxically, very high levels can increase seizure frequency.",
    "Management: withhold phenytoin and check a level (usual reference range 10-20 mg/L). Restart at a lower dose once symptoms settle, and increase in small steps (e.g. 25-50 mg) with levels measured after about 1-2 weeks.",
    "In hypoalbuminaemia, pregnancy or renal failure the free fraction rises, so a total level can look normal while the patient is toxic. Interpret levels with the albumin.",
    "Long-term adverse effects: gingival hypertrophy, hirsutism, coarse facies, osteomalacia, megaloblastic anaemia, peripheral neuropathy and cerebellar atrophy. It is teratogenic (fetal hydantoin syndrome) and a potent enzyme inducer."
  ],
  why:[
    "Phenytoin is an enzyme inducer, but induction would lower its level, not raise it.",
    "Phenytoin is cleared mainly by the liver, not the kidneys.",
    "His albumin is normal and he takes no displacing drugs.",
    "",
    "Its half-life gets longer, not shorter, as metabolism saturates."
  ],
  key:"Phenytoin shows saturable (zero-order) kinetics in the therapeutic range, so small dose increases can cause toxicity: nystagmus, ataxia and dysarthria.",
  ref:"BNF phenytoin monograph"
},
{
  topic:"Ethylene glycol poisoning",
  stem:"A 46-year-old man is brought in after drinking a liquid from a container in his garage. He seems drunk but his breath doesn't smell of alcohol. Venous pH is 7.12, bicarbonate 9 mmol/L, with an anion gap of 28 mmol/L and a raised osmolar gap. Urine microscopy shows calcium oxalate crystals. Blood ethanol is undetectable.",
  lead:"What is the most appropriate specific treatment?",
  options:[
    "IV acetylcysteine",
    "IV naloxone",
    "IV fomepizole",
    "IV desferrioxamine",
    "IV flumazenil"
  ],
  answer:2,
  explain:[
    "Ethylene glycol (antifreeze, screenwash, some de-icers) is relatively harmless itself, but alcohol dehydrogenase converts it to glycolic acid and oxalic acid. These cause a high anion gap metabolic acidosis, calcium oxalate crystals in the urine and acute kidney injury, with low calcium.",
    "Early on the patient looks intoxicated with a raised osmolar gap. As it is metabolised, the osmolar gap falls and the anion gap rises.",
    "Antidote: fomepizole (first line in the UK) or, if unavailable, ethanol. Both block alcohol dehydrogenase and stop formation of the toxic metabolites. Start on clinical suspicion rather than waiting for a confirmed level.",
    "Haemodialysis removes both the parent compound and the acids. Indications include severe acidosis, renal failure, or a very high level. Correct acidosis with sodium bicarbonate, and give calcium only for symptomatic hypocalcaemia.",
    "Methanol poisoning is treated the same way (fomepizole and dialysis), but its metabolite formic acid causes visual loss rather than oxalate crystals. Discuss all cases with TOXBASE or the NPIS."
  ],
  why:[
    "Acetylcysteine is the antidote for paracetamol poisoning.",
    "Naloxone reverses opioids and wouldn't correct a toxic alcohol acidosis.",
    "",
    "Desferrioxamine is a chelator for iron poisoning.",
    "Flumazenil reverses benzodiazepines and isn't indicated here."
  ],
  key:"High anion gap acidosis, raised osmolar gap and oxalate crystals: ethylene glycol. Block alcohol dehydrogenase with fomepizole (or ethanol), and dialyse if severe.",
  ref:"TOXBASE ethylene glycol guidance; RCEM/NPIS guideline on antidote availability"
},
{
  topic:"Iron overdose in a child",
  stem:"A 3-year-old boy is brought in 5 hours after eating an unknown number of his pregnant mother's ferrous sulfate tablets. He has vomited several times with some blood, had diarrhoea, and is now drowsy and pale. HR is 160/min and capillary refill is 4 seconds. Venous pH is 7.19 with a raised lactate. An abdominal X-ray shows several radio-opaque tablets.",
  lead:"After resuscitation with IV fluids, what is the most appropriate specific treatment?",
  options:[
    "IV desferrioxamine",
    "Activated charcoal by nasogastric tube",
    "Oral penicillamine",
    "Gastric lavage with sodium bicarbonate",
    "IV acetylcysteine"
  ],
  answer:0,
  explain:[
    "Iron poisoning is a classic cause of serious poisoning in young children, often from a parent's iron tablets. Toxicity depends on the amount of elemental iron taken per kg (ferrous sulfate 200 mg contains 65 mg elemental iron).",
    "Stages: GI irritation (vomiting, diarrhoea, haematemesis) within hours, an apparent latent phase, then shock, metabolic acidosis and hepatic necrosis, and later gastric outlet strictures. Drowsiness, shock and acidosis show systemic toxicity.",
    "Investigations: serum iron at about 4 hours after ingestion (it peaks at 4-6 hours), U&E, LFTs, glucose, venous gas, and an abdominal X-ray, which may show tablets.",
    "Treatment: resuscitation, then IV desferrioxamine for systemic toxicity (shock, acidosis, reduced consciousness) or a high serum iron, without waiting for the level if the child is clearly unwell. It chelates free iron and can turn urine red-brown ('vin rosé'). Whole bowel irrigation may be considered if many tablets are seen on X-ray.",
    "Discuss with TOXBASE or the NPIS. Prolonged desferrioxamine can cause hypotension (if given too fast) and lung injury."
  ],
  why:[
    "",
    "Charcoal doesn't bind iron or other metals.",
    "Penicillamine is a chelator for copper (Wilson's disease) and some heavy metals, not iron.",
    "Lavage isn't recommended, and adds risk without benefit.",
    "Acetylcysteine treats paracetamol poisoning."
  ],
  key:"Iron overdose with shock, acidosis or drowsiness: resuscitate and give IV desferrioxamine. Charcoal doesn't bind iron.",
  ref:"TOXBASE iron guidance; BNF desferrioxamine monograph"
},
{
  topic:"Clozapine levels after stopping smoking",
  stem:"A 34-year-old man with treatment-resistant schizophrenia has been stable on clozapine 450 mg daily for 2 years. He smoked 25 cigarettes a day until he was admitted to a smoke-free medical ward 6 days ago with cellulitis. He is now very drowsy, hypersalivating and has had a brief generalised seizure. His neutrophil count is normal.",
  lead:"What is the most likely explanation?",
  options:[
    "Clozapine-induced agranulocytosis",
    "Neuroleptic malignant syndrome",
    "Nicotine withdrawal",
    "Interaction with the flucloxacillin for his cellulitis",
    "Raised clozapine levels after stopping smoking"
  ],
  answer:4,
  explain:[
    "Polycyclic aromatic hydrocarbons in tobacco smoke induce the liver enzyme CYP1A2, which metabolises clozapine (and olanzapine). When someone stops smoking, the induction wears off over days, and clozapine levels can rise substantially.",
    "Nicotine replacement therapy doesn't induce CYP1A2, because the enzyme induction comes from the smoke, not the nicotine. Vaping works the same way.",
    "Features of high clozapine levels: sedation, hypersalivation, hypotension, confusion, myoclonus and seizures (dose-related). Check a clozapine level, reduce the dose under specialist (psychiatry and pharmacy) advice, and monitor levels over the following weeks.",
    "The reverse also matters: a patient who restarts smoking after discharge will have falling levels and may relapse, so plan monitoring and dose review.",
    "Other serious clozapine adverse effects: agranulocytosis (mandatory FBC monitoring), myocarditis and cardiomyopathy, severe constipation and ileus, and metabolic syndrome."
  ],
  why:[
    "His neutrophil count is normal.",
    "There's no fever, rigidity or autonomic instability described.",
    "Nicotine withdrawal causes irritability and craving, not sedation, hypersalivation and seizures.",
    "Flucloxacillin doesn't significantly interact with clozapine.",
    ""
  ],
  key:"Tobacco smoke induces CYP1A2. Stopping smoking (e.g. on admission) can raise clozapine levels sharply within days, causing sedation and seizures; check levels and adjust the dose.",
  ref:"BNF clozapine monograph and interactions; MHRA Drug Safety Update on clozapine monitoring"
},
{
  topic:"Calcium channel blocker overdose",
  stem:"A 58-year-old woman took 30 tablets of modified-release verapamil 240 mg 3 hours ago. She is drowsy, with HR 42/min (junctional rhythm) and BP 72/40 mmHg despite 2 litres of IV crystalloid and repeated boluses of IV calcium chloride. Atropine had little effect. Glucose is 16.8 mmol/L.",
  lead:"What is the most appropriate next treatment?",
  options:[
    "IV glucagon as the only remaining option",
    "IV flumazenil",
    "IV sodium bicarbonate",
    "High-dose insulin euglycaemic therapy",
    "Activated charcoal and observation"
  ],
  answer:3,
  explain:[
    "Verapamil and diltiazem cause bradycardia, AV block, vasodilation and reduced cardiac contractility, giving profound hypotension. Dihydropyridines (e.g. amlodipine) mainly cause vasodilation with a reflex tachycardia. Hyperglycaemia is common because calcium channel blockade reduces insulin release.",
    "Initial treatment: airway, fluids, IV calcium (chloride or gluconate) and atropine for bradycardia. Consider activated charcoal if within 1 hour, or whole bowel irrigation for large modified-release ingestions, once the airway is protected.",
    "For persistent shock, high-dose insulin euglycaemic therapy (HIET) is a key treatment: an insulin bolus then infusion at much higher rates than in DKA, with glucose infusion and frequent monitoring of glucose and potassium. It improves myocardial energy use and contractility.",
    "Other options: vasopressors and inotropes, cardiac pacing, lipid emulsion in refractory cases, and ECMO in specialist centres.",
    "Modified-release overdoses can cause delayed, prolonged toxicity, so monitor on a high-dependency unit for at least 24 hours. Discuss with TOXBASE or the NPIS."
  ],
  why:[
    "Glucagon is more associated with beta-blocker overdose and has limited evidence here; it isn't the only remaining option.",
    "Flumazenil reverses benzodiazepines.",
    "Sodium bicarbonate treats sodium channel blockade (e.g. TCA overdose with a broad QRS).",
    "",
    "She has life-threatening shock and is beyond the 1-hour window for charcoal alone."
  ],
  key:"Verapamil or diltiazem overdose with shock despite fluids and IV calcium: start high-dose insulin euglycaemic therapy, with vasopressors as needed.",
  ref:"TOXBASE calcium channel blocker guidance"
},
{
  topic:"Warfarin: antibiotic raising the INR",
  stem:"A 66-year-old woman on long-term warfarin for a previous PE has had a stable INR of 2.5 for a year. Ten days ago she was started on an antibiotic. Her INR today is 6.1, and she has noticed some bruising on her arms. She hasn't changed her diet or her warfarin dose.",
  lead:"Which antibiotic is most likely to have caused this?",
  options:[
    "Rifampicin",
    "Metronidazole",
    "Nitrofurantoin",
    "Phenoxymethylpenicillin",
    "Fosfomycin"
  ],
  answer:1,
  explain:[
    "Warfarin is a racemic mixture. The more potent S-enantiomer is metabolised by CYP2C9. Metronidazole strongly inhibits warfarin metabolism and markedly raises the INR; the BNF advises avoiding the combination or reducing the warfarin dose with close INR monitoring.",
    "Other drugs that raise the INR: macrolides (clarithromycin, erythromycin), fluconazole and miconazole (including oral gel), ciprofloxacin, co-trimoxazole, amiodarone, and alcohol binges. Many broad-spectrum antibiotics also raise the INR modestly by reducing vitamin K-producing gut flora and through the effect of infection itself.",
    "Drugs that lower the INR (enzyme inducers): rifampicin, carbamazepine, phenytoin, St John's wort and chronic heavy alcohol use.",
    "Practical advice: check the INR within 3-5 days of starting or stopping an interacting drug. With INR 5-8 and minor bleeding, stop warfarin and give IV vitamin K 1-3 mg, then restart when the INR is below 5.",
    "Ask about over-the-counter and herbal remedies at every INR check."
  ],
  why:[
    "Rifampicin is an enzyme inducer and lowers the INR.",
    "",
    "Nitrofurantoin isn't known for a significant warfarin interaction.",
    "Penicillin V has little effect on warfarin.",
    "Fosfomycin isn't known to raise the INR significantly."
  ],
  key:"Metronidazole, macrolides, fluconazole and ciprofloxacin raise the INR on warfarin; rifampicin and other inducers lower it. Check the INR within a few days of starting an interacting drug.",
  ref:"BNF warfarin interactions; NICE CKS Anticoagulation - oral"
},
{
  topic:"St John's wort: enzyme induction",
  stem:"A 52-year-old man takes warfarin for AF and has had stable INRs. Over 3 weeks his INR has fallen from 2.6 to 1.4 despite good adherence and no change in diet. He mentions he has been feeling low and bought a herbal remedy from a health food shop a month ago.",
  lead:"What is the most likely herbal remedy?",
  options:[
    "St John's wort",
    "Cranberry juice",
    "Ginkgo biloba",
    "Glucosamine",
    "Evening primrose oil"
  ],
  answer:0,
  explain:[
    "St John's wort (Hypericum perforatum) is taken for low mood. It induces CYP3A4, CYP2C9 and P-glycoprotein, reducing levels of many drugs.",
    "Important interactions: warfarin (lower INR), hormonal contraception (failure), ciclosporin and tacrolimus (transplant rejection), digoxin, some antiretrovirals and antiepileptics. It also adds to serotonergic effects with SSRIs and triptans.",
    "Enzyme induction develops over days to weeks and also takes weeks to wear off after stopping. When St John's wort is stopped, levels of the affected drugs can rise, so the INR needs close monitoring and warfarin may need reducing.",
    "NICE advises against recommending St John's wort for depression because of uncertain dosing, varying preparations and serious interactions.",
    "Always ask about herbal and over-the-counter products, as patients often don't think of them as medicines."
  ],
  why:[
    "",
    "Cranberry juice has been linked to raised, not lowered, INRs, though evidence is weak.",
    "Ginkgo has antiplatelet effects and may increase bleeding rather than lower the INR.",
    "Glucosamine has been reported to raise the INR.",
    "Evening primrose oil isn't known to induce warfarin metabolism."
  ],
  key:"St John's wort is an enzyme inducer: it lowers the INR on warfarin and causes contraceptive failure and transplant rejection. Ask about herbal remedies.",
  ref:"BNF St John's wort interactions; NICE NG222 Depression in adults"
},
{
  topic:"Clopidogrel and omeprazole interaction",
  stem:"A 61-year-old man was discharged on aspirin and clopidogrel after a drug-eluting stent for an NSTEMI. He also has a history of a bleeding duodenal ulcer, so the team wants to continue gastroprotection. His drug chart shows omeprazole 20 mg daily.",
  lead:"What is the most appropriate change?",
  options:[
    "Stop the PPI completely",
    "Take omeprazole 12 hours apart from clopidogrel",
    "Switch clopidogrel to warfarin",
    "Switch omeprazole to lansoprazole",
    "Double the dose of clopidogrel"
  ],
  answer:3,
  explain:[
    "Clopidogrel is a prodrug activated by CYP2C19. Omeprazole and esomeprazole inhibit CYP2C19 and reduce clopidogrel's antiplatelet effect. The MHRA advises avoiding these two PPIs with clopidogrel unless essential.",
    "If a PPI is needed, choose one that isn't covered by the warning, such as lansoprazole or pantoprazole. Gastroprotection is important here: dual antiplatelet therapy and a past ulcer greatly increase his bleeding risk.",
    "Separating the doses in time doesn't prevent the interaction, because the enzyme inhibition lasts all day.",
    "Dual antiplatelet therapy after ACS is usually continued for 12 months (aspirin plus ticagrelor or prasugrel is often preferred; clopidogrel is used when bleeding risk is high). Ticagrelor isn't a prodrug, so this interaction doesn't apply to it.",
    "Poor CYP2C19 metabolisers also get less benefit from clopidogrel; genetic testing is used in some settings (e.g. clopidogrel after ischaemic stroke)."
  ],
  why:[
    "Stopping gastroprotection is unsafe with dual antiplatelets and a past bleeding ulcer.",
    "Separating doses doesn't avoid the interaction.",
    "Warfarin doesn't prevent stent thrombosis and would increase bleeding.",
    "",
    "Doubling the dose isn't a recommended way to overcome the interaction and increases bleeding risk."
  ],
  key:"Omeprazole and esomeprazole reduce clopidogrel activation (CYP2C19). If a PPI is needed with clopidogrel, use another one such as lansoprazole or pantoprazole.",
  ref:"MHRA Drug Safety Update: clopidogrel and proton pump inhibitors; BNF clopidogrel interactions"
},
{
  topic:"Warfarin in pregnancy: embryopathy",
  stem:"A 29-year-old woman with a mechanical mitral valve takes warfarin. She has just found out she is 5 weeks pregnant. She asks what the risks to the baby would be if she continued warfarin through early pregnancy.",
  lead:"Which fetal abnormality is most associated with first-trimester warfarin exposure?",
  options:[
    "Neural tube defects",
    "Nasal hypoplasia and stippled epiphyses",
    "Ebstein's anomaly",
    "Renal tubular dysgenesis and oligohydramnios",
    "Grey baby syndrome"
  ],
  answer:1,
  explain:[
    "Warfarin crosses the placenta. Exposure in roughly weeks 6-12 can cause warfarin embryopathy: nasal hypoplasia, stippled epiphyses (chondrodysplasia punctata) and limb shortening. Later exposure risks fetal intracranial haemorrhage and CNS abnormalities.",
    "The risk of embryopathy appears dose-related (lower with daily doses of 5 mg or less). Women on warfarin should get pre-pregnancy counselling and have a pregnancy test as soon as a period is late.",
    "Mechanical valves are a special case: warfarin protects against valve thrombosis better than LMWH. Management needs urgent referral to a specialist cardiac obstetric team, who may switch to LMWH (with anti-Xa monitoring) for weeks 6-12, or continue warfarin.",
    "For other indications (e.g. VTE), switch to LMWH as soon as pregnancy is confirmed. DOACs aren't recommended in pregnancy.",
    "Warfarin is safe in breastfeeding."
  ],
  why:[
    "Neural tube defects are linked to valproate, carbamazepine and folate deficiency.",
    "",
    "Ebstein's anomaly is classically linked to lithium.",
    "Renal tubular dysgenesis and oligohydramnios are linked to ACE inhibitors and ARBs in the second and third trimesters.",
    "Grey baby syndrome is caused by chloramphenicol in neonates."
  ],
  key:"First-trimester warfarin (weeks 6-12) causes nasal hypoplasia and stippled epiphyses. Switch to LMWH for most indications; mechanical valves need urgent specialist cardiac obstetric care.",
  ref:"BNF warfarin (pregnancy); RCOG Green-top Guideline 37a; UKTIS"
},
{
  topic:"Codeine in breastfeeding",
  stem:"A 27-year-old woman is 2 days after a forceps delivery with a second-degree tear repaired. She is exclusively breastfeeding. Regular paracetamol isn't controlling her perineal pain. She has no history of asthma, peptic ulcer or kidney disease.",
  lead:"What is the most appropriate addition to her analgesia?",
  options:[
    "Co-codamol 30/500",
    "Codeine phosphate 30 mg four times a day",
    "Aspirin 600 mg four times a day",
    "Dihydrocodeine 30 mg four times a day",
    "Ibuprofen 400 mg three times a day"
  ],
  answer:4,
  explain:[
    "Codeine is a prodrug converted to morphine by CYP2D6. Ultra-rapid metabolisers convert much more, so breast milk can contain enough morphine to cause drowsiness, poor feeding, respiratory depression and death in the baby.",
    "The MHRA contraindicates codeine in breastfeeding mothers and in children under 12, and in under-18s having tonsillectomy or adenoidectomy for sleep apnoea.",
    "Ibuprofen passes into breast milk only in tiny amounts and is the preferred NSAID while breastfeeding, alongside paracetamol. Avoid NSAIDs if there are contraindications such as asthma worsened by NSAIDs, peptic ulcer or renal impairment.",
    "If a stronger opioid is needed, use the lowest dose for the shortest time, and advise watching the baby for drowsiness, poor feeding or breathing problems.",
    "Useful resources on drugs in breastfeeding: the BNF, the UK Drugs in Lactation Advisory Service (UKDILAS) and the LactMed database."
  ],
  why:[
    "Co-codamol contains codeine, which is contraindicated while breastfeeding.",
    "Codeine is contraindicated in breastfeeding (CYP2D6 ultra-rapid metabolism).",
    "Aspirin at analgesic doses is avoided in breastfeeding (risk of Reye's syndrome and bleeding in the baby).",
    "Dihydrocodeine has similar concerns about opioid passing into breast milk and isn't first choice.",
    ""
  ],
  key:"Codeine is contraindicated in breastfeeding (ultra-rapid CYP2D6 metabolisers pass morphine to the baby). Use paracetamol and ibuprofen.",
  ref:"MHRA Drug Safety Update: codeine for analgesia; BNF codeine monograph; UKDILAS"
},
{
  topic:"Renal dosing: creatinine clearance versus eGFR",
  stem:"An 84-year-old woman weighing 46 kg has newly diagnosed AF and is being started on a DOAC. Her serum creatinine is 98 micromol/L, and the laboratory reports an eGFR of 49 mL/min/1.73 m². The junior doctor plans to dose the DOAC from the eGFR.",
  lead:"What is the most appropriate way to assess her renal function for dosing?",
  options:[
    "Use the reported eGFR, as it is adjusted for body surface area",
    "Use serum creatinine alone",
    "Calculate creatinine clearance with the Cockcroft-Gault equation using actual body weight",
    "Use the urine albumin to creatinine ratio",
    "Request a nuclear medicine GFR study before any dosing"
  ],
  answer:2,
  explain:[
    "Most drug licences and dose adjustments, including DOACs, were based on creatinine clearance (CrCl) calculated with the Cockcroft-Gault equation, not on eGFR.",
    "CrCl = [(140 - age) x weight (kg) x constant] / serum creatinine (micromol/L), with constant 1.23 for men and 1.04 for women. For her: (56 x 46 x 1.04) / 98 = about 27 mL/min, far lower than the reported eGFR.",
    "The MHRA advises using CrCl for DOACs, in people aged 75 and over, at extremes of body weight (BMI under 18 or over 40 kg/m²), and for renally excreted drugs with a narrow therapeutic index (e.g. aminoglycosides, digoxin, lithium).",
    "Here the CrCl of about 27 mL/min would change the DOAC choice or dose (e.g. edoxaban and rivaroxaban have reduced doses at CrCl 15-50, apixaban has its own dose-reduction criteria), so dosing from eGFR would risk bleeding.",
    "eGFR is reported normalised to 1.73 m² body surface area, so it overestimates renal function in small, older people with low muscle mass."
  ],
  why:[
    "eGFR overestimates renal function in small, older people and isn't what DOAC dosing is based on.",
    "Creatinine alone ignores age, sex and weight.",
    "",
    "ACR measures proteinuria, not filtration for drug dosing.",
    "Measured GFR isn't needed routinely and would delay treatment."
  ],
  key:"For DOACs, older or very light or heavy patients, and narrow therapeutic index drugs, dose using Cockcroft-Gault creatinine clearance, not eGFR.",
  ref:"MHRA Drug Safety Update: prescribing medicines in renal impairment, using the appropriate estimate of renal function; BNF Prescribing in renal impairment"
},
{
  topic:"Rifampicin and methadone interaction",
  stem:"A 38-year-old man on a stable dose of methadone 70 mg daily for opioid dependence was diagnosed with pulmonary TB and started on rifampicin, isoniazid, pyrazinamide and ethambutol 10 days ago. He now has yawning, rhinorrhoea, sweating, abdominal cramps, diarrhoea and dilated pupils. He says he hasn't used heroin.",
  lead:"What is the most likely explanation?",
  options:[
    "Isoniazid-induced peripheral neuropathy",
    "Rifampicin-induced hepatitis",
    "Serotonin syndrome",
    "Opioid withdrawal due to rifampicin inducing methadone metabolism",
    "Pyrazinamide-induced gout"
  ],
  answer:3,
  explain:[
    "Rifampicin is one of the most potent enzyme inducers (CYP3A4 and others). It speeds up methadone metabolism, reducing levels and causing opioid withdrawal, typically starting within 1-2 weeks.",
    "Opioid withdrawal: yawning, rhinorrhoea, lacrimation, sweating, piloerection, dilated pupils, abdominal cramps, diarrhoea, anxiety and craving. It is unpleasant but rarely life-threatening.",
    "Management: liaise with the drug service and TB team. The methadone dose often needs a significant increase, titrated against symptoms. When rifampicin stops, the induction wears off over a few weeks and methadone must be reduced again to avoid toxicity.",
    "Rifampicin also lowers levels of hormonal contraceptives, warfarin, corticosteroids, DOACs, ciclosporin, tacrolimus and many antiretrovirals. It turns urine, tears and sweat orange-red and can stain contact lenses.",
    "Rifabutin is a weaker inducer and is sometimes used instead when interactions are a problem (e.g. with some HIV drugs)."
  ],
  why:[
    "Isoniazid neuropathy causes numbness and paraesthesia, not withdrawal symptoms.",
    "Hepatitis causes jaundice, malaise and raised transaminases, not this picture.",
    "Serotonin syndrome causes clonus, hyperreflexia and fever; rifampicin isn't serotonergic.",
    "",
    "Gout causes an acutely painful swollen joint."
  ],
  key:"Rifampicin is a potent enzyme inducer: it lowers methadone levels (withdrawal), and also contraceptives, warfarin, steroids and immunosuppressants. Adjust doses again when it stops.",
  ref:"BNF rifampicin and methadone interactions; NICE NG33 Tuberculosis"
},
{
  topic:"Fluoroquinolones: aortic aneurysm and MHRA restrictions",
  stem:"A 74-year-old man with a 4.6 cm abdominal aortic aneurysm under surveillance has a community-acquired lower UTI. He takes prednisolone 10 mg daily for polymyalgia rheumatica. Urine culture is awaited. He has no penicillin allergy.",
  lead:"Which antibiotic should be avoided if at all possible?",
  options:[
    "Nitrofurantoin",
    "Ciprofloxacin",
    "Pivmecillinam",
    "Trimethoprim",
    "Cefalexin"
  ],
  answer:1,
  explain:[
    "Fluoroquinolones (ciprofloxacin, levofloxacin, ofloxacin, moxifloxacin) carry MHRA warnings about disabling, long-lasting and potentially irreversible side effects: tendinitis and tendon rupture, peripheral neuropathy, psychiatric effects, and a small increased risk of aortic aneurysm and dissection.",
    "The MHRA advises that systemic fluoroquinolones should only be used when other antibiotics recommended for the infection are inappropriate, and they shouldn't be used for mild or self-limiting infections.",
    "Use them only after careful assessment in people with an existing aortic aneurysm or risk factors (family history, Marfan or Ehlers-Danlos syndrome, hypertension, atherosclerosis). Tendon risk is higher in people over 60, those on corticosteroids (avoid combining them), and after a transplant or with renal impairment.",
    "Advise patients to stop the drug and seek help at the first sign of tendon pain, numbness or tingling, or sudden severe abdominal, chest or back pain.",
    "For a lower UTI in a man, NICE suggests a 7-day course of trimethoprim or nitrofurantoin (if eGFR allows), guided by culture. Fluoroquinolones also prolong the QT interval and lower the seizure threshold."
  ],
  why:[
    "Nitrofurantoin is a first-line choice for lower UTI if renal function is adequate.",
    "",
    "Pivmecillinam is a reasonable option for lower UTI.",
    "Trimethoprim is a first-line option if the risk of resistance is low.",
    "Cefalexin is an acceptable alternative and has no aneurysm warning."
  ],
  key:"Fluoroquinolones raise the risk of tendon rupture (worse with steroids and age over 60) and aortic aneurysm or dissection. MHRA: use only when other recommended antibiotics are inappropriate.",
  ref:"MHRA Drug Safety Update: fluoroquinolone antibiotics, restrictions and precautions; NICE NG109 Urinary tract infection (lower)"
},
{
  topic:"Tetracyclines in young children",
  stem:"A 7-year-old girl has community-acquired pneumonia that is suitable for treatment at home. She had anaphylaxis to amoxicillin last year. Her parents ask which antibiotics are safe for her. You review the options on the formulary.",
  lead:"Which antibiotic should be avoided because of her age?",
  options:[
    "Clarithromycin",
    "Erythromycin",
    "Doxycycline",
    "Azithromycin",
    "Clindamycin"
  ],
  answer:2,
  explain:[
    "Tetracyclines (doxycycline, lymecycline, oxytetracycline, minocycline) bind calcium and are deposited in growing bones and teeth. They cause permanent yellow-grey tooth discolouration and enamel hypoplasia.",
    "The BNF contraindicates tetracyclines in children under 12 and in pregnancy (they also affect fetal bone growth and teeth). They should be avoided in breastfeeding too, although short courses of doxycycline are sometimes used on specialist advice.",
    "For a penicillin-allergic child with community-acquired pneumonia, NICE NG138 recommends a macrolide such as clarithromycin (erythromycin or azithromycin are alternatives).",
    "Other doxycycline counselling points for older patients: take with plenty of water while sitting or standing upright (oesophageal ulceration), avoid taking with milk, antacids or iron (reduced absorption), and use sun protection (photosensitivity).",
    "Tetracyclines can also cause benign intracranial hypertension, especially with isotretinoin, so don't combine them."
  ],
  why:[
    "Clarithromycin is the recommended choice for a penicillin-allergic child with pneumonia.",
    "Erythromycin is safe in children and an alternative macrolide.",
    "",
    "Azithromycin can be used in children.",
    "Clindamycin isn't restricted by age, although it isn't a first-line choice for pneumonia."
  ],
  key:"Tetracyclines such as doxycycline are contraindicated under 12 years and in pregnancy because they discolour teeth and affect bone. Use a macrolide in a penicillin-allergic child.",
  ref:"BNF and BNFC tetracyclines; NICE NG138 Pneumonia (community-acquired): antimicrobial prescribing"
},
{
  topic:"MAOI and tyramine: hypertensive crisis",
  stem:"A 48-year-old woman with treatment-resistant depression takes phenelzine. An hour after a meal of aged cheddar, cured salami and a glass of red wine at a party, she develops a severe occipital headache, palpitations, sweating and vomiting. BP is 226/124 mmHg and HR 52/min. She has no focal neurology.",
  lead:"What is the most likely cause?",
  options:[
    "A tyramine-induced hypertensive reaction",
    "Serotonin syndrome",
    "Anaphylaxis to food",
    "Neuroleptic malignant syndrome",
    "Phaeochromocytoma"
  ],
  answer:0,
  explain:[
    "Monoamine oxidase inhibitors (phenelzine, isocarboxazid, tranylcypromine) block the breakdown of dietary tyramine in the gut and liver. Tyramine then reaches the circulation and releases noradrenaline from nerve endings, causing a hypertensive crisis ('cheese reaction').",
    "Features: severe throbbing headache (often occipital), palpitations, sweating, flushing, vomiting and very high BP, sometimes with reflex bradycardia. Complications include intracerebral haemorrhage and myocardial ischaemia.",
    "Tyramine-rich foods to avoid: mature cheese, cured or fermented meats and fish, yeast and meat extracts (e.g. Marmite, Bovril), soy sauce and fermented soya products, broad bean pods, and some beers and wines. Avoid for 2 weeks after stopping an MAOI.",
    "Management: urgent assessment, monitor BP and neurology, and lower BP carefully with specialist advice (e.g. IV phentolamine or labetalol). Image the head if there is a reduced level of consciousness or focal signs.",
    "Drug interactions are also dangerous: sympathomimetics (decongestants like pseudoephedrine) cause hypertensive crises, and serotonergic drugs (SSRIs, tramadol, pethidine) cause serotonin syndrome. Allow washout periods when switching."
  ],
  why:[
    "",
    "Serotonin syndrome causes clonus, hyperreflexia, agitation and fever, and is triggered by serotonergic drugs rather than food.",
    "Anaphylaxis causes hypotension, not severe hypertension.",
    "NMS follows antipsychotics and causes rigidity and fever over days.",
    "The clear food trigger in someone on an MAOI makes this far more likely than a tumour."
  ],
  key:"Severe headache and hypertension after aged cheese or cured meat on an MAOI: tyramine-induced hypertensive crisis. Avoid tyramine-rich foods and sympathomimetics.",
  ref:"BNF monoamine-oxidase inhibitors; NICE CKS Depression"
},
{
  topic:"Black triangle drugs: Yellow Card reporting",
  stem:"A 63-year-old man started a newly licensed medicine for type 2 diabetes 3 weeks ago. It has an inverted black triangle next to its name in the BNF. He reports a mild itchy rash on his trunk that started a week after starting it. He is otherwise well and the rash is improving with an emollient.",
  lead:"What is the most appropriate approach to reporting?",
  options:[
    "Don't report, as the reaction isn't serious",
    "Report only if the rash progresses to blistering or mucosal involvement",
    "Report to the manufacturer only",
    "Report only if the same reaction is confirmed on rechallenge",
    "Report it to the MHRA through the Yellow Card scheme"
  ],
  answer:4,
  explain:[
    "The inverted black triangle marks medicines under additional monitoring: usually new medicines, or established ones with a new indication, combination or route, typically for at least 5 years after licensing.",
    "For black triangle medicines, report all suspected adverse reactions, however minor, through the Yellow Card scheme (online, app, or via clinical systems). This helps detect rare or unexpected effects that weren't seen in trials.",
    "For established medicines, report suspected reactions that are serious, medically significant or result in harm, even if the effect is well known. Serious includes fatal, life-threatening, disabling, needing hospital admission or causing a congenital anomaly.",
    "You don't need to be sure the drug caused the reaction; suspicion is enough. Anyone can report, including patients and carers. Yellow Card also accepts reports of medical device problems and defective or falsified products.",
    "Document the reaction in the notes and allergy record, and review whether the drug should continue."
  ],
  why:[
    "For black triangle drugs, even non-serious suspected reactions should be reported.",
    "Waiting for a serious reaction misses the point of enhanced monitoring.",
    "Reports in the UK go to the MHRA through Yellow Card; the manufacturer route alone isn't enough.",
    "Proof isn't needed; a suspected reaction should be reported, and rechallenge to prove it would be inappropriate.",
    ""
  ],
  key:"Black triangle medicines: report every suspected adverse reaction through Yellow Card. For established drugs, report serious or medically significant reactions.",
  ref:"MHRA Yellow Card scheme guidance; BNF Adverse reactions to drugs"
},
{
  topic:"Schedule 2 controlled drug prescription requirements",
  stem:"A 77-year-old man with metastatic prostate cancer is being discharged on morphine sulfate modified-release tablets. The handwritten FP10 prescription reads: 'Morphine sulfate MR tablets 30 mg, one tablet twice daily, supply 14 days'. It is signed and dated by the prescriber with their address, and includes the patient's name, address and NHS number.",
  lead:"What must be added before the pharmacist can legally supply it?",
  options:[
    "The patient's date of birth",
    "The prescriber's GMC number written in words",
    "The total quantity to be supplied, in both words and figures",
    "A countersignature from a consultant",
    "The indication for the morphine"
  ],
  answer:2,
  explain:[
    "Prescriptions for Schedule 2 and 3 controlled drugs (e.g. morphine, oxycodone, fentanyl, methadone; and buprenorphine, tramadol, gabapentin, pregabalin) must include, in indelible form: the patient's full name and address, the drug name, formulation and strength, the dose, and the total quantity or number of dosage units in both words and figures.",
    "The prescription must be signed and dated by the prescriber, with their address. 'As directed' isn't an acceptable dose, and 'supply 14 days' doesn't meet the total quantity requirement.",
    "Here the correct wording would be e.g. '28 (twenty-eight) tablets'. A pharmacist can't supply against a CD prescription with this legal error (though they can correct minor errors such as spelling, or add words if the figures are present).",
    "Other rules: Schedule 2, 3 and 4 CD prescriptions are valid for 28 days from the date on the prescription, and the quantity should normally not exceed 30 days' supply. Schedule 2 CDs must be recorded in a CD register.",
    "When starting a strong opioid, also prescribe a laxative and an antiemetic as needed, and explain driving law (it's an offence to drive if impaired)."
  ],
  why:[
    "Date of birth is good practice but not a legal requirement for CD prescriptions.",
    "The GMC number isn't required in words.",
    "",
    "Any appropriate prescriber can sign a CD prescription; no countersignature is needed.",
    "The indication is helpful but not legally required."
  ],
  key:"Schedule 2 and 3 CD prescriptions need the form, strength, dose and total quantity in words and figures. They are valid for 28 days, and supply should normally be no more than 30 days.",
  ref:"BNF Controlled drugs and drug dependence; Misuse of Drugs Regulations 2001"
},
{
  topic:"Corticosteroid dose equivalence",
  stem:"A 66-year-old woman with a newly diagnosed brain metastasis takes prednisolone 40 mg daily for a flare of COPD. The oncology team now wants to stop the prednisolone and switch to dexamethasone at an equivalent anti-inflammatory dose while she awaits further treatment.",
  lead:"What dose of dexamethasone is equivalent to prednisolone 40 mg?",
  options:[
    "1 mg",
    "16 mg",
    "40 mg",
    "160 mg",
    "6 mg"
  ],
  answer:4,
  explain:[
    "Approximate equivalent anti-inflammatory doses: prednisolone 5 mg = hydrocortisone 20 mg = methylprednisolone 4 mg = dexamethasone 750 micrograms.",
    "So prednisolone 40 mg is 8 times prednisolone 5 mg, which equals dexamethasone 8 x 0.75 mg = 6 mg.",
    "Dexamethasone has almost no mineralocorticoid activity and a long duration of action, which is why it's used for cerebral oedema. Hydrocortisone has significant mineralocorticoid activity, and fludrocortisone is almost purely mineralocorticoid.",
    "Give steroids in the morning where possible to reduce insomnia. Long-term use needs bone protection, glucose monitoring, gastroprotection where indicated, and a steroid emergency card.",
    "People on prednisolone 5 mg or more (or equivalent) for 4 weeks or longer are at risk of adrenal insufficiency, so withdraw gradually and follow sick day rules."
  ],
  why:[
    "1 mg is far too low and would be about prednisolone 6-7 mg.",
    "16 mg is a typical high starting dose for raised intracranial pressure, but isn't equivalent to prednisolone 40 mg.",
    "Converting milligram for milligram ignores dexamethasone's much greater potency.",
    "160 mg is a gross overdose, roughly the hydrocortisone equivalent.",
    ""
  ],
  key:"Prednisolone 5 mg = hydrocortisone 20 mg = dexamethasone 750 micrograms. Prednisolone 40 mg is about dexamethasone 6 mg.",
  ref:"BNF Glucocorticoid therapy (equivalent anti-inflammatory doses)"
},
{
  topic:"Insulin prescribing: writing 'units'",
  stem:"A 70-year-old man with type 2 diabetes is admitted with a hip fracture. On the drug chart his usual insulin glargine is written as '10U' at night. The night nurse reads it as 100 and asks you to check the dose before giving it. He weighs 72 kg and his capillary glucose is 9.4 mmol/L.",
  lead:"What is the most appropriate action?",
  options:[
    "Give 100 units as written",
    "Give the dose with 'IU' added after the number",
    "Omit long-acting insulin and use a sliding scale",
    "Rewrite the prescription with the word 'units' in full",
    "Change it to a weight-based dose of 0.5 units/kg"
  ],
  answer:3,
  explain:[
    "Abbreviating 'units' as 'U' or 'IU' is a known cause of tenfold or greater insulin overdoses: 'U' can be read as a zero, and 'IU' as 10 (IV). The NPSA (now NHS England) has long advised that 'units' is always written in full.",
    "Insulin errors are a recognised patient safety priority. An insulin overdose given via the wrong strength or misread dose is a cause of severe hypoglycaemia and death.",
    "Other safe-practice rules: insulin is only drawn up with an insulin syringe or given with a pen (never a standard IV syringe), check the brand and strength (e.g. U100 vs U300 glargine), and keep long-acting basal insulin going in hospital unless there's a clear reason to stop.",
    "Patients who manage their own insulin should be involved and allowed to self-administer where safe. Check capillary glucose regularly and treat hypoglycaemia promptly (below 4 mmol/L).",
    "Report any insulin error through the local incident system so the learning is shared."
  ],
  why:[
    "Giving 100 units would be a tenfold overdose and could cause life-threatening hypoglycaemia.",
    "'IU' is also an unsafe abbreviation that can be misread.",
    "Basal insulin shouldn't usually be omitted; this leads to hyperglycaemia and DKA risk in insulin-dependent patients.",
    "",
    "Changing to a new weight-based dose ignores his established usual dose and isn't needed."
  ],
  key:"Never abbreviate 'units' on an insulin prescription. 'U' and 'IU' are misread as numbers and cause tenfold overdoses.",
  ref:"NPSA Rapid Response Report: safer administration of insulin; JBDS Inpatient Care guidance"
},
{
  topic:"Trimethoprim causing hyperkalaemia",
  stem:"An 81-year-old woman with heart failure takes ramipril 10 mg, spironolactone 25 mg and bisoprolol. Her potassium was 5.0 mmol/L last month. Five days ago her GP prescribed trimethoprim for a UTI. She now feels weak, and her potassium is 6.6 mmol/L with peaked T waves on the ECG. Creatinine is only slightly higher than before.",
  lead:"Which drug most likely tipped her into hyperkalaemia?",
  options:[
    "Bisoprolol",
    "Trimethoprim",
    "Ramipril",
    "Spironolactone",
    "Paracetamol"
  ],
  answer:1,
  explain:[
    "Trimethoprim blocks the epithelial sodium channel (ENaC) in the collecting duct, in the same way as amiloride. This reduces potassium excretion and can raise potassium, especially in older people, with renal impairment, or with other drugs that raise potassium.",
    "She was already on two potassium-raising drugs (an ACE inhibitor and a mineralocorticoid receptor antagonist), so the new trimethoprim was the trigger. Trimethoprim also slightly raises creatinine by blocking tubular secretion, without a true fall in GFR.",
    "Management: treat hyperkalaemia with ECG changes urgently (IV calcium gluconate 10% 30 mL or calcium chloride for cardiac protection, insulin-glucose, salbutamol nebulisers), stop trimethoprim, choose another antibiotic, and withhold spironolactone and ramipril until potassium settles.",
    "Co-trimoxazole has the same effect. Other drugs that raise potassium include ARBs, potassium-sparing diuretics, NSAIDs, heparin, ciclosporin and tacrolimus, and potassium supplements.",
    "In patients on ACE inhibitors and spironolactone, check potassium within a few days of starting trimethoprim, or prefer another antibiotic such as nitrofurantoin if renal function allows."
  ],
  why:[
    "Beta-blockers can raise potassium a little but she has been on bisoprolol long-term.",
    "",
    "Ramipril contributes but was a long-standing drug; the new change was trimethoprim.",
    "Spironolactone contributes but was stable; it didn't change recently.",
    "Paracetamol doesn't affect potassium."
  ],
  key:"Trimethoprim acts like amiloride on ENaC and raises potassium, particularly with ACE inhibitors, ARBs or spironolactone in older people.",
  ref:"BNF trimethoprim monograph; Renal Association / UK Kidney Association hyperkalaemia guideline"
},
{
  topic:"Anticholinergic toxidrome: managing agitation",
  stem:"A 19-year-old man is brought in after taking a large number of over-the-counter sedating antihistamine tablets. He is agitated and picking at the air, with flushed, hot, dry skin. Pupils are 7 mm. HR is 128/min, temperature 38.2°C, and his bladder is palpable. ECG shows sinus tachycardia with a normal QRS duration. Glucose is normal.",
  lead:"What is the most appropriate first-line drug for his agitation?",
  options:[
    "IV or oral benzodiazepine (e.g. diazepam)",
    "IM haloperidol",
    "IV flumazenil",
    "IV naloxone",
    "Oral promethazine"
  ],
  answer:0,
  explain:[
    "Anticholinergic (antimuscarinic) toxicity: 'hot as a hare, dry as a bone, red as a beet, blind as a bat, mad as a hatter, full as a flask'. Hyperthermia, dry flushed skin, mydriasis, tachycardia, urinary retention, reduced bowel sounds and agitated delirium with hallucinations.",
    "Causes: sedating antihistamines (diphenhydramine, promethazine, chlorphenamine), tricyclic antidepressants, antipsychotics, antispasmodics, hyoscine, some plants (deadly nightshade, datura).",
    "Management: supportive care, cooling, catheterisation for retention, and benzodiazepines for agitation and seizures. Monitor the ECG, as some antihistamines can cause QRS or QT prolongation.",
    "Physostigmine is sometimes used on toxicologist advice in pure anticholinergic delirium, but not if a TCA may be involved (risk of arrhythmia and asystole). Discuss with TOXBASE or the NPIS.",
    "Avoid drugs with antimuscarinic effects (e.g. haloperidol or other antipsychotics, promethazine) for sedation, as they can worsen the toxicity, lower the seizure threshold or prolong the QT."
  ],
  why:[
    "",
    "Haloperidol can worsen hyperthermia, lower the seizure threshold and prolong QT.",
    "Flumazenil reverses benzodiazepines and can cause seizures; it doesn't treat anticholinergic toxicity.",
    "Naloxone reverses opioids, which cause small pupils and sedation, not this picture.",
    "Promethazine is itself a sedating antihistamine and would add to the toxicity."
  ],
  key:"Anticholinergic toxidrome (hot, dry, flushed, dilated pupils, retention, delirium): supportive care with benzodiazepines for agitation. Avoid antipsychotics and other antimuscarinic drugs.",
  ref:"TOXBASE antihistamine and anticholinergic guidance"
}
]);
