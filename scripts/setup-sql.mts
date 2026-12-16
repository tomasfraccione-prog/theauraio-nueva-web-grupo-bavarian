// Genera supabase/setup.sql: esquema + datos iniciales en un único bloque `do`,
// para editores SQL que ejecutan una sola sentencia por vez (Query de Vercel).
// Uso: node --experimental-strip-types scripts/setup-sql.mts > supabase/setup.sql
import fs from "node:fs";
import { BRANCHES, BRANDS, CATEGORIES } from "../src/lib/catalog.ts";
import { SAMPLE_VEHICLES } from "../src/data/sample-vehicles.ts";

const q = (v: unknown): string => {
  if (v === null || v === undefined) return "null";
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  if (Array.isArray(v)) return `array[${v.map(q).join(",")}]::text[]`;
  return `'${String(v).replace(/'/g, "''")}'`;
};

const schema = fs
  .readFileSync(new URL("../supabase/schema.sql", import.meta.url), "utf8")
  .split("\n")
  .filter((l) => !l.trim().startsWith("--"))
  .map((l) => l.replace(/\s+--.*$/, "").replace(/\s+$/, ""))
  .join("\n")
  .replace(/\n{3,}/g, "\n\n")
  .trim();

const brands = BRANDS.map((b, i) => `(${[b.slug, b.name, b.dealerName, b.accent, b.onAccent, b.logo, b.tagline, i].map(q).join(",")})`).join(",\n");
const branches = BRANCHES.map((b) => `(${[b.id, b.name, b.brandSlug, b.kind, b.street, b.zone, b.services ?? []].map(q).join(",")})`).join(",\n");
const cats = CATEGORIES.map((c, i) => `(${q(c.slug)},${q(c.name)},${i})`).join(",");
const rows = SAMPLE_VEHICLES.map((v, i) =>
  `(${[i, v.slug.replace(/-\d+$/, ""), v.condition, v.make, v.brandSlug, v.model, v.version, v.year, v.km, v.fuel, v.transmission, v.category, v.color, v.branchId, v.featured, v.photos[0] ?? null, JSON.stringify(v.specs), i % 15].map(q).join(",")})`,
).join(",\n");
const equipment = q(SAMPLE_VEHICLES[0].equipment);

console.log(`do $setup$
begin
${schema}

insert into brands (slug,name,dealer_name,accent,on_accent,logo,tagline,sort_order) values
${brands};
insert into branches (id,name,brand_slug,kind,street,zone,services) values
${branches};
insert into categories (slug,name,sort_order) values ${cats};

create temp table s (n int, slug text, c text, mk text, b text, mo text, ve text, y int, k int, f text, t text, cat text, col text, br text, fe boolean, ph text, sp text, d int) on commit drop;
insert into s values
${rows};

insert into vehicles (slug,condition,make,brand_slug,model,version,year,km,fuel,transmission,category,color,branch_id,featured,status,specs,equipment,description,published_at)
select slug||'-s'||n, c::vehicle_condition, mk, b, mo, ve, y, k, f::vehicle_fuel, t::vehicle_transmission, cat, col, br, fe, 'publicado', sp::jsonb, ${equipment},
  mk||' '||mo||case when ve<>'' then ' '||ve else '' end||case when c='0km' then ' 0 km, disponible para ver y probar en el showroom.' else ' '||y||', revisado por nuestro equipo y con la documentación al día.' end,
  '2026-12-01'::timestamptz + make_interval(days => d)
from s order by n;
insert into vehicle_photos (vehicle_id,path,sort_order) select v.id, s.ph, 0 from s join vehicles v on v.slug = s.slug||'-s'||s.n where s.ph is not null;
update vehicles set slug = regexp_replace(slug, '-s[0-9]+$', '') || '-' || id;
end
$setup$;`);
