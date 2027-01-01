import type { Metadata } from 'next'
import Link from 'next/link'
import { Contact } from './parts'
import { RollLink } from './roll-link'

export const metadata: Metadata = { title: 'Page not found, Shoaib Ansari', alternates: { canonical: null } }

export default function NotFound() {
  return (
    <>
      <header className="wrap flex h-16 items-center lg:h-20">
        <nav aria-label="Page" className="flex w-full gap-5 text-small font-semibold sm:gap-8">
          <RollLink href="/" text="Shoaib Ansari" />
          <RollLink className="ml-auto" href="/#work" text="Work" />
          <RollLink href="#contact" text="Contact" />
        </nav>
      </header>
      <main className="wrap py-20 lg:py-40">
        <h1 className="max-w-[48rem] text-heading font-semibold tracking-tight">There is no page at this address</h1>
        <p className="mt-4 max-w-[36rem] text-title">The link may be old, or a letter may be missing. The six projects are all on the home page.</p>
        <Link href="/#work" className="button mt-8 border border-line hover:border-ink">See the work</Link>
      </main>
      <Contact />
    </>
  )
}
