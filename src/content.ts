import {
  BrainCircuit,
  ChartColumn,
  DatabaseZap,
  GraduationCap,
  Languages,
  LayoutDashboard,
  ListFilter,
  MapPin,
  Map as MapIcon,
  Mountain,
  Search,
  Server,
  ShieldCheck,
  Workflow,
  type LucideIcon,
} from 'lucide-react'

/**
 * All copy and data for the site lives here, so text can change without touching components.
 * Thesis facts come from the thesis itself (chapter 8, evaluation) and the utb-assistant repo
 * (README.md, backend/docs/Architecture.md, backend/docs/EVAL_RESULTS.md). Where they differ,
 * the thesis wins, because it's the version others can read.
 */

/**
 * Outside proof for the thesis. Fill in the address of the thesis in the UTB repository and of
 * the NXP award announcement; links to them appear on the case study and About pages once set.
 */
export const thesisLinks = {
  thesis: null as string | null,
  award: null as string | null,
}

export const profile = {
  name: 'Michal Kopčil',
  // The non-breaking space keeps "on RAG" together on phones.
  role: 'Fullstack Developer focused on RAG',
  stack: 'Python · React · TypeScript',
  intro:
    'For my master’s thesis I built a Czech RAG assistant end to end, from raw website data to a deployed and evaluated system on one GPU server. The thesis won the NXP Award. At Chyron, I build React and TypeScript interfaces for live TV broadcasting.',
  /** Portrait beside the hero text. While null, the hero is text only. */
  photo: {
    src: '/michal-kopcil.webp',
    squareSrc: '/michal-kopcil-square.webp',
    alt: 'Michal Kopčil smiling outdoors, with a black dog in the background',
    width: 683,
    height: 854,
  } as Photo | null,
  location: 'Brno, Czech Republic',
  email: 'kopcil.misa@gmail.com',
  linkedin: 'https://www.linkedin.com/in/michal-kopcil1/',
  cv: {
    en: { href: '/cv/CV_Michal_Kopcil_EN.pdf', size: '333 KB' },
    cz: { href: '/cv/CV_Michal_Kopcil_CZ.pdf', size: '364 KB' },
  },
} as const

/**
 * Hero portrait in /public. src is a 4:5 crop for desktop; squareSrc is a tighter square crop
 * for the small version on phones. width and height are those of src. position is the CSS
 * object-position, for photos whose crop doesn't match the frame exactly.
 */
export type Photo = {
  src: string
  squareSrc?: string
  alt: string
  width: number
  height: number
  position?: string
}

/** Short facts shown as chips under the hero text. */
export const highlights: ReadonlyArray<{ text: string; icon: LucideIcon }> = [
  { text: 'Ing. (MSc) Software Engineering · 2026', icon: GraduationCap },
  { text: '2+ years of commercial React and TypeScript', icon: LayoutDashboard },
  { text: 'Brno', icon: MapPin },
]

/** Trace card on the case study: the production request path, written as a schematic trace. */
export const trace = {
  query: 'Kdy má otevřeno studijní oddělení?',
  translation: 'When is the study office open?',
  steps: [
    { stage: 'Embed', detail: 'BGE-M3 + 3× BM25', value: '1024-d' },
    { stage: 'Search', detail: '8 lists, RRF in Qdrant', value: '160 candidates' },
    { stage: 'Rerank', detail: 'Cross-encoder scores 80', value: 'top 20' },
    { stage: 'Guard', detail: 'Answer, hedge or refuse', value: 'score ≥ 0.15' },
    { stage: 'Generate', detail: 'qwen3:14b, streamed', value: '1.4 s' },
  ],
  /** Floating badges on the trace card: facts about the pipeline it shows. */
  hostingBadge: 'Self-hosted LLM',
  retrievalBadge: '90.8% retrieval accuracy',
  footnote:
    'Schematic of the production pipeline, not a live log. 1.4 s is the median time to first token.',
} as const

export type RouteId = 'home' | 'projects' | 'case-study' | 'about' | 'not-found'

export type Route = {
  id: RouteId
  path: string
  label: string
  title: string
  description: string
  /** Shown in the page switch. */
  nav: boolean
  /** Nav item to highlight for pages that are not in the switch themselves. */
  parent?: RouteId
}

