import './Research.css'

const researchItems = [
  {
    title: 'Post-Quantum Cryptography (PQC)',
    status: 'Ongoing',
    description:
      'Researching lattice-based and code-based cryptographic schemes that remain secure against quantum adversaries. Exploring the mathematical foundations of post-quantum key exchange and digital signature algorithms, with a focus on NIST PQC standardization candidates.',
    topics: [
      'Lattice-Based Cryptography',
      'NIST PQC Standards',
      'Quantum-Secure Protocols',
      'Mathematical Cryptanalysis',
    ],
    icon: '🔐',
  },
  {
    title: 'Bank Customer Churn Prediction',
    status: 'Completed',
    description:
      'Developed machine learning models to predict bank customer churn using demographic, transactional, and behavioral features. Applied data preprocessing, feature engineering, and compared multiple classifiers to identify at-risk customers and key churn drivers.',
    topics: [
      'Supervised Learning',
      'Feature Engineering',
      'Classification Models',
      'Customer Analytics',
    ],
    icon: '🏦',
  },
]

function Research() {
  return (
    <section id="research" className="research">
      <div className="research__container">
        <h2 className="section-heading">
          <span className="section-heading__number">03.</span> Research
        </h2>

        <div className="research__grid">
          {researchItems.map((item) => (
            <div key={item.title} className="research-card">
              <div className="research-card__header">
                <span className="research-card__icon">{item.icon}</span>
                <span className={`research-card__status research-card__status--${item.status.toLowerCase()}`}>
                  {item.status}
                </span>
              </div>
              <h3 className="research-card__title">{item.title}</h3>
              <p className="research-card__description">{item.description}</p>
              <ul className="research-card__topics">
                {item.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Research
