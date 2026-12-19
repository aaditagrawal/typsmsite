import { watchNavbarScroll } from "../src/lib/navbar-scroll"

type Offset = 0 | 16 | 17 | 280
let mounted = false
let scrolled = false
let listener: (() => void) | null = null
let cleanup: (() => void) | null = null
const viewport = {
  scrollY: 0,
  addEventListener(name: string, fn: () => void) {
    if (name === "scroll") listener = fn
  },
  removeEventListener(name: string, fn: () => void) {
    if (name === "scroll" && fn === listener) listener = null
  },
}

export function hydrate(restored: Offset) {
  if (mounted) return
  viewport.scrollY = restored
  scrolled = false
  mounted = true
  cleanup = watchNavbarScroll(viewport as Window, (value) => {
    scrolled = value
  })
}

export function scroll(to: Offset) {
  if (!mounted) return
  viewport.scrollY = to
  listener?.()
}

export function unmount() {
  if (!mounted) return
  cleanup?.()
  cleanup = null
  mounted = false
}

export const tracksPosition = () =>
  !mounted || scrolled === viewport.scrollY > 16
export const listensOnlyWhileMounted = () => mounted === (listener !== null)
