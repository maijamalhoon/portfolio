'use client'
export default function ErrorBoundary({ reset }: { reset: () => void }) {
  return (
    <section className="wrap empty-page">
      <h1 className="display">That broke</h1>
      <p>A part of this page didn’t load. Trying again usually fixes it.</p>
      <button className="btn" onClick={reset}>
        Try again
      </button>
    </section>
  )
}
