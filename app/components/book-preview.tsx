import { useEffect, useRef, useState } from "react"
import { ArrowLeft, ArrowRight, X, ZoomIn } from "lucide-react"
import {
  excerptPages,
  excerptPreviews,
  excerpts,
  tabletPreviews,
  type BookPreview,
  type OpenPreview,
} from "~/lib/book-previews"

export function ExcerptReader({ openPreview }: { openPreview: OpenPreview }) {
  const [index, setIndex] = useState(
    excerptPages.indexOf(excerpts.clientResult)
  )
  const page = excerptPages[index]
  function turn(delta: number) {
    setIndex((i) => (i + delta + excerptPages.length) % excerptPages.length)
  }
  return (
    <figure className="excerpt-reader" aria-label="Перегляд уривків книжки">
      <figcaption className="reader-caption" aria-live="polite">
        <span className="source-page">С. {page.page} у PDF</span>
        <h3>{page.title}</h3>
      </figcaption>
      <button
        type="button"
        className="reader-sheet"
        aria-label={`Збільшити уривок «${page.title}»`}
        onClick={(event) => openPreview(page, event.currentTarget)}
      >
        <img
          src={page.src}
          alt=""
          width={page.width}
          height={page.height}
          loading="lazy"
        />
        <span>
          <ZoomIn size={17} aria-hidden="true" /> Збільшити уривок
        </span>
      </button>
      <div className="reader-controls">
        <button
          type="button"
          onClick={() => turn(-1)}
          aria-label="Попередній уривок"
        >
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <span>
          Уривок {index + 1} із {excerptPages.length}
        </span>
        <button
          type="button"
          onClick={() => turn(1)}
          aria-label="Наступний уривок"
        >
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </figure>
  )
}

export function PreviewDialog({
  initialPage,
  trigger,
  onClose,
}: {
  initialPage: BookPreview
  trigger: HTMLButtonElement
  onClose: () => void
}) {
  const isTabletPreview = tabletPreviews.includes(initialPage)
  const pages = isTabletPreview ? tabletPreviews : excerptPreviews
  const [index, setIndex] = useState(pages.indexOf(initialPage))
  const [zoomed, setZoomed] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const page = pages[index]

  useEffect(() => {
    const dialog = dialogRef.current!
    const overflow = document.body.style.overflow
    dialog.showModal()
    document.body.style.overflow = "hidden"
    return () => {
      dialog.close()
      document.body.style.overflow = overflow
      trigger.focus({ preventScroll: true })
    }
  }, [trigger])

  function turn(delta: number) {
    setIndex((i) => (i + delta + pages.length) % pages.length)
    setZoomed(false)
  }

  return (
    <dialog
      ref={dialogRef}
      className="preview-dialog"
      aria-labelledby="gallery-title"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      onKeyDown={(event) => {
        if (zoomed || (event.key !== "ArrowLeft" && event.key !== "ArrowRight"))
          return
        event.preventDefault()
        turn(event.key === "ArrowRight" ? 1 : -1)
      }}
    >
      <div className="gallery-content">
        <div className="gallery-heading">
          <div aria-live="polite" aria-atomic="true">
            <span className="source-page">
              {!isTabletPreview && page.page !== undefined
                ? `С. ${page.page} у PDF`
                : `Перегляд ${index + 1} із ${pages.length}`}
            </span>
            <h2 id="gallery-title">{page.title}</h2>
          </div>
          <button
            type="button"
            className="dialog-close"
            autoFocus
            aria-label="Закрити перегляд"
            onClick={onClose}
          >
            <X size={21} />
          </button>
        </div>
        <div
          key={page.src}
          className={zoomed ? "gallery-page is-zoomed" : "gallery-page"}
          tabIndex={zoomed ? 0 : undefined}
          onTouchStart={(event) => {
            const touch = event.touches[0]
            touchStart.current =
              !zoomed && event.touches.length === 1
                ? { x: touch.clientX, y: touch.clientY }
                : null
          }}
          onTouchCancel={() => {
            touchStart.current = null
          }}
          onTouchEnd={(event) => {
            const start = touchStart.current
            touchStart.current = null
            if (
              !start ||
              event.touches.length ||
              (window.visualViewport?.scale ?? 1) > 1
            )
              return
            const dx = event.changedTouches[0].clientX - start.x
            const dy = event.changedTouches[0].clientY - start.y
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5)
              turn(dx < 0 ? 1 : -1)
          }}
        >
          <img
            className="gallery-image"
            src={page.src}
            alt={page.alt}
            width={page.width}
            height={page.height}
          />
        </div>
        <div className="gallery-controls">
          <button
            type="button"
            aria-label={
              isTabletPreview ? "Попередня сторінка" : "Попередній фрагмент"
            }
            onClick={() => turn(-1)}
          >
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="gallery-zoom"
            onClick={() => setZoomed(!zoomed)}
          >
            {zoomed ? "Умістити у вікні" : "Збільшити"}
          </button>
          <button
            type="button"
            aria-label={
              isTabletPreview ? "Наступна сторінка" : "Наступний фрагмент"
            }
            onClick={() => turn(1)}
          >
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>
    </dialog>
  )
}
