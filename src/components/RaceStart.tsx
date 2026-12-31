'use client'

import { useEffect, useRef, useState } from 'react'
import { NexrushArt } from './art/Nexrush'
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
        <div className="race-art">
          <NexrushArt />
        </div>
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
      <figcaption>The reaction game was made for this site.</figcaption>
    </figure>
  )
}
