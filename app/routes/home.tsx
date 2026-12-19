import type { Route } from "./+types/home"
import { useLoaderData } from "react-router"
import { getLanguage, translator } from "~/lib/i18n"
import { useEffect, useId, useRef, useState } from "react"
import { ExcerptReader, PreviewDialog } from "~/components/book-preview"
import { ClientStories } from "~/components/client-stories"
import {
  tabletPreviews,
  type BookPreview,
  type OpenPreview,
} from "~/lib/book-previews"
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Camera,
  Plus,
} from "lucide-react"

const assetBase =
  "https://cdn.wdgtsrc.com/408ca0ccc19412119d2bbc6f7b83f91e8400634/resize_landing/"
const portrait = `${assetBase}1718664571385_jpg/source.webp`
const avMonogram = "/av-logo-gold.png"
const pdfPaymentLink = "https://secure.wayforpay.com/button/bde00061852d1"
const reviewSource = "https://www.instagram.com/p/DVJJ0n1iHwt/"
const courseReviews = [
  {
    name: "Наталя Чорна",
    role: "Тренер і наставник з перманенту",
    quote:
      "Я проходила курс «Впевнена самопрезентація», який є основою цієї книжки. Дякую! Завдяки курсу я відкрила власні лідерські якості.",
  },
  {
    name: "Олександра К.",
    role: "Майстриня перманентного макіяжу, Португалія",
    quote:
      "Я не знала, як адаптуватися в чужій країні, і чи мої навички та досвід будуть потрібні. На щастя, я познайомилась з Анною і прийшла на її курс із самопрезентації.",
  },
  {
    name: "Олена",
    role: "Чемпіонка Британії з Pole Dance and Fitness, 2022",
    quote:
      "Я брала участь у курсі самопрезентації і спершу була скептично налаштована. Але виявилося, що я гадки не мала, що таке «самопрезентація» та наскільки важливою є ця навичка!",
  },
  {
    name: "Тетяна Замислова",
    role: "Цифрова психологиня, учасниця курсу",
    quote:
      "Я проходила курс «Впевнена самопрезентація» у знаковий момент: після початку повномасштабної війни й переїзду в Португалію. Курс Анни став величезною підтримкою. Всім щиро рекомендую книжку для ознайомлення та користування!",
  },
]
const reviewPhotos = [
  {
    src: "/review-photo-book-lake.jpg",
    alt: "Книжка-практикум на природі біля озера",
    caption: "Книжка, яка вирушає разом із читачками.",
  },
  {
    src: "/review-photo-message.jpg",
    alt: "Відгук Марії Федини про книжку-практикум",
    caption: "Марія Федина — про легкість читання та важливі думки.",
  },
]
const groupFeatures = [
  "Книжка-практикум у форматі PDF",
  "Доступ до закритої групи підтримки",
  "Можливість ставити запитання за матеріалами книжки",
]
const introductionSupport =
  "Допомога зі створенням або доопрацюванням самопрезентації"
