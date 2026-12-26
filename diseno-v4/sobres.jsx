// Sobre con sello de cera y carta que se despliega. Estilos y tiempos en sobres.css.
const SO_IMG = "assets/v3/";
const SO_GUEST = "Familia Garcia";

function Petalos({ desde, colores }) {
  return (
    <div className="so-petalos" aria-hidden="true">
      {Array.from({ length: 20 }, (_, i) => (
        <i key={i} style={{
          "--x": `${(i * 37 + 5) % 98}%`, "--s": `${11 + (i * 7) % 12}px`, "--c": colores[i % colores.length],
          "--t": `${6 + (i * 5) % 6}s`, "--d": `${desde + (i * 0.43) % 5}s`, "--v": `${(i % 2 ? 1 : -1) * (24 + (i * 11) % 40)}px`,
        }} />
      ))}
    </div>
  );
}

function useSobre() {
  const [open, setOpen] = React.useState(false);
  return { open, abrir: () => setOpen(true), cerrar: () => setOpen(false) };
}

const RAMA = (
  <g fill="none" stroke="#3558a8" strokeWidth="1.3" strokeLinecap="round">
    <path d="M30 88C34 62 28 40 40 8" />
    <path d="M33 70q-18-2-22-16q17 0 22 16ZM32 52q16-4 20-18q-17 3-20 18ZM33 38q-15-4-17-17q14 2 17 17ZM37 20q12-3 15-14q-12 1-15 14Z" />
    <circle cx="72" cy="62" r="4" /><path d="M72 58q-7-12 0-18q7 6 0 18ZM76 62q12-7 18 0q-6 7-18 0ZM72 66q7 12 0 18q-7-6 0-18ZM68 62q-12 7-18 0q6-7 18 0Z" />
  </g>
);


// Piezas del sobre
function Defs() {
  return (
    <defs>
      <pattern id="sa-ramas" width="104" height="104" patternUnits="userSpaceOnUse">{RAMA}</pattern>
      <linearGradient id="sa-lado" x1="0" x2="1"><stop offset="0" stopColor="#0a2360" /><stop offset="1" stopColor="#051745" /></linearGradient>
      <linearGradient id="sa-lado2" x1="1" x2="0"><stop offset="0" stopColor="#0a2360" /><stop offset="1" stopColor="#051745" /></linearGradient>
      <linearGradient id="sa-bajo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b2566" /><stop offset=".5" stopColor="#03143f" /><stop offset="1" stopColor="#00103a" /></linearGradient>
      <filter id="sa-som" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="-5" stdDeviation="6" floodColor="#000a28" floodOpacity=".75" /></filter>
    </defs>
  );
}
const LADO_I = <path d="M0 215 L200 452 L0 850Z" fill="url(#sa-lado)" />;
const LADO_D = <path d="M400 215 L200 452 L400 850Z" fill="url(#sa-lado2)" />;
const BAJO = (
  <g>
    <g filter="url(#sa-som)"><path d="M0 850 V660 L184 455 Q200 438 216 455 L400 660 V850Z" fill="url(#sa-bajo)" /></g>
    <path d="M0 850 V660 L184 455 Q200 438 216 455 L400 660 V850Z" fill="url(#sa-ramas)" opacity=".45" />
    <path d="M0 678 L187 469 Q200 455 213 469 L400 678" fill="none" stroke="#f2aebd" strokeWidth="1.3" opacity=".8" />
  </g>
);

