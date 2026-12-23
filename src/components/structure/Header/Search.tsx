import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'next-i18next'
import NextLink from 'next/link'
import { Box, chakra, IconButton, Text } from '@chakra-ui/react'
import { SearchIcon } from '@chakra-ui/icons'
import { keyframes } from '@emotion/react'
import { config } from '@config/config'
import { caseStudies } from '@data/case-studies'
import { projects } from '@data/projects'
import { sections } from '@data/sections'
import { EASE } from '../../../theme/ease'

const rise = keyframes`from { opacity: 0; transform: translateY(12px); }`

interface Item {
  label: string
  hint: string
  href: string
  /** Extra words to match on. */
  keywords?: string
}

/** Everything worth jumping to. Native <dialog> brings the focus trap and Esc. */
export const Search: React.FC = () => {
  const { t } = useTranslation('common')
  const dialog = useRef<HTMLDialogElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)

  const items: Item[] = [
    ...projects.flatMap(({ id, title, github, homepage, ...project }) => {
      const href = caseStudies[id] ? `/projects/${id}` : homepage || github
      const keywords = [
        ...project.tags,
        ...project.technologies.map(({ name }) => name),
      ].join(' ')
      return href ? [{ label: title, hint: 'Project', href, keywords }] : []
    }),
    ...sections.map(({ id, label }) => ({
      label: t(label),
      hint: 'Section',
      href: `/#${id}`,
    })),
    { label: 'Resume', hint: 'PDF', href: config.resume, keywords: 'cv' },
    {
      label: 'Email',
      hint: config.email_link.replace('mailto:', ''),
      href: config.email_link,
      keywords: 'contact',
    },
    { label: 'GitHub', hint: 'Link', href: config.github },
    { label: 'LinkedIn', hint: 'Link', href: config.linkedin },
  ]
  const words = query.toLowerCase().split(/\s+/)
  const found = items.filter(({ label, hint, keywords = '' }) => {
    const text = `${label} ${hint} ${keywords}`.toLowerCase()
    return words.every((word) => text.includes(word))
  })

  const open = () => {
    setQuery('')
    setActive(0)
    dialog.current?.showModal()
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey))
        return
      event.preventDefault()
      if (dialog.current?.open) dialog.current.close()
      else open()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const moveTo = (index: number) => {
    setActive(index)
    list.current?.children[index]?.scrollIntoView({ block: 'nearest' })
  }

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (!found.length) return
    if (event.key === 'ArrowDown') moveTo((active + 1) % found.length)
    else if (event.key === 'ArrowUp')
      moveTo((active - 1 + found.length) % found.length)
    else if (event.key === 'Enter')
      (list.current?.children[active] as HTMLElement).click()
    else return
    event.preventDefault()
  }

  return (
    <>
      <IconButton
        aria-label={t('search')}
        title={`${t('search')} (Ctrl K)`}
        icon={<SearchIcon boxSize='4' />}
        variant='icon'
        size='icon'
        onClick={open}
      />
      <chakra.dialog
        ref={dialog}
        aria-label={t('search')}
        // Only the backdrop is the dialog itself; the panel fills the rest.
        onClick={(event) =>
          event.target === dialog.current && dialog.current?.close()
        }
        w='calc(100% - 2rem)'
        maxW='36rem'
        mx='auto'
        mt='14vh'
        p='0'
        bg='paper'
        color='ink'
        border='1px solid'
        borderColor='line'
        sx={{
          '&[open]': { animation: `${rise} 0.3s ${EASE}` },
          '&::backdrop': { background: 'rgba(22, 22, 29, 0.45)' },
        }}
      >
        <Box>
          <chakra.input
            role='combobox'
            aria-label={t('search')}
            aria-expanded='true'
            aria-controls='search-results'
            aria-activedescendant={
              found.length ? `search-result-${active}` : undefined
            }
            autoComplete='off'
            spellCheck={false}
            placeholder={t('search-placeholder')}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActive(0)
            }}
            onKeyDown={onKeyDown}
            w='full'
            px='5'
            py='4'
            // 16px or more, or iOS zooms the page in on focus.
            fontSize='lg'
            bg='transparent'
            borderBottom='1px solid'
            borderColor='hair'
            outline='none'
            _placeholder={{ color: 'muted' }}
          />
          <Box
            ref={list}
            id='search-results'
            role='listbox'
            aria-label={t('search')}
            maxH='min(24rem, 50vh)'
            overflowY='auto'
          >
            {found.map(({ label, hint, href }, i) => (
              <chakra.a
                as={
                  href.startsWith('/') && !href.endsWith('.pdf')
                    ? NextLink
                    : 'a'
                }
                key={`${hint}-${label}`}
                id={`search-result-${i}`}
                role='option'
                aria-selected={i === active}
                tabIndex={-1}
                href={href}
                {...(!href.startsWith('/#') &&
                  !href.startsWith('/projects') &&
                  !href.startsWith('mailto:') && {
                    target: '_blank',
                    rel: 'noopener noreferrer',
                  })}
                onPointerMove={() => setActive(i)}
                onClick={() => dialog.current?.close()}
                display='flex'
                justifyContent='space-between'
                gap='4'
                px='5'
                py='3'
                borderLeft='2px solid'
                borderColor={i === active ? 'accent' : 'transparent'}
                bg={i === active ? 'hair' : 'transparent'}
              >
                <Text as='span' fontWeight='semibold'>
                  {label}
                </Text>
                <Text as='span' fontSize='sm' color='muted'>
                  {hint}
                </Text>
              </chakra.a>
            ))}
          </Box>
          {!found.length && (
            <Text role='status' px='5' py='6' color='muted'>
              {t('search-empty')}
            </Text>
          )}
        </Box>
      </chakra.dialog>
    </>
  )
}
