import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Globe2,
  HeartHandshake,
  Lock,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { UiTranslation } from '../data/translations';
import { AppView } from '../types/mediguide';
import { SafeImage } from './SafeImage';

interface HomePageProps {
  t: UiTranslation;
  onStartCheck: () => void;
  onNavigate: (view: AppView) => void;
}

export function HomePage({ t, onStartCheck, onNavigate }: HomePageProps) {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center py-2">
            <p className="text-sm font-semibold text-sky-700 tracking-tight mb-3">
              {t.tagline}
            </p>
            <h1 className="font-display font-extrabold text-slate-900 text-[clamp(2.15rem,4vw,3.5rem)] leading-[1.1] tracking-tight [text-wrap:balance] mb-5">
              {t.heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mb-8">
              {t.heroIntro}
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-8">
              <button
                type="button"
                onClick={onStartCheck}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-semibold text-base transition-colors cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 whitespace-nowrap shrink-0"
              >
                <Stethoscope className="w-5 h-5" aria-hidden="true" />
                <span>{t.checkSymptomsBtn}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('library')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-sky-50 text-sky-800 border border-sky-200 font-semibold text-base transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>{t.exploreLibraryBtn}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-500">
              <span>Guided by WHO, NHS, CDC &amp; National Health Standards</span>
              <span aria-hidden="true">·</span>
              <span>No Account Required</span>
              <span aria-hidden="true">·</span>
              <span>Not a Substitute for Medical Care</span>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl overflow-hidden border border-sky-100 bg-white shadow-sm">
              <SafeImage
                src="/src/assets/images/hero_calm_consultation_1796533679336.jpg"
                alt="Calm sunlit consultation table with stethoscope, water cup, and light-blue notebook"
                fallbackTitle="Calm, Medically Reviewed Care Guidance"
                className="w-full h-72 sm:h-80 lg:h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* 4-Column Philosophy Strip */}
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-sky-100 rounded-xl p-5">
            <p className="text-xs font-semibold text-emerald-700 mb-1.5">
              01 · Common First
            </p>
            <p className="font-display font-semibold text-slate-900 mb-1">
              Everyday Explanations First
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Common viral, hydration, or digestive causes are explained before uncommon possibilities.
            </p>
          </div>

          <div className="bg-white border border-sky-100 rounded-xl p-5">
            <p className="text-xs font-semibold text-sky-700 mb-1.5">
              02 · Serious When Necessary
            </p>
            <p className="font-display font-semibold text-slate-900 mb-1">
              Immediate Red-Flag Alerts
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Warning signs like breathing trouble or chest pain surface emergency guidance right away.
            </p>
          </div>

          <div className="bg-white border border-sky-100 rounded-xl p-5">
            <p className="text-xs font-semibold text-emerald-700 mb-1.5">
              03 · Honest Guidance
            </p>
            <p className="font-display font-semibold text-slate-900 mb-1">
              Clear About Uncertainty
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              Never guesses rare diagnoses or claims 100% certainty—helps you prepare for a doctor visit.
            </p>
          </div>

          <div className="bg-white border border-sky-100 rounded-xl p-5">
            <p className="text-xs font-semibold text-sky-700 mb-1.5">
              04 · Private By Design
            </p>
            <p className="font-display font-semibold text-slate-900 mb-1">
              Minimum Data Collected
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              No personal identity fields required; saved symptom checks stay locally on your device.
            </p>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold text-sky-700 mb-2">{t.philosophyLabel}</p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight mb-3">
            {t.howItWorksTitle}
          </h2>
          <p className="text-slate-600">
            Designed to replace late-night search anxiety with structured clinical reasoning in three calm steps.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white border border-sky-100 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center mb-4">
                <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-lg text-slate-900 mb-2">
                {t.step1Title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.step1Desc}</p>
            </div>
          </div>

          <div className="bg-white border border-sky-100 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-lg text-slate-900 mb-2">
                {t.step2Title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.step2Desc}</p>
            </div>
          </div>

          <div className="bg-white border border-emerald-200 rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-lg text-slate-900 mb-2">
                {t.step3Title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.step3Desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Asymmetric Bento Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold text-emerald-700 mb-2">Safety &amp; Clinical Clarity</p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight">
            {t.featuresTitle}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white border border-sky-100 rounded-2xl p-7">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center shrink-0">
                <HeartHandshake className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-slate-900 mb-2">
                  {t.philosophyTitle}
                </h3>
                <p className="text-slate-600 leading-relaxed mb-4">
                  Every analysis weighs symptom combinations, duration, severity, progression, and age-specific risk together. Instead of showing alarming rare diseases first, MediGuide explains likely everyday causes and gives safe, practical care steps.
                </p>
                <div className="grid sm:grid-cols-3 gap-3 pt-4 border-t border-sky-100 text-sm">
                  <div className="text-slate-700">
                    <span className="font-semibold text-emerald-700 block">General Monitoring</span>
                    Mild, short-term symptoms with safe rest &amp; hydration tips.
                  </div>
                  <div className="text-slate-700">
                    <span className="font-semibold text-amber-700 block">Medical Consultation</span>
                    Prolonged, worsening, or higher-risk age/condition guidance.
                  </div>
                  <div className="text-slate-700">
                    <span className="font-semibold text-red-700 block">Immediate Emergency</span>
                    Urgent warning signs highlighted right away without delay.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-sky-100 rounded-2xl p-7 flex flex-col justify-between">
            <div>
              <div className="w-11 h-11 rounded-xl bg-red-50 text-red-700 flex items-center justify-center mb-4">
                <AlertTriangle className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display font-bold text-lg text-slate-900 mb-2">
                Zero-Delay Emergency Alerts
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                If you select breathing difficulties, chest tightness, confusion, or stiff neck with fever, emergency guidance appears immediately—never hidden behind a long form.
              </p>
            </div>
          </div>

          <div className="bg-white border border-sky-100 rounded-2xl p-7">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
              <Globe2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="font-display font-bold text-lg text-slate-900 mb-2">
              English, Hindi &amp; Telugu
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Switch languages anytime across the symptom checker, guidance labels, and plain-language AI explanations so families understand care steps clearly.
            </p>
          </div>

          <div className="md:col-span-2 bg-white border border-sky-100 rounded-2xl p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Lock className="w-5 h-5 text-sky-700" aria-hidden="true" />
                <h3 className="font-display font-bold text-lg text-slate-900">
                  Trusted Medical Sources &amp; Local Privacy
                </h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed max-w-xl">
                Guidance is reviewed against WHO, NHS, CDC, and public health resources with visible review dates. Your saved symptom history remains strictly inside your browser.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('library')}
              className="px-4 py-2.5 rounded-xl border border-sky-200 bg-sky-50 hover:bg-sky-100 text-sky-800 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Open Health Library
            </button>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="bg-white border border-sky-100 rounded-2xl overflow-hidden grid lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5">
            <SafeImage
              src="/src/assets/images/calm_home_care_1796533679325.jpg"
              alt="Sunlit table with clean water glass, chamomile flowers, and light-blue wellness journal"
              fallbackTitle="Calm Home Recovery & Safe Guidance"
              className="w-full h-64 lg:h-full object-cover"
            />
          </div>
          <div className="lg:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
            <p className="text-sm font-semibold text-sky-700 mb-2">About MediGuide</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight mb-4">
              {t.aboutTitle}
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              Too many people search for a simple fever, headache, or stomach ache and leave feeling terrified by worst-case articles. At the same time, ignoring real warning signs can delay important care.
            </p>
            <p className="text-slate-600 leading-relaxed mb-6">
              MediGuide bridges that gap with calm, structured triage: common causes first, clear self-care precautions, honest limits, and immediate emergency visibility whenever red flags appear.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartCheck}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{t.checkSymptomsBtn}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="text-sm font-semibold text-sky-700 hover:text-sky-800 underline underline-offset-4 cursor-pointer"
              >
                Read Safety &amp; Medical Sources
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
