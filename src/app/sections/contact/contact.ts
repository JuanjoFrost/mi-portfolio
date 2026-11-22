import { Component, inject } from '@angular/core';
import { Reveal } from '../../shared/reveal';
import { Icon } from '../../shared/icon';
import { ContactDialog } from './contact-dialog';
import { profile } from '../../data/profile.data';
import { I18n } from '../../i18n/i18n';

@Component({
  selector: 'app-contact',
  imports: [Reveal, Icon],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly i18n = inject(I18n);
  protected readonly socials = profile.socials;
  protected readonly location = profile.location;
  protected readonly lead = profile.contactLead;
  protected readonly contactDialog = inject(ContactDialog);
  protected readonly hasForm = this.contactDialog.available;

  protected isExternal(icon: string): boolean {
    return icon !== 'email' && icon !== 'phone';
  }
}
