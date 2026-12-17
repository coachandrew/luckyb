import { ArrowRight, Search } from 'lucide-react';
import type { UILabels } from '../data/translations';
import { pickLocalized, type Language, type SiteSection } from '../types';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  heroSection: SiteSection;
  labels: UILabels;
  onExploreCatalog: () => void;
  onRequestQuote: () => void;
}

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'en', label: 'Eng' },
  { code: 'zh-HK', label: '繁體' },
  { code: 'zh-CN', label: '简体' },
];

export function HeroSection({
  lang,
  onChangeLang,
  searchQuery,
  onSearchChange,
  heroSection,
  labels,
  onExploreCatalog,
  onRequestQuote,
}: HeroSectionProps) {
  const heroTitle = pickLocalized(heroSection.title, lang);
  const heroSubtitle = pickLocalized(heroSection.subtitle, lang);
  const heroBody = pickLocalized(heroSection.body, lang);
  const heroHighlights = pickLocalized(heroSection.highlights, lang);
  const heroImageUrl =
    heroSection.meta?.heroImageUrl ||
    '/src/assets/images/hero_luckybell_manufacturing_1797518747398.jpg';

  return (
    <section id="top" className="bg-white border-b border-slate-200">
      {/* Sub-header Utility Strip: Search + Tri-Lingo Switcher */}
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={labels.searchPlaceholder}
              aria-label={labels.searchPlaceholder}
              className="w-full pl-9 pr-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent"
            />
          </div>

          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg self-end sm:self-auto shrink-0"
          >
            {LANGUAGES.map((item) => {
              const active = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onChangeLang(item.code)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[32px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Split Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            {heroHighlights && (
              <p className="text-xs font-medium text-amber-700 mb-3 tracking-wide">
                {heroHighlights}
              </p>
            )}
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-display font-bold tracking-tight text-slate-900 leading-[1.15] text-balance mb-5">
              {heroTitle}
            </h1>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed mb-3 max-w-xl">
              {heroSubtitle}
            </p>
            <p className="text-sm sm:text-base text-slate-500 leading-relaxed mb-8 max-w-xl">
              {heroBody}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreCatalog}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-amber-600 text-white hover:bg-amber-700 transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
              >
                <span>{labels.heroExploreBtn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onRequestQuote}
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
              >
                {labels.heroQuoteBtn}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src={heroImageUrl}
                alt={heroTitle}
                className="w-full h-full object-cover aspect-[16/9] lg:aspect-auto"
                fallbackTitle="Lucky Bell Manufacturing"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Capability Strip */}
        <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <div className="text-xl sm:text-2xl font-display font-bold text-slate-900 tabular-nums">
              {labels.metrics.experienceVal}
            </div>
            <div className="text-xs sm:text-sm text-slate-600 mt-1">
              {labels.metrics.experienceLabel}
            </div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-display font-bold text-slate-900 tabular-nums">
              {labels.metrics.facilityVal}
            </div>
            <div className="text-xs sm:text-sm text-slate-600 mt-1">
              {labels.metrics.facilityLabel}
            </div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-display font-bold text-slate-900 tabular-nums">
              {labels.metrics.labVal}
            </div>
            <div className="text-xs sm:text-sm text-slate-600 mt-1">
              {labels.metrics.labLabel}
            </div>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-display font-bold text-slate-900 tabular-nums">
              {labels.metrics.sourcingVal}
            </div>
            <div className="text-xs sm:text-sm text-slate-600 mt-1">
              {labels.metrics.sourcingLabel}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
