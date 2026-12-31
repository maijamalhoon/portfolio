import { Block, Coin, Drawing, ink, On, Part, Shape, Slab, type Shades } from './iso'

const gold = { top: '#ffe98f', side: '#d19f00', mark: '#d19f00' }
const blue: Shades = ['#6f7df5', '#2438e0', '#1a29ab']

/** What others owe me is the tall pile, what I owe is the short one. */
export function HisaabArt() {
  return (
    <Drawing name="hisaab">
      <g transform="translate(500 374) scale(0.92)">
        <Shape
          bare
          fill="#e33c12"
          points={[
            [-120, -250, -30],
            [235, -250, -30],
            [235, 330, -30],
            [-120, 330, -30],
          ]}
        />
        <Part step={0}>
          <Slab at={[-180, -300, -30]} size={[360, 600, 30]} r={48} top="#2f2f2d" side="#121212" />
          <Slab at={[-164, -284, 0]} size={[328, 568, 0]} r={36} top="#fbfaf5" side="#fbfaf5" />
          <On side="top" at={[-164, -284, 0]}>
            <rect x="124" y="12" width="80" height="16" rx="8" fill={ink} />
            <g stroke={ink} strokeWidth="3">
              <rect x="20" y="46" width="138" height="246" rx="20" fill="#b9dcc9" />
              <rect x="170" y="46" width="138" height="246" rx="20" fill="#ffc4d6" />
            </g>
            <text className="art-big" x="89" y="246" fontSize="26" textAnchor="middle">
              Owed
            </text>
            <text className="art-big" x="89" y="274" fontSize="26" textAnchor="middle">
              to me
            </text>
            <text className="art-big" x="239" y="274" fontSize="26" textAnchor="middle">
              I owe
            </text>
            {[
              ['Bilal', '+ 12,000', '#cfd8ff'],
              ['Hina', '+ 6,500', '#ffd633'],
              ['Usman', '− 2,000', '#ff8a68'],
            ].map(([name, amount, tone], i) => (
              <g key={name} transform={`translate(20 ${318 + i * 66})`}>
                <circle cx="22" cy="22" r="21" fill={tone} stroke={ink} strokeWidth="3" />
                <circle cx="22" cy="17" r="6.5" fill={ink} />
                <path d="M10 34a12 10 0 0 1 24 0Z" fill={ink} />
                <text x="56" y="31" fontSize="26">
                  {name}
                </text>
                <text className="art-big" x="288" y="31" fontSize="25" textAnchor="end">
                  {amount}
                </text>
                {i < 2 && <path d="M56 55H288" stroke="#dcdcd6" strokeWidth="3" />}
              </g>
            ))}
            <rect x="104" y="546" width="120" height="8" rx="4" fill={ink} />
          </On>
        </Part>
        {/* A lock, because the records stay on the phone */}
        <Part step={3}>
          <Block at={[-380, -126, -30]} size={[132, 60, 100]} shades={blue} />
          <On side="left" at={[-380, -96, 150]}>
            <path d="M32 80V42a34 34 0 0 1 68 0V80" fill="none" stroke={ink} strokeWidth="26" />
            <path d="M32 80V42a34 34 0 0 1 68 0V80" fill="none" stroke="#ecece8" strokeWidth="20" />
          </On>
          <On side="left" at={[-380, -66, 70]}>
            <circle cx="66" cy="42" r="15" fill={ink} />
            <path d="M66 42V74" stroke={ink} strokeWidth="13" strokeLinecap="round" />
          </On>
        </Part>
        <Part step={1}>
          {Array.from({ length: 9 }, (_, i) => (
            <Coin key={i} at={[-75, -152, i * 17]} r={48} h={17} {...gold} />
          ))}
          <g className="drop">
            <Coin at={[-75, -152, 153]} r={48} h={17} {...gold} />
          </g>
        </Part>
        <Part step={2}>
          {[0, 1, 2].map((i) => (
            <Coin key={i} at={[75, -152, i * 17]} r={48} h={17} {...gold} />
          ))}
        </Part>
        {/* The next date to remember */}
        <Part step={4}>
          <Block at={[250, 20, -30]} size={[156, 44, 150]} shades={['#fff', '#fff', '#cfcfc9']} />
          <On side="left" at={[250, 64, 120]}>
            <path d="M0 0H156V46H0Z" fill="#2438e0" stroke={ink} strokeWidth="3" />
            <text
              className="art-big"
              x="78"
              y="33"
              fontSize="27"
              textAnchor="middle"
              style={{ fill: '#fff' }}
            >
              Due
            </text>
            <text className="art-big" x="78" y="126" fontSize="78" textAnchor="middle">
              15
            </text>
          </On>
          <On side="top" at={[250, 20, 120]}>
            {[34, 78, 122].map((x) => (
              <circle key={x} cx={x} cy="22" r="7" fill={ink} />
            ))}
          </On>
        </Part>
      </g>
    </Drawing>
  )
}
