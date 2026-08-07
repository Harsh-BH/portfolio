import { createElement } from 'react'
import { useTranslation } from 'next-i18next'
import {
  Flex,
  Heading,
  HStack,
  Link,
  Tag,
  Text,
  Tooltip,
  Wrap,
  WrapItem,
  useColorModeValue,
} from '@chakra-ui/react'
import { IconContext } from 'react-icons'
import { usePostHog } from 'posthog-js/react'
import type { Project } from '@utils/types'

export const ProjectCard: React.FC<Project> = ({
  title,
  description,
  homepage,
  github,
  technologies,
  tags,
}) => {
  const { t, i18n } = useTranslation('common')
  const posthog = usePostHog()
  const borderColor = useColorModeValue('black', 'white')
  const shadowColor = useColorModeValue('#000000', '#FFFFFF')

  return (
    <Flex
      h='full'
      p='4'
      flexDir='column'
      borderColor={borderColor}
      border='1px solid'
      shadow={`8px 8px 0px 0px ${shadowColor}`}
      transition='all 0.1s ease-in-out'
      _hover={{ shadow: 'none', transform: 'translate(8px, 8px)' }}
    >
      <Heading as='h3' size='md'>
        {title}
      </Heading>

      <Wrap mt='3' spacing='2'>
        {tags.map((tag) => (
          <WrapItem key={tag.label}>
            <Tag
              variant='subtle'
              colorScheme={tag.colorScheme}
              borderRadius='full'
              size='sm'
            >
              {tag.label}
            </Tag>
          </WrapItem>
        ))}
      </Wrap>

      <Text flex='1' mt='4' fontSize='sm'>
        {description[i18n.language as keyof typeof description] ??
          description.en}
      </Text>

      <HStack mt='6' spacing='3'>
        {technologies.map((tech) => (
          <Tooltip
            key={tech.name}
            aria-label={tech.name}
            label={tech.name}
            openDelay={200}
            shouldWrapChildren
          >
            <IconContext.Provider
              value={{ size: '20px', color: tech.color }}
            >
              {/* @ts-ignore - react-icons IconType vs React 18 element types */}
              {createElement(tech.icon)}
            </IconContext.Provider>
          </Tooltip>
        ))}
      </HStack>

      <HStack mt='4' spacing='4'>
        {homepage && (
          <Link
            href={homepage}
            variant='projectLink'
            fontSize='sm'
            onClick={() =>
              posthog.capture('project_link_clicked', {
                type: 'website',
                title,
              })
            }
            isExternal
          >
            {t('website')}
          </Link>
        )}
        {github && (
          <Link
            href={github}
            variant='projectLink'
            fontSize='sm'
            onClick={() =>
              posthog.capture('project_link_clicked', { type: 'github', title })
            }
            isExternal
          >
            Github
          </Link>
        )}
      </HStack>
    </Flex>
  )
}
