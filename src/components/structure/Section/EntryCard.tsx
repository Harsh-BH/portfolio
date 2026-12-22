import {
  Box,
  Flex,
  Heading,
  LinkBox,
  LinkOverlay,
  Text,
  useStyleConfig,
} from '@chakra-ui/react'
import NextImage from 'next/image'
import { Reveal } from '@components/meta'
import type { Image } from '@utils/types'

interface EntryCardProps {
  title: string
  href?: string
  period: string
  label?: string
  description: string
  topics: string[]
  /** Cards with a picture take the full row. */
  image?: Image
}

/** Shared by competitions and white papers. */
export const EntryCard: React.FC<EntryCardProps> = ({
  title,
  href,
  period,
  label,
  description,
  topics,
  image,
}) => {
  const overlay = useStyleConfig('Link', { variant: 'overlay' })

  return (
    <Reveal h='full' gridColumn={image ? { md: 'span 2' } : undefined}>
      <LinkBox
        as='article'
        role='group'
        display='flex'
        flexDir={{ base: 'column', md: 'row' }}
        h='full'
        border='1px solid'
        borderColor='hair'
        transition='border-color 0.3s ease'
        _hover={href ? { borderColor: 'line' } : undefined}
      >
        <Flex flex='1' direction='column' p='6'>
          <Flex justify='space-between' gap='4' fontSize='sm' color='muted'>
            {label && <Text>{label}</Text>}
            <Text flexShrink={0}>{period}</Text>
          </Flex>
          <Heading as='h3' variant='entry' fontSize='lg' mt='4'>
            {href ? (
              <LinkOverlay href={href} isExternal sx={overlay}>
                {title}
              </LinkOverlay>
            ) : (
              title
            )}
          </Heading>
          <Text mt='3' flex='1' color='muted'>
            {description}
          </Text>
          <Text mt='6' fontSize='sm'>
            {topics.join(' · ')}
          </Text>
        </Flex>
        {image && (
          <Box
            pos='relative'
            flex={{ md: '1' }}
            minH='56'
            overflow='hidden'
            borderStyle='solid'
            borderColor='hair'
            borderLeftWidth={{ base: '0', md: '1px' }}
            borderTopWidth={{ base: '1px', md: '0' }}
          >
            <NextImage
              src={image.src}
              alt=''
              fill
              draggable='false'
              style={{ objectFit: 'cover', objectPosition: 'top left' }}
              sizes='(max-width: 48em) 100vw, 33vw'
            />
          </Box>
        )}
      </LinkBox>
    </Reveal>
  )
}
