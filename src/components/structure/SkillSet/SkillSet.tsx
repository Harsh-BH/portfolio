import { useTranslation } from 'next-i18next'
import type { TFuncKey } from 'i18next'
import {
  Box,
  Flex,
  Grid,
  Heading,
  Icon,
  List,
  ListItem,
} from '@chakra-ui/react'
import { Reveal } from '@components/meta'
import { skills } from '@data/skills'
import { brandHover } from '@utils/brand-color'
import { Section } from '../Section/Section'

export const SkillSet: React.FC = () => {
  const { t } = useTranslation('common')

  return (
    <Section id='skills'>
      <Box mt={{ lg: '-5' }}>
        {skills.map((group) => (
          <Reveal key={group.id}>
            <Grid
              templateColumns={{ base: '1fr', md: '10rem 1fr' }}
              gap='4'
              py='5'
              borderBottom='1px solid'
              borderColor='hair'
            >
              <Heading as='h3' variant='entry' fontSize='md'>
                {t(group.category as TFuncKey<'common'>)}
              </Heading>
              <Flex as={List} wrap='wrap' columnGap='7' rowGap='3'>
                {group.skills.map(({ name, icon, color }) => (
                  <ListItem
                    key={name}
                    role='group'
                    display='flex'
                    alignItems='center'
                    gap='2'
                  >
                    <Icon
                      as={icon as React.ElementType}
                      boxSize='4'
                      color='muted'
                      transition='color 0.25s ease'
                      _groupHover={brandHover(color)}
                    />
                    {name}
                  </ListItem>
                ))}
              </Flex>
            </Grid>
          </Reveal>
        ))}
      </Box>
    </Section>
  )
}
