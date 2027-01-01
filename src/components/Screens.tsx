'use client'
import { useId, useRef, useState, type KeyboardEvent } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, Expand, X, ZoomIn, ZoomOut } from 'lucide-react'
import type { GalleryInfo } from '@/data/previews'

/** One large screen with small ones to pick from, or a row of phones. Any of them opens larger. */
export function Screens({ gallery }: { gallery: GalleryInfo }) {
  const { kind, caption, screens } = gallery
  const [index, setIndex] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const hint = useId()
  const picker = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const detail = useRef<HTMLDivElement>(null)
  const current = screens[index]
  const multiple = screens.length > 1
  // The large picture gets its size before it arrives, so it does not grow in front of the visitor.
  const stageShape = screens[0].width / screens[0].height
  const share = Math.min(1, current.width / current.height / stageShape)

  function select(i: number) {
    const next = (i + screens.length) % screens.length
    setIndex(next)
    setZoomed(false)
    if (picker.current?.contains(document.activeElement)) {
      picker.current.querySelectorAll('button')[next]?.focus({ preventScroll: true })
    }
  }

  function keys(event: KeyboardEvent) {
    if (!multiple || event.altKey || event.ctrlKey || event.metaKey) return
    // Leave native keyboard scrolling available when inspecting a zoomed image.
    if (zoomed && event.target === detail.current) return
    if (event.key === 'ArrowLeft') select(index - 1)
    else if (event.key === 'ArrowRight') select(index + 1)
    else if (event.key === 'Home') select(0)
    else if (event.key === 'End') select(screens.length - 1)
    else return
    event.preventDefault()
  }

  function enlarge(i: number) {
    setIndex(i)
    dialog.current?.showModal()
  }

  return (
    <figure className={'screens screens-' + kind} onKeyDown={keys}>
      {kind === 'phone' ? (
        <ul className="phones">
          {screens.map((screen, i) => (
            <li key={screen.src} data-in="phone" style={{ '--i': i } as object}>
              <button aria-haspopup="dialog" onClick={() => enlarge(i)}>
                <Image
                  src={screen.src}
                  alt={screen.description}
                  width={screen.width}
                  height={screen.height}
                  quality={90}
                  sizes="(max-width: 760px) 60vw, 260px"
                  loading={i < 3 ? 'eager' : 'lazy'}
                />
                <span className="sr-only">, open larger</span>
              </button>
              <span aria-hidden="true">{screen.description}</span>
            </li>
          ))}
        </ul>
      ) : (
        <>
          <button
            className="stage"
            style={{ aspectRatio: `${screens[0].width} / ${screens[0].height}` }}
            aria-haspopup="dialog"
            aria-label={'Enlarge screen: ' + current.description}
            onClick={(event) => {
              event.currentTarget.focus({ preventScroll: true })
              enlarge(index)
            }}
          >
            <Image
              key={current.src}
              src={current.src}
              alt={current.description}
              loading="eager"
              width={current.width}
              height={current.height}
              style={{ width: `${share * 100}%`, maxWidth: `min(100%, ${current.width}px)` }}
              unoptimized
            />
            <span className="stage-open">
              <Expand size={18} />
            </span>
          </button>
          {multiple && (
            <div
              ref={picker}
              className="thumbs"
              role="group"
              aria-label="Choose a screen"
              aria-describedby={hint}
            >
              <span id={hint} hidden>
                Use the left and right arrow keys to browse the screens.
              </span>
              {screens.map((screen, i) => (
                <button
                  key={screen.src}
                  aria-label={'Show ' + screen.description}
                  aria-pressed={i === index}
                  tabIndex={i === index ? 0 : -1}
                  onClick={() => select(i)}
                >
                  <Image
                    src={screen.src}
                    alt=""
                    width={screen.width}
                    height={screen.height}
                    sizes="150px"
                  />
                </button>
              ))}
            </div>
          )}
        </>
      )}
      <figcaption>
        {kind === 'wide' && <strong aria-live="polite">{current.description}</strong>}
        <span>{caption}</span>
      </figcaption>
      <dialog ref={dialog} aria-label="Enlarged project screens" onClose={() => setZoomed(false)}>
        <div className="dialog-tools">
          {multiple && (
            <div className="dialog-steps">
              <button
                className="icon-btn"
                aria-label="Previous screen"
                onClick={() => select(index - 1)}
              >
                <ArrowLeft size={20} />
              </button>
              <span>
                {index + 1} / {screens.length}
              </span>
              <button
                className="icon-btn"
                aria-label="Next screen"
                onClick={() => select(index + 1)}
              >
                <ArrowRight size={20} />
              </button>
            </div>
          )}
          <span aria-live="polite" className="screen-name">
            {current.description}
          </span>
          <button
            className="icon-btn"
            aria-label={zoomed ? 'Fit to window' : 'Zoom in'}
            title={zoomed ? 'Fit to window' : 'Zoom in'}
            onClick={() => {
              setZoomed(!zoomed)
              if (!zoomed) detail.current?.focus({ preventScroll: true })
            }}
          >
            {zoomed ? <ZoomOut size={20} /> : <ZoomIn size={20} />}
          </button>
          <button
            className="icon-btn"
            onClick={() => dialog.current?.close()}
            aria-label="Close preview"
          >
            <X />
          </button>
        </div>
        <div
          ref={detail}
          className="full-image"
          data-zoomed={zoomed}
          role="region"
          aria-label="Screen detail"
          aria-describedby={zoomed ? hint + '-pan' : undefined}
          tabIndex={0}
          onPointerDown={(event) => {
            if (zoomed && event.pointerType === 'mouse' && event.button === 0) {
              event.currentTarget.setPointerCapture(event.pointerId)
            }
          }}
          onPointerMove={(event) => {
            if (
              event.pointerType === 'mouse' &&
              event.currentTarget.hasPointerCapture(event.pointerId)
            ) {
              event.currentTarget.scrollBy(-event.movementX, -event.movementY)
            }
          }}
        >
          <span id={hint + '-pan'} hidden>
            Drag or use the arrow keys to pan.
          </span>
          <Image
            src={current.src}
            alt={current.description}
            draggable={false}
            width={current.width}
            height={current.height}
            unoptimized
          />
        </div>
      </dialog>
    </figure>
  )
}
