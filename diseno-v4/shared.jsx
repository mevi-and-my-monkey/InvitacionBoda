// Shared data + utilities + cross-variation components
// All exported to window at bottom of file.

const WEDDING = {
  couple: { groom: "Alejandro", bride: "Diana" },
  date: new Date("2027-04-24T16:00:00-06:00"),
  dateLong: "Sábado, 24 de Abril, 2027",
  dateShort: "24 · 04 · 2027",
  dayParts: { weekday: "Sábado", day: "24", month: "Abril", year: "2027" },
  ceremony: {
    label: "Misa",
    time: "5:00 PM",
    venue: "Parroquia Señor de la Misericordia",
    address: "Av. Insurgentes Nte., Lindavista",
    cityZip: "Gustavo A. Madero, 07300 CDMX",
    mapsUrl: "https://maps.app.goo.gl/bZyiarwmhnSEGVy99",
    mapEmbed:
      "https://www.google.com/maps?q=Parroquia+Se%C3%B1or+de+la+Misericordia+Lindavista+CDMX&output=embed",
  },
  reception: {
    label: "Recepción",
    time: "6:30 PM",
    venue: "Lienzo Charro de Aragón",
    address: "Av. 661 #300, San Juan de Aragón",
    cityZip: "Gustavo A. Madero, 07920 CDMX",
    mapsUrl: "https://maps.app.goo.gl/4RfwJkoV3HnNcngL6",
    mapEmbed:
      "https://www.google.com/maps?q=Lienzo+Charro+de+Aragon+CDMX&output=embed",
  },
  itinerary: [
    { time: "5:00 PM", title: "Ceremonia religiosa", note: "Parroquia Señor de la Misericordia" },
    { time: "6:30 PM", title: "Recepción", note: "Lienzo Charro de Aragón" },
    { time: "7:00 PM", title: "Cocktail de bienvenida", note: "" },
    { time: "8:00 PM", title: "Cena", note: "Servida en sus mesas" },
    { time: "9:30 PM", title: "Primer baile y brindis", note: "" },
    { time: "10:00 PM", title: "¡A bailar!", note: "Pista abierta toda la noche" },
    { time: "2:00 AM", title: "Tornaboda", note: "Para los más fiesteros" },
  ],
  padrinos: [
    { role: "Velación", names: ["Margarita Hernández", "Roberto Ortiz"], honored: true },
    { role: "Anillos", names: ["Lucía Mendoza", "Carlos Reyes"] },
    { role: "Lazo", names: ["Patricia Castro", "Jorge Torres"] },
    { role: "Arras", names: ["Ana López", "Miguel Soto"] },
    { role: "Biblia", names: ["Elena Vargas", "Antonio Ruiz"] },
    { role: "Ramo", names: ["María Fernández", "Pedro Aguilar"] },
    { role: "Medallas", names: ["Rosa Jiménez", "Eduardo Morán"] },
  ],
  dressCode: {
    label: "Formal",
    note: "Caballeros: traje oscuro. Damas: vestido largo o de cocktail.",
    avoidColors: ["Blanco"],
    avoidNote: "Te pedimos por favor reservar el blanco para la novia — ¡cualquier otro color es bienvenido!",
  },
  gifts: [
    { store: "Liverpool", code: "Mesa N° 51234", url: "https://mesaderegalos.liverpool.com.mx" },
    { store: "Amazon", code: "Lista A&D 2027", url: "https://amazon.com.mx/wedding/share/AlejandroDiana2027" },
  ],
  contacts: [
    { name: "Sofía", role: "Hermana de Diana — Confirmaciones", phone: "+52 55 1234 5678" },
    { name: "Ricardo", role: "Hermano de Alejandro — Logística", phone: "+52 55 9876 5432" },
  ],
  rsvpWhats: "525512345678", // Sofía's WA without +
  hashtag: "#AlejandroYDianaSeCasan",
  kids: true,
};

// Build a Google Calendar URL for a date range
function buildGCalUrl({ title, details, location, start, durationMinutes = 240 }) {
  const fmt = (d) =>
    d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const end = new Date(start.getTime() + durationMinutes * 60000);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    details: details || "",
    location: location || "",
    dates: `${fmt(start)}/${fmt(end)}`,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

// Build an ICS file blob URL for Apple Calendar / Outlook
function buildIcsUrl({ title, details, location, start, durationMinutes = 240 }) {
  const fmt = (d) =>
    d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const end = new Date(start.getTime() + durationMinutes * 60000);
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//A&D Wedding//ES",
    "BEGIN:VEVENT",
    `UID:ad-wedding-${start.getTime()}@example`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${(details || "").replace(/\n/g, "\\n")}`,
    `LOCATION:${location || ""}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const blob = new Blob([ics], { type: "text/calendar" });
  return URL.createObjectURL(blob);
}

// --- Live countdown hook ---
function useCountdown(target) {
  const [now, setNow] = React.useState(() => new Date());
  React.useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target.getTime() - now.getTime());
  const s = Math.floor(diff / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
    total: diff,
  };
}

