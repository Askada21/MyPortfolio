import { useId, useRef, useState, type KeyboardEvent } from 'react'

export type Screenshot = { src: string; alt: string; kind?: 'illustration' }

export default function ProjectScreenshot({
  title,
  image,
  images,
}: {
  title: string
  image: Screenshot
  images?: Screenshot[]
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const headingId = useId()
  const [index, setIndex] = useState(0)
  const slides = images?.length ? images : [image]
  const current = slides[index]
  const label = current.kind === 'illustration' ? 'illustration' : 'screenshot'
  const src = `${import.meta.env.BASE_URL}${current.src}`
  const move = (step: number) =>
    setIndex((previous) => (previous + step + slides.length) % slides.length)
  function onKeyDown(event: KeyboardEvent) {
    if (slides.length > 1 && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault()
      move(event.key === 'ArrowRight' ? 1 : -1)
    }
  }
  const controls = slides.length > 1 && (
    <>
      <button
        className="gallery-arrow gallery-previous"
        type="button"
        aria-label={`Previous screenshot of ${title}`}
        onClick={() => move(-1)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m14 6-6 6 6 6" />
        </svg>
      </button>
      <button
        className="gallery-arrow gallery-next"
        type="button"
        aria-label={`Next screenshot of ${title}`}
        onClick={() => move(1)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m10 6 6 6-6 6" />
        </svg>
      </button>
      <span className="gallery-count" role="status" aria-live="polite">
        {index + 1} / {slides.length}
        <span className="sr-only">: {current.alt}</span>
      </span>
    </>
  )

  return (
    <>
      <div className="project-gallery" onKeyDown={onKeyDown}>
        <button
          type="button"
          className="project-preview"
          aria-label={`Enlarge ${label} of ${title}`}
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
        >
          <img src={src} alt={current.alt} loading="lazy" decoding="async" />
          <span className="preview-hint">View {label}</span>
        </button>
        {controls}
      </div>
      <dialog
        ref={dialog}
        className="screenshot-dialog"
        aria-labelledby={headingId}
        onKeyDown={onKeyDown}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
      >
        <div className="screenshot-dialog-header">
          <h2 id={headingId}>{title}</h2>
          <button type="button" onClick={() => dialog.current?.close()}>
            Close
          </button>
        </div>
        <div className="screenshot-stage">
          <img src={src} alt={current.alt} loading="lazy" decoding="async" />
          {controls}
        </div>
      </dialog>
    </>
  )
}
