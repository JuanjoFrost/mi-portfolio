import { DestroyRef, Directive, ElementRef, inject } from '@angular/core';

/**
 * Sigue el puntero sobre el elemento y publica su posición como variables CSS,
 * para que cada componente defina su efecto (glow, tilt, brillo...) solo con estilos:
 *
 * - `--mx`, `--my`: posición en píxeles relativa a la esquina superior izquierda.
 * - `--nx`, `--ny`: posición normalizada de -1 a 1 (0 = centro).
 * - Clase `is-pointer-active` mientras el puntero está encima.
 *
 * Solo se activa con ratón o trackpad (hover real) y si el usuario no pide
 * menos movimiento; en pantallas táctiles el elemento queda tal cual.
 */
@Directive({
  selector: '[appPointerFx]',
})
export class PointerFx {
  constructor() {
    const node = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    if (!supportsPointerEffects()) return;

    let frame = 0;
    let lastEvent: PointerEvent | null = null;

    const paint = () => {
      frame = 0;
      if (!lastEvent) return;
      const rect = node.getBoundingClientRect();
      const x = lastEvent.clientX - rect.left;
      const y = lastEvent.clientY - rect.top;
      node.style.setProperty('--mx', `${x}px`);
      node.style.setProperty('--my', `${y}px`);
      node.style.setProperty('--nx', ((x / rect.width) * 2 - 1).toFixed(3));
      node.style.setProperty('--ny', ((y / rect.height) * 2 - 1).toFixed(3));
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      lastEvent = event;
      node.classList.add('is-pointer-active');
      // Un cálculo por frame, por muchos eventos que lleguen.
      if (!frame) frame = requestAnimationFrame(paint);
    };

    const onLeave = () => {
      lastEvent = null;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      node.classList.remove('is-pointer-active');
      node.style.setProperty('--nx', '0');
      node.style.setProperty('--ny', '0');
    };

    node.addEventListener('pointermove', onMove, { passive: true });
    node.addEventListener('pointerleave', onLeave);

    inject(DestroyRef).onDestroy(() => {
      if (frame) cancelAnimationFrame(frame);
      node.removeEventListener('pointermove', onMove);
      node.removeEventListener('pointerleave', onLeave);
    });
  }
}

function supportsPointerEffects(): boolean {
  if (typeof matchMedia !== 'function' || typeof requestAnimationFrame !== 'function') {
    return false;
  }
  return (
    matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}
