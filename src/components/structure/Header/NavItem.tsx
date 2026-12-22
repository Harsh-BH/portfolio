import { useTranslation } from 'next-i18next'
import NextLink from 'next/link'
import { chakra } from '@chakra-ui/react'
import type { sections } from '@data/sections'
import { EASE } from '../../../theme/ease'

type Section = (typeof sections)[number]

export interface NavItemProps {
  id: Section['id']
  label: Section['label']
  isActive: boolean
  onClick?: () => void
}

export const NavItem: React.FC<NavItemProps> = ({
  id,
  label,
  isActive,
  onClick,
}) => {
  const { t } = useTranslation('common')

  return (
    <NextLink href={`/#${id}`} passHref legacyBehavior>
      <chakra.a
        pos='relative'
        py='2'
        fontSize={{ base: 'lg', lg: 'sm' }}
        fontWeight='medium'
        alignSelf='flex-start'
        color={isActive ? 'ink' : 'muted'}
        aria-current={isActive ? 'location' : undefined}
        transition='color 0.2s ease'
        _hover={{ color: 'ink' }}
        _after={{
          content: '""',
          pos: 'absolute',
          left: 0,
          right: 0,
          bottom: '1',
          h: '1px',
          bg: 'accent',
          transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
          transformOrigin: 'left',
          transition: `transform 0.4s ${EASE}`,
        }}
        onClick={onClick}
      >
        {t(label)}
      </chakra.a>
    </NextLink>
  )
}
