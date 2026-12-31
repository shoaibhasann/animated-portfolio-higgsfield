'use client'

import { useEffect, useRef } from 'react'

type Point = [number, number]

/* The string between the two cans. It swings when it first comes into view and each time the pointer crosses it. */
export function TinString({ box, from, to, className }: { box: string; from: Point; to: Point; className: string }) {
  const line = useRef<SVGPathElement>(null)
  const frame = useRef(0)
  const sag = Math.hypot(to[0] - from[0], to[1] - from[1]) * 0.12
  const curve = (swing: number) => {
    const middle = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2 + sag * swing]
    return `M${from} Q${middle} ${to}`
  }

  function pluck() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    cancelAnimationFrame(frame.current)
    const start = performance.now()
    const step = (now: number) => {
      const time = Math.max(0, now - start) / 1000
      line.current?.setAttribute('d', curve(time < 1.6 ? 2.4 * Math.exp(-time * 3) * Math.sin(time * 38) : 0))
      if (time < 1.6) frame.current = requestAnimationFrame(step)
    }
    frame.current = requestAnimationFrame(step)
  }

  useEffect(() => {
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        seen.disconnect()
        pluck()
      },
      { rootMargin: '0px 0px -25% 0px' },
    )
    seen.observe(line.current!)
    return () => {
      seen.disconnect()
      cancelAnimationFrame(frame.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <svg viewBox={box} aria-hidden="true" className={`pointer-events-none absolute inset-x-0 top-0 overflow-visible ${className}`}>
      <path ref={line} d={curve(0)} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <path d={curve(0)} fill="none" stroke="transparent" strokeWidth="36" vectorEffect="non-scaling-stroke" pointerEvents="stroke" onPointerEnter={pluck} />
    </svg>
  )
}