// Google Sheet endpoint (Apps Script web app). Replace with your deployed URL.
// To wire this up: File > Make a copy of a Sheet, then Extensions > Apps Script:
//   function doPost(e){ const d=JSON.parse(e.postData.contents);
//     SpreadsheetApp.getActive().getActiveSheet().appendRow([new Date(),d.name,d.attending,d.count,d.note]);
//     return ContentService.createTextOutput(JSON.stringify({ok:true})); }
// Deploy as Web App (anyone), copy URL, paste below.
const RSVP_SHEET_URL = "https://script.google.com/macros/s/REEMPLAZAR_DEPLOY_ID/exec";

async function submitRsvpToSheet(data) {
  try {
    await fetch(RSVP_SHEET_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain" },
      body: JSON.stringify(data),
    });
    return { ok: true };
  } catch (e) {
    console.warn("RSVP send failed (URL placeholder?)", e);
    return { ok: true, simulated: true };
  }
}

// --- RSVP whatsapp message builder (legacy, kept for v1 & v2 cards) ---
function buildRsvpUrl({ guestName, attending, count, note }) {
  const text = attending
    ? `¡Hola! Soy *${guestName}*. Confirmo asistencia a la boda de Alejandro y Diana 💍 — somos *${count}* persona${count === 1 ? "" : "s"}.${note ? `\n\nNota: ${note}` : ""}`
    : `Hola, soy *${guestName}*. Lamento mucho no poder acompañarlos. Les mando un abrazo y muchas bendiciones para Alejandro y Diana.${note ? `\n\nNota: ${note}` : ""}`;
  return `https://wa.me/${WEDDING.rsvpWhats}?text=${encodeURIComponent(text)}`;
}

