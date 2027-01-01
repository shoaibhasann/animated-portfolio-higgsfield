import type { Metadata } from 'next'
import { Contact, Shot } from '../../parts'
import { RollLink } from '../../roll-link'
import { SITE_URL } from '../../site'
import { ClicksChart } from '../clicks-chart'
import { MONTHS } from './months'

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
  ['Size today', '247 pages'],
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

      <header className="wrap flex h-16 items-center lg:h-20">
        <nav aria-label="Page" className="flex w-full gap-5 text-small font-medium sm:gap-8">
          <RollLink href="/" text="Shoaib Ansari" />
          <RollLink className="ml-auto" href="/#work" text="Work" />
          <RollLink href="#contact" text="Contact" />
        </nav>
      </header>

      <main id="main">
        <section className="wrap pt-8 lg:pt-20">
          <h1 className="case-name enter -ml-[0.04em] font-semibold tracking-[-0.05em]"><span className="shine shine-load">A J Trust</span></h1>
          <div className="mt-6 grid gap-10 lg:mt-12 lg:grid-cols-2 lg:gap-12">
            <div className="enter [--i:1]">
              <p className="max-w-[34rem] text-title font-medium">
                A consultancy that helps Indian students study medicine abroad. I built its website, the system its team uses to
                edit it, and the panel where every enquiry lands.
              </p>
              <a href="https://russianmbbs.com" className="button mt-6 border border-line hover:border-ink">
                Visit russianmbbs.com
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
              stage="bg-sand"
              sizes="(min-width: 1344px) 1035px, 80vw"
              project={{
                image: '/work/russianmbbs.webp',
                phone: '/work/russianmbbs-phone.webp',
                alt: 'Home page of russianmbbs.com with two medical students',
              }}
            />
          </div>
        </section>

        <section className="wrap py-20 lg:py-36">
          <div className="grid gap-4 lg:grid-cols-2 lg:gap-12">
            <h2 className="text-heading font-semibold tracking-tight">70 Google clicks in April, 1,202 in August</h2>
            <p className="max-w-[36rem] lg:justify-self-end">
              I kept adding pages that each answer one question a student types into Google: what a university charges, which
              rules apply in a country, how its graduates do in the licence exam. August is still the best month. October fell to
              764, and November came back to 1,073.
            </p>
          </div>
          <figure className="mt-10 lg:mt-20">
            <ClicksChart data={MONTHS} />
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
              Clicks from Google each month in 2026, from Search Console. December is the first 28 days.
            </figcaption>
          </figure>
        </section>

        <section className="wrap grid items-center gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <Shot
            stage="bg-surface"
            sizes="(min-width: 1024px) 660px, 80vw"
            project={{ image: '/work/russianmbbs-fmge.webp', alt: 'Exam pass rates by session, with a link to the official source in every row' }}
          />
          <div className="max-w-[36rem]">
            <h2 className="text-heading font-semibold tracking-tight">One page brought 1,024 of the clicks</h2>
            <p className="mt-4">
              Indian students who study medicine abroad must pass an exam called FMGE before they can practise at home. I put the
              official results for 158 universities in 13 countries on one page, and every exam session links to its source.
            </p>
            <p className="mt-4 text-small text-muted">
              No other page on the site gets more clicks from Google. Counted from 1 April to 28 December 2026.
            </p>
            <a href="https://russianmbbs.com/resources/fmge-pass-rates" className="tap mt-5 inline-block font-semibold underlined">
              Open the pass-rate page
            </a>
          </div>
        </section>

        <section className="wrap grid items-center gap-8 pt-20 lg:grid-cols-[1fr_1.5fr] lg:gap-16 lg:pt-36">
          <div className="lg:order-2">
            <Shot
              stage="bg-sand"
              sizes="(min-width: 1024px) 660px, 80vw"
              project={{
                image: '/work/russianmbbs-planner.webp',
                phone: '/work/russianmbbs-planner-phone.webp',
                alt: 'First question of the MBBS Abroad Planner',
              }}
            />
          </div>
          <div className="max-w-[36rem]">
            <h2 className="text-heading font-semibold tracking-tight">A planner that can say no</h2>
            <p className="mt-4">
              It asks four things: entrance exam, school marks, start year and countries. Then it checks India&rsquo;s rules and
              builds a shortlist from the official exam records. A student who fails a rule is told which one and gets no
              shortlist.
            </p>
            <a href="https://russianmbbs.com/resources/mbbs-abroad-planner" className="tap mt-5 inline-block font-semibold underlined">
              Try the planner
            </a>
          </div>
        </section>

        <section className="recede wrap grid gap-4 py-20 lg:grid-cols-2 lg:gap-12 lg:py-40">
          <h2 className="text-heading font-semibold tracking-tight">Every enquiry in one panel</h2>
          <div className="max-w-[36rem] lg:justify-self-end">
            <p className="text-title font-medium">
              In December the panel held more than 870 enquiries, from the website forms and Meta lead ads.
            </p>
            <p className="mt-4 text-muted">
              A website enquiry also saves the page it was sent from and the last country or university the student read about, so
              the counsellor knows where to start the call.
            </p>
          </div>
        </section>
      </main>

      <Contact />
    </>
  )
}
