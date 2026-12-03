// Hand-built SVG ornaments (no image files): blossoms, a floral sprig, a small crown, a cross and wave dividers.

const IVORY = '#FBF7EE'
const GOLD = '#C7A46A'
const GOLD_D = '#A9874F'
const POWDER = '#C7D7E7'

export function Blossom({ x, y, r, rot = 0, tint = IVORY }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse key={i} cx="0" cy={-r * 0.56} rx={r * 0.4} ry={r * 0.62} transform={`rotate(${i * 72})`} fill={tint} stroke={GOLD} strokeWidth="0.7" opacity="0.98" />
      ))}
      <circle r={r * 0.2} fill={GOLD} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx={Math.cos((i * Math.PI) / 3) * r * 0.32} cy={Math.sin((i * Math.PI) / 3) * r * 0.32} r={r * 0.04} fill={GOLD_D} />
      ))}
    </g>
  )
}

function Leaf({ x, y, s = 1, rot = 0, fill = GOLD }) {
  return (
    <path d="M0 0 C 10 -8 26 -8 34 0 C 26 8 10 8 0 0 Z" transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} fill={fill} opacity="0.92" />
  )
}

export function Sprig({ className = '' }) {
  return (
    <svg className={`sprig ${className}`} viewBox="0 0 180 180" aria-hidden="true" focusable="false">
      <path d="M4 6 C 60 20 96 62 112 118" fill="none" stroke={GOLD_D} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M4 40 C 40 52 66 80 76 120" fill="none" stroke={GOLD} strokeWidth="1.2" strokeLinecap="round" />
      <Leaf x={34} y={20} s={0.9} rot={20} />
      <Leaf x={56} y={34} s={0.8} rot={55} fill={GOLD_D} />
      <Leaf x={76} y={58} s={0.8} rot={70} />
      <Leaf x={92} y={86} s={0.7} rot={92} fill={GOLD_D} />
      <Leaf x={20} y={50} s={0.7} rot={40} fill={GOLD_D} />
      <Leaf x={44} y={70} s={0.7} rot={72} />
      <Blossom x={118} y={122} r={20} rot={10} />
      <Blossom x={78} y={128} r={15} rot={30} tint={POWDER} />
      <Blossom x={46} y={42} r={14} rot={-12} />
      <Blossom x={20} y={22} r={11} rot={20} tint={POWDER} />
      <circle cx="96" cy="100" r="3" fill={GOLD} />
      <circle cx="62" cy="90" r="2.4" fill={GOLD} />
    </svg>
  )
}

export function Crown({ size = 54 }) {
  return (
    <svg className="crown" width={size} height={size * 0.72} viewBox="0 0 80 58" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="crownG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E6CE9B" />
          <stop offset="1" stopColor="#A9874F" />
        </linearGradient>
      </defs>
      <path d="M8 46 L4 14 L22 28 L40 6 L58 28 L76 14 L72 46 Z" fill="url(#crownG)" stroke="#8d6f3c" strokeWidth="1" strokeLinejoin="round" />
      <rect x="8" y="46" width="64" height="8" rx="2" fill="url(#crownG)" stroke="#8d6f3c" strokeWidth="1" />
      {[[4, 14], [40, 6], [76, 14]].map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="4" fill="#FBF7EE" stroke="#A9874F" strokeWidth="1" />)}
      {[22, 40, 58].map((cx) => <circle key={cx} cx={cx} cy="50" r="2" fill="#17263C" opacity="0.7" />)}
    </svg>
  )
}

