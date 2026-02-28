import './Contact.css'

function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact__container">
        <p className="contact__overline">05. What's Next?</p>
        <h2 className="contact__title">Get In Touch</h2>
        <p className="contact__description">
          I'm always interested in research collaborations, quantum computing
          projects, or just a good conversation about math and CS. Whether you
          have a question, a project idea, or just want to say hi — I'll do my
          best to get back to you!
        </p>
        <a href="mailto:marcelino.sedhum@aucegypt.edu" className="btn btn--primary btn--lg">
          Say Hello
        </a>
      </div>
    </section>
  )
}

export default Contact
