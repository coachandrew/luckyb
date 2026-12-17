import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { UILabels } from '../data/translations';
import type { PageRoute } from './HomePage';

interface NavbarProps {
  labels: UILabels;
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  isAdmin: boolean;
  onOpenAdmin: () => void;
}

export function Navbar({
  labels,
  activePage,
  onNavigate,
  isAdmin,
  onOpenAdmin,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: { page: PageRoute; label: string }[] = [
    { page: 'catalog', label: labels.nav.catalog },
    { page: 'about', label: labels.nav.about },
    { page: 'services', label: labels.nav.services },
    { page: 'facilities', label: labels.nav.facilities },
    { page: 'contact', label: labels.nav.contact },
  ];

  function handleNavClick(page: PageRoute) {
    setMobileOpen(false);
    onNavigate(page);
  }

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark -> Home */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="text-lg font-display font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded"
        >
          {labels.brandName}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = activePage === item.page;
            return (
              <a
                key={item.page}
                href={`#/${item.page}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.page);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 rounded-sm ${
                  isActive
                    ? 'border-amber-600 text-slate-900 font-semibold'
                    : 'border-transparent text-slate-600 hover:border-amber-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenAdmin}
            className="hidden md:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:ring-offset-2"
          >
            {isAdmin ? labels.adminConsoleBtn : labels.adminBtn}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className={`block px-3 py-2.5 text-sm font-medium rounded-lg ${
              activePage === 'home' ? 'bg-amber-50 text-amber-800 font-semibold' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            {labels.brandName}
          </a>
          {navItems.map((item) => {
            const isActive = activePage === item.page;
            return (
              <a
                key={item.page}
                href={`#/${item.page}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.page);
                }}
                className={`block px-3 py-2.5 text-sm font-medium rounded-lg ${
                  isActive ? 'bg-amber-50 text-amber-800 font-semibold' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenAdmin();
            }}
            className="w-full mt-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors text-center"
          >
            {isAdmin ? labels.adminConsoleBtn : labels.adminBtn}
          </button>
        </div>
      )}
    </header>
  );
}
