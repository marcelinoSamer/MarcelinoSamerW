import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowUpRight, GithubLogo, LinkedinLogo, EnvelopeSimple } from '@phosphor-icons/react'
import Magnetic from './Magnetic'
import { scrollToHash, stopScroll } from '../lib/motion'
import { profile } from '../data/content'
import './Navbar.css'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Research', href: '#research' },
  { label: 'Stack', href: '#stack' },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  // Condensed state via IntersectionObserver on the top sentinel (no scroll listener).
  useEffect(() => {
    const sentinel = document.querySelector('.scroll-sentinel')
    if (!sentinel) return
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting), { threshold: 0 })
    io.observe(sentinel)
    return () => io.disconnect()
  }, [])

  // Lock scroll + close on Escape / route change.
  useEffect(() => {
    stopScroll(open)
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      stopScroll(false)
    }
  }, [open])

  const go = (href) => {
    setOpen(false)
    if (isHome) {
      scrollToHash(href)
    } else {
      navigate('/')
      requestAnimationFrame(() => setTimeout(() => scrollToHash(href), 360))
    }
  }

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <nav className="nav__pill">
          <Magnetic strength={0.2}>
            <Link to="/" className="nav__brand" aria-label={`${profile.name}, home`} onClick={() => setOpen(false)}>
              <span className="nav__mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22">
                  <circle cx="6" cy="6" r="2.1" fill="var(--accent)" />
                  <circle cx="18" cy="9" r="1.6" fill="var(--q-violet)" />
                  <circle cx="9" cy="18" r="1.6" fill="var(--q-indigo)" />
                  <g stroke="var(--accent-line)" strokeWidth="1">
                    <line x1="6" y1="6" x2="18" y2="9" />
                    <line x1="6" y1="6" x2="9" y2="18" />
                    <line x1="18" y1="9" x2="9" y2="18" />
                  </g>
                </svg>
              </span>
              <span className="nav__name">
                Marcelino<span className="nav__name-dim"> Sedhum</span>
              </span>
            </Link>
          </Magnetic>

          {isHome && (
            <ul className="nav__links">
              {links.map(({ label, href }) => (
                <li key={label}>
                  <Magnetic strength={0.3}>
                    <a href={href} onClick={(e) => { e.preventDefault(); go(href) }}>
                      {label}
                    </a>
                  </Magnetic>
                </li>
              ))}
            </ul>
          )}

          <div className="nav__right">
            {!isHome && (
              <Link to="/" className="nav__back-link" onClick={() => setOpen(false)}>Home</Link>
            )}
            <Magnetic strength={0.25} className="nav__cta-wrap">
              <a
                href="#contact"
                className="btn btn--primary nav__cta"
                onClick={(e) => { e.preventDefault(); go('#contact') }}
              >
                <span>Get in touch</span>
                <span className="btn__icon"><ArrowUpRight size={16} weight="bold" /></span>
              </a>
            </Magnetic>

            <button
              className={`nav__burger ${open ? 'is-open' : ''}`}
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              <span />
              <span />
            </button>
          </div>
        </nav>
      </header>

      <div className={`menu ${open ? 'menu--open' : ''}`} role="dialog" aria-modal="true" aria-hidden={!open}>
        <div className="menu__inner">
          <ul className="menu__links">
            {links.concat({ label: 'Get in touch', href: '#contact' }).map(({ label, href }, i) => (
              <li key={label} style={{ '--i': i }}>
                <a href={href} onClick={(e) => { e.preventDefault(); go(href) }}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="menu__foot" style={{ '--i': 5 }}>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubLogo size={22} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinLogo size={22} /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><EnvelopeSimple size={22} /></a>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar
