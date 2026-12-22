import type { ComponentSingleStyleConfig } from '@chakra-ui/react'

export const Heading: ComponentSingleStyleConfig = {
  variants: {
    hero: {
      color: 'ink',
      fontWeight: 'bold',
      textTransform: 'uppercase',
    },
    section: {
      color: 'ink',
      fontFamily: 'body',
      fontWeight: 'semibold',
      letterSpacing: '-0.01em',
    },
    entry: {
      color: 'ink',
      fontFamily: 'body',
      fontWeight: 'semibold',
      letterSpacing: '-0.01em',
      lineHeight: 1.3,
    },
  },
  sizes: {
    hero: {
      fontSize: 'clamp(1.75rem, 6.2vw, 4.75rem)',
      lineHeight: 1.05,
    },
    section: {
      fontSize: 'xl',
      lineHeight: 1.3,
    },
    entry: {
      fontSize: 'xl',
    },
  },
}
