import { useState } from 'react';
import './filtro-trabajos.css';

/** Grilla de trabajos con botones para filtrar por categoría. */
export default function FiltroTrabajos({ proyectos = [], categorias = ['Todos'] }) {
  const [activa, setActiva] = useState('Todos');
  const visibles = activa === 'Todos' ? proyectos : proyectos.filter((p) => p.categoria === activa);

  if (proyectos.length === 0) {
    return <p className="ft-vacio">Pronto vamos a subir nuestros trabajos. Mientras tanto, escríbenos por WhatsApp y te mostramos fotos.</p>;
  }

  return (
    <div>
      <div className="ft-filtros" role="group" aria-label="Filtrar trabajos por categoría">
        {categorias.map((c) => (
          <button key={c} type="button" className="ft-chip" aria-pressed={activa === c} onClick={() => setActiva(c)}>
            {c}
          </button>
        ))}
      </div>

      <p className="solo-lectores" aria-live="polite">
        {visibles.length} {visibles.length === 1 ? 'trabajo' : 'trabajos'} en {activa}
      </p>

      {visibles.length === 0 ? (
        <p className="ft-vacio">No hay trabajos en esta categoría todavía.</p>
      ) : (
        <ul className="ft-grilla">
          {visibles.map((p) => (
            <li key={p.id}>
              <a className="ft-tarjeta" href={`/proyectos/${p.slug}`}>
                <img src={p.img.src} srcSet={p.img.srcset} sizes={p.img.sizes} alt={p.alt} width="800" height="533" loading="lazy" decoding="async" />
                <span className="ft-texto">
                  <span className="ft-cat">{p.categoria}</span>
                  <span className="ft-titulo">{p.titulo}</span>
                  <span className="ft-desc">{p.descripcion}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
