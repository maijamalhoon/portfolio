'use client'

import { useEffect, useId, useRef, useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import { ArrowRight, ArrowUpRight, Flag, Keyboard, RotateCcw } from 'lucide-react'
import styles from './Playground.module.css'

const RaceStart = dynamic(() => import('./RaceStart'), {
  loading: () => <p role="status">Loading reaction test…</p>,
})

const prompts = [
  'turning ideas into useful software',
  'one more lap before sunrise in karachi',
  'make it useful first',
  'the smallest bug can hide in a single line of code',
  'balance the books before closing the shop',
  'work hard take action believe fail repeat',
]

const freshRun = {
  correct: '',
  miss: '',
  attempts: 0,
  errors: 0,
  started: null as number | null,
  elapsed: 0,
}

function twoDigits(n: number) {
  return String(n).padStart(2, '0')
}

export default function Playground() {
  const [racing, setRacing] = useState(false)

  return (
    <section id="playground" className="field-sky">
      <div className="wrap">
        <div className={styles.head}>
          <h2 className="display" data-in="press">
            Play
          </h2>
          <div className={styles.switcher} role="group" aria-label="Playground demo">
            <button type="button" aria-pressed={!racing} onClick={() => setRacing(false)}>
              <Keyboard size={19} aria-hidden="true" /> Typing
            </button>
            <button type="button" aria-pressed={racing} onClick={() => setRacing(true)}>
              <Flag size={17} aria-hidden="true" /> Reaction
            </button>
          </div>
        </div>
        <div className={styles.intro}>
          {racing ? (
            <>
              <p>How quickly can you get off the starting line?</p>
              <Link href="/work/nexrush#game">
                Play the full game <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </>
          ) : (
            <>
              <p>How fast can you type? The clock starts with your first letter.</p>
              <Link href="/work/typenow">
                About TypeNow <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </>
          )}
        </div>
        <div hidden={racing}>
          <TypingChallenge />
        </div>
        {racing && <RaceStart />}
      </div>
    </section>
  )
}

export function TypingChallenge() {
  const input = useRef<HTMLInputElement>(null)
  const hint = useId()
  const [index, setIndex] = useState(0)
  const [run, setRun] = useState(freshRun)
  const [focused, setFocused] = useState(false)
  const [pasteWarning, setPasteWarning] = useState(false)
  const phrase = prompts[index]
  const words = phrase.split(' ').map((word, i, all) => ({
    word,
    from: all.slice(0, i).join(' ').length + (i ? 1 : 0),
  }))
  const done = run.correct === phrase
  const value = run.correct + run.miss
  const position = run.correct.length
  const { started, elapsed, attempts, errors } = run

  useEffect(() => {
    if (started === null || done || !focused) return
    const timer = window.setInterval(() => {
      const time = performance.now() - started
      setRun((current) => ({ ...current, elapsed: time }))
    }, 250)
    return () => window.clearInterval(timer)
  }, [started, done, focused])

  function reset(next: boolean) {
    if (next) setIndex((index + 1) % prompts.length)
    setRun(freshRun)
    setPasteWarning(false)
    input.current?.focus()
  }

  function type(next: string) {
    if (done) return
    setPasteWarning(false)
    const now = performance.now()
    const start = started ?? now
    // A native input handles soft keyboards, selection changes and deletion.
    // Keep the matching prefix. A new key replaces the last incorrect key.
    let shared = 0
    while (shared < next.length && next[shared] === value[shared]) shared++
    let correct = run.correct.slice(0, shared)
    let miss = ''
    let total = attempts
    let mistakes = errors
    for (const key of next.slice(shared)) {
      if (correct === phrase) break
      total++
      if (key === phrase[correct.length]) {
        correct += key
        miss = ''
      } else {
        mistakes++
        miss = key
      }
    }
    setRun({
      correct,
      miss,
      attempts: total,
      errors: mistakes,
      started: start,
      elapsed: now - start,
    })
  }

  // A standard typing word is five characters, including spaces.
  const wpm = elapsed > 0 ? Math.round((position * 12000) / elapsed) : 0
  const accuracy = attempts ? Math.round(((attempts - errors) / attempts) * 100) : 100
  const seconds = Math.floor(elapsed / 1000)
  const expected = phrase[position] === ' ' ? 'Space' : `“${phrase[position]}”`
  let status = focused ? 'Ready when you are' : 'Tap the sentence and type it'
  if (attempts) status = focused ? 'Typing' : 'Paused. Select to go on'
  if (run.miss) status = `Try ${expected} again`
  if (pasteWarning) status = 'Type instead of pasting'
  if (done) status = 'Nicely typed!'

  return (
    <div className={styles.typing}>
      <div className={styles.indicators}>
        <span role="status" data-error={!!run.miss || pasteWarning}>
          {status}
          {done && (
            <span className={styles.hidden}>
              {' '}
              {wpm} words per minute, {accuracy}% accuracy.
            </span>
          )}
        </span>
        <span>
          Sentence {index + 1} of {prompts.length}
        </span>
      </div>
      <div className={styles.board}>
        {/* Every letter waits in a slot of its full width, so a line never moves while you type. */}
        <p key={index} className={styles.phrase} aria-hidden="true">
          {words.map(({ word, from }) => (
            <span key={from} className={styles.word}>
              {(from + word.length < phrase.length ? word + ' ' : word)
                .split('')
                .map((letter, i) => (
                  <span
                    key={i}
                    className={letter === ' ' ? styles.space : styles.letter}
                    data-letter={letter}
                    data-state={
                      from + i < position ? 'typed' : from + i === position ? 'next' : undefined
                    }
                    data-miss={from + i === position && !!run.miss}
                  >
                    <b>{letter}</b>
                  </span>
                ))}
            </span>
          ))}
        </p>
        <span id={hint} className={styles.hidden}>
          Type this sentence in lowercase. Retry a missed key or use Backspace. {phrase}
        </span>
        <input
          ref={input}
          aria-label="Typing challenge"
          aria-describedby={hint}
          aria-invalid={!!run.miss}
          className={styles.input}
          autoComplete="off"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          value={value}
          onFocus={(event) => {
            event.currentTarget.setSelectionRange(value.length, value.length)
            setFocused(true)
            const now = performance.now()
            setRun((current) =>
              current.attempts && current.correct !== phrase
                ? { ...current, started: now - current.elapsed }
                : current,
            )
          }}
          onBlur={() => {
            setFocused(false)
            if (!done && started !== null) {
              setRun({ ...run, started: null, elapsed: performance.now() - started })
            }
          }}
          onChange={(event) => type(event.target.value)}
          onClick={(event) => event.currentTarget.setSelectionRange(value.length, value.length)}
          onKeyDown={(event) => {
            if (done && event.key === 'Enter') reset(true)
            // The visible caret marks the next character, even after the input was hidden.
            const field = event.currentTarget
            if (
              event.key.length === 1 &&
              !event.ctrlKey &&
              !event.metaKey &&
              !event.altKey &&
              field.selectionStart === field.selectionEnd &&
              field.selectionStart !== value.length
            ) {
              field.setSelectionRange(value.length, value.length)
            }
          }}
          onPaste={(event) => {
            event.preventDefault()
            if (!done) setPasteWarning(true)
          }}
          onDrop={(event) => event.preventDefault()}
        />
      </div>
      <div className={styles.console}>
        <dl className={styles.stats}>
          <div>
            <dt>Words a minute</dt>
            <dd>{elapsed >= 1000 || done ? wpm : '–'}</dd>
          </div>
          <div>
            <dt>Accuracy</dt>
            <dd>{attempts ? `${accuracy}%` : '–'}</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd>
              {Math.floor(seconds / 60)}:{twoDigits(seconds % 60)}
            </dd>
          </div>
        </dl>
        {/* Focus stays in the sentence, so nothing moves or closes under the finger. */}
        <div className={styles.keys} onMouseDown={(event) => event.preventDefault()}>
          <button type="button" className="btn secondary" onClick={() => reset(false)}>
            <RotateCcw size={17} aria-hidden="true" /> Restart
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => reset(true)}
            aria-label="Next sentence"
          >
            Next <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
