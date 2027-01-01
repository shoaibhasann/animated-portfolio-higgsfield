import type { Metadata } from 'next'
import { Contact, Shot } from '../../parts'
import { RollLink } from '../../roll-link'
import { SITE_URL } from '../../site'

const TITLE = 'AJ Medical Academy: a mock exam that survives a lost connection'
const DESCRIPTION =
  'How I built the exam platform behind ajmedicalacademy.com: 300-question mock exams, answers that save by themselves, and practice tests by topic.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/work/aj-medical-academy' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/work/aj-medical-academy', siteName: 'Shoaib Ansari', type: 'article' },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION },
}

const FACTS = [
  ['Started', 'April 2026'],
  ['My work', 'Exam platform, admin panel'],
  ['Built with', 'Next.js and PostgreSQL'],
  ['Question bank', '11,405 in October 2026'],
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Shoaib Ansari', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'AJ Medical Academy', item: `${SITE_URL}/work/aj-medical-academy` },
  ],
}

/* Measured on 31 December 2026 on a local build with the test database: connection cut after question 11. */
const KEPT = [
  ['11', 'answered with the connection on'],
  ['14', 'answered after I cut it, did three more and closed the tab'],
  ['14', 'still there when I opened the exam again, at question 14'],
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
          <h1 className="case-name enter -ml-[0.04em] font-semibold tracking-[-0.05em]"><span className="shine shine-load">AJ Medical Academy</span></h1>
          <div className="mt-6 grid gap-10 lg:mt-12 lg:grid-cols-2 lg:gap-12">
            <div className="enter [--i:1]">
              <p className="max-w-[34rem] text-title font-medium">
                Indian students who study medicine abroad have to pass the FMGE before they can practise at home. I built the
                platform where they sit mock exams for it.
              </p>
              <a href="https://ajmedicalacademy.com" className="button mt-6 border border-line hover:border-ink">
                Visit ajmedicalacademy.com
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
                image: '/work/ajma-exam.webp',
                phone: '/work/ajma-exam-phone.webp',
                alt: 'A mock exam in progress: question 14 of 150, the timer, and the grid of answered questions',
              }}
            />
          </div>
        </section>

        <section className="wrap py-20 lg:py-36">
          <div className="grid gap-4 lg:grid-cols-2 lg:gap-12">
            <h2 className="text-heading font-semibold tracking-tight">I cut the connection in the middle of an exam</h2>
            <p className="max-w-[36rem] lg:justify-self-end">
              A full mock is 300 questions in 300 minutes, and a student may sit it on mobile data. Answers go to the server every
              12 seconds. Each one is also kept on the device the moment it is picked, so a dropped connection or a closed tab does
              not lose it.
            </p>
          </div>
          <ol className="mt-10 grid border-y border-line lg:mt-20 lg:grid-cols-3">
            {KEPT.map(([count, text], index) => (
              <li
                key={text}
                className="flex items-baseline gap-5 border-line py-6 not-first:border-t lg:block lg:py-10 lg:not-first:border-t-0 lg:not-first:border-l lg:not-first:pl-8 lg:pr-8"
              >
                <span className={`w-16 shrink-0 text-heading font-semibold tracking-tight tabular-nums ${index === 2 ? '' : 'text-muted'}`}>{count}</span>
                <span className="lg:mt-3 lg:block lg:max-w-[18rem]">{text}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 max-w-[44rem] text-small text-muted">
            Tested on 31 December 2026 on a test copy of the platform. Opened on a phone with the same account, the exam was also at
            question 14 with all 14 answers.
          </p>
        </section>

        <section className="wrap grid items-center gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <Shot
            stage="bg-surface"
            sizes="(min-width: 1024px) 660px, 80vw"
            project={{
              image: '/work/ajma-practice.webp',
              phone: '/work/ajma-practice-phone.webp',
              alt: 'The practice builder with number of questions, time limit, difficulty, type and subjects',
            }}
          />
          <div className="max-w-[36rem]">
            <h2 className="text-heading font-semibold tracking-tight">Students build their own test</h2>
            <p className="mt-4">
              Weak in pharmacology? Pick 50 questions, a time limit and how hard they should be, then choose from 20 subjects and go
              down to a single topic. The test is made from the academy&apos;s own question bank.
            </p>
            <p className="mt-4">
              The academy&apos;s staff add and edit those questions in an admin panel I built with it. They can group them into tests and set the
              date a test opens.
            </p>
          </div>
        </section>

        <section className="recede wrap grid gap-4 py-20 lg:grid-cols-2 lg:gap-12 lg:py-40">
          <h2 className="text-heading font-semibold tracking-tight">Part B stays shut until Part A is handed in</h2>
          <div className="max-w-[36rem] lg:justify-self-end">
            <p className="text-title font-medium">
              The browser does not receive the Part B questions early, so a student cannot dig them out of the page.
            </p>
            <p className="mt-4 text-muted">
              Each part has 150 questions and its own clock. When the time runs out, the exam hands itself in.
            </p>
          </div>
        </section>
      </main>

      <Contact />
    </>
  )
}