// An ornate cross pattee: flared arms, a gold/navy gradient body, an inlaid centre line and a pearl at the heart.
function arm(len) {
  return `M-3.6 0 L-3.6 ${-(len - 17)} Q-4 ${-(len - 8)} -9 ${-len} L9 ${-len} Q4 ${-(len - 8)} 3.6 ${-(len - 17)} L3.6 0 Z`
}
export function Cross({ size = 40, color = GOLD }) {
  const onGold = color !== GOLD // navy cross sits on a gold seal; gold cross sits on ivory
  const id = onGold ? 'xn' : 'xg'
  const stroke = onGold ? '#E9D3A0' : '#7a5d2c'
  const inlay = onGold ? '#E9D3A0' : '#17263C'
  const arms = [[0, 27], [90, 25], [-90, 25], [180, 46]]
  return (
    <svg width={size} height={size * 1.33} viewBox="0 0 60 80" aria-hidden="true" focusable="false" className="xcross">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          {onGold
            ? (<><stop offset="0" stopColor="#2f4a73" /><stop offset="1" stopColor="#0f1d33" /></>)
            : (<><stop offset="0" stopColor="#F0DDB0" /><stop offset=".5" stopColor="#C7A46A" /><stop offset="1" stopColor="#8d6f3c" /></>)}
        </linearGradient>
      </defs>
      <g transform="translate(30 30)">
        {arms.map(([r, len]) => (
          <g key={r} transform={`rotate(${r})`}>
            <path d={arm(len)} fill={`url(#${id})`} stroke={stroke} strokeWidth="1" strokeLinejoin="round" />
            <path d={`M0 ${-6} L0 ${-(len - 8)}`} stroke={inlay} strokeWidth="1" opacity=".75" strokeLinecap="round" />
            <circle cx="0" cy={-(len - 4)} r="1.6" fill={inlay} opacity=".9" />
          </g>
        ))}
        <circle r="7.5" fill={`url(#${id})`} stroke={stroke} strokeWidth="1" />
        <circle r="4.2" fill={onGold ? '#F3E3BC' : '#FBF7EE'} stroke={stroke} strokeWidth=".8" />
        <circle r="1.6" fill={onGold ? '#a9874f' : '#C7A46A'} />
      </g>
    </svg>
  )
}

// A soft wave edge between two sections. `from` is the section above, `to` the one below.
export function Wave({ from = 'transparent', to = '#17263C', flip = false }) {
  return (
    <div className={`wave ${flip ? 'wave--flip' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
        <rect width="1440" height="90" fill={from} />
        <path d="M0 40 C 220 90 420 0 720 36 C 1020 72 1220 8 1440 44 L1440 90 L0 90 Z" fill={to} />
        <path d="M0 40 C 220 90 420 0 720 36 C 1020 72 1220 8 1440 44" fill="none" stroke="#C7A46A" strokeWidth="2" opacity="0.8" />
      </svg>
    </div>
  )
}

export function Divider() {
  return (
    <div className="divider" aria-hidden="true">
      <span /><i /><span />
    </div>
  )
}

// Ivory drapes tied back with a pearl string and a gold tassel (frames the top corners of the invitation card).
export function Drapes() {
  const folds = [
    'M14 0 C 16 50 30 100 36 150', 'M34 0 C 36 52 46 104 50 152', 'M54 0 C 56 54 60 106 62 154', 'M74 0 C 74 56 72 108 70 156'
  ]
  return (
    <>
      {['left', 'right'].map((side) => (
        <svg key={side} className={`drape drape--${side}`} viewBox="0 0 100 250" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={`dg-${side}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#E7D6B8" /><stop offset=".35" stopColor="#FBF4E4" /><stop offset=".7" stopColor="#EADBBF" /><stop offset="1" stopColor="#FAF2E0" />
            </linearGradient>
          </defs>
          <path d="M0 0 H86 C 84 50 66 108 62 152 C 60 190 70 220 84 250 L0 250 Z" fill={`url(#dg-${side})`} stroke="#C7A46A" strokeWidth="0.8" />
          {folds.map((d, i) => <path key={i} d={d} fill="none" stroke="#B89B62" strokeWidth="0.8" opacity="0.5" />)}
          <path d="M6 150 C 26 160 48 162 66 150" fill="none" stroke="#C7A46A" strokeWidth="2" />
          {[10, 20, 30, 40, 50, 60].map((x, i) => <circle key={x} cx={x} cy={152 + Math.sin((i / 5) * Math.PI) * 6} r="2.6" fill="#FFFFFF" stroke="#C7A46A" strokeWidth="0.6" />)}
          <path d="M64 154 L58 184 L70 184 Z" fill="#C7A46A" />
          <circle cx="64" cy="152" r="3.4" fill="#A9874F" />
        </svg>
      ))}
    </>
  )
}
