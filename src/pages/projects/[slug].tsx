import type { GetStaticPaths, GetStaticProps, NextPage } from 'next'
import { serverSideTranslations } from 'next-i18next/serverSideTranslations'
import { NextSeo } from 'next-seo'
import NextLink from 'next/link'
import {
  Box,
  Flex,
  Grid,
  Heading,
  HStack,
  Link,
  SimpleGrid,
  Text,
} from '@chakra-ui/react'
import { MainLayout } from '@components/layouts/MainLayout'
import { Reveal } from '@components/meta'
import { BarChart } from '@components/project/BarChart'
import { FlowDiagram } from '@components/project/FlowDiagram'
import { GcPlayground } from '@components/project/GcPlayground'
import { ProjectArt } from '@components/project/ProjectArt'
import { config, NAME, SITE_URL } from '@config/config'
import { caseStudies } from '@data/case-studies'
import { projects } from '@data/projects'
import { GLIDE } from '@utils/view-transition'

const Block: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => (
  <Grid
    as='section'
    templateColumns={{ base: 'minmax(0, 1fr)', lg: '15rem minmax(0, 1fr)' }}
    columnGap='12'
    rowGap='6'
    px={{ base: '4', md: '8' }}
    py={{ base: '10', md: '14' }}
    borderTop='1px solid'
    borderColor='line'
  >
    <Heading as='h2' variant='section' size='section'>
      {title}
    </Heading>
    <Box>{children}</Box>
  </Grid>
)

const ProjectPage: NextPage<{ slug: string }> = ({ slug }) => {
  const project = projects.find(({ id }) => id === slug)
  const study = caseStudies[slug]
  if (!project || !study) return null

  const title = `${project.title} // ${NAME}`
  const url = `${SITE_URL}/projects/${slug}`

  return (
    <MainLayout>
      <NextSeo
        title={title}
        description={study.problem}
        canonical={url}
        openGraph={{ title, description: study.problem, url }}
      />
      <Box px={{ base: '4', md: '8' }} pt='10' pb={{ base: '12', md: '20' }}>
        <Link as={NextLink} href='/#projects' variant='slide' fontSize='sm'>
          ← All projects
        </Link>
        <Heading
          as='h1'
          variant='hero'
          size='hero'
          mt={{ base: '12', md: '20' }}
          // Shrink to the text so the glide scales it evenly.
          w='fit-content'
          sx={{ viewTransitionName: GLIDE }}
        >
          {project.title}
        </Heading>
        <Reveal>
          <Flex
            mt='8'
            gap='10'
            justify='space-between'
            align='center'
            direction={{ base: 'column', md: 'row' }}
          >
            <Text maxW='62ch' fontSize={{ base: 'lg', md: 'xl' }}>
              {study.problem}
            </Text>
            <Box w='full' maxW={{ base: '18rem', lg: '22rem' }} flexShrink={0}>
              <ProjectArt id={slug} />
            </Box>
          </Flex>
          <Flex mt='8' wrap='wrap' gap='6' fontSize='sm'>
            <Text color='muted'>
              {project.technologies.map(({ name }) => name).join(' · ')}
            </Text>
            <HStack spacing='5'>
              {project.homepage && (
                <Link
                  href={project.homepage}
                  variant='slide'
                  color='accent'
                  fontWeight='semibold'
                  isExternal
                >
                  Website
                </Link>
              )}
              {project.github && (
                <Link
                  href={project.github}
                  variant='slide'
                  color='accent'
                  fontWeight='semibold'
                  isExternal
                >
                  GitHub
                </Link>
              )}
            </HStack>
          </Flex>
        </Reveal>
      </Box>

      <Block title='How it works'>
        <FlowDiagram key={slug} flow={study.flow} failure={study.failure} />
      </Block>

      {slug === 'garbage-collector' && (
        <Block title='Try it'>
          <GcPlayground />
        </Block>
      )}

      <Block title='Decisions that mattered'>
        {study.decisions.map(({ title: heading, body }) => (
          <Reveal key={heading} pb='8' _last={{ pb: '0' }}>
            <Heading as='h3' variant='entry' fontSize='lg'>
              {heading}
            </Heading>
            <Text mt='2' maxW='65ch' color='muted'>
              {body}
            </Text>
          </Reveal>
        ))}
      </Block>

      <Block title='What I measured'>
        <SimpleGrid columns={{ base: 1, md: 3 }} spacing='8'>
          {study.results.map(({ value, label }) => (
            <Reveal key={label}>
              <Text
                fontSize='3xl'
                fontWeight='semibold'
                letterSpacing='-0.02em'
              >
                {value}
              </Text>
              <Text mt='1' color='muted'>
                {label}
              </Text>
            </Reveal>
          ))}
        </SimpleGrid>
        {study.charts.map((chart) => (
          <Box key={chart.title} mt='14'>
            <BarChart {...chart} />
          </Box>
        ))}
        <Text mt='14' maxW='65ch' fontSize='sm'>
          <strong>What this doesn’t show.</strong> {study.limits}
        </Text>
      </Block>
    </MainLayout>
  )
}

export const getStaticProps: GetStaticProps = async ({
  params,
  locale = config.defaultLocale,
}) => ({
  props: {
    slug: params?.slug,
    ...(await serverSideTranslations(locale, ['common'])),
  },
})

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: Object.keys(caseStudies).map((slug) => ({ params: { slug } })),
  fallback: false,
})

export default ProjectPage
