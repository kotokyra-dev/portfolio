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
      <section className="sites-preview">
        <h2 className="sites-preview__title">Самые свежие проекты</h2>
        <div className="sites-preview__track">
          <article className="sites-preview__card concept-card concept-card--coffee">
            <div className="concept-card__preview">
              <div className="concept-card__bar">
                <span>PAR</span>
                <i />
              </div>
              <div className="concept-card__word">PAR</div>
              <div className="concept-card__art">фото архитектуры</div>
            </div>
            <div className="concept-card__body">
              <div className="concept-card__meta">
                <span className="concept-card__brand">бренд</span>
                <span className="concept-card__cat">#кофейня</span>
              </div>
              <h3 className="concept-card__title">Coffee & Lounge</h3>
              <p className="concept-card__text">Сайт для кофейни с витриной и меню.</p>
              <a href="#concepts" className="concept-card__cta">
                Узнать больше
              </a>
            </div>
          </article>

          <article className="sites-preview__card concept-card concept-card--barber">
            <div className="concept-card__preview">
              <div className="concept-card__bar">
                <span>KLINOK</span>
                <i />
              </div>
              <div className="concept-card__word">KLINOK</div>
              <div className="concept-card__art">фото парикмахера</div>
            </div>
            <div className="concept-card__body">
              <div className="concept-card__meta">
                <span className="concept-card__brand">барбершоп</span>
                <span className="concept-card__cat">#мужская</span>
              </div>
              <h3 className="concept-card__title">Sharp Cuts</h3>
              <p className="concept-card__text">Барбершопный сайт с онлайн-записью.</p>
              <a href="#concepts" className="concept-card__cta">
                Узнать больше
              </a>
            </div>
          </article>

          <article className="sites-preview__card concept-card concept-card--fashion">
            <div className="concept-card__preview">
              <div className="concept-card__bar">
                <span>POLE</span>
                <i />
              </div>
              <div className="concept-card__word">POLE</div>
              <div className="concept-card__art">фото одежды</div>
            </div>
            <div className="concept-card__body">
              <div className="concept-card__meta">
                <span className="concept-card__brand">мода</span>
                <span className="concept-card__cat">#бренд</span>
              </div>
              <h3 className="concept-card__title">POLE Collection</h3>
              <p className="concept-card__text">Каталог одежды с интернет-магазином.</p>
              <a href="#concepts" className="concept-card__cta">
                Узнать больше
              </a>
            </div>
          </article>
        </div>
        <button className="sites-preview__loadmore" type="button">
          Показать еще проекты
        </button>
      </section>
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
