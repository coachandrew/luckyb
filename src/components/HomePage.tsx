import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { UILabels } from '../data/translations';
import {
  pickLocalized,
  type Language,
  type NewsItem,
  type Product,
  type SiteSection,
} from '../types';
import { ResilientImage } from './ResilientImage';

export type PageRoute = 'home' | 'catalog' | 'about' | 'services' | 'facilities' | 'contact';

interface HomePageProps {
  lang: Language;
  labels: UILabels;
  heroSection: SiteSection;
  aboutSection: SiteSection;
  products: Product[];
  newsItems: NewsItem[];
  onNavigate: (page: PageRoute) => void;
  onSelectProduct: (product: Product) => void;
}

export function HomePage({
  lang,
  labels,
  heroSection,
  aboutSection,
  products,
  newsItems,
  onNavigate,
  onSelectProduct,
}: HomePageProps) {
  const heroTitle = pickLocalized(heroSection.title, lang);
  const heroSubtitle = pickLocalized(heroSection.subtitle, lang);
  const heroBody = pickLocalized(heroSection.body, lang);
  const heroHighlights = pickLocalized(heroSection.highlights, lang);
  const heroImageUrl =
    heroSection.meta?.heroImageUrl ||
    '/src/assets/images/hero_luckybell_manufacturing_1797518747398.jpg';

  const featuredProducts = products
    .filter((p) => p.isFeatured || p.isNew)
    .slice(0, 3);
  const displayProducts =
    featuredProducts.length > 0 ? featuredProducts : products.slice(0, 3);

  const viewAllCatalogText =
    lang === 'zh-HK'
      ? '瀏覽全部產品目錄'
      : lang === 'zh-CN'
        ? '浏览全部产品目录'
        : 'View Full Catalog';

  const readAboutText =
    lang === 'zh-HK'
      ? '了解更多公司簡介'
      : lang === 'zh-CN'
        ? '了解更多公司简介'
        : 'Read Full Company Profile';

  const viewFacilitiesText =
    lang === 'zh-HK'
      ? '查看廠房設施及全部消息'
      : lang === 'zh-CN'
        ? '查看厂房设施及全部动态'
        : 'Explore Facilities & All News';

  return (
    <div>
      {/* Hero Banner + 4-Column Capability Strip */}
      <section className="bg-white border-b border-slate-200">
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
                  onClick={() => onNavigate('catalog')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-amber-600 text-white hover:bg-amber-700 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>{labels.heroExploreBtn}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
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

      {/* Featured & New ODM/OBM Products Preview */}
      <section className="py-14 lg:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-amber-700 mb-1.5">
                {labels.catalog.kicker}
              </p>
              <h2 className="text-2xl font-display font-bold text-slate-900 tracking-tight">
                {labels.catalog.heading}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('catalog')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-800 whitespace-nowrap shrink-0"
            >
              <span>{viewAllCatalogText}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {displayProducts.map((product) => {
              const title = pickLocalized(product.name, lang);
              const summary = pickLocalized(product.summary, lang);
              const categoryName = labels.catalog.categories[product.category];
              return (
                <article
                  key={product.id}
                  onClick={() => onSelectProduct(product)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectProduct(product);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col cursor-pointer hover:-translate-y-0.5 hover:shadow-md transition-all duration-150"
                >
                  <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-100">
                    <ResilientImage
                      src={product.imageUrl}
                      alt={title}
                      fallbackTitle={title}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-slate-500 mb-1.5">
                        <span className="font-medium text-slate-700">{categoryName}</span>
                        {product.isNew && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-amber-700">
                              {labels.catalog.newTag}
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="text-base font-display font-semibold text-slate-900 mb-2 group-hover:text-amber-700">
                        {title}
                      </h3>
                      <p className="text-sm text-slate-600 line-clamp-2 mb-4">{summary}</p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs font-mono text-slate-500 tabular-nums">
                        {product.sku}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 group-hover:text-amber-700">
                        <span>{labels.catalog.viewSpecs}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Summary + Latest News Teaser */}
      <section className="py-14 lg:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold text-amber-700">{labels.about.kicker}</p>
            <h2 className="text-2xl font-display font-bold text-slate-900 tracking-tight text-balance">
              {pickLocalized(aboutSection.title, lang)}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {pickLocalized(aboutSection.subtitle, lang)}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-800 pt-1"
            >
              <span>{readAboutText}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-amber-700">
                  {labels.facilities.newsKicker}
                </p>
                <h2 className="text-xl font-display font-bold text-slate-900">
                  {labels.facilities.newsHeading}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('facilities')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 hover:text-amber-800 whitespace-nowrap"
              >
                <span>{viewFacilitiesText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {newsItems.slice(0, 3).map((item) => (
                <div key={item.id} className="py-3.5 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4">
                  <span className="text-xs font-mono font-medium text-amber-700 tabular-nums shrink-0">
                    {item.date}
                  </span>
                  <span className="text-sm font-medium text-slate-800">
                    {pickLocalized(item.title, lang)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
