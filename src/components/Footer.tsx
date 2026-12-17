import { useState } from 'react';
import { X } from 'lucide-react';
import type { UILabels } from '../data/translations';
import { pickLocalized, type Language, type SiteSection } from '../types';
import type { PageRoute } from './HomePage';

interface FooterProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  labels: UILabels;
  legalSection: SiteSection;
  onNavigate: (page: PageRoute) => void;
  onOpenAdmin: () => void;
}

export function Footer({
  lang,
  onChangeLang,
  labels,
  legalSection,
  onNavigate,
  onOpenAdmin,
}: FooterProps) {
  const [legalOpen, setLegalOpen] = useState(false);

  const pageLinks: { page: PageRoute; label: string }[] = [
    { page: 'catalog', label: labels.nav.catalog },
    { page: 'about', label: labels.nav.about },
    { page: 'services', label: labels.nav.services },
    { page: 'facilities', label: labels.nav.facilities },
    { page: 'contact', label: labels.nav.contact },
  ];

  return (
    <footer className="bg-slate-900 text-slate-300 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="text-sm font-display font-bold text-white hover:text-amber-400 transition-colors"
          >
            {labels.brandName}
          </a>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-5 text-xs">
            {pageLinks.map((item) => (
              <a
                key={item.page}
                href={`#/${item.page}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.page);
                }}
                className="text-slate-300 hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs text-slate-400">{labels.footer.copyright}</p>

          <div className="flex flex-wrap items-center gap-5 text-xs">
            <div className="inline-flex items-center gap-2 text-slate-400">
              <button
                type="button"
                onClick={() => onChangeLang('en')}
                className={`hover:text-white transition-colors ${lang === 'en' ? 'text-amber-400 font-semibold' : ''}`}
              >
                Eng
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onChangeLang('zh-HK')}
                className={`hover:text-white transition-colors ${lang === 'zh-HK' ? 'text-amber-400 font-semibold' : ''}`}
              >
                繁體
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onChangeLang('zh-CN')}
                className={`hover:text-white transition-colors ${lang === 'zh-CN' ? 'text-amber-400 font-semibold' : ''}`}
              >
                简体
              </button>
            </div>

            <button
              type="button"
              onClick={() => setLegalOpen(true)}
              className="hover:text-white transition-colors"
            >
              {labels.footer.disclaimer} · {labels.footer.terms} · {labels.footer.privacy}
            </button>

            <button
              type="button"
              onClick={onOpenAdmin}
              className="text-amber-400 hover:text-amber-300 font-medium transition-colors"
            >
              {labels.footer.adminAccess}
            </button>
          </div>
        </div>
      </div>

      {legalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4"
          onClick={() => setLegalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="bg-white text-slate-900 rounded-xl max-w-xl w-full p-6 sm:p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200 mb-4">
              <h3 className="text-lg font-display font-bold text-slate-900">
                {pickLocalized(legalSection.title, lang)}
              </h3>
              <button
                type="button"
                onClick={() => setLegalOpen(false)}
                aria-label={labels.close}
                className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
              {pickLocalized(legalSection.body, lang)}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}
