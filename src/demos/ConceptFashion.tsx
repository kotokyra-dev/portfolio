import { useMemo, useRef, useState, type FormEvent } from 'react'
import { useLanguage } from '../i18n/context'

type Category = 'outer' | 'basic' | 'access'
type Filter = 'all' | Category
type Product = { id: string; cat: Category; name: string; desc: string; price: number; sizes: string[]; tone: string }
type Stage = 'cart' | 'checkout' | 'done'
type Delivery = 'courier' | 'pickup'

const filterOrder: Filter[] = ['all', 'outer', 'basic', 'access']

function formatPrice(value: number) {
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

const copy = {
  ru: {
    brand: 'ПОЛЕ',
    kicker: 'Новая коллекция · Осень–зима',
    heroTitle: 'Одежда, в которой спокойно',
    heroText:
      'Базовые вещи из натуральных тканей: лён, хлопок, шерсть. Шьём небольшими партиями и не гонимся за трендами.',
    heroCta: 'Смотреть коллекцию',
    heroCta2: 'О бренде',
    heroBadge: 'от 2 400 ₽',
    navCatalog: 'Каталог',
    navAbout: 'О бренде',
    navCart: 'Корзина',
    catalogKicker: 'Каталог',
    catalogTitle: 'Коллекция «Тишина»',
    filters: { all: 'Все', outer: 'Верхняя одежда', basic: 'База', access: 'Аксессуары' },
    sizeLabel: 'Размер',
    addToCart: 'В корзину',
    inCart: 'В корзине',
    oneSize: 'Единый размер',
    products: [
      { id: 'coat', cat: 'outer', name: 'Пальто «Север»', desc: 'Шерсть 70%, свободный крой, длина миди', price: 18900, sizes: ['S', 'M', 'L', 'XL'], tone: 'sand' },
      { id: 'jacket', cat: 'outer', name: 'Куртка «Поле»', desc: 'Плотный хлопок, стёганая подкладка', price: 12500, sizes: ['M', 'L', 'XL'], tone: 'olive' },
      { id: 'sweater', cat: 'basic', name: 'Свитер «Уют»', desc: 'Меринос, мягкая резинка, спокойный крой', price: 6900, sizes: ['S', 'M', 'L'], tone: 'cream' },
      { id: 'tee', cat: 'basic', name: 'Футболка «База»', desc: 'Хлопок 240 г/м², плотная посадка', price: 2400, sizes: ['S', 'M', 'L', 'XL'], tone: 'white' },
      { id: 'pants', cat: 'basic', name: 'Брюки «Прямые»', desc: 'Лён с хлопком, прямой крой со складками', price: 7400, sizes: ['S', 'M', 'L'], tone: 'graphite' },
      { id: 'scarf', cat: 'access', name: 'Шарф «Тёплый»', desc: 'Мягкая шерсть, 180 × 35 см', price: 3200, sizes: ['ONE'], tone: 'rust' },
      { id: 'hat', cat: 'access', name: 'Шапка «Мох»', desc: 'Вязаная резинка, без помпона', price: 2800, sizes: ['ONE'], tone: 'moss' },
    ] as Product[],
    cartKicker: 'Корзина',
    cartTitle: 'Ваш заказ',
    cartEmpty: 'Корзина пока пуста. Добавьте вещи из коллекции — они появятся здесь.',
    cartTotal: 'Итого',
    cartCheckout: 'Перейти к оформлению',
    cartClear: 'Очистить корзину',
    sizeShort: 'Размер',
    remove: 'Удалить',
    checkoutTitle: 'Оформление заказа',
    deliveryLabel: 'Доставка',
    deliveryCourier: 'Курьером по городу',
    deliveryPickup: 'Самовывоз из шоурума',
    nameLabel: 'Имя и фамилия',
    namePh: 'Как к вам обращаться',
    contactLabel: 'Телефон или email',
    contactPh: '+7 900 000-00-00',
    commentLabel: 'Комментарий',
    commentPh: 'Куда и когда удобно доставить',
    placeOrder: 'Подтвердить заказ',
    backToCart: 'Назад в корзину',
    checkoutHint: 'Оплата после подтверждения менеджером. Возврат и обмен — 14 дней.',
    doneTitle: 'Заказ оформлен!',
    doneNumber: 'Номер заказа',
    doneText: 'Менеджер свяжется с вами в течение 15 минут, чтобы подтвердить детали и доставку.',
    doneAgain: 'Вернуться в каталог',
    aboutKicker: 'О бренде',
    aboutTitle: 'Меньше вещей — больше смысла',
    aboutText:
      'ПОЛЕ — небольшой бренд одежды из Санкт-Петербурга. Мы делаем базовые вещи, которые легко сочетаются и живут дольше одного сезона: натуральные ткани, спокойные цвета и честные размеры.',
    aboutPoints: [
      'Натуральные ткани: лён, хлопок, шерсть',
      'Производство небольшими партиями',
      'Бесплатная доставка от 7 000 ₽',
    ],
    foot: 'Демо-концепт вымышленного бренда · ПОЛЕ',
  },
  en: {
    brand: 'POLE',
    kicker: 'New collection · Autumn–winter',
    heroTitle: 'Clothes that feel calm',
    heroText:
      'Everyday essentials in natural fabrics: linen, cotton, wool. Made in small batches, not chasing trends.',
    heroCta: 'View the collection',
    heroCta2: 'About the brand',
    heroBadge: 'from 2 400 ₽',
    navCatalog: 'Catalog',
    navAbout: 'About',
    navCart: 'Cart',
    catalogKicker: 'Catalog',
    catalogTitle: 'The “Silence” collection',
    filters: { all: 'All', outer: 'Outerwear', basic: 'Essentials', access: 'Accessories' },
    sizeLabel: 'Size',
    addToCart: 'Add to cart',
    inCart: 'In cart',
    oneSize: 'One size',
    products: [
      { id: 'coat', cat: 'outer', name: 'Sever Coat', desc: '70% wool, relaxed cut, midi length', price: 18900, sizes: ['S', 'M', 'L', 'XL'], tone: 'sand' },
      { id: 'jacket', cat: 'outer', name: 'Pole Jacket', desc: 'Dense cotton, quilted lining', price: 12500, sizes: ['M', 'L', 'XL'], tone: 'olive' },
      { id: 'sweater', cat: 'basic', name: 'Uyut Sweater', desc: 'Merino wool, soft ribbing, easy fit', price: 6900, sizes: ['S', 'M', 'L'], tone: 'cream' },
      { id: 'tee', cat: 'basic', name: 'Baza Tee', desc: '240 gsm cotton, boxy fit', price: 2400, sizes: ['S', 'M', 'L', 'XL'], tone: 'white' },
      { id: 'pants', cat: 'basic', name: 'Straight Trousers', desc: 'Linen and cotton, straight cut with pleats', price: 7400, sizes: ['S', 'M', 'L'], tone: 'graphite' },
      { id: 'scarf', cat: 'access', name: 'Warm Scarf', desc: 'Soft wool, 180 × 35 cm', price: 3200, sizes: ['ONE'], tone: 'rust' },
      { id: 'hat', cat: 'access', name: 'Moss Beanie', desc: 'Knitted ribbing, no pom-pom', price: 2800, sizes: ['ONE'], tone: 'moss' },
    ] as Product[],
    cartKicker: 'Cart',
    cartTitle: 'Your order',
    cartEmpty: 'Your cart is empty. Add pieces from the collection and they will show up here.',
    cartTotal: 'Total',
    cartCheckout: 'Go to checkout',
    cartClear: 'Clear cart',
    sizeShort: 'Size',
    remove: 'Remove',
    checkoutTitle: 'Checkout',
    deliveryLabel: 'Delivery',
    deliveryCourier: 'Courier in the city',
    deliveryPickup: 'Pickup from the showroom',
    nameLabel: 'Full name',
    namePh: 'What should we call you?',
    contactLabel: 'Phone or email',
    contactPh: '+7 900 000-00-00',
    commentLabel: 'Comment',
    commentPh: 'Where and when to deliver',
    placeOrder: 'Place the order',
    backToCart: 'Back to cart',
    checkoutHint: 'Payment after the manager confirms. Returns and exchanges within 14 days.',
    doneTitle: 'Order placed!',
    doneNumber: 'Order number',
    doneText: 'A manager will contact you within 15 minutes to confirm the details and delivery.',
    doneAgain: 'Back to catalog',
    aboutKicker: 'About the brand',
    aboutTitle: 'Fewer things, more meaning',
    aboutText:
      'POLE is a small clothing brand from St Petersburg. We make essentials that are easy to combine and last longer than one season: natural fabrics, calm colours and honest sizing.',
    aboutPoints: [
      'Natural fabrics: linen, cotton, wool',
      'Produced in small batches',
      'Free delivery from 7 000 ₽',
    ],
    foot: 'Demo concept of a fictional brand · POLE',
  },
}

export function ConceptFashion() {
  const { language } = useLanguage()
  const t = copy[language]
  const rootRef = useRef<HTMLDivElement>(null)
  const [filter, setFilter] = useState<Filter>('all')
  const [sizeChoice, setSizeChoice] = useState<Record<string, string>>({})
  const [cart, setCart] = useState<Record<string, number>>({})
  const [stage, setStage] = useState<Stage>('cart')
  const [delivery, setDelivery] = useState<Delivery>('courier')
  const [guestName, setGuestName] = useState('')
  const [contact, setContact] = useState('')
  const [comment, setComment] = useState('')
  const [orderNo, setOrderNo] = useState<number | null>(null)

  const products = t.products
  const visible = useMemo(
    () => (filter === 'all' ? products : products.filter((item) => item.cat === filter)),
    [products, filter],
  )

  const sizeOf = (product: Product) =>
    sizeChoice[product.id] ?? (product.sizes.includes('M') ? 'M' : product.sizes[0])

  const lines = useMemo(
    () =>
      Object.entries(cart)
        .map(([key, qty]) => {
          const [id, size] = key.split('|')
          const product = products.find((item) => item.id === id)
          return product ? { key, product, size, qty } : null
        })
        .filter((line): line is { key: string; product: Product; size: string; qty: number } => line !== null),
    [cart, products],
  )
  const count = lines.reduce((sum, line) => sum + line.qty, 0)
  const total = lines.reduce((sum, line) => sum + line.qty * line.product.price, 0)

  const scrollTo = (id: string) => {
    rootRef.current?.querySelector(`#cx-fashion-${id}`)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  const add = (product: Product, size: string) => {
    const key = `${product.id}|${size}`
    setCart((current) => ({ ...current, [key]: (current[key] ?? 0) + 1 }))
    if (stage === 'done') setStage('cart')
  }

  const dec = (key: string) =>
    setCart((current) => {
      const next = { ...current }
      const value = (next[key] ?? 0) - 1
      if (value > 0) next[key] = value
      else delete next[key]
      return next
    })

  const clear = () => {
    setCart({})
    setStage('cart')
  }

  const qtyFor = (product: Product) => {
    const size = sizeOf(product)
    return cart[`${product.id}|${size}`] ?? 0
  }

  const cartReady = Boolean(guestName.trim().length >= 2 && contact.trim().length >= 5)

  const submitOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!cartReady || lines.length === 0) return
    setOrderNo(1000 + Math.floor(Math.random() * 9000))
    setCart({})
    setGuestName('')
    setContact('')
    setComment('')
    setDelivery('courier')
    setStage('done')
  }

  return (
    <div className="cx-site cx-fashion" ref={rootRef}>
      <header className="cx-fashion__nav">
        <div className="cx-wrap cx-fashion__nav-inner">
          <span className="cx-fashion__logo">{t.brand}</span>
          <nav className="cx-navlinks" aria-label={t.navCatalog}>
            <button type="button" className="cx-navlink" onClick={() => scrollTo('catalog')}>
              {t.navCatalog}
            </button>
            <button type="button" className="cx-navlink" onClick={() => scrollTo('about')}>
              {t.navAbout}
            </button>
            <button type="button" className="cx-navlink cx-navlink--strong" onClick={() => scrollTo('cart')}>
              {t.navCart}
              {count > 0 && <span className="cx-fashion__badge">{count}</span>}
            </button>
          </nav>
        </div>
      </header>

      <section className="cx-fashion__hero">
        <div className="cx-wrap cx-fashion__hero-grid">
          <div>
            <span className="cx-kicker">{t.kicker}</span>
            <div className="cx-fashion__word" aria-hidden="true">
              {t.brand}
            </div>
            <h1 className="cx-fashion__h1">{t.heroTitle}</h1>
            <p className="cx-lead">{t.heroText}</p>
            <div className="cx-actions">
              <button type="button" className="cx-pill cx-pill--dark" onClick={() => scrollTo('catalog')}>
                {t.heroCta}
              </button>
              <button type="button" className="cx-pill cx-pill--ghost" onClick={() => scrollTo('about')}>
                {t.heroCta2}
              </button>
            </div>
            <p className="cx-fashion__hero-badge">{t.heroBadge}</p>
          </div>

          <div className="cx-fashion__look" aria-hidden="true">
            <span className="cx-fashion__look-block cx-fashion__look-block--a">{t.brand.charAt(0)}</span>
            <span className="cx-fashion__look-block cx-fashion__look-block--b" />
            <span className="cx-fashion__look-block cx-fashion__look-block--c" />
          </div>
        </div>
      </section>

      <section className="cx-fashion__section" id="cx-fashion-catalog" aria-labelledby="cx-fashion-catalog-title">
        <div className="cx-wrap">
          <span className="cx-kicker">{t.catalogKicker}</span>
          <div className="cx-fashion__catalog-head">
            <h2 className="cx-h2" id="cx-fashion-catalog-title">
              {t.catalogTitle}
            </h2>
            <div className="cx-chips" role="group" aria-label={t.catalogKicker}>
              {filterOrder.map((item) => (
                <button
                  type="button"
                  key={item}
                  className={`cx-chip ${filter === item ? 'is-active' : ''}`}
                  aria-pressed={filter === item}
                  onClick={() => setFilter(item)}
                >
                  {t.filters[item]}
                </button>
              ))}
            </div>
          </div>

          <div className="cx-fashion__grid">
            {visible.map((product) => {
              const size = sizeOf(product)
              const qty = qtyFor(product)
              const oneSize = product.sizes.length === 1
              return (
                <article className="cx-fashion__product" key={product.id}>
                  <div className="cx-fashion__swatch" data-tone={product.tone}>
                    <span aria-hidden="true">{product.name.replace(/[«»“”"]/g, '').trim().charAt(0)}</span>
                  </div>
                  <div className="cx-fashion__product-body">
                    <div className="cx-fashion__product-top">
                      <h3>{product.name}</h3>
                      <span className="cx-fashion__price">{formatPrice(product.price)} ₽</span>
                    </div>
                    <p className="cx-fashion__desc">{product.desc}</p>

                    {oneSize ? (
                      <span className="cx-fashion__onesize">{t.oneSize}</span>
                    ) : (
                      <div className="cx-fashion__sizes" role="group" aria-label={`${t.sizeLabel}: ${product.name}`}>
                        {product.sizes.map((option) => (
                          <button
                            type="button"
                            key={option}
                            className={`cx-fashion__size ${size === option ? 'is-active' : ''}`}
                            aria-pressed={size === option}
                            onClick={() => setSizeChoice((current) => ({ ...current, [product.id]: option }))}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    )}

                    <button
                      type="button"
                      className={`cx-pill cx-pill--sm cx-fashion__add ${qty > 0 ? 'cx-pill--accent' : 'cx-pill--dark'}`}
                      onClick={() => add(product, size)}
                    >
                      {qty > 0 ? `${t.inCart} · ${qty}` : t.addToCart}
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="cx-fashion__section cx-fashion__section--tint" id="cx-fashion-cart" aria-labelledby="cx-fashion-cart-title">
        <div className="cx-wrap">
          <span className="cx-kicker">{t.cartKicker}</span>
          <h2 className="cx-h2" id="cx-fashion-cart-title">
            {t.cartTitle}
          </h2>

          {stage === 'done' && orderNo ? (
            <div className="cx-fashion__done" role="status">
              <span className="cx-fashion__done-mark" aria-hidden="true">
                ✓
              </span>
              <h3>{t.doneTitle}</h3>
              <p className="cx-fashion__done-number">
                {t.doneNumber}: <strong>№ {orderNo}</strong>
              </p>
              <p className="cx-fashion__done-text">{t.doneText}</p>
              <button
                type="button"
                className="cx-pill cx-pill--dark"
                onClick={() => {
                  setStage('cart')
                  setOrderNo(null)
                  scrollTo('catalog')
                }}
              >
                {t.doneAgain}
              </button>
            </div>
          ) : (
            <div className="cx-fashion__cart-grid">
              <div className="cx-fashion__cart-list">
                {lines.length === 0 ? (
                  <p className="cx-fashion__empty">{t.cartEmpty}</p>
                ) : (
                  <>
                    <ul className="cx-fashion__lines">
                      {lines.map((line) => (
                        <li key={line.key}>
                          <span className="cx-fashion__line-swatch" data-tone={line.product.tone} aria-hidden="true" />
                          <div className="cx-fashion__line-info">
                            <strong>{line.product.name}</strong>
                            <span>
                              {t.sizeShort}: {line.size === 'ONE' ? t.oneSize : line.size} ·{' '}
                              {formatPrice(line.product.price)} ₽
                            </span>
                          </div>
                          <div className="cx-fashion__qty">
                            <button type="button" onClick={() => dec(line.key)} aria-label={`${line.product.name} −1`}>
                              −
                            </button>
                            <span>{line.qty}</span>
                            <button
                              type="button"
                              onClick={() => add(line.product, line.size)}
                              aria-label={`${line.product.name} +1`}
                            >
                              +
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                    <button type="button" className="cx-fashion__clear" onClick={clear}>
                      {t.cartClear}
                    </button>
                  </>
                )}
              </div>

              <div className="cx-fashion__summary">
                <div className="cx-fashion__total">
                  <span>{t.cartTotal}</span>
                  <strong>{formatPrice(total)} ₽</strong>
                </div>

                {stage === 'checkout' ? (
                  <form className="cx-fashion__checkout" onSubmit={submitOrder} noValidate>
                    <h3>{t.checkoutTitle}</h3>

                    <label className="cx-fashion__field">
                      <span>{t.nameLabel}</span>
                      <input
                        type="text"
                        value={guestName}
                        onChange={(event) => setGuestName(event.target.value)}
                        placeholder={t.namePh}
                        autoComplete="name"
                      />
                    </label>

                    <label className="cx-fashion__field">
                      <span>{t.contactLabel}</span>
                      <input
                        type="text"
                        value={contact}
                        onChange={(event) => setContact(event.target.value)}
                        placeholder={t.contactPh}
                      />
                    </label>

                    <div className="cx-fashion__field">
                      <span>{t.deliveryLabel}</span>
                      <div className="cx-chips">
                        <button
                          type="button"
                          className={`cx-chip ${delivery === 'courier' ? 'is-active' : ''}`}
                          aria-pressed={delivery === 'courier'}
                          onClick={() => setDelivery('courier')}
                        >
                          {t.deliveryCourier}
                        </button>
                        <button
                          type="button"
                          className={`cx-chip ${delivery === 'pickup' ? 'is-active' : ''}`}
                          aria-pressed={delivery === 'pickup'}
                          onClick={() => setDelivery('pickup')}
                        >
                          {t.deliveryPickup}
                        </button>
                      </div>
                    </div>

                    <label className="cx-fashion__field">
                      <span>{t.commentLabel}</span>
                      <input
                        type="text"
                        value={comment}
                        onChange={(event) => setComment(event.target.value)}
                        placeholder={t.commentPh}
                      />
                    </label>

                    <button
                      type="submit"
                      className="cx-pill cx-pill--dark cx-pill--lg cx-fashion__submit"
                      disabled={!cartReady || lines.length === 0}
                    >
                      {t.placeOrder}
                    </button>
                    <button type="button" className="cx-fashion__back" onClick={() => setStage('cart')}>
                      {t.backToCart}
                    </button>
                    <p className="cx-fashion__hint">{t.checkoutHint}</p>
                  </form>
                ) : (
                  <>
                    <button
                      type="button"
                      className="cx-pill cx-pill--dark cx-pill--lg cx-fashion__submit"
                      disabled={lines.length === 0}
                      onClick={() => setStage('checkout')}
                    >
                      {t.cartCheckout}
                    </button>
                    <p className="cx-fashion__hint">{t.checkoutHint}</p>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="cx-fashion__section" id="cx-fashion-about" aria-labelledby="cx-fashion-about-title">
        <div className="cx-wrap cx-fashion__about">
          <div>
            <span className="cx-kicker">{t.aboutKicker}</span>
            <h2 className="cx-h2" id="cx-fashion-about-title">
              {t.aboutTitle}
            </h2>
          </div>
          <div>
            <p className="cx-lead">{t.aboutText}</p>
            <ul className="cx-fashion__points">
              {t.aboutPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="cx-sitefoot">{t.foot}</div>
    </div>
  )
}
