/** Idiomas disponibles en la web. */
export type Lang = 'es' | 'en';

/**
 * Texto (o cualquier dato) con una versión por idioma.
 * Se usa solo en lo que realmente cambia: los nombres propios —empresas,
 * tecnologías, certificaciones, cargos— se quedan como están.
 */
export type Localized<T = string> = Record<Lang, T>;
