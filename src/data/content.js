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
        { id: 'ux', label: 'UX / UI Design' },
        { id: 'dev', label: 'Full-Stack Dev' },
      ],
      activeFilterNote: 'Filtro activo desde Las Puertas:',
      viewCase: 'Ver caso de estudio',
      comingSoon: 'Galería interactiva en Etapa 5',
    },
    about: {
      eyebrow: '03 · Sobre Mí',
      title: 'Curiosidad analítica con sensibilidad artesanal',
      bio: [
        'Soy Eimmy Ochoa, diseñadora y desarrolladora enfocada en crear productos digitales humanos, ordenados y memorables desde Guayaquil, Ecuador.',
        'Disfruto tender puentes entre diseño e ingeniería: entender el negocio, escuchar a las personas y llevar cada detalle visual hasta producción.',
      ],
      details: [
        { label: 'Ubicación', value: 'Guayaquil, Ecuador' },
        { label: 'Idiomas', value: 'Español (Nativo) · Inglés (B2 Alto)' },
        { label: 'Enfoque', value: 'Product Design · UX/UI · Frontend' },
      ],
    },
    experience: {
      eyebrow: '04 · Experiencia',
      title: 'Trayectoria y formación',
      subtitle:
        'Resumen cronológico de roles, proyectos clave y aprendizaje continuo.',
      placeholderNote: 'Línea de tiempo detallada en construcción para la siguiente etapa.',
    },
    footer: {
      eyebrow: '05 · Contacto',
      title: '¿Construimos algo juntas o juntos?',
      subtitle:
        'Abierta a oportunidades de Producto, UX/UI y Frontend, colaboraciones freelance o una buena conversación sobre diseño.',
      emailCta: 'Escribirme por correo',
      copyEmail: 'Copiar correo',
      copied: '¡Correo copiado!',
      locationNote: 'Hecho con cuidado desde Guayaquil, Ecuador.',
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
        { id: 'ux', label: 'UX / UI Design' },
        { id: 'dev', label: 'Full-Stack Dev' },
      ],
      activeFilterNote: 'Active filter from The Doors:',
      viewCase: 'Read case study',
      comingSoon: 'Interactive gallery in Stage 5',
    },
    about: {
      eyebrow: '03 · About Me',
      title: 'Analytical curiosity meets editorial craft',
      bio: [
        "I'm Eimmy Ochoa, a designer and frontend builder focused on crafting humane, structured, and memorable digital products from Guayaquil, Ecuador.",
        'I love bridging design and engineering: understanding business goals, listening closely to users, and shipping thoughtful visual details to production.',
      ],
      details: [
        { label: 'Location', value: 'Guayaquil, Ecuador' },
        { label: 'Languages', value: 'Spanish (Native) · English (B2 High)' },
        { label: 'Focus', value: 'Product Design · UX/UI · Frontend' },
      ],
    },
    experience: {
      eyebrow: '04 · Experience',
      title: 'Background & milestones',
      subtitle:
        'A chronological overview of roles, key initiatives, and continuous learning.',
      placeholderNote: 'Detailed interactive timeline coming in the next stage.',
    },
    footer: {
      eyebrow: '05 · Contact',
      title: "Let's build something thoughtful together",
      subtitle:
        'Open to Product Design, UX/UI, and Frontend opportunities, freelance collaborations, or a friendly chat about design.',
      emailCta: 'Send me an email',
      copyEmail: 'Copy email',
      copied: 'Email copied!',
      locationNote: 'Crafted with care from Guayaquil, Ecuador.',
      rights: 'All rights reserved.',
    },
  },
}
