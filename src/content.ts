/**
 * Всё содержимое сайта собрано здесь — меняй тексты, ссылки и проекты,
 * не трогая вёрстку. Для каждой локали свой набор строк.
 */

export type Language = 'ru' | 'en'

export type DemoId = 'orbit' | 'store' | 'fitness'

/** Разбор проекта: задача, решение и результат. */
export type ProjectCase = {
  challenge: string
  solution: string[]
  result: string
  metrics: { value: string; label: string }[]
}

export type ExperienceItem = {
  period: string
  role: string
  company: string
  summary: string
  points: string[]
  stack: string[]
}

export type Testimonial = {
  quote: string
  name: string
  role: string
  initials: string
}

export type BlogBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; text: string }

export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  date: string
  dateLabel: string
  readingTime: string
  tags: string[]
  blocks: BlogBlock[]
}

export type BotFeatureIcon = 'chat' | 'spark' | 'image' | 'mic' | 'tools' | 'stars'

export type BotPlan = {
  name: string
  price: string
  period: string
  description: string
  features: string[]
  cta: string
  highlight?: boolean
  badge?: string
}

export type BotContent = {
  metaTitle: string
  metaDescription: string
  eyebrow: string
  title: string
  lead: string
  status: string
  ctaPrimary: string
  ctaSecondary: string
  stats: { value: string; label: string }[]
  chat: {
    name: string
    online: string
    userText: string
    botText: string
    userText2: string
    artLabel: string
  }
  featuresTitle: string
  featuresLead: string
  featuresEyebrow: string
  features: { icon: BotFeatureIcon; title: string; text: string }[]
  pricingEyebrow: string
  pricingTitle: string
  pricingLead: string
  plans: BotPlan[]
  pricingNote: string
  refEyebrow: string
  refTitle: string
  refText: string
  refCta: string
  refMilestones: { referrals: string; reward: string }[]
  faqTitle: string
  faqEyebrow: string
  faq: { q: string; a: string }[]
  ctaTitle: string
  ctaText: string
  ctaButton: string
  ctaNote: string
  backHome: string
  botLink: string
}

export type PlanId = 'landing' | 'brand' | 'shop'

export type BrandConceptId = 'coffee' | 'barber' | 'fashion'

export type ProcessStep = {
  step: string
  title: string
  text: string
  meta: string
}

export type ProcessContent = {
  eyebrow: string
  title: string
  lead: string
  steps: ProcessStep[]
  promise: {
    eyebrow: string
    title: string
    text: string
    points: string[]
    cta: string
    note: string
  }
}

export type ServicePlan = {
  id: PlanId
  name: string
  tagline: string
  description: string
  terms: string
  features: string[]
  priceNote: string
  cta: string
  highlight?: boolean
  badge?: string
}

export type ServiceIncludeIcon =
  | 'design'
  | 'devices'
  | 'speed'
  | 'seo'
  | 'analytics'
  | 'a11y'

export type ServiceInclude = {
  icon: ServiceIncludeIcon
  title: string
  text: string
}

export type FitNeed = PlanId
export type FitMaterials = 'ready' | 'idea'
export type FitTiming = 'asap' | 'month' | 'explore'

export type FitQuestion = {
  id: 'need' | 'materials' | 'timing'
  question: string
  options: { value: string; label: string }[]
}

export type ServicesContent = {
  eyebrow: string
  title: string
  lead: string
  plans: ServicePlan[]
  note: string
  includesEyebrow: string
  includesTitle: string
  includes: ServiceInclude[]
  fit: {
    eyebrow: string
    title: string
    lead: string
    questions: FitQuestion[]
    empty: string
    resultLabel: string
    resultPrice: string
    resultIncluded: string
    points: Record<FitMaterials, string[]>
    materials: Record<FitMaterials, string>
    timing: Record<FitTiming, string>
    cta: string
  }
}

export type BrandConcept = {
  id: BrandConceptId
  brand: string
  category: string
  tagline: string
  description: string
  features: string[]
  plan: PlanId
  cta: string
}

export type ConceptsContent = {
  eyebrow: string
  title: string
  lead: string
  note: string
  items: BrandConcept[]
  modalEyebrow: string
  modalCtaText: string
  modalCta: string
  modalNote: string
  closeLabel: string
  loading: string
}

export type ComparisonCard = {
  id: 'agency' | 'builder' | 'me'
  name: string
  tagline: string
  rows: { label: string; value: string }[]
  highlight?: boolean
  badge?: string
}

export type ComparisonContent = {
  eyebrow: string
  title: string
  lead: string
  cards: ComparisonCard[]
  note: string
}

export type FaqContent = {
  eyebrow: string
  title: string
  lead: string
  items: { q: string; a: string }[]
}

export type SiteContent = {
  meta: { title: string; description: string }
  nav: { id: string; label: string }[]
  marquee: string[]
  heroChips: string[]
  process: ProcessContent
  services: ServicesContent
  concepts: ConceptsContent
  comparison: ComparisonContent
  faq: FaqContent
  profile: {
    name: string
    shortName: string
    initials: string
    role: string
    availability: string
    location: string
    email: string
    telegram: string
    about: string[]
    stats: { value: string; label: string }[]
  }
  facts: { icon: 'code' | 'spark' | 'gauge'; title: string; text: string }[]
  experience: ExperienceItem[]
  testimonials: Testimonial[]
  blog: {
    metaTitle: string
    metaDescription: string
    title: string
    lead: string
    backHome: string
    readMore: string
    backToBlog: string
    minRead: string
    posts: BlogPost[]
  }
  skills: { title: string; items: string[] }[]
  projects: {
    title: string
    description: string
    tags: string[]
    year: string
    tone: 'violet' | 'cyan' | 'amber' | 'pink' | 'lime'
    demoId: DemoId | null
    demoUrl: string | null
    codeUrl: string
    case: ProjectCase
  }[]
  socials: { label: string; href: string; icon: 'github' | 'telegram' | 'linkedin' }[]
  bot: BotContent
  ui: {
    languageLabel: string
    themeToLight: string
    themeToDark: string
    menuOpen: string
    menuClose: string
    navLabel: string
    contactCta: string
    heroTitleStart: string
    heroTitleAccent: string
    heroTitleEnd: string
    heroLead: string
    getConcept: string
    viewProjects: string
    writeMe: string
    marqueeLabel: string
    aboutEyebrow: string
    aboutTitle: string
    aboutLead: string
    aboutSign: string
    experienceEyebrow: string
    experienceTitle: string
    experienceLead: string
    testimonialsEyebrow: string
    testimonialsTitle: string
    testimonialsLead: string
    blogNav: string
    notFoundTitle: string
    notFoundText: string
    notFoundCta: string
    skillsEyebrow: string
    skillsTitle: string
    skillsLead: string
    projectsEyebrow: string
    projectsTitle: string
    projectsLead: string
    demo: string
    code: string
    caseCta: string
    caseEyebrow: string
    caseChallenge: string
    caseSolution: string
    caseResult: string
    caseClose: string
    contactEyebrow: string
    contactTitle: string
    contactLead: string
    telegramCta: string
    formName: string
    formEmail: string
    formMessage: string
    formNamePlaceholder: string
    formEmailPlaceholder: string
    formMessagePlaceholder: string
    formSubmit: string
    formSending: string
    formSuccess: string
    formError: string
    formFallback: string
    formFallbackHint: string
    formPrivacy: string
    formRequired: string
    formEmailInvalid: string
    formMessageShort: string
    formOr: string
    formPackage: string
    formPackageUndecided: string
    footerMadeWith: string
    backToTop: string
    socialsLabel: string
  }
}

export const sectionIds = [
  'about',
  'process',
  'services',
  'concepts',
  'projects',
  'contact',
] as const

