import {
  CONDITIONS_KNOWLEDGE_BASE,
  MEDICAL_SOURCES,
  SYMPTOMS_DATABASE,
} from '../data/medicalKnowledge';
import {
  ConditionEntry,
  FollowUpAnswers,
  FoodGuidance,
  ImmediateSafetyAlert,
  MedicalSource,
  SymptomAnalysisResult,
  TriageLevel,
} from '../types/mediguide';

export function evaluateImmediateSafety(
  selectedSymptoms: string[],
  severity?: FollowUpAnswers['severity'],
  relatedSymptoms: string[] = []
): ImmediateSafetyAlert {
  const combined = new Set([...selectedSymptoms, ...relatedSymptoms]);
  const reasons: string[] = [];

  if (combined.has('chest_pain')) {
    reasons.push(
      'Chest pain or tightness can be a heart attack or urgent cardiac warning sign and needs immediate emergency evaluation.'
    );
  }
  if (combined.has('arm_jaw_back_pain')) {
    reasons.push(
      'Pain spreading to the arm, shoulder, jaw, or upper back is a key cardiac warning sign requiring urgent emergency assessment.'
    );
  }
  if (combined.has('cold_sweats') && (combined.has('chest_pain') || combined.has('dizziness') || combined.has('breathing_difficulties'))) {
    reasons.push(
      'Sudden cold sweats paired with chest discomfort, dizziness, or breathlessness require immediate emergency attention.'
    );
  }
  if (combined.has('confusion')) {
    reasons.push('Sudden confusion or extreme drowsiness is an urgent warning sign.');
  }
  if (combined.has('neck_stiffness') && combined.has('fever')) {
    reasons.push('Fever combined with a stiff neck or light sensitivity needs urgent hospital care.');
  } else if (combined.has('neck_stiffness')) {
    reasons.push('Stiff neck with light sensitivity should be assessed urgently.');
  }
  if (combined.has('blood_in_stool_vomit')) {
    reasons.push('Visible blood in vomit or stool requires prompt urgent medical attention.');
  }
  if (combined.has('unusual_bleeding')) {
    reasons.push('Unexplained persistent bleeding should be evaluated promptly by a clinician.');
  }
  if (combined.has('breathing_difficulties')) {
    if (severity === 'severe' || combined.has('chest_pain') || combined.has('confusion')) {
      reasons.push(
        'Breathing difficulty with severe discomfort or chest symptoms needs emergency care right away.'
      );
    } else {
      reasons.push(
        'Breathing difficulties can worsen quickly—if you feel short of breath at rest or cannot speak full sentences, seek emergency care immediately.'
      );
    }
  }

  return {
    triggered: reasons.length > 0,
    reasons,
    guidance:
      'Do not wait to finish an online questionnaire if you feel severely unwell. Call your local emergency service (112 / 108 / 911 / 999) or go to the nearest emergency department immediately.',
  };
}

function scoreCondition(condition: ConditionEntry, allSymptoms: Set<string>): number {
  let matches = 0;
  for (const s of condition.symptoms) {
    if (allSymptoms.has(s)) {
      matches += 1;
    }
  }
  return matches;
}

function buildCombinedFoodGuidance(
  allSymptomSet: Set<string>,
  triageLevel: TriageLevel,
  commonCauses: ConditionEntry[],
  otherRelevantCauses: ConditionEntry[]
): FoodGuidance {
  const isCardiacOrSevereBreathingEmergency =
    triageLevel === 'emergency' &&
    (allSymptomSet.has('chest_pain') ||
      allSymptomSet.has('arm_jaw_back_pain') ||
      allSymptomSet.has('breathing_difficulties'));

  if (isCardiacOrSevereBreathingEmergency) {
    const cardiacEntry = otherRelevantCauses.find((c) => c.id === 'acute_cardiac_emergency');
    if (cardiacEntry) {
      return cardiacEntry.foodGuidance;
    }
    return {
      eat: [
        'Do NOT eat or drink anything while experiencing acute chest pain or severe breathing difficulty.',
        'Once medically evaluated and cleared, follow a clinician-guided diet rich in vegetables, whole grains, legumes, and fruits.',
      ],
      avoid: [
        'Avoid eating meals, caffeine, or home remedies during urgent symptoms—seek emergency care first.',
        'Long-term: limit deep-fried foods, trans fats, excess salt, and sugary drinks.',
      ],
      safetyNote:
        'Emergency Safety: Do not consume food or fluids while waiting for emergency transport during chest or breathing emergencies.',
    };
  }

  // Prioritize digestive food rules first if digestive symptoms are active,
  // or TB/screening nutrition when matched, then common primary conditions.
  const orderedConditions: ConditionEntry[] = [];
  if (
    allSymptomSet.has('vomiting') ||
    allSymptomSet.has('diarrhea') ||
    allSymptomSet.has('stomach_pain')
  ) {
    const gastro = commonCauses.find((c) => c.id === 'viral_gastroenteritis');
    const acidity = commonCauses.find((c) => c.id === 'indigestion_acidity');
    if (gastro) orderedConditions.push(gastro);
    if (acidity) orderedConditions.push(acidity);
  }

  for (const cond of [...otherRelevantCauses, ...commonCauses]) {
    if (!orderedConditions.some((existing) => existing.id === cond.id)) {
      orderedConditions.push(cond);
    }
  }

  const eat = Array.from(new Set(orderedConditions.flatMap((c) => c.foodGuidance.eat))).slice(0, 5);
  const avoid = Array.from(new Set(orderedConditions.flatMap((c) => c.foodGuidance.avoid))).slice(0, 5);
  const safetyNote =
    orderedConditions[0]?.foodGuidance.safetyNote ??
    'Eat gentle, clean, well-cooked foods and stay hydrated. Food supports comfort and recovery alongside medical advice.';

  return { eat, avoid, safetyNote };
}

