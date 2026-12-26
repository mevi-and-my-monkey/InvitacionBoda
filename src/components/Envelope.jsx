import { useEffect, useRef, useState } from 'react';
import Tarjeta from './shared/Tarjeta';
import Ramo from './shared/Ramo';
import { RAMA } from './shared/Rama';
import { prefersReducedMotion } from '../data/wedding';
import './Envelope.css';

// Sobre con sello de cera: al tocarlo, el sello sale girando, la carta doblada
// en tres sube y se despliega, salen rayos de luz y brotan flores.
// Tomado de diseno-v4/sobres.jsx (SobreDespliega, variante "se despliega").
const COLORES = ['#f7c6cf', '#ffffff', '#e58aa8', '#fbe3d4'];

function Petalos({ desde, colores }) {
  return (
    <div className="so-petalos" aria-hidden="true">
      {Array.from({ length: 20 }, (_, i) => (
        <i key={i} style={{
          '--x': `${(i * 37 + 5) % 98}%`, '--s': `${11 + (i * 7) % 12}px`, '--c': colores[i % colores.length],
          '--t': `${6 + (i * 5) % 6}s`, '--d': `${desde + (i * 0.43) % 5}s`, '--v': `${(i % 2 ? 1 : -1) * (24 + (i * 11) % 40)}px`,
        }} />
      ))}
    </div>
  );
}

function Solapa() {
  return (
    <>
      <svg className="sombra" viewBox="0 0 400 474" aria-hidden="true"><path d="M0 0H400V250L222 452Q200 474 178 452L0 250Z" fill="#000a28" /></svg>
      <div className="solapa">
        <svg width="400" height="474" viewBox="0 0 400 474" aria-hidden="true">
          <defs><linearGradient id="sa-sol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#061a4e" /><stop offset=".75" stopColor="#0d2a70" /><stop offset="1" stopColor="#163a8c" /></linearGradient></defs>
          <path d="M0 0H400V250L222 452Q200 474 178 452L0 250Z" fill="url(#sa-sol)" />
          <path d="M0 0H400V250L222 452Q200 474 178 452L0 250Z" fill="url(#env-ramas)" opacity=".5" />
          <ellipse cx="200" cy="168" rx="165" ry="120" fill="#0a2464" style={{ filter: 'blur(26px)' }} />
          <path d="M13 0V245L187 441Q200 455 213 441L387 245V0" fill="none" stroke="#f2aebd" strokeWidth="1.8" />
          <path d="M20 0V242L191 434Q200 444 209 434L380 242V0" fill="none" stroke="#f2aebd" strokeWidth=".7" />
        </svg>
        <div className="textura" />
        <p className="nombres">Diana<b>&amp;</b>Alejandro</p>
      </div>
    </>
  );
}

function Sello({ abrir }) {
  return (
    <button type="button" className="sello" aria-label="Romper el sello y abrir" onClick={abrir}>
      <span />
      <span className="luz" />
    </button>
  );
}

function Pie({ abrir, guestName }) {
  return (
    <div className="pie">
      <p>Para {guestName}</p>
      <button type="button" className="p3-btn claro" onClick={abrir}>Abrir invitación</button>
    </div>
  );
}

function Frente({ abrir, guestName }) {
  return (
    <div className="frente">
      <svg width="400" height="850" viewBox="0 0 400 850" aria-hidden="true" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <pattern id="env-ramas" width="104" height="104" patternUnits="userSpaceOnUse">{RAMA}</pattern>
          <linearGradient id="sa-lado" x1="0" x2="1"><stop offset="0" stopColor="#0a2360" /><stop offset="1" stopColor="#051745" /></linearGradient>
          <linearGradient id="sa-lado2" x1="1" x2="0"><stop offset="0" stopColor="#0a2360" /><stop offset="1" stopColor="#051745" /></linearGradient>
          <linearGradient id="sa-bajo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b2566" /><stop offset=".5" stopColor="#03143f" /><stop offset="1" stopColor="#00103a" /></linearGradient>
          <filter id="sa-som" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="-5" stdDeviation="6" floodColor="#000a28" floodOpacity=".75" /></filter>
        </defs>
        <path d="M0 215 L200 452 L0 850Z" fill="url(#sa-lado)" />
        <path d="M400 215 L200 452 L400 850Z" fill="url(#sa-lado2)" />
        <g filter="url(#sa-som)"><path d="M0 850 V660 L184 455 Q200 438 216 455 L400 660 V850Z" fill="url(#sa-bajo)" /></g>
        <path d="M0 850 V660 L184 455 Q200 438 216 455 L400 660 V850Z" fill="url(#env-ramas)" opacity=".45" />
        <path d="M0 678 L187 469 Q200 455 213 469 L400 678" fill="none" stroke="#f2aebd" strokeWidth="1.3" opacity=".8" />
      </svg>
      <div className="textura" />
      <Solapa />
      <Sello abrir={abrir} />
      <Pie abrir={abrir} guestName={guestName} />
    </div>
  );
}

export default function Envelope({ onOpen, guestName }) {
  const [open, setOpen] = useState(false);
  const timeoutRef = useRef(null);

  const abrir = () => {
    if (open) return;
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return undefined;
    // Al terminar la secuencia (6.2s; casi instantáneo si se prefiere reducir
    // movimiento) se pasa directo a la invitación, sin botón "Ver de nuevo".
    const delay = prefersReducedMotion() ? 400 : 6200;
    timeoutRef.current = setTimeout(onOpen, delay);
    return () => clearTimeout(timeoutRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <div className="env-stage">
      <div className={`p3 so sa2 v2${open ? ' abierto' : ''}`}>
        <div className="fondo" />
        <div className="rayos" />
        <div className="atras"><div className="solapa-int" /><div className="forro" /></div>
        <div className="pliego">
          <div className="pliegos">
            <div className="panel p-medio"><div className="cara"><Tarjeta t={4.4} guestName={guestName} style={{ '--y': '-224px' }} /></div></div>
            <div className="panel p-abajo"><div className="cara"><Tarjeta t={4.4} guestName={guestName} style={{ '--y': '-448px' }} oculta /></div><div className="dorso" /></div>
            <div className="panel p-arriba"><div className="cara"><Tarjeta t={4.4} guestName={guestName} style={{ '--y': '0px' }} oculta /></div><div className="dorso"><b>D&amp;A</b><span>24 de abril de 2027</span></div></div>
          </div>
        </div>
        <Frente abrir={abrir} guestName={guestName} />
        <Ramo x={44} y={62} d={4.9} flores={[[4, 0, 0, 92, -10], [1, 58, -18, 66, 30], [2, -8, 62, 58, 10]]} />
        <Ramo x={358} y={716} d={5.2} flores={[[1, 0, 0, 94, 160], [6, -62, 14, 68, 60], [2, 8, -62, 60, 190]]} />
        <Petalos desde={4.8} colores={COLORES} />
      </div>
    </div>
  );
}
