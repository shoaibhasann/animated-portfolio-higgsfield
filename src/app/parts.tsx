import Image from 'next/image'
import { CopyEmail } from './copy-email'
import { EMAIL, LINKS, WHATSAPP } from './site'

export type Screens = { image: string; alt: string; phone?: string }

/* The site stands on a stage: the lead project runs off the bottom edge, the others float. */
export function Shot({ project, sizes, stage, lead = false }: { project: Screens; sizes: string; stage: string; lead?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-frame ${stage} ${lead ? 'aspect-[4/3] sm:aspect-video' : 'aspect-[4/3] sm:max-lg:aspect-video'}`}>
      <div className={`zoom absolute inset-x-[8%] ${lead ? 'top-[15%] sm:top-[11%]' : 'top-[15%]'}`}>
        <Image
          src={project.image}
          alt={project.alt}
          width={2000}
          height={1250}
          sizes={sizes}
          loading={lead ? 'eager' : 'lazy'}
          fetchPriority={lead ? 'high' : 'auto'}
          className="aspect-[16/10] w-full rounded-phone object-cover object-top shadow-window"
        />
      </div>
      {project.phone && (
        <div className="lift absolute right-[4%] -bottom-[8%] w-[20%]">
          <Image
            src={project.phone}
            alt=""
            width={520}
            height={1040}
            sizes="(min-width: 1024px) 240px, 20vw"
            className="h-auto w-full rounded-phone border-[3px] border-device bg-device shadow-window lg:border-[6px]"
          />
        </div>
      )}
    </div>
  )
}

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

export function Contact() {
  return (
    <footer id="contact" className="envelope sand relative bg-ground text-ink">
      <div className="relative overflow-x-clip pt-16 lg:pt-28">
        <div className="post wrap flex flex-col items-start">
          <h2 className="loud max-w-[9em]"><span className="shine shine-scroll">Tell me what your website should do</span></h2>
          <p className="mt-6 max-w-[32rem] text-title md:max-lg:max-w-[50vw] lg:mt-8">
            A few lines about your business are enough to start. If you already have a site, send its address too.
          </p>
          <div className="mt-auto flex max-w-[45vw] flex-wrap items-center gap-3 pt-10 pb-4 lg:pb-8">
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
        <ul className="mt-14 flex flex-wrap gap-6 border-t border-line pt-8 lg:mt-16">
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
    </footer>
  )
}
