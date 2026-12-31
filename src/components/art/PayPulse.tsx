import { Block, Coin, Drawing, ink, On, Part, Shape, type Shades } from './iso'

const paper: Shades = ['#fff', '#e4e4df', '#cfcfc9']
const green: Shades = ['#2f5a4d', '#1f3f36', '#152c26']
const steel: Shades = ['#ecece8', '#c9c9c3', '#adada7']

const gold = { top: '#ffe98f', side: '#d19f00', mark: '#d19f00' }

const days: { day: number; shades: Shades; word?: string }[] = [
  { day: 1, shades: ['#b9dcc9', '#8dbfa6', '#6fa58b'] },
  { day: 2, shades: ['#ffc4d6', '#e99cb5', '#cf7f9a'], word: 'Leave' },
  { day: 3, shades: ['#b9dcc9', '#8dbfa6', '#6fa58b'] },
  { day: 4, shades: ['#ff7a55', '#e2532c', '#bf3f1d'], word: 'Late' },
]

/** Days go in on the belt, the machine works, salary slips come out. */
export function PayPulseArt() {
  return (
    <Drawing name="paypulse">
      <g transform="translate(528 350) scale(0.92)">
        {/* The floor shadow */}
        <Shape
          bare
          fill="#edbd12"
          points={[
            [-440, 60, -84],
            [470, 60, -84],
            [470, 270, -84],
            [-440, 270, -84],
          ]}
        />
        {/* The belt */}
        <Part step={0}>
          {[-400, 330].map((x) => (
            <Block key={x} at={[x, 20, -84]} size={[44, 44, 60]} shades={steel} />
          ))}
          {[-400, 330].map((x) => (
            <Block key={x} at={[x, 150, -84]} size={[44, 44, 60]} shades={steel} />
          ))}
          <Block
            at={[-450, 10, -30]}
            size={[900, 190, 30]}
            shades={['#3a3a38', '#1c1c1b', '#121212']}
          />
          <On side="left" at={[-450, 200, 0]}>
            {Array.from({ length: 23 }, (_, i) => (
              <circle key={i} cx={20 + i * 39} cy={15} r={8} fill="#ffd633" />
            ))}
          </On>
          <On side="top" at={[-450, 10, 0]}>
            {Array.from({ length: 22 }, (_, i) => (
              <path key={i} d={`M${20 + i * 40} 8V182`} stroke="#5b5b57" strokeWidth="3" />
            ))}
          </On>
        </Part>
        {/* The days */}
        <Part step={2} className="feed">
          {days.map(({ day, shades, word }, i) => (
            <g key={day}>
              <Block at={[-440 + i * 100, 48, 0]} size={[82, 112, 26]} shades={shades} />
              <On side="top" at={[-440 + i * 100, 48, 26]}>
                <text
                  className="art-big"
                  x="41"
                  y={word ? 58 : 76}
                  fontSize={word ? 46 : 60}
                  textAnchor="middle"
                >
                  {day}
                </text>
                {word && (
                  <text x="41" y="90" fontSize="25" textAnchor="middle">
                    {word}
                  </text>
                )}
              </On>
            </g>
          ))}
        </Part>
        {/* The slips that are done */}
        <Part step={3} className="slips">
          <Block at={[204, 26, 0]} size={[176, 158, 8]} shades={paper} />
          <Block at={[216, 20, 8]} size={[176, 158, 8]} shades={paper} />
          <Block at={[208, 28, 16]} size={[176, 158, 8]} shades={paper} />
          <On side="top" at={[208, 28, 24]}>
            <Slip />
          </On>
        </Part>
        {/* The machine */}
        <Part step={1}>
          <Block at={[-66, -20, 0]} size={[220, 250, 236]} shades={green} />
          <On side="right" at={[154, 230, 236]}>
            {/* Where the slips come out */}
            <path
              d="M26 236V132a14 14 0 0 1 14-14H212a14 14 0 0 1 14 14V236Z"
              fill="#0b1613"
              stroke={ink}
              strokeWidth="3"
            />
            {Array.from({ length: 6 }, (_, i) => (
              <path
                key={i}
                d={`M${41 + i * 34} 122V${176 + (i % 2) * 9}`}
                stroke="#8dbfa6"
                strokeWidth="24"
              />
            ))}
            <rect
              x="26"
              y="26"
              width="200"
              height="66"
              rx="10"
              fill="#ffd633"
              stroke={ink}
              strokeWidth="3"
            />
            <text className="art-big" x="126" y="72" fontSize="40" textAnchor="middle">
              Payday
            </text>
          </On>
          <On side="left" at={[-66, 230, 236]}>
            {/* The dial: one mark for each day of the month */}
            <circle cx="110" cy="108" r="88" fill="#fff" stroke={ink} strokeWidth="3" />
            {Array.from({ length: 30 }, (_, i) => (
              <path
                key={i}
                d="M0-77V-59"
                transform={`translate(110 108) rotate(${i * 12})`}
                stroke={i === 6 || i === 19 ? '#ff4b1f' : i === 11 ? '#f29ab6' : '#2f5a4d'}
                strokeWidth="8"
                strokeLinecap="round"
              />
            ))}
            <text className="art-big" x="110" y="124" fontSize="46" textAnchor="middle">
              30
            </text>
            <g fill={ink}>
              <circle cx="34" cy="214" r="7" fill="#ff4b1f" />
              <circle cx="60" cy="214" r="7" fill="#ffd633" />
              <circle cx="86" cy="214" r="7" fill="#b9dcc9" />
            </g>
          </On>
          <Block at={[-30, 20, 236]} size={[76, 76, 34]} shades={steel} />
          <Coin at={[8, 58, 270]} r={24} h={24} top="#ff4b1f" side="#c93512" />
        </Part>
        {/* What it is all for */}
        <Part step={4}>
          {[0, 1, 2, 3, 4].map((i) => (
            <Coin key={i} at={[52, 330, -84 + i * 15]} r={34} h={15} {...gold} />
          ))}
          {[0, 1].map((i) => (
            <Coin key={i} at={[132, 336, -84 + i * 15]} r={34} h={15} {...gold} />
          ))}
        </Part>
      </g>
    </Drawing>
  )
}

function Slip() {
  return (
    <>
      <circle cx="32" cy="34" r="17" fill="#ffc4d6" stroke={ink} strokeWidth="2.5" />
      <text x="56" y="41" fontSize="21">
        Salary slip
      </text>
      <path d="M16 70H78M126 70H160M16 90H64M134 90H160" stroke="#b9b9b3" strokeWidth="8" />
      <rect x="12" y="106" width="152" height="42" rx="7" fill="#2f5a4d" />
      <text
        className="art-big"
        x="88"
        y="138"
        fontSize="31"
        textAnchor="middle"
        style={{ fill: '#fff' }}
      >
        98,100
      </text>
    </>
  )
}
