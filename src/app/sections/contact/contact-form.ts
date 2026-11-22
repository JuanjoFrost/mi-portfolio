import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Icon } from '../../shared/icon';
import { profile } from '../../data/profile.data';
import { I18n } from '../../i18n/i18n';
import { ContactDialog } from './contact-dialog';

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'preview';

const ENDPOINT = 'https://api.web3forms.com/submit';

@Component({
  selector: 'app-contact-form',
  imports: [ReactiveFormsModule, Icon],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.scss',
})
export class ContactForm {
  private readonly fb = inject(FormBuilder);
  protected readonly i18n = inject(I18n);

  protected readonly accessKey = profile.formAccessKey;
  /** En vista previa el formulario se ve, pero no llega a enviarse. */
  protected readonly isPreview = inject(ContactDialog).isPreview;
  protected readonly status = signal<Status>('idle');

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.maxLength(120)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.maxLength(3000)]],
    // Trampa antispam: está oculta, así que solo un bot la marca.
    botcheck: [false],
  });

  /** Muestra el error solo cuando el campo ya se ha tocado. */
  protected invalid(field: 'name' | 'email' | 'message'): boolean {
    const control = this.form.controls[field];
    return control.invalid && (control.touched || control.dirty);
  }

  protected async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    if (this.isPreview) {
      this.status.set('preview');
      return;
    }

    this.status.set('sending');
    const { name, email, message, botcheck } = this.form.getRawValue();

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: this.accessKey,
          subject: `Nuevo mensaje desde tu portfolio — ${name}`,
          from_name: 'Portfolio',
          name,
          email,
          message,
          botcheck,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      this.status.set('sent');
      this.form.reset();
    } catch {
      // Cualquier fallo (red, cuota, servicio caído) cae aquí: al usuario se le
      // ofrecen los canales directos, que no dependen de terceros.
      this.status.set('error');
    }
  }
}
