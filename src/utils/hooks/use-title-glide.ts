import type { MouseEvent } from 'react'
import { useRouter } from 'next/router'
import { GLIDE, glideId, startTransition } from '@utils/view-transition'

/**
 * Click handler for links to /projects/[id]: the project's title slides into
 * the page heading. Falls through to a normal link when it can't.
 */
export const useTitleGlide = (projectId: string) => {
  const router = useRouter()

  return (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const title = document.getElementById(glideId(projectId))
    title?.style.setProperty('view-transition-name', GLIDE)
    if (startTransition(() => router.push(`/projects/${projectId}`)))
      event.preventDefault()
  }
}
