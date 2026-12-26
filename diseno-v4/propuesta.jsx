// Propuesta mejorada: el sobre (sobres.jsx) y la invitación.
// Estilos en propuesta.css. Textos: los mismos de la web (P3).

const P3 = {
  guest: "Familia Garcia",
  passes: 2,
  start: new Date("2027-04-24T17:00:00-06:00"),
  img: "assets/v3/",
  itinerary: [
    ["5:00 PM", "Ceremonia religiosa", "Parroquia Señor de la Misericordia"],
    ["6:00 PM", "Sesión de fotos", "Cocktail para los invitados"],
    ["6:30 PM", "Recepción", "Lienzo Charro de Aragón"],
    ["8:00 PM", "Cena", "Servida en sus mesas"],
    ["9:30 PM", "Primer baile y brindis", ""],
    ["10:00 PM", "¡A bailar!", "Pista abierta toda la noche"],
    ["2:00 AM", "Tornaboda", "Para los más fiesteros"],
  ],
  padrinos: [
    ["Anillos", "Griselda Torres"],
    ["Lazos", "Guadalupe Méndez", "Víctor Romero"],
    ["Arras", "Ernesto Villafuerte", "Evelia"],
    ["Biblia", "Manuela Torres", "Eustaquio Hernández"],
    ["Ramo", "Diana Mejía"],
    ["Medallas", "Patricia García", "Victor Hurtado"],
  ],
};

// ---------- Invitación ----------
function DibujoIglesia() {
  return (
    <svg viewBox="0 0 220 170" aria-hidden="true" stroke="#00123f" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
            <path d="M8 164H212" />
            <path d="M62 164V84L110 48l48 36v80Z" fill="#fff" />
            <path d="M34 164V66h34v98ZM152 164V66h34v98Z" fill="#f7c6cf" />
            <path d="M34 66q17-34 34 0ZM152 66q17-34 34 0Z" fill="#d9791a" />
            <path d="M51 49V34M45 40h12M169 49V34M163 40h12M110 48V22M102 31h16" fill="none" />
            <path d="M44 98V84q7-11 14 0v14ZM162 98V84q7-11 14 0v14Z" fill="#00123f" />
            <path d="M92 164v-34q18-26 36 0v34Z" fill="#a32a58" /><path d="M110 118v46" />
            <circle cx="110" cy="88" r="12" fill="#bcd8e2" /><path d="M110 76v24M98 88h24" />
          </svg>
  );
}
function DibujoSombrero() {
  return (
    <svg viewBox="0 0 220 170" aria-hidden="true" stroke="#00123f" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
            <path d="M4 10Q110 44 216 10" fill="none" />
            {[[18, 15, "#a32a58"], [56, 23, "#fff"], [94, 26, "#d9791a"], [132, 25, "#f7c6cf"], [170, 19, "#a32a58"]].map(([a, b, c]) => (
              <g key={a} transform={`translate(${a} ${b})`}>
                <path d="M0 0H32V28l-5.300 5-5.300-5-5.400 5-5.300-5-5.400 5L0 28Z" fill={c} strokeWidth="1.8" />
                <circle cx="16" cy="13" r="4.500" fill="#bcd8e2" strokeWidth="1.500" />
              </g>
            ))}
            <path d="M22 132q4-18 34-16h108q30-2 34 16 2 26-88 26t-88-26Z" fill="#d9791a" />
            <path d="M68 128q8-10 14-38 6-18 28-14 22-4 28 14 6 28 14 38-42 18-84 0Z" fill="#e8963f" />
            <path d="M74 118q36 14 72 0l5 10q-41 18-82 0Z" fill="#a32a58" />
            <path d="M36 134q74 30 148 0" fill="none" stroke="#fff" strokeDasharray="1 7" />
          </svg>
  );
}

const P3_EVENTO = {
  title: "Boda de Diana y Alejandro",
  details: "Misa 5:00 PM, Parroquia Señor de la Misericordia. Recepción 6:30 PM, Lienzo Charro de Aragón.",
  location: "Parroquia Señor de la Misericordia, Lindavista, 07300 CDMX",
  start: P3.start,
  durationMinutes: 540,
};
const bajarIcs = () => {
  const a = document.createElement("a");
  a.href = buildIcsUrl(P3_EVENTO);
  a.download = "boda-diana-alejandro.ics";
  a.click();
};

function BotonesCalendario() {
  return (
    <div className="b">
      <a className="p3-btn" href={buildGCalUrl(P3_EVENTO)} target="_blank" rel="noopener">Google Calendar</a>
      <button type="button" className="p3-btn linea" onClick={bajarIcs}>Apple</button>
    </div>
  );
}

