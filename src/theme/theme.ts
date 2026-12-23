import { extendTheme } from '@chakra-ui/react'
import { EASE } from './ease'
import { Button, Heading, Input, Link, Textarea } from './components'

export const theme = extendTheme({
  colors: {
    black: '#16161D',
  },
  // The whole palette. Components use these names and never a raw colour, which
  // is what keeps dark mode from drifting.
  semanticTokens: {
    colors: {
      paper: { default: '#FBFBFA', _dark: '#131317' },
      ink: { default: '#16161D', _dark: '#ECECEA' },
      muted: { default: '#5E5E68', _dark: '#A3A3AC' },
      line: { default: '#16161D', _dark: 'rgba(255, 255, 255, 0.3)' },
      hair: {
        default: 'rgba(22, 22, 29, 0.16)',
        _dark: 'rgba(255, 255, 255, 0.14)',
      },
      /** Neutral chart bars and faint drawing lines; 3:1 on paper. */
      bar: { default: '#8A8A95', _dark: '#73737E' },
      alert: { default: '#C53030', _dark: '#FC8181' },
      accent: { default: '#6B46C1', _dark: '#B9A3F5' },
    },
  },
  styles: {
    global: {
      html: {
        scrollBehavior: 'smooth',
      },
      body: {
        bg: 'paper',
        color: 'ink',
      },
      '::selection': {
        background: 'accent',
        color: 'paper',
      },
      // Theme cross-fade and title glide, see utils/view-transition
      '::view-transition-old(root), ::view-transition-new(root)': {
        animationDuration: '0.35s',
      },
      '::view-transition-group(project-title)': {
        animationDuration: '0.6s',
        animationTimingFunction: EASE,
      },
      '::view-transition-group(header)': { zIndex: 1 },
      '@media (prefers-reduced-motion: reduce)': {
        html: { scrollBehavior: 'auto' },
        '*, *::before, *::after': {
          animation: 'none !important',
          transition: 'none !important',
        },
      },
    },
  },
  fonts: {
    heading: 'Hanson, sans-serif',
    body: 'Manrope Variable, sans-serif',
  },
  sizes: {
    header: {
      height: '4.5rem',
    },
  },
  components: {
    Button,
    Heading,
    Input,
    Link,
    Textarea,
  },
})
