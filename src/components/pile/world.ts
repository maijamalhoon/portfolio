import Matter from 'matter-js'

const { Body, Bodies, Composite, Constraint, Engine, Sleeping, Vector } = Matter

/** Physics runs in fixed steps, two for each frame of a 60 Hz screen. */
export const STEP = 1000 / 120
/** Faster than this and a block could pass through its neighbour in one step. */
const TOP_SPEED = 26
const WALL = 600

export type Block = { width: number; height: number; round: number }
export type Place = { x: number; y: number }
type Grab = {
  body: Matter.Body
  spring: Matter.Constraint
  trail: { x: number; y: number; time: number }[]
}

/**
 * A box with a floor and two walls. It is open at the top, so a block thrown
 * upwards leaves the screen and falls back in.
 */
export class World {
  private engine = Engine.create({
    enableSleeping: true,
    positionIterations: 10,
    velocityIterations: 8,
    constraintIterations: 4,
  })
  private walls: Matter.Body[] = []
  private grabs = new Map<number, Grab>()
  private spare = 0
  bodies: Matter.Body[] = []

  constructor(
    public width: number,
    public height: number,
  ) {
    this.engine.gravity.y = 1
    this.engine.gravity.scale = 0.0021
    this.build()
  }

  private build() {
    const { width: w, height: h } = this
    Composite.remove(this.engine.world, this.walls)
    const fixed = { isStatic: true, friction: 0.8, restitution: 0.1 }
    this.walls = [
      Bodies.rectangle(w / 2, h + WALL / 2, w + WALL * 2, WALL, fixed),
      Bodies.rectangle(-WALL / 2, h / 2 - 4000, WALL, 10000, { ...fixed, friction: 0.1 }),
      Bodies.rectangle(w + WALL / 2, h / 2 - 4000, WALL, 10000, { ...fixed, friction: 0.1 }),
    ]
    Composite.add(this.engine.world, this.walls)
  }

  /** Every block starts out hanging where it stands. Nothing touches it until it is let go. */
  add({ width, height, round }: Block, { x, y }: Place) {
    const body = Bodies.rectangle(x, y, width, height, {
      chamfer: { radius: Math.min(round, height / 2 - 0.5), quality: round * 2 >= height ? 6 : 3 },
      friction: 0.42,
      frictionStatic: 0.7,
      frictionAir: 0.006,
      restitution: 0.26,
      density: 0.0012,
      slop: 0.04,
      sleepThreshold: 45,
    })
    Body.setStatic(body, true)
    body.collisionFilter.mask = 0
    this.bodies.push(body)
    Composite.add(this.engine.world, body)
    return body
  }

  /** Let a hanging block go, with a small push so that no two fall alike. */
  free(body: Matter.Body) {
    if (!body.isStatic) return
    Body.setStatic(body, false)
    // The engine sends whatever hangs still for a while to sleep, and a sleeper would never fall.
    Sleeping.set(body, false)
    body.collisionFilter.mask = 0xffffffff
    Body.setVelocity(body, { x: (Math.random() - 0.5) * 2.4, y: 0 })
    Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.07)
  }

  /** Move the walls and bring every block back inside them. */
  resize(width: number, height: number) {
    const ratio = width / this.width
    const drop = height - this.height
    this.width = width
    this.height = height
    this.build()
    for (const body of this.bodies) {
      Body.setPosition(body, { x: body.position.x * ratio, y: body.position.y + drop })
    }
    this.wake()
  }

  wake() {
    for (const body of this.bodies) if (!body.isStatic) Sleeping.set(body, false)
  }

  /** Kick every block upwards, as if the floor had been thumped. */
  shake(force = 1) {
    this.wake()
    for (const body of this.bodies) {
      Body.setVelocity(body, {
        x: (Math.random() - 0.5) * 9 * force,
        y: -(5 + Math.random() * 7) * force,
      })
      Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.22 * force)
    }
  }

  hop(body: Matter.Body) {
    Sleeping.set(body, false)
    Body.setVelocity(body, { x: (Math.random() - 0.5) * 3, y: -7 })
    Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.12)
  }

  grab(id: number, body: Matter.Body, x: number, y: number) {
    this.release(id)
    this.wake()
    const spring = Constraint.create({
      pointA: { x, y },
      bodyB: body,
      pointB: Vector.sub({ x, y }, body.position),
      length: 0,
      stiffness: 0.16,
      damping: 0.12,
    })
    body.frictionAir = 0.05
    Composite.add(this.engine.world, spring)
    this.grabs.set(id, { body, spring, trail: [{ x, y, time: performance.now() }] })
  }

  drag(id: number, x: number, y: number) {
    const grab = this.grabs.get(id)
    if (!grab) return
    Sleeping.set(grab.body, false)
    // Held blocks stay between the walls and above the floor.
    grab.spring.pointA = {
      x: Math.min(this.width - 4, Math.max(4, x)),
      y: Math.min(this.height - 4, y),
    }
    const time = performance.now()
    grab.trail.push({ x, y, time })
    while (grab.trail.length > 2 && time - grab.trail[0].time > 90) grab.trail.shift()
  }

  /** Let go. The block leaves with the speed of the hand. */
  release(id: number, thrown = true) {
    const grab = this.grabs.get(id)
    if (!grab) return
    this.grabs.delete(id)
    Composite.remove(this.engine.world, grab.spring)
    grab.body.frictionAir = 0.006
    const [first, last] = [grab.trail[0], grab.trail[grab.trail.length - 1]]
    const time = last.time - first.time
    if (thrown && time > 0 && performance.now() - last.time < 80) {
      const x = ((last.x - first.x) / time) * STEP
      const y = ((last.y - first.y) / time) * STEP
      const speed = Math.hypot(x, y)
      const keep = speed > TOP_SPEED ? TOP_SPEED / speed : 1
      Body.setVelocity(grab.body, { x: x * keep, y: y * keep })
    }
  }

  get holding() {
    return this.grabs.size > 0
  }

  /** Advance by the time that passed. Returns false once everything lies still. */
  advance(elapsed: number) {
    this.spare = Math.min(this.spare + elapsed, STEP * 5)
    while (this.spare >= STEP) {
      this.spare -= STEP
      Engine.update(this.engine, STEP)
      for (const body of this.bodies) {
        if (body.isStatic) continue
        const speed = Math.hypot(body.velocity.x, body.velocity.y)
        if (speed > TOP_SPEED) {
          const keep = TOP_SPEED / speed
          Body.setVelocity(body, { x: body.velocity.x * keep, y: body.velocity.y * keep })
        }
        const { x, y } = body.position
        if (x < -200 || x > this.width + 200 || y > this.height + 200) {
          Body.setPosition(body, { x: this.width / 2, y: -200 })
          Body.setVelocity(body, { x: 0, y: 0 })
        }
      }
    }
    return this.holding || this.bodies.some((body) => !body.isStatic && !body.isSleeping)
  }
}
