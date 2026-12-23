import NextLink from 'next/link'
import { useTranslation } from 'next-i18next'
import { Button, chakra, Flex, Heading, Link, Text } from '@chakra-ui/react'
import { keyframes } from '@emotion/react'
import { usePostHog } from 'posthog-js/react'
import { ButtonArrow, Rainbow } from '@components/meta'
import { config, NAME } from '@config/config'
import { EASE } from '../../../theme/ease'

// CSS rather than framer-motion, so the headline doesn't wait for hydration.
const rise = keyframes`from { transform: translateY(105%); }`
const fade = keyframes`from { opacity: 0; }`

export const Hero: React.FC = () => {
  const { t } = useTranslation('common')
  const posthog = usePostHog()

  return (
    // Short enough that the first project shows below the fold line.
    <Rainbow minH='calc(70vh - var(--chakra-sizes-header-height))'>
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
    </Rainbow>
  )
}
