import type { ComponentSingleStyleConfig } from '@chakra-ui/react'

export const Button: ComponentSingleStyleConfig = {
  variants: {
    icon: {
      bg: 'transparent',
      color: 'inherit',
      borderRadius: 0,
      border: '1px solid',
      borderColor: 'transparent',
      transition: 'border-color 0.2s ease',
      _hover: {
        borderColor: 'line',
      },
    },
    secondary: {
      bg: 'transparent',
      textTransform: 'uppercase',
      color: 'ink',
      fontSize: 'md',
      fontWeight: 'bold',
      p: 0,
    },
    block: {
      bg: 'transparent',
      color: 'ink',
      borderRadius: 0,
      borderColor: 'line',
      border: '1px solid',
      px: '8',
      _hover: {
        color: 'accent',
        borderColor: 'accent',
      },
    },
  },
  sizes: {
    icon: {
      p: 0,
      h: 10,
      minW: 10,
      fontSize: 'lg',
    },
  },
}
