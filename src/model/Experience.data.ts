export interface ExperienceMetric {
  value: string;
  label: string;
}

export interface ExperienceSection {
  title: string;
  body?: string[];
  bullets?: string[];
  quote?: string;
}

export interface ExperienceDetail {
  slug: string;
  title: string;
  subtitle: string;
  type: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  category: string;
  tech: string[];
  published: string;
  updated: string;
  urlLabel?: string;
  live?: string;
  repo?: string;
  summary: string;
  metrics: ExperienceMetric[];
  highlights: string[];
  sections: ExperienceSection[];
}

export const experienceDetails: ExperienceDetail[] = [
  {
    slug: 'hamdel-care-startup',
    title: 'Hamdel Care Platform',
    subtitle:
      'An early-stage care-service startup connecting care receivers with verified caregivers through dedicated mobile, desktop, and admin applications.',
    type: 'Startup / Healthcare Marketplace',
    role: 'Full-Stack Developer',
    organization: 'Hamdel Pty Ltd',
    location: 'Remote',
    period: 'Dec 2025 - Jun 2026',
    category: 'Startup',
    tech: [
      'React',
      'Node.js',
      'Database Design',
      'Role-Based Access Control',
      'Booking System',
      'Payment Workflows',
      'Chat System',
      'SRS Analysis',
    ],
    published: '2025-12-01',
    updated: '2026-06-01',
    summary:
      'Helped build Hamdel, a startup care marketplace, by turning a detailed SRS into a full-stack platform spanning Care Receiver, Care Giver, and role-based Admin applications.',
    metrics: [
      { value: '3', label: 'Connected applications' },
      { value: '10+', label: 'Admin access roles' },
      { value: '4', label: 'Caregiver matching methods' },
    ],
    highlights: [
      'Translated the "Data Classification and Use Cases" SRS into data models, reusable reference tables, and implementation-ready user flows.',
      'Built care request, booking, matching, wallet/escrow, and chat workflows across the Care Receiver and Care Giver apps.',
      'Designed role-based admin modules for orders, caregiver verification, support tickets, finance, compliance, and reporting.',
    ],
    sections: [
      {
        title: 'Why This Work Mattered',
        body: [
          'Hamdel is a startup building a care marketplace where families book in-home care and caregivers are verified before they can accept work. The product handles medical information, payments, and live bookings, so it has to be trustworthy from day one.',
          'Working at an early-stage company meant owning features end to end, from reading requirements to modeling data to shipping the screens people actually use.',
        ],
      },
      {
        title: 'How It Worked',
        body: [
          'The platform is split into three surfaces: a Care Receiver app for booking care for yourself or a loved one, a Care Giver app for credentials, availability, and appointments, and a desktop Admin panel for running daily operations.',
          'I worked from the SRS and its use cases (registration with OTP and KYC, profile completion, care requests, matching, and credential evaluation), turning each flow into screens, validation rules, and the database records it reads and writes.',
        ],
      },
      {
        title: 'Key Decisions',
        bullets: [
          'Modeled repeated values (relationships, languages, health conditions, services and rates) as admin-editable reference tables instead of hard-coded options.',
          'Favored selection inputs over free typing to keep data clean and forms fast to complete.',
          'Kept save, close, and form-progression behavior consistent across all three apps.',
          'Scoped admin permissions per role so sensitive medical and financial data is only visible to the teams that need it.',
        ],
      },
      {
        title: 'Challenges',
        quote:
          'The main challenge was turning a large, evolving SRS into a consistent product while requirements were still being refined in weekly meetings.',
        bullets: [
          'Handling medical and safety information with compliance-aware access rules.',
          'Supporting four matching methods (fast request, top-rated pick, marketplace broadcast, and rebooking) on one booking model.',
          'Keeping shared tables such as services and ticket categories identical across the Care Receiver, Care Giver, and Admin apps.',
        ],
      },
      {
        title: 'What I Learned',
        body: [
          'I learned how much a startup product depends on getting the data model right early: reusable tables, clear ownership of records, and well-defined flows made every later feature easier to build.',
          'It also strengthened my ability to work directly from requirements documents, ask the right clarifying questions, and design role-based systems that handle sensitive data responsibly.',
        ],
      },
    ],
  },
  {
    slug: 'my-benefits-platform',
    title: 'My Benefits Platform',
    subtitle:
      'A public-sector benefits platform focused on secure, accessible, and maintainable digital service delivery.',
    type: 'Public-sector Web App',
    role: 'Software Developer',
    organization: 'Ontario Ministry (MPBSDP)',
    location: 'Toronto, ON',
    period: 'May 2025 - December 2025',
    category: 'Public Sector',
    tech: ['Angular', 'TypeScript', 'REST APIs', 'Azure DevOps', 'WCAG'],
    published: '2025-05-01',
    updated: '2026-05-01',
    urlLabel: 'My Benefits login',
    live: 'https://mybenefits.mcss.gov.on.ca/auth/login',
    summary:
      'Built and improved My Benefits, a large-scale Angular application serving Ontario residents with secure and accessible digital services.',
    metrics: [
      { value: '20→80%', label: 'Test coverage' },
      { value: '25%', label: 'Maintainability gain' },
      { value: '20%', label: 'Vulnerability reduction' },
    ],
    highlights: [
      'Contributed to secure UI components and API integrations for a public-sector web platform.',
      'Resolved SonarQube issues and strengthened code quality across production workflows.',
      'Supported OWASP ZAP testing, CI/CD delivery, and accessibility-focused design review.',
    ],
    sections: [
      {
        title: 'Why This Work Mattered',
        body: [
          'Public-sector applications have to be reliable, accessible, and predictable for people who depend on them. My focus was not only shipping UI changes, but improving the quality and trustworthiness of the platform around those changes.',
          'The work gave me production experience with enterprise workflows, accessibility expectations, security testing, and CI/CD practices in Azure DevOps.',
        ],
      },
      {
        title: 'How It Worked',
        body: [
          'The platform used Angular, TypeScript, HTML, CSS, REST APIs, and enterprise delivery workflows. I contributed to user-facing components, API-connected screens, quality improvements, and accessibility-aligned implementation work.',
          'I worked from detailed UI designs and requirements, then validated the implementation against functional, non-functional, and accessibility expectations.',
        ],
      },
      {
        title: 'Key Decisions',
        bullets: [
          'Prioritized maintainable TypeScript and Angular patterns so future changes could be made safely.',
          'Treated accessibility as part of the implementation, not a final polish task.',
          'Used SonarQube feedback and test coverage improvements as signals for production readiness.',
          'Supported security review through OWASP ZAP testing and vulnerability remediation workflows.',
        ],
      },
      {
        title: 'Challenges',
        quote:
          'The main challenge was working in a high-trust environment where quality, security, accessibility, and consistency all mattered at the same time.',
        bullets: [
          'Balancing delivery speed with accessibility and security expectations.',
          'Understanding existing enterprise code paths before making changes.',
          'Keeping UI implementation aligned with detailed designs and requirements.',
        ],
      },
      {
        title: 'What I Learned',
        body: [
          'I learned how much production engineering depends on small quality decisions: test coverage, clean error handling, accessibility, code review, and secure delivery practices all compound.',
          'This experience directly supports my current interest in applied AI engineering because AI-powered tools still need strong product foundations: reliable interfaces, secure APIs, observable workflows, and accessible user experiences.',
        ],
      },
    ],
  },
  {
    slug: 'seneca-developer-club',
    title: 'Seneca Software Developers Club',
    subtitle:
      'A student-led development club where members collaborated to build projects, improve technical skills, and support peer learning.',
    type: 'Academic / Collaborative Development',
    role: 'Junior Developer',
    organization: 'Seneca Software Developers Club (SSDC)',
    location: 'Toronto, ON',
    period: 'Oct 2024 - Dec 2024',
    category: 'Academic / Collaborative Development',
    tech: ['TypeScript', 'JavaScript', 'React', 'CSS', 'REST APIs', 'MongoDB', 'MySQL'],
    published: '2024-10-01',
    updated: '2024-12-01',
    summary:
      'Collaborated with a student-led development club to build web projects, mentor peers, and support technical workshops focused on React, TypeScript, and API integration.',
    metrics: [],
    highlights: [
      'Collaborated with a team of students to build and improve web-based projects using React, TypeScript, and REST APIs.',
      'Assisted other students in understanding programming concepts and debugging issues.',
      'Supported technical workshops and learning sessions focused on React, TypeScript, and API integration.',
    ],
    sections: [
      {
        title: 'Why This Experience Mattered',
        body: [
          'Working in a student-led club meant building real projects while also being responsible for helping teammates understand the concepts behind them.',
          'It sharpened both my technical range and my ability to communicate technical ideas clearly to people at different skill levels.',
        ],
      },
      {
        title: 'How It Worked',
        body: [
          'I worked alongside a team of students to plan, build, and improve club projects using modern web technologies, including TypeScript, React, and REST APIs backed by MongoDB and MySQL.',
          'Outside of direct project work, I supported workshops and learning sessions that introduced other members to React, TypeScript, and API integration.',
        ],
      },
      {
        title: 'Key Contributions',
        bullets: [
          'Contributed to multiple feature updates across club projects.',
          'Mentored peers through debugging sessions and concept explanations, improving learning outcomes.',
          'Helped run technical workshops that increased member engagement with the club.',
        ],
      },
      {
        title: 'What I Learned',
        body: [
          'I learned how to explain technical concepts clearly, the value of teamwork and communication in a collaborative codebase, and how to build confidence tackling real-world coding scenarios alongside peers.',
        ],
      },
    ],
  },
  {
    slug: 'integrated-it-solutions',
    title: 'Junior Software Support Engineer',
    subtitle:
      'A technical support apprenticeship providing first-level troubleshooting, software testing, and documentation for clients and internal users.',
    type: 'IT Support Apprenticeship',
    role: 'Junior Software Support Engineer',
    organization: 'Integrated I.T. Solutions',
    location: 'India',
    period: 'Oct 2021 - Feb 2023',
    category: 'Technical Support',
    tech: [
      'Technical Support',
      'Software Testing',
      'Ticketing Systems',
      'Documentation',
      'Version Control',
    ],
    published: '2021-10-01',
    updated: '2023-02-01',
    summary:
      'Provided first-level technical support, software testing assistance, and documentation for clients and internal users while collaborating with development teams to resolve issues.',
    metrics: [],
    highlights: [
      'Delivered first-level technical support to clients and internal users, troubleshooting software issues and guiding them to resolution.',
      'Logged, tracked, and managed support tickets end-to-end, keeping issue records updated and closed on time.',
      'Assisted in testing software updates, bug fixes, and new features, and maintained user guides and knowledge base documentation.',
    ],
    sections: [
      {
        title: 'Why This Work Mattered',
        body: [
          'This role was my introduction to professional software support: helping real users through real issues, under the expectation that every ticket gets tracked and resolved.',
          'It built the foundation for how I approach production work today, since good support work depends on the same care for clarity, reliability, and communication that good engineering does.',
        ],
      },
      {
        title: 'How It Worked',
        body: [
          'I handled incoming issues from clients and internal users through email, phone, and chat, diagnosing problems and walking users through fixes.',
          'Alongside support, I assisted in testing software updates and new features before release, and kept documentation such as user guides, FAQs, and knowledge base articles current so users could self-serve.',
        ],
      },
      {
        title: 'Key Contributions',
        bullets: [
          'Logged and tracked every reported issue in the ticketing system, ensuring timely updates and closure.',
          'Relayed user feedback and bug reports to the development team and suggested improvements based on real usage patterns.',
          'Helped conduct training sessions and build training materials so users could better understand the software.',
          'Monitored software systems for performance issues and escalated higher-level problems to senior engineers when needed.',
        ],
      },
      {
        title: 'What I Learned',
        body: [
          'I learned how to communicate technical solutions clearly to non-technical users, how to prioritize and track issues under a ticketing workflow, and how support work directly feeds back into product quality.',
          'This experience shaped my habit of documenting decisions and treating user feedback as a first-class input to engineering work.',
        ],
      },
    ],
  },
];
