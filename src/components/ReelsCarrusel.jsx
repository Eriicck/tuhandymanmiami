import { useEffect, useRef, useState } from 'react';
import './reels.css';

// Solo un reel se reproduce a la vez en toda la página.
const EVENTO = 'handyman:reel-play';

function IconoPlay() {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" /></svg>;
}
function IconoSonido({ apagado }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5 6 9H2v6h4l5 4V5z" />
      {apagado ? <path d="m23 9-6 6M17 9l6 6" /> : <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />}
    </svg>
  );
}
function IconoInstagram() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /></svg>;
}

function TarjetaVideo({ reel }) {
  const video = useRef(null);
  const tarjeta = useRef(null);
  const [reproduciendo, setReproduciendo] = useState(false);
  const [mudo, setMudo] = useState(true);
  const [fallo, setFallo] = useState(false);

  useEffect(() => {
    const otro = (e) => { if (e.detail !== reel.id && video.current && !video.current.paused) { video.current.pause(); setReproduciendo(false); } };
    window.addEventListener(EVENTO, otro);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting && video.current && !video.current.paused) { video.current.pause(); setReproduciendo(false); }
    }, { threshold: 0.25 });
    if (tarjeta.current) io.observe(tarjeta.current);
    return () => { window.removeEventListener(EVENTO, otro); io.disconnect(); };
  }, [reel.id]);

  const alternar = () => {
    const v = video.current;
    if (!v || fallo) return;
    if (v.paused) {
      window.dispatchEvent(new CustomEvent(EVENTO, { detail: reel.id }));
      v.play().then(() => setReproduciendo(true)).catch(() => setFallo(true));
    } else { v.pause(); setReproduciendo(false); }
  };
  const sonido = (e) => { e.stopPropagation(); const v = video.current; if (v) { v.muted = !v.muted; setMudo(v.muted); } };

  if (fallo) return <TarjetaInstagram reel={reel} aviso="No se pudo cargar el video" />;

  return (
    <div ref={tarjeta} className="rl-tarjeta">
      <button type="button" className="rl-area" onClick={alternar} aria-label={`${reproduciendo ? 'Pausar' : 'Reproducir'} video: ${reel.titulo}`}>
        <video ref={video} src={`${reel.video}#t=0.5`} poster={reel.fondo} muted loop playsInline preload="metadata" onError={() => setFallo(true)} />
        {!reproduciendo && <span className="rl-play"><IconoPlay /></span>}
      </button>
      <p className="rl-titulo">{reel.titulo}</p>
      <button type="button" className="rl-sonido" onClick={sonido} aria-label={mudo ? 'Activar sonido' : 'Silenciar'}><IconoSonido apagado={mudo} /></button>
    </div>
  );
}

function TarjetaInstagram({ reel, aviso }) {
  return (
    <a className="rl-tarjeta rl-ig" href={reel.instagram} target="_blank" rel="noopener">
      <img className="rl-fondo" src={reel.fondo} alt="" width="360" height="640" loading="lazy" decoding="async" />
      <span className="rl-play"><IconoPlay /></span>
      <span className="rl-titulo">
        {reel.titulo}
        <span className="rl-sub"><IconoInstagram /> {aviso || 'Ver en Instagram'}</span>
      </span>
    </a>
  );
}

/** Carrusel horizontal de reels: se desliza con el dedo o con las flechas. */
export default function ReelsCarrusel({ reels = [] }) {
  const pista = useRef(null);
  const mover = (dir) => {
    const p = pista.current;
    if (p) p.scrollBy({ left: dir * Math.max(p.clientWidth * 0.8, 240), behavior: 'smooth' });
  };

  return (
    <div className="rl">
      <ul ref={pista} className="rl-pista" aria-label="Videos de trabajos">
        {reels.map((r, i) => (
          <li key={r.id} className="rl-item" style={{ '--i': i }}>
            {r.video ? <TarjetaVideo reel={r} /> : <TarjetaInstagram reel={r} />}
          </li>
        ))}
      </ul>
      {reels.length > 4 && (
        <div className="rl-flechas">
          <button type="button" onClick={() => mover(-1)} aria-label="Videos anteriores">‹</button>
          <button type="button" onClick={() => mover(1)} aria-label="Más videos">›</button>
        </div>
      )}
    </div>
  );
}
