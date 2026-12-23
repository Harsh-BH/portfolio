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
  label: string
  description: string
  topics: string[]
  /** A headline number; makes the tile two columns wide. */
  stat?: { value: string; label: string }
  /** A picture; makes the tile two columns wide and two rows tall. */
  image?: Image
}

/** One tile in the competitions and papers grid. */
export const EntryCard: React.FC<EntryCardProps> = ({
  title,
  href,
  period,
  label,
  description,
  topics,
  stat,
  image,
}) => {
  const overlay = useStyleConfig('Link', { variant: 'overlay' })
  const isLarge = !!(stat || image)

  return (
    <Reveal
      h='full'
      gridColumn={isLarge ? { md: 'span 2' } : undefined}
      gridRow={image ? { xl: 'span 2' } : undefined}
    >
      <LinkBox
        as='article'
        role='group'
        display='flex'
        flexDir='column'
        h='full'
        border='1px solid'
        borderColor='hair'
        transition='border-color 0.3s ease'
        _hover={href ? { borderColor: 'line' } : undefined}
      >
        <Flex
          flex={image ? 'none' : '1'}
          direction='column'
          p={isLarge ? '6' : '5'}
        >
          <Flex
            justify='space-between'
            wrap='wrap'
            columnGap='4'
            fontSize='sm'
            color='muted'
          >
            <Text>{label}</Text>
            <Text>{period}</Text>
          </Flex>
          {stat && (
            <Box mt='6'>
              <Text
                fontSize={{ base: '3xl', md: '5xl' }}
                fontWeight='semibold'
                letterSpacing='-0.03em'
                lineHeight='1'
              >
                {stat.value}
              </Text>
              <Text mt='2' fontSize='sm' color='muted'>
                {stat.label}
              </Text>
            </Box>
          )}
          <Heading
            as='h3'
            variant='entry'
            fontSize={isLarge ? 'xl' : 'md'}
            mt='5'
          >
            {href ? (
              <LinkOverlay href={href} isExternal sx={overlay}>
                {title}
              </LinkOverlay>
            ) : (
              title
            )}
          </Heading>
          <Text mt='3' flex='1' color='muted' fontSize={isLarge ? 'md' : 'sm'}>
            {description}
          </Text>
          <Text mt='5' fontSize='sm'>
            {topics.join(' · ')}
          </Text>
        </Flex>
        {image && (
          <Box
            pos='relative'
            flex='1'
            minH='60'
            overflow='hidden'
            borderTop='1px solid'
            borderColor='hair'
          >
            <NextImage
              src={image.src}
              alt=''
              fill
              draggable='false'
              style={{ objectFit: 'cover', objectPosition: 'top' }}
              sizes='(max-width: 80em) 100vw, 40rem'
            />
          </Box>
        )}
      </LinkBox>
    </Reveal>
  )
}
