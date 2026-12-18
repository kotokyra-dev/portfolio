import { useEffect, useState } from 'react'
import type { FitMaterials, FitNeed, FitQuestion, FitTiming } from '../content'
import { useLanguage } from '../i18n/context'
import { trackEvent } from '../lib/analytics'
import { requestPackage, selectPackage } from '../lib/packageStore'
import { includeIcons } from './iconMaps'
import { ArrowUpRightIcon, CheckIcon } from './icons'
import { Reveal } from './Reveal'

type Answers = {
  need?: FitNeed
  materials?: FitMaterials
  timing?: FitTiming
}

function FitPicker() {
  const { content } = useLanguage()
  const { fit, plans } = content.services
  const [answers, setAnswers] = useState<Answers>({})

  const { need, materials, timing } = answers
  const complete = Boolean(need && materials && timing)
  const plan = need ? plans.find((item) => item.id === need) : undefined

  // Когда все три ответа выбраны — запоминаем пакет для формы и отмечаем событие.
  useEffect(() => {
    if (!need || !materials || !timing) return
    selectPackage(need, 'fit')
    trackEvent('fit_complete', { need, materials, timing })
  }, [need, materials, timing])

  const answer = (id: FitQuestion['id'], value: string) => {
    setAnswers((current) => {
      if (id === 'need') return { ...current, need: value as FitNeed }
      if (id === 'materials') return { ...current, materials: value as FitMaterials }
      return { ...current, timing: value as FitTiming }
    })
  }

  return (
    <Reveal className="fit" delay={80}>
      <div className="fit__intro">
        <span className="eyebrow">{fit.eyebrow}</span>
        <h3 className="fit__title">{fit.title}</h3>
        <p className="fit__lead">{fit.lead}</p>
      </div>

      <div className="fit__body">
        <div className="fit__questions">
          {fit.questions.map((question, index) => (
            <div className="fit__q" role="group" aria-labelledby={`fit-q-${question.id}`} key={question.id}>
              <p className="fit__q-title" id={`fit-q-${question.id}`}>
                <span className="fit__q-num" aria-hidden="true">
                  {index + 1}
                </span>
                {question.question}
              </p>
              <div className="fit__options">
                {question.options.map((option) => {
                  const active = answers[question.id] === option.value
                  return (
                    <button
                      type="button"
                      className={`fit__option ${active ? 'is-active' : ''}`}
                      aria-pressed={active}
                      onClick={() => answer(question.id, option.value)}
                      key={option.value}
                    >
                      <span className="fit__option-dot" aria-hidden="true" />
                      {option.label}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {complete && plan && materials && timing ? (
          <div className="fit__result" aria-live="polite">
            <span className="fit__label">{fit.resultLabel}</span>
            <div className="fit__result-head">
              <h4 className="fit__plan">{plan.name}</h4>
              <span className="fit__terms">{plan.terms}</span>
            </div>
            <p className="fit__tagline">{plan.tagline}</p>
            <p className="fit__price">{fit.resultPrice}</p>

            <div className="fit__included">
              <span className="fit__label">{fit.resultIncluded}</span>
              <ul className="fit__points">
                {fit.points[materials].map((point) => (
                  <li key={point}>
                    <CheckIcon />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <p className="fit__note">{fit.materials[materials]}</p>
            <p className="fit__note">{fit.timing[timing]}</p>

            <button
              type="button"
              className="btn btn--primary fit__cta"
              onClick={() => {
                trackEvent('get_concept', { place: 'fit' })
                requestPackage(plan.id, 'fit_cta')
              }}
            >
              {fit.cta}
              <ArrowUpRightIcon />
            </button>
          </div>
        ) : (
          <div className="fit__empty" aria-live="polite">
            <span className="fit__empty-mark" aria-hidden="true">
              ✦
            </span>
            <p>{fit.empty}</p>
          </div>
        )}
      </div>
    </Reveal>
  )
}

export function Services() {
  const { content } = useLanguage()
  const { services } = content
  const { includes, plans } = services

  return (
    <section id="services" className="section services">
      <div className="container">
        <Reveal className="section__head">
          <span className="eyebrow">{services.eyebrow}</span>
          <h2 className="section__title">{services.title}</h2>
          <p className="section__lead">{services.lead}</p>
        </Reveal>

        <div className="plans">
          {plans.map((plan, index) => (
            <Reveal
              as="article"
              className={`plan ${plan.highlight ? 'plan--highlight' : ''}`}
              delay={index * 90}
              key={plan.id}
            >
              {plan.badge && <span className="plan__badge">{plan.badge}</span>}
              <div className="plan__top">
                <h3 className="plan__name">{plan.name}</h3>
                <span className="plan__terms">{plan.terms}</span>
              </div>
              <p className="plan__tagline">{plan.tagline}</p>
              <p className="plan__desc">{plan.description}</p>
              <ul className="plan__features">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <p className="plan__price">{plan.priceNote}</p>
              <button
                type="button"
                className="btn btn--primary plan__cta"
                onClick={() => {
                  trackEvent('get_concept', { place: `plan_${plan.id}` })
                  requestPackage(plan.id, 'plan_card')
                }}
              >
                {plan.cta}
                <ArrowUpRightIcon />
              </button>
            </Reveal>
          ))}
        </div>
        <p className="plans__note">{services.note}</p>

        <div className="includes">
          <Reveal className="includes__head">
            <span className="eyebrow">{services.includesEyebrow}</span>
            <h3 className="includes__title">{services.includesTitle}</h3>
          </Reveal>
          <div className="includes__grid">
            {includes.map((item, index) => {
              const Icon = includeIcons[item.icon]
              return (
                <Reveal as="article" className="include" delay={index * 60} key={item.title}>
                  <span className="include__icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <h4 className="include__title">{item.title}</h4>
                  <p className="include__text">{item.text}</p>
                </Reveal>
              )
            })}
          </div>
        </div>

        <FitPicker />
      </div>
    </section>
  )
}
