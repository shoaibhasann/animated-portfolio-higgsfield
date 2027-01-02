// Counts which step of a pinned section is due. The CSS plays the change by time, so it never stops halfway.
// A step that is in stays until the page is this much of a step further back, or a resting finger would flip it.
const HOLD = 0.35

export function watchSteps(track: HTMLElement, count: number, apply: (now: number) => void) {
  let now = 0
  const update = () => {
    const done = -track.getBoundingClientRect().top / (track.offsetHeight - innerHeight)
    // A step starts a little before its share of the scroll.
    const due = (done + 0.03) * count
    if (due < now + 1 && due >= now - HOLD) return
    now = Math.min(count, Math.max(0, Math.floor(due)))
    apply(now)
  }
  update()
  addEventListener('scroll', update, { passive: true })
  addEventListener('resize', update)
  return () => {
    removeEventListener('scroll', update)
    removeEventListener('resize', update)
  }
}
