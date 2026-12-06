import { useCallback, useEffect, useState } from 'react';
import {
  AlertOctagon,
  BookmarkCheck,
  BookmarkPlus,
  CalendarClock,
  Check,
  CheckCircle2,
  ClipboardCopy,
  ExternalLink,
  HeartPulse,
  Info,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Stethoscope,
  Utensils,
  XCircle,
} from 'lucide-react';
import { SYMPTOMS_DATABASE } from '../data/medicalKnowledge';
import { UiTranslation } from '../data/translations';
import {
  AiExplanationPayload,
  LanguageCode,
  SymptomAnalysisResult,
} from '../types/mediguide';

interface AnalysisReportProps {
  analysis: SymptomAnalysisResult;
  initialAiExplanation?: AiExplanationPayload | null;
  language: LanguageCode;
  t: UiTranslation;
  isSaved: boolean;
  onSaveToHistory: (analysis: SymptomAnalysisResult, aiData: AiExplanationPayload | null) => void;
  onNewCheck: () => void;
}

export function AnalysisReport({
  analysis,
  initialAiExplanation = null,
  language,
  t,
  isSaved,
  onSaveToHistory,
  onNewCheck,
}: AnalysisReportProps) {
  const [aiData, setAiData] = useState<AiExplanationPayload | null>(initialAiExplanation);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const fetchAiExplanation = useCallback(async () => {
    setAiLoading(true);
    setAiError(null);
    try {
      const symptomLabels = analysis.selectedSymptoms.map(
        (id) => SYMPTOMS_DATABASE.find((s) => s.id === id)?.label ?? id
      );
      const response = await fetch('/api/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symptoms: symptomLabels,
          triageLevel: analysis.triageLevel,
          duration: analysis.followUp.duration,
          ageGroup: analysis.followUp.ageGroup,
          severity: analysis.followUp.severity,
          progression: analysis.followUp.progression,
          commonCauses: analysis.commonCauses.map((c) => `${c.name}: ${c.plainSummary}`),
          otherRelevantCauses: analysis.otherRelevantCauses.map(
            (c) => `${c.name}: ${c.plainSummary}`
          ),
          language,
        }),
      });

      const payload = (await response.json()) as AiExplanationPayload & { error?: string };
      if (!response.ok) {
        setAiError(
          payload.error ||
            'AI plain-language explanation could not be loaded right now. Reviewed clinical guidance below remains complete.'
        );
        setAiData(null);
        return;
      }
      setAiData(payload);
    } catch {
      setAiError(
        'Could not reach the AI explanation endpoint. Your reviewed clinical guidance below remains complete.'
      );
      setAiData(null);
    } finally {
      setAiLoading(false);
    }
  }, [analysis, language]);

  useEffect(() => {
    if (!initialAiExplanation || initialAiExplanation.language !== language) {
      void fetchAiExplanation();
    } else {
      setAiData(initialAiExplanation);
    }
  }, [fetchAiExplanation, initialAiExplanation, language]);

  const handleCopySummary = async () => {
    const symptomNames = analysis.selectedSymptoms
      .map((id) => SYMPTOMS_DATABASE.find((s) => s.id === id)?.label ?? id)
      .join(', ');
    const summaryText = [
      `MediGuide Symptom Summary (${new Date(analysis.createdAt).toLocaleString()})`,
      `Triage Level: ${analysis.triageHeadline}`,
      `Symptoms: ${symptomNames}`,
      `Duration: ${analysis.followUp.duration.replace(/_/g, ' ')} | Severity: ${analysis.followUp.severity} | Progression: ${analysis.followUp.progression}`,
      `Common Possibilities: ${analysis.commonCauses.map((c) => c.name).join('; ')}`,
      `Note: Educational summary only — not a medical diagnosis.`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const triageStyles = {
    emergency: {
      container: 'bg-red-50 border-red-300 text-red-950',
      badge: 'bg-red-700 text-white',
      label: t.emergencyHeading,
      Icon: AlertOctagon,
    },
    consultation: {
      container: 'bg-amber-50 border-amber-300 text-amber-950',
      badge: 'bg-amber-700 text-white',
      label: t.consultationHeading,
      Icon: ShieldAlert,
    },
    monitoring: {
      container: 'bg-emerald-50 border-emerald-200 text-emerald-950',
      badge: 'bg-emerald-700 text-white',
      label: t.monitoringHeading,
      Icon: CheckCircle2,
    },
  }[analysis.triageLevel];

  const TriageIcon = triageStyles.Icon;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1 tabular-nums">
            <span>Guided Symptom Analysis</span>
            <span aria-hidden="true">·</span>
            <span>{new Date(analysis.createdAt).toLocaleString()}</span>
          </div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
            Your Calm Care Summary
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onSaveToHistory(analysis, aiData)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              isSaved
                ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                : 'bg-white border-sky-200 hover:bg-sky-50 text-sky-800'
            }`}
          >
            {isSaved ? (
              <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
            ) : (
              <BookmarkPlus className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{isSaved ? t.savedToHistoryLabel : t.saveToHistoryBtn}</span>
          </button>

          <button
            type="button"
            onClick={() => void handleCopySummary()}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-sky-200 bg-white hover:bg-sky-50 text-slate-700 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {copied ? (
              <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
            ) : (
              <ClipboardCopy className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{copied ? t.copiedLabel : t.copySummaryBtn}</span>
          </button>

          <button
            type="button"
            onClick={onNewCheck}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>{t.newCheckBtn}</span>
          </button>
        </div>
      </div>

      {/* 3-Level Triage Guidance Banner */}
      <section
        aria-label="Urgency and Warning Guidance"
        className={`border rounded-2xl p-6 sm:p-7 ${triageStyles.container}`}
      >
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${triageStyles.badge}`}
          >
            <TriageIcon className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-3 flex-1">
            <div>
              <p className="text-xs font-semibold opacity-80 mb-1">
                Triage Recommendation
              </p>
              <h2 className="font-display font-bold text-xl sm:text-2xl leading-snug">
                {triageStyles.label}
              </h2>
            </div>
            <p className="text-sm sm:text-base leading-relaxed opacity-95">
              {analysis.triageSummary}
            </p>
            <ul className="space-y-1.5 text-sm pt-1">
              {analysis.triageReasons.map((reason) => (
                <li key={reason} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-current shrink-0" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Selected Symptoms Context Strip */}
      <section className="bg-white border border-sky-100 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4 text-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-slate-700">Checked symptoms:</span>
          {analysis.selectedSymptoms.map((id) => (
            <span
              key={id}
              className="text-slate-800 font-medium"
            >
              {t.symptomNames[id] ?? id}
              <span className="text-slate-300 mx-1.5 last:hidden">·</span>
            </span>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 tabular-nums">
          <span>Duration: {analysis.followUp.duration.replace(/_/g, ' ')}</span>
          <span aria-hidden="true">·</span>
          <span>Severity: {analysis.followUp.severity}</span>
          <span aria-hidden="true">·</span>
          <span>Trend: {analysis.followUp.progression}</span>
        </div>
      </section>

      {/* Real Server-Side Gemini AI Plain-Language Guide */}
      <section className="bg-white border border-sky-200 rounded-2xl p-6 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display font-bold text-lg text-slate-900">
                {t.aiGuideHeading}
              </h2>
              <p className="text-xs text-slate-500">
                Explains our clinically reviewed results in calm, everyday language
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={aiLoading}
            onClick={() => void fetchAiExplanation()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-sky-200 bg-sky-50 hover:bg-sky-100 text-sky-800 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${aiLoading ? 'animate-spin' : ''}`} />
            <span>{t.aiGuideRefresh}</span>
          </button>
        </div>

        {aiLoading && (
          <div className="space-y-3 py-2" aria-live="polite">
            <p className="text-sm text-sky-800 font-medium">{t.aiGuideLoading}</p>
            <div className="h-4 bg-sky-50 rounded w-5/6 animate-pulse" />
            <div className="h-4 bg-sky-50 rounded w-full animate-pulse" />
            <div className="h-4 bg-sky-50 rounded w-3/4 animate-pulse" />
          </div>
        )}

        {!aiLoading && aiError && (
          <div className="bg-sky-50/70 border border-sky-200 rounded-xl p-4 text-sm text-slate-700 flex items-start gap-3">
            <Info className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-semibold text-slate-900 mb-1">AI Narration Unavailable</p>
              <p>{aiError}</p>
            </div>
          </div>
        )}

        {!aiLoading && aiData && (
          <div className="space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed">
            <div>
              <h3 className="font-display font-semibold text-slate-900 mb-1">Calm Overview</h3>
              <p>{aiData.calmOverview}</p>
            </div>

            <div className="grid md:grid-cols-2 gap-5 pt-2 border-t border-sky-100">
              <div>
                <h3 className="font-display font-semibold text-emerald-800 mb-1">
                  Common Causes Explained
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {aiData.commonCausesExplained}
                </p>
              </div>
              <div>
                <h3 className="font-display font-semibold text-slate-900 mb-1">
                  What Else to Keep in Mind
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {aiData.otherConsiderations}
                </p>
              </div>
            </div>

            {aiData.doctorQuestionsToAsk.length > 0 && (
              <div className="pt-3 border-t border-sky-100">
                <h3 className="font-display font-semibold text-slate-900 mb-2">
                  Helpful Questions to Ask a Doctor
                </h3>
                <ul className="grid sm:grid-cols-2 gap-2 text-sm text-slate-700">
                  {aiData.doctorQuestionsToAsk.map((q) => (
                    <li key={q} className="bg-[#F8FBFF] border border-sky-100 rounded-lg px-3.5 py-2.5">
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <p className="text-xs text-slate-500 pt-2 border-t border-sky-100">
              {aiData.uncertaintyAndLimits}
            </p>
          </div>
        )}
      </section>

      {/* 1. Possible Common Causes (Common First!) */}
      <section className="space-y-4">
        <div>
          <p className="text-xs font-semibold text-emerald-700 mb-1">Common First</p>
          <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900">
            {t.commonCausesHeading}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {analysis.commonCauses.map((cause) => (
            <article
              key={cause.id}
              className="bg-white border border-sky-100 rounded-2xl p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2.5">
                <div className="text-xs text-emerald-700 font-semibold">
                  Common Everyday Possibility
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900 leading-snug">
                  {cause.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{cause.plainSummary}</p>
              </div>

              <div className="pt-3 border-t border-sky-100 text-xs text-slate-500 flex items-start gap-2">
                <CalendarClock className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-slate-700">Typical course:</strong> {cause.typicalCourse}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. Other Relevant Possible Causes */}
      {analysis.otherRelevantCauses.length > 0 && (
        <section className="space-y-4">
          <div>
            <p className="text-xs font-semibold text-sky-700 mb-1">
              Serious or Secondary When Relevant
            </p>
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900">
              {t.otherCausesHeading}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {analysis.otherRelevantCauses.map((cause) => (
              <article
                key={cause.id}
                className="bg-white border border-sky-100 rounded-2xl p-6 space-y-3"
              >
                <div className="text-xs text-sky-700 font-semibold">
                  Worth Evaluating If Persistent or Worsening
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900 leading-snug">
                  {cause.name}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{cause.plainSummary}</p>
                <p className="text-xs text-slate-500 pt-2 border-t border-sky-100">
                  <strong className="text-slate-700">Typical course:</strong> {cause.typicalCourse}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 3. Why Symptoms Occur Together + 4. Evaluation Factors */}
      <div className="grid lg:grid-cols-2 gap-6">
        <section className="bg-white border border-sky-100 rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2.5">
            <HeartPulse className="w-5 h-5 text-sky-600" aria-hidden="true" />
            <h2 className="font-display font-bold text-lg text-slate-900">
              {t.whyTogetherHeading}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {analysis.whySymptomsOccurTogether}
          </p>
        </section>

        <section className="bg-white border border-sky-100 rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2.5">
            <Stethoscope className="w-5 h-5 text-amber-600" aria-hidden="true" />
            <h2 className="font-display font-bold text-lg text-slate-900">
              {t.evaluationHeading}
            </h2>
          </div>
          <ul className="space-y-2 text-sm text-slate-600">
            {analysis.evaluationFactors.map((factor) => (
              <li key={factor} className="flex items-start gap-2.5">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-600 shrink-0" />
                <span>{factor}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Precautions & Self-Care (Green Accents) + Doctor Consultation Guidance */}
      <div className="grid lg:grid-cols-2 gap-6">
        <section className="bg-emerald-50/50 border border-emerald-200 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-700" aria-hidden="true" />
            <h2 className="font-display font-bold text-lg text-emerald-950">
              {t.precautionsHeading}
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm text-emerald-950">
            {analysis.precautions.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-emerald-800 pt-2 border-t border-emerald-200/80">
            We avoid unverified home remedies and unsafe self-medication advice. Always consult a doctor or pharmacist before taking new medicines.
          </p>
        </section>

        <section className="bg-white border border-sky-100 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <Stethoscope className="w-5 h-5 text-sky-700" aria-hidden="true" />
            <h2 className="font-display font-bold text-lg text-slate-900">
              {t.doctorGuidanceHeading}
            </h2>
          </div>
          <ul className="space-y-3 text-sm text-slate-600 leading-relaxed">
            {analysis.ageAndConditionGuidance.map((guide) => (
              <li key={guide}>{guide}</li>
            ))}
            <li className="text-slate-700 font-medium pt-2 border-t border-sky-100">
              Seek prompt medical advice whenever symptoms worsen, last longer than expected, or prevent keeping fluids down.
            </li>
          </ul>
        </section>
      </div>

      {/* Food Instructions: What to Eat & What to Avoid */}
      <section className="bg-white border border-sky-100 rounded-2xl p-6 sm:p-7 space-y-5">
        <div className="flex items-center gap-2.5">
          <Utensils className="w-5 h-5 text-emerald-700" aria-hidden="true" />
          <h2 className="font-display font-bold text-lg sm:text-xl text-slate-900">
            {t.foodGuidanceHeading}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <div className="bg-emerald-50/50 border border-emerald-200 rounded-xl p-5 space-y-3">
            <h3 className="font-display font-semibold text-sm sm:text-base text-emerald-950 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
              <span>{t.foodsEatHeading}</span>
            </h3>
            <ul className="space-y-2 text-sm text-emerald-950">
              {analysis.foodGuidance.eat.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-amber-50/50 border border-amber-200 rounded-xl p-5 space-y-3">
            <h3 className="font-display font-semibold text-sm sm:text-base text-amber-950 flex items-center gap-2">
              <XCircle className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
              <span>{t.foodsAvoidHeading}</span>
            </h3>
            <ul className="space-y-2 text-sm text-amber-950">
              {analysis.foodGuidance.avoid.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-700 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 bg-[#F8FBFF] border border-sky-100 rounded-xl px-4 py-3">
          <strong className="text-slate-800">Nutrition Safety Note:</strong>{' '}
          {analysis.foodGuidance.safetyNote}
        </p>
      </section>

      {/* 5. Confidence & Limitations + Verified Medical Sources */}
      <section className="bg-white border border-sky-100 rounded-2xl p-6 sm:p-7 space-y-6">
        <div className="space-y-2.5">
          <h2 className="font-display font-bold text-lg text-slate-900">
            {t.limitationsHeading}
          </h2>
          <ul className="space-y-1.5 text-sm text-slate-600">
            {analysis.confidenceAndLimitations.map((lim) => (
              <li key={lim} className="flex items-start gap-2">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-sky-600 shrink-0" />
                <span>{lim}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-5 border-t border-sky-100 space-y-3">
          <h3 className="font-display font-semibold text-base text-slate-900">
            {t.sourcesHeading}
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {analysis.sources.map((src) => (
              <a
                key={src.id}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-xl border border-sky-100 bg-[#F8FBFF] hover:border-sky-300 transition-colors flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-sky-800">
                      {src.organization}
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-sky-600 shrink-0" aria-hidden="true" />
                  </div>
                  <p className="text-xs text-slate-700 mt-1 font-medium">{src.title}</p>
                </div>
                <p className="text-[11px] text-slate-500 tabular-nums">
                  Last reviewed: {src.lastReviewed}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
