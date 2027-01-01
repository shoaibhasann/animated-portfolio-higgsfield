import type { Metadata, Viewport } from 'next'
import Image from 'next/image'
import { Contact, IPhone, MacBook } from '../../parts'
import { RollLink } from '../../roll-link'
import { SITE_URL } from '../../site'
import { LEAST, MOST, WEEKS } from './weeks'

const TITLE = 'AJSMC: Google showed this hospital 24,272 times in December'
const DESCRIPTION =
  'How I built ajsmc.in for a hospital with 29 doctors in Egmore, Chennai: health guides checked by its doctors and a page for each of them.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/work/ajsmc' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/work/ajsmc', siteName: 'Shoaib Ansari', type: 'article' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export const viewport: Viewport = { themeColor: '#d8ccb8' }

const FACTS = [
  ['Started', 'July 2026'],
  ['My work', 'Website, health guides, search'],
  ['Built with', 'Next.js'],
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Shoaib Ansari', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'AJSMC', item: `${SITE_URL}/work/ajsmc` },
  ],
}

const count = (value: number) => value.toLocaleString('en-IN')

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a href="#main" className="button sr-only bg-accent text-on-accent focus:not-sr-only focus:px-5 focus:py-3 focus:fixed focus:top-3 focus:left-3 focus:z-20">
        Skip to the project
      </a>

      <div className="sand bg-ground text-ink">
        <header className="wrap flex h-16 items-center lg:h-20">
          <nav aria-label="Page" className="flex w-full gap-5 text-small font-medium sm:gap-8">
            <RollLink href="/" text="Shoaib Ansari" />
            <RollLink className="ml-auto" href="/#work" text="Work" />
            <RollLink href="#contact" text="Contact" />
          </nav>
        </header>
      </div>

      <main id="main">
        {/* The project card from the home page, opened to the full screen. */}
        <section className="sand overflow-clip bg-ground text-ink">
          <div className="case-top wrap grid gap-8 pt-6 md:grid-cols-[1fr_1fr] lg:pt-10">
            <div className="flex flex-col items-start gap-6 md:justify-between md:pb-12">
              <h1 className="case-name -ml-[0.04em] font-semibold tracking-[-0.05em]">
                <span className="shine shine-load">AJSMC</span>
              </h1>
              <div>
                <p className="max-w-[32rem] text-title font-medium">
                  AJ Subaitha Medical Centre is a hospital in Egmore, Chennai: 29 doctors and 12 departments under one roof. I
                  built its website and its library of health guides.
                </p>
                <a href="https://ajsmc.in" className="button mt-6 bg-ink text-ground">
                  Visit ajsmc.in
                </a>
              </div>
            </div>
            <Image
              src="/work/card-ajsmc.webp"
              alt="Drawing of a hand holding a red umbrella, with a heart, an eye, a kidney, a knee joint, baby shoes and a microscope hanging under it"
              width={1400}
              height={1541}
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 660px, (min-width: 768px) 50vw, 92vw"
              className="case-art"
            />
          </div>
        </section>

        <section className="bar-dark bg-ground text-ink">
          <div className="wrap grid gap-4 pt-16 pb-10 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-12 lg:pt-28 lg:pb-16">
            <h2 className="loud max-w-[11em]">Google showed it 24,272 times in December</h2>
            <p className="max-w-[30rem] lg:justify-self-end">
              Each thread is one week. The longer it hangs, the more often the hospital came up in a Google search. October was
              weak, with 8,894 for the month. Then it climbed back.
            </p>
          </div>
          <div className="sand bg-ground text-ink">
            <svg viewBox="0 0 700 100" preserveAspectRatio="none" aria-hidden="true" className="canopy relative z-1">
              <path d="M0 0H700V100Q650 52 600 100Q550 52 500 100Q450 52 400 100Q350 52 300 100Q250 52 200 100Q150 52 100 100Q50 52 0 100Z" />
            </svg>
            <figure className="wrap pb-16 lg:pb-28">
              <div className="threads px-2 lg:px-4" aria-hidden="true">
                {WEEKS.map(([week, shown], index) => (
                  <span
                    key={week}
                    data-top={shown === MOST || undefined}
                    style={{ '--long': `${(shown / MOST) * 100}%` } as React.CSSProperties}
                  >
                    {(index === 0 || shown === MOST || shown === LEAST) && <b>{count(shown)}</b>}
                  </span>
                ))}
              </div>
              <figcaption className="mt-20 max-w-[44rem] border-t border-line pt-4 text-small text-muted">
                19 weeks, from 20 August to 30 December 2026. December also brought 162 clicks. The numbers are from Google Search
                Console, read on 1&nbsp;January&nbsp;2027.
              </figcaption>
              {/* The wrapper hides it: a table itself cannot shrink below its text. */}
              <div className="sr-only">
                <table>
                  <caption>Times Google showed ajsmc.in, by week</caption>
                  <thead>
                    <tr><th scope="col">Week from</th><th scope="col">Times shown</th></tr>
                  </thead>
                  <tbody>
                    {WEEKS.map(([week, shown]) => (
                      <tr key={week}><th scope="row">{week}</th><td>{count(shown)}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </figure>
          </div>
        </section>

        <section className="lamp">
          <div className="wrap py-16 lg:py-28">
            <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-12">
              <h2 className="loud max-w-[10em]">From the eye to the knee</h2>
              <p className="max-w-[30rem] lg:justify-self-end">
                All 12 departments have a page in plain words: what they treat, when to come in and which doctor you would see.
              </p>
            </div>
            <div className="relative mt-10 lg:mt-16">
              <MacBook
                src="/work/ajsmc.webp"
                alt="The departments page of ajsmc.in with ophthalmology, dermatology and paediatrics"
                sizes="(min-width: 1344px) 1060px, 80vw"
              />
              <IPhone
                src="/work/ajsmc-phone.webp"
                alt="The hospital's home page on a phone with a Book Appointment button"
                sizes="(min-width: 1024px) 240px, 24vw"
                bar="bg-screen text-device"
                className="absolute right-[1%] -bottom-[5%] w-[24%] sm:w-[19%]"
              />
            </div>
            <dl className="mt-16 grid gap-6 sm:mt-10 sm:max-w-[62%] sm:grid-cols-3">
              {FACTS.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-small text-muted">{label}</dt>
                  <dd className="mt-1 font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="bar-coral overflow-x-clip bg-ground text-ink">
          <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-[1fr_1.35fr] lg:gap-16 lg:py-28">
            <div>
              <h2 className="loud">Parents came for the vaccine chart</h2>
              <p className="mt-6 max-w-[32rem]">
                The child vaccination guide got 206 Google clicks from August to December. The home page got 91. It is one of 18
                guides, and each one names the doctor who reviewed it.
              </p>
              <a href="https://ajsmc.in/blog/child-vaccination" className="button mt-6 bg-ink text-ground">
                Read the guide
              </a>
            </div>
            <MacBook
              src="/work/ajsmc-guide.webp"
              alt="The child vaccination guide with a short answer at the top"
              sizes="(min-width: 1024px) 860px, 130vw"
              className="bleed-right"
            />
          </div>
        </section>

        <section className="sand overflow-clip bg-ground text-ink">
          <div className="wrap grid gap-10 pt-16 md:grid-cols-[1.4fr_1fr] md:gap-16 lg:pt-28">
            <div className="md:self-center md:pb-16 lg:pb-28">
              <h2 className="loud">It tells you when to go elsewhere</h2>
              <p className="mt-6 max-w-[34rem]">
                AJSMC has no emergency department. The dengue guide says so before it explains anything else, and sends people
                with warning signs to a hospital that is open all night.
              </p>
              <p className="mt-4 max-w-[34rem]">
                I also took the words &ldquo;24-hour helpline&rdquo; off the site, because nobody could confirm that the phone is
                answered at night.
              </p>
            </div>
            <IPhone
              src="/work/ajsmc-care-phone.webp"
              alt="The dengue guide on a phone, telling readers to go to a hospital with 24-hour emergency care or call 108"
              sizes="(min-width: 768px) 360px, 72vw"
              bar="bg-screen text-device"
              className="-mb-24 w-[78%] max-w-[23rem] justify-self-center md:w-full md:justify-self-end"
            />
          </div>
        </section>

        <section className="bar-dark relative bg-ground text-ink">
          <div className="wrap grid gap-6 py-16 lg:grid-cols-2 lg:items-end lg:gap-12 lg:py-28">
            <h2 className="loud">Patients search for the doctor</h2>
            <div className="max-w-[34rem] lg:justify-self-end">
              <p className="text-title font-medium">
                So each of the 29 doctors has a page with their qualifications and department.
              </p>
              <p className="mt-4 text-muted">
                The chairman&rsquo;s page got 54 Google clicks from August to December, more than any department page.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Contact />
    </>
  )
}
