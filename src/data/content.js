export const PROFILE = {
  name: 'Eimmy Ochoa',
  monogram: 'eimmy.',
  location: 'Guayaquil, Ecuador',
  email: 'ochoaeimmy@gmail.com',
  github: 'https://github.com/eimmy-o',
  linkedin: 'https://www.linkedin.com/in/eimmy-ochoa/',
  assets: {
    badge: '/assets/mini-me-badge.png',
    about: '/assets/mini-me-about.png',
  },
}

export const CONTENT = {
  es: {
    lang: 'es',
    cvUrl: '/cv-es.pdf',
    cvFileName: 'Eimmy-Ochoa-CV-ES.pdf',
    englishLevel: 'Inglés: B2 Alto',
    navbar: {
      links: [
        { id: 'roles', label: 'Enfoque' },
        { id: 'work', label: 'Proyectos' },
        { id: 'about', label: 'Sobre mí' },
        { id: 'experience', label: 'Experiencia' },
        { id: 'contact', label: 'Contacto' },
      ],
      cvLabel: 'Descargar CV',
      cvShortLabel: 'CV',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
      switchLanguage: 'Cambiar idioma',
    },
    hero: {
      availability: 'Disponible para pasantías y trabajo remoto',
      headlineStart: 'Diseño ',
      headlineAccent: 'experiencias digitales',
      headlineEnd: ', lidero productos ágiles y construyo soluciones Full-Stack.',
      description:
        'Estudiante de Ingeniería en Computación en ESPOL, uniendo diseño UX/UI, gestión de productos ágiles y desarrollo Full-Stack para crear soluciones claras y centradas en las personas.',
      primaryCta: 'Ver proyectos',
      secondaryCta: 'Descargar CV',
      badge: {
        role: 'Product · UX/UI · Full-Stack',
        flipHint: 'Clic para girar ↻',
        flipBackHint: 'Volver al frente ↻',
        english: 'English B2 High',
        education: 'ESPOL · Computer Science',
        copyEmail: 'Copiar correo',
        copied: '¡Copiado!',
        idLabel: 'CREDENCIAL · 2026',
        ariaLabel: 'Gafete interactivo de Eimmy Ochoa. Haz clic para girar y ver datos de contacto.',
      },
    },
    roles: {
      eyebrow: '01 · Las Puertas',
      title: 'Elige una puerta para explorar cómo aporto',
      subtitle:
        'Cada disciplina suma una mirada distinta al producto. Pasa el cursor o toca una puerta para ver sus entregables.',
      deliverablesLabel: 'Entregables clave',
      enterCta: 'Click para entrar',
      idleTitle: 'Explora mis tres disciplinas',
      idleHint:
        'Pasa el cursor sobre cualquiera de las puertas para entreabrirla y descubrir cómo puedo aportar a tu equipo.',
      items: [
        {
          id: 'pm',
          plaque: 'PRODUCT & PM',
          doorNumber: '01',
          tagline: 'Visión de producto, priorización y entrega ágil.',
          deliverables: [
            'Planificación ágil (Scrum & Jira)',
            'Levantamiento de requerimientos',
            'Validación con usuarios',
            'Documentación técnica (LaTeX)',
            'Coordinación de equipos',
          ],
        },
        {
          id: 'ux',
          plaque: 'UX / UI DESIGN',
          doorNumber: '02',
          tagline: 'Interfaces claras, investigadas y con sensibilidad editorial.',
          deliverables: [
            'Wireframing y prototipado en Figma',
            'Arquitectura de información',
            'Diseño de interfaces limpias',
            'Pruebas de usabilidad',
            'Sistemas de diseño',
          ],
        },
        {
          id: 'dev',
          plaque: 'FULL-STACK DEV',
          doorNumber: '03',
          tagline: 'Código mantenible del frontend a la base de datos.',
          deliverables: [
            'React, React Native & TypeScript',
            'Node.js & Python',
            'Bases de datos SQL & Supabase',
            'Integración de APIs REST',
            'Git & despliegue continuo',
          ],
        },
      ],
    },
    work: {
      eyebrow: '02 · Proyectos Seleccionados',
      title: 'Casos de estudio y trabajo reciente',
      subtitle:
        'Selección curada de proyectos donde conecté necesidades reales de personas con soluciones medibles.',
      filters: [
        { id: 'all', label: 'Todos' },
        { id: 'pm', label: 'Product & PM' },
        { id: 'ux', label: 'UX/UI' },
        { id: 'dev', label: 'Full-Stack' },
      ],
      viewCase: 'Ver caso de estudio',
      emptyState: 'No hay proyectos en esta categoría por ahora.',
      modal: {
        roleLabel: 'Mi rol',
        problemLabel: 'Problema',
        processLabel: 'Mi Rol y Proceso',
        resultLabel: 'Resultado',
        toolsLabel: 'Herramientas',
        closeLabel: 'Cerrar caso de estudio',
      },
    },
    about: {
      eyebrow: '03 · Sobre Mí',
      title: 'Curiosidad analítica con sensibilidad artesanal',
      bio: [
        'Soy Eimmy Ochoa, estudiante de Ingeniería en Computación en ESPOL desde Guayaquil, Ecuador. Disfruto moverme en la intersección entre estrategia de producto, diseño UX/UI y desarrollo Full-Stack.',
        'Me motiva escuchar a las personas, ordenar la complejidad en procesos claros y cuidar cada detalle visual hasta verlo funcionando en producción.',
      ],
      toolsHeading: 'Herramientas y stack',
      toolGroups: [
        {
          id: 'pm',
          label: 'Producto / PM',
          items: ['Scrum', 'Jira', 'LaTeX', 'Validación con usuarios', 'Documentación técnica'],
        },
        {
          id: 'ux',
          label: 'UX / UI',
          items: ['Figma', 'Wireframing', 'Prototipado', 'Arquitectura de información', 'Sistemas de diseño'],
        },
        {
          id: 'dev',
          label: 'Full-Stack',
          items: ['React', 'React Native', 'TypeScript', 'Node.js', 'Python', 'SQL', 'Supabase', 'Git'],
        },
        {
          id: 'ai',
          label: 'Productividad & IA',
          items: ['Notion', 'GitHub Copilot', 'ChatGPT / Claude', 'Flujos asistidos con IA'],
        },
      ],
    },
    experience: {
      eyebrow: '04 · Trayectoria',
      title: 'Experiencia y formación',
      subtitle:
        'Espacios donde he liderado aprendizaje, diseño curricular y fundamentos de ingeniería.',
      items: [
        {
          id: 'ta-espol',
          period: 'May 2025 – Actualidad',
          organization: 'ESPOL',
          role: 'Ayudante de Cátedra',
          summary:
            'Diseño de Software y Fundamentos de Programación: tutorías personalizadas, evaluación técnica, creación de material didáctico y puente cercano entre docentes y estudiantes.',
          tags: ['Diseño de Software', 'Fundamentos de Programación', 'Mentoría'],
        },
        {
          id: 'community-espol',
          period: 'Abr 2026 – Sep 2026',
          organization: 'ESPOL — Prácticas Comunitarias',
          role: 'Proyecto Tecnologías Programables',
          summary:
            'Instructora y diseñadora de un currículo visual de 6 lecciones de programación tangible, culminando con validación abierta al público en la Casa Abierta ESPOL.',
          tags: ['Currículo Visual', 'Programación Tangible', 'Casa Abierta ESPOL'],
        },
        {
          id: 'degree-espol',
          period: 'Oct 2023 – Actualidad',
          organization: 'ESPOL',
          role: 'Ingeniería en Computación',
          summary:
            '7mo semestre. Formación sólida en ingeniería de software, estructuras de datos, diseño centrado en el usuario y gestión de proyectos tecnológicos.',
          tags: ['7mo Semestre', 'Ingeniería de Software'],
        },
      ],
    },
    footer: {
      eyebrow: '05 · Contacto',
      title: '¿Conversamos?',
      subtitle:
        'Abierta a pasantías, roles remotos en Producto, UX/UI o Full-Stack, y colaboraciones donde diseño e ingeniería trabajen de la mano.',
      shelfHint: 'Elige un libro de la estantería para conectar',
      openMail: 'Abrir en correo',
      copiedToast: '¡Correo copiado al portapapeles!',
      backToTop: 'Volver arriba',
      cvBookLabel: 'CV',
      locationNote: 'Guayaquil, Ecuador',
      rights: 'Todos los derechos reservados.',
    },
  },

  en: {
    lang: 'en',
    cvUrl: '/cv-en.pdf',
    cvFileName: 'Eimmy-Ochoa-CV-EN.pdf',
    englishLevel: 'English: B2 High',
    navbar: {
      links: [
        { id: 'roles', label: 'Focus' },
        { id: 'work', label: 'Work' },
        { id: 'about', label: 'About' },
        { id: 'experience', label: 'Experience' },
        { id: 'contact', label: 'Contact' },
      ],
      cvLabel: 'Download CV',
      cvShortLabel: 'CV',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      switchLanguage: 'Switch language',
    },
    hero: {
      availability: 'Available for internships & remote roles',
      headlineStart: 'I design ',
      headlineAccent: 'digital experiences',
      headlineEnd: ', lead agile products, and build Full-Stack solutions.',
      description:
        'Computer Science student at ESPOL, bridging UX/UI design, agile product management, and Full-Stack engineering to craft clear, human-centered digital products.',
      primaryCta: 'View projects',
      secondaryCta: 'Download CV',
      badge: {
        role: 'Product · UX/UI · Full-Stack',
        flipHint: 'Click to flip ↻',
        flipBackHint: 'Flip to front ↻',
        english: 'English B2 High',
        education: 'ESPOL · Computer Science',
        copyEmail: 'Copy email',
        copied: 'Copied!',
        idLabel: 'BADGE · 2026',
        ariaLabel: 'Interactive badge for Eimmy Ochoa. Click to flip and view contact details.',
      },
    },
    roles: {
      eyebrow: '01 · The Doors',
      title: 'Choose a door to explore how I work',
      subtitle:
        'Each discipline brings a distinct lens to product building. Hover or tap a door to reveal its key deliverables.',
      deliverablesLabel: 'Key deliverables',
      enterCta: 'Click to enter',
      idleTitle: 'Explore my three disciplines',
      idleHint:
        'Hover over any door to swing it ajar and discover how I can contribute to your team.',
      items: [
        {
          id: 'pm',
          plaque: 'PRODUCT & PM',
          doorNumber: '01',
          tagline: 'Product vision, prioritization, and agile delivery.',
          deliverables: [
            'Agile planning (Scrum & Jira)',
            'Requirements gathering',
            'User validation',
            'Technical documentation (LaTeX)',
            'Cross-functional team coordination',
          ],
        },
        {
          id: 'ux',
          plaque: 'UX / UI DESIGN',
          doorNumber: '02',
          tagline: 'Clear, research-backed interfaces with editorial craft.',
          deliverables: [
            'Wireframing & prototyping in Figma',
            'Information architecture',
            'Clean interface design',
            'Usability testing',
            'Design systems',
          ],
        },
        {
          id: 'dev',
          plaque: 'FULL-STACK DEV',
          doorNumber: '03',
          tagline: 'Maintainable code from frontend to database.',
          deliverables: [
            'React, React Native & TypeScript',
            'Node.js & Python',
            'SQL & Supabase databases',
            'REST API integration',
            'Git & continuous deployment',
          ],
        },
      ],
    },
    work: {
      eyebrow: '02 · Selected Work',
      title: 'Case studies & recent projects',
      subtitle:
        'A curated selection of projects connecting real human needs with measurable product outcomes.',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'pm', label: 'Product & PM' },
        { id: 'ux', label: 'UX/UI' },
        { id: 'dev', label: 'Full-Stack' },
      ],
      viewCase: 'Read case study',
      emptyState: 'No projects in this category yet.',
      modal: {
        roleLabel: 'My role',
        problemLabel: 'Problem',
        processLabel: 'My Role & Process',
        resultLabel: 'Outcome',
        toolsLabel: 'Tools',
        closeLabel: 'Close case study',
      },
    },
    about: {
      eyebrow: '03 · About Me',
      title: 'Analytical curiosity meets editorial craft',
      bio: [
        "I'm Eimmy Ochoa, a Computer Science student at ESPOL based in Guayaquil, Ecuador. I thrive at the intersection of product strategy, UX/UI design, and Full-Stack engineering.",
        'I care deeply about listening to users, turning ambiguity into clear workflows, and carrying thoughtful visual craft all the way into production.',
      ],
      toolsHeading: 'Tools & stack',
      toolGroups: [
        {
          id: 'pm',
          label: 'Product / PM',
          items: ['Scrum', 'Jira', 'LaTeX', 'User Validation', 'Technical Documentation'],
        },
        {
          id: 'ux',
          label: 'UX / UI',
          items: ['Figma', 'Wireframing', 'Prototyping', 'Information Architecture', 'Design Systems'],
        },
        {
          id: 'dev',
          label: 'Full-Stack',
          items: ['React', 'React Native', 'TypeScript', 'Node.js', 'Python', 'SQL', 'Supabase', 'Git'],
        },
        {
          id: 'ai',
          label: 'Productivity & AI',
          items: ['Notion', 'GitHub Copilot', 'ChatGPT / Claude', 'AI-assisted Workflows'],
        },
      ],
    },
    experience: {
      eyebrow: '04 · Experience',
      title: 'Journey & education',
      subtitle:
        'Where I have led technical mentoring, visual curriculum design, and computer science foundations.',
      items: [
        {
          id: 'ta-espol',
          period: 'May 2025 – Present',
          organization: 'ESPOL',
          role: 'Teaching Assistant',
          summary:
            'Software Design & Programming Fundamentals: hands-on tutoring, technical grading, instructional material design, and acting as a bridge between faculty and students.',
          tags: ['Software Design', 'Programming Fundamentals', 'Mentoring'],
        },
        {
          id: 'community-espol',
          period: 'Apr 2026 – Sep 2026',
          organization: 'ESPOL — Community Service',
          role: 'Programmable Technologies Project',
          summary:
            'Instructor and designer of a 6-lesson visual curriculum on tangible programming, validated live with attendees at the ESPOL Open House.',
          tags: ['Visual Curriculum', 'Tangible Programming', 'ESPOL Open House'],
        },
        {
          id: 'degree-espol',
          period: 'Oct 2023 – Present',
          organization: 'ESPOL',
          role: 'B.S. in Computer Science',
          summary:
            '7th semester. Strong foundation in software engineering, data structures, human-centered design, and agile product delivery.',
          tags: ['7th Semester', 'Software Engineering'],
        },
      ],
    },
    footer: {
      eyebrow: '05 · Contact',
      title: "Let's talk.",
      subtitle:
        'Open to internships, remote roles in Product, UX/UI, or Full-Stack, and collaborations where design and engineering work hand in hand.',
      shelfHint: 'Pick a book from the shelf to connect',
      openMail: 'Open mail app',
      copiedToast: 'Email copied to clipboard!',
      backToTop: 'Back to top',
      cvBookLabel: 'Resume',
      locationNote: 'Guayaquil, Ecuador',
      rights: 'All rights reserved.',
    },
  },
}
