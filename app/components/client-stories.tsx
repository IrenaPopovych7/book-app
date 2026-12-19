import { Play, ZoomIn } from "lucide-react"
import { useRef, useState } from "react"
import { excerpts, type OpenPreview } from "~/lib/book-previews"

const stories = [
  {
    name: "Ірина",
    title: "«Твій продукт — це більше, ніж те, що ти продаєш»",
    request:
      "Ірина — власниця бренду вишиванок ручної роботи. На книжковому ярмарку в Італії вона придбала книжку з особистою консультацією Анни. Хотіла знайти слова, щоб пояснити, чим особливий її бренд.",
    work: "Разом з Анною вона визначила цінності й позиціонування бренду. На цій основі вони пропрацювали самопрезентацію та стратегію партнерств і просування.",
    change:
      "Тепер, показуючи вишиванку, Ірина розповідає, який сенс вкладає в ручну роботу і як у виробі втілюються цінності її бренду.",
    excerpts: [excerpts.resonance, excerpts.service, excerpts.clientResult],
    cover: "/review-iryna.jpg",
    coverRatio: "1179 / 1193",
    video: "/videos/review-iryna.mp4",
    videoLabel: "Відеовідгук Ірини",
    playLabel: "Дивитися відгук Ірини",
    cta: "Дивитися відгук Ірини в Instagram",
    url: "https://www.instagram.com/reel/DZPYMyeIoUs/?cnvx=YWJ1bXZuM2Zxc2Nx",
  },
  {
    name: "Тетяна Замислова",
    title: "Від корпоративної кар’єри до нового професійного етапу",
    request:
      "Після переїзду до Португалії через війну Тетяна шукала, як розповісти про свій корпоративний досвід у нових обставинах і визначити подальший професійний напрям.",
    work: "У роботі з Анною Тетяна повернулася до своїх досягнень і побачила, на який досвід уже може спиратися, коли говорить про себе.",
    change:
      "Тетяна відчула більше впевненості й визначила, куди рухатися далі. За словами Анни, зараз Тетяна працює цифровою психологинею й запускає власний курс.",
    excerpts: [excerpts.innerSupport, excerpts.goal],
    cover: "/review-tetiana.jpg",
    coverRatio: "640 / 1136",
    video: "/videos/review-tetiana.mp4",
    videoLabel: "Відеовідгук Тетяни",
    playLabel: "Дивитися відгук Тетяни",
    cta: "Дивитися відгук Тетяни в Instagram",
    url: "https://www.instagram.com/reel/DYZxSUTo492/?dmpr=b2g0bWszZzI2OHJn",
  },
]

function StoryVideo({ story }: { story: (typeof stories)[number] }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)

  function showError() {
    setStarted(false)
    setFailed(true)
  }

  async function play() {
    const video = videoRef.current
    if (!video) return

    if (video.error) video.load()
    setFailed(false)
    setStarted(true)
    video.focus({ preventScroll: true })
    try {
      await video.play()
    } catch {
      showError()
    }
  }

  return (
    <figure className="story-reel">
      <div className="story-video">
        <video
          ref={videoRef}
          controls={started}
          tabIndex={started ? 0 : -1}
          playsInline
          preload="none"
          poster={story.cover}
          width={720}
          height={1280}
          style={{ aspectRatio: started ? "9 / 16" : story.coverRatio }}
          aria-label={story.videoLabel}
          onError={showError}
        >
          <source src={story.video} type="video/mp4" />
          <a href={story.video}>{story.videoLabel}</a>
        </video>
        {!started && (
          <button
            type="button"
            className="story-video-start"
            aria-label={story.playLabel}
            onClick={play}
          >
            <span className="story-play-icon">
              <Play size={22} fill="currentColor" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      {failed && (
        <p className="story-video-error" role="status">
          Відео не завантажилося. Спробуй ще раз або відкрий його в Instagram.
        </p>
      )}
      <figcaption>
        <a
          href={story.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={story.cta}
        >
          Відкрити в Instagram
        </a>
      </figcaption>
    </figure>
  )
}

export function ClientStories({ openPreview }: { openPreview: OpenPreview }) {
  return (
    <section
      id="reviews"
      className="stories-section section-wrap"
      aria-labelledby="stories-title"
    >
      <div className="section-intro">
        <h2 id="stories-title">Історії клієнток</h2>
      </div>
      {stories.map((story) => (
        <article className="client-story" key={story.name}>
          <h3 className="story-heading">
            <span>{story.name}</span>
            {story.title}
          </h3>
          <div className="story-layout">
            <div className="story-narrative">
              <h4>Запит</h4>
              <p>{story.request}</p>
              <h4>Що пропрацювали</h4>
              <p>{story.work}</p>
              <h4>Що змінилося</h4>
              <p>{story.change}</p>
            </div>
            <div className="story-excerpts">
              <h4>Уривки з книжки</h4>
              {story.excerpts.map((page) => (
                <button
                  type="button"
                  className="story-excerpt"
                  key={page.page}
                  aria-label={`Збільшити уривок «${page.title}», с. ${page.page} у PDF`}
                  onClick={(event) => openPreview(page, event.currentTarget)}
                >
                  <span className="excerpt-label">
                    <span className="source-page">С. {page.page} у PDF</span>
                    <ZoomIn size={17} aria-hidden="true" />
                  </span>
                  <span className="excerpt-title">{page.title}</span>
                  <img
                    src={page.src}
                    alt=""
                    width={page.width}
                    height={page.height}
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
            <StoryVideo story={story} />
          </div>
        </article>
      ))}
    </section>
  )
}
