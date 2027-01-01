import type { Metadata } from 'next'
import { Contact, Shot } from '../../parts'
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

const FACTS = [
  ['Started', 'December 2026'],
  ['My work', 'Shop, admin panel, guides'],
  ['Built with', 'Next.js and PostgreSQL'],
  ['Payments', 'Razorpay'],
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
  ['31 December', 'First two orders, from one buyer who paid 10% online'],
]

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
          <h1 className="case-name enter -ml-[0.04em] font-semibold tracking-[-0.05em]"><span className="shine shine-load">SoldXP</span></h1>
          <div className="mt-6 grid gap-10 lg:mt-12 lg:grid-cols-2 lg:gap-12">
            <div className="enter [--i:1]">
              <p className="max-w-[34rem] text-title font-medium">
                A Delhi store that sells new and used consoles, games and cameras. I built its online shop, from the product pages
                to the panel where staff handle orders.
              </p>
              <a href="https://soldxp.com" className="button mt-6 border border-line hover:border-ink">
                Visit soldxp.com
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
              project={{ image: '/work/soldxp.webp', phone: '/work/soldxp-phone.webp', alt: 'The product list on soldxp.com with consoles, prices and filters' }}
            />
          </div>
        </section>

        <section className="wrap py-20 lg:py-36">
          <div className="grid gap-4 lg:grid-cols-2 lg:gap-12">
            <h2 className="text-heading font-semibold tracking-tight">From first line of code to first online order in 17 days</h2>
            <p className="max-w-[36rem] lg:justify-self-end">
              The shop did not wait for every part to be ready. It opened for browsing first. Buyers could order on WhatsApp a few
              days later, while I finished the checkout.
            </p>
          </div>
          <ol className="mt-10 grid border-y border-line lg:mt-20 lg:grid-cols-4">
            {DAYS.map(([day, text], index) => (
              <li
                key={day}
                className="border-line py-6 not-first:border-t lg:py-10 lg:not-first:border-t-0 lg:not-first:border-l lg:not-first:pl-8 lg:pr-6"
              >
                <span className={`block text-title font-semibold ${index === 3 ? '' : 'text-muted'}`}>{day}</span>
                <span className="mt-2 block">{text}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap grid items-center gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <Shot
            stage="bg-surface"
            sizes="(min-width: 1024px) 660px, 80vw"
            project={{
              image: '/work/soldxp-condition.webp',
              phone: '/work/soldxp-condition-phone.webp',
              alt: 'A used PS5 page with three condition grades: Mint, Solid and Battle-worn',
            }}
          />
          <div className="max-w-[36rem]">
            <h2 className="text-heading font-semibold tracking-tight">How worn is it?</h2>
            <p className="mt-4">
              That is the first worry with a used console. Each one gets a grade: Mint, Solid or Battle-worn. Small pictures of a
              scratched panel show what each word means.
            </p>
            <p className="mt-4">
              The price sits above the grades and the warranty right below, so the buyer does not have to hunt for either.
            </p>
          </div>
        </section>

        <section className="wrap grid items-center gap-8 pt-20 lg:grid-cols-[1fr_1.5fr] lg:gap-16 lg:pt-36">
          <div className="lg:order-2">
            <Shot
              stage="bg-sand"
              sizes="(min-width: 1024px) 660px, 80vw"
              project={{
                image: '/work/soldxp-checkout.webp',
                phone: '/work/soldxp-checkout-phone.webp',
                alt: 'Checkout with the choice to pay 5,700 rupees now and 51,299 to the courier',
              }}
            />
          </div>
          <div className="max-w-[36rem]">
            <h2 className="text-heading font-semibold tracking-tight">Pay 10% now, the rest at the door</h2>
            <p className="mt-4">
              Sending ₹56,999 to a shop you have never used is hard. So buyers outside Delhi NCR can pay ₹5,700 online and give the
              courier the rest. In Delhi NCR they can pay everything on delivery.
            </p>
            <p className="mt-4">Once the buyer types a PIN code, the checkout shows the choices and a delivery date for that place.</p>
          </div>
        </section>

        <section className="recede wrap grid gap-4 py-20 lg:grid-cols-2 lg:gap-12 lg:py-40">
          <h2 className="text-heading font-semibold tracking-tight">What happens after the buyer pays</h2>
          <div className="max-w-[36rem] lg:justify-self-end">
            <p className="text-title font-medium">
              Outside Delhi NCR, the order goes to the courier service by itself. Staff get an email that says how much is left to collect.
            </p>
            <p className="mt-4 text-muted">
              They pack it and book the pickup from the admin panel, where they also change prices and stock. The buyer gets a
              WhatsApp message when the order is confirmed.
            </p>
          </div>
        </section>
      </main>

      <Contact />
    </>
  )
}
