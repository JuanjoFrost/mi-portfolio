import { Component, inject } from '@angular/core';
import { Reveal } from '../../shared/reveal';
import { profile } from '../../data/profile.data';
import { I18n } from '../../i18n/i18n';

/**
 * El carrusel se mueve con una animación CSS sobre una pista duplicada.
 * Se pintan 4 copias de la lista y la pista se desplaza exactamente el ancho
 * de una copia (-25%), de modo que el salto al reiniciar es invisible.
 * Con 4 copias la pista cubre pantallas anchas sin dejar huecos.
 */
const TRACK_COPIES = 4;

@Component({
  selector: 'app-companies',
  imports: [Reveal],
  templateUrl: './companies.html',
  styleUrl: './companies.scss',
})
export class Companies {
  protected readonly i18n = inject(I18n);
  protected readonly lead = profile.companiesLead;
  protected readonly items = profile.companies;
  protected readonly copies = Array.from({ length: TRACK_COPIES }, (_, index) => index);
}