// --- Tiny inline icons (stroke-based, color via currentColor) ---
const Icon = {
  Pin: (p) => (
    <svg viewBox="0 0 24 24" width={p.size || 18} height={p.size || 18} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 21s-7-7.5-7-12a7 7 0 1 1 14 0c0 4.5-7 12-7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  ),
  Clock: (p) => (
    <svg viewBox="0 0 24 24" width={p.size || 18} height={p.size || 18} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
  Calendar: (p) => (
    <svg viewBox="0 0 24 24" width={p.size || 18} height={p.size || 18} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 9h18M8 3v4M16 3v4" />
    </svg>
  ),
  Heart: (p) => (
    <svg viewBox="0 0 24 24" width={p.size || 18} height={p.size || 18} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 21s-7-4.5-9.5-9A5 5 0 0 1 12 6a5 5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z" />
    </svg>
  ),
  Gift: (p) => (
    <svg viewBox="0 0 24 24" width={p.size || 18} height={p.size || 18} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="3" y="8" width="18" height="13" rx="1.5" />
      <path d="M3 12h18M12 8v13M12 8s-3-4-5-2 1 4 5 2zM12 8s3-4 5-2-1 4-5 2z" />
    </svg>
  ),
  Whats: (p) => (
    <svg viewBox="0 0 24 24" width={p.size || 18} height={p.size || 18} fill="currentColor" {...p}>
      <path d="M12.04 2C6.58 2 2.13 6.44 2.13 11.9c0 2.1.65 4.05 1.76 5.66L2 22l4.6-1.21a9.9 9.9 0 0 0 5.44 1.61h0c5.46 0 9.91-4.44 9.91-9.9S17.5 2 12.04 2zm0 18.05h0a8.16 8.16 0 0 1-4.16-1.14l-.3-.18-2.73.72.73-2.66-.2-.31a8.13 8.13 0 0 1-1.25-4.35c0-4.5 3.67-8.16 8.17-8.16 2.18 0 4.23.85 5.77 2.4a8.1 8.1 0 0 1 2.4 5.77c0 4.5-3.67 8.16-8.16 8.16zm4.48-6.11c-.24-.12-1.45-.72-1.67-.8-.22-.08-.39-.12-.55.12s-.63.8-.77.96c-.14.17-.28.18-.53.06-.24-.12-1.04-.38-1.97-1.22-.73-.65-1.22-1.45-1.36-1.7-.14-.24-.02-.37.1-.49.11-.11.24-.28.37-.42.12-.14.16-.24.25-.4.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.41-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.22.24-.85.83-.85 2.03 0 1.2.87 2.36 1 2.52.12.16 1.72 2.62 4.16 3.67.58.25 1.03.4 1.39.51.58.18 1.11.16 1.53.1.47-.07 1.45-.59 1.65-1.16.21-.57.21-1.06.14-1.16-.06-.1-.22-.16-.46-.28z"/>
    </svg>
  ),
  Phone: (p) => (
    <svg viewBox="0 0 24 24" width={p.size || 18} height={p.size || 18} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2C10 21 3 14 3 6a2 2 0 0 1 2-2z"/>
    </svg>
  ),
  Music: (p) => (
    <svg viewBox="0 0 24 24" width={p.size || 18} height={p.size || 18} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </svg>
  ),
  MusicOff: (p) => (
    <svg viewBox="0 0 24 24" width={p.size || 18} height={p.size || 18} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
      <path d="M3 3l18 18" />
    </svg>
  ),
  Sparkle: (p) => (
    <svg viewBox="0 0 24 24" width={p.size || 14} height={p.size || 14} fill="currentColor" {...p}>
      <path d="M12 2l1.7 6.3L20 10l-6.3 1.7L12 18l-1.7-6.3L4 10l6.3-1.7z"/>
    </svg>
  ),
  Users: (p) => (
    <svg viewBox="0 0 24 24" width={p.size || 18} height={p.size || 18} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M15 20a5 5 0 0 1 7 0" />
    </svg>
  ),
  Check: (p) => (
    <svg viewBox="0 0 24 24" width={p.size || 18} height={p.size || 18} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 12.5l4.5 4.5L19 7"/>
    </svg>
  ),
};

// Generic Music toggle (floating, BYO position via wrapper)
function MusicToggle({ color = "#1f2d4a", bg = "#fff", border = "rgba(0,0,0,0.08)" }) {
  const [on, setOn] = React.useState(false);
  return (
    <button
      onClick={() => setOn(!on)}
      title={on ? "Pausar música" : "Reproducir música"}
      style={{
        width: 44, height: 44, borderRadius: "50%", border: `1px solid ${border}`,
        background: bg, color, display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: "0 6px 22px rgba(0,0,0,0.08)", cursor: "pointer", position: "relative",
      }}
    >
      {on ? <Icon.Music size={18} /> : <Icon.MusicOff size={18} />}
      {on && (
        <span style={{
          position: "absolute", inset: -2, borderRadius: "50%",
          boxShadow: `0 0 0 2px ${color}33`,
          animation: "ad-pulse 1.6s ease-out infinite",
        }} />
      )}
      <style>{`@keyframes ad-pulse { 0%{box-shadow:0 0 0 0 ${color}55;} 100%{box-shadow:0 0 0 12px ${color}00;} }`}</style>
    </button>
  );
}

// Reusable RSVP form: collects name, attendance, count, note → opens WhatsApp
function RsvpForm({ accent, accentText = "#fff", surface = "#fff", border = "rgba(0,0,0,0.08)", muted = "#777" }) {
  const [name, setName] = React.useState("");
  const [going, setGoing] = React.useState("yes");
  const [count, setCount] = React.useState(2);
  const [note, setNote] = React.useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    const url = buildRsvpUrl({
      guestName: name || "Invitado",
      attending: going === "yes",
      count,
      note,
    });
    window.open(url, "_blank", "noopener");
  };

  const inputStyle = {
    width: "100%", padding: "12px 14px", border: `1px solid ${border}`,
    borderRadius: 10, background: surface, font: "inherit", color: "inherit",
    fontSize: 14, outline: "none",
  };
  const labelStyle = { fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: muted, marginBottom: 6, display: "block", fontWeight: 600 };

  return (
    <form onSubmit={onSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div>
        <label style={labelStyle}>Tu nombre</label>
        <input style={inputStyle} value={name} onChange={(e) => setName(e.target.value)} placeholder="Familia García" required />
      </div>
      <div>
        <label style={labelStyle}>¿Nos acompañas?</label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
          {[
            { v: "yes", l: "Sí, ahí estaré" },
            { v: "no", l: "No podré ir" },
          ].map((o) => (
            <button
              key={o.v}
              type="button"
              onClick={() => setGoing(o.v)}
              style={{
                padding: "10px 12px",
                borderRadius: 10,
                border: `1px solid ${going === o.v ? accent : border}`,
                background: going === o.v ? accent : surface,
                color: going === o.v ? accentText : "inherit",
                fontSize: 13, fontWeight: 600, cursor: "pointer",
                transition: "all .2s",
                font: "inherit",
              }}
            >
              {o.l}
            </button>
          ))}
        </div>
      </div>
      {going === "yes" && (
        <div>
          <label style={labelStyle}>Personas confirmadas</label>
          <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: "space-between", padding: "8px 14px", border: `1px solid ${border}`, borderRadius: 10, background: surface }}>
            <button type="button" onClick={() => setCount(Math.max(1, count - 1))} style={{ width: 32, height: 32, borderRadius: "50%", border: `1px solid ${border}`, background: "transparent", fontSize: 18, cursor: "pointer", color: "inherit" }}>−</button>
            <span style={{ fontSize: 18, fontWeight: 600 }}>{count}</span>
            <button type="button" onClick={() => setCount(Math.min(10, count + 1))} style={{ width: 32, height: 32, borderRadius: "50%", border: `1px solid ${border}`, background: "transparent", fontSize: 18, cursor: "pointer", color: "inherit" }}>+</button>
          </div>
        </div>
      )}
      <div>
        <label style={labelStyle}>Nota (opcional)</label>
        <textarea style={{ ...inputStyle, minHeight: 60, resize: "vertical" }} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Restricciones alimentarias, dudas..." />
      </div>
      <button type="submit" style={{
        marginTop: 4, padding: "14px 18px", border: "none", borderRadius: 999,
        background: accent, color: accentText, fontSize: 14, fontWeight: 600,
        letterSpacing: "0.04em", cursor: "pointer", display: "flex", alignItems: "center",
        justifyContent: "center", gap: 8, font: "inherit",
      }}>
        <Icon.Whats size={16} /> Confirmar por WhatsApp
      </button>
    </form>
  );
}

