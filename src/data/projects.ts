import type { ImageMetadata } from 'astro';
import mitologia from '../assets/mitologia.png';
import browstar from '../assets/browstar.png';
import dragones from '../assets/dragones.png';
import minecraft from '../assets/minecraft.png';

export type Project = {
  /** Nombre del repositorio en GitHub; también es la ruta en GitHub Pages. */
  repo: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  stack: string[];
  image: ImageMetadata;
  accent: string;
};

export const projects: Project[] = [
  {
    repo: 'mitologia',
    title: 'Mythos',
    tagline: 'Mundo abierto en la mitología griega',
    description:
      'Elige a un héroe (Teseo, Atalanta, Heracles, Aquiles, Medea…) y recorre en 3D un mundo lleno de mitos, monstruos y jefes legendarios.',
    highlights: ['11 héroes con historia propia', 'Mundo abierto en 3D', 'Túnica y capa personalizables'],
    stack: ['Three.js', 'Rapier', 'Vite'],
    image: mitologia,
    accent: '#e2b664',
  },
  {
    repo: 'dragones',
    title: 'Arodraco',
    tagline: 'Fútbol con coches en 3D',
    description:
      'Conduce, salta y lanza el balón a través de los aros de resonancia para marcar. Partidos de 1 contra 1 hasta 3 contra 3, pantalla dividida y garaje con coches y premios.',
    highlights: ['Modos Ritual Dracónico y Duelo de Poderes', 'Física real con cuerpos rígidos', 'Misiones, cajas y tienda'],
    stack: ['Three.js', 'cannon-es', 'Vite'],
    image: dragones,
    accent: '#ffa63d',
  },
  {
    repo: 'minecraft',
    title: 'Blocklands',
    tagline: 'Mundo de bloques infinito',
    description:
      'Explora, construye y sobrevive en un mundo que se genera a tu alrededor sin bordes: colinas, montañas nevadas, cuevas con diamantes y aldeas con aldeanos.',
    highlights: ['Modos supervivencia y creativo', 'Terreno generado por chunks', 'Inventario y construcción'],
    stack: ['Three.js', 'Vite'],
    image: minecraft,
    accent: '#9fe0b8',
  },
  {
    repo: 'browstar',
    title: 'Browstar',
    tagline: 'Batallas con vista cenital',
    description:
      'Partidas rápidas de disparos contra bots: supervivencia en solitario o por parejas, Atraco, Noqueo y Browball. Cada personaje tiene su disparo y su ulti.',
    highlights: ['40 personajes', '5 modos y 4 dificultades', 'Tienda, mascotas y ruleta de buffies'],
    stack: ['TypeScript', 'Canvas 2D', 'Bun'],
    image: browstar,
    accent: '#3ddc84',
  },
];
