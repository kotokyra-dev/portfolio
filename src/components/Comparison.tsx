import { useLanguage } from '../i18n/context'
import { Reveal } from './Reveal'

export function Comparison() {
  const { content } = useLanguage()
  const { comparison } = content

  return (
    <section id="comparison" className="section comparison">
      <div className="container">
        <Reveal className="section__head">
          <span className="eyebrow">{comparison.eyebrow}</span>
          <h2 className="section__title">{comparison.title}</h2>
          <p className="section__lead">{comparison.lead}</p>
        </Reveal>

        <div className="compare-grid">
          {comparison.cards.map((card, index) => (
            <Reveal
              as="article"
              className={`compare-card ${card.highlight ? 'compare-card--me' : ''}`}
              delay={index * 90}
              key={card.id}
            >
              {card.badge && <span className="compare-card__badge">{card.badge}</span>}
              <h3 className="compare-card__name">{card.name}</h3>
              <p className="compare-card__tagline">{card.tagline}</p>
              <dl className="compare-card__rows">
                {card.rows.map((row) => (
                  <div className="compare-card__row" key={row.label}>
                    <dt>{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
        <p className="compare__note">{comparison.note}</p>
      </div>
    </section>
  )
}
