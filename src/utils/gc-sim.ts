/**
 * A toy heap that acts out the five policies of the garbage-collector project.
 * Pure functions: `collect` returns every frame, the component only plays them.
 * Check it with `node scripts/check-gc-sim.mjs`.
 */
export type Policy =
  | 'mark-sweep'
  | 'mark-compact'
  | 'generational'
  | 'incremental'
  | 'concurrent'

export interface Heap {
  /** Object id in each cell, or null when free. */
  cells: (number | null)[]
  refs: Record<number, number[]>
  /** Objects the program holds directly. */
  roots: number[]
  nextId: number
  seed: number
}

export interface Frame {
  heap: Heap
  marked: number[]
  dying: number[]
  /** Is the program stopped during this step? */
  paused: boolean
  say: string
}

export const COLS = 10
export const SIZE = 40
/** Generational only: new objects go in the first row, survivors below it. */
export const NURSERY = 10

const BATCH = 3

const ids = (cells: Heap['cells']) =>
  cells.filter((id): id is number => id !== null)

const random = (seed: number) => (seed * 16807) % 2147483647

const freeCells = ({ cells }: Heap, from: number, to: number) =>
  cells.flatMap((id, i) => (id === null && i >= from && i < to ? [i] : []))

/** One object holding two others. Null when they don't fit. */
export const allocate = (heap: Heap, policy: Policy): Heap | null => {
  const space = policy === 'generational' ? NURSERY : SIZE
  const free = freeCells(heap, 0, space).slice(0, BATCH)
  if (free.length < BATCH) return null

  const { nextId: head, roots } = heap
  const cells = [...heap.cells]
  free.forEach((cell, i) => (cells[cell] = head + i))
  const refs = { ...heap.refs, [head]: [head + 1, head + 2] }
  refs[head + 1] = []
  refs[head + 2] = []

  const seed = random(heap.seed)
  // Now and then hang the newcomers off an existing object instead of a root,
  // which is what gives the generational policy old-to-young references.
  const owner = seed % 3 === 0 ? roots[seed % roots.length] : undefined
  if (owner !== undefined) refs[owner] = [...refs[owner], head]

  return {
    cells,
    refs,
    roots: owner === undefined ? [...roots, head] : roots,
    nextId: head + BATCH,
    seed,
  }
}

export const dropRoot = (heap: Heap, id?: number): Heap => {
  const seed = random(heap.seed)
  const target = id ?? heap.roots[seed % heap.roots.length]
  return { ...heap, seed, roots: heap.roots.filter((root) => root !== target) }
}

/** Breadth-first from `start`, one array per hop, staying inside `within`. */
const waves = (heap: Heap, start: number[], within: Set<number>) => {
  const seen = new Set<number>()
  const result: number[][] = []
  let wave = start
  for (;;) {
    wave = [...new Set(wave)].filter((id) => within.has(id) && !seen.has(id))
    if (!wave.length) return result
    wave.forEach((id) => seen.add(id))
    result.push(wave)
    wave = wave.flatMap((id) => heap.refs[id])
  }
}

const without = (heap: Heap, dead: number[]): Heap => {
  const gone = new Set(dead)
  return {
    ...heap,
    cells: heap.cells.map((id) => (id !== null && gone.has(id) ? null : id)),
    refs: Object.fromEntries(
      Object.entries(heap.refs).filter(([id]) => !gone.has(Number(id)))
    ),
  }
}

const markSteps = (heap: Heap, say: string): Frame[] => {
  const all = waves(heap, heap.roots, new Set(ids(heap.cells)))
  return all.map((_, i) => ({
    heap,
    marked: all.slice(0, i + 1).flat(),
    dying: [],
    paused: true,
    say: i ? 'Marks what those objects point to.' : say,
  }))
}

/** Walks the heap a row at a time; the walk costs the same however much is dead. */
const sweepSteps = (heap: Heap, marked: number[]): Frame[] => {
  const live = new Set(marked)
  return Array.from({ length: SIZE / COLS }, (_, row) => ({
    heap,
    marked,
    dying: ids(heap.cells.slice(0, (row + 1) * COLS)).filter(
      (id) => !live.has(id)
    ),
    paused: true,
    say: 'Sweeps the heap row by row, freeing whatever was not marked.',
  }))
}

const done = (heap: Heap, say: string): Frame => ({
  heap,
  marked: [],
  dying: [],
  paused: false,
  say,
})

const last = <T>(list: T[]) => list[list.length - 1]

const markSweep = (heap: Heap, first: string, end: string): Frame[] => {
  const mark = markSteps(heap, first)
  const sweep = sweepSteps(heap, last(mark)?.marked ?? [])
  return [...mark, ...sweep, done(without(heap, last(sweep).dying), end)]
}

