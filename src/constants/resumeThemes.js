export const ATS_RESUME_THEMES = [
  {
    id: 'jervix-classic',
    name: 'Jervix Classic ATS',
    tag: 'Most Popular',
    description:
      'Single-column hierarchy with crisp cobalt-navy section rules for maximum ATS parser accuracy.',
    bestFor: 'Corporate, management & experienced professionals',
  },
  {
    id: 'executive-minimal',
    name: 'Executive Minimal',
    tag: 'Clean & Crisp',
    description:
      'High-contrast charcoal typography, generous whitespace, and clear leadership metrics emphasis.',
    bestFor: 'Senior roles & career transitions',
  },
  {
    id: 'modern-graduate',
    name: 'Modern Graduate',
    tag: 'Early Career',
    description:
      'Education-forward layout placing academic highlights, core skills, and projects upfront.',
    bestFor: 'Students, fresh graduates & first-time applicants',
  },
  {
    id: 'tech-impact',
    name: 'Technical & Impact',
    tag: 'Skills-First',
    description:
      'Compact header and categorized technical stack block optimized for keyword-rich roles.',
    bestFor: 'Engineering, product, data & technical roles',
  },
];

export const DEFAULT_RESUME_DATA = {
  id: 'default-resume',
  title: 'My ATS-Friendly Resume',
  themeId: 'jervix-classic',
  personal: {
    fullName: 'Aarav Sharma',
    jobTitle: 'Product & Software Specialist',
    email: 'aarav.sharma@example.com',
    phone: '+91 98765 43210',
    location: 'Bengaluru, India',
    linkedinUrl: 'linkedin.com/in/aaravsharma',
    portfolioUrl: 'github.com/aaravsharma',
  },
  summary:
    'Results-driven professional with 3+ years of experience building scalable digital workflows, collaborating across product and engineering teams, and improving customer retention by 22%.',
  experience: [
    {
      id: 'exp-1',
      role: 'Associate Product Specialist',
      company: 'Horizon Digital Systems',
      location: 'Bengaluru',
      startDate: 'Jan 2024',
      endDate: 'Present',
      bullets: [
        'Redesigned onboarding workflow across 4 core touchpoints, lifting user activation by 18% within two quarters.',
        'Partnered with engineering and QA teams to ship 12+ customer-requested features ahead of quarterly milestones.',
      ],
    },
    {
      id: 'exp-2',
      role: 'Operations Analyst',
      company: 'Apex Cloud Services',
      location: 'Remote',
      startDate: 'Jun 2022',
      endDate: 'Dec 2023',
      bullets: [
        'Automated weekly reporting pipelines using structured spreadsheets, saving 6 hours of manual work per week.',
        'Analyzed support ticket trends to resolve recurring onboarding friction, reducing repeat queries by 24%.',
      ],
    },
  ],
  skills: [
    {
      id: 'skill-1',
      category: 'Core Competencies',
      items: 'Product Strategy, ATS Optimization, Stakeholder Communication, Agile Delivery',
    },
    {
      id: 'skill-2',
      category: 'Tools & Platforms',
      items: 'Figma, Jira, SQL, Google Analytics, Notion, AI Prompt Engineering',
    },
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'B.Tech in Computer Science',
      institution: 'National Institute of Technology',
      year: '2022',
      details: 'First Class with Distinction · Technical Club Lead',
    },
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'Job Search & Application Tracker',
      link: 'github.com/aaravsharma/job-tracker',
      description:
        'Built a structured resume keyword checker and application pipeline tracker for early-career job seekers.',
    },
  ],
};
