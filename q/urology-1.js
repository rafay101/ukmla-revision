addBatch("Urology", [
{
  topic:"Benign prostatic enlargement: first-line drug",
  stem:"A 66-year-old man has 1 year of hesitancy, a weak stream, terminal dribbling and nocturia twice a night. His International Prostate Symptom Score is 18 (moderate). DRE shows a smooth, moderately enlarged, non-tender prostate. Urinalysis and renal function are normal, and his PSA is within the age-specific range. He wants treatment.",
  lead:"According to NICE, what is the most appropriate first-line drug?",
  options:[
    "Finasteride alone",
    "An alpha blocker (e.g. tamsulosin)",
    "Oxybutynin alone",
    "Desmopressin",
    "Long-term antibiotics"
  ],
  answer:1,
  explain:[
    "Lower urinary tract symptoms (LUTS) can be voiding (hesitancy, weak stream, straining, incomplete emptying, terminal dribbling) or storage (frequency, urgency, nocturia, urge incontinence).",
    "NICE CG97: offer an alpha blocker (alfuzosin, doxazosin, tamsulosin or terazosin) to men with moderate to severe voiding LUTS. Review at 4-6 weeks, then every 6-12 months. Side effects: postural hypotension, dizziness and retrograde ejaculation.",
    "Offer a 5-alpha reductase inhibitor (finasteride, dutasteride) to men with a prostate estimated over 30 g or PSA above 1.4 ng/mL who are at high risk of progression. Consider combination therapy with an alpha blocker for bothersome moderate to severe LUTS with an enlarged prostate.",
    "Offer an anticholinergic for overactive bladder (storage) symptoms, and consider adding it if storage symptoms persist on an alpha blocker.",
    "Initial assessment: history, frequency-volume chart, DRE, urinalysis, and PSA counselling. Check U&E if renal impairment is suspected."
  ],
  why:[
    "5-ARIs are for enlarged prostates (over 30 g or PSA above 1.4) at high risk of progression, and are slow to act.",
    "",
    "Anticholinergics treat storage symptoms, and he has mainly voiding symptoms.",
    "Desmopressin is for nocturnal polyuria after other treatments fail.",
    "There is no infection."
  ],
  key:"Moderate to severe voiding LUTS: alpha blocker (tamsulosin). Prostate over 30 g or PSA above 1.4: 5-ARI (finasteride), or combination. Storage symptoms: anticholinergic.",
  ref:"NICE CG97 Lower urinary tract symptoms in men: management"
},
{
  topic:"Benign prostatic enlargement: 5-alpha reductase inhibitor",
  stem:"A 71-year-old man with bothersome voiding LUTS has had only a partial response to tamsulosin for 3 months. Transrectal ultrasound estimates the prostate at 55 g. His PSA is 3.2 ng/mL (within the age-specific range, with a benign MRI). He wants to reduce his risk of urinary retention and surgery.",
  lead:"What is the most appropriate addition?",
  options:[
    "Sildenafil",
    "Oxybutynin",
    "Ciprofloxacin",
    "Finasteride, warning that it takes up to 6 months to work, may cause sexual side effects, and halves the PSA level",
    "Doxazosin added to tamsulosin"
  ],
  answer:3,
  explain:[
    "5-alpha reductase inhibitors (finasteride, dutasteride) block the conversion of testosterone to dihydrotestosterone, shrinking the prostate by about 20-30% over 6 months. They reduce the risk of acute urinary retention and the need for surgery.",
    "NICE CG97: offer a 5-ARI to men with LUTS and a prostate over 30 g or PSA above 1.4 ng/mL who are at high risk of progression. Consider combination with an alpha blocker for bothersome moderate to severe LUTS.",
    "Side effects: erectile dysfunction, reduced libido, ejaculatory problems and gynaecomastia. MHRA has warned about psychiatric effects (depression, suicidal thoughts) with finasteride.",
    "5-ARIs reduce PSA by about 50%, so double the measured PSA when interpreting it.",
    "Surgical options for refractory LUTS: TURP, holmium laser enucleation (HoLEP) and prostatic urethral lift."
  ],
  why:[
    "PDE5 inhibitors aren't the recommended add-on here.",
    "Anticholinergics treat storage symptoms and may increase retention risk with large residuals.",
    "There is no infection.",
    "",
    "Two alpha blockers shouldn't be combined."
  ],
  key:"LUTS with prostate over 30 g or PSA above 1.4: add finasteride (takes up to 6 months, sexual side effects, halves PSA). It reduces retention and surgery risk.",
  ref:"NICE CG97 Lower urinary tract symptoms in men; MHRA finasteride advice"
},
{
  topic:"Suspected prostate cancer: PSA threshold",
  stem:"A 64-year-old man has new nocturia and urinary frequency. DRE shows a smooth, benign-feeling, mildly enlarged prostate. His PSA is 6.2 micrograms/L. There is no UTI.",
  lead:"According to NICE, what is the most appropriate action?",
  options:[
    "Consider a suspected cancer pathway referral, because his PSA is above the age-specific threshold for 60-69 (4.5 micrograms/L)",
    "Reassure him, as DRE is benign",
    "Repeat PSA in 1 year",
    "Start tamsulosin and recheck PSA in 6 months",
    "Prostate biopsy in primary care"
  ],
  answer:0,
  explain:[
    "NICE NG12: refer using a suspected cancer pathway referral if the prostate feels malignant on DRE.",
    "Consider PSA testing and DRE in men with LUTS, erectile dysfunction or visible haematuria.",
    "Consider a suspected cancer pathway referral if PSA is above the age-specific threshold (2021): 40-49 above 2.5; 50-59 above 3.5; 60-69 above 4.5; 70-79 above 6.5 micrograms/L. Use clinical judgement under 40 and over 79.",
    "Factors that raise PSA: UTI, prostatitis, recent ejaculation or vigorous exercise, catheterisation, recent biopsy, BPH and urinary retention. Defer PSA testing for 6 weeks after a UTI, and for 48 hours after ejaculation or vigorous exercise.",
    "Secondary care (NICE NG131): multiparametric MRI as first-line investigation, then biopsy if MRI is suspicious (Likert or PI-RADS 3 or more)."
  ],
  why:[
    "",
    "A normal DRE doesn't exclude cancer when PSA is raised.",
    "Delay is inappropriate with a raised age-specific PSA.",
    "Starting treatment doesn't address a possible cancer.",
    "Biopsy is done in secondary care after MRI."
  ],
  key:"NICE age-specific PSA referral thresholds: 40-49 above 2.5, 50-59 above 3.5, 60-69 above 4.5, 70-79 above 6.5. A malignant-feeling DRE means referral regardless.",
  ref:"NICE NG12 Suspected cancer: recognition and referral (prostate, 2021 update)"
},
{
  topic:"Prostate cancer: first-line investigation",
  stem:"A 61-year-old man is referred on the suspected prostate cancer pathway with a PSA of 7.4 micrograms/L and a normal DRE.",
  lead:"According to NICE, what is the most appropriate first-line investigation in secondary care?",
  options:[
    "Transrectal ultrasound-guided biopsy before any imaging",
    "Isotope bone scan",
    "CT abdomen and pelvis",
    "Repeat PSA in 1 year",
    "Multiparametric MRI of the prostate"
  ],
  answer:4,
  explain:[
    "NICE NG131: offer multiparametric MRI (or biparametric MRI) as the first-line investigation for people with suspected clinically localised prostate cancer.",
    "Offer MRI-influenced prostate biopsy (often transperineal) to people whose MRI is reported as Likert or PI-RADS 3 or above. Discuss biopsy with those scoring 1-2 if there are other risk factors (e.g. PSA density).",
    "Risk stratification (Cambridge Prognostic Group, CPG 1-5) uses PSA, Gleason grade group and T stage.",
    "Management options: active surveillance (low risk, CPG 1-2), radical prostatectomy, radical radiotherapy with androgen deprivation therapy, and for metastatic disease, ADT with additional systemic therapy.",
    "Isotope bone scans or PSMA-PET are used for staging higher-risk disease, not for initial diagnosis."
  ],
  why:[
    "MRI comes before biopsy, so biopsy can be targeted (or avoided).",
    "Bone scans are for staging, not first-line diagnosis.",
    "CT isn't first-line for prostate cancer diagnosis.",
    "Delay is inappropriate.",
    ""
  ],
  key:"Suspected prostate cancer: multiparametric MRI first, then biopsy if PI-RADS or Likert is 3 or more. Low-risk disease can be managed with active surveillance.",
  ref:"NICE NG131 Prostate cancer: diagnosis and management"
},
{
  topic:"Acute urinary retention",
  stem:"A 74-year-old man has been unable to pass urine for 12 hours and has severe suprapubic pain. He has a background of LUTS and recently started a cold remedy containing pseudoephedrine. A tender, dull suprapubic mass is palpable. Bladder scan shows 1,100 mL.",
  lead:"What is the most appropriate immediate management?",
  options:[
    "IV fluids and wait for him to void",
    "Urgent CT KUB",
    "Insert a urethral catheter, record the residual volume, start an alpha blocker, and plan a trial without catheter",
    "Immediate TURP",
    "Oral antibiotics only"
  ],
  answer:2,
  explain:[
    "Acute urinary retention: painful inability to void with a palpable bladder. Causes: BPH, constipation, drugs (anticholinergics, opioids, sympathomimetics such as pseudoephedrine, alcohol), post-operative states, UTI, urethral stricture and neurological causes (cauda equina).",
    "Management: urethral catheterisation (suprapubic if urethral fails or is contraindicated). Record the residual volume, because a large volume (e.g. over 800 mL) suggests acute-on-chronic retention.",
    "Start an alpha blocker (e.g. tamsulosin) for at least 2-3 days before a trial without catheter (TWOC). This improves the chance of successful voiding.",
    "Monitor for post-obstructive diuresis (high urine output after decompression) and check U&E. Treat precipitants (stop the offending drug, treat constipation or UTI).",
    "Chronic high-pressure retention with renal impairment and hydronephrosis needs urological management, and often long-term catheterisation or surgery."
  ],
  why:[
    "Painful retention needs immediate decompression.",
    "Imaging isn't needed first.",
    "",
    "Surgery isn't immediate management.",
    "There is no evidence of infection, and antibiotics don't relieve retention."
  ],
  key:"Acute urinary retention: catheterise and record the residual, stop the precipitating drugs, start an alpha blocker before TWOC, and watch for post-obstructive diuresis.",
  ref:"BAUS guidance on urinary retention; NICE CG97"
},
{
  topic:"Testicular torsion",
  stem:"A 14-year-old boy woke 2 hours ago with sudden severe left testicular pain and vomiting. The left testis is tender, high-riding and lying horizontally, and the cremasteric reflex is absent on that side.",
  lead:"What is the most appropriate management?",
  options:[
    "Testicular Doppler ultrasound before any surgical decision",
    "Antibiotics for epididymo-orchitis",
    "Analgesia and review in 24 hours",
    "Urine dipstick and discharge if negative",
    "Immediate surgical exploration of the scrotum, with bilateral orchidopexy if torsion is confirmed"
  ],
  answer:4,
  explain:[
    "Testicular torsion is twisting of the spermatic cord, causing testicular ischaemia. It is most common in adolescents (peak 12-18) and neonates. Predisposition: 'bell-clapper' deformity (horizontal lie).",
    "Features: sudden severe testicular pain (may be referred to the abdomen), nausea and vomiting, a high-riding horizontal testis, and an absent cremasteric reflex. Prehn's sign (elevation doesn't relieve the pain) is negative.",
    "It is a surgical emergency. Testicular salvage is highest if detorted within 6 hours. Don't delay surgery for imaging when the clinical suspicion is high.",
    "Surgery: scrotal exploration, detorsion, and orchidopexy of the affected testis (if viable) and the contralateral testis (because the anatomical predisposition is often bilateral). Orchidectomy if non-viable.",
    "Differentials: torsion of the appendix testis (a 'blue dot' sign, managed conservatively), epididymo-orchitis (gradual onset, fever, urinary symptoms) and trauma."
  ],
  why:[
    "Imaging delays surgery and can be falsely reassuring.",
    "The sudden onset in a teenager with these signs points to torsion.",
    "Delay risks losing the testis.",
    "A negative dipstick doesn't exclude torsion.",
    ""
  ],
  key:"Suspected testicular torsion (sudden pain, high horizontal testis, absent cremasteric reflex): immediate scrotal exploration (within 6 hours) and bilateral orchidopexy. Don't wait for imaging.",
  ref:"BAUS / EAU paediatric urology guidance; NICE CKS Scrotal pain and swelling"
},
{
  topic:"Epididymo-orchitis in a young man",
  stem:"A 23-year-old man has 3 days of gradually worsening right scrotal pain and swelling, with dysuria and a urethral discharge. He has had a new sexual partner. The right epididymis is swollen and tender, and elevating the testis eases the pain. The cremasteric reflex is present. Temperature is 37.8°C.",
  lead:"What is the most appropriate empirical treatment (BASHH)?",
  options:[
    "Ceftriaxone 1 g IM single dose plus doxycycline 100 mg twice daily for 10-14 days, after NAAT testing for gonorrhoea and chlamydia",
    "Ciprofloxacin for 3 days",
    "Nitrofurantoin for 7 days",
    "Immediate scrotal exploration",
    "Flucloxacillin for 7 days"
  ],
  answer:0,
  explain:[
    "Epididymo-orchitis: gradual-onset unilateral scrotal pain and swelling, often with urethritis or UTI symptoms. In men under 35, it is usually a sexually transmitted infection (Chlamydia trachomatis, Neisseria gonorrhoeae). In older men, enteric organisms are more likely (often with LUTS or recent instrumentation).",
    "Test with first-void urine NAAT for chlamydia and gonorrhoea, urethral swab and microscopy if available, and MSU culture.",
    "BASHH: if likely STI-related, give ceftriaxone 1 g IM single dose plus doxycycline 100 mg twice daily for 10-14 days. If likely enteric, give ofloxacin or levofloxacin for 14 days (NICE NG110 and BASHH).",
    "Partner notification and STI screening. Avoid sex until he and his partners have been treated.",
    "Exclude torsion. If there is any doubt (sudden onset, young age), arrange urgent surgical assessment. Mumps orchitis is a viral differential."
  ],
  why:[
    "",
    "3 days of ciprofloxacin is inadequate and doesn't reliably cover gonorrhoea.",
    "Nitrofurantoin doesn't reach adequate tissue levels in the epididymis.",
    "A gradual onset with urethritis and a positive Prehn's sign makes torsion unlikely.",
    "Flucloxacillin doesn't cover the likely organisms."
  ],
  key:"Epididymo-orchitis under 35 or with STI risk: ceftriaxone 1 g IM plus doxycycline for 10-14 days. Enteric cause (older or instrumentation): a quinolone for 14 days. Exclude torsion.",
  ref:"BASHH UK national guideline for the management of epididymo-orchitis"
},
{
  topic:"Testicular lump: suspected cancer",
  stem:"A 29-year-old man noticed a painless, hard lump in his right testis 3 weeks ago. It is within the body of the testis and doesn't transilluminate. He is otherwise well.",
  lead:"According to NICE, what is the most appropriate action?",
  options:[
    "Reassure, as painless lumps are benign",
    "Treat for epididymitis and review in 6 weeks",
    "Refer using a suspected cancer pathway referral for testicular cancer (with urgent scrotal ultrasound)",
    "Fine-needle aspiration in primary care",
    "Routine urology referral in 3 months"
  ],
  answer:2,
  explain:[
    "Testicular cancer is the commonest cancer in men aged 15-35. About 95% are germ cell tumours: seminoma (peak 30-40) and non-seminomatous germ cell tumours (teratoma, yolk sac, choriocarcinoma, peak 20-30). Risk factors: undescended testis, family history, previous testicular cancer, and infertility.",
    "NICE NG12: refer using a suspected cancer pathway referral if there is a non-painful enlargement or change in shape or texture of the testis. Consider a direct-access ultrasound for unexplained or persistent testicular symptoms.",
    "Investigations: scrotal ultrasound and tumour markers (AFP, beta-hCG and LDH). AFP is raised in non-seminomas (yolk sac) but not in pure seminoma. hCG may be raised in both (especially choriocarcinoma). Then CT staging.",
    "Treatment: radical inguinal orchidectomy (not scrotal, to avoid altering lymphatic drainage), offering sperm banking first. Then surveillance, chemotherapy (BEP) or radiotherapy depending on stage. Cure rates exceed 95%.",
    "Don't do FNA or scrotal biopsy."
  ],
  why:[
    "A hard intratesticular lump must be assumed malignant until proven otherwise.",
    "There are no features of infection, and delay is harmful.",
    "",
    "FNA risks seeding and isn't recommended.",
    "Routine referral is too slow."
  ],
  key:"Painless, hard, intratesticular lump in a young man means suspected testicular cancer: suspected cancer pathway with ultrasound and AFP, hCG and LDH. Treat with inguinal orchidectomy and offer sperm banking.",
  ref:"NICE NG12 Suspected cancer (testicular); EAU testicular cancer guidelines"
},
{
  topic:"Varicocele",
  stem:"A 17-year-old boy has a dull ache in his left scrotum after standing for long periods. On examination standing, there is a soft mass above the left testis that feels like a 'bag of worms'. It becomes less obvious when he lies down. Both testes are of similar size.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Hydrocele",
    "Varicocele",
    "Epididymal cyst",
    "Inguinal hernia",
    "Testicular tumour"
  ],
  answer:1,
  explain:[
    "A varicocele is dilatation of the pampiniform venous plexus. About 90% are left-sided, because the left testicular vein drains at a right angle into the left renal vein.",
    "Features: a 'bag of worms' above the testis, more prominent when standing or with the Valsalva manoeuvre and reduced when lying down, and a dull ache. It may be associated with subfertility and testicular atrophy.",
    "Investigation: scrotal ultrasound with Doppler.",
    "A new varicocele in an older man, a right-sided varicocele, or one that doesn't decompress when lying down should prompt imaging for retroperitoneal or renal pathology (e.g. renal cell carcinoma compressing or invading the renal vein or IVC).",
    "Most need no treatment. Surgery or embolisation for pain, testicular atrophy or subfertility."
  ],
  why:[
    "A hydrocele is a smooth, transilluminating fluid collection around the testis.",
    "",
    "An epididymal cyst is a separate, smooth, transilluminating lump above or behind the testis.",
    "A hernia can't be 'got above' and may have a cough impulse.",
    "A tumour is a hard intratesticular lump."
  ],
  key:"'Bag of worms' above the left testis that decompresses lying down means a varicocele. A right-sided or non-decompressing varicocele needs imaging for renal or retroperitoneal masses.",
  ref:"NICE CKS Scrotal pain and swelling; EAU guidelines"
},
{
  topic:"Hydrocele in an adult",
  stem:"A 52-year-old man has a slowly enlarging, painless right scrotal swelling over 6 months. It is smooth and fluctuant, you can get above it, it transilluminates brightly, and the testis can't be felt separately.",
  lead:"What is the most appropriate next step?",
  options:[
    "Reassure, and no investigation is needed",
    "Aspirate in clinic without imaging",
    "Start antibiotics",
    "Scrotal ultrasound to assess the underlying testis",
    "Immediate orchidectomy"
  ],
  answer:3,
  explain:[
    "A hydrocele is a collection of fluid in the tunica vaginalis surrounding the testis. It is smooth, transilluminates, you can get above it, and the testis is often impalpable within it.",
    "Congenital (communicating) hydroceles in infants usually resolve by 1-2 years. Refer if they persist beyond about 2 years.",
    "Secondary hydroceles in adults can be caused by testicular tumour, infection (epididymo-orchitis), trauma or torsion. Because the testis can't be palpated, arrange a scrotal ultrasound to exclude underlying pathology, especially a tumour.",
    "Treatment: observation if asymptomatic. Surgical repair (Jaboulay or Lord's procedure) for symptomatic hydroceles. Aspiration has high recurrence and infection risk.",
    "Differentials: epididymal cyst (separate from the testis), inguinoscrotal hernia (can't get above it) and varicocele."
  ],
  why:[
    "The underlying testis must be assessed in adults, because a tumour can present with a secondary hydrocele.",
    "Aspiration without imaging could miss a tumour.",
    "There are no features of infection.",
    "",
    "Orchidectomy isn't indicated without a diagnosis of tumour."
  ],
  key:"Adult hydrocele (transilluminates, can get above it, testis impalpable): scrotal ultrasound to exclude an underlying tumour. Repair if symptomatic.",
  ref:"NICE CKS Scrotal pain and swelling"
},
{
  topic:"Renal cell carcinoma",
  stem:"A 62-year-old man who smokes has 2 months of visible haematuria, left loin ache and weight loss. He has a palpable left flank mass and a new left varicocele that doesn't reduce when he lies down. Hb is raised at 182 g/L. Urine culture is negative.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Bladder transitional cell carcinoma",
    "Polycystic kidney disease",
    "Renal cell carcinoma",
    "Pyelonephritis",
    "Wilms' tumour"
  ],
  answer:2,
  explain:[
    "Renal cell carcinoma (RCC) is usually clear cell, arising from the proximal tubule. Risk factors: smoking, obesity, hypertension, dialysis-related acquired cystic disease, and von Hippel-Lindau syndrome.",
    "The classic triad (haematuria, loin pain, flank mass) is present in only about 10%. Many are found incidentally on imaging.",
    "Paraneoplastic features: polycythaemia (erythropoietin), hypercalcaemia (PTHrP), hypertension (renin), and Stauffer syndrome (cholestasis without liver metastases). A left varicocele that doesn't decompress suggests left renal vein invasion. Tumours can extend into the IVC.",
    "Investigation: CT abdomen with contrast (triple-phase) and CT chest for staging ('cannonball' lung metastases).",
    "Treatment: partial or radical nephrectomy for localised disease. Ablation for small tumours. Immunotherapy and tyrosine kinase inhibitors for metastatic disease (it is relatively resistant to chemotherapy and radiotherapy)."
  ],
  why:[
    "Bladder cancer causes haematuria but not a flank mass, varicocele or polycythaemia.",
    "PKD is bilateral, familial and causes hypertension, without a solitary mass and weight loss.",
    "",
    "There is no fever, and culture is negative.",
    "Wilms' tumour occurs in young children."
  ],
  key:"Haematuria, loin pain, flank mass, polycythaemia and a non-decompressing left varicocele mean renal cell carcinoma. Get a contrast CT. Treat with nephrectomy, and immunotherapy or TKIs if metastatic.",
  ref:"NICE NG12; EAU renal cell carcinoma guidelines"
},
{
  topic:"Bladder cancer: initial management",
  stem:"A 68-year-old retired dye-factory worker who smokes has painless visible haematuria. Flexible cystoscopy shows a papillary tumour in the bladder. CT urogram shows no upper tract lesions or metastases.",
  lead:"What is the most appropriate next step in management?",
  options:[
    "Radical cystectomy immediately",
    "Transurethral resection of bladder tumour (TURBT) for diagnosis and staging, with a single post-operative intravesical chemotherapy instillation if appropriate",
    "Systemic chemotherapy first",
    "Observation with cystoscopy in 1 year",
    "External beam radiotherapy alone"
  ],
  answer:1,
  explain:[
    "Most bladder cancers in the UK are urothelial (transitional cell) carcinomas. Risk factors: smoking (the main one), aromatic amines (dye, rubber and leather industries), cyclophosphamide, and pelvic radiotherapy. Squamous cell carcinoma is linked to schistosomiasis and chronic irritation.",
    "NICE NG2: TURBT provides histology, grade and depth of invasion (whether the muscle is involved), and is the treatment for non-muscle-invasive bladder cancer (NMIBC). Offer a single dose of intravesical chemotherapy (e.g. mitomycin C) at the time of, or soon after, TURBT for suspected NMIBC.",
    "Further management of NMIBC depends on risk: intravesical chemotherapy or BCG, and cystoscopic surveillance.",
    "Muscle-invasive disease: neoadjuvant chemotherapy then radical cystectomy, or radical radiotherapy with a radiosensitiser.",
    "Upper tract urothelial cancer must be excluded (CT urogram), because urothelial tumours can be multifocal."
  ],
  why:[
    "Cystectomy is for muscle-invasive or high-risk refractory disease after staging.",
    "",
    "Chemotherapy decisions follow staging.",
    "Observation of a bladder tumour is inappropriate.",
    "Radiotherapy is a later option for muscle-invasive disease."
  ],
  key:"Bladder tumour on cystoscopy: TURBT for histology and staging (with single-dose intravesical mitomycin). NMIBC: intravesical therapy and surveillance. Muscle-invasive: cystectomy or radiotherapy.",
  ref:"NICE NG2 Bladder cancer: diagnosis and management"
},
{
  topic:"Erectile dysfunction: first-line treatment",
  stem:"A 56-year-old man has 9 months of gradual difficulty maintaining erections. He has morning erections occasionally. He has hypertension on amlodipine and is a smoker. Examination is normal. HbA1c, lipids, morning testosterone and BP are checked, and his QRISK3 is 14%. He takes no nitrates.",
  lead:"What is the most appropriate first-line drug treatment?",
  options:[
    "Testosterone replacement",
    "Intracavernosal alprostadil as first-line",
    "Sertraline",
    "Tamsulosin",
    "A phosphodiesterase-5 inhibitor (e.g. sildenafil), alongside cardiovascular risk management"
  ],
  answer:4,
  explain:[
    "Erectile dysfunction (ED) is often vasculogenic and may be an early marker of cardiovascular disease. Assess cardiovascular risk (BP, lipids, HbA1c or glucose, QRISK). Check morning testosterone (and LH, prolactin if low).",
    "Causes: vascular (atherosclerosis, smoking, diabetes), neurogenic, hormonal (hypogonadism), drugs (thiazides, beta-blockers, SSRIs, antipsychotics, finasteride), and psychogenic (sudden onset, situational, preserved morning erections).",
    "First-line: a PDE5 inhibitor (sildenafil, tadalafil, vardenafil). Taken before sex, it needs sexual stimulation. Try at an adequate dose on several occasions (e.g. 6-8 attempts) before deciding it has failed.",
    "PDE5 inhibitors are contraindicated with nitrates or nicorandil (severe hypotension), and in recent stroke or MI, or unstable cardiovascular disease. Caution with alpha blockers. Side effects: headache, flushing, dyspepsia, nasal congestion and visual disturbance.",
    "Second-line: vacuum erection devices, intracavernosal or intraurethral alprostadil, and penile prosthesis. Offer psychosexual therapy for psychogenic causes. Advise stopping smoking and lifestyle changes."
  ],
  why:[
    "Testosterone is only for confirmed hypogonadism.",
    "Alprostadil is second-line.",
    "SSRIs can cause sexual dysfunction.",
    "Tamsulosin doesn't treat ED.",
    ""
  ],
  key:"ED: assess cardiovascular risk and testosterone, then give a PDE5 inhibitor first-line (not with nitrates or nicorandil). Vacuum devices, alprostadil or a prosthesis next.",
  ref:"BSSM guidelines on erectile dysfunction; NICE CKS Erectile dysfunction"
},
{
  topic:"Ischaemic priapism",
  stem:"A 31-year-old man with sickle cell disease presents with a painful, rigid erection that has lasted 6 hours. It isn't related to sexual stimulation. The glans is soft and the corpora cavernosa are rigid and tender.",
  lead:"What is the most appropriate management?",
  options:[
    "Oral analgesia and wait for resolution",
    "Ice packs and discharge",
    "Oral sildenafil",
    "Aspiration of blood from the corpora cavernosa (with blood gas analysis), followed by intracavernosal phenylephrine if needed",
    "Urethral catheterisation only"
  ],
  answer:3,
  explain:[
    "Priapism is a persistent erection for more than 4 hours, unrelated to sexual stimulation.",
    "Ischaemic (low-flow, veno-occlusive) priapism is painful, with rigid corpora and a soft glans. Cavernosal blood is dark, hypoxic and acidotic. It is a urological emergency, because of the risk of fibrosis and permanent erectile dysfunction after about 4-6 hours.",
    "Causes: sickle cell disease, intracavernosal injections, drugs (trazodone, antipsychotics, cocaine, PDE5 inhibitors), and haematological malignancy.",
    "Management: aspiration of the corpora with saline irrigation, then intracavernosal phenylephrine (an alpha-agonist, with cardiovascular monitoring). If this fails, surgical shunts. In sickle cell disease, also give hydration, oxygen and analgesia, and involve haematology (exchange transfusion isn't first-line for priapism).",
    "Non-ischaemic (high-flow) priapism is usually painless, after perineal trauma (an arteriocavernous fistula), with bright red oxygenated blood. It isn't an emergency, and is treated with selective embolisation if needed."
  ],
  why:[
    "Waiting risks permanent damage.",
    "Ice alone is inadequate at 6 hours.",
    "PDE5 inhibitors may cause or worsen priapism.",
    "",
    "Catheterisation doesn't treat priapism."
  ],
  key:"Ischaemic priapism (over 4 hours, painful, rigid corpora, e.g. in sickle cell or with trazodone): corporal aspiration, then intracavernosal phenylephrine. It is an emergency.",
  ref:"BAUS / EAU priapism guidelines"
},
{
  topic:"Paraphimosis",
  stem:"A 68-year-old man was catheterised 2 days ago. The foreskin was left retracted, and now the glans is swollen and painful, with a tight band of oedematous foreskin behind it. The glans is pink and well perfused.",
  lead:"What is the most appropriate immediate management?",
  options:[
    "Manual reduction of the foreskin after reducing swelling (analgesia or a penile block, compression, cold packs), with a dorsal slit if this fails",
    "Topical steroid for 2 weeks",
    "Elective circumcision in 3 months only",
    "Oral antibiotics and review in 1 week",
    "Remove the catheter and observe"
  ],
  answer:0,
  explain:[
    "Paraphimosis: the retracted foreskin can't be returned over the glans. The constricting band causes venous and lymphatic congestion, then arterial compromise and glans necrosis. It is a urological emergency.",
    "It is commonly iatrogenic (after catheterisation or examination, when the foreskin isn't replaced) or follows sexual activity.",
    "Management: analgesia (a dorsal penile nerve block or topical anaesthetic), reduce oedema (manual compression, ice, osmotic agents such as granulated sugar, or puncture technique), then manual reduction by pushing the glans back while pulling the foreskin forward.",
    "If manual reduction fails, do a dorsal slit urgently. Consider elective circumcision later to prevent recurrence.",
    "Prevention: always replace the foreskin after catheterisation or examination."
  ],
  why:[
    "",
    "Topical steroids are used for phimosis, not paraphimosis.",
    "Paraphimosis needs immediate reduction, not only delayed surgery.",
    "This isn't primarily infective, and delay risks necrosis.",
    "Removing the catheter doesn't reduce the paraphimosis."
  ],
  key:"Paraphimosis is an emergency: analgesia, reduce oedema, then manual reduction. Do a dorsal slit if that fails. Always replace the foreskin after catheterisation.",
  ref:"BAUS guidance; NICE CKS Balanitis and foreskin problems"
},
{
  topic:"Lower UTI in a man",
  stem:"A 45-year-old man has 3 days of dysuria and frequency. He is afebrile, has no loin pain, and prostate examination is non-tender. Urine dipstick is positive for nitrites and leucocytes. eGFR is normal.",
  lead:"According to NICE, what is the most appropriate management?",
  options:[
    "Trimethoprim 200 mg twice daily or nitrofurantoin 100 mg MR twice daily for 7 days, after sending an MSU for culture",
    "Nitrofurantoin for 3 days",
    "No antibiotics; review in 1 week",
    "IV gentamicin",
    "Ciprofloxacin for 28 days"
  ],
  answer:0,
  explain:[
    "NICE NG109: for men with lower UTI, offer an immediate antibiotic prescription. Send a midstream urine sample for culture before starting antibiotics.",
    "First choice: trimethoprim 200 mg twice daily for 7 days, or nitrofurantoin 100 mg modified-release twice daily for 7 days (if eGFR is 45 or more). Use an alternative based on culture if needed.",
    "Men have a 7-day course (compared with 3 days for non-pregnant women), because a UTI in a man is considered complicated.",
    "Consider prostatitis if there is fever, perineal pain or a tender prostate. Consider pyelonephritis if there is loin pain or systemic features.",
    "Recurrent UTIs, upper tract infection or failure to respond in men warrants urological investigation."
  ],
  why:[
    "",
    "A 3-day course is for women. Men need 7 days.",
    "Symptomatic UTI in men needs antibiotics.",
    "IV aminoglycosides aren't needed for uncomplicated lower UTI.",
    "A 28-day quinolone course is for prostatitis (14 days in NICE), not a lower UTI."
  ],
  key:"Lower UTI in men: send an MSU, then 7 days of trimethoprim or nitrofurantoin. Consider prostatitis or pyelonephritis if febrile or with perineal or loin pain.",
  ref:"NICE NG109 Urinary tract infection (lower): antimicrobial prescribing"
},
{
  topic:"Acute bacterial prostatitis",
  stem:"A 52-year-old man has 2 days of fever, rigors, perineal pain, dysuria and difficulty passing urine. DRE reveals an exquisitely tender, swollen, warm prostate. He is haemodynamically stable. He has no allergies.",
  lead:"According to NICE, what is the most appropriate antibiotic treatment?",
  options:[
    "Nitrofurantoin for 7 days",
    "Trimethoprim for 3 days",
    "Amoxicillin for 5 days",
    "Phenoxymethylpenicillin for 10 days",
    "Ciprofloxacin (or ofloxacin) for 14 days, after an MSU, with review of treatment duration"
  ],
  answer:4,
  explain:[
    "Acute bacterial prostatitis: fever, rigors, perineal, suprapubic or rectal pain, dysuria, frequency, and voiding difficulty or retention. A tender, swollen prostate on gentle DRE. It is usually caused by Gram-negative enterics (E. coli). Avoid prostatic massage.",
    "NICE NG110: offer an oral antibiotic for 14 days, then review (continue for a further 14 days or stop). First choice: ciprofloxacin or ofloxacin (consider MHRA safety warnings on fluoroquinolones), or trimethoprim if quinolones are unsuitable. Use IV antibiotics if severely unwell.",
    "Send an MSU for culture. Consider STI testing in younger men.",
    "Admit if there is sepsis or retention (suprapubic catheter preferred to urethral) or if the person can't take oral antibiotics.",
    "Complications: prostatic abscess (needs imaging and drainage), sepsis, and chronic prostatitis."
  ],
  why:[
    "Nitrofurantoin doesn't achieve adequate prostatic tissue levels.",
    "3 days is far too short.",
    "Amoxicillin has poor prostatic penetration and resistance is common.",
    "Penicillin V doesn't cover Gram-negative organisms.",
    ""
  ],
  key:"Acute bacterial prostatitis: oral ciprofloxacin or ofloxacin (or trimethoprim) for 14 days, then review. Nitrofurantoin doesn't penetrate the prostate. Admit if septic or in retention.",
  ref:"NICE NG110 Prostatitis (acute): antimicrobial prescribing"
},
{
  topic:"Urethral injury after pelvic fracture",
  stem:"A 28-year-old man is brought in after a motorbike crash with a pelvic fracture. He hasn't passed urine and has blood at the urethral meatus. DRE suggests a high-riding prostate. There is perineal 'butterfly' bruising.",
  lead:"What is the most appropriate approach to bladder drainage?",
  options:[
    "Insert a urethral catheter immediately",
    "Wait until he passes urine spontaneously",
    "Insert a three-way irrigation catheter",
    "Avoid blind urethral catheterisation; get urological input, a retrograde urethrogram, and a suprapubic catheter if needed",
    "Insert a nasogastric tube"
  ],
  answer:3,
  explain:[
    "Urethral injury is suggested by blood at the meatus, inability to void, perineal or scrotal bruising (butterfly), and a high-riding or impalpable prostate. It is associated with pelvic fractures (posterior urethra) or straddle injuries (anterior/bulbar urethra).",
    "Don't attempt blind urethral catheterisation, which can convert a partial tear into a complete one.",
    "Investigation: retrograde urethrogram. Get urological input. Insert a suprapubic catheter for bladder drainage if needed.",
    "Bladder injury (with or without urethral injury) is assessed by CT cystography. Intraperitoneal rupture needs surgical repair. Extraperitoneal rupture is usually managed with catheter drainage.",
    "Follow ATLS: haemorrhage control for pelvic fractures (a pelvic binder) takes priority."
  ],
  why:[
    "Blind urethral catheterisation risks worsening the injury.",
    "Retention needs drainage after assessment.",
    "An irrigation catheter is also a urethral catheter.",
    "",
    "An NG tube doesn't drain the bladder."
  ],
  key:"Blood at the meatus, high-riding prostate or perineal bruising after a pelvic fracture: no blind urethral catheter. Retrograde urethrogram, then suprapubic catheter.",
  ref:"ATLS; BAUS / EAU urological trauma guidelines"
},
{
  topic:"Fournier's gangrene",
  stem:"A 63-year-old man with poorly controlled type 2 diabetes (on empagliflozin) has 2 days of severe perineal and scrotal pain, swelling and fever. The scrotal skin is dusky with crepitus, and the pain is out of proportion to the visible findings. BP is 88/52 mmHg and lactate is 5.1 mmol/L.",
  lead:"What is the most appropriate management?",
  options:[
    "Oral flucloxacillin and outpatient review",
    "Scrotal ultrasound and review in 24 hours",
    "Sepsis resuscitation, broad-spectrum IV antibiotics and urgent surgical debridement",
    "Topical antifungal cream",
    "Increase empagliflozin to improve glucose control"
  ],
  answer:2,
  explain:[
    "Fournier's gangrene is necrotising fasciitis of the perineum, genitalia and perianal region. It is a polymicrobial (synergistic aerobic and anaerobic) infection with a high mortality.",
    "Risk factors: diabetes, immunosuppression, alcohol misuse, obesity, perianal or urogenital infection or trauma. MHRA has warned of an association with SGLT-2 inhibitors.",
    "Features: severe pain out of proportion to the signs, swelling, erythema progressing to dusky or necrotic skin, crepitus (subcutaneous gas), and systemic sepsis.",
    "Management: sepsis resuscitation, broad-spectrum IV antibiotics (per local guidance, often including anaerobic cover and clindamycin to reduce toxin production), and urgent radical surgical debridement, often repeated. Stop the SGLT-2 inhibitor.",
    "CT can show gas and extent, but mustn't delay surgery in obvious cases."
  ],
  why:[
    "Oral antibiotics and outpatient care are inadequate for this life-threatening infection.",
    "Delay increases mortality.",
    "",
    "This isn't a fungal infection.",
    "The SGLT-2 inhibitor should be stopped, not increased."
  ],
  key:"Perineal or scrotal pain out of proportion, crepitus and sepsis (diabetes, SGLT-2 inhibitor) means Fournier's gangrene: resuscitate, give broad IV antibiotics, and do urgent surgical debridement.",
  ref:"MHRA SGLT-2 inhibitor and Fournier's gangrene alert; BAUS guidance"
},
{
  topic:"Undescended testis",
  stem:"At the 6-week check, a baby boy born at term has an empty, underdeveloped right hemiscrotum. The right testis can't be palpated in the scrotum or inguinal canal. The left testis is normally descended. The penis is normal.",
  lead:"What is the most appropriate management?",
  options:[
    "Refer immediately for orchidopexy at 6 weeks",
    "Re-examine at around 3 months; if still undescended, refer to paediatric surgery or urology, aiming for orchidopexy at 6-12 months",
    "Reassure that no follow-up is needed",
    "Wait until puberty to see if it descends",
    "Start testosterone injections"
  ],
  answer:1,
  explain:[
    "Cryptorchidism affects about 3-5% of term boys (more in preterm boys). Many descend in the first 3 months.",
    "Review at the 6-8 week check and refer if the testis is still undescended at around 3 months (corrected age). Bilateral impalpable testes, or undescended testes with hypospadias, need urgent same-day or urgent review (possible disorder of sex development, e.g. congenital adrenal hyperplasia).",
    "Orchidopexy is recommended between 6 and 12 months (and by 18 months at the latest) to optimise fertility and allow testicular examination.",
    "Risks of an undescended testis: subfertility, testicular cancer (increased risk even after orchidopexy, so teach self-examination), torsion and inguinal hernia.",
    "Retractile testes (which can be brought down into the scrotum and stay) need monitoring but not surgery."
  ],
  why:[
    "Many descend by 3 months, so immediate surgery isn't indicated.",
    "",
    "An undescended testis needs follow-up and referral.",
    "Delay beyond 12-18 months reduces fertility and raises cancer risk.",
    "Hormonal treatment isn't recommended routinely."
  ],
  key:"Undescended testis: refer if not descended by about 3 months, with orchidopexy at 6-12 months. Bilateral impalpable testes or testes with hypospadias need urgent assessment (DSD).",
  ref:"NHS NIPE programme; BAPS/BAPU guidance on undescended testes"
},
{
  topic:"Hypospadias",
  stem:"A newborn boy has a urethral opening on the ventral surface of the penile shaft, a hooded dorsal foreskin, and mild ventral curvature of the penis. Both testes are in the scrotum. The parents ask about circumcision for religious reasons.",
  lead:"What is the most important advice?",
  options:[
    "Circumcise in the first week of life",
    "Surgery is never required",
    "This is caused by maternal infection",
    "Avoid circumcision, because the foreskin may be needed for surgical repair; refer to paediatric urology",
    "Arrange an immediate karyotype in all cases"
  ],
  answer:3,
  explain:[
    "Hypospadias is a congenital abnormality where the urethral meatus opens on the ventral surface of the penis (glanular, penile, scrotal or perineal). It is associated with a hooded foreskin and chordee (ventral curvature). It affects about 1 in 300 boys.",
    "Refer to paediatric urology. Surgical repair is usually done at around 6-18 months.",
    "Advise parents not to have the baby circumcised, because the foreskin is often used in the reconstruction.",
    "Hypospadias with undescended testes (especially bilateral) or ambiguous genitalia needs urgent assessment for a disorder of sex development (including congenital adrenal hyperplasia, karyotype).",
    "Epispadias (a dorsal meatus) is rarer and associated with bladder exstrophy."
  ],
  why:[
    "Circumcision should be avoided because the foreskin is used in repair.",
    "Most cases need surgical correction.",
    "It isn't caused by maternal infection.",
    "",
    "Karyotype is needed only when associated with undescended testes or ambiguous genitalia."
  ],
  key:"Hypospadias: ventral meatus, hooded foreskin and chordee. Don't circumcise (the foreskin is needed for repair). Repair at 6-18 months. With undescended testes, assess for DSD.",
  ref:"BAPU guidance on hypospadias"
},
{
  topic:"Assessing male LUTS: frequency-volume chart",
  stem:"A 70-year-old man complains of getting up 4 times a night to pass urine. Daytime frequency is mildly increased. He has no voiding symptoms. Urinalysis is normal and DRE is unremarkable.",
  lead:"Which is the most useful initial investigation?",
  options:[
    "Cystoscopy",
    "Urodynamic studies",
    "A frequency-volume chart (bladder diary) for at least 3 days",
    "CT KUB",
    "Prostate biopsy"
  ],
  answer:2,
  explain:[
    "NICE CG97: at initial assessment of men with LUTS, assess general medical history and medications, examine (abdomen, external genitalia, DRE), do urinalysis, and offer PSA counselling. For men with bothersome storage symptoms, ask them to complete a urinary frequency-volume chart.",
    "The frequency-volume chart shows voided volumes, frequency and the timing of voids. It identifies nocturnal polyuria (more than a third of the 24-hour urine output produced at night), reduced bladder capacity, or high fluid intake.",
    "Causes of nocturnal polyuria: heart failure, CKD, diabetes, high evening fluid, caffeine or alcohol intake, OSA, peripheral oedema and diuretics taken late.",
    "Management of nocturia: treat the cause, reduce evening fluids, time diuretics earlier in the day, and consider desmopressin (with sodium monitoring) for nocturnal polyuria if other treatments fail.",
    "Urodynamics are reserved for when invasive treatment is considered."
  ],
  why:[
    "Cystoscopy isn't a first-line investigation for nocturia.",
    "Urodynamics are a specialist test, not first-line.",
    "",
    "CT isn't indicated.",
    "Biopsy isn't indicated with a normal DRE and no PSA concern."
  ],
  key:"Nocturia or storage LUTS: frequency-volume chart for 3 days. Nocturnal polyuria (more than a third of 24-hour output at night) points to heart failure, CKD, OSA or diabetes.",
  ref:"NICE CG97 Lower urinary tract symptoms in men"
},
{
  topic:"Ureteric stone: medical expulsive therapy",
  stem:"A 38-year-old man has a 6 mm stone in the distal left ureter on CT KUB. His pain is controlled with an NSAID, he is afebrile, his renal function is normal, and he has two functioning kidneys.",
  lead:"According to NICE, what is the most appropriate management?",
  options:[
    "Emergency nephrostomy",
    "An alpha blocker (e.g. tamsulosin) to aid stone passage, with analgesia and follow-up imaging",
    "Antispasmodic (hyoscine butylbromide)",
    "Immediate percutaneous nephrolithotomy",
    "Increase fluids to 5 L a day only"
  ],
  answer:1,
  explain:[
    "NICE NG118: consider an alpha blocker (medical expulsive therapy) for people with distal ureteric stones below 10 mm.",
    "Stones below 5 mm often pass spontaneously. The chance of passage falls with increasing size and more proximal position.",
    "Consider surgical treatment (ureteroscopy or shockwave lithotripsy) for ureteric stones below 20 mm if pain persists, the stone is unlikely to pass, or there are complications. Treat within 48 hours of diagnosis if pain is ongoing and not tolerated, or the stone is unlikely to pass.",
    "Emergency decompression (nephrostomy or stent) for obstruction with infection, AKI, or an obstructed solitary kidney.",
    "Analgesia: NSAIDs first-line. Don't offer antispasmodics."
  ],
  why:[
    "There is no infection or AKI, so decompression isn't needed.",
    "",
    "NICE says not to offer antispasmodics for renal colic.",
    "PCNL is for large renal stones.",
    "Excessive fluid isn't recommended for acute colic."
  ],
  key:"Distal ureteric stone below 10 mm: an alpha blocker (tamsulosin) aids passage, with NSAIDs for pain. Decompress urgently if infected or obstructing a solitary kidney.",
  ref:"NICE NG118 Renal and ureteric stones: assessment and management"
},
{
  topic:"Preventing recurrent calcium stones",
  stem:"A 45-year-old man has had two episodes of calcium oxalate kidney stones. His serum calcium is normal. He drinks about 1 litre of fluid a day and eats a high-salt diet. He asks how to prevent further stones.",
  lead:"What is the most appropriate advice?",
  options:[
    "Drink 2.5-3 litres of water a day (adding fresh lemon juice), reduce salt, and maintain normal dietary calcium",
    "Strictly restrict dietary calcium",
    "Take high-dose vitamin C supplements",
    "Drink fizzy colas to increase fluid intake",
    "Take calcium supplements without meals"
  ],
  answer:0,
  explain:[
    "NICE NG118: advise adults with renal or ureteric stones to drink 2.5-3 litres of water a day, spread through the day, aiming for clear urine. Add fresh lemon juice (citrate inhibits stone formation). Avoid carbonated drinks.",
    "Advise adults with stones to maintain a normal daily calcium intake (700-1,200 mg). Restricting dietary calcium increases oxalate absorption and stone risk. Reduce salt to 6 g a day or less.",
    "Consider potassium citrate for recurrent calcium oxalate stones with hypocitraturia, and a thiazide diuretic for recurrent calcium stones with hypercalciuria (after specialist assessment).",
    "Measure serum calcium for all people with stones (to look for hyperparathyroidism). Stone analysis guides prevention.",
    "Avoid high-dose vitamin C supplements (metabolised to oxalate)."
  ],
  why:[
    "",
    "Calcium restriction increases oxalate absorption and stone risk.",
    "High-dose vitamin C increases urinary oxalate.",
    "Carbonated drinks (especially colas) should be avoided.",
    "Calcium supplements without meals increase stone risk."
  ],
  key:"Preventing calcium stones: drink 2.5-3 L of water a day with lemon, keep normal dietary calcium, reduce salt, and avoid vitamin C excess and colas. Check serum calcium.",
  ref:"NICE NG118 Renal and ureteric stones"
},
{
  topic:"Physiological phimosis in a child",
  stem:"A 3-year-old boy's mother is concerned that his foreskin won't retract. The foreskin balloons slightly when he passes urine, but he passes a good stream, has no pain, and has had no infections. The foreskin looks healthy, with no scarring.",
  lead:"What is the most appropriate advice?",
  options:[
    "Refer urgently for circumcision",
    "Forcibly retract the foreskin daily",
    "Start long-term antibiotics",
    "Arrange a renal ultrasound",
    "Reassure: a non-retractile foreskin is normal at this age; avoid forcible retraction"
  ],
  answer:4,
  explain:[
    "Physiological phimosis: the foreskin is normally non-retractile at birth, and separates gradually during childhood. By age 10, most foreskins are retractable, and nearly all by adolescence. Ballooning during voiding is common and harmless.",
    "Advise against forcible retraction, which causes tears, scarring and pathological phimosis.",
    "Pathological phimosis: a scarred, white, fibrous preputial ring, often from lichen sclerosus (balanitis xerotica obliterans). It needs referral (topical steroids or circumcision).",
    "Refer if there are recurrent balanoposthitis, recurrent UTIs, urinary obstruction, or pathological phimosis.",
    "Topical steroid cream can help a tight non-scarred foreskin in older children with symptoms."
  ],
  why:[
    "There is no indication for circumcision.",
    "Forcible retraction causes scarring.",
    "There is no infection.",
    "There is no indication for imaging.",
    ""
  ],
  key:"Non-retractile foreskin in a young child is physiological. Reassure and don't forcibly retract. Refer for scarring (BXO), recurrent infection or obstruction.",
  ref:"BAPU / NICE CKS Balanitis and foreskin problems"
}
]);
