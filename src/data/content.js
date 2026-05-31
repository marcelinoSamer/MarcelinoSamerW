// Single source of truth for site content.
// All titles split into name + subtitle so no em-dashes are needed anywhere.

export const profile = {
  name: 'Marcelino Sedhum',
  first: 'Marcelino',
  role: 'Computer Engineer & Quantum Researcher',
  school: 'American University in Cairo',
  email: 'marcelino.sedhum@aucegypt.edu',
  github: 'https://github.com/marcelinoSamer',
  linkedin: 'https://www.linkedin.com/in/marcelino-sedhum-599aa5324/',
}

// Manifesto lines for the scroll-scrub reveal in About.
export const manifesto = [
  'I work at the seam between physics and logic,',
  'from pipelined RISC-V processors in Verilog',
  'to quantum annealing on real D-Wave hardware',
  'to the clean backend systems that hold it all together.',
]

export const about = [
  "I'm an undergraduate studying Computer Engineering and Mathematics at the American University in Cairo. I like living where hardware design, quantum computing, and well-built software meet.",
  'My long-term focus is quantum algorithms, quantum information, and post-quantum cryptography. The short-term version is simpler: build hard things, measure them honestly, and make them fast.',
]

export const techMarquee = [
  'TypeScript', 'Python', 'C++', 'Verilog', 'Qiskit', 'PennyLane',
  'D-Wave Ocean', 'RISC-V', 'FPGA', 'Vivado', 'Node.js', 'React',
  'Linux', 'Post-Quantum Crypto', 'Scikit-learn', 'FastAPI',
]

// Featured work for the horizontal "lab". seed/hue drive the generative motif.
export const featuredProjects = [
  {
    name: 'FlavorFlow Craft',
    subtitle: 'AI menu intelligence',
    domain: 'Machine learning',
    blurb:
      'Menu intelligence and inventory optimization for the Deloitte x AUC hackathon. Reads 2M+ restaurant transactions through BCG-matrix classification, demand forecasting with gradient boosting (R squared 0.62), and an LLM chat assistant on Groq llama-3.3-70b.',
    tech: ['Python', 'FastAPI', 'React', 'Scikit-learn', 'Groq LLM'],
    github: 'https://github.com/marcelinoSamer/DIHxAUC_Model',
    live: 'https://di-hx-auc-model.vercel.app',
    seed: 17,
    hue: 188,
  },
  {
    name: 'femtoRV32',
    subtitle: 'Pipelined RISC-V CPU',
    domain: 'Computer architecture',
    blurb:
      'A pipelined RV32I processor on the Nexys A7 FPGA. All 42 base integer instructions, with hazard detection, data forwarding, and a unified single-ported memory. Lands an effective CPI of 2.',
    tech: ['Verilog', 'RISC-V', 'FPGA', 'Vivado'],
    github: 'https://github.com/marcelinoSamer/pipelined_RV32ICPU',
    live: null,
    seed: 4,
    hue: 205,
  },
  {
    name: 'SitSatSat',
    subtitle: 'Quantum 3SAT solver',
    domain: 'Quantum computing',
    blurb:
      "Uses quantum annealing to attack the classic 3SAT problem, maximizing satisfied clauses in Boolean formulas on D-Wave's annealer. A small, sharp demonstration of quantum optimization in practice.",
    tech: ['Python', 'D-Wave Ocean', 'Annealing'],
    github: 'https://github.com/marcelinoSamer/SitSatSat',
    live: null,
    seed: 29,
    hue: 262,
  },
  {
    name: 'Quantum Prime Patterns',
    subtitle: 'QRNG prime sampling',
    domain: 'Quantum + mathematics',
    blurb:
      "A quantum random number generator samples integers to estimate the density of primes in a set, an empirical look at Riemann's conjecture that beats the asymptotic 1/ln(N) estimate for finite N.",
    tech: ['Python', 'Qiskit', 'Jupyter'],
    github: 'https://github.com/marcelinoSamer/QuantumPrimePatterns',
    live: null,
    seed: 41,
    hue: 240,
  },
  {
    name: 'Tomasulo Simulator',
    subtitle: 'Out-of-order execution, visualized',
    domain: 'Computer architecture',
    blurb:
      'A full Tomasulo algorithm simulator with a React interface. Issue, execute, write, and commit stages with reservation stations, a reorder buffer, configurable unit latencies, and static branch prediction.',
    tech: ['TypeScript', 'React', 'Vite', 'Jest'],
    github: 'https://github.com/marcelinoSamer/tomasulo_simulator',
    live: 'https://tomasulosimulator.vercel.app',
    seed: 11,
    hue: 196,
  },
]

