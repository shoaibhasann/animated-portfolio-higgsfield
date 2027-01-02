import Image from 'next/image'
import { CopyEmail } from './copy-email'
import { RollLink } from './roll-link'
import { EMAIL, LINKS, WHATSAPP } from './site'

type Screen = { src: string; alt: string; sizes: string; className?: string }

/* A laptop around a 16:10 screenshot. Every part is sized from the width, so it scales like a picture. */
export function MacBook({ src, alt, sizes, className = '' }: Screen) {
  return (
    <div className={`device ${className}`}>
      <div className="mac-lid">
        <Image src={src} alt={alt} width={2000} height={1250} sizes={sizes} className="mac-screen" />
      </div>
      <div className="mac-base" />
    </div>
  )
}

/* A phone around a 1:2 screenshot. `bar` carries the colour of the page's own top edge up behind the status bar. */
export function IPhone({ src, alt, sizes, bar, className = '' }: Screen & { bar: string }) {
  return (
    <div className={`device ${className}`}>
      <div className="phone-body">
        <div className="phone-screen">
          <div className={`phone-bar ${bar}`} aria-hidden="true">
            <span>9:41</span>
            <svg viewBox="0 0 66 14" className="fill-current">
              <path d="M0 9h3v4H0zM5 6.500h3V13H5zM10 3.500h3V13h-3zM15 0.500h3V13h-3z" />
              <path d="M31 2.200c2.700 0 5.200 1 7.100 2.800l1.300-1.400A12 12 0 0 0 31 .300a12 12 0 0 0-8.400 3.300L23.900 5A10.200 10.200 0 0 1 31 2.200zm0 4.200c1.600 0 3 .600 4.100 1.600l1.400-1.400A8 8 0 0 0 31 4.400a8 8 0 0 0-5.500 2.200L26.900 8A6 6 0 0 1 31 6.400zm0 4-2.600 0 2.600 2.700 2.600-2.700z" />
              <rect x="44.500" y="1" width="18" height="11.500" rx="3.500" className="fill-none stroke-current opacity-50" />
              <rect x="46.200" y="2.700" width="14.600" height="8.100" rx="2" />
              <path d="M64 5v3.500c1-.3 1.600-1 1.600-1.750S65 5.300 64 5z" className="opacity-50" />
            </svg>
          </div>
          <Image src={src} alt={alt} width={520} height={1040} sizes={sizes} className="h-auto w-full" />
        </div>
      </div>
    </div>
  )
}

const SECTIONS = [
  ['Work', '/#work'],
  ['Services', '/#services'],
  ['About', '/#about'],
  ['Contact', '#contact'],
]

/* Spread over the full width on a phone, one group in the middle from there up. */
export function TopMenu({ home = false, className = '' }: { home?: boolean; className?: string }) {
  return (
    <header className={`wrap flex h-16 items-center lg:h-20 ${className}`}>
      <nav aria-label="Page" className="relative flex w-full justify-between text-small font-semibold sm:justify-center sm:gap-10">
        {!home && (
          <>
            <RollLink className="sm:hidden" href="/" text="Home" />
            <span className="absolute left-0 max-sm:hidden">
              <RollLink href="/" text="Shoaib Ansari" />
            </span>
          </>
        )}
        {SECTIONS.map(([text, href]) => <RollLink key={text} href={href} text={text} />)}
      </nav>
    </header>
  )
}

export function WhatsAppButton() {
  return (
    <a href={WHATSAPP.href} className="button button-metal">
      <svg aria-hidden="true" className="slit">
        {[13, 12, 11, 10, 9, 8, 7, 5].map((long) => (
          <rect key={long} pathLength="100" style={{ '--long': `${long}px` } as React.CSSProperties} />
        ))}
      </svg>
      WhatsApp me
    </a>
  )
}

export function Contact() {
  return (
    <footer id="contact" className="envelope sand relative bg-ground text-ink">
      <div className="relative overflow-x-clip pt-16 lg:pt-28">
        <div className="post wrap flex flex-col items-start">
          <h2 className="loud max-w-[9em]"><span className="shine shine-loop">What is slowing your company down?</span></h2>
          <p className="mt-6 max-w-[32rem] text-title md:max-lg:max-w-[50vw] lg:mt-8">
            Send me a few lines about it. I will tell you what I would build, or if a small fix to what you already have is enough. Add the address of your website or app.
          </p>
          {/* On phones this row is as tall as the post box beside it, so the text never runs under the box. */}
          <div className="mt-auto flex max-w-[45vw] flex-wrap content-end items-center gap-3 pt-10 pb-4 max-md:min-h-[80vw] lg:pb-8">
            <WhatsAppButton />
            <CopyEmail />
          </div>
        </div>
        <Image
          src="/art/post-box.webp"
          alt=""
          width={1000}
          height={1754}
          sizes="(min-width: 768px) 24rem, 48vw"
          className="post-box pointer-events-none absolute right-0 bottom-0"
        />
      </div>
      <div className="wrap pb-8">
        <a
          href={`mailto:${EMAIL}`}
          className="email -ml-[0.04em] block w-fit font-semibold tracking-[-0.05em] whitespace-nowrap"
        >
          <span className="shine">{EMAIL}</span>
        </a>
        <div className="mt-14 flex flex-col items-center justify-center gap-8 border-t border-line pt-8 sm:flex-row sm:gap-12 lg:mt-16">
          <nav aria-label="Footer" className="flex gap-6 text-small font-semibold sm:gap-10">
            {SECTIONS.map(([text, href]) => <RollLink key={text} href={href} text={text} />)}
          </nav>
          <ul className="flex gap-6">
            {[...LINKS, WHATSAPP].map((link) => (
              <li key={link.name}>
                <a href={link.href} aria-label={link.name} className="tap roll block">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-8 fill-current">
                    <g className="roll-logo">
                      <path d={link.logo} />
                      <path d={link.logo} transform="translate(0 30)" className="fill-accent" />
                    </g>
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
