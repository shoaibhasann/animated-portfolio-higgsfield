'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { PROJECTS } from './projects'

export function Bars() {
  const [open, setOpen] = useState<number | null>(null)
  const wasOpen = useRef(false)

  return (
    <ul
      className="bars mt-8 lg:mt-12"
      data-open={open !== null}
      onPointerLeave={(event) => event.pointerType === 'mouse' && setOpen(null)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(null)}
    >
      {PROJECTS.map((project, index) => (
        <li key={project.client} style={{ '--i': index, '--odd': index % 2, '--down': open !== null && index > open ? 1 : 0 } as React.CSSProperties}>
          <a
            href={project.href}
            className={`bar bg-ground text-ink ${project.tone} ${project.layout}`}
            data-open={open === index}
            onPointerEnter={(event) => event.pointerType === 'mouse' && setOpen(index)}
            onFocus={() => setOpen(index)}
            onPointerDown={() => {
              wasOpen.current = open === index
            }}
            onClick={(event) => {
              // With no hover, the first tap opens a closed bar and the second follows the link.
              if (!wasOpen.current && matchMedia('(min-width: 72rem)').matches) event.preventDefault()
              wasOpen.current = true
              setOpen(index)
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
  )
}
