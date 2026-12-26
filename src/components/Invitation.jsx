import { useEffect, useRef, useState } from 'react';
import { Music, VolumeX } from 'lucide-react';
import Tarjeta from './shared/Tarjeta';
import Ramo from './shared/Ramo';
import { RAMA } from './shared/Rama';
import { DibujoIglesia, DibujoKiosco, VestidoNovia } from './shared/Dibujos';
import CalendarButtons from './shared/CalendarButtons';
import ConfirmationForm from './ConfirmationForm';
import { useCountdown, WEDDING_START, ITINERARY, PADRINOS, VENUES, CONTACTS, GIFTS } from '../data/wedding';
import './Invitation.css';

import sello from '../assets/v3/sello.png';
import pareja from '../assets/v3/pareja.png';
import cuyo from '../assets/v3/cuyo.png';
import ramon from '../assets/v3/ramon.png';
import perro from '../assets/v3/perro.png';
import perra from '../assets/v3/perra.png';
import pez from '../assets/v3/pez.png';
import flor1 from '../assets/v3/flor1.png';
import flor2 from '../assets/v3/flor2.png';
import flor4 from '../assets/v3/flor4.png';
import flor6 from '../assets/v3/flor6.png';

// Opción 4 (sobre + invitación). Tomado de diseno-v4/opcion-4.jsx (Invitacion4).

function Hoja4({ className = '', children }) {
  return <section className={`p4-hoja ${className}`}>{children}</section>;
}

function Calendario4() {
  const c = useCountdown(WEDDING_START);
  // 1 de abril de 2027 es jueves
  const celdas = [...Array(3).fill(null), ...Array.from({ length: 30 }, (_, i) => i + 1)];
  return (
    <Hoja4 className="p4-cal">
      <h2>Abril</h2>
      <div className="mes">
        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => <b key={i}>{d}</b>)}
        {celdas.map((d, i) => <span key={i} className={d === 24 ? 'hoy' : ''}>{d}</span>)}
      </div>
      <p className="falta">Faltan <strong>{c.days}</strong> días</p>
      <p>{c.hours} horas, {c.minutes} minutos y {c.seconds} segundos</p>
      <CalendarButtons />
    </Hoja4>
  );
}

function Lugar4({ lado, dibujo, venue }) {
  const e = encodeURIComponent(venue.query);
  return (
    <Hoja4 className={`p4-lugar ${lado}`}>
      <div className="dib">{dibujo}</div>
      <p className="t">{venue.time}</p>
      <h3>{venue.name}</h3>
      <p>{venue.addr[0]}<br />{venue.addr[1]}</p>
      <div className="b">
        <a className="p3-btn" target="_blank" rel="noopener" href={`https://www.google.com/maps/search/?api=1&query=${e}`}>Google Maps</a>
        <a className="p3-btn linea" target="_blank" rel="noopener" href={`https://waze.com/ul?q=${e}&navigate=yes`}>Waze</a>
      </div>
    </Hoja4>
  );
}

