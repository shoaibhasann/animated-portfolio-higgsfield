'use client'

import { useEffect, useRef } from 'react'

// Counts which panel is due and writes it to --now; the CSS plays the change (see .comic-stage in globals.css).
// Chrome and Firefox start no transition from a value that a scroll timeline changes, so CSS alone would jump.
// A panel that is in stays until the page is this much of a scene further back, or a resting finger would flip it.
const HOLD = 0.35

export function ComicStage({ count, children }: { count: number; children: React.ReactNode }) {
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = stage.current!
    const comic = element.parentElement!
    let now = 0
    const update = () => {
      const done = -comic.getBoundingClientRect().top / (comic.offsetHeight - innerHeight)
      // A panel starts a little before its share of the scroll, like the CSS version.
      const due = (done + 0.03) * count
      if (due < now + 1 && due >= now - HOLD) return
      now = Math.min(count, Math.max(0, Math.floor(due)))
      element.style.setProperty('--now', String(now))
    }
    update()
    element.dataset.live = ''
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
    }
  }, [count])

  return (
    <div ref={stage} className="comic-stage">
      {children}
    </div>
  )
}
