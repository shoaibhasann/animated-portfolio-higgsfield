import type { Metadata, Viewport } from 'next'
import Image from 'next/image'
import { Contact, IPhone, MacBook } from '../../parts'
import { RollLink } from '../../roll-link'
import { SITE_URL } from '../../site'
import { WaterChart } from './water-chart'
import { WEEKS } from './weeks'

const TITLE = 'Rise Chemical: from 108 to 195 Google clicks in four weeks'
const DESCRIPTION =
  'How I built risechemicalindia.com, the dosing guide that gets more Google clicks than any other page on it, and an enquiry form that takes four answers.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/work/rise-chemical' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/work/rise-chemical', siteName: 'Shoaib Ansari', type: 'article' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export const viewport: Viewport = { themeColor: '#eb5939' }

const FACTS = [
  ['Started', 'February 2026'],
  ['My work', 'Website, SEO, buying guides'],
  ['Built with', 'Next.js'],
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Shoaib Ansari', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Rise Chemical', item: `${SITE_URL}/work/rise-chemical` },
  ],
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a href="#main" className="button sr-only bg-accent text-on-accent focus:not-sr-only focus:px-5 focus:py-3 focus:fixed focus:top-3 focus:left-3 focus:z-20">
        Skip to the project
      </a>

      <div className="bar-coral bg-ground text-ink">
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
        <section className="river bar-coral bg-ground text-ink">
          <div className="wrap relative z-1 pt-6 lg:pt-10">
            <h1 className="case-name -ml-[0.04em] font-semibold tracking-[-0.05em]">
              <span className="shine shine-load">Rise Chemical</span>
            </h1>
            <p className="mt-6 max-w-[32rem] text-title font-medium lg:mt-8">
              A Delhi company that makes ferric alum and sells water treatment chemicals in bulk. I built its website and wrote the
              guides its buyers look for on Google.
            </p>
            <a href="https://risechemicalindia.com" className="button mt-6 bg-ink text-ground">
              Visit risechemicalindia.com
            </a>
          </div>
          <Image
            src="/work/card-rise.webp"
            alt="Drawing of a hand pouring powder from a glass bottle into dark water, which runs clear further on"
            width={2400}
            height={1013}
            preload
            fetchPriority="high"
            sizes="(min-width: 768px) 109vw, 190vw"
            className="river-art"
          />
        </section>

        <section className="bar-coral overflow-clip bg-ground text-ink">
          <div className="wrap grid gap-3 pt-12 lg:grid-cols-2 lg:gap-12 lg:pt-24">
            <h2 className="text-title font-semibold">Google clicks each week</h2>
            <p className="max-w-[36rem] lg:justify-self-end">
              People who buy for a water plant search for a dose, a grade or a supplier near them. I kept adding pages that answer
              those searches.
            </p>
          </div>
          <figure className="mt-8 lg:mt-12">
            <WaterChart data={WEEKS} />
            {/* The wrapper hides it: Firefox still shows the caption of a hidden table. */}
            <div className="sr-only">
              <table>
                <caption>Google clicks each week</caption>
                <thead>
                  <tr><th scope="col">Week</th><th scope="col">Clicks</th></tr>
                </thead>
                <tbody>
                  {WEEKS.map((week) => (
                    <tr key={week.name}><th scope="row">{week.name}</th><td>{week.clicks}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <figcaption className="water-sums sand relative bg-ground text-ink">
              <p className="max-w-[26rem] text-small text-muted">
                From Google Search Console, 28 September to 27 December 2026. The best week brought 56 clicks. The week of
                Christmas fell to 32.
              </p>
              <p>
                <span className="bar-name water-sum">108</span>
                <span className="mt-2 block text-small">2 to 29 November</span>
              </p>
              <p>
                <span className="bar-name water-sum">195</span>
                <span className="mt-2 block text-small">30 November to 27 December</span>
              </p>
            </figcaption>
          </figure>
        </section>

        <section className="sand bg-ground text-ink">
          <div className="wrap py-16 lg:py-28">
            <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-12">
              <h2 className="loud max-w-[10em]">32 pages, and eight of them are guides</h2>
              <p className="max-w-[30rem] lg:justify-self-end">
                There are also ten product pages, and a page each for Delhi and seven states.
              </p>
            </div>
            <div className="relative mt-10 lg:mt-16">
              <MacBook
                src="/work/rise.webp"
                alt="Home page of risechemicalindia.com with a water treatment plant"
                sizes="(min-width: 1344px) 1060px, 80vw"
              />
              <IPhone
                src="/work/rise-phone.webp"
                alt="The same home page on a phone"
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

        <section className="lamp overflow-x-clip">
          <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:py-28">
            <div className="lg:order-2">
              <h2 className="loud">One guide brought 113 clicks</h2>
              <p className="mt-6 max-w-[32rem]">
                People ask Google how much sodium hypochlorite goes into a litre of water. This guide opens with a short answer, then
                shows the formula, worked out for a plant that treats 10 million litres a day. Its figures link to their sources.
              </p>
              <p className="mt-4 max-w-[32rem] text-small text-muted">
                No other page on the site gets more clicks from Google. The whole site had 396 in the same 13 weeks.
              </p>
              <a
                href="https://risechemicalindia.com/guides/sodium-hypochlorite-dosing"
                className="button mt-6 border border-line hover:border-ink"
              >
                Open the dosing guide
              </a>
            </div>
            <MacBook
              src="/work/rise-guide.webp"
              alt="The dose formula in the sodium hypochlorite guide, worked out for a 10 MLD plant"
              sizes="(min-width: 1024px) 860px, 130vw"
              className="bleed-left"
            />
          </div>
        </section>

        <section className="bar-coral overflow-clip bg-ground text-ink">
          <div className="wrap grid gap-10 pt-16 md:grid-cols-[1.4fr_1fr] md:gap-16 lg:pt-28">
            <div className="md:self-center md:pb-16 lg:pb-28">
              <h2 className="loud">A calculator that leads to a quote</h2>
              <p className="mt-6 max-w-[34rem]">
                A buyer enters how much water the plant treats and the dose. The page works out the kilos per day, the tonnes per
                month and how long the smallest order will last. The button under the result opens the enquiry form with ferric alum
                already chosen.
              </p>
              <a href="https://risechemicalindia.com/products/ferric-alum" className="button mt-6 bg-ink text-ground">
                Try it on the ferric alum page
              </a>
            </div>
            <IPhone
              src="/work/rise-calculator-phone.webp"
              alt="Ferric alum calculator on a phone, showing 200 kg a day for the example plant"
              sizes="(min-width: 768px) 360px, 72vw"
              bar="bg-screen text-device"
              className="-mb-24 w-[78%] max-w-[23rem] justify-self-center md:w-full md:justify-self-end"
            />
          </div>
        </section>

        <section className="bar-dark relative bg-ground text-ink">
          <div className="wrap grid gap-6 py-16 lg:grid-cols-2 lg:items-end lg:gap-12 lg:py-28">
            <h2 className="loud">The old form had eleven fields. Now it asks four things</h2>
            <div className="max-w-[34rem] lg:justify-self-end">
              <p className="text-title font-medium">One question at a time: name, product, quantity, phone.</p>
              <p className="mt-4 text-muted">
                Email, company and city come after that, and the buyer can skip them. Export buyers can switch the product pages and
                the form to Arabic.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Contact />
    </>
  )
}
