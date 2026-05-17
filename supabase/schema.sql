-- Luzea Hair Salon Template
-- Optional Supabase schema for future production usage.

create extension if not exists "pgcrypto";

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text not null,
  price_from numeric(10, 2) not null,
  duration text,
  is_featured boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  service text not null,
  specialist text,
  preferred_date text,
  preferred_time text,
  message text,
  status text not null default 'new' check (status in ('new', 'confirmed', 'completed', 'cancelled')),
  created_at timestamptz not null default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  client_name text not null,
  area text,
  quote text not null,
  rating integer not null default 5 check (rating between 1 and 5),
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.gallery_images (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  alt text not null,
  image_url text not null,
  category text,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.settings (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.services enable row level security;
alter table public.appointments enable row level security;
alter table public.testimonials enable row level security;
alter table public.gallery_images enable row level security;
alter table public.settings enable row level security;

create policy "Public can read published services"
  on public.services for select
  using (true);

create policy "Public can create appointments"
  on public.appointments for insert
  with check (
    length(full_name) between 2 and 90
    and length(phone) between 9 and 24
    and length(service) between 1 and 80
  );

create policy "Public can read published testimonials"
  on public.testimonials for select
  using (is_published = true);

create policy "Public can read published gallery"
  on public.gallery_images for select
  using (is_published = true);

create policy "Public can read settings"
  on public.settings for select
  using (true);

-- Admin policies should be added when Supabase Auth is connected.
-- Recommended pattern:
-- 1. Create public.profiles with role = 'admin'
-- 2. Restrict update/delete/select private tables to authenticated admin users
-- 3. Never expose service role keys to the browser
