import { TestBed } from '@angular/core/testing';
import { ContactForm } from './contact-form';
import { profile } from '../../data/profile.data';

describe('ContactForm', () => {
  // El componente lee la clave al construirse, así que se fija antes.
  beforeAll(() => {
    Object.assign(profile, { formAccessKey: 'clave-de-prueba', formPreview: false });
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ContactForm] }).compileComponents();
  });

  function create() {
    const fixture = TestBed.createComponent(ContactForm);
    const instance = fixture.componentInstance as unknown as {
      form: { patchValue: (v: Record<string, unknown>) => void; valid: boolean };
      status: () => string;
      submit: () => Promise<void>;
    };
    return { fixture, instance };
  }

  it('should not submit while required fields are missing', async () => {
    const spy = vi.spyOn(globalThis, 'fetch');
    const { instance } = create();

    await instance.submit();

    expect(spy).not.toHaveBeenCalled();
    expect(instance.status()).toBe('idle');
    spy.mockRestore();
  });

  it('should reject a malformed email', () => {
    const { instance } = create();
    instance.form.patchValue({ name: 'Ana', email: 'no-es-un-email', message: 'Hola' });
    expect(instance.form.valid).toBe(false);
  });

  it('should post to Web3Forms and report success', async () => {
    const spy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue({ ok: true, status: 200 } as Response);
    const { instance } = create();
    instance.form.patchValue({ name: 'Ana', email: 'ana@ejemplo.cl', message: 'Necesito una web' });

    await instance.submit();

    expect(spy).toHaveBeenCalledOnce();
    const [url, init] = spy.mock.calls[0];
    const body = JSON.parse((init as RequestInit).body as string);

    expect(url).toBe('https://api.web3forms.com/submit');
    expect(body.access_key).toBe('clave-de-prueba');
    expect(body.email).toBe('ana@ejemplo.cl');
    expect(instance.status()).toBe('sent');
    spy.mockRestore();
  });

  it('should show the form but never call the network in preview mode', async () => {
    Object.assign(profile, { formAccessKey: '', formPreview: true });
    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({ imports: [ContactForm] }).compileComponents();

    const spy = vi.spyOn(globalThis, 'fetch');
    const fixture = TestBed.createComponent(ContactForm);
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('form')).toBeTruthy();
    expect(el.querySelector('.form__preview')).toBeTruthy();

    const instance = fixture.componentInstance as unknown as {
      form: { patchValue: (v: Record<string, unknown>) => void };
      status: () => string;
      submit: () => Promise<void>;
    };
    instance.form.patchValue({ name: 'Ana', email: 'ana@ejemplo.cl', message: 'Hola' });
    await instance.submit();

    expect(spy).not.toHaveBeenCalled();
    expect(instance.status()).toBe('preview');

    spy.mockRestore();
    Object.assign(profile, { formAccessKey: 'clave-de-prueba', formPreview: false });
  });

  it('should surface an error when the service fails', async () => {
    const spy = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('sin red'));
    const { instance } = create();
    instance.form.patchValue({ name: 'Ana', email: 'ana@ejemplo.cl', message: 'Hola' });

    await instance.submit();

    expect(instance.status()).toBe('error');
    spy.mockRestore();
  });
});
