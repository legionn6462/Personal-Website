/**
 * Every piece of copy and project data on the site lives here.
 * Components read from this file — edit content here, not in the views.
 */

export type ViewId = 'home' | 'work' | 'about' | 'contact'

export const VIEWS: { id: ViewId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export const PROFILE = {
  name: 'Akash Cherala',
  location: 'Austin, TX',
  school: 'McNeil High School',
  gradYear: 'Class of 2029',
  focus: 'Software engineering, AI/ML, and quantitative finance.',
  heroLine: 'Turning uncertainty into something you can build on.',
  /**
   * The phrase within heroLine that carries the accent color. Must appear in
   * heroLine verbatim; if it doesn't, the line just renders with no highlight.
   */
  heroAccent: 'build on.',
  about: [
    "I'm a high schooler in Austin, TX who works across software engineering, AI/ML, and quantitative finance. I founded and shipped Axiom Studios, an award-winning venture building AI-powered physics simulations and interactive learning tools, and I co-founded SiteForge, a web development business that builds and deploys custom sites for clients.",
    "I've also done reinforcement learning research for quantitative finance through the Aspiring Scholars Directed Research Program under Dr. Huifang Qin.",
    'Outside of building I compete in math (AIME qualifier, AMC 10 top 2.5%, Mu Alpha Theta, QED) and stay active in Debate, DECA, and Boy Scouts (Star rank).',
  ],
}

export const CONTACT = {
  email: 'akashcherala6462@gmail.com',
  github: 'https://github.com/legionn6462',
  linkedin: 'https://www.linkedin.com/in/akash-cherala-b67216393/',
}

/** Filters are derived from these tags — keep tags consistent with FILTERS. */
export type Filter = 'All' | 'AI-ML' | 'Web' | 'Research'

export const FILTERS: Filter[] = ['All', 'AI-ML', 'Web', 'Research']

export type Project = {
  id: string
  title: string
  role?: string
  award?: string
  /** Drives the filter buttons. */
  categories: Exclude<Filter, 'All'>[]
  /** Shown on the card as mono chips. */
  tags: string[]
  description: string
}

export const PROJECTS: Project[] = [
  {
    id: 'axiom-studios',
    title: 'Axiom Studios',
    role: 'Founder',
    award: 'Award-winning',
    categories: ['AI-ML'],
    tags: ['AI/ML', 'Python', 'JavaScript'],
    description:
      'Founded and shipped a venture building AI-powered physics simulations and interactive learning tools. Recognized at a competitive engineering competition sponsored by Hudson River Trading, securing over $1,450 in innovation grant funding and professional software backing out of a field of hundreds of teams.',
  },
  {
    id: 'siteforge',
    title: 'SiteForge',
    role: 'Co-Founder',
    categories: ['Web'],
    tags: ['Web', 'JavaScript', 'Git'],
    description:
      'A web development business that builds and deploys custom sites for clients. I handle development, deployment, and client work.',
  },
  {
    id: 'sage',
    title: 'Sage',
    award: '1st place',
    categories: ['AI-ML', 'Web'],
    tags: ['AI/ML', 'Web'],
    description:
      'AI-powered web platform making information and digital help more accessible for senior citizens. Built with one other developer; won 1st place and a $1,000 grant at the Gen Links Innovation Challenge.',
  },
  {
    id: 'rl-quant',
    title: 'RL Research for Quant Finance',
    categories: ['Research'],
    tags: ['Research', 'Python'],
    description:
      'ASDRP research under Dr. Huifang Qin: ensemble methods (PPO, SAC, DDPG) for portfolio optimization, evaluated with Sharpe, Sortino, and Calmar ratios.',
  },
]

export const SKILLS = [
  'Python',
  'JavaScript',
  'Java',
  'HTML/CSS',
  'Git',
  'GitHub',
  'AI/ML',
  'Reinforcement Learning',
  'Quantitative Finance',
  'Mathematics',
]
