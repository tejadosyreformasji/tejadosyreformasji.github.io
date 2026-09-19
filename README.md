# Tejados y Reformas J&I

Landing page estática creada con Astro, Tailwind CSS y TypeScript.

## Desarrollo

```bash
npm install
npm run dev
npm run build
```

## Mantenimiento habitual

- Cambiar teléfono o datos del negocio: `src/data/business.ts`.
- Añadir o editar servicios: `src/data/services.ts`.
- Añadir fotografías: copie el WebP en `public/images/projects/` y añada una entrada en `src/data/gallery.ts`.
- Para usar dominio propio: configure el dominio en GitHub Pages y cambie `BASE_PATH` a `/` y `PUBLIC_SITE_URL` al dominio en el workflow.

## Datos pendientes antes del lanzamiento definitivo

- Logo original transparente o SVG.
- Más fotografías reales autorizadas.
- Identificación jurídica completa y confirmación de “J&I Asociación Civil”.
- Email, horario, radio exacto de trabajo, redes sociales y dominio.
- Confirmación del teléfono secundario 617 438 780.
- Dirección física, solo si se desea publicar.

El teléfono secundario se conserva únicamente en `business.ts` y no se muestra en la web.
