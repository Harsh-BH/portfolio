import NextLink from 'next/link'
import { useTranslation } from 'next-i18next'
import { HStack, Link } from '@chakra-ui/react'
import { usePostHog } from 'posthog-js/react'
import { caseStudies } from '@data/case-studies'
import { useTitleGlide } from '@utils/hooks/use-title-glide'
import type { Project } from '@utils/types'

export const ProjectLinks: React.FC<{ project: Project }> = ({ project }) => {
  const { t } = useTranslation('common')
  const posthog = usePostHog()
  const { id, title, homepage, github } = project
  const glide = useTitleGlide(id)
  const style = {
    variant: 'slide',
    color: 'accent',
    fontWeight: 'semibold',
  }
  const links = [
    { type: 'website', label: t('website'), href: homepage },
    { type: 'github', label: 'GitHub', href: github },
  ].filter(({ href }, i) => href && !(i === 0 && href === github))

  return (
    <HStack spacing='5' flexShrink={0} fontSize='sm'>
      {caseStudies[id] && (
        <Link
          as={NextLink}
          href={`/projects/${id}`}
          onClick={glide}
          aria-label={`${title}: ${t('read-more')}`}
          {...style}
        >
          {t('read-more')}
        </Link>
      )}
      {links.map(({ type, label, href }) => (
        <Link
          key={type}
          href={href}
          aria-label={`${title}: ${label}`}
          onClick={() =>
            posthog.capture('project_link_clicked', { type, title })
          }
          isExternal
          {...style}
        >
          {label}
        </Link>
      ))}
    </HStack>
  )
}
