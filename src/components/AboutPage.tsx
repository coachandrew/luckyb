import { ArrowRight } from 'lucide-react';
import type { UILabels } from '../data/translations';
import { pickLocalized, type Language, type SiteSection } from '../types';
import type { PageRoute } from './HomePage';
import { ResilientImage } from './ResilientImage';

interface AboutPageProps {
  lang: Language;
  labels: UILabels;
  aboutSection: SiteSection;
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ lang, labels, aboutSection, onNavigate }: AboutPageProps) {
  const aboutTitle = pickLocalized(aboutSection.title, lang);
  const aboutSubtitle = pickLocalized(aboutSection.subtitle, lang);
  const aboutBody = pickLocalized(aboutSection.body, lang);
  const aboutHighlights = pickLocalized(aboutSection.highlights, lang);

  return (
    <section className="py-12 lg:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl pb-8 mb-10 border-b border-slate-200">
          <p className="text-xs font-semibold text-amber-700 mb-2">{labels.about.kicker}</p>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight text-balance mb-4">
            {aboutTitle}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {aboutSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
            {aboutBody}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src={
                  aboutSection.meta?.aboutImageUrl ||
                  '/src/assets/images/about_corporate_craftsmanship_1797528091388.jpg'
                }
                alt={aboutTitle}
                fallbackTitle="Lucky Bell Showroom"
                className="w-full h-full object-cover"
              />
            </div>

            {aboutHighlights && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
                <p className="text-xs font-semibold text-amber-700 mb-2">
                  {labels.about.pillarsTitle}
                </p>
                <p className="text-sm font-medium text-slate-800 leading-relaxed">
                  {aboutHighlights}
                </p>
              </div>
            )}

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xl font-display font-bold text-slate-900 tabular-nums">
                    {labels.metrics.experienceVal}
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">
                    {labels.metrics.experienceLabel}
                  </div>
                </div>
                <div>
                  <div className="text-xl font-display font-bold text-slate-900 tabular-nums">
                    {labels.metrics.sourcingVal}
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">
                    {labels.metrics.sourcingLabel}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors"
                >
                  <span>{labels.nav.services}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="px-4 py-2.5 text-xs font-semibold rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors"
                >
                  {labels.heroQuoteBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
