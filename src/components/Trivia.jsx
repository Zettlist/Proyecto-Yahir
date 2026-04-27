import { useState } from 'react';

const QUESTIONS = [
  { q: '¿Cuántas selecciones participan en el Mundial 2026?', opts: ['32','40','48','64'], a: 2 },
  { q: '¿Qué tres países son sede del Mundial 2026?', opts: ['USA-México-Canadá','México-USA-Brasil','Canadá-USA-Argentina','USA-México-Colombia'], a: 0 },
  { q: '¿En qué estadio se inaugurará el Mundial 2026?', opts: ['MetLife Stadium','SoFi Stadium','Estadio Azteca','BMO Field'], a: 2 },
  { q: '¿Qué selección ganó el Mundial 2022?', opts: ['Francia','Brasil','Argentina','Alemania'], a: 2 },
  { q: '¿Quién es el máximo goleador histórico de Mundiales?', opts: ['Pelé','Klose','Ronaldo','Müller'], a: 1 },
  { q: 'País con más títulos mundiales:', opts: ['Alemania','Italia','Argentina','Brasil'], a: 3 },
  { q: '¿Cuántos partidos tendrá el Mundial 2026?', opts: ['64','80','104','128'], a: 2 },
  { q: 'Mascota mexicana del Mundial 2026:', opts: ['Maple','Zayu','Clutch','Pique'], a: 1 }
];

export default function Trivia() {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = QUESTIONS[i];

  function pick(idx) {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === q.a) setScore(s => s + 1);
  }
  function next() {
    if (i + 1 >= QUESTIONS.length) { setDone(true); return; }
    setI(i + 1); setPicked(null);
  }
  function reset() { setI(0); setPicked(null); setScore(0); setDone(false); }

  if (done) {
    return (
      <div className="card">
        <h2>🎉 Resultado</h2>
        <p>Acertaste <strong>{score}</strong> de <strong>{QUESTIONS.length}</strong>.</p>
        <p>{score === QUESTIONS.length ? '¡Crack mundialista!' : score >= QUESTIONS.length/2 ? '¡Buen nivel!' : 'Sigue practicando.'}</p>
        <button className="btn" onClick={reset}>Jugar de nuevo</button>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Trivia Mundial · {i + 1}/{QUESTIONS.length}</h2>
      <p className="muted">Puntaje: {score}</p>
      <p><strong>{q.q}</strong></p>
      {q.opts.map((o, idx) => {
        let cls = 'trivia-opt';
        if (picked !== null) {
          if (idx === q.a) cls += ' correct';
          else if (idx === picked) cls += ' wrong';
        }
        return <button key={idx} className={cls} onClick={() => pick(idx)}>{o}</button>;
      })}
      {picked !== null && (
        <button className="btn" style={{ marginTop: 10 }} onClick={next}>
          {i + 1 >= QUESTIONS.length ? 'Ver resultado' : 'Siguiente →'}
        </button>
      )}
    </div>
  );
}
