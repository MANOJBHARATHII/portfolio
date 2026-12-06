import { ExperienceItem } from '../types';

export const experienceData: ExperienceItem[] = [
  {
    id: 'cloudnexaa',
    number: '01',
    role: 'DevOps Engineer Intern',
    company: 'CloudNexaa Technologies',
    period: 'September 2026 – Present',
    isCurrent: true,
    responsibilities: [
      'Containerized AI/ML and backend applications using Docker.',
      'Built and maintained CI/CD pipelines using Git and GitHub.',
      'Deployed and monitored backend services on AWS.',
      'Debugged deployment issues with development teams.',
    ],
    tags: ['Docker', 'CI/CD', 'Git & GitHub', 'AWS', 'Monitoring'],
    accent: 'lime',
  },
  {
    id: 'scidaforest',
    number: '02',
    role: 'AI Developer Intern',
    company: 'Scidaforest',
    location: 'Chennai',
    period: 'April 2026 – August 2026',
    isCurrent: false,
    responsibilities: [
      'Built and deployed Python machine learning models for predictive analytics.',
      'Worked on client-focused AI use cases.',
      'Converted AI requirements into working product prototypes.',
      'Collaborated with engineering teams on maintainable cloud deployments.',
    ],
    tags: ['Python', 'Machine Learning', 'Predictive Analytics', 'AI Prototyping'],
    accent: 'pink',
  },
];