export function runSymptomAnalysis(
  selectedSymptoms: string[],
  followUp: FollowUpAnswers
): SymptomAnalysisResult {
  const allSymptomSet = new Set([...selectedSymptoms, ...followUp.relatedSymptoms]);

  // If user selected regular cough + >7 days duration, treat as prolonged cough context for TB/chronic lung screening
  const analysisSymptomSet = new Set(allSymptomSet);
  if (allSymptomSet.has('cough') && followUp.duration === 'over_7_days') {
    analysisSymptomSet.add('cough_over_2_weeks');
  }

  const symptomLabels = Array.from(allSymptomSet)
    .map((id) => SYMPTOMS_DATABASE.find((s) => s.id === id)?.label ?? id)
    .slice(0, 6);

  // 1. Evaluate Emergency vs Consultation vs Monitoring
  const immediateAlert = evaluateImmediateSafety(
    selectedSymptoms,
    followUp.severity,
    followUp.relatedSymptoms
  );

  const hasCardiacEmergencyCombo =
    allSymptomSet.has('chest_pain') ||
    allSymptomSet.has('arm_jaw_back_pain') ||
    (allSymptomSet.has('cold_sweats') &&
      (allSymptomSet.has('dizziness') || allSymptomSet.has('breathing_difficulties')));

  const isEmergency =
    hasCardiacEmergencyCombo ||
    allSymptomSet.has('confusion') ||
    allSymptomSet.has('blood_in_stool_vomit') ||
    (allSymptomSet.has('neck_stiffness') && allSymptomSet.has('fever')) ||
    (allSymptomSet.has('breathing_difficulties') &&
      (followUp.severity === 'severe' ||
        followUp.progression === 'worsening' ||
        followUp.ageGroup === 'child_under_12' ||
        followUp.ageGroup === 'older_adult_60_plus'));

  const isHighRiskGroup =
    followUp.ageGroup === 'child_under_12' ||
    followUp.ageGroup === 'older_adult_60_plus' ||
    followUp.existingCondition !== 'none';

  const isProlonged =
    followUp.duration === '4_to_7_days' || followUp.duration === 'over_7_days';

  const hasChronicOrScreeningWarning =
    allSymptomSet.has('cough_over_2_weeks') ||
    allSymptomSet.has('night_sweats') ||
    allSymptomSet.has('unexplained_weight_loss') ||
    allSymptomSet.has('unexplained_lump') ||
    allSymptomSet.has('unusual_bleeding');

  const needsConsultation =
    !isEmergency &&
    (hasChronicOrScreeningWarning ||
      allSymptomSet.has('breathing_difficulties') ||
      allSymptomSet.has('high_persistent_fever') ||
      allSymptomSet.has('dehydration_signs') ||
      allSymptomSet.has('neck_stiffness') ||
      followUp.severity === 'severe' ||
      followUp.progression === 'worsening' ||
      isProlonged ||
      (isHighRiskGroup && (allSymptomSet.has('fever') || followUp.severity !== 'mild')));

  let triageLevel: TriageLevel = 'monitoring';
  let triageHeadline = 'General Monitoring: Rest, Self-Care & Watch for Changes';
  let triageSummary =
    'Your current symptom pattern and duration most commonly match mild, everyday illnesses that improve with rest and hydration. Keep monitoring how you feel.';

  const triageReasons: string[] = [];

  if (isEmergency) {
    triageLevel = 'emergency';
    triageHeadline = 'Emergency: Seek Immediate Medical Attention';
    triageSummary =
      'One or more of your selected symptoms are urgent medical warning signs that need immediate, in-person emergency care without delay.';
    triageReasons.push(...immediateAlert.reasons);
    if (followUp.severity === 'severe') {
      triageReasons.push('Symptoms were rated as severe.');
    }
  } else if (needsConsultation) {
    triageLevel = 'consultation';
    triageHeadline = 'Medical Consultation: Contact a Healthcare Professional Soon';
    triageSummary =
      'While common causes are still possible, your symptom duration, persistent warning signs, or health profile makes a timely clinic check-in and proper testing the safest step.';
    if (allSymptomSet.has('cough_over_2_weeks')) {
      triageReasons.push('A persistent cough (2+ weeks) warrants a lung check such as a TB sputum test or X-ray.');
    }
    if (allSymptomSet.has('unexplained_lump') || allSymptomSet.has('unusual_bleeding') || allSymptomSet.has('unexplained_weight_loss')) {
      triageReasons.push('Persistent unexplained lumps, bleeding, or weight loss should be evaluated promptly with clinical screening.');
    }
    if (allSymptomSet.has('night_sweats')) {
      triageReasons.push('Drenching night sweats alongside other symptoms merit medical review.');
    }
    if (allSymptomSet.has('breathing_difficulties')) {
      triageReasons.push('Breathing difficulty should always be assessed promptly by a clinician.');
    }
    if (allSymptomSet.has('high_persistent_fever')) {
      triageReasons.push('Very high fever (39.4°C / 103°F+) needs medical review.');
    }
    if (allSymptomSet.has('dehydration_signs')) {
      triageReasons.push('Signs of dehydration require prompt medical guidance, especially if fluids cannot be kept down.');
    }
    if (isProlonged) {
      triageReasons.push('Symptoms lasting 4 days or more warrant professional evaluation.');
    }
    if (followUp.progression === 'worsening') {
      triageReasons.push('Symptoms that are getting worse rather than settling should be checked.');
    }
    if (followUp.severity === 'severe') {
      triageReasons.push('Severe discomfort interfering with rest needs clinical assessment.');
    }
    if (isHighRiskGroup) {
      triageReasons.push('Your selected age group or existing health consideration benefits from earlier medical advice.');
    }
  } else {
    triageReasons.push('No immediate emergency warning signs were reported.');
    triageReasons.push('Symptom duration is short-term and intensity is mild to moderate.');
    if (followUp.progression === 'improving') {
      triageReasons.push('Symptoms are already moving in an improving direction.');
    }
  }

  // 2. Match Conditions: Common First, Serious When Necessary
  const scored = CONDITIONS_KNOWLEDGE_BASE.map((cond) => ({
    condition: cond,
    matches: scoreCondition(cond, analysisSymptomSet),
  }))
    .filter((item) => {
      if (item.matches < item.condition.minMatchCount) return false;
      // Extra Clinical Safety Gate: Never surface TB or Cancer Screening for short-term simple colds/headaches without specific markers
      if (
        item.condition.id === 'tuberculosis_evaluation' &&
        !analysisSymptomSet.has('cough_over_2_weeks') &&
        !analysisSymptomSet.has('night_sweats') &&
        !analysisSymptomSet.has('unexplained_weight_loss')
      ) {
        return false;
      }
      if (
        item.condition.id === 'persistent_warning_screening' &&
        !analysisSymptomSet.has('unexplained_lump') &&
        !analysisSymptomSet.has('unusual_bleeding') &&
        !analysisSymptomSet.has('unexplained_weight_loss') &&
        !analysisSymptomSet.has('blood_in_stool_vomit')
      ) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (a.condition.tier !== b.condition.tier) {
        return a.condition.tier === 'common' ? -1 : 1;
      }
      return b.matches - a.matches;
    });

  let commonCauses = scored
    .filter((s) => s.condition.tier === 'common')
    .slice(0, 3)
    .map((s) => s.condition);

  if (commonCauses.length === 0) {
    commonCauses = CONDITIONS_KNOWLEDGE_BASE.filter((c) => c.tier === 'common').slice(0, 2);
  }

  let otherRelevantCauses = scored
    .filter((s) => s.condition.tier === 'other_relevant')
    .slice(0, 2)
    .map((s) => s.condition);

  if (!needsConsultation && !isEmergency && otherRelevantCauses.length > 1) {
    otherRelevantCauses = otherRelevantCauses.slice(0, 1);
  }

  // 3. Explain why symptoms occur together
  const primaryCondition =
    isEmergency && otherRelevantCauses[0]?.id === 'acute_cardiac_emergency'
      ? otherRelevantCauses[0]
      : commonCauses[0];

  const whySymptomsOccurTogether =
    allSymptomSet.size <= 1
      ? primaryCondition.whyTogether
      : `Combining ${symptomLabels.join(', ')} is evaluated together by looking at how the symptoms interact, how long they have lasted, and your overall health context. ${primaryCondition.whyTogether}`;

  // 4. Evaluation factors, Precautions & Food Guidance
  const evaluationFactors = Array.from(
    new Set([
      ...otherRelevantCauses.flatMap((c) => c.evaluationFactors),
      ...commonCauses.flatMap((c) => c.evaluationFactors),
    ])
  ).slice(0, 5);

  const precautions = Array.from(
    new Set(
      isEmergency
        ? [
            ...otherRelevantCauses.flatMap((c) => c.precautions),
            'Do not attempt strenuous activity or drive yourself while having emergency warning signs.',
          ]
        : [
            'Get adequate rest and give your body time to recover.',
            'Drink sufficient clean fluids (water, clear soup, or oral rehydration solution if needed).',
            'Maintain good hand hygiene and avoid close contact if you have fever or cough.',
            ...commonCauses.flatMap((c) => c.precautions),
          ]
    )
  ).slice(0, 6);

  const foodGuidance = buildCombinedFoodGuidance(
    allSymptomSet,
    triageLevel,
    commonCauses,
    otherRelevantCauses
  );

  // 5. Age-Specific & Existing Health Condition Safety Guidance
  const ageAndConditionGuidance: string[] = [];
  if (followUp.ageGroup === 'child_under_12') {
    ageAndConditionGuidance.push(
      'Children under 12 can become dehydrated faster and their symptoms can change more quickly. Always check with a pediatrician before giving any fever or cold medicine, and seek prompt care for infants under 3 months with any fever.'
    );
  } else if (followUp.ageGroup === 'older_adult_60_plus') {
    ageAndConditionGuidance.push(
      'For adults aged 60 and older, infections or heart symptoms sometimes cause subtle signs like unusual tiredness, dizziness, or mild confusion even without intense pain or high fever. Consult a healthcare professional earlier rather than waiting.'
    );
  } else {
    ageAndConditionGuidance.push(
      'For healthy teens and adults, common viral symptoms often settle within a few days—contact a primary-care doctor if symptoms persist past 4–5 days, worsen, or involve persistent warning signs.'
    );
  }

  if (followUp.existingCondition === 'pregnancy') {
    ageAndConditionGuidance.push(
      'During pregnancy, fever, persistent vomiting, or breathing changes should be discussed promptly with your obstetrician or midwife before taking any over-the-counter medicines.'
    );
  } else if (followUp.existingCondition === 'diabetes_heart_lung') {
    ageAndConditionGuidance.push(
      'With diabetes, heart, or lung conditions (such as asthma or COPD), chest discomfort, breathlessness, or even mild infections deserve prompt contact with your regular doctor.'
    );
  } else if (followUp.existingCondition === 'weakened_immunity') {
    ageAndConditionGuidance.push(
      'Because your immune system may respond more slowly, contact your care team promptly at the first sign of fever or persistent cough rather than waiting several days.'
    );
  }

  // 6. Confidence, Limitations & Medical Sources
  const confidenceAndLimitations = [
    'This summary is based on clinically reviewed triage patterns and the symptoms you selected—not a physical exam, vitals check, imaging, or laboratory test.',
    'MediGuide never provides a confirmed diagnosis and never diagnoses cancer, tuberculosis, or heart disease from symptoms alone.',
    'If your symptoms feel unusual, rapidly worsen, or concern you at any point, trust your judgment and consult a qualified doctor.',
  ];

  const sourceIdSet = new Set<string>();
  for (const c of [...commonCauses, ...otherRelevantCauses]) {
    for (const sid of c.sourceIds) {
      sourceIdSet.add(sid);
    }
  }
  const sources: MedicalSource[] = Array.from(sourceIdSet)
    .map((id) => MEDICAL_SOURCES[id])
    .filter(Boolean);

  return {
    id: `chk_${Date.now()}`,
    createdAt: new Date().toISOString(),
    selectedSymptoms,
    followUp,
    triageLevel,
    triageHeadline,
    triageSummary,
    triageReasons,
    commonCauses,
    otherRelevantCauses,
    whySymptomsOccurTogether,
    evaluationFactors,
    precautions,
    foodGuidance,
    ageAndConditionGuidance,
    confidenceAndLimitations,
    sources,
  };
}
