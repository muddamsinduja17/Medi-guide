import { useMemo, useState } from 'react';
import {
  Activity,
  AlertOctagon,
  ArrowLeft,
  ArrowRight,
  Brain,
  Check,
  Search,
  ShieldAlert,
  Stethoscope,
  Thermometer,
  Wind,
  X,
} from 'lucide-react';
import { SYMPTOMS_DATABASE } from '../data/medicalKnowledge';
import { UiTranslation } from '../data/translations';
import { evaluateImmediateSafety } from '../engine/triageEngine';
import {
  AgeGroupOption,
  DurationOption,
  ExistingConditionOption,
  FollowUpAnswers,
  ProgressionOption,
  SeverityOption,
  SymptomItem,
} from '../types/mediguide';

interface SymptomCheckerProps {
  t: UiTranslation;
  onComplete: (selectedSymptoms: string[], followUp: FollowUpAnswers) => void;
}

type CategoryFilter = 'all' | SymptomItem['category'];

function getCategoryIcon(category: SymptomItem['category']) {
  switch (category) {
    case 'respiratory':
      return Wind;
    case 'digestive':
      return Activity;
    case 'neurological':
      return Brain;
    case 'warning':
      return ShieldAlert;
    default:
      return Thermometer;
  }
}

export function SymptomChecker({ t, onComplete }: SymptomCheckerProps) {
  const [step, setStep] = useState<'select' | 'questions'>('select');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [followUp, setFollowUp] = useState<FollowUpAnswers>({
    duration: '1_to_3_days',
    ageGroup: 'adult',
    severity: 'mild',
    progression: 'stable',
    relatedSymptoms: [],
    existingCondition: 'none',
  });

  const immediateAlert = useMemo(
    () =>
      evaluateImmediateSafety(
        selectedSymptoms,
        step === 'questions' ? followUp.severity : undefined,
        followUp.relatedSymptoms
      ),
    [selectedSymptoms, step, followUp.severity, followUp.relatedSymptoms]
  );

  const filteredSymptoms = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SYMPTOMS_DATABASE.filter((sym) => {
      const matchesCategory = categoryFilter === 'all' || sym.category === categoryFilter;
      if (!matchesCategory) return false;
      if (!q) return true;
      const localized = (t.symptomNames[sym.id] ?? sym.label).toLowerCase();
      return (
        localized.includes(q) ||
        sym.label.toLowerCase().includes(q) ||
        sym.shortDescription.toLowerCase().includes(q) ||
        sym.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, categoryFilter, t]);

  const toggleSymptom = (id: string) => {
    setSelectedSymptoms((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleRelated = (id: string) => {
    setFollowUp((prev) => ({
      ...prev,
      relatedSymptoms: prev.relatedSymptoms.includes(id)
        ? prev.relatedSymptoms.filter((item) => item !== id)
        : [...prev.relatedSymptoms, id],
    }));
  };

  const additionalRelatedOptions = useMemo(
    () =>
      SYMPTOMS_DATABASE.filter(
        (s) => !selectedSymptoms.includes(s.id) && (!s.isCore || s.id === 'breathing_difficulties')
      ),
    [selectedSymptoms]
  );

  const durationOptions: { id: DurationOption; label: string }[] = [
    { id: 'under_24h', label: 'Less than 24 hours' },
    { id: '1_to_3_days', label: '1 to 3 days' },
    { id: '4_to_7_days', label: '4 to 7 days' },
    { id: 'over_7_days', label: 'More than 7 days' },
  ];

  const ageOptions: { id: AgeGroupOption; label: string }[] = [
    { id: 'child_under_12', label: 'Child (under 12)' },
    { id: 'teen_young_adult', label: 'Teen / Young Adult (12–25)' },
    { id: 'adult', label: 'Adult (26–59)' },
    { id: 'older_adult_60_plus', label: 'Older Adult (60+)' },
  ];

  const severityOptions: { id: SeverityOption; label: string; desc: string }[] = [
    { id: 'mild', label: 'Mild', desc: 'Noticeable, able to rest and manage normal routine' },
    { id: 'moderate', label: 'Moderate', desc: 'Uncomfortable, limiting usual daily activities' },
    { id: 'severe', label: 'Severe', desc: 'Intense discomfort or very hard to rest/function' },
  ];

  const progressionOptions: { id: ProgressionOption; label: string }[] = [
    { id: 'improving', label: 'Improving' },
    { id: 'stable', label: 'Staying about the same' },
    { id: 'worsening', label: 'Worsening' },
  ];

  const conditionOptions: { id: ExistingConditionOption; label: string }[] = [
    { id: 'none', label: 'None reported' },
    { id: 'pregnancy', label: 'Pregnancy' },
    { id: 'diabetes_heart_lung', label: 'Diabetes, Heart, or Lung condition' },
    { id: 'weakened_immunity', label: 'Weakened immune system' },
  ];

  const categoryTabs: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: 'All Symptoms' },
    { id: 'general', label: 'General' },
    { id: 'respiratory', label: 'Airway & Throat' },
    { id: 'digestive', label: 'Stomach & Gut' },
    { id: 'neurological', label: 'Head & Balance' },
    { id: 'warning', label: 'Urgent Signs' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      {/* Progress Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-sky-700 mb-1">
            {step === 'select' ? 'Step 1 of 2 · Symptom Selection' : 'Step 2 of 2 · Safety Context'}
          </p>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
            {step === 'select'
              ? 'What symptoms are you experiencing?'
              : 'A few quick questions for safer guidance'}
          </h1>
        </div>

        <div className="flex items-center gap-2 text-sm text-slate-600 tabular-nums">
          <span className="font-semibold text-sky-700">{selectedSymptoms.length}</span>
          <span>{t.selectedCountLabel}</span>
        </div>
      </div>

      {/* Immediate Emergency Banner (Never delays emergency care) */}
      {immediateAlert.triggered && (
        <div
          role="alert"
          className="bg-red-50 border border-red-300 rounded-2xl p-5 sm:p-6 text-red-950"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center shrink-0">
              <AlertOctagon className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-2 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display font-bold text-lg text-red-900">
                  {t.emergencyHeading}
                </h2>
                <button
                  type="button"
                  onClick={() => onComplete(selectedSymptoms, followUp)}
                  className="px-4 py-2 rounded-lg bg-red-700 hover:bg-red-800 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  View Emergency Guidance Now
                </button>
              </div>
              <ul className="list-disc pl-5 text-sm text-red-900 space-y-1">
                {immediateAlert.reasons.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              <p className="text-sm font-medium text-red-900">{immediateAlert.guidance}</p>
            </div>
          </div>
        </div>
      )}

      {step === 'select' ? (
        <div className="bg-white border border-sky-100 rounded-2xl p-5 sm:p-7 space-y-6">
          {/* Search & Category Tabs */}
          <div className="space-y-4">
            <div className="relative">
              <Search
                className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label="Search symptoms"
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-sky-200 bg-[#F8FBFF] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white text-sm sm:text-base"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5 p-1 bg-sky-50/70 rounded-xl border border-sky-100">
              {categoryTabs.map((tab) => {
                const active = categoryFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCategoryFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-sky-800 shadow-sm font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Symptoms Bar */}
          {selectedSymptoms.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-sky-100">
              <span className="text-xs font-semibold text-slate-500 mr-1">Selected:</span>
              {selectedSymptoms.map((id) => {
                const sym = SYMPTOMS_DATABASE.find((s) => s.id === id);
                if (!sym) return null;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => toggleSymptom(id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                  >
                    <span>{t.symptomNames[id] ?? sym.label}</span>
                    <X className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          )}

          {/* Symptom Grid */}
          {filteredSymptoms.length === 0 ? (
            <div className="text-center py-10 space-y-3">
              <p className="text-slate-600 text-sm">
                No matching symptoms found for &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCategoryFilter('all');
                }}
                className="px-4 py-2 rounded-lg border border-sky-200 text-sky-700 text-sm font-semibold hover:bg-sky-50 cursor-pointer"
              >
                Reset Search &amp; Filters
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredSymptoms.map((sym) => {
                const isSelected = selectedSymptoms.includes(sym.id);
                const Icon = getCategoryIcon(sym.category);
                return (
                  <button
                    key={sym.id}
                    type="button"
                    onClick={() => toggleSymptom(sym.id)}
                    aria-pressed={isSelected}
                    className={`text-left p-4 rounded-xl border transition-colors cursor-pointer flex items-start gap-3 min-h-[78px] ${
                      isSelected
                        ? sym.isImmediateRedFlag
                          ? 'bg-red-50/70 border-red-400 text-slate-900'
                          : 'bg-sky-50 border-sky-500 text-slate-900'
                        : 'bg-white border-sky-100 hover:border-sky-300 hover:bg-sky-50/30 text-slate-800'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                        isSelected
                          ? sym.isImmediateRedFlag
                            ? 'bg-red-600 text-white'
                            : 'bg-sky-600 text-white'
                          : 'bg-sky-50 text-sky-700'
                      }`}
                    >
                      {isSelected ? (
                        <Check className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Icon className="w-4 h-4" aria-hidden="true" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-semibold text-sm text-slate-900 leading-snug">
                        {t.symptomNames[sym.id] ?? sym.label}
                      </p>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                        {sym.shortDescription}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Continue Action */}
          <div className="pt-4 border-t border-sky-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              Select at least 1 symptom to continue. Only essential safety context is asked next.
            </p>
            <button
              type="button"
              disabled={selectedSymptoms.length === 0}
              onClick={() => setStep('questions')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 disabled:bg-slate-200 disabled:text-slate-400 text-white font-semibold text-sm transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0"
            >
              <span>{t.continueQuestionsBtn}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        /* Step 2: Relevant Follow-up Questions */
        <div className="bg-white border border-sky-100 rounded-2xl p-5 sm:p-7 space-y-8">
          {/* Question 1: Duration */}
          <div className="space-y-3">
            <label className="block font-display font-semibold text-base text-slate-900">
              1. {t.followUpQuestions.duration}
            </label>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {durationOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFollowUp((p) => ({ ...p, duration: opt.id }))}
                  className={`px-4 py-3 rounded-xl border text-sm font-medium text-left transition-colors cursor-pointer ${
                    followUp.duration === opt.id
                      ? 'bg-sky-50 border-sky-500 text-sky-900 font-semibold'
                      : 'bg-white border-sky-100 text-slate-700 hover:border-sky-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Question 2: Age Group */}
          <div className="space-y-3">
            <label className="block font-display font-semibold text-base text-slate-900">
              2. {t.followUpQuestions.ageGroup}
            </label>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {ageOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFollowUp((p) => ({ ...p, ageGroup: opt.id }))}
                  className={`px-4 py-3 rounded-xl border text-sm font-medium text-left transition-colors cursor-pointer ${
                    followUp.ageGroup === opt.id
                      ? 'bg-sky-50 border-sky-500 text-sky-900 font-semibold'
                      : 'bg-white border-sky-100 text-slate-700 hover:border-sky-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Question 3: Severity */}
          <div className="space-y-3">
            <label className="block font-display font-semibold text-base text-slate-900">
              3. {t.followUpQuestions.severity}
            </label>
            <div className="grid sm:grid-cols-3 gap-3">
              {severityOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFollowUp((p) => ({ ...p, severity: opt.id }))}
                  className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                    followUp.severity === opt.id
                      ? 'bg-sky-50 border-sky-500 text-sky-900'
                      : 'bg-white border-sky-100 text-slate-700 hover:border-sky-300'
                  }`}
                >
                  <p className="font-display font-semibold text-sm text-slate-900">{opt.label}</p>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">{opt.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Question 4: Progression */}
          <div className="space-y-3">
            <label className="block font-display font-semibold text-base text-slate-900">
              4. {t.followUpQuestions.progression}
            </label>
            <div className="grid sm:grid-cols-3 gap-2.5">
              {progressionOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFollowUp((p) => ({ ...p, progression: opt.id }))}
                  className={`px-4 py-3 rounded-xl border text-sm font-medium text-left transition-colors cursor-pointer ${
                    followUp.progression === opt.id
                      ? 'bg-sky-50 border-sky-500 text-sky-900 font-semibold'
                      : 'bg-white border-sky-100 text-slate-700 hover:border-sky-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Question 5: Related Symptoms & Existing Conditions */}
          <div className="grid lg:grid-cols-2 gap-6 pt-2">
            <div className="space-y-3">
              <label className="block font-display font-semibold text-base text-slate-900">
                5. {t.followUpQuestions.related}
              </label>
              <div className="flex flex-wrap gap-2">
                {additionalRelatedOptions.map((opt) => {
                  const checked = followUp.relatedSymptoms.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => toggleRelated(opt.id)}
                      className={`px-3 py-2 rounded-lg border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                        checked
                          ? opt.isImmediateRedFlag
                            ? 'bg-red-50 border-red-400 text-red-900 font-semibold'
                            : 'bg-sky-50 border-sky-500 text-sky-900 font-semibold'
                          : 'bg-white border-sky-100 text-slate-700 hover:border-sky-300'
                      }`}
                    >
                      {t.symptomNames[opt.id] ?? opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <label className="block font-display font-semibold text-base text-slate-900">
                6. {t.followUpQuestions.existingCondition}
              </label>
              <div className="grid sm:grid-cols-2 gap-2">
                {conditionOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFollowUp((p) => ({ ...p, existingCondition: opt.id }))}
                    className={`px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium text-left transition-colors cursor-pointer ${
                      followUp.existingCondition === opt.id
                        ? 'bg-sky-50 border-sky-500 text-sky-900 font-semibold'
                        : 'bg-white border-sky-100 text-slate-700 hover:border-sky-300'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation Footer */}
          <div className="pt-6 border-t border-sky-100 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setStep('select')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-sky-200 text-slate-700 hover:bg-sky-50 text-sm font-semibold transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>{t.backToSymptomsBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => onComplete(selectedSymptoms, followUp)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer shadow-sm whitespace-nowrap shrink-0"
            >
              <Stethoscope className="w-4 h-4" aria-hidden="true" />
              <span>{t.analyzeSymptomsBtn}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
