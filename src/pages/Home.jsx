import Hero from '../components/Hero'
import About from '../components/About'
import Projects from '../components/Projects'
import Research from '../components/Research'
import Skills from '../components/Skills'
import Contact from '../components/Contact'
import { useReveal } from '../lib/motion'

function Home() {
  const ref = useReveal([])

  return (
    <div ref={ref}>
      <Hero />
      <About />
      <Projects />
      <Research />
      <Skills />
      <Contact />
    </div>
  )
}

export default Home
