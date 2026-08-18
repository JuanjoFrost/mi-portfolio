import { Component, inject } from '@angular/core';
import { Reveal } from '../../shared/reveal';
import { Icon } from '../../shared/icon';
import { profile } from '../../data/profile.data';
import { I18n } from '../../i18n/i18n';

@Component({
  selector: 'app-projects',
  imports: [Reveal, Icon],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  protected readonly i18n = inject(I18n);
  protected readonly items = profile.projects;
}
