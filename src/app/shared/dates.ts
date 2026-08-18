import { Lang } from '../i18n/lang';

const MONTHS: Record<Lang, string[]> = {
  es: ['ene.', 'feb.', 'mar.', 'abr.', 'may.', 'jun.', 'jul.', 'ago.', 'sep.', 'oct.', 'nov.', 'dic.'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

/** Convierte 'AAAA-MM' (o 'AAAA') en meses absolutos, para poder restar. */
export function toMonths(value: string): number {
  const [year, month] = value.split('-').map(Number);
  return year * 12 + ((month ?? 1) - 1);
}

/** Acepta 'AAAA-MM' → 'abr. 2026', y 'AAAA' → '2018'. */
export function formatDate(value: string, lang: Lang): string {
  const [year, month] = value.split('-');
  return month ? `${MONTHS[lang][Number(month) - 1]} ${year}` : year;
}

export function currentMonth(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
}

/**
 * Duración en meses contando el mes inicial y el final.
 * Es como cuenta LinkedIn: de jul. 2024 a sept. 2025 son 15 meses, no 14.
 */
export function monthsBetween(start: string, end: string): number {
  return toMonths(end) - toMonths(start) + 1;
}

export function humanizeMonths(total: number, lang: Lang): string {
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts: string[] = [];

  if (lang === 'es') {
    if (years > 0) parts.push(`${years} ${years === 1 ? 'año' : 'años'}`);
    if (months > 0) parts.push(`${months} ${months === 1 ? 'mes' : 'meses'}`);
    return parts.join(' y ') || '1 mes';
  }

  if (years > 0) parts.push(`${years} ${years === 1 ? 'year' : 'years'}`);
  if (months > 0) parts.push(`${months} ${months === 1 ? 'month' : 'months'}`);
  return parts.join(' ') || '1 month';
}
