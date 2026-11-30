addBatch("Rheumatology", [
{
  topic:"Rheumatoid arthritis: first-line DMARD",
  stem:"A 46-year-old woman has 4 months of painful, swollen MCP and PIP joints of both hands with 90 minutes of morning stiffness. Rheumatoid factor and anti-CCP antibodies are positive, CRP is 34 mg/L, and hand X-rays show periarticular osteopenia. She isn't pregnant or planning pregnancy. Rheumatology confirm rheumatoid arthritis.",
  lead:"According to NICE, what is the most appropriate initial treatment?",
  options:[
    "NSAID alone and review in 6 months",
    "Anti-TNF therapy (e.g. adalimumab) first-line",
    "Conventional DMARD monotherapy (e.g. oral methotrexate) as soon as possible, with short-term bridging glucocorticoids",
    "Long-term prednisolone 10 mg daily alone",
    "Hydroxychloroquine plus sulfasalazine plus methotrexate from the start"
  ],
  answer:2,
  explain:[
    "NICE NG100: offer first-line cDMARD monotherapy with oral methotrexate, leflunomide or sulfasalazine as soon as possible, ideally within 3 months of persistent symptoms. Consider hydroxychloroquine for mild or palindromic disease.",
    "Consider short-term bridging glucocorticoids when starting a new cDMARD, to improve symptoms while the DMARD takes effect.",
    "Treat to target: aim for remission (DAS28 below 2.6), or low disease activity. Measure CRP and DAS28 monthly in specialist care until the target is reached. Add more cDMARDs in combination if the target isn't met.",
    "Biologics or targeted synthetic DMARDs (anti-TNF, JAK inhibitors) are for severe disease (DAS28 above 5.1) despite cDMARD combination therapy, under NICE technology appraisals.",
    "Methotrexate: weekly dosing with folic acid on a different day. Monitor FBC, LFTs and U&E. It is teratogenic (stop at least 3 months before conception, for women and men), and can cause pneumonitis."
  ],
  why:[
    "NSAIDs relieve symptoms but don't prevent joint damage. DMARDs must start early.",
    "Biologics are used after cDMARD failure, not first-line.",
    "",
    "Long-term steroids alone don't modify disease and cause significant harm.",
    "NICE recommends starting with monotherapy, escalating to combination if the target isn't achieved."
  ],
  key:"New RA: start cDMARD monotherapy (methotrexate, leflunomide or sulfasalazine) within 3 months, with bridging steroids, and treat to target (DAS28 monthly). Biologics come after cDMARD failure.",
  ref:"NICE NG100 Rheumatoid arthritis in adults: management"
},
{
  topic:"Suspected inflammatory arthritis: referral",
  stem:"A 38-year-old man has 6 weeks of pain and swelling in several MCP joints of both hands and both wrists, with 1 hour of morning stiffness. Examination confirms synovitis. Rheumatoid factor is negative and CRP is 22 mg/L.",
  lead:"What is the most appropriate next step?",
  options:[
    "Urgent referral to rheumatology, even though rheumatoid factor is negative",
    "Reassure him, as negative rheumatoid factor excludes RA",
    "Start methotrexate in primary care",
    "Repeat blood tests in 3 months",
    "Prescribe oral prednisolone and review only if symptoms recur"
  ],
  answer:0,
  explain:[
    "NICE NG100: refer for specialist opinion any adult with suspected persistent synovitis of undetermined cause. Refer urgently (even with a normal acute-phase response, negative anti-CCP or negative rheumatoid factor) if any of the following: the small joints of the hands or feet are affected, more than one joint is affected, or there has been a delay of 3 months or more between onset and seeking advice.",
    "Rheumatoid factor is negative in about 30% of RA. Consider measuring anti-CCP antibodies if RF is negative (anti-CCP is more specific and predicts erosive disease).",
    "Avoid starting steroids before specialist assessment if possible, because they can mask synovitis and make the diagnosis harder.",
    "X-ray the hands and feet at baseline in suspected persistent synovitis, to look for erosions.",
    "Early treatment within the 'window of opportunity' improves long-term outcomes."
  ],
  why:[
    "",
    "Seronegative RA is common. A negative RF doesn't exclude it.",
    "DMARDs are started by specialists after diagnosis.",
    "Delay risks irreversible joint damage.",
    "Steroids before assessment can mask the diagnosis and aren't a substitute for referral."
  ],
  key:"Persistent synovitis of the small joints or more than one joint: refer urgently to rheumatology even if RF, anti-CCP or CRP are normal.",
  ref:"NICE NG100 Rheumatoid arthritis in adults (referral)"
},
{
  topic:"Methotrexate toxicity: drug interaction",
  stem:"A 68-year-old woman with rheumatoid arthritis takes methotrexate 20 mg weekly with folic acid. A week after being prescribed trimethoprim for a UTI, she has mouth ulcers, fever and bruising. Hb is 88 g/L, WCC 1.4 x 10^9/L (neutrophils 0.5) and platelets 42 x 10^9/L.",
  lead:"What is the most appropriate management?",
  options:[
    "Continue methotrexate and add oral iron",
    "Increase folic acid to daily and continue methotrexate",
    "Switch trimethoprim to co-trimoxazole",
    "Reduce methotrexate to 10 mg weekly",
    "Stop methotrexate and trimethoprim, admit, and give folinic acid rescue with treatment of possible neutropenic sepsis"
  ],
  answer:4,
  explain:[
    "Methotrexate is a folate antagonist. Bone marrow suppression (pancytopenia) is a serious toxicity, worsened by other antifolate drugs (trimethoprim, co-trimoxazole), renal impairment (reduced excretion), NSAIDs, and dosing errors (daily instead of weekly).",
    "Management: stop methotrexate and the interacting drug, admit, give folinic acid (calcium folinate) rescue, and treat neutropenic sepsis urgently with broad-spectrum antibiotics. Give supportive care (transfusion, and G-CSF on specialist advice).",
    "Prevention: weekly dosing on a fixed day with a single tablet strength (2.5 mg), folic acid on a different day, and avoid trimethoprim and co-trimoxazole.",
    "Monitoring (shared care): FBC, U&E and LFTs every 2 weeks until stable for 6 weeks, then monthly for 3 months, then at least every 12 weeks.",
    "Other toxicities: hepatotoxicity (limit alcohol), pneumonitis (new dry cough or breathlessness), mucositis, and teratogenicity."
  ],
  why:[
    "Continuing methotrexate in pancytopenia is dangerous.",
    "Folic acid doesn't reverse acute toxicity. Folinic acid is used.",
    "Co-trimoxazole contains trimethoprim and has the same interaction.",
    "Severe toxicity needs methotrexate stopped, not reduced.",
    ""
  ],
  key:"Methotrexate plus trimethoprim (or co-trimoxazole) can cause pancytopenia. Stop both, give folinic acid rescue, and treat neutropenic sepsis.",
  ref:"BNF methotrexate; MHRA methotrexate safety advice; BSR DMARD monitoring guideline"
},
{
  topic:"Acute gout flare: choice of treatment",
  stem:"A 62-year-old man has a hot, red, exquisitely painful first MTP joint that began overnight. He had a gastrointestinal bleed from a peptic ulcer last year and takes apixaban for AF. His eGFR is 62 mL/min/1.73m².",
  lead:"What is the most appropriate treatment for the flare?",
  options:[
    "Naproxen 500 mg twice daily",
    "Colchicine 500 micrograms 2-4 times a day (within the maximum course dose)",
    "Start allopurinol 300 mg today",
    "IV antibiotics",
    "Aspirin 600 mg"
  ],
  answer:1,
  explain:[
    "NICE NG219: offer an NSAID, colchicine or a short course of oral corticosteroid for a gout flare, taking into account comorbidities, co-prescriptions and preferences. Add a PPI with an NSAID.",
    "NSAIDs are best avoided with a previous GI bleed and anticoagulation. Colchicine (500 micrograms 2-4 times a day, maximum 6 mg per course, no repeat within 3 days) is a suitable choice. Reduce the dose in renal impairment and watch for diarrhoea and interactions (e.g. clarithromycin, statins).",
    "Consider intra-articular or IM corticosteroids if NSAIDs and colchicine are contraindicated, not tolerated or ineffective. Also advise rest, elevation and ice.",
    "Don't start urate-lowering therapy as the sole treatment of a flare. NICE says ULT is ideally started after the flare settles, but can be started during a flare if flares are frequent. Don't stop existing ULT during a flare.",
    "Aspirate the joint if septic arthritis can't be excluded."
  ],
  why:[
    "An NSAID is risky with a recent GI bleed and anticoagulation.",
    "",
    "Allopurinol doesn't treat an acute flare.",
    "This is a typical gout flare, with no features of sepsis given.",
    "Aspirin raises urate levels and increases bleeding risk."
  ],
  key:"Gout flare: NSAID (with PPI), colchicine or short oral steroid. Choose colchicine or steroid if NSAIDs are unsafe (GI bleed, anticoagulants, CKD). Don't stop existing ULT.",
  ref:"NICE NG219 Gout: diagnosis and management (2022)"
},
{
  topic:"Gout: starting urate-lowering therapy",
  stem:"A 55-year-old man has had his third gout flare this year. It has now fully settled. His serum urate is 520 micromol/L, eGFR is 74 mL/min/1.73m², and he has no cardiovascular disease. He would like to prevent further flares.",
  lead:"What is the most appropriate management?",
  options:[
    "Febuxostat 120 mg daily as first-line",
    "Lifelong colchicine alone",
    "No treatment; dietary advice only",
    "Allopurinol starting at 100 mg daily, titrated monthly to keep serum urate below 360 micromol/L, with colchicine prophylaxis while titrating",
    "Allopurinol 300 mg daily without monitoring urate"
  ],
  answer:3,
  explain:[
    "NICE NG219: offer urate-lowering therapy (ULT) using a treat-to-target strategy to people with multiple or troublesome flares, CKD stages 3-5, diuretic therapy, tophi, or chronic gouty arthritis. Discuss ULT with everyone after a first flare.",
    "Offer allopurinol or febuxostat first-line. Use allopurinol for people with major cardiovascular disease (MHRA advice on febuxostat). Start allopurinol at 100 mg daily (lower in CKD) and increase in 100 mg steps every 4 weeks.",
    "Target serum urate: below 360 micromol/L. Consider below 300 for tophi, chronic gouty arthritis or ongoing flares.",
    "Prophylaxis when starting or titrating ULT: colchicine (e.g. 500 micrograms once or twice daily), or a low-dose NSAID or prednisolone if not suitable, until the target is reached.",
    "Lifestyle: weight loss, limit alcohol, and avoid sugar-sweetened drinks. Review diuretics where possible. Allopurinol hypersensitivity (SJS/TEN and DRESS) risk is higher with HLA-B*5801."
  ],
  why:[
    "Febuxostat is an option, but titration from a low dose is used, and allopurinol is a standard first choice. Febuxostat isn't started at the maximum dose.",
    "Colchicine alone doesn't lower urate.",
    "Recurrent flares warrant ULT.",
    "",
    "A fixed dose without treat-to-target monitoring is not recommended."
  ],
  key:"Recurrent gout: ULT (allopurinol 100 mg, titrated every 4 weeks) to keep urate below 360 micromol/L, with colchicine cover. Use allopurinol rather than febuxostat in major CVD.",
  ref:"NICE NG219 Gout (2022)"
},
{
  topic:"Calcium pyrophosphate deposition (pseudogout)",
  stem:"An 81-year-old woman develops a hot, swollen right knee 3 days after admission for pneumonia. She is afebrile now. A knee X-ray shows linear calcification of the menisci. Synovial fluid is turbid. Gram stain shows no organisms and microscopy shows rhomboid-shaped, weakly positively birefringent crystals. Culture is pending.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Gout",
    "Septic arthritis",
    "Reactive arthritis",
    "Acute calcium pyrophosphate crystal arthritis (pseudogout)",
    "Haemarthrosis"
  ],
  answer:3,
  explain:[
    "Acute calcium pyrophosphate (CPP) crystal arthritis typically affects older people, most commonly the knee, then the wrist. It is often triggered by intercurrent illness, surgery or trauma.",
    "Synovial fluid shows rhomboid, weakly positively birefringent crystals. X-ray may show chondrocalcinosis (linear calcification of cartilage, such as the menisci or the triangular fibrocartilage).",
    "Gout crystals are needle-shaped and strongly negatively birefringent.",
    "Always send synovial fluid for Gram stain and culture, because infection can coexist with crystals.",
    "Treatment: joint aspiration (which relieves pain), intra-articular steroid once infection is excluded, NSAIDs or colchicine. In young patients, look for associations: haemochromatosis, hyperparathyroidism, hypomagnesaemia and hypophosphatasia."
  ],
  why:[
    "Gout crystals are needle-shaped and negatively birefringent.",
    "Septic arthritis can't be fully excluded until culture returns, but the crystals and chondrocalcinosis point to CPPD.",
    "Reactive arthritis follows GI or GU infection and lacks crystals.",
    "",
    "Haemarthrosis would give bloody fluid."
  ],
  key:"Rhomboid, weakly positively birefringent crystals with chondrocalcinosis in an older person means pseudogout (CPPD). Gout crystals are needles and negatively birefringent. Always culture the fluid.",
  ref:"EULAR recommendations for CPPD; BSR/BOA guideline for the management of the hot swollen joint"
},
{
  topic:"Acute hot swollen joint: septic arthritis",
  stem:"A 70-year-old man with rheumatoid arthritis on methotrexate has a 2-day history of a hot, swollen, painful left knee. He is unable to bear weight. Temperature is 38.4°C, HR 104/min and CRP 186 mg/L. He has a recent leg ulcer.",
  lead:"What is the most appropriate next step?",
  options:[
    "Start IV antibiotics and aspirate only if there is no improvement in 48 hours",
    "Aspirate the joint (Gram stain, culture, crystals) and take blood cultures, then start empirical IV antibiotics without waiting for results",
    "Intra-articular corticosteroid injection",
    "Increase his methotrexate",
    "MRI of the knee before any treatment"
  ],
  answer:1,
  explain:[
    "Septic arthritis is an emergency with high morbidity and mortality. Risk factors: age, rheumatoid arthritis, immunosuppression, diabetes, prosthetic joints, skin breaks, and IV drug use.",
    "Aspirate the joint before antibiotics where possible (Gram stain, culture, crystal microscopy) and take blood cultures. But don't delay antibiotics in sepsis.",
    "Empirical IV antibiotics per local guidelines (e.g. flucloxacillin, with clindamycin if penicillin-allergic; vancomycin if MRSA risk; a cephalosporin for gonococcal or Gram-negative risk). Treat for about 4-6 weeks in total.",
    "Joint washout (arthroscopic or open) by orthopaedics, with repeated aspiration. Prosthetic joints need orthopaedic input urgently.",
    "Staphylococcus aureus is the commonest organism. Neisseria gonorrhoeae is seen in young sexually active adults."
  ],
  why:[
    "Aspiration should come first, and delaying it loses the microbiological diagnosis.",
    "",
    "Steroid injection into an infected joint is dangerous.",
    "Increasing immunosuppression worsens infection. Withhold methotrexate during sepsis.",
    "Imaging mustn't delay aspiration and antibiotics."
  ],
  key:"Hot swollen joint: aspirate (Gram stain, culture, crystals) and take blood cultures, then start empirical IV antibiotics promptly. Steroid injection is contraindicated until infection is excluded.",
  ref:"BSR/BOA guideline for the management of the hot swollen joint in adults"
},
{
  topic:"Osteoarthritis: clinical diagnosis",
  stem:"A 63-year-old woman has 1 year of right knee pain that is worse on walking and climbing stairs and eases with rest. She has about 15 minutes of morning stiffness. She has bony enlargement and crepitus of the knee with no effusion or warmth.",
  lead:"According to NICE, what is the most appropriate way to confirm the diagnosis?",
  options:[
    "Diagnose osteoarthritis clinically without imaging",
    "Knee X-ray before making any diagnosis",
    "MRI of the knee",
    "Rheumatoid factor and anti-CCP",
    "Knee aspiration"
  ],
  answer:0,
  explain:[
    "NICE NG226: diagnose osteoarthritis clinically, without investigations, in people aged 45 or over with activity-related joint pain and either no morning stiffness or morning stiffness lasting no longer than 30 minutes.",
    "Don't routinely use imaging to diagnose osteoarthritis unless there are atypical features suggesting an alternative or additional diagnosis (e.g. rapidly worsening pain, a hot swollen joint, or night pain suggesting malignancy).",
    "Core management: information and self-management, therapeutic exercise (tailored, including supervised), and weight loss if overweight (any amount helps, 10% or more is most beneficial).",
    "Drugs: topical NSAID for knee osteoarthritis first. Then consider oral NSAIDs (lowest dose, shortest time, with a PPI). Don't routinely offer paracetamol or weak opioids, and don't offer glucosamine or strong opioids.",
    "Intra-articular steroid for short-term relief only. Don't offer arthroscopic lavage or debridement unless there is true mechanical locking. Refer for joint replacement when symptoms substantially affect quality of life despite non-surgical care."
  ],
  why:[
    "",
    "Imaging isn't needed for typical osteoarthritis and may not match symptoms.",
    "MRI isn't indicated for typical osteoarthritis.",
    "These tests aren't needed in a typical non-inflammatory presentation.",
    "There is no effusion or suspicion of infection or crystals."
  ],
  key:"Osteoarthritis: diagnose clinically (aged 45 or over, activity-related pain, morning stiffness of 30 minutes or less) without imaging. First-line care is exercise, weight loss and education.",
  ref:"NICE NG226 Osteoarthritis in over 16s: diagnosis and management (2022)"
},
{
  topic:"Knee osteoarthritis: first-line drug",
  stem:"A 69-year-old man with knee osteoarthritis is doing a supervised exercise programme and has lost 6 kg. His knee pain still limits walking. He has stage 3a CKD and hypertension.",
  lead:"According to NICE, which medicine should be offered first?",
  options:[
    "Paracetamol regularly as first-line",
    "Glucosamine",
    "Oral naproxen without a PPI",
    "Modified-release morphine",
    "Topical NSAID (e.g. ibuprofen gel)"
  ],
  answer:4,
  explain:[
    "NICE NG226: offer a topical NSAID to people with knee osteoarthritis. Consider it for other affected joints.",
    "If topical treatment is ineffective or unsuitable, consider an oral NSAID at the lowest effective dose for the shortest time, with a PPI. Take account of renal, GI and cardiovascular risk (caution in CKD and hypertension).",
    "Don't routinely offer paracetamol or weak opioids, unless used infrequently for short-term relief or when other treatments are contraindicated. Don't offer glucosamine or strong opioids.",
    "Use pharmacological treatment alongside exercise, not instead of it.",
    "Consider intra-articular corticosteroid for short-term relief when other treatments are ineffective. Don't offer hyaluronan injections."
  ],
  why:[
    "NICE says not to routinely offer paracetamol for osteoarthritis.",
    "NICE says not to offer glucosamine.",
    "Oral NSAIDs are second-line, need a PPI, and need caution in CKD.",
    "NICE says not to offer strong opioids for osteoarthritis.",
    ""
  ],
  key:"Knee osteoarthritis drugs: topical NSAID first. Then oral NSAID with a PPI. Not routine paracetamol, weak opioids, glucosamine, strong opioids or hyaluronan.",
  ref:"NICE NG226 Osteoarthritis (2022)"
},
{
  topic:"Axial spondyloarthritis: when to refer",
  stem:"A 28-year-old man has had low back pain for 8 months. It wakes him in the second half of the night, improves with exercise, and responded within 2 days to ibuprofen. He also has alternating buttock pain. His neurological examination is normal.",
  lead:"According to NICE, what is the most appropriate next step?",
  options:[
    "Reassure him and advise exercise only",
    "Request HLA-B27 first and refer only if positive",
    "Refer to rheumatology for a spondyloarthritis assessment",
    "Request an urgent MRI of the lumbar spine for cauda equina",
    "Refer to physiotherapy for mechanical back pain"
  ],
  answer:2,
  explain:[
    "NICE NG65: if low back pain started before 45 years and has lasted more than 3 months, refer to rheumatology for spondyloarthritis assessment if 4 or more of these are present: onset before 35, waking in the second half of the night, buttock pain, improvement with movement, improvement within 48 hours of NSAIDs, a first-degree relative with spondyloarthritis, current or past arthritis, enthesitis, or psoriasis.",
    "If exactly 3 criteria are present, do an HLA-B27 test and refer if positive.",
    "He has 5 criteria (onset under 35, night waking, buttock pain, improvement with exercise, NSAID response), so refer directly.",
    "Investigation in specialist care: X-ray of the sacroiliac joints, then MRI (STIR and T1 of the sacroiliac joints and spine) if the X-ray doesn't show sacroiliitis.",
    "Refer people with symptoms of acute anterior uveitis (painful red eye, photophobia) for same-day ophthalmology assessment."
  ],
  why:[
    "Inflammatory back pain features warrant specialist assessment.",
    "HLA-B27 is only needed when exactly 3 criteria are present.",
    "",
    "There are no red flags for cauda equina.",
    "These are inflammatory, not mechanical, features."
  ],
  key:"Back pain from before 45, lasting more than 3 months, with 4 or more inflammatory features: refer for spondyloarthritis assessment. Exactly 3: test HLA-B27 first.",
  ref:"NICE NG65 Spondyloarthritis in over 16s: diagnosis and management"
},
{
  topic:"Ankylosing spondylitis: treatment",
  stem:"A 31-year-old man with confirmed ankylosing spondylitis (radiographic axial spondyloarthritis) has persistent back pain and stiffness. He has tried naproxen and then etoricoxib, each at maximum tolerated dose for 4 weeks, with inadequate relief. He does daily stretching exercises. BASDAI is 6.2.",
  lead:"What is the most appropriate next treatment?",
  options:[
    "Oral methotrexate",
    "Long-term oral prednisolone",
    "Sulfasalazine for axial disease",
    "Opioid analgesia long term",
    "A TNF-alpha inhibitor (e.g. adalimumab), per NICE criteria"
  ],
  answer:4,
  explain:[
    "NICE NG65: offer an NSAID at the lowest effective dose for pain in axial spondyloarthritis. If an NSAID at the maximum tolerated dose for 2-4 weeks doesn't help, switch to another NSAID.",
    "If 2 NSAIDs have failed, consider biological therapy: a TNF-alpha inhibitor (adalimumab, certolizumab, etanercept, golimumab, infliximab), or an IL-17 inhibitor (secukinumab, ixekizumab) or a JAK inhibitor under NICE technology appraisals, for active disease (e.g. BASDAI 4 or more and spinal pain VAS 4 cm or more).",
    "Conventional DMARDs (methotrexate, sulfasalazine) aren't effective for axial disease, although they help peripheral arthritis.",
    "Specialist physiotherapy with a structured exercise programme is a mainstay of treatment. Advise stopping smoking.",
    "Complications: anterior uveitis, osteoporosis and spinal fractures, aortic regurgitation, apical fibrosis, IBD and psoriasis."
  ],
  why:[
    "Methotrexate doesn't improve axial disease.",
    "Long-term systemic steroids aren't used for axial spondyloarthritis.",
    "Sulfasalazine is for peripheral, not axial, disease.",
    "Long-term opioids aren't appropriate disease control.",
    ""
  ],
  key:"Axial spondyloarthritis: NSAIDs (try 2, each for 2-4 weeks) plus physiotherapy. If both fail, use a biologic (TNF-alpha or IL-17 inhibitor). cDMARDs don't help axial disease.",
  ref:"NICE NG65 Spondyloarthritis; NICE TA383 TNF-alpha inhibitors for axial spondyloarthritis"
},
{
  topic:"Reactive arthritis",
  stem:"A 24-year-old man has a painful swollen right knee and left ankle, and painful heels, 3 weeks after an episode of dysuria and urethral discharge. He also has sore red eyes. Synovial fluid shows no crystals and no organisms on Gram stain.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Septic arthritis",
    "Gout",
    "Reactive arthritis",
    "Rheumatoid arthritis",
    "Psoriatic arthritis"
  ],
  answer:2,
  explain:[
    "Reactive arthritis is an inflammatory, asymmetrical, lower-limb oligoarthritis occurring 1-4 weeks after a GU infection (Chlamydia trachomatis) or GI infection (Salmonella, Shigella, Campylobacter, Yersinia). It is a spondyloarthritis associated with HLA-B27.",
    "Features: enthesitis (heel pain, Achilles or plantar fasciitis), dactylitis, conjunctivitis or anterior uveitis, urethritis, circinate balanitis and keratoderma blennorrhagicum. 'Can't see, can't pee, can't climb a tree.'",
    "Investigations: exclude septic arthritis and crystals by aspiration. Do STI screening (chlamydia and gonorrhoea NAAT) and stool culture if diarrhoea.",
    "Treatment: NSAIDs and intra-articular steroids (once infection is excluded). Treat chlamydia and contacts. Most cases resolve within 6 months, and persistent cases may need DMARDs (sulfasalazine).",
    "Refer for same-day ophthalmology if there are features of uveitis."
  ],
  why:[
    "Gram stain is negative and there are other features. Gonococcal septic arthritis should still be excluded by culture.",
    "No crystals were seen, and gout is unusual at this age with this pattern.",
    "",
    "RA is a symmetrical small-joint polyarthritis.",
    "Psoriatic arthritis needs psoriasis (or a family history) and lacks a preceding infection."
  ],
  key:"Asymmetrical lower-limb arthritis, enthesitis and conjunctivitis 1-4 weeks after chlamydia or gastroenteritis means reactive arthritis (HLA-B27). Treat with NSAIDs, and screen for and treat the STI.",
  ref:"NICE NG65 Spondyloarthritis; BASHH sexually acquired reactive arthritis guideline"
},
{
  topic:"Psoriatic arthritis",
  stem:"A 44-year-old man with plaque psoriasis has 5 months of painful swollen DIP joints of several fingers and a 'sausage-shaped' swollen left third toe. His nails show pitting and onycholysis. Rheumatoid factor is negative. Hand X-ray shows erosions with a 'pencil-in-cup' appearance at one DIP joint.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Nodal osteoarthritis",
    "Rheumatoid arthritis",
    "Gout",
    "Psoriatic arthritis",
    "Reactive arthritis"
  ],
  answer:3,
  explain:[
    "Psoriatic arthritis affects up to about 30% of people with psoriasis. Patterns: DIP-predominant, asymmetrical oligoarthritis, symmetrical polyarthritis (RA-like), axial disease, and arthritis mutilans.",
    "Features: dactylitis ('sausage digit'), enthesitis, nail changes (pitting, onycholysis), and seronegativity. X-ray: 'pencil-in-cup' erosions, periostitis, and new bone formation.",
    "NICE CG153 (psoriasis): use the PEST (Psoriasis Epidemiology Screening Tool) questionnaire annually in people with psoriasis to detect arthritis, and refer to rheumatology if positive.",
    "Treatment: NSAIDs, intra-articular steroids, cDMARDs (methotrexate also helps the skin), then biologics (TNF, IL-17 or IL-23 inhibitors) or apremilast under NICE technology appraisals.",
    "Associated with cardiovascular risk, uveitis and IBD."
  ],
  why:[
    "Nodal osteoarthritis causes Heberden's nodes but not dactylitis, nail pitting or pencil-in-cup erosions.",
    "RA spares the DIPs and is usually seropositive.",
    "Gout can affect the DIPs, but the psoriatic features and X-ray findings point elsewhere.",
    "",
    "Reactive arthritis follows infection and is predominantly in the lower limbs."
  ],
  key:"Psoriasis plus DIP arthritis, dactylitis, nail pitting and pencil-in-cup erosions means psoriatic arthritis. Screen people with psoriasis annually with PEST.",
  ref:"NICE CG153 Psoriasis; NICE NG65 Spondyloarthritis"
},
{
  topic:"Giant cell arteritis: initial management",
  stem:"A 74-year-old woman has 2 weeks of new right temporal headache, scalp tenderness when brushing her hair, and pain in her jaw when chewing. She has no visual symptoms. Her right temporal artery is thickened and tender. ESR is 78 mm/hr and CRP is 64 mg/L.",
  lead:"What is the most appropriate immediate management?",
  options:[
    "Start prednisolone 40-60 mg daily immediately and refer urgently (fast-track GCA pathway) for temporal artery ultrasound and/or biopsy",
    "Arrange a temporal artery biopsy and start steroids only if positive",
    "Prednisolone 15 mg daily",
    "Aspirin and review in 2 weeks",
    "CT head and lumbar puncture"
  ],
  answer:0,
  explain:[
    "Giant cell arteritis (GCA) is a large-vessel vasculitis in people over 50: new headache, scalp tenderness, jaw or tongue claudication, visual disturbance, systemic symptoms, often with polymyalgia rheumatica. It causes raised ESR and CRP.",
    "BSR 2020: start high-dose glucocorticoids immediately on clinical suspicion. Prednisolone 40-60 mg daily (no visual involvement). Don't wait for a biopsy, because the risk of irreversible blindness is high.",
    "Refer urgently to a fast-track GCA service for specialist assessment (ideally the same working day). Diagnosis is by temporal (and axillary) artery ultrasound (halo sign) and/or temporal artery biopsy, which stays positive for about 2 weeks after starting steroids.",
    "Taper steroids over 12-18 months. Give bone protection (bisphosphonate, calcium and vitamin D) and consider a PPI. Consider tocilizumab for relapsing disease or high risk of steroid toxicity.",
    "Monitor for relapse and large-vessel complications (aortic aneurysm)."
  ],
  why:[
    "",
    "Delaying steroids for a biopsy risks blindness. The biopsy stays positive for about 2 weeks after starting steroids.",
    "15 mg is the PMR dose and is inadequate for GCA.",
    "This is inadequate and dangerous.",
    "Features are typical of GCA, not SAH or meningitis."
  ],
  key:"Suspected GCA (over 50, new headache, jaw claudication, scalp tenderness, high ESR): prednisolone 40-60 mg immediately, then fast-track ultrasound and/or biopsy. Don't wait for results.",
  ref:"BSR guideline on diagnosis and treatment of giant cell arteritis (2020)"
},
{
  topic:"Giant cell arteritis with visual loss",
  stem:"A 79-year-old man with 3 weeks of headache and jaw claudication woke this morning with sudden painless loss of vision in his left eye. ESR is 96 mm/hr. Fundoscopy shows a pale, swollen left optic disc.",
  lead:"What is the most appropriate immediate management?",
  options:[
    "Oral prednisolone 15 mg daily",
    "IV methylprednisolone (e.g. 500 mg to 1 g daily for up to 3 days), then high-dose oral prednisolone, with same-day ophthalmology review",
    "Aspirin 300 mg alone",
    "Thrombolysis for retinal artery occlusion",
    "Routine ophthalmology referral"
  ],
  answer:1,
  explain:[
    "Visual loss in GCA is usually caused by arteritic anterior ischaemic optic neuropathy (a pale, swollen disc) or central retinal artery occlusion. It is often irreversible, and the other eye is at high risk.",
    "BSR 2020: for acute or intermittent visual loss or diplopia, consider IV methylprednisolone 500 mg to 1 g daily for up to 3 days before oral prednisolone. Otherwise give prednisolone 60 mg orally immediately.",
    "Arrange a same-day ophthalmology assessment.",
    "The aim is to protect the fellow eye. Vision in the affected eye rarely recovers.",
    "Diagnosis by ultrasound or biopsy, with steroid taper, bone protection, PPI and consideration of tocilizumab, as for GCA without visual loss."
  ],
  why:[
    "15 mg is far too low for GCA, especially with visual loss.",
    "",
    "Aspirin isn't a substitute for steroids.",
    "This is arteritic, not embolic, so thrombolysis is inappropriate.",
    "Visual loss in GCA needs same-day assessment."
  ],
  key:"GCA with visual loss: IV methylprednisolone 500 mg to 1 g for up to 3 days, then high-dose oral prednisolone, plus same-day ophthalmology, to protect the other eye.",
  ref:"BSR guideline on giant cell arteritis (2020)"
},
{
  topic:"Polymyalgia rheumatica",
  stem:"A 71-year-old woman has 6 weeks of bilateral shoulder and hip girdle aching with 2 hours of morning stiffness. She struggles to get out of bed and raise her arms to brush her hair. She has no headache, jaw claudication or visual symptoms. Muscle strength is normal. ESR is 52 mm/hr, CRP is 38 mg/L, and CK is normal.",
  lead:"What is the most appropriate initial management?",
  options:[
    "Prednisolone 60 mg daily",
    "Prednisolone 15 mg daily, with review for a rapid response, then a slow taper",
    "Methotrexate alone",
    "NSAIDs alone and review in 3 months",
    "Muscle biopsy"
  ],
  answer:1,
  explain:[
    "Polymyalgia rheumatica (PMR) occurs in people over 50: bilateral shoulder and/or pelvic girdle pain with early morning stiffness lasting over 45 minutes, raised inflammatory markers, and a normal CK (unlike myositis). Symptoms usually last 2 weeks or more.",
    "Exclude mimics before treatment: RA, myositis, hypothyroidism, malignancy and infection. Bloods include FBC, U&E, LFTs, calcium, bone profile, TSH, CK, protein electrophoresis, RF and anti-CCP.",
    "BSR: start prednisolone 15 mg daily. A dramatic response (70% or more improvement within a week) supports the diagnosis. If there is no response, reconsider the diagnosis. Taper slowly (e.g. 15 mg for 3 weeks, 12.5 mg for 3 weeks, 10 mg for 4-6 weeks, then by 1 mg every 4-8 weeks), usually over 1-2 years.",
    "Give bone protection, and consider a PPI. Warn about GCA symptoms (headache, jaw claudication, visual loss), which need urgent review and higher-dose steroids.",
    "Methotrexate may be used as a steroid-sparing agent in relapsing disease (specialist)."
  ],
  why:[
    "60 mg is a GCA dose. PMR responds to lower doses.",
    "",
    "Methotrexate is steroid-sparing for relapse, not initial monotherapy.",
    "NSAIDs are inadequate for PMR.",
    "CK is normal and myositis isn't suspected."
  ],
  key:"PMR (over 50, girdle pain and stiffness, high ESR, normal CK): prednisolone 15 mg with a rapid response expected, then a slow taper over 1-2 years. Warn about GCA symptoms.",
  ref:"BSR/BHPR guideline for the management of polymyalgia rheumatica"
},
{
  topic:"SLE: autoantibody associated with nephritis",
  stem:"A 26-year-old woman has 3 months of fatigue, painful small joints, mouth ulcers and a photosensitive rash over her cheeks sparing the nasolabial folds. Urinalysis shows protein 2+ and blood 2+. ANA is positive at high titre.",
  lead:"Which result would be most specific for SLE and best reflects renal disease activity?",
  options:[
    "Rheumatoid factor",
    "Anti-centromere antibodies",
    "Raised CRP",
    "Anti-Jo-1 antibodies",
    "Anti-double-stranded DNA antibodies with low complement (C3/C4)"
  ],
  answer:4,
  explain:[
    "SLE is a multisystem autoimmune disease, mainly in women of childbearing age (and more common in people of African-Caribbean and Asian ancestry): malar rash, photosensitivity, oral ulcers, non-erosive arthritis, serositis, nephritis, cytopenias, and neuropsychiatric features.",
    "ANA is very sensitive (about 95%) but not specific. Anti-dsDNA and anti-Smith are highly specific. Anti-dsDNA titres and low C3/C4 correlate with disease activity, particularly nephritis.",
    "CRP is typically normal or only mildly raised in a lupus flare (while ESR is raised). A high CRP suggests infection or serositis.",
    "Lupus nephritis: proteinuria or haematuria needs a urine PCR, U&E, BP and renal biopsy. Treat with mycophenolate or cyclophosphamide plus steroids.",
    "Anti-Ro: neonatal lupus and congenital heart block. Antiphospholipid antibodies: thrombosis and miscarriage. Anti-histone: drug-induced lupus."
  ],
  why:[
    "RF is non-specific and associated with RA and Sjögren's.",
    "Anti-centromere is associated with limited cutaneous systemic sclerosis.",
    "CRP is often normal in lupus activity.",
    "Anti-Jo-1 is associated with antisynthetase syndrome (myositis and ILD).",
    ""
  ],
  key:"SLE: ANA is sensitive. Anti-dsDNA and anti-Sm are specific. Anti-dsDNA with low C3/C4 tracks activity, especially nephritis. CRP is often normal in a flare.",
  ref:"BSR guideline for the management of SLE in adults (2017); EULAR SLE recommendations"
},
{
  topic:"SLE: baseline treatment",
  stem:"A 31-year-old woman has newly diagnosed SLE with arthralgia, photosensitive rash and fatigue. Renal function, urinalysis and blood counts are normal. She isn't pregnant.",
  lead:"What is the most appropriate long-term treatment?",
  options:[
    "Hydroxychloroquine, with sun protection and baseline and annual eye screening (from 5 years)",
    "Cyclophosphamide",
    "Rituximab",
    "Long-term prednisolone 30 mg daily",
    "No treatment until organ involvement develops"
  ],
  answer:0,
  explain:[
    "Hydroxychloroquine is recommended for all people with SLE unless contraindicated (BSR, EULAR). It reduces flares, organ damage and thrombosis risk, and improves survival. It is safe in pregnancy.",
    "Dose: no more than 5 mg/kg actual body weight per day. Retinal toxicity screening (RCOphth): baseline within 1 year, then annual screening from 5 years of use (or from 1 year if there are additional risk factors such as tamoxifen use or eGFR below 60).",
    "Sun protection (high-SPF sunscreen), cardiovascular risk management, vaccinations and bone health.",
    "Glucocorticoids: use the lowest dose for the shortest time. Immunosuppressants (azathioprine, methotrexate, mycophenolate) for organ involvement or steroid-sparing. Belimumab or rituximab for refractory disease.",
    "Lupus nephritis: mycophenolate or IV cyclophosphamide induction."
  ],
  why:[
    "",
    "Cyclophosphamide is for severe organ-threatening disease (e.g. nephritis, CNS).",
    "Rituximab is for refractory disease.",
    "High-dose long-term steroids cause major harm and aren't indicated.",
    "Hydroxychloroquine reduces flares and damage and is recommended for all."
  ],
  key:"All patients with SLE should take hydroxychloroquine (5 mg/kg/day or less), with sun protection and retinal screening (baseline, then annually from 5 years). Minimise steroids.",
  ref:"BSR guideline for SLE (2017); RCOphth hydroxychloroquine retinopathy monitoring (2020)"
},
{
  topic:"Antiphospholipid syndrome",
  stem:"A 33-year-old woman has a proximal DVT. She has had three consecutive first-trimester miscarriages. Lupus anticoagulant and anticardiolipin antibodies are positive on two occasions 12 weeks apart. APTT is prolonged.",
  lead:"What is the most appropriate long-term anticoagulation?",
  options:[
    "Apixaban",
    "Rivaroxaban",
    "Aspirin alone",
    "Warfarin (target INR 2-3), after initial LMWH",
    "No anticoagulation after 3 months"
  ],
  answer:3,
  explain:[
    "Antiphospholipid syndrome (APS) is thrombosis (venous or arterial) and/or pregnancy morbidity (recurrent early miscarriage, fetal death, pre-eclampsia or placental insufficiency) with persistent antiphospholipid antibodies (lupus anticoagulant, anticardiolipin or anti-beta2-glycoprotein I) on 2 occasions at least 12 weeks apart.",
    "APTT may be paradoxically prolonged by lupus anticoagulant despite a prothrombotic state. It can be primary or secondary to SLE.",
    "For thrombotic APS, long-term warfarin (INR 2-3) is recommended. NICE NG158 and the MHRA advise against DOACs in APS, especially triple-positive disease, because of an increased thrombosis risk.",
    "Pregnancy: stop warfarin (teratogenic) and switch to LMWH plus low-dose aspirin. Obstetric APS without thrombosis: aspirin plus prophylactic LMWH in pregnancy.",
    "Other features: livedo reticularis, thrombocytopenia and valve disease."
  ],
  why:[
    "DOACs are associated with more thrombosis in APS and aren't recommended.",
    "Rivaroxaban has shown excess arterial events in APS trials.",
    "Aspirin alone is inadequate after venous thrombosis.",
    "",
    "APS with thrombosis usually needs long-term anticoagulation."
  ],
  key:"Thrombotic antiphospholipid syndrome: long-term warfarin (INR 2-3). Avoid DOACs. In pregnancy, use LMWH plus aspirin.",
  ref:"NICE NG158 Venous thromboembolic diseases; MHRA DOAC and APS advice (2019); BSH guidance"
},
{
  topic:"Primary Sjögren's syndrome",
  stem:"A 52-year-old woman has 1 year of gritty dry eyes and a dry mouth needing frequent sips of water. She has bilateral parotid swelling and fatigue. Schirmer's test shows reduced tear production. ANA, rheumatoid factor and anti-Ro and anti-La antibodies are positive.",
  lead:"Which long-term complication is she at notably increased risk of?",
  options:[
    "Hepatocellular carcinoma",
    "Non-Hodgkin (MALT) B-cell lymphoma",
    "Aortic dissection",
    "Pulmonary embolism",
    "Osteosarcoma"
  ],
  answer:1,
  explain:[
    "Primary Sjögren's syndrome is an autoimmune exocrinopathy: dry eyes (keratoconjunctivitis sicca), dry mouth (xerostomia), parotid swelling and fatigue. It can be secondary to RA or SLE.",
    "Antibodies: anti-Ro (SSA) and anti-La (SSB), often RF and ANA. Tests: Schirmer's test, salivary flow and lip (minor salivary gland) biopsy.",
    "There is a significantly increased risk of B-cell non-Hodgkin lymphoma (especially MALT lymphoma of the parotid). Warning signs: persistent parotid enlargement, lymphadenopathy, purpura, low C4 and cryoglobulins.",
    "Anti-Ro in pregnancy: risk of congenital heart block and neonatal lupus, so fetal monitoring is needed.",
    "Management (BSR): artificial tears and saliva, good dental care, pilocarpine for residual gland function, and hydroxychloroquine for fatigue or arthralgia. Systemic disease needs immunosuppression."
  ],
  why:[
    "HCC isn't associated with Sjögren's.",
    "",
    "Aortic dissection isn't a recognised complication.",
    "PE isn't characteristic.",
    "Osteosarcoma isn't associated."
  ],
  key:"Sjögren's (dry eyes and mouth, anti-Ro and anti-La) carries an increased risk of B-cell (MALT) lymphoma. Anti-Ro in pregnancy risks congenital heart block.",
  ref:"BSR guideline for the management of adults with primary Sjögren's syndrome (2017)"
},
{
  topic:"Scleroderma renal crisis",
  stem:"A 48-year-old woman with diffuse cutaneous systemic sclerosis (anti-Scl-70 positive) diagnosed 1 year ago, recently started on high-dose prednisolone, has a severe headache and blurred vision. BP is 212/124 mmHg. Creatinine has risen from 70 to 210 micromol/L, and her blood film shows fragmented red cells.",
  lead:"What is the most appropriate treatment?",
  options:[
    "An ACE inhibitor (e.g. captopril), titrated to control BP",
    "IV methylprednisolone",
    "Beta-blocker as first-line",
    "Plasma exchange",
    "Immediate haemodialysis as the only treatment"
  ],
  answer:0,
  explain:[
    "Scleroderma renal crisis presents with accelerated hypertension, acute kidney injury and microangiopathic haemolytic anaemia. It is most common in early diffuse cutaneous systemic sclerosis (anti-RNA polymerase III antibodies are a strong risk factor). High-dose corticosteroids (above 15 mg prednisolone) are a trigger.",
    "Treatment: ACE inhibitor (captopril, rapidly titrated) is the cornerstone and has transformed survival. Continue even if dialysis is needed, as renal recovery may occur.",
    "Avoid high-dose steroids in systemic sclerosis, and monitor BP and renal function closely in early diffuse disease.",
    "Systemic sclerosis subsets: limited cutaneous (CREST: calcinosis, Raynaud's, oesophageal dysmotility, sclerodactyly, telangiectasia; anti-centromere; pulmonary arterial hypertension) versus diffuse (anti-Scl-70; ILD, renal crisis).",
    "Screen for ILD (lung function and HRCT) and pulmonary hypertension (echocardiography) regularly."
  ],
  why:[
    "",
    "Steroids can precipitate renal crisis.",
    "Beta-blockers aren't the treatment of choice and can worsen Raynaud's.",
    "Plasma exchange is used for TTP, not scleroderma renal crisis.",
    "Dialysis may be needed, but an ACE inhibitor must also be given."
  ],
  key:"Scleroderma renal crisis (malignant hypertension, AKI, MAHA in early diffuse SSc, triggered by steroids): treat with an ACE inhibitor (captopril), and continue it even on dialysis.",
  ref:"BSR/BHPR guideline for the treatment of systemic sclerosis"
},
{
  topic:"Dermatomyositis: malignancy screening",
  stem:"A 61-year-old man has 2 months of difficulty climbing stairs and lifting his arms. He has a violaceous rash on his upper eyelids and raised scaly papules over his knuckles. Proximal muscles are weak. CK is 4,800 U/L, and anti-TIF1-gamma antibodies are positive.",
  lead:"What is the most important additional investigation?",
  options:[
    "Repeat CK in 6 months",
    "Thyroid ultrasound",
    "Screening for underlying malignancy (e.g. CT chest, abdomen and pelvis, plus age- and sex-appropriate tests)",
    "Lumbar puncture",
    "Nerve conduction studies only"
  ],
  answer:2,
  explain:[
    "Dermatomyositis is an idiopathic inflammatory myopathy: symmetrical proximal weakness, raised CK, and skin signs (heliotrope rash of the eyelids, Gottron's papules over the knuckles, shawl sign, mechanic's hands, and nailfold changes).",
    "There is a strong association with malignancy (ovary, lung, GI, breast, nasopharyngeal), especially in older adults and with anti-TIF1-gamma or anti-NXP2 antibodies. Screen for cancer at diagnosis (CT chest, abdomen and pelvis, plus age- and sex-appropriate tests), and repeat during follow-up.",
    "Diagnosis: CK, myositis-specific antibodies (anti-Jo-1 for antisynthetase syndrome with ILD; anti-Mi-2 for classic dermatomyositis), EMG, MRI of muscles and muscle biopsy.",
    "Screen for interstitial lung disease (lung function and HRCT) and dysphagia.",
    "Treatment: high-dose corticosteroids plus steroid-sparing immunosuppression (methotrexate, azathioprine or mycophenolate). IVIg for refractory disease."
  ],
  why:[
    "Delay is inappropriate with active disease and a malignancy risk.",
    "Thyroid imaging isn't the priority (although TFTs help exclude hypothyroid myopathy).",
    "",
    "LP isn't indicated for myopathy.",
    "EMG helps diagnosis, but malignancy screening is the key additional investigation."
  ],
  key:"Dermatomyositis (heliotrope rash, Gottron's papules, proximal weakness, high CK) is strongly linked to malignancy, especially with anti-TIF1-gamma. Screen for cancer at diagnosis.",
  ref:"EULAR/ACR classification criteria for idiopathic inflammatory myopathies; BSR guidance"
},
{
  topic:"Granulomatosis with polyangiitis",
  stem:"A 54-year-old man has 3 months of blood-stained nasal crusting and sinusitis, and a week of haemoptysis. Urinalysis shows blood 3+ and protein 2+, and creatinine is 280 micromol/L. A chest X-ray shows multiple cavitating nodules. cANCA is positive with anti-PR3 antibodies.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Goodpasture's (anti-GBM) disease",
    "Eosinophilic granulomatosis with polyangiitis",
    "Microscopic polyangiitis",
    "Granulomatosis with polyangiitis",
    "Polyarteritis nodosa"
  ],
  answer:3,
  explain:[
    "Granulomatosis with polyangiitis (GPA, formerly Wegener's) is an ANCA-associated small-vessel vasculitis. It affects the upper airway (epistaxis, crusting, sinusitis, saddle nose deformity), the lungs (cavitating nodules, haemorrhage) and the kidneys (rapidly progressive glomerulonephritis). It is associated with cANCA/anti-PR3.",
    "Microscopic polyangiitis: pANCA/anti-MPO, renal and lung involvement without granulomas or upper airway disease. EGPA (Churg-Strauss): asthma, eosinophilia and pANCA.",
    "Anti-GBM disease: pulmonary haemorrhage and glomerulonephritis with anti-GBM antibodies, without upper airway disease.",
    "Urgent referral (renal and rheumatology). Biopsy (renal) confirms the diagnosis. Induction for organ-threatening disease is high-dose steroids plus rituximab or cyclophosphamide, with plasma exchange considered in severe renal disease or pulmonary haemorrhage. Maintenance is rituximab or azathioprine.",
    "Pulmonary-renal syndrome is an emergency."
  ],
  why:[
    "Anti-GBM disease lacks upper airway disease and cavitating nodules, and is ANCA-negative (usually).",
    "EGPA features asthma and eosinophilia, with pANCA.",
    "MPA is pANCA/MPO-positive without granulomatous upper airway disease.",
    "",
    "PAN affects medium vessels, is ANCA-negative, and is associated with hepatitis B. It spares the lungs."
  ],
  key:"Upper airway disease, cavitating lung nodules and glomerulonephritis with cANCA/PR3 means granulomatosis with polyangiitis. Induction is steroids plus rituximab or cyclophosphamide.",
  ref:"BSR guideline for the management of ANCA-associated vasculitis"
},
{
  topic:"Osteoporosis: bisphosphonate after fragility fracture",
  stem:"A 72-year-old woman sustained a wrist fracture after tripping on a kerb. DEXA shows a femoral neck T-score of -2.8. Calcium, vitamin D, renal function and myeloma screen are normal. She can sit upright and has no swallowing problems.",
  lead:"What is the most appropriate treatment and advice?",
  options:[
    "Hormone replacement therapy as first-line at her age",
    "Calcium and vitamin D supplements alone",
    "Denosumab as first-line in all patients",
    "Teriparatide as first-line",
    "Alendronic acid 70 mg once weekly, taken with a full glass of water on an empty stomach, staying upright for at least 30 minutes, with calcium and vitamin D if intake is inadequate"
  ],
  answer:4,
  explain:[
    "Osteoporosis: a T-score of -2.5 or below on DEXA. A fragility fracture (from a fall from standing height or less) in an older woman warrants assessment (FRAX, DEXA) and treatment (NOGG 2022).",
    "First-line: oral bisphosphonate (alendronic acid 70 mg weekly, or risedronate). Take on an empty stomach with a full glass of plain water, stay upright for 30 minutes, and avoid food or other medicines for 30 minutes.",
    "Ensure adequate calcium and vitamin D (correct vitamin D before starting IV bisphosphonates or denosumab to avoid hypocalcaemia). Check dental health. Rare risks include osteonecrosis of the jaw, atypical femoral fractures and oesophagitis.",
    "Alternatives: IV zoledronic acid if oral treatment isn't tolerated, denosumab, and anabolic agents (teriparatide, romosozumab) for very high risk (e.g. multiple vertebral fractures).",
    "Review the bisphosphonate after 5 years (oral) or 3 years (IV) to consider a drug holiday. Falls assessment and bone health lifestyle advice are also needed."
  ],
  why:[
    "HRT isn't first-line for osteoporosis in women over 60, given its risk profile.",
    "Supplements alone are inadequate after a fragility fracture with osteoporosis.",
    "Denosumab is an alternative, not routine first-line. Stopping it causes rebound vertebral fractures.",
    "Teriparatide is reserved for very high-risk patients.",
    ""
  ],
  key:"Osteoporotic fragility fracture: alendronic acid 70 mg weekly (empty stomach, full glass of water, upright for 30 minutes) plus calcium and vitamin D. Review after 5 years.",
  ref:"NOGG UK clinical guideline for osteoporosis (2022); NICE TA464 bisphosphonates"
},
{
  topic:"Fibromyalgia (chronic primary pain)",
  stem:"A 42-year-old woman has 2 years of widespread pain above and below the waist on both sides, unrefreshing sleep, fatigue and poor concentration. Examination shows widespread tenderness only. FBC, ESR, CRP, TFTs, CK, calcium and vitamin D are normal.",
  lead:"According to NICE, what is the most appropriate management?",
  options:[
    "Long-term strong opioids",
    "Oral prednisolone",
    "Supervised group exercise programme, with consideration of psychological therapy (CBT or ACT) or acupuncture, and possibly an antidepressant",
    "Benzodiazepines",
    "Gabapentin as first-line"
  ],
  answer:2,
  explain:[
    "Fibromyalgia is a form of chronic primary pain: widespread pain for 3 months or more with fatigue, sleep disturbance and cognitive symptoms, without another explanation. Investigations exclude mimics (hypothyroidism, inflammatory disease, myositis, vitamin D deficiency).",
    "NICE NG193 (chronic pain): offer a supervised group exercise programme. Consider acceptance and commitment therapy (ACT) or CBT for pain, and acupuncture (within a single course).",
    "Consider an antidepressant (amitriptyline, citalopram, duloxetine, fluoxetine, paroxetine or sertraline) for chronic primary pain, after discussing benefits and harms.",
    "Don't start gabapentinoids, opioids, NSAIDs, benzodiazepines, paracetamol, local anaesthetics, ketamine or corticosteroids for chronic primary pain.",
    "Validate the symptoms, give a clear explanation, and focus on function and quality of life."
  ],
  why:[
    "NICE says not to start opioids for chronic primary pain.",
    "Steroids have no role in fibromyalgia.",
    "",
    "Benzodiazepines aren't recommended and carry dependence risk.",
    "NICE says not to start gabapentinoids for chronic primary pain."
  ],
  key:"Fibromyalgia (chronic primary pain): exercise, psychological therapy (CBT or ACT), acupuncture, and consider an antidepressant. Avoid opioids, gabapentinoids, NSAIDs and benzodiazepines.",
  ref:"NICE NG193 Chronic pain (primary and secondary) in over 16s"
}
]);
