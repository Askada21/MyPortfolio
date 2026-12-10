import { useId, useRef } from 'react'

export type Screenshot = { src: string; alt: string; kind?: 'illustration' }

export default function ProjectScreenshot({ title, image }: { title: string; image: Screenshot }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const headingId = useId()
  const label = image.kind === 'illustration' ? 'illustration' : 'screenshot'
  const src = `${import.meta.env.BASE_URL}${image.src}`

  return (
    <>
      <button
        type="button"
        className="project-preview"
        aria-label={`Enlarge ${label} of ${title}`}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <img src={src} alt={image.alt} loading="lazy" decoding="async" />
        <span className="preview-hint">View {label}</span>
      </button>
      <dialog
        ref={dialog}
        className="screenshot-dialog"
        aria-labelledby={headingId}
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
        <img src={src} alt={image.alt} loading="lazy" decoding="async" />
      </dialog>
    </>
  )
}
