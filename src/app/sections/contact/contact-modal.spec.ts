import { TestBed } from '@angular/core/testing';
import { ContactModal } from './contact-modal';
import { ContactDialog } from './contact-dialog';
import { profile } from '../../data/profile.data';

describe('ContactModal', () => {
  beforeAll(() => {
    Object.assign(profile, { formAccessKey: 'clave-de-prueba', formPreview: false });
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [ContactModal] }).compileComponents();
  });

  function create() {
    const fixture = TestBed.createComponent(ContactModal);
    const dialog = TestBed.inject(ContactDialog);
    const el = fixture.nativeElement as HTMLElement;

    // jsdom no implementa showModal/close del elemento <dialog>
    fixture.detectChanges();
    const native = el.querySelector('dialog') as HTMLDialogElement;
    native.showModal = function () {
      this.open = true;
    };
    native.close = function () {
      this.open = false;
      this.dispatchEvent(new Event('close'));
    };
    return { fixture, dialog, el, native };
  }

  it('should keep the form out of the DOM until it is opened', async () => {
    const { fixture, el } = create();
    await fixture.whenStable();
    expect(el.querySelector('form')).toBeNull();
  });

  it('should render the form when opened', async () => {
    const { fixture, dialog, el, native } = create();

    dialog.open();
    await fixture.whenStable();

    expect(native.open).toBe(true);
    expect(el.querySelector('form')).toBeTruthy();
  });

  it('should discard the form when closed, so each opening starts clean', async () => {
    const { fixture, dialog, el } = create();

    dialog.open();
    await fixture.whenStable();
    const input = el.querySelector<HTMLInputElement>('#form-name')!;
    input.value = 'texto a medias';

    dialog.close();
    await fixture.whenStable();
    expect(el.querySelector('form')).toBeNull();

    dialog.open();
    await fixture.whenStable();
    expect(el.querySelector<HTMLInputElement>('#form-name')!.value).toBe('');
  });

  it('should sync the signal back when the dialog closes on its own (Escape)', async () => {
    const { fixture, dialog, native } = create();

    dialog.open();
    await fixture.whenStable();

    native.close();
    await fixture.whenStable();

    expect(dialog.isOpen()).toBe(false);
  });
});
