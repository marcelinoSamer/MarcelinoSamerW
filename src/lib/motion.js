import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

export const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

let lenis = null

/**
 * App-level: Lenis smooth scroll driven by GSAP's ticker, so ScrollTrigger and
 * Lenis share one rAF loop. No-op (native scroll) under reduced motion.
 */
export function useSiteMotion() {
  useEffect(() => {
    if (prefersReduced()) return

    lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 1 })
    if (import.meta.env.DEV) window.__lenis = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    if (document.fonts?.ready) document.fonts.ready.then(refresh)

    return () => {
      window.removeEventListener('load', refresh)
      gsap.ticker.remove(tick)
      lenis?.destroy()
      lenis = null
    }
  }, [])
}

/** Smooth-scroll to a hash target (or top), with native fallback. */
export function scrollToHash(hash) {
  const target = hash && hash !== '#' ? document.querySelector(hash) : 0
  if (target === null) return
  if (lenis) {
    lenis.scrollTo(target, { offset: -10, duration: 1.15 })
  } else if (typeof target === 'number') {
    window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' })
  } else {
    target.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth' })
  }
}

export function stopScroll(stop) {
  if (!lenis) return
  stop ? lenis.stop() : lenis.start()
}

/** Jump to top instantly (used on route change). */
export function scrollTopInstant() {
  if (lenis) lenis.scrollTo(0, { immediate: true })
  else window.scrollTo(0, 0)
  ScrollTrigger.refresh()
}

/**
 * Scoped scroll-reveal. Attach the returned ref to a wrapper; any descendant
 * with [data-reveal] / [data-reveal-blur] fades up as it enters the viewport.
 */
export function useReveal(deps = []) {
  const ref = useRef(null)
  useEffect(() => {
    const root = ref.current
    if (!root || !document.documentElement.classList.contains('has-motion')) return

    const ctx = gsap.context(() => {
      const fade = root.querySelectorAll('[data-reveal]')
      const blur = root.querySelectorAll('[data-reveal-blur]')
      if (fade.length) {
        ScrollTrigger.batch(fade, {
          start: 'top 88%',
          onEnter: (b) =>
            gsap.to(b, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08, overwrite: true }),
        })
      }
      if (blur.length) {
        ScrollTrigger.batch(blur, {
          start: 'top 90%',
          onEnter: (b) =>
            gsap.to(b, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.1, ease: 'power3.out', stagger: 0.1, overwrite: true }),
        })
      }
    }, ref)

    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return ref
}
