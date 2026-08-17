import { Component, computed, input } from '@angular/core';
import { TECH_ICONS } from './tech-icons';

/**
 * Logo de marca de una tecnología. Se pinta con `currentColor`, así que hereda
 * el color del contenedor y funciona igual en tema claro y oscuro.
 * Si el slug no existe no se renderiza nada, y el chip queda solo con su texto.
 */
@Component({
  selector: 'app-tech-icon',
  template: `
    @if (path()) {
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        [attr.width]="size()"
        [attr.height]="size()"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
      >
        <path [attr.d]="path()" />
      </svg>
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      flex: none;
    }
  `,
})
export class TechIcon {
  readonly name = input.required<string>();
  readonly size = input(20);

  protected readonly path = computed(() => TECH_ICONS[this.name()] ?? '');
}