function FaltanDias() {
  const c = useCountdown(P3.start);
  return (
    <section className="iv-sec iv-faltan">
      <h2>Ya casi es el día</h2>
      <p className="d">{c.days}<small>días</small></p>
      <p className="h">{c.hours} horas, {c.minutes} minutos y {c.seconds} segundos</p>
      <BotonesCalendario />
    </section>
  );
}

function Lugar({ time, name, addr, q, children }) {
  const e = encodeURIComponent(q);
  return (
    <article className="iv-lugar">
      {children}
      <p className="t">{time}</p>
      <h3>{name}</h3>
      <p>{addr[0]}<br />{addr[1]}</p>
      <div className="b">
        <a className="p3-btn" target="_blank" rel="noopener" href={`https://www.google.com/maps/search/?api=1&query=${e}`}>Google Maps</a>
        <a className="p3-btn linea" target="_blank" rel="noopener" href={`https://waze.com/ul?q=${e}&navigate=yes`}>Waze</a>
      </div>
    </article>
  );
}

// El fondo va de la tarde a la madrugada, igual que la fiesta.
function ElDia() {
  const top = [6, 166, 292, 490, 624, 756, 884];
  const x = [62, 92, 58, 94, 56, 92, 66];
  const y = top.map((t) => t + 32);
  const d = y.reduce((s, v, i) => i === 0 ? `M${x[0]} ${v}` : `${s}C${x[i - 1]} ${(y[i - 1] + v) / 2} ${x[i]} ${(y[i - 1] + v) / 2} ${x[i]} ${v}`, "");
  return (
    <section className="iv-dia">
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

// El formulario solo muestra el diseño: no envía respuestas.
function Confirmar() {
  const [va, setVa] = React.useState(null);
  const [n, setN] = React.useState(P3.passes);
  const [fin, setFin] = React.useState(false);
  return (
    <section className="iv-rsvp" id="confirmar">
      <h2>¿Vienes?</h2>
      <p>Confirma antes del 24 de marzo</p>
      <div className="iv-perros">
        <img src={P3.img + "perro.png"} alt="" /><img src={P3.img + "perra.png"} alt="" />
      </div>
      <form className="iv-form" onSubmit={(e) => { e.preventDefault(); setFin(true); }}>
        <p className="para">{P3.guest}</p>
        {fin ? (
          <React.Fragment>
            <p className="fin" role="status">{va === "si" ? `Confirmaste ${n} ${n === 1 ? "lugar" : "lugares"}. Nos vemos el 24 de abril.` : "Gracias por avisarnos. Los vamos a extrañar."}</p>
            <button type="button" className="p3-btn" onClick={() => setFin(false)}>Cambiar respuesta</button>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <fieldset>
              <legend>¿Nos acompañan?</legend>
              <div className="op">
                <button type="button" aria-pressed={va === "si"} onClick={() => setVa("si")}>Sí, ahí estaré</button>
                <button type="button" aria-pressed={va === "no"} onClick={() => setVa("no")}>No podré ir</button>
              </div>
            </fieldset>
            {va !== "no" && (
              <fieldset>
                <legend>¿Cuántos asistirán?</legend>
                <div className="op">
                  {Array.from({ length: P3.passes }, (_, i) => (
                    <button key={i} type="button" aria-pressed={va === "si" && n === i + 1} onClick={() => { setVa("si"); setN(i + 1); }}>{i + 1} {i ? "personas" : "persona"}</button>
                  ))}
                </div>
              </fieldset>
            )}
            <button type="submit" className="p3-btn" disabled={!va}>Confirmar asistencia</button>
          </React.Fragment>
        )}
      </form>
    </section>
  );
}

function InvitacionV3() {
  return (
    <div className="p3 iv">
      <button type="button" className="iv-musica" aria-label="Música"><Icon.Music size={20} /></button>
      <header className="iv-hero">
        <img src={P3.img + "hero.jpg"} alt="Diana y Alejandro en el jardín con sus mascotas" />
        <div className="tit">
          <p>Nos casamos</p>
          <h1>Diana<i>&amp;</i>Alejandro</h1>
        </div>
        <svg className="borde" viewBox="0 0 400 24" aria-hidden="true"><path d="M0 12Q60-4 140 12T290 14T400 6V24H0Z" fill="#fdf1f3" /></svg>
      </header>

      <section className="iv-sec iv-cuando">
        <p className="mes">Sábado</p>
        <p className="dia">24</p>
        <p className="mes">de abril de 2027</p>
        <p className="hora">5:00 PM, Ciudad de México</p>
      </section>

      <section className="iv-boleto">
        <p>Te invitamos a ti</p>
        <p className="g">{P3.guest}</p>
        <div className="corte" />
        <p className="p">{P3.passes} pases reservados con cariño</p>
        <a className="p3-btn" href="#confirmar" onClick={(e) => e.preventDefault()}>Confirmar asistencia</a>
      </section>

      <p className="iv-frase">El amor no consiste en mirarse el uno al otro, sino en mirar juntos en la misma dirección.</p>

      <FaltanDias />

      <section className="iv-sec iv-padres">
        <h2>Con amor y gratitud a nuestros padres</h2>
        <div className="dos">
          <div><p>De la novia</p><b>Guadalupe Torres</b><b>Hugo García</b></div>
          <div><p>Del novio</p><b>Alicia Villafuerte</b><b>Martín Mejía</b></div>
        </div>
      </section>

      <section className="iv-sec iv-padrinos">
        <h2>Y con la bendición de nuestros padrinos</h2>
        <div className="iv-velacion">
          <h3>Velación</h3>
          <p>Mayra García<br />Félix Parra</p>
        </div>
        <dl>
          {P3.padrinos.map(([rol, ...n]) => (
            <div key={rol}><dt>{rol}</dt><dd>{n.map((x) => <React.Fragment key={x}>{x}<br /></React.Fragment>)}</dd></div>
          ))}
        </dl>
      </section>

      <section className="iv-lugares">
        <div className="iv-sec"><h2>Dónde te esperamos</h2></div>
        <Lugar time="5:00 PM" name="Misa en la Parroquia Señor de la Misericordia" addr={["Av. Insurgentes Nte, Lindavista", "Gustavo A. Madero, 07300 CDMX"]} q="Parroquia Señor de la Misericordia Lindavista CDMX">
          <DibujoIglesia />
        </Lugar>
        <Lugar time="6:30 PM" name="Recepción en el Lienzo Charro de Aragón" addr={["Av. 661 300, San Juan de Aragón", "Gustavo A. Madero, 07920 CDMX"]} q="Lienzo Charro de Aragón San Juan de Aragón CDMX">
          <DibujoSombrero />
        </Lugar>
      </section>

      <div className="iv-familia">
        <img src="assets/web/cuando-donde.jpg" alt="Ramón y las demás mascotas de la familia" />
        <p>Donde hay amor,<br />hay familia</p>
      </div>

      <section className="iv-sec iv-vestir">
        <h2>Código formal</h2>
        <div>
          <p>Caballeros: traje oscuro.<br />Damas: vestido largo o de cocktail.</p>
          <p>Te pedimos reservar el blanco para la novia. ¡Cualquier otro color es bienvenido!</p>
        </div>
        <img src={P3.img + "pareja.png"} alt="" />
      </section>

      <section className="iv-sec iv-regalos">
        <h2>Mesa de regalos</h2>
        <p>Tu presencia ya es un regalo más que suficiente. Si deseas algo más:</p>
        <div>
          <a href="https://mesaderegalos.liverpool.com.mx/milistaderegalos/52011107" target="_blank" rel="noopener"><b>Liverpool</b><span>Mesa 52011107</span></a>
          <a href="https://www.amazon.com.mx/wedding/guest-view/1QRKG4E1JGTWV" target="_blank" rel="noopener"><b>Amazon</b><span>Lista A&amp;D 2027</span></a>
        </div>
      </section>

      <section className="iv-ninos">
        <img src={P3.img + "cuyo.png"} alt="" />
        <div><h3>Niños bienvenidos</h3><p>Tendremos un rinconcito para los pequeños.</p></div>
      </section>

      <ElDia />
      <Confirmar />

      <section className="iv-sec iv-contacto">
        <h2>¿Alguna duda?</h2>
        <div>
          <a href="tel:+525521906519"><b>Lupita</b><span>Mamá de Diana</span><em>55 2190 6519</em></a>
          <a href="tel:+523222757595"><b>Diana</b><span>Hermana de Alejandro</span><em>322 275 7595</em></a>
        </div>
      </section>
      <footer className="iv-pie"><p>D&amp;A</p><p>#DianaYAlejandroSeCasan</p></footer>
    </div>
  );
}

Object.assign(window, { P3, DibujoIglesia, DibujoSombrero, BotonesCalendario, Confirmar, InvitacionV3 });
