import type { ReactNode } from 'react'
import { useTranslation } from 'next-i18next'
import { Box, chakra, Grid, Heading } from '@chakra-ui/react'
import { motion } from 'framer-motion'
import { Reveal } from '@components/meta'
import { sections, type SectionId } from '@data/sections'
import { EASE_CURVE } from '../../../theme/ease'

interface SectionProps {
  id: SectionId
  /** Title above the content instead of beside it. */
  isWide?: boolean
  children: ReactNode
}

export const Section: React.FC<SectionProps> = ({ id, isWide, children }) => {
  const { t } = useTranslation('common')
  const index = sections.findIndex((section) => section.id === id)

  return (
    <Box
      as='section'
      id={id}
      aria-labelledby={`${id}-title`}
      scrollMarginTop='calc(var(--chakra-sizes-header-height) - 1px)'
    >
      <motion.div
        initial='hidden'
        whileInView='visible'
        viewport={{ once: true }}
      >
        <motion.div
          variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
          transition={{ duration: 0.9, ease: EASE_CURVE }}
          style={{ originX: 0 }}
        >
          <Box h='1px' bg='line' />
        </motion.div>
      </motion.div>
      <Grid
        templateColumns={{
          base: 'minmax(0, 1fr)',
          lg: isWide ? undefined : '15rem minmax(0, 1fr)',
        }}
        columnGap='12'
        rowGap='10'
        px={{ base: '4', md: '8' }}
        py={{ base: '14', md: '20' }}
      >
        <Box
          alignSelf='start'
          pos={{ lg: isWide ? 'static' : 'sticky' }}
          top='calc(var(--chakra-sizes-header-height) + 2rem)'
        >
          <Reveal>
            <Heading
              as='h2'
              id={`${id}-title`}
              variant='section'
              size='section'
            >
              <chakra.span
                color='accent'
                fontSize='sm'
                mr='3'
                sx={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {String(index + 1).padStart(2, '0')} /
              </chakra.span>
              {t(sections[index].label)}
            </Heading>
          </Reveal>
        </Box>
        <Box minW='0'>{children}</Box>
      </Grid>
    </Box>
  )
}
