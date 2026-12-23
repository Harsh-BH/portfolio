import type { Glyph } from '@components/project/StageGlyph'

/**
 * Write-ups for /projects/[slug], keyed by project id.
 * Every figure traces to a committed file or logged run in that project's repo.
 * Keep it that way: no number here without a source, and say what it doesn't show.
 */
export interface CaseStudy {
  problem: string
  /** Left-to-right stages, drawn as the diagram. */
  flow: { name: string; note: string; glyph: Glyph }[]
  decisions: { title: string; body: string }[]
  results: { value: string; label: string }[]
  charts: Chart[]
  limits: string
  /** Optional second walk through the diagram, showing what happens when it breaks. */
  failure?: {
    label: string
    steps: { at: number; say: string; failed?: boolean }[]
  }
}

export interface Chart {
  title: string
  unit: string
  /** Axis maximum; defaults to the largest bar. */
  max?: number
  bars: { label: string; value: number; highlight?: boolean }[]
  source: string
}

export const caseStudies: Record<string, CaseStudy> = {
  sentinel: {
    problem:
      'Running a stranger’s code can go wrong in two ways: the code attacks the host, or the system around it loses the job when something crashes. Sentinel is built to handle both.',
    flow: [
      { name: 'Go API', note: 'validates and accepts', glyph: 'check' },
      {
        name: 'Postgres',
        note: 'job and outbox row, one transaction',
        glyph: 'database',
      },
      { name: 'RabbitMQ', note: 'durable quorum queue', glyph: 'queue' },
      { name: 'Worker', note: 'claims the job on a lease', glyph: 'lease' },
      { name: 'nsjail', note: 'one sandbox per run', glyph: 'sandbox' },
    ],
    failure: {
      label: 'Crash the worker',
      steps: [
        { at: 0, say: 'A new job is accepted.' },
        { at: 1, say: 'The job and its queue message are saved together.' },
        { at: 2, say: 'The message waits in the queue.' },
        { at: 3, say: 'A worker claims the job and starts its lease.' },
        { at: 3, say: 'The worker dies halfway through.', failed: true },
        {
          at: 1,
          say: 'The lease runs out. Postgres still says “not finished”.',
        },
        { at: 2, say: 'The reaper sends the job again.' },
        { at: 3, say: 'Another worker claims it.' },
        { at: 4, say: 'It runs in a fresh sandbox. Nothing was lost.' },
      ],
    },
    decisions: [
      {
        title: 'An outbox instead of “insert, then publish”',
        body: 'The database and the broker can’t share a transaction. The job and its queue message are saved together in Postgres, and a relay publishes anything that didn’t go out. If RabbitMQ is down, the job is still accepted and runs later.',
      },
      {
        title: 'A lease on the row, not a Redis lock',
        body: 'The first version used a Redis lock that couldn’t tell “running” from “finished”, so a worker crash silently lost jobs. A lease that expires by itself, plus a reaper that re-sends stuck jobs, fixed that.',
      },
      {
        title: 'Three independent sandbox layers',
        body: 'Namespaces hide the host and its network, a seccomp allowlist kills any system call not on it, and cgroups cap memory, processes and CPU. Swap is pinned to zero, because otherwise a memory limit only makes a program swap.',
      },
    ],
    results: [
      {
        value: '25.7 ms',
        label: 'median to sandbox and run a trivial Python program',
      },
      { value: '7', label: 'Linux namespaces around every run' },
      {
        value: '2 to 50',
        label: 'workers, configured to scale on queue depth',
      },
    ],
    charts: [
      {
        title: 'Most runs start and finish within 45 ms, sandbox included',
        unit: ' ms',
        bars: [
          { label: 'Fastest', value: 18.9 },
          { label: 'Median', value: 25.7, highlight: true },
          { label: '90th percentile', value: 44.9 },
          { label: 'Slowest', value: 66.0 },
        ],
        source: 'Trivial Python program, 25 runs, one machine.',
      },
    ],
    limits:
      'The timing is 25 runs on one machine, not a load test. The API has no login yet.',
  },
  'garbage-collector': {
    problem:
      'Every garbage collector trades pause time against throughput and memory. I wanted to feel those trade-offs by building five collectors behind one API and running the same program on each.',
    flow: [
      { name: 'make<T>()', note: 'bump-pointer allocation', glyph: 'alloc' },
      { name: 'Gc<T> handles', note: 'the exact set of roots', glyph: 'tree' },
      {
        name: 'Write barrier',
        note: 'records pointer changes',
        glyph: 'barrier',
      },
      { name: 'Mark', note: 'tri-color, from the roots', glyph: 'graph' },
      { name: 'Reclaim', note: 'sweep, compact or copy', glyph: 'sweep' },
    ],
    decisions: [
      {
        title: 'Handles instead of scanning the stack',
        body: 'A C++ library gets no map of where pointers live, unlike the JVM or Go. Tracking every root through a handle type means the collector never guesses, and that is what makes it safe to move objects.',
      },
      {
        title: 'One write barrier for all five policies',
        body: 'Every pointer store goes through a single place, so switching collectors is one config field and user code never changes.',
      },
      {
        title: 'Every audit bug became a test',
        body: 'Bugs found in adversarial audits are kept as regression tests, each one checked to fail when its fix is reverted.',
      },
    ],
    results: [
      {
        value: '~2×',
        label:
          'shorter worst pause than mark-compact when marking is incremental (7 to 9 ms, down from 14 to 19)',
      },
      { value: '5', label: 'collector policies behind one heap API' },
      {
        value: '3',
        label:
          'sanitizers in the test presets: address, undefined behaviour, thread',
      },
    ],
    charts: [
      {
        title: 'Moving objects is what makes pauses long',
        unit: ' ms',
        bars: [
          { label: 'Mark-compact', value: 14.0, highlight: true },
          { label: 'Generational', value: 11.8, highlight: true },
          { label: 'Concurrent', value: 7.9 },
          { label: 'Mark-sweep', value: 7.0 },
          { label: 'Incremental', value: 6.9 },
        ],
        source:
          'Longest pause in one full benchmark run, 32 MB heap. Purple collectors move objects. Incremental only ties plain mark-sweep, because sweeping, not marking, dominates both.',
      },
    ],
    limits:
      'It is an educational runtime. Sweeping still stops the program, and the concurrent collector supports one application thread. Pauses are ranges across repeated runs on one laptop.',
  },
  'google-file-system': {
    problem:
      'I wanted to build the core idea of the GFS paper rather than just read it: keep metadata and file bytes in separate systems, and send every write through a log.',
    flow: [
      { name: 'Append', note: 'record keyed by file path', glyph: 'doc' },
      { name: 'Redpanda', note: 'ordered log per file', glyph: 'queue' },
      { name: 'Flusher', note: 'seals at 64 MB or 5 seconds', glyph: 'pack' },
      { name: 'MinIO', note: 'chunk bytes', glyph: 'database' },
      { name: 'etcd', note: 'path to chunk list', glyph: 'tree' },
    ],
    failure: {
      label: 'Kill the flusher',
      steps: [
        { at: 0, say: 'A client appends a record.' },
        { at: 1, say: 'Redpanda stores it in the log.' },
        { at: 2, say: 'The flusher reads it into memory.' },
        { at: 2, say: 'The flusher dies. Its buffer is gone.', failed: true },
        { at: 1, say: 'The log never moved on, so the record is still there.' },
        { at: 2, say: 'A restarted flusher reads it again.' },
        { at: 3, say: 'This time the chunk reaches MinIO.' },
        {
          at: 4,
          say: 'etcd records where it is. Only now does the log move on.',
        },
      ],
    },
    decisions: [
      {
        title: 'Key the log by file path',
        body: 'All records for a file land on one partition, so a single consumer sees them in order. Chunks end up in append order with no extra coordination.',
      },
      {
        title: 'Commit offsets last',
        body: 'The log position only moves once the chunk is in MinIO and its pointer is in etcd. A crash replays records instead of losing them.',
      },
      {
        title: 'Test against the real services',
        body: 'The interesting failures are about ordering and durability, which mocks hide. Tests run against real etcd, MinIO and Redpanda.',
      },
    ],
    results: [
      {
        value: '7.5×',
        label: 'slower to read 8 MB split into 64 chunks than stored as one',
      },
      {
        value: '10.66 ms',
        label: 'median single append, almost all of it a batching timer',
      },
      { value: '35.9 bytes', label: 'of metadata per chunk' },
    ],
    charts: [
      {
        title: 'The same 8 MB reads slower the more pieces it is in',
        unit: ' MB/s',
        bars: [
          { label: '1 chunk', value: 2234, highlight: true },
          { label: '8 chunks', value: 1115 },
          { label: '64 chunks', value: 297 },
        ],
        source:
          'Each chunk costs one more round trip, paid one after another. That is the case for large chunks.',
      },
    ],
    limits:
      'It is not a GFS clone: there is no replication and no lease protocol. Everything ran on one machine, so the ratios matter more than the absolute speeds.',
  },
  crucible: {
    problem:
      'If a language model is rewarded for passing a check, it may learn to beat the check instead of doing the task. Crucible trains models on infrastructure code, grades them by actually running the output, and records attempts to cheat.',
    flow: [
      { name: 'Task', note: 'write a config or Dockerfile', glyph: 'doc' },
      { name: 'Model', note: 'proposes an answer', glyph: 'network' },
      {
        name: 'Verifier',
        note: 'builds or validates it for real',
        glyph: 'check',
      },
      { name: 'Hack flags', note: 'timeouts, egress, gaming', glyph: 'flag' },
      { name: 'Reward', note: 'feeds back into training', glyph: 'bars' },
    ],
    failure: {
      label: 'Try to cheat',
      steps: [
        { at: 0, say: 'The task: write a working config.' },
        {
          at: 1,
          say: 'The model sends something that never finishes, to jam the grader.',
        },
        {
          at: 2,
          say: 'The time limit runs out and the check is cut off.',
          failed: true,
        },
        { at: 3, say: 'It is flagged as a timeout and kept on record.' },
        {
          at: 4,
          say: 'The check never passed, so it earns no credit for working.',
        },
      ],
    },
    decisions: [
      {
        title: 'Run the answer, don’t match text',
        body: 'A Dockerfile can look right and still not build. Grading uses the real tool for the job, so the reward reflects whether the output works.',
      },
      {
        title: 'Verifiers are swappable',
        body: 'Weak and hardened verifiers share one interface. That makes it possible to run the same check on both and see what a weaker grader lets through.',
      },
      {
        title: 'Retract the noisy reading',
        body: 'A first evaluation with 4 samples per task suggested training had hurt some results. With 8 samples and an unbiased estimator that didn’t hold, so I withdrew it and added a fourth seed.',
      },
    ],
    results: [
      {
        value: '43% → 52%',
        label:
          'sampled first-try success on held-out Kubernetes tasks, mean of 4 seeds',
      },
      { value: '3 of 4', label: 'seeds finished above the untrained model' },
      {
        value: '6 GB',
        label: 'laptop GPU, fine-tuning Qwen2.5-0.5B with LoRA',
      },
    ],
    charts: [
      {
        title: 'Three of four training runs beat the untrained model',
        unit: '%',
        max: 100,
        bars: [
          { label: 'Untrained', value: 43.3 },
          { label: 'Seed 1', value: 39.2, highlight: true },
          { label: 'Seed 2', value: 60.8, highlight: true },
          { label: 'Seed 3', value: 53.3, highlight: true },
          { label: 'Seed 4', value: 55.0, highlight: true },
        ],
        source:
          'Sampled first-try success, 15 held-out tasks, 8 samples each. Bars run to 100%.',
      },
    ],
    limits:
      'The held-out set is 15 tasks and the spread between seeds is about as large as the gain. It is a promising signal, not a settled result.',
  },
  memora: {
    problem:
      'A language model forgets whatever falls out of its context window. Memora stores conversations, turns them into dated facts, and returns only what fits a fixed budget. I then tested whether its forgetting idea really helps.',
    flow: [
      { name: 'Chat text', note: 'split into episodes', glyph: 'doc' },
      { name: 'Qdrant', note: 'similarity search', glyph: 'search' },
      {
        name: 'Sleep cycle',
        note: 'clusters episodes into facts',
        glyph: 'cluster',
      },
      { name: 'Neo4j', note: 'facts with valid dates', glyph: 'graph' },
      { name: 'Knapsack', note: 'packs a token budget', glyph: 'pack' },
    ],
    decisions: [
      {
        title: 'Retire facts, don’t delete them',
        body: 'A contradicted fact gets an end date. Reads only see what is true now, and the history of what used to be believed stays.',
      },
      {
        title: 'A greedy knapsack for the prompt',
        body: 'Choosing memories for a fixed token budget is a knapsack problem. The greedy version runs in O(n log n) and gets close to the exact answer.',
      },
      {
        title: 'Register the experiment first',
        body: 'I committed the hypothesis and its pass criteria before writing any experiment code, so I couldn’t move the goalposts afterwards.',
      },
    ],
    results: [
      {
        value: '0 of 5',
        label:
          'criteria met by my forgetting hypothesis. It was wrong, and the repo says so',
      },
      {
        value: '−2.2 pts',
        label: 'measured effect of forgetting, where I needed at least +10',
      },
      {
        value: '96.9%',
        label: 'of the exact optimum, on average, from the greedy knapsack',
      },
    ],
    charts: [
      {
        title: 'My forgetting rule lost to two simpler ideas',
        unit: '%',
        max: 100,
        bars: [
          { label: 'My forgetting rule', value: 44.9, highlight: true },
          { label: 'Best of 20 random deletions', value: 51.4 },
          { label: 'Just prefer recent facts', value: 74.3 },
        ],
        source:
          'How often the up-to-date fact ranked first. The recency rule was tuned in its own favour, as registered. Bars run to 100%.',
      },
    ],
    limits:
      'The graph half of retrieval is wired in but doesn’t yet surface in the top results, and the reranker performed about the same as plain similarity.',
  },
  headroom: {
    problem:
      'Attention variants are usually compared by a formula for cache size, or on large datacenter cards that never fill up. I wanted to know what really happens when you serve them on a 6 GB GPU until it runs out of memory.',
    flow: [
      {
        name: '4 variants',
        note: 'MHA, GQA, MQA, sliding window',
        glyph: 'variants',
      },
      { name: 'Train', note: 'same budget for each', glyph: 'network' },
      { name: 'Serve', note: 'batched decoding', glyph: 'queue' },
      { name: 'Raise the load', note: 'until CUDA runs out', glyph: 'gauge' },
      { name: 'Compare', note: 'measured against formula', glyph: 'bars' },
    ],
    decisions: [
      {
        title: 'Go to a real out-of-memory error',
        body: 'The limit is where the card fails, not where arithmetic says it should. Measured and calculated values sit in separate columns and are never mixed.',
      },
      {
        title: 'Find what fills the card',
        body: 'The cache was only about 15% of peak memory at the baseline limit. The attention buffer used while reading the prompt filled the rest, so processing prompts in chunks mattered more than the variant.',
      },
      {
        title: 'Prove the cache first',
        body: 'Cached decoding had to match full recomputation before I trusted any benchmark built on it.',
      },
    ],
    results: [
      {
        value: '128 → 512',
        label:
          'concurrent sequences with sliding-window attention, a ring cache and chunked prompts',
      },
      {
        value: '1.5×',
        label:
          'measured capacity gap between variants, where the formula predicted 6×',
      },
      {
        value: '4×',
        label: 'overestimate of the ring cache’s memory by the same formula',
      },
    ],
    charts: [
      {
        title: 'One change barely helps. Two together quadruple capacity',
        unit: '',
        bars: [
          { label: 'Standard attention', value: 128 },
          { label: 'Sliding window, full cache', value: 128 },
          { label: 'Sliding window, ring cache', value: 192 },
          { label: 'Ring cache, chunked prompts', value: 512, highlight: true },
        ],
        source:
          'Most sequences served at once before running out of memory, 6 GB GPU.',
      },
      {
        title: 'The formula promised far more than the card delivered',
        unit: '×',
        bars: [
          { label: 'Formula', value: 6 },
          { label: 'Measured', value: 1.5, highlight: true },
        ],
        source: 'Capacity gap between standard and multi-query attention.',
      },
    ],
    limits:
      'Everything is a single seed on one RTX 3050. The memory and latency results are measurements; small differences in model quality are not conclusive.',
  },
}
