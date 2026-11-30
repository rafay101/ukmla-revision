addBatch("Cardiology", [
{
  topic:"Bradycardia with adverse features: first drug",
  stem:"A 78-year-old woman is brought in with dizziness and a near-faint. Her heart rate is 34/min, BP 78/44 mmHg, and she is pale and clammy. The ECG shows sinus bradycardia. She has IV access and is on a monitor.",
  lead:"What is the most appropriate immediate drug treatment?",
  options:[
    "Adenosine 6 mg IV",
    "Atropine 500 micrograms IV, repeated if needed up to a maximum of 3 mg",
    "Amiodarone 300 mg IV",
    "IV metoprolol",
    "Oral salbutamol"
  ],
  answer:1,
  explain:[
    "Resuscitation Council UK (2021) bradycardia algorithm: assess with ABCDE and look for adverse features (shock, syncope, myocardial ischaemia, heart failure).",
    "If there are adverse features, give atropine 500 micrograms IV, repeated every 3-5 minutes to a maximum of 3 mg.",
    "If atropine doesn't work, consider isoprenaline or adrenaline infusion, alternative drugs (aminophylline, glucagon for beta-blocker or calcium-channel blocker overdose), and transcutaneous pacing, while seeking expert help for transvenous pacing.",
    "Even without adverse features, risk of asystole (recent asystole, Mobitz II, complete heart block with broad QRS, ventricular pause over 3 seconds) needs expert help and preparation for pacing.",
    "Look for reversible causes: drugs (beta-blockers, calcium-channel blockers, digoxin), hyperkalaemia, hypothyroidism, hypothermia, inferior MI and raised intracranial pressure."
  ],
  why:[
    "Adenosine slows AV conduction and would worsen bradycardia.",
    "",
    "Amiodarone treats tachyarrhythmias and can worsen bradycardia.",
    "Beta-blockers slow the heart further.",
    "Salbutamol isn't a treatment for symptomatic bradycardia."
  ],
  key:"Bradycardia with adverse features: atropine 500 micrograms IV, repeated to 3 mg; then isoprenaline or adrenaline and pacing. Look for drugs and hyperkalaemia.",
  ref:"Resuscitation Council UK Adult bradycardia algorithm (2021)"
},
{
  topic:"Bradycardia not responding to atropine",
  stem:"A 70-year-old man with complete heart block remains hypotensive (BP 72/40 mmHg) and drowsy with a heart rate of 30/min, despite 3 mg of atropine in total. Expert help has been called and transvenous pacing is not yet available.",
  lead:"What is the most appropriate next step?",
  options:[
    "Give more atropine",
    "Adenosine",
    "IV furosemide",
    "Watch and wait for the cardiologist",
    "Start transcutaneous pacing (and/or an isoprenaline or adrenaline infusion) as a bridge to transvenous pacing"
  ],
  answer:4,
  explain:[
    "Atropine often fails in complete heart block with a broad-complex escape rhythm, because the block is below the AV node.",
    "Resuscitation Council UK: if atropine is ineffective, use interim measures: transcutaneous pacing (with analgesia and sedation), or an isoprenaline (5 micrograms/min) or adrenaline (2-10 micrograms/min) infusion.",
    "Arrange transvenous pacing urgently via cardiology, then a permanent pacemaker if no reversible cause is found.",
    "Check potassium, drug causes (beta-blockers, calcium-channel blockers, digoxin) and an ECG for inferior MI.",
    "Fist pacing can be used as a last resort if there is no output while preparing pacing."
  ],
  why:[
    "The maximum atropine dose (3 mg) has been given without effect.",
    "Adenosine blocks the AV node and would make things worse.",
    "Furosemide doesn't help bradycardia with hypotension.",
    "Delay in a shocked patient risks cardiac arrest.",
    ""
  ],
  key:"Symptomatic bradycardia unresponsive to 3 mg atropine: transcutaneous pacing or isoprenaline or adrenaline infusion as a bridge to transvenous pacing.",
  ref:"Resuscitation Council UK Adult bradycardia algorithm (2021)"
},
{
  topic:"Complete (third-degree) heart block: ECG",
  stem:"A 74-year-old man has had two blackouts this week without warning. His ECG shows regular P waves at 80/min and regular broad QRS complexes at 36/min, with no consistent relationship between the P waves and QRS complexes. Some P waves fall within T waves.",
  lead:"What is the rhythm?",
  options:[
    "Complete (third-degree) heart block",
    "Mobitz type I second-degree heart block",
    "Mobitz type II second-degree heart block",
    "First-degree heart block",
    "Sinus bradycardia"
  ],
  answer:0,
  explain:[
    "In complete heart block, no atrial impulses conduct to the ventricles. The P waves and QRS complexes are each regular but completely independent (AV dissociation), and the atrial rate is faster than the ventricular rate.",
    "A narrow-complex escape rhythm (junctional, about 40-60/min) suggests a block at the AV node. A broad-complex escape (ventricular, about 20-40/min) suggests a block lower down and is more unstable.",
    "Symptoms: syncope (Stokes-Adams attacks), dizziness, heart failure and fatigue. Signs: cannon 'a' waves in the JVP and variable intensity of the first heart sound.",
    "Causes: degenerative conduction disease, inferior MI (often transient), drugs, hyperkalaemia, Lyme disease, sarcoidosis, aortic valve disease or surgery, and congenital (maternal anti-Ro antibodies).",
    "Management: treat as for bradycardia if unstable. A permanent pacemaker is indicated in acquired complete heart block, especially with symptoms or a broad escape rhythm."
  ],
  why:[
    "",
    "Mobitz I shows progressive PR prolongation until a dropped beat, with a relationship between P and QRS.",
    "Mobitz II shows a constant PR interval with intermittently dropped QRS complexes, not complete dissociation.",
    "First-degree block is a prolonged PR interval with every P conducted.",
    "Sinus bradycardia has a P wave before every QRS."
  ],
  key:"Regular P waves and regular QRS complexes with no relationship between them is complete heart block. Broad escape rhythms are unstable and need pacing.",
  ref:"Resuscitation Council UK; ESC pacing guidelines"
},
{
  topic:"Mobitz type II heart block",
  stem:"A 69-year-old woman has had episodes of light-headedness. Her ECG shows a constant PR interval of 180 ms with occasional P waves not followed by a QRS complex, about every fourth beat. QRS duration is 130 ms with right bundle branch block. She is haemodynamically stable at rest.",
  lead:"What is the most appropriate management?",
  options:[
    "No treatment; reassure",
    "Start bisoprolol",
    "Refer urgently to cardiology for a permanent pacemaker",
    "Repeat the ECG in 1 year",
    "Start digoxin"
  ],
  answer:2,
  explain:[
    "Mobitz type II block: a constant PR interval with intermittent non-conducted P waves. The block is usually below the AV node (often with bundle branch block) and carries a high risk of progressing to complete heart block and asystole.",
    "Mobitz II is an indication for a permanent pacemaker, even without symptoms, and especially with symptoms such as light-headedness.",
    "Resuscitation Council UK lists Mobitz II as a 'risk of asystole' feature. Seek expert help and prepare for pacing if she deteriorates.",
    "Review and stop AV-nodal-blocking drugs, and check electrolytes.",
    "Mobitz type I (Wenckebach), with progressive PR lengthening, is usually benign and nodal."
  ],
  why:[
    "Mobitz II has a high risk of progressing to complete heart block. It isn't benign.",
    "Beta-blockers would worsen AV conduction.",
    "",
    "Delay risks syncope and asystole.",
    "Digoxin slows AV conduction and is contraindicated."
  ],
  key:"Mobitz II (constant PR with dropped beats, often with bundle branch block) needs a permanent pacemaker because of the risk of complete heart block.",
  ref:"ESC Guidelines on cardiac pacing; Resuscitation Council UK"
},
{
  topic:"Mobitz type I (Wenckebach) in a young athlete",
  stem:"A 22-year-old marathon runner has an ECG at a sports medical. It shows progressive lengthening of the PR interval over three beats followed by a non-conducted P wave, then the cycle repeats. This happens mainly at night on Holter monitoring. He has no symptoms and a normal echocardiogram. His resting heart rate is 48/min.",
  lead:"What is the most appropriate management?",
  options:[
    "Permanent pacemaker",
    "Stop all exercise permanently",
    "Start atropine tablets",
    "Reassure, as this is likely benign and related to high vagal tone; no treatment needed",
    "Urgent electrophysiology study"
  ],
  answer:3,
  explain:[
    "Mobitz type I (Wenckebach): progressive PR prolongation until a P wave isn't conducted. The block is usually within the AV node.",
    "In young, fit people, and during sleep, it is often a normal finding caused by high vagal tone. It improves with exercise or atropine.",
    "Asymptomatic Mobitz I with a narrow QRS needs no treatment.",
    "Investigate if there are symptoms (syncope, dizziness), a broad QRS (suggesting block lower down), or persistence during exercise.",
    "Other benign athletic ECG findings include sinus bradycardia, first-degree heart block, early repolarisation and isolated voltage criteria for LVH."
  ],
  why:[
    "Pacing isn't indicated for asymptomatic, nodal Wenckebach in an athlete.",
    "This finding doesn't require stopping exercise.",
    "There is no role for oral atropine.",
    "",
    "An EP study isn't needed for typical benign Wenckebach without symptoms."
  ],
  key:"Asymptomatic Mobitz I (Wenckebach), especially at night or in athletes, is usually benign vagal block and needs no treatment. Mobitz II needs pacing.",
  ref:"ESC Guidelines on cardiac pacing; sports cardiology ECG interpretation criteria"
},
{
  topic:"Stable supraventricular tachycardia: first step",
  stem:"A 28-year-old woman has had palpitations for 40 minutes. She is alert with BP 118/72 mmHg and no chest pain. The ECG shows a regular narrow-complex tachycardia at 186/min with no visible P waves.",
  lead:"What is the most appropriate first treatment?",
  options:[
    "Synchronised DC cardioversion",
    "IV amiodarone",
    "Vagal manoeuvres (e.g. modified Valsalva manoeuvre)",
    "IV digoxin",
    "Oral bisoprolol and discharge"
  ],
  answer:2,
  explain:[
    "A regular narrow-complex tachycardia without P waves in a young person is usually AV nodal re-entrant tachycardia (AVNRT) or AV re-entrant tachycardia (AVRT).",
    "Resuscitation Council UK: with no adverse features, start with vagal manoeuvres. The modified Valsalva manoeuvre (blowing into a syringe for 15 seconds while semi-recumbent, then lying flat with the legs raised) is more effective than the standard technique.",
    "If vagal manoeuvres fail, give adenosine as a rapid IV bolus (6 mg, then 12 mg, then 18 mg) with a flush, under ECG monitoring. Warn about transient chest tightness and a sense of doom.",
    "If adenosine is contraindicated (e.g. asthma) or fails, consider verapamil or a beta-blocker. Synchronised cardioversion is for adverse features.",
    "Recurrent episodes: refer to cardiology for catheter ablation, which is often curative."
  ],
  why:[
    "Cardioversion is reserved for tachycardia with adverse features.",
    "Amiodarone isn't first-line for stable narrow-complex SVT.",
    "",
    "Digoxin is slow and not used for acute SVT.",
    "She needs the episode terminated, not discharge in SVT."
  ],
  key:"Stable regular narrow-complex tachycardia: try vagal manoeuvres (modified Valsalva) first, then adenosine 6-12-18 mg, then verapamil or a beta-blocker. Cardiovert if adverse features.",
  ref:"Resuscitation Council UK Adult tachycardia algorithm (2021)"
},
{
  topic:"SVT: adenosine",
  stem:"A 35-year-old man has a regular narrow-complex tachycardia at 172/min. He is haemodynamically stable. A modified Valsalva manoeuvre has failed. He has no asthma and takes no medicines.",
  lead:"What is the most appropriate next treatment?",
  options:[
    "Adenosine 6 mg rapid IV bolus followed by a saline flush, then 12 mg and 18 mg if needed",
    "Adenosine 6 mg given slowly over 5 minutes",
    "IV verapamil as first choice before adenosine",
    "Flecainide orally",
    "Synchronised DC cardioversion without sedation"
  ],
  answer:0,
  explain:[
    "Adenosine briefly blocks the AV node, terminating re-entrant tachycardias that use the node (AVNRT, AVRT). It can also reveal the underlying rhythm in atrial flutter.",
    "It has a half-life of a few seconds, so give it as a rapid bolus into a large proximal vein, followed immediately by a saline flush, with continuous ECG recording.",
    "Resuscitation Council UK (2021): 6 mg, then 12 mg, then 18 mg if needed.",
    "Warn the patient about transient flushing, chest tightness, breathlessness and a sense of impending doom. Use with caution after a heart transplant, and reduce the dose if they take dipyridamole.",
    "Avoid it in asthma (bronchospasm) and in pre-excited AF (WPW)."
  ],
  why:[
    "",
    "Slow infusion is ineffective because of adenosine's very short half-life.",
    "Verapamil is an alternative when adenosine is contraindicated or fails.",
    "Flecainide isn't the acute treatment for SVT here.",
    "Cardioversion is for unstable patients, and must be done with sedation or anaesthesia."
  ],
  key:"Adenosine for SVT: a rapid IV bolus with a flush, 6 mg, then 12 mg, then 18 mg, with ECG recording. Avoid in asthma and pre-excited AF.",
  ref:"Resuscitation Council UK Adult tachycardia algorithm (2021)"
},
{
  topic:"SVT in a patient with asthma",
  stem:"A 32-year-old woman with poorly controlled asthma (recent admission) has a regular narrow-complex tachycardia at 190/min. She is stable. Vagal manoeuvres haven't worked. Her ECG shows no pre-excitation when previously in sinus rhythm.",
  lead:"Which drug is most appropriate to terminate the tachycardia?",
  options:[
    "Adenosine",
    "Propranolol",
    "Digoxin",
    "IV verapamil",
    "Amiodarone as first-line"
  ],
  answer:3,
  explain:[
    "Adenosine can cause bronchospasm and should be avoided in severe or poorly controlled asthma.",
    "IV verapamil (a calcium-channel blocker that blocks the AV node) is an effective alternative for terminating AVNRT or AVRT.",
    "Don't give verapamil to people on beta-blockers (risk of asystole and heart block), with broad-complex tachycardia that may be ventricular, with heart failure or hypotension, or with pre-excited AF.",
    "Non-selective beta-blockers such as propranolol are contraindicated in asthma.",
    "Synchronised cardioversion is used if she becomes unstable."
  ],
  why:[
    "Adenosine risks severe bronchospasm in poorly controlled asthma.",
    "Propranolol is non-selective and can trigger bronchospasm.",
    "Digoxin is too slow to terminate SVT.",
    "",
    "Amiodarone isn't first-line for stable narrow-complex SVT."
  ],
  key:"SVT where adenosine is contraindicated (e.g. asthma): use IV verapamil, but not with beta-blockers, broad-complex tachycardia, heart failure or pre-excitation.",
  ref:"Resuscitation Council UK Adult tachycardia algorithm (2021); BNF"
},
{
  topic:"Pre-excited atrial fibrillation (WPW)",
  stem:"A 24-year-old man with palpitations has an irregularly irregular broad-complex tachycardia at 230/min, with QRS complexes that vary in width and shape. He is alert with BP 112/68 mmHg. A previous ECG in sinus rhythm showed a short PR interval and slurred upstroke of the QRS.",
  lead:"What is the most appropriate management?",
  options:[
    "IV adenosine",
    "IV verapamil",
    "IV digoxin",
    "IV bisoprolol",
    "Synchronised DC cardioversion (or IV flecainide or procainamide with expert help), avoiding AV-nodal-blocking drugs, then referral for accessory pathway ablation"
  ],
  answer:4,
  explain:[
    "Wolff-Parkinson-White (WPW) syndrome has an accessory pathway (bundle of Kent) causing a short PR interval, a delta wave and a broad QRS in sinus rhythm.",
    "AF in WPW can conduct very rapidly down the accessory pathway (pre-excited AF), causing an irregular, broad, bizarre tachycardia that can degenerate into VF.",
    "AV-nodal-blocking drugs (adenosine, verapamil, diltiazem, digoxin, beta-blockers) are dangerous, because blocking the node increases conduction down the accessory pathway.",
    "Treat with synchronised DC cardioversion if unstable, or if stable consider drugs that slow accessory pathway conduction (flecainide, or procainamide where available) with expert help.",
    "Definitive treatment is catheter ablation of the accessory pathway."
  ],
  why:[
    "Adenosine blocks the AV node and can accelerate conduction down the pathway, leading to VF.",
    "Verapamil is contraindicated in pre-excited AF for the same reason.",
    "Digoxin can shorten the refractory period of the accessory pathway and is contraindicated.",
    "Beta-blockers can increase accessory pathway conduction in pre-excited AF.",
    ""
  ],
  key:"Irregular broad-complex tachycardia in WPW is pre-excited AF: avoid AV-nodal blockers (adenosine, verapamil, digoxin, beta-blockers). Cardiovert or use flecainide or procainamide, then ablate.",
  ref:"Resuscitation Council UK; ESC SVT guidelines (2019)"
},
{
  topic:"Wolff-Parkinson-White: ECG",
  stem:"A 19-year-old woman has had recurrent episodes of sudden-onset palpitations that stop suddenly. Her resting ECG in sinus rhythm shows a PR interval of 100 ms, a slurred upstroke at the start of the QRS complex, and a QRS duration of 128 ms.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Long QT syndrome",
    "Wolff-Parkinson-White pattern (accessory pathway)",
    "Brugada syndrome",
    "Left bundle branch block",
    "Hypertrophic cardiomyopathy"
  ],
  answer:1,
  explain:[
    "WPW pattern: a short PR interval (under 120 ms), a delta wave (slurred QRS upstroke) and a broad QRS, caused by early ventricular activation through an accessory pathway.",
    "WPW syndrome is this pattern plus tachyarrhythmias: orthodromic AVRT (narrow complex, most common), antidromic AVRT (broad complex), or pre-excited AF.",
    "Refer to cardiology for an electrophysiology study and catheter ablation, which is curative in most cases and is recommended for symptomatic patients.",
    "In pre-excited AF, avoid AV-nodal-blocking drugs.",
    "Associations include Ebstein's anomaly and hypertrophic cardiomyopathy."
  ],
  why:[
    "Long QT shows a prolonged QTc, not a short PR with delta waves.",
    "",
    "Brugada shows coved ST elevation in V1-V2.",
    "LBBB has a broad QRS but a normal PR interval and no delta wave.",
    "HCM shows LVH voltages and deep T-wave inversion. A delta wave points to an accessory pathway, although the two can coexist."
  ],
  key:"A short PR interval, delta wave and broad QRS means a WPW accessory pathway. Refer for ablation.",
  ref:"ESC SVT guidelines (2019); core ECG interpretation"
},
{
  topic:"Stable ventricular tachycardia",
  stem:"A 66-year-old man with a previous MI has had palpitations for 1 hour. The ECG shows a regular broad-complex tachycardia at 170/min with QRS 160 ms. He is alert, BP 122/78 mmHg, with no chest pain, syncope or signs of heart failure. Potassium is 4.1 mmol/L.",
  lead:"What is the most appropriate initial treatment?",
  options:[
    "IV adenosine",
    "IV verapamil",
    "Immediate unsynchronised defibrillation",
    "Observe on telemetry without treatment",
    "Amiodarone 300 mg IV over 10-60 minutes, with expert help, proceeding to synchronised cardioversion if it fails or he deteriorates"
  ],
  answer:4,
  explain:[
    "A regular broad-complex tachycardia in someone with structural heart disease (previous MI) should be treated as ventricular tachycardia (VT) until proven otherwise.",
    "Resuscitation Council UK (2021): for stable VT without adverse features, give amiodarone 300 mg IV over 10-60 minutes, then a further 900 mg over 24 hours, and seek expert help.",
    "If there are adverse features (shock, syncope, ischaemia, heart failure), give synchronised DC cardioversion (up to 3 attempts), then amiodarone.",
    "Correct potassium and magnesium, and look for ischaemia.",
    "Long-term: assess for an implantable cardioverter defibrillator (ICD) and ischaemia, and optimise heart failure therapy."
  ],
  why:[
    "Adenosine is for regular narrow-complex SVT. It may be considered for broad-complex SVT with aberrancy only with expert help, but VT is more likely here.",
    "Verapamil in VT can cause cardiovascular collapse.",
    "Unsynchronised defibrillation is for pulseless VT or VF. He has a pulse and is stable.",
    "VT can degenerate into VF and needs treatment.",
    ""
  ],
  key:"Stable regular broad-complex tachycardia, especially after MI, is VT: give amiodarone 300 mg IV over 10-60 minutes. Synchronised cardioversion if adverse features. Never give verapamil.",
  ref:"Resuscitation Council UK Adult tachycardia algorithm (2021)"
},
{
  topic:"Cardiac arrest: shockable rhythm",
  stem:"A 58-year-old man collapses on the ward. He is unresponsive and not breathing normally. CPR is started and the monitor shows ventricular fibrillation. A first shock is delivered, CPR resumed, and at the second rhythm check he remains in VF and a second shock is given. At the third rhythm check he is still in VF and a third shock is delivered.",
  lead:"Which drugs should be given after the third shock?",
  options:[
    "Atropine 3 mg IV",
    "Adenosine 6 mg IV",
    "Amiodarone 150 mg IV only",
    "Adrenaline 1 mg IV and amiodarone 300 mg IV",
    "Magnesium 2 g IV only"
  ],
  answer:3,
  explain:[
    "Resuscitation Council UK ALS (2021): for VF or pulseless VT, give a shock, immediately resume CPR for 2 minutes, then reassess the rhythm.",
    "After the third shock, give adrenaline 1 mg IV (or intraosseous) and amiodarone 300 mg IV. Repeat adrenaline every 3-5 minutes (alternate cycles). Give a further 150 mg of amiodarone after the fifth shock.",
    "Minimise interruptions to chest compressions (pre-charge the defibrillator, keep pauses under 5 seconds), and use waveform capnography once the airway is secured.",
    "Look for and treat reversible causes: the 4 Hs (hypoxia, hypovolaemia, hypo- or hyperkalaemia and other metabolic causes, hypothermia) and the 4 Ts (thrombosis, coronary or pulmonary; tension pneumothorax; tamponade; toxins).",
    "Lidocaine 1 mg/kg can be used if amiodarone isn't available."
  ],
  why:[
    "Atropine isn't recommended in cardiac arrest.",
    "Adenosine is for SVT, not cardiac arrest.",
    "The first amiodarone dose is 300 mg, after the third shock. 150 mg is given after the fifth.",
    "",
    "Magnesium is for torsades de pointes or hypomagnesaemia, not routine VF."
  ],
  key:"VF or pulseless VT: shock, then 2 minutes of CPR. After the third shock give adrenaline 1 mg and amiodarone 300 mg. Adrenaline every 3-5 minutes; amiodarone 150 mg after the fifth shock.",
  ref:"Resuscitation Council UK Adult advanced life support (2021)"
},
{
  topic:"Cardiac arrest: non-shockable rhythm",
  stem:"An 81-year-old woman is found unresponsive and not breathing. CPR is started. The monitor shows a narrow-complex rhythm at 60/min, but there is no palpable pulse.",
  lead:"What is the most appropriate immediate drug treatment?",
  options:[
    "Amiodarone 300 mg IV",
    "Adrenaline 1 mg IV as soon as access is obtained, with continued CPR and a search for reversible causes",
    "Atropine 3 mg IV",
    "Defibrillation at 200 J",
    "Adenosine 6 mg IV"
  ],
  answer:1,
  explain:[
    "Pulseless electrical activity (PEA) is organised electrical activity without a pulse. With asystole, it is a non-shockable rhythm.",
    "Resuscitation Council UK (2021): give adrenaline 1 mg IV or IO as soon as possible, then every 3-5 minutes, with continuous high-quality CPR, reassessing the rhythm every 2 minutes.",
    "Outcome depends on finding and treating reversible causes (4 Hs and 4 Ts): e.g. hypovolaemia (bleeding), hyperkalaemia, tension pneumothorax, tamponade, PE and toxins. Use point-of-care ultrasound where trained staff are available.",
    "Atropine isn't recommended in cardiac arrest.",
    "Consider treatment escalation plans and DNACPR decisions in frail patients, ideally before arrest."
  ],
  why:[
    "Amiodarone is for refractory shockable rhythms.",
    "",
    "Atropine is no longer recommended in cardiac arrest.",
    "PEA isn't a shockable rhythm.",
    "Adenosine has no role in cardiac arrest."
  ],
  key:"Non-shockable arrest (PEA or asystole): adrenaline 1 mg as soon as possible, then every 3-5 minutes, continuous CPR, and find and treat the 4 Hs and 4 Ts.",
  ref:"Resuscitation Council UK Adult advanced life support (2021)"
},
{
  topic:"Torsades de pointes",
  stem:"A 63-year-old woman on haloperidol, citalopram and recently started clarithromycin collapses briefly. The monitor shows a polymorphic broad-complex tachycardia whose QRS axis twists around the baseline. It self-terminates. Her QTc in sinus rhythm is 580 ms, potassium 3.2 mmol/L and magnesium 0.6 mmol/L.",
  lead:"What is the most appropriate immediate treatment?",
  options:[
    "IV magnesium sulfate 2 g over 10 minutes, correction of potassium, and stopping QT-prolonging drugs",
    "IV amiodarone",
    "IV adenosine",
    "IV sotalol",
    "Oral flecainide"
  ],
  answer:0,
  explain:[
    "Torsades de pointes is polymorphic VT with a 'twisting' QRS axis in the setting of a prolonged QT interval. It can degenerate into VF.",
    "Causes of QT prolongation: drugs (macrolides, fluoroquinolones, antipsychotics, SSRIs such as citalopram, methadone, ondansetron, antiarrhythmics such as sotalol and amiodarone), hypokalaemia, hypomagnesaemia, hypocalcaemia, bradycardia, and congenital long QT syndromes.",
    "Treatment: IV magnesium sulfate 2 g over 10 minutes (Resuscitation Council UK), correct potassium (aim for 4.5-5.0 mmol/L), and stop all QT-prolonging drugs.",
    "Increasing the heart rate (isoprenaline or overdrive pacing) shortens the QT and can prevent recurrence. Defibrillate if pulseless.",
    "Avoid antiarrhythmics that prolong the QT further."
  ],
  why:[
    "",
    "Amiodarone prolongs the QT and can worsen torsades.",
    "Adenosine isn't effective for polymorphic VT.",
    "Sotalol prolongs the QT and is a cause of torsades.",
    "Flecainide isn't used and is pro-arrhythmic."
  ],
  key:"Polymorphic VT with a long QT is torsades de pointes: give IV magnesium 2 g, correct potassium, stop QT-prolonging drugs, and defibrillate if pulseless.",
  ref:"Resuscitation Council UK Adult tachycardia algorithm (2021)"
},
{
  topic:"Drug-induced QT prolongation",
  stem:"A 47-year-old man on methadone maintenance (120 mg daily) for opioid dependence is admitted with vomiting and given ondansetron. His ECG shows a QTc of 520 ms. Potassium is 3.4 mmol/L and magnesium is low. He has had no palpitations or syncope.",
  lead:"What is the most appropriate management?",
  options:[
    "Stop methadone abruptly",
    "Give IV amiodarone",
    "Stop the ondansetron, correct potassium and magnesium, monitor on ECG, and review the methadone dose with the addiction team",
    "Add domperidone for nausea",
    "No action, as he has no symptoms"
  ],
  answer:2,
  explain:[
    "A QTc above 500 ms (or an increase of more than 60 ms from baseline) carries a significant risk of torsades de pointes.",
    "Remove avoidable QT-prolonging drugs: ondansetron, domperidone, macrolides, fluoroquinolones and some antipsychotics. Use a QT-neutral antiemetic if possible, after checking local guidance.",
    "Correct electrolytes: potassium to at least 4.0 (often 4.5) mmol/L, and magnesium.",
    "Methadone prolongs the QT in a dose-dependent way. Don't stop it abruptly (withdrawal and relapse risk). Review the dose or consider buprenorphine with the addiction service.",
    "Monitor with telemetry until the QTc improves. Check for other risk factors (bradycardia, structural heart disease)."
  ],
  why:[
    "Abrupt cessation causes withdrawal and risks relapse and overdose. The dose should be reviewed with specialists.",
    "Amiodarone prolongs the QT further.",
    "",
    "Domperidone also prolongs the QT.",
    "A QTc above 500 ms carries a risk of torsades even without symptoms."
  ],
  key:"QTc above 500 ms: stop avoidable QT-prolonging drugs (e.g. ondansetron), correct potassium and magnesium, monitor, and review methadone dose without abrupt cessation.",
  ref:"MHRA / BNF guidance on QT-prolonging drugs; CredibleMeds"
},
{
  topic:"Brugada syndrome",
  stem:"A 34-year-old man had a syncopal episode at rest during a fever. His brother died suddenly in his sleep aged 30. His ECG shows coved ST elevation of 2 mm in V1-V2 followed by negative T waves. Echocardiography is normal.",
  lead:"What is the most likely diagnosis?",
  options:[
    "Anterior STEMI",
    "Pericarditis",
    "Right bundle branch block only",
    "Brugada syndrome",
    "Arrhythmogenic right ventricular cardiomyopathy"
  ],
  answer:3,
  explain:[
    "Brugada syndrome is an inherited sodium channelopathy (often SCN5A, autosomal dominant). It causes a characteristic type 1 ECG pattern (coved ST elevation of 2 mm or more in V1-V2 with T-wave inversion) and a risk of VF and sudden death, often at rest or during sleep.",
    "Fever, some drugs (sodium channel blockers, some antidepressants and anaesthetics), alcohol and cocaine can unmask the pattern or trigger arrhythmias. The pattern may only appear with fever or an ajmaline or flecainide challenge.",
    "Management: refer to an inherited cardiac conditions service. An ICD is indicated after cardiac arrest or arrhythmic syncope. Treat fever promptly with antipyretics, and avoid triggering drugs (see brugadadrugs.org).",
    "Screen first-degree relatives with ECG and genetic testing.",
    "Other inherited causes of sudden cardiac death: long QT, HCM, ARVC and catecholaminergic polymorphic VT."
  ],
  why:[
    "STEMI causes territorial ST elevation with chest pain and rising troponin, not this coved pattern with a family history of sudden death.",
    "Pericarditis causes widespread saddle ST elevation with pleuritic pain.",
    "Isolated RBBB doesn't cause coved ST elevation or sudden death.",
    "",
    "ARVC causes epsilon waves and T-wave inversion in V1-V3 with structural RV abnormalities on imaging."
  ],
  key:"Coved ST elevation in V1-V2, syncope with fever, and a family history of sudden death suggest Brugada syndrome. Refer for ICD assessment, treat fevers and screen relatives.",
  ref:"ESC ventricular arrhythmias and sudden cardiac death guidelines (2022)"
},
{
  topic:"Atrial flutter: ECG",
  stem:"A 71-year-old man has palpitations and breathlessness. His ECG shows a regular narrow-complex tachycardia at exactly 150/min. In leads II, III and aVF there is a sawtooth baseline at about 300/min, with two flutter waves for every QRS complex.",
  lead:"What is the rhythm?",
  options:[
    "Sinus tachycardia",
    "Atrial flutter with 2:1 block",
    "AV nodal re-entrant tachycardia",
    "Atrial fibrillation",
    "Ventricular tachycardia"
  ],
  answer:1,
  explain:[
    "Typical atrial flutter is a macro-re-entrant circuit in the right atrium around the tricuspid annulus (cavotricuspid isthmus). It produces an atrial rate of about 300/min with a sawtooth pattern in the inferior leads.",
    "The AV node usually conducts 2:1, giving a regular ventricular rate of about 150/min. Always suspect flutter with a regular rate of 150.",
    "Vagal manoeuvres or adenosine slow AV conduction transiently and reveal the flutter waves (adenosine won't terminate flutter).",
    "Management mirrors AF: rate control, anticoagulation according to CHA2DS2-VASc (the stroke risk is similar), and cardioversion.",
    "Typical flutter responds well to catheter ablation of the cavotricuspid isthmus (NICE NG196 favours ablation where suitable)."
  ],
  why:[
    "Sinus tachycardia has normal P waves before each QRS and varies gradually with activity.",
    "",
    "AVNRT doesn't show sawtooth flutter waves.",
    "AF is irregularly irregular without organised flutter waves.",
    "VT is a broad-complex tachycardia."
  ],
  key:"A regular narrow-complex tachycardia at 150/min with a sawtooth baseline is atrial flutter with 2:1 block. Anticoagulate as for AF, and consider ablation.",
  ref:"NICE NG196 Atrial fibrillation (atrial flutter); core ECG interpretation"
},
{
  topic:"Atrial flutter: definitive treatment",
  stem:"A 64-year-old man has had three episodes of typical atrial flutter in a year, each needing cardioversion despite rate-control medication. He is anticoagulated with apixaban (CHA2DS2-VASc 2). Echocardiography shows a structurally normal heart.",
  lead:"What is the most appropriate definitive treatment?",
  options:[
    "Long-term digoxin",
    "Lifelong amiodarone",
    "Catheter ablation of the cavotricuspid isthmus",
    "Stop anticoagulation",
    "Permanent pacemaker"
  ],
  answer:2,
  explain:[
    "Typical (cavotricuspid isthmus-dependent) atrial flutter is very amenable to catheter ablation, with high success rates and low complication rates.",
    "NICE NG196: offer a rhythm control strategy for atrial flutter that is suitable for an ablation strategy to restore sinus rhythm.",
    "Rate control is often harder in flutter than in AF, because of the regular high atrial rate.",
    "Anticoagulation decisions follow CHA2DS2-VASc, as for AF. Continuing anticoagulation after ablation depends on stroke risk and coexisting AF, which is common.",
    "Long-term amiodarone has significant toxicity (thyroid, lung, liver, skin, eyes)."
  ],
  why:[
    "Digoxin is poor at controlling flutter rates and doesn't prevent recurrence.",
    "Long-term amiodarone is toxic and less effective than ablation for typical flutter.",
    "",
    "With CHA2DS2-VASc 2, anticoagulation should continue.",
    "Pacemakers treat bradycardia, not flutter."
  ],
  key:"Recurrent typical atrial flutter is best treated with cavotricuspid isthmus ablation. Anticoagulate according to CHA2DS2-VASc, as for AF.",
  ref:"NICE NG196 Atrial fibrillation (atrial flutter); ESC SVT guidelines"
},
{
  topic:"ECG changes of hyperkalaemia",
  stem:"A 72-year-old man with CKD stage 4 who recently started spironolactone feels weak. His potassium is 7.2 mmol/L. The ECG shows tall, peaked T waves, absent P waves and widening of the QRS complex.",
  lead:"What is the most appropriate first treatment?",
  options:[
    "IV calcium gluconate (or calcium chloride) to stabilise the myocardium",
    "IV insulin alone as the first step",
    "Oral calcium resonium only",
    "IV furosemide only",
    "Recheck potassium in 24 hours"
  ],
  answer:0,
  explain:[
    "ECG changes in hyperkalaemia progress: peaked T waves, then prolonged PR and flattened or absent P waves, then a broad QRS, then a sine-wave pattern, then VF or asystole. Changes don't correlate reliably with the level.",
    "UK Kidney Association: potassium of 6.5 mmol/L or more, or any level with ECG changes, needs emergency treatment.",
    "Step 1, protect the heart: IV calcium (10 mL of 10% calcium chloride, or 30 mL of 10% calcium gluconate) over 5-10 minutes, repeated if ECG changes persist. It doesn't lower potassium.",
    "Step 2, shift potassium into cells: insulin and glucose (10 units soluble insulin in 25 g glucose), with nebulised salbutamol as an adjunct. Monitor glucose for hypoglycaemia.",
    "Step 3, remove potassium: potassium binders (sodium zirconium cyclosilicate or patiromer), stop causative drugs (spironolactone, ACE inhibitors), and consider dialysis if refractory or in renal failure."
  ],
  why:[
    "",
    "Insulin shifts potassium but takes about 15 minutes. With ECG changes, calcium is given first to stabilise the myocardium.",
    "Binders act too slowly for an emergency.",
    "Diuretics are insufficient and slow, especially in CKD stage 4.",
    "A potassium of 7.2 with ECG changes is life-threatening."
  ],
  key:"Hyperkalaemia with ECG changes: give IV calcium first (cardiac protection), then insulin-glucose with salbutamol, then remove potassium and stop causative drugs.",
  ref:"UK Kidney Association Clinical Practice Guideline: Treatment of acute hyperkalaemia in adults (2023)"
},
{
  topic:"Digoxin toxicity",
  stem:"An 84-year-old woman on digoxin for AF has 4 days of nausea, vomiting and confusion, and says everything looks yellow. She recently started furosemide and her eGFR has fallen to 28. Heart rate is 38/min. Potassium is 3.0 mmol/L and her digoxin level is high. ECG shows frequent ventricular ectopics and high-grade AV block.",
  lead:"What is the most appropriate specific treatment?",
  options:[
    "Increase the digoxin dose",
    "IV calcium gluconate",
    "IV amiodarone",
    "Haemodialysis",
    "Stop digoxin, correct potassium, and give digoxin-specific antibody fragments (DigiFab) for life-threatening arrhythmias"
  ],
  answer:4,
  explain:[
    "Digoxin toxicity features: GI symptoms (nausea, vomiting), confusion, visual disturbance (yellow-green vision, haloes), and arrhythmias (bradycardia, AV block, ventricular ectopics, bidirectional VT, atrial tachycardia with block).",
    "Precipitants: renal impairment (digoxin is renally cleared), hypokalaemia (often from diuretics), hypomagnesaemia, hypercalcaemia, hypothyroidism, older age, and interactions (amiodarone, verapamil, macrolides).",
    "Management: stop digoxin, correct potassium and magnesium, monitor ECG, and give digoxin-specific antibody fragments (DigiFab) for life-threatening arrhythmias, haemodynamic instability or severe hyperkalaemia in acute overdose. Seek TOXBASE or poisons advice.",
    "Avoid IV calcium where possible in digoxin toxicity. It has traditionally been thought to be dangerous ('stone heart'), although this is debated.",
    "Digoxin isn't removed by dialysis because of its large volume of distribution."
  ],
  why:[
    "More digoxin would worsen the toxicity.",
    "Calcium isn't used to treat digoxin toxicity and has traditionally been considered potentially harmful.",
    "Amiodarone increases digoxin levels.",
    "Digoxin isn't effectively removed by dialysis.",
    ""
  ],
  key:"Digoxin toxicity (nausea, yellow vision, bradycardia or AV block, ectopics), often from AKI or hypokalaemia: stop digoxin, correct K and Mg, and give DigiFab for life-threatening arrhythmias.",
  ref:"TOXBASE / National Poisons Information Service; BNF digoxin"
},
{
  topic:"Cardiac arrest: reversible causes",
  stem:"A 52-year-old man is ventilated in ICU after major trauma with rib fractures. He suddenly develops a rising airway pressure, falling SpO2 and then a PEA arrest. The trachea is deviated to the left, and the right side of his chest has no breath sounds and is hyper-resonant.",
  lead:"What is the most appropriate immediate action, alongside CPR?",
  options:[
    "Immediate decompression of the right chest (thoracostomy or needle decompression), then a chest drain",
    "IV adrenaline and continue CPR only",
    "Chest X-ray first",
    "IV thrombolysis",
    "Pericardiocentesis"
  ],
  answer:0,
  explain:[
    "In cardiac arrest, search for reversible causes: the 4 Hs (hypoxia, hypovolaemia, hypo- or hyperkalaemia and metabolic causes, hypothermia) and the 4 Ts (thrombosis, tension pneumothorax, tamponade, toxins).",
    "Tension pneumothorax causes PEA through obstruction of venous return. Signs: tracheal deviation away from the affected side, absent breath sounds, hyper-resonance, raised airway pressures in ventilated patients, and distended neck veins.",
    "Treat immediately on clinical grounds, without waiting for an X-ray. In ventilated patients, open thoracostomy (finger decompression) is effective. Needle decompression (fourth or fifth intercostal space, mid-axillary line) is an alternative, followed by a chest drain.",
    "Tamponade (after cardiac surgery or penetrating trauma) is treated with pericardiocentesis or resuscitative thoracotomy. Massive PE is treated with thrombolysis.",
    "Point-of-care ultrasound can help identify these causes during resuscitation."
  ],
  why:[
    "",
    "Adrenaline won't reverse a mechanical cause. The pneumothorax must be decompressed.",
    "Delaying treatment for imaging in a tension pneumothorax is dangerous.",
    "Thrombolysis is for suspected massive PE, not tension pneumothorax.",
    "Pericardiocentesis treats tamponade. Signs here point to tension pneumothorax."
  ],
  key:"PEA arrest with tracheal deviation, absent breath sounds and hyper-resonance is tension pneumothorax. Decompress immediately (thoracostomy or needle), without an X-ray. Always consider the 4 Hs and 4 Ts.",
  ref:"Resuscitation Council UK Adult advanced life support (2021); ATLS"
},
{
  topic:"Post-resuscitation care",
  stem:"A 61-year-old man had an out-of-hospital VF arrest with return of spontaneous circulation after 18 minutes. He is intubated and ventilated with a GCS of 3. His post-ROSC ECG shows ST elevation in V2-V5. His temperature is 36.2°C and BP 102/64 mmHg on noradrenaline.",
  lead:"What is the most appropriate next step?",
  options:[
    "Extubate as soon as possible",
    "Allow his temperature to rise freely",
    "Emergency coronary angiography with PCI if indicated, with ICU care including temperature control (preventing fever) and targeted oxygenation",
    "Withdraw care immediately because GCS is 3",
    "Give thrombolysis in place of angiography"
  ],
  answer:2,
  explain:[
    "Post-cardiac arrest care (Resuscitation Council UK 2021): ABCDE, with SpO2 94-98%, normal CO2, a mean arterial pressure target of more than 65 mmHg, and glucose control.",
    "Emergency coronary angiography (and PCI) is indicated after ROSC with ST elevation on the ECG, or when a cardiac cause is highly likely.",
    "Temperature control: actively prevent fever (above 37.7°C) for at least 72 hours in comatose survivors.",
    "Prognosis shouldn't be decided early. Multimodal neuroprognostication is done at 72 hours or more after ROSC, once sedation has cleared, using examination, EEG, biomarkers and imaging.",
    "Look for and treat the cause, and consider an ICD later for survivors of VF arrest without a reversible cause."
  ],
  why:[
    "A comatose post-arrest patient needs airway protection and neurocritical care.",
    "Fever worsens neurological outcome and should be prevented.",
    "",
    "Early prognostication is unreliable. Decisions are made after at least 72 hours with multimodal assessment.",
    "Primary PCI is preferred after ROSC with STEMI where available."
  ],
  key:"After ROSC: emergency angiography if there is ST elevation, normal oxygen and CO2, MAP above 65, prevent fever for 72 hours, and delay prognostication to at least 72 hours.",
  ref:"Resuscitation Council UK Post-resuscitation care (2021)"
},
{
  topic:"Syncope with red flags",
  stem:"A 26-year-old man collapsed without warning while running for a bus. He was unconscious for 10 seconds and recovered fully with no confusion. His cousin died suddenly aged 24. Examination reveals an ejection systolic murmur at the left sternal edge that gets louder when he stands from squatting. His ECG shows left ventricular hypertrophy with deep T-wave inversion.",
  lead:"What is the most appropriate next step?",
  options:[
    "Reassure him that this is a simple faint",
    "Tilt-table test",
    "Routine neurology referral",
    "EEG",
    "Urgent cardiology assessment (within 24 hours) with echocardiography, advice not to drive and to avoid strenuous exercise until assessed"
  ],
  answer:4,
  explain:[
    "Syncope during exertion is a red flag for a cardiac cause (structural or arrhythmic).",
    "NICE CG109 red flags for urgent cardiovascular assessment (within 24 hours): ECG abnormality, heart failure, syncope during exertion, family history of sudden cardiac death under 40 or an inherited cardiac condition, new or unexplained breathlessness, or a heart murmur.",
    "A murmur that increases on standing (reduced preload) and LVH with deep T-wave inversion suggest hypertrophic obstructive cardiomyopathy.",
    "Advise against driving (DVLA rules for unexplained or cardiac syncope) and strenuous exercise until assessed.",
    "First-degree relatives may need screening if an inherited condition is confirmed."
  ],
  why:[
    "Exertional syncope with a murmur, an abnormal ECG and a family history of sudden death isn't a simple faint.",
    "A tilt test is for suspected reflex syncope, which is unlikely here.",
    "The features point to a cardiac, not neurological, cause.",
    "EEG is used for suspected epilepsy, not exertional syncope.",
    ""
  ],
  key:"Exertional syncope, a murmur, an abnormal ECG or a family history of sudden death under 40 are red flags: urgent cardiology assessment within 24 hours. Advise no driving.",
  ref:"NICE CG109 Transient loss of consciousness in over 16s"
},
{
  topic:"Sick sinus syndrome",
  stem:"A 79-year-old woman has episodes of dizziness and palpitations. A 7-day ambulatory ECG shows alternating periods of AF with fast ventricular rates and sinus bradycardia with pauses of up to 5 seconds, which correlate with her dizzy spells. She takes no rate-limiting drugs, and thyroid function is normal.",
  lead:"What is the most appropriate management?",
  options:[
    "Start bisoprolol for the fast rates alone",
    "Start digoxin alone",
    "Reassure her that no treatment is needed",
    "Permanent pacemaker, after which rate-control drugs can be used safely for the tachycardias, plus anticoagulation as indicated",
    "Atropine tablets"
  ],
  answer:3,
  explain:[
    "Sick sinus syndrome (sinus node dysfunction) causes sinus bradycardia, sinus arrest or pauses, and sometimes alternating tachyarrhythmias such as AF ('tachy-brady syndrome'). It is common in older people with degenerative conduction disease.",
    "A symptomatic pause correlating with symptoms is an indication for a permanent pacemaker.",
    "Rate-control drugs on their own would worsen the bradycardia and pauses. A pacemaker allows them to be used safely.",
    "AF in sick sinus syndrome carries a stroke risk. Anticoagulate according to CHA2DS2-VASc.",
    "Exclude reversible causes: drugs (beta-blockers, calcium-channel blockers, digoxin, ivabradine), hypothyroidism and hyperkalaemia."
  ],
  why:[
    "Beta-blockers alone would worsen her pauses and dizziness.",
    "Digoxin alone can worsen sinus node dysfunction and pauses.",
    "Symptomatic pauses need treatment.",
    "",
    "Oral atropine isn't a treatment."
  ],
  key:"Tachy-brady syndrome with symptomatic pauses needs a permanent pacemaker, which then allows rate-control drugs for AF. Anticoagulate according to CHA2DS2-VASc.",
  ref:"ESC Guidelines on cardiac pacing; NICE NG196 Atrial fibrillation"
},
{
  topic:"Congenital long QT syndrome",
  stem:"A 14-year-old girl collapsed while swimming and was resuscitated from VF. She had a previous faint during PE at school. Her ECG shows a QTc of 510 ms, and genetic testing confirms long QT syndrome type 1 (KCNQ1). Electrolytes are normal and she takes no medicines.",
  lead:"What is the most important long-term management?",
  options:[
    "No treatment",
    "Beta-blocker (e.g. nadolol or propranolol), an ICD after a cardiac arrest, avoidance of QT-prolonging drugs, and screening of relatives",
    "Amiodarone",
    "Flecainide",
    "Digoxin"
  ],
  answer:1,
  explain:[
    "Congenital long QT syndromes are inherited channelopathies. LQT1 (KCNQ1) events are typically triggered by exercise, especially swimming. LQT2 events are triggered by sudden noise or emotion (alarm clocks). LQT3 events occur at rest or during sleep.",
    "Beta-blockers (non-selective, e.g. nadolol or propranolol) are first-line and very effective in LQT1.",
    "An ICD is indicated after cardiac arrest, or for recurrent syncope despite beta-blockers.",
    "Avoid QT-prolonging drugs (see CredibleMeds), and correct low potassium or magnesium promptly (e.g. during vomiting).",
    "Screen first-degree relatives with ECG and genetic testing. Associations: Jervell and Lange-Nielsen syndrome (with deafness, autosomal recessive) and Romano-Ward syndrome (autosomal dominant)."
  ],
  why:[
    "She has had a cardiac arrest and needs treatment to prevent recurrence.",
    "",
    "Amiodarone prolongs the QT.",
    "Flecainide isn't used in LQT1.",
    "Digoxin doesn't prevent arrhythmia in long QT syndrome."
  ],
  key:"Congenital long QT (LQT1: events while swimming or exercising): beta-blockers, an ICD after cardiac arrest, avoid QT-prolonging drugs, and screen relatives.",
  ref:"ESC ventricular arrhythmias and sudden cardiac death guidelines (2022)"
}
]);
