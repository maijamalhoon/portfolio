'use client'

import { useEffect, useState } from 'react'
import { profile } from '@/data/profile'

const clock = new Intl.DateTimeFormat('en-US', {
  timeZone: profile.timezone,
  hour: 'numeric',
  minute: '2-digit',
})

export function LocalTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    let timer: number
    function update() {
      const now = new Date()
      setTime(clock.format(now))
      timer = window.setTimeout(update, 60_000 - (now.getTime() % 60_000))
    }
    update()
    return () => window.clearTimeout(timer)
  }, [])

  return <span className="local-time">{time || 'UTC+5'}</span>
}
