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

export const homepageContent = {
  hero: {
    title: 'Software, integration, and support for dependable operations.',
    body:
      'CoEfficient Software Systems Pvt Ltd, established in 2013 in Mumbai, India, is a software development and technology consulting company. The company provides custom application engineering, systems integration, mobile application development, and customer operations support (BPO) for global organizations. CoEfficient specializes in building native Android and iOS mobile applications, developing enterprise distributed systems, implementing legacy modernization, and maintaining active business software. The firm also manages technical helpdesk, email/chat support, and back-office BPO workflows. Since its founding in 2013, CoEfficient has delivered technology solutions across practical business domains, including communications, retail, healthcare, pharma, recruitment, and financial markets such as equity and stocks. All engineering and BPO operations are managed from CoEfficient’s central office in Mumbai, ensuring secure client IP protection and structured delivery.',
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
      'Established in 2013 in Mumbai, India, CoEfficient Software Systems Pvt Ltd operates as an independent technology partner focusing on practical software engineering and long-term consulting for enterprise systems.',
      'The company supports export-oriented and distributed delivery models, enabling seamless collaboration for global organizations that manage operations across diverse international markets.',
      'CoEfficient combines specialized application engineering, systems integration, ongoing maintenance, and responsive back-office customer operations support into a unified, high-integrity service offering.',
    ],
  },
  capabilities: {
    eyebrow: 'What CoEfficient does',
    title: 'Engineering, integration, and support across the software lifecycle.',
    intro:
      'CoEfficient Software Systems Pvt Ltd delivers end-to-end technical execution across new custom builds, existing enterprise systems, mobile applications, web channels, and customer-facing BPO support. The team integrates strategy with hands-on development to ensure reliable, high-integrity operations for every client.',
    cards: [
      {
        title: 'Application Engineering',
        summary:
          'CoEfficient builds secure custom business applications, distributed backend architectures, legacy system modernizations, and complete software products. Each build is closely aligned with real-world operating workflows, ensuring that enterprise applications, legacy upgrades, and product delivery milestones are achieved with strict quality controls and documentation.',
        details: [
          'Enterprise and distributed application development',
          'Legacy modernization and enhancement',
          'Product delivery from planning through implementation',
        ],
      },
      {
        title: 'Mobile & Web Development',
        summary:
          'CoEfficient engineers native iOS and Android applications, hybrid mobile experiences, responsive business web platforms, SMS gateways, and secure payment integrations. The engineering team focuses on delivering clean user interfaces, optimized performance, and reliable third-party API connections.',
        details: [
          'Android and iOS application development',
          'Hybrid and HTML5 app delivery',
          'SMS gateway and payment integration',
        ],
      },
      {
        title: 'Systems Integration & Maintenance',
        summary:
          'CoEfficient integrates disparate corporate applications, improves database performance, extends legacy software capabilities, and eliminates operational handoff gaps between active business systems. Ongoing maintenance plans are structured to protect stability, monitor system health, and prevent downtime.',
        details: [
          'Cross-system integration',
          'Existing application improvement',
          'Maintenance for active business systems',
        ],
      },
      {
        title: 'Customer Operations Support',
        summary:
          'CoEfficient provides scalable business process outsourcing (BPO), technical helpdesk services, email and chat customer support, and back-office administrative workflows. These support operations are designed to improve service responsiveness, capture customer analytics, and handle routine processes with high reliability.',
        details: [
          'Customer support and helpdesk workflows',
          'Email/chat and back-office support',
          'Lead qualification and customer analytics support',
        ],
      },
    ],
  },
  productsAndDomains: {
    eyebrow: 'Products and domains',
    title: 'Productized systems and domain exposure.',
    intro:
      'Over more than a decade of operations, CoEfficient has developed specialized internal products and gained deep exposure across various business domains. The company package-delivers solutions in communications, retail, and healthcare without requiring clients to build from scratch.',
    products: [
      {
        name: 'Centralized Timesheet Management System',
        summary:
          'Time reporting and invoicing workflows for organizations that need a single operational view.',
      },
      {
        name: 'Lead Management System',
        summary: 'Lead tracking and follow-through support for sales teams.',
      },
      {
        name: 'Corporate Messaging & Collaboration System',
        summary:
          'Internal communication support with voice, video, and text collaboration.',
      },
    ],
    domainsHeading: 'Domain exposure across practical business contexts.',
    domains: [
      'Communications',
      'Finance / Equity & Stocks',
      'Retail',
      'Healthcare',
      'Bio-Medicine',
      'Pharmaceutical',
      'CRM',
      'Human Resource',
      'Recruitment',
      'Office / Business Utilities',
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
      'CoEfficient provides custom software engineering services focused on real business outcomes. The company handles the full development lifecycle from initial concept through ongoing implementation, focusing on custom corporate applications, systems modernization, and product delivery plans.',
    details: [
      'Distributed and enterprise application development',
      'Legacy modernization and enhancement',
      'Roadmaps that align technical choices with business goals',
    ],
  },
  {
    title: 'Mobile App Development',
    summary:
      'CoEfficient delivers dedicated Android and iOS application engineering, building native and hybrid mobile experiences that support real-world corporate workflows. The engineering team specializes in SMS gateway implementation, payment integrations, and responsive custom mobile solutions.',
    details: [
      'Native Android and iOS application development',
      'Hybrid app development',
      'SMS gateway and payment integration capabilities',
    ],
  },
  {
    title: 'Web Experience and Maintenance',
    summary:
      'CoEfficient offers professional website planning, redesign, and maintenance services built for clarity, speed, and long-term relevance. The team supports new designs, layouts, copy updates, and release maintenance to keep web channels fresh, fast, and fully secure.',
    details: [
      'New web design and build delivery',
      'Website redesign and modernization',
      'Content, layout, and release maintenance support',
    ],
  },
  {
    title: 'Integration and Maintenance',
    summary:
      'CoEfficient specializes in the practical integration of existing business systems, helping corporate clients connect applications and reduce data gaps. Ongoing maintenance plans are structured to monitor system stability, optimize performance, and extend capabilities over time.',
    details: [
      'Cross-system integration architecture',
      'Application updates and capability extensions',
      'Troubleshooting and stability-focused support',
    ],
  },
  {
    title: 'BPO and Customer Operations',
    summary:
      'CoEfficient manages scalable business process outsourcing (BPO) and customer operations, including technical helpdesks, lead qualification, and customer analytics. Back-office administrative workflows and support operations are designed to improve service quality, response times, and communication.',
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
  'CoEfficient Software Systems Pvt Ltd was established in 2013 as a software development and consulting company. Based in Mumbai, India, the company delivers engineering solutions for global clients, building custom corporate applications and maintaining legacy systems with high-integrity execution.',
  'The company positions itself as an export-oriented technology services organization. CoEfficient supports distributed technology delivery, allowing clients to manage remote development teams and BPO support operations with minimal handoff gaps and clear performance tracking.',
  'CoEfficient emphasizes practical partnership, transparent project communication, and business-aligned engineering execution. The firm prioritizes intellectual property rights (IPR) protection, structured process controls, iterative delivery cycles, and comprehensive testing methodologies for every client project.',
];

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
