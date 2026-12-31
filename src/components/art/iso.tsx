import type { ReactNode } from 'react'
import './art.css'

/**
 * A small kit for drawing solid things in SVG.
 * x runs to the lower right, y to the lower left and z straight up.
 */
export type Point = [x: number, y: number, z: number]
export type Shades = [top: string, left: string, right: string]

const across = 0.866
const down = 0.5
export const ink = '#121212'

export const flat = ([x, y, z]: Point): [number, number] => [
  Math.round((x - y) * across * 10) / 10,
  Math.round(((x + y) * down - z) * 10) / 10,
]

const outline = { stroke: ink, strokeWidth: 3, strokeLinejoin: 'round' } as const

/** Any flat shape between points in space. */
export function Shape({ points, fill, bare }: { points: Point[]; fill: string; bare?: boolean }) {
  return (
    <path
      d={'M' + points.map((point) => flat(point).join(' ')).join('L') + 'Z'}
      fill={fill}
      {...(bare ? {} : outline)}
    />
  )
}

/** A block standing on its lowest corner: at is the far corner of its base. */
export function Block({
  at: [x, y, z],
  size: [w, d, h],
  shades: [top, left, right],
}: {
  at: Point
  size: Point
  shades: Shades
}) {
  const [X, Y, Z] = [x + w, y + d, z + h]
  return (
    <>
      <Shape
        points={[
          [x, Y, Z],
          [X, Y, Z],
          [X, Y, z],
          [x, Y, z],
        ]}
        fill={left}
      />
      <Shape
        points={[
          [X, Y, Z],
          [X, y, Z],
          [X, y, z],
          [X, Y, z],
        ]}
        fill={right}
      />
      <Shape
        points={[
          [x, y, Z],
          [X, y, Z],
          [X, Y, Z],
          [x, Y, Z],
        ]}
        fill={top}
      />
    </>
  )
}

const planes = {
  top: [across, down, -across, down],
  left: [across, down, 0, 1],
  right: [across, -down, 0, 1],
}

/** Draws its children on a side of a block, as if the side were an ordinary sheet of paper. */
export function On({
  side,
  at,
  children,
}: {
  side: keyof typeof planes
  at: Point
  children: ReactNode
}) {
  return <g transform={`matrix(${[...planes[side], ...flat(at)].join(' ')})`}>{children}</g>
}

type Four = [Point, Point, Point, Point]

/**
 * A solid with four corners below and four above, turned any way.
 * Both lists run the same way round. Sides that face away are left out.
 */
export function Solid({
  base,
  top,
  shades: [light, left, right],
}: {
  base: Four
  top: Four
  shades: Shades
}) {
  const sides = base.map((corner, i): Four => {
    const next = (i + 1) % 4
    return [corner, base[next], top[next], top[i]]
  })
  return (
    <>
      {sides.map((side, i) => {
        const [a, b, c, d] = side.map(flat)
        // Twice the area on the screen. Its sign says which way the side faces.
        const area = (c[0] - a[0]) * (d[1] - b[1]) - (d[0] - b[0]) * (c[1] - a[1])
        if (area >= 0) return null
        const [dx, dy] = [side[1][0] - side[0][0], side[1][1] - side[0][1]]
        return <Shape key={i} points={side} fill={Math.abs(dx) > Math.abs(dy) ? left : right} />
      })}
      <Shape points={top} fill={light} />
    </>
  )
}

/** A flat thing with round corners, such as a phone. */
export function Slab({
  at: [x, y, z],
  size: [w, d, h],
  r,
  top,
  side,
}: {
  at: Point
  size: Point
  r: number
  top: string
  side: string
}) {
  const corners = [
    [x + w - r, y + d - r],
    [x + r, y + d - r],
    [x + r, y + r],
    [x + w - r, y + r],
  ]
  const rim = (height: number): Point[] =>
    corners.flatMap(([cx, cy], corner) =>
      Array.from({ length: 9 }, (_, i): Point => {
        const turn = ((corner + i / 8) * Math.PI) / 2
        return [cx + r * Math.cos(turn), cy + r * Math.sin(turn), height]
      }),
    )
  // From its right end to its left end the lower rim is in view, then back along the upper one.
  const [low, high] = [rim(z), rim(z + h)]
  const ends = low.map((point) => flat(point)[0])
  const right = ends.indexOf(Math.max(...ends))
  const left = ends.indexOf(Math.min(...ends))
  const run = (rimmed: Point[]) =>
    right < left
      ? rimmed.slice(right, left + 1)
      : [...rimmed.slice(right), ...rimmed.slice(0, left + 1)]
  return (
    <>
      <Shape points={[...run(low), ...run(high).reverse()]} fill={side} />
      <Shape points={high} fill={top} />
    </>
  )
}

/** A round pile, such as a coin. at is the middle of its base. */
export function Coin({
  at: [x, y, z],
  r,
  h,
  top,
  side,
  mark,
}: {
  at: Point
  r: number
  h: number
  top: string
  side: string
  mark?: string
}) {
  const [cx, cy] = flat([x, y, z])
  const rx = Math.round(r * 12.247) / 10
  const ry = Math.round(r * 7.071) / 10
  return (
    <>
      <path
        d={`M${cx - rx} ${cy - h}V${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}V${cy - h}Z`}
        fill={side}
        {...outline}
      />
      <ellipse cx={cx} cy={cy - h} rx={rx} ry={ry} fill={top} {...outline} />
      {mark && (
        <ellipse
          cx={cx}
          cy={cy - h}
          rx={rx * 0.68}
          ry={ry * 0.68}
          fill="none"
          stroke={mark}
          strokeWidth="3"
        />
      )}
    </>
  )
}

/** The frame every drawing shares. Parts marked data-part arrive one after the other. */
export function Drawing({ name, children }: { name: string; children: ReactNode }) {
  return (
    <svg className={'art art-' + name} viewBox="0 0 1000 720" aria-hidden="true">
      {children}
    </svg>
  )
}

export function Part({
  step,
  className,
  children,
}: {
  step: number
  className?: string
  children: ReactNode
}) {
  return (
    <g className="part" style={{ '--from': `${60 + step * 55}px` } as object}>
      {className ? <g className={className}>{children}</g> : children}
    </g>
  )
}
