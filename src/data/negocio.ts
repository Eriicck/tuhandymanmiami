// ─────────────────────────────────────────────────────────────
// DATOS DEL NEGOCIO: cambiá algo acá y se actualiza en toda la web.
// ─────────────────────────────────────────────────────────────
export const negocio = {
  nombre: 'Tu Handyman Miami',
  rubro: 'Handyman en Miami: instalaciones, montajes y remodelaciones',
  descripcion:
    'Instalaciones, montajes, iluminación LED y remodelaciones en Miami y South Florida. Trabajo prolijo, limpio y a tiempo. Pide tu presupuesto por WhatsApp.',

  // WhatsApp: código de país + número, sin espacios ni "+"
  whatsapp: '5491136013353',
  telefonoVisible: '+54 9 11 3601-3353',
  telefonoLink: '+5491136013353',

  zonas: ['Miami', 'Brickell', 'Coral Gables', 'Doral', 'South Florida'],
  idiomas: 'Atendemos en español e inglés.',
  horarios: '', // ej. 'Lunes a sábado, 8 a 19 h'. Vacío = no se muestra

  redes: {
    instagram: 'https://www.instagram.com/tuhandymanmiami/',
    instagramUsuario: '@tuhandymanmiami',
  },

  mensajeWhatsapp: 'Hola, vi su web y quiero pedir un presupuesto.',
};

/** Arma un link de WhatsApp con un mensaje ya escrito. */
export function linkWhatsapp(mensaje: string = negocio.mensajeWhatsapp) {
  return `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}
