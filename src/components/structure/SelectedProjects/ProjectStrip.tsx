import { useRef, useState } from 'react'
import { useTranslation } from 'next-i18next'
import NextLink from 'next/link'
import {
  Box,
  chakra,
  Link,
  Flex,
  Heading,
  HStack,
  IconButton,
  Text,
} from '@chakra-ui/react'
import { ArrowBackIcon, ArrowForwardIcon } from '@chakra-ui/icons'
import { FlowDiagram } from '@components/project/FlowDiagram'
import { ProjectArt } from '@components/project/ProjectArt'
import { caseStudies } from '@data/case-studies'
import type { Project } from '@utils/types'
import { ProjectLinks } from './ProjectLinks'
import { useTitleGlide } from '@utils/hooks/use-title-glide'
import { glideId } from '@utils/view-transition'

/**
 * Large panels in a natively scrolling row: swipe, trackpad, arrow keys, the
 * tick marks or the arrows all move it. Vertical scrolling is never captured.
 */
export const ProjectStrip: React.FC<{ projects: Project[] }> = ({
  projects,
}) => {
  const { t } = useTranslation('common')
  const ref = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const last = projects.length - 1

  const onScroll = () => {
    const strip = ref.current
    if (!strip) return
    const range = strip.scrollWidth - strip.clientWidth
    setActive(range > 0 ? Math.round((strip.scrollLeft / range) * last) : 0)
  }

  const goTo = (index: number) => {
    const strip = ref.current
    if (!strip) return
    const panels = strip.children as HTMLCollectionOf<HTMLElement>
    strip.scrollTo({ left: panels[index].offsetLeft - panels[0].offsetLeft })
  }

  return (
    <Box>
      {/* Sits level with the section title once there is room beside it. */}
      <Flex
        justify={{ base: 'space-between', md: 'flex-end' }}
        align='center'
        gap='6'
        mt={{ base: '-4', md: '-4.5rem' }}
        mb={{ base: '4', md: '8' }}
      >
        <HStack spacing='0' ml={{ base: '-2', md: '0' }}>
          {projects.map(({ id, title }, i) => (
            <chakra.button
              key={id}
              type='button'
              aria-label={title}
              aria-current={i === active || undefined}
              onClick={() => goTo(i)}
              px='2'
              h='8'
              role='group'
            >
              <Box
                h={i === active ? '5' : '3'}
                w={i === active ? '6' : '1px'}
                border='1px solid'
                borderColor={i === active ? 'accent' : 'bar'}
                transition='width 0.3s ease, height 0.3s ease, border-color 0.3s ease'
                _groupHover={{ borderColor: 'accent' }}
              />
            </chakra.button>
          ))}
        </HStack>
        <HStack spacing='1'>
          <IconButton
            aria-label={t('previous-project')}
            icon={<ArrowBackIcon />}
            variant='icon'
            size='icon'
            isDisabled={active === 0}
            onClick={() => goTo(active - 1)}
          />
          <IconButton
            aria-label={t('next-project')}
            icon={<ArrowForwardIcon />}
            variant='icon'
            size='icon'
            isDisabled={active === last}
            onClick={() => goTo(active + 1)}
          />
        </HStack>
      </Flex>

      <Flex
        ref={ref}
        role='group'
        aria-label={t('featured-projects')}
        tabIndex={0}
        onScroll={onScroll}
        gap={{ base: '3', md: '5' }}
        // Run to the edges of the page frame, past the section's padding.
        mx={{ base: '-4', md: '-8' }}
        px={{ base: '4', md: '8' }}
        overflowX='auto'
        pos='relative'
        sx={{
          scrollSnapType: 'x mandatory',
          scrollPaddingInline: { base: '1rem', md: '2rem' },
          scrollBehavior: 'smooth',
          scrollbarWidth: 'none',
          '&::-webkit-scrollbar': { display: 'none' },
          '@media (prefers-reduced-motion: reduce)': { scrollBehavior: 'auto' },
        }}
      >
        {projects.map((project, i) => {
          const study = caseStudies[project.id]

          return (
            <Flex
              as='article'
              key={project.id}
              direction='column'
              flex='none'
              w={{ base: '88%', md: '90%', lg: '84%' }}
              p={{ base: '5', md: '8' }}
              border='1px solid'
              borderColor={i === active ? 'line' : 'hair'}
              transition='border-color 0.4s ease'
              sx={{ scrollSnapAlign: 'start' }}
            >
              <Heading
                as='h3'
                variant='hero'
                fontSize='clamp(1.25rem, 3.4vw, 2.5rem)'
                lineHeight='1.1'
              >
                <PanelTitle project={project} />
              </Heading>
              <Text mt='4' maxW='65ch' color='muted'>
                {project.description.en}
              </Text>
              <Box
                display={{ base: 'none', md: 'flex' }}
                flex='1'
                flexDir='column'
                justifyContent='center'
                my='8'
              >
                {study && (
                  <FlowDiagram flow={study.flow} failure={study.failure} />
                )}
              </Box>
              {/* Five stacked stages are too tall to swipe past on a phone. */}
              <Flex
                display={{ base: 'flex', md: 'none' }}
                flex='1'
                align='center'
                my='6'
              >
                <ProjectArt id={project.id} />
              </Flex>
              <Flex
                justify='space-between'
                align={{ base: 'flex-start', md: 'center' }}
                direction={{ base: 'column', md: 'row' }}
                gap='4'
              >
                <Text fontSize='sm'>
                  {project.technologies.map(({ name }) => name).join(' · ')}
                </Text>
                <ProjectLinks project={project} />
              </Flex>
            </Flex>
          )
        })}
      </Flex>
    </Box>
  )
}

const PanelTitle: React.FC<{ project: Project }> = ({ project }) => (
  <Link
    as={NextLink}
    id={glideId(project.id)}
    href={`/projects/${project.id}`}
    onClick={useTitleGlide(project.id)}
    display='inline-block'
    transition='color 0.2s ease'
    _hover={{ color: 'accent' }}
  >
    {project.title}
  </Link>
)