export const siteContent: Record<Language, SiteContent> = {
  ru: {
    meta: {
      title: 'Yury Kotok — сайты для брендов, о которых пока мало кто знает',
      description:
        'Создаю сайты для брендов, о которых пока мало кто знает: сначала показываю готовый концепт вашего бренда, затем вы решаете, покупать ли. React, TypeScript, Lighthouse 95+.',
    },
    nav: [
      { id: 'about', label: 'О себе' },
      { id: 'process', label: 'Процесс' },
      { id: 'services', label: 'Услуги' },
      { id: 'concepts', label: 'Концепты' },
      { id: 'projects', label: 'Работы' },
      { id: 'blog', label: 'Блог' },
      { id: 'contact', label: 'Контакты' },
    ],
    marquee: [
      'Концепт до оплаты',
      'Лендинги',
      'Сайты брендов',
      'Каталоги и магазины',
      'Адаптив 320–1440',
      'Lighthouse 95+',
      'SEO-основа',
      'Аналитика',
      'Доступность',
      'React + TypeScript',
    ],
    heroChips: ['Концепт бесплатно', 'Адаптив 320–1440', 'Lighthouse 95+'],
    process: {
      eyebrow: 'Процесс',
      title: 'Понятный путь от идеи до готового сайта',
      lead: 'Четыре прозрачных шага. Вы всегда знаете, что происходит, сколько это займёт и что получите на выходе.',
      steps: [
        {
          step: '01',
          title: 'Короткий бриф',
          text: 'Созваниваемся или переписываемся 15–20 минут: чем занимается бренд, для кого сайт и что важно показать в первую очередь.',
          meta: '15–20 минут',
        },
        {
          step: '02',
          title: 'Концепт вашего бренда',
          text: 'Показываю готовый прототип главной страницы с вашим названием, продуктами и текстами. Не макет в вакууме — живой сайт, который можно открыть и потрогать.',
          meta: '2–4 дня',
        },
        {
          step: '03',
          title: 'Сборка сайта',
          text: 'После вашего «да» доводим концепт до полноценного сайта: внутренние страницы, формы, каталог или запись, аналитика. Показываю прогресс каждые пару дней.',
          meta: 'от 1 до 5 недель',
        },
        {
          step: '04',
          title: 'Запуск и поддержка',
          text: 'Публикуем на вашем домене, подключаем почту и аналитику, передаю доступы и короткую инструкцию. Остаюсь на связи после запуска.',
          meta: 'запуск за 1 день',
        },
      ],
      promise: {
        eyebrow: 'Почему так',
        title: 'Вы видите сайт до того, как платите',
        text: 'Обычно сайт покупают «вслепую» по портфолио и обещаниям. Я делаю наоборот: собираю концепт под ваш бренд и показываю его в деле. Понравится — доводим до полноценного сайта. Нет — вы ничего не теряете.',
        points: [
          'Концепт главной страницы — до оплаты и договора',
          'Фиксированная смета после брифа — без сюрпризов в конце',
          'Оплата поэтапно: аванс после концепта, остаток — после сдачи',
        ],
        cta: 'Хочу увидеть концепт',
        note: 'Отвечаю в течение рабочего дня',
      },
    },
    services: {
      eyebrow: 'Услуги',
      title: 'Форматы работы под задачу бренда',
      lead: 'От одностраничника до каталога с корзиной. Не знаете, что выбрать, — пройдите подбор за 30 секунд ниже.',
      plans: [
        {
          id: 'landing',
          name: 'Лендинг',
          tagline: 'Одна страница, которая продаёт',
          description:
            'Для запуска продукта, услуги или нового направления: сильный первый экран, структура оффера, формы заявки и понятные призывы к действию.',
          terms: 'от 1 недели',
          features: [
            'Индивидуальный дизайн под бренд',
            'Структура и тексты оффера',
            'Адаптив 320–1440 px',
            'Форма заявки и мессенджеры',
            'SEO-основа и аналитика',
          ],
          priceNote: 'Стоимость — после короткого брифа',
          cta: 'Обсудить проект',
        },
        {
          id: 'brand',
          name: 'Сайт бренда',
          tagline: 'Полноценное представительство в сети',
          description:
            'Для бренда, которому нужен сайт «как у больших»: главная, о бренде, услуги или коллекции, блог или новости, контакты. Всё, чтобы вызывать доверие с первого визита.',
          terms: 'от 2–3 недель',
          features: [
            'До 5–7 страниц под ваш бренд',
            'Единый визуальный язык и типографика',
            'Каталог, услуги или портфолио',
            'Формы, карта, мессенджеры',
            'Базовая SEO-структура и аналитика',
            'Инструкция по правкам',
          ],
          priceNote: 'Стоимость — после короткого брифа',
          cta: 'Обсудить проект',
          highlight: true,
          badge: 'Чаще всего выбирают',
        },
        {
          id: 'shop',
          name: 'Каталог или магазин',
          tagline: 'Витрина, которая работает',
          description:
            'Для тех, кто продаёт товары или принимает записи онлайн: каталог с фильтрами, карточки товаров, корзина и оформление заказа или записи.',
          terms: 'от 3–5 недель',
          features: [
            'Каталог с категориями и фильтрами',
            'Карточки товаров и варианты',
            'Корзина и оформление заказа',
            'Онлайн-оплата или запись',
            'Интеграция с Telegram или CRM',
            'Аналитика продаж',
          ],
          priceNote: 'Стоимость — после короткого брифа',
          cta: 'Обсудить проект',
        },
      ],
      note: 'Точная смета и сроки — после короткого брифа. Оплата поэтапно, всё фиксируем до старта.',
      includesEyebrow: 'Включено',
      includesTitle: 'Что входит в каждый проект',
      includes: [
        {
          icon: 'design',
          title: 'Дизайн под бренд',
          text: 'Не шаблон: палитра, шрифты и сетка собираются вокруг вашего бренда.',
        },
        {
          icon: 'devices',
          title: 'Адаптив 320–1440 px',
          text: 'Сайт одинаково аккуратен на смартфоне, планшете и большом мониторе.',
        },
        {
          icon: 'speed',
          title: 'Скорость и Lighthouse 95+',
          text: 'Быстрая загрузка, оптимизированные изображения и плавные анимации.',
        },
        {
          icon: 'seo',
          title: 'SEO-основа',
          text: 'Семантическая вёрстка, мета-теги, Open Graph, sitemap и robots.txt.',
        },
        {
          icon: 'analytics',
          title: 'Аналитика и события',
          text: 'Яндекс.Метрика или GA4, цели на заявки и клики по кнопкам.',
        },
        {
          icon: 'a11y',
          title: 'Доступность и клавиатура',
          text: 'Контраст, фокус, корректные подписи и поддержка reduced-motion.',
        },
      ],
      fit: {
        eyebrow: 'Подбор',
        title: 'Подбор формата за 30 секунд',
        lead: 'Три коротких вопроса — и я покажу, какой формат сайта подойдёт вашему бренду, сколько времени займёт и что войдёт.',
        questions: [
          {
            id: 'need',
            question: 'Что нужно вашему бренду?',
            options: [
              { value: 'landing', label: 'Одностраничный сайт для запуска' },
              { value: 'brand', label: 'Полноценный сайт бренда' },
              { value: 'shop', label: 'Каталог или интернет-магазин' },
            ],
          },
          {
            id: 'materials',
            question: 'Что уже есть?',
            options: [
              { value: 'ready', label: 'Логотип, фото и тексты готовы' },
              { value: 'idea', label: 'Есть идея, но материалов пока нет' },
            ],
          },
          {
            id: 'timing',
            question: 'Когда нужен сайт?',
            options: [
              { value: 'asap', label: 'Как можно скорее' },
              { value: 'month', label: 'В течение месяца' },
              { value: 'explore', label: 'Просто присматриваюсь' },
            ],
          },
        ],
        empty: 'Выберите вариант — результат появится здесь.',
        resultLabel: 'Рекомендую',
        resultPrice: 'Стоимость — после короткого брифа',
        resultIncluded: 'Что войдёт в работу',
        points: {
          ready: [
            'Сборка по готовым материалам',
            'Правки на каждом этапе',
            'Запуск и передача доступов',
          ],
          idea: [
            'Помогу с текстами и структурой',
            'Подберу референсы и визуальный язык',
            'Правки на каждом этапе',
          ],
        },
        materials: {
          ready: 'Материалы готовы — стартуем сразу после брифа.',
          idea: 'Материалов пока нет — помогу собрать структуру и подскажу, что подготовить.',
        },
        timing: {
          asap: 'Срок «как можно скорее»: предлагаю ближайший свободный слот.',
          month: 'Успеваем в течение месяца — план подстроим под ваши даты.',
          explore: 'Без спешки: сначала покажу концепт, а вы спокойно решите.',
        },
        cta: 'Обсудить проект',
      },
    },
    concepts: {
      eyebrow: 'Концепты',
      title: 'Посмотрите, каким может быть сайт вашего бренда',
      lead: 'Три интерактивных концепта для вымышленных брендов — открываются как настоящие сайты. Покликайте меню, корзину и запись: так же будет работать ваш сайт.',
      note: 'Все бренды и товары в концептах вымышленные — это демонстрация дизайна и функциональности.',
      items: [
        {
          id: 'coffee',
          brand: 'ПАР',
          category: 'Кофейня',
          tagline: 'Кофе и завтраки в центре города',
          description:
            'Сайт кофейни с меню по категориям, сбором заказа и картой расположения.',
          features: ['Меню по категориям', 'Сбор заказа', 'Часы работы и адрес'],
          plan: 'landing',
          cta: 'Открыть концепт',
        },
        {
          id: 'barber',
          brand: 'КЛИНОК',
          category: 'Барбершоп',
          tagline: 'Стрижки и борода в мужской атмосфере',
          description:
            'Сайт барбершопа с услугами и ценами, записью к мастеру и подтверждением времени.',
          features: ['Услуги и цены', 'Выбор мастера и времени', 'Подтверждение записи'],
          plan: 'brand',
          cta: 'Открыть концепт',
        },
        {
          id: 'fashion',
          brand: 'ПОЛЕ',
          category: 'Бренд одежды',
          tagline: 'Базовая одежда из натуральных тканей',
          description:
            'Минималистичный магазин одежды с фильтрами, размерами, корзиной и оформлением заказа.',
          features: ['Фильтры и размеры', 'Корзина и количество', 'Оформление заказа'],
          plan: 'shop',
          cta: 'Открыть концепт',
        },
      ],
      modalEyebrow: 'Концепт бренда',
      modalCtaText: 'Хочу такой сайт для своего бренда',
      modalCta: 'Хочу такой сайт',
      modalNote:
        'Концепт выше — пример. Для вашего бренда я соберу такой же по смыслу и качеству, только с вашими названием, продуктами и текстами.',
      closeLabel: 'Закрыть концепт',
      loading: 'Загружаю концепт…',
    },
    comparison: {
      eyebrow: 'Сравнение',
      title: 'Почему со мной проще, чем с агентством или конструктором',
      lead: 'Без наценки за отдел продаж и без месяцев ожидания. При этом — индивидуальный дизайн и код, который не стыдно открыть.',
      cards: [
        {
          id: 'agency',
          name: 'Студия или агентство',
          tagline: 'Дорого и долго',
          rows: [
            { label: 'Срок', value: '2–4 месяца' },
            { label: 'Цена', value: 'В несколько раз выше' },
            { label: 'Кто ведёт проект', value: 'Менеджер, дизайнер, разработчик' },
            { label: 'Что видите до оплаты', value: 'Презентация и договор' },
            { label: 'Правки', value: 'По регламенту и за доплату' },
          ],
        },
        {
          id: 'builder',
          name: 'Конструктор сайтов',
          tagline: 'Быстро и дёшево, но узнаваемо',
          rows: [
            { label: 'Срок', value: 'Неделя, если разберётесь' },
            { label: 'Цена', value: 'Подписка навсегда' },
            { label: 'Кто ведёт проект', value: 'Вы сами' },
            { label: 'Что видите до оплаты', value: 'Шаблон из каталога' },
            { label: 'Правки', value: 'Ограничены возможностями шаблона' },
          ],
        },
        {
          id: 'me',
          name: 'Yury Kotok',
          tagline: 'Концепт до оплаты — результат как у больших',
          rows: [
            { label: 'Срок', value: 'От 1 до 5 недель' },
            { label: 'Цена', value: 'Фиксированная смета после брифа' },
            { label: 'Кто ведёт проект', value: 'Я — от идеи до запуска' },
            { label: 'Что видите до оплаты', value: 'Готовый концепт вашего бренда' },
            { label: 'Правки', value: 'Спокойно на каждом этапе' },
          ],
          highlight: true,
          badge: 'Выгоднее всего',
        },
      ],
      note: 'Цены и сроки студий — средние по рынку; зависят от задач и подрядчика.',
    },
    faq: {
      eyebrow: 'Вопросы',
      title: 'Частые вопросы о работе',
      lead: 'Коротко о том, как всё устроено. Если не нашли ответ — напишите, отвечу лично.',
      items: [
        {
          q: 'Что такое «концепт до оплаты»?',
          a: 'Я собираю прототип главной страницы с вашим названием, продуктами и текстами и показываю его в браузере. Вы видите реальный сайт, а не картинку, и только потом решаете, работать ли дальше.',
        },
        {
          q: 'Сколько стоит концепт?',
          a: 'Ничего. Концепт бесплатный и остаётся у вас как пример. Если решите заказывать полноценный сайт — зачтём его в работу.',
        },
        {
          q: 'А если концепт мне не понравится?',
          a: 'Вы просто ничего не платите и не обязаны объяснять причину. По желанию могу прислать короткий разбор, что можно улучшить.',
        },
        {
          q: 'Сколько стоит сайт?',
          a: 'Зависит от формата и объёма. После короткого брифа я называю фиксированную смету и сроки — сумма не меняется по ходу работы.',
        },
        {
          q: 'Как проходит оплата?',
          a: 'Поэтапно: аванс после утверждения концепта, затем оплата после сборки и запуска. Все этапы и суммы прописаны заранее.',
        },
        {
          q: 'У меня нет текстов и фото. Что делать?',
          a: 'Это нормально. Помогу собрать структуру, подскажу, какие фото нужны, и напишу или отредактирую тексты. Можно стартовать только с идеи.',
        },
        {
          q: 'На чём делаете сайты и где они будут работать?',
          a: 'React и TypeScript, сборка через Vite. Размещаю на Vercel или вашем хостинге, подключаю домен, почту и аналитику. Код остаётся у вас.',
        },
        {
          q: 'Что после запуска?',
          a: 'Передаю доступы и короткую инструкцию, помогаю с правками в первый месяц. Дальше можно продлить поддержку или вносить изменения самостоятельно.',
        },
      ],
    },
    profile: {
      name: 'Yury Kotok',
      shortName: 'Юрий',
      initials: 'YK',
      role: 'Сайты для брендов',
      availability: 'Свободен для новых проектов',
      location: 'Работаю удалённо',
      email: 'kotokyura@gmail.com',
      telegram: 'https://t.me/ktk314',
      about: [
        'Меня зовут Yury, я делаю сайты для брендов, о которых пока мало кто знает. Пять лет в продуктовой разработке: React, TypeScript, внимание к деталям и скорости.',
        'Мой подход простой: сначала показываю готовый концепт вашего бренда — с вашим названием, продуктами и текстами. Вы видите сайт в деле и только потом решаете, покупать ли.',
        'Работаю без посредников: вы общаетесь напрямую с тем, кто придумывает дизайн и пишет код. Поэтому решения принимаются быстро, а результат получается аккуратным и недорогим.',
      ],
      stats: [
        { value: '5+', label: 'лет в разработке' },
        { value: '30+', label: 'сайтов и интерфейсов' },
        { value: '0 ₽', label: 'за первый концепт' },
      ],
    },
    facts: [
      {
        icon: 'code',
        title: 'Не шаблон',
        text: 'Дизайн и вёрстка собираются под ваш бренд: палитра, шрифты, структура.',
      },
      {
        icon: 'spark',
        title: 'Концепт до оплаты',
        text: 'Сначала вы видите готовый сайт своего бренда — потом решаете, покупать ли.',
      },
      {
        icon: 'gauge',
        title: 'Скорость',
        text: 'Lighthouse 95+, быстрая загрузка и адаптив от 320 до 1440 px.',
      },
    ],
    experience: [
      {
        period: '2024 — сейчас',
        role: 'Frontend-разработчик',
        company: 'Фриланс и продуктовые команды',
        summary:
          'Отвечаю за интерфейсы целиком: от обсуждения сценария до релиза и метрик.',
        points: [
          'Собираю интерфейсы на React и TypeScript для стартапов и малого бизнеса.',
          'Сократил время на новые страницы, вынеся общие компоненты и токены в дизайн-систему.',
          'Держу Lighthouse 95+ и проверяю доступность до релиза, а не после.',
        ],
        stack: ['React', 'TypeScript', 'Vite', 'CSS'],
      },
      {
        period: '2022 — 2024',
        role: 'Frontend-разработчик',
        company: 'Digital-агентство',
        summary:
          'Вёл несколько проектов параллельно: лендинги, корпоративные сайты и внутренние админки.',
        points: [
          'Держал в работе 6–8 проектов одновременно и сдавал их без переносов сроков.',
          'Перевёл сборку на Vite и настроил общие линты — сборки ускорились в разы.',
          'Проводил код-ревью и помогал дизайнерам проверять макеты на адаптивность.',
        ],
        stack: ['React', 'JavaScript', 'SCSS', 'Git'],
      },
      {
        period: '2021 — 2022',
        role: 'Junior Frontend-разработчик',
        company: 'Веб-студия',
        summary:
          'Начинал с вёрстки и постепенно забрал интерактив и интеграции с API.',
        points: [
          'Верстал адаптивные интерфейсы по макетам Figma с точностью до отступа.',
          'Добавлял анимации и интерактивные блоки на чистом JavaScript.',
          'Разобрался с Git, код-ревью и процессами выпуска релизов.',
        ],
        stack: ['HTML', 'CSS', 'JavaScript', 'Figma'],
      },
    ],
    testimonials: [
      {
        quote:
          'Юрий берёт задачу целиком: сам задаёт вопросы по макету, предлагает, как упростить сценарий, и приносит готовый результат. С ним релизы перестали переноситься.',
        name: 'Анна Морозова',
        role: 'Product Manager',
        initials: 'АМ',
      },
      {
        quote:
          'Отдал ему админку, которую до этого переделывали трижды. Через две недели получил интерфейс, в котором новый менеджер разобрался без инструкции.',
        name: 'Дмитрий Соколов',
        role: 'Основатель студии',
        initials: 'ДС',
      },
      {
        quote:
          'Редкий случай, когда вёрстка получается лучше макета: он замечает, что на телефоне кнопка уезжает под палец, и предлагает решение раньше, чем я успеваю спросить.',
        name: 'Елена Ким',
        role: 'Product Designer',
        initials: 'ЕК',
      },
    ],
    blog: {
      metaTitle: 'Блог фронтенд-разработчика',
      metaDescription:
        'Заметки о React, TypeScript, производительности и деталях интерфейса — на примере проектов этого сайта.',
      title: 'Заметки о фронтенде',
      lead: 'Пишу о решениях, которые можно проверить в коде: демо, анимации, типизация и SEO.',
      backHome: 'На главную',
      readMore: 'Читать заметку',
      backToBlog: 'Все заметки',
      minRead: 'мин чтения',
      posts: [
        {
          slug: 'demos-without-libraries',
          title: 'Живые демо без единой библиотеки',
          excerpt:
            'Как три интерактивных проекта на сайте работают на чистом React и SVG — без чартов, стейт-менеджеров и UI-китов.',
          date: '2026-10-18',
          dateLabel: '18 октября 2026',
          readingTime: '6 мин',
          tags: ['React', 'SVG', 'Архитектура'],
          blocks: [
            {
              type: 'paragraph',
              text: 'Когда я добавлял на сайт живые демо, хотелось, чтобы их можно было потрогать, а не просто посмотреть на скриншот. Ограничение было одно: никаких тяжёлых зависимостей. Всё нужное уже есть в React и браузере.',
            },
            { type: 'heading', text: 'График на SVG' },
            {
              type: 'paragraph',
              text: 'Данные для графика — обычный массив точек. Я перевожу их в координаты через viewBox и рисую path: масштабирование остаётся за браузером, а наведение считается по индексу ближайшей точки. Никакого canvas и пересчёта пикселей при ресайзе.',
            },
            { type: 'heading', text: 'Корзина как производное состояние' },
            {
              type: 'paragraph',
              text: 'В магазине хранится только список позиций. Сумма, количество и скидки вычисляются из него, поэтому состояние не может разъехаться: нет второго источника правды, который нужно синхронизировать.',
            },
            {
              type: 'list',
              items: [
                'Фильтры и сортировка — чистые функции над каталогом.',
                'Корзина — пара «товар → количество».',
                'Оформление заказа очищает состояние и показывает подтверждение.',
              ],
            },
            { type: 'heading', text: 'Трекер и localStorage' },
            {
              type: 'paragraph',
              text: 'В трекере важно не потерять прогресс. Запись сохраняется в localStorage при каждом изменении, а при загрузке парсится в try/catch: если данные повреждены, приложение стартует с пустым списком, а не падает.',
            },
            {
              type: 'quote',
              text: 'Самое сложное в демо — не нарисовать интерфейс, а сделать так, чтобы он вёл себя предсказуемо после сотни кликов.',
            },
            {
              type: 'paragraph',
              text: 'В итоге три демо добавляют к бандлу меньше, чем одна средняя чарт-библиотека, и продолжают работать после загрузки страницы.',
            },
          ],
        },
        {
          slug: 'motion-that-doesnt-get-in-the-way',
          title: 'Анимации, которые не мешают',
          excerpt:
            'Почему на этом сайте нет motion-библиотеки и как обойтись transform, opacity и IntersectionObserver.',
          date: '2026-09-27',
          dateLabel: '27 сентября 2026',
          readingTime: '5 мин',
          tags: ['CSS', 'Производительность', 'UX'],
          blocks: [
            {
              type: 'paragraph',
              text: 'Анимация нужна не для красоты. Она объясняет, откуда появился блок, что изменилось и куда нажать. Если анимация не отвечает на вопрос — она мешает.',
            },
            { type: 'heading', text: 'Только transform и opacity' },
            {
              type: 'paragraph',
              text: 'Эти два свойства браузер анимирует на композиторе: они не вызывают пересчёт layout и не заставляют перерисовывать соседние элементы. Как только в transition попадают width, top или box-shadow, начинаются дёрганья на слабых машинах.',
            },
            { type: 'heading', text: 'IntersectionObserver вместо scroll' },
            {
              type: 'paragraph',
              text: 'Появление секций построено на наблюдателе: он срабатывает один раз, когда блок попадает в зону видимости, и сразу отписывается. Обработчик scroll, который на каждом кадре считает getBoundingClientRect, — самый простой способ уронить FPS.',
            },
            {
              type: 'list',
              items: [
                'Задержка появления задаётся через CSS-переменную, а не таймером.',
                'Первый экран показывается сразу, без ожидания наблюдателя.',
                'Ссылки и кнопки остаются кликабельными во время анимации.',
              ],
            },
            { type: 'heading', text: 'Когда лучше без анимации' },
            {
              type: 'paragraph',
              text: 'Если пользователь просит уменьшить движение, контент должен оставаться доступным. На этом сайте анимации включены всегда — так попросил владелец, — но правило про доступность стоит держать в голове при следующем редизайне.',
            },
            {
              type: 'paragraph',
              text: 'Без библиотеки анимаций бандл остаётся маленьким, а поведение предсказуемым: всё описано в CSS, и его видно в DevTools.',
            },
          ],
        },
        {
          slug: 'bilingual-site-one-source',
          title: 'Двуязычный сайт на одном источнике данных',
          excerpt:
            'Как держать RU и EN синхронными, не дублируя вёрстку и не забывая про SEO.',
          date: '2026-08-30',
          dateLabel: '30 августа 2026',
          readingTime: '4 мин',
          tags: ['TypeScript', 'i18n', 'SEO'],
          blocks: [
            {
              type: 'paragraph',
              text: 'Самый быстрый способ сделать двуязычный сайт — скопировать компоненты и перевести текст. Самый надёжный — держать один набор компонентов и два набора строк.',
            },
            { type: 'heading', text: 'Тип как контракт' },
            {
              type: 'paragraph',
              text: 'Весь контент описан типом SiteContent, а siteContent — это Record<Language, SiteContent>. Если в английской версии забыть поле, TypeScript не даст собрать проект. Это дешевле, чем ловить пустой заголовок на проде.',
            },
            { type: 'heading', text: 'Язык в URL, а не только в localStorage' },
            {
              type: 'paragraph',
              text: 'Переключатель меняет адрес: русская версия живёт на /, английская — на /en. Так ссылку можно отправить сразу на нужном языке, а поисковик видит две страницы с правильными hreflang, а не одну с переключателем.',
            },
            {
              type: 'list',
              items: [
                'Заголовок, description и Open Graph обновляются вместе с маршрутом.',
                'sitemap.xml содержит обе языковые версии и статьи блога.',
                'Тесты проверяют, что наборы строк в RU и EN совпадают.',
              ],
            },
            { type: 'heading', text: 'Что это даёт' },
            {
              type: 'paragraph',
              text: 'Контент правится в одном файле, перевод не отстаёт, а SEO не зависит от того, догадается ли краулер нажать на переключатель. Для небольшого сайта этого достаточно — без i18n-фреймворка и лишних зависимостей.',
            },
          ],
        },
      ],
    },
    skills: [
      {
        title: 'Frontend',
        items: ['React', 'TypeScript', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
      },
      {
        title: 'Инструменты',
        items: ['Vite', 'Git', 'Figma', 'Storybook', 'Jest', 'ESLint'],
      },
      {
        title: 'Дополнительно',
        items: ['Node.js', 'REST API', 'Анимации', 'Доступность (a11y)', 'Оптимизация'],
      },
    ],
    projects: [
      {
        title: 'Orbit Dashboard',
        description:
          'Аналитическая панель: интерактивный SVG-график, переключение периода и разбивка по источникам трафика. Всё считается на клиенте.',
        tags: ['React', 'TypeScript', 'SVG'],
        year: '2026',
        tone: 'violet',
        demoId: 'orbit',
        demoUrl: null,
        codeUrl: 'https://github.com/kotokyra-dev/portfolio',
        case: {
          challenge:
            'Нужна была панель, которая показывает динамику трафика за период и работает без бэкенда: все данные живут в браузере.',
          solution: [
            'Собрал интерактивный SVG-график с наведением и подсказками без сторонних библиотек.',
            'Добавил переключение периода на 7, 30 и 90 дней и пересчёт агрегатов на клиенте.',
            'Показал разбивку по источникам трафика с доступной легендой и подписями.',
          ],
          result:
            'График и метрики пересчитываются мгновенно, без запросов к серверу и без загрузки чарт-библиотек.',
          metrics: [
            { value: '3', label: 'периода отчёта' },
            { value: '0', label: 'внешних зависимостей' },
            { value: 'SVG', label: 'вместо canvas' },
          ],
        },
      },
      {
        title: 'Nord Store',
        description:
          'Мини-магазин с фильтрами по категориям, сортировкой по цене и рабочей корзиной: количество, сумма и оформление заказа.',
        tags: ['React', 'TypeScript', 'State'],
        year: '2026',
        tone: 'cyan',
        demoId: 'store',
        demoUrl: null,
        codeUrl: 'https://github.com/kotokyra-dev/portfolio',
        case: {
          challenge:
            'Показать полный цикл покупки в одном экране: выбор товара, фильтры, корзина и оформление заказа.',
          solution: [
            'Сделал фильтры по категориям и сортировку по цене и названию.',
            'Собрал корзину с изменением количества, подсчётом суммы и понятным пустым состоянием.',
            'Добавил оформление заказа с подтверждением и очисткой корзины.',
          ],
          result:
            'Весь сценарий — от выбора товара до заказа — проходит без перезагрузки страницы и потери состояния.',
          metrics: [
            { value: '12', label: 'товаров в каталоге' },
            { value: '4', label: 'категории' },
            { value: '1', label: 'экран' },
          ],
        },
      },
      {
        title: 'Pulse Fit',
        description:
          'Трекер тренировок: недельная цель, добавление и удаление записей, сохранение прогресса в localStorage между визитами.',
        tags: ['React', 'TypeScript', 'localStorage'],
        year: '2026',
        tone: 'amber',
        demoId: 'fitness',
        demoUrl: null,
        codeUrl: 'https://github.com/kotokyra-dev/portfolio',
        case: {
          challenge:
            'Трекер тренировок, который помнит прогресс между визитами и мотивирует закрыть недельную цель.',
          solution: [
            'Добавил создание и удаление записей с валидацией ввода.',
            'Нарисовал кольцо прогресса недельной цели на SVG без библиотек.',
            'Сохранил данные в localStorage и восстановил их при следующем визите.',
          ],
          result:
            'Прогресс не теряется при перезагрузке, а цель видна с первого экрана.',
          metrics: [
            { value: '7', label: 'дней в цели' },
            { value: 'localStorage', label: 'хранение' },
            { value: '0', label: 'запросов к API' },
          ],
        },
      },
      {
        title: 'Portfolio',
        description:
          'Этот сайт: двуязычный интерфейс (RU/EN), светлая и тёмная темы, адаптивная вёрстка и анимации при прокрутке.',
        tags: ['React', 'Vite', 'i18n'],
        year: '2026',
        tone: 'pink',
        demoId: null,
        demoUrl: null,
        codeUrl: 'https://github.com/kotokyra-dev/portfolio',
        case: {
          challenge:
            'Собрать личный сайт, который одинаково хорошо выглядит на телефоне и десктопе, в двух языках и двух темах.',
          solution: [
            'Вынес весь контент в один типизированный источник для RU и EN.',
            'Сделал темы на CSS-переменных без мигания при загрузке страницы.',
            'Добавил анимации появления на IntersectionObserver и навигацию с клавиатуры.',
          ],
          result:
            'Сайт собирается в статику, деплоится автоматически и не тянет тяжёлых UI-библиотек.',
          metrics: [
            { value: '2', label: 'языка' },
            { value: '2', label: 'темы' },
            { value: '0', label: 'UI-библиотек' },
          ],
        },
      },
      {
        title: 'NeuroHelper',
        description:
          'Бесплатный ИИ-ассистент в Telegram: ответы с памятью диалога, генерация картинок на FLUX, разбор фото и голоса, монетизация через встроенные платежи Telegram Stars.',
        tags: ['Python', 'Telegram', 'AI'],
        year: '2026',
        tone: 'lime',
        demoId: null,
        demoUrl: 'https://t.me/kotyura_bot',
        codeUrl: 'https://t.me/kotyura_bot',
        case: {
          challenge:
            'Нужен был ИИ-ассистент, которым пользуются прямо в чате, без регистрации и VPN, и который при этом зарабатывает без внешних платёжных систем и договоров.',
          solution: [
            'Собрал бота на Python: память диалога, генерация картинок через FLUX, разбор фото и голосовых сообщений, цепочка резервных ИИ-провайдеров.',
            'Сделал freemium: бесплатные запросы в день, Premium и кредиты — оплата встроенными средствами Telegram (Stars).',
            'Добавил реферальную программу с наградами за приглашённых, лимиты, админку и автоперезапуск через watchdog.',
          ],
          result:
            'Пользователю не нужен аккаунт, карта и VPN, а монетизация идёт по встроенным платежам Telegram — без эквайринга, договоров и налоговой сложности.',
          metrics: [
            { value: '0 ₽', label: 'порог входа для пользователя' },
            { value: 'Stars', label: 'встроенные платежи Telegram' },
            { value: '24/7', label: 'watchdog и автоперезапуск' },
          ],
        },
      },
    ],
    bot: {
      metaTitle: 'NeuroHelper — ИИ-помощник в Telegram',
      metaDescription:
        'Бесплатный ИИ-ассистент в Telegram: ответы с памятью диалога, тексты, перевод, идеи и генерация картинок. Попробуйте без регистрации и VPN.',
      eyebrow: 'Мой проект',
      title: 'NeuroHelper — ИИ-помощник в Telegram',
      lead:
        'Отвечает на вопросы, пишет тексты, переводит, придумывает идеи и рисует картинки. Без регистрации, установки приложений и VPN — просто чат в Telegram.',
      status: 'Работает 24/7 · есть бесплатный тариф',
      ctaPrimary: 'Открыть в Telegram',
      ctaSecondary: 'Смотреть тарифы',
      stats: [
        { value: '0 ₽', label: 'стоит попробовать' },
        { value: '15 / 3', label: 'запросов и картинок в день' },
        { value: '24/7', label: 'бот на связи' },
      ],
      chat: {
        name: '@kotyura_bot',
        online: 'онлайн',
        userText: 'Придумай три подписи к фото с утренним кофе',
        botText:
          'Вот три варианта: «Утро начинается здесь», «Кофе — мой личный план на день» и «Маленький ритуал, который задаёт тон».',
        userText2: 'А теперь нарисуй обложку к посту',
        artLabel: 'FLUX · обложка по описанию',
      },
      featuresTitle: 'Что умеет бот',
      featuresLead:
        'Один чат вместо десятка приложений: помощь с текстом, картинками и повседневными задачами.',
      featuresEyebrow: 'Возможности',
      features: [
        {
          icon: 'chat',
          title: 'Помнит диалог',
          text: 'Понимает контекст беседы: можно уточнять, продолжать и возвращаться к теме без повторений.',
        },
        {
          icon: 'spark',
          title: 'Тексты и идеи',
          text: 'Посты, письма, описания товаров, планы и поздравления — в нужном тоне и объёме.',
        },
        {
          icon: 'image',
          title: 'Рисует картинки',
          text: 'Иллюстрации, обложки и аватары по текстовому описанию — на модели FLUX.',
        },
        {
          icon: 'mic',
          title: 'Разбирает фото и голос',
          text: 'Пришлите скриншот, фото документа или голосовое — бот поймёт и ответит.',
        },
        {
          icon: 'tools',
          title: 'Готовые инструменты',
          text: 'Перевод, краткое содержание, переписывание, посты, идеи и код — отдельными командами.',
        },
        {
          icon: 'stars',
          title: 'Оплата внутри Telegram',
          text: 'Premium и кредиты покупаются в пару касаний через Telegram Stars, без карты и сторонних сайтов.',
        },
      ],
      pricingTitle: 'Сколько стоит',
      pricingLead:
        'Начните бесплатно. Если понравится — снимите лимиты на месяц или докупите кредиты.',
      pricingEyebrow: 'Тарифы',
      plans: [
        {
          name: 'Бесплатно',
          price: '0 ₽',
          period: 'навсегда',
          description: 'Чтобы познакомиться с ботом и закрыть повседневные задачи.',
          features: [
            '15 запросов к ИИ в день',
            '3 сгенерированные картинки в день',
            'Все инструменты и память диалога',
            '5 кредитов в подарок при старте',
          ],
          cta: 'Начать бесплатно',
        },
        {
          name: 'Premium',
          price: '250 Stars',
          period: 'за 30 дней',
          description: 'Для тех, кто пользуется ботом каждый день.',
          features: [
            '1000 запросов к ИИ в день',
            '100 картинок в день',
            'Все инструменты и память диалога',
            '30 дней Premium, продление — вручную',
          ],
          cta: 'Оформить Premium',
          highlight: true,
          badge: 'Выбор большинства',
        },
        {
          name: 'Кредиты',
          price: '100 Stars',
          period: 'за 25 кредитов',
          description: 'Когда дневной лимит закончился, а подписка пока не нужна.',
          features: [
            '1 кредит = 1 запрос или картинка сверх лимита',
            'Кредиты не сгорают',
            'Работают на бесплатном тарифе',
            'Плюс 5 кредитов за каждого друга',
          ],
          cta: 'Купить кредиты',
        },
      ],
      pricingNote:
        'Оплата проходит внутри Telegram. Цены указаны в Stars — внутренней валюте Telegram.',
      refEyebrow: 'Реферальная программа',
      refTitle: 'Приглашайте друзей — получайте Premium',
      refText:
        'За каждого друга, который начнёт пользоваться ботом, вы получаете 5 кредитов. А за активных приглашённых — дни Premium.',
      refCta: 'Получить ссылку в боте',
      refMilestones: [
        { referrals: '3 друга', reward: '7 дней Premium' },
        { referrals: '10 друзей', reward: '30 дней Premium' },
        { referrals: '25 друзей', reward: '90 дней Premium' },
        { referrals: '50 друзей', reward: '180 дней Premium' },
      ],
      faqTitle: 'Частые вопросы',
      faqEyebrow: 'FAQ',
      faq: [
        {
          q: 'Нужна регистрация или установка?',
          a: 'Нет. Откройте бота по ссылке и напишите сообщение — аккаунт создаётся автоматически внутри Telegram.',
        },
        {
          q: 'Это правда бесплатно?',
          a: 'Да. На бесплатном тарифе доступно 15 запросов к ИИ и 3 картинки в день. Premium нужен, только если хочется больше.',
        },
        {
          q: 'Как оплатить Premium?',
          a: 'Прямо в боте через Telegram Stars. Банковская карта не нужна, подписка оформляется в пару касаний.',
        },
        {
          q: 'Что будет, когда закончится дневной лимит?',
          a: 'Можно купить кредиты — они не сгорают и дают дополнительные запросы. Или оформить Premium и снять лимиты на 30 дней.',
        },
        {
          q: 'Бот работает круглосуточно?',
          a: 'Да, на сервере настроен watchdog: при сбое бот автоматически перезапускается.',
        },
      ],
      ctaTitle: 'Попробуйте NeuroHelper бесплатно',
      ctaText:
        'Откройте бота в Telegram и задайте первый вопрос — на это уйдёт меньше минуты.',
      ctaButton: 'Открыть бота',
      ctaNote: 'Без регистрации · без карты · работает в Telegram',
      backHome: 'На главную',
      botLink: 'https://t.me/kotyura_bot',
    },
    socials: [
      { label: 'GitHub', href: 'https://github.com/kotokyra-dev', icon: 'github' },
      { label: 'Telegram', href: 'https://t.me/ktk314', icon: 'telegram' },
    ],
    ui: {
      languageLabel: 'Язык',
      themeToLight: 'Включить светлую тему',
      themeToDark: 'Включить тёмную тему',
      menuOpen: 'Открыть меню',
      menuClose: 'Закрыть меню',
      navLabel: 'Основная навигация',
      contactCta: 'Получить концепт',
      heroTitleStart: 'Сайты для',
      heroTitleAccent: 'брендов,',
      heroTitleEnd: 'о которых пока мало кто знает.',
      heroLead:
        'Сначала показываю готовый концепт сайта вашего бренда — вы смотрите, трогаете и только потом решаете, покупать ли. Дизайн, код и запуск — без агентств и переплат.',
      getConcept: 'Получить концепт сайта',
      viewProjects: 'Смотреть концепты',
      writeMe: 'Написать мне',
      marqueeLabel: 'Что умею и что важно',
      aboutEyebrow: 'О себе',
      aboutTitle: 'Разработчик, который сначала показывает результат',
      aboutLead:
        'Не продаю обещаниями — показываю готовый сайт вашего бренда и даю решить без давления.',
      aboutSign: 'Yury Kotok · отвечаю лично, без менеджеров',
      experienceEyebrow: 'Опыт',
      experienceTitle: 'Пять лет в продуктовой разработке',
      experienceLead:
        'От вёрстки лендингов до интерфейсов с живыми демо и аналитикой.',
      testimonialsEyebrow: 'Отзывы',
      testimonialsTitle: 'Что говорят люди, с которыми я работал',
      testimonialsLead:
        'Короткие отзывы коллег и клиентов — без регалий и красивых слов.',
      blogNav: 'Блог',
      notFoundTitle: 'Страница не нашлась',
      notFoundText: 'Возможно, ссылка устарела или в адресе опечатка.',
      notFoundCta: 'Вернуться на главную',
      skillsEyebrow: 'Навыки',
      skillsTitle: 'Технологии, с которыми работаю каждый день',
      skillsLead:
        'Подбираю инструменты под задачу, а не наоборот — от прототипа до продакшена.',
      projectsEyebrow: 'Работы',
      projectsTitle: 'Проекты, которые можно открыть прямо сейчас',
      projectsLead:
        'Живые демо и реальные задачи: от аналитических панелей до магазинов и сервисов. Каждый можно покликать.',
      demo: 'Демо',
      code: 'Код',
      caseCta: 'Кейс',
      caseEyebrow: 'Разбор проекта',
      caseChallenge: 'Задача',
      caseSolution: 'Что сделал',
      caseResult: 'Результат',
      caseClose: 'Закрыть кейс',
      contactEyebrow: 'Контакты',
      contactTitle: 'Расскажите о бренде — пришлю концепт',
      contactLead:
        'Напишите пару слов о задаче. В ответ пришлю вопросы для брифа или сразу первый набросок концепта. Отвечаю в течение рабочего дня.',
      telegramCta: 'Написать в Telegram',
      formName: 'Имя',
      formEmail: 'Email',
      formMessage: 'Сообщение',
      formNamePlaceholder: 'Как к вам обращаться',
      formEmailPlaceholder: 'you@example.com',
      formMessagePlaceholder: 'Пара слов о бренде, задаче и сроках',
      formSubmit: 'Отправить сообщение',
      formSending: 'Отправляю…',
      formSuccess: 'Сообщение отправлено. Отвечу в течение рабочего дня.',
      formError: 'Не получилось отправить. Напишите на почту — ссылка ниже.',
      formFallback: 'Отправить в Telegram',
      formFallbackHint: 'Откроется чат с готовым текстом сообщения — останется нажать «Отправить».',
      formPrivacy: 'Отправляя форму, вы соглашаетесь на обработку данных для ответа.',
      formRequired: 'Заполните это поле',
      formEmailInvalid: 'Проверьте адрес почты',
      formMessageShort: 'Минимум 10 символов',
      formOr: 'или',
      formPackage: 'Что вам нужно?',
      formPackageUndecided: 'Пока не определился — подскажите',
      footerMadeWith: 'Сделано на React + Vite',
      backToTop: 'Наверх',
      socialsLabel: 'Социальные сети',
    },
  },
  en: {
    meta: {
      title: 'Yury Kotok — websites for brands few people know yet',
      description:
        'I build websites for brands few people know yet: first I show a ready-made concept of your brand, then you decide whether to buy. React, TypeScript, Lighthouse 95+.',
    },
    nav: [
      { id: 'about', label: 'About' },
      { id: 'process', label: 'Process' },
      { id: 'services', label: 'Services' },
      { id: 'concepts', label: 'Concepts' },
      { id: 'projects', label: 'Work' },
      { id: 'blog', label: 'Blog' },
      { id: 'contact', label: 'Contact' },
    ],
    marquee: [
      'Concept before payment',
      'Landing pages',
      'Brand websites',
      'Catalogues & stores',
      'Responsive 320–1440',
      'Lighthouse 95+',
      'SEO foundation',
      'Analytics',
      'Accessibility',
      'React + TypeScript',
    ],
    heroChips: ['Free concept', 'Responsive 320–1440', 'Lighthouse 95+'],
    process: {
      eyebrow: 'Process',
      title: 'A clear path from idea to a finished website',
      lead: 'Four transparent steps. You always know what is happening, how long it takes and what you get in the end.',
      steps: [
        {
          step: '01',
          title: 'Short brief',
          text: 'We talk for 15–20 minutes or exchange messages: what the brand does, who the site is for and what should come first.',
          meta: '15–20 minutes',
        },
        {
          step: '02',
          title: 'Your brand concept',
          text: 'I show a ready-made prototype of the home page with your name, products and copy. Not a mockup in a vacuum — a live site you can open and click.',
          meta: '2–4 days',
        },
        {
          step: '03',
          title: 'Building the site',
          text: 'Once you say yes, we turn the concept into a full website: inner pages, forms, catalogue or booking, analytics. I share progress every couple of days.',
          meta: '1 to 5 weeks',
        },
        {
          step: '04',
          title: 'Launch and support',
          text: 'We publish on your domain, connect email and analytics, and I hand over access and a short guide. I stay in touch after launch.',
          meta: 'launch in 1 day',
        },
      ],
      promise: {
        eyebrow: 'Why it works',
        title: 'You see the website before you pay',
        text: 'Usually people buy a website blind, based on a portfolio and promises. I do the opposite: I build a concept for your brand and show it in action. If you like it, we turn it into a full site. If not, you lose nothing.',
        points: [
          'Home page concept before any payment or contract',
          'Fixed quote after the brief — no surprises at the end',
          'Staged payments: deposit after the concept, balance on delivery',
        ],
        cta: 'I want to see a concept',
        note: 'I reply within one business day',
      },
    },
    services: {
      eyebrow: 'Services',
      title: 'Formats for the job your brand needs',
      lead: 'From a one-page site to a catalogue with a cart. Not sure what to pick? Try the 30-second picker below.',
      plans: [
        {
          id: 'landing',
          name: 'Landing page',
          tagline: 'One page that sells',
          description:
            'For a product launch, a service or a new direction: a strong first screen, clear offer structure, enquiry forms and obvious calls to action.',
          terms: 'from 1 week',
          features: [
            'Custom design for your brand',
            'Offer structure and copy',
            'Responsive 320–1440 px',
            'Enquiry form and messengers',
            'SEO foundation and analytics',
          ],
          priceNote: 'Price — after a short brief',
          cta: 'Discuss the project',
        },
        {
          id: 'brand',
          name: 'Brand website',
          tagline: 'A proper home online',
          description:
            'For a brand that needs a site like the big players have: home, about, services or collections, blog or news, contacts. Everything to earn trust from the first visit.',
          terms: 'from 2–3 weeks',
          features: [
            'Up to 5–7 pages for your brand',
            'Consistent visual language and typography',
            'Catalogue, services or portfolio',
            'Forms, map, messengers',
            'Basic SEO structure and analytics',
            'Guide for making edits',
          ],
          priceNote: 'Price — after a short brief',
          cta: 'Discuss the project',
          highlight: true,
          badge: 'Most chosen',
        },
        {
          id: 'shop',
          name: 'Catalogue or store',
          tagline: 'A showcase that works',
          description:
            'For those who sell products or take bookings online: a catalogue with filters, product cards, a cart and checkout or booking.',
          terms: 'from 3–5 weeks',
          features: [
            'Catalogue with categories and filters',
            'Product cards and variants',
            'Cart and checkout',
            'Online payment or booking',
            'Telegram or CRM integration',
            'Sales analytics',
          ],
          priceNote: 'Price — after a short brief',
          cta: 'Discuss the project',
        },
      ],
      note: 'Exact quote and timeline — after a short brief. Staged payments, everything agreed before we start.',
      includesEyebrow: 'Included',
      includesTitle: 'What every project includes',
      includes: [
        {
          icon: 'design',
          title: 'Brand-led design',
          text: 'Not a template: palette, fonts and grid are built around your brand.',
        },
        {
          icon: 'devices',
          title: 'Responsive 320–1440 px',
          text: 'The site looks equally sharp on a phone, tablet and large monitor.',
        },
        {
          icon: 'speed',
          title: 'Speed and Lighthouse 95+',
          text: 'Fast loading, optimised images and smooth animations.',
        },
        {
          icon: 'seo',
          title: 'SEO foundation',
          text: 'Semantic markup, meta tags, Open Graph, sitemap and robots.txt.',
        },
        {
          icon: 'analytics',
          title: 'Analytics and events',
          text: 'Yandex.Metrica or GA4, goals for enquiries and button clicks.',
        },
        {
          icon: 'a11y',
          title: 'Accessibility and keyboard',
          text: 'Contrast, focus, proper labels and reduced-motion support.',
        },
      ],
      fit: {
        eyebrow: 'Picker',
        title: 'Pick a format in 30 seconds',
        lead: 'Three quick questions — and I will show which site format suits your brand, how long it takes and what is included.',
        questions: [
          {
            id: 'need',
            question: 'What does your brand need?',
            options: [
              { value: 'landing', label: 'A one-page site for a launch' },
              { value: 'brand', label: 'A full brand website' },
              { value: 'shop', label: 'A catalogue or online store' },
            ],
          },
          {
            id: 'materials',
            question: 'What do you already have?',
            options: [
              { value: 'ready', label: 'Logo, photos and copy are ready' },
              { value: 'idea', label: 'I have an idea, no materials yet' },
            ],
          },
          {
            id: 'timing',
            question: 'When do you need the site?',
            options: [
              { value: 'asap', label: 'As soon as possible' },
              { value: 'month', label: 'Within a month' },
              { value: 'explore', label: 'Just looking around' },
            ],
          },
        ],
        empty: 'Pick an option — the result will appear here.',
        resultLabel: 'I recommend',
        resultPrice: 'Price — after a short brief',
        resultIncluded: 'What is included',
        points: {
          ready: [
            'Built from your ready materials',
            'Revisions at every stage',
            'Launch and access handover',
          ],
          idea: [
            'Help with copy and structure',
            'References and visual direction',
            'Revisions at every stage',
          ],
        },
        materials: {
          ready: 'Materials are ready — we start right after the brief.',
          idea: 'No materials yet — I will help with the structure and tell you what to prepare.',
        },
        timing: {
          asap: 'As soon as possible: I will offer the nearest free slot.',
          month: 'We will make it within a month — the plan adjusts to your dates.',
          explore: 'No rush: first I show a concept, then you decide calmly.',
        },
        cta: 'Discuss the project',
      },
    },
    concepts: {
      eyebrow: 'Concepts',
      title: 'See what your brand website could look like',
      lead: 'Three interactive concepts for fictional brands — they open like real websites. Click around the menu, cart and booking: your site will work the same way.',
      note: 'All brands and products in the concepts are fictional — they demonstrate design and functionality.',
      items: [
        {
          id: 'coffee',
          brand: 'PAR',
          category: 'Coffee shop',
          tagline: 'Coffee and breakfast in the city centre',
          description:
            'A coffee shop website with a category menu, order builder and location map.',
          features: ['Menu by category', 'Order builder', 'Opening hours and address'],
          plan: 'landing',
          cta: 'Open concept',
        },
        {
          id: 'barber',
          brand: 'KLINOK',
          category: 'Barbershop',
          tagline: "Cuts and beard grooming in a proper men's club",
          description:
            'A barbershop website with services and prices, booking with a barber and time confirmation.',
          features: ['Services and prices', 'Choose barber and time', 'Booking confirmation'],
          plan: 'brand',
          cta: 'Open concept',
        },
        {
          id: 'fashion',
          brand: 'POLE',
          category: 'Clothing brand',
          tagline: 'Everyday essentials in natural fabrics',
          description:
            'A minimal clothing store with filters, sizes, a cart and checkout.',
          features: ['Filters and sizes', 'Cart and quantity', 'Checkout'],
          plan: 'shop',
          cta: 'Open concept',
        },
      ],
      modalEyebrow: 'Brand concept',
      modalCtaText: 'I want a website like this for my brand',
      modalCta: 'I want a site like this',
      modalNote:
        'The concept above is an example. For your brand I will build one with the same spirit and quality — with your name, products and copy.',
      closeLabel: 'Close concept',
      loading: 'Loading concept…',
    },
    comparison: {
      eyebrow: 'Comparison',
      title: 'Why this is easier than an agency or a website builder',
      lead: 'No sales-department markup and no months of waiting. Yet still custom design and code you are not ashamed to show.',
      cards: [
        {
          id: 'agency',
          name: 'Studio or agency',
          tagline: 'Expensive and slow',
          rows: [
            { label: 'Timeline', value: '2–4 months' },
            { label: 'Price', value: 'Several times higher' },
            { label: 'Who runs the project', value: 'Manager, designer, developer' },
            { label: 'What you see before paying', value: 'A pitch deck and a contract' },
            { label: 'Revisions', value: 'By the book, for an extra fee' },
          ],
        },
        {
          id: 'builder',
          name: 'Website builder',
          tagline: 'Fast and cheap, but recognisable',
          rows: [
            { label: 'Timeline', value: 'A week, if you figure it out' },
            { label: 'Price', value: 'A subscription forever' },
            { label: 'Who runs the project', value: 'You do' },
            { label: 'What you see before paying', value: 'A template from the gallery' },
            { label: 'Revisions', value: 'Limited by the template' },
          ],
        },
        {
          id: 'me',
          name: 'Yury Kotok',
          tagline: 'Concept before payment, result like the big names',
          rows: [
            { label: 'Timeline', value: '1 to 5 weeks' },
            { label: 'Price', value: 'Fixed quote after the brief' },
            { label: 'Who runs the project', value: 'Me — from idea to launch' },
            { label: 'What you see before paying', value: 'A ready concept of your brand' },
            { label: 'Revisions', value: 'Calmly, at every stage' },
          ],
          highlight: true,
          badge: 'Best value',
        },
      ],
      note: 'Studio prices and timelines are market averages; they depend on the scope and the contractor.',
    },
    faq: {
      eyebrow: 'Questions',
      title: 'Frequently asked questions',
      lead: 'The short version of how it all works. If your question is not here — write to me, I answer personally.',
      items: [
        {
          q: 'What is “concept before payment”?',
          a: 'I build a prototype of the home page with your name, products and copy and show it in the browser. You see a real website, not a picture, and only then decide whether to continue.',
        },
        {
          q: 'How much does the concept cost?',
          a: 'Nothing. The concept is free and stays with you as an example. If you decide to order a full website, we count it towards the project.',
        },
        {
          q: 'What if I do not like the concept?',
          a: 'You simply pay nothing and do not have to explain why. If you want, I can send a short note on what could be improved.',
        },
        {
          q: 'How much does a website cost?',
          a: 'It depends on the format and scope. After a short brief I give a fixed quote and timeline — the sum does not change during the work.',
        },
        {
          q: 'How do payments work?',
          a: 'In stages: a deposit after the concept is approved, then payment after the build and launch. Every stage and amount is agreed upfront.',
        },
        {
          q: 'I have no copy or photos. What now?',
          a: 'That is normal. I will help with the structure, tell you which photos are needed and write or edit the copy. We can start from just an idea.',
        },
        {
          q: 'What do you build with, and where will the site run?',
          a: 'React and TypeScript, bundled with Vite. I deploy to Vercel or your hosting, connect the domain, email and analytics. The code stays with you.',
        },
        {
          q: 'What happens after launch?',
          a: 'I hand over access and a short guide and help with edits during the first month. After that you can extend support or make changes yourself.',
        },
      ],
    },
    profile: {
      name: 'Yury Kotok',
      shortName: 'Yury',
      initials: 'YK',
      role: 'Websites for brands',
      availability: 'Available for new projects',
      location: 'Working remotely',
      email: 'kotokyura@gmail.com',
      telegram: 'https://t.me/ktk314',
      about: [
        'My name is Yury, and I build websites for brands few people know yet. Five years in product development: React, TypeScript, attention to detail and speed.',
        'My approach is simple: first I show a ready concept of your brand — with your name, products and copy. You see the site in action and only then decide whether to buy.',
        'No middlemen: you talk directly to the person who designs and writes the code. That is why decisions are fast and the result is sharp and affordable.',
      ],
      stats: [
        { value: '5+', label: 'years in development' },
        { value: '30+', label: 'sites and interfaces' },
        { value: '$0', label: 'for the first concept' },
      ],
    },
    facts: [
      {
        icon: 'code',
        title: 'Never a template',
        text: 'Design and markup are built around your brand: palette, fonts, structure.',
      },
      {
        icon: 'spark',
        title: 'Concept before payment',
        text: 'You see a ready website for your brand first — then decide whether to buy.',
      },
      {
        icon: 'gauge',
        title: 'Speed',
        text: 'Lighthouse 95+, fast loading and responsive from 320 to 1440 px.',
      },
    ],
    experience: [
      {
        period: '2024 — present',
        role: 'Frontend Developer',
        company: 'Freelance & product teams',
        summary:
          'I own the interface end to end: from shaping the flow to shipping and measuring it.',
        points: [
          'Building React and TypeScript interfaces for startups and small businesses.',
          'Cut time-to-new-page by moving shared components and tokens into a design system.',
          'Keeping Lighthouse at 95+ and checking accessibility before release, not after.',
        ],
        stack: ['React', 'TypeScript', 'Vite', 'CSS'],
      },
      {
        period: '2022 — 2024',
        role: 'Frontend Developer',
        company: 'Digital agency',
        summary:
          'Ran several projects in parallel: landing pages, corporate sites and internal dashboards.',
        points: [
          'Kept 6–8 projects in flight and shipped them without slipping deadlines.',
          'Moved the build to Vite and set up shared linting — builds got dramatically faster.',
          'Reviewed code and helped designers validate layouts across breakpoints.',
        ],
        stack: ['React', 'JavaScript', 'SCSS', 'Git'],
      },
      {
        period: '2021 — 2022',
        role: 'Junior Frontend Developer',
        company: 'Web studio',
        summary:
          'Started with markup and gradually took over interactivity and API integrations.',
        points: [
          'Built responsive layouts from Figma with pixel-accurate spacing.',
          'Added animations and interactive blocks in vanilla JavaScript.',
          'Learned Git, code review and release workflows.',
        ],
        stack: ['HTML', 'CSS', 'JavaScript', 'Figma'],
      },
    ],
    testimonials: [
      {
        quote:
          'Yury takes the whole task: he asks the right questions about the design, suggests how to simplify the flow, and brings back a finished result. Releases stopped slipping.',
        name: 'Anna Morozova',
        role: 'Product Manager',
        initials: 'AM',
      },
      {
        quote:
          'I handed him an admin panel that had been rebuilt three times before. Two weeks later I got an interface a new manager could use without a manual.',
        name: 'Dmitry Sokolov',
        role: 'Studio founder',
        initials: 'DS',
      },
      {
        quote:
          'A rare case where the build turns out better than the mockup: he notices the button ends up under your thumb on mobile and suggests a fix before I ask.',
        name: 'Elena Kim',
        role: 'Product Designer',
        initials: 'EK',
      },
    ],
    blog: {
      metaTitle: 'Frontend notes',
      metaDescription:
        'Notes on React, TypeScript, performance and interface details — based on the projects on this site.',
      title: 'Notes on frontend',
      lead: 'Writing about decisions you can check in the code: demos, motion, typing and SEO.',
      backHome: 'Back home',
      readMore: 'Read the note',
      backToBlog: 'All notes',
      minRead: 'min read',
      posts: [
        {
          slug: 'demos-without-libraries',
          title: 'Live demos without a single library',
          excerpt:
            'How three interactive projects on this site run on plain React and SVG — no chart libs, state managers or UI kits.',
          date: '2026-10-18',
          dateLabel: 'October 18, 2026',
          readingTime: '6 min',
          tags: ['React', 'SVG', 'Architecture'],
          blocks: [
            {
              type: 'paragraph',
              text: 'When I added live demos to the site, I wanted them to be touchable, not just screenshots. There was one constraint: no heavy dependencies. Everything I needed was already in React and the browser.',
            },
            { type: 'heading', text: 'A chart in SVG' },
            {
              type: 'paragraph',
              text: 'The chart data is just an array of points. I map it to coordinates through a viewBox and draw a path: scaling is left to the browser, and hover is resolved by the index of the nearest point. No canvas and no pixel maths on resize.',
            },
            { type: 'heading', text: 'Cart as derived state' },
            {
              type: 'paragraph',
              text: 'The store keeps only the list of line items. Totals, quantities and discounts are derived from it, so state cannot drift: there is no second source of truth to sync.',
            },
            {
              type: 'list',
              items: [
                'Filters and sorting are pure functions over the catalog.',
                'The cart maps each product to a quantity.',
                'Checkout resets state and shows a confirmation.',
              ],
            },
            { type: 'heading', text: 'The tracker and localStorage' },
            {
              type: 'paragraph',
              text: 'In the tracker the important part is not losing progress. Every change is written to localStorage, and on load the value is parsed in try/catch: if the data is corrupted, the app starts with an empty list instead of crashing.',
            },
            {
              type: 'quote',
              text: 'The hard part of a demo is not drawing the interface — it is making it behave predictably after a hundred clicks.',
            },
            {
              type: 'paragraph',
              text: 'In the end the three demos add less to the bundle than one average chart library, and keep working after the page has loaded.',
            },
          ],
        },
        {
          slug: 'motion-that-doesnt-get-in-the-way',
          title: 'Motion that does not get in the way',
          excerpt:
            'Why this site ships no motion library, and how transform, opacity and IntersectionObserver are enough.',
          date: '2026-09-27',
          dateLabel: 'September 27, 2026',
          readingTime: '5 min',
          tags: ['CSS', 'Performance', 'UX'],
          blocks: [
            {
              type: 'paragraph',
              text: 'Motion is not decoration. It explains where a block came from, what changed and where to click. If an animation answers no question, it gets in the way.',
            },
            { type: 'heading', text: 'Transform and opacity only' },
            {
              type: 'paragraph',
              text: 'The browser animates these two properties on the compositor: they trigger no layout and do not repaint neighbouring elements. As soon as width, top or box-shadow enter a transition, weaker machines start to stutter.',
            },
            { type: 'heading', text: 'IntersectionObserver instead of scroll' },
            {
              type: 'paragraph',
              text: 'Section reveals use an observer: it fires once when a block enters the viewport and unsubscribes immediately. A scroll handler that measures getBoundingClientRect on every frame is the easiest way to tank the frame rate.',
            },
            {
              type: 'list',
              items: [
                'The reveal delay comes from a CSS variable, not a timer.',
                'The first screen renders immediately, without waiting for the observer.',
                'Links and buttons stay clickable during the animation.',
              ],
            },
            { type: 'heading', text: 'When to skip motion' },
            {
              type: 'paragraph',
              text: 'If a visitor asks for reduced motion, content must stay available. This site always runs animations because the owner asked for it, but the accessibility rule is still worth keeping in mind for the next redesign.',
            },
            {
              type: 'paragraph',
              text: 'Without a motion library the bundle stays small and the behaviour stays predictable: it is all in CSS and visible in DevTools.',
            },
          ],
        },
        {
          slug: 'bilingual-site-one-source',
          title: 'A bilingual site from one source of truth',
          excerpt:
            'How to keep RU and EN in sync without duplicating markup — and without forgetting SEO.',
          date: '2026-08-30',
          dateLabel: 'August 30, 2026',
          readingTime: '4 min',
          tags: ['TypeScript', 'i18n', 'SEO'],
          blocks: [
            {
              type: 'paragraph',
              text: 'The fastest way to build a bilingual site is to copy the components and translate the text. The most reliable way is to keep one set of components and two sets of strings.',
            },
            { type: 'heading', text: 'Types as a contract' },
            {
              type: 'paragraph',
              text: 'All content is described by the SiteContent type, and siteContent is a Record<Language, SiteContent>. If a field is missing from the English version, TypeScript refuses to build. That is cheaper than finding an empty heading in production.',
            },
            { type: 'heading', text: 'Language in the URL, not just localStorage' },
            {
              type: 'paragraph',
              text: 'The switcher changes the address: the Russian version lives at /, the English one at /en. A link can be shared in the right language, and search engines see two pages with proper hreflang instead of one page with a toggle.',
            },
            {
              type: 'list',
              items: [
                'Title, description and Open Graph update with the route.',
                'sitemap.xml lists both languages and the blog posts.',
                'Tests assert that the RU and EN string sets match.',
              ],
            },
            { type: 'heading', text: 'What it buys you' },
            {
              type: 'paragraph',
              text: 'Content is edited in one file, translations do not lag behind, and SEO does not depend on whether a crawler clicks the switcher. For a small site that is enough — no i18n framework, no extra dependencies.',
            },
          ],
        },
      ],
    },
    skills: [
      {
        title: 'Frontend',
        items: ['React', 'TypeScript', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
      },
      {
        title: 'Tools',
        items: ['Vite', 'Git', 'Figma', 'Storybook', 'Jest', 'ESLint'],
      },
      {
        title: 'Also',
        items: ['Node.js', 'REST API', 'Motion', 'Accessibility (a11y)', 'Performance'],
      },
    ],
    projects: [
      {
        title: 'Orbit Dashboard',
        description:
          'Analytics dashboard with an interactive SVG chart, period switching and a traffic-source breakdown. All computed on the client.',
        tags: ['React', 'TypeScript', 'SVG'],
        year: '2026',
        tone: 'violet',
        demoId: 'orbit',
        demoUrl: null,
        codeUrl: 'https://github.com/kotokyra-dev/portfolio',
        case: {
          challenge:
            'Build a dashboard that shows traffic dynamics for a period and works without a backend: all data lives in the browser.',
          solution: [
            'Built an interactive SVG chart with hover states and tooltips, no chart libraries.',
            'Added 7, 30 and 90 day period switching with aggregates recomputed on the client.',
            'Visualised the traffic-source breakdown with an accessible legend and labels.',
          ],
          result:
            'The chart and metrics update instantly, with no server requests and no chart library bundle.',
          metrics: [
            { value: '3', label: 'report periods' },
            { value: '0', label: 'external deps' },
            { value: 'SVG', label: 'instead of canvas' },
          ],
        },
      },
      {
        title: 'Nord Store',
        description:
          'Mini store with category filters, price sorting and a working cart: quantities, total and checkout flow.',
        tags: ['React', 'TypeScript', 'State'],
        year: '2026',
        tone: 'cyan',
        demoId: 'store',
        demoUrl: null,
        codeUrl: 'https://github.com/kotokyra-dev/portfolio',
        case: {
          challenge:
            'Show the full purchase flow on a single screen: product selection, filters, cart and checkout.',
          solution: [
            'Added category filters plus sorting by price and name.',
            'Built a cart with quantity controls, total calculation and a clear empty state.',
            'Implemented checkout with confirmation and cart reset.',
          ],
          result:
            'The whole flow — from picking a product to placing an order — works without reloads or lost state.',
          metrics: [
            { value: '12', label: 'catalog items' },
            { value: '4', label: 'categories' },
            { value: '1', label: 'screen' },
          ],
        },
      },
      {
        title: 'Pulse Fit',
        description:
          'Workout tracker with a weekly goal, add and delete entries, and progress saved to localStorage between visits.',
        tags: ['React', 'TypeScript', 'localStorage'],
        year: '2026',
        tone: 'amber',
        demoId: 'fitness',
        demoUrl: null,
        codeUrl: 'https://github.com/kotokyra-dev/portfolio',
        case: {
          challenge:
            'A workout tracker that remembers progress between visits and nudges you towards a weekly goal.',
          solution: [
            'Added entry creation and deletion with input validation.',
            'Drew the weekly goal progress ring in SVG, without libraries.',
            'Persisted data in localStorage and restored it on the next visit.',
          ],
          result: 'Progress survives reloads, and the goal is visible from the first screen.',
          metrics: [
            { value: '7', label: 'days per goal' },
            { value: 'localStorage', label: 'persistence' },
            { value: '0', label: 'API requests' },
          ],
        },
      },
      {
        title: 'Portfolio',
        description:
          'This site: bilingual UI (RU/EN), light and dark themes, responsive layout and scroll animations.',
        tags: ['React', 'Vite', 'i18n'],
        year: '2026',
        tone: 'pink',
        demoId: null,
        demoUrl: null,
        codeUrl: 'https://github.com/kotokyra-dev/portfolio',
        case: {
          challenge:
            'Build a personal site that looks equally good on mobile and desktop, in two languages and two themes.',
          solution: [
            'Moved all content into a single typed source for RU and EN.',
            'Implemented themes with CSS variables and no flash on page load.',
            'Added reveal animations via IntersectionObserver and keyboard-friendly navigation.',
          ],
          result:
            'The site builds to static files, deploys automatically and ships no heavy UI libraries.',
          metrics: [
            { value: '2', label: 'languages' },
            { value: '2', label: 'themes' },
            { value: '0', label: 'UI libraries' },
          ],
        },
      },
      {
        title: 'NeuroHelper',
        description:
          'A free AI assistant inside Telegram: chat with memory, FLUX image generation, photo and voice analysis, monetized through Telegram Stars.',
        tags: ['Python', 'Telegram', 'AI'],
        year: '2026',
        tone: 'lime',
        demoId: null,
        demoUrl: 'https://t.me/kotyura_bot',
        codeUrl: 'https://t.me/kotyura_bot',
        case: {
          challenge:
            'An AI assistant people could use right inside a chat, with no signup and no VPN, that still earns money without any external payment provider or contracts.',
          solution: [
            'Built the bot in Python: conversation memory, FLUX image generation, photo and voice analysis, and a chain of fallback AI providers.',
            'Built a freemium model: free daily quota, Premium and credit packs paid with Telegram Stars.',
            'Added a referral program with milestone rewards, usage limits, an admin panel and a watchdog for automatic restarts.',
          ],
          result:
            'Users need no account, card or VPN, while payments run through Telegram built-ins — no acquirer, contracts or tax complexity.',
          metrics: [
            { value: '$0', label: 'entry cost for users' },
            { value: 'Stars', label: 'Telegram built-in payments' },
            { value: '24/7', label: 'watchdog and auto-restart' },
          ],
        },
      },
    ],
    bot: {
      metaTitle: 'NeuroHelper — AI assistant in Telegram',
      metaDescription:
        'A free AI assistant in Telegram: chat with memory, writing, translation, ideas and image generation. Try it without signup or VPN.',
      eyebrow: 'My project',
      title: 'NeuroHelper — an AI assistant in Telegram',
      lead:
        'Answers questions, writes copy, translates, brainstorms ideas and draws images. No signup, no extra apps and no VPN — just a chat in Telegram.',
      status: 'Online 24/7 · free tier available',
      ctaPrimary: 'Open in Telegram',
      ctaSecondary: 'See pricing',
      stats: [
        { value: '$0', label: 'to try it out' },
        { value: '15 / 3', label: 'requests and images per day' },
        { value: '24/7', label: 'always online' },
      ],
      chat: {
        name: '@kotyura_bot',
        online: 'online',
        userText: 'Write three captions for a morning coffee photo',
        botText:
          'Here are three: “The morning starts here”, “Coffee is my personal plan for the day” and “A small ritual that sets the tone”.',
        userText2: 'Now draw a cover for the post',
        artLabel: 'FLUX · cover from a prompt',
      },
      featuresTitle: 'What the bot can do',
      featuresLead:
        'One chat instead of a dozen apps: help with writing, images and everyday tasks.',
      featuresEyebrow: 'Features',
      features: [
        {
          icon: 'chat',
          title: 'Remembers the conversation',
          text: 'Keeps the context: refine, continue and return to a topic without repeating yourself.',
        },
        {
          icon: 'spark',
          title: 'Writing and ideas',
          text: 'Posts, emails, product descriptions, plans and greetings — in the right tone and length.',
        },
        {
          icon: 'image',
          title: 'Draws images',
          text: 'Illustrations, covers and avatars from a text prompt, powered by FLUX.',
        },
        {
          icon: 'mic',
          title: 'Reads photos and voice',
          text: 'Send a screenshot, a document photo or a voice message — the bot understands and replies.',
        },
        {
          icon: 'tools',
          title: 'Ready-made tools',
          text: 'Translation, summaries, rewriting, posts, ideas and code as separate commands.',
        },
        {
          icon: 'stars',
          title: 'Payments inside Telegram',
          text: 'Premium and credits are a couple of taps away via Telegram Stars — no card, no third-party sites.',
        },
      ],
      pricingTitle: 'Pricing',
      pricingLead:
        'Start for free. If you like it, lift the limits for a month or top up credits.',
      pricingEyebrow: 'Plans',
      plans: [
        {
          name: 'Free',
          price: '$0',
          period: 'forever',
          description: 'To get to know the bot and handle everyday tasks.',
          features: [
            '15 AI requests per day',
            '3 generated images per day',
            'All tools and conversation memory',
            '5 credits as a welcome gift',
          ],
          cta: 'Start for free',
        },
        {
          name: 'Premium',
          price: '250 Stars',
          period: 'for 30 days',
          description: 'For people who use the bot every day.',
          features: [
            '1,000 AI requests per day',
            '100 images per day',
            'All tools and conversation memory',
            '30 days of Premium, renewed manually',
          ],
          cta: 'Get Premium',
          highlight: true,
          badge: 'Most popular',
        },
        {
          name: 'Credits',
          price: '100 Stars',
          period: 'for 25 credits',
          description: 'When the daily limit is gone but a subscription is not needed yet.',
          features: [
            '1 credit = 1 request or image beyond the limit',
            'Credits never expire',
            'Works on the free tier',
            'Plus 5 credits for every friend',
          ],
          cta: 'Buy credits',
        },
      ],
      pricingNote:
        'Payment happens inside Telegram. Prices are in Stars, Telegram’s built-in currency.',
      refEyebrow: 'Referral program',
      refTitle: 'Invite friends — earn Premium',
      refText:
        'Get 5 credits for every friend who starts using the bot. Active invites also earn you Premium days.',
      refCta: 'Get your link in the bot',
      refMilestones: [
        { referrals: '3 friends', reward: '7 days of Premium' },
        { referrals: '10 friends', reward: '30 days of Premium' },
        { referrals: '25 friends', reward: '90 days of Premium' },
        { referrals: '50 friends', reward: '180 days of Premium' },
      ],
      faqTitle: 'Frequently asked questions',
      faqEyebrow: 'FAQ',
      faq: [
        {
          q: 'Do I need to sign up or install anything?',
          a: 'No. Open the bot from the link and send a message — the account is created automatically inside Telegram.',
        },
        {
          q: 'Is it really free?',
          a: 'Yes. The free tier includes 15 AI requests and 3 images per day. Premium is only for those who want more.',
        },
        {
          q: 'How do I pay for Premium?',
          a: 'Right in the bot with Telegram Stars. No bank card needed, and the subscription takes a couple of taps.',
        },
        {
          q: 'What happens when the daily limit runs out?',
          a: 'Buy credits — they never expire and add extra requests. Or get Premium and remove the limits for 30 days.',
        },
        {
          q: 'Is the bot available around the clock?',
          a: 'Yes. A watchdog on the server restarts it automatically if something goes wrong.',
        },
      ],
      ctaTitle: 'Try NeuroHelper for free',
      ctaText:
        'Open the bot in Telegram and ask your first question — it takes less than a minute.',
      ctaButton: 'Open the bot',
      ctaNote: 'No signup · no card · works in Telegram',
      backHome: 'Back home',
      botLink: 'https://t.me/kotyura_bot',
    },
    socials: [
      { label: 'GitHub', href: 'https://github.com/kotokyra-dev', icon: 'github' },
      { label: 'Telegram', href: 'https://t.me/ktk314', icon: 'telegram' },
    ],
    ui: {
      languageLabel: 'Language',
      themeToLight: 'Switch to light theme',
      themeToDark: 'Switch to dark theme',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      navLabel: 'Main navigation',
      contactCta: 'Get a concept',
      heroTitleStart: 'Websites for',
      heroTitleAccent: 'brands',
      heroTitleEnd: 'few people know yet.',
      heroLead:
        "First I show a ready concept of your brand's website — you look, click around and only then decide whether to buy. Design, code and launch without agencies or markups.",
      getConcept: 'Get a website concept',
      viewProjects: 'View concepts',
      writeMe: 'Get in touch',
      marqueeLabel: 'What I do and what matters',
      aboutEyebrow: 'About',
      aboutTitle: 'A developer who shows the result first',
      aboutLead:
        'I do not sell promises — I show a ready website for your brand and let you decide with no pressure.',
      aboutSign: 'Yury Kotok · you talk to me directly, no managers',
      experienceEyebrow: 'Experience',
      experienceTitle: 'Five years of product development',
      experienceLead: 'From landing page markup to interfaces with live demos and analytics.',
      testimonialsEyebrow: 'Testimonials',
      testimonialsTitle: 'What people I worked with say',
      testimonialsLead: 'Short notes from colleagues and clients — no titles, no fluff.',
      blogNav: 'Blog',
      notFoundTitle: 'Page not found',
      notFoundText: 'The link may be outdated, or there is a typo in the address.',
      notFoundCta: 'Back to home',
      skillsEyebrow: 'Skills',
      skillsTitle: 'Tools I work with every day',
      skillsLead:
        'I pick tools for the job, not the other way around — from prototype to production.',
      projectsEyebrow: 'Work',
      projectsTitle: 'Projects you can open right now',
      projectsLead:
        'Live demos and real problems: from analytics dashboards to stores and services. Click around each one.',
      demo: 'Live demo',
      code: 'Source',
      caseCta: 'Case study',
      caseEyebrow: 'Case study',
      caseChallenge: 'The challenge',
      caseSolution: 'What I did',
      caseResult: 'The result',
      caseClose: 'Close case study',
      contactEyebrow: 'Contact',
      contactTitle: 'Tell me about your brand — I will send a concept',
      contactLead:
        'Write a few words about the task. I will reply with brief questions or a first concept sketch. I answer within one business day.',
      telegramCta: 'Message me on Telegram',
      formName: 'Name',
      formEmail: 'Email',
      formMessage: 'Message',
      formNamePlaceholder: 'What should I call you?',
      formEmailPlaceholder: 'you@example.com',
      formMessagePlaceholder: 'A few words about the brand, task and timing',
      formSubmit: 'Send message',
      formSending: 'Sending…',
      formSuccess: 'Message sent. I will reply within one business day.',
      formError: 'Could not send. Email me instead — the link is below.',
      formFallback: 'Send via Telegram',
      formFallbackHint: 'Opens a chat with the message ready to go — just press Send.',
      formPrivacy: 'By submitting this form you agree to your data being used to reply.',
      formRequired: 'Please fill in this field',
      formEmailInvalid: 'Check the email address',
      formMessageShort: 'At least 10 characters',
      formOr: 'or',
      formPackage: 'What do you need?',
      formPackageUndecided: 'Not sure yet — help me choose',
      footerMadeWith: 'Built with React + Vite',
      backToTop: 'Back to top',
      socialsLabel: 'Social profiles',
    },
  },
}
