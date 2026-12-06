import { useEffect, useState } from 'react';
import { Globe2, ShieldAlert } from 'lucide-react';
import { AboutSafetyView } from './components/AboutSafetyView';
import { AnalysisReport } from './components/AnalysisReport';
import { HealthLibrary } from './components/HealthLibrary';
import { HistoryView } from './components/HistoryView';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { SymptomChecker } from './components/SymptomChecker';
import { TRANSLATIONS } from './data/translations';
import { runSymptomAnalysis } from './engine/triageEngine';
import {
  AiExplanationPayload,
  AppView,
  FollowUpAnswers,
  HistoryEntry,
  LanguageCode,
  SymptomAnalysisResult,
} from './types/mediguide';

const HISTORY_STORAGE_KEY = 'mediguide_symptom_history_v1';

export default function App() {
  const [activeView, setActiveView] = useState<AppView>('home');
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [currentAnalysis, setCurrentAnalysis] = useState<SymptomAnalysisResult | null>(null);
  const [currentAiData, setCurrentAiData] = useState<AiExplanationPayload | null>(null);
  const [checkerSessionKey, setCheckerSessionKey] = useState(0);
  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    try {
      const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as HistoryEntry[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [history]);

  const t = TRANSLATIONS[language];

  const handleNavigate = (view: AppView) => {
    if (view === 'checker' && activeView !== 'checker') {
      setCurrentAnalysis(null);
      setCurrentAiData(null);
    }
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartNewCheck = () => {
    setCurrentAnalysis(null);
    setCurrentAiData(null);
    setCheckerSessionKey((k) => k + 1);
    setActiveView('checker');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteCheck = (selectedSymptoms: string[], followUp: FollowUpAnswers) => {
    const result = runSymptomAnalysis(selectedSymptoms, followUp);
    setCurrentAnalysis(result);
    setCurrentAiData(null);
    setActiveView('checker');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveToHistory = (
    analysis: SymptomAnalysisResult,
    aiExplanation: AiExplanationPayload | null
  ) => {
    setHistory((prev) => {
      const exists = prev.some((item) => item.id === analysis.id);
      if (exists) {
        return prev.map((item) =>
          item.id === analysis.id ? { ...item, aiExplanation } : item
        );
      }
      return [
        {
          id: analysis.id,
          createdAt: analysis.createdAt,
          analysis,
          aiExplanation,
        },
        ...prev,
      ].slice(0, 20);
    });
  };

  const handleOpenHistoryEntry = (entry: HistoryEntry) => {
    setCurrentAnalysis(entry.analysis);
    setCurrentAiData(entry.aiExplanation ?? null);
    setActiveView('checker');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteHistoryEntry = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  const isCurrentSaved = currentAnalysis
    ? history.some((item) => item.id === currentAnalysis.id)
    : false;

  const languageOptions: { code: LanguageCode; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'te', label: 'తెలుగు' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FBFF] text-slate-900">
      <Navbar
        activeView={activeView}
        onNavigate={handleNavigate}
        t={t}
        historyCount={history.length}
      />

      {/* Workspace Utility Strip (below top bar): Multilingual selector + Safety reminder */}
      <div className="bg-sky-50/70 border-b border-sky-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-600">
            <ShieldAlert className="w-3.5 h-3.5 text-sky-700 shrink-0" aria-hidden="true" />
            <span>{t.disclaimerBanner}</span>
          </div>

          <div
            className="flex items-center gap-1.5 shrink-0"
            role="group"
            aria-label="Language selection"
          >
            <Globe2 className="w-3.5 h-3.5 text-sky-700 mr-0.5" aria-hidden="true" />
            <div className="flex items-center gap-1 p-0.5 bg-white border border-sky-200 rounded-lg">
              {languageOptions.map((opt) => {
                const active = language === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => setLanguage(opt.code)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-sky-600 text-white font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1">
        {activeView === 'home' && (
          <HomePage t={t} onStartCheck={handleStartNewCheck} onNavigate={handleNavigate} />
        )}

        {activeView === 'checker' && !currentAnalysis && (
          <SymptomChecker
            key={checkerSessionKey}
            t={t}
            onComplete={handleCompleteCheck}
          />
        )}

        {activeView === 'checker' && currentAnalysis && (
          <AnalysisReport
            analysis={currentAnalysis}
            initialAiExplanation={currentAiData}
            language={language}
            t={t}
            isSaved={isCurrentSaved}
            onSaveToHistory={handleSaveToHistory}
            onNewCheck={handleStartNewCheck}
          />
        )}

        {activeView === 'library' && <HealthLibrary />}

        {activeView === 'history' && (
          <HistoryView
            entries={history}
            t={t}
            onOpenEntry={handleOpenHistoryEntry}
            onDeleteEntry={handleDeleteHistoryEntry}
            onClearAll={handleClearHistory}
            onStartNewCheck={handleStartNewCheck}
          />
        )}

        {activeView === 'about' && <AboutSafetyView onStartCheck={handleStartNewCheck} />}
      </main>

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-sky-100 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm text-slate-500">
          <div className="space-y-1">
            <p className="font-display font-semibold text-slate-800">
              MediGuide · {t.tagline}
            </p>
            <p className="text-xs text-slate-500">
              Educational guidance grounded in WHO, NHS, CDC, and public health standards. Not a substitute for professional medical diagnosis or emergency care.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600 shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate('home')}
              className="hover:text-sky-700 cursor-pointer"
            >
              {t.navHome}
            </button>
            <button
              type="button"
              onClick={handleStartNewCheck}
              className="hover:text-sky-700 cursor-pointer"
            >
              {t.navCheck}
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('library')}
              className="hover:text-sky-700 cursor-pointer"
            >
              {t.navLibrary}
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('about')}
              className="hover:text-sky-700 cursor-pointer"
            >
              {t.navAbout}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
