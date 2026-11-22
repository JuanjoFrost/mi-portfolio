import { Localized } from './lang';

/** Textos de la interfaz que no vienen del perfil. */
export const UI = {
  // Navegación
  skipToContent: { es: 'Saltar al contenido', en: 'Skip to content' },
  navAbout: { es: 'Sobre mí', en: 'About' },
  navExperience: { es: 'Experiencia', en: 'Experience' },
  navEducation: { es: 'Formación', en: 'Education' },
  navProjects: { es: 'Proyectos', en: 'Projects' },
  navSkills: { es: 'Habilidades', en: 'Skills' },
  navContact: { es: 'Contacto', en: 'Contact' },
  mainNav: { es: 'Navegación principal', en: 'Main navigation' },
  mobileNav: { es: 'Navegación móvil', en: 'Mobile navigation' },
  openMenu: { es: 'Abrir menú', en: 'Open menu' },
  closeMenu: { es: 'Cerrar menú', en: 'Close menu' },
  toLightTheme: { es: 'Activar tema claro', en: 'Switch to light theme' },
  toDarkTheme: { es: 'Activar tema oscuro', en: 'Switch to dark theme' },
  switchLang: { es: 'Ver en inglés', en: 'Ver en español' },

  // Hero
  greeting: { es: 'Hola, soy', en: "Hi, I'm" },
  ctaWhatsapp: { es: 'Hablemos por WhatsApp', en: "Let's talk on WhatsApp" },
  ctaContact: { es: 'Cuéntame tu proyecto', en: 'Tell me about your project' },
  ctaResume: { es: 'Descargar CV', en: 'Download CV' },
  scrollDown: { es: 'Ir a la sección Sobre mí', en: 'Go to the About section' },

  // Sobre mí
  aboutEyebrow: { es: 'Sobre mí', en: 'About' },
  aboutTitle: { es: 'Qué puedo hacer por tu proyecto', en: 'What I can do for your project' },
  statYears: { es: 'Años desarrollando software', en: 'Years building software' },
  statCompanies: { es: 'Empresas y equipos', en: 'Companies and teams' },

  // Experiencia
  experienceEyebrow: { es: 'Trayectoria', en: 'Career' },
  experienceTitle: { es: 'Experiencia profesional', en: 'Professional experience' },
  current: { es: 'Actual', en: 'Current' },
  present: { es: 'Actualidad', en: 'Present' },
  showLess: { es: 'Ver menos', en: 'Show less' },
  showMore: { es: 'Ver {n} más', en: 'Show {n} more' },

  // Formación
  educationEyebrow: { es: 'Formación', en: 'Education' },
  educationTitle: { es: 'Estudios y certificaciones', en: 'Studies and certifications' },
  certifications: { es: 'Certificaciones', en: 'Certifications' },
  volunteering: { es: 'Voluntariado', en: 'Volunteering' },

  // Proyectos
  projectsEyebrow: { es: 'Portfolio', en: 'Portfolio' },
  projectsTitle: { es: 'Proyectos', en: 'Projects' },

  // Habilidades
  skillsEyebrow: { es: 'Habilidades', en: 'Skills' },
  skillsTitle: { es: 'Tecnologías con las que trabajo', en: 'Technologies I work with' },
  languages: { es: 'Idiomas', en: 'Languages' },

  // Contacto
  contactEyebrow: { es: 'Contacto', en: 'Contact' },
  contactTitle: { es: 'Hablemos de tu proyecto', en: "Let's talk about your project" },
  location: { es: 'Ubicación', en: 'Location' },

  // Formulario
  formTitle: { es: 'Cuéntame qué necesitas', en: 'Tell me what you need' },
  formName: { es: 'Nombre', en: 'Name' },
  formEmail: { es: 'Email', en: 'Email' },
  formMessage: { es: 'Tu proyecto', en: 'Your project' },
  formMessageHint: {
    es: 'Qué quieres construir, en qué plazo y con qué presupuesto aproximado.',
    en: 'What you want to build, your timeline and an approximate budget.',
  },
  formSubmit: { es: 'Enviar mensaje', en: 'Send message' },
  formSending: { es: 'Enviando…', en: 'Sending…' },
  formSuccess: {
    es: 'Mensaje enviado. Te respondo en menos de 24 horas.',
    en: 'Message sent. I will get back to you within 24 hours.',
  },
  formError: {
    es: 'No se pudo enviar. Escríbeme por WhatsApp o email y lo vemos.',
    en: 'It could not be sent. Reach me on WhatsApp or email instead.',
  },
  formRequired: { es: 'Este campo es obligatorio', en: 'This field is required' },
  formInvalidEmail: { es: 'Revisa el formato del email', en: 'Check the email format' },
  formOrDirect: { es: 'O escríbeme directamente', en: 'Or reach me directly' },
  openFormCta: { es: 'Enviar un mensaje', en: 'Send a message' },
  closeForm: { es: 'Cerrar formulario', en: 'Close form' },
  formPreviewNotice: {
    es: 'Vista previa. No se enviará nada hasta configurar formAccessKey.',
    en: 'Preview only. Nothing will be sent until formAccessKey is configured.',
  },

  // Pie
  backToTop: { es: 'Volver arriba', en: 'Back to top' },

  // Metadatos del documento
  pageDescription: {
    es: 'Desarrollo de aplicaciones web y móviles a medida en Santiago de Chile. Angular, micro frontends y arquitectura hexagonal, con capacidad full stack en .NET, SQL Server y React Native.',
    en: 'Custom web and mobile application development in Santiago, Chile. Angular, micro frontends and hexagonal architecture, with full stack capability in .NET, SQL Server and React Native.',
  },
} satisfies Record<string, Localized>;

export type UiKey = keyof typeof UI;
