import { Profile } from './profile.model';

/* ============================================================================
 * DATOS DEL PERFIL — EDITA SOLO ESTE FICHERO
 * ----------------------------------------------------------------------------
 * Volcado del perfil de LinkedIn. Para actualizar la web basta con cambiar
 * este objeto: ningún componente contiene texto incrustado.
 * Las secciones cuyo array esté vacío ([]) no se renderizan.
 * ========================================================================== */

export const profile: Profile = {
  name: 'Juan José Marco González',
  headline: 'Ingeniero en Informática · Desarrollo web y móvil a medida',
  location: 'Gran Santiago, Región Metropolitana, Chile',

  tagline:
    'Diseño y construyo aplicaciones web y móviles a medida: del modelo de datos a la interfaz, con la arquitectura que tu producto necesita para crecer.',

  contactLead:
    '¿Tienes un producto que construir, un sistema que modernizar o un equipo que necesita refuerzo técnico? Cuéntame qué necesitas y te respondo con una propuesta concreta.',

  // Banda de logos bajo el hero. El rótulo debe describir el vínculo real:
  // son empresas y equipos en los que has trabajado, no clientes tuyos.
  companiesLead: 'Empresas y equipos con los que he trabajado',

  // Sin `logo`, se muestra el nombre como texto. Para añadir uno, deja el
  // fichero en `public/logos/` y referencia la ruta (p. ej. 'logos/ibm.svg').
  companies: [
    { name: 'IBM', logo: 'logos/ibm.svg' },
    { name: 'Loomis', logo: 'logos/loomis.svg' },
    { name: 'ACL', logo: 'logos/acl.png' },
    { name: 'Gatblac', logo: 'logos/gatblac.webp' },
    { name: 'E-CertChile', logo: 'logos/ecertchile.png' },
  ],

  // Inicio de la carrera en tecnología (E-CertChile). Alimenta el contador de años.
  careerStart: '2021-12',

  // Deja una foto en `public/` (p. ej. public/perfil.jpg) y pon aquí 'perfil.jpg'.
  // Si se queda vacío, se muestra un avatar con las iniciales.
  photo: '',

  // Deja tu CV en `public/` (p. ej. public/cv.pdf) y pon aquí 'cv.pdf'.
  resume: '',

  // Entradilla corta. El detalle se reparte en `pillars` y `deliverables`
  // para que la sección se pueda escanear en lugar de leer entera.
  about: [
    'Construyo software para empresas que necesitan que su operación funcione en digital, y que necesitan que siga funcionando cuando el proyecto termina.',
  ],

  highlightStat: { value: '2', label: 'Países con sistemas en producción' },

  pillars: [
    {
      icon: 'layers',
      title: 'Del dato a la interfaz',
      description:
        'Diseño la base de datos, construyo el back-end y la API, y desarrollo el front. Puedes encargarme el producto entero sin coordinar a varios proveedores, o puedo integrarme en el equipo que ya tienes.',
    },
    {
      icon: 'shield',
      title: 'Probado en entornos críticos',
      description:
        'Hoy desarrollo iniciativas basadas en IA para un cliente del sector banca dentro de un equipo de IBM. Antes construí módulos del ERP con el que Loomis opera en Chile y Argentina.',
    },
    {
      icon: 'code',
      title: 'Preparado para durar',
      description:
        'Micro frontends con Module Federation, arquitectura hexagonal y Atomic Design. Arquitecturas que tu equipo puede mantener y hacer crecer sin tener que reescribirlas.',
    },
  ],

  deliverablesTitle: 'Qué incluye siempre trabajar conmigo',

  deliverables: [
    'Levantamiento de requisitos contigo, no sobre supuestos',
    'Propuesta de arquitectura antes de escribir código',
    'APIs documentadas con Swagger',
    'Pruebas automatizadas, unitarias y end to end',
    'Capacitación al usuario final y manuales de uso',
    // Señal de confianza fuerte, pero es un compromiso comercial: confírmalo o bórralo.
    'El código y los repositorios son tuyos desde el primer día',
  ],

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
    // Descomenta y completa si quieres enlazar tu GitHub:
    // {
    //   label: 'GitHub',
    //   value: 'tu-usuario',
    //   url: 'https://github.com/tu-usuario',
    //   icon: 'github',
    // },
  ],

  experience: [
    {
      role: 'Full Stack Engineer',
      company: 'ACL',
      location: 'Gran Santiago, Chile',
      start: 'abr. 2026',
      end: 'Actualidad',
      type: 'Jornada completa · Híbrido',
      highlights: [
        'Desarrollo de funcionalidades en microservicios con Node.js y NestJS.',
        'Implementación de servicios cloud en AWS.',
        'Implementación de SEO.',
      ],
      tech: ['Node.js', 'NestJS', 'AWS', 'Microservicios', 'SEO'],
    },
    {
      role: 'Frontend Developer',
      company: 'ACL',
      location: 'Gran Santiago, Chile',
      start: 'sept. 2025',
      end: 'Actualidad',
      type: 'Jornada completa · Híbrido',
      highlights: [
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
      location: 'Región Metropolitana, Chile',
      start: 'nov. 2024',
      end: 'sept. 2025',
      type: 'Jornada completa · Híbrido',
      highlights: [
        'Gestión y coordinación de proyectos de desarrollo, combinando perfil técnico y de liderazgo.',
        'Administración de Azure DevOps junto al Product Owner y al KAM de Tecnología para asignar tareas, hacer seguimiento del avance y asegurar el cumplimiento de objetivos.',
        'Contribución activa al desarrollo de las soluciones tecnológicas del equipo.',
      ],
      tech: ['Azure DevOps', 'Scrum', 'Liderazgo de equipos'],
    },
    {
      role: 'Software Engineer',
      company: 'Gatblac',
      location: 'Gran Santiago, Chile',
      start: 'jul. 2024',
      end: 'sept. 2025',
      type: 'Jornada completa · Híbrido',
      highlights: ['Desarrollo full stack con Angular y .NET sobre T-SQL y SQL Server.'],
      tech: ['Angular 12', 'Angular 7', '.NET', 'T-SQL', 'SQL Server'],
    },
    {
      role: 'Full-stack Developer',
      company: 'Loomis Chile',
      location: 'Gran Santiago, Chile',
      start: 'mar. 2022',
      end: 'jun. 2024',
      type: 'Jornada completa · En remoto',
      highlights: [
        'Desarrollo full stack de módulos para distintas áreas del sistema principal de la compañía: desde el diseño de base de datos y la construcción del back-end y la API REST hasta el diseño e implementación del front-end.',
        'Desarrollo de interfaces y funcionalidades en React Native para la aplicación móvil de portavalores, creando datos en webservices y consumiéndolos vía API REST.',
        'Levantamiento de requisitos con clientes internos y externos de la compañía.',
        'Soporte de la aplicación móvil de gestión de valores y del sistema web principal WEIS ERP, integrado en Chile y Argentina.',
        'Capacitación presencial a usuarios finales sobre los módulos desarrollados y elaboración de manuales.',
        'Refactorización de módulos incorporando patrones de diseño, buenas prácticas y convenciones acordadas con el equipo.',
        'Testing del sistema mediante pruebas end to end y pruebas unitarias.',
        'Documentación de APIs con Swagger.',
      ],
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
      location: 'Región Metropolitana, Chile',
      start: 'dic. 2021',
      end: 'feb. 2022',
      type: 'Jornada completa · En remoto',
      highlights: [
        'Documentación de procesos internos en estrecha colaboración con el equipo de desarrollo.',
        'Elaboración de documentación técnica detallada, incluyendo diagramas de despliegue y de secuencia siguiendo el modelo arquitectónico 4+1, en un entorno de trabajo ágil.',
      ],
      tech: ['Linux', 'Jira', 'UML', 'Modelo 4+1', 'Documentación técnica'],
    },
    {
      role: 'RockCenter Agent',
      company: 'Grupo Unísono',
      location: 'Gran Santiago, Chile',
      start: 'jul. 2017',
      end: 'sept. 2021',
      type: 'Jornada parcial · Presencial',
      highlights: [
        'Atención a clientes utilizando herramientas TI para resolver problemas de telecomunicaciones del cliente Virgin Mobile.',
      ],
      tech: ['CRM', 'Soporte TI', 'Comunicación'],
    },
  ],

  education: [
    {
      title: 'Second Language Learning (Inglés)',
      school: 'Instituto Profesional Chileno Británico de Cultura',
      start: 'oct. 2025',
      end: 'Actualidad',
      description: 'Certificado B2.',
    },
    {
      title: 'Full-Stack Java',
      school: 'Programadores Chile ™',
      start: 'abr. 2024',
      end: 'ene. 2025',
      description: 'Especialista en Spring Boot.',
    },
    {
      title: 'Inglés',
      school: 'eClass',
      start: 'mar. 2018',
      end: 'oct. 2022',
      description: 'Certificación B1 (MCER). Formación continuada con profesores online desde el nivel A1.',
    },
    {
      title: 'Ingeniería en Computer Science',
      school: 'Duoc UC',
      start: '2018',
      end: '2021',
      description: 'Programación orientada a objetos, Linux y otras 3 áreas.',
    },
    {
      title: 'Grado en Ingeniería Civil Informática',
      school: 'Universidad San Sebastián',
      start: 'ene. 2015',
      end: 'jul. 2016',
      description: 'Trabajo en equipo y desarrollo de aplicaciones web.',
    },
  ],

  // LinkedIn lista 11 certificaciones; aquí están las 2 visibles en el perfil público.
  // Añade el resto siguiendo el mismo formato.
  certifications: [
    {
      name: 'Foundational C# with Microsoft',
      issuer: 'freeCodeCamp',
      date: 'jul. 2024',
    },
    {
      name: 'OpenAPI: Beginner to Guru',
      issuer: 'Udemy',
      date: 'ene. 2023',
    },
  ],

  volunteering: [
    {
      role: 'Education Volunteer',
      organization: 'Fundación Puente',
      date: 'sept. 2022',
      description: 'Apoyo a un estudiante en un curso de algoritmos en C.',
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
      name: 'Frontend',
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
      name: 'Backend y datos',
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
      name: 'Cloud, DevOps y herramientas',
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

  practicesTitle: 'Arquitectura y prácticas',

  practices: [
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

  languages: [
    { name: 'Español', level: 'Nativo' },
    { name: 'Inglés', level: 'B2 (MCER)' },
  ],
};
