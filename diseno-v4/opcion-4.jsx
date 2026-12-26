// Opción 4 · Versión de trabajo. Nació como copia de la opción 2; sus cambios van solo aquí y en opcion-4.css.
function Hoja4({ className = "", children }) {
  return <section className={`p4-hoja ${className}`}>{children}</section>;
}

function Calendario4() {
  const c = useCountdown(P3.start);
  // 1 de abril de 2027 es jueves
  const celdas = [...Array(3).fill(null), ...Array.from({ length: 30 }, (_, i) => i + 1)];
  return (
    <Hoja4 className="p4-cal">
      <h2>Abril</h2>
      <div className="mes">
        {["L", "M", "M", "J", "V", "S", "D"].map((d, i) => <b key={i}>{d}</b>)}
        {celdas.map((d, i) => <span key={i} className={d === 24 ? "hoy" : ""}>{d}</span>)}
      </div>
      <p className="falta">Faltan <strong>{c.days}</strong> días</p>
      <p>{c.hours} horas, {c.minutes} minutos y {c.seconds} segundos</p>
      <BotonesCalendario />
    </Hoja4>
  );
}

function Lugar4({ lado, dibujo, time, name, addr, q }) {
  const e = encodeURIComponent(q);
  return (
    <Hoja4 className={`p4-lugar ${lado}`}>
      <div className="dib">{dibujo}</div>
      <p className="t">{time}</p>
      <h3>{name}</h3>
      <p>{addr[0]}<br />{addr[1]}</p>
      <div className="b">
        <a className="p3-btn" target="_blank" rel="noopener" href={`https://www.google.com/maps/search/?api=1&query=${e}`}>Google Maps</a>
        <a className="p3-btn linea" target="_blank" rel="noopener" href={`https://waze.com/ul?q=${e}&navigate=yes`}>Waze</a>
      </div>
    </Hoja4>
  );
}

// Itinerario: el fondo va de la tarde a la madrugada (viene de la opción 1).
function ElDia4() {
  const top = [6, 166, 292, 490, 624, 756, 884];
  const x = [62, 92, 58, 94, 56, 92, 66];
  const y = top.map((t) => t + 32);
  const d = y.reduce((s, v, i) => i === 0 ? `M${x[0]} ${v}` : `${s}C${x[i - 1]} ${(y[i - 1] + v) / 2} ${x[i]} ${(y[i - 1] + v) / 2} ${x[i]} ${v}`, "");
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
        {P3.itinerary.map(([time, event, sub], i) => (
          <li key={time} className={i > 2 ? "noche" : ""} style={{ top: top[i] }}>
            <time>{time}</time>
            <h3>{event}</h3>
            {sub && <p>{sub}</p>}
          </li>
        ))}
      </ol>
    </section>
  );
}


function DibujoKiosco() {
  const arbol = (x, y, k, c) => (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M0 40V8" /><path d="M0-34c14-4 24 8 20 18 10 6 6 24-8 24H-12c-14 0-18-18-8-24-4-10 6-22 20-18Z" fill={c} />
    </g>
  );
  return (
    <svg viewBox="0 0 260 190" aria-hidden="true" stroke="#00123f" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" fill="none">
      <path d="M0 168Q60 146 130 150T260 166V190H0Z" fill="#9ab963" stroke="none" />
      {arbol(26, 124, 1.15, "#6f8f4c")}{arbol(236, 126, 1.05, "#6f8f4c")}{arbol(54, 136, .7, "#86a65a")}{arbol(208, 137, .68, "#86a65a")}
      <path d="M130 22V4" /><path d="M130 4q9-3 18 1-7 3-18 5Z" fill="#f5b21c" strokeWidth="1.8" /><circle cx="130" cy="25" r="4" fill="#d9791a" />
      <path d="M114 48q0-18 16-20 16 2 16 20Z" fill="#a32a58" />
      <path d="M70 84q34-8 44-36h32q10 28 44 36Z" fill="#a32a58" />
      <path d="M124 48q-2 24-18 36M136 48q2 24 18 36" stroke="#f7c6cf" strokeWidth="2" />
      <path d="M64 84h132v8H64Z" fill="#fff" />
      <path d="M78 92V144M104 92v52M156 92v52M182 92v52" strokeWidth="5" />
      <path d="M78 104q13-12 26-12M104 104q26-18 52 0M182 104q-13-12-26-12" />
      <path d="M72 122h32M156 122h32M72 142h32M156 142h32M84 122v20M91 122v20M98 122v20M162 122v20M169 122v20M176 122v20" strokeWidth="2" />
      <path d="M62 144h136v12H62Z" fill="#fff" /><path d="M54 156h152v13H54Z" fill="#f7c6cf" />
      <path d="M108 144h44l5 12h-54ZM103 156h54l6 14H97Z" fill="#fff" />
      <path d="M64 92q14 12 26 4t26 2 28 0 26-2 26-4" strokeWidth="1.5" />
      {[[74, 99], [92, 97], [112, 99], [130, 100], [148, 99], [168, 97], [186, 99]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="3.4" fill="#f5b21c" strokeWidth="1.5" />)}
      {[[16, 176], [40, 182], [66, 178], [192, 179], [218, 182], [244, 176]].map(([x, y], i) => (
        <g key={x}><circle cx={x} cy={y} r="5" fill={i % 2 ? "#f7c6cf" : "#fff"} strokeWidth="1.5" /><circle cx={x} cy={y} r="1.6" fill="#d9791a" stroke="none" /></g>
      ))}
    </svg>
  );
}

