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
  deploymentUrl: 'https://bluewave-revamp.vercel.app/',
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

export const homepageContent = {
  hero: {
    title: 'Software, integration, and support for dependable operations.',
    body:
      'CoEfficient builds and maintains business applications, mobile and web systems, integration workflows, and customer operations support for organizations that need practical technical execution.',
    highlights: [
      'Application Development',
      'Systems Integration',
      'Mobile Engineering',
      'Customer Operations Support',
    ],
  },
  positioning: {
    eyebrow: 'Positioning',
    title: 'Built around implementation, integration, and support.',
    points: [
      'Established in 2013 in Mumbai, India as a software development and consulting company.',
      'Supports export-oriented and distributed technology delivery for organizations working across markets.',
      'Combines application engineering, systems integration, maintenance, and customer operations support.',
    ],
  },
  capabilities: {
    eyebrow: 'What CoEfficient does',
    title: 'Engineering, integration, and support across the software lifecycle.',
    intro:
      'CoEfficient works across new builds, existing systems, mobile and web channels, and customer-facing support operations without separating strategy from implementation.',
    cards: [
      {
        title: 'Application Engineering',
        summary:
          'Custom business applications, distributed systems, modernization, and product delivery aligned to real operating workflows.',
        details: [
          'Enterprise and distributed application development',
          'Legacy modernization and enhancement',
          'Product delivery from planning through implementation',
        ],
      },
      {
        title: 'Mobile & Web Development',
        summary:
          'Native and hybrid mobile apps, web experiences, SMS gateway work, payment integrations, and practical business utilities.',
        details: [
          'Android and iOS application development',
          'Hybrid and HTML5 app delivery',
          'SMS gateway and payment integration',
        ],
      },
      {
        title: 'Systems Integration & Maintenance',
        summary:
          'Connect existing applications, improve performance, extend capabilities, and reduce handoff gaps between systems.',
        details: [
          'Cross-system integration',
          'Existing application improvement',
          'Maintenance for active business systems',
        ],
      },
      {
        title: 'Customer Operations Support',
        summary:
          'BPO, helpdesk, email/chat, and back-office workflows for customer responsiveness and service quality.',
        details: [
          'Customer support and helpdesk workflows',
          'Email/chat and back-office support',
          'Lead qualification and customer analytics support',
        ],
      },
    ],
  },
  discipline: {
    eyebrow: 'Working model',
    title: 'Delivery discipline built into the work.',
    intro:
      'Planning, build, testing, and handoff practices are treated as part of the work, not as afterthoughts.',
    items: [
      {
        title: 'Iterative delivery',
        summary:
          'Work is structured in cycles so scope, decisions, and progress stay visible.',
      },
      {
        title: 'Documentation discipline',
        summary:
          'Requirements, decisions, handoff notes, and technical structures are captured as part of the work.',
      },
      {
        title: 'Quality and testing',
        summary:
          'Functional, regression, performance, and security-minded testing are treated as part of implementation.',
      },
      {
        title: 'Configuration and backup',
        summary:
          'Versioning and backups support recovery, maintenance, and controlled change.',
      },
      {
        title: 'Maintenance and IP handoff',
        summary:
          'Maintenance expectations, project assets, and client IP are handled with closeout and transfer in mind.',
      },
    ],
  },
  cta: {
    title: 'Planning a software build, integration effort, or support transition?',
    text:
      'Talk to CoEfficient about the scope, systems, and operating support needed to move from plan to production.',
    primaryHref: '/contact/',
    primaryLabel: 'Contact CoEfficient',
    secondaryHref: '/services/',
    secondaryLabel: 'View services',
  },
} as const;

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

