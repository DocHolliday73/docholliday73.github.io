import { useEffect, useState } from 'react'

export const sectionIds = [
  'home',
  'about',
  'projects',
  'experience',
  'education',
  'skills',
  'contact',
] as const

export type SectionId = typeof sectionIds[number]

interface ScrollState {
  activeSection: SectionId
  progress: number
}

export function useScrollTracking(
  isProjectPage: boolean,
  hash: string
) {
  const [scrollState, setScrollState] =
    useState<ScrollState>({
      activeSection: 'home',
      progress: 0,
    })

  useEffect(() => {
    let frame: number | null = null

    function update() {
      frame = null

      const scrollTop = window.scrollY

      const scrollableHeight =
        document.documentElement.scrollHeight -
        window.innerHeight

      const progress = scrollableHeight > 0
        ? Math.min(
            100,
            Math.max(
              0,
              scrollTop / scrollableHeight * 100
            )
          )
        : 0

      let activeSection: SectionId = 'home'

      if (isProjectPage) {
        activeSection = 'projects'
      } else {
        const activationPoint = Math.max(
          110,
          window.innerHeight * 0.25
        )

        for (const id of sectionIds) {
          const section = document.getElementById(id)

          if (
            section &&
            section.getBoundingClientRect().top <=
              activationPoint
          ) {
            activeSection = id
          }
        }

        // Ensure Contact is highlighted at the page bottom.
        if (
          scrollableHeight > 0 &&
          scrollTop >= scrollableHeight - 5
        ) {
          activeSection = 'contact'
        }
      }

      const roundedProgress =
        Math.round(progress * 10) / 10

      setScrollState((previous) => {
        if (
          previous.activeSection === activeSection &&
          previous.progress === roundedProgress
        ) {
          return previous
        }

        return {
          activeSection,
          progress: roundedProgress,
        }
      })
    }

    function scheduleUpdate() {
      if (frame !== null) return

      frame = window.requestAnimationFrame(update)
    }

    window.addEventListener(
      'scroll',
      scheduleUpdate,
      { passive: true }
    )

    window.addEventListener(
      'resize',
      scheduleUpdate
    )

    const resizeObserver =
      new ResizeObserver(scheduleUpdate)

    resizeObserver.observe(document.body)

    scheduleUpdate()

    return () => {
      window.removeEventListener(
        'scroll',
        scheduleUpdate
      )

      window.removeEventListener(
        'resize',
        scheduleUpdate
      )

      resizeObserver.disconnect()

      if (frame !== null) {
        window.cancelAnimationFrame(frame)
      }
    }
  }, [isProjectPage, hash])

  return scrollState
}