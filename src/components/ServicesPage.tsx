import { ArrowRight } from 'lucide-react';
import type { UILabels } from '../data/translations';
import { pickLocalized, type Language, type SiteSection } from '../types';
import type { PageRoute } from './HomePage';
import { ResilientImage } from './ResilientImage';

interface ServicesPageProps {
  lang: Language;
  labels: UILabels;
  servicesSection: SiteSection;
  onNavigate: (page: PageRoute) => void;
}

export function ServicesPage({
  lang,
  labels,
  servicesSection,
  onNavigate,
}: ServicesPageProps) {
  const servicesTitle = pickLocalized(servicesSection.title, lang);
  const servicesSubtitle = pickLocalized(servicesSection.subtitle, lang);
  const servicesBody = pickLocalized(servicesSection.body, lang);

  return (
    <section className="py-12 lg:py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-10 mb-10 border-b border-slate-200 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold text-amber-700 mb-2">
              {labels.services.kicker}
            </p>
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight text-balance mb-4">
              {servicesTitle}
            </h1>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-3">
              {servicesSubtitle}
            </p>
            <p className="text-sm text-slate-500 leading-relaxed">{servicesBody}</p>
          </div>
          <div className="lg:col-span-6">
            <div className="h-full min-h-[240px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src={
                  servicesSection.meta?.servicesImageUrl ||
                  '/src/assets/images/services_prototyping_tooling_1797528091352.jpg'
                }
                alt={servicesTitle}
                fallbackTitle="CNC Tooling & PU Foam Prototyping"
                className="w-full h-full object-cover aspect-[16/9] lg:aspect-auto"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {labels.services.steps.map((step) => (
            <div
              key={step.num}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-mono font-semibold text-amber-700 tabular-nums block mb-2">
                  {step.num}.
                </span>
                <h2 className="text-base font-display font-semibold text-slate-900 mb-2">
                  {step.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-display font-bold text-slate-900">
              {labels.contact.formHeading}
            </h2>
            <p className="text-sm text-slate-600 mt-1">{labels.about.pillarsTitle}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-amber-600 text-white hover:bg-amber-700 transition-colors shrink-0"
          >
            <span>{labels.heroQuoteBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
