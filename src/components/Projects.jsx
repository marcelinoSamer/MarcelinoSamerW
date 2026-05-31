import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { GithubLogo, ArrowUpRight, ArrowRight } from '@phosphor-icons/react'
import Lattice from './Lattice'
import { gsap } from '../lib/motion'
import { featuredProjects } from '../data/content'
import './Projects.css'

function Projects() {
  const wrap = useRef(null)
  const track = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const getDistance = () => track.current.scrollWidth - window.innerWidth
      const tween = gsap.to(track.current, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrap.current,
          start: 'top top',
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      })
      gsap.fromTo(
        '.work__bar',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap.current,
            start: 'top top',
            end: () => `+=${getDistance()}`,
            scrub: true,
          },
        },
      )
      return () => tween.kill()
    })
    return () => mm.revert()
  }, [])

  return (
    <section id="work" className="work">
      <div className="work__pin" ref={wrap}>
        <div className="work__track" ref={track}>
          <div className="work__intro">
            <h2 className="h-section">
              Selected<br />work
            </h2>
            <p className="lede work__intro-lede">
              Five projects across machine learning, computer architecture, and quantum
              computing. Source is linked on every one.
            </p>
          </div>

          {featuredProjects.map((p) => (
            <article className="work-card panel" key={p.name}>
              <div className="work-card__inner panel__inner">
                <div className="work-card__visual">
                  <Lattice seed={p.seed} hue={p.hue} nodes={18} className="work-card__lattice" />
                  <span className="work-card__domain">{p.domain}</span>
                </div>

                <div className="work-card__content">
                  <h3 className="work-card__title">{p.name}</h3>
                  <p className="work-card__subtitle">{p.subtitle}</p>
                  <p className="work-card__blurb">{p.blurb}</p>

                  <ul className="work-card__tech">
                    {p.tech.map((t) => (
                      <li className="pill" key={t}>{t}</li>
                    ))}
                  </ul>

                  <div className="work-card__links">
                    <a href={p.github} target="_blank" rel="noreferrer" className="work-card__link">
                      <GithubLogo size={18} weight="regular" />
                      <span>Source</span>
                    </a>
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer" className="work-card__link work-card__link--accent">
                        <ArrowUpRight size={18} weight="bold" />
                        <span>Live demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}

          <div className="work__outro">
            <p className="work__outro-num">+12</p>
            <p className="work__outro-text">more in the archive, from a Huffman zipper to a Z16 CPU.</p>
            <Link to="/projects" className="btn btn--primary">
              <span>View full archive</span>
              <span className="btn__icon"><ArrowRight size={16} weight="bold" /></span>
            </Link>
          </div>
        </div>

        <div className="work__bar-track" aria-hidden="true">
          <div className="work__bar" />
        </div>
      </div>
    </section>
  )
}

export default Projects
