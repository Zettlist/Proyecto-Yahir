import { IconCamera, IconTarget, IconBall, IconTrophy } from './Icons.jsx';

const HOSTS = [
  'Ciudad de México','Guadalajara','Monterrey',
  'Toronto','Vancouver',
  'Atlanta','Boston','Dallas','Houston','Kansas City',
  'Los Angeles','Miami','New York/New Jersey','Filadelfia',
  'San Francisco Bay','Seattle'
];

export default function Inicio({ onGo }) {
  return (
    <>
      <section className="card" aria-label="Bienvenida">
        <h2><IconTrophy width={26} height={26} style={{ verticalAlign: '-4px', marginRight: 8, color: 'var(--cta-700)' }} /> Bienvenido al Mundial 2026</h2>
        <p>
          Primera Copa del Mundo con <strong>48 selecciones</strong>, <strong>104 partidos</strong> y <strong>3 países anfitriones</strong>.
          Apertura en el Estadio Azteca (CDMX); final en MetLife Stadium (Nueva Jersey).
        </p>
        <div className="row">
          <button className="btn cta" onClick={() => onGo('camera')}>
            <IconCamera /> Escanear póster / QR
          </button>
          <button className="btn secondary" onClick={() => onGo('trivia')}>
            <IconTarget /> Jugar trivia
          </button>
          <button className="btn secondary" onClick={() => onGo('players')}>
            <IconBall /> Ver jugadores
          </button>
        </div>
      </section>

      <section className="card" aria-label="Datos clave">
        <h2>Datos clave</h2>
        <div className="grid">
          <div className="stat"><div className="num">48</div><div className="lbl">Selecciones</div></div>
          <div className="stat"><div className="num">104</div><div className="lbl">Partidos</div></div>
          <div className="stat"><div className="num">16</div><div className="lbl">Sedes</div></div>
          <div className="stat"><div className="num">3</div><div className="lbl">Países anfitriones</div></div>
          <div className="stat"><div className="num">39</div><div className="lbl">Días de torneo</div></div>
          <div className="stat"><div className="num">12</div><div className="lbl">Grupos de 4</div></div>
        </div>
      </section>

      <section className="card" aria-label="Sedes">
        <h2>Sedes ({HOSTS.length})</h2>
        <div>{HOSTS.map(h => <span key={h} className="host">{h}</span>)}</div>
      </section>

      <section className="card" aria-label="Mascotas">
        <h2>Mascotas oficiales</h2>
        <div className="grid">
          <div className="stat"><div className="num">Maple</div><div className="lbl">Alce · Canadá</div></div>
          <div className="stat"><div className="num">Zayu</div><div className="lbl">Jaguar · México</div></div>
          <div className="stat"><div className="num">Clutch</div><div className="lbl">Águila · USA</div></div>
        </div>
      </section>
    </>
  );
}