export const routes: readonly Route[] = [
  {
    id: 'home',
    path: '/',
    label: 'Home',
    nav: true,
    title: 'Michal Kopčil · Fullstack Developer (RAG, Python, React)',
    description:
      'Fullstack developer from Brno. For my master’s thesis I built a Czech RAG assistant end to end; at Chyron I build React and TypeScript interfaces for live TV.',
  },
  {
    id: 'projects',
    path: '/projects',
    label: 'Projects',
    nav: true,
    title: 'Projects · Michal Kopčil',
    description:
      'Selected work: a Czech RAG assistant built end to end, an AI analysis of news articles in progress, and frontends for live TV broadcasting software.',
  },
  {
    id: 'case-study',
    path: '/projects/utb-assistant',
    label: 'UTB Assistant',
    nav: false,
    parent: 'projects',
    title: 'UTB Assistant: a Czech RAG chatbot · Michal Kopčil',
    description:
      'Case study: a Czech RAG chatbot built without frameworks. Hybrid retrieval, reranking, a local LLM and evaluation.',
  },
  {
    id: 'about',
    path: '/about',
    label: 'About',
    nav: true,
    title: 'About · Michal Kopčil',
    description:
      'About Michal Kopčil: what I bring, how I work with AI agents, education and languages.',
  },
]

export const notFound = {
  title: 'Page not found · Michal Kopčil',
  description: 'This page does not exist.',
}

/**
 * Demo recording in /public/demo/. Use a silent .mp4 or .webm (no audio track) and set width and
 * height to the file's real size. kind: 'live' = recorded on the deployed system; 'mock' = the
 * frontend's demo mode with prepared answers.
 */
export const demo: DemoMedia = {
  src: '/demo/utb-assistant-faq.mp4',
  poster: '/demo/utb-assistant-faq-poster.webp',
  kind: 'live',
  width: 390,
  height: 616,
  alt: 'Screen recording of UTB Assistant answering questions in Czech about study office hours, a teacher’s contact details and scholarships, with the sources under each answer.',
}

export type DemoMedia = {
  src: string | null
  poster?: string
  kind: 'live' | 'mock'
  width: number
  height: number
  alt: string
}

/* ---------- Home ---------- */

export const featured = {
  title: 'UTB Assistant',
  summary:
    'A Czech chatbot for the website of the Faculty of Applied Informatics in Zlín. It answers only from the faculty’s own pages and PDFs, and says so when they don’t cover the question.',
  facts: [
    'Master’s thesis, winner of the NXP Award',
    'Python, Qdrant, Ollama and React, built without LangChain or LlamaIndex to control every stage',
    '90.8% retrieval accuracy on paraphrased Czech questions',
    'Layered protection against misuse: prompt-injection rules and tests, refusals, rate limits',
  ],
} as const

export const caseStudyPath = '/projects/utb-assistant'

/** Skill groups shown on Home. */
export const skills = [
  {
    title: 'Python and AI',
    icon: BrainCircuit,
    items: [
      'RAG',
      'Hybrid retrieval (BM25 + dense, RRF)',
      'Reranking',
      'Embeddings (BGE-M3)',
      'Qdrant',
      'Ollama',
      'Open-source LLMs',
      'PyTorch',
      'Claude API',
      'Structured output (Pydantic)',
      'Prompt engineering',
      'LLM evaluation and ablations',
      'FastAPI',
    ],
  },
  {
    title: 'Frontend',
    icon: LayoutDashboard,
    items: [
      'React',
      'TypeScript',
      'JavaScript',
      'HTML and CSS',
      'Vite',
      'MUI (DataGrid Pro)',
      'Tailwind',
      'shadcn/ui',
      'Jotai',
      'Storybook',
      'Component testing',
      'Render performance',
      'Streaming UI',
      'Accessibility',
    ],
  },
  {
    title: 'Workflow and tools',
    icon: Workflow,
    text: 'AI-first with Claude Code: I write the specs, review every diff and verify with tests.',
    items: [
      'Claude Code',
      'Git (GitHub, GitLab)',
      'CI',
      'SQL (PostgreSQL, MySQL)',
      'Docker',
      'Linux',
      'GCP',
    ],
  },
] as const satisfies ReadonlyArray<{
  title: string
  icon: LucideIcon
  /** Optional sentence shown above the badges. */
  text?: string
  items: readonly string[]
}>

