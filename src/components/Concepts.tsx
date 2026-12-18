import { lazy, Suspense, useState } from 'react'
import type { BrandConceptId } from '../content'
import { useLanguage } from '../i18n/context'
import { trackEvent } from '../lib/analytics'
import { PlayIcon } from './icons'
import { Reveal } from './Reveal'

const ConceptModal = lazy(() => import('../demos/ConceptModal'))

const previewHosts: Record<BrandConceptId, string> = {
  coffee: 'par.cafe',
  barber: 'klinok.bar',
  fashion: 'pole.store',
}

export function Concepts() {
  const { content } = useLanguage()
  const { concepts } = content
  const [active, setActive] = useState<BrandConceptId | null>(null)

  const openConcept = (id: BrandConceptId) => {
    trackEvent('concept_open', { concept: id })
    setActive(id)
  }

  return (
    <section id="concepts" className="section concepts">
      <div className="container">
        <Reveal className="section__head">
          <span className="eyebrow">{concepts.eyebrow}</span>
          <h2 className="section__title">{concepts.title}</h2>
          <p className="section__lead">{concepts.lead}</p>
        </Reveal>

        <div className="concepts__grid">
          {concepts.items.map((item, index) => (
            <Reveal
              as="article"
              className={`concept-card concept-card--${item.id}`}
              delay={index * 90}
              key={item.id}
            >
              <div className="concept-card__preview" aria-hidden="true">
                <div className="concept-card__bar">
                  <i />
                  <i />
                  <i />
                  <span>{previewHosts[item.id]}</span>
                </div>
                <div className="concept-card__art">
                  <span className="concept-card__word">{item.brand}</span>
                  <span className="concept-card__shape concept-card__shape--a" />
                  <span className="concept-card__shape concept-card__shape--b" />
                  <span className="concept-card__shape concept-card__shape--c" />
                </div>
              </div>

              <div className="concept-card__body">
                <div className="concept-card__meta">
                  <span className="concept-card__brand">{item.brand}</span>
                  <span className="concept-card__cat">{item.category}</span>
                </div>
                <h3 className="concept-card__title">{item.tagline}</h3>
                <p className="concept-card__text">{item.description}</p>
                <ul className="concept-card__features">
                  {item.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="btn btn--primary concept-card__cta"
                  onClick={() => openConcept(item.id)}
                >
                  <PlayIcon />
                  {item.cta}
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="concepts__note">{concepts.note}</p>
      </div>

      {active && (
        <Suspense
          fallback={
            <div className="demo-overlay" role="status" aria-live="polite">
              <div className="demo-window concepts__loading">
                <span className="concepts__spinner" aria-hidden="true" />
                {concepts.loading}
              </div>
            </div>
          }
        >
          <ConceptModal conceptId={active} onClose={() => setActive(null)} />
        </Suspense>
      )}
    </section>
  )
}