const offers = [
  {
    name: "STANDARD",
    price: 11,
    note: "Практикум із групою підтримки",
    link: "https://secure.wayforpay.com/button/bafabfb75b10c",
    features: groupFeatures,
  },
  {
    name: "PREMIUM",
    price: 31,
    note: "Група й одна особиста онлайн-зустріч для роботи над самопрезентацією",
    link: "https://secure.wayforpay.com/button/b4a5157e0632f",
    features: [
      ...groupFeatures,
      "Одна особиста онлайн-зустріч з Анною",
      introductionSupport,
    ],
  },
  {
    name: "VIP",
    price: 50,
    note: "Дві особисті зустрічі та розбір арттерапевтичної практики",
    link: "https://secure.wayforpay.com/button/b89264964793d",
    features: [
      ...groupFeatures,
      "Дві особисті зустрічі з Анною",
      introductionSupport,
      "Розбір арттерапевтичної практики",
      "Підтримка зі складними переживаннями під час читання",
    ],
  },
]
const questions = [
  {
    q: "Це паперова чи електронна книжка?",
    a: "Це електронний практикум українською мовою у форматі PDF. Читай на телефоні, планшеті чи комп’ютері. Сторінки з вправами можна роздрукувати й заповнювати від руки.",
  },
  {
    q: "Як я отримаю книжку після оплати?",
    a: "Одразу після успішної оплати через WayForPay ти отримаєш доступ до PDF.",
  },
  {
    q: "Чи потрібен досвід публічних виступів?",
    a: "Можеш почати з першого знайомства. Запиши, як ти зараз відповідаєш на запитання «Чим ти займаєшся?», і допрацьовуй свою відповідь із кожним кроком.",
  },
  {
    q: "Чи достатньо самої книжки без підтримки?",
    a: "Так. PDF — самостійний завершений продукт для роботи над самопрезентацією. Група та індивідуальні зустрічі входять лише до відповідних пакетів і є додатковим форматом підтримки.",
  },
  {
    q: "Який пакет обрати?",
    a: "Обери PDF за 5 €, якщо хочеш працювати самостійно. У STANDARD є група підтримки. PREMIUM додає одну особисту онлайн-зустріч, а VIP — дві зустрічі та розбір арттерапевтичної практики. Про деталі можеш запитати Анну в Instagram.",
  },
]
export function loader({ request }: { request: Request }) {
  return { language: getLanguage(request) }
}
export function meta({ loaderData }: Route.MetaArgs) {
  const en = loaderData?.language === "en"
  return [
    {
      title: en
        ? "A Confident Self-Introduction in 5 Steps — Anna Voronova"
        : "Впевнена самопрезентація за 5 кроків — Анна Воронова",
    },
    {
      name: "description",
      content: en
        ? "Create your self-introduction in five steps with Anna Voronova’s Ukrainian workbook. Try an exercise and choose independent practice or personal support."
        : "Підготуй відповідь на запитання «Чим ти займаєшся?» за п’ять кроків із книжкою Анни Воронової. Спробуй вправу й обери PDF або практикум із підтримкою.",
    },
  ]
}
function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <div className={`faq-item ${open ? "is-open" : ""}`}>
      <h3>
        <button
          id={`${id}-button`}
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          {question}
          <Plus size={18} aria-hidden="true" />
        </button>
      </h3>
      <div
        id={id}
        className="faq-answer"
        role="region"
        aria-labelledby={`${id}-button`}
        inert={!open}
      >
        <div>
          <p>{answer}</p>
        </div>
      </div>
    </div>
  )
}

function ExpandableItem({
  number,
  title,
  detail,
  className = "",
}: {
  number: string
  title: string
  detail: string
  className?: string
}) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <article
      className={`expandable-item ${className} ${open ? "is-open" : ""}`}
    >
      <h3>
        <button
          className="expandable-trigger"
          id={`${id}-trigger`}
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          <span className="expandable-number">{number}</span>
          <span className="expandable-title">{title}</span>
          <Plus className="expandable-indicator" size={21} aria-hidden="true" />
        </button>
      </h3>
      <div
        className="expandable-panel"
        id={id}
        role="region"
        aria-labelledby={`${id}-trigger`}
        inert={!open}
      >
        <div>
          <p>{detail}</p>
        </div>
      </div>
    </article>
  )
}

function reviewStep(track: HTMLDivElement) {
  const first = track.children[0]
  const second = track.children[1]
  return second
    ? second.getBoundingClientRect().left - first.getBoundingClientRect().left
    : track.clientWidth
}

