import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { profile } from './data/profile.data';
import { I18n } from './i18n/i18n';
import { UI } from './i18n/ui';
import { Lang } from './i18n/lang';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('should create the app', () => {
    expect(TestBed.createComponent(App).componentInstance).toBeTruthy();
  });

  it('should render the profile name as the main heading', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain(profile.name);
  });

  it('should render every section anchor used by the navigation', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    for (const id of ['inicio', 'sobre-mi', 'experiencia', 'formacion', 'habilidades', 'contacto']) {
      expect(compiled.querySelector(`#${id}`)).toBeTruthy();
    }
  });

  it('should swap the rendered copy and the document lang when switching language', async () => {
    const fixture = TestBed.createComponent(App);
    const i18n = TestBed.inject(I18n);
    i18n.lang.set('es');
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain(profile.headline.es);

    i18n.lang.set('en');
    await fixture.whenStable();

    expect(compiled.textContent).toContain(profile.headline.en);
    expect(compiled.textContent).not.toContain(profile.headline.es);
    expect(document.documentElement.lang).toBe('en');
  });
});

describe('profile data', () => {
  const langs: Lang[] = ['es', 'en'];

  it('should provide every localized string in both languages', () => {
    // Recorre el perfil entero: cualquier campo { es, en } al que le falte un
    // idioma, o que quede vacío, hace fallar el test.
    const missing: string[] = [];

    const walk = (value: unknown, path: string): void => {
      if (Array.isArray(value)) {
        value.forEach((item, i) => walk(item, `${path}[${i}]`));
        return;
      }
      if (value === null || typeof value !== 'object') {
        return;
      }

      const record = value as Record<string, unknown>;
      const keys = Object.keys(record);
      const isLocalized = keys.length === 2 && keys.includes('es') && keys.includes('en');

      if (isLocalized) {
        for (const lang of langs) {
          const text = record[lang];
          const empty = Array.isArray(text)
            ? text.length === 0 || text.some((t) => !String(t).trim())
            : !String(text ?? '').trim();
          if (empty) {
            missing.push(`${path}.${lang}`);
          }
        }
        return;
      }

      for (const key of keys) {
        walk(record[key], `${path}.${key}`);
      }
    };

    walk(profile, 'profile');
    expect(missing).toEqual([]);
  });

  it('should define every UI string in both languages', () => {
    const missing = Object.entries(UI).flatMap(([key, value]) =>
      langs.filter((lang) => !value[lang]?.trim()).map((lang) => `${key}.${lang}`),
    );
    expect(missing).toEqual([]);
  });

  it('should use structured dates so durations can be computed', () => {
    const pattern = /^\d{4}(-\d{2})?$/;
    for (const job of profile.experience) {
      expect(job.start).toMatch(pattern);
      if (job.end) expect(job.end).toMatch(pattern);
    }
    for (const study of profile.education) {
      expect(study.start).toMatch(pattern);
      if (study.end) expect(study.end).toMatch(pattern);
    }
  });
});
