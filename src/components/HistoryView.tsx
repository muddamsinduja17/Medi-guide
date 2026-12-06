import { ArrowRight, Clock, ShieldCheck, Trash2 } from 'lucide-react';
import { SYMPTOMS_DATABASE } from '../data/medicalKnowledge';
import { UiTranslation } from '../data/translations';
import { HistoryEntry } from '../types/mediguide';

interface HistoryViewProps {
  entries: HistoryEntry[];
  t: UiTranslation;
  onOpenEntry: (entry: HistoryEntry) => void;
  onDeleteEntry: (id: string) => void;
  onClearAll: () => void;
  onStartNewCheck: () => void;
}

export function HistoryView({
  entries,
  t,
  onOpenEntry,
  onDeleteEntry,
  onClearAll,
  onStartNewCheck,
}: HistoryViewProps) {
  const getTriageLabel = (level: HistoryEntry['analysis']['triageLevel']) => {
    if (level === 'emergency') return 'Emergency Attention';
    if (level === 'consultation') return 'Doctor Consultation';
    return 'General Monitoring';
  };

  const getTriageTextColor = (level: HistoryEntry['analysis']['triageLevel']) => {
    if (level === 'emergency') return 'text-red-700';
    if (level === 'consultation') return 'text-amber-700';
    return 'text-emerald-700';
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-sky-700 mb-1">
            Private Local Storage
          </p>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
            Symptom History &amp; Previous Results
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Saved checks stay only in your browser and are never shared with external accounts.
          </p>
        </div>

        {entries.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-red-200 text-red-700 hover:bg-red-50 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
            <span>Clear All History</span>
          </button>
        )}
      </div>

      {entries.length === 0 ? (
        <div className="bg-white border border-sky-100 rounded-2xl p-10 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mx-auto">
            <Clock className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="max-w-md mx-auto space-y-1.5">
            <h2 className="font-display font-bold text-lg text-slate-900">
              No saved symptom checks yet
            </h2>
            <p className="text-sm text-slate-600">
              After completing a symptom check, click &ldquo;Save to Local History&rdquo; to track how your symptoms change over time or share notes with your doctor.
            </p>
          </div>
          <button
            type="button"
            onClick={onStartNewCheck}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <span>{t.checkSymptomsBtn}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {entries.map((entry) => {
            const symptomsText = entry.analysis.selectedSymptoms
              .map((id) => t.symptomNames[id] ?? SYMPTOMS_DATABASE.find((s) => s.id === id)?.label ?? id)
              .join(' · ');

            return (
              <article
                key={entry.id}
                className="bg-white border border-sky-100 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                    <span>{new Date(entry.createdAt).toLocaleString()}</span>
                    <span aria-hidden="true">·</span>
                    <span className={`font-semibold ${getTriageTextColor(entry.analysis.triageLevel)}`}>
                      {getTriageLabel(entry.analysis.triageLevel)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Severity: {entry.analysis.followUp.severity}</span>
                  </div>
                  <h2 className="font-display font-bold text-base sm:text-lg text-slate-900 truncate">
                    {symptomsText}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Primary common guidance: {entry.analysis.commonCauses[0]?.name}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onOpenEntry(entry)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Open Report</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteEntry(entry.id)}
                    aria-label="Delete saved entry"
                    className="p-2 rounded-xl border border-sky-100 text-slate-500 hover:text-red-700 hover:border-red-200 hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}

          <div className="flex items-center gap-2 text-xs text-slate-500 pt-2">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
            <span>
              Your symptom history is stored exclusively on this device and never exposed to unauthorized parties.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