function CourseReviewSlider() {
  const trackRef = useRef<HTMLDivElement>(null)
  const trackId = useId()
  const [range, setRange] = useState({ first: 0, last: 1 })

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const syncRange = () => {
      const step = reviewStep(track)
      const visibleCount = Math.max(1, Math.round(track.clientWidth / step))
      const first = Math.max(
        0,
        Math.min(
          courseReviews.length - visibleCount,
          Math.round(track.scrollLeft / step)
        )
      )
      const last = first + visibleCount

      setRange((current) =>
        current.first === first && current.last === last
          ? current
          : { first, last }
      )
    }

    syncRange()
    track.addEventListener("scroll", syncRange, { passive: true })
    window.addEventListener("resize", syncRange)
    return () => {
      track.removeEventListener("scroll", syncRange)
      window.removeEventListener("resize", syncRange)
    }
  }, [])

  function turn(delta: number) {
    const track = trackRef.current
    if (!track) return
    const step = reviewStep(track)
    const next = Math.round(track.scrollLeft / step) + delta
    track.scrollTo({ left: next * step })
  }

  return (
    <div id="text-reviews" className="review-slider">
      <div
        className="review-slider-track"
        id={trackId}
        ref={trackRef}
        role="region"
        aria-label="Текстові відгуки"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault()
            turn(event.key === "ArrowRight" ? 1 : -1)
          }
        }}
      >
        {courseReviews.map(({ name, role, quote }) => (
          <figure key={name} className="review-card">
            <span className="review-mark" aria-hidden="true">
              “
            </span>
            <blockquote cite={reviewSource}>
              <p>{quote}</p>
            </blockquote>
            <figcaption>
              <strong>{name}</strong>
              <span>{role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="reader-controls review-slider-controls">
        <button
          type="button"
          aria-label="Попередній відгук"
          aria-controls={trackId}
          disabled={range.first === 0}
          onClick={() => turn(-1)}
        >
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <span role="status" aria-live="polite">
          {range.first + 1}
          {range.last > range.first + 1 ? `–${range.last}` : ""} із{" "}
          {courseReviews.length}
        </span>
        <button
          type="button"
          aria-label="Наступний відгук"
          aria-controls={trackId}
          disabled={range.last === courseReviews.length}
          onClick={() => turn(1)}
        >
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}

export default function Home() {
  const { language } = useLoaderData<typeof loader>()
  const t = translator(language)
  const [preview, setPreview] = useState<{
    page: BookPreview
    trigger: HTMLButtonElement
  } | null>(null)
  const heroTouchStart = useRef<{ x: number; y: number } | null>(null)
  const heroSwiped = useRef(false)
  const mainRef = useRef<HTMLElement>(null)
  const [heroPage, setHeroPage] = useState(0)
  const heroPreview = tabletPreviews[heroPage]
  const [heroDirection, setHeroDirection] = useState("next")
  const turnHeroPage = (delta: number) => {
    setHeroDirection(delta > 0 ? "next" : "previous")
    setHeroPage(
      (page) => (page + delta + tabletPreviews.length) % tabletPreviews.length
    )
  }
  const openPreview: OpenPreview = (page, trigger) => {
    setPreview({ page, trigger })
  }
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const elements = mainRef.current?.querySelectorAll(
      ".section-intro, .situation-grid article, .inside-heading, .preview-card, .author-portrait, .author-copy, .main-offer, .support-offer, .faq-section, .tablet-copy, .tablet-showcase, .review-slider, .closing-band .section-wrap"
    )
    if (!elements || !("IntersectionObserver" in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    const revealAll = () =>
      elements.forEach((element) => element.classList.add("revealed"))
    if (!media.matches)
      elements.forEach((element, index) => {
        // Never hide content already visible on first render.
        if (element.getBoundingClientRect().top >= window.innerHeight) {
          element.classList.add("scroll-reveal")
          if (
            element.matches(
              ".preview-card, .support-offer, .situation-grid article"
            )
          ) {
            ;(element as HTMLElement).style.setProperty(
              "--reveal-delay",
              `${(index % 3) * 65}ms`
            )
          }
          observer.observe(element)
        }
      })
    media.addEventListener("change", revealAll)
    return () => {
      observer.disconnect()
      revealAll()
      media.removeEventListener("change", revealAll)
    }
  }, [language])
  return (
    <>
      <a className="skip-link" href="#main">
        {t("Перейти до змісту")}
      </a>
      <header className="site-header">
        <a
          className="brand"
          href="#"
          aria-label={t("Анна Воронова — на початок")}
        >
          <img
            className="brand-mark"
            src={avMonogram}
            alt="AV"
            width="32"
            height="32"
          />
          <span>{t("Анна Воронова")}</span>
        </a>
        <nav aria-label={t("Основна навігація")}>
          <a href="#inside">{t("Про книжку")}</a>
          <a href="#author">{t("Про авторку")}</a>
          <a href="#reviews">{t("Відгуки")}</a>
        </nav>
        <div className="header-actions">
          <a className="pill header-cta" href="#buy">
            {t("Отримати книжку")}
          </a>
        </div>
      </header>
      <main id="main" ref={mainRef}>
        <section className="hero section-wrap">
          <div className="hero-copy">
            <p className="eyebrow">
              <span /> Самостійний практикум · PDF українською
            </p>
            <h1>
              Створи свою <span className="orange-text">самопрезентацію,</span>{" "}
              щоб впевнено презентувати себе і свою послугу
            </h1>
            <p className="hero-description">
              За п’ять кроків ти підготуєш відповідь на запитання «Чим ти
              займаєшся?» і потренуєшся вимовляти її вголос.
            </p>
            <div className="hero-actions">
              <a className="pill" href={pdfPaymentLink}>
                {t("Купити PDF за 5 €")}
              </a>
              <a className="text-link hero-inside-link" href="#vprava">
                Спробувати вправу
              </a>
            </div>
            <p className="handwritten hero-quote">
              «Почути мають саме тебе» <cite>Анна Воронова</cite>
            </p>
          </div>
          <div className="hero-visual">
            <div className="hero-tablet-scene">
              <div className="hero-tablet-device">
                <span className="hero-tablet-camera" aria-hidden="true" />
                <div className="hero-tablet-screen">
                  <button
                    className="hero-tablet-page"
                    onPointerDown={(e) => {
                      if (e.pointerType === "mouse" && e.button !== 0) return
                      heroSwiped.current = false
                      heroTouchStart.current = {
                        x: e.clientX,
                        y: e.clientY,
                      }
                    }}
                    onPointerUp={(e) => {
                      const start = heroTouchStart.current
                      heroTouchStart.current = null
                      if (!start) return
                      const dx = e.clientX - start.x
                      const dy = e.clientY - start.y
                      if (
                        Math.abs(dx) > 42 &&
                        Math.abs(dx) > Math.abs(dy) * 1.35
                      ) {
                        heroSwiped.current = true
                        turnHeroPage(dx < 0 ? 1 : -1)
                      }
                    }}
                    onPointerCancel={() => {
                      heroTouchStart.current = null
                    }}
                    onClick={(e) => {
                      if (heroSwiped.current) {
                        heroSwiped.current = false
                        e.preventDefault()
                        return
                      }
                      openPreview(heroPreview, e.currentTarget)
                    }}
                    aria-label={`Збільшити: ${heroPreview.title}`}
                  >
                    <img
                      key={heroPage}
                      className={`hero-tablet-page-image hero-page-${heroDirection}`}
                      src={heroPreview.src}
                      alt={heroPreview.alt}
                      fetchPriority="high"
                      width={heroPreview.width}
                      height={heroPreview.height}
                    />
                  </button>
                </div>
              </div>
              <div
                className="reader-controls hero-reader-controls"
                role="group"
                aria-label="Перегляд книжки"
              >
                <button
                  type="button"
                  onClick={() => turnHeroPage(-1)}
                  aria-label="Попередня сторінка"
                >
                  <ArrowLeft size={17} aria-hidden="true" />
                </button>
                <span aria-live="polite">{heroPreview.title}</span>
                <button
                  type="button"
                  onClick={() => turnHeroPage(1)}
                  aria-label="Наступна сторінка"
                >
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>
        <section
          className="outcomes-section section-wrap"
          aria-labelledby="outcomes-title"
        >
          <div className="section-intro outcomes-intro">
            <h2 id="outcomes-title">
              Що ти зможеш{" "}
              <span className="orange-text">після роботи з книгою?</span>
            </h2>
          </div>
          <div className="outcomes-grid">
            {[
              {
                title: "Скласти коротку самопрезентацію для першого знайомства",
                detail:
                  "На запитання відвідувачки ярмарку ти зможеш відповісти двома реченнями. «Я шию сорочки на замовлення. Допомагаю підібрати крій, у якому тобі буде зручно рухатися».",
              },
              {
                title:
                  "Знайти слова, якими тобі природно розповідати про свою роботу",
                detail:
                  "Коли читатимеш текст подрузі вголос, спробуй замінити «надаю послуги з фотозйомки» на звичне «фотографую родини вдома». Прислухайся, яку фразу тобі легше вимовити.",
              },
              {
                title:
                  "Пояснити клієнту, з яким запитом до тебе звернутися і чим допоможе твоя послуга",
                detail:
                  "Якщо ти стилістка, розмову можна почати так. «До мене приходять, коли шафа повна, а на роботу нічого вдягти. Я допомагаю зібрати комплекти з речей, які в тебе вже є».",
              },
              {
                title:
                  "Адаптувати розповідь до мети зустрічі з клієнтом чи потенційним партнером",
                detail:
                  "Якщо йдеш до власниці крамниці з ідеєю партнерства, одразу назви свою пропозицію. «Я шию лляні сорочки й хочу запропонувати невелику колекцію для твоєї крамниці».",
              },
              {
                title:
                  "Перевірити, що зрозумів співрозмовник, і уточнити формулювання за його відгуком",
                detail:
                  "Наприкінці знайомства запитай «З яким запитом ти порадиш звернутися до мене?». Якщо людина запам’ятала тільки слово «фото», уточни у своїй розповіді, що ти знімаєш родини вдома.",
              },
            ].map((outcome, index) => (
              <ExpandableItem
                key={outcome.title}
                number={`0${index + 1}`}
                title={outcome.title}
                detail={outcome.detail}
                className="outcome-item"
              />
            ))}
          </div>
        </section>
        <section
          className="for-you section-wrap"
          aria-labelledby="for-you-title"
        >
          <div className="section-intro">
            <h2 id="for-you-title">
              Коли ця книжка{" "}
              <span className="orange-text">стане у пригоді?</span>
            </h2>
          </div>
          <div className="situation-grid">
            {[
              {
                n: "01",
                title: "Змінила напрям діяльності або почала нову справу",
                text: "Тобі досі незручно розповідати про себе й свої послуги або ти просто не знаєш, як робити це впевнено.",
              },
              {
                n: "02",
                title: "Практикуюча експертка",
                text: "Ти знаєш, що маєш досвід і знання, але не завжди можеш передати свою цінність словами так, щоб люди зрозуміли, чому варто обрати саме тебе.",
              },
              {
                n: "03",
                title: "Працюєш у кількох напрямках",
                text: "Ти хочеш об’єднати їх у зрозумілу самопрезентацію — без перевантаження зайвою інформацією та з фокусом на потребах своєї аудиторії.",
              },
              {
                n: "04",
                title: "Твої слова не чіпляють аудиторію",
                text: "Тебе слухають, але не запам’ятовують, не рекомендують і не поспішають ставати твоїми клієнтами.",
              },
              {
                n: "05",
                title: "Бракує впевненості",
                text: "Внутрішня критика, страх оцінювання чи хвилювання заважають говорити вільно, проявляти експертність і бути помітною.",
              },
            ].map((item) => (
              <ExpandableItem
                key={item.n}
                number={item.n}
                title={item.title}
                detail={item.text}
                className="situation-item"
              />
            ))}
          </div>
        </section>
        <section id="inside" className="inside-section">
          <div className="section-wrap">
            <div className="inside-heading">
              <div>
                <h2>Як створити впевнену самопрезентацію за 5 кроків</h2>
              </div>
              <p>
                Книга написана на основі курсу та авторського майстермайнду
                «Впевнена самопрезентація», який пройшли понад 100 учасниць.
                Тому вона максимально практична й побудована на реальних кейсах.
              </p>
            </div>
            <div className="book-description-copy">
              <p className="book-description-support">
                Поки працюєш із вправами, ти збираєш чернетку розповіді про
                себе. Перед зустріччю з клієнтом повернися до неї й добери
                приклад, який відповідає його запиту.
              </p>
              <p className="book-description-lead">
                <strong>Що всередині</strong>
              </p>
              <ul className="book-parts">
                <li>
                  <span>01</span>
                  <p>Теорія і практика зі створення самопрезентації.</p>
                </li>
                <li>
                  <span>02</span>
                  <p>
                    Три арттерапевтичні практики, які допоможуть пройти
                    внутрішні страхи й обмеження.
                  </p>
                </li>
                <li>
                  <span>03</span>
                  <p>
                    Живі історії головної героїні, у яких ти точно себе
                    впізнаєш.
                  </p>
                </li>
              </ul>
            </div>
            <section
              id="vprava"
              className="practice-spread"
              aria-labelledby="exercise-title"
            >
              <div className="practice-copy">
                <span className="source-page">Приклад зі с. 25 у PDF</span>
                <h3 id="exercise-title">
                  Як розповісти клієнту про результат?
                </h3>
                <dl className="phrase-example">
                  <div>
                    <dt>До</dt>
                    <dd>«Я нарощую вії»</dd>
                  </div>
                  <div>
                    <dt>Після</dt>
                    <dd>«Я створюю неповторний погляд»</dd>
                  </div>
                </dl>
                <label htmlFor="work-sentence">
                  Закінчи речення про свою роботу й прочитай його вголос.
                </label>
                <textarea
                  id="work-sentence"
                  rows={3}
                  defaultValue="До мене звертаються, коли …, і я допомагаю …"
                />
              </div>
              <ExcerptReader openPreview={openPreview} />
            </section>
          </div>
        </section>
        <section className="tablet-section" aria-labelledby="tablet-title">
          <div className="tablet-dot-field" aria-hidden="true" />
          <div className="section-wrap tablet-layout">
            <div className="tablet-copy">
              <h2 id="tablet-title">
                Бути поруч —{" "}
                <span className="orange-text">більше, ніж продати.</span>
              </h2>
              <p>
                Можеш пройти вправи сама, поставити запитання в групі або
                попрацювати над своєю розповіддю на особистій зустрічі зі мною.
              </p>
            </div>
          </div>
        </section>
        <section id="author" className="author-section section-wrap">
          <div className="author-portrait">
            <img
              src={portrait}
              alt={t("Анна Воронова, авторка книжки-практикуму")}
              loading="lazy"
              width="480"
              height="560"
            />
            <span className="portrait-label handwritten">
              Будемо знайомі, Анна Воронова
            </span>
          </div>
          <div className="author-copy">
            <span className="eyebrow">{t("Авторка практикуму")}</span>
            <h2>
              {t("Поруч із тобою —")}
              <br />
              {t("Анна Воронова")}
              <span className="orange-text">.</span>
            </h2>
            <p>
              {t(
                "Підприємниця, арткоуч і терапевтка. Представниця Business Woman у Португалії та експертка зі створення впевненої самопрезентації."
              )}
            </p>
            <p>
              {t(
                "Ця книжка виросла з авторського курсу та роботи з жінками, які вчаться говорити про себе й проявлятися у своїй справі. Тут є простір для практики, власного темпу та чесного знайомства із собою."
              )}
            </p>
            <div className="author-stats">
              <div>
                <strong>30+</strong>
                <span>
                  {t("майстермайндів")}
                  <br />
                  {t("із самопрезентації")}
                </span>
              </div>
              <div>
                <strong>100+</strong>
                <span>
                  {t("жінок в індивідуальній")}
                  <br />
                  {t("роботі з авторкою")}
                </span>
              </div>
            </div>
            <a
              className="text-link"
              href="https://www.instagram.com/anna_voronova_star/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Camera size={16} /> {t("Познайомитися в Instagram")}
            </a>
          </div>
        </section>
        <ClientStories openPreview={openPreview} />
        <section
          className="reviews-section section-wrap"
          aria-labelledby="reviews-title"
        >
          <div className="section-intro">
            <h2 id="reviews-title">
              Відгуки учасниць курсу<span className="orange-text">.</span>
            </h2>
            <p>
              З курсу «Впевнена самопрезентація» виросла ця книжка-практикум.
            </p>
          </div>
          <div className="reviews-photo-grid">
            {reviewPhotos.map(({ src, alt, caption }) => (
              <figure key={src} className="review-photo-card">
                <img
                  src={src}
                  alt={alt}
                  loading="lazy"
                  width="1024"
                  height="1280"
                />
                <figcaption>{caption}</figcaption>
              </figure>
            ))}
          </div>
          <CourseReviewSlider />
          <a className="text-link reviews-source" href={reviewSource}>
            Відгуки в Instagram
          </a>
        </section>
        <section id="buy" className="purchase-section section-wrap">
          <div className="section-intro">
            <span className="handwritten">Обери свій формат</span>
            <h2>
              Обери формат,{" "}
              <span className="orange-text">який тобі найкраще підійде.</span>
            </h2>
          </div>
          <div className="main-offer">
            <div className="offer-icon">
              <BookOpen size={39} strokeWidth={1} />
            </div>
            <div className="main-offer-copy">
              <span className="eyebrow">{t("Книжка-практикум · PDF")}</span>
              <h3>Як створити впевнену самопрезентацію за 5 кроків</h3>
              <p>
                Електронна книжка українською. П’ять кроків із практичними
                завданнями, прикладами та трьома арттерапевтичними практиками.
              </p>
            </div>
            <div className="main-offer-action">
              <span className="price">
                5 <small>€</small>
              </span>
              <span className="offer-format">Самостійний практикум</span>
              <span className="one-payment">{t("Одноразова оплата")}</span>
              <a className="pill" href={pdfPaymentLink}>
                {t("Купити PDF за 5 €")}
              </a>
              <span className="payment-note">
                {t("Доступ одразу після оплати")}
              </span>
            </div>
          </div>
          <div className="offer-grid">
            {offers.map((offer) => (
              <article
                className={`support-offer offer-${offer.name.toLowerCase()}`}
                key={offer.name}
              >
                <h3 className="eyebrow">{offer.name}</h3>
                <span className="support-price">
                  {offer.price} <small>€</small>
                </span>
                <p className="offer-note">{t(offer.note)}</p>
                <ul>
                  {offer.features.map((feature) => (
                    <li key={t(feature)}>
                      <Check size={14} />
                      <span>{t(feature)}</span>
                    </li>
                  ))}
                </ul>
                <a className="pill" href={offer.link}>
                  {`${t("Обрати")} ${offer.name}`}
                </a>
              </article>
            ))}
          </div>
          <p className="checkout-note">
            {t(
              "Усі пакети оплачуються через WayForPay. PDF входить до кожного пакета."
            )}
          </p>
        </section>
        <section
          className="faq-section section-wrap"
          aria-labelledby="faq-title"
        >
          <div>
            <span className="handwritten">{t("Ще кілька відповідей")}</span>
            <h2 id="faq-title">
              {t("Перед першим")}
              <br />
              {t("кроком")}
              <span className="orange-text">.</span>
            </h2>
            <p>
              {t("Залишилися запитання?")}
              <br />
              <a
                href="https://www.instagram.com/anna_voronova_star/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("Напиши Анні в Instagram")}
              </a>
            </p>
          </div>
          <div className="faq-list">
            {questions.map((item) => (
              <FaqItem key={item.q} question={t(item.q)} answer={t(item.a)} />
            ))}
          </div>
        </section>
      </main>
      <footer className="site-footer section-wrap">
        <a className="brand" href="#">
          <img
            className="brand-mark"
            src={avMonogram}
            alt="AV"
            width="28"
            height="28"
          />
          {t("Анна Воронова")}
        </a>
        <p>{t("Книжка-практикум для твоєї впевненості")}</p>
        <div>
          <a
            href="https://www.instagram.com/selfpresentation_book?dlrf=MWQ3ejYzMzhsYW5rOQ%3D%3D&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
          <a
            href="https://t.me/annavoronovastar"
            target="_blank"
            rel="noopener noreferrer"
          >
            Telegram
          </a>
        </div>
        <a
          className="studio-credit"
          href="https://yavorovsky-studio.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Сайт студії Яворовські"
        >
          <img src="/studio-logo.png" alt="" width="42" height="42" />
          <span>Студія Яворовські</span>
        </a>
      </footer>
      {preview && (
        <PreviewDialog
          initialPage={preview.page}
          trigger={preview.trigger}
          onClose={() => setPreview(null)}
        />
      )}
    </>
  )
}
