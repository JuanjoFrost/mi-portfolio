import { Component } from '@angular/core';
import { Reveal } from '../../shared/reveal';
import { Icon } from '../../shared/icon';
import { profile } from '../../data/profile.data';

@Component({
  selector: 'app-contact',
  imports: [Reveal, Icon],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly socials = profile.socials;
  protected readonly location = profile.location;
  protected readonly lead = profile.contactLead;

  protected isExternal(icon: string): boolean {
    return icon !== 'email' && icon !== 'phone';
  }
}
