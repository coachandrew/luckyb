import { ArrowUpRight } from 'lucide-react';
import type { UILabels } from '../data/translations';
import { pickLocalized, type Language, type Product, type ProductCategory } from '../types';
import { ResilientImage } from './ResilientImage';

export type CatalogFilter = 'all' | 'new' | ProductCategory;

interface CatalogSectionProps {
  lang: Language;
  labels: UILabels;
  products: Product[];
  filter: CatalogFilter;
  onFilterChange: (f: CatalogFilter) => void;
  searchQuery: string;
  onResetSearch: () => void;
  onSelectProduct: (product: Product) => void;
}

export function CatalogSection({
  lang,
  labels,
  products,
  filter,
  onFilterChange,
  searchQuery,
  onResetSearch,
  onSelectProduct,
}: CatalogSectionProps) {
  const filterTabs: { id: CatalogFilter; label: string }[] = [
    { id: 'all', label: labels.catalog.filterAll },
    { id: 'new', label: labels.catalog.filterNew },
    { id: 'aerogo-helmets', label: labels.catalog.categories['aerogo-helmets'] },
    { id: 'toys', label: labels.catalog.categories.toys },
    { id: 'foam-products', label: labels.catalog.categories['foam-products'] },
    { id: 'furniture-parts', label: labels.catalog.categories['furniture-parts'] },
  ];

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProducts = products
    .filter((p) => {
      if (filter === 'new') return p.isNew;
      if (filter !== 'all') return p.category === filter;
      return true;
    })
    .filter((p) => {
      if (!normalizedQuery) return true;
      const haystack = [
        p.sku,
        p.name.en,
        p.name.zhHK,
        p.name.zhCN,
        p.summary.en,
        p.summary.zhHK,
        p.summary.zhCN,
        p.specs.certifications,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });

  return (
    <section id="catalog" className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-semibold text-amber-700 mb-2">
            {labels.catalog.kicker}
          </p>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight text-balance mb-3">
            {labels.catalog.heading}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {labels.catalog.subtitle}
          </p>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 rounded-lg w-fit mb-10">
          {filterTabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onFilterChange(tab.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
            <p className="text-sm text-slate-600 mb-4">{labels.catalog.emptyState}</p>
            <button
              type="button"
              onClick={() => {
                onFilterChange('all');
                onResetSearch();
              }}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors"
            >
              {labels.catalog.clearFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product) => {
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
                  className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col cursor-pointer hover:-translate-y-0.5 hover:shadow-md transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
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

                      <h3 className="text-base font-display font-semibold text-slate-900 mb-2 group-hover:text-amber-700 transition-colors">
                        {title}
                      </h3>

                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-4">
                        {summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                      <span className="text-xs font-mono text-slate-500 tabular-nums truncate">
                        {product.sku}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 group-hover:text-amber-700 whitespace-nowrap shrink-0">
                        <span>{labels.catalog.viewSpecs}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