export const research = [
  {
    name: 'Post-quantum cryptography',
    status: 'Ongoing',
    blurb:
      'Lattice-based and code-based schemes that stay secure against quantum adversaries. Working through the mathematics of quantum-secure key exchange and signatures, anchored to the NIST PQC standardization candidates.',
    topics: ['Lattice-based crypto', 'NIST PQC', 'Quantum-secure protocols', 'Cryptanalysis'],
    seed: 33,
    hue: 256,
  },
  {
    name: 'Bank customer churn prediction',
    status: 'Completed',
    blurb:
      'Machine-learning models that predict bank churn from demographic, transactional, and behavioral signals. Preprocessing, feature engineering, and a head-to-head of classifiers to surface the customers most likely to leave.',
    topics: ['Supervised learning', 'Feature engineering', 'Classification', 'Customer analytics'],
    seed: 8,
    hue: 190,
  },
]

export const skillGroups = {
  quantum: {
    title: 'Quantum stack',
    note: 'where the long game is',
    items: ['Qiskit', 'PennyLane', 'D-Wave Ocean', 'Quantum annealing', 'Gate-based models', 'Post-quantum crypto'],
  },
  languages: {
    title: 'Languages',
    items: ['TypeScript', 'Python', 'C++', 'Verilog', 'JavaScript', 'Java'],
  },
  hardware: {
    title: 'Frameworks & hardware',
    items: ['Node.js', 'React', 'Vite', 'Git', 'Vivado', 'Linux'],
  },
  now: {
    title: 'Currently exploring',
    line: 'Quantum algorithms and post-quantum key exchange.',
  },
}