function VestidoNovia() {
  return (
    <svg viewBox="0 0 200 230" role="img" aria-label="Vestido de novia blanco" strokeLinejoin="round" strokeLinecap="round">
      <path d="M100 24c0-12 14-10 12-1-1 6-12 6-12 15M62 52l38-14 38 14" fill="none" stroke="#f7c6cf" strokeWidth="3.5" />
      <path d="M80 50Q74 70 82 84L78 112Q60 168 22 206 100 238 178 206 140 168 122 112L118 84Q126 70 120 50 112 66 100 68 88 66 80 50Z" fill="#fff" />
      <path d="M78 112q22 10 44 0M88 118Q80 172 56 214M112 118q8 54 32 96M100 119v102" fill="none" stroke="#e3c3cd" strokeWidth="2" />
      <path d="M78 110q22 10 44 0l1 7q-23 10-46 0Z" fill="#f7c6cf" />
      <path d="M22 206q8 8 16 5 8 9 18 4 9 9 20 4 11 9 24 2 13 7 24-2 11 5 20-4 10 5 18-4 8 3 16-5" fill="none" stroke="#f7c6cf" strokeWidth="2.5" />
      {[[70, 160], [86, 186], [116, 178], [134, 164], [60, 190], [140, 196], [100, 148]].map(([x, y]) => <path key={x} d={`M${x} ${y - 5}l1.500 3.500 3.500 1.500-3.500 1.500-1.500 3.500-1.500-3.500-3.500-1.500 3.500-1.500Z`} fill="#eab6c4" />)}
      {[[26, 66, 9], [170, 88, 11], [38, 128, 7], [164, 40, 7]].map(([x, y, k]) => <path key={x} d={`M${x} ${y - k}Q${x} ${y} ${x + k} ${y}Q${x} ${y} ${x} ${y + k}Q${x} ${y} ${x - k} ${y}Q${x} ${y} ${x} ${y - k}Z`} fill="#ffe9b8" />)}
    </svg>
  );
}

// "Donde hay amor, hay familia", con toda la familia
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
        <img className="f a" src="assets/v3/flor4.png" alt="" /><img className="f b" src="assets/v3/flor1.png" alt="" /><img className="f c" src="assets/v3/flor2.png" alt="" />
        <img className="f d" src="assets/v3/flor1.png" alt="" /><img className="f e" src="assets/v3/flor6.png" alt="" />
        <p className="lema"><span>Donde hay</span><b>amor,</b><span className="hay">{rama}<i>hay</i>{rama}</span><b className="dos">familia</b></p>
        <svg className="pasto" viewBox="0 0 360 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 46Q90 4 190 30T360 22V120H0Z" fill="#9ab963" /><path d="M0 82Q130 46 360 76V120H0Z" fill="#83a44e" /></svg>
      </div>
      <div className="todos">
        <img className="ramon" src="assets/v3/ramon.png" alt="Ramón" />
        <img className="perro" src="assets/v3/perro.png" alt="El perrito" /><img className="perra" src="assets/v3/perra.png" alt="La perrita" />
        <img className="cuyo" src="assets/v3/cuyo.png" alt="El cuyo" />
        <span className="pecera"><img src="assets/v3/pez.png" alt="El pez" /></span>
      </div>
    </section>
  );
}

