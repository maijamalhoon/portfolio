import { Block, Drawing, ink, On, Part, Shape, Slab, type Shades } from './iso'

const paper: Shades = ['#fff', '#e4e4df', '#cfcfc9']
const shell: Shades = ['#f7f7f3', '#e4e4df', '#c4c4bd']
const dark: Shades = ['#55555a', '#38383c', '#232326']

const booklets: [string, Shades][] = [
  ['#2438e0', ['#6f7df5', '#2438e0', '#1a29ab']],
  ['#ffd633', ['#ffe98f', '#ffd633', '#d19f00']],
  ['#ff4b1f', ['#ff7a55', '#ff4b1f', '#c93512']],
]

function Face({ x, y, tone }: { x: number; y: number; tone: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0H36V44H0Z" fill={tone} stroke={ink} strokeWidth="2.5" />
      <circle cx="18" cy="17" r="8.5" fill={ink} />
      <path d="M4 43a14 14 0 0 1 28 0Z" fill={ink} />
    </g>
  )
}

/** A photocopier at work, with what leaves the shop round it. */
export function YaqoobArt() {
  return (
    <Drawing name="yaqoob-enterprises">
      <g transform="translate(500 398) scale(0.9)">
        {/* The cutting mat */}
        <Part step={0}>
          <Block
            at={[-320, -235, -14]}
            size={[640, 480, 14]}
            shades={['#2f5a4d', '#1f3f36', '#152c26']}
          />
          <On side="top" at={[-320, -235, 0]}>
            <path
              d={
                Array.from({ length: 15 }, (_, i) => `M${40 + i * 40} 20V460`).join('') +
                Array.from({ length: 11 }, (_, i) => `M20 ${40 + i * 40}H620`).join('')
              }
              stroke="#4c7a6b"
              strokeWidth="2.5"
            />
            <rect
              x="20"
              y="20"
              width="600"
              height="440"
              fill="none"
              stroke="#b9dcc9"
              strokeWidth="3"
            />
          </On>
        </Part>
        {/* Reams of paper */}
        <Part step={2}>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <Block
                at={[-296 + (i % 2) * 8, -200, i * 40]}
                size={[122, 92, 40]}
                shades={['#6f7df5', '#2438e0', '#1a29ab']}
              />
              <On side="left" at={[-296 + (i % 2) * 8, -108, i * 40 + 40]}>
                <rect x="22" y="9" width="78" height="22" rx="4" fill="#fff" />
              </On>
            </g>
          ))}
          <On side="top" at={[-296, -200, 120]}>
            <rect x="22" y="22" width="78" height="48" rx="5" fill="#fff" />
            <text className="art-big" x="61" y="56" fontSize="30" textAnchor="middle">
              A4
            </text>
          </On>
        </Part>
        <Part step={1}>
          <Block at={[-130, -215, 0]} size={[270, 210, 170]} shades={shell} />
          <On side="left" at={[-130, -5, 170]}>
            {/* Paper trays */}
            {[86, 126].map((y) => (
              <g key={y} stroke={ink} strokeWidth="3">
                <rect x="16" y={y} width="238" height="34" rx="4" fill="#f7f7f3" />
                <rect x="100" y={y + 11} width="70" height="11" rx="5.5" fill="#38383c" />
              </g>
            ))}
            {/* Where the copies come out */}
            <rect x="26" y="20" width="218" height="48" fill={ink} />
          </On>
          <On side="right" at={[140, -5, 170]}>
            {Array.from({ length: 5 }, (_, i) => (
              <path
                key={i}
                d={`M130 ${40 + i * 16}H184`}
                stroke="#8f8f88"
                strokeWidth="6"
                strokeLinecap="round"
              />
            ))}
          </On>
          <Block at={[-138, -223, 170]} size={[286, 226, 26]} shades={dark} />
          {/* Lid with the feeder and a page waiting */}
          <Block at={[-126, -211, 196]} size={[200, 200, 24]} shades={shell} />
          <Block at={[-126, -211, 220]} size={[72, 200, 34]} shades={dark} />
          <Shape
            points={[
              [-54, -190, 246],
              [60, -190, 268],
              [60, -40, 268],
              [-54, -40, 246],
            ]}
            fill="#fff"
          />
          {/* Buttons and the start key */}
          <On side="top" at={[74, -211, 196]}>
            <rect
              x="16"
              y="24"
              width="46"
              height="84"
              rx="5"
              fill="#cfd8ff"
              stroke={ink}
              strokeWidth="3"
            />
            <circle cx="39" cy="136" r="13" fill="#b9dcc9" stroke={ink} strokeWidth="3" />
            <circle cx="39" cy="174" r="13" fill="#ff4b1f" stroke={ink} strokeWidth="3" />
          </On>
        </Part>
        {/* Fresh copies */}
        <Part step={3} className="copies">
          <Block at={[-104, -5, 100]} size={[216, 92, 8]} shades={dark} />
          {[0, 1, 2].map((i) => (
            <Block
              key={i}
              at={[-92 + (i % 2) * 6, -5, 108 + i * 5]}
              size={[188, 78, 5]}
              shades={paper}
            />
          ))}
          <On side="top" at={[-92, -5, 123]}>
            <text className="art-big" x="16" y="34" fontSize="28">
              Notes
            </text>
            <path d="M118 26H172M16 52H172M16 66H140" stroke="#b9b9b3" strokeWidth="7" />
          </On>
        </Part>
        {/* Bound booklets */}
        <Part step={4}>
          {booklets.map(([tone, shades], i) => (
            <Block
              key={tone}
              at={[-290 + i * 6, 40 - i * 4, i * 20]}
              size={[130, 172, 20]}
              shades={shades}
            />
          ))}
          <On side="top" at={[-278, 32, 60]}>
            <rect x="34" y="26" width="80" height="52" fill="#fff" stroke={ink} strokeWidth="3" />
            <path d="M46 44H102M46 60H84" stroke={ink} strokeWidth="6" />
            {Array.from({ length: 10 }, (_, i) => (
              <rect
                key={i}
                x="4"
                y={9 + i * 16}
                width="17"
                height="9"
                rx="4.5"
                fill="#fff"
                stroke={ink}
                strokeWidth="2.5"
              />
            ))}
          </On>
        </Part>
        {/* A sheet of ID photos */}
        <Part step={5}>
          <Block at={[-104, 128, 0]} size={[186, 108, 4]} shades={paper} />
          <On side="top" at={[-104, 128, 4]}>
            {Array.from({ length: 8 }, (_, i) => (
              <Face key={i} x={12 + (i % 4) * 42} y={7 + Math.floor(i / 4) * 49} tone="#cfd8ff" />
            ))}
          </On>
        </Part>
        {/* The order came in as a message */}
        <Part step={6}>
          <Slab at={[176, -30, 0]} size={[128, 252, 16]} r={22} top="#2f2f2d" side="#121212" />
          <Slab at={[184, -22, 16]} size={[112, 236, 0]} r={16} top="#f0ede4" side="#f0ede4" />
          <On side="top" at={[184, -22, 16]}>
            <rect
              x="10"
              y="24"
              width="74"
              height="64"
              rx="11"
              fill="#fff"
              stroke={ink}
              strokeWidth="3"
            />
            <path d="M24 36H50L62 48V78H24Z" fill="#ff8a68" stroke={ink} strokeWidth="2.5" />
            <rect
              x="10"
              y="100"
              width="88"
              height="42"
              rx="11"
              fill="#fff"
              stroke={ink}
              strokeWidth="3"
            />
            <text x="54" y="127" fontSize="18" textAnchor="middle">
              2 copies
            </text>
            <rect
              x="36"
              y="156"
              width="66"
              height="42"
              rx="11"
              fill="#b9dcc9"
              stroke={ink}
              strokeWidth="3"
            />
            <text x="69" y="183" fontSize="18" textAnchor="middle">
              Ready
            </text>
          </On>
        </Part>
      </g>
    </Drawing>
  )
}
