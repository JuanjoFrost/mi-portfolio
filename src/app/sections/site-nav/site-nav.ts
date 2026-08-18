import { Component, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { Icon } from '../../shared/icon';
import { profile } from '../../data/profile.data';
import { I18n } from '../../i18n/i18n';
import { UiKey } from '../../i18n/ui';

interface NavLink {
  id: string;
  label: UiKey;
}

@Component({
  selector: 'app-site-nav',
  imports: [Icon],
  templateUrl: './site-nav.html',
  styleUrl: './site-nav.scss',
})
export class SiteNav implements OnInit, OnDestroy {
  protected readonly i18n = inject(I18n);
  protected readonly name = profile.name;
  protected readonly initials = profile.name
    .split(' ')
    .filter((part) => part.length > 2)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  protected readonly links: NavLink[] = [
    { id: 'sobre-mi', label: 'navAbout' },
    { id: 'experiencia', label: 'navExperience' },
    { id: 'formacion', label: 'navEducation' },
    ...(profile.projects.length ? ([{ id: 'proyectos', label: 'navProjects' }] as NavLink[]) : []),
    { id: 'habilidades', label: 'navSkills' },
    { id: 'contacto', label: 'navContact' },
  ];

  protected readonly menuOpen = signal(false);
  protected readonly scrolled = signal(false);
  protected readonly activeId = signal('');
  protected readonly theme = signal<'light' | 'dark'>('light');

  private observer?: IntersectionObserver;
  private readonly onScroll = () => this.scrolled.set(window.scrollY > 12);

  ngOnInit(): void {
    this.theme.set(
      (document.documentElement.dataset['theme'] as 'light' | 'dark' | undefined) ?? 'light',
    );
    this.onScroll();
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.trackActiveSection();
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    this.observer?.disconnect();
  }

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected toggleTheme(): void {
    const next = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    document.documentElement.dataset['theme'] = next;
    localStorage.setItem('portfolio-theme', next);
  }

  /** El botón muestra el idioma al que se cambiaría, no el activo. */
  protected otherLang(): string {
    return this.i18n.lang() === 'es' ? 'EN' : 'ES';
  }

  /** Resalta en el menú la sección visible en pantalla. */
  private trackActiveSection(): void {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          this.activeId.set(visible.target.id);
        }
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0, 0.25, 0.5] },
    );

    for (const link of this.links) {
      const section = document.getElementById(link.id);
      if (section) {
        this.observer.observe(section);
      }
    }
  }
}
