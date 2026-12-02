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

create table public.provider_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references public.profiles(id) on delete cascade,
  public_name text not null check (char_length(public_name) between 2 and 60),
  bio text not null check (char_length(bio) between 20 and 800),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  reviewed_at timestamptz,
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

-- Create a basic profile automatically when a user signs up.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $function$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''), 'New member')
  );
  return new;
end;
$function$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- RLS helper: role changes must be performed by trusted admin/server code.
create or replace function public.is_provider()
returns boolean
language sql
stable
security definer
set search_path = ''
as $function$
select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'provider'
  );
$function$;

create index listings_public_browse_idx on public.listings(status, sport, created_at desc);
create index listings_provider_idx on public.listings(provider_id, created_at desc);
create index orders_customer_idx on public.orders(customer_id, created_at desc);
create index orders_provider_idx on public.orders(provider_id, created_at desc);

alter table public.profiles enable row level security;
alter table public.provider_profiles enable row level security;
alter table public.provider_applications enable row level security;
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
for insert to authenticated with check (provider_id = auth.uid() and public.is_provider() and status = 'draft');

create policy "Providers update own drafts" on public.listings
for update to authenticated using (provider_id = auth.uid() and public.is_provider() and status in ('draft','rejected'))
with check (provider_id = auth.uid() and public.is_provider() and status in ('draft','rejected'));

create policy "Providers read own provider profile" on public.provider_profiles
for select to authenticated using (user_id = auth.uid());

create policy "Customers read own orders" on public.orders
for select to authenticated using (customer_id = auth.uid());

create policy "Providers read orders for own listings" on public.orders
for select to authenticated using (provider_id = auth.uid() and public.is_provider());

create policy "Published reviews are public" on public.reviews
for select using (true);

create policy "Customers review fulfilled purchases" on public.reviews
for insert to authenticated with check (
  customer_id = auth.uid()
  and exists (
    select 1 from public.orders o
    where o.id = order_id
      and o.customer_id = auth.uid()
      and o.provider_id = provider_id
      and o.status = 'fulfilled'
  )
);

create policy "Users read own profile" on public.profiles
for select to authenticated using (id = auth.uid());

-- Profile role is intentionally not client-editable. Update display fields
-- through a server endpoint with an explicit column allow-list.
grant select on public.profiles to authenticated;


create policy "Members submit own provider application" on public.provider_applications
for insert to authenticated with check (user_id = auth.uid());

create policy "Members read own provider application" on public.provider_applications
for select to authenticated using (user_id = auth.uid());

create policy "Provider profile is public" on public.provider_profiles
for select using (true);

-- Provider profile creation and verification changes are performed only by
-- trusted admin/server workflows, never by a client-side self-service update.

-- No client-facing policy is granted for listing_secrets.
-- Clients cannot create or change orders or payment states. Trusted server code
-- must verify provider webhooks, mark orders paid, and release the encrypted
-- listing secret only to the purchaser after confirmed payment.
-- Provider role assignment and profile role changes are admin/server-only.
