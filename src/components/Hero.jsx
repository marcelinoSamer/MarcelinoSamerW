import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero__layout">
        <div className="hero__text">
          <p className="hero__greeting">Hi, my name is</p>
          <h1 className="hero__name">Marcelino Sedhum.</h1>
          <h2 className="hero__tagline">I engineer hardware, software &amp; quantum systems.</h2>
          <p className="hero__description">
            I'm a Computer Engineering &amp; Mathematics student at the American
            University in Cairo, with a strong interest in quantum computing,
            cryptography, and TypeScript-based backend systems.
          </p>
          <div className="hero__cta">
            <a href="#projects" className="btn btn--primary">
              View My Work
            </a>
            <a href="#contact" className="btn btn--outline">
              Get In Touch
            </a>
          </div>
        </div>

        <div className="hero__photo-wrapper">
          <div className="hero__photo-glow" />
          <img
            src="/photo.jpg"
            alt="Marcelino Sedhum"
            className="hero__photo"
          />
          <div className="hero__photo-ring" />
        </div>
      </div>

      <div className="hero__scroll-indicator">
        <div className="hero__scroll-line" />
      </div>
    </section>
  )
}

export default Hero
