import { Component, ElementRef, effect, inject, isDevMode, viewChild } from '@angular/core';
import { ContactDialog } from './contact-dialog';
import { ContactForm } from './contact-form';
import { Icon } from '../../shared/icon';
import { I18n } from '../../i18n/i18n';
import { profile } from '../../data/profile.data';

@Component({
  selector: 'app-contact-modal',
  imports: [ContactForm, Icon],
  templateUrl: './contact-modal.html',
  styleUrl: './contact-modal.scss',
})
export class ContactModal {
  protected readonly state = inject(ContactDialog);
  protected readonly i18n = inject(I18n);
  protected readonly enabled = this.state.available;

  private readonly dialogRef = viewChild<ElementRef<HTMLDialogElement>>('dialogEl');

  constructor() {
    if (!this.enabled && isDevMode()) {
      console.warn(
        '[contacto] `formAccessKey` y `formPreview` están vacíos en profile.data.ts, ' +
          'así que el formulario no se muestra y los botones "Cuéntame tu proyecto" solo ' +
          'desplazan a contacto. Consigue una clave gratis en https://web3forms.com',
      );
    }

    effect(() => {
      const dialog = this.dialogRef()?.nativeElement;
      if (!dialog) {
        return;
      }

      // showModal() aporta gratis el foco atrapado, el cierre con Escape,
      // el fondo inerte y el ::backdrop.
      if (this.state.isOpen() && !dialog.open) {
        dialog.showModal();
      } else if (!this.state.isOpen() && dialog.open) {
        dialog.close();
      }
    });
  }

  /** El diálogo también se cierra con Escape: hay que sincronizar la señal. */
  protected onClose(): void {
    this.state.close();
  }

  /** Cierra al pulsar el fondo, no al pulsar dentro del contenido. */
  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === this.dialogRef()?.nativeElement) {
      this.state.close();
    }
  }
}
