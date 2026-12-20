import type { SiteCopy } from './types';

/**
 * Primary Spanish copy layer structured so an English mirror (`en.ts`)
 * can map 1:1 in v0.2.0 without modifying component markup.
 *
 * Positioning rules: see `docs/05-design/content-guidelines.md`.
 */
export const COPY_ES: SiteCopy = {
  lang: 'es',
  locale: 'es_ES',
  meta: {
    defaultTitle: 'roddorr — Ingeniero de software full-stack con enfoque en calidad',
    defaultDescription:
      'Ingeniero de software full-stack con enfoque en calidad y automatización de pruebas. Diseño, construyo y verifico sistemas completos: del requisito al pipeline.',
    skipToContent: 'Saltar al contenido principal',
  },
  identity: {
    eyebrow: 'Ingeniero de software full-stack · Enfoque en calidad',
    headline:
      'Ingeniero de software full-stack con enfoque en calidad y automatización de pruebas.',
    methodLine: 'Diseño, construyo y verifico sistemas completos: del requisito al pipeline.',
    footerTagline: 'Ingeniero de software full-stack con enfoque en calidad.',
    personJobTitle:
      'Ingeniero de software full-stack con enfoque en calidad y automatización de pruebas',
    personDescription:
      'Diseño, construyo y verifico sistemas completos: del requisito al pipeline.',
  },
  nav: {
    home: 'Inicio',
    projects: 'Proyectos',
    about: 'Sobre mí',
    contact: 'Contacto',
    brandHomeAria: 'Ir al inicio',
    mainNavAria: 'Navegación principal',
    mobileNavAria: 'Navegación móvil',
    openMenuAria: 'Abrir menú de navegación',
    closeMenuAria: 'Cerrar menú de navegación',
    cvAria: 'CV (PDF)',
  },
  footer: {
    contactNavAria: 'Enlaces de contacto y perfil',
    emailLabel: 'Email',
    githubLabel: 'GitHub',
    linkedinLabel: 'LinkedIn',
    cvLabel: 'CV (PDF)',
    newTabSrOnly: ' (se abre en una nueva pestaña)',
  },
  home: {
    primaryCta: 'Ver proyectos',
    secondaryCta: 'Contacto',
    projectsEyebrow: 'Trabajo seleccionado',
    projectsHeading: 'Proyectos destacados',
    projectsIntro:
      'Cuatro dominios distintos — inventario en tiempo real, bibliotecas, apoyo clínico y procesamiento de audio — con la misma constante: arquitectura limpia, pruebas automatizadas y decisiones documentadas.',
    projectsViewAll: 'Ver índice completo',
    engineeringEyebrow: 'Enfoque de ingeniería',
    engineeringHeading: 'Cómo construyo y verifico software',
    engineeringDescription:
      'Aplico el mismo rigor en cada proyecto: arquitectura explícita, pruebas automatizadas y decisiones documentadas.',
    engineeringPillars: [
      {
        icon: 'ctp:folder-core',
        title: 'Arquitectura explícita',
        description:
          'Separación clara de responsabilidades (hexagonal, DDD o diseño modular según el problema) y tradeoffs documentados por escrito.',
      },
      {
        icon: 'ctp:playwright',
        title: 'Calidad automatizada',
        description:
          'Pruebas E2E e integración con Testcontainers, contratos OpenAPI, fuzzing, accesibilidad y benchmarks repetibles.',
      },
      {
        icon: 'ctp:workflow',
        title: 'SDLC y CI/CD reales',
        description:
          'Historias de usuario en Gherkin, DoR/DoD, Conventional Commits, matrices de trazabilidad y pipelines que bloquean regresiones.',
      },
    ],
  },
  projects: {
    metaTitle: 'Proyectos',
    metaDescription:
      'Cuatro casos de estudio en inventario en tiempo real, bibliotecas, apoyo clínico y audio: misma arquitectura explícita, pruebas automatizadas y decisiones documentadas.',
    eyebrow: 'Casos de estudio',
    heading: 'Proyectos',
    intro:
      'Cuatro dominios distintos — inventario en tiempo real, bibliotecas, apoyo clínico y procesamiento de audio — construidos con la misma constante: arquitectura limpia, pruebas automatizadas y decisiones documentadas.',
    listAria: 'Listado de proyectos destacados',
    otherProjectsHeading: 'Otros proyectos',
    creditScoringTitle: 'Credit Scoring',
    creditScoringSummary: 'Modelo analítico de evaluación de riesgo crediticio.',
    viewRepoLabel: 'Ver repositorio',
    readCaseStudyLabel: 'Leer caso de estudio',
    backToProjectsLabel: 'Volver a proyectos',
  },
  about: {
    metaTitle: 'Sobre mí',
    metaDescription:
      'Ingeniero de software full-stack con enfoque en calidad y automatización de pruebas: experiencia, formación académica e idiomas.',
    eyebrow: 'Perfil',
    heading: 'Sobre mí',
    summaryHeading: 'Resumen',
    summaryBody:
      'Egresé de Ingeniería de Sistemas Computacionales con más de un año de experiencia construyendo aplicaciones web y pipelines verificables. Diseño, construyo y verifico sistemas completos: del requisito al pipeline. He trabajado en software clínico, gestión bibliotecaria, inventario en tiempo real y procesamiento de audio aplicando la misma constante: arquitectura limpia, pruebas automatizadas y decisiones documentadas.',
    experienceHeading: 'Experiencia',
    experienceTimelineAria: 'Línea de tiempo de experiencia laboral',
    educationAndLanguagesHeading: 'Educación e idiomas',
    educationHeading: 'Formación académica',
    degree: 'Ingeniería de Sistemas Computacionales',
    university: 'Universidad Privada del Norte',
    graduationPeriod: 'Mar 2022 – 2026 · Egresado',
    languagesHeading: 'Idiomas',
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'Avanzado (C2 · Professional Fluency)' },
      { name: 'Portugués', level: 'Intermedio-Avanzado (B2)' },
    ],
    skillsHeading: 'Áreas técnicas principales',
    skillAreas: [
      {
        icon: 'ctp:folder-server',
        title: 'Ingeniería Full-Stack',
        summary:
          'Python (FastAPI, Pandas), PHP (Laravel), Java 17 (Spring Boot), Go, JavaScript (ES6+), TypeScript, React, Next.js, Vue 3, Tailwind CSS y APIs RESTful con OpenAPI 3.1.',
      },
      {
        icon: 'ctp:folder-tests',
        title: 'Calidad y Automatización de Pruebas',
        summary:
          'Selenium, Playwright E2E, PHPUnit, Testcontainers, BDD con Gherkin, pruebas funcionales y de regresión, n8n, ETL con Pandas y accesibilidad WCAG 2.1 AA.',
      },
      {
        icon: 'ctp:folder-core',
        title: 'Bases de Datos y Arquitectura',
        summary:
          'PostgreSQL, MySQL, SQL Server, MongoDB, integridad referencial, arquitectura limpia y hexagonal, DDD, CQRS y decisiones documentadas (ADRs).',
      },
      {
        icon: 'ctp:workflow',
        title: 'Cloud, CI/CD y Proceso',
        summary:
          'GitHub Actions, Docker, Flyway, Railway, Neon, Render, Vercel, Apache, Scrum, Kanban, DoR/DoD y Conventional Commits.',
      },
    ],
    locationHeading: 'Ubicación',
    exploreProjectsCta: 'Explorar casos de estudio',
    downloadCvCta: 'Descargar CV (PDF)',
  },
  contact: {
    metaTitle: 'Contacto',
    metaDescription:
      'Contacto directo por correo para roles de ingeniería de software full-stack con foco en calidad, disponibilidad y zona horaria (UTC-5).',
    eyebrow: 'Contacto directo',
    heading: 'Hablemos',
    intro:
      'Escríbeme por correo si buscas un ingeniero full-stack que integra arquitectura limpia y verificación automatizada en el mismo flujo. Respondo con mayor rapidez por este canal.',
    emailLabel: 'Correo electrónico',
    emailNoJsFallback: 'Activa JavaScript para ver la dirección de correo.',
    emailCtaLabel: 'Escribir por correo',
    emailSubject: 'Contacto desde tu portafolio',
    copyEmailLabel: 'Copiar correo',
    copiedFeedback: 'Copiado',
    copyErrorFeedback: 'No se pudo copiar',
    contextHeading: 'Contexto rápido',
    contextLabels: {
      availability: 'Disponibilidad',
      roles: 'Roles',
      location: 'Ubicación y zona horaria',
      languages: 'Idiomas',
      modality: 'Modalidad',
      responseTime: 'Tiempo de respuesta',
    },
    defaultAvailability: 'Abierto a oportunidades laborales',
    rolesValue: 'Full-stack Engineer con foco en calidad (SDET, automatización de pruebas)',
    defaultLocation: 'Lima, Perú (UTC-5)',
    languagesValue: 'Español (nativo) · Inglés (C2) · Portugués (B2)',
  },
  notFound: {
    metaTitle: 'Página no encontrada',
    metaDescription: 'La ruta solicitada no existe en este sitio.',
    eyebrow: 'Error 404',
    heading: 'Página no encontrada',
    body: 'La dirección que buscas no existe o fue movida. Puedes volver al inicio o revisar el índice de proyectos.',
    homeCta: 'Ir al inicio',
    projectsCta: 'Ver proyectos',
  },
};
