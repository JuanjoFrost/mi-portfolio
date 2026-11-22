import { Component, inject } from '@angular/core';
import { Icon } from '../../shared/icon';
import { PointerFx } from '../../shared/pointer-fx';
import { profile } from '../../data/profile.data';
import { I18n } from '../../i18n/i18n';

@Component({
  selector: 'app-hero',
  imports: [Icon, PointerFx],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly i18n = inject(I18n);
  protected readonly profile = profile;

  protected readonly initials = profile.name
    .split(' ')
    .filter((part) => part.length > 2)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  /** Frase corta de presentación. El texto largo vive en la sección "Sobre mí". */
  protected readonly intro = profile.tagline;

  /** Canal de contacto directo, si está configurado en `socials`. */
  protected readonly whatsapp = profile.socials.find((social) => social.icon === 'whatsapp');
}
