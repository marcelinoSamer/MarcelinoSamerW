import './About.css'

function About() {
  return (
    <section id="about" className="about">
      <div className="about__container">
        <h2 className="section-heading">
          <span className="section-heading__number">01.</span> About Me
        </h2>

        <div className="about__content">
          <div className="about__text">
            <p>
              Hello! I'm Marcelino — an undergraduate Computer Engineering &amp;
              Mathematics student at the American University in Cairo (AUC). I
              love working at the intersection of hardware design, quantum
              computing, and clean software architecture.
            </p>
            <p>
              From building pipelined RISC-V processors in Verilog and running
              quantum annealing experiments on D-Wave, to designing TypeScript
              backend services — I enjoy tackling problems across the full stack
              of computing.
            </p>
            <p>
              My long-term goal is to specialize in quantum algorithms, quantum
              information, and post-quantum cryptography. Here are some
              technologies I've been working with recently:
            </p>

            <ul className="about__tech-list">
              <li>TypeScript</li>
              <li>Python</li>
              <li>C++</li>
              <li>Verilog</li>
              <li>Qiskit</li>
              <li>Node.js</li>
            </ul>
          </div>

          <div className="about__image-wrapper">
            <div className="about__image">
              <img
                src="/photo.jpg"
                alt="Marcelino Sedhum"
                className="about__image-photo"
              />
              <div className="about__image-border" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
