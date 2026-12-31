'use client'

import { Fragment, useEffect, useRef, useState, type RefObject } from 'react'
import Link from 'next/link'
import { ArrowRight, Shuffle } from 'lucide-react'
import { projectName, toolHref, tools } from '@/data/stack'
import { Icon } from './Icon'
import type Matter from 'matter-js'
import type { World } from './world'
import './pile.css'

/** How long the rows can be read before they come down, and the time between two blocks. */
const READ = 1700
const BEAT = 42

/** Tiles first, then pills, so that every row has one height. */
const rows = tools
  .map((tool, i) => ({ ...tool, i }))
  .sort((a, b) => Number(b.shape === 'tile') - Number(a.shape === 'tile'))

/**
 * The tools on this site as blocks. They stand in neat rows, and once the visitor
 * has had a look they fall to the bottom of the page, to be picked up and thrown.
 * Without JavaScript, or with reduced motion, the rows stay.
 */
export function Pile({ stage }: { stage: RefObject<HTMLElement | null> }) {
  const field = useRef<HTMLUListElement>(null)
  const world = useRef<World | null>(null)
  const start = useRef<() => void>(() => {})
  const [picked, setPicked] = useState<number | null>(null)
  const [live, setLive] = useState(false)

  useEffect(() => {
    const room = stage.current!
    const host = field.current!
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    let before = 0
    let visible = false
    let gone = false
    let timer = 0
    /** Blocks that still hang in their rows, the next one to fall first. */
    let queue: Matter.Body[] = []
    let falling = false
    let due = 0
    let blocks: { node: HTMLElement; width: number; height: number }[] = []

    function paint() {
      world.current!.bodies.forEach((body, i) => {
        const { node, width, height } = blocks[i]
        const { x, y } = body.position
        node.style.transform = `translate3d(${(x - width / 2).toFixed(1)}px, ${(y - height / 2).toFixed(1)}px, 0) rotate(${body.angle.toFixed(4)}rad)`
      })
    }
    function loop(now: number) {
      frame = 0
      while (falling && queue.length && now >= due) {
        world.current!.free(queue.shift()!)
        due += BEAT
      }
      const busy = world.current!.advance(Math.min(50, now - before)) || (falling && queue.length)
      before = now
      paint()
      if (busy && visible) frame = requestAnimationFrame(loop)
    }
    function run() {
      if (frame || !world.current || !visible) return
      before = due = performance.now()
      frame = requestAnimationFrame(loop)
    }
    start.current = run

    /** Take over from the page: each block goes on standing exactly where the page put it. */
    async function hang() {
      const [{ World }] = await Promise.all([import('./world'), document.fonts.ready])
      if (gone || world.current) return
      const box = room.getBoundingClientRect()
      const poses: { x: number; y: number; round: number }[] = []
      blocks = []
      for (const node of host.querySelectorAll<HTMLElement>('[data-block]')) {
        const { left, top, width, height } = node.getBoundingClientRect()
        if (!width) continue
        blocks.push({ node, width, height })
        poses.push({
          x: left - box.left + width / 2,
          y: top - box.top + height / 2,
          round: parseFloat(getComputedStyle(node).borderTopLeftRadius),
        })
      }
      const next = new World(room.clientWidth, room.clientHeight)
      blocks.forEach(({ width, height }, i) =>
        next.add({ width, height, round: poses[i].round }, poses[i]),
      )
      // The lowest row goes first and clears the way for the one above it.
      queue = next.bodies
        .map((body) => ({ body, turn: Math.random() }))
        .sort((a, b) => b.body.position.y - a.body.position.y || a.turn - b.turn)
        .map(({ body }) => body)
      world.current = next
      host.style.height = host.offsetHeight + 'px'
      blocks.forEach(({ node, width }) => (node.style.width = width + 'px'))
      paint()
      host.dataset.mode = 'live'
    }
    /** Give the blocks back to the page, which lines them up for the new width. */
    function unhang() {
      world.current = null
      queue = []
      host.dataset.mode = 'rest'
      host.style.height = ''
      for (const { node } of blocks) node.style.transform = node.style.width = ''
    }
    function drop() {
      clearTimeout(timer)
      timer = 0
      if (falling || !world.current) return
      falling = true
      setLive(true)
      run()
    }

    const watch = new IntersectionObserver(
      async ([entry]) => {
        visible = entry.isIntersecting
        if (!visible || falling) {
          clearTimeout(timer)
          timer = 0
          run()
          return
        }
        await hang()
        // Wait until the rows and most of the floor below them are on the screen.
        const seen = entry.intersectionRect.height
        const ready = seen > Math.min(entry.boundingClientRect.height * 0.86, innerHeight * 0.72)
        if (!ready) {
          clearTimeout(timer)
          timer = 0
        } else if (!timer && !gone) timer = window.setTimeout(drop, READ)
      },
      { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
    )
    watch.observe(host)

    const size = new ResizeObserver(() => {
      const current = world.current
      if (!current) return
      const { clientWidth, clientHeight } = room
      if (clientWidth === current.width && clientHeight === current.height) return
      if (!falling) {
        unhang()
        hang()
        return
      }
      current.resize(clientWidth, clientHeight)
      run()
    })
    size.observe(room)

    /* Picking up and throwing. Each finger can hold a block of its own. */
    const presses = new Map<number, { x: number; y: number; time: number; index: number }>()
    function point(event: PointerEvent) {
      const box = room.getBoundingClientRect()
      return { x: event.clientX - box.left, y: event.clientY - box.top }
    }
    function down(event: PointerEvent) {
      if (event.button !== 0 || !world.current) return
      const node = (event.target as HTMLElement).closest<HTMLElement>('[data-block]')
      const index = blocks.findIndex((block) => block.node === node)
      if (!node || index < 0) return
      event.preventDefault()
      node.setPointerCapture(event.pointerId)
      const { x, y } = point(event)
      // Someone who can't wait takes a block out of the row, and the rest come down.
      const held = world.current.bodies[index]
      world.current.free(held)
      queue = queue.filter((body) => body !== held)
      drop()
      world.current.grab(event.pointerId, held, x, y)
      presses.set(event.pointerId, { x, y, time: performance.now(), index })
      node.dataset.held = ''
      run()
    }
    function move(event: PointerEvent) {
      if (!presses.has(event.pointerId)) return
      const { x, y } = point(event)
      world.current!.drag(event.pointerId, x, y)
      run()
    }
    function up(event: PointerEvent) {
      const press = presses.get(event.pointerId)
      if (!press) return
      presses.delete(event.pointerId)
      const { x, y } = point(event)
      const tap = performance.now() - press.time < 350 && Math.hypot(x - press.x, y - press.y) < 8
      world.current!.release(event.pointerId, !tap)
      delete blocks[press.index].node.dataset.held
      if (tap) world.current!.hop(world.current!.bodies[press.index])
      setPicked(Number(blocks[press.index].node.dataset.block))
      run()
    }
    host.addEventListener('pointerdown', down)
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerup', up)
    host.addEventListener('pointercancel', up)

    return () => {
      gone = true
      clearTimeout(timer)
      cancelAnimationFrame(frame)
      watch.disconnect()
      size.disconnect()
      host.removeEventListener('pointerdown', down)
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerup', up)
      host.removeEventListener('pointercancel', up)
      world.current = null
    }
  }, [stage])

  const tool = picked === null ? null : tools[picked]
  return (
    <>
      <div className="pile-note">
        {tool ? (
          <p role="status">
            <strong>{tool.name}</strong>{' '}
            {tool.slugs.length > 2
              ? `is in ${tool.slugs.length} of these projects.`
              : `is in ${tool.slugs.map(projectName).join(' and ')}.`}{' '}
            <Link href={toolHref(tool)}>
              See {tool.slugs.length > 1 ? 'them' : 'it'} <ArrowRight size={17} />
            </Link>
          </p>
        ) : (
          <p role="status">Everything I build with. Pick one up and throw it.</p>
        )}
        {live && (
          <button
            type="button"
            className="pile-shake"
            onClick={() => {
              world.current?.shake()
              start.current()
            }}
          >
            <Shuffle size={17} /> Shake
          </button>
        )}
      </div>
      <ul ref={field} className="pile" data-mode="rest" aria-label="Tools">
        {rows.map(({ name, glyph, tone, shape, small, i }, at) => (
          <Fragment key={name}>
            {shape !== rows[at - 1]?.shape && at > 0 && <li className="pile-break" aria-hidden />}
            <li
              data-block={i}
              data-tone={tone}
              className={`block block-${shape}${small ? '' : ' block-wide-only'}`}
            >
              <Icon glyph={glyph} />
              <span>{name}</span>
            </li>
          </Fragment>
        ))}
      </ul>
    </>
  )
}
