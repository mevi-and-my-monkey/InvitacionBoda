// Ramo de flores dibujado con tallos SVG + imágenes de flores.
// Tomado de diseno-v4/sobres.jsx.
import flor1 from '../../assets/v3/flor1.png';
import flor2 from '../../assets/v3/flor2.png';
import flor4 from '../../assets/v3/flor4.png';
import flor6 from '../../assets/v3/flor6.png';

const FLORES = { 1: flor1, 2: flor2, 4: flor4, 6: flor6 };

export default function Ramo({ x, y, d, flores }) {
  return (
    <div className="ramo" style={{ left: x, top: y }} aria-hidden="true">
      {[20, 100, 170, 245, 320].map((r, i) => (
        <svg key={r} viewBox="0 0 30 70" width="30" height="70" style={{ left: -15, top: -70, transformOrigin: '50% 100%', '--r': `${r}deg`, '--d': `${d + i * 0.05}s` }}>
          <path d="M15 70C-4 46 2 16 15 0C28 16 34 46 15 70Z" fill={i % 2 ? '#6f8f4c' : '#55743a'} /><path d="M15 68V10" stroke="#a9c186" strokeWidth="1.2" />
        </svg>
      ))}
      {flores.map(([n, a, b, w, r], i) => (
        <img key={i} src={FLORES[n]} alt="" style={{ left: a - w / 2, top: b - w / 2, width: w, '--r': `${r}deg`, '--d': `${d + 0.15 + i * 0.12}s` }} />
      ))}
    </div>
  );
}
