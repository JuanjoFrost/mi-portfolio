/**
 * Modelo de datos del perfil.
 *
 * Los campos de tipo `Localized` tienen versión en español e inglés. Los
 * nombres propios —empresas, tecnologías, certificaciones, centros de
 * estudios y cargos— se dejan como texto plano: no se traducen.
 */

// `import type` no genera dependencia en tiempo de ejecución: solo aporta el tipado.
import type { IconName } from '../shared/icon';
import type { Localized } from '../i18n/lang';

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

/** Bloque de propuesta de valor con icono, en la sección "Sobre mí". */
export interface Pillar {
  icon: IconName;
  title: Localized;
  description: Localized;
}

export interface Stat {
  value: string;
  label: Localized;
}

export interface Experience {
  role: string;
  company: string;
  /** Ruta al logo dentro de `public/`. Sin él se muestran las iniciales. */
  companyLogo?: string;
  location?: Localized;
  /**
   * Formato 'AAAA-MM'. Se guarda estructurado, no como texto, para poder
   * calcular la duración y agrupar los puestos de una misma empresa.
   */
  start: string;
  /** 'AAAA-MM', u omitido si sigue en el puesto. */
  end?: string;
  /** Jornada y modalidad, p. ej. 'Jornada completa · Híbrido'. */
  type?: Localized;
  highlights: Localized<string[]>;
  tech?: string[];
}

export interface Education {
  title: Localized;
  school: string;
  /** 'AAAA' o 'AAAA-MM'. */
  start: string;
  /** 'AAAA' o 'AAAA-MM'; omitido si sigue en curso. */
  end?: string;
  description?: Localized;
}

export interface Certification {
  name: string;
  issuer: string;
  /** 'AAAA-MM'. */
  date: string;
  url?: string;
}

export interface Volunteering {
  role: string;
  organization: string;
  /** 'AAAA-MM'. */
  date: string;
  description?: Localized;
}

export interface Project {
  name: string;
  description: Localized;
  url?: string;
  tech: string[];
}

export interface SkillItem {
  name: string;
  /** Slug de `TECH_ICONS`. Sin él, el chip se muestra solo con texto. */
  icon?: string;
}

export interface SkillGroup {
  name: Localized;
  items: SkillItem[];
}

export interface Language {
  name: Localized;
  level: Localized;
}

export interface Profile {
  name: string;
  headline: Localized;
  location: Localized;
  /** Frase corta del hero. Se mantiene separada de `about` para no repetir texto. */
  tagline: Localized;
  /** Texto introductorio de la sección de contacto. */
  contactLead: Localized;
  /** Rótulo de la banda de logos. */
  companiesLead: Localized;
  /** Empresas y equipos con los que ha trabajado. Vacío = la banda no se muestra. */
  companies: Company[];
  /** Inicio de la carrera profesional en 'AAAA-MM'. Calcula los años de experiencia. */
  careerStart: string;
  /** Ruta a la foto dentro de `public/`. Si está vacía se muestran las iniciales. */
  photo: string;
  /** Ruta al CV dentro de `public/`. Si está vacía se oculta el botón de descarga. */
  resume: string;
  about: Localized<string[]>;
  /** Tercera cifra de la sección "Sobre mí". Las otras dos se calculan solas. */
  highlightStat: Stat;
  /** Bloques de propuesta de valor con icono. */
  pillars: Pillar[];
  /** Título del bloque de entregables. */
  deliverablesTitle: Localized;
  /** Lo que incluye siempre el servicio, en formato lista de chequeo. */
  deliverables: Localized<string[]>;
  /**
   * Clave de acceso de Web3Forms. Es pública por diseño: identifica a qué
   * correo reenviar, no da acceso a nada. Vacía = el formulario no se muestra.
   */
  formAccessKey: string;
  /**
   * Muestra el formulario aunque no haya clave, para poder verlo durante el
   * diseño. En ese estado no envía nada y se avisa en pantalla.
   */
  formPreview: boolean;
  socials: SocialLink[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  volunteering: Volunteering[];
  projects: Project[];
  /** Filas del carrusel de tecnologías. */
  skills: SkillGroup[];
  /** Título del bloque de prácticas. */
  practicesTitle: Localized;
  /** Metodologías y patrones: no son productos, así que van sin logo ni movimiento. */
  practices: Localized<string[]>;
  languages: Language[];
}
