'use client'

import { useEffect, useRef } from 'react'
import { watchSteps } from './steps'

// Writes the panel that is due to --now; the CSS plays the change (see .comic-stage in globals.css).
// Chrome and Firefox start no transition from a value that a scroll timeline changes, so CSS alone would jump.
export function ComicStage({ count, children }: { count: number; children: React.ReactNode }) {
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = stage.current!
    const stop = watchSteps(element.parentElement!, count, (now) => element.style.setProperty('--now', String(now)))
    element.dataset.live = ''
    return stop
  }, [count])

  return (
    <div ref={stage} className="comic-stage">
      {children}
    </div>
  )
}
