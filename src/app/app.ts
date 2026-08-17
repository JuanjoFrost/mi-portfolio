import { Component } from '@angular/core';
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
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
