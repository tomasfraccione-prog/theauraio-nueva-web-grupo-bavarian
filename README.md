# Nueva Web Grupo Bavarian

Sitio de Grupo Bavarian con buscador de autos 0 km y usados. Front en Next.js, datos en Supabase y deploy en Vercel.

- **Narrativa:** presentación institucional final (rama `renault-geely` de `bavarian-brochures`), sin el cierre dirigido a Geely.
- **Estética:** Styleguide web v1 de Grupo Bavarian (Figma `BAVARIAN Oficial | Contenidos y Correos`, página Website).
- **Estructura de búsqueda:** referencia de sportcarsgrupo.com.ar/usados, con filtros por modelo, año, km, combustible y transmisión.

## Estado

**Etapa 1 · Prototipo del front (actual).** Stock de ejemplo en `src/data/sample-vehicles.ts`. Las páginas leen todo a través de `src/lib/vehicles.ts`, que es lo único que cambia al conectar Supabase.

**Etapa 2 · Backoffice.** Login del equipo, carga de vehículos por marca con fotos (Supabase Storage), estados publicado/reservado/vendido, destacados y leads. El esquema está en `supabase/schema.sql`.

## Páginas

| Ruta | Qué muestra |
|---|---|
| `/` | Hero con buscador, marcas, destacados, tipos, marcas del grupo, familia, por qué elegirnos, financiación y usados, reseñas, showrooms y contacto |
| `/autos` | Listado con filtros en la URL (`?condicion=usado&marca=honda,toyota&orden=precio-asc`), orden y paginación |
| `/autos/[slug]` | Ficha del vehículo: galería, precio, WhatsApp, prueba de manejo, showroom, ficha técnica, formulario y similares |
| `/marcas/[slug]` | Landing por marca con su acento de color, showrooms, línea 0 km, usados y formulario |

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Pendientes a validar con el cliente

- Número de WhatsApp comercial (`SITE.whatsapp` en `src/lib/catalog.ts`).
- Dirección del showroom de Geely y su paleta.
- Fotos: los 0 km usan una foto de referencia por modelo (Drive de Bavarian) y los usados son las unidades reales de la acción Black Friday. Falta la foto del Jetour T2 i-DM (los archivos superan el límite de descarga).
- Km y precio reales de los usados (hoy figuran km de ejemplo y "Consultá precio").
- Dirección de "Usados seleccionados": se tomó del cartel en las fotos (Av. Alicia Moreau de Justo 1996).
- Si se ofrece toma de usados y financiación/leasing tal como figura en la home.
- Logo de Grupo Bavarian en SVG.
