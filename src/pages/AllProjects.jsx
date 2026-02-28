import { Link } from 'react-router-dom'
import './AllProjects.css'

const allProjects = [
  {
    title: 'FlavorFlow Craft',
    description:
      'AI-powered menu intelligence & inventory optimization for the Deloitte × AUC Hackathon. Analyzes 2M+ restaurant transactions using BCG matrix classification, demand forecasting (R² = 0.62), and an LLM-powered chat assistant.',
    tech: ['Python', 'FastAPI', 'React', 'Scikit-learn', 'Groq LLM'],
    github: 'https://github.com/marcelinoSamer/DIHxAUC_Model',
    live: 'https://di-hx-auc-model.vercel.app',
    category: 'ML / Full-Stack',
  },
  {
    title: 'femtoRV32 — Pipelined RISC-V CPU',
    description:
      'A pipelined RV32I RISC-V processor on the Nexys A7 FPGA. Supports all 42 base integer instructions with hazard detection, data forwarding, and a unified single-ported memory. Achieved CPI of 2.',
    tech: ['Verilog', 'RISC-V', 'FPGA', 'Vivado'],
    github: 'https://github.com/marcelinoSamer/pipelined_RV32ICPU',
    live: null,
    category: 'Hardware / FPGA',
  },
  {
    title: 'SitSatSat — Quantum 3SAT Solver',
    description:
      'Explores quantum annealing to solve the classic 3SAT problem, maximizing satisfied clauses in Boolean formulas using D-Wave\'s quantum annealer.',
    tech: ['Python', 'D-Wave Ocean', 'Quantum Annealing'],
    github: 'https://github.com/marcelinoSamer/SitSatSat',
    live: null,
    category: 'Quantum Computing',
  },
  {
    title: 'Quantum Prime Patterns',
    description:
      'Uses a Quantum Random Number Generator to sample numbers and compute the ratio of primes, empirically demonstrating Riemann\'s conjecture. More accurate than 1/ln(N) for finite N.',
    tech: ['Python', 'Qiskit', 'Jupyter'],
    github: 'https://github.com/marcelinoSamer/QuantumPrimePatterns',
    live: null,
    category: 'Quantum Computing',
  },
  {
    title: 'Tomasulo Simulator',
    description:
      'A full Tomasulo algorithm simulator with a React GUI. Implements issue, execute, write, and commit stages with reservation stations, reorder buffer, and configurable functional unit latencies.',
    tech: ['TypeScript', 'React', 'Vite', 'Jest'],
    github: 'https://github.com/marcelinoSamer/tomasulo_simulator',
    live: 'https://tomasulosimulator.vercel.app',
    category: 'Architecture Sim',
  },
  {
    title: 'ta2etAmal',
    description:
      'A TypeScript + React web application built with Vite, featuring anti-crawler protections and a clean component architecture. Deployed on Vercel.',
    tech: ['TypeScript', 'React', 'Vite', 'Vercel'],
    github: 'https://github.com/marcelinoSamer/ta2etAmal',
    live: 'https://ta2etamal.vercel.app',
    category: 'Web App',
  },
  {
    title: 'Cache Simulator',
    description:
      'A C++ simulator for an n-way set-associative cache memory with configurable parameters and multiple replacement policies. Byte-addressable memory simulation.',
    tech: ['C++', 'CMake'],
    github: 'https://github.com/marcelinoSamer/cacheSim',
    live: null,
    category: 'Architecture Sim',
  },
  {
    title: '8×8 Serial-Parallel Multiplier',
    description:
      'An 8×8 bit serial-parallel multiplier implemented in Verilog, designed for efficient hardware multiplication on FPGA.',
    tech: ['Verilog', 'FPGA'],
    github: 'https://github.com/marcelinoSamer/8-8_SPM',
    live: null,
    category: 'Hardware / FPGA',
  },
  {
    title: 'Z16 Single-Cycle CPU',
    description:
      'A single-cycle CPU implementation for the Z16 ISA — a 16-bit RISC-V inspired instruction set architecture.',
    tech: ['Verilog', 'Z16 ISA'],
    github: 'https://github.com/marcelinoSamer/Z16_singleCycleCPU',
    live: null,
    category: 'Hardware / FPGA',
  },
  {
    title: 'COVISION',
    description:
      'An Android app built for the NASA Space Apps Cairo 2021 Hackathon to track and visualize COVID-19 cases with an interactive interface.',
    tech: ['Java', 'Android Studio'],
    github: 'https://github.com/marcelinoSamer/COVISION',
    live: null,
    category: 'Mobile App',
  },
  {
    title: 'Huffman File Zipper',
    description:
      'A Qt/C++ desktop file archiver with high compression ratio based on Huffman coding. Semester project for Applied Data Structures (CSCE 2211) at AUC.',
    tech: ['C++', 'Qt', 'Huffman Coding'],
    github: 'https://github.com/marcelinoSamer/huffman-file-zipper',
    live: null,
    category: 'Desktop App',
  },
  {
    title: 'TheVendor',
    description:
      'CS2 Lab final project (CSCE 1102) — a vending machine simulation program showcasing C++ fundamentals and object-oriented design.',
    tech: ['C++', 'Makefile'],
    github: 'https://github.com/marcelinoSamer/TheVendor',
    live: null,
    category: 'Academic',
  },
]

function AllProjects() {
  return (
    <div className="all-projects-page">
      <div className="all-projects-page__container">
        <Link to="/" className="all-projects-page__back">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back Home
        </Link>

        <h1 className="all-projects-page__title">All Projects</h1>
        <p className="all-projects-page__subtitle">
          A complete archive of every project I've built — from quantum experiments
          to pipelined CPUs to web apps.
        </p>

        <div className="all-projects-page__grid">
          {allProjects.map((project) => (
            <div key={project.title} className="mini-project-card">
              <div className="mini-project-card__header">
                <svg className="mini-project-card__folder" xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                </svg>
                <div className="mini-project-card__links">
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

              <h3 className="mini-project-card__title">{project.title}</h3>
              <p className="mini-project-card__description">{project.description}</p>

              <div className="mini-project-card__footer">
                <span className="mini-project-card__category">{project.category}</span>
                <ul className="mini-project-card__tech">
                  {project.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AllProjects
