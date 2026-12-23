import ConvolveScholar from '@public/img/competitions/convolve-scholar.png'

// TODO(harsh): only Convolve had a screenshot in its repo — the others are
// notebook/backend projects with no UI. Drop a PNG in public/img/competitions/
// and add `image: { src: <Import> }` to give the rest a picture too.
// `result` is the badge: a finish where there is one, otherwise the track.
// `stat` and `image` entries get the large tiles; see Competitions.tsx.
// Entries without `repoUrl` have a private repo, so there is nothing to link to.
export const competitions = [
  {
    name: 'Amex Campus Challenge 2026',
    result: 'Finalist',
    period: 'June 2026 - July 2026',
    repoUrl: 'https://github.com/Harsh-BH/amex-2026',
    stat: { value: '44.9% → 91.9%', label: 'of the true top 20% found' },
    description:
      'Ranked 500,000 Premier cardmembers by profitability with no labels to learn from. Combining 30 revenue-minus-cost equations raised capture of the true top 20% from 44.9% to 91.9%, with a model simple enough to explain line by line.',
    technologies: ['Python', 'Pandas', 'Feature Engineering', 'Ranking'],
  },
  {
    name: 'Inter IIT Tech Meet 13.0 — Dream11',
    result: 'Gold (team)',
    period: 'November 2024 - December 2024',
    stat: { value: '8.09 of 11', label: 'players picked right per T20 match' },
    description:
      'Predict which 11 of 22 players will top the fantasy scoreboard. Our pipeline ranks players with 9 XGBoost models trained on 17,891 matches, and gets 8.09 of the 11 right per T20 on 22 held-out games. I built the features for the Test format.',
    technologies: ['Python', 'XGBoost', 'Feature Engineering'],
  },
  {
    name: 'Convolve 4.0 — Pan-IIT AI/ML Hackathon',
    result: 'Generative Verification track',
    period: 'January 2026',
    repoUrl: 'https://github.com/Harsh-BH/convolve-4.0',
    image: { src: ConvolveScholar },
    description:
      'Scholar — a trust-first educational RAG system. Multi-agent consensus (semantic, factual and prerequisite agents) verifies every answer, with multimodal retrieval over text, diagrams, lecture video and code via Qdrant named vectors and a Neo4j curriculum graph.',
    technologies: ['Qdrant', 'Neo4j', 'FastAPI', 'Next.js', 'RAG'],
  },
  {
    name: 'Amex CodeStreet 2026',
    result: 'Round 1 · Theme 1',
    period: 'July 2026',
    description:
      'Fulcrum — a neutral, closed-loop dispute and chargeback resolution engine. Researched Amex’s real dispute lifecycle down to the CBNOT/EPTRN/GRRCN record layouts, which surfaced that Amex has no arbitration or second presentment, and designed the HLD around its actual adjudication model.',
    technologies: ['System Design', 'Research', 'Python'],
  },
  {
    name: 'Kharagpur Data Science Hackathon 2026',
    result: 'Task A',
    period: 'December 2025 - January 2026',
    description:
      'Constraint-verification pipeline built on a streaming architecture — ingestion to extraction to state to constraints to decision — with per-narrative state isolation to prevent knowledge leaks between documents.',
    technologies: ['Python', 'Pathway', 'FastAPI', 'LLMs'],
  },
  {
    name: 'Amazon ML Challenge',
    result: 'Smart Product Pricing',
    period: 'October 2025',
    repoUrl: 'https://github.com/Harsh-BH/amazon-ml-challenge',
    description:
      'Multimodal price prediction from product text and images, scored on SMAPE. Built the EDA and feature-engineering pipeline and a joint text+vision model over the downloaded product image set.',
    technologies: ['PyTorch', 'Multimodal ML', 'Python'],
  },
]
