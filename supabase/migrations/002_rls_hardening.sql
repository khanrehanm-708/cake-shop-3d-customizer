-- Migration: RLS hardening for production (Alisha Home Baker)
-- Run in Supabase SQL editor AFTER 001_central_db.sql / schema.sql.
-- Security principles applied:
--   * RLS stays enabled on every table (never disabled).
--   * Public visitors read only published / public content.
--   * Only authenticated admins (rows in public.admin_users) can mutate data.
--   * Customers cannot read orders at all (guest checkout) -> they cannot read
--     other customers' orders and cannot see internal_notes. internal_notes is
--     admin-only by design: Postgres RLS is row-level, so any customer SELECT
--     policy on orders would also expose internal_notes. We therefore keep
--     order reads admin-only and add a customer_id column for future auth.
--   * product-images storage bucket: public read, admin-only write/delete.

-- ---------------------------------------------------------------------------
-- 1. products: public read gated on availability (only published products)
-- ---------------------------------------------------------------------------
drop policy if exists "public read products" on public.products;
create policy if not exists "public read products" on public.products for select
  using (available = true);

-- ---------------------------------------------------------------------------
-- 2. orders: customer_id column (nullable) for future customer auth.
--    No public/customer read policy exists on purpose (see header comment).
-- ---------------------------------------------------------------------------
alter table public.orders
  add column if not exists customer_id uuid references auth.users(id);

-- ---------------------------------------------------------------------------
-- 3. site_settings: public read kept for public-facing business details
--    (whatsapp, delivery charge, min order, address) that the storefront
--    requires. Mutations remain admin-only via "admin all settings".
-- ---------------------------------------------------------------------------
-- (No change needed: "public read settings" and "admin all settings" already
--  exist in schema.sql. Kept intentionally public because these are business
--  contact/delivery details shown to visitors.)

-- ---------------------------------------------------------------------------
-- 4. product-images storage bucket: public read, admin-only write/delete
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

create policy if not exists "public read product images" on storage.objects for select
  using (bucket_id = 'product-images');

create policy if not exists "admin insert product images" on storage.objects for insert
  with check (
    bucket_id = 'product-images'
    and exists (select 1 from public.admin_users where id = auth.uid())
  );

create policy if not exists "admin update product images" on storage.objects for update
  using (
    bucket_id = 'product-images'
    and exists (select 1 from public.admin_users where id = auth.uid())
  );

create policy if not exists "admin delete product images" on storage.objects for delete
  using (
    bucket_id = 'product-images'
    and exists (select 1 from public.admin_users where id = auth.uid())
  );
