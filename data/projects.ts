export type Project = {
  slug: string
  title: string
  fullTitle: string
  displayTitle: string
  projectNumber: string
  category: string
  cats: string[]
  year: string
  duration: string
  role: string
  tech: string[]
  /** Configure the GitHub repository URL here when public; empty hides the link. */
  githubUrl?: string
  /** Configure a live deployment URL here when available; empty hides the link. */
  liveUrl?: string
  summary: string
  subtitle: string
  alt: string
  images: string[]
  overview: string
  problem: string
  objectives: string[]
  roleDetails: string
  approach: string
  features: string[]
  architecture: string[]
  contributions: string[]
  results: string
  implementation: string[]
  learnings: string[]
}

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''
const img = (s: string) => [1, 2, 3].map((n) => `${basePath}/assets/projects/${s}-${n}.jpg`)

export const projects: Project[] = [
  {
    slug: 'leaveflow',
    title: 'LeaveFlow',
    fullTitle: 'LeaveFlow — Employee Leave Management System',
    displayTitle: 'LEAVEFLOW',
    projectNumber: 'PROJECT 01',
    category: 'Full Stack / AngularJS & PostgreSQL',
    cats: ['Full Stack', 'Frontend', 'Backend', 'Angular', 'Node.js'],
    duration: 'Full Stack Web App',
    year: '2026',
    role: 'Full Stack Developer',
    tech: [
      'AngularJS 1.8',
      'JavaScript',
      'Express.js',
      'Node.js',
      'PostgreSQL',
      'REST API',
      'JWT Authentication',
      'Bootstrap 5',
    ],
    githubUrl: '',
    liveUrl: '',
    summary:
      'A full-stack employee leave management system that allows employees to apply for leave, monitor leave balances, and track request statuses while administrators manage employees and approve or reject leave requests.',
    subtitle: 'AngularJS 1.8 · Node.js · Express.js · PostgreSQL',
    alt: 'LeaveFlow employee leave management SaaS dashboard displaying calendar, leave balances, and approval statuses',
    images: img('leaveflow'),
    overview:
      'LeaveFlow is a full-stack employee leave management system built to streamline how organizations submit, validate, and approve time-off requests. Employees can apply for full-day or half-day leave, monitor remaining leave balances, and cancel or track requests in real time, while administrators oversee employee directories, enforce quota and overlap rules, and review department leave reports.',
    problem:
      'Manual spreadsheet-based or email-driven leave tracking leads to scheduling conflicts, miscalculated leave balances, slow approval turnaround, and limited visibility into team availability across departments.',
    objectives: [
      'Build separate authenticated workflows for employees and administrators using JWT-based role authorization',
      'Enforce server-side leave overlap detection and leave quota validation in PostgreSQL before persisting requests',
      'Deliver a responsive, intuitive interface for leave applications, balance monitoring, half-day requests, and admin reporting',
    ],
    roleDetails:
      'End-to-end full-stack implementation across the AngularJS 1.8 + Bootstrap 5 frontend, Express.js REST APIs, JWT authentication middleware, and PostgreSQL relational schema design.',
    approach:
      'Structured the application with clear separation between a modular AngularJS client and a stateless Node.js/Express REST API backed by normalized PostgreSQL tables, ensuring strict validation at both the form and API layers.',
    features: [
      'Employee and administrator roles',
      'JWT-based authentication',
      'Employee leave application',
      'Leave balance tracking',
      'Half-day leave support',
      'Leave request cancellation',
      'Admin approval and rejection workflow',
      'Employee management',
      'Dashboard and reports',
      'Leave overlap validation',
      'Leave quota validation',
    ],
    architecture: [
      'AngularJS 1.8 single-page frontend styled with responsive Bootstrap 5 grids, modals, and status views',
      'Express.js and Node.js RESTful endpoints protected by JWT verification and role-based access middleware',
      'PostgreSQL database queries enforcing transactional leave balance updates, date-range overlap checks, and quota rules',
    ],
    contributions: [
      'Designed and implemented REST API routes for authentication, employee CRUD, leave requests, and admin approvals',
      'Implemented JWT authentication and role-based route protection separating employee and administrator actions',
      'Built server-side leave overlap and quota validation checks along with half-day and request cancellation workflows',
      'Created responsive dashboards displaying leave balances, request history, and administrative summaries',
    ],
    results:
      'Delivered a cohesive full-stack employee leave platform unifying self-service leave applications, automated balance and overlap validation, and administrative approval workflows.',
    implementation: [
      'Structured relational tables in PostgreSQL for users, leave balances, leave types, and approval audit states',
      'Built Express.js controllers with input validation for date overlaps, half-day calculations, and remaining quotas',
      'Connected AngularJS services and controllers to REST endpoints using clean token-based authorization headers',
    ],
    learnings: [
      'Enforcing business rules like leave overlap and quota validation at the backend database layer prevents inconsistent state',
      'Clear role separation with JWT middleware keeps employee and admin endpoints cleanly organized and maintainable',
      'Thoughtful dashboard states for pending, approved, rejected, and cancelled requests greatly improve everyday usability',
    ],
  },
  {
    slug: 'resumeai-portal',
    title: 'ResumeAI Portal',
    fullTitle: 'ResumeAI Portal — AI-Powered Resume Screening Platform',
    displayTitle: 'RESUMEAI PORTAL',
    projectNumber: 'PROJECT 02',
    category: 'Full Stack / React & MongoDB',
    cats: ['Full Stack', 'Frontend', 'Backend', 'React', 'Node.js'],
    duration: 'Full Stack Web App',
    year: '2026',
    role: 'Full Stack Developer',
    tech: [
      'React',
      'Vite',
      'JavaScript',
      'Express.js',
      'Node.js',
      'MongoDB',
      'REST API',
      'JWT Authentication',
      'OpenRouter API',
      'Bootstrap 5',
    ],
    githubUrl: '',
    liveUrl: '',
    summary:
      'A full-stack recruitment platform where candidates upload resumes and receive job-match analysis based on skills and job requirements. Recruiters can manage job listings, review candidates, and access screening insights through an administrative dashboard.',
    subtitle: 'React · Vite · Node.js · Express.js · MongoDB',
    alt: 'ResumeAI Portal React recruitment platform interface showing job listings, resume match score, and recruiter dashboard',
    images: img('resumeai-portal'),
    overview:
      'ResumeAI Portal is a full-stack recruitment web application built with React, Vite, Node.js, Express.js, and MongoDB. Candidates browse open roles, upload resumes securely, and receive structured job-match scores highlighting matched and missing skills. On the recruiter side, authenticated administrators manage job postings, inspect parsed candidate profiles, and review screening insights inside a centralized dashboard.',
    problem:
      'Hiring teams often manually sift through unstructured resume files across open roles, while applicants receive little structured feedback on how their skills align with posted job requirements.',
    objectives: [
      'Build a responsive React + Vite frontend connecting a candidate job portal with an authenticated recruiter admin dashboard',
      'Develop a Node.js and Express.js REST API handling secure resume uploads, text parsing, and MongoDB document persistence',
      'Integrate external OpenRouter API analysis with a reliable keyword-based fallback engine so screening remains functional regardless of API availability',
    ],
    roleDetails:
      'Full-stack architecture and implementation: React SPA development with Vite and Bootstrap 5, Express.js REST API endpoints, MongoDB schemas, JWT admin authentication, and external API integration.',
    approach:
      'Engineered a resilient web application architecture centered on CRUD job management, candidate submission pipelines, and secure file parsing, using the OpenRouter API as an integrated analysis layer backed by deterministic keyword matching.',
    features: [
      'Job listing portal',
      'Resume upload and parsing',
      'Resume-job matching analysis',
      'Matched and missing skill identification',
      'Candidate match score',
      'Recruiter dashboard',
      'Job management',
      'Candidate management',
      'AI-powered resume analysis',
      'Keyword-based fallback analysis',
      'Admin authentication',
      'Secure resume handling',
    ],
    architecture: [
      'React and Vite frontend styled with Bootstrap 5 providing instant job search, resume submission views, and recruiter tables',
      'Express.js and Node.js backend managing REST APIs, JWT admin authentication, and secure resume upload & text extraction',
      'MongoDB database persisting job definitions, candidate records, parsed skill arrays, and screening match results',
    ],
    contributions: [
      'Built the React + Vite frontend with candidate job browsing, resume upload feedback, and an admin management dashboard',
      'Developed Express.js REST endpoints and MongoDB models for jobs, candidate submissions, and screening reports',
      'Implemented JWT-based administrator authentication and secure resume file validation and parsing pipelines',
      'Integrated OpenRouter API screening alongside a deterministic keyword-based fallback analyzer for consistent results',
    ],
    results:
      'Delivered an end-to-end recruitment portal uniting job discovery, secure resume parsing, database-backed candidate tracking, and automated match scoring inside a responsive web interface.',
    implementation: [
      'Configured MongoDB collections and Express routes for job creation, updates, deletion, and filtered candidate retrieval',
      'Implemented file type checks, size validation, and resume parsing before running skill-comparison scoring',
      'Added a fallback keyword matcher so match scores and matched/missing skill breakdowns always resolve reliably',
    ],
    learnings: [
      'Designing external AI API integrations with deterministic fallback logic prevents single points of failure in user-facing apps',
      'Separating public candidate submission routes from JWT-protected recruiter routes simplifies security auditing',
      'Clean REST API contracts between React and Express keep complex dashboard filtering predictable and responsive',
    ],
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
