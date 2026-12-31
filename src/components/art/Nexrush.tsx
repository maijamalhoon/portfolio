import { Block, Drawing, flat, ink, On, Part, Shape, Solid, type Point, type Shades } from './iso'

const steel: Shades = ['#ecece8', '#c9c9c3', '#adada7']
const tyre = '#0b0b0b'

/** A low car with a wing. It heads along x, turned by angle. */
function Car({
  at: [x, y],
  angle,
  shades,
}: {
  at: [number, number]
  angle: number
  shades: Shades
}) {
  const [cos, sin] = [Math.cos(angle), Math.sin(angle)]
  const p = (u: number, v: number, z: number): Point => [
    x + u * cos - v * sin,
    y + u * sin + v * cos,
    z,
  ]
  /** From tail to nose, at two heights. */
  const slab = (
    [t0, n0, w0, z0]: number[],
    [t1, n1, w1, z1]: number[],
    colours: Shades,
    key?: string,
  ) => (
    <Solid
      key={key}
      base={[p(t0, w0, z0), p(n0, w0, z0), p(n0, -w0, z0), p(t0, -w0, z0)]}
      top={[p(t1, w1, z1), p(n1, w1, z1), p(n1, -w1, z1), p(t1, -w1, z1)]}
      shades={colours}
    />
  )
  // The side of the car that faces us
  const near = cos - sin > 0 ? 1 : -1
  const wheel = (u: number, side: number) => (
    <g key={u + ' ' + side}>
      {[
        [17, tyre],
        [8, '#c9c9c3'],
      ].map(([r, fill]) => (
        <Shape
          key={r}
          points={Array.from({ length: 16 }, (_, i) => {
            const turn = (i / 16) * Math.PI * 2
            return p(u + Number(r) * Math.cos(turn), side * 35, 17 + Number(r) * Math.sin(turn))
          })}
          fill={String(fill)}
        />
      ))}
    </g>
  )
  const glass: Shades = [shades[0], '#cfd8ff', '#8fa0e8']
  const wing = (
    <>
      {slab([-70, -62, 27, 34], [-70, -62, 27, 48], [ink, ink, ink])}
      {slab([-78, -56, 35, 48], [-78, -56, 35, 53], shades)}
    </>
  )
  // The wing goes behind the cabin when the car comes towards us.
  const coming = cos + sin > 0
  return (
    <>
      {[-44, 46].map((u) => wheel(u, -near))}
      {slab([-76, 78, 34, 12], [-74, 70, 32, 34], shades)}
      <Shape points={[p(30, 7, 34), p(70, 7, 34), p(70, -7, 34), p(30, -7, 34)]} fill="#fff" />
      {coming && wing}
      {slab([-46, 34, 28, 34], [-30, 10, 22, 58], glass)}
      {!coming && wing}
      {[-44, 46].map((u) => wheel(u, near))}
      {coming &&
        [-1, 1].map((side) => (
          <Shape
            key={side}
            points={[
              p(76, side * 28, 20),
              p(76, side * 14, 20),
              p(73, side * 14, 28),
              p(73, side * 28, 28),
            ]}
            fill="#ffd633"
          />
        ))}
    </>
  )
}

const tower: Shades = ['#4a63b8', '#2a3f86', '#1d2d64']

function Tower({
  at: [x, y],
  size: [w, d, h],
  lit,
}: {
  at: [number, number]
  size: [number, number, number]
  lit: number
}) {
  const windows = (width: number, seed: number) =>
    Array.from({ length: Math.floor((h - 18) / 26) }, (_, row) =>
      Array.from({ length: Math.floor((width - 10) / 22) }, (_, col) => (
        <rect
          key={row + ' ' + col}
          x={11 + col * 22}
          y={14 + row * 26}
          width="12"
          height="15"
          fill={(row * 3 + col * 5 + seed) % lit ? '#ffd633' : '#0f1c47'}
        />
      )),
    )
  return (
    <>
      <Block at={[x, y, 0]} size={[w, d, h]} shades={tower} />
      <On side="left" at={[x, y + d, h]}>
        {windows(w, 1)}
      </On>
      <On side="right" at={[x + w, y + d, h]}>
        {windows(d, 2)}
      </On>
    </>
  )
}

function Tree({ at: [x, y] }: { at: [number, number] }) {
  const ring = (r: number, z: number): [Point, Point, Point, Point] => [
    [x - r, y + r, z],
    [x + r, y + r, z],
    [x + r, y - r, z],
    [x - r, y - r, z],
  ]
  const leaves: Shades = ['#8dbfa6', '#5fa585', '#3f8265']
  return (
    <>
      <Solid base={ring(5, 0)} top={ring(5, 16)} shades={['#b0763a', '#b0763a', '#8a5a2a']} />
      <Solid base={ring(20, 14)} top={ring(2, 58)} shades={leaves} />
    </>
  )
}

