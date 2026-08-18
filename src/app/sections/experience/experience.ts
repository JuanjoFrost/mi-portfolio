import { Component, computed, inject, signal } from '@angular/core';
import { Reveal } from '../../shared/reveal';
import { Icon } from '../../shared/icon';
import { profile } from '../../data/profile.data';
import { Experience as ExperienceEntry } from '../../data/profile.model';
import { I18n } from '../../i18n/i18n';
import { Lang } from '../../i18n/lang';
import { UI } from '../../i18n/ui';
import { currentMonth, formatDate, humanizeMonths, monthsBetween, toMonths } from '../../shared/dates';

/** A partir de este número de logros, la tarjeta se recorta con un "ver más". */
const HIGHLIGHTS_VISIBLE = 5;

interface RoleView {
  id: string;
  role: string;
  period: string;
  duration: string;
  highlights: string[];
  hiddenCount: number;
  tech?: string[];
}

interface CompanyView {
  company: string;
  logo?: string;
  initials: string;
  location?: string;
  type?: string;
  period: string;
  duration: string;
  current: boolean;
  roles: RoleView[];
}

@Component({
  selector: 'app-experience',
  imports: [Reveal, Icon],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  protected readonly i18n = inject(I18n);
  private readonly expanded = signal(new Set<string>());

  /** Meses, duraciones y textos dependen del idioma, así que se recalculan. */
  protected readonly companies = computed(() => buildCompanies(profile.experience, this.i18n.lang()));

  protected isExpanded(id: string): boolean {
    return this.expanded().has(id);
  }

  protected toggle(id: string): void {
    this.expanded.update((current) => {
      const next = new Set(current);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  protected visibleHighlights(role: RoleView): string[] {
    return this.isExpanded(role.id) ? role.highlights : role.highlights.slice(0, HIGHLIGHTS_VISIBLE);
  }
}

function initialsOf(name: string): string {
  return name
    .split(/[\s-]+/)
    .filter((part) => part.length > 1)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

function toRole(entry: ExperienceEntry, lang: Lang): RoleView {
  const end = entry.end ?? currentMonth();
  const until = entry.end ? formatDate(entry.end, lang) : UI.present[lang];
  const highlights = entry.highlights[lang];
  const extra = highlights.length - HIGHLIGHTS_VISIBLE;

  return {
    id: `${entry.company}-${entry.role}-${entry.start}`,
    role: entry.role,
    period: `${formatDate(entry.start, lang)} — ${until}`,
    duration: humanizeMonths(monthsBetween(entry.start, end), lang),
    highlights,
    hiddenCount: extra > 0 ? extra : 0,
    tech: entry.tech,
  };
}

/**
 * Agrupa los puestos consecutivos de una misma empresa en una sola tarjeta,
 * con el rango y la duración totales calculados sobre todos ellos.
 */
function buildCompanies(entries: ExperienceEntry[], lang: Lang): CompanyView[] {
  const groups: ExperienceEntry[][] = [];

  for (const entry of entries) {
    const last = groups.at(-1);
    if (last && last[0].company === entry.company) {
      last.push(entry);
    } else {
      groups.push([entry]);
    }
  }

  return groups.map((group) => {
    const first = group[0];
    const start = group.map((e) => e.start).reduce((a, b) => (toMonths(a) <= toMonths(b) ? a : b));
    const current = group.some((entry) => !entry.end);
    const end = group
      .map((entry) => entry.end ?? currentMonth())
      .reduce((a, b) => (toMonths(a) >= toMonths(b) ? a : b));

    return {
      company: first.company,
      logo: first.companyLogo,
      initials: initialsOf(first.company),
      location: first.location?.[lang],
      type: first.type?.[lang],
      period: `${formatDate(start, lang)} — ${current ? UI.present[lang] : formatDate(end, lang)}`,
      duration: humanizeMonths(monthsBetween(start, end), lang),
      current,
      roles: group.map((entry) => toRole(entry, lang)),
    };
  });
}
