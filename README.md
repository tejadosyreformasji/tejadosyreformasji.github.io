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

El teléfono secundario se conserva únicamente en `business.ts` y no se muestra en la web.
