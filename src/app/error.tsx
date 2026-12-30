'use client'
export default function ErrorBoundary({ reset }: { reset: () => void }) {
  return (
    <section className="wrap empty-page">
      <h1>
        Something went wrong<span className="accent">.</span>
      </h1>
      <p>Part of this page couldn’t load. Please try again.</p>
      <button className="btn" onClick={reset}>
        Try again
      </button>
    </section>
  )
}
