export type NavItem = {
  label: string;
  href: string;
};

export type Service = {
  title: string;
  summary: string;
  details: string[];
};

export type Product = {
  name: string;
  summary: string;
  contactEmail: string;
};

export type ProcessPillar = {
  title: string;
  summary: string;
};

export type Role = {
  title: string;
  experience: string;
  summary: string;
};

export const siteMeta = {
  company: 'CoEfficient',
  legalName: 'CoEfficient Software Systems Pvt Ltd',
  titleSuffix: 'CoEfficient Software',
  tagline: 'Software Development and IT Consulting',
  description:
    'CoEfficient Software delivers software development, systems integration, and customer operations support for global organizations.',
  foundedYear: '2013',
  city: 'Mumbai, India',
  website: 'https://coefficientindia.com/',
  githubPagesUrl: 'https://param-10.github.io/bluewave-revamp/',
};

export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services/' },
  { label: 'Products', href: '/products/' },
  { label: 'Industries', href: '/industries/' },
  { label: 'About', href: '/about/' },
  { label: 'Careers', href: '/careers/' },
  { label: 'Contact', href: '/contact/' },
];

export const heroHighlights = [
  'Application Development',
  'Systems Integration',
  'Mobile Engineering',
  'BPO and Customer Operations',
];

export const services: Service[] = [
  {
    title: 'Application Development',
    summary:
      'Custom software engineering focused on real business outcomes, from first concept through ongoing delivery.',
    details: [
      'Distributed and enterprise application development',
      'Legacy modernization and enhancement',
      'Roadmaps that align technical choices with business goals',
    ],
  },
  {
    title: 'Mobile App Development',
    summary:
      'Dedicated Android and iOS engineering for native and hybrid experiences that support real-world workflows.',
    details: [
      'Native Android and iOS application development',
      'Hybrid app development',
      'SMS gateway and payment integration capabilities',
    ],
  },
  {
    title: 'Web Experience and Maintenance',
    summary:
      'Website planning, redesign, and maintenance services built for clarity, performance, and long-term relevance.',
    details: [
      'New web design and build delivery',
      'Website redesign and modernization',
      'Content, layout, and release maintenance support',
    ],
  },
  {
    title: 'Integration and Maintenance',
    summary:
      'Practical integration of existing systems with dependable maintenance for continuity and performance.',
    details: [
      'Cross-system integration architecture',
      'Application updates and capability extensions',
      'Troubleshooting and stability-focused support',
    ],
  },
  {
    title: 'BPO and Customer Operations',
    summary:
      'Customer support and back-office operations designed to improve responsiveness and service quality.',
    details: [
      'Customer support and technical helpdesk operations',
      'Telemarketing, lead qualification, and customer analytics support',
      'Email/chat support and back-office process assistance',
    ],
  },
];

export const products: Product[] = [
  {
    name: 'Centralized Timesheet Management System',
    summary:
      'Supports organizational time reporting and invoicing workflows from a single control point.',
    contactEmail: 'sales@coefficientindia.com',
  },
  {
    name: 'Lead Management System',
    summary:
      'Designed to support sales teams with lead lifecycle visibility and follow-through discipline.',
    contactEmail: 'sales@coefficientindia.com',
  },
  {
    name: 'Corporate Messaging and Collaboration System',
    summary:
      'Collaboration environment with voice, video, and text support for internal communication needs.',
    contactEmail: 'sales@coefficientindia.com',
  },
];

export const industries = [
  'Communications',
  'Finance (Equity and Stocks)',
  'Retail',
  'Bio-Medicine',
  'Healthcare',
  'Pharmaceutical',
  'CRM',
  'Human Resource',
  'Sales Force',
  'Recruitment',
];

export const industryDescriptions: Record<string, string> = {
  Communications: 'Communication platforms, messaging workflows, and service continuity needs.',
  'Finance (Equity and Stocks)': 'Financial data handling, reliability expectations, and operational control requirements.',
  Retail: 'Customer-facing commerce flows, operational visibility, and responsive support models.',
  'Bio-Medicine': 'Technology support for health-oriented systems with quality-focused execution discipline.',
  Healthcare: 'Care-related software contexts requiring continuity, clarity, and dependable delivery practices.',
  Pharmaceutical: 'Process-sensitive software support with controlled implementation and lifecycle alignment.',
  CRM: 'Customer relationship workflows, process integration, and system-level operational consistency.',
  'Human Resource': 'Workforce process systems, internal tooling alignment, and structured delivery support.',
  'Sales Force': 'Sales operations enablement, lead-flow processes, and practical integration requirements.',
  Recruitment: 'Hiring workflow platforms, candidate process support, and scalable operational execution.',
};

