import { About } from '@/components/About'
import { Hero } from '@/components/Hero'
import { Gallery } from '@/components/Gallery'
import Playground from '@/components/Playground'
import { profile } from '@/data/profile'
import { siteUrl } from '@/data/site'

export const metadata = { alternates: { canonical: '/' } }

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: siteUrl.href,
  image: new URL(profile.photo, siteUrl).href,
  alternateName: [profile.fullName, profile.nickname, profile.handle],
  description: profile.role,
  sameAs: [
    profile.links.GitHub,
    profile.links.LinkedIn,
    profile.links.Instagram,
    profile.links.Facebook,
  ],
  homeLocation: { '@type': 'Place', name: profile.location },
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }}
      />
      <Hero />
      <Gallery />
      <About />
      <Playground />
    </>
  )
}