// "Add to calendar" inline buttons
function AddToCalendar({ accent, accentText = "#fff", outline }) {
  const args = {
    title: "Boda · Alejandro & Diana",
    details: `Ceremonia ${WEDDING.ceremony.time} en ${WEDDING.ceremony.venue}. Recepción ${WEDDING.reception.time}.\n\n${WEDDING.hashtag}`,
    location: `${WEDDING.ceremony.venue} — ${WEDDING.ceremony.address}, ${WEDDING.ceremony.cityZip}`,
    start: WEDDING.date,
    durationMinutes: 600, // 4pm to 2am
  };
  const gcal = buildGCalUrl(args);
  return (
    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
      <a href={gcal} target="_blank" rel="noopener" style={pillBtn(accent, accentText)}>
        <Icon.Calendar size={14} /> Google Calendar
      </a>
      <a
        href="#"
        onClick={(e) => {
          e.preventDefault();
          const url = buildIcsUrl(args);
          const a = document.createElement("a");
          a.href = url;
          a.download = "boda-alejandro-diana.ics";
          a.click();
        }}
        style={pillBtn("transparent", accent, outline || accent)}
      >
        <Icon.Calendar size={14} /> Apple / .ics
      </a>
    </div>
  );
}

function pillBtn(bg, color, border) {
  return {
    display: "inline-flex", alignItems: "center", gap: 8,
    padding: "10px 16px", borderRadius: 999,
    background: bg, color, textDecoration: "none",
    fontSize: 12, fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase",
    border: border ? `1px solid ${border}` : "1px solid transparent",
    cursor: "pointer",
  };
}

// Embedded Google Map iframe wrapper (rounded, with overlay link)
function MapEmbed({ src, link, height = 180, radius = 14, accent }) {
  return (
    <div style={{ position: "relative", borderRadius: radius, overflow: "hidden", border: "1px solid rgba(0,0,0,0.06)" }}>
      <iframe
        src={src}
        width="100%"
        height={height}
        style={{ border: 0, display: "block", filter: "saturate(0.9)" }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Mapa"
      />
      <a href={link} target="_blank" rel="noopener"
         style={{
           position: "absolute", bottom: 10, right: 10,
           background: "rgba(255,255,255,0.95)",
           backdropFilter: "blur(6px)",
           color: accent, textDecoration: "none",
           padding: "6px 12px", borderRadius: 999,
           fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase",
           display: "inline-flex", alignItems: "center", gap: 6,
           boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
         }}>
        <Icon.Pin size={12} /> Cómo llegar
      </a>
    </div>
  );
}

Object.assign(window, {
  WEDDING,
  Icon,
  useCountdown,
  buildGCalUrl,
  buildIcsUrl,
  buildRsvpUrl,
  submitRsvpToSheet,
  MusicToggle,
  RsvpForm,
  AddToCalendar,
  MapEmbed,
  pillBtn,
});
