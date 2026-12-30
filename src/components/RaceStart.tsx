'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import './race.css'

type Phase = 'ready' | 'wait' | 'go' | 'early' | 'finished'

export default function RaceStart() {
  const [phase, setPhase] = useState<Phase>('ready')
  const [time, setTime] = useState(0)
  const signal = useRef(0)
  useEffect(() => {
    if (phase !== 'wait') return
    const timer = window.setTimeout(
      () => {
        signal.current = performance.now()
        setPhase('go')
      },
      1400 + Math.random() * 2600,
    )
    return () => window.clearTimeout(timer)
  }, [phase])
  function run() {
    if (phase === 'wait') setPhase('early')
    else if (phase === 'go') {
      setTime(Math.round(performance.now() - signal.current))
      setPhase('finished')
    } else setPhase('wait')
  }
  const labels = {
    ready: 'Reaction test',
    wait: 'Wait for green…',
    go: 'Go!',
    early: 'False start!',
    finished: time + ' ms',
  }
  const racing = phase === 'go' || phase === 'wait'
  return (
    <figure className={'race ' + phase}>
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
          <div className="lights" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <div role="status" aria-atomic="true">
            {labels[phase]}
          </div>
          <p>Hit Launch when the lights turn green.</p>
          <button
            type="button"
            onKeyDown={(e) => {
              if (e.repeat) e.preventDefault()
            }}
            onClick={run}
          >
            {racing ? 'Launch' : phase === 'ready' ? 'Start test' : 'Try again'}
          </button>
        </div>
      </div>
      <figcaption>
        Racing Division · Original concept art and a reaction game for this portfolio.
      </figcaption>
    </figure>
  )
}
