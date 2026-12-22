import { SimpleGrid } from '@chakra-ui/react'
import { whitePapers } from '@data/whitepaper'
import { EntryCard } from '../Section/EntryCard'
import { Section } from '../Section/Section'

export const WhitePapers: React.FC = () => (
  <Section id='whitepapers'>
    <SimpleGrid columns={{ base: 1, md: 2 }} spacing='6'>
      {whitePapers.map((paper) => (
        <EntryCard
          key={paper.title}
          title={paper.title}
          href={paper.link}
          period={paper.date}
          description={paper.description}
          topics={paper.topics}
        />
      ))}
    </SimpleGrid>
  </Section>
)
