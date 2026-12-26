// Datos de la boda y utilidades compartidas entre el sobre y la invitación.
// Basado en diseno-v4/propuesta.jsx y diseno-v4/shared.jsx (opción 4).
import { useEffect, useState } from 'react';

// La misa es a las 5:00 PM (corrección del LEEME: la web anterior usaba 4:00 PM).
export const WEDDING_START = new Date('2027-04-24T17:00:00-06:00');

export const ITINERARY = [
  ['5:00 PM', 'Ceremonia religiosa', 'Parroquia Señor de la Misericordia'],
  ['6:00 PM', 'Sesión de fotos', 'Cocktail para los invitados'],
  ['6:30 PM', 'Recepción', 'Lienzo Charro de Aragón'],
  ['8:00 PM', 'Cena', 'Servida en sus mesas'],
  ['9:30 PM', 'Primer baile y brindis', ''],
  ['10:00 PM', '¡A bailar!', 'Pista abierta toda la noche'],
  ['2:00 AM', 'Tornaboda', 'Para los más fiesteros'],
];

export const PADRINOS = [
  ['Anillos', 'Griselda Torres'],
  ['Lazos', 'Guadalupe Méndez', 'Víctor Romero'],
  ['Arras', 'Ernesto Villafuerte', 'Evelia'],
  ['Biblia', 'Manuela Torres', 'Eustaquio Hernández'],
  ['Ramo', 'Diana Mejía'],
  ['Medallas', 'Patricia García', 'Victor Hurtado'],
];

export const VENUES = {
  misa: {
    time: '5:00 PM',
    name: 'Misa en la Parroquia Señor de la Misericordia',
    addr: ['Av. Insurgentes Nte, Lindavista', 'Gustavo A. Madero, 07300 CDMX'],
    query: 'Parroquia Señor de la Misericordia Lindavista CDMX',
  },
  recepcion: {
    time: '6:30 PM',
    name: 'Recepción en el Lienzo Charro de Aragón',
    addr: ['Av. 661 300, San Juan de Aragón', 'Gustavo A. Madero, 07920 CDMX'],
    query: 'Lienzo Charro de Aragón San Juan de Aragón CDMX',
  },
};

// Enlaces tel: corregidos: coinciden con los números que se muestran.
export const CONTACTS = [
  { name: 'Lupita', role: 'Mamá de Diana', phoneDisplay: '55 2190 6519', phoneHref: '+525521906519' },
  { name: 'Diana', role: 'Hermana de Alejandro', phoneDisplay: '322 275 7595', phoneHref: '+523222757595' },
];

export const GIFTS = [
  { store: 'Liverpool', code: 'Mesa 52011107', url: 'https://mesaderegalos.liverpool.com.mx/milistaderegalos/52011107' },
  { store: 'Amazon', code: 'Lista A&D 2027', url: 'https://www.amazon.com.mx/wedding/guest-view/1QRKG4E1JGTWV' },
];

const WEDDING_EVENT = {
  title: 'Boda de Diana y Alejandro',
  details: 'Misa 5:00 PM, Parroquia Señor de la Misericordia. Recepción 6:30 PM, Lienzo Charro de Aragón.',
  location: 'Parroquia Señor de la Misericordia, Lindavista, 07300 CDMX',
  start: WEDDING_START,
  durationMinutes: 540,
};

function fmtIcsDate(d) {
  return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

export function buildGCalUrl({ title, details, location, start, durationMinutes = 240 } = WEDDING_EVENT) {
  const end = new Date(start.getTime() + durationMinutes * 60000);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    details: details || '',
    location: location || '',
    dates: `${fmtIcsDate(start)}/${fmtIcsDate(end)}`,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

export function buildIcsUrl({ title, details, location, start, durationMinutes = 240 } = WEDDING_EVENT) {
  const end = new Date(start.getTime() + durationMinutes * 60000);
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//A&D Wedding//ES',
    'BEGIN:VEVENT',
    `UID:ad-wedding-${start.getTime()}@example`,
    `DTSTAMP:${fmtIcsDate(new Date())}`,
    `DTSTART:${fmtIcsDate(start)}`,
    `DTEND:${fmtIcsDate(end)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${(details || '').replace(/\n/g, '\\n')}`,
    `LOCATION:${location || ''}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar' });
  return URL.createObjectURL(blob);
}

export function getWeddingEvent() {
  return WEDDING_EVENT;
}

// --- Cuenta regresiva en vivo ---
export function useCountdown(target = WEDDING_START) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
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

// --- "Reducir movimiento" ---
export function prefersReducedMotion() {
  return typeof window !== 'undefined'
    && window.matchMedia
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
