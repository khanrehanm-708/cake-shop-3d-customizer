# Development Progress — Alisha Home Baker

## Architecture decision (Phase 1)

**Selected backend: Supabase** (Postgres + Auth + Storage + Row Level Security).

Reasons:
- Single managed service covering DB, auth, storage, and RLS — avoids stitching multiple providers.
- Free tier sufficient for a small bakery; scales on demand.
- Official `@supabase/supabase-js` client works directly in a Vite SPA; no custom server needed for V1.
- RLS policies enforce authorization at the database level, so the anon key can safely ship in frontend code.
- Service role key stays server-side only (never in frontend).

Required from you (before Phase 2 goes live):
1. Create a Supabase project at https://supabase.com (free tier).
2. In Project Settings → API, copy `Project URL` and `anon public` key.
3. Add them to a local `.env` file as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (see `.env.example`).
4. Create an admin user in Supabase Auth (email+password) — credentials you choose.
5. (Phase 2) Create a Storage bucket `product-images` (public) for image uploads.

Until credentials are provided, the app keeps working from the existing hardcoded `src/data/products.js` and localStorage admin — no breakage.

## Phase 1 — Backend foundation (in progress)

- [x] Read audit.md and inspected codebase
- [x] Chose backend (Supabase) and documented setup
- [x] Install @supabase/supabase-js
- [x] Create Supabase client module (env-driven, graceful fallback)
- [x] Create database schema SQL (products, categories, settings, orders, etc.)
- [x] Create data-access layer with fallback to hardcoded data
- [x] Wire Menu to data layer (loading + availability handling)
- [x] Wire Home to data layer (products/categories/testimonials)
- [x] Add /product/:id route + ProductDetail page
- [x] Run build (passed)
- [x] Cart checkout persists orders via createOrder (Supabase or local fallback)
- [x] Order confirmation UI shows Pending Confirmation + WhatsApp confirm link
- [x] Complete e-commerce ordering and order management phase
  - Cart with add/increase/decrease/remove, variant/add-on display, totals, delivery charges
  - Checkout form with customer, address, PIN, city, delivery date/slot, special instructions
  - Validation of required fields and phone/PIN formats
  - Order creation with unique reference, Pending Confirmation status, customer and delivery details
  - Duplicate submission prevention
  - WhatsApp integration with prefilled order message using Supabase business settings
  - Admin order management with search, filter, status updates, internal notes, payment tracking
  - Build verified: passed
- [x] Admin dashboard now loads products/categories/testimonials/orders from Supabase-backed data layer
- [x] Admin product saves and order status updates sync to Supabase when configured
- [x] Admin image upload to Supabase Storage + full CRUD persistence
  - ImageUploadTab component with file upload, gallery, delete functionality
  - uploadImage/deleteImage/listImages functions in data.js
  - saveImagesToDb/deleteImagesFromDb for admin_images table persistence
  - Replaced localStorage saveImages with database-backed persistence
  - Build verified: passed
- [x] Central database integration (Phase: Product Management)
  - SQL migration file: supabase/migrations/001_central_db.sql
  - admin_images, coupons tables added with RLS policies
  - Products, categories, variants, settings, orders, testimonials, banners, home_content, faqs already in schema.sql
  - Admin dashboard already wired to Supabase-backed data layer for products, categories, testimonials, orders, images
  - Customer-facing Menu and Home pages load dynamically from Supabase with fallback to local data
  - Build verified: passed

## Files created/modified
- (pending)

## Credentials needed from you
- Supabase project URL + anon key (see above). Nothing else blocks Phase 1.
