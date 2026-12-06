import {
  ConditionEntry,
  GlossaryTerm,
  HealthFaqItem,
  MedicalSource,
  SymptomItem,
} from '../types/mediguide';

export const MEDICAL_SOURCES: Record<string, MedicalSource> = {
  who_ari: {
    id: 'who_ari',
    organization: 'World Health Organization (WHO)',
    title: 'Acute Respiratory & Seasonal Viral Guidance',
    url: 'https://www.who.int/health-topics',
    lastReviewed: '2026-01-15',
  },
  nhs_common: {
    id: 'nhs_common',
    organization: 'NHS (UK National Health Service)',
    title: 'Common Symptoms, Self-Care & When to Get Medical Help',
    url: 'https://www.nhs.uk/conditions/',
    lastReviewed: '2026-02-10',
  },
  cdc_respiratory: {
    id: 'cdc_respiratory',
    organization: 'CDC (Centers for Disease Control and Prevention)',
    title: 'Respiratory Illnesses, Hydration & Warning Signs',
    url: 'https://www.cdc.gov/',
    lastReviewed: '2026-02-18',
  },
  nhs_digestive: {
    id: 'nhs_digestive',
    organization: 'NHS & WHO Diarrhoeal Disease Guidance',
    title: 'Stomach Upsets, Oral Rehydration & Recovery',
    url: 'https://www.who.int/news-room/fact-sheets/detail/diarrhoeal-disease',
    lastReviewed: '2026-01-28',
  },
  gov_health: {
    id: 'gov_health',
    organization: 'National Health Portal & ICMR Primary Triage Standards',
    title: 'Primary Care Red Flags & Fever Management Guidelines',
    url: 'https://www.mohfw.gov.in/',
    lastReviewed: '2026-02-04',
  },
  nih_medline: {
    id: 'nih_medline',
    organization: 'NIH MedlinePlus',
    title: 'Headache, Fatigue & Dizziness Patient Summaries',
    url: 'https://medlineplus.gov/',
    lastReviewed: '2026-02-22',
  },
  who_cardiac: {
    id: 'who_cardiac',
    organization: 'WHO & American Heart Association / NHS Cardiac Triage',
    title: 'Heart Attack Warning Signs & Urgent Emergency Action',
    url: 'https://www.who.int/news-room/fact-sheets/detail/cardiovascular-diseases-(cvds)',
    lastReviewed: '2026-02-12',
  },
  who_tb: {
    id: 'who_tb',
    organization: 'WHO Global Tuberculosis Programme & CDC TB',
    title: 'Tuberculosis (TB) Recognition, Testing & Nutritional Support',
    url: 'https://www.who.int/news-room/fact-sheets/detail/tuberculosis',
    lastReviewed: '2026-02-08',
  },
  who_cancer_early: {
    id: 'who_cancer_early',
    organization: 'WHO Early Cancer Diagnosis & NHS Urgent Referral Guide',
    title: 'Persistent Warning Signs That Warrant Timely Medical Screening',
    url: 'https://www.who.int/activities/promoting-cancer-early-diagnosis',
    lastReviewed: '2026-02-16',
  },
};

