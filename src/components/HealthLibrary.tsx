import { useMemo, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, ExternalLink, HelpCircle, Search } from 'lucide-react';
import {
  CONDITIONS_KNOWLEDGE_BASE,
  HEALTH_FAQS,
  MEDICAL_GLOSSARY,
  MEDICAL_SOURCES,
} from '../data/medicalKnowledge';

type LibraryTab = 'guides' | 'glossary' | 'faqs';

export function HealthLibrary() {
  const [activeTab, setActiveTab] = useState<LibraryTab>('guides');
  const [query, setQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(HEALTH_FAQS[0]?.id ?? null);

  const q = query.trim().toLowerCase();

  const filteredGuides = useMemo(
    () =>
      CONDITIONS_KNOWLEDGE_BASE.filter(
        (c) =>
          !q ||
          c.name.toLowerCase().includes(q) ||
          c.plainSummary.toLowerCase().includes(q) ||
          c.symptoms.some((s) => s.replace(/_/g, ' ').includes(q))
      ),
    [q]
  );

  const filteredGlossary = useMemo(
    () =>
      MEDICAL_GLOSSARY.filter(
        (g) =>
          !q ||
          g.term.toLowerCase().includes(q) ||
          g.plainDefinition.toLowerCase().includes(q) ||
          g.whyItMatters.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredFaqs = useMemo(
    () =>
      HEALTH_FAQS.filter(
        (f) =>
          !q ||
          f.question.toLowerCase().includes(q) ||
          f.answer.toLowerCase().includes(q) ||
          f.category.toLowerCase().includes(q)
      ),
    [q]
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold text-sky-700 mb-1">
          Reviewed Health Education
        </p>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 tracking-tight mb-2">
          Searchable Health Library, Terms &amp; FAQs
        </h1>
        <p className="text-slate-600 text-sm sm:text-base">
          Plain-language guides and everyday explanations of medical terms—without alarming worst-case speculation.
        </p>
      </div>

      {/* Controls: Search + Segmented Tabs */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-1 p-1 bg-sky-50 border border-sky-100 rounded-xl w-fit">
          <button
            type="button"
            onClick={() => setActiveTab('guides')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'guides'
                ? 'bg-white text-sky-800 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Condition Guides ({filteredGuides.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('glossary')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'glossary'
                ? 'bg-white text-sky-800 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Simple Medical Terms ({filteredGlossary.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('faqs')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'faqs'
                ? 'bg-white text-sky-800 shadow-sm font-semibold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Health FAQs ({filteredFaqs.length})
          </button>
        </div>

        <div className="relative w-full md:w-80">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides, terms, or questions..."
            aria-label="Search health library"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sky-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>
      </div>

      {/* Tab 1: Condition Guides */}
      {activeTab === 'guides' && (
        <div className="grid md:grid-cols-2 gap-5">
          {filteredGuides.length === 0 ? (
            <div className="md:col-span-2 bg-white border border-sky-100 rounded-2xl p-10 text-center text-slate-500 text-sm">
              No health guides matched &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filteredGuides.map((guide) => {
              const primarySource = MEDICAL_SOURCES[guide.sourceIds[0]];
              return (
                <article
                  key={guide.id}
                  className="bg-white border border-sky-100 rounded-2xl p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span
                        className={
                          guide.tier === 'common'
                            ? 'text-emerald-700 font-semibold'
                            : 'text-sky-700 font-semibold'
                        }
                      >
                        {guide.tier === 'common' ? 'Common Cause' : 'Relevant Evaluation Topic'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{primarySource?.organization}</span>
                    </div>
                    <h2 className="font-display font-bold text-lg text-slate-900 leading-snug">
                      {guide.name}
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">{guide.plainSummary}</p>
                    <div className="pt-2 space-y-3">
                      <div>
                        <p className="text-xs font-semibold text-slate-700 mb-1.5">
                          Safe Precautions:
                        </p>
                        <ul className="space-y-1 text-xs text-slate-600">
                          {guide.precautions.slice(0, 2).map((p) => (
                            <li key={p} className="flex items-start gap-2">
                              <span className="mt-1.5 w-1 h-1 rounded-full bg-sky-600 shrink-0" />
                              <span>{p}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-2.5 pt-2 border-t border-sky-50">
                        <div className="bg-emerald-50/50 border border-emerald-100 rounded-xl p-3">
                          <p className="text-[11px] font-semibold text-emerald-800 mb-1">
                            Foods to Eat
                          </p>
                          <ul className="space-y-1 text-xs text-emerald-950">
                            {guide.foodGuidance.eat.slice(0, 2).map((food) => (
                              <li key={food} className="leading-snug">
                                · {food}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="bg-amber-50/50 border border-amber-100 rounded-xl p-3">
                          <p className="text-[11px] font-semibold text-amber-800 mb-1">
                            Foods to Avoid
                          </p>
                          <ul className="space-y-1 text-xs text-amber-950">
                            {guide.foodGuidance.avoid.slice(0, 2).map((food) => (
                              <li key={food} className="leading-snug">
                                · {food}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  {primarySource && (
                    <div className="pt-3 border-t border-sky-100 flex items-center justify-between text-xs text-slate-500 tabular-nums">
                      <span>Reviewed: {primarySource.lastReviewed}</span>
                      <a
                        href={primarySource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sky-700 hover:underline font-medium"
                      >
                        <span>Reference</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      )}

      {/* Tab 2: Simple Medical Terms Glossary */}
      {activeTab === 'glossary' && (
        <div className="grid md:grid-cols-2 gap-5">
          {filteredGlossary.length === 0 ? (
            <div className="md:col-span-2 bg-white border border-sky-100 rounded-2xl p-10 text-center text-slate-500 text-sm">
              No medical terms matched &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filteredGlossary.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-sky-100 rounded-2xl p-6 space-y-3"
              >
                <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                  <BookOpen className="w-3.5 h-3.5 text-sky-600" aria-hidden="true" />
                  <span>{item.sourceOrg}</span>
                  <span aria-hidden="true">·</span>
                  <span>Reviewed {item.lastReviewed}</span>
                </div>
                <h2 className="font-display font-bold text-lg text-slate-900">{item.term}</h2>
                <p className="text-sm text-slate-700 leading-relaxed">{item.plainDefinition}</p>
                <p className="text-xs text-emerald-800 bg-emerald-50/70 border border-emerald-100 rounded-xl p-3 leading-relaxed">
                  <strong>Why this reduces worry:</strong> {item.whyItMatters}
                </p>
              </article>
            ))
          )}
        </div>
      )}

      {/* Tab 3: Frequently Asked Health Questions */}
      {activeTab === 'faqs' && (
        <div className="space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className="bg-white border border-sky-100 rounded-2xl p-10 text-center text-slate-500 text-sm">
              No FAQs matched &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-white border border-sky-100 rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-sky-50/40 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <HelpCircle
                        className="w-5 h-5 text-sky-600 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs text-slate-500 mb-1 tabular-nums">
                          {faq.category} · {faq.sourceOrg} · Reviewed {faq.lastReviewed}
                        </p>
                        <h2 className="font-display font-semibold text-base text-slate-900">
                          {faq.question}
                        </h2>
                      </div>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-sky-50">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
