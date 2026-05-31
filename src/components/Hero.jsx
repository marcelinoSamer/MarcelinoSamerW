import { useEffect, useRef } from 'react'
import { ArrowUpRight, ArrowDown } from '@phosphor-icons/react'
import QuantumField from './QuantumField'
import Magnetic from './Magnetic'
import { gsap, prefersReduced, scrollToHash } from '../lib/motion'
import { profile } from '../data/content'
import './Hero.css'

const TITLE = ['From', 'qubits', 'to', 'silicon', 'to', 'clean', 'code.']
const ACCENT = new Set(['qubits'])

function Hero() {
  const root = useRef(null)

  useEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.from('.hero__field', { opacity: 0, duration: 1.4 })
        .from('.hero__eyebrow', { opacity: 0, y: 18, duration: 0.8 }, 0.2)
        .from('.hero__word', { yPercent: 118, duration: 1.1, stagger: 0.07 }, 0.28)
        .from('.hero__sub', { opacity: 0, y: 22, duration: 0.9 }, '-=0.7')
        .from('.hero__cta > *', { opacity: 0, y: 20, duration: 0.8, stagger: 0.1 }, '-=0.6')
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="hero">
      <div className="hero__field">
        <QuantumField />
      </div>
      <div className="hero__wash" aria-hidden="true" />

      <div className="shell hero__content" ref={root}>
        <p className="hero__eyebrow eyebrow">Computer engineer / quantum researcher</p>

        <h1 className="hero__title">
          {TITLE.map((w, i) => (
            <span className="hero__mask" key={i}>
              <span className={`hero__word ${ACCENT.has(w) ? 'accent' : ''}`}>{w}</span>
            </span>
          ))}
        </h1>

        <p className="hero__sub">
          I'm {profile.name}, building hardware, software, and quantum systems at the
          American University in Cairo.
        </p>

        <div className="hero__cta">
          <Magnetic strength={0.25}>
            <a
              href="#work"
              className="btn btn--primary"
              onClick={(e) => { e.preventDefault(); scrollToHash('#work') }}
            >
              <span>View work</span>
              <span className="btn__icon"><ArrowDown size={16} weight="bold" /></span>
            </a>
          </Magnetic>
          <Magnetic strength={0.25}>
            <a
              href="#contact"
              className="btn btn--ghost"
              onClick={(e) => { e.preventDefault(); scrollToHash('#contact') }}
            >
              <span>Get in touch</span>
              <span className="btn__icon"><ArrowUpRight size={16} weight="bold" /></span>
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  )
}

export default Hero
