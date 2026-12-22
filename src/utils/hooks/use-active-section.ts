import { useEffect, useState } from 'react'
import { sections } from '@data/sections'

/** Id of the section crossing the middle of the viewport, if any. */
export const useActiveSection = (): string | null => {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) =>
          setActiveId((current) => {
            if (isIntersecting) return target.id
            return current === target.id ? null : current
          })
        ),
      { rootMargin: '-50% 0px -50% 0px' }
    )
    sections.forEach(({ id }) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  return activeId
}
