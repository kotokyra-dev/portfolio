import { describe, expect, it } from 'vitest'
import { sectionIds, siteContent, type Language } from './content'

const languages: Language[] = ['ru', 'en']

function shapeKeys(value: object): string[] {
  return Object.keys(value).sort()
}

describe('siteContent', () => {
  it('has the same top-level sections in both languages', () => {
    expect(shapeKeys(siteContent.ru)).toEqual(shapeKeys(siteContent.en))
  })

  it('keeps the UI strings in sync between RU and EN', () => {
    expect(shapeKeys(siteContent.ru.ui)).toEqual(shapeKeys(siteContent.en.ui))
  })

  it('does not leave UI strings empty', () => {
    for (const language of languages) {
      for (const [key, value] of Object.entries(siteContent[language].ui)) {
        expect(value.trim(), `${language}.ui.${key}`).not.toBe('')
      }
    }
  })

  it('links every section and the blog from the nav', () => {
    for (const language of languages) {
      const ids = siteContent[language].nav.map((item) => item.id)

      expect(new Set(ids).size, `${language} nav has duplicates`).toBe(ids.length)
      for (const id of sectionIds) expect(ids).toContain(id)
      expect(ids).toContain('blog')
    }
  })

  it('gives every project a complete case study', () => {
    for (const language of languages) {
      expect(siteContent[language].projects.length).toBeGreaterThan(0)

      for (const project of siteContent[language].projects) {
        expect(project.title.trim(), `${language} project title`).not.toBe('')
        expect(project.tags.length).toBeGreaterThan(0)
        expect(project.case.challenge.trim()).not.toBe('')
        expect(project.case.solution.length).toBeGreaterThan(0)
        expect(project.case.result.trim()).not.toBe('')
        expect(project.case.metrics.length).toBe(3)
      }
    }
  })

  it('keeps the same projects in both languages', () => {
    expect(siteContent.ru.projects.map((project) => project.title)).toEqual(
      siteContent.en.projects.map((project) => project.title),
    )
  })

  it('describes the same experience timeline in both languages', () => {
    const ru = siteContent.ru.experience
    const en = siteContent.en.experience

    expect(ru.length).toBeGreaterThan(0)
    expect(en.length).toBe(ru.length)
    expect(en.map((item) => item.period.match(/\d{4}/)?.[0])).toEqual(
      ru.map((item) => item.period.match(/\d{4}/)?.[0]),
    )

    for (const language of languages) {
      for (const item of siteContent[language].experience) {
        expect(item.role.trim()).not.toBe('')
        expect(item.company.trim()).not.toBe('')
        expect(item.summary.trim()).not.toBe('')
        expect(item.points.length).toBeGreaterThan(0)
        expect(item.stack.length).toBeGreaterThan(0)
      }
    }
  })

  it('keeps testimonials complete and in sync', () => {
    const ru = siteContent.ru.testimonials
    const en = siteContent.en.testimonials

    expect(ru.length).toBeGreaterThan(0)
    expect(en.length).toBe(ru.length)

    for (const language of languages) {
      for (const item of siteContent[language].testimonials) {
        expect(item.quote.trim()).not.toBe('')
        expect(item.name.trim()).not.toBe('')
        expect(item.role.trim()).not.toBe('')
        expect(item.initials.trim()).not.toBe('')
      }
    }
  })

  it('publishes the same blog posts in both languages', () => {
    const ru = siteContent.ru.blog.posts
    const en = siteContent.en.blog.posts

    expect(ru.length).toBeGreaterThan(0)
    expect(en.map((post) => post.slug)).toEqual(ru.map((post) => post.slug))
    expect(new Set(ru.map((post) => post.slug)).size).toBe(ru.length)

    for (const language of languages) {
      for (const post of siteContent[language].blog.posts) {
        expect(post.slug).toMatch(/^[a-z0-9-]+$/)
        expect(post.title.trim()).not.toBe('')
        expect(post.excerpt.trim()).not.toBe('')
        expect(post.date).toMatch(/^\d{4}-\d{2}-\d{2}$/)
        expect(post.blocks.length).toBeGreaterThan(0)
      }
    }
  })

  it('uses a real email and telegram link', () => {
    for (const language of languages) {
      const { profile } = siteContent[language]
      expect(profile.email).toContain('@')
      expect(profile.telegram.startsWith('https://t.me/')).toBe(true)
    }
  })

  it('keeps process, services, concepts, comparison and FAQ in sync', () => {
    const { ru, en } = siteContent

    expect(ru.process.steps.map((step) => step.step)).toEqual(
      en.process.steps.map((step) => step.step),
    )
    expect(ru.process.promise.points.length).toBe(en.process.promise.points.length)

    expect(ru.services.plans.map((plan) => plan.id)).toEqual(['landing', 'brand', 'shop'])
    expect(en.services.plans.map((plan) => plan.id)).toEqual(
      ru.services.plans.map((plan) => plan.id),
    )
    expect(ru.services.plans.filter((plan) => plan.highlight)).toHaveLength(1)
    expect(en.services.plans.filter((plan) => plan.highlight)).toHaveLength(1)

    expect(ru.services.includes.map((item) => item.icon)).toEqual(
      en.services.includes.map((item) => item.icon),
    )

    expect(ru.services.fit.questions.map((question) => question.id)).toEqual([
      'need',
      'materials',
      'timing',
    ])
    expect(en.services.fit.questions.map((question) => question.id)).toEqual(
      ru.services.fit.questions.map((question) => question.id),
    )
    for (const question of [...ru.services.fit.questions, ...en.services.fit.questions]) {
      expect(question.options.length).toBeGreaterThanOrEqual(2)
    }

    expect(ru.concepts.items.map((item) => item.id)).toEqual(['coffee', 'barber', 'fashion'])
    expect(en.concepts.items.map((item) => item.id)).toEqual(
      ru.concepts.items.map((item) => item.id),
    )
    expect(ru.concepts.items.map((item) => item.plan)).toEqual(['landing', 'brand', 'shop'])
    expect(en.concepts.items.map((item) => item.plan)).toEqual(
      ru.concepts.items.map((item) => item.plan),
    )

    expect(ru.comparison.cards.map((card) => card.id)).toEqual(['agency', 'builder', 'me'])
    expect(en.comparison.cards.map((card) => card.id)).toEqual(
      ru.comparison.cards.map((card) => card.id),
    )
    expect(ru.comparison.cards.filter((card) => card.highlight)).toHaveLength(1)

    expect(ru.faq.items.length).toBeGreaterThanOrEqual(6)
    expect(en.faq.items.length).toBe(ru.faq.items.length)
    expect(ru.marquee.length).toBe(en.marquee.length)
    expect(ru.heroChips.length).toBe(3)
    expect(en.heroChips.length).toBe(ru.heroChips.length)
  })

  it('fills every new block with non-empty content', () => {
    const nonEmpty = (value: string, label: string) => {
      expect(value.trim(), label).not.toBe('')
    }

    for (const language of languages) {
      const content = siteContent[language]
      const prefix = `${language}`

      expect(content.marquee.length).toBeGreaterThan(0)
      content.marquee.forEach((item, index) => nonEmpty(item, `${prefix}.marquee[${index}]`))
      content.heroChips.forEach((chip, index) => nonEmpty(chip, `${prefix}.heroChips[${index}]`))

      expect(content.process.steps).toHaveLength(4)
      content.process.steps.forEach((step, index) => {
        nonEmpty(step.step, `${prefix}.process.steps[${index}].step`)
        nonEmpty(step.title, `${prefix}.process.steps[${index}].title`)
        nonEmpty(step.text, `${prefix}.process.steps[${index}].text`)
        nonEmpty(step.meta, `${prefix}.process.steps[${index}].meta`)
      })
      const promise = content.process.promise
      for (const key of ['eyebrow', 'title', 'text', 'cta', 'note'] as const) {
        nonEmpty(promise[key], `${prefix}.process.promise.${key}`)
      }
      expect(promise.points.length).toBeGreaterThan(0)
      promise.points.forEach((point, index) =>
        nonEmpty(point, `${prefix}.process.promise.points[${index}]`),
      )

      const { services } = content
      nonEmpty(services.eyebrow, `${prefix}.services.eyebrow`)
      nonEmpty(services.title, `${prefix}.services.title`)
      nonEmpty(services.lead, `${prefix}.services.lead`)
      nonEmpty(services.note, `${prefix}.services.note`)
      expect(services.plans).toHaveLength(3)
      services.plans.forEach((plan, index) => {
        for (const key of ['name', 'tagline', 'description', 'terms', 'priceNote', 'cta'] as const) {
          nonEmpty(plan[key], `${prefix}.services.plans[${index}].${key}`)
        }
        expect(plan.features.length, `${prefix}.services.plans[${index}].features`).toBeGreaterThan(0)
        plan.features.forEach((feature, featureIndex) =>
          nonEmpty(feature, `${prefix}.services.plans[${index}].features[${featureIndex}]`),
        )
      })
      expect(services.includes).toHaveLength(6)
      services.includes.forEach((item, index) => {
        nonEmpty(item.title, `${prefix}.services.includes[${index}].title`)
        nonEmpty(item.text, `${prefix}.services.includes[${index}].text`)
      })

      const { fit } = services
      for (const key of ['eyebrow', 'title', 'lead', 'empty', 'resultLabel', 'resultPrice', 'resultIncluded', 'cta'] as const) {
        nonEmpty(fit[key], `${prefix}.services.fit.${key}`)
      }
      fit.questions.forEach((question, index) => {
        nonEmpty(question.question, `${prefix}.services.fit.questions[${index}].question`)
        question.options.forEach((option, optionIndex) => {
          nonEmpty(option.value, `${prefix}.fit.questions[${index}].options[${optionIndex}].value`)
          nonEmpty(option.label, `${prefix}.fit.questions[${index}].options[${optionIndex}].label`)
        })
      })
      for (const key of ['ready', 'idea'] as const) {
        nonEmpty(fit.materials[key], `${prefix}.services.fit.materials.${key}`)
        expect(fit.points[key].length, `${prefix}.services.fit.points.${key}`).toBeGreaterThan(0)
        fit.points[key].forEach((point, index) =>
          nonEmpty(point, `${prefix}.services.fit.points.${key}[${index}]`),
        )
      }
      for (const key of ['asap', 'month', 'explore'] as const) {
        nonEmpty(fit.timing[key], `${prefix}.services.fit.timing.${key}`)
      }

      const { concepts } = content
      for (const key of ['eyebrow', 'title', 'lead', 'note', 'modalEyebrow', 'modalCtaText', 'modalCta', 'modalNote', 'closeLabel', 'loading'] as const) {
        nonEmpty(concepts[key], `${prefix}.concepts.${key}`)
      }
      expect(concepts.items).toHaveLength(3)
      concepts.items.forEach((item, index) => {
        for (const key of ['brand', 'category', 'tagline', 'description', 'cta'] as const) {
          nonEmpty(item[key], `${prefix}.concepts.items[${index}].${key}`)
        }
        expect(item.features.length, `${prefix}.concepts.items[${index}].features`).toBeGreaterThan(0)
        item.features.forEach((feature, featureIndex) =>
          nonEmpty(feature, `${prefix}.concepts.items[${index}].features[${featureIndex}]`),
        )
      })

      const { comparison } = content
      for (const key of ['eyebrow', 'title', 'lead', 'note'] as const) {
        nonEmpty(comparison[key], `${prefix}.comparison.${key}`)
      }
      expect(comparison.cards).toHaveLength(3)
      comparison.cards.forEach((card, index) => {
        nonEmpty(card.name, `${prefix}.comparison.cards[${index}].name`)
        nonEmpty(card.tagline, `${prefix}.comparison.cards[${index}].tagline`)
        expect(card.rows.length, `${prefix}.comparison.cards[${index}].rows`).toBeGreaterThan(0)
        card.rows.forEach((row, rowIndex) => {
          nonEmpty(row.label, `${prefix}.comparison.cards[${index}].rows[${rowIndex}].label`)
          nonEmpty(row.value, `${prefix}.comparison.cards[${index}].rows[${rowIndex}].value`)
        })
      })

      const { faq } = content
      for (const key of ['eyebrow', 'title', 'lead'] as const) {
        nonEmpty(faq[key], `${prefix}.faq.${key}`)
      }
      faq.items.forEach((item, index) => {
        nonEmpty(item.q, `${prefix}.faq.items[${index}].q`)
        nonEmpty(item.a, `${prefix}.faq.items[${index}].a`)
      })
    }
  })
})
