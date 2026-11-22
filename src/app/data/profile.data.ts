import { Profile } from './profile.model';

/* ============================================================================
 * DATOS DEL PERFIL — EDITA SOLO ESTE FICHERO
 * ----------------------------------------------------------------------------
 * Los campos con forma { es: '...', en: '...' } tienen versión en los dos
 * idiomas. Los nombres propios (empresas, tecnologías, certificaciones,
 * cargos) van en texto plano porque no se traducen.
 *
 * Las fechas se guardan como 'AAAA-MM' (o 'AAAA'): la web calcula sola las
 * duraciones y las traduce. Omitir `end` significa "hasta la actualidad".
 * Las secciones cuyo array esté vacío ([]) no se renderizan.
 * ========================================================================== */

export const profile: Profile = {
  name: 'Juanjo',

  headline: {
    es: 'Ingeniero en Informática · Desarrollo web y móvil a medida',
    en: 'Software Engineer · Custom web and mobile development',
  },

  location: {
    es: 'Santiago, Región Metropolitana, Chile',
    en: 'Greater Santiago, Chile',
  },

  tagline: {
    es: 'Diseño y construyo aplicaciones web y móviles a medida: desde la planificación hasta la puesta en marcha con la arquitectura que tu producto necesita para crecer.',
    en: 'I design and build custom web and mobile applications: from the data model to the interface, with the architecture your product needs to grow.',
  },

  contactLead: {
    es: '¿Tienes un producto que construir, un sistema que modernizar o un equipo que necesita refuerzo técnico? Cuéntame qué necesitas y te respondo con una propuesta concreta.',
    en: 'Do you have a product to build, a system to modernise or a team that needs technical reinforcement? Tell me what you need and I will come back with a concrete proposal.',
  },

  // El rótulo debe describir el vínculo real: son empresas y equipos en los
  // que has trabajado, no clientes tuyos.
  companiesLead: {
    es: 'Empresas y equipos con los que he trabajado',
    en: 'Companies and teams I have worked with',
  },

  // Sin `logo`, se muestra el nombre como texto. Para añadir uno, deja el
  // fichero en `public/logos/` y referencia la ruta.
  companies: [
    { name: 'IBM', logo: 'logos/ibm.svg' },
    { name: 'Loomis', logo: 'logos/loomis.svg' },
    { name: 'SKC Maquinarias', logo: 'logos/skc.webp' },
    { name: 'ACL', logo: 'logos/acl.png' },
    { name: 'Gatblac', logo: 'logos/gatblac.webp' },
    { name: 'E-CertChile', logo: 'logos/ecertchile.png' },
    { name: 'Controla Gestión', logo: 'logos/controlagestion.png' },
  ],

  // Inicio de la carrera en tecnología (E-CertChile). Alimenta el contador de años.
  careerStart: '2021-12',

  // Deja una foto en `public/` (p. ej. public/perfil.jpg) y pon aquí 'perfil.jpg'.
  photo: '',

  // Deja tu CV en `public/` (p. ej. public/cv.pdf) y pon aquí 'cv.pdf'.
  resume: '',

  about: {
    es: [
      'Construyo software para empresas que necesitan que su operación funcione en digital. Cubro el ciclo completo —diseño de base de datos, back-end, API y front-end—, así que puedo hacerme cargo de un producto entero o integrarme en un equipo que ya está en marcha, sin que tengas que coordinar a varios proveedores.',
    ],
    en: [
      'I build software for companies that need their operations to work digitally. I cover the full cycle — database design, back-end, API and front-end — so I can take charge of an entire product or join a team that is already running, without you having to coordinate several suppliers.',
    ],
  },

  highlightStat: {
    value: '2',
    label: { es: 'Países con sistemas en producción', en: 'Countries with systems in production' },
  },

  pillars: [
    {
      icon: 'layers',
      title: { es: 'Del dato a la interfaz', en: 'From data to interface' },
      description: {
        es: 'Diseño la base de datos, construyo el back-end y la API, y desarrollo el front. Puedes encargarme el producto entero sin coordinar a varios proveedores, o puedo integrarme en el equipo que ya tienes.',
        en: 'I design the database, build the back-end and the API, and develop the front-end. You can hand me the whole product without coordinating several suppliers, or I can join the team you already have.',
      },
    },
    {
      icon: 'shield',
      title: { es: 'Probado en entornos críticos', en: 'Proven in critical environments' },
      description: {
        es: 'Hoy desarrollo iniciativas basadas en IA para un cliente del sector banca dentro de un equipo de IBM. Antes construí módulos del ERP con el que Loomis opera en Chile y Argentina.',
        en: 'I currently develop AI-driven initiatives for a banking client as part of an IBM team. Before that I built modules of the ERP that Loomis operates with in Chile and Argentina.',
      },
    },
    {
      icon: 'code',
      title: { es: 'Preparado para durar', en: 'Built to last' },
      description: {
        es: 'Micro frontends con Module Federation, arquitectura hexagonal y Atomic Design. Arquitecturas que tu equipo puede mantener y hacer crecer sin tener que reescribirlas.',
        en: 'Micro frontends with Module Federation, hexagonal architecture and Atomic Design. Architectures your team can maintain and grow without having to rewrite them.',
      },
    },
  ],

  deliverablesTitle: {
    es: 'Qué incluye siempre trabajar conmigo',
    en: 'What working with me always includes',
  },

  deliverables: {
    es: [
      'Levantamiento de requisitos contigo, no sobre supuestos',
      'Propuesta de arquitectura antes de escribir código',
      'APIs documentadas con Swagger',
      'Pruebas automatizadas, unitarias y end to end',
      'Capacitación al usuario final y manuales de uso',
      // Señal de confianza fuerte, pero es un compromiso comercial: confírmalo o bórralo.
      'El código y los repositorios son tuyos desde el primer día',
    ],
    en: [
      'Requirements gathered with you, not based on assumptions',
      'An architecture proposal before writing any code',
      'APIs documented with Swagger',
      'Automated testing, both unit and end to end',
      'End-user training and usage manuals',
      'The code and the repositories are yours from day one',
    ],
  },

  // Consigue la tuya gratis en https://web3forms.com (te la envían por email).
  // Mientras esté vacía, la sección de contacto muestra solo las tarjetas.
  formAccessKey: '',

  // Solo para ver el formulario mientras no haya clave. Ponlo en false
  // (o consigue la clave) antes de publicar: en vista previa no envía nada.
  formPreview: true,

  socials: [
    {
      label: 'LinkedIn',
      value: 'juan-josé-marco-gonzález',
      url: 'https://www.linkedin.com/in/juan-josé-marco-gonzález-6371b8217/',
      icon: 'linkedin',
    },
    {
      label: 'WhatsApp',
      value: '+56 9 4206 3293',
      // El texto predefinido baja la fricción: el cliente no parte de una hoja en blanco.
      url: 'https://wa.me/56942063293?text=Hola%20Juan%20Jos%C3%A9%2C%20vi%20tu%20p%C3%A1gina%20y%20me%20gustar%C3%ADa%20conversar%20sobre%20un%20proyecto.',
      icon: 'whatsapp',
    },
    {
      label: 'Email',
      value: 'juanjognzl@gmail.com',
      url: 'mailto:juanjognzl@gmail.com',
      icon: 'email',
    },
  ],

  experience: [
    {
      role: 'Full Stack Engineer',
      company: 'ACL',
      companyLogo: 'logos/acl.png',
      location: { es: 'Gran Santiago, Chile', en: 'Greater Santiago, Chile' },
      start: '2026-04',
      type: { es: 'Jornada completa · Híbrido', en: 'Full-time · Hybrid' },
      highlights: {
        es: [
          'Desarrollo de funcionalidades en microservicios con Node.js y NestJS.',
          'Implementación de servicios cloud en AWS.',
          'Implementación de SEO.',
        ],
        en: [
          'Develop microservices features in Node with NestJS.',
          'AWS cloud services implementation.',
          'SEO implementation.',
        ],
      },
      tech: ['Node.js', 'NestJS', 'AWS', 'Microservicios', 'SEO'],
    },
    {
      role: 'Frontend Developer',
      company: 'ACL',
      companyLogo: 'logos/acl.png',
      location: { es: 'Gran Santiago, Chile', en: 'Greater Santiago, Chile' },
      start: '2025-09',
      type: { es: 'Jornada completa · Híbrido', en: 'Full-time · Hybrid' },
      highlights: {
        es: [
          'Contribución a iniciativas basadas en IA para un cliente del sector banca, formando parte de un equipo de IBM a través de ACL.',
          'Desarrollo de aplicaciones web y móviles con Angular 19+ dentro de una arquitectura de micro frontends.',
          'Construcción y mantenimiento de funcionalidades con Angular: componentes, módulos, servicios, enrutado con guards, directivas y pipes.',
          'Micro frontends mediante Module Federation.',
          'Integración con APIs basadas en arquitectura de microservicios y BFF.',
          'Aplicación de los principios de arquitectura hexagonal.',
          'Diseño de interfaces siguiendo la metodología Atomic Design y Storybook.',
          'Estilado de las aplicaciones con Sass y Tailwind CSS.',
          'Implementación de analítica y tracking con Google Analytics.',
          'Trabajo bajo metodología Scrum en entornos colaborativos, con Git y GitLab como control de versiones.',
          'Trabajo con entornos contenerizados (Docker y Podman).',
        ],
        en: [
          'Contribution to AI-driven initiatives for a banking client as part of an IBM team via ACL.',
          'Development of web and mobile applications using Angular 19+, within a micro frontend architecture.',
          'Built and maintained features using Angular: components, modules, services, routing with guards, directives and pipes.',
          'Micro frontends using Module Federation.',
          'Integrated applications with APIs based on microservices and BFF architecture.',
          'Applied hexagonal architecture principles.',
          'Designed UI following the Atomic Design methodology and Storybook.',
          'Styled applications using Sass and Tailwind CSS.',
          'Implemented tracking with Google Analytics.',
          'Worked under Scrum methodology in collaborative environments, with Git and GitLab for version control.',
          'Worked with containerised environments (Docker and Podman).',
        ],
      },
      tech: [
        'Angular 19+',
        'Module Federation',
        'Arquitectura hexagonal',
        'Atomic Design',
        'Storybook',
        'Sass',
        'Tailwind CSS',
        'Docker',
        'Podman',
        'GitLab',
        'Scrum',
      ],
    },
    {
      role: 'Development Coordinator',
      company: 'Gatblac',
      companyLogo: 'logos/gatblac.webp',
      location: { es: 'Región Metropolitana, Chile', en: 'Santiago Metropolitan Region, Chile' },
      start: '2024-11',
      end: '2025-09',
      type: { es: 'Jornada completa · Híbrido', en: 'Full-time · Hybrid' },
      highlights: {
        es: [
          'Gestión y coordinación de proyectos de desarrollo, combinando perfil técnico y de liderazgo.',
          'Administración de Azure DevOps junto al Product Owner y al KAM de Tecnología para asignar tareas, hacer seguimiento del avance y asegurar el cumplimiento de objetivos.',
          'Contribución activa al desarrollo de las soluciones tecnológicas del equipo.',
        ],
        en: [
          'Managed and coordinated development projects, combining technical and leadership skills.',
          'Managed Azure DevOps together with the Product Owner and the Technology KAM to assign tasks, monitor progress and ensure goals were met.',
          'Actively contributed to the development of the team’s technology solutions.',
        ],
      },
      tech: ['Azure DevOps', 'Scrum', 'Liderazgo de equipos'],
    },
    {
      role: 'Software Engineer',
      company: 'Gatblac',
      companyLogo: 'logos/gatblac.webp',
      location: { es: 'Gran Santiago, Chile', en: 'Greater Santiago, Chile' },
      start: '2024-07',
      end: '2025-09',
      type: { es: 'Jornada completa · Híbrido', en: 'Full-time · Hybrid' },
      highlights: {
        es: ['Desarrollo full stack con Angular y .NET sobre T-SQL y SQL Server.'],
        en: ['Full stack development with Angular and .NET over T-SQL and SQL Server.'],
      },
      tech: ['Angular 12', 'Angular 7', '.NET', 'T-SQL', 'SQL Server'],
    },
    {
      role: 'Full-stack Developer',
      company: 'Loomis Chile',
      companyLogo: 'logos/loomis.svg',
      location: { es: 'Gran Santiago, Chile', en: 'Greater Santiago, Chile' },
      start: '2022-03',
      end: '2024-06',
      type: { es: 'Jornada completa · En remoto', en: 'Full-time · Remote' },
      highlights: {
        es: [
          'Desarrollo full stack de módulos para distintas áreas del sistema principal de la compañía: desde el diseño de base de datos y la construcción del back-end y la API REST hasta el diseño e implementación del front-end.',
          'Desarrollo de interfaces y funcionalidades en React Native para la aplicación móvil de portavalores, creando datos en webservices y consumiéndolos vía API REST.',
          'Levantamiento de requisitos con clientes internos y externos de la compañía.',
          'Soporte de la aplicación móvil de gestión de valores y del sistema web principal WEIS ERP, integrado en Chile y Argentina.',
          'Capacitación presencial a usuarios finales sobre los módulos desarrollados y elaboración de manuales.',
          'Refactorización de módulos incorporando patrones de diseño, buenas prácticas y convenciones acordadas con el equipo.',
          'Testing del sistema mediante pruebas end to end y pruebas unitarias.',
          'Documentación de APIs con Swagger.',
        ],
        en: [
          'Full-stack development of modules for different areas of the company’s main system: from database design, back-end building and REST API, to front-end design and implementation.',
          'Development of interfaces and functionalities in React Native for the mobile application of value holders, creating data in webservices and consuming it through REST API.',
          'Requirements gathering with internal and external clients of the company.',
          'Support for the mobile application in charge of securities management and the main web system WEIS ERP, integrated in Chile and Argentina.',
          'On-site training of coded modules to end users and creation of manuals.',
          'Refactoring of modules adding design patterns, good coding practices and conventions agreed with the team.',
          'System testing through end to end testing and unit testing.',
          'API documentation through Swagger.',
        ],
      },
      tech: [
        'React Native',
        'REST APIs',
        'SQL Server',
        'Postman',
        'Swagger',
        'Testing E2E',
        'Pruebas unitarias',
      ],
    },
    {
      role: 'Process Analysis Intern',
      company: 'E-CERTCHILE',
      companyLogo: 'logos/ecertchile.png',
      location: { es: 'Región Metropolitana, Chile', en: 'Santiago Metropolitan Region, Chile' },
      start: '2021-12',
      end: '2022-02',
      type: { es: 'Jornada completa · En remoto', en: 'Full-time · Remote' },
      highlights: {
        es: [
          'Documentación de procesos internos en estrecha colaboración con el equipo de desarrollo.',
          'Elaboración de documentación técnica detallada, incluyendo diagramas de despliegue y de secuencia siguiendo el modelo arquitectónico 4+1, en un entorno de trabajo ágil.',
        ],
        en: [
          'Responsible for documenting internal processes in close collaboration with the development team.',
          'Produced detailed technical documentation including deployment and sequence diagrams using the 4+1 architectural model, in an agile working environment.',
        ],
      },
      tech: ['Linux', 'Jira', 'UML', 'Modelo 4+1', 'Documentación técnica'],
    },
    {
      role: 'RockCenter Agent',
      company: 'Grupo Unísono',
      location: { es: 'Gran Santiago, Chile', en: 'Greater Santiago, Chile' },
      start: '2017-07',
      end: '2021-09',
      type: { es: 'Jornada parcial · Presencial', en: 'Part-time · On-site' },
      highlights: {
        es: [
          'Atención a clientes utilizando herramientas TI para resolver problemas de telecomunicaciones del cliente Virgin Mobile.',
        ],
        en: [
          'Customer support using IT tools to solve telecommunications issues for the client Virgin Mobile.',
        ],
      },
      tech: ['CRM', 'Soporte TI', 'Comunicación'],
    },
  ],

  education: [
    {
      title: { es: 'Second Language Learning (Inglés)', en: 'Second Language Learning (English)' },
      school: 'Instituto Profesional Chileno Británico de Cultura',
      start: '2025-10',
      description: { es: 'Certificado B2.', en: 'B2 certificate.' },
    },
    {
      title: { es: 'Full-Stack Java', en: 'Full-Stack Java' },
      school: 'Programadores Chile ™',
      start: '2024-04',
      end: '2025-01',
      description: { es: 'Especialista en Spring Boot.', en: 'Spring Boot specialist.' },
    },
    {
      title: { es: 'Inglés', en: 'English' },
      school: 'eClass',
      start: '2018-03',
      end: '2022-10',
      description: {
        es: 'Certificación B1 (MCER). Formación continuada con profesores online desde el nivel A1.',
        en: 'B1 CEFR certification. Continuous training with online teachers since level A1.',
      },
    },
    {
      title: { es: 'Ingeniería en Computer Science', en: 'Engineering, Computer Science' },
      school: 'Duoc UC',
      start: '2018',
      end: '2021',
      description: {
        es: 'Programación orientada a objetos, Linux y otras 3 áreas.',
        en: 'Object-oriented programming, Linux and 3 more areas.',
      },
    },
    {
      title: {
        es: 'Grado en Ingeniería Civil Informática',
        en: "Bachelor's Degree in Computer Engineering",
      },
      school: 'Universidad San Sebastián',
      start: '2015-01',
      end: '2016-07',
      description: {
        es: 'Trabajo en equipo y desarrollo de aplicaciones web.',
        en: 'Teamwork and web application development.',
      },
    },
  ],

  // LinkedIn lista 11 certificaciones; aquí están las 2 visibles en el perfil
  // público. Añade el resto siguiendo el mismo formato.
  certifications: [
    { name: 'Foundational C# with Microsoft', issuer: 'freeCodeCamp', date: '2024-07' },
    { name: 'OpenAPI: Beginner to Guru', issuer: 'Udemy', date: '2023-01' },
  ],

  volunteering: [
    {
      role: 'Education Volunteer',
      organization: 'Fundación Puente',
      date: '2022-09',
      description: {
        es: 'Apoyo a un estudiante en un curso de algoritmos en C.',
        en: 'Assistance to a student in a course on algorithms in C.',
      },
    },
  ],

  // LinkedIn no tiene proyectos publicados. Al estar vacío, la sección
  // "Proyectos" no aparece ni en la página ni en el menú de navegación.
  projects: [],

  // Cada grupo es una fila del carrusel. `icon` es un slug de TECH_ICONS;
  // Microsoft y Amazon retiraron sus logos de Simple Icons, así que AWS,
  // Azure DevOps y SQL Server van sin icono y se muestran como texto.
  skills: [
    {
      name: { es: 'Frontend', en: 'Frontend' },
      items: [
        { name: 'Angular (7 – 19+)', icon: 'angular' },
        { name: 'TypeScript', icon: 'typescript' },
        { name: 'JavaScript', icon: 'javascript' },
        { name: 'React Native', icon: 'react' },
        { name: 'Sass', icon: 'sass' },
        { name: 'Tailwind CSS', icon: 'tailwindcss' },
        { name: 'Storybook', icon: 'storybook' },
      ],
    },
    {
      name: { es: 'Backend y datos', en: 'Backend and data' },
      items: [
        { name: 'Node.js', icon: 'nodedotjs' },
        { name: 'NestJS', icon: 'nestjs' },
        { name: '.NET / C#', icon: 'dotnet' },
        { name: 'Java (Spring Boot)', icon: 'springboot' },
        { name: 'PHP', icon: 'php' },
        { name: 'Swagger', icon: 'swagger' },
        { name: 'SQL Server' },
        { name: 'T-SQL' },
      ],
    },
    {
      name: { es: 'Cloud, DevOps y herramientas', en: 'Cloud, DevOps and tooling' },
      items: [
        { name: 'AWS' },
        { name: 'Docker', icon: 'docker' },
        { name: 'Podman', icon: 'podman' },
        { name: 'Linux', icon: 'linux' },
        { name: 'Git', icon: 'git' },
        { name: 'GitLab', icon: 'gitlab' },
        { name: 'Azure DevOps' },
        { name: 'Jira', icon: 'jira' },
        { name: 'Postman', icon: 'postman' },
        { name: 'Google Analytics', icon: 'googleanalytics' },
      ],
    },
  ],

  practicesTitle: { es: 'Arquitectura y prácticas', en: 'Architecture and practices' },

  practices: {
    es: [
      'Micro frontends (Module Federation)',
      'Arquitectura hexagonal',
      'Microservicios y BFF',
      'Atomic Design',
      'REST APIs',
      'Programación orientada a objetos',
      'Scrum',
      'Testing E2E y pruebas unitarias',
      'SEO',
    ],
    en: [
      'Micro frontends (Module Federation)',
      'Hexagonal architecture',
      'Microservices and BFF',
      'Atomic Design',
      'REST APIs',
      'Object-oriented programming',
      'Scrum',
      'E2E and unit testing',
      'SEO',
    ],
  },

  languages: [
    { name: { es: 'Español', en: 'Spanish' }, level: { es: 'Nativo', en: 'Native' } },
    { name: { es: 'Inglés', en: 'English' }, level: { es: 'B2 (MCER)', en: 'B2 (CEFR)' } },
  ],
};
