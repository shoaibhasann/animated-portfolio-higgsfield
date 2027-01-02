'use client'

// A finger has no hover, so touching a key presses it down (see .key in globals.css).
// A quick tap is over before the key has moved, so a key stays down for at least this long.
const DOWN = 200

function press(event: React.PointerEvent) {
  const key = (event.target as Element).closest<HTMLElement>('.key')
  if (event.pointerType === 'mouse' || !key) return
  const since = String(event.timeStamp)
  key.dataset.pressed = since
  const stop = new AbortController()
  const release = (up: PointerEvent) => {
    if (up.pointerId !== event.pointerId) return
    stop.abort()
    // A newer tap on the same key keeps it down.
    setTimeout(() => key.dataset.pressed === since && delete key.dataset.pressed, DOWN - (up.timeStamp - event.timeStamp))
  }
  // A scroll that starts on a key ends in pointercancel.
  addEventListener('pointerup', release, { signal: stop.signal })
  addEventListener('pointercancel', release, { signal: stop.signal })
}

export function Keyboard({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <ul className={`keyboard ${className}`} onPointerDown={press}>
      {children}
    </ul>
  )
}
