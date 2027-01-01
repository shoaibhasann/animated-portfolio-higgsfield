import type { Metadata } from 'next'
import Image from 'next/image'
import { Contact } from '../../parts'
import { RollLink } from '../../roll-link'
import { SITE_URL } from '../../site'
import { MONTHS } from './months'
import { TubeChart } from './tube-chart'

const TITLE = 'A J Trust: from 70 to 1,202 Google clicks a month'
const DESCRIPTION =
  'How I built russianmbbs.com, the pass-rate page that gets more Google clicks than any other on the site, and the panel that holds every enquiry.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/work/a-j-trust' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/work/a-j-trust', siteName: 'Shoaib Ansari', type: 'article' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

const FACTS = [
  ['Started', 'March 2026'],
  ['My work', 'Website, SEO, enquiry panel'],
  ['Built with', 'Next.js and Payload CMS'],
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Shoaib Ansari', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'A J Trust', item: `${SITE_URL}/work/a-j-trust` },
  ],
}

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
        <section className="sand bg-ground text-ink">
          <div className="case-top wrap grid gap-8 pt-6 pb-12 md:grid-cols-[1fr_1fr] lg:pt-10">
            <div className="flex flex-col items-start gap-6 md:justify-between">
              <h1 className="case-name -ml-[0.04em] font-semibold tracking-[-0.05em] whitespace-nowrap">
                <span className="shine shine-load">A J Trust</span>
              </h1>
              <div>
                <p className="max-w-[32rem] text-title font-medium">
                  A consultancy that helps Indian students study medicine abroad. I built its website, the system its team uses
                  to edit it, and the panel where every enquiry lands.
                </p>
                <a href="https://russianmbbs.com" className="button mt-6 bg-ink text-ground">
                  Visit russianmbbs.com
                </a>
              </div>
            </div>
            <Image
              src="/work/card-a-j-trust.webp"
              alt="Drawing of an open suitcase with a university building, medical books and a red stethoscope inside"
              width={1100}
              height={1227}
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 660px, (min-width: 768px) 50vw, 92vw"
              className="case-art"
            />
          </div>
        </section>

        <section className="sand bg-ground text-ink">
          <div className="wrap pt-8 pb-16 lg:pt-20 lg:pb-28">
            <div className="grid gap-3 lg:grid-cols-2 lg:gap-12">
              <h2 className="text-title font-semibold">Google clicks each month in 2026</h2>
              <p className="max-w-[36rem] lg:justify-self-end">
                I kept adding pages that each answer one question a student types into Google: what a university charges, which
                rules apply in a country, how its graduates do in the licence exam.
              </p>
            </div>
            <figure className="mt-8 lg:mt-16">
              <TubeChart data={MONTHS} />
              <table className="sr-only">
                <caption>Google clicks each month in 2026</caption>
                <thead>
                  <tr><th scope="col">Month</th><th scope="col">Clicks</th></tr>
                </thead>
                <tbody>
                  {MONTHS.map((month) => (
                    <tr key={month.name}><th scope="row">{month.name}</th><td>{month.clicks.toLocaleString('en-IN')}</td></tr>
                  ))}
                </tbody>
              </table>
              <figcaption className="mt-4 text-small text-muted">
                From Google Search Console. December is the first 28 days.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="wrap py-16 lg:py-28">
          <h2 className="loud max-w-[12em]">247 pages, edited by the client&rsquo;s own team</h2>
          <div className="relative mt-8 lg:mt-16">
            <Image
              src="/work/russianmbbs.webp"
              alt="Home page of russianmbbs.com with two medical students"
              width={2000}
              height={1250}
              sizes="(min-width: 1344px) 1232px, 92vw"
              className="h-auto w-full rounded-phone lg:rounded-frame"
            />
            <Image
              src="/work/russianmbbs-phone.webp"
              alt="The MBBS in Russia page on a phone"
              width={520}
              height={1040}
              sizes="(min-width: 1024px) 260px, 26vw"
              className="absolute right-[4%] -bottom-[12%] h-auto w-[26%] max-w-[16.25rem] rounded-phone border-[3px] border-device bg-device shadow-window lg:rounded-[28px] lg:border-[8px]"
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
        </section>

        <section className="bar-coral overflow-x-clip bg-ground text-ink">
          <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-[1fr_1.35fr] lg:gap-16 lg:py-28">
            <div>
              <h2 className="loud">One page brought 1,024 clicks</h2>
              <p className="mt-6 max-w-[32rem]">
                Indian students who study medicine abroad must pass an exam called FMGE before they can practise at home. This
                page has the official results for 158 universities in 13 countries, and every exam session links to its source.
              </p>
              <p className="mt-4 max-w-[32rem] text-small text-muted">
                No other page on the site gets more clicks from Google. Counted from 1 April to 28 December 2026.
              </p>
              <a href="https://russianmbbs.com/resources/fmge-pass-rates" className="button mt-6 bg-ink text-ground">
                Open the pass-rate page
              </a>
            </div>
            <Image
              src="/work/russianmbbs-fmge.webp"
              alt="Exam pass rates by session, with a link to the official source in every row"
              width={2000}
              height={1250}
              sizes="(min-width: 1024px) 1100px, 160vw"
              className="bleed-right aspect-square object-cover object-[14%_0] shadow-window lg:aspect-[6/5]"
            />
          </div>
        </section>

        <section className="wrap grid gap-10 overflow-y-clip pt-16 md:grid-cols-[1.4fr_1fr] md:gap-16 lg:pt-28">
          <div className="md:self-center md:pb-16 lg:pb-28">
            <h2 className="loud">A planner that can say no</h2>
            <p className="mt-6 max-w-[34rem]">
              It asks four things: entrance exam, school marks, start year and countries. Then it checks India&rsquo;s rules and
              builds a shortlist from the official exam records. A student who fails a rule is told which one and gets no
              shortlist.
            </p>
            <a href="https://russianmbbs.com/resources/mbbs-abroad-planner" className="button mt-6 border border-line hover:border-ink">
              Try the planner
            </a>
          </div>
          <Image
            src="/work/russianmbbs-planner-phone.webp"
            alt="First question of the MBBS Abroad Planner on a phone"
            width={520}
            height={1040}
            sizes="(min-width: 768px) 360px, 72vw"
            className="-mb-10 h-auto w-[72%] max-w-[22.5rem] justify-self-center rounded-[32px] border-[8px] border-line bg-device md:w-full md:justify-self-end"
          />
        </section>

        <section className="bar-dark relative bg-ground text-ink">
          <div className="wrap grid gap-6 py-16 lg:grid-cols-2 lg:items-end lg:gap-12 lg:py-28">
            <h2 className="loud">More than 870 enquiries in one panel</h2>
            <div className="max-w-[34rem] lg:justify-self-end">
              <p className="text-title font-medium">That was the count in December 2026, from the website forms and Meta lead ads.</p>
              <p className="mt-4 text-muted">
                A website enquiry also saves the page it was sent from and the last country or university the student read about,
                so the counsellor knows where to start the call.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Contact />
    </>
  )
}
