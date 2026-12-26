import { useState } from 'react';
import confetti from 'canvas-confetti';
import perro from '../assets/v3/perro.png';
import perra from '../assets/v3/perra.png';
import './ConfirmationForm.css';

// Diseño tomado de diseno-v4/propuesta.jsx (Confirmar), con el envío real
// de la confirmación (Google Sheets) que ya tenía la app.
const SHEETS_URL = import.meta.env.VITE_SHEETS_URL
  || 'https://script.google.com/macros/s/AKfycbxGoSedPPr-f_A6mIwtrox3zpU0FDKCGJtYKjnX5OJFARD_EqMUBIDhotHh9cIgEFY/exec';

function saveToSheets(guestName, attending, count) {
  const url = new URL(SHEETS_URL);
  url.searchParams.set('nombre', guestName);
  url.searchParams.set('asistencia', attending ? 'Sí' : 'No');
  url.searchParams.set('personas', attending ? count : 0);
  url.searchParams.set('fecha', new Date().toLocaleString('es-MX', { timeZone: 'America/Mexico_City' }));
  // La imagen evita restricciones de CORS para peticiones GET simples a Apps Script.
  new Image().src = url.toString();
  console.log('[RSVP] enviando a sheets:', url.toString());
}

export default function ConfirmationForm({ guestName, maxTickets }) {
  const [va, setVa] = useState(null); // null | 'si' | 'no'
  const [n, setN] = useState(maxTickets);
  const [fin, setFin] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!va || sending) return;
    setSending(true);
    saveToSheets(guestName, va === 'si', va === 'si' ? n : 0);
    if (va === 'si') {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#a32a58', '#f7c6cf', '#d9791a'],
      });
    }
    setTimeout(() => { setSending(false); setFin(true); }, 600);
  };

  return (
    <section className="iv-rsvp" id="confirmar">
      <h2>¿Vienes?</h2>
      <p>Confirma antes del 24 de marzo</p>
      <div className="iv-perros">
        <img src={perro} alt="" /><img src={perra} alt="" />
      </div>
      <form className="iv-form" onSubmit={handleSubmit}>
        <p className="para">{guestName}</p>
        {fin ? (
          <>
            <p className="fin" role="status">
              {va === 'si'
                ? `Confirmaste ${n} ${n === 1 ? 'lugar' : 'lugares'}. Nos vemos el 24 de abril.`
                : 'Gracias por avisarnos. Los vamos a extrañar.'}
            </p>
            <button type="button" className="p3-btn" onClick={() => setFin(false)}>Cambiar respuesta</button>
          </>
        ) : (
          <>
            <fieldset>
              <legend>¿Nos acompañan?</legend>
              <div className="op">
                <button type="button" aria-pressed={va === 'si'} onClick={() => setVa('si')}>Sí, ahí estaré</button>
                <button type="button" aria-pressed={va === 'no'} onClick={() => setVa('no')}>No podré ir</button>
              </div>
            </fieldset>
            {va !== 'no' && (
              <fieldset>
                <legend>¿Cuántos asistirán?</legend>
                <div className="op">
                  {Array.from({ length: maxTickets }, (_, i) => (
                    <button key={i} type="button" aria-pressed={va === 'si' && n === i + 1} onClick={() => { setVa('si'); setN(i + 1); }}>
                      {i + 1} {i ? 'personas' : 'persona'}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}
            <button type="submit" className="p3-btn" disabled={!va || sending}>
              {sending ? 'Enviando…' : 'Confirmar asistencia'}
            </button>
          </>
        )}
      </form>
    </section>
  );
}
