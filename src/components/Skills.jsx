import Lattice from './Lattice'
import { skillGroups } from '../data/content'
import './Skills.css'

const { quantum, languages, hardware, now } = skillGroups

function Skills() {
  return (
    <section id="stack" className="stack">
      <div className="shell">
        <header className="stack__head">
          <h2 className="h-section" data-reveal>The stack</h2>
          <p className="lede" data-reveal>
            The tools I reach for, grouped by where they live: from gate-based quantum
            frameworks down to register-transfer Verilog.
          </p>
        </header>

        <div className="stack__bento" data-reveal>
          <div className="cell cell--quantum">
            <Lattice seed={71} hue={250} nodes={22} className="cell__lattice" />
            <div className="cell__body">
              <div className="cell__label">
                <h3>{quantum.title}</h3>
                <span>{quantum.note}</span>
              </div>
              <ul className="cell__items">
                {quantum.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="cell cell--lang">
            <h3>{languages.title}</h3>
            <ul className="cell__items">
              {languages.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="cell cell--hw">
            <h3>{hardware.title}</h3>
            <ul className="cell__items">
              {hardware.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="cell cell--now">
            <h3>{now.title}</h3>
            <p className="cell__now-line">{now.line}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
