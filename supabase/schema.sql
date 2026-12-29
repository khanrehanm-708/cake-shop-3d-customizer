-- Alisha Home Baker — database schema (run in Supabase SQL editor)
-- Safe to re-run: uses IF NOT EXISTS / CREATE OR REPLACE where possible.

create extension if not exists "uuid-ossp";

-- ---------- categories ----------
create table if not exists public.categories (
  id uuid primary key default uuid_generate_v4(),
  name text not null unique,
  slug text not null unique,
  image text,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- ---------- products ----------
create table if not exists public.products (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  category_id uuid references public.categories(id) on delete set null,
  description text,
  price numeric(10,2) not null default 0,
  image text,
  rating numeric(2,1) default 0,
  reviews int default 0,
  tags text[] default '{}',
  available boolean default true,
  stock int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ---------- product variants (weight/flavour/add-ons) ----------
create table if not exists public.product_variants (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid not null references public.products(id) on delete cascade,
  label text not null,          -- e.g. "1 kg", "Chocolate"
  variant_type text not null,   -- 'weight' | 'flavour' | 'addon'
  price_delta numeric(10,2) default 0,
  available boolean default true
);

-- ---------- site settings (single row) ----------
create table if not exists public.site_settings (
  id int primary key default 1,
  business_name text,
  phone text,
  whatsapp text,
  email text,
  address text,
  delivery_charge numeric(10,2) default 0,
  min_order_amount numeric(10,2) default 0,
  serviceable_pins text[] default '{}',
  delivery_slots text[] default '{}',
  prep_time_hours int default 24,
  social jsonb default '{}',
  updated_at timestamptz default now(),
  constraint single_row check (id = 1)
);

-- ---------- orders ----------
create table if not exists public.orders (
  id uuid primary key default uuid_generate_v4(),
  reference text not null unique,
  customer_name text not null,
  customer_phone text not null,
  customer_email text,
  address text not null,
  delivery_date date,
  delivery_slot text,
  items jsonb not null,
  subtotal numeric(10,2) not null,
  delivery_charge numeric(10,2) default 0,
  total numeric(10,2) not null,
  status text not null default 'Pending Confirmation',
  notes text,
  payment_status text default 'unpaid',
  payment_method text default 'cod',
  internal_notes text,
  created_at timestamptz default now()
);

-- ---------- testimonials ----------
create table if not exists public.testimonials (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  text text not null,
  rating int default 5,
  product text,
  active boolean default true,
  created_at timestamptz default now()
);

-- ---------- banners ----------
create table if not exists public.banners (
  id uuid primary key default uuid_generate_v4(),
  title text,
  subtitle text,
  image text,
  link text,
  position text default 'hero',
  active boolean default true,
  sort_order int default 0
);

-- ---------- home content ----------
create table if not exists public.home_content (
  key text primary key,
  value jsonb not null
);

-- ---------- faqs ----------
create table if not exists public.faqs (
  id uuid primary key default uuid_generate_v4(),
  question text not null,
  answer text not null,
  sort_order int default 0,
  active boolean default true
);

-- ---------- admin_images ----------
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

-- ---------- admin users (managed via Supabase Auth; this maps roles) ----------
create table if not exists public.admin_users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  role text not null default 'admin',
  created_at timestamptz default now()
);

-- ---------- RLS ----------
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.site_settings enable row level security;
alter table public.orders enable row level security;
alter table public.testimonials enable row level security;
alter table public.banners enable row level security;
alter table public.home_content enable row level security;
alter table public.faqs enable row level security;
alter table public.admin_users enable row level security;

-- Public read for storefront
create policy if not exists "public read categories" on public.categories for select using (true);
create policy if not exists "public read products" on public.products for select using (true);
create policy if not exists "public read variants" on public.product_variants for select using (true);
create policy if not exists "public read settings" on public.site_settings for select using (true);
create policy if not exists "public read testimonials" on public.testimonials for select using (active = true);
create policy if not exists "public read banners" on public.banners for select using (active = true);
create policy if not exists "public read home_content" on public.home_content for select using (true);
create policy if not exists "public read faqs" on public.faqs for select using (active = true);

-- Anyone can create an order (guest checkout)
create policy if not exists "public insert orders" on public.orders for insert with check (true);

-- Admins (authenticated) can do everything
create policy if not exists "admin all categories" on public.categories for all
  using (exists (select 1 from public.admin_users where id = auth.uid())) with check (exists (select 1 from public.admin_users where id = auth.uid()));
create policy if not exists "admin all products" on public.products for all
  using (exists (select 1 from public.admin_users where id = auth.uid())) with check (exists (select 1 from public.admin_users where id = auth.uid()));
create policy if not exists "admin all variants" on public.product_variants for all
  using (exists (select 1 from public.admin_users where id = auth.uid())) with check (exists (select 1 from public.admin_users where id = auth.uid()));
create policy if not exists "admin all settings" on public.site_settings for all
  using (exists (select 1 from public.admin_users where id = auth.uid())) with check (exists (select 1 from public.admin_users where id = auth.uid()));
create policy if not exists "admin read orders" on public.orders for select
  using (exists (select 1 from public.admin_users where id = auth.uid()));
create policy if not exists "admin update orders" on public.orders for update
  using (exists (select 1 from public.admin_users where id = auth.uid()));
create policy if not exists "admin all testimonials" on public.testimonials for all
  using (exists (select 1 from public.admin_users where id = auth.uid())) with check (exists (select 1 from public.admin_users where id = auth.uid()));
create policy if not exists "admin all banners" on public.banners for all
  using (exists (select 1 from public.admin_users where id = auth.uid())) with check (exists (select 1 from public.admin_users where id = auth.uid()));
create policy if not exists "admin all home_content" on public.home_content for all
  using (exists (select 1 from public.admin_users where id = auth.uid())) with check (exists (select 1 from public.admin_users where id = auth.uid()));
create policy if not exists "admin all faqs" on public.faqs for all
  using (exists (select 1 from public.admin_users where id = auth.uid())) with check (exists (select 1 from public.admin_users where id = auth.uid()));
create policy if not exists "admin read self" on public.admin_users for select
  using (id = auth.uid());

-- seed single settings row
insert into public.site_settings (id) values (1) on conflict (id) do nothing;
