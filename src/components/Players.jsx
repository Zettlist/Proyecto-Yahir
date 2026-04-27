import { useState } from 'react';
import { IconClose } from './Icons.jsx';

const PLAYERS = [
  { n: 'Lionel Messi',     pais: 'Argentina', pos: 'Delantero',   dato: '8x Balón de Oro · Campeón Mundial 2022' },
  { n: 'Kylian Mbappé',    pais: 'Francia',   pos: 'Delantero',   dato: 'Campeón Mundial 2018 · Bota de Oro 2022' },
  { n: 'Erling Haaland',   pais: 'Noruega',   pos: 'Delantero',   dato: 'Goleador histórico Premier League' },
  { n: 'Vinícius Jr.',     pais: 'Brasil',    pos: 'Extremo',     dato: 'Estrella Real Madrid · Champions 2022/24' },
  { n: 'Jude Bellingham',  pais: 'Inglaterra', pos: 'Mediocampo', dato: 'Galáctico del Real Madrid · joven figura' },
  { n: 'Santiago Giménez', pais: 'México',    pos: 'Delantero',   dato: 'Goleador del Tri rumbo a 2026' }
];

export default function Players() {
  const [active, setActive] = useState(null);
  return (
    <>
      <section className="card">
        <h2>Jugadores estrella · Mundial 2026</h2>
        <p className="muted">Toca un jugador para activar la animación y ver datos.</p>
        <div className="grid">
          {PLAYERS.map(p => (
            <button
              key={p.n}
              type="button"
              aria-pressed={active === p.n}
              className={'player ' + (active === p.n ? 'bounce' : '')}
              onClick={() => setActive(active === p.n ? null : p.n)}
            >
              <div className="avatar" aria-hidden="true">
                {p.n.split(' ').map(s => s[0]).slice(0, 2).join('')}
              </div>
              <div className="name">{p.n}</div>
              <div className="nation">{p.pais}</div>
            </button>
          ))}
        </div>
      </section>

      {active && (() => {
        const p = PLAYERS.find(x => x.n === active);
        return (
          <section className="card">
            <h2>{p.n}</h2>
            <p><strong>País:</strong> {p.pais}</p>
            <p><strong>Posición:</strong> {p.pos}</p>
            <p><strong>Dato:</strong> {p.dato}</p>
            <button className="btn secondary" onClick={() => setActive(null)}>
              <IconClose /> Cerrar
            </button>
          </section>
        );
      })()}
    </>
  );
}
