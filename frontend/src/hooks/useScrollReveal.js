import { useEffect } from 'react'

// Adds the `.visible` class to every `.reveal` element once it enters the
// viewport, mirroring the scroll-reveal effect from the mockup's vanilla JS.
function useScrollReveal() {
  useEffect(() => {
    const revealEls = document.querySelectorAll('.reveal')

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealEls.forEach((el) => el.classList.add('visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 },
    )

    revealEls.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])
}

export default useScrollReveal
