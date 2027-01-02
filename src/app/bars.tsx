'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { PROJECTS } from './projects'
import { watchSteps } from './steps'

export function Bars() {
  const [open, setOpen] = useState<number | null>(null)
  const wasOpen = useRef(false)
  const track = useRef<HTMLDivElement>(null)
  const row = useRef<HTMLUListElement>(null)

  // On a phone the cards are a pinned deck and the scroll opens them in turn. Only the CSS knows when.
  const isDeck = () => getComputedStyle(row.current!).position === 'sticky'

  useEffect(
    () => watchSteps(track.current!, PROJECTS.length, (now) => isDeck() && setOpen(Math.min(now, PROJECTS.length - 1))),
    [],
  )

  // A window that grows from phone to desktop size must not keep the deck's open card.
  useEffect(() => {
    const wide = matchMedia('(min-width: 48rem)')
    const shut = () => wide.matches && setOpen(null)
    wide.addEventListener('change', shut)
    return () => wide.removeEventListener('change', shut)
  }, [])

  function show(index: number) {
    setOpen(index)
    if (!isDeck()) return
    // Move the page to the middle of this card's share. While the deck is pinned nobody sees that jump.
    const { top, height } = track.current!.getBoundingClientRect()
    const travel = height - innerHeight
    const pinned = top <= 0 && -top <= travel
    scrollTo({ top: scrollY + top + ((index + 0.5) / PROJECTS.length) * travel, behavior: pinned ? 'instant' : 'smooth' })
  }

  return (
    <div ref={track} className="bars-track mt-8 lg:mt-12">
      <ul
        ref={row}
        className="bars"
        data-open={open !== null}
        onPointerLeave={(event) => event.pointerType === 'mouse' && !isDeck() && setOpen(null)}
        onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && !isDeck() && setOpen(null)}
      >
        {PROJECTS.map((project, index) => (
          <li key={project.client} style={{ '--i': index, '--odd': index % 2, '--down': open !== null && index > open ? 1 : 0 } as React.CSSProperties}>
            <a
              href={project.href}
              className={`bar bg-ground text-ink ${project.tone} ${project.layout}`}
              data-open={open === index}
              onPointerEnter={(event) => event.pointerType === 'mouse' && !isDeck() && setOpen(index)}
              onFocus={() => show(index)}
              onPointerDown={() => {
                wasOpen.current = open === index
              }}
              onClick={(event) => {
                // With no hover, the first tap opens a closed bar and the second follows the link.
                if (!wasOpen.current && (isDeck() || matchMedia('(min-width: 72rem)').matches)) event.preventDefault()
                if (!wasOpen.current) show(index)
                wasOpen.current = true
              }}
            >
              <div className="bar-in">
                <Image
                  src={project.art.src}
                  alt=""
                  width={project.art.width}
                  height={project.art.height}
                  sizes={project.layout === 'water' ? '(min-width: 1344px) 1232px, 140vw' : '(min-width: 768px) 720px, 110vw'}
                  className="bar-art"
                />
                <h3 className="bar-name">{project.client}</h3>
                <p aria-hidden="true" className="bar-side text-heading font-semibold tracking-tight whitespace-nowrap">
                  {project.figure}
                </p>
                <p className="bar-copy">{project.text}</p>
                <p className="bar-name bar-figure">{project.figure}</p>
                <p className="bar-note text-small text-muted">{project.note}</p>
                <span className="bar-link button border border-current">{project.link}</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
