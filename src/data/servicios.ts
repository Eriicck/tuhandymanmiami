export type Servicio = { icono: 'martillo' | 'tv' | 'rayo'; titulo: string; texto: string; ejemplos: string[] };

export const servicios: Servicio[] = [
  {
    icono: 'martillo',
    titulo: 'Remodelación interior',
    texto: 'Renovación de cocinas, baños y habitaciones con acabados finos.',
    ejemplos: ['Vanities y grifería', 'Gabinetes de cocina', 'Detalles en madera'],
  },
  {
    icono: 'tv',
    titulo: 'Instalaciones y montajes',
    texto: 'TVs, soportes, muebles, closets y cortinas. Todo nivelado y seguro.',
    ejemplos: ['Montaje de TV y audio', 'Armado de muebles', 'Closets modulares'],
  },
  {
    icono: 'rayo',
    titulo: 'Iluminación LED',
    texto: 'Luces empotradas, lámparas de diseño y tiras LED decorativas.',
    ejemplos: ['Espejos LED', 'Luces bajo gabinete', 'Iluminación exterior'],
  },
];
