import { useRef, useState, type FormEvent } from 'react'
import { useLanguage } from '../i18n/context'

type Service = { id: string; name: string; desc: string; price: number; time: string }
type Master = { id: string; name: string; role: string; exp: string; initials: string }
type Day = { id: string; label: string; date: string }

const copy = {
  ru: {
    brand: 'КЛИНОК',
    kicker: 'Барбершоп · с 2016 года',
    heroTitle: 'Стрижка, борода и характер',
    heroText:
      'Классические техники, честные цены и мастера, которые слышат, что вы хотите. Без лишнего пафоса — но с вниманием к деталям.',
    heroCta: 'Записаться онлайн',
    heroHours: 'Ежедневно 10:00 — 22:00',
    stats: [
      { value: '8', label: 'лет стрижём' },
      { value: '3', label: 'мастера' },
      { value: '4.9', label: 'рейтинг гостей' },
    ],
    navServices: 'Услуги',
    navTeam: 'Мастера',
    navBook: 'Запись',
    servicesKicker: 'Услуги',
    servicesTitle: 'Что делаем',
    pick: 'Выбрать',
    picked: 'Выбрано',
    services: [
      { id: 'hair', name: 'Мужская стрижка', desc: 'Консультация, мытьё, стрижка ножницами или машинкой, укладка.', price: 2500, time: '40 мин' },
      { id: 'beard', name: 'Стрижка бороды', desc: 'Форма, королевское бритьё, горячее полотенце и уход.', price: 1500, time: '30 мин' },
      { id: 'combo', name: 'Стрижка + борода', desc: 'Полный образ за один визит — выгоднее на 500 ₽.', price: 3500, time: '70 мин' },
      { id: 'gray', name: 'Камуфляж седины', desc: 'Тонирование без эффекта окрашивания, держится до 4 недель.', price: 1200, time: '20 мин' },
    ] as Service[],
    teamKicker: 'Мастера',
    teamTitle: 'Кто будет стричь',
    pickMaster: 'Выбрать мастера',
    pickedMaster: 'Ваш мастер',
    team: [
      { id: 'artem', name: 'Артём', role: 'Старший барбер', exp: '8 лет · классика и текстура', initials: 'А' },
      { id: 'maksim', name: 'Максим', role: 'Барбер', exp: '5 лет · фейд и борода', initials: 'М' },
      { id: 'ilya', name: 'Илья', role: 'Барбер', exp: '3 года · современные стрижки', initials: 'И' },
    ] as Master[],
    bookKicker: 'Онлайн-запись',
    bookTitle: 'Забронировать время',
    bookLead: 'Выберите услугу, мастера, день и удобное время — подтверждение появится сразу.',
    stepService: 'Услуга',
    stepMaster: 'Мастер',
    stepDay: 'День',
    stepTime: 'Время',
    anyMaster: 'Любой мастер',
    days: [
      { id: 'today', label: 'Сегодня', date: '18 дек' },
      { id: 'tomorrow', label: 'Завтра', date: '19 дек' },
      { id: 'sat', label: 'Суббота', date: '20 дек' },
      { id: 'sun', label: 'Воскресенье', date: '21 дек' },
    ] as Day[],
    times: ['10:00', '12:30', '14:00', '16:30', '18:00', '19:30'],
    nameLabel: 'Ваше имя',
    namePh: 'Как к вам обращаться',
    phoneLabel: 'Телефон',
    phonePh: '+7 900 000-00-00',
    submit: 'Подтвердить запись',
    submitHint: 'Оплата на месте. Отменить или перенести визит можно по звонку.',
    doneTitle: 'Вы записаны!',
    doneText: 'Мы позвоним для подтверждения. Ждём вас: Москва, ул. Малая Бронная, 12.',
    doneAgain: 'Записать ещё одного гостя',
    summaryService: 'Услуга',
    summaryMaster: 'Мастер',
    summaryWhen: 'Когда',
    summaryGuest: 'Гость',
    visitTitle: 'Барбершоп «КЛИНОК»',
    visitAddress: 'Москва, ул. Малая Бронная, 12',
    visitHours: 'Ежедневно 10:00 — 22:00',
    visitPhone: '+7 (495) 765-43-21',
    foot: 'Демо-концепт вымышленного бренда · КЛИНОК',
  },
  en: {
    brand: 'KLINOK',
    kicker: 'Barbershop · since 2016',
    heroTitle: 'Sharp cuts, beards and character',
    heroText:
      'Classic techniques, fair prices and barbers who listen to what you actually want. No fuss — just attention to detail.',
    heroCta: 'Book online',
    heroHours: 'Daily 10:00 — 22:00',
    stats: [
      { value: '8', label: 'years cutting' },
      { value: '3', label: 'barbers' },
      { value: '4.9', label: 'guest rating' },
    ],
    navServices: 'Services',
    navTeam: 'Barbers',
    navBook: 'Booking',
    servicesKicker: 'Services',
    servicesTitle: 'What we do',
    pick: 'Choose',
    picked: 'Selected',
    services: [
      { id: 'hair', name: "Men's haircut", desc: 'Consultation, wash, scissor or clipper cut, styling.', price: 2500, time: '40 min' },
      { id: 'beard', name: 'Beard trim', desc: 'Shape, royal shave, hot towel and care.', price: 1500, time: '30 min' },
      { id: 'combo', name: 'Haircut + beard', desc: 'The full look in one visit — 500 ₽ cheaper.', price: 3500, time: '70 min' },
      { id: 'gray', name: 'Grey blending', desc: 'Toning with no dye effect, lasts up to 4 weeks.', price: 1200, time: '20 min' },
    ] as Service[],
    teamKicker: 'Barbers',
    teamTitle: 'Who will cut your hair',
    pickMaster: 'Choose barber',
    pickedMaster: 'Your barber',
    team: [
      { id: 'artem', name: 'Artyom', role: 'Senior barber', exp: '8 years · classics and texture', initials: 'A' },
      { id: 'maksim', name: 'Maksim', role: 'Barber', exp: '5 years · fades and beard', initials: 'M' },
      { id: 'ilya', name: 'Ilya', role: 'Barber', exp: '3 years · modern cuts', initials: 'I' },
    ] as Master[],
    bookKicker: 'Online booking',
    bookTitle: 'Reserve a time slot',
    bookLead: 'Pick a service, a barber, a day and a convenient time — confirmation appears right away.',
    stepService: 'Service',
    stepMaster: 'Barber',
    stepDay: 'Day',
    stepTime: 'Time',
    anyMaster: 'Any barber',
    days: [
      { id: 'today', label: 'Today', date: '18 Dec' },
      { id: 'tomorrow', label: 'Tomorrow', date: '19 Dec' },
      { id: 'sat', label: 'Saturday', date: '20 Dec' },
      { id: 'sun', label: 'Sunday', date: '21 Dec' },
    ] as Day[],
    times: ['10:00', '12:30', '14:00', '16:30', '18:00', '19:30'],
    nameLabel: 'Your name',
    namePh: 'What should we call you?',
    phoneLabel: 'Phone',
    phonePh: '+7 900 000-00-00',
    submit: 'Confirm booking',
    submitHint: 'Pay on site. To cancel or reschedule, just give us a call.',
    doneTitle: 'You are booked!',
    doneText: 'We will call to confirm. See you at 12 Malaya Bronnaya St, Moscow.',
    doneAgain: 'Book another guest',
    summaryService: 'Service',
    summaryMaster: 'Barber',
    summaryWhen: 'When',
    summaryGuest: 'Guest',
    visitTitle: 'KLINOK Barbershop',
    visitAddress: '12 Malaya Bronnaya St, Moscow',
    visitHours: 'Daily 10:00 — 22:00',
    visitPhone: '+7 (495) 765-43-21',
    foot: 'Demo concept of a fictional brand · KLINOK',
  },
}

