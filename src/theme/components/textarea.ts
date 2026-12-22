import type { ComponentSingleStyleConfig } from '@chakra-ui/react'

export const Textarea: ComponentSingleStyleConfig = {
  variants: {
    primary: {
      bg: 'paper',
      borderRadius: 0,
      border: '1px solid',
      borderColor: 'line',
      _disabled: {
        opacity: 0.5,
        cursor: 'not-allowed',
      },
    },
  },
  defaultProps: {
    variant: 'primary',
  },
}
