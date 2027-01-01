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
