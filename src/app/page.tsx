import { About } from '@/components/home/About'
import { Agents } from '@/components/home/Agents'
import { Hero } from '@/components/home/Hero'
import { Hire } from '@/components/home/Hire'
import { Services } from '@/components/home/Services'
import { Stack } from '@/components/home/Stack'
import { Work } from '@/components/home/Work'
import Playground from '@/components/Playground'
import { profile } from '@/data/profile'
import { siteUrl } from '@/data/site'
import './home.css'

export const metadata = { alternates: { canonical: '/' } }

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: siteUrl.href,
  image: new URL(profile.photo, siteUrl).href,
  alternateName: [profile.fullName, profile.nickname, profile.handle],
  description: profile.role,
  jobTitle: ['Accountant', 'Full-stack developer'],
  sameAs: [profile.links.GitHub, profile.links.LinkedIn, ...profile.alsoAt],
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
      <Work />
      <Services />
      <About />
      <Hire />
      <Stack />
      <Agents />
      <Playground />
    </>
  )
}
