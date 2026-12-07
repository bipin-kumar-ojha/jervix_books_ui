import { SITE_CONFIG } from '../config';

const { resumeThatGetsNoticed } = SITE_CONFIG.books;

export const DASHBOARD_BOOKS = [
  {
    id: 'resume-that-gets-noticed',
    title: resumeThatGetsNoticed.title,
    subtitle: 'Build a Resume That Shows Your Real Value.',
    author: 'Bipin Kumar',
    category: 'Career & Job Search',
    format: resumeThatGetsNoticed.formatOnlyLabel,
    regularPrice: resumeThatGetsNoticed.regularPrice,
    offerPrice: resumeThatGetsNoticed.offerPrice,
    currencySymbol: resumeThatGetsNoticed.currencySymbol,
    coverImage: resumeThatGetsNoticed.coverImage,
    amazonUrl: resumeThatGetsNoticed.amazonUrl,
    isFeatured: true,
    isAvailable: true,
    synopsis:
      'A practical, step-by-step eBook guide with 10 chapters, complete resume examples, AI prompts, templates, and a 7-day action plan.',
    chaptersPreview: [
      'Chapter 1: How Modern Resumes Are Read',
      'Chapter 2: Choosing the Right Resume Structure',
      'Chapter 3: Building Your Resume Step by Step',
      'Chapter 4: Turning Duties into Achievements',
      'Chapter 5: Making Your Resume ATS-Friendly',
      'Chapter 6: Using AI Tools as Your Resume Assistant',
      'Chapter 7: Improving Your LinkedIn Profile',
      'Chapter 8: Preparing for Job Interviews',
      'Chapter 9: Applying Strategically',
      'Chapter 10: Your 7-Day Action Plan',
    ],
  },
  {
    id: 'interview-linkedin-mastery',
    title: 'Interview & LinkedIn Mastery',
    subtitle: 'Turn Shortlisted Resumes Into Confident Offers.',
    author: 'Jervix Publications',
    category: 'Career Growth · Related eBook',
    format: 'eBook · Upcoming',
    coverImage: resumeThatGetsNoticed.coverImage,
    isFeatured: false,
    isAvailable: false,
    synopsis:
      'A focused companion guide on optimizing your LinkedIn profile, framing behavioral interview stories, and negotiating opportunities.',
  },
  {
    id: 'ai-prompts-job-search',
    title: 'AI Prompts Playbook for Job Seekers',
    subtitle: 'Practical Prompts for Resumes, Cover Letters & Outreach.',
    author: 'Jervix Publications',
    category: 'AI & Productivity · Related eBook',
    format: 'eBook · Upcoming',
    coverImage: resumeThatGetsNoticed.coverImage,
    isFeatured: false,
    isAvailable: false,
    synopsis:
      'Structured prompt templates to tailor applications ethically, research target companies, and practice interview Q&A.',
  },
];
