-- BetShelf marketplace schema (Supabase / PostgreSQL)
-- Apply only after creating a Supabase project and reviewing local legal requirements.

create extension if not exists pgcrypto;

create type public.account_role as enum ('customer', 'provider', 'admin');
create type public.listing_status as enum ('draft', 'pending_review', 'published', 'rejected', 'archived');
create type public.order_status as enum ('pending_payment', 'paid', 'fulfilled', 'refunded', 'cancelled');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 2 and 60),
  role public.account_role not null default 'customer',
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.provider_profiles (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  public_name text not null check (char_length(public_name) between 2 and 60),
  bio text not null default '' check (char_length(bio) <= 800),
  verification_status text not null default 'unverified' check (verification_status in ('unverified','pending','verified','rejected')),
  created_at timestamptz not null default now()
);

create table public.listings (
  id uuid primary key default gen_random_uuid(),
  provider_id uuid not null references public.profiles(id) on delete restrict,
  title text not null check (char_length(title) between 5 and 90),
  sport text not null,
  competition text not null,
  selection_count integer not null check (selection_count between 1 and 30),
  displayed_odds numeric(10,2) check (displayed_odds is null or displayed_odds > 1),
  price_minor integer not null check (price_minor > 0),
  currency char(3) not null default 'GHS',
  description text not null check (char_length(description) between 20 and 1200),
  status public.listing_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Sensitive code is kept separate from public listing metadata.
create table public.listing_secrets (
  listing_id uuid primary key references public.listings(id) on delete cascade,
  encrypted_payload text not null,
  created_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references public.profiles(id) on delete set null,
  listing_id uuid not null references public.listings(id) on delete restrict,
  provider_id uuid not null references public.profiles(id) on delete restrict,
  amount_minor integer not null check (amount_minor > 0),
  currency char(3) not null default 'GHS',
  status public.order_status not null default 'pending_payment',
  payment_reference text unique,
  paid_at timestamptz,
  fulfilled_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null unique references public.orders(id) on delete cascade,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  provider_id uuid not null references public.profiles(id) on delete cascade,
  rating smallint not null check (rating between 1 and 5),
  body text not null default '' check (char_length(body) <= 600),
  created_at timestamptz not null default now()
);

create index listings_public_browse_idx on public.listings(status, sport, created_at desc);
create index listings_provider_idx on public.listings(provider_id, created_at desc);
create index orders_customer_idx on public.orders(customer_id, created_at desc);
create index orders_provider_idx on public.orders(provider_id, created_at desc);

alter table public.profiles enable row level security;
alter table public.provider_profiles enable row level security;
alter table public.listings enable row level security;
alter table public.listing_secrets enable row level security;
alter table public.orders enable row level security;
alter table public.reviews enable row level security;

-- Public visitors may read published listing metadata only.
create policy "Published listings are public" on public.listings
for select using (status = 'published');

-- Authenticated providers may read and manage only their own listings.
create policy "Providers read own listings" on public.listings
for select to authenticated using (provider_id = auth.uid());

create policy "Providers create own drafts" on public.listings
for insert to authenticated with check (provider_id = auth.uid());

create policy "Providers update own drafts" on public.listings
for update to authenticated using (provider_id = auth.uid() and status in ('draft','rejected'))
with check (provider_id = auth.uid() and status in ('draft','rejected'));

create policy "Users read own profile" on public.profiles
for select to authenticated using (id = auth.uid());

create policy "Users update own profile" on public.profiles
for update to authenticated using (id = auth.uid()) with check (id = auth.uid());

create policy "Provider profile is public" on public.provider_profiles
for select using (true);

create policy "Provider manages own profile" on public.provider_profiles
for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- No client-facing policy is granted for listing_secrets.
-- Payment confirmation, secret access, order fulfilment and review eligibility
-- must be implemented in trusted server-side functions after webhook verification.
