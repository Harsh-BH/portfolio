import type { ReactNode } from 'react'
import { Box, chakra } from '@chakra-ui/react'
import { EASE } from '../../theme/ease'

interface DisclosureProps {
  summary: ReactNode
  defaultOpen?: boolean
  children: ReactNode
}

/**
 * Native <details> with a plus that turns into a cross. Browsers that support
 * ::details-content also animate the height; the rest just open.
 */
export const Disclosure: React.FC<DisclosureProps> = ({
  summary,
  defaultOpen,
  children,
}) => (
  <chakra.details
    open={defaultOpen}
    sx={{
      interpolateSize: 'allow-keywords',
      '&::details-content': {
        blockSize: 0,
        overflow: 'clip',
        transition: `block-size 0.4s ${EASE}, content-visibility 0.4s allow-discrete`,
      },
      '&[open]::details-content': { blockSize: 'auto' },
      '&[open] > summary > .plus': { transform: 'rotate(45deg)' },
    }}
  >
    <chakra.summary
      display='flex'
      alignItems='center'
      gap='4'
      cursor='pointer'
      listStyleType='none'
      transition='color 0.2s ease'
      _hover={{ color: 'accent' }}
      sx={{ '&::-webkit-details-marker': { display: 'none' } }}
    >
      {summary}
      <Box
        as='span'
        className='plus'
        aria-hidden='true'
        flexShrink={0}
        pos='relative'
        boxSize='3'
        transition={`transform 0.35s ${EASE}`}
        _before={{
          content: '""',
          pos: 'absolute',
          inset: '50% 0 auto',
          h: '1px',
          bg: 'currentColor',
        }}
        _after={{
          content: '""',
          pos: 'absolute',
          inset: '0 auto 0 50%',
          w: '1px',
          bg: 'currentColor',
        }}
      />
    </chakra.summary>
    {children}
  </chakra.details>
)
