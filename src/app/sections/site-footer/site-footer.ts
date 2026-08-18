import { Component, inject } from '@angular/core';
import { Icon } from '../../shared/icon';
import { profile } from '../../data/profile.data';
import { I18n } from '../../i18n/i18n';

@Component({
  selector: 'app-site-footer',
  imports: [Icon],
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.scss',
})
export class SiteFooter {
  protected readonly i18n = inject(I18n);
  protected readonly name = profile.name;
  protected readonly socials = profile.socials;
  protected readonly year = new Date().getFullYear();
}
