# AGENTS.md

This document provides an overview of the NFBTM™ project for developers and AI agents working on this codebase.

## Project Overview

NFBTM™ (No Friends But The Mountains) is a Kurdish heritage streetwear brand storefront. All UI is in a single component file. Built with TanStack Start and deployed on Netlify.

## Key Directories

```
src/
  components/
    NFBTMApp.tsx      # Entire application — all pages, cart, components
  routes/
    __root.tsx        # HTML shell: <html>, <head> (fonts, meta), <body>
    index.tsx         # Root route — renders NFBTMApp
  styles.css          # Minimal global reset
  router.tsx          # Router instantiation
```

## Component Structure (NFBTMApp.tsx)

- **Design tokens** — `colors` object at top; all colors referenced here
- **Data** — `collections[]` and `products[]` arrays (static, no database)
- **CartProvider / useCart** — React context + useReducer for in-memory cart state
- **Shared styles** — `S` object with font-family/size shortcuts (inline styles throughout)
- **Panel** — placeholder garment preview (gradient + grid texture)
- **ProductCard** — 3D flip card (hover reveals back panel) with add-to-cart
- **CartDrawer** — animated slide-in cart sidebar
- **Header** — fixed nav with scroll-aware background blur
- **Home / Shop / About** — full page components
- **Footer** — newsletter + navigation
- **App (default export)** — `page` string state drives which page renders

## Non-Obvious Decisions

- Internal navigation uses React state (`page`), not URL routing — TanStack Router only provides the HTML shell
- Product card gradients use comma-separated strings (`fg`, `bg2`) split at render time — avoids nested objects in the flat product array
- `Panel` renders placeholder art boxes; replace with `<img>` tags when photography is available
- Cart is in-memory only; use Netlify Blobs or localStorage for persistence
- Shop filter hides collection sections via `.filter()` — all products remain rendered when "All" is active

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| UI Components | Radix UI + custom components |
| Content | Content Collections (type-safe markdown) |
| AI | TanStack AI with multi-provider support |
| Language | TypeScript 5.7 (strict mode) |
| Deployment | Netlify |

## Directory Structure

```
├── public
│   ├── favicon.ico
│   ├── logo.png
│   ├── tanstack-circle-logo.png
│   └── tanstack-word-logo-white.svg  # TanStack wordmark logo (white) used in header/nav.
├── src
│   ├── components
│   │   ├── BuyButton.tsx  # Stripe checkout button component.
│   │   ├── Header.tsx  # Header with nav.
│   │   ├── HeaderNav.tsx  # Navigation sidebar template: mobile menu, Home link, add-on routes; EJS-driven for dynamic route generation.
│   │   ├── ProductAIAssistant.tsx  # AI shopping assistant component.
│   │   └── ProductRecommendation.tsx  # Product recommendation card display.
│   ├── data
│   │   └── products.ts  # Product catalog data.
│   ├── lib
│   │   ├── product-ai-hook.ts  # useProductChat hook for /api/product-chat.
│   │   ├── product-tools.ts  # AI tools: getProducts, recommendProduct.
│   │   └── stripe.server.ts  # Stripe server utilities for checkout.
│   ├── routes
│   │   ├── checkout
│   │   │   ├── cancel.tsx  # Stripe checkout cancel page.
│   │   │   └── success.tsx  # Stripe checkout success page.
│   │   ├── products
│   │   │   └── $productId.tsx  # Product detail page with BuyButton, recommendation.
│   │   ├── __root.tsx  # Root layout: Header, styles.
│   │   ├── api.product-chat.ts  # POST handler for product AI chat.
│   │   └── index.tsx  # Product catalog home with ProductAIAssistant.
│   ├── store
│   │   └── product-assistant.ts  # Zustand store for assistant open state.
│   ├── router.tsx  # TanStack Router setup: creates router from generated routeTree with scroll restoration.
│   └── styles.css  # Global styles: Tailwind, prose.
├── .gitignore  # Template for .gitignore: node_modules, dist, .env, .netlify, .tanstack, etc.
├── AGENTS.md  # This document provides an overview of the project structure for developers and AI agents working on this codebase.
├── netlify.toml  # Netlify deployment config: build command (vite build), publish directory (dist/client), and dev server settings (port 8888, target 3000).
├── package.json  # Project manifest with TanStack Start, React 19, Vite 7, Tailwind CSS 4, and Netlify plugin dependencies; defines dev and build scripts.
├── pnpm-lock.yaml
├── tsconfig.json  # TypeScript config: ES2022 target, strict mode, @/* path alias for src/*, bundler module resolution.
└── vite.config.ts  # Vite config template: TanStack Start, React, Tailwind, Netlify plugin, and optional add-on integrations; processed by EJS.
```

## Key Concepts

### File-Based Routing (TanStack Router)

Routes are defined by files in `src/routes/`:

- `__root.tsx` - Root layout wrapping all pages
- `index.tsx` - Route for `/`
- `api.*.ts` - Server API endpoints (e.g., `api.resume-chat.ts` → `/api/resume-chat`)

### Component Architecture

**UI Primitives** (`src/components/ui/`):
- Radix UI-based, Tailwind-styled
- Card, Badge, Checkbox, Separator, HoverCard

**Feature Components** (`src/components/`):
- Header, HeaderNav, ResumeAssistant

## Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite plugins: TanStack Start, Netlify, Tailwind, Content Collections |
| `tsconfig.json` | TypeScript config with `@/*` path alias for `src/*` |
| `netlify.toml` | Build command, output directory, dev server settings |
| `content-collections.ts` | Zod schemas for jobs and education frontmatter |
| `styles.css` | Tailwind imports + CSS custom properties (oklch colors) |

## Development Commands

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run preview  # Preview production build
```

## Conventions

### Naming
- Components: PascalCase
- Utilities/hooks: camelCase
- Routes: kebab-case files

### Styling
- Tailwind CSS utility classes
- `cn()` helper for conditional class merging
- CSS variables for theme tokens in `styles.css`

### TypeScript
- Strict mode enabled
- Import paths use `@/` alias
- Zod for runtime validation
- Type-only imports with `type` keyword

### State Management
- React hooks for local state
- Zustand if you need it for global state
### Ecommerce Integration

Ecommerce site with Stripe checkout and AI shopping assistant.

**Stripe checkout:**
- `createCheckoutSession` server function in `src/lib/stripe.server.ts`
- BuyButton component redirects to Stripe Checkout
- Routes: `/checkout/success`, `/checkout/cancel`

**AI tools available:**
- `getProducts` - Get all products from catalog
- `recommendProduct` - Display product recommendation card (MUST use for recommendations; do not write recommendations manually)

**Dependencies:** stripe, @tanstack/ai, streamdown

## Environment Variables

```
STRIPE_SECRET_KEY=...  # Required for checkout
```

For AI assistant: ANTHROPIC_API_KEY, OPENAI_API_KEY, GEMINI_API_KEY, or OLLAMA_BASE_URL (same as ai add-on).

## Application Name

This starter uses "Application Name" as a placeholder throughout the UI and metadata. Replace it with the user's desired application name in the following locations:

### UI Components
- `src/components/Header.tsx` — app name displayed in the header
- `src/components/HeaderNav.tsx` — app name in the mobile navigation header

### SEO Metadata
- `src/routes/__root.tsx` — the `title` field in the `head()` configuration

Search for all occurrences of "Application Name" in the `src/` directory and replace with the user's application name.
