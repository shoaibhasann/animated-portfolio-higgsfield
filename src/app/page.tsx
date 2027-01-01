import Image from 'next/image'
import { Bars } from './bars'
import { Contact } from './parts'
import { RollLink } from './roll-link'
import { TinString } from './tin-string'
import { DESCRIPTION, EMAIL, LINKS, SITE_URL, WHATSAPP } from './site'

const SERVICES = [
  {
    name: 'A website built for Google',
    text: 'Fast pages in Next.js, with the titles, schema and sitemap done before launch. Enquiries reach your email and you can see where each visitor came from.',
  },
  {
    name: 'SEO fixes in the code',
    text: 'For a Next.js or React site that does not show up in search. I find what is blocking it and fix it in your code.',
  },
  {
    name: 'Lead automation with n8n',
    text: 'Leads from WhatsApp and Meta ads land in one place, so nobody on your team copies them by hand.',
  },
  {
    name: 'A CRM, store or web app',
    text: 'Logins, payments and an admin panel, made to fit how your business already works.',
  },
]

// Only tools used in the client projects, or sold as a service above.
const SKILLS = [
  { name: 'Websites', tools: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
  { name: 'Data and logins', tools: ['PostgreSQL', 'Prisma', 'MongoDB', 'Better Auth'] },
  { name: 'Search', tools: ['Technical SEO', 'Schema markup', 'Google Search Console'] },
  { name: 'Leads and payments', tools: ['n8n', 'WhatsApp', 'Meta lead ads', 'Razorpay'] },
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Shoaib Ansari',
  jobTitle: 'Freelance Next.js developer',
  description: DESCRIPTION,
  url: SITE_URL,
  image: `${SITE_URL}/portrait.webp`,
  address: { '@type': 'PostalAddress', addressLocality: 'Delhi', addressCountry: 'IN' },
  knowsAbout: SKILLS.flatMap((skill) => skill.tools),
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
        <header className="wrap flex h-16 items-center lg:absolute lg:inset-x-0 lg:top-0 lg:z-10 lg:h-20">
          <nav aria-label="Page" className="flex w-full gap-5 text-small font-medium sm:gap-8">
            <RollLink href="#work" text="Work" />
            <RollLink href="#services" text="Services" />
            <RollLink href="#about" text="About" />
            <RollLink className="ml-auto" href="#contact" text="Contact" />
          </nav>
        </header>

        <main>
          <section className="hero relative overflow-x-clip lg:flex lg:items-end">
            <h1 className="hero-name flex justify-center gap-[0.2em] pt-3 text-name font-semibold tracking-[-0.05em] whitespace-nowrap lg:gap-0 lg:pt-0">
              <span className="enter-name lg:text-right [--from:40%]"><span className="shine shine-load">Shoaib</span></span>{' '}
              <span className="enter-name [--from:-40%] lg:col-start-3"><span className="shine shine-load">Ansari</span></span>
            </h1>
            <div className="portrait relative mx-auto -mt-[12.5vw] sm:-mt-[8vw] w-full max-w-[36rem] lg:mt-0 lg:mr-0 lg:max-w-none">
              <Image
                src="/portrait.webp"
                alt="Illustrated portrait of Shoaib Ansari"
                fill
                preload
                fetchPriority="high"
                sizes="(min-width: 1024px) 58vw, (min-width: 576px) 576px, 100vw"
              />
            </div>
            <div className="wrap relative grid gap-6 pt-5 pb-16 lg:grid-cols-[13rem_auto] lg:items-end lg:justify-between lg:pt-0 lg:pb-12 xl:grid-cols-[15.5rem_auto]">
              <p className="enter text-title font-medium [--i:3]">
                I build websites that people find on Google, and the lead systems behind them.
              </p>
              <div className="enter flex flex-col gap-4 [--i:4]">
                <p className="text-muted max-xl:order-last">Freelance Next.js developer, Delhi</p>
                <div className="flex flex-wrap gap-3">
                  <a href={`mailto:${EMAIL}`} className="button bg-accent text-on-accent hover:bg-accent-press">
                    Email me
                  </a>
                  <a href={WHATSAPP.href} className="button border border-line bg-ground hover:border-ink">
                    WhatsApp me
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section id="work" className="work relative bg-surface">
            <div aria-hidden="true" className="risers">
              {Array.from({ length: 8 }, (_, index) => <span key={index} />)}
            </div>
            <div className="wrap py-16 lg:py-28">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-baseline lg:justify-between">
              <h2 className="text-heading font-semibold tracking-tight">Six client projects</h2>
              <p className="text-muted">Click numbers are from Google Search Console.</p>
            </div>
            <Bars />
            </div>
          </section>

          <section id="services" className="machine bg-ground">
            <div className="machine-stage">
              <h2 className="wrap text-heading font-semibold tracking-tight">What you can hire me for</h2>
              <div className="machine-window">
                <ul className="machine-track">
                  {SERVICES.map((service, index) => (
                    <li key={service.name}>
                      <Image
                        src={`/art/machine-${index + 1}.webp`}
                        alt=""
                        width={1400}
                        height={1400}
                        sizes="(min-width: 768px) 60vh, 100vw"
                        // Lazy pictures arrive too late: the belt brings them in from the side.
                        loading="eager"
                        fetchPriority="low"
                        className="h-auto w-full"
                      />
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

          <section id="about" className="bar-coral overflow-clip bg-ground pt-16 pb-20 text-ink lg:pt-28 lg:pb-32">
            <h2 className="loud wrap"><span className="shine shine-scroll">You talk to the person writing the code</span></h2>
            <div className="phones relative mt-10 lg:mt-10">
              <Image src="/art/can-left.webp" alt="" width={1010} height={1000} sizes="(min-width: 768px) 36vw, 44vw" className="absolute top-0 left-0 h-auto w-[44%] md:w-[36%]" />
              <Image src="/art/can-right.webp" alt="" width={1010} height={1000} sizes="(min-width: 768px) 36vw, 44vw" className="absolute top-[22vw] right-0 h-auto w-[44%] md:top-0 md:w-[36%]" />
              <TinString box="0 0 1000 660" from={[425, 122]} to={[596, 345]} className="md:hidden" />
              <TinString box="0 0 1000 356" from={[348, 100]} to={[669, 102]} className="max-md:hidden" />
              <div className="phones-text grid gap-6 text-title font-medium">
                <p>
                  I have finished more than 10 paid projects for clinics, shops, manufacturers and education companies. Six
                  of those clients pay me every month to keep improving their sites.
                </p>
                <p>While I work on yours, I send you an update every two days.</p>
              </div>
            </div>
            <div className="wrap mt-16 lg:mt-24">
              <h3 className="text-title font-semibold">What I work with</h3>
              <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-6 lg:grid-cols-4">
                {SKILLS.map((skill) => (
                  <div key={skill.name}>
                    <dt className="text-small font-semibold">{skill.name}</dt>
                    {skill.tools.map((tool) => (
                      <dd key={tool} className="mt-1">{tool}</dd>
                    ))}
                  </div>
                ))}
              </dl>
            </div>
          </section>
        </main>
      </div>

      <Contact />
    </>
  )
}
