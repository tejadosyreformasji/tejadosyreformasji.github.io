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
];