export function ConceptBarber() {
  const { language } = useLanguage()
  const t = copy[language]
  const rootRef = useRef<HTMLDivElement>(null)
  const [service, setService] = useState<string | null>(null)
  const [master, setMaster] = useState('any')
  const [day, setDay] = useState<string | null>(null)
  const [time, setTime] = useState<string | null>(null)
  const [guestName, setGuestName] = useState('')
  const [phone, setPhone] = useState('')
  const [booked, setBooked] = useState(false)

  const scrollTo = (id: string) => {
    rootRef.current?.querySelector(`#cx-barber-${id}`)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  const pickService = (id: string) => {
    setService(id)
    scrollTo('book')
  }

  const pickMaster = (id: string) => {
    setMaster(id)
    scrollTo('book')
  }

  const selectedService = t.services.find((item) => item.id === service)
  const selectedDay = t.days.find((item) => item.id === day)
  const selectedMaster = master === 'any' ? null : t.team.find((item) => item.id === master)
  const ready = Boolean(
    selectedService && selectedDay && time && guestName.trim().length >= 2 && phone.trim().length >= 6,
  )

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!ready) return
    setBooked(true)
  }

  const reset = () => {
    setBooked(false)
    setService(null)
    setMaster('any')
    setDay(null)
    setTime(null)
    setGuestName('')
    setPhone('')
    scrollTo('services')
  }

  return (
    <div className="cx-site cx-barber" ref={rootRef}>
      <header className="cx-barber__nav">
        <div className="cx-wrap cx-barber__nav-inner">
          <span className="cx-barber__logo">{t.brand}</span>
          <nav className="cx-navlinks" aria-label={t.navServices}>
            <button type="button" className="cx-navlink" onClick={() => scrollTo('services')}>
              {t.navServices}
            </button>
            <button type="button" className="cx-navlink" onClick={() => scrollTo('team')}>
              {t.navTeam}
            </button>
            <button type="button" className="cx-pill cx-pill--brass cx-pill--sm" onClick={() => scrollTo('book')}>
              {t.navBook}
            </button>
          </nav>
        </div>
      </header>

      <section className="cx-barber__hero">
        <div className="cx-wrap">
          <span className="cx-kicker">{t.kicker}</span>
          <div className="cx-barber__word" aria-hidden="true">
            {t.brand}
          </div>
          <div className="cx-barber__hero-grid">
            <div>
              <h1 className="cx-barber__h1">{t.heroTitle}</h1>
              <p className="cx-lead">{t.heroText}</p>
              <div className="cx-actions">
                <button type="button" className="cx-pill cx-pill--brass" onClick={() => scrollTo('book')}>
                  {t.heroCta}
                </button>
              </div>
            </div>
            <div className="cx-barber__hero-side">
              <p className="cx-barber__hours">{t.heroHours}</p>
              <dl className="cx-barber__stats">
                {t.stats.map((stat) => (
                  <div key={stat.label}>
                    <dd>{stat.value}</dd>
                    <dt>{stat.label}</dt>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="cx-barber__section" id="cx-barber-services" aria-labelledby="cx-barber-services-title">
        <div className="cx-wrap">
          <span className="cx-kicker">{t.servicesKicker}</span>
          <h2 className="cx-h2" id="cx-barber-services-title">
            {t.servicesTitle}
          </h2>

          <div className="cx-barber__services">
            {t.services.map((item) => {
              const active = service === item.id
              return (
                <article className={`cx-barber__service ${active ? 'is-active' : ''}`} key={item.id}>
                  <div className="cx-barber__service-top">
                    <h3>{item.name}</h3>
                    <span className="cx-barber__price">{item.price} ₽</span>
                  </div>
                  <p>{item.desc}</p>
                  <div className="cx-barber__service-foot">
                    <span className="cx-barber__time">{item.time}</span>
                    <button
                      type="button"
                      className={`cx-pill cx-pill--sm ${active ? 'cx-pill--brass' : 'cx-pill--outline'}`}
                      onClick={() => pickService(item.id)}
                    >
                      {active ? t.picked : t.pick}
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="cx-barber__section cx-barber__section--panel" id="cx-barber-team" aria-labelledby="cx-barber-team-title">
        <div className="cx-wrap">
          <span className="cx-kicker">{t.teamKicker}</span>
          <h2 className="cx-h2" id="cx-barber-team-title">
            {t.teamTitle}
          </h2>

          <div className="cx-barber__team">
            {t.team.map((member) => {
              const active = master === member.id
              return (
                <article className={`cx-barber__master ${active ? 'is-active' : ''}`} key={member.id}>
                  <span className="cx-barber__avatar" aria-hidden="true">
                    {member.initials}
                  </span>
                  <div className="cx-barber__master-info">
                    <h3>{member.name}</h3>
                    <p className="cx-barber__role">{member.role}</p>
                    <p className="cx-barber__exp">{member.exp}</p>
                  </div>
                  <button
                    type="button"
                    className={`cx-pill cx-pill--sm ${active ? 'cx-pill--brass' : 'cx-pill--outline'}`}
                    onClick={() => pickMaster(member.id)}
                  >
                    {active ? t.pickedMaster : t.pickMaster}
                  </button>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="cx-barber__section" id="cx-barber-book" aria-labelledby="cx-barber-book-title">
        <div className="cx-wrap">
          <span className="cx-kicker">{t.bookKicker}</span>
          <h2 className="cx-h2" id="cx-barber-book-title">
            {t.bookTitle}
          </h2>
          <p className="cx-barber__book-lead">{t.bookLead}</p>

          {booked && selectedService && selectedDay && time ? (
            <div className="cx-barber__done" role="status">
              <span className="cx-barber__done-mark" aria-hidden="true">
                ✓
              </span>
              <h3>{t.doneTitle}</h3>
              <dl className="cx-barber__summary">
                <div>
                  <dt>{t.summaryService}</dt>
                  <dd>
                    {selectedService.name} · {selectedService.price} ₽
                  </dd>
                </div>
                <div>
                  <dt>{t.summaryMaster}</dt>
                  <dd>{selectedMaster ? selectedMaster.name : t.anyMaster}</dd>
                </div>
                <div>
                  <dt>{t.summaryWhen}</dt>
                  <dd>
                    {selectedDay.label}, {selectedDay.date} · {time}
                  </dd>
                </div>
                <div>
                  <dt>{t.summaryGuest}</dt>
                  <dd>
                    {guestName.trim()} · {phone.trim()}
                  </dd>
                </div>
              </dl>
              <p className="cx-barber__done-text">{t.doneText}</p>
              <button type="button" className="cx-pill cx-pill--brass" onClick={reset}>
                {t.doneAgain}
              </button>
            </div>
          ) : (
            <form className="cx-barber__form" onSubmit={submit} noValidate>
              <div className="cx-barber__field">
                <span className="cx-barber__label">{t.stepService}</span>
                <div className="cx-chips">
                  {t.services.map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      className={`cx-chip ${service === item.id ? 'is-active' : ''}`}
                      aria-pressed={service === item.id}
                      onClick={() => setService(item.id)}
                    >
                      {item.name} · {item.price} ₽
                    </button>
                  ))}
                </div>
              </div>

              <div className="cx-barber__field">
                <span className="cx-barber__label">{t.stepMaster}</span>
                <div className="cx-chips">
                  <button
                    type="button"
                    className={`cx-chip ${master === 'any' ? 'is-active' : ''}`}
                    aria-pressed={master === 'any'}
                    onClick={() => setMaster('any')}
                  >
                    {t.anyMaster}
                  </button>
                  {t.team.map((member) => (
                    <button
                      type="button"
                      key={member.id}
                      className={`cx-chip ${master === member.id ? 'is-active' : ''}`}
                      aria-pressed={master === member.id}
                      onClick={() => setMaster(member.id)}
                    >
                      {member.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="cx-barber__row">
                <div className="cx-barber__field">
                  <span className="cx-barber__label">{t.stepDay}</span>
                  <div className="cx-chips">
                    {t.days.map((item) => (
                      <button
                        type="button"
                        key={item.id}
                        className={`cx-chip ${day === item.id ? 'is-active' : ''}`}
                        aria-pressed={day === item.id}
                        onClick={() => setDay(item.id)}
                      >
                        {item.label} <em>{item.date}</em>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="cx-barber__field">
                  <span className="cx-barber__label">{t.stepTime}</span>
                  <div className="cx-chips">
                    {t.times.map((slot) => (
                      <button
                        type="button"
                        key={slot}
                        className={`cx-chip ${time === slot ? 'is-active' : ''}`}
                        aria-pressed={time === slot}
                        onClick={() => setTime(slot)}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="cx-barber__row cx-barber__row--inputs">
                <label className="cx-barber__input">
                  <span className="cx-barber__label">{t.nameLabel}</span>
                  <input
                    type="text"
                    value={guestName}
                    onChange={(event) => setGuestName(event.target.value)}
                    placeholder={t.namePh}
                    autoComplete="name"
                  />
                </label>
                <label className="cx-barber__input">
                  <span className="cx-barber__label">{t.phoneLabel}</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder={t.phonePh}
                    autoComplete="tel"
                    inputMode="tel"
                  />
                </label>
              </div>

              <div className="cx-barber__submit">
                <button type="submit" className="cx-pill cx-pill--brass cx-pill--lg" disabled={!ready}>
                  {t.submit}
                </button>
                <p>{t.submitHint}</p>
              </div>
            </form>
          )}
        </div>
      </section>

      <footer className="cx-barber__visit">
        <div className="cx-wrap cx-barber__visit-inner">
          <strong>{t.visitTitle}</strong>
          <span>{t.visitAddress}</span>
          <span>{t.visitHours}</span>
          <span>{t.visitPhone}</span>
        </div>
      </footer>
      <div className="cx-sitefoot">{t.foot}</div>
    </div>
  )
}
