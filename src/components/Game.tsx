'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'
import './race.css'
import './game.css'

const keys = [
  { use: 'Drive', press: ['↑', '↓', '←', '→'] },
  { use: 'Drift', press: ['Space'] },
  { use: 'Boost', press: ['Shift'] },
  { use: 'Pause', press: ['Esc'] },
]

function draws3d() {
  const canvas = document.createElement('canvas')
  return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'))
}

/** The menus and the race need about this much room. A smaller window shows them smaller. */
const room = { width: 480, height: 500 }

/** The real game. Nothing of it is downloaded before someone asks to play. */
export function Game() {
  const dialog = useRef<HTMLDialogElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<'parked' | 'racing' | 'no3d'>('parked')
  const [scale, setScale] = useState(1)

  useEffect(() => {
    if (state !== 'racing' || !track.current) return
    const watch = new ResizeObserver(([{ contentRect: box }]) =>
      setScale(Math.min(1, box.width / room.width, box.height / room.height) || 1),
    )
    watch.observe(track.current)
    return () => watch.disconnect()
  }, [state])

  function play() {
    if (!draws3d()) return setState('no3d')
    setState('racing')
    dialog.current?.showModal()
  }

  return (
    <figure id="game" className="race game">
      <div className="racetrack">
        <Image
          src="/media/nexrush.webp"
          alt="Concept art of a sports car on a neon-lit circuit"
          width={1774}
          height={887}
          sizes="(max-width:1400px) 90vw, 1200px"
          quality={85}
          loading="eager"
        />
        <div className="race-box">
          <h2>Take it for a race</h2>
          <dl className="game-keys">
            {keys.map(({ use, press }) => (
              <div key={use}>
                <dt>{use}</dt>
                <dd>
                  {press.map((key) => (
                    <kbd key={key}>{key}</kbd>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
          <p className="game-touch">
            Steering and pedals appear on the screen when the race starts.
          </p>
          <button type="button" aria-haspopup="dialog" onClick={play}>
            Play the game
          </button>
          <p role="status" className="game-no3d">
            {state === 'no3d' &&
              'This browser can’t draw 3D graphics, so the race can’t start here. Try another browser or device.'}
          </p>
        </div>
      </div>
      <figcaption>
        The picture is concept art. The button starts the real game, as far as it is built.
      </figcaption>
      <dialog ref={dialog} aria-label="NEXRUSH, the game" onClose={() => setState('parked')}>
        <div className="game-bar">
          <strong>NEXRUSH</strong>
          <button type="button" onClick={() => dialog.current?.close()}>
            <X size={20} /> Leave the race
          </button>
        </div>
        <div ref={track} className="game-track">
          {state === 'racing' && (
            <iframe
              src="/play/nexrush/index.html"
              title="NEXRUSH"
              allow="autoplay; gamepad; screen-wake-lock"
              style={{ '--scale': scale } as object}
              onLoad={(event) => event.currentTarget.contentWindow?.focus()}
            />
          )}
        </div>
      </dialog>
    </figure>
  )
}
