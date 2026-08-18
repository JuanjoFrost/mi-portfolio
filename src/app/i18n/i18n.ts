import { Injectable, effect, signal } from '@angular/core';
import { Lang, Localized } from './lang';
import { UI, UiKey } from './ui';

const STORAGE_KEY = 'portfolio-lang';

/** Idioma guardado; si no hay, el del navegador; por defecto español. */
function detectLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'es' || saved === 'en') {
      return saved;
    }
  } catch {
    // localStorage puede fallar en modo privado: se ignora y se usa el idioma del navegador
  }

  return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'es';
}

@Injectable({ providedIn: 'root' })
export class I18n {
  readonly lang = signal<Lang>(detectLang());

  constructor() {
    effect(() => {
      const lang = this.lang();
      // Mantiene el atributo lang del documento en sincronía: de él dependen
      // los lectores de pantalla y la traducción automática del navegador.
      document.documentElement.lang = lang;
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        // Sin persistencia el idioma simplemente no sobrevive a la recarga
      }
    });
  }

  /** Devuelve el valor en el idioma activo. Es reactivo: lee la signal. */
  readonly t = <T>(value: Localized<T>): T => value[this.lang()];

  /** Texto de interfaz por clave. */
  readonly ui = (key: UiKey): string => UI[key][this.lang()];

  /** Igual que `ui`, sustituyendo {n} por un número. */
  readonly uiCount = (key: UiKey, count: number): string =>
    UI[key][this.lang()].replace('{n}', String(count));

  toggle(): void {
    this.lang.update((lang) => (lang === 'es' ? 'en' : 'es'));
  }
}