function Invitacion4() {
  return (
    <div className="p3 p4">
      <svg className="p4-fondo" aria-hidden="true">
        <defs><pattern id="p4-ramas" width="104" height="104" patternUnits="userSpaceOnUse">{RAMA}</pattern></defs>
        <rect width="100%" height="100%" fill="url(#p4-ramas)" />
      </svg>
      <button type="button" className="iv-musica" aria-label="Música"><Icon.Music size={20} /></button>

      <div className="sa2 p4-hero">
        <div className="fondo" />
        <Tarjeta t={0} />
        <Ramo x={44} y={62} d={0} flores={[[4, 0, 0, 92, -10], [1, 58, -18, 66, 30], [2, -8, 62, 58, 10]]} />
        <Ramo x={358} y={716} d={0} flores={[[1, 0, 0, 94, 160], [6, -62, 14, 68, 60], [2, 8, -62, 60, 190]]} />
        <svg className="p4-punta" viewBox="0 0 400 130" aria-hidden="true">
          <path d="M0 130V104L176 10Q200-3 224 10L400 104V130Z" fill="#00123f" /><path d="M0 120L180 24Q200 14 220 24L400 120" fill="none" stroke="#f2aebd" strokeWidth="1.500" />
        </svg>
      </div>

      <section className="p4-azul p4-invita">
        <img className="p4-sello" src="assets/v3/sello.png" alt="" />
        <p>Te invitamos a ti</p>
        <p className="g">{P3.guest}</p>
        <p className="p">{P3.passes} pases reservados con cariño</p>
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
        <img className="f1" src="assets/v3/flor4.png" alt="" /><img className="f2" src="assets/v3/flor1.png" alt="" />
      </Hoja4>

      <Hoja4 className="p4-padrinos">
        <h2><small>Y con la bendición de</small>nuestros padrinos</h2>
        <div className="vela"><p className="r">Velación</p><p className="nn">Mayra García<br />Félix Parra</p></div>
        <div className="seis">
          {P3.padrinos.map(([rol, ...n]) => (
            <div key={rol}><p className="r">{rol}</p>{n.map((x) => <p key={x}>{x}</p>)}</div>
          ))}
        </div>
      </Hoja4>

      <section className="p4-azul"><h2>Dónde te esperamos</h2></section>
      <Lugar4 lado="a" dibujo={<DibujoIglesia />} time="5:00 PM" name="Misa en la Parroquia Señor de la Misericordia" addr={["Av. Insurgentes Nte, Lindavista", "Gustavo A. Madero, 07300 CDMX"]} q="Parroquia Señor de la Misericordia Lindavista CDMX" />
      <Lugar4 lado="b" dibujo={<DibujoKiosco />} time="6:30 PM" name="Recepción en el Lienzo Charro de Aragón" addr={["Av. 661 300, San Juan de Aragón", "Gustavo A. Madero, 07920 CDMX"]} q="Lienzo Charro de Aragón San Juan de Aragón CDMX" />

      <ElDia4 />
      <Familia4 />

      <Hoja4 className="p4-vestir">
        <h2>Código formal</h2>
        <p>Caballeros: traje oscuro.<br />Damas: vestido largo o de cocktail.</p>
        <img src="assets/v3/pareja.png" alt="" />
        <div className="blanco">
          <VestidoNovia />
          <p className="solo">El blanco está reservado para la <em>novia</em></p>
          <p>¡Cualquier otro color es bienvenido!</p>
          <div className="tonos" aria-hidden="true">{["#d9791a", "#f5b21c", "#6f8f4c", "#7fb6cc", "#34518f", "#6d3f86"].map((c) => <i key={c} style={{ background: c }} />)}</div>
        </div>
      </Hoja4>

      <Hoja4 className="p4-regalos">
        <h2>Mesa de regalos</h2>
        <p>Tu presencia es nuestro mejor regalo. Y si quieres tener un detalle con nosotros, aquí te dejamos nuestras mesas:</p>
        <a href="https://mesaderegalos.liverpool.com.mx/milistaderegalos/52011107" target="_blank" rel="noopener"><b>Liverpool</b><span>Mesa 52011107</span></a>
        <a href="https://www.amazon.com.mx/wedding/guest-view/1QRKG4E1JGTWV" target="_blank" rel="noopener"><b>Amazon</b><span>Lista A&amp;D 2027</span></a>
      </Hoja4>

      <Hoja4 className="p4-ninos">
        <img src="assets/v3/cuyo.png" alt="" />
        <div><h3>Niños bienvenidos</h3><p>Tendremos un rinconcito para los pequeños.</p></div>
      </Hoja4>

      <Confirmar />

      <section className="p4-azul p4-contacto">
        <h2>¿Alguna duda?</h2>
        <a href="tel:+525521906519"><b>Lupita</b><span>Mamá de Diana</span><em>55 2190 6519</em></a>
        <a href="tel:+523222757595"><b>Diana</b><span>Hermana de Alejandro</span><em>322 275 7595</em></a>
        <img className="p4-sello fin" src="assets/v3/sello.png" alt="D&A" />
        <p>#DianaYAlejandroSeCasan</p>
      </section>
    </div>
  );
}

Object.assign(window, { Invitacion4 });
