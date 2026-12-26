// Tarjeta "Diana & Alejandro" — se usa dentro del sobre (animada al desplegarse)
// y arriba de la invitación (estática). Tomado de diseno-v4/sobres.jsx.
import parejaFlores from '../../assets/v3/pareja-flores.jpg';

// t: segundo en que empieza a "escribirse" el primer nombre (solo tiene efecto
// dentro de un ancestro .so.abierto; fuera de ahí se ve el resultado final).
export default function Tarjeta({ t = 0, guestName, style, oculta }) {
  const d = (x) => ({ '--d': `${t + x}s` });
  return (
    <div className="tarjeta" style={style} aria-hidden={oculta}>
      <p className="n"><span className="so-nombre escribe" style={d(0)}>Diana</span></p>
      <p className="y sube" style={d(0.6)}>&amp;</p>
      <p className="n" style={{ paddingTop: 0 }}><span className="so-nombre escribe" style={d(0.7)}>Alejandro</span></p>
      <div className="ventana"><img src={parejaFlores} alt={oculta ? '' : 'Ilustración de Diana y Alejandro'} /></div>
      <p className="f sube" style={d(1.2)}>Sábado 24 de abril<br />de 2027</p>
      <p className="g sube" style={d(1.4)}>Para {guestName}</p>
    </div>
  );
}
