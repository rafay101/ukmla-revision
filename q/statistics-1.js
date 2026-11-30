addBatch("Statistics", [
{
  topic:"Sensitivity calculation",
  stem:"A new blood test for a cancer is evaluated in 1,000 people. 100 have the cancer (confirmed by biopsy), and 90 of them test positive. Of the 900 without the cancer, 45 test positive.",
  lead:"What is the sensitivity of the test?",
  options:[
    "90%",
    "95%",
    "67%",
    "99%",
    "10%"
  ],
  answer:0,
  explain:[
    "Sensitivity = true positives / all people with the disease = TP / (TP + FN) = 90 / 100 = 90%.",
    "Sensitivity is the proportion of people with the disease who test positive. A highly sensitive test has few false negatives, so a negative result helps rule the disease out ('SnNout').",
    "2x2 table: TP = 90, FN = 10, FP = 45, TN = 855.",
    "Sensitivity and specificity are properties of the test and don't change with prevalence.",
    "Screening tests usually prioritise high sensitivity so that few cases are missed."
  ],
  why:[
    "",
    "95% is the specificity (855/900).",
    "67% is the positive predictive value (90/135).",
    "99% is close to the negative predictive value (855/865).",
    "10% is the false negative rate (10/100)."
  ],
  key:"Sensitivity = TP / (TP + FN): the proportion of diseased people who test positive. 'SnNout': a negative result on a sensitive test rules out disease.",
  ref:"Standard epidemiology (diagnostic test accuracy)"
},
{
  topic:"Specificity calculation",
  stem:"A blood test for ovarian cancer is evaluated in 1,000 women. 100 have ovarian cancer, and 90 of them test positive. Of the 900 without it, 45 test positive.",
  lead:"What is the specificity of the test?",
  options:[
    "90%",
    "67%",
    "95%",
    "5%",
    "99%"
  ],
  answer:2,
  explain:[
    "Specificity = true negatives / all people without the disease = TN / (TN + FP) = 855 / 900 = 95%.",
    "Specificity is the proportion of people without the disease who test negative. A highly specific test has few false positives, so a positive result helps rule the disease in ('SpPin').",
    "The false positive rate = 1 - specificity = 45/900 = 5%.",
    "Confirmatory tests usually prioritise high specificity.",
    "Specificity, like sensitivity, isn't affected by disease prevalence."
  ],
  why:[
    "90% is the sensitivity.",
    "67% is the PPV.",
    "",
    "5% is the false positive rate (1 - specificity).",
    "99% is close to the NPV."
  ],
  key:"Specificity = TN / (TN + FP): the proportion of non-diseased people who test negative. 'SpPin': a positive result on a specific test rules in disease.",
  ref:"Standard epidemiology (diagnostic test accuracy)"
},
{
  topic:"Positive predictive value",
  stem:"A screening blood test for bowel cancer is studied in 1,000 adults. 100 have bowel cancer, of whom 90 test positive. Of the 900 without bowel cancer, 45 test positive.",
  lead:"What is the positive predictive value (PPV) of the test in this population?",
  options:[
    "90%",
    "95%",
    "99%",
    "45%",
    "67%"
  ],
  answer:4,
  explain:[
    "PPV = true positives / all positive tests = TP / (TP + FP) = 90 / (90 + 45) = 90 / 135 = 67%.",
    "The PPV is the probability that a person with a positive test truly has the disease.",
    "Predictive values depend on prevalence. As prevalence falls, PPV falls and NPV rises. A test used in a low-prevalence screening population will have more false positives relative to true positives.",
    "This is why positive screening results usually need confirmatory testing.",
    "Here, prevalence is 10% (100/1,000)."
  ],
  why:[
    "90% is the sensitivity.",
    "95% is the specificity.",
    "99% is approximately the NPV.",
    "45 is the number of false positives, not a percentage.",
    ""
  ],
  key:"PPV = TP / (TP + FP). Predictive values change with prevalence: low prevalence means a lower PPV and a higher NPV.",
  ref:"Standard epidemiology (diagnostic test accuracy)"
},
{
  topic:"Negative predictive value",
  stem:"A rapid test for lung cancer is assessed in 1,000 smokers. 100 have lung cancer, and 90 of these test positive. Among the 900 without lung cancer, 45 test positive.",
  lead:"What is the negative predictive value (NPV) of the test?",
  options:[
    "90%",
    "98.8%",
    "95%",
    "67%",
    "10%"
  ],
  answer:1,
  explain:[
    "NPV = true negatives / all negative tests = TN / (TN + FN) = 855 / (855 + 10) = 855 / 865 = 98.8%.",
    "The NPV is the probability that a person with a negative test truly doesn't have the disease.",
    "NPV increases as prevalence decreases, which is why negative results in low-prevalence populations are reassuring.",
    "TN = 900 - 45 = 855. FN = 100 - 90 = 10.",
    "Unlike sensitivity and specificity, PPV and NPV can't be transferred directly to a population with a different prevalence."
  ],
  why:[
    "90% is the sensitivity.",
    "",
    "95% is the specificity.",
    "67% is the PPV.",
    "10% is the prevalence."
  ],
  key:"NPV = TN / (TN + FN). It rises as prevalence falls.",
  ref:"Standard epidemiology (diagnostic test accuracy)"
},
{
  topic:"Positive likelihood ratio",
  stem:"A test has a sensitivity of 90% and a specificity of 95%.",
  lead:"What is its positive likelihood ratio?",
  options:[
    "0.11",
    "1.9",
    "0.85",
    "18",
    "95"
  ],
  answer:3,
  explain:[
    "Positive likelihood ratio (LR+) = sensitivity / (1 - specificity) = 0.90 / 0.05 = 18.",
    "Negative likelihood ratio (LR-) = (1 - sensitivity) / specificity = 0.10 / 0.95 = 0.105.",
    "LR+ above 10 gives a large increase in the probability of disease after a positive test. LR- below 0.1 gives a large decrease after a negative test.",
    "Likelihood ratios don't depend on prevalence. They convert pre-test odds to post-test odds: post-test odds = pre-test odds x LR (as used in Fagan's nomogram).",
    "An LR of 1 means the test doesn't change the probability of disease."
  ],
  why:[
    "0.11 is the negative likelihood ratio.",
    "This is the sum of sensitivity and specificity, not a likelihood ratio.",
    "This value isn't a standard calculation.",
    "",
    "95 is the specificity percentage."
  ],
  key:"LR+ = sensitivity / (1 - specificity). LR- = (1 - sensitivity) / specificity. Post-test odds = pre-test odds x LR.",
  ref:"Standard epidemiology (diagnostic test accuracy)"
},
{
  topic:"Number needed to treat",
  stem:"In a randomised controlled trial of a new anticoagulant in AF, 20% of the placebo group had a stroke within 5 years, compared with 15% of the treatment group.",
  lead:"What is the number needed to treat (NNT) to prevent one stroke over 5 years?",
  options:[
    "5",
    "4",
    "15",
    "20",
    "35"
  ],
  answer:3,
  explain:[
    "Absolute risk reduction (ARR) = control event rate - experimental event rate = 20% - 15% = 5% (0.05).",
    "NNT = 1 / ARR = 1 / 0.05 = 20. So 20 people need to be treated for 5 years to prevent one stroke.",
    "Always round the NNT up to the next whole number.",
    "Number needed to harm (NNH) = 1 / absolute risk increase for an adverse effect.",
    "NNT should always be quoted with the time period and the outcome."
  ],
  why:[
    "5 is the ARR as a percentage, not the NNT.",
    "4 would be the NNT if the ARR were 25%. That figure is the relative risk reduction.",
    "15 is the treatment group event rate.",
    "",
    "This isn't derived from the data."
  ],
  key:"NNT = 1 / ARR (absolute risk reduction). Here 1 / (0.20 - 0.15) = 20. Round up.",
  ref:"Standard epidemiology (measures of treatment effect)"
},
{
  topic:"Relative risk reduction",
  stem:"A randomised trial of a BP-lowering drug finds a 5-year stroke rate of 20% with placebo and 15% with active treatment.",
  lead:"What is the relative risk reduction (RRR)?",
  options:[
    "5%",
    "25%",
    "75%",
    "15%",
    "33%"
  ],
  answer:1,
  explain:[
    "RRR = (control event rate - experimental event rate) / control event rate = (20% - 15%) / 20% = 5% / 20% = 25%.",
    "Equivalently, RRR = 1 - relative risk = 1 - 0.75 = 0.25.",
    "Relative measures can make a treatment sound more impressive than absolute measures, especially when baseline risk is low. Here the RRR is 25% but the ARR is only 5%.",
    "Patients and clinicians generally find absolute risk and NNT more meaningful for decisions.",
    "The ARR depends on baseline risk, while the RRR is often similar across risk groups."
  ],
  why:[
    "5% is the absolute risk reduction.",
    "",
    "75% is the relative risk expressed as a percentage.",
    "15% is the treatment group event rate.",
    "This isn't derived correctly."
  ],
  key:"RRR = (CER - EER) / CER = 1 - RR. Relative measures exaggerate the benefit compared with absolute measures (ARR, NNT).",
  ref:"Standard epidemiology (measures of treatment effect)"
},
{
  topic:"Relative risk",
  stem:"A trial of a lipid-lowering drug reports that stroke occurred in 15% of treated patients and 20% of placebo patients over 5 years.",
  lead:"What is the relative risk (risk ratio) of stroke with treatment compared with placebo?",
  options:[
    "0.75",
    "1.33",
    "0.05",
    "0.25",
    "20"
  ],
  answer:0,
  explain:[
    "Relative risk (RR) = risk in the exposed (treatment) group / risk in the unexposed (control) group = 0.15 / 0.20 = 0.75.",
    "RR below 1 means the treatment reduces risk. RR above 1 means increased risk. RR = 1 means no difference.",
    "RR is used in cohort studies and RCTs, where incidence can be measured. Case-control studies use odds ratios.",
    "When an outcome is rare, the odds ratio approximates the relative risk.",
    "Check whether the 95% confidence interval for the RR includes 1. If it does, the result isn't statistically significant at the 5% level."
  ],
  why:[
    "",
    "1.33 is the inverse (placebo relative to treatment).",
    "0.05 is the absolute risk reduction.",
    "0.25 is the relative risk reduction.",
    "20 is the NNT."
  ],
  key:"Relative risk = risk in the exposed / risk in the unexposed. Below 1 is protective. Used in cohort studies and RCTs.",
  ref:"Standard epidemiology (measures of association)"
},
{
  topic:"Odds ratio from a case-control study",
  stem:"A case-control study of lung cancer finds that 40 of 100 cases and 20 of 100 controls had occupational asbestos exposure.",
  lead:"What is the odds ratio for asbestos exposure?",
  options:[
    "2.0",
    "0.5",
    "2.67",
    "1.5",
    "4.0"
  ],
  answer:2,
  explain:[
    "Odds ratio = (odds of exposure in cases) / (odds of exposure in controls) = (40/60) / (20/80) = 0.667 / 0.25 = 2.67.",
    "Using the 2x2 table: OR = ad / bc = (40 x 80) / (60 x 20) = 3,200 / 1,200 = 2.67.",
    "Case-control studies select participants by outcome, so incidence and relative risk can't be calculated directly. The odds ratio is used instead.",
    "When the disease is rare, the OR approximates the RR.",
    "An OR of 2.67 means the odds of asbestos exposure were about 2.7 times higher in cases than in controls."
  ],
  why:[
    "2.0 is the ratio of proportions (0.4/0.2), not the odds ratio.",
    "0.5 is the inverse of the proportion ratio.",
    "",
    "This value isn't derived from the data.",
    "This value isn't derived from the data."
  ],
  key:"Odds ratio = ad / bc (cases exposed x controls unexposed / cases unexposed x controls exposed). Used in case-control studies, and it approximates RR when the disease is rare.",
  ref:"Standard epidemiology (case-control studies)"
},
{
  topic:"Choosing a study design: rare disease",
  stem:"Researchers want to investigate whether childhood exposure to a certain pesticide is associated with a rare childhood brain tumour, which affects about 1 in 50,000 children.",
  lead:"Which study design is most appropriate?",
  options:[
    "Randomised controlled trial",
    "Prospective cohort study",
    "Cross-sectional survey",
    "Ecological study",
    "Case-control study"
  ],
  answer:4,
  explain:[
    "Case-control studies start with people who have the outcome (cases) and people without it (controls), then look back at past exposures. They are efficient for rare diseases and diseases with long latency, and are relatively quick and cheap.",
    "Weaknesses: recall bias and selection bias, they can't calculate incidence or relative risk directly (they use odds ratios), and they establish temporal relationships less well.",
    "Cohort studies follow exposed and unexposed groups forward to see who develops the outcome. They are good for rare exposures and multiple outcomes, and they give incidence and relative risk. But they would need an enormous sample and long follow-up for a rare disease.",
    "An RCT would be unethical, because it would mean deliberately exposing children to a potentially harmful pesticide.",
    "Cross-sectional studies measure prevalence at one time point. Ecological studies compare populations and are prone to the ecological fallacy."
  ],
  why:[
    "Randomising children to a harmful exposure is unethical.",
    "A cohort would need a huge sample and long follow-up for such a rare outcome.",
    "A cross-sectional study can't establish temporal sequence and would capture very few cases.",
    "Ecological studies risk the ecological fallacy.",
    ""
  ],
  key:"Rare disease means a case-control study (odds ratio, recall bias). Rare exposure or multiple outcomes means a cohort study (relative risk, incidence).",
  ref:"Standard epidemiology (study designs)"
},
{
  topic:"Choosing a study design: incidence and multiple outcomes",
  stem:"Researchers want to measure the incidence of several outcomes (heart disease, stroke and dementia) among shift workers compared with day workers, following them over 20 years.",
  lead:"Which study design is most appropriate?",
  options:[
    "Case-control study",
    "Case series",
    "Prospective cohort study",
    "Cross-sectional study",
    "Crossover trial"
  ],
  answer:2,
  explain:[
    "Prospective cohort studies follow people grouped by exposure (shift work versus day work) forward in time and record new outcomes.",
    "Strengths: they establish temporal sequence, allow calculation of incidence and relative risk, can study multiple outcomes from one exposure, and suit rare exposures.",
    "Weaknesses: expensive, time-consuming, loss to follow-up (attrition bias), and confounding (because exposure isn't randomised).",
    "Retrospective (historical) cohort studies use existing records to look back over time.",
    "Bradford Hill criteria help judge causality: strength, consistency, specificity, temporality, biological gradient (dose-response), plausibility, coherence, experiment and analogy."
  ],
  why:[
    "Case-control studies are for a single rare outcome and can't measure incidence.",
    "A case series has no comparison group.",
    "",
    "Cross-sectional studies measure prevalence at one point in time.",
    "Crossover trials test interventions in chronic stable conditions."
  ],
  key:"Cohort studies measure incidence and relative risk, suit multiple outcomes and rare exposures, and establish temporality. Their weaknesses are cost, time and loss to follow-up.",
  ref:"Standard epidemiology (study designs)"
},
{
  topic:"Type I error",
  stem:"A trial concludes that a new drug reduces mortality (p = 0.03). Later, larger trials show that the drug has no effect on mortality.",
  lead:"Which type of error did the original trial most likely make?",
  options:[
    "Type II error",
    "Selection bias only",
    "Lack of power",
    "Observer bias only",
    "Type I error (false positive)"
  ],
  answer:4,
  explain:[
    "A type I error (alpha) is rejecting the null hypothesis when it is true: concluding there is an effect when there isn't (a false positive). Its probability is the significance level (usually 0.05).",
    "A type II error (beta) is failing to reject the null hypothesis when it is false: missing a real effect (a false negative). It is often caused by an underpowered study (too small a sample).",
    "Power = 1 - beta: the probability of detecting a true effect, usually set at 80-90%.",
    "Multiple comparisons increase the risk of type I error (corrections such as Bonferroni can help).",
    "A p value of 0.03 means that if the null hypothesis were true, results this extreme would occur 3% of the time. It isn't the probability that the null hypothesis is true."
  ],
  why:[
    "A type II error is a false negative, missing a real effect.",
    "Bias may contribute, but the statistical error described is a false positive.",
    "Lack of power leads to type II errors.",
    "Bias may contribute, but the error described is a false positive.",
    ""
  ],
  key:"Type I error (alpha) is a false positive (rejecting a true null). Type II error (beta) is a false negative (missing a true effect). Power = 1 - beta.",
  ref:"Standard medical statistics (hypothesis testing)"
},
{
  topic:"Statistical power",
  stem:"A trial of a new antihypertensive finds no significant difference in stroke rate compared with standard treatment. The study recruited only 120 patients. The researchers want to reduce the chance of missing a real clinically important effect in the next trial.",
  lead:"What is the most effective way to increase the power of the study?",
  options:[
    "Lower the significance level from 0.05 to 0.01",
    "Increase the sample size",
    "Use a non-parametric test",
    "Reduce the follow-up period",
    "Use a smaller expected effect size in the calculation"
  ],
  answer:1,
  explain:[
    "Power is the probability of detecting a true effect (1 - beta), typically set at 80% or 90%.",
    "Power increases with a larger sample size, a larger effect size, less variability (smaller standard deviation) in the measurements, and a higher significance level (alpha, e.g. 0.05 rather than 0.01).",
    "A sample size calculation before the trial uses the expected effect size (the minimal clinically important difference), variability, alpha and the desired power.",
    "Underpowered studies risk type II errors (false negatives). A non-significant result in an underpowered trial doesn't prove there is no effect.",
    "Increasing the sample size also narrows confidence intervals (greater precision)."
  ],
  why:[
    "A lower alpha reduces power (makes significance harder to reach).",
    "",
    "Non-parametric tests are generally less powerful when data are normally distributed.",
    "Shorter follow-up means fewer events and less power.",
    "A smaller effect size needs a larger sample for the same power, so it doesn't increase power."
  ],
  key:"Power = 1 - beta. It increases with sample size, effect size and alpha, and falls with variability. Underpowered studies risk type II errors.",
  ref:"Standard medical statistics (sample size and power)"
},
{
  topic:"Choosing a statistical test: comparing two means",
  stem:"Researchers compare mean systolic blood pressure (normally distributed) between two independent groups of patients: one given drug A and one given drug B.",
  lead:"Which statistical test is most appropriate?",
  options:[
    "Chi-squared test",
    "Paired t-test",
    "Mann-Whitney U test",
    "Unpaired (independent samples) t-test",
    "Wilcoxon signed-rank test"
  ],
  answer:3,
  explain:[
    "Choosing a test depends on the data type (continuous or categorical), the distribution (parametric if normal), and whether the groups are independent or paired.",
    "Continuous, normally distributed data with 2 independent groups: unpaired (Student's) t-test. With 3 or more groups: one-way ANOVA.",
    "Continuous, normal, paired data (e.g. before and after in the same people): paired t-test.",
    "Non-parametric equivalents: Mann-Whitney U test (2 independent groups), Wilcoxon signed-rank test (paired), Kruskal-Wallis test (3 or more groups).",
    "Categorical data: chi-squared test (or Fisher's exact test for small expected numbers). Correlation: Pearson (parametric) or Spearman (non-parametric)."
  ],
  why:[
    "Chi-squared is for categorical data.",
    "A paired t-test is for related measurements in the same individuals.",
    "Mann-Whitney is for non-normally distributed data.",
    "",
    "Wilcoxon signed-rank is for paired non-parametric data."
  ],
  key:"Two independent groups of normal continuous data: unpaired t-test. Paired: paired t-test. Non-normal: Mann-Whitney (independent) or Wilcoxon (paired). Categorical: chi-squared.",
  ref:"Standard medical statistics (choosing tests)"
},
{
  topic:"Choosing a statistical test: categorical data",
  stem:"A study compares the proportion of patients who develop a wound infection (yes or no) after surgery with antibiotic prophylaxis versus without. There are 300 patients in each group, with adequate expected counts in every cell.",
  lead:"Which statistical test is most appropriate?",
  options:[
    "Chi-squared test",
    "Unpaired t-test",
    "Pearson correlation",
    "Paired t-test",
    "One-way ANOVA"
  ],
  answer:0,
  explain:[
    "The outcome (infection yes or no) is categorical (binary), compared between 2 independent groups. The chi-squared test compares observed and expected frequencies in a contingency table.",
    "Fisher's exact test is used instead when expected counts in any cell are small (e.g. below 5).",
    "McNemar's test is used for paired categorical data (e.g. before and after in the same individuals).",
    "t-tests and ANOVA compare means of continuous data.",
    "Logistic regression can model a binary outcome while adjusting for confounders."
  ],
  why:[
    "",
    "t-tests are for continuous data.",
    "Correlation assesses the association between two continuous variables.",
    "A paired t-test is for paired continuous data.",
    "ANOVA compares means across 3 or more groups."
  ],
  key:"Categorical outcome between independent groups: chi-squared (Fisher's exact if expected counts are small). Paired categorical: McNemar's.",
  ref:"Standard medical statistics (choosing tests)"
},
{
  topic:"Non-parametric test for two independent groups",
  stem:"Researchers compare length of hospital stay (days), which is heavily right-skewed, between patients managed on a new enhanced recovery pathway and those on standard care. The two groups contain different patients.",
  lead:"Which statistical test is most appropriate?",
  options:[
    "Unpaired t-test",
    "Mann-Whitney U test",
    "Paired t-test",
    "Wilcoxon signed-rank test",
    "Chi-squared test"
  ],
  answer:1,
  explain:[
    "Length of stay is continuous but skewed (not normally distributed), so a non-parametric test is appropriate.",
    "Mann-Whitney U test (Wilcoxon rank-sum test): compares 2 independent groups of non-normally distributed (or ordinal) data, using ranks.",
    "Wilcoxon signed-rank test: compares 2 paired or related samples of non-normal data.",
    "Kruskal-Wallis test: 3 or more independent groups of non-normal data.",
    "For skewed data, report the median and interquartile range rather than the mean and standard deviation."
  ],
  why:[
    "A t-test assumes normality, which skewed data violates.",
    "",
    "The groups are independent and the data aren't normal.",
    "Wilcoxon signed-rank is for paired data.",
    "Chi-squared is for categorical data."
  ],
  key:"Skewed continuous data with 2 independent groups: Mann-Whitney U. Paired: Wilcoxon signed-rank. Report the median and IQR.",
  ref:"Standard medical statistics (choosing tests)"
},
{
  topic:"Normal distribution",
  stem:"In a large population, adult haemoglobin values are normally distributed with a mean of 140 g/L and a standard deviation of 10 g/L.",
  lead:"Approximately what proportion of the population will have a haemoglobin between 120 and 160 g/L?",
  options:[
    "95%",
    "68%",
    "99.7%",
    "50%",
    "34%"
  ],
  answer:0,
  explain:[
    "In a normal distribution: about 68% of values lie within 1 SD of the mean, about 95% within 2 SD (precisely 1.96 SD), and about 99.7% within 3 SD.",
    "120-160 g/L is the mean plus or minus 2 SD (140 plus or minus 20), so about 95%.",
    "Reference ranges in laboratory medicine are often defined as the central 95% (mean plus or minus 1.96 SD), so 5% of healthy people fall outside the 'normal' range.",
    "In a normal distribution, the mean, median and mode are equal, and the curve is symmetrical.",
    "The standard deviation describes spread in the data. The standard error describes the precision of the mean estimate."
  ],
  why:[
    "",
    "68% is within 1 SD (130-150).",
    "99.7% is within 3 SD (110-170).",
    "50% lies on either side of the mean.",
    "34% lies between the mean and 1 SD on one side."
  ],
  key:"Normal distribution: about 68% within 1 SD, 95% within 2 SD (1.96), and 99.7% within 3 SD. Reference ranges cover the central 95%.",
  ref:"Standard medical statistics (distributions)"
},
{
  topic:"Skewed distributions",
  stem:"Income data from a population show a long tail of very high earners to the right of the distribution.",
  lead:"How are the mean, median and mode most likely related?",
  options:[
    "Mean = median = mode",
    "Mean < median < mode",
    "Median > mean > mode",
    "Mean > median > mode",
    "Mode > mean > median"
  ],
  answer:3,
  explain:[
    "Positively (right) skewed distribution: a long tail to the right. Mean > median > mode, because extreme high values pull the mean towards the tail.",
    "Negatively (left) skewed distribution: a long tail to the left. Mean < median < mode.",
    "Symmetrical normal distribution: mean = median = mode.",
    "For skewed data, the median and interquartile range are better summary measures than the mean and standard deviation.",
    "Examples of positive skew in medicine include length of hospital stay, income, and many biomarker levels."
  ],
  why:[
    "This describes a symmetrical distribution.",
    "This describes negative (left) skew.",
    "This ordering doesn't occur in a typical skewed distribution.",
    "",
    "This ordering is incorrect."
  ],
  key:"Positive (right) skew: mean > median > mode. Negative skew: mean < median < mode. Use the median and IQR for skewed data.",
  ref:"Standard medical statistics (descriptive statistics)"
},
{
  topic:"Interpreting a confidence interval",
  stem:"A cohort study reports that regular NSAID use is associated with a relative risk of colorectal cancer of 0.85 (95% confidence interval 0.68 to 1.06).",
  lead:"How should this result be interpreted?",
  options:[
    "NSAIDs significantly reduce colorectal cancer risk by 15%",
    "NSAIDs significantly increase colorectal cancer risk",
    "The result proves NSAIDs have no effect",
    "The relative risk is 1.06",
    "The result isn't statistically significant at the 5% level, because the confidence interval includes 1"
  ],
  answer:4,
  explain:[
    "A 95% confidence interval is the range within which the true population value is likely to lie. If the study were repeated many times, 95% of the intervals would contain the true value.",
    "For ratios (RR, OR, HR), the null value is 1. If the 95% CI includes 1, the result isn't statistically significant at p < 0.05.",
    "For differences (mean difference, ARR), the null value is 0.",
    "A non-significant result doesn't prove there is no effect. The CI here is compatible with a 32% reduction or a 6% increase, so the study may be underpowered.",
    "Narrower CIs indicate more precise estimates (larger samples)."
  ],
  why:[
    "The CI includes 1, so the reduction isn't statistically significant.",
    "The point estimate suggests a reduction, and the CI includes 1.",
    "Absence of significance doesn't prove absence of effect.",
    "1.06 is the upper limit of the CI.",
    ""
  ],
  key:"A 95% CI for a ratio that crosses 1 (or for a difference that crosses 0) means the result isn't significant at p < 0.05. Non-significance doesn't prove there is no effect.",
  ref:"Standard medical statistics (confidence intervals)"
},
{
  topic:"Screening bias: lead-time bias",
  stem:"A new screening programme detects a cancer 2 years earlier than it would have been diagnosed clinically. Survival from diagnosis appears 2 years longer in screened patients, but the age at death is unchanged.",
  lead:"Which bias best explains the apparent improvement in survival?",
  options:[
    "Length-time bias",
    "Recall bias",
    "Lead-time bias",
    "Attrition bias",
    "Publication bias"
  ],
  answer:2,
  explain:[
    "Lead-time bias: screening detects disease earlier, so survival measured from diagnosis appears longer even if the time of death is unchanged. The extra 'survival' is just earlier diagnosis.",
    "Length-time bias: screening preferentially detects slower-growing, less aggressive tumours (which have a longer preclinical phase), making screen-detected cancers appear to have a better prognosis.",
    "Overdiagnosis: detecting disease that would never have caused symptoms or death (e.g. some prostate cancers or DCIS).",
    "To avoid these biases, screening is best evaluated by RCTs using disease-specific mortality rather than survival from diagnosis.",
    "Wilson and Jungner criteria are used to assess whether screening for a condition is appropriate."
  ],
  why:[
    "Length-time bias concerns detecting slow-growing tumours, not earlier diagnosis with an unchanged death time.",
    "Recall bias affects retrospective self-reported exposure data.",
    "",
    "Attrition bias is caused by loss to follow-up.",
    "Publication bias concerns which studies get published."
  ],
  key:"Lead-time bias: earlier diagnosis makes survival look longer with no change in death time. Length-time bias: screening picks up slow-growing disease. Evaluate screening by mortality in RCTs.",
  ref:"Standard epidemiology (screening); UK National Screening Committee"
},
{
  topic:"Incidence and prevalence",
  stem:"A new treatment for a chronic incurable disease prolongs survival but doesn't cure the disease or change the rate at which new cases occur.",
  lead:"What effect will this have on the incidence and prevalence of the disease?",
  options:[
    "Incidence increases and prevalence increases",
    "Incidence decreases and prevalence decreases",
    "Incidence unchanged and prevalence decreases",
    "Incidence decreases and prevalence unchanged",
    "Incidence unchanged and prevalence increases"
  ],
  answer:4,
  explain:[
    "Incidence: the number of new cases in a population over a specified period (a rate, e.g. per 100,000 per year).",
    "Prevalence: the proportion of a population with the disease at a point in time (point prevalence) or over a period (period prevalence).",
    "In a steady state, prevalence is approximately incidence x average duration of disease.",
    "A treatment that prolongs survival without cure increases the duration of disease, so prevalence rises while incidence is unchanged.",
    "Conversely, a rapidly fatal disease or a quick cure reduces prevalence. Prevention reduces incidence."
  ],
  why:[
    "The rate of new cases is unchanged.",
    "Longer survival increases prevalence.",
    "Longer survival increases prevalence.",
    "Incidence is unchanged.",
    ""
  ],
  key:"Prevalence is approximately incidence x duration. Prolonging survival without cure raises prevalence but not incidence. Prevention lowers incidence.",
  ref:"Standard epidemiology (measures of disease frequency)"
},
{
  topic:"Intention-to-treat analysis",
  stem:"In an RCT comparing surgery with medical management, 15% of patients allocated to surgery didn't have the operation, and 10% of the medical group crossed over to surgery. The investigators analyse all patients in the groups to which they were originally randomised.",
  lead:"What is this approach called, and what is its main advantage?",
  options:[
    "Per-protocol analysis; it shows the effect in patients who completed treatment",
    "As-treated analysis; it reduces bias",
    "Subgroup analysis; it increases power",
    "Intention-to-treat analysis; it preserves the benefits of randomisation and reflects real-world effectiveness",
    "Interim analysis; it allows early stopping"
  ],
  answer:3,
  explain:[
    "Intention-to-treat (ITT) analysis: everyone is analysed in the group they were randomised to, regardless of whether they received or completed the treatment.",
    "Advantages: it preserves the balance of known and unknown confounders achieved by randomisation, avoids bias from non-random dropout or crossover, and reflects real-world effectiveness. It tends to be conservative (it may underestimate efficacy).",
    "Per-protocol analysis includes only participants who completed treatment as allocated. It estimates efficacy under ideal conditions but loses randomisation and introduces bias.",
    "CONSORT recommends reporting ITT as the primary analysis (often with per-protocol as a secondary analysis, especially in non-inferiority trials).",
    "Randomisation removes selection bias and balances confounders. Allocation concealment and blinding reduce selection and performance or detection bias."
  ],
  why:[
    "This describes per-protocol analysis, which is prone to bias.",
    "As-treated analysis breaks randomisation and introduces bias.",
    "This isn't subgroup analysis.",
    "",
    "Interim analyses are planned looks at accumulating data."
  ],
  key:"Intention-to-treat analysis: analyse participants as randomised. It preserves randomisation, reflects real-world effectiveness and is conservative. Per-protocol estimates efficacy but is biased.",
  ref:"CONSORT statement; standard trial methodology"
},
{
  topic:"Hierarchy of evidence",
  stem:"A guideline committee is assessing evidence on whether a drug reduces cardiovascular events.",
  lead:"Which source generally provides the highest level of evidence for treatment effectiveness?",
  options:[
    "A single large cohort study",
    "Expert opinion",
    "A systematic review and meta-analysis of high-quality randomised controlled trials",
    "A case-control study",
    "A case series"
  ],
  answer:2,
  explain:[
    "The hierarchy of evidence for therapy questions, from highest: systematic review and meta-analysis of RCTs, then individual high-quality RCTs, cohort studies, case-control studies, case series or case reports, and finally expert opinion.",
    "Systematic reviews use a comprehensive, reproducible search strategy, with quality assessment and synthesis. Meta-analysis statistically pools results (shown in forest plots).",
    "Heterogeneity between studies (assessed with the I² statistic) affects whether pooling is appropriate (fixed versus random effects).",
    "GRADE assesses the certainty of evidence (high, moderate, low, very low), considering risk of bias, inconsistency, indirectness, imprecision and publication bias.",
    "The quality of a systematic review depends on the quality of the included studies."
  ],
  why:[
    "A single cohort study is observational and prone to confounding.",
    "Expert opinion is the lowest level of evidence.",
    "",
    "Case-control studies are below cohorts and RCTs.",
    "Case series have no comparison group."
  ],
  key:"Highest evidence for therapy: a systematic review and meta-analysis of RCTs, then RCTs, then cohort, case-control, case series and expert opinion. GRADE rates certainty.",
  ref:"Oxford CEBM levels of evidence; GRADE"
},
{
  topic:"Standard error of the mean",
  stem:"A study measures fasting glucose in 100 people. The sample mean is 5.4 mmol/L, and the standard deviation is 1.0 mmol/L.",
  lead:"What is the standard error of the mean?",
  options:[
    "0.1 mmol/L",
    "1.0 mmol/L",
    "0.01 mmol/L",
    "10 mmol/L",
    "0.54 mmol/L"
  ],
  answer:0,
  explain:[
    "Standard error of the mean (SEM) = SD / square root of n = 1.0 / 10 = 0.1 mmol/L.",
    "SD describes the variability of individual observations in the sample. SEM describes the precision of the estimated sample mean as an estimate of the population mean.",
    "95% confidence interval for the mean = mean plus or minus 1.96 x SEM = 5.4 plus or minus 0.196, giving about 5.20 to 5.60 mmol/L.",
    "Increasing the sample size reduces the SEM (narrower CIs, more precision), but doesn't change the SD of the population.",
    "Variance = SD squared."
  ],
  why:[
    "",
    "1.0 is the SD, not the SEM.",
    "This divides by n rather than the square root of n.",
    "This multiplies instead of divides.",
    "This isn't a correct calculation."
  ],
  key:"SEM = SD / square root of n. 95% CI = mean plus or minus 1.96 x SEM. A larger n gives a smaller SEM and a narrower CI.",
  ref:"Standard medical statistics (sampling)"
},
{
  topic:"Publication bias: funnel plot",
  stem:"A meta-analysis includes 18 trials of a supplement for depression. A funnel plot shows that small trials with negative or null results are largely missing, giving an asymmetrical plot.",
  lead:"What does this most likely indicate?",
  options:[
    "Selection bias within each trial",
    "Publication bias",
    "Recall bias",
    "Lead-time bias",
    "Confounding by indication"
  ],
  answer:1,
  explain:[
    "A funnel plot shows each study's effect size against a measure of its precision (e.g. sample size or standard error). Without bias, the plot looks like a symmetrical inverted funnel: small studies scatter widely, and large studies cluster near the true effect.",
    "Asymmetry, with missing small negative studies, suggests publication bias: studies with positive or significant results are more likely to be published. This tends to overestimate the treatment effect in meta-analyses.",
    "Other causes of asymmetry: small-study effects, true heterogeneity, and poor methodological quality of small studies.",
    "Ways to reduce publication bias: trial registration (e.g. ISRCTN, ClinicalTrials.gov) before recruitment, searching grey literature and trial registries, and contacting authors.",
    "Egger's test statistically assesses funnel plot asymmetry."
  ],
  why:[
    "Selection bias within trials affects individual study validity, not funnel plot asymmetry from missing studies.",
    "",
    "Recall bias affects retrospective self-reported exposures.",
    "Lead-time bias relates to screening.",
    "Confounding by indication affects observational studies of treatments."
  ],
  key:"An asymmetrical funnel plot with missing small negative studies suggests publication bias, which overestimates effects. Trial registration and grey literature searches reduce it.",
  ref:"Cochrane Handbook for Systematic Reviews of Interventions"
}
]);
