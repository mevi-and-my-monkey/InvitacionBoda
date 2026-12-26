// Botones "Agregar al calendario". Tomado de diseno-v4/propuesta.jsx (BotonesCalendario).
import { buildGCalUrl, buildIcsUrl, getWeddingEvent } from '../../data/wedding';

function bajarIcs() {
  const a = document.createElement('a');
  a.href = buildIcsUrl(getWeddingEvent());
  a.download = 'boda-diana-alejandro.ics';
  a.click();
}

export default function CalendarButtons() {
  return (
    <div className="b">
      <a className="p3-btn" href={buildGCalUrl(getWeddingEvent())} target="_blank" rel="noopener">Google Calendar</a>
      <button type="button" className="p3-btn linea" onClick={bajarIcs}>Apple</button>
    </div>
  );
}
