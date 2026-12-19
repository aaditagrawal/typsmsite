export function watchNavbarScroll(
  viewport: Window,
  setScrolled: (scrolled: boolean) => void
) {
  const onScroll = () => setScrolled(viewport.scrollY > 16)
  viewport.addEventListener("scroll", onScroll, { passive: true })
  onScroll()
  return () => viewport.removeEventListener("scroll", onScroll)
}
