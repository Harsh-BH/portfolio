import { Box, Flex, Text, VStack } from '@chakra-ui/react'
import NextImage from 'next/image'
import { Reveal } from '@components/meta'
import { about } from '@data/aboutme'
import Portrait from '@public/img/aboutme.png'
import { Section } from '../Section/Section'

export const AboutMe: React.FC = () => (
  <Section id='about'>
    <Flex direction={{ base: 'column', md: 'row' }} align='flex-start' gap='10'>
      <Reveal flexShrink={0} w={{ base: 'full', sm: '64' }}>
        <Box
          border='1px solid'
          borderColor='line'
          filter='grayscale(1)'
          transition='filter 0.5s ease'
          _hover={{ filter: 'grayscale(0)' }}
        >
          <NextImage
            src={Portrait}
            alt={about.imageAlt}
            sizes='(max-width: 30em) 100vw, 16rem'
          />
        </Box>
      </Reveal>
      <VStack align='flex-start' spacing='5' maxW='65ch'>
        {about.paragraphs.map((paragraph) => (
          <Reveal key={paragraph}>
            <Text fontSize='lg'>{paragraph}</Text>
          </Reveal>
        ))}
      </VStack>
    </Flex>
  </Section>
)
