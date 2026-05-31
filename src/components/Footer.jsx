import { GithubLogo, LinkedinLogo, EnvelopeSimple, ArrowUp } from '@phosphor-icons/react'
import Magnetic from './Magnetic'
import { scrollToHash } from '../lib/motion'
import { profile } from '../data/content'
import './Footer.css'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__name">{profile.name}</span>
            <p className="footer__tag">From qubits to silicon to clean code.</p>
          </div>

          <Magnetic strength={0.25}>
            <button
              className="footer__top-btn"
              onClick={() => scrollToHash('#')}
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <span className="footer__top-icon"><ArrowUp size={16} weight="bold" /></span>
            </button>
          </Magnetic>
        </div>

        <div className="footer__bottom">
          <p className="footer__credit">
            Designed and built by {profile.name}. {year}.
          </p>
          <div className="footer__socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GithubLogo size={21} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinLogo size={21} /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><EnvelopeSimple size={21} /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
