// "Quiero algo así": lleva a la persona al formulario con el trabajo o servicio ya cargado.
// Cualquier botón con  data-interes="Nombre del trabajo"  hace esto (lo escucha Base.astro).
// Desde otra página se usa el link  /?interes=Nombre#contacto
// El valor también queda en window.__contactoRef por si el formulario todavía no terminó de cargar.

export const EVENTO_CONTACTO = 'contacto:interes';

export function irAlContacto(interes: string) {
  (window as any).__contactoRef = interes;
  window.dispatchEvent(new CustomEvent(EVENTO_CONTACTO, { detail: interes }));
  document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function linkInteres(interes: string) {
  return `/?interes=${encodeURIComponent(interes)}#contacto`;
}
