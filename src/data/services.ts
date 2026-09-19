export type Service = {
  title: string;
  description: string;
  icon: 'roof' | 'renovation' | 'tiles' | 'paint' | 'brick' | 'plasterboard';
};

export const services: Service[] = [
  {
    title: 'Tejados e impermeabilización',
    description: 'Retejos, trabajos en cubiertas e impermeabilización de tejados y terrazas.',
    icon: 'roof',
  },
  {
    title: 'Reformas',
    description: 'Reformas de pisos, casas y otros trabajos generales de reforma.',
    icon: 'renovation',
  },
  {
    title: 'Alicatados',
    description: 'Alicatado de cocinas, baños y fachadas.',
    icon: 'tiles',
  },
  {
    title: 'Pintura',
    description: 'Trabajos de pintura en general para viviendas y otros espacios.',
    icon: 'paint',
  },
  {
    title: 'Albañilería',
    description: 'Levantamiento de tabiques y paredes según las necesidades del trabajo.',
    icon: 'brick',
  },
  {
    title: 'Pladur',
    description: 'Instalación y creación de divisiones en pladur.',
    icon: 'plasterboard',
  },
];
