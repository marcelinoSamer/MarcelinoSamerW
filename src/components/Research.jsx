import Lattice from './Lattice'
import { research } from '../data/content'
import './Research.css'

function Research() {
  return (
    <section id="research" className="research">
      <div className="shell research__grid">
        <div className="research__aside">
          <h2 className="h-section" data-reveal>Research</h2>
          <p className="lede research__intro" data-reveal>
            Where the long game lives: the mathematics of staying secure after quantum
            machines arrive, and the models that learn from messy real-world data.
          </p>
        </div>

        <div className="research__list">
          {research.map((r) => (
            <article className="rcard panel" key={r.name} data-reveal-blur>
              <div className="rcard__inner panel__inner">
                <Lattice seed={r.seed} hue={r.hue} nodes={14} className="rcard__lattice" />
                <div className="rcard__head">
                  <span className={`rstatus rstatus--${r.status.toLowerCase()}`}>
                    <span className="rstatus__dot" aria-hidden="true" />
                    {r.status}
                  </span>
                </div>
                <h3 className="rcard__title">{r.name}</h3>
                <p className="rcard__blurb">{r.blurb}</p>
                <ul className="rcard__topics">
                  {r.topics.map((t) => (
                    <li className="pill" key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Research