export const SYMPTOMS_DATABASE: SymptomItem[] = [
  {
    id: 'fever',
    label: 'Fever',
    category: 'general',
    isCore: true,
    shortDescription: 'Elevated body temperature above 37.8°C (100°F), chills, or warm skin.',
    keywords: ['temperature', 'chills', 'hot', 'pyrexia', 'shivering'],
  },
  {
    id: 'cold',
    label: 'Cold / Runny Nose',
    category: 'respiratory',
    isCore: true,
    shortDescription: 'Blocked or runny nose, sneezing, or mild sinus pressure.',
    keywords: ['sneezing', 'nasal', 'congestion', 'stuffy', 'catarrh'],
  },
  {
    id: 'cough',
    label: 'Cough',
    category: 'respiratory',
    isCore: true,
    shortDescription: 'Dry tickly cough or productive cough clearing mucus.',
    keywords: ['dry cough', 'phlegm', 'mucus', 'throat tickle'],
  },
  {
    id: 'headache',
    label: 'Headache',
    category: 'neurological',
    isCore: true,
    shortDescription: 'Dull ache, tightness, or throbbing discomfort around the head or temples.',
    keywords: ['migraine', 'tension', 'forehead', 'temples', 'head pain'],
  },
  {
    id: 'stomach_pain',
    label: 'Stomach Pain',
    category: 'digestive',
    isCore: true,
    shortDescription: 'Cramping, bloating, burning, or aching in the upper or lower abdomen.',
    keywords: ['abdomen', 'belly', 'cramps', 'acidity', 'indigestion', 'gas'],
  },
  {
    id: 'body_pain',
    label: 'Body Pain',
    category: 'general',
    isCore: true,
    shortDescription: 'General muscle aches, joint stiffness, or soreness.',
    keywords: ['muscle ache', 'myalgia', 'joint', 'soreness', 'backache'],
  },
  {
    id: 'sore_throat',
    label: 'Sore Throat',
    category: 'respiratory',
    isCore: true,
    shortDescription: 'Scratchiness, dryness, or discomfort when swallowing.',
    keywords: ['throat pain', 'swallowing', 'scratchy', 'tonsils'],
  },
  {
    id: 'vomiting',
    label: 'Vomiting / Nausea',
    category: 'digestive',
    isCore: true,
    shortDescription: 'Queasy stomach, urge to throw up, or repeated vomiting.',
    keywords: ['nausea', 'throwing up', 'queasy', 'upset stomach'],
  },
  {
    id: 'diarrhea',
    label: 'Diarrhea',
    category: 'digestive',
    isCore: true,
    shortDescription: 'Loose, watery, or more frequent bowel movements.',
    keywords: ['loose motions', 'watery stool', 'bowel', 'gastric'],
  },
  {
    id: 'fatigue',
    label: 'Fatigue',
    category: 'general',
    isCore: true,
    shortDescription: 'Feeling unusually tired, low-energy, or drained even after rest.',
    keywords: ['tiredness', 'weakness', 'exhausted', 'low energy'],
  },
  {
    id: 'dizziness',
    label: 'Dizziness',
    category: 'neurological',
    isCore: true,
    shortDescription: 'Feeling lightheaded, unsteady, or briefly off-balance.',
    keywords: ['lightheaded', 'vertigo', 'spinning', 'faint'],
  },
  {
    id: 'breathing_difficulties',
    label: 'Breathing Difficulties',
    category: 'respiratory',
    isCore: true,
    isImmediateRedFlag: true,
    shortDescription: 'Shortness of breath, feeling unable to catch your breath, or wheezing.',
    keywords: ['shortness of breath', 'wheezing', 'breathless', 'dyspnea', 'asthma', 'heart'],
  },
  {
    id: 'chest_pain',
    label: 'Chest Pain or Tightness',
    category: 'warning',
    isCore: false,
    isImmediateRedFlag: true,
    shortDescription: 'Pressure, squeezing, fullness, or persistent pain in the center or left of the chest.',
    keywords: ['heart attack', 'chest pressure', 'tight chest', 'angina', 'cardiac'],
  },
  {
    id: 'arm_jaw_back_pain',
    label: 'Pain Spreading to Arm, Jaw, or Back',
    category: 'warning',
    isCore: false,
    isImmediateRedFlag: true,
    shortDescription: 'Discomfort radiating from chest to left arm, shoulder, neck, jaw, or upper back.',
    keywords: ['heart attack', 'left arm pain', 'jaw pain', 'cardiac'],
  },
  {
    id: 'cold_sweats',
    label: 'Sudden Cold Sweats',
    category: 'warning',
    isCore: false,
    isImmediateRedFlag: true,
    shortDescription: 'Breaking out in cold, clammy sweat with chest discomfort, nausea, or dizziness.',
    keywords: ['heart attack', 'clammy', 'sweating'],
  },
  {
    id: 'cough_over_2_weeks',
    label: 'Persistent Cough (2+ Weeks) or Coughing Blood',
    category: 'respiratory',
    isCore: false,
    shortDescription: 'Ongoing cough lasting more than 2 weeks or phlegm streaked with blood.',
    keywords: ['tb', 'tuberculosis', 'chronic cough', 'blood sputum', 'lung'],
  },
  {
    id: 'night_sweats',
    label: 'Drenching Night Sweats',
    category: 'general',
    isCore: false,
    shortDescription: 'Repeated heavy sweating at night soaking clothes or bedding.',
    keywords: ['tb', 'tuberculosis', 'night sweat', 'evening fever'],
  },
  {
    id: 'unexplained_weight_loss',
    label: 'Unexplained Weight Loss or Appetite Loss',
    category: 'general',
    isCore: false,
    shortDescription: 'Noticeable unintended drop in weight or ongoing loss of appetite over weeks.',
    keywords: ['weight loss', 'tb', 'cancer warning', 'appetite'],
  },
  {
    id: 'unexplained_lump',
    label: 'Persistent Unexplained Lump or Swelling',
    category: 'warning',
    isCore: false,
    shortDescription: 'A new firm, painless, or growing lump in the neck, armpit, breast, or body lasting 2+ weeks.',
    keywords: ['lump', 'swelling', 'cancer warning', 'lymph node'],
  },
  {
    id: 'unusual_bleeding',
    label: 'Unusual Unexplained Bleeding or Bruising',
    category: 'warning',
    isCore: false,
    isImmediateRedFlag: true,
    shortDescription: 'Unexpected bleeding (urine, stool, post-menopausal, coughing) or easy bruising without injury.',
    keywords: ['bleeding', 'cancer warning', 'bruising'],
  },
  {
    id: 'neck_stiffness',
    label: 'Stiff Neck or Light Sensitivity',
    category: 'warning',
    isCore: false,
    isImmediateRedFlag: true,
    shortDescription: 'Difficulty bending the neck forward or sharp discomfort from bright light.',
    keywords: ['meningitis check', 'stiff neck', 'photophobia'],
  },
  {
    id: 'confusion',
    label: 'Confusion or Extreme Drowsiness',
    category: 'warning',
    isCore: false,
    isImmediateRedFlag: true,
    shortDescription: 'Sudden disorientation, slurred speech, or difficulty staying awake.',
    keywords: ['disoriented', 'drowsy', 'alertness', 'stroke'],
  },
  {
    id: 'blood_in_stool_vomit',
    label: 'Blood in Vomit or Stool',
    category: 'warning',
    isCore: false,
    isImmediateRedFlag: true,
    shortDescription: 'Visible red blood or dark tarry appearance in vomit or bowel movements.',
    keywords: ['bleeding', 'dark stool', 'blood'],
  },
  {
    id: 'dehydration_signs',
    label: 'Signs of Dehydration',
    category: 'warning',
    isCore: false,
    shortDescription: 'Very dry mouth, dark urine, or passing little urine over 8+ hours.',
    keywords: ['thirst', 'dry mouth', 'dark urine'],
  },
  {
    id: 'high_persistent_fever',
    label: 'Very High Fever (39.4°C / 103°F+)',
    category: 'warning',
    isCore: false,
    shortDescription: 'Temperature reaching 39.4°C (103°F) or higher, or lasting over 3 days.',
    keywords: ['high temp', '103', '39.4'],
  },
  {
    id: 'loss_of_taste_smell',
    label: 'Loss of Taste or Smell',
    category: 'respiratory',
    isCore: false,
    shortDescription: 'Noticeable drop in sense of taste or smell during upper airway symptoms.',
    keywords: ['anosmia', 'taste', 'smell'],
  },
  {
    id: 'rash',
    label: 'Skin Rash',
    category: 'general',
    isCore: false,
    shortDescription: 'New red spots, blotches, or raised patches on the skin.',
    keywords: ['spots', 'hives', 'skin'],
  },
  {
    id: 'ear_pain',
    label: 'Ear Pain or Pressure',
    category: 'respiratory',
    isCore: false,
    shortDescription: 'Muffled hearing, fullness, or aching in one or both ears.',
    keywords: ['earache', 'ear fullness'],
  },
];

export const CONDITIONS_KNOWLEDGE_BASE: ConditionEntry[] = [
  {
    id: 'common_viral_cold',
    name: 'Common Viral Upper Respiratory Infection (Common Cold)',
    tier: 'common',
    symptoms: ['cold', 'sore_throat', 'cough', 'headache', 'fatigue', 'fever'],
    minMatchCount: 1,
    plainSummary:
      'Mild viral infections of the nose and throat are the single most frequent reason people develop a runny nose, scratchy throat, cough, and tiredness together.',
    whyTogether:
      'Your immune system releases natural chemical signals to clear the virus from your nasal passages and throat, which causes congestion, throat irritation, and mild fatigue at the same time.',
    typicalCourse: 'Usually peaks around days 2–3 and gradually settles within 7 to 10 days.',
    evaluationFactors: [
      'Symptoms that suddenly worsen after initially improving',
      'Fever lasting longer than 3 full days',
      'New ear pain or facial pressure around the eyes and cheeks',
    ],
    precautions: [
      'Rest adequately so your immune system can recover.',
      'Drink warm fluids such as water, clear broth, or warm tea to soothe your throat and prevent dehydration.',
      'Wash hands regularly and cover coughs or sneezes to protect family members.',
      'Use steam inhalation or saline nasal drops for comfortable nasal relief.',
    ],
    foodGuidance: {
      eat: [
        'Warm clear vegetable or chicken broths and soothing soups',
        'Soft, easily digested meals such as oatmeal, plain rice, khichdi, or toast',
        'Vitamin-C rich fresh fruits like oranges, kiwi, or stewed apples',
        'Plenty of plain water, warm water with lemon, or caffeine-free herbal teas',
      ],
      avoid: [
        'Very oily, deep-fried, or heavy creamy meals that feel hard to digest',
        'Ice-cold drinks or very spicy foods if your throat feels raw',
        'Alcohol and excessive caffeinated energy drinks that increase fluid loss',
      ],
      safetyNote:
        'For children under 1 year old, never give honey. Stick to pediatrician-approved fluids.',
    },
    sourceIds: ['who_ari', 'nhs_common', 'cdc_respiratory'],
  },
  {
    id: 'seasonal_flu_viral',
    name: 'Seasonal Influenza or Viral Fever Syndrome',
    tier: 'common',
    symptoms: ['fever', 'body_pain', 'fatigue', 'headache', 'cough', 'sore_throat', 'loss_of_taste_smell'],
    minMatchCount: 2,
    plainSummary:
      'Seasonal flu and common respiratory viruses often start more suddenly than a cold, bringing fever, body aches, and exhaustion.',
    whyTogether:
      'When your body raises its temperature to fight a viral infection, muscles and joints often feel sore and energy drops as your body redirects resources toward recovery.',
    typicalCourse: 'Fever and body aches typically improve within 3–5 days, though tiredness or a dry cough can linger for 1–2 weeks.',
    evaluationFactors: [
      'High fever above 39.4°C (103°F) or fever lasting more than 3 days',
      'Shortness of breath, wheezing, or chest discomfort',
      'Symptoms in older adults (60+), young children, pregnant individuals, or people with chronic heart/lung/diabetes conditions',
    ],
    precautions: [
      'Prioritize bed rest and avoid strenuous activity until fever-free for 24 hours.',
      'Sip fluids consistently throughout the day (water, oral rehydration solution, or clear soups).',
      'Wear light breathable clothing if feverish and monitor body temperature twice daily.',
      'Consult a doctor or pharmacist before taking fever reducers, especially for children or people with existing conditions.',
    ],
    foodGuidance: {
      eat: [
        'Water, Oral Rehydration Solution (ORS), coconut water, or clear broths to replace fever fluid loss',
        'Light protein and energy foods: soft-boiled eggs, lentil soup (dal), mashed banana, or porridge',
        'Soft cooked vegetables and citrus fruits when appetite returns',
      ],
      avoid: [
        'Heavy, greasy, fried, or very spicy foods while feverish',
        'Alcohol and sugary sodas that worsen dehydration',
        'Forcing large heavy meals if appetite is temporarily low—choose small frequent sips and snacks',
      ],
      safetyNote:
        'Keep fluids steady every hour during fever; call a doctor if you cannot keep fluids down.',
    },
    sourceIds: ['cdc_respiratory', 'who_ari', 'gov_health'],
  },
  {
    id: 'tension_dehydration_headache',
    name: 'Tension Headache, Stress, or Mild Dehydration',
    tier: 'common',
    symptoms: ['headache', 'fatigue', 'dizziness', 'body_pain'],
    minMatchCount: 1,
    plainSummary:
      'Everyday headaches are overwhelmingly caused by muscle tension in the neck and scalp, missed meals, screen strain, poor sleep, or not drinking enough water.',
    whyTogether:
      'Mild fluid loss or prolonged muscle tension reduces steady comfort and energy, frequently making your head ache while leaving you feeling tired or briefly lightheaded.',
    typicalCourse: 'Often eases within a few hours to a day once hydrated, rested, and away from bright screens.',
    evaluationFactors: [
      'A sudden, explosive ("thunderclap") headache unlike any you have felt before',
      'Headache accompanied by fever, stiff neck, confusion, or vision changes',
      'Frequent headaches occurring several days a week without clear triggers',
    ],
    precautions: [
      'Drink a glass or two of plain water slowly and eat a balanced meal if you skipped food.',
      'Rest in a quiet, dimly lit room and relax shoulder and neck muscles.',
      'Take regular breaks from screens and maintain consistent sleep hours.',
    ],
    foodGuidance: {
      eat: [
        'Plain water or lightly salted electrolyte drinks to restore hydration',
        'Balanced whole foods to stabilize blood sugar: whole-grain toast, bananas, oats, or a handful of unsalted nuts',
        'Water-rich fruits and vegetables such as cucumber, melon, or oranges',
      ],
      avoid: [
        'Skipping meals or fasting for long hours when prone to headaches',
        'Excessive coffee, strong energy drinks, or alcohol',
        'Very salty packaged snacks without matching water intake',
      ],
      safetyNote:
        'If sudden severe headache happens with blurred vision, fever, or stiff neck, seek urgent medical care instead of self-care.',
    },
    sourceIds: ['nih_medline', 'nhs_common'],
  },
  {
    id: 'viral_gastroenteritis',
    name: 'Mild Stomach Bug (Viral Gastroenteritis) or Food-Related Upset',
    tier: 'common',
    symptoms: ['stomach_pain', 'vomiting', 'diarrhea', 'fever', 'fatigue', 'body_pain'],
    minMatchCount: 2,
    plainSummary:
      'Short-lived stomach viruses or mild food-borne stomach irritation are very common causes of abdominal cramps, nausea, vomiting, and loose stools.',
    whyTogether:
      'Irritation of the stomach and intestinal lining triggers cramps and speeds up gut movement to clear the irritant, which also drains fluids and energy.',
    typicalCourse: 'Most mild stomach bugs start settling within 24–48 hours, with full digestive comfort returning over 3–5 days.',
    evaluationFactors: [
      'Inability to keep small sips of liquid down for more than 24 hours',
      'Signs of dehydration (very dry mouth, dark or minimal urine, dizziness on standing)',
      'Severe, localized pain in the lower right abdomen or blood in vomit/stool',
    ],
    precautions: [
      'Take small, frequent sips of water or WHO-recommended Oral Rehydration Solution (ORS) rather than large gulps.',
      'Avoid spicy, oily, caffeinated, or very sugary drinks until your stomach settles.',
      'Gradually reintroduce bland foods (toast, rice, bananas, clear soup) once vomiting stops.',
      'Wash hands thoroughly with soap and water after using the restroom and before handling food.',
    ],
    foodGuidance: {
      eat: [
        'Small, frequent sips of WHO Oral Rehydration Solution (ORS) or plain clean water',
        'Bland gentle foods once vomiting stops: ripe bananas, plain white rice, applesauce, plain toast, or soft khichdi',
        'Plain yogurt (curd) in small amounts if dairy is tolerated during mild diarrhea recovery',
      ],
      avoid: [
        'Spicy, fried, greasy, or heavily seasoned curries and fast food',
        'Milk (if diarrhea worsens with dairy), coffee, alcohol, and fizzy sodas',
        'High-sugar fruit juices and raw leafy salads until bowel movements normalize',
      ],
      safetyNote:
        'If vomiting prevents keeping small sips down for 24 hours or stools contain blood, seek prompt medical care.',
    },
    sourceIds: ['nhs_digestive', 'cdc_respiratory'],
  },
  {
    id: 'indigestion_acidity',
    name: 'Indigestion, Acidity (Gastritis), or Dietary Cramps',
    tier: 'common',
    symptoms: ['stomach_pain', 'vomiting', 'dizziness', 'headache'],
    minMatchCount: 1,
    plainSummary:
      'Temporary stomach discomfort, bloating, or mild nausea often stems from stomach acid irritation, irregular meal timing, heavy meals, or mild gas.',
    whyTogether:
      'Stomach acid irritation or delayed digestion causes upper belly discomfort and queasiness, which can reduce appetite and contribute to mild lightheadedness.',
    typicalCourse: 'Frequently improves within hours to 1–2 days with gentle meals and upright posture.',
    evaluationFactors: [
      'Pain that radiates to the chest, jaw, or arm, or causes shortness of breath',
      'Persistent stomach pain lasting more than a few days or waking you from sleep',
      'Unexplained weight loss, difficulty swallowing, or black/bloody stools',
    ],
    precautions: [
      'Eat smaller, simple meals and avoid lying flat for at least 2 hours after eating.',
      'Stay hydrated with plain water and limit carbonated, acidic, or very spicy foods.',
      'Track whether specific foods or stress trigger discomfort to share with a clinician.',
    ],
    foodGuidance: {
      eat: [
        'Small, regular meals: oatmeal, plain rice, boiled vegetables, bananas, or lean steamed foods',
        'Plain room-temperature water and mild ginger or chamomile infusion (if tolerated)',
        'Low-fat yogurt or buttermilk in moderation for soothing mild acidity',
      ],
      avoid: [
        'Deep-fried foods, heavy cream sauces, chili/spicy dishes, and vinegar/citrus on an empty stomach',
        'Carbonated drinks, strong coffee, chocolate, peppermint (can relax stomach valve), and alcohol',
        'Large late-night meals right before lying down',
      ],
      safetyNote:
        'Upper stomach discomfort paired with chest tightness, sweating, or jaw/arm pain requires immediate emergency evaluation to rule out cardiac causes.',
    },
    sourceIds: ['nhs_digestive', 'nih_medline'],
  },
  {
    id: 'mild_orthostatic_hydration',
    name: 'Mild Dehydration, Low Blood Sugar, or Exhaustion',
    tier: 'common',
    symptoms: ['dizziness', 'fatigue', 'headache', 'dehydration_signs'],
    minMatchCount: 1,
    plainSummary:
      'Feeling lightheaded or worn out commonly happens when the body is low on fluids, sleep, or regular meals—or when standing up too quickly.',
    whyTogether:
      'Even mild dehydration temporarily lowers blood volume slightly, which makes your brain signal lightheadedness, tiredness, and a mild headache.',
    typicalCourse: 'Often improves quickly after sitting or lying down, drinking fluids, and eating a light snack.',
    evaluationFactors: [
      'Fainting, chest pain, heart palpitations, or shortness of breath',
      'Room-spinning vertigo that persists for hours or causes repeated falls',
      'Dizziness following a head injury or starting a new medication',
    ],
    precautions: [
      'Sit or lie down right away if you feel dizzy to prevent falls.',
      'Stand up slowly from sitting or lying positions.',
      'Drink water or electrolyte fluids steadily throughout the day.',
    ],
    foodGuidance: {
      eat: [
        'Water paired with an electrolyte drink or coconut water',
        'Steady energy snacks: banana with peanut butter, whole-grain crackers, yogurt, or oats',
        'Regular balanced meals spaced evenly across the day',
      ],
      avoid: [
        'Going long hours without food or water',
        'Excessive alcohol or high-caffeine drinks that trigger fluid loss',
        'Sugary candy alone on an empty stomach (can cause quick blood-sugar swings)',
      ],
      safetyNote:
        'If dizziness comes with chest pain, slurred speech, or fainting, seek emergency medical care immediately.',
    },
    sourceIds: ['nih_medline', 'nhs_common'],
  },
  {
    id: 'acute_cardiac_emergency',
    name: 'Heart Attack / Acute Cardiac Warning Signs',
    tier: 'other_relevant',
    symptoms: ['chest_pain', 'arm_jaw_back_pain', 'cold_sweats', 'breathing_difficulties', 'dizziness', 'vomiting'],
    minMatchCount: 1,
    plainSummary:
      'Chest pressure, tightness, or pain—especially with pain spreading to the arm, shoulder, jaw, or back, cold sweats, shortness of breath, nausea, or dizziness—are classic emergency warning signs of a heart attack or urgent cardiac event.',
    whyTogether:
      'When blood flow to part of the heart muscle is reduced, nerves around the heart trigger central chest pressure and referred pain to the arm, jaw, or back, along with sweating, breathlessness, or nausea.',
    typicalCourse: 'Medical emergency—every minute matters. Do not wait to see if symptoms pass.',
    evaluationFactors: [
      'Any central chest pressure, squeezing, fullness, or pain lasting more than a few minutes or returning',
      'Pain spreading to one or both arms, back, neck, jaw, or upper stomach',
      'Shortness of breath, sudden cold sweat, lightheadedness, or unexplained nausea',
    ],
    precautions: [
      'Call your local emergency number (112 / 108 / 911 / 999) immediately—do not drive yourself to the hospital.',
      'Stop all activity immediately, sit calmly upright or semi-reclined, and loosen tight clothing.',
      'If emergency services or your doctor previously prescribed nitroglycerin for your heart, follow their exact instructions.',
    ],
    foodGuidance: {
      eat: [
        'Do NOT eat or drink anything during suspected heart attack symptoms while awaiting emergency care.',
        'Long-term (only once medically evaluated and cleared): vegetables, fruits, oats, legumes, nuts, and heart-healthy fish.',
      ],
      avoid: [
        'Avoid eating heavy meals, caffeine, or home remedies during active chest pain—never delay calling emergency help.',
        'Long-term cardiac prevention: avoid trans fats, deep-fried foods, processed meats, excess salt, and sugary beverages.',
      ],
      safetyNote:
        'Emergency Warning: Do not swallow food or water while experiencing acute chest pain or severe shortness of breath unless directed by emergency medical personnel.',
    },
    sourceIds: ['who_cardiac', 'nhs_common'],
  },
  {
    id: 'tuberculosis_evaluation',
    name: 'Tuberculosis (TB) or Persistent Lung Infection Evaluation',
    tier: 'other_relevant',
    symptoms: ['cough_over_2_weeks', 'cough', 'fever', 'night_sweats', 'unexplained_weight_loss', 'fatigue', 'chest_pain'],
    minMatchCount: 3,
    plainSummary:
      'While most short-term coughs are common viral colds, a cough lasting 2 weeks or longer—especially with evening fevers, drenching night sweats, unexplained weight loss, or coughing up blood-tinged phlegm—requires medical testing (sputum test and chest X-ray) to rule out Tuberculosis (TB) or other persistent lung infections.',
    whyTogether:
      'TB bacteria grow slowly in the lungs, causing prolonged airway inflammation (lasting weeks rather than days), low-grade fevers, night sweats, and gradual weight and appetite loss.',
    typicalCourse: 'TB is curable with a complete doctor-prescribed antibiotic course; early testing prevents complications and protects household contacts.',
    evaluationFactors: [
      'Cough lasting 2 weeks or more without clearing',
      'Coughing up blood or blood-streaked mucus',
      'Drenching night sweats, persistent low-grade fever, and unintentional weight loss',
      'Recent close contact with someone diagnosed with pulmonary TB',
    ],
    precautions: [
      'Visit a clinic or government TB testing center promptly for a sputum check and chest X-ray.',
      'Cover your mouth and nose with a tissue or mask around others and keep rooms well ventilated until evaluated.',
      'Never stop or skip prescribed TB medicines early—complete treatment fully under medical supervision.',
    ],
    foodGuidance: {
      eat: [
        'Protein-rich foods to rebuild body strength and weight: lentils (dal), beans, eggs, fish, lean poultry, paneer, or tofu',
        'Whole grains (roti, brown rice, oats) and calorie-nutrient dense foods like milk, yogurt, nuts, and seeds',
        'Colorful vegetables and fruits (spinach, carrots, guava, oranges) rich in vitamins A, C, and zinc',
      ],
      avoid: [
        'Alcohol completely (increases liver strain alongside TB medications)',
        'Tobacco smoking, vaping, and indoor smoke exposure (severely irritates healing lungs)',
        'Unpasteurized milk/dairy and ultra-processed junk food with little protein or vitamins',
      ],
      safetyNote:
        'Nutritious food supports recovery alongside prescribed antibiotics—it cannot cure TB on its own without medical treatment.',
    },
    sourceIds: ['who_tb', 'cdc_respiratory', 'gov_health'],
  },
  {
    id: 'persistent_warning_screening',
    name: 'Persistent Warning Signs Warranting Medical / Cancer Screening',
    tier: 'other_relevant',
    symptoms: [
      'unexplained_lump',
      'unusual_bleeding',
      'unexplained_weight_loss',
      'blood_in_stool_vomit',
      'cough_over_2_weeks',
      'fatigue',
    ],
    minMatchCount: 2,
    plainSummary:
      'MediGuide never diagnoses cancer from symptoms alone—many persistent lumps, bleeding, or weight changes still turn out to have benign, treatable causes like cysts, ulcers, infections, or thyroid imbalance. However, warning signs that persist for weeks without explanation deserve a timely doctor exam and proper screening.',
    whyTogether:
      'Ongoing unexplained weight loss, a lump that does not shrink over 2–3 weeks, or unexplained bleeding signals to doctors that blood tests, imaging, or targeted screening should check what is happening beneath the surface.',
    typicalCourse: 'Not an overnight emergency unless bleeding is heavy, but warrants scheduling a primary-care doctor evaluation promptly.',
    evaluationFactors: [
      'A new firm or growing lump anywhere on the body lasting more than 2 weeks',
      'Unexplained weight loss (5%+ of body weight without trying) or persistent loss of appetite',
      'Unusual bleeding (in stool, urine, cough, or between/after periods) or persistent bowel habit changes over 3+ weeks',
    ],
    precautions: [
      'Book an appointment with a primary-care doctor and write down when each symptom started.',
      'Bring a list of current medicines and family medical history to help your doctor pick the right screening tests.',
      'Avoid panicking over online searches—early medical checks bring clarity and the widest range of safe care options.',
    ],
    foodGuidance: {
      eat: [
        'Small, frequent, nutrient-dense meals if appetite is low: lentil soups, soft eggs, yogurt, smoothies, oats, and cooked vegetables',
        'Adequate protein (fish, beans, tofu, poultry, dairy) and iron/folate-rich greens to support blood counts and energy',
        'Plenty of clean drinking water and fluids throughout the day',
      ],
      avoid: [
        'Unverified "miracle cure" restrictive or starvation diets advertised online',
        'Alcohol, tobacco, and heavily processed or charred red meats',
        'Raw/undercooked meats, unwashed fruits/vegetables, or unpasteurized dairy if immune strength is reduced',
      ],
      safetyNote:
        'Food supports strength and nutrition, while proper clinical screening (blood tests, imaging, or biopsy when advised by a doctor) is essential to identify the cause.',
    },
    sourceIds: ['who_cancer_early', 'nhs_common'],
  },
  {
    id: 'sinus_or_ear_congestion',
    name: 'Sinus Congestion or Mild Ear Pressure',
    tier: 'other_relevant',
    symptoms: ['headache', 'cold', 'fever', 'ear_pain', 'sore_throat', 'cough'],
    minMatchCount: 2,
    plainSummary:
      'When nasal passages stay swollen after a cold, mucus can build up in the sinuses or middle ear, causing facial headache or ear fullness.',
    whyTogether:
      'The nose, sinuses, throat, and middle ear are connected by small drainage channels, so swelling in one area commonly creates pressure in neighboring areas.',
    typicalCourse: 'Many mild sinus episodes settle within 7–10 days; bacterial sinus or ear infections may need a doctor evaluation if persistent.',
    evaluationFactors: [
      'Symptoms lasting longer than 10 days without improvement',
      'Severe pain around one eye or cheek, or fluid draining from the ear',
      'Fever returning after a cold seemed to be ending',
    ],
    precautions: [
      'Keep air gently humidified and stay well hydrated to thin mucus.',
      'Apply a warm damp cloth over the forehead or cheeks for comfort.',
      'Consult a healthcare provider if ear pain is strong or persists past 2–3 days.',
    ],
    foodGuidance: {
      eat: [
        'Warm broths, herbal teas, and plenty of water to help thin nasal mucus',
        'Warm soft cooked meals with mild ginger or garlic if tolerated',
        'Vitamin-rich steamed vegetables and fresh fruit',
      ],
      avoid: [
        'Alcohol and excessive caffeine which dry out nasal passages',
        'Very cold dairy desserts if they feel like they thicken throat secretions',
        'Known personal food allergens that worsen congestion',
      ],
      safetyNote:
        'If facial swelling around an eye or severe ear fluid drainage occurs, seek prompt medical assessment.',
    },
    sourceIds: ['nhs_common', 'cdc_respiratory'],
  },
  {
    id: 'strep_or_bacterial_throat',
    name: 'Bacterial Throat Infection (e.g., Strep Throat) or Tonsillitis',
    tier: 'other_relevant',
    symptoms: ['sore_throat', 'fever', 'headache', 'stomach_pain', 'body_pain'],
    minMatchCount: 2,
    plainSummary:
      'While most sore throats are viral, a smaller proportion are caused by bacteria (such as streptococcal infection) and benefit from a simple swab test by a doctor.',
    whyTogether:
      'Bacterial throat inflammation often brings a noticeable sore throat and fever without the typical runny nose or cough of a common cold.',
    typicalCourse: 'Needs medical assessment; if confirmed bacterial, prescribed antibiotics typically relieve symptoms within 24–48 hours.',
    evaluationFactors: [
      'High fever with painful swallowing and no cough or runny nose',
      'Visible white patches on swollen tonsils or tender neck glands',
      'Difficulty opening the mouth fully or drooling/trouble swallowing liquids',
    ],
    precautions: [
      'See a doctor for a quick throat exam before using any antibiotics—never take leftover antibiotics.',
      'Soothe your throat with warm salt-water gargles (for adults and older children) and cool fluids.',
      'Avoid sharing utensils or cups while symptomatic.',
    ],
    foodGuidance: {
      eat: [
        'Soft, soothing, easy-to-swallow foods: warm mashed potatoes, smooth soups, yogurt, scrambled eggs, or oatmeal',
        'Cool or lukewarm water, smoothies, or electrolyte drinks to keep the throat moist',
      ],
      avoid: [
        'Crunchy, sharp, or dry foods (chips, toast crusts, crackers) that scratch a swollen throat',
        'Very spicy, acidic (vinegar, strong citrus), or piping-hot foods and drinks',
      ],
      safetyNote:
        'Seek urgent care if swallowing saliva becomes difficult or breathing feels obstructed.',
    },
    sourceIds: ['cdc_respiratory', 'nhs_common'],
  },
  {
    id: 'lower_respiratory_assessment',
    name: 'Lower Airway Irritation, Asthma Flare, or Chest Infection (Pneumonia/Bronchitis)',
    tier: 'other_relevant',
    symptoms: ['breathing_difficulties', 'cough', 'fever', 'chest_pain', 'fatigue'],
    minMatchCount: 2,
    plainSummary:
      'When a cough is paired with shortness of breath, chest tightness, or persistent fever, a doctor needs to listen to your lungs to rule out bronchitis, asthma flare, or pneumonia.',
    whyTogether:
      'Inflammation deeper in the airways narrows air passages and increases mucus production, requiring extra effort to breathe and causing fatigue.',
    typicalCourse: 'Requires timely medical evaluation rather than home monitoring alone.',
    evaluationFactors: [
      'Any difficulty speaking full sentences or breathing rapidly at rest',
      'Chest pain when breathing deeply or coughing',
      'Persistent fever or bluish/pale lips (seek emergency care immediately)',
    ],
    precautions: [
      'Stop physical exertion immediately and sit upright in a comfortable position.',
      'If you have a prescribed reliever inhaler for asthma, follow your personal asthma action plan.',
      'Seek prompt medical evaluation—or emergency care if breathing feels laboured at rest.',
    ],
    foodGuidance: {
      eat: [
        'Small, easy-to-chew meals that do not leave you breathless while eating: warm soups, porridge, yogurt, mashed vegetables',
        'Frequent small sips of plain water or warm clear broth to keep airway mucus thin',
      ],
      avoid: [
        'Large heavy meals that press up on the diaphragm and make breathing feel harder',
        'Eating or drinking rapidly while feeling short of breath',
        'Salty processed foods, alcohol, and smoking exposure',
      ],
      safetyNote:
        'If breathing feels laboured even at rest, do not focus on eating—seek emergency care immediately.',
    },
    sourceIds: ['who_ari', 'nhs_common', 'gov_health'],
  },
  {
    id: 'persistent_viral_or_anemia_fatigue',
    name: 'Post-Viral Recovery, Sleep Deficit, or Nutrient/Thyroid Check',
    tier: 'other_relevant',
    symptoms: ['fatigue', 'dizziness', 'headache', 'body_pain'],
    minMatchCount: 2,
    plainSummary:
      'If tiredness and lightheadedness linger for more than a week or two without cold symptoms, simple primary-care blood checks (like iron levels or thyroid function) can identify treatable causes.',
    whyTogether:
      'Recovery after an infection, insufficient iron stores, or disrupted sleep reduces oxygen delivery and cellular energy, creating persistent fatigue and lightheadedness.',
    typicalCourse: 'Improves steadily once the underlying nutritional or recovery factor is addressed with a clinician.',
    evaluationFactors: [
      'Fatigue lasting more than 2 weeks despite adequate sleep',
      'Noticeable paleness, shortness of breath on mild stairs, or rapid heartbeat',
      'Unintended weight change or persistent low mood',
    ],
    precautions: [
      'Keep a brief 3-day note of sleep hours, meals, and energy dips for your doctor visit.',
      'Schedule a routine primary-care checkup rather than guessing or self-supplementing high doses.',
    ],
    foodGuidance: {
      eat: [
        'Iron-rich whole foods paired with vitamin C: spinach, lentils, beans, lean meat or eggs with lemon/oranges',
        'Steady complex carbs and protein: whole grains, nuts, seeds, milk/curd, and vegetables',
        'Adequate plain water throughout the day',
      ],
      avoid: [
        'Tea or coffee immediately with iron-rich meals (tannins reduce iron absorption; wait 1 hour)',
        'High-dose unsupervised iron/vitamin supplements without blood-test guidance',
        'Sugary energy drinks and skipped breakfasts',
      ],
      safetyNote:
        'Have a doctor confirm whether iron, B12, or thyroid tests are needed before starting supplements.',
    },
    sourceIds: ['nih_medline', 'nhs_common'],
  },
];