// Itinerario: el fondo va de la tarde a la madrugada.
function ElDia4() {
  const top = [6, 166, 292, 490, 624, 756, 884];
  const x = [62, 92, 58, 94, 56, 92, 66];
  const y = top.map((t) => t + 32);
  const d = y.reduce((s, v, i) => (i === 0 ? `M${x[0]} ${v}` : `${s}C${x[i - 1]} ${(y[i - 1] + v) / 2} ${x[i]} ${(y[i - 1] + v) / 2} ${x[i]} ${v}`), '');
  return (
    <section className="iv-dia p4-dia">
      <svg className="pico" viewBox="0 0 400 100" aria-hidden="true"><path d="M0 101V96L178 8Q200-2 222 8L400 96V101Z" fill="#bcd8e2" /></svg>
      <h2>De la misa a la tornaboda</h2>
      <ol>
        <svg width="400" height="1036" viewBox="0 0 400 1036" aria-hidden="true">
          <path d={d} fill="none" stroke="#fff" strokeWidth="2.5" strokeDasharray="2 9" strokeLinecap="round" />
          {[[386, 560], [18, 650], [388, 690], [14, 770], [387, 800], [16, 850], [388, 925], [180, 1004], [60, 1014], [300, 1024], [120, 986]].map(([a, b], i) => (
            <circle key={i} cx={a} cy={b} r={i % 3 ? 1.6 : 2.6} fill="#fff" />
          ))}
          <circle cx={x[0]} cy={y[0]} r="27" fill="#f5b21c" />
          {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${x[0]} ${y[0] - 33}v-8`} stroke="#f5b21c" strokeWidth="3" strokeLinecap="round" transform={`rotate(${i * 30} ${x[0]} ${y[0]})`} />)}
          {[1, 2].map((i) => <circle key={i} cx={x[i]} cy={y[i]} r="9" fill="#00123f" stroke="#fff" strokeWidth="3" />)}
          {[3, 4, 5].map((i) => <circle key={i} cx={x[i]} cy={y[i]} r="9" fill="#f7c6cf" />)}
          <path d={`M${x[6] + 8} ${y[6] - 28}a28 28 0 1 0 20 42a24 24 0 0 1-20-42Z`} fill="#fdf1f3" />
        </svg>
        {ITINERARY.map(([time, event, sub], i) => (
          <li key={time} className={i > 2 ? 'noche' : ''} style={{ top: top[i] }}>
            <time>{time}</time>
            <h3>{event}</h3>
            {sub && <p>{sub}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}

// "Donde hay amor, hay familia", con toda la familia (Ramón, los perritos, el cuyo y el pez)
function Familia4() {
  const rama = (
    <svg viewBox="0 0 70 24" width="70" height="24" aria-hidden="true">
      <path d="M2 12h60" stroke="#4b6634" strokeWidth="1.6" fill="none" />
      <path d="M14 12q4-11 16-10-3 10-16 10ZM14 12q4 11 16 10-3-10-16-10ZM36 12q4-10 14-9-3 9-14 9ZM36 12q4 10 14 9-3-9-14-9Z" fill="#6f8f4c" />
    </svg>
  );
  return (
    <section className="p4-familia">
      <div className="marco">
        <img className="f a" src={flor4} alt="" /><img className="f b" src={flor1} alt="" /><img className="f c" src={flor2} alt="" />
        <img className="f d" src={flor1} alt="" /><img className="f e" src={flor6} alt="" />
        <p className="lema"><span>Donde hay</span><b>amor,</b><span className="hay">{rama}<i>hay</i>{rama}</span><b className="dos">familia</b></p>
        <svg className="pasto" viewBox="0 0 360 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 46Q90 4 190 30T360 22V120H0Z" fill="#9ab963" /><path d="M0 82Q130 46 360 76V120H0Z" fill="#83a44e" /></svg>
      </div>
      <div className="todos">
        <img className="ramon" src={ramon} alt="Ramón" />
        <img className="perro" src={perro} alt="El perrito" /><img className="perra" src={perra} alt="La perrita" />
        <img className="cuyo" src={cuyo} alt="El cuyo" />
        <span className="pecera"><img src={pez} alt="El pez" /></span>
      </div>
    </section>
  );
}

export default function Invitation({ guestName, tickets }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const pausedByVisibilityRef = useRef(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.35;
    audio.loop = true;
    const play = audio.play();
    if (play !== undefined) {
      play.then(() => setPlaying(true)).catch(() => {});
    }
  }, []);

  // Si el usuario sale de la pestaña/app, pausar la música; al volver, reanudarla
  // (solo si se había pausado por esto y no porque el usuario la detuvo a mano).
  useEffect(() => {
    const handleVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden) {
        if (!audio.paused) {
          pausedByVisibilityRef.current = true;
          audio.pause();
          setPlaying(false);
        }
      } else if (pausedByVisibilityRef.current) {
        pausedByVisibilityRef.current = false;
        audio.play().then(() => setPlaying(true)).catch(() => {});
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    pausedByVisibilityRef.current = false;
    if (playing) { audio.pause(); setPlaying(false); }
    else { audio.play(); setPlaying(true); }
  };

  return (
    <div className="p3 p4">
      <audio ref={audioRef} src="/music/marte.mp3" preload="auto" />

      <svg className="p4-fondo" aria-hidden="true">
        <defs><pattern id="p4-ramas" width="104" height="104" patternUnits="userSpaceOnUse">{RAMA}</pattern></defs>
        <rect width="100%" height="100%" fill="url(#p4-ramas)" />
      </svg>
      <button type="button" className="iv-musica" aria-label="Música" onClick={toggleMusic}>
        {playing ? <Music size={20} /> : <VolumeX size={20} />}
      </button>

      <div className="sa2 p4-hero">
        <div className="fondo" />
        <Tarjeta t={0} guestName={guestName} />
        <Ramo x={44} y={62} d={0} flores={[[4, 0, 0, 92, -10], [1, 58, -18, 66, 30], [2, -8, 62, 58, 10]]} />
        <Ramo x={358} y={716} d={0} flores={[[1, 0, 0, 94, 160], [6, -62, 14, 68, 60], [2, 8, -62, 60, 190]]} />
        <svg className="p4-punta" viewBox="0 0 400 130" aria-hidden="true">
          <path d="M0 130V104L176 10Q200-3 224 10L400 104V130Z" fill="#00123f" /><path d="M0 120L180 24Q200 14 220 24L400 120" fill="none" stroke="#f2aebd" strokeWidth="1.500" />
        </svg>
      </div>

      <section className="p4-azul p4-invita">
        <img className="p4-sello" src={sello} alt="" />
        <p>Te invitamos a ti</p>
        <p className="g">{guestName}</p>
        <p className="p">{tickets} {tickets === 1 ? 'pase reservado' : 'pases reservados'} con cariño</p>
        <a className="p3-btn claro" href="#confirmar" onClick={(e) => e.preventDefault()}>Confirmar asistencia</a>
        <p className="frase">El amor no consiste en mirarse el uno al otro, sino en mirar juntos en la misma dirección.</p>
      </section>

      <Calendario4 />

      <Hoja4 className="p4-padres">
        <h2><small>Con amor y gratitud a</small>nuestros padres</h2>
        <p className="r">De la novia</p>
        <p className="nn">Guadalupe Torres<br />Hugo García</p>
        <p className="r">Del novio</p>
        <p className="nn">Alicia Villafuerte<br />Martín Mejía</p>
        <img className="f1" src={flor4} alt="" /><img className="f2" src={flor1} alt="" />
      </Hoja4>

      <Hoja4 className="p4-padrinos">
        <h2><small>Y con la bendición de</small>nuestros padrinos</h2>
        <div className="vela"><p className="r">Velación</p><p className="nn">Mayra García<br />Félix Parra</p></div>
        <div className="seis">
          {PADRINOS.map(([rol, ...n]) => (
            <div key={rol}><p className="r">{rol}</p>{n.map((x) => <p key={x}>{x}</p>)}</div>
          ))}
        </div>
      </Hoja4>

      <section className="p4-azul"><h2>Dónde te esperamos</h2></section>
      <Lugar4 lado="a" dibujo={<DibujoIglesia />} venue={VENUES.misa} />
      <Lugar4 lado="b" dibujo={<DibujoKiosco />} venue={VENUES.recepcion} />

      <ElDia4 />
      <Familia4 />

      <Hoja4 className="p4-vestir">
        <h2>Código formal</h2>
        <p>Caballeros: traje oscuro.<br />Damas: vestido largo o de cocktail.</p>
        <img src={pareja} alt="" />
        <div className="blanco">
          <VestidoNovia />
          <p className="solo">El blanco está reservado para la <em>novia</em></p>
          <p>¡Cualquier otro color es bienvenido!</p>
          <div className="tonos" aria-hidden="true">{['#d9791a', '#f5b21c', '#6f8f4c', '#7fb6cc', '#34518f', '#6d3f86'].map((c) => <i key={c} style={{ background: c }} />)}</div>
        </div>
      </Hoja4>

      <Hoja4 className="p4-regalos">
        <h2>Mesa de regalos</h2>
        <p>Tu presencia es nuestro mejor regalo. Y si quieres tener un detalle con nosotros, aquí te dejamos nuestras mesas:</p>
        {GIFTS.map((g) => (
          <a key={g.store} href={g.url} target="_blank" rel="noopener"><b>{g.store}</b><span>{g.code}</span></a>
        ))}
      </Hoja4>

      <Hoja4 className="p4-ninos">
        <img src={cuyo} alt="" />
        <div><h3>Niños bienvenidos</h3><p>Tendremos un rinconcito para los pequeños.</p></div>
      </Hoja4>

      <ConfirmationForm guestName={guestName} maxTickets={tickets} />

      <section className="p4-azul p4-contacto">
        <h2>¿Alguna duda?</h2>
        {CONTACTS.map((c) => (
          <a key={c.name} href={`tel:${c.phoneHref}`}><b>{c.name}</b><span>{c.role}</span><em>{c.phoneDisplay}</em></a>
        ))}
        <img className="p4-sello fin" src={sello} alt="D&A" />
        <p>#DianaYAlejandroSeCasan</p>
      </section>
    </div>
  );
}
