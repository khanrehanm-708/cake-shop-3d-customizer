# Technical Audit — Alisha Home Baker Cake Shop

**Date:** 2026-12-29
**Repo:** `E:/cake-shop-3d-customizer/cake-shop` (branch `main`, commit `3839dab`)
**Scope:** Frontend SPA only. No backend, no database, no server API.

## 1. Existing architecture

- **Stack:** Vite 5 + React 18 (JSX, no TypeScript), React Router 6, Tailwind 3, Framer Motion 11, Three.js 0.180, Lucide icons. No backend dependencies, no database driver, no auth library.
- **Entry:** `src/main.jsx` → `BrowserRouter` + `CartProvider` → `App.jsx`. Routes: `/`, `/menu`, `/custom-cake`, `/cart`, `/contact`, `/admin`.
- **Data sources:** `src/data/products.js` (hardcoded array), `src/context/CartContext.jsx` (localStorage-backed cart), AdminDashboard reads/writes `localStorage` via `getFromStorage`/`saveToStorage`.
- **Build/deploy:** Static SPA. `npm run build` → `dist/`. Vercel config (commit `84c208f`). No `vercel.json` in repo; SPA fallback likely handled by Vercel default.
- **Styling:** Tailwind with custom brand palette; index.css for globals. Fonts: Outfit / Playfair Display / Inter via Google Fonts.

## 2. Current feature status

### Working (functional)
- Home page (750 lines) — hero, sections, testimonials-driven UI.
- Menu page — product grid from hardcoded `products`, category filter, sort.
- Cart — add/remove/qty, localStorage persistence, totals.
- Contact page.
- Custom cake builder — full 3D Three.js simulator: shape/size/tier/flavor/frosting/color/decorations/message, pricing, undo/redo, image upload reference (local data URL), add to cart.
- Admin dashboard (1358 lines) — login gate, tabs: overview, products, categories, cake options, home content, banners, testimonials, orders, settings. All CRUD writes to localStorage and dispatches `storage` event.

### Dummy / placeholder
- Admin auth: hardcoded credentials (`ADMIN_CREDENTIALS.email/password`), token `'admin-token'` in localStorage. No server, no hashing, no session expiry, no RBAC.
- Orders: seeded `defaultOrders` (3 fake orders). No real order creation from cart/checkout.
- Products/categories: seeded empty; admin can add, but data lives in visitor's localStorage only — not shared across devices/browsers.
- Images: external Unsplash URLs; no upload pipeline, no persistent storage.
- Home content, banners, testimonials, cake options: localStorage only.
- No checkout flow, no payment, no delivery slot/PIN, no customer accounts.

## 3. Broken / incomplete features

- **No backend at all** — entire app is static frontend. Admin changes are per-browser localStorage; they never reach other users or the live site. This is the single biggest gap vs. target.
- **No checkout** — Cart has no "checkout" route or order submission. `handleAddToCart` in CustomCakeBuilder adds to cart but there's no payment/delivery flow.
- **No search** on Menu (only category filter + sort).
- **No product detail page** — Menu shows cards only; no `/product/:id` route.
- **No variants/add-ons/stock** — product model is flat (price, image, tags). No weight/flavour options per product.
- **No delivery date/slot/PIN** — absent entirely.
- **No customer accounts / guest checkout / order tracking** — absent.
- **No About/FAQ/policy pages** — absent (only Home, Menu, CustomCake, Cart, Contact, Admin).
- **Custom cake upload reference** stores base64 in cart item (localStorage) — works locally but bloats storage; acceptable for now per security note (kept local).
- **Admin "settings"** (delivery charges, PIN codes, slots, business info) — UI exists but persisted only to that browser's localStorage.

## 4. Database & backend assessment

- **None.** No server, no API, no DB. Persistence = `localStorage`. Cross-device/cross-user data is impossible. Admin edits on one browser don't propagate.
- Image storage = hotlinked Unsplash URLs + inline SVG assets in `public/`. No upload endpoint.

## 5. Admin panel assessment

- UI is extensive and reasonably polished (1358 lines): product/category CRUD, cake options, home content, banners, testimonials, orders view, settings. But:
  - No authentication security (plaintext creds in bundle, client-side gate).
  - No server validation of prices/orders.
  - No role-based permissions.
  - No audit log, no image upload, no stock management, no coupons, no FAQ management.
  - Data not persistent/shared.

## 6. Recommended improvements (high level)

1. Introduce a backend (keep minimal): Node/Express or serverless functions (Vercel) + a hosted DB (Postgres/Supabase or Firebase). Given Vercel deploy, Vercel Serverless Functions + a managed Postgres (e.g., Neon/Supabase) is the lowest-friction path and avoids new infra.
2. Move all admin data + products + orders to DB; keep frontend calling REST/JSON API.
3. Secure admin auth: server-side session/JWT, hashed passwords, env-stored secrets, role check.
4. Persistent image storage: Cloudinary/S3/R2 with signed uploads; store URLs in DB.
5. Add checkout, delivery slot/PIN, order creation, order tracking.
6. Add product detail, search, variants, add-ons, stock.
7. Add customer accounts (optional/guest-first).
8. Content pages: About, FAQ, policies.

## 7. Phased implementation plan (awaiting approval)

**Phase 0 — Audit & baseline (done).** No code changes.

**Phase 1 — Backend foundation (no UI changes yet)**
- Choose backend: Vercel serverless functions + Neon/Supabase Postgres.
- Schema: products, categories, variants, add-ons, cake_options, home_content, banners, testimonials, faqs, orders, customers, settings, users/admins.
- Seed DB from `src/data/products.js`.
- Replace hardcoded product import with API fetch (keep fallback).

**Phase 2 — Admin auth & data migration**
- Server-side admin login, JWT in httpOnly cookie, role check.
- Admin CRUD → API → DB. Remove localStorage as source of truth (keep as cache only).
- Image upload to R2/Cloudinary.

**Phase 3 — Storefront commerce**
- Product detail page, search, filter, sort.
- Variants/add-ons/stock display.
- Cart already works; wire to server-side price validation.

**Phase 4 — Checkout & orders**
- Checkout form, delivery date/slot/PIN, delivery charges.
- Order creation + confirmation + tracking page.
- Guest checkout + optional customer account.

**Phase 5 — Content & CMS completeness**
- Homepage banners/sections editable (already UI; wire to DB).
- Testimonials, FAQs, offers/coupons, business settings.
- About/Contact/FAQ/policy pages.

**Phase 6 — Hardening**
- Security review, input validation, rate limiting, error states, responsive polish, performance.

### Explicitly out of scope (per new priority)
- 3D cake simulator enhancements and AI cake generation are on hold. Keep existing custom cake enquiry (with image upload) as-is; no new investment.

---

**Awaiting your approval before any implementation.** No files have been modified.
