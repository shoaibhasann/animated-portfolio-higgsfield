import type { Metadata, Viewport } from 'next'
import Image from 'next/image'
import { Contact, IPhone, MacBook } from '../../parts'
import { RollLink } from '../../roll-link'
import { SITE_URL } from '../../site'

const TITLE = 'SoldXP: a shop built and selling in 17 days'
const DESCRIPTION =
  'How I built soldxp.com, a shop for used consoles and cameras: condition grades, 10% now and the rest on delivery, and an admin panel for the staff.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/work/soldxp' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/work/soldxp', siteName: 'Shoaib Ansari', type: 'article' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

export const viewport: Viewport = { themeColor: '#d8ccb8' }

const FACTS = [
  ['Started', 'December 2026'],
  ['My work', 'Shop, admin panel, guides'],
  ['Built with', 'Next.js and PostgreSQL'],
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Shoaib Ansari', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'SoldXP', item: `${SITE_URL}/work/soldxp` },
  ],
}

const DAYS = [
  ['14 December', 'First line of code'],
  ['20 December', 'Shop open to browse'],
  ['30 December', 'Online payment open'],
  ['31 December', 'First online order, from a buyer who paid 10% upfront'],
]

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
                <span className="shine shine-load">SoldXP</span>
              </h1>
              <div>
                <p className="max-w-[30rem] text-title font-medium">
                  A Delhi store that sells new and used consoles, games and cameras. I built its online shop, from the product pages
                  to the panel where staff handle orders.
                </p>
                <a href="https://soldxp.com" className="button mt-6 bg-ink text-ground">
                  Visit soldxp.com
                </a>
              </div>
            </div>
            <Image
              src="/work/card-soldxp.webp"
              alt="Drawing of a game controller taken apart layer by layer, with a coral price tag tied to its shell"
              width={1000}
              height={1394}
              preload
              fetchPriority="high"
              sizes="(min-width: 768px) 50vw, 92vw"
              className="case-art"
            />
          </div>
        </section>

        <section className="sand overflow-x-clip bg-ground text-ink">
          <div className="wrap grid gap-12 pt-12 pb-16 lg:grid-cols-[1.45fr_1fr] lg:gap-20 lg:pt-24 lg:pb-32">
            <div>
              <h2 className="text-title font-semibold">
                From first line of code to first online order<span className="sr-only"> in 17 days</span>
              </h2>
              {/* The price tag from the drawing. */}
              <svg viewBox="0 0 760 460" className="tag" aria-hidden="true">
                <g className="tag-swing">
                  <path className="tag-string" d="M84 240C150 190 190 30 120 12" />
                  <path
                    fillRule="evenodd"
                    className="tag-body"
                    d="M88 104H694a14 14 0 0 1 14 14V392a14 14 0 0 1-14 14H88L18 330V180ZM84 236a20 20 0 1 0 .1 0Z"
                  />
                  <path className="tag-string" d="M84 240C50 180 40 0 120 12" />
                  <text x="128" y="316">17 days</text>
                </g>
              </svg>
            </div>
            <ol className="steps lg:self-end">
              {DAYS.map(([day, text]) => (
                <li key={day}>
                  <span className="block text-title font-semibold">{day}</span>
                  <span className="mt-1 block max-w-[20rem]">{text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="lamp">
          <div className="wrap py-16 lg:py-28">
            <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-12">
              <h2 className="loud max-w-[10em]">The shop opened before it was finished</h2>
              <p className="max-w-[30rem] lg:justify-self-end">
                People could look around first. A few days later they could order on WhatsApp, while I finished the checkout.
              </p>
            </div>
            <div className="relative mt-10 lg:mt-16">
              <MacBook
                src="/work/soldxp.webp"
                alt="The product list on soldxp.com with consoles, prices and filters"
                sizes="(min-width: 1344px) 1060px, 80vw"
              />
              <IPhone
                src="/work/soldxp-phone.webp"
                alt="The same product list on a phone"
                sizes="(min-width: 1024px) 240px, 24vw"
                bar="bg-soldxp-day text-device"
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
          <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:py-28">
            <div className="lg:order-2">
              <h2 className="loud">How&nbsp;worn is&nbsp;it?</h2>
              <p className="mt-6 max-w-[32rem]">
                That is the first worry with a used console. Each one gets a grade: Mint, Solid or Battle-worn. Small pictures of a
                scratched panel show what each word means.
              </p>
              <p className="mt-4 max-w-[32rem]">
                The price sits above the grades and the warranty right below, so the buyer does not have to hunt for either.
              </p>
            </div>
            <MacBook
              src="/work/soldxp-condition.webp"
              alt="A used PS5 page with three condition grades: Mint, Solid and Battle-worn"
              sizes="(min-width: 1024px) 860px, 130vw"
              className="bleed-left"
            />
          </div>
        </section>

        <section className="sand overflow-clip bg-ground text-ink">
          <div className="wrap grid gap-10 pt-16 md:grid-cols-[1.4fr_1fr] md:gap-16 lg:pt-28">
            <div className="md:self-center md:pb-16 lg:pb-28">
              <h2 className="loud">Pay 10% now, the rest at the door</h2>
              <p className="mt-6 max-w-[34rem]">
                Sending ₹56,999 to a shop you have never used is hard. So buyers outside Delhi NCR can pay ₹5,700 online through
                Razorpay and give the courier the rest. In Delhi NCR they can pay everything on delivery.
              </p>
              <p className="mt-4 max-w-[34rem]">
                Once the buyer types a PIN code, the checkout shows the choices and a delivery date for that place.
              </p>
            </div>
            <IPhone
              src="/work/soldxp-checkout-phone.webp"
              alt="Checkout on a phone with the choice to pay 5,700 rupees now and 51,299 to the courier"
              sizes="(min-width: 768px) 360px, 72vw"
              bar="bg-soldxp-night text-screen"
              className="-mb-24 w-[78%] max-w-[23rem] justify-self-center md:w-full md:justify-self-end"
            />
          </div>
        </section>

        <section className="bar-dark relative bg-ground text-ink">
          <div className="wrap grid gap-6 py-16 lg:grid-cols-2 lg:items-end lg:gap-12 lg:py-28">
            <h2 className="loud">Then the order goes to the courier by itself</h2>
            <div className="max-w-[34rem] lg:justify-self-end">
              <p className="text-title font-medium">
                That is for orders outside Delhi NCR. Staff get an email that says how much is left to collect.
              </p>
              <p className="mt-4 text-muted">
                They pack it and book the pickup from the admin panel, where they also change prices and stock. The buyer gets a
                WhatsApp message when the order is confirmed.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Contact />
    </>
  )
}
