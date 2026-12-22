import { Stack } from '@chakra-ui/react'
import { AnimatePresence, motion } from 'framer-motion'
import { sections } from '@data/sections'
import { EASE_CURVE } from '../../../theme/ease'
import { NavItem } from './NavItem'

const MotionStack = motion(Stack)

interface MenuProps {
  isOpen: boolean
  onClose: () => void
  activeId: string | null
}

/** Small screens only; from `lg` up the links sit in the header itself. */
export const Menu: React.FC<MenuProps> = ({ isOpen, onClose, activeId }) => (
  <AnimatePresence initial={false}>
    {isOpen && (
      <MotionStack
        key='header-menu'
        as='nav'
        aria-label='Sections'
        display={{ base: 'flex', lg: 'none' }}
        pos='absolute'
        top='var(--chakra-sizes-header-height)'
        left='0'
        right='0'
        py='6'
        px={{ base: '4', md: '8' }}
        spacing='1'
        bg='paper'
        borderBottom='1px solid'
        borderColor='line'
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.3, ease: EASE_CURVE }}
      >
        {sections.map(({ id, label }) => (
          <NavItem
            key={id}
            id={id}
            label={label}
            isActive={id === activeId}
            onClick={onClose}
          />
        ))}
      </MotionStack>
    )}
  </AnimatePresence>
)
