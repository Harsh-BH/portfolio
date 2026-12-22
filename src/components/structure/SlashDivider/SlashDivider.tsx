import { Box } from '@chakra-ui/react'

export const SlashDivider: React.FC = () => (
  <Box
    h='8'
    borderTop='1px solid'
    borderColor='line'
    sx={{
      backgroundImage:
        'repeating-linear-gradient(135deg, transparent 0 15px, var(--chakra-colors-hair) 15px 16px)',
    }}
  />
)
