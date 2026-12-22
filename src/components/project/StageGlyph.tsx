import { chakra } from '@chakra-ui/react'
import { keyframes } from '@emotion/react'
import type { CSSProperties } from 'react'
import { EASE } from '../../theme/ease'

/**
 * A small line drawing per kind of stage. At rest it is complete; while its
 * stage is active (`isOn`) the parts marked with a class act out what it does.
 */
const draw = keyframes`from { stroke-dashoffset: 1 } to { stroke-dashoffset: 0 }`
const pop = keyframes`from { opacity: 0; transform: scale(0.2) } to { opacity: 1; transform: none }`
const move = keyframes`from { opacity: 0; transform: translate(var(--x, 0), var(--y, 0)) } to { opacity: 1; transform: none }`
const grow = keyframes`from { transform: scaleY(0) } to { transform: none }`
const gone = keyframes`0%, 30% { opacity: 1; transform: none } 100% { opacity: 0; transform: scale(0.2) }`
const turn = keyframes`from { transform: rotate(var(--from, -360deg)) } to { transform: none }`
const blink = keyframes`50% { opacity: 0 }`

const run = (name: string, duration = '0.5s') =>
  `${name} ${duration} ${EASE} var(--d, 0ms) both`

const styles = {
  '.h': { stroke: 'var(--hot)' },
  '.f': { stroke: 'var(--hot)', fill: 'var(--hot)' },
  '.pop, .grow, .gone': { transformBox: 'fill-box', transformOrigin: 'center' },
  '.grow': { transformOrigin: 'bottom' },
  '.gone': { opacity: 0 },
  '&[data-on] .draw': { strokeDasharray: 1, animation: run(draw, '0.7s') },
  '&[data-on] .pop': { animation: run(pop) },
  '&[data-on] .move': { animation: run(move, '0.7s') },
  '&[data-on] .grow': { animation: run(grow, '0.7s') },
  '&[data-on] .gone': { animation: run(gone, '0.8s') },
  '&[data-on] .turn': { animation: run(turn, '1s') },
  '&[data-on] .blink': { animation: `${blink} 0.6s step-end 0.6s 2` },
}

/** Start `i` beats after the packet has arrived, optionally offset by x/y. */
const at = (i: number, vars: Record<string, string> = {}) =>
  ({ '--d': `${550 + i * 110}ms`, ...vars } as CSSProperties)

const range = (n: number) => Array.from({ length: n }, (_, i) => i)

const cell = (i: number, cols: number) => ({
  x: 9 + (i % cols) * 11,
  y: 9 + Math.floor(i / cols) * 11,
  width: 8,
  height: 8,
})

