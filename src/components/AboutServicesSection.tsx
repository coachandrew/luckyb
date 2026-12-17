import type { UILabels } from '../data/translations';
import { pickLocalized, type Language, type SiteSection } from '../types';

interface AboutServicesSectionProps {
  lang: Language;
  labels: UILabels;
  aboutSection: SiteSection;
  servicesSection: SiteSection;
}

export function AboutServicesSection({
  lang,
  labels,
  aboutSection,
  servicesSection,
}: AboutServicesSectionProps) {
  const aboutTitle = pickLocalized(aboutSection.title, lang);
  const aboutSubtitle = pickLocalized(aboutSection.subtitle, lang);
  const aboutBody = pickLocalized(aboutSection.body, lang);
  const aboutHighlights = pickLocalized(aboutSection.highlights, lang);

  const servicesTitle = pickLocalized(servicesSection.title, lang);
  const servicesSubtitle = pickLocalized(servicesSection.subtitle, lang);
  const servicesBody = pickLocalized(servicesSection.body, lang);

  return (
    <>
      {/* About Us */}
      <section id="about" className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-amber-700 mb-2">
                {labels.about.kicker}
              </p>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight text-balance mb-4">
                {aboutTitle}
              </h2>
              <p className="text-base text-slate-700 leading-relaxed mb-6">
                {aboutSubtitle}
              </p>
              {aboutHighlights && (
                <div className="pt-4 border-t border-slate-200">
                  <p className="text-xs font-medium text-slate-500 mb-1.5">
                    {labels.about.pillarsTitle}
                  </p>
                  <p className="text-sm font-medium text-slate-800">{aboutHighlights}</p>
                </div>
              )}
            </div>

            <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
              {aboutBody}
            </div>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section id="services" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-12 items-end">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold text-amber-700 mb-2">
                {labels.services.kicker}
              </p>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight text-balance">
                {servicesTitle}
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-3">
                {servicesSubtitle}
              </p>
              <p className="text-sm text-slate-500 leading-relaxed">
                {servicesBody}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {labels.services.steps.map((step) => (
              <div
                key={step.num}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-mono font-semibold text-amber-700 tabular-nums block mb-2">
                    {step.num}.
                  </span>
                  <h3 className="text-base font-display font-semibold text-slate-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
