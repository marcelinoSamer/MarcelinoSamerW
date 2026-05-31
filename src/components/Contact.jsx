import { ArrowUpRight } from '@phosphor-icons/react'
import Magnetic from './Magnetic'
import { profile } from '../data/content'
import './Contact.css'

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact__glow" aria-hidden="true" />
      <div className="shell contact__inner">
        <h2 className="contact__title" data-reveal>
          Let&apos;s build something
          <br />
          worth measuring.
        </h2>

        <p className="contact__sub" data-reveal>
          Research collaborations, quantum computing projects, or a good argument about
          math and CS. I read every message that lands.
        </p>

        <div className="contact__actions" data-reveal>
          <Magnetic strength={0.3}>
            <a href={`mailto:${profile.email}`} className="btn btn--primary btn--lg">
              <span>Get in touch</span>
              <span className="btn__icon"><ArrowUpRight size={18} weight="bold" /></span>
            </a>
          </Magnetic>
          <a href={`mailto:${profile.email}`} className="contact__email">
            {profile.email}
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact
