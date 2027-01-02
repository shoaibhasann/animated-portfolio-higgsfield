import type { Metadata } from 'next'
import Link from 'next/link'
import { Contact, TopMenu } from './parts'

export const metadata: Metadata = { title: 'Page not found, Shoaib Ansari', alternates: { canonical: null } }

export default function NotFound() {
  return (
    <>
      <TopMenu />
      <main className="wrap py-20 lg:py-40">
        <h1 className="max-w-[48rem] text-heading font-semibold tracking-tight">This page is not here</h1>
        <p className="mt-4 max-w-[36rem] text-title">The link may be old, or a letter may be missing. All six projects are on the home page.</p>
        <Link href="/#work" className="button mt-8 border border-line hover:border-ink">See the projects</Link>
      </main>
      <Contact />
    </>
  )
}
