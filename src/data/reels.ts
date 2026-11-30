// ─────────────────────────────────────────────────────────────
// REELS (videos verticales de Instagram)
// Para que el video se vea dentro de la web:
//   1. Descarga el reel desde Instagram (en el reel: ⋯ → Descargar).
//   2. Guárdalo en la carpeta  public/reels  con el nombre de "video" (ej. reel-1.mp4).
// Si el archivo todavía no está, la tarjeta abre el reel en Instagram.
// ─────────────────────────────────────────────────────────────
export type Reel = {
  id: string;
  titulo: string;
  instagram: string; // link del reel
  video: string;     // nombre del archivo en public/reels
  visible?: boolean;
};

export const reels: Reel[] = [
  { id: 'DO4V4SqkdkU', titulo: 'Trabajo terminado', instagram: 'https://www.instagram.com/p/DO4V4SqkdkU/', video: 'reel-1.mp4' },
  { id: 'DNt1VzC4oTg', titulo: 'Así trabajamos', instagram: 'https://www.instagram.com/p/DNt1VzC4oTg/', video: 'reel-2.mp4' },
  { id: 'DH138XwuAxz', titulo: 'Antes y después', instagram: 'https://www.instagram.com/p/DH138XwuAxz/', video: 'reel-3.mp4' },
  { id: 'DDgB4qmOLac', titulo: 'Instalación profesional', instagram: 'https://www.instagram.com/p/DDgB4qmOLac/', video: 'reel-4.mp4' },
];
