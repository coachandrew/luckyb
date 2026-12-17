import { useCallback, useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { collection, getDocs, limit, query, where } from 'firebase/firestore';
import { AboutPage } from './components/AboutPage';
import { AdminConsole } from './components/AdminConsole';
import { CatalogSection, type CatalogFilter } from './components/CatalogSection';
import { ContactSection } from './components/ContactSection';
import { FacilitiesNewsSection } from './components/FacilitiesNewsSection';
import { Footer } from './components/Footer';
import { HomePage, type PageRoute } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { ProductModal } from './components/ProductModal';
import { ServicesPage } from './components/ServicesPage';
import { UtilityBar } from './components/UtilityBar';
import { DEFAULT_NEWS, DEFAULT_PRODUCTS, DEFAULT_SITE_SECTIONS } from './data/seedData';
import { UI_LABELS } from './data/translations';
import { auth, db, handleFirestoreError, OperationType, verifyUserIsAdmin } from './lib/firebase';
import type { Language, NewsItem, Product, SiteSection, SiteSectionKey } from './types';

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem('luckybell_lang');
    if (saved === 'en' || saved === 'zh-HK' || saved === 'zh-CN') {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

function parsePageFromHash(): PageRoute {
  const clean = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  if (
    clean === 'catalog' ||
    clean === 'about' ||
    clean === 'services' ||
    clean === 'facilities' ||
    clean === 'contact'
  ) {
    return clean;
  }
  return 'home';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [activePage, setActivePage] = useState<PageRoute>(parsePageFromHash);
  const [searchQuery, setSearchQuery] = useState('');
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilter>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [prefilledSku, setPrefilledSku] = useState('');

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  const [siteSections, setSiteSections] =
    useState<Record<SiteSectionKey, SiteSection>>(DEFAULT_SITE_SECTIONS);
  const [products, setProducts] = useState<Product[]>(DEFAULT_PRODUCTS);
  const [newsItems, setNewsItems] = useState<NewsItem[]>(DEFAULT_NEWS);

  const labels = UI_LABELS[lang];

  function handleChangeLang(nextLang: Language) {
    setLang(nextLang);
    document.documentElement.lang = nextLang;
    try {
      localStorage.setItem('luckybell_lang', nextLang);
    } catch {
      // Ignore storage errors
    }
  }

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(parsePageFromHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = useCallback((page: PageRoute) => {
    const nextHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setActivePage(page);
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const refreshAdminStatus = useCallback(async (currentUser: User | null) => {
    const adminOk = await verifyUserIsAdmin(currentUser);
    setIsAdmin(adminOk);
    return adminOk;
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      await refreshAdminStatus(nextUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, [refreshAdminStatus]);

  const loadStorefrontData = useCallback(async () => {
    try {
      const siteSnap = await getDocs(query(collection(db, 'siteContent'), limit(20)));
      if (!siteSnap.empty) {
        const merged = { ...DEFAULT_SITE_SECTIONS };
        siteSnap.forEach((docSnap) => {
          const data = docSnap.data() as SiteSection;
          if (data.sectionKey && data.sectionKey in merged) {
            merged[data.sectionKey] = data;
          }
        });
        setSiteSections(merged);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'siteContent');
    }

    try {
      const prodQuery = isAdmin
        ? query(collection(db, 'products'), limit(100))
        : query(collection(db, 'products'), where('status', '==', 'active'), limit(100));
      const prodSnap = await getDocs(prodQuery);
      if (!prodSnap.empty) {
        const loaded = prodSnap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<Product, 'id'>) }))
          .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0));
        setProducts(loaded);
      } else {
        setProducts(DEFAULT_PRODUCTS);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'products');
    }

    try {
      const newsQuery = isAdmin
        ? query(collection(db, 'news'), limit(50))
        : query(collection(db, 'news'), where('published', '==', true), limit(50));
      const newsSnap = await getDocs(newsQuery);
      if (!newsSnap.empty) {
        const loadedNews = newsSnap.docs
          .map((d) => ({ id: d.id, ...(d.data() as Omit<NewsItem, 'id'>) }))
          .sort((a, b) => b.date.localeCompare(a.date));
        setNewsItems(loadedNews);
      } else {
        setNewsItems(DEFAULT_NEWS);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'news');
    }
  }, [isAdmin]);

  useEffect(() => {
    if (!authReady) return;
    void loadStorefrontData();
  }, [authReady, loadStorefrontData]);

  function handleInquireForSku(sku: string) {
    setPrefilledSku(sku);
    navigateTo('contact');
  }

  const publicProducts = isAdmin
    ? products.filter((p) => p.status === 'active')
    : products;

  const publicNews = isAdmin
    ? newsItems.filter((n) => n.published)
    : newsItems;

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        labels={labels}
        activePage={activePage}
        onNavigate={navigateTo}
        isAdmin={isAdmin}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <UtilityBar
        lang={lang}
        onChangeLang={handleChangeLang}
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          if (val.trim()) {
            setCatalogFilter('all');
          }
        }}
        onSearchSubmit={() => {
          if (activePage !== 'catalog' && activePage !== 'facilities') {
            navigateTo('catalog');
          }
        }}
        labels={labels}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            lang={lang}
            labels={labels}
            heroSection={siteSections.hero}
            aboutSection={siteSections.about}
            products={publicProducts}
            newsItems={publicNews}
            onNavigate={navigateTo}
            onSelectProduct={setSelectedProduct}
          />
        )}

        {activePage === 'catalog' && (
          <CatalogSection
            lang={lang}
            labels={labels}
            products={publicProducts}
            filter={catalogFilter}
            onFilterChange={setCatalogFilter}
            searchQuery={searchQuery}
            onResetSearch={() => setSearchQuery('')}
            onSelectProduct={setSelectedProduct}
          />
        )}

        {activePage === 'about' && (
          <AboutPage
            lang={lang}
            labels={labels}
            aboutSection={siteSections.about}
            onNavigate={navigateTo}
          />
        )}

        {activePage === 'services' && (
          <ServicesPage
            lang={lang}
            labels={labels}
            servicesSection={siteSections.services}
            onNavigate={navigateTo}
          />
        )}

        {activePage === 'facilities' && (
          <FacilitiesNewsSection
            lang={lang}
            labels={labels}
            facilitiesSection={siteSections.facilities}
            newsItems={publicNews}
            searchQuery={searchQuery}
          />
        )}

        {activePage === 'contact' && (
          <ContactSection
            lang={lang}
            labels={labels}
            contactSection={siteSections.contact}
            prefilledSku={prefilledSku}
          />
        )}
      </main>

      <Footer
        lang={lang}
        onChangeLang={handleChangeLang}
        labels={labels}
        legalSection={siteSections.legal}
        onNavigate={navigateTo}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <ProductModal
        product={selectedProduct}
        lang={lang}
        labels={labels}
        onClose={() => setSelectedProduct(null)}
        onInquire={handleInquireForSku}
      />

      <AdminConsole
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        user={user}
        isAdmin={isAdmin}
        onRefreshAdmin={async () => {
          await refreshAdminStatus(auth.currentUser);
        }}
        siteSections={siteSections}
        products={products}
        newsItems={newsItems}
        onDataChanged={loadStorefrontData}
      />
    </div>
  );
}
