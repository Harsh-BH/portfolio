import { Box, Grid, Text } from '@chakra-ui/react'
import NextImage from 'next/image'
import { Reveal } from '@components/meta'
import { about } from '@data/aboutme'
import Portrait from '@public/img/aboutme.png'
import { Section } from '../Section/Section'
import { SkillSet } from '../SkillSet/SkillSet'

export const AboutMe: React.FC = () => (
  <Section id='about' isWide>
    <Grid
      templateColumns={{
        base: 'minmax(0, 1fr)',
        lg: 'repeat(2, minmax(0, 1fr))',
      }}
      columnGap='16'
      rowGap='14'
    >
      <Box>
        <Reveal w='48' mb='8'>
          <Box
            border='1px solid'
            borderColor='line'
            filter='grayscale(1)'
            transition='filter 0.5s ease'
            _hover={{ filter: 'grayscale(0)' }}
          >
            <NextImage src={Portrait} alt={about.imageAlt} sizes='12rem' />
          </Box>
        </Reveal>
        {about.paragraphs.map((paragraph) => (
          <Reveal key={paragraph} mb='5' _last={{ mb: '0' }}>
            <Text maxW='65ch'>{paragraph}</Text>
          </Reveal>
        ))}
      </Box>
      <SkillSet />
    </Grid>
  </Section>
)
