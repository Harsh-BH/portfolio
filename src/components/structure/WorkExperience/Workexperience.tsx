import { useRef } from 'react'
import { useTranslation } from 'next-i18next'
import {
  Box,
  chakra,
  Heading,
  Link,
  ListItem,
  Text,
  UnorderedList,
} from '@chakra-ui/react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Disclosure, Reveal } from '@components/meta'
import { workExperiences } from '@data/experience'
import { Section } from '../Section/Section'

const Progress = chakra(motion.div)

export const WorkExperience: React.FC = () => {
  const { t } = useTranslation('common')
  const ref = useRef<HTMLDivElement>(null)
  // Fills as the timeline passes the middle of the viewport.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 60%', 'end 60%'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <Section id='experience'>
      <Box ref={ref} pos='relative' pl={{ base: '7', md: '10' }}>
        <Box pos='absolute' left='0' top='2' bottom='0' w='1px' bg='hair' />
        <Progress
          pos='absolute'
          left='0'
          top='2'
          bottom='0'
          w='1px'
          bg='accent'
          style={{ scaleY, originY: 0 }}
          // No scroll-linked movement for reduced motion: show it filled.
          sx={{
            '@media (prefers-reduced-motion: reduce)': {
              transform: 'none !important',
            },
          }}
        />
        {workExperiences.map((job) => (
          <Reveal
            key={job.company}
            pos='relative'
            pb='14'
            _last={{ pb: '0' }}
            _before={{
              content: '""',
              pos: 'absolute',
              top: '2',
              left: { base: '-7', md: '-10' },
              ml: '-3px',
              boxSize: '7px',
              borderRadius: 'full',
              bg: 'accent',
            }}
          >
            <Text fontSize='sm' color='muted'>
              {job.period}
            </Text>
            <Heading as='h3' variant='entry' size='entry' mt='1'>
              <Link href={job.companyUrl} variant='slide' isExternal>
                {job.company}
              </Link>
            </Heading>
            <Text mt='1' fontWeight='medium'>
              {job.role}
            </Text>
            <Text mt='3' maxW='65ch' color='muted'>
              {job.description}
            </Text>
            {job.highlights && (
              <Box mt='4'>
                <Disclosure
                  // The current job starts open: skimmers should see one in full.
                  defaultOpen={job.period.endsWith('Present')}
                  summary={
                    <Text as='span' fontWeight='semibold'>
                      {t('highlights')}
                    </Text>
                  }
                >
                  <UnorderedList pt='3' ml='5' spacing='1.5' maxW='65ch'>
                    {job.highlights.map((highlight) => (
                      <ListItem key={highlight}>{highlight}</ListItem>
                    ))}
                  </UnorderedList>
                </Disclosure>
              </Box>
            )}
            {job.technologies.length > 0 && (
              <Text mt='4' fontSize='sm'>
                {job.technologies.join(' · ')}
              </Text>
            )}
          </Reveal>
        ))}
      </Box>
    </Section>
  )
}
