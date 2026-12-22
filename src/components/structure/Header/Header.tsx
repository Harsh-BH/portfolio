import { useTranslation } from 'next-i18next'
import NextLink from 'next/link'
import {
  Box,
  chakra,
  Flex,
  HStack,
  IconButton,
  Link,
  Text,
  useColorMode,
  useDisclosure,
} from '@chakra-ui/react'
import { CloseIcon, HamburgerIcon, MoonIcon, SunIcon } from '@chakra-ui/icons'
import { usePostHog } from 'posthog-js/react'
import { config, NAME } from '@config/config'
import { sections } from '@data/sections'
import { useActiveSection } from '@utils/hooks/use-active-section'
import { Menu } from './Menu'
import { NavItem } from './NavItem'

/** Cross-fades the page where View Transitions exist, switches instantly elsewhere. */
const withFade = (update: () => void) => {
  const doc = document as Document & {
    startViewTransition?: (callback: () => void) => unknown
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!doc.startViewTransition || reduced) return update()
  doc.startViewTransition(update)
}

export const Header: React.FC = () => {
  const { t } = useTranslation('common')
  const { isOpen, onToggle, onClose } = useDisclosure()
  const posthog = usePostHog()
  const { colorMode, toggleColorMode } = useColorMode()
  const activeId = useActiveSection()
  const nextMode = colorMode === 'light' ? 'dark' : 'light'

  return (
    <Box as='header' pos='sticky' zIndex='banner' top='0'>
      <Flex
        pos='relative'
        zIndex='banner'
        align='center'
        justify='space-between'
        h='header.height'
        bg='paper'
        px={{ base: '4', md: '8' }}
        borderBottom='1px solid'
        borderColor='line'
      >
        <HStack spacing='4' align='center'>
          <NextLink href='/' passHref legacyBehavior>
            <chakra.a
              fontFamily='heading'
              fontWeight='bold'
              fontSize={{ base: 'sm', md: 'md' }}
              textTransform='uppercase'
              whiteSpace='nowrap'
              // Hanson sits high in its line box
              pt='1'
            >
              {NAME}
            </chakra.a>
          </NextLink>
          <Text
            // No room beside the full nav until xl
            display={{ base: 'none', md: 'block', lg: 'none', xl: 'block' }}
            fontSize='sm'
            color='muted'
            whiteSpace='nowrap'
          >
            IIT Kharagpur
          </Text>
        </HStack>
        <HStack spacing={{ base: '1', lg: '6' }}>
          <HStack
            as='nav'
            aria-label='Sections'
            spacing='6'
            display={{ base: 'none', lg: 'flex' }}
          >
            {sections.map(({ id, label }) => (
              <NavItem
                key={id}
                id={id}
                label={label}
                isActive={id === activeId}
              />
            ))}
            <Link
              href={config.resume}
              px='3'
              py='1.5'
              border='1px solid'
              borderColor='line'
              fontSize='sm'
              fontWeight='medium'
              transition='color 0.2s ease, border-color 0.2s ease'
              _hover={{ color: 'accent', borderColor: 'accent' }}
              onClick={() =>
                posthog.capture('resume_clicked', { from: 'header' })
              }
              isExternal
            >
              {t('resume')}
            </Link>
          </HStack>
          <IconButton
            aria-label={`Switch to ${nextMode} mode`}
            icon={colorMode === 'light' ? <MoonIcon /> : <SunIcon />}
            variant='icon'
            size='icon'
            onClick={() => {
              withFade(toggleColorMode)
              posthog.capture('color_mode_toggled', { mode: nextMode })
            }}
          />
          <IconButton
            display={{ lg: 'none' }}
            aria-label={t(isOpen ? 'close-menu' : 'open-menu')}
            aria-expanded={isOpen}
            icon={isOpen ? <CloseIcon boxSize='3.5' /> : <HamburgerIcon />}
            variant='icon'
            size='icon'
            onClick={onToggle}
          />
        </HStack>
      </Flex>
      <Menu isOpen={isOpen} onClose={onClose} activeId={activeId} />
    </Box>
  )
}