export const MEDICAL_GLOSSARY: GlossaryTerm[] = [
  {
    id: 'acute_vs_chronic',
    term: 'Acute vs. Chronic',
    plainDefinition:
      '"Acute" simply means a symptom started recently and is usually short-term (like a 3-day cold). It does not mean severe or dangerous. "Chronic" means something lasts for weeks or months and needs ongoing care.',
    whyItMatters:
      'People often see the word "acute" on health websites and mistake it for "emergency"—understanding the word prevents unnecessary fear.',
    sourceOrg: 'NIH MedlinePlus',
    lastReviewed: '2026-02-20',
  },
  {
    id: 'viral_vs_bacterial',
    term: 'Viral vs. Bacterial Infection',
    plainDefinition:
      'Viruses cause most common colds, flu, and mild stomach bugs; they usually clear up with rest and fluids. Bacteria are different organisms that occasionally cause infections (like strep throat or tuberculosis) where targeted antibiotics are needed.',
    whyItMatters:
      'Antibiotics only treat bacterial infections and do not help viral colds—taking them unnecessarily can cause side effects.',
    sourceOrg: 'WHO & CDC',
    lastReviewed: '2026-01-25',
  },
  {
    id: 'inflammation',
    term: 'Inflammation',
    plainDefinition:
      'Your immune system’s natural protective response to irritation or germs—bringing extra blood flow and white blood cells to heal tissue (like a sore throat or swollen nasal lining).',
    whyItMatters:
      'Seeing "inflammation" in medical notes usually describes normal healing activity, not necessarily a chronic disease.',
    sourceOrg: 'NHS Health A–Z',
    lastReviewed: '2026-02-05',
  },
  {
    id: 'lymph_nodes',
    term: 'Swollen Lymph Nodes (Glands)',
    plainDefinition:
      'Small bean-shaped immune filters in your neck, armpits, or groin that temporarily swell while your body fights off an ordinary cold, sore throat, or ear infection.',
    whyItMatters:
      'Tender swollen neck glands during a sore throat are usually a sign your immune system is doing its job—though firm painless lumps lasting over 2–3 weeks should be checked by a doctor.',
    sourceOrg: 'NHS & NIH MedlinePlus',
    lastReviewed: '2026-02-14',
  },
  {
    id: 'dehydration',
    term: 'Dehydration & Electrolytes',
    plainDefinition:
      'When your body loses more water and natural salts (electrolytes) than it takes in—commonly during fever, vomiting, or diarrhea.',
    whyItMatters:
      'Replacing both water and salts using Oral Rehydration Solution (ORS) prevents dizziness and helps faster recovery.',
    sourceOrg: 'WHO Diarrhoeal Guidance',
    lastReviewed: '2026-01-28',
  },
  {
    id: 'triage',
    term: 'Medical Triage',
    plainDefinition:
      'The clinical sorting process doctors and nurses use to decide whether a situation needs immediate emergency care, a prompt clinic visit, or safe home monitoring.',
    whyItMatters:
      'Good triage keeps you safe without overwhelming you with worst-case possibilities.',
    sourceOrg: 'WHO Primary Care Standards',
    lastReviewed: '2026-01-15',
  },
];

