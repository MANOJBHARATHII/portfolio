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
  title: 'Software Development Engineer | AI/ML Engineer',
  heroLabel: "HELLO, I'M MANOJ",
  heroHeadingLines: ['SOFTWARE', 'DEVELOPMENT', 'ENGINEER'],
  heroAccentTitle: 'AI / ML ENGINEER',
  heroPositioning: 'Building Intelligent Systems. Engineering Scalable Solutions.',
  heroDescription:
    'I engineer intelligent applications and scalable backend systems using Python, Generative AI, and modern software technologies.',
  aboutHeading: 'ENGINEERING IDEAS INTO INTELLIGENT PRODUCTS.',
  aboutParagraphs: [
    "I'm a Software Development Engineer with a background in Artificial Intelligence and Machine Learning. I enjoy building backend systems, exploring Generative AI, and developing intelligent applications that solve practical problems.",
    'My interests include Agentic AI, RAG architectures, API engineering, cloud infrastructure, and scalable software development.',
  ],
  keywords: [
    'Backend Engineering',
    'Agentic AI',
    'Retrieval-Augmented Generation',
    'Large Language Models',
    'API Development',
    'Cloud & DevOps',
    'AI Automation',
  ],
  resumeUrl: '/Manoj_S_Resume_Aligned.pdf',
  portraitUrl: '/manoj-profile.png',
  location: 'Chennai, Tamil Nadu, India',
  email: 'manojbhaarathii@gmail.com',
  phone: '9003735585',
  githubUrl: 'https://github.com/MANOJBHARATHII',
  linkedinUrl: 'https://linkedin.com/in/manoj-s-5a9779280',
  codeSnippet: {
    name: 'Manoj S',
    role: 'AI/ML Engineer',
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
