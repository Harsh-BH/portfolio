import { useTranslation } from 'next-i18next'
import { Flex, HStack, IconButton, Link, Text } from '@chakra-ui/react'
import { ArrowUpIcon } from '@chakra-ui/icons'
import { usePostHog } from 'posthog-js/react'
import { config } from '@config/config'

const links: { name: string; href: string }[] = [
  { name: 'Email', href: config.email_link },
  { name: 'Resume', href: config.resume },
  { name: 'GitHub', href: config.github },
  { name: 'LinkedIn', href: config.linkedin },
]

export const Footer: React.FC = () => {
  const { t } = useTranslation('common')
  const posthog = usePostHog()

  return (
    <Flex
      as='footer'
      align={{ base: 'flex-start', md: 'center' }}
      justify='space-between'
      direction={{ base: 'column', md: 'row' }}
      gap='8'
      py='12'
      px={{ base: '4', md: '8' }}
      borderTop='1px solid'
      borderColor='line'
      fontSize='sm'
    >
      <Text color='muted'>
        {config.copyright} · {t('made-in-mtl')}
      </Text>
      <HStack spacing={{ base: '5', sm: '8' }}>
        {links.map(({ name, href }) => (
          <Link
            key={name}
            href={href}
            variant='slide'
            fontWeight='semibold'
            onClick={() =>
              posthog.capture('footer_link_clicked', { name, link: href })
            }
            isExternal
          >
            {name}
          </Link>
        ))}
        <IconButton
          aria-label={t('go-to-top')}
          title={t('go-to-top')}
          icon={<ArrowUpIcon />}
          variant='icon'
          size='icon'
          onClick={() => window.scrollTo(0, 0)}
        />
      </HStack>
    </Flex>
  )
}
