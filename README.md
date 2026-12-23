# Maison Étoile Perfume Storefront

Feature-sliced luxury fragrance e-commerce storefront built with Next.js 16 App Router, React 19, TypeScript, and Tailwind CSS v4, featuring persistent guest cart state and prefilled WhatsApp checkout.

- **Repository:** [Felobater-Dawoud/perfume-ecommerce-storefront](https://github.com/Felobater-Dawoud/perfume-ecommerce-storefront)

### Technology Stack

| Layer | Technologies | Role |
| --- | --- | --- |
| Framework & Routing | Next.js 16.3 (App Router), React 19.2, TypeScript 5 | Thin route composition (`/`, `/products`, `/products/[productId]`, `/cart`, `/checkout`), strict typing |
| Styling | Tailwind CSS v4 (`@tailwindcss/postcss`) | Utility-first design tokens and responsive storefront layout |
| Server & Client State | TanStack Query 5, Zustand 5 (`persist` middleware) | Cached catalog queries with mock/HTTP service switching and `localStorage`-persisted cart (`perfume-cart`) |
| Testing & Code Quality | Jest 30, React Testing Library, Cypress 16, ESLint 9, Prettier 3 | Unit tests for cart/product/class utilities, E2E route coverage, automated formatting and linting |

---

## 1. Overview & Problem Solved

Boutique and direct-to-consumer fragrance brands in emerging markets frequently operate via manual WhatsApp order fulfillment rather than full online payment gateways and account portals. Standard e-commerce templates introduce unnecessary authentication and checkout friction.

`perfume-ecommerce-storefront` provides a production-structured frontend tailored for that operational model:

- **Zero-Friction Guest Flow:** Customers browse, filter, configure bottle sizes and gift wrapping, and transmit a structured EGP order summary directly to the merchant's WhatsApp without account registration or card entry.
- **Strict Feature Ownership:** Domain logic is partitioned into isolated feature modules (`products`, `cart`, `checkout`) with explicit ownership boundaries documented in `docs/FEATURE_OWNERSHIP.md`.
- **Backend-Ready Data Layer:** Catalog requests run against in-repo mock data by default (`NEXT_PUBLIC_USE_MOCK_API=true`) and can switch cleanly to a REST API (`products.http.ts`) through environment configuration alone.

---

## 2. Key Features & Technical Deep Dive

### Product Discovery & Catalog (`src/features/products/`)

- **Curated Fragrance Dataset (`products.mock-data.ts`):** Six luxury fragrances (*Fleur de Lune*, *Santal Parchment*, *Noir Cocoon*, *Sol d'Or*, *Atelier Oud*, *Rose Absolute*) across three categories (`pure-extractions`, `private-reserve`, `atelier-oils`), four scent families (`floral`, `woody`, `oriental`, `fresh`), and four occasions (`personal-use`, `wedding`, `gift-sets`, `birthday`).
- **Filtering, Search & Sorting:** Name search (`ProductSearch`), multi-criteria filtering by occasion, scent family, and min/max price (`ProductFilters`), price ascending/descending sorting (`ProductSort`), and pagination (`ProductPagination`), managed via dedicated custom hooks (`useProducts`, `useProductFilters`, `useProductSearch`, `useProductSort`) and structured TanStack Query keys (`product-query-keys.ts`).
- **Product Detail Configuration (`/products/[productId]`):** Displays imagery gallery (`ProductImages`), olfactory notes, availability status, bottle volume selector (`50ml`, `100ml`, `200ml`), and optional gift wrapping (`ProductOptions`).

### Variant-Aware Persistent Cart (`src/features/cart/`)

- **Zustand Persistence (`cart.store.ts`):** Persists cart lines under the `localStorage` key `perfume-cart` via `createJSONStorage(() => localStorage)`.
- **Composite Variant Keys (`cart.utils.ts`):** Line IDs are derived from `getCartLineId(productId, selectedOptions)`, allowing the same fragrance in different bottle sizes or gift-wrapping configurations to coexist as distinct cart lines with independent quantity increments, decrements, removal, and subtotal/total calculation.

### Guest WhatsApp Checkout (`src/features/checkout/`)

- **Phone Normalization (`whatsapp.utils.ts`):** `normalizeWhatsAppPhone()` strips non-dialing characters, converts `00`-prefixed numbers to E.164 `+` format, and falls back to `NEXT_PUBLIC_WHATSAPP_PHONE`.
- **Structured Order Encoding:** `formatCheckoutMessage()` composes a Markdown-formatted WhatsApp order payload listing customer name, phone, delivery address, optional gift note, itemized variants (bottle size, quantity, gift-wrap flag, EGP line totals), and order total, opening `https://wa.me/<merchant-phone>?text=<encoded-message>`.

### Verification Suite

- **Unit Tests (Jest — 5 specs):** `src/features/cart/utils/cart.utils.test.ts`, `src/features/products/utils/product.utils.test.ts`, and `src/lib/utils/cn.test.ts`.
- **End-to-End Tests (Cypress — 2 specs):** `cypress/e2e/routes.cy.ts` verifying storefront routing and navigation flows.

---

## 3. Repository Structure

```text
perfume-ecommerce-storefront/
├── .env.example                      # Public API & WhatsApp configuration template
├── cypress/
│   └── e2e/routes.cy.ts              # Cypress E2E route verification
├── docs/
│   └── FEATURE_OWNERSHIP.md          # Domain ownership and user-story map
├── public/
│   ├── icons/                        # UI SVG icons
│   └── images/products/              # Six product photography assets
├── src/
│   ├── app/                          # Next.js App Router thin route layer
│   │   ├── page.tsx                  # Redirects / -> /products
│   │   ├── layout.tsx                # Root layout and metadata
│   │   ├── providers.tsx             # TanStack Query provider setup
│   │   ├── products/                 # Catalog listing and [productId] detail route
│   │   ├── cart/                     # Cart review route
│   │   └── checkout/                 # Guest WhatsApp checkout route
│   ├── components/
│   │   ├── shared/Header.tsx         # Global storefront navigation bar
│   │   └── ui/                       # Reusable Button, Input, Select primitives
│   ├── config/env.ts                 # Typed public environment accessor
│   ├── features/
│   │   ├── products/                 # components/, hooks/, services/, types/, utils/
│   │   ├── cart/                     # components/, hooks/, store/, types/, utils/
│   │   └── checkout/                 # components/, types/, utils/, paths.ts
│   └── lib/
│       ├── api/                      # HTTP client and QueryClient factory
│       └── utils/                    # Classname merge helper & unit test
├── jest.config.ts
├── cypress.config.ts
├── next.config.ts
└── package.json
```

---

## 4. Environment Configuration

Copy `.env.example` to `.env.local` and configure the merchant WhatsApp number and data-source mode:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_WHATSAPP_PHONE=+201000000000
NEXT_PUBLIC_USE_MOCK_API=true
NEXT_PUBLIC_API_BASE_URL=
```

- Set `NEXT_PUBLIC_USE_MOCK_API=false` and provide `NEXT_PUBLIC_API_BASE_URL` (without trailing slash) only when connecting to a live backend API.
- Do not place private credentials in `NEXT_PUBLIC_*` variables, as they are bundled into browser code.

---

## 5. Local Setup & Usage

### Prerequisites

- Node.js `>= 20` and `pnpm` (recommended, pinned to `pnpm@10.28.1`) or `npm`

### Install and Run

```bash
git clone https://github.com/Felobater-Dawoud/perfume-ecommerce-storefront.git
cd perfume-ecommerce-storefront

pnpm install
pnpm dev
```

Open `http://localhost:3000` (automatically redirects to `/products`).

### Quality & Test Commands

```bash
pnpm typecheck      # TypeScript strict check (tsc --noEmit)
pnpm lint           # ESLint across the repository
pnpm format:check   # Prettier verification
pnpm test           # Run Jest unit tests
pnpm test:e2e       # Run Cypress E2E suite headless
pnpm build          # Compile Next.js production build
```

---

## License

Built for portfolio and educational demonstration purposes.
