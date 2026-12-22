import NextLink from 'next/link'
import { useTranslation } from 'next-i18next'
import {
  Box,
  Button,
  chakra,
  Flex,
  Heading,
  Link,
  Text,
} from '@chakra-ui/react'
import { keyframes } from '@emotion/react'
import { usePostHog } from 'posthog-js/react'
import { ButtonArrow } from '@components/meta'
import { config, NAME } from '@config/config'
import { EASE } from '../../../theme/ease'

// CSS rather than framer-motion, so the headline doesn't wait for hydration.
const rise = keyframes`from { transform: translateY(105%); }`
const fade = keyframes`from { opacity: 0; }`

// Two stacked gradients; fading the top one in and out shifts the colours.
const GRADIENTS = [
  'linear-gradient(80deg, #ddcbf8 0%, #eaed9e 100%)',
  'linear-gradient(120deg, #ddfffc 0%, #C79DEE 100%)',
]

export const Hero: React.FC = () => {
  const { t } = useTranslation('common')
  const posthog = usePostHog()

  return (
    <Flex
      pos='relative'
      overflow='hidden'
      minH='calc(94vh - var(--chakra-sizes-header-height))'
      px={{ base: '4', md: '8' }}
      py='16'
      direction='column'
      justify='center'
      bgImage={GRADIENTS[0]}
      // The gradient is light in both themes, so the text stays dark in both.
      color='black'
    >
      <Box
        aria-hidden='true'
        pos='absolute'
        inset='0'
        bgImage={GRADIENTS[1]}
        animation={`${fade} 1.75s ease-in-out infinite alternate`}
      />
      <Box pos='relative'>
        <Text
          color='blackAlpha.800'
          fontWeight='medium'
          animation={`${fade} 0.8s ease both`}
        >
          <chakra.span color='black'>{NAME}</chakra.span>
          <chakra.span mx='2'>{'//'}</chakra.span>
          {t('developer')}
          <chakra.span display='block' mt='1'>
            {t('incoming')}
          </chakra.span>
        </Text>
        <Heading as='h1' variant='hero' size='hero' mt='6' color='black'>
          {t('hero-title')
            .split('\n')
            .map((line, i) => (
              <chakra.span
                key={line}
                display='block'
                overflow='hidden'
                pb='0.08em'
              >
                <chakra.span
                  display='block'
                  animation={`${rise} 0.9s ${EASE} ${0.1 + i * 0.1}s both`}
                >
                  {line}{' '}
                </chakra.span>
              </chakra.span>
            ))}
        </Heading>
        <Flex
          mt='10'
          columnGap='10'
          rowGap='4'
          align='center'
          wrap='wrap'
          animation={`${fade} 0.8s ease 0.6s both`}
        >
          <NextLink href='/#projects' passHref legacyBehavior>
            <Button
              as='a'
              variant='secondary'
              color='black'
              sx={{ '&:hover svg': { transform: 'scaleX(1.15)' } }}
              onClick={() => posthog.capture('hero_button_clicked')}
            >
              <chakra.span mr='4'>{t('hero-cta')}</chakra.span>
              <ButtonArrow
                transformOrigin='left'
                transition={`transform 0.4s ${EASE}`}
              />
            </Button>
          </NextLink>
          <Link
            href={config.resume}
            variant='slide'
            fontWeight='bold'
            textTransform='uppercase'
            onClick={() => posthog.capture('resume_clicked', { from: 'hero' })}
            isExternal
          >
            {t('resume')}
          </Link>
        </Flex>
      </Box>
    </Flex>
  )
}
