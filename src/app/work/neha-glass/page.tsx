import type { Metadata, Viewport } from 'next'
import Image from 'next/image'
import { Contact, IPhone, MacBook } from '../../parts'
import { RollLink } from '../../roll-link'
import { SITE_URL } from '../../site'
import { GROUPS, TOTAL } from './designs'

const TITLE = 'Neha Glass: 414 designs and one enquiry for all of them'
const DESCRIPTION =
  'How I built nehaglass.com for a glassware factory in Firozabad: a catalogue with six filters, one enquiry for many designs, and payment in parts.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/work/neha-glass' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/work/neha-glass', siteName: 'Shoaib Ansari', type: 'article' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export const viewport: Viewport = { themeColor: '#eb5939' }

const FACTS = [
  ['Started', 'November 2026'],
  ['My work', 'Website, admin panel, payments'],
  ['Built with', 'Next.js and MongoDB'],
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Shoaib Ansari', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'Neha Glass', item: `${SITE_URL}/work/neha-glass` },
  ],
}

/* One outline for each group, on a 24 by 24 grid. */
const ICONS: Record<string, string> = {
  tumbler: 'M6 3h12l-1.600 18H7.600ZM6.600 9h10.800',
  cup: 'M4 7h12v5.500a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5ZM16 9h2a2.500 2.500 0 0 1 0 5h-2.200M3 20.500h14',
  bowl: 'M3 9h18a9 9 0 0 1-6 8.500V19.500H9V17.500A9 9 0 0 1 3 9Z',
  bottle: 'M10 2h4v5l2.500 3.500V21h-9V10.500L10 7ZM10 4.500h4',
  jar: 'M8 3h8v3H8ZM7 6h10a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z',
  box: 'M4 11h16v10H4ZM3 7h18v4H3ZM12 7v14M12 7C9 7 7 5.500 8 4s3.500 0 4 3c.5-3 3-4.500 4-3s-1 3-4 3',
  pudding: 'M4 5h16c0 5-3 8-6.500 8.500V18H17v2.500H7V18h3.500V13.500C7 13 4 10 4 5Z',
  vase: 'M9 2.500h6c0 3-1 4-1 5.500 0 2 4 3.500 4 7.500 0 3-2 4.500-3 5.500H9c-1-1-3-2.500-3-5.500C6 11.500 10 10 10 8c0-1.500-1-2.500-1-5.500Z',
  jug: 'M5 3l2 2h9v3l1 11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L7 8ZM16.200 9H19a1.500 1.500 0 0 1 1.500 1.500v4A1.500 1.500 0 0 1 19 16h-2.200',
  sipper: 'M6 7h12l-1.400 14H7.400ZM5 4.500h14V7H5ZM12 4.500 14 1h3',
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
          <nav aria-label="Page" className="flex w-full gap-5 text-small font-semibold sm:gap-8">
            <RollLink href="/" text="Shoaib Ansari" />
            <RollLink className="ml-auto" href="/#work" text="Work" />
            <RollLink href="#contact" text="Contact" />
          </nav>
        </header>
      </div>

      <main id="main">
        {/* The project card from the home page, opened to the full screen. */}
        <section className="case-screen bar-coral overflow-clip bg-ground pb-12 text-ink [--drop:0] [--free:0.35] [--ratio:1.97] [--text:calc(15.5rem+min(10.5vw,10rem))]">
          <div className="wrap relative z-1 pt-6 lg:pt-8">
            <h1 className="case-name -ml-[0.04em] font-semibold tracking-[-0.05em]">
              <span className="shine shine-loop">Neha Glass</span>
            </h1>
            <p className="mt-6 max-w-[30rem] text-title md:max-w-[44%] lg:max-w-[36rem]">
              A manufacturer of glassware, tea sets and gift sets, with its own factory in Firozabad. I&nbsp;built the website where its bulk buyers choose their designs.
            </p>
            <a href="https://nehaglass.com" className="button mt-6 bg-ink text-ground">
              Visit nehaglass.com
            </a>
          </div>
          <Image
            src="/work/card-neha.webp"
            alt="Drawing of a glassblower's hands on a blowpipe, with soft glass at its end turning into a teapot, cups, jars, bowls and a bottle"
            width={2400}
            height={1216}
            preload
            fetchPriority="high"
            sizes="(min-width: 768px) 94vw, 185vw"
            className="blown-art"
          />
        </section>

        <section className="sand bg-ground text-ink">
          <svg width="0" height="0" className="absolute" aria-hidden="true">
            {GROUPS.map(({ icon }) => (
              <symbol key={icon} id={icon} viewBox="0 0 24 24"><path d={ICONS[icon]} /></symbol>
            ))}
          </svg>
          <div className="wrap py-16 lg:py-28">
            <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-12">
              <h2 className="loud max-w-[9em]">All {TOTAL} designs on one shelf</h2>
              <p className="max-w-[30rem] lg:justify-self-end">
                Each small drawing is one design in the catalogue. Every design has its own page with photos, what is in the set and the
                material.
              </p>
            </div>
            <dl className="mt-10 lg:mt-16">
              {GROUPS.map(({ name, count, icon }) => (
                <div key={name} className="shelf">
                  <dt className="flex justify-between gap-4 font-semibold lg:items-start">
                    {name} <span className="tabular-nums lg:w-10 lg:text-right">{count}</span>
                  </dt>
                  <dd className="shelf-glass" aria-hidden="true">
                    {Array.from({ length: count }, (_, index) => (
                      <svg key={index}><use href={`#${icon}`} /></svg>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="max-w-[44rem] border-t border-line pt-4 text-small text-muted">
              Counted on the live site on 1 January 2027. The site also has a corporate gifting page. Its designs are already in
              the groups above, so they are not counted twice.
            </p>
          </div>
        </section>

        <section className="lamp">
          <div className="wrap py-16 lg:py-28">
            <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-12">
              <h2 className="loud max-w-[10em]">Built for wholesale buyers</h2>
              <p className="max-w-[30rem] lg:justify-self-end">
                Wholesalers, dealers and companies buy here. Where the factory has set a minimum order, it is shown right under the price.
              </p>
            </div>
            <div className="relative mt-10 lg:mt-16">
              <MacBook
                src="/work/neha.webp"
                alt="The product list on nehaglass.com with round category pictures and gift sets"
                sizes="(min-width: 1344px) 1060px, 80vw"
              />
              <IPhone
                src="/work/neha-phone.webp"
                alt="The same list on a phone, with prices and minimum orders"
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
              <h2 className="loud">The right tea set, found by price</h2>
              <p className="mt-6 max-w-[32rem]">
                Someone who needs a tea set under ₹150 starts with the price. There are five more filters: category, colour, material, number of pieces and capacity. The number beside each
                choice says how many designs are left, so nobody ends up on an empty page.
              </p>
              <a href="https://nehaglass.com/products" className="button mt-6 bg-ink text-ground">
                Try the filters
              </a>
            </div>
            <MacBook
              src="/work/neha-filters.webp"
              alt="The filter window with price ranges, the number of designs in each, and a button that says Show 414 designs"
              sizes="(min-width: 1024px) 860px, 130vw"
              className="bleed-right"
            />
          </div>
        </section>

        <section className="sand overflow-clip bg-ground text-ink">
          <div className="wrap grid gap-10 pt-16 md:grid-cols-[1.4fr_1fr] md:gap-16 lg:pt-28">
            <div className="md:self-center md:pb-16 lg:pb-28">
              <h2 className="loud">Three designs, one enquiry</h2>
              <p className="mt-6 max-w-[34rem]">
                The buyer adds designs, sets a quantity for each and sends the list. The sales team answers with rates and
                delivery.
              </p>
              <p className="mt-4 max-w-[34rem]">
                In the admin panel the team can see who needs a follow-up and who has paid.
              </p>
            </div>
            <IPhone
              src="/work/neha-cart-phone.webp"
              alt="The cart on a phone with a tea set, a pudding set and a lemon set, and one Send enquiry button"
              sizes="(min-width: 768px) 360px, 72vw"
              bar="bg-screen text-device"
              className="-mb-24 w-[78%] max-w-[23rem] justify-self-center md:w-full md:justify-self-end"
            />
          </div>
        </section>

        <section className="bar-dark relative bg-ground text-ink">
          <div className="wrap grid gap-6 py-16 lg:grid-cols-2 lg:items-end lg:gap-12 lg:py-28">
            <h2 className="loud">Large orders can be paid in parts</h2>
            <div className="max-w-[34rem] lg:justify-self-end">
              <p className="text-title">
                The buyer logs in, picks an enquiry and pays an advance through Razorpay.
              </p>
              <p className="mt-4 text-muted">
                The enquiry then says partly paid. Once the order value is agreed, the buyer also sees how much is left.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Contact />
    </>
  )
}
