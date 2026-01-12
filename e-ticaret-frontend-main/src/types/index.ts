export interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  tech: ({ name: string; icon: string } | string)[];
  image: string;
  images?: string[];
  description: string;
  features: string[];
  rating: number;
  reviews: number;
}

export interface ProductListing {
  id: number;
  title: string;
  category: string;
  price: number;
  discount_price: number | string; 
  tech: ({ name: string; icon: string } | string)[];
  image: string;
  description: string;
  rating: number;
  reviews: number;
  created_at?: string; 
}

// types.ts

// 1. Alt Parçalar (Sub-Interfaces)

// Callout kutusu (detay sayfasında info box olarak kullanacağız)
export interface EditorCallout {
  title: string;
  content: string; // Markdown highlight (**bold**) destekli metin
  icon: string;    // Lucide icon ismi (örn: "Zap", "Smartphone", "Database")
  color: "blue" | "indigo" | "emerald" | string; // Tema rengi
}

export interface EditorDescription {
  heading: string;
  content: string;
  highlights: string[];
  callout?: EditorCallout; // Bazı ürünlerde olmayabilir diye opsiyonel
}

export interface ProductFeature {
  title: string;
  desc: string;
  icon: string; // Lucide icon ismi (örn: "Shield", "Database")
}

// Eski TechSpec yerine daha detaylı bir yapı kullanıyoruz:
// requirements + dependencies + file_tree

export interface TechRequirement {
  label: string;
  value: string;
}

export interface TechDependency {
  name: string;
  ver: string;
  desc: string;
}

export interface TechDetails {
  // 1. Sistem Gereksinimleri (Müşteri bunu çalıştırabilir mi?)
  requirements: TechRequirement[];

  // 2. Kritik Kütüphaneler (Selling point olanlar)
  dependencies: TechDependency[];

  // 3. Proje Ağacı (Temiz kod yapısı göstermek için)
  file_tree: string;
}

// 2. Ana Ürün Interface'i
export interface ProductDetail {
  id: number;
  title: string;

  // Kategori alanını sabitlemek hataları önler (Auto-complete çalışır)
  category:
    | "Web Template"
    | "Mobile App"
    | "Desktop App"
    | "Backend API"
    | string;

  price: number;

  // Verinde bazen boş string ("") bazen sayı (45) olduğu için:
  discount_price?: number | string;

  tech: ({ name: string; icon: string } | string)[];   // Kartlarda görünen kısa teknoloji listesi
  images: string[];

  short_description: string; // Kartlarda görünen kısa açıklama

  // Detay sayfasındaki zengin içerik alanları
  editor_description: EditorDescription;
  features_list: ProductFeature[];

  // Artık tech_specs yerine nested bir yapı kullanıyoruz
  tech_details: TechDetails;

  rating: number;
  reviews: number;
  created_at?: string; // Bazı ürünlerde olmayabilir diye opsiyonel
}


export interface BlogPost {
  id: number;
  title: string;
  content?: string;
  image: string;
  date: string;
  readTime: string;
  author: string;
  category: string;
  version?: string;
}

// Detay sayfası için

// Ortak section base
interface BlogSectionBase {
  id: string;
}

// Normal metin/bullet içeren section
export interface BlogContentSection extends BlogSectionBase {
  type?: "default";          // belirtmezsen de default kabul edersin
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

// Sadece alıntı (quote) olan section
export interface BlogQuoteSection extends BlogSectionBase {
  type: "quote";
  text: string;
}

// Tek union type
export type BlogSection = BlogContentSection | BlogQuoteSection;

export interface BlogKeyBenefit {
  title: string;
  description: string;
}

export interface BlogDetail {
  id: number;
  title: string;
  category: "Tutorial" | "Changelog";
  date: string;
  readTime: string;
  username: string;
  intro: string;
  sections: BlogSection[];
  keyBenefits: BlogKeyBenefit[];
}

export interface ApiResponse<T> {
  timestamp: string;
  success: boolean;
  data: T;
}

export interface BlogListItem {
  id: number;
  title: string;
  short_desc?: string;
  date: string;
  category: string;
  username?: string;
}

export interface CartItem extends Product {
  quantity: number;
  discount_price?: number | string;
  short_description?: string;
}

export interface User {
  username: string;
  name?: string;
  avatar?: string;
  email?: string;
  role?: string;
}

export interface DocSectionItem {
  id: string;
  title: string;
}

export interface DocumentationProductSummary {
  id: number;
  name: string;
  type: string;
  version: string;
}

export interface DocSection {
  title: string;
  items: DocSectionItem[];
}

export interface DocContentBlock {
  type: 'text' | 'code' | 'alert' | 'list' | 'image' | 'heading';
  content: string | string[];
  variant?: string; // for alert type (info, warning) or language for code
  title?: string; // for heading or alert title
}

export interface DocPageContent {
  id: string;
  title: string;
  description: string;
  blocks: DocContentBlock[];
}

export interface DocProductDocumentation {
  name: string;
  type: string;
  version: string;
  sections: DocSection[];
  pages: Record<string, DocPageContent>;
}

export interface Review {
  id: number;
  username: string;
  rating: number;
  content: string;
  created_at: string;
}