export const industryPageContent = {
  hero: {
    eyebrow: 'Industries',
    title: 'Industry contexts for software, integration, and support work.',
    intro:
      'CoEfficient has worked across practical business environments where systems need reliable workflows, data-aware handling, and clear support handoff.',
  },
  clusters: [
    {
      eyebrow: 'Customer systems',
      title: 'Communication and customer systems',
      summary:
        'Customer-facing and communication-heavy environments need clear workflow visibility, reliable information flow, and support paths that do not get scattered across teams.',
      industries: ['Communications', 'CRM', 'Sales Force', 'Recruitment'],
      considerations: ['Workflow visibility', 'Customer data flow', 'Support handoff'],
    },
    {
      eyebrow: 'Business operations',
      title: 'Financial and business operations',
      summary:
        'Business process domains rely on accurate data movement, practical reporting, and systems that can be maintained as operating needs change.',
      industries: ['Finance / Equity and Stocks', 'Retail', 'Human Resource'],
      considerations: ['Data handling', 'Process clarity', 'Operational reporting'],
    },
    {
      eyebrow: 'Life sciences',
      title: 'Healthcare and life sciences',
      summary:
        'Health-oriented and process-sensitive contexts call for careful requirements, disciplined change, and stronger attention to information handling.',
      industries: ['Healthcare', 'Bio-Medicine', 'Pharmaceutical'],
      considerations: ['Sensitive information', 'Quality checks', 'Controlled change'],
    },
  ],
  context: {
    eyebrow: 'Domain context',
    title: 'How domain context changes the work.',
    intro:
      'The sector does not need to become a long catalog. It mainly shapes the questions that should be answered before build, integration, or support work expands.',
    points: [
      {
        title: 'Scope definition',
        summary:
          'Domain workflows clarify what needs to be built, integrated, maintained, or supported.',
      },
      {
        title: 'Data handling',
        summary:
          'Sensitive information requires clear rules for access, storage, and transfer.',
      },
      {
        title: 'Integration planning',
        summary:
          'Existing systems and handoff points are identified before implementation expands.',
      },
      {
        title: 'Support readiness',
        summary:
          'Teams need documentation, checkpoints, and clear ownership after release.',
      },
    ],
  },
  cta: {
    title: 'Need software support for a specific domain?',
    text:
      'Share the domain context, systems involved, and project objectives to discuss a suitable engagement approach.',
    primaryHref: '/contact/',
    primaryLabel: 'Talk to CoEfficient',
    secondaryHref: '/services/',
    secondaryLabel: 'View services',
  },
} as const;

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

export const aboutPageContent = {
  hero: {
    eyebrow: 'About CoEfficient',
    title: 'A Mumbai-based software partner for build, integration, and support.',
    intro:
      'CoEfficient brings software consultancy, application development, integration, and project coordination together for clients that need offshore capability with clear scope, steady communication, and protected project assets.',
  },
  snapshot: [
    {
      label: 'Founded',
      title: 'Established in Mumbai in 2013',
      summary:
        'Formed as an export-oriented software consultancy and application development company.',
    },
    {
      label: 'Work model',
      title: 'Built for distributed engagements',
      summary:
        'Designed for projects where scope, communication, and handoff need to stay coordinated across locations.',
    },
    {
      label: 'Technical range',
      title: 'Application and integration experience',
      summary:
        'Work has included application development, integration, communications systems, and reliability-sensitive software.',
    },
    {
      label: 'Project protection',
      title: 'Client assets handled with care',
      summary:
        'Data, intellectual property, technology, and source code are treated as protected assets throughout the engagement.',
    },
  ],
  principles: {
    eyebrow: 'Operating principles',
    title: 'How engagements stay controlled.',
    intro:
      'The work is organized around clear access, documented decisions, and practical handoff discipline.',
    items: [
      {
        title: 'Clear channels',
        summary:
          'Queries, decisions, and handoffs move through defined communication paths instead of scattered updates.',
      },
      {
        title: 'Documented work',
        summary:
          'Requirements, changes, and implementation notes stay visible enough to reduce ambiguity during delivery.',
      },
      {
        title: 'Protected assets',
        summary:
          'Client data, source code, and technical material are handled as project assets, not loose attachments.',
      },
      {
        title: 'Practical execution',
        summary:
          'The focus stays on usable applications, maintainable integrations, and supportable systems.',
      },
    ],
  },
  cta: {
    title: 'Need a software partner for build, integration, or support?',
    text:
      'Share the current scope, systems, and support expectations so CoEfficient can discuss the right engagement model.',
    primaryHref: '/contact/',
    primaryLabel: 'Contact CoEfficient',
    secondaryHref: '/services/',
    secondaryLabel: 'Review services',
  },
} as const;

export const contacts = {
  sales: 'sales@coefficientindia.com',
  careers: 'careers@coefficientindia.com',
  info: 'info@coefficientindia.com',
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
