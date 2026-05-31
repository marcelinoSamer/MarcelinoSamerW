import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReduced } from '../lib/motion'
import { manifesto, about, techMarquee, profile } from '../data/content'
import portrait from '../assets/myphoto.jpeg'
import './About.css'

function About() {
  const root = useRef(null)

  useEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      // Word-by-word brighten as the manifesto scrolls through.
      gsap.to('.about__w', {
        opacity: 1,
        stagger: 0.4,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about__manifesto',
          start: 'top 78%',
          end: 'bottom 62%',
          scrub: true,
        },
      })
      // Gentle portrait parallax.
      gsap.to('.about__portrait img', {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about__portrait',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" className="about" ref={root}>
      <div className="shell">
        <p className="about__manifesto">
          {manifesto.map((line, li) => (
            <span className="about__line" key={li}>
              {line.split(' ').map((w, wi) => (
                <span className="about__w" key={wi}>
                  {w}{' '}
                </span>
              ))}
            </span>
          ))}
        </p>

        <div className="about__grid">
          <div className="about__portrait" data-reveal-blur>
            <div className="panel">
              <div className="panel__inner">
                <img src={portrait} alt={`${profile.name}, on the AUC campus`} loading="lazy" />
              </div>
            </div>
            <div className="about__portrait-glow" aria-hidden="true" />
          </div>

          <div className="about__body">
            {about.map((p, i) => (
              <p key={i} className="about__para" data-reveal>
                {p}
              </p>
            ))}

            <dl className="about__facts" data-reveal>
              <div>
                <dt>Based in</dt>
                <dd>Cairo, Egypt</dd>
              </div>
              <div>
                <dt>Studying</dt>
                <dd>Computer Engineering & Mathematics</dd>
              </div>
              <div>
                <dt>Long game</dt>
                <dd>Quantum algorithms & post-quantum crypto</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[...techMarquee, ...techMarquee].map((t, i) => (
            <span className="marquee__item" key={i}>
              {t}
              <span className="marquee__sep">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
