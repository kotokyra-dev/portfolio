import { useLanguage } from '../i18n/context'
import { Reveal } from './Reveal'

export function Faq() {
  const { content } = useLanguage()
  const { faq } = content

  return (
    <section id="faq" className="section faq">
      <div className="container">
        <div className="bot-faq__grid">
          <Reveal className="bot-faq__head">
            <span className="eyebrow">{faq.eyebrow}</span>
            <h2 className="section__title">{faq.title}</h2>
            <p className="section__lead">{faq.lead}</p>
          </Reveal>

          <div className="bot-faq__list">
            {faq.items.map((item, index) => (
              <Reveal as="div" delay={index * 40} key={item.q}>
                <details className="bot-faq__item" open={index === 0}>
                  <summary>
                    {item.q}
                    <span className="bot-faq__mark" aria-hidden="true" />
                  </summary>
                  <p>{item.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
