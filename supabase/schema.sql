-- Esquema de Supabase (Postgres) para la web de Grupo Bavarian.
-- El backoffice (/admin) carga el stock y el sitio lo lee.
-- Orden: 1) este archivo, 2) supabase/seed.sql, 3) dar de alta al equipo (ver README).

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
  logo         text,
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

-- Equipo del backoffice --------------------------------------------------------
-- Solo los usuarios cargados en `staff` pueden editar. Desactivar el registro
-- público en Supabase (Authentication → Sign In / Providers → Allow new users to sign up).

create table staff (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  name       text,
  created_at timestamptz not null default now()
);
alter table staff enable row level security;

create or replace function is_staff() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from staff where user_id = auth.uid());
$$;

create policy "el equipo se ve a sí mismo" on staff for select using (user_id = auth.uid());

create policy "equipo lee todo el stock" on vehicles for select using (is_staff());
create policy "equipo carga stock" on vehicles for insert with check (is_staff());
create policy "equipo edita stock" on vehicles for update using (is_staff()) with check (is_staff());
create policy "equipo borra stock" on vehicles for delete using (is_staff());

create policy "equipo lee fotos" on vehicle_photos for select using (is_staff());
create policy "equipo carga fotos" on vehicle_photos for insert with check (is_staff());
create policy "equipo edita fotos" on vehicle_photos for update using (is_staff());
create policy "equipo borra fotos" on vehicle_photos for delete using (is_staff());

create policy "equipo lee leads" on leads for select using (is_staff());

-- updated_at automático
create or replace function touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;
create trigger vehicles_updated_at before update on vehicles for each row execute function touch_updated_at();

-- Fotos en Storage ---------------------------------------------------------------
insert into storage.buckets (id, name, public) values ('vehiculos', 'vehiculos', true)
on conflict (id) do nothing;

create policy "fotos públicas" on storage.objects for select using (bucket_id = 'vehiculos');
create policy "equipo sube fotos" on storage.objects for insert with check (bucket_id = 'vehiculos' and is_staff());
create policy "equipo borra fotos de storage" on storage.objects for delete using (bucket_id = 'vehiculos' and is_staff());
