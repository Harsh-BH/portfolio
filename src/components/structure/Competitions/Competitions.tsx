import { Grid } from '@chakra-ui/react'
import { competitions } from '@data/competitions'
import { whitePapers } from '@data/whitepaper'
import { EntryCard } from '../Section/EntryCard'
import { Section } from '../Section/Section'

/**
 * Entries with a `stat` or `image` get the large tiles. On desktop: two
 * stat tiles, then the picture with four small tiles beside it, then a row of four.
 */
export const Competitions: React.FC = () => (
  <Section id='competitions' isWide>
    <Grid
      templateColumns={{
        base: 'minmax(0, 1fr)',
        md: 'repeat(2, minmax(0, 1fr))',
        xl: 'repeat(4, minmax(0, 1fr))',
      }}
      gap='4'
      autoFlow='dense'
    >
      {competitions.map(({ name, repoUrl, result, technologies, ...entry }) => (
        <EntryCard
          key={name}
          title={name}
          href={repoUrl}
          label={result}
          topics={technologies}
          {...entry}
        />
      ))}
      {whitePapers.map(({ title, link, date, ...entry }) => (
        <EntryCard
          key={title}
          title={title}
          href={link}
          label='Paper'
          period={date}
          {...entry}
        />
      ))}
    </Grid>
  </Section>
)