export type Project = {
  id: string
  title: string
  kind: string
  summary: string
  tags: readonly string[]
  /** Why there is no link, for work that can't be shown publicly. */
  note?: string
  /** Set for work that isn't finished yet. */
  status?: string
  /** Background behind an "i" button: why the project exists and how it's built. */
  info?: { title: string; paragraphs: readonly string[] }
}

/** Projects listed under the featured one. */
export const otherProjects: readonly Project[] = [
  {
    id: 'newsan',
    title: 'NewsAn: AI analysis of news articles',
    kind: 'Personal project',
    status: 'In progress',
    summary:
      'The goal: paste a link to a news article and get a structured analysis of its claims, its stance on people, organisations and topics, and its intent and tone. I’m building the hand-annotated evaluation set first, then the pipeline on the Claude API with Pydantic models for structured output.',
    tags: ['Python', 'Claude API', 'Pydantic', 'FastAPI', 'React'],
    info: {
      title: 'Why NewsAn',
      paragraphs: [
        'It won’t tell you whether an article is true. It shows what stance the article takes and who holds it, the author or someone they quote, so the slant is visible at a glance.',
        'A Python pipeline built around an LLM, Czech news first. The evaluation set comes before the features, so every prompt or model change can be measured from day one.',
      ],
    },
  },
  {
    id: 'newsticker',
    title: 'Frontends for live TV broadcasting',
    kind: 'Commercial work at Chyron',
    summary:
      'React and TypeScript modules of NewsTicker (Headlines, Finance and Lottery) and CAMIO, with performance work on grids with tens of thousands of rows and refactoring of shared components and forms.',
    tags: ['React', 'TypeScript', 'MUI', 'Performance'],
    note: 'Internal product, no public demo',
  },
  {
    id: 'ui-library',
    title: 'Company UI component library',
    kind: 'Commercial work at Chyron',
    summary:
      'Components on top of MUI with Storybook documentation, custom React hooks and component tests.',
    tags: ['React', 'MUI', 'Storybook', 'Testing'],
    note: 'Internal product, no public demo',
  },
]

export const experience = [
  {
    period: '11/2024 – now',
    role: 'Frontend Developer (Medior)',
    company: 'Chyron',
    place: 'Brno',
    text: 'Chyron makes software for live TV broadcasting. I build the React and TypeScript frontends of NewsTicker (its Headlines, Finance and Lottery modules) and CAMIO. Grids with tens of thousands of rows used to take 10–15 s to render; after my optimisation they take hundreds of milliseconds. I also refactor shared components and forms.',
  },
  {
    period: '07/2023 – 12/2023',
    role: 'Frontend Developer (Junior)',
    company: 'Chyron',
    place: 'Brno',
    text: 'Components for the company UI library on MUI, with Storybook docs, custom React hooks and component tests.',
  },
  {
    period: '2022 – 2023',
    role: 'IT Support',
    company: 'AMAX',
    place: 'Brno',
    text: 'Administration of computers and office software, hardware and software repairs, SQL queries.',
  },
] as const

/* ---------- Case study ---------- */

export const caseStudy = {
  title: 'UTB Assistant',
  summary:
    'A Czech RAG chatbot for the website of the Faculty of Applied Informatics, Tomas Bata University in Zlín. I built it end to end for my master’s thesis: data cleaning, retrieval, evaluation, the API and the streaming React UI.',
  meta: ['Master’s thesis, 2026', 'NXP Award for an exemplary thesis'],
  requirements: [
    {
      title: 'Grounded answers only',
      icon: ShieldCheck,
      text: 'Everything comes from faculty pages and PDFs. When they don’t cover it, a fixed refusal.',
    },
    {
      title: 'Local models on one GPU server',
      icon: Server,
      text: 'University data, GDPR and cost rule out external LLM APIs.',
    },
    {
      title: 'Czech as students write it',
      icon: Languages,
      text: 'Informal phrasing, typos and missing diacritics are the norm, not edge cases.',
    },
  ],
  stack: [
    'Python',
    'FastAPI',
    'Qdrant',
    'BGE-M3',
    'BM25',
    'Cross-encoder reranker',
    'Ollama',
    'qwen3:14b',
    'React 19',
    'GCP, NVIDIA L4',
  ],
  problem: [
    'The faculty website adds up to roughly 104,000 searchable chunks of pages, PDFs and study-programme data. Students ask about it in informal Czech, often with typos or without diacritics.',
    'A general-purpose LLM will happily invent a deadline. This one had to answer only from faculty sources, run on a single GPU server without external APIs, and refuse when the sources don’t cover the question.',
  ],
} as const

