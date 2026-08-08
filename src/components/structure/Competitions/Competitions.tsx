import {
  Box,
  Heading,
  SimpleGrid,
  VStack,
  useColorModeValue,
} from '@chakra-ui/react'
import { competitions } from '@data/competitions'
// Same card as the experience section — badge, period, tags and an optional
// link is exactly what a competition entry needs, so no second card.
import { Experience } from '../WorkExperience/Experience'

export const Competitions: React.FC = () => {
  const bgGradient = useColorModeValue(
    'linear-gradient(90deg, #93A5CF 0%, #E4EFE9 100%)',
    'linear-gradient(90deg, #4B6CB7 0%, #182848 100%)'
  )
  const borderColor = useColorModeValue('black', 'white')
  const headingColor = useColorModeValue('black', 'white')

  return (
    <VStack
      id='competitions'
      as='section'
      align='stretch'
      pb='20'
      borderColor={borderColor}
      borderTop='1px solid'
      spacing='16'
    >
      <Box px={{ base: '4', md: '8' }} pt='32' pb='3' bg={bgGradient}>
        <Heading
          as='h2'
          variant='section'
          color={headingColor}
          size='2xl'
          wordBreak={{ base: 'break-all', sm: 'break-word' }}
        >
          Competitions
        </Heading>
      </Box>
      <SimpleGrid
        columns={{ base: 1, md: 2, xl: 3 }}
        px={{ base: '4', md: '8' }}
        spacing='16'
      >
        {competitions.map((competition) => (
          <Experience
            key={competition.name}
            company={competition.name}
            role={competition.result}
            period={competition.period}
            description={competition.description}
            companyUrl={competition.repoUrl}
            technologies={competition.technologies}
            image={competition.image}
            color='#805AD5'
          />
        ))}
      </SimpleGrid>
    </VStack>
  )
}
