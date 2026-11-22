import { Component, effect, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SiteNav } from './sections/site-nav/site-nav';
import { Hero } from './sections/hero/hero';
import { Companies } from './sections/companies/companies';
import { About } from './sections/about/about';
import { Experience } from './sections/experience/experience';
import { Education } from './sections/education/education';
import { Projects } from './sections/projects/projects';
import { Skills } from './sections/skills/skills';
import { Contact } from './sections/contact/contact';
import { SiteFooter } from './sections/site-footer/site-footer';
import { ContactModal } from './sections/contact/contact-modal';
import { I18n } from './i18n/i18n';
import { profile } from './data/profile.data';

@Component({
  selector: 'app-root',
  imports: [
    SiteNav,
    Hero,
    Companies,
    About,
    Experience,
    Education,
    Projects,
    Skills,
    Contact,
    SiteFooter,
    ContactModal,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly i18n = inject(I18n);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  constructor() {
    // El título y la descripción también cambian de idioma: son lo que se ve
    // en la pestaña, en los resultados de búsqueda y al compartir el enlace.
    effect(() => {
      const headline = this.i18n.t(profile.headline);
      const description = this.i18n.ui('pageDescription');

      this.title.setTitle(`${profile.name} · ${headline}`);
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ property: 'og:title', content: `${profile.name} · ${headline}` });
      this.meta.updateTag({ property: 'og:description', content: description });
      this.meta.updateTag({
        property: 'og:locale',
        content: this.i18n.lang() === 'es' ? 'es_ES' : 'en_US',
      });
    });
  }
}
