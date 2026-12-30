import type { ReactNode } from 'react'

export function Burst() {
  return (
    <svg
      className="burst"
      width="44"
      height="44"
      viewBox="0 0 50 50"
      aria-hidden="true"
      fill="currentColor"
    >
      <path d="m22 1 6-1 .2 17L40 5l4 4-11.5 12.3L50 20l-.2 6.3-16 .8L46 38l-4.4 4.6L29 31l1.5 17.7-6.6.8-1.2-17L11 46l-4.9-4.3L18 28 1 30 0 24l17-2L3.7 11.4 8.2 6 23 18.5z" />
    </svg>
  )
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="section-title">
      <Burst />
      {children}
    </h2>
  )
}
export function Underline() {
  return (
    <svg
      aria-hidden="true"
      className="underline"
      preserveAspectRatio="none"
      viewBox="0 0 282 19"
      fill="currentColor"
    >
      <path d="M1 12C75-1 199-4 279 8l-8 .2 9 1.5c-83-6-192-2-269 6l4-1-12 1.5 3-2.3-6 .7z" />
      <path d="M50 17Q172 1 278 11L270 12Q178 7 50 18z" />
    </svg>
  )
}
export function Signature() {
  return (
    <svg
      aria-hidden="true"
      className="signature"
      width="120"
      height="54"
      viewBox="0 0 131 60"
      fill="currentColor"
    >
      <g transform="rotate(-6 64 28)">
        <path d="M13 12C20 9 38 4 53 5c5 1 4 6 1 6-6 0-9 .5-14 1C33 32 24 53 11 53-1 53-1 39 6 36c2-1 4 1 3 3-3 7-1 9 3 8 7-3 15-19 20-34l-14 4c-5 1-8-3-5-5Z" />
        <path
          fillRule="evenodd"
          d="M47 23c-5-4-13 4-16 11-3 9 2 14 12 5-.4 7 9 5 16-5l-2-3c-11 11-7 2-4-5 1-4-3-6-6-3Zm-2 4c-2 5-6 9-8 9 0-3 5-10 8-9Z"
        />
        <path d="M58 21c3-3 6-1 5 3l-2 5c9-11 17-12 12 0 13-14 17-8 14-2-5 10-5 12 5 4l2 3c-9 11-21 12-14-5-7 6-8 13-12 13s-2-7 0-14C59 37 59 44 54 42c-3-2 2-14 4-21Z" />
        <path
          fillRule="evenodd"
          d="M102 23c-5-5-14 4-16 11-3 9 3 13 12 5-1 7 9 5 16-5l-2-3c-11 11-8 2-4-6 1-3-4-5-6-2Zm-2 4c-3 6-6 9-8 9 1-4 5-10 8-9Z"
        />
        <path d="M120 9c3-6 8-3 7 1-2.5 9-12 19-13 26 2 1 5-2 6-3 2-2 4 0 2 3-5 8-17 10-14-3 1.2-5.4 7.4-17 12-24Z" />
        <path d="M25 51c27-6 72-7 85-3l-2 1c-31-1-59 1-79 6Z" />
        <circle cx="126" cy="40" r="4.5" className="accent-fill" />
      </g>
    </svg>
  )
}
