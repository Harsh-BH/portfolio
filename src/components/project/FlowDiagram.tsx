import { CSSProperties, useEffect, useRef, useState } from 'react'
import { Box, Button, Flex, Text } from '@chakra-ui/react'
import { keyframes } from '@emotion/react'
import { useInView, useReducedMotion } from 'framer-motion'
import type { CaseStudy } from '@data/case-studies'
import { EASE } from '../../theme/ease'
import { StageGlyph } from './StageGlyph'

interface Step {
  at: number
  say?: string
  failed?: boolean
}

type Props = Pick<CaseStudy, 'flow' | 'failure'>

const ROW = '6.5rem'
/** Half a tile: where the rail runs, and where the packet stops. */
const MID = '2rem'

const appear = keyframes`from { opacity: 0 }`
const ring = keyframes`from { opacity: 0.7; transform: none } to { opacity: 0; transform: scale(1.5) }`
const shake = keyframes`20%, 60% { transform: translateX(-4px) } 40%, 80% { transform: translateX(4px) }`
const arc = keyframes`50% { transform: translateY(-3.75rem) }`

/**
 * Stages on a rail. A packet slides behind the tiles, and the stage it enters
 * acts out its job. Loops while on screen (with a pause button); people who ask
 * for reduced motion get the finished drawing and can step through on request.
 */
