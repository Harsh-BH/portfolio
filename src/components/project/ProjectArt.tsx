import { chakra } from '@chakra-ui/react'

/** Line drawings, one per featured project. Ink outlines, accent for the idea. */
const INK = 'var(--chakra-colors-ink)'
const FAINT = 'var(--chakra-colors-bar)'
const ACCENT = 'var(--chakra-colors-accent)'

const range = (n: number) => Array.from({ length: n }, (_, i) => i)

const art: Record<string, JSX.Element> = {
  // A program locked inside three layers, more waiting in line.
  sentinel: (
    <>
      <rect x='84' y='12' width='144' height='116' stroke={FAINT} />
      <rect x='98' y='25' width='116' height='90' />
      <rect x='112' y='38' width='88' height='64' stroke={ACCENT} />
      <path d='M136 60l12 10-12 10M154 81h20' stroke={ACCENT} strokeWidth='2' />
      <path d='M12 70h60M65 64l7 6-7 6' stroke={FAINT} />
      {range(3).map((i) => (
        <circle
          key={i}
          cx={18 + i * 17}
          cy='70'
          r='5'
          fill='var(--chakra-colors-paper)'
        />
      ))}
    </>
  ),
  // A heap: live objects kept, dead ones dashed.
  'garbage-collector': (
    <>
      {range(40).map((i) => {
        const live = [1, 2, 5, 9, 10, 12, 17, 18, 20, 25, 28, 29, 34].includes(
          i
        )
        const dead = [0, 4, 7, 14, 15, 22, 23, 27, 31, 36, 38].includes(i)
        return (
          <rect
            key={i}
            x={14 + (i % 8) * 27}
            y={8 + Math.floor(i / 8) * 25.5}
            width='21'
            height='19'
            stroke={live ? ACCENT : dead ? INK : FAINT}
            fill={live ? ACCENT : 'none'}
            strokeDasharray={dead ? '3 3' : undefined}
            strokeOpacity={live || dead ? 1 : 0.5}
          />
        )
      })}
    </>
  ),
  // One file, cut into chunks, stored apart.
  'google-file-system': (
    <>
      <rect x='20' y='14' width='200' height='24' />
      <path d='M70 14v24M120 14v24M170 14v24' />
      <rect
        x='70'
        y='14'
        width='50'
        height='24'
        fill={ACCENT}
        stroke={ACCENT}
      />
      {range(4).map((i) => (
        <g key={i} stroke={i === 1 ? ACCENT : INK}>
          <path d={`M${45 + i * 50} 38v36`} strokeDasharray='3 3' />
          <ellipse cx={45 + i * 50} cy='81' rx='18' ry='6' />
          <path d={`M${27 + i * 50} 81v36c0 8 36 8 36 0V81`} />
          <path d={`M${27 + i * 50} 99c0 8 36 8 36 0`} />
        </g>
      ))}
    </>
  ),
  // Write, check for real, learn, repeat.
  crucible: (
    <>
      <path d='M34 30h40l14 14v66H34z' />
      <path d='M74 30v14h14M44 60h32M44 72h24M44 84h30M44 96h18' />
      <path d='M98 58h40M131 52l7 6-7 6' />
      <circle cx='176' cy='70' r='32' stroke={ACCENT} />
      <path d='M161 71l11 11 20-23' stroke={ACCENT} strokeWidth='2.5' />
      <path
        d='M138 90H98M105 84l-7 6 7 6'
        stroke={ACCENT}
        strokeDasharray='4 3'
      />
    </>
  ),
  // Facts as a graph; one has been retired.
  memora: (
    <>
      <path d='M52 38L112 66M112 66L186 34M112 66L92 114M112 66L172 104M186 34L172 104' />
      <path d='M52 38L92 114' stroke={FAINT} strokeDasharray='4 4' />
      {[
        [52, 38, 11],
        [186, 34, 13],
        [92, 114, 10],
        [172, 104, 12],
      ].map(([cx, cy, r]) => (
        <circle
          key={cx}
          cx={cx}
          cy={cy}
          r={r}
          fill='var(--chakra-colors-paper)'
        />
      ))}
      <circle cx='112' cy='66' r='16' fill={ACCENT} stroke={ACCENT} />
    </>
  ),
  // Sliding-window attention: only a band of the past is kept.
  headroom: (
    <>
      {range(81).map((i) => {
        const row = Math.floor(i / 9)
        const col = i % 9
        const inWindow = col <= row && row - col < 3
        return (
          <rect
            key={i}
            x={57 + col * 14}
            y={7 + row * 14}
            width='11'
            height='11'
            fill={inWindow ? ACCENT : 'none'}
            stroke={inWindow ? ACCENT : FAINT}
            strokeOpacity={col <= row ? 1 : 0.35}
          />
        )
      })}
    </>
  ),
  // A change split into its causes, each traced to a query.
  'sherpa-analyst': (
    <>
      <path d='M24 120h192' />
      <rect x='34' y='26' width='26' height='94' />
      <rect
        x='78'
        y='26'
        width='26'
        height='34'
        fill={ACCENT}
        stroke={ACCENT}
      />
      <rect x='122' y='52' width='26' height='8' />
      <rect x='166' y='52' width='26' height='68' />
      <path d='M60 26h18M104 60h18M148 52h18' strokeDasharray='3 3' />
      <path d='M91 60v26' stroke={ACCENT} strokeDasharray='3 3' />
      <path d='M76 90h30M76 98h30M76 106h20' stroke={ACCENT} />
    </>
  ),
  // Same market, two objectives.
  tradegan: (
    <>
      <path d='M20 74h200' stroke={FAINT} strokeDasharray='3 4' />
      <path d='M20 74l22 7 20-9 22 18 22-6 22 14 22-5 22 13 22-4 26 10' />
      <path
        d='M20 74l22-8 20 7 22-20 22 6 22-17 22 8 22-22 22 5 26-17'
        stroke={ACCENT}
        strokeWidth='2'
      />
      <circle cx='220' cy='16' r='4' fill={ACCENT} stroke={ACCENT} />
    </>
  ),
}

export const hasArt = (id: string) => id in art

export const ProjectArt: React.FC<{ id: string }> = ({ id }) => (
  <chakra.svg
    aria-hidden='true'
    viewBox='0 0 240 140'
    w='full'
    fill='none'
    stroke={INK}
    strokeWidth='1.25'
    strokeLinecap='round'
    strokeLinejoin='round'
  >
    {art[id]}
  </chakra.svg>
)
