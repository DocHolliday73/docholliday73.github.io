import { useEffect } from 'react'

export function useSectionReveal(
  isProjectPage: boolean,
  projectId: string
) {
  useEffect(() => {
    if (
      window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) {
      return
    }

    if (!('IntersectionObserver' in window)) {
      return
    }

    const elements =
      document.querySelectorAll('[data-reveal]')

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add(
              'section-reveal'
            )

            observer.unobserve(entry.target)
          }
        }
      },
      {
        threshold: 0.1,
      }
    )

    elements.forEach((element) => {
      observer.observe(element)
    })

    return () => {
      observer.disconnect()
    }
  }, [isProjectPage, projectId])
}