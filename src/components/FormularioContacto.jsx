import { useEffect, useState } from 'react';
import { EVENTO_CONTACTO } from '../data/contacto';
import './formulario-contacto.css';

const vacio = { nombre: '', telefono: '', zona: '', servicio: '', mensaje: '' };

// Tema que trae la persona desde 'Quiero algo así' (misma página) o desde ?interes= (otra página)
function interesInicial() {
  if (typeof window === 'undefined') return '';
  return window.__contactoRef || new URLSearchParams(window.location.search).get('interes') || '';
}

function validar(d, interes) {
  const e = {};
  if (d.nombre.trim().length < 2) e.nombre = 'Escribe tu nombre.';
  if (d.telefono.replace(/\D/g, '').length < 8) e.telefono = 'Escribe un teléfono válido (al menos 8 números).';
  if (!d.zona) e.zona = 'Elige tu zona.';
  if (!d.servicio && !interes) e.servicio = 'Elige qué necesitas.';
  return e;
}

function armarMensaje(d, interes) {
  const lineas = ['Hola, quiero pedir un presupuesto.', ''];
  if (interes && interes !== d.servicio) lineas.push(`*Consulta sobre:* ${interes}`);
  lineas.push(`*Nombre:* ${d.nombre.trim()}`, `*Teléfono:* ${d.telefono.trim()}`, `*Zona:* ${d.zona}`);
  if (d.servicio) lineas.push(`*Servicio:* ${d.servicio}`);
  if (d.mensaje.trim()) lineas.push(`*Detalle:* ${d.mensaje.trim()}`);
  return lineas.join('\n');
}

/** Formulario corto: valida, muestra el mensaje para confirmar y abre WhatsApp. */
export default function FormularioContacto({ whatsapp, zonas = [], servicios = [] }) {
  const [datos, setDatos] = useState(vacio);
  const [errores, setErrores] = useState({});
  const [paso, setPaso] = useState('form'); // form → confirmar → enviado
  const [interes, setInteres] = useState('');

  useEffect(() => {
    // Se lee después de cargar para que coincida con el HTML del servidor
    const aplicar = (valor) => {
      setInteres(valor);
      if (servicios.includes(valor)) setDatos((d) => ({ ...d, servicio: valor }));
      setPaso('form');
    };
    const inicial = interesInicial();
    if (inicial) aplicar(inicial);
    const alElegir = (e) => aplicar(e.detail || '');
    window.addEventListener(EVENTO_CONTACTO, alElegir);
    return () => window.removeEventListener(EVENTO_CONTACTO, alElegir);
  }, []);

  const quitarInteres = () => { setInteres(''); window.__contactoRef = ''; };

  const cambiar = (e) => {
    const { name, value } = e.target;
    setDatos((d) => ({ ...d, [name]: value }));
    if (errores[name]) setErrores((er) => ({ ...er, [name]: undefined }));
  };

  const revisar = (e) => {
    e.preventDefault();
    const er = validar(datos, interes);
    setErrores(er);
    const primero = Object.keys(er)[0];
    if (primero) {
      document.getElementById(`fc-${primero}`)?.focus();
      return;
    }
    setPaso('confirmar');
  };

  const enviar = () => {
    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(armarMensaje(datos, interes))}`, '_blank', 'noopener');
    setPaso('enviado');
  };

  if (paso === 'enviado') {
    return (
      <div className="fc-aviso" role="status">
        <h3>¡Listo! Se abrió WhatsApp</h3>
        <p>Solo falta tocar <strong>Enviar</strong> en WhatsApp. Te respondemos a la brevedad.</p>
        <p className="fc-chico">
          ¿No se abrió? <button type="button" className="fc-link" onClick={enviar}>Intentar de nuevo</button>
        </p>
        <button type="button" className="boton boton-borde" onClick={() => { setDatos(vacio); quitarInteres(); setPaso('form'); }}>
          Hacer otra consulta
        </button>
      </div>
    );
  }

  if (paso === 'confirmar') {
    return (
      <div className="fc-confirmar">
        <h3>Revisa tu mensaje</h3>
        <p className="fc-chico">Así nos va a llegar por WhatsApp:</p>
        <pre className="fc-vista">{armarMensaje(datos, interes).replaceAll('*', '')}</pre>
        <div className="fc-botones">
          <button type="button" className="boton boton-wa" onClick={enviar}>Enviar por WhatsApp</button>
          <button type="button" className="boton boton-borde" onClick={() => setPaso('form')}>Corregir</button>
        </div>
      </div>
    );
  }

  const campo = (name) => ({
    id: `fc-${name}`,
    name,
    value: datos[name],
    onChange: cambiar,
    'aria-invalid': errores[name] ? 'true' : undefined,
    'aria-describedby': errores[name] ? `fc-${name}-error` : undefined,
  });
  const error = (name) => errores[name] && <p className="fc-error" id={`fc-${name}-error`}>{errores[name]}</p>;

  return (
    <form className="fc" onSubmit={revisar} noValidate>
      <h3>Pide tu presupuesto</h3>
      {interes && (
        <div className="fc-interes">
          <p>Consulta sobre: <strong>{interes}</strong></p>
          <button type="button" onClick={quitarInteres} aria-label="Quitar el tema de la consulta">×</button>
        </div>
      )}
      <div className="fc-fila">
        <label htmlFor="fc-nombre">Nombre</label>
        <input {...campo('nombre')} type="text" autoComplete="name" />
        {error('nombre')}
      </div>
      <div className="fc-fila">
        <label htmlFor="fc-telefono">Teléfono</label>
        <input {...campo('telefono')} type="tel" autoComplete="tel" inputMode="tel" />
        {error('telefono')}
      </div>
      <div className="fc-dos">
        <div className="fc-fila">
          <label htmlFor="fc-zona">Zona</label>
          <select {...campo('zona')}>
            <option value="">Elegir…</option>
            {zonas.map((z) => <option key={z}>{z}</option>)}
          </select>
          {error('zona')}
        </div>
        <div className="fc-fila">
          <label htmlFor="fc-servicio">¿Qué necesitas?{interes && <span className="fc-opcional"> (opcional)</span>}</label>
          <select {...campo('servicio')}>
            <option value="">Elegir…</option>
            {servicios.map((s) => <option key={s}>{s}</option>)}
          </select>
          {error('servicio')}
        </div>
      </div>
      <div className="fc-fila">
        <label htmlFor="fc-mensaje">Detalle <span className="fc-opcional">(opcional)</span></label>
        <textarea {...campo('mensaje')} rows={3} />
      </div>
      <button type="submit" className="boton boton-principal boton-ancho">Continuar</button>
    </form>
  );
}
