import { TestBed } from '@angular/core/testing';
import { Contact } from './contact';
import { ContactDialog } from './contact-dialog';
import { profile } from '../../data/profile.data';

/**
 * Guardia de regresión: si el formulario está configurado, tiene que existir
 * algo en la página que lo abra. Ya se quedó inalcanzable una vez.
 */
describe('Contact section', () => {
  async function render(accessKey: string, formPreview: boolean) {
    Object.assign(profile, { formAccessKey: accessKey, formPreview });
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({ imports: [Contact] }).compileComponents();

    const fixture = TestBed.createComponent(Contact);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('should expose a trigger that opens the form when it is available', async () => {
    const { fixture, el } = await render('clave-de-prueba', false);
    const dialog = TestBed.inject(ContactDialog);
    const trigger = el.querySelector('button');

    expect(trigger).toBeTruthy();

    trigger!.click();
    await fixture.whenStable();
    expect(dialog.isOpen()).toBe(true);
  });

  it('should also expose the trigger in preview mode', async () => {
    const { el } = await render('', true);
    expect(el.querySelector('button')).toBeTruthy();
  });

  it('should hide the trigger and its label when no form is configured', async () => {
    const { el } = await render('', false);
    expect(el.querySelector('button')).toBeNull();
    expect(el.querySelector('.layout__aside')).toBeNull();
  });

  it('should always render the direct contact channels', async () => {
    const { el } = await render('', false);
    const channels = el.querySelectorAll<HTMLAnchorElement>('.channel');

    expect(channels.length).toBe(profile.socials.length);

    // Sin texto visible, la etiqueta accesible es lo único que identifica
    // cada icono: tiene que llevar el canal y su valor.
    channels.forEach((channel, i) => {
      const social = profile.socials[i];
      expect(channel.getAttribute('aria-label')).toBe(
        `${social.label}: ${social.value ?? social.label}`,
      );
      expect(channel.getAttribute('href')).toBe(social.url);
    });
  });
});
