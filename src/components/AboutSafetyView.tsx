import { ExternalLink, Lock, ShieldCheck, Stethoscope } from 'lucide-react';
import { MEDICAL_SOURCES } from '../data/medicalKnowledge';

interface AboutSafetyViewProps {
  onStartCheck: () => void;
}

export function AboutSafetyView({ onStartCheck }: AboutSafetyViewProps) {
  const sourcesList = Object.values(MEDICAL_SOURCES);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold text-sky-700 mb-1">
          Clinical Safety, Sources &amp; Privacy
        </p>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight mb-2">
          Common First, Serious When Necessary
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          MediGuide is designed to reduce unnecessary health-search anxiety while protecting patient safety through transparent triage rules and verified medical references.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <section className="bg-white border border-sky-100 rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-emerald-700" aria-hidden="true" />
            <h2 className="font-display font-bold text-lg text-slate-900">
              Medical Safety Commitments
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
            <li>MediGuide provides educational guidance only and never replaces a qualified physician.</li>
            <li>We never guarantee 100% accuracy and never diagnose cancer or serious diseases from symptoms alone.</li>
            <li>We never hide red-flag symptoms or offer false reassurance when urgent care is needed.</li>
            <li>AI explanations are strictly constrained to explain clinically reviewed knowledge—not invent medical facts.</li>
          </ul>
        </section>

        <section className="bg-white border border-sky-100 rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2.5">
            <Lock className="w-5 h-5 text-sky-700" aria-hidden="true" />
            <h2 className="font-display font-bold text-lg text-slate-900">
              Privacy &amp; Data Protection
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
            <li>Minimum necessary data: only symptoms, duration, age bracket, severity, and progression are collected.</li>
            <li>No names, phone numbers, email addresses, or government IDs are asked or stored.</li>
            <li>Saved symptom history stays strictly in your local browser storage, under your full control.</li>
          </ul>
        </section>
      </div>

      <section className="bg-white border border-sky-100 rounded-2xl p-6 sm:p-7 space-y-4">
        <h2 className="font-display font-bold text-xl text-slate-900">
          Verified Medical Institutions &amp; Review Dates
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {sourcesList.map((src) => (
            <a
              key={src.id}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-xl border border-sky-100 bg-[#F8FBFF] hover:border-sky-300 transition-colors flex flex-col justify-between gap-2"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-sky-800">{src.organization}</span>
                  <ExternalLink className="w-4 h-4 text-sky-600 shrink-0" aria-hidden="true" />
                </div>
                <p className="text-xs sm:text-sm text-slate-700 mt-1">{src.title}</p>
              </div>
              <p className="text-xs text-slate-500 tabular-nums">
                Last reviewed: {src.lastReviewed}
              </p>
            </a>
          ))}
        </div>
      </section>

      <div className="bg-sky-50 border border-sky-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-lg text-slate-900">
            Ready to review your symptoms calmly?
          </h2>
          <p className="text-sm text-slate-600">
            Takes less than a minute and prioritizes common, reasonable explanations first.
          </p>
        </div>
        <button
          type="button"
          onClick={onStartCheck}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Stethoscope className="w-4 h-4" aria-hidden="true" />
          <span>Check Your Symptoms</span>
        </button>
      </div>
    </div>
  );
}
