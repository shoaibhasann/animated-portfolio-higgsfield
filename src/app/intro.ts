// The opening of the home page: the name alone on black with a line that loads under it. The line then
// opens into the screen, and the two words move to their places (see [data-intro] in globals.css).
// It runs right after the name is parsed, so nothing else has been painted yet.
// It plays once per browser. A browser that blocks storage cannot remember that, so it skips the opening.
export const INTRO = `(() => {
  const root = document.documentElement
  const how = performance.getEntriesByType('navigation')[0]?.type
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || how === 'back_forward' || location.hash) return
  try {
    if (localStorage.getItem('intro')) return
    localStorage.setItem('intro', 'seen')
  } catch {
    return
  }
  history.scrollRestoration = 'manual'
  root.dataset.intro = 'wait'

  const wait = (ms) => new Promise((done) => setTimeout(done, ms))
  const set = (key, px) => root.style.setProperty('--intro-' + key, px + 'px')
  const place = () => {
    scrollTo(0, 0)
    const name = document.querySelector('.hero-name')
    const [a, b] = [...name.children].map((word) => word.getBoundingClientRect())
    const box = name.getBoundingClientRect()
    const face = document.querySelector('.portrait').getBoundingClientRect()
    const wide = root.clientWidth
    const space = a.height * 0.2
    const left = (wide - a.width - b.width - space) / 2
    const line = innerHeight / 2 + a.height * 0.72
    set('y', innerHeight / 2 - box.top - box.height / 2)
    set('a', left - a.left)
    set('b', left + a.width + space - b.left)
    // The line, as distances from the edges of the screen, and the same opening seen from the portrait.
    set('side', left)
    set('top', line)
    set('bottom', innerHeight - line - 3)
    set('face-top', face.top)
    set('face-bottom', innerHeight - face.bottom)
    set('face-left', face.left)
    set('face-right', wide - face.right)
  }
  const ready = () => document.querySelector('.portrait img').decode().catch(() => {})

  Promise.race([document.fonts.ready, wait(1000)])
    .then(() => wait(0))
    .then(() => {
      place()
      root.dataset.intro = 'name'
      // The line needs 1.7 seconds; a slow picture gets three at most.
      return Promise.all([wait(1750), Promise.race([ready(), wait(3000)])])
    })
    .then(() => { root.dataset.intro = 'open'; return wait(2700) })
    .catch(() => {})
    .then(() => { root.dataset.intro = 'done'; history.scrollRestoration = 'auto' })
})()`
