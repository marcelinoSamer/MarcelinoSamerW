import { Link } from 'react-router-dom'
import './Projects.css'

const projects = [
  {
    title: 'FlavorFlow Craft — AI Menu Intelligence',
    description:
      'AI-powered menu intelligence & inventory optimization platform for the Deloitte × AUC Hackathon. Analyzes 2M+ restaurant transactions using BCG matrix classification, demand forecasting (Gradient Boosting, R² = 0.62), and an LLM-powered chat assistant (Groq llama-3.3-70b).',
    tech: ['Python', 'FastAPI', 'React', 'Scikit-learn', 'Groq LLM'],
    github: 'https://github.com/marcelinoSamer/DIHxAUC_Model',
    live: 'https://di-hx-auc-model.vercel.app',
    image: '🍽️',
  },
  {
    title: 'femtoRV32 — Pipelined RISC-V CPU',
    description:
      'A pipelined RV32I RISC-V processor implemented on the Nexys A7 FPGA. Supports all 42 base integer instructions with hazard detection, data forwarding, and a unified single-ported memory. Achieved an effective CPI of 2.',
    tech: ['Verilog', 'RISC-V', 'FPGA', 'Vivado'],
    github: 'https://github.com/marcelinoSamer/pipelined_RV32ICPU',
    live: null,
    image: '⚙️',
  },
  {
    title: 'Tomasulo Simulator',
    description:
      'A full Tomasulo algorithm simulator with a React GUI. Implements issue, execute, write, and commit pipeline stages with reservation stations, reorder buffer, configurable latencies, and static branch prediction.',
    tech: ['TypeScript', 'React', 'Vite', 'Jest'],
    github: 'https://github.com/marcelinoSamer/tomasulo_simulator',
    live: 'https://tomasulosimulator.vercel.app',
    image: '🔄',
  },
  {
    title: 'SitSatSat — Quantum 3SAT Solver',
    description:
      'Explores quantum annealing to solve the classic 3SAT problem, maximizing satisfied clauses in Boolean formulas using D-Wave\'s quantum annealer. Demonstrates the power of quantum optimization.',
    tech: ['Python', 'D-Wave Ocean', 'Quantum Annealing'],
    github: 'https://github.com/marcelinoSamer/SitSatSat',
    live: null,
    image: '🔬',
  },
  {
    title: 'Quantum Prime Patterns',
    description:
      'Uses a Quantum Random Number Generator (QRNG) to sample numbers and compute the ratio of primes in a set, empirically demonstrating Riemann\'s conjecture. More accurate than the asymptotic 1/ln(N) formula for finite N.',
    tech: ['Python', 'Qiskit', 'Jupyter', 'Quantum Computing'],
    github: 'https://github.com/marcelinoSamer/QuantumPrimePatterns',
    live: null,
    image: '🧮',
  },
]

function ProjectCard({ project, index }) {
  const isReversed = index % 2 !== 0

  return (
    <div className={`project-card ${isReversed ? 'project-card--reversed' : ''}`}>
      <div className="project-card__image">
        <div className="project-card__image-placeholder">
          <span>{project.image}</span>
        </div>
      </div>

      <div className="project-card__content">
        <p className="project-card__overline">Featured Project</p>
        <h3 className="project-card__title">{project.title}</h3>
        <div className="project-card__description">
          <p>{project.description}</p>
        </div>
        <ul className="project-card__tech">
          {project.tech.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        <div className="project-card__links">
          <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
          </a>
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" aria-label="Live Demo">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="projects__container">
        <h2 className="section-heading">
          <span className="section-heading__number">02.</span> Things I've Built
        </h2>

        <div className="projects__list">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        <div className="projects__view-all">
          <Link to="/projects" className="btn btn--outline">
            View Full Project Archive
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Projects