// Full archive (12) for /projects.
export const allProjects = [
  {
    name: 'FlavorFlow Craft', subtitle: 'AI menu intelligence', category: 'ML / Full-stack',
    blurb: 'Menu intelligence and inventory optimization for the Deloitte x AUC hackathon. 2M+ transactions, BCG-matrix classification, demand forecasting (R squared 0.62), and an LLM chat assistant.',
    tech: ['Python', 'FastAPI', 'React', 'Scikit-learn', 'Groq LLM'],
    github: 'https://github.com/marcelinoSamer/DIHxAUC_Model', live: 'https://di-hx-auc-model.vercel.app', hue: 188,
  },
  {
    name: 'femtoRV32', subtitle: 'Pipelined RISC-V CPU', category: 'Hardware / FPGA',
    blurb: 'A pipelined RV32I processor on the Nexys A7 FPGA. All 42 base integer instructions with hazard detection, data forwarding, and a unified single-ported memory. Effective CPI of 2.',
    tech: ['Verilog', 'RISC-V', 'FPGA', 'Vivado'],
    github: 'https://github.com/marcelinoSamer/pipelined_RV32ICPU', live: null, hue: 205,
  },
  {
    name: 'SitSatSat', subtitle: 'Quantum 3SAT solver', category: 'Quantum computing',
    blurb: "Quantum annealing applied to the 3SAT problem, maximizing satisfied clauses in Boolean formulas on D-Wave's annealer.",
    tech: ['Python', 'D-Wave Ocean', 'Annealing'],
    github: 'https://github.com/marcelinoSamer/SitSatSat', live: null, hue: 262,
  },
  {
    name: 'Quantum Prime Patterns', subtitle: 'QRNG prime sampling', category: 'Quantum computing',
    blurb: "A QRNG samples integers to estimate prime density, an empirical look at Riemann's conjecture that beats 1/ln(N) for finite N.",
    tech: ['Python', 'Qiskit', 'Jupyter'],
    github: 'https://github.com/marcelinoSamer/QuantumPrimePatterns', live: null, hue: 240,
  },
  {
    name: 'Tomasulo Simulator', subtitle: 'Out-of-order execution', category: 'Architecture sim',
    blurb: 'A full Tomasulo algorithm simulator with a React GUI. Issue, execute, write, and commit stages with reservation stations, a reorder buffer, and configurable latencies.',
    tech: ['TypeScript', 'React', 'Vite', 'Jest'],
    github: 'https://github.com/marcelinoSamer/tomasulo_simulator', live: 'https://tomasulosimulator.vercel.app', hue: 196,
  },
  {
    name: 'ta2etAmal', subtitle: 'TypeScript web app', category: 'Web app',
    blurb: 'A TypeScript and React app built with Vite, with anti-crawler protections and a clean component architecture. Deployed on Vercel.',
    tech: ['TypeScript', 'React', 'Vite', 'Vercel'],
    github: 'https://github.com/marcelinoSamer/ta2etAmal', live: 'https://ta2etamal.vercel.app', hue: 210,
  },
  {
    name: 'Cache Simulator', subtitle: 'n-way set-associative cache', category: 'Architecture sim',
    blurb: 'A C++ simulator for an n-way set-associative cache with configurable parameters and multiple replacement policies over byte-addressable memory.',
    tech: ['C++', 'CMake'],
    github: 'https://github.com/marcelinoSamer/cacheSim', live: null, hue: 200,
  },
  {
    name: '8x8 Serial-Parallel Multiplier', subtitle: 'Hardware multiplier', category: 'Hardware / FPGA',
    blurb: 'An 8x8 bit serial-parallel multiplier in Verilog, designed for efficient hardware multiplication on FPGA.',
    tech: ['Verilog', 'FPGA'],
    github: 'https://github.com/marcelinoSamer/8-8_SPM', live: null, hue: 218,
  },
  {
    name: 'Z16 Single-Cycle CPU', subtitle: '16-bit RISC ISA', category: 'Hardware / FPGA',
    blurb: 'A single-cycle CPU for the Z16 ISA, a 16-bit RISC-V inspired instruction set architecture.',
    tech: ['Verilog', 'Z16 ISA'],
    github: 'https://github.com/marcelinoSamer/Z16_singleCycleCPU', live: null, hue: 224,
  },
  {
    name: 'COVISION', subtitle: 'COVID-19 tracker', category: 'Mobile app',
    blurb: 'An Android app for NASA Space Apps Cairo 2021 that tracks and visualizes COVID-19 cases through an interactive interface.',
    tech: ['Java', 'Android Studio'],
    github: 'https://github.com/marcelinoSamer/COVISION', live: null, hue: 184,
  },
  {
    name: 'Huffman File Zipper', subtitle: 'Qt compression tool', category: 'Desktop app',
    blurb: 'A Qt and C++ desktop archiver with high compression ratio based on Huffman coding. Semester project for Applied Data Structures at AUC.',
    tech: ['C++', 'Qt', 'Huffman'],
    github: 'https://github.com/marcelinoSamer/huffman-file-zipper', live: null, hue: 232,
  },
  {
    name: 'TheVendor', subtitle: 'Vending machine sim', category: 'Academic',
    blurb: 'A CS2 lab final project, a vending machine simulation that exercises C++ fundamentals and object-oriented design.',
    tech: ['C++', 'Makefile'],
    github: 'https://github.com/marcelinoSamer/TheVendor', live: null, hue: 248,
  },
]
