import { useState } from 'react';
import { IconPlay, IconClose, IconLink } from './Icons.jsx';

// IDs YouTube de videos masivos de larga data (himnos oficiales / contenido estable).
// Si alguno falla, el botón "Buscar en YouTube" usa la query como respaldo.
const VIDEOS = [
  { id: 'pRpeEdMmmQ0', title: 'Waka Waka · Shakira (Mundial 2010)',         q: 'Shakira Waka Waka official' },
  { id: 'TGtWWb9emYI', title: 'We Are One · Pitbull ft. JLo (Mundial 2014)', q: 'Pitbull We Are One Ole Ola 2014' },
  { id: '7-7knsP2n5w', title: 'La La La · Shakira (Mundial 2014)',           q: 'Shakira La La La Brazil 2014' },
  { id: 'qe7fjmt-Lf8', title: "Wavin' Flag · K'naan (Mundial 2010)",         q: "K'naan Wavin Flag World Cup" },
  { id: 'XAhTaLqIoSI', title: 'Live It Up · Will Smith (Mundial 2018)',      q: 'Will Smith Live It Up FIFA 2018' },
  { id: 'q1hRJqi3GEU', title: 'Hayya Hayya · Mundial 2022',                  q: 'Hayya Hayya Better Together FIFA 2022' },
  { id: 'X0nP4oYgz5Y', title: 'Tukoh Taka · Mundial 2022 fan anthem',        q: 'Tukoh Taka FIFA Fan Festival anthem' },
  { id: 'kX0fOZ3DRgo', title: 'Final Argentina vs Francia · 2022 highlights', q: 'Argentina vs France 2022 World Cup final highlights' }
];

function parseYouTubeId(input) {
  if (!input) return null;
  const s = input.trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  try {
    const u = new URL(s);
    if (u.hostname === 'youtu.be') return u.pathname.slice(1).split(/[?&]/)[0] || null;
    if (u.hostname.includes('youtube.com')) {
      if (u.pathname === '/watch') return u.searchParams.get('v');
      if (u.pathname.startsWith('/embed/'))  return u.pathname.split('/')[2] || null;
      if (u.pathname.startsWith('/shorts/')) return u.pathname.split('/')[2] || null;
    }
  } catch {}
  return null;
}

function searchUrl(q) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
}

const FILTERS = [
  { id: 'none',    label: 'Sin filtro', css: 'none' },
  { id: 'bw',      label: 'Blanco y negro', css: 'grayscale(1) contrast(1.1)' },
  { id: 'sepia',   label: 'Sepia retro', css: 'sepia(.85) contrast(1.05) brightness(1.05)' },
  { id: 'vibrant', label: 'Vibrante', css: 'saturate(1.8) contrast(1.1)' },
  { id: 'mundial', label: 'Rojo Mundial', css: 'sepia(1) hue-rotate(-30deg) saturate(3) contrast(1.1)' },
  { id: 'cold',    label: 'Frío azul', css: 'hue-rotate(180deg) saturate(1.3) contrast(1.05)' }
];

export default function Videos() {
  const [active, setActive] = useState(null);   // {id,title,q}
  const [input, setInput] = useState('');
  const [err, setErr] = useState(null);
  const [filter, setFilter] = useState('none');

  function loadInput() {
    const id = parseYouTubeId(input);
    if (!id) { setErr('URL o ID de YouTube no válido'); return; }
    setErr(null);
    setActive({ id, title: 'Tu video', q: id });
  }

  return (
    <>
      <section className="card">
        <h2>Videos del Mundial</h2>
        <p className="muted">Toca una tarjeta y el video se reproducirá aquí mismo.</p>

        <div className="grid">
          {VIDEOS.map(v => (
            <button
              key={v.id}
              className={'btn secondary ' + (active?.id === v.id ? '' : '')}
              onClick={() => setActive(v)}
              style={{ textAlign: 'left', justifyContent: 'flex-start', minHeight: 64 }}
            >
              <IconPlay /> {v.title}
            </button>
          ))}
        </div>
      </section>

      <section className="card">
        <h2>Pegar otro video</h2>
        <p className="muted">URL o ID de YouTube (ej. <code>youtu.be/XXXX</code>, <code>youtube.com/watch?v=XXXX</code>).</p>
        <div className="row">
          <input
            type="text"
            value={input}
            onChange={e => { setInput(e.target.value); setErr(null); }}
            placeholder="https://www.youtube.com/watch?v=..."
            aria-label="URL o ID de YouTube"
            onKeyDown={e => e.key === 'Enter' && loadInput()}
            style={{
              flex: '1 1 260px', minWidth: 0,
              padding: '12px 14px', borderRadius: 10,
              border: '2px solid var(--line-2)', fontSize: '1rem',
              fontFamily: 'inherit', background: 'var(--paper)', color: 'var(--ink)'
            }}
          />
          <button className="btn cta" onClick={loadInput}>
            <IconPlay /> Reproducir
          </button>
        </div>
        {err && <div className="alert err" role="alert">{err}</div>}
      </section>

      {active && (
        <section className="card" aria-live="polite">
          <h2>{active.title}</h2>
          <div style={{ position: 'relative', paddingTop: '56.25%', background: '#000', borderRadius: 'var(--radius)', overflow: 'hidden' }}>
            <iframe
              key={active.id}
              src={`https://www.youtube.com/embed/${active.id}?autoplay=1&rel=0&modestbranding=1`}
              title={active.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              loading="lazy"
              style={{
                position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0,
                filter: FILTERS.find(f => f.id === filter)?.css || 'none',
                transition: 'filter 250ms ease'
              }}
            />
          </div>

          <div className="row" style={{ marginTop: 12 }} role="group" aria-label="Filtros de color">
            {FILTERS.map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                aria-pressed={filter === f.id}
                className={'btn ' + (filter === f.id ? 'cta' : 'secondary')}
                style={{ padding: '8px 14px', minHeight: 38, fontSize: '.85rem' }}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="row" style={{ marginTop: 12 }}>
            <a className="btn secondary" href={`https://www.youtube.com/watch?v=${active.id}`} target="_blank" rel="noreferrer noopener">
              <IconLink /> Abrir en YouTube
            </a>
            <a className="btn secondary" href={searchUrl(active.q)} target="_blank" rel="noreferrer noopener">
              <IconLink /> Buscar similares
            </a>
            <button className="btn danger" onClick={() => setActive(null)}>
              <IconClose /> Cerrar
            </button>
          </div>
          <p className="muted" style={{ marginTop: 10 }}>
            ¿No carga? Algunos videos restringen embed. Usa "Abrir en YouTube".
          </p>
        </section>
      )}
    </>
  );
}
