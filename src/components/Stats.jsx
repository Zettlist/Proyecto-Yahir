import { useState } from 'react';

const CHAMPIONS = [
  { y: 1930, c: 'Uruguay 🇺🇾' }, { y: 1934, c: 'Italia 🇮🇹' },
  { y: 1938, c: 'Italia 🇮🇹' }, { y: 1950, c: 'Uruguay 🇺🇾' },
  { y: 1954, c: 'Alemania 🇩🇪' }, { y: 1958, c: 'Brasil 🇧🇷' },
  { y: 1962, c: 'Brasil 🇧🇷' }, { y: 1966, c: 'Inglaterra 🏴' },
  { y: 1970, c: 'Brasil 🇧🇷' }, { y: 1974, c: 'Alemania 🇩🇪' },
  { y: 1978, c: 'Argentina 🇦🇷' }, { y: 1982, c: 'Italia 🇮🇹' },
  { y: 1986, c: 'Argentina 🇦🇷' }, { y: 1990, c: 'Alemania 🇩🇪' },
  { y: 1994, c: 'Brasil 🇧🇷' }, { y: 1998, c: 'Francia 🇫🇷' },
  { y: 2002, c: 'Brasil 🇧🇷' }, { y: 2006, c: 'Italia 🇮🇹' },
  { y: 2010, c: 'España 🇪🇸' }, { y: 2014, c: 'Alemania 🇩🇪' },
  { y: 2018, c: 'Francia 🇫🇷' }, { y: 2022, c: 'Argentina 🇦🇷' }
];

const TITLES = { 'Brasil 🇧🇷':5,'Alemania 🇩🇪':4,'Italia 🇮🇹':4,'Argentina 🇦🇷':3,'Francia 🇫🇷':2,'Uruguay 🇺🇾':2,'Inglaterra 🏴':1,'España 🇪🇸':1 };

export default function Stats() {
  const [show, setShow] = useState('titulos');
  return (
    <>
      <div className="card">
        <h2>Estadísticas históricas</h2>
        <div className="row">
          <button className="btn" onClick={() => setShow('titulos')}>🏆 Títulos</button>
          <button className="btn secondary" onClick={() => setShow('campeones')}>📜 Campeones por año</button>
          <button className="btn secondary" onClick={() => setShow('records')}>⭐ Records</button>
        </div>
      </div>

      {show === 'titulos' && (
        <div className="card">
          <h2>Países con más títulos</h2>
          <div className="grid">
            {Object.entries(TITLES).sort((a,b)=>b[1]-a[1]).map(([k,v]) => (
              <div key={k} className="stat"><div className="num">{v}</div><div className="lbl">{k}</div></div>
            ))}
          </div>
        </div>
      )}

      {show === 'campeones' && (
        <div className="card">
          <h2>Campeones por edición</h2>
          <div className="grid">
            {CHAMPIONS.map(c => (
              <div key={c.y} className="stat"><div className="num">{c.y}</div><div className="lbl">{c.c}</div></div>
            ))}
          </div>
        </div>
      )}

      {show === 'records' && (
        <div className="card">
          <h2>Records destacados</h2>
          <ul>
            <li>Máximo goleador histórico: <strong>Miroslav Klose</strong> (16 goles)</li>
            <li>Más Mundiales jugados: <strong>Lionel Messi</strong> y <strong>Cristiano Ronaldo</strong> (5)</li>
            <li>Mundial con más goles: <strong>Francia 1998 y Brasil 2014</strong> (171)</li>
            <li>Más asistencias en una final: <strong>Pelé</strong> (1970)</li>
            <li>Primer Mundial con VAR: <strong>Rusia 2018</strong></li>
            <li>Mundial 2026: primer torneo con <strong>48 equipos</strong></li>
          </ul>
        </div>
      )}
    </>
  );
}
