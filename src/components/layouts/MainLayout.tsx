import type { ReactNode } from 'react'
import { Box, type BoxProps, Flex, Container } from '@chakra-ui/react'
import { Footer, Header } from '@components/structure'

interface MainLayoutProps extends BoxProps {
  children: ReactNode
}

export const MainLayout: React.FC<MainLayoutProps> = ({
  children,
  ...props
}) => (
  <Container maxW='container.xl' px={{ base: '0', sm: '4' }}>
    <Flex
      minH='100vh'
      direction='column'
      borderStyle='solid'
      borderColor='line'
      borderLeftWidth={{ base: '0', sm: '1px' }}
      borderRightWidth={{ base: '0', sm: '1px' }}
    >
      <Header />
      <Box as='main' flex={1} {...props}>
        {children}
      </Box>
      <Footer />
    </Flex>
  </Container>
)
