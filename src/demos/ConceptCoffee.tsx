import { useMemo, useRef, useState } from 'react'
import { useLanguage } from '../i18n/context'

type Category = 'coffee' | 'breakfast' | 'dessert'

type MenuItem = {
  id: string
  cat: Category
  name: string
  desc: string
  price: number
}

const categoryOrder: Category[] = ['coffee', 'breakfast', 'dessert']

const copy = {
  ru: {
    kicker: 'Кофейня · Москва, Покровка',
    heroTitle: 'Кофе, ради которого хочется выйти из дома',
    heroText:
      'Обжариваем зерно каждую неделю, печём круассаны утром и варим фильтр, который не стыдно пить без сахара.',
    heroCta: 'Собрать заказ',
    heroCta2: 'Как добраться',
    hoursLabel: 'Сегодня',
    hoursValue: '08:00 — 22:00',
    ratingLabel: 'Оценка гостей',
    ratingValue: '4.9 ★',
    addressLabel: 'Адрес',
    addressValue: 'Покровка, 17',
    navMenu: 'Меню',
    navOrder: 'Заказ',
    navVisit: 'Контакты',
    menuKicker: 'Меню',
    menuTitle: 'Что взять сегодня',
    cats: { coffee: 'Кофе', breakfast: 'Завтраки', dessert: 'Десерты' },
    add: 'Добавить',
    inCart: 'В заказе',
    trayKicker: 'Ваш заказ',
    trayEmpty: 'Пока пусто. Добавьте что-нибудь из меню — соберём заказ за пару кликов.',
    trayTotal: 'Итого',
    trayCheckout: 'Оформить заказ',
    trayClear: 'Очистить',
    orderDoneTitle: 'Заказ принят!',
    orderDoneNumber: 'Номер заказа',
    orderDoneText: 'Приготовим через 10–15 минут. Заберите на стойке и назовите номер.',
    orderAgain: 'Собрать ещё один',
    visitKicker: 'Как нас найти',
    visitTitle: 'Заходите в гости',
    visitAddress: 'Москва, ул. Покровка, 17',
    visitHoursTitle: 'Часы работы',
    visitHours: 'Пн–Пт 08:00–22:00 · Сб–Вс 09:00–23:00',
    visitPhone: '+7 (495) 123-45-67',
    mapLabel: 'Покровка, 17',
    foot: 'Демо-концепт вымышленного бренда · ПАР',
    items: [
      { id: 'filter', cat: 'coffee', name: 'Фильтр-кофе', desc: 'Эфиопия: яркая кислинка и ноты персика', price: 290 },
      { id: 'flat', cat: 'coffee', name: 'Флэт уайт', desc: 'Двойной эспрессо и бархатное молоко', price: 340 },
      { id: 'raf', cat: 'coffee', name: 'Раф на ванили', desc: 'Сливочный, с домашней ванильной пастой', price: 380 },
      { id: 'cold', cat: 'coffee', name: 'Айс-латте', desc: 'Холодное молоко, лёд и нотка карамели', price: 360 },
      { id: 'croissant', cat: 'breakfast', name: 'Круассан с миндалём', desc: 'Слоёное тесто, миндальный крем, лепестки миндаля', price: 280 },
      { id: 'scramble', cat: 'breakfast', name: 'Скрэмбл с томатами', desc: 'Три яйца, черри, зелень и тост на закваске', price: 490 },
      { id: 'syrniki', cat: 'breakfast', name: 'Сырники со сметаной', desc: 'С домашним вареньем из чёрной смородины', price: 420 },
      { id: 'cheesecake', cat: 'dessert', name: 'Чизкейк «Нью-Йорк»', desc: 'Плотный, с ванилью и ягодным соусом', price: 390 },
      { id: 'brownie', cat: 'dessert', name: 'Брауни без муки', desc: 'Тёмный шоколад и грецкий орех', price: 320 },
      { id: 'lemon', cat: 'dessert', name: 'Тарт с лимоном', desc: 'Песочная основа и воздушная меренга', price: 350 },
    ] as MenuItem[],
  },
  en: {
    kicker: 'Coffee shop · Moscow, Pokrovka',
    heroTitle: 'Coffee worth leaving home for',
    heroText:
      'We roast beans every week, bake croissants in the morning and brew filter coffee that needs no sugar.',
    heroCta: 'Build an order',
    heroCta2: 'Find us',
    hoursLabel: 'Today',
    hoursValue: '08:00 — 22:00',
    ratingLabel: 'Guest rating',
    ratingValue: '4.9 ★',
    addressLabel: 'Address',
    addressValue: 'Pokrovka, 17',
    navMenu: 'Menu',
    navOrder: 'Order',
    navVisit: 'Visit',
    menuKicker: 'Menu',
    menuTitle: 'What to get today',
    cats: { coffee: 'Coffee', breakfast: 'Breakfast', dessert: 'Desserts' },
    add: 'Add',
    inCart: 'In order',
    trayKicker: 'Your order',
    trayEmpty: 'Nothing here yet. Add something from the menu — it takes a couple of clicks.',
    trayTotal: 'Total',
    trayCheckout: 'Place the order',
    trayClear: 'Clear',
    orderDoneTitle: 'Order accepted!',
    orderDoneNumber: 'Order number',
    orderDoneText: 'It will be ready in 10–15 minutes. Pick it up at the counter and tell us the number.',
    orderAgain: 'Build another one',
    visitKicker: 'Find us',
    visitTitle: 'Come say hi',
    visitAddress: '17 Pokrovka St, Moscow',
    visitHoursTitle: 'Opening hours',
    visitHours: 'Mon–Fri 08:00–22:00 · Sat–Sun 09:00–23:00',
    visitPhone: '+7 (495) 123-45-67',
    mapLabel: 'Pokrovka, 17',
    foot: 'Demo concept of a fictional brand · PAR',
    items: [
      { id: 'filter', cat: 'coffee', name: 'Filter coffee', desc: 'Ethiopia: bright acidity and peach notes', price: 290 },
      { id: 'flat', cat: 'coffee', name: 'Flat white', desc: 'Double espresso and velvety milk', price: 340 },
      { id: 'raf', cat: 'coffee', name: 'Vanilla raf', desc: 'Creamy, with house-made vanilla paste', price: 380 },
      { id: 'cold', cat: 'coffee', name: 'Iced latte', desc: 'Cold milk, ice and a hint of caramel', price: 360 },
      { id: 'croissant', cat: 'breakfast', name: 'Almond croissant', desc: 'Flaky pastry, almond cream, toasted flakes', price: 280 },
      { id: 'scramble', cat: 'breakfast', name: 'Tomato scramble', desc: 'Three eggs, cherry tomatoes, herbs and sourdough toast', price: 490 },
      { id: 'syrniki', cat: 'breakfast', name: 'Syrniki with sour cream', desc: 'With homemade blackcurrant jam', price: 420 },
      { id: 'cheesecake', cat: 'dessert', name: 'New York cheesecake', desc: 'Rich, with vanilla and berry sauce', price: 390 },
      { id: 'brownie', cat: 'dessert', name: 'Flourless brownie', desc: 'Dark chocolate and walnuts', price: 320 },
      { id: 'lemon', cat: 'dessert', name: 'Lemon tart', desc: 'Shortcrust base and airy meringue', price: 350 },
    ] as MenuItem[],
  },
}

