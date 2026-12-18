import { useEffect, useRef, type ComponentType } from 'react'
import { CloseIcon } from '../components/icons'
import type { BrandConceptId } from '../content'
import { useLanguage } from '../i18n/context'
import { trackEvent } from '../lib/analytics'
import { requestPackage } from '../lib/packageStore'
import { ConceptBarber } from './ConceptBarber'
import { ConceptCoffee } from './ConceptCoffee'
import { ConceptFashion } from './ConceptFashion'
import './concepts.css'

const sites: Record<BrandConceptId, ComponentType> = {
  coffee: ConceptCoffee,
  barber: ConceptBarber,
  fashion: ConceptFashion,
}

type ConceptModalProps = {
  conceptId: BrandConceptId
  onClose: () => void
}

export default function ConceptModal({ conceptId, onClose }: ConceptModalProps) {
  const { content } = useLanguage()
  const { concepts } = content
  const concept = concepts.items.find((item) => item.id === conceptId)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  if (!concept) return null

  const Site = sites[concept.id]

  // Закрываем окно, запоминаем пакет и мягко уводим к форме заявки.
  const handleCta = () => {
    trackEvent('concept_cta', { concept: concept.id, plan: concept.plan })
    onClose()
    window.setTimeout(() => requestPackage(concept.plan, 'concept_modal'), 80)
  }

  return (
    <div
      className="cx-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="cx-window"
        role="dialog"
        aria-modal="true"
        aria-label={`${concept.brand} — ${concept.category}`}
      >
        <header className="cx-head">
          <div className="cx-head__info">
            <span className="cx-eyebrow">{concepts.modalEyebrow}</span>
            <h2 className="cx-head__title">
              {concept.brand} <span>· {concept.category}</span>
            </h2>
          </div>
          <div className="cx-head__actions">
            <button type="button" className="cx-btn cx-btn--accent" onClick={handleCta}>
              {concepts.modalCta}
            </button>
            <button
              ref={closeRef}
              type="button"
              className="cx-close"
              onClick={onClose}
              aria-label={concepts.closeLabel}
            >
              <CloseIcon />
            </button>
          </div>
        </header>

        <div className="cx-body">
          <Site />
        </div>

        <footer className="cx-foot">
          <p>{concepts.modalNote}</p>
          <button type="button" className="cx-btn cx-btn--accent" onClick={handleCta}>
            {concepts.modalCta}
          </button>
        </footer>
      </div>
    </div>
  )
}
