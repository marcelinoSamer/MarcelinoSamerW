import './Skills.css'

const skillCategories = [
  {
    title: 'Languages',
    icon: '💻',
    skills: ['TypeScript', 'Python', 'C++', 'Verilog', 'JavaScript', 'Java'],
  },
  {
    title: 'Frameworks & Tools',
    icon: '⚙️',
    skills: ['Node.js', 'React', 'Vite', 'Git', 'Vivado', 'Linux'],
  },
  {
    title: 'Quantum Stack',
    icon: '🔬',
    skills: ['Qiskit', 'PennyLane', 'D-Wave Ocean', 'Quantum Annealing', 'Gate-based Models', 'Post-Quantum Crypto'],
  },
]

function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="skills__container">
        <h2 className="section-heading">
          <span className="section-heading__number">04.</span> Skills & Tools
        </h2>

        <div className="skills__grid">
          {skillCategories.map((category) => (
            <div key={category.title} className="skill-card">
              <div className="skill-card__icon">{category.icon}</div>
              <h3 className="skill-card__title">{category.title}</h3>
              <ul className="skill-card__list">
                {category.skills.map((skill) => (
                  <li key={skill} className="skill-card__item">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
