import { useState } from 'react'
import { useTranslation } from 'next-i18next'
import { Box, Button, Flex, Heading, Link, Text } from '@chakra-ui/react'
import NextImage from 'next/image'
import { Disclosure, Reveal } from '@components/meta'
import { hasArt, ProjectArt } from '@components/project/ProjectArt'
import { config } from '@config/config'
import { FEATURED_COUNT, projects, STRIP_COUNT } from '@data/projects'
import { glideId } from '@utils/view-transition'
import { Section } from '../Section/Section'
import { ProjectLinks } from './ProjectLinks'
import { ProjectStrip } from './ProjectStrip'

export const SelectedProjects: React.FC = () => {
  const { t } = useTranslation('common')
  const [showAll, setShowAll] = useState(false)

  return (
    <Section id='projects' isWide>
      <Reveal>
        <ProjectStrip projects={projects.slice(0, STRIP_COUNT)} />
      </Reveal>

      <Heading
        as='h3'
        variant='entry'
        fontSize='lg'
        mt={{ base: '14', md: '20' }}
        mb='4'
      >
        {t('more-projects')}
      </Heading>
      <Box borderTop='1px solid' borderColor='hair'>
        {projects
          .slice(STRIP_COUNT, showAll ? undefined : FEATURED_COUNT)
          .map((project) => (
            <Reveal
              key={project.id}
              borderBottom='1px solid'
              borderColor='hair'
            >
              <Disclosure
                summary={
                  <Flex flex='1' minW='0' py='4' gap='6' align='baseline'>
                    <Text
                      as='span'
                      flex={{ base: '1', md: '0 0 20rem' }}
                      fontWeight='semibold'
                      fontSize='lg'
                    >
                      <span
                        id={glideId(project.id)}
                        style={{ display: 'inline-block' }}
                      >
                        {project.title}
                      </span>
                    </Text>
                    <Text
                      as='span'
                      display={{ base: 'none', md: 'block' }}
                      flex='1'
                      fontSize='sm'
                      color='muted'
                      minW='0'
                      isTruncated
                    >
                      {project.technologies.map(({ name }) => name).join(' · ')}
                    </Text>
                  </Flex>
                }
              >
                <Flex
                  pb='8'
                  pt='2'
                  gap='10'
                  justify='space-between'
                  direction={{ base: 'column', md: 'row' }}
                >
                  <Box maxW='65ch'>
                    <Text color='muted'>{project.description.en}</Text>
                    <Text mt='4' mb='5' fontSize='sm' display={{ md: 'none' }}>
                      {project.technologies.map(({ name }) => name).join(' · ')}
                    </Text>
                    <Box mt={{ md: '5' }}>
                      <ProjectLinks project={project} />
                    </Box>
                  </Box>
                  <Box w={{ base: 'full', sm: '72' }} flexShrink={0}>
                    {project.image && (
                      <Box border='1px solid' borderColor='hair'>
                        <NextImage
                          src={project.image.src}
                          alt=''
                          sizes='(max-width: 30em) 100vw, 18rem'
                        />
                      </Box>
                    )}
                    {hasArt(project.id) && <ProjectArt id={project.id} />}
                  </Box>
                </Flex>
              </Disclosure>
            </Reveal>
          ))}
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
