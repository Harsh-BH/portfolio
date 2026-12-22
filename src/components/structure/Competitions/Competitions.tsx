import { SimpleGrid } from '@chakra-ui/react'
import { competitions } from '@data/competitions'
import { EntryCard } from '../Section/EntryCard'
import { Section } from '../Section/Section'

export const Competitions: React.FC = () => (
  <Section id='competitions'>
    <SimpleGrid columns={{ base: 1, md: 2 }} spacing='6'>
      {competitions.map((competition) => (
        <EntryCard
          key={competition.name}
          title={competition.name}
          href={competition.repoUrl}
          label={competition.result}
          period={competition.period}
          description={competition.description}
          topics={competition.technologies}
          image={competition.image}
        />
      ))}
    </SimpleGrid>
  </Section>
)
