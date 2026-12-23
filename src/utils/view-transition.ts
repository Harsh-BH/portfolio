type Update = () => void | Promise<unknown>

/**
 * Runs `update` inside a view transition. Returns false, having done nothing,
 * where the browser lacks them or the visitor asked for less motion.
 */
export const startTransition = (update: Update): boolean => {
  const doc = document as Document & {
    startViewTransition?: (callback: Update) => unknown
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!doc.startViewTransition || reduced) return false
  doc.startViewTransition(update)
  return true
}

/** The heading that travels from the homepage to a project page. */
export const GLIDE = 'project-title'
export const glideId = (projectId: string) => `project-${projectId}-title`
