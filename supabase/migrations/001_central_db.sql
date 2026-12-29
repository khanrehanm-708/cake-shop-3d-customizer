-- Migration: central database support for product management, images, settings, etc.
-- Run in Supabase SQL editor.

-- Ensure admin_users exists before admin_images references it.
create table if not exists public.admin_users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  role text not null default 'admin',
  created_at timestamptz default now()
);

create table if not exists public.admin_images (
  id uuid primary key default uuid_generate_v4(),
  file_name text not null,
  storage_path text not null,
  public_url text not null,
  upload_date timestamptz default now(),
  file_size int,
  image_type text default 'product',
  uploaded_by uuid references public.admin_users(id)
);

create table if not exists public.coupons (
  id uuid primary key default uuid_generate_v4(),
  code text not null unique,
  discount_type text not null default 'percent',
  discount_value numeric(10,2) not null default 0,
  min_order numeric(10,2) default 0,
  max_uses int,
  used_count int default 0,
  active boolean default true,
  expires_at timestamptz,
  created_at timestamptz default now()
);

alter table public.admin_images enable row level security;
alter table public.coupons enable row level security;

create policy if not exists "admin all admin_images" on public.admin_images for all
  using (exists (select 1 from public.admin_users where id = auth.uid()))
  with check (exists (select 1 from public.admin_users where id = auth.uid()));

create policy if not exists "public read coupons" on public.coupons for select using (active = true);
create policy if not exists "admin all coupons" on public.coupons for all
  using (exists (select 1 from public.admin_users where id = auth.uid()))
  with check (exists (select 1 from public.admin_users where id = auth.uid()));
