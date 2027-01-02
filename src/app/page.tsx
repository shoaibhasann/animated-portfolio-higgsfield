import Image from 'next/image'
import { Bars } from './bars'
import { Comic } from './comic'
import { INTRO } from './intro'
import { Contact } from './parts'
import { RollLink } from './roll-link'
import { SKILLS } from './skills'
import { TinString } from './tin-string'
import { DESCRIPTION, EMAIL, LINKS, SITE_URL, WHATSAPP } from './site'

const SERVICES = [
  {
    art: 'website',
    name: 'A website Google can find',
    text: 'Built in Next.js, with the titles, schema and sitemap done before launch. Every enquiry reaches your email, and you can see where each visitor came from.',
  },
  {
    art: 'search',
    name: 'SEO fixed in the code',
    text: 'Your Next.js or React site is live, but people do not find it in search. I look for what is blocking it, then fix it in your code myself.',
  },
  {
    art: 'app',
    name: 'One app for Android and iPhone',
    text: 'I write it once in React Native and it runs on both. It can use the same logins and the same data as your website.',
  },
  {
    art: 'agent',
    name: 'An AI agent for the daily questions',
    text: 'It answers what people ask your team again and again, sorts enquiries or fills in records from your own data. You decide what it does alone and what a person approves first.',
  },
  {
    art: 'flow',
    name: 'Every lead in one place',
    text: 'I connect WhatsApp and your Meta ads with n8n. New leads arrive in one list, and your sales team stops copying them by hand.',
  },
  {
    art: 'crm',
    name: 'A CRM, store or web app of your own',
    text: 'It has logins, payments and an admin panel, and it follows the way your company already works.',
  },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Shoaib Ansari',
  jobTitle: 'Full-stack developer and AI builder',
  description: DESCRIPTION,
  url: SITE_URL,
  image: `${SITE_URL}/shoaib-ansari.webp`,
  address: { '@type': 'PostalAddress', addressLocality: 'Delhi', addressCountry: 'IN' },
  knowsAbout: SKILLS.map((skill) => skill.name),
  sameAs: LINKS.map((link) => link.href),
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a href="#work" className="button sr-only bg-accent text-on-accent focus:not-sr-only focus:px-5 focus:py-3 focus:fixed focus:top-3 focus:left-3 focus:z-20">
        Skip to the work
      </a>

      <div className="relative">
        <div aria-hidden="true" className="intro-sheets">
          <span />
          <span />
          <span />
        </div>
        <header className="wrap flex h-16 items-center lg:absolute lg:inset-x-0 lg:top-0 lg:z-10 lg:h-20">
          <nav aria-label="Page" className="flex w-full gap-5 text-small font-semibold sm:gap-8">
            <RollLink href="#work" text="Work" />
            <RollLink href="#services" text="Services" />
            <RollLink href="#about" text="About" />
            <RollLink className="ml-auto" href="#contact" text="Contact" />
          </nav>
        </header>

        <main>
          <section className="hero relative overflow-x-clip lg:flex lg:items-end">
            <h1 className="hero-name wrap flex justify-between pt-3 font-semibold tracking-[-0.05em] whitespace-nowrap lg:pt-0">
              <span className="enter-name"><span className="shine shine-loop">Shoaib</span></span>{' '}
              <span className="enter-name"><span className="shine shine-loop">Ansari</span></span>
            </h1>
            <script dangerouslySetInnerHTML={{ __html: INTRO }} />
            <div className="portrait relative mx-auto -mt-[12.5vw] sm:-mt-[8vw] w-full max-w-[36rem] lg:mt-0 lg:mr-0 lg:max-w-none">
              <Image
                src="/shoaib-ansari.webp"
                alt="Illustrated portrait of Shoaib Ansari"
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 58vw, (min-width: 576px) 576px, 100vw"
              />
            </div>
            <div className="wrap relative flex flex-col gap-7 pt-5 pb-16 sm:flex-row sm:items-end sm:justify-between lg:pt-0 lg:pb-12">
              <p className="hero-line font-semibold tracking-tight whitespace-nowrap">
                Full-stack <br className="max-lg:hidden" />
                developer <br className="lg:hidden" />
                and <br className="max-lg:hidden" />
                AI builder
              </p>
              <div className="grid grid-cols-2 gap-3 sm:flex">
                <a href={`mailto:${EMAIL}`} className="button bg-accent text-on-accent hover:bg-accent-press">
                  Email me
                </a>
                <a href={WHATSAPP.href} className="button button-metal">
                  WhatsApp me
                </a>
              </div>
            </div>
          </section>

          <section id="work" className="work relative bg-surface">
            <div aria-hidden="true" className="risers">
              {Array.from({ length: 8 }, (_, index) => <span key={index} />)}
            </div>
            <div className="wrap py-16 lg:py-28">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-baseline lg:justify-between">
              <h2 className="text-heading font-semibold tracking-tight"><span className="shine shine-loop">Six projects, all live</span></h2>
              <p className="text-muted">I built each one for a client. Click numbers are from Google Search Console.</p>
            </div>
            <Bars />
            </div>
          </section>

          <section id="services" className="machine bg-ground">
            <div className="machine-stage">
              <h2 className="wrap text-heading font-semibold tracking-tight"><span className="shine shine-loop">What I build for companies</span></h2>
              <div className="machine-window">
                <ul className="machine-track">
                  {SERVICES.map((service) => (
                    <li key={service.name}>
                      <Image
                        src={`/art/service-${service.art}.webp`}
                        alt=""
                        width={1400}
                        height={1120}
                        sizes="(min-width: 768px) 60vh, 100vw"
                        // Lazy pictures arrive too late: the rail brings them in from the side.
                        loading="eager"
                        fetchPriority="low"
                        className="h-auto w-full"
                      />
                      <div aria-hidden="true" className="rail" />
                      <div className="machine-text">
                        <h3 className="machine-name font-semibold tracking-tight">{service.name}</h3>
                        <p className="mt-3 max-w-[30rem] text-muted">{service.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <svg viewBox="0 0 100 100" aria-hidden="true" className="ball">
                  <circle cx="50" cy="50" r="46" className="fill-accent stroke-ground" strokeWidth="5" />
                  <path d="M50 6 C92 34 8 66 50 94" className="ball-seam fill-none stroke-ground" strokeWidth="5" />
                  <path d="M22 38 Q28 23 42 19" className="fill-none stroke-sand" strokeWidth="6" strokeLinecap="round" />
                </svg>
                <div aria-hidden="true" className="flood" />
              </div>
              <div aria-hidden="true" className="doors" />
            </div>
          </section>

          <Comic />

          <section id="about" className="bar-coral overflow-clip bg-ground pt-16 pb-20 text-ink lg:pt-28 lg:pb-32">
            <h2 className="loud wrap"><span className="shine shine-loop">A direct line to your developer</span></h2>
            <div className="phones relative mt-10 lg:mt-10">
              <Image src="/art/can-left.webp" alt="" width={1010} height={1000} sizes="(min-width: 768px) 36vw, 44vw" className="absolute top-0 left-0 h-auto w-[44%] md:w-[36%]" />
              <Image src="/art/can-right.webp" alt="" width={1010} height={1000} sizes="(min-width: 768px) 36vw, 44vw" className="absolute top-[22vw] right-0 h-auto w-[44%] md:top-0 md:w-[36%]" />
              <TinString box="0 0 1000 660" from={[425, 122]} to={[596, 345]} className="md:hidden" />
              <TinString box="0 0 1000 356" from={[348, 100]} to={[669, 102]} className="max-md:hidden" />
              <div className="phones-text grid gap-6 text-title">
                <p>
                  No account manager sits in between: I take the call and I write the code. I have finished more than 10 paid projects in healthcare, manufacturing, retail and education. Six of those companies still work with me every month.
                </p>
              </div>
            </div>
            <div className="wrap mt-16 lg:mt-24">
              <h3 className="text-heading font-semibold tracking-tight">The tools I build with</h3>
              <ul className="keyboard mt-8 lg:mt-12">
                {SKILLS.map((skill) => (
                  <li key={skill.name} className="key">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      {skill.phone && <path d="M7.500 0h9A3 3 0 0 1 19.500 3v18a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3V3a3 3 0 0 1 3-3zm0 1.700A1.300 1.300 0 0 0 6.200 3v18c0 .7.6 1.300 1.300 1.300h9c.7 0 1.300-.6 1.300-1.300V3c0-.7-.6-1.300-1.300-1.300zM10.500 19.300h3v1.200h-3z" />}
                      <path d={skill.logo} transform={skill.phone && 'translate(7.200 5.700) scale(0.4)'} />
                    </svg>
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </main>
      </div>

      <Contact />
    </>
  )
}
