// Self-check for src/utils/gc-sim.ts. Needs Node 22.18+ (runs TypeScript as is).
import assert from 'node:assert/strict'
import {
  allocate,
  collect,
  dropRoot,
  NURSERY,
  startHeap,
} from '../src/utils/gc-sim.ts'

const objects = (heap) => heap.cells.filter((id) => id !== null)
const reachable = (heap) => {
  const seen = new Set()
  const visit = (id) => {
    if (seen.has(id)) return
    seen.add(id)
    heap.refs[id].forEach(visit)
  }
  heap.roots.forEach(visit)
  return seen
}

const policies = [
  'mark-sweep',
  'mark-compact',
  'generational',
  'incremental',
  'concurrent',
]
for (const policy of policies) {
  let heap = startHeap(policy)
  // The opening scene needs something to keep, something to free, and room.
  const kept = reachable(heap).size
  assert(heap.roots.length >= 3, `${policy}: too few roots to start with`)
  assert(kept >= 9 && objects(heap).length > kept, `${policy}: dull start`)
  assert(allocate(heap, policy), `${policy}: starts full`)
  let collections = 0
  for (let i = 0; i < 500; i++) {
    const before = reachable(heap)
    const next =
      i % 3 === 2 && heap.roots.length ? dropRoot(heap) : allocate(heap, policy)
    if (next) {
      heap = next
      continue
    }
    const frames = collect(heap, policy)
    collections++
    for (const frame of frames) {
      const all = objects(frame.heap)
      assert.equal(
        new Set(all).size,
        all.length,
        `${policy}: object in two cells`
      )
      const live = reachable(frame.heap)
      frame.dying.forEach((id) =>
        assert(!live.has(id), `${policy}: freed a live object`)
      )
    }
    heap = frames.at(-1).heap
    const after = new Set(objects(heap))
    before.forEach((id) =>
      assert(after.has(id), `${policy}: lost a live object`)
    )
    if (policy !== 'generational')
      assert.equal(
        after.size,
        reachable(heap).size,
        `${policy}: garbage left behind`
      )
    if (policy === 'mark-compact')
      assert(
        heap.cells.slice(after.size).every((id) => id === null),
        'gaps after compaction'
      )
    if (policy === 'concurrent')
      assert(!frames[0].paused, 'concurrent marking stopped the program')
    // A heap that is full of live objects can only move on by dropping one.
    if (!allocate(heap, policy)) heap = dropRoot(heap)
  }
  assert(collections > 5, `${policy}: never collected`)
  console.log(`${policy}: ok (${collections} collections)`)
}
assert(NURSERY < 40)
