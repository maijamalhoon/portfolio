'use client'

import Image from 'next/image'
import { RotateCw } from 'lucide-react'
import { useState } from 'react'
import { profile } from '@/data/profile'

export function Portrait() {
  const [photo, setPhoto] = useState(false)
  return (
    <figure className={'hero-art' + (photo ? ' is-photo' : '')}>
      <Image
        className="portrait"
        src="/media/jamal.webp"
        alt="Ink portrait of Jamal Yaqoob at his laptop with coffee and a plant"
        aria-hidden={photo}
        preload
        width={1536}
        height={1024}
        quality={90}
        sizes="(max-width: 760px) 94vw, (max-width: 1510px) 47vw, 720px"
      />
      {photo && (
        <div className="photo-print">
          <Image
            src={profile.photo}
            alt="Jamal Yaqoob"
            width={460}
            height={460}
            quality={90}
            loading="eager"
          />
          <span>@{profile.handle}</span>
        </div>
      )}
      <button
        type="button"
        className="portrait-toggle"
        onClick={() => setPhoto(!photo)}
        aria-label={photo ? 'Show illustration' : 'Show Jamal’s photo'}
      >
        <span className="portrait-hint" aria-hidden="true">
          <RotateCw size={17} />
          {photo ? 'Sketch' : 'Photo'}
        </span>
      </button>
      <figcaption>
        <span>{photo ? 'That’s me!' : 'aka ' + profile.nickname}</span>
        <svg
          viewBox="0 0 102 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path pathLength="1" d="M95 6C100 42 61 47 69 26 76 7 97 57 8 46M19 37 6 46l13 11" />
        </svg>
      </figcaption>
    </figure>
  )
}
