import type { UILabels } from '../data/translations';
import { pickLocalized, type Language, type NewsItem, type SiteSection } from '../types';
import { ResilientImage } from './ResilientImage';

interface FacilitiesNewsSectionProps {
  lang: Language;
  labels: UILabels;
  facilitiesSection: SiteSection;
  newsItems: NewsItem[];
  searchQuery: string;
}

export function FacilitiesNewsSection({
  lang,
  labels,
  facilitiesSection,
  newsItems,
  searchQuery,
}: FacilitiesNewsSectionProps) {
  const title = pickLocalized(facilitiesSection.title, lang);
  const subtitle = pickLocalized(facilitiesSection.subtitle, lang);
  const body = pickLocalized(facilitiesSection.body, lang);
  const labImageUrl =
    facilitiesSection.meta?.labImageUrl ||
    '/src/assets/images/facility_cnas_lab_1797518749776.jpg';

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleNews = newsItems.filter((item) => {
    if (!normalizedQuery) return true;
    const text = [
      item.date,
      item.title.en,
      item.title.zhHK,
      item.title.zhCN,
      item.summary.en,
      item.summary.zhHK,
      item.summary.zhCN,
    ]
      .join(' ')
      .toLowerCase();
    return text.includes(normalizedQuery);
  });

  return (
    <section id="facilities" className="py-16 lg:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch mb-14">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold text-amber-700 mb-2">
              {labels.facilities.kicker}
            </p>
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight text-balance mb-4">
              {title}
            </h1>
            <p className="text-base text-slate-700 leading-relaxed mb-3">{subtitle}</p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{body}</p>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src={labImageUrl}
                alt={title}
                fallbackTitle="Trusty CNAS Chemical & Physical Lab"
                className="w-full h-full object-cover aspect-[16/9] lg:aspect-auto"
              />
            </div>
          </div>
        </div>

        {/* 3 Global Facilities */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-14 border-b border-slate-200">
          {labels.facilities.locations.map((loc, idx) => {
            const facilityPhotos = [
              labImageUrl,
              facilitiesSection.meta?.zhaoqingImageUrl ||
                '/src/assets/images/facility_zhaoqing_plant_1797528090512.jpg',
              facilitiesSection.meta?.indiaImageUrl ||
                '/src/assets/images/facility_india_assembly_1797528090681.jpg',
            ];
            return (
              <div
                key={loc.name}
                className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/50 flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] w-full bg-slate-100 border-b border-slate-200 overflow-hidden">
                    <ResilientImage
                      src={facilityPhotos[idx] || labImageUrl}
                      alt={loc.name}
                      fallbackTitle={loc.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-medium text-amber-700 mb-1.5">{loc.location}</p>
                    <h3 className="text-base font-display font-semibold text-slate-900 mb-2">
                      {loc.name}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{loc.details}</p>
                  </div>
                </div>
                <p className="text-xs font-medium text-slate-500 px-6 py-3.5 border-t border-slate-200 bg-white">
                  {loc.accreditations}
                </p>
              </div>
            );
          })}
        </div>

        {/* Corporate Milestones & News */}
        <div className="pt-14">
          <div className="mb-8">
            <p className="text-xs font-semibold text-amber-700 mb-1.5">
              {labels.facilities.newsKicker}
            </p>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900">
              {labels.facilities.newsHeading}
            </h3>
          </div>

          <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
            {visibleNews.map((item) => (
              <div
                key={item.id}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
              >
                <div className="md:col-span-2 text-xs font-mono font-medium text-amber-700 tabular-nums">
                  {item.date}
                </div>
                <div className="md:col-span-4 text-sm sm:text-base font-display font-semibold text-slate-900">
                  {pickLocalized(item.title, lang)}
                </div>
                <div className="md:col-span-6 text-sm text-slate-600 leading-relaxed">
                  {pickLocalized(item.summary, lang)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
