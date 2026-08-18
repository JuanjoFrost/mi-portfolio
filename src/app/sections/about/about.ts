import { Component, computed, inject } from '@angular/core';
import { Reveal } from '../../shared/reveal';
import { Icon } from '../../shared/icon';
import { profile } from '../../data/profile.data';
import { I18n } from '../../i18n/i18n';
import { monthsBetween, currentMonth } from '../../shared/dates';

@Component({
  selector: 'app-about',
  imports: [Reveal, Icon],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly i18n = inject(I18n);
  protected readonly profile = profile;
  protected readonly pillars = profile.pillars;
  protected readonly deliverables = profile.deliverables;
  protected readonly deliverablesTitle = profile.deliverablesTitle;

  /** Se recalcula al cambiar de idioma porque lee `i18n.ui`. */
  protected readonly stats = computed(() => [
    { value: `+${yearsOfExperience()}`, label: this.i18n.ui('statYears') },
    {
      value: `${new Set(profile.experience.map((job) => job.company)).size}`,
      label: this.i18n.ui('statCompanies'),
    },
    { value: profile.highlightStat.value, label: this.i18n.t(profile.highlightStat.label) },
  ]);
}

/** Años completos transcurridos desde el inicio de la carrera profesional. */
function yearsOfExperience(): number {
  return Math.max(1, Math.floor(monthsBetween(profile.careerStart, currentMonth()) / 12));
}
