-- =====================================================================
-- RakanPay Web — Skema awal (Fase 3)
-- Konvensi: snake_case, uuid default gen_random_uuid(), timestamptz,
-- slug unik, soft-delete via deleted_at. RLS aktif di semua tabel.
-- Lihat docs/arsitektur.md §4–§5 & docs/security.md.
-- =====================================================================

create extension if not exists "pgcrypto";

-- ---------- Trigger util: updated_at ----------
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- ============================ PRODUCTS ============================
create table if not exists public.products (
  id          uuid primary key default gen_random_uuid(),
  icon        text not null default 'wallet',
  title       text not null,
  slug        text not null unique,
  category    text not null,
  excerpt     text not null default '',
  tagline     text not null default '',
  features    jsonb not null default '[]'::jsonb,
  steps       jsonb not null default '[]'::jsonb,
  highlights  jsonb not null default '[]'::jsonb,
  image_path  text,
  sort_order  int  not null default 0,
  is_active   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  deleted_at  timestamptz
);
create index if not exists products_active_idx on public.products (is_active, sort_order);
create trigger products_updated before update on public.products
  for each row execute function public.set_updated_at();

-- ============================= NEWS ==============================
create table if not exists public.news (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  title         text not null,
  excerpt       text not null default '',
  category      text not null,
  cover         text not null default 'wallet',
  author        text not null default 'Tim RakanPay',
  read_minutes  int  not null default 3,
  content       jsonb not null default '[]'::jsonb,
  thumbnail_path text,
  status        text not null default 'draft' check (status in ('draft','published')),
  published_at  timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  deleted_at    timestamptz
);
create index if not exists news_public_idx on public.news (status, published_at desc);
create trigger news_updated before update on public.news
  for each row execute function public.set_updated_at();

-- ============================ PROMOS =============================
create table if not exists public.promos (
  id           uuid primary key default gen_random_uuid(),
  slug         text not null unique,
  title        text not null,
  description  text not null default '',
  tag          text not null default '',
  code         text,
  long_desc    text not null default '',
  mechanism    jsonb not null default '[]'::jsonb,
  terms        jsonb not null default '[]'::jsonb,
  banner_path  text,
  starts_at    date not null default current_date,
  ends_at      date,
  status       text not null default 'draft' check (status in ('draft','published')),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  deleted_at   timestamptz
);
create index if not exists promos_public_idx on public.promos (status, ends_at);
create trigger promos_updated before update on public.promos
  for each row execute function public.set_updated_at();

-- ======================= CONTACT MESSAGES ========================
create table if not exists public.contact_messages (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  whatsapp    text not null,
  email       text,
  message     text not null,
  status      text not null default 'new' check (status in ('new','read','done')),
  ip          text,
  user_agent  text,
  created_at  timestamptz not null default now()
);
create index if not exists contact_created_idx on public.contact_messages (created_at desc);

-- ========================= SITE SETTINGS =========================
create table if not exists public.site_settings (
  id              int primary key default 1 check (id = 1),
  play_store_url  text not null default '',
  whatsapp        text not null default '',
  whatsapp_display text not null default '',
  telegram        text not null default '',
  email           text not null default '',
  address         text not null default '',
  map_lat         numeric,
  map_lng         numeric,
  about_content   text not null default '',
  social_proof    jsonb not null default '{}'::jsonb,
  updated_at      timestamptz not null default now()
);
create trigger settings_updated before update on public.site_settings
  for each row execute function public.set_updated_at();

-- =====================================================================
-- ROW LEVEL SECURITY
-- Publik (anon) hanya boleh SELECT baris "tampil publik". Tulis hanya untuk
-- user terautentikasi (= satu akun admin, registrasi publik dimatikan).
-- =====================================================================
alter table public.products         enable row level security;
alter table public.news             enable row level security;
alter table public.promos           enable row level security;
alter table public.contact_messages enable row level security;
alter table public.site_settings    enable row level security;

-- Produk
create policy "products public read" on public.products
  for select using (is_active = true and deleted_at is null);
create policy "products admin all" on public.products
  for all using (auth.uid() is not null) with check (auth.uid() is not null);

-- Berita: hanya published, sudah terbit, belum dihapus
create policy "news public read" on public.news
  for select using (status = 'published' and published_at is not null
    and published_at <= now() and deleted_at is null);
create policy "news admin all" on public.news
  for all using (auth.uid() is not null) with check (auth.uid() is not null);

-- Promo: published & belum kedaluwarsa (auto-hilang saat lewat ends_at)
create policy "promos public read" on public.promos
  for select using (status = 'published' and deleted_at is null
    and (ends_at is null or ends_at >= current_date));
create policy "promos admin all" on public.promos
  for all using (auth.uid() is not null) with check (auth.uid() is not null);

-- Kontak: TANPA baca publik. Insert dilakukan via service-role di server.
create policy "contact admin read" on public.contact_messages
  for select using (auth.uid() is not null);
create policy "contact admin update" on public.contact_messages
  for update using (auth.uid() is not null) with check (auth.uid() is not null);
create policy "contact admin delete" on public.contact_messages
  for delete using (auth.uid() is not null);

-- Pengaturan: baca publik, tulis admin
create policy "settings public read" on public.site_settings
  for select using (true);
create policy "settings admin write" on public.site_settings
  for all using (auth.uid() is not null) with check (auth.uid() is not null);

-- =====================================================================
-- STORAGE — bucket media (baca publik, tulis authenticated)
-- =====================================================================
insert into storage.buckets (id, name, public)
  values ('media', 'media', true)
  on conflict (id) do nothing;

create policy "media public read" on storage.objects
  for select using (bucket_id = 'media');
create policy "media admin insert" on storage.objects
  for insert with check (bucket_id = 'media' and auth.uid() is not null);
create policy "media admin update" on storage.objects
  for update using (bucket_id = 'media' and auth.uid() is not null);
create policy "media admin delete" on storage.objects
  for delete using (bucket_id = 'media' and auth.uid() is not null);
