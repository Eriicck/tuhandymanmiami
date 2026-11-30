// ─────────────────────────────────────────────────────────────
// PROYECTOS DEL PORTAFOLIO
// Cada proyecto tiene la misma forma que tendría una fila en una base de datos.
// Si más adelante se conecta un admin, solo cambia de dónde salen estos datos
// (función obtenerProyectos), no las pantallas.
// ─────────────────────────────────────────────────────────────
import type { ImageMetadata } from 'astro';
import penthouse from '../assets/fotos/penthouse-brickell.jpg';
import exterior from '../assets/fotos/iluminacion-exterior.jpg';
import masterBath from '../assets/fotos/master-bath.jpg';
import cocina from '../assets/fotos/cocina-moderna.jpg';
import tv from '../assets/fotos/montaje-tv.jpg';
import closet from '../assets/fotos/closet-a-medida.webp';
import oficina from '../assets/fotos/oficina-moderna.jpg';
import banoVisitas from '../assets/fotos/bano-visitas.jpg';

export type Proyecto = {
  id: number;
  slug: string; // parte final del link: /proyectos/<slug>
  titulo: string;
  categoria: string;
  imagen: ImageMetadata;
  alt: string;
  descripcion: string;
  detalles: string[];
  zona?: string;
};

const proyectos: Proyecto[] = [
  {
    id: 1,
    slug: 'remodelacion-penthouse-brickell',
    titulo: 'Remodelación Penthouse Brickell',
    categoria: 'Interiores',
    imagen: penthouse,
    alt: 'Living de penthouse con sillón blanco, pared de madera y ventanales',
    descripcion: 'Actualización de acabados y montaje de mobiliario de lujo.',
    detalles: ['Instalación de luminarias de diseño', 'Montaje de muebles', 'Detalles en madera'],
    zona: 'Brickell',
  },
  {
    id: 2,
    slug: 'iluminacion-exterior-coral-gables',
    titulo: 'Iluminación Exterior Coral Gables',
    categoria: 'Luces LED',
    imagen: exterior,
    alt: 'Jardín al atardecer con deck de madera y luces LED empotradas',
    descripcion: 'Sistema de iluminación LED para ambientación nocturna.',
    detalles: ['Luces empotradas en deck', 'Tiras LED resistentes al agua', 'Automatización'],
    zona: 'Coral Gables',
  },
  {
    id: 3,
    slug: 'master-bath-spa',
    titulo: 'Master Bath Spa',
    categoria: 'Baños',
    imagen: masterBath,
    alt: 'Baño con bañera, espejo grande y ducha con luces LED azules',
    descripcion: 'Renovación de baño con grifería moderna e iluminación especializada.',
    detalles: ['Cambio de vanities', 'Espejos LED', 'Grifería dorada'],
  },
  {
    id: 4,
    slug: 'cocina-chef-moderno',
    titulo: 'Cocina Chef Moderno',
    categoria: 'Cocinas',
    imagen: cocina,
    alt: 'Cocina moderna con isla, anafe a gas, campana de acero y hornos empotrados',
    descripcion: 'Gabinetes y electrodomésticos de alta gama para una cocina más funcional.',
    detalles: ['Montaje de campana extractora', 'Luces bajo gabinete', 'Organización de alacenas'],
  },
  {
    id: 5,
    slug: 'montaje-tv-y-audio',
    titulo: 'Montaje TV y Audio',
    categoria: 'Instalaciones',
    imagen: tv,
    alt: 'Sala de cine en casa con pantalla grande en la pared y luces LED en el techo',
    descripcion: 'Instalación profesional de entretenimiento y sonido oculto.',
    detalles: ['Soporte de pared articulado', 'Cables ocultos', 'Configuración de audio'],
  },
  {
    id: 6,
    slug: 'closet-a-medida',
    titulo: 'Closet a Medida',
    categoria: 'Interiores',
    imagen: closet,
    alt: 'Vestidor de madera con estantes, cajones e iluminación en el techo',
    descripcion: 'Armado e instalación de sistema de closet modular.',
    detalles: ['Barras colgantes', 'Cajoneras soft-close', 'Iluminación interna con sensor'],
  },
  {
    id: 7,
    slug: 'oficina-moderna',
    titulo: 'Oficina Moderna',
    categoria: 'Comercial',
    imagen: oficina,
    alt: 'Oficina amplia con pasillo, muebles bajos y luces en el techo',
    descripcion: 'Montaje de escritorios y lámparas colgantes industriales.',
    detalles: ['Ensamblaje de mobiliario corporativo', 'Gestión de cableado'],
  },
  {
    id: 8,
    slug: 'bano-de-visitas',
    titulo: 'Baño de Visitas',
    categoria: 'Baños',
    imagen: banoVisitas,
    alt: 'Baño con bañera blanca exenta, piedras decorativas y una planta',
    descripcion: 'Actualización rápida: espejo, luces y accesorios.',
    detalles: ['Accesorios de baño', 'Espejo retroiluminado', 'Extractor'],
  },
];

/** Hoy lee la lista de arriba. Mañana puede leer de una base de datos. */
export function obtenerProyectos(): Proyecto[] {
  return proyectos;
}

/** Categorías que existen (se arma sola, así nunca falta ninguna). */
export function obtenerCategorias(): string[] {
  return ['Todos', ...new Set(proyectos.map((p) => p.categoria))];
}
