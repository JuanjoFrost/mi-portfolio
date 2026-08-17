import { Directive, ElementRef, OnInit, inject } from '@angular/core';

/**
 * Muestra el elemento con una transición suave cuando entra en el viewport.
 * Si no hay IntersectionObserver o el usuario prefiere menos movimiento,
 * el contenido se muestra directamente.
 */
@Directive({
  selector: '[appReveal]',
})
export class Reveal implements OnInit {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  ngOnInit(): void {
    const node = this.host.nativeElement;
    node.classList.add('reveal');

    const reducedMotion =
      typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (typeof IntersectionObserver === 'undefined' || reducedMotion) {
      node.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    );

    observer.observe(node);
  }
}
