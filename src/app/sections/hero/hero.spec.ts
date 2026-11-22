import { TestBed } from '@angular/core/testing';
import { Hero } from './hero';
import { profile } from '../../data/profile.data';

/**
 * El CTA del hero siempre desplaza a la sección de contacto, tenga o no
 * formulario configurado: allí están todas las vías, incluida la del formulario.
 */
describe('Hero contact CTA', () => {
  async function renderWith(accessKey: string, formPreview: boolean) {
    Object.assign(profile, { formAccessKey: accessKey, formPreview });
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({ imports: [Hero] }).compileComponents();

    const fixture = TestBed.createComponent(Hero);
    await fixture.whenStable();
    return (fixture.nativeElement as HTMLElement).querySelector('.hero__actions')!;
  }

  it('should scroll to the contact section when no form is configured', async () => {
    const actions = await renderWith('', false);
    expect(actions.querySelector('a[href="#contacto"]')).toBeTruthy();
  });

  it('should still scroll to the contact section when a form is configured', async () => {
    const actions = await renderWith('clave-de-prueba', false);
    expect(actions.querySelector('a[href="#contacto"]')).toBeTruthy();
  });

  it('should never open the form directly from the hero', async () => {
    const actions = await renderWith('clave-de-prueba', false);
    // Solo WhatsApp y el CTA de contacto, ambos enlaces; ningún botón
    expect(actions.querySelector('button')).toBeNull();
  });
});
