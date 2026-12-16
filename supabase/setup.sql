do $setup$
begin
create type vehicle_condition as enum ('0km', 'usado');
create type vehicle_fuel as enum ('nafta', 'diesel', 'hibrido', 'electrico');
create type vehicle_transmission as enum ('automatica', 'manual');
create type vehicle_status as enum ('borrador', 'publicado', 'reservado', 'vendido');
create type price_currency as enum ('USD', 'ARS');

create table brands (
  slug         text primary key,
  name         text not null,
  dealer_name  text not null,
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
  make          text not null,
  brand_slug    text references brands(slug),
  model         text not null,
  version       text not null default '',
  year          int not null check (year between 1980 and 2100),
  km            int not null default 0 check (km >= 0),
  price         numeric(14,2),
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
  path        text not null,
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

create or replace function touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;
create trigger vehicles_updated_at before update on vehicles for each row execute function touch_updated_at();

insert into storage.buckets (id, name, public) values ('vehiculos', 'vehiculos', true)
on conflict (id) do nothing;

create policy "fotos públicas" on storage.objects for select using (bucket_id = 'vehiculos');
create policy "equipo sube fotos" on storage.objects for insert with check (bucket_id = 'vehiculos' and is_staff());
create policy "equipo borra fotos de storage" on storage.objects for delete using (bucket_id = 'vehiculos' and is_staff());

insert into brands (slug,name,dealer_name,accent,on_accent,logo,tagline,sort_order) values
('honda','Honda','Honda Bavarian','#CC0000','#FFFFFF','/img/marcas/honda.webp','Concesionario oficial Honda con postventa propia en Barracas.',0),
('hyundai','Hyundai','Hyundai Guini','#002C5F','#FFFFFF','/img/marcas/hyundai.webp','Hyundai en Puerto Madero y en La Recova de Posadas.',1),
('jetour','Jetour','Jetour Guini','#4DFCFF','#111111','/img/marcas/jetour.webp','Jetour en Puerto Madero y en La Recova de Posadas.',2),
('gac','GAC','GAC Guini','#EB0A1E','#FFFFFF','/img/marcas/gac.webp','SUV y eléctricos GAC en Puerto Madero.',3),
('dongfeng','Dongfeng','Dongfeng Guini','#ED1C24','#FFFFFF','/img/marcas/dongfeng.webp','Dongfeng en Puerto Madero, sobre Juana Manso.',4),
('geely','Geely','Geely','#173440','#FFFFFF','/img/marcas/geely.webp','La nueva marca del grupo.',5);
insert into branches (id,name,brand_slug,kind,street,zone,services) values
('honda-madero','Honda Bavarian','honda','ventas','Av. Alicia Moreau de Justo 1960','Puerto Madero',array[]::text[]),
('hyundai-madero','Hyundai Guini','hyundai','ventas','Av. Alicia Moreau de Justo 1984','Puerto Madero',array[]::text[]),
('hyundai-recova','Hyundai Guini · La Recova','hyundai','ventas','Carlos Pellegrini 1528','Retiro',array[]::text[]),
('gac-madero','GAC Guini','gac','ventas','Av. Alicia Moreau de Justo 1996','Puerto Madero',array[]::text[]),
('jetour-madero','Jetour Guini','jetour','ventas','Av. Alicia Moreau de Justo 2020','Puerto Madero',array[]::text[]),
('jetour-recova','Jetour Guini · La Recova','jetour','ventas','Carlos Pellegrini 1526','Retiro',array[]::text[]),
('dongfeng-madero','Dongfeng Guini','dongfeng','ventas','Juana Manso 501','Puerto Madero',array[]::text[]),
('geely-madero','Geely','geely','ventas','Dirección a confirmar','Puerto Madero',array[]::text[]),
('usados-madero','Usados seleccionados',null,'ventas','Av. Alicia Moreau de Justo 1996','Puerto Madero',array[]::text[]),
('honda-barracas','Postventa Honda Bavarian','honda','postventa','General Hornos 930/940','Barracas',array['Servicios','Repuestos','Accesorios']::text[]);
insert into categories (slug,name,sort_order) values ('suv','SUV',0),('pick-up','Pick-up',1),('sedan','Sedán',2),('hatchback','Hatchback',3),('electrico','Híbridos y eléctricos',4),('utilitario','Utilitarios',5);

create temp table s (n int, slug text, c text, mk text, b text, mo text, ve text, y int, k int, f text, t text, cat text, col text, br text, fe boolean, ph text, sp text, d int) on commit drop;
insert into s values
(0,'honda-city-hatchback-exl-0km-2027','0km','Honda','honda','City Hatchback','EXL',2027,0,'nafta','automatica','hatchback','Rojo','honda-madero',true,'/img/autos/honda-city-exl.webp','{"puertas":5,"plazas":5}',0),
(1,'honda-city-hatchback-touring-0km-2027','0km','Honda','honda','City Hatchback','Touring',2027,0,'nafta','automatica','hatchback','Gris','honda-madero',false,'/img/autos/honda-city-touring.webp','{"puertas":5,"plazas":5}',1),
(2,'honda-hr-v-exl-0km-2026','0km','Honda','honda','HR-V','EXL',2026,0,'nafta','automatica','suv','Blanco','honda-madero',false,'/img/autos/honda-hrv.webp','{"puertas":5,"plazas":5}',2),
(3,'honda-zr-v-touring-0km-2026','0km','Honda','honda','ZR-V','Touring',2026,0,'nafta','automatica','suv','Gris','honda-madero',false,'/img/autos/honda-zrv.webp','{"puertas":5,"plazas":5}',3),
(4,'honda-civic-advanced-hybrid-0km-2026','0km','Honda','honda','Civic','Advanced Hybrid',2026,0,'hibrido','automatica','sedan','Blanco','honda-madero',false,'/img/autos/honda-civic.webp','{"puertas":4,"plazas":5}',4),
(5,'honda-wr-v-exl-0km-2026','0km','Honda','honda','WR-V','EXL',2026,0,'nafta','automatica','suv','Azul','honda-madero',false,'/img/autos/honda-wrv.webp','{"puertas":5,"plazas":5}',5),
(6,'honda-cr-v-hybrid-0km-2026','0km','Honda','honda','CR-V','Hybrid',2026,0,'hibrido','automatica','suv','Azul','honda-madero',false,'/img/autos/honda-crv.webp','{"puertas":5,"plazas":5}',6),
(7,'hyundai-tucson-new-tucson-0km-2026','0km','Hyundai','hyundai','Tucson','New Tucson',2026,0,'nafta','automatica','suv','Plata','hyundai-madero',true,'/img/autos/hyundai-tucson.webp','{"puertas":5,"plazas":5}',7),
(8,'hyundai-santa-fe-hybrid-0km-2026','0km','Hyundai','hyundai','Santa Fe','Hybrid',2026,0,'hibrido','automatica','suv','Bronce','hyundai-madero',false,'/img/autos/hyundai-santafe.webp','{"puertas":5,"plazas":7}',8),
(9,'hyundai-creta-limited-0km-2026','0km','Hyundai','hyundai','Creta','Limited',2026,0,'nafta','automatica','suv','Gris','hyundai-recova',false,'/img/autos/hyundai-creta.webp','{"puertas":5,"plazas":5}',9),
(10,'hyundai-hb20-platinum-0km-2026','0km','Hyundai','hyundai','HB20','Platinum',2026,0,'nafta','automatica','hatchback','Azul','hyundai-recova',false,'/img/autos/hyundai-hb20.webp','{"puertas":5,"plazas":5}',10),
(11,'hyundai-hb20s-platinum-0km-2026','0km','Hyundai','hyundai','HB20S','Platinum',2026,0,'nafta','automatica','sedan','Gris','hyundai-madero',false,'/img/autos/hyundai-hb20s.webp','{"puertas":4,"plazas":5}',11),
(12,'jetour-x70-plus-0km-2026','0km','Jetour','jetour','X70','Plus',2026,0,'nafta','automatica','suv','Gris','jetour-madero',true,'/img/autos/jetour-x70.webp','{"puertas":5,"plazas":7}',12),
(13,'jetour-x50-0km-2026','0km','Jetour','jetour','X50','',2026,0,'nafta','automatica','suv','Gris','jetour-recova',false,'/img/autos/jetour-x50.webp','{"puertas":5,"plazas":5}',13),
(14,'jetour-t2-i-dm-0km-2026','0km','Jetour','jetour','T2','i-DM',2026,0,'hibrido','automatica','suv','Verde','jetour-madero',false,null,'{"traccion":"4x4","puertas":5,"plazas":5}',14),
(15,'gac-aion-ut-electrico-0km-2026','0km','GAC','gac','Aion UT','Eléctrico',2026,0,'electrico','automatica','electrico','Verde','gac-madero',true,'/img/autos/gac-aion-ut.webp','{"puertas":5,"plazas":5}',0),
(16,'gac-aion-v-electrico-0km-2026','0km','GAC','gac','Aion V','Eléctrico',2026,0,'electrico','automatica','electrico','Beige','gac-madero',false,'/img/autos/gac-aion-v.webp','{"puertas":5,"plazas":5}',1),
(17,'gac-s7-0km-2026','0km','GAC','gac','S7','',2026,0,'hibrido','automatica','suv','Gris','gac-madero',false,'/img/autos/gac-s7.webp','{"puertas":5,"plazas":5}',2),
(18,'gac-emkoo-hybrid-0km-2026','0km','GAC','gac','Emkoo','Hybrid',2026,0,'hibrido','automatica','suv','Celeste','gac-madero',false,'/img/autos/gac-emkoo.webp','{"puertas":5,"plazas":5}',3),
(19,'gac-gs8-0km-2026','0km','GAC','gac','GS8','',2026,0,'nafta','automatica','suv','Negro','gac-madero',false,'/img/autos/gac-gs8.webp','{"puertas":5,"plazas":7}',4),
(20,'dongfeng-mage-hev-0km-2026','0km','Dongfeng','dongfeng','Mage','HEV',2026,0,'hibrido','automatica','suv','Blanco','dongfeng-madero',true,'/img/autos/dongfeng-mage.webp','{"puertas":5,"plazas":5}',5),
(21,'dongfeng-huge-hev-0km-2026','0km','Dongfeng','dongfeng','Huge','HEV',2026,0,'hibrido','automatica','suv','Azul','dongfeng-madero',false,'/img/autos/dongfeng-huge.webp','{"puertas":5,"plazas":5}',6),
(22,'dongfeng-box-ev-0km-2026','0km','Dongfeng','dongfeng','Box','EV',2026,0,'electrico','automatica','electrico','Blanco','dongfeng-madero',false,'/img/autos/dongfeng-box.webp','{"puertas":5,"plazas":5}',7),
(23,'geely-ex5-electrico-0km-2026','0km','Geely','geely','EX5','Eléctrico',2026,0,'electrico','automatica','electrico','Plata','geely-madero',true,'/img/autos/geely-ex5.webp','{"puertas":5,"plazas":5}',8),
(24,'ram-1500-laramie-night-edition-2024','usado','RAM',null,'1500','Laramie Night Edition',2024,18000,'nafta','automatica','pick-up','Blanco','usados-madero',true,'/img/autos/usado-ram-1500.webp','{"traccion":"4x4","puertas":4,"plazas":5}',9),
(25,'nissan-murano-exclusive-2017','usado','Nissan',null,'Murano','Exclusive',2017,89000,'nafta','automatica','suv','Azul','usados-madero',false,'/img/autos/usado-nissan-murano.webp','{"puertas":5,"plazas":5}',10),
(26,'jeep-compass-longitude-4x4-2018','usado','Jeep',null,'Compass','Longitude 4x4',2018,76000,'nafta','automatica','suv','Blanco','usados-madero',false,'/img/autos/usado-jeep-compass.webp','{"traccion":"4x4","puertas":5,"plazas":5}',11),
(27,'hyundai-grand-santa-fe-2018','usado','Hyundai','hyundai','Grand Santa Fe','',2018,92000,'nafta','automatica','suv','Plata','usados-madero',false,'/img/autos/usado-hyundai-grand-santa-fe.webp','{"puertas":5,"plazas":7}',12),
(28,'ds-ds-3-crossback-so-chic-2022','usado','DS',null,'DS 3 Crossback','So Chic',2022,34000,'nafta','automatica','suv','Azul','usados-madero',true,'/img/autos/usado-ds3.webp','{"puertas":5,"plazas":5}',13),
(29,'hyundai-creta-gl-connect-2018','usado','Hyundai','hyundai','Creta','GL Connect',2018,81000,'nafta','automatica','suv','Gris','usados-madero',false,'/img/autos/usado-hyundai-creta-connect.webp','{"puertas":5,"plazas":5}',14),
(30,'hyundai-tucson-style-2018','usado','Hyundai','hyundai','Tucson','Style',2018,79000,'nafta','automatica','suv','Blanco','usados-madero',false,'/img/autos/usado-hyundai-tucson.webp','{"puertas":5,"plazas":5}',0),
(31,'hyundai-creta-gl-2018','usado','Hyundai','hyundai','Creta','GL',2018,87000,'nafta','manual','suv','Gris','usados-madero',false,'/img/autos/usado-hyundai-creta-gl.webp','{"puertas":5,"plazas":5}',1),
(32,'ford-focus-iii-se-2018','usado','Ford',null,'Focus','III SE',2018,95000,'nafta','manual','sedan','Plata','usados-madero',false,'/img/autos/usado-ford-focus.webp','{"puertas":4,"plazas":5}',2);

insert into vehicles (slug,condition,make,brand_slug,model,version,year,km,fuel,transmission,category,color,branch_id,featured,status,specs,equipment,description,published_at)
select slug||'-s'||n, c::vehicle_condition, mk, b, mo, ve, y, k, f::vehicle_fuel, t::vehicle_transmission, cat, col, br, fe, 'publicado', sp::jsonb, array['Climatizador automático','Pantalla multimedia con Apple CarPlay y Android Auto','Cámara de retroceso','Sensores de estacionamiento','Control de velocidad crucero','Airbags frontales y laterales']::text[],
  mk||' '||mo||case when ve<>'' then ' '||ve else '' end||case when c='0km' then ' 0 km, disponible para ver y probar en el showroom.' else ' '||y||', revisado por nuestro equipo y con la documentación al día.' end,
  '2026-12-01'::timestamptz + make_interval(days => d)
from s order by n;
insert into vehicle_photos (vehicle_id,path,sort_order) select v.id, s.ph, 0 from s join vehicles v on v.slug = s.slug||'-s'||s.n where s.ph is not null;
update vehicles set slug = regexp_replace(slug, '-s[0-9]+$', '') || '-' || id;
end
$setup$;