const markCompact = (heap: Heap): Frame[] => {
  const steps = markSweep(
    heap,
    'The program stops. Marks everything it still holds.',
    ''
  )
  const swept = last(steps).heap
  const live = ids(swept.cells)
  const base = { marked: live, dying: [], paused: true }
  const packed = {
    ...swept,
    cells: swept.cells.map((_, i) => live[i] ?? null),
  }
  return [
    ...steps.slice(0, -1),
    { ...base, heap: swept, say: 'Works out a new address for each survivor.' },
    { ...base, heap: swept, say: 'Rewrites every pointer to match.' },
    { ...base, heap: packed, say: 'Slides the survivors together.' },
    done(packed, 'No gaps left. That took the longest pause of the five.'),
  ]
}

const generational = (heap: Heap): Frame[] => {
  const young = new Set(ids(heap.cells.slice(0, NURSERY)))
  const old = ids(heap.cells.slice(NURSERY))
  // Old objects count as alive here; the write barrier remembers their pointers
  // into the nursery, so those are starting points too.
  const start = [...heap.roots, ...old.flatMap((id) => heap.refs[id])]
  const mark = waves(heap, start, young)
  const survivors = mark.flat()
  const dead = [...young].filter((id) => !survivors.includes(id))

  const next = without(heap, dead)
  const free = freeCells(next, NURSERY, SIZE)
  survivors.slice(0, free.length).forEach((id, i) => {
    next.cells[next.cells.indexOf(id)] = null
    next.cells[free[i]] = id
  })

  const minor: Frame[] = [
    {
      heap,
      marked: survivors,
      dying: [],
      paused: true,
      say: 'The program stops. Looks only at the top row, where new objects live.',
    },
    {
      heap: next,
      marked: survivors,
      dying: [],
      paused: true,
      say: 'Copies the survivors down to old space and clears the row in one go.',
    },
  ]
  if (freeCells(next, NURSERY, SIZE).length >= NURSERY) {
    return [
      ...minor,
      done(
        next,
        'A quick pause. Garbage in old space waits for a full collection.'
      ),
    ]
  }
  return [
    ...minor,
    ...markSweep(
      next,
      'Old space is filling up, so a full collection follows.',
      'Full collections are rare, but they are this policy’s long pause.'
    ),
  ]
}

/** Incremental and concurrent: the program keeps allocating while marking runs. */
const interleaved = (heap: Heap, policy: Policy): Frame[] => {
  const isConcurrent = policy === 'concurrent'
  const mark = waves(heap, heap.roots, new Set(ids(heap.cells)))
  const frames: Frame[] = []
  let current = heap
  let marked: number[] = []

  mark.forEach((wave) => {
    marked = [...marked, ...wave]
    frames.push({
      heap: current,
      marked,
      dying: [],
      paused: !isConcurrent,
      say: isConcurrent
        ? 'A second thread marks while the program keeps running.'
        : 'Marks a small slice, then hands control back.',
    })
    const [cell] = freeCells(current, 0, SIZE)
    if (cell === undefined) return
    const id = current.nextId
    current = {
      ...current,
      cells: current.cells.map((old, i) => (i === cell ? id : old)),
      refs: { ...current.refs, [id]: [] },
      roots: [...current.roots, id],
      nextId: id + 1,
    }
    marked = [...marked, id]
    frames.push({
      heap: current,
      marked,
      dying: [],
      paused: false,
      say: 'The program allocates mid-collection. New objects are born marked.',
    })
  })

  const sweep = sweepSteps(current, marked)
  return [
    ...frames,
    {
      heap: current,
      marked,
      dying: [],
      paused: true,
      say: 'Now a real pause: checks the roots once more.',
    },
    ...sweep,
    done(
      without(current, last(sweep).dying),
      'Marking barely stopped the program. Sweeping still did.'
    ),
  ]
}

export const collect = (heap: Heap, policy: Policy): Frame[] => {
  switch (policy) {
    case 'mark-sweep':
      return markSweep(
        heap,
        'The program stops. Marks everything it still holds.',
        'Freed, but the gaps stay where they are.'
      )
    case 'mark-compact':
      return markCompact(heap)
    case 'generational':
      return generational(heap)
    default:
      return interleaved(heap, policy)
  }
}

/** A heap with some history: a few batches in, a few references dropped. */
export const startHeap = (policy: Policy): Heap => {
  let heap: Heap = {
    cells: Array(SIZE).fill(null),
    refs: {},
    roots: [],
    nextId: 1,
    seed: 42,
  }
  for (let i = 0; i < 8; i++) {
    heap =
      allocate(heap, policy) ??
      (allocate(last(collect(heap, policy)).heap, policy) as Heap)
    if (i === 3 || i === 6) heap = dropRoot(heap)
  }
  return heap
}
