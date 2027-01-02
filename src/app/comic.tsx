import Image from 'next/image'
import { ComicStage } from './comic-stage'

// A shape of strips that all grow with --on, from nothing to the whole panel. Each ends 2% into the next, so no seam shows.
const strips = (count: number, strip: (from: string, to: string) => string) =>
  `polygon(${Array.from({ length: count }, (_, index) => {
    const from = `${(index * 100) / count}%`
    return strip(from, `${from} + ${102 / count}% * var(--on)`)
  }).join()})`
const upright = (from: string, to: string) => `calc(${from}) 0, calc(${from}) 100%, calc(${to}) 100%, calc(${to}) 0`
const flat = (from: string, to: string) => `0 calc(${from}), 100% calc(${from}), 100% calc(${to}), 0 calc(${to})`
// Leaning like the shading in the drawings. The strips run past the right edge, because their feet stand further left.
const leaning = (from: string, to: string) =>
  [[from, '0'], [from, '100%'], [to, '100%'], [to, '0']].map(([x, y]) => `calc((${x}) * 1.4 - ${y === '0' ? '0%' : '40%'}) ${y}`).join()

// How a job goes, from the first meeting to the care after launch. Each panel arrives in its own way (see .scene in globals.css).
const SCENES = [
  {
    art: 'desk',
    title: 'How I work',
    alt: 'A company director at a desk in a high office at night, with a laptop and a coral notebook ready for the meeting.',
    text: 'We talk first. You tell me how the business runs and what keeps going wrong.',
  },
  {
    art: 'study',
    strips: strips(28, leaning),
    alt: 'Shoaib draws the company’s process on a glass board while the director and a colleague look on.',
    text: 'Then I sit with your team and follow the work until I see where it gets stuck. I check your site and your Google numbers too.',
  },
  {
    art: 'plan',
    strips: strips(11, upright),
    alt: 'The director signs the proposal while Shoaib shows the design on a tablet.',
    text: 'You get the scope, the price and the dates in writing. You approve the design before I build it.',
  },
  {
    art: 'building',
    done: 'built',
    alt: 'The director watches the new website take shape on a phone and on the wall screen.',
    text: 'While I build, you can open the work on your own phone. I send you an update every two days.',
  },
  {
    art: 'studio',
    title: 'Why choose me',
    alt: 'A desk with a laptop at night, and six screens above it: a website, an admin panel, a payment card, a chat, an AI agent and a search page.',
    text: 'One person does the whole job: website, admin panel, payments, WhatsApp, AI agent and SEO.',
  },
  {
    art: 'keys',
    alt: 'Shoaib hands the director the access card.',
    text: 'You own all of it. The code, the domain, the hosting and the accounts are in your name.',
  },
  {
    art: 'stay',
    strips: strips(8, flat),
    alt: 'Months later Shoaib shows the director’s team the dashboard in the boardroom.',
    text: 'After launch I show your team how to use it. Then I stay, and keep fixing and improving it.',
  },
]

// Covered panels do not count as visible, so lazy pictures would arrive too late.
const PICTURE = { width: 1536, height: 1024, sizes: '(max-width: 48rem) 25rem, 100vw', loading: 'eager', fetchPriority: 'low' } as const

export function Comic() {
  return (
    <section aria-label="How I work and why to choose me" className="comic bar-coral bg-ground text-ink">
      <ComicStage count={SCENES.length}>
        {SCENES.map((scene, index) => (
          <div key={scene.art} className={`scene scene-${scene.art}`} style={{ '--i': index, '--strips': scene.strips } as React.CSSProperties}>
            <div className="scene-in">
              {scene.title && <h2 className="scene-title">{scene.title}</h2>}
              <Image src={`/story/${scene.art}.webp`} alt={scene.alt} {...PICTURE} className="scene-art" />
              {scene.done && <Image src={`/story/${scene.done}.webp`} alt="" {...PICTURE} className="scene-art scene-done" />}
              <p className="scene-caption text-title font-semibold">{scene.text}</p>
            </div>
          </div>
        ))}
      </ComicStage>
    </section>
  )
}
