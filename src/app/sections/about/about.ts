import { Component } from '@angular/core';
import { Reveal } from '../../shared/reveal';
import { Icon } from '../../shared/icon';
import { profile } from '../../data/profile.data';

const MS_PER_YEAR = 365.25 * 24 * 60 * 60 * 1000;

@Component({
  selector: 'app-about',
  imports: [Reveal, Icon],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly profile = profile;
  protected readonly pillars = profile.pillars;
  protected readonly deliverables = profile.deliverables;
  protected readonly deliverablesTitle = profile.deliverablesTitle;

  protected readonly stats = [
    { value: `+${About.yearsOfExperience()}`, label: 'Años desarrollando software' },
    {
      value: `${new Set(profile.experience.map((job) => job.company)).size}`,
      label: 'Empresas y equipos',
    },
    profile.highlightStat,
  ];

  /** Años completos transcurridos desde el inicio de la carrera profesional. */
  private static yearsOfExperience(): number {
    const start = new Date(`${profile.careerStart}-01T00:00:00`);
    return Math.max(1, Math.floor((Date.now() - start.getTime()) / MS_PER_YEAR));
  }
}
