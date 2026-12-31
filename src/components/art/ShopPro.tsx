import { Block, Coin, Drawing, ink, On, Part, Shape, type Shades } from './iso'

const paper: Shades = ['#fff', '#e4e4df', '#cfcfc9']
const blue: Shades = ['#4a5bf0', '#2438e0', '#1a29ab']
const wall: Shades = ['#fff1c9', '#ffe39a', '#f2c95c']
const card: Shades = ['#e8b27a', '#d09455', '#b0763a']
const gold = { top: '#ffe98f', side: '#d19f00', mark: '#d19f00' }

/** Both sides of the book come to the same total, as they should. */
const debit: [number, string][] = [
  [92, '3,200'],
  [70, '1,450'],
  [106, '750'],
]
const credit: [number, string][] = [
  [84, '4,000'],
  [110, '1,400'],
]
const total = '5,400'

function Page({ name, rows }: { name: string; rows: [number, string][] }) {
  return (
    <>
      <text className="art-big" x="24" y="282" fontSize="34">
        {name}
      </text>
      <path d="M22 297H290" stroke={ink} strokeWidth="4" />
      {rows.map(([length, amount], i) => (
        <g key={amount}>
          <path d={`M24 ${323 + i * 32}h${length}`} stroke="#b9b9b3" strokeWidth="10" />
          <text x="288" y={332 + i * 32} fontSize="26" textAnchor="end">
            {amount}
          </text>
        </g>
      ))}
      <rect x="16" y="416" width="280" height="46" rx="6" fill="#ffd633" />
      <text className="art-big" x="286" y="450" fontSize="33" textAnchor="end">
        {total}
      </text>
    </>
  )
}

/** A corner shop that stands on its own account book. */
export function ShopProArt() {
  return (
    <Drawing name="shop-pro">
      <g transform="translate(500 388) scale(0.88)">
        <Shape
          bare
          fill="#f2a9bf"
          points={[
            [-330, -190, -34],
            [390, -190, -34],
            [390, 310, -34],
            [-330, 310, -34],
          ]}
        />
        <Part step={0}>
          <Block at={[-330, -250, -34]} size={[660, 500, 12]} shades={blue} />
          <Block at={[-316, -238, -22]} size={[312, 476, 22]} shades={paper} />
          <Block at={[4, -238, -22]} size={[312, 476, 22]} shades={paper} />
          {/* The shadow of the shop */}
          <Shape
            bare
            fill="#dcdcd6"
            points={[
              [-150, -40, 0],
              [196, -40, 0],
              [196, 8, 0],
              [-150, 8, 0],
            ]}
          />
          <On side="top" at={[-316, -238, 0]}>
            <Page name="Debit" rows={debit} />
          </On>
          <On side="top" at={[4, -238, 0]}>
            <Page name="Credit" rows={credit} />
          </On>
        </Part>
        {/* Stock */}
        <Part step={2}>
          <Block at={[-300, -214, 0]} size={[104, 88, 74]} shades={card} />
          <Block at={[-286, -204, 74]} size={[70, 62, 50]} shades={card} />
          <Shape
            points={[
              [-258, -142, 124],
              [-242, -142, 124],
              [-242, -142, 104],
              [-258, -142, 104],
            ]}
            fill="#fff1c9"
          />
          <Shape
            points={[
              [-258, -126, 74],
              [-238, -126, 74],
              [-238, -126, 50],
              [-258, -126, 50],
            ]}
            fill="#fff1c9"
          />
        </Part>
        <Part step={1}>
          <Block at={[-150, -215, 0]} size={[300, 175, 206]} shades={wall} />
          {/* A roof with a rim, a water tank and the sign */}
          <Shape
            points={[
              [-138, -203, 206],
              [138, -203, 206],
              [138, -52, 206],
              [-138, -52, 206],
            ]}
            fill="#f2c95c"
          />
          <Coin at={[84, -150, 206]} r={34} h={52} top="#4a5bf0" side="#2438e0" mark="#1a29ab" />
          <Block
            at={[-122, -58, 206]}
            size={[186, 16, 58]}
            shades={['#ff8a68', '#ff4b1f', '#c93512']}
          />
          <On side="left" at={[-122, -42, 264]}>
            <text
              className="art-big"
              x="93"
              y="43"
              fontSize="42"
              textAnchor="middle"
              style={{ fill: '#fff' }}
            >
              Shop
            </text>
          </On>
          <On side="left" at={[-150, -40, 206]}>
            {/* Door */}
            <rect
              x="26"
              y="88"
              width="70"
              height="118"
              fill="#2438e0"
              stroke={ink}
              strokeWidth="3"
            />
            <rect
              x="38"
              y="100"
              width="46"
              height="46"
              fill="#cfd8ff"
              stroke={ink}
              strokeWidth="3"
            />
            <circle cx="84" cy="162" r="5" fill="#ffd633" stroke={ink} strokeWidth="2.5" />
            {/* Window with goods */}
            <g transform="translate(0 32)">
              <rect
                x="120"
                y="66"
                width="156"
                height="78"
                fill="#fff"
                stroke={ink}
                strokeWidth="3"
              />
              <path d="M120 122H276" stroke={ink} strokeWidth="3" />
              <g stroke={ink} strokeWidth="2.5">
                <rect x="130" y="88" width="20" height="34" fill="#ff4b1f" />
                <rect x="154" y="96" width="20" height="26" fill="#b9dcc9" />
                <circle cx="190" cy="111" r="11" fill="#ffd633" />
                <circle cx="212" cy="111" r="11" fill="#ffd633" />
                <rect x="228" y="84" width="16" height="38" fill="#ffc4d6" />
                <rect x="248" y="94" width="20" height="28" fill="#4a5bf0" />
              </g>
            </g>
          </On>
          <On side="right" at={[150, -40, 206]}>
            <rect
              x="48"
              y="66"
              width="84"
              height="66"
              fill="#cfd8ff"
              stroke={ink}
              strokeWidth="3"
            />
            <path d="M90 66V132M48 99H132" stroke={ink} strokeWidth="3" />
          </On>
          {/* The awning */}
          <Shape
            points={[
              [162, -40, 198],
              [162, 24, 168],
              [162, 24, 150],
              [162, -40, 168],
            ]}
            fill="#c93512"
          />
          {Array.from({ length: 9 }, (_, i) => {
            const [from, to] = [-162 + i * 36, -126 + i * 36]
            return (
              <g key={i}>
                <Shape
                  points={[
                    [from, -40, 198],
                    [to, -40, 198],
                    [to, 24, 168],
                    [from, 24, 168],
                  ]}
                  fill={i % 2 ? '#fff' : '#ff4b1f'}
                />
                <Shape
                  points={[
                    [from, 24, 168],
                    [to, 24, 168],
                    [to, 24, 150],
                    [from, 24, 150],
                  ]}
                  fill={i % 2 ? '#e4e4df' : '#c93512'}
                />
              </g>
            )
          })}
        </Part>
        {/* The money of the day */}
        <Part step={3}>
          {[0, 1, 2, 3, 4].map((i) => (
            <Coin key={i} at={[222, -166, i * 15]} r={32} h={15} {...gold} />
          ))}
          <g className="drop">
            <Coin at={[222, -166, 75]} r={32} h={15} {...gold} />
          </g>
          {[0, 1, 2].map((i) => (
            <Coin key={i} at={[262, -92, i * 15]} r={32} h={15} {...gold} />
          ))}
        </Part>
      </g>
    </Drawing>
  )
}