const glyphs = {
  /** Lines get written. */
  doc: (
    <>
      <path d='M12 6h17l7 7v29H12z' />
      {[18, 24, 30, 36].map((y, i) => (
        <path
          key={y}
          className='h draw'
          pathLength={1}
          style={at(i)}
          d={`M17 ${y}h${i % 2 ? 10 : 14}`}
        />
      ))}
    </>
  ),
  /** A verdict is reached. */
  check: (
    <>
      <circle cx='24' cy='24' r='17' />
      <path
        className='h draw'
        pathLength={1}
        style={at(1)}
        strokeWidth='2.5'
        d='M16 25l6 6 11-13'
      />
    </>
  ),
  /** Two rows land in one store. */
  database: (
    <>
      <path d='M9 12v24c0 7 30 7 30 0V12' />
      <ellipse cx='24' cy='12' rx='15' ry='5' />
      {[20, 28].map((y, i) => (
        <path
          key={y}
          className='h move'
          style={at(i * 2, { '--y': '-22px' })}
          strokeWidth='2'
          d={`M9 ${y}c0 7 30 7 30 0`}
        />
      ))}
    </>
  ),
  /** Messages line up in order. */
  queue: (
    <>
      <path d='M5 15h38M5 33h38' />
      {[35, 24, 13].map((x, i) => (
        <rect
          key={x}
          className='f move'
          style={at(i * 2, { '--x': '-30px' })}
          x={x - 3.5}
          y='20.5'
          width='7'
          height='7'
        />
      ))}
    </>
  ),
  /** The lease clock runs. */
  lease: (
    <>
      <circle cx='24' cy='26' r='16' />
      <path d='M20 5h8M24 5v5' />
      <g className='turn' style={{ ...at(0), transformOrigin: '24px 26px' }}>
        <path className='h' strokeWidth='2.5' d='M24 26V15' />
      </g>
      <circle className='f' cx='24' cy='26' r='1.5' />
    </>
  ),
  /** Walls close around a program. */
  sandbox: (
    <>
      <rect className='pop' style={at(2)} x='4' y='4' width='40' height='40' />
      <rect className='pop' style={at(1)} x='9' y='9' width='30' height='30' />
      <path className='h' strokeWidth='2' d='M17 19l5 5-5 5' />
      <path className='h blink' strokeWidth='2' d='M25 30h7' />
    </>
  ),
  /** Cells handed out one after the next. */
  alloc: (
    <>
      {range(9).map((i) => (
        <rect key={i} {...cell(i, 3)} />
      ))}
      {range(5).map((i) => (
        <rect key={i} className='f pop' style={at(i)} {...cell(i, 3)} />
      ))}
    </>
  ),
  /** One entry fans out to what it points at. */
  tree: (
    <>
      <rect className='f' x='6' y='19' width='10' height='10' />
      {[10, 24, 38].map((y, i) => (
        <g key={y}>
          <path
            className='h draw'
            pathLength={1}
            style={at(i)}
            d={`M16 24L33 ${y}`}
          />
          <rect
            className='pop'
            style={at(i + 2)}
            x='33'
            y={y - 4}
            width='8'
            height='8'
          />
        </g>
      ))}
    </>
  ),
  /** A pointer passes the gate and is noted down. */
  barrier: (
    <>
      <path d='M24 5v12M24 31v12' />
      <path
        className='h draw'
        pathLength={1}
        style={at(0)}
        strokeWidth='2'
        d='M6 24h34M34 18l6 6-6 6'
      />
      <circle className='f pop' style={at(4)} cx='24' cy='24' r='4' />
    </>
  ),
  /** Reached nodes fill in, outward from the root. */
  graph: (
    <>
      {['M24 10L12 25', 'M24 10L36 25', 'M12 25L18 39', 'M36 25L30 39'].map(
        (d, i) => (
          <path key={d} className='draw' pathLength={1} style={at(i)} d={d} />
        )
      )}
      {[
        [24, 10],
        [12, 25],
        [36, 25],
        [18, 39],
        [30, 39],
      ].map(([cx, cy], i) => (
        <g key={cx}>
          <circle cx={cx} cy={cy} r='4.5' fill='var(--chakra-colors-paper)' />
          {i < 4 && (
            <circle
              className='f pop'
              style={at(i * 1.5)}
              cx={cx}
              cy={cy}
              r='4.5'
            />
          )}
        </g>
      ))}
    </>
  ),
  /** Dead cells are cleared, live ones stay. */
  sweep: (
    <>
      {range(9).map((i) => {
        const isLive = [0, 4, 5].includes(i)
        return isLive ? (
          <rect key={i} className='f' {...cell(i, 3)} />
        ) : (
          <g key={i}>
            <rect {...cell(i, 3)} strokeDasharray='2 2' />
            <rect
              className='gone'
              style={at(i / 2)}
              fill='currentColor'
              {...cell(i, 3)}
            />
          </g>
        )
      })}
    </>
  ),
  /** Pieces stack until the box is full. */
  pack: (
    <>
      <path d='M8 8v33h32V8' />
      {[
        [11, 29, 14, 9],
        [28, 29, 9, 9],
        [11, 17, 9, 9],
        [23, 17, 14, 9],
      ].map(([x, y, width, height], i) => (
        <rect
          key={`${x}-${y}`}
          className='f move'
          style={at(i * 1.5, { '--y': '-24px' })}
          {...{ x, y, width, height }}
        />
      ))}
    </>
  ),
  /** A signal crosses the layers. */
  network: (
    <>
      <path d='M10 14L24 24L10 34M38 14L24 24L38 34M10 14L24 9L38 14M10 34L24 39L38 34' />
      {[
        [10, 14, 0],
        [10, 34, 0],
        [24, 9, 2],
        [24, 24, 2],
        [24, 39, 2],
        [38, 14, 4],
        [38, 34, 4],
      ].map(([cx, cy, beat]) => (
        <circle
          key={`${cx}-${cy}`}
          className='f pop'
          style={at(beat)}
          cx={cx}
          cy={cy}
          r='3.5'
        />
      ))}
    </>
  ),
  /** A flag goes up. */
  flag: (
    <>
      <path d='M13 5v38M8 43h10' />
      <path
        className='f move'
        style={at(1, { '--y': '20px' })}
        d='M13 8h23l-6 7 6 7H13z'
      />
    </>
  ),
  /** Results grow to their height. */
  bars: (
    <>
      <path d='M6 42h36' />
      {[12, 20, 31].map((height, i) => (
        <rect
          key={height}
          className={i === 2 ? 'f grow' : 'grow'}
          style={at(i)}
          x={9 + i * 11}
          y={42 - height}
          width='8'
          height={height}
        />
      ))}
    </>
  ),
  /** The search radius widens and finds its neighbours. */
  search: (
    <>
      <circle
        className='pop'
        style={at(0)}
        cx='24'
        cy='24'
        r='18'
        strokeDasharray='3 3'
      />
      <circle className='f' cx='24' cy='24' r='3.5' />
      {[
        [15, 18],
        [31, 15],
        [30, 34],
      ].map(([cx, cy], i) => (
        <circle
          key={cx}
          className='h pop'
          style={at(i + 2)}
          cx={cx}
          cy={cy}
          r='3'
        />
      ))}
    </>
  ),
  /** Loose episodes gather into one fact. */
  cluster: (
    <>
      <circle cx='24' cy='24' r='17' strokeDasharray='3 3' />
      {[
        [19, 20, '-16px', '-14px'],
        [29, 20, '16px', '-14px'],
        [19, 29, '-16px', '14px'],
        [29, 29, '16px', '14px'],
      ].map(([cx, cy, x, y], i) => (
        <circle
          key={`${cx}-${cy}`}
          className='f move'
          style={at(i / 2, { '--x': `${x}`, '--y': `${y}` })}
          cx={cx}
          cy={cy}
          r='4'
        />
      ))}
    </>
  ),
  /** Four designs side by side. */
  variants: (
    <>
      {[
        [6, 6],
        [26, 6],
        [6, 26],
        [26, 26],
      ].map(([x, y], i) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width='16' height='16' />
          <rect
            className='f pop'
            style={at(i)}
            x={x + 3}
            y={y + 3}
            width={[10, 7, 3, 10][i]}
            height={[10, 10, 10, 4][i]}
          />
        </g>
      ))}
    </>
  ),
  /** The needle climbs to the limit. */
  gauge: (
    <>
      <path d='M7 34a17 17 0 0 1 34 0' />
      <path className='h' strokeWidth='3' d='M36 22a17 17 0 0 1 5 12' />
      <g
        className='turn'
        style={{
          ...at(0, { '--from': '-130deg' }),
          transformOrigin: '24px 34px',
        }}
      >
        <path className='h' strokeWidth='2' d='M24 34l11-7' />
      </g>
      <circle className='f' cx='24' cy='34' r='2' />
    </>
  ),
}

export type Glyph = keyof typeof glyphs

export const StageGlyph: React.FC<{ kind: Glyph; isOn: boolean }> = ({
  kind,
  isOn,
}) => (
  <chakra.svg
    aria-hidden='true'
    viewBox='0 0 48 48'
    boxSize='12'
    overflow='hidden'
    fill='none'
    stroke='currentColor'
    strokeWidth='1.25'
    strokeLinecap='round'
    strokeLinejoin='round'
    data-on={isOn || undefined}
    sx={styles}
  >
    {glyphs[kind]}
  </chakra.svg>
)
