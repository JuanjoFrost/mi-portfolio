import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { profile } from './data/profile.data';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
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
});