export type FlowStep = {
  title: string
  text: string
  detail: string
}

export const flows = {
  question: {
    label: 'Answering a question',
    steps: [
      {
        title: 'Question',
        text: 'A student types a question into the React app.',
        detail: 'Caddy passes it to a FastAPI backend, rate-limited per IP.',
      },
      {
        title: 'FAQ cache',
        text: 'Common questions get a prepared answer straight away, without calling the LLM.',
        detail:
          'A hit needs cosine similarity of at least 0.78 and a clear lead over the next-best match.',
      },
      {
        title: 'Hybrid search',
        text: 'Qdrant searches by meaning and by exact words at once and merges the results.',
        detail:
          'BGE-M3 dense vectors plus three BM25 variants (raw, Czech lemmas, title-weighted), plus diacritic-free copies when the query has diacritics. Up to 8 lists fused with Reciprocal Rank Fusion into 160 candidates.',
      },
      {
        title: 'Rerank',
        text: 'A cross-encoder reads the query next to each candidate and re-orders them.',
        detail: 'BGE-reranker-v2-m3 in FP16 scores the top 80 and keeps 20.',
      },
      {
        title: 'Guardrails',
        text: 'The best reranker score decides what happens next: answer, answer with a warning, or refuse.',
        detail:
          'Below 0.15 the reply is a fixed “not enough information” sentence and the LLM is never called.',
      },
      {
        title: 'Answer',
        text: 'qwen3:14b writes the answer from the retrieved context only and streams it to the browser.',
        detail:
          'Runs locally in Ollama with a 16k context, streamed token by token as NDJSON. Median time to first token: 1.4 s.',
      },
    ],
  },
  indexing: {
    label: 'Indexing the website',
    steps: [
      {
        title: 'Sources',
        text: 'An export of the faculty website from Elasticsearch, the PDFs it links to, and the study-programme finder.',
        detail: 'Re-indexing is incremental: unchanged chunks are skipped by content hash.',
      },
      {
        title: 'Clean',
        text: 'Raw pages become clean text with metadata about what each one is.',
        detail:
          'Page category, degree level, academic year and publish date, later used to prefer canonical, recent pages over old news.',
      },
      {
        title: 'Chunk',
        text: 'Pages are split along their sections into 9 kinds of chunks: text, tables, PDF rows, contacts, events and more.',
        detail: 'PDF tables are chunked row by row and contacts one person per chunk.',
      },
      {
        title: 'Store',
        text: 'Every chunk gets one dense and three sparse vectors in Qdrant.',
        detail:
          '~104k chunks and ~414k vectors, with int8 quantization, kept in RAM. The LLM, embedder and reranker share one 24 GB GPU.',
      },
    ],
  },
} as const satisfies Record<string, { label: string; steps: readonly FlowStep[] }>

export const atAGlance = [
  'One GCP VM with an NVIDIA L4 (24 GB)',
  'No external LLM APIs, no LangChain or LlamaIndex',
  '~104k chunks and ~414k vectors in Qdrant',
  'Streaming FastAPI backend, React 19 frontend',
  'Guarded against misuse: prompt-injection and prompt-leak tests, rate limits, API key kept behind the proxy',
] as const

export const results = {
  stats: [
    {
      value: '90.8%',
      label: 'retrieval accuracy',
      detail:
        'Share of 131 paraphrased Czech questions (informal, misspelled, short, rephrased) where the retrieved chunks include a correct source.',
    },
    {
      value: '4.9%',
      label: 'unfaithful answers',
      detail:
        '11 of 225 answers flagged by an LLM judge (qwen3:14b) against the retrieved context. The other 95.1% were fully or partly grounded.',
    },
    {
      value: '79.8%',
      label: 'synthetic recall@15',
      detail:
        'Share of 168 hand-reviewed questions, generated from random chunks across 10 kinds of content, that find their source chunk in the top 15.',
    },
    {
      value: '1.4 s',
      label: 'to first token',
      detail: 'Median for a single question on the NVIDIA L4.',
    },
  ],
  models: {
    title: 'Six open-source LLMs, same retrieval, one judge',
    text: 'Share of answered questions where every claim is backed by the retrieved context. Refusals are counted separately. This comparison ran before the final retrieval changes, so the production numbers above are higher.',
    // Thesis, table 8.5: the F % column (faithful / answered questions).
    rows: [
      { model: 'qwen3:14b', faithful: 83.2, chosen: true },
      { model: 'qwen3:4b', faithful: 80.7 },
      { model: 'llama3.1:8b', faithful: 79.6 },
      { model: 'gemma4-26b-a4b', faithful: 77.9 },
      { model: 'gemma3:4b', faithful: 76.3 },
      { model: 'phi4-mini', faithful: 57.8 },
    ],
    note: 'qwen3:4b comes close but refused 28.2% of questions. Gemma 4 had the most fully or partly grounded answers (92.3% against 89.1%) and better Czech, but it needs about 18 GB of VRAM against 9 GB, on a GPU shared with the embedder and reranker.',
  },
} as const

