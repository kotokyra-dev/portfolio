import { useLanguage } from '../i18n/context'
import { trackEvent } from '../lib/analytics'
import { ArrowDownIcon, ArrowUpRightIcon, MapPinIcon } from './icons'
import { Reveal } from './Reveal'

const chipDots = ['#c9f269', '#6d5efc', '#22c55e']

export function Hero() {
  const { content, language } = useLanguage()
  const { heroChips, profile, ui } = content

  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <Reveal>
            <span className="badge">
              <span className="badge__dot" aria-hidden="true" />
              {profile.availability}
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="hero__title">
              {ui.heroTitleStart} <span className="grad">{ui.heroTitleAccent}</span>
              <br />
              {ui.heroTitleEnd}
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="hero__lead">{ui.heroLead}</p>
          </Reveal>

          <Reveal delay={240}>
            <div className="hero__actions">
              <a
                className="btn btn--primary"
                href="#contact"
                onClick={() => trackEvent('get_concept', { place: 'hero' })}
              >
                {ui.getConcept}
                <ArrowDownIcon />
              </a>
              <a className="btn btn--ghost" href="#concepts">
                {ui.viewProjects}
                <ArrowUpRightIcon />
              </a>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <p className="hero__location">
              <MapPinIcon />
              {profile.location}
            </p>
          </Reveal>

          <Reveal delay={380}>
            <dl className="hero__stats">
              {profile.stats.map((stat) => (
                <div className="stat" key={stat.label}>
                  <dt className="stat__label">{stat.label}</dt>
                  <dd className="stat__value">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal className="hero__visual" delay={220}>
          <span className="orb" aria-hidden="true" />

          <div className="code-card">
            <div className="code-card__bar" aria-hidden="true">
              <span className="dot dot--red" />
              <span className="dot dot--yellow" />
              <span className="dot dot--green" />
              <span className="code-card__file">brand.ts</span>
            </div>
            <pre className="code-card__body">
              <code>
                <span className="tok-key">const</span> brand = {'{\n'}
                {'  '}name: <span className="tok-str">'{language === 'en' ? 'YOUR BRAND' : 'ВАШ БРЕНД'}'</span>,{'\n'}
                {'  '}concept: <span className="tok-str">'{language === 'en' ? 'ready first' : 'готов первым'}'</span>,{'\n'}
                {'  '}pages: <span className="tok-num">5</span>,{'\n'}
                {'  '}lighthouse: <span className="tok-num">98</span>,{'\n'}
                {'  '}launch: <span className="tok-key">true</span>,{'\n'}
                {'}'}
              </code>
            </pre>
          </div>

          {heroChips.map((chip, index) => (
            <span
              className={`float-chip float-chip--${index + 1}`}
              aria-hidden="true"
              key={chip}
            >
              <span className="float-chip__dot" style={{ background: chipDots[index % chipDots.length] }} />
              {chip}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
