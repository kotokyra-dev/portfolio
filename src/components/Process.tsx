import { useLanguage } from '../i18n/context'
import { trackEvent } from '../lib/analytics'
import { ArrowUpRightIcon, CheckIcon } from './icons'
import { Reveal } from './Reveal'

export function Process() {
  const { content } = useLanguage()
  const { process } = content
  const { promise, steps } = process

  return (
    <section id="process" className="section process">
      <div className="container">
        <Reveal className="section__head">
          <span className="eyebrow">{process.eyebrow}</span>
          <h2 className="section__title">{process.title}</h2>
          <p className="section__lead">{process.lead}</p>
        </Reveal>

        <div className="process__grid">
          <ol className="process__steps">
            {steps.map((step, index) => (
              <Reveal as="li" className="process-step" delay={index * 80} key={step.step}>
                <div className="process-step__top">
                  <span className="process-step__num">{step.step}</span>
                  <span className="process-step__meta">{step.meta}</span>
                </div>
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__text">{step.text}</p>
              </Reveal>
            ))}
          </ol>

          <Reveal className="process__promise" delay={160}>
            <span className="eyebrow">{promise.eyebrow}</span>
            <h3 className="process__promise-title">{promise.title}</h3>
            <p className="process__promise-text">{promise.text}</p>
            <ul className="process__promise-list">
              {promise.points.map((point) => (
                <li key={point}>
                  <span className="process__promise-check" aria-hidden="true">
                    <CheckIcon />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <a
              className="btn btn--primary"
              href="#contact"
              onClick={() => trackEvent('get_concept', { place: 'process' })}
            >
              {promise.cta}
              <ArrowUpRightIcon />
            </a>
            <p className="process__promise-note">{promise.note}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
