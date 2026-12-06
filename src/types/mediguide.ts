export type LanguageCode = 'en' | 'hi' | 'te';

export type AppView = 'home' | 'checker' | 'library' | 'history' | 'about';

export type TriageLevel = 'emergency' | 'consultation' | 'monitoring';

export type DurationOption = 'under_24h' | '1_to_3_days' | '4_to_7_days' | 'over_7_days';

export type AgeGroupOption = 'child_under_12' | 'teen_young_adult' | 'adult' | 'older_adult_60_plus';

export type SeverityOption = 'mild' | 'moderate' | 'severe';

export type ProgressionOption = 'improving' | 'stable' | 'worsening';

export type ExistingConditionOption =
  | 'none'
  | 'pregnancy'
  | 'diabetes_heart_lung'
  | 'weakened_immunity';

export interface MedicalSource {
  id: string;
  organization: string;
  title: string;
  url: string;
  lastReviewed: string;
}

export interface SymptomItem {
  id: string;
  label: string;
  category: 'general' | 'respiratory' | 'digestive' | 'neurological' | 'warning';
  isCore: boolean;
  isImmediateRedFlag?: boolean;
  shortDescription: string;
  keywords: string[];
}

export interface FoodGuidance {
  eat: string[];
  avoid: string[];
  safetyNote: string;
}

export interface ConditionEntry {
  id: string;
  name: string;
  tier: 'common' | 'other_relevant';
  symptoms: string[];
  minMatchCount: number;
  plainSummary: string;
  whyTogether: string;
  typicalCourse: string;
  evaluationFactors: string[];
  precautions: string[];
  foodGuidance: FoodGuidance;
  sourceIds: string[];
}

export interface FollowUpAnswers {
  duration: DurationOption;
  ageGroup: AgeGroupOption;
  severity: SeverityOption;
  progression: ProgressionOption;
  relatedSymptoms: string[];
  existingCondition: ExistingConditionOption;
}

export interface ImmediateSafetyAlert {
  triggered: boolean;
  reasons: string[];
  guidance: string;
}

export interface SymptomAnalysisResult {
  id: string;
  createdAt: string;
  selectedSymptoms: string[];
  followUp: FollowUpAnswers;
  triageLevel: TriageLevel;
  triageHeadline: string;
  triageSummary: string;
  triageReasons: string[];
  commonCauses: ConditionEntry[];
  otherRelevantCauses: ConditionEntry[];
  whySymptomsOccurTogether: string;
  evaluationFactors: string[];
  precautions: string[];
  foodGuidance: FoodGuidance;
  ageAndConditionGuidance: string[];
  confidenceAndLimitations: string[];
  sources: MedicalSource[];
}

export interface AiExplanationPayload {
  calmOverview: string;
  commonCausesExplained: string;
  otherConsiderations: string;
  doctorQuestionsToAsk: string[];
  uncertaintyAndLimits: string;
  language: LanguageCode;
}

export interface HistoryEntry {
  id: string;
  createdAt: string;
  analysis: SymptomAnalysisResult;
  aiExplanation?: AiExplanationPayload | null;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  plainDefinition: string;
  whyItMatters: string;
  sourceOrg: string;
  lastReviewed: string;
}

export interface HealthFaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  sourceOrg: string;
  lastReviewed: string;
}
