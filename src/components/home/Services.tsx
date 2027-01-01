import { ArrowRight, MessageCircle } from 'lucide-react'
import Link from 'next/link'
import { whatsapp } from '@/data/contact'

const services = [
  {
    name: 'Payroll system',
    text: 'Attendance goes in, payslips and the bank sheet come out. Leave, lates and loans follow your own rules.',
    proof: { label: 'See PayPulse, in use for 200 employees', href: '/work/paypulse' },
    ask: 'Ask about payroll',
    message: 'Hi Jamal, I need a payroll system. ',
  },
  {
    name: 'Shop accounts',
    text: 'A sale is recorded in a few taps. Cash, credit and profit stay correct, and it works when the internet drops.',
    proof: { label: 'See Shop Pro', href: '/work/shop-pro' },
    ask: 'Ask about my shop',
    message: 'Hi Jamal, I need accounts for my shop. ',
  },
  {
    name: 'Business website',
    text: 'Your services and prices in one place, and orders that arrive on your WhatsApp.',
    proof: { label: 'See my print shop’s website', href: '/work/yaqoob-enterprises' },
    ask: 'Ask about a website',
    message: 'Hi Jamal, I need a website for my business. ',
  },
]

export function Services() {
  return (
    <section id="services" className="field-sky">
      <div className="wrap">
        <div className="stack-head">
          <h2 className="display" data-in="press">
            What I can build for you
          </h2>
          <p data-in="rise">
            I’m doing this for free right now. Tell me how you work today and what should be easier.
          </p>
        </div>
        <ul className="services">
          {services.map(({ name, text, proof, ask, message }) => (
            <li key={name} data-in="rise">
              <h3>{name}</h3>
              <div>
                <p>{text}</p>
                <Link className="text-link" href={proof.href}>
                  {proof.label} <ArrowRight size={17} />
                </Link>
              </div>
              <a className="btn" href={whatsapp(message)}>
                {ask} <MessageCircle size={19} />
              </a>
            </li>
          ))}
        </ul>
        <p className="services-more" data-in="rise">
          Something else in mind? <a href="#hire">Tell me about it</a>.
        </p>
      </div>
    </section>
  )
}
