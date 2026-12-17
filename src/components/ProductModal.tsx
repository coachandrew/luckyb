import { X } from 'lucide-react';
import type { UILabels } from '../data/translations';
import { pickLocalized, type Language, type Product } from '../types';
import { ResilientImage } from './ResilientImage';

interface ProductModalProps {
  product: Product | null;
  lang: Language;
  labels: UILabels;
  onClose: () => void;
  onInquire: (sku: string) => void;
}

export function ProductModal({
  product,
  lang,
  labels,
  onClose,
  onInquire,
}: ProductModalProps) {
  if (!product) return null;

  const title = pickLocalized(product.name, lang);
  const summary = pickLocalized(product.summary, lang);
  const description = pickLocalized(product.description, lang);
  const categoryName = labels.catalog.categories[product.category];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        className="bg-white border border-slate-200 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-6 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-medium text-slate-700">{categoryName}</span>
            {product.isNew && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-amber-700">{labels.catalog.newTag}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{product.sku}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={labels.close}
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5">
            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src={product.imageUrl}
                alt={title}
                fallbackTitle={title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-7 space-y-5">
            <div>
              <h3
                id="product-modal-title"
                className="text-2xl font-display font-bold text-slate-900 mb-2"
              >
                {title}
              </h3>
              <p className="text-sm font-medium text-slate-700 mb-3">{summary}</p>
              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                {description}
              </p>
            </div>

            <div className="border border-slate-200 rounded-lg divide-y divide-slate-200 text-sm">
              <div className="grid grid-cols-3 px-4 py-2.5 gap-3">
                <span className="text-slate-500 font-medium">{labels.catalog.specsLabels.sku}</span>
                <span className="col-span-2 font-mono text-slate-900 tabular-nums">{product.sku}</span>
              </div>
              <div className="grid grid-cols-3 px-4 py-2.5 gap-3">
                <span className="text-slate-500 font-medium">{labels.catalog.specsLabels.material}</span>
                <span className="col-span-2 text-slate-900">{product.specs.material || '—'}</span>
              </div>
              <div className="grid grid-cols-3 px-4 py-2.5 gap-3">
                <span className="text-slate-500 font-medium">{labels.catalog.specsLabels.dimensions}</span>
                <span className="col-span-2 text-slate-900 tabular-nums">{product.specs.dimensions || '—'}</span>
              </div>
              <div className="grid grid-cols-3 px-4 py-2.5 gap-3">
                <span className="text-slate-500 font-medium">{labels.catalog.specsLabels.certifications}</span>
                <span className="col-span-2 text-slate-900">{product.specs.certifications || '—'}</span>
              </div>
              <div className="grid grid-cols-3 px-4 py-2.5 gap-3">
                <span className="text-slate-500 font-medium">{labels.catalog.specsLabels.moq}</span>
                <span className="col-span-2 text-slate-900 tabular-nums">{product.specs.moq || '—'}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onInquire(product.sku);
                }}
                className="w-full sm:w-auto px-6 py-3 text-sm font-semibold rounded-lg bg-amber-600 text-white hover:bg-amber-700 transition-colors min-h-[44px]"
              >
                {labels.catalog.inquireProduct}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