export const HEALTH_FAQS: HealthFaqItem[] = [
  {
    id: 'faq_google_fear',
    question: 'Why does searching common symptoms online often show scary diseases like cancer?',
    answer:
      'General search engines rank pages by engagement, keywords, and broad medical encyclopedias—not by how common a cause actually is for your age and symptom pattern. A simple tension headache or stomach virus shares a couple of broad words with rare illnesses. MediGuide reverses this by ranking common, everyday explanations first and only flagging persistent screening warning signs when warranted.',
    category: 'Understanding Health Info',
    sourceOrg: 'MediGuide Clinical Safety Framework',
    lastReviewed: '2026-02-20',
  },
  {
    id: 'faq_heart_attack_signs',
    question: 'How do I tell if chest discomfort needs emergency care for a possible heart attack?',
    answer:
      'Call emergency services right away for pressure, squeezing, fullness, or pain in the center or left of the chest—especially if it lasts more than a few minutes, returns, or comes with pain spreading to the arm, jaw, neck, or back, shortness of breath, cold sweats, nausea, or dizziness. Never wait to drive yourself.',
    category: 'Emergency & Cardiac Safety',
    sourceOrg: 'WHO & AHA Cardiac Guidance',
    lastReviewed: '2026-02-12',
  },
  {
    id: 'faq_tb_signs',
    question: 'When should a cough be tested for Tuberculosis (TB)?',
    answer:
      'Most coughs clear up in 1–2 weeks after a cold or viral infection. If a cough lasts 2 weeks or longer—especially with evening fevers, drenching night sweats, unexplained weight loss, or blood-tinged mucus—visit a clinic for a simple sputum test and chest X-ray. TB is curable with prescribed antibiotics.',
    category: 'Respiratory & TB',
    sourceOrg: 'WHO Global TB Programme',
    lastReviewed: '2026-02-08',
  },
  {
    id: 'faq_fever_threshold',
    question: 'When is a fever actually a reason to see a doctor?',
    answer:
      'A mild to moderate fever (38°C–39°C) is a normal immune response and often settles within 2–3 days. Contact a doctor promptly if a fever lasts more than 3 days, reaches 39.4°C (103°F) or higher, occurs in a baby under 3 months (any temperature 38°C+ needs immediate care), or comes with stiff neck, breathing difficulty, rash, or confusion.',
    category: 'Fever & Infections',
    sourceOrg: 'NHS & CDC Guidelines',
    lastReviewed: '2026-02-18',
  },
  {
    id: 'faq_doctor_replacement',
    question: 'Does MediGuide replace a doctor or give a confirmed diagnosis?',
    answer:
      'No. No symptom checker can replace a physical examination, vital signs check, or lab tests by a qualified healthcare professional. MediGuide helps you organize your symptoms, recognize emergency warning signs early, practice safe self-care and nutrition, and decide when to seek professional care.',
    category: 'Safety & Accuracy',
    sourceOrg: 'WHO Digital Health Guidance',
    lastReviewed: '2026-01-30',
  },
  {
    id: 'faq_privacy',
    question: 'What happens to the symptom information I enter?',
    answer:
      'MediGuide collects only the minimum details needed to give safe guidance—no name, email, phone number, or home address is required. Saved symptom history stays strictly in your own browser’s local storage, and you can delete individual entries or clear everything at any time.',
    category: 'Privacy',
    sourceOrg: 'MediGuide Privacy Standard',
    lastReviewed: '2026-02-25',
  },
];