const course = { x: 85, y: 85, width: 520, height: 330, rx: 128 }

/** A night race on a small circuit round a few city blocks. */
export function NexrushArt() {
  const moon = flat([-60, -470, 90])
  return (
    <Drawing name="nexrush">
      <g transform="translate(500 372) scale(0.86)">
        <circle cx={moon[0]} cy={moon[1]} r="42" fill="#ffe98f" stroke={ink} strokeWidth="3" />
        <circle cx={moon[0] + 14} cy={moon[1] - 10} r="8" fill="#e5c14a" />
        <circle cx={moon[0] - 14} cy={moon[1] + 12} r="11" fill="#e5c14a" />
        {[
          [-300, -250],
          [-420, -90],
          [170, -360],
          [410, -190],
          [-150, -330],
          [455, 170],
          [-440, 190],
        ].map(([x, y]) => (
          <path key={x} d={`M${x - 7} ${y}h14M${x} ${y - 7}v14`} stroke="#ffe98f" strokeWidth="3" />
        ))}
        <Part step={0}>
          <Block
            at={[-345, -250, -34]}
            size={[690, 500, 34]}
            shades={['#1e6b57', '#154c3e', '#0e362c']}
          />
          <On side="top" at={[-345, -250, 0]}>
            <g fill="none">
              <rect {...course} stroke={ink} strokeWidth="138" />
              <rect {...course} stroke="#fff" strokeWidth="132" />
              <rect {...course} stroke="#ff4b1f" strokeWidth="132" strokeDasharray="26 26" />
              <rect {...course} stroke="#3a4159" strokeWidth="106" />
              <rect {...course} stroke="#fff" strokeWidth="5" strokeDasharray="30 26" />
            </g>
            {/* The finish line */}
            {Array.from({ length: 24 }, (_, i) => (
              <rect
                key={i}
                x={265 + (i % 3) * 13}
                y={363 + Math.floor(i / 3) * 13}
                width="13"
                height="13"
                fill={(i + Math.floor(i / 3)) % 2 ? '#fff' : ink}
              />
            ))}
          </On>
        </Part>
        <Part step={1}>
          <Tower at={[-150, -78]} size={[84, 70, 176]} lit={3} />
          <Tower at={[-40, -84]} size={[76, 76, 118]} lit={4} />
          <Tower at={[62, -70]} size={[92, 66, 206]} lit={5} />
          {[
            [-150, 40],
            [-96, 62],
            [96, 50],
            [150, 34],
          ].map(([x, y]) => (
            <Tree key={x} at={[x, y]} />
          ))}
        </Part>
        {/* Going away on the far side */}
        <Part step={3} className="car-3">
          <Car at={[257, -8]} angle={-Math.PI / 2} shades={['#ffc4d6', '#e99cb5', '#cf7f9a']} />
        </Part>
        <Part step={3} className="car-2">
          <Car at={[-196, 146]} angle={0.52} shades={['#ffe98f', '#ffd633', '#d19f00']} />
        </Part>
        <Part step={2}>
          <Block at={[-78, 92, 0]} size={[18, 18, 176]} shades={steel} />
          <Block at={[-78, 238, 0]} size={[18, 18, 176]} shades={steel} />
          <Block
            at={[-84, 86, 126]}
            size={[30, 176, 60]}
            shades={['#ff8a68', '#ff4b1f', '#ff4b1f']}
          />
          <On side="right" at={[-54, 262, 186]}>
            <text
              className="art-big"
              x="88"
              y="42"
              fontSize="39"
              textAnchor="middle"
              style={{ fill: '#fff' }}
            >
              Finish
            </text>
          </On>
          <Block at={[-78, 238, 0]} size={[18, 18, 126]} shades={steel} />
        </Part>
        <Part step={4} className="car-1">
          {/* Its lights on the road */}
          <g opacity="0.4">
            <Shape
              bare
              fill="#ffe98f"
              points={[
                [142, 152, 0],
                [228, 128, 0],
                [222, 204, 0],
                [142, 186, 0],
              ]}
            />
          </g>
          <Car at={[62, 168]} angle={-0.06} shades={['#ff8a68', '#ff4b1f', '#c93512']} />
        </Part>
      </g>
    </Drawing>
  )
}
