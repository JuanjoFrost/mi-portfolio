import { Component, inject } from '@angular/core';
import { Reveal } from '../../shared/reveal';
import { TechIcon } from '../../shared/tech-icon';
import { profile } from '../../data/profile.data';
import { I18n } from '../../i18n/i18n';

/** Copias de cada fila. Igual que en la banda de empresas, la pista se
 *  desplaza el ancho de una copia exacta para que el bucle no tenga costura. */
const TRACK_COPIES = 4;

@Component({
  selector: 'app-skills',
  imports: [Reveal, TechIcon],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  protected readonly i18n = inject(I18n);
  protected readonly groups = profile.skills;
  protected readonly practicesTitle = profile.practicesTitle;
  protected readonly practices = profile.practices;
  protected readonly languages = profile.languages;
  protected readonly copies = Array.from({ length: TRACK_COPIES }, (_, index) => index);

  /** Filas alternas van en sentido contrario: evita que el conjunto
   *  parezca un único bloque deslizándose. */
  protected direction(index: number): 'left' | 'right' {
    return index % 2 === 0 ? 'left' : 'right';
  }

  /** Velocidades escalonadas para que las filas no queden sincronizadas. */
  protected duration(index: number): string {
    return `${38 + index * 7}s`;
  }
}
