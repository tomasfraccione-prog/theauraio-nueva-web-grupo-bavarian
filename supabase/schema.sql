-- Esquema inicial para Supabase (Postgres). Lo usa el backoffice para cargar
-- stock y el front para leerlo. Se aplica en la etapa del backoffice.

create type vehicle_condition as enum ('0km', 'usado');
create type vehicle_fuel as enum ('nafta', 'diesel', 'hibrido', 'electrico');
create type vehicle_transmission as enum ('automatica', 'manual');
create type vehicle_status as enum ('borrador', 'publicado', 'reservado', 'vendido');
create type price_currency as enum ('USD', 'ARS');

create table brands (
  slug         text primary key,
  name         text not null,
  dealer_name  text not null,          -- "Honda Bavarian", "Hyundai Guini"...
  accent       text not null,
  on_accent    text not null default '#FFFFFF',
  instagram    text,
  hero_image   text,
  tagline      text,
  sort_order   int not null default 0,
  active       boolean not null default true
);

create table branches (
  id          text primary key,
  name        text not null,
  brand_slug  text references brands(slug),
  kind        text not null check (kind in ('ventas', 'postventa')),
  street      text not null,
  zone        text not null,
  services    text[] default '{}',
  active      boolean not null default true
);

create table categories (
  slug  text primary key,
  name  text not null,
  sort_order int not null default 0
);

create table vehicles (
  id            bigint generated always as identity primary key,
  slug          text unique not null,
  condition     vehicle_condition not null,
  make          text not null,                       -- marca del vehículo (usados: cualquiera)
  brand_slug    text references brands(slug),        -- si es marca oficial del grupo
  model         text not null,
  version       text not null default '',
  year          int not null check (year between 1980 and 2100),
  km            int not null default 0 check (km >= 0),
  price         numeric(14,2),                       -- null = "Consultá precio"
  currency      price_currency,
  fuel          vehicle_fuel not null,
  transmission  vehicle_transmission not null,
  category      text not null references categories(slug),
  color         text,
  branch_id     text not null references branches(id),
  featured      boolean not null default false,
  financeable   boolean not null default true,
  status        vehicle_status not null default 'borrador',
  specs         jsonb not null default '{}',
  equipment     text[] not null default '{}',
  description   text not null default '',
  published_at  timestamptz,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  constraint price_has_currency check ((price is null) = (currency is null))
);

create index vehicles_listing_idx on vehicles (status, condition, brand_slug, category);

create table vehicle_photos (
  id          bigint generated always as identity primary key,
  vehicle_id  bigint not null references vehicles(id) on delete cascade,
  path        text not null,      -- ruta en el bucket "vehiculos" de Supabase Storage
  sort_order  int not null default 0
);

create table leads (
  id          bigint generated always as identity primary key,
  name        text not null,
  phone       text not null,
  brand_slug  text references brands(slug),
  vehicle_id  bigint references vehicles(id),
  source      text not null default 'web',
  created_at  timestamptz not null default now()
);

-- Seguridad: el público solo lee stock publicado o reservado y puede crear leads.
alter table brands enable row level security;
alter table branches enable row level security;
alter table categories enable row level security;
alter table vehicles enable row level security;
alter table vehicle_photos enable row level security;
alter table leads enable row level security;

create policy "lectura pública" on brands for select using (active);
create policy "lectura pública" on branches for select using (active);
create policy "lectura pública" on categories for select using (true);
create policy "stock visible" on vehicles for select using (status in ('publicado', 'reservado'));
create policy "fotos de stock visible" on vehicle_photos for select
  using (exists (select 1 from vehicles v where v.id = vehicle_id and v.status in ('publicado', 'reservado')));
create policy "crear leads" on leads for insert with check (true);
-- Las políticas de escritura para el equipo del backoffice se agregan con la autenticación.
