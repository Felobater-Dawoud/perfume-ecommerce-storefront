# Maison Étoile Perfume Storefront

A premium fragrance storefront built with Next.js App Router, TypeScript, and Tailwind CSS. The application showcases a perfume catalog, filterable product discovery, persistent guest cart behavior, and a WhatsApp-based checkout flow designed for manual order handling without account creation or online payment.

## Overview

This project is a frontend storefront for a luxury perfume brand. It allows customers to:

- browse fragrance products by search, occasion, scent family, and price range
- sort products by price ascending and descending
- view a detailed product page with size selection and gift wrapping options
- add products to a persistent cart stored in localStorage
- complete a guest checkout form and send the final order message through WhatsApp

The project follows a feature-based architecture centered around `src/features` to keep each domain isolated and maintainable.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- TanStack Query
- Zustand
- Jest
- Cypress
- ESLint + Prettier

## Project Structure

```text
src/
├── app/
│   ├── cart/
│   ├── checkout/
│   ├── products/
│   ├── globals.css
│   ├── layout.tsx
│   └── providers.tsx
├── components/
│   └── shared/
│       └── Header.tsx
├── config/
│   └── env.ts
├── features/
│   ├── products/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   └── index.ts
│   ├── cart/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── store/
│   │   ├── types/
│   │   ├── utils/
│   │   └── index.ts
│   └── checkout/
│       ├── components/
│       ├── types/
│       ├── utils/
│       ├── index.ts
│       └── paths.ts
├── lib/
│   ├── api/
│   └── utils/
└── public/
    └── images/products/
```

## Core Features

### 1. Product discovery and filtering

The products feature supports:

- search by product name
- filter by occasion (Birthday, Wedding, Gift, Personal use)
- filter by scent family (Floral, Woody, Oriental, Fresh)
- price range filtering via min/max controls
- sorting by price ascending and descending
- list and detail views for the fragrance catalog

Relevant files:

- `src/features/products/components/ProductsPage.tsx`
- `src/features/products/components/ProductFilters.tsx`
- `src/features/products/components/ProductSearch.tsx`
- `src/features/products/components/ProductSort.tsx`
- `src/features/products/hooks/useProductFilters.ts`
- `src/features/products/services/products.mock.ts`

### 2. Product detail experience

Each product detail page includes:

- product name and price
- image gallery
- fragrance notes
- product availability status
- bottle size selection
- optional gift wrapping selection

### 3. Cart state and persistence

The cart is powered by Zustand and persisted with `localStorage` so the basket survives refreshes.

Each cart line stores:

- product ID
- name
- selected bottle size
- gift wrap choice
- unit price
- quantity
- product image

Cart actions include:

- add item
- increment or decrement quantity
- remove item
- calculate subtotal and total
- preserve cart state between sessions

Relevant files:

- `src/features/cart/store/cart.store.ts`
- `src/features/cart/hooks/useCart.ts`
- `src/features/cart/components/CartPage.tsx`
- `src/features/cart/components/CartItem.tsx`
- `src/features/cart/components/CartSummary.tsx`

### 4. Guest checkout via WhatsApp

The checkout flow is guest-only and does not require account creation or payment integration.

Checkout form fields:

- Full Name (required)
- Phone Number (required)
- Delivery Address (required)
- Order / Gift Note (optional)

The app builds a prefilled WhatsApp message containing:

- customer information
- delivery address
- note message
- ordered items and size variants
- gift wrap status
- final total

It then opens a WhatsApp link in the format:

```text
https://wa.me/<merchant-phone>?text=<encoded-message>
```

Relevant files:

- `src/features/checkout/components/CheckoutForm.tsx`
- `src/features/checkout/utils/whatsapp.utils.ts`
- `src/features/checkout/types/checkout.types.ts`

## Environment Configuration

Create a `.env.local` file from the example file (if present) and configure the merchant phone used for checkout.

```bash
cp .env.example .env.local
```

Available variables:

```env
NEXT_PUBLIC_WHATSAPP_PHONE=+201000000000
NEXT_PUBLIC_USE_MOCK_API=true
NEXT_PUBLIC_API_BASE_URL=
```

Notes:

- `NEXT_PUBLIC_WHATSAPP_PHONE` is used as the default WhatsApp merchant number in the checkout flow.
- The storefront runs with mock product data by default and does not require a backend service.

## Local Setup

### Prerequisites

- Node.js 20+
- npm or pnpm

### Install dependencies

```bash
npm install
```

or

```bash
pnpm install
```

### Run locally

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

The app redirects from `/` to `/products`.

## Available Scripts

```bash
npm run dev
npm run build
npm run start
npm run typecheck
npm run test
npm run lint
npm run test:e2e
```

## Business Rules and Constraints

- No user accounts or authentication
- No online payment integration
- All order handling is completed manually through WhatsApp
- Checkout is designed for guest customers only

## Notes on Architecture

The codebase is intentionally organized by feature to keep responsibilities bounded and reduce merge conflicts. Shared primitives are kept minimal and centralized only where truly reusable.

This keeps feature work isolated in domains such as:

- `products`
- `cart`
- `checkout`

while `app/` acts mostly as thin route composition.

## License

This project is for educational/demo purposes.
