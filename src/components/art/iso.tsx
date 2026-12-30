import type { ReactNode } from 'react'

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
