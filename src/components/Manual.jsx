export default function Manual() {
  return (
    <>
      <div className="card">
        <h2>📖 Manual de Usuario</h2>
        <p className="muted">Versión 0.1 · Avance preliminar</p>
        <p>Aplicación web interactiva del <strong>Mundial 2026</strong>. Compatible con Android, iOS y escritorio mediante diseño responsive.</p>
      </div>

      <div className="card">
        <h2>1. Requisitos</h2>
        <ul>
          <li>Navegador moderno (Chrome, Edge, Safari, Firefox actualizado).</li>
          <li>Conexión a internet (para videos de YouTube).</li>
          <li>Permisos de cámara concedidos al sitio (HTTPS o localhost).</li>
        </ul>
      </div>

      <div className="card">
        <h2>2. Navegación</h2>
        <p>La barra superior contiene 7 pestañas:</p>
        <ul>
          <li><strong>🏆 Inicio:</strong> resumen, datos clave y sedes.</li>
          <li><strong>📷 Cámara / QR:</strong> escaneo de pósters, objetos y códigos QR.</li>
          <li><strong>🎬 Videos:</strong> reproducción de contenido oficial.</li>
          <li><strong>📊 Estadísticas:</strong> títulos, campeones y récords.</li>
          <li><strong>⚽ Jugadores:</strong> tarjetas interactivas con animación.</li>
          <li><strong>🎯 Trivia:</strong> 8 preguntas sobre la historia de los Mundiales.</li>
          <li><strong>📖 Manual:</strong> esta sección.</li>
        </ul>
      </div>

      <div className="card">
        <h2>3. Uso de la cámara y QR</h2>
        <ol>
          <li>Ir a la pestaña <strong>Cámara / QR</strong>.</li>
          <li>Pulsar <em>Activar cámara</em> y aceptar permisos.</li>
          <li>Apuntar al póster o código QR. El reconocimiento es automático.</li>
          <li>El resultado se muestra abajo; si es enlace, aparece el botón <em>Abrir enlace</em>.</li>
          <li>Usar <em>Cambiar cámara</em> para alternar frontal/trasera.</li>
          <li>Pulsar <em>Detener</em> al terminar para liberar la cámara.</li>
        </ol>
      </div>

      <div className="card">
        <h2>4. Videos</h2>
        <p>Pulsar el botón del video deseado para incrustar el reproductor. Botón <em>Cerrar</em> detiene la reproducción.</p>
      </div>

      <div className="card">
        <h2>5. Estadísticas</h2>
        <p>Tres vistas conmutables: <strong>Títulos</strong>, <strong>Campeones por año</strong> y <strong>Records</strong>.</p>
      </div>

      <div className="card">
        <h2>6. Jugadores (animaciones)</h2>
        <p>Al tocar la tarjeta de un jugador, su avatar rebota y se muestra una ficha con datos. Tocar de nuevo la oculta.</p>
      </div>

      <div className="card">
        <h2>7. Trivia</h2>
        <ol>
          <li>Leer la pregunta y elegir una opción.</li>
          <li>Verde = correcta, rojo = incorrecta.</li>
          <li>Pulsar <em>Siguiente</em> para avanzar; al final aparece el puntaje.</li>
          <li><em>Jugar de nuevo</em> reinicia el cuestionario.</li>
        </ol>
      </div>

      <div className="card">
        <h2>8. Diseño responsive</h2>
        <ul>
          <li>Layout fluido con CSS Grid + Flexbox.</li>
          <li>Meta viewport configurado para móviles (Android/iOS).</li>
          <li>Pestañas con scroll horizontal en pantallas pequeñas.</li>
          <li>Videos con relación 16:9 adaptativa.</li>
        </ul>
      </div>

      <div className="card">
        <h2>9. Solución de problemas</h2>
        <ul>
          <li><strong>Cámara no abre:</strong> revisar permisos del sitio; usar HTTPS o localhost.</li>
          <li><strong>QR no se detecta:</strong> mejorar iluminación y mantener el código dentro del marco verde.</li>
          <li><strong>Video no carga:</strong> revisar conexión y bloqueadores de anuncios.</li>
        </ul>
      </div>

      <div className="card">
        <h2>10. Créditos</h2>
        <p>Datos: FIFA, registros históricos públicos. Reconocimiento QR: <code>@zxing/browser</code>. Videos: YouTube embed.</p>
      </div>
    </>
  );
}
