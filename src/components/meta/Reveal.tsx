import { chakra } from '@chakra-ui/react'
import { motion, isValidMotionProp } from 'framer-motion'
import { EASE_CURVE } from '../../theme/ease'

const MotionDiv = chakra(motion.div, {
  shouldForwardProp: (prop) => isValidMotionProp(prop) || prop === 'children',
})

type RevealProps = Omit<React.ComponentProps<typeof MotionDiv>, 'transition'>

/** The one entrance used across the site: rise 12px and fade in, once. */
export const Reveal: React.FC<RevealProps> = (props) => (
  <MotionDiv
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '0px 0px -60px 0px' }}
    // @ts-ignore - chakra's CSS `transition` prop shadows framer's in the types
    transition={{ duration: 0.6, ease: EASE_CURVE }}
    {...props}
  />
)
