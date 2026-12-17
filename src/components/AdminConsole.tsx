import { useEffect, useState, type FormEvent } from 'react';
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import {
  AlertCircle,
  Check,
  Database,
  Edit3,
  KeyRound,
  LogOut,
  Mail,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import {
  CURATED_IMAGES,
  DEFAULT_NEWS,
  DEFAULT_PRODUCTS,
  DEFAULT_SITE_SECTIONS,
} from '../data/seedData';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import type {
  AdminRecord,
  Inquiry,
  LocalizedText,
  NewsItem,
  Product,
  ProductCategory,
  SiteSection,
  SiteSectionKey,
} from '../types';
import { ImageFieldPicker } from './ImageFieldPicker';
import { ResilientImage } from './ResilientImage';

interface AdminConsoleProps {
  isOpen: boolean;
  onClose: () => void;
  user: User | null;
  isAdmin: boolean;
  onRefreshAdmin: () => Promise<void>;
  siteSections: Record<SiteSectionKey, SiteSection>;
  products: Product[];
  newsItems: NewsItem[];
  onDataChanged: () => Promise<void>;
}

type AdminTab = 'catalog' | 'content' | 'news' | 'inquiries' | 'admins';
type AuthMode = 'signin' | 'register' | 'reset';

const EMPTY_LOCALIZED: LocalizedText = { en: '', zhHK: '', zhCN: '' };

function sanitizeId(raw: string, fallbackPrefix: string): string {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  return cleaned || `${fallbackPrefix}-${Date.now()}`;
}

export function AdminConsole({
  isOpen,
  onClose,
  user,
  isAdmin,
  onRefreshAdmin,
  siteSections,
  products,
  newsItems,
  onDataChanged,
}: AdminConsoleProps) {
  const [authMode, setAuthMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authNotice, setAuthNotice] = useState('');
  const [showSetupGuide, setShowSetupGuide] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('catalog');
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [saving, setSaving] = useState(false);

  // Product editor state
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editLangTab, setEditLangTab] = useState<'en' | 'zhHK' | 'zhCN'>('en');

  // CMS section editor state
  const [selectedSectionKey, setSelectedSectionKey] = useState<SiteSectionKey>('about');
  const [sectionDraft, setSectionDraft] = useState<SiteSection>(siteSections.about);

  // News editor state
  const [editingNews, setEditingNews] = useState<NewsItem | null>(null);

  // Inquiries & Admin Access state
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [adminEmails, setAdminEmails] = useState<AdminRecord[]>([]);
  const [adminUids, setAdminUids] = useState<AdminRecord[]>([]);
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminUid, setNewAdminUid] = useState('');
  const [newAdminUidEmail, setNewAdminUidEmail] = useState('');

  useEffect(() => {
    setSectionDraft(siteSections[selectedSectionKey]);
  }, [selectedSectionKey, siteSections]);

  useEffect(() => {
    if (!isOpen || !isAdmin) return;
    if (activeTab === 'inquiries') {
      void loadInquiries();
    } else if (activeTab === 'admins') {
      void loadAdmins();
    }
  }, [isOpen, isAdmin, activeTab]);

  if (!isOpen) return null;

  async function loadInquiries() {
    try {
      const q = query(
        collection(db, 'inquiries'),
        orderBy('createdAt', 'desc'),
        limit(50)
      );
      const snap = await getDocs(q);
      const list: Inquiry[] = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<Inquiry, 'id'>),
      }));
      setInquiries(list);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'inquiries');
    }
  }

  async function loadAdmins() {
    try {
      const [emailSnap, uidSnap] = await Promise.all([
        getDocs(query(collection(db, 'adminEmails'), limit(50))),
        getDocs(query(collection(db, 'admins'), limit(50))),
      ]);
      setAdminEmails(
        emailSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AdminRecord, 'id'>) }))
      );
      setAdminUids(
        uidSnap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AdminRecord, 'id'>) }))
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'adminEmails');
    }
  }

  async function handleEmailAuth(e: FormEvent) {
    e.preventDefault();
    setAuthError('');
    setAuthNotice('');
    setAuthBusy(true);

    try {
      if (authMode === 'signin') {
        const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
        if (!cred.user.emailVerified) {
          setAuthNotice(
            'Signed in, but your email address is not verified yet. Please verify your email to unlock admin privileges.'
          );
        }
        await onRefreshAdmin();
      } else if (authMode === 'register') {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await sendEmailVerification(cred.user);
        setAuthNotice(
          'Account created and verification email sent. Check your inbox, verify your email, and ask the site owner to add your email in Admin Access.'
        );
        await onRefreshAdmin();
      } else {
        await sendPasswordResetEmail(auth, email.trim());
        setAuthNotice('Password reset email sent. Check your inbox.');
      }
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleGoogleLogin() {
    setAuthError('');
    setAuthNotice('');
    setAuthBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
      await onRefreshAdmin();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Google sign-in failed.');
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleResendVerification() {
    if (!user) return;
    setAuthError('');
    setAuthNotice('');
    try {
      await sendEmailVerification(user);
      setAuthNotice('Verification email sent to ' + (user.email || 'your inbox') + '.');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Could not send verification email.');
    }
  }

  async function handleRefreshVerification() {
    if (!user) return;
    await user.reload();
    await onRefreshAdmin();
  }

  async function handleSeedDatabase() {
    if (!user) return;
    setSaving(true);
    setErrorMessage('');
    setStatusMessage('');
    try {
      const batch = writeBatch(db);
      for (const section of Object.values(DEFAULT_SITE_SECTIONS)) {
        const cleanMeta: Record<string, string> = {};
        if (section.meta) {
          for (const [k, v] of Object.entries(section.meta)) {
            if (typeof v === 'string' && v.length > 0) cleanMeta[k] = v;
          }
        }
        const docPayload: Record<string, unknown> = {
          sectionKey: section.sectionKey,
          title: section.title,
          subtitle: section.subtitle,
          body: section.body,
          updatedAt: serverTimestamp(),
          updatedBy: user.uid,
        };
        if (section.highlights) docPayload.highlights = section.highlights;
        if (Object.keys(cleanMeta).length > 0) docPayload.meta = cleanMeta;

        batch.set(doc(db, 'siteContent', section.sectionKey), docPayload);
      }

      for (const p of DEFAULT_PRODUCTS) {
        batch.set(doc(db, 'products', p.id), {
          sku: p.sku,
          category: p.category,
          isNew: p.isNew,
          isFeatured: p.isFeatured,
          status: p.status,
          sortOrder: p.sortOrder,
          imageUrl: p.imageUrl,
          name: p.name,
          summary: p.summary,
          description: p.description,
          specs: p.specs,
          updatedAt: serverTimestamp(),
          updatedBy: user.uid,
        });
      }

      for (const n of DEFAULT_NEWS) {
        batch.set(doc(db, 'news', n.id), {
          date: n.date,
          published: n.published,
          title: n.title,
          summary: n.summary,
          updatedAt: serverTimestamp(),
          updatedBy: user.uid,
        });
      }

      await batch.commit();
      await onDataChanged();
      setStatusMessage('Default tri-lingual site content, 6 products, and news synced to Firestore.');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, 'siteContent/seed');
      } catch (wrapped) {
        setErrorMessage(wrapped instanceof Error ? wrapped.message : 'Seed failed.');
      }
    } finally {
      setSaving(false);
    }
  }

  function startNewProduct() {
    setEditLangTab('en');
    setEditingProduct({
      id: '',
      sku: '',
      category: 'aerogo-helmets',
      isNew: true,
      isFeatured: true,
      status: 'active',
      sortOrder: products.length + 1,
      imageUrl: CURATED_IMAGES[1].url,
      name: { ...EMPTY_LOCALIZED },
      summary: { ...EMPTY_LOCALIZED },
      description: { ...EMPTY_LOCALIZED },
      specs: {
        material: '',
        dimensions: '',
        certifications: '',
        moq: '500 pcs',
      },
    });
  }

  async function handleSaveProduct(e: FormEvent) {
    e.preventDefault();
    if (!user || !editingProduct) return;
    setSaving(true);
    setErrorMessage('');
    setStatusMessage('');

    const docId = editingProduct.id || sanitizeId(editingProduct.sku || editingProduct.name.en, 'prod');
    const payload = {
      sku: editingProduct.sku.trim().slice(0, 64),
      category: editingProduct.category,
      isNew: Boolean(editingProduct.isNew),
      isFeatured: Boolean(editingProduct.isFeatured),
      status: editingProduct.status,
      sortOrder: Number(editingProduct.sortOrder) || 0,
      imageUrl: editingProduct.imageUrl.trim().slice(0, 512),
      name: {
        en: editingProduct.name.en.trim().slice(0, 160),
        zhHK: (editingProduct.name.zhHK || editingProduct.name.en).trim().slice(0, 160),
        zhCN: (editingProduct.name.zhCN || editingProduct.name.en).trim().slice(0, 160),
      },
      summary: {
        en: editingProduct.summary.en.trim().slice(0, 400),
        zhHK: (editingProduct.summary.zhHK || editingProduct.summary.en).trim().slice(0, 400),
        zhCN: (editingProduct.summary.zhCN || editingProduct.summary.en).trim().slice(0, 400),
      },
      description: {
        en: editingProduct.description.en.trim().slice(0, 2500),
        zhHK: (editingProduct.description.zhHK || editingProduct.description.en).trim().slice(0, 2500),
        zhCN: (editingProduct.description.zhCN || editingProduct.description.en).trim().slice(0, 2500),
      },
      specs: {
        material: editingProduct.specs.material.trim().slice(0, 160),
        dimensions: editingProduct.specs.dimensions.trim().slice(0, 160),
        certifications: editingProduct.specs.certifications.trim().slice(0, 200),
        moq: editingProduct.specs.moq.trim().slice(0, 120),
      },
      updatedAt: serverTimestamp(),
      updatedBy: user.uid,
    };

    try {
      await setDoc(doc(db, 'products', docId), payload);
      await onDataChanged();
      setEditingProduct(null);
      setStatusMessage(`Product "${payload.sku}" saved.`);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, `products/${docId}`);
      } catch (wrapped) {
        setErrorMessage(wrapped instanceof Error ? wrapped.message : 'Failed to save product.');
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteProduct(productId: string) {
    setSaving(true);
    setErrorMessage('');
    try {
      await deleteDoc(doc(db, 'products', productId));
      await onDataChanged();
      setStatusMessage('Product deleted.');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, `products/${productId}`);
      } catch (wrapped) {
        setErrorMessage(wrapped instanceof Error ? wrapped.message : 'Failed to delete product.');
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveSiteSection(e: FormEvent) {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setErrorMessage('');
    setStatusMessage('');

    const allowedMetaKeys = [
      'phone',
      'fax',
      'email',
      'addressEn',
      'addressZhHK',
      'addressZhCN',
      'heroImageUrl',
      'aboutImageUrl',
      'servicesImageUrl',
      'labImageUrl',
      'zhaoqingImageUrl',
      'indiaImageUrl',
      'establishedYear',
    ];
    const cleanMeta: Record<string, string> = {};
    if (sectionDraft.meta) {
      for (const k of allowedMetaKeys) {
        const val = (sectionDraft.meta as Record<string, unknown>)[k];
        if (typeof val === 'string' && val.trim()) {
          cleanMeta[k] = val.trim();
        }
      }
    }

    const payload: Record<string, unknown> = {
      sectionKey: selectedSectionKey,
      title: {
        en: sectionDraft.title.en.trim().slice(0, 240),
        zhHK: sectionDraft.title.zhHK.trim().slice(0, 240),
        zhCN: sectionDraft.title.zhCN.trim().slice(0, 240),
      },
      subtitle: {
        en: sectionDraft.subtitle.en.trim().slice(0, 500),
        zhHK: sectionDraft.subtitle.zhHK.trim().slice(0, 500),
        zhCN: sectionDraft.subtitle.zhCN.trim().slice(0, 500),
      },
      body: {
        en: sectionDraft.body.en.trim().slice(0, 4000),
        zhHK: sectionDraft.body.zhHK.trim().slice(0, 4000),
        zhCN: sectionDraft.body.zhCN.trim().slice(0, 4000),
      },
      updatedAt: serverTimestamp(),
      updatedBy: user.uid,
    };

    if (sectionDraft.highlights) {
      payload.highlights = {
        en: sectionDraft.highlights.en.trim().slice(0, 2000),
        zhHK: sectionDraft.highlights.zhHK.trim().slice(0, 2000),
        zhCN: sectionDraft.highlights.zhCN.trim().slice(0, 2000),
      };
    }

    if (Object.keys(cleanMeta).length > 0) {
      payload.meta = cleanMeta;
    }

    try {
      await setDoc(doc(db, 'siteContent', selectedSectionKey), payload);
      await onDataChanged();
      setStatusMessage(`Section "${selectedSectionKey}" updated across all 3 languages.`);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, `siteContent/${selectedSectionKey}`);
      } catch (wrapped) {
        setErrorMessage(wrapped instanceof Error ? wrapped.message : 'Failed to save section.');
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveNews(e: FormEvent) {
    e.preventDefault();
    if (!user || !editingNews) return;
    setSaving(true);
    setErrorMessage('');
    const docId = editingNews.id || sanitizeId(`news-${editingNews.date}-${editingNews.title.en}`, 'news');
    try {
      await setDoc(doc(db, 'news', docId), {
        date: editingNews.date,
        published: Boolean(editingNews.published),
        title: {
          en: editingNews.title.en.trim().slice(0, 200),
          zhHK: (editingNews.title.zhHK || editingNews.title.en).trim().slice(0, 200),
          zhCN: (editingNews.title.zhCN || editingNews.title.en).trim().slice(0, 200),
        },
        summary: {
          en: editingNews.summary.en.trim().slice(0, 1500),
          zhHK: (editingNews.summary.zhHK || editingNews.summary.en).trim().slice(0, 1500),
          zhCN: (editingNews.summary.zhCN || editingNews.summary.en).trim().slice(0, 1500),
        },
        updatedAt: serverTimestamp(),
        updatedBy: user.uid,
      });
      await onDataChanged();
      setEditingNews(null);
      setStatusMessage('News item saved.');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, `news/${docId}`);
      } catch (wrapped) {
        setErrorMessage(wrapped instanceof Error ? wrapped.message : 'Failed to save news.');
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteNews(newsId: string) {
    setSaving(true);
    try {
      await deleteDoc(doc(db, 'news', newsId));
      await onDataChanged();
      setStatusMessage('News item deleted.');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, `news/${newsId}`);
      } catch (wrapped) {
        setErrorMessage(wrapped instanceof Error ? wrapped.message : 'Failed to delete news.');
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleToggleInquiryStatus(inq: Inquiry) {
    const nextStatus = inq.status === 'new' ? 'reviewed' : 'new';
    try {
      await updateDoc(doc(db, 'inquiries', inq.id), { status: nextStatus });
      await loadInquiries();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `inquiries/${inq.id}`);
    }
  }

  async function handleDeleteInquiry(inquiryId: string) {
    try {
      await deleteDoc(doc(db, 'inquiries', inquiryId));
      await loadInquiries();
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `inquiries/${inquiryId}`);
    }
  }

  async function handleAddAdminEmail(e: FormEvent) {
    e.preventDefault();
    if (!user) return;
    const cleanEmail = newAdminEmail.trim().toLowerCase();
    if (!cleanEmail) return;
    setSaving(true);
    setErrorMessage('');
    try {
      await setDoc(doc(db, 'adminEmails', cleanEmail), {
        email: cleanEmail,
        role: 'admin',
        addedAt: serverTimestamp(),
        addedBy: user.uid,
      });
      setNewAdminEmail('');
      await loadAdmins();
      setStatusMessage(`Admin email ${cleanEmail} authorized.`);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, `adminEmails/${cleanEmail}`);
      } catch (wrapped) {
        setErrorMessage(wrapped instanceof Error ? wrapped.message : 'Failed to add admin email.');
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleAddAdminUid(e: FormEvent) {
    e.preventDefault();
    if (!user) return;
    const cleanUid = newAdminUid.trim();
    const cleanEmail = newAdminUidEmail.trim().toLowerCase();
    if (!cleanUid || !cleanEmail) return;
    setSaving(true);
    setErrorMessage('');
    try {
      await setDoc(doc(db, 'admins', cleanUid), {
        email: cleanEmail,
        role: 'admin',
        addedAt: serverTimestamp(),
        addedBy: user.uid,
      });
      setNewAdminUid('');
      setNewAdminUidEmail('');
      await loadAdmins();
      setStatusMessage(`Admin UID ${cleanUid} authorized.`);
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, `admins/${cleanUid}`);
      } catch (wrapped) {
        setErrorMessage(wrapped instanceof Error ? wrapped.message : 'Failed to add admin UID.');
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleRemoveAdmin(col: 'adminEmails' | 'admins', id: string) {
    try {
      await deleteDoc(doc(db, col, id));
      await loadAdmins();
      setStatusMessage('Admin record removed.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `${col}/${id}`);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-2 sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Lucky Bell Admin Console"
        className="bg-white border border-slate-200 rounded-xl w-full max-w-6xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 bg-slate-50">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-amber-600" />
            <div>
              <h2 className="text-base font-display font-bold text-slate-900">
                Lucky Bell Admin &amp; CMS Console
              </h2>
              {user && (
                <p className="text-xs text-slate-500">
                  {user.email} {isAdmin ? '· Verified Admin' : user.emailVerified ? '· Standard User' : '· Unverified Email'}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {user && (
              <button
                type="button"
                onClick={() => signOut(auth)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-200/70 rounded-lg transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Admin Console"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-200/70 hover:text-slate-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Auth Gate OR Full CMS */}
        {!user || !isAdmin ? (
          <div className="p-6 sm:p-10 overflow-y-auto flex-1">
            <div className="max-w-lg mx-auto space-y-6">
              {user && !user.emailVerified && (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-3">
                  <div className="flex items-start gap-2.5 text-amber-900">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" />
                    <div className="text-sm">
                      <p className="font-semibold mb-1">Email Verification Required</p>
                      <p className="text-amber-800 text-xs leading-relaxed">
                        Signed in as <span className="font-mono">{user.email}</span>, but your email is not verified yet. Security rules require verified email tokens before granting admin access.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleResendVerification}
                      className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-amber-600 text-white hover:bg-amber-700"
                    >
                      Resend Verification Email
                    </button>
                    <button
                      type="button"
                      onClick={handleRefreshVerification}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-amber-300 bg-white text-amber-900 hover:bg-amber-50"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>I&apos;ve Verified — Refresh</span>
                    </button>
                  </div>
                </div>
              )}

              {user && user.emailVerified && !isAdmin && (
                <div className="p-4 rounded-xl bg-slate-100 border border-slate-200 space-y-2">
                  <p className="text-sm font-semibold text-slate-900">
                    Account Pending Admin Authorization
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Your account (<span className="font-mono">{user.email}</span>, UID:{' '}
                    <span className="font-mono select-all">{user.uid}</span>) is verified, but has not been added to the Admin Access list yet.
                    The primary site owner (<span className="font-mono">{BOOTSTRAPPED_ADMIN_EMAIL}</span>) can authorize your email or UID in the Admin Access tab.
                  </p>
                </div>
              )}

              {!user && (
                <>
                  <div className="space-y-1">
                    <h3 className="text-xl font-display font-bold text-slate-900">
                      {authMode === 'signin'
                        ? 'Admin Sign In'
                        : authMode === 'register'
                          ? 'Create Admin Account'
                          : 'Reset Admin Password'}
                    </h3>
                    <p className="text-sm text-slate-600">
                      Sign in with your admin Email &amp; Password or Google account to add new catalog products and edit tri-lingual site content.
                    </p>
                  </div>

                  {/* Mode Switcher */}
                  <div className="inline-flex p-1 bg-slate-100 rounded-lg">
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('signin');
                        setAuthError('');
                      }}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md ${
                        authMode === 'signin' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                      }`}
                    >
                      Email Sign In
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('register');
                        setAuthError('');
                      }}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md ${
                        authMode === 'register' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                      }`}
                    >
                      Register Email
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthMode('reset');
                        setAuthError('');
                      }}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md ${
                        authMode === 'reset' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                      }`}
                    >
                      Reset Password
                    </button>
                  </div>

                  <form onSubmit={handleEmailAuth} className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">
                        Admin Email
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="admin@luckybell.com"
                          className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
                        />
                      </div>
                    </div>

                    {authMode !== 'reset' && (
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1.5">
                          Password
                        </label>
                        <div className="relative">
                          <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="password"
                            required
                            minLength={6}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full pl-10 pr-3.5 py-2.5 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-600"
                          />
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={authBusy}
                      className="w-full py-2.5 text-sm font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-50 transition-colors min-h-[44px]"
                    >
                      {authBusy
                        ? 'Processing...'
                        : authMode === 'signin'
                          ? 'Sign In with Email & Password'
                          : authMode === 'register'
                            ? 'Create Account & Send Verification'
                            : 'Send Password Reset Email'}
                    </button>
                  </form>

                  <div className="relative py-2">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-slate-200" />
                    </div>
                    <div className="relative flex justify-center text-xs">
                      <span className="bg-white px-3 text-slate-400">or</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={authBusy}
                    onClick={handleGoogleLogin}
                    className="w-full py-2.5 text-sm font-semibold rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 transition-colors min-h-[44px]"
                  >
                    Continue with Google Account
                  </button>
                </>
              )}

              {authError && (
                <div className="p-3 text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg">
                  {authError}
                </div>
              )}

              {authNotice && (
                <div className="p-3 text-xs text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg">
                  {authNotice}
                </div>
              )}

              {/* Firebase Console Email/Password Setup Instructions */}
              <div className="border border-slate-200 rounded-xl p-4 bg-slate-50">
                <button
                  type="button"
                  onClick={() => setShowSetupGuide((v) => !v)}
                  className="w-full flex items-center justify-between text-xs font-semibold text-slate-800"
                >
                  <span>Firebase Console Setup Guide for Email &amp; Password Login</span>
                  <span>{showSetupGuide ? 'Hide' : 'Show'}</span>
                </button>
                {showSetupGuide && (
                  <ol className="mt-3 space-y-1.5 text-xs text-slate-600 list-decimal list-inside leading-relaxed">
                    <li>
                      Open the Firebase Console for project{' '}
                      <span className="font-mono text-slate-800">gen-lang-client-0117641443</span>.
                    </li>
                    <li>
                      Navigate to <strong>Authentication &rarr; Sign-in method</strong> and click{' '}
                      <strong>Add new provider &rarr; Email/Password</strong>, then toggle{' '}
                      <strong>Enable</strong> and save.
                    </li>
                    <li>
                      Sign in here first as owner (<span className="font-mono">{BOOTSTRAPPED_ADMIN_EMAIL}</span>) via Google, then open the <strong>Admin Access</strong> tab to pre-approve any team admin emails (e.g. <span className="font-mono">admin@luckybell.com</span>).
                    </li>
                    <li>
                      Team admins can then register or sign in with Email &amp; Password and verify their email link to manage products and website content.
                    </li>
                  </ol>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Authenticated Admin Workspace */
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Tabs & Global Actions */}
            <div className="px-6 py-3 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-white">
              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg">
                {(
                  [
                    { id: 'catalog', label: 'Catalog & New Products' },
                    { id: 'content', label: 'Website Content (CMS)' },
                    { id: 'news', label: 'News & Milestones' },
                    { id: 'inquiries', label: 'OEM Inquiries' },
                    { id: 'admins', label: 'Admin Access' },
                  ] as { id: AdminTab; label: string }[]
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(t.id);
                      setStatusMessage('');
                      setErrorMessage('');
                    }}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                      activeTab === t.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                disabled={saving}
                onClick={handleSeedDatabase}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-50 transition-colors"
              >
                <Database className="w-3.5 h-3.5" />
                <span>Sync Default Content to Firestore</span>
              </button>
            </div>

            {/* Feedback Banner */}
            {(statusMessage || errorMessage) && (
              <div className="px-6 pt-3">
                {statusMessage && (
                  <div className="p-2.5 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg flex items-center gap-2">
                    <Check className="w-4 h-4 shrink-0" />
                    <span>{statusMessage}</span>
                  </div>
                )}
                {errorMessage && (
                  <div className="p-2.5 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg">
                    {errorMessage}
                  </div>
                )}
              </div>
            )}

            {/* Tab Content */}
            <div className="p-6 overflow-y-auto flex-1">
              {/* TAB 1: CATALOG */}
              {activeTab === 'catalog' && (
                <div className="space-y-6">
                  {editingProduct ? (
                    <form onSubmit={handleSaveProduct} className="space-y-5 max-w-4xl">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                        <h3 className="text-lg font-display font-bold text-slate-900">
                          {editingProduct.id ? `Edit Product: ${editingProduct.sku}` : 'Add New Catalog Product'}
                        </h3>
                        <button
                          type="button"
                          onClick={() => setEditingProduct(null)}
                          className="text-xs font-medium text-slate-500 hover:text-slate-900"
                        >
                          Cancel
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">
                            Model / SKU *
                          </label>
                          <input
                            type="text"
                            required
                            maxLength={64}
                            value={editingProduct.sku}
                            onChange={(e) =>
                              setEditingProduct({ ...editingProduct, sku: e.target.value })
                            }
                            placeholder="e.g. AG-390-PRO"
                            className="w-full px-3 py-2 text-sm font-mono border border-slate-200 rounded-lg"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">
                            Category *
                          </label>
                          <select
                            value={editingProduct.category}
                            onChange={(e) =>
                              setEditingProduct({
                                ...editingProduct,
                                category: e.target.value as ProductCategory,
                              })
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                          >
                            <option value="aerogo-helmets">Aerogo Helmets</option>
                            <option value="toys">Toys</option>
                            <option value="foam-products">Foam Products</option>
                            <option value="furniture-parts">Furniture Parts</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">
                            Status
                          </label>
                          <select
                            value={editingProduct.status}
                            onChange={(e) =>
                              setEditingProduct({
                                ...editingProduct,
                                status: e.target.value as 'active' | 'draft',
                              })
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                          >
                            <option value="active">Active (Visible)</option>
                            <option value="draft">Draft (Hidden)</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-6 py-2">
                        <label className="inline-flex items-center gap-2 text-sm text-slate-800 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={editingProduct.isNew}
                            onChange={(e) =>
                              setEditingProduct({ ...editingProduct, isNew: e.target.checked })
                            }
                            className="rounded border-slate-300 text-amber-600 focus:ring-amber-600"
                          />
                          <span>Mark as New ODM / OBM Product</span>
                        </label>

                        <label className="inline-flex items-center gap-2 text-sm text-slate-800 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={editingProduct.isFeatured}
                            onChange={(e) =>
                              setEditingProduct({ ...editingProduct, isFeatured: e.target.checked })
                            }
                            className="rounded border-slate-300 text-amber-600 focus:ring-amber-600"
                          />
                          <span>Featured Item</span>
                        </label>

                        <div className="flex items-center gap-2">
                          <label className="text-xs font-medium text-slate-700">Sort Order:</label>
                          <input
                            type="number"
                            min={0}
                            max={100000}
                            value={editingProduct.sortOrder}
                            onChange={(e) =>
                              setEditingProduct({
                                ...editingProduct,
                                sortOrder: Number(e.target.value),
                              })
                            }
                            className="w-20 px-2.5 py-1 text-sm border border-slate-200 rounded-lg font-mono"
                          />
                        </div>
                      </div>

                      <ImageFieldPicker
                        label="Product Photo"
                        value={editingProduct.imageUrl}
                        onChange={(nextUrl) =>
                          setEditingProduct({ ...editingProduct, imageUrl: nextUrl })
                        }
                        folder="products"
                      />

                      {/* Tri-Lingo Fields */}
                      <div className="border border-slate-200 rounded-xl p-4 space-y-4 bg-slate-50/50">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-xs font-semibold text-slate-700">
                            Tri-Lingual Copy (English / 繁體中文 / 简体中文)
                          </span>
                          <div className="inline-flex p-1 bg-slate-200/70 rounded-lg">
                            {(
                              [
                                { id: 'en', label: 'Eng' },
                                { id: 'zhHK', label: '繁體' },
                                { id: 'zhCN', label: '简体' },
                              ] as const
                            ).map((l) => (
                              <button
                                key={l.id}
                                type="button"
                                onClick={() => setEditLangTab(l.id)}
                                className={`px-3 py-1 text-xs font-semibold rounded-md ${
                                  editLangTab === l.id
                                    ? 'bg-white text-slate-900 shadow-sm'
                                    : 'text-slate-600'
                                }`}
                              >
                                {l.label}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">
                            Product Name ({editLangTab}) *
                          </label>
                          <input
                            type="text"
                            required={editLangTab === 'en'}
                            maxLength={160}
                            value={editingProduct.name[editLangTab]}
                            onChange={(e) =>
                              setEditingProduct({
                                ...editingProduct,
                                name: { ...editingProduct.name, [editLangTab]: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">
                            Short Summary ({editLangTab})
                          </label>
                          <input
                            type="text"
                            maxLength={400}
                            value={editingProduct.summary[editLangTab]}
                            onChange={(e) =>
                              setEditingProduct({
                                ...editingProduct,
                                summary: { ...editingProduct.summary, [editLangTab]: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">
                            Detailed Description ({editLangTab})
                          </label>
                          <textarea
                            rows={3}
                            maxLength={2500}
                            value={editingProduct.description[editLangTab]}
                            onChange={(e) =>
                              setEditingProduct({
                                ...editingProduct,
                                description: {
                                  ...editingProduct.description,
                                  [editLangTab]: e.target.value,
                                },
                              })
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                          />
                        </div>
                      </div>

                      {/* Technical Specs */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">
                            Material
                          </label>
                          <input
                            type="text"
                            maxLength={160}
                            value={editingProduct.specs.material}
                            onChange={(e) =>
                              setEditingProduct({
                                ...editingProduct,
                                specs: { ...editingProduct.specs, material: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">
                            Dimensions / Weight
                          </label>
                          <input
                            type="text"
                            maxLength={160}
                            value={editingProduct.specs.dimensions}
                            onChange={(e) =>
                              setEditingProduct({
                                ...editingProduct,
                                specs: { ...editingProduct.specs, dimensions: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">
                            Certifications
                          </label>
                          <input
                            type="text"
                            maxLength={200}
                            value={editingProduct.specs.certifications}
                            onChange={(e) =>
                              setEditingProduct({
                                ...editingProduct,
                                specs: { ...editingProduct.specs, certifications: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">
                            Standard MOQ
                          </label>
                          <input
                            type="text"
                            maxLength={120}
                            value={editingProduct.specs.moq}
                            onChange={(e) =>
                              setEditingProduct({
                                ...editingProduct,
                                specs: { ...editingProduct.specs, moq: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-3 pt-2">
                        <button
                          type="submit"
                          disabled={saving}
                          className="px-6 py-2.5 text-sm font-semibold rounded-lg bg-amber-600 text-white hover:bg-amber-700 disabled:opacity-50"
                        >
                          {saving ? 'Saving...' : 'Save Product'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingProduct(null)}
                          className="px-4 py-2.5 text-sm font-medium rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <h3 className="text-base font-display font-bold text-slate-900">
                            Catalog Products ({products.length})
                          </h3>
                          <p className="text-xs text-slate-500">
                            Add new ODM/OBM items or update existing catalog specifications in all 3 languages.
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={startNewProduct}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-amber-600 text-white hover:bg-amber-700 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Add New Product</span>
                        </button>
                      </div>

                      <div className="border border-slate-200 rounded-xl divide-y divide-slate-200 bg-white">
                        {products.map((p) => (
                          <div
                            key={p.id}
                            className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                          >
                            <div className="flex items-center gap-4">
                              <div className="w-16 h-12 rounded-lg overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                                <ResilientImage
                                  src={p.imageUrl}
                                  alt={p.name.en}
                                  fallbackTitle={p.sku}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <div>
                                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                                  <span className="font-mono text-slate-700">{p.sku}</span>
                                  <span>·</span>
                                  <span>{p.category}</span>
                                  {p.isNew && (
                                    <>
                                      <span>·</span>
                                      <span className="font-semibold text-amber-700">New ODM/OBM</span>
                                    </>
                                  )}
                                  <span>·</span>
                                  <span>{p.status}</span>
                                </div>
                                <div className="text-sm font-semibold text-slate-900">
                                  {p.name.en} / {p.name.zhHK}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditLangTab('en');
                                  setEditingProduct(p);
                                }}
                                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteProduct(p.id)}
                                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-red-200 text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Delete</span>
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* TAB 2: WEBSITE CONTENT (CMS) */}
              {activeTab === 'content' && (
                <form onSubmit={handleSaveSiteSection} className="space-y-6 max-w-4xl">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h3 className="text-base font-display font-bold text-slate-900">
                        Edit Website Sections (Tri-Lingual)
                      </h3>
                      <p className="text-xs text-slate-500">
                        Modify About Us, Hero, Services, Facilities, Contact Info, or Legal content in English, Traditional Chinese, and Simplified Chinese.
                      </p>
                    </div>
                    <select
                      value={selectedSectionKey}
                      onChange={(e) => setSelectedSectionKey(e.target.value as SiteSectionKey)}
                      className="px-3.5 py-2 text-sm font-medium border border-slate-300 rounded-lg bg-white"
                    >
                      <option value="hero">Hero Banner</option>
                      <option value="about">About Us</option>
                      <option value="services">Our Services</option>
                      <option value="facilities">Facilities Tour</option>
                      <option value="contact">Contact Information</option>
                      <option value="legal">Legal Notices</option>
                    </select>
                  </div>

                  {/* Language Switcher for Editor */}
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-slate-600">Editing language:</span>
                    <div className="inline-flex p-1 bg-slate-100 rounded-lg">
                      {(
                        [
                          { id: 'en', label: 'English' },
                          { id: 'zhHK', label: '繁體中文' },
                          { id: 'zhCN', label: '简体中文' },
                        ] as const
                      ).map((l) => (
                        <button
                          key={l.id}
                          type="button"
                          onClick={() => setEditLangTab(l.id)}
                          className={`px-3 py-1.5 text-xs font-semibold rounded-md ${
                            editLangTab === l.id
                              ? 'bg-white text-slate-900 shadow-sm'
                              : 'text-slate-600'
                          }`}
                        >
                          {l.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Section Title ({editLangTab})
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={240}
                        value={sectionDraft.title[editLangTab]}
                        onChange={(e) =>
                          setSectionDraft({
                            ...sectionDraft,
                            title: { ...sectionDraft.title, [editLangTab]: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Subtitle ({editLangTab})
                      </label>
                      <input
                        type="text"
                        maxLength={500}
                        value={sectionDraft.subtitle[editLangTab]}
                        onChange={(e) =>
                          setSectionDraft({
                            ...sectionDraft,
                            subtitle: { ...sectionDraft.subtitle, [editLangTab]: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">
                        Body Content ({editLangTab})
                      </label>
                      <textarea
                        rows={7}
                        maxLength={4000}
                        value={sectionDraft.body[editLangTab]}
                        onChange={(e) =>
                          setSectionDraft({
                            ...sectionDraft,
                            body: { ...sectionDraft.body, [editLangTab]: e.target.value },
                          })
                        }
                        className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-lg"
                      />
                    </div>

                    {(selectedSectionKey === 'hero' || selectedSectionKey === 'about') && (
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">
                          Highlights Line ({editLangTab})
                        </label>
                        <input
                          type="text"
                          maxLength={2000}
                          value={sectionDraft.highlights?.[editLangTab] || ''}
                          onChange={(e) =>
                            setSectionDraft({
                              ...sectionDraft,
                              highlights: {
                                ...(sectionDraft.highlights || EMPTY_LOCALIZED),
                                [editLangTab]: e.target.value,
                              },
                            })
                          }
                          className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-lg"
                        />
                      </div>
                    )}

                    {selectedSectionKey === 'hero' && (
                      <ImageFieldPicker
                        label="Hero Banner Photo"
                        value={sectionDraft.meta?.heroImageUrl || ''}
                        onChange={(nextUrl) =>
                          setSectionDraft({
                            ...sectionDraft,
                            meta: { ...sectionDraft.meta, heroImageUrl: nextUrl },
                          })
                        }
                        folder="site"
                      />
                    )}

                    {selectedSectionKey === 'about' && (
                      <ImageFieldPicker
                        label="About Us Showroom Photo"
                        value={sectionDraft.meta?.aboutImageUrl || ''}
                        onChange={(nextUrl) =>
                          setSectionDraft({
                            ...sectionDraft,
                            meta: { ...sectionDraft.meta, aboutImageUrl: nextUrl },
                          })
                        }
                        folder="site"
                      />
                    )}

                    {selectedSectionKey === 'services' && (
                      <ImageFieldPicker
                        label="Services Tooling & Prototyping Photo"
                        value={sectionDraft.meta?.servicesImageUrl || ''}
                        onChange={(nextUrl) =>
                          setSectionDraft({
                            ...sectionDraft,
                            meta: { ...sectionDraft.meta, servicesImageUrl: nextUrl },
                          })
                        }
                        folder="site"
                      />
                    )}

                    {selectedSectionKey === 'facilities' && (
                      <div className="space-y-4 pt-2 border-t border-slate-200">
                        <ImageFieldPicker
                          label="CNAS Chemical & Physical Lab Photo"
                          value={sectionDraft.meta?.labImageUrl || ''}
                          onChange={(nextUrl) =>
                            setSectionDraft({
                              ...sectionDraft,
                              meta: { ...sectionDraft.meta, labImageUrl: nextUrl },
                            })
                          }
                          folder="site"
                        />
                        <ImageFieldPicker
                          label="Top Chain Zhaoqing Plant Photo"
                          value={sectionDraft.meta?.zhaoqingImageUrl || ''}
                          onChange={(nextUrl) =>
                            setSectionDraft({
                              ...sectionDraft,
                              meta: { ...sectionDraft.meta, zhaoqingImageUrl: nextUrl },
                            })
                          }
                          folder="site"
                        />
                        <ImageFieldPicker
                          label="Satish Toy Nashik India Plant Photo"
                          value={sectionDraft.meta?.indiaImageUrl || ''}
                          onChange={(nextUrl) =>
                            setSectionDraft({
                              ...sectionDraft,
                              meta: { ...sectionDraft.meta, indiaImageUrl: nextUrl },
                            })
                          }
                          folder="site"
                        />
                      </div>
                    )}

                    {selectedSectionKey === 'contact' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">
                            Phone Numbers
                          </label>
                          <input
                            type="text"
                            maxLength={120}
                            value={sectionDraft.meta?.phone || ''}
                            onChange={(e) =>
                              setSectionDraft({
                                ...sectionDraft,
                                meta: { ...sectionDraft.meta, phone: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">
                            Fax Numbers
                          </label>
                          <input
                            type="text"
                            maxLength={120}
                            value={sectionDraft.meta?.fax || ''}
                            onChange={(e) =>
                              setSectionDraft({
                                ...sectionDraft,
                                meta: { ...sectionDraft.meta, fax: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">
                            Contact Email
                          </label>
                          <input
                            type="email"
                            maxLength={160}
                            value={sectionDraft.meta?.email || ''}
                            onChange={(e) =>
                              setSectionDraft({
                                ...sectionDraft,
                                meta: { ...sectionDraft.meta, email: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">
                            Address (English)
                          </label>
                          <input
                            type="text"
                            maxLength={300}
                            value={sectionDraft.meta?.addressEn || ''}
                            onChange={(e) =>
                              setSectionDraft({
                                ...sectionDraft,
                                meta: { ...sectionDraft.meta, addressEn: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">
                            Address (繁體)
                          </label>
                          <input
                            type="text"
                            maxLength={300}
                            value={sectionDraft.meta?.addressZhHK || ''}
                            onChange={(e) =>
                              setSectionDraft({
                                ...sectionDraft,
                                meta: { ...sectionDraft.meta, addressZhHK: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">
                            Address (简体)
                          </label>
                          <input
                            type="text"
                            maxLength={300}
                            value={sectionDraft.meta?.addressZhCN || ''}
                            onChange={(e) =>
                              setSectionDraft({
                                ...sectionDraft,
                                meta: { ...sectionDraft.meta, addressZhCN: e.target.value },
                              })
                            }
                            className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={saving}
                    className="px-6 py-2.5 text-sm font-semibold rounded-lg bg-amber-600 text-white hover:bg-amber-700 disabled:opacity-50"
                  >
                    {saving ? 'Saving...' : 'Save Section Content'}
                  </button>
                </form>
              )}

              {/* TAB 3: NEWS */}
              {activeTab === 'news' && (
                <div className="space-y-6 max-w-4xl">
                  {editingNews ? (
                    <form onSubmit={handleSaveNews} className="space-y-4">
                      <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                        <h3 className="text-base font-display font-bold text-slate-900">
                          {editingNews.id ? 'Edit Milestone / News' : 'Add Milestone / News'}
                        </h3>
                        <button
                          type="button"
                          onClick={() => setEditingNews(null)}
                          className="text-xs text-slate-500 hover:text-slate-900"
                        >
                          Cancel
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-4">
                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">
                            Date (YYYY-MM-DD)
                          </label>
                          <input
                            type="date"
                            required
                            value={editingNews.date}
                            onChange={(e) =>
                              setEditingNews({ ...editingNews, date: e.target.value })
                            }
                            className="px-3 py-2 text-sm border border-slate-200 rounded-lg"
                          />
                        </div>
                        <label className="inline-flex items-center gap-2 text-sm text-slate-800 pt-5">
                          <input
                            type="checkbox"
                            checked={editingNews.published}
                            onChange={(e) =>
                              setEditingNews({ ...editingNews, published: e.target.checked })
                            }
                          />
                          <span>Published</span>
                        </label>
                      </div>

                      <div className="inline-flex p-1 bg-slate-100 rounded-lg">
                        {(['en', 'zhHK', 'zhCN'] as const).map((l) => (
                          <button
                            key={l}
                            type="button"
                            onClick={() => setEditLangTab(l)}
                            className={`px-3 py-1 text-xs font-semibold rounded-md ${
                              editLangTab === l ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                            }`}
                          >
                            {l === 'en' ? 'Eng' : l === 'zhHK' ? '繁體' : '简体'}
                          </button>
                        ))}
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">
                          Title ({editLangTab})
                        </label>
                        <input
                          type="text"
                          required={editLangTab === 'en'}
                          maxLength={200}
                          value={editingNews.title[editLangTab]}
                          onChange={(e) =>
                            setEditingNews({
                              ...editingNews,
                              title: { ...editingNews.title, [editLangTab]: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">
                          Summary ({editLangTab})
                        </label>
                        <textarea
                          rows={3}
                          maxLength={1500}
                          value={editingNews.summary[editLangTab]}
                          onChange={(e) =>
                            setEditingNews({
                              ...editingNews,
                              summary: { ...editingNews.summary, [editLangTab]: e.target.value },
                            })
                          }
                          className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={saving}
                        className="px-5 py-2.5 text-sm font-semibold rounded-lg bg-amber-600 text-white hover:bg-amber-700"
                      >
                        Save News
                      </button>
                    </form>
                  ) : (
                    <>
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-display font-bold text-slate-900">
                          News &amp; Milestones ({newsItems.length})
                        </h3>
                        <button
                          type="button"
                          onClick={() => {
                            setEditLangTab('en');
                            setEditingNews({
                              id: '',
                              date: new Date().toISOString().slice(0, 10),
                              published: true,
                              title: { ...EMPTY_LOCALIZED },
                              summary: { ...EMPTY_LOCALIZED },
                            });
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-amber-600 text-white hover:bg-amber-700"
                        >
                          <Plus className="w-4 h-4" />
                          <span>Add News</span>
                        </button>
                      </div>

                      <div className="border border-slate-200 rounded-xl divide-y divide-slate-200 bg-white">
                        {newsItems.map((n) => (
                          <div
                            key={n.id}
                            className="p-4 flex items-center justify-between gap-4"
                          >
                            <div>
                              <div className="text-xs font-mono text-amber-700">{n.date}</div>
                              <div className="text-sm font-semibold text-slate-900">{n.title.en}</div>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditLangTab('en');
                                  setEditingNews(n);
                                }}
                                className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteNews(n.id)}
                                className="px-3 py-1.5 text-xs font-medium rounded-lg border border-red-200 text-red-700 hover:bg-red-50"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* TAB 4: INQUIRIES */}
              {activeTab === 'inquiries' && (
                <div className="space-y-4 max-w-4xl">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-display font-bold text-slate-900">
                      Customer &amp; OEM Inquiries ({inquiries.length})
                    </h3>
                    <button
                      type="button"
                      onClick={loadInquiries}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 hover:bg-slate-50"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Refresh</span>
                    </button>
                  </div>

                  {inquiries.length === 0 ? (
                    <div className="p-8 text-center text-sm text-slate-500 border border-slate-200 rounded-xl">
                      No inquiries submitted yet.
                    </div>
                  ) : (
                    <div className="border border-slate-200 rounded-xl divide-y divide-slate-200 bg-white">
                      {inquiries.map((inq) => (
                        <div key={inq.id} className="p-4 space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="text-sm font-semibold text-slate-900">
                              {inq.name} {inq.company ? `— ${inq.company}` : ''}
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleToggleInquiryStatus(inq)}
                                className={`px-2.5 py-1 text-xs font-semibold rounded-md ${
                                  inq.status === 'new'
                                    ? 'bg-amber-100 text-amber-900'
                                    : 'bg-emerald-100 text-emerald-900'
                                }`}
                              >
                                {inq.status === 'new' ? 'New' : 'Reviewed'}
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteInquiry(inq.id)}
                                className="text-xs text-red-600 hover:underline"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                          <div className="text-xs text-slate-500 flex flex-wrap gap-3">
                            <span>{inq.email}</span>
                            {inq.phone && <span>{inq.phone}</span>}
                            {inq.productSku && (
                              <span className="font-mono text-amber-700">SKU: {inq.productSku}</span>
                            )}
                            <span>Lang: {inq.language}</span>
                          </div>
                          <p className="text-sm text-slate-700 whitespace-pre-line">{inq.message}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* TAB 5: ADMIN ACCESS */}
              {activeTab === 'admins' && (
                <div className="space-y-8 max-w-3xl">
                  <div>
                    <h3 className="text-base font-display font-bold text-slate-900 mb-1">
                      Authorize Admin Accounts
                    </h3>
                    <p className="text-xs text-slate-600">
                      Add verified team emails or Firebase UIDs so additional admins can log in with Email &amp; Password to manage catalog items and website content. Primary owner: <span className="font-mono">{BOOTSTRAPPED_ADMIN_EMAIL}</span>.
                    </p>
                  </div>

                  {/* Pre-approve Email */}
                  <form onSubmit={handleAddAdminEmail} className="p-4 border border-slate-200 rounded-xl space-y-3 bg-slate-50">
                    <label className="block text-xs font-semibold text-slate-800">
                      Authorize by Email Address
                    </label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="email"
                        required
                        value={newAdminEmail}
                        onChange={(e) => setNewAdminEmail(e.target.value)}
                        placeholder="staff@luckybell.com"
                        className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                      />
                      <button
                        type="submit"
                        disabled={saving}
                        className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800"
                      >
                        Authorize Email
                      </button>
                    </div>
                    {adminEmails.length > 0 && (
                      <div className="pt-2 space-y-1.5">
                        {adminEmails.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between text-xs bg-white px-3 py-2 rounded-lg border border-slate-200"
                          >
                            <span className="font-mono text-slate-800">{item.email}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveAdmin('adminEmails', item.id)}
                              className="text-red-600 hover:underline"
                            >
                              Revoke
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </form>

                  {/* Authorize by UID */}
                  <form onSubmit={handleAddAdminUid} className="p-4 border border-slate-200 rounded-xl space-y-3 bg-slate-50">
                    <label className="block text-xs font-semibold text-slate-800">
                      Authorize by Firebase Auth UID
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        required
                        value={newAdminUid}
                        onChange={(e) => setNewAdminUid(e.target.value)}
                        placeholder="Firebase User UID"
                        className="px-3 py-2 text-sm font-mono border border-slate-200 rounded-lg bg-white"
                      />
                      <input
                        type="email"
                        required
                        value={newAdminUidEmail}
                        onChange={(e) => setNewAdminUidEmail(e.target.value)}
                        placeholder="Admin Email"
                        className="px-3 py-2 text-sm border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={saving}
                      className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800"
                    >
                      Authorize UID
                    </button>

                    {adminUids.length > 0 && (
                      <div className="pt-2 space-y-1.5">
                        {adminUids.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between text-xs bg-white px-3 py-2 rounded-lg border border-slate-200"
                          >
                            <span className="font-mono text-slate-800">
                              {item.email} ({item.id})
                            </span>
                            <button
                              type="button"
                              onClick={() => handleRemoveAdmin('admins', item.id)}
                              className="text-red-600 hover:underline"
                            >
                              Revoke
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </form>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