export const FlowDiagram: React.FC<Props> = ({ flow, failure }) => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const reduceMotion = useReducedMotion()
  const [playing, setPlaying] = useState(false)
  const [failing, setFailing] = useState(false)
  const [index, setIndex] = useState(-1)
  // Remounts the packet and rail so a new lap starts fresh instead of rewinding.
  const [lap, setLap] = useState(0)

  const steps: Step[] =
    failing && failure ? failure.steps : flow.map((_, at) => ({ at }))
  const isLast = index >= steps.length - 1
  const step = steps[index]
  const at = step?.at ?? 0
  const isGoingBack = index > 0 && at < steps[index - 1].at

  const start = (withFailure: boolean) => {
    setFailing(withFailure)
    setIndex(-1)
    setLap((n) => n + 1)
    setPlaying(true)
  }

  useEffect(() => setPlaying(!reduceMotion), [reduceMotion])

  useEffect(() => {
    if (!playing || !inView) return
    if (isLast && (failing || reduceMotion)) {
      setPlaying(false)
      return
    }
    const timer = setTimeout(
      () => {
        if (isLast) setLap((n) => n + 1)
        setIndex(isLast ? -1 : index + 1)
      },
      index < 0 ? 400 : failing ? 2300 : 1900
    )
    return () => clearTimeout(timer)
  }, [playing, inView, index, isLast, failing, reduceMotion])

  return (
    <Box ref={ref}>
      <Box
        pos='relative'
        // Head room for the packet's arc back to an earlier stage.
        pt={{ base: '0', md: failure ? '10' : '0' }}
        style={
          {
            '--at': at,
            '--done': at / (flow.length - 1),
          } as CSSProperties
        }
      >
        <Box pos='relative'>
          <Box
            aria-hidden='true'
            pos='absolute'
            top={MID}
            left={MID}
            w={{ base: '1px', md: `${100 - 100 / flow.length}%` }}
            h={{ base: `calc(${flow.length - 1} * ${ROW})`, md: '1px' }}
            bg='bar'
          >
            <Box
              key={lap}
              pos='absolute'
              top={{ base: '0', md: '-0.5px' }}
              left={{ base: '-0.5px', md: '0' }}
              w={{ base: '2px', md: 'full' }}
              h={{ base: 'full', md: '2px' }}
              bg='accent'
              transformOrigin='top left'
              transform={{
                base: 'scaleY(var(--done))',
                md: 'scaleX(var(--done))',
              }}
              transition='transform 0.9s ease-in-out'
            />
          </Box>

          {index >= 0 &&
            // The packet, then two smaller dots lagging behind as its tail.
            [12, 8, 5].map((size, i) => (
              <Box
                key={`${lap}-${size}`}
                aria-hidden='true'
                pos='absolute'
                boxSize='0'
                top={{ base: `calc(var(--at) * ${ROW} + ${MID})`, md: MID }}
                left={{
                  base: MID,
                  md: `calc(var(--at) * ${100 / flow.length}% + ${MID})`,
                }}
                transition='top 0.9s ease-in-out, left 0.9s ease-in-out'
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <Box
                  boxSize='0'
                  animation={{
                    base: 'none',
                    md: isGoingBack
                      ? `${arc} 0.9s ease-in-out ${i * 60}ms`
                      : 'none',
                  }}
                >
                  <Box
                    boxSize={`${size}px`}
                    m={`${-size / 2}px`}
                    borderRadius='full'
                    bg='accent'
                    opacity={1 - i * 0.3}
                  />
                </Box>
              </Box>
            ))}

          <Flex
            as='ol'
            listStyleType='none'
            direction={{ base: 'column', md: 'row' }}
          >
            {flow.map(({ name, note, glyph }, i) => {
              const isOn = !!step && at === i
              const isFailed = isOn && !!step.failed

              return (
                <Flex
                  as='li'
                  key={name}
                  flex={{ base: 'none', md: '1 1 0' }}
                  minW='0'
                  h={{ base: i < flow.length - 1 ? ROW : 'auto', md: 'auto' }}
                  direction={{ base: 'row', md: 'column' }}
                  columnGap='5'
                  rowGap='4'
                >
                  <Flex
                    style={
                      {
                        '--hot': `var(--chakra-colors-${
                          isFailed ? 'alert' : 'accent'
                        })`,
                      } as CSSProperties
                    }
                    pos='relative'
                    flexShrink={0}
                    boxSize='16'
                    align='center'
                    justify='center'
                    bg='paper'
                    border='1px solid'
                    borderColor={isFailed ? 'alert' : isOn ? 'accent' : 'line'}
                    borderStyle={isFailed ? 'dashed' : 'solid'}
                    transition={`border-color 0.3s ease ${
                      isOn ? '0.5s' : '0s'
                    }`}
                    animation={isFailed ? `${shake} 0.5s ease` : undefined}
                    _after={
                      isOn
                        ? {
                            content: '""',
                            pos: 'absolute',
                            inset: '-1px',
                            border: '1px solid var(--hot)',
                            pointerEvents: 'none',
                            opacity: 0,
                            animation: `${ring} 0.9s ${EASE} 0.55s backwards`,
                          }
                        : undefined
                    }
                  >
                    <Box
                      opacity={isFailed ? 0.35 : 1}
                      transition='opacity 0.3s ease'
                      lineHeight='0'
                    >
                      <StageGlyph kind={glyph} isOn={isOn} />
                    </Box>
                  </Flex>
                  <Box pr={{ base: '0', md: '5' }} pt={{ base: '1', md: '0' }}>
                    <Text fontWeight='semibold' lineHeight='1.3'>
                      {name}
                    </Text>
                    <Text mt='1' fontSize='sm' color='muted'>
                      {note}
                    </Text>
                  </Box>
                </Flex>
              )
            })}
          </Flex>
        </Box>
      </Box>

      <Flex mt='8' gap='5' align='center' wrap='wrap'>
        <Button
          variant='block'
          size='sm'
          px='4'
          minW='5rem'
          onClick={() => {
            if (playing) setPlaying(false)
            else if (isLast) start(false)
            else setPlaying(true)
          }}
        >
          {playing ? 'Pause' : 'Play'}
        </Button>
        {failure && (
          <Button variant='block' size='sm' px='4' onClick={() => start(true)}>
            {failure.label}
          </Button>
        )}
        {failure && (
          <Text
            key={`${lap}-${index}`}
            flex='1 1 18rem'
            minH={{ base: '3rem', md: '1.5rem' }}
            fontSize='sm'
            aria-hidden='true'
            animation={`${appear} 0.4s ease`}
          >
            {step?.say}
          </Text>
        )}
        {failure && (
          <Text srOnly aria-live='polite'>
            {step?.say}
          </Text>
        )}
      </Flex>
    </Box>
  )
}
