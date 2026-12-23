import {
  SiApachekafka,
  SiChakraui,
  SiCmake,
  SiCplusplus,
  SiDocker,
  SiEtcd,
  SiFastapi,
  SiFlask,
  SiGo,
  SiJupyter,
  SiKubernetes,
  SiMinio,
  SiMongodb,
  SiNear,
  SiNeo4J,
  SiNextdotjs,
  SiNvidia,
  SiPandas,
  SiPostgresql,
  SiPrisma,
  SiPytorch,
  SiPython,
  SiRabbitmq,
  SiReact,
  SiRedis,
  SiSolidity,
  SiSupabase,
  SiTailwindcss,
  SiTelegram,
  SiTerraform,
  SiThreedotjs,
  SiTypescript,
  SiVite,
} from 'react-icons/si'
import Scanx from '@public/img/projects/scanx.png'
import Ridex from '@public/img/projects/ridex.png'
import MailCold from '@public/img/projects/mailcold.png'
import MemeCoin from '@public/img/projects/memecoinagent.png'
import type { Project } from '@utils/types'

// Display order is array order. The first STRIP_COUNT get a large panel (each
// needs a case study for its diagram); up to FEATURED_COUNT are listed by default.
export const STRIP_COUNT = 4
export const FEATURED_COUNT = 8

