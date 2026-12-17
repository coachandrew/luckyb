import { Search } from 'lucide-react';
import type { UILabels } from '../data/translations';
import type { Language } from '../types';

interface UtilityBarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: () => void;
  labels: UILabels;
}

const LANGUAGES: { code: Language; label: string }[] = [
  { code: 'en', label: 'Eng' },
  { code: 'zh-HK', label: '繁體' },
  { code: 'zh-CN', label: '简体' },
];

export function UtilityBar({
  lang,
  onChangeLang,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  labels,
}: UtilityBarProps) {
  return (
    <div className="bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSearchSubmit();
          }}
          className="relative flex-1 max-w-md"
        >
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={labels.searchPlaceholder}
            aria-label={labels.searchPlaceholder}
            className="w-full pl-9 pr-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent"
          />
        </form>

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
  );
}
