// Dibujos SVG (iglesia, sombrero/kiosco, vestido de novia). No son archivos
// de imagen: están hechos con <svg> directamente, tal como en diseno-v4.
export function DibujoIglesia() {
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

export function DibujoKiosco() {
  const arbol = (x, y, k, c) => (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${k})`}>
      <path d="M0 40V8" /><path d="M0-34c14-4 24 8 20 18 10 6 6 24-8 24H-12c-14 0-18-18-8-24-4-10 6-22 20-18Z" fill={c} />
    </g>
  );
  return (
    <svg viewBox="0 0 260 190" aria-hidden="true" stroke="#00123f" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" fill="none">
      <path d="M0 168Q60 146 130 150T260 166V190H0Z" fill="#9ab963" stroke="none" />
      {arbol(26, 124, 1.15, '#6f8f4c')}{arbol(236, 126, 1.05, '#6f8f4c')}{arbol(54, 136, .7, '#86a65a')}{arbol(208, 137, .68, '#86a65a')}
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
        <g key={x}><circle cx={x} cy={y} r="5" fill={i % 2 ? '#f7c6cf' : '#fff'} strokeWidth="1.5" /><circle cx={x} cy={y} r="1.6" fill="#d9791a" stroke="none" /></g>
      ))}
    </svg>
  );
}

export function VestidoNovia() {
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
