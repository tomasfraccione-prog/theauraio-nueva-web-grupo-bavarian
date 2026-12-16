// Genera supabase/seed.sql a partir del catálogo y del stock de ejemplo.
// Uso: node --experimental-strip-types scripts/seed-sql.mts > supabase/seed.sql
import { BRANCHES, BRANDS, CATEGORIES } from "../src/lib/catalog.ts";
import { SAMPLE_VEHICLES } from "../src/data/sample-vehicles.ts";

const q = (v: unknown): string => {
  if (v === null || v === undefined) return "null";
  if (typeof v === "number" || typeof v === "boolean") return String(v);
  if (Array.isArray(v)) return `array[${v.map(q).join(", ")}]::text[]`;
  if (typeof v === "object") return `${q(JSON.stringify(v))}::jsonb`;
  return `'${String(v).replace(/'/g, "''")}'`;
};

const out: string[] = ["-- Datos iniciales: marcas, sucursales, tipos y stock de ejemplo.", "begin;", ""];
BRANDS.forEach((b, i) =>
  out.push(`insert into brands (slug, name, dealer_name, accent, on_accent, instagram, hero_image, logo, tagline, sort_order) values (${[b.slug, b.name, b.dealerName, b.accent, b.onAccent, b.instagram, b.heroImage, b.logo, b.tagline, i].map(q).join(", ")});`),
);
out.push("");
BRANCHES.forEach((b) =>
  out.push(`insert into branches (id, name, brand_slug, kind, street, zone, services) values (${[b.id, b.name, b.brandSlug, b.kind, b.street, b.zone, b.services ?? []].map(q).join(", ")});`),
);
out.push("");
CATEGORIES.forEach((c, i) => out.push(`insert into categories (slug, name, sort_order) values (${q(c.slug)}, ${q(c.name)}, ${i});`));
out.push("");
SAMPLE_VEHICLES.forEach((v, i) => {
  // Slug provisorio único; al final se le agrega el id definitivo.
  const tmp = `${v.slug.replace(/-\d+$/, "")}-s${i}`;
  out.push(
    `insert into vehicles (slug, condition, make, brand_slug, model, version, year, km, price, currency, fuel, transmission, category, color, branch_id, featured, financeable, status, specs, equipment, description, published_at) values (${[
      tmp, v.condition, v.make, v.brandSlug, v.model, v.version, v.year, v.km, v.price, v.currency, v.fuel, v.transmission, v.category, v.color, v.branchId, v.featured, v.financeable, v.status, v.specs, v.equipment, v.description, v.publishedAt,
    ].map(q).join(", ")});`,
  );
  v.photos.forEach((p, n) =>
    out.push(`insert into vehicle_photos (vehicle_id, path, sort_order) select id, ${q(p)}, ${n} from vehicles where slug = ${q(tmp)};`),
  );
});
out.push("", "update vehicles set slug = regexp_replace(slug, '-s[0-9]+$', '') || '-' || id;");
out.push("", "commit;", "");
console.log(out.join("\n"));
