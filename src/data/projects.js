export const PROJECT_CATEGORIES = {
  pm: {
    id: 'pm',
    label: { es: 'Product & PM', en: 'Product & PM' },
    badgeClass: 'bg-salvia/30 text-bosque border-bosque/15',
  },
  ux: {
    id: 'ux',
    label: { es: 'UX / UI', en: 'UX / UI' },
    badgeClass: 'bg-lavanda/30 text-ciruela border-ciruela/15',
  },
  dev: {
    id: 'dev',
    label: { es: 'Full-Stack', en: 'Full-Stack' },
    badgeClass: 'bg-ciruela/12 text-ciruela border-ciruela/20',
  },
}

/**
 * Estructura escalable de proyectos / casos de estudio.
 * Para agregar un nuevo proyecto en el futuro, basta añadir un objeto a este arreglo.
 */
export const PROJECTS = [
  {
    id: 'prolecom',
    number: '01',
    categories: ['pm', 'ux'],
    accentColor: 'bosque',
    tools: ['Scrum', 'Jira', 'Figma', 'LaTeX', 'React Native'],
    es: {
      title: 'Prolecom',
      date: 'May 2026 – Ago 2026',
      role: 'Scrum Master, Diseñadora UX/UI y Documentación Técnica',
      summary:
        'Plataforma web y móvil unificada para aprendizaje interactivo, gestionada bajo Scrum con documentación técnica formal en LaTeX.',
      problem:
        'Necesidad de una plataforma web y móvil unificada para aprendizaje interactivo con entregables claros y experiencia consistente.',
      process:
        'Lideré planificación de sprints y seguimiento bajo Scrum; estructuré la arquitectura de información, manual de usuario y documentación técnica en LaTeX.',
      result:
        'Entrega completa del producto web y móvil con documentación formal y flujo ágil organizado.',
    },
    en: {
      title: 'Prolecom',
      date: 'May 2026 – Aug 2026',
      role: 'Scrum Master, UX/UI Designer & Technical Documentation',
      summary:
        'Unified web and mobile interactive learning platform delivered under Scrum with formal LaTeX technical documentation.',
      problem:
        'Need for a unified web and mobile platform for interactive learning with clear deliverables and a consistent cross-device experience.',
      process:
        'Led sprint planning and agile tracking under Scrum; structured information architecture, user manual, and formal technical documentation in LaTeX.',
      result:
        'Complete web and mobile product delivery backed by formal documentation and an organized agile workflow.',
    },
  },
  {
    id: 'glucotech',
    number: '02',
    categories: ['ux', 'pm'],
    accentColor: 'ciruela',
    tools: ['Figma', 'Product Design', 'User Validation', 'Prototyping'],
    es: {
      title: 'Glucotech',
      date: 'Nov 2025 – Ene 2026',
      role: 'Diseño de Producto y Validación con Usuarios',
      summary:
        'Propuesta de producto y app móvil accesible para monitoreo continuo de glucosa, validada en campo con más de 200 personas.',
      problem:
        'Diseñar una propuesta clara e intuitiva para monitoreo continuo de glucosa acompañada de una app móvil accesible.',
      process:
        'Definición de propuesta de valor, prototipado interactivo de la app móvil y sesiones de validación en campo.',
      result:
        'Validado con más de 200 estudiantes y docentes en la feria de emprendimiento de ESPOL, iterando el diseño con feedback real.',
    },
    en: {
      title: 'Glucotech',
      date: 'Nov 2025 – Jan 2026',
      role: 'Product Design & User Validation',
      summary:
        'Accessible continuous glucose monitoring product concept and mobile app, field-validated with 200+ users.',
      problem:
        'Design a clear, intuitive value proposition for continuous glucose monitoring paired with an accessible mobile app.',
      process:
        'Defined the value proposition, built interactive mobile prototypes in Figma, and ran hands-on field validation sessions.',
      result:
        'Validated with over 200 students and faculty at the ESPOL Entrepreneurship Fair, iterating the design from real user feedback.',
    },
  },
  {
    id: 'el-grimorio',
    number: '03',
    categories: ['dev', 'ux'],
    accentColor: 'salvia',
    tools: ['React Native (Expo)', 'Supabase', 'TypeScript', 'UI Design'],
    es: {
      title: 'El Grimorio',
      date: 'Dic 2025 – Ene 2026',
      role: 'Desarrolladora Full-Stack y Diseñadora UI',
      summary:
        'App companion móvil multiplataforma para gestionar información compleja y sesiones en tiempo real con sincronización en la nube.',
      problem:
        'Crear una app companion móvil ágil para gestionar información compleja y sesiones en tiempo real sin saturar la interfaz.',
      process:
        'Diseño de interfaz limpia y desarrollo multiplataforma end-to-end con sincronización en la nube.',
      result:
        'Aplicación móvil funcional compilada para Android con navegación fluida y datos en tiempo real.',
    },
    en: {
      title: 'El Grimorio',
      date: 'Dec 2025 – Jan 2026',
      role: 'Full-Stack Developer & UI Designer',
      summary:
        'Cross-platform mobile companion app for managing complex records and real-time sessions with cloud synchronization.',
      problem:
        'Build an agile mobile companion app to manage complex information and live sessions without overwhelming the interface.',
      process:
        'Designed a clean, uncluttered interface and led end-to-end cross-platform development with cloud synchronization.',
      result:
        'Functional mobile app compiled for Android featuring fluid navigation and real-time cloud data.',
    },
  },
]
