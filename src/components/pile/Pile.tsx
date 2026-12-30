'use client'

import { useEffect, useRef, useState, type RefObject } from 'react'
import Link from 'next/link'
import { ArrowRight, Shuffle } from 'lucide-react'
import { projectName, tools } from '@/data/stack'
import { Icon } from './Icon'
import type { World } from './world'
import './pile.css'

/**
 * The tools on this site as blocks that fall to the bottom of the page.
 * Without JavaScript, or with reduced motion, they stand in rows instead.
 */
export function Pile({ stage }: { stage: RefObject<HTMLElement | null> }) {
  const field = useRef<HTMLDivElement>(null)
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
      const busy = world.current!.advance(Math.min(50, now - before))
      before = now
      paint()
      if (busy && visible) frame = requestAnimationFrame(loop)
    }
    function run() {
      if (frame || !world.current || !visible) return
      before = performance.now()
      frame = requestAnimationFrame(loop)
    }
    start.current = run

    async function drop() {
      const { World } = await import('./world')
      if (gone || world.current) return
      blocks = Array.from(host.querySelectorAll<HTMLElement>('[data-block]'))
        .filter((node) => node.offsetWidth > 0)
        .map((node) => ({ node, width: node.offsetWidth, height: node.offsetHeight }))
      const { clientWidth, clientHeight } = room
      const next = new World(clientWidth, clientHeight)
      // Start above what the visitor can see, so the first blocks land within half a second.
      const roof = Math.max(0, -room.getBoundingClientRect().top)
      const order = blocks.map((_, i) => i).sort(() => Math.random() - 0.5)
      const place = new Map(order.map((block, i) => [block, i]))
      blocks.forEach(({ node, width, height }, i) => {
        const side = width / 2 + 12
        next.add(
          { width, height, round: parseFloat(getComputedStyle(node).borderTopLeftRadius) },
          {
            x: side + Math.random() * Math.max(1, clientWidth - side * 2),
            y: roof - 90 - place.get(i)! * 44,
            angle: (Math.random() - 0.5) * 1.5,
          },
        )
      })
      world.current = next
      host.dataset.mode = 'live'
      setLive(true)
      paint()
      run()
    }

    const watch = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        if (!visible) return
        if (world.current) run()
        else drop()
      },
      { threshold: 0 },
    )
    watch.observe(host)

    const size = new ResizeObserver(() => {
      const current = world.current
      if (!current) return
      const { clientWidth, clientHeight } = room
      if (clientWidth === current.width && clientHeight === current.height) return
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
      world.current.grab(event.pointerId, world.current.bodies[index], x, y)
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
            <Link
              href={
                tool.slugs.length > 1
                  ? '/work?q=' + encodeURIComponent(tool.name)
                  : '/work/' + tool.slugs[0]
              }
            >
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
      <div ref={field} className="pile" data-mode="rest" aria-hidden="true">
        {tools.map(({ name, glyph, tone, shape, small }, i) => (
          <div
            key={name}
            data-block={i}
            data-tone={tone}
            className={`block block-${shape}${small ? '' : ' block-wide-only'}`}
          >
            <Icon glyph={glyph} />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </>
  )
}
