import { useState } from 'react'
import { useTranslation } from 'next-i18next'
import {
  Box,
  Button,
  Flex,
  Grid,
  Heading,
  HStack,
  Icon,
  Link,
  Text,
} from '@chakra-ui/react'
import NextImage from 'next/image'
import NextLink from 'next/link'
import { usePostHog } from 'posthog-js/react'
import { Reveal } from '@components/meta'
import { hasArt, ProjectArt } from '@components/project/ProjectArt'
import { config } from '@config/config'
import { caseStudies } from '@data/case-studies'
import { FEATURED_COUNT, projects } from '@data/projects'
import { brandHover } from '@utils/brand-color'
import { Section } from '../Section/Section'

export const SelectedProjects: React.FC = () => {
  const { t } = useTranslation('common')
  const posthog = usePostHog()
  const [activeId, setActiveId] = useState<string | null>(null)
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? projects : projects.slice(0, FEATURED_COUNT)

  return (
    <Section id='projects' aside={<Preview activeId={activeId} />}>
      <Box
        mt={{ lg: '-7' }}
        onPointerLeave={() => setActiveId(null)}
        onBlur={() => setActiveId(null)}
      >
        {visible.map((project) => {
          const links = [
            { type: 'website', label: t('website'), href: project.homepage },
            { type: 'github', label: 'GitHub', href: project.github },
          ].filter(
            (link, i, all) =>
              link.href && !(i === 0 && link.href === all[1].href)
          )

          return (
            <Reveal key={project.id}>
              <Grid
                as='article'
                templateColumns={{ base: '1fr', md: '2fr 3fr' }}
                columnGap='8'
                rowGap='3'
                py='7'
                borderBottom='1px solid'
                borderColor='hair'
                opacity={activeId && activeId !== project.id ? 0.4 : 1}
                transition='opacity 0.3s ease'
                // Touch has no hover: dimming would just stick after a tap.
                onPointerEnter={(event) =>
                  event.pointerType === 'mouse' && setActiveId(project.id)
                }
                onFocus={(event) =>
                  event.target.matches(':focus-visible') &&
                  setActiveId(project.id)
                }
              >
                <Box>
                  <Heading as='h3' variant='entry' size='entry'>
                    {caseStudies[project.id] ? (
                      <Link
                        as={NextLink}
                        href={`/projects/${project.id}`}
                        variant='slide'
                      >
                        {project.title}
                      </Link>
                    ) : (
                      project.title
                    )}
                  </Heading>
                  <Text mt='1' fontSize='sm' color='muted'>
                    {project.tags.join(' · ')}
                  </Text>
                </Box>
                <Box>
                  <Text color='muted'>{project.description.en}</Text>
                  {project.image && (
                    <Box
                      display={{ lg: 'none' }}
                      mt='4'
                      border='1px solid'
                      borderColor='hair'
                    >
                      <NextImage
                        src={project.image.src}
                        alt=''
                        sizes='(max-width: 48em) 100vw, 60vw'
                      />
                    </Box>
                  )}
                  <Flex mt='4' justify='space-between' gap='6' fontSize='sm'>
                    <Text>
                      {project.technologies.map(({ name }) => name).join(' · ')}
                    </Text>
                    <HStack spacing='5' align='flex-start' flexShrink={0}>
                      {caseStudies[project.id] && (
                        <Link
                          as={NextLink}
                          href={`/projects/${project.id}`}
                          variant='slide'
                          color='accent'
                          fontWeight='semibold'
                          aria-label={`${project.title}: ${t('read-more')}`}
                        >
                          {t('read-more')}
                        </Link>
                      )}
                      {links.map(({ type, label, href }) => (
                        <Link
                          key={type}
                          href={href}
                          variant='slide'
                          color='accent'
                          fontWeight='semibold'
                          aria-label={`${project.title}: ${label}`}
                          onClick={() =>
                            posthog.capture('project_link_clicked', {
                              type,
                              title: project.title,
                            })
                          }
                          isExternal
                        >
                          {label}
                        </Link>
                      ))}
                    </HStack>
                  </Flex>
                </Box>
              </Grid>
            </Reveal>
          )
        })}
      </Box>
      <Flex mt='10' gap='8' align='center' wrap='wrap'>
        {!showAll && (
          <Button variant='block' onClick={() => setShowAll(true)}>
            {t('show-all-projects', { count: projects.length })}
          </Button>
        )}
        <Link
          href={config.github}
          variant='slide'
          display='inline-block'
          fontWeight='semibold'
          isExternal
        >
          {t('more-on-github')} →
        </Link>
      </Flex>
    </Section>
  )
}

/** Decorative: everything in here is also in the row being pointed at. */
const Preview: React.FC<{ activeId: string | null }> = ({ activeId }) => (
  <Box
    aria-hidden='true'
    display={{ base: 'none', lg: 'block' }}
    pos='relative'
    mt='8'
    h='56'
    pointerEvents='none'
  >
    {projects.map(({ id, image, technologies }) => (
      <Box
        key={id}
        pos='absolute'
        inset='0'
        opacity={activeId === id ? 1 : 0}
        transition='opacity 0.35s ease'
      >
        {image && (
          <Box mb='4' border='1px solid' borderColor='hair'>
            <NextImage src={image.src} alt='' sizes='15rem' />
          </Box>
        )}
        {hasArt(id) && (
          <Box mb='4'>
            <ProjectArt id={id} />
          </Box>
        )}
        <HStack spacing='4'>
          {technologies.map(({ name, icon, color }) => (
            <Icon
              key={name}
              as={icon as React.ElementType}
              boxSize='5'
              sx={brandHover(color)}
            />
          ))}
        </HStack>
      </Box>
    ))}
  </Box>
)
