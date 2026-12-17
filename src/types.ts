export type Language = 'en' | 'zh-HK' | 'zh-CN';

export interface LocalizedText {
  en: string;
  zhHK: string;
  zhCN: string;
}

export type SiteSectionKey = 'hero' | 'about' | 'services' | 'facilities' | 'contact' | 'legal';

export interface SiteMeta {
  phone?: string;
  fax?: string;
  email?: string;
  addressEn?: string;
  addressZhHK?: string;
  addressZhCN?: string;
  heroImageUrl?: string;
  aboutImageUrl?: string;
  servicesImageUrl?: string;
  labImageUrl?: string;
  zhaoqingImageUrl?: string;
  indiaImageUrl?: string;
  establishedYear?: string;
}

export interface SiteSection {
  sectionKey: SiteSectionKey;
  title: LocalizedText;
  subtitle: LocalizedText;
  body: LocalizedText;
  highlights?: LocalizedText;
  meta?: SiteMeta;
  updatedAt?: unknown;
  updatedBy?: string;
}

export type ProductCategory = 'aerogo-helmets' | 'toys' | 'foam-products' | 'furniture-parts';

export interface ProductSpecs {
  material: string;
  dimensions: string;
  certifications: string;
  moq: string;
}

export interface Product {
  id: string;
  sku: string;
  category: ProductCategory;
  isNew: boolean;
  isFeatured: boolean;
  status: 'active' | 'draft';
  sortOrder: number;
  imageUrl: string;
  name: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  specs: ProductSpecs;
  updatedAt?: unknown;
  updatedBy?: string;
}

export interface NewsItem {
  id: string;
  date: string;
  published: boolean;
  title: LocalizedText;
  summary: LocalizedText;
  updatedAt?: unknown;
  updatedBy?: string;
}

export interface Inquiry {
  id: string;
  name: string;
  company?: string;
  email: string;
  phone?: string;
  productSku?: string;
  message: string;
  language: Language;
  status: 'new' | 'reviewed';
  createdAt?: unknown;
}

export interface AdminRecord {
  id: string;
  email: string;
  role: 'admin';
  addedAt?: unknown;
  addedBy: string;
}

export function pickLocalized(text: LocalizedText | undefined, lang: Language): string {
  if (!text) return '';
  if (lang === 'zh-HK') return text.zhHK || text.en || text.zhCN || '';
  if (lang === 'zh-CN') return text.zhCN || text.en || text.zhHK || '';
  return text.en || text.zhHK || text.zhCN || '';
}
