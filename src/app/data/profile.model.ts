/** Modelo de datos del perfil. Refleja la estructura de un perfil de LinkedIn. */

// `import type` no genera dependencia en tiempo de ejecución: solo aporta el tipado.
import type { IconName } from '../shared/icon';

/** Bloque de propuesta de valor con icono, en la sección "Sobre mí". */
export interface Pillar {
  icon: IconName;
  title: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
}

export type SocialIcon =
  | 'linkedin'
  | 'github'
  | 'email'
  | 'phone'
  | 'whatsapp'
  | 'web'
  | 'location';

export interface Company {
  name: string;
  /** Ruta al logo dentro de `public/`. Si se omite, se muestra el nombre como texto. */
  logo?: string;
}

export interface SocialLink {
  label: string;
  /** Texto visible (p. ej. el email o el usuario). Si se omite, se usa `label`. */
  value?: string;
  url: string;
  icon: SocialIcon;
}

export interface Experience {
  role: string;
  company: string;
  companyUrl?: string;
  location?: string;
  /** Formato libre, p. ej. 'ene 2023'. */
  start: string;
  /** Vacío o 'Actualidad' si sigue en el puesto. */
  end: string;
  /** Texto corto bajo las fechas, p. ej. 'Jornada completa · Híbrido'. */
  type?: string;
  highlights: string[];
  tech?: string[];
}

export interface Education {
  title: string;
  school: string;
  start: string;
  end: string;
  description?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface Project {
  name: string;
  description: string;
  url?: string;
  tech: string[];
}

export interface Volunteering {
  role: string;
  organization: string;
  date: string;
  description?: string;
}

export interface SkillItem {
  name: string;
  /** Slug de `TECH_ICONS`. Sin él, el chip se muestra solo con texto. */
  icon?: string;
}

export interface SkillGroup {
  name: string;
  items: SkillItem[];
}

export interface Language {
  name: string;
  level: string;
}

export interface Profile {
  name: string;
  headline: string;
  location: string;
  /** Frase corta del hero. Se mantiene separada de `about` para no repetir texto. */
  tagline: string;
  /** Texto introductorio de la sección de contacto. */
  contactLead: string;
  /** Rótulo de la banda de logos. */
  companiesLead: string;
  /** Empresas y equipos con los que ha trabajado. Vacío = la banda no se muestra. */
  companies: Company[];
  /** Inicio de la carrera profesional en formato 'YYYY-MM'. Se usa para calcular los años de experiencia. */
  careerStart: string;
  /** Ruta a la foto dentro de `public/`. Si está vacía se muestran las iniciales. */
  photo: string;
  /** Ruta al CV dentro de `public/`. Si está vacía se oculta el botón de descarga. */
  resume: string;
  about: string[];
  /** Tercera cifra de la sección "Sobre mí". Las otras dos se calculan solas. */
  highlightStat: Stat;
  /** Bloques de propuesta de valor con icono. */
  pillars: Pillar[];
  /** Título del bloque de entregables. */
  deliverablesTitle: string;
  /** Lo que incluye siempre el servicio, en formato lista de chequeo. */
  deliverables: string[];
  socials: SocialLink[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  volunteering: Volunteering[];
  projects: Project[];
  /** Filas del carrusel de tecnologías. */
  skills: SkillGroup[];
  /** Título del bloque de prácticas. */
  practicesTitle: string;
  /** Metodologías y patrones: no son productos, así que van sin logo ni movimiento. */
  practices: string[];
  languages: Language[];
}