export const decisions = [
  {
    title: 'Search by meaning and by words',
    icon: Search,
    text: 'Czech inflects heavily and students skip diacritics, so vectors alone miss exact terms. Dense BGE-M3 search runs next to three BM25 variants, and Qdrant merges them.',
  },
  {
    title: 'A bigger reranker pool instead of hand-written rules',
    icon: ListFilter,
    text: 'My query-specific heuristics were making up for a reranker that only saw 20 candidates. With 80, the plain pipeline scored higher without them, so I took them out of production. Time to first token dropped 47% and faithfulness rose 4.3 points.',
  },
  {
    title: 'Refuse rather than guess',
    icon: ShieldCheck,
    text: 'The reranker score is checked before the LLM runs. When nothing relevant was found, the reply is a fixed refusal, not a confident made-up answer.',
  },
] as const

/* ---------- About ---------- */

export const about = {
  paragraphs: [
    'I’m a developer from Brno. Most of my commercial work is React and TypeScript at Chyron. Python is what I’ve used for years on my own projects, and my master’s thesis got me into RAG, which I keep building on.',
    'To me, good software is the kind you stop noticing: it’s fast, it’s honest about what it doesn’t know, and it simply works.',
  ],
  strengths: [
    {
      title: 'Frontends that hold up',
      icon: LayoutDashboard,
      text: 'React and TypeScript in production broadcast software: grids with tens of thousands of rows brought from 10–15 s to hundreds of milliseconds by measuring and removing re-renders, shared components and forms refactored for reuse.',
    },
    {
      title: 'RAG from data to answer',
      icon: DatabaseZap,
      text: 'Cleaning a large Elasticsearch export, hybrid retrieval with reranking, local LLMs in Ollama, a streaming FastAPI backend and the React UI on top.',
    },
    {
      title: 'Decisions backed by numbers',
      icon: ChartColumn,
      text: 'A custom evaluation set, ablations of each pipeline stage and an LLM judge. Every retrieval change is logged with its eval results.',
      /** Adds a link to the thesis once thesisLinks.thesis is set. */
      thesisLink: 'Ablations in the thesis',
    },
  ],
  workflow: {
    title: 'AI-first, with every diff reviewed',
    text: 'I work with Claude Code every day. I write the specs and the plan, agents help with the implementation, and I review every change and verify it with tests.',
    steps: [
      {
        title: 'Think',
        text: 'I own the architecture, the specs and the plan. A separate agent challenges the design before anything is built.',
      },
      {
        title: 'Build',
        text: 'I implement with agents as pair programmers and review every change they make.',
      },
      {
        title: 'Verify',
        text: 'Every change is checked with tests and a UI comparison before it lands.',
      },
    ],
    footnote: 'I also set up the agents’ tooling: skills, hooks and MCP servers.',
  },
  education: [
    {
      period: '2024 – 2026',
      degree: 'Ing. (MSc) in Software Engineering',
      school: 'Tomas Bata University in Zlín',
      thesis: 'Thesis: UTB Assistant, winner of the NXP Award',
    },
    {
      period: '2020 – 2024',
      degree: 'Bc. (BSc) in Information Technology',
      school: 'Brno University of Technology',
    },
  ],
  /** CEFR level as a step from 1 (A1) to 6 (C2). */
  languages: [
    { name: 'Czech', level: 'Native', step: 6 },
    { name: 'English', level: 'B2', note: 'FCE', step: 4 },
    { name: 'German', level: 'A2', step: 2 },
  ],
  interests: [
    { name: 'Bouldering', text: 'Problem solving, but vertical', icon: Mountain },
    { name: 'Travel', text: 'Including the GR1 trail on Madeira', icon: MapIcon },
  ],
} as const
