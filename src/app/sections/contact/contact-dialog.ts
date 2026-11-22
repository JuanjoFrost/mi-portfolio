import { Injectable, signal } from '@angular/core';
import { profile } from '../../data/profile.data';

/**
 * Estado compartido del formulario en modal. Vive en un servicio porque
 * lo abren componentes que no son padre e hijo: el hero y la sección de
 * contacto, mientras el diálogo se renderiza una sola vez en la raíz.
 */
@Injectable({ providedIn: 'root' })
export class ContactDialog {
  readonly isOpen = signal(false);

  /** Si el formulario debe mostrarse: con clave real, o en vista previa. */
  readonly available = !!profile.formAccessKey || profile.formPreview;

  /** Sin clave real el envío no sale a la red. */
  readonly isPreview = !profile.formAccessKey;

  open(): void {
    this.isOpen.set(true);
  }

  close(): void {
    this.isOpen.set(false);
  }
}
