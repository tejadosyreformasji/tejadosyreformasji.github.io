// Astro puede exponer BASE_URL con o sin barra final según el entorno.
export const siteBase = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/`;
