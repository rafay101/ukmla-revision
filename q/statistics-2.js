addBatch("Statistics", [
{
  topic:"Negative likelihood ratio calculation",
  stem:"A point-of-care test for deep vein thrombosis is evaluated against compression ultrasound. It has a sensitivity of 80% and a specificity of 90%.",
  lead:"What is the negative likelihood ratio of the test?",
  options:[
    "8.0",
    "0.25",
    "0.125",
    "0.89",
    "0.22"
  ],
  answer:4,
  explain:[
    "Negative likelihood ratio (LR-) = (1 - sensitivity) / specificity = (1 - 0.80) / 0.90 = 0.20 / 0.90 = 0.22.",
    "LR- tells you how much less likely a negative result is in someone with the disease than in someone without it. It's the false negative rate divided by the true negative rate.",
    "The positive likelihood ratio (LR+) = sensitivity / (1 - specificity) = 0.80 / 0.10 = 8.0.",
    "Rough guide: LR+ above 10 or LR- below 0.1 causes large, often conclusive changes in probability; LR- of 0.2-0.5 gives a small to moderate decrease.",
    "Like sensitivity and specificity, likelihood ratios don't depend on prevalence, so they can be applied to any patient's pre-test probability."
  ],
  why:[
    "8.0 is the positive likelihood ratio, sensitivity / (1 - specificity).",
    "0.25 divides the false negative rate by the sensitivity (0.2/0.8) instead of by the specificity.",
    "0.125 is (1 - specificity) / sensitivity (0.1/0.8), the inverse of LR+.",
    "0.89 is sensitivity divided by specificity (0.8/0.9), which isn't a recognised measure.",
    ""
  ],
  key:"LR- = (1 - sensitivity) / specificity. The closer LR- is to 0, the better a negative result rules out disease.",
  ref:"CEBM (likelihood ratios)"
},
{
  topic:"Effect of low prevalence on PPV",
  stem:"A blood test with a sensitivity of 90% and a specificity of 90% is used in a specialist clinic where 10% of patients have the disease. There, its positive predictive value is 50%. A commissioner proposes using the same test to screen 10,000 people in the community, where the prevalence is 1%.",
  lead:"What is the approximate positive predictive value of the test in the community?",
  options:[
    "90%",
    "50%",
    "99.9%",
    "8%",
    "1%"
  ],
  answer:3,
  explain:[
    "Build the 2x2 table for 10,000 people at 1% prevalence: 100 have the disease and 9,900 don't.",
    "True positives = 90% of 100 = 90. False positives = 10% of 9,900 = 990.",
    "PPV = TP / (TP + FP) = 90 / (90 + 990) = 90 / 1,080 = 8.3%. So more than 9 in 10 positive results are false positives.",
    "Sensitivity and specificity haven't changed, but the PPV has fallen from 50% to about 8% because prevalence fell. NPV rises as prevalence falls: here TN = 8,910 and FN = 10, so NPV = 8,910 / 8,920 = 99.9%.",
    "This is why tests developed in secondary care often perform poorly as community screening tools, and why positive screening results need confirmatory testing."
  ],
  why:[
    "90% is the sensitivity (and specificity), which doesn't change with prevalence, but PPV does.",
    "50% is the PPV at 10% prevalence; it doesn't carry over to a lower-prevalence population.",
    "99.9% is the negative predictive value in the community (8,910/8,920).",
    "",
    "1% is the prevalence, not the PPV."
  ],
  key:"PPV falls as prevalence falls, even when sensitivity and specificity stay the same. In low-prevalence screening most positives can be false positives.",
  ref:"CEBM (diagnostic tests); BMJ Statistics at Square One"
},
{
  topic:"Pre-test to post-test probability",
  stem:"A GP estimates that a patient has a 20% probability of a condition based on the history. The patient then has a positive result on a test that has a positive likelihood ratio of 6.",
  lead:"What is the post-test probability that the patient has the condition?",
  options:[
    "60%",
    "55%",
    "86%",
    "It can't be calculated without the test's sensitivity and specificity",
    "20%"
  ],
  answer:0,
  explain:[
    "Step 1: convert pre-test probability to odds. Odds = p / (1 - p) = 0.2 / 0.8 = 0.25.",
    "Step 2: post-test odds = pre-test odds x likelihood ratio = 0.25 x 6 = 1.5.",
    "Step 3: convert back to probability. p = odds / (1 + odds) = 1.5 / 2.5 = 0.6, so 60%.",
    "Likelihood ratios multiply odds, not probabilities. Multiplying the probability directly (20% x 6 = 120%) gives an impossible answer, which shows why the conversion is needed.",
    "A Fagan nomogram does the same calculation graphically: draw a line from the pre-test probability through the LR to read off the post-test probability."
  ],
  why:[
    "",
    "55% comes from treating the pre-test probability (0.2) as if it were the odds: 0.2 x 6 = 1.2 odds, giving 1.2/2.2.",
    "86% is 6/7, which is what you'd get if the pre-test odds were 1 (a 50% pre-test probability); it ignores the GP's estimate.",
    "The likelihood ratio already summarises sensitivity and specificity, so it plus the pre-test probability is all you need.",
    "20% is the pre-test probability; a positive result with LR+ 6 makes the condition more likely."
  ],
  key:"Post-test odds = pre-test odds x LR. Convert probability to odds first (p/(1-p)) and back again afterwards (odds/(1+odds)).",
  ref:"CEBM (likelihood ratios and Fagan nomogram)"
},
{
  topic:"Number needed to harm",
  stem:"In a 2-year randomised trial of a new anti-inflammatory drug, 3% of patients taking the drug had a gastrointestinal bleed compared with 1% of patients taking placebo.",
  lead:"What is the number needed to harm (NNH) over 2 years?",
  options:[
    "33",
    "100",
    "50",
    "3",
    "25"
  ],
  answer:2,
  explain:[
    "Absolute risk increase (ARI) = risk in treated group - risk in control group = 3% - 1% = 2% (0.02).",
    "NNH = 1 / ARI = 1 / 0.02 = 50. So on average, treating 50 patients for 2 years causes one extra GI bleed.",
    "Always quote NNT or NNH with the outcome and the time period, because they change with both.",
    "The relative risk here is 3 (3% / 1%), which sounds alarming; the NNH puts it in absolute terms. Relative measures can look large even when the absolute risk is small.",
    "Weighing NNT for benefit against NNH for harm helps with shared decision-making."
  ],
  why:[
    "33 is 1 / 3%, which uses the risk in the treated group alone rather than the difference.",
    "100 is 1 / 1%, which uses the placebo risk alone.",
    "",
    "3 is the relative risk (3% / 1%), not the NNH.",
    "25 is 1 / 4%, which adds the two risks instead of subtracting them."
  ],
  key:"NNH = 1 / absolute risk increase. Always state the outcome and time frame it applies to.",
  ref:"CEBM (NNT and NNH)"
},
{
  topic:"Phases of clinical trials",
  stem:"A new oral anticoagulant has been shown to be safe in healthy volunteers and to have a suitable dose and early signs of efficacy in 200 patients. It's now given to 4,000 patients with atrial fibrillation across 30 countries, who are randomised to it or to warfarin, with stroke as the primary outcome, before a marketing licence is applied for.",
  lead:"Which phase of clinical trial is this?",
  options:[
    "Phase II",
    "Phase III",
    "Phase I",
    "Phase IV",
    "Phase 0"
  ],
  answer:1,
  explain:[
    "Phase III trials are large (often thousands of patients), usually randomised and multicentre, and compare the new drug with standard treatment or placebo to confirm efficacy and monitor adverse effects. They provide the main evidence for a marketing licence.",
    "Phase I: small numbers, usually healthy volunteers, looking at safety, tolerability, pharmacokinetics and dose range.",
    "Phase II: a few hundred patients with the condition, looking at efficacy, the best dose and side effects.",
    "Phase IV: post-marketing surveillance after the licence, picking up rare or long-term adverse effects (for example through the MHRA Yellow Card scheme).",
    "Phase 0: optional exploratory microdosing studies in very small numbers to check how a drug behaves in humans."
  ],
  why:[
    "Phase II tests dosing and early efficacy in a few hundred patients, which has already been done here.",
    "",
    "Phase I is mainly in healthy volunteers and looks at safety and pharmacokinetics.",
    "Phase IV happens after a licence has been granted (post-marketing surveillance).",
    "Phase 0 uses tiny microdoses in a handful of people and has no therapeutic intent."
  ],
  key:"Phase I = safety in healthy volunteers; II = dose and efficacy in patients; III = large RCT before licensing; IV = post-marketing surveillance.",
  ref:"MHRA (clinical trials); Greenhalgh How to Read a Paper"
},
{
  topic:"Hazard ratio interpretation",
  stem:"A randomised trial in heart failure reports the effect of a new drug on all-cause death using Cox regression. The hazard ratio is 0.75 (95% CI 0.62 to 0.91).",
  lead:"Which statement best interprets this result?",
  options:[
    "At any point during follow-up, patients on the drug had about a 25% lower rate of death than those on control",
    "75% of patients taking the drug survived to the end of the trial",
    "The drug reduced the absolute risk of death by 25 percentage points",
    "The result isn't statistically significant because the confidence interval doesn't include 0",
    "Patients taking the drug lived 25% longer on average"
  ],
  answer:0,
  explain:[
    "A hazard ratio compares the instantaneous event rate (hazard) in one group with the other over the whole follow-up period. HR 0.75 means the hazard of death in the treated group is 75% of that in the control group: a 25% relative reduction in the rate of death at any given time.",
    "It's a relative measure, like relative risk, but it uses time-to-event data and accounts for when events happen and for censoring (patients lost to follow-up or still alive at the end).",
    "For ratios the line of no effect is 1. The 95% CI (0.62 to 0.91) doesn't include 1, so the result is statistically significant at the 5% level.",
    "Cox regression assumes proportional hazards: the ratio of hazards stays roughly constant over time.",
    "Hazard ratios are usually shown alongside Kaplan-Meier survival curves."
  ],
  why:[
    "",
    "A hazard ratio is a comparison between groups; it doesn't give the proportion surviving in one group.",
    "HR is a relative measure; the absolute risk reduction depends on the baseline risk and can't be read off the HR.",
    "For ratio measures the line of no effect is 1, not 0. This CI excludes 1, so the result is significant.",
    "HR describes relative event rates, not survival time; a 25% lower hazard doesn't mean 25% longer life."
  ],
  key:"A hazard ratio of 0.75 means a 25% lower event rate at any time during follow-up. For ratios, a CI that excludes 1 is statistically significant.",
  ref:"BMJ Statistics at Square One (survival analysis)"
},
{
  topic:"Confidence interval for a difference in means",
  stem:"A trial compares a new antihypertensive with placebo. The mean difference in systolic blood pressure at 12 weeks (drug minus placebo) is -3 mmHg (95% CI -7 to +1 mmHg).",
  lead:"Which statement is correct?",
  options:[
    "The drug significantly lowers blood pressure because the point estimate is negative",
    "The result is statistically significant because the confidence interval doesn't include 1",
    "The result isn't statistically significant at the 5% level because the confidence interval includes 0",
    "The p value is less than 0.01",
    "The trial proves the drug has no effect on blood pressure"
  ],
  answer:2,
  explain:[
    "For a difference (in means, or in risks), the line of no effect is 0. Here the 95% CI runs from -7 to +1 mmHg, which includes 0, so the result isn't statistically significant at the 5% level (p > 0.05).",
    "For ratios (relative risk, odds ratio, hazard ratio), the line of no effect is 1 instead.",
    "The CI gives the range of values compatible with the data. Here the true effect could be a fall of up to 7 mmHg or a small rise of 1 mmHg.",
    "Absence of evidence isn't evidence of absence. A wide CI that includes clinically important values suggests the trial may have been underpowered rather than showing no effect.",
    "A 95% CI that just excludes the null value corresponds to p just below 0.05."
  ],
  why:[
    "A negative point estimate alone doesn't make a result significant; the CI must exclude 0.",
    "1 is the null value for ratios; for a difference in means the null value is 0.",
    "",
    "Because the 95% CI includes 0, p is above 0.05, so it can't be below 0.01.",
    "A non-significant result doesn't prove no effect; the CI still includes a clinically useful fall of up to 7 mmHg."
  ],
  key:"For differences the null value is 0; for ratios it's 1. A 95% CI that includes the null value means p > 0.05.",
  ref:"BMJ Statistics at Square One (confidence intervals)"
},
{
  topic:"Type II error",
  stem:"A trial of 40 patients finds no statistically significant difference in recovery time between a new physiotherapy programme and usual care (p = 0.30). A later trial of 1,200 patients shows a clear and clinically important benefit, which is confirmed in a meta-analysis.",
  lead:"What kind of error did the first trial most likely make?",
  options:[
    "Type I error",
    "Publication bias",
    "Selection bias",
    "Type II error",
    "Regression to the mean"
  ],
  answer:3,
  explain:[
    "A type II error is a false negative: failing to reject the null hypothesis when a real difference exists. Its probability is beta (β).",
    "Power = 1 - β, the probability of detecting a true effect of a given size. Trials are usually designed with 80-90% power, so β is 10-20%.",
    "The commonest cause is a sample size that's too small for the effect being looked for, as in this 40-patient trial.",
    "A type I error is the opposite: a false positive, rejecting the null hypothesis when there's no real difference. Its probability is alpha (α), usually set at 0.05.",
    "Small negative trials should be reported with confidence intervals, which show whether a clinically important effect has really been excluded."
  ],
  why:[
    "A type I error is a false positive; here the first trial found no difference when one existed.",
    "Publication bias is about which studies get published, not an error within a single trial.",
    "Selection bias comes from how participants are chosen or allocated; nothing in the stem suggests it.",
    "",
    "Regression to the mean is extreme values moving towards the average on repeat measurement; it doesn't explain a missed true effect."
  ],
  key:"Type II error = false negative (β), usually from too small a sample. Power = 1 - β.",
  ref:"BMJ Statistics at Square One"
},
{
  topic:"Sample size: what increases it",
  stem:"A research team is calculating the sample size for a randomised trial comparing two analgesics, using pain score as the primary outcome.",
  lead:"Which change would increase the number of participants they need?",
  options:[
    "Raising the significance level (alpha) from 0.01 to 0.05",
    "Reducing the desired power from 90% to 80%",
    "Expecting a larger difference between the two drugs",
    "Finding that pain scores vary less than expected (smaller standard deviation)",
    "Deciding to detect a smaller difference between the two drugs"
  ],
  answer:4,
  explain:[
    "Sample size depends on four main things: the significance level (α), the power (1 - β), the size of the effect you want to detect, and the variability of the outcome (standard deviation).",
    "A smaller effect size needs more participants. Required sample size rises roughly with the inverse square of the difference, so halving the difference to be detected roughly quadruples the sample size.",
    "Larger samples are also needed for a stricter (smaller) α, a higher power and a more variable outcome.",
    "The target difference is usually the minimum clinically important difference.",
    "Investigators then inflate the calculated number to allow for expected dropouts."
  ],
  why:[
    "Moving alpha from 0.01 to 0.05 makes the significance threshold less strict, which reduces the sample size needed.",
    "Lower power means accepting a higher chance of a false negative, which reduces the sample size needed.",
    "A larger effect is easier to detect, so fewer participants are needed.",
    "Less variability makes a difference easier to detect, so fewer participants are needed.",
    ""
  ],
  key:"You need a bigger sample for a smaller effect size, higher power, a stricter alpha or a more variable outcome.",
  ref:"BMJ Statistics at Square One (sample size)"
},
{
  topic:"Non-inferiority trial design",
  stem:"Researchers compare a 5-day oral antibiotic course with 10 days of IV antibiotics for a bone infection. The oral regimen is cheaper and avoids a line. They prespecify that the oral regimen will be accepted if the lower limit of the 95% CI for the difference in cure rate (oral minus IV) lies above -10 percentage points.",
  lead:"What type of trial is this?",
  options:[
    "Superiority trial",
    "Non-inferiority trial",
    "Equivalence trial",
    "Crossover trial",
    "Factorial trial"
  ],
  answer:1,
  explain:[
    "A non-inferiority trial aims to show that a new treatment is not unacceptably worse than the standard by more than a prespecified margin. It's used when the new treatment has other advantages (cheaper, safer, easier).",
    "The non-inferiority margin (here 10 percentage points) is set in advance on clinical grounds. Non-inferiority is shown if the whole CI lies above -margin; only one side of the CI matters.",
    "An equivalence trial needs the CI to lie entirely within both -margin and +margin (two-sided).",
    "Per-protocol analysis is important alongside intention-to-treat in non-inferiority trials, because ITT can dilute differences and make treatments look more similar.",
    "Poor trial conduct (non-adherence, crossover) tends to bias towards finding non-inferiority."
  ],
  why:[
    "A superiority trial aims to show the new treatment is better; here the aim is only to show it's not much worse.",
    "",
    "An equivalence trial uses a two-sided margin; this trial only cares whether oral is worse by more than 10 points.",
    "In a crossover trial each patient receives both treatments in turn, which isn't the case here.",
    "A factorial trial tests two or more interventions at once in combinations, such as 2x2."
  ],
  key:"Non-inferiority trials test whether a new treatment is no worse than standard by more than a prespecified margin, judged on one side of the CI.",
  ref:"CONSORT extension for non-inferiority and equivalence trials"
},
{
  topic:"Clinical audit vs research vs service evaluation",
  stem:"An FY1 doctor wants to find out whether patients admitted to her ward have a documented VTE risk assessment within 24 hours of admission, as the hospital's policy requires. She plans to review 50 sets of notes, compare the results with the policy, make changes and then re-measure.",
  lead:"What type of project is this?",
  options:[
    "Research",
    "Service evaluation",
    "Clinical audit",
    "Cross-sectional study",
    "Significant event analysis"
  ],
  answer:2,
  explain:[
    "Clinical audit measures current practice against an explicit, predefined standard (here the hospital's VTE policy), makes changes, and then re-audits to close the loop.",
    "Audit cycle: choose a topic, set standards, collect data, compare with the standard, implement change, re-audit.",
    "Service evaluation describes what a service currently achieves without reference to a standard ('what standard does this service achieve?').",
    "Research aims to generate new, generalisable knowledge ('what should we be doing?'), may involve randomisation or interventions beyond normal care, and needs Research Ethics Committee approval.",
    "Audit and service evaluation don't normally need REC approval, but should be registered with the local audit or clinical governance team. Audit is a core part of clinical governance."
  ],
  why:[
    "Research generates new generalisable knowledge and tests hypotheses; this project checks practice against an existing standard.",
    "Service evaluation measures current care without comparing it with a set standard.",
    "",
    "Although the notes review is done at one time point, the purpose is checking against a standard and re-measuring after change, which defines audit.",
    "Significant event analysis is a structured review of a single event (good or bad), not a systematic measurement against a standard."
  ],
  key:"Audit compares practice against a predefined standard and re-audits after change. Research creates new knowledge and needs ethics approval.",
  ref:"HRA (defining research decision tool); HQIP (clinical audit)"
},
{
  topic:"Cluster randomised trial: why randomise groups",
  stem:"Researchers want to test whether a new smoking cessation training package for practice nurses increases quit rates. They randomise 40 GP practices, so that every patient in an intervention practice is seen by nurses who've had the training.",
  lead:"What is the main reason for randomising practices rather than individual patients?",
  options:[
    "To increase the statistical power for a given number of patients",
    "To avoid contamination between intervention and control patients within the same practice",
    "To allow the patients to be blinded to their allocation",
    "To remove the need for patient consent",
    "To make an intention-to-treat analysis unnecessary"
  ],
  answer:1,
  explain:[
    "In a cluster randomised trial, groups (clusters) such as practices, wards or schools are randomised rather than individuals. It's used when the intervention works at group level or when contamination is likely.",
    "Here, trained nurses would inevitably use their new skills with control patients in the same practice, diluting the difference between arms (contamination).",
    "Patients in the same cluster tend to be more alike than patients in different clusters. This is measured by the intracluster correlation coefficient (ICC).",
    "Because of this, cluster trials need a larger total sample size than individually randomised trials. The design effect = 1 + (m - 1) x ICC, where m is the average cluster size.",
    "The analysis must account for clustering (for example multilevel models), otherwise confidence intervals will be too narrow and p values too small."
  ],
  why:[
    "Cluster randomisation reduces statistical efficiency, so more patients are needed, not fewer.",
    "",
    "Clustering doesn't help with blinding; patients may still know what kind of care they get.",
    "Consent is still needed, although how and when it's taken can differ in cluster trials.",
    "Intention-to-treat analysis is still the standard in cluster trials."
  ],
  key:"Cluster trials randomise groups to avoid contamination or when the intervention is delivered at group level. They need larger samples and an analysis that accounts for clustering.",
  ref:"CONSORT extension for cluster randomised trials"
},
{
  topic:"Standardised mortality ratio calculation",
  stem:"In a cohort of workers at a chemical plant, 60 deaths were observed over 10 years. Applying national age- and sex-specific death rates to the same workforce predicts 40 deaths over that period.",
  lead:"What is the standardised mortality ratio (SMR)?",
  options:[
    "0.67",
    "20",
    "1.0",
    "2.5",
    "1.5"
  ],
  answer:4,
  explain:[
    "SMR = observed deaths / expected deaths = 60 / 40 = 1.5. It's often multiplied by 100 and quoted as 150.",
    "An SMR above 1 (or above 100) means more deaths than expected given the age and sex structure of the group; below 1 means fewer.",
    "Expected deaths come from indirect standardisation: the reference population's age-specific rates are applied to the study population's age structure.",
    "Indirect standardisation is used when the study group is small or its age-specific rates are unstable. Direct standardisation instead applies the study group's rates to a standard population.",
    "Occupational cohorts often show the healthy worker effect: an SMR below 1 because people in work are healthier than the general population."
  ],
  why:[
    "0.67 is expected / observed (40/60), the ratio upside down.",
    "20 is the difference between observed and expected deaths, not a ratio.",
    "1.0 would mean observed and expected deaths were equal.",
    "2.5 is (observed + expected) / expected (100/40), which isn't a recognised measure.",
    ""
  ],
  key:"SMR = observed deaths / expected deaths (indirect standardisation). Above 1 (or 100) means excess mortality.",
  ref:"BMJ Epidemiology for the Uninitiated (standardisation)"
},
{
  topic:"Cross-sectional survey: what it measures",
  stem:"A health board sends a questionnaire to a random sample of 2,000 adults on a single occasion, asking whether they currently have asthma and whether they currently smoke.",
  lead:"Which measure can this study most directly estimate?",
  options:[
    "The prevalence of asthma",
    "The incidence of asthma",
    "The relative risk of developing asthma in smokers",
    "The hazard ratio for asthma in smokers",
    "The number needed to treat with smoking cessation to prevent one case of asthma"
  ],
  answer:0,
  explain:[
    "This is a cross-sectional study: exposure and outcome are measured at the same single time point in a sample of a population.",
    "Cross-sectional studies measure prevalence (the proportion with a condition at a point in time). Prevalence = incidence x average duration of disease.",
    "They can show associations (for example, an odds ratio for asthma in smokers vs non-smokers) but can't show which came first, so they can't establish causation (reverse causation is possible).",
    "Incidence, relative risk and hazard ratios need follow-up over time of people free of the disease at the start, which needs a cohort study.",
    "Cross-sectional surveys are quick and cheap and are useful for planning services."
  ],
  why:[
    "",
    "Incidence counts new cases over a period, which needs follow-up of people without the disease at the start.",
    "Relative risk of developing a disease needs a cohort followed over time.",
    "A hazard ratio needs time-to-event data from follow-up.",
    "NNT comes from an intervention study (usually an RCT), not a one-off survey."
  ],
  key:"Cross-sectional studies measure prevalence at one point in time. They show associations but not temporal order, so they can't prove causation.",
  ref:"BMJ Epidemiology for the Uninitiated"
},
{
  topic:"Recall bias in a case-control study",
  stem:"A case-control study compares 200 mothers of babies born with a congenital heart defect with 400 mothers of healthy babies. All mothers complete the same self-administered questionnaire about medicines they took during pregnancy. Mothers of affected babies report more over-the-counter medicine use.",
  lead:"Which bias is most likely to explain at least part of this difference?",
  options:[
    "Lead-time bias",
    "Attrition bias",
    "Observer bias",
    "Recall bias",
    "Publication bias"
  ],
  answer:3,
  explain:[
    "Recall bias occurs when cases and controls remember past exposures differently. Mothers of an affected baby are likely to think back harder about everything they took, so they report more exposures than control mothers, even if true use was the same.",
    "It's a form of information (measurement) bias and is a particular problem in case-control studies, which rely on looking back at exposures.",
    "It tends to inflate the odds ratio, producing a spurious or exaggerated association.",
    "Ways to reduce it: use records made before the outcome was known (for example prescription or antenatal records), use a structured questionnaire, or choose controls who also have an abnormal outcome (such as a different anomaly).",
    "Prospective cohort studies avoid recall bias because exposure is recorded before the outcome happens."
  ],
  why:[
    "Lead-time bias is a screening bias where earlier diagnosis makes survival look longer.",
    "Attrition bias comes from losing participants during follow-up, which doesn't happen in a single questionnaire.",
    "Observer (interviewer) bias comes from the researcher's knowledge affecting measurement; here the questionnaire was self-administered.",
    "",
    "Publication bias affects which studies reach the literature, not the results within one study."
  ],
  key:"Recall bias: cases remember exposures differently from controls. It's typical of case-control studies and is reduced by using records made before the outcome.",
  ref:"CEBM Catalogue of Bias (recall bias)"
},
{
  topic:"Screening bias: length-time bias",
  stem:"A screening programme detects cancers on scans every 3 years. Cancers found by screening have much better survival than cancers that present with symptoms between screening rounds. Tumour biology shows that the screen-detected cancers are mostly slow-growing, whereas those presenting between rounds are mostly fast-growing.",
  lead:"Which bias best explains why screen-detected cancers appear to do better?",
  options:[
    "Lead-time bias",
    "Length-time bias",
    "Healthy volunteer bias",
    "Confounding by indication",
    "Attrition bias"
  ],
  answer:1,
  explain:[
    "Length-time bias: slow-growing tumours spend longer in the detectable preclinical phase, so periodic screening is more likely to pick them up. Fast-growing tumours are more likely to appear as symptomatic interval cancers between screens.",
    "Screen-detected cancers are therefore biased towards less aggressive disease with a better prognosis, making screening look more effective than it is.",
    "The extreme form is overdiagnosis: detecting cancers that would never have caused symptoms or death in the person's lifetime.",
    "Lead-time bias is different: survival seems longer simply because diagnosis is made earlier, even if death happens at the same time.",
    "The way to avoid screening biases is to evaluate screening in RCTs using mortality in the whole randomised population, not survival from diagnosis."
  ],
  why:[
    "Lead-time bias is about earlier diagnosis lengthening apparent survival, not about the type of tumour detected.",
    "",
    "Healthy volunteer bias is about the kind of people who choose to attend screening; the stem points to tumour growth rate.",
    "Confounding by indication applies when treatment choice is linked to prognosis in observational drug studies.",
    "Attrition bias comes from losses to follow-up."
  ],
  key:"Length-time bias: screening preferentially finds slow-growing, less aggressive disease, so screen-detected cases do better regardless of screening.",
  ref:"CEBM Catalogue of Bias; Greenhalgh How to Read a Paper"
},
{
  topic:"Confounding",
  stem:"A cohort study finds that people who drink more than 4 cups of coffee a day have twice the rate of lung cancer of non-coffee drinkers. Heavy coffee drinkers in the study are much more likely to smoke. After adjusting for smoking, the association between coffee and lung cancer disappears.",
  lead:"What best explains the original association?",
  options:[
    "Confounding",
    "Effect modification",
    "Reverse causation",
    "Recall bias",
    "Type I error"
  ],
  answer:0,
  explain:[
    "A confounder is a factor associated with the exposure, independently causes the outcome, and isn't on the causal pathway between them. Smoking is linked to coffee drinking and causes lung cancer, so it confounds the association.",
    "Confounding produces a spurious association (or hides a real one). Here adjusting for smoking removes the effect, showing the original link was due to smoking.",
    "At the design stage confounding is controlled by randomisation (the only way to deal with unknown confounders), restriction or matching.",
    "At the analysis stage it's controlled by stratification or multivariable regression, but only for confounders that were measured.",
    "Residual confounding can remain if a confounder is measured poorly or not at all."
  ],
  why:[
    "",
    "Effect modification is when the effect of an exposure genuinely differs between subgroups, not when an association disappears after adjustment.",
    "Reverse causation would mean lung cancer caused coffee drinking, which isn't plausible here.",
    "Recall bias is a feature of retrospective self-report, mainly in case-control studies.",
    "A type I error is a chance false positive; here the association is explained by a measured third factor."
  ],
  key:"A confounder is linked to the exposure, causes the outcome and isn't on the causal pathway. Randomisation is the only way to control unknown confounders.",
  ref:"BMJ Epidemiology for the Uninitiated; CEBM Catalogue of Bias"
},
{
  topic:"Effect modification (interaction)",
  stem:"A randomised trial of a new drug to prevent heart attacks reports an overall relative risk of 0.8. In a prespecified subgroup analysis, the relative risk is 0.6 in women and 1.0 in men, and a formal test for interaction is statistically significant.",
  lead:"What does this pattern show?",
  options:[
    "Confounding by sex",
    "Selection bias",
    "Regression to the mean",
    "Type II error in men",
    "Effect modification (interaction)"
  ],
  answer:4,
  explain:[
    "Effect modification (interaction) is when the size of the effect of an exposure or treatment genuinely differs according to a third variable, here sex.",
    "It's a real finding to describe and report separately for each subgroup, not a bias to remove. Reporting only the pooled RR of 0.8 would mislead both men and women.",
    "Confounding is different: it distorts the overall association, and stratifying gives similar estimates in each stratum that differ from the crude estimate.",
    "In an RCT, randomisation balances sex between arms, so sex can't confound the treatment effect.",
    "Subgroup findings should be prespecified, few in number, supported by a test for interaction and biologically plausible, because multiple subgroup analyses easily throw up chance findings."
  ],
  why:[
    "Randomisation balances sex between arms, so it can't confound; and confounding gives similar stratum-specific estimates, not different ones.",
    "Selection bias would distort the overall result rather than produce a genuine difference between subgroups.",
    "Regression to the mean is extreme measurements moving towards the average on retesting.",
    "A type II error might explain a missed effect in men, but the significant interaction test shows the difference between sexes is real.",
    ""
  ],
  key:"Effect modification: the treatment effect genuinely differs between subgroups. Report it by subgroup; don't adjust it away like a confounder.",
  ref:"BMJ Statistics at Square One; CONSORT (subgroup analyses)"
},
{
  topic:"Allocation concealment",
  stem:"In a surgical trial, the randomisation list was printed and pinned on the ward office wall, so the recruiting surgeons could see which treatment the next patient would get. Patients were not told which group they were in, and outcomes were assessed by a blinded observer. Investigators later noticed that sicker patients were more often enrolled when the next allocation was the standard operation.",
  lead:"Which aspect of trial conduct failed?",
  options:[
    "Blinding of outcome assessors",
    "Intention-to-treat analysis",
    "Block randomisation",
    "Allocation concealment",
    "Blinding of participants"
  ],
  answer:3,
  explain:[
    "Allocation concealment means that the person recruiting can't know or predict the next allocation until the patient has been irreversibly entered into the trial. It protects the randomisation sequence and prevents selection bias.",
    "Here surgeons could see the list and (consciously or not) chose which patients to enrol, so the groups differed at baseline.",
    "Good methods: central telephone or web-based randomisation, or sequentially numbered, sealed, opaque envelopes.",
    "Allocation concealment is different from blinding: concealment happens before and at allocation and is always possible; blinding happens after allocation and isn't always possible (for example in surgery).",
    "Trials with poor allocation concealment tend to overestimate treatment effects."
  ],
  why:[
    "Outcome assessors were blinded, so this didn't fail.",
    "ITT is an analysis strategy; it can't fix groups that were unbalanced at enrolment.",
    "Block randomisation is a way of generating the sequence to keep group sizes balanced; the problem was that the sequence was visible.",
    "",
    "Participants weren't told their allocation, and blinding of participants happens after allocation anyway."
  ],
  key:"Allocation concealment hides the next assignment from recruiters until a patient is enrolled, preventing selection bias. It differs from blinding, which happens after allocation.",
  ref:"CONSORT; Cochrane Handbook (risk of bias)"
},
{
  topic:"Incremental cost-effectiveness ratio and the NICE threshold",
  stem:"A new drug costs £40,000 more per patient than current treatment over a lifetime and is estimated to provide 1.6 extra quality-adjusted life years (QALYs) per patient.",
  lead:"What is the incremental cost-effectiveness ratio (ICER)?",
  options:[
    "£64,000 per QALY",
    "£40,000 per QALY",
    "£25,000 per QALY",
    "£2,500 per QALY",
    "£250,000 per QALY"
  ],
  answer:2,
  explain:[
    "ICER = difference in cost / difference in effect = £40,000 / 1.6 QALYs = £25,000 per QALY gained.",
    "A QALY combines length and quality of life: 1 QALY is one year in perfect health. A year with a utility of 0.5 counts as 0.5 QALY. Utilities are usually measured with the EQ-5D.",
    "Since April 2026 NICE's normal cost-effectiveness range for technology appraisals is £25,000 to £35,000 per QALY (previously £20,000 to £30,000). So this drug would be at the bottom of that range and likely to be considered cost-effective.",
    "Above the range, NICE needs increasingly strong reasons to recommend a technology. Highly specialised technologies for very rare conditions are judged against much higher thresholds.",
    "Cost-utility analysis (cost per QALY) lets different interventions across the NHS be compared on the same scale."
  ],
  why:[
    "£64,000 multiplies the extra cost by the QALYs gained instead of dividing.",
    "£40,000 is the extra cost alone, ignoring how many QALYs it buys.",
    "",
    "£2,500 is a decimal-place error (40,000 / 16).",
    "£250,000 is a decimal-place error the other way (40,000 / 0.16)."
  ],
  key:"ICER = extra cost / extra QALYs. NICE's standard range is now £25,000-£35,000 per QALY (from April 2026; previously £20,000-£30,000).",
  ref:"NICE health technology evaluations manual; NICE news: changes to NICE's cost-effectiveness thresholds confirmed"
},
{
  topic:"Wilson and Jungner screening criteria",
  stem:"A patient charity proposes national screening for a hypothetical neurological condition. It affects 1 in 200 adults and causes significant disability. A cheap, well-tolerated blood test detects it years before symptoms, and its natural history is well described. However, no treatment yet changes the course of the disease once it's found.",
  lead:"Which Wilson and Jungner criterion is not met?",
  options:[
    "The condition should be an important health problem",
    "There should be a recognisable latent or early symptomatic stage",
    "The natural history of the condition should be adequately understood",
    "There should be an accepted treatment for patients with recognised disease",
    "There should be a suitable test that is acceptable to the population"
  ],
  answer:3,
  explain:[
    "Wilson and Jungner (WHO, 1968) set out 10 principles for screening. Key ones: the condition is an important health problem; there's an accepted treatment; facilities for diagnosis and treatment are available; there's a latent or early symptomatic stage; there's a suitable, acceptable test; the natural history is understood; there's an agreed policy on whom to treat; the cost is balanced against overall medical spending; and case-finding is a continuing process.",
    "Without an effective treatment, finding the disease early only lengthens the time a person lives with the diagnosis, which adds anxiety and lead-time bias but no benefit.",
    "In the UK, the UK National Screening Committee assesses programmes against updated criteria, which also require RCT evidence that screening reduces mortality or morbidity and that benefits outweigh harms.",
    "Screening harms include false positives, false reassurance from false negatives, overdiagnosis and overtreatment."
  ],
  why:[
    "A condition affecting 1 in 200 adults with significant disability is an important health problem.",
    "Detection years before symptoms shows there's a latent stage.",
    "The stem says the natural history is well described.",
    "",
    "A cheap, well-tolerated blood test meets the requirement for a suitable, acceptable test."
  ],
  key:"Screening is only worthwhile if early detection can be acted on: Wilson and Jungner require an accepted treatment for the condition.",
  ref:"Wilson and Jungner, WHO Principles and Practice of Screening for Disease; UK National Screening Committee criteria"
},
{
  topic:"Forest plot: interpreting the pooled diamond",
  stem:"A meta-analysis pools 8 randomised trials of a drug versus placebo for preventing stroke. On the forest plot, 5 of the individual trials' confidence intervals cross the vertical line at an odds ratio of 1. The pooled diamond is centred on 0.82 and its 95% CI runs from 0.71 to 0.95.",
  lead:"Which is the correct interpretation?",
  options:[
    "The pooled result isn't significant because most individual trials cross the line of no effect",
    "The larger squares show the trials with the largest treatment effects",
    "The vertical line represents an odds ratio of 0",
    "The drug increases the odds of stroke by 18%",
    "The pooled result shows a statistically significant reduction in the odds of stroke"
  ],
  answer:4,
  explain:[
    "On a forest plot each trial is a square (point estimate) with a horizontal line (95% CI). The size of the square reflects the trial's weight in the meta-analysis, mainly its sample size and precision.",
    "The vertical line is the line of no effect: 1 for ratios (odds ratio, relative risk), 0 for differences.",
    "The diamond is the pooled estimate; its centre is the point estimate and its width the 95% CI. Here the whole diamond (0.71 to 0.95) is to the left of 1, so the drug significantly reduces the odds of stroke, by about 18%.",
    "Pooling increases precision, so a meta-analysis can show a significant effect even when most individual trials were too small to do so.",
    "Check heterogeneity (I² and the chi-squared test) and whether the outcome scale is 'favours treatment' on the left or right before interpreting."
  ],
  why:[
    "Pooling gives a more precise estimate; the diamond itself excludes 1, so the pooled result is significant.",
    "Square size shows each trial's weight (precision), not the size of its effect.",
    "For odds ratios the line of no effect is 1; 0 is the null value only for differences.",
    "An OR of 0.82 is an 18% reduction in odds, not an increase.",
    ""
  ],
  key:"On a forest plot, if the pooled diamond doesn't touch the line of no effect, the pooled result is statistically significant. Square size shows weight.",
  ref:"Cochrane Handbook (forest plots)"
},
{
  topic:"Choosing a correlation coefficient: Spearman",
  stem:"A study in a pain clinic looks at whether patients' pain scores on a 0-10 numerical rating scale are related to the number of days they've taken off work in the past year. Days off work are heavily positively skewed, with most patients taking few days and a small number taking many.",
  lead:"Which is the most appropriate statistic to describe the strength of the relationship?",
  options:[
    "Pearson's correlation coefficient",
    "Spearman's rank correlation coefficient",
    "Chi-squared test",
    "Paired t-test",
    "One-way ANOVA"
  ],
  answer:1,
  explain:[
    "Spearman's rank correlation coefficient (rho) is the non-parametric measure of association between two variables. It ranks the data and measures how well the relationship is described by a monotonic (consistently increasing or decreasing) trend.",
    "It's used for ordinal data (like a pain score) or continuous data that aren't normally distributed or contain outliers (like skewed days off work).",
    "Pearson's correlation coefficient (r) is the parametric version: it needs both variables to be continuous and approximately normally distributed, and it measures linear association.",
    "Correlation coefficients range from -1 to +1; 0 means no association. Correlation doesn't imply causation.",
    "Kendall's tau is an alternative rank correlation, often used with small samples or many tied ranks."
  ],
  why:[
    "Pearson's r assumes normally distributed continuous data and a linear relationship, which isn't the case with an ordinal score and skewed counts.",
    "",
    "Chi-squared compares frequencies of categorical variables, not the strength of a relationship between two ranked variables.",
    "A paired t-test compares means of the same variable measured twice in the same people.",
    "One-way ANOVA compares means across three or more groups."
  ],
  key:"Use Pearson's r for two normally distributed continuous variables and Spearman's rho for ordinal or skewed data.",
  ref:"BMJ Statistics at Square One (correlation)"
},
{
  topic:"Paired non-parametric test: Wilcoxon signed-rank",
  stem:"Twenty patients with knee osteoarthritis record their pain on a 0-10 numerical rating scale before and after a 6-week exercise programme. The differences between before and after scores are not normally distributed.",
  lead:"Which statistical test is most appropriate to compare the scores?",
  options:[
    "Mann-Whitney U test",
    "Paired t-test",
    "Wilcoxon signed-rank test",
    "Chi-squared test",
    "Kruskal-Wallis test"
  ],
  answer:2,
  explain:[
    "The data are paired (the same patients measured twice) and the differences aren't normally distributed, so the non-parametric paired test is needed: the Wilcoxon signed-rank test.",
    "It ranks the size of the differences within each pair and compares the sum of positive and negative ranks.",
    "Choosing a test: paired and parametric = paired t-test; paired and non-parametric = Wilcoxon signed-rank; two independent groups, parametric = unpaired t-test; independent, non-parametric = Mann-Whitney U.",
    "Three or more groups: one-way ANOVA (parametric) or Kruskal-Wallis (non-parametric). Categorical data: chi-squared (or Fisher's exact for small numbers); paired categorical data: McNemar's test."
  ],
  why:[
    "Mann-Whitney U is for two independent groups, not paired measurements in the same patients.",
    "A paired t-test assumes the differences are normally distributed, which they aren't here.",
    "",
    "Chi-squared compares categorical frequencies, not paired scores.",
    "Kruskal-Wallis compares three or more independent groups."
  ],
  key:"Paired data that aren't normally distributed: Wilcoxon signed-rank. Independent groups that aren't normal: Mann-Whitney U.",
  ref:"BMJ Statistics at Square One"
},
{
  topic:"Heterogeneity in meta-analysis: I²",
  stem:"A meta-analysis of 12 trials of an exercise intervention for depression reports a pooled standardised mean difference favouring exercise. The I² statistic is 82%, and the individual trial results on the forest plot vary widely, with little overlap in some of their confidence intervals.",
  lead:"What does the I² value mean?",
  options:[
    "About 82% of the variation in effect estimates between trials is due to real differences between the trials rather than chance",
    "82% of the trials found that exercise was beneficial",
    "There is an 82% probability that the pooled result is correct",
    "There is no important heterogeneity, because I² is below 90%",
    "There is an 82% chance of publication bias"
  ],
  answer:0,
  explain:[
    "I² describes the percentage of the variability in effect estimates that's due to heterogeneity (true differences between studies) rather than sampling error (chance).",
    "Rough Cochrane guide: 0-40% might not be important; 30-60% may be moderate; 50-90% may be substantial; 75-100% considerable. So 82% is substantial to considerable heterogeneity.",
    "Heterogeneity may come from differences in populations, interventions (type, intensity), outcomes or study quality. Authors should explore it, for example by subgroup analysis or meta-regression.",
    "With important heterogeneity a random-effects model is often used, which gives a wider CI. If heterogeneity is very high, pooling into a single number may not be sensible at all.",
    "Visual clues on a forest plot: confidence intervals that don't overlap and point estimates scattered on both sides of the line of no effect."
  ],
  why:[
    "",
    "I² doesn't count how many trials favour the intervention.",
    "I² isn't the probability that the pooled result is correct.",
    "An I² of 82% is substantial heterogeneity; there's no 90% cut-off below which it's unimportant.",
    "Publication bias is assessed with a funnel plot or tests such as Egger's, not with I²."
  ],
  key:"I² is the percentage of between-study variation due to true heterogeneity rather than chance. Values above about 50% suggest substantial heterogeneity that should be explored.",
  ref:"Cochrane Handbook (heterogeneity)"
}
]);
