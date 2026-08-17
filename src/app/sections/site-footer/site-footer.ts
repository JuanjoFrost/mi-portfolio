import { Component } from '@angular/core';
import { Icon } from '../../shared/icon';
import { profile } from '../../data/profile.data';

@Component({
  selector: 'app-site-footer',
  imports: [Icon],
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.scss',
})
export class SiteFooter {
  protected readonly name = profile.name;
  protected readonly socials = profile.socials;
  protected readonly year = new Date().getFullYear();
}
