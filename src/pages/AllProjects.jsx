import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, GithubLogo, ArrowUpRight } from '@phosphor-icons/react'
import Lattice from '../components/Lattice'
import { gsap, prefersReduced } from '../lib/motion'
import { allProjects, profile } from '../data/content'
import './AllProjects.css'

const GROUPS = {
  All: () => true,
  Quantum: (c) => c === 'Quantum computing',
  Hardware: (c) => c === 'Hardware / FPGA',
  Architecture: (c) => c === 'Architecture sim',
  Software: (c) => ['ML / Full-stack', 'Web app', 'Mobile app', 'Desktop app', 'Academic'].includes(c),
}

function AllProjects() {
  const [active, setActive] = useState('All')
  const root = useRef(null)
  const grid = useRef(null)

  const list = useMemo(() => allProjects.filter((p) => GROUPS[active](p.category)), [active])

  useEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      gsap.from('.archive__head > *', { opacity: 0, y: 26, duration: 0.85, stagger: 0.09, ease: 'expo.out' })
    }, root)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (prefersReduced()) return
    const els = grid.current?.querySelectorAll('.acard')
    if (els?.length) {
      gsap.fromTo(
        els,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.55, stagger: 0.04, ease: 'power3.out', overwrite: true },
      )
    }
  }, [active])

  return (
    <div className="archive" ref={root}>
      <div className="shell">
        <header className="archive__head">
          <Link to="/" className="archive__back">
            <ArrowLeft size={16} weight="bold" />
            <span>Back home</span>
          </Link>
          <h1 className="archive__title">The archive</h1>
          <p className="archive__sub">
            Everything I&apos;ve built, from quantum experiments and pipelined CPUs to the
            odd vending machine. {allProjects.length} projects, all on{' '}
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>.
          </p>

          <div className="archive__filters" role="tablist" aria-label="Filter projects">
            {Object.keys(GROUPS).map((g) => (
              <button
                key={g}
                className={`chip ${active === g ? 'chip--active' : ''}`}
                onClick={() => setActive(g)}
                role="tab"
                aria-selected={active === g}
              >
                {g}
              </button>
            ))}
          </div>
        </header>

        <div className="archive__grid" ref={grid}>
          {list.map((p, i) => (
            <article className="acard panel" key={p.name}>
              <div className="acard__inner panel__inner">
                <div className="acard__visual">
                  <Lattice seed={i + 5} hue={p.hue} nodes={13} className="acard__lattice" />
                  <span className="acard__category">{p.category}</span>
                </div>
                <div className="acard__body">
                  <h3 className="acard__title">{p.name}</h3>
                  <p className="acard__subtitle">{p.subtitle}</p>
                  <p className="acard__blurb">{p.blurb}</p>
                  <ul className="acard__tech">
                    {p.tech.map((t) => (
                      <li className="pill" key={t}>{t}</li>
                    ))}
                  </ul>
                  <div className="acard__links">
                    <a href={p.github} target="_blank" rel="noreferrer" className="acard__link">
                      <GithubLogo size={17} />
                      <span>Source</span>
                    </a>
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer" className="acard__link acard__link--accent">
                        <ArrowUpRight size={17} weight="bold" />
                        <span>Live</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AllProjects
