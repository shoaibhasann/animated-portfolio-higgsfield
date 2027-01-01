import type { Metadata } from 'next'
import { Contact, Shot } from '../../parts'
import { RollLink } from '../../roll-link'
import { SITE_URL } from '../../site'
import { ClicksChart } from '../clicks-chart'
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

const FACTS = [
  ['Started', 'February 2026'],
  ['My work', 'Website, SEO, buying guides'],
  ['Built with', 'Next.js'],
  ['Size today', '32 pages'],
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

      <header className="wrap flex h-16 items-center lg:h-20">
        <nav aria-label="Page" className="flex w-full gap-5 text-small font-medium sm:gap-8">
          <RollLink href="/" text="Shoaib Ansari" />
          <RollLink className="ml-auto" href="/#work" text="Work" />
          <RollLink href="#contact" text="Contact" />
        </nav>
      </header>

      <main id="main">
        <section className="wrap pt-8 lg:pt-20">
          <h1 className="case-name enter -ml-[0.04em] font-semibold tracking-[-0.05em]"><span className="shine shine-load">Rise Chemical</span></h1>
          <div className="mt-6 grid gap-10 lg:mt-12 lg:grid-cols-2 lg:gap-12">
            <div className="enter [--i:1]">
              <p className="max-w-[34rem] text-title font-medium">
                A Delhi company that makes ferric alum and sells water treatment chemicals in bulk. I built its website and wrote
                the guides its buyers look for on Google.
              </p>
              <a href="https://risechemicalindia.com" className="button mt-6 border border-line hover:border-ink">
                Visit risechemicalindia.com
              </a>
            </div>
            <dl className="enter grid grid-cols-2 content-start gap-x-6 gap-y-6 [--i:2] lg:max-w-[32rem] lg:justify-self-end">
              {FACTS.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-small text-muted">{label}</dt>
                  <dd className="mt-1 font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-12 lg:mt-20">
            <Shot
              lead
              stage="bg-accent"
              sizes="(min-width: 1344px) 1035px, 80vw"
              project={{
                image: '/work/rise.webp',
                phone: '/work/rise-phone.webp',
                alt: 'Home page of risechemicalindia.com with a water treatment plant',
              }}
            />
          </div>
        </section>

        <section className="wrap py-20 lg:py-36">
          <div className="grid gap-4 lg:grid-cols-2 lg:gap-12">
            <h2 className="text-heading font-semibold tracking-tight">108 Google clicks in four weeks, 195 in the next four</h2>
            <p className="max-w-[36rem] lg:justify-self-end">
              People who buy for a water plant search for a dose, a grade or a supplier near them. The site now has eight guides,
              ten product pages, and a page each for Delhi and seven states. The best week brought 56 clicks. The week of
              Christmas fell to 32.
            </p>
          </div>
          <figure className="mt-10 lg:mt-20">
            <ClicksChart data={WEEKS} />
            <table className="sr-only">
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
            <figcaption className="mt-4 text-small text-muted">
              Clicks from Google each week, 28 September to 27 December 2026, from Search Console. The two four-week periods start
              on 2 and 30 November.
            </figcaption>
          </figure>
        </section>

        <section className="wrap grid items-center gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <Shot
            stage="bg-surface"
            sizes="(min-width: 1024px) 660px, 80vw"
            project={{ image: '/work/rise-guide.webp', alt: 'The dose formula in the sodium hypochlorite guide, worked out for a 10 MLD plant' }}
          />
          <div className="max-w-[36rem]">
            <h2 className="text-heading font-semibold tracking-tight">One guide brought 113 of 396 clicks</h2>
            <p className="mt-4">
              People ask Google how much sodium hypochlorite goes into a litre of water. This guide opens with a short answer, then
              shows the formula, worked out for a plant that treats 10 million litres a day. Its figures link to their sources.
            </p>
            <p className="mt-4 text-small text-muted">
              No other page on the site gets more clicks from Google. Counted over the same 13 weeks as the chart.
            </p>
            <a href="https://risechemicalindia.com/guides/sodium-hypochlorite-dosing" className="tap mt-5 inline-block font-semibold underlined">
              Open the dosing guide
            </a>
          </div>
        </section>

        <section className="wrap grid items-center gap-8 pt-20 lg:grid-cols-[1fr_1.5fr] lg:gap-16 lg:pt-36">
          <div className="lg:order-2">
            <Shot
              stage="bg-sand"
              sizes="(min-width: 1024px) 660px, 80vw"
              project={{
                image: '/work/rise-calculator.webp',
                phone: '/work/rise-calculator-phone.webp',
                alt: 'Ferric alum calculator showing 200 kg a day for the example plant',
              }}
            />
          </div>
          <div className="max-w-[36rem]">
            <h2 className="text-heading font-semibold tracking-tight">A calculator that leads to a quote</h2>
            <p className="mt-4">
              A buyer enters how much water the plant treats and the dose. The page works out the kilos per day, the tonnes per
              month and how long the smallest order will last. The button under the result opens the enquiry form with ferric alum
              already chosen.
            </p>
            <a href="https://risechemicalindia.com/products/ferric-alum" className="tap mt-5 inline-block font-semibold underlined">
              Try it on the ferric alum page
            </a>
          </div>
        </section>

        <section className="recede wrap grid gap-4 py-20 lg:grid-cols-2 lg:gap-12 lg:py-40">
          <h2 className="text-heading font-semibold tracking-tight">Four answers and the enquiry is ready</h2>
          <div className="max-w-[36rem] lg:justify-self-end">
            <p className="text-title font-medium">
              The old form had eleven fields. The new one asks one question at a time: name, product, quantity, phone.
            </p>
            <p className="mt-4 text-muted">
              Email, company and city come after that, and the buyer can skip them. Export buyers can switch the product pages and the
              form to Arabic.
            </p>
          </div>
        </section>
      </main>

      <Contact />
    </>
  )
}