export function ConceptCoffee() {
  const { language } = useLanguage()
  const t = copy[language]
  const rootRef = useRef<HTMLDivElement>(null)
  const [cat, setCat] = useState<Category>('coffee')
  const [cart, setCart] = useState<Record<string, number>>({})
  const [orderNo, setOrderNo] = useState<number | null>(null)

  const items = t.items
  const visible = useMemo(() => items.filter((item) => item.cat === cat), [items, cat])

  const lines = useMemo(
    () =>
      items
        .filter((item) => cart[item.id])
        .map((item) => ({ ...item, qty: cart[item.id] })),
    [items, cart],
  )
  const count = lines.reduce((sum, line) => sum + line.qty, 0)
  const total = lines.reduce((sum, line) => sum + line.qty * line.price, 0)

  const scrollTo = (id: string) => {
    rootRef.current?.querySelector(`#cx-coffee-${id}`)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  const add = (id: string) => setCart((current) => ({ ...current, [id]: (current[id] ?? 0) + 1 }))
  const dec = (id: string) =>
    setCart((current) => {
      const next = { ...current }
      const value = (next[id] ?? 0) - 1
      if (value > 0) next[id] = value
      else delete next[id]
      return next
    })
  const clear = () => setCart({})

  const checkout = () => {
    if (count === 0) return
    setOrderNo(100 + Math.floor(Math.random() * 900))
    setCart({})
  }

  return (
    <div className="cx-site cx-coffee" ref={rootRef}>
      <header className="cx-coffee__nav">
        <div className="cx-wrap cx-coffee__nav-inner">
          <span className="cx-coffee__logo">ПАР</span>
          <nav className="cx-navlinks" aria-label={t.navMenu}>
            <button type="button" className="cx-navlink" onClick={() => scrollTo('menu')}>
              {t.navMenu}
            </button>
            <button type="button" className="cx-navlink" onClick={() => scrollTo('visit')}>
              {t.navVisit}
            </button>
            <button type="button" className="cx-navlink cx-navlink--strong" onClick={() => scrollTo('order')}>
              {t.navOrder}
              {count > 0 && <span className="cx-coffee__badge">{count}</span>}
            </button>
          </nav>
        </div>
      </header>

      <section className="cx-coffee__hero">
        <div className="cx-wrap">
          <span className="cx-kicker">{t.kicker}</span>
          <div className="cx-coffee__word" aria-hidden="true">
            ПАР<span>.</span>
          </div>

          <div className="cx-coffee__hero-grid">
            <div>
              <h1 className="cx-coffee__h1">{t.heroTitle}</h1>
              <p className="cx-lead">{t.heroText}</p>
              <div className="cx-actions">
                <button type="button" className="cx-pill cx-pill--dark" onClick={() => scrollTo('menu')}>
                  {t.heroCta}
                </button>
                <button type="button" className="cx-pill cx-pill--ghost" onClick={() => scrollTo('visit')}>
                  {t.heroCta2}
                </button>
              </div>
            </div>

            <dl className="cx-coffee__facts">
              <div>
                <dt>{t.hoursLabel}</dt>
                <dd>{t.hoursValue}</dd>
              </div>
              <div>
                <dt>{t.ratingLabel}</dt>
                <dd>{t.ratingValue}</dd>
              </div>
              <div>
                <dt>{t.addressLabel}</dt>
                <dd>{t.addressValue}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="cx-coffee__section" id="cx-coffee-menu" aria-labelledby="cx-coffee-menu-title">
        <div className="cx-wrap">
          <span className="cx-kicker">{t.menuKicker}</span>
          <h2 className="cx-h2" id="cx-coffee-menu-title">
            {t.menuTitle}
          </h2>

          <div className="cx-coffee__tabs" role="tablist" aria-label={t.menuKicker}>
            {categoryOrder.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={cat === category}
                className={`cx-coffee__tab ${cat === category ? 'is-active' : ''}`}
                onClick={() => setCat(category)}
              >
                {t.cats[category]}
              </button>
            ))}
          </div>

          <ul className="cx-coffee__menu">
            {visible.map((item) => {
              const qty = cart[item.id] ?? 0
              return (
                <li className="cx-coffee__dish" key={item.id}>
                  <div className="cx-coffee__dish-main">
                    <h3>{item.name}</h3>
                    <p>{item.desc}</p>
                  </div>
                  <div className="cx-coffee__dish-side">
                    <span className="cx-coffee__price">{item.price} ₽</span>
                    <button
                      type="button"
                      className={`cx-pill cx-pill--sm ${qty > 0 ? 'cx-pill--accent' : 'cx-pill--dark'}`}
                      onClick={() => add(item.id)}
                    >
                      {qty > 0 ? `${t.inCart} · ${qty}` : `+ ${t.add}`}
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      <section className="cx-coffee__section cx-coffee__section--tint" id="cx-coffee-order" aria-labelledby="cx-coffee-order-title">
        <div className="cx-wrap">
          <span className="cx-kicker">{t.trayKicker}</span>
          <h2 className="cx-h2" id="cx-coffee-order-title">
            {t.navOrder}
          </h2>

          {orderNo ? (
            <div className="cx-coffee__done" role="status">
              <span className="cx-coffee__done-mark" aria-hidden="true">
                ✓
              </span>
              <div>
                <h3>{t.orderDoneTitle}</h3>
                <p>
                  {t.orderDoneNumber}: <strong>№ {orderNo}</strong>
                </p>
                <p>{t.orderDoneText}</p>
              </div>
              <button type="button" className="cx-pill cx-pill--dark" onClick={() => setOrderNo(null)}>
                {t.orderAgain}
              </button>
            </div>
          ) : lines.length === 0 ? (
            <p className="cx-coffee__empty">{t.trayEmpty}</p>
          ) : (
            <div className="cx-coffee__tray">
              <ul className="cx-coffee__lines">
                {lines.map((line) => (
                  <li key={line.id}>
                    <div className="cx-coffee__line-name">
                      <strong>{line.name}</strong>
                      <span>{line.price} ₽</span>
                    </div>
                    <div className="cx-coffee__qty">
                      <button type="button" onClick={() => dec(line.id)} aria-label={`${line.name} −1`}>
                        −
                      </button>
                      <span>{line.qty}</span>
                      <button type="button" onClick={() => add(line.id)} aria-label={`${line.name} +1`}>
                        +
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="cx-coffee__total">
                <span>{t.trayTotal}</span>
                <strong>{total} ₽</strong>
              </div>
              <div className="cx-actions">
                <button type="button" className="cx-pill cx-pill--dark" onClick={checkout}>
                  {t.trayCheckout}
                </button>
                <button type="button" className="cx-pill cx-pill--ghost" onClick={clear}>
                  {t.trayClear}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="cx-coffee__section" id="cx-coffee-visit" aria-labelledby="cx-coffee-visit-title">
        <div className="cx-wrap cx-coffee__visit">
          <div>
            <span className="cx-kicker">{t.visitKicker}</span>
            <h2 className="cx-h2" id="cx-coffee-visit-title">
              {t.visitTitle}
            </h2>
            <p className="cx-coffee__address">{t.visitAddress}</p>
            <p className="cx-coffee__meta">
              <strong>{t.visitHoursTitle}:</strong> {t.visitHours}
            </p>
            <p className="cx-coffee__meta">{t.visitPhone}</p>
          </div>
          <div className="cx-coffee__map" role="img" aria-label={`${t.mapLabel}`}>
            <span className="cx-coffee__map-pin" aria-hidden="true" />
            <span className="cx-coffee__map-label">{t.mapLabel}</span>
          </div>
        </div>
      </section>

      <footer className="cx-sitefoot">{t.foot}</footer>
    </div>
  )
}
