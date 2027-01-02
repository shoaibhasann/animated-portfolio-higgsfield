import type { CSSProperties } from 'react'
import type { Metadata, Viewport } from 'next'
import Image from 'next/image'
import { Contact, IPhone, MacBook } from '../../parts'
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

export const viewport: Viewport = { themeColor: '#221c16' }

const FACTS = [
  ['Started', 'April 2026'],
  ['My work', 'Exam platform, admin panel'],
  ['Built with', 'Next.js and PostgreSQL'],
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Shoaib Ansari', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name: 'AJ Medical Academy', item: `${SITE_URL}/work/aj-medical-academy` },
  ],
}

/* Measured on 31 December 2026 on a local build with the test database: connection cut after question 11,
   14 answered before the tab was closed, all 14 there when the exam was opened again. */
const ANSWERED = 14

/* One piece of the answer strip: a bubble for each question from `from` to `to`. */
function Strip({ from, to }: { from: number; to: number }) {
  return (
    <div className="strip sand bg-ground text-ink" aria-hidden="true">
      {Array.from({ length: to - from + 1 }, (_, index) => from + index).map((question) => (
        <span key={question} className="bubble" data-answered={question <= ANSWERED || undefined} style={{ '--q': question } as CSSProperties}>
          <span>{question}</span>
        </span>
      ))}
    </div>
  )
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a href="#main" className="button sr-only bg-accent text-on-accent focus:not-sr-only focus:px-5 focus:py-3 focus:fixed focus:top-3 focus:left-3 focus:z-20">
        Skip to the project
      </a>

      <div className="bar-dark bg-ground text-ink">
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
        <section className="case-screen bar-dark overflow-x-clip bg-ground text-ink [--drop:0.1] [--free:0.21] [--ratio:1.96] [--text:calc(15.5rem+min(9vw,8rem))]">
          <div className="wrap relative z-1 pt-6 lg:pt-8">
            <h1 className="case-name case-name-long -ml-[0.04em] font-semibold tracking-[-0.05em]">
              <span className="shine shine-loop">AJ Medical Academy</span>
            </h1>
            <p className="mt-6 max-w-[38rem] text-title lg:max-w-[43rem]">
              Indian students who study medicine abroad have to pass the FMGE before they can practise at home. I built the platform
              where they practise for it with full mock exams.
            </p>
            <a href="https://ajmedicalacademy.com" className="button mt-6 bg-ink text-ground">
              Visit ajmedicalacademy.com
            </a>
          </div>
          <Image
            src="/work/card-ajma.webp"
            alt="Drawing of a hand with a pencil, filling in the bubbles of a long answer sheet that curls away like a ribbon"
            width={1700}
            height={867}
            preload
            fetchPriority="high"
            sizes="(min-width: 768px) 100vw, 150vw"
            className="ribbon-art"
          />
        </section>

        <section className="bar-dark overflow-clip bg-ground text-ink">
          <div className="wrap grid gap-6 pt-16 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-12 lg:pt-28">
            <h2 className="loud max-w-[11em]">I cut the connection in the middle of an exam</h2>
            <p className="max-w-[34rem] lg:justify-self-end">
              A student may sit the exam on mobile data. Each answer is kept on the device the moment it is picked and goes to the
              server every 12 seconds.
            </p>
          </div>
          <div className="strips mt-10 lg:mt-16">
            <div>
              <Strip from={1} to={11} />
              <p className="strip-note">11 answered with the connection on</p>
            </div>
            <div>
              <Strip from={12} to={18} />
              <p className="strip-note">3 more after I cut it. Then I closed the tab</p>
            </div>
          </div>
          <div className="wrap grid gap-6 pt-12 pb-16 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-12 lg:pt-20 lg:pb-28">
            <p className="flex flex-wrap items-end gap-x-6 gap-y-3">
              <span className="strip-sum">14</span>
              <span className="max-w-[16rem] pb-1 text-title lg:pb-3">still there when I opened the exam again</span>
            </p>
            <p className="max-w-[34rem] text-small text-muted lg:justify-self-end lg:pb-3">
              Tested on 31 December 2026 on a test copy of the platform. A phone with the same account also opened at question 14,
              with every answer in place.
            </p>
          </div>
        </section>

        <section className="sand bg-ground text-ink">
          <div className="wrap py-16 lg:py-28">
            <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:items-end lg:gap-12">
              <h2 className="loud max-w-[9em]">300 questions in 300 minutes</h2>
              <p className="max-w-[30rem] lg:justify-self-end">
                That is a full mock. It has two parts of 150 questions, each with its own clock. When the time runs out, the exam
                hands itself in.
              </p>
            </div>
            <div className="relative mt-10 lg:mt-16">
              <MacBook
                src="/work/ajma-exam.webp"
                alt="A mock exam in progress: question 14 of 150, the timer, and the grid of answered questions"
                sizes="(min-width: 1344px) 1060px, 80vw"
              />
              <IPhone
                src="/work/ajma-exam-phone.webp"
                alt="The same exam on a phone, at the same question"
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
              <h2 className="loud">Students build their own practice test</h2>
              <p className="mt-6 max-w-[32rem]">
                Weak in pharmacology? Pick 50 questions, a time limit and how hard they should be, then choose from 20 subjects and
                go down to a single topic.
              </p>
              <p className="mt-4 max-w-[32rem]">
                The questions come from the academy&apos;s own bank, which had 11,405 of them in October 2026. Its staff add and edit them in the admin panel, which I built too.
              </p>
            </div>
            <MacBook
              src="/work/ajma-practice.webp"
              alt="The practice builder with number of questions, time limit, difficulty, type and subjects"
              sizes="(min-width: 1024px) 860px, 130vw"
              className="bleed-right"
            />
          </div>
        </section>

        <section className="bar-dark relative bg-ground text-ink">
          <div className="wrap grid gap-6 py-16 lg:grid-cols-2 lg:items-end lg:gap-12 lg:py-28">
            <h2 className="loud">Part&nbsp;A first, then Part&nbsp;B</h2>
            <p className="max-w-[34rem] text-title lg:justify-self-end">
              Part B stays locked until Part A is handed in. The browser does not receive its questions early, so a student cannot find them in the page.
            </p>
          </div>
        </section>
      </main>

      <Contact />
    </>
  )
}
