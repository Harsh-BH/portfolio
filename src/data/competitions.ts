import ConvolveScholar from '@public/img/competitions/convolve-scholar.png'

// TODO(harsh): only Convolve had a screenshot in its repo — the others are
// notebook/backend projects with no UI. Drop a PNG in public/img/competitions/
// and add `image: { src: <Import> }` to give the rest a picture too.
//
// TODO(harsh): `result` is the badge on each card. None of the repo READMEs
// record a placement, so these hold the track/round I could verify instead.
// Replace with the real finish ("Winner", "1st Runner-Up", "Top 10 Finalist")
// wherever you actually placed — don't ship a claim you can't back.
export const competitions = [
  {
    name: 'Amex Campus Challenge 2026',
    result: 'Round 1',
    period: 'June 2026 - July 2026',
    repoUrl: 'https://github.com/Harsh-BH/amex-2026',
    description:
      'Ranked 500,000 Premier cardmembers by profitability with no labels available — the only supervision was a single scalar from the public leaderboard. Built an interpretable linear revenue−cost model (net interest income, interchange, portal margin, expected credit loss) and inverted the leaderboard signal to calibrate it.',
    technologies: ['Python', 'Pandas', 'Feature Engineering', 'Ranking'],
  },
  {
    name: 'Amex CodeStreet 2026',
    result: 'Round 1 · Theme 1',
    period: 'July 2026',
    repoUrl: 'https://github.com/Harsh-BH/codestreet-2026',
    description:
      'Fulcrum — a neutral, closed-loop dispute and chargeback resolution engine. Researched Amex’s real dispute lifecycle down to the CBNOT/EPTRN/GRRCN record layouts, which surfaced that Amex has no arbitration or second presentment, and designed the HLD around its actual adjudication model.',
    technologies: ['System Design', 'Research', 'Python'],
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
    name: 'Kharagpur Data Science Hackathon 2026',
    result: 'Task A',
    period: 'December 2025 - January 2026',
    repoUrl: 'https://github.com/Harsh-BH/kdsh-2026',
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
  {
    name: 'Inter IIT Tech Meet 13.0 — Dream11',
    result: 'Mid-Prep problem statement',
    period: 'November 2024 - December 2024',
    description:
      'Engineered 20+ performance, venue and team-aggregated features across the full historical cricket dataset. Reached 112.9 MAE and 7.07 ACP match-wise by combining player-ranking and fantasy-point-distribution pipelines, and shipped a product UI with 5+ Gen AI features including a chatbot and team recommendations.',
    technologies: ['Python', 'Feature Engineering', 'Gen AI', 'React'],
  },
]
