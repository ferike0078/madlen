import { useEffect, useRef } from 'react'

// Fullscreen kép-nézegető a galériához: nyíl gombokkal és billentyűzettel
// (←/→ lapozás, Esc bezárás) is vezérelhető, a fókuszt a megnyitás előtti
// elemre állítja vissza záráskor.
function Lightbox({ photos, index, setIndex }) {
  const dialogRef = useRef(null)
  const photo = photos[index]

  useEffect(() => {
    const previouslyFocused = document.activeElement
    dialogRef.current?.focus()
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = overflow
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIndex(null)
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + photos.length) % photos.length)
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % photos.length)
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [photos.length, setIndex])

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={`${photo.alt} (${index + 1}. / ${photos.length})`}
      className="fixed inset-0 z-[100] bg-ink/90 flex items-center justify-center p-4 sm:p-8"
      onClick={() => setIndex(null)}
    >
      <button
        type="button"
        onClick={() => setIndex(null)}
        aria-label="Bezárás"
        className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-ink shadow-lg transition-colors"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          setIndex((i) => (i - 1 + photos.length) % photos.length)
        }}
        aria-label="Előző kép"
        className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-ink shadow-lg transition-colors"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <img
        src={photo.full}
        alt={photo.alt}
        className="max-h-[85vh] max-w-full object-contain rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      />

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          setIndex((i) => (i + 1) % photos.length)
        }}
        aria-label="Következő kép"
        className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-ink shadow-lg transition-colors"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/80 text-sm font-semibold">
        {index + 1} / {photos.length}
      </p>
    </div>
  )
}

export default Lightbox
