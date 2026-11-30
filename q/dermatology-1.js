addBatch("Dermatology", [
{
  topic:"Melanoma: weighted 7-point checklist",
  stem:"A 47-year-old woman has a pigmented lesion on her calf that she says has grown over 3 months. It is 6 mm across with an irregular outline but a uniform brown colour. It isn't itchy, inflamed or bleeding.",
  lead:"What is the weighted 7-point checklist score, and what is the most appropriate action?",
  options:[
    "Score 2; routine dermatology referral",
    "Score 4; refer on a suspected cancer pathway for melanoma",
    "Score 1; reassure",
    "Score 3; excise in primary care",
    "Score 5; photograph and review in 6 months"
  ],
  answer:1,
  explain:[
    "Weighted 7-point checklist (NICE NG12). Major features score 2 points each: change in size, irregular shape, irregular colour. Minor features score 1 point each: largest diameter 7 mm or more, inflammation, oozing, change in sensation.",
    "Here: change in size (2) plus irregular shape (2) gives 4. A score of 3 or more means a suspected cancer pathway referral for melanoma.",
    "Also refer on a suspected cancer pathway if dermoscopy suggests melanoma. Consider it for lesions suggesting nodular melanoma (often raised, firm, may be amelanotic, and grow quickly).",
    "Don't excise suspected melanoma in primary care. Specialist excision with appropriate margins is needed for accurate staging (Breslow thickness).",
    "ABCDE is also used: Asymmetry, Border irregularity, Colour variation, Diameter over 6 mm, Evolution."
  ],
  why:[
    "The score is miscalculated and routine referral is too slow.",
    "",
    "The score is miscalculated and reassurance is unsafe.",
    "The score is miscalculated, and suspected melanoma shouldn't be excised in primary care.",
    "The score is miscalculated and monitoring delays diagnosis."
  ],
  key:"7-point checklist: change in size, shape or colour score 2 each; diameter 7 mm or more, inflammation, oozing or altered sensation score 1 each. A score of 3 or more means a suspected cancer pathway referral.",
  ref:"NICE NG12 Suspected cancer: recognition and referral (skin cancers)"
},
{
  topic:"Basal cell carcinoma: referral",
  stem:"A 76-year-old retired farmer has a slowly growing, pearly nodule with rolled edges and fine surface telangiectasia on his upper back. It has been present for a year and occasionally bleeds. There is no other concerning lesion.",
  lead:"According to NICE, what is the most appropriate referral?",
  options:[
    "Suspected cancer pathway referral within 2 weeks",
    "No referral; reassure",
    "Emergency same-day referral",
    "Non-urgent (routine) referral",
    "Start topical steroid and review"
  ],
  answer:3,
  explain:[
    "Basal cell carcinoma (BCC) is the commonest skin cancer. It is slow-growing, locally invasive and rarely metastasises. Features: a pearly nodule with rolled edges, telangiectasia, and central ulceration ('rodent ulcer').",
    "NICE NG12: consider a non-urgent referral for a lesion suspicious of BCC. Consider a suspected cancer pathway referral only if a delay could have a significant impact because of site or size (e.g. near the eye or nose).",
    "Treatment options: surgical excision (standard), Mohs micrographic surgery (high-risk facial sites or recurrence), curettage, cryotherapy, topical imiquimod or 5-fluorouracil (superficial BCC), photodynamic therapy, and radiotherapy.",
    "Risk factors: UV exposure, fair skin, older age, immunosuppression and previous BCC.",
    "Advise sun protection and skin self-examination."
  ],
  why:[
    "Suspected cancer pathway referral is only for BCC where site or size makes delay harmful.",
    "This lesion needs referral and treatment.",
    "BCC isn't an emergency.",
    "",
    "Steroid treatment is inappropriate and delays diagnosis."
  ],
  key:"Suspected BCC: non-urgent referral. Use a suspected cancer pathway only if site or size means a delay matters (e.g. periocular).",
  ref:"NICE NG12 Suspected cancer: recognition and referral (skin cancers)"
},
{
  topic:"Cutaneous squamous cell carcinoma",
  stem:"An 81-year-old man who had a kidney transplant 12 years ago has a rapidly growing, tender, keratotic nodule on the back of his hand that has appeared over 6 weeks. It has a crusted, ulcerated centre.",
  lead:"What is the most appropriate management?",
  options:[
    "Consider a suspected cancer pathway referral for squamous cell carcinoma",
    "Routine referral in 6 months",
    "Cryotherapy in primary care without histology",
    "Topical antifungal",
    "Reassure, as this is a seborrhoeic keratosis"
  ],
  answer:0,
  explain:[
    "Cutaneous squamous cell carcinoma (cSCC) presents as a growing, keratotic or crusted nodule, often tender, on sun-exposed skin. It can arise from actinic keratoses or Bowen's disease, and it can metastasise (to lymph nodes).",
    "NICE NG12: consider a suspected cancer pathway referral for a skin lesion that raises suspicion of SCC.",
    "Organ transplant recipients on long-term immunosuppression have a markedly increased risk of cSCC (up to 65-250 times), which is often more aggressive. They need regular skin surveillance.",
    "Treatment: surgical excision with clear margins (with histology). Radiotherapy is an alternative. Examine the regional lymph nodes.",
    "Keratoacanthoma looks similar (rapidly growing with a central keratin plug) but is usually treated as SCC because it is hard to distinguish."
  ],
  why:[
    "",
    "Delay is inappropriate for a rapidly growing suspected SCC, especially with immunosuppression.",
    "Destructive treatment without histology risks missing invasive cancer.",
    "This isn't a fungal infection.",
    "Seborrhoeic keratoses are 'stuck-on', waxy, warty lesions that don't grow rapidly or ulcerate."
  ],
  key:"A rapidly growing, tender, keratotic or ulcerated lesion on sun-damaged skin (especially in a transplant recipient) suggests SCC: consider a suspected cancer pathway referral.",
  ref:"NICE NG12 Suspected cancer (skin); BAD guidelines for cutaneous SCC"
},
{
  topic:"Actinic keratoses: treatment",
  stem:"A 72-year-old man has several rough, scaly, pink patches on his bald scalp and forehead that are easier to feel than to see. They aren't indurated, tender or rapidly growing. Examination shows extensive sun damage.",
  lead:"What is the most appropriate treatment?",
  options:[
    "Oral methotrexate",
    "Suspected cancer pathway referral",
    "Wide local excision of every lesion",
    "Potent topical corticosteroid",
    "Sun protection advice plus field treatment, e.g. topical 5-fluorouracil cream (or diclofenac gel for mild lesions)"
  ],
  answer:4,
  explain:[
    "Actinic (solar) keratoses are premalignant, rough, scaly lesions on chronically sun-exposed skin. A small proportion progress to SCC.",
    "Management (BAD guidance): sun protection, and treatment for symptomatic or cosmetically troublesome lesions or field change. Options include topical 5-fluorouracil (e.g. twice daily for 3-4 weeks, which causes an expected inflammatory reaction), diclofenac 3% gel (mild lesions), imiquimod, cryotherapy for isolated lesions, and photodynamic therapy.",
    "Mild, asymptomatic actinic keratoses can be left untreated with sun protection and monitoring.",
    "Refer if a lesion becomes thickened, tender, indurated, bleeds or grows rapidly, which suggests SCC.",
    "Warn that 5-FU makes the skin red and sore before healing."
  ],
  why:[
    "Systemic treatment isn't indicated for actinic keratoses.",
    "Typical actinic keratoses without suspicious features don't need a suspected cancer referral.",
    "Field change is treated topically. Surgery is for suspicious lesions.",
    "Steroids don't treat actinic keratoses.",
    ""
  ],
  key:"Actinic keratoses: sun protection plus field treatment (topical 5-FU, diclofenac gel, imiquimod) or cryotherapy for single lesions. Refer if indurated, tender or growing (possible SCC).",
  ref:"British Association of Dermatologists guidelines for actinic keratosis (2017)"
},
{
  topic:"Acne: first-line for mild to moderate acne",
  stem:"A 16-year-old girl has open and closed comedones with a few inflammatory papules on her forehead and cheeks. There are no nodules, cysts or scars. She isn't pregnant and isn't sexually active.",
  lead:"According to NICE, what is the most appropriate first-line treatment?",
  options:[
    "Oral lymecycline alone",
    "Oral isotretinoin",
    "A 12-week course of a topical fixed combination, e.g. adapalene with benzoyl peroxide",
    "Topical clindamycin alone",
    "Oral prednisolone"
  ],
  answer:2,
  explain:[
    "NICE NG198: offer a 12-week course of one of these first-line options for any acne. Topical adapalene with topical benzoyl peroxide (fixed combination). Topical tretinoin with topical clindamycin (fixed combination). Or topical benzoyl peroxide with topical clindamycin (fixed combination) for mild to moderate acne.",
    "For moderate to severe acne, options also include topical adapalene with benzoyl peroxide plus oral lymecycline or doxycycline, or topical azelaic acid plus an oral tetracycline.",
    "Don't use monotherapy with a topical antibiotic, an oral antibiotic, or a topical and oral antibiotic together, because of resistance.",
    "Topical retinoids and oral tetracyclines are contraindicated in pregnancy and when planning pregnancy. Benzoyl peroxide can bleach fabrics and hair.",
    "Review at 12 weeks. Refer to a consultant dermatologist-led team for acne conglobata, nodular acne, scarring, diagnostic uncertainty, failure of 2 courses, or persistent psychological distress. Acne fulminans needs urgent same-day referral."
  ],
  why:[
    "Oral antibiotic monotherapy isn't recommended.",
    "Isotretinoin is for severe acne via specialist care.",
    "",
    "Topical antibiotic monotherapy promotes resistance.",
    "Steroids aren't a treatment for acne."
  ],
  key:"Acne first-line (NICE NG198): 12-week course of a topical fixed combination (adapalene with BPO, tretinoin with clindamycin, or BPO with clindamycin). Never use an antibiotic alone.",
  ref:"NICE NG198 Acne vulgaris: management (2021)"
},
{
  topic:"Acne: moderate to severe",
  stem:"A 19-year-old man has many inflammatory papules and pustules on his face, chest and back, with a few small nodules. He has early ice-pick scarring. He has used over-the-counter benzoyl peroxide without benefit.",
  lead:"According to NICE, what is the most appropriate management?",
  options:[
    "Topical adapalene with benzoyl peroxide plus oral lymecycline or doxycycline for 12 weeks, and refer to a consultant dermatologist-led team because of scarring",
    "Oral lymecycline alone for 6 months",
    "Topical erythromycin alone",
    "Topical steroid",
    "Reassure, as it will settle after adolescence"
  ],
  answer:0,
  explain:[
    "NICE NG198: options for moderate to severe acne include a fixed combination of topical adapalene with topical benzoyl peroxide plus either oral lymecycline or oral doxycycline. Always combine an oral antibiotic with a topical non-antibiotic agent (benzoyl peroxide or a retinoid).",
    "Oral antibiotics should be used for up to 6 months only if needed, reviewing at 12 weeks.",
    "Refer to a consultant dermatologist-led team if there is acne conglobata, nodular acne, scarring or persistent pigmentary changes, diagnostic uncertainty, failure of 2 courses (including oral antibiotic for moderate to severe acne), or distress. Specialists may consider oral isotretinoin.",
    "Scarring is an indication to refer early, because scarring is permanent.",
    "Maintenance after clearance: topical adapalene, azelaic acid or benzoyl peroxide."
  ],
  why:[
    "",
    "Oral antibiotic monotherapy isn't recommended.",
    "Topical antibiotic monotherapy encourages resistance and is inadequate here.",
    "Steroids worsen acne.",
    "Active acne with scarring needs treatment and referral."
  ],
  key:"Moderate to severe acne: topical adapalene with BPO plus oral lymecycline or doxycycline (review at 12 weeks). Refer if there is scarring, nodules or treatment failure.",
  ref:"NICE NG198 Acne vulgaris: management (2021)"
},
{
  topic:"Oral isotretinoin: safety requirements",
  stem:"A 17-year-old girl with severe nodular acne is being considered for oral isotretinoin by a consultant dermatologist. She has a history of low mood.",
  lead:"Which is required before and during treatment?",
  options:[
    "Monthly chest X-ray",
    "Concurrent tetracycline to speed response",
    "Pregnancy prevention programme (effective contraception and regular pregnancy tests), plus assessment and monitoring of mental health, with agreement of two independent prescribers because she is under 18",
    "Routine HbA1c every month",
    "No monitoring is required"
  ],
  answer:2,
  explain:[
    "Oral isotretinoin is highly teratogenic. Women and girls of childbearing potential must follow the pregnancy prevention programme: effective contraception from 1 month before until 1 month after treatment, and pregnancy testing before, during (monthly) and after treatment.",
    "MHRA (2023) additional measures: assess and monitor mental health and sexual function before and during treatment (risks of depression, suicidal ideation, and sexual dysfunction). For people under 18, two independent prescribers must agree to start treatment.",
    "Monitoring: LFTs and fasting lipids before and during treatment.",
    "Avoid tetracyclines (risk of benign intracranial hypertension) and vitamin A supplements.",
    "Common side effects: dry lips and skin, nosebleeds, myalgia, and photosensitivity."
  ],
  why:[
    "Chest X-ray monitoring isn't needed.",
    "Tetracyclines with isotretinoin risk idiopathic intracranial hypertension.",
    "",
    "HbA1c isn't routinely monitored. Lipids and LFTs are.",
    "Isotretinoin needs strict monitoring."
  ],
  key:"Isotretinoin: pregnancy prevention programme, mental health and sexual function monitoring (MHRA 2023), two prescribers if under 18, LFTs and lipids. Avoid tetracyclines.",
  ref:"MHRA isotretinoin safety measures (2023); NICE NG198"
},
{
  topic:"Rosacea: papulopustular",
  stem:"A 45-year-old woman has persistent central facial redness with flushing triggered by alcohol and hot drinks. Over the past few months she has developed inflammatory papules and pustules on her cheeks and nose. There are no comedones.",
  lead:"What is the most appropriate first-line treatment for the papules and pustules?",
  options:[
    "Potent topical corticosteroid",
    "Topical benzoyl peroxide with adapalene",
    "Oral isotretinoin as first-line",
    "Topical clindamycin alone",
    "Topical ivermectin cream (or azelaic acid or metronidazole), with trigger avoidance and sun protection"
  ],
  answer:4,
  explain:[
    "Rosacea is a chronic facial inflammatory condition in adults: flushing, persistent erythema, telangiectasia, papules and pustules (without comedones), phymatous changes (rhinophyma) and ocular involvement (blepharitis, conjunctivitis, keratitis).",
    "Mild to moderate papulopustular rosacea: topical ivermectin 1% once daily (often most effective), or topical azelaic acid or metronidazole.",
    "Moderate to severe: add an oral tetracycline (e.g. doxycycline 40 mg modified-release or lymecycline).",
    "Persistent erythema: topical brimonidine (temporary effect). Telangiectasia: laser or IPL.",
    "Avoid triggers (alcohol, spicy food, heat, sunlight), use SPF 30 or above, and avoid topical steroids (which worsen rosacea). Ocular symptoms need ophthalmology if keratitis is suspected."
  ],
  why:[
    "Topical steroids worsen rosacea and cause steroid-induced rosacea.",
    "Acne treatments are irritant and not first-line for rosacea.",
    "Isotretinoin is a specialist option for refractory disease.",
    "Topical antibiotic monotherapy isn't the first-line rosacea treatment.",
    ""
  ],
  key:"Papulopustular rosacea: topical ivermectin (or azelaic acid or metronidazole), adding oral doxycycline if moderate to severe. Avoid topical steroids, and use sun protection.",
  ref:"Primary Care Dermatology Society / BAD rosacea guidance"
},
{
  topic:"Plaque psoriasis: first-line topical treatment",
  stem:"A 34-year-old man has well-demarcated, red, scaly plaques on his elbows, knees and lower back covering about 4% of his body surface area. He has been using emollients only.",
  lead:"According to NICE, what is the most appropriate first-line active treatment for his trunk and limbs?",
  options:[
    "Oral methotrexate",
    "Very potent corticosteroid (clobetasol) twice daily continuously",
    "Oral prednisolone",
    "Potent corticosteroid once daily plus vitamin D analogue (e.g. calcipotriol) once daily, applied separately (one in the morning, the other in the evening) for up to 4 weeks",
    "Coal tar shampoo alone"
  ],
  answer:3,
  explain:[
    "NICE CG153: for trunk and limb psoriasis, offer a potent corticosteroid once daily plus a vitamin D or vitamin D analogue once daily (applied separately, one in the morning and the other in the evening) for up to 4 weeks as initial treatment.",
    "If there is no improvement after 8 weeks, offer a vitamin D analogue twice daily. If no improvement after a further 8-12 weeks, offer a potent corticosteroid twice daily for up to 4 weeks, or a coal tar preparation. A combined product (calcipotriol with betamethasone) once daily is an option.",
    "Allow a 4-week break between courses of potent or very potent corticosteroids. Avoid very potent steroids on the face, flexures and genitals.",
    "Scalp: potent corticosteroid for up to 4 weeks. Face, flexures and genitals: short-term mild or moderate corticosteroid.",
    "Avoid stopping oral steroids abruptly in people with psoriasis (risk of erythrodermic or pustular flare). Systemic steroids aren't used. Assess for psoriatic arthritis (PEST) and cardiovascular risk."
  ],
  why:[
    "Systemic therapy is for extensive or refractory disease.",
    "Continuous very potent steroids cause atrophy, tachyphylaxis and rebound.",
    "Systemic steroids can provoke unstable or pustular psoriasis on withdrawal.",
    "",
    "Coal tar shampoo is for scalp disease, not trunk and limb plaques first-line."
  ],
  key:"Trunk and limb plaque psoriasis: potent corticosteroid plus vitamin D analogue, each once daily at separate times, for up to 4 weeks. Screen for psoriatic arthritis (PEST).",
  ref:"NICE CG153 Psoriasis: assessment and management"
},
{
  topic:"Guttate psoriasis",
  stem:"A 15-year-old girl has a sudden eruption of many small (5-10 mm) scaly pink 'raindrop' papules over her trunk and proximal limbs. It appeared 2 weeks after a severe sore throat. Her mother has plaque psoriasis.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Pityriasis rosea",
    "Guttate psoriasis",
    "Secondary syphilis",
    "Tinea corporis",
    "Discoid eczema"
  ],
  answer:1,
  explain:[
    "Guttate psoriasis is an acute eruption of small, 'drop-like', scaly papules over the trunk and limbs. It typically occurs in children and young adults, 2-4 weeks after a streptococcal throat infection.",
    "It often resolves spontaneously within 3-4 months, but some people go on to develop chronic plaque psoriasis.",
    "Treatment: emollients and topical treatments (vitamin D analogue, or a mild-moderate steroid) if symptomatic. Narrowband UVB phototherapy if widespread or persistent.",
    "Pityriasis rosea begins with a single herald patch followed by oval lesions along skin cleavage lines in a 'Christmas tree' pattern, without a preceding sore throat.",
    "Check a throat swab or ASO titre if streptococcal infection is ongoing."
  ],
  why:[
    "Pityriasis rosea has a herald patch and a Christmas-tree distribution.",
    "",
    "Secondary syphilis often involves the palms and soles, with systemic features and a sexual history.",
    "Tinea causes annular lesions with central clearing, usually few in number.",
    "Discoid eczema causes coin-shaped, itchy, crusted plaques, not raindrop papules after a sore throat."
  ],
  key:"Raindrop scaly papules 2-4 weeks after a streptococcal sore throat in a young person means guttate psoriasis. It often self-resolves, and UVB helps if extensive.",
  ref:"NICE CG153 Psoriasis; BAD patient information on guttate psoriasis"
},
{
  topic:"Psoriasis: systemic therapy",
  stem:"A 41-year-old woman has extensive plaque psoriasis (PASI 14, DLQI 15). Optimised topical therapy failed, and a course of narrowband UVB phototherapy gave only brief benefit. She has normal liver function, drinks little alcohol, and isn't planning a pregnancy.",
  lead:"According to NICE, what is the most appropriate next treatment?",
  options:[
    "Oral prednisolone",
    "Adalimumab as the next step before any conventional systemic drug",
    "Further courses of very potent topical steroid",
    "Oral antibiotics",
    "Methotrexate"
  ],
  answer:4,
  explain:[
    "NICE CG153: offer systemic non-biological therapy if psoriasis can't be controlled with topical therapy and it is extensive, or localised with significant distress or functional impairment, or phototherapy has failed or relapsed rapidly.",
    "Methotrexate is the first-choice systemic agent (ciclosporin for rapid control or women planning conception). Give folic acid, and monitor FBC, LFTs and U&E. Methotrexate is teratogenic, and contraception is required.",
    "Biologics (TNF, IL-17, IL-23 inhibitors) are for severe psoriasis (PASI 10 or more and DLQI over 10) that hasn't responded to, can't tolerate, or is contraindicated with systemic non-biological therapy and phototherapy, under NICE technology appraisals.",
    "Apremilast or dimethyl fumarate are other options per technology appraisals.",
    "Psoriasis is associated with cardiovascular disease, depression and psoriatic arthritis, so assess comorbidities."
  ],
  why:[
    "Systemic steroids can trigger pustular or erythrodermic flares and aren't used.",
    "Biologics usually follow conventional systemic therapy under NICE technology appraisals.",
    "Topical therapy has already failed. Continued very potent steroid causes harm.",
    "Antibiotics don't treat plaque psoriasis.",
    ""
  ],
  key:"Extensive psoriasis failing topical treatment and phototherapy: methotrexate first-line systemic (ciclosporin if rapid control is needed). Biologics come after conventional systemic therapy.",
  ref:"NICE CG153 Psoriasis: assessment and management"
},
{
  topic:"Atopic eczema in a child: topical steroid potency",
  stem:"A 4-year-old boy has atopic eczema with areas of dry, red, excoriated skin with some thickening on his trunk and in his elbow and knee creases. He uses an emollient. His sleep is disturbed by itching. There are no signs of infection.",
  lead:"What is the most appropriate treatment for the flare on his trunk and limb flexures?",
  options:[
    "Hydrocortisone 1% only",
    "A moderate-potency topical corticosteroid (e.g. clobetasone butyrate 0.05%) for 7-14 days, with continued liberal emollients",
    "Very potent topical corticosteroid (clobetasol)",
    "Oral prednisolone",
    "Stop emollients during the flare"
  ],
  answer:1,
  explain:[
    "NICE CG57: use a stepped approach, tailoring the topical steroid potency to severity. Mild eczema: mild potency (hydrocortisone 1%). Moderate eczema: moderate potency (clobetasone butyrate). Severe eczema: potent (betamethasone valerate). Use mild potency for the face and neck, except for short courses in severe flares.",
    "Don't use very potent steroids in children without specialist advice.",
    "Continue emollients liberally and frequently, including during flares. Leave a gap between applying the emollient and the steroid.",
    "Apply steroids once or twice daily to active areas until they settle (usually 7-14 days). Use the 'fingertip unit' to guide quantity. Consider 'weekend therapy' for frequent flares.",
    "Look for infection (Staph aureus, which needs flucloxacillin if widespread; eczema herpeticum is an emergency) and triggers. Second-line: topical calcineurin inhibitors (tacrolimus) for facial or steroid-sparing use, specialist."
  ],
  why:[
    "Mild potency is for mild eczema or the face. This flare is moderate.",
    "",
    "Very potent steroids aren't used in children without specialist advice.",
    "Systemic steroids aren't routine treatment for childhood eczema.",
    "Emollients should continue throughout flares."
  ],
  key:"Childhood eczema: match steroid potency to severity (mild hydrocortisone, moderate clobetasone, severe betamethasone), use mild on the face, and continue emollients generously.",
  ref:"NICE CG57 Atopic eczema in under 12s: diagnosis and management"
},
{
  topic:"Eczema herpeticum",
  stem:"A 6-year-old girl with atopic eczema has a rapidly worsening painful rash over 2 days. She has clusters of punched-out, crusted erosions and some monomorphic vesicles on her face and neck. She has a temperature of 38.5°C and is miserable.",
  lead:"What is the most appropriate management?",
  options:[
    "Increase the topical steroid potency",
    "Oral flucloxacillin and review in 1 week",
    "Topical fusidic acid",
    "Start aciclovir immediately and refer the same day to dermatology (and urgently to ophthalmology if the eye area is involved)",
    "Reassure, as this is impetigo"
  ],
  answer:3,
  explain:[
    "Eczema herpeticum is widespread herpes simplex infection in eczematous skin: painful, rapidly spreading clustered vesicles and punched-out erosions, with fever and malaise. It is a dermatological emergency.",
    "NICE CG57: if eczema herpeticum is suspected, start systemic aciclovir immediately (oral, or IV if severe) and refer for same-day specialist dermatological advice. Lesions around the eyes need same-day ophthalmology review.",
    "Children who are very unwell may need admission for IV aciclovir.",
    "Secondary bacterial infection may coexist and may need antibiotics too.",
    "Avoid potent topical steroids on the affected areas until the infection is controlled."
  ],
  why:[
    "Stronger steroids may worsen viral spread.",
    "Antibiotics alone don't treat HSV, and delay is dangerous.",
    "Topical antibiotics don't treat HSV.",
    "",
    "Punched-out erosions with fever in eczema suggest HSV, not simple impetigo."
  ],
  key:"Eczema herpeticum (painful punched-out erosions, vesicles and fever in eczema): start aciclovir immediately, same-day dermatology, and ophthalmology if periocular.",
  ref:"NICE CG57 Atopic eczema in under 12s"
},
{
  topic:"Localised impetigo",
  stem:"A 5-year-old boy has a few golden-crusted lesions around his nose and mouth that appeared over 3 days. He is otherwise well, with no fever, and the lesions are localised.",
  lead:"According to NICE, what is the most appropriate first-line treatment?",
  options:[
    "Oral flucloxacillin for 7 days",
    "Topical mupirocin as first-line",
    "Hydrogen peroxide 1% cream for 5 days",
    "Oral aciclovir",
    "Topical hydrocortisone"
  ],
  answer:2,
  explain:[
    "Impetigo is a superficial bacterial skin infection (Staphylococcus aureus or Streptococcus pyogenes) with golden-crusted lesions (non-bullous) or flaccid bullae (bullous).",
    "NICE NG153: for localised non-bullous impetigo in people who aren't systemically unwell or at high risk of complications, offer hydrogen peroxide 1% cream (2-3 times a day for 5 days).",
    "If hydrogen peroxide is unsuitable, offer a short course of topical fusidic acid (5 days). Reserve mupirocin for fusidic acid resistance.",
    "Widespread non-bullous impetigo: topical or oral antibiotic (flucloxacillin, or clarithromycin if penicillin-allergic) for 5 days. Bullous impetigo or systemically unwell: oral flucloxacillin.",
    "Hygiene advice: avoid sharing towels. Exclude from school or nursery until the lesions are crusted and healed, or 48 hours after starting antibiotics."
  ],
  why:[
    "Oral antibiotics are for widespread or bullous impetigo or systemically unwell patients.",
    "Mupirocin is reserved for fusidic acid resistance.",
    "",
    "Aciclovir treats HSV, not bacterial impetigo.",
    "Steroids may worsen infection."
  ],
  key:"Localised non-bullous impetigo: hydrogen peroxide 1% cream for 5 days, then topical fusidic acid if unsuitable. Widespread or bullous impetigo: oral flucloxacillin.",
  ref:"NICE NG153 Impetigo: antimicrobial prescribing (2020)"
},
{
  topic:"Scabies: treatment",
  stem:"A 24-year-old student has 3 weeks of intense itching, worse at night. There are burrows in the finger webs and papules on his wrists, waist and genitals. His flatmate has similar itching.",
  lead:"What is the most appropriate management?",
  options:[
    "Permethrin 5% cream applied to the whole body (including the scalp, face, neck and ears in some groups) for 8-12 hours, repeated after 7 days, treating all household and close contacts at the same time",
    "Potent topical steroid",
    "Oral antihistamine only",
    "Permethrin applied only to the itchy areas, once",
    "Oral flucloxacillin"
  ],
  answer:0,
  explain:[
    "Scabies is caused by the mite Sarcoptes scabiei. Itch (often worse at night) is a hypersensitivity reaction starting 3-6 weeks after first infestation (sooner with reinfestation). Burrows are seen in the finger webs, wrists, axillae, waist, genitals and feet.",
    "Treatment: permethrin 5% cream to the whole body (from the neck down in adults, including under nails and the genitals; include the scalp, face, neck and ears in children under 2, older people and immunocompromised people). Leave for 8-12 hours, then wash off. Repeat after 7 days. Malathion 0.5% is an alternative.",
    "Treat all household members and close contacts at the same time, even if asymptomatic. Wash clothing and bedding at 50°C or above, or seal in bags for 72 hours.",
    "Itch may persist for up to 4-6 weeks after successful treatment (use antihistamines or crotamiton).",
    "Crusted (Norwegian) scabies in immunocompromised people is highly contagious and needs specialist care (often oral ivermectin)."
  ],
  why:[
    "",
    "Steroids may mask and worsen infestation.",
    "Antihistamines relieve itch but don't eradicate mites.",
    "Treatment must be whole-body and repeated.",
    "Antibiotics are only for secondary bacterial infection."
  ],
  key:"Scabies: permethrin 5% to the whole body, repeated after 7 days, treating all contacts simultaneously. Wash bedding hot. Itch can last 4-6 weeks.",
  ref:"NICE CKS Scabies; UKHSA scabies guidance"
},
{
  topic:"Fungal nail infection",
  stem:"A 58-year-old man has thickened, yellow, crumbly toenails affecting several toes over 2 years. They are uncomfortable when walking, and he wants treatment. He has type 2 diabetes. LFTs are normal.",
  lead:"What is the most appropriate next step before starting treatment?",
  options:[
    "Start oral terbinafine without testing",
    "Topical steroid cream",
    "Refer for nail avulsion",
    "Send nail clippings (and scrapings) for microscopy and culture to confirm a fungal infection",
    "Oral fluconazole without testing"
  ],
  answer:3,
  explain:[
    "Onychomycosis is usually caused by dermatophytes (Trichophyton rubrum). Nail changes can mimic psoriasis, trauma and lichen planus.",
    "Confirm infection with nail clippings for microscopy and culture before starting oral antifungals, because treatment is long and has side effects.",
    "Dermatophyte onychomycosis: oral terbinafine 250 mg daily (6 weeks to 3 months for fingernails, 3-6 months for toenails). Check LFTs. Itraconazole (pulsed) is an alternative or used for Candida infection.",
    "Topical amorolfine nail lacquer is used for mild, superficial infection limited to the distal part of the nail (affecting 1-2 nails).",
    "Treatment is worthwhile in diabetes to reduce the risk of cellulitis and foot complications. The nails take 12-18 months to look normal."
  ],
  why:[
    "Microscopy and culture should confirm infection before prolonged systemic treatment.",
    "Steroids don't treat fungal infection.",
    "Surgery isn't first-line.",
    "",
    "Testing should come first, and fluconazole isn't first-line for dermatophyte onychomycosis."
  ],
  key:"Suspected fungal nail infection: confirm with nail clippings (microscopy and culture) before treatment. Use oral terbinafine for dermatophyte toenail infection (3-6 months).",
  ref:"BAD guidelines for onychomycosis; NICE CKS Fungal nail infection"
},
{
  topic:"Chronic spontaneous urticaria",
  stem:"A 34-year-old woman has had itchy wheals appearing on most days for 10 weeks. Each wheal lasts under 24 hours and resolves without bruising. She has no angioedema or systemic symptoms, and no obvious trigger. Examination is otherwise normal.",
  lead:"What is the most appropriate first-line treatment?",
  options:[
    "A non-sedating antihistamine (e.g. cetirizine) daily, increased up to 4 times the standard dose if needed",
    "Long-term oral prednisolone",
    "Extensive allergy testing before any treatment",
    "Adrenaline auto-injector only",
    "Topical corticosteroid"
  ],
  answer:0,
  explain:[
    "Chronic urticaria: wheals and/or angioedema lasting more than 6 weeks. Chronic spontaneous urticaria has no identifiable external trigger and is often autoimmune.",
    "First-line: a regular second-generation non-sedating H1 antihistamine (cetirizine, loratadine, fexofenadine). If not controlled after 2-4 weeks, increase up to 4 times the licensed dose (off-label, BSACI and EAACI guidance).",
    "If uncontrolled despite high-dose antihistamine, refer to a specialist for omalizumab or ciclosporin.",
    "Avoid aggravating factors: NSAIDs, codeine, alcohol and stress. Use short courses of oral steroids only for severe exacerbations.",
    "Wheals lasting more than 24 hours, leaving bruising or pigmentation, or with systemic features suggest urticarial vasculitis, which needs a biopsy. Routine extensive allergy testing isn't helpful."
  ],
  why:[
    "",
    "Long-term steroids are harmful and not recommended.",
    "Chronic spontaneous urticaria is rarely allergic, and extensive testing isn't indicated.",
    "There is no anaphylaxis. An auto-injector isn't the treatment.",
    "Topical steroids don't help urticaria."
  ],
  key:"Chronic spontaneous urticaria (wheals for 6 weeks or more): daily non-sedating antihistamine, up to 4 times the dose. Refer for omalizumab if refractory. Wheals over 24 hours with bruising suggest vasculitis.",
  ref:"BSACI guideline for chronic urticaria and angioedema; EAACI/GA2LEN urticaria guideline"
},
{
  topic:"Stevens-Johnson syndrome / TEN",
  stem:"A 38-year-old woman started lamotrigine 3 weeks ago. She now has fever, sore eyes and painful mouth ulcers, followed by dusky red macules on her trunk that are blistering. Skin detachment involves about 8% of her body surface area. Nikolsky's sign is positive.",
  lead:"What is the most appropriate immediate management?",
  options:[
    "Continue lamotrigine and give antihistamines",
    "Oral prednisolone and discharge",
    "Stop lamotrigine immediately and admit urgently for specialist (dermatology, burns unit or ICU) supportive care, including ophthalmology review",
    "Topical steroid cream",
    "Oral flucloxacillin"
  ],
  answer:2,
  explain:[
    "Stevens-Johnson syndrome (SJS) and toxic epidermal necrolysis (TEN) are severe mucocutaneous drug reactions with epidermal necrosis. SJS involves less than 10% BSA detachment, SJS/TEN overlap 10-30%, and TEN more than 30%.",
    "Common culprits: allopurinol, lamotrigine, carbamazepine, phenytoin, sulfonamides (co-trimoxazole), NSAIDs (oxicams), and nevirapine. Onset is usually 4 days to 4 weeks after starting the drug. HLA-B*15:02 is linked to carbamazepine SJS in people of Han Chinese ancestry.",
    "Management: stop the culprit drug immediately. Admit to a specialist unit (burns or ICU for extensive disease) for fluids, temperature control, wound care, analgesia, nutrition, and infection surveillance.",
    "Urgent ophthalmology review (risk of scarring and blindness), plus oral and urogenital care.",
    "SCORTEN predicts mortality. Never re-challenge with the culprit drug. Record the allergy."
  ],
  why:[
    "Continuing the culprit drug is dangerous.",
    "This is life-threatening and needs inpatient specialist care.",
    "",
    "Topical treatment is inadequate.",
    "This isn't primarily a bacterial infection."
  ],
  key:"SJS/TEN (mucosal involvement, dusky macules, blistering, Nikolsky's positive after a new drug): stop the drug, admit to a specialist (burns or ICU) unit, and get an urgent eye review.",
  ref:"BAD UK guidelines for the management of SJS/TEN in adults"
},
{
  topic:"Erythema multiforme",
  stem:"A 23-year-old man has a sudden symmetrical eruption on his hands, forearms and feet. The lesions have a dark centre, a pale ring and a red outer ring. A few days earlier he had a cold sore on his lip. He has some mild oral erosions but is otherwise well, and has started no new medicines.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Stevens-Johnson syndrome",
    "Erythema multiforme",
    "Urticaria",
    "Erythema nodosum",
    "Bullous pemphigoid"
  ],
  answer:1,
  explain:[
    "Erythema multiforme (EM) is an acute hypersensitivity reaction with typical target lesions (three concentric zones) mainly on the extremities (hands, feet, extensor limbs), symmetrically, often spreading centripetally.",
    "The commonest trigger is herpes simplex virus. Mycoplasma pneumoniae is another (especially in children). Drugs are less commonly responsible.",
    "EM minor involves the skin with little or no mucosal involvement. EM major involves one or more mucosal sites. EM is distinct from SJS/TEN, which is drug-induced with atypical flat targets, widespread distribution and epidermal detachment.",
    "Management: symptomatic (antihistamines, topical steroids, mouthwashes). Treat the trigger. Recurrent HSV-associated EM may need prophylactic aciclovir.",
    "It usually resolves within 2-4 weeks."
  ],
  why:[
    "SJS is usually drug-induced, with widespread flat atypical targets and skin detachment, and patients are unwell.",
    "",
    "Urticarial wheals are transient (under 24 hours) and lack the fixed three-zone target pattern.",
    "Erythema nodosum causes tender nodules on the shins.",
    "Bullous pemphigoid causes tense blisters in older people."
  ],
  key:"Symmetrical target lesions on the extremities after a cold sore means erythema multiforme (HSV is the commonest trigger). It is distinct from drug-induced SJS/TEN.",
  ref:"Primary Care Dermatology Society: erythema multiforme"
},
{
  topic:"Bullous pemphigoid",
  stem:"An 82-year-old woman in a care home has 3 weeks of intense itching followed by large, tense, fluid-filled blisters on her thighs, abdomen and flexures. Some blisters are blood-stained. Her mouth is unaffected, and Nikolsky's sign is negative.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Pemphigus vulgaris",
    "Dermatitis herpetiformis",
    "Bullous impetigo",
    "Toxic epidermal necrolysis",
    "Bullous pemphigoid"
  ],
  answer:4,
  explain:[
    "Bullous pemphigoid is an autoimmune subepidermal blistering disease of older people (usually over 70), caused by antibodies against hemidesmosome proteins (BP180, BP230). It often starts with an itchy, urticarial phase before tense blisters develop on the flexures, trunk and limbs. Mucosal involvement is uncommon, and Nikolsky's sign is negative.",
    "Pemphigus vulgaris: intraepidermal (anti-desmoglein) disease in middle-aged people, with painful mucosal erosions, flaccid fragile blisters that rupture easily, and a positive Nikolsky's sign.",
    "Diagnosis: skin biopsy for histology and direct immunofluorescence (linear IgG and C3 at the basement membrane), plus serology.",
    "Treatment: potent topical steroid (clobetasol) for localised or moderate disease. Oral prednisolone (around 0.5 mg/kg) with or without doxycycline or immunosuppressants for extensive disease. Give bone protection.",
    "Drug triggers include DPP-4 inhibitors (gliptins) and diuretics."
  ],
  why:[
    "Pemphigus causes flaccid blisters with mucosal erosions and a positive Nikolsky's sign.",
    "Dermatitis herpetiformis causes intensely itchy vesicles on the extensor surfaces with coeliac disease.",
    "Bullous impetigo is infective, typically in children, with flaccid blisters.",
    "TEN is acute, drug-induced, with mucosal involvement and a positive Nikolsky's sign.",
    ""
  ],
  key:"Older patient with itch then tense blisters, no mucosal involvement, Nikolsky's negative means bullous pemphigoid (subepidermal). Pemphigus means flaccid blisters, mucosal disease and Nikolsky's positive.",
  ref:"BAD guidelines for the management of bullous pemphigoid (2022)"
},
{
  topic:"Venous leg ulcer: before compression",
  stem:"A 74-year-old woman has a shallow, sloughy ulcer above the medial malleolus that has been present for 8 weeks. The surrounding skin shows haemosiderin staining, varicose eczema and lipodermatosclerosis. Foot pulses are palpable. She has type 2 diabetes.",
  lead:"What is the most important step before starting compression therapy?",
  options:[
    "Swab the ulcer and start antibiotics",
    "Skin biopsy",
    "Measure the ankle-brachial pressure index (ABPI) with Doppler",
    "X-ray of the ankle",
    "Start a potent topical steroid on the ulcer"
  ],
  answer:2,
  explain:[
    "Venous leg ulcers are the commonest type of leg ulcer: shallow, at the gaiter area (often medial), with signs of venous hypertension (oedema, haemosiderin, varicose eczema, lipodermatosclerosis, atrophie blanche).",
    "Measure ABPI before compression to exclude significant arterial disease. ABPI 0.8-1.3 allows full compression (multicomponent bandaging or hosiery, about 40 mmHg). Values below 0.8 need modified compression and vascular referral. Below 0.5 means no compression and urgent vascular referral. Above 1.3 suggests calcified vessels (common in diabetes) and needs further assessment such as toe pressures.",
    "NICE CG168: refer people with a venous leg ulcer to a vascular service for assessment (venous duplex and possible endovenous treatment, which reduces recurrence, from the EVRA trial).",
    "Don't swab or give antibiotics unless there are clinical signs of infection. Biopsy an ulcer that doesn't heal or looks atypical (Marjolin's ulcer, SCC).",
    "Leg elevation, exercise, emollients for skin and long-term compression hosiery to prevent recurrence."
  ],
  why:[
    "Routine swabs and antibiotics aren't indicated without signs of infection.",
    "Biopsy is for atypical or non-healing ulcers after 12 weeks or more.",
    "",
    "X-ray isn't routinely needed.",
    "Steroids aren't applied to the ulcer bed."
  ],
  key:"Venous leg ulcer: check ABPI before compression (0.8-1.3 allows full compression; below 0.5 none; above 1.3 suggests calcified vessels). Refer to vascular services, and give antibiotics only for infection.",
  ref:"NICE CG168 Varicose veins: diagnosis and management; SIGN 120 Chronic venous leg ulcers"
},
{
  topic:"Seborrhoeic dermatitis",
  stem:"A 39-year-old man has itchy, greasy yellow scales on his scalp, eyebrows, the sides of his nose and behind his ears. It is worse in winter and when he is stressed. There are no plaques elsewhere and no nail changes.",
  lead:"What is the most appropriate first-line treatment?",
  options:[
    "Oral terbinafine",
    "Very potent topical steroid to the face",
    "Oral isotretinoin",
    "Oral antibiotics",
    "Ketoconazole 2% shampoo for the scalp, and ketoconazole cream for the face"
  ],
  answer:4,
  explain:[
    "Seborrhoeic dermatitis is a chronic relapsing inflammatory condition linked to Malassezia yeast. It causes red, greasy, scaly patches in sebum-rich areas: scalp (dandruff), eyebrows, nasolabial folds, behind the ears, and the central chest.",
    "Scalp: ketoconazole 2% shampoo twice weekly for 4 weeks, then weekly or fortnightly to prevent relapse. Alternatives include selenium sulfide and zinc pyrithione. Use a coal tar or salicylic acid shampoo for thick scale.",
    "Face and body: ketoconazole 2% cream. Add a short course of a mild topical steroid (hydrocortisone 1%) for inflammation.",
    "Severe or extensive seborrhoeic dermatitis, especially of sudden onset, is associated with HIV and Parkinson's disease, so consider testing.",
    "Infantile seborrhoeic dermatitis (cradle cap) is self-limiting. Use emollients and gentle brushing."
  ],
  why:[
    "Oral terbinafine isn't indicated. Topical antifungals are effective.",
    "Very potent steroids on the face cause atrophy and rosacea.",
    "Isotretinoin isn't a treatment for seborrhoeic dermatitis.",
    "Antibiotics don't treat seborrhoeic dermatitis.",
    ""
  ],
  key:"Seborrhoeic dermatitis (greasy scale on the scalp, brows and nasolabial folds): ketoconazole shampoo and cream, with a short course of mild steroid. If severe, consider HIV.",
  ref:"NICE CKS Seborrhoeic dermatitis; Primary Care Dermatology Society"
},
{
  topic:"Pityriasis rosea",
  stem:"A 21-year-old woman noticed a single oval, salmon-pink scaly patch on her abdomen. A week later many smaller oval scaly patches appeared over her trunk, with their long axes along the skin creases in a 'Christmas tree' distribution. She has mild itch and feels well. She isn't pregnant.",
  lead:"What is the most appropriate management?",
  options:[
    "Oral aciclovir for all patients",
    "Reassure: it is self-limiting over about 6-12 weeks; emollients and a mild topical steroid or antihistamine for itch",
    "Oral terbinafine",
    "Systemic corticosteroids",
    "Urgent dermatology referral"
  ],
  answer:1,
  explain:[
    "Pityriasis rosea is a self-limiting eruption, probably related to HHV-6 or HHV-7 reactivation, in adolescents and young adults.",
    "A single larger 'herald patch' is followed days to weeks later by smaller oval, salmon-pink lesions with a collarette of scale, aligned along skin cleavage lines (a 'Christmas tree' pattern on the back).",
    "It resolves spontaneously within about 6-12 weeks, sometimes leaving temporary pigment changes. Treatment is symptomatic: emollients, mild-moderate topical steroid and antihistamines.",
    "Pityriasis rosea in pregnancy (especially early) has been associated with miscarriage, so seek obstetric advice.",
    "Consider syphilis serology if the presentation is atypical (palm and sole involvement, sexual risk), because secondary syphilis can mimic it."
  ],
  why:[
    "Antivirals aren't routinely recommended.",
    "",
    "It isn't a fungal infection, although tinea is a differential (scrapings if unsure).",
    "Systemic steroids aren't indicated.",
    "Typical pityriasis rosea doesn't need referral."
  ],
  key:"Herald patch followed by oval scaly lesions in a Christmas-tree pattern means pityriasis rosea. It is self-limiting in 6-12 weeks. Consider syphilis if atypical, and get obstetric advice in pregnancy.",
  ref:"Primary Care Dermatology Society; NICE CKS Pityriasis rosea"
},
{
  topic:"Lichen planus",
  stem:"A 46-year-old woman has very itchy, flat-topped, shiny, purple polygonal papules on the flexor aspects of her wrists and shins. Some show fine white lines on the surface. New papules have appeared along a scratch line. She also has a white lacy pattern on the inside of her cheeks.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Lichen planus",
    "Psoriasis",
    "Lichen sclerosus",
    "Scabies",
    "Discoid lupus"
  ],
  answer:0,
  explain:[
    "Lichen planus causes 'purple, pruritic, polygonal, planar papules', often on the flexor wrists, forearms and shins, with Wickham's striae (fine white lines) and the Koebner phenomenon (lesions in sites of trauma).",
    "Oral involvement: a white lacy (reticular) pattern on the buccal mucosa. Erosive oral lichen planus carries a small risk of SCC. Nail involvement (pterygium) and scarring alopecia (lichen planopilaris) can occur.",
    "Lichenoid drug eruptions can mimic it (beta-blockers, ACE inhibitors, thiazides, antimalarials, gold). Check hepatitis C in some cases.",
    "Treatment: potent topical steroids for skin lesions. Topical steroid mouthwash or gel for oral disease. Systemic steroids or phototherapy for extensive disease. It often resolves within 1-2 years.",
    "Lichen sclerosus is a different condition affecting the anogenital skin with white atrophic plaques."
  ],
  why:[
    "",
    "Psoriasis causes red plaques with silvery scale on the extensor surfaces, not purple flat-topped papules with Wickham's striae.",
    "Lichen sclerosus mainly affects the anogenital area with white atrophic plaques.",
    "Scabies causes burrows in the finger webs with nocturnal itch.",
    "Discoid lupus causes scarring plaques on sun-exposed skin."
  ],
  key:"Purple, pruritic, polygonal, planar papules with Wickham's striae, Koebner phenomenon and lacy white oral lesions mean lichen planus. Use potent topical steroids, and consider drug causes.",
  ref:"BAD patient information: lichen planus; Primary Care Dermatology Society"
},
{
  topic:"Herpes zoster (shingles): antiviral treatment",
  stem:"A 67-year-old man has a painful vesicular rash in a band over the left side of his chest that appeared 36 hours ago, after 2 days of burning pain in the same area. It doesn't cross the midline. He is otherwise well and not immunocompromised. The eye and nose are not involved.",
  lead:"What is the most appropriate management?",
  options:[
    "No antiviral, as he isn't immunocompromised",
    "Topical aciclovir cream",
    "Oral prednisolone alone",
    "Oral aciclovir 800 mg five times daily for 7 days (or valaciclovir or famciclovir), with analgesia",
    "IV aciclovir in hospital"
  ],
  answer:3,
  explain:[
    "Shingles is reactivation of varicella-zoster virus in a dermatome. A prodrome of pain or tingling is followed by a unilateral vesicular rash not crossing the midline.",
    "Offer an oral antiviral within 72 hours of rash onset to people aged 50 or over (to reduce the risk of post-herpetic neuralgia), and to people with non-truncal involvement, moderate to severe pain or rash, or immunosuppression. Aciclovir 800 mg five times a day for 7 days, or valaciclovir or famciclovir.",
    "Ophthalmic zoster (V1, especially Hutchinson's sign, the tip of the nose) needs an antiviral and same-day ophthalmology if the eye is affected. Immunocompromised patients with severe or disseminated disease need IV aciclovir.",
    "Analgesia: paracetamol or NSAIDs. For neuropathic pain, amitriptyline, duloxetine, gabapentin or pregabalin. Post-herpetic neuralgia is pain lasting more than 3 months.",
    "He is infectious to people who haven't had chickenpox (especially pregnant women and the immunocompromised) until the lesions crust. Shingrix is offered on the NHS to eligible older adults and to people who are severely immunosuppressed (see the Green Book for current eligibility)."
  ],
  why:[
    "Age 50 or over is an indication for antivirals within 72 hours.",
    "Topical aciclovir isn't effective for zoster.",
    "Steroids alone aren't recommended.",
    "",
    "IV aciclovir is for immunocompromised or complicated cases."
  ],
  key:"Shingles: oral aciclovir (800 mg five times daily for 7 days) within 72 hours if aged 50 or over, severe, non-truncal or immunocompromised. Ophthalmic zoster needs same-day eye review.",
  ref:"NICE CKS Shingles; UKHSA Green Book chapter 28a (shingles vaccination)"
}
]);
