import { useTranslation } from 'next-i18next'
import { Heading, SimpleGrid, VStack, useColorModeValue } from '@chakra-ui/react'
import { motion, type Variants } from 'framer-motion'
import { projects } from '@data/projects'
import { OtherProjectsMarquee } from './OtherProjectsMarquee'
import { ProjectCard } from './ProjectCard'
import { ProjectShowcase } from './ProjectShowcase'

const container: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.5,
      staggerChildren: 0.25,
    },
  },
}

const item: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
}

// The grid holds ~12 cards, so it needs a much tighter stagger than the showcase.
const gridContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
}

const MotionVStack = motion(VStack)

export const SelectedProjects: React.FC = () => {
  const { t } = useTranslation('common')
  const headingColor = useColorModeValue('gray.800', 'gray.100')
  
  const showcasedProjects = projects.filter((project) => project.isShowcased)
  const otherProjects = projects.filter((project) => !project.isShowcased)

  return (
    <>
      <VStack
        id='projects'
        as='section'
        align='stretch'
        py='20'
        px={{ base: '4', md: '8' }}
        spacing='16'
        scrollMarginTop='var(--chakra-sizes-header-height)'
      >
        <Heading as='h2' variant='section' size='2xl' color={headingColor}>
          {t('selected-projects')}
        </Heading>
        <MotionVStack
          align='stretch'
          spacing='12'
          variants={container}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true }}
        >
          {showcasedProjects.map((project) => (
            <motion.div key={project.id} variants={item}>
              <ProjectShowcase {...project} />
            </motion.div>
          ))}
        </MotionVStack>

        {otherProjects.length > 0 && (
          <>
            <Heading as='h2' variant='section' size='xl' color={headingColor}>
              {t('more-projects')}
            </Heading>
            <MotionVStack
              align='stretch'
              variants={gridContainer}
              initial='hidden'
              whileInView='visible'
              viewport={{ once: true }}
            >
              <SimpleGrid columns={{ base: 1, md: 2, xl: 3 }} spacing='12'>
                {otherProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    variants={item}
                    style={{ height: '100%' }}
                  >
                    <ProjectCard {...project} />
                  </motion.div>
                ))}
              </SimpleGrid>
            </MotionVStack>
          </>
        )}
      </VStack>
      <OtherProjectsMarquee />
    </>
  )
}