function Solapa() {
  return (
    <React.Fragment>
      <svg className="sombra" viewBox="0 0 400 474" aria-hidden="true"><path d="M0 0H400V250L222 452Q200 474 178 452L0 250Z" fill="#000a28" /></svg>
      <div className="solapa">
        <svg width="400" height="474" viewBox="0 0 400 474" aria-hidden="true">
          <defs><linearGradient id="sa-sol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#061a4e" /><stop offset=".75" stopColor="#0d2a70" /><stop offset="1" stopColor="#163a8c" /></linearGradient></defs>
          <path d="M0 0H400V250L222 452Q200 474 178 452L0 250Z" fill="url(#sa-sol)" />
          <path d="M0 0H400V250L222 452Q200 474 178 452L0 250Z" fill="url(#sa-ramas)" opacity=".5" />
          <ellipse cx="200" cy="168" rx="165" ry="120" fill="#0a2464" style={{ filter: "blur(26px)" }} />
          <path d="M13 0V245L187 441Q200 455 213 441L387 245V0" fill="none" stroke="#f2aebd" strokeWidth="1.8" />
          <path d="M20 0V242L191 434Q200 444 209 434L380 242V0" fill="none" stroke="#f2aebd" strokeWidth=".7" />
        </svg>
        <div className="textura" />
        <p className="nombres">Diana<b>&amp;</b>Alejandro</p>
      </div>
    </React.Fragment>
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

function Pie({ abrir }) {
  return (
    <div className="pie">
      <p>Para {SO_GUEST}</p>
      <button type="button" className="p3-btn claro" onClick={abrir}>Abrir invitación</button>
    </div>
  );
}

function Frente({ abrir }) {
  return (
    <div className="frente">
      <svg width="400" height="850" viewBox="0 0 400 850" aria-hidden="true" style={{ position: "absolute", inset: 0 }}><Defs />{LADO_I}{LADO_D}{BAJO}</svg>
      <div className="textura" />
      <Solapa />
      <Sello abrir={abrir} />
      <Pie abrir={abrir} />
    </div>
  );
}

// t: segundo en que se empieza a escribir el primer nombre
function Tarjeta({ t, style, oculta }) {
  const d = (x) => ({ "--d": `${t + x}s` });
  return (
    <div className="tarjeta" style={style} aria-hidden={oculta}>
      <p className="n"><span className="so-nombre escribe" style={d(0)}>Diana</span></p>
      <p className="y sube" style={d(0.6)}>&amp;</p>
      <p className="n" style={{ paddingTop: 0 }}><span className="so-nombre escribe" style={d(0.7)}>Alejandro</span></p>
      <div className="ventana"><img src={SO_IMG + "pareja-flores.jpg"} alt={oculta ? "" : "Ilustración de Diana y Alejandro"} /></div>
      <p className="f sube" style={d(1.2)}>Sábado 24 de abril<br />de 2027</p>
      <p className="g sube" style={d(1.4)}>Para {SO_GUEST}</p>
    </div>
  );
}

const Repetir = ({ cerrar }) => (
  <div className="so-btn2"><button type="button" className="p3-btn" onClick={cerrar}>Ver de nuevo</button></div>
);
const COLORES = ["#f7c6cf", "#ffffff", "#e58aa8", "#fbe3d4"];

// ---------- La carta se despliega ----------
function Ramo({ x, y, d, flores }) {
  return (
    <div className="ramo" style={{ left: x, top: y }} aria-hidden="true">
      {[20, 100, 170, 245, 320].map((r, i) => (
        <svg key={r} viewBox="0 0 30 70" width="30" height="70" style={{ left: -15, top: -70, transformOrigin: "50% 100%", "--r": `${r}deg`, "--d": `${d + i * 0.05}s` }}>
          <path d="M15 70C-4 46 2 16 15 0C28 16 34 46 15 70Z" fill={i % 2 ? "#6f8f4c" : "#55743a"} /><path d="M15 68V10" stroke="#a9c186" strokeWidth="1.2" />
        </svg>
      ))}
      {flores.map(([n, a, b, w, r], i) => (
        <img key={i} src={`${SO_IMG}flor${n}.png`} alt="" style={{ left: a - w / 2, top: b - w / 2, width: w, "--r": `${r}deg`, "--d": `${d + 0.15 + i * 0.12}s` }} />
      ))}
    </div>
  );
}

function SobreDespliega() {
  const { open, abrir, cerrar } = useSobre();
  return (
    <div className={`p3 so sa2 v2${open ? " abierto" : ""}`}>
      <div className="fondo" />
      <div className="rayos" />
      <div className="atras"><div className="solapa-int" /><div className="forro" /></div>
      <div className="pliego">
        <div className="pliegos">
          <div className="panel p-medio"><div className="cara"><Tarjeta t={4.4} style={{ "--y": "-224px" }} /></div></div>
          <div className="panel p-abajo"><div className="cara"><Tarjeta t={4.4} style={{ "--y": "-448px" }} oculta /></div><div className="dorso" /></div>
          <div className="panel p-arriba"><div className="cara"><Tarjeta t={4.4} style={{ "--y": "0px" }} oculta /></div><div className="dorso"><b>D&amp;A</b><span>24 de abril de 2027</span></div></div>
        </div>
      </div>
      <Frente abrir={abrir} />
      <Ramo x={44} y={62} d={4.9} flores={[[4, 0, 0, 92, -10], [1, 58, -18, 66, 30], [2, -8, 62, 58, 10]]} />
      <Ramo x={358} y={716} d={5.2} flores={[[1, 0, 0, 94, 160], [6, -62, 14, 68, 60], [2, 8, -62, 60, 190]]} />
      <Petalos desde={4.8} colores={COLORES} />
      <Repetir cerrar={cerrar} />
    </div>
  );
}

Object.assign(window, { SobreDespliega, Tarjeta, Ramo, RAMA });
