/**
 * Write-ups for /projects/[slug], keyed by project id.
 * Every figure traces to a committed file or logged run in that project's repo.
 * Keep it that way: no number here without a source, and say what it doesn't show.
 */
export interface CaseStudy {
  problem: string
  /** Left-to-right stages, drawn as the diagram. */
  flow: { name: string; note: string }[]
  decisions: { title: string; body: string }[]
  results: { value: string; label: string }[]
  limits: string
}

export const caseStudies: Record<string, CaseStudy> = {
  sentinel: {
    problem:
      'Running a stranger’s code can go wrong in two ways: the code attacks the host, or the system around it loses the job when something crashes. Sentinel is built to handle both.',
    flow: [
      { name: 'Go API', note: 'validates and accepts' },
      { name: 'Postgres', note: 'job and outbox row, one transaction' },
      { name: 'RabbitMQ', note: 'durable quorum queue' },
      { name: 'Worker', note: 'claims the job on a lease' },
      { name: 'nsjail', note: 'one sandbox per run' },
    ],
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
    limits:
      'The timing is 25 runs on one machine, not a load test. The API has no login yet.',
  },
  'garbage-collector': {
    problem:
      'Every garbage collector trades pause time against throughput and memory. I wanted to feel those trade-offs by building five collectors behind one API and running the same program on each.',
    flow: [
      { name: 'make<T>()', note: 'bump-pointer allocation' },
      { name: 'Gc<T> handles', note: 'the exact set of roots' },
      { name: 'Write barrier', note: 'records pointer changes' },
      { name: 'Mark', note: 'tri-color, from the roots' },
      { name: 'Reclaim', note: 'sweep, compact or copy' },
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
          'shorter worst pause: 7 to 9 ms incremental, 14 to 19 ms mark-compact',
      },
      { value: '5', label: 'collector policies behind one heap API' },
      {
        value: '3',
        label:
          'sanitizers in the test presets: address, undefined behaviour, thread',
      },
    ],
    limits:
      'It is an educational runtime. Sweeping still stops the program, and the concurrent collector supports one application thread. Pauses are ranges across repeated runs on one laptop.',
  },
  'google-file-system': {
    problem:
      'I wanted to build the core idea of the GFS paper rather than just read it: keep metadata and file bytes in separate systems, and send every write through a log.',
    flow: [
      { name: 'Append', note: 'record keyed by file path' },
      { name: 'Redpanda', note: 'ordered log per file' },
      { name: 'Flusher', note: 'seals at 64 MB or 5 seconds' },
      { name: 'MinIO', note: 'chunk bytes' },
      { name: 'etcd', note: 'path to chunk list' },
    ],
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
    limits:
      'It is not a GFS clone: there is no replication and no lease protocol. Everything ran on one machine, so the ratios matter more than the absolute speeds.',
  },
  crucible: {
    problem:
      'If a language model is rewarded for passing a check, it may learn to beat the check instead of doing the task. Crucible trains models on infrastructure code, grades them by actually running the output, and records attempts to cheat.',
    flow: [
      { name: 'Task', note: 'write a config or Dockerfile' },
      { name: 'Model', note: 'proposes an answer' },
      { name: 'Verifier', note: 'builds or validates it for real' },
      { name: 'Hack flags', note: 'timeouts, egress, gaming' },
      { name: 'Reward', note: 'feeds back into training' },
    ],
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
    limits:
      'The held-out set is 15 tasks and the spread between seeds is about as large as the gain. It is a promising signal, not a settled result.',
  },
  memora: {
    problem:
      'A language model forgets whatever falls out of its context window. Memora stores conversations, turns them into dated facts, and returns only what fits a fixed budget. I then tested whether its forgetting idea really helps.',
    flow: [
      { name: 'Chat text', note: 'split into episodes' },
      { name: 'Qdrant', note: 'similarity search' },
      { name: 'Sleep cycle', note: 'clusters episodes into facts' },
      { name: 'Neo4j', note: 'facts with valid dates' },
      { name: 'Knapsack', note: 'packs a token budget' },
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
    limits:
      'The graph half of retrieval is wired in but doesn’t yet surface in the top results, and the reranker performed about the same as plain similarity.',
  },
  headroom: {
    problem:
      'Attention variants are usually compared by a formula for cache size, or on large datacenter cards that never fill up. I wanted to know what really happens when you serve them on a 6 GB GPU until it runs out of memory.',
    flow: [
      { name: '4 variants', note: 'MHA, GQA, MQA, sliding window' },
      { name: 'Train', note: 'same budget for each' },
      { name: 'Serve', note: 'batched decoding' },
      { name: 'Raise the load', note: 'until CUDA runs out' },
      { name: 'Compare', note: 'measured against formula' },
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
    limits:
      'Everything is a single seed on one RTX 3050. The memory and latency results are measurements; small differences in model quality are not conclusive.',
  },
}
