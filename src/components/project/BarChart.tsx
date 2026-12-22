import { Box, Grid, Text } from '@chakra-ui/react'
import { motion } from 'framer-motion'
import { Fragment } from 'react'
import type { Chart } from '@data/case-studies'
import { EASE_CURVE } from '../../theme/ease'

/**
 * One measure, a handful of bars, every value written out, so there is nothing
 * to hide behind a tooltip. Accent marks the bar the title is about.
 */
export const BarChart: React.FC<Chart> = ({
  title,
  unit,
  max,
  bars,
  source,
}) => {
  const top = max ?? Math.max(...bars.map(({ value }) => value))

  return (
    <Box as='figure' m='0'>
      <Text as='figcaption' fontWeight='semibold' maxW='60ch'>
        {title}
      </Text>
      <Grid
        as='dl'
        mt='5'
        templateColumns={{ base: '1fr', md: '13rem minmax(0, 1fr)' }}
        columnGap='5'
        rowGap={{ base: '1', md: '3' }}
        alignItems='center'
      >
        {bars.map(({ label, value, highlight }, i) => (
          <Fragment key={label}>
            <Text
              as='dt'
              fontSize='sm'
              color='muted'
              mt={{ base: i ? '2' : '0', md: '0' }}
            >
              {label}
            </Text>
            <Box
              as='dd'
              display='flex'
              alignItems='center'
              borderLeft='1px solid'
              borderColor='line'
            >
              {/* The spacer keeps room for the value label beside a full-width bar. */}
              <Box flex='1' mr={{ base: '20', md: '24' }}>
                <Box pos='relative' w={`${(value / top) * 100}%`} h='4'>
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.8,
                      delay: i * 0.08,
                      ease: EASE_CURVE,
                    }}
                    style={{ originX: 0, height: '100%' }}
                  >
                    <Box
                      h='full'
                      bg={highlight ? 'accent' : 'bar'}
                      borderRightRadius='4px'
                    />
                  </motion.div>
                  <Text
                    pos='absolute'
                    left='100%'
                    top='50%'
                    transform='translateY(-50%)'
                    ml='2'
                    fontSize='sm'
                    fontWeight={highlight ? 'semibold' : 'normal'}
                    whiteSpace='nowrap'
                  >
                    {value.toLocaleString('en-US')}
                    {unit}
                  </Text>
                </Box>
              </Box>
            </Box>
          </Fragment>
        ))}
      </Grid>
      <Text mt='4' fontSize='sm' color='muted' maxW='65ch'>
        {source}
      </Text>
    </Box>
  )
}
