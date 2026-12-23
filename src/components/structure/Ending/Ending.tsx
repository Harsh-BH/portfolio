import { useTranslation } from 'next-i18next'
import { Heading, Link, Text } from '@chakra-ui/react'
import { usePostHog } from 'posthog-js/react'
import { Rainbow, Reveal } from '@components/meta'
import { config } from '@config/config'

export const Ending: React.FC = () => {
  const { t } = useTranslation('common')
  const posthog = usePostHog()

  return (
    <Rainbow as='section' minH='60vh' borderTop='1px solid' borderColor='line'>
      <Reveal>
        <Heading
          as='h2'
          variant='hero'
          color='black'
          fontSize='clamp(2.25rem, 9.5vw, 7.5rem)'
          lineHeight='1'
        >
          {t('ending-title')}
        </Heading>
        <Text mt='8' fontSize={{ base: 'lg', md: '2xl' }} fontWeight='medium'>
          <Link
            href={config.email_link}
            variant='slide'
            onClick={() => posthog.capture('ending_email_clicked')}
          >
            {config.email_link.replace('mailto:', '')}
          </Link>
        </Text>
      </Reveal>
    </Rainbow>
  )
}
