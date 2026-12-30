'use client'
import { useId, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, Expand, X, ZoomIn, ZoomOut } from 'lucide-react'
import type { GalleryInfo } from '@/data/previews'

export function Screens({ gallery }: { gallery: GalleryInfo }) {
  const { caption, screens, width, height } = gallery
  const [index, setIndex] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const hint = useId()
  const picker = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const detail = useRef<HTMLDivElement>(null)
  const current = screens[index]
  const multiple = screens.length > 1
  const count = multiple && (
    <span className="screen-count">
      {index + 1} / {screens.length}
    </span>
  )

  function select(i: number) {
    const next = (i + screens.length) % screens.length
    setIndex(next)
    setZoomed(false)
    if (picker.current?.contains(document.activeElement)) {
      picker.current.querySelectorAll('button')[next]?.focus({ preventScroll: true })
    }
  }

  function navigation(thumbnails: boolean) {
    if (!multiple) return null
    return (
      <div className="carousel-controls">
        <button className="icon-btn" aria-label="Previous screen" onClick={() => select(index - 1)}>
          <ArrowLeft size={20} />
        </button>
        {thumbnails ? (
          <div
            ref={picker}
            className="screen-picker"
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
                title={screen.description}
                aria-pressed={i === index}
                tabIndex={i === index ? 0 : -1}
                onClick={() => select(i)}
              >
                <Image src={screen.src} alt="" width={width} height={height} unoptimized />
              </button>
            ))}
          </div>
        ) : (
          count
        )}
        <button className="icon-btn" aria-label="Next screen" onClick={() => select(index + 1)}>
          <ArrowRight size={20} />
        </button>
      </div>
    )
  }

  return (
    <figure
      className="screens"
      onKeyDown={(e) => {
        if (!multiple || e.altKey || e.ctrlKey || e.metaKey) return
        // Leave native keyboard scrolling available when inspecting a zoomed image.
        if (zoomed && e.target === detail.current) return
        if (e.key === 'ArrowLeft') select(index - 1)
        else if (e.key === 'ArrowRight') select(index + 1)
        else if (e.key === 'Home') select(0)
        else if (e.key === 'End') select(screens.length - 1)
        else return
        e.preventDefault()
      }}
    >
      <div className="screen-stage">
        <button
          className="preview-image"
          aria-haspopup="dialog"
          onClick={(e) => {
            e.currentTarget.focus({ preventScroll: true })
            dialog.current?.showModal()
          }}
          aria-label={'Enlarge screen — ' + current.description}
        >
          <Image
            key={current.src}
            src={current.src}
            alt={current.description}
            loading="eager"
            width={width}
            height={height}
            unoptimized
          />
          <span className="icon-btn">
            <Expand size={19} />
          </span>
        </button>
        {navigation(true)}
      </div>
      <dialog ref={dialog} aria-label="Enlarged project screens" onClose={() => setZoomed(false)}>
        <div className="dialog-tools">
          {navigation(false)}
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
            width={width}
            height={height}
            unoptimized
          />
        </div>
      </dialog>
      <figcaption className="spread" aria-live="polite" aria-atomic="true">
        <div>
          <strong>{current.description}</strong>
          <p>{caption}</p>
        </div>
        {count}
      </figcaption>
    </figure>
  )
}
