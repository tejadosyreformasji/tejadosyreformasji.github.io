export type GalleryItem = {
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
  category: 'Tejados' | 'Reformas';
  featured?: boolean;
};

// Para añadir un trabajo: copie la imagen optimizada en public/images/projects
// y añada una entrada con sus dimensiones reales y un texto descriptivo.
export const gallery: GalleryItem[] = [
  {
    src: 'images/projects/trabajo-cubierta-chapa.webp',
    width: 900,
    height: 1200,
    alt: 'Dos profesionales trabajando sobre una cubierta de chapa',
    title: 'Instalación de cubierta de chapa',
    category: 'Tejados',
    featured: true,
  },
  {
    src: 'images/projects/cubierta-chapa-finalizada.webp',
    width: 1200,
    height: 675,
    alt: 'Cubierta de chapa roja colocada sobre una construcción',
    title: 'Cubierta de chapa finalizada',
    category: 'Tejados',
  },
  {
    src: 'images/projects/retejo-tradicional.webp',
    width: 675,
    height: 1200,
    alt: 'Vista de una cubierta tradicional de teja cerámica',
    title: 'Retejo de cubierta tradicional',
    category: 'Tejados',
  },
  {
    src: 'images/projects/pavimento-gris.webp',
    width: 900,
    height: 1200,
    alt: 'Pavimento exterior gris con acabado de piedra',
    title: 'Pavimento exterior acabado piedra',
    category: 'Reformas',
  },
  {
    src: 'images/projects/pavimento-terracota.webp',
    width: 741,
    height: 1200,
    alt: 'Pavimento exterior en tono terracota junto a una vivienda',
    title: 'Pavimento exterior en tono terracota',
    category: 'Reformas',
  },
  {
    src: 'images/projects/consulta-previa-santiago-15.webp',
    width: 720,
    height: 1600,
    alt: 'Vista de la vivienda de la calle Santiago desde Google Maps antes de la reforma',
    title: 'Vista previa de la vivienda en C. Santiago',
    category: 'Tejados',
  },
  {
    src: 'images/projects/entrega-materiales.webp',
    width: 900,
    height: 1600,
    alt: 'Grúa descargando materiales de construcción en la obra',
    title: 'Entrega de materiales en la obra',
    category: 'Tejados',
  },
  {
    src: 'images/projects/andamiaje-y-contenedor.webp',
    width: 1600,
    height: 900,
    alt: 'Andamio y contenedor de escombros instalados frente a la vivienda',
    title: 'Andamiaje y contenedor preparados',
    category: 'Tejados',
  },
  {
    src: 'images/projects/acopio-de-materiales.webp',
    width: 1600,
    height: 900,
    alt: 'Operarios junto a un palé de bloques y materiales acopiados',
    title: 'Acopio de materiales y retirada de escombros',
    category: 'Tejados',
  },
  {
    src: 'images/projects/aislamiento-bajo-teja.webp',
    width: 720,
    height: 1600,
    alt: 'Paneles de aislamiento y listones de madera colocados sobre la cubierta',
    title: 'Aislamiento e impermeabilización bajo teja',
    category: 'Tejados',
  },
  {
    src: 'images/projects/retirada-teja-antigua.webp',
    width: 900,
    height: 1600,
    alt: 'Teja antigua retirada y vigas de madera de la cubierta al descubierto',
    title: 'Retirada de la teja antigua',
    category: 'Tejados',
  },
  {
    src: 'images/projects/estructura-madera-descubierta.webp',
    width: 1600,
    height: 900,
    alt: 'Estructura de vigas de madera de la cubierta tras el desmontaje',
    title: 'Revisión de la estructura de madera',
    category: 'Tejados',
  },
  {
    src: 'images/projects/colocacion-teja-nueva.webp',
    width: 900,
    height: 1600,
    alt: 'Teja cerámica nueva siendo colocada en la pendiente de la cubierta',
    title: 'Colocación de teja cerámica nueva',
    category: 'Tejados',
  },
  {
    src: 'images/projects/colocacion-caballete.webp',
    width: 1600,
    height: 900,
    alt: 'Caballete de la cubierta con teja nueva visto desde arriba',
    title: 'Colocación del caballete',
    category: 'Tejados',
  },
  {
    src: 'images/projects/cubierta-finalizada.webp',
    width: 1600,
    height: 900,
    alt: 'Cubierta de teja cerámica terminada con canalones en una vivienda de ladrillo',
    title: 'Cubierta finalizada con canalones',
    category: 'Tejados',
  },
  {
    src: 'images/projects/cubierta-finalizada-vista-2.webp',
    width: 1600,
    height: 900,
    alt: 'Otra vista de la cubierta de teja recién retejada',
    title: 'Vista final de la cubierta retejada',
    category: 'Tejados',
  },
];
