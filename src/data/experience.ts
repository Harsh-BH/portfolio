// Roles and dates are from LinkedIn. Corra and AWL highlights are the SDE
// resume’s bullets word for word (public/Harsh-Bhatt-Resume.pdf); the other internships are role-level summaries with no
// metrics, because none are on record.
interface WorkExperience {
  company: string
  role: string
  period: string
  companyUrl: string
  description: string
  highlights?: string[]
  technologies: string[]
}

export const workExperiences: WorkExperience[] = [
  {
    company: 'Capital One',
    role: 'Incoming Associate Software Engineer',
    period: 'Starting Summer 2027',
    companyUrl: 'https://www.capitalone.com',
    description:
      'Joining as an Associate Software Engineer after graduating from IIT Kharagpur.',
    technologies: [],
  },
  {
    company: 'The Corra Club',
    role: 'Founding Software Engineer',
    period: 'August 2025 - Present',
    companyUrl: 'https://clubcorra.com',
    description:
      'Loyalty platform where members earn and spend one balance across partner brands. I build the NestJS services and own the AWS infrastructure.',
    highlights: [
      'Scaled platform and B2B NestJS services to 384K transactions and 34K users across 6 client surfaces (an Expo app, 4 consoles, a Shopify app)',
      'Held p95 at 91.9 ms over 2.4M monthly requests at 99.8% availability on Redis read caching and 4 Bull job queues, keeping redemption instant',
      'Exposed 46 MCP agent tools over JSON-RPC to claude.ai under self-hosted OAuth 2.1, letting partners query loyalty data in natural language',
      'Migrated both services and S3 to AWS Mumbai on 264 idempotent migrations, with concurrent index builds, avoiding a maintenance window',
    ],
    technologies: [
      'TypeScript',
      'NestJS',
      'PostgreSQL',
      'Redis',
      'AWS',
      'React Native',
    ],
  },
  {
    company: 'AWL, Inc.',
    role: 'AI Engineer (Intern)',
    period: 'May 2026 - July 2026',
    companyUrl: 'https://awl.co.jp/en/',
    description:
      'Turned 7 overlapping store cameras into one identity per person on a metre-scale floor plan, for footfall and dwell analytics. Received a pre-placement offer.',
    highlights: [
      'Lifted world-space HOTA from 34% to 70% over 79 runs by wiring YOLO11x, SOLIDER and RTMPose adapters into an 8-stage cached pipeline',
      'Drove identity F1 from 0.48 to 0.89 across 7 cameras by matching people on appearance and rejecting any pair over 3 m apart in world space',
      'Merged 19/19 tracks across cameras, cutting ID switches from 15 to 2, under a dual-band AND on self-calibrated SigLIP2 and SOLIDER cosines',
      'Shipped a LiveKit voice agent on OpenRouter’s Gemini and Qwen3-VL, plus 52 REST endpoints and a Next.js dashboard, as Docker images on EC2',
    ],
    technologies: ['Python', 'PyTorch', 'Computer Vision', 'FastAPI', 'Docker'],
  },
  {
    company: 'Momento (Humora Technologies)',
    role: 'Software Engineer (Intern)',
    period: 'February 2026 - April 2026',
    companyUrl: 'https://www.momentomemories.com/',
    description:
      'Shipped features on a collaborative event photo-sharing platform — real-time guest uploads, QR-based gallery joins and the media storage and delivery path behind them.',
    technologies: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'S3'],
  },
  {
    company: 'Azisly.ai',
    role: 'AI Engineer (Intern)',
    period: 'October 2025 - February 2026',
    companyUrl: 'https://azisly.ai/',
    description:
      'Built the LLM layer behind an AI career coach — retrieval pipelines, prompt and evaluation harnesses, and the serving path that put them in front of users.',
    technologies: ['Python', 'LLMs', 'RAG', 'FastAPI'],
  },
  {
    company: 'Deakin University',
    role: 'Research Intern',
    period: 'March 2025 - July 2025',
    companyUrl: 'https://www.deakin.edu.au',
    description:
      "Built a quantum classifier using amplitude encoding — 100% accuracy on Iris subsets via a quantum interference circuit, run on IBM's 5-qubit hardware under strict gate constraints. Designed 75-gate circuits with decomposed Toffoli/SWAP gates and improved non-linear dataset accuracy by 7% with quantum feature maps. Selected through IIT Kharagpur's Foreign Training Program.",
    technologies: ['Qiskit', 'Python', 'QML', 'IBM Quantum'],
  },
  {
    company: 'wiZe (myLamp AI)',
    role: 'Full-stack Developer (Intern)',
    period: 'August 2024 - October 2024',
    companyUrl: 'https://wize.co.in/',
    description:
      'Built product interfaces for an AI recruitment platform — the CV reviewer and mock-interview flows — in Next.js and TypeScript, styled with SCSS and backed by MongoDB.',
    technologies: ['Next.js', 'TypeScript', 'SCSS', 'MongoDB'],
  },
]
