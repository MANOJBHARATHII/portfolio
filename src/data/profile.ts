import { NavItem, ProfileData } from '../types';

export const navItems: NavItem[] = [
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'about', label: 'About', href: '#about' },
];

export const profileData: ProfileData = {
  name: 'Manoj S',
  brand: 'MANOJ.DEV',
  title: 'AI Engineer | Agentic AI and LLM Applications',
  heroLabel: "HELLO, I'M MANOJ",
  heroHeadingLines: ['AGENTIC', 'AI', 'ENGINEER'],
  heroAccentTitle: 'LLM APPLICATIONS',
  heroPositioning: 'Building Agentic Systems. Engineering Scalable AI Solutions.',
  heroDescription:
    'I build agentic RAG applications, tool-calling assistants, and multimodal AI systems with LangChain, LangGraph, FastAPI, and vector databases.',
  aboutHeading: 'ENGINEERING IDEAS INTO INTELLIGENT PRODUCTS.',
  aboutParagraphs: [
    "I'm an AI Engineer with a B.Tech in Artificial Intelligence and Machine Learning and hands-on experience across AI development and DevOps. I build agentic applications that combine LLMs, retrieval systems, tools, APIs, and cloud infrastructure.",
    'My work spans Agentic RAG, intent-based routing, multimodal assistants, semantic search, API security, Docker, CI/CD, and AWS deployments.',
  ],
  keywords: [
    'Agentic AI',
    'Agentic RAG',
    'Tool-Calling Agents',
    'FastAPI',
    'Vector Databases',
    'Cloud & DevOps',
    'Retrieval-Augmented Generation',
    'Large Language Models',
  ],
  resumeUrl: '/Manoj_S_Resume_AI_Engineer_Final.pdf',
  portraitUrl: '/manoj-profile.png',
  location: 'Chennai, Tamil Nadu, India',
  email: 'manojbhaarathii@gmail.com',
  phone: '9003735585',
  githubUrl: 'https://github.com/MANOJBHARATHII',
  linkedinUrl: 'https://linkedin.com/in/manoj-s-5a9779280',
  codeSnippet: {
    name: 'Manoj S',
    role: 'AI Engineer',
    backend: 'FastAPI',
    ai: 'Agentic RAG',
    focus: 'Building intelligent systems',
  },
  education: {
    degree: 'B.Tech – Artificial Intelligence & Machine Learning',
    institution: 'Hindusthan College of Engineering and Technology, Coimbatore',
    period: 'October 2022 – April 2026',
    cgpa: '7.65 / 10.00',
  },
  socials: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/MANOJBHARATHII',
      displayValue: 'github.com/MANOJBHARATHII',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/manoj-s-5a9779280',
      displayValue: 'linkedin.com/in/manoj-s-5a9779280',
    },
    {
      id: 'email',
      label: 'Email',
      href: 'mailto:manojbhaarathii@gmail.com',
      displayValue: 'manojbhaarathii@gmail.com',
    },
  ],
};