export const projects: Project[] = [
  {
    id: 'sentinel',
    title: 'Sentinel',
    description: {
      en: 'Distributed remote code execution engine. Untrusted Python/C++ runs in nsjail sandboxes (cgroups v2, no network), queued through RabbitMQ quorum queues and streamed back over WebSocket.',
    },
    github: 'https://github.com/Harsh-BH/Sentinel',
    technologies: [
      { name: 'Go', icon: SiGo, color: '#00ADD8' },
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'RabbitMQ', icon: SiRabbitmq, color: '#FF6600' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
    ],
    tags: ['distributed-systems', 'security'],
  },
  {
    id: 'garbage-collector',
    title: 'Garbage Collector',
    description: {
      en: 'Precise, handle-based GC runtime in C++20 with five collector policies — mark-sweep, Lisp2 mark-compact, generational with a card-table write barrier, incremental SATB, and a TSan-clean concurrent marker.',
    },
    github: 'https://github.com/Harsh-BH/garbage-collector',
    technologies: [
      { name: 'C++', icon: SiCplusplus, color: '#00599C' },
      { name: 'CMake', icon: SiCmake, color: '#064F8C' },
    ],
    tags: ['runtime', 'systems'],
  },
  {
    id: 'google-file-system',
    title: 'Google File System',
    description: {
      en: 'Append-only file store built from the GFS paper. Writes land on a Redpanda log keyed by path, a flusher seals 64 MB chunks into MinIO, and etcd holds the path → chunk index.',
    },
    github: 'https://github.com/Harsh-BH/google-file-system',
    technologies: [
      { name: 'Go', icon: SiGo, color: '#00ADD8' },
      { name: 'Kafka', icon: SiApachekafka, color: '#231F20' },
      { name: 'MinIO', icon: SiMinio, color: '#C72E49' },
      { name: 'etcd', icon: SiEtcd, color: '#419EDA' },
    ],
    tags: ['distributed-systems', 'storage'],
  },
  {
    id: 'crucible',
    title: 'Crucible',
    description: {
      en: 'Trains language models to write infrastructure code by running what they produce. Answers are graded with real tools, and attempts to game the grader are recorded.',
    },
    github: 'https://github.com/Harsh-BH/crucible',
    technologies: [
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'PyTorch', icon: SiPytorch, color: '#EE4C2C' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
    ],
    tags: ['rl', 'llm', 'security'],
  },
  {
    id: 'memora',
    title: 'Memora',
    description: {
      en: 'Long-term memory service for LLM agents. Conversations become dated facts that are retired rather than deleted, and a knapsack packs the most useful ones into a fixed prompt budget.',
    },
    github: 'https://github.com/Harsh-BH/Memora',
    technologies: [
      { name: 'Go', icon: SiGo, color: '#00ADD8' },
      { name: 'Neo4j', icon: SiNeo4J, color: '#4581C3' },
      { name: 'Redis', icon: SiRedis, color: '#DC382D' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
    ],
    tags: ['llm', 'memory', 'retrieval'],
  },
  {
    id: 'headroom',
    title: 'Headroom',
    description: {
      en: 'Four attention variants trained from scratch, then served on a 6 GB GPU until it really ran out of memory. The usual cache-size formula turned out to be well off.',
    },
    github: 'https://github.com/Harsh-BH/headroom',
    technologies: [
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'PyTorch', icon: SiPytorch, color: '#EE4C2C' },
      { name: 'NVIDIA CUDA', icon: SiNvidia, color: '#76B900' },
    ],
    tags: ['llm-inference', 'benchmarking'],
  },
  {
    id: 'sherpa-analyst',
    title: 'Sherpa',
    description: {
      en: 'AI business analyst for payments data that can’t make up a number. The model plans and explains, ordinary code does the maths, and every figure links to the query behind it.',
    },
    github: 'https://github.com/Harsh-BH/sherpa-analyst',
    technologies: [
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'FastAPI', icon: SiFastapi, color: '#009688' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
    ],
    tags: ['llm', 'analytics'],
  },
  {
    id: 'tradegan',
    title: 'TradeGAN',
    description: {
      en: 'Reproduction of the Fin-GAN paper on half-day TCS returns. Training for profit instead of forecast accuracy moved the Sharpe ratio from -0.96 to 1.31, with 33% lower forecast error as well.',
    },
    github: 'https://github.com/Harsh-BH/TradeGAN',
    technologies: [
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'PyTorch', icon: SiPytorch, color: '#EE4C2C' },
      { name: 'pandas', icon: SiPandas, color: '#150458' },
    ],
    tags: ['quant', 'gan', 'reproduction'],
  },
  {
    id: 'cirun',
    title: 'cirun',
    description: {
      en: 'Minimal local CI runner in C++23. Parses a YAML pipeline, runs each stage’s jobs in parallel inside Docker, collects artifacts and installs itself as a git pre-push hook.',
    },
    github: 'https://github.com/Harsh-BH/cirun',
    technologies: [
      { name: 'C++', icon: SiCplusplus, color: '#00599C' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'CMake', icon: SiCmake, color: '#064F8C' },
    ],
    tags: ['devtools', 'ci-cd'],
  },
  {
    id: 'exo',
    title: 'Exo',
    description: {
      en: 'Cloud-native bootstrap CLI: detects your project’s stack and generates production-ready Dockerfiles, Terraform modules, CI/CD pipelines and Kubernetes manifests in seconds.',
    },
    homepage: 'https://exo-alpha.vercel.app',
    github: 'https://github.com/Harsh-BH/Exo',
    technologies: [
      { name: 'Go', icon: SiGo, color: '#00ADD8' },
      { name: 'Terraform', icon: SiTerraform, color: '#623CE4' },
      { name: 'Kubernetes', icon: SiKubernetes, color: '#326CE5' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
    ],
    tags: ['devops', 'cli'],
  },
  {
    id: 'agentos',
    title: 'AgentOS',
    description: {
      en: 'SaaS studio for AI agent workflows. Build them on a React Flow canvas, or import a GitHub repo and let Claude generate the skills — including a six-stage CLAUDE.md pipeline that PageRanks the import graph to pick what matters.',
    },
    github: 'https://github.com/Harsh-BH/agentOS',
    technologies: [
      { name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'Go', icon: SiGo, color: '#00ADD8' },
      { name: 'Supabase', icon: SiSupabase, color: '#3FCF8E' },
    ],
    tags: ['ai-agents', 'saas'],
  },
  {
    id: 'scholar',
    title: 'Scholar',
    description: {
      en: 'Multimodal educational RAG with a trust layer — Qdrant named vectors over text, diagrams, video and code, and a Neo4j-backed multi-agent consensus that checks every answer for prerequisites before it ships. Built for Convolve 4.0.',
    },
    github: 'https://github.com/Harsh-BH/convolve-4.0',
    technologies: [
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'FastAPI', icon: SiFastapi, color: '#009688' },
      { name: 'Neo4j', icon: SiNeo4J, color: '#4581C3' },
      { name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
    ],
    tags: ['rag', 'hackathon'],
  },
  {
    id: 'whetstone',
    title: 'Whetstone',
    description: {
      en: 'Adaptive Codeforces trainer that models per-topic skill with uncertainty and serves the problems that grow you fastest — every knob (difficulty, spacing, interleaving) traces back to a cited learning-science result.',
    },
    github: 'https://github.com/Harsh-BH/whetstone',
    technologies: [
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
    ],
    tags: ['ml', 'edtech'],
  },
  {
    id: 'mailcold',
    title: 'MailCold',
    description: {
      en: 'Cold-mailing app that turns your CV into tailored research-internship outreach emails with an LLM, then tracks who replied.',
    },
    image: { src: MailCold },
    homepage: 'https://mail-cold-hgur.vercel.app',
    github: 'https://github.com/Harsh-BH/MailCold',
    technologies: [
      { name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    ],
    tags: ['llm', 'full-stack', 'website'],
  },
  {
    id: 'scanx',
    title: 'ScanX',
    description: {
      en: 'Unmask the truth: blockchain-anchored verification for media and text authenticity, backed by face-detection models.',
    },
    image: { src: Scanx },
    homepage: 'https://scan-x.vercel.app/',
    github: 'https://github.com/Harsh-BH/ScanX-Backend',
    technologies: [
      { name: 'Vite', icon: SiVite, color: '#646CFF' },
      { name: 'Three.js', icon: SiThreedotjs, color: '#000000' },
      { name: 'Solidity', icon: SiSolidity, color: '#363636' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'Flask', icon: SiFlask, color: '#000000' },
    ],
    tags: ['blockchain', 'computer-vision', 'full-stack'],
  },
  {
    id: 'memecoin-agent',
    title: 'MEMEcoin-Agent',
    description: {
      en: 'Telegram bot and web app on the NEAR blockchain that lets users check memecoin stats and fire off trades straight from chat.',
    },
    image: { src: MemeCoin },
    homepage: 'https://github.com/Harsh-BH/memecoin-agent',
    github: 'https://github.com/Harsh-BH/memecoin-agent',
    technologies: [
      { name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'NEAR', icon: SiNear, color: '#000000' },
      { name: 'Telegram', icon: SiTelegram, color: '#26A5E4' },
    ],
    tags: ['blockchain', 'bot', 'web3'],
  },
  {
    id: 'ridex',
    title: 'RideX',
    description: {
      en: 'Decentralized 🚘 ride-sharing dApp — Tron smart contracts on the Nile testnet, matched and settled from a React frontend.',
    },
    image: { src: Ridex },
    homepage: 'https://ride-x-flax.vercel.app',
    technologies: [
      { name: 'React', icon: SiReact, color: '#61DAFB' },
      { name: 'Solidity', icon: SiSolidity, color: '#363636' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'Chakra UI', icon: SiChakraui, color: '#319795' },
    ],
    tags: ['blockchain', 'full-stack', 'dapp'],
  },
  {
    id: 'metakgp-reasoning',
    title: 'MetaKGP Reasoning',
    description: {
      en: 'Graph-of-Thought reasoning over the MetaKGP wiki with LLaMA-2 — FAISS retrieval feeds a claim graph that a mixture of expert verifiers (source matcher, hallucination hunter, logic checker) has to sign off on.',
    },
    github: 'https://github.com/Harsh-BH/metakgp-reasoning',
    technologies: [
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'PyTorch', icon: SiPytorch, color: '#EE4C2C' },
    ],
    tags: ['llm', 'rag'],
  },
  {
    id: 'cv-genie',
    title: 'CV Genie',
    description: {
      en: 'AI résumé analysis and optimization platform — upload a CV, get scored, structured feedback and rewrite suggestions against a target role.',
    },
    homepage: 'https://cv-genie.onrender.com/',
    github: 'https://github.com/Harsh-BH/cv-genie',
    technologies: [
      { name: 'Next.js', icon: SiNextdotjs, color: '#000000' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'Prisma', icon: SiPrisma, color: '#2D3748' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
    ],
    tags: ['llm', 'full-stack'],
  },
  {
    id: 'text-to-svg-genie',
    title: 'Text-to-SVG Genie',
    description: {
      en: 'Kaggle competition system that generates SVG code from natural-language prompts, tuned for visual fidelity and description faithfulness under a 10 KB output budget.',
    },
    github: 'https://github.com/Harsh-BH/text-to-svg-genie',
    technologies: [
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'PyTorch', icon: SiPytorch, color: '#EE4C2C' },
      { name: 'Jupyter', icon: SiJupyter, color: '#F37626' },
    ],
    tags: ['ml', 'kaggle'],
  },
]
