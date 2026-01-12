# StarterKit Admin Panel

Vite + React + TypeScript ile hazırlanmış, Tailwind/Shadcn UI stillerini koruyan ve Redux Toolkit, TanStack Query, React Hook Form + Zod entegrasyonlarıyla profesyonelleştirilmiş admin paneli.

## Hızlı Başlangıç
1. Bağımlılıklar: `npm install`
2. Geliştirme: `npm run dev`
3. Lint: `npm run lint`
4. Build: `npm run build`

## Mimarinin Özeti
- State: Redux Toolkit + redux-persist (`src/store`)
- Server state: TanStack Query (`src/lib/react-query`)
- Formlar: RHF + Zod şemaları (`src/types/schemas`)
- UI: Tailwind utility sınıfları + Shadcn türevleri (`src/components/ui`)
- Sayfalar: `src/pages` (dashboard, products, blogs, docs, messages, reviews, settings, auth)
- Sabitler/Tipler: `src/constants`, `src/types`
- Mock servis: `src/services/adminApi.ts` (Query tarafından tüketiliyor)

## Çalışma Akışı
- Giriş: `/login` (mock auth)
- Korumalı layout: `ProtectedRoute` + `AdminLayout` (sidebar/topbar)
- Navigasyon: React Router ile route bazlı sayfalar, seçili görünüm Redux üzerinden yönetiliyor.

## Notlar
- Tasarım `src/admin_panel_ui.jsx`’deki stillere sadık kalınarak bileşenleştirildi.
- Kod standartları: `KodYazımKuralları.md` uyarınca tip güvenliği, modülerlik ve lint uyumu sağlandı.
