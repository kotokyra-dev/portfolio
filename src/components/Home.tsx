import { About } from './About'
import { Comparison } from './Comparison'
import { Concepts } from './Concepts'
import { Contact } from './Contact'
import { Experience } from './Experience'
import { Faq } from './Faq'
import { Hero } from './Hero'
import { Process } from './Process'
import { Projects } from './Projects'
import { Services } from './Services'
import { Skills } from './Skills'
import { TechMarquee } from './TechMarquee'
import { Testimonials } from './Testimonials'

export function Home() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <About />
      <Process />
      <Services />
      <Concepts />
      <Projects />
      <Comparison />
      <Testimonials />
      <Experience />
      <Skills />
      <Faq />
      <Contact />
    </>
  )
}
