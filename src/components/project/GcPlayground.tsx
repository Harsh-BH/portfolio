import { useEffect, useState } from 'react'
import { Box, Button, Flex, Text } from '@chakra-ui/react'
import {
  allocate,
  collect,
  COLS,
  dropRoot,
  type Frame,
  type Heap,
  NURSERY,
  type Policy,
  SIZE,
  startHeap,
} from '@utils/gc-sim'
import { EASE } from '../../theme/ease'

const policies: { id: Policy; name: string }[] = [
  { id: 'mark-sweep', name: 'Mark-sweep' },
  { id: 'mark-compact', name: 'Mark-compact' },
  { id: 'generational', name: 'Generational' },
  { id: 'incremental', name: 'Incremental' },
  { id: 'concurrent', name: 'Concurrent' },
]

const HINT = 'Allocate a few objects, drop some, then collect.'
const ROWS = SIZE / COLS
const percent = (n: number, of: number) => `${(n / of) * 100}%`

const idle = (heap: Heap, say = HINT): Frame => ({
  heap,
  marked: [],
  dying: [],
  paused: false,
  say,
})

export const GcPlayground: React.FC = () => {
  const [policy, setPolicy] = useState<Policy>('mark-sweep')
  const [frames, setFrames] = useState([idle(startHeap('mark-sweep'))])
  const [index, setIndex] = useState(0)

  const { heap, marked, dying, paused, say } = frames[index]
  const isCollecting = index < frames.length - 1

  useEffect(() => {
    if (!isCollecting) return
    const timer = setTimeout(() => setIndex(index + 1), 800)
    return () => clearTimeout(timer)
  }, [isCollecting, index])

  const show = (next: Frame[]) => {
    setFrames(next)
    setIndex(0)
  }
  const drop = (id?: number) =>
    show([
      idle(
        dropRoot(heap, id),
        'Dropped. Whatever only it could reach is garbage now, but nobody knows yet.'
      ),
    ])

  return (
    <Box maxW='46rem'>
      <Flex
        role='group'
        aria-label='Collector policy'
        wrap='wrap'
        gap='2'
        mb='6'
      >
        {policies.map(({ id, name }) => (
          <Button
            key={id}
            variant='block'
            size='sm'
            px='3'
            aria-pressed={id === policy}
            borderColor={id === policy ? 'accent' : 'hair'}
            color={id === policy ? 'accent' : 'ink'}
            onClick={() => {
              setPolicy(id)
              show([idle(startHeap(id))])
            }}
          >
            {name}
          </Button>
        ))}
      </Flex>

      <Box pos='relative' border='1px solid' borderColor='line' p='1.5'>
        <Box pos='relative' w='full' sx={{ aspectRatio: `${COLS} / ${ROWS}` }}>
          {policy === 'generational' && (
            <Box
              aria-hidden='true'
              pos='absolute'
              inset='0 0 auto'
              h={percent(NURSERY / COLS, ROWS)}
              borderBottom='1px dashed'
              borderColor='accent'
            />
          )}
          {heap.cells.map((_, cell) => (
            <Slot key={cell} cell={cell}>
              <Box h='full' border='1px dashed' borderColor='hair' />
            </Slot>
          ))}
          {heap.cells
            .flatMap((id, cell) => (id === null ? [] : [{ id, cell }]))
            // Stable order, so a moved object slides instead of remounting.
            .sort((a, b) => a.id - b.id)
            .map(({ id, cell }) => {
              const isRoot = heap.roots.includes(id)
              const isMarked = marked.includes(id)
              const isDying = dying.includes(id)

              return (
                <Slot key={id} cell={cell}>
                  <Box
                    as={isRoot ? 'button' : 'div'}
                    {...(isRoot && {
                      type: 'button',
                      disabled: isCollecting,
                      'aria-label': `Drop the reference to the object in cell ${
                        cell + 1
                      }`,
                      onClick: () => drop(id),
                    })}
                    display='flex'
                    alignItems='center'
                    justifyContent='center'
                    w='full'
                    h='full'
                    border='1px solid'
                    borderColor={isMarked ? 'accent' : 'ink'}
                    bg={isMarked ? 'accent' : 'paper'}
                    opacity={isDying ? 0 : 1}
                    transform={isDying ? 'scale(0.3)' : 'none'}
                    transition='background-color 0.3s ease, border-color 0.3s ease, opacity 0.5s ease, transform 0.5s ease'
                    cursor={isRoot && !isCollecting ? 'pointer' : 'default'}
                    _hover={
                      isRoot && !isCollecting ? { bg: 'hair' } : undefined
                    }
                  >
                    {isRoot && (
                      <Box
                        boxSize='30%'
                        borderRadius='full'
                        bg={isMarked ? 'paper' : 'ink'}
                      />
                    )}
                  </Box>
                </Slot>
              )
            })}
        </Box>
      </Box>

      <Flex
        mt='3'
        columnGap='5'
        rowGap='1'
        wrap='wrap'
        fontSize='sm'
        color='muted'
      >
        <Text>● held by the program (click to drop)</Text>
        <Text>□ reached through another object</Text>
        <Text>■ marked as alive</Text>
        {policy === 'generational' && <Text>Top row: new objects</Text>}
      </Flex>

      {/* One block per step so far: filled while the program ran. */}
      <Flex mt='6' align='center' gap='4' fontSize='sm'>
        <Text flexShrink={0} w='9.5rem' fontWeight='semibold'>
          Program {paused ? 'stopped' : 'running'}
        </Text>
        <Flex aria-hidden='true' flex='1' gap='2px' h='3'>
          {frames.length > 1 &&
            frames.map((frame, i) => (
              <Box
                key={i}
                flex='1'
                bg={
                  i > index ? 'transparent' : frame.paused ? 'alert' : 'accent'
                }
                border='1px solid'
                borderColor={
                  i > index ? 'hair' : frame.paused ? 'alert' : 'accent'
                }
                // Not by colour alone: stopped steps are also half height.
                h={frame.paused ? '1.5' : '3'}
                alignSelf='flex-end'
              />
            ))}
        </Flex>
      </Flex>

      <Text mt='4' minH='3rem' aria-live='polite'>
        {say}
      </Text>

      <Flex mt='2' gap='3' wrap='wrap'>
        <Button
          variant='block'
          size='sm'
          px='4'
          isDisabled={isCollecting}
          onClick={() => {
            const next = allocate(heap, policy)
            if (next)
              show([idle(next, 'Three new objects, one held by another.')])
            // Out of room: collect on its own, as the real one does.
            else show(collect(heap, policy))
          }}
        >
          Allocate
        </Button>
        <Button
          variant='block'
          size='sm'
          px='4'
          isDisabled={isCollecting || !heap.roots.length}
          onClick={() => drop()}
        >
          Drop a reference
        </Button>
        <Button
          variant='block'
          size='sm'
          px='4'
          isDisabled={isCollecting}
          onClick={() => show(collect(heap, policy))}
        >
          Collect
        </Button>
      </Flex>
      <Text mt='6' fontSize='sm' color='muted' maxW='65ch'>
        A simplified model of the five policies, not the C++ itself. Steps are
        not to scale: the measured pauses are in the chart below.
      </Text>
    </Box>
  )
}

const Slot: React.FC<{ cell: number; children: React.ReactNode }> = ({
  cell,
  children,
}) => (
  <Box
    pos='absolute'
    w={percent(1, COLS)}
    h={percent(1, ROWS)}
    p={{ base: '2px', md: '1' }}
    transition={`left 0.6s ${EASE}, top 0.6s ${EASE}`}
    // Inline, so 40 positions don't become 40 generated classes.
    style={{
      left: percent(cell % COLS, COLS),
      top: percent(Math.floor(cell / COLS), ROWS),
    }}
  >
    {children}
  </Box>
)
