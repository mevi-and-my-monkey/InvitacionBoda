// Dibujo de ramas usado como patrón de fondo (sobre e invitación).
// Tomado de diseno-v4/sobres.jsx (RAMA). Se usa así: <defs><pattern id="x"
// width="104" height="104" patternUnits="userSpaceOnUse">{RAMA}</pattern></defs>
export const RAMA = (
  <g fill="none" stroke="#3558a8" strokeWidth="1.3" strokeLinecap="round">
    <path d="M30 88C34 62 28 40 40 8" />
    <path d="M33 70q-18-2-22-16q17 0 22 16ZM32 52q16-4 20-18q-17 3-20 18ZM33 38q-15-4-17-17q14 2 17 17ZM37 20q12-3 15-14q-12 1-15 14Z" />
    <circle cx="72" cy="62" r="4" /><path d="M72 58q-7-12 0-18q7 6 0 18ZM76 62q12-7 18 0q-6 7-18 0ZM72 66q7 12 0 18q-7-6 0-18ZM68 62q-12 7-18 0q6-7 18 0Z" />
  </g>
);