export const processPillars: ProcessPillar[] = [
  {
    title: 'Iterative Delivery',
    summary:
      'Work is structured in iterative cycles to support visibility, responsiveness, and controlled delivery.',
  },
  {
    title: 'Documentation Discipline',
    summary:
      'Requirements, changes, clarifications, and technical structures are documented to reduce ambiguity.',
  },
  {
    title: 'Quality and Testing',
    summary:
      'Testing spans functional, regression, performance, and security-focused checks throughout delivery.',
  },
  {
    title: 'Configuration and Backup',
    summary:
      'Versioning and backups are maintained regularly to support rollback and continuity planning.',
  },
  {
    title: 'IP Protection',
    summary:
      'Source material emphasizes client IPR protection during delivery and transfer after project completion.',
  },
];

export const testingMethods = [
  'White-box testing',
  'Black-box testing',
  'Functionality testing',
  'Boundary testing',
  'Regression testing',
  'Forced error testing',
  'Performance testing',
  'Security testing',
  'Volume testing',
  'Release acceptance testing',
];

export const clients = [
  'Medifit Diagnostics',
  'Neanda',
  'Presage Solutions',
  'Net Systems',
  'Mobile Locate',
  'Child Locate',
  'Zeroday',
  'Virtual Recruitment',
  'Blankx',
];

export const aboutNarrative = [
  'CoEfficient Software Systems Pvt Ltd was established in 2013 as a software development and consulting company with a delivery base in Mumbai, India.',
  'The company positions itself as an export-oriented technology services organization supporting offshore and distributed delivery engagements.',
  'Its legacy messaging emphasizes practical partnership, transparent project communication, and business-aligned engineering execution.',
];

export const contacts = {
  sales: 'sales@coefficientindia.com',
  careers: 'careers@coefficientindia.com',
  info: 'info@coefficientindia.com',
  ukBusiness: {
    name: 'Patrick Julu',
    email: 'patrick@coefficientindia.com',
    region: 'United Kingdom',
  },
  indiaBusiness: {
    name: 'Harpal Singh',
    email: 'singh@coefficientindia.com',
    region: 'India',
  },
};

export const careerRoles: Role[] = [
  {
    title: 'Apple iOS Developer',
    experience: '1-2 years',
    summary:
      'Build and improve iOS applications, collaborate with cross-functional teams, and support release-quality outcomes.',
  },
  {
    title: 'Android Developer',
    experience: '1-2 years',
    summary:
      'Develop Android applications, work with APIs/data sources, and improve app quality through debugging and optimization.',
  },
  {
    title: '.NET Tech Lead',
    experience: '2-3 years',
    summary:
      'Lead delivery of web-based .NET applications with focus on architecture, troubleshooting, and implementation quality.',
  },
  {
    title: '.NET Architect',
    experience: '4-5 years',
    summary:
      'Drive architecture and technical direction for .NET-based platforms, including framework and frontend integration concerns.',
  },
  {
    title: 'Oracle DBA',
    experience: '3-4 years',
    summary:
      'Support Oracle database operations across development and testing with backup, recovery, and performance administration.',
  },
  {
    title: 'Support Executive (Non-Technical)',
    experience: 'Entry to early-career',
    summary:
      'Handle inbound customer support and email operations with strong communication and basic computer process capability.',
  },
  {
    title: 'Freshers',
    experience: 'Entry-level',
    summary:
      'Opportunities for candidates motivated to learn emerging technologies and contribute to client project delivery.',
  },
];

export const technicalCapabilityGroups = [
  {
    title: 'Environments',
    items: ['Windows', 'Linux', 'Unix'],
  },
  {
    title: 'Web Servers',
    items: ['Microsoft IIS', 'Apache', 'Tomcat'],
  },
  {
    title: 'Component Technologies',
    items: ['ActiveX', 'COM/DCOM', 'MFC'],
  },
  {
    title: 'Application and Middleware',
    items: ['CORBA', 'Microsoft Transaction Server', 'Message Queuing', 'SOAP'],
  },
  {
    title: 'Development Tools',
    items: ['Visual Basic', 'Visual C++', 'VB.NET', 'ASP.NET', 'Developer 2000', 'PowerBuilder'],
  },
  {
    title: 'Databases',
    items: ['Oracle', 'Microsoft SQL Server', 'Microsoft Access'],
  },
  {
    title: 'Programming Languages',
    items: ['C', 'C++', 'Java', 'C#', 'Pro*C'],
  },
  {
    title: 'Markup and Scripting',
    items: ['HTML', 'DHTML', 'XML', 'XSL', 'ASP', 'JSP', 'CGI/Perl', 'JavaScript', 'VBScript'],
  },
];
