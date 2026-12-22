import type { ComponentSingleStyleConfig } from '@chakra-ui/react'
import { EASE } from '../ease'

/** A solid underline that slides in from the left on hover. */
const slide = {
  backgroundImage: 'linear-gradient(currentColor, currentColor)',
  backgroundRepeat: 'no-repeat',
  backgroundPosition: '0 100%',
  backgroundSize: '0% 1px',
  transition: `background-size 0.35s ${EASE}, color 0.2s ease`,
  _hover: { textDecoration: 'none', backgroundSize: '100% 1px' },
}

export const Link: ComponentSingleStyleConfig = {
  variants: {
    slide: { ...slide, pb: '2px' },
    /** Same, for cards and rows whose whole surface is the link. */
    overlay: { ...slide, _groupHover: { backgroundSize: '100% 1px' } },
  },
}
