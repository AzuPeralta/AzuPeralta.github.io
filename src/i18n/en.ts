import type { Dict } from './es';

/**
 * English copy. Keep the same keys as es.ts.
 */
const en: Dict = {
  meta: {
    title: 'Mariela Peralta · Data-focused developer',
    description:
      'Portfolio of Mariela (Azu) Peralta: data modeling, SQL, Python, Java and React. Working at the Ministry of Economy of the Province of Buenos Aires, Argentina.',
  },
  nav: {
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    learning: 'Learning',
    contact: 'Contact',
    switchLabel: 'Leer en español',
    skip: 'Skip to content',
  },
  hero: {
    hello: "Hi, I'm",
    role: 'Data-focused developer',
    tagline: 'Data modeling, SQL, Python, Java and React. I currently design a data model for public-sector payroll in the Province of Buenos Aires.',
    ctaProjects: 'See projects',
    ctaCv: 'Download CV',
    ctaContact: 'Contact',
  },
  about: {
    title: 'About me',
    paragraphs: [
      'I’m Mariela, but everyone calls me Azu. I like bringing order to information: deciding how it is stored, what structure it should follow, checking that it is correct and then analyzing it. That is what I do at the Ministry of Economy of the Province of Buenos Aires, where I have worked since October 2025.',
      'I’m studying for a Bachelor’s degree in Computer Science and a University Technical Degree in Programming at Universidad Nacional de Quilmes (UNQ), where I built projects with Java, React and functional programming. Before that, I took a full stack web development bootcamp at Acámica.',
      'I want to keep growing where data and software meet: data modeling, backend and analysis.',
    ],
    languages: 'Spanish (native) · English (upper intermediate, B2)',
  },
  experience: {
    title: 'Experience',
    job: {
      role: 'Data Analyst · Payroll Data Modeling & Integration',
      org: 'Ministry of Economy, Province of Buenos Aires (Argentina)',
      unit: 'Public Financial Management Coordination Unit',
      dates: 'October 2025 – present',
      bullets: [
        'Designed and documented a standardized payroll data model for the provincial public sector: 5-block schema, composite key, 10 data integrity rules and coded reference tables. Currently in development at v4.1, documented as a technical spec and GitLab wiki, and being stabilized with 3 pilot agencies.',
        'Built a config-driven Python/pandas pipeline with regression tests that generates budget-system payroll commitments. Reconciled 52 commitments with zero variance, after uncovering and codifying an undocumented business rule.',
        'Optimized an ETL pipeline joining 3 sources and over one million records per month, from never finishing to under 2 minutes.',
        'Reconciled the monthly labor-statistics feed generated from the model: 52 of 55 pay items matched to the cent, and every variance became a schema change.',
        'In progress: automating headcount control for the budget office, and building a master pay-item table shared across payroll systems, designed from an analysis of 816 rules.',
      ],
      ai: 'I write code with AI assistance (Claude Code): I define what to build, steer the solution and review the output. Data model design, business rules and validation are my own.',
    },
    education: [
      { what: 'Bachelor’s degree in Computer Science (Licenciatura en Informática)', where: 'Universidad Nacional de Quilmes (UNQ)', when: 'In progress' },
      { what: 'University Technical Degree in Programming', where: 'Universidad Nacional de Quilmes (UNQ)', when: 'In progress' },
      { what: 'Full stack web development', where: 'Acámica', when: '2019 – 2020' },
    ],
    educationTitle: 'Education',
  },
  projects: {
    title: 'Projects',
    intro: 'My work at the Ministry and the projects that best show how I build software.',
    viewMore: 'View project',
    items: {
      ministerio: {
        kicker: 'Work · Ministry of Economy, Buenos Aires',
        title: 'Payroll data model',
        summary: 'A shared model so about 50 agencies can report payroll the same way.',
        headline: 'A shared data model for provincial public-sector payroll',
        body: [
          'Every agency in the Province reports its payroll to the Ministry of Economy, but each one does it its own way. That leaves many tasks to be solved by hand that could be automated.',
          'My job is to design a data model robust enough for every agency to adopt. It makes it possible to automate about 5 repetitive processes and adds traceability and transparency to payroll spending.',
          'The model is at v4.1 and we are stabilizing it with 3 pilot agencies. Once it is stable, around 50 agencies are expected to adopt it. I explain the design decisions to the Treasury, the Accounting Office and the Labor Economics team.',
        ],
        note: 'For confidentiality, I do not show data or screenshots from internal systems.',
      },
      'palabras-encadenadas': {
        kicker: 'UNQ · User Interfaces',
        title: 'Palabras Encadenadas',
        summary: 'A web game where each word starts with the last letter of the previous one.',
        headline: 'A word-chain game in the browser',
        body: [
          'Final project for the User Interfaces course at UNQ. It is a web game where each word has to start with the last letter of the previous one.',
          'Built with React 19 and Vite. Each word is validated against a dictionary through an API provided by the course. It uses ESLint to keep the code clean, and the README explains how to run it.',
        ],
        note: '',
      },
      'api-productos': {
        kicker: 'Full stack · Java and React',
        title: 'Products API',
        summary: 'A Spring Boot REST API backed by PostgreSQL, plus a React list that consumes it.',
        headline: 'A products REST API with a React front end',
        body: [
          'The backend is a REST API built with Java, Spring Boot and Hibernate, with data stored in PostgreSQL. It lets you create, list, edit and delete products.',
          'The front end is a React app that consumes the API and shows the product list.',
        ],
        note: '',
      },
      poo2: {
        kicker: 'UNQ · Object-Oriented Programming II',
        title: 'Design patterns in Java',
        summary: 'Object-oriented design with patterns and 95% test coverage.',
        headline: 'Object-oriented design with patterns and tests',
        body: [
          'Assignments for Object-Oriented Programming II at UNQ, in Java. The course focuses on applying design patterns to model domains with objects.',
          'The final project had to reach 95% test coverage with JUnit.',
        ],
        note: '',
      },
      'confirmacion-de-asistencia': {
        kicker: 'Personal project',
        title: 'Event RSVP',
        summary: 'An invitation site for a real event. Used by 55 guests.',
        headline: 'An event invitation site with RSVP',
        body: [
          'Event invitation site with RSVP for a real event, built with React and Vite and storing responses in Google Sheets. Used by 55 guests.',
          'It was published on GitHub Pages. The original repo is private because it holds guests’ personal data.',
        ],
        note: 'A demo with made-up data is on the way.',
      },
    },
  },
  project: {
    back: 'Back to home',
    techs: 'Technologies',
    code: 'Code',
    demo: 'Live demo',
    noLinks: 'No public code.',
  },
  skills: {
    title: 'Skills',
    groups: [
      {
        name: 'Data',
        items: ['Data modeling', 'SQL', 'Oracle', 'PostgreSQL', 'Python', 'pandas', 'Jupyter', 'Apache Superset'],
        context: 'What I use every day at the Ministry.',
      },
      {
        name: 'Backend',
        items: ['Java', 'Spring Boot', 'Hibernate', 'REST APIs', 'Design patterns', 'JUnit'],
        context: 'In the products API and Object-Oriented Programming II.',
      },
      {
        name: 'Frontend',
        items: ['React', 'Vite', 'JavaScript', 'HTML & CSS', 'Astro'],
        context: 'In Palabras Encadenadas, the RSVP site and this website.',
      },
      {
        name: 'Tools',
        items: ['Git', 'GitHub', 'GitLab', 'GitHub Actions', 'Claude Code'],
        context: 'Version control, documentation and AI-assisted development.',
      },
    ],
  },
  learning: {
    title: 'Learning now',
    items: [
      {
        icon: 'chart',
        title: 'Dashboards in Apache Superset',
        date: 'December 2026',
        text: 'I use Superset for queries today. Next step: building dashboards that present the model’s data clearly.',
      },
      {
        icon: 'code',
        title: 'TypeScript',
        date: 'December 2026',
        text: 'To add types to my React projects and catch errors before running the code.',
      },
      {
        icon: 'rocket',
        title: 'Automated deploys with GitHub Actions',
        date: 'December 2026',
        text: 'This site publishes itself to GitHub Pages every time I push a change.',
      },
    ],
  },
  contact: {
    title: 'Contact',
    text: 'Want to talk about data, a project or a role? Get in touch.',
    email: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    cv: 'CV (PDF)',
    pending: 'pending',
  },
  footer: {
    made: 'Built with Astro and deployed with GitHub Actions.',
    source: 'View source',
  },
  notFound: {
    title: 'Page not found',
    text: 'This page does not exist.',
    back: 'Back to home',
  },
};

export default en;
