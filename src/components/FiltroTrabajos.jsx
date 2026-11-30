import { useState } from 'react';
import './filtro-trabajos.css';

const Flecha = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
);

/** Grilla de trabajos con botones para filtrar por categoría. */
export default function FiltroTrabajos({ proyectos = [], categorias = ['Todos'] }) {
  const [activa, setActiva] = useState('Todos');
  const [filtrado, setFiltrado] = useState(false); // para animar solo cuando se cambia el filtro
  const visibles = activa === 'Todos' ? proyectos : proyectos.filter((p) => p.categoria === activa);

  if (proyectos.length === 0) {
    return <p className="ft-vacio">Pronto vamos a subir nuestros trabajos. Mientras tanto, escríbenos por WhatsApp y te mostramos fotos.</p>;
  }

  const elegir = (c) => { setActiva(c); setFiltrado(true); };

  return (
    <div>
      <div className="ft-filtros" role="group" aria-label="Filtrar trabajos por categoría">
        {categorias.map((c) => (
          <button key={c} type="button" className="ft-chip" aria-pressed={activa === c} onClick={() => elegir(c)}>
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
        <ul key={activa} className={`ft-grilla${filtrado ? ' ft-animar' : ''}`}>
          {visibles.map((p, i) => (
            <li key={p.id} style={{ '--i': i }}>
              <article className="ft-tarjeta">
                <a className="ft-foto" href={`/proyectos/${p.slug}`} tabIndex={-1} aria-hidden="true">
                  <img src={p.img.src} srcSet={p.img.srcset} sizes={p.img.sizes} alt="" width="800" height="533" loading="lazy" decoding="async" />
                </a>
                <div className="ft-texto">
                  <span className="ft-cat">{p.categoria}</span>
                  <h3 className="ft-titulo"><a href={`/proyectos/${p.slug}`}>{p.titulo}</a></h3>
                  <p className="ft-desc">{p.descripcion}</p>
                  <div className="ft-acciones">
                    <button type="button" className="ft-quiero" data-interes={p.titulo} aria-label={`Quiero un trabajo como ${p.titulo}`}>
                      Quiero algo así <Flecha />
                    </button>
                    <a className="ft-ver" href={`/proyectos/${p.slug}`} aria-label={`Ver detalles de ${p.titulo}`}>Ver detalles</a>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
