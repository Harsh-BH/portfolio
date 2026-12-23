import { Box, Flex, type FlexProps } from '@chakra-ui/react'
import { keyframes } from '@emotion/react'

const fade = keyframes`from { opacity: 0; }`

// Two stacked gradients; fading the top one in and out shifts the colours.
const GRADIENTS = [
  'linear-gradient(80deg, #ddcbf8 0%, #eaed9e 100%)',
  'linear-gradient(120deg, #ddfffc 0%, #C79DEE 100%)',
]

/** The pastel panel that opens and closes the page. */
export const Rainbow: React.FC<FlexProps> = ({ children, ...props }) => (
  <Flex
    pos='relative'
    overflow='hidden'
    direction='column'
    justify='center'
    px={{ base: '4', md: '8' }}
    py='16'
    bgImage={GRADIENTS[0]}
    // The gradient is light in both themes, so the text stays dark in both.
    color='black'
    {...props}
  >
    <Box
      aria-hidden='true'
      pos='absolute'
      inset='0'
      bgImage={GRADIENTS[1]}
      animation={`${fade} 1.75s ease-in-out infinite alternate`}
    />
    <Box pos='relative'>{children}</Box>
  </Flex>
)